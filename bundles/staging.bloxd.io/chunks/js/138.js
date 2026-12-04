/*! For license information please see tjvbl.138.e4bd27e3.chunk.js.LICENSE.txt */
export const id = 138;
export const ids = [138];
export const modules = {
  8009: function(FF, cF, IF) {
    var KF;
    ! function() {
      var sF, AF = 1e9,
        uF = {
          precision: 20,
          rounding: 4,
          toExpNeg: -7,
          toExpPos: 21,
          LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
        },
        iF = !0,
        bF = "[DecimalError] ",
        oF = bF + "Invalid argument: ",
        rF = bF + "Exponent out of range: ",
        GF = Math.floor,
        kF = Math.pow,
        QF = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
        YF = 1e7,
        zF = 9007199254740991,
        BF = GF(1286742750677284.5),
        JF = {};

      function SF(FF, cF) {
        var IF, KF, sF, AF, uF, bF, oF, rF, GF = FF.constructor,
          kF = GF.precision;
        if (!FF.s || !cF.s) return cF.s || (cF = new GF(FF)), iF ? CF(cF, kF) : cF;
        if (oF = FF.d, rF = cF.d, uF = FF.e, sF = cF.e, oF = oF.slice(), AF = uF - sF) {
          for (AF < 0 ? (KF = oF, AF = -AF, bF = rF.length) : (KF = rF, sF = uF, bF = oF.length), AF > (bF = (uF = Math.ceil(kF / 7)) > bF ? uF + 1 : bF + 1) && (AF = bF, KF.length = 1), KF.reverse(); AF--;) KF.push(0);
          KF.reverse()
        }
        for ((bF = oF.length) - (AF = rF.length) < 0 && (AF = bF, KF = rF, rF = oF, oF = KF), IF = 0; AF;) IF = (oF[--AF] = oF[AF] + rF[AF] + IF) / YF | 0, oF[AF] %= YF;
        for (IF && (oF.unshift(IF), ++sF), bF = oF.length; 0 == oF[--bF];) oF.pop();
        return cF.d = oF, cF.e = sF, iF ? CF(cF, kF) : cF
      }

      function VF(FF, cF, IF) {
        if (FF !== ~~FF || FF < cF || FF > IF) throw Error(oF + FF)
      }

      function tF(FF) {
        var cF, IF, KF, sF = FF.length - 1,
          AF = "",
          uF = FF[0];
        if (sF > 0) {
          for (AF += uF, cF = 1; cF < sF; cF++)(IF = 7 - (KF = FF[cF] + "").length) && (AF += eF(IF)), AF += KF;
          (IF = 7 - (KF = (uF = FF[cF]) + "").length) && (AF += eF(IF))
        } else if (0 === uF) return "0";
        for (; uF % 10 === 0;) uF /= 10;
        return AF + uF
      }
      JF.absoluteValue = JF.abs = function() {
        var FF = new this.constructor(this);
        return FF.s && (FF.s = 1), FF
      }, JF.comparedTo = JF.cmp = function(FF) {
        var cF, IF, KF, sF, AF = this;
        if (FF = new AF.constructor(FF), AF.s !== FF.s) return AF.s || -FF.s;
        if (AF.e !== FF.e) return AF.e > FF.e ^ AF.s < 0 ? 1 : -1;
        for (cF = 0, IF = (KF = AF.d.length) < (sF = FF.d.length) ? KF : sF; cF < IF; ++cF)
          if (AF.d[cF] !== FF.d[cF]) return AF.d[cF] > FF.d[cF] ^ AF.s < 0 ? 1 : -1;
        return KF === sF ? 0 : KF > sF ^ AF.s < 0 ? 1 : -1
      }, JF.decimalPlaces = JF.dp = function() {
        var FF = this,
          cF = FF.d.length - 1,
          IF = 7 * (cF - FF.e);
        if (cF = FF.d[cF])
          for (; cF % 10 == 0; cF /= 10) IF--;
        return IF < 0 ? 0 : IF
      }, JF.dividedBy = JF.div = function(FF) {
        return RF(this, new this.constructor(FF))
      }, JF.dividedToIntegerBy = JF.idiv = function(FF) {
        var cF = this.constructor;
        return CF(RF(this, new cF(FF), 0, 1), cF.precision)
      }, JF.equals = JF.eq = function(FF) {
        return !this.cmp(FF)
      }, JF.exponent = function() {
        return fF(this)
      }, JF.greaterThan = JF.gt = function(FF) {
        return this.cmp(FF) > 0
      }, JF.greaterThanOrEqualTo = JF.gte = function(FF) {
        return this.cmp(FF) >= 0
      }, JF.isInteger = JF.isint = function() {
        return this.e > this.d.length - 2
      }, JF.isNegative = JF.isneg = function() {
        return this.s < 0
      }, JF.isPositive = JF.ispos = function() {
        return this.s > 0
      }, JF.isZero = function() {
        return 0 === this.s
      }, JF.lessThan = JF.lt = function(FF) {
        return this.cmp(FF) < 0
      }, JF.lessThanOrEqualTo = JF.lte = function(FF) {
        return this.cmp(FF) < 1
      }, JF.logarithm = JF.log = function(FF) {
        var cF, IF = this,
          KF = IF.constructor,
          AF = KF.precision,
          uF = AF + 5;
        if (void 0 === FF) FF = new KF(10);
        else if ((FF = new KF(FF)).s < 1 || FF.eq(sF)) throw Error(bF + "NaN");
        if (IF.s < 1) throw Error(bF + (IF.s ? "NaN" : "-Infinity"));
        return IF.eq(sF) ? new KF(0) : (iF = !1, cF = RF(DF(IF, uF), DF(FF, uF), uF), iF = !0, CF(cF, AF))
      }, JF.minus = JF.sub = function(FF) {
        var cF = this;
        return FF = new cF.constructor(FF), cF.s == FF.s ? xF(cF, FF) : SF(cF, (FF.s = -FF.s, FF))
      }, JF.modulo = JF.mod = function(FF) {
        var cF, IF = this,
          KF = IF.constructor,
          sF = KF.precision;
        if (!(FF = new KF(FF)).s) throw Error(bF + "NaN");
        return IF.s ? (iF = !1, cF = RF(IF, FF, 0, 1).times(FF), iF = !0, IF.minus(cF)) : CF(new KF(IF), sF)
      }, JF.naturalExponential = JF.exp = function() {
        return pF(this)
      }, JF.naturalLogarithm = JF.ln = function() {
        return DF(this)
      }, JF.negated = JF.neg = function() {
        var FF = new this.constructor(this);
        return FF.s = -FF.s || 0, FF
      }, JF.plus = JF.add = function(FF) {
        var cF = this;
        return FF = new cF.constructor(FF), cF.s == FF.s ? SF(cF, FF) : xF(cF, (FF.s = -FF.s, FF))
      }, JF.precision = JF.sd = function(FF) {
        var cF, IF, KF, sF = this;
        if (void 0 !== FF && FF !== !!FF && 1 !== FF && 0 !== FF) throw Error(oF + FF);
        if (cF = fF(sF) + 1, IF = 7 * (KF = sF.d.length - 1) + 1, KF = sF.d[KF]) {
          for (; KF % 10 == 0; KF /= 10) IF--;
          for (KF = sF.d[0]; KF >= 10; KF /= 10) IF++
        }
        return FF && cF > IF ? cF : IF
      }, JF.squareRoot = JF.sqrt = function() {
        var FF, cF, IF, KF, sF, AF, uF, oF = this,
          rF = oF.constructor;
        if (oF.s < 1) {
          if (!oF.s) return new rF(0);
          throw Error(bF + "NaN")
        }
        for (FF = fF(oF), iF = !1, 0 == (sF = Math.sqrt(+oF)) || sF == 1 / 0 ? (((cF = tF(oF.d)).length + FF) % 2 == 0 && (cF += "0"), sF = Math.sqrt(cF), FF = GF((FF + 1) / 2) - (FF < 0 || FF % 2), KF = new rF(cF = sF == 1 / 0 ? "1e" + FF : (cF = sF.toExponential()).slice(0, cF.indexOf("e") + 1) + FF)) : KF = new rF(sF.toString()), sF = uF = (IF = rF.precision) + 3;;)
          if (KF = (AF = KF).plus(RF(oF, AF, uF + 2)).times(.5), tF(AF.d).slice(0, uF) === (cF = tF(KF.d)).slice(0, uF)) {
            if (cF = cF.slice(uF - 3, uF + 1), sF == uF && "4999" == cF) {
              if (CF(AF, IF + 1, 0), AF.times(AF).eq(oF)) {
                KF = AF;
                break
              }
            } else if ("9999" != cF) break;
            uF += 4
          } return iF = !0, CF(KF, IF)
      }, JF.times = JF.mul = function(FF) {
        var cF, IF, KF, sF, AF, uF, bF, oF, rF, GF = this,
          kF = GF.constructor,
          QF = GF.d,
          zF = (FF = new kF(FF)).d;
        if (!GF.s || !FF.s) return new kF(0);
        for (FF.s *= GF.s, IF = GF.e + FF.e, (oF = QF.length) < (rF = zF.length) && (AF = QF, QF = zF, zF = AF, uF = oF, oF = rF, rF = uF), AF = [], KF = uF = oF + rF; KF--;) AF.push(0);
        for (KF = rF; --KF >= 0;) {
          for (cF = 0, sF = oF + KF; sF > KF;) bF = AF[sF] + zF[KF] * QF[sF - KF - 1] + cF, AF[sF--] = bF % YF | 0, cF = bF / YF | 0;
          AF[sF] = (AF[sF] + cF) % YF | 0
        }
        for (; !AF[--uF];) AF.pop();
        return cF ? ++IF : AF.shift(), FF.d = AF, FF.e = IF, iF ? CF(FF, kF.precision) : FF
      }, JF.toDecimalPlaces = JF.todp = function(FF, cF) {
        var IF = this,
          KF = IF.constructor;
        return IF = new KF(IF), void 0 === FF ? IF : (VF(FF, 0, AF), void 0 === cF ? cF = KF.rounding : VF(cF, 0, 8), CF(IF, FF + fF(IF) + 1, cF))
      }, JF.toExponential = function(FF, cF) {
        var IF, KF = this,
          sF = KF.constructor;
        return void 0 === FF ? IF = aF(KF, !0) : (VF(FF, 0, AF), void 0 === cF ? cF = sF.rounding : VF(cF, 0, 8), IF = aF(KF = CF(new sF(KF), FF + 1, cF), !0, FF + 1)), IF
      }, JF.toFixed = function(FF, cF) {
        var IF, KF, sF = this,
          uF = sF.constructor;
        return void 0 === FF ? aF(sF) : (VF(FF, 0, AF), void 0 === cF ? cF = uF.rounding : VF(cF, 0, 8), IF = aF((KF = CF(new uF(sF), FF + fF(sF) + 1, cF)).abs(), !1, FF + fF(KF) + 1), sF.isneg() && !sF.isZero() ? "-" + IF : IF)
      }, JF.toInteger = JF.toint = function() {
        var FF = this,
          cF = FF.constructor;
        return CF(new cF(FF), fF(FF) + 1, cF.rounding)
      }, JF.toNumber = function() {
        return +this
      }, JF.toPower = JF.pow = function(FF) {
        var cF, IF, KF, AF, uF, oF, rF = this,
          kF = rF.constructor,
          QF = +(FF = new kF(FF));
        if (!FF.s) return new kF(sF);
        if (!(rF = new kF(rF)).s) {
          if (FF.s < 1) throw Error(bF + "Infinity");
          return rF
        }
        if (rF.eq(sF)) return rF;
        if (KF = kF.precision, FF.eq(sF)) return CF(rF, KF);
        if (oF = (cF = FF.e) >= (IF = FF.d.length - 1), uF = rF.s, oF) {
          if ((IF = QF < 0 ? -QF : QF) <= zF) {
            for (AF = new kF(sF), cF = Math.ceil(KF / 7 + 4), iF = !1; IF % 2 && qF((AF = AF.times(rF)).d, cF), 0 !== (IF = GF(IF / 2));) qF((rF = rF.times(rF)).d, cF);
            return iF = !0, FF.s < 0 ? new kF(sF).div(AF) : CF(AF, KF)
          }
        } else if (uF < 0) throw Error(bF + "NaN");
        return uF = uF < 0 && 1 & FF.d[Math.max(cF, IF)] ? -1 : 1, rF.s = 1, iF = !1, AF = FF.times(DF(rF, KF + 12)), iF = !0, (AF = pF(AF)).s = uF, AF
      }, JF.toPrecision = function(FF, cF) {
        var IF, KF, sF = this,
          uF = sF.constructor;
        return void 0 === FF ? KF = aF(sF, (IF = fF(sF)) <= uF.toExpNeg || IF >= uF.toExpPos) : (VF(FF, 1, AF), void 0 === cF ? cF = uF.rounding : VF(cF, 0, 8), KF = aF(sF = CF(new uF(sF), FF, cF), FF <= (IF = fF(sF)) || IF <= uF.toExpNeg, FF)), KF
      }, JF.toSignificantDigits = JF.tosd = function(FF, cF) {
        var IF = this.constructor;
        return void 0 === FF ? (FF = IF.precision, cF = IF.rounding) : (VF(FF, 1, AF), void 0 === cF ? cF = IF.rounding : VF(cF, 0, 8)), CF(new IF(this), FF, cF)
      }, JF.toString = JF.valueOf = JF.val = JF.toJSON = function() {
        var FF = this,
          cF = fF(FF),
          IF = FF.constructor;
        return aF(FF, cF <= IF.toExpNeg || cF >= IF.toExpPos)
      };
      var RF = function() {
        function FF(FF, cF) {
          var IF, KF = 0,
            sF = FF.length;
          for (FF = FF.slice(); sF--;) IF = FF[sF] * cF + KF, FF[sF] = IF % YF | 0, KF = IF / YF | 0;
          return KF && FF.unshift(KF), FF
        }

        function cF(FF, cF, IF, KF) {
          var sF, AF;
          if (IF != KF) AF = IF > KF ? 1 : -1;
          else
            for (sF = AF = 0; sF < IF; sF++)
              if (FF[sF] != cF[sF]) {
                AF = FF[sF] > cF[sF] ? 1 : -1;
                break
              } return AF
        }

        function IF(FF, cF, IF) {
          for (var KF = 0; IF--;) FF[IF] -= KF, KF = FF[IF] < cF[IF] ? 1 : 0, FF[IF] = KF * YF + FF[IF] - cF[IF];
          for (; !FF[0] && FF.length > 1;) FF.shift()
        }
        return function(KF, sF, AF, uF) {
          var iF, oF, rF, GF, kF, QF, zF, BF, JF, SF, VF, tF, RF, pF, MF, eF, DF, LF, xF = KF.constructor,
            aF = KF.s == sF.s ? 1 : -1,
            qF = KF.d,
            PF = sF.d;
          if (!KF.s) return new xF(KF);
          if (!sF.s) throw Error(bF + "Division by zero");
          for (oF = KF.e - sF.e, DF = PF.length, MF = qF.length, BF = (zF = new xF(aF)).d = [], rF = 0; PF[rF] == (qF[rF] || 0);) ++rF;
          if (PF[rF] > (qF[rF] || 0) && --oF, (tF = null == AF ? AF = xF.precision : uF ? AF + (fF(KF) - fF(sF)) + 1 : AF) < 0) return new xF(0);
          if (tF = tF / 7 + 2 | 0, rF = 0, 1 == DF)
            for (GF = 0, PF = PF[0], tF++;
              (rF < MF || GF) && tF--; rF++) RF = GF * YF + (qF[rF] || 0), BF[rF] = RF / PF | 0, GF = RF % PF | 0;
          else {
            for ((GF = YF / (PF[0] + 1) | 0) > 1 && (PF = FF(PF, GF), qF = FF(qF, GF), DF = PF.length, MF = qF.length), pF = DF, SF = (JF = qF.slice(0, DF)).length; SF < DF;) JF[SF++] = 0;
            (LF = PF.slice()).unshift(0), eF = PF[0], PF[1] >= YF / 2 && ++eF;
            do {
              GF = 0, (iF = cF(PF, JF, DF, SF)) < 0 ? (VF = JF[0], DF != SF && (VF = VF * YF + (JF[1] || 0)), (GF = VF / eF | 0) > 1 ? (GF >= YF && (GF = YF - 1), 1 == (iF = cF(kF = FF(PF, GF), JF, QF = kF.length, SF = JF.length)) && (GF--, IF(kF, DF < QF ? LF : PF, QF))) : (0 == GF && (iF = GF = 1), kF = PF.slice()), (QF = kF.length) < SF && kF.unshift(0), IF(JF, kF, SF), -1 == iF && (iF = cF(PF, JF, DF, SF = JF.length)) < 1 && (GF++, IF(JF, DF < SF ? LF : PF, SF)), SF = JF.length) : 0 === iF && (GF++, JF = [0]), BF[rF++] = GF, iF && JF[0] ? JF[SF++] = qF[pF] || 0 : (JF = [qF[pF]], SF = 1)
            } while ((pF++ < MF || void 0 !== JF[0]) && tF--)
          }
          return BF[0] || BF.shift(), zF.e = oF, CF(zF, uF ? AF + fF(zF) + 1 : AF)
        }
      }();

      function pF(FF, cF) {
        var IF, KF, AF, uF, bF, oF = 0,
          GF = 0,
          QF = FF.constructor,
          YF = QF.precision;
        if (fF(FF) > 16) throw Error(rF + fF(FF));
        if (!FF.s) return new QF(sF);
        for (null == cF ? (iF = !1, bF = YF) : bF = cF, uF = new QF(.03125); FF.abs().gte(.1);) FF = FF.times(uF), GF += 5;
        for (bF += Math.log(kF(2, GF)) / Math.LN10 * 2 + 5 | 0, IF = KF = AF = new QF(sF), QF.precision = bF;;) {
          if (KF = CF(KF.times(FF), bF), IF = IF.times(++oF), tF((uF = AF.plus(RF(KF, IF, bF))).d).slice(0, bF) === tF(AF.d).slice(0, bF)) {
            for (; GF--;) AF = CF(AF.times(AF), bF);
            return QF.precision = YF, null == cF ? (iF = !0, CF(AF, YF)) : AF
          }
          AF = uF
        }
      }

      function fF(FF) {
        for (var cF = 7 * FF.e, IF = FF.d[0]; IF >= 10; IF /= 10) cF++;
        return cF
      }

      function MF(FF, cF, IF) {
        if (cF > FF.LN10.sd()) throw iF = !0, IF && (FF.precision = IF), Error(bF + "LN10 precision limit exceeded");
        return CF(new FF(FF.LN10), cF)
      }

      function eF(FF) {
        for (var cF = ""; FF--;) cF += "0";
        return cF
      }

      function DF(FF, cF) {
        var IF, KF, AF, uF, oF, rF, GF, kF, QF, YF = 1,
          zF = FF,
          BF = zF.d,
          JF = zF.constructor,
          SF = JF.precision;
        if (zF.s < 1) throw Error(bF + (zF.s ? "NaN" : "-Infinity"));
        if (zF.eq(sF)) return new JF(0);
        if (null == cF ? (iF = !1, kF = SF) : kF = cF, zF.eq(10)) return null == cF && (iF = !0), MF(JF, kF);
        if (kF += 10, JF.precision = kF, KF = (IF = tF(BF)).charAt(0), uF = fF(zF), !(Math.abs(uF) < 15e14)) return GF = MF(JF, kF + 2, SF).times(uF + ""), zF = DF(new JF(KF + "." + IF.slice(1)), kF - 10).plus(GF), JF.precision = SF, null == cF ? (iF = !0, CF(zF, SF)) : zF;
        for (; KF < 7 && 1 != KF || 1 == KF && IF.charAt(1) > 3;) KF = (IF = tF((zF = zF.times(FF)).d)).charAt(0), YF++;
        for (uF = fF(zF), KF > 1 ? (zF = new JF("0." + IF), uF++) : zF = new JF(KF + "." + IF.slice(1)), rF = oF = zF = RF(zF.minus(sF), zF.plus(sF), kF), QF = CF(zF.times(zF), kF), AF = 3;;) {
          if (oF = CF(oF.times(QF), kF), tF((GF = rF.plus(RF(oF, new JF(AF), kF))).d).slice(0, kF) === tF(rF.d).slice(0, kF)) return rF = rF.times(2), 0 !== uF && (rF = rF.plus(MF(JF, kF + 2, SF).times(uF + ""))), rF = RF(rF, new JF(YF), kF), JF.precision = SF, null == cF ? (iF = !0, CF(rF, SF)) : rF;
          rF = GF, AF += 2
        }
      }

      function LF(FF, cF) {
        var IF, KF, sF;
        for ((IF = cF.indexOf(".")) > -1 && (cF = cF.replace(".", "")), (KF = cF.search(/e/i)) > 0 ? (IF < 0 && (IF = KF), IF += +cF.slice(KF + 1), cF = cF.substring(0, KF)) : IF < 0 && (IF = cF.length), KF = 0; 48 === cF.charCodeAt(KF);) ++KF;
        for (sF = cF.length; 48 === cF.charCodeAt(sF - 1);) --sF;
        if (cF = cF.slice(KF, sF)) {
          if (sF -= KF, IF = IF - KF - 1, FF.e = GF(IF / 7), FF.d = [], KF = (IF + 1) % 7, IF < 0 && (KF += 7), KF < sF) {
            for (KF && FF.d.push(+cF.slice(0, KF)), sF -= 7; KF < sF;) FF.d.push(+cF.slice(KF, KF += 7));
            KF = 7 - (cF = cF.slice(KF)).length
          } else KF -= sF;
          for (; KF--;) cF += "0";
          if (FF.d.push(+cF), iF && (FF.e > BF || FF.e < -BF)) throw Error(rF + IF)
        } else FF.s = 0, FF.e = 0, FF.d = [0];
        return FF
      }

      function CF(FF, cF, IF) {
        var KF, sF, AF, uF, bF, oF, QF, zF, JF = FF.d;
        for (uF = 1, AF = JF[0]; AF >= 10; AF /= 10) uF++;
        if ((KF = cF - uF) < 0) KF += 7, sF = cF, QF = JF[zF = 0];
        else {
          if ((zF = Math.ceil((KF + 1) / 7)) >= (AF = JF.length)) return FF;
          for (QF = AF = JF[zF], uF = 1; AF >= 10; AF /= 10) uF++;
          sF = (KF %= 7) - 7 + uF
        }
        if (void 0 !== IF && (bF = QF / (AF = kF(10, uF - sF - 1)) % 10 | 0, oF = cF < 0 || void 0 !== JF[zF + 1] || QF % AF, oF = IF < 4 ? (bF || oF) && (0 == IF || IF == (FF.s < 0 ? 3 : 2)) : bF > 5 || 5 == bF && (4 == IF || oF || 6 == IF && (KF > 0 ? sF > 0 ? QF / kF(10, uF - sF) : 0 : JF[zF - 1]) % 10 & 1 || IF == (FF.s < 0 ? 8 : 7))), cF < 1 || !JF[0]) return oF ? (AF = fF(FF), JF.length = 1, cF = cF - AF - 1, JF[0] = kF(10, (7 - cF % 7) % 7), FF.e = GF(-cF / 7) || 0) : (JF.length = 1, JF[0] = FF.e = FF.s = 0), FF;
        if (0 == KF ? (JF.length = zF, AF = 1, zF--) : (JF.length = zF + 1, AF = kF(10, 7 - KF), JF[zF] = sF > 0 ? (QF / kF(10, uF - sF) % kF(10, sF) | 0) * AF : 0), oF)
          for (;;) {
            if (0 == zF) {
              (JF[0] += AF) == YF && (JF[0] = 1, ++FF.e);
              break
            }
            if (JF[zF] += AF, JF[zF] != YF) break;
            JF[zF--] = 0, AF = 1
          }
        for (KF = JF.length; 0 === JF[--KF];) JF.pop();
        if (iF && (FF.e > BF || FF.e < -BF)) throw Error(rF + fF(FF));
        return FF
      }

      function xF(FF, cF) {
        var IF, KF, sF, AF, uF, bF, oF, rF, GF, kF, QF = FF.constructor,
          zF = QF.precision;
        if (!FF.s || !cF.s) return cF.s ? cF.s = -cF.s : cF = new QF(FF), iF ? CF(cF, zF) : cF;
        if (oF = FF.d, kF = cF.d, KF = cF.e, rF = FF.e, oF = oF.slice(), uF = rF - KF) {
          for ((GF = uF < 0) ? (IF = oF, uF = -uF, bF = kF.length) : (IF = kF, KF = rF, bF = oF.length), uF > (sF = Math.max(Math.ceil(zF / 7), bF) + 2) && (uF = sF, IF.length = 1), IF.reverse(), sF = uF; sF--;) IF.push(0);
          IF.reverse()
        } else {
          for ((GF = (sF = oF.length) < (bF = kF.length)) && (bF = sF), sF = 0; sF < bF; sF++)
            if (oF[sF] != kF[sF]) {
              GF = oF[sF] < kF[sF];
              break
            } uF = 0
        }
        for (GF && (IF = oF, oF = kF, kF = IF, cF.s = -cF.s), bF = oF.length, sF = kF.length - bF; sF > 0; --sF) oF[bF++] = 0;
        for (sF = kF.length; sF > uF;) {
          if (oF[--sF] < kF[sF]) {
            for (AF = sF; AF && 0 === oF[--AF];) oF[AF] = YF - 1;
            --oF[AF], oF[sF] += YF
          }
          oF[sF] -= kF[sF]
        }
        for (; 0 === oF[--bF];) oF.pop();
        for (; 0 === oF[0]; oF.shift()) --KF;
        return oF[0] ? (cF.d = oF, cF.e = KF, iF ? CF(cF, zF) : cF) : new QF(0)
      }

      function aF(FF, cF, IF) {
        var KF, sF = fF(FF),
          AF = tF(FF.d),
          uF = AF.length;
        return cF ? (IF && (KF = IF - uF) > 0 ? AF = AF.charAt(0) + "." + AF.slice(1) + eF(KF) : uF > 1 && (AF = AF.charAt(0) + "." + AF.slice(1)), AF = AF + (sF < 0 ? "e" : "e+") + sF) : sF < 0 ? (AF = "0." + eF(-sF - 1) + AF, IF && (KF = IF - uF) > 0 && (AF += eF(KF))) : sF >= uF ? (AF += eF(sF + 1 - uF), IF && (KF = IF - sF - 1) > 0 && (AF = AF + "." + eF(KF))) : ((KF = sF + 1) < uF && (AF = AF.slice(0, KF) + "." + AF.slice(KF)), IF && (KF = IF - uF) > 0 && (sF + 1 === uF && (AF += "."), AF += eF(KF))), FF.s < 0 ? "-" + AF : AF
      }

      function qF(FF, cF) {
        if (FF.length > cF) return FF.length = cF, !0
      }

      function PF(FF) {
        if (!FF || "object" !== typeof FF) throw Error(bF + "Object expected");
        var cF, IF, KF, sF = ["precision", 1, AF, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
        for (cF = 0; cF < sF.length; cF += 3)
          if (void 0 !== (KF = FF[IF = sF[cF]])) {
            if (!(GF(KF) === KF && KF >= sF[cF + 1] && KF <= sF[cF + 2])) throw Error(oF + IF + ": " + KF);
            this[IF] = KF
          } if (void 0 !== (KF = FF[IF = "LN10"])) {
          if (KF != Math.LN10) throw Error(oF + IF + ": " + KF);
          this[IF] = new this(KF)
        }
        return this
      }
      uF = function FF(cF) {
        var IF, KF, sF;

        function AF(FF) {
          var cF = this;
          if (!(cF instanceof AF)) return new AF(FF);
          if (cF.constructor = AF, FF instanceof AF) return cF.s = FF.s, cF.e = FF.e, void(cF.d = (FF = FF.d) ? FF.slice() : FF);
          if ("number" === typeof FF) {
            if (0 * FF !== 0) throw Error(oF + FF);
            if (FF > 0) cF.s = 1;
            else {
              if (!(FF < 0)) return cF.s = 0, cF.e = 0, void(cF.d = [0]);
              FF = -FF, cF.s = -1
            }
            return FF === ~~FF && FF < 1e7 ? (cF.e = 0, void(cF.d = [FF])) : LF(cF, FF.toString())
          }
          if ("string" !== typeof FF) throw Error(oF + FF);
          if (45 === FF.charCodeAt(0) ? (FF = FF.slice(1), cF.s = -1) : cF.s = 1, !QF.test(FF)) throw Error(oF + FF);
          LF(cF, FF)
        }
        if (AF.prototype = JF, AF.ROUND_UP = 0, AF.ROUND_DOWN = 1, AF.ROUND_CEIL = 2, AF.ROUND_FLOOR = 3, AF.ROUND_HALF_UP = 4, AF.ROUND_HALF_DOWN = 5, AF.ROUND_HALF_EVEN = 6, AF.ROUND_HALF_CEIL = 7, AF.ROUND_HALF_FLOOR = 8, AF.clone = FF, AF.config = AF.set = PF, void 0 === cF && (cF = {}), cF)
          for (sF = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], IF = 0; IF < sF.length;) cF.hasOwnProperty(KF = sF[IF++]) || (cF[KF] = this[KF]);
        return AF.config(cF), AF
      }(uF), uF.default = uF.Decimal = uF, sF = new uF(1), void 0 === (KF = function() {
        return uF
      }.call(cF, IF, cF, FF)) || (FF.exports = KF)
    }()
  },
  7538: (FF, cF, IF) => {
    var KF = IF(7e3)(IF(6840), "DataView");
    FF.exports = KF
  },
  6979: (FF, cF, IF) => {
    var KF = IF(6987),
      sF = IF(7041),
      AF = IF(7049),
      uF = IF(7052),
      iF = IF(7055);

    function bF(FF) {
      var cF = -1,
        IF = null == FF ? 0 : FF.length;
      for (this.clear(); ++cF < IF;) {
        var KF = FF[cF];
        this.set(KF[0], KF[1])
      }
    }
    bF.prototype.clear = KF, bF.prototype.delete = sF, bF.prototype.get = AF, bF.prototype.has = uF, bF.prototype.set = iF, FF.exports = bF
  },
  7057: (FF, cF, IF) => {
    var KF = IF(7066),
      sF = IF(7074),
      AF = IF(7088),
      uF = IF(7095),
      iF = IF(7101);

    function bF(FF) {
      var cF = -1,
        IF = null == FF ? 0 : FF.length;
      for (this.clear(); ++cF < IF;) {
        var KF = FF[cF];
        this.set(KF[0], KF[1])
      }
    }
    bF.prototype.clear = KF, bF.prototype.delete = sF, bF.prototype.get = AF, bF.prototype.has = uF, bF.prototype.set = iF, FF.exports = bF
  },
  7107: (FF, cF, IF) => {
    var KF = IF(7e3)(IF(6840), "Map");
    FF.exports = KF
  },
  6966: (FF, cF, IF) => {
    var KF = IF(6972),
      sF = IF(7116),
      AF = IF(7134),
      uF = IF(7139),
      iF = IF(7142);

    function bF(FF) {
      var cF = -1,
        IF = null == FF ? 0 : FF.length;
      for (this.clear(); ++cF < IF;) {
        var KF = FF[cF];
        this.set(KF[0], KF[1])
      }
    }
    bF.prototype.clear = KF, bF.prototype.delete = sF, bF.prototype.get = AF, bF.prototype.has = uF, bF.prototype.set = iF, FF.exports = bF
  },
  7540: (FF, cF, IF) => {
    var KF = IF(7e3)(IF(6840), "Promise");
    FF.exports = KF
  },
  7542: (FF, cF, IF) => {
    var KF = IF(7e3)(IF(6840), "Set");
    FF.exports = KF
  },
  7376: (FF, cF, IF) => {
    var KF = IF(6966),
      sF = IF(7380),
      AF = IF(7389);

    function uF(FF) {
      var cF = -1,
        IF = null == FF ? 0 : FF.length;
      for (this.__data__ = new KF; ++cF < IF;) this.add(FF[cF])
    }
    uF.prototype.add = uF.prototype.push = sF, uF.prototype.has = AF, FF.exports = uF
  },
  7328: (FF, cF, IF) => {
    var KF = IF(7057),
      sF = IF(7333),
      AF = IF(7337),
      uF = IF(7339),
      iF = IF(7347),
      bF = IF(7351);

    function oF(FF) {
      var cF = this.__data__ = new KF(FF);
      this.size = cF.size
    }
    oF.prototype.clear = sF, oF.prototype.delete = AF, oF.prototype.get = uF, oF.prototype.has = iF, oF.prototype.set = bF, FF.exports = oF
  },
  6878: (FF, cF, IF) => {
    var KF = IF(6840).Symbol;
    FF.exports = KF
  },
  7417: (FF, cF, IF) => {
    var KF = IF(6840).Uint8Array;
    FF.exports = KF
  },
  7550: (FF, cF, IF) => {
    var KF = IF(7e3)(IF(6840), "WeakMap");
    FF.exports = KF
  },
  7692: FF => {
    FF.exports = function(FF, cF, IF) {
      switch (IF.length) {
        case 0:
          return FF.call(cF);
        case 1:
          return FF.call(cF, IF[0]);
        case 2:
          return FF.call(cF, IF[0], IF[1]);
        case 3:
          return FF.call(cF, IF[0], IF[1], IF[2])
      }
      return FF.apply(cF, IF)
    }
  },
  8067: FF => {
    FF.exports = function(FF, cF) {
      for (var IF = -1, KF = null == FF ? 0 : FF.length; ++IF < KF;)
        if (!cF(FF[IF], IF, FF)) return !1;
      return !0
    }
  },
  7450: FF => {
    FF.exports = function(FF, cF) {
      for (var IF = -1, KF = null == FF ? 0 : FF.length, sF = 0, AF = []; ++IF < KF;) {
        var uF = FF[IF];
        cF(uF, IF, FF) && (AF[sF++] = uF)
      }
      return AF
    }
  },
  7771: (FF, cF, IF) => {
    var KF = IF(7780);
    FF.exports = function(FF, cF) {
      return !!(null == FF ? 0 : FF.length) && KF(FF, cF, 0) > -1
    }
  },
  7800: FF => {
    FF.exports = function(FF, cF, IF) {
      for (var KF = -1, sF = null == FF ? 0 : FF.length; ++KF < sF;)
        if (IF(cF, FF[KF])) return !0;
      return !1
    }
  },
  7465: (FF, cF, IF) => {
    var KF = IF(7467),
      sF = IF(7292),
      AF = IF(6909),
      uF = IF(7475),
      iF = IF(7253),
      bF = IF(7485),
      oF = Object.prototype.hasOwnProperty;
    FF.exports = function(FF, cF) {
      var IF = AF(FF),
        rF = !IF && sF(FF),
        GF = !IF && !rF && uF(FF),
        kF = !IF && !rF && !GF && bF(FF),
        QF = IF || rF || GF || kF,
        YF = QF ? KF(FF.length, String) : [],
        zF = YF.length;
      for (var BF in FF) !cF && !oF.call(FF, BF) || QF && ("length" == BF || GF && ("offset" == BF || "parent" == BF) || kF && ("buffer" == BF || "byteLength" == BF || "byteOffset" == BF) || iF(BF, zF)) || YF.push(BF);
      return YF
    }
  },
  7154: FF => {
    FF.exports = function(FF, cF) {
      for (var IF = -1, KF = null == FF ? 0 : FF.length, sF = Array(KF); ++IF < KF;) sF[IF] = cF(FF[IF], IF, FF);
      return sF
    }
  },
  7279: FF => {
    FF.exports = function(FF, cF) {
      for (var IF = -1, KF = cF.length, sF = FF.length; ++IF < KF;) FF[sF + IF] = cF[IF];
      return FF
    }
  },
  7397: FF => {
    FF.exports = function(FF, cF) {
      for (var IF = -1, KF = null == FF ? 0 : FF.length; ++IF < KF;)
        if (cF(FF[IF], IF, FF)) return !0;
      return !1
    }
  },
  7882: FF => {
    FF.exports = function(FF) {
      return FF.split("")
    }
  },
  7081: (FF, cF, IF) => {
    var KF = IF(7084);
    FF.exports = function(FF, cF) {
      for (var IF = FF.length; IF--;)
        if (KF(FF[IF][0], cF)) return IF;
      return -1
    }
  },
  8054: (FF, cF, IF) => {
    var KF = IF(7715);
    FF.exports = function(FF, cF, IF) {
      "__proto__" == cF && KF ? KF(FF, cF, {
        configurable: !0,
        enumerable: !0,
        value: IF,
        writable: !0
      }) : FF[cF] = IF
    }
  },
  7630: (FF, cF, IF) => {
    var KF = IF(7632),
      sF = IF(7646)(KF);
    FF.exports = sF
  },
  8075: (FF, cF, IF) => {
    var KF = IF(7630);
    FF.exports = function(FF, cF) {
      var IF = !0;
      return KF(FF, (function(FF, KF, sF) {
        return IF = !!cF(FF, KF, sF)
      })), IF
    }
  },
  7962: (FF, cF, IF) => {
    var KF = IF(6870);
    FF.exports = function(FF, cF, IF) {
      for (var sF = -1, AF = FF.length; ++sF < AF;) {
        var uF = FF[sF],
          iF = cF(uF);
        if (null != iF && (void 0 === bF ? iF === iF && !KF(iF) : IF(iF, bF))) var bF = iF,
          oF = uF
      }
      return oF
    }
  },
  7783: FF => {
    FF.exports = function(FF, cF, IF, KF) {
      for (var sF = FF.length, AF = IF + (KF ? 1 : -1); KF ? AF-- : ++AF < sF;)
        if (cF(FF[AF], AF, FF)) return AF;
      return -1
    }
  },
  7272: (FF, cF, IF) => {
    var KF = IF(7279),
      sF = IF(7286);
    FF.exports = function FF(cF, IF, AF, uF, iF) {
      var bF = -1,
        oF = cF.length;
      for (AF || (AF = sF), iF || (iF = []); ++bF < oF;) {
        var rF = cF[bF];
        IF > 0 && AF(rF) ? IF > 1 ? FF(rF, IF - 1, AF, uF, iF) : KF(iF, rF) : uF || (iF[iF.length] = rF)
      }
      return iF
    }
  },
  7637: (FF, cF, IF) => {
    var KF = IF(7643)();
    FF.exports = KF
  },
  7632: (FF, cF, IF) => {
    var KF = IF(7637),
      sF = IF(7457);
    FF.exports = function(FF, cF) {
      return FF && KF(FF, cF, sF)
    }
  },
  6931: (FF, cF, IF) => {
    var KF = IF(6936),
      sF = IF(7160);
    FF.exports = function(FF, cF) {
      for (var IF = 0, AF = (cF = KF(cF, FF)).length; null != FF && IF < AF;) FF = FF[sF(cF[IF++])];
      return IF && IF == AF ? FF : void 0
    }
  },
  7438: (FF, cF, IF) => {
    var KF = IF(7279),
      sF = IF(6909);
    FF.exports = function(FF, cF, IF) {
      var AF = cF(FF);
      return sF(FF) ? AF : KF(AF, IF(FF))
    }
  },
  6874: (FF, cF, IF) => {
    var KF = IF(6878),
      sF = IF(6881),
      AF = IF(6889),
      uF = KF ? KF.toStringTag : void 0;
    FF.exports = function(FF) {
      return null == FF ? void 0 === FF ? "[object Undefined]" : "[object Null]" : uF && uF in Object(FF) ? sF(FF) : AF(FF)
    }
  },
  7967: FF => {
    FF.exports = function(FF, cF) {
      return FF > cF
    }
  },
  7584: FF => {
    FF.exports = function(FF, cF) {
      return null != FF && cF in Object(FF)
    }
  },
  7780: (FF, cF, IF) => {
    var KF = IF(7783),
      sF = IF(7786),
      AF = IF(7793);
    FF.exports = function(FF, cF, IF) {
      return cF === cF ? AF(FF, cF, IF) : KF(FF, sF, IF)
    }
  },
  7295: (FF, cF, IF) => {
    var KF = IF(6874),
      sF = IF(6892);
    FF.exports = function(FF) {
      return sF(FF) && "[object Arguments]" == KF(FF)
    }
  },
  7356: (FF, cF, IF) => {
    var KF = IF(7361),
      sF = IF(6892);
    FF.exports = function FF(cF, IF, AF, uF, iF) {
      return cF === IF || (null == cF || null == IF || !sF(cF) && !sF(IF) ? cF !== cF && IF !== IF : KF(cF, IF, AF, uF, FF, iF))
    }
  },
  7361: (FF, cF, IF) => {
    var KF = IF(7328),
      sF = IF(7368),
      AF = IF(7410),
      uF = IF(7429),
      iF = IF(7530),
      bF = IF(6909),
      oF = IF(7475),
      rF = IF(7485),
      GF = "[object Arguments]",
      kF = "[object Array]",
      QF = "[object Object]",
      YF = Object.prototype.hasOwnProperty;
    FF.exports = function(FF, cF, IF, zF, BF, JF) {
      var SF = bF(FF),
        VF = bF(cF),
        tF = SF ? kF : iF(FF),
        RF = VF ? kF : iF(cF),
        pF = (tF = tF == GF ? QF : tF) == QF,
        fF = (RF = RF == GF ? QF : RF) == QF,
        MF = tF == RF;
      if (MF && oF(FF)) {
        if (!oF(cF)) return !1;
        SF = !0, pF = !1
      }
      if (MF && !pF) return JF || (JF = new KF), SF || rF(FF) ? sF(FF, cF, IF, zF, BF, JF) : AF(FF, cF, tF, IF, zF, BF, JF);
      if (!(1 & IF)) {
        var eF = pF && YF.call(FF, "__wrapped__"),
          DF = fF && YF.call(cF, "__wrapped__");
        if (eF || DF) {
          var LF = eF ? FF.value() : FF,
            CF = DF ? cF.value() : cF;
          return JF || (JF = new KF), BF(LF, CF, IF, zF, JF)
        }
      }
      return !!MF && (JF || (JF = new KF), uF(FF, cF, IF, zF, BF, JF))
    }
  },
  7322: (FF, cF, IF) => {
    var KF = IF(7328),
      sF = IF(7356);
    FF.exports = function(FF, cF, IF, AF) {
      var uF = IF.length,
        iF = uF,
        bF = !AF;
      if (null == FF) return !iF;
      for (FF = Object(FF); uF--;) {
        var oF = IF[uF];
        if (bF && oF[2] ? oF[1] !== FF[oF[0]] : !(oF[0] in FF)) return !1
      }
      for (; ++uF < iF;) {
        var rF = (oF = IF[uF])[0],
          GF = FF[rF],
          kF = oF[1];
        if (bF && oF[2]) {
          if (void 0 === GF && !(rF in FF)) return !1
        } else {
          var QF = new KF;
          if (AF) var YF = AF(GF, kF, rF, FF, cF, QF);
          if (!(void 0 === YF ? sF(kF, GF, 3, AF, QF) : YF)) return !1
        }
      }
      return !0
    }
  },
  7786: FF => {
    FF.exports = function(FF) {
      return FF !== FF
    }
  },
  7007: (FF, cF, IF) => {
    var KF = IF(7015),
      sF = IF(7020),
      AF = IF(6822),
      uF = IF(7034),
      iF = /^\[object .+?Constructor\]$/,
      bF = Function.prototype,
      oF = Object.prototype,
      rF = bF.toString,
      GF = oF.hasOwnProperty,
      kF = RegExp("^" + rF.call(GF).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
    FF.exports = function(FF) {
      return !(!AF(FF) || sF(FF)) && (KF(FF) ? kF : iF).test(uF(FF))
    }
  },
  7494: (FF, cF, IF) => {
    var KF = IF(6874),
      sF = IF(7246),
      AF = IF(6892),
      uF = {};
    uF["[object Float32Array]"] = uF["[object Float64Array]"] = uF["[object Int8Array]"] = uF["[object Int16Array]"] = uF["[object Int32Array]"] = uF["[object Uint8Array]"] = uF["[object Uint8ClampedArray]"] = uF["[object Uint16Array]"] = uF["[object Uint32Array]"] = !0, uF["[object Arguments]"] = uF["[object Array]"] = uF["[object ArrayBuffer]"] = uF["[object Boolean]"] = uF["[object DataView]"] = uF["[object Date]"] = uF["[object Error]"] = uF["[object Function]"] = uF["[object Map]"] = uF["[object Number]"] = uF["[object Object]"] = uF["[object RegExp]"] = uF["[object Set]"] = uF["[object String]"] = uF["[object WeakMap]"] = !1, FF.exports = function(FF) {
      return AF(FF) && sF(FF.length) && !!uF[KF(FF)]
    }
  },
  7313: (FF, cF, IF) => {
    var KF = IF(7320),
      sF = IF(7568),
      AF = IF(7597),
      uF = IF(6909),
      iF = IF(7605);
    FF.exports = function(FF) {
      return "function" == typeof FF ? FF : null == FF ? AF : "object" == typeof FF ? uF(FF) ? sF(FF[0], FF[1]) : KF(FF) : iF(FF)
    }
  },
  7506: (FF, cF, IF) => {
    var KF = IF(7510),
      sF = IF(7512),
      AF = Object.prototype.hasOwnProperty;
    FF.exports = function(FF) {
      if (!KF(FF)) return sF(FF);
      var cF = [];
      for (var IF in Object(FF)) AF.call(FF, IF) && "constructor" != IF && cF.push(IF);
      return cF
    }
  },
  7985: FF => {
    FF.exports = function(FF, cF) {
      return FF < cF
    }
  },
  7625: (FF, cF, IF) => {
    var KF = IF(7630),
      sF = IF(7243);
    FF.exports = function(FF, cF) {
      var IF = -1,
        AF = sF(FF) ? Array(FF.length) : [];
      return KF(FF, (function(FF, KF, sF) {
        AF[++IF] = cF(FF, KF, sF)
      })), AF
    }
  },
  7320: (FF, cF, IF) => {
    var KF = IF(7322),
      sF = IF(7554),
      AF = IF(7563);
    FF.exports = function(FF) {
      var cF = sF(FF);
      return 1 == cF.length && cF[0][2] ? AF(cF[0][0], cF[0][1]) : function(IF) {
        return IF === FF || KF(IF, FF, cF)
      }
    }
  },
  7568: (FF, cF, IF) => {
    var KF = IF(7356),
      sF = IF(6924),
      AF = IF(7577),
      uF = IF(6938),
      iF = IF(7559),
      bF = IF(7563),
      oF = IF(7160);
    FF.exports = function(FF, cF) {
      return uF(FF) && iF(cF) ? bF(oF(FF), cF) : function(IF) {
        var uF = sF(IF, FF);
        return void 0 === uF && uF === cF ? AF(IF, FF) : KF(cF, uF, 3)
      }
    }
  },
  7304: (FF, cF, IF) => {
    var KF = IF(7154),
      sF = IF(6931),
      AF = IF(7313),
      uF = IF(7625),
      iF = IF(7654),
      bF = IF(7497),
      oF = IF(7662),
      rF = IF(7597),
      GF = IF(6909);
    FF.exports = function(FF, cF, IF) {
      cF = cF.length ? KF(cF, (function(FF) {
        return GF(FF) ? function(cF) {
          return sF(cF, 1 === FF.length ? FF[0] : FF)
        } : FF
      })) : [rF];
      var kF = -1;
      cF = KF(cF, bF(AF));
      var QF = uF(FF, (function(FF, IF, sF) {
        return {
          criteria: KF(cF, (function(cF) {
            return cF(FF)
          })),
          index: ++kF,
          value: FF
        }
      }));
      return iF(QF, (function(FF, cF) {
        return oF(FF, cF, IF)
      }))
    }
  },
  7607: FF => {
    FF.exports = function(FF) {
      return function(cF) {
        return null == cF ? void 0 : cF[FF]
      }
    }
  },
  7616: (FF, cF, IF) => {
    var KF = IF(6931);
    FF.exports = function(FF) {
      return function(cF) {
        return KF(cF, FF)
      }
    }
  },
  7229: FF => {
    var cF = Math.ceil,
      IF = Math.max;
    FF.exports = function(FF, KF, sF, AF) {
      for (var uF = -1, iF = IF(cF((KF - FF) / (sF || 1)), 0), bF = Array(iF); iF--;) bF[AF ? iF : ++uF] = FF, FF += sF;
      return bF
    }
  },
  7675: (FF, cF, IF) => {
    var KF = IF(7597),
      sF = IF(7684),
      AF = IF(7700);
    FF.exports = function(FF, cF) {
      return AF(sF(FF, cF, KF), FF + "")
    }
  },
  7703: (FF, cF, IF) => {
    var KF = IF(7711),
      sF = IF(7715),
      AF = IF(7597),
      uF = sF ? function(FF, cF) {
        return sF(FF, "toString", {
          configurable: !0,
          enumerable: !1,
          value: KF(cF),
          writable: !0
        })
      } : AF;
    FF.exports = uF
  },
  7861: FF => {
    FF.exports = function(FF, cF, IF) {
      var KF = -1,
        sF = FF.length;
      cF < 0 && (cF = -cF > sF ? 0 : sF + cF), (IF = IF > sF ? sF : IF) < 0 && (IF += sF), sF = cF > IF ? 0 : IF - cF >>> 0, cF >>>= 0;
      for (var AF = Array(sF); ++KF < sF;) AF[KF] = FF[KF + cF];
      return AF
    }
  },
  8130: (FF, cF, IF) => {
    var KF = IF(7630);
    FF.exports = function(FF, cF) {
      var IF;
      return KF(FF, (function(FF, KF, sF) {
        return !(IF = cF(FF, KF, sF))
      })), !!IF
    }
  },
  7654: FF => {
    FF.exports = function(FF, cF) {
      var IF = FF.length;
      for (FF.sort(cF); IF--;) FF[IF] = FF[IF].value;
      return FF
    }
  },
  7467: FF => {
    FF.exports = function(FF, cF) {
      for (var IF = -1, KF = Array(FF); ++IF < FF;) KF[IF] = cF(IF);
      return KF
    }
  },
  7149: (FF, cF, IF) => {
    var KF = IF(6878),
      sF = IF(7154),
      AF = IF(6909),
      uF = IF(6870),
      iF = KF ? KF.prototype : void 0,
      bF = iF ? iF.toString : void 0;
    FF.exports = function FF(cF) {
      if ("string" == typeof cF) return cF;
      if (AF(cF)) return sF(cF, FF) + "";
      if (uF(cF)) return bF ? bF.call(cF) : "";
      var IF = cF + "";
      return "0" == IF && 1 / cF == -1 / 0 ? "-0" : IF
    }
  },
  6852: (FF, cF, IF) => {
    var KF = IF(6861),
      sF = /^\s+/;
    FF.exports = function(FF) {
      return FF ? FF.slice(0, KF(FF) + 1).replace(sF, "") : FF
    }
  },
  7497: FF => {
    FF.exports = function(FF) {
      return function(cF) {
        return FF(cF)
      }
    }
  },
  7764: (FF, cF, IF) => {
    var KF = IF(7376),
      sF = IF(7771),
      AF = IF(7800),
      uF = IF(7404),
      iF = IF(7807),
      bF = IF(7424);
    FF.exports = function(FF, cF, IF) {
      var oF = -1,
        rF = sF,
        GF = FF.length,
        kF = !0,
        QF = [],
        YF = QF;
      if (IF) kF = !1, rF = AF;
      else if (GF >= 200) {
        var zF = cF ? null : iF(FF);
        if (zF) return bF(zF);
        kF = !1, rF = uF, YF = new KF
      } else YF = cF ? [] : QF;
      FF: for (; ++oF < GF;) {
        var BF = FF[oF],
          JF = cF ? cF(BF) : BF;
        if (BF = IF || 0 !== BF ? BF : 0, kF && JF === JF) {
          for (var SF = YF.length; SF--;)
            if (YF[SF] === JF) continue FF;
          cF && YF.push(JF), QF.push(BF)
        } else rF(YF, JF, IF) || (YF !== QF && YF.push(JF), QF.push(BF))
      }
      return QF
    }
  },
  7404: FF => {
    FF.exports = function(FF, cF) {
      return FF.has(cF)
    }
  },
  6936: (FF, cF, IF) => {
    var KF = IF(6909),
      sF = IF(6938),
      AF = IF(6943),
      uF = IF(7146);
    FF.exports = function(FF, cF) {
      return KF(FF) ? FF : sF(FF, cF) ? [FF] : AF(uF(FF))
    }
  },
  7854: (FF, cF, IF) => {
    var KF = IF(7861);
    FF.exports = function(FF, cF, IF) {
      var sF = FF.length;
      return IF = void 0 === IF ? sF : IF, !cF && IF >= sF ? FF : KF(FF, cF, IF)
    }
  },
  7671: (FF, cF, IF) => {
    var KF = IF(6870);
    FF.exports = function(FF, cF) {
      if (FF !== cF) {
        var IF = void 0 !== FF,
          sF = null === FF,
          AF = FF === FF,
          uF = KF(FF),
          iF = void 0 !== cF,
          bF = null === cF,
          oF = cF === cF,
          rF = KF(cF);
        if (!bF && !rF && !uF && FF > cF || uF && iF && oF && !bF && !rF || sF && iF && oF || !IF && oF || !AF) return 1;
        if (!sF && !uF && !rF && FF < cF || rF && IF && AF && !sF && !uF || bF && IF && AF || !iF && AF || !oF) return -1
      }
      return 0
    }
  },
  7662: (FF, cF, IF) => {
    var KF = IF(7671);
    FF.exports = function(FF, cF, IF) {
      for (var sF = -1, AF = FF.criteria, uF = cF.criteria, iF = AF.length, bF = IF.length; ++sF < iF;) {
        var oF = KF(AF[sF], uF[sF]);
        if (oF) return sF >= bF ? oF : oF * ("desc" == IF[sF] ? -1 : 1)
      }
      return FF.index - cF.index
    }
  },
  7028: (FF, cF, IF) => {
    var KF = IF(6840)["__core-js_shared__"];
    FF.exports = KF
  },
  7646: (FF, cF, IF) => {
    var KF = IF(7243);
    FF.exports = function(FF, cF) {
      return function(IF, sF) {
        if (null == IF) return IF;
        if (!KF(IF)) return FF(IF, sF);
        for (var AF = IF.length, uF = cF ? AF : -1, iF = Object(IF);
          (cF ? uF-- : ++uF < AF) && !1 !== sF(iF[uF], uF, iF););
        return IF
      }
    }
  },
  7643: FF => {
    FF.exports = function(FF) {
      return function(cF, IF, KF) {
        for (var sF = -1, AF = Object(cF), uF = KF(cF), iF = uF.length; iF--;) {
          var bF = uF[FF ? iF : ++sF];
          if (!1 === IF(AF[bF], bF, AF)) break
        }
        return cF
      }
    }
  },
  7846: (FF, cF, IF) => {
    var KF = IF(7854),
      sF = IF(7868),
      AF = IF(7875),
      uF = IF(7146);
    FF.exports = function(FF) {
      return function(cF) {
        cF = uF(cF);
        var IF = sF(cF) ? AF(cF) : void 0,
          iF = IF ? IF[0] : cF.charAt(0),
          bF = IF ? KF(IF, 1).join("") : cF.slice(1);
        return iF[FF]() + bF
      }
    }
  },
  8153: (FF, cF, IF) => {
    var KF = IF(7313),
      sF = IF(7243),
      AF = IF(7457);
    FF.exports = function(FF) {
      return function(cF, IF, uF) {
        var iF = Object(cF);
        if (!sF(cF)) {
          var bF = KF(IF, 3);
          cF = AF(cF), IF = function(FF) {
            return bF(iF[FF], FF, iF)
          }
        }
        var oF = FF(cF, IF, uF);
        return oF > -1 ? iF[bF ? cF[oF] : oF] : void 0
      }
    }
  },
  7221: (FF, cF, IF) => {
    var KF = IF(7229),
      sF = IF(7236),
      AF = IF(7261);
    FF.exports = function(FF) {
      return function(cF, IF, uF) {
        return uF && "number" != typeof uF && sF(cF, IF, uF) && (IF = uF = void 0), cF = AF(cF), void 0 === IF ? (IF = cF, cF = 0) : IF = AF(IF), uF = void 0 === uF ? cF < IF ? 1 : -1 : AF(uF), KF(cF, IF, uF, FF)
      }
    }
  },
  7807: (FF, cF, IF) => {
    var KF = IF(7542),
      sF = IF(7816),
      AF = IF(7424),
      uF = KF && 1 / AF(new KF([, -0]))[1] == 1 / 0 ? function(FF) {
        return new KF(FF)
      } : sF;
    FF.exports = uF
  },
  7715: (FF, cF, IF) => {
    var KF = IF(7e3),
      sF = function() {
        try {
          var FF = KF(Object, "defineProperty");
          return FF({}, "", {}), FF
        } catch (cF) {}
      }();
    FF.exports = sF
  },
  7368: (FF, cF, IF) => {
    var KF = IF(7376),
      sF = IF(7397),
      AF = IF(7404);
    FF.exports = function(FF, cF, IF, uF, iF, bF) {
      var oF = 1 & IF,
        rF = FF.length,
        GF = cF.length;
      if (rF != GF && !(oF && GF > rF)) return !1;
      var kF = bF.get(FF),
        QF = bF.get(cF);
      if (kF && QF) return kF == cF && QF == FF;
      var YF = -1,
        zF = !0,
        BF = 2 & IF ? new KF : void 0;
      for (bF.set(FF, cF), bF.set(cF, FF); ++YF < rF;) {
        var JF = FF[YF],
          SF = cF[YF];
        if (uF) var VF = oF ? uF(SF, JF, YF, cF, FF, bF) : uF(JF, SF, YF, FF, cF, bF);
        if (void 0 !== VF) {
          if (VF) continue;
          zF = !1;
          break
        }
        if (BF) {
          if (!sF(cF, (function(FF, cF) {
              if (!AF(BF, cF) && (JF === FF || iF(JF, FF, IF, uF, bF))) return BF.push(cF)
            }))) {
            zF = !1;
            break
          }
        } else if (JF !== SF && !iF(JF, SF, IF, uF, bF)) {
          zF = !1;
          break
        }
      }
      return bF.delete(FF), bF.delete(cF), zF
    }
  },
  7410: (FF, cF, IF) => {
    var KF = IF(6878),
      sF = IF(7417),
      AF = IF(7084),
      uF = IF(7368),
      iF = IF(7420),
      bF = IF(7424),
      oF = KF ? KF.prototype : void 0,
      rF = oF ? oF.valueOf : void 0;
    FF.exports = function(FF, cF, IF, KF, oF, GF, kF) {
      switch (IF) {
        case "[object DataView]":
          if (FF.byteLength != cF.byteLength || FF.byteOffset != cF.byteOffset) return !1;
          FF = FF.buffer, cF = cF.buffer;
        case "[object ArrayBuffer]":
          return !(FF.byteLength != cF.byteLength || !GF(new sF(FF), new sF(cF)));
        case "[object Boolean]":
        case "[object Date]":
        case "[object Number]":
          return AF(+FF, +cF);
        case "[object Error]":
          return FF.name == cF.name && FF.message == cF.message;
        case "[object RegExp]":
        case "[object String]":
          return FF == cF + "";
        case "[object Map]":
          var QF = iF;
        case "[object Set]":
          var YF = 1 & KF;
          if (QF || (QF = bF), FF.size != cF.size && !YF) return !1;
          var zF = kF.get(FF);
          if (zF) return zF == cF;
          KF |= 2, kF.set(FF, cF);
          var BF = uF(QF(FF), QF(cF), KF, oF, GF, kF);
          return kF.delete(FF), BF;
        case "[object Symbol]":
          if (rF) return rF.call(FF) == rF.call(cF)
      }
      return !1
    }
  },
  7429: (FF, cF, IF) => {
    var KF = IF(7433),
      sF = Object.prototype.hasOwnProperty;
    FF.exports = function(FF, cF, IF, AF, uF, iF) {
      var bF = 1 & IF,
        oF = KF(FF),
        rF = oF.length;
      if (rF != KF(cF).length && !bF) return !1;
      for (var GF = rF; GF--;) {
        var kF = oF[GF];
        if (!(bF ? kF in cF : sF.call(cF, kF))) return !1
      }
      var QF = iF.get(FF),
        YF = iF.get(cF);
      if (QF && YF) return QF == cF && YF == FF;
      var zF = !0;
      iF.set(FF, cF), iF.set(cF, FF);
      for (var BF = bF; ++GF < rF;) {
        var JF = FF[kF = oF[GF]],
          SF = cF[kF];
        if (AF) var VF = bF ? AF(SF, JF, kF, cF, FF, iF) : AF(JF, SF, kF, FF, cF, iF);
        if (!(void 0 === VF ? JF === SF || uF(JF, SF, IF, AF, iF) : VF)) {
          zF = !1;
          break
        }
        BF || (BF = "constructor" == kF)
      }
      if (zF && !BF) {
        var tF = FF.constructor,
          RF = cF.constructor;
        tF == RF || !("constructor" in FF) || !("constructor" in cF) || "function" == typeof tF && tF instanceof tF && "function" == typeof RF && RF instanceof RF || (zF = !1)
      }
      return iF.delete(FF), iF.delete(cF), zF
    }
  },
  6842: (FF, cF, IF) => {
    var KF = "object" == typeof IF.g && IF.g && IF.g.Object === Object && IF.g;
    FF.exports = KF
  },
  7433: (FF, cF, IF) => {
    var KF = IF(7438),
      sF = IF(7445),
      AF = IF(7457);
    FF.exports = function(FF) {
      return KF(FF, AF, sF)
    }
  },
  7120: (FF, cF, IF) => {
    var KF = IF(7129);
    FF.exports = function(FF, cF) {
      var IF = FF.__data__;
      return KF(cF) ? IF["string" == typeof cF ? "string" : "hash"] : IF.map
    }
  },
  7554: (FF, cF, IF) => {
    var KF = IF(7559),
      sF = IF(7457);
    FF.exports = function(FF) {
      for (var cF = sF(FF), IF = cF.length; IF--;) {
        var AF = cF[IF],
          uF = FF[AF];
        cF[IF] = [AF, uF, KF(uF)]
      }
      return cF
    }
  },
  7e3: (FF, cF, IF) => {
    var KF = IF(7007),
      sF = IF(7038);
    FF.exports = function(FF, cF) {
      var IF = sF(FF, cF);
      return KF(IF) ? IF : void 0
    }
  },
  8108: (FF, cF, IF) => {
    var KF = IF(7521)(Object.getPrototypeOf, Object);
    FF.exports = KF
  },
  6881: (FF, cF, IF) => {
    var KF = IF(6878),
      sF = Object.prototype,
      AF = sF.hasOwnProperty,
      uF = sF.toString,
      iF = KF ? KF.toStringTag : void 0;
    FF.exports = function(FF) {
      var cF = AF.call(FF, iF),
        IF = FF[iF];
      try {
        FF[iF] = void 0;
        var KF = !0
      } catch (bF) {}
      var sF = uF.call(FF);
      return KF && (cF ? FF[iF] = IF : delete FF[iF]), sF
    }
  },
  7445: (FF, cF, IF) => {
    var KF = IF(7450),
      sF = IF(7454),
      AF = Object.prototype.propertyIsEnumerable,
      uF = Object.getOwnPropertySymbols,
      iF = uF ? function(FF) {
        return null == FF ? [] : (FF = Object(FF), KF(uF(FF), (function(cF) {
          return AF.call(FF, cF)
        })))
      } : sF;
    FF.exports = iF
  },
  7530: (FF, cF, IF) => {
    var KF = IF(7538),
      sF = IF(7107),
      AF = IF(7540),
      uF = IF(7542),
      iF = IF(7550),
      bF = IF(6874),
      oF = IF(7034),
      rF = "[object Map]",
      GF = "[object Promise]",
      kF = "[object Set]",
      QF = "[object WeakMap]",
      YF = "[object DataView]",
      zF = oF(KF),
      BF = oF(sF),
      JF = oF(AF),
      SF = oF(uF),
      VF = oF(iF),
      tF = bF;
    (KF && tF(new KF(new ArrayBuffer(1))) != YF || sF && tF(new sF) != rF || AF && tF(AF.resolve()) != GF || uF && tF(new uF) != kF || iF && tF(new iF) != QF) && (tF = function(FF) {
      var cF = bF(FF),
        IF = "[object Object]" == cF ? FF.constructor : void 0,
        KF = IF ? oF(IF) : "";
      if (KF) switch (KF) {
        case zF:
          return YF;
        case BF:
          return rF;
        case JF:
          return GF;
        case SF:
          return kF;
        case VF:
          return QF
      }
      return cF
    }), FF.exports = tF
  },
  7038: FF => {
    FF.exports = function(FF, cF) {
      return null == FF ? void 0 : FF[cF]
    }
  },
  7588: (FF, cF, IF) => {
    var KF = IF(6936),
      sF = IF(7292),
      AF = IF(6909),
      uF = IF(7253),
      iF = IF(7246),
      bF = IF(7160);
    FF.exports = function(FF, cF, IF) {
      for (var oF = -1, rF = (cF = KF(cF, FF)).length, GF = !1; ++oF < rF;) {
        var kF = bF(cF[oF]);
        if (!(GF = null != FF && IF(FF, kF))) break;
        FF = FF[kF]
      }
      return GF || ++oF != rF ? GF : !!(rF = null == FF ? 0 : FF.length) && iF(rF) && uF(kF, rF) && (AF(FF) || sF(FF))
    }
  },
  7868: FF => {
    var cF = RegExp("[\\u200d\\ud800-\\udfff\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff\\ufe0e\\ufe0f]");
    FF.exports = function(FF) {
      return cF.test(FF)
    }
  },
  6987: (FF, cF, IF) => {
    var KF = IF(6991);
    FF.exports = function() {
      this.__data__ = KF ? KF(null) : {}, this.size = 0
    }
  },
  7041: FF => {
    FF.exports = function(FF) {
      var cF = this.has(FF) && delete this.__data__[FF];
      return this.size -= cF ? 1 : 0, cF
    }
  },
  7049: (FF, cF, IF) => {
    var KF = IF(6991),
      sF = Object.prototype.hasOwnProperty;
    FF.exports = function(FF) {
      var cF = this.__data__;
      if (KF) {
        var IF = cF[FF];
        return "__lodash_hash_undefined__" === IF ? void 0 : IF
      }
      return sF.call(cF, FF) ? cF[FF] : void 0
    }
  },
  7052: (FF, cF, IF) => {
    var KF = IF(6991),
      sF = Object.prototype.hasOwnProperty;
    FF.exports = function(FF) {
      var cF = this.__data__;
      return KF ? void 0 !== cF[FF] : sF.call(cF, FF)
    }
  },
  7055: (FF, cF, IF) => {
    var KF = IF(6991);
    FF.exports = function(FF, cF) {
      var IF = this.__data__;
      return this.size += this.has(FF) ? 0 : 1, IF[FF] = KF && void 0 === cF ? "__lodash_hash_undefined__" : cF, this
    }
  },
  7286: (FF, cF, IF) => {
    var KF = IF(6878),
      sF = IF(7292),
      AF = IF(6909),
      uF = KF ? KF.isConcatSpreadable : void 0;
    FF.exports = function(FF) {
      return AF(FF) || sF(FF) || !!(uF && FF && FF[uF])
    }
  },
  7253: FF => {
    var cF = /^(?:0|[1-9]\d*)$/;
    FF.exports = function(FF, IF) {
      var KF = typeof FF;
      return !!(IF = null == IF ? 9007199254740991 : IF) && ("number" == KF || "symbol" != KF && cF.test(FF)) && FF > -1 && FF % 1 == 0 && FF < IF
    }
  },
  7236: (FF, cF, IF) => {
    var KF = IF(7084),
      sF = IF(7243),
      AF = IF(7253),
      uF = IF(6822);
    FF.exports = function(FF, cF, IF) {
      if (!uF(IF)) return !1;
      var iF = typeof cF;
      return !!("number" == iF ? sF(IF) && AF(cF, IF.length) : "string" == iF && cF in IF) && KF(IF[cF], FF)
    }
  },
  6938: (FF, cF, IF) => {
    var KF = IF(6909),
      sF = IF(6870),
      AF = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
      uF = /^\w*$/;
    FF.exports = function(FF, cF) {
      if (KF(FF)) return !1;
      var IF = typeof FF;
      return !("number" != IF && "symbol" != IF && "boolean" != IF && null != FF && !sF(FF)) || (uF.test(FF) || !AF.test(FF) || null != cF && FF in Object(cF))
    }
  },
  7129: FF => {
    FF.exports = function(FF) {
      var cF = typeof FF;
      return "string" == cF || "number" == cF || "symbol" == cF || "boolean" == cF ? "__proto__" !== FF : null === FF
    }
  },
  7020: (FF, cF, IF) => {
    var KF = IF(7028),
      sF = function() {
        var FF = /[^.]+$/.exec(KF && KF.keys && KF.keys.IE_PROTO || "");
        return FF ? "Symbol(src)_1." + FF : ""
      }();
    FF.exports = function(FF) {
      return !!sF && sF in FF
    }
  },
  7510: FF => {
    var cF = Object.prototype;
    FF.exports = function(FF) {
      var IF = FF && FF.constructor;
      return FF === ("function" == typeof IF && IF.prototype || cF)
    }
  },
  7559: (FF, cF, IF) => {
    var KF = IF(6822);
    FF.exports = function(FF) {
      return FF === FF && !KF(FF)
    }
  },
  7066: FF => {
    FF.exports = function() {
      this.__data__ = [], this.size = 0
    }
  },
  7074: (FF, cF, IF) => {
    var KF = IF(7081),
      sF = Array.prototype.splice;
    FF.exports = function(FF) {
      var cF = this.__data__,
        IF = KF(cF, FF);
      return !(IF < 0) && (IF == cF.length - 1 ? cF.pop() : sF.call(cF, IF, 1), --this.size, !0)
    }
  },
  7088: (FF, cF, IF) => {
    var KF = IF(7081);
    FF.exports = function(FF) {
      var cF = this.__data__,
        IF = KF(cF, FF);
      return IF < 0 ? void 0 : cF[IF][1]
    }
  },
  7095: (FF, cF, IF) => {
    var KF = IF(7081);
    FF.exports = function(FF) {
      return KF(this.__data__, FF) > -1
    }
  },
  7101: (FF, cF, IF) => {
    var KF = IF(7081);
    FF.exports = function(FF, cF) {
      var IF = this.__data__,
        sF = KF(IF, FF);
      return sF < 0 ? (++this.size, IF.push([FF, cF])) : IF[sF][1] = cF, this
    }
  },
  6972: (FF, cF, IF) => {
    var KF = IF(6979),
      sF = IF(7057),
      AF = IF(7107);
    FF.exports = function() {
      this.size = 0, this.__data__ = {
        hash: new KF,
        map: new(AF || sF),
        string: new KF
      }
    }
  },
  7116: (FF, cF, IF) => {
    var KF = IF(7120);
    FF.exports = function(FF) {
      var cF = KF(this, FF).delete(FF);
      return this.size -= cF ? 1 : 0, cF
    }
  },
  7134: (FF, cF, IF) => {
    var KF = IF(7120);
    FF.exports = function(FF) {
      return KF(this, FF).get(FF)
    }
  },
  7139: (FF, cF, IF) => {
    var KF = IF(7120);
    FF.exports = function(FF) {
      return KF(this, FF).has(FF)
    }
  },
  7142: (FF, cF, IF) => {
    var KF = IF(7120);
    FF.exports = function(FF, cF) {
      var IF = KF(this, FF),
        sF = IF.size;
      return IF.set(FF, cF), this.size += IF.size == sF ? 0 : 1, this
    }
  },
  7420: FF => {
    FF.exports = function(FF) {
      var cF = -1,
        IF = Array(FF.size);
      return FF.forEach((function(FF, KF) {
        IF[++cF] = [KF, FF]
      })), IF
    }
  },
  7563: FF => {
    FF.exports = function(FF, cF) {
      return function(IF) {
        return null != IF && (IF[FF] === cF && (void 0 !== cF || FF in Object(IF)))
      }
    }
  },
  6952: (FF, cF, IF) => {
    var KF = IF(6961);
    FF.exports = function(FF) {
      var cF = KF(FF, (function(FF) {
          return 500 === IF.size && IF.clear(), FF
        })),
        IF = cF.cache;
      return cF
    }
  },
  6991: (FF, cF, IF) => {
    var KF = IF(7e3)(Object, "create");
    FF.exports = KF
  },
  7512: (FF, cF, IF) => {
    var KF = IF(7521)(Object.keys, Object);
    FF.exports = KF
  },
  7499: (FF, cF, IF) => {
    FF = IF.nmd(FF);
    var KF = IF(6842),
      sF = cF && !cF.nodeType && cF,
      AF = sF && FF && !FF.nodeType && FF,
      uF = AF && AF.exports === sF && KF.process,
      iF = function() {
        try {
          var FF = AF && AF.require && AF.require("util").types;
          return FF || uF && uF.binding && uF.binding("util")
        } catch (cF) {}
      }();
    FF.exports = iF
  },
  6889: FF => {
    var cF = Object.prototype.toString;
    FF.exports = function(FF) {
      return cF.call(FF)
    }
  },
  7521: FF => {
    FF.exports = function(FF, cF) {
      return function(IF) {
        return FF(cF(IF))
      }
    }
  },
  7684: (FF, cF, IF) => {
    var KF = IF(7692),
      sF = Math.max;
    FF.exports = function(FF, cF, IF) {
      return cF = sF(void 0 === cF ? FF.length - 1 : cF, 0),
        function() {
          for (var AF = arguments, uF = -1, iF = sF(AF.length - cF, 0), bF = Array(iF); ++uF < iF;) bF[uF] = AF[cF + uF];
          uF = -1;
          for (var oF = Array(cF + 1); ++uF < cF;) oF[uF] = AF[uF];
          return oF[cF] = IF(bF), KF(FF, this, oF)
        }
    }
  },
  6840: (FF, cF, IF) => {
    var KF = IF(6842),
      sF = "object" == typeof self && self && self.Object === Object && self,
      AF = KF || sF || Function("return this")();
    FF.exports = AF
  },
  7380: FF => {
    FF.exports = function(FF) {
      return this.__data__.set(FF, "__lodash_hash_undefined__"), this
    }
  },
  7389: FF => {
    FF.exports = function(FF) {
      return this.__data__.has(FF)
    }
  },
  7424: FF => {
    FF.exports = function(FF) {
      var cF = -1,
        IF = Array(FF.size);
      return FF.forEach((function(FF) {
        IF[++cF] = FF
      })), IF
    }
  },
  7700: (FF, cF, IF) => {
    var KF = IF(7703),
      sF = IF(7724)(KF);
    FF.exports = sF
  },
  7724: FF => {
    var cF = Date.now;
    FF.exports = function(FF) {
      var IF = 0,
        KF = 0;
      return function() {
        var sF = cF(),
          AF = 16 - (sF - KF);
        if (KF = sF, AF > 0) {
          if (++IF >= 800) return arguments[0]
        } else IF = 0;
        return FF.apply(void 0, arguments)
      }
    }
  },
  7333: (FF, cF, IF) => {
    var KF = IF(7057);
    FF.exports = function() {
      this.__data__ = new KF, this.size = 0
    }
  },
  7337: FF => {
    FF.exports = function(FF) {
      var cF = this.__data__,
        IF = cF.delete(FF);
      return this.size = cF.size, IF
    }
  },
  7339: FF => {
    FF.exports = function(FF) {
      return this.__data__.get(FF)
    }
  },
  7347: FF => {
    FF.exports = function(FF) {
      return this.__data__.has(FF)
    }
  },
  7351: (FF, cF, IF) => {
    var KF = IF(7057),
      sF = IF(7107),
      AF = IF(6966);
    FF.exports = function(FF, cF) {
      var IF = this.__data__;
      if (IF instanceof KF) {
        var uF = IF.__data__;
        if (!sF || uF.length < 199) return uF.push([FF, cF]), this.size = ++IF.size, this;
        IF = this.__data__ = new AF(uF)
      }
      return IF.set(FF, cF), this.size = IF.size, this
    }
  },
  7793: FF => {
    FF.exports = function(FF, cF, IF) {
      for (var KF = IF - 1, sF = FF.length; ++KF < sF;)
        if (FF[KF] === cF) return KF;
      return -1
    }
  },
  7875: (FF, cF, IF) => {
    var KF = IF(7882),
      sF = IF(7868),
      AF = IF(7891);
    FF.exports = function(FF) {
      return sF(FF) ? AF(FF) : KF(FF)
    }
  },
  6943: (FF, cF, IF) => {
    var KF = IF(6952),
      sF = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
      AF = /\\(\\)?/g,
      uF = KF((function(FF) {
        var cF = [];
        return 46 === FF.charCodeAt(0) && cF.push(""), FF.replace(sF, (function(FF, IF, KF, sF) {
          cF.push(KF ? sF.replace(AF, "$1") : IF || FF)
        })), cF
      }));
    FF.exports = uF
  },
  7160: (FF, cF, IF) => {
    var KF = IF(6870);
    FF.exports = function(FF) {
      if ("string" == typeof FF || KF(FF)) return FF;
      var cF = FF + "";
      return "0" == cF && 1 / FF == -1 / 0 ? "-0" : cF
    }
  },
  7034: FF => {
    var cF = Function.prototype.toString;
    FF.exports = function(FF) {
      if (null != FF) {
        try {
          return cF.call(FF)
        } catch (IF) {}
        try {
          return FF + ""
        } catch (IF) {}
      }
      return ""
    }
  },
  6861: FF => {
    var cF = /\s/;
    FF.exports = function(FF) {
      for (var IF = FF.length; IF-- && cF.test(FF.charAt(IF)););
      return IF
    }
  },
  7891: FF => {
    var cF = "\\ud800-\\udfff",
      IF = "[" + cF + "]",
      KF = "[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]",
      sF = "\\ud83c[\\udffb-\\udfff]",
      AF = "[^" + cF + "]",
      uF = "(?:\\ud83c[\\udde6-\\uddff]){2}",
      iF = "[\\ud800-\\udbff][\\udc00-\\udfff]",
      bF = "(?:" + KF + "|" + sF + ")" + "?",
      oF = "[\\ufe0e\\ufe0f]?",
      rF = oF + bF + ("(?:\\u200d(?:" + [AF, uF, iF].join("|") + ")" + oF + bF + ")*"),
      GF = "(?:" + [AF + KF + "?", KF, uF, iF, IF].join("|") + ")",
      kF = RegExp(sF + "(?=" + sF + ")|" + GF + rF, "g");
    FF.exports = function(FF) {
      return FF.match(kF) || []
    }
  },
  7711: FF => {
    FF.exports = function(FF) {
      return function() {
        return FF
      }
    }
  },
  6813: (FF, cF, IF) => {
    var KF = IF(6822),
      sF = IF(6831),
      AF = IF(6845),
      uF = Math.max,
      iF = Math.min;
    FF.exports = function(FF, cF, IF) {
      var bF, oF, rF, GF, kF, QF, YF = 0,
        zF = !1,
        BF = !1,
        JF = !0;
      if ("function" != typeof FF) throw new TypeError("Expected a function");

      function SF(cF) {
        var IF = bF,
          KF = oF;
        return bF = oF = void 0, YF = cF, GF = FF.apply(KF, IF)
      }

      function VF(FF) {
        var IF = FF - QF;
        return void 0 === QF || IF >= cF || IF < 0 || BF && FF - YF >= rF
      }

      function tF() {
        var FF = sF();
        if (VF(FF)) return RF(FF);
        kF = setTimeout(tF, function(FF) {
          var IF = cF - (FF - QF);
          return BF ? iF(IF, rF - (FF - YF)) : IF
        }(FF))
      }

      function RF(FF) {
        return kF = void 0, JF && bF ? SF(FF) : (bF = oF = void 0, GF)
      }

      function pF() {
        var FF = sF(),
          IF = VF(FF);
        if (bF = arguments, oF = this, QF = FF, IF) {
          if (void 0 === kF) return function(FF) {
            return YF = FF, kF = setTimeout(tF, cF), zF ? SF(FF) : GF
          }(QF);
          if (BF) return clearTimeout(kF), kF = setTimeout(tF, cF), SF(QF)
        }
        return void 0 === kF && (kF = setTimeout(tF, cF)), GF
      }
      return cF = AF(cF) || 0, KF(IF) && (zF = !!IF.leading, rF = (BF = "maxWait" in IF) ? uF(AF(IF.maxWait) || 0, cF) : rF, JF = "trailing" in IF ? !!IF.trailing : JF), pF.cancel = function() {
        void 0 !== kF && clearTimeout(kF), YF = 0, bF = QF = oF = kF = void 0
      }, pF.flush = function() {
        return void 0 === kF ? GF : RF(sF())
      }, pF
    }
  },
  7084: FF => {
    FF.exports = function(FF, cF) {
      return FF === cF || FF !== FF && cF !== cF
    }
  },
  8060: (FF, cF, IF) => {
    var KF = IF(8067),
      sF = IF(8075),
      AF = IF(7313),
      uF = IF(6909),
      iF = IF(7236);
    FF.exports = function(FF, cF, IF) {
      var bF = uF(FF) ? KF : sF;
      return IF && iF(FF, cF, IF) && (cF = void 0), bF(FF, AF(cF, 3))
    }
  },
  8146: (FF, cF, IF) => {
    var KF = IF(8153)(IF(8159));
    FF.exports = KF
  },
  8159: (FF, cF, IF) => {
    var KF = IF(7783),
      sF = IF(7313),
      AF = IF(8163),
      uF = Math.max;
    FF.exports = function(FF, cF, IF) {
      var iF = null == FF ? 0 : FF.length;
      if (!iF) return -1;
      var bF = null == IF ? 0 : AF(IF);
      return bF < 0 && (bF = uF(iF + bF, 0)), KF(FF, sF(cF, 3), bF)
    }
  },
  7993: (FF, cF, IF) => {
    var KF = IF(7272),
      sF = IF(7995);
    FF.exports = function(FF, cF) {
      return KF(sF(FF, cF), 1)
    }
  },
  6924: (FF, cF, IF) => {
    var KF = IF(6931);
    FF.exports = function(FF, cF, IF) {
      var sF = null == FF ? void 0 : KF(FF, cF);
      return void 0 === sF ? IF : sF
    }
  },
  7577: (FF, cF, IF) => {
    var KF = IF(7584),
      sF = IF(7588);
    FF.exports = function(FF, cF) {
      return null != FF && sF(FF, cF, KF)
    }
  },
  7597: FF => {
    FF.exports = function(FF) {
      return FF
    }
  },
  7292: (FF, cF, IF) => {
    var KF = IF(7295),
      sF = IF(6892),
      AF = Object.prototype,
      uF = AF.hasOwnProperty,
      iF = AF.propertyIsEnumerable,
      bF = KF(function() {
        return arguments
      }()) ? KF : function(FF) {
        return sF(FF) && uF.call(FF, "callee") && !iF.call(FF, "callee")
      };
    FF.exports = bF
  },
  6909: FF => {
    var cF = Array.isArray;
    FF.exports = cF
  },
  7243: (FF, cF, IF) => {
    var KF = IF(7015),
      sF = IF(7246);
    FF.exports = function(FF) {
      return null != FF && sF(FF.length) && !KF(FF)
    }
  },
  8112: (FF, cF, IF) => {
    var KF = IF(6874),
      sF = IF(6892);
    FF.exports = function(FF) {
      return !0 === FF || !1 === FF || sF(FF) && "[object Boolean]" == KF(FF)
    }
  },
  7475: (FF, cF, IF) => {
    FF = IF.nmd(FF);
    var KF = IF(6840),
      sF = IF(7483),
      AF = cF && !cF.nodeType && cF,
      uF = AF && FF && !FF.nodeType && FF,
      iF = uF && uF.exports === AF ? KF.zG : void 0,
      bF = (iF ? iF.isBuffer : void 0) || sF;
    FF.exports = bF
  },
  8004: (FF, cF, IF) => {
    var KF = IF(7356);
    FF.exports = function(FF, cF) {
      return KF(FF, cF)
    }
  },
  7015: (FF, cF, IF) => {
    var KF = IF(6874),
      sF = IF(6822);
    FF.exports = function(FF) {
      if (!sF(FF)) return !1;
      var cF = KF(FF);
      return "[object Function]" == cF || "[object GeneratorFunction]" == cF || "[object AsyncFunction]" == cF || "[object Proxy]" == cF
    }
  },
  7246: FF => {
    FF.exports = function(FF) {
      return "number" == typeof FF && FF > -1 && FF % 1 == 0 && FF <= 9007199254740991
    }
  },
  6915: (FF, cF, IF) => {
    var KF = IF(6922);
    FF.exports = function(FF) {
      return KF(FF) && FF != +FF
    }
  },
  7169: FF => {
    FF.exports = function(FF) {
      return null == FF
    }
  },
  6922: (FF, cF, IF) => {
    var KF = IF(6874),
      sF = IF(6892);
    FF.exports = function(FF) {
      return "number" == typeof FF || sF(FF) && "[object Number]" == KF(FF)
    }
  },
  6822: FF => {
    FF.exports = function(FF) {
      var cF = typeof FF;
      return null != FF && ("object" == cF || "function" == cF)
    }
  },
  6892: FF => {
    FF.exports = function(FF) {
      return null != FF && "object" == typeof FF
    }
  },
  8104: (FF, cF, IF) => {
    var KF = IF(6874),
      sF = IF(8108),
      AF = IF(6892),
      uF = Function.prototype,
      iF = Object.prototype,
      bF = uF.toString,
      oF = iF.hasOwnProperty,
      rF = bF.call(Object);
    FF.exports = function(FF) {
      if (!AF(FF) || "[object Object]" != KF(FF)) return !1;
      var cF = sF(FF);
      if (null === cF) return !0;
      var IF = oF.call(cF, "constructor") && cF.constructor;
      return "function" == typeof IF && IF instanceof IF && bF.call(IF) == rF
    }
  },
  6903: (FF, cF, IF) => {
    var KF = IF(6874),
      sF = IF(6909),
      AF = IF(6892);
    FF.exports = function(FF) {
      return "string" == typeof FF || !sF(FF) && AF(FF) && "[object String]" == KF(FF)
    }
  },
  6870: (FF, cF, IF) => {
    var KF = IF(6874),
      sF = IF(6892);
    FF.exports = function(FF) {
      return "symbol" == typeof FF || sF(FF) && "[object Symbol]" == KF(FF)
    }
  },
  7485: (FF, cF, IF) => {
    var KF = IF(7494),
      sF = IF(7497),
      AF = IF(7499),
      uF = AF && AF.isTypedArray,
      iF = uF ? sF(uF) : KF;
    FF.exports = iF
  },
  7457: (FF, cF, IF) => {
    var KF = IF(7465),
      sF = IF(7506),
      AF = IF(7243);
    FF.exports = function(FF) {
      return AF(FF) ? KF(FF) : sF(FF)
    }
  },
  8095: FF => {
    FF.exports = function(FF) {
      var cF = null == FF ? 0 : FF.length;
      return cF ? FF[cF - 1] : void 0
    }
  },
  7995: (FF, cF, IF) => {
    var KF = IF(7154),
      sF = IF(7313),
      AF = IF(7625),
      uF = IF(6909);
    FF.exports = function(FF, cF) {
      return (uF(FF) ? KF : AF)(FF, sF(cF, 3))
    }
  },
  8049: (FF, cF, IF) => {
    var KF = IF(8054),
      sF = IF(7632),
      AF = IF(7313);
    FF.exports = function(FF, cF) {
      var IF = {};
      return cF = AF(cF, 3), sF(FF, (function(FF, sF, AF) {
        KF(IF, sF, cF(FF, sF, AF))
      })), IF
    }
  },
  7959: (FF, cF, IF) => {
    var KF = IF(7962),
      sF = IF(7967),
      AF = IF(7597);
    FF.exports = function(FF) {
      return FF && FF.length ? KF(FF, AF, sF) : void 0
    }
  },
  6961: (FF, cF, IF) => {
    var KF = IF(6966);

    function sF(FF, cF) {
      if ("function" != typeof FF || null != cF && "function" != typeof cF) throw new TypeError("Expected a function");
      var IF = function() {
        var KF = arguments,
          sF = cF ? cF.apply(this, KF) : KF[0],
          AF = IF.cache;
        if (AF.has(sF)) return AF.get(sF);
        var uF = FF.apply(this, KF);
        return IF.cache = AF.set(sF, uF) || AF, uF
      };
      return IF.cache = new(sF.Cache || KF), IF
    }
    sF.Cache = KF, FF.exports = sF
  },
  7976: (FF, cF, IF) => {
    var KF = IF(7962),
      sF = IF(7985),
      AF = IF(7597);
    FF.exports = function(FF) {
      return FF && FF.length ? KF(FF, AF, sF) : void 0
    }
  },
  7816: FF => {
    FF.exports = function() {}
  },
  6831: (FF, cF, IF) => {
    var KF = IF(6840);
    FF.exports = function() {
      return KF.Date.now()
    }
  },
  7605: (FF, cF, IF) => {
    var KF = IF(7607),
      sF = IF(7616),
      AF = IF(6938),
      uF = IF(7160);
    FF.exports = function(FF) {
      return AF(FF) ? KF(uF(FF)) : sF(FF)
    }
  },
  7213: (FF, cF, IF) => {
    var KF = IF(7221)();
    FF.exports = KF
  },
  8124: (FF, cF, IF) => {
    var KF = IF(7397),
      sF = IF(7313),
      AF = IF(8130),
      uF = IF(6909),
      iF = IF(7236);
    FF.exports = function(FF, cF, IF) {
      var bF = uF(FF) ? KF : AF;
      return IF && iF(FF, cF, IF) && (cF = void 0), bF(FF, sF(cF, 3))
    }
  },
  7270: (FF, cF, IF) => {
    var KF = IF(7272),
      sF = IF(7304),
      AF = IF(7675),
      uF = IF(7236),
      iF = AF((function(FF, cF) {
        if (null == FF) return [];
        var IF = cF.length;
        return IF > 1 && uF(FF, cF[0], cF[1]) ? cF = [] : IF > 2 && uF(cF[0], cF[1], cF[2]) && (cF = [cF[0]]), sF(FF, KF(cF, 1), [])
      }));
    FF.exports = iF
  },
  7454: FF => {
    FF.exports = function() {
      return []
    }
  },
  7483: FF => {
    FF.exports = function() {
      return !1
    }
  },
  6805: (FF, cF, IF) => {
    var KF = IF(6813),
      sF = IF(6822);
    FF.exports = function(FF, cF, IF) {
      var AF = !0,
        uF = !0;
      if ("function" != typeof FF) throw new TypeError("Expected a function");
      return sF(IF) && (AF = "leading" in IF ? !!IF.leading : AF, uF = "trailing" in IF ? !!IF.trailing : uF), KF(FF, cF, {
        leading: AF,
        maxWait: cF,
        trailing: uF
      })
    }
  },
  7261: (FF, cF, IF) => {
    var KF = IF(6845),
      sF = 1 / 0;
    FF.exports = function(FF) {
      return FF ? (FF = KF(FF)) === sF || FF === -1 / 0 ? 17976931348623157e292 * (FF < 0 ? -1 : 1) : FF === FF ? FF : 0 : 0 === FF ? FF : 0
    }
  },
  8163: (FF, cF, IF) => {
    var KF = IF(7261);
    FF.exports = function(FF) {
      var cF = KF(FF),
        IF = cF % 1;
      return cF === cF ? IF ? cF - IF : cF : 0
    }
  },
  6845: (FF, cF, IF) => {
    var KF = IF(6852),
      sF = IF(6822),
      AF = IF(6870),
      uF = /^[-+]0x[0-9a-f]+$/i,
      iF = /^0b[01]+$/i,
      bF = /^0o[0-7]+$/i,
      oF = parseInt;
    FF.exports = function(FF) {
      if ("number" == typeof FF) return FF;
      if (AF(FF)) return NaN;
      if (sF(FF)) {
        var cF = "function" == typeof FF.valueOf ? FF.valueOf() : FF;
        FF = sF(cF) ? cF + "" : cF
      }
      if ("string" != typeof FF) return 0 === FF ? FF : +FF;
      FF = KF(FF);
      var IF = iF.test(FF);
      return IF || bF.test(FF) ? oF(FF.slice(2), IF ? 2 : 8) : uF.test(FF) ? NaN : +FF
    }
  },
  7146: (FF, cF, IF) => {
    var KF = IF(7149);
    FF.exports = function(FF) {
      return null == FF ? "" : KF(FF)
    }
  },
  7757: (FF, cF, IF) => {
    var KF = IF(7313),
      sF = IF(7764);
    FF.exports = function(FF, cF) {
      return FF && FF.length ? sF(FF, KF(cF, 2)) : []
    }
  },
  7837: (FF, cF, IF) => {
    var KF = IF(7846)("toUpperCase");
    FF.exports = KF
  },
  7924: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => Xc
    });
    var KF = IF(83),
      sF = IF(6678),
      AF = IF.n(sF);
    const {
      getOwnPropertyNames: uF,
      getOwnPropertySymbols: iF
    } = Object, {
      hasOwnProperty: bF
    } = Object.prototype;

    function oF(FF, cF) {
      return function(IF, KF, sF) {
        return FF(IF, KF, sF) && cF(IF, KF, sF)
      }
    }

    function rF(FF) {
      return function(cF, IF, KF) {
        if (!cF || !IF || "object" !== typeof cF || "object" !== typeof IF) return FF(cF, IF, KF);
        const {
          cache: sF
        } = KF, AF = sF.get(cF), uF = sF.get(IF);
        if (AF && uF) return AF === IF && uF === cF;
        sF.set(cF, IF), sF.set(IF, cF);
        const iF = FF(cF, IF, KF);
        return sF.delete(cF), sF.delete(IF), iF
      }
    }

    function GF(FF) {
      return uF(FF).concat(iF(FF))
    }
    const kF = Object.hasOwn || ((FF, cF) => bF.call(FF, cF));

    function QF(FF, cF) {
      return FF === cF || !FF && !cF && FF !== FF && cF !== cF
    }
    const {
      getOwnPropertyDescriptor: YF,
      keys: zF
    } = Object;

    function BF(FF, cF) {
      return FF.byteLength === cF.byteLength && xF(new Uint8Array(FF), new Uint8Array(cF))
    }

    function JF(FF, cF, IF) {
      let KF = FF.length;
      if (cF.length !== KF) return !1;
      for (; KF-- > 0;)
        if (!IF.equals(FF[KF], cF[KF], KF, KF, FF, cF, IF)) return !1;
      return !0
    }

    function SF(FF, cF) {
      return FF.byteLength === cF.byteLength && xF(new Uint8Array(FF.buffer, FF.byteOffset, FF.byteLength), new Uint8Array(cF.buffer, cF.byteOffset, cF.byteLength))
    }

    function VF(FF, cF) {
      return QF(FF.getTime(), cF.getTime())
    }

    function tF(FF, cF) {
      return FF.name === cF.name && FF.message === cF.message && FF.cause === cF.cause && FF.stack === cF.stack
    }

    function RF(FF, cF) {
      return FF === cF
    }

    function pF(FF, cF, IF) {
      const KF = FF.size;
      if (KF !== cF.size) return !1;
      if (!KF) return !0;
      const sF = new Array(KF),
        AF = FF.entries();
      let uF, iF, bF = 0;
      for (;
        (uF = AF.next()) && !uF.done;) {
        const KF = cF.entries();
        let AF = !1,
          oF = 0;
        for (;
          (iF = KF.next()) && !iF.done;) {
          if (sF[oF]) {
            oF++;
            continue
          }
          const KF = uF.value,
            rF = iF.value;
          if (IF.equals(KF[0], rF[0], bF, oF, FF, cF, IF) && IF.equals(KF[1], rF[1], KF[0], rF[0], FF, cF, IF)) {
            AF = sF[oF] = !0;
            break
          }
          oF++
        }
        if (!AF) return !1;
        bF++
      }
      return !0
    }
    const fF = QF;

    function MF(FF, cF, IF) {
      const KF = zF(FF);
      let sF = KF.length;
      if (zF(cF).length !== sF) return !1;
      for (; sF-- > 0;)
        if (!qF(FF, cF, IF, KF[sF])) return !1;
      return !0
    }

    function eF(FF, cF, IF) {
      const KF = GF(FF);
      let sF, AF, uF, iF = KF.length;
      if (GF(cF).length !== iF) return !1;
      for (; iF-- > 0;) {
        if (sF = KF[iF], !qF(FF, cF, IF, sF)) return !1;
        if (AF = YF(FF, sF), uF = YF(cF, sF), (AF || uF) && (!AF || !uF || AF.configurable !== uF.configurable || AF.enumerable !== uF.enumerable || AF.writable !== uF.writable)) return !1
      }
      return !0
    }

    function DF(FF, cF) {
      return QF(FF.valueOf(), cF.valueOf())
    }

    function LF(FF, cF) {
      return FF.source === cF.source && FF.flags === cF.flags
    }

    function CF(FF, cF, IF) {
      const KF = FF.size;
      if (KF !== cF.size) return !1;
      if (!KF) return !0;
      const sF = new Array(KF),
        AF = FF.values();
      let uF, iF;
      for (;
        (uF = AF.next()) && !uF.done;) {
        const KF = cF.values();
        let AF = !1,
          bF = 0;
        for (;
          (iF = KF.next()) && !iF.done;) {
          if (!sF[bF] && IF.equals(uF.value, iF.value, uF.value, iF.value, FF, cF, IF)) {
            AF = sF[bF] = !0;
            break
          }
          bF++
        }
        if (!AF) return !1
      }
      return !0
    }

    function xF(FF, cF) {
      let IF = FF.byteLength;
      if (cF.byteLength !== IF || FF.byteOffset !== cF.byteOffset) return !1;
      for (; IF-- > 0;)
        if (FF[IF] !== cF[IF]) return !1;
      return !0
    }

    function aF(FF, cF) {
      return FF.hostname === cF.hostname && FF.pathname === cF.pathname && FF.protocol === cF.protocol && FF.port === cF.port && FF.hash === cF.hash && FF.username === cF.username && FF.password === cF.password
    }

    function qF(FF, cF, IF, KF) {
      return !("_owner" !== KF && "__o" !== KF && "__v" !== KF || !FF.$$typeof && !cF.$$typeof) || kF(cF, KF) && IF.equals(FF[KF], cF[KF], KF, KF, FF, cF, IF)
    }
    const PF = {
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
      TF = Object.prototype.toString;

    function dF(FF) {
      let {
        areArrayBuffersEqual: cF,
        areArraysEqual: IF,
        areDataViewsEqual: KF,
        areDatesEqual: sF,
        areErrorsEqual: AF,
        areFunctionsEqual: uF,
        areMapsEqual: iF,
        areNumbersEqual: bF,
        areObjectsEqual: oF,
        arePrimitiveWrappersEqual: rF,
        areRegExpsEqual: GF,
        areSetsEqual: kF,
        areTypedArraysEqual: QF,
        areUrlsEqual: YF,
        unknownTagComparators: zF
      } = FF;
      return function(FF, BF, JF) {
        if (FF === BF) return !0;
        if (null == FF || null == BF) return !1;
        const SF = typeof FF;
        if (SF !== typeof BF) return !1;
        if ("object" !== SF) return "number" === SF ? bF(FF, BF, JF) : "function" === SF && uF(FF, BF, JF);
        const VF = FF.constructor;
        if (VF !== BF.constructor) return !1;
        if (VF === Object) return oF(FF, BF, JF);
        if (Array.isArray(FF)) return IF(FF, BF, JF);
        if (VF === Date) return sF(FF, BF, JF);
        if (VF === RegExp) return GF(FF, BF, JF);
        if (VF === Map) return iF(FF, BF, JF);
        if (VF === Set) return kF(FF, BF, JF);
        const tF = TF.call(FF);
        if ("[object Date]" === tF) return sF(FF, BF, JF);
        if ("[object RegExp]" === tF) return GF(FF, BF, JF);
        if ("[object Map]" === tF) return iF(FF, BF, JF);
        if ("[object Set]" === tF) return kF(FF, BF, JF);
        if ("[object Object]" === tF) return "function" !== typeof FF.then && "function" !== typeof BF.then && oF(FF, BF, JF);
        if ("[object URL]" === tF) return YF(FF, BF, JF);
        if ("[object Error]" === tF) return AF(FF, BF, JF);
        if ("[object Arguments]" === tF) return oF(FF, BF, JF);
        if (PF[tF]) return QF(FF, BF, JF);
        if ("[object ArrayBuffer]" === tF) return cF(FF, BF, JF);
        if ("[object DataView]" === tF) return KF(FF, BF, JF);
        if ("[object Boolean]" === tF || "[object Number]" === tF || "[object String]" === tF) return rF(FF, BF, JF);
        if (zF) {
          let cF = zF[tF];
          if (!cF) {
            const IF = null != (RF = FF) ? RF[Symbol.toStringTag] : void 0;
            IF && (cF = zF[IF])
          }
          if (cF) return cF(FF, BF, JF)
        }
        var RF;
        return !1
      }
    }
    const XF = yF();
    yF({
      strict: !0
    }), yF({
      circular: !0
    }), yF({
      circular: !0,
      strict: !0
    }), yF({
      createInternalComparator: () => QF
    }), yF({
      strict: !0,
      createInternalComparator: () => QF
    }), yF({
      circular: !0,
      createInternalComparator: () => QF
    }), yF({
      circular: !0,
      createInternalComparator: () => QF,
      strict: !0
    });

    function yF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        circular: cF = !1,
        createInternalComparator: IF,
        createState: KF,
        strict: sF = !1
      } = FF, AF = function(FF) {
        let {
          circular: cF,
          createCustomConfig: IF,
          strict: KF
        } = FF, sF = {
          areArrayBuffersEqual: BF,
          areArraysEqual: KF ? eF : JF,
          areDataViewsEqual: SF,
          areDatesEqual: VF,
          areErrorsEqual: tF,
          areFunctionsEqual: RF,
          areMapsEqual: KF ? oF(pF, eF) : pF,
          areNumbersEqual: fF,
          areObjectsEqual: KF ? eF : MF,
          arePrimitiveWrappersEqual: DF,
          areRegExpsEqual: LF,
          areSetsEqual: KF ? oF(CF, eF) : CF,
          areTypedArraysEqual: KF ? oF(xF, eF) : xF,
          areUrlsEqual: aF,
          unknownTagComparators: void 0
        };
        if (IF && (sF = Object.assign({}, sF, IF(sF))), cF) {
          const FF = rF(sF.areArraysEqual),
            cF = rF(sF.areMapsEqual),
            IF = rF(sF.areObjectsEqual),
            KF = rF(sF.areSetsEqual);
          sF = Object.assign({}, sF, {
            areArraysEqual: FF,
            areMapsEqual: cF,
            areObjectsEqual: IF,
            areSetsEqual: KF
          })
        }
        return sF
      }(FF), uF = dF(AF);
      var iF;
      return function(FF) {
        let {
          circular: cF,
          comparator: IF,
          createState: KF,
          equals: sF,
          strict: AF
        } = FF;
        if (KF) return function(FF, uF) {
          const {
            cache: iF = (cF ? new WeakMap : void 0),
            meta: bF
          } = KF();
          return IF(FF, uF, {
            cache: iF,
            equals: sF,
            meta: bF,
            strict: AF
          })
        };
        if (cF) return function(FF, cF) {
          return IF(FF, cF, {
            cache: new WeakMap,
            equals: sF,
            meta: void 0,
            strict: AF
          })
        };
        const uF = {
          cache: void 0,
          equals: sF,
          meta: void 0,
          strict: AF
        };
        return function(FF, cF) {
          return IF(FF, cF, uF)
        }
      }({
        circular: cF,
        comparator: uF,
        createState: KF,
        equals: IF ? IF(uF) : (iF = uF, function(FF, cF, IF, KF, sF, AF, uF) {
          return iF(FF, cF, uF)
        }),
        strict: sF
      })
    }

    function lF(FF) {
      var cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        IF = -1;
      requestAnimationFrame((function KF(sF) {
        IF < 0 && (IF = sF), sF - IF > cF ? (FF(sF), IF = -1) : function(FF) {
          "undefined" !== typeof requestAnimationFrame && requestAnimationFrame(FF)
        }(KF)
      }))
    }

    function HF(FF) {
      return HF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, HF(FF)
    }

    function OF(FF) {
      return function(FF) {
        if (Array.isArray(FF)) return FF
      }(FF) || function(FF) {
        if ("undefined" !== typeof Symbol && null != FF[Symbol.iterator] || null != FF["@@iterator"]) return Array.from(FF)
      }(FF) || function(FF, cF) {
        if (!FF) return;
        if ("string" === typeof FF) return UF(FF, cF);
        var IF = Object.prototype.toString.call(FF).slice(8, -1);
        "Object" === IF && FF.constructor && (IF = FF.constructor.name);
        if ("Map" === IF || "Set" === IF) return Array.from(FF);
        if ("Arguments" === IF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(IF)) return UF(FF, cF)
      }(FF) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function UF(FF, cF) {
      (null == cF || cF > FF.length) && (cF = FF.length);
      for (var IF = 0, KF = new Array(cF); IF < cF; IF++) KF[IF] = FF[IF];
      return KF
    }

    function hF() {
      var FF = function() {
          return null
        },
        cF = !1,
        IF = function IF(KF) {
          if (!cF) {
            if (Array.isArray(KF)) {
              if (!KF.length) return;
              var sF = OF(KF),
                AF = sF[0],
                uF = sF.slice(1);
              return "number" === typeof AF ? void lF(IF.bind(null, uF), AF) : (IF(AF), void lF(IF.bind(null, uF)))
            }
            "object" === HF(KF) && FF(KF), "function" === typeof KF && KF()
          }
        };
      return {
        stop: function() {
          cF = !0
        },
        start: function(FF) {
          cF = !1, IF(FF)
        },
        subscribe: function(cF) {
          return FF = cF,
            function() {
              FF = function() {
                return null
              }
            }
        }
      }
    }

    function mF(FF) {
      return mF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, mF(FF)
    }

    function nF(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function ZF(FF) {
      for (var cF = 1; cF < arguments.length; cF++) {
        var IF = null != arguments[cF] ? arguments[cF] : {};
        cF % 2 ? nF(Object(IF), !0).forEach((function(cF) {
          jF(FF, cF, IF[cF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : nF(Object(IF)).forEach((function(cF) {
          Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
        }))
      }
      return FF
    }

    function jF(FF, cF, IF) {
      return (cF = function(FF) {
        var cF = function(FF, cF) {
          if ("object" !== mF(FF) || null === FF) return FF;
          var IF = FF[Symbol.toPrimitive];
          if (void 0 !== IF) {
            var KF = IF.call(FF, cF || "default");
            if ("object" !== mF(KF)) return KF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === cF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" === mF(cF) ? cF : String(cF)
      }(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }
    var NF = function(FF) {
        return FF
      },
      wF = function(FF, cF) {
        return Object.keys(cF).reduce((function(IF, KF) {
          return ZF(ZF({}, IF), {}, jF({}, KF, FF(KF, cF[KF])))
        }), {})
      },
      EF = function(FF, cF, IF) {
        return FF.map((function(FF) {
          return "".concat((KF = FF, KF.replace(/([A-Z])/g, (function(FF) {
            return "-".concat(FF.toLowerCase())
          }))), " ").concat(cF, "ms ").concat(IF);
          var KF
        })).join(",")
      };

    function gF(FF, cF) {
      return function(FF) {
        if (Array.isArray(FF)) return FF
      }(FF) || function(FF, cF) {
        var IF = null == FF ? null : "undefined" != typeof Symbol && FF[Symbol.iterator] || FF["@@iterator"];
        if (null != IF) {
          var KF, sF, AF, uF, iF = [],
            bF = !0,
            oF = !1;
          try {
            if (AF = (IF = IF.call(FF)).next, 0 === cF) {
              if (Object(IF) !== IF) return;
              bF = !1
            } else
              for (; !(bF = (KF = AF.call(IF)).done) && (iF.push(KF.value), iF.length !== cF); bF = !0);
          } catch (FF) {
            oF = !0, sF = FF
          } finally {
            try {
              if (!bF && null != IF.return && (uF = IF.return(), Object(uF) !== uF)) return
            } finally {
              if (oF) throw sF
            }
          }
          return iF
        }
      }(FF, cF) || vF(FF, cF) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function WF(FF) {
      return function(FF) {
        if (Array.isArray(FF)) return Fc(FF)
      }(FF) || function(FF) {
        if ("undefined" !== typeof Symbol && null != FF[Symbol.iterator] || null != FF["@@iterator"]) return Array.from(FF)
      }(FF) || vF(FF) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function vF(FF, cF) {
      if (FF) {
        if ("string" === typeof FF) return Fc(FF, cF);
        var IF = Object.prototype.toString.call(FF).slice(8, -1);
        return "Object" === IF && FF.constructor && (IF = FF.constructor.name), "Map" === IF || "Set" === IF ? Array.from(FF) : "Arguments" === IF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(IF) ? Fc(FF, cF) : void 0
      }
    }

    function Fc(FF, cF) {
      (null == cF || cF > FF.length) && (cF = FF.length);
      for (var IF = 0, KF = new Array(cF); IF < cF; IF++) KF[IF] = FF[IF];
      return KF
    }
    var cc = 1e-4,
      Ic = function(FF, cF) {
        return [0, 3 * FF, 3 * cF - 6 * FF, 3 * FF - 3 * cF + 1]
      },
      Kc = function(FF, cF) {
        return FF.map((function(FF, IF) {
          return FF * Math.pow(cF, IF)
        })).reduce((function(FF, cF) {
          return FF + cF
        }))
      },
      sc = function(FF, cF) {
        return function(IF) {
          var KF = Ic(FF, cF);
          return Kc(KF, IF)
        }
      },
      Ac = function() {
        for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
        var KF = cF[0],
          sF = cF[1],
          AF = cF[2],
          uF = cF[3];
        if (1 === cF.length) switch (cF[0]) {
          case "linear":
            KF = 0, sF = 0, AF = 1, uF = 1;
            break;
          case "ease":
            KF = .25, sF = .1, AF = .25, uF = 1;
            break;
          case "ease-in":
            KF = .42, sF = 0, AF = 1, uF = 1;
            break;
          case "ease-out":
            KF = .42, sF = 0, AF = .58, uF = 1;
            break;
          case "ease-in-out":
            KF = 0, sF = 0, AF = .58, uF = 1;
            break;
          default:
            var iF = cF[0].split("(");
            if ("cubic-bezier" === iF[0] && 4 === iF[1].split(")")[0].split(",").length) {
              var bF = gF(iF[1].split(")")[0].split(",").map((function(FF) {
                return parseFloat(FF)
              })), 4);
              KF = bF[0], sF = bF[1], AF = bF[2], uF = bF[3]
            }
        } [KF, AF, sF, uF].every((function(FF) {
          return "number" === typeof FF && FF >= 0 && FF <= 1
        }));
        var oF, rF, GF = sc(KF, AF),
          kF = sc(sF, uF),
          QF = (oF = KF, rF = AF, function(FF) {
            var cF = Ic(oF, rF),
              IF = [].concat(WF(cF.map((function(FF, cF) {
                return FF * cF
              })).slice(1)), [0]);
            return Kc(IF, FF)
          }),
          YF = function(FF) {
            for (var cF, IF = FF > 1 ? 1 : FF, KF = IF, sF = 0; sF < 8; ++sF) {
              var AF = GF(KF) - IF,
                uF = QF(KF);
              if (Math.abs(AF - IF) < cc || uF < cc) return kF(KF);
              KF = (cF = KF - AF / uF) > 1 ? 1 : cF < 0 ? 0 : cF
            }
            return kF(KF)
          };
        return YF.isStepper = !1, YF
      },
      uc = function() {
        for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
        var KF = cF[0];
        if ("string" === typeof KF) switch (KF) {
          case "ease":
          case "ease-in-out":
          case "ease-out":
          case "ease-in":
          case "linear":
            return Ac(KF);
          case "spring":
            return function() {
              var FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                cF = FF.stiff,
                IF = void 0 === cF ? 100 : cF,
                KF = FF.damping,
                sF = void 0 === KF ? 8 : KF,
                AF = FF.dt,
                uF = void 0 === AF ? 17 : AF,
                iF = function(FF, cF, KF) {
                  var AF = KF + (-(FF - cF) * IF - KF * sF) * uF / 1e3,
                    iF = KF * uF / 1e3 + FF;
                  return Math.abs(iF - cF) < cc && Math.abs(AF) < cc ? [cF, 0] : [iF, AF]
                };
              return iF.isStepper = !0, iF.dt = uF, iF
            }();
          default:
            if ("cubic-bezier" === KF.split("(")[0]) return Ac(KF)
        }
        return "function" === typeof KF ? KF : null
      };

    function ic(FF) {
      return ic = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, ic(FF)
    }

    function bc(FF) {
      return function(FF) {
        if (Array.isArray(FF)) return Yc(FF)
      }(FF) || function(FF) {
        if ("undefined" !== typeof Symbol && null != FF[Symbol.iterator] || null != FF["@@iterator"]) return Array.from(FF)
      }(FF) || Qc(FF) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function oc(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function rc(FF) {
      for (var cF = 1; cF < arguments.length; cF++) {
        var IF = null != arguments[cF] ? arguments[cF] : {};
        cF % 2 ? oc(Object(IF), !0).forEach((function(cF) {
          Gc(FF, cF, IF[cF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : oc(Object(IF)).forEach((function(cF) {
          Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
        }))
      }
      return FF
    }

    function Gc(FF, cF, IF) {
      return (cF = function(FF) {
        var cF = function(FF, cF) {
          if ("object" !== ic(FF) || null === FF) return FF;
          var IF = FF[Symbol.toPrimitive];
          if (void 0 !== IF) {
            var KF = IF.call(FF, cF || "default");
            if ("object" !== ic(KF)) return KF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === cF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" === ic(cF) ? cF : String(cF)
      }(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }

    function kc(FF, cF) {
      return function(FF) {
        if (Array.isArray(FF)) return FF
      }(FF) || function(FF, cF) {
        var IF = null == FF ? null : "undefined" != typeof Symbol && FF[Symbol.iterator] || FF["@@iterator"];
        if (null != IF) {
          var KF, sF, AF, uF, iF = [],
            bF = !0,
            oF = !1;
          try {
            if (AF = (IF = IF.call(FF)).next, 0 === cF) {
              if (Object(IF) !== IF) return;
              bF = !1
            } else
              for (; !(bF = (KF = AF.call(IF)).done) && (iF.push(KF.value), iF.length !== cF); bF = !0);
          } catch (FF) {
            oF = !0, sF = FF
          } finally {
            try {
              if (!bF && null != IF.return && (uF = IF.return(), Object(uF) !== uF)) return
            } finally {
              if (oF) throw sF
            }
          }
          return iF
        }
      }(FF, cF) || Qc(FF, cF) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Qc(FF, cF) {
      if (FF) {
        if ("string" === typeof FF) return Yc(FF, cF);
        var IF = Object.prototype.toString.call(FF).slice(8, -1);
        return "Object" === IF && FF.constructor && (IF = FF.constructor.name), "Map" === IF || "Set" === IF ? Array.from(FF) : "Arguments" === IF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(IF) ? Yc(FF, cF) : void 0
      }
    }

    function Yc(FF, cF) {
      (null == cF || cF > FF.length) && (cF = FF.length);
      for (var IF = 0, KF = new Array(cF); IF < cF; IF++) KF[IF] = FF[IF];
      return KF
    }
    var zc = function(FF, cF, IF) {
        return FF + (cF - FF) * IF
      },
      Bc = function(FF) {
        return FF.from !== FF.to
      },
      Jc = function FF(cF, IF, KF) {
        var sF = wF((function(FF, IF) {
          if (Bc(IF)) {
            var KF = kc(cF(IF.from, IF.to, IF.TB), 2),
              sF = KF[0],
              AF = KF[1];
            return rc(rc({}, IF), {}, {
              from: sF,
              TB: AF
            })
          }
          return IF
        }), IF);
        return KF < 1 ? wF((function(FF, cF) {
          return Bc(cF) ? rc(rc({}, cF), {}, {
            TB: zc(cF.TB, sF[FF].TB, KF),
            from: zc(cF.from, sF[FF].from, KF)
          }) : cF
        }), IF) : FF(cF, sF, KF - 1)
      };
    const Sc = function(FF, cF, IF, KF, sF) {
      var AF, uF, iF, bF, oF = (AF = FF, uF = cF, [Object.keys(AF), Object.keys(uF)].reduce((function(FF, cF) {
          return FF.filter((function(FF) {
            return cF.includes(FF)
          }))
        }))),
        rF = oF.reduce((function(IF, KF) {
          return rc(rc({}, IF), {}, Gc({}, KF, [FF[KF], cF[KF]]))
        }), {}),
        GF = oF.reduce((function(IF, KF) {
          return rc(rc({}, IF), {}, Gc({}, KF, {
            from: FF[KF],
            TB: 0,
            to: cF[KF]
          }))
        }), {}),
        kF = -1,
        QF = function() {
          return null
        };
      return QF = IF.isStepper ? function(KF) {
          iF || (iF = KF);
          var AF = (KF - iF) / IF.dt;
          GF = Jc(IF, GF, AF), sF(rc(rc(rc({}, FF), cF), wF((function(FF, cF) {
            return cF.from
          }), GF))), iF = KF, Object.values(GF).filter(Bc).length && (kF = requestAnimationFrame(QF))
        } : function(AF) {
          bF || (bF = AF);
          var uF = (AF - bF) / KF,
            iF = wF((function(FF, cF) {
              return zc.apply(void 0, bc(cF).concat([IF(uF)]))
            }), rF);
          if (sF(rc(rc(rc({}, FF), cF), iF)), uF < 1) kF = requestAnimationFrame(QF);
          else {
            var oF = wF((function(FF, cF) {
              return zc.apply(void 0, bc(cF).concat([IF(1)]))
            }), rF);
            sF(rc(rc(rc({}, FF), cF), oF))
          }
        },
        function() {
          return requestAnimationFrame(QF),
            function() {
              cancelAnimationFrame(kF)
            }
        }
    };

    function Vc(FF) {
      return Vc = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, Vc(FF)
    }
    var tc = ["children", "TG", "duration", "attributeName", "easing", "isActive", "steps", "from", "to", "canBegin", "onAnimationEnd", "shouldReAnimate", "onAnimationReStart"];

    function Rc(FF, cF) {
      if (null == FF) return {};
      var IF, KF, sF = function(FF, cF) {
        if (null == FF) return {};
        var IF, KF, sF = {},
          AF = Object.keys(FF);
        for (KF = 0; KF < AF.length; KF++) IF = AF[KF], cF.indexOf(IF) >= 0 || (sF[IF] = FF[IF]);
        return sF
      }(FF, cF);
      if (Object.getOwnPropertySymbols) {
        var AF = Object.getOwnPropertySymbols(FF);
        for (KF = 0; KF < AF.length; KF++) IF = AF[KF], cF.indexOf(IF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, IF) && (sF[IF] = FF[IF])
      }
      return sF
    }

    function pc(FF) {
      return function(FF) {
        if (Array.isArray(FF)) return fc(FF)
      }(FF) || function(FF) {
        if ("undefined" !== typeof Symbol && null != FF[Symbol.iterator] || null != FF["@@iterator"]) return Array.from(FF)
      }(FF) || function(FF, cF) {
        if (!FF) return;
        if ("string" === typeof FF) return fc(FF, cF);
        var IF = Object.prototype.toString.call(FF).slice(8, -1);
        "Object" === IF && FF.constructor && (IF = FF.constructor.name);
        if ("Map" === IF || "Set" === IF) return Array.from(FF);
        if ("Arguments" === IF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(IF)) return fc(FF, cF)
      }(FF) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function fc(FF, cF) {
      (null == cF || cF > FF.length) && (cF = FF.length);
      for (var IF = 0, KF = new Array(cF); IF < cF; IF++) KF[IF] = FF[IF];
      return KF
    }

    function Mc(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function ec(FF) {
      for (var cF = 1; cF < arguments.length; cF++) {
        var IF = null != arguments[cF] ? arguments[cF] : {};
        cF % 2 ? Mc(Object(IF), !0).forEach((function(cF) {
          Dc(FF, cF, IF[cF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : Mc(Object(IF)).forEach((function(cF) {
          Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
        }))
      }
      return FF
    }

    function Dc(FF, cF, IF) {
      return (cF = Cc(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }

    function Lc(FF, cF) {
      for (var IF = 0; IF < cF.length; IF++) {
        var KF = cF[IF];
        KF.enumerable = KF.enumerable || !1, KF.configurable = !0, "value" in KF && (KF.writable = !0), Object.defineProperty(FF, Cc(KF.key), KF)
      }
    }

    function Cc(FF) {
      var cF = function(FF, cF) {
        if ("object" !== Vc(FF) || null === FF) return FF;
        var IF = FF[Symbol.toPrimitive];
        if (void 0 !== IF) {
          var KF = IF.call(FF, cF || "default");
          if ("object" !== Vc(KF)) return KF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === cF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" === Vc(cF) ? cF : String(cF)
    }

    function xc(FF, cF) {
      return xc = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(FF, cF) {
        return FF.__proto__ = cF, FF
      }, xc(FF, cF)
    }

    function ac(FF) {
      var cF = function() {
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
        var IF, KF = Tc(FF);
        if (cF) {
          var sF = Tc(this).constructor;
          IF = Reflect.construct(KF, arguments, sF)
        } else IF = KF.apply(this, arguments);
        return qc(this, IF)
      }
    }

    function qc(FF, cF) {
      if (cF && ("object" === Vc(cF) || "function" === typeof cF)) return cF;
      if (void 0 !== cF) throw new TypeError("Derived constructors may only return object or undefined");
      return Pc(FF)
    }

    function Pc(FF) {
      if (void 0 === FF) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return FF
    }

    function Tc(FF) {
      return Tc = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(FF) {
        return FF.__proto__ || Object.getPrototypeOf(FF)
      }, Tc(FF)
    }
    var dc = function(FF) {
      ! function(FF, cF) {
        if ("function" !== typeof cF && null !== cF) throw new TypeError("Super expression must either be null or a function");
        FF.prototype = Object.create(cF && cF.prototype, {
          constructor: {
            value: FF,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(FF, "prototype", {
          writable: !1
        }), cF && xc(FF, cF)
      }(uF, FF);
      var cF, IF, sF, AF = ac(uF);

      function uF(FF, cF) {
        var IF;
        ! function(FF, cF) {
          if (!(FF instanceof cF)) throw new TypeError("Cannot call a class as a function")
        }(this, uF);
        var KF = (IF = AF.call(this, FF, cF)).props,
          sF = KF.isActive,
          iF = KF.attributeName,
          bF = KF.from,
          oF = KF.to,
          rF = KF.steps,
          GF = KF.children,
          kF = KF.duration;
        if (IF.handleStyleChange = IF.handleStyleChange.bind(Pc(IF)), IF.changeStyle = IF.changeStyle.bind(Pc(IF)), !sF || kF <= 0) return IF.state = {
          style: {}
        }, "function" === typeof GF && (IF.state = {
          style: oF
        }), qc(IF);
        if (rF && rF.length) IF.state = {
          style: rF[0].style
        };
        else if (bF) {
          if ("function" === typeof GF) return IF.state = {
            style: bF
          }, qc(IF);
          IF.state = {
            style: iF ? Dc({}, iF, bF) : bF
          }
        } else IF.state = {
          style: {}
        };
        return IF
      }
      return cF = uF, (IF = [{
        key: "componentDidMount",
        value: function() {
          var FF = this.props,
            cF = FF.isActive,
            IF = FF.canBegin;
          this.mounted = !0, cF && IF && this.runAnimation(this.props)
        }
      }, {
        key: "componentDidUpdate",
        value: function(FF) {
          var cF = this.props,
            IF = cF.isActive,
            KF = cF.canBegin,
            sF = cF.attributeName,
            AF = cF.shouldReAnimate,
            uF = cF.to,
            iF = cF.from,
            bF = this.state.style;
          if (KF)
            if (IF) {
              if (!(XF(FF.to, uF) && FF.canBegin && FF.isActive)) {
                var oF = !FF.canBegin || !FF.isActive;
                this.manager && this.manager.stop(), this.stopJSAnimation && this.stopJSAnimation();
                var rF = oF || AF ? iF : FF.to;
                if (this.state && bF) {
                  var GF = {
                    style: sF ? Dc({}, sF, rF) : rF
                  };
                  (sF && bF[sF] !== rF || !sF && bF !== rF) && this.setState(GF)
                }
                this.runAnimation(ec(ec({}, this.props), {}, {
                  from: rF,
                  TG: 0
                }))
              }
            } else {
              var kF = {
                style: sF ? Dc({}, sF, uF) : uF
              };
              this.state && bF && (sF && bF[sF] !== uF || !sF && bF !== uF) && this.setState(kF)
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
          var cF = this,
            IF = FF.from,
            KF = FF.to,
            sF = FF.duration,
            AF = FF.easing,
            uF = FF.TG,
            iF = FF.onAnimationEnd,
            bF = FF.onAnimationStart,
            oF = Sc(IF, KF, uc(AF), sF, this.changeStyle);
          this.manager.start([bF, uF, function() {
            cF.stopJSAnimation = oF()
          }, sF, iF])
        }
      }, {
        key: "runStepAnimation",
        value: function(FF) {
          var cF = this,
            IF = FF.steps,
            KF = FF.TG,
            sF = FF.onAnimationStart,
            AF = IF[0],
            uF = AF.style,
            iF = AF.duration,
            bF = void 0 === iF ? 0 : iF;
          return this.manager.start([sF].concat(pc(IF.reduce((function(FF, KF, sF) {
            if (0 === sF) return FF;
            var AF = KF.duration,
              uF = KF.easing,
              iF = void 0 === uF ? "ease" : uF,
              bF = KF.style,
              oF = KF.properties,
              rF = KF.onAnimationEnd,
              GF = sF > 0 ? IF[sF - 1] : KF,
              kF = oF || Object.keys(bF);
            if ("function" === typeof iF || "spring" === iF) return [].concat(pc(FF), [cF.runJSAnimation.bind(cF, {
              from: GF.style,
              to: bF,
              duration: AF,
              easing: iF
            }), AF]);
            var QF = EF(kF, AF, iF),
              YF = ec(ec(ec({}, GF.style), bF), {}, {
                transition: QF
              });
            return [].concat(pc(FF), [YF, AF, rF]).filter(NF)
          }), [uF, Math.max(bF, KF)])), [FF.onAnimationEnd]))
        }
      }, {
        key: "runAnimation",
        value: function(FF) {
          this.manager || (this.manager = hF());
          var cF = FF.TG,
            IF = FF.duration,
            KF = FF.attributeName,
            sF = FF.to,
            AF = FF.easing,
            uF = FF.onAnimationStart,
            iF = FF.onAnimationEnd,
            bF = FF.steps,
            oF = FF.children,
            rF = this.manager;
          if (this.unSubscribe = rF.subscribe(this.handleStyleChange), "function" !== typeof AF && "function" !== typeof oF && "spring" !== AF)
            if (bF.length > 1) this.runStepAnimation(FF);
            else {
              var GF = KF ? Dc({}, KF, sF) : sF,
                kF = EF(Object.keys(GF), IF, AF);
              rF.start([uF, cF, ec(ec({}, GF), {}, {
                transition: kF
              }), IF, iF])
            }
          else this.runJSAnimation(FF)
        }
      }, {
        key: "render",
        value: function() {
          var FF = this.props,
            cF = FF.children,
            IF = (FF.TG, FF.duration),
            sF = (FF.attributeName, FF.easing, FF.isActive),
            AF = (FF.steps, FF.from, FF.to, FF.canBegin, FF.onAnimationEnd, FF.shouldReAnimate, FF.onAnimationReStart, Rc(FF, tc)),
            uF = KF.Children.count(cF),
            iF = this.state.style;
          if ("function" === typeof cF) return cF(iF);
          if (!sF || 0 === uF || IF <= 0) return cF;
          var bF = function(FF) {
            var cF = FF.props,
              IF = cF.style,
              sF = void 0 === IF ? {} : IF,
              uF = cF.className;
            return (0, KF.cloneElement)(FF, ec(ec({}, AF), {}, {
              style: ec(ec({}, sF), iF),
              className: uF
            }))
          };
          return 1 === uF ? bF(KF.Children.only(cF)) : KF.createElement("div", null, KF.Children.map(cF, (function(FF) {
            return bF(FF)
          })))
        }
      }]) && Lc(cF.prototype, IF), sF && Lc(cF, sF), Object.defineProperty(cF, "prototype", {
        writable: !1
      }), uF
    }(KF.PureComponent);
    dc.displayName = "Animate", dc.defaultProps = {
      TG: 0,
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
    }, dc.propTypes = {
      from: AF().oneOfType([AF().object, AF().string]),
      to: AF().oneOfType([AF().object, AF().string]),
      attributeName: AF().string,
      duration: AF().number,
      TG: AF().number,
      easing: AF().oneOfType([AF().string, AF().func]),
      steps: AF().arrayOf(AF().shape({
        duration: AF().number.isRequired,
        style: AF().object.isRequired,
        easing: AF().oneOfType([AF().oneOf(["ease", "ease-in", "ease-out", "ease-in-out", "linear"]), AF().func]),
        properties: AF().arrayOf("string"),
        onAnimationEnd: AF().func
      })),
      children: AF().oneOfType([AF().node, AF().func]),
      isActive: AF().bool,
      canBegin: AF().bool,
      onAnimationEnd: AF().func,
      shouldReAnimate: AF().bool,
      onAnimationStart: AF().func,
      onAnimationReStart: AF().func
    };
    const Xc = dc
  },
  8169: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => OF
    });
    var KF, sF = IF(83),
      AF = IF(6798),
      uF = IF(7924),
      iF = IF(7015),
      bF = IF.n(iF),
      oF = IF(7959),
      rF = IF.n(oF),
      GF = IF(7169),
      kF = IF.n(GF),
      QF = IF(6915),
      YF = IF.n(QF),
      zF = IF(8004),
      BF = IF.n(zF),
      JF = IF(8167),
      SF = IF(7911),
      VF = IF(7737),
      tF = IF(8093),
      RF = IF(7750),
      pF = IF(6901),
      fF = IF(7938),
      MF = IF(7179),
      eF = ["layout", "type", "stroke", "connectNulls", "isRange", "ref"],
      DF = ["key"];

    function LF(FF) {
      return LF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, LF(FF)
    }

    function CF(FF, cF) {
      if (null == FF) return {};
      var IF, KF, sF = function(FF, cF) {
        if (null == FF) return {};
        var IF = {};
        for (var KF in FF)
          if (Object.prototype.hasOwnProperty.call(FF, KF)) {
            if (cF.indexOf(KF) >= 0) continue;
            IF[KF] = FF[KF]
          } return IF
      }(FF, cF);
      if (Object.getOwnPropertySymbols) {
        var AF = Object.getOwnPropertySymbols(FF);
        for (KF = 0; KF < AF.length; KF++) IF = AF[KF], cF.indexOf(IF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, IF) && (sF[IF] = FF[IF])
      }
      return sF
    }

    function xF() {
      return xF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var cF = 1; cF < arguments.length; cF++) {
          var IF = arguments[cF];
          for (var KF in IF) Object.prototype.hasOwnProperty.call(IF, KF) && (FF[KF] = IF[KF])
        }
        return FF
      }, xF.apply(this, arguments)
    }

    function aF(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function qF(FF) {
      for (var cF = 1; cF < arguments.length; cF++) {
        var IF = null != arguments[cF] ? arguments[cF] : {};
        cF % 2 ? aF(Object(IF), !0).forEach((function(cF) {
          lF(FF, cF, IF[cF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : aF(Object(IF)).forEach((function(cF) {
          Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
        }))
      }
      return FF
    }

    function PF(FF, cF) {
      for (var IF = 0; IF < cF.length; IF++) {
        var KF = cF[IF];
        KF.enumerable = KF.enumerable || !1, KF.configurable = !0, "value" in KF && (KF.writable = !0), Object.defineProperty(FF, HF(KF.key), KF)
      }
    }

    function TF(FF, cF, IF) {
      return cF = XF(cF),
        function(FF, cF) {
          if (cF && ("object" === LF(cF) || "function" === typeof cF)) return cF;
          if (void 0 !== cF) throw new TypeError("Derived constructors may only return object or undefined");
          return function(FF) {
            if (void 0 === FF) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return FF
          }(FF)
        }(FF, dF() ? Reflect.construct(cF, IF || [], XF(FF).constructor) : cF.apply(FF, IF))
    }

    function dF() {
      try {
        var FF = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (FF) {}
      return (dF = function() {
        return !!FF
      })()
    }

    function XF(FF) {
      return XF = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(FF) {
        return FF.__proto__ || Object.getPrototypeOf(FF)
      }, XF(FF)
    }

    function yF(FF, cF) {
      return yF = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(FF, cF) {
        return FF.__proto__ = cF, FF
      }, yF(FF, cF)
    }

    function lF(FF, cF, IF) {
      return (cF = HF(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }

    function HF(FF) {
      var cF = function(FF, cF) {
        if ("object" != LF(FF) || !FF) return FF;
        var IF = FF[Symbol.toPrimitive];
        if (void 0 !== IF) {
          var KF = IF.call(FF, cF || "default");
          if ("object" != LF(KF)) return KF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === cF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == LF(cF) ? cF : cF + ""
    }
    var OF = function(FF) {
      function cF() {
        var FF;
        ! function(FF, cF) {
          if (!(FF instanceof cF)) throw new TypeError("Cannot call a class as a function")
        }(this, cF);
        for (var IF = arguments.length, KF = new Array(IF), sF = 0; sF < IF; sF++) KF[sF] = arguments[sF];
        return lF(FF = TF(this, cF, [].concat(KF)), "state", {
          isAnimationFinished: !0
        }), lF(FF, "id", (0, pF.E)("recharts-area-")), lF(FF, "handleAnimationEnd", (function() {
          var cF = FF.props.onAnimationEnd;
          FF.setState({
            isAnimationFinished: !0
          }), bF()(cF) && cF()
        })), lF(FF, "handleAnimationStart", (function() {
          var cF = FF.props.onAnimationStart;
          FF.setState({
            isAnimationFinished: !1
          }), bF()(cF) && cF()
        })), FF
      }
      return function(FF, cF) {
        if ("function" !== typeof cF && null !== cF) throw new TypeError("Super expression must either be null or a function");
        FF.prototype = Object.create(cF && cF.prototype, {
          constructor: {
            value: FF,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(FF, "prototype", {
          writable: !1
        }), cF && yF(FF, cF)
      }(cF, FF), IF = cF, KF = [{
        key: "renderDots",
        value: function(FF, IF, KF) {
          var AF = this.props.isAnimationActive,
            uF = this.state.isAnimationFinished;
          if (AF && !uF) return null;
          var iF = this.props,
            bF = iF.dot,
            oF = iF.points,
            rF = iF.dataKey,
            GF = (0, MF.d)(this.props, !1),
            kF = (0, MF.d)(bF, !0),
            QF = oF.map((function(FF, IF) {
              var KF = qF(qF(qF({
                key: "dot-".concat(IF),
                r: 3
              }, GF), kF), {}, {
                index: IF,
                cx: FF.x,
                cy: FF.y,
                dataKey: rF,
                value: FF.value,
                payload: FF.payload,
                points: oF
              });
              return cF.renderDotItem(bF, KF)
            })),
            YF = {
              clipPath: FF ? "url(#clipPath-".concat(IF ? "" : "dots-").concat(KF, ")") : null
            };
          return sF.createElement(VF.d, xF({
            className: "recharts-area-dots"
          }, YF), QF)
        }
      }, {
        key: "renderHorizontalRect",
        value: function(FF) {
          var cF = this.props,
            IF = cF.baseLine,
            KF = cF.points,
            AF = cF.strokeWidth,
            uF = KF[0].x,
            iF = KF[KF.length - 1].x,
            bF = FF * Math.abs(uF - iF),
            oF = rF()(KF.map((function(FF) {
              return FF.y || 0
            })));
          return (0, pF.x)(IF) && "number" === typeof IF ? oF = Math.max(IF, oF) : IF && Array.isArray(IF) && IF.length && (oF = Math.max(rF()(IF.map((function(FF) {
            return FF.y || 0
          }))), oF)), (0, pF.x)(oF) ? sF.createElement("rect", {
            x: uF < iF ? uF : uF - bF,
            y: 0,
            width: bF,
            height: Math.floor(oF + (AF ? parseInt("".concat(AF), 10) : 1))
          }) : null
        }
      }, {
        key: "renderVerticalRect",
        value: function(FF) {
          var cF = this.props,
            IF = cF.baseLine,
            KF = cF.points,
            AF = cF.strokeWidth,
            uF = KF[0].y,
            iF = KF[KF.length - 1].y,
            bF = FF * Math.abs(uF - iF),
            oF = rF()(KF.map((function(FF) {
              return FF.x || 0
            })));
          return (0, pF.x)(IF) && "number" === typeof IF ? oF = Math.max(IF, oF) : IF && Array.isArray(IF) && IF.length && (oF = Math.max(rF()(IF.map((function(FF) {
            return FF.x || 0
          }))), oF)), (0, pF.x)(oF) ? sF.createElement("rect", {
            x: 0,
            y: uF < iF ? uF : uF - bF,
            width: oF + (AF ? parseInt("".concat(AF), 10) : 1),
            height: Math.floor(bF)
          }) : null
        }
      }, {
        key: "renderClipRect",
        value: function(FF) {
          return "vertical" === this.props.layout ? this.renderVerticalRect(FF) : this.renderHorizontalRect(FF)
        }
      }, {
        key: "renderAreaStatically",
        value: function(FF, cF, IF, KF) {
          var AF = this.props,
            uF = AF.layout,
            iF = AF.type,
            bF = AF.stroke,
            oF = AF.connectNulls,
            rF = AF.isRange,
            GF = (AF.ref, CF(AF, eF));
          return sF.createElement(VF.d, {
            clipPath: IF ? "url(#clipPath-".concat(KF, ")") : null
          }, sF.createElement(JF.e, xF({}, (0, MF.d)(GF, !0), {
            points: FF,
            connectNulls: oF,
            type: iF,
            baseLine: cF,
            layout: uF,
            stroke: "none",
            className: "recharts-area-area"
          })), "none" !== bF && sF.createElement(JF.e, xF({}, (0, MF.d)(this.props, !1), {
            className: "recharts-area-curve",
            layout: uF,
            type: iF,
            connectNulls: oF,
            fill: "none",
            points: FF
          })), "none" !== bF && rF && sF.createElement(JF.e, xF({}, (0, MF.d)(this.props, !1), {
            className: "recharts-area-curve",
            layout: uF,
            type: iF,
            connectNulls: oF,
            fill: "none",
            points: cF
          })))
        }
      }, {
        key: "renderAreaWithAnimation",
        value: function(FF, cF) {
          var IF = this,
            KF = this.props,
            AF = KF.points,
            iF = KF.baseLine,
            bF = KF.isAnimationActive,
            oF = KF.animationBegin,
            rF = KF.animationDuration,
            GF = KF.animationEasing,
            QF = KF.animationId,
            zF = this.state,
            BF = zF.prevPoints,
            JF = zF.prevBaseLine;
          return sF.createElement(uF.d, {
            TG: oF,
            duration: rF,
            isActive: bF,
            easing: GF,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "area-".concat(QF),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(KF) {
            var uF = KF.t;
            if (BF) {
              var bF, oF = BF.length / AF.length,
                rF = AF.map((function(FF, cF) {
                  var IF = Math.floor(cF * oF);
                  if (BF[IF]) {
                    var KF = BF[IF],
                      sF = (0, pF.p)(KF.x, FF.x),
                      AF = (0, pF.p)(KF.y, FF.y);
                    return qF(qF({}, FF), {}, {
                      x: sF(uF),
                      y: AF(uF)
                    })
                  }
                  return FF
                }));
              return bF = (0, pF.x)(iF) && "number" === typeof iF ? (0, pF.p)(JF, iF)(uF) : kF()(iF) || YF()(iF) ? (0, pF.p)(JF, 0)(uF) : iF.map((function(FF, cF) {
                var IF = Math.floor(cF * oF);
                if (JF[IF]) {
                  var KF = JF[IF],
                    sF = (0, pF.p)(KF.x, FF.x),
                    AF = (0, pF.p)(KF.y, FF.y);
                  return qF(qF({}, FF), {}, {
                    x: sF(uF),
                    y: AF(uF)
                  })
                }
                return FF
              })), IF.renderAreaStatically(rF, bF, FF, cF)
            }
            return sF.createElement(VF.d, null, sF.createElement("defs", null, sF.createElement("clipPath", {
              id: "animationClipPath-".concat(cF)
            }, IF.renderClipRect(uF))), sF.createElement(VF.d, {
              clipPath: "url(#animationClipPath-".concat(cF, ")")
            }, IF.renderAreaStatically(AF, iF, FF, cF)))
          }))
        }
      }, {
        key: "renderArea",
        value: function(FF, cF) {
          var IF = this.props,
            KF = IF.points,
            sF = IF.baseLine,
            AF = IF.isAnimationActive,
            uF = this.state,
            iF = uF.prevPoints,
            bF = uF.prevBaseLine,
            oF = uF.totalLength;
          return AF && KF && KF.length && (!iF && oF > 0 || !BF()(iF, KF) || !BF()(bF, sF)) ? this.renderAreaWithAnimation(FF, cF) : this.renderAreaStatically(KF, sF, FF, cF)
        }
      }, {
        key: "render",
        value: function() {
          var FF, cF = this.props,
            IF = cF.hide,
            KF = cF.dot,
            uF = cF.points,
            iF = cF.className,
            bF = cF.top,
            oF = cF.left,
            rF = cF.xAxis,
            GF = cF.yAxis,
            QF = cF.width,
            YF = cF.height,
            zF = cF.isAnimationActive,
            BF = cF.id;
          if (IF || !uF || !uF.length) return null;
          var JF = this.state.isAnimationFinished,
            SF = 1 === uF.length,
            RF = (0, AF.d)("recharts-area", iF),
            pF = rF && rF.allowDataOverflow,
            fF = GF && GF.allowDataOverflow,
            eF = pF || fF,
            DF = kF()(BF) ? this.id : BF,
            LF = null !== (FF = (0, MF.d)(KF, !1)) && void 0 !== FF ? FF : {
              r: 3,
              strokeWidth: 2
            },
            CF = LF.r,
            xF = void 0 === CF ? 3 : CF,
            aF = LF.strokeWidth,
            qF = void 0 === aF ? 2 : aF,
            PF = ((0, MF.s)(KF) ? KF : {}).clipDot,
            TF = void 0 === PF || PF,
            dF = 2 * xF + qF;
          return sF.createElement(VF.d, {
            className: RF
          }, pF || fF ? sF.createElement("defs", null, sF.createElement("clipPath", {
            id: "clipPath-".concat(DF)
          }, sF.createElement("rect", {
            x: pF ? oF : oF - QF / 2,
            y: fF ? bF : bF - YF / 2,
            width: pF ? QF : 2 * QF,
            height: fF ? YF : 2 * YF
          })), !TF && sF.createElement("clipPath", {
            id: "clipPath-dots-".concat(DF)
          }, sF.createElement("rect", {
            x: oF - dF / 2,
            y: bF - dF / 2,
            width: QF + dF,
            height: YF + dF
          }))) : null, SF ? null : this.renderArea(eF, DF), (KF || SF) && this.renderDots(eF, TF, DF), (!zF || JF) && tF.d.renderCallByParent(this.props, uF))
        }
      }], iF = [{
        key: "getDerivedStateFromProps",
        value: function(FF, cF) {
          return FF.animationId !== cF.prevAnimationId ? {
            prevAnimationId: FF.animationId,
            curPoints: FF.points,
            curBaseLine: FF.baseLine,
            prevPoints: cF.curPoints,
            prevBaseLine: cF.curBaseLine
          } : FF.points !== cF.curPoints || FF.baseLine !== cF.curBaseLine ? {
            curPoints: FF.points,
            curBaseLine: FF.baseLine
          } : null
        }
      }], KF && PF(IF.prototype, KF), iF && PF(IF, iF), Object.defineProperty(IF, "prototype", {
        writable: !1
      }), IF;
      var IF, KF, iF
    }(sF.PureComponent);
    KF = OF, lF(OF, "displayName", "Area"), lF(OF, "defaultProps", {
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
      isAnimationActive: !RF.d.isSsr,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease"
    }), lF(OF, "getBaseValue", (function(FF, cF, IF, KF) {
      var sF = FF.layout,
        AF = FF.baseValue,
        uF = cF.props.baseValue,
        iF = null !== uF && void 0 !== uF ? uF : AF;
      if ((0, pF.x)(iF) && "number" === typeof iF) return iF;
      var bF = "horizontal" === sF ? KF : IF,
        oF = bF.scale.domain();
      if ("number" === bF.type) {
        var rF = Math.max(oF[0], oF[1]),
          GF = Math.min(oF[0], oF[1]);
        return "dataMin" === iF ? GF : "dataMax" === iF || rF < 0 ? rF : Math.max(Math.min(oF[0], oF[1]), 0)
      }
      return "dataMin" === iF ? oF[0] : "dataMax" === iF ? oF[1] : oF[0]
    })), lF(OF, "getComposedData", (function(FF) {
      var cF, IF = FF.props,
        sF = FF.item,
        AF = FF.xAxis,
        uF = FF.yAxis,
        iF = FF.xAxisTicks,
        bF = FF.yAxisTicks,
        oF = FF.bandSize,
        rF = FF.dataKey,
        GF = FF.stackedData,
        kF = FF.dataStartIndex,
        QF = FF.displayedData,
        YF = FF.offset,
        zF = IF.layout,
        BF = GF && GF.length,
        JF = KF.getBaseValue(IF, sF, AF, uF),
        SF = "horizontal" === zF,
        VF = !1,
        tF = QF.map((function(FF, cF) {
          var IF;
          BF ? IF = GF[kF + cF] : (IF = (0, fF.Y)(FF, rF), Array.isArray(IF) ? VF = !0 : IF = [JF, IF]);
          var KF = null == IF[1] || BF && null == (0, fF.Y)(FF, rF);
          return SF ? {
            x: (0, fF.x)({
              axis: AF,
              ticks: iF,
              bandSize: oF,
              entry: FF,
              index: cF
            }),
            y: KF ? null : uF.scale(IF[1]),
            value: IF,
            payload: FF
          } : {
            x: KF ? null : AF.scale(IF[1]),
            y: (0, fF.x)({
              axis: uF,
              ticks: bF,
              bandSize: oF,
              entry: FF,
              index: cF
            }),
            value: IF,
            payload: FF
          }
        }));
      return cF = BF || VF ? tF.map((function(FF) {
        var cF = Array.isArray(FF.value) ? FF.value[0] : null;
        return SF ? {
          x: FF.x,
          y: null != cF && null != FF.y ? uF.scale(cF) : null
        } : {
          x: null != cF ? AF.scale(cF) : null,
          y: FF.y
        }
      })) : SF ? uF.scale(JF) : AF.scale(JF), qF({
        points: tF,
        baseLine: cF,
        layout: zF,
        isRange: VF
      }, YF)
    })), lF(OF, "renderDotItem", (function(FF, cF) {
      var IF;
      if (sF.isValidElement(FF)) IF = sF.cloneElement(FF, cF);
      else if (bF()(FF)) IF = FF(cF);
      else {
        var KF = (0, AF.d)("recharts-area-dot", "boolean" !== typeof FF ? FF.className : ""),
          uF = cF.key,
          iF = CF(cF, DF);
        IF = sF.createElement(SF.c, xF({}, iF, {
          key: uF,
          className: KF
        }))
      }
      return IF
    }))
  },
  8079: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => ZF
    });
    var KF = IF(83),
      sF = IF(6798),
      AF = IF(7924),
      uF = IF(8004),
      iF = IF.n(uF),
      bF = IF(7169),
      oF = IF.n(bF),
      rF = IF(7737),
      GF = IF(8012),
      kF = IF(8087),
      QF = IF(8093),
      YF = IF(6901),
      zF = IF(7179),
      BF = IF(7750),
      JF = IF(7938),
      SF = IF(7202),
      VF = IF(7730),
      tF = IF(8101),
      RF = ["x", "y"];

    function pF(FF) {
      return pF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, pF(FF)
    }

    function fF() {
      return fF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var cF = 1; cF < arguments.length; cF++) {
          var IF = arguments[cF];
          for (var KF in IF) Object.prototype.hasOwnProperty.call(IF, KF) && (FF[KF] = IF[KF])
        }
        return FF
      }, fF.apply(this, arguments)
    }

    function MF(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function eF(FF) {
      for (var cF = 1; cF < arguments.length; cF++) {
        var IF = null != arguments[cF] ? arguments[cF] : {};
        cF % 2 ? MF(Object(IF), !0).forEach((function(cF) {
          DF(FF, cF, IF[cF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : MF(Object(IF)).forEach((function(cF) {
          Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
        }))
      }
      return FF
    }

    function DF(FF, cF, IF) {
      return (cF = function(FF) {
        var cF = function(FF, cF) {
          if ("object" != pF(FF) || !FF) return FF;
          var IF = FF[Symbol.toPrimitive];
          if (void 0 !== IF) {
            var KF = IF.call(FF, cF || "default");
            if ("object" != pF(KF)) return KF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === cF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == pF(cF) ? cF : cF + ""
      }(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }

    function LF(FF, cF) {
      if (null == FF) return {};
      var IF, KF, sF = function(FF, cF) {
        if (null == FF) return {};
        var IF = {};
        for (var KF in FF)
          if (Object.prototype.hasOwnProperty.call(FF, KF)) {
            if (cF.indexOf(KF) >= 0) continue;
            IF[KF] = FF[KF]
          } return IF
      }(FF, cF);
      if (Object.getOwnPropertySymbols) {
        var AF = Object.getOwnPropertySymbols(FF);
        for (KF = 0; KF < AF.length; KF++) IF = AF[KF], cF.indexOf(IF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, IF) && (sF[IF] = FF[IF])
      }
      return sF
    }

    function CF(FF, cF) {
      var IF = FF.x,
        KF = FF.y,
        sF = LF(FF, RF),
        AF = "".concat(IF),
        uF = parseInt(AF, 10),
        iF = "".concat(KF),
        bF = parseInt(iF, 10),
        oF = "".concat(cF.height || sF.height),
        rF = parseInt(oF, 10),
        GF = "".concat(cF.width || sF.width),
        kF = parseInt(GF, 10);
      return eF(eF(eF(eF(eF({}, cF), sF), uF ? {
        x: uF
      } : {}), bF ? {
        y: bF
      } : {}), {}, {
        height: rF,
        width: kF,
        name: cF.name,
        radius: cF.radius
      })
    }

    function xF(FF) {
      return KF.createElement(tF.e, fF({
        shapeType: "rectangle",
        propTransformer: CF,
        activeClassName: "recharts-active-bar"
      }, FF))
    }
    var aF, qF = ["value", "background"];

    function PF(FF) {
      return PF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, PF(FF)
    }

    function TF(FF, cF) {
      if (null == FF) return {};
      var IF, KF, sF = function(FF, cF) {
        if (null == FF) return {};
        var IF = {};
        for (var KF in FF)
          if (Object.prototype.hasOwnProperty.call(FF, KF)) {
            if (cF.indexOf(KF) >= 0) continue;
            IF[KF] = FF[KF]
          } return IF
      }(FF, cF);
      if (Object.getOwnPropertySymbols) {
        var AF = Object.getOwnPropertySymbols(FF);
        for (KF = 0; KF < AF.length; KF++) IF = AF[KF], cF.indexOf(IF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, IF) && (sF[IF] = FF[IF])
      }
      return sF
    }

    function dF() {
      return dF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var cF = 1; cF < arguments.length; cF++) {
          var IF = arguments[cF];
          for (var KF in IF) Object.prototype.hasOwnProperty.call(IF, KF) && (FF[KF] = IF[KF])
        }
        return FF
      }, dF.apply(this, arguments)
    }

    function XF(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function yF(FF) {
      for (var cF = 1; cF < arguments.length; cF++) {
        var IF = null != arguments[cF] ? arguments[cF] : {};
        cF % 2 ? XF(Object(IF), !0).forEach((function(cF) {
          mF(FF, cF, IF[cF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : XF(Object(IF)).forEach((function(cF) {
          Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
        }))
      }
      return FF
    }

    function lF(FF, cF) {
      for (var IF = 0; IF < cF.length; IF++) {
        var KF = cF[IF];
        KF.enumerable = KF.enumerable || !1, KF.configurable = !0, "value" in KF && (KF.writable = !0), Object.defineProperty(FF, nF(KF.key), KF)
      }
    }

    function HF(FF, cF, IF) {
      return cF = UF(cF),
        function(FF, cF) {
          if (cF && ("object" === PF(cF) || "function" === typeof cF)) return cF;
          if (void 0 !== cF) throw new TypeError("Derived constructors may only return object or undefined");
          return function(FF) {
            if (void 0 === FF) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return FF
          }(FF)
        }(FF, OF() ? Reflect.construct(cF, IF || [], UF(FF).constructor) : cF.apply(FF, IF))
    }

    function OF() {
      try {
        var FF = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (FF) {}
      return (OF = function() {
        return !!FF
      })()
    }

    function UF(FF) {
      return UF = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(FF) {
        return FF.__proto__ || Object.getPrototypeOf(FF)
      }, UF(FF)
    }

    function hF(FF, cF) {
      return hF = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(FF, cF) {
        return FF.__proto__ = cF, FF
      }, hF(FF, cF)
    }

    function mF(FF, cF, IF) {
      return (cF = nF(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }

    function nF(FF) {
      var cF = function(FF, cF) {
        if ("object" != PF(FF) || !FF) return FF;
        var IF = FF[Symbol.toPrimitive];
        if (void 0 !== IF) {
          var KF = IF.call(FF, cF || "default");
          if ("object" != PF(KF)) return KF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === cF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == PF(cF) ? cF : cF + ""
    }
    var ZF = function(FF) {
      function cF() {
        var FF;
        ! function(FF, cF) {
          if (!(FF instanceof cF)) throw new TypeError("Cannot call a class as a function")
        }(this, cF);
        for (var IF = arguments.length, KF = new Array(IF), sF = 0; sF < IF; sF++) KF[sF] = arguments[sF];
        return mF(FF = HF(this, cF, [].concat(KF)), "state", {
          isAnimationFinished: !1
        }), mF(FF, "id", (0, YF.E)("recharts-bar-")), mF(FF, "handleAnimationEnd", (function() {
          var cF = FF.props.onAnimationEnd;
          FF.setState({
            isAnimationFinished: !0
          }), cF && cF()
        })), mF(FF, "handleAnimationStart", (function() {
          var cF = FF.props.onAnimationStart;
          FF.setState({
            isAnimationFinished: !1
          }), cF && cF()
        })), FF
      }
      return function(FF, cF) {
        if ("function" !== typeof cF && null !== cF) throw new TypeError("Super expression must either be null or a function");
        FF.prototype = Object.create(cF && cF.prototype, {
          constructor: {
            value: FF,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(FF, "prototype", {
          writable: !1
        }), cF && hF(FF, cF)
      }(cF, FF), IF = cF, uF = [{
        key: "renderRectanglesStatically",
        value: function(FF) {
          var cF = this,
            IF = this.props,
            sF = IF.shape,
            AF = IF.dataKey,
            uF = IF.activeIndex,
            iF = IF.activeBar,
            bF = (0, zF.d)(this.props, !1);
          return FF && FF.map((function(FF, IF) {
            var oF = IF === uF,
              GF = oF ? iF : sF,
              kF = yF(yF(yF({}, bF), FF), {}, {
                isActive: oF,
                option: GF,
                index: IF,
                dataKey: AF,
                onAnimationStart: cF.handleAnimationStart,
                onAnimationEnd: cF.handleAnimationEnd
              });
            return KF.createElement(rF.d, dF({
              className: "recharts-bar-rectangle"
            }, (0, SF.o)(cF.props, FF, IF), {
              key: "rectangle-".concat(null === FF || void 0 === FF ? void 0 : FF.x, "-").concat(null === FF || void 0 === FF ? void 0 : FF.y, "-").concat(null === FF || void 0 === FF ? void 0 : FF.value, "-").concat(IF)
            }), KF.createElement(xF, kF))
          }))
        }
      }, {
        key: "renderRectanglesWithAnimation",
        value: function() {
          var FF = this,
            cF = this.props,
            IF = cF.data,
            sF = cF.layout,
            uF = cF.isAnimationActive,
            iF = cF.animationBegin,
            bF = cF.animationDuration,
            oF = cF.animationEasing,
            GF = cF.animationId,
            kF = this.state.prevData;
          return KF.createElement(AF.d, {
            TG: iF,
            duration: bF,
            isActive: uF,
            easing: oF,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "bar-".concat(GF),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(cF) {
            var AF = cF.t,
              uF = IF.map((function(FF, cF) {
                var IF = kF && kF[cF];
                if (IF) {
                  var KF = (0, YF.p)(IF.x, FF.x),
                    uF = (0, YF.p)(IF.y, FF.y),
                    iF = (0, YF.p)(IF.width, FF.width),
                    bF = (0, YF.p)(IF.height, FF.height);
                  return yF(yF({}, FF), {}, {
                    x: KF(AF),
                    y: uF(AF),
                    width: iF(AF),
                    height: bF(AF)
                  })
                }
                if ("horizontal" === sF) {
                  var oF = (0, YF.p)(0, FF.height)(AF);
                  return yF(yF({}, FF), {}, {
                    y: FF.y + FF.height - oF,
                    height: oF
                  })
                }
                var rF = (0, YF.p)(0, FF.width)(AF);
                return yF(yF({}, FF), {}, {
                  width: rF
                })
              }));
            return KF.createElement(rF.d, null, FF.renderRectanglesStatically(uF))
          }))
        }
      }, {
        key: "renderRectangles",
        value: function() {
          var FF = this.props,
            cF = FF.data,
            IF = FF.isAnimationActive,
            KF = this.state.prevData;
          return !(IF && cF && cF.length) || KF && iF()(KF, cF) ? this.renderRectanglesStatically(cF) : this.renderRectanglesWithAnimation()
        }
      }, {
        key: "renderBackground",
        value: function() {
          var FF = this,
            cF = this.props,
            IF = cF.data,
            sF = cF.dataKey,
            AF = cF.activeIndex,
            uF = (0, zF.d)(this.props.background, !1);
          return IF.map((function(cF, IF) {
            cF.value;
            var iF = cF.background,
              bF = TF(cF, qF);
            if (!iF) return null;
            var oF = yF(yF(yF(yF(yF({}, bF), {}, {
              fill: "#eee"
            }, iF), uF), (0, SF.o)(FF.props, cF, IF)), {}, {
              onAnimationStart: FF.handleAnimationStart,
              onAnimationEnd: FF.handleAnimationEnd,
              dataKey: sF,
              index: IF,
              className: "recharts-bar-background-rectangle"
            });
            return KF.createElement(xF, dF({
              key: "background-bar-".concat(IF),
              option: FF.props.background,
              isActive: IF === AF
            }, oF))
          }))
        }
      }, {
        key: "renderErrorBar",
        value: function(FF, cF) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var IF = this.props,
            sF = IF.data,
            AF = IF.xAxis,
            uF = IF.yAxis,
            iF = IF.layout,
            bF = IF.children,
            oF = (0, zF.f)(bF, GF.b);
          if (!oF) return null;
          var kF = "vertical" === iF ? sF[0].height / 2 : sF[0].width / 2,
            QF = function(FF, cF) {
              var IF = Array.isArray(FF.value) ? FF.value[1] : FF.value;
              return {
                x: FF.x,
                y: FF.y,
                value: IF,
                errorVal: (0, JF.Y)(FF, cF)
              }
            },
            YF = {
              clipPath: FF ? "url(#clipPath-".concat(cF, ")") : null
            };
          return KF.createElement(rF.d, YF, oF.map((function(FF) {
            return KF.cloneElement(FF, {
              key: "error-bar-".concat(cF, "-").concat(FF.props.dataKey),
              data: sF,
              xAxis: AF,
              yAxis: uF,
              layout: iF,
              offset: kF,
              dataPointFormatter: QF
            })
          })))
        }
      }, {
        key: "render",
        value: function() {
          var FF = this.props,
            cF = FF.hide,
            IF = FF.data,
            AF = FF.className,
            uF = FF.xAxis,
            iF = FF.yAxis,
            bF = FF.left,
            GF = FF.top,
            kF = FF.width,
            YF = FF.height,
            zF = FF.isAnimationActive,
            BF = FF.background,
            JF = FF.id;
          if (cF || !IF || !IF.length) return null;
          var SF = this.state.isAnimationFinished,
            VF = (0, sF.d)("recharts-bar", AF),
            tF = uF && uF.allowDataOverflow,
            RF = iF && iF.allowDataOverflow,
            pF = tF || RF,
            fF = oF()(JF) ? this.id : JF;
          return KF.createElement(rF.d, {
            className: VF
          }, tF || RF ? KF.createElement("defs", null, KF.createElement("clipPath", {
            id: "clipPath-".concat(fF)
          }, KF.createElement("rect", {
            x: tF ? bF : bF - kF / 2,
            y: RF ? GF : GF - YF / 2,
            width: tF ? kF : 2 * kF,
            height: RF ? YF : 2 * YF
          }))) : null, KF.createElement(rF.d, {
            className: "recharts-bar-rectangles",
            clipPath: pF ? "url(#clipPath-".concat(fF, ")") : null
          }, BF ? this.renderBackground() : null, this.renderRectangles()), this.renderErrorBar(pF, fF), (!zF || SF) && QF.d.renderCallByParent(this.props, IF))
        }
      }], bF = [{
        key: "getDerivedStateFromProps",
        value: function(FF, cF) {
          return FF.animationId !== cF.prevAnimationId ? {
            prevAnimationId: FF.animationId,
            curData: FF.data,
            prevData: cF.curData
          } : FF.data !== cF.curData ? {
            curData: FF.data
          } : null
        }
      }], uF && lF(IF.prototype, uF), bF && lF(IF, bF), Object.defineProperty(IF, "prototype", {
        writable: !1
      }), IF;
      var IF, uF, bF
    }(KF.PureComponent);
    aF = ZF, mF(ZF, "displayName", "Bar"), mF(ZF, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      legendType: "rect",
      minPointSize: 0,
      hide: !1,
      data: [],
      layout: "vertical",
      activeBar: !1,
      isAnimationActive: !BF.d.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "ease"
    }), mF(ZF, "getComposedData", (function(FF) {
      var cF = FF.props,
        IF = FF.item,
        KF = FF.barPosition,
        sF = FF.bandSize,
        AF = FF.xAxis,
        uF = FF.yAxis,
        iF = FF.xAxisTicks,
        bF = FF.yAxisTicks,
        oF = FF.stackedData,
        rF = FF.dataStartIndex,
        GF = FF.displayedData,
        QF = FF.offset,
        BF = (0, JF.i)(KF, IF);
      if (!BF) return null;
      var SF = cF.layout,
        tF = IF.type.defaultProps,
        RF = void 0 !== tF ? yF(yF({}, tF), IF.props) : IF.props,
        pF = RF.dataKey,
        fF = RF.children,
        MF = RF.minPointSize,
        eF = "horizontal" === SF ? uF : AF,
        DF = oF ? eF.scale.domain() : null,
        LF = (0, JF.s)({
          numericAxis: eF
        }),
        CF = (0, zF.f)(fF, kF.c),
        xF = GF.map((function(FF, cF) {
          var KF, GF, kF, QF, zF, tF;
          oF ? KF = (0, JF.kb)(oF[rF + cF], DF) : (KF = (0, JF.Y)(FF, pF), Array.isArray(KF) || (KF = [LF, KF]));
          var RF = function(FF) {
            var cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return function(IF, KF) {
              if ("number" === typeof FF) return FF;
              var sF = (0, YF.x)(IF) || (0, YF.q)(IF);
              return sF ? FF(IF, KF) : (sF || (0, VF.d)(!1), cF)
            }
          }(MF, aF.defaultProps.minPointSize)(KF[1], cF);
          if ("horizontal" === SF) {
            var fF, eF = [uF.scale(KF[0]), uF.scale(KF[1])],
              xF = eF[0],
              qF = eF[1];
            GF = (0, JF.v)({
              axis: AF,
              ticks: iF,
              bandSize: sF,
              offset: BF.offset,
              entry: FF,
              index: cF
            }), kF = null !== (fF = null !== qF && void 0 !== qF ? qF : xF) && void 0 !== fF ? fF : void 0, QF = BF.size;
            var PF = xF - qF;
            if (zF = Number.isNaN(PF) ? 0 : PF, tF = {
                x: GF,
                y: uF.y,
                width: QF,
                height: uF.height
              }, Math.abs(RF) > 0 && Math.abs(zF) < Math.abs(RF)) {
              var TF = (0, YF.D)(zF || RF) * (Math.abs(RF) - Math.abs(zF));
              kF -= TF, zF += TF
            }
          } else {
            var dF = [AF.scale(KF[0]), AF.scale(KF[1])],
              XF = dF[0],
              lF = dF[1];
            if (GF = XF, kF = (0, JF.v)({
                axis: uF,
                ticks: bF,
                bandSize: sF,
                offset: BF.offset,
                entry: FF,
                index: cF
              }), QF = lF - XF, zF = BF.size, tF = {
                x: AF.x,
                y: kF,
                width: AF.width,
                height: zF
              }, Math.abs(RF) > 0 && Math.abs(QF) < Math.abs(RF)) QF += (0, YF.D)(QF || RF) * (Math.abs(RF) - Math.abs(QF))
          }
          return yF(yF(yF({}, FF), {}, {
            x: GF,
            y: kF,
            width: QF,
            height: zF,
            value: oF ? KF : KF[1],
            payload: FF,
            background: tF
          }, CF && CF[cF] && CF[cF].props), {}, {
            tooltipPayload: [(0, JF.V)(IF, FF)],
            tooltipPosition: {
              x: GF + QF / 2,
              y: kF + zF / 2
            }
          })
        }));
      return yF({
        data: xF,
        layout: SF
      }, QF)
    }))
  },
  8183: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => PF
    });
    var KF = IF(83),
      sF = IF(7015),
      AF = IF.n(sF),
      uF = IF(6924),
      iF = IF.n(uF),
      bF = IF(6798),
      oF = IF(7198),
      rF = IF(7737),
      GF = IF(7931),
      kF = IF(8027),
      QF = IF(6901),
      YF = IF(7202),
      zF = IF(7179),
      BF = IF(8190),
      JF = ["viewBox"],
      SF = ["viewBox"],
      VF = ["ticks"];

    function tF(FF) {
      return tF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, tF(FF)
    }

    function RF() {
      return RF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var cF = 1; cF < arguments.length; cF++) {
          var IF = arguments[cF];
          for (var KF in IF) Object.prototype.hasOwnProperty.call(IF, KF) && (FF[KF] = IF[KF])
        }
        return FF
      }, RF.apply(this, arguments)
    }

    function pF(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function fF(FF) {
      for (var cF = 1; cF < arguments.length; cF++) {
        var IF = null != arguments[cF] ? arguments[cF] : {};
        cF % 2 ? pF(Object(IF), !0).forEach((function(cF) {
          aF(FF, cF, IF[cF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : pF(Object(IF)).forEach((function(cF) {
          Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
        }))
      }
      return FF
    }

    function MF(FF, cF) {
      if (null == FF) return {};
      var IF, KF, sF = function(FF, cF) {
        if (null == FF) return {};
        var IF = {};
        for (var KF in FF)
          if (Object.prototype.hasOwnProperty.call(FF, KF)) {
            if (cF.indexOf(KF) >= 0) continue;
            IF[KF] = FF[KF]
          } return IF
      }(FF, cF);
      if (Object.getOwnPropertySymbols) {
        var AF = Object.getOwnPropertySymbols(FF);
        for (KF = 0; KF < AF.length; KF++) IF = AF[KF], cF.indexOf(IF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, IF) && (sF[IF] = FF[IF])
      }
      return sF
    }

    function eF(FF, cF) {
      for (var IF = 0; IF < cF.length; IF++) {
        var KF = cF[IF];
        KF.enumerable = KF.enumerable || !1, KF.configurable = !0, "value" in KF && (KF.writable = !0), Object.defineProperty(FF, qF(KF.key), KF)
      }
    }

    function DF(FF, cF, IF) {
      return cF = CF(cF),
        function(FF, cF) {
          if (cF && ("object" === tF(cF) || "function" === typeof cF)) return cF;
          if (void 0 !== cF) throw new TypeError("Derived constructors may only return object or undefined");
          return function(FF) {
            if (void 0 === FF) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return FF
          }(FF)
        }(FF, LF() ? Reflect.construct(cF, IF || [], CF(FF).constructor) : cF.apply(FF, IF))
    }

    function LF() {
      try {
        var FF = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (FF) {}
      return (LF = function() {
        return !!FF
      })()
    }

    function CF(FF) {
      return CF = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(FF) {
        return FF.__proto__ || Object.getPrototypeOf(FF)
      }, CF(FF)
    }

    function xF(FF, cF) {
      return xF = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(FF, cF) {
        return FF.__proto__ = cF, FF
      }, xF(FF, cF)
    }

    function aF(FF, cF, IF) {
      return (cF = qF(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }

    function qF(FF) {
      var cF = function(FF, cF) {
        if ("object" != tF(FF) || !FF) return FF;
        var IF = FF[Symbol.toPrimitive];
        if (void 0 !== IF) {
          var KF = IF.call(FF, cF || "default");
          if ("object" != tF(KF)) return KF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === cF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == tF(cF) ? cF : cF + ""
    }
    var PF = function(FF) {
      function cF(FF) {
        var IF;
        return function(FF, cF) {
          if (!(FF instanceof cF)) throw new TypeError("Cannot call a class as a function")
        }(this, cF), (IF = DF(this, cF, [FF])).state = {
          fontSize: "",
          letterSpacing: ""
        }, IF
      }
      return function(FF, cF) {
        if ("function" !== typeof cF && null !== cF) throw new TypeError("Super expression must either be null or a function");
        FF.prototype = Object.create(cF && cF.prototype, {
          constructor: {
            value: FF,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(FF, "prototype", {
          writable: !1
        }), cF && xF(FF, cF)
      }(cF, FF), IF = cF, uF = [{
        key: "renderTickItem",
        value: function(FF, cF, IF) {
          var sF = (0, bF.d)(cF.className, "recharts-cartesian-axis-tick-value");
          return KF.isValidElement(FF) ? KF.cloneElement(FF, fF(fF({}, cF), {}, {
            className: sF
          })) : AF()(FF) ? FF(fF(fF({}, cF), {}, {
            className: sF
          })) : KF.createElement(GF.c, RF({}, cF, {
            className: "recharts-cartesian-axis-tick-value"
          }), IF)
        }
      }], (sF = [{
        key: "shouldComponentUpdate",
        value: function(FF, cF) {
          var IF = FF.viewBox,
            KF = MF(FF, JF),
            sF = this.props,
            AF = sF.viewBox,
            uF = MF(sF, SF);
          return !(0, oF.e)(IF, AF) || !(0, oF.e)(KF, uF) || !(0, oF.e)(cF, this.state)
        }
      }, {
        key: "componentDidMount",
        value: function() {
          var FF = this.layerReference;
          if (FF) {
            var cF = FF.getElementsByClassName("recharts-cartesian-axis-tick-value")[0];
            cF && this.setState({
              fontSize: window.getComputedStyle(cF).fontSize,
              letterSpacing: window.getComputedStyle(cF).letterSpacing
            })
          }
        }
      }, {
        key: "getTickLineCoord",
        value: function(FF) {
          var cF, IF, KF, sF, AF, uF, iF = this.props,
            bF = iF.x,
            oF = iF.y,
            rF = iF.width,
            GF = iF.height,
            kF = iF.orientation,
            YF = iF.tickSize,
            zF = iF.mirror,
            BF = iF.tickMargin,
            JF = zF ? -1 : 1,
            SF = FF.tickSize || YF,
            VF = (0, QF.x)(FF.tickCoord) ? FF.tickCoord : FF.coordinate;
          switch (kF) {
            case "top":
              cF = IF = FF.coordinate, uF = (KF = (sF = oF + +!zF * GF) - JF * SF) - JF * BF, AF = VF;
              break;
            case "left":
              KF = sF = FF.coordinate, AF = (cF = (IF = bF + +!zF * rF) - JF * SF) - JF * BF, uF = VF;
              break;
            case "right":
              KF = sF = FF.coordinate, AF = (cF = (IF = bF + +zF * rF) + JF * SF) + JF * BF, uF = VF;
              break;
            default:
              cF = IF = FF.coordinate, uF = (KF = (sF = oF + +zF * GF) + JF * SF) + JF * BF, AF = VF
          }
          return {
            line: {
              x1: cF,
              y1: KF,
              x2: IF,
              y2: sF
            },
            mG: {
              x: AF,
              y: uF
            }
          }
        }
      }, {
        key: "getTickTextAnchor",
        value: function() {
          var FF, cF = this.props,
            IF = cF.orientation,
            KF = cF.mirror;
          switch (IF) {
            case "left":
              FF = KF ? "start" : "end";
              break;
            case "right":
              FF = KF ? "end" : "start";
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
            cF = FF.orientation,
            IF = FF.mirror,
            KF = "end";
          switch (cF) {
            case "left":
            case "right":
              KF = "middle";
              break;
            case "top":
              KF = IF ? "start" : "end";
              break;
            default:
              KF = IF ? "end" : "start"
          }
          return KF
        }
      }, {
        key: "renderAxisLine",
        value: function() {
          var FF = this.props,
            cF = FF.x,
            IF = FF.y,
            sF = FF.width,
            AF = FF.height,
            uF = FF.orientation,
            oF = FF.mirror,
            rF = FF.axisLine,
            GF = fF(fF(fF({}, (0, zF.d)(this.props, !1)), (0, zF.d)(rF, !1)), {}, {
              fill: "none"
            });
          if ("top" === uF || "bottom" === uF) {
            var kF = +("top" === uF && !oF || "bottom" === uF && oF);
            GF = fF(fF({}, GF), {}, {
              x1: cF,
              y1: IF + kF * AF,
              x2: cF + sF,
              y2: IF + kF * AF
            })
          } else {
            var QF = +("left" === uF && !oF || "right" === uF && oF);
            GF = fF(fF({}, GF), {}, {
              x1: cF + QF * sF,
              y1: IF,
              x2: cF + QF * sF,
              y2: IF + AF
            })
          }
          return KF.createElement("line", RF({}, GF, {
            className: (0, bF.d)("recharts-cartesian-axis-line", iF()(rF, "className"))
          }))
        }
      }, {
        key: "renderTicks",
        value: function(FF, IF, sF) {
          var uF = this,
            oF = this.props,
            GF = oF.tickLine,
            kF = oF.stroke,
            QF = oF.mG,
            JF = oF.tickFormatter,
            SF = oF.unit,
            VF = (0, BF.d)(fF(fF({}, this.props), {}, {
              ticks: FF
            }), IF, sF),
            tF = this.getTickTextAnchor(),
            pF = this.getTickVerticalAnchor(),
            MF = (0, zF.d)(this.props, !1),
            eF = (0, zF.d)(QF, !1),
            DF = fF(fF({}, MF), {}, {
              fill: "none"
            }, (0, zF.d)(GF, !1)),
            LF = VF.map((function(FF, IF) {
              var sF = uF.getTickLineCoord(FF),
                oF = sF.line,
                zF = sF.mG,
                BF = fF(fF(fF(fF({
                  textAnchor: tF,
                  verticalAnchor: pF
                }, MF), {}, {
                  stroke: "none",
                  fill: kF
                }, eF), zF), {}, {
                  index: IF,
                  payload: FF,
                  visibleTicksCount: VF.length,
                  tickFormatter: JF
                });
              return KF.createElement(rF.d, RF({
                className: "recharts-cartesian-axis-tick",
                key: "tick-".concat(FF.value, "-").concat(FF.coordinate, "-").concat(FF.tickCoord)
              }, (0, YF.o)(uF.props, FF, IF)), GF && KF.createElement("line", RF({}, DF, oF, {
                className: (0, bF.d)("recharts-cartesian-axis-tick-line", iF()(GF, "className"))
              })), QF && cF.renderTickItem(QF, BF, "".concat(AF()(JF) ? JF(FF.value, IF) : FF.value).concat(SF || "")))
            }));
          return KF.createElement("g", {
            className: "recharts-cartesian-axis-ticks"
          }, LF)
        }
      }, {
        key: "render",
        value: function() {
          var FF = this,
            cF = this.props,
            IF = cF.axisLine,
            sF = cF.width,
            uF = cF.height,
            iF = cF.ticksGenerator,
            oF = cF.className;
          if (cF.hide) return null;
          var GF = this.props,
            QF = GF.ticks,
            YF = MF(GF, VF),
            zF = QF;
          return AF()(iF) && (zF = QF && QF.length > 0 ? iF(this.props) : iF(YF)), sF <= 0 || uF <= 0 || !zF || !zF.length ? null : KF.createElement(rF.d, {
            className: (0, bF.d)("recharts-cartesian-axis", oF),
            ref: function(cF) {
              FF.layerReference = cF
            }
          }, IF && this.renderAxisLine(), this.renderTicks(zF, this.state.fontSize, this.state.letterSpacing), kF.d.renderCallByParent(this.props))
        }
      }]) && eF(IF.prototype, sF), uF && eF(IF, uF), Object.defineProperty(IF, "prototype", {
        writable: !1
      }), IF;
      var IF, sF, uF
    }(KF.Component);
    aF(PF, "displayName", "CartesianAxis"), aF(PF, "defaultProps", {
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
      mG: !0,
      mirror: !1,
      minTickGap: 5,
      tickSize: 6,
      tickMargin: 2,
      interval: "preserveEnd"
    })
  },
  8204: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => aF
    });
    var KF = IF(83),
      sF = IF(7015),
      AF = IF.n(sF),
      uF = IF(7175),
      iF = IF(6901),
      bF = IF(7179),
      oF = IF(7938),
      rF = IF(8190),
      GF = IF(8183),
      kF = IF(8139),
      QF = ["x1", "y1", "x2", "y2", "key"],
      YF = ["offset"];

    function zF(FF) {
      return zF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, zF(FF)
    }

    function BF(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function JF(FF) {
      for (var cF = 1; cF < arguments.length; cF++) {
        var IF = null != arguments[cF] ? arguments[cF] : {};
        cF % 2 ? BF(Object(IF), !0).forEach((function(cF) {
          SF(FF, cF, IF[cF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : BF(Object(IF)).forEach((function(cF) {
          Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
        }))
      }
      return FF
    }

    function SF(FF, cF, IF) {
      return (cF = function(FF) {
        var cF = function(FF, cF) {
          if ("object" != zF(FF) || !FF) return FF;
          var IF = FF[Symbol.toPrimitive];
          if (void 0 !== IF) {
            var KF = IF.call(FF, cF || "default");
            if ("object" != zF(KF)) return KF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === cF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == zF(cF) ? cF : cF + ""
      }(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }

    function VF() {
      return VF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var cF = 1; cF < arguments.length; cF++) {
          var IF = arguments[cF];
          for (var KF in IF) Object.prototype.hasOwnProperty.call(IF, KF) && (FF[KF] = IF[KF])
        }
        return FF
      }, VF.apply(this, arguments)
    }

    function tF(FF, cF) {
      if (null == FF) return {};
      var IF, KF, sF = function(FF, cF) {
        if (null == FF) return {};
        var IF = {};
        for (var KF in FF)
          if (Object.prototype.hasOwnProperty.call(FF, KF)) {
            if (cF.indexOf(KF) >= 0) continue;
            IF[KF] = FF[KF]
          } return IF
      }(FF, cF);
      if (Object.getOwnPropertySymbols) {
        var AF = Object.getOwnPropertySymbols(FF);
        for (KF = 0; KF < AF.length; KF++) IF = AF[KF], cF.indexOf(IF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, IF) && (sF[IF] = FF[IF])
      }
      return sF
    }
    var RF = function(FF) {
      var cF = FF.fill;
      if (!cF || "none" === cF) return null;
      var IF = FF.fillOpacity,
        sF = FF.x,
        AF = FF.y,
        uF = FF.width,
        iF = FF.height,
        bF = FF.ry;
      return KF.createElement("rect", {
        x: sF,
        y: AF,
        ry: bF,
        width: uF,
        height: iF,
        stroke: "none",
        fill: cF,
        fillOpacity: IF,
        className: "recharts-cartesian-grid-bg"
      })
    };

    function pF(FF, cF) {
      var IF;
      if (KF.isValidElement(FF)) IF = KF.cloneElement(FF, cF);
      else if (AF()(FF)) IF = FF(cF);
      else {
        var sF = cF.x1,
          uF = cF.y1,
          iF = cF.x2,
          oF = cF.y2,
          rF = cF.key,
          GF = tF(cF, QF),
          kF = (0, bF.d)(GF, !1),
          zF = (kF.offset, tF(kF, YF));
        IF = KF.createElement("line", VF({}, zF, {
          x1: sF,
          y1: uF,
          x2: iF,
          y2: oF,
          fill: "none",
          key: rF
        }))
      }
      return IF
    }

    function fF(FF) {
      var cF = FF.x,
        IF = FF.width,
        sF = FF.horizontal,
        AF = void 0 === sF || sF,
        uF = FF.horizontalPoints;
      if (!AF || !uF || !uF.length) return null;
      var iF = uF.map((function(KF, sF) {
        var uF = JF(JF({}, FF), {}, {
          x1: cF,
          y1: KF,
          x2: cF + IF,
          y2: KF,
          key: "line-".concat(sF),
          index: sF
        });
        return pF(AF, uF)
      }));
      return KF.createElement("g", {
        className: "recharts-cartesian-grid-horizontal"
      }, iF)
    }

    function MF(FF) {
      var cF = FF.y,
        IF = FF.height,
        sF = FF.vertical,
        AF = void 0 === sF || sF,
        uF = FF.verticalPoints;
      if (!AF || !uF || !uF.length) return null;
      var iF = uF.map((function(KF, sF) {
        var uF = JF(JF({}, FF), {}, {
          x1: KF,
          y1: cF,
          x2: KF,
          y2: cF + IF,
          key: "line-".concat(sF),
          index: sF
        });
        return pF(AF, uF)
      }));
      return KF.createElement("g", {
        className: "recharts-cartesian-grid-vertical"
      }, iF)
    }

    function eF(FF) {
      var cF = FF.horizontalFill,
        IF = FF.fillOpacity,
        sF = FF.x,
        AF = FF.y,
        uF = FF.width,
        iF = FF.height,
        bF = FF.horizontalPoints,
        oF = FF.horizontal;
      if (!(void 0 === oF || oF) || !cF || !cF.length) return null;
      var rF = bF.map((function(FF) {
        return Math.round(FF + AF - AF)
      })).sort((function(FF, cF) {
        return FF - cF
      }));
      AF !== rF[0] && rF.unshift(0);
      var GF = rF.map((function(FF, bF) {
        var oF = !rF[bF + 1] ? AF + iF - FF : rF[bF + 1] - FF;
        if (oF <= 0) return null;
        var GF = bF % cF.length;
        return KF.createElement("rect", {
          key: "react-".concat(bF),
          y: FF,
          x: sF,
          height: oF,
          width: uF,
          stroke: "none",
          fill: cF[GF],
          fillOpacity: IF,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return KF.createElement("g", {
        className: "recharts-cartesian-gridstripes-horizontal"
      }, GF)
    }

    function DF(FF) {
      var cF = FF.vertical,
        IF = void 0 === cF || cF,
        sF = FF.verticalFill,
        AF = FF.fillOpacity,
        uF = FF.x,
        iF = FF.y,
        bF = FF.width,
        oF = FF.height,
        rF = FF.verticalPoints;
      if (!IF || !sF || !sF.length) return null;
      var GF = rF.map((function(FF) {
        return Math.round(FF + uF - uF)
      })).sort((function(FF, cF) {
        return FF - cF
      }));
      uF !== GF[0] && GF.unshift(0);
      var kF = GF.map((function(FF, cF) {
        var IF = !GF[cF + 1] ? uF + bF - FF : GF[cF + 1] - FF;
        if (IF <= 0) return null;
        var rF = cF % sF.length;
        return KF.createElement("rect", {
          key: "react-".concat(cF),
          x: FF,
          y: iF,
          width: IF,
          height: oF,
          stroke: "none",
          fill: sF[rF],
          fillOpacity: AF,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return KF.createElement("g", {
        className: "recharts-cartesian-gridstripes-vertical"
      }, kF)
    }
    var LF = function(FF, cF) {
        var IF = FF.xAxis,
          KF = FF.width,
          sF = FF.height,
          AF = FF.offset;
        return (0, oF.z)((0, rF.d)(JF(JF(JF({}, GF.b.defaultProps), IF), {}, {
          ticks: (0, oF.Q)(IF, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: KF,
            height: sF
          }
        })), AF.left, AF.left + AF.width, cF)
      },
      CF = function(FF, cF) {
        var IF = FF.yAxis,
          KF = FF.width,
          sF = FF.height,
          AF = FF.offset;
        return (0, oF.z)((0, rF.d)(JF(JF(JF({}, GF.b.defaultProps), IF), {}, {
          ticks: (0, oF.Q)(IF, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: KF,
            height: sF
          }
        })), AF.top, AF.top + AF.height, cF)
      },
      xF = {
        horizontal: !0,
        vertical: !0,
        horizontalPoints: [],
        verticalPoints: [],
        stroke: "#ccc",
        fill: "none",
        verticalFill: [],
        horizontalFill: []
      };

    function aF(FF) {
      var cF, IF, sF, bF, oF, rF, GF = (0, kF.k)(),
        QF = (0, kF.g)(),
        YF = (0, kF.p)(),
        BF = JF(JF({}, FF), {}, {
          stroke: null !== (cF = FF.stroke) && void 0 !== cF ? cF : xF.stroke,
          fill: null !== (IF = FF.fill) && void 0 !== IF ? IF : xF.fill,
          horizontal: null !== (sF = FF.horizontal) && void 0 !== sF ? sF : xF.horizontal,
          horizontalFill: null !== (bF = FF.horizontalFill) && void 0 !== bF ? bF : xF.horizontalFill,
          vertical: null !== (oF = FF.vertical) && void 0 !== oF ? oF : xF.vertical,
          verticalFill: null !== (rF = FF.verticalFill) && void 0 !== rF ? rF : xF.verticalFill,
          x: (0, iF.x)(FF.x) ? FF.x : YF.left,
          y: (0, iF.x)(FF.y) ? FF.y : YF.top,
          width: (0, iF.x)(FF.width) ? FF.width : YF.width,
          height: (0, iF.x)(FF.height) ? FF.height : YF.height
        }),
        SF = BF.x,
        tF = BF.y,
        pF = BF.width,
        aF = BF.height,
        qF = BF.syncWithTicks,
        PF = BF.horizontalValues,
        TF = BF.verticalValues,
        dF = (0, kF.f)(),
        XF = (0, kF.w)();
      if (!(0, iF.x)(pF) || pF <= 0 || !(0, iF.x)(aF) || aF <= 0 || !(0, iF.x)(SF) || SF !== +SF || !(0, iF.x)(tF) || tF !== +tF) return null;
      var yF = BF.verticalCoordinatesGenerator || LF,
        lF = BF.horizontalCoordinatesGenerator || CF,
        HF = BF.horizontalPoints,
        OF = BF.verticalPoints;
      if ((!HF || !HF.length) && AF()(lF)) {
        var UF = PF && PF.length,
          hF = lF({
            yAxis: XF ? JF(JF({}, XF), {}, {
              ticks: UF ? PF : XF.ticks
            }) : void 0,
            width: GF,
            height: QF,
            offset: YF
          }, !!UF || qF);
        (0, uF.b)(Array.isArray(hF), "horizontalCoordinatesGenerator should return Array but instead it returned [".concat(zF(hF), "]")), Array.isArray(hF) && (HF = hF)
      }
      if ((!OF || !OF.length) && AF()(yF)) {
        var mF = TF && TF.length,
          nF = yF({
            xAxis: dF ? JF(JF({}, dF), {}, {
              ticks: mF ? TF : dF.ticks
            }) : void 0,
            width: GF,
            height: QF,
            offset: YF
          }, !!mF || qF);
        (0, uF.b)(Array.isArray(nF), "verticalCoordinatesGenerator should return Array but instead it returned [".concat(zF(nF), "]")), Array.isArray(nF) && (OF = nF)
      }
      return KF.createElement("g", {
        className: "recharts-cartesian-grid"
      }, KF.createElement(RF, {
        fill: BF.fill,
        fillOpacity: BF.fillOpacity,
        x: BF.x,
        y: BF.y,
        width: BF.width,
        height: BF.height,
        ry: BF.ry
      }), KF.createElement(fF, VF({}, BF, {
        offset: YF,
        horizontalPoints: HF,
        xAxis: dF,
        yAxis: XF
      })), KF.createElement(MF, VF({}, BF, {
        offset: YF,
        verticalPoints: OF,
        xAxis: dF,
        yAxis: XF
      })), KF.createElement(eF, VF({}, BF, {
        horizontalPoints: HF
      })), KF.createElement(DF, VF({}, BF, {
        verticalPoints: OF
      })))
    }
    aF.displayName = "CartesianGrid"
  },
  8012: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => tF
    });
    var KF = IF(83),
      sF = IF(7730),
      AF = IF(7737),
      uF = IF(7179),
      iF = ["offset", "layout", "width", "dataKey", "data", "dataPointFormatter", "xAxis", "yAxis"];

    function bF(FF) {
      return bF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, bF(FF)
    }

    function oF() {
      return oF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var cF = 1; cF < arguments.length; cF++) {
          var IF = arguments[cF];
          for (var KF in IF) Object.prototype.hasOwnProperty.call(IF, KF) && (FF[KF] = IF[KF])
        }
        return FF
      }, oF.apply(this, arguments)
    }

    function rF(FF, cF) {
      return function(FF) {
        if (Array.isArray(FF)) return FF
      }(FF) || function(FF, cF) {
        var IF = null == FF ? null : "undefined" != typeof Symbol && FF[Symbol.iterator] || FF["@@iterator"];
        if (null != IF) {
          var KF, sF, AF, uF, iF = [],
            bF = !0,
            oF = !1;
          try {
            if (AF = (IF = IF.call(FF)).next, 0 === cF) {
              if (Object(IF) !== IF) return;
              bF = !1
            } else
              for (; !(bF = (KF = AF.call(IF)).done) && (iF.push(KF.value), iF.length !== cF); bF = !0);
          } catch (FF) {
            oF = !0, sF = FF
          } finally {
            try {
              if (!bF && null != IF.return && (uF = IF.return(), Object(uF) !== uF)) return
            } finally {
              if (oF) throw sF
            }
          }
          return iF
        }
      }(FF, cF) || function(FF, cF) {
        if (!FF) return;
        if ("string" === typeof FF) return GF(FF, cF);
        var IF = Object.prototype.toString.call(FF).slice(8, -1);
        "Object" === IF && FF.constructor && (IF = FF.constructor.name);
        if ("Map" === IF || "Set" === IF) return Array.from(FF);
        if ("Arguments" === IF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(IF)) return GF(FF, cF)
      }(FF, cF) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function GF(FF, cF) {
      (null == cF || cF > FF.length) && (cF = FF.length);
      for (var IF = 0, KF = new Array(cF); IF < cF; IF++) KF[IF] = FF[IF];
      return KF
    }

    function kF(FF, cF) {
      if (null == FF) return {};
      var IF, KF, sF = function(FF, cF) {
        if (null == FF) return {};
        var IF = {};
        for (var KF in FF)
          if (Object.prototype.hasOwnProperty.call(FF, KF)) {
            if (cF.indexOf(KF) >= 0) continue;
            IF[KF] = FF[KF]
          } return IF
      }(FF, cF);
      if (Object.getOwnPropertySymbols) {
        var AF = Object.getOwnPropertySymbols(FF);
        for (KF = 0; KF < AF.length; KF++) IF = AF[KF], cF.indexOf(IF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, IF) && (sF[IF] = FF[IF])
      }
      return sF
    }

    function QF(FF, cF) {
      for (var IF = 0; IF < cF.length; IF++) {
        var KF = cF[IF];
        KF.enumerable = KF.enumerable || !1, KF.configurable = !0, "value" in KF && (KF.writable = !0), Object.defineProperty(FF, VF(KF.key), KF)
      }
    }

    function YF(FF, cF, IF) {
      return cF = BF(cF),
        function(FF, cF) {
          if (cF && ("object" === bF(cF) || "function" === typeof cF)) return cF;
          if (void 0 !== cF) throw new TypeError("Derived constructors may only return object or undefined");
          return function(FF) {
            if (void 0 === FF) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return FF
          }(FF)
        }(FF, zF() ? Reflect.construct(cF, IF || [], BF(FF).constructor) : cF.apply(FF, IF))
    }

    function zF() {
      try {
        var FF = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (FF) {}
      return (zF = function() {
        return !!FF
      })()
    }

    function BF(FF) {
      return BF = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(FF) {
        return FF.__proto__ || Object.getPrototypeOf(FF)
      }, BF(FF)
    }

    function JF(FF, cF) {
      return JF = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(FF, cF) {
        return FF.__proto__ = cF, FF
      }, JF(FF, cF)
    }

    function SF(FF, cF, IF) {
      return (cF = VF(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }

    function VF(FF) {
      var cF = function(FF, cF) {
        if ("object" != bF(FF) || !FF) return FF;
        var IF = FF[Symbol.toPrimitive];
        if (void 0 !== IF) {
          var KF = IF.call(FF, cF || "default");
          if ("object" != bF(KF)) return KF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === cF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == bF(cF) ? cF : cF + ""
    }
    var tF = function(FF) {
      function cF() {
        return function(FF, cF) {
          if (!(FF instanceof cF)) throw new TypeError("Cannot call a class as a function")
        }(this, cF), YF(this, cF, arguments)
      }
      return function(FF, cF) {
        if ("function" !== typeof cF && null !== cF) throw new TypeError("Super expression must either be null or a function");
        FF.prototype = Object.create(cF && cF.prototype, {
          constructor: {
            value: FF,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(FF, "prototype", {
          writable: !1
        }), cF && JF(FF, cF)
      }(cF, FF), IF = cF, (bF = [{
        key: "render",
        value: function() {
          var FF = this.props,
            cF = FF.offset,
            IF = FF.layout,
            bF = FF.width,
            GF = FF.dataKey,
            QF = FF.data,
            YF = FF.dataPointFormatter,
            zF = FF.xAxis,
            BF = FF.yAxis,
            JF = kF(FF, iF),
            SF = (0, uF.d)(JF, !1);
          "x" === this.props.direction && "number" !== zF.type && (0, sF.d)(!1);
          var VF = QF.map((function(FF) {
            var sF = YF(FF, GF),
              uF = sF.x,
              iF = sF.y,
              kF = sF.value,
              QF = sF.errorVal;
            if (!QF) return null;
            var JF, VF, tF = [];
            if (Array.isArray(QF)) {
              var RF = rF(QF, 2);
              JF = RF[0], VF = RF[1]
            } else JF = VF = QF;
            if ("vertical" === IF) {
              var pF = zF.scale,
                fF = iF + cF,
                MF = fF + bF,
                eF = fF - bF,
                DF = pF(kF - JF),
                LF = pF(kF + VF);
              tF.push({
                x1: LF,
                y1: MF,
                x2: LF,
                y2: eF
              }), tF.push({
                x1: DF,
                y1: fF,
                x2: LF,
                y2: fF
              }), tF.push({
                x1: DF,
                y1: MF,
                x2: DF,
                y2: eF
              })
            } else if ("horizontal" === IF) {
              var CF = BF.scale,
                xF = uF + cF,
                aF = xF - bF,
                qF = xF + bF,
                PF = CF(kF - JF),
                TF = CF(kF + VF);
              tF.push({
                x1: aF,
                y1: TF,
                x2: qF,
                y2: TF
              }), tF.push({
                x1: xF,
                y1: PF,
                x2: xF,
                y2: TF
              }), tF.push({
                x1: aF,
                y1: PF,
                x2: qF,
                y2: PF
              })
            }
            return KF.createElement(AF.d, oF({
              className: "recharts-errorBar",
              key: "bar-".concat(tF.map((function(FF) {
                return "".concat(FF.x1, "-").concat(FF.x2, "-").concat(FF.y1, "-").concat(FF.y2)
              })))
            }, SF), tF.map((function(FF) {
              return KF.createElement("line", oF({}, FF, {
                key: "line-".concat(FF.x1, "-").concat(FF.x2, "-").concat(FF.y1, "-").concat(FF.y2)
              }))
            })))
          }));
          return KF.createElement(AF.d, {
            className: "recharts-errorBars"
          }, VF)
        }
      }]) && QF(IF.prototype, bF), GF && QF(IF, GF), Object.defineProperty(IF, "prototype", {
        writable: !1
      }), IF;
      var IF, bF, GF
    }(KF.Component);
    SF(tF, "defaultProps", {
      stroke: "black",
      strokeWidth: 1.5,
      width: 5,
      offset: 0,
      layout: "horizontal"
    }), SF(tF, "displayName", "ErrorBar")
  },
  8178: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => lF
    });
    var KF = IF(83),
      sF = IF(7924),
      AF = IF(7015),
      uF = IF.n(AF),
      iF = IF(7169),
      bF = IF.n(iF),
      oF = IF(8004),
      rF = IF.n(oF),
      GF = IF(6798),
      kF = IF(8167),
      QF = IF(7911),
      YF = IF(7737),
      zF = IF(8093),
      BF = IF(8012),
      JF = IF(6901),
      SF = IF(7179),
      VF = IF(7750),
      tF = IF(7938),
      RF = ["type", "layout", "connectNulls", "ref"],
      pF = ["key"];

    function fF(FF) {
      return fF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, fF(FF)
    }

    function MF(FF, cF) {
      if (null == FF) return {};
      var IF, KF, sF = function(FF, cF) {
        if (null == FF) return {};
        var IF = {};
        for (var KF in FF)
          if (Object.prototype.hasOwnProperty.call(FF, KF)) {
            if (cF.indexOf(KF) >= 0) continue;
            IF[KF] = FF[KF]
          } return IF
      }(FF, cF);
      if (Object.getOwnPropertySymbols) {
        var AF = Object.getOwnPropertySymbols(FF);
        for (KF = 0; KF < AF.length; KF++) IF = AF[KF], cF.indexOf(IF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, IF) && (sF[IF] = FF[IF])
      }
      return sF
    }

    function eF() {
      return eF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var cF = 1; cF < arguments.length; cF++) {
          var IF = arguments[cF];
          for (var KF in IF) Object.prototype.hasOwnProperty.call(IF, KF) && (FF[KF] = IF[KF])
        }
        return FF
      }, eF.apply(this, arguments)
    }

    function DF(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function LF(FF) {
      for (var cF = 1; cF < arguments.length; cF++) {
        var IF = null != arguments[cF] ? arguments[cF] : {};
        cF % 2 ? DF(Object(IF), !0).forEach((function(cF) {
          XF(FF, cF, IF[cF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : DF(Object(IF)).forEach((function(cF) {
          Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
        }))
      }
      return FF
    }

    function CF(FF) {
      return function(FF) {
        if (Array.isArray(FF)) return xF(FF)
      }(FF) || function(FF) {
        if ("undefined" !== typeof Symbol && null != FF[Symbol.iterator] || null != FF["@@iterator"]) return Array.from(FF)
      }(FF) || function(FF, cF) {
        if (!FF) return;
        if ("string" === typeof FF) return xF(FF, cF);
        var IF = Object.prototype.toString.call(FF).slice(8, -1);
        "Object" === IF && FF.constructor && (IF = FF.constructor.name);
        if ("Map" === IF || "Set" === IF) return Array.from(FF);
        if ("Arguments" === IF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(IF)) return xF(FF, cF)
      }(FF) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function xF(FF, cF) {
      (null == cF || cF > FF.length) && (cF = FF.length);
      for (var IF = 0, KF = new Array(cF); IF < cF; IF++) KF[IF] = FF[IF];
      return KF
    }

    function aF(FF, cF) {
      for (var IF = 0; IF < cF.length; IF++) {
        var KF = cF[IF];
        KF.enumerable = KF.enumerable || !1, KF.configurable = !0, "value" in KF && (KF.writable = !0), Object.defineProperty(FF, yF(KF.key), KF)
      }
    }

    function qF(FF, cF, IF) {
      return cF = TF(cF),
        function(FF, cF) {
          if (cF && ("object" === fF(cF) || "function" === typeof cF)) return cF;
          if (void 0 !== cF) throw new TypeError("Derived constructors may only return object or undefined");
          return function(FF) {
            if (void 0 === FF) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return FF
          }(FF)
        }(FF, PF() ? Reflect.construct(cF, IF || [], TF(FF).constructor) : cF.apply(FF, IF))
    }

    function PF() {
      try {
        var FF = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (FF) {}
      return (PF = function() {
        return !!FF
      })()
    }

    function TF(FF) {
      return TF = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(FF) {
        return FF.__proto__ || Object.getPrototypeOf(FF)
      }, TF(FF)
    }

    function dF(FF, cF) {
      return dF = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(FF, cF) {
        return FF.__proto__ = cF, FF
      }, dF(FF, cF)
    }

    function XF(FF, cF, IF) {
      return (cF = yF(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }

    function yF(FF) {
      var cF = function(FF, cF) {
        if ("object" != fF(FF) || !FF) return FF;
        var IF = FF[Symbol.toPrimitive];
        if (void 0 !== IF) {
          var KF = IF.call(FF, cF || "default");
          if ("object" != fF(KF)) return KF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === cF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == fF(cF) ? cF : cF + ""
    }
    var lF = function(FF) {
      function cF() {
        var FF;
        ! function(FF, cF) {
          if (!(FF instanceof cF)) throw new TypeError("Cannot call a class as a function")
        }(this, cF);
        for (var IF = arguments.length, KF = new Array(IF), sF = 0; sF < IF; sF++) KF[sF] = arguments[sF];
        return XF(FF = qF(this, cF, [].concat(KF)), "state", {
          isAnimationFinished: !0,
          totalLength: 0
        }), XF(FF, "generateSimpleStrokeDasharray", (function(FF, cF) {
          return "".concat(cF, "px ").concat(FF - cF, "px")
        })), XF(FF, "getStrokeDasharray", (function(IF, KF, sF) {
          var AF = sF.reduce((function(FF, cF) {
            return FF + cF
          }));
          if (!AF) return FF.generateSimpleStrokeDasharray(KF, IF);
          for (var uF = Math.floor(IF / AF), iF = IF % AF, bF = KF - IF, oF = [], rF = 0, GF = 0; rF < sF.length; GF += sF[rF], ++rF)
            if (GF + sF[rF] > iF) {
              oF = [].concat(CF(sF.slice(0, rF)), [iF - GF]);
              break
            } var kF = oF.length % 2 === 0 ? [0, bF] : [bF];
          return [].concat(CF(cF.repeat(sF, uF)), CF(oF), kF).map((function(FF) {
            return "".concat(FF, "px")
          })).join(", ")
        })), XF(FF, "id", (0, JF.E)("recharts-line-")), XF(FF, "pathRef", (function(cF) {
          FF.mainCurve = cF
        })), XF(FF, "handleAnimationEnd", (function() {
          FF.setState({
            isAnimationFinished: !0
          }), FF.props.onAnimationEnd && FF.props.onAnimationEnd()
        })), XF(FF, "handleAnimationStart", (function() {
          FF.setState({
            isAnimationFinished: !1
          }), FF.props.onAnimationStart && FF.props.onAnimationStart()
        })), FF
      }
      return function(FF, cF) {
        if ("function" !== typeof cF && null !== cF) throw new TypeError("Super expression must either be null or a function");
        FF.prototype = Object.create(cF && cF.prototype, {
          constructor: {
            value: FF,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(FF, "prototype", {
          writable: !1
        }), cF && dF(FF, cF)
      }(cF, FF), IF = cF, AF = [{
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
          } catch (cF) {
            return 0
          }
        }
      }, {
        key: "renderErrorBar",
        value: function(FF, cF) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var IF = this.props,
            sF = IF.points,
            AF = IF.xAxis,
            uF = IF.yAxis,
            iF = IF.layout,
            bF = IF.children,
            oF = (0, SF.f)(bF, BF.b);
          if (!oF) return null;
          var rF = function(FF, cF) {
              return {
                x: FF.x,
                y: FF.y,
                value: FF.value,
                errorVal: (0, tF.Y)(FF.payload, cF)
              }
            },
            GF = {
              clipPath: FF ? "url(#clipPath-".concat(cF, ")") : null
            };
          return KF.createElement(YF.d, GF, oF.map((function(FF) {
            return KF.cloneElement(FF, {
              key: "bar-".concat(FF.props.dataKey),
              data: sF,
              xAxis: AF,
              yAxis: uF,
              layout: iF,
              dataPointFormatter: rF
            })
          })))
        }
      }, {
        key: "renderDots",
        value: function(FF, IF, sF) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var AF = this.props,
            uF = AF.dot,
            iF = AF.points,
            bF = AF.dataKey,
            oF = (0, SF.d)(this.props, !1),
            rF = (0, SF.d)(uF, !0),
            GF = iF.map((function(FF, IF) {
              var KF = LF(LF(LF({
                key: "dot-".concat(IF),
                r: 3
              }, oF), rF), {}, {
                index: IF,
                cx: FF.x,
                cy: FF.y,
                value: FF.value,
                dataKey: bF,
                payload: FF.payload,
                points: iF
              });
              return cF.renderDotItem(uF, KF)
            })),
            kF = {
              clipPath: FF ? "url(#clipPath-".concat(IF ? "" : "dots-").concat(sF, ")") : null
            };
          return KF.createElement(YF.d, eF({
            className: "recharts-line-dots",
            key: "dots"
          }, kF), GF)
        }
      }, {
        key: "renderCurveStatically",
        value: function(FF, cF, IF, sF) {
          var AF = this.props,
            uF = AF.type,
            iF = AF.layout,
            bF = AF.connectNulls,
            oF = (AF.ref, MF(AF, RF)),
            rF = LF(LF(LF({}, (0, SF.d)(oF, !0)), {}, {
              fill: "none",
              className: "recharts-line-curve",
              clipPath: cF ? "url(#clipPath-".concat(IF, ")") : null,
              points: FF
            }, sF), {}, {
              type: uF,
              layout: iF,
              connectNulls: bF
            });
          return KF.createElement(kF.e, eF({}, rF, {
            pathRef: this.pathRef
          }))
        }
      }, {
        key: "renderCurveWithAnimation",
        value: function(FF, cF) {
          var IF = this,
            AF = this.props,
            uF = AF.points,
            iF = AF.strokeDasharray,
            bF = AF.isAnimationActive,
            oF = AF.animationBegin,
            rF = AF.animationDuration,
            GF = AF.animationEasing,
            kF = AF.animationId,
            QF = AF.animateNewValues,
            YF = AF.width,
            zF = AF.height,
            BF = this.state,
            SF = BF.prevPoints,
            VF = BF.totalLength;
          return KF.createElement(sF.d, {
            TG: oF,
            duration: rF,
            isActive: bF,
            easing: GF,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "line-".concat(kF),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(KF) {
            var sF = KF.t;
            if (SF) {
              var AF = SF.length / uF.length,
                bF = uF.map((function(FF, cF) {
                  var IF = Math.floor(cF * AF);
                  if (SF[IF]) {
                    var KF = SF[IF],
                      uF = (0, JF.p)(KF.x, FF.x),
                      iF = (0, JF.p)(KF.y, FF.y);
                    return LF(LF({}, FF), {}, {
                      x: uF(sF),
                      y: iF(sF)
                    })
                  }
                  if (QF) {
                    var bF = (0, JF.p)(2 * YF, FF.x),
                      oF = (0, JF.p)(zF / 2, FF.y);
                    return LF(LF({}, FF), {}, {
                      x: bF(sF),
                      y: oF(sF)
                    })
                  }
                  return LF(LF({}, FF), {}, {
                    x: FF.x,
                    y: FF.y
                  })
                }));
              return IF.renderCurveStatically(bF, FF, cF)
            }
            var oF, rF = (0, JF.p)(0, VF)(sF);
            if (iF) {
              var GF = "".concat(iF).split(/[,\s]+/gim).map((function(FF) {
                return parseFloat(FF)
              }));
              oF = IF.getStrokeDasharray(rF, VF, GF)
            } else oF = IF.generateSimpleStrokeDasharray(VF, rF);
            return IF.renderCurveStatically(uF, FF, cF, {
              strokeDasharray: oF
            })
          }))
        }
      }, {
        key: "renderCurve",
        value: function(FF, cF) {
          var IF = this.props,
            KF = IF.points,
            sF = IF.isAnimationActive,
            AF = this.state,
            uF = AF.prevPoints,
            iF = AF.totalLength;
          return sF && KF && KF.length && (!uF && iF > 0 || !rF()(uF, KF)) ? this.renderCurveWithAnimation(FF, cF) : this.renderCurveStatically(KF, FF, cF)
        }
      }, {
        key: "render",
        value: function() {
          var FF, cF = this.props,
            IF = cF.hide,
            sF = cF.dot,
            AF = cF.points,
            uF = cF.className,
            iF = cF.xAxis,
            oF = cF.yAxis,
            rF = cF.top,
            kF = cF.left,
            QF = cF.width,
            BF = cF.height,
            JF = cF.isAnimationActive,
            VF = cF.id;
          if (IF || !AF || !AF.length) return null;
          var tF = this.state.isAnimationFinished,
            RF = 1 === AF.length,
            pF = (0, GF.d)("recharts-line", uF),
            fF = iF && iF.allowDataOverflow,
            MF = oF && oF.allowDataOverflow,
            eF = fF || MF,
            DF = bF()(VF) ? this.id : VF,
            LF = null !== (FF = (0, SF.d)(sF, !1)) && void 0 !== FF ? FF : {
              r: 3,
              strokeWidth: 2
            },
            CF = LF.r,
            xF = void 0 === CF ? 3 : CF,
            aF = LF.strokeWidth,
            qF = void 0 === aF ? 2 : aF,
            PF = ((0, SF.s)(sF) ? sF : {}).clipDot,
            TF = void 0 === PF || PF,
            dF = 2 * xF + qF;
          return KF.createElement(YF.d, {
            className: pF
          }, fF || MF ? KF.createElement("defs", null, KF.createElement("clipPath", {
            id: "clipPath-".concat(DF)
          }, KF.createElement("rect", {
            x: fF ? kF : kF - QF / 2,
            y: MF ? rF : rF - BF / 2,
            width: fF ? QF : 2 * QF,
            height: MF ? BF : 2 * BF
          })), !TF && KF.createElement("clipPath", {
            id: "clipPath-dots-".concat(DF)
          }, KF.createElement("rect", {
            x: kF - dF / 2,
            y: rF - dF / 2,
            width: QF + dF,
            height: BF + dF
          }))) : null, !RF && this.renderCurve(eF, DF), this.renderErrorBar(eF, DF), (RF || sF) && this.renderDots(eF, TF, DF), (!JF || tF) && zF.d.renderCallByParent(this.props, AF))
        }
      }], iF = [{
        key: "getDerivedStateFromProps",
        value: function(FF, cF) {
          return FF.animationId !== cF.prevAnimationId ? {
            prevAnimationId: FF.animationId,
            curPoints: FF.points,
            prevPoints: cF.curPoints
          } : FF.points !== cF.curPoints ? {
            curPoints: FF.points
          } : null
        }
      }, {
        key: "repeat",
        value: function(FF, cF) {
          for (var IF = FF.length % 2 !== 0 ? [].concat(CF(FF), [0]) : FF, KF = [], sF = 0; sF < cF; ++sF) KF = [].concat(CF(KF), CF(IF));
          return KF
        }
      }, {
        key: "renderDotItem",
        value: function(FF, cF) {
          var IF;
          if (KF.isValidElement(FF)) IF = KF.cloneElement(FF, cF);
          else if (uF()(FF)) IF = FF(cF);
          else {
            var sF = cF.key,
              AF = MF(cF, pF),
              iF = (0, GF.d)("recharts-line-dot", "boolean" !== typeof FF ? FF.className : "");
            IF = KF.createElement(QF.c, eF({
              key: sF
            }, AF, {
              className: iF
            }))
          }
          return IF
        }
      }], AF && aF(IF.prototype, AF), iF && aF(IF, iF), Object.defineProperty(IF, "prototype", {
        writable: !1
      }), IF;
      var IF, AF, iF
    }(KF.PureComponent);
    XF(lF, "displayName", "Line"), XF(lF, "defaultProps", {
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
      isAnimationActive: !VF.d.isSsr,
      animateNewValues: !0,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease",
      hide: !1,
      label: !1
    }), XF(lF, "getComposedData", (function(FF) {
      var cF = FF.props,
        IF = FF.xAxis,
        KF = FF.yAxis,
        sF = FF.xAxisTicks,
        AF = FF.yAxisTicks,
        uF = FF.dataKey,
        iF = FF.bandSize,
        oF = FF.displayedData,
        rF = FF.offset,
        GF = cF.layout;
      return LF({
        points: oF.map((function(FF, cF) {
          var oF = (0, tF.Y)(FF, uF);
          return "horizontal" === GF ? {
            x: (0, tF.x)({
              axis: IF,
              ticks: sF,
              bandSize: iF,
              entry: FF,
              index: cF
            }),
            y: bF()(oF) ? null : KF.scale(oF),
            value: oF,
            payload: FF
          } : {
            x: bF()(oF) ? null : IF.scale(oF),
            y: (0, tF.x)({
              axis: KF,
              ticks: AF,
              bandSize: iF,
              entry: FF,
              index: cF
            }),
            value: oF,
            payload: FF
          }
        })),
        layout: GF
      }, rF)
    }))
  },
  8121: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => qF
    });
    var KF = IF(83),
      sF = IF(7015),
      AF = IF.n(sF),
      uF = IF(8124),
      iF = IF.n(uF),
      bF = IF(6798),
      oF = IF(7737),
      rF = IF(8027),
      GF = IF(8039),
      kF = IF(6901),
      QF = IF(8047),
      YF = IF(7175),
      zF = IF(7179),
      BF = IF(8139);

    function JF(FF) {
      return JF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, JF(FF)
    }

    function SF(FF, cF) {
      for (var IF = 0; IF < cF.length; IF++) {
        var KF = cF[IF];
        KF.enumerable = KF.enumerable || !1, KF.configurable = !0, "value" in KF && (KF.writable = !0), Object.defineProperty(FF, DF(KF.key), KF)
      }
    }

    function VF(FF, cF, IF) {
      return cF = RF(cF),
        function(FF, cF) {
          if (cF && ("object" === JF(cF) || "function" === typeof cF)) return cF;
          if (void 0 !== cF) throw new TypeError("Derived constructors may only return object or undefined");
          return function(FF) {
            if (void 0 === FF) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return FF
          }(FF)
        }(FF, tF() ? Reflect.construct(cF, IF || [], RF(FF).constructor) : cF.apply(FF, IF))
    }

    function tF() {
      try {
        var FF = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (FF) {}
      return (tF = function() {
        return !!FF
      })()
    }

    function RF(FF) {
      return RF = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(FF) {
        return FF.__proto__ || Object.getPrototypeOf(FF)
      }, RF(FF)
    }

    function pF(FF, cF) {
      return pF = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(FF, cF) {
        return FF.__proto__ = cF, FF
      }, pF(FF, cF)
    }

    function fF(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function MF(FF) {
      for (var cF = 1; cF < arguments.length; cF++) {
        var IF = null != arguments[cF] ? arguments[cF] : {};
        cF % 2 ? fF(Object(IF), !0).forEach((function(cF) {
          eF(FF, cF, IF[cF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : fF(Object(IF)).forEach((function(cF) {
          Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
        }))
      }
      return FF
    }

    function eF(FF, cF, IF) {
      return (cF = DF(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }

    function DF(FF) {
      var cF = function(FF, cF) {
        if ("object" != JF(FF) || !FF) return FF;
        var IF = FF[Symbol.toPrimitive];
        if (void 0 !== IF) {
          var KF = IF.call(FF, cF || "default");
          if ("object" != JF(KF)) return KF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === cF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == JF(cF) ? cF : cF + ""
    }

    function LF(FF, cF) {
      return function(FF) {
        if (Array.isArray(FF)) return FF
      }(FF) || function(FF, cF) {
        var IF = null == FF ? null : "undefined" != typeof Symbol && FF[Symbol.iterator] || FF["@@iterator"];
        if (null != IF) {
          var KF, sF, AF, uF, iF = [],
            bF = !0,
            oF = !1;
          try {
            if (AF = (IF = IF.call(FF)).next, 0 === cF) {
              if (Object(IF) !== IF) return;
              bF = !1
            } else
              for (; !(bF = (KF = AF.call(IF)).done) && (iF.push(KF.value), iF.length !== cF); bF = !0);
          } catch (FF) {
            oF = !0, sF = FF
          } finally {
            try {
              if (!bF && null != IF.return && (uF = IF.return(), Object(uF) !== uF)) return
            } finally {
              if (oF) throw sF
            }
          }
          return iF
        }
      }(FF, cF) || function(FF, cF) {
        if (!FF) return;
        if ("string" === typeof FF) return CF(FF, cF);
        var IF = Object.prototype.toString.call(FF).slice(8, -1);
        "Object" === IF && FF.constructor && (IF = FF.constructor.name);
        if ("Map" === IF || "Set" === IF) return Array.from(FF);
        if ("Arguments" === IF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(IF)) return CF(FF, cF)
      }(FF, cF) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function CF(FF, cF) {
      (null == cF || cF > FF.length) && (cF = FF.length);
      for (var IF = 0, KF = new Array(cF); IF < cF; IF++) KF[IF] = FF[IF];
      return KF
    }

    function xF() {
      return xF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var cF = 1; cF < arguments.length; cF++) {
          var IF = arguments[cF];
          for (var KF in IF) Object.prototype.hasOwnProperty.call(IF, KF) && (FF[KF] = IF[KF])
        }
        return FF
      }, xF.apply(this, arguments)
    }

    function aF(FF) {
      var cF = FF.x,
        IF = FF.y,
        sF = FF.segment,
        uF = FF.xAxisId,
        JF = FF.yAxisId,
        SF = FF.shape,
        VF = FF.className,
        tF = FF.alwaysShow,
        RF = (0, BF.l)(),
        pF = (0, BF.s)(uF),
        fF = (0, BF.t)(JF),
        eF = (0, BF.r)();
      if (!RF || !eF) return null;
      (0, YF.b)(void 0 === tF, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
      var DF = function(FF, cF, IF, KF, sF, AF, uF, bF, oF) {
        var rF = sF.x,
          kF = sF.y,
          QF = sF.width,
          YF = sF.height;
        if (IF) {
          var zF = oF.y,
            BF = FF.y.apply(zF, {
              position: AF
            });
          if ((0, GF.d)(oF, "discard") && !FF.y.isInRange(BF)) return null;
          var JF = [{
            x: rF + QF,
            y: BF
          }, {
            x: rF,
            y: BF
          }];
          return "left" === bF ? JF.reverse() : JF
        }
        if (cF) {
          var SF = oF.x,
            VF = FF.x.apply(SF, {
              position: AF
            });
          if ((0, GF.d)(oF, "discard") && !FF.x.isInRange(VF)) return null;
          var tF = [{
            x: VF,
            y: kF + YF
          }, {
            x: VF,
            y: kF
          }];
          return "top" === uF ? tF.reverse() : tF
        }
        if (KF) {
          var RF = oF.segment.map((function(cF) {
            return FF.apply(cF, {
              position: AF
            })
          }));
          return (0, GF.d)(oF, "discard") && iF()(RF, (function(cF) {
            return !FF.isInRange(cF)
          })) ? null : RF
        }
        return null
      }((0, QF.d)({
        x: pF.scale,
        y: fF.scale
      }), (0, kF.u)(cF), (0, kF.u)(IF), sF && 2 === sF.length, eF, FF.position, pF.orientation, fF.orientation, FF);
      if (!DF) return null;
      var CF = LF(DF, 2),
        aF = CF[0],
        qF = aF.x,
        PF = aF.y,
        TF = CF[1],
        dF = TF.x,
        XF = TF.y,
        yF = MF(MF({
          clipPath: (0, GF.d)(FF, "hidden") ? "url(#".concat(RF, ")") : void 0
        }, (0, zF.d)(FF, !0)), {}, {
          x1: qF,
          y1: PF,
          x2: dF,
          y2: XF
        });
      return KF.createElement(oF.d, {
        className: (0, bF.d)("recharts-reference-line", VF)
      }, function(FF, cF) {
        return KF.isValidElement(FF) ? KF.cloneElement(FF, cF) : AF()(FF) ? FF(cF) : KF.createElement("line", xF({}, cF, {
          className: "recharts-reference-line-line"
        }))
      }(SF, yF), rF.d.renderCallByParent(FF, (0, QF.l)({
        x1: qF,
        y1: PF,
        x2: dF,
        y2: XF
      })))
    }
    var qF = function(FF) {
      function cF() {
        return function(FF, cF) {
          if (!(FF instanceof cF)) throw new TypeError("Cannot call a class as a function")
        }(this, cF), VF(this, cF, arguments)
      }
      return function(FF, cF) {
        if ("function" !== typeof cF && null !== cF) throw new TypeError("Super expression must either be null or a function");
        FF.prototype = Object.create(cF && cF.prototype, {
          constructor: {
            value: FF,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(FF, "prototype", {
          writable: !1
        }), cF && pF(FF, cF)
      }(cF, FF), IF = cF, (sF = [{
        key: "render",
        value: function() {
          return KF.createElement(aF, this.props)
        }
      }]) && SF(IF.prototype, sF), AF && SF(IF, AF), Object.defineProperty(IF, "prototype", {
        writable: !1
      }), IF;
      var IF, sF, AF
    }(KF.Component);
    eF(qF, "displayName", "ReferenceLine"), eF(qF, "defaultProps", {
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
  8181: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => SF
    });
    var KF = IF(83),
      sF = IF(6798),
      AF = IF(8139),
      uF = IF(8183),
      iF = IF(7938);

    function bF(FF) {
      return bF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, bF(FF)
    }

    function oF(FF, cF) {
      for (var IF = 0; IF < cF.length; IF++) {
        var KF = cF[IF];
        KF.enumerable = KF.enumerable || !1, KF.configurable = !0, "value" in KF && (KF.writable = !0), Object.defineProperty(FF, zF(KF.key), KF)
      }
    }

    function rF(FF, cF, IF) {
      return cF = kF(cF),
        function(FF, cF) {
          if (cF && ("object" === bF(cF) || "function" === typeof cF)) return cF;
          if (void 0 !== cF) throw new TypeError("Derived constructors may only return object or undefined");
          return function(FF) {
            if (void 0 === FF) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return FF
          }(FF)
        }(FF, GF() ? Reflect.construct(cF, IF || [], kF(FF).constructor) : cF.apply(FF, IF))
    }

    function GF() {
      try {
        var FF = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (FF) {}
      return (GF = function() {
        return !!FF
      })()
    }

    function kF(FF) {
      return kF = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(FF) {
        return FF.__proto__ || Object.getPrototypeOf(FF)
      }, kF(FF)
    }

    function QF(FF, cF) {
      return QF = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(FF, cF) {
        return FF.__proto__ = cF, FF
      }, QF(FF, cF)
    }

    function YF(FF, cF, IF) {
      return (cF = zF(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }

    function zF(FF) {
      var cF = function(FF, cF) {
        if ("object" != bF(FF) || !FF) return FF;
        var IF = FF[Symbol.toPrimitive];
        if (void 0 !== IF) {
          var KF = IF.call(FF, cF || "default");
          if ("object" != bF(KF)) return KF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === cF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == bF(cF) ? cF : cF + ""
    }

    function BF() {
      return BF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var cF = 1; cF < arguments.length; cF++) {
          var IF = arguments[cF];
          for (var KF in IF) Object.prototype.hasOwnProperty.call(IF, KF) && (FF[KF] = IF[KF])
        }
        return FF
      }, BF.apply(this, arguments)
    }

    function JF(FF) {
      var cF = FF.xAxisId,
        IF = (0, AF.k)(),
        bF = (0, AF.g)(),
        oF = (0, AF.s)(cF);
      return null == oF ? null : KF.createElement(uF.b, BF({}, oF, {
        className: (0, sF.d)("recharts-".concat(oF.axisType, " ").concat(oF.axisType), oF.className),
        viewBox: {
          x: 0,
          y: 0,
          width: IF,
          height: bF
        },
        ticksGenerator: function(FF) {
          return (0, iF.Q)(FF, !0)
        }
      }))
    }
    var SF = function(FF) {
      function cF() {
        return function(FF, cF) {
          if (!(FF instanceof cF)) throw new TypeError("Cannot call a class as a function")
        }(this, cF), rF(this, cF, arguments)
      }
      return function(FF, cF) {
        if ("function" !== typeof cF && null !== cF) throw new TypeError("Super expression must either be null or a function");
        FF.prototype = Object.create(cF && cF.prototype, {
          constructor: {
            value: FF,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(FF, "prototype", {
          writable: !1
        }), cF && QF(FF, cF)
      }(cF, FF), IF = cF, (sF = [{
        key: "render",
        value: function() {
          return KF.createElement(JF, this.props)
        }
      }]) && oF(IF.prototype, sF), AF && oF(IF, AF), Object.defineProperty(IF, "prototype", {
        writable: !1
      }), IF;
      var IF, sF, AF
    }(KF.Component);
    YF(SF, "displayName", "XAxis"), YF(SF, "defaultProps", {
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
  8199: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => SF
    });
    var KF = IF(83),
      sF = IF(6798),
      AF = IF(8139),
      uF = IF(8183),
      iF = IF(7938);

    function bF(FF) {
      return bF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, bF(FF)
    }

    function oF(FF, cF) {
      for (var IF = 0; IF < cF.length; IF++) {
        var KF = cF[IF];
        KF.enumerable = KF.enumerable || !1, KF.configurable = !0, "value" in KF && (KF.writable = !0), Object.defineProperty(FF, zF(KF.key), KF)
      }
    }

    function rF(FF, cF, IF) {
      return cF = kF(cF),
        function(FF, cF) {
          if (cF && ("object" === bF(cF) || "function" === typeof cF)) return cF;
          if (void 0 !== cF) throw new TypeError("Derived constructors may only return object or undefined");
          return function(FF) {
            if (void 0 === FF) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return FF
          }(FF)
        }(FF, GF() ? Reflect.construct(cF, IF || [], kF(FF).constructor) : cF.apply(FF, IF))
    }

    function GF() {
      try {
        var FF = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (FF) {}
      return (GF = function() {
        return !!FF
      })()
    }

    function kF(FF) {
      return kF = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(FF) {
        return FF.__proto__ || Object.getPrototypeOf(FF)
      }, kF(FF)
    }

    function QF(FF, cF) {
      return QF = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(FF, cF) {
        return FF.__proto__ = cF, FF
      }, QF(FF, cF)
    }

    function YF(FF, cF, IF) {
      return (cF = zF(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }

    function zF(FF) {
      var cF = function(FF, cF) {
        if ("object" != bF(FF) || !FF) return FF;
        var IF = FF[Symbol.toPrimitive];
        if (void 0 !== IF) {
          var KF = IF.call(FF, cF || "default");
          if ("object" != bF(KF)) return KF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === cF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == bF(cF) ? cF : cF + ""
    }

    function BF() {
      return BF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var cF = 1; cF < arguments.length; cF++) {
          var IF = arguments[cF];
          for (var KF in IF) Object.prototype.hasOwnProperty.call(IF, KF) && (FF[KF] = IF[KF])
        }
        return FF
      }, BF.apply(this, arguments)
    }
    var JF = function(FF) {
        var cF = FF.yAxisId,
          IF = (0, AF.k)(),
          bF = (0, AF.g)(),
          oF = (0, AF.t)(cF);
        return null == oF ? null : KF.createElement(uF.b, BF({}, oF, {
          className: (0, sF.d)("recharts-".concat(oF.axisType, " ").concat(oF.axisType), oF.className),
          viewBox: {
            x: 0,
            y: 0,
            width: IF,
            height: bF
          },
          ticksGenerator: function(FF) {
            return (0, iF.Q)(FF, !0)
          }
        }))
      },
      SF = function(FF) {
        function cF() {
          return function(FF, cF) {
            if (!(FF instanceof cF)) throw new TypeError("Cannot call a class as a function")
          }(this, cF), rF(this, cF, arguments)
        }
        return function(FF, cF) {
          if ("function" !== typeof cF && null !== cF) throw new TypeError("Super expression must either be null or a function");
          FF.prototype = Object.create(cF && cF.prototype, {
            constructor: {
              value: FF,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(FF, "prototype", {
            writable: !1
          }), cF && QF(FF, cF)
        }(cF, FF), IF = cF, (sF = [{
          key: "render",
          value: function() {
            return KF.createElement(JF, this.props)
          }
        }]) && oF(IF.prototype, sF), AF && oF(IF, AF), Object.defineProperty(IF, "prototype", {
          writable: !1
        }), IF;
        var IF, sF, AF
      }(KF.Component);
    YF(SF, "displayName", "YAxis"), YF(SF, "defaultProps", {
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
  8190: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => zF
    });
    var KF = IF(7015),
      sF = IF.n(KF),
      AF = IF(6901),
      uF = IF(7934),
      iF = IF(7750),
      bF = IF(8047);

    function oF(FF, cF, IF) {
      if (cF < 1) return [];
      if (1 === cF && void 0 === IF) return FF;
      for (var KF = [], sF = 0; sF < FF.length; sF += cF) {
        if (void 0 !== IF && !0 !== IF(FF[sF])) return;
        KF.push(FF[sF])
      }
      return KF
    }

    function rF(FF, cF, IF, KF, sF) {
      if (FF * cF < FF * KF || FF * cF > FF * sF) return !1;
      var AF = IF();
      return FF * (cF - FF * AF / 2 - KF) >= 0 && FF * (cF + FF * AF / 2 - sF) <= 0
    }

    function GF(FF) {
      return GF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, GF(FF)
    }

    function kF(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function QF(FF) {
      for (var cF = 1; cF < arguments.length; cF++) {
        var IF = null != arguments[cF] ? arguments[cF] : {};
        cF % 2 ? kF(Object(IF), !0).forEach((function(cF) {
          YF(FF, cF, IF[cF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : kF(Object(IF)).forEach((function(cF) {
          Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
        }))
      }
      return FF
    }

    function YF(FF, cF, IF) {
      return (cF = function(FF) {
        var cF = function(FF, cF) {
          if ("object" != GF(FF) || !FF) return FF;
          var IF = FF[Symbol.toPrimitive];
          if (void 0 !== IF) {
            var KF = IF.call(FF, cF || "default");
            if ("object" != GF(KF)) return KF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === cF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == GF(cF) ? cF : cF + ""
      }(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }

    function zF(FF, cF, IF) {
      var KF = FF.mG,
        GF = FF.ticks,
        kF = FF.viewBox,
        YF = FF.minTickGap,
        zF = FF.orientation,
        BF = FF.interval,
        JF = FF.tickFormatter,
        SF = FF.unit,
        VF = FF.angle;
      if (!GF || !GF.length || !KF) return [];
      if ((0, AF.x)(BF) || iF.d.isSsr) return function(FF, cF) {
        return oF(FF, cF + 1)
      }(GF, "number" === typeof BF && (0, AF.x)(BF) ? BF : 0);
      var tF = [],
        RF = "top" === zF || "bottom" === zF ? "width" : "height",
        pF = SF && "width" === RF ? (0, uF.h)(SF, {
          fontSize: cF,
          letterSpacing: IF
        }) : {
          width: 0,
          height: 0
        },
        fF = function(FF, KF) {
          var AF = sF()(JF) ? JF(FF.value, KF) : FF.value;
          return "width" === RF ? function(FF, cF, IF) {
            var KF = {
              width: FF.width + cF.width,
              height: FF.height + cF.height
            };
            return (0, bF.k)(KF, IF)
          }((0, uF.h)(AF, {
            fontSize: cF,
            letterSpacing: IF
          }), pF, VF) : (0, uF.h)(AF, {
            fontSize: cF,
            letterSpacing: IF
          })[RF]
        },
        MF = GF.length >= 2 ? (0, AF.D)(GF[1].coordinate - GF[0].coordinate) : 1,
        eF = function(FF, cF, IF) {
          var KF = "width" === IF,
            sF = FF.x,
            AF = FF.y,
            uF = FF.width,
            iF = FF.height;
          return 1 === cF ? {
            start: KF ? sF : AF,
            end: KF ? sF + uF : AF + iF
          } : {
            start: KF ? sF + uF : AF + iF,
            end: KF ? sF : AF
          }
        }(kF, MF, RF);
      return "equidistantPreserveStart" === BF ? function(FF, cF, IF, KF, sF) {
        for (var AF, uF = (KF || []).slice(), iF = cF.start, bF = cF.end, GF = 0, kF = 1, QF = iF, YF = function() {
            var cF = null === KF || void 0 === KF ? void 0 : KF[GF];
            if (void 0 === cF) return {
              v: oF(KF, kF)
            };
            var AF, uF = GF,
              YF = function() {
                return void 0 === AF && (AF = IF(cF, uF)), AF
              },
              zF = cF.coordinate,
              BF = 0 === GF || rF(FF, zF, YF, QF, bF);
            BF || (GF = 0, QF = iF, kF += 1), BF && (QF = zF + FF * (YF() / 2 + sF), GF += kF)
          }; kF <= uF.length;)
          if (AF = YF()) return AF.v;
        return []
      }(MF, eF, fF, GF, YF) : (tF = "preserveStart" === BF || "preserveStartEnd" === BF ? function(FF, cF, IF, KF, sF, AF) {
        var uF = (KF || []).slice(),
          iF = uF.length,
          bF = cF.start,
          oF = cF.end;
        if (AF) {
          var GF = KF[iF - 1],
            kF = IF(GF, iF - 1),
            YF = FF * (GF.coordinate + FF * kF / 2 - oF);
          uF[iF - 1] = GF = QF(QF({}, GF), {}, {
            tickCoord: YF > 0 ? GF.coordinate - YF * FF : GF.coordinate
          }), rF(FF, GF.tickCoord, (function() {
            return kF
          }), bF, oF) && (oF = GF.tickCoord - FF * (kF / 2 + sF), uF[iF - 1] = QF(QF({}, GF), {}, {
            isShow: !0
          }))
        }
        for (var zF = AF ? iF - 1 : iF, BF = function(cF) {
            var KF, AF = uF[cF],
              iF = function() {
                return void 0 === KF && (KF = IF(AF, cF)), KF
              };
            if (0 === cF) {
              var GF = FF * (AF.coordinate - FF * iF() / 2 - bF);
              uF[cF] = AF = QF(QF({}, AF), {}, {
                tickCoord: GF < 0 ? AF.coordinate - GF * FF : AF.coordinate
              })
            } else uF[cF] = AF = QF(QF({}, AF), {}, {
              tickCoord: AF.coordinate
            });
            rF(FF, AF.tickCoord, iF, bF, oF) && (bF = AF.tickCoord + FF * (iF() / 2 + sF), uF[cF] = QF(QF({}, AF), {}, {
              isShow: !0
            }))
          }, JF = 0; JF < zF; JF++) BF(JF);
        return uF
      }(MF, eF, fF, GF, YF, "preserveStartEnd" === BF) : function(FF, cF, IF, KF, sF) {
        for (var AF = (KF || []).slice(), uF = AF.length, iF = cF.start, bF = cF.end, oF = function(cF) {
            var KF, oF = AF[cF],
              GF = function() {
                return void 0 === KF && (KF = IF(oF, cF)), KF
              };
            if (cF === uF - 1) {
              var kF = FF * (oF.coordinate + FF * GF() / 2 - bF);
              AF[cF] = oF = QF(QF({}, oF), {}, {
                tickCoord: kF > 0 ? oF.coordinate - kF * FF : oF.coordinate
              })
            } else AF[cF] = oF = QF(QF({}, oF), {}, {
              tickCoord: oF.coordinate
            });
            rF(FF, oF.tickCoord, GF, iF, bF) && (bF = oF.tickCoord - FF * (GF() / 2 + sF), AF[cF] = QF(QF({}, oF), {}, {
              isShow: !0
            }))
          }, GF = uF - 1; GF >= 0; GF--) oF(GF);
        return AF
      }(MF, eF, fF, GF, YF), tF.filter((function(FF) {
        return FF.isShow
      })))
    }
  },
  8213: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => bF
    });
    var KF = IF(7210),
      sF = IF(8079),
      AF = IF(8181),
      uF = IF(8199),
      iF = IF(8047),
      bF = (0, KF.d)({
        chartName: "BarChart",
        GraphicalChild: sF.d,
        defaultTooltipEventType: "axis",
        validateTooltipEventTypes: ["axis", "item"],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: AF.c
        }, {
          axisType: "yAxis",
          AxisComp: uF.e
        }],
        formatAxisMap: iF.h
      })
  },
  7205: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => sc
    });
    var KF = IF(7210),
      sF = IF(8169),
      AF = IF(8079),
      uF = IF(8178),
      iF = IF(83),
      bF = IF(7924),
      oF = IF(7169),
      rF = IF.n(oF),
      GF = IF(8004),
      kF = IF.n(GF),
      QF = IF(7015),
      YF = IF.n(QF),
      zF = IF(6798),
      BF = IF(7737),
      JF = IF(8093),
      SF = IF(7179),
      VF = IF(7750);

    function tF(FF) {
      return tF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, tF(FF)
    }

    function RF(FF, cF) {
      for (var IF = 0; IF < cF.length; IF++) {
        var KF = cF[IF];
        KF.enumerable = KF.enumerable || !1, KF.configurable = !0, "value" in KF && (KF.writable = !0), Object.defineProperty(FF, LF(KF.key), KF)
      }
    }

    function pF(FF, cF, IF) {
      return cF = MF(cF),
        function(FF, cF) {
          if (cF && ("object" === tF(cF) || "function" === typeof cF)) return cF;
          if (void 0 !== cF) throw new TypeError("Derived constructors may only return object or undefined");
          return function(FF) {
            if (void 0 === FF) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return FF
          }(FF)
        }(FF, fF() ? Reflect.construct(cF, IF || [], MF(FF).constructor) : cF.apply(FF, IF))
    }

    function fF() {
      try {
        var FF = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (FF) {}
      return (fF = function() {
        return !!FF
      })()
    }

    function MF(FF) {
      return MF = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(FF) {
        return FF.__proto__ || Object.getPrototypeOf(FF)
      }, MF(FF)
    }

    function eF(FF, cF) {
      return eF = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(FF, cF) {
        return FF.__proto__ = cF, FF
      }, eF(FF, cF)
    }

    function DF(FF, cF, IF) {
      return (cF = LF(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }

    function LF(FF) {
      var cF = function(FF, cF) {
        if ("object" != tF(FF) || !FF) return FF;
        var IF = FF[Symbol.toPrimitive];
        if (void 0 !== IF) {
          var KF = IF.call(FF, cF || "default");
          if ("object" != tF(KF)) return KF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === cF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == tF(cF) ? cF : cF + ""
    }
    var CF = function(FF) {
      function cF() {
        return function(FF, cF) {
          if (!(FF instanceof cF)) throw new TypeError("Cannot call a class as a function")
        }(this, cF), pF(this, cF, arguments)
      }
      return function(FF, cF) {
        if ("function" !== typeof cF && null !== cF) throw new TypeError("Super expression must either be null or a function");
        FF.prototype = Object.create(cF && cF.prototype, {
          constructor: {
            value: FF,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(FF, "prototype", {
          writable: !1
        }), cF && eF(FF, cF)
      }(cF, FF), IF = cF, (KF = [{
        key: "render",
        value: function() {
          return null
        }
      }]) && RF(IF.prototype, KF), sF && RF(IF, sF), Object.defineProperty(IF, "prototype", {
        writable: !1
      }), IF;
      var IF, KF, sF
    }(iF.Component);
    DF(CF, "displayName", "ZAxis"), DF(CF, "defaultProps", {
      zAxisId: 0,
      range: [64, 64],
      scale: "auto",
      type: "number"
    });
    var xF = IF(8167),
      aF = IF(8012),
      qF = IF(8087),
      PF = IF(6901),
      TF = IF(7938),
      dF = IF(7202),
      XF = IF(7831),
      yF = IF(8101),
      lF = ["option", "isActive"];

    function HF() {
      return HF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var cF = 1; cF < arguments.length; cF++) {
          var IF = arguments[cF];
          for (var KF in IF) Object.prototype.hasOwnProperty.call(IF, KF) && (FF[KF] = IF[KF])
        }
        return FF
      }, HF.apply(this, arguments)
    }

    function OF(FF, cF) {
      if (null == FF) return {};
      var IF, KF, sF = function(FF, cF) {
        if (null == FF) return {};
        var IF = {};
        for (var KF in FF)
          if (Object.prototype.hasOwnProperty.call(FF, KF)) {
            if (cF.indexOf(KF) >= 0) continue;
            IF[KF] = FF[KF]
          } return IF
      }(FF, cF);
      if (Object.getOwnPropertySymbols) {
        var AF = Object.getOwnPropertySymbols(FF);
        for (KF = 0; KF < AF.length; KF++) IF = AF[KF], cF.indexOf(IF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, IF) && (sF[IF] = FF[IF])
      }
      return sF
    }

    function UF(FF) {
      var cF = FF.option,
        IF = FF.isActive,
        KF = OF(FF, lF);
      return "string" === typeof cF ? iF.createElement(yF.e, HF({
        option: iF.createElement(XF.c, HF({
          type: cF
        }, KF)),
        isActive: IF,
        shapeType: "symbols"
      }, KF)) : iF.createElement(yF.e, HF({
        option: cF,
        isActive: IF,
        shapeType: "symbols"
      }, KF))
    }

    function hF(FF) {
      return hF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, hF(FF)
    }

    function mF() {
      return mF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var cF = 1; cF < arguments.length; cF++) {
          var IF = arguments[cF];
          for (var KF in IF) Object.prototype.hasOwnProperty.call(IF, KF) && (FF[KF] = IF[KF])
        }
        return FF
      }, mF.apply(this, arguments)
    }

    function nF(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function ZF(FF) {
      for (var cF = 1; cF < arguments.length; cF++) {
        var IF = null != arguments[cF] ? arguments[cF] : {};
        cF % 2 ? nF(Object(IF), !0).forEach((function(cF) {
          WF(FF, cF, IF[cF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : nF(Object(IF)).forEach((function(cF) {
          Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
        }))
      }
      return FF
    }

    function jF(FF, cF) {
      for (var IF = 0; IF < cF.length; IF++) {
        var KF = cF[IF];
        KF.enumerable = KF.enumerable || !1, KF.configurable = !0, "value" in KF && (KF.writable = !0), Object.defineProperty(FF, vF(KF.key), KF)
      }
    }

    function NF(FF, cF, IF) {
      return cF = EF(cF),
        function(FF, cF) {
          if (cF && ("object" === hF(cF) || "function" === typeof cF)) return cF;
          if (void 0 !== cF) throw new TypeError("Derived constructors may only return object or undefined");
          return function(FF) {
            if (void 0 === FF) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return FF
          }(FF)
        }(FF, wF() ? Reflect.construct(cF, IF || [], EF(FF).constructor) : cF.apply(FF, IF))
    }

    function wF() {
      try {
        var FF = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (FF) {}
      return (wF = function() {
        return !!FF
      })()
    }

    function EF(FF) {
      return EF = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(FF) {
        return FF.__proto__ || Object.getPrototypeOf(FF)
      }, EF(FF)
    }

    function gF(FF, cF) {
      return gF = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(FF, cF) {
        return FF.__proto__ = cF, FF
      }, gF(FF, cF)
    }

    function WF(FF, cF, IF) {
      return (cF = vF(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }

    function vF(FF) {
      var cF = function(FF, cF) {
        if ("object" != hF(FF) || !FF) return FF;
        var IF = FF[Symbol.toPrimitive];
        if (void 0 !== IF) {
          var KF = IF.call(FF, cF || "default");
          if ("object" != hF(KF)) return KF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === cF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == hF(cF) ? cF : cF + ""
    }
    var Fc = function(FF) {
      function cF() {
        var FF;
        ! function(FF, cF) {
          if (!(FF instanceof cF)) throw new TypeError("Cannot call a class as a function")
        }(this, cF);
        for (var IF = arguments.length, KF = new Array(IF), sF = 0; sF < IF; sF++) KF[sF] = arguments[sF];
        return WF(FF = NF(this, cF, [].concat(KF)), "state", {
          isAnimationFinished: !1
        }), WF(FF, "handleAnimationEnd", (function() {
          FF.setState({
            isAnimationFinished: !0
          })
        })), WF(FF, "handleAnimationStart", (function() {
          FF.setState({
            isAnimationFinished: !1
          })
        })), WF(FF, "id", (0, PF.E)("recharts-scatter-")), FF
      }
      return function(FF, cF) {
        if ("function" !== typeof cF && null !== cF) throw new TypeError("Super expression must either be null or a function");
        FF.prototype = Object.create(cF && cF.prototype, {
          constructor: {
            value: FF,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(FF, "prototype", {
          writable: !1
        }), cF && gF(FF, cF)
      }(cF, FF), IF = cF, KF = [{
        key: "renderSymbolsStatically",
        value: function(FF) {
          var cF = this,
            IF = this.props,
            KF = IF.shape,
            sF = IF.activeShape,
            AF = IF.activeIndex,
            uF = (0, SF.d)(this.props, !1);
          return FF.map((function(FF, IF) {
            var bF = AF === IF,
              oF = bF ? sF : KF,
              rF = ZF(ZF({}, uF), FF);
            return iF.createElement(BF.d, mF({
              className: "recharts-scatter-symbol",
              key: "symbol-".concat(null === FF || void 0 === FF ? void 0 : FF.cx, "-").concat(null === FF || void 0 === FF ? void 0 : FF.cy, "-").concat(null === FF || void 0 === FF ? void 0 : FF.size, "-").concat(IF)
            }, (0, dF.o)(cF.props, FF, IF), {
              role: "img"
            }), iF.createElement(UF, mF({
              option: oF,
              isActive: bF,
              key: "symbol-".concat(IF)
            }, rF)))
          }))
        }
      }, {
        key: "renderSymbolsWithAnimation",
        value: function() {
          var FF = this,
            cF = this.props,
            IF = cF.points,
            KF = cF.isAnimationActive,
            sF = cF.animationBegin,
            AF = cF.animationDuration,
            uF = cF.animationEasing,
            oF = cF.animationId,
            rF = this.state.prevPoints;
          return iF.createElement(bF.d, {
            TG: sF,
            duration: AF,
            isActive: KF,
            easing: uF,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "pie-".concat(oF),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(cF) {
            var KF = cF.t,
              sF = IF.map((function(FF, cF) {
                var IF = rF && rF[cF];
                if (IF) {
                  var sF = (0, PF.p)(IF.cx, FF.cx),
                    AF = (0, PF.p)(IF.cy, FF.cy),
                    uF = (0, PF.p)(IF.size, FF.size);
                  return ZF(ZF({}, FF), {}, {
                    cx: sF(KF),
                    cy: AF(KF),
                    size: uF(KF)
                  })
                }
                var iF = (0, PF.p)(0, FF.size);
                return ZF(ZF({}, FF), {}, {
                  size: iF(KF)
                })
              }));
            return iF.createElement(BF.d, null, FF.renderSymbolsStatically(sF))
          }))
        }
      }, {
        key: "renderSymbols",
        value: function() {
          var FF = this.props,
            cF = FF.points,
            IF = FF.isAnimationActive,
            KF = this.state.prevPoints;
          return !(IF && cF && cF.length) || KF && kF()(KF, cF) ? this.renderSymbolsStatically(cF) : this.renderSymbolsWithAnimation()
        }
      }, {
        key: "renderErrorBar",
        value: function() {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var FF = this.props,
            cF = FF.points,
            IF = FF.xAxis,
            KF = FF.yAxis,
            sF = FF.children,
            AF = (0, SF.f)(sF, aF.b);
          return AF ? AF.map((function(FF, sF) {
            var AF = FF.props,
              uF = AF.direction,
              bF = AF.dataKey;
            return iF.cloneElement(FF, {
              key: "".concat(uF, "-").concat(bF, "-").concat(cF[sF]),
              data: cF,
              xAxis: IF,
              yAxis: KF,
              layout: "x" === uF ? "vertical" : "horizontal",
              dataPointFormatter: function(FF, cF) {
                return {
                  x: FF.cx,
                  y: FF.cy,
                  value: "x" === uF ? +FF.node.x : +FF.node.y,
                  errorVal: (0, TF.Y)(FF, cF)
                }
              }
            })
          })) : null
        }
      }, {
        key: "renderLine",
        value: function() {
          var FF, cF, IF = this.props,
            KF = IF.points,
            sF = IF.line,
            AF = IF.lineType,
            uF = IF.lineJointType,
            bF = (0, SF.d)(this.props, !1),
            oF = (0, SF.d)(sF, !1);
          if ("joint" === AF) FF = KF.map((function(FF) {
            return {
              x: FF.cx,
              y: FF.cy
            }
          }));
          else if ("fitting" === AF) {
            var rF = (0, PF.k)(KF),
              GF = rF.xmin,
              kF = rF.xmax,
              QF = rF.a,
              zF = rF.b,
              JF = function(FF) {
                return QF * FF + zF
              };
            FF = [{
              x: GF,
              y: JF(GF)
            }, {
              x: kF,
              y: JF(kF)
            }]
          }
          var VF = ZF(ZF(ZF({}, bF), {}, {
            fill: "none",
            stroke: bF && bF.fill
          }, oF), {}, {
            points: FF
          });
          return cF = iF.isValidElement(sF) ? iF.cloneElement(sF, VF) : YF()(sF) ? sF(VF) : iF.createElement(xF.e, mF({}, VF, {
            type: uF
          })), iF.createElement(BF.d, {
            className: "recharts-scatter-line",
            key: "recharts-scatter-line"
          }, cF)
        }
      }, {
        key: "render",
        value: function() {
          var FF = this.props,
            cF = FF.hide,
            IF = FF.points,
            KF = FF.line,
            sF = FF.className,
            AF = FF.xAxis,
            uF = FF.yAxis,
            bF = FF.left,
            oF = FF.top,
            GF = FF.width,
            kF = FF.height,
            QF = FF.id,
            YF = FF.isAnimationActive;
          if (cF || !IF || !IF.length) return null;
          var SF = this.state.isAnimationFinished,
            VF = (0, zF.d)("recharts-scatter", sF),
            tF = AF && AF.allowDataOverflow,
            RF = uF && uF.allowDataOverflow,
            pF = tF || RF,
            fF = rF()(QF) ? this.id : QF;
          return iF.createElement(BF.d, {
            className: VF,
            clipPath: pF ? "url(#clipPath-".concat(fF, ")") : null
          }, tF || RF ? iF.createElement("defs", null, iF.createElement("clipPath", {
            id: "clipPath-".concat(fF)
          }, iF.createElement("rect", {
            x: tF ? bF : bF - GF / 2,
            y: RF ? oF : oF - kF / 2,
            width: tF ? GF : 2 * GF,
            height: RF ? kF : 2 * kF
          }))) : null, KF && this.renderLine(), this.renderErrorBar(), iF.createElement(BF.d, {
            key: "recharts-scatter-symbols"
          }, this.renderSymbols()), (!YF || SF) && JF.d.renderCallByParent(this.props, IF))
        }
      }], sF = [{
        key: "getDerivedStateFromProps",
        value: function(FF, cF) {
          return FF.animationId !== cF.prevAnimationId ? {
            prevAnimationId: FF.animationId,
            curPoints: FF.points,
            prevPoints: cF.curPoints
          } : FF.points !== cF.curPoints ? {
            curPoints: FF.points
          } : null
        }
      }], KF && jF(IF.prototype, KF), sF && jF(IF, sF), Object.defineProperty(IF, "prototype", {
        writable: !1
      }), IF;
      var IF, KF, sF
    }(iF.PureComponent);
    WF(Fc, "displayName", "Scatter"), WF(Fc, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      zAxisId: 0,
      legendType: "circle",
      lineType: "joint",
      lineJointType: "linear",
      data: [],
      shape: "circle",
      hide: !1,
      isAnimationActive: !VF.d.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "linear"
    }), WF(Fc, "getComposedData", (function(FF) {
      var cF = FF.xAxis,
        IF = FF.yAxis,
        KF = FF.zAxis,
        sF = FF.item,
        AF = FF.displayedData,
        uF = FF.xAxisTicks,
        iF = FF.yAxisTicks,
        bF = FF.offset,
        oF = sF.props.tooltipType,
        GF = (0, SF.f)(sF.props.children, qF.c),
        kF = rF()(cF.dataKey) ? sF.props.dataKey : cF.dataKey,
        QF = rF()(IF.dataKey) ? sF.props.dataKey : IF.dataKey,
        YF = KF && KF.dataKey,
        zF = KF ? KF.range : CF.defaultProps.range,
        BF = zF && zF[0],
        JF = cF.scale.bandwidth ? cF.scale.bandwidth() : 0,
        VF = IF.scale.bandwidth ? IF.scale.bandwidth() : 0,
        tF = AF.map((function(FF, AF) {
          var bF = (0, TF.Y)(FF, kF),
            zF = (0, TF.Y)(FF, QF),
            SF = !rF()(YF) && (0, TF.Y)(FF, YF) || "-",
            tF = [{
              name: rF()(cF.dataKey) ? sF.props.name : cF.name || cF.dataKey,
              unit: cF.unit || "",
              value: bF,
              payload: FF,
              dataKey: kF,
              type: oF
            }, {
              name: rF()(IF.dataKey) ? sF.props.name : IF.name || IF.dataKey,
              unit: IF.unit || "",
              value: zF,
              payload: FF,
              dataKey: QF,
              type: oF
            }];
          "-" !== SF && tF.push({
            name: KF.name || KF.dataKey,
            unit: KF.unit || "",
            value: SF,
            payload: FF,
            dataKey: YF,
            type: oF
          });
          var RF = (0, TF.x)({
              axis: cF,
              ticks: uF,
              bandSize: JF,
              entry: FF,
              index: AF,
              dataKey: kF
            }),
            pF = (0, TF.x)({
              axis: IF,
              ticks: iF,
              bandSize: VF,
              entry: FF,
              index: AF,
              dataKey: QF
            }),
            fF = "-" !== SF ? KF.scale(SF) : BF,
            MF = Math.sqrt(Math.max(fF, 0) / Math.PI);
          return ZF(ZF({}, FF), {}, {
            cx: RF,
            cy: pF,
            x: RF - MF,
            y: pF - MF,
            xAxis: cF,
            yAxis: IF,
            zAxis: KF,
            width: 2 * MF,
            height: 2 * MF,
            size: fF,
            node: {
              x: bF,
              y: zF,
              z: SF
            },
            tooltipPayload: tF,
            tooltipPosition: {
              x: RF,
              y: pF
            },
            payload: FF
          }, GF && GF[AF] && GF[AF].props)
        }));
      return ZF({
        points: tF
      }, bF)
    }));
    var cc = IF(8181),
      Ic = IF(8199),
      Kc = IF(8047),
      sc = (0, KF.d)({
        chartName: "ComposedChart",
        GraphicalChild: [uF.d, sF.b, AF.d, Fc],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: cc.c
        }, {
          axisType: "yAxis",
          AxisComp: Ic.e
        }, {
          axisType: "zAxis",
          AxisComp: CF
        }],
        formatAxisMap: Kc.h
      })
  },
  7210: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => HI
    });
    var KF = IF(83),
      sF = IF(7169),
      AF = IF.n(sF),
      uF = IF(7015),
      iF = IF.n(uF),
      bF = IF(7213),
      oF = IF.n(bF),
      rF = IF(6924),
      GF = IF.n(rF),
      kF = IF(7270),
      QF = IF.n(kF),
      YF = IF(6805),
      zF = IF.n(YF),
      BF = IF(6798),
      JF = IF(7730),
      SF = IF(7735),
      VF = IF(7737),
      tF = IF(7743),
      RF = IF(7823),
      pF = IF(7911),
      fF = IF(7919),
      MF = IF(7179),
      eF = IF(7940),
      DF = IF(7931),
      LF = IF(7938),
      CF = IF(6901);

    function xF(FF) {
      return xF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, xF(FF)
    }

    function aF(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function qF(FF) {
      for (var cF = 1; cF < arguments.length; cF++) {
        var IF = null != arguments[cF] ? arguments[cF] : {};
        cF % 2 ? aF(Object(IF), !0).forEach((function(cF) {
          PF(FF, cF, IF[cF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : aF(Object(IF)).forEach((function(cF) {
          Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
        }))
      }
      return FF
    }

    function PF(FF, cF, IF) {
      return (cF = function(FF) {
        var cF = function(FF, cF) {
          if ("object" != xF(FF) || !FF) return FF;
          var IF = FF[Symbol.toPrimitive];
          if (void 0 !== IF) {
            var KF = IF.call(FF, cF || "default");
            if ("object" != xF(KF)) return KF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === cF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == xF(cF) ? cF : cF + ""
      }(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }
    var TF = ["Webkit", "Moz", "O", "ms"];

    function dF(FF) {
      return dF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, dF(FF)
    }

    function XF() {
      return XF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var cF = 1; cF < arguments.length; cF++) {
          var IF = arguments[cF];
          for (var KF in IF) Object.prototype.hasOwnProperty.call(IF, KF) && (FF[KF] = IF[KF])
        }
        return FF
      }, XF.apply(this, arguments)
    }

    function yF(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function lF(FF) {
      for (var cF = 1; cF < arguments.length; cF++) {
        var IF = null != arguments[cF] ? arguments[cF] : {};
        cF % 2 ? yF(Object(IF), !0).forEach((function(cF) {
          nF(FF, cF, IF[cF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : yF(Object(IF)).forEach((function(cF) {
          Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
        }))
      }
      return FF
    }

    function HF(FF, cF) {
      for (var IF = 0; IF < cF.length; IF++) {
        var KF = cF[IF];
        KF.enumerable = KF.enumerable || !1, KF.configurable = !0, "value" in KF && (KF.writable = !0), Object.defineProperty(FF, ZF(KF.key), KF)
      }
    }

    function OF(FF, cF, IF) {
      return cF = hF(cF),
        function(FF, cF) {
          if (cF && ("object" === dF(cF) || "function" === typeof cF)) return cF;
          if (void 0 !== cF) throw new TypeError("Derived constructors may only return object or undefined");
          return function(FF) {
            if (void 0 === FF) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return FF
          }(FF)
        }(FF, UF() ? Reflect.construct(cF, IF || [], hF(FF).constructor) : cF.apply(FF, IF))
    }

    function UF() {
      try {
        var FF = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (FF) {}
      return (UF = function() {
        return !!FF
      })()
    }

    function hF(FF) {
      return hF = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(FF) {
        return FF.__proto__ || Object.getPrototypeOf(FF)
      }, hF(FF)
    }

    function mF(FF, cF) {
      return mF = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(FF, cF) {
        return FF.__proto__ = cF, FF
      }, mF(FF, cF)
    }

    function nF(FF, cF, IF) {
      return (cF = ZF(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }

    function ZF(FF) {
      var cF = function(FF, cF) {
        if ("object" != dF(FF) || !FF) return FF;
        var IF = FF[Symbol.toPrimitive];
        if (void 0 !== IF) {
          var KF = IF.call(FF, cF || "default");
          if ("object" != dF(KF)) return KF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === cF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == dF(cF) ? cF : cF + ""
    }
    var jF = function(FF) {
        return FF.changedTouches && !!FF.changedTouches.length
      },
      NF = function(FF) {
        function cF(FF) {
          var IF;
          return function(FF, cF) {
            if (!(FF instanceof cF)) throw new TypeError("Cannot call a class as a function")
          }(this, cF), nF(IF = OF(this, cF, [FF]), "handleDrag", (function(FF) {
            IF.leaveTimer && (clearTimeout(IF.leaveTimer), IF.leaveTimer = null), IF.state.isTravellerMoving ? IF.handleTravellerMove(FF) : IF.state.isSlideMoving && IF.handleSlideDrag(FF)
          })), nF(IF, "handleTouchMove", (function(FF) {
            null != FF.changedTouches && FF.changedTouches.length > 0 && IF.handleDrag(FF.changedTouches[0])
          })), nF(IF, "handleDragEnd", (function() {
            IF.setState({
              isTravellerMoving: !1,
              isSlideMoving: !1
            }, (function() {
              var FF = IF.props,
                cF = FF.endIndex,
                KF = FF.onDragEnd,
                sF = FF.startIndex;
              null === KF || void 0 === KF || KF({
                endIndex: cF,
                startIndex: sF
              })
            })), IF.detachDragEndListener()
          })), nF(IF, "handleLeaveWrapper", (function() {
            (IF.state.isTravellerMoving || IF.state.isSlideMoving) && (IF.leaveTimer = window.setTimeout(IF.handleDragEnd, IF.props.leaveTimeOut))
          })), nF(IF, "handleEnterSlideOrTraveller", (function() {
            IF.setState({
              isTextActive: !0
            })
          })), nF(IF, "handleLeaveSlideOrTraveller", (function() {
            IF.setState({
              isTextActive: !1
            })
          })), nF(IF, "handleSlideDragStart", (function(FF) {
            var cF = jF(FF) ? FF.changedTouches[0] : FF;
            IF.setState({
              isTravellerMoving: !1,
              isSlideMoving: !0,
              slideMoveStartX: cF.pageX
            }), IF.attachDragEndListener()
          })), IF.travellerDragStartHandlers = {
            startX: IF.handleTravellerDragStart.bind(IF, "startX"),
            endX: IF.handleTravellerDragStart.bind(IF, "endX")
          }, IF.state = {}, IF
        }
        return function(FF, cF) {
          if ("function" !== typeof cF && null !== cF) throw new TypeError("Super expression must either be null or a function");
          FF.prototype = Object.create(cF && cF.prototype, {
            constructor: {
              value: FF,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(FF, "prototype", {
            writable: !1
          }), cF && mF(FF, cF)
        }(cF, FF), IF = cF, sF = [{
          key: "componentWillUnmount",
          value: function() {
            this.leaveTimer && (clearTimeout(this.leaveTimer), this.leaveTimer = null), this.detachDragEndListener()
          }
        }, {
          key: "getIndex",
          value: function(FF) {
            var IF = FF.startX,
              KF = FF.endX,
              sF = this.state.scaleValues,
              AF = this.props,
              uF = AF.gap,
              iF = AF.data.length - 1,
              bF = Math.min(IF, KF),
              oF = Math.max(IF, KF),
              rF = cF.getIndexInRange(sF, bF),
              GF = cF.getIndexInRange(sF, oF);
            return {
              startIndex: rF - rF % uF,
              endIndex: GF === iF ? iF : GF - GF % uF
            }
          }
        }, {
          key: "getTextOfTick",
          value: function(FF) {
            var cF = this.props,
              IF = cF.data,
              KF = cF.tickFormatter,
              sF = cF.dataKey,
              AF = (0, LF.Y)(IF[FF], sF, FF);
            return iF()(KF) ? KF(AF, FF) : AF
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
            var cF = this.state,
              IF = cF.slideMoveStartX,
              KF = cF.startX,
              sF = cF.endX,
              AF = this.props,
              uF = AF.x,
              iF = AF.width,
              bF = AF.travellerWidth,
              oF = AF.startIndex,
              rF = AF.endIndex,
              GF = AF.onChange,
              kF = FF.pageX - IF;
            kF > 0 ? kF = Math.min(kF, uF + iF - bF - sF, uF + iF - bF - KF) : kF < 0 && (kF = Math.max(kF, uF - KF, uF - sF));
            var QF = this.getIndex({
              startX: KF + kF,
              endX: sF + kF
            });
            QF.startIndex === oF && QF.endIndex === rF || !GF || GF(QF), this.setState({
              startX: KF + kF,
              endX: sF + kF,
              slideMoveStartX: FF.pageX
            })
          }
        }, {
          key: "handleTravellerDragStart",
          value: function(FF, cF) {
            var IF = jF(cF) ? cF.changedTouches[0] : cF;
            this.setState({
              isSlideMoving: !1,
              isTravellerMoving: !0,
              movingTravellerId: FF,
              brushMoveStartX: IF.pageX
            }), this.attachDragEndListener()
          }
        }, {
          key: "handleTravellerMove",
          value: function(FF) {
            var cF = this.state,
              IF = cF.brushMoveStartX,
              KF = cF.movingTravellerId,
              sF = cF.endX,
              AF = cF.startX,
              uF = this.state[KF],
              iF = this.props,
              bF = iF.x,
              oF = iF.width,
              rF = iF.travellerWidth,
              GF = iF.onChange,
              kF = iF.gap,
              QF = iF.data,
              YF = {
                startX: this.state.startX,
                endX: this.state.endX
              },
              zF = FF.pageX - IF;
            zF > 0 ? zF = Math.min(zF, bF + oF - rF - uF) : zF < 0 && (zF = Math.max(zF, bF - uF)), YF[KF] = uF + zF;
            var BF = this.getIndex(YF),
              JF = BF.startIndex,
              SF = BF.endIndex;
            this.setState(nF(nF({}, KF, uF + zF), "brushMoveStartX", FF.pageX), (function() {
              GF && function() {
                var FF = QF.length - 1;
                return "startX" === KF && (sF > AF ? JF % kF === 0 : SF % kF === 0) || sF < AF && SF === FF || "endX" === KF && (sF > AF ? SF % kF === 0 : JF % kF === 0) || sF > AF && SF === FF
              }() && GF(BF)
            }))
          }
        }, {
          key: "handleTravellerMoveKeyboard",
          value: function(FF, cF) {
            var IF = this,
              KF = this.state,
              sF = KF.scaleValues,
              AF = KF.startX,
              uF = KF.endX,
              iF = this.state[cF],
              bF = sF.indexOf(iF);
            if (-1 !== bF) {
              var oF = bF + FF;
              if (!(-1 === oF || oF >= sF.length)) {
                var rF = sF[oF];
                "startX" === cF && rF >= uF || "endX" === cF && rF <= AF || this.setState(nF({}, cF, rF), (function() {
                  IF.props.onChange(IF.getIndex({
                    startX: IF.state.startX,
                    endX: IF.state.endX
                  }))
                }))
              }
            }
          }
        }, {
          key: "renderBackground",
          value: function() {
            var FF = this.props,
              cF = FF.x,
              IF = FF.y,
              sF = FF.width,
              AF = FF.height,
              uF = FF.fill,
              iF = FF.stroke;
            return KF.createElement("rect", {
              stroke: iF,
              fill: uF,
              x: cF,
              y: IF,
              width: sF,
              height: AF
            })
          }
        }, {
          key: "renderPanorama",
          value: function() {
            var FF = this.props,
              cF = FF.x,
              IF = FF.y,
              sF = FF.width,
              AF = FF.height,
              uF = FF.data,
              iF = FF.children,
              bF = FF.padding,
              oF = KF.Children.only(iF);
            return oF ? KF.cloneElement(oF, {
              x: cF,
              y: IF,
              width: sF,
              height: AF,
              margin: bF,
              compact: !0,
              data: uF
            }) : null
          }
        }, {
          key: "renderTravellerLayer",
          value: function(FF, IF) {
            var sF, AF, uF = this,
              iF = this.props,
              bF = iF.y,
              oF = iF.travellerWidth,
              rF = iF.height,
              GF = iF.traveller,
              kF = iF.ariaLabel,
              QF = iF.data,
              YF = iF.startIndex,
              zF = iF.endIndex,
              BF = Math.max(FF, this.props.x),
              JF = lF(lF({}, (0, MF.d)(this.props, !1)), {}, {
                x: BF,
                y: bF,
                width: oF,
                height: rF
              }),
              SF = kF || "Min value: ".concat(null === (sF = QF[YF]) || void 0 === sF ? void 0 : sF.name, ", Max value: ").concat(null === (AF = QF[zF]) || void 0 === AF ? void 0 : AF.name);
            return KF.createElement(VF.d, {
              tabIndex: 0,
              role: "slider",
              "aria-label": SF,
              "aria-valuenow": FF,
              className: "recharts-brush-traveller",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.travellerDragStartHandlers[IF],
              onTouchStart: this.travellerDragStartHandlers[IF],
              onKeyDown: function(FF) {
                ["ArrowLeft", "ArrowRight"].includes(FF.key) && (FF.preventDefault(), FF.stopPropagation(), uF.handleTravellerMoveKeyboard("ArrowRight" === FF.key ? 1 : -1, IF))
              },
              onFocus: function() {
                uF.setState({
                  isTravellerFocused: !0
                })
              },
              onBlur: function() {
                uF.setState({
                  isTravellerFocused: !1
                })
              },
              style: {
                cursor: "col-resize"
              }
            }, cF.renderTraveller(GF, JF))
          }
        }, {
          key: "renderSlide",
          value: function(FF, cF) {
            var IF = this.props,
              sF = IF.y,
              AF = IF.height,
              uF = IF.stroke,
              iF = IF.travellerWidth,
              bF = Math.min(FF, cF) + iF,
              oF = Math.max(Math.abs(cF - FF) - iF, 0);
            return KF.createElement("rect", {
              className: "recharts-brush-slide",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.handleSlideDragStart,
              onTouchStart: this.handleSlideDragStart,
              style: {
                cursor: "move"
              },
              stroke: "none",
              fill: uF,
              fillOpacity: .2,
              x: bF,
              y: sF,
              width: oF,
              height: AF
            })
          }
        }, {
          key: "renderText",
          value: function() {
            var FF = this.props,
              cF = FF.startIndex,
              IF = FF.endIndex,
              sF = FF.y,
              AF = FF.height,
              uF = FF.travellerWidth,
              iF = FF.stroke,
              bF = this.state,
              oF = bF.startX,
              rF = bF.endX,
              GF = {
                pointerEvents: "none",
                fill: iF
              };
            return KF.createElement(VF.d, {
              className: "recharts-brush-texts"
            }, KF.createElement(DF.c, XF({
              textAnchor: "end",
              verticalAnchor: "middle",
              x: Math.min(oF, rF) - 5,
              y: sF + AF / 2
            }, GF), this.getTextOfTick(cF)), KF.createElement(DF.c, XF({
              textAnchor: "start",
              verticalAnchor: "middle",
              x: Math.max(oF, rF) + uF + 5,
              y: sF + AF / 2
            }, GF), this.getTextOfTick(IF)))
          }
        }, {
          key: "render",
          value: function() {
            var FF = this.props,
              cF = FF.data,
              IF = FF.className,
              sF = FF.children,
              AF = FF.x,
              uF = FF.y,
              iF = FF.width,
              bF = FF.height,
              oF = FF.alwaysShowText,
              rF = this.state,
              GF = rF.startX,
              kF = rF.endX,
              QF = rF.isTextActive,
              YF = rF.isSlideMoving,
              zF = rF.isTravellerMoving,
              JF = rF.isTravellerFocused;
            if (!cF || !cF.length || !(0, CF.x)(AF) || !(0, CF.x)(uF) || !(0, CF.x)(iF) || !(0, CF.x)(bF) || iF <= 0 || bF <= 0) return null;
            var SF = (0, BF.d)("recharts-brush", IF),
              tF = 1 === KF.Children.count(sF),
              RF = function(FF, cF) {
                if (!FF) return null;
                var IF = FF.replace(/(\w)/, (function(FF) {
                    return FF.toUpperCase()
                  })),
                  KF = TF.reduce((function(FF, KF) {
                    return qF(qF({}, FF), {}, PF({}, KF + IF, cF))
                  }), {});
                return KF[FF] = cF, KF
              }("userSelect", "none");
            return KF.createElement(VF.d, {
              className: SF,
              onMouseLeave: this.handleLeaveWrapper,
              onTouchMove: this.handleTouchMove,
              style: RF
            }, this.renderBackground(), tF && this.renderPanorama(), this.renderSlide(GF, kF), this.renderTravellerLayer(GF, "startX"), this.renderTravellerLayer(kF, "endX"), (QF || YF || zF || JF || oF) && this.renderText())
          }
        }], AF = [{
          key: "renderDefaultTraveller",
          value: function(FF) {
            var cF = FF.x,
              IF = FF.y,
              sF = FF.width,
              AF = FF.height,
              uF = FF.stroke,
              iF = Math.floor(IF + AF / 2) - 1;
            return KF.createElement(KF.Fragment, null, KF.createElement("rect", {
              x: cF,
              y: IF,
              width: sF,
              height: AF,
              fill: uF,
              stroke: "none"
            }), KF.createElement("line", {
              x1: cF + 1,
              y1: iF,
              x2: cF + sF - 1,
              y2: iF,
              fill: "none",
              stroke: "#fff"
            }), KF.createElement("line", {
              x1: cF + 1,
              y1: iF + 2,
              x2: cF + sF - 1,
              y2: iF + 2,
              fill: "none",
              stroke: "#fff"
            }))
          }
        }, {
          key: "renderTraveller",
          value: function(FF, IF) {
            return KF.isValidElement(FF) ? KF.cloneElement(FF, IF) : iF()(FF) ? FF(IF) : cF.renderDefaultTraveller(IF)
          }
        }, {
          key: "getDerivedStateFromProps",
          value: function(FF, cF) {
            var IF = FF.data,
              KF = FF.width,
              sF = FF.x,
              AF = FF.travellerWidth,
              uF = FF.updateId,
              iF = FF.startIndex,
              bF = FF.endIndex;
            if (IF !== cF.prevData || uF !== cF.prevUpdateId) return lF({
              prevData: IF,
              prevTravellerWidth: AF,
              prevUpdateId: uF,
              prevX: sF,
              prevWidth: KF
            }, IF && IF.length ? function(FF) {
              var cF = FF.data,
                IF = FF.startIndex,
                KF = FF.endIndex,
                sF = FF.x,
                AF = FF.width,
                uF = FF.travellerWidth;
              if (!cF || !cF.length) return {};
              var iF = cF.length,
                bF = (0, eF.c)().domain(oF()(0, iF)).range([sF, sF + AF - uF]),
                rF = bF.domain().map((function(FF) {
                  return bF(FF)
                }));
              return {
                isTextActive: !1,
                isSlideMoving: !1,
                isTravellerMoving: !1,
                isTravellerFocused: !1,
                startX: bF(IF),
                endX: bF(KF),
                scale: bF,
                scaleValues: rF
              }
            }({
              data: IF,
              width: KF,
              x: sF,
              travellerWidth: AF,
              startIndex: iF,
              endIndex: bF
            }) : {
              scale: null,
              scaleValues: null
            });
            if (cF.scale && (KF !== cF.prevWidth || sF !== cF.prevX || AF !== cF.prevTravellerWidth)) {
              cF.scale.range([sF, sF + KF - AF]);
              var rF = cF.scale.domain().map((function(FF) {
                return cF.scale(FF)
              }));
              return {
                prevData: IF,
                prevTravellerWidth: AF,
                prevUpdateId: uF,
                prevX: sF,
                prevWidth: KF,
                startX: cF.scale(FF.startIndex),
                endX: cF.scale(FF.endIndex),
                scaleValues: rF
              }
            }
            return null
          }
        }, {
          key: "getIndexInRange",
          value: function(FF, cF) {
            for (var IF = 0, KF = FF.length - 1; KF - IF > 1;) {
              var sF = Math.floor((IF + KF) / 2);
              FF[sF] > cF ? KF = sF : IF = sF
            }
            return cF >= FF[KF] ? KF : IF
          }
        }], sF && HF(IF.prototype, sF), AF && HF(IF, AF), Object.defineProperty(IF, "prototype", {
          writable: !1
        }), IF;
        var IF, sF, AF
      }(KF.PureComponent);
    nF(NF, "displayName", "Brush"), nF(NF, "defaultProps", {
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
    var wF = IF(7934),
      EF = IF(8021),
      gF = IF(8027),
      WF = IF(8039),
      vF = IF(8047),
      Fc = IF(7175);

    function cc() {
      return cc = Object.assign ? Object.assign.bind() : function(FF) {
        for (var cF = 1; cF < arguments.length; cF++) {
          var IF = arguments[cF];
          for (var KF in IF) Object.prototype.hasOwnProperty.call(IF, KF) && (FF[KF] = IF[KF])
        }
        return FF
      }, cc.apply(this, arguments)
    }

    function Ic(FF) {
      return Ic = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, Ic(FF)
    }

    function Kc(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function sc(FF) {
      for (var cF = 1; cF < arguments.length; cF++) {
        var IF = null != arguments[cF] ? arguments[cF] : {};
        cF % 2 ? Kc(Object(IF), !0).forEach((function(cF) {
          rc(FF, cF, IF[cF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : Kc(Object(IF)).forEach((function(cF) {
          Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
        }))
      }
      return FF
    }

    function Ac(FF, cF) {
      for (var IF = 0; IF < cF.length; IF++) {
        var KF = cF[IF];
        KF.enumerable = KF.enumerable || !1, KF.configurable = !0, "value" in KF && (KF.writable = !0), Object.defineProperty(FF, Gc(KF.key), KF)
      }
    }

    function uc(FF, cF, IF) {
      return cF = bc(cF),
        function(FF, cF) {
          if (cF && ("object" === Ic(cF) || "function" === typeof cF)) return cF;
          if (void 0 !== cF) throw new TypeError("Derived constructors may only return object or undefined");
          return function(FF) {
            if (void 0 === FF) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return FF
          }(FF)
        }(FF, ic() ? Reflect.construct(cF, IF || [], bc(FF).constructor) : cF.apply(FF, IF))
    }

    function ic() {
      try {
        var FF = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (FF) {}
      return (ic = function() {
        return !!FF
      })()
    }

    function bc(FF) {
      return bc = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(FF) {
        return FF.__proto__ || Object.getPrototypeOf(FF)
      }, bc(FF)
    }

    function oc(FF, cF) {
      return oc = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(FF, cF) {
        return FF.__proto__ = cF, FF
      }, oc(FF, cF)
    }

    function rc(FF, cF, IF) {
      return (cF = Gc(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }

    function Gc(FF) {
      var cF = function(FF, cF) {
        if ("object" != Ic(FF) || !FF) return FF;
        var IF = FF[Symbol.toPrimitive];
        if (void 0 !== IF) {
          var KF = IF.call(FF, cF || "default");
          if ("object" != Ic(KF)) return KF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === cF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == Ic(cF) ? cF : cF + ""
    }
    var kc = function(FF) {
      function cF() {
        return function(FF, cF) {
          if (!(FF instanceof cF)) throw new TypeError("Cannot call a class as a function")
        }(this, cF), uc(this, cF, arguments)
      }
      return function(FF, cF) {
        if ("function" !== typeof cF && null !== cF) throw new TypeError("Super expression must either be null or a function");
        FF.prototype = Object.create(cF && cF.prototype, {
          constructor: {
            value: FF,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(FF, "prototype", {
          writable: !1
        }), cF && oc(FF, cF)
      }(cF, FF), IF = cF, (sF = [{
        key: "render",
        value: function() {
          var FF = this.props,
            IF = FF.x,
            sF = FF.y,
            AF = FF.r,
            uF = FF.alwaysShow,
            iF = FF.clipPathId,
            bF = (0, CF.u)(IF),
            oF = (0, CF.u)(sF);
          if ((0, Fc.b)(void 0 === uF, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.'), !bF || !oF) return null;
          var rF = function(FF) {
            var cF = FF.x,
              IF = FF.y,
              KF = FF.xAxis,
              sF = FF.yAxis,
              AF = (0, vF.d)({
                x: KF.scale,
                y: sF.scale
              }),
              uF = AF.apply({
                x: cF,
                y: IF
              }, {
                bandAware: !0
              });
            return (0, WF.d)(FF, "discard") && !AF.isInRange(uF) ? null : uF
          }(this.props);
          if (!rF) return null;
          var GF = rF.x,
            kF = rF.y,
            QF = this.props,
            YF = QF.shape,
            zF = QF.className,
            JF = sc(sc({
              clipPath: (0, WF.d)(this.props, "hidden") ? "url(#".concat(iF, ")") : void 0
            }, (0, MF.d)(this.props, !0)), {}, {
              cx: GF,
              cy: kF
            });
          return KF.createElement(VF.d, {
            className: (0, BF.d)("recharts-reference-dot", zF)
          }, cF.renderDot(YF, JF), gF.d.renderCallByParent(this.props, {
            x: GF - AF,
            y: kF - AF,
            width: 2 * AF,
            height: 2 * AF
          }))
        }
      }]) && Ac(IF.prototype, sF), AF && Ac(IF, AF), Object.defineProperty(IF, "prototype", {
        writable: !1
      }), IF;
      var IF, sF, AF
    }(KF.Component);
    rc(kc, "displayName", "ReferenceDot"), rc(kc, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#fff",
      stroke: "#ccc",
      fillOpacity: 1,
      strokeWidth: 1
    }), rc(kc, "renderDot", (function(FF, cF) {
      return KF.isValidElement(FF) ? KF.cloneElement(FF, cF) : iF()(FF) ? FF(cF) : KF.createElement(pF.c, cc({}, cF, {
        cx: cF.cx,
        cy: cF.cy,
        className: "recharts-reference-dot-dot"
      }))
    }));
    var Qc = IF(8121);

    function Yc() {
      return Yc = Object.assign ? Object.assign.bind() : function(FF) {
        for (var cF = 1; cF < arguments.length; cF++) {
          var IF = arguments[cF];
          for (var KF in IF) Object.prototype.hasOwnProperty.call(IF, KF) && (FF[KF] = IF[KF])
        }
        return FF
      }, Yc.apply(this, arguments)
    }

    function zc(FF) {
      return zc = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, zc(FF)
    }

    function Bc(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function Jc(FF) {
      for (var cF = 1; cF < arguments.length; cF++) {
        var IF = null != arguments[cF] ? arguments[cF] : {};
        cF % 2 ? Bc(Object(IF), !0).forEach((function(cF) {
          fc(FF, cF, IF[cF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : Bc(Object(IF)).forEach((function(cF) {
          Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
        }))
      }
      return FF
    }

    function Sc(FF, cF) {
      for (var IF = 0; IF < cF.length; IF++) {
        var KF = cF[IF];
        KF.enumerable = KF.enumerable || !1, KF.configurable = !0, "value" in KF && (KF.writable = !0), Object.defineProperty(FF, Mc(KF.key), KF)
      }
    }

    function Vc(FF, cF, IF) {
      return cF = Rc(cF),
        function(FF, cF) {
          if (cF && ("object" === zc(cF) || "function" === typeof cF)) return cF;
          if (void 0 !== cF) throw new TypeError("Derived constructors may only return object or undefined");
          return function(FF) {
            if (void 0 === FF) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return FF
          }(FF)
        }(FF, tc() ? Reflect.construct(cF, IF || [], Rc(FF).constructor) : cF.apply(FF, IF))
    }

    function tc() {
      try {
        var FF = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (FF) {}
      return (tc = function() {
        return !!FF
      })()
    }

    function Rc(FF) {
      return Rc = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(FF) {
        return FF.__proto__ || Object.getPrototypeOf(FF)
      }, Rc(FF)
    }

    function pc(FF, cF) {
      return pc = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(FF, cF) {
        return FF.__proto__ = cF, FF
      }, pc(FF, cF)
    }

    function fc(FF, cF, IF) {
      return (cF = Mc(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }

    function Mc(FF) {
      var cF = function(FF, cF) {
        if ("object" != zc(FF) || !FF) return FF;
        var IF = FF[Symbol.toPrimitive];
        if (void 0 !== IF) {
          var KF = IF.call(FF, cF || "default");
          if ("object" != zc(KF)) return KF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === cF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == zc(cF) ? cF : cF + ""
    }
    var ec = function(FF) {
      function cF() {
        return function(FF, cF) {
          if (!(FF instanceof cF)) throw new TypeError("Cannot call a class as a function")
        }(this, cF), Vc(this, cF, arguments)
      }
      return function(FF, cF) {
        if ("function" !== typeof cF && null !== cF) throw new TypeError("Super expression must either be null or a function");
        FF.prototype = Object.create(cF && cF.prototype, {
          constructor: {
            value: FF,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(FF, "prototype", {
          writable: !1
        }), cF && pc(FF, cF)
      }(cF, FF), IF = cF, (sF = [{
        key: "render",
        value: function() {
          var FF = this.props,
            IF = FF.x1,
            sF = FF.x2,
            AF = FF.y1,
            uF = FF.y2,
            iF = FF.className,
            bF = FF.alwaysShow,
            oF = FF.clipPathId;
          (0, Fc.b)(void 0 === bF, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
          var rF = (0, CF.u)(IF),
            GF = (0, CF.u)(sF),
            kF = (0, CF.u)(AF),
            QF = (0, CF.u)(uF),
            YF = this.props.shape;
          if (!rF && !GF && !kF && !QF && !YF) return null;
          var zF = function(FF, cF, IF, KF, sF) {
            var AF = sF.x1,
              uF = sF.x2,
              iF = sF.y1,
              bF = sF.y2,
              oF = sF.xAxis,
              rF = sF.yAxis;
            if (!oF || !rF) return null;
            var GF = (0, vF.d)({
                x: oF.scale,
                y: rF.scale
              }),
              kF = {
                x: FF ? GF.x.apply(AF, {
                  position: "start"
                }) : GF.x.rangeMin,
                y: IF ? GF.y.apply(iF, {
                  position: "start"
                }) : GF.y.rangeMin
              },
              QF = {
                x: cF ? GF.x.apply(uF, {
                  position: "end"
                }) : GF.x.rangeMax,
                y: KF ? GF.y.apply(bF, {
                  position: "end"
                }) : GF.y.rangeMax
              };
            return !(0, WF.d)(sF, "discard") || GF.isInRange(kF) && GF.isInRange(QF) ? (0, vF.o)(kF, QF) : null
          }(rF, GF, kF, QF, this.props);
          if (!zF && !YF) return null;
          var JF = (0, WF.d)(this.props, "hidden") ? "url(#".concat(oF, ")") : void 0;
          return KF.createElement(VF.d, {
            className: (0, BF.d)("recharts-reference-area", iF)
          }, cF.renderRect(YF, Jc(Jc({
            clipPath: JF
          }, (0, MF.d)(this.props, !0)), zF)), gF.d.renderCallByParent(this.props, zF))
        }
      }]) && Sc(IF.prototype, sF), AF && Sc(IF, AF), Object.defineProperty(IF, "prototype", {
        writable: !1
      }), IF;
      var IF, sF, AF
    }(KF.Component);

    function Dc(FF) {
      return function(FF) {
        if (Array.isArray(FF)) return Lc(FF)
      }(FF) || function(FF) {
        if ("undefined" !== typeof Symbol && null != FF[Symbol.iterator] || null != FF["@@iterator"]) return Array.from(FF)
      }(FF) || function(FF, cF) {
        if (!FF) return;
        if ("string" === typeof FF) return Lc(FF, cF);
        var IF = Object.prototype.toString.call(FF).slice(8, -1);
        "Object" === IF && FF.constructor && (IF = FF.constructor.name);
        if ("Map" === IF || "Set" === IF) return Array.from(FF);
        if ("Arguments" === IF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(IF)) return Lc(FF, cF)
      }(FF) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Lc(FF, cF) {
      (null == cF || cF > FF.length) && (cF = FF.length);
      for (var IF = 0, KF = new Array(cF); IF < cF; IF++) KF[IF] = FF[IF];
      return KF
    }
    fc(ec, "displayName", "ReferenceArea"), fc(ec, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#ccc",
      fillOpacity: .5,
      stroke: "none",
      strokeWidth: 1
    }), fc(ec, "renderRect", (function(FF, cF) {
      return KF.isValidElement(FF) ? KF.cloneElement(FF, cF) : iF()(FF) ? FF(cF) : KF.createElement(fF.b, Yc({}, cF, {
        className: "recharts-reference-area-rect"
      }))
    }));
    var Cc = function(FF, cF, IF, KF, sF) {
        var AF = (0, MF.f)(FF, Qc.c),
          uF = (0, MF.f)(FF, kc),
          iF = [].concat(Dc(AF), Dc(uF)),
          bF = (0, MF.f)(FF, ec),
          oF = "".concat(KF, "Id"),
          rF = KF[0],
          GF = cF;
        if (iF.length && (GF = iF.reduce((function(FF, cF) {
            if (cF.props[oF] === IF && (0, WF.d)(cF.props, "extendDomain") && (0, CF.x)(cF.props[rF])) {
              var KF = cF.props[rF];
              return [Math.min(FF[0], KF), Math.max(FF[1], KF)]
            }
            return FF
          }), GF)), bF.length) {
          var kF = "".concat(rF, "1"),
            QF = "".concat(rF, "2");
          GF = bF.reduce((function(FF, cF) {
            if (cF.props[oF] === IF && (0, WF.d)(cF.props, "extendDomain") && (0, CF.x)(cF.props[kF]) && (0, CF.x)(cF.props[QF])) {
              var KF = cF.props[kF],
                sF = cF.props[QF];
              return [Math.min(FF[0], KF, sF), Math.max(FF[1], KF, sF)]
            }
            return FF
          }), GF)
        }
        return sF && sF.length && (GF = sF.reduce((function(FF, cF) {
          return (0, CF.x)(cF) ? [Math.min(FF[0], cF), Math.max(FF[1], cF)] : FF
        }), GF)), GF
      },
      xc = IF(8031),
      ac = IF(7198),
      qc = IF(43),
      Pc = new(IF.n(qc)()),
      Tc = "recharts.syncMouseEvents",
      dc = IF(7202);

    function Xc(FF) {
      return Xc = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, Xc(FF)
    }

    function yc(FF, cF) {
      for (var IF = 0; IF < cF.length; IF++) {
        var KF = cF[IF];
        KF.enumerable = KF.enumerable || !1, KF.configurable = !0, "value" in KF && (KF.writable = !0), Object.defineProperty(FF, Hc(KF.key), KF)
      }
    }

    function lc(FF, cF, IF) {
      return (cF = Hc(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }

    function Hc(FF) {
      var cF = function(FF, cF) {
        if ("object" != Xc(FF) || !FF) return FF;
        var IF = FF[Symbol.toPrimitive];
        if (void 0 !== IF) {
          var KF = IF.call(FF, cF || "default");
          if ("object" != Xc(KF)) return KF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === cF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == Xc(cF) ? cF : cF + ""
    }
    var Oc = function() {
      return FF = function FF() {
        ! function(FF, cF) {
          if (!(FF instanceof cF)) throw new TypeError("Cannot call a class as a function")
        }(this, FF), lc(this, "activeIndex", 0), lc(this, "coordinateList", []), lc(this, "layout", "horizontal")
      }, (cF = [{
        key: "setDetails",
        value: function(FF) {
          var cF, IF = FF.coordinateList,
            KF = void 0 === IF ? null : IF,
            sF = FF.container,
            AF = void 0 === sF ? null : sF,
            uF = FF.layout,
            iF = void 0 === uF ? null : uF,
            bF = FF.offset,
            oF = void 0 === bF ? null : bF,
            rF = FF.mouseHandlerCallback,
            GF = void 0 === rF ? null : rF;
          this.coordinateList = null !== (cF = null !== KF && void 0 !== KF ? KF : this.coordinateList) && void 0 !== cF ? cF : [], this.container = null !== AF && void 0 !== AF ? AF : this.container, this.layout = null !== iF && void 0 !== iF ? iF : this.layout, this.offset = null !== oF && void 0 !== oF ? oF : this.offset, this.mouseHandlerCallback = null !== GF && void 0 !== GF ? GF : this.mouseHandlerCallback, this.activeIndex = Math.min(Math.max(this.activeIndex, 0), this.coordinateList.length - 1)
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
          var FF, cF;
          if ("horizontal" === this.layout && 0 !== this.coordinateList.length) {
            var IF = this.container.getBoundingClientRect(),
              KF = IF.x,
              sF = IF.y,
              AF = IF.height,
              uF = this.coordinateList[this.activeIndex].coordinate,
              iF = (null === (FF = window) || void 0 === FF ? void 0 : FF.scrollX) || 0,
              bF = (null === (cF = window) || void 0 === cF ? void 0 : cF.scrollY) || 0,
              oF = KF + uF + iF,
              rF = sF + this.offset.top + AF / 2 + bF;
            this.mouseHandlerCallback({
              pageX: oF,
              pageY: rF
            })
          }
        }
      }]) && yc(FF.prototype, cF), IF && yc(FF, IF), Object.defineProperty(FF, "prototype", {
        writable: !1
      }), FF;
      var FF, cF, IF
    }();
    var Uc = IF(8101),
      hc = IF(8167);

    function mc(FF) {
      return mc = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, mc(FF)
    }
    var nc = ["x", "y", "top", "left", "width", "height", "className"];

    function Zc() {
      return Zc = Object.assign ? Object.assign.bind() : function(FF) {
        for (var cF = 1; cF < arguments.length; cF++) {
          var IF = arguments[cF];
          for (var KF in IF) Object.prototype.hasOwnProperty.call(IF, KF) && (FF[KF] = IF[KF])
        }
        return FF
      }, Zc.apply(this, arguments)
    }

    function jc(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function Nc(FF, cF, IF) {
      return (cF = function(FF) {
        var cF = function(FF, cF) {
          if ("object" != mc(FF) || !FF) return FF;
          var IF = FF[Symbol.toPrimitive];
          if (void 0 !== IF) {
            var KF = IF.call(FF, cF || "default");
            if ("object" != mc(KF)) return KF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === cF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == mc(cF) ? cF : cF + ""
      }(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }

    function wc(FF, cF) {
      if (null == FF) return {};
      var IF, KF, sF = function(FF, cF) {
        if (null == FF) return {};
        var IF = {};
        for (var KF in FF)
          if (Object.prototype.hasOwnProperty.call(FF, KF)) {
            if (cF.indexOf(KF) >= 0) continue;
            IF[KF] = FF[KF]
          } return IF
      }(FF, cF);
      if (Object.getOwnPropertySymbols) {
        var AF = Object.getOwnPropertySymbols(FF);
        for (KF = 0; KF < AF.length; KF++) IF = AF[KF], cF.indexOf(IF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, IF) && (sF[IF] = FF[IF])
      }
      return sF
    }
    var Ec = function(FF, cF, IF, KF, sF, AF) {
        return "M".concat(FF, ",").concat(sF, "v").concat(KF, "M").concat(AF, ",").concat(cF, "h").concat(IF)
      },
      gc = function(FF) {
        var cF = FF.x,
          IF = void 0 === cF ? 0 : cF,
          sF = FF.y,
          AF = void 0 === sF ? 0 : sF,
          uF = FF.top,
          iF = void 0 === uF ? 0 : uF,
          bF = FF.left,
          oF = void 0 === bF ? 0 : bF,
          rF = FF.width,
          GF = void 0 === rF ? 0 : rF,
          kF = FF.height,
          QF = void 0 === kF ? 0 : kF,
          YF = FF.className,
          zF = function(FF) {
            for (var cF = 1; cF < arguments.length; cF++) {
              var IF = null != arguments[cF] ? arguments[cF] : {};
              cF % 2 ? jc(Object(IF), !0).forEach((function(cF) {
                Nc(FF, cF, IF[cF])
              })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : jc(Object(IF)).forEach((function(cF) {
                Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
              }))
            }
            return FF
          }({
            x: IF,
            y: AF,
            top: iF,
            left: oF,
            width: GF,
            height: QF
          }, wc(FF, nc));
        return (0, CF.x)(IF) && (0, CF.x)(AF) && (0, CF.x)(GF) && (0, CF.x)(QF) && (0, CF.x)(iF) && (0, CF.x)(oF) ? KF.createElement("path", Zc({}, (0, MF.d)(zF, !0), {
          className: (0, BF.d)("recharts-cross", YF),
          d: Ec(IF, AF, GF, QF, iF, oF)
        })) : null
      };

    function Wc(FF) {
      var cF = FF.cx,
        IF = FF.cy,
        KF = FF.radius,
        sF = FF.startAngle,
        AF = FF.endAngle;
      return {
        points: [(0, xc.g)(cF, IF, KF, sF), (0, xc.g)(cF, IF, KF, AF)],
        cx: cF,
        cy: IF,
        radius: KF,
        startAngle: sF,
        endAngle: AF
      }
    }
    var vc = IF(8116);

    function FI(FF, cF, IF) {
      var KF, sF, AF, uF;
      if ("horizontal" === FF) AF = KF = cF.x, sF = IF.top, uF = IF.top + IF.height;
      else if ("vertical" === FF) uF = sF = cF.y, KF = IF.left, AF = IF.left + IF.width;
      else if (null != cF.cx && null != cF.cy) {
        if ("centric" !== FF) return Wc(cF);
        var iF = cF.cx,
          bF = cF.cy,
          oF = cF.innerRadius,
          rF = cF.outerRadius,
          GF = cF.angle,
          kF = (0, xc.g)(iF, bF, oF, GF),
          QF = (0, xc.g)(iF, bF, rF, GF);
        KF = kF.x, sF = kF.y, AF = QF.x, uF = QF.y
      }
      return [{
        x: KF,
        y: sF
      }, {
        x: AF,
        y: uF
      }]
    }

    function cI(FF) {
      return cI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, cI(FF)
    }

    function II(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function KI(FF) {
      for (var cF = 1; cF < arguments.length; cF++) {
        var IF = null != arguments[cF] ? arguments[cF] : {};
        cF % 2 ? II(Object(IF), !0).forEach((function(cF) {
          sI(FF, cF, IF[cF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : II(Object(IF)).forEach((function(cF) {
          Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
        }))
      }
      return FF
    }

    function sI(FF, cF, IF) {
      return (cF = function(FF) {
        var cF = function(FF, cF) {
          if ("object" != cI(FF) || !FF) return FF;
          var IF = FF[Symbol.toPrimitive];
          if (void 0 !== IF) {
            var KF = IF.call(FF, cF || "default");
            if ("object" != cI(KF)) return KF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === cF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == cI(cF) ? cF : cF + ""
      }(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }

    function AI(FF) {
      var cF, IF, sF, AF = FF.element,
        uF = FF.tooltipEventType,
        iF = FF.isActive,
        bF = FF.activeCoordinate,
        oF = FF.activePayload,
        rF = FF.offset,
        GF = FF.activeTooltipIndex,
        kF = FF.tooltipAxisBandSize,
        QF = FF.layout,
        YF = FF.chartName,
        zF = null !== (cF = AF.props.cursor) && void 0 !== cF ? cF : null === (IF = AF.type.defaultProps) || void 0 === IF ? void 0 : IF.cursor;
      if (!AF || !zF || !iF || !bF || "ScatterChart" !== YF && "axis" !== uF) return null;
      var JF = hc.e;
      if ("ScatterChart" === YF) sF = bF, JF = gc;
      else if ("BarChart" === YF) sF = function(FF, cF, IF, KF) {
        var sF = KF / 2;
        return {
          stroke: "none",
          fill: "#ccc",
          x: "horizontal" === FF ? cF.x - sF : IF.left + .5,
          y: "horizontal" === FF ? IF.top + .5 : cF.y - sF,
          width: "horizontal" === FF ? KF : IF.width - 1,
          height: "horizontal" === FF ? IF.height - 1 : KF
        }
      }(QF, bF, rF, kF), JF = fF.b;
      else if ("radial" === QF) {
        var SF = Wc(bF),
          VF = SF.cx,
          tF = SF.cy,
          RF = SF.radius;
        sF = {
          cx: VF,
          cy: tF,
          startAngle: SF.startAngle,
          endAngle: SF.endAngle,
          innerRadius: RF,
          outerRadius: RF
        }, JF = vc.b
      } else sF = {
        points: FI(QF, bF, rF)
      }, JF = hc.e;
      var pF = KI(KI(KI(KI({
        stroke: "#ccc",
        pointerEvents: "none"
      }, rF), sF), (0, MF.d)(zF, !1)), {}, {
        payload: oF,
        payloadIndex: GF,
        className: (0, BF.d)("recharts-tooltip-cursor", zF.className)
      });
      return (0, KF.isValidElement)(zF) ? (0, KF.cloneElement)(zF, pF) : (0, KF.createElement)(JF, pF)
    }
    var uI = IF(8139),
      iI = ["item"],
      bI = ["children", "className", "width", "height", "style", "compact", "title", "desc"];

    function oI(FF) {
      return oI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, oI(FF)
    }

    function rI() {
      return rI = Object.assign ? Object.assign.bind() : function(FF) {
        for (var cF = 1; cF < arguments.length; cF++) {
          var IF = arguments[cF];
          for (var KF in IF) Object.prototype.hasOwnProperty.call(IF, KF) && (FF[KF] = IF[KF])
        }
        return FF
      }, rI.apply(this, arguments)
    }

    function GI(FF, cF) {
      return function(FF) {
        if (Array.isArray(FF)) return FF
      }(FF) || function(FF, cF) {
        var IF = null == FF ? null : "undefined" != typeof Symbol && FF[Symbol.iterator] || FF["@@iterator"];
        if (null != IF) {
          var KF, sF, AF, uF, iF = [],
            bF = !0,
            oF = !1;
          try {
            if (AF = (IF = IF.call(FF)).next, 0 === cF) {
              if (Object(IF) !== IF) return;
              bF = !1
            } else
              for (; !(bF = (KF = AF.call(IF)).done) && (iF.push(KF.value), iF.length !== cF); bF = !0);
          } catch (FF) {
            oF = !0, sF = FF
          } finally {
            try {
              if (!bF && null != IF.return && (uF = IF.return(), Object(uF) !== uF)) return
            } finally {
              if (oF) throw sF
            }
          }
          return iF
        }
      }(FF, cF) || VI(FF, cF) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function kI(FF, cF) {
      if (null == FF) return {};
      var IF, KF, sF = function(FF, cF) {
        if (null == FF) return {};
        var IF = {};
        for (var KF in FF)
          if (Object.prototype.hasOwnProperty.call(FF, KF)) {
            if (cF.indexOf(KF) >= 0) continue;
            IF[KF] = FF[KF]
          } return IF
      }(FF, cF);
      if (Object.getOwnPropertySymbols) {
        var AF = Object.getOwnPropertySymbols(FF);
        for (KF = 0; KF < AF.length; KF++) IF = AF[KF], cF.indexOf(IF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, IF) && (sF[IF] = FF[IF])
      }
      return sF
    }

    function QI(FF, cF) {
      for (var IF = 0; IF < cF.length; IF++) {
        var KF = cF[IF];
        KF.enumerable = KF.enumerable || !1, KF.configurable = !0, "value" in KF && (KF.writable = !0), Object.defineProperty(FF, MI(KF.key), KF)
      }
    }

    function YI(FF, cF, IF) {
      return cF = BI(cF),
        function(FF, cF) {
          if (cF && ("object" === oI(cF) || "function" === typeof cF)) return cF;
          if (void 0 !== cF) throw new TypeError("Derived constructors may only return object or undefined");
          return function(FF) {
            if (void 0 === FF) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return FF
          }(FF)
        }(FF, zI() ? Reflect.construct(cF, IF || [], BI(FF).constructor) : cF.apply(FF, IF))
    }

    function zI() {
      try {
        var FF = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (FF) {}
      return (zI = function() {
        return !!FF
      })()
    }

    function BI(FF) {
      return BI = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(FF) {
        return FF.__proto__ || Object.getPrototypeOf(FF)
      }, BI(FF)
    }

    function JI(FF, cF) {
      return JI = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(FF, cF) {
        return FF.__proto__ = cF, FF
      }, JI(FF, cF)
    }

    function SI(FF) {
      return function(FF) {
        if (Array.isArray(FF)) return tI(FF)
      }(FF) || function(FF) {
        if ("undefined" !== typeof Symbol && null != FF[Symbol.iterator] || null != FF["@@iterator"]) return Array.from(FF)
      }(FF) || VI(FF) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function VI(FF, cF) {
      if (FF) {
        if ("string" === typeof FF) return tI(FF, cF);
        var IF = Object.prototype.toString.call(FF).slice(8, -1);
        return "Object" === IF && FF.constructor && (IF = FF.constructor.name), "Map" === IF || "Set" === IF ? Array.from(FF) : "Arguments" === IF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(IF) ? tI(FF, cF) : void 0
      }
    }

    function tI(FF, cF) {
      (null == cF || cF > FF.length) && (cF = FF.length);
      for (var IF = 0, KF = new Array(cF); IF < cF; IF++) KF[IF] = FF[IF];
      return KF
    }

    function RI(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function pI(FF) {
      for (var cF = 1; cF < arguments.length; cF++) {
        var IF = null != arguments[cF] ? arguments[cF] : {};
        cF % 2 ? RI(Object(IF), !0).forEach((function(cF) {
          fI(FF, cF, IF[cF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : RI(Object(IF)).forEach((function(cF) {
          Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
        }))
      }
      return FF
    }

    function fI(FF, cF, IF) {
      return (cF = MI(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }

    function MI(FF) {
      var cF = function(FF, cF) {
        if ("object" != oI(FF) || !FF) return FF;
        var IF = FF[Symbol.toPrimitive];
        if (void 0 !== IF) {
          var KF = IF.call(FF, cF || "default");
          if ("object" != oI(KF)) return KF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === cF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == oI(cF) ? cF : cF + ""
    }
    var eI = {
        xAxis: ["bottom", "top"],
        yAxis: ["left", "right"]
      },
      DI = {
        width: "100%",
        height: "100%"
      },
      LI = {
        x: 0,
        y: 0
      };

    function CI(FF) {
      return FF
    }
    var xI = function(FF, cF) {
      var IF = cF.graphicalItems,
        KF = cF.dataStartIndex,
        sF = cF.dataEndIndex,
        AF = (null !== IF && void 0 !== IF ? IF : []).reduce((function(FF, cF) {
          var IF = cF.props.data;
          return IF && IF.length ? [].concat(SI(FF), SI(IF)) : FF
        }), []);
      return AF.length > 0 ? AF : FF && FF.length && (0, CF.x)(KF) && (0, CF.x)(sF) ? FF.slice(KF, sF + 1) : []
    };

    function aI(FF) {
      return "number" === FF ? [0, "auto"] : void 0
    }
    var qI = function(FF, cF, IF, KF) {
        var sF = FF.graphicalItems,
          AF = FF.tooltipAxis,
          uF = xI(cF, FF);
        return IF < 0 || !sF || !sF.length || IF >= uF.length ? null : sF.reduce((function(sF, iF) {
          var bF, oF, rF = null !== (bF = iF.props.data) && void 0 !== bF ? bF : cF;
          if (rF && FF.dataStartIndex + FF.dataEndIndex !== 0 && FF.dataEndIndex - FF.dataStartIndex >= IF && (rF = rF.slice(FF.dataStartIndex, FF.dataEndIndex + 1)), AF.dataKey && !AF.allowDuplicatedCategory) {
            var GF = void 0 === rF ? uF : rF;
            oF = (0, CF.f)(GF, AF.dataKey, KF)
          } else oF = rF && rF[IF] || uF[IF];
          return oF ? [].concat(SI(sF), [(0, LF.V)(iF, oF)]) : sF
        }), [])
      },
      PI = function(FF, cF, IF, KF) {
        var sF = KF || {
            x: FF.chartX,
            y: FF.chartY
          },
          AF = function(FF, cF) {
            return "horizontal" === cF ? FF.x : "vertical" === cF ? FF.y : "centric" === cF ? FF.angle : FF.radius
          }(sF, IF),
          uF = FF.orderedTooltipTicks,
          iF = FF.tooltipAxis,
          bF = FF.tooltipTicks,
          oF = (0, LF.d)(AF, uF, bF, iF);
        if (oF >= 0 && bF) {
          var rF = bF[oF] && bF[oF].value,
            GF = qI(FF, cF, oF, rF),
            kF = function(FF, cF, IF, KF) {
              var sF = cF.find((function(FF) {
                return FF && FF.index === IF
              }));
              if (sF) {
                if ("horizontal" === FF) return {
                  x: sF.coordinate,
                  y: KF.y
                };
                if ("vertical" === FF) return {
                  x: KF.x,
                  y: sF.coordinate
                };
                if ("centric" === FF) {
                  var AF = sF.coordinate,
                    uF = KF.radius;
                  return pI(pI(pI({}, KF), (0, xc.g)(KF.cx, KF.cy, uF, AF)), {}, {
                    angle: AF,
                    radius: uF
                  })
                }
                var iF = sF.coordinate,
                  bF = KF.angle;
                return pI(pI(pI({}, KF), (0, xc.g)(KF.cx, KF.cy, iF, bF)), {}, {
                  angle: bF,
                  radius: iF
                })
              }
              return LI
            }(IF, uF, oF, sF);
          return {
            activeTooltipIndex: oF,
            activeLabel: rF,
            activePayload: GF,
            activeCoordinate: kF
          }
        }
        return null
      },
      TI = function(FF, cF) {
        var IF = cF.axes,
          KF = cF.graphicalItems,
          sF = cF.axisType,
          uF = cF.axisIdKey,
          iF = cF.stackGroups,
          bF = cF.dataStartIndex,
          rF = cF.dataEndIndex,
          GF = FF.layout,
          kF = FF.children,
          QF = FF.stackOffset,
          YF = (0, LF.$)(GF, sF);
        return IF.reduce((function(cF, IF) {
          var zF, BF = void 0 !== IF.type.defaultProps ? pI(pI({}, IF.type.defaultProps), IF.props) : IF.props,
            JF = BF.type,
            SF = BF.dataKey,
            VF = BF.allowDataOverflow,
            tF = BF.allowDuplicatedCategory,
            RF = BF.scale,
            pF = BF.ticks,
            fF = BF.includeHidden,
            MF = BF[uF];
          if (cF[MF]) return cF;
          var eF, DF, xF, aF = xI(FF.data, {
              graphicalItems: KF.filter((function(FF) {
                var cF;
                return (uF in FF.props ? FF.props[uF] : null === (cF = FF.type.defaultProps) || void 0 === cF ? void 0 : cF[uF]) === MF
              })),
              dataStartIndex: bF,
              dataEndIndex: rF
            }),
            qF = aF.length;
          (function(FF, cF, IF) {
            if ("number" === IF && !0 === cF && Array.isArray(FF)) {
              var KF = null === FF || void 0 === FF ? void 0 : FF[0],
                sF = null === FF || void 0 === FF ? void 0 : FF[1];
              if (KF && sF && (0, CF.x)(KF) && (0, CF.x)(sF)) return !0
            }
            return !1
          })(BF.domain, VF, JF) && (eF = (0, LF.jb)(BF.domain, null, VF), !YF || "number" !== JF && "auto" === RF || (xF = (0, LF.B)(aF, SF, "category")));
          var PF = aI(JF);
          if (!eF || 0 === eF.length) {
            var TF, dF = null !== (TF = BF.domain) && void 0 !== TF ? TF : PF;
            if (SF) {
              if (eF = (0, LF.B)(aF, SF, JF), "category" === JF && YF) {
                var XF = (0, CF.n)(eF);
                tF && XF ? (DF = eF, eF = oF()(0, qF)) : tF || (eF = (0, LF.ab)(dF, eF, IF).reduce((function(FF, cF) {
                  return FF.indexOf(cF) >= 0 ? FF : [].concat(SI(FF), [cF])
                }), []))
              } else if ("category" === JF) eF = tF ? eF.filter((function(FF) {
                return "" !== FF && !AF()(FF)
              })) : (0, LF.ab)(dF, eF, IF).reduce((function(FF, cF) {
                return FF.indexOf(cF) >= 0 || "" === cF || AF()(cF) ? FF : [].concat(SI(FF), [cF])
              }), []);
              else if ("number" === JF) {
                var yF = (0, LF.cb)(aF, KF.filter((function(FF) {
                  var cF, IF, KF = uF in FF.props ? FF.props[uF] : null === (cF = FF.type.defaultProps) || void 0 === cF ? void 0 : cF[uF],
                    sF = "hide" in FF.props ? FF.props.hide : null === (IF = FF.type.defaultProps) || void 0 === IF ? void 0 : IF.hide;
                  return KF === MF && (fF || !sF)
                })), SF, sF, GF);
                yF && (eF = yF)
              }!YF || "number" !== JF && "auto" === RF || (xF = (0, LF.B)(aF, SF, "category"))
            } else eF = YF ? oF()(0, qF) : iF && iF[MF] && iF[MF].hasStack && "number" === JF ? "expand" === QF ? [0, 1] : (0, LF.H)(iF[MF].stackGroups, bF, rF) : (0, LF.D)(aF, KF.filter((function(FF) {
              var cF = uF in FF.props ? FF.props[uF] : FF.type.defaultProps[uF],
                IF = "hide" in FF.props ? FF.props.hide : FF.type.defaultProps.hide;
              return cF === MF && (fF || !IF)
            })), JF, GF, !0);
            if ("number" === JF) eF = Cc(kF, eF, MF, sF, pF), dF && (eF = (0, LF.jb)(dF, eF, VF));
            else if ("category" === JF && dF) {
              var lF = dF;
              eF.every((function(FF) {
                return lF.indexOf(FF) >= 0
              })) && (eF = lF)
            }
          }
          return pI(pI({}, cF), {}, fI({}, MF, pI(pI({}, BF), {}, {
            axisType: sF,
            domain: eF,
            categoricalDomain: xF,
            duplicateDomain: DF,
            originalDomain: null !== (zF = BF.domain) && void 0 !== zF ? zF : PF,
            isCategorical: YF,
            layout: GF
          })))
        }), {})
      },
      dI = function(FF, cF) {
        var IF = cF.axisType,
          KF = void 0 === IF ? "xAxis" : IF,
          sF = cF.AxisComp,
          AF = cF.graphicalItems,
          uF = cF.stackGroups,
          iF = cF.dataStartIndex,
          bF = cF.dataEndIndex,
          rF = FF.children,
          kF = "".concat(KF, "Id"),
          QF = (0, MF.f)(rF, sF),
          YF = {};
        return QF && QF.length ? YF = TI(FF, {
          axes: QF,
          graphicalItems: AF,
          axisType: KF,
          axisIdKey: kF,
          stackGroups: uF,
          dataStartIndex: iF,
          dataEndIndex: bF
        }) : AF && AF.length && (YF = function(FF, cF) {
          var IF = cF.graphicalItems,
            KF = cF.Axis,
            sF = cF.axisType,
            AF = cF.axisIdKey,
            uF = cF.stackGroups,
            iF = cF.dataStartIndex,
            bF = cF.dataEndIndex,
            rF = FF.layout,
            kF = FF.children,
            QF = xI(FF.data, {
              graphicalItems: IF,
              dataStartIndex: iF,
              dataEndIndex: bF
            }),
            YF = QF.length,
            zF = (0, LF.$)(rF, sF),
            BF = -1;
          return IF.reduce((function(FF, cF) {
            var JF, SF = (void 0 !== cF.type.defaultProps ? pI(pI({}, cF.type.defaultProps), cF.props) : cF.props)[AF],
              VF = aI("number");
            return FF[SF] ? FF : (BF++, zF ? JF = oF()(0, YF) : uF && uF[SF] && uF[SF].hasStack ? (JF = (0, LF.H)(uF[SF].stackGroups, iF, bF), JF = Cc(kF, JF, SF, sF)) : (JF = (0, LF.jb)(VF, (0, LF.D)(QF, IF.filter((function(FF) {
              var cF, IF, KF = AF in FF.props ? FF.props[AF] : null === (cF = FF.type.defaultProps) || void 0 === cF ? void 0 : cF[AF],
                sF = "hide" in FF.props ? FF.props.hide : null === (IF = FF.type.defaultProps) || void 0 === IF ? void 0 : IF.hide;
              return KF === SF && !sF
            })), "number", rF), KF.defaultProps.allowDataOverflow), JF = Cc(kF, JF, SF, sF)), pI(pI({}, FF), {}, fI({}, SF, pI(pI({
              axisType: sF
            }, KF.defaultProps), {}, {
              hide: !0,
              orientation: GF()(eI, "".concat(sF, ".").concat(BF % 2), null),
              domain: JF,
              originalDomain: VF,
              isCategorical: zF,
              layout: rF
            }))))
          }), {})
        }(FF, {
          Axis: sF,
          graphicalItems: AF,
          axisType: KF,
          axisIdKey: kF,
          stackGroups: uF,
          dataStartIndex: iF,
          dataEndIndex: bF
        })), YF
      },
      XI = function(FF) {
        var cF = FF.children,
          IF = FF.defaultShowTooltip,
          KF = (0, MF.j)(cF, NF),
          sF = 0,
          AF = 0;
        return FF.data && 0 !== FF.data.length && (AF = FF.data.length - 1), KF && KF.props && (KF.props.startIndex >= 0 && (sF = KF.props.startIndex), KF.props.endIndex >= 0 && (AF = KF.props.endIndex)), {
          chartX: 0,
          chartY: 0,
          dataStartIndex: sF,
          dataEndIndex: AF,
          activeTooltipIndex: -1,
          isTooltipActive: Boolean(IF)
        }
      },
      yI = function(FF) {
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
      lI = function(FF, cF) {
        return "xAxis" === cF ? FF[cF].width : "yAxis" === cF ? FF[cF].height : void 0
      },
      HI = function(FF) {
        var cF = FF.chartName,
          IF = FF.GraphicalChild,
          sF = FF.defaultTooltipEventType,
          uF = void 0 === sF ? "axis" : sF,
          bF = FF.validateTooltipEventTypes,
          oF = void 0 === bF ? ["axis"] : bF,
          rF = FF.axisComponents,
          kF = FF.legendContent,
          YF = FF.formatAxisMap,
          eF = FF.defaultProps,
          DF = function(FF, cF) {
            var IF = cF.graphicalItems,
              KF = cF.stackGroups,
              sF = cF.offset,
              uF = cF.updateId,
              iF = cF.dataStartIndex,
              bF = cF.dataEndIndex,
              oF = FF.barSize,
              GF = FF.layout,
              kF = FF.barGap,
              QF = FF.barCategoryGap,
              YF = FF.maxBarSize,
              zF = yI(GF),
              BF = zF.numericAxisName,
              SF = zF.cateAxisName,
              VF = function(FF) {
                return !(!FF || !FF.length) && FF.some((function(FF) {
                  var cF = (0, MF.k)(FF && FF.type);
                  return cF && cF.indexOf("Bar") >= 0
                }))
              }(IF),
              tF = [];
            return IF.forEach((function(IF, zF) {
              var RF = xI(FF.data, {
                  graphicalItems: [IF],
                  dataStartIndex: iF,
                  dataEndIndex: bF
                }),
                pF = void 0 !== IF.type.defaultProps ? pI(pI({}, IF.type.defaultProps), IF.props) : IF.props,
                fF = pF.dataKey,
                eF = pF.maxBarSize,
                DF = pF["".concat(BF, "Id")],
                CF = pF["".concat(SF, "Id")],
                xF = rF.reduce((function(FF, IF) {
                  var KF = cF["".concat(IF.axisType, "Map")],
                    sF = pF["".concat(IF.axisType, "Id")];
                  KF && KF[sF] || "zAxis" === IF.axisType || (0, JF.d)(!1);
                  var AF = KF[sF];
                  return pI(pI({}, FF), {}, fI(fI({}, IF.axisType, AF), "".concat(IF.axisType, "Ticks"), (0, LF.Q)(AF)))
                }), {}),
                aF = xF[SF],
                qF = xF["".concat(SF, "Ticks")],
                PF = KF && KF[DF] && KF[DF].hasStack && (0, LF.P)(IF, KF[DF].stackGroups),
                TF = (0, MF.k)(IF.type).indexOf("Bar") >= 0,
                dF = (0, LF.k)(aF, qF),
                XF = [],
                yF = VF && (0, LF.o)({
                  barSize: oF,
                  stackGroups: KF,
                  totalSize: lI(xF, SF)
                });
              if (TF) {
                var lF, HF, OF = AF()(eF) ? YF : eF,
                  UF = null !== (lF = null !== (HF = (0, LF.k)(aF, qF, !0)) && void 0 !== HF ? HF : OF) && void 0 !== lF ? lF : 0;
                XF = (0, LF.l)({
                  barGap: kF,
                  barCategoryGap: QF,
                  bandSize: UF !== dF ? UF : dF,
                  sizeList: yF[CF],
                  maxBarSize: OF
                }), UF !== dF && (XF = XF.map((function(FF) {
                  return pI(pI({}, FF), {}, {
                    position: pI(pI({}, FF.position), {}, {
                      offset: FF.position.offset - UF / 2
                    })
                  })
                })))
              }
              var hF = IF && IF.type && IF.type.getComposedData;
              hF && tF.push({
                props: pI(pI({}, hF(pI(pI({}, xF), {}, {
                  displayedData: RF,
                  props: FF,
                  dataKey: fF,
                  item: IF,
                  bandSize: dF,
                  barPosition: XF,
                  offset: sF,
                  stackedData: PF,
                  layout: GF,
                  dataStartIndex: iF,
                  dataEndIndex: bF
                }))), {}, fI(fI(fI({
                  key: IF.key || "item-".concat(zF)
                }, BF, xF[BF]), SF, xF[SF]), "animationId", uF)),
                childIndex: (0, MF.w)(IF, FF.children),
                item: IF
              })
            })), tF
          },
          xF = function(FF, KF) {
            var sF = FF.props,
              AF = FF.dataStartIndex,
              uF = FF.dataEndIndex,
              iF = FF.updateId;
            if (!(0, MF.D)({
                props: sF
              })) return null;
            var bF = sF.children,
              oF = sF.layout,
              kF = sF.stackOffset,
              zF = sF.data,
              BF = sF.reverseStackOrder,
              JF = yI(oF),
              SF = JF.numericAxisName,
              VF = JF.cateAxisName,
              tF = (0, MF.f)(bF, IF),
              pF = (0, LF.L)(zF, tF, "".concat(SF, "Id"), "".concat(VF, "Id"), kF, BF),
              fF = rF.reduce((function(FF, cF) {
                var IF = "".concat(cF.axisType, "Map");
                return pI(pI({}, FF), {}, fI({}, IF, dI(sF, pI(pI({}, cF), {}, {
                  graphicalItems: tF,
                  stackGroups: cF.axisType === SF && pF,
                  dataStartIndex: AF,
                  dataEndIndex: uF
                }))))
              }), {}),
              eF = function(FF, cF) {
                var IF = FF.props,
                  KF = FF.graphicalItems,
                  sF = FF.xAxisMap,
                  AF = void 0 === sF ? {} : sF,
                  uF = FF.yAxisMap,
                  iF = void 0 === uF ? {} : uF,
                  bF = IF.width,
                  oF = IF.height,
                  rF = IF.children,
                  kF = IF.margin || {},
                  QF = (0, MF.j)(rF, NF),
                  YF = (0, MF.j)(rF, RF.d),
                  zF = Object.keys(iF).reduce((function(FF, cF) {
                    var IF = iF[cF],
                      KF = IF.orientation;
                    return IF.mirror || IF.hide ? FF : pI(pI({}, FF), {}, fI({}, KF, FF[KF] + IF.width))
                  }), {
                    left: kF.left || 0,
                    right: kF.right || 0
                  }),
                  BF = Object.keys(AF).reduce((function(FF, cF) {
                    var IF = AF[cF],
                      KF = IF.orientation;
                    return IF.mirror || IF.hide ? FF : pI(pI({}, FF), {}, fI({}, KF, GF()(FF, "".concat(KF)) + IF.height))
                  }), {
                    top: kF.top || 0,
                    bottom: kF.bottom || 0
                  }),
                  JF = pI(pI({}, BF), zF),
                  SF = JF.bottom;
                QF && (JF.bottom += QF.props.height || NF.defaultProps.height), YF && cF && (JF = (0, LF.c)(JF, KF, IF, cF));
                var VF = bF - JF.left - JF.right,
                  tF = oF - JF.top - JF.bottom;
                return pI(pI({
                  brushBottom: SF
                }, JF), {}, {
                  width: Math.max(VF, 0),
                  height: Math.max(tF, 0)
                })
              }(pI(pI({}, fF), {}, {
                props: sF,
                graphicalItems: tF
              }), null === KF || void 0 === KF ? void 0 : KF.legendBBox);
            Object.keys(fF).forEach((function(FF) {
              fF[FF] = YF(sF, fF[FF], eF, FF.replace("Map", ""), cF)
            }));
            var xF = function(FF) {
                var cF = (0, CF.i)(FF),
                  IF = (0, LF.Q)(cF, !1, !0);
                return {
                  tooltipTicks: IF,
                  orderedTooltipTicks: QF()(IF, (function(FF) {
                    return FF.coordinate
                  })),
                  tooltipAxis: cF,
                  tooltipAxisBandSize: (0, LF.k)(cF, IF)
                }
              }(fF["".concat(VF, "Map")]),
              aF = DF(sF, pI(pI({}, fF), {}, {
                dataStartIndex: AF,
                dataEndIndex: uF,
                updateId: iF,
                graphicalItems: tF,
                stackGroups: pF,
                offset: eF
              }));
            return pI(pI({
              formattedGraphicalItems: aF,
              graphicalItems: tF,
              offset: eF,
              stackGroups: pF
            }, xF), fF)
          },
          aF = function(FF) {
            function IF(FF) {
              var sF, uF, bF;
              return function(FF, cF) {
                if (!(FF instanceof cF)) throw new TypeError("Cannot call a class as a function")
              }(this, IF), fI(bF = YI(this, IF, [FF]), "eventEmitterSymbol", Symbol("rechartsEventEmitter")), fI(bF, "accessibilityManager", new Oc), fI(bF, "handleLegendBBoxUpdate", (function(FF) {
                if (FF) {
                  var cF = bF.state,
                    IF = cF.dataStartIndex,
                    KF = cF.dataEndIndex,
                    sF = cF.updateId;
                  bF.setState(pI({
                    legendBBox: FF
                  }, xF({
                    props: bF.props,
                    dataStartIndex: IF,
                    dataEndIndex: KF,
                    updateId: sF
                  }, pI(pI({}, bF.state), {}, {
                    legendBBox: FF
                  }))))
                }
              })), fI(bF, "handleReceiveSyncEvent", (function(FF, cF, IF) {
                if (bF.props.syncId === FF) {
                  if (IF === bF.eventEmitterSymbol && "function" !== typeof bF.props.syncMethod) return;
                  bF.applySyncEvent(cF)
                }
              })), fI(bF, "handleBrushChange", (function(FF) {
                var cF = FF.startIndex,
                  IF = FF.endIndex;
                if (cF !== bF.state.dataStartIndex || IF !== bF.state.dataEndIndex) {
                  var KF = bF.state.updateId;
                  bF.setState((function() {
                    return pI({
                      dataStartIndex: cF,
                      dataEndIndex: IF
                    }, xF({
                      props: bF.props,
                      dataStartIndex: cF,
                      dataEndIndex: IF,
                      updateId: KF
                    }, bF.state))
                  })), bF.triggerSyncEvent({
                    dataStartIndex: cF,
                    dataEndIndex: IF
                  })
                }
              })), fI(bF, "handleMouseEnter", (function(FF) {
                var cF = bF.getMouseInfo(FF);
                if (cF) {
                  var IF = pI(pI({}, cF), {}, {
                    isTooltipActive: !0
                  });
                  bF.setState(IF), bF.triggerSyncEvent(IF);
                  var KF = bF.props.onMouseEnter;
                  iF()(KF) && KF(IF, FF)
                }
              })), fI(bF, "triggeredAfterMouseMove", (function(FF) {
                var cF = bF.getMouseInfo(FF),
                  IF = cF ? pI(pI({}, cF), {}, {
                    isTooltipActive: !0
                  }) : {
                    isTooltipActive: !1
                  };
                bF.setState(IF), bF.triggerSyncEvent(IF);
                var KF = bF.props.onMouseMove;
                iF()(KF) && KF(IF, FF)
              })), fI(bF, "handleItemMouseEnter", (function(FF) {
                bF.setState((function() {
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
              })), fI(bF, "handleItemMouseLeave", (function() {
                bF.setState((function() {
                  return {
                    isTooltipActive: !1
                  }
                }))
              })), fI(bF, "handleMouseMove", (function(FF) {
                FF.persist(), bF.throttleTriggeredAfterMouseMove(FF)
              })), fI(bF, "handleMouseLeave", (function(FF) {
                bF.throttleTriggeredAfterMouseMove.cancel();
                var cF = {
                  isTooltipActive: !1
                };
                bF.setState(cF), bF.triggerSyncEvent(cF);
                var IF = bF.props.onMouseLeave;
                iF()(IF) && IF(cF, FF)
              })), fI(bF, "handleOuterEvent", (function(FF) {
                var cF, IF = (0, MF.o)(FF),
                  KF = GF()(bF.props, "".concat(IF));
                IF && iF()(KF) && KF(null !== (cF = /.*touch.*/i.test(IF) ? bF.getMouseInfo(FF.changedTouches[0]) : bF.getMouseInfo(FF)) && void 0 !== cF ? cF : {}, FF)
              })), fI(bF, "handleClick", (function(FF) {
                var cF = bF.getMouseInfo(FF);
                if (cF) {
                  var IF = pI(pI({}, cF), {}, {
                    isTooltipActive: !0
                  });
                  bF.setState(IF), bF.triggerSyncEvent(IF);
                  var KF = bF.props.onClick;
                  iF()(KF) && KF(IF, FF)
                }
              })), fI(bF, "handleMouseDown", (function(FF) {
                var cF = bF.props.onMouseDown;
                iF()(cF) && cF(bF.getMouseInfo(FF), FF)
              })), fI(bF, "handleMouseUp", (function(FF) {
                var cF = bF.props.onMouseUp;
                iF()(cF) && cF(bF.getMouseInfo(FF), FF)
              })), fI(bF, "handleTouchMove", (function(FF) {
                null != FF.changedTouches && FF.changedTouches.length > 0 && bF.throttleTriggeredAfterMouseMove(FF.changedTouches[0])
              })), fI(bF, "handleTouchStart", (function(FF) {
                null != FF.changedTouches && FF.changedTouches.length > 0 && bF.handleMouseDown(FF.changedTouches[0])
              })), fI(bF, "handleTouchEnd", (function(FF) {
                null != FF.changedTouches && FF.changedTouches.length > 0 && bF.handleMouseUp(FF.changedTouches[0])
              })), fI(bF, "handleDoubleClick", (function(FF) {
                var cF = bF.props.onDoubleClick;
                iF()(cF) && cF(bF.getMouseInfo(FF), FF)
              })), fI(bF, "handleContextMenu", (function(FF) {
                var cF = bF.props.onContextMenu;
                iF()(cF) && cF(bF.getMouseInfo(FF), FF)
              })), fI(bF, "triggerSyncEvent", (function(FF) {
                void 0 !== bF.props.syncId && Pc.emit(Tc, bF.props.syncId, FF, bF.eventEmitterSymbol)
              })), fI(bF, "applySyncEvent", (function(FF) {
                var cF = bF.props,
                  IF = cF.layout,
                  KF = cF.syncMethod,
                  sF = bF.state.updateId,
                  AF = FF.dataStartIndex,
                  uF = FF.dataEndIndex;
                if (void 0 !== FF.dataStartIndex || void 0 !== FF.dataEndIndex) bF.setState(pI({
                  dataStartIndex: AF,
                  dataEndIndex: uF
                }, xF({
                  props: bF.props,
                  dataStartIndex: AF,
                  dataEndIndex: uF,
                  updateId: sF
                }, bF.state)));
                else if (void 0 !== FF.activeTooltipIndex) {
                  var iF = FF.chartX,
                    oF = FF.chartY,
                    rF = FF.activeTooltipIndex,
                    GF = bF.state,
                    kF = GF.offset,
                    QF = GF.tooltipTicks;
                  if (!kF) return;
                  if ("function" === typeof KF) rF = KF(QF, FF);
                  else if ("value" === KF) {
                    rF = -1;
                    for (var YF = 0; YF < QF.length; YF++)
                      if (QF[YF].value === FF.activeLabel) {
                        rF = YF;
                        break
                      }
                  }
                  var zF = pI(pI({}, kF), {}, {
                      x: kF.left,
                      y: kF.top
                    }),
                    BF = Math.min(iF, zF.x + zF.width),
                    JF = Math.min(oF, zF.y + zF.height),
                    SF = QF[rF] && QF[rF].value,
                    VF = qI(bF.state, bF.props.data, rF),
                    tF = QF[rF] ? {
                      x: "horizontal" === IF ? QF[rF].coordinate : BF,
                      y: "horizontal" === IF ? JF : QF[rF].coordinate
                    } : LI;
                  bF.setState(pI(pI({}, FF), {}, {
                    activeLabel: SF,
                    activeCoordinate: tF,
                    activePayload: VF,
                    activeTooltipIndex: rF
                  }))
                } else bF.setState(FF)
              })), fI(bF, "renderCursor", (function(FF) {
                var IF, sF = bF.state,
                  AF = sF.isTooltipActive,
                  uF = sF.activeCoordinate,
                  iF = sF.activePayload,
                  oF = sF.offset,
                  rF = sF.activeTooltipIndex,
                  GF = sF.tooltipAxisBandSize,
                  kF = bF.getTooltipEventType(),
                  QF = null !== (IF = FF.props.active) && void 0 !== IF ? IF : AF,
                  YF = bF.props.layout,
                  zF = FF.key || "_recharts-cursor";
                return KF.createElement(AI, {
                  key: zF,
                  activeCoordinate: uF,
                  activePayload: iF,
                  activeTooltipIndex: rF,
                  chartName: cF,
                  element: FF,
                  isActive: QF,
                  layout: YF,
                  offset: oF,
                  tooltipAxisBandSize: GF,
                  tooltipEventType: kF
                })
              })), fI(bF, "renderPolarAxis", (function(FF, cF, IF) {
                var sF = GF()(FF, "type.axisType"),
                  AF = GF()(bF.state, "".concat(sF, "Map")),
                  uF = FF.type.defaultProps,
                  iF = void 0 !== uF ? pI(pI({}, uF), FF.props) : FF.props,
                  oF = AF && AF[iF["".concat(sF, "Id")]];
                return (0, KF.cloneElement)(FF, pI(pI({}, oF), {}, {
                  className: (0, BF.d)(sF, oF.className),
                  key: FF.key || "".concat(cF, "-").concat(IF),
                  ticks: (0, LF.Q)(oF, !0)
                }))
              })), fI(bF, "renderPolarGrid", (function(FF) {
                var cF = FF.props,
                  IF = cF.radialLines,
                  sF = cF.polarAngles,
                  AF = cF.polarRadius,
                  uF = bF.state,
                  iF = uF.radiusAxisMap,
                  oF = uF.angleAxisMap,
                  rF = (0, CF.i)(iF),
                  GF = (0, CF.i)(oF),
                  kF = GF.cx,
                  QF = GF.cy,
                  YF = GF.innerRadius,
                  zF = GF.outerRadius;
                return (0, KF.cloneElement)(FF, {
                  polarAngles: Array.isArray(sF) ? sF : (0, LF.Q)(GF, !0).map((function(FF) {
                    return FF.coordinate
                  })),
                  polarRadius: Array.isArray(AF) ? AF : (0, LF.Q)(rF, !0).map((function(FF) {
                    return FF.coordinate
                  })),
                  cx: kF,
                  cy: QF,
                  innerRadius: YF,
                  outerRadius: zF,
                  key: FF.key || "polar-grid",
                  radialLines: IF
                })
              })), fI(bF, "renderLegend", (function() {
                var FF = bF.state.formattedGraphicalItems,
                  cF = bF.props,
                  IF = cF.children,
                  sF = cF.width,
                  AF = cF.height,
                  uF = bF.props.margin || {},
                  iF = sF - (uF.left || 0) - (uF.right || 0),
                  oF = (0, EF.e)({
                    children: IF,
                    formattedGraphicalItems: FF,
                    legendWidth: iF,
                    legendContent: kF
                  });
                if (!oF) return null;
                var rF = oF.item,
                  GF = kI(oF, iI);
                return (0, KF.cloneElement)(rF, pI(pI({}, GF), {}, {
                  chartWidth: sF,
                  chartHeight: AF,
                  margin: uF,
                  onBBoxUpdate: bF.handleLegendBBoxUpdate
                }))
              })), fI(bF, "renderTooltip", (function() {
                var FF, cF = bF.props,
                  IF = cF.children,
                  sF = cF.accessibilityLayer,
                  AF = (0, MF.j)(IF, tF.c);
                if (!AF) return null;
                var uF = bF.state,
                  iF = uF.isTooltipActive,
                  oF = uF.activeCoordinate,
                  rF = uF.activePayload,
                  GF = uF.activeLabel,
                  kF = uF.offset,
                  QF = null !== (FF = AF.props.active) && void 0 !== FF ? FF : iF;
                return (0, KF.cloneElement)(AF, {
                  viewBox: pI(pI({}, kF), {}, {
                    x: kF.left,
                    y: kF.top
                  }),
                  active: QF,
                  label: GF,
                  payload: QF ? rF : [],
                  coordinate: oF,
                  accessibilityLayer: sF
                })
              })), fI(bF, "renderBrush", (function(FF) {
                var cF = bF.props,
                  IF = cF.margin,
                  sF = cF.data,
                  AF = bF.state,
                  uF = AF.offset,
                  iF = AF.dataStartIndex,
                  oF = AF.dataEndIndex,
                  rF = AF.updateId;
                return (0, KF.cloneElement)(FF, {
                  key: FF.key || "_recharts-brush",
                  onChange: (0, LF.h)(bF.handleBrushChange, FF.props.onChange),
                  data: sF,
                  x: (0, CF.x)(FF.props.x) ? FF.props.x : uF.left,
                  y: (0, CF.x)(FF.props.y) ? FF.props.y : uF.top + uF.height + uF.brushBottom - (IF.bottom || 0),
                  width: (0, CF.x)(FF.props.width) ? FF.props.width : uF.width,
                  startIndex: iF,
                  endIndex: oF,
                  updateId: "brush-".concat(rF)
                })
              })), fI(bF, "renderReferenceElement", (function(FF, cF, IF) {
                if (!FF) return null;
                var sF = bF.clipPathId,
                  AF = bF.state,
                  uF = AF.xAxisMap,
                  iF = AF.yAxisMap,
                  oF = AF.offset,
                  rF = FF.type.defaultProps || {},
                  GF = FF.props,
                  kF = GF.xAxisId,
                  QF = void 0 === kF ? rF.xAxisId : kF,
                  YF = GF.yAxisId,
                  zF = void 0 === YF ? rF.yAxisId : YF;
                return (0, KF.cloneElement)(FF, {
                  key: FF.key || "".concat(cF, "-").concat(IF),
                  xAxis: uF[QF],
                  yAxis: iF[zF],
                  viewBox: {
                    x: oF.left,
                    y: oF.top,
                    width: oF.width,
                    height: oF.height
                  },
                  clipPathId: sF
                })
              })), fI(bF, "renderActivePoints", (function(FF) {
                var cF = FF.item,
                  KF = FF.activePoint,
                  sF = FF.basePoint,
                  AF = FF.childIndex,
                  uF = FF.isRange,
                  iF = [],
                  bF = cF.props.key,
                  oF = void 0 !== cF.item.type.defaultProps ? pI(pI({}, cF.item.type.defaultProps), cF.item.props) : cF.item.props,
                  rF = oF.activeDot,
                  GF = pI(pI({
                    index: AF,
                    dataKey: oF.dataKey,
                    cx: KF.x,
                    cy: KF.y,
                    r: 4,
                    fill: (0, LF.J)(cF.item),
                    strokeWidth: 2,
                    stroke: "#fff",
                    payload: KF.payload,
                    value: KF.value
                  }, (0, MF.d)(rF, !1)), (0, dc.l)(rF));
                return iF.push(IF.renderActiveDot(rF, GF, "".concat(bF, "-activePoint-").concat(AF))), sF ? iF.push(IF.renderActiveDot(rF, pI(pI({}, GF), {}, {
                  cx: sF.x,
                  cy: sF.y
                }), "".concat(bF, "-basePoint-").concat(AF))) : uF && iF.push(null), iF
              })), fI(bF, "renderGraphicChild", (function(FF, cF, IF) {
                var sF = bF.filterFormatItem(FF, cF, IF);
                if (!sF) return null;
                var uF = bF.getTooltipEventType(),
                  iF = bF.state,
                  oF = iF.isTooltipActive,
                  rF = iF.tooltipAxis,
                  GF = iF.activeTooltipIndex,
                  kF = iF.activeLabel,
                  QF = bF.props.children,
                  YF = (0, MF.j)(QF, tF.c),
                  zF = sF.props,
                  BF = zF.points,
                  JF = zF.isRange,
                  SF = zF.baseLine,
                  VF = void 0 !== sF.item.type.defaultProps ? pI(pI({}, sF.item.type.defaultProps), sF.item.props) : sF.item.props,
                  RF = VF.activeDot,
                  pF = VF.hide,
                  fF = VF.activeBar,
                  eF = VF.activeShape,
                  DF = Boolean(!pF && oF && YF && (RF || fF || eF)),
                  xF = {};
                "axis" !== uF && YF && "click" === YF.props.trigger ? xF = {
                  onClick: (0, LF.h)(bF.handleItemMouseEnter, FF.props.onClick)
                } : "axis" !== uF && (xF = {
                  onMouseLeave: (0, LF.h)(bF.handleItemMouseLeave, FF.props.onMouseLeave),
                  onMouseEnter: (0, LF.h)(bF.handleItemMouseEnter, FF.props.onMouseEnter)
                });
                var aF = (0, KF.cloneElement)(FF, pI(pI({}, sF.props), xF));
                if (DF) {
                  if (!(GF >= 0)) {
                    var qF, PF = (null !== (qF = bF.getItemByXY(bF.state.activeCoordinate)) && void 0 !== qF ? qF : {
                        graphicalItem: aF
                      }).graphicalItem,
                      TF = PF.item,
                      dF = void 0 === TF ? FF : TF,
                      XF = PF.childIndex,
                      yF = pI(pI(pI({}, sF.props), xF), {}, {
                        activeIndex: XF
                      });
                    return [(0, KF.cloneElement)(dF, yF), null, null]
                  }
                  var lF, HF;
                  if (rF.dataKey && !rF.allowDuplicatedCategory) {
                    var OF = "function" === typeof rF.dataKey ? function(FF) {
                      return "function" === typeof rF.dataKey ? rF.dataKey(FF.payload) : null
                    } : "payload.".concat(rF.dataKey.toString());
                    lF = (0, CF.f)(BF, OF, kF), HF = JF && SF && (0, CF.f)(SF, OF, kF)
                  } else lF = null === BF || void 0 === BF ? void 0 : BF[GF], HF = JF && SF && SF[GF];
                  if (eF || fF) {
                    var UF = void 0 !== FF.props.activeIndex ? FF.props.activeIndex : GF;
                    return [(0, KF.cloneElement)(FF, pI(pI(pI({}, sF.props), xF), {}, {
                      activeIndex: UF
                    })), null, null]
                  }
                  if (!AF()(lF)) return [aF].concat(SI(bF.renderActivePoints({
                    item: sF,
                    activePoint: lF,
                    basePoint: HF,
                    childIndex: GF,
                    isRange: JF
                  })))
                }
                return JF ? [aF, null, null] : [aF, null]
              })), fI(bF, "renderCustomized", (function(FF, cF, IF) {
                return (0, KF.cloneElement)(FF, pI(pI({
                  key: "recharts-customized-".concat(IF)
                }, bF.props), bF.state))
              })), fI(bF, "renderMap", {
                CartesianGrid: {
                  handler: CI,
                  once: !0
                },
                ReferenceArea: {
                  handler: bF.renderReferenceElement
                },
                ReferenceLine: {
                  handler: CI
                },
                ReferenceDot: {
                  handler: bF.renderReferenceElement
                },
                XAxis: {
                  handler: CI
                },
                YAxis: {
                  handler: CI
                },
                Brush: {
                  handler: bF.renderBrush,
                  once: !0
                },
                Bar: {
                  handler: bF.renderGraphicChild
                },
                Line: {
                  handler: bF.renderGraphicChild
                },
                Area: {
                  handler: bF.renderGraphicChild
                },
                Radar: {
                  handler: bF.renderGraphicChild
                },
                RadialBar: {
                  handler: bF.renderGraphicChild
                },
                Scatter: {
                  handler: bF.renderGraphicChild
                },
                Pie: {
                  handler: bF.renderGraphicChild
                },
                Funnel: {
                  handler: bF.renderGraphicChild
                },
                Tooltip: {
                  handler: bF.renderCursor,
                  once: !0
                },
                PolarGrid: {
                  handler: bF.renderPolarGrid,
                  once: !0
                },
                PolarAngleAxis: {
                  handler: bF.renderPolarAxis
                },
                PolarRadiusAxis: {
                  handler: bF.renderPolarAxis
                },
                Customized: {
                  handler: bF.renderCustomized
                }
              }), bF.clipPathId = "".concat(null !== (sF = FF.id) && void 0 !== sF ? sF : (0, CF.E)("recharts"), "-clip"), bF.throttleTriggeredAfterMouseMove = zF()(bF.triggeredAfterMouseMove, null !== (uF = FF.throttleDelay) && void 0 !== uF ? uF : 1e3 / 60), bF.state = {}, bF
            }
            return function(FF, cF) {
              if ("function" !== typeof cF && null !== cF) throw new TypeError("Super expression must either be null or a function");
              FF.prototype = Object.create(cF && cF.prototype, {
                constructor: {
                  value: FF,
                  writable: !0,
                  configurable: !0
                }
              }), Object.defineProperty(FF, "prototype", {
                writable: !1
              }), cF && JI(FF, cF)
            }(IF, FF), sF = IF, bF = [{
              key: "componentDidMount",
              value: function() {
                var FF, cF;
                this.addListener(), this.accessibilityManager.setDetails({
                  container: this.container,
                  offset: {
                    left: null !== (FF = this.props.margin.left) && void 0 !== FF ? FF : 0,
                    top: null !== (cF = this.props.margin.top) && void 0 !== cF ? cF : 0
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
                  cF = FF.children,
                  IF = FF.data,
                  KF = FF.height,
                  sF = FF.layout,
                  AF = (0, MF.j)(cF, tF.c);
                if (AF) {
                  var uF = AF.props.defaultIndex;
                  if (!("number" !== typeof uF || uF < 0 || uF > this.state.tooltipTicks.length - 1)) {
                    var iF = this.state.tooltipTicks[uF] && this.state.tooltipTicks[uF].value,
                      bF = qI(this.state, IF, uF, iF),
                      oF = this.state.tooltipTicks[uF].coordinate,
                      rF = (this.state.offset.top + KF) / 2,
                      GF = "horizontal" === sF ? {
                        x: oF,
                        y: rF
                      } : {
                        y: oF,
                        x: rF
                      },
                      kF = this.state.formattedGraphicalItems.find((function(FF) {
                        return "Scatter" === FF.item.type.name
                      }));
                    kF && (GF = pI(pI({}, GF), kF.props.points[uF].tooltipPosition), bF = kF.props.points[uF].tooltipPayload);
                    var QF = {
                      activeTooltipIndex: uF,
                      isTooltipActive: !0,
                      activeLabel: iF,
                      activePayload: bF,
                      activeCoordinate: GF
                    };
                    this.setState(QF), this.renderCursor(AF), this.accessibilityManager.setIndex(uF)
                  }
                }
              }
            }, {
              key: "getSnapshotBeforeUpdate",
              value: function(FF, cF) {
                return this.props.accessibilityLayer ? (this.state.tooltipTicks !== cF.tooltipTicks && this.accessibilityManager.setDetails({
                  coordinateList: this.state.tooltipTicks
                }), this.props.layout !== FF.layout && this.accessibilityManager.setDetails({
                  layout: this.props.layout
                }), this.props.margin !== FF.margin && this.accessibilityManager.setDetails({
                  offset: {
                    left: null !== (IF = this.props.margin.left) && void 0 !== IF ? IF : 0,
                    top: null !== (KF = this.props.margin.top) && void 0 !== KF ? KF : 0
                  }
                }), null) : null;
                var IF, KF
              }
            }, {
              key: "componentDidUpdate",
              value: function(FF) {
                (0, MF.t)([(0, MF.j)(FF.children, tF.c)], [(0, MF.j)(this.props.children, tF.c)]) || this.displayDefaultTooltip()
              }
            }, {
              key: "componentWillUnmount",
              value: function() {
                this.removeListener(), this.throttleTriggeredAfterMouseMove.cancel()
              }
            }, {
              key: "getTooltipEventType",
              value: function() {
                var FF = (0, MF.j)(this.props.children, tF.c);
                if (FF && "boolean" === typeof FF.props.shared) {
                  var cF = FF.props.shared ? "axis" : "item";
                  return oF.indexOf(cF) >= 0 ? cF : uF
                }
                return uF
              }
            }, {
              key: "getMouseInfo",
              value: function(FF) {
                if (!this.container) return null;
                var cF = this.container,
                  IF = cF.getBoundingClientRect(),
                  KF = (0, wF.e)(IF),
                  sF = {
                    chartX: Math.round(FF.pageX - KF.left),
                    chartY: Math.round(FF.pageY - KF.top)
                  },
                  AF = IF.width / cF.offsetWidth || 1,
                  uF = this.inRange(sF.chartX, sF.chartY, AF);
                if (!uF) return null;
                var iF = this.state,
                  bF = iF.xAxisMap,
                  oF = iF.yAxisMap,
                  rF = this.getTooltipEventType(),
                  GF = PI(this.state, this.props.data, this.props.layout, uF);
                if ("axis" !== rF && bF && oF) {
                  var kF = (0, CF.i)(bF).scale,
                    QF = (0, CF.i)(oF).scale,
                    YF = kF && kF.invert ? kF.invert(sF.chartX) : null,
                    zF = QF && QF.invert ? QF.invert(sF.chartY) : null;
                  return pI(pI({}, sF), {}, {
                    xValue: YF,
                    yValue: zF
                  }, GF)
                }
                return GF ? pI(pI({}, sF), GF) : null
              }
            }, {
              key: "inRange",
              value: function(FF, cF) {
                var IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
                  KF = this.props.layout,
                  sF = FF / IF,
                  AF = cF / IF;
                if ("horizontal" === KF || "vertical" === KF) {
                  var uF = this.state.offset;
                  return sF >= uF.left && sF <= uF.left + uF.width && AF >= uF.top && AF <= uF.top + uF.height ? {
                    x: sF,
                    y: AF
                  } : null
                }
                var iF = this.state,
                  bF = iF.angleAxisMap,
                  oF = iF.radiusAxisMap;
                if (bF && oF) {
                  var rF = (0, CF.i)(bF);
                  return (0, xc.d)({
                    x: sF,
                    y: AF
                  }, rF)
                }
                return null
              }
            }, {
              key: "parseEventsOfWrapper",
              value: function() {
                var FF = this.props.children,
                  cF = this.getTooltipEventType(),
                  IF = (0, MF.j)(FF, tF.c),
                  KF = {};
                return IF && "axis" === cF && (KF = "click" === IF.props.trigger ? {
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
                }), pI(pI({}, (0, dc.l)(this.props, this.handleOuterEvent)), KF)
              }
            }, {
              key: "addListener",
              value: function() {
                Pc.on(Tc, this.handleReceiveSyncEvent)
              }
            }, {
              key: "removeListener",
              value: function() {
                Pc.removeListener(Tc, this.handleReceiveSyncEvent)
              }
            }, {
              key: "filterFormatItem",
              value: function(FF, cF, IF) {
                for (var KF = this.state.formattedGraphicalItems, sF = 0, AF = KF.length; sF < AF; sF++) {
                  var uF = KF[sF];
                  if (uF.item === FF || uF.props.key === FF.key || cF === (0, MF.k)(uF.item.type) && IF === uF.childIndex) return uF
                }
                return null
              }
            }, {
              key: "renderClipPath",
              value: function() {
                var FF = this.clipPathId,
                  cF = this.state.offset,
                  IF = cF.left,
                  sF = cF.top,
                  AF = cF.height,
                  uF = cF.width;
                return KF.createElement("defs", null, KF.createElement("clipPath", {
                  id: FF
                }, KF.createElement("rect", {
                  x: IF,
                  y: sF,
                  height: AF,
                  width: uF
                })))
              }
            }, {
              key: "getXScales",
              value: function() {
                var FF = this.state.xAxisMap;
                return FF ? Object.entries(FF).reduce((function(FF, cF) {
                  var IF = GI(cF, 2),
                    KF = IF[0],
                    sF = IF[1];
                  return pI(pI({}, FF), {}, fI({}, KF, sF.scale))
                }), {}) : null
              }
            }, {
              key: "getYScales",
              value: function() {
                var FF = this.state.yAxisMap;
                return FF ? Object.entries(FF).reduce((function(FF, cF) {
                  var IF = GI(cF, 2),
                    KF = IF[0],
                    sF = IF[1];
                  return pI(pI({}, FF), {}, fI({}, KF, sF.scale))
                }), {}) : null
              }
            }, {
              key: "getXScaleByAxisId",
              value: function(FF) {
                var cF;
                return null === (cF = this.state.xAxisMap) || void 0 === cF || null === (cF = cF[FF]) || void 0 === cF ? void 0 : cF.scale
              }
            }, {
              key: "getYScaleByAxisId",
              value: function(FF) {
                var cF;
                return null === (cF = this.state.yAxisMap) || void 0 === cF || null === (cF = cF[FF]) || void 0 === cF ? void 0 : cF.scale
              }
            }, {
              key: "getItemByXY",
              value: function(FF) {
                var cF = this.state,
                  IF = cF.formattedGraphicalItems,
                  KF = cF.activeItem;
                if (IF && IF.length)
                  for (var sF = 0, AF = IF.length; sF < AF; sF++) {
                    var uF = IF[sF],
                      iF = uF.props,
                      bF = uF.item,
                      oF = void 0 !== bF.type.defaultProps ? pI(pI({}, bF.type.defaultProps), bF.props) : bF.props,
                      rF = (0, MF.k)(bF.type);
                    if ("Bar" === rF) {
                      var GF = (iF.data || []).find((function(cF) {
                        return (0, fF.f)(FF, cF)
                      }));
                      if (GF) return {
                        graphicalItem: uF,
                        payload: GF
                      }
                    } else if ("RadialBar" === rF) {
                      var kF = (iF.data || []).find((function(cF) {
                        return (0, xc.d)(FF, cF)
                      }));
                      if (kF) return {
                        graphicalItem: uF,
                        payload: kF
                      }
                    } else if ((0, Uc.j)(uF, KF) || (0, Uc.n)(uF, KF) || (0, Uc.r)(uF, KF)) {
                      var QF = (0, Uc.i)({
                          graphicalItem: uF,
                          activeTooltipItem: KF,
                          itemData: oF.data
                        }),
                        YF = void 0 === oF.activeIndex ? QF : oF.activeIndex;
                      return {
                        graphicalItem: pI(pI({}, uF), {}, {
                          childIndex: YF
                        }),
                        payload: (0, Uc.r)(uF, KF) ? oF.data[QF] : uF.props.data[QF]
                      }
                    }
                  }
                return null
              }
            }, {
              key: "render",
              value: function() {
                var FF = this;
                if (!(0, MF.D)(this)) return null;
                var cF, IF, sF = this.props,
                  AF = sF.children,
                  uF = sF.className,
                  iF = sF.width,
                  bF = sF.height,
                  oF = sF.style,
                  rF = sF.compact,
                  GF = sF.title,
                  kF = sF.desc,
                  QF = kI(sF, bI),
                  YF = (0, MF.d)(QF, !1);
                if (rF) return KF.createElement(uI.c, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, KF.createElement(SF.e, rI({}, YF, {
                  width: iF,
                  height: bF,
                  title: GF,
                  desc: kF
                }), this.renderClipPath(), (0, MF.A)(AF, this.renderMap)));
                this.props.accessibilityLayer && (YF.tabIndex = null !== (cF = this.props.tabIndex) && void 0 !== cF ? cF : 0, YF.role = null !== (IF = this.props.role) && void 0 !== IF ? IF : "application", YF.onKeyDown = function(cF) {
                  FF.accessibilityManager.keyboardEvent(cF)
                }, YF.onFocus = function() {
                  FF.accessibilityManager.focus()
                });
                var zF = this.parseEventsOfWrapper();
                return KF.createElement(uI.c, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, KF.createElement("div", rI({
                  className: (0, BF.d)("recharts-wrapper", uF),
                  style: pI({
                    position: "relative",
                    cursor: "default",
                    width: iF,
                    height: bF
                  }, oF)
                }, zF, {
                  ref: function(cF) {
                    FF.container = cF
                  }
                }), KF.createElement(SF.e, rI({}, YF, {
                  width: iF,
                  height: bF,
                  title: GF,
                  desc: kF,
                  style: DI
                }), this.renderClipPath(), (0, MF.A)(AF, this.renderMap)), this.renderLegend(), this.renderTooltip()))
              }
            }], bF && QI(sF.prototype, bF), rF && QI(sF, rF), Object.defineProperty(sF, "prototype", {
              writable: !1
            }), sF;
            var sF, bF, rF
          }(KF.Component);
        fI(aF, "displayName", cF), fI(aF, "defaultProps", pI({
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
        }, eF)), fI(aF, "getDerivedStateFromProps", (function(FF, cF) {
          var IF = FF.dataKey,
            KF = FF.data,
            sF = FF.children,
            uF = FF.width,
            iF = FF.height,
            bF = FF.layout,
            oF = FF.stackOffset,
            rF = FF.margin,
            GF = cF.dataStartIndex,
            kF = cF.dataEndIndex;
          if (void 0 === cF.updateId) {
            var QF = XI(FF);
            return pI(pI(pI({}, QF), {}, {
              updateId: 0
            }, xF(pI(pI({
              props: FF
            }, QF), {}, {
              updateId: 0
            }), cF)), {}, {
              prevDataKey: IF,
              prevData: KF,
              prevWidth: uF,
              prevHeight: iF,
              prevLayout: bF,
              prevStackOffset: oF,
              prevMargin: rF,
              prevChildren: sF
            })
          }
          if (IF !== cF.prevDataKey || KF !== cF.prevData || uF !== cF.prevWidth || iF !== cF.prevHeight || bF !== cF.prevLayout || oF !== cF.prevStackOffset || !(0, ac.e)(rF, cF.prevMargin)) {
            var YF = XI(FF),
              zF = {
                chartX: cF.chartX,
                chartY: cF.chartY,
                isTooltipActive: cF.isTooltipActive
              },
              BF = pI(pI({}, PI(cF, KF, bF)), {}, {
                updateId: cF.updateId + 1
              }),
              JF = pI(pI(pI({}, YF), zF), BF);
            return pI(pI(pI({}, JF), xF(pI({
              props: FF
            }, JF), cF)), {}, {
              prevDataKey: IF,
              prevData: KF,
              prevWidth: uF,
              prevHeight: iF,
              prevLayout: bF,
              prevStackOffset: oF,
              prevMargin: rF,
              prevChildren: sF
            })
          }
          if (!(0, MF.t)(sF, cF.prevChildren)) {
            var SF, VF, tF, RF, pF = (0, MF.j)(sF, NF),
              fF = pF && null !== (SF = null === (VF = pF.props) || void 0 === VF ? void 0 : VF.startIndex) && void 0 !== SF ? SF : GF,
              eF = pF && null !== (tF = null === (RF = pF.props) || void 0 === RF ? void 0 : RF.endIndex) && void 0 !== tF ? tF : kF,
              DF = fF !== GF || eF !== kF,
              LF = !AF()(KF) && !DF ? cF.updateId : cF.updateId + 1;
            return pI(pI({
              updateId: LF
            }, xF(pI(pI({
              props: FF
            }, cF), {}, {
              updateId: LF,
              dataStartIndex: fF,
              dataEndIndex: eF
            }), cF)), {}, {
              prevChildren: sF,
              dataStartIndex: fF,
              dataEndIndex: eF
            })
          }
          return null
        })), fI(aF, "renderActiveDot", (function(FF, cF, IF) {
          var sF;
          return sF = (0, KF.isValidElement)(FF) ? (0, KF.cloneElement)(FF, cF) : iF()(FF) ? FF(cF) : KF.createElement(pF.c, cF), KF.createElement(VF.d, {
            className: "recharts-active-dot",
            key: IF
          }, sF)
        }));
        var qF = (0, KF.forwardRef)((function(FF, cF) {
          return KF.createElement(aF, rI({}, FF, {
            ref: cF
          }))
        }));
        return qF.displayName = aF.displayName, qF
      }
  },
  8087: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => KF
    });
    var KF = function(FF) {
      return null
    };
    KF.displayName = "Cell"
  },
  8027: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => xF
    });
    var KF = IF(83),
      sF = IF(7169),
      AF = IF.n(sF),
      uF = IF(7015),
      iF = IF.n(uF),
      bF = IF(6822),
      oF = IF.n(bF),
      rF = IF(6798),
      GF = IF(7931),
      kF = IF(7179),
      QF = IF(6901),
      YF = IF(8031);

    function zF(FF) {
      return zF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, zF(FF)
    }
    var BF = ["offset"];

    function JF(FF) {
      return function(FF) {
        if (Array.isArray(FF)) return SF(FF)
      }(FF) || function(FF) {
        if ("undefined" !== typeof Symbol && null != FF[Symbol.iterator] || null != FF["@@iterator"]) return Array.from(FF)
      }(FF) || function(FF, cF) {
        if (!FF) return;
        if ("string" === typeof FF) return SF(FF, cF);
        var IF = Object.prototype.toString.call(FF).slice(8, -1);
        "Object" === IF && FF.constructor && (IF = FF.constructor.name);
        if ("Map" === IF || "Set" === IF) return Array.from(FF);
        if ("Arguments" === IF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(IF)) return SF(FF, cF)
      }(FF) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function SF(FF, cF) {
      (null == cF || cF > FF.length) && (cF = FF.length);
      for (var IF = 0, KF = new Array(cF); IF < cF; IF++) KF[IF] = FF[IF];
      return KF
    }

    function VF(FF, cF) {
      if (null == FF) return {};
      var IF, KF, sF = function(FF, cF) {
        if (null == FF) return {};
        var IF = {};
        for (var KF in FF)
          if (Object.prototype.hasOwnProperty.call(FF, KF)) {
            if (cF.indexOf(KF) >= 0) continue;
            IF[KF] = FF[KF]
          } return IF
      }(FF, cF);
      if (Object.getOwnPropertySymbols) {
        var AF = Object.getOwnPropertySymbols(FF);
        for (KF = 0; KF < AF.length; KF++) IF = AF[KF], cF.indexOf(IF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, IF) && (sF[IF] = FF[IF])
      }
      return sF
    }

    function tF(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function RF(FF) {
      for (var cF = 1; cF < arguments.length; cF++) {
        var IF = null != arguments[cF] ? arguments[cF] : {};
        cF % 2 ? tF(Object(IF), !0).forEach((function(cF) {
          pF(FF, cF, IF[cF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : tF(Object(IF)).forEach((function(cF) {
          Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
        }))
      }
      return FF
    }

    function pF(FF, cF, IF) {
      return (cF = function(FF) {
        var cF = function(FF, cF) {
          if ("object" != zF(FF) || !FF) return FF;
          var IF = FF[Symbol.toPrimitive];
          if (void 0 !== IF) {
            var KF = IF.call(FF, cF || "default");
            if ("object" != zF(KF)) return KF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === cF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == zF(cF) ? cF : cF + ""
      }(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }

    function fF() {
      return fF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var cF = 1; cF < arguments.length; cF++) {
          var IF = arguments[cF];
          for (var KF in IF) Object.prototype.hasOwnProperty.call(IF, KF) && (FF[KF] = IF[KF])
        }
        return FF
      }, fF.apply(this, arguments)
    }
    var MF = function(FF) {
        var cF = FF.value,
          IF = FF.formatter,
          KF = AF()(FF.children) ? cF : FF.children;
        return iF()(IF) ? IF(KF) : KF
      },
      eF = function(FF, cF, IF) {
        var sF, uF, iF = FF.position,
          bF = FF.viewBox,
          oF = FF.offset,
          GF = FF.className,
          kF = bF,
          zF = kF.cx,
          BF = kF.cy,
          JF = kF.innerRadius,
          SF = kF.outerRadius,
          VF = kF.startAngle,
          tF = kF.endAngle,
          RF = kF.clockWise,
          pF = (JF + SF) / 2,
          MF = function(FF, cF) {
            return (0, QF.D)(cF - FF) * Math.min(Math.abs(cF - FF), 360)
          }(VF, tF),
          eF = MF >= 0 ? 1 : -1;
        "insideStart" === iF ? (sF = VF + eF * oF, uF = RF) : "insideEnd" === iF ? (sF = tF - eF * oF, uF = !RF) : "end" === iF && (sF = tF + eF * oF, uF = RF), uF = MF <= 0 ? uF : !uF;
        var DF = (0, YF.g)(zF, BF, pF, sF),
          LF = (0, YF.g)(zF, BF, pF, sF + 359 * (uF ? 1 : -1)),
          CF = "M".concat(DF.x, ",").concat(DF.y, "\n    A").concat(pF, ",").concat(pF, ",0,1,").concat(uF ? 0 : 1, ",\n    ").concat(LF.x, ",").concat(LF.y),
          xF = AF()(FF.id) ? (0, QF.E)("recharts-radial-line-") : FF.id;
        return KF.createElement("text", fF({}, IF, {
          dominantBaseline: "central",
          className: (0, rF.d)("recharts-radial-bar-label", GF)
        }), KF.createElement("defs", null, KF.createElement("path", {
          id: xF,
          d: CF
        })), KF.createElement("textPath", {
          xlinkHref: "#".concat(xF)
        }, cF))
      },
      DF = function(FF) {
        var cF = FF.viewBox,
          IF = FF.offset,
          KF = FF.position,
          sF = cF,
          AF = sF.cx,
          uF = sF.cy,
          iF = sF.innerRadius,
          bF = sF.outerRadius,
          oF = (sF.startAngle + sF.endAngle) / 2;
        if ("outside" === KF) {
          var rF = (0, YF.g)(AF, uF, bF + IF, oF),
            GF = rF.x;
          return {
            x: GF,
            y: rF.y,
            textAnchor: GF >= AF ? "start" : "end",
            verticalAnchor: "middle"
          }
        }
        if ("center" === KF) return {
          x: AF,
          y: uF,
          textAnchor: "middle",
          verticalAnchor: "middle"
        };
        if ("centerTop" === KF) return {
          x: AF,
          y: uF,
          textAnchor: "middle",
          verticalAnchor: "start"
        };
        if ("centerBottom" === KF) return {
          x: AF,
          y: uF,
          textAnchor: "middle",
          verticalAnchor: "end"
        };
        var kF = (iF + bF) / 2,
          QF = (0, YF.g)(AF, uF, kF, oF);
        return {
          x: QF.x,
          y: QF.y,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }
      },
      LF = function(FF) {
        var cF = FF.viewBox,
          IF = FF.parentViewBox,
          KF = FF.offset,
          sF = FF.position,
          AF = cF,
          uF = AF.x,
          iF = AF.y,
          bF = AF.width,
          rF = AF.height,
          GF = rF >= 0 ? 1 : -1,
          kF = GF * KF,
          YF = GF > 0 ? "end" : "start",
          zF = GF > 0 ? "start" : "end",
          BF = bF >= 0 ? 1 : -1,
          JF = BF * KF,
          SF = BF > 0 ? "end" : "start",
          VF = BF > 0 ? "start" : "end";
        if ("top" === sF) return RF(RF({}, {
          x: uF + bF / 2,
          y: iF - GF * KF,
          textAnchor: "middle",
          verticalAnchor: YF
        }), IF ? {
          height: Math.max(iF - IF.y, 0),
          width: bF
        } : {});
        if ("bottom" === sF) return RF(RF({}, {
          x: uF + bF / 2,
          y: iF + rF + kF,
          textAnchor: "middle",
          verticalAnchor: zF
        }), IF ? {
          height: Math.max(IF.y + IF.height - (iF + rF), 0),
          width: bF
        } : {});
        if ("left" === sF) {
          var tF = {
            x: uF - JF,
            y: iF + rF / 2,
            textAnchor: SF,
            verticalAnchor: "middle"
          };
          return RF(RF({}, tF), IF ? {
            width: Math.max(tF.x - IF.x, 0),
            height: rF
          } : {})
        }
        if ("right" === sF) {
          var pF = {
            x: uF + bF + JF,
            y: iF + rF / 2,
            textAnchor: VF,
            verticalAnchor: "middle"
          };
          return RF(RF({}, pF), IF ? {
            width: Math.max(IF.x + IF.width - pF.x, 0),
            height: rF
          } : {})
        }
        var fF = IF ? {
          width: bF,
          height: rF
        } : {};
        return "insideLeft" === sF ? RF({
          x: uF + JF,
          y: iF + rF / 2,
          textAnchor: VF,
          verticalAnchor: "middle"
        }, fF) : "insideRight" === sF ? RF({
          x: uF + bF - JF,
          y: iF + rF / 2,
          textAnchor: SF,
          verticalAnchor: "middle"
        }, fF) : "insideTop" === sF ? RF({
          x: uF + bF / 2,
          y: iF + kF,
          textAnchor: "middle",
          verticalAnchor: zF
        }, fF) : "insideBottom" === sF ? RF({
          x: uF + bF / 2,
          y: iF + rF - kF,
          textAnchor: "middle",
          verticalAnchor: YF
        }, fF) : "insideTopLeft" === sF ? RF({
          x: uF + JF,
          y: iF + kF,
          textAnchor: VF,
          verticalAnchor: zF
        }, fF) : "insideTopRight" === sF ? RF({
          x: uF + bF - JF,
          y: iF + kF,
          textAnchor: SF,
          verticalAnchor: zF
        }, fF) : "insideBottomLeft" === sF ? RF({
          x: uF + JF,
          y: iF + rF - kF,
          textAnchor: VF,
          verticalAnchor: YF
        }, fF) : "insideBottomRight" === sF ? RF({
          x: uF + bF - JF,
          y: iF + rF - kF,
          textAnchor: SF,
          verticalAnchor: YF
        }, fF) : oF()(sF) && ((0, QF.x)(sF.x) || (0, QF.z)(sF.x)) && ((0, QF.x)(sF.y) || (0, QF.z)(sF.y)) ? RF({
          x: uF + (0, QF.m)(sF.x, bF),
          y: iF + (0, QF.m)(sF.y, rF),
          textAnchor: "end",
          verticalAnchor: "end"
        }, fF) : RF({
          x: uF + bF / 2,
          y: iF + rF / 2,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }, fF)
      },
      CF = function(FF) {
        return "cx" in FF && (0, QF.x)(FF.cx)
      };

    function xF(FF) {
      var cF, IF = FF.offset,
        sF = RF({
          offset: void 0 === IF ? 5 : IF
        }, VF(FF, BF)),
        uF = sF.viewBox,
        bF = sF.position,
        oF = sF.value,
        QF = sF.children,
        YF = sF.content,
        zF = sF.className,
        JF = void 0 === zF ? "" : zF,
        SF = sF.textBreakAll;
      if (!uF || AF()(oF) && AF()(QF) && !(0, KF.isValidElement)(YF) && !iF()(YF)) return null;
      if ((0, KF.isValidElement)(YF)) return (0, KF.cloneElement)(YF, sF);
      if (iF()(YF)) {
        if (cF = (0, KF.createElement)(YF, sF), (0, KF.isValidElement)(cF)) return cF
      } else cF = MF(sF);
      var tF = CF(uF),
        pF = (0, kF.d)(sF, !0);
      if (tF && ("insideStart" === bF || "insideEnd" === bF || "end" === bF)) return eF(sF, cF, pF);
      var xF = tF ? DF(sF) : LF(sF);
      return KF.createElement(GF.c, fF({
        className: (0, rF.d)("recharts-label", JF)
      }, pF, xF, {
        breakAll: SF
      }), cF)
    }
    xF.displayName = "Label";
    var aF = function(FF) {
      var cF = FF.cx,
        IF = FF.cy,
        KF = FF.angle,
        sF = FF.startAngle,
        AF = FF.endAngle,
        uF = FF.r,
        iF = FF.radius,
        bF = FF.innerRadius,
        oF = FF.outerRadius,
        rF = FF.x,
        GF = FF.y,
        kF = FF.top,
        YF = FF.left,
        zF = FF.width,
        BF = FF.height,
        JF = FF.clockWise,
        SF = FF.labelViewBox;
      if (SF) return SF;
      if ((0, QF.x)(zF) && (0, QF.x)(BF)) {
        if ((0, QF.x)(rF) && (0, QF.x)(GF)) return {
          x: rF,
          y: GF,
          width: zF,
          height: BF
        };
        if ((0, QF.x)(kF) && (0, QF.x)(YF)) return {
          x: kF,
          y: YF,
          width: zF,
          height: BF
        }
      }
      return (0, QF.x)(rF) && (0, QF.x)(GF) ? {
        x: rF,
        y: GF,
        width: 0,
        height: 0
      } : (0, QF.x)(cF) && (0, QF.x)(IF) ? {
        cx: cF,
        cy: IF,
        startAngle: sF || KF || 0,
        endAngle: AF || KF || 0,
        innerRadius: bF || 0,
        outerRadius: oF || iF || uF || 0,
        clockWise: JF
      } : FF.viewBox ? FF.viewBox : {}
    };
    xF.parseViewBox = aF, xF.renderCallByParent = function(FF, cF) {
      var IF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!FF || !FF.children && IF && !FF.label) return null;
      var sF = FF.children,
        AF = aF(FF),
        uF = (0, kF.f)(sF, xF).map((function(FF, IF) {
          return (0, KF.cloneElement)(FF, {
            viewBox: cF || AF,
            key: "label-".concat(IF)
          })
        }));
      if (!IF) return uF;
      var bF = function(FF, cF) {
        return FF ? !0 === FF ? KF.createElement(xF, {
          key: "label-implicit",
          viewBox: cF
        }) : (0, QF.u)(FF) ? KF.createElement(xF, {
          key: "label-implicit",
          viewBox: cF,
          value: FF
        }) : (0, KF.isValidElement)(FF) ? FF.type === xF ? (0, KF.cloneElement)(FF, {
          key: "label-implicit",
          viewBox: cF
        }) : KF.createElement(xF, {
          key: "label-implicit",
          content: FF,
          viewBox: cF
        }) : iF()(FF) ? KF.createElement(xF, {
          key: "label-implicit",
          content: FF,
          viewBox: cF
        }) : oF()(FF) ? KF.createElement(xF, fF({
          viewBox: cF
        }, FF, {
          key: "label-implicit"
        })) : null : null
      }(FF.label, cF || AF);
      return [bF].concat(JF(uF))
    }
  },
  8093: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => LF
    });
    var KF = IF(83),
      sF = IF(7169),
      AF = IF.n(sF),
      uF = IF(6822),
      iF = IF.n(uF),
      bF = IF(7015),
      oF = IF.n(bF),
      rF = IF(8095),
      GF = IF.n(rF),
      kF = IF(8027),
      QF = IF(7737),
      YF = IF(7179),
      zF = IF(7938);

    function BF(FF) {
      return BF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, BF(FF)
    }
    var JF = ["valueAccessor"],
      SF = ["data", "dataKey", "clockWise", "id", "textBreakAll"];

    function VF(FF) {
      return function(FF) {
        if (Array.isArray(FF)) return tF(FF)
      }(FF) || function(FF) {
        if ("undefined" !== typeof Symbol && null != FF[Symbol.iterator] || null != FF["@@iterator"]) return Array.from(FF)
      }(FF) || function(FF, cF) {
        if (!FF) return;
        if ("string" === typeof FF) return tF(FF, cF);
        var IF = Object.prototype.toString.call(FF).slice(8, -1);
        "Object" === IF && FF.constructor && (IF = FF.constructor.name);
        if ("Map" === IF || "Set" === IF) return Array.from(FF);
        if ("Arguments" === IF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(IF)) return tF(FF, cF)
      }(FF) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function tF(FF, cF) {
      (null == cF || cF > FF.length) && (cF = FF.length);
      for (var IF = 0, KF = new Array(cF); IF < cF; IF++) KF[IF] = FF[IF];
      return KF
    }

    function RF() {
      return RF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var cF = 1; cF < arguments.length; cF++) {
          var IF = arguments[cF];
          for (var KF in IF) Object.prototype.hasOwnProperty.call(IF, KF) && (FF[KF] = IF[KF])
        }
        return FF
      }, RF.apply(this, arguments)
    }

    function pF(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function fF(FF) {
      for (var cF = 1; cF < arguments.length; cF++) {
        var IF = null != arguments[cF] ? arguments[cF] : {};
        cF % 2 ? pF(Object(IF), !0).forEach((function(cF) {
          MF(FF, cF, IF[cF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : pF(Object(IF)).forEach((function(cF) {
          Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
        }))
      }
      return FF
    }

    function MF(FF, cF, IF) {
      return (cF = function(FF) {
        var cF = function(FF, cF) {
          if ("object" != BF(FF) || !FF) return FF;
          var IF = FF[Symbol.toPrimitive];
          if (void 0 !== IF) {
            var KF = IF.call(FF, cF || "default");
            if ("object" != BF(KF)) return KF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === cF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == BF(cF) ? cF : cF + ""
      }(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }

    function eF(FF, cF) {
      if (null == FF) return {};
      var IF, KF, sF = function(FF, cF) {
        if (null == FF) return {};
        var IF = {};
        for (var KF in FF)
          if (Object.prototype.hasOwnProperty.call(FF, KF)) {
            if (cF.indexOf(KF) >= 0) continue;
            IF[KF] = FF[KF]
          } return IF
      }(FF, cF);
      if (Object.getOwnPropertySymbols) {
        var AF = Object.getOwnPropertySymbols(FF);
        for (KF = 0; KF < AF.length; KF++) IF = AF[KF], cF.indexOf(IF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, IF) && (sF[IF] = FF[IF])
      }
      return sF
    }
    var DF = function(FF) {
      return Array.isArray(FF.value) ? GF()(FF.value) : FF.value
    };

    function LF(FF) {
      var cF = FF.valueAccessor,
        IF = void 0 === cF ? DF : cF,
        sF = eF(FF, JF),
        uF = sF.data,
        iF = sF.dataKey,
        bF = sF.clockWise,
        oF = sF.id,
        rF = sF.textBreakAll,
        GF = eF(sF, SF);
      return uF && uF.length ? KF.createElement(QF.d, {
        className: "recharts-label-list"
      }, uF.map((function(FF, cF) {
        var sF = AF()(iF) ? IF(FF, cF) : (0, zF.Y)(FF && FF.payload, iF),
          uF = AF()(oF) ? {} : {
            id: "".concat(oF, "-").concat(cF)
          };
        return KF.createElement(kF.d, RF({}, (0, YF.d)(FF, !0), GF, uF, {
          parentViewBox: FF.parentViewBox,
          value: sF,
          textBreakAll: rF,
          viewBox: kF.d.parseViewBox(AF()(bF) ? FF : fF(fF({}, FF), {}, {
            clockWise: bF
          })),
          key: "label-".concat(cF),
          index: cF
        }))
      }))) : null
    }
    LF.displayName = "LabelList", LF.renderCallByParent = function(FF, cF) {
      var IF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!FF || !FF.children && IF && !FF.label) return null;
      var sF = FF.children,
        AF = (0, YF.f)(sF, LF).map((function(FF, IF) {
          return (0, KF.cloneElement)(FF, {
            data: cF,
            key: "labelList-".concat(IF)
          })
        }));
      return IF ? [function(FF, cF) {
        return FF ? !0 === FF ? KF.createElement(LF, {
          key: "labelList-implicit",
          data: cF
        }) : KF.isValidElement(FF) || oF()(FF) ? KF.createElement(LF, {
          key: "labelList-implicit",
          data: cF,
          content: FF
        }) : iF()(FF) ? KF.createElement(LF, RF({
          data: cF
        }, FF, {
          key: "labelList-implicit"
        })) : null : null
      }(FF.label, cF)].concat(VF(AF)) : AF
    }
  },
  7823: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => HF
    });
    var KF = IF(83),
      sF = IF(7015),
      AF = IF.n(sF),
      uF = IF(6798),
      iF = IF(7175),
      bF = IF(7735),
      oF = IF(7831),
      rF = IF(7202);

    function GF(FF) {
      return GF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, GF(FF)
    }

    function kF() {
      return kF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var cF = 1; cF < arguments.length; cF++) {
          var IF = arguments[cF];
          for (var KF in IF) Object.prototype.hasOwnProperty.call(IF, KF) && (FF[KF] = IF[KF])
        }
        return FF
      }, kF.apply(this, arguments)
    }

    function QF(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function YF(FF, cF) {
      for (var IF = 0; IF < cF.length; IF++) {
        var KF = cF[IF];
        KF.enumerable = KF.enumerable || !1, KF.configurable = !0, "value" in KF && (KF.writable = !0), Object.defineProperty(FF, tF(KF.key), KF)
      }
    }

    function zF(FF, cF, IF) {
      return cF = JF(cF),
        function(FF, cF) {
          if (cF && ("object" === GF(cF) || "function" === typeof cF)) return cF;
          if (void 0 !== cF) throw new TypeError("Derived constructors may only return object or undefined");
          return function(FF) {
            if (void 0 === FF) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return FF
          }(FF)
        }(FF, BF() ? Reflect.construct(cF, IF || [], JF(FF).constructor) : cF.apply(FF, IF))
    }

    function BF() {
      try {
        var FF = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (FF) {}
      return (BF = function() {
        return !!FF
      })()
    }

    function JF(FF) {
      return JF = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(FF) {
        return FF.__proto__ || Object.getPrototypeOf(FF)
      }, JF(FF)
    }

    function SF(FF, cF) {
      return SF = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(FF, cF) {
        return FF.__proto__ = cF, FF
      }, SF(FF, cF)
    }

    function VF(FF, cF, IF) {
      return (cF = tF(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }

    function tF(FF) {
      var cF = function(FF, cF) {
        if ("object" != GF(FF) || !FF) return FF;
        var IF = FF[Symbol.toPrimitive];
        if (void 0 !== IF) {
          var KF = IF.call(FF, cF || "default");
          if ("object" != GF(KF)) return KF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === cF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == GF(cF) ? cF : cF + ""
    }
    var RF = 32,
      pF = function(FF) {
        function cF() {
          return function(FF, cF) {
            if (!(FF instanceof cF)) throw new TypeError("Cannot call a class as a function")
          }(this, cF), zF(this, cF, arguments)
        }
        return function(FF, cF) {
          if ("function" !== typeof cF && null !== cF) throw new TypeError("Super expression must either be null or a function");
          FF.prototype = Object.create(cF && cF.prototype, {
            constructor: {
              value: FF,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(FF, "prototype", {
            writable: !1
          }), cF && SF(FF, cF)
        }(cF, FF), IF = cF, sF = [{
          key: "renderIcon",
          value: function(FF) {
            var cF = this.props.inactiveColor,
              IF = 16,
              sF = RF / 6,
              AF = RF / 3,
              uF = FF.inactive ? cF : FF.color;
            if ("plainline" === FF.type) return KF.createElement("line", {
              strokeWidth: 4,
              fill: "none",
              stroke: uF,
              strokeDasharray: FF.payload.strokeDasharray,
              x1: 0,
              y1: IF,
              x2: RF,
              y2: IF,
              className: "recharts-legend-icon"
            });
            if ("line" === FF.type) return KF.createElement("path", {
              strokeWidth: 4,
              fill: "none",
              stroke: uF,
              d: "M0,".concat(IF, "h").concat(AF, "\n            A").concat(sF, ",").concat(sF, ",0,1,1,").concat(2 * AF, ",").concat(IF, "\n            H").concat(RF, "M").concat(2 * AF, ",").concat(IF, "\n            A").concat(sF, ",").concat(sF, ",0,1,1,").concat(AF, ",").concat(IF),
              className: "recharts-legend-icon"
            });
            if ("rect" === FF.type) return KF.createElement("path", {
              stroke: "none",
              fill: uF,
              d: "M0,".concat(4, "h").concat(RF, "v").concat(24, "h").concat(-32, "z"),
              className: "recharts-legend-icon"
            });
            if (KF.isValidElement(FF.legendIcon)) {
              var iF = function(FF) {
                for (var cF = 1; cF < arguments.length; cF++) {
                  var IF = null != arguments[cF] ? arguments[cF] : {};
                  cF % 2 ? QF(Object(IF), !0).forEach((function(cF) {
                    VF(FF, cF, IF[cF])
                  })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : QF(Object(IF)).forEach((function(cF) {
                    Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
                  }))
                }
                return FF
              }({}, FF);
              return delete iF.legendIcon, KF.cloneElement(FF.legendIcon, iF)
            }
            return KF.createElement(oF.c, {
              fill: uF,
              cx: IF,
              cy: IF,
              size: RF,
              sizeType: "diameter",
              type: FF.type
            })
          }
        }, {
          key: "renderItems",
          value: function() {
            var FF = this,
              cF = this.props,
              IF = cF.payload,
              sF = cF.iconSize,
              oF = cF.layout,
              GF = cF.formatter,
              QF = cF.inactiveColor,
              YF = {
                x: 0,
                y: 0,
                width: RF,
                height: RF
              },
              zF = {
                display: "horizontal" === oF ? "inline-block" : "block",
                marginRight: 10
              },
              BF = {
                display: "inline-block",
                verticalAlign: "middle",
                marginRight: 4
              };
            return IF.map((function(cF, IF) {
              var oF = cF.formatter || GF,
                JF = (0, uF.d)(VF(VF({
                  "recharts-legend-item": !0
                }, "legend-item-".concat(IF), !0), "inactive", cF.inactive));
              if ("none" === cF.type) return null;
              var SF = AF()(cF.value) ? null : cF.value;
              (0, iF.b)(!AF()(cF.value), 'The name property is also required when using a function for the dataKey of a chart\'s cartesian components. Ex: <Bar name="Name of my Data"/>');
              var tF = cF.inactive ? QF : cF.color;
              return KF.createElement("li", kF({
                className: JF,
                style: zF,
                key: "legend-item-".concat(IF)
              }, (0, rF.o)(FF.props, cF, IF)), KF.createElement(bF.e, {
                width: sF,
                height: sF,
                viewBox: YF,
                style: BF
              }, FF.renderIcon(cF)), KF.createElement("span", {
                className: "recharts-legend-item-text",
                style: {
                  color: tF
                }
              }, oF ? oF(SF, cF, IF) : SF))
            }))
          }
        }, {
          key: "render",
          value: function() {
            var FF = this.props,
              cF = FF.payload,
              IF = FF.layout,
              sF = FF.align;
            if (!cF || !cF.length) return null;
            var AF = {
              padding: 0,
              margin: 0,
              textAlign: "horizontal" === IF ? sF : "left"
            };
            return KF.createElement("ul", {
              className: "recharts-default-legend",
              style: AF
            }, this.renderItems())
          }
        }], sF && YF(IF.prototype, sF), GF && YF(IF, GF), Object.defineProperty(IF, "prototype", {
          writable: !1
        }), IF;
        var IF, sF, GF
      }(KF.PureComponent);
    VF(pF, "displayName", "Legend"), VF(pF, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "middle",
      inactiveColor: "#ccc"
    });
    var fF = IF(6901),
      MF = IF(7755);

    function eF(FF) {
      return eF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, eF(FF)
    }
    var DF = ["ref"];

    function LF(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function CF(FF) {
      for (var cF = 1; cF < arguments.length; cF++) {
        var IF = null != arguments[cF] ? arguments[cF] : {};
        cF % 2 ? LF(Object(IF), !0).forEach((function(cF) {
          dF(FF, cF, IF[cF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : LF(Object(IF)).forEach((function(cF) {
          Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
        }))
      }
      return FF
    }

    function xF(FF, cF) {
      for (var IF = 0; IF < cF.length; IF++) {
        var KF = cF[IF];
        KF.enumerable = KF.enumerable || !1, KF.configurable = !0, "value" in KF && (KF.writable = !0), Object.defineProperty(FF, XF(KF.key), KF)
      }
    }

    function aF(FF, cF, IF) {
      return cF = PF(cF),
        function(FF, cF) {
          if (cF && ("object" === eF(cF) || "function" === typeof cF)) return cF;
          if (void 0 !== cF) throw new TypeError("Derived constructors may only return object or undefined");
          return function(FF) {
            if (void 0 === FF) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return FF
          }(FF)
        }(FF, qF() ? Reflect.construct(cF, IF || [], PF(FF).constructor) : cF.apply(FF, IF))
    }

    function qF() {
      try {
        var FF = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (FF) {}
      return (qF = function() {
        return !!FF
      })()
    }

    function PF(FF) {
      return PF = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(FF) {
        return FF.__proto__ || Object.getPrototypeOf(FF)
      }, PF(FF)
    }

    function TF(FF, cF) {
      return TF = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(FF, cF) {
        return FF.__proto__ = cF, FF
      }, TF(FF, cF)
    }

    function dF(FF, cF, IF) {
      return (cF = XF(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }

    function XF(FF) {
      var cF = function(FF, cF) {
        if ("object" != eF(FF) || !FF) return FF;
        var IF = FF[Symbol.toPrimitive];
        if (void 0 !== IF) {
          var KF = IF.call(FF, cF || "default");
          if ("object" != eF(KF)) return KF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === cF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == eF(cF) ? cF : cF + ""
    }

    function yF(FF, cF) {
      if (null == FF) return {};
      var IF, KF, sF = function(FF, cF) {
        if (null == FF) return {};
        var IF = {};
        for (var KF in FF)
          if (Object.prototype.hasOwnProperty.call(FF, KF)) {
            if (cF.indexOf(KF) >= 0) continue;
            IF[KF] = FF[KF]
          } return IF
      }(FF, cF);
      if (Object.getOwnPropertySymbols) {
        var AF = Object.getOwnPropertySymbols(FF);
        for (KF = 0; KF < AF.length; KF++) IF = AF[KF], cF.indexOf(IF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, IF) && (sF[IF] = FF[IF])
      }
      return sF
    }

    function lF(FF) {
      return FF.value
    }
    var HF = function(FF) {
      function cF() {
        var FF;
        ! function(FF, cF) {
          if (!(FF instanceof cF)) throw new TypeError("Cannot call a class as a function")
        }(this, cF);
        for (var IF = arguments.length, KF = new Array(IF), sF = 0; sF < IF; sF++) KF[sF] = arguments[sF];
        return dF(FF = aF(this, cF, [].concat(KF)), "lastBoundingBox", {
          width: -1,
          height: -1
        }), FF
      }
      return function(FF, cF) {
        if ("function" !== typeof cF && null !== cF) throw new TypeError("Super expression must either be null or a function");
        FF.prototype = Object.create(cF && cF.prototype, {
          constructor: {
            value: FF,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(FF, "prototype", {
          writable: !1
        }), cF && TF(FF, cF)
      }(cF, FF), IF = cF, AF = [{
        key: "getWithHeight",
        value: function(FF, cF) {
          var IF = CF(CF({}, this.defaultProps), FF.props).layout;
          return "vertical" === IF && (0, fF.x)(FF.props.height) ? {
            height: FF.props.height
          } : "horizontal" === IF ? {
            width: FF.props.width || cF
          } : null
        }
      }], (sF = [{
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
            cF = this.getBBox();
          cF ? (Math.abs(cF.width - this.lastBoundingBox.width) > 1 || Math.abs(cF.height - this.lastBoundingBox.height) > 1) && (this.lastBoundingBox.width = cF.width, this.lastBoundingBox.height = cF.height, FF && FF(cF)) : -1 === this.lastBoundingBox.width && -1 === this.lastBoundingBox.height || (this.lastBoundingBox.width = -1, this.lastBoundingBox.height = -1, FF && FF(null))
        }
      }, {
        key: "getBBoxSnapshot",
        value: function() {
          return this.lastBoundingBox.width >= 0 && this.lastBoundingBox.height >= 0 ? CF({}, this.lastBoundingBox) : {
            width: 0,
            height: 0
          }
        }
      }, {
        key: "getDefaultPosition",
        value: function(FF) {
          var cF, IF, KF = this.props,
            sF = KF.layout,
            AF = KF.align,
            uF = KF.verticalAlign,
            iF = KF.margin,
            bF = KF.chartWidth,
            oF = KF.chartHeight;
          return FF && (void 0 !== FF.left && null !== FF.left || void 0 !== FF.right && null !== FF.right) || (cF = "center" === AF && "vertical" === sF ? {
            left: ((bF || 0) - this.getBBoxSnapshot().width) / 2
          } : "right" === AF ? {
            right: iF && iF.right || 0
          } : {
            left: iF && iF.left || 0
          }), FF && (void 0 !== FF.top && null !== FF.top || void 0 !== FF.bottom && null !== FF.bottom) || (IF = "middle" === uF ? {
            top: ((oF || 0) - this.getBBoxSnapshot().height) / 2
          } : "bottom" === uF ? {
            bottom: iF && iF.bottom || 0
          } : {
            top: iF && iF.top || 0
          }), CF(CF({}, cF), IF)
        }
      }, {
        key: "render",
        value: function() {
          var FF = this,
            cF = this.props,
            IF = cF.content,
            sF = cF.width,
            AF = cF.height,
            uF = cF.wrapperStyle,
            iF = cF.payloadUniqBy,
            bF = cF.payload,
            oF = CF(CF({
              position: "absolute",
              width: sF || "auto",
              height: AF || "auto"
            }, this.getDefaultPosition(uF)), uF);
          return KF.createElement("div", {
            className: "recharts-legend-wrapper",
            style: oF,
            ref: function(cF) {
              FF.wrapperNode = cF
            }
          }, function(FF, cF) {
            if (KF.isValidElement(FF)) return KF.cloneElement(FF, cF);
            if ("function" === typeof FF) return KF.createElement(FF, cF);
            cF.ref;
            var IF = yF(cF, DF);
            return KF.createElement(pF, IF)
          }(IF, CF(CF({}, this.props), {}, {
            payload: (0, MF.b)(bF, iF, lF)
          })))
        }
      }]) && xF(IF.prototype, sF), AF && xF(IF, AF), Object.defineProperty(IF, "prototype", {
        writable: !1
      }), IF;
      var IF, sF, AF
    }(KF.PureComponent);
    dF(HF, "displayName", "Legend"), dF(HF, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "bottom"
    })
  },
  6795: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => BF
    });
    var KF = IF(6798),
      sF = IF(83),
      AF = IF(6805),
      uF = IF.n(AF),
      iF = IF(6901),
      bF = IF(7175),
      oF = IF(7179);

    function rF(FF) {
      return rF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, rF(FF)
    }

    function GF(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function kF(FF) {
      for (var cF = 1; cF < arguments.length; cF++) {
        var IF = null != arguments[cF] ? arguments[cF] : {};
        cF % 2 ? GF(Object(IF), !0).forEach((function(cF) {
          QF(FF, cF, IF[cF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : GF(Object(IF)).forEach((function(cF) {
          Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
        }))
      }
      return FF
    }

    function QF(FF, cF, IF) {
      return (cF = function(FF) {
        var cF = function(FF, cF) {
          if ("object" != rF(FF) || !FF) return FF;
          var IF = FF[Symbol.toPrimitive];
          if (void 0 !== IF) {
            var KF = IF.call(FF, cF || "default");
            if ("object" != rF(KF)) return KF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === cF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == rF(cF) ? cF : cF + ""
      }(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }

    function YF(FF, cF) {
      return function(FF) {
        if (Array.isArray(FF)) return FF
      }(FF) || function(FF, cF) {
        var IF = null == FF ? null : "undefined" != typeof Symbol && FF[Symbol.iterator] || FF["@@iterator"];
        if (null != IF) {
          var KF, sF, AF, uF, iF = [],
            bF = !0,
            oF = !1;
          try {
            if (AF = (IF = IF.call(FF)).next, 0 === cF) {
              if (Object(IF) !== IF) return;
              bF = !1
            } else
              for (; !(bF = (KF = AF.call(IF)).done) && (iF.push(KF.value), iF.length !== cF); bF = !0);
          } catch (FF) {
            oF = !0, sF = FF
          } finally {
            try {
              if (!bF && null != IF.return && (uF = IF.return(), Object(uF) !== uF)) return
            } finally {
              if (oF) throw sF
            }
          }
          return iF
        }
      }(FF, cF) || function(FF, cF) {
        if (!FF) return;
        if ("string" === typeof FF) return zF(FF, cF);
        var IF = Object.prototype.toString.call(FF).slice(8, -1);
        "Object" === IF && FF.constructor && (IF = FF.constructor.name);
        if ("Map" === IF || "Set" === IF) return Array.from(FF);
        if ("Arguments" === IF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(IF)) return zF(FF, cF)
      }(FF, cF) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function zF(FF, cF) {
      (null == cF || cF > FF.length) && (cF = FF.length);
      for (var IF = 0, KF = new Array(cF); IF < cF; IF++) KF[IF] = FF[IF];
      return KF
    }
    var BF = (0, sF.forwardRef)((function(FF, cF) {
      var IF = FF.aspect,
        AF = FF.initialDimension,
        rF = void 0 === AF ? {
          width: -1,
          height: -1
        } : AF,
        GF = FF.width,
        QF = void 0 === GF ? "100%" : GF,
        zF = FF.height,
        BF = void 0 === zF ? "100%" : zF,
        JF = FF.minWidth,
        SF = void 0 === JF ? 0 : JF,
        VF = FF.minHeight,
        tF = FF.maxHeight,
        RF = FF.children,
        pF = FF.debounce,
        fF = void 0 === pF ? 0 : pF,
        MF = FF.id,
        eF = FF.className,
        DF = FF.GV,
        LF = FF.style,
        CF = void 0 === LF ? {} : LF,
        xF = (0, sF.useRef)(null),
        aF = (0, sF.useRef)();
      aF.current = DF, (0, sF.useImperativeHandle)(cF, (function() {
        return Object.defineProperty(xF.current, "current", {
          get: function() {
            return console.warn("The usage of ref.current.current is deprecated and will no longer be supported."), xF.current
          },
          configurable: !0
        })
      }));
      var qF = YF((0, sF.useState)({
          containerWidth: rF.width,
          containerHeight: rF.height
        }), 2),
        PF = qF[0],
        TF = qF[1],
        dF = (0, sF.useCallback)((function(FF, cF) {
          TF((function(IF) {
            var KF = Math.round(FF),
              sF = Math.round(cF);
            return IF.containerWidth === KF && IF.containerHeight === sF ? IF : {
              containerWidth: KF,
              containerHeight: sF
            }
          }))
        }), []);
      (0, sF.useEffect)((function() {
        var FF = function(FF) {
          var cF, IF = FF[0].contentRect,
            KF = IF.width,
            sF = IF.height;
          dF(KF, sF), null === (cF = aF.current) || void 0 === cF || cF.call(aF, KF, sF)
        };
        fF > 0 && (FF = uF()(FF, fF, {
          trailing: !0,
          leading: !1
        }));
        var cF = new ResizeObserver(FF),
          IF = xF.current.getBoundingClientRect(),
          KF = IF.width,
          sF = IF.height;
        return dF(KF, sF), cF.observe(xF.current),
          function() {
            cF.disconnect()
          }
      }), [dF, fF]);
      var XF = (0, sF.useMemo)((function() {
        var FF = PF.containerWidth,
          cF = PF.containerHeight;
        if (FF < 0 || cF < 0) return null;
        (0, bF.b)((0, iF.z)(QF) || (0, iF.z)(BF), "The width(%s) and height(%s) are both fixed numbers,\n       maybe you don't need to use a ResponsiveContainer.", QF, BF), (0, bF.b)(!IF || IF > 0, "The aspect(%s) must be greater than zero.", IF);
        var KF = (0, iF.z)(QF) ? FF : QF,
          AF = (0, iF.z)(BF) ? cF : BF;
        IF && IF > 0 && (KF ? AF = KF / IF : AF && (KF = AF * IF), tF && AF > tF && (AF = tF)), (0, bF.b)(KF > 0 || AF > 0, "The width(%s) and height(%s) of chart should be greater than 0,\n       please check the style of container, or the props width(%s) and height(%s),\n       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the\n       height and width.", KF, AF, QF, BF, SF, VF, IF);
        var uF = !Array.isArray(RF) && (0, oF.k)(RF.type).endsWith("Chart");
        return sF.Children.map(RF, (function(FF) {
          return sF.isValidElement(FF) ? (0, sF.cloneElement)(FF, kF({
            width: KF,
            height: AF
          }, uF ? {
            style: kF({
              height: "100%",
              width: "100%",
              maxHeight: AF,
              maxWidth: KF
            }, FF.props.style)
          } : {})) : FF
        }))
      }), [IF, RF, BF, tF, VF, SF, PF, QF]);
      return sF.createElement("div", {
        id: MF ? "".concat(MF) : void 0,
        className: (0, KF.d)("recharts-responsive-container", eF),
        style: kF(kF({}, CF), {}, {
          width: QF,
          height: BF,
          minWidth: SF,
          minHeight: VF,
          maxHeight: tF
        }),
        ref: xF
      }, XF)
    }))
  },
  7931: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => OF
    });
    var KF = IF(83),
      sF = IF(7169),
      AF = IF.n(sF),
      uF = IF(6798),
      iF = IF(6901),
      bF = IF(7750),
      oF = IF(7179),
      rF = IF(7934);

    function GF(FF) {
      return GF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, GF(FF)
    }

    function kF(FF, cF) {
      return function(FF) {
        if (Array.isArray(FF)) return FF
      }(FF) || function(FF, cF) {
        var IF = null == FF ? null : "undefined" != typeof Symbol && FF[Symbol.iterator] || FF["@@iterator"];
        if (null != IF) {
          var KF, sF, AF, uF, iF = [],
            bF = !0,
            oF = !1;
          try {
            if (AF = (IF = IF.call(FF)).next, 0 === cF) {
              if (Object(IF) !== IF) return;
              bF = !1
            } else
              for (; !(bF = (KF = AF.call(IF)).done) && (iF.push(KF.value), iF.length !== cF); bF = !0);
          } catch (FF) {
            oF = !0, sF = FF
          } finally {
            try {
              if (!bF && null != IF.return && (uF = IF.return(), Object(uF) !== uF)) return
            } finally {
              if (oF) throw sF
            }
          }
          return iF
        }
      }(FF, cF) || function(FF, cF) {
        if (!FF) return;
        if ("string" === typeof FF) return QF(FF, cF);
        var IF = Object.prototype.toString.call(FF).slice(8, -1);
        "Object" === IF && FF.constructor && (IF = FF.constructor.name);
        if ("Map" === IF || "Set" === IF) return Array.from(FF);
        if ("Arguments" === IF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(IF)) return QF(FF, cF)
      }(FF, cF) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function QF(FF, cF) {
      (null == cF || cF > FF.length) && (cF = FF.length);
      for (var IF = 0, KF = new Array(cF); IF < cF; IF++) KF[IF] = FF[IF];
      return KF
    }

    function YF(FF, cF) {
      for (var IF = 0; IF < cF.length; IF++) {
        var KF = cF[IF];
        KF.enumerable = KF.enumerable || !1, KF.configurable = !0, "value" in KF && (KF.writable = !0), Object.defineProperty(FF, zF(KF.key), KF)
      }
    }

    function zF(FF) {
      var cF = function(FF, cF) {
        if ("object" != GF(FF) || !FF) return FF;
        var IF = FF[Symbol.toPrimitive];
        if (void 0 !== IF) {
          var KF = IF.call(FF, cF || "default");
          if ("object" != GF(KF)) return KF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === cF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == GF(cF) ? cF : cF + ""
    }
    var BF = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      JF = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      SF = /^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/,
      VF = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,
      tF = {
        cm: 96 / 2.54,
        mm: 96 / 25.4,
        pt: 96 / 72,
        pc: 16,
        in: 96,
        Q: 96 / 101.6,
        px: 1
      },
      RF = Object.keys(tF),
      pF = "NaN";
    var fF = function() {
      function FF(cF, IF) {
        ! function(FF, cF) {
          if (!(FF instanceof cF)) throw new TypeError("Cannot call a class as a function")
        }(this, FF), this.num = cF, this.unit = IF, this.num = cF, this.unit = IF, Number.isNaN(cF) && (this.unit = ""), "" === IF || SF.test(IF) || (this.num = NaN, this.unit = ""), RF.includes(IF) && (this.num = function(FF, cF) {
          return FF * tF[cF]
        }(cF, IF), this.unit = "px")
      }
      return cF = FF, KF = [{
        key: "parse",
        value: function(cF) {
          var IF, KF = kF(null !== (IF = VF.exec(cF)) && void 0 !== IF ? IF : [], 3),
            sF = KF[1],
            AF = KF[2];
          return new FF(parseFloat(sF), null !== AF && void 0 !== AF ? AF : "")
        }
      }], (IF = [{
        key: "add",
        value: function(cF) {
          return this.unit !== cF.unit ? new FF(NaN, "") : new FF(this.num + cF.num, this.unit)
        }
      }, {
        key: "subtract",
        value: function(cF) {
          return this.unit !== cF.unit ? new FF(NaN, "") : new FF(this.num - cF.num, this.unit)
        }
      }, {
        key: "multiply",
        value: function(cF) {
          return "" !== this.unit && "" !== cF.unit && this.unit !== cF.unit ? new FF(NaN, "") : new FF(this.num * cF.num, this.unit || cF.unit)
        }
      }, {
        key: "divide",
        value: function(cF) {
          return "" !== this.unit && "" !== cF.unit && this.unit !== cF.unit ? new FF(NaN, "") : new FF(this.num / cF.num, this.unit || cF.unit)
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
      }]) && YF(cF.prototype, IF), KF && YF(cF, KF), Object.defineProperty(cF, "prototype", {
        writable: !1
      }), cF;
      var cF, IF, KF
    }();

    function MF(FF) {
      if (FF.includes(pF)) return pF;
      for (var cF = FF; cF.includes("*") || cF.includes("/");) {
        var IF, KF = kF(null !== (IF = BF.exec(cF)) && void 0 !== IF ? IF : [], 4),
          sF = KF[1],
          AF = KF[2],
          uF = KF[3],
          iF = fF.parse(null !== sF && void 0 !== sF ? sF : ""),
          bF = fF.parse(null !== uF && void 0 !== uF ? uF : ""),
          oF = "*" === AF ? iF.multiply(bF) : iF.divide(bF);
        if (oF.isNaN()) return pF;
        cF = cF.replace(BF, oF.toString())
      }
      for (; cF.includes("+") || /.-\d+(?:\.\d+)?/.test(cF);) {
        var rF, GF = kF(null !== (rF = JF.exec(cF)) && void 0 !== rF ? rF : [], 4),
          QF = GF[1],
          YF = GF[2],
          zF = GF[3],
          SF = fF.parse(null !== QF && void 0 !== QF ? QF : ""),
          VF = fF.parse(null !== zF && void 0 !== zF ? zF : ""),
          tF = "+" === YF ? SF.add(VF) : SF.subtract(VF);
        if (tF.isNaN()) return pF;
        cF = cF.replace(JF, tF.toString())
      }
      return cF
    }
    var eF = /\(([^()]*)\)/;

    function DF(FF) {
      var cF = FF.replace(/\s+/g, "");
      return cF = function(FF) {
        for (var cF = FF; cF.includes("(");) {
          var IF = kF(eF.exec(cF), 2)[1];
          cF = cF.replace(eF, MF(IF))
        }
        return cF
      }(cF), cF = MF(cF)
    }

    function LF(FF) {
      var cF = function(FF) {
        try {
          return DF(FF)
        } catch (cF) {
          return pF
        }
      }(FF.slice(5, -1));
      return cF === pF ? "" : cF
    }
    var CF = ["x", "y", "lineHeight", "capHeight", "scaleToFit", "textAnchor", "verticalAnchor", "fill"],
      xF = ["dx", "dy", "angle", "className", "breakAll"];

    function aF() {
      return aF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var cF = 1; cF < arguments.length; cF++) {
          var IF = arguments[cF];
          for (var KF in IF) Object.prototype.hasOwnProperty.call(IF, KF) && (FF[KF] = IF[KF])
        }
        return FF
      }, aF.apply(this, arguments)
    }

    function qF(FF, cF) {
      if (null == FF) return {};
      var IF, KF, sF = function(FF, cF) {
        if (null == FF) return {};
        var IF = {};
        for (var KF in FF)
          if (Object.prototype.hasOwnProperty.call(FF, KF)) {
            if (cF.indexOf(KF) >= 0) continue;
            IF[KF] = FF[KF]
          } return IF
      }(FF, cF);
      if (Object.getOwnPropertySymbols) {
        var AF = Object.getOwnPropertySymbols(FF);
        for (KF = 0; KF < AF.length; KF++) IF = AF[KF], cF.indexOf(IF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, IF) && (sF[IF] = FF[IF])
      }
      return sF
    }

    function PF(FF, cF) {
      return function(FF) {
        if (Array.isArray(FF)) return FF
      }(FF) || function(FF, cF) {
        var IF = null == FF ? null : "undefined" != typeof Symbol && FF[Symbol.iterator] || FF["@@iterator"];
        if (null != IF) {
          var KF, sF, AF, uF, iF = [],
            bF = !0,
            oF = !1;
          try {
            if (AF = (IF = IF.call(FF)).next, 0 === cF) {
              if (Object(IF) !== IF) return;
              bF = !1
            } else
              for (; !(bF = (KF = AF.call(IF)).done) && (iF.push(KF.value), iF.length !== cF); bF = !0);
          } catch (FF) {
            oF = !0, sF = FF
          } finally {
            try {
              if (!bF && null != IF.return && (uF = IF.return(), Object(uF) !== uF)) return
            } finally {
              if (oF) throw sF
            }
          }
          return iF
        }
      }(FF, cF) || function(FF, cF) {
        if (!FF) return;
        if ("string" === typeof FF) return TF(FF, cF);
        var IF = Object.prototype.toString.call(FF).slice(8, -1);
        "Object" === IF && FF.constructor && (IF = FF.constructor.name);
        if ("Map" === IF || "Set" === IF) return Array.from(FF);
        if ("Arguments" === IF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(IF)) return TF(FF, cF)
      }(FF, cF) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function TF(FF, cF) {
      (null == cF || cF > FF.length) && (cF = FF.length);
      for (var IF = 0, KF = new Array(cF); IF < cF; IF++) KF[IF] = FF[IF];
      return KF
    }
    var dF = /[ \f\n\r\t\v\u2028\u2029]+/,
      XF = function(FF) {
        var cF = FF.children,
          IF = FF.breakAll,
          KF = FF.style;
        try {
          var sF = [];
          return AF()(cF) || (sF = IF ? cF.toString().split("") : cF.toString().split(dF)), {
            wordsWithComputedWidth: sF.map((function(FF) {
              return {
                word: FF,
                width: (0, rF.h)(FF, KF).width
              }
            })),
            spaceWidth: IF ? 0 : (0, rF.h)("\xa0", KF).width
          }
        } catch (uF) {
          return null
        }
      },
      yF = function(FF) {
        return [{
          words: AF()(FF) ? [] : FF.toString().split(dF)
        }]
      },
      lF = function(FF) {
        var cF = FF.width,
          IF = FF.scaleToFit,
          KF = FF.children,
          sF = FF.style,
          AF = FF.breakAll,
          uF = FF.maxLines;
        if ((cF || IF) && !bF.d.isSsr) {
          var oF = XF({
            breakAll: AF,
            children: KF,
            style: sF
          });
          return oF ? function(FF, cF, IF, KF, sF) {
            var AF = FF.maxLines,
              uF = FF.children,
              bF = FF.style,
              oF = FF.breakAll,
              rF = (0, iF.x)(AF),
              GF = uF,
              kF = function() {
                return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : []).reduce((function(FF, cF) {
                  var AF = cF.word,
                    uF = cF.width,
                    iF = FF[FF.length - 1];
                  if (iF && (null == KF || sF || iF.width + uF + IF < Number(KF))) iF.words.push(AF), iF.width += uF + IF;
                  else {
                    var bF = {
                      words: [AF],
                      width: uF
                    };
                    FF.push(bF)
                  }
                  return FF
                }), [])
              },
              QF = kF(cF);
            if (!rF) return QF;
            for (var YF, zF = function(FF) {
                var cF = GF.slice(0, FF),
                  IF = XF({
                    breakAll: oF,
                    style: bF,
                    children: cF + "\u2026"
                  }).wordsWithComputedWidth,
                  sF = kF(IF),
                  uF = sF.length > AF || function(FF) {
                    return FF.reduce((function(FF, cF) {
                      return FF.width > cF.width ? FF : cF
                    }))
                  }(sF).width > Number(KF);
                return [uF, sF]
              }, BF = 0, JF = GF.length - 1, SF = 0; BF <= JF && SF <= GF.length - 1;) {
              var VF = Math.floor((BF + JF) / 2),
                tF = PF(zF(VF - 1), 2),
                RF = tF[0],
                pF = tF[1],
                fF = PF(zF(VF), 1)[0];
              if (RF || fF || (BF = VF + 1), RF && fF && (JF = VF - 1), !RF && fF) {
                YF = pF;
                break
              }
              SF++
            }
            return YF || QF
          }({
            breakAll: AF,
            children: KF,
            maxLines: uF,
            style: sF
          }, oF.wordsWithComputedWidth, oF.spaceWidth, cF, IF) : yF(KF)
        }
        return yF(KF)
      },
      HF = "#808080",
      OF = function(FF) {
        var cF = FF.x,
          IF = void 0 === cF ? 0 : cF,
          sF = FF.y,
          AF = void 0 === sF ? 0 : sF,
          bF = FF.lineHeight,
          rF = void 0 === bF ? "1em" : bF,
          GF = FF.capHeight,
          kF = void 0 === GF ? "0.71em" : GF,
          QF = FF.scaleToFit,
          YF = void 0 !== QF && QF,
          zF = FF.textAnchor,
          BF = void 0 === zF ? "start" : zF,
          JF = FF.verticalAnchor,
          SF = void 0 === JF ? "end" : JF,
          VF = FF.fill,
          tF = void 0 === VF ? HF : VF,
          RF = qF(FF, CF),
          pF = (0, KF.useMemo)((function() {
            return lF({
              breakAll: RF.breakAll,
              children: RF.children,
              maxLines: RF.maxLines,
              scaleToFit: YF,
              style: RF.style,
              width: RF.width
            })
          }), [RF.breakAll, RF.children, RF.maxLines, YF, RF.style, RF.width]),
          fF = RF.dx,
          MF = RF.dy,
          eF = RF.angle,
          DF = RF.className,
          PF = RF.breakAll,
          TF = qF(RF, xF);
        if (!(0, iF.u)(IF) || !(0, iF.u)(AF)) return null;
        var dF, XF = IF + ((0, iF.x)(fF) ? fF : 0),
          yF = AF + ((0, iF.x)(MF) ? MF : 0);
        switch (SF) {
          case "start":
            dF = LF("calc(".concat(kF, ")"));
            break;
          case "middle":
            dF = LF("calc(".concat((pF.length - 1) / 2, " * -").concat(rF, " + (").concat(kF, " / 2))"));
            break;
          default:
            dF = LF("calc(".concat(pF.length - 1, " * -").concat(rF, ")"))
        }
        var OF = [];
        if (YF) {
          var UF = pF[0].width,
            hF = RF.width;
          OF.push("scale(".concat(((0, iF.x)(hF) ? hF / UF : 1) / UF, ")"))
        }
        return eF && OF.push("rotate(".concat(eF, ", ").concat(XF, ", ").concat(yF, ")")), OF.length && (TF.transform = OF.join(" ")), KF.createElement("text", aF({}, (0, oF.d)(TF, !0), {
          x: XF,
          y: yF,
          className: (0, uF.d)("recharts-text", DF),
          textAnchor: BF,
          fill: tF.includes("url") ? HF : tF
        }), pF.map((function(FF, cF) {
          var IF = FF.words.join(PF ? "" : " ");
          return KF.createElement("tspan", {
            x: XF,
            dy: 0 === cF ? dF : rF,
            key: "".concat(IF, "-").concat(cF)
          }, IF)
        })))
      }
  },
  7743: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => gF
    });
    var KF = IF(83),
      sF = IF(7270),
      AF = IF.n(sF),
      uF = IF(7169),
      iF = IF.n(uF),
      bF = IF(6798),
      oF = IF(6901);

    function rF(FF) {
      return rF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, rF(FF)
    }

    function GF() {
      return GF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var cF = 1; cF < arguments.length; cF++) {
          var IF = arguments[cF];
          for (var KF in IF) Object.prototype.hasOwnProperty.call(IF, KF) && (FF[KF] = IF[KF])
        }
        return FF
      }, GF.apply(this, arguments)
    }

    function kF(FF, cF) {
      return function(FF) {
        if (Array.isArray(FF)) return FF
      }(FF) || function(FF, cF) {
        var IF = null == FF ? null : "undefined" != typeof Symbol && FF[Symbol.iterator] || FF["@@iterator"];
        if (null != IF) {
          var KF, sF, AF, uF, iF = [],
            bF = !0,
            oF = !1;
          try {
            if (AF = (IF = IF.call(FF)).next, 0 === cF) {
              if (Object(IF) !== IF) return;
              bF = !1
            } else
              for (; !(bF = (KF = AF.call(IF)).done) && (iF.push(KF.value), iF.length !== cF); bF = !0);
          } catch (FF) {
            oF = !0, sF = FF
          } finally {
            try {
              if (!bF && null != IF.return && (uF = IF.return(), Object(uF) !== uF)) return
            } finally {
              if (oF) throw sF
            }
          }
          return iF
        }
      }(FF, cF) || function(FF, cF) {
        if (!FF) return;
        if ("string" === typeof FF) return QF(FF, cF);
        var IF = Object.prototype.toString.call(FF).slice(8, -1);
        "Object" === IF && FF.constructor && (IF = FF.constructor.name);
        if ("Map" === IF || "Set" === IF) return Array.from(FF);
        if ("Arguments" === IF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(IF)) return QF(FF, cF)
      }(FF, cF) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function QF(FF, cF) {
      (null == cF || cF > FF.length) && (cF = FF.length);
      for (var IF = 0, KF = new Array(cF); IF < cF; IF++) KF[IF] = FF[IF];
      return KF
    }

    function YF(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function zF(FF) {
      for (var cF = 1; cF < arguments.length; cF++) {
        var IF = null != arguments[cF] ? arguments[cF] : {};
        cF % 2 ? YF(Object(IF), !0).forEach((function(cF) {
          BF(FF, cF, IF[cF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : YF(Object(IF)).forEach((function(cF) {
          Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
        }))
      }
      return FF
    }

    function BF(FF, cF, IF) {
      return (cF = function(FF) {
        var cF = function(FF, cF) {
          if ("object" != rF(FF) || !FF) return FF;
          var IF = FF[Symbol.toPrimitive];
          if (void 0 !== IF) {
            var KF = IF.call(FF, cF || "default");
            if ("object" != rF(KF)) return KF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === cF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == rF(cF) ? cF : cF + ""
      }(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }

    function JF(FF) {
      return Array.isArray(FF) && (0, oF.u)(FF[0]) && (0, oF.u)(FF[1]) ? FF.join(" ~ ") : FF
    }
    var SF = function(FF) {
      var cF = FF.separator,
        IF = void 0 === cF ? " : " : cF,
        sF = FF.contentStyle,
        uF = void 0 === sF ? {} : sF,
        rF = FF.itemStyle,
        QF = void 0 === rF ? {} : rF,
        YF = FF.labelStyle,
        BF = void 0 === YF ? {} : YF,
        SF = FF.payload,
        VF = FF.formatter,
        tF = FF.itemSorter,
        RF = FF.wrapperClassName,
        pF = FF.labelClassName,
        fF = FF.label,
        MF = FF.labelFormatter,
        eF = FF.accessibilityLayer,
        DF = void 0 !== eF && eF,
        LF = zF({
          margin: 0,
          padding: 10,
          backgroundColor: "#fff",
          border: "1px solid #ccc",
          whiteSpace: "nowrap"
        }, uF),
        CF = zF({
          margin: 0
        }, BF),
        xF = !iF()(fF),
        aF = xF ? fF : "",
        qF = (0, bF.d)("recharts-default-tooltip", RF),
        PF = (0, bF.d)("recharts-tooltip-label", pF);
      xF && MF && void 0 !== SF && null !== SF && (aF = MF(fF, SF));
      var TF = DF ? {
        role: "status",
        "aria-live": "assertive"
      } : {};
      return KF.createElement("div", GF({
        className: qF,
        style: LF
      }, TF), KF.createElement("p", {
        className: PF,
        style: CF
      }, KF.isValidElement(aF) ? aF : "".concat(aF)), function() {
        if (SF && SF.length) {
          var FF = (tF ? AF()(SF, tF) : SF).map((function(FF, cF) {
            if ("none" === FF.type) return null;
            var sF = zF({
                display: "block",
                paddingTop: 4,
                paddingBottom: 4,
                color: FF.color || "#000"
              }, QF),
              AF = FF.formatter || VF || JF,
              uF = FF.value,
              iF = FF.name,
              bF = uF,
              rF = iF;
            if (AF && null != bF && null != rF) {
              var GF = AF(uF, iF, FF, cF, SF);
              if (Array.isArray(GF)) {
                var YF = kF(GF, 2);
                bF = YF[0], rF = YF[1]
              } else bF = GF
            }
            return KF.createElement("li", {
              className: "recharts-tooltip-item",
              key: "tooltip-item-".concat(cF),
              style: sF
            }, (0, oF.u)(rF) ? KF.createElement("span", {
              className: "recharts-tooltip-item-name"
            }, rF) : null, (0, oF.u)(rF) ? KF.createElement("span", {
              className: "recharts-tooltip-item-separator"
            }, IF) : null, KF.createElement("span", {
              className: "recharts-tooltip-item-value"
            }, bF), KF.createElement("span", {
              className: "recharts-tooltip-item-unit"
            }, FF.unit || ""))
          }));
          return KF.createElement("ul", {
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

    function VF(FF) {
      return VF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, VF(FF)
    }

    function tF(FF, cF, IF) {
      return (cF = function(FF) {
        var cF = function(FF, cF) {
          if ("object" != VF(FF) || !FF) return FF;
          var IF = FF[Symbol.toPrimitive];
          if (void 0 !== IF) {
            var KF = IF.call(FF, cF || "default");
            if ("object" != VF(KF)) return KF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === cF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == VF(cF) ? cF : cF + ""
      }(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }
    var RF = "recharts-tooltip-wrapper",
      pF = {
        visibility: "hidden"
      };

    function fF(FF) {
      var cF = FF.coordinate,
        IF = FF.translateX,
        KF = FF.translateY;
      return (0, bF.d)(RF, tF(tF(tF(tF({}, "".concat(RF, "-right"), (0, oF.x)(IF) && cF && (0, oF.x)(cF.x) && IF >= cF.x), "".concat(RF, "-left"), (0, oF.x)(IF) && cF && (0, oF.x)(cF.x) && IF < cF.x), "".concat(RF, "-bottom"), (0, oF.x)(KF) && cF && (0, oF.x)(cF.y) && KF >= cF.y), "".concat(RF, "-top"), (0, oF.x)(KF) && cF && (0, oF.x)(cF.y) && KF < cF.y))
    }

    function MF(FF) {
      var cF = FF.allowEscapeViewBox,
        IF = FF.coordinate,
        KF = FF.key,
        sF = FF.offsetTopLeft,
        AF = FF.position,
        uF = FF.reverseDirection,
        iF = FF.tooltipDimension,
        bF = FF.viewBox,
        rF = FF.viewBoxDimension;
      if (AF && (0, oF.x)(AF[KF])) return AF[KF];
      var GF = IF[KF] - iF - sF,
        kF = IF[KF] + sF;
      return cF[KF] ? uF[KF] ? GF : kF : uF[KF] ? GF < bF[KF] ? Math.max(kF, bF[KF]) : Math.max(GF, bF[KF]) : kF + iF > bF[KF] + rF ? Math.max(GF, bF[KF]) : Math.max(kF, bF[KF])
    }

    function eF(FF) {
      return eF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, eF(FF)
    }

    function DF(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function LF(FF) {
      for (var cF = 1; cF < arguments.length; cF++) {
        var IF = null != arguments[cF] ? arguments[cF] : {};
        cF % 2 ? DF(Object(IF), !0).forEach((function(cF) {
          TF(FF, cF, IF[cF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : DF(Object(IF)).forEach((function(cF) {
          Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
        }))
      }
      return FF
    }

    function CF(FF, cF) {
      for (var IF = 0; IF < cF.length; IF++) {
        var KF = cF[IF];
        KF.enumerable = KF.enumerable || !1, KF.configurable = !0, "value" in KF && (KF.writable = !0), Object.defineProperty(FF, dF(KF.key), KF)
      }
    }

    function xF(FF, cF, IF) {
      return cF = qF(cF),
        function(FF, cF) {
          if (cF && ("object" === eF(cF) || "function" === typeof cF)) return cF;
          if (void 0 !== cF) throw new TypeError("Derived constructors may only return object or undefined");
          return function(FF) {
            if (void 0 === FF) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return FF
          }(FF)
        }(FF, aF() ? Reflect.construct(cF, IF || [], qF(FF).constructor) : cF.apply(FF, IF))
    }

    function aF() {
      try {
        var FF = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (FF) {}
      return (aF = function() {
        return !!FF
      })()
    }

    function qF(FF) {
      return qF = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(FF) {
        return FF.__proto__ || Object.getPrototypeOf(FF)
      }, qF(FF)
    }

    function PF(FF, cF) {
      return PF = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(FF, cF) {
        return FF.__proto__ = cF, FF
      }, PF(FF, cF)
    }

    function TF(FF, cF, IF) {
      return (cF = dF(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }

    function dF(FF) {
      var cF = function(FF, cF) {
        if ("object" != eF(FF) || !FF) return FF;
        var IF = FF[Symbol.toPrimitive];
        if (void 0 !== IF) {
          var KF = IF.call(FF, cF || "default");
          if ("object" != eF(KF)) return KF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === cF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == eF(cF) ? cF : cF + ""
    }
    var XF = function(FF) {
        function cF() {
          var FF;
          ! function(FF, cF) {
            if (!(FF instanceof cF)) throw new TypeError("Cannot call a class as a function")
          }(this, cF);
          for (var IF = arguments.length, KF = new Array(IF), sF = 0; sF < IF; sF++) KF[sF] = arguments[sF];
          return TF(FF = xF(this, cF, [].concat(KF)), "state", {
            dismissed: !1,
            dismissedAtCoordinate: {
              x: 0,
              y: 0
            },
            lastBoundingBox: {
              width: -1,
              height: -1
            }
          }), TF(FF, "handleKeyDown", (function(cF) {
            var IF, KF, sF, AF;
            "Escape" === cF.key && FF.setState({
              dismissed: !0,
              dismissedAtCoordinate: {
                x: null !== (IF = null === (KF = FF.props.coordinate) || void 0 === KF ? void 0 : KF.x) && void 0 !== IF ? IF : 0,
                y: null !== (sF = null === (AF = FF.props.coordinate) || void 0 === AF ? void 0 : AF.y) && void 0 !== sF ? sF : 0
              }
            })
          })), FF
        }
        return function(FF, cF) {
          if ("function" !== typeof cF && null !== cF) throw new TypeError("Super expression must either be null or a function");
          FF.prototype = Object.create(cF && cF.prototype, {
            constructor: {
              value: FF,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(FF, "prototype", {
            writable: !1
          }), cF && PF(FF, cF)
        }(cF, FF), IF = cF, (sF = [{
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
            var FF, cF;
            this.props.active && this.updateBBox(), this.state.dismissed && ((null === (FF = this.props.coordinate) || void 0 === FF ? void 0 : FF.x) === this.state.dismissedAtCoordinate.x && (null === (cF = this.props.coordinate) || void 0 === cF ? void 0 : cF.y) === this.state.dismissedAtCoordinate.y || (this.state.dismissed = !1))
          }
        }, {
          key: "render",
          value: function() {
            var FF = this,
              cF = this.props,
              IF = cF.active,
              sF = cF.allowEscapeViewBox,
              AF = cF.animationDuration,
              uF = cF.animationEasing,
              iF = cF.children,
              bF = cF.coordinate,
              oF = cF.hasPayload,
              rF = cF.isAnimationActive,
              GF = cF.offset,
              kF = cF.position,
              QF = cF.reverseDirection,
              YF = cF.useTranslate3d,
              zF = cF.viewBox,
              BF = cF.wrapperStyle,
              JF = function(FF) {
                var cF, IF, KF = FF.allowEscapeViewBox,
                  sF = FF.coordinate,
                  AF = FF.offsetTopLeft,
                  uF = FF.position,
                  iF = FF.reverseDirection,
                  bF = FF.tooltipBox,
                  oF = FF.useTranslate3d,
                  rF = FF.viewBox;
                return {
                  cssProperties: bF.height > 0 && bF.width > 0 && sF ? function(FF) {
                    var cF = FF.translateX,
                      IF = FF.translateY;
                    return {
                      transform: FF.useTranslate3d ? "translate3d(".concat(cF, "px, ").concat(IF, "px, 0)") : "translate(".concat(cF, "px, ").concat(IF, "px)")
                    }
                  }({
                    translateX: cF = MF({
                      allowEscapeViewBox: KF,
                      coordinate: sF,
                      key: "x",
                      offsetTopLeft: AF,
                      position: uF,
                      reverseDirection: iF,
                      tooltipDimension: bF.width,
                      viewBox: rF,
                      viewBoxDimension: rF.width
                    }),
                    translateY: IF = MF({
                      allowEscapeViewBox: KF,
                      coordinate: sF,
                      key: "y",
                      offsetTopLeft: AF,
                      position: uF,
                      reverseDirection: iF,
                      tooltipDimension: bF.height,
                      viewBox: rF,
                      viewBoxDimension: rF.height
                    }),
                    useTranslate3d: oF
                  }) : pF,
                  cssClasses: fF({
                    translateX: cF,
                    translateY: IF,
                    coordinate: sF
                  })
                }
              }({
                allowEscapeViewBox: sF,
                coordinate: bF,
                offsetTopLeft: GF,
                position: kF,
                reverseDirection: QF,
                tooltipBox: this.state.lastBoundingBox,
                useTranslate3d: YF,
                viewBox: zF
              }),
              SF = JF.cssClasses,
              VF = JF.cssProperties,
              tF = LF(LF({
                transition: rF && IF ? "transform ".concat(AF, "ms ").concat(uF) : void 0
              }, VF), {}, {
                pointerEvents: "none",
                visibility: !this.state.dismissed && IF && oF ? "visible" : "hidden",
                position: "absolute",
                top: 0,
                left: 0
              }, BF);
            return KF.createElement("div", {
              tabIndex: -1,
              className: SF,
              style: tF,
              ref: function(cF) {
                FF.wrapperNode = cF
              }
            }, iF)
          }
        }]) && CF(IF.prototype, sF), AF && CF(IF, AF), Object.defineProperty(IF, "prototype", {
          writable: !1
        }), IF;
        var IF, sF, AF
      }(KF.PureComponent),
      yF = IF(7750),
      lF = IF(7755);

    function HF(FF) {
      return HF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, HF(FF)
    }

    function OF(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function UF(FF) {
      for (var cF = 1; cF < arguments.length; cF++) {
        var IF = null != arguments[cF] ? arguments[cF] : {};
        cF % 2 ? OF(Object(IF), !0).forEach((function(cF) {
          NF(FF, cF, IF[cF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : OF(Object(IF)).forEach((function(cF) {
          Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
        }))
      }
      return FF
    }

    function hF(FF, cF) {
      for (var IF = 0; IF < cF.length; IF++) {
        var KF = cF[IF];
        KF.enumerable = KF.enumerable || !1, KF.configurable = !0, "value" in KF && (KF.writable = !0), Object.defineProperty(FF, wF(KF.key), KF)
      }
    }

    function mF(FF, cF, IF) {
      return cF = ZF(cF),
        function(FF, cF) {
          if (cF && ("object" === HF(cF) || "function" === typeof cF)) return cF;
          if (void 0 !== cF) throw new TypeError("Derived constructors may only return object or undefined");
          return function(FF) {
            if (void 0 === FF) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return FF
          }(FF)
        }(FF, nF() ? Reflect.construct(cF, IF || [], ZF(FF).constructor) : cF.apply(FF, IF))
    }

    function nF() {
      try {
        var FF = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (FF) {}
      return (nF = function() {
        return !!FF
      })()
    }

    function ZF(FF) {
      return ZF = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(FF) {
        return FF.__proto__ || Object.getPrototypeOf(FF)
      }, ZF(FF)
    }

    function jF(FF, cF) {
      return jF = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(FF, cF) {
        return FF.__proto__ = cF, FF
      }, jF(FF, cF)
    }

    function NF(FF, cF, IF) {
      return (cF = wF(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }

    function wF(FF) {
      var cF = function(FF, cF) {
        if ("object" != HF(FF) || !FF) return FF;
        var IF = FF[Symbol.toPrimitive];
        if (void 0 !== IF) {
          var KF = IF.call(FF, cF || "default");
          if ("object" != HF(KF)) return KF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === cF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == HF(cF) ? cF : cF + ""
    }

    function EF(FF) {
      return FF.dataKey
    }
    var gF = function(FF) {
      function cF() {
        return function(FF, cF) {
          if (!(FF instanceof cF)) throw new TypeError("Cannot call a class as a function")
        }(this, cF), mF(this, cF, arguments)
      }
      return function(FF, cF) {
        if ("function" !== typeof cF && null !== cF) throw new TypeError("Super expression must either be null or a function");
        FF.prototype = Object.create(cF && cF.prototype, {
          constructor: {
            value: FF,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(FF, "prototype", {
          writable: !1
        }), cF && jF(FF, cF)
      }(cF, FF), IF = cF, (sF = [{
        key: "render",
        value: function() {
          var FF = this,
            cF = this.props,
            IF = cF.active,
            sF = cF.allowEscapeViewBox,
            AF = cF.animationDuration,
            uF = cF.animationEasing,
            iF = cF.content,
            bF = cF.coordinate,
            oF = cF.filterNull,
            rF = cF.isAnimationActive,
            GF = cF.offset,
            kF = cF.payload,
            QF = cF.payloadUniqBy,
            YF = cF.position,
            zF = cF.reverseDirection,
            BF = cF.useTranslate3d,
            JF = cF.viewBox,
            VF = cF.wrapperStyle,
            tF = null !== kF && void 0 !== kF ? kF : [];
          oF && tF.length && (tF = (0, lF.b)(kF.filter((function(cF) {
            return null != cF.value && (!0 !== cF.hide || FF.props.includeHidden)
          })), QF, EF));
          var RF = tF.length > 0;
          return KF.createElement(XF, {
            allowEscapeViewBox: sF,
            animationDuration: AF,
            animationEasing: uF,
            isAnimationActive: rF,
            active: IF,
            coordinate: bF,
            hasPayload: RF,
            offset: GF,
            position: YF,
            reverseDirection: zF,
            useTranslate3d: BF,
            viewBox: JF,
            wrapperStyle: VF
          }, function(FF, cF) {
            return KF.isValidElement(FF) ? KF.cloneElement(FF, cF) : "function" === typeof FF ? KF.createElement(FF, cF) : KF.createElement(SF, cF)
          }(iF, UF(UF({}, this.props), {}, {
            payload: tF
          })))
        }
      }]) && hF(IF.prototype, sF), AF && hF(IF, AF), Object.defineProperty(IF, "prototype", {
        writable: !1
      }), IF;
      var IF, sF, AF
    }(KF.PureComponent);
    NF(gF, "displayName", "Tooltip"), NF(gF, "defaultProps", {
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
      isAnimationActive: !yF.d.isSsr,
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
  7737: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => oF
    });
    var KF = IF(83),
      sF = IF(6798),
      AF = IF(7179),
      uF = ["children", "className"];

    function iF() {
      return iF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var cF = 1; cF < arguments.length; cF++) {
          var IF = arguments[cF];
          for (var KF in IF) Object.prototype.hasOwnProperty.call(IF, KF) && (FF[KF] = IF[KF])
        }
        return FF
      }, iF.apply(this, arguments)
    }

    function bF(FF, cF) {
      if (null == FF) return {};
      var IF, KF, sF = function(FF, cF) {
        if (null == FF) return {};
        var IF = {};
        for (var KF in FF)
          if (Object.prototype.hasOwnProperty.call(FF, KF)) {
            if (cF.indexOf(KF) >= 0) continue;
            IF[KF] = FF[KF]
          } return IF
      }(FF, cF);
      if (Object.getOwnPropertySymbols) {
        var AF = Object.getOwnPropertySymbols(FF);
        for (KF = 0; KF < AF.length; KF++) IF = AF[KF], cF.indexOf(IF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, IF) && (sF[IF] = FF[IF])
      }
      return sF
    }
    var oF = KF.forwardRef((function(FF, cF) {
      var IF = FF.children,
        oF = FF.className,
        rF = bF(FF, uF),
        GF = (0, sF.d)("recharts-layer", oF);
      return KF.createElement("g", iF({
        className: GF
      }, (0, AF.d)(rF, !0), {
        ref: cF
      }), IF)
    }))
  },
  7735: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => oF
    });
    var KF = IF(83),
      sF = IF(6798),
      AF = IF(7179),
      uF = ["children", "width", "height", "viewBox", "className", "style", "title", "desc"];

    function iF() {
      return iF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var cF = 1; cF < arguments.length; cF++) {
          var IF = arguments[cF];
          for (var KF in IF) Object.prototype.hasOwnProperty.call(IF, KF) && (FF[KF] = IF[KF])
        }
        return FF
      }, iF.apply(this, arguments)
    }

    function bF(FF, cF) {
      if (null == FF) return {};
      var IF, KF, sF = function(FF, cF) {
        if (null == FF) return {};
        var IF = {};
        for (var KF in FF)
          if (Object.prototype.hasOwnProperty.call(FF, KF)) {
            if (cF.indexOf(KF) >= 0) continue;
            IF[KF] = FF[KF]
          } return IF
      }(FF, cF);
      if (Object.getOwnPropertySymbols) {
        var AF = Object.getOwnPropertySymbols(FF);
        for (KF = 0; KF < AF.length; KF++) IF = AF[KF], cF.indexOf(IF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, IF) && (sF[IF] = FF[IF])
      }
      return sF
    }

    function oF(FF) {
      var cF = FF.children,
        IF = FF.width,
        oF = FF.height,
        rF = FF.viewBox,
        GF = FF.className,
        kF = FF.style,
        QF = FF.title,
        YF = FF.desc,
        zF = bF(FF, uF),
        BF = rF || {
          width: IF,
          height: oF,
          x: 0,
          y: 0
        },
        JF = (0, sF.d)("recharts-surface", GF);
      return KF.createElement("svg", iF({}, (0, AF.d)(zF, !0, "svg"), {
        className: JF,
        width: IF,
        height: oF,
        style: kF,
        viewBox: "".concat(BF.x, " ").concat(BF.y, " ").concat(BF.width, " ").concat(BF.height)
      }), KF.createElement("title", null, QF), KF.createElement("desc", null, YF), cF)
    }
  },
  8139: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => VF,
      f: () => pF,
      g: () => CF,
      k: () => LF,
      l: () => tF,
      p: () => DF,
      r: () => eF,
      s: () => RF,
      t: () => MF,
      w: () => fF
    });
    var KF = IF(83),
      sF = IF(7730),
      AF = IF(8146),
      uF = IF.n(AF),
      iF = IF(8060),
      bF = IF.n(iF),
      oF = IF(6961),
      rF = IF.n(oF)()((function(FF) {
        return {
          x: FF.left,
          y: FF.top,
          width: FF.width,
          height: FF.height
        }
      }), (function(FF) {
        return ["l", FF.left, "t", FF.top, "w", FF.width, "h", FF.height].join("")
      })),
      GF = IF(6901);
    var kF = (0, KF.createContext)(void 0),
      QF = (0, KF.createContext)(void 0),
      YF = (0, KF.createContext)(void 0),
      zF = (0, KF.createContext)({}),
      BF = (0, KF.createContext)(void 0),
      JF = (0, KF.createContext)(0),
      SF = (0, KF.createContext)(0),
      VF = function(FF) {
        var cF = FF.state,
          IF = cF.xAxisMap,
          sF = cF.yAxisMap,
          AF = cF.offset,
          uF = FF.clipPathId,
          iF = FF.children,
          bF = FF.width,
          oF = FF.height,
          GF = rF(AF);
        return KF.createElement(kF.Provider, {
          value: IF
        }, KF.createElement(QF.Provider, {
          value: sF
        }, KF.createElement(zF.Provider, {
          value: AF
        }, KF.createElement(YF.Provider, {
          value: GF
        }, KF.createElement(BF.Provider, {
          value: uF
        }, KF.createElement(JF.Provider, {
          value: oF
        }, KF.createElement(SF.Provider, {
          value: bF
        }, iF)))))))
      },
      tF = function() {
        return (0, KF.useContext)(BF)
      };
    var RF = function(FF) {
        var cF = (0, KF.useContext)(kF);
        null == cF && (0, sF.d)(!1);
        var IF = cF[FF];
        return null == IF && (0, sF.d)(!1), IF
      },
      pF = function() {
        var FF = (0, KF.useContext)(kF);
        return (0, GF.i)(FF)
      },
      fF = function() {
        var FF = (0, KF.useContext)(QF);
        return uF()(FF, (function(FF) {
          return bF()(FF.domain, Number.isFinite)
        })) || (0, GF.i)(FF)
      },
      MF = function(FF) {
        var cF = (0, KF.useContext)(QF);
        null == cF && (0, sF.d)(!1);
        var IF = cF[FF];
        return null == IF && (0, sF.d)(!1), IF
      },
      eF = function() {
        return (0, KF.useContext)(YF)
      },
      DF = function() {
        return (0, KF.useContext)(zF)
      },
      LF = function() {
        return (0, KF.useContext)(SF)
      },
      CF = function() {
        return (0, KF.useContext)(JF)
      }
  },
  8167: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => EF
    });
    var KF = IF(83);

    function sF() {}

    function AF(FF, cF, IF) {
      FF._context.bezierCurveTo((2 * FF._x0 + FF._x1) / 3, (2 * FF._y0 + FF._y1) / 3, (FF._x0 + 2 * FF._x1) / 3, (FF._y0 + 2 * FF._y1) / 3, (FF._x0 + 4 * FF._x1 + cF) / 6, (FF._y0 + 4 * FF._y1 + IF) / 6)
    }

    function uF(FF) {
      this._context = FF
    }

    function iF(FF) {
      this._context = FF
    }

    function bF(FF) {
      this._context = FF
    }
    uF.prototype = {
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
            AF(this, this._x1, this._y1);
          case 2:
            this._context.lineTo(this._x1, this._y1)
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(FF, cF) {
        switch (FF = +FF, cF = +cF, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(FF, cF) : this._context.moveTo(FF, cF);
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
          default:
            AF(this, FF, cF)
        }
        this._x0 = this._x1, this._x1 = FF, this._y0 = this._y1, this._y1 = cF
      }
    }, iF.prototype = {
      areaStart: sF,
      areaEnd: sF,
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
      point: function(FF, cF) {
        switch (FF = +FF, cF = +cF, this._point) {
          case 0:
            this._point = 1, this._x2 = FF, this._y2 = cF;
            break;
          case 1:
            this._point = 2, this._x3 = FF, this._y3 = cF;
            break;
          case 2:
            this._point = 3, this._x4 = FF, this._y4 = cF, this._context.moveTo((this._x0 + 4 * this._x1 + FF) / 6, (this._y0 + 4 * this._y1 + cF) / 6);
            break;
          default:
            AF(this, FF, cF)
        }
        this._x0 = this._x1, this._x1 = FF, this._y0 = this._y1, this._y1 = cF
      }
    }, bF.prototype = {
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
      point: function(FF, cF) {
        switch (FF = +FF, cF = +cF, this._point) {
          case 0:
            this._point = 1;
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3;
            var IF = (this._x0 + 4 * this._x1 + FF) / 6,
              KF = (this._y0 + 4 * this._y1 + cF) / 6;
            this._line ? this._context.lineTo(IF, KF) : this._context.moveTo(IF, KF);
            break;
          case 3:
            this._point = 4;
          default:
            AF(this, FF, cF)
        }
        this._x0 = this._x1, this._x1 = FF, this._y0 = this._y1, this._y1 = cF
      }
    };
    class oF {
      constructor(FF, cF) {
        this._context = FF, this._x = cF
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
      point(FF, cF) {
        switch (FF = +FF, cF = +cF, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(FF, cF) : this._context.moveTo(FF, cF);
            break;
          case 1:
            this._point = 2;
          default:
            this._x ? this._context.bezierCurveTo(this._x0 = (this._x0 + FF) / 2, this._y0, this._x0, cF, FF, cF) : this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + cF) / 2, FF, this._y0, FF, cF)
        }
        this._x0 = FF, this._y0 = cF
      }
    }

    function rF(FF) {
      this._context = FF
    }

    function GF(FF) {
      this._context = FF
    }

    function kF(FF) {
      return new GF(FF)
    }

    function QF(FF) {
      return FF < 0 ? -1 : 1
    }

    function YF(FF, cF, IF) {
      var KF = FF._x1 - FF._x0,
        sF = cF - FF._x1,
        AF = (FF._y1 - FF._y0) / (KF || sF < 0 && -0),
        uF = (IF - FF._y1) / (sF || KF < 0 && -0),
        iF = (AF * sF + uF * KF) / (KF + sF);
      return (QF(AF) + QF(uF)) * Math.min(Math.abs(AF), Math.abs(uF), .5 * Math.abs(iF)) || 0
    }

    function zF(FF, cF) {
      var IF = FF._x1 - FF._x0;
      return IF ? (3 * (FF._y1 - FF._y0) / IF - cF) / 2 : cF
    }

    function BF(FF, cF, IF) {
      var KF = FF._x0,
        sF = FF._y0,
        AF = FF._x1,
        uF = FF._y1,
        iF = (AF - KF) / 3;
      FF._context.bezierCurveTo(KF + iF, sF + iF * cF, AF - iF, uF - iF * IF, AF, uF)
    }

    function JF(FF) {
      this._context = FF
    }

    function SF(FF) {
      this._context = new VF(FF)
    }

    function VF(FF) {
      this._context = FF
    }

    function tF(FF) {
      this._context = FF
    }

    function RF(FF) {
      var cF, IF, KF = FF.length - 1,
        sF = new Array(KF),
        AF = new Array(KF),
        uF = new Array(KF);
      for (sF[0] = 0, AF[0] = 2, uF[0] = FF[0] + 2 * FF[1], cF = 1; cF < KF - 1; ++cF) sF[cF] = 1, AF[cF] = 4, uF[cF] = 4 * FF[cF] + 2 * FF[cF + 1];
      for (sF[KF - 1] = 2, AF[KF - 1] = 7, uF[KF - 1] = 8 * FF[KF - 1] + FF[KF], cF = 1; cF < KF; ++cF) IF = sF[cF] / AF[cF - 1], AF[cF] -= IF, uF[cF] -= IF * uF[cF - 1];
      for (sF[KF - 1] = uF[KF - 1] / AF[KF - 1], cF = KF - 2; cF >= 0; --cF) sF[cF] = (uF[cF] - sF[cF + 1]) / AF[cF];
      for (AF[KF - 1] = (FF[KF] + sF[KF - 1]) / 2, cF = 0; cF < KF - 1; ++cF) AF[cF] = 2 * FF[cF + 1] - sF[cF + 1];
      return [sF, AF]
    }

    function pF(FF, cF) {
      this._context = FF, this._t = cF
    }
    rF.prototype = {
      areaStart: sF,
      areaEnd: sF,
      lineStart: function() {
        this._point = 0
      },
      lineEnd: function() {
        this._point && this._context.closePath()
      },
      point: function(FF, cF) {
        FF = +FF, cF = +cF, this._point ? this._context.lineTo(FF, cF) : (this._point = 1, this._context.moveTo(FF, cF))
      }
    }, GF.prototype = {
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
      point: function(FF, cF) {
        switch (FF = +FF, cF = +cF, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(FF, cF) : this._context.moveTo(FF, cF);
            break;
          case 1:
            this._point = 2;
          default:
            this._context.lineTo(FF, cF)
        }
      }
    }, JF.prototype = {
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
            BF(this, this._t0, zF(this, this._t0))
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(FF, cF) {
        var IF = NaN;
        if (cF = +cF, (FF = +FF) !== this._x1 || cF !== this._y1) {
          switch (this._point) {
            case 0:
              this._point = 1, this._line ? this._context.lineTo(FF, cF) : this._context.moveTo(FF, cF);
              break;
            case 1:
              this._point = 2;
              break;
            case 2:
              this._point = 3, BF(this, zF(this, IF = YF(this, FF, cF)), IF);
              break;
            default:
              BF(this, this._t0, IF = YF(this, FF, cF))
          }
          this._x0 = this._x1, this._x1 = FF, this._y0 = this._y1, this._y1 = cF, this._t0 = IF
        }
      }
    }, (SF.prototype = Object.create(JF.prototype)).point = function(FF, cF) {
      JF.prototype.point.call(this, cF, FF)
    }, VF.prototype = {
      moveTo: function(FF, cF) {
        this._context.moveTo(cF, FF)
      },
      closePath: function() {
        this._context.closePath()
      },
      lineTo: function(FF, cF) {
        this._context.lineTo(cF, FF)
      },
      bezierCurveTo: function(FF, cF, IF, KF, sF, AF) {
        this._context.bezierCurveTo(cF, FF, KF, IF, AF, sF)
      }
    }, tF.prototype = {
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
          cF = this._y,
          IF = FF.length;
        if (IF)
          if (this._line ? this._context.lineTo(FF[0], cF[0]) : this._context.moveTo(FF[0], cF[0]), 2 === IF) this._context.lineTo(FF[1], cF[1]);
          else
            for (var KF = RF(FF), sF = RF(cF), AF = 0, uF = 1; uF < IF; ++AF, ++uF) this._context.bezierCurveTo(KF[0][AF], sF[0][AF], KF[1][AF], sF[1][AF], FF[uF], cF[uF]);
        (this._line || 0 !== this._line && 1 === IF) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null
      },
      point: function(FF, cF) {
        this._x.push(+FF), this._y.push(+cF)
      }
    }, pF.prototype = {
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
      point: function(FF, cF) {
        switch (FF = +FF, cF = +cF, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(FF, cF) : this._context.moveTo(FF, cF);
            break;
          case 1:
            this._point = 2;
          default:
            if (this._t <= 0) this._context.lineTo(this._x, cF), this._context.lineTo(FF, cF);
            else {
              var IF = this._x * (1 - this._t) + FF * this._t;
              this._context.lineTo(IF, this._y), this._context.lineTo(IF, cF)
            }
        }
        this._x = FF, this._y = cF
      }
    };
    var fF = IF(8023),
      MF = IF(7896),
      eF = IF(7902);

    function DF(FF) {
      return FF[0]
    }

    function LF(FF) {
      return FF[1]
    }

    function CF(FF, cF) {
      var IF = (0, MF.d)(!0),
        KF = null,
        sF = kF,
        AF = null,
        uF = (0, eF.b)(iF);

      function iF(iF) {
        var bF, oF, rF, GF = (iF = (0, fF.d)(iF)).length,
          kF = !1;
        for (null == KF && (AF = sF(rF = uF())), bF = 0; bF <= GF; ++bF) !(bF < GF && IF(oF = iF[bF], bF, iF)) === kF && ((kF = !kF) ? AF.lineStart() : AF.lineEnd()), kF && AF.point(+FF(oF, bF, iF), +cF(oF, bF, iF));
        if (rF) return AF = null, rF + "" || null
      }
      return FF = "function" === typeof FF ? FF : void 0 === FF ? DF : (0, MF.d)(FF), cF = "function" === typeof cF ? cF : void 0 === cF ? LF : (0, MF.d)(cF), iF.x = function(cF) {
        return arguments.length ? (FF = "function" === typeof cF ? cF : (0, MF.d)(+cF), iF) : FF
      }, iF.y = function(FF) {
        return arguments.length ? (cF = "function" === typeof FF ? FF : (0, MF.d)(+FF), iF) : cF
      }, iF.defined = function(FF) {
        return arguments.length ? (IF = "function" === typeof FF ? FF : (0, MF.d)(!!FF), iF) : IF
      }, iF.curve = function(FF) {
        return arguments.length ? (sF = FF, null != KF && (AF = sF(KF)), iF) : sF
      }, iF.context = function(FF) {
        return arguments.length ? (null == FF ? KF = AF = null : AF = sF(KF = FF), iF) : KF
      }, iF
    }

    function xF(FF, cF, IF) {
      var KF = null,
        sF = (0, MF.d)(!0),
        AF = null,
        uF = kF,
        iF = null,
        bF = (0, eF.b)(oF);

      function oF(oF) {
        var rF, GF, kF, QF, YF, zF = (oF = (0, fF.d)(oF)).length,
          BF = !1,
          JF = new Array(zF),
          SF = new Array(zF);
        for (null == AF && (iF = uF(YF = bF())), rF = 0; rF <= zF; ++rF) {
          if (!(rF < zF && sF(QF = oF[rF], rF, oF)) === BF)
            if (BF = !BF) GF = rF, iF.areaStart(), iF.lineStart();
            else {
              for (iF.lineEnd(), iF.lineStart(), kF = rF - 1; kF >= GF; --kF) iF.point(JF[kF], SF[kF]);
              iF.lineEnd(), iF.areaEnd()
            } BF && (JF[rF] = +FF(QF, rF, oF), SF[rF] = +cF(QF, rF, oF), iF.point(KF ? +KF(QF, rF, oF) : JF[rF], IF ? +IF(QF, rF, oF) : SF[rF]))
        }
        if (YF) return iF = null, YF + "" || null
      }

      function rF() {
        return CF().defined(sF).curve(uF).context(AF)
      }
      return FF = "function" === typeof FF ? FF : void 0 === FF ? DF : (0, MF.d)(+FF), cF = "function" === typeof cF ? cF : void 0 === cF ? (0, MF.d)(0) : (0, MF.d)(+cF), IF = "function" === typeof IF ? IF : void 0 === IF ? LF : (0, MF.d)(+IF), oF.x = function(cF) {
        return arguments.length ? (FF = "function" === typeof cF ? cF : (0, MF.d)(+cF), KF = null, oF) : FF
      }, oF.x0 = function(cF) {
        return arguments.length ? (FF = "function" === typeof cF ? cF : (0, MF.d)(+cF), oF) : FF
      }, oF.x1 = function(FF) {
        return arguments.length ? (KF = null == FF ? null : "function" === typeof FF ? FF : (0, MF.d)(+FF), oF) : KF
      }, oF.y = function(FF) {
        return arguments.length ? (cF = "function" === typeof FF ? FF : (0, MF.d)(+FF), IF = null, oF) : cF
      }, oF.y0 = function(FF) {
        return arguments.length ? (cF = "function" === typeof FF ? FF : (0, MF.d)(+FF), oF) : cF
      }, oF.y1 = function(FF) {
        return arguments.length ? (IF = null == FF ? null : "function" === typeof FF ? FF : (0, MF.d)(+FF), oF) : IF
      }, oF.lineX0 = oF.lineY0 = function() {
        return rF().x(FF).y(cF)
      }, oF.lineY1 = function() {
        return rF().x(FF).y(IF)
      }, oF.lineX1 = function() {
        return rF().x(KF).y(cF)
      }, oF.defined = function(FF) {
        return arguments.length ? (sF = "function" === typeof FF ? FF : (0, MF.d)(!!FF), oF) : sF
      }, oF.curve = function(FF) {
        return arguments.length ? (uF = FF, null != AF && (iF = uF(AF)), oF) : uF
      }, oF.context = function(FF) {
        return arguments.length ? (null == FF ? AF = iF = null : iF = uF(AF = FF), oF) : AF
      }, oF
    }
    var aF = IF(7837),
      qF = IF.n(aF),
      PF = IF(7015),
      TF = IF.n(PF),
      dF = IF(6798),
      XF = IF(7202),
      yF = IF(7179),
      lF = IF(6901);

    function HF(FF) {
      return HF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, HF(FF)
    }

    function OF() {
      return OF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var cF = 1; cF < arguments.length; cF++) {
          var IF = arguments[cF];
          for (var KF in IF) Object.prototype.hasOwnProperty.call(IF, KF) && (FF[KF] = IF[KF])
        }
        return FF
      }, OF.apply(this, arguments)
    }

    function UF(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function hF(FF) {
      for (var cF = 1; cF < arguments.length; cF++) {
        var IF = null != arguments[cF] ? arguments[cF] : {};
        cF % 2 ? UF(Object(IF), !0).forEach((function(cF) {
          mF(FF, cF, IF[cF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : UF(Object(IF)).forEach((function(cF) {
          Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
        }))
      }
      return FF
    }

    function mF(FF, cF, IF) {
      return (cF = function(FF) {
        var cF = function(FF, cF) {
          if ("object" != HF(FF) || !FF) return FF;
          var IF = FF[Symbol.toPrimitive];
          if (void 0 !== IF) {
            var KF = IF.call(FF, cF || "default");
            if ("object" != HF(KF)) return KF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === cF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == HF(cF) ? cF : cF + ""
      }(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }
    var nF = {
        curveBasisClosed: function(FF) {
          return new iF(FF)
        },
        curveBasisOpen: function(FF) {
          return new bF(FF)
        },
        curveBasis: function(FF) {
          return new uF(FF)
        },
        curveBumpX: function(FF) {
          return new oF(FF, !0)
        },
        curveBumpY: function(FF) {
          return new oF(FF, !1)
        },
        curveLinearClosed: function(FF) {
          return new rF(FF)
        },
        curveLinear: kF,
        curveMonotoneX: function(FF) {
          return new JF(FF)
        },
        curveMonotoneY: function(FF) {
          return new SF(FF)
        },
        curveNatural: function(FF) {
          return new tF(FF)
        },
        curveStep: function(FF) {
          return new pF(FF, .5)
        },
        curveStepAfter: function(FF) {
          return new pF(FF, 1)
        },
        curveStepBefore: function(FF) {
          return new pF(FF, 0)
        }
      },
      ZF = function(FF) {
        return FF.x === +FF.x && FF.y === +FF.y
      },
      jF = function(FF) {
        return FF.x
      },
      NF = function(FF) {
        return FF.y
      },
      wF = function(FF) {
        var cF, IF = FF.type,
          KF = void 0 === IF ? "linear" : IF,
          sF = FF.points,
          AF = void 0 === sF ? [] : sF,
          uF = FF.baseLine,
          iF = FF.layout,
          bF = FF.connectNulls,
          oF = void 0 !== bF && bF,
          rF = function(FF, cF) {
            if (TF()(FF)) return FF;
            var IF = "curve".concat(qF()(FF));
            return "curveMonotone" !== IF && "curveBump" !== IF || !cF ? nF[IF] || kF : nF["".concat(IF).concat("vertical" === cF ? "Y" : "X")]
          }(KF, iF),
          GF = oF ? AF.filter((function(FF) {
            return ZF(FF)
          })) : AF;
        if (Array.isArray(uF)) {
          var QF = oF ? uF.filter((function(FF) {
              return ZF(FF)
            })) : uF,
            YF = GF.map((function(FF, cF) {
              return hF(hF({}, FF), {}, {
                base: QF[cF]
              })
            }));
          return (cF = "vertical" === iF ? xF().y(NF).x1(jF).x0((function(FF) {
            return FF.base.x
          })) : xF().x(jF).y1(NF).y0((function(FF) {
            return FF.base.y
          }))).defined(ZF).curve(rF), cF(YF)
        }
        return (cF = "vertical" === iF && (0, lF.x)(uF) ? xF().y(NF).x1(jF).x0(uF) : (0, lF.x)(uF) ? xF().x(jF).y1(NF).y0(uF) : CF().x(jF).y(NF)).defined(ZF).curve(rF), cF(GF)
      },
      EF = function(FF) {
        var cF = FF.className,
          IF = FF.points,
          sF = FF.path,
          AF = FF.pathRef;
        if ((!IF || !IF.length) && !sF) return null;
        var uF = IF && IF.length ? wF(FF) : sF;
        return KF.createElement("path", OF({}, (0, yF.d)(FF, !1), (0, XF.l)(FF), {
          className: (0, dF.d)("recharts-curve", cF),
          d: uF,
          ref: AF
        }))
      }
  },
  7911: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => bF
    });
    var KF = IF(83),
      sF = IF(6798),
      AF = IF(7202),
      uF = IF(7179);

    function iF() {
      return iF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var cF = 1; cF < arguments.length; cF++) {
          var IF = arguments[cF];
          for (var KF in IF) Object.prototype.hasOwnProperty.call(IF, KF) && (FF[KF] = IF[KF])
        }
        return FF
      }, iF.apply(this, arguments)
    }
    var bF = function(FF) {
      var cF = FF.cx,
        IF = FF.cy,
        bF = FF.r,
        oF = FF.className,
        rF = (0, sF.d)("recharts-dot", oF);
      return cF === +cF && IF === +IF && bF === +bF ? KF.createElement("circle", iF({}, (0, uF.d)(FF, !1), (0, AF.l)(FF), {
        className: rF,
        cx: cF,
        cy: IF,
        r: bF
      })) : null
    }
  },
  7919: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => JF,
      f: () => zF
    });
    var KF = IF(83),
      sF = IF(6798),
      AF = IF(7924),
      uF = IF(7179);

    function iF(FF) {
      return iF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, iF(FF)
    }

    function bF() {
      return bF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var cF = 1; cF < arguments.length; cF++) {
          var IF = arguments[cF];
          for (var KF in IF) Object.prototype.hasOwnProperty.call(IF, KF) && (FF[KF] = IF[KF])
        }
        return FF
      }, bF.apply(this, arguments)
    }

    function oF(FF, cF) {
      return function(FF) {
        if (Array.isArray(FF)) return FF
      }(FF) || function(FF, cF) {
        var IF = null == FF ? null : "undefined" != typeof Symbol && FF[Symbol.iterator] || FF["@@iterator"];
        if (null != IF) {
          var KF, sF, AF, uF, iF = [],
            bF = !0,
            oF = !1;
          try {
            if (AF = (IF = IF.call(FF)).next, 0 === cF) {
              if (Object(IF) !== IF) return;
              bF = !1
            } else
              for (; !(bF = (KF = AF.call(IF)).done) && (iF.push(KF.value), iF.length !== cF); bF = !0);
          } catch (FF) {
            oF = !0, sF = FF
          } finally {
            try {
              if (!bF && null != IF.return && (uF = IF.return(), Object(uF) !== uF)) return
            } finally {
              if (oF) throw sF
            }
          }
          return iF
        }
      }(FF, cF) || function(FF, cF) {
        if (!FF) return;
        if ("string" === typeof FF) return rF(FF, cF);
        var IF = Object.prototype.toString.call(FF).slice(8, -1);
        "Object" === IF && FF.constructor && (IF = FF.constructor.name);
        if ("Map" === IF || "Set" === IF) return Array.from(FF);
        if ("Arguments" === IF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(IF)) return rF(FF, cF)
      }(FF, cF) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function rF(FF, cF) {
      (null == cF || cF > FF.length) && (cF = FF.length);
      for (var IF = 0, KF = new Array(cF); IF < cF; IF++) KF[IF] = FF[IF];
      return KF
    }

    function GF(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function kF(FF) {
      for (var cF = 1; cF < arguments.length; cF++) {
        var IF = null != arguments[cF] ? arguments[cF] : {};
        cF % 2 ? GF(Object(IF), !0).forEach((function(cF) {
          QF(FF, cF, IF[cF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : GF(Object(IF)).forEach((function(cF) {
          Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
        }))
      }
      return FF
    }

    function QF(FF, cF, IF) {
      return (cF = function(FF) {
        var cF = function(FF, cF) {
          if ("object" != iF(FF) || !FF) return FF;
          var IF = FF[Symbol.toPrimitive];
          if (void 0 !== IF) {
            var KF = IF.call(FF, cF || "default");
            if ("object" != iF(KF)) return KF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === cF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == iF(cF) ? cF : cF + ""
      }(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }
    var YF = function(FF, cF, IF, KF, sF) {
        var AF, uF = Math.min(Math.abs(IF) / 2, Math.abs(KF) / 2),
          iF = KF >= 0 ? 1 : -1,
          bF = IF >= 0 ? 1 : -1,
          oF = KF >= 0 && IF >= 0 || KF < 0 && IF < 0 ? 1 : 0;
        if (uF > 0 && sF instanceof Array) {
          for (var rF = [0, 0, 0, 0], GF = 0; GF < 4; GF++) rF[GF] = sF[GF] > uF ? uF : sF[GF];
          AF = "M".concat(FF, ",").concat(cF + iF * rF[0]), rF[0] > 0 && (AF += "A ".concat(rF[0], ",").concat(rF[0], ",0,0,").concat(oF, ",").concat(FF + bF * rF[0], ",").concat(cF)), AF += "L ".concat(FF + IF - bF * rF[1], ",").concat(cF), rF[1] > 0 && (AF += "A ".concat(rF[1], ",").concat(rF[1], ",0,0,").concat(oF, ",\n        ").concat(FF + IF, ",").concat(cF + iF * rF[1])), AF += "L ".concat(FF + IF, ",").concat(cF + KF - iF * rF[2]), rF[2] > 0 && (AF += "A ".concat(rF[2], ",").concat(rF[2], ",0,0,").concat(oF, ",\n        ").concat(FF + IF - bF * rF[2], ",").concat(cF + KF)), AF += "L ".concat(FF + bF * rF[3], ",").concat(cF + KF), rF[3] > 0 && (AF += "A ".concat(rF[3], ",").concat(rF[3], ",0,0,").concat(oF, ",\n        ").concat(FF, ",").concat(cF + KF - iF * rF[3])), AF += "Z"
        } else if (uF > 0 && sF === +sF && sF > 0) {
          var kF = Math.min(uF, sF);
          AF = "M ".concat(FF, ",").concat(cF + iF * kF, "\n            A ").concat(kF, ",").concat(kF, ",0,0,").concat(oF, ",").concat(FF + bF * kF, ",").concat(cF, "\n            L ").concat(FF + IF - bF * kF, ",").concat(cF, "\n            A ").concat(kF, ",").concat(kF, ",0,0,").concat(oF, ",").concat(FF + IF, ",").concat(cF + iF * kF, "\n            L ").concat(FF + IF, ",").concat(cF + KF - iF * kF, "\n            A ").concat(kF, ",").concat(kF, ",0,0,").concat(oF, ",").concat(FF + IF - bF * kF, ",").concat(cF + KF, "\n            L ").concat(FF + bF * kF, ",").concat(cF + KF, "\n            A ").concat(kF, ",").concat(kF, ",0,0,").concat(oF, ",").concat(FF, ",").concat(cF + KF - iF * kF, " Z")
        } else AF = "M ".concat(FF, ",").concat(cF, " h ").concat(IF, " v ").concat(KF, " h ").concat(-IF, " Z");
        return AF
      },
      zF = function(FF, cF) {
        if (!FF || !cF) return !1;
        var IF = FF.x,
          KF = FF.y,
          sF = cF.x,
          AF = cF.y,
          uF = cF.width,
          iF = cF.height;
        if (Math.abs(uF) > 0 && Math.abs(iF) > 0) {
          var bF = Math.min(sF, sF + uF),
            oF = Math.max(sF, sF + uF),
            rF = Math.min(AF, AF + iF),
            GF = Math.max(AF, AF + iF);
          return IF >= bF && IF <= oF && KF >= rF && KF <= GF
        }
        return !1
      },
      BF = {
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
      JF = function(FF) {
        var cF = kF(kF({}, BF), FF),
          IF = (0, KF.useRef)(),
          iF = oF((0, KF.useState)(-1), 2),
          rF = iF[0],
          GF = iF[1];
        (0, KF.useEffect)((function() {
          if (IF.current && IF.current.getTotalLength) try {
            var FF = IF.current.getTotalLength();
            FF && GF(FF)
          } catch (cF) {}
        }), []);
        var QF = cF.x,
          zF = cF.y,
          JF = cF.width,
          SF = cF.height,
          VF = cF.radius,
          tF = cF.className,
          RF = cF.animationEasing,
          pF = cF.animationDuration,
          fF = cF.animationBegin,
          MF = cF.isAnimationActive,
          eF = cF.isUpdateAnimationActive;
        if (QF !== +QF || zF !== +zF || JF !== +JF || SF !== +SF || 0 === JF || 0 === SF) return null;
        var DF = (0, sF.d)("recharts-rectangle", tF);
        return eF ? KF.createElement(AF.d, {
          canBegin: rF > 0,
          from: {
            width: JF,
            height: SF,
            x: QF,
            y: zF
          },
          to: {
            width: JF,
            height: SF,
            x: QF,
            y: zF
          },
          duration: pF,
          animationEasing: RF,
          isActive: eF
        }, (function(FF) {
          var sF = FF.width,
            iF = FF.height,
            oF = FF.x,
            GF = FF.y;
          return KF.createElement(AF.d, {
            canBegin: rF > 0,
            from: "0px ".concat(-1 === rF ? 1 : rF, "px"),
            to: "".concat(rF, "px 0px"),
            attributeName: "strokeDasharray",
            TG: fF,
            duration: pF,
            isActive: MF,
            easing: RF
          }, KF.createElement("path", bF({}, (0, uF.d)(cF, !0), {
            className: DF,
            d: YF(oF, GF, sF, iF, VF),
            ref: IF
          })))
        })) : KF.createElement("path", bF({}, (0, uF.d)(cF, !0), {
          className: DF,
          d: YF(QF, zF, JF, SF, VF)
        }))
      }
  },
  8116: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => BF
    });
    var KF = IF(83),
      sF = IF(6798),
      AF = IF(7179),
      uF = IF(8031),
      iF = IF(6901);

    function bF(FF) {
      return bF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, bF(FF)
    }

    function oF() {
      return oF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var cF = 1; cF < arguments.length; cF++) {
          var IF = arguments[cF];
          for (var KF in IF) Object.prototype.hasOwnProperty.call(IF, KF) && (FF[KF] = IF[KF])
        }
        return FF
      }, oF.apply(this, arguments)
    }

    function rF(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function GF(FF) {
      for (var cF = 1; cF < arguments.length; cF++) {
        var IF = null != arguments[cF] ? arguments[cF] : {};
        cF % 2 ? rF(Object(IF), !0).forEach((function(cF) {
          kF(FF, cF, IF[cF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : rF(Object(IF)).forEach((function(cF) {
          Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
        }))
      }
      return FF
    }

    function kF(FF, cF, IF) {
      return (cF = function(FF) {
        var cF = function(FF, cF) {
          if ("object" != bF(FF) || !FF) return FF;
          var IF = FF[Symbol.toPrimitive];
          if (void 0 !== IF) {
            var KF = IF.call(FF, cF || "default");
            if ("object" != bF(KF)) return KF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === cF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == bF(cF) ? cF : cF + ""
      }(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }
    var QF = function(FF) {
        var cF = FF.cx,
          IF = FF.cy,
          KF = FF.radius,
          sF = FF.angle,
          AF = FF.sign,
          iF = FF.isExternal,
          bF = FF.cornerRadius,
          oF = FF.cornerIsExternal,
          rF = bF * (iF ? 1 : -1) + KF,
          GF = Math.asin(bF / rF) / uF.b,
          kF = oF ? sF : sF + AF * GF,
          QF = oF ? sF - AF * GF : sF;
        return {
          center: (0, uF.g)(cF, IF, rF, kF),
          circleTangency: (0, uF.g)(cF, IF, KF, kF),
          lineTangency: (0, uF.g)(cF, IF, rF * Math.cos(GF * uF.b), QF),
          tG: GF
        }
      },
      YF = function(FF) {
        var cF = FF.cx,
          IF = FF.cy,
          KF = FF.innerRadius,
          sF = FF.outerRadius,
          AF = FF.startAngle,
          bF = function(FF, cF) {
            return (0, iF.D)(cF - FF) * Math.min(Math.abs(cF - FF), 359.999)
          }(AF, FF.endAngle),
          oF = AF + bF,
          rF = (0, uF.g)(cF, IF, sF, AF),
          GF = (0, uF.g)(cF, IF, sF, oF),
          kF = "M ".concat(rF.x, ",").concat(rF.y, "\n    A ").concat(sF, ",").concat(sF, ",0,\n    ").concat(+(Math.abs(bF) > 180), ",").concat(+(AF > oF), ",\n    ").concat(GF.x, ",").concat(GF.y, "\n  ");
        if (KF > 0) {
          var QF = (0, uF.g)(cF, IF, KF, AF),
            YF = (0, uF.g)(cF, IF, KF, oF);
          kF += "L ".concat(YF.x, ",").concat(YF.y, "\n            A ").concat(KF, ",").concat(KF, ",0,\n            ").concat(+(Math.abs(bF) > 180), ",").concat(+(AF <= oF), ",\n            ").concat(QF.x, ",").concat(QF.y, " Z")
        } else kF += "L ".concat(cF, ",").concat(IF, " Z");
        return kF
      },
      zF = {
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
      BF = function(FF) {
        var cF = GF(GF({}, zF), FF),
          IF = cF.cx,
          uF = cF.cy,
          bF = cF.innerRadius,
          rF = cF.outerRadius,
          kF = cF.cornerRadius,
          BF = cF.forceCornerRadius,
          JF = cF.cornerIsExternal,
          SF = cF.startAngle,
          VF = cF.endAngle,
          tF = cF.className;
        if (rF < bF || SF === VF) return null;
        var RF, pF = (0, sF.d)("recharts-sector", tF),
          fF = rF - bF,
          MF = (0, iF.m)(kF, fF, 0, !0);
        return RF = MF > 0 && Math.abs(SF - VF) < 360 ? function(FF) {
          var cF = FF.cx,
            IF = FF.cy,
            KF = FF.innerRadius,
            sF = FF.outerRadius,
            AF = FF.cornerRadius,
            uF = FF.forceCornerRadius,
            bF = FF.cornerIsExternal,
            oF = FF.startAngle,
            rF = FF.endAngle,
            GF = (0, iF.D)(rF - oF),
            kF = QF({
              cx: cF,
              cy: IF,
              radius: sF,
              angle: oF,
              sign: GF,
              cornerRadius: AF,
              cornerIsExternal: bF
            }),
            zF = kF.circleTangency,
            BF = kF.lineTangency,
            JF = kF.tG,
            SF = QF({
              cx: cF,
              cy: IF,
              radius: sF,
              angle: rF,
              sign: -GF,
              cornerRadius: AF,
              cornerIsExternal: bF
            }),
            VF = SF.circleTangency,
            tF = SF.lineTangency,
            RF = SF.tG,
            pF = bF ? Math.abs(oF - rF) : Math.abs(oF - rF) - JF - RF;
          if (pF < 0) return uF ? "M ".concat(BF.x, ",").concat(BF.y, "\n        a").concat(AF, ",").concat(AF, ",0,0,1,").concat(2 * AF, ",0\n        a").concat(AF, ",").concat(AF, ",0,0,1,").concat(2 * -AF, ",0\n      ") : YF({
            cx: cF,
            cy: IF,
            innerRadius: KF,
            outerRadius: sF,
            startAngle: oF,
            endAngle: rF
          });
          var fF = "M ".concat(BF.x, ",").concat(BF.y, "\n    A").concat(AF, ",").concat(AF, ",0,0,").concat(+(GF < 0), ",").concat(zF.x, ",").concat(zF.y, "\n    A").concat(sF, ",").concat(sF, ",0,").concat(+(pF > 180), ",").concat(+(GF < 0), ",").concat(VF.x, ",").concat(VF.y, "\n    A").concat(AF, ",").concat(AF, ",0,0,").concat(+(GF < 0), ",").concat(tF.x, ",").concat(tF.y, "\n  ");
          if (KF > 0) {
            var MF = QF({
                cx: cF,
                cy: IF,
                radius: KF,
                angle: oF,
                sign: GF,
                isExternal: !0,
                cornerRadius: AF,
                cornerIsExternal: bF
              }),
              eF = MF.circleTangency,
              DF = MF.lineTangency,
              LF = MF.tG,
              CF = QF({
                cx: cF,
                cy: IF,
                radius: KF,
                angle: rF,
                sign: -GF,
                isExternal: !0,
                cornerRadius: AF,
                cornerIsExternal: bF
              }),
              xF = CF.circleTangency,
              aF = CF.lineTangency,
              qF = CF.tG,
              PF = bF ? Math.abs(oF - rF) : Math.abs(oF - rF) - LF - qF;
            if (PF < 0 && 0 === AF) return "".concat(fF, "L").concat(cF, ",").concat(IF, "Z");
            fF += "L".concat(aF.x, ",").concat(aF.y, "\n      A").concat(AF, ",").concat(AF, ",0,0,").concat(+(GF < 0), ",").concat(xF.x, ",").concat(xF.y, "\n      A").concat(KF, ",").concat(KF, ",0,").concat(+(PF > 180), ",").concat(+(GF > 0), ",").concat(eF.x, ",").concat(eF.y, "\n      A").concat(AF, ",").concat(AF, ",0,0,").concat(+(GF < 0), ",").concat(DF.x, ",").concat(DF.y, "Z")
          } else fF += "L".concat(cF, ",").concat(IF, "Z");
          return fF
        }({
          cx: IF,
          cy: uF,
          innerRadius: bF,
          outerRadius: rF,
          cornerRadius: Math.min(MF, fF / 2),
          forceCornerRadius: BF,
          cornerIsExternal: JF,
          startAngle: SF,
          endAngle: VF
        }) : YF({
          cx: IF,
          cy: uF,
          innerRadius: bF,
          outerRadius: rF,
          startAngle: SF,
          endAngle: VF
        }), KF.createElement("path", oF({}, (0, AF.d)(cF, !0), {
          className: pF,
          d: RF,
          role: "img"
        }))
      }
  },
  7831: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => hF
    });
    var KF = IF(83),
      sF = IF(7837),
      AF = IF.n(sF);
    Math.abs, Math.atan2;
    const uF = Math.cos,
      iF = (Math.max, Math.min, Math.sin),
      bF = Math.sqrt,
      oF = Math.PI,
      rF = 2 * oF;
    const GF = {
        draw(FF, cF) {
          const IF = bF(cF / oF);
          FF.moveTo(IF, 0), FF.arc(0, 0, IF, 0, rF)
        }
      },
      kF = {
        draw(FF, cF) {
          const IF = bF(cF / 5) / 2;
          FF.moveTo(-3 * IF, -IF), FF.lineTo(-IF, -IF), FF.lineTo(-IF, -3 * IF), FF.lineTo(IF, -3 * IF), FF.lineTo(IF, -IF), FF.lineTo(3 * IF, -IF), FF.lineTo(3 * IF, IF), FF.lineTo(IF, IF), FF.lineTo(IF, 3 * IF), FF.lineTo(-IF, 3 * IF), FF.lineTo(-IF, IF), FF.lineTo(-3 * IF, IF), FF.closePath()
        }
      },
      QF = bF(1 / 3),
      YF = 2 * QF,
      zF = {
        draw(FF, cF) {
          const IF = bF(cF / YF),
            KF = IF * QF;
          FF.moveTo(0, -IF), FF.lineTo(KF, 0), FF.lineTo(0, IF), FF.lineTo(-KF, 0), FF.closePath()
        }
      },
      BF = {
        draw(FF, cF) {
          const IF = bF(cF),
            KF = -IF / 2;
          FF.rect(KF, KF, IF, IF)
        }
      },
      JF = iF(oF / 10) / iF(7 * oF / 10),
      SF = iF(rF / 10) * JF,
      VF = -uF(rF / 10) * JF,
      tF = {
        draw(FF, cF) {
          const IF = bF(.8908130915292852 * cF),
            KF = SF * IF,
            sF = VF * IF;
          FF.moveTo(0, -IF), FF.lineTo(KF, sF);
          for (let AF = 1; AF < 5; ++AF) {
            const cF = rF * AF / 5,
              bF = uF(cF),
              oF = iF(cF);
            FF.lineTo(oF * IF, -bF * IF), FF.lineTo(bF * KF - oF * sF, oF * KF + bF * sF)
          }
          FF.closePath()
        }
      },
      RF = bF(3),
      pF = {
        draw(FF, cF) {
          const IF = -bF(cF / (3 * RF));
          FF.moveTo(0, 2 * IF), FF.lineTo(-RF * IF, -IF), FF.lineTo(RF * IF, -IF), FF.closePath()
        }
      },
      fF = -.5,
      MF = bF(3) / 2,
      eF = 1 / bF(12),
      DF = 3 * (eF / 2 + 1),
      LF = {
        draw(FF, cF) {
          const IF = bF(cF / DF),
            KF = IF / 2,
            sF = IF * eF,
            AF = KF,
            uF = IF * eF + IF,
            iF = -AF,
            oF = uF;
          FF.moveTo(KF, sF), FF.lineTo(AF, uF), FF.lineTo(iF, oF), FF.lineTo(fF * KF - MF * sF, MF * KF + fF * sF), FF.lineTo(fF * AF - MF * uF, MF * AF + fF * uF), FF.lineTo(fF * iF - MF * oF, MF * iF + fF * oF), FF.lineTo(fF * KF + MF * sF, fF * sF - MF * KF), FF.lineTo(fF * AF + MF * uF, fF * uF - MF * AF), FF.lineTo(fF * iF + MF * oF, fF * oF - MF * iF), FF.closePath()
        }
      };
    var CF = IF(7896),
      xF = IF(7902);
    bF(3), bF(3);
    var aF = IF(6798),
      qF = IF(7179);

    function PF(FF) {
      return PF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, PF(FF)
    }
    var TF = ["type", "size", "sizeType"];

    function dF() {
      return dF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var cF = 1; cF < arguments.length; cF++) {
          var IF = arguments[cF];
          for (var KF in IF) Object.prototype.hasOwnProperty.call(IF, KF) && (FF[KF] = IF[KF])
        }
        return FF
      }, dF.apply(this, arguments)
    }

    function XF(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function yF(FF) {
      for (var cF = 1; cF < arguments.length; cF++) {
        var IF = null != arguments[cF] ? arguments[cF] : {};
        cF % 2 ? XF(Object(IF), !0).forEach((function(cF) {
          lF(FF, cF, IF[cF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : XF(Object(IF)).forEach((function(cF) {
          Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
        }))
      }
      return FF
    }

    function lF(FF, cF, IF) {
      return (cF = function(FF) {
        var cF = function(FF, cF) {
          if ("object" != PF(FF) || !FF) return FF;
          var IF = FF[Symbol.toPrimitive];
          if (void 0 !== IF) {
            var KF = IF.call(FF, cF || "default");
            if ("object" != PF(KF)) return KF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === cF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == PF(cF) ? cF : cF + ""
      }(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }

    function HF(FF, cF) {
      if (null == FF) return {};
      var IF, KF, sF = function(FF, cF) {
        if (null == FF) return {};
        var IF = {};
        for (var KF in FF)
          if (Object.prototype.hasOwnProperty.call(FF, KF)) {
            if (cF.indexOf(KF) >= 0) continue;
            IF[KF] = FF[KF]
          } return IF
      }(FF, cF);
      if (Object.getOwnPropertySymbols) {
        var AF = Object.getOwnPropertySymbols(FF);
        for (KF = 0; KF < AF.length; KF++) IF = AF[KF], cF.indexOf(IF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, IF) && (sF[IF] = FF[IF])
      }
      return sF
    }
    var OF = {
        symbolCircle: GF,
        symbolCross: kF,
        symbolDiamond: zF,
        symbolSquare: BF,
        symbolStar: tF,
        symbolTriangle: pF,
        symbolWye: LF
      },
      UF = Math.PI / 180,
      hF = function(FF) {
        var cF = FF.type,
          IF = void 0 === cF ? "circle" : cF,
          sF = FF.size,
          uF = void 0 === sF ? 64 : sF,
          iF = FF.sizeType,
          bF = void 0 === iF ? "area" : iF,
          oF = yF(yF({}, HF(FF, TF)), {}, {
            type: IF,
            size: uF,
            sizeType: bF
          }),
          rF = oF.className,
          kF = oF.cx,
          QF = oF.cy,
          YF = (0, qF.d)(oF, !0);
        return kF === +kF && QF === +QF && uF === +uF ? KF.createElement("path", dF({}, YF, {
          className: (0, aF.d)("recharts-symbols", rF),
          transform: "translate(".concat(kF, ", ").concat(QF, ")"),
          d: function() {
            var FF = function(FF) {
                var cF = "symbol".concat(AF()(FF));
                return OF[cF] || GF
              }(IF),
              cF = function(FF, cF) {
                let IF = null,
                  KF = (0, xF.b)(sF);

                function sF() {
                  let sF;
                  if (IF || (IF = sF = KF()), FF.apply(this, arguments).draw(IF, +cF.apply(this, arguments)), sF) return IF = null, sF + "" || null
                }
                return FF = "function" === typeof FF ? FF : (0, CF.d)(FF || GF), cF = "function" === typeof cF ? cF : (0, CF.d)(void 0 === cF ? 64 : +cF), sF.type = function(cF) {
                  return arguments.length ? (FF = "function" === typeof cF ? cF : (0, CF.d)(cF), sF) : FF
                }, sF.size = function(FF) {
                  return arguments.length ? (cF = "function" === typeof FF ? FF : (0, CF.d)(+FF), sF) : cF
                }, sF.context = function(FF) {
                  return arguments.length ? (IF = null == FF ? null : FF, sF) : IF
                }, sF
              }().type(FF).size(function(FF, cF, IF) {
                if ("area" === cF) return FF;
                switch (IF) {
                  case "cross":
                    return 5 * FF * FF / 9;
                  case "diamond":
                    return .5 * FF * FF / Math.sqrt(3);
                  case "square":
                    return FF * FF;
                  case "star":
                    var KF = 18 * UF;
                    return 1.25 * FF * FF * (Math.tan(KF) - Math.tan(2 * KF) * Math.pow(Math.tan(KF), 2));
                  case "triangle":
                    return Math.sqrt(3) * FF * FF / 4;
                  case "wye":
                    return (21 - 10 * Math.sqrt(3)) * FF * FF / 8;
                  default:
                    return Math.PI * FF * FF / 4
                }
              }(uF, bF, IF));
            return cF()
          }()
        })) : null
      };
    hF.registerSymbol = function(FF, cF) {
      OF["symbol".concat(AF()(FF))] = cF
    }
  },
  8101: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => lF,
      i: () => ZF,
      j: () => HF,
      n: () => OF,
      r: () => UF
    });
    var KF = IF(83),
      sF = IF(7015),
      AF = IF.n(sF),
      uF = IF(8104),
      iF = IF.n(uF),
      bF = IF(8112),
      oF = IF.n(bF),
      rF = IF(8004),
      GF = IF.n(rF),
      kF = IF(7919),
      QF = IF(6798),
      YF = IF(7924),
      zF = IF(7179);

    function BF(FF) {
      return BF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, BF(FF)
    }

    function JF() {
      return JF = Object.assign ? Object.assign.bind() : function(FF) {
        for (var cF = 1; cF < arguments.length; cF++) {
          var IF = arguments[cF];
          for (var KF in IF) Object.prototype.hasOwnProperty.call(IF, KF) && (FF[KF] = IF[KF])
        }
        return FF
      }, JF.apply(this, arguments)
    }

    function SF(FF, cF) {
      return function(FF) {
        if (Array.isArray(FF)) return FF
      }(FF) || function(FF, cF) {
        var IF = null == FF ? null : "undefined" != typeof Symbol && FF[Symbol.iterator] || FF["@@iterator"];
        if (null != IF) {
          var KF, sF, AF, uF, iF = [],
            bF = !0,
            oF = !1;
          try {
            if (AF = (IF = IF.call(FF)).next, 0 === cF) {
              if (Object(IF) !== IF) return;
              bF = !1
            } else
              for (; !(bF = (KF = AF.call(IF)).done) && (iF.push(KF.value), iF.length !== cF); bF = !0);
          } catch (FF) {
            oF = !0, sF = FF
          } finally {
            try {
              if (!bF && null != IF.return && (uF = IF.return(), Object(uF) !== uF)) return
            } finally {
              if (oF) throw sF
            }
          }
          return iF
        }
      }(FF, cF) || function(FF, cF) {
        if (!FF) return;
        if ("string" === typeof FF) return VF(FF, cF);
        var IF = Object.prototype.toString.call(FF).slice(8, -1);
        "Object" === IF && FF.constructor && (IF = FF.constructor.name);
        if ("Map" === IF || "Set" === IF) return Array.from(FF);
        if ("Arguments" === IF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(IF)) return VF(FF, cF)
      }(FF, cF) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function VF(FF, cF) {
      (null == cF || cF > FF.length) && (cF = FF.length);
      for (var IF = 0, KF = new Array(cF); IF < cF; IF++) KF[IF] = FF[IF];
      return KF
    }

    function tF(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function RF(FF) {
      for (var cF = 1; cF < arguments.length; cF++) {
        var IF = null != arguments[cF] ? arguments[cF] : {};
        cF % 2 ? tF(Object(IF), !0).forEach((function(cF) {
          pF(FF, cF, IF[cF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : tF(Object(IF)).forEach((function(cF) {
          Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
        }))
      }
      return FF
    }

    function pF(FF, cF, IF) {
      return (cF = function(FF) {
        var cF = function(FF, cF) {
          if ("object" != BF(FF) || !FF) return FF;
          var IF = FF[Symbol.toPrimitive];
          if (void 0 !== IF) {
            var KF = IF.call(FF, cF || "default");
            if ("object" != BF(KF)) return KF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === cF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == BF(cF) ? cF : cF + ""
      }(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }
    var fF = function(FF, cF, IF, KF, sF) {
        var AF, uF = IF - KF;
        return AF = "M ".concat(FF, ",").concat(cF), AF += "L ".concat(FF + IF, ",").concat(cF), AF += "L ".concat(FF + IF - uF / 2, ",").concat(cF + sF), AF += "L ".concat(FF + IF - uF / 2 - KF, ",").concat(cF + sF), AF += "L ".concat(FF, ",").concat(cF, " Z")
      },
      MF = {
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
      eF = function(FF) {
        var cF = RF(RF({}, MF), FF),
          IF = (0, KF.useRef)(),
          sF = SF((0, KF.useState)(-1), 2),
          AF = sF[0],
          uF = sF[1];
        (0, KF.useEffect)((function() {
          if (IF.current && IF.current.getTotalLength) try {
            var FF = IF.current.getTotalLength();
            FF && uF(FF)
          } catch (cF) {}
        }), []);
        var iF = cF.x,
          bF = cF.y,
          oF = cF.upperWidth,
          rF = cF.lowerWidth,
          GF = cF.height,
          kF = cF.className,
          BF = cF.animationEasing,
          VF = cF.animationDuration,
          tF = cF.animationBegin,
          pF = cF.isUpdateAnimationActive;
        if (iF !== +iF || bF !== +bF || oF !== +oF || rF !== +rF || GF !== +GF || 0 === oF && 0 === rF || 0 === GF) return null;
        var eF = (0, QF.d)("recharts-trapezoid", kF);
        return pF ? KF.createElement(YF.d, {
          canBegin: AF > 0,
          from: {
            upperWidth: 0,
            lowerWidth: 0,
            height: GF,
            x: iF,
            y: bF
          },
          to: {
            upperWidth: oF,
            lowerWidth: rF,
            height: GF,
            x: iF,
            y: bF
          },
          duration: VF,
          animationEasing: BF,
          isActive: pF
        }, (function(FF) {
          var sF = FF.upperWidth,
            uF = FF.lowerWidth,
            iF = FF.height,
            bF = FF.x,
            oF = FF.y;
          return KF.createElement(YF.d, {
            canBegin: AF > 0,
            from: "0px ".concat(-1 === AF ? 1 : AF, "px"),
            to: "".concat(AF, "px 0px"),
            attributeName: "strokeDasharray",
            TG: tF,
            duration: VF,
            easing: BF
          }, KF.createElement("path", JF({}, (0, zF.d)(cF, !0), {
            className: eF,
            d: fF(bF, oF, sF, uF, iF),
            ref: IF
          })))
        })) : KF.createElement("g", null, KF.createElement("path", JF({}, (0, zF.d)(cF, !0), {
          className: eF,
          d: fF(iF, bF, oF, rF, GF)
        })))
      },
      DF = IF(8116),
      LF = IF(7737),
      CF = IF(7831),
      xF = ["option", "shapeType", "propTransformer", "activeClassName", "isActive"];

    function aF(FF) {
      return aF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, aF(FF)
    }

    function qF(FF, cF) {
      if (null == FF) return {};
      var IF, KF, sF = function(FF, cF) {
        if (null == FF) return {};
        var IF = {};
        for (var KF in FF)
          if (Object.prototype.hasOwnProperty.call(FF, KF)) {
            if (cF.indexOf(KF) >= 0) continue;
            IF[KF] = FF[KF]
          } return IF
      }(FF, cF);
      if (Object.getOwnPropertySymbols) {
        var AF = Object.getOwnPropertySymbols(FF);
        for (KF = 0; KF < AF.length; KF++) IF = AF[KF], cF.indexOf(IF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, IF) && (sF[IF] = FF[IF])
      }
      return sF
    }

    function PF(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function TF(FF) {
      for (var cF = 1; cF < arguments.length; cF++) {
        var IF = null != arguments[cF] ? arguments[cF] : {};
        cF % 2 ? PF(Object(IF), !0).forEach((function(cF) {
          dF(FF, cF, IF[cF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : PF(Object(IF)).forEach((function(cF) {
          Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
        }))
      }
      return FF
    }

    function dF(FF, cF, IF) {
      return (cF = function(FF) {
        var cF = function(FF, cF) {
          if ("object" != aF(FF) || !FF) return FF;
          var IF = FF[Symbol.toPrimitive];
          if (void 0 !== IF) {
            var KF = IF.call(FF, cF || "default");
            if ("object" != aF(KF)) return KF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === cF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == aF(cF) ? cF : cF + ""
      }(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }

    function XF(FF, cF) {
      return TF(TF({}, cF), FF)
    }

    function yF(FF) {
      var cF = FF.shapeType,
        IF = FF.elementProps;
      switch (cF) {
        case "rectangle":
          return KF.createElement(kF.b, IF);
        case "trapezoid":
          return KF.createElement(eF, IF);
        case "sector":
          return KF.createElement(DF.b, IF);
        case "symbols":
          if (function(FF) {
              return "symbols" === FF
            }(cF)) return KF.createElement(CF.c, IF);
          break;
        default:
          return null
      }
    }

    function lF(FF) {
      var cF, IF = FF.option,
        sF = FF.shapeType,
        uF = FF.propTransformer,
        bF = void 0 === uF ? XF : uF,
        rF = FF.activeClassName,
        GF = void 0 === rF ? "recharts-active-shape" : rF,
        kF = FF.isActive,
        QF = qF(FF, xF);
      if ((0, KF.isValidElement)(IF)) cF = (0, KF.cloneElement)(IF, TF(TF({}, QF), function(FF) {
        return (0, KF.isValidElement)(FF) ? FF.props : FF
      }(IF)));
      else if (AF()(IF)) cF = IF(QF);
      else if (iF()(IF) && !oF()(IF)) {
        var YF = bF(IF, QF);
        cF = KF.createElement(yF, {
          shapeType: sF,
          elementProps: YF
        })
      } else {
        var zF = QF;
        cF = KF.createElement(yF, {
          shapeType: sF,
          elementProps: zF
        })
      }
      return kF ? KF.createElement(LF.d, {
        className: GF
      }, cF) : cF
    }

    function HF(FF, cF) {
      return null != cF && "trapezoids" in FF.props
    }

    function OF(FF, cF) {
      return null != cF && "sectors" in FF.props
    }

    function UF(FF, cF) {
      return null != cF && "points" in FF.props
    }

    function hF(FF, cF) {
      var IF, KF, sF = FF.x === (null === cF || void 0 === cF || null === (IF = cF.labelViewBox) || void 0 === IF ? void 0 : IF.x) || FF.x === cF.x,
        AF = FF.y === (null === cF || void 0 === cF || null === (KF = cF.labelViewBox) || void 0 === KF ? void 0 : KF.y) || FF.y === cF.y;
      return sF && AF
    }

    function mF(FF, cF) {
      var IF = FF.endAngle === cF.endAngle,
        KF = FF.startAngle === cF.startAngle;
      return IF && KF
    }

    function nF(FF, cF) {
      var IF = FF.x === cF.x,
        KF = FF.y === cF.y,
        sF = FF.z === cF.z;
      return IF && KF && sF
    }

    function ZF(FF) {
      var cF = FF.activeTooltipItem,
        IF = FF.graphicalItem,
        KF = FF.itemData,
        sF = function(FF, cF) {
          var IF;
          return HF(FF, cF) ? IF = "trapezoids" : OF(FF, cF) ? IF = "sectors" : UF(FF, cF) && (IF = "points"), IF
        }(IF, cF),
        AF = function(FF, cF) {
          var IF, KF;
          return HF(FF, cF) ? null === (IF = cF.tooltipPayload) || void 0 === IF || null === (IF = IF[0]) || void 0 === IF || null === (IF = IF.payload) || void 0 === IF ? void 0 : IF.payload : OF(FF, cF) ? null === (KF = cF.tooltipPayload) || void 0 === KF || null === (KF = KF[0]) || void 0 === KF || null === (KF = KF.payload) || void 0 === KF ? void 0 : KF.payload : UF(FF, cF) ? cF.payload : {}
        }(IF, cF),
        uF = KF.filter((function(FF, KF) {
          var uF = GF()(AF, FF),
            iF = IF.props[sF].filter((function(FF) {
              var KF = function(FF, cF) {
                var IF;
                return HF(FF, cF) ? IF = hF : OF(FF, cF) ? IF = mF : UF(FF, cF) && (IF = nF), IF
              }(IF, cF);
              return KF(FF, cF)
            })),
            bF = IF.props[sF].indexOf(iF[iF.length - 1]);
          return uF && KF === bF
        }));
      return KF.indexOf(uF[uF.length - 1])
    }
  },
  8047: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => RF,
      h: () => JF,
      k: () => pF,
      l: () => VF,
      o: () => SF
    });
    var KF = IF(8049),
      sF = IF.n(KF),
      AF = IF(8060),
      uF = IF.n(AF),
      iF = IF(7938),
      bF = IF(7179),
      oF = IF(6901),
      rF = IF(8079);

    function GF(FF) {
      return GF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, GF(FF)
    }

    function kF(FF, cF) {
      for (var IF = 0; IF < cF.length; IF++) {
        var KF = cF[IF];
        KF.enumerable = KF.enumerable || !1, KF.configurable = !0, "value" in KF && (KF.writable = !0), Object.defineProperty(FF, BF(KF.key), KF)
      }
    }

    function QF(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function YF(FF) {
      for (var cF = 1; cF < arguments.length; cF++) {
        var IF = null != arguments[cF] ? arguments[cF] : {};
        cF % 2 ? QF(Object(IF), !0).forEach((function(cF) {
          zF(FF, cF, IF[cF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : QF(Object(IF)).forEach((function(cF) {
          Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
        }))
      }
      return FF
    }

    function zF(FF, cF, IF) {
      return (cF = BF(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }

    function BF(FF) {
      var cF = function(FF, cF) {
        if ("object" != GF(FF) || !FF) return FF;
        var IF = FF[Symbol.toPrimitive];
        if (void 0 !== IF) {
          var KF = IF.call(FF, cF || "default");
          if ("object" != GF(KF)) return KF;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === cF ? String : Number)(FF)
      }(FF, "string");
      return "symbol" == GF(cF) ? cF : cF + ""
    }
    var JF = function(FF, cF, IF, KF, sF) {
        var AF = FF.width,
          uF = FF.height,
          GF = FF.layout,
          kF = FF.children,
          QF = Object.keys(cF),
          BF = {
            left: IF.left,
            leftMirror: IF.left,
            right: AF - IF.right,
            rightMirror: AF - IF.right,
            top: IF.top,
            topMirror: IF.top,
            bottom: uF - IF.bottom,
            bottomMirror: uF - IF.bottom
          },
          JF = !!(0, bF.j)(kF, rF.d);
        return QF.reduce((function(AF, uF) {
          var bF, rF, kF, QF, SF, VF = cF[uF],
            tF = VF.orientation,
            RF = VF.domain,
            pF = VF.padding,
            fF = void 0 === pF ? {} : pF,
            MF = VF.mirror,
            eF = VF.reversed,
            DF = "".concat(tF).concat(MF ? "Mirror" : "");
          if ("number" === VF.type && ("gap" === VF.padding || "no-gap" === VF.padding)) {
            var LF = RF[1] - RF[0],
              CF = 1 / 0,
              xF = VF.categoricalDomain.sort(oF.d);
            if (xF.forEach((function(FF, cF) {
                cF > 0 && (CF = Math.min((FF || 0) - (xF[cF - 1] || 0), CF))
              })), Number.isFinite(CF)) {
              var aF = CF / LF,
                qF = "vertical" === VF.layout ? IF.height : IF.width;
              if ("gap" === VF.padding && (bF = aF * qF / 2), "no-gap" === VF.padding) {
                var PF = (0, oF.m)(FF.barCategoryGap, aF * qF),
                  TF = aF * qF / 2;
                bF = TF - PF - (TF - PF) / qF * PF
              }
            }
          }
          rF = "xAxis" === KF ? [IF.left + (fF.left || 0) + (bF || 0), IF.left + IF.width - (fF.right || 0) - (bF || 0)] : "yAxis" === KF ? "horizontal" === GF ? [IF.top + IF.height - (fF.bottom || 0), IF.top + (fF.top || 0)] : [IF.top + (fF.top || 0) + (bF || 0), IF.top + IF.height - (fF.bottom || 0) - (bF || 0)] : VF.range, eF && (rF = [rF[1], rF[0]]);
          var dF = (0, iF.fb)(VF, sF, JF),
            XF = dF.scale,
            yF = dF.realScaleType;
          XF.domain(RF).range(rF), (0, iF.f)(XF);
          var lF = (0, iF.U)(XF, YF(YF({}, VF), {}, {
            realScaleType: yF
          }));
          "xAxis" === KF ? (SF = "top" === tF && !MF || "bottom" === tF && MF, kF = IF.left, QF = BF[DF] - SF * VF.height) : "yAxis" === KF && (SF = "left" === tF && !MF || "right" === tF && MF, kF = BF[DF] - SF * VF.width, QF = IF.top);
          var HF = YF(YF(YF({}, VF), lF), {}, {
            realScaleType: yF,
            x: kF,
            y: QF,
            scale: XF,
            width: "xAxis" === KF ? IF.width : VF.width,
            height: "yAxis" === KF ? IF.height : VF.height
          });
          return HF.bandSize = (0, iF.k)(HF, lF), VF.hide || "xAxis" !== KF ? VF.hide || (BF[DF] += (SF ? -1 : 1) * HF.width) : BF[DF] += (SF ? -1 : 1) * HF.height, YF(YF({}, AF), {}, zF({}, uF, HF))
        }), {})
      },
      SF = function(FF, cF) {
        var IF = FF.x,
          KF = FF.y,
          sF = cF.x,
          AF = cF.y;
        return {
          x: Math.min(IF, sF),
          y: Math.min(KF, AF),
          width: Math.abs(sF - IF),
          height: Math.abs(AF - KF)
        }
      },
      VF = function(FF) {
        var cF = FF.x1,
          IF = FF.y1,
          KF = FF.x2,
          sF = FF.y2;
        return SF({
          x: cF,
          y: IF
        }, {
          x: KF,
          y: sF
        })
      },
      tF = function() {
        function FF(cF) {
          ! function(FF, cF) {
            if (!(FF instanceof cF)) throw new TypeError("Cannot call a class as a function")
          }(this, FF), this.scale = cF
        }
        return cF = FF, IF = [{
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
            var cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              IF = cF.bandAware,
              KF = cF.position;
            if (void 0 !== FF) {
              if (KF) switch (KF) {
                case "start":
                default:
                  return this.scale(FF);
                case "middle":
                  var sF = this.bandwidth ? this.bandwidth() / 2 : 0;
                  return this.scale(FF) + sF;
                case "end":
                  var AF = this.bandwidth ? this.bandwidth() : 0;
                  return this.scale(FF) + AF
              }
              if (IF) {
                var uF = this.bandwidth ? this.bandwidth() / 2 : 0;
                return this.scale(FF) + uF
              }
              return this.scale(FF)
            }
          }
        }, {
          key: "isInRange",
          value: function(FF) {
            var cF = this.range(),
              IF = cF[0],
              KF = cF[cF.length - 1];
            return IF <= KF ? FF >= IF && FF <= KF : FF >= KF && FF <= IF
          }
        }], KF = [{
          key: "create",
          value: function(cF) {
            return new FF(cF)
          }
        }], IF && kF(cF.prototype, IF), KF && kF(cF, KF), Object.defineProperty(cF, "prototype", {
          writable: !1
        }), cF;
        var cF, IF, KF
      }();
    zF(tF, "EPS", 1e-4);
    var RF = function(FF) {
      var cF = Object.keys(FF).reduce((function(cF, IF) {
        return YF(YF({}, cF), {}, zF({}, IF, tF.create(FF[IF])))
      }), {});
      return YF(YF({}, cF), {}, {
        apply: function(FF) {
          var IF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            KF = IF.bandAware,
            AF = IF.position;
          return sF()(FF, (function(FF, IF) {
            return cF[IF].apply(FF, {
              bandAware: KF,
              position: AF
            })
          }))
        },
        isInRange: function(FF) {
          return uF()(FF, (function(FF, IF) {
            return cF[IF].isInRange(FF)
          }))
        }
      })
    };
    var pF = function(FF) {
      var cF = FF.width,
        IF = FF.height,
        KF = function(FF) {
          return (FF % 180 + 180) % 180
        }(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0),
        sF = KF * Math.PI / 180,
        AF = Math.atan(IF / cF),
        uF = sF > AF && sF < Math.PI - AF ? IF / Math.sin(sF) : cF / Math.cos(sF);
      return Math.abs(uF)
    }
  },
  7938: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => Tu,
      d: () => xu,
      f: () => Zu,
      h: () => hu,
      i: () => ju,
      k: () => ii,
      l: () => Pu,
      o: () => qu,
      s: () => ci,
      v: () => Fi,
      x: () => vu,
      z: () => Hu,
      B: () => Cu,
      D: () => yu,
      H: () => Ki,
      J: () => au,
      L: () => gu,
      P: () => Ii,
      Q: () => Ou,
      U: () => Wu,
      V: () => oi,
      Y: () => Lu,
      $: () => lu,
      ab: () => bi,
      cb: () => Xu,
      fb: () => mu,
      jb: () => ui,
      kb: () => Nu
    });
    var KF = {};
    IF.r(KF), IF.d(KF, {
      scaleBand: () => sF.b,
      scaleDiverging: () => rA,
      scaleDivergingLog: () => GA,
      scaleDivergingPow: () => QA,
      scaleDivergingSqrt: () => YA,
      scaleDivergingSymlog: () => kA,
      scaleIdentity: () => wc,
      scaleImplicit: () => oI.h,
      scaleLinear: () => Nc,
      scaleLog: () => sI,
      scaleOrdinal: () => oI.e,
      scalePoint: () => sF.c,
      scalePow: () => YI,
      scaleQuantile: () => DI,
      scaleQuantize: () => LI,
      scaleRadial: () => JI,
      scaleSequential: () => KA,
      scaleSequentialLog: () => sA,
      scaleSequentialPow: () => uA,
      scaleSequentialQuantile: () => bA,
      scaleSequentialSqrt: () => iA,
      scaleSequentialSymlog: () => AA,
      scaleSqrt: () => zI,
      scaleSymlog: () => bI,
      scaleThreshold: () => CI,
      scaleTime: () => vs,
      scaleUtc: () => FA,
      tickFormat: () => Zc
    });
    var sF = IF(7940);
    const AF = Math.sqrt(50),
      uF = Math.sqrt(10),
      iF = Math.sqrt(2);

    function bF(FF, cF, IF) {
      const KF = (cF - FF) / Math.max(0, IF),
        sF = Math.floor(Math.log10(KF)),
        oF = KF / Math.pow(10, sF),
        rF = oF >= AF ? 10 : oF >= uF ? 5 : oF >= iF ? 2 : 1;
      let GF, kF, QF;
      return sF < 0 ? (QF = Math.pow(10, -sF) / rF, GF = Math.round(FF * QF), kF = Math.round(cF * QF), GF / QF < FF && ++GF, kF / QF > cF && --kF, QF = -QF) : (QF = Math.pow(10, sF) * rF, GF = Math.round(FF / QF), kF = Math.round(cF / QF), GF * QF < FF && ++GF, kF * QF > cF && --kF), kF < GF && .5 <= IF && IF < 2 ? bF(FF, cF, 2 * IF) : [GF, kF, QF]
    }

    function oF(FF, cF, IF) {
      if (!((IF = +IF) > 0)) return [];
      if ((FF = +FF) === (cF = +cF)) return [FF];
      const KF = cF < FF,
        [sF, AF, uF] = KF ? bF(cF, FF, IF) : bF(FF, cF, IF);
      if (!(AF >= sF)) return [];
      const iF = AF - sF + 1,
        oF = new Array(iF);
      if (KF)
        if (uF < 0)
          for (let bF = 0; bF < iF; ++bF) oF[bF] = (AF - bF) / -uF;
        else
          for (let bF = 0; bF < iF; ++bF) oF[bF] = (AF - bF) * uF;
      else if (uF < 0)
        for (let bF = 0; bF < iF; ++bF) oF[bF] = (sF + bF) / -uF;
      else
        for (let bF = 0; bF < iF; ++bF) oF[bF] = (sF + bF) * uF;
      return oF
    }

    function rF(FF, cF, IF) {
      return bF(FF = +FF, cF = +cF, IF = +IF)[2]
    }

    function GF(FF, cF, IF) {
      IF = +IF;
      const KF = (cF = +cF) < (FF = +FF),
        sF = KF ? rF(cF, FF, IF) : rF(FF, cF, IF);
      return (KF ? -1 : 1) * (sF < 0 ? 1 / -sF : sF)
    }

    function kF(FF, cF) {
      return null == FF || null == cF ? NaN : FF < cF ? -1 : FF > cF ? 1 : FF >= cF ? 0 : NaN
    }

    function QF(FF, cF) {
      return null == FF || null == cF ? NaN : cF < FF ? -1 : cF > FF ? 1 : cF >= FF ? 0 : NaN
    }

    function YF(FF) {
      let cF, IF, KF;

      function sF(FF, KF) {
        let sF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          AF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FF.length;
        if (sF < AF) {
          if (0 !== cF(KF, KF)) return AF;
          do {
            const cF = sF + AF >>> 1;
            IF(FF[cF], KF) < 0 ? sF = cF + 1 : AF = cF
          } while (sF < AF)
        }
        return sF
      }
      return 2 !== FF.length ? (cF = kF, IF = (cF, IF) => kF(FF(cF), IF), KF = (cF, IF) => FF(cF) - IF) : (cF = FF === kF || FF === QF ? FF : zF, IF = FF, KF = FF), {
        left: sF,
        center: function(FF, cF) {
          let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
          const AF = sF(FF, cF, IF, (arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FF.length) - 1);
          return AF > IF && KF(FF[AF - 1], cF) > -KF(FF[AF], cF) ? AF - 1 : AF
        },
        right: function(FF, KF) {
          let sF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            AF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FF.length;
          if (sF < AF) {
            if (0 !== cF(KF, KF)) return AF;
            do {
              const cF = sF + AF >>> 1;
              IF(FF[cF], KF) <= 0 ? sF = cF + 1 : AF = cF
            } while (sF < AF)
          }
          return sF
        }
      }
    }

    function zF() {
      return 0
    }

    function BF(FF) {
      return null === FF ? NaN : +FF
    }
    const JF = YF(kF),
      SF = JF.right,
      VF = (JF.left, YF(BF).center, SF);

    function tF(FF, cF, IF) {
      FF.prototype = cF.prototype = IF, IF.constructor = FF
    }

    function RF(FF, cF) {
      var IF = Object.create(FF.prototype);
      for (var KF in cF) IF[KF] = cF[KF];
      return IF
    }

    function pF() {}
    var fF = .7,
      MF = 1 / fF,
      eF = "\\s*([+-]?\\d+)\\s*",
      DF = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",
      LF = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",
      CF = /^#([0-9a-f]{3,8})$/,
      xF = new RegExp(`^rgb\\(${eF},${eF},${eF}\\)$`),
      aF = new RegExp(`^rgb\\(${LF},${LF},${LF}\\)$`),
      qF = new RegExp(`^rgba\\(${eF},${eF},${eF},${DF}\\)$`),
      PF = new RegExp(`^rgba\\(${LF},${LF},${LF},${DF}\\)$`),
      TF = new RegExp(`^hsl\\(${DF},${LF},${LF}\\)$`),
      dF = new RegExp(`^hsla\\(${DF},${LF},${LF},${DF}\\)$`),
      XF = {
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

    function yF() {
      return this.rgb().formatHex()
    }

    function lF() {
      return this.rgb().formatRgb()
    }

    function HF(FF) {
      var cF, IF;
      return FF = (FF + "").trim().toLowerCase(), (cF = CF.exec(FF)) ? (IF = cF[1].length, cF = parseInt(cF[1], 16), 6 === IF ? OF(cF) : 3 === IF ? new mF(cF >> 8 & 15 | cF >> 4 & 240, cF >> 4 & 15 | 240 & cF, (15 & cF) << 4 | 15 & cF, 1) : 8 === IF ? UF(cF >> 24 & 255, cF >> 16 & 255, cF >> 8 & 255, (255 & cF) / 255) : 4 === IF ? UF(cF >> 12 & 15 | cF >> 8 & 240, cF >> 8 & 15 | cF >> 4 & 240, cF >> 4 & 15 | 240 & cF, ((15 & cF) << 4 | 15 & cF) / 255) : null) : (cF = xF.exec(FF)) ? new mF(cF[1], cF[2], cF[3], 1) : (cF = aF.exec(FF)) ? new mF(255 * cF[1] / 100, 255 * cF[2] / 100, 255 * cF[3] / 100, 1) : (cF = qF.exec(FF)) ? UF(cF[1], cF[2], cF[3], cF[4]) : (cF = PF.exec(FF)) ? UF(255 * cF[1] / 100, 255 * cF[2] / 100, 255 * cF[3] / 100, cF[4]) : (cF = TF.exec(FF)) ? EF(cF[1], cF[2] / 100, cF[3] / 100, 1) : (cF = dF.exec(FF)) ? EF(cF[1], cF[2] / 100, cF[3] / 100, cF[4]) : XF.hasOwnProperty(FF) ? OF(XF[FF]) : "transparent" === FF ? new mF(NaN, NaN, NaN, 0) : null
    }

    function OF(FF) {
      return new mF(FF >> 16 & 255, FF >> 8 & 255, 255 & FF, 1)
    }

    function UF(FF, cF, IF, KF) {
      return KF <= 0 && (FF = cF = IF = NaN), new mF(FF, cF, IF, KF)
    }

    function hF(FF, cF, IF, KF) {
      return 1 === arguments.length ? ((sF = FF) instanceof pF || (sF = HF(sF)), sF ? new mF((sF = sF.rgb()).r, sF.g, sF.b, sF.opacity) : new mF) : new mF(FF, cF, IF, null == KF ? 1 : KF);
      var sF
    }

    function mF(FF, cF, IF, KF) {
      this.r = +FF, this.g = +cF, this.b = +IF, this.opacity = +KF
    }

    function nF() {
      return `#${wF(this.r)}${wF(this.g)}${wF(this.b)}`
    }

    function ZF() {
      const FF = jF(this.opacity);
      return `${1===FF?"rgb(":"rgba("}${NF(this.r)}, ${NF(this.g)}, ${NF(this.b)}${1===FF?")":`, ${FF})`}`
    }

    function jF(FF) {
      return isNaN(FF) ? 1 : Math.max(0, Math.min(1, FF))
    }

    function NF(FF) {
      return Math.max(0, Math.min(255, Math.round(FF) || 0))
    }

    function wF(FF) {
      return ((FF = NF(FF)) < 16 ? "0" : "") + FF.toString(16)
    }

    function EF(FF, cF, IF, KF) {
      return KF <= 0 ? FF = cF = IF = NaN : IF <= 0 || IF >= 1 ? FF = cF = NaN : cF <= 0 && (FF = NaN), new WF(FF, cF, IF, KF)
    }

    function gF(FF) {
      if (FF instanceof WF) return new WF(FF.h, FF.s, FF.l, FF.opacity);
      if (FF instanceof pF || (FF = HF(FF)), !FF) return new WF;
      if (FF instanceof WF) return FF;
      var cF = (FF = FF.rgb()).r / 255,
        IF = FF.g / 255,
        KF = FF.b / 255,
        sF = Math.min(cF, IF, KF),
        AF = Math.max(cF, IF, KF),
        uF = NaN,
        iF = AF - sF,
        bF = (AF + sF) / 2;
      return iF ? (uF = cF === AF ? (IF - KF) / iF + 6 * (IF < KF) : IF === AF ? (KF - cF) / iF + 2 : (cF - IF) / iF + 4, iF /= bF < .5 ? AF + sF : 2 - AF - sF, uF *= 60) : iF = bF > 0 && bF < 1 ? 0 : uF, new WF(uF, iF, bF, FF.opacity)
    }

    function WF(FF, cF, IF, KF) {
      this.h = +FF, this.s = +cF, this.l = +IF, this.opacity = +KF
    }

    function vF(FF) {
      return (FF = (FF || 0) % 360) < 0 ? FF + 360 : FF
    }

    function Fc(FF) {
      return Math.max(0, Math.min(1, FF || 0))
    }

    function cc(FF, cF, IF) {
      return 255 * (FF < 60 ? cF + (IF - cF) * FF / 60 : FF < 180 ? IF : FF < 240 ? cF + (IF - cF) * (240 - FF) / 60 : cF)
    }

    function Ic(FF, cF, IF, KF, sF) {
      var AF = FF * FF,
        uF = AF * FF;
      return ((1 - 3 * FF + 3 * AF - uF) * cF + (4 - 6 * AF + 3 * uF) * IF + (1 + 3 * FF + 3 * AF - 3 * uF) * KF + uF * sF) / 6
    }
    tF(pF, HF, {
      copy(FF) {
        return Object.assign(new this.constructor, this, FF)
      },
      displayable() {
        return this.rgb().displayable()
      },
      hex: yF,
      formatHex: yF,
      formatHex8: function() {
        return this.rgb().formatHex8()
      },
      formatHsl: function() {
        return gF(this).formatHsl()
      },
      formatRgb: lF,
      toString: lF
    }), tF(mF, hF, RF(pF, {
      brighter(FF) {
        return FF = null == FF ? MF : Math.pow(MF, FF), new mF(this.r * FF, this.g * FF, this.b * FF, this.opacity)
      },
      darker(FF) {
        return FF = null == FF ? fF : Math.pow(fF, FF), new mF(this.r * FF, this.g * FF, this.b * FF, this.opacity)
      },
      rgb() {
        return this
      },
      clamp() {
        return new mF(NF(this.r), NF(this.g), NF(this.b), jF(this.opacity))
      },
      displayable() {
        return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1
      },
      hex: nF,
      formatHex: nF,
      formatHex8: function() {
        return `#${wF(this.r)}${wF(this.g)}${wF(this.b)}${wF(255*(isNaN(this.opacity)?1:this.opacity))}`
      },
      formatRgb: ZF,
      toString: ZF
    })), tF(WF, (function(FF, cF, IF, KF) {
      return 1 === arguments.length ? gF(FF) : new WF(FF, cF, IF, null == KF ? 1 : KF)
    }), RF(pF, {
      brighter(FF) {
        return FF = null == FF ? MF : Math.pow(MF, FF), new WF(this.h, this.s, this.l * FF, this.opacity)
      },
      darker(FF) {
        return FF = null == FF ? fF : Math.pow(fF, FF), new WF(this.h, this.s, this.l * FF, this.opacity)
      },
      rgb() {
        var FF = this.h % 360 + 360 * (this.h < 0),
          cF = isNaN(FF) || isNaN(this.s) ? 0 : this.s,
          IF = this.l,
          KF = IF + (IF < .5 ? IF : 1 - IF) * cF,
          sF = 2 * IF - KF;
        return new mF(cc(FF >= 240 ? FF - 240 : FF + 120, sF, KF), cc(FF, sF, KF), cc(FF < 120 ? FF + 240 : FF - 120, sF, KF), this.opacity)
      },
      clamp() {
        return new WF(vF(this.h), Fc(this.s), Fc(this.l), jF(this.opacity))
      },
      displayable() {
        return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1
      },
      formatHsl() {
        const FF = jF(this.opacity);
        return `${1===FF?"hsl(":"hsla("}${vF(this.h)}, ${100*Fc(this.s)}%, ${100*Fc(this.l)}%${1===FF?")":`, ${FF})`}`
      }
    }));
    const Kc = FF => () => FF;

    function sc(FF, cF) {
      return function(IF) {
        return FF + IF * cF
      }
    }

    function Ac(FF) {
      return 1 === (FF = +FF) ? uc : function(cF, IF) {
        return IF - cF ? function(FF, cF, IF) {
          return FF = Math.pow(FF, IF), cF = Math.pow(cF, IF) - FF, IF = 1 / IF,
            function(KF) {
              return Math.pow(FF + KF * cF, IF)
            }
        }(cF, IF, FF) : Kc(isNaN(cF) ? IF : cF)
      }
    }

    function uc(FF, cF) {
      var IF = cF - FF;
      return IF ? sc(FF, IF) : Kc(isNaN(FF) ? cF : FF)
    }
    const ic = function FF(cF) {
      var IF = Ac(cF);

      function KF(FF, cF) {
        var KF = IF((FF = hF(FF)).r, (cF = hF(cF)).r),
          sF = IF(FF.g, cF.g),
          AF = IF(FF.b, cF.b),
          uF = uc(FF.opacity, cF.opacity);
        return function(cF) {
          return FF.r = KF(cF), FF.g = sF(cF), FF.b = AF(cF), FF.opacity = uF(cF), FF + ""
        }
      }
      return KF.gamma = FF, KF
    }(1);

    function bc(FF) {
      return function(cF) {
        var IF, KF, sF = cF.length,
          AF = new Array(sF),
          uF = new Array(sF),
          iF = new Array(sF);
        for (IF = 0; IF < sF; ++IF) KF = hF(cF[IF]), AF[IF] = KF.r || 0, uF[IF] = KF.g || 0, iF[IF] = KF.b || 0;
        return AF = FF(AF), uF = FF(uF), iF = FF(iF), KF.opacity = 1,
          function(FF) {
            return KF.r = AF(FF), KF.g = uF(FF), KF.b = iF(FF), KF + ""
          }
      }
    }
    bc((function(FF) {
      var cF = FF.length - 1;
      return function(IF) {
        var KF = IF <= 0 ? IF = 0 : IF >= 1 ? (IF = 1, cF - 1) : Math.floor(IF * cF),
          sF = FF[KF],
          AF = FF[KF + 1],
          uF = KF > 0 ? FF[KF - 1] : 2 * sF - AF,
          iF = KF < cF - 1 ? FF[KF + 2] : 2 * AF - sF;
        return Ic((IF - KF / cF) * cF, uF, sF, AF, iF)
      }
    })), bc((function(FF) {
      var cF = FF.length;
      return function(IF) {
        var KF = Math.floor(((IF %= 1) < 0 ? ++IF : IF) * cF),
          sF = FF[(KF + cF - 1) % cF],
          AF = FF[KF % cF],
          uF = FF[(KF + 1) % cF],
          iF = FF[(KF + 2) % cF];
        return Ic((IF - KF / cF) * cF, sF, AF, uF, iF)
      }
    }));

    function oc(FF, cF) {
      var IF, KF = cF ? cF.length : 0,
        sF = FF ? Math.min(KF, FF.length) : 0,
        AF = new Array(sF),
        uF = new Array(KF);
      for (IF = 0; IF < sF; ++IF) AF[IF] = Jc(FF[IF], cF[IF]);
      for (; IF < KF; ++IF) uF[IF] = cF[IF];
      return function(FF) {
        for (IF = 0; IF < sF; ++IF) uF[IF] = AF[IF](FF);
        return uF
      }
    }

    function rc(FF, cF) {
      var IF = new Date;
      return FF = +FF, cF = +cF,
        function(KF) {
          return IF.setTime(FF * (1 - KF) + cF * KF), IF
        }
    }

    function Gc(FF, cF) {
      return FF = +FF, cF = +cF,
        function(IF) {
          return FF * (1 - IF) + cF * IF
        }
    }

    function kc(FF, cF) {
      var IF, KF = {},
        sF = {};
      for (IF in null !== FF && "object" === typeof FF || (FF = {}), null !== cF && "object" === typeof cF || (cF = {}), cF) IF in FF ? KF[IF] = Jc(FF[IF], cF[IF]) : sF[IF] = cF[IF];
      return function(FF) {
        for (IF in KF) sF[IF] = KF[IF](FF);
        return sF
      }
    }
    var Qc = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
      Yc = new RegExp(Qc.source, "g");

    function zc(FF, cF) {
      var IF, KF, sF, AF = Qc.lastIndex = Yc.lastIndex = 0,
        uF = -1,
        iF = [],
        bF = [];
      for (FF += "", cF += "";
        (IF = Qc.exec(FF)) && (KF = Yc.exec(cF));)(sF = KF.index) > AF && (sF = cF.slice(AF, sF), iF[uF] ? iF[uF] += sF : iF[++uF] = sF), (IF = IF[0]) === (KF = KF[0]) ? iF[uF] ? iF[uF] += KF : iF[++uF] = KF : (iF[++uF] = null, bF.push({
        i: uF,
        x: Gc(IF, KF)
      })), AF = Yc.lastIndex;
      return AF < cF.length && (sF = cF.slice(AF), iF[uF] ? iF[uF] += sF : iF[++uF] = sF), iF.length < 2 ? bF[0] ? function(FF) {
        return function(cF) {
          return FF(cF) + ""
        }
      }(bF[0].x) : function(FF) {
        return function() {
          return FF
        }
      }(cF) : (cF = bF.length, function(FF) {
        for (var IF, KF = 0; KF < cF; ++KF) iF[(IF = bF[KF]).i] = IF.x(FF);
        return iF.join("")
      })
    }

    function Bc(FF, cF) {
      cF || (cF = []);
      var IF, KF = FF ? Math.min(cF.length, FF.length) : 0,
        sF = cF.slice();
      return function(AF) {
        for (IF = 0; IF < KF; ++IF) sF[IF] = FF[IF] * (1 - AF) + cF[IF] * AF;
        return sF
      }
    }

    function Jc(FF, cF) {
      var IF, KF, sF = typeof cF;
      return null == cF || "boolean" === sF ? Kc(cF) : ("number" === sF ? Gc : "string" === sF ? (IF = HF(cF)) ? (cF = IF, ic) : zc : cF instanceof HF ? ic : cF instanceof Date ? rc : (KF = cF, !ArrayBuffer.isView(KF) || KF instanceof DataView ? Array.isArray(cF) ? oc : "function" !== typeof cF.valueOf && "function" !== typeof cF.toString || isNaN(cF) ? kc : Gc : Bc))(FF, cF)
    }

    function Sc(FF, cF) {
      return FF = +FF, cF = +cF,
        function(IF) {
          return Math.round(FF * (1 - IF) + cF * IF)
        }
    }

    function Vc(FF) {
      return +FF
    }
    var tc = [0, 1];

    function Rc(FF) {
      return FF
    }

    function pc(FF, cF) {
      return (cF -= FF = +FF) ? function(IF) {
        return (IF - FF) / cF
      } : (IF = isNaN(cF) ? NaN : .5, function() {
        return IF
      });
      var IF
    }

    function fc(FF, cF, IF) {
      var KF = FF[0],
        sF = FF[1],
        AF = cF[0],
        uF = cF[1];
      return sF < KF ? (KF = pc(sF, KF), AF = IF(uF, AF)) : (KF = pc(KF, sF), AF = IF(AF, uF)),
        function(FF) {
          return AF(KF(FF))
        }
    }

    function Mc(FF, cF, IF) {
      var KF = Math.min(FF.length, cF.length) - 1,
        sF = new Array(KF),
        AF = new Array(KF),
        uF = -1;
      for (FF[KF] < FF[0] && (FF = FF.slice().reverse(), cF = cF.slice().reverse()); ++uF < KF;) sF[uF] = pc(FF[uF], FF[uF + 1]), AF[uF] = IF(cF[uF], cF[uF + 1]);
      return function(cF) {
        var IF = VF(FF, cF, 1, KF) - 1;
        return AF[IF](sF[IF](cF))
      }
    }

    function ec(FF, cF) {
      return cF.domain(FF.domain()).range(FF.range()).interpolate(FF.interpolate()).clamp(FF.clamp()).unknown(FF.unknown())
    }

    function Dc() {
      var FF, cF, IF, KF, sF, AF, uF = tc,
        iF = tc,
        bF = Jc,
        oF = Rc;

      function rF() {
        var FF = Math.min(uF.length, iF.length);
        return oF !== Rc && (oF = function(FF, cF) {
          var IF;
          return FF > cF && (IF = FF, FF = cF, cF = IF),
            function(IF) {
              return Math.max(FF, Math.min(cF, IF))
            }
        }(uF[0], uF[FF - 1])), KF = FF > 2 ? Mc : fc, sF = AF = null, GF
      }

      function GF(cF) {
        return null == cF || isNaN(cF = +cF) ? IF : (sF || (sF = KF(uF.map(FF), iF, bF)))(FF(oF(cF)))
      }
      return GF.invert = function(IF) {
          return oF(cF((AF || (AF = KF(iF, uF.map(FF), Gc)))(IF)))
        }, GF.domain = function(FF) {
          return arguments.length ? (uF = Array.from(FF, Vc), rF()) : uF.slice()
        }, GF.range = function(FF) {
          return arguments.length ? (iF = Array.from(FF), rF()) : iF.slice()
        }, GF.rangeRound = function(FF) {
          return iF = Array.from(FF), bF = Sc, rF()
        }, GF.clamp = function(FF) {
          return arguments.length ? (oF = !!FF || Rc, rF()) : oF !== Rc
        }, GF.interpolate = function(FF) {
          return arguments.length ? (bF = FF, rF()) : bF
        }, GF.unknown = function(FF) {
          return arguments.length ? (IF = FF, GF) : IF
        },
        function(IF, KF) {
          return FF = IF, cF = KF, rF()
        }
    }

    function Lc() {
      return Dc()(Rc, Rc)
    }
    var Cc, xc = IF(7947),
      ac = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;

    function qc(FF) {
      if (!(cF = ac.exec(FF))) throw new Error("invalid format: " + FF);
      var cF;
      return new Pc({
        fill: cF[1],
        align: cF[2],
        sign: cF[3],
        symbol: cF[4],
        zero: cF[5],
        width: cF[6],
        comma: cF[7],
        precision: cF[8] && cF[8].slice(1),
        trim: cF[9],
        type: cF[10]
      })
    }

    function Pc(FF) {
      this.fill = void 0 === FF.fill ? " " : FF.fill + "", this.align = void 0 === FF.align ? ">" : FF.align + "", this.sign = void 0 === FF.sign ? "-" : FF.sign + "", this.symbol = void 0 === FF.symbol ? "" : FF.symbol + "", this.zero = !!FF.zero, this.width = void 0 === FF.width ? void 0 : +FF.width, this.comma = !!FF.comma, this.precision = void 0 === FF.precision ? void 0 : +FF.precision, this.trim = !!FF.trim, this.type = void 0 === FF.type ? "" : FF.type + ""
    }

    function Tc(FF, cF) {
      if (!isFinite(FF) || 0 === FF) return null;
      var IF = (FF = cF ? FF.toExponential(cF - 1) : FF.toExponential()).indexOf("e"),
        KF = FF.slice(0, IF);
      return [KF.length > 1 ? KF[0] + KF.slice(2) : KF, +FF.slice(IF + 1)]
    }

    function dc(FF) {
      return (FF = Tc(Math.abs(FF))) ? FF[1] : NaN
    }

    function Xc(FF, cF) {
      var IF = Tc(FF, cF);
      if (!IF) return FF + "";
      var KF = IF[0],
        sF = IF[1];
      return sF < 0 ? "0." + new Array(-sF).join("0") + KF : KF.length > sF + 1 ? KF.slice(0, sF + 1) + "." + KF.slice(sF + 1) : KF + new Array(sF - KF.length + 2).join("0")
    }
    qc.prototype = Pc.prototype, Pc.prototype.toString = function() {
      return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (void 0 === this.width ? "" : Math.max(1, 0 | this.width)) + (this.comma ? "," : "") + (void 0 === this.precision ? "" : "." + Math.max(0, 0 | this.precision)) + (this.trim ? "~" : "") + this.type
    };
    const yc = {
      "%": (FF, cF) => (100 * FF).toFixed(cF),
      b: FF => Math.round(FF).toString(2),
      c: FF => FF + "",
      d: function(FF) {
        return Math.abs(FF = Math.round(FF)) >= 1e21 ? FF.toLocaleString("en").replace(/,/g, "") : FF.toString(10)
      },
      e: (FF, cF) => FF.toExponential(cF),
      f: (FF, cF) => FF.toFixed(cF),
      g: (FF, cF) => FF.toPrecision(cF),
      o: FF => Math.round(FF).toString(8),
      p: (FF, cF) => Xc(100 * FF, cF),
      r: Xc,
      s: function(FF, cF) {
        var IF = Tc(FF, cF);
        if (!IF) return Cc = void 0, FF.toPrecision(cF);
        var KF = IF[0],
          sF = IF[1],
          AF = sF - (Cc = 3 * Math.max(-8, Math.min(8, Math.floor(sF / 3)))) + 1,
          uF = KF.length;
        return AF === uF ? KF : AF > uF ? KF + new Array(AF - uF + 1).join("0") : AF > 0 ? KF.slice(0, AF) + "." + KF.slice(AF) : "0." + new Array(1 - AF).join("0") + Tc(FF, Math.max(0, cF + AF - 1))[0]
      },
      X: FF => Math.round(FF).toString(16).toUpperCase(),
      x: FF => Math.round(FF).toString(16)
    };

    function lc(FF) {
      return FF
    }
    var Hc, Oc, Uc, hc = Array.prototype.map,
      mc = ["y", "z", "a", "f", "p", "n", "\xb5", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];

    function nc(FF) {
      var cF, IF, KF = void 0 === FF.grouping || void 0 === FF.thousands ? lc : (cF = hc.call(FF.grouping, Number), IF = FF.thousands + "", function(FF, KF) {
          for (var sF = FF.length, AF = [], uF = 0, iF = cF[0], bF = 0; sF > 0 && iF > 0 && (bF + iF + 1 > KF && (iF = Math.max(1, KF - bF)), AF.push(FF.substring(sF -= iF, sF + iF)), !((bF += iF + 1) > KF));) iF = cF[uF = (uF + 1) % cF.length];
          return AF.reverse().join(IF)
        }),
        sF = void 0 === FF.currency ? "" : FF.currency[0] + "",
        AF = void 0 === FF.currency ? "" : FF.currency[1] + "",
        uF = void 0 === FF.decimal ? "." : FF.decimal + "",
        iF = void 0 === FF.numerals ? lc : function(FF) {
          return function(cF) {
            return cF.replace(/[0-9]/g, (function(cF) {
              return FF[+cF]
            }))
          }
        }(hc.call(FF.numerals, String)),
        bF = void 0 === FF.percent ? "%" : FF.percent + "",
        oF = void 0 === FF.minus ? "\u2212" : FF.minus + "",
        rF = void 0 === FF.nan ? "NaN" : FF.nan + "";

      function GF(FF, cF) {
        var IF = (FF = qc(FF)).fill,
          GF = FF.align,
          kF = FF.sign,
          QF = FF.symbol,
          YF = FF.zero,
          zF = FF.width,
          BF = FF.comma,
          JF = FF.precision,
          SF = FF.trim,
          VF = FF.type;
        "n" === VF ? (BF = !0, VF = "g") : yc[VF] || (void 0 === JF && (JF = 12), SF = !0, VF = "g"), (YF || "0" === IF && "=" === GF) && (YF = !0, IF = "0", GF = "=");
        var tF = (cF && void 0 !== cF.prefix ? cF.prefix : "") + ("$" === QF ? sF : "#" === QF && /[boxX]/.test(VF) ? "0" + VF.toLowerCase() : ""),
          RF = ("$" === QF ? AF : /[%p]/.test(VF) ? bF : "") + (cF && void 0 !== cF.suffix ? cF.suffix : ""),
          pF = yc[VF],
          fF = /[defgprs%]/.test(VF);

        function MF(FF) {
          var cF, sF, AF, bF = tF,
            QF = RF;
          if ("c" === VF) QF = pF(FF) + QF, FF = "";
          else {
            var MF = (FF = +FF) < 0 || 1 / FF < 0;
            if (FF = isNaN(FF) ? rF : pF(Math.abs(FF), JF), SF && (FF = function(FF) {
                FF: for (var cF, IF = FF.length, KF = 1, sF = -1; KF < IF; ++KF) switch (FF[KF]) {
                  case ".":
                    sF = cF = KF;
                    break;
                  case "0":
                    0 === sF && (sF = KF), cF = KF;
                    break;
                  default:
                    if (!+FF[KF]) break FF;
                    sF > 0 && (sF = 0)
                }
                return sF > 0 ? FF.slice(0, sF) + FF.slice(cF + 1) : FF
              }(FF)), MF && 0 === +FF && "+" !== kF && (MF = !1), bF = (MF ? "(" === kF ? kF : oF : "-" === kF || "(" === kF ? "" : kF) + bF, QF = ("s" !== VF || isNaN(FF) || void 0 === Cc ? "" : mc[8 + Cc / 3]) + QF + (MF && "(" === kF ? ")" : ""), fF)
              for (cF = -1, sF = FF.length; ++cF < sF;)
                if (48 > (AF = FF.charCodeAt(cF)) || AF > 57) {
                  QF = (46 === AF ? uF + FF.slice(cF + 1) : FF.slice(cF)) + QF, FF = FF.slice(0, cF);
                  break
                }
          }
          BF && !YF && (FF = KF(FF, 1 / 0));
          var eF = bF.length + FF.length + QF.length,
            DF = eF < zF ? new Array(zF - eF + 1).join(IF) : "";
          switch (BF && YF && (FF = KF(DF + FF, DF.length ? zF - QF.length : 1 / 0), DF = ""), GF) {
            case "<":
              FF = bF + FF + QF + DF;
              break;
            case "=":
              FF = bF + DF + FF + QF;
              break;
            case "^":
              FF = DF.slice(0, eF = DF.length >> 1) + bF + FF + QF + DF.slice(eF);
              break;
            default:
              FF = DF + bF + FF + QF
          }
          return iF(FF)
        }
        return JF = void 0 === JF ? 6 : /[gprs]/.test(VF) ? Math.max(1, Math.min(21, JF)) : Math.max(0, Math.min(20, JF)), MF.toString = function() {
          return FF + ""
        }, MF
      }
      return {
        format: GF,
        formatPrefix: function(FF, cF) {
          var IF = 3 * Math.max(-8, Math.min(8, Math.floor(dc(cF) / 3))),
            KF = Math.pow(10, -IF),
            sF = GF(((FF = qc(FF)).type = "f", FF), {
              suffix: mc[8 + IF / 3]
            });
          return function(FF) {
            return sF(KF * FF)
          }
        }
      }
    }

    function Zc(FF, cF, IF, KF) {
      var sF, AF = GF(FF, cF, IF);
      switch ((KF = qc(null == KF ? ",f" : KF)).type) {
        case "s":
          var uF = Math.max(Math.abs(FF), Math.abs(cF));
          return null != KF.precision || isNaN(sF = function(FF, cF) {
            return Math.max(0, 3 * Math.max(-8, Math.min(8, Math.floor(dc(cF) / 3))) - dc(Math.abs(FF)))
          }(AF, uF)) || (KF.precision = sF), Uc(KF, uF);
        case "":
        case "e":
        case "g":
        case "p":
        case "r":
          null != KF.precision || isNaN(sF = function(FF, cF) {
            return FF = Math.abs(FF), cF = Math.abs(cF) - FF, Math.max(0, dc(cF) - dc(FF)) + 1
          }(AF, Math.max(Math.abs(FF), Math.abs(cF)))) || (KF.precision = sF - ("e" === KF.type));
          break;
        case "f":
        case "%":
          null != KF.precision || isNaN(sF = function(FF) {
            return Math.max(0, -dc(Math.abs(FF)))
          }(AF)) || (KF.precision = sF - 2 * ("%" === KF.type))
      }
      return Oc(KF)
    }

    function jc(FF) {
      var cF = FF.domain;
      return FF.ticks = function(FF) {
        var IF = cF();
        return oF(IF[0], IF[IF.length - 1], null == FF ? 10 : FF)
      }, FF.tickFormat = function(FF, IF) {
        var KF = cF();
        return Zc(KF[0], KF[KF.length - 1], null == FF ? 10 : FF, IF)
      }, FF.nice = function(IF) {
        null == IF && (IF = 10);
        var KF, sF, AF = cF(),
          uF = 0,
          iF = AF.length - 1,
          bF = AF[uF],
          oF = AF[iF],
          GF = 10;
        for (oF < bF && (sF = bF, bF = oF, oF = sF, sF = uF, uF = iF, iF = sF); GF-- > 0;) {
          if ((sF = rF(bF, oF, IF)) === KF) return AF[uF] = bF, AF[iF] = oF, cF(AF);
          if (sF > 0) bF = Math.floor(bF / sF) * sF, oF = Math.ceil(oF / sF) * sF;
          else {
            if (!(sF < 0)) break;
            bF = Math.ceil(bF * sF) / sF, oF = Math.floor(oF * sF) / sF
          }
          KF = sF
        }
        return FF
      }, FF
    }

    function Nc() {
      var FF = Lc();
      return FF.copy = function() {
        return ec(FF, Nc())
      }, xc.h.apply(FF, arguments), jc(FF)
    }

    function wc(FF) {
      var cF;

      function IF(FF) {
        return null == FF || isNaN(FF = +FF) ? cF : FF
      }
      return IF.invert = IF, IF.domain = IF.range = function(cF) {
        return arguments.length ? (FF = Array.from(cF, Vc), IF) : FF.slice()
      }, IF.unknown = function(FF) {
        return arguments.length ? (cF = FF, IF) : cF
      }, IF.copy = function() {
        return wc(FF).unknown(cF)
      }, FF = arguments.length ? Array.from(FF, Vc) : [0, 1], jc(IF)
    }

    function Ec(FF, cF) {
      var IF, KF = 0,
        sF = (FF = FF.slice()).length - 1,
        AF = FF[KF],
        uF = FF[sF];
      return uF < AF && (IF = KF, KF = sF, sF = IF, IF = AF, AF = uF, uF = IF), FF[KF] = cF.floor(AF), FF[sF] = cF.ceil(uF), FF
    }

    function gc(FF) {
      return Math.log(FF)
    }

    function Wc(FF) {
      return Math.exp(FF)
    }

    function vc(FF) {
      return -Math.log(-FF)
    }

    function FI(FF) {
      return -Math.exp(-FF)
    }

    function cI(FF) {
      return isFinite(FF) ? +("1e" + FF) : FF < 0 ? 0 : FF
    }

    function II(FF) {
      return (cF, IF) => -FF(-cF, IF)
    }

    function KI(FF) {
      const cF = FF(gc, Wc),
        IF = cF.domain;
      let KF, sF, AF = 10;

      function uF() {
        return KF = function(FF) {
          return FF === Math.E ? Math.log : 10 === FF && Math.log10 || 2 === FF && Math.log2 || (FF = Math.log(FF), cF => Math.log(cF) / FF)
        }(AF), sF = function(FF) {
          return 10 === FF ? cI : FF === Math.E ? Math.exp : cF => Math.pow(FF, cF)
        }(AF), IF()[0] < 0 ? (KF = II(KF), sF = II(sF), FF(vc, FI)) : FF(gc, Wc), cF
      }
      return cF.base = function(FF) {
        return arguments.length ? (AF = +FF, uF()) : AF
      }, cF.domain = function(FF) {
        return arguments.length ? (IF(FF), uF()) : IF()
      }, cF.ticks = FF => {
        const cF = IF();
        let uF = cF[0],
          iF = cF[cF.length - 1];
        const bF = iF < uF;
        bF && ([uF, iF] = [iF, uF]);
        let rF, GF, kF = KF(uF),
          QF = KF(iF);
        const YF = null == FF ? 10 : +FF;
        let zF = [];
        if (!(AF % 1) && QF - kF < YF) {
          if (kF = Math.floor(kF), QF = Math.ceil(QF), uF > 0) {
            for (; kF <= QF; ++kF)
              for (rF = 1; rF < AF; ++rF)
                if (GF = kF < 0 ? rF / sF(-kF) : rF * sF(kF), !(GF < uF)) {
                  if (GF > iF) break;
                  zF.push(GF)
                }
          } else
            for (; kF <= QF; ++kF)
              for (rF = AF - 1; rF >= 1; --rF)
                if (GF = kF > 0 ? rF / sF(-kF) : rF * sF(kF), !(GF < uF)) {
                  if (GF > iF) break;
                  zF.push(GF)
                } 2 * zF.length < YF && (zF = oF(uF, iF, YF))
        } else zF = oF(kF, QF, Math.min(QF - kF, YF)).map(sF);
        return bF ? zF.reverse() : zF
      }, cF.tickFormat = (FF, IF) => {
        if (null == FF && (FF = 10), null == IF && (IF = 10 === AF ? "s" : ","), "function" !== typeof IF && (AF % 1 || null != (IF = qc(IF)).precision || (IF.trim = !0), IF = Oc(IF)), FF === 1 / 0) return IF;
        const uF = Math.max(1, AF * FF / cF.ticks().length);
        return FF => {
          let cF = FF / sF(Math.round(KF(FF)));
          return cF * AF < AF - .5 && (cF *= AF), cF <= uF ? IF(FF) : ""
        }
      }, cF.nice = () => IF(Ec(IF(), {
        floor: FF => sF(Math.floor(KF(FF))),
        ceil: FF => sF(Math.ceil(KF(FF)))
      })), cF
    }

    function sI() {
      const FF = KI(Dc()).domain([1, 10]);
      return FF.copy = () => ec(FF, sI()).base(FF.base()), xc.h.apply(FF, arguments), FF
    }

    function AI(FF) {
      return function(cF) {
        return Math.sign(cF) * Math.log1p(Math.abs(cF / FF))
      }
    }

    function uI(FF) {
      return function(cF) {
        return Math.sign(cF) * Math.expm1(Math.abs(cF)) * FF
      }
    }

    function iI(FF) {
      var cF = 1,
        IF = FF(AI(cF), uI(cF));
      return IF.constant = function(IF) {
        return arguments.length ? FF(AI(cF = +IF), uI(cF)) : cF
      }, jc(IF)
    }

    function bI() {
      var FF = iI(Dc());
      return FF.copy = function() {
        return ec(FF, bI()).constant(FF.constant())
      }, xc.h.apply(FF, arguments)
    }
    Hc = nc({
      thousands: ",",
      grouping: [3],
      currency: ["$", ""]
    }), Oc = Hc.format, Uc = Hc.formatPrefix;
    var oI = IF(7956);

    function rI(FF) {
      return function(cF) {
        return cF < 0 ? -Math.pow(-cF, FF) : Math.pow(cF, FF)
      }
    }

    function GI(FF) {
      return FF < 0 ? -Math.sqrt(-FF) : Math.sqrt(FF)
    }

    function kI(FF) {
      return FF < 0 ? -FF * FF : FF * FF
    }

    function QI(FF) {
      var cF = FF(Rc, Rc),
        IF = 1;
      return cF.exponent = function(cF) {
        return arguments.length ? 1 === (IF = +cF) ? FF(Rc, Rc) : .5 === IF ? FF(GI, kI) : FF(rI(IF), rI(1 / IF)) : IF
      }, jc(cF)
    }

    function YI() {
      var FF = QI(Dc());
      return FF.copy = function() {
        return ec(FF, YI()).exponent(FF.exponent())
      }, xc.h.apply(FF, arguments), FF
    }

    function zI() {
      return YI.apply(null, arguments).exponent(.5)
    }

    function BI(FF) {
      return Math.sign(FF) * FF * FF
    }

    function JI() {
      var FF, cF = Lc(),
        IF = [0, 1],
        KF = !1;

      function sF(IF) {
        var sF = function(FF) {
          return Math.sign(FF) * Math.sqrt(Math.abs(FF))
        }(cF(IF));
        return isNaN(sF) ? FF : KF ? Math.round(sF) : sF
      }
      return sF.invert = function(FF) {
        return cF.invert(BI(FF))
      }, sF.domain = function(FF) {
        return arguments.length ? (cF.domain(FF), sF) : cF.domain()
      }, sF.range = function(FF) {
        return arguments.length ? (cF.range((IF = Array.from(FF, Vc)).map(BI)), sF) : IF.slice()
      }, sF.rangeRound = function(FF) {
        return sF.range(FF).round(!0)
      }, sF.round = function(FF) {
        return arguments.length ? (KF = !!FF, sF) : KF
      }, sF.clamp = function(FF) {
        return arguments.length ? (cF.clamp(FF), sF) : cF.clamp()
      }, sF.unknown = function(cF) {
        return arguments.length ? (FF = cF, sF) : FF
      }, sF.copy = function() {
        return JI(cF.domain(), IF).round(KF).clamp(cF.clamp()).unknown(FF)
      }, xc.h.apply(sF, arguments), jc(sF)
    }

    function SI(FF, cF) {
      let IF;
      if (void 0 === cF)
        for (const KF of FF) null != KF && (IF < KF || void 0 === IF && KF >= KF) && (IF = KF);
      else {
        let KF = -1;
        for (let sF of FF) null != (sF = cF(sF, ++KF, FF)) && (IF < sF || void 0 === IF && sF >= sF) && (IF = sF)
      }
      return IF
    }

    function VI(FF, cF) {
      let IF;
      if (void 0 === cF)
        for (const KF of FF) null != KF && (IF > KF || void 0 === IF && KF >= KF) && (IF = KF);
      else {
        let KF = -1;
        for (let sF of FF) null != (sF = cF(sF, ++KF, FF)) && (IF > sF || void 0 === IF && sF >= sF) && (IF = sF)
      }
      return IF
    }

    function tI() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : kF;
      if (FF === kF) return RI;
      if ("function" !== typeof FF) throw new TypeError("compare is not a function");
      return (cF, IF) => {
        const KF = FF(cF, IF);
        return KF || 0 === KF ? KF : (0 === FF(IF, IF)) - (0 === FF(cF, cF))
      }
    }

    function RI(FF, cF) {
      return (null == FF || !(FF >= FF)) - (null == cF || !(cF >= cF)) || (FF < cF ? -1 : FF > cF ? 1 : 0)
    }

    function pI(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1 / 0,
        sF = arguments.length > 4 ? arguments[4] : void 0;
      if (cF = Math.floor(cF), IF = Math.floor(Math.max(0, IF)), KF = Math.floor(Math.min(FF.length - 1, KF)), !(IF <= cF && cF <= KF)) return FF;
      for (sF = void 0 === sF ? RI : tI(sF); KF > IF;) {
        if (KF - IF > 600) {
          const AF = KF - IF + 1,
            uF = cF - IF + 1,
            iF = Math.log(AF),
            bF = .5 * Math.exp(2 * iF / 3),
            oF = .5 * Math.sqrt(iF * bF * (AF - bF) / AF) * (uF - AF / 2 < 0 ? -1 : 1);
          pI(FF, cF, Math.max(IF, Math.floor(cF - uF * bF / AF + oF)), Math.min(KF, Math.floor(cF + (AF - uF) * bF / AF + oF)), sF)
        }
        const AF = FF[cF];
        let uF = IF,
          iF = KF;
        for (fI(FF, IF, cF), sF(FF[KF], AF) > 0 && fI(FF, IF, KF); uF < iF;) {
          for (fI(FF, uF, iF), ++uF, --iF; sF(FF[uF], AF) < 0;) ++uF;
          for (; sF(FF[iF], AF) > 0;) --iF
        }
        0 === sF(FF[IF], AF) ? fI(FF, IF, iF) : (++iF, fI(FF, iF, KF)), iF <= cF && (IF = iF + 1), cF <= iF && (KF = iF - 1)
      }
      return FF
    }

    function fI(FF, cF, IF) {
      const KF = FF[cF];
      FF[cF] = FF[IF], FF[IF] = KF
    }

    function MI(FF, cF, IF) {
      if (FF = Float64Array.from(function*(FF, cF) {
          if (void 0 === cF)
            for (let IF of FF) null != IF && (IF = +IF) >= IF && (yield IF);
          else {
            let IF = -1;
            for (let KF of FF) null != (KF = cF(KF, ++IF, FF)) && (KF = +KF) >= KF && (yield KF)
          }
        }(FF, IF)), (KF = FF.length) && !isNaN(cF = +cF)) {
        if (cF <= 0 || KF < 2) return VI(FF);
        if (cF >= 1) return SI(FF);
        var KF, sF = (KF - 1) * cF,
          AF = Math.floor(sF),
          uF = SI(pI(FF, AF).subarray(0, AF + 1));
        return uF + (VI(FF.subarray(AF + 1)) - uF) * (sF - AF)
      }
    }

    function eI(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : BF;
      if ((KF = FF.length) && !isNaN(cF = +cF)) {
        if (cF <= 0 || KF < 2) return +IF(FF[0], 0, FF);
        if (cF >= 1) return +IF(FF[KF - 1], KF - 1, FF);
        var KF, sF = (KF - 1) * cF,
          AF = Math.floor(sF),
          uF = +IF(FF[AF], AF, FF);
        return uF + (+IF(FF[AF + 1], AF + 1, FF) - uF) * (sF - AF)
      }
    }

    function DI() {
      var FF, cF = [],
        IF = [],
        KF = [];

      function sF() {
        var FF = 0,
          sF = Math.max(1, IF.length);
        for (KF = new Array(sF - 1); ++FF < sF;) KF[FF - 1] = eI(cF, FF / sF);
        return AF
      }

      function AF(cF) {
        return null == cF || isNaN(cF = +cF) ? FF : IF[VF(KF, cF)]
      }
      return AF.invertExtent = function(FF) {
        var sF = IF.indexOf(FF);
        return sF < 0 ? [NaN, NaN] : [sF > 0 ? KF[sF - 1] : cF[0], sF < KF.length ? KF[sF] : cF[cF.length - 1]]
      }, AF.domain = function(FF) {
        if (!arguments.length) return cF.slice();
        cF = [];
        for (let IF of FF) null == IF || isNaN(IF = +IF) || cF.push(IF);
        return cF.sort(kF), sF()
      }, AF.range = function(FF) {
        return arguments.length ? (IF = Array.from(FF), sF()) : IF.slice()
      }, AF.unknown = function(cF) {
        return arguments.length ? (FF = cF, AF) : FF
      }, AF.quantiles = function() {
        return KF.slice()
      }, AF.copy = function() {
        return DI().domain(cF).range(IF).unknown(FF)
      }, xc.h.apply(AF, arguments)
    }

    function LI() {
      var FF, cF = 0,
        IF = 1,
        KF = 1,
        sF = [.5],
        AF = [0, 1];

      function uF(cF) {
        return null != cF && cF <= cF ? AF[VF(sF, cF, 0, KF)] : FF
      }

      function iF() {
        var FF = -1;
        for (sF = new Array(KF); ++FF < KF;) sF[FF] = ((FF + 1) * IF - (FF - KF) * cF) / (KF + 1);
        return uF
      }
      return uF.domain = function(FF) {
        return arguments.length ? ([cF, IF] = FF, cF = +cF, IF = +IF, iF()) : [cF, IF]
      }, uF.range = function(FF) {
        return arguments.length ? (KF = (AF = Array.from(FF)).length - 1, iF()) : AF.slice()
      }, uF.invertExtent = function(FF) {
        var uF = AF.indexOf(FF);
        return uF < 0 ? [NaN, NaN] : uF < 1 ? [cF, sF[0]] : uF >= KF ? [sF[KF - 1], IF] : [sF[uF - 1], sF[uF]]
      }, uF.unknown = function(cF) {
        return arguments.length ? (FF = cF, uF) : uF
      }, uF.thresholds = function() {
        return sF.slice()
      }, uF.copy = function() {
        return LI().domain([cF, IF]).range(AF).unknown(FF)
      }, xc.h.apply(jc(uF), arguments)
    }

    function CI() {
      var FF, cF = [.5],
        IF = [0, 1],
        KF = 1;

      function sF(sF) {
        return null != sF && sF <= sF ? IF[VF(cF, sF, 0, KF)] : FF
      }
      return sF.domain = function(FF) {
        return arguments.length ? (cF = Array.from(FF), KF = Math.min(cF.length, IF.length - 1), sF) : cF.slice()
      }, sF.range = function(FF) {
        return arguments.length ? (IF = Array.from(FF), KF = Math.min(cF.length, IF.length - 1), sF) : IF.slice()
      }, sF.invertExtent = function(FF) {
        var KF = IF.indexOf(FF);
        return [cF[KF - 1], cF[KF]]
      }, sF.unknown = function(cF) {
        return arguments.length ? (FF = cF, sF) : FF
      }, sF.copy = function() {
        return CI().domain(cF).range(IF).unknown(FF)
      }, xc.h.apply(sF, arguments)
    }
    const xI = 1e3,
      aI = 6e4,
      qI = 36e5,
      PI = 864e5,
      TI = 6048e5,
      dI = 2592e6,
      XI = 31536e6,
      yI = new Date,
      lI = new Date;

    function HI(FF, cF, IF, KF) {
      function sF(cF) {
        return FF(cF = 0 === arguments.length ? new Date : new Date(+cF)), cF
      }
      return sF.floor = cF => (FF(cF = new Date(+cF)), cF), sF.ceil = IF => (FF(IF = new Date(IF - 1)), cF(IF, 1), FF(IF), IF), sF.round = FF => {
        const cF = sF(FF),
          IF = sF.ceil(FF);
        return FF - cF < IF - FF ? cF : IF
      }, sF.offset = (FF, IF) => (cF(FF = new Date(+FF), null == IF ? 1 : Math.floor(IF)), FF), sF.range = (IF, KF, AF) => {
        const uF = [];
        if (IF = sF.ceil(IF), AF = null == AF ? 1 : Math.floor(AF), !(IF < KF) || !(AF > 0)) return uF;
        let iF;
        do {
          uF.push(iF = new Date(+IF)), cF(IF, AF), FF(IF)
        } while (iF < IF && IF < KF);
        return uF
      }, sF.filter = IF => HI((cF => {
        if (cF >= cF)
          for (; FF(cF), !IF(cF);) cF.setTime(cF - 1)
      }), ((FF, KF) => {
        if (FF >= FF)
          if (KF < 0)
            for (; ++KF <= 0;)
              for (; cF(FF, -1), !IF(FF););
          else
            for (; --KF >= 0;)
              for (; cF(FF, 1), !IF(FF););
      })), IF && (sF.count = (cF, KF) => (yI.setTime(+cF), lI.setTime(+KF), FF(yI), FF(lI), Math.floor(IF(yI, lI))), sF.every = FF => (FF = Math.floor(FF), isFinite(FF) && FF > 0 ? FF > 1 ? sF.filter(KF ? cF => KF(cF) % FF === 0 : cF => sF.count(0, cF) % FF === 0) : sF : null)), sF
    }
    const OI = HI((() => {}), ((FF, cF) => {
      FF.setTime(+FF + cF)
    }), ((FF, cF) => cF - FF));
    OI.every = FF => (FF = Math.floor(FF), isFinite(FF) && FF > 0 ? FF > 1 ? HI((cF => {
      cF.setTime(Math.floor(cF / FF) * FF)
    }), ((cF, IF) => {
      cF.setTime(+cF + IF * FF)
    }), ((cF, IF) => (IF - cF) / FF)) : OI : null);
    OI.range;
    const UI = HI((FF => {
        FF.setTime(FF - FF.getMilliseconds())
      }), ((FF, cF) => {
        FF.setTime(+FF + cF * xI)
      }), ((FF, cF) => (cF - FF) / xI), (FF => FF.getUTCSeconds())),
      hI = (UI.range, HI((FF => {
        FF.setTime(FF - FF.getMilliseconds() - FF.getSeconds() * xI)
      }), ((FF, cF) => {
        FF.setTime(+FF + cF * aI)
      }), ((FF, cF) => (cF - FF) / aI), (FF => FF.getMinutes()))),
      mI = (hI.range, HI((FF => {
        FF.setUTCSeconds(0, 0)
      }), ((FF, cF) => {
        FF.setTime(+FF + cF * aI)
      }), ((FF, cF) => (cF - FF) / aI), (FF => FF.getUTCMinutes()))),
      nI = (mI.range, HI((FF => {
        FF.setTime(FF - FF.getMilliseconds() - FF.getSeconds() * xI - FF.getMinutes() * aI)
      }), ((FF, cF) => {
        FF.setTime(+FF + cF * qI)
      }), ((FF, cF) => (cF - FF) / qI), (FF => FF.getHours()))),
      ZI = (nI.range, HI((FF => {
        FF.setUTCMinutes(0, 0, 0)
      }), ((FF, cF) => {
        FF.setTime(+FF + cF * qI)
      }), ((FF, cF) => (cF - FF) / qI), (FF => FF.getUTCHours()))),
      jI = (ZI.range, HI((FF => FF.setHours(0, 0, 0, 0)), ((FF, cF) => FF.setDate(FF.getDate() + cF)), ((FF, cF) => (cF - FF - (cF.getTimezoneOffset() - FF.getTimezoneOffset()) * aI) / PI), (FF => FF.getDate() - 1))),
      NI = (jI.range, HI((FF => {
        FF.setUTCHours(0, 0, 0, 0)
      }), ((FF, cF) => {
        FF.setUTCDate(FF.getUTCDate() + cF)
      }), ((FF, cF) => (cF - FF) / PI), (FF => FF.getUTCDate() - 1))),
      wI = (NI.range, HI((FF => {
        FF.setUTCHours(0, 0, 0, 0)
      }), ((FF, cF) => {
        FF.setUTCDate(FF.getUTCDate() + cF)
      }), ((FF, cF) => (cF - FF) / PI), (FF => Math.floor(FF / PI))));
    wI.range;

    function EI(FF) {
      return HI((cF => {
        cF.setDate(cF.getDate() - (cF.getDay() + 7 - FF) % 7), cF.setHours(0, 0, 0, 0)
      }), ((FF, cF) => {
        FF.setDate(FF.getDate() + 7 * cF)
      }), ((FF, cF) => (cF - FF - (cF.getTimezoneOffset() - FF.getTimezoneOffset()) * aI) / TI))
    }
    const gI = EI(0),
      WI = EI(1),
      vI = EI(2),
      FK = EI(3),
      cK = EI(4),
      IK = EI(5),
      KK = EI(6);
    gI.range, WI.range, vI.range, FK.range, cK.range, IK.range, KK.range;

    function sK(FF) {
      return HI((cF => {
        cF.setUTCDate(cF.getUTCDate() - (cF.getUTCDay() + 7 - FF) % 7), cF.setUTCHours(0, 0, 0, 0)
      }), ((FF, cF) => {
        FF.setUTCDate(FF.getUTCDate() + 7 * cF)
      }), ((FF, cF) => (cF - FF) / TI))
    }
    const AK = sK(0),
      uK = sK(1),
      iK = sK(2),
      bK = sK(3),
      oK = sK(4),
      rK = sK(5),
      GK = sK(6),
      kK = (AK.range, uK.range, iK.range, bK.range, oK.range, rK.range, GK.range, HI((FF => {
        FF.setDate(1), FF.setHours(0, 0, 0, 0)
      }), ((FF, cF) => {
        FF.setMonth(FF.getMonth() + cF)
      }), ((FF, cF) => cF.getMonth() - FF.getMonth() + 12 * (cF.getFullYear() - FF.getFullYear())), (FF => FF.getMonth()))),
      QK = (kK.range, HI((FF => {
        FF.setUTCDate(1), FF.setUTCHours(0, 0, 0, 0)
      }), ((FF, cF) => {
        FF.setUTCMonth(FF.getUTCMonth() + cF)
      }), ((FF, cF) => cF.getUTCMonth() - FF.getUTCMonth() + 12 * (cF.getUTCFullYear() - FF.getUTCFullYear())), (FF => FF.getUTCMonth()))),
      YK = (QK.range, HI((FF => {
        FF.setMonth(0, 1), FF.setHours(0, 0, 0, 0)
      }), ((FF, cF) => {
        FF.setFullYear(FF.getFullYear() + cF)
      }), ((FF, cF) => cF.getFullYear() - FF.getFullYear()), (FF => FF.getFullYear())));
    YK.every = FF => isFinite(FF = Math.floor(FF)) && FF > 0 ? HI((cF => {
      cF.setFullYear(Math.floor(cF.getFullYear() / FF) * FF), cF.setMonth(0, 1), cF.setHours(0, 0, 0, 0)
    }), ((cF, IF) => {
      cF.setFullYear(cF.getFullYear() + IF * FF)
    })) : null;
    YK.range;
    const zK = HI((FF => {
      FF.setUTCMonth(0, 1), FF.setUTCHours(0, 0, 0, 0)
    }), ((FF, cF) => {
      FF.setUTCFullYear(FF.getUTCFullYear() + cF)
    }), ((FF, cF) => cF.getUTCFullYear() - FF.getUTCFullYear()), (FF => FF.getUTCFullYear()));
    zK.every = FF => isFinite(FF = Math.floor(FF)) && FF > 0 ? HI((cF => {
      cF.setUTCFullYear(Math.floor(cF.getUTCFullYear() / FF) * FF), cF.setUTCMonth(0, 1), cF.setUTCHours(0, 0, 0, 0)
    }), ((cF, IF) => {
      cF.setUTCFullYear(cF.getUTCFullYear() + IF * FF)
    })) : null;
    zK.range;

    function BK(FF, cF, IF, KF, sF, AF) {
      const uF = [
        [UI, 1, xI],
        [UI, 5, 5e3],
        [UI, 15, 15e3],
        [UI, 30, 3e4],
        [AF, 1, aI],
        [AF, 5, 3e5],
        [AF, 15, 9e5],
        [AF, 30, 18e5],
        [sF, 1, qI],
        [sF, 3, 108e5],
        [sF, 6, 216e5],
        [sF, 12, 432e5],
        [KF, 1, PI],
        [KF, 2, 1728e5],
        [IF, 1, TI],
        [cF, 1, dI],
        [cF, 3, 7776e6],
        [FF, 1, XI]
      ];

      function iF(cF, IF, KF) {
        const sF = Math.abs(IF - cF) / KF,
          AF = YF((FF => {
            let [, , cF] = FF;
            return cF
          })).right(uF, sF);
        if (AF === uF.length) return FF.every(GF(cF / XI, IF / XI, KF));
        if (0 === AF) return OI.every(Math.max(GF(cF, IF, KF), 1));
        const [iF, bF] = uF[sF / uF[AF - 1][2] < uF[AF][2] / sF ? AF - 1 : AF];
        return iF.every(bF)
      }
      return [function(FF, cF, IF) {
        const KF = cF < FF;
        KF && ([FF, cF] = [cF, FF]);
        const sF = IF && "function" === typeof IF.range ? IF : iF(FF, cF, IF),
          AF = sF ? sF.range(FF, +cF + 1) : [];
        return KF ? AF.reverse() : AF
      }, iF]
    }
    const [JK, SK] = BK(zK, QK, AK, wI, ZI, mI), [VK, tK] = BK(YK, kK, gI, jI, nI, hI);

    function RK(FF) {
      if (0 <= FF.y && FF.y < 100) {
        var cF = new Date(-1, FF.m, FF.d, FF.H, FF.M, FF.S, FF.L);
        return cF.setFullYear(FF.y), cF
      }
      return new Date(FF.y, FF.m, FF.d, FF.H, FF.M, FF.S, FF.L)
    }

    function pK(FF) {
      if (0 <= FF.y && FF.y < 100) {
        var cF = new Date(Date.UTC(-1, FF.m, FF.d, FF.H, FF.M, FF.S, FF.L));
        return cF.setUTCFullYear(FF.y), cF
      }
      return new Date(Date.UTC(FF.y, FF.m, FF.d, FF.H, FF.M, FF.S, FF.L))
    }

    function fK(FF, cF, IF) {
      return {
        y: FF,
        m: cF,
        d: IF,
        H: 0,
        M: 0,
        S: 0,
        L: 0
      }
    }
    var MK, eK, DK, LK = {
        "-": "",
        _: " ",
        0: "0"
      },
      CK = /^\s*\d+/,
      xK = /^%/,
      aK = /[\\^$*+?|[\]().{}]/g;

    function qK(FF, cF, IF) {
      var KF = FF < 0 ? "-" : "",
        sF = (KF ? -FF : FF) + "",
        AF = sF.length;
      return KF + (AF < IF ? new Array(IF - AF + 1).join(cF) + sF : sF)
    }

    function PK(FF) {
      return FF.replace(aK, "\\$&")
    }

    function TK(FF) {
      return new RegExp("^(?:" + FF.map(PK).join("|") + ")", "i")
    }

    function dK(FF) {
      return new Map(FF.map(((FF, cF) => [FF.toLowerCase(), cF])))
    }

    function XK(FF, cF, IF) {
      var KF = CK.exec(cF.slice(IF, IF + 1));
      return KF ? (FF.w = +KF[0], IF + KF[0].length) : -1
    }

    function yK(FF, cF, IF) {
      var KF = CK.exec(cF.slice(IF, IF + 1));
      return KF ? (FF.u = +KF[0], IF + KF[0].length) : -1
    }

    function lK(FF, cF, IF) {
      var KF = CK.exec(cF.slice(IF, IF + 2));
      return KF ? (FF.U = +KF[0], IF + KF[0].length) : -1
    }

    function HK(FF, cF, IF) {
      var KF = CK.exec(cF.slice(IF, IF + 2));
      return KF ? (FF.V = +KF[0], IF + KF[0].length) : -1
    }

    function OK(FF, cF, IF) {
      var KF = CK.exec(cF.slice(IF, IF + 2));
      return KF ? (FF.W = +KF[0], IF + KF[0].length) : -1
    }

    function UK(FF, cF, IF) {
      var KF = CK.exec(cF.slice(IF, IF + 4));
      return KF ? (FF.y = +KF[0], IF + KF[0].length) : -1
    }

    function hK(FF, cF, IF) {
      var KF = CK.exec(cF.slice(IF, IF + 2));
      return KF ? (FF.y = +KF[0] + (+KF[0] > 68 ? 1900 : 2e3), IF + KF[0].length) : -1
    }

    function mK(FF, cF, IF) {
      var KF = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(cF.slice(IF, IF + 6));
      return KF ? (FF.Z = KF[1] ? 0 : -(KF[2] + (KF[3] || "00")), IF + KF[0].length) : -1
    }

    function nK(FF, cF, IF) {
      var KF = CK.exec(cF.slice(IF, IF + 1));
      return KF ? (FF.q = 3 * KF[0] - 3, IF + KF[0].length) : -1
    }

    function ZK(FF, cF, IF) {
      var KF = CK.exec(cF.slice(IF, IF + 2));
      return KF ? (FF.m = KF[0] - 1, IF + KF[0].length) : -1
    }

    function jK(FF, cF, IF) {
      var KF = CK.exec(cF.slice(IF, IF + 2));
      return KF ? (FF.d = +KF[0], IF + KF[0].length) : -1
    }

    function NK(FF, cF, IF) {
      var KF = CK.exec(cF.slice(IF, IF + 3));
      return KF ? (FF.m = 0, FF.d = +KF[0], IF + KF[0].length) : -1
    }

    function wK(FF, cF, IF) {
      var KF = CK.exec(cF.slice(IF, IF + 2));
      return KF ? (FF.H = +KF[0], IF + KF[0].length) : -1
    }

    function EK(FF, cF, IF) {
      var KF = CK.exec(cF.slice(IF, IF + 2));
      return KF ? (FF.M = +KF[0], IF + KF[0].length) : -1
    }

    function gK(FF, cF, IF) {
      var KF = CK.exec(cF.slice(IF, IF + 2));
      return KF ? (FF.S = +KF[0], IF + KF[0].length) : -1
    }

    function WK(FF, cF, IF) {
      var KF = CK.exec(cF.slice(IF, IF + 3));
      return KF ? (FF.L = +KF[0], IF + KF[0].length) : -1
    }

    function vK(FF, cF, IF) {
      var KF = CK.exec(cF.slice(IF, IF + 6));
      return KF ? (FF.L = Math.floor(KF[0] / 1e3), IF + KF[0].length) : -1
    }

    function Fs(FF, cF, IF) {
      var KF = xK.exec(cF.slice(IF, IF + 1));
      return KF ? IF + KF[0].length : -1
    }

    function cs(FF, cF, IF) {
      var KF = CK.exec(cF.slice(IF));
      return KF ? (FF.Q = +KF[0], IF + KF[0].length) : -1
    }

    function Is(FF, cF, IF) {
      var KF = CK.exec(cF.slice(IF));
      return KF ? (FF.s = +KF[0], IF + KF[0].length) : -1
    }

    function Ks(FF, cF) {
      return qK(FF.getDate(), cF, 2)
    }

    function ss(FF, cF) {
      return qK(FF.getHours(), cF, 2)
    }

    function As(FF, cF) {
      return qK(FF.getHours() % 12 || 12, cF, 2)
    }

    function us(FF, cF) {
      return qK(1 + jI.count(YK(FF), FF), cF, 3)
    }

    function is(FF, cF) {
      return qK(FF.getMilliseconds(), cF, 3)
    }

    function bs(FF, cF) {
      return is(FF, cF) + "000"
    }

    function os(FF, cF) {
      return qK(FF.getMonth() + 1, cF, 2)
    }

    function rs(FF, cF) {
      return qK(FF.getMinutes(), cF, 2)
    }

    function Gs(FF, cF) {
      return qK(FF.getSeconds(), cF, 2)
    }

    function ks(FF) {
      var cF = FF.getDay();
      return 0 === cF ? 7 : cF
    }

    function Qs(FF, cF) {
      return qK(gI.count(YK(FF) - 1, FF), cF, 2)
    }

    function Ys(FF) {
      var cF = FF.getDay();
      return cF >= 4 || 0 === cF ? cK(FF) : cK.ceil(FF)
    }

    function zs(FF, cF) {
      return FF = Ys(FF), qK(cK.count(YK(FF), FF) + (4 === YK(FF).getDay()), cF, 2)
    }

    function Bs(FF) {
      return FF.getDay()
    }

    function Ss(FF, cF) {
      return qK(WI.count(YK(FF) - 1, FF), cF, 2)
    }

    function Vs(FF, cF) {
      return qK(FF.getFullYear() % 100, cF, 2)
    }

    function ts(FF, cF) {
      return qK((FF = Ys(FF)).getFullYear() % 100, cF, 2)
    }

    function Rs(FF, cF) {
      return qK(FF.getFullYear() % 1e4, cF, 4)
    }

    function ps(FF, cF) {
      var IF = FF.getDay();
      return qK((FF = IF >= 4 || 0 === IF ? cK(FF) : cK.ceil(FF)).getFullYear() % 1e4, cF, 4)
    }

    function fs(FF) {
      var cF = FF.getTimezoneOffset();
      return (cF > 0 ? "-" : (cF *= -1, "+")) + qK(cF / 60 | 0, "0", 2) + qK(cF % 60, "0", 2)
    }

    function Ms(FF, cF) {
      return qK(FF.getUTCDate(), cF, 2)
    }

    function es(FF, cF) {
      return qK(FF.getUTCHours(), cF, 2)
    }

    function Ds(FF, cF) {
      return qK(FF.getUTCHours() % 12 || 12, cF, 2)
    }

    function Ls(FF, cF) {
      return qK(1 + NI.count(zK(FF), FF), cF, 3)
    }

    function Cs(FF, cF) {
      return qK(FF.getUTCMilliseconds(), cF, 3)
    }

    function xs(FF, cF) {
      return Cs(FF, cF) + "000"
    }

    function as(FF, cF) {
      return qK(FF.getUTCMonth() + 1, cF, 2)
    }

    function qs(FF, cF) {
      return qK(FF.getUTCMinutes(), cF, 2)
    }

    function Ps(FF, cF) {
      return qK(FF.getUTCSeconds(), cF, 2)
    }

    function Ts(FF) {
      var cF = FF.getUTCDay();
      return 0 === cF ? 7 : cF
    }

    function ds(FF, cF) {
      return qK(AK.count(zK(FF) - 1, FF), cF, 2)
    }

    function Xs(FF) {
      var cF = FF.getUTCDay();
      return cF >= 4 || 0 === cF ? oK(FF) : oK.ceil(FF)
    }

    function ys(FF, cF) {
      return FF = Xs(FF), qK(oK.count(zK(FF), FF) + (4 === zK(FF).getUTCDay()), cF, 2)
    }

    function ls(FF) {
      return FF.getUTCDay()
    }

    function Hs(FF, cF) {
      return qK(uK.count(zK(FF) - 1, FF), cF, 2)
    }

    function Os(FF, cF) {
      return qK(FF.getUTCFullYear() % 100, cF, 2)
    }

    function Us(FF, cF) {
      return qK((FF = Xs(FF)).getUTCFullYear() % 100, cF, 2)
    }

    function hs(FF, cF) {
      return qK(FF.getUTCFullYear() % 1e4, cF, 4)
    }

    function ms(FF, cF) {
      var IF = FF.getUTCDay();
      return qK((FF = IF >= 4 || 0 === IF ? oK(FF) : oK.ceil(FF)).getUTCFullYear() % 1e4, cF, 4)
    }

    function ns() {
      return "+0000"
    }

    function Zs() {
      return "%"
    }

    function Ns(FF) {
      return +FF
    }

    function ws(FF) {
      return Math.floor(+FF / 1e3)
    }

    function Es(FF) {
      return new Date(FF)
    }

    function gs(FF) {
      return FF instanceof Date ? +FF : +new Date(+FF)
    }

    function Ws(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF) {
      var rF = Lc(),
        GF = rF.invert,
        kF = rF.domain,
        QF = oF(".%L"),
        YF = oF(":%S"),
        zF = oF("%I:%M"),
        BF = oF("%I %p"),
        JF = oF("%a %d"),
        SF = oF("%b %d"),
        VF = oF("%B"),
        tF = oF("%Y");

      function RF(FF) {
        return (bF(FF) < FF ? QF : iF(FF) < FF ? YF : uF(FF) < FF ? zF : AF(FF) < FF ? BF : KF(FF) < FF ? sF(FF) < FF ? JF : SF : IF(FF) < FF ? VF : tF)(FF)
      }
      return rF.invert = function(FF) {
        return new Date(GF(FF))
      }, rF.domain = function(FF) {
        return arguments.length ? kF(Array.from(FF, gs)) : kF().map(Es)
      }, rF.ticks = function(cF) {
        var IF = kF();
        return FF(IF[0], IF[IF.length - 1], null == cF ? 10 : cF)
      }, rF.tickFormat = function(FF, cF) {
        return null == cF ? RF : oF(cF)
      }, rF.nice = function(FF) {
        var IF = kF();
        return FF && "function" === typeof FF.range || (FF = cF(IF[0], IF[IF.length - 1], null == FF ? 10 : FF)), FF ? kF(Ec(IF, FF)) : rF
      }, rF.copy = function() {
        return ec(rF, Ws(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF))
      }, rF
    }

    function vs() {
      return xc.h.apply(Ws(VK, tK, YK, kK, gI, jI, nI, hI, UI, eK).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments)
    }

    function FA() {
      return xc.h.apply(Ws(JK, SK, zK, QK, AK, NI, ZI, mI, UI, DK).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]), arguments)
    }

    function cA() {
      var FF, cF, IF, KF, sF, AF = 0,
        uF = 1,
        iF = Rc,
        bF = !1;

      function oF(cF) {
        return null == cF || isNaN(cF = +cF) ? sF : iF(0 === IF ? .5 : (cF = (KF(cF) - FF) * IF, bF ? Math.max(0, Math.min(1, cF)) : cF))
      }

      function rF(FF) {
        return function(cF) {
          var IF, KF;
          return arguments.length ? ([IF, KF] = cF, iF = FF(IF, KF), oF) : [iF(0), iF(1)]
        }
      }
      return oF.domain = function(sF) {
          return arguments.length ? ([AF, uF] = sF, FF = KF(AF = +AF), cF = KF(uF = +uF), IF = FF === cF ? 0 : 1 / (cF - FF), oF) : [AF, uF]
        }, oF.clamp = function(FF) {
          return arguments.length ? (bF = !!FF, oF) : bF
        }, oF.interpolator = function(FF) {
          return arguments.length ? (iF = FF, oF) : iF
        }, oF.range = rF(Jc), oF.rangeRound = rF(Sc), oF.unknown = function(FF) {
          return arguments.length ? (sF = FF, oF) : sF
        },
        function(sF) {
          return KF = sF, FF = sF(AF), cF = sF(uF), IF = FF === cF ? 0 : 1 / (cF - FF), oF
        }
    }

    function IA(FF, cF) {
      return cF.domain(FF.domain()).interpolator(FF.interpolator()).clamp(FF.clamp()).unknown(FF.unknown())
    }

    function KA() {
      var FF = jc(cA()(Rc));
      return FF.copy = function() {
        return IA(FF, KA())
      }, xc.d.apply(FF, arguments)
    }

    function sA() {
      var FF = KI(cA()).domain([1, 10]);
      return FF.copy = function() {
        return IA(FF, sA()).base(FF.base())
      }, xc.d.apply(FF, arguments)
    }

    function AA() {
      var FF = iI(cA());
      return FF.copy = function() {
        return IA(FF, AA()).constant(FF.constant())
      }, xc.d.apply(FF, arguments)
    }

    function uA() {
      var FF = QI(cA());
      return FF.copy = function() {
        return IA(FF, uA()).exponent(FF.exponent())
      }, xc.d.apply(FF, arguments)
    }

    function iA() {
      return uA.apply(null, arguments).exponent(.5)
    }

    function bA() {
      var FF = [],
        cF = Rc;

      function IF(IF) {
        if (null != IF && !isNaN(IF = +IF)) return cF((VF(FF, IF, 1) - 1) / (FF.length - 1))
      }
      return IF.domain = function(cF) {
        if (!arguments.length) return FF.slice();
        FF = [];
        for (let IF of cF) null == IF || isNaN(IF = +IF) || FF.push(IF);
        return FF.sort(kF), IF
      }, IF.interpolator = function(FF) {
        return arguments.length ? (cF = FF, IF) : cF
      }, IF.range = function() {
        return FF.map(((IF, KF) => cF(KF / (FF.length - 1))))
      }, IF.quantiles = function(cF) {
        return Array.from({
          length: cF + 1
        }, ((IF, KF) => MI(FF, KF / cF)))
      }, IF.copy = function() {
        return bA(cF).domain(FF)
      }, xc.d.apply(IF, arguments)
    }

    function oA() {
      var FF, cF, IF, KF, sF, AF, uF, iF = 0,
        bF = .5,
        oF = 1,
        rF = 1,
        GF = Rc,
        kF = !1;

      function QF(FF) {
        return isNaN(FF = +FF) ? uF : (FF = .5 + ((FF = +AF(FF)) - cF) * (rF * FF < rF * cF ? KF : sF), GF(kF ? Math.max(0, Math.min(1, FF)) : FF))
      }

      function YF(FF) {
        return function(cF) {
          var IF, KF, sF;
          return arguments.length ? ([IF, KF, sF] = cF, GF = function(FF, cF) {
            void 0 === cF && (cF = FF, FF = Jc);
            for (var IF = 0, KF = cF.length - 1, sF = cF[0], AF = new Array(KF < 0 ? 0 : KF); IF < KF;) AF[IF] = FF(sF, sF = cF[++IF]);
            return function(FF) {
              var cF = Math.max(0, Math.min(KF - 1, Math.floor(FF *= KF)));
              return AF[cF](FF - cF)
            }
          }(FF, [IF, KF, sF]), QF) : [GF(0), GF(.5), GF(1)]
        }
      }
      return QF.domain = function(uF) {
          return arguments.length ? ([iF, bF, oF] = uF, FF = AF(iF = +iF), cF = AF(bF = +bF), IF = AF(oF = +oF), KF = FF === cF ? 0 : .5 / (cF - FF), sF = cF === IF ? 0 : .5 / (IF - cF), rF = cF < FF ? -1 : 1, QF) : [iF, bF, oF]
        }, QF.clamp = function(FF) {
          return arguments.length ? (kF = !!FF, QF) : kF
        }, QF.interpolator = function(FF) {
          return arguments.length ? (GF = FF, QF) : GF
        }, QF.range = YF(Jc), QF.rangeRound = YF(Sc), QF.unknown = function(FF) {
          return arguments.length ? (uF = FF, QF) : uF
        },
        function(uF) {
          return AF = uF, FF = uF(iF), cF = uF(bF), IF = uF(oF), KF = FF === cF ? 0 : .5 / (cF - FF), sF = cF === IF ? 0 : .5 / (IF - cF), rF = cF < FF ? -1 : 1, QF
        }
    }

    function rA() {
      var FF = jc(oA()(Rc));
      return FF.copy = function() {
        return IA(FF, rA())
      }, xc.d.apply(FF, arguments)
    }

    function GA() {
      var FF = KI(oA()).domain([.1, 1, 10]);
      return FF.copy = function() {
        return IA(FF, GA()).base(FF.base())
      }, xc.d.apply(FF, arguments)
    }

    function kA() {
      var FF = iI(oA());
      return FF.copy = function() {
        return IA(FF, kA()).constant(FF.constant())
      }, xc.d.apply(FF, arguments)
    }

    function QA() {
      var FF = QI(oA());
      return FF.copy = function() {
        return IA(FF, QA()).exponent(FF.exponent())
      }, xc.d.apply(FF, arguments)
    }

    function YA() {
      return QA.apply(null, arguments).exponent(.5)
    }

    function zA(FF, cF) {
      if ((sF = FF.length) > 1)
        for (var IF, KF, sF, AF = 1, uF = FF[cF[0]], iF = uF.length; AF < sF; ++AF)
          for (KF = uF, uF = FF[cF[AF]], IF = 0; IF < iF; ++IF) uF[IF][1] += uF[IF][0] = isNaN(KF[IF][1]) ? KF[IF][0] : KF[IF][1]
    }! function(FF) {
      MK = function(FF) {
        var cF = FF.dateTime,
          IF = FF.date,
          KF = FF.time,
          sF = FF.periods,
          AF = FF.days,
          uF = FF.shortDays,
          iF = FF.months,
          bF = FF.shortMonths,
          oF = TK(sF),
          rF = dK(sF),
          GF = TK(AF),
          kF = dK(AF),
          QF = TK(uF),
          YF = dK(uF),
          zF = TK(iF),
          BF = dK(iF),
          JF = TK(bF),
          SF = dK(bF),
          VF = {
            a: function(FF) {
              return uF[FF.getDay()]
            },
            A: function(FF) {
              return AF[FF.getDay()]
            },
            b: function(FF) {
              return bF[FF.getMonth()]
            },
            B: function(FF) {
              return iF[FF.getMonth()]
            },
            c: null,
            d: Ks,
            e: Ks,
            f: bs,
            g: ts,
            G: ps,
            H: ss,
            I: As,
            j: us,
            L: is,
            m: os,
            M: rs,
            p: function(FF) {
              return sF[+(FF.getHours() >= 12)]
            },
            q: function(FF) {
              return 1 + ~~(FF.getMonth() / 3)
            },
            Q: Ns,
            s: ws,
            S: Gs,
            u: ks,
            U: Qs,
            V: zs,
            w: Bs,
            W: Ss,
            x: null,
            X: null,
            y: Vs,
            Y: Rs,
            Z: fs,
            "%": Zs
          },
          tF = {
            a: function(FF) {
              return uF[FF.getUTCDay()]
            },
            A: function(FF) {
              return AF[FF.getUTCDay()]
            },
            b: function(FF) {
              return bF[FF.getUTCMonth()]
            },
            B: function(FF) {
              return iF[FF.getUTCMonth()]
            },
            c: null,
            d: Ms,
            e: Ms,
            f: xs,
            g: Us,
            G: ms,
            H: es,
            I: Ds,
            j: Ls,
            L: Cs,
            m: as,
            M: qs,
            p: function(FF) {
              return sF[+(FF.getUTCHours() >= 12)]
            },
            q: function(FF) {
              return 1 + ~~(FF.getUTCMonth() / 3)
            },
            Q: Ns,
            s: ws,
            S: Ps,
            u: Ts,
            U: ds,
            V: ys,
            w: ls,
            W: Hs,
            x: null,
            X: null,
            y: Os,
            Y: hs,
            Z: ns,
            "%": Zs
          },
          RF = {
            a: function(FF, cF, IF) {
              var KF = QF.exec(cF.slice(IF));
              return KF ? (FF.w = YF.get(KF[0].toLowerCase()), IF + KF[0].length) : -1
            },
            A: function(FF, cF, IF) {
              var KF = GF.exec(cF.slice(IF));
              return KF ? (FF.w = kF.get(KF[0].toLowerCase()), IF + KF[0].length) : -1
            },
            b: function(FF, cF, IF) {
              var KF = JF.exec(cF.slice(IF));
              return KF ? (FF.m = SF.get(KF[0].toLowerCase()), IF + KF[0].length) : -1
            },
            B: function(FF, cF, IF) {
              var KF = zF.exec(cF.slice(IF));
              return KF ? (FF.m = BF.get(KF[0].toLowerCase()), IF + KF[0].length) : -1
            },
            c: function(FF, IF, KF) {
              return MF(FF, cF, IF, KF)
            },
            d: jK,
            e: jK,
            f: vK,
            g: hK,
            G: UK,
            H: wK,
            I: wK,
            j: NK,
            L: WK,
            m: ZK,
            M: EK,
            p: function(FF, cF, IF) {
              var KF = oF.exec(cF.slice(IF));
              return KF ? (FF.p = rF.get(KF[0].toLowerCase()), IF + KF[0].length) : -1
            },
            q: nK,
            Q: cs,
            s: Is,
            S: gK,
            u: yK,
            U: lK,
            V: HK,
            w: XK,
            W: OK,
            x: function(FF, cF, KF) {
              return MF(FF, IF, cF, KF)
            },
            X: function(FF, cF, IF) {
              return MF(FF, KF, cF, IF)
            },
            y: hK,
            Y: UK,
            Z: mK,
            "%": Fs
          };

        function pF(FF, cF) {
          return function(IF) {
            var KF, sF, AF, uF = [],
              iF = -1,
              bF = 0,
              oF = FF.length;
            for (IF instanceof Date || (IF = new Date(+IF)); ++iF < oF;) 37 === FF.charCodeAt(iF) && (uF.push(FF.slice(bF, iF)), null != (sF = LK[KF = FF.charAt(++iF)]) ? KF = FF.charAt(++iF) : sF = "e" === KF ? " " : "0", (AF = cF[KF]) && (KF = AF(IF, sF)), uF.push(KF), bF = iF + 1);
            return uF.push(FF.slice(bF, iF)), uF.join("")
          }
        }

        function fF(FF, cF) {
          return function(IF) {
            var KF, sF, AF = fK(1900, void 0, 1);
            if (MF(AF, FF, IF += "", 0) != IF.length) return null;
            if ("Q" in AF) return new Date(AF.Q);
            if ("s" in AF) return new Date(1e3 * AF.s + ("L" in AF ? AF.L : 0));
            if (cF && !("Z" in AF) && (AF.Z = 0), "p" in AF && (AF.H = AF.H % 12 + 12 * AF.p), void 0 === AF.m && (AF.m = "q" in AF ? AF.q : 0), "V" in AF) {
              if (AF.V < 1 || AF.V > 53) return null;
              "w" in AF || (AF.w = 1), "Z" in AF ? (sF = (KF = pK(fK(AF.y, 0, 1))).getUTCDay(), KF = sF > 4 || 0 === sF ? uK.ceil(KF) : uK(KF), KF = NI.offset(KF, 7 * (AF.V - 1)), AF.y = KF.getUTCFullYear(), AF.m = KF.getUTCMonth(), AF.d = KF.getUTCDate() + (AF.w + 6) % 7) : (sF = (KF = RK(fK(AF.y, 0, 1))).getDay(), KF = sF > 4 || 0 === sF ? WI.ceil(KF) : WI(KF), KF = jI.offset(KF, 7 * (AF.V - 1)), AF.y = KF.getFullYear(), AF.m = KF.getMonth(), AF.d = KF.getDate() + (AF.w + 6) % 7)
            } else("W" in AF || "U" in AF) && ("w" in AF || (AF.w = "u" in AF ? AF.u % 7 : "W" in AF ? 1 : 0), sF = "Z" in AF ? pK(fK(AF.y, 0, 1)).getUTCDay() : RK(fK(AF.y, 0, 1)).getDay(), AF.m = 0, AF.d = "W" in AF ? (AF.w + 6) % 7 + 7 * AF.W - (sF + 5) % 7 : AF.w + 7 * AF.U - (sF + 6) % 7);
            return "Z" in AF ? (AF.H += AF.Z / 100 | 0, AF.M += AF.Z % 100, pK(AF)) : RK(AF)
          }
        }

        function MF(FF, cF, IF, KF) {
          for (var sF, AF, uF = 0, iF = cF.length, bF = IF.length; uF < iF;) {
            if (KF >= bF) return -1;
            if (37 === (sF = cF.charCodeAt(uF++))) {
              if (sF = cF.charAt(uF++), !(AF = RF[sF in LK ? cF.charAt(uF++) : sF]) || (KF = AF(FF, IF, KF)) < 0) return -1
            } else if (sF != IF.charCodeAt(KF++)) return -1
          }
          return KF
        }
        return VF.x = pF(IF, VF), VF.X = pF(KF, VF), VF.c = pF(cF, VF), tF.x = pF(IF, tF), tF.X = pF(KF, tF), tF.c = pF(cF, tF), {
          format: function(FF) {
            var cF = pF(FF += "", VF);
            return cF.toString = function() {
              return FF
            }, cF
          },
          parse: function(FF) {
            var cF = fF(FF += "", !1);
            return cF.toString = function() {
              return FF
            }, cF
          },
          utcFormat: function(FF) {
            var cF = pF(FF += "", tF);
            return cF.toString = function() {
              return FF
            }, cF
          },
          utcParse: function(FF) {
            var cF = fF(FF += "", !0);
            return cF.toString = function() {
              return FF
            }, cF
          }
        }
      }(FF), eK = MK.format, MK.parse, DK = MK.utcFormat, MK.utcParse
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
    var BA = IF(8023),
      JA = IF(7896);

    function SA(FF) {
      for (var cF = FF.length, IF = new Array(cF); --cF >= 0;) IF[cF] = cF;
      return IF
    }

    function VA(FF, cF) {
      return FF[cF]
    }

    function tA(FF) {
      const cF = [];
      return cF.key = FF, cF
    }
    var RA = IF(7959),
      pA = IF.n(RA),
      fA = IF(7976),
      MA = IF.n(fA),
      eA = IF(7169),
      DA = IF.n(eA),
      LA = IF(7015),
      CA = IF.n(LA),
      xA = IF(6903),
      aA = IF.n(xA),
      qA = IF(6924),
      PA = IF.n(qA),
      TA = IF(7993),
      dA = IF.n(TA),
      XA = IF(6915),
      yA = IF.n(XA),
      lA = IF(7837),
      HA = IF.n(lA),
      OA = IF(8004),
      UA = IF.n(OA),
      hA = IF(7270),
      mA = IF.n(hA),
      nA = IF(8009),
      ZA = IF.n(nA);

    function jA(FF) {
      return function(FF) {
        if (Array.isArray(FF)) return NA(FF)
      }(FF) || function(FF) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(FF)) return Array.from(FF)
      }(FF) || function(FF, cF) {
        if (!FF) return;
        if ("string" === typeof FF) return NA(FF, cF);
        var IF = Object.prototype.toString.call(FF).slice(8, -1);
        "Object" === IF && FF.constructor && (IF = FF.constructor.name);
        if ("Map" === IF || "Set" === IF) return Array.from(FF);
        if ("Arguments" === IF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(IF)) return NA(FF, cF)
      }(FF) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function NA(FF, cF) {
      (null == cF || cF > FF.length) && (cF = FF.length);
      for (var IF = 0, KF = new Array(cF); IF < cF; IF++) KF[IF] = FF[IF];
      return KF
    }
    var wA = function(FF) {
        return FF
      },
      EA = {
        "@@functional/placeholder": !0
      },
      gA = function(FF) {
        return FF === EA
      },
      WA = function(FF) {
        return function cF() {
          return 0 === arguments.length || 1 === arguments.length && gA(arguments.length <= 0 ? void 0 : arguments[0]) ? cF : FF.apply(void 0, arguments)
        }
      },
      vA = function FF(cF, IF) {
        return 1 === cF ? IF : WA((function() {
          for (var KF = arguments.length, sF = new Array(KF), AF = 0; AF < KF; AF++) sF[AF] = arguments[AF];
          var uF = sF.filter((function(FF) {
            return FF !== EA
          })).length;
          return uF >= cF ? IF.apply(void 0, sF) : FF(cF - uF, WA((function() {
            for (var FF = arguments.length, cF = new Array(FF), KF = 0; KF < FF; KF++) cF[KF] = arguments[KF];
            var AF = sF.map((function(FF) {
              return gA(FF) ? cF.shift() : FF
            }));
            return IF.apply(void 0, jA(AF).concat(cF))
          })))
        }))
      },
      Fu = function(FF) {
        return vA(FF.length, FF)
      },
      cu = function(FF, cF) {
        for (var IF = [], KF = FF; KF < cF; ++KF) IF[KF - FF] = KF;
        return IF
      },
      Iu = Fu((function(FF, cF) {
        return Array.isArray(cF) ? cF.map(FF) : Object.keys(cF).map((function(FF) {
          return cF[FF]
        })).map(FF)
      })),
      Ku = function() {
        for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
        if (!cF.length) return wA;
        var KF = cF.reverse(),
          sF = KF[0],
          AF = KF.slice(1);
        return function() {
          return AF.reduce((function(FF, cF) {
            return cF(FF)
          }), sF.apply(void 0, arguments))
        }
      },
      su = function(FF) {
        return Array.isArray(FF) ? FF.reverse() : FF.split("").reverse.join("")
      },
      Au = function(FF) {
        var cF = null,
          IF = null;
        return function() {
          for (var KF = arguments.length, sF = new Array(KF), AF = 0; AF < KF; AF++) sF[AF] = arguments[AF];
          return cF && sF.every((function(FF, IF) {
            return FF === cF[IF]
          })) ? IF : (cF = sF, IF = FF.apply(void 0, sF))
        }
      };
    const uu = {
      rangeStep: function(FF, cF, IF) {
        for (var KF = new(ZA())(FF), sF = 0, AF = []; KF.lt(cF) && sF < 1e5;) AF.push(KF.toNumber()), KF = KF.add(IF), sF++;
        return AF
      },
      getDigitCount: function(FF) {
        return 0 === FF ? 1 : Math.floor(new(ZA())(FF).abs().log(10).toNumber()) + 1
      },
      interpolateNumber: Fu((function(FF, cF, IF) {
        var KF = +FF;
        return KF + IF * (+cF - KF)
      })),
      uninterpolateNumber: Fu((function(FF, cF, IF) {
        var KF = cF - +FF;
        return (IF - FF) / (KF = KF || 1 / 0)
      })),
      uninterpolateTruncation: Fu((function(FF, cF, IF) {
        var KF = cF - +FF;
        return KF = KF || 1 / 0, Math.max(0, Math.min(1, (IF - FF) / KF))
      }))
    };

    function iu(FF) {
      return function(FF) {
        if (Array.isArray(FF)) return ru(FF)
      }(FF) || function(FF) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(FF)) return Array.from(FF)
      }(FF) || ou(FF) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function bu(FF, cF) {
      return function(FF) {
        if (Array.isArray(FF)) return FF
      }(FF) || function(FF, cF) {
        if ("undefined" === typeof Symbol || !(Symbol.iterator in Object(FF))) return;
        var IF = [],
          KF = !0,
          sF = !1,
          AF = void 0;
        try {
          for (var uF, iF = FF[Symbol.iterator](); !(KF = (uF = iF.next()).done) && (IF.push(uF.value), !cF || IF.length !== cF); KF = !0);
        } catch (bF) {
          sF = !0, AF = bF
        } finally {
          try {
            KF || null == iF.return || iF.return()
          } finally {
            if (sF) throw AF
          }
        }
        return IF
      }(FF, cF) || ou(FF, cF) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ou(FF, cF) {
      if (FF) {
        if ("string" === typeof FF) return ru(FF, cF);
        var IF = Object.prototype.toString.call(FF).slice(8, -1);
        return "Object" === IF && FF.constructor && (IF = FF.constructor.name), "Map" === IF || "Set" === IF ? Array.from(FF) : "Arguments" === IF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(IF) ? ru(FF, cF) : void 0
      }
    }

    function ru(FF, cF) {
      (null == cF || cF > FF.length) && (cF = FF.length);
      for (var IF = 0, KF = new Array(cF); IF < cF; IF++) KF[IF] = FF[IF];
      return KF
    }

    function Gu(FF) {
      var cF = bu(FF, 2),
        IF = cF[0],
        KF = cF[1],
        sF = IF,
        AF = KF;
      return IF > KF && (sF = KF, AF = IF), [sF, AF]
    }

    function ku(FF, cF, IF) {
      if (FF.lte(0)) return new(ZA())(0);
      var KF = uu.getDigitCount(FF.toNumber()),
        sF = new(ZA())(10).pow(KF),
        AF = FF.div(sF),
        uF = 1 !== KF ? .05 : .1,
        iF = new(ZA())(Math.ceil(AF.div(uF).toNumber())).add(IF).mul(uF).mul(sF);
      return cF ? iF : new(ZA())(Math.ceil(iF))
    }

    function Qu(FF, cF, IF) {
      var KF = 1,
        sF = new(ZA())(FF);
      if (!sF.isint() && IF) {
        var AF = Math.abs(FF);
        AF < 1 ? (KF = new(ZA())(10).pow(uu.getDigitCount(FF) - 1), sF = new(ZA())(Math.floor(sF.div(KF).toNumber())).mul(KF)) : AF > 1 && (sF = new(ZA())(Math.floor(FF)))
      } else 0 === FF ? sF = new(ZA())(Math.floor((cF - 1) / 2)) : IF || (sF = new(ZA())(Math.floor(FF)));
      var uF = Math.floor((cF - 1) / 2);
      return Ku(Iu((function(FF) {
        return sF.add(new(ZA())(FF - uF).mul(KF)).toNumber()
      })), cu)(0, cF)
    }

    function Yu(FF, cF, IF, KF) {
      var sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      if (!Number.isFinite((cF - FF) / (IF - 1))) return {
        step: new(ZA())(0),
        tickMin: new(ZA())(0),
        tickMax: new(ZA())(0)
      };
      var AF, uF = ku(new(ZA())(cF).sub(FF).div(IF - 1), KF, sF);
      AF = FF <= 0 && cF >= 0 ? new(ZA())(0) : (AF = new(ZA())(FF).add(cF).div(2)).sub(new(ZA())(AF).mod(uF));
      var iF = Math.ceil(AF.sub(FF).div(uF).toNumber()),
        bF = Math.ceil(new(ZA())(cF).sub(AF).div(uF).toNumber()),
        oF = iF + bF + 1;
      return oF > IF ? Yu(FF, cF, IF, KF, sF + 1) : (oF < IF && (bF = cF > 0 ? bF + (IF - oF) : bF, iF = cF > 0 ? iF : iF + (IF - oF)), {
        step: uF,
        tickMin: AF.sub(new(ZA())(iF).mul(uF)),
        tickMax: AF.add(new(ZA())(bF).mul(uF))
      })
    }
    var zu = Au((function(FF) {
        var cF = bu(FF, 2),
          IF = cF[0],
          KF = cF[1],
          sF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          AF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          uF = Math.max(sF, 2),
          iF = bu(Gu([IF, KF]), 2),
          bF = iF[0],
          oF = iF[1];
        if (bF === -1 / 0 || oF === 1 / 0) {
          var rF = oF === 1 / 0 ? [bF].concat(iu(cu(0, sF - 1).map((function() {
            return 1 / 0
          })))) : [].concat(iu(cu(0, sF - 1).map((function() {
            return -1 / 0
          }))), [oF]);
          return IF > KF ? su(rF) : rF
        }
        if (bF === oF) return Qu(bF, sF, AF);
        var GF = Yu(bF, oF, uF, AF),
          kF = GF.step,
          QF = GF.tickMin,
          YF = GF.tickMax,
          zF = uu.rangeStep(QF, YF.add(new(ZA())(.1).mul(kF)), kF);
        return IF > KF ? su(zF) : zF
      })),
      Bu = (Au((function(FF) {
        var cF = bu(FF, 2),
          IF = cF[0],
          KF = cF[1],
          sF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          AF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          uF = Math.max(sF, 2),
          iF = bu(Gu([IF, KF]), 2),
          bF = iF[0],
          oF = iF[1];
        if (bF === -1 / 0 || oF === 1 / 0) return [IF, KF];
        if (bF === oF) return Qu(bF, sF, AF);
        var rF = ku(new(ZA())(oF).sub(bF).div(uF - 1), AF, 0),
          GF = Ku(Iu((function(FF) {
            return new(ZA())(bF).add(new(ZA())(FF).mul(rF)).toNumber()
          })), cu)(0, uF).filter((function(FF) {
            return FF >= bF && FF <= oF
          }));
        return IF > KF ? su(GF) : GF
      })), Au((function(FF, cF) {
        var IF = bu(FF, 2),
          KF = IF[0],
          sF = IF[1],
          AF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          uF = bu(Gu([KF, sF]), 2),
          iF = uF[0],
          bF = uF[1];
        if (iF === -1 / 0 || bF === 1 / 0) return [KF, sF];
        if (iF === bF) return [iF];
        var oF = Math.max(cF, 2),
          rF = ku(new(ZA())(bF).sub(iF).div(oF - 1), AF, 0),
          GF = [].concat(iu(uu.rangeStep(new(ZA())(iF), new(ZA())(bF).sub(new(ZA())(.99).mul(rF)), rF)), [bF]);
        return KF > sF ? su(GF) : GF
      }))),
      Ju = IF(8012),
      Su = IF(6901),
      Vu = IF(7179),
      tu = IF(8021);

    function Ru(FF) {
      return Ru = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, Ru(FF)
    }

    function pu(FF) {
      return function(FF) {
        if (Array.isArray(FF)) return fu(FF)
      }(FF) || function(FF) {
        if ("undefined" !== typeof Symbol && null != FF[Symbol.iterator] || null != FF["@@iterator"]) return Array.from(FF)
      }(FF) || function(FF, cF) {
        if (!FF) return;
        if ("string" === typeof FF) return fu(FF, cF);
        var IF = Object.prototype.toString.call(FF).slice(8, -1);
        "Object" === IF && FF.constructor && (IF = FF.constructor.name);
        if ("Map" === IF || "Set" === IF) return Array.from(FF);
        if ("Arguments" === IF || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(IF)) return fu(FF, cF)
      }(FF) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function fu(FF, cF) {
      (null == cF || cF > FF.length) && (cF = FF.length);
      for (var IF = 0, KF = new Array(cF); IF < cF; IF++) KF[IF] = FF[IF];
      return KF
    }

    function Mu(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function eu(FF) {
      for (var cF = 1; cF < arguments.length; cF++) {
        var IF = null != arguments[cF] ? arguments[cF] : {};
        cF % 2 ? Mu(Object(IF), !0).forEach((function(cF) {
          Du(FF, cF, IF[cF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : Mu(Object(IF)).forEach((function(cF) {
          Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
        }))
      }
      return FF
    }

    function Du(FF, cF, IF) {
      return (cF = function(FF) {
        var cF = function(FF, cF) {
          if ("object" != Ru(FF) || !FF) return FF;
          var IF = FF[Symbol.toPrimitive];
          if (void 0 !== IF) {
            var KF = IF.call(FF, cF || "default");
            if ("object" != Ru(KF)) return KF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === cF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == Ru(cF) ? cF : cF + ""
      }(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }

    function Lu(FF, cF, IF) {
      return DA()(FF) || DA()(cF) ? IF : (0, Su.u)(cF) ? PA()(FF, cF, IF) : CA()(cF) ? cF(FF) : IF
    }

    function Cu(FF, cF, IF, KF) {
      var sF = dA()(FF, (function(FF) {
        return Lu(FF, cF)
      }));
      if ("number" === IF) {
        var AF = sF.filter((function(FF) {
          return (0, Su.x)(FF) || parseFloat(FF)
        }));
        return AF.length ? [MA()(AF), pA()(AF)] : [1 / 0, -1 / 0]
      }
      return (KF ? sF.filter((function(FF) {
        return !DA()(FF)
      })) : sF).map((function(FF) {
        return (0, Su.u)(FF) || FF instanceof Date ? FF : ""
      }))
    }
    var xu = function(FF) {
        var cF, IF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          KF = arguments.length > 2 ? arguments[2] : void 0,
          sF = arguments.length > 3 ? arguments[3] : void 0,
          AF = -1,
          uF = null !== (cF = null === IF || void 0 === IF ? void 0 : IF.length) && void 0 !== cF ? cF : 0;
        if (uF <= 1) return 0;
        if (sF && "angleAxis" === sF.axisType && Math.abs(Math.abs(sF.range[1] - sF.range[0]) - 360) <= 1e-6)
          for (var iF = sF.range, bF = 0; bF < uF; bF++) {
            var oF = bF > 0 ? KF[bF - 1].coordinate : KF[uF - 1].coordinate,
              rF = KF[bF].coordinate,
              GF = bF >= uF - 1 ? KF[0].coordinate : KF[bF + 1].coordinate,
              kF = void 0;
            if ((0, Su.D)(rF - oF) !== (0, Su.D)(GF - rF)) {
              var QF = [];
              if ((0, Su.D)(GF - rF) === (0, Su.D)(iF[1] - iF[0])) {
                kF = GF;
                var YF = rF + iF[1] - iF[0];
                QF[0] = Math.min(YF, (YF + oF) / 2), QF[1] = Math.max(YF, (YF + oF) / 2)
              } else {
                kF = oF;
                var zF = GF + iF[1] - iF[0];
                QF[0] = Math.min(rF, (zF + rF) / 2), QF[1] = Math.max(rF, (zF + rF) / 2)
              }
              var BF = [Math.min(rF, (kF + rF) / 2), Math.max(rF, (kF + rF) / 2)];
              if (FF > BF[0] && FF <= BF[1] || FF >= QF[0] && FF <= QF[1]) {
                AF = KF[bF].index;
                break
              }
            } else {
              var JF = Math.min(oF, GF),
                SF = Math.max(oF, GF);
              if (FF > (JF + rF) / 2 && FF <= (SF + rF) / 2) {
                AF = KF[bF].index;
                break
              }
            }
          } else
            for (var VF = 0; VF < uF; VF++)
              if (0 === VF && FF <= (IF[VF].coordinate + IF[VF + 1].coordinate) / 2 || VF > 0 && VF < uF - 1 && FF > (IF[VF].coordinate + IF[VF - 1].coordinate) / 2 && FF <= (IF[VF].coordinate + IF[VF + 1].coordinate) / 2 || VF === uF - 1 && FF > (IF[VF].coordinate + IF[VF - 1].coordinate) / 2) {
                AF = IF[VF].index;
                break
              } return AF
      },
      au = function(FF) {
        var cF, IF, KF = FF.type.displayName,
          sF = null !== (cF = FF.type) && void 0 !== cF && cF.defaultProps ? eu(eu({}, FF.type.defaultProps), FF.props) : FF.props,
          AF = sF.stroke,
          uF = sF.fill;
        switch (KF) {
          case "Line":
            IF = AF;
            break;
          case "Area":
          case "Radar":
            IF = AF && "none" !== AF ? AF : uF;
            break;
          default:
            IF = uF
        }
        return IF
      },
      qu = function(FF) {
        var cF = FF.barSize,
          IF = FF.totalSize,
          KF = FF.stackGroups,
          sF = void 0 === KF ? {} : KF;
        if (!sF) return {};
        for (var AF = {}, uF = Object.keys(sF), iF = 0, bF = uF.length; iF < bF; iF++)
          for (var oF = sF[uF[iF]].stackGroups, rF = Object.keys(oF), GF = 0, kF = rF.length; GF < kF; GF++) {
            var QF = oF[rF[GF]],
              YF = QF.items,
              zF = QF.cateAxisId,
              BF = YF.filter((function(FF) {
                return (0, Vu.k)(FF.type).indexOf("Bar") >= 0
              }));
            if (BF && BF.length) {
              var JF = BF[0].type.defaultProps,
                SF = void 0 !== JF ? eu(eu({}, JF), BF[0].props) : BF[0].props,
                VF = SF.barSize,
                tF = SF[zF];
              AF[tF] || (AF[tF] = []);
              var RF = DA()(VF) ? cF : VF;
              AF[tF].push({
                item: BF[0],
                stackList: BF.slice(1),
                barSize: DA()(RF) ? void 0 : (0, Su.m)(RF, IF, 0)
              })
            }
          }
        return AF
      },
      Pu = function(FF) {
        var cF = FF.barGap,
          IF = FF.barCategoryGap,
          KF = FF.bandSize,
          sF = FF.sizeList,
          AF = void 0 === sF ? [] : sF,
          uF = FF.maxBarSize,
          iF = AF.length;
        if (iF < 1) return null;
        var bF, oF = (0, Su.m)(cF, KF, 0, !0),
          rF = [];
        if (AF[0].barSize === +AF[0].barSize) {
          var GF = !1,
            kF = KF / iF,
            QF = AF.reduce((function(FF, cF) {
              return FF + cF.barSize || 0
            }), 0);
          (QF += (iF - 1) * oF) >= KF && (QF -= (iF - 1) * oF, oF = 0), QF >= KF && kF > 0 && (GF = !0, QF = iF * (kF *= .9));
          var YF = {
            offset: ((KF - QF) / 2 | 0) - oF,
            size: 0
          };
          bF = AF.reduce((function(FF, cF) {
            var IF = {
                item: cF.item,
                position: {
                  offset: YF.offset + YF.size + oF,
                  size: GF ? kF : cF.barSize
                }
              },
              KF = [].concat(pu(FF), [IF]);
            return YF = KF[KF.length - 1].position, cF.stackList && cF.stackList.length && cF.stackList.forEach((function(FF) {
              KF.push({
                item: FF,
                position: YF
              })
            })), KF
          }), rF)
        } else {
          var zF = (0, Su.m)(IF, KF, 0, !0);
          KF - 2 * zF - (iF - 1) * oF <= 0 && (oF = 0);
          var BF = (KF - 2 * zF - (iF - 1) * oF) / iF;
          BF > 1 && (BF >>= 0);
          var JF = uF === +uF ? Math.min(BF, uF) : BF;
          bF = AF.reduce((function(FF, cF, IF) {
            var KF = [].concat(pu(FF), [{
              item: cF.item,
              position: {
                offset: zF + (BF + oF) * IF + (BF - JF) / 2,
                size: JF
              }
            }]);
            return cF.stackList && cF.stackList.length && cF.stackList.forEach((function(FF) {
              KF.push({
                item: FF,
                position: KF[KF.length - 1].position
              })
            })), KF
          }), rF)
        }
        return bF
      },
      Tu = function(FF, cF, IF, KF) {
        var sF = IF.children,
          AF = IF.width,
          uF = IF.margin,
          iF = AF - (uF.left || 0) - (uF.right || 0),
          bF = (0, tu.e)({
            children: sF,
            legendWidth: iF
          });
        if (bF) {
          var oF = KF || {},
            rF = oF.width,
            GF = oF.height,
            kF = bF.align,
            QF = bF.verticalAlign,
            YF = bF.layout;
          if (("vertical" === YF || "horizontal" === YF && "middle" === QF) && "center" !== kF && (0, Su.x)(FF[kF])) return eu(eu({}, FF), {}, Du({}, kF, FF[kF] + (rF || 0)));
          if (("horizontal" === YF || "vertical" === YF && "center" === kF) && "middle" !== QF && (0, Su.x)(FF[QF])) return eu(eu({}, FF), {}, Du({}, QF, FF[QF] + (GF || 0)))
        }
        return FF
      },
      du = function(FF, cF, IF, KF, sF) {
        var AF = cF.props.children,
          uF = (0, Vu.f)(AF, Ju.b).filter((function(FF) {
            return function(FF, cF, IF) {
              return !!DA()(cF) || ("horizontal" === FF ? "yAxis" === cF : "vertical" === FF || "x" === IF ? "xAxis" === cF : "y" !== IF || "yAxis" === cF)
            }(KF, sF, FF.props.direction)
          }));
        if (uF && uF.length) {
          var iF = uF.map((function(FF) {
            return FF.props.dataKey
          }));
          return FF.reduce((function(FF, cF) {
            var KF = Lu(cF, IF);
            if (DA()(KF)) return FF;
            var sF = Array.isArray(KF) ? [MA()(KF), pA()(KF)] : [KF, KF],
              AF = iF.reduce((function(FF, IF) {
                var KF = Lu(cF, IF, 0),
                  AF = sF[0] - Math.abs(Array.isArray(KF) ? KF[0] : KF),
                  uF = sF[1] + Math.abs(Array.isArray(KF) ? KF[1] : KF);
                return [Math.min(AF, FF[0]), Math.max(uF, FF[1])]
              }), [1 / 0, -1 / 0]);
            return [Math.min(AF[0], FF[0]), Math.max(AF[1], FF[1])]
          }), [1 / 0, -1 / 0])
        }
        return null
      },
      Xu = function(FF, cF, IF, KF, sF) {
        var AF = cF.map((function(cF) {
          return du(FF, cF, IF, sF, KF)
        })).filter((function(FF) {
          return !DA()(FF)
        }));
        return AF && AF.length ? AF.reduce((function(FF, cF) {
          return [Math.min(FF[0], cF[0]), Math.max(FF[1], cF[1])]
        }), [1 / 0, -1 / 0]) : null
      },
      yu = function(FF, cF, IF, KF, sF) {
        var AF = cF.map((function(cF) {
          var AF = cF.props.dataKey;
          return "number" === IF && AF && du(FF, cF, AF, KF) || Cu(FF, AF, IF, sF)
        }));
        if ("number" === IF) return AF.reduce((function(FF, cF) {
          return [Math.min(FF[0], cF[0]), Math.max(FF[1], cF[1])]
        }), [1 / 0, -1 / 0]);
        var uF = {};
        return AF.reduce((function(FF, cF) {
          for (var IF = 0, KF = cF.length; IF < KF; IF++) uF[cF[IF]] || (uF[cF[IF]] = !0, FF.push(cF[IF]));
          return FF
        }), [])
      },
      lu = function(FF, cF) {
        return "horizontal" === FF && "xAxis" === cF || "vertical" === FF && "yAxis" === cF || "centric" === FF && "angleAxis" === cF || "radial" === FF && "radiusAxis" === cF
      },
      Hu = function(FF, cF, IF, KF) {
        if (KF) return FF.map((function(FF) {
          return FF.coordinate
        }));
        var sF, AF, uF = FF.map((function(FF) {
          return FF.coordinate === cF && (sF = !0), FF.coordinate === IF && (AF = !0), FF.coordinate
        }));
        return sF || uF.push(cF), AF || uF.push(IF), uF
      },
      Ou = function(FF, cF, IF) {
        if (!FF) return null;
        var KF = FF.scale,
          sF = FF.duplicateDomain,
          AF = FF.type,
          uF = FF.range,
          iF = "scaleBand" === FF.realScaleType ? KF.bandwidth() / 2 : 2,
          bF = (cF || IF) && "category" === AF && KF.bandwidth ? KF.bandwidth() / iF : 0;
        return bF = "angleAxis" === FF.axisType && (null === uF || void 0 === uF ? void 0 : uF.length) >= 2 ? 2 * (0, Su.D)(uF[0] - uF[1]) * bF : bF, cF && (FF.ticks || FF.niceTicks) ? (FF.ticks || FF.niceTicks).map((function(FF) {
          var cF = sF ? sF.indexOf(FF) : FF;
          return {
            coordinate: KF(cF) + bF,
            value: FF,
            offset: bF
          }
        })).filter((function(FF) {
          return !yA()(FF.coordinate)
        })) : FF.isCategorical && FF.categoricalDomain ? FF.categoricalDomain.map((function(FF, cF) {
          return {
            coordinate: KF(FF) + bF,
            value: FF,
            index: cF,
            offset: bF
          }
        })) : KF.ticks && !IF ? KF.ticks(FF.tickCount).map((function(FF) {
          return {
            coordinate: KF(FF) + bF,
            value: FF,
            offset: bF
          }
        })) : KF.domain().map((function(FF, cF) {
          return {
            coordinate: KF(FF) + bF,
            value: sF ? sF[FF] : FF,
            index: cF,
            offset: bF
          }
        }))
      },
      Uu = new WeakMap,
      hu = function(FF, cF) {
        if ("function" !== typeof cF) return FF;
        Uu.has(FF) || Uu.set(FF, new WeakMap);
        var IF = Uu.get(FF);
        if (IF.has(cF)) return IF.get(cF);
        var KF = function() {
          FF.apply(void 0, arguments), cF.apply(void 0, arguments)
        };
        return IF.set(cF, KF), KF
      },
      mu = function(FF, cF, IF) {
        var AF = FF.scale,
          uF = FF.type,
          iF = FF.layout,
          bF = FF.axisType;
        if ("auto" === AF) return "radial" === iF && "radiusAxis" === bF ? {
          scale: sF.b(),
          realScaleType: "band"
        } : "radial" === iF && "angleAxis" === bF ? {
          scale: Nc(),
          realScaleType: "linear"
        } : "category" === uF && cF && (cF.indexOf("LineChart") >= 0 || cF.indexOf("AreaChart") >= 0 || cF.indexOf("ComposedChart") >= 0 && !IF) ? {
          scale: sF.c(),
          realScaleType: "point"
        } : "category" === uF ? {
          scale: sF.b(),
          realScaleType: "band"
        } : {
          scale: Nc(),
          realScaleType: "linear"
        };
        if (aA()(AF)) {
          var oF = "scale".concat(HA()(AF));
          return {
            scale: (KF[oF] || sF.c)(),
            realScaleType: KF[oF] ? oF : "point"
          }
        }
        return CA()(AF) ? {
          scale: AF
        } : {
          scale: sF.c(),
          realScaleType: "point"
        }
      },
      nu = 1e-4,
      Zu = function(FF) {
        var cF = FF.domain();
        if (cF && !(cF.length <= 2)) {
          var IF = cF.length,
            KF = FF.range(),
            sF = Math.min(KF[0], KF[1]) - nu,
            AF = Math.max(KF[0], KF[1]) + nu,
            uF = FF(cF[0]),
            iF = FF(cF[IF - 1]);
          (uF < sF || uF > AF || iF < sF || iF > AF) && FF.domain([cF[0], cF[IF - 1]])
        }
      },
      ju = function(FF, cF) {
        if (!FF) return null;
        for (var IF = 0, KF = FF.length; IF < KF; IF++)
          if (FF[IF].item === cF) return FF[IF].position;
        return null
      },
      Nu = function(FF, cF) {
        if (!cF || 2 !== cF.length || !(0, Su.x)(cF[0]) || !(0, Su.x)(cF[1])) return FF;
        var IF = Math.min(cF[0], cF[1]),
          KF = Math.max(cF[0], cF[1]),
          sF = [FF[0], FF[1]];
        return (!(0, Su.x)(FF[0]) || FF[0] < IF) && (sF[0] = IF), (!(0, Su.x)(FF[1]) || FF[1] > KF) && (sF[1] = KF), sF[0] > KF && (sF[0] = KF), sF[1] < IF && (sF[1] = IF), sF
      },
      wu = {
        sign: function(FF) {
          var cF = FF.length;
          if (!(cF <= 0))
            for (var IF = 0, KF = FF[0].length; IF < KF; ++IF)
              for (var sF = 0, AF = 0, uF = 0; uF < cF; ++uF) {
                var iF = yA()(FF[uF][IF][1]) ? FF[uF][IF][0] : FF[uF][IF][1];
                iF >= 0 ? (FF[uF][IF][0] = sF, FF[uF][IF][1] = sF + iF, sF = FF[uF][IF][1]) : (FF[uF][IF][0] = AF, FF[uF][IF][1] = AF + iF, AF = FF[uF][IF][1])
              }
        },
        expand: function(FF, cF) {
          if ((KF = FF.length) > 0) {
            for (var IF, KF, sF, AF = 0, uF = FF[0].length; AF < uF; ++AF) {
              for (sF = IF = 0; IF < KF; ++IF) sF += FF[IF][AF][1] || 0;
              if (sF)
                for (IF = 0; IF < KF; ++IF) FF[IF][AF][1] /= sF
            }
            zA(FF, cF)
          }
        },
        none: zA,
        silhouette: function(FF, cF) {
          if ((IF = FF.length) > 0) {
            for (var IF, KF = 0, sF = FF[cF[0]], AF = sF.length; KF < AF; ++KF) {
              for (var uF = 0, iF = 0; uF < IF; ++uF) iF += FF[uF][KF][1] || 0;
              sF[KF][1] += sF[KF][0] = -iF / 2
            }
            zA(FF, cF)
          }
        },
        wiggle: function(FF, cF) {
          if ((sF = FF.length) > 0 && (KF = (IF = FF[cF[0]]).length) > 0) {
            for (var IF, KF, sF, AF = 0, uF = 1; uF < KF; ++uF) {
              for (var iF = 0, bF = 0, oF = 0; iF < sF; ++iF) {
                for (var rF = FF[cF[iF]], GF = rF[uF][1] || 0, kF = (GF - (rF[uF - 1][1] || 0)) / 2, QF = 0; QF < iF; ++QF) {
                  var YF = FF[cF[QF]];
                  kF += (YF[uF][1] || 0) - (YF[uF - 1][1] || 0)
                }
                bF += GF, oF += kF * GF
              }
              IF[uF - 1][1] += IF[uF - 1][0] = AF, bF && (AF -= oF / bF)
            }
            IF[uF - 1][1] += IF[uF - 1][0] = AF, zA(FF, cF)
          }
        },
        positive: function(FF) {
          var cF = FF.length;
          if (!(cF <= 0))
            for (var IF = 0, KF = FF[0].length; IF < KF; ++IF)
              for (var sF = 0, AF = 0; AF < cF; ++AF) {
                var uF = yA()(FF[AF][IF][1]) ? FF[AF][IF][0] : FF[AF][IF][1];
                uF >= 0 ? (FF[AF][IF][0] = sF, FF[AF][IF][1] = sF + uF, sF = FF[AF][IF][1]) : (FF[AF][IF][0] = 0, FF[AF][IF][1] = 0)
              }
        }
      },
      Eu = function(FF, cF, IF) {
        var KF = cF.map((function(FF) {
            return FF.props.dataKey
          })),
          sF = wu[IF],
          AF = function() {
            var FF = (0, JA.d)([]),
              cF = SA,
              IF = zA,
              KF = VA;

            function sF(sF) {
              var AF, uF, iF = Array.from(FF.apply(this, arguments), tA),
                bF = iF.length,
                oF = -1;
              for (const FF of sF)
                for (AF = 0, ++oF; AF < bF; ++AF)(iF[AF][oF] = [0, +KF(FF, iF[AF].key, oF, sF)]).data = FF;
              for (AF = 0, uF = (0, BA.d)(cF(iF)); AF < bF; ++AF) iF[uF[AF]].index = AF;
              return IF(iF, uF), iF
            }
            return sF.keys = function(cF) {
              return arguments.length ? (FF = "function" === typeof cF ? cF : (0, JA.d)(Array.from(cF)), sF) : FF
            }, sF.value = function(FF) {
              return arguments.length ? (KF = "function" === typeof FF ? FF : (0, JA.d)(+FF), sF) : KF
            }, sF.order = function(FF) {
              return arguments.length ? (cF = null == FF ? SA : "function" === typeof FF ? FF : (0, JA.d)(Array.from(FF)), sF) : cF
            }, sF.offset = function(FF) {
              return arguments.length ? (IF = null == FF ? zA : FF, sF) : IF
            }, sF
          }().keys(KF).value((function(FF, cF) {
            return +Lu(FF, cF, 0)
          })).order(SA).offset(sF);
        return AF(FF)
      },
      gu = function(FF, cF, IF, KF, sF, AF) {
        if (!FF) return null;
        var uF = (AF ? cF.reverse() : cF).reduce((function(FF, cF) {
          var sF, AF = null !== (sF = cF.type) && void 0 !== sF && sF.defaultProps ? eu(eu({}, cF.type.defaultProps), cF.props) : cF.props,
            uF = AF.stackId;
          if (AF.hide) return FF;
          var iF = AF[IF],
            bF = FF[iF] || {
              hasStack: !1,
              stackGroups: {}
            };
          if ((0, Su.u)(uF)) {
            var oF = bF.stackGroups[uF] || {
              numericAxisId: IF,
              cateAxisId: KF,
              items: []
            };
            oF.items.push(cF), bF.hasStack = !0, bF.stackGroups[uF] = oF
          } else bF.stackGroups[(0, Su.E)("_stackId_")] = {
            numericAxisId: IF,
            cateAxisId: KF,
            items: [cF]
          };
          return eu(eu({}, FF), {}, Du({}, iF, bF))
        }), {});
        return Object.keys(uF).reduce((function(cF, AF) {
          var iF = uF[AF];
          if (iF.hasStack) {
            iF.stackGroups = Object.keys(iF.stackGroups).reduce((function(cF, AF) {
              var uF = iF.stackGroups[AF];
              return eu(eu({}, cF), {}, Du({}, AF, {
                numericAxisId: IF,
                cateAxisId: KF,
                items: uF.items,
                stackedData: Eu(FF, uF.items, sF)
              }))
            }), {})
          }
          return eu(eu({}, cF), {}, Du({}, AF, iF))
        }), {})
      },
      Wu = function(FF, cF) {
        var IF = cF.realScaleType,
          KF = cF.type,
          sF = cF.tickCount,
          AF = cF.originalDomain,
          uF = cF.allowDecimals,
          iF = IF || cF.scale;
        if ("auto" !== iF && "linear" !== iF) return null;
        if (sF && "number" === KF && AF && ("auto" === AF[0] || "auto" === AF[1])) {
          var bF = FF.domain();
          if (!bF.length) return null;
          var oF = zu(bF, sF, uF);
          return FF.domain([MA()(oF), pA()(oF)]), {
            niceTicks: oF
          }
        }
        if (sF && "number" === KF) {
          var rF = FF.domain();
          return {
            niceTicks: Bu(rF, sF, uF)
          }
        }
        return null
      };

    function vu(FF) {
      var cF = FF.axis,
        IF = FF.ticks,
        KF = FF.bandSize,
        sF = FF.entry,
        AF = FF.index,
        uF = FF.dataKey;
      if ("category" === cF.type) {
        if (!cF.allowDuplicatedCategory && cF.dataKey && !DA()(sF[cF.dataKey])) {
          var iF = (0, Su.f)(IF, "value", sF[cF.dataKey]);
          if (iF) return iF.coordinate + KF / 2
        }
        return IF[AF] ? IF[AF].coordinate + KF / 2 : null
      }
      var bF = Lu(sF, DA()(uF) ? cF.dataKey : uF);
      return DA()(bF) ? null : cF.scale(bF)
    }
    var Fi = function(FF) {
        var cF = FF.axis,
          IF = FF.ticks,
          KF = FF.offset,
          sF = FF.bandSize,
          AF = FF.entry,
          uF = FF.index;
        if ("category" === cF.type) return IF[uF] ? IF[uF].coordinate + KF : null;
        var iF = Lu(AF, cF.dataKey, cF.domain[uF]);
        return DA()(iF) ? null : cF.scale(iF) - sF / 2 + KF
      },
      ci = function(FF) {
        var cF = FF.numericAxis,
          IF = cF.scale.domain();
        if ("number" === cF.type) {
          var KF = Math.min(IF[0], IF[1]),
            sF = Math.max(IF[0], IF[1]);
          return KF <= 0 && sF >= 0 ? 0 : sF < 0 ? sF : KF
        }
        return IF[0]
      },
      Ii = function(FF, cF) {
        var IF, KF = (null !== (IF = FF.type) && void 0 !== IF && IF.defaultProps ? eu(eu({}, FF.type.defaultProps), FF.props) : FF.props).stackId;
        if ((0, Su.u)(KF)) {
          var sF = cF[KF];
          if (sF) {
            var AF = sF.items.indexOf(FF);
            return AF >= 0 ? sF.stackedData[AF] : null
          }
        }
        return null
      },
      Ki = function(FF, cF, IF) {
        return Object.keys(FF).reduce((function(KF, sF) {
          var AF = FF[sF].stackedData.reduce((function(FF, KF) {
            var sF = KF.slice(cF, IF + 1).reduce((function(FF, cF) {
              return [MA()(cF.concat([FF[0]]).filter(Su.x)), pA()(cF.concat([FF[1]]).filter(Su.x))]
            }), [1 / 0, -1 / 0]);
            return [Math.min(FF[0], sF[0]), Math.max(FF[1], sF[1])]
          }), [1 / 0, -1 / 0]);
          return [Math.min(AF[0], KF[0]), Math.max(AF[1], KF[1])]
        }), [1 / 0, -1 / 0]).map((function(FF) {
          return FF === 1 / 0 || FF === -1 / 0 ? 0 : FF
        }))
      },
      si = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      Ai = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      ui = function(FF, cF, IF) {
        if (CA()(FF)) return FF(cF, IF);
        if (!Array.isArray(FF)) return cF;
        var KF = [];
        if ((0, Su.x)(FF[0])) KF[0] = IF ? FF[0] : Math.min(FF[0], cF[0]);
        else if (si.test(FF[0])) {
          var sF = +si.exec(FF[0])[1];
          KF[0] = cF[0] - sF
        } else CA()(FF[0]) ? KF[0] = FF[0](cF[0]) : KF[0] = cF[0];
        if ((0, Su.x)(FF[1])) KF[1] = IF ? FF[1] : Math.max(FF[1], cF[1]);
        else if (Ai.test(FF[1])) {
          var AF = +Ai.exec(FF[1])[1];
          KF[1] = cF[1] + AF
        } else CA()(FF[1]) ? KF[1] = FF[1](cF[1]) : KF[1] = cF[1];
        return KF
      },
      ii = function(FF, cF, IF) {
        if (FF && FF.scale && FF.scale.bandwidth) {
          var KF = FF.scale.bandwidth();
          if (!IF || KF > 0) return KF
        }
        if (FF && cF && cF.length >= 2) {
          for (var sF = mA()(cF, (function(FF) {
              return FF.coordinate
            })), AF = 1 / 0, uF = 1, iF = sF.length; uF < iF; uF++) {
            var bF = sF[uF],
              oF = sF[uF - 1];
            AF = Math.min((bF.coordinate || 0) - (oF.coordinate || 0), AF)
          }
          return AF === 1 / 0 ? 0 : AF
        }
        return IF ? void 0 : 0
      },
      bi = function(FF, cF, IF) {
        return FF && FF.length ? UA()(FF, PA()(IF, "type.defaultProps.domain")) ? cF : FF : cF
      },
      oi = function(FF, cF) {
        var IF = FF.type.defaultProps ? eu(eu({}, FF.type.defaultProps), FF.props) : FF.props,
          KF = IF.dataKey,
          sF = IF.name,
          AF = IF.unit,
          uF = IF.formatter,
          iF = IF.tooltipType,
          bF = IF.chartType,
          oF = IF.hide;
        return eu(eu({}, (0, Vu.d)(FF, !1)), {}, {
          dataKey: KF,
          unit: AF,
          formatter: uF,
          name: sF || KF,
          color: au(FF),
          value: Lu(cF, KF),
          type: iF,
          payload: cF,
          chartType: bF,
          hide: oF
        })
      }
  },
  7934: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => kF,
      h: () => GF
    });
    var KF = IF(7750);

    function sF(FF) {
      return sF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, sF(FF)
    }

    function AF(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function uF(FF) {
      for (var cF = 1; cF < arguments.length; cF++) {
        var IF = null != arguments[cF] ? arguments[cF] : {};
        cF % 2 ? AF(Object(IF), !0).forEach((function(cF) {
          iF(FF, cF, IF[cF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : AF(Object(IF)).forEach((function(cF) {
          Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
        }))
      }
      return FF
    }

    function iF(FF, cF, IF) {
      return (cF = function(FF) {
        var cF = function(FF, cF) {
          if ("object" != sF(FF) || !FF) return FF;
          var IF = FF[Symbol.toPrimitive];
          if (void 0 !== IF) {
            var KF = IF.call(FF, cF || "default");
            if ("object" != sF(KF)) return KF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === cF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == sF(cF) ? cF : cF + ""
      }(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }
    var bF = {
        widthCache: {},
        cacheCount: 0
      },
      oF = {
        position: "absolute",
        top: "-20000px",
        left: 0,
        padding: 0,
        margin: 0,
        border: "none",
        whiteSpace: "pre"
      },
      rF = "recharts_measurement_span";
    var GF = function(FF) {
        var cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (void 0 === FF || null === FF || KF.d.isSsr) return {
          width: 0,
          height: 0
        };
        var IF = function(FF) {
            var cF = uF({}, FF);
            return Object.keys(cF).forEach((function(FF) {
              cF[FF] || delete cF[FF]
            })), cF
          }(cF),
          sF = JSON.stringify({
            text: FF,
            copyStyle: IF
          });
        if (bF.widthCache[sF]) return bF.widthCache[sF];
        try {
          var AF = document.getElementById(rF);
          AF || ((AF = document.createElement("span")).setAttribute("id", rF), AF.setAttribute("aria-hidden", "true"), document.body.appendChild(AF));
          var iF = uF(uF({}, oF), IF);
          Object.assign(AF.style, iF), AF.textContent = "".concat(FF);
          var GF = AF.getBoundingClientRect(),
            kF = {
              width: GF.width,
              height: GF.height
            };
          return bF.widthCache[sF] = kF, ++bF.cacheCount > 2e3 && (bF.cacheCount = 0, bF.widthCache = {}), kF
        } catch (QF) {
          return {
            width: 0,
            height: 0
          }
        }
      },
      kF = function(FF) {
        return {
          top: FF.top + window.scrollY - document.documentElement.clientTop,
          left: FF.left + window.scrollX - document.documentElement.clientLeft
        }
      }
  },
  6901: (FF, cF, IF) => {
    IF.d(cF, {
      D: () => QF,
      E: () => VF,
      d: () => DF,
      f: () => MF,
      i: () => RF,
      k: () => eF,
      m: () => tF,
      n: () => pF,
      p: () => fF,
      q: () => BF,
      u: () => JF,
      x: () => zF,
      z: () => YF
    });
    var KF = IF(6903),
      sF = IF.n(KF),
      AF = IF(6915),
      uF = IF.n(AF),
      iF = IF(6924),
      bF = IF.n(iF),
      oF = IF(6922),
      rF = IF.n(oF),
      GF = IF(7169),
      kF = IF.n(GF),
      QF = function(FF) {
        return 0 === FF ? 0 : FF > 0 ? 1 : -1
      },
      YF = function(FF) {
        return sF()(FF) && FF.indexOf("%") === FF.length - 1
      },
      zF = function(FF) {
        return rF()(FF) && !uF()(FF)
      },
      BF = function(FF) {
        return kF()(FF)
      },
      JF = function(FF) {
        return zF(FF) || sF()(FF)
      },
      SF = 0,
      VF = function(FF) {
        var cF = ++SF;
        return "".concat(FF || "").concat(cF)
      },
      tF = function(FF, cF) {
        var IF, KF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          AF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!zF(FF) && !sF()(FF)) return KF;
        if (YF(FF)) {
          var iF = FF.indexOf("%");
          IF = cF * parseFloat(FF.slice(0, iF)) / 100
        } else IF = +FF;
        return uF()(IF) && (IF = KF), AF && IF > cF && (IF = cF), IF
      },
      RF = function(FF) {
        if (!FF) return null;
        var cF = Object.keys(FF);
        return cF && cF.length ? FF[cF[0]] : null
      },
      pF = function(FF) {
        if (!Array.isArray(FF)) return !1;
        for (var cF = FF.length, IF = {}, KF = 0; KF < cF; KF++) {
          if (IF[FF[KF]]) return !0;
          IF[FF[KF]] = !0
        }
        return !1
      },
      fF = function(FF, cF) {
        return zF(FF) && zF(cF) ? function(IF) {
          return FF + IF * (cF - FF)
        } : function() {
          return cF
        }
      };

    function MF(FF, cF, IF) {
      return FF && FF.length ? FF.find((function(FF) {
        return FF && ("function" === typeof cF ? cF(FF) : bF()(FF, cF)) === IF
      })) : null
    }
    var eF = function(FF) {
        if (!FF || !FF.length) return null;
        for (var cF = FF.length, IF = 0, KF = 0, sF = 0, AF = 0, uF = 1 / 0, iF = -1 / 0, bF = 0, oF = 0, rF = 0; rF < cF; rF++) IF += bF = FF[rF].cx || 0, KF += oF = FF[rF].cy || 0, sF += bF * oF, AF += bF * bF, uF = Math.min(uF, bF), iF = Math.max(iF, bF);
        var GF = cF * AF !== IF * IF ? (cF * sF - IF * KF) / (cF * AF - IF * IF) : 0;
        return {
          xmin: uF,
          xmax: iF,
          a: GF,
          b: (KF - GF * IF) / cF
        }
      },
      DF = function(FF, cF) {
        return zF(FF) && zF(cF) ? FF - cF : sF()(FF) && sF()(cF) ? FF.localeCompare(cF) : FF instanceof Date && cF instanceof Date ? FF.getTime() - cF.getTime() : String(FF).localeCompare(String(cF))
      }
  },
  7750: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF
    });
    var KF = {
      isSsr: !("undefined" !== typeof window && window.document && window.document.createElement && window.setTimeout),
      get: function(FF) {
        return KF[FF]
      },
      set: function(FF, cF) {
        if ("string" === typeof FF) KF[FF] = cF;
        else {
          var IF = Object.keys(FF);
          IF && IF.length && IF.forEach((function(cF) {
            KF[cF] = FF[cF]
          }))
        }
      }
    }
  },
  8039: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF
    });
    var KF = function(FF, cF) {
      var IF = FF.alwaysShow,
        KF = FF.ifOverflow;
      return IF && (KF = "extendDomain"), KF === cF
    }
  },
  7175: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => KF
    });
    var KF = function(FF, cF) {
      for (var IF = arguments.length, KF = new Array(IF > 2 ? IF - 2 : 0), sF = 2; sF < IF; sF++) KF[sF - 2] = arguments[sF]
    }
  },
  8031: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => iF,
      d: () => kF,
      g: () => oF
    });
    IF(7169), IF(83), IF(7015);

    function KF(FF) {
      return KF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, KF(FF)
    }

    function sF(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function AF(FF) {
      for (var cF = 1; cF < arguments.length; cF++) {
        var IF = null != arguments[cF] ? arguments[cF] : {};
        cF % 2 ? sF(Object(IF), !0).forEach((function(cF) {
          uF(FF, cF, IF[cF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : sF(Object(IF)).forEach((function(cF) {
          Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
        }))
      }
      return FF
    }

    function uF(FF, cF, IF) {
      return (cF = function(FF) {
        var cF = function(FF, cF) {
          if ("object" != KF(FF) || !FF) return FF;
          var IF = FF[Symbol.toPrimitive];
          if (void 0 !== IF) {
            var sF = IF.call(FF, cF || "default");
            if ("object" != KF(sF)) return sF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === cF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == KF(cF) ? cF : cF + ""
      }(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }
    var iF = Math.PI / 180,
      bF = function(FF) {
        return 180 * FF / Math.PI
      },
      oF = function(FF, cF, IF, KF) {
        return {
          x: FF + Math.cos(-iF * KF) * IF,
          y: cF + Math.sin(-iF * KF) * IF
        }
      },
      rF = function(FF, cF) {
        var IF = FF.x,
          KF = FF.y,
          sF = cF.cx,
          AF = cF.cy,
          uF = function(FF, cF) {
            var IF = FF.x,
              KF = FF.y,
              sF = cF.x,
              AF = cF.y;
            return Math.sqrt(Math.pow(IF - sF, 2) + Math.pow(KF - AF, 2))
          }({
            x: IF,
            y: KF
          }, {
            x: sF,
            y: AF
          });
        if (uF <= 0) return {
          radius: uF
        };
        var iF = (IF - sF) / uF,
          oF = Math.acos(iF);
        return KF > AF && (oF = 2 * Math.PI - oF), {
          radius: uF,
          angle: bF(oF),
          angleInRadian: oF
        }
      },
      GF = function(FF, cF) {
        var IF = cF.startAngle,
          KF = cF.endAngle,
          sF = Math.floor(IF / 360),
          AF = Math.floor(KF / 360);
        return FF + 360 * Math.min(sF, AF)
      },
      kF = function(FF, cF) {
        var IF = FF.x,
          KF = FF.y,
          sF = rF({
            x: IF,
            y: KF
          }, cF),
          uF = sF.radius,
          iF = sF.angle,
          bF = cF.innerRadius,
          oF = cF.outerRadius;
        if (uF < bF || uF > oF) return !1;
        if (0 === uF) return !0;
        var kF, QF = function(FF) {
            var cF = FF.startAngle,
              IF = FF.endAngle,
              KF = Math.floor(cF / 360),
              sF = Math.floor(IF / 360),
              AF = Math.min(KF, sF);
            return {
              startAngle: cF - 360 * AF,
              endAngle: IF - 360 * AF
            }
          }(cF),
          YF = QF.startAngle,
          zF = QF.endAngle,
          BF = iF;
        if (YF <= zF) {
          for (; BF > zF;) BF -= 360;
          for (; BF < YF;) BF += 360;
          kF = BF >= YF && BF <= zF
        } else {
          for (; BF > YF;) BF -= 360;
          for (; BF < zF;) BF += 360;
          kF = BF >= zF && BF <= YF
        }
        return kF ? AF(AF({}, cF), {}, {
          radius: uF,
          angle: GF(BF, cF)
        }) : null
      }
  },
  7179: (FF, cF, IF) => {
    IF.d(cF, {
      A: () => yF,
      D: () => xF,
      d: () => TF,
      f: () => LF,
      j: () => CF,
      k: () => fF,
      o: () => lF,
      s: () => PF,
      t: () => dF,
      w: () => HF
    });
    var KF = IF(6924),
      sF = IF.n(KF),
      AF = IF(7169),
      uF = IF.n(AF),
      iF = IF(6903),
      bF = IF.n(iF),
      oF = IF(7015),
      rF = IF.n(oF),
      GF = IF(6822),
      kF = IF.n(GF),
      QF = IF(83),
      YF = IF(7181),
      zF = IF(6901),
      BF = IF(7198),
      JF = IF(7202),
      SF = ["children"],
      VF = ["children"];

    function tF(FF, cF) {
      if (null == FF) return {};
      var IF, KF, sF = function(FF, cF) {
        if (null == FF) return {};
        var IF = {};
        for (var KF in FF)
          if (Object.prototype.hasOwnProperty.call(FF, KF)) {
            if (cF.indexOf(KF) >= 0) continue;
            IF[KF] = FF[KF]
          } return IF
      }(FF, cF);
      if (Object.getOwnPropertySymbols) {
        var AF = Object.getOwnPropertySymbols(FF);
        for (KF = 0; KF < AF.length; KF++) IF = AF[KF], cF.indexOf(IF) >= 0 || Object.prototype.propertyIsEnumerable.call(FF, IF) && (sF[IF] = FF[IF])
      }
      return sF
    }

    function RF(FF) {
      return RF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, RF(FF)
    }
    var pF = {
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
      fF = function(FF) {
        return "string" === typeof FF ? FF : FF ? FF.displayName || FF.name || "Component" : ""
      },
      MF = null,
      eF = null,
      DF = function FF(cF) {
        if (cF === MF && Array.isArray(eF)) return eF;
        var IF = [];
        return QF.Children.forEach(cF, (function(cF) {
          uF()(cF) || ((0, YF.isFragment)(cF) ? IF = IF.concat(FF(cF.props.children)) : IF.push(cF))
        })), eF = IF, MF = cF, IF
      };

    function LF(FF, cF) {
      var IF = [],
        KF = [];
      return KF = Array.isArray(cF) ? cF.map((function(FF) {
        return fF(FF)
      })) : [fF(cF)], DF(FF).forEach((function(FF) {
        var cF = sF()(FF, "type.displayName") || sF()(FF, "type.name"); - 1 !== KF.indexOf(cF) && IF.push(FF)
      })), IF
    }

    function CF(FF, cF) {
      var IF = LF(FF, cF);
      return IF && IF[0]
    }
    var xF = function(FF) {
        if (!FF || !FF.props) return !1;
        var cF = FF.props,
          IF = cF.width,
          KF = cF.height;
        return !(!(0, zF.x)(IF) || IF <= 0 || !(0, zF.x)(KF) || KF <= 0)
      },
      aF = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "filter", "font", "font-face", "font-face-format", "font-face-name", "font-face-url", "foreignObject", "g", "glyph", "glyphRef", "hkern", "image", "line", "lineGradient", "marker", "mask", "metadata", "missing-glyph", "mpath", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "script", "set", "stop", "style", "svg", "switch", "symbol", "text", "textPath", "title", "tref", "tspan", "use", "view", "vkern"],
      qF = function(FF) {
        return FF && FF.type && bF()(FF.type) && aF.indexOf(FF.type) >= 0
      },
      PF = function(FF) {
        return FF && "object" === RF(FF) && "clipDot" in FF
      },
      TF = function(FF, cF, IF) {
        if (!FF || "function" === typeof FF || "boolean" === typeof FF) return null;
        var KF = FF;
        if ((0, QF.isValidElement)(FF) && (KF = FF.props), !kF()(KF)) return null;
        var sF = {};
        return Object.keys(KF).forEach((function(FF) {
          var AF;
          (function(FF, cF, IF, KF) {
            var sF, AF = null !== (sF = null === JF.g || void 0 === JF.g ? void 0 : JF.g[KF]) && void 0 !== sF ? sF : [];
            return cF.startsWith("data-") || !rF()(FF) && (KF && AF.includes(cF) || JF.i.includes(cF)) || IF && JF.c.includes(cF)
          })(null === (AF = KF) || void 0 === AF ? void 0 : AF[FF], FF, cF, IF) && (sF[FF] = KF[FF])
        })), sF
      },
      dF = function FF(cF, IF) {
        if (cF === IF) return !0;
        var KF = QF.Children.count(cF);
        if (KF !== QF.Children.count(IF)) return !1;
        if (0 === KF) return !0;
        if (1 === KF) return XF(Array.isArray(cF) ? cF[0] : cF, Array.isArray(IF) ? IF[0] : IF);
        for (var sF = 0; sF < KF; sF++) {
          var AF = cF[sF],
            uF = IF[sF];
          if (Array.isArray(AF) || Array.isArray(uF)) {
            if (!FF(AF, uF)) return !1
          } else if (!XF(AF, uF)) return !1
        }
        return !0
      },
      XF = function(FF, cF) {
        if (uF()(FF) && uF()(cF)) return !0;
        if (!uF()(FF) && !uF()(cF)) {
          var IF = FF.props || {},
            KF = IF.children,
            sF = tF(IF, SF),
            AF = cF.props || {},
            iF = AF.children,
            bF = tF(AF, VF);
          return KF && iF ? (0, BF.e)(sF, bF) && dF(KF, iF) : !KF && !iF && (0, BF.e)(sF, bF)
        }
        return !1
      },
      yF = function(FF, cF) {
        var IF = [],
          KF = {};
        return DF(FF).forEach((function(FF, sF) {
          if (qF(FF)) IF.push(FF);
          else if (FF) {
            var AF = fF(FF.type),
              uF = cF[AF] || {},
              iF = uF.handler,
              bF = uF.once;
            if (iF && (!bF || !KF[AF])) {
              var oF = iF(FF, AF, sF);
              IF.push(oF), KF[AF] = !0
            }
          }
        })), IF
      },
      lF = function(FF) {
        var cF = FF && FF.type;
        return cF && pF[cF] ? pF[cF] : null
      },
      HF = function(FF, cF) {
        return DF(cF).indexOf(FF)
      }
  },
  7198: (FF, cF, IF) => {
    function KF(FF, cF) {
      for (var IF in FF)
        if ({}.hasOwnProperty.call(FF, IF) && (!{}.hasOwnProperty.call(cF, IF) || FF[IF] !== cF[IF])) return !1;
      for (var KF in cF)
        if ({}.hasOwnProperty.call(cF, KF) && !{}.hasOwnProperty.call(FF, KF)) return !1;
      return !0
    }
    IF.d(cF, {
      e: () => KF
    })
  },
  8021: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => rF
    });
    var KF = IF(7823),
      sF = IF(7938),
      AF = IF(7179);

    function uF(FF) {
      return uF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, uF(FF)
    }

    function iF(FF, cF) {
      var IF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var KF = Object.getOwnPropertySymbols(FF);
        cF && (KF = KF.filter((function(cF) {
          return Object.getOwnPropertyDescriptor(FF, cF).enumerable
        }))), IF.push.apply(IF, KF)
      }
      return IF
    }

    function bF(FF) {
      for (var cF = 1; cF < arguments.length; cF++) {
        var IF = null != arguments[cF] ? arguments[cF] : {};
        cF % 2 ? iF(Object(IF), !0).forEach((function(cF) {
          oF(FF, cF, IF[cF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : iF(Object(IF)).forEach((function(cF) {
          Object.defineProperty(FF, cF, Object.getOwnPropertyDescriptor(IF, cF))
        }))
      }
      return FF
    }

    function oF(FF, cF, IF) {
      return (cF = function(FF) {
        var cF = function(FF, cF) {
          if ("object" != uF(FF) || !FF) return FF;
          var IF = FF[Symbol.toPrimitive];
          if (void 0 !== IF) {
            var KF = IF.call(FF, cF || "default");
            if ("object" != uF(KF)) return KF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === cF ? String : Number)(FF)
        }(FF, "string");
        return "symbol" == uF(cF) ? cF : cF + ""
      }(cF)) in FF ? Object.defineProperty(FF, cF, {
        value: IF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[cF] = IF, FF
    }
    var rF = function(FF) {
      var cF = FF.children,
        IF = FF.formattedGraphicalItems,
        uF = FF.legendWidth,
        iF = FF.legendContent,
        oF = (0, AF.j)(cF, KF.d);
      if (!oF) return null;
      var rF, GF = KF.d.defaultProps,
        kF = void 0 !== GF ? bF(bF({}, GF), oF.props) : {};
      return rF = oF.props && oF.props.payload ? oF.props && oF.props.payload : "children" === iF ? (IF || []).reduce((function(FF, cF) {
        var IF = cF.item,
          KF = cF.props,
          sF = KF.sectors || KF.data || [];
        return FF.concat(sF.map((function(FF) {
          return {
            type: oF.props.iconType || IF.props.legendType,
            value: FF.name,
            color: FF.fill,
            payload: FF
          }
        })))
      }), []) : (IF || []).map((function(FF) {
        var cF = FF.item,
          IF = cF.type.defaultProps,
          KF = void 0 !== IF ? bF(bF({}, IF), cF.props) : {},
          AF = KF.dataKey,
          uF = KF.name,
          iF = KF.legendType;
        return {
          inactive: KF.hide,
          dataKey: AF,
          type: kF.iconType || iF || "square",
          color: (0, sF.J)(cF),
          value: uF || AF,
          payload: KF
        }
      })), bF(bF(bF({}, kF), KF.d.getWithHeight(oF, uF)), {}, {
        payload: rF,
        item: oF
      })
    }
  },
  7755: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => iF
    });
    var KF = IF(7757),
      sF = IF.n(KF),
      AF = IF(7015),
      uF = IF.n(AF);

    function iF(FF, cF, IF) {
      return !0 === cF ? sF()(FF, IF) : uF()(cF) ? sF()(FF, cF) : FF
    }
  },
  7202: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => rF,
      g: () => oF,
      i: () => iF,
      l: () => GF,
      o: () => kF
    });
    var KF = IF(83),
      sF = IF(6822),
      AF = IF.n(sF);

    function uF(FF) {
      return uF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, uF(FF)
    }
    var iF = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "aria-flowto", "aria-haspopup", "aria-hidden", "aria-invalid", "aria-keyshortcuts", "aria-label", "aria-labelledby", "aria-level", "aria-live", "aria-modal", "aria-multiline", "aria-multiselectable", "aria-orientation", "aria-owns", "aria-placeholder", "aria-posinset", "aria-pressed", "aria-readonly", "aria-relevant", "aria-required", "aria-roledescription", "aria-rowcount", "aria-rowindex", "aria-rowspan", "aria-selected", "aria-setsize", "aria-sort", "aria-valuemax", "aria-valuemin", "aria-valuenow", "aria-valuetext", "className", "color", "height", "id", "lang", "max", "media", "method", "min", "name", "style", "target", "width", "role", "tabIndex", "accentHeight", "accumulate", "additive", "alignmentBaseline", "allowReorder", "alphabetic", "amplitude", "arabicForm", "ascent", "attributeName", "attributeType", "autoReverse", "azimuth", "baseFrequency", "baselineShift", "baseProfile", "bbox", "TG", "bias", "by", "calcMode", "capHeight", "clip", "clipPath", "clipPathUnits", "clipRule", "colorInterpolation", "colorInterpolationFilters", "colorProfile", "colorRendering", "contentScriptType", "contentStyleType", "cursor", "cx", "cy", "d", "decelerate", "descent", "diffuseConstant", "direction", "display", "divisor", "dominantBaseline", "dur", "dx", "dy", "edgeMode", "elevation", "enableBackground", "end", "exponent", "externalResourcesRequired", "fill", "fillOpacity", "fillRule", "filter", "filterRes", "filterUnits", "floodColor", "floodOpacity", "focusable", "fontFamily", "fontSize", "fontSizeAdjust", "fontStretch", "fontStyle", "fontVariant", "fontWeight", "format", "from", "fx", "fy", "g1", "g2", "glyphName", "glyphOrientationHorizontal", "glyphOrientationVertical", "glyphRef", "gradientTransform", "gradientUnits", "hanging", "horizAdvX", "horizOriginX", "href", "ideographic", "imageRendering", "in2", "in", "intercept", "k1", "k2", "k3", "k4", "k", "kernelMatrix", "kernelUnitLength", "kerning", "keyPoints", "keySplines", "keyTimes", "lengthAdjust", "letterSpacing", "lightingColor", "limitingConeAngle", "local", "markerEnd", "markerHeight", "markerMid", "markerStart", "markerUnits", "markerWidth", "mask", "maskContentUnits", "maskUnits", "mathematical", "mode", "numOctaves", "offset", "opacity", "operator", "order", "orient", "orientation", "origin", "overflow", "overlinePosition", "overlineThickness", "paintOrder", "panose1", "pathLength", "patternContentUnits", "patternTransform", "patternUnits", "pointerEvents", "pointsAtX", "pointsAtY", "pointsAtZ", "preserveAlpha", "preserveAspectRatio", "primitiveUnits", "r", "radius", "refX", "refY", "renderingIntent", "repeatCount", "repeatDur", "requiredExtensions", "requiredFeatures", "restart", "result", "rotate", "rx", "ry", "seed", "shapeRendering", "slope", "spacing", "specularConstant", "specularExponent", "speed", "spreadMethod", "startOffset", "stdDeviation", "stemh", "stemv", "stitchTiles", "stopColor", "stopOpacity", "strikethroughPosition", "strikethroughThickness", "string", "stroke", "strokeDasharray", "strokeDashoffset", "strokeLinecap", "strokeLinejoin", "strokeMiterlimit", "strokeOpacity", "strokeWidth", "surfaceScale", "systemLanguage", "tableValues", "targetX", "targetY", "textAnchor", "textDecoration", "textLength", "textRendering", "to", "transform", "u1", "u2", "underlinePosition", "underlineThickness", "unicode", "unicodeBidi", "unicodeRange", "unitsPerEm", "vAlphabetic", "values", "vectorEffect", "version", "vertAdvY", "vertOriginX", "vertOriginY", "vHanging", "vIdeographic", "viewTarget", "visibility", "vMathematical", "widths", "wordSpacing", "writingMode", "x1", "x2", "x", "xChannelSelector", "xHeight", "xlinkActuate", "xlinkArcrole", "xlinkHref", "xlinkRole", "xlinkShow", "xlinkTitle", "xlinkType", "xmlBase", "xmlLang", "xmlns", "xmlnsXlink", "xmlSpace", "y1", "y2", "y", "yChannelSelector", "z", "zoomAndPan", "ref", "key", "angle"],
      bF = ["points", "pathLength"],
      oF = {
        svg: ["viewBox", "children"],
        polygon: bF,
        polyline: bF
      },
      rF = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus", "onFocusCapture", "onBlur", "onBlurCapture", "onChange", "onChangeCapture", "onBeforeInput", "onBeforeInputCapture", "onInput", "onInputCapture", "onReset", "onResetCapture", "onSubmit", "onSubmitCapture", "onInvalid", "onInvalidCapture", "onLoad", "onLoadCapture", "onError", "onErrorCapture", "onKeyDown", "onKeyDownCapture", "onKeyPress", "onKeyPressCapture", "onKeyUp", "onKeyUpCapture", "onAbort", "onAbortCapture", "onCanPlay", "onCanPlayCapture", "onCanPlayThrough", "onCanPlayThroughCapture", "onDurationChange", "onDurationChangeCapture", "onEmptied", "onEmptiedCapture", "onEncrypted", "onEncryptedCapture", "onEnded", "onEndedCapture", "onLoadedData", "onLoadedDataCapture", "onLoadedMetadata", "onLoadedMetadataCapture", "onLoadStart", "onLoadStartCapture", "onPause", "onPauseCapture", "onPlay", "onPlayCapture", "onPlaying", "onPlayingCapture", "onProgress", "onProgressCapture", "onRateChange", "onRateChangeCapture", "onSeeked", "onSeekedCapture", "onSeeking", "onSeekingCapture", "onStalled", "onStalledCapture", "onSuspend", "onSuspendCapture", "onTimeUpdate", "onTimeUpdateCapture", "onVolumeChange", "onVolumeChangeCapture", "onWaiting", "onWaitingCapture", "onAuxClick", "onAuxClickCapture", "onClick", "onClickCapture", "onContextMenu", "onContextMenuCapture", "onDoubleClick", "onDoubleClickCapture", "onDrag", "onDragCapture", "onDragEnd", "onDragEndCapture", "onDragEnter", "onDragEnterCapture", "onDragExit", "onDragExitCapture", "onDragLeave", "onDragLeaveCapture", "onDragOver", "onDragOverCapture", "onDragStart", "onDragStartCapture", "onDrop", "onDropCapture", "onMouseDown", "onMouseDownCapture", "onMouseEnter", "onMouseLeave", "onMouseMove", "onMouseMoveCapture", "onMouseOut", "onMouseOutCapture", "onMouseOver", "onMouseOverCapture", "onMouseUp", "onMouseUpCapture", "onSelect", "onSelectCapture", "onTouchCancel", "onTouchCancelCapture", "onTouchEnd", "onTouchEndCapture", "onTouchMove", "onTouchMoveCapture", "onTouchStart", "onTouchStartCapture", "onPointerDown", "onPointerDownCapture", "onPointerMove", "onPointerMoveCapture", "onPointerUp", "onPointerUpCapture", "onPointerCancel", "onPointerCancelCapture", "onPointerEnter", "onPointerEnterCapture", "onPointerLeave", "onPointerLeaveCapture", "onPointerOver", "onPointerOverCapture", "onPointerOut", "onPointerOutCapture", "onGotPointerCapture", "onGotPointerCaptureCapture", "onLostPointerCapture", "onLostPointerCaptureCapture", "onScroll", "onScrollCapture", "onWheel", "onWheelCapture", "onAnimationStart", "onAnimationStartCapture", "onAnimationEnd", "onAnimationEndCapture", "onAnimationIteration", "onAnimationIterationCapture", "onTransitionEnd", "onTransitionEndCapture"],
      GF = function(FF, cF) {
        if (!FF || "function" === typeof FF || "boolean" === typeof FF) return null;
        var IF = FF;
        if ((0, KF.isValidElement)(FF) && (IF = FF.props), !AF()(IF)) return null;
        var sF = {};
        return Object.keys(IF).forEach((function(FF) {
          rF.includes(FF) && (sF[FF] = cF || function(cF) {
            return IF[FF](IF, cF)
          })
        })), sF
      },
      kF = function(FF, cF, IF) {
        if (!AF()(FF) || "object" !== uF(FF)) return null;
        var KF = null;
        return Object.keys(FF).forEach((function(sF) {
          var AF = FF[sF];
          rF.includes(sF) && "function" === typeof AF && (KF || (KF = {}), KF[sF] = function(FF, cF, IF) {
            return function(KF) {
              return FF(cF, IF, KF), null
            }
          }(AF, cF, IF))
        })), KF
      }
  },
  7190: (FF, cF) => {
    var IF, KF = Symbol.for("react.element"),
      sF = Symbol.for("react.portal"),
      AF = Symbol.for("react.fragment"),
      uF = Symbol.for("react.strict_mode"),
      iF = Symbol.for("react.profiler"),
      bF = Symbol.for("react.provider"),
      oF = Symbol.for("react.context"),
      rF = Symbol.for("react.server_context"),
      GF = Symbol.for("react.forward_ref"),
      kF = Symbol.for("react.suspense"),
      QF = Symbol.for("react.suspense_list"),
      YF = Symbol.for("react.memo"),
      zF = Symbol.for("react.lazy"),
      BF = Symbol.for("react.offscreen");

    function JF(FF) {
      if ("object" === typeof FF && null !== FF) {
        var cF = FF.$$typeof;
        switch (cF) {
          case KF:
            switch (FF = FF.type) {
              case AF:
              case iF:
              case uF:
              case kF:
              case QF:
                return FF;
              default:
                switch (FF = FF && FF.$$typeof) {
                  case rF:
                  case oF:
                  case GF:
                  case zF:
                  case YF:
                  case bF:
                    return FF;
                  default:
                    return cF
                }
            }
          case sF:
            return cF
        }
      }
    }
    IF = Symbol.for("react.module.reference"), cF.isFragment = function(FF) {
      return JF(FF) === AF
    }
  },
  7181: (FF, cF, IF) => {
    FF.exports = IF(7190)
  },
  6798: (FF, cF, IF) => {
    function KF(FF) {
      var cF, IF, sF = "";
      if ("string" == typeof FF || "number" == typeof FF) sF += FF;
      else if ("object" == typeof FF)
        if (Array.isArray(FF)) {
          var AF = FF.length;
          for (cF = 0; cF < AF; cF++) FF[cF] && (IF = KF(FF[cF])) && (sF && (sF += " "), sF += IF)
        } else
          for (IF in FF) FF[IF] && (sF && (sF += " "), sF += IF);
      return sF
    }
    IF.d(cF, {
      d: () => sF
    });
    const sF = function() {
      for (var FF, cF, IF = 0, sF = "", AF = arguments.length; IF < AF; IF++)(FF = arguments[IF]) && (cF = KF(FF)) && (sF && (sF += " "), sF += cF);
      return sF
    }
  },
  7940: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => AF,
      c: () => iF
    });
    var KF = IF(7947),
      sF = IF(7956);

    function AF() {
      var FF, cF, IF = (0, sF.e)().unknown(void 0),
        uF = IF.domain,
        iF = IF.range,
        bF = 0,
        oF = 1,
        rF = !1,
        GF = 0,
        kF = 0,
        QF = .5;

      function YF() {
        var IF = uF().length,
          KF = oF < bF,
          sF = KF ? oF : bF,
          AF = KF ? bF : oF;
        FF = (AF - sF) / Math.max(1, IF - GF + 2 * kF), rF && (FF = Math.floor(FF)), sF += (AF - sF - FF * (IF - GF)) * QF, cF = FF * (1 - GF), rF && (sF = Math.round(sF), cF = Math.round(cF));
        var YF = function(FF, cF, IF) {
          FF = +FF, cF = +cF, IF = (sF = arguments.length) < 2 ? (cF = FF, FF = 0, 1) : sF < 3 ? 1 : +IF;
          for (var KF = -1, sF = 0 | Math.max(0, Math.ceil((cF - FF) / IF)), AF = new Array(sF); ++KF < sF;) AF[KF] = FF + KF * IF;
          return AF
        }(IF).map((function(cF) {
          return sF + FF * cF
        }));
        return iF(KF ? YF.reverse() : YF)
      }
      return delete IF.unknown, IF.domain = function(FF) {
        return arguments.length ? (uF(FF), YF()) : uF()
      }, IF.range = function(FF) {
        return arguments.length ? ([bF, oF] = FF, bF = +bF, oF = +oF, YF()) : [bF, oF]
      }, IF.rangeRound = function(FF) {
        return [bF, oF] = FF, bF = +bF, oF = +oF, rF = !0, YF()
      }, IF.bandwidth = function() {
        return cF
      }, IF.step = function() {
        return FF
      }, IF.round = function(FF) {
        return arguments.length ? (rF = !!FF, YF()) : rF
      }, IF.padding = function(FF) {
        return arguments.length ? (GF = Math.min(1, kF = +FF), YF()) : GF
      }, IF.paddingInner = function(FF) {
        return arguments.length ? (GF = Math.min(1, FF), YF()) : GF
      }, IF.paddingOuter = function(FF) {
        return arguments.length ? (kF = +FF, YF()) : kF
      }, IF.align = function(FF) {
        return arguments.length ? (QF = Math.max(0, Math.min(1, FF)), YF()) : QF
      }, IF.copy = function() {
        return AF(uF(), [bF, oF]).round(rF).paddingInner(GF).paddingOuter(kF).align(QF)
      }, KF.h.apply(YF(), arguments)
    }

    function uF(FF) {
      var cF = FF.copy;
      return FF.padding = FF.paddingOuter, delete FF.paddingInner, delete FF.paddingOuter, FF.copy = function() {
        return uF(cF())
      }, FF
    }

    function iF() {
      return uF(AF.apply(null, arguments).paddingInner(1))
    }
  },
  7947: (FF, cF, IF) => {
    function KF(FF, cF) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          this.range(FF);
          break;
        default:
          this.range(cF).domain(FF)
      }
      return this
    }

    function sF(FF, cF) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          "function" === typeof FF ? this.interpolator(FF) : this.range(FF);
          break;
        default:
          this.domain(FF), "function" === typeof cF ? this.interpolator(cF) : this.range(cF)
      }
      return this
    }
    IF.d(cF, {
      d: () => sF,
      h: () => KF
    })
  },
  7956: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => rF,
      h: () => oF
    });
    class KF extends Map {
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iF;
        if (super(), Object.defineProperties(this, {
            _intern: {
              value: new Map
            },
            _key: {
              value: cF
            }
          }), null != FF)
          for (const [IF, KF] of FF) this.set(IF, KF)
      }
      get(FF) {
        return super.get(sF(this, FF))
      }
      has(FF) {
        return super.has(sF(this, FF))
      }
      set(FF, cF) {
        return super.set(AF(this, FF), cF)
      }
      delete(FF) {
        return super.delete(uF(this, FF))
      }
    }
    Set;

    function sF(FF, cF) {
      let {
        _intern: IF,
        _key: KF
      } = FF;
      const sF = KF(cF);
      return IF.has(sF) ? IF.get(sF) : cF
    }

    function AF(FF, cF) {
      let {
        _intern: IF,
        _key: KF
      } = FF;
      const sF = KF(cF);
      return IF.has(sF) ? IF.get(sF) : (IF.set(sF, cF), cF)
    }

    function uF(FF, cF) {
      let {
        _intern: IF,
        _key: KF
      } = FF;
      const sF = KF(cF);
      return IF.has(sF) && (cF = IF.get(sF), IF.delete(sF)), cF
    }

    function iF(FF) {
      return null !== FF && "object" === typeof FF ? FF.valueOf() : FF
    }
    var bF = IF(7947);
    const oF = Symbol("implicit");

    function rF() {
      var FF = new KF,
        cF = [],
        IF = [],
        sF = oF;

      function AF(KF) {
        let AF = FF.get(KF);
        if (void 0 === AF) {
          if (sF !== oF) return sF;
          FF.set(KF, AF = cF.push(KF) - 1)
        }
        return IF[AF % IF.length]
      }
      return AF.domain = function(IF) {
        if (!arguments.length) return cF.slice();
        cF = [], FF = new KF;
        for (const KF of IF) FF.has(KF) || FF.set(KF, cF.push(KF) - 1);
        return AF
      }, AF.range = function(FF) {
        return arguments.length ? (IF = Array.from(FF), AF) : IF.slice()
      }, AF.unknown = function(FF) {
        return arguments.length ? (sF = FF, AF) : sF
      }, AF.copy = function() {
        return rF(cF, IF).unknown(sF)
      }, bF.h.apply(AF, arguments), AF
    }
  },
  8023: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF
    });
    Array.prototype.slice;

    function KF(FF) {
      return "object" === typeof FF && "length" in FF ? FF : Array.from(FF)
    }
  },
  7896: (FF, cF, IF) => {
    function KF(FF) {
      return function() {
        return FF
      }
    }
    IF.d(cF, {
      d: () => KF
    })
  },
  7902: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => oF
    });
    const KF = Math.PI,
      sF = 2 * KF,
      AF = 1e-6,
      uF = sF - AF;

    function iF(FF) {
      this._ += FF[0];
      for (let cF = 1, IF = FF.length; cF < IF; ++cF) this._ += arguments[cF] + FF[cF]
    }
    class bF {
      constructor(FF) {
        this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == FF ? iF : function(FF) {
          let cF = Math.floor(FF);
          if (!(cF >= 0)) throw new Error(`invalid digits: ${FF}`);
          if (cF > 15) return iF;
          const IF = 10 ** cF;
          return function(FF) {
            this._ += FF[0];
            for (let cF = 1, KF = FF.length; cF < KF; ++cF) this._ += Math.round(arguments[cF] * IF) / IF + FF[cF]
          }
        }(FF)
      }
      moveTo(FF, cF) {
        this._append`M${this._x0=this._x1=+FF},${this._y0=this._y1=+cF}`
      }
      closePath() {
        null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
      }
      lineTo(FF, cF) {
        this._append`L${this._x1=+FF},${this._y1=+cF}`
      }
      quadraticCurveTo(FF, cF, IF, KF) {
        this._append`Q${+FF},${+cF},${this._x1=+IF},${this._y1=+KF}`
      }
      bezierCurveTo(FF, cF, IF, KF, sF, AF) {
        this._append`C${+FF},${+cF},${+IF},${+KF},${this._x1=+sF},${this._y1=+AF}`
      }
      arcTo(FF, cF, IF, sF, uF) {
        if (FF = +FF, cF = +cF, IF = +IF, sF = +sF, (uF = +uF) < 0) throw new Error(`negative radius: ${uF}`);
        let iF = this._x1,
          bF = this._y1,
          oF = IF - FF,
          rF = sF - cF,
          GF = iF - FF,
          kF = bF - cF,
          QF = GF * GF + kF * kF;
        if (null === this._x1) this._append`M${this._x1=FF},${this._y1=cF}`;
        else if (QF > AF)
          if (Math.abs(kF * oF - rF * GF) > AF && uF) {
            let YF = IF - iF,
              zF = sF - bF,
              BF = oF * oF + rF * rF,
              JF = YF * YF + zF * zF,
              SF = Math.sqrt(BF),
              VF = Math.sqrt(QF),
              tF = uF * Math.tan((KF - Math.acos((BF + QF - JF) / (2 * SF * VF))) / 2),
              RF = tF / VF,
              pF = tF / SF;
            Math.abs(RF - 1) > AF && this._append`L${FF+RF*GF},${cF+RF*kF}`, this._append`A${uF},${uF},0,0,${+(kF*YF>GF*zF)},${this._x1=FF+pF*oF},${this._y1=cF+pF*rF}`
          } else this._append`L${this._x1=FF},${this._y1=cF}`;
        else;
      }
      arc(FF, cF, IF, iF, bF, oF) {
        if (FF = +FF, cF = +cF, oF = !!oF, (IF = +IF) < 0) throw new Error(`negative radius: ${IF}`);
        let rF = IF * Math.cos(iF),
          GF = IF * Math.sin(iF),
          kF = FF + rF,
          QF = cF + GF,
          YF = 1 ^ oF,
          zF = oF ? iF - bF : bF - iF;
        null === this._x1 ? this._append`M${kF},${QF}` : (Math.abs(this._x1 - kF) > AF || Math.abs(this._y1 - QF) > AF) && this._append`L${kF},${QF}`, IF && (zF < 0 && (zF = zF % sF + sF), zF > uF ? this._append`A${IF},${IF},0,1,${YF},${FF-rF},${cF-GF}A${IF},${IF},0,1,${YF},${this._x1=kF},${this._y1=QF}` : zF > AF && this._append`A${IF},${IF},0,${+(zF>=KF)},${YF},${this._x1=FF+IF*Math.cos(bF)},${this._y1=cF+IF*Math.sin(bF)}`)
      }
      rect(FF, cF, IF, KF) {
        this._append`M${this._x0=this._x1=+FF},${this._y0=this._y1=+cF}h${IF=+IF}v${+KF}h${-IF}Z`
      }
      toString() {
        return this._
      }
    }

    function oF(FF) {
      let cF = 3;
      return FF.digits = function(IF) {
        if (!arguments.length) return cF;
        if (null == IF) cF = null;
        else {
          const FF = Math.floor(IF);
          if (!(FF >= 0)) throw new RangeError(`invalid digits: ${IF}`);
          cF = FF
        }
        return FF
      }, () => new bF(cF)
    }
    bF.prototype
  },
  7730: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => AF
    });
    var KF = !0,
      sF = "Invariant failed";

    function AF(FF, cF) {
      if (!FF) {
        if (KF) throw new Error(sF);
        var IF = "function" === typeof cF ? cF() : cF,
          AF = IF ? "".concat(sF, ": ").concat(IF) : sF;
        throw new Error(AF)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);