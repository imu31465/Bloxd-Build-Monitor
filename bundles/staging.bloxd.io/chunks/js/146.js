/*! For license information please see v5qzeo.146.9067cced.chunk.js.LICENSE.txt */
export const id = 146;
export const ids = [146];
export const modules = {
  8918: function(YY, QY, bY) {
    var lY;
    ! function() {
      var HY, vY = 1e9,
        qY = {
          precision: 20,
          rounding: 4,
          toExpNeg: -7,
          toExpPos: 21,
          LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
        },
        BY = !0,
        VY = "[DecimalError] ",
        yY = VY + "Invalid argument: ",
        pY = VY + "Exponent out of range: ",
        ZY = Math.floor,
        fY = Math.pow,
        CY = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
        oY = 1e7,
        FY = 9007199254740991,
        xY = ZY(1286742750677284.5),
        KY = {};

      function eY(YY, QY) {
        var bY, lY, HY, vY, qY, VY, yY, pY, ZY = YY.constructor,
          fY = ZY.precision;
        if (!YY.s || !QY.s) return QY.s || (QY = new ZY(YY)), BY ? hY(QY, fY) : QY;
        if (yY = YY.d, pY = QY.d, qY = YY.e, HY = QY.e, yY = yY.slice(), vY = qY - HY) {
          for (vY < 0 ? (lY = yY, vY = -vY, VY = pY.length) : (lY = pY, HY = qY, VY = yY.length), vY > (VY = (qY = Math.ceil(fY / 7)) > VY ? qY + 1 : VY + 1) && (vY = VY, lY.length = 1), lY.reverse(); vY--;) lY.push(0);
          lY.reverse()
        }
        for ((VY = yY.length) - (vY = pY.length) < 0 && (vY = VY, lY = pY, pY = yY, yY = lY), bY = 0; vY;) bY = (yY[--vY] = yY[vY] + pY[vY] + bY) / oY | 0, yY[vY] %= oY;
        for (bY && (yY.unshift(bY), ++HY), VY = yY.length; 0 == yY[--VY];) yY.pop();
        return QY.d = yY, QY.e = HY, BY ? hY(QY, fY) : QY
      }

      function DY(YY, QY, bY) {
        if (YY !== ~~YY || YY < QY || YY > bY) throw Error(yY + YY)
      }

      function GY(YY) {
        var QY, bY, lY, HY = YY.length - 1,
          vY = "",
          qY = YY[0];
        if (HY > 0) {
          for (vY += qY, QY = 1; QY < HY; QY++)(bY = 7 - (lY = YY[QY] + "").length) && (vY += rY(bY)), vY += lY;
          (bY = 7 - (lY = (qY = YY[QY]) + "").length) && (vY += rY(bY))
        } else if (0 === qY) return "0";
        for (; qY % 10 === 0;) qY /= 10;
        return vY + qY
      }
      KY.absoluteValue = KY.abs = function() {
        var YY = new this.constructor(this);
        return YY.s && (YY.s = 1), YY
      }, KY.comparedTo = KY.cmp = function(YY) {
        var QY, bY, lY, HY, vY = this;
        if (YY = new vY.constructor(YY), vY.s !== YY.s) return vY.s || -YY.s;
        if (vY.e !== YY.e) return vY.e > YY.e ^ vY.s < 0 ? 1 : -1;
        for (QY = 0, bY = (lY = vY.d.length) < (HY = YY.d.length) ? lY : HY; QY < bY; ++QY)
          if (vY.d[QY] !== YY.d[QY]) return vY.d[QY] > YY.d[QY] ^ vY.s < 0 ? 1 : -1;
        return lY === HY ? 0 : lY > HY ^ vY.s < 0 ? 1 : -1
      }, KY.decimalPlaces = KY.dp = function() {
        var YY = this,
          QY = YY.d.length - 1,
          bY = 7 * (QY - YY.e);
        if (QY = YY.d[QY])
          for (; QY % 10 == 0; QY /= 10) bY--;
        return bY < 0 ? 0 : bY
      }, KY.dividedBy = KY.div = function(YY) {
        return AY(this, new this.constructor(YY))
      }, KY.dividedToIntegerBy = KY.idiv = function(YY) {
        var QY = this.constructor;
        return hY(AY(this, new QY(YY), 0, 1), QY.precision)
      }, KY.equals = KY.eq = function(YY) {
        return !this.cmp(YY)
      }, KY.exponent = function() {
        return mY(this)
      }, KY.greaterThan = KY.gt = function(YY) {
        return this.cmp(YY) > 0
      }, KY.greaterThanOrEqualTo = KY.gte = function(YY) {
        return this.cmp(YY) >= 0
      }, KY.isInteger = KY.isint = function() {
        return this.e > this.d.length - 2
      }, KY.isNegative = KY.isneg = function() {
        return this.s < 0
      }, KY.isPositive = KY.ispos = function() {
        return this.s > 0
      }, KY.isZero = function() {
        return 0 === this.s
      }, KY.lessThan = KY.lt = function(YY) {
        return this.cmp(YY) < 0
      }, KY.lessThanOrEqualTo = KY.lte = function(YY) {
        return this.cmp(YY) < 1
      }, KY.logarithm = KY.log = function(YY) {
        var QY, bY = this,
          lY = bY.constructor,
          vY = lY.precision,
          qY = vY + 5;
        if (void 0 === YY) YY = new lY(10);
        else if ((YY = new lY(YY)).s < 1 || YY.eq(HY)) throw Error(VY + "NaN");
        if (bY.s < 1) throw Error(VY + (bY.s ? "NaN" : "-Infinity"));
        return bY.eq(HY) ? new lY(0) : (BY = !1, QY = AY(jY(bY, qY), jY(YY, qY), qY), BY = !0, hY(QY, vY))
      }, KY.minus = KY.sub = function(YY) {
        var QY = this;
        return YY = new QY.constructor(YY), QY.s == YY.s ? wY(QY, YY) : eY(QY, (YY.s = -YY.s, YY))
      }, KY.modulo = KY.mod = function(YY) {
        var QY, bY = this,
          lY = bY.constructor,
          HY = lY.precision;
        if (!(YY = new lY(YY)).s) throw Error(VY + "NaN");
        return bY.s ? (BY = !1, QY = AY(bY, YY, 0, 1).times(YY), BY = !0, bY.minus(QY)) : hY(new lY(bY), HY)
      }, KY.naturalExponential = KY.exp = function() {
        return LY(this)
      }, KY.naturalLogarithm = KY.ln = function() {
        return jY(this)
      }, KY.negated = KY.neg = function() {
        var YY = new this.constructor(this);
        return YY.s = -YY.s || 0, YY
      }, KY.plus = KY.add = function(YY) {
        var QY = this;
        return YY = new QY.constructor(YY), QY.s == YY.s ? eY(QY, YY) : wY(QY, (YY.s = -YY.s, YY))
      }, KY.precision = KY.sd = function(YY) {
        var QY, bY, lY, HY = this;
        if (void 0 !== YY && YY !== !!YY && 1 !== YY && 0 !== YY) throw Error(yY + YY);
        if (QY = mY(HY) + 1, bY = 7 * (lY = HY.d.length - 1) + 1, lY = HY.d[lY]) {
          for (; lY % 10 == 0; lY /= 10) bY--;
          for (lY = HY.d[0]; lY >= 10; lY /= 10) bY++
        }
        return YY && QY > bY ? QY : bY
      }, KY.squareRoot = KY.sqrt = function() {
        var YY, QY, bY, lY, HY, vY, qY, yY = this,
          pY = yY.constructor;
        if (yY.s < 1) {
          if (!yY.s) return new pY(0);
          throw Error(VY + "NaN")
        }
        for (YY = mY(yY), BY = !1, 0 == (HY = Math.sqrt(+yY)) || HY == 1 / 0 ? (((QY = GY(yY.d)).length + YY) % 2 == 0 && (QY += "0"), HY = Math.sqrt(QY), YY = ZY((YY + 1) / 2) - (YY < 0 || YY % 2), lY = new pY(QY = HY == 1 / 0 ? "1e" + YY : (QY = HY.toExponential()).slice(0, QY.indexOf("e") + 1) + YY)) : lY = new pY(HY.toString()), HY = qY = (bY = pY.precision) + 3;;)
          if (lY = (vY = lY).plus(AY(yY, vY, qY + 2)).times(.5), GY(vY.d).slice(0, qY) === (QY = GY(lY.d)).slice(0, qY)) {
            if (QY = QY.slice(qY - 3, qY + 1), HY == qY && "4999" == QY) {
              if (hY(vY, bY + 1, 0), vY.times(vY).eq(yY)) {
                lY = vY;
                break
              }
            } else if ("9999" != QY) break;
            qY += 4
          } return BY = !0, hY(lY, bY)
      }, KY.times = KY.mul = function(YY) {
        var QY, bY, lY, HY, vY, qY, VY, yY, pY, ZY = this,
          fY = ZY.constructor,
          CY = ZY.d,
          FY = (YY = new fY(YY)).d;
        if (!ZY.s || !YY.s) return new fY(0);
        for (YY.s *= ZY.s, bY = ZY.e + YY.e, (yY = CY.length) < (pY = FY.length) && (vY = CY, CY = FY, FY = vY, qY = yY, yY = pY, pY = qY), vY = [], lY = qY = yY + pY; lY--;) vY.push(0);
        for (lY = pY; --lY >= 0;) {
          for (QY = 0, HY = yY + lY; HY > lY;) VY = vY[HY] + FY[lY] * CY[HY - lY - 1] + QY, vY[HY--] = VY % oY | 0, QY = VY / oY | 0;
          vY[HY] = (vY[HY] + QY) % oY | 0
        }
        for (; !vY[--qY];) vY.pop();
        return QY ? ++bY : vY.shift(), YY.d = vY, YY.e = bY, BY ? hY(YY, fY.precision) : YY
      }, KY.toDecimalPlaces = KY.todp = function(YY, QY) {
        var bY = this,
          lY = bY.constructor;
        return bY = new lY(bY), void 0 === YY ? bY : (DY(YY, 0, vY), void 0 === QY ? QY = lY.rounding : DY(QY, 0, 8), hY(bY, YY + mY(bY) + 1, QY))
      }, KY.toExponential = function(YY, QY) {
        var bY, lY = this,
          HY = lY.constructor;
        return void 0 === YY ? bY = dY(lY, !0) : (DY(YY, 0, vY), void 0 === QY ? QY = HY.rounding : DY(QY, 0, 8), bY = dY(lY = hY(new HY(lY), YY + 1, QY), !0, YY + 1)), bY
      }, KY.toFixed = function(YY, QY) {
        var bY, lY, HY = this,
          qY = HY.constructor;
        return void 0 === YY ? dY(HY) : (DY(YY, 0, vY), void 0 === QY ? QY = qY.rounding : DY(QY, 0, 8), bY = dY((lY = hY(new qY(HY), YY + mY(HY) + 1, QY)).abs(), !1, YY + mY(lY) + 1), HY.isneg() && !HY.isZero() ? "-" + bY : bY)
      }, KY.toInteger = KY.toint = function() {
        var YY = this,
          QY = YY.constructor;
        return hY(new QY(YY), mY(YY) + 1, QY.rounding)
      }, KY.toNumber = function() {
        return +this
      }, KY.toPower = KY.pow = function(YY) {
        var QY, bY, lY, vY, qY, yY, pY = this,
          fY = pY.constructor,
          CY = +(YY = new fY(YY));
        if (!YY.s) return new fY(HY);
        if (!(pY = new fY(pY)).s) {
          if (YY.s < 1) throw Error(VY + "Infinity");
          return pY
        }
        if (pY.eq(HY)) return pY;
        if (lY = fY.precision, YY.eq(HY)) return hY(pY, lY);
        if (yY = (QY = YY.e) >= (bY = YY.d.length - 1), qY = pY.s, yY) {
          if ((bY = CY < 0 ? -CY : CY) <= FY) {
            for (vY = new fY(HY), QY = Math.ceil(lY / 7 + 4), BY = !1; bY % 2 && gY((vY = vY.times(pY)).d, QY), 0 !== (bY = ZY(bY / 2));) gY((pY = pY.times(pY)).d, QY);
            return BY = !0, YY.s < 0 ? new fY(HY).div(vY) : hY(vY, lY)
          }
        } else if (qY < 0) throw Error(VY + "NaN");
        return qY = qY < 0 && 1 & YY.d[Math.max(QY, bY)] ? -1 : 1, pY.s = 1, BY = !1, vY = YY.times(jY(pY, lY + 12)), BY = !0, (vY = LY(vY)).s = qY, vY
      }, KY.toPrecision = function(YY, QY) {
        var bY, lY, HY = this,
          qY = HY.constructor;
        return void 0 === YY ? lY = dY(HY, (bY = mY(HY)) <= qY.toExpNeg || bY >= qY.toExpPos) : (DY(YY, 1, vY), void 0 === QY ? QY = qY.rounding : DY(QY, 0, 8), lY = dY(HY = hY(new qY(HY), YY, QY), YY <= (bY = mY(HY)) || bY <= qY.toExpNeg, YY)), lY
      }, KY.toSignificantDigits = KY.tosd = function(YY, QY) {
        var bY = this.constructor;
        return void 0 === YY ? (YY = bY.precision, QY = bY.rounding) : (DY(YY, 1, vY), void 0 === QY ? QY = bY.rounding : DY(QY, 0, 8)), hY(new bY(this), YY, QY)
      }, KY.toString = KY.valueOf = KY.val = KY.toJSON = function() {
        var YY = this,
          QY = mY(YY),
          bY = YY.constructor;
        return dY(YY, QY <= bY.toExpNeg || QY >= bY.toExpPos)
      };
      var AY = function() {
        function YY(YY, QY) {
          var bY, lY = 0,
            HY = YY.length;
          for (YY = YY.slice(); HY--;) bY = YY[HY] * QY + lY, YY[HY] = bY % oY | 0, lY = bY / oY | 0;
          return lY && YY.unshift(lY), YY
        }

        function QY(YY, QY, bY, lY) {
          var HY, vY;
          if (bY != lY) vY = bY > lY ? 1 : -1;
          else
            for (HY = vY = 0; HY < bY; HY++)
              if (YY[HY] != QY[HY]) {
                vY = YY[HY] > QY[HY] ? 1 : -1;
                break
              } return vY
        }

        function bY(YY, QY, bY) {
          for (var lY = 0; bY--;) YY[bY] -= lY, lY = YY[bY] < QY[bY] ? 1 : 0, YY[bY] = lY * oY + YY[bY] - QY[bY];
          for (; !YY[0] && YY.length > 1;) YY.shift()
        }
        return function(lY, HY, vY, qY) {
          var BY, yY, pY, ZY, fY, CY, FY, xY, KY, eY, DY, GY, AY, LY, PY, rY, jY, cY, wY = lY.constructor,
            dY = lY.s == HY.s ? 1 : -1,
            gY = lY.d,
            zY = HY.d;
          if (!lY.s) return new wY(lY);
          if (!HY.s) throw Error(VY + "Division by zero");
          for (yY = lY.e - HY.e, jY = zY.length, PY = gY.length, xY = (FY = new wY(dY)).d = [], pY = 0; zY[pY] == (gY[pY] || 0);) ++pY;
          if (zY[pY] > (gY[pY] || 0) && --yY, (GY = null == vY ? vY = wY.precision : qY ? vY + (mY(lY) - mY(HY)) + 1 : vY) < 0) return new wY(0);
          if (GY = GY / 7 + 2 | 0, pY = 0, 1 == jY)
            for (ZY = 0, zY = zY[0], GY++;
              (pY < PY || ZY) && GY--; pY++) AY = ZY * oY + (gY[pY] || 0), xY[pY] = AY / zY | 0, ZY = AY % zY | 0;
          else {
            for ((ZY = oY / (zY[0] + 1) | 0) > 1 && (zY = YY(zY, ZY), gY = YY(gY, ZY), jY = zY.length, PY = gY.length), LY = jY, eY = (KY = gY.slice(0, jY)).length; eY < jY;) KY[eY++] = 0;
            (cY = zY.slice()).unshift(0), rY = zY[0], zY[1] >= oY / 2 && ++rY;
            do {
              ZY = 0, (BY = QY(zY, KY, jY, eY)) < 0 ? (DY = KY[0], jY != eY && (DY = DY * oY + (KY[1] || 0)), (ZY = DY / rY | 0) > 1 ? (ZY >= oY && (ZY = oY - 1), 1 == (BY = QY(fY = YY(zY, ZY), KY, CY = fY.length, eY = KY.length)) && (ZY--, bY(fY, jY < CY ? cY : zY, CY))) : (0 == ZY && (BY = ZY = 1), fY = zY.slice()), (CY = fY.length) < eY && fY.unshift(0), bY(KY, fY, eY), -1 == BY && (BY = QY(zY, KY, jY, eY = KY.length)) < 1 && (ZY++, bY(KY, jY < eY ? cY : zY, eY)), eY = KY.length) : 0 === BY && (ZY++, KY = [0]), xY[pY++] = ZY, BY && KY[0] ? KY[eY++] = gY[LY] || 0 : (KY = [gY[LY]], eY = 1)
            } while ((LY++ < PY || void 0 !== KY[0]) && GY--)
          }
          return xY[0] || xY.shift(), FY.e = yY, hY(FY, qY ? vY + mY(FY) + 1 : vY)
        }
      }();

      function LY(YY, QY) {
        var bY, lY, vY, qY, VY, yY = 0,
          ZY = 0,
          CY = YY.constructor,
          oY = CY.precision;
        if (mY(YY) > 16) throw Error(pY + mY(YY));
        if (!YY.s) return new CY(HY);
        for (null == QY ? (BY = !1, VY = oY) : VY = QY, qY = new CY(.03125); YY.abs().gte(.1);) YY = YY.times(qY), ZY += 5;
        for (VY += Math.log(fY(2, ZY)) / Math.LN10 * 2 + 5 | 0, bY = lY = vY = new CY(HY), CY.precision = VY;;) {
          if (lY = hY(lY.times(YY), VY), bY = bY.times(++yY), GY((qY = vY.plus(AY(lY, bY, VY))).d).slice(0, VY) === GY(vY.d).slice(0, VY)) {
            for (; ZY--;) vY = hY(vY.times(vY), VY);
            return CY.precision = oY, null == QY ? (BY = !0, hY(vY, oY)) : vY
          }
          vY = qY
        }
      }

      function mY(YY) {
        for (var QY = 7 * YY.e, bY = YY.d[0]; bY >= 10; bY /= 10) QY++;
        return QY
      }

      function PY(YY, QY, bY) {
        if (QY > YY.LN10.sd()) throw BY = !0, bY && (YY.precision = bY), Error(VY + "LN10 precision limit exceeded");
        return hY(new YY(YY.LN10), QY)
      }

      function rY(YY) {
        for (var QY = ""; YY--;) QY += "0";
        return QY
      }

      function jY(YY, QY) {
        var bY, lY, vY, qY, yY, pY, ZY, fY, CY, oY = 1,
          FY = YY,
          xY = FY.d,
          KY = FY.constructor,
          eY = KY.precision;
        if (FY.s < 1) throw Error(VY + (FY.s ? "NaN" : "-Infinity"));
        if (FY.eq(HY)) return new KY(0);
        if (null == QY ? (BY = !1, fY = eY) : fY = QY, FY.eq(10)) return null == QY && (BY = !0), PY(KY, fY);
        if (fY += 10, KY.precision = fY, lY = (bY = GY(xY)).charAt(0), qY = mY(FY), !(Math.abs(qY) < 15e14)) return ZY = PY(KY, fY + 2, eY).times(qY + ""), FY = jY(new KY(lY + "." + bY.slice(1)), fY - 10).plus(ZY), KY.precision = eY, null == QY ? (BY = !0, hY(FY, eY)) : FY;
        for (; lY < 7 && 1 != lY || 1 == lY && bY.charAt(1) > 3;) lY = (bY = GY((FY = FY.times(YY)).d)).charAt(0), oY++;
        for (qY = mY(FY), lY > 1 ? (FY = new KY("0." + bY), qY++) : FY = new KY(lY + "." + bY.slice(1)), pY = yY = FY = AY(FY.minus(HY), FY.plus(HY), fY), CY = hY(FY.times(FY), fY), vY = 3;;) {
          if (yY = hY(yY.times(CY), fY), GY((ZY = pY.plus(AY(yY, new KY(vY), fY))).d).slice(0, fY) === GY(pY.d).slice(0, fY)) return pY = pY.times(2), 0 !== qY && (pY = pY.plus(PY(KY, fY + 2, eY).times(qY + ""))), pY = AY(pY, new KY(oY), fY), KY.precision = eY, null == QY ? (BY = !0, hY(pY, eY)) : pY;
          pY = ZY, vY += 2
        }
      }

      function cY(YY, QY) {
        var bY, lY, HY;
        for ((bY = QY.indexOf(".")) > -1 && (QY = QY.replace(".", "")), (lY = QY.search(/e/i)) > 0 ? (bY < 0 && (bY = lY), bY += +QY.slice(lY + 1), QY = QY.substring(0, lY)) : bY < 0 && (bY = QY.length), lY = 0; 48 === QY.charCodeAt(lY);) ++lY;
        for (HY = QY.length; 48 === QY.charCodeAt(HY - 1);) --HY;
        if (QY = QY.slice(lY, HY)) {
          if (HY -= lY, bY = bY - lY - 1, YY.e = ZY(bY / 7), YY.d = [], lY = (bY + 1) % 7, bY < 0 && (lY += 7), lY < HY) {
            for (lY && YY.d.push(+QY.slice(0, lY)), HY -= 7; lY < HY;) YY.d.push(+QY.slice(lY, lY += 7));
            lY = 7 - (QY = QY.slice(lY)).length
          } else lY -= HY;
          for (; lY--;) QY += "0";
          if (YY.d.push(+QY), BY && (YY.e > xY || YY.e < -xY)) throw Error(pY + bY)
        } else YY.s = 0, YY.e = 0, YY.d = [0];
        return YY
      }

      function hY(YY, QY, bY) {
        var lY, HY, vY, qY, VY, yY, CY, FY, KY = YY.d;
        for (qY = 1, vY = KY[0]; vY >= 10; vY /= 10) qY++;
        if ((lY = QY - qY) < 0) lY += 7, HY = QY, CY = KY[FY = 0];
        else {
          if ((FY = Math.ceil((lY + 1) / 7)) >= (vY = KY.length)) return YY;
          for (CY = vY = KY[FY], qY = 1; vY >= 10; vY /= 10) qY++;
          HY = (lY %= 7) - 7 + qY
        }
        if (void 0 !== bY && (VY = CY / (vY = fY(10, qY - HY - 1)) % 10 | 0, yY = QY < 0 || void 0 !== KY[FY + 1] || CY % vY, yY = bY < 4 ? (VY || yY) && (0 == bY || bY == (YY.s < 0 ? 3 : 2)) : VY > 5 || 5 == VY && (4 == bY || yY || 6 == bY && (lY > 0 ? HY > 0 ? CY / fY(10, qY - HY) : 0 : KY[FY - 1]) % 10 & 1 || bY == (YY.s < 0 ? 8 : 7))), QY < 1 || !KY[0]) return yY ? (vY = mY(YY), KY.length = 1, QY = QY - vY - 1, KY[0] = fY(10, (7 - QY % 7) % 7), YY.e = ZY(-QY / 7) || 0) : (KY.length = 1, KY[0] = YY.e = YY.s = 0), YY;
        if (0 == lY ? (KY.length = FY, vY = 1, FY--) : (KY.length = FY + 1, vY = fY(10, 7 - lY), KY[FY] = HY > 0 ? (CY / fY(10, qY - HY) % fY(10, HY) | 0) * vY : 0), yY)
          for (;;) {
            if (0 == FY) {
              (KY[0] += vY) == oY && (KY[0] = 1, ++YY.e);
              break
            }
            if (KY[FY] += vY, KY[FY] != oY) break;
            KY[FY--] = 0, vY = 1
          }
        for (lY = KY.length; 0 === KY[--lY];) KY.pop();
        if (BY && (YY.e > xY || YY.e < -xY)) throw Error(pY + mY(YY));
        return YY
      }

      function wY(YY, QY) {
        var bY, lY, HY, vY, qY, VY, yY, pY, ZY, fY, CY = YY.constructor,
          FY = CY.precision;
        if (!YY.s || !QY.s) return QY.s ? QY.s = -QY.s : QY = new CY(YY), BY ? hY(QY, FY) : QY;
        if (yY = YY.d, fY = QY.d, lY = QY.e, pY = YY.e, yY = yY.slice(), qY = pY - lY) {
          for ((ZY = qY < 0) ? (bY = yY, qY = -qY, VY = fY.length) : (bY = fY, lY = pY, VY = yY.length), qY > (HY = Math.max(Math.ceil(FY / 7), VY) + 2) && (qY = HY, bY.length = 1), bY.reverse(), HY = qY; HY--;) bY.push(0);
          bY.reverse()
        } else {
          for ((ZY = (HY = yY.length) < (VY = fY.length)) && (VY = HY), HY = 0; HY < VY; HY++)
            if (yY[HY] != fY[HY]) {
              ZY = yY[HY] < fY[HY];
              break
            } qY = 0
        }
        for (ZY && (bY = yY, yY = fY, fY = bY, QY.s = -QY.s), VY = yY.length, HY = fY.length - VY; HY > 0; --HY) yY[VY++] = 0;
        for (HY = fY.length; HY > qY;) {
          if (yY[--HY] < fY[HY]) {
            for (vY = HY; vY && 0 === yY[--vY];) yY[vY] = oY - 1;
            --yY[vY], yY[HY] += oY
          }
          yY[HY] -= fY[HY]
        }
        for (; 0 === yY[--VY];) yY.pop();
        for (; 0 === yY[0]; yY.shift()) --lY;
        return yY[0] ? (QY.d = yY, QY.e = lY, BY ? hY(QY, FY) : QY) : new CY(0)
      }

      function dY(YY, QY, bY) {
        var lY, HY = mY(YY),
          vY = GY(YY.d),
          qY = vY.length;
        return QY ? (bY && (lY = bY - qY) > 0 ? vY = vY.charAt(0) + "." + vY.slice(1) + rY(lY) : qY > 1 && (vY = vY.charAt(0) + "." + vY.slice(1)), vY = vY + (HY < 0 ? "e" : "e+") + HY) : HY < 0 ? (vY = "0." + rY(-HY - 1) + vY, bY && (lY = bY - qY) > 0 && (vY += rY(lY))) : HY >= qY ? (vY += rY(HY + 1 - qY), bY && (lY = bY - HY - 1) > 0 && (vY = vY + "." + rY(lY))) : ((lY = HY + 1) < qY && (vY = vY.slice(0, lY) + "." + vY.slice(lY)), bY && (lY = bY - qY) > 0 && (HY + 1 === qY && (vY += "."), vY += rY(lY))), YY.s < 0 ? "-" + vY : vY
      }

      function gY(YY, QY) {
        if (YY.length > QY) return YY.length = QY, !0
      }

      function zY(YY) {
        if (!YY || "object" !== typeof YY) throw Error(VY + "Object expected");
        var QY, bY, lY, HY = ["precision", 1, vY, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
        for (QY = 0; QY < HY.length; QY += 3)
          if (void 0 !== (lY = YY[bY = HY[QY]])) {
            if (!(ZY(lY) === lY && lY >= HY[QY + 1] && lY <= HY[QY + 2])) throw Error(yY + bY + ": " + lY);
            this[bY] = lY
          } if (void 0 !== (lY = YY[bY = "LN10"])) {
          if (lY != Math.LN10) throw Error(yY + bY + ": " + lY);
          this[bY] = new this(lY)
        }
        return this
      }
      qY = function YY(QY) {
        var bY, lY, HY;

        function vY(YY) {
          var QY = this;
          if (!(QY instanceof vY)) return new vY(YY);
          if (QY.constructor = vY, YY instanceof vY) return QY.s = YY.s, QY.e = YY.e, void(QY.d = (YY = YY.d) ? YY.slice() : YY);
          if ("number" === typeof YY) {
            if (0 * YY !== 0) throw Error(yY + YY);
            if (YY > 0) QY.s = 1;
            else {
              if (!(YY < 0)) return QY.s = 0, QY.e = 0, void(QY.d = [0]);
              YY = -YY, QY.s = -1
            }
            return YY === ~~YY && YY < 1e7 ? (QY.e = 0, void(QY.d = [YY])) : cY(QY, YY.toString())
          }
          if ("string" !== typeof YY) throw Error(yY + YY);
          if (45 === YY.charCodeAt(0) ? (YY = YY.slice(1), QY.s = -1) : QY.s = 1, !CY.test(YY)) throw Error(yY + YY);
          cY(QY, YY)
        }
        if (vY.prototype = KY, vY.ROUND_UP = 0, vY.ROUND_DOWN = 1, vY.ROUND_CEIL = 2, vY.ROUND_FLOOR = 3, vY.ROUND_HALF_UP = 4, vY.ROUND_HALF_DOWN = 5, vY.ROUND_HALF_EVEN = 6, vY.ROUND_HALF_CEIL = 7, vY.ROUND_HALF_FLOOR = 8, vY.clone = YY, vY.config = vY.set = zY, void 0 === QY && (QY = {}), QY)
          for (HY = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], bY = 0; bY < HY.length;) QY.hasOwnProperty(lY = HY[bY++]) || (QY[lY] = this[lY]);
        return vY.config(QY), vY
      }(qY), qY.default = qY.Decimal = qY, HY = new qY(1), void 0 === (lY = function() {
        return qY
      }.call(QY, bY, QY, YY)) || (YY.exports = lY)
    }()
  },
  8448: (YY, QY, bY) => {
    var lY = bY(7902)(bY(7732), "DataView");
    YY.exports = lY
  },
  7890: (YY, QY, bY) => {
    var lY = bY(7892),
      HY = bY(7939),
      vY = bY(7944),
      qY = bY(7947),
      BY = bY(7955);

    function VY(YY) {
      var QY = -1,
        bY = null == YY ? 0 : YY.length;
      for (this.clear(); ++QY < bY;) {
        var lY = YY[QY];
        this.set(lY[0], lY[1])
      }
    }
    VY.prototype.clear = lY, VY.prototype.delete = HY, VY.prototype.get = vY, VY.prototype.has = qY, VY.prototype.set = BY, YY.exports = VY
  },
  7962: (YY, QY, bY) => {
    var lY = bY(7970),
      HY = bY(7977),
      vY = bY(7997),
      qY = bY(8003),
      BY = bY(8006);

    function VY(YY) {
      var QY = -1,
        bY = null == YY ? 0 : YY.length;
      for (this.clear(); ++QY < bY;) {
        var lY = YY[QY];
        this.set(lY[0], lY[1])
      }
    }
    VY.prototype.clear = lY, VY.prototype.delete = HY, VY.prototype.get = vY, VY.prototype.has = qY, VY.prototype.set = BY, YY.exports = VY
  },
  8011: (YY, QY, bY) => {
    var lY = bY(7902)(bY(7732), "Map");
    YY.exports = lY
  },
  7874: (YY, QY, bY) => {
    var lY = bY(7881),
      HY = bY(8013),
      vY = bY(8030),
      qY = bY(8033),
      BY = bY(8036);

    function VY(YY) {
      var QY = -1,
        bY = null == YY ? 0 : YY.length;
      for (this.clear(); ++QY < bY;) {
        var lY = YY[QY];
        this.set(lY[0], lY[1])
      }
    }
    VY.prototype.clear = lY, VY.prototype.delete = HY, VY.prototype.get = vY, VY.prototype.has = qY, VY.prototype.set = BY, YY.exports = VY
  },
  8450: (YY, QY, bY) => {
    var lY = bY(7902)(bY(7732), "Promise");
    YY.exports = lY
  },
  8455: (YY, QY, bY) => {
    var lY = bY(7902)(bY(7732), "Set");
    YY.exports = lY
  },
  8294: (YY, QY, bY) => {
    var lY = bY(7874),
      HY = bY(8302),
      vY = bY(8304);

    function qY(YY) {
      var QY = -1,
        bY = null == YY ? 0 : YY.length;
      for (this.__data__ = new lY; ++QY < bY;) this.add(YY[QY])
    }
    qY.prototype.add = qY.prototype.push = HY, qY.prototype.has = vY, YY.exports = qY
  },
  8240: (YY, QY, bY) => {
    var lY = bY(7962),
      HY = bY(8243),
      vY = bY(8246),
      qY = bY(8251),
      BY = bY(8260),
      VY = bY(8269);

    function yY(YY) {
      var QY = this.__data__ = new lY(YY);
      this.size = QY.size
    }
    yY.prototype.clear = HY, yY.prototype.delete = vY, yY.prototype.get = qY, yY.prototype.has = BY, yY.prototype.set = VY, YY.exports = yY
  },
  7771: (YY, QY, bY) => {
    var lY = bY(7732).Symbol;
    YY.exports = lY
  },
  8324: (YY, QY, bY) => {
    var lY = bY(7732).Uint8Array;
    YY.exports = lY
  },
  8462: (YY, QY, bY) => {
    var lY = bY(7902)(bY(7732), "WeakMap");
    YY.exports = lY
  },
  8595: YY => {
    YY.exports = function(YY, QY, bY) {
      switch (bY.length) {
        case 0:
          return YY.call(QY);
        case 1:
          return YY.call(QY, bY[0]);
        case 2:
          return YY.call(QY, bY[0], bY[1]);
        case 3:
          return YY.call(QY, bY[0], bY[1], bY[2])
      }
      return YY.apply(QY, bY)
    }
  },
  8991: YY => {
    YY.exports = function(YY, QY) {
      for (var bY = -1, lY = null == YY ? 0 : YY.length; ++bY < lY;)
        if (!QY(YY[bY], bY, YY)) return !1;
      return !0
    }
  },
  8362: YY => {
    YY.exports = function(YY, QY) {
      for (var bY = -1, lY = null == YY ? 0 : YY.length, HY = 0, vY = []; ++bY < lY;) {
        var qY = YY[bY];
        QY(qY, bY, YY) && (vY[HY++] = qY)
      }
      return vY
    }
  },
  8695: (YY, QY, bY) => {
    var lY = bY(8699);
    YY.exports = function(YY, QY) {
      return !!(null == YY ? 0 : YY.length) && lY(YY, QY, 0) > -1
    }
  },
  8724: YY => {
    YY.exports = function(YY, QY, bY) {
      for (var lY = -1, HY = null == YY ? 0 : YY.length; ++lY < HY;)
        if (bY(QY, YY[lY])) return !0;
      return !1
    }
  },
  8384: (YY, QY, bY) => {
    var lY = bY(8388),
      HY = bY(8198),
      vY = bY(7810),
      qY = bY(8397),
      BY = bY(8165),
      VY = bY(8406),
      yY = Object.prototype.hasOwnProperty;
    YY.exports = function(YY, QY) {
      var bY = vY(YY),
        pY = !bY && HY(YY),
        ZY = !bY && !pY && qY(YY),
        fY = !bY && !pY && !ZY && VY(YY),
        CY = bY || pY || ZY || fY,
        oY = CY ? lY(YY.length, String) : [],
        FY = oY.length;
      for (var xY in YY) !QY && !yY.call(YY, xY) || CY && ("length" == xY || ZY && ("offset" == xY || "parent" == xY) || fY && ("buffer" == xY || "byteLength" == xY || "byteOffset" == xY) || BY(xY, FY)) || oY.push(xY);
      return oY
    }
  },
  8053: YY => {
    YY.exports = function(YY, QY) {
      for (var bY = -1, lY = null == YY ? 0 : YY.length, HY = Array(lY); ++bY < lY;) HY[bY] = QY(YY[bY], bY, YY);
      return HY
    }
  },
  8183: YY => {
    YY.exports = function(YY, QY) {
      for (var bY = -1, lY = QY.length, HY = YY.length; ++bY < lY;) YY[HY + bY] = QY[bY];
      return YY
    }
  },
  8307: YY => {
    YY.exports = function(YY, QY) {
      for (var bY = -1, lY = null == YY ? 0 : YY.length; ++bY < lY;)
        if (QY(YY[bY], bY, YY)) return !0;
      return !1
    }
  },
  8795: YY => {
    YY.exports = function(YY) {
      return YY.split("")
    }
  },
  7985: (YY, QY, bY) => {
    var lY = bY(7994);
    YY.exports = function(YY, QY) {
      for (var bY = YY.length; bY--;)
        if (lY(YY[bY][0], QY)) return bY;
      return -1
    }
  },
  8974: (YY, QY, bY) => {
    var lY = bY(8624);
    YY.exports = function(YY, QY, bY) {
      "__proto__" == QY && lY ? lY(YY, QY, {
        configurable: !0,
        enumerable: !0,
        value: bY,
        writable: !0
      }) : YY[QY] = bY
    }
  },
  8524: (YY, QY, bY) => {
    var lY = bY(8530),
      HY = bY(8556)(lY);
    YY.exports = HY
  },
  8999: (YY, QY, bY) => {
    var lY = bY(8524);
    YY.exports = function(YY, QY) {
      var bY = !0;
      return lY(YY, (function(YY, lY, HY) {
        return bY = !!QY(YY, lY, HY)
      })), bY
    }
  },
  8882: (YY, QY, bY) => {
    var lY = bY(7761);
    YY.exports = function(YY, QY, bY) {
      for (var HY = -1, vY = YY.length; ++HY < vY;) {
        var qY = YY[HY],
          BY = QY(qY);
        if (null != BY && (void 0 === VY ? BY === BY && !lY(BY) : bY(BY, VY))) var VY = BY,
          yY = qY
      }
      return yY
    }
  },
  8707: YY => {
    YY.exports = function(YY, QY, bY, lY) {
      for (var HY = YY.length, vY = bY + (lY ? 1 : -1); lY ? vY-- : ++vY < HY;)
        if (QY(YY[vY], vY, YY)) return vY;
      return -1
    }
  },
  8180: (YY, QY, bY) => {
    var lY = bY(8183),
      HY = bY(8192);
    YY.exports = function YY(QY, bY, vY, qY, BY) {
      var VY = -1,
        yY = QY.length;
      for (vY || (vY = HY), BY || (BY = []); ++VY < yY;) {
        var pY = QY[VY];
        bY > 0 && vY(pY) ? bY > 1 ? YY(pY, bY - 1, vY, qY, BY) : lY(BY, pY) : qY || (BY[BY.length] = pY)
      }
      return BY
    }
  },
  8539: (YY, QY, bY) => {
    var lY = bY(8548)();
    YY.exports = lY
  },
  8530: (YY, QY, bY) => {
    var lY = bY(8539),
      HY = bY(8376);
    YY.exports = function(YY, QY) {
      return YY && lY(YY, QY, HY)
    }
  },
  7837: (YY, QY, bY) => {
    var lY = bY(7843),
      HY = bY(8059);
    YY.exports = function(YY, QY) {
      for (var bY = 0, vY = (QY = lY(QY, YY)).length; null != YY && bY < vY;) YY = YY[HY(QY[bY++])];
      return bY && bY == vY ? YY : void 0
    }
  },
  8351: (YY, QY, bY) => {
    var lY = bY(8183),
      HY = bY(7810);
    YY.exports = function(YY, QY, bY) {
      var vY = QY(YY);
      return HY(YY) ? vY : lY(vY, bY(YY))
    }
  },
  7767: (YY, QY, bY) => {
    var lY = bY(7771),
      HY = bY(7780),
      vY = bY(7788),
      qY = lY ? lY.toStringTag : void 0;
    YY.exports = function(YY) {
      return null == YY ? void 0 === YY ? "[object Undefined]" : "[object Null]" : qY && qY in Object(YY) ? HY(YY) : vY(YY)
    }
  },
  8891: YY => {
    YY.exports = function(YY, QY) {
      return YY > QY
    }
  },
  8493: YY => {
    YY.exports = function(YY, QY) {
      return null != YY && QY in Object(YY)
    }
  },
  8699: (YY, QY, bY) => {
    var lY = bY(8707),
      HY = bY(8709),
      vY = bY(8716);
    YY.exports = function(YY, QY, bY) {
      return QY === QY ? vY(YY, QY, bY) : lY(YY, HY, bY)
    }
  },
  8206: (YY, QY, bY) => {
    var lY = bY(7767),
      HY = bY(7797);
    YY.exports = function(YY) {
      return HY(YY) && "[object Arguments]" == lY(YY)
    }
  },
  8273: (YY, QY, bY) => {
    var lY = bY(8277),
      HY = bY(7797);
    YY.exports = function YY(QY, bY, vY, qY, BY) {
      return QY === bY || (null == QY || null == bY || !HY(QY) && !HY(bY) ? QY !== QY && bY !== bY : lY(QY, bY, vY, qY, YY, BY))
    }
  },
  8277: (YY, QY, bY) => {
    var lY = bY(8240),
      HY = bY(8286),
      vY = bY(8317),
      qY = bY(8337),
      BY = bY(8445),
      VY = bY(7810),
      yY = bY(8397),
      pY = bY(8406),
      ZY = "[object Arguments]",
      fY = "[object Array]",
      CY = "[object Object]",
      oY = Object.prototype.hasOwnProperty;
    YY.exports = function(YY, QY, bY, FY, xY, KY) {
      var eY = VY(YY),
        DY = VY(QY),
        GY = eY ? fY : BY(YY),
        AY = DY ? fY : BY(QY),
        LY = (GY = GY == ZY ? CY : GY) == CY,
        mY = (AY = AY == ZY ? CY : AY) == CY,
        PY = GY == AY;
      if (PY && yY(YY)) {
        if (!yY(QY)) return !1;
        eY = !0, LY = !1
      }
      if (PY && !LY) return KY || (KY = new lY), eY || pY(YY) ? HY(YY, QY, bY, FY, xY, KY) : vY(YY, QY, GY, bY, FY, xY, KY);
      if (!(1 & bY)) {
        var rY = LY && oY.call(YY, "__wrapped__"),
          jY = mY && oY.call(QY, "__wrapped__");
        if (rY || jY) {
          var cY = rY ? YY.value() : YY,
            hY = jY ? QY.value() : QY;
          return KY || (KY = new lY), xY(cY, hY, bY, FY, KY)
        }
      }
      return !!PY && (KY || (KY = new lY), qY(YY, QY, bY, FY, xY, KY))
    }
  },
  8232: (YY, QY, bY) => {
    var lY = bY(8240),
      HY = bY(8273);
    YY.exports = function(YY, QY, bY, vY) {
      var qY = bY.length,
        BY = qY,
        VY = !vY;
      if (null == YY) return !BY;
      for (YY = Object(YY); qY--;) {
        var yY = bY[qY];
        if (VY && yY[2] ? yY[1] !== YY[yY[0]] : !(yY[0] in YY)) return !1
      }
      for (; ++qY < BY;) {
        var pY = (yY = bY[qY])[0],
          ZY = YY[pY],
          fY = yY[1];
        if (VY && yY[2]) {
          if (void 0 === ZY && !(pY in YY)) return !1
        } else {
          var CY = new lY;
          if (vY) var oY = vY(ZY, fY, pY, YY, QY, CY);
          if (!(void 0 === oY ? HY(fY, ZY, 3, vY, CY) : oY)) return !1
        }
      }
      return !0
    }
  },
  8709: YY => {
    YY.exports = function(YY) {
      return YY !== YY
    }
  },
  7908: (YY, QY, bY) => {
    var lY = bY(7912),
      HY = bY(7920),
      vY = bY(7726),
      qY = bY(7931),
      BY = /^\[object .+?Constructor\]$/,
      VY = Function.prototype,
      yY = Object.prototype,
      pY = VY.toString,
      ZY = yY.hasOwnProperty,
      fY = RegExp("^" + pY.call(ZY).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
    YY.exports = function(YY) {
      return !(!vY(YY) || HY(YY)) && (lY(YY) ? fY : BY).test(qY(YY))
    }
  },
  8411: (YY, QY, bY) => {
    var lY = bY(7767),
      HY = bY(8156),
      vY = bY(7797),
      qY = {};
    qY["[object Float32Array]"] = qY["[object Float64Array]"] = qY["[object Int8Array]"] = qY["[object Int16Array]"] = qY["[object Int32Array]"] = qY["[object Uint8Array]"] = qY["[object Uint8ClampedArray]"] = qY["[object Uint16Array]"] = qY["[object Uint32Array]"] = !0, qY["[object Arguments]"] = qY["[object Array]"] = qY["[object ArrayBuffer]"] = qY["[object Boolean]"] = qY["[object DataView]"] = qY["[object Date]"] = qY["[object Error]"] = qY["[object Function]"] = qY["[object Map]"] = qY["[object Number]"] = qY["[object Object]"] = qY["[object RegExp]"] = qY["[object Set]"] = qY["[object String]"] = qY["[object WeakMap]"] = !1, YY.exports = function(YY) {
      return vY(YY) && HY(YY.length) && !!qY[lY(YY)]
    }
  },
  8221: (YY, QY, bY) => {
    var lY = bY(8228),
      HY = bY(8487),
      vY = bY(8507),
      qY = bY(7810),
      BY = bY(8509);
    YY.exports = function(YY) {
      return "function" == typeof YY ? YY : null == YY ? vY : "object" == typeof YY ? qY(YY) ? HY(YY[0], YY[1]) : lY(YY) : BY(YY)
    }
  },
  8424: (YY, QY, bY) => {
    var lY = bY(8432),
      HY = bY(8438),
      vY = Object.prototype.hasOwnProperty;
    YY.exports = function(YY) {
      if (!lY(YY)) return HY(YY);
      var QY = [];
      for (var bY in Object(YY)) vY.call(YY, bY) && "constructor" != bY && QY.push(bY);
      return QY
    }
  },
  8900: YY => {
    YY.exports = function(YY, QY) {
      return YY < QY
    }
  },
  8519: (YY, QY, bY) => {
    var lY = bY(8524),
      HY = bY(8148);
    YY.exports = function(YY, QY) {
      var bY = -1,
        vY = HY(YY) ? Array(YY.length) : [];
      return lY(YY, (function(YY, lY, HY) {
        vY[++bY] = QY(YY, lY, HY)
      })), vY
    }
  },
  8228: (YY, QY, bY) => {
    var lY = bY(8232),
      HY = bY(8466),
      vY = bY(8478);
    YY.exports = function(YY) {
      var QY = HY(YY);
      return 1 == QY.length && QY[0][2] ? vY(QY[0][0], QY[0][1]) : function(bY) {
        return bY === YY || lY(bY, YY, QY)
      }
    }
  },
  8487: (YY, QY, bY) => {
    var lY = bY(8273),
      HY = bY(7829),
      vY = bY(8491),
      qY = bY(7848),
      BY = bY(8469),
      VY = bY(8478),
      yY = bY(8059);
    YY.exports = function(YY, QY) {
      return qY(YY) && BY(QY) ? VY(yY(YY), QY) : function(bY) {
        var qY = HY(bY, YY);
        return void 0 === qY && qY === QY ? vY(bY, YY) : lY(QY, qY, 3)
      }
    }
  },
  8214: (YY, QY, bY) => {
    var lY = bY(8053),
      HY = bY(7837),
      vY = bY(8221),
      qY = bY(8519),
      BY = bY(8565),
      VY = bY(8413),
      yY = bY(8573),
      pY = bY(8507),
      ZY = bY(7810);
    YY.exports = function(YY, QY, bY) {
      QY = QY.length ? lY(QY, (function(YY) {
        return ZY(YY) ? function(QY) {
          return HY(QY, 1 === YY.length ? YY[0] : YY)
        } : YY
      })) : [pY];
      var fY = -1;
      QY = lY(QY, VY(vY));
      var CY = qY(YY, (function(YY, bY, HY) {
        return {
          criteria: lY(QY, (function(QY) {
            return QY(YY)
          })),
          index: ++fY,
          value: YY
        }
      }));
      return BY(CY, (function(YY, QY) {
        return yY(YY, QY, bY)
      }))
    }
  },
  8511: YY => {
    YY.exports = function(YY) {
      return function(QY) {
        return null == QY ? void 0 : QY[YY]
      }
    }
  },
  8513: (YY, QY, bY) => {
    var lY = bY(7837);
    YY.exports = function(YY) {
      return function(QY) {
        return lY(QY, YY)
      }
    }
  },
  8132: YY => {
    var QY = Math.ceil,
      bY = Math.max;
    YY.exports = function(YY, lY, HY, vY) {
      for (var qY = -1, BY = bY(QY((lY - YY) / (HY || 1)), 0), VY = Array(BY); BY--;) VY[vY ? BY : ++qY] = YY, YY += HY;
      return VY
    }
  },
  8587: (YY, QY, bY) => {
    var lY = bY(8507),
      HY = bY(8590),
      vY = bY(8602);
    YY.exports = function(YY, QY) {
      return vY(HY(YY, QY, lY), YY + "")
    }
  },
  8608: (YY, QY, bY) => {
    var lY = bY(8615),
      HY = bY(8624),
      vY = bY(8507),
      qY = HY ? function(YY, QY) {
        return HY(YY, "toString", {
          configurable: !0,
          enumerable: !1,
          value: lY(QY),
          writable: !0
        })
      } : vY;
    YY.exports = qY
  },
  8772: YY => {
    YY.exports = function(YY, QY, bY) {
      var lY = -1,
        HY = YY.length;
      QY < 0 && (QY = -QY > HY ? 0 : HY + QY), (bY = bY > HY ? HY : bY) < 0 && (bY += HY), HY = QY > bY ? 0 : bY - QY >>> 0, QY >>>= 0;
      for (var vY = Array(HY); ++lY < HY;) vY[lY] = YY[lY + QY];
      return vY
    }
  },
  9079: (YY, QY, bY) => {
    var lY = bY(8524);
    YY.exports = function(YY, QY) {
      var bY;
      return lY(YY, (function(YY, lY, HY) {
        return !(bY = QY(YY, lY, HY))
      })), !!bY
    }
  },
  8565: YY => {
    YY.exports = function(YY, QY) {
      var bY = YY.length;
      for (YY.sort(QY); bY--;) YY[bY] = YY[bY].value;
      return YY
    }
  },
  8388: YY => {
    YY.exports = function(YY, QY) {
      for (var bY = -1, lY = Array(YY); ++bY < YY;) lY[bY] = QY(bY);
      return lY
    }
  },
  8044: (YY, QY, bY) => {
    var lY = bY(7771),
      HY = bY(8053),
      vY = bY(7810),
      qY = bY(7761),
      BY = lY ? lY.prototype : void 0,
      VY = BY ? BY.toString : void 0;
    YY.exports = function YY(QY) {
      if ("string" == typeof QY) return QY;
      if (vY(QY)) return HY(QY, YY) + "";
      if (qY(QY)) return VY ? VY.call(QY) : "";
      var bY = QY + "";
      return "0" == bY && 1 / QY == -1 / 0 ? "-0" : bY
    }
  },
  7751: (YY, QY, bY) => {
    var lY = bY(7756),
      HY = /^\s+/;
    YY.exports = function(YY) {
      return YY ? YY.slice(0, lY(YY) + 1).replace(HY, "") : YY
    }
  },
  8413: YY => {
    YY.exports = function(YY) {
      return function(QY) {
        return YY(QY)
      }
    }
  },
  8686: (YY, QY, bY) => {
    var lY = bY(8294),
      HY = bY(8695),
      vY = bY(8724),
      qY = bY(8314),
      BY = bY(8731),
      VY = bY(8332);
    YY.exports = function(YY, QY, bY) {
      var yY = -1,
        pY = HY,
        ZY = YY.length,
        fY = !0,
        CY = [],
        oY = CY;
      if (bY) fY = !1, pY = vY;
      else if (ZY >= 200) {
        var FY = QY ? null : BY(YY);
        if (FY) return VY(FY);
        fY = !1, pY = qY, oY = new lY
      } else oY = QY ? [] : CY;
      YY: for (; ++yY < ZY;) {
        var xY = YY[yY],
          KY = QY ? QY(xY) : xY;
        if (xY = bY || 0 !== xY ? xY : 0, fY && KY === KY) {
          for (var eY = oY.length; eY--;)
            if (oY[eY] === KY) continue YY;
          QY && oY.push(KY), CY.push(xY)
        } else pY(oY, KY, bY) || (oY !== CY && oY.push(KY), CY.push(xY))
      }
      return CY
    }
  },
  8314: YY => {
    YY.exports = function(YY, QY) {
      return YY.has(QY)
    }
  },
  7843: (YY, QY, bY) => {
    var lY = bY(7810),
      HY = bY(7848),
      vY = bY(7854),
      qY = bY(8039);
    YY.exports = function(YY, QY) {
      return lY(YY) ? YY : HY(YY, QY) ? [YY] : vY(qY(YY))
    }
  },
  8767: (YY, QY, bY) => {
    var lY = bY(8772);
    YY.exports = function(YY, QY, bY) {
      var HY = YY.length;
      return bY = void 0 === bY ? HY : bY, !QY && bY >= HY ? YY : lY(YY, QY, bY)
    }
  },
  8580: (YY, QY, bY) => {
    var lY = bY(7761);
    YY.exports = function(YY, QY) {
      if (YY !== QY) {
        var bY = void 0 !== YY,
          HY = null === YY,
          vY = YY === YY,
          qY = lY(YY),
          BY = void 0 !== QY,
          VY = null === QY,
          yY = QY === QY,
          pY = lY(QY);
        if (!VY && !pY && !qY && YY > QY || qY && BY && yY && !VY && !pY || HY && BY && yY || !bY && yY || !vY) return 1;
        if (!HY && !qY && !pY && YY < QY || pY && bY && vY && !HY && !qY || VY && bY && vY || !BY && vY || !yY) return -1
      }
      return 0
    }
  },
  8573: (YY, QY, bY) => {
    var lY = bY(8580);
    YY.exports = function(YY, QY, bY) {
      for (var HY = -1, vY = YY.criteria, qY = QY.criteria, BY = vY.length, VY = bY.length; ++HY < BY;) {
        var yY = lY(vY[HY], qY[HY]);
        if (yY) return HY >= VY ? yY : yY * ("desc" == bY[HY] ? -1 : 1)
      }
      return YY.index - QY.index
    }
  },
  7922: (YY, QY, bY) => {
    var lY = bY(7732)["__core-js_shared__"];
    YY.exports = lY
  },
  8556: (YY, QY, bY) => {
    var lY = bY(8148);
    YY.exports = function(YY, QY) {
      return function(bY, HY) {
        if (null == bY) return bY;
        if (!lY(bY)) return YY(bY, HY);
        for (var vY = bY.length, qY = QY ? vY : -1, BY = Object(bY);
          (QY ? qY-- : ++qY < vY) && !1 !== HY(BY[qY], qY, BY););
        return bY
      }
    }
  },
  8548: YY => {
    YY.exports = function(YY) {
      return function(QY, bY, lY) {
        for (var HY = -1, vY = Object(QY), qY = lY(QY), BY = qY.length; BY--;) {
          var VY = qY[YY ? BY : ++HY];
          if (!1 === bY(vY[VY], VY, vY)) break
        }
        return QY
      }
    }
  },
  8764: (YY, QY, bY) => {
    var lY = bY(8767),
      HY = bY(8778),
      vY = bY(8786),
      qY = bY(8039);
    YY.exports = function(YY) {
      return function(QY) {
        QY = qY(QY);
        var bY = HY(QY) ? vY(QY) : void 0,
          BY = bY ? bY[0] : QY.charAt(0),
          VY = bY ? lY(bY, 1).join("") : QY.slice(1);
        return BY[YY]() + VY
      }
    }
  },
  9100: (YY, QY, bY) => {
    var lY = bY(8221),
      HY = bY(8148),
      vY = bY(8376);
    YY.exports = function(YY) {
      return function(QY, bY, qY) {
        var BY = Object(QY);
        if (!HY(QY)) {
          var VY = lY(bY, 3);
          QY = vY(QY), bY = function(YY) {
            return VY(BY[YY], YY, BY)
          }
        }
        var yY = YY(QY, bY, qY);
        return yY > -1 ? BY[VY ? QY[yY] : yY] : void 0
      }
    }
  },
  8127: (YY, QY, bY) => {
    var lY = bY(8132),
      HY = bY(8140),
      vY = bY(8174);
    YY.exports = function(YY) {
      return function(QY, bY, qY) {
        return qY && "number" != typeof qY && HY(QY, bY, qY) && (bY = qY = void 0), QY = vY(QY), void 0 === bY ? (bY = QY, QY = 0) : bY = vY(bY), qY = void 0 === qY ? QY < bY ? 1 : -1 : vY(qY), lY(QY, bY, qY, YY)
      }
    }
  },
  8731: (YY, QY, bY) => {
    var lY = bY(8455),
      HY = bY(8735),
      vY = bY(8332),
      qY = lY && 1 / vY(new lY([, -0]))[1] == 1 / 0 ? function(YY) {
        return new lY(YY)
      } : HY;
    YY.exports = qY
  },
  8624: (YY, QY, bY) => {
    var lY = bY(7902),
      HY = function() {
        try {
          var YY = lY(Object, "defineProperty");
          return YY({}, "", {}), YY
        } catch (QY) {}
      }();
    YY.exports = HY
  },
  8286: (YY, QY, bY) => {
    var lY = bY(8294),
      HY = bY(8307),
      vY = bY(8314);
    YY.exports = function(YY, QY, bY, qY, BY, VY) {
      var yY = 1 & bY,
        pY = YY.length,
        ZY = QY.length;
      if (pY != ZY && !(yY && ZY > pY)) return !1;
      var fY = VY.get(YY),
        CY = VY.get(QY);
      if (fY && CY) return fY == QY && CY == YY;
      var oY = -1,
        FY = !0,
        xY = 2 & bY ? new lY : void 0;
      for (VY.set(YY, QY), VY.set(QY, YY); ++oY < pY;) {
        var KY = YY[oY],
          eY = QY[oY];
        if (qY) var DY = yY ? qY(eY, KY, oY, QY, YY, VY) : qY(KY, eY, oY, YY, QY, VY);
        if (void 0 !== DY) {
          if (DY) continue;
          FY = !1;
          break
        }
        if (xY) {
          if (!HY(QY, (function(YY, QY) {
              if (!vY(xY, QY) && (KY === YY || BY(KY, YY, bY, qY, VY))) return xY.push(QY)
            }))) {
            FY = !1;
            break
          }
        } else if (KY !== eY && !BY(KY, eY, bY, qY, VY)) {
          FY = !1;
          break
        }
      }
      return VY.delete(YY), VY.delete(QY), FY
    }
  },
  8317: (YY, QY, bY) => {
    var lY = bY(7771),
      HY = bY(8324),
      vY = bY(7994),
      qY = bY(8286),
      BY = bY(8330),
      VY = bY(8332),
      yY = lY ? lY.prototype : void 0,
      pY = yY ? yY.valueOf : void 0;
    YY.exports = function(YY, QY, bY, lY, yY, ZY, fY) {
      switch (bY) {
        case "[object DataView]":
          if (YY.byteLength != QY.byteLength || YY.byteOffset != QY.byteOffset) return !1;
          YY = YY.buffer, QY = QY.buffer;
        case "[object ArrayBuffer]":
          return !(YY.byteLength != QY.byteLength || !ZY(new HY(YY), new HY(QY)));
        case "[object Boolean]":
        case "[object Date]":
        case "[object Number]":
          return vY(+YY, +QY);
        case "[object Error]":
          return YY.name == QY.name && YY.message == QY.message;
        case "[object RegExp]":
        case "[object String]":
          return YY == QY + "";
        case "[object Map]":
          var CY = BY;
        case "[object Set]":
          var oY = 1 & lY;
          if (CY || (CY = VY), YY.size != QY.size && !oY) return !1;
          var FY = fY.get(YY);
          if (FY) return FY == QY;
          lY |= 2, fY.set(YY, QY);
          var xY = qY(CY(YY), CY(QY), lY, yY, ZY, fY);
          return fY.delete(YY), xY;
        case "[object Symbol]":
          if (pY) return pY.call(YY) == pY.call(QY)
      }
      return !1
    }
  },
  8337: (YY, QY, bY) => {
    var lY = bY(8346),
      HY = Object.prototype.hasOwnProperty;
    YY.exports = function(YY, QY, bY, vY, qY, BY) {
      var VY = 1 & bY,
        yY = lY(YY),
        pY = yY.length;
      if (pY != lY(QY).length && !VY) return !1;
      for (var ZY = pY; ZY--;) {
        var fY = yY[ZY];
        if (!(VY ? fY in QY : HY.call(QY, fY))) return !1
      }
      var CY = BY.get(YY),
        oY = BY.get(QY);
      if (CY && oY) return CY == QY && oY == YY;
      var FY = !0;
      BY.set(YY, QY), BY.set(QY, YY);
      for (var xY = VY; ++ZY < pY;) {
        var KY = YY[fY = yY[ZY]],
          eY = QY[fY];
        if (vY) var DY = VY ? vY(eY, KY, fY, QY, YY, BY) : vY(KY, eY, fY, YY, QY, BY);
        if (!(void 0 === DY ? KY === eY || qY(KY, eY, bY, vY, BY) : DY)) {
          FY = !1;
          break
        }
        xY || (xY = "constructor" == fY)
      }
      if (FY && !xY) {
        var GY = YY.constructor,
          AY = QY.constructor;
        GY == AY || !("constructor" in YY) || !("constructor" in QY) || "function" == typeof GY && GY instanceof GY && "function" == typeof AY && AY instanceof AY || (FY = !1)
      }
      return BY.delete(YY), BY.delete(QY), FY
    }
  },
  7739: (YY, QY, bY) => {
    var lY = "object" == typeof bY.g && bY.g && bY.g.Object === Object && bY.g;
    YY.exports = lY
  },
  8346: (YY, QY, bY) => {
    var lY = bY(8351),
      HY = bY(8359),
      vY = bY(8376);
    YY.exports = function(YY) {
      return lY(YY, vY, HY)
    }
  },
  8018: (YY, QY, bY) => {
    var lY = bY(8023);
    YY.exports = function(YY, QY) {
      var bY = YY.__data__;
      return lY(QY) ? bY["string" == typeof QY ? "string" : "hash"] : bY.map
    }
  },
  8466: (YY, QY, bY) => {
    var lY = bY(8469),
      HY = bY(8376);
    YY.exports = function(YY) {
      for (var QY = HY(YY), bY = QY.length; bY--;) {
        var vY = QY[bY],
          qY = YY[vY];
        QY[bY] = [vY, qY, lY(qY)]
      }
      return QY
    }
  },
  7902: (YY, QY, bY) => {
    var lY = bY(7908),
      HY = bY(7934);
    YY.exports = function(YY, QY) {
      var bY = HY(YY, QY);
      return lY(bY) ? bY : void 0
    }
  },
  9054: (YY, QY, bY) => {
    var lY = bY(8441)(Object.getPrototypeOf, Object);
    YY.exports = lY
  },
  7780: (YY, QY, bY) => {
    var lY = bY(7771),
      HY = Object.prototype,
      vY = HY.hasOwnProperty,
      qY = HY.toString,
      BY = lY ? lY.toStringTag : void 0;
    YY.exports = function(YY) {
      var QY = vY.call(YY, BY),
        bY = YY[BY];
      try {
        YY[BY] = void 0;
        var lY = !0
      } catch (VY) {}
      var HY = qY.call(YY);
      return lY && (QY ? YY[BY] = bY : delete YY[BY]), HY
    }
  },
  8359: (YY, QY, bY) => {
    var lY = bY(8362),
      HY = bY(8371),
      vY = Object.prototype.propertyIsEnumerable,
      qY = Object.getOwnPropertySymbols,
      BY = qY ? function(YY) {
        return null == YY ? [] : (YY = Object(YY), lY(qY(YY), (function(QY) {
          return vY.call(YY, QY)
        })))
      } : HY;
    YY.exports = BY
  },
  8445: (YY, QY, bY) => {
    var lY = bY(8448),
      HY = bY(8011),
      vY = bY(8450),
      qY = bY(8455),
      BY = bY(8462),
      VY = bY(7767),
      yY = bY(7931),
      pY = "[object Map]",
      ZY = "[object Promise]",
      fY = "[object Set]",
      CY = "[object WeakMap]",
      oY = "[object DataView]",
      FY = yY(lY),
      xY = yY(HY),
      KY = yY(vY),
      eY = yY(qY),
      DY = yY(BY),
      GY = VY;
    (lY && GY(new lY(new ArrayBuffer(1))) != oY || HY && GY(new HY) != pY || vY && GY(vY.resolve()) != ZY || qY && GY(new qY) != fY || BY && GY(new BY) != CY) && (GY = function(YY) {
      var QY = VY(YY),
        bY = "[object Object]" == QY ? YY.constructor : void 0,
        lY = bY ? yY(bY) : "";
      if (lY) switch (lY) {
        case FY:
          return oY;
        case xY:
          return pY;
        case KY:
          return ZY;
        case eY:
          return fY;
        case DY:
          return CY
      }
      return QY
    }), YY.exports = GY
  },
  7934: YY => {
    YY.exports = function(YY, QY) {
      return null == YY ? void 0 : YY[QY]
    }
  },
  8499: (YY, QY, bY) => {
    var lY = bY(7843),
      HY = bY(8198),
      vY = bY(7810),
      qY = bY(8165),
      BY = bY(8156),
      VY = bY(8059);
    YY.exports = function(YY, QY, bY) {
      for (var yY = -1, pY = (QY = lY(QY, YY)).length, ZY = !1; ++yY < pY;) {
        var fY = VY(QY[yY]);
        if (!(ZY = null != YY && bY(YY, fY))) break;
        YY = YY[fY]
      }
      return ZY || ++yY != pY ? ZY : !!(pY = null == YY ? 0 : YY.length) && BY(pY) && qY(fY, pY) && (vY(YY) || HY(YY))
    }
  },
  8778: YY => {
    var QY = RegExp("[\\u200d\\ud800-\\udfff\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff\\ufe0e\\ufe0f]");
    YY.exports = function(YY) {
      return QY.test(YY)
    }
  },
  7892: (YY, QY, bY) => {
    var lY = bY(7899);
    YY.exports = function() {
      this.__data__ = lY ? lY(null) : {}, this.size = 0
    }
  },
  7939: YY => {
    YY.exports = function(YY) {
      var QY = this.has(YY) && delete this.__data__[YY];
      return this.size -= QY ? 1 : 0, QY
    }
  },
  7944: (YY, QY, bY) => {
    var lY = bY(7899),
      HY = Object.prototype.hasOwnProperty;
    YY.exports = function(YY) {
      var QY = this.__data__;
      if (lY) {
        var bY = QY[YY];
        return "__lodash_hash_undefined__" === bY ? void 0 : bY
      }
      return HY.call(QY, YY) ? QY[YY] : void 0
    }
  },
  7947: (YY, QY, bY) => {
    var lY = bY(7899),
      HY = Object.prototype.hasOwnProperty;
    YY.exports = function(YY) {
      var QY = this.__data__;
      return lY ? void 0 !== QY[YY] : HY.call(QY, YY)
    }
  },
  7955: (YY, QY, bY) => {
    var lY = bY(7899);
    YY.exports = function(YY, QY) {
      var bY = this.__data__;
      return this.size += this.has(YY) ? 0 : 1, bY[YY] = lY && void 0 === QY ? "__lodash_hash_undefined__" : QY, this
    }
  },
  8192: (YY, QY, bY) => {
    var lY = bY(7771),
      HY = bY(8198),
      vY = bY(7810),
      qY = lY ? lY.isConcatSpreadable : void 0;
    YY.exports = function(YY) {
      return vY(YY) || HY(YY) || !!(qY && YY && YY[qY])
    }
  },
  8165: YY => {
    var QY = /^(?:0|[1-9]\d*)$/;
    YY.exports = function(YY, bY) {
      var lY = typeof YY;
      return !!(bY = null == bY ? 9007199254740991 : bY) && ("number" == lY || "symbol" != lY && QY.test(YY)) && YY > -1 && YY % 1 == 0 && YY < bY
    }
  },
  8140: (YY, QY, bY) => {
    var lY = bY(7994),
      HY = bY(8148),
      vY = bY(8165),
      qY = bY(7726);
    YY.exports = function(YY, QY, bY) {
      if (!qY(bY)) return !1;
      var BY = typeof QY;
      return !!("number" == BY ? HY(bY) && vY(QY, bY.length) : "string" == BY && QY in bY) && lY(bY[QY], YY)
    }
  },
  7848: (YY, QY, bY) => {
    var lY = bY(7810),
      HY = bY(7761),
      vY = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
      qY = /^\w*$/;
    YY.exports = function(YY, QY) {
      if (lY(YY)) return !1;
      var bY = typeof YY;
      return !("number" != bY && "symbol" != bY && "boolean" != bY && null != YY && !HY(YY)) || (qY.test(YY) || !vY.test(YY) || null != QY && YY in Object(QY))
    }
  },
  8023: YY => {
    YY.exports = function(YY) {
      var QY = typeof YY;
      return "string" == QY || "number" == QY || "symbol" == QY || "boolean" == QY ? "__proto__" !== YY : null === YY
    }
  },
  7920: (YY, QY, bY) => {
    var lY = bY(7922),
      HY = function() {
        var YY = /[^.]+$/.exec(lY && lY.keys && lY.keys.IE_PROTO || "");
        return YY ? "Symbol(src)_1." + YY : ""
      }();
    YY.exports = function(YY) {
      return !!HY && HY in YY
    }
  },
  8432: YY => {
    var QY = Object.prototype;
    YY.exports = function(YY) {
      var bY = YY && YY.constructor;
      return YY === ("function" == typeof bY && bY.prototype || QY)
    }
  },
  8469: (YY, QY, bY) => {
    var lY = bY(7726);
    YY.exports = function(YY) {
      return YY === YY && !lY(YY)
    }
  },
  7970: YY => {
    YY.exports = function() {
      this.__data__ = [], this.size = 0
    }
  },
  7977: (YY, QY, bY) => {
    var lY = bY(7985),
      HY = Array.prototype.splice;
    YY.exports = function(YY) {
      var QY = this.__data__,
        bY = lY(QY, YY);
      return !(bY < 0) && (bY == QY.length - 1 ? QY.pop() : HY.call(QY, bY, 1), --this.size, !0)
    }
  },
  7997: (YY, QY, bY) => {
    var lY = bY(7985);
    YY.exports = function(YY) {
      var QY = this.__data__,
        bY = lY(QY, YY);
      return bY < 0 ? void 0 : QY[bY][1]
    }
  },
  8003: (YY, QY, bY) => {
    var lY = bY(7985);
    YY.exports = function(YY) {
      return lY(this.__data__, YY) > -1
    }
  },
  8006: (YY, QY, bY) => {
    var lY = bY(7985);
    YY.exports = function(YY, QY) {
      var bY = this.__data__,
        HY = lY(bY, YY);
      return HY < 0 ? (++this.size, bY.push([YY, QY])) : bY[HY][1] = QY, this
    }
  },
  7881: (YY, QY, bY) => {
    var lY = bY(7890),
      HY = bY(7962),
      vY = bY(8011);
    YY.exports = function() {
      this.size = 0, this.__data__ = {
        hash: new lY,
        map: new(vY || HY),
        string: new lY
      }
    }
  },
  8013: (YY, QY, bY) => {
    var lY = bY(8018);
    YY.exports = function(YY) {
      var QY = lY(this, YY).delete(YY);
      return this.size -= QY ? 1 : 0, QY
    }
  },
  8030: (YY, QY, bY) => {
    var lY = bY(8018);
    YY.exports = function(YY) {
      return lY(this, YY).get(YY)
    }
  },
  8033: (YY, QY, bY) => {
    var lY = bY(8018);
    YY.exports = function(YY) {
      return lY(this, YY).has(YY)
    }
  },
  8036: (YY, QY, bY) => {
    var lY = bY(8018);
    YY.exports = function(YY, QY) {
      var bY = lY(this, YY),
        HY = bY.size;
      return bY.set(YY, QY), this.size += bY.size == HY ? 0 : 1, this
    }
  },
  8330: YY => {
    YY.exports = function(YY) {
      var QY = -1,
        bY = Array(YY.size);
      return YY.forEach((function(YY, lY) {
        bY[++QY] = [lY, YY]
      })), bY
    }
  },
  8478: YY => {
    YY.exports = function(YY, QY) {
      return function(bY) {
        return null != bY && (bY[YY] === QY && (void 0 !== QY || YY in Object(bY)))
      }
    }
  },
  7858: (YY, QY, bY) => {
    var lY = bY(7865);
    YY.exports = function(YY) {
      var QY = lY(YY, (function(YY) {
          return 500 === bY.size && bY.clear(), YY
        })),
        bY = QY.cache;
      return QY
    }
  },
  7899: (YY, QY, bY) => {
    var lY = bY(7902)(Object, "create");
    YY.exports = lY
  },
  8438: (YY, QY, bY) => {
    var lY = bY(8441)(Object.keys, Object);
    YY.exports = lY
  },
  8419: (YY, QY, bY) => {
    YY = bY.nmd(YY);
    var lY = bY(7739),
      HY = QY && !QY.nodeType && QY,
      vY = HY && YY && !YY.nodeType && YY,
      qY = vY && vY.exports === HY && lY.process,
      BY = function() {
        try {
          var YY = vY && vY.require && vY.require("util").types;
          return YY || qY && qY.binding && qY.binding("util")
        } catch (QY) {}
      }();
    YY.exports = BY
  },
  7788: YY => {
    var QY = Object.prototype.toString;
    YY.exports = function(YY) {
      return QY.call(YY)
    }
  },
  8441: YY => {
    YY.exports = function(YY, QY) {
      return function(bY) {
        return YY(QY(bY))
      }
    }
  },
  8590: (YY, QY, bY) => {
    var lY = bY(8595),
      HY = Math.max;
    YY.exports = function(YY, QY, bY) {
      return QY = HY(void 0 === QY ? YY.length - 1 : QY, 0),
        function() {
          for (var vY = arguments, qY = -1, BY = HY(vY.length - QY, 0), VY = Array(BY); ++qY < BY;) VY[qY] = vY[QY + qY];
          qY = -1;
          for (var yY = Array(QY + 1); ++qY < QY;) yY[qY] = vY[qY];
          return yY[QY] = bY(VY), lY(YY, this, yY)
        }
    }
  },
  7732: (YY, QY, bY) => {
    var lY = bY(7739),
      HY = "object" == typeof self && self && self.Object === Object && self,
      vY = lY || HY || Function("return this")();
    YY.exports = vY
  },
  8302: YY => {
    YY.exports = function(YY) {
      return this.__data__.set(YY, "__lodash_hash_undefined__"), this
    }
  },
  8304: YY => {
    YY.exports = function(YY) {
      return this.__data__.has(YY)
    }
  },
  8332: YY => {
    YY.exports = function(YY) {
      var QY = -1,
        bY = Array(YY.size);
      return YY.forEach((function(YY) {
        bY[++QY] = YY
      })), bY
    }
  },
  8602: (YY, QY, bY) => {
    var lY = bY(8608),
      HY = bY(8632)(lY);
    YY.exports = HY
  },
  8632: YY => {
    var QY = Date.now;
    YY.exports = function(YY) {
      var bY = 0,
        lY = 0;
      return function() {
        var HY = QY(),
          vY = 16 - (HY - lY);
        if (lY = HY, vY > 0) {
          if (++bY >= 800) return arguments[0]
        } else bY = 0;
        return YY.apply(void 0, arguments)
      }
    }
  },
  8243: (YY, QY, bY) => {
    var lY = bY(7962);
    YY.exports = function() {
      this.__data__ = new lY, this.size = 0
    }
  },
  8246: YY => {
    YY.exports = function(YY) {
      var QY = this.__data__,
        bY = QY.delete(YY);
      return this.size = QY.size, bY
    }
  },
  8251: YY => {
    YY.exports = function(YY) {
      return this.__data__.get(YY)
    }
  },
  8260: YY => {
    YY.exports = function(YY) {
      return this.__data__.has(YY)
    }
  },
  8269: (YY, QY, bY) => {
    var lY = bY(7962),
      HY = bY(8011),
      vY = bY(7874);
    YY.exports = function(YY, QY) {
      var bY = this.__data__;
      if (bY instanceof lY) {
        var qY = bY.__data__;
        if (!HY || qY.length < 199) return qY.push([YY, QY]), this.size = ++bY.size, this;
        bY = this.__data__ = new vY(qY)
      }
      return bY.set(YY, QY), this.size = bY.size, this
    }
  },
  8716: YY => {
    YY.exports = function(YY, QY, bY) {
      for (var lY = bY - 1, HY = YY.length; ++lY < HY;)
        if (YY[lY] === QY) return lY;
      return -1
    }
  },
  8786: (YY, QY, bY) => {
    var lY = bY(8795),
      HY = bY(8778),
      vY = bY(8804);
    YY.exports = function(YY) {
      return HY(YY) ? vY(YY) : lY(YY)
    }
  },
  7854: (YY, QY, bY) => {
    var lY = bY(7858),
      HY = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
      vY = /\\(\\)?/g,
      qY = lY((function(YY) {
        var QY = [];
        return 46 === YY.charCodeAt(0) && QY.push(""), YY.replace(HY, (function(YY, bY, lY, HY) {
          QY.push(lY ? HY.replace(vY, "$1") : bY || YY)
        })), QY
      }));
    YY.exports = qY
  },
  8059: (YY, QY, bY) => {
    var lY = bY(7761);
    YY.exports = function(YY) {
      if ("string" == typeof YY || lY(YY)) return YY;
      var QY = YY + "";
      return "0" == QY && 1 / YY == -1 / 0 ? "-0" : QY
    }
  },
  7931: YY => {
    var QY = Function.prototype.toString;
    YY.exports = function(YY) {
      if (null != YY) {
        try {
          return QY.call(YY)
        } catch (bY) {}
        try {
          return YY + ""
        } catch (bY) {}
      }
      return ""
    }
  },
  7756: YY => {
    var QY = /\s/;
    YY.exports = function(YY) {
      for (var bY = YY.length; bY-- && QY.test(YY.charAt(bY)););
      return bY
    }
  },
  8804: YY => {
    var QY = "\\ud800-\\udfff",
      bY = "[" + QY + "]",
      lY = "[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]",
      HY = "\\ud83c[\\udffb-\\udfff]",
      vY = "[^" + QY + "]",
      qY = "(?:\\ud83c[\\udde6-\\uddff]){2}",
      BY = "[\\ud800-\\udbff][\\udc00-\\udfff]",
      VY = "(?:" + lY + "|" + HY + ")" + "?",
      yY = "[\\ufe0e\\ufe0f]?",
      pY = yY + VY + ("(?:\\u200d(?:" + [vY, qY, BY].join("|") + ")" + yY + VY + ")*"),
      ZY = "(?:" + [vY + lY + "?", lY, qY, BY, bY].join("|") + ")",
      fY = RegExp(HY + "(?=" + HY + ")|" + ZY + pY, "g");
    YY.exports = function(YY) {
      return YY.match(fY) || []
    }
  },
  8615: YY => {
    YY.exports = function(YY) {
      return function() {
        return YY
      }
    }
  },
  7718: (YY, QY, bY) => {
    var lY = bY(7726),
      HY = bY(7729),
      vY = bY(7745),
      qY = Math.max,
      BY = Math.min;
    YY.exports = function(YY, QY, bY) {
      var VY, yY, pY, ZY, fY, CY, oY = 0,
        FY = !1,
        xY = !1,
        KY = !0;
      if ("function" != typeof YY) throw new TypeError("Expected a function");

      function eY(QY) {
        var bY = VY,
          lY = yY;
        return VY = yY = void 0, oY = QY, ZY = YY.apply(lY, bY)
      }

      function DY(YY) {
        var bY = YY - CY;
        return void 0 === CY || bY >= QY || bY < 0 || xY && YY - oY >= pY
      }

      function GY() {
        var YY = HY();
        if (DY(YY)) return AY(YY);
        fY = setTimeout(GY, function(YY) {
          var bY = QY - (YY - CY);
          return xY ? BY(bY, pY - (YY - oY)) : bY
        }(YY))
      }

      function AY(YY) {
        return fY = void 0, KY && VY ? eY(YY) : (VY = yY = void 0, ZY)
      }

      function LY() {
        var YY = HY(),
          bY = DY(YY);
        if (VY = arguments, yY = this, CY = YY, bY) {
          if (void 0 === fY) return function(YY) {
            return oY = YY, fY = setTimeout(GY, QY), FY ? eY(YY) : ZY
          }(CY);
          if (xY) return clearTimeout(fY), fY = setTimeout(GY, QY), eY(CY)
        }
        return void 0 === fY && (fY = setTimeout(GY, QY)), ZY
      }
      return QY = vY(QY) || 0, lY(bY) && (FY = !!bY.leading, pY = (xY = "maxWait" in bY) ? qY(vY(bY.maxWait) || 0, QY) : pY, KY = "trailing" in bY ? !!bY.trailing : KY), LY.cancel = function() {
        void 0 !== fY && clearTimeout(fY), oY = 0, VY = CY = yY = fY = void 0
      }, LY.flush = function() {
        return void 0 === fY ? ZY : AY(HY())
      }, LY
    }
  },
  7994: YY => {
    YY.exports = function(YY, QY) {
      return YY === QY || YY !== YY && QY !== QY
    }
  },
  8982: (YY, QY, bY) => {
    var lY = bY(8991),
      HY = bY(8999),
      vY = bY(8221),
      qY = bY(7810),
      BY = bY(8140);
    YY.exports = function(YY, QY, bY) {
      var VY = qY(YY) ? lY : HY;
      return bY && BY(YY, QY, bY) && (QY = void 0), VY(YY, vY(QY, 3))
    }
  },
  9092: (YY, QY, bY) => {
    var lY = bY(9100)(bY(9109));
    YY.exports = lY
  },
  9109: (YY, QY, bY) => {
    var lY = bY(8707),
      HY = bY(8221),
      vY = bY(9118),
      qY = Math.max;
    YY.exports = function(YY, QY, bY) {
      var BY = null == YY ? 0 : YY.length;
      if (!BY) return -1;
      var VY = null == bY ? 0 : vY(bY);
      return VY < 0 && (VY = qY(BY + VY, 0)), lY(YY, HY(QY, 3), VY)
    }
  },
  8904: (YY, QY, bY) => {
    var lY = bY(8180),
      HY = bY(8910);
    YY.exports = function(YY, QY) {
      return lY(HY(YY, QY), 1)
    }
  },
  7829: (YY, QY, bY) => {
    var lY = bY(7837);
    YY.exports = function(YY, QY, bY) {
      var HY = null == YY ? void 0 : lY(YY, QY);
      return void 0 === HY ? bY : HY
    }
  },
  8491: (YY, QY, bY) => {
    var lY = bY(8493),
      HY = bY(8499);
    YY.exports = function(YY, QY) {
      return null != YY && HY(YY, QY, lY)
    }
  },
  8507: YY => {
    YY.exports = function(YY) {
      return YY
    }
  },
  8198: (YY, QY, bY) => {
    var lY = bY(8206),
      HY = bY(7797),
      vY = Object.prototype,
      qY = vY.hasOwnProperty,
      BY = vY.propertyIsEnumerable,
      VY = lY(function() {
        return arguments
      }()) ? lY : function(YY) {
        return HY(YY) && qY.call(YY, "callee") && !BY.call(YY, "callee")
      };
    YY.exports = VY
  },
  7810: YY => {
    var QY = Array.isArray;
    YY.exports = QY
  },
  8148: (YY, QY, bY) => {
    var lY = bY(7912),
      HY = bY(8156);
    YY.exports = function(YY) {
      return null != YY && HY(YY.length) && !lY(YY)
    }
  },
  9057: (YY, QY, bY) => {
    var lY = bY(7767),
      HY = bY(7797);
    YY.exports = function(YY) {
      return !0 === YY || !1 === YY || HY(YY) && "[object Boolean]" == lY(YY)
    }
  },
  8397: (YY, QY, bY) => {
    YY = bY.nmd(YY);
    var lY = bY(7732),
      HY = bY(8401),
      vY = QY && !QY.nodeType && QY,
      qY = vY && YY && !YY.nodeType && YY,
      BY = qY && qY.exports === vY ? lY.Sp : void 0,
      VY = (BY ? BY.isBuffer : void 0) || HY;
    YY.exports = VY
  },
  8912: (YY, QY, bY) => {
    var lY = bY(8273);
    YY.exports = function(YY, QY) {
      return lY(YY, QY)
    }
  },
  7912: (YY, QY, bY) => {
    var lY = bY(7767),
      HY = bY(7726);
    YY.exports = function(YY) {
      if (!HY(YY)) return !1;
      var QY = lY(YY);
      return "[object Function]" == QY || "[object GeneratorFunction]" == QY || "[object AsyncFunction]" == QY || "[object Proxy]" == QY
    }
  },
  8156: YY => {
    YY.exports = function(YY) {
      return "number" == typeof YY && YY > -1 && YY % 1 == 0 && YY <= 9007199254740991
    }
  },
  7815: (YY, QY, bY) => {
    var lY = bY(7820);
    YY.exports = function(YY) {
      return lY(YY) && YY != +YY
    }
  },
  8065: YY => {
    YY.exports = function(YY) {
      return null == YY
    }
  },
  7820: (YY, QY, bY) => {
    var lY = bY(7767),
      HY = bY(7797);
    YY.exports = function(YY) {
      return "number" == typeof YY || HY(YY) && "[object Number]" == lY(YY)
    }
  },
  7726: YY => {
    YY.exports = function(YY) {
      var QY = typeof YY;
      return null != YY && ("object" == QY || "function" == QY)
    }
  },
  7797: YY => {
    YY.exports = function(YY) {
      return null != YY && "object" == typeof YY
    }
  },
  9048: (YY, QY, bY) => {
    var lY = bY(7767),
      HY = bY(9054),
      vY = bY(7797),
      qY = Function.prototype,
      BY = Object.prototype,
      VY = qY.toString,
      yY = BY.hasOwnProperty,
      pY = VY.call(Object);
    YY.exports = function(YY) {
      if (!vY(YY) || "[object Object]" != lY(YY)) return !1;
      var QY = HY(YY);
      if (null === QY) return !0;
      var bY = yY.call(QY, "constructor") && QY.constructor;
      return "function" == typeof bY && bY instanceof bY && VY.call(bY) == pY
    }
  },
  7805: (YY, QY, bY) => {
    var lY = bY(7767),
      HY = bY(7810),
      vY = bY(7797);
    YY.exports = function(YY) {
      return "string" == typeof YY || !HY(YY) && vY(YY) && "[object String]" == lY(YY)
    }
  },
  7761: (YY, QY, bY) => {
    var lY = bY(7767),
      HY = bY(7797);
    YY.exports = function(YY) {
      return "symbol" == typeof YY || HY(YY) && "[object Symbol]" == lY(YY)
    }
  },
  8406: (YY, QY, bY) => {
    var lY = bY(8411),
      HY = bY(8413),
      vY = bY(8419),
      qY = vY && vY.isTypedArray,
      BY = qY ? HY(qY) : lY;
    YY.exports = BY
  },
  8376: (YY, QY, bY) => {
    var lY = bY(8384),
      HY = bY(8424),
      vY = bY(8148);
    YY.exports = function(YY) {
      return vY(YY) ? lY(YY) : HY(YY)
    }
  },
  9031: YY => {
    YY.exports = function(YY) {
      var QY = null == YY ? 0 : YY.length;
      return QY ? YY[QY - 1] : void 0
    }
  },
  8910: (YY, QY, bY) => {
    var lY = bY(8053),
      HY = bY(8221),
      vY = bY(8519),
      qY = bY(7810);
    YY.exports = function(YY, QY) {
      return (qY(YY) ? lY : vY)(YY, HY(QY, 3))
    }
  },
  8967: (YY, QY, bY) => {
    var lY = bY(8974),
      HY = bY(8530),
      vY = bY(8221);
    YY.exports = function(YY, QY) {
      var bY = {};
      return QY = vY(QY, 3), HY(YY, (function(YY, HY, vY) {
        lY(bY, HY, QY(YY, HY, vY))
      })), bY
    }
  },
  8873: (YY, QY, bY) => {
    var lY = bY(8882),
      HY = bY(8891),
      vY = bY(8507);
    YY.exports = function(YY) {
      return YY && YY.length ? lY(YY, vY, HY) : void 0
    }
  },
  7865: (YY, QY, bY) => {
    var lY = bY(7874);

    function HY(YY, QY) {
      if ("function" != typeof YY || null != QY && "function" != typeof QY) throw new TypeError("Expected a function");
      var bY = function() {
        var lY = arguments,
          HY = QY ? QY.apply(this, lY) : lY[0],
          vY = bY.cache;
        if (vY.has(HY)) return vY.get(HY);
        var qY = YY.apply(this, lY);
        return bY.cache = vY.set(HY, qY) || vY, qY
      };
      return bY.cache = new(HY.Cache || lY), bY
    }
    HY.Cache = lY, YY.exports = HY
  },
  8897: (YY, QY, bY) => {
    var lY = bY(8882),
      HY = bY(8900),
      vY = bY(8507);
    YY.exports = function(YY) {
      return YY && YY.length ? lY(YY, vY, HY) : void 0
    }
  },
  8735: YY => {
    YY.exports = function() {}
  },
  7729: (YY, QY, bY) => {
    var lY = bY(7732);
    YY.exports = function() {
      return lY.Date.now()
    }
  },
  8509: (YY, QY, bY) => {
    var lY = bY(8511),
      HY = bY(8513),
      vY = bY(7848),
      qY = bY(8059);
    YY.exports = function(YY) {
      return vY(YY) ? lY(qY(YY)) : HY(YY)
    }
  },
  8122: (YY, QY, bY) => {
    var lY = bY(8127)();
    YY.exports = lY
  },
  9072: (YY, QY, bY) => {
    var lY = bY(8307),
      HY = bY(8221),
      vY = bY(9079),
      qY = bY(7810),
      BY = bY(8140);
    YY.exports = function(YY, QY, bY) {
      var VY = qY(YY) ? lY : vY;
      return bY && BY(YY, QY, bY) && (QY = void 0), VY(YY, HY(QY, 3))
    }
  },
  8177: (YY, QY, bY) => {
    var lY = bY(8180),
      HY = bY(8214),
      vY = bY(8587),
      qY = bY(8140),
      BY = vY((function(YY, QY) {
        if (null == YY) return [];
        var bY = QY.length;
        return bY > 1 && qY(YY, QY[0], QY[1]) ? QY = [] : bY > 2 && qY(QY[0], QY[1], QY[2]) && (QY = [QY[0]]), HY(YY, lY(QY, 1), [])
      }));
    YY.exports = BY
  },
  8371: YY => {
    YY.exports = function() {
      return []
    }
  },
  8401: YY => {
    YY.exports = function() {
      return !1
    }
  },
  7716: (YY, QY, bY) => {
    var lY = bY(7718),
      HY = bY(7726);
    YY.exports = function(YY, QY, bY) {
      var vY = !0,
        qY = !0;
      if ("function" != typeof YY) throw new TypeError("Expected a function");
      return HY(bY) && (vY = "leading" in bY ? !!bY.leading : vY, qY = "trailing" in bY ? !!bY.trailing : qY), lY(YY, QY, {
        leading: vY,
        maxWait: QY,
        trailing: qY
      })
    }
  },
  8174: (YY, QY, bY) => {
    var lY = bY(7745),
      HY = 1 / 0;
    YY.exports = function(YY) {
      return YY ? (YY = lY(YY)) === HY || YY === -1 / 0 ? 17976931348623157e292 * (YY < 0 ? -1 : 1) : YY === YY ? YY : 0 : 0 === YY ? YY : 0
    }
  },
  9118: (YY, QY, bY) => {
    var lY = bY(8174);
    YY.exports = function(YY) {
      var QY = lY(YY),
        bY = QY % 1;
      return QY === QY ? bY ? QY - bY : QY : 0
    }
  },
  7745: (YY, QY, bY) => {
    var lY = bY(7751),
      HY = bY(7726),
      vY = bY(7761),
      qY = /^[-+]0x[0-9a-f]+$/i,
      BY = /^0b[01]+$/i,
      VY = /^0o[0-7]+$/i,
      yY = parseInt;
    YY.exports = function(YY) {
      if ("number" == typeof YY) return YY;
      if (vY(YY)) return NaN;
      if (HY(YY)) {
        var QY = "function" == typeof YY.valueOf ? YY.valueOf() : YY;
        YY = HY(QY) ? QY + "" : QY
      }
      if ("string" != typeof YY) return 0 === YY ? YY : +YY;
      YY = lY(YY);
      var bY = BY.test(YY);
      return bY || VY.test(YY) ? yY(YY.slice(2), bY ? 2 : 8) : qY.test(YY) ? NaN : +YY
    }
  },
  8039: (YY, QY, bY) => {
    var lY = bY(8044);
    YY.exports = function(YY) {
      return null == YY ? "" : lY(YY)
    }
  },
  8677: (YY, QY, bY) => {
    var lY = bY(8221),
      HY = bY(8686);
    YY.exports = function(YY, QY) {
      return YY && YY.length ? HY(YY, lY(QY, 2)) : []
    }
  },
  8755: (YY, QY, bY) => {
    var lY = bY(8764)("toUpperCase");
    YY.exports = lY
  },
  7643: (YY, QY, bY) => {
    var lY = bY(7646);

    function HY() {}

    function vY() {}
    vY.resetWarningCache = HY, YY.exports = function() {
      function YY(YY, QY, bY, HY, vY, qY) {
        if (qY !== lY) {
          var BY = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw BY.name = "Invariant Violation", BY
        }
      }

      function QY() {
        return YY
      }
      YY.isRequired = YY;
      var bY = {
        array: YY,
        bigint: YY,
        bool: YY,
        func: YY,
        number: YY,
        object: YY,
        string: YY,
        symbol: YY,
        any: YY,
        arrayOf: QY,
        element: YY,
        elementType: YY,
        instanceOf: QY,
        node: YY,
        objectOf: QY,
        oneOf: QY,
        oneOfType: QY,
        shape: QY,
        exact: QY,
        checkPropTypes: vY,
        resetWarningCache: HY
      };
      return bY.PropTypes = bY, bY
    }
  },
  7636: (YY, QY, bY) => {
    YY.exports = bY(7643)()
  },
  7646: YY => {
    YY.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  8829: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => OQ
    });
    var lY = bY(64),
      HY = bY(7636),
      vY = bY.n(HY);
    const {
      getOwnPropertyNames: qY,
      getOwnPropertySymbols: BY
    } = Object, {
      hasOwnProperty: VY
    } = Object.prototype;

    function yY(YY, QY) {
      return function(bY, lY, HY) {
        return YY(bY, lY, HY) && QY(bY, lY, HY)
      }
    }

    function pY(YY) {
      return function(QY, bY, lY) {
        if (!QY || !bY || "object" !== typeof QY || "object" !== typeof bY) return YY(QY, bY, lY);
        const {
          cache: HY
        } = lY, vY = HY.get(QY), qY = HY.get(bY);
        if (vY && qY) return vY === bY && qY === QY;
        HY.set(QY, bY), HY.set(bY, QY);
        const BY = YY(QY, bY, lY);
        return HY.delete(QY), HY.delete(bY), BY
      }
    }

    function ZY(YY) {
      return qY(YY).concat(BY(YY))
    }
    const fY = Object.hasOwn || ((YY, QY) => VY.call(YY, QY));

    function CY(YY, QY) {
      return YY === QY || !YY && !QY && YY !== YY && QY !== QY
    }
    const {
      getOwnPropertyDescriptor: oY,
      keys: FY
    } = Object;

    function xY(YY, QY) {
      return YY.byteLength === QY.byteLength && wY(new Uint8Array(YY), new Uint8Array(QY))
    }

    function KY(YY, QY, bY) {
      let lY = YY.length;
      if (QY.length !== lY) return !1;
      for (; lY-- > 0;)
        if (!bY.equals(YY[lY], QY[lY], lY, lY, YY, QY, bY)) return !1;
      return !0
    }

    function eY(YY, QY) {
      return YY.byteLength === QY.byteLength && wY(new Uint8Array(YY.buffer, YY.byteOffset, YY.byteLength), new Uint8Array(QY.buffer, QY.byteOffset, QY.byteLength))
    }

    function DY(YY, QY) {
      return CY(YY.getTime(), QY.getTime())
    }

    function GY(YY, QY) {
      return YY.name === QY.name && YY.message === QY.message && YY.cause === QY.cause && YY.stack === QY.stack
    }

    function AY(YY, QY) {
      return YY === QY
    }

    function LY(YY, QY, bY) {
      const lY = YY.size;
      if (lY !== QY.size) return !1;
      if (!lY) return !0;
      const HY = new Array(lY),
        vY = YY.entries();
      let qY, BY, VY = 0;
      for (;
        (qY = vY.next()) && !qY.done;) {
        const lY = QY.entries();
        let vY = !1,
          yY = 0;
        for (;
          (BY = lY.next()) && !BY.done;) {
          if (HY[yY]) {
            yY++;
            continue
          }
          const lY = qY.value,
            pY = BY.value;
          if (bY.equals(lY[0], pY[0], VY, yY, YY, QY, bY) && bY.equals(lY[1], pY[1], lY[0], pY[0], YY, QY, bY)) {
            vY = HY[yY] = !0;
            break
          }
          yY++
        }
        if (!vY) return !1;
        VY++
      }
      return !0
    }
    const mY = CY;

    function PY(YY, QY, bY) {
      const lY = FY(YY);
      let HY = lY.length;
      if (FY(QY).length !== HY) return !1;
      for (; HY-- > 0;)
        if (!gY(YY, QY, bY, lY[HY])) return !1;
      return !0
    }

    function rY(YY, QY, bY) {
      const lY = ZY(YY);
      let HY, vY, qY, BY = lY.length;
      if (ZY(QY).length !== BY) return !1;
      for (; BY-- > 0;) {
        if (HY = lY[BY], !gY(YY, QY, bY, HY)) return !1;
        if (vY = oY(YY, HY), qY = oY(QY, HY), (vY || qY) && (!vY || !qY || vY.configurable !== qY.configurable || vY.enumerable !== qY.enumerable || vY.writable !== qY.writable)) return !1
      }
      return !0
    }

    function jY(YY, QY) {
      return CY(YY.valueOf(), QY.valueOf())
    }

    function cY(YY, QY) {
      return YY.source === QY.source && YY.flags === QY.flags
    }

    function hY(YY, QY, bY) {
      const lY = YY.size;
      if (lY !== QY.size) return !1;
      if (!lY) return !0;
      const HY = new Array(lY),
        vY = YY.values();
      let qY, BY;
      for (;
        (qY = vY.next()) && !qY.done;) {
        const lY = QY.values();
        let vY = !1,
          VY = 0;
        for (;
          (BY = lY.next()) && !BY.done;) {
          if (!HY[VY] && bY.equals(qY.value, BY.value, qY.value, BY.value, YY, QY, bY)) {
            vY = HY[VY] = !0;
            break
          }
          VY++
        }
        if (!vY) return !1
      }
      return !0
    }

    function wY(YY, QY) {
      let bY = YY.byteLength;
      if (QY.byteLength !== bY || YY.byteOffset !== QY.byteOffset) return !1;
      for (; bY-- > 0;)
        if (YY[bY] !== QY[bY]) return !1;
      return !0
    }

    function dY(YY, QY) {
      return YY.hostname === QY.hostname && YY.pathname === QY.pathname && YY.protocol === QY.protocol && YY.port === QY.port && YY.hash === QY.hash && YY.username === QY.username && YY.password === QY.password
    }

    function gY(YY, QY, bY, lY) {
      return !("_owner" !== lY && "__o" !== lY && "__v" !== lY || !YY.$$typeof && !QY.$$typeof) || fY(QY, lY) && bY.equals(YY[lY], QY[lY], lY, lY, YY, QY, bY)
    }
    const zY = {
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
      iY = Object.prototype.toString;

    function uY(YY) {
      let {
        areArrayBuffersEqual: QY,
        areArraysEqual: bY,
        areDataViewsEqual: lY,
        areDatesEqual: HY,
        areErrorsEqual: vY,
        areFunctionsEqual: qY,
        areMapsEqual: BY,
        areNumbersEqual: VY,
        areObjectsEqual: yY,
        arePrimitiveWrappersEqual: pY,
        areRegExpsEqual: ZY,
        areSetsEqual: fY,
        areTypedArraysEqual: CY,
        areUrlsEqual: oY,
        unknownTagComparators: FY
      } = YY;
      return function(YY, xY, KY) {
        if (YY === xY) return !0;
        if (null == YY || null == xY) return !1;
        const eY = typeof YY;
        if (eY !== typeof xY) return !1;
        if ("object" !== eY) return "number" === eY ? VY(YY, xY, KY) : "function" === eY && qY(YY, xY, KY);
        const DY = YY.constructor;
        if (DY !== xY.constructor) return !1;
        if (DY === Object) return yY(YY, xY, KY);
        if (Array.isArray(YY)) return bY(YY, xY, KY);
        if (DY === Date) return HY(YY, xY, KY);
        if (DY === RegExp) return ZY(YY, xY, KY);
        if (DY === Map) return BY(YY, xY, KY);
        if (DY === Set) return fY(YY, xY, KY);
        const GY = iY.call(YY);
        if ("[object Date]" === GY) return HY(YY, xY, KY);
        if ("[object RegExp]" === GY) return ZY(YY, xY, KY);
        if ("[object Map]" === GY) return BY(YY, xY, KY);
        if ("[object Set]" === GY) return fY(YY, xY, KY);
        if ("[object Object]" === GY) return "function" !== typeof YY.then && "function" !== typeof xY.then && yY(YY, xY, KY);
        if ("[object URL]" === GY) return oY(YY, xY, KY);
        if ("[object Error]" === GY) return vY(YY, xY, KY);
        if ("[object Arguments]" === GY) return yY(YY, xY, KY);
        if (zY[GY]) return CY(YY, xY, KY);
        if ("[object ArrayBuffer]" === GY) return QY(YY, xY, KY);
        if ("[object DataView]" === GY) return lY(YY, xY, KY);
        if ("[object Boolean]" === GY || "[object Number]" === GY || "[object String]" === GY) return pY(YY, xY, KY);
        if (FY) {
          let QY = FY[GY];
          if (!QY) {
            const bY = null != (AY = YY) ? AY[Symbol.toStringTag] : void 0;
            bY && (QY = FY[bY])
          }
          if (QY) return QY(YY, xY, KY)
        }
        var AY;
        return !1
      }
    }
    const OY = WY();
    WY({
      strict: !0
    }), WY({
      circular: !0
    }), WY({
      circular: !0,
      strict: !0
    }), WY({
      createInternalComparator: () => CY
    }), WY({
      strict: !0,
      createInternalComparator: () => CY
    }), WY({
      circular: !0,
      createInternalComparator: () => CY
    }), WY({
      circular: !0,
      createInternalComparator: () => CY,
      strict: !0
    });

    function WY() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        circular: QY = !1,
        createInternalComparator: bY,
        createState: lY,
        strict: HY = !1
      } = YY, vY = function(YY) {
        let {
          circular: QY,
          createCustomConfig: bY,
          strict: lY
        } = YY, HY = {
          areArrayBuffersEqual: xY,
          areArraysEqual: lY ? rY : KY,
          areDataViewsEqual: eY,
          areDatesEqual: DY,
          areErrorsEqual: GY,
          areFunctionsEqual: AY,
          areMapsEqual: lY ? yY(LY, rY) : LY,
          areNumbersEqual: mY,
          areObjectsEqual: lY ? rY : PY,
          arePrimitiveWrappersEqual: jY,
          areRegExpsEqual: cY,
          areSetsEqual: lY ? yY(hY, rY) : hY,
          areTypedArraysEqual: lY ? yY(wY, rY) : wY,
          areUrlsEqual: dY,
          unknownTagComparators: void 0
        };
        if (bY && (HY = Object.assign({}, HY, bY(HY))), QY) {
          const YY = pY(HY.areArraysEqual),
            QY = pY(HY.areMapsEqual),
            bY = pY(HY.areObjectsEqual),
            lY = pY(HY.areSetsEqual);
          HY = Object.assign({}, HY, {
            areArraysEqual: YY,
            areMapsEqual: QY,
            areObjectsEqual: bY,
            areSetsEqual: lY
          })
        }
        return HY
      }(YY), qY = uY(vY);
      var BY;
      return function(YY) {
        let {
          circular: QY,
          comparator: bY,
          createState: lY,
          equals: HY,
          strict: vY
        } = YY;
        if (lY) return function(YY, qY) {
          const {
            cache: BY = (QY ? new WeakMap : void 0),
            meta: VY
          } = lY();
          return bY(YY, qY, {
            cache: BY,
            equals: HY,
            meta: VY,
            strict: vY
          })
        };
        if (QY) return function(YY, QY) {
          return bY(YY, QY, {
            cache: new WeakMap,
            equals: HY,
            meta: void 0,
            strict: vY
          })
        };
        const qY = {
          cache: void 0,
          equals: HY,
          meta: void 0,
          strict: vY
        };
        return function(YY, QY) {
          return bY(YY, QY, qY)
        }
      }({
        circular: QY,
        comparator: qY,
        createState: lY,
        equals: bY ? bY(qY) : (BY = qY, function(YY, QY, bY, lY, HY, vY, qY) {
          return BY(YY, QY, qY)
        }),
        strict: HY
      })
    }

    function tY(YY) {
      var QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        bY = -1;
      requestAnimationFrame((function lY(HY) {
        bY < 0 && (bY = HY), HY - bY > QY ? (YY(HY), bY = -1) : function(YY) {
          "undefined" !== typeof requestAnimationFrame && requestAnimationFrame(YY)
        }(lY)
      }))
    }

    function EY(YY) {
      return EY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, EY(YY)
    }

    function UY(YY) {
      return function(YY) {
        if (Array.isArray(YY)) return YY
      }(YY) || function(YY) {
        if ("undefined" !== typeof Symbol && null != YY[Symbol.iterator] || null != YY["@@iterator"]) return Array.from(YY)
      }(YY) || function(YY, QY) {
        if (!YY) return;
        if ("string" === typeof YY) return NY(YY, QY);
        var bY = Object.prototype.toString.call(YY).slice(8, -1);
        "Object" === bY && YY.constructor && (bY = YY.constructor.name);
        if ("Map" === bY || "Set" === bY) return Array.from(YY);
        if ("Arguments" === bY || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(bY)) return NY(YY, QY)
      }(YY) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function NY(YY, QY) {
      (null == QY || QY > YY.length) && (QY = YY.length);
      for (var bY = 0, lY = new Array(QY); bY < QY; bY++) lY[bY] = YY[bY];
      return lY
    }

    function IY() {
      var YY = function() {
          return null
        },
        QY = !1,
        bY = function bY(lY) {
          if (!QY) {
            if (Array.isArray(lY)) {
              if (!lY.length) return;
              var HY = UY(lY),
                vY = HY[0],
                qY = HY.slice(1);
              return "number" === typeof vY ? void tY(bY.bind(null, qY), vY) : (bY(vY), void tY(bY.bind(null, qY)))
            }
            "object" === EY(lY) && YY(lY), "function" === typeof lY && lY()
          }
        };
      return {
        stop: function() {
          QY = !0
        },
        start: function(YY) {
          QY = !1, bY(YY)
        },
        subscribe: function(QY) {
          return YY = QY,
            function() {
              YY = function() {
                return null
              }
            }
        }
      }
    }

    function sY(YY) {
      return sY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, sY(YY)
    }

    function nY(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function MY(YY) {
      for (var QY = 1; QY < arguments.length; QY++) {
        var bY = null != arguments[QY] ? arguments[QY] : {};
        QY % 2 ? nY(Object(bY), !0).forEach((function(QY) {
          aY(YY, QY, bY[QY])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : nY(Object(bY)).forEach((function(QY) {
          Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
        }))
      }
      return YY
    }

    function aY(YY, QY, bY) {
      return (QY = function(YY) {
        var QY = function(YY, QY) {
          if ("object" !== sY(YY) || null === YY) return YY;
          var bY = YY[Symbol.toPrimitive];
          if (void 0 !== bY) {
            var lY = bY.call(YY, QY || "default");
            if ("object" !== sY(lY)) return lY;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === QY ? String : Number)(YY)
        }(YY, "string");
        return "symbol" === sY(QY) ? QY : String(QY)
      }(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }
    var XY = function(YY) {
        return YY
      },
      TY = function(YY, QY) {
        return Object.keys(QY).reduce((function(bY, lY) {
          return MY(MY({}, bY), {}, aY({}, lY, YY(lY, QY[lY])))
        }), {})
      },
      RY = function(YY, QY, bY) {
        return YY.map((function(YY) {
          return "".concat((lY = YY, lY.replace(/([A-Z])/g, (function(YY) {
            return "-".concat(YY.toLowerCase())
          }))), " ").concat(QY, "ms ").concat(bY);
          var lY
        })).join(",")
      };

    function SY(YY, QY) {
      return function(YY) {
        if (Array.isArray(YY)) return YY
      }(YY) || function(YY, QY) {
        var bY = null == YY ? null : "undefined" != typeof Symbol && YY[Symbol.iterator] || YY["@@iterator"];
        if (null != bY) {
          var lY, HY, vY, qY, BY = [],
            VY = !0,
            yY = !1;
          try {
            if (vY = (bY = bY.call(YY)).next, 0 === QY) {
              if (Object(bY) !== bY) return;
              VY = !1
            } else
              for (; !(VY = (lY = vY.call(bY)).done) && (BY.push(lY.value), BY.length !== QY); VY = !0);
          } catch (YY) {
            yY = !0, HY = YY
          } finally {
            try {
              if (!VY && null != bY.return && (qY = bY.return(), Object(qY) !== qY)) return
            } finally {
              if (yY) throw HY
            }
          }
          return BY
        }
      }(YY, QY) || kY(YY, QY) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function JY(YY) {
      return function(YY) {
        if (Array.isArray(YY)) return YQ(YY)
      }(YY) || function(YY) {
        if ("undefined" !== typeof Symbol && null != YY[Symbol.iterator] || null != YY["@@iterator"]) return Array.from(YY)
      }(YY) || kY(YY) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function kY(YY, QY) {
      if (YY) {
        if ("string" === typeof YY) return YQ(YY, QY);
        var bY = Object.prototype.toString.call(YY).slice(8, -1);
        return "Object" === bY && YY.constructor && (bY = YY.constructor.name), "Map" === bY || "Set" === bY ? Array.from(YY) : "Arguments" === bY || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(bY) ? YQ(YY, QY) : void 0
      }
    }

    function YQ(YY, QY) {
      (null == QY || QY > YY.length) && (QY = YY.length);
      for (var bY = 0, lY = new Array(QY); bY < QY; bY++) lY[bY] = YY[bY];
      return lY
    }
    var QQ = 1e-4,
      bQ = function(YY, QY) {
        return [0, 3 * YY, 3 * QY - 6 * YY, 3 * YY - 3 * QY + 1]
      },
      lQ = function(YY, QY) {
        return YY.map((function(YY, bY) {
          return YY * Math.pow(QY, bY)
        })).reduce((function(YY, QY) {
          return YY + QY
        }))
      },
      HQ = function(YY, QY) {
        return function(bY) {
          var lY = bQ(YY, QY);
          return lQ(lY, bY)
        }
      },
      vQ = function() {
        for (var YY = arguments.length, QY = new Array(YY), bY = 0; bY < YY; bY++) QY[bY] = arguments[bY];
        var lY = QY[0],
          HY = QY[1],
          vY = QY[2],
          qY = QY[3];
        if (1 === QY.length) switch (QY[0]) {
          case "linear":
            lY = 0, HY = 0, vY = 1, qY = 1;
            break;
          case "ease":
            lY = .25, HY = .1, vY = .25, qY = 1;
            break;
          case "ease-in":
            lY = .42, HY = 0, vY = 1, qY = 1;
            break;
          case "ease-out":
            lY = .42, HY = 0, vY = .58, qY = 1;
            break;
          case "ease-in-out":
            lY = 0, HY = 0, vY = .58, qY = 1;
            break;
          default:
            var BY = QY[0].split("(");
            if ("cubic-bezier" === BY[0] && 4 === BY[1].split(")")[0].split(",").length) {
              var VY = SY(BY[1].split(")")[0].split(",").map((function(YY) {
                return parseFloat(YY)
              })), 4);
              lY = VY[0], HY = VY[1], vY = VY[2], qY = VY[3]
            }
        } [lY, vY, HY, qY].every((function(YY) {
          return "number" === typeof YY && YY >= 0 && YY <= 1
        }));
        var yY, pY, ZY = HQ(lY, vY),
          fY = HQ(HY, qY),
          CY = (yY = lY, pY = vY, function(YY) {
            var QY = bQ(yY, pY),
              bY = [].concat(JY(QY.map((function(YY, QY) {
                return YY * QY
              })).slice(1)), [0]);
            return lQ(bY, YY)
          }),
          oY = function(YY) {
            for (var QY, bY = YY > 1 ? 1 : YY, lY = bY, HY = 0; HY < 8; ++HY) {
              var vY = ZY(lY) - bY,
                qY = CY(lY);
              if (Math.abs(vY - bY) < QQ || qY < QQ) return fY(lY);
              lY = (QY = lY - vY / qY) > 1 ? 1 : QY < 0 ? 0 : QY
            }
            return fY(lY)
          };
        return oY.isStepper = !1, oY
      },
      qQ = function() {
        for (var YY = arguments.length, QY = new Array(YY), bY = 0; bY < YY; bY++) QY[bY] = arguments[bY];
        var lY = QY[0];
        if ("string" === typeof lY) switch (lY) {
          case "ease":
          case "ease-in-out":
          case "ease-out":
          case "ease-in":
          case "linear":
            return vQ(lY);
          case "spring":
            return function() {
              var YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                QY = YY.stiff,
                bY = void 0 === QY ? 100 : QY,
                lY = YY.damping,
                HY = void 0 === lY ? 8 : lY,
                vY = YY.dt,
                qY = void 0 === vY ? 17 : vY,
                BY = function(YY, QY, lY) {
                  var vY = lY + (-(YY - QY) * bY - lY * HY) * qY / 1e3,
                    BY = lY * qY / 1e3 + YY;
                  return Math.abs(BY - QY) < QQ && Math.abs(vY) < QQ ? [QY, 0] : [BY, vY]
                };
              return BY.isStepper = !0, BY.dt = qY, BY
            }();
          default:
            if ("cubic-bezier" === lY.split("(")[0]) return vQ(lY)
        }
        return "function" === typeof lY ? lY : null
      };

    function BQ(YY) {
      return BQ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, BQ(YY)
    }

    function VQ(YY) {
      return function(YY) {
        if (Array.isArray(YY)) return oQ(YY)
      }(YY) || function(YY) {
        if ("undefined" !== typeof Symbol && null != YY[Symbol.iterator] || null != YY["@@iterator"]) return Array.from(YY)
      }(YY) || CQ(YY) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function yQ(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function pQ(YY) {
      for (var QY = 1; QY < arguments.length; QY++) {
        var bY = null != arguments[QY] ? arguments[QY] : {};
        QY % 2 ? yQ(Object(bY), !0).forEach((function(QY) {
          ZQ(YY, QY, bY[QY])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : yQ(Object(bY)).forEach((function(QY) {
          Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
        }))
      }
      return YY
    }

    function ZQ(YY, QY, bY) {
      return (QY = function(YY) {
        var QY = function(YY, QY) {
          if ("object" !== BQ(YY) || null === YY) return YY;
          var bY = YY[Symbol.toPrimitive];
          if (void 0 !== bY) {
            var lY = bY.call(YY, QY || "default");
            if ("object" !== BQ(lY)) return lY;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === QY ? String : Number)(YY)
        }(YY, "string");
        return "symbol" === BQ(QY) ? QY : String(QY)
      }(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }

    function fQ(YY, QY) {
      return function(YY) {
        if (Array.isArray(YY)) return YY
      }(YY) || function(YY, QY) {
        var bY = null == YY ? null : "undefined" != typeof Symbol && YY[Symbol.iterator] || YY["@@iterator"];
        if (null != bY) {
          var lY, HY, vY, qY, BY = [],
            VY = !0,
            yY = !1;
          try {
            if (vY = (bY = bY.call(YY)).next, 0 === QY) {
              if (Object(bY) !== bY) return;
              VY = !1
            } else
              for (; !(VY = (lY = vY.call(bY)).done) && (BY.push(lY.value), BY.length !== QY); VY = !0);
          } catch (YY) {
            yY = !0, HY = YY
          } finally {
            try {
              if (!VY && null != bY.return && (qY = bY.return(), Object(qY) !== qY)) return
            } finally {
              if (yY) throw HY
            }
          }
          return BY
        }
      }(YY, QY) || CQ(YY, QY) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function CQ(YY, QY) {
      if (YY) {
        if ("string" === typeof YY) return oQ(YY, QY);
        var bY = Object.prototype.toString.call(YY).slice(8, -1);
        return "Object" === bY && YY.constructor && (bY = YY.constructor.name), "Map" === bY || "Set" === bY ? Array.from(YY) : "Arguments" === bY || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(bY) ? oQ(YY, QY) : void 0
      }
    }

    function oQ(YY, QY) {
      (null == QY || QY > YY.length) && (QY = YY.length);
      for (var bY = 0, lY = new Array(QY); bY < QY; bY++) lY[bY] = YY[bY];
      return lY
    }
    var FQ = function(YY, QY, bY) {
        return YY + (QY - YY) * bY
      },
      xQ = function(YY) {
        return YY.from !== YY.to
      },
      KQ = function YY(QY, bY, lY) {
        var HY = TY((function(YY, bY) {
          if (xQ(bY)) {
            var lY = fQ(QY(bY.from, bY.to, bY.kF), 2),
              HY = lY[0],
              vY = lY[1];
            return pQ(pQ({}, bY), {}, {
              from: HY,
              kF: vY
            })
          }
          return bY
        }), bY);
        return lY < 1 ? TY((function(YY, QY) {
          return xQ(QY) ? pQ(pQ({}, QY), {}, {
            kF: FQ(QY.kF, HY[YY].kF, lY),
            from: FQ(QY.from, HY[YY].from, lY)
          }) : QY
        }), bY) : YY(QY, HY, lY - 1)
      };
    const eQ = function(YY, QY, bY, lY, HY) {
      var vY, qY, BY, VY, yY = (vY = YY, qY = QY, [Object.keys(vY), Object.keys(qY)].reduce((function(YY, QY) {
          return YY.filter((function(YY) {
            return QY.includes(YY)
          }))
        }))),
        pY = yY.reduce((function(bY, lY) {
          return pQ(pQ({}, bY), {}, ZQ({}, lY, [YY[lY], QY[lY]]))
        }), {}),
        ZY = yY.reduce((function(bY, lY) {
          return pQ(pQ({}, bY), {}, ZQ({}, lY, {
            from: YY[lY],
            kF: 0,
            to: QY[lY]
          }))
        }), {}),
        fY = -1,
        CY = function() {
          return null
        };
      return CY = bY.isStepper ? function(lY) {
          BY || (BY = lY);
          var vY = (lY - BY) / bY.dt;
          ZY = KQ(bY, ZY, vY), HY(pQ(pQ(pQ({}, YY), QY), TY((function(YY, QY) {
            return QY.from
          }), ZY))), BY = lY, Object.values(ZY).filter(xQ).length && (fY = requestAnimationFrame(CY))
        } : function(vY) {
          VY || (VY = vY);
          var qY = (vY - VY) / lY,
            BY = TY((function(YY, QY) {
              return FQ.apply(void 0, VQ(QY).concat([bY(qY)]))
            }), pY);
          if (HY(pQ(pQ(pQ({}, YY), QY), BY)), qY < 1) fY = requestAnimationFrame(CY);
          else {
            var yY = TY((function(YY, QY) {
              return FQ.apply(void 0, VQ(QY).concat([bY(1)]))
            }), pY);
            HY(pQ(pQ(pQ({}, YY), QY), yY))
          }
        },
        function() {
          return requestAnimationFrame(CY),
            function() {
              cancelAnimationFrame(fY)
            }
        }
    };

    function DQ(YY) {
      return DQ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, DQ(YY)
    }
    var GQ = ["children", "CZ", "duration", "attributeName", "easing", "isActive", "steps", "from", "to", "canBegin", "onAnimationEnd", "shouldReAnimate", "onAnimationReStart"];

    function AQ(YY, QY) {
      if (null == YY) return {};
      var bY, lY, HY = function(YY, QY) {
        if (null == YY) return {};
        var bY, lY, HY = {},
          vY = Object.keys(YY);
        for (lY = 0; lY < vY.length; lY++) bY = vY[lY], QY.indexOf(bY) >= 0 || (HY[bY] = YY[bY]);
        return HY
      }(YY, QY);
      if (Object.getOwnPropertySymbols) {
        var vY = Object.getOwnPropertySymbols(YY);
        for (lY = 0; lY < vY.length; lY++) bY = vY[lY], QY.indexOf(bY) >= 0 || Object.prototype.propertyIsEnumerable.call(YY, bY) && (HY[bY] = YY[bY])
      }
      return HY
    }

    function LQ(YY) {
      return function(YY) {
        if (Array.isArray(YY)) return mQ(YY)
      }(YY) || function(YY) {
        if ("undefined" !== typeof Symbol && null != YY[Symbol.iterator] || null != YY["@@iterator"]) return Array.from(YY)
      }(YY) || function(YY, QY) {
        if (!YY) return;
        if ("string" === typeof YY) return mQ(YY, QY);
        var bY = Object.prototype.toString.call(YY).slice(8, -1);
        "Object" === bY && YY.constructor && (bY = YY.constructor.name);
        if ("Map" === bY || "Set" === bY) return Array.from(YY);
        if ("Arguments" === bY || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(bY)) return mQ(YY, QY)
      }(YY) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function mQ(YY, QY) {
      (null == QY || QY > YY.length) && (QY = YY.length);
      for (var bY = 0, lY = new Array(QY); bY < QY; bY++) lY[bY] = YY[bY];
      return lY
    }

    function PQ(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function rQ(YY) {
      for (var QY = 1; QY < arguments.length; QY++) {
        var bY = null != arguments[QY] ? arguments[QY] : {};
        QY % 2 ? PQ(Object(bY), !0).forEach((function(QY) {
          jQ(YY, QY, bY[QY])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : PQ(Object(bY)).forEach((function(QY) {
          Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
        }))
      }
      return YY
    }

    function jQ(YY, QY, bY) {
      return (QY = hQ(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }

    function cQ(YY, QY) {
      for (var bY = 0; bY < QY.length; bY++) {
        var lY = QY[bY];
        lY.enumerable = lY.enumerable || !1, lY.configurable = !0, "value" in lY && (lY.writable = !0), Object.defineProperty(YY, hQ(lY.key), lY)
      }
    }

    function hQ(YY) {
      var QY = function(YY, QY) {
        if ("object" !== DQ(YY) || null === YY) return YY;
        var bY = YY[Symbol.toPrimitive];
        if (void 0 !== bY) {
          var lY = bY.call(YY, QY || "default");
          if ("object" !== DQ(lY)) return lY;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === QY ? String : Number)(YY)
      }(YY, "string");
      return "symbol" === DQ(QY) ? QY : String(QY)
    }

    function wQ(YY, QY) {
      return wQ = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(YY, QY) {
        return YY.__proto__ = QY, YY
      }, wQ(YY, QY)
    }

    function dQ(YY) {
      var QY = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (YY) {
          return !1
        }
      }();
      return function() {
        var bY, lY = iQ(YY);
        if (QY) {
          var HY = iQ(this).constructor;
          bY = Reflect.construct(lY, arguments, HY)
        } else bY = lY.apply(this, arguments);
        return gQ(this, bY)
      }
    }

    function gQ(YY, QY) {
      if (QY && ("object" === DQ(QY) || "function" === typeof QY)) return QY;
      if (void 0 !== QY) throw new TypeError("Derived constructors may only return object or undefined");
      return zQ(YY)
    }

    function zQ(YY) {
      if (void 0 === YY) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return YY
    }

    function iQ(YY) {
      return iQ = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(YY) {
        return YY.__proto__ || Object.getPrototypeOf(YY)
      }, iQ(YY)
    }
    var uQ = function(YY) {
      ! function(YY, QY) {
        if ("function" !== typeof QY && null !== QY) throw new TypeError("Super expression must either be null or a function");
        YY.prototype = Object.create(QY && QY.prototype, {
          constructor: {
            value: YY,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(YY, "prototype", {
          writable: !1
        }), QY && wQ(YY, QY)
      }(qY, YY);
      var QY, bY, HY, vY = dQ(qY);

      function qY(YY, QY) {
        var bY;
        ! function(YY, QY) {
          if (!(YY instanceof QY)) throw new TypeError("Cannot call a class as a function")
        }(this, qY);
        var lY = (bY = vY.call(this, YY, QY)).props,
          HY = lY.isActive,
          BY = lY.attributeName,
          VY = lY.from,
          yY = lY.to,
          pY = lY.steps,
          ZY = lY.children,
          fY = lY.duration;
        if (bY.handleStyleChange = bY.handleStyleChange.bind(zQ(bY)), bY.changeStyle = bY.changeStyle.bind(zQ(bY)), !HY || fY <= 0) return bY.state = {
          style: {}
        }, "function" === typeof ZY && (bY.state = {
          style: yY
        }), gQ(bY);
        if (pY && pY.length) bY.state = {
          style: pY[0].style
        };
        else if (VY) {
          if ("function" === typeof ZY) return bY.state = {
            style: VY
          }, gQ(bY);
          bY.state = {
            style: BY ? jQ({}, BY, VY) : VY
          }
        } else bY.state = {
          style: {}
        };
        return bY
      }
      return QY = qY, (bY = [{
        key: "componentDidMount",
        value: function() {
          var YY = this.props,
            QY = YY.isActive,
            bY = YY.canBegin;
          this.mounted = !0, QY && bY && this.runAnimation(this.props)
        }
      }, {
        key: "componentDidUpdate",
        value: function(YY) {
          var QY = this.props,
            bY = QY.isActive,
            lY = QY.canBegin,
            HY = QY.attributeName,
            vY = QY.shouldReAnimate,
            qY = QY.to,
            BY = QY.from,
            VY = this.state.style;
          if (lY)
            if (bY) {
              if (!(OY(YY.to, qY) && YY.canBegin && YY.isActive)) {
                var yY = !YY.canBegin || !YY.isActive;
                this.manager && this.manager.stop(), this.stopJSAnimation && this.stopJSAnimation();
                var pY = yY || vY ? BY : YY.to;
                if (this.state && VY) {
                  var ZY = {
                    style: HY ? jQ({}, HY, pY) : pY
                  };
                  (HY && VY[HY] !== pY || !HY && VY !== pY) && this.setState(ZY)
                }
                this.runAnimation(rQ(rQ({}, this.props), {}, {
                  from: pY,
                  CZ: 0
                }))
              }
            } else {
              var fY = {
                style: HY ? jQ({}, HY, qY) : qY
              };
              this.state && VY && (HY && VY[HY] !== qY || !HY && VY !== qY) && this.setState(fY)
            }
        }
      }, {
        key: "componentWillUnmount",
        value: function() {
          this.mounted = !1;
          var YY = this.props.onAnimationEnd;
          this.unSubscribe && this.unSubscribe(), this.manager && (this.manager.stop(), this.manager = null), this.stopJSAnimation && this.stopJSAnimation(), YY && YY()
        }
      }, {
        key: "handleStyleChange",
        value: function(YY) {
          this.changeStyle(YY)
        }
      }, {
        key: "changeStyle",
        value: function(YY) {
          this.mounted && this.setState({
            style: YY
          })
        }
      }, {
        key: "runJSAnimation",
        value: function(YY) {
          var QY = this,
            bY = YY.from,
            lY = YY.to,
            HY = YY.duration,
            vY = YY.easing,
            qY = YY.CZ,
            BY = YY.onAnimationEnd,
            VY = YY.onAnimationStart,
            yY = eQ(bY, lY, qQ(vY), HY, this.changeStyle);
          this.manager.start([VY, qY, function() {
            QY.stopJSAnimation = yY()
          }, HY, BY])
        }
      }, {
        key: "runStepAnimation",
        value: function(YY) {
          var QY = this,
            bY = YY.steps,
            lY = YY.CZ,
            HY = YY.onAnimationStart,
            vY = bY[0],
            qY = vY.style,
            BY = vY.duration,
            VY = void 0 === BY ? 0 : BY;
          return this.manager.start([HY].concat(LQ(bY.reduce((function(YY, lY, HY) {
            if (0 === HY) return YY;
            var vY = lY.duration,
              qY = lY.easing,
              BY = void 0 === qY ? "ease" : qY,
              VY = lY.style,
              yY = lY.properties,
              pY = lY.onAnimationEnd,
              ZY = HY > 0 ? bY[HY - 1] : lY,
              fY = yY || Object.keys(VY);
            if ("function" === typeof BY || "spring" === BY) return [].concat(LQ(YY), [QY.runJSAnimation.bind(QY, {
              from: ZY.style,
              to: VY,
              duration: vY,
              easing: BY
            }), vY]);
            var CY = RY(fY, vY, BY),
              oY = rQ(rQ(rQ({}, ZY.style), VY), {}, {
                transition: CY
              });
            return [].concat(LQ(YY), [oY, vY, pY]).filter(XY)
          }), [qY, Math.max(VY, lY)])), [YY.onAnimationEnd]))
        }
      }, {
        key: "runAnimation",
        value: function(YY) {
          this.manager || (this.manager = IY());
          var QY = YY.CZ,
            bY = YY.duration,
            lY = YY.attributeName,
            HY = YY.to,
            vY = YY.easing,
            qY = YY.onAnimationStart,
            BY = YY.onAnimationEnd,
            VY = YY.steps,
            yY = YY.children,
            pY = this.manager;
          if (this.unSubscribe = pY.subscribe(this.handleStyleChange), "function" !== typeof vY && "function" !== typeof yY && "spring" !== vY)
            if (VY.length > 1) this.runStepAnimation(YY);
            else {
              var ZY = lY ? jQ({}, lY, HY) : HY,
                fY = RY(Object.keys(ZY), bY, vY);
              pY.start([qY, QY, rQ(rQ({}, ZY), {}, {
                transition: fY
              }), bY, BY])
            }
          else this.runJSAnimation(YY)
        }
      }, {
        key: "render",
        value: function() {
          var YY = this.props,
            QY = YY.children,
            bY = (YY.CZ, YY.duration),
            HY = (YY.attributeName, YY.easing, YY.isActive),
            vY = (YY.steps, YY.from, YY.to, YY.canBegin, YY.onAnimationEnd, YY.shouldReAnimate, YY.onAnimationReStart, AQ(YY, GQ)),
            qY = lY.Children.count(QY),
            BY = this.state.style;
          if ("function" === typeof QY) return QY(BY);
          if (!HY || 0 === qY || bY <= 0) return QY;
          var VY = function(YY) {
            var QY = YY.props,
              bY = QY.style,
              HY = void 0 === bY ? {} : bY,
              qY = QY.className;
            return (0, lY.cloneElement)(YY, rQ(rQ({}, vY), {}, {
              style: rQ(rQ({}, HY), BY),
              className: qY
            }))
          };
          return 1 === qY ? VY(lY.Children.only(QY)) : lY.createElement("div", null, lY.Children.map(QY, (function(YY) {
            return VY(YY)
          })))
        }
      }]) && cQ(QY.prototype, bY), HY && cQ(QY, HY), Object.defineProperty(QY, "prototype", {
        writable: !1
      }), qY
    }(lY.PureComponent);
    uQ.displayName = "Animate", uQ.defaultProps = {
      CZ: 0,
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
    }, uQ.propTypes = {
      from: vY().oneOfType([vY().object, vY().string]),
      to: vY().oneOfType([vY().object, vY().string]),
      attributeName: vY().string,
      duration: vY().number,
      CZ: vY().number,
      easing: vY().oneOfType([vY().string, vY().func]),
      steps: vY().arrayOf(vY().shape({
        duration: vY().number.isRequired,
        style: vY().object.isRequired,
        easing: vY().oneOfType([vY().oneOf(["ease", "ease-in", "ease-out", "ease-in-out", "linear"]), vY().func]),
        properties: vY().arrayOf("string"),
        onAnimationEnd: vY().func
      })),
      children: vY().oneOfType([vY().node, vY().func]),
      isActive: vY().bool,
      canBegin: vY().bool,
      onAnimationEnd: vY().func,
      shouldReAnimate: vY().bool,
      onAnimationStart: vY().func,
      onAnimationReStart: vY().func
    };
    const OQ = uQ
  },
  9124: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => UY
    });
    var lY, HY = bY(64),
      vY = bY(7714),
      qY = bY(8829),
      BY = bY(7912),
      VY = bY.n(BY),
      yY = bY(8873),
      pY = bY.n(yY),
      ZY = bY(8065),
      fY = bY.n(ZY),
      CY = bY(7815),
      oY = bY.n(CY),
      FY = bY(8912),
      xY = bY.n(FY),
      KY = bY(9120),
      eY = bY(8817),
      DY = bY(8650),
      GY = bY(9022),
      AY = bY(8667),
      LY = bY(7801),
      mY = bY(8842),
      PY = bY(8076),
      rY = ["layout", "type", "stroke", "connectNulls", "isRange", "ref"],
      jY = ["key"];

    function cY(YY) {
      return cY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, cY(YY)
    }

    function hY(YY, QY) {
      if (null == YY) return {};
      var bY, lY, HY = function(YY, QY) {
        if (null == YY) return {};
        var bY = {};
        for (var lY in YY)
          if (Object.prototype.hasOwnProperty.call(YY, lY)) {
            if (QY.indexOf(lY) >= 0) continue;
            bY[lY] = YY[lY]
          } return bY
      }(YY, QY);
      if (Object.getOwnPropertySymbols) {
        var vY = Object.getOwnPropertySymbols(YY);
        for (lY = 0; lY < vY.length; lY++) bY = vY[lY], QY.indexOf(bY) >= 0 || Object.prototype.propertyIsEnumerable.call(YY, bY) && (HY[bY] = YY[bY])
      }
      return HY
    }

    function wY() {
      return wY = Object.assign ? Object.assign.bind() : function(YY) {
        for (var QY = 1; QY < arguments.length; QY++) {
          var bY = arguments[QY];
          for (var lY in bY) Object.prototype.hasOwnProperty.call(bY, lY) && (YY[lY] = bY[lY])
        }
        return YY
      }, wY.apply(this, arguments)
    }

    function dY(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function gY(YY) {
      for (var QY = 1; QY < arguments.length; QY++) {
        var bY = null != arguments[QY] ? arguments[QY] : {};
        QY % 2 ? dY(Object(bY), !0).forEach((function(QY) {
          tY(YY, QY, bY[QY])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : dY(Object(bY)).forEach((function(QY) {
          Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
        }))
      }
      return YY
    }

    function zY(YY, QY) {
      for (var bY = 0; bY < QY.length; bY++) {
        var lY = QY[bY];
        lY.enumerable = lY.enumerable || !1, lY.configurable = !0, "value" in lY && (lY.writable = !0), Object.defineProperty(YY, EY(lY.key), lY)
      }
    }

    function iY(YY, QY, bY) {
      return QY = OY(QY),
        function(YY, QY) {
          if (QY && ("object" === cY(QY) || "function" === typeof QY)) return QY;
          if (void 0 !== QY) throw new TypeError("Derived constructors may only return object or undefined");
          return function(YY) {
            if (void 0 === YY) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return YY
          }(YY)
        }(YY, uY() ? Reflect.construct(QY, bY || [], OY(YY).constructor) : QY.apply(YY, bY))
    }

    function uY() {
      try {
        var YY = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (YY) {}
      return (uY = function() {
        return !!YY
      })()
    }

    function OY(YY) {
      return OY = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(YY) {
        return YY.__proto__ || Object.getPrototypeOf(YY)
      }, OY(YY)
    }

    function WY(YY, QY) {
      return WY = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(YY, QY) {
        return YY.__proto__ = QY, YY
      }, WY(YY, QY)
    }

    function tY(YY, QY, bY) {
      return (QY = EY(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }

    function EY(YY) {
      var QY = function(YY, QY) {
        if ("object" != cY(YY) || !YY) return YY;
        var bY = YY[Symbol.toPrimitive];
        if (void 0 !== bY) {
          var lY = bY.call(YY, QY || "default");
          if ("object" != cY(lY)) return lY;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === QY ? String : Number)(YY)
      }(YY, "string");
      return "symbol" == cY(QY) ? QY : QY + ""
    }
    var UY = function(YY) {
      function QY() {
        var YY;
        ! function(YY, QY) {
          if (!(YY instanceof QY)) throw new TypeError("Cannot call a class as a function")
        }(this, QY);
        for (var bY = arguments.length, lY = new Array(bY), HY = 0; HY < bY; HY++) lY[HY] = arguments[HY];
        return tY(YY = iY(this, QY, [].concat(lY)), "state", {
          isAnimationFinished: !0
        }), tY(YY, "id", (0, LY.G)("recharts-area-")), tY(YY, "handleAnimationEnd", (function() {
          var QY = YY.props.onAnimationEnd;
          YY.setState({
            isAnimationFinished: !0
          }), VY()(QY) && QY()
        })), tY(YY, "handleAnimationStart", (function() {
          var QY = YY.props.onAnimationStart;
          YY.setState({
            isAnimationFinished: !1
          }), VY()(QY) && QY()
        })), YY
      }
      return function(YY, QY) {
        if ("function" !== typeof QY && null !== QY) throw new TypeError("Super expression must either be null or a function");
        YY.prototype = Object.create(QY && QY.prototype, {
          constructor: {
            value: YY,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(YY, "prototype", {
          writable: !1
        }), QY && WY(YY, QY)
      }(QY, YY), bY = QY, lY = [{
        key: "renderDots",
        value: function(YY, bY, lY) {
          var vY = this.props.isAnimationActive,
            qY = this.state.isAnimationFinished;
          if (vY && !qY) return null;
          var BY = this.props,
            VY = BY.dot,
            yY = BY.points,
            pY = BY.dataKey,
            ZY = (0, PY.e)(this.props, !1),
            fY = (0, PY.e)(VY, !0),
            CY = yY.map((function(YY, bY) {
              var lY = gY(gY(gY({
                key: "dot-".concat(bY),
                r: 3
              }, ZY), fY), {}, {
                index: bY,
                cx: YY.x,
                cy: YY.y,
                dataKey: pY,
                value: YY.value,
                payload: YY.payload,
                points: yY
              });
              return QY.renderDotItem(VY, lY)
            })),
            oY = {
              clipPath: YY ? "url(#clipPath-".concat(bY ? "" : "dots-").concat(lY, ")") : null
            };
          return HY.createElement(DY.c, wY({
            className: "recharts-area-dots"
          }, oY), CY)
        }
      }, {
        key: "renderHorizontalRect",
        value: function(YY) {
          var QY = this.props,
            bY = QY.baseLine,
            lY = QY.points,
            vY = QY.strokeWidth,
            qY = lY[0].x,
            BY = lY[lY.length - 1].x,
            VY = YY * Math.abs(qY - BY),
            yY = pY()(lY.map((function(YY) {
              return YY.y || 0
            })));
          return (0, LY.B)(bY) && "number" === typeof bY ? yY = Math.max(bY, yY) : bY && Array.isArray(bY) && bY.length && (yY = Math.max(pY()(bY.map((function(YY) {
            return YY.y || 0
          }))), yY)), (0, LY.B)(yY) ? HY.createElement("rect", {
            x: qY < BY ? qY : qY - VY,
            y: 0,
            width: VY,
            height: Math.floor(yY + (vY ? parseInt("".concat(vY), 10) : 1))
          }) : null
        }
      }, {
        key: "renderVerticalRect",
        value: function(YY) {
          var QY = this.props,
            bY = QY.baseLine,
            lY = QY.points,
            vY = QY.strokeWidth,
            qY = lY[0].y,
            BY = lY[lY.length - 1].y,
            VY = YY * Math.abs(qY - BY),
            yY = pY()(lY.map((function(YY) {
              return YY.x || 0
            })));
          return (0, LY.B)(bY) && "number" === typeof bY ? yY = Math.max(bY, yY) : bY && Array.isArray(bY) && bY.length && (yY = Math.max(pY()(bY.map((function(YY) {
            return YY.x || 0
          }))), yY)), (0, LY.B)(yY) ? HY.createElement("rect", {
            x: 0,
            y: qY < BY ? qY : qY - VY,
            width: yY + (vY ? parseInt("".concat(vY), 10) : 1),
            height: Math.floor(VY)
          }) : null
        }
      }, {
        key: "renderClipRect",
        value: function(YY) {
          return "vertical" === this.props.layout ? this.renderVerticalRect(YY) : this.renderHorizontalRect(YY)
        }
      }, {
        key: "renderAreaStatically",
        value: function(YY, QY, bY, lY) {
          var vY = this.props,
            qY = vY.layout,
            BY = vY.type,
            VY = vY.stroke,
            yY = vY.connectNulls,
            pY = vY.isRange,
            ZY = (vY.ref, hY(vY, rY));
          return HY.createElement(DY.c, {
            clipPath: bY ? "url(#clipPath-".concat(lY, ")") : null
          }, HY.createElement(KY.d, wY({}, (0, PY.e)(ZY, !0), {
            points: YY,
            connectNulls: yY,
            type: BY,
            baseLine: QY,
            layout: qY,
            stroke: "none",
            className: "recharts-area-area"
          })), "none" !== VY && HY.createElement(KY.d, wY({}, (0, PY.e)(this.props, !1), {
            className: "recharts-area-curve",
            layout: qY,
            type: BY,
            connectNulls: yY,
            fill: "none",
            points: YY
          })), "none" !== VY && pY && HY.createElement(KY.d, wY({}, (0, PY.e)(this.props, !1), {
            className: "recharts-area-curve",
            layout: qY,
            type: BY,
            connectNulls: yY,
            fill: "none",
            points: QY
          })))
        }
      }, {
        key: "renderAreaWithAnimation",
        value: function(YY, QY) {
          var bY = this,
            lY = this.props,
            vY = lY.points,
            BY = lY.baseLine,
            VY = lY.isAnimationActive,
            yY = lY.animationBegin,
            pY = lY.animationDuration,
            ZY = lY.animationEasing,
            CY = lY.animationId,
            FY = this.state,
            xY = FY.prevPoints,
            KY = FY.prevBaseLine;
          return HY.createElement(qY.b, {
            CZ: yY,
            duration: pY,
            isActive: VY,
            easing: ZY,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "area-".concat(CY),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(lY) {
            var qY = lY.t;
            if (xY) {
              var VY, yY = xY.length / vY.length,
                pY = vY.map((function(YY, QY) {
                  var bY = Math.floor(QY * yY);
                  if (xY[bY]) {
                    var lY = xY[bY],
                      HY = (0, LY.t)(lY.x, YY.x),
                      vY = (0, LY.t)(lY.y, YY.y);
                    return gY(gY({}, YY), {}, {
                      x: HY(qY),
                      y: vY(qY)
                    })
                  }
                  return YY
                }));
              return VY = (0, LY.B)(BY) && "number" === typeof BY ? (0, LY.t)(KY, BY)(qY) : fY()(BY) || oY()(BY) ? (0, LY.t)(KY, 0)(qY) : BY.map((function(YY, QY) {
                var bY = Math.floor(QY * yY);
                if (KY[bY]) {
                  var lY = KY[bY],
                    HY = (0, LY.t)(lY.x, YY.x),
                    vY = (0, LY.t)(lY.y, YY.y);
                  return gY(gY({}, YY), {}, {
                    x: HY(qY),
                    y: vY(qY)
                  })
                }
                return YY
              })), bY.renderAreaStatically(pY, VY, YY, QY)
            }
            return HY.createElement(DY.c, null, HY.createElement("defs", null, HY.createElement("clipPath", {
              id: "animationClipPath-".concat(QY)
            }, bY.renderClipRect(qY))), HY.createElement(DY.c, {
              clipPath: "url(#animationClipPath-".concat(QY, ")")
            }, bY.renderAreaStatically(vY, BY, YY, QY)))
          }))
        }
      }, {
        key: "renderArea",
        value: function(YY, QY) {
          var bY = this.props,
            lY = bY.points,
            HY = bY.baseLine,
            vY = bY.isAnimationActive,
            qY = this.state,
            BY = qY.prevPoints,
            VY = qY.prevBaseLine,
            yY = qY.totalLength;
          return vY && lY && lY.length && (!BY && yY > 0 || !xY()(BY, lY) || !xY()(VY, HY)) ? this.renderAreaWithAnimation(YY, QY) : this.renderAreaStatically(lY, HY, YY, QY)
        }
      }, {
        key: "render",
        value: function() {
          var YY, QY = this.props,
            bY = QY.hide,
            lY = QY.dot,
            qY = QY.points,
            BY = QY.className,
            VY = QY.top,
            yY = QY.left,
            pY = QY.xAxis,
            ZY = QY.yAxis,
            CY = QY.width,
            oY = QY.height,
            FY = QY.isAnimationActive,
            xY = QY.id;
          if (bY || !qY || !qY.length) return null;
          var KY = this.state.isAnimationFinished,
            eY = 1 === qY.length,
            AY = (0, vY.d)("recharts-area", BY),
            LY = pY && pY.allowDataOverflow,
            mY = ZY && ZY.allowDataOverflow,
            rY = LY || mY,
            jY = fY()(xY) ? this.id : xY,
            cY = null !== (YY = (0, PY.e)(lY, !1)) && void 0 !== YY ? YY : {
              r: 3,
              strokeWidth: 2
            },
            hY = cY.r,
            wY = void 0 === hY ? 3 : hY,
            dY = cY.strokeWidth,
            gY = void 0 === dY ? 2 : dY,
            zY = ((0, PY.s)(lY) ? lY : {}).clipDot,
            iY = void 0 === zY || zY,
            uY = 2 * wY + gY;
          return HY.createElement(DY.c, {
            className: AY
          }, LY || mY ? HY.createElement("defs", null, HY.createElement("clipPath", {
            id: "clipPath-".concat(jY)
          }, HY.createElement("rect", {
            x: LY ? yY : yY - CY / 2,
            y: mY ? VY : VY - oY / 2,
            width: LY ? CY : 2 * CY,
            height: mY ? oY : 2 * oY
          })), !iY && HY.createElement("clipPath", {
            id: "clipPath-dots-".concat(jY)
          }, HY.createElement("rect", {
            x: yY - uY / 2,
            y: VY - uY / 2,
            width: CY + uY,
            height: oY + uY
          }))) : null, eY ? null : this.renderArea(rY, jY), (lY || eY) && this.renderDots(rY, iY, jY), (!FY || KY) && GY.e.renderCallByParent(this.props, qY))
        }
      }], BY = [{
        key: "getDerivedStateFromProps",
        value: function(YY, QY) {
          return YY.animationId !== QY.prevAnimationId ? {
            prevAnimationId: YY.animationId,
            curPoints: YY.points,
            curBaseLine: YY.baseLine,
            prevPoints: QY.curPoints,
            prevBaseLine: QY.curBaseLine
          } : YY.points !== QY.curPoints || YY.baseLine !== QY.curBaseLine ? {
            curPoints: YY.points,
            curBaseLine: YY.baseLine
          } : null
        }
      }], lY && zY(bY.prototype, lY), BY && zY(bY, BY), Object.defineProperty(bY, "prototype", {
        writable: !1
      }), bY;
      var bY, lY, BY
    }(HY.PureComponent);
    lY = UY, tY(UY, "displayName", "Area"), tY(UY, "defaultProps", {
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
      isAnimationActive: !AY.d.isSsr,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease"
    }), tY(UY, "getBaseValue", (function(YY, QY, bY, lY) {
      var HY = YY.layout,
        vY = YY.baseValue,
        qY = QY.props.baseValue,
        BY = null !== qY && void 0 !== qY ? qY : vY;
      if ((0, LY.B)(BY) && "number" === typeof BY) return BY;
      var VY = "horizontal" === HY ? lY : bY,
        yY = VY.scale.domain();
      if ("number" === VY.type) {
        var pY = Math.max(yY[0], yY[1]),
          ZY = Math.min(yY[0], yY[1]);
        return "dataMin" === BY ? ZY : "dataMax" === BY || pY < 0 ? pY : Math.max(Math.min(yY[0], yY[1]), 0)
      }
      return "dataMin" === BY ? yY[0] : "dataMax" === BY ? yY[1] : yY[0]
    })), tY(UY, "getComposedData", (function(YY) {
      var QY, bY = YY.props,
        HY = YY.item,
        vY = YY.xAxis,
        qY = YY.yAxis,
        BY = YY.xAxisTicks,
        VY = YY.yAxisTicks,
        yY = YY.bandSize,
        pY = YY.dataKey,
        ZY = YY.stackedData,
        fY = YY.dataStartIndex,
        CY = YY.displayedData,
        oY = YY.offset,
        FY = bY.layout,
        xY = ZY && ZY.length,
        KY = lY.getBaseValue(bY, HY, vY, qY),
        eY = "horizontal" === FY,
        DY = !1,
        GY = CY.map((function(YY, QY) {
          var bY;
          xY ? bY = ZY[fY + QY] : (bY = (0, mY._)(YY, pY), Array.isArray(bY) ? DY = !0 : bY = [KY, bY]);
          var lY = null == bY[1] || xY && null == (0, mY._)(YY, pY);
          return eY ? {
            x: (0, mY.D)({
              axis: vY,
              ticks: BY,
              bandSize: yY,
              entry: YY,
              index: QY
            }),
            y: lY ? null : qY.scale(bY[1]),
            value: bY,
            payload: YY
          } : {
            x: lY ? null : vY.scale(bY[1]),
            y: (0, mY.D)({
              axis: qY,
              ticks: VY,
              bandSize: yY,
              entry: YY,
              index: QY
            }),
            value: bY,
            payload: YY
          }
        }));
      return QY = xY || DY ? GY.map((function(YY) {
        var QY = Array.isArray(YY.value) ? YY.value[0] : null;
        return eY ? {
          x: YY.x,
          y: null != QY && null != YY.y ? qY.scale(QY) : null
        } : {
          x: null != QY ? vY.scale(QY) : null,
          y: YY.y
        }
      })) : eY ? qY.scale(KY) : vY.scale(KY), gY({
        points: GY,
        baseLine: QY,
        layout: FY,
        isRange: DY
      }, oY)
    })), tY(UY, "renderDotItem", (function(YY, QY) {
      var bY;
      if (HY.isValidElement(YY)) bY = HY.cloneElement(YY, QY);
      else if (VY()(YY)) bY = YY(QY);
      else {
        var lY = (0, vY.d)("recharts-area-dot", "boolean" !== typeof YY ? YY.className : ""),
          qY = QY.key,
          BY = hY(QY, jY);
        bY = HY.createElement(eY.c, wY({}, BY, {
          key: qY,
          className: lY
        }))
      }
      return bY
    }))
  },
  9007: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => MY
    });
    var lY = bY(64),
      HY = bY(7714),
      vY = bY(8829),
      qY = bY(8912),
      BY = bY.n(qY),
      VY = bY(8065),
      yY = bY.n(VY),
      pY = bY(8650),
      ZY = bY(8923),
      fY = bY(9016),
      CY = bY(9022),
      oY = bY(7801),
      FY = bY(8076),
      xY = bY(8667),
      KY = bY(8842),
      eY = bY(8104),
      DY = bY(8640),
      GY = bY(9040),
      AY = ["x", "y"];

    function LY(YY) {
      return LY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, LY(YY)
    }

    function mY() {
      return mY = Object.assign ? Object.assign.bind() : function(YY) {
        for (var QY = 1; QY < arguments.length; QY++) {
          var bY = arguments[QY];
          for (var lY in bY) Object.prototype.hasOwnProperty.call(bY, lY) && (YY[lY] = bY[lY])
        }
        return YY
      }, mY.apply(this, arguments)
    }

    function PY(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function rY(YY) {
      for (var QY = 1; QY < arguments.length; QY++) {
        var bY = null != arguments[QY] ? arguments[QY] : {};
        QY % 2 ? PY(Object(bY), !0).forEach((function(QY) {
          jY(YY, QY, bY[QY])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : PY(Object(bY)).forEach((function(QY) {
          Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
        }))
      }
      return YY
    }

    function jY(YY, QY, bY) {
      return (QY = function(YY) {
        var QY = function(YY, QY) {
          if ("object" != LY(YY) || !YY) return YY;
          var bY = YY[Symbol.toPrimitive];
          if (void 0 !== bY) {
            var lY = bY.call(YY, QY || "default");
            if ("object" != LY(lY)) return lY;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === QY ? String : Number)(YY)
        }(YY, "string");
        return "symbol" == LY(QY) ? QY : QY + ""
      }(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }

    function cY(YY, QY) {
      if (null == YY) return {};
      var bY, lY, HY = function(YY, QY) {
        if (null == YY) return {};
        var bY = {};
        for (var lY in YY)
          if (Object.prototype.hasOwnProperty.call(YY, lY)) {
            if (QY.indexOf(lY) >= 0) continue;
            bY[lY] = YY[lY]
          } return bY
      }(YY, QY);
      if (Object.getOwnPropertySymbols) {
        var vY = Object.getOwnPropertySymbols(YY);
        for (lY = 0; lY < vY.length; lY++) bY = vY[lY], QY.indexOf(bY) >= 0 || Object.prototype.propertyIsEnumerable.call(YY, bY) && (HY[bY] = YY[bY])
      }
      return HY
    }

    function hY(YY, QY) {
      var bY = YY.x,
        lY = YY.y,
        HY = cY(YY, AY),
        vY = "".concat(bY),
        qY = parseInt(vY, 10),
        BY = "".concat(lY),
        VY = parseInt(BY, 10),
        yY = "".concat(QY.height || HY.height),
        pY = parseInt(yY, 10),
        ZY = "".concat(QY.width || HY.width),
        fY = parseInt(ZY, 10);
      return rY(rY(rY(rY(rY({}, QY), HY), qY ? {
        x: qY
      } : {}), VY ? {
        y: VY
      } : {}), {}, {
        height: pY,
        width: fY,
        name: QY.name,
        radius: QY.radius
      })
    }

    function wY(YY) {
      return lY.createElement(GY.e, mY({
        shapeType: "rectangle",
        propTransformer: hY,
        activeClassName: "recharts-active-bar"
      }, YY))
    }
    var dY, gY = ["value", "background"];

    function zY(YY) {
      return zY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, zY(YY)
    }

    function iY(YY, QY) {
      if (null == YY) return {};
      var bY, lY, HY = function(YY, QY) {
        if (null == YY) return {};
        var bY = {};
        for (var lY in YY)
          if (Object.prototype.hasOwnProperty.call(YY, lY)) {
            if (QY.indexOf(lY) >= 0) continue;
            bY[lY] = YY[lY]
          } return bY
      }(YY, QY);
      if (Object.getOwnPropertySymbols) {
        var vY = Object.getOwnPropertySymbols(YY);
        for (lY = 0; lY < vY.length; lY++) bY = vY[lY], QY.indexOf(bY) >= 0 || Object.prototype.propertyIsEnumerable.call(YY, bY) && (HY[bY] = YY[bY])
      }
      return HY
    }

    function uY() {
      return uY = Object.assign ? Object.assign.bind() : function(YY) {
        for (var QY = 1; QY < arguments.length; QY++) {
          var bY = arguments[QY];
          for (var lY in bY) Object.prototype.hasOwnProperty.call(bY, lY) && (YY[lY] = bY[lY])
        }
        return YY
      }, uY.apply(this, arguments)
    }

    function OY(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function WY(YY) {
      for (var QY = 1; QY < arguments.length; QY++) {
        var bY = null != arguments[QY] ? arguments[QY] : {};
        QY % 2 ? OY(Object(bY), !0).forEach((function(QY) {
          sY(YY, QY, bY[QY])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : OY(Object(bY)).forEach((function(QY) {
          Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
        }))
      }
      return YY
    }

    function tY(YY, QY) {
      for (var bY = 0; bY < QY.length; bY++) {
        var lY = QY[bY];
        lY.enumerable = lY.enumerable || !1, lY.configurable = !0, "value" in lY && (lY.writable = !0), Object.defineProperty(YY, nY(lY.key), lY)
      }
    }

    function EY(YY, QY, bY) {
      return QY = NY(QY),
        function(YY, QY) {
          if (QY && ("object" === zY(QY) || "function" === typeof QY)) return QY;
          if (void 0 !== QY) throw new TypeError("Derived constructors may only return object or undefined");
          return function(YY) {
            if (void 0 === YY) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return YY
          }(YY)
        }(YY, UY() ? Reflect.construct(QY, bY || [], NY(YY).constructor) : QY.apply(YY, bY))
    }

    function UY() {
      try {
        var YY = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (YY) {}
      return (UY = function() {
        return !!YY
      })()
    }

    function NY(YY) {
      return NY = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(YY) {
        return YY.__proto__ || Object.getPrototypeOf(YY)
      }, NY(YY)
    }

    function IY(YY, QY) {
      return IY = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(YY, QY) {
        return YY.__proto__ = QY, YY
      }, IY(YY, QY)
    }

    function sY(YY, QY, bY) {
      return (QY = nY(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }

    function nY(YY) {
      var QY = function(YY, QY) {
        if ("object" != zY(YY) || !YY) return YY;
        var bY = YY[Symbol.toPrimitive];
        if (void 0 !== bY) {
          var lY = bY.call(YY, QY || "default");
          if ("object" != zY(lY)) return lY;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === QY ? String : Number)(YY)
      }(YY, "string");
      return "symbol" == zY(QY) ? QY : QY + ""
    }
    var MY = function(YY) {
      function QY() {
        var YY;
        ! function(YY, QY) {
          if (!(YY instanceof QY)) throw new TypeError("Cannot call a class as a function")
        }(this, QY);
        for (var bY = arguments.length, lY = new Array(bY), HY = 0; HY < bY; HY++) lY[HY] = arguments[HY];
        return sY(YY = EY(this, QY, [].concat(lY)), "state", {
          isAnimationFinished: !1
        }), sY(YY, "id", (0, oY.G)("recharts-bar-")), sY(YY, "handleAnimationEnd", (function() {
          var QY = YY.props.onAnimationEnd;
          YY.setState({
            isAnimationFinished: !0
          }), QY && QY()
        })), sY(YY, "handleAnimationStart", (function() {
          var QY = YY.props.onAnimationStart;
          YY.setState({
            isAnimationFinished: !1
          }), QY && QY()
        })), YY
      }
      return function(YY, QY) {
        if ("function" !== typeof QY && null !== QY) throw new TypeError("Super expression must either be null or a function");
        YY.prototype = Object.create(QY && QY.prototype, {
          constructor: {
            value: YY,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(YY, "prototype", {
          writable: !1
        }), QY && IY(YY, QY)
      }(QY, YY), bY = QY, qY = [{
        key: "renderRectanglesStatically",
        value: function(YY) {
          var QY = this,
            bY = this.props,
            HY = bY.shape,
            vY = bY.dataKey,
            qY = bY.activeIndex,
            BY = bY.activeBar,
            VY = (0, FY.e)(this.props, !1);
          return YY && YY.map((function(YY, bY) {
            var yY = bY === qY,
              ZY = yY ? BY : HY,
              fY = WY(WY(WY({}, VY), YY), {}, {
                isActive: yY,
                option: ZY,
                index: bY,
                dataKey: vY,
                onAnimationStart: QY.handleAnimationStart,
                onAnimationEnd: QY.handleAnimationEnd
              });
            return lY.createElement(pY.c, uY({
              className: "recharts-bar-rectangle"
            }, (0, eY.o)(QY.props, YY, bY), {
              key: "rectangle-".concat(null === YY || void 0 === YY ? void 0 : YY.x, "-").concat(null === YY || void 0 === YY ? void 0 : YY.y, "-").concat(null === YY || void 0 === YY ? void 0 : YY.value, "-").concat(bY)
            }), lY.createElement(wY, fY))
          }))
        }
      }, {
        key: "renderRectanglesWithAnimation",
        value: function() {
          var YY = this,
            QY = this.props,
            bY = QY.data,
            HY = QY.layout,
            qY = QY.isAnimationActive,
            BY = QY.animationBegin,
            VY = QY.animationDuration,
            yY = QY.animationEasing,
            ZY = QY.animationId,
            fY = this.state.prevData;
          return lY.createElement(vY.b, {
            CZ: BY,
            duration: VY,
            isActive: qY,
            easing: yY,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "bar-".concat(ZY),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(QY) {
            var vY = QY.t,
              qY = bY.map((function(YY, QY) {
                var bY = fY && fY[QY];
                if (bY) {
                  var lY = (0, oY.t)(bY.x, YY.x),
                    qY = (0, oY.t)(bY.y, YY.y),
                    BY = (0, oY.t)(bY.width, YY.width),
                    VY = (0, oY.t)(bY.height, YY.height);
                  return WY(WY({}, YY), {}, {
                    x: lY(vY),
                    y: qY(vY),
                    width: BY(vY),
                    height: VY(vY)
                  })
                }
                if ("horizontal" === HY) {
                  var yY = (0, oY.t)(0, YY.height)(vY);
                  return WY(WY({}, YY), {}, {
                    y: YY.y + YY.height - yY,
                    height: yY
                  })
                }
                var pY = (0, oY.t)(0, YY.width)(vY);
                return WY(WY({}, YY), {}, {
                  width: pY
                })
              }));
            return lY.createElement(pY.c, null, YY.renderRectanglesStatically(qY))
          }))
        }
      }, {
        key: "renderRectangles",
        value: function() {
          var YY = this.props,
            QY = YY.data,
            bY = YY.isAnimationActive,
            lY = this.state.prevData;
          return !(bY && QY && QY.length) || lY && BY()(lY, QY) ? this.renderRectanglesStatically(QY) : this.renderRectanglesWithAnimation()
        }
      }, {
        key: "renderBackground",
        value: function() {
          var YY = this,
            QY = this.props,
            bY = QY.data,
            HY = QY.dataKey,
            vY = QY.activeIndex,
            qY = (0, FY.e)(this.props.background, !1);
          return bY.map((function(QY, bY) {
            QY.value;
            var BY = QY.background,
              VY = iY(QY, gY);
            if (!BY) return null;
            var yY = WY(WY(WY(WY(WY({}, VY), {}, {
              fill: "#eee"
            }, BY), qY), (0, eY.o)(YY.props, QY, bY)), {}, {
              onAnimationStart: YY.handleAnimationStart,
              onAnimationEnd: YY.handleAnimationEnd,
              dataKey: HY,
              index: bY,
              className: "recharts-bar-background-rectangle"
            });
            return lY.createElement(wY, uY({
              key: "background-bar-".concat(bY),
              option: YY.props.background,
              isActive: bY === vY
            }, yY))
          }))
        }
      }, {
        key: "renderErrorBar",
        value: function(YY, QY) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var bY = this.props,
            HY = bY.data,
            vY = bY.xAxis,
            qY = bY.yAxis,
            BY = bY.layout,
            VY = bY.children,
            yY = (0, FY.f)(VY, ZY.d);
          if (!yY) return null;
          var fY = "vertical" === BY ? HY[0].height / 2 : HY[0].width / 2,
            CY = function(YY, QY) {
              var bY = Array.isArray(YY.value) ? YY.value[1] : YY.value;
              return {
                x: YY.x,
                y: YY.y,
                value: bY,
                errorVal: (0, KY._)(YY, QY)
              }
            },
            oY = {
              clipPath: YY ? "url(#clipPath-".concat(QY, ")") : null
            };
          return lY.createElement(pY.c, oY, yY.map((function(YY) {
            return lY.cloneElement(YY, {
              key: "error-bar-".concat(QY, "-").concat(YY.props.dataKey),
              data: HY,
              xAxis: vY,
              yAxis: qY,
              layout: BY,
              offset: fY,
              dataPointFormatter: CY
            })
          })))
        }
      }, {
        key: "render",
        value: function() {
          var YY = this.props,
            QY = YY.hide,
            bY = YY.data,
            vY = YY.className,
            qY = YY.xAxis,
            BY = YY.yAxis,
            VY = YY.left,
            ZY = YY.top,
            fY = YY.width,
            oY = YY.height,
            FY = YY.isAnimationActive,
            xY = YY.background,
            KY = YY.id;
          if (QY || !bY || !bY.length) return null;
          var eY = this.state.isAnimationFinished,
            DY = (0, HY.d)("recharts-bar", vY),
            GY = qY && qY.allowDataOverflow,
            AY = BY && BY.allowDataOverflow,
            LY = GY || AY,
            mY = yY()(KY) ? this.id : KY;
          return lY.createElement(pY.c, {
            className: DY
          }, GY || AY ? lY.createElement("defs", null, lY.createElement("clipPath", {
            id: "clipPath-".concat(mY)
          }, lY.createElement("rect", {
            x: GY ? VY : VY - fY / 2,
            y: AY ? ZY : ZY - oY / 2,
            width: GY ? fY : 2 * fY,
            height: AY ? oY : 2 * oY
          }))) : null, lY.createElement(pY.c, {
            className: "recharts-bar-rectangles",
            clipPath: LY ? "url(#clipPath-".concat(mY, ")") : null
          }, xY ? this.renderBackground() : null, this.renderRectangles()), this.renderErrorBar(LY, mY), (!FY || eY) && CY.e.renderCallByParent(this.props, bY))
        }
      }], VY = [{
        key: "getDerivedStateFromProps",
        value: function(YY, QY) {
          return YY.animationId !== QY.prevAnimationId ? {
            prevAnimationId: YY.animationId,
            curData: YY.data,
            prevData: QY.curData
          } : YY.data !== QY.curData ? {
            curData: YY.data
          } : null
        }
      }], qY && tY(bY.prototype, qY), VY && tY(bY, VY), Object.defineProperty(bY, "prototype", {
        writable: !1
      }), bY;
      var bY, qY, VY
    }(lY.PureComponent);
    dY = MY, sY(MY, "displayName", "Bar"), sY(MY, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      legendType: "rect",
      minPointSize: 0,
      hide: !1,
      data: [],
      layout: "vertical",
      activeBar: !1,
      isAnimationActive: !xY.d.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "ease"
    }), sY(MY, "getComposedData", (function(YY) {
      var QY = YY.props,
        bY = YY.item,
        lY = YY.barPosition,
        HY = YY.bandSize,
        vY = YY.xAxis,
        qY = YY.yAxis,
        BY = YY.xAxisTicks,
        VY = YY.yAxisTicks,
        yY = YY.stackedData,
        pY = YY.dataStartIndex,
        ZY = YY.displayedData,
        CY = YY.offset,
        xY = (0, KY.j)(lY, bY);
      if (!xY) return null;
      var eY = QY.layout,
        GY = bY.type.defaultProps,
        AY = void 0 !== GY ? WY(WY({}, GY), bY.props) : bY.props,
        LY = AY.dataKey,
        mY = AY.children,
        PY = AY.minPointSize,
        rY = "horizontal" === eY ? qY : vY,
        jY = yY ? rY.scale.domain() : null,
        cY = (0, KY.w)({
          numericAxis: rY
        }),
        hY = (0, FY.f)(mY, fY.b),
        wY = ZY.map((function(YY, QY) {
          var lY, ZY, fY, CY, FY, GY;
          yY ? lY = (0, KY.rb)(yY[pY + QY], jY) : (lY = (0, KY._)(YY, LY), Array.isArray(lY) || (lY = [cY, lY]));
          var AY = function(YY) {
            var QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return function(bY, lY) {
              if ("number" === typeof YY) return YY;
              var HY = (0, oY.B)(bY) || (0, oY.v)(bY);
              return HY ? YY(bY, lY) : (HY || (0, DY.d)(!1), QY)
            }
          }(PY, dY.defaultProps.minPointSize)(lY[1], QY);
          if ("horizontal" === eY) {
            var mY, rY = [qY.scale(lY[0]), qY.scale(lY[1])],
              wY = rY[0],
              gY = rY[1];
            ZY = (0, KY.z)({
              axis: vY,
              ticks: BY,
              bandSize: HY,
              offset: xY.offset,
              entry: YY,
              index: QY
            }), fY = null !== (mY = null !== gY && void 0 !== gY ? gY : wY) && void 0 !== mY ? mY : void 0, CY = xY.size;
            var zY = wY - gY;
            if (FY = Number.isNaN(zY) ? 0 : zY, GY = {
                x: ZY,
                y: qY.y,
                width: CY,
                height: qY.height
              }, Math.abs(AY) > 0 && Math.abs(FY) < Math.abs(AY)) {
              var iY = (0, oY.F)(FY || AY) * (Math.abs(AY) - Math.abs(FY));
              fY -= iY, FY += iY
            }
          } else {
            var uY = [vY.scale(lY[0]), vY.scale(lY[1])],
              OY = uY[0],
              tY = uY[1];
            if (ZY = OY, fY = (0, KY.z)({
                axis: qY,
                ticks: VY,
                bandSize: HY,
                offset: xY.offset,
                entry: YY,
                index: QY
              }), CY = tY - OY, FY = xY.size, GY = {
                x: vY.x,
                y: fY,
                width: vY.width,
                height: FY
              }, Math.abs(AY) > 0 && Math.abs(CY) < Math.abs(AY)) CY += (0, oY.F)(CY || AY) * (Math.abs(AY) - Math.abs(CY))
          }
          return WY(WY(WY({}, YY), {}, {
            x: ZY,
            y: fY,
            width: CY,
            height: FY,
            value: yY ? lY : lY[1],
            payload: YY,
            background: GY
          }, hY && hY[QY] && hY[QY].props), {}, {
            tooltipPayload: [(0, KY.Y)(bY, YY)],
            tooltipPosition: {
              x: ZY + CY / 2,
              y: fY + FY / 2
            }
          })
        }));
      return WY({
        data: wY,
        layout: eY
      }, CY)
    }))
  },
  9139: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => zY
    });
    var lY = bY(64),
      HY = bY(7912),
      vY = bY.n(HY),
      qY = bY(7829),
      BY = bY.n(qY),
      VY = bY(7714),
      yY = bY(8095),
      pY = bY(8650),
      ZY = bY(8834),
      fY = bY(8943),
      CY = bY(7801),
      oY = bY(8104),
      FY = bY(8076),
      xY = bY(9148),
      KY = ["viewBox"],
      eY = ["viewBox"],
      DY = ["ticks"];

    function GY(YY) {
      return GY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, GY(YY)
    }

    function AY() {
      return AY = Object.assign ? Object.assign.bind() : function(YY) {
        for (var QY = 1; QY < arguments.length; QY++) {
          var bY = arguments[QY];
          for (var lY in bY) Object.prototype.hasOwnProperty.call(bY, lY) && (YY[lY] = bY[lY])
        }
        return YY
      }, AY.apply(this, arguments)
    }

    function LY(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function mY(YY) {
      for (var QY = 1; QY < arguments.length; QY++) {
        var bY = null != arguments[QY] ? arguments[QY] : {};
        QY % 2 ? LY(Object(bY), !0).forEach((function(QY) {
          dY(YY, QY, bY[QY])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : LY(Object(bY)).forEach((function(QY) {
          Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
        }))
      }
      return YY
    }

    function PY(YY, QY) {
      if (null == YY) return {};
      var bY, lY, HY = function(YY, QY) {
        if (null == YY) return {};
        var bY = {};
        for (var lY in YY)
          if (Object.prototype.hasOwnProperty.call(YY, lY)) {
            if (QY.indexOf(lY) >= 0) continue;
            bY[lY] = YY[lY]
          } return bY
      }(YY, QY);
      if (Object.getOwnPropertySymbols) {
        var vY = Object.getOwnPropertySymbols(YY);
        for (lY = 0; lY < vY.length; lY++) bY = vY[lY], QY.indexOf(bY) >= 0 || Object.prototype.propertyIsEnumerable.call(YY, bY) && (HY[bY] = YY[bY])
      }
      return HY
    }

    function rY(YY, QY) {
      for (var bY = 0; bY < QY.length; bY++) {
        var lY = QY[bY];
        lY.enumerable = lY.enumerable || !1, lY.configurable = !0, "value" in lY && (lY.writable = !0), Object.defineProperty(YY, gY(lY.key), lY)
      }
    }

    function jY(YY, QY, bY) {
      return QY = hY(QY),
        function(YY, QY) {
          if (QY && ("object" === GY(QY) || "function" === typeof QY)) return QY;
          if (void 0 !== QY) throw new TypeError("Derived constructors may only return object or undefined");
          return function(YY) {
            if (void 0 === YY) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return YY
          }(YY)
        }(YY, cY() ? Reflect.construct(QY, bY || [], hY(YY).constructor) : QY.apply(YY, bY))
    }

    function cY() {
      try {
        var YY = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (YY) {}
      return (cY = function() {
        return !!YY
      })()
    }

    function hY(YY) {
      return hY = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(YY) {
        return YY.__proto__ || Object.getPrototypeOf(YY)
      }, hY(YY)
    }

    function wY(YY, QY) {
      return wY = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(YY, QY) {
        return YY.__proto__ = QY, YY
      }, wY(YY, QY)
    }

    function dY(YY, QY, bY) {
      return (QY = gY(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }

    function gY(YY) {
      var QY = function(YY, QY) {
        if ("object" != GY(YY) || !YY) return YY;
        var bY = YY[Symbol.toPrimitive];
        if (void 0 !== bY) {
          var lY = bY.call(YY, QY || "default");
          if ("object" != GY(lY)) return lY;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === QY ? String : Number)(YY)
      }(YY, "string");
      return "symbol" == GY(QY) ? QY : QY + ""
    }
    var zY = function(YY) {
      function QY(YY) {
        var bY;
        return function(YY, QY) {
          if (!(YY instanceof QY)) throw new TypeError("Cannot call a class as a function")
        }(this, QY), (bY = jY(this, QY, [YY])).state = {
          fontSize: "",
          letterSpacing: ""
        }, bY
      }
      return function(YY, QY) {
        if ("function" !== typeof QY && null !== QY) throw new TypeError("Super expression must either be null or a function");
        YY.prototype = Object.create(QY && QY.prototype, {
          constructor: {
            value: YY,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(YY, "prototype", {
          writable: !1
        }), QY && wY(YY, QY)
      }(QY, YY), bY = QY, qY = [{
        key: "renderTickItem",
        value: function(YY, QY, bY) {
          var HY = (0, VY.d)(QY.className, "recharts-cartesian-axis-tick-value");
          return lY.isValidElement(YY) ? lY.cloneElement(YY, mY(mY({}, QY), {}, {
            className: HY
          })) : vY()(YY) ? YY(mY(mY({}, QY), {}, {
            className: HY
          })) : lY.createElement(ZY.d, AY({}, QY, {
            className: "recharts-cartesian-axis-tick-value"
          }), bY)
        }
      }], (HY = [{
        key: "shouldComponentUpdate",
        value: function(YY, QY) {
          var bY = YY.viewBox,
            lY = PY(YY, KY),
            HY = this.props,
            vY = HY.viewBox,
            qY = PY(HY, eY);
          return !(0, yY.e)(bY, vY) || !(0, yY.e)(lY, qY) || !(0, yY.e)(QY, this.state)
        }
      }, {
        key: "componentDidMount",
        value: function() {
          var YY = this.layerReference;
          if (YY) {
            var QY = YY.getElementsByClassName("recharts-cartesian-axis-tick-value")[0];
            QY && this.setState({
              fontSize: window.getComputedStyle(QY).fontSize,
              letterSpacing: window.getComputedStyle(QY).letterSpacing
            })
          }
        }
      }, {
        key: "getTickLineCoord",
        value: function(YY) {
          var QY, bY, lY, HY, vY, qY, BY = this.props,
            VY = BY.x,
            yY = BY.y,
            pY = BY.width,
            ZY = BY.height,
            fY = BY.orientation,
            oY = BY.tickSize,
            FY = BY.mirror,
            xY = BY.tickMargin,
            KY = FY ? -1 : 1,
            eY = YY.tickSize || oY,
            DY = (0, CY.B)(YY.tickCoord) ? YY.tickCoord : YY.coordinate;
          switch (fY) {
            case "top":
              QY = bY = YY.coordinate, qY = (lY = (HY = yY + +!FY * ZY) - KY * eY) - KY * xY, vY = DY;
              break;
            case "left":
              lY = HY = YY.coordinate, vY = (QY = (bY = VY + +!FY * pY) - KY * eY) - KY * xY, qY = DY;
              break;
            case "right":
              lY = HY = YY.coordinate, vY = (QY = (bY = VY + +FY * pY) + KY * eY) + KY * xY, qY = DY;
              break;
            default:
              QY = bY = YY.coordinate, qY = (lY = (HY = yY + +FY * ZY) + KY * eY) + KY * xY, vY = DY
          }
          return {
            line: {
              x1: QY,
              y1: lY,
              x2: bY,
              y2: HY
            },
            AZ: {
              x: vY,
              y: qY
            }
          }
        }
      }, {
        key: "getTickTextAnchor",
        value: function() {
          var YY, QY = this.props,
            bY = QY.orientation,
            lY = QY.mirror;
          switch (bY) {
            case "left":
              YY = lY ? "start" : "end";
              break;
            case "right":
              YY = lY ? "end" : "start";
              break;
            default:
              YY = "middle"
          }
          return YY
        }
      }, {
        key: "getTickVerticalAnchor",
        value: function() {
          var YY = this.props,
            QY = YY.orientation,
            bY = YY.mirror,
            lY = "end";
          switch (QY) {
            case "left":
            case "right":
              lY = "middle";
              break;
            case "top":
              lY = bY ? "start" : "end";
              break;
            default:
              lY = bY ? "end" : "start"
          }
          return lY
        }
      }, {
        key: "renderAxisLine",
        value: function() {
          var YY = this.props,
            QY = YY.x,
            bY = YY.y,
            HY = YY.width,
            vY = YY.height,
            qY = YY.orientation,
            yY = YY.mirror,
            pY = YY.axisLine,
            ZY = mY(mY(mY({}, (0, FY.e)(this.props, !1)), (0, FY.e)(pY, !1)), {}, {
              fill: "none"
            });
          if ("top" === qY || "bottom" === qY) {
            var fY = +("top" === qY && !yY || "bottom" === qY && yY);
            ZY = mY(mY({}, ZY), {}, {
              x1: QY,
              y1: bY + fY * vY,
              x2: QY + HY,
              y2: bY + fY * vY
            })
          } else {
            var CY = +("left" === qY && !yY || "right" === qY && yY);
            ZY = mY(mY({}, ZY), {}, {
              x1: QY + CY * HY,
              y1: bY,
              x2: QY + CY * HY,
              y2: bY + vY
            })
          }
          return lY.createElement("line", AY({}, ZY, {
            className: (0, VY.d)("recharts-cartesian-axis-line", BY()(pY, "className"))
          }))
        }
      }, {
        key: "renderTicks",
        value: function(YY, bY, HY) {
          var qY = this,
            yY = this.props,
            ZY = yY.tickLine,
            fY = yY.stroke,
            CY = yY.AZ,
            KY = yY.tickFormatter,
            eY = yY.unit,
            DY = (0, xY.c)(mY(mY({}, this.props), {}, {
              ticks: YY
            }), bY, HY),
            GY = this.getTickTextAnchor(),
            LY = this.getTickVerticalAnchor(),
            PY = (0, FY.e)(this.props, !1),
            rY = (0, FY.e)(CY, !1),
            jY = mY(mY({}, PY), {}, {
              fill: "none"
            }, (0, FY.e)(ZY, !1)),
            cY = DY.map((function(YY, bY) {
              var HY = qY.getTickLineCoord(YY),
                yY = HY.line,
                FY = HY.AZ,
                xY = mY(mY(mY(mY({
                  textAnchor: GY,
                  verticalAnchor: LY
                }, PY), {}, {
                  stroke: "none",
                  fill: fY
                }, rY), FY), {}, {
                  index: bY,
                  payload: YY,
                  visibleTicksCount: DY.length,
                  tickFormatter: KY
                });
              return lY.createElement(pY.c, AY({
                className: "recharts-cartesian-axis-tick",
                key: "tick-".concat(YY.value, "-").concat(YY.coordinate, "-").concat(YY.tickCoord)
              }, (0, oY.o)(qY.props, YY, bY)), ZY && lY.createElement("line", AY({}, jY, yY, {
                className: (0, VY.d)("recharts-cartesian-axis-tick-line", BY()(ZY, "className"))
              })), CY && QY.renderTickItem(CY, xY, "".concat(vY()(KY) ? KY(YY.value, bY) : YY.value).concat(eY || "")))
            }));
          return lY.createElement("g", {
            className: "recharts-cartesian-axis-ticks"
          }, cY)
        }
      }, {
        key: "render",
        value: function() {
          var YY = this,
            QY = this.props,
            bY = QY.axisLine,
            HY = QY.width,
            qY = QY.height,
            BY = QY.ticksGenerator,
            yY = QY.className;
          if (QY.hide) return null;
          var ZY = this.props,
            CY = ZY.ticks,
            oY = PY(ZY, DY),
            FY = CY;
          return vY()(BY) && (FY = CY && CY.length > 0 ? BY(this.props) : BY(oY)), HY <= 0 || qY <= 0 || !FY || !FY.length ? null : lY.createElement(pY.c, {
            className: (0, VY.d)("recharts-cartesian-axis", yY),
            ref: function(QY) {
              YY.layerReference = QY
            }
          }, bY && this.renderAxisLine(), this.renderTicks(FY, this.state.fontSize, this.state.letterSpacing), fY.c.renderCallByParent(this.props))
        }
      }]) && rY(bY.prototype, HY), qY && rY(bY, qY), Object.defineProperty(bY, "prototype", {
        writable: !1
      }), bY;
      var bY, HY, qY
    }(lY.Component);
    dY(zY, "displayName", "CartesianAxis"), dY(zY, "defaultProps", {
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
      AZ: !0,
      mirror: !1,
      minTickGap: 5,
      tickSize: 6,
      tickMargin: 2,
      interval: "preserveEnd"
    })
  },
  9158: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => dY
    });
    var lY = bY(64),
      HY = bY(7912),
      vY = bY.n(HY),
      qY = bY(8073),
      BY = bY(7801),
      VY = bY(8076),
      yY = bY(8842),
      pY = bY(9148),
      ZY = bY(9139),
      fY = bY(9086),
      CY = ["x1", "y1", "x2", "y2", "key"],
      oY = ["offset"];

    function FY(YY) {
      return FY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, FY(YY)
    }

    function xY(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function KY(YY) {
      for (var QY = 1; QY < arguments.length; QY++) {
        var bY = null != arguments[QY] ? arguments[QY] : {};
        QY % 2 ? xY(Object(bY), !0).forEach((function(QY) {
          eY(YY, QY, bY[QY])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : xY(Object(bY)).forEach((function(QY) {
          Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
        }))
      }
      return YY
    }

    function eY(YY, QY, bY) {
      return (QY = function(YY) {
        var QY = function(YY, QY) {
          if ("object" != FY(YY) || !YY) return YY;
          var bY = YY[Symbol.toPrimitive];
          if (void 0 !== bY) {
            var lY = bY.call(YY, QY || "default");
            if ("object" != FY(lY)) return lY;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === QY ? String : Number)(YY)
        }(YY, "string");
        return "symbol" == FY(QY) ? QY : QY + ""
      }(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }

    function DY() {
      return DY = Object.assign ? Object.assign.bind() : function(YY) {
        for (var QY = 1; QY < arguments.length; QY++) {
          var bY = arguments[QY];
          for (var lY in bY) Object.prototype.hasOwnProperty.call(bY, lY) && (YY[lY] = bY[lY])
        }
        return YY
      }, DY.apply(this, arguments)
    }

    function GY(YY, QY) {
      if (null == YY) return {};
      var bY, lY, HY = function(YY, QY) {
        if (null == YY) return {};
        var bY = {};
        for (var lY in YY)
          if (Object.prototype.hasOwnProperty.call(YY, lY)) {
            if (QY.indexOf(lY) >= 0) continue;
            bY[lY] = YY[lY]
          } return bY
      }(YY, QY);
      if (Object.getOwnPropertySymbols) {
        var vY = Object.getOwnPropertySymbols(YY);
        for (lY = 0; lY < vY.length; lY++) bY = vY[lY], QY.indexOf(bY) >= 0 || Object.prototype.propertyIsEnumerable.call(YY, bY) && (HY[bY] = YY[bY])
      }
      return HY
    }
    var AY = function(YY) {
      var QY = YY.fill;
      if (!QY || "none" === QY) return null;
      var bY = YY.fillOpacity,
        HY = YY.x,
        vY = YY.y,
        qY = YY.width,
        BY = YY.height,
        VY = YY.ry;
      return lY.createElement("rect", {
        x: HY,
        y: vY,
        ry: VY,
        width: qY,
        height: BY,
        stroke: "none",
        fill: QY,
        fillOpacity: bY,
        className: "recharts-cartesian-grid-bg"
      })
    };

    function LY(YY, QY) {
      var bY;
      if (lY.isValidElement(YY)) bY = lY.cloneElement(YY, QY);
      else if (vY()(YY)) bY = YY(QY);
      else {
        var HY = QY.x1,
          qY = QY.y1,
          BY = QY.x2,
          yY = QY.y2,
          pY = QY.key,
          ZY = GY(QY, CY),
          fY = (0, VY.e)(ZY, !1),
          FY = (fY.offset, GY(fY, oY));
        bY = lY.createElement("line", DY({}, FY, {
          x1: HY,
          y1: qY,
          x2: BY,
          y2: yY,
          fill: "none",
          key: pY
        }))
      }
      return bY
    }

    function mY(YY) {
      var QY = YY.x,
        bY = YY.width,
        HY = YY.horizontal,
        vY = void 0 === HY || HY,
        qY = YY.horizontalPoints;
      if (!vY || !qY || !qY.length) return null;
      var BY = qY.map((function(lY, HY) {
        var qY = KY(KY({}, YY), {}, {
          x1: QY,
          y1: lY,
          x2: QY + bY,
          y2: lY,
          key: "line-".concat(HY),
          index: HY
        });
        return LY(vY, qY)
      }));
      return lY.createElement("g", {
        className: "recharts-cartesian-grid-horizontal"
      }, BY)
    }

    function PY(YY) {
      var QY = YY.y,
        bY = YY.height,
        HY = YY.vertical,
        vY = void 0 === HY || HY,
        qY = YY.verticalPoints;
      if (!vY || !qY || !qY.length) return null;
      var BY = qY.map((function(lY, HY) {
        var qY = KY(KY({}, YY), {}, {
          x1: lY,
          y1: QY,
          x2: lY,
          y2: QY + bY,
          key: "line-".concat(HY),
          index: HY
        });
        return LY(vY, qY)
      }));
      return lY.createElement("g", {
        className: "recharts-cartesian-grid-vertical"
      }, BY)
    }

    function rY(YY) {
      var QY = YY.horizontalFill,
        bY = YY.fillOpacity,
        HY = YY.x,
        vY = YY.y,
        qY = YY.width,
        BY = YY.height,
        VY = YY.horizontalPoints,
        yY = YY.horizontal;
      if (!(void 0 === yY || yY) || !QY || !QY.length) return null;
      var pY = VY.map((function(YY) {
        return Math.round(YY + vY - vY)
      })).sort((function(YY, QY) {
        return YY - QY
      }));
      vY !== pY[0] && pY.unshift(0);
      var ZY = pY.map((function(YY, VY) {
        var yY = !pY[VY + 1] ? vY + BY - YY : pY[VY + 1] - YY;
        if (yY <= 0) return null;
        var ZY = VY % QY.length;
        return lY.createElement("rect", {
          key: "react-".concat(VY),
          y: YY,
          x: HY,
          height: yY,
          width: qY,
          stroke: "none",
          fill: QY[ZY],
          fillOpacity: bY,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return lY.createElement("g", {
        className: "recharts-cartesian-gridstripes-horizontal"
      }, ZY)
    }

    function jY(YY) {
      var QY = YY.vertical,
        bY = void 0 === QY || QY,
        HY = YY.verticalFill,
        vY = YY.fillOpacity,
        qY = YY.x,
        BY = YY.y,
        VY = YY.width,
        yY = YY.height,
        pY = YY.verticalPoints;
      if (!bY || !HY || !HY.length) return null;
      var ZY = pY.map((function(YY) {
        return Math.round(YY + qY - qY)
      })).sort((function(YY, QY) {
        return YY - QY
      }));
      qY !== ZY[0] && ZY.unshift(0);
      var fY = ZY.map((function(YY, QY) {
        var bY = !ZY[QY + 1] ? qY + VY - YY : ZY[QY + 1] - YY;
        if (bY <= 0) return null;
        var pY = QY % HY.length;
        return lY.createElement("rect", {
          key: "react-".concat(QY),
          x: YY,
          y: BY,
          width: bY,
          height: yY,
          stroke: "none",
          fill: HY[pY],
          fillOpacity: vY,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return lY.createElement("g", {
        className: "recharts-cartesian-gridstripes-vertical"
      }, fY)
    }
    var cY = function(YY, QY) {
        var bY = YY.xAxis,
          lY = YY.width,
          HY = YY.height,
          vY = YY.offset;
        return (0, yY.E)((0, pY.c)(KY(KY(KY({}, ZY.e.defaultProps), bY), {}, {
          ticks: (0, yY.S)(bY, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: lY,
            height: HY
          }
        })), vY.left, vY.left + vY.width, QY)
      },
      hY = function(YY, QY) {
        var bY = YY.yAxis,
          lY = YY.width,
          HY = YY.height,
          vY = YY.offset;
        return (0, yY.E)((0, pY.c)(KY(KY(KY({}, ZY.e.defaultProps), bY), {}, {
          ticks: (0, yY.S)(bY, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: lY,
            height: HY
          }
        })), vY.top, vY.top + vY.height, QY)
      },
      wY = {
        horizontal: !0,
        vertical: !0,
        horizontalPoints: [],
        verticalPoints: [],
        stroke: "#ccc",
        fill: "none",
        verticalFill: [],
        horizontalFill: []
      };

    function dY(YY) {
      var QY, bY, HY, VY, yY, pY, ZY = (0, fY.n)(),
        CY = (0, fY.j)(),
        oY = (0, fY.r)(),
        xY = KY(KY({}, YY), {}, {
          stroke: null !== (QY = YY.stroke) && void 0 !== QY ? QY : wY.stroke,
          fill: null !== (bY = YY.fill) && void 0 !== bY ? bY : wY.fill,
          horizontal: null !== (HY = YY.horizontal) && void 0 !== HY ? HY : wY.horizontal,
          horizontalFill: null !== (VY = YY.horizontalFill) && void 0 !== VY ? VY : wY.horizontalFill,
          vertical: null !== (yY = YY.vertical) && void 0 !== yY ? yY : wY.vertical,
          verticalFill: null !== (pY = YY.verticalFill) && void 0 !== pY ? pY : wY.verticalFill,
          x: (0, BY.B)(YY.x) ? YY.x : oY.left,
          y: (0, BY.B)(YY.y) ? YY.y : oY.top,
          width: (0, BY.B)(YY.width) ? YY.width : oY.width,
          height: (0, BY.B)(YY.height) ? YY.height : oY.height
        }),
        eY = xY.x,
        GY = xY.y,
        LY = xY.width,
        dY = xY.height,
        gY = xY.syncWithTicks,
        zY = xY.horizontalValues,
        iY = xY.verticalValues,
        uY = (0, fY.g)(),
        OY = (0, fY.F)();
      if (!(0, BY.B)(LY) || LY <= 0 || !(0, BY.B)(dY) || dY <= 0 || !(0, BY.B)(eY) || eY !== +eY || !(0, BY.B)(GY) || GY !== +GY) return null;
      var WY = xY.verticalCoordinatesGenerator || cY,
        tY = xY.horizontalCoordinatesGenerator || hY,
        EY = xY.horizontalPoints,
        UY = xY.verticalPoints;
      if ((!EY || !EY.length) && vY()(tY)) {
        var NY = zY && zY.length,
          IY = tY({
            yAxis: OY ? KY(KY({}, OY), {}, {
              ticks: NY ? zY : OY.ticks
            }) : void 0,
            width: ZY,
            height: CY,
            offset: oY
          }, !!NY || gY);
        (0, qY.b)(Array.isArray(IY), "horizontalCoordinatesGenerator should return Array but instead it returned [".concat(FY(IY), "]")), Array.isArray(IY) && (EY = IY)
      }
      if ((!UY || !UY.length) && vY()(WY)) {
        var sY = iY && iY.length,
          nY = WY({
            xAxis: uY ? KY(KY({}, uY), {}, {
              ticks: sY ? iY : uY.ticks
            }) : void 0,
            width: ZY,
            height: CY,
            offset: oY
          }, !!sY || gY);
        (0, qY.b)(Array.isArray(nY), "verticalCoordinatesGenerator should return Array but instead it returned [".concat(FY(nY), "]")), Array.isArray(nY) && (UY = nY)
      }
      return lY.createElement("g", {
        className: "recharts-cartesian-grid"
      }, lY.createElement(AY, {
        fill: xY.fill,
        fillOpacity: xY.fillOpacity,
        x: xY.x,
        y: xY.y,
        width: xY.width,
        height: xY.height,
        ry: xY.ry
      }), lY.createElement(mY, DY({}, xY, {
        offset: oY,
        horizontalPoints: EY,
        xAxis: uY,
        yAxis: OY
      })), lY.createElement(PY, DY({}, xY, {
        offset: oY,
        verticalPoints: UY,
        xAxis: uY,
        yAxis: OY
      })), lY.createElement(rY, DY({}, xY, {
        horizontalPoints: EY
      })), lY.createElement(jY, DY({}, xY, {
        verticalPoints: UY
      })))
    }
    dY.displayName = "CartesianGrid"
  },
  8923: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => GY
    });
    var lY = bY(64),
      HY = bY(8640),
      vY = bY(8650),
      qY = bY(8076),
      BY = ["offset", "layout", "width", "dataKey", "data", "dataPointFormatter", "xAxis", "yAxis"];

    function VY(YY) {
      return VY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, VY(YY)
    }

    function yY() {
      return yY = Object.assign ? Object.assign.bind() : function(YY) {
        for (var QY = 1; QY < arguments.length; QY++) {
          var bY = arguments[QY];
          for (var lY in bY) Object.prototype.hasOwnProperty.call(bY, lY) && (YY[lY] = bY[lY])
        }
        return YY
      }, yY.apply(this, arguments)
    }

    function pY(YY, QY) {
      return function(YY) {
        if (Array.isArray(YY)) return YY
      }(YY) || function(YY, QY) {
        var bY = null == YY ? null : "undefined" != typeof Symbol && YY[Symbol.iterator] || YY["@@iterator"];
        if (null != bY) {
          var lY, HY, vY, qY, BY = [],
            VY = !0,
            yY = !1;
          try {
            if (vY = (bY = bY.call(YY)).next, 0 === QY) {
              if (Object(bY) !== bY) return;
              VY = !1
            } else
              for (; !(VY = (lY = vY.call(bY)).done) && (BY.push(lY.value), BY.length !== QY); VY = !0);
          } catch (YY) {
            yY = !0, HY = YY
          } finally {
            try {
              if (!VY && null != bY.return && (qY = bY.return(), Object(qY) !== qY)) return
            } finally {
              if (yY) throw HY
            }
          }
          return BY
        }
      }(YY, QY) || function(YY, QY) {
        if (!YY) return;
        if ("string" === typeof YY) return ZY(YY, QY);
        var bY = Object.prototype.toString.call(YY).slice(8, -1);
        "Object" === bY && YY.constructor && (bY = YY.constructor.name);
        if ("Map" === bY || "Set" === bY) return Array.from(YY);
        if ("Arguments" === bY || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(bY)) return ZY(YY, QY)
      }(YY, QY) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ZY(YY, QY) {
      (null == QY || QY > YY.length) && (QY = YY.length);
      for (var bY = 0, lY = new Array(QY); bY < QY; bY++) lY[bY] = YY[bY];
      return lY
    }

    function fY(YY, QY) {
      if (null == YY) return {};
      var bY, lY, HY = function(YY, QY) {
        if (null == YY) return {};
        var bY = {};
        for (var lY in YY)
          if (Object.prototype.hasOwnProperty.call(YY, lY)) {
            if (QY.indexOf(lY) >= 0) continue;
            bY[lY] = YY[lY]
          } return bY
      }(YY, QY);
      if (Object.getOwnPropertySymbols) {
        var vY = Object.getOwnPropertySymbols(YY);
        for (lY = 0; lY < vY.length; lY++) bY = vY[lY], QY.indexOf(bY) >= 0 || Object.prototype.propertyIsEnumerable.call(YY, bY) && (HY[bY] = YY[bY])
      }
      return HY
    }

    function CY(YY, QY) {
      for (var bY = 0; bY < QY.length; bY++) {
        var lY = QY[bY];
        lY.enumerable = lY.enumerable || !1, lY.configurable = !0, "value" in lY && (lY.writable = !0), Object.defineProperty(YY, DY(lY.key), lY)
      }
    }

    function oY(YY, QY, bY) {
      return QY = xY(QY),
        function(YY, QY) {
          if (QY && ("object" === VY(QY) || "function" === typeof QY)) return QY;
          if (void 0 !== QY) throw new TypeError("Derived constructors may only return object or undefined");
          return function(YY) {
            if (void 0 === YY) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return YY
          }(YY)
        }(YY, FY() ? Reflect.construct(QY, bY || [], xY(YY).constructor) : QY.apply(YY, bY))
    }

    function FY() {
      try {
        var YY = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (YY) {}
      return (FY = function() {
        return !!YY
      })()
    }

    function xY(YY) {
      return xY = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(YY) {
        return YY.__proto__ || Object.getPrototypeOf(YY)
      }, xY(YY)
    }

    function KY(YY, QY) {
      return KY = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(YY, QY) {
        return YY.__proto__ = QY, YY
      }, KY(YY, QY)
    }

    function eY(YY, QY, bY) {
      return (QY = DY(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }

    function DY(YY) {
      var QY = function(YY, QY) {
        if ("object" != VY(YY) || !YY) return YY;
        var bY = YY[Symbol.toPrimitive];
        if (void 0 !== bY) {
          var lY = bY.call(YY, QY || "default");
          if ("object" != VY(lY)) return lY;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === QY ? String : Number)(YY)
      }(YY, "string");
      return "symbol" == VY(QY) ? QY : QY + ""
    }
    var GY = function(YY) {
      function QY() {
        return function(YY, QY) {
          if (!(YY instanceof QY)) throw new TypeError("Cannot call a class as a function")
        }(this, QY), oY(this, QY, arguments)
      }
      return function(YY, QY) {
        if ("function" !== typeof QY && null !== QY) throw new TypeError("Super expression must either be null or a function");
        YY.prototype = Object.create(QY && QY.prototype, {
          constructor: {
            value: YY,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(YY, "prototype", {
          writable: !1
        }), QY && KY(YY, QY)
      }(QY, YY), bY = QY, (VY = [{
        key: "render",
        value: function() {
          var YY = this.props,
            QY = YY.offset,
            bY = YY.layout,
            VY = YY.width,
            ZY = YY.dataKey,
            CY = YY.data,
            oY = YY.dataPointFormatter,
            FY = YY.xAxis,
            xY = YY.yAxis,
            KY = fY(YY, BY),
            eY = (0, qY.e)(KY, !1);
          "x" === this.props.direction && "number" !== FY.type && (0, HY.d)(!1);
          var DY = CY.map((function(YY) {
            var HY = oY(YY, ZY),
              qY = HY.x,
              BY = HY.y,
              fY = HY.value,
              CY = HY.errorVal;
            if (!CY) return null;
            var KY, DY, GY = [];
            if (Array.isArray(CY)) {
              var AY = pY(CY, 2);
              KY = AY[0], DY = AY[1]
            } else KY = DY = CY;
            if ("vertical" === bY) {
              var LY = FY.scale,
                mY = BY + QY,
                PY = mY + VY,
                rY = mY - VY,
                jY = LY(fY - KY),
                cY = LY(fY + DY);
              GY.push({
                x1: cY,
                y1: PY,
                x2: cY,
                y2: rY
              }), GY.push({
                x1: jY,
                y1: mY,
                x2: cY,
                y2: mY
              }), GY.push({
                x1: jY,
                y1: PY,
                x2: jY,
                y2: rY
              })
            } else if ("horizontal" === bY) {
              var hY = xY.scale,
                wY = qY + QY,
                dY = wY - VY,
                gY = wY + VY,
                zY = hY(fY - KY),
                iY = hY(fY + DY);
              GY.push({
                x1: dY,
                y1: iY,
                x2: gY,
                y2: iY
              }), GY.push({
                x1: wY,
                y1: zY,
                x2: wY,
                y2: iY
              }), GY.push({
                x1: dY,
                y1: zY,
                x2: gY,
                y2: zY
              })
            }
            return lY.createElement(vY.c, yY({
              className: "recharts-errorBar",
              key: "bar-".concat(GY.map((function(YY) {
                return "".concat(YY.x1, "-").concat(YY.x2, "-").concat(YY.y1, "-").concat(YY.y2)
              })))
            }, eY), GY.map((function(YY) {
              return lY.createElement("line", yY({}, YY, {
                key: "line-".concat(YY.x1, "-").concat(YY.x2, "-").concat(YY.y1, "-").concat(YY.y2)
              }))
            })))
          }));
          return lY.createElement(vY.c, {
            className: "recharts-errorBars"
          }, DY)
        }
      }]) && CY(bY.prototype, VY), ZY && CY(bY, ZY), Object.defineProperty(bY, "prototype", {
        writable: !1
      }), bY;
      var bY, VY, ZY
    }(lY.Component);
    eY(GY, "defaultProps", {
      stroke: "black",
      strokeWidth: 1.5,
      width: 5,
      offset: 0,
      layout: "horizontal"
    }), eY(GY, "displayName", "ErrorBar")
  },
  9129: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => tY
    });
    var lY = bY(64),
      HY = bY(8829),
      vY = bY(7912),
      qY = bY.n(vY),
      BY = bY(8065),
      VY = bY.n(BY),
      yY = bY(8912),
      pY = bY.n(yY),
      ZY = bY(7714),
      fY = bY(9120),
      CY = bY(8817),
      oY = bY(8650),
      FY = bY(9022),
      xY = bY(8923),
      KY = bY(7801),
      eY = bY(8076),
      DY = bY(8667),
      GY = bY(8842),
      AY = ["type", "layout", "connectNulls", "ref"],
      LY = ["key"];

    function mY(YY) {
      return mY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, mY(YY)
    }

    function PY(YY, QY) {
      if (null == YY) return {};
      var bY, lY, HY = function(YY, QY) {
        if (null == YY) return {};
        var bY = {};
        for (var lY in YY)
          if (Object.prototype.hasOwnProperty.call(YY, lY)) {
            if (QY.indexOf(lY) >= 0) continue;
            bY[lY] = YY[lY]
          } return bY
      }(YY, QY);
      if (Object.getOwnPropertySymbols) {
        var vY = Object.getOwnPropertySymbols(YY);
        for (lY = 0; lY < vY.length; lY++) bY = vY[lY], QY.indexOf(bY) >= 0 || Object.prototype.propertyIsEnumerable.call(YY, bY) && (HY[bY] = YY[bY])
      }
      return HY
    }

    function rY() {
      return rY = Object.assign ? Object.assign.bind() : function(YY) {
        for (var QY = 1; QY < arguments.length; QY++) {
          var bY = arguments[QY];
          for (var lY in bY) Object.prototype.hasOwnProperty.call(bY, lY) && (YY[lY] = bY[lY])
        }
        return YY
      }, rY.apply(this, arguments)
    }

    function jY(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function cY(YY) {
      for (var QY = 1; QY < arguments.length; QY++) {
        var bY = null != arguments[QY] ? arguments[QY] : {};
        QY % 2 ? jY(Object(bY), !0).forEach((function(QY) {
          OY(YY, QY, bY[QY])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : jY(Object(bY)).forEach((function(QY) {
          Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
        }))
      }
      return YY
    }

    function hY(YY) {
      return function(YY) {
        if (Array.isArray(YY)) return wY(YY)
      }(YY) || function(YY) {
        if ("undefined" !== typeof Symbol && null != YY[Symbol.iterator] || null != YY["@@iterator"]) return Array.from(YY)
      }(YY) || function(YY, QY) {
        if (!YY) return;
        if ("string" === typeof YY) return wY(YY, QY);
        var bY = Object.prototype.toString.call(YY).slice(8, -1);
        "Object" === bY && YY.constructor && (bY = YY.constructor.name);
        if ("Map" === bY || "Set" === bY) return Array.from(YY);
        if ("Arguments" === bY || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(bY)) return wY(YY, QY)
      }(YY) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function wY(YY, QY) {
      (null == QY || QY > YY.length) && (QY = YY.length);
      for (var bY = 0, lY = new Array(QY); bY < QY; bY++) lY[bY] = YY[bY];
      return lY
    }

    function dY(YY, QY) {
      for (var bY = 0; bY < QY.length; bY++) {
        var lY = QY[bY];
        lY.enumerable = lY.enumerable || !1, lY.configurable = !0, "value" in lY && (lY.writable = !0), Object.defineProperty(YY, WY(lY.key), lY)
      }
    }

    function gY(YY, QY, bY) {
      return QY = iY(QY),
        function(YY, QY) {
          if (QY && ("object" === mY(QY) || "function" === typeof QY)) return QY;
          if (void 0 !== QY) throw new TypeError("Derived constructors may only return object or undefined");
          return function(YY) {
            if (void 0 === YY) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return YY
          }(YY)
        }(YY, zY() ? Reflect.construct(QY, bY || [], iY(YY).constructor) : QY.apply(YY, bY))
    }

    function zY() {
      try {
        var YY = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (YY) {}
      return (zY = function() {
        return !!YY
      })()
    }

    function iY(YY) {
      return iY = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(YY) {
        return YY.__proto__ || Object.getPrototypeOf(YY)
      }, iY(YY)
    }

    function uY(YY, QY) {
      return uY = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(YY, QY) {
        return YY.__proto__ = QY, YY
      }, uY(YY, QY)
    }

    function OY(YY, QY, bY) {
      return (QY = WY(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }

    function WY(YY) {
      var QY = function(YY, QY) {
        if ("object" != mY(YY) || !YY) return YY;
        var bY = YY[Symbol.toPrimitive];
        if (void 0 !== bY) {
          var lY = bY.call(YY, QY || "default");
          if ("object" != mY(lY)) return lY;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === QY ? String : Number)(YY)
      }(YY, "string");
      return "symbol" == mY(QY) ? QY : QY + ""
    }
    var tY = function(YY) {
      function QY() {
        var YY;
        ! function(YY, QY) {
          if (!(YY instanceof QY)) throw new TypeError("Cannot call a class as a function")
        }(this, QY);
        for (var bY = arguments.length, lY = new Array(bY), HY = 0; HY < bY; HY++) lY[HY] = arguments[HY];
        return OY(YY = gY(this, QY, [].concat(lY)), "state", {
          isAnimationFinished: !0,
          totalLength: 0
        }), OY(YY, "generateSimpleStrokeDasharray", (function(YY, QY) {
          return "".concat(QY, "px ").concat(YY - QY, "px")
        })), OY(YY, "getStrokeDasharray", (function(bY, lY, HY) {
          var vY = HY.reduce((function(YY, QY) {
            return YY + QY
          }));
          if (!vY) return YY.generateSimpleStrokeDasharray(lY, bY);
          for (var qY = Math.floor(bY / vY), BY = bY % vY, VY = lY - bY, yY = [], pY = 0, ZY = 0; pY < HY.length; ZY += HY[pY], ++pY)
            if (ZY + HY[pY] > BY) {
              yY = [].concat(hY(HY.slice(0, pY)), [BY - ZY]);
              break
            } var fY = yY.length % 2 === 0 ? [0, VY] : [VY];
          return [].concat(hY(QY.repeat(HY, qY)), hY(yY), fY).map((function(YY) {
            return "".concat(YY, "px")
          })).join(", ")
        })), OY(YY, "id", (0, KY.G)("recharts-line-")), OY(YY, "pathRef", (function(QY) {
          YY.mainCurve = QY
        })), OY(YY, "handleAnimationEnd", (function() {
          YY.setState({
            isAnimationFinished: !0
          }), YY.props.onAnimationEnd && YY.props.onAnimationEnd()
        })), OY(YY, "handleAnimationStart", (function() {
          YY.setState({
            isAnimationFinished: !1
          }), YY.props.onAnimationStart && YY.props.onAnimationStart()
        })), YY
      }
      return function(YY, QY) {
        if ("function" !== typeof QY && null !== QY) throw new TypeError("Super expression must either be null or a function");
        YY.prototype = Object.create(QY && QY.prototype, {
          constructor: {
            value: YY,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(YY, "prototype", {
          writable: !1
        }), QY && uY(YY, QY)
      }(QY, YY), bY = QY, vY = [{
        key: "componentDidMount",
        value: function() {
          if (this.props.isAnimationActive) {
            var YY = this.getTotalLength();
            this.setState({
              totalLength: YY
            })
          }
        }
      }, {
        key: "componentDidUpdate",
        value: function() {
          if (this.props.isAnimationActive) {
            var YY = this.getTotalLength();
            YY !== this.state.totalLength && this.setState({
              totalLength: YY
            })
          }
        }
      }, {
        key: "getTotalLength",
        value: function() {
          var YY = this.mainCurve;
          try {
            return YY && YY.getTotalLength && YY.getTotalLength() || 0
          } catch (QY) {
            return 0
          }
        }
      }, {
        key: "renderErrorBar",
        value: function(YY, QY) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var bY = this.props,
            HY = bY.points,
            vY = bY.xAxis,
            qY = bY.yAxis,
            BY = bY.layout,
            VY = bY.children,
            yY = (0, eY.f)(VY, xY.d);
          if (!yY) return null;
          var pY = function(YY, QY) {
              return {
                x: YY.x,
                y: YY.y,
                value: YY.value,
                errorVal: (0, GY._)(YY.payload, QY)
              }
            },
            ZY = {
              clipPath: YY ? "url(#clipPath-".concat(QY, ")") : null
            };
          return lY.createElement(oY.c, ZY, yY.map((function(YY) {
            return lY.cloneElement(YY, {
              key: "bar-".concat(YY.props.dataKey),
              data: HY,
              xAxis: vY,
              yAxis: qY,
              layout: BY,
              dataPointFormatter: pY
            })
          })))
        }
      }, {
        key: "renderDots",
        value: function(YY, bY, HY) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var vY = this.props,
            qY = vY.dot,
            BY = vY.points,
            VY = vY.dataKey,
            yY = (0, eY.e)(this.props, !1),
            pY = (0, eY.e)(qY, !0),
            ZY = BY.map((function(YY, bY) {
              var lY = cY(cY(cY({
                key: "dot-".concat(bY),
                r: 3
              }, yY), pY), {}, {
                index: bY,
                cx: YY.x,
                cy: YY.y,
                value: YY.value,
                dataKey: VY,
                payload: YY.payload,
                points: BY
              });
              return QY.renderDotItem(qY, lY)
            })),
            fY = {
              clipPath: YY ? "url(#clipPath-".concat(bY ? "" : "dots-").concat(HY, ")") : null
            };
          return lY.createElement(oY.c, rY({
            className: "recharts-line-dots",
            key: "dots"
          }, fY), ZY)
        }
      }, {
        key: "renderCurveStatically",
        value: function(YY, QY, bY, HY) {
          var vY = this.props,
            qY = vY.type,
            BY = vY.layout,
            VY = vY.connectNulls,
            yY = (vY.ref, PY(vY, AY)),
            pY = cY(cY(cY({}, (0, eY.e)(yY, !0)), {}, {
              fill: "none",
              className: "recharts-line-curve",
              clipPath: QY ? "url(#clipPath-".concat(bY, ")") : null,
              points: YY
            }, HY), {}, {
              type: qY,
              layout: BY,
              connectNulls: VY
            });
          return lY.createElement(fY.d, rY({}, pY, {
            pathRef: this.pathRef
          }))
        }
      }, {
        key: "renderCurveWithAnimation",
        value: function(YY, QY) {
          var bY = this,
            vY = this.props,
            qY = vY.points,
            BY = vY.strokeDasharray,
            VY = vY.isAnimationActive,
            yY = vY.animationBegin,
            pY = vY.animationDuration,
            ZY = vY.animationEasing,
            fY = vY.animationId,
            CY = vY.animateNewValues,
            oY = vY.width,
            FY = vY.height,
            xY = this.state,
            eY = xY.prevPoints,
            DY = xY.totalLength;
          return lY.createElement(HY.b, {
            CZ: yY,
            duration: pY,
            isActive: VY,
            easing: ZY,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "line-".concat(fY),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(lY) {
            var HY = lY.t;
            if (eY) {
              var vY = eY.length / qY.length,
                VY = qY.map((function(YY, QY) {
                  var bY = Math.floor(QY * vY);
                  if (eY[bY]) {
                    var lY = eY[bY],
                      qY = (0, KY.t)(lY.x, YY.x),
                      BY = (0, KY.t)(lY.y, YY.y);
                    return cY(cY({}, YY), {}, {
                      x: qY(HY),
                      y: BY(HY)
                    })
                  }
                  if (CY) {
                    var VY = (0, KY.t)(2 * oY, YY.x),
                      yY = (0, KY.t)(FY / 2, YY.y);
                    return cY(cY({}, YY), {}, {
                      x: VY(HY),
                      y: yY(HY)
                    })
                  }
                  return cY(cY({}, YY), {}, {
                    x: YY.x,
                    y: YY.y
                  })
                }));
              return bY.renderCurveStatically(VY, YY, QY)
            }
            var yY, pY = (0, KY.t)(0, DY)(HY);
            if (BY) {
              var ZY = "".concat(BY).split(/[,\s]+/gim).map((function(YY) {
                return parseFloat(YY)
              }));
              yY = bY.getStrokeDasharray(pY, DY, ZY)
            } else yY = bY.generateSimpleStrokeDasharray(DY, pY);
            return bY.renderCurveStatically(qY, YY, QY, {
              strokeDasharray: yY
            })
          }))
        }
      }, {
        key: "renderCurve",
        value: function(YY, QY) {
          var bY = this.props,
            lY = bY.points,
            HY = bY.isAnimationActive,
            vY = this.state,
            qY = vY.prevPoints,
            BY = vY.totalLength;
          return HY && lY && lY.length && (!qY && BY > 0 || !pY()(qY, lY)) ? this.renderCurveWithAnimation(YY, QY) : this.renderCurveStatically(lY, YY, QY)
        }
      }, {
        key: "render",
        value: function() {
          var YY, QY = this.props,
            bY = QY.hide,
            HY = QY.dot,
            vY = QY.points,
            qY = QY.className,
            BY = QY.xAxis,
            yY = QY.yAxis,
            pY = QY.top,
            fY = QY.left,
            CY = QY.width,
            xY = QY.height,
            KY = QY.isAnimationActive,
            DY = QY.id;
          if (bY || !vY || !vY.length) return null;
          var GY = this.state.isAnimationFinished,
            AY = 1 === vY.length,
            LY = (0, ZY.d)("recharts-line", qY),
            mY = BY && BY.allowDataOverflow,
            PY = yY && yY.allowDataOverflow,
            rY = mY || PY,
            jY = VY()(DY) ? this.id : DY,
            cY = null !== (YY = (0, eY.e)(HY, !1)) && void 0 !== YY ? YY : {
              r: 3,
              strokeWidth: 2
            },
            hY = cY.r,
            wY = void 0 === hY ? 3 : hY,
            dY = cY.strokeWidth,
            gY = void 0 === dY ? 2 : dY,
            zY = ((0, eY.s)(HY) ? HY : {}).clipDot,
            iY = void 0 === zY || zY,
            uY = 2 * wY + gY;
          return lY.createElement(oY.c, {
            className: LY
          }, mY || PY ? lY.createElement("defs", null, lY.createElement("clipPath", {
            id: "clipPath-".concat(jY)
          }, lY.createElement("rect", {
            x: mY ? fY : fY - CY / 2,
            y: PY ? pY : pY - xY / 2,
            width: mY ? CY : 2 * CY,
            height: PY ? xY : 2 * xY
          })), !iY && lY.createElement("clipPath", {
            id: "clipPath-dots-".concat(jY)
          }, lY.createElement("rect", {
            x: fY - uY / 2,
            y: pY - uY / 2,
            width: CY + uY,
            height: xY + uY
          }))) : null, !AY && this.renderCurve(rY, jY), this.renderErrorBar(rY, jY), (AY || HY) && this.renderDots(rY, iY, jY), (!KY || GY) && FY.e.renderCallByParent(this.props, vY))
        }
      }], BY = [{
        key: "getDerivedStateFromProps",
        value: function(YY, QY) {
          return YY.animationId !== QY.prevAnimationId ? {
            prevAnimationId: YY.animationId,
            curPoints: YY.points,
            prevPoints: QY.curPoints
          } : YY.points !== QY.curPoints ? {
            curPoints: YY.points
          } : null
        }
      }, {
        key: "repeat",
        value: function(YY, QY) {
          for (var bY = YY.length % 2 !== 0 ? [].concat(hY(YY), [0]) : YY, lY = [], HY = 0; HY < QY; ++HY) lY = [].concat(hY(lY), hY(bY));
          return lY
        }
      }, {
        key: "renderDotItem",
        value: function(YY, QY) {
          var bY;
          if (lY.isValidElement(YY)) bY = lY.cloneElement(YY, QY);
          else if (qY()(YY)) bY = YY(QY);
          else {
            var HY = QY.key,
              vY = PY(QY, LY),
              BY = (0, ZY.d)("recharts-line-dot", "boolean" !== typeof YY ? YY.className : "");
            bY = lY.createElement(CY.c, rY({
              key: HY
            }, vY, {
              className: BY
            }))
          }
          return bY
        }
      }], vY && dY(bY.prototype, vY), BY && dY(bY, BY), Object.defineProperty(bY, "prototype", {
        writable: !1
      }), bY;
      var bY, vY, BY
    }(lY.PureComponent);
    OY(tY, "displayName", "Line"), OY(tY, "defaultProps", {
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
      isAnimationActive: !DY.d.isSsr,
      animateNewValues: !0,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease",
      hide: !1,
      label: !1
    }), OY(tY, "getComposedData", (function(YY) {
      var QY = YY.props,
        bY = YY.xAxis,
        lY = YY.yAxis,
        HY = YY.xAxisTicks,
        vY = YY.yAxisTicks,
        qY = YY.dataKey,
        BY = YY.bandSize,
        yY = YY.displayedData,
        pY = YY.offset,
        ZY = QY.layout;
      return cY({
        points: yY.map((function(YY, QY) {
          var yY = (0, GY._)(YY, qY);
          return "horizontal" === ZY ? {
            x: (0, GY.D)({
              axis: bY,
              ticks: HY,
              bandSize: BY,
              entry: YY,
              index: QY
            }),
            y: VY()(yY) ? null : lY.scale(yY),
            value: yY,
            payload: YY
          } : {
            x: VY()(yY) ? null : bY.scale(yY),
            y: (0, GY.D)({
              axis: lY,
              ticks: vY,
              bandSize: BY,
              entry: YY,
              index: QY
            }),
            value: yY,
            payload: YY
          }
        })),
        layout: ZY
      }, pY)
    }))
  },
  9068: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => gY
    });
    var lY = bY(64),
      HY = bY(7912),
      vY = bY.n(HY),
      qY = bY(9072),
      BY = bY.n(qY),
      VY = bY(7714),
      yY = bY(8650),
      pY = bY(8943),
      ZY = bY(8954),
      fY = bY(7801),
      CY = bY(8960),
      oY = bY(8073),
      FY = bY(8076),
      xY = bY(9086);

    function KY(YY) {
      return KY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, KY(YY)
    }

    function eY(YY, QY) {
      for (var bY = 0; bY < QY.length; bY++) {
        var lY = QY[bY];
        lY.enumerable = lY.enumerable || !1, lY.configurable = !0, "value" in lY && (lY.writable = !0), Object.defineProperty(YY, jY(lY.key), lY)
      }
    }

    function DY(YY, QY, bY) {
      return QY = AY(QY),
        function(YY, QY) {
          if (QY && ("object" === KY(QY) || "function" === typeof QY)) return QY;
          if (void 0 !== QY) throw new TypeError("Derived constructors may only return object or undefined");
          return function(YY) {
            if (void 0 === YY) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return YY
          }(YY)
        }(YY, GY() ? Reflect.construct(QY, bY || [], AY(YY).constructor) : QY.apply(YY, bY))
    }

    function GY() {
      try {
        var YY = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (YY) {}
      return (GY = function() {
        return !!YY
      })()
    }

    function AY(YY) {
      return AY = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(YY) {
        return YY.__proto__ || Object.getPrototypeOf(YY)
      }, AY(YY)
    }

    function LY(YY, QY) {
      return LY = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(YY, QY) {
        return YY.__proto__ = QY, YY
      }, LY(YY, QY)
    }

    function mY(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function PY(YY) {
      for (var QY = 1; QY < arguments.length; QY++) {
        var bY = null != arguments[QY] ? arguments[QY] : {};
        QY % 2 ? mY(Object(bY), !0).forEach((function(QY) {
          rY(YY, QY, bY[QY])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : mY(Object(bY)).forEach((function(QY) {
          Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
        }))
      }
      return YY
    }

    function rY(YY, QY, bY) {
      return (QY = jY(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }

    function jY(YY) {
      var QY = function(YY, QY) {
        if ("object" != KY(YY) || !YY) return YY;
        var bY = YY[Symbol.toPrimitive];
        if (void 0 !== bY) {
          var lY = bY.call(YY, QY || "default");
          if ("object" != KY(lY)) return lY;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === QY ? String : Number)(YY)
      }(YY, "string");
      return "symbol" == KY(QY) ? QY : QY + ""
    }

    function cY(YY, QY) {
      return function(YY) {
        if (Array.isArray(YY)) return YY
      }(YY) || function(YY, QY) {
        var bY = null == YY ? null : "undefined" != typeof Symbol && YY[Symbol.iterator] || YY["@@iterator"];
        if (null != bY) {
          var lY, HY, vY, qY, BY = [],
            VY = !0,
            yY = !1;
          try {
            if (vY = (bY = bY.call(YY)).next, 0 === QY) {
              if (Object(bY) !== bY) return;
              VY = !1
            } else
              for (; !(VY = (lY = vY.call(bY)).done) && (BY.push(lY.value), BY.length !== QY); VY = !0);
          } catch (YY) {
            yY = !0, HY = YY
          } finally {
            try {
              if (!VY && null != bY.return && (qY = bY.return(), Object(qY) !== qY)) return
            } finally {
              if (yY) throw HY
            }
          }
          return BY
        }
      }(YY, QY) || function(YY, QY) {
        if (!YY) return;
        if ("string" === typeof YY) return hY(YY, QY);
        var bY = Object.prototype.toString.call(YY).slice(8, -1);
        "Object" === bY && YY.constructor && (bY = YY.constructor.name);
        if ("Map" === bY || "Set" === bY) return Array.from(YY);
        if ("Arguments" === bY || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(bY)) return hY(YY, QY)
      }(YY, QY) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function hY(YY, QY) {
      (null == QY || QY > YY.length) && (QY = YY.length);
      for (var bY = 0, lY = new Array(QY); bY < QY; bY++) lY[bY] = YY[bY];
      return lY
    }

    function wY() {
      return wY = Object.assign ? Object.assign.bind() : function(YY) {
        for (var QY = 1; QY < arguments.length; QY++) {
          var bY = arguments[QY];
          for (var lY in bY) Object.prototype.hasOwnProperty.call(bY, lY) && (YY[lY] = bY[lY])
        }
        return YY
      }, wY.apply(this, arguments)
    }

    function dY(YY) {
      var QY = YY.x,
        bY = YY.y,
        HY = YY.segment,
        qY = YY.xAxisId,
        KY = YY.yAxisId,
        eY = YY.shape,
        DY = YY.className,
        GY = YY.alwaysShow,
        AY = (0, xY.q)(),
        LY = (0, xY.z)(qY),
        mY = (0, xY.B)(KY),
        rY = (0, xY.v)();
      if (!AY || !rY) return null;
      (0, oY.b)(void 0 === GY, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
      var jY = function(YY, QY, bY, lY, HY, vY, qY, VY, yY) {
        var pY = HY.x,
          fY = HY.y,
          CY = HY.width,
          oY = HY.height;
        if (bY) {
          var FY = yY.y,
            xY = YY.y.apply(FY, {
              position: vY
            });
          if ((0, ZY.b)(yY, "discard") && !YY.y.isInRange(xY)) return null;
          var KY = [{
            x: pY + CY,
            y: xY
          }, {
            x: pY,
            y: xY
          }];
          return "left" === VY ? KY.reverse() : KY
        }
        if (QY) {
          var eY = yY.x,
            DY = YY.x.apply(eY, {
              position: vY
            });
          if ((0, ZY.b)(yY, "discard") && !YY.x.isInRange(DY)) return null;
          var GY = [{
            x: DY,
            y: fY + oY
          }, {
            x: DY,
            y: fY
          }];
          return "top" === qY ? GY.reverse() : GY
        }
        if (lY) {
          var AY = yY.segment.map((function(QY) {
            return YY.apply(QY, {
              position: vY
            })
          }));
          return (0, ZY.b)(yY, "discard") && BY()(AY, (function(QY) {
            return !YY.isInRange(QY)
          })) ? null : AY
        }
        return null
      }((0, CY.b)({
        x: LY.scale,
        y: mY.scale
      }), (0, fY.z)(QY), (0, fY.z)(bY), HY && 2 === HY.length, rY, YY.position, LY.orientation, mY.orientation, YY);
      if (!jY) return null;
      var hY = cY(jY, 2),
        dY = hY[0],
        gY = dY.x,
        zY = dY.y,
        iY = hY[1],
        uY = iY.x,
        OY = iY.y,
        WY = PY(PY({
          clipPath: (0, ZY.b)(YY, "hidden") ? "url(#".concat(AY, ")") : void 0
        }, (0, FY.e)(YY, !0)), {}, {
          x1: gY,
          y1: zY,
          x2: uY,
          y2: OY
        });
      return lY.createElement(yY.c, {
        className: (0, VY.d)("recharts-reference-line", DY)
      }, function(YY, QY) {
        return lY.isValidElement(YY) ? lY.cloneElement(YY, QY) : vY()(YY) ? YY(QY) : lY.createElement("line", wY({}, QY, {
          className: "recharts-reference-line-line"
        }))
      }(eY, WY), pY.c.renderCallByParent(YY, (0, CY.h)({
        x1: gY,
        y1: zY,
        x2: uY,
        y2: OY
      })))
    }
    var gY = function(YY) {
      function QY() {
        return function(YY, QY) {
          if (!(YY instanceof QY)) throw new TypeError("Cannot call a class as a function")
        }(this, QY), DY(this, QY, arguments)
      }
      return function(YY, QY) {
        if ("function" !== typeof QY && null !== QY) throw new TypeError("Super expression must either be null or a function");
        YY.prototype = Object.create(QY && QY.prototype, {
          constructor: {
            value: YY,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(YY, "prototype", {
          writable: !1
        }), QY && LY(YY, QY)
      }(QY, YY), bY = QY, (HY = [{
        key: "render",
        value: function() {
          return lY.createElement(dY, this.props)
        }
      }]) && eY(bY.prototype, HY), vY && eY(bY, vY), Object.defineProperty(bY, "prototype", {
        writable: !1
      }), bY;
      var bY, HY, vY
    }(lY.Component);
    rY(gY, "displayName", "ReferenceLine"), rY(gY, "defaultProps", {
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
  9136: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => eY
    });
    var lY = bY(64),
      HY = bY(7714),
      vY = bY(9086),
      qY = bY(9139),
      BY = bY(8842);

    function VY(YY) {
      return VY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, VY(YY)
    }

    function yY(YY, QY) {
      for (var bY = 0; bY < QY.length; bY++) {
        var lY = QY[bY];
        lY.enumerable = lY.enumerable || !1, lY.configurable = !0, "value" in lY && (lY.writable = !0), Object.defineProperty(YY, FY(lY.key), lY)
      }
    }

    function pY(YY, QY, bY) {
      return QY = fY(QY),
        function(YY, QY) {
          if (QY && ("object" === VY(QY) || "function" === typeof QY)) return QY;
          if (void 0 !== QY) throw new TypeError("Derived constructors may only return object or undefined");
          return function(YY) {
            if (void 0 === YY) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return YY
          }(YY)
        }(YY, ZY() ? Reflect.construct(QY, bY || [], fY(YY).constructor) : QY.apply(YY, bY))
    }

    function ZY() {
      try {
        var YY = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (YY) {}
      return (ZY = function() {
        return !!YY
      })()
    }

    function fY(YY) {
      return fY = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(YY) {
        return YY.__proto__ || Object.getPrototypeOf(YY)
      }, fY(YY)
    }

    function CY(YY, QY) {
      return CY = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(YY, QY) {
        return YY.__proto__ = QY, YY
      }, CY(YY, QY)
    }

    function oY(YY, QY, bY) {
      return (QY = FY(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }

    function FY(YY) {
      var QY = function(YY, QY) {
        if ("object" != VY(YY) || !YY) return YY;
        var bY = YY[Symbol.toPrimitive];
        if (void 0 !== bY) {
          var lY = bY.call(YY, QY || "default");
          if ("object" != VY(lY)) return lY;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === QY ? String : Number)(YY)
      }(YY, "string");
      return "symbol" == VY(QY) ? QY : QY + ""
    }

    function xY() {
      return xY = Object.assign ? Object.assign.bind() : function(YY) {
        for (var QY = 1; QY < arguments.length; QY++) {
          var bY = arguments[QY];
          for (var lY in bY) Object.prototype.hasOwnProperty.call(bY, lY) && (YY[lY] = bY[lY])
        }
        return YY
      }, xY.apply(this, arguments)
    }

    function KY(YY) {
      var QY = YY.xAxisId,
        bY = (0, vY.n)(),
        VY = (0, vY.j)(),
        yY = (0, vY.z)(QY);
      return null == yY ? null : lY.createElement(qY.e, xY({}, yY, {
        className: (0, HY.d)("recharts-".concat(yY.axisType, " ").concat(yY.axisType), yY.className),
        viewBox: {
          x: 0,
          y: 0,
          width: bY,
          height: VY
        },
        ticksGenerator: function(YY) {
          return (0, BY.S)(YY, !0)
        }
      }))
    }
    var eY = function(YY) {
      function QY() {
        return function(YY, QY) {
          if (!(YY instanceof QY)) throw new TypeError("Cannot call a class as a function")
        }(this, QY), pY(this, QY, arguments)
      }
      return function(YY, QY) {
        if ("function" !== typeof QY && null !== QY) throw new TypeError("Super expression must either be null or a function");
        YY.prototype = Object.create(QY && QY.prototype, {
          constructor: {
            value: YY,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(YY, "prototype", {
          writable: !1
        }), QY && CY(YY, QY)
      }(QY, YY), bY = QY, (HY = [{
        key: "render",
        value: function() {
          return lY.createElement(KY, this.props)
        }
      }]) && yY(bY.prototype, HY), vY && yY(bY, vY), Object.defineProperty(bY, "prototype", {
        writable: !1
      }), bY;
      var bY, HY, vY
    }(lY.Component);
    oY(eY, "displayName", "XAxis"), oY(eY, "defaultProps", {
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
  9153: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => eY
    });
    var lY = bY(64),
      HY = bY(7714),
      vY = bY(9086),
      qY = bY(9139),
      BY = bY(8842);

    function VY(YY) {
      return VY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, VY(YY)
    }

    function yY(YY, QY) {
      for (var bY = 0; bY < QY.length; bY++) {
        var lY = QY[bY];
        lY.enumerable = lY.enumerable || !1, lY.configurable = !0, "value" in lY && (lY.writable = !0), Object.defineProperty(YY, FY(lY.key), lY)
      }
    }

    function pY(YY, QY, bY) {
      return QY = fY(QY),
        function(YY, QY) {
          if (QY && ("object" === VY(QY) || "function" === typeof QY)) return QY;
          if (void 0 !== QY) throw new TypeError("Derived constructors may only return object or undefined");
          return function(YY) {
            if (void 0 === YY) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return YY
          }(YY)
        }(YY, ZY() ? Reflect.construct(QY, bY || [], fY(YY).constructor) : QY.apply(YY, bY))
    }

    function ZY() {
      try {
        var YY = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (YY) {}
      return (ZY = function() {
        return !!YY
      })()
    }

    function fY(YY) {
      return fY = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(YY) {
        return YY.__proto__ || Object.getPrototypeOf(YY)
      }, fY(YY)
    }

    function CY(YY, QY) {
      return CY = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(YY, QY) {
        return YY.__proto__ = QY, YY
      }, CY(YY, QY)
    }

    function oY(YY, QY, bY) {
      return (QY = FY(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }

    function FY(YY) {
      var QY = function(YY, QY) {
        if ("object" != VY(YY) || !YY) return YY;
        var bY = YY[Symbol.toPrimitive];
        if (void 0 !== bY) {
          var lY = bY.call(YY, QY || "default");
          if ("object" != VY(lY)) return lY;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === QY ? String : Number)(YY)
      }(YY, "string");
      return "symbol" == VY(QY) ? QY : QY + ""
    }

    function xY() {
      return xY = Object.assign ? Object.assign.bind() : function(YY) {
        for (var QY = 1; QY < arguments.length; QY++) {
          var bY = arguments[QY];
          for (var lY in bY) Object.prototype.hasOwnProperty.call(bY, lY) && (YY[lY] = bY[lY])
        }
        return YY
      }, xY.apply(this, arguments)
    }
    var KY = function(YY) {
        var QY = YY.yAxisId,
          bY = (0, vY.n)(),
          VY = (0, vY.j)(),
          yY = (0, vY.B)(QY);
        return null == yY ? null : lY.createElement(qY.e, xY({}, yY, {
          className: (0, HY.d)("recharts-".concat(yY.axisType, " ").concat(yY.axisType), yY.className),
          viewBox: {
            x: 0,
            y: 0,
            width: bY,
            height: VY
          },
          ticksGenerator: function(YY) {
            return (0, BY.S)(YY, !0)
          }
        }))
      },
      eY = function(YY) {
        function QY() {
          return function(YY, QY) {
            if (!(YY instanceof QY)) throw new TypeError("Cannot call a class as a function")
          }(this, QY), pY(this, QY, arguments)
        }
        return function(YY, QY) {
          if ("function" !== typeof QY && null !== QY) throw new TypeError("Super expression must either be null or a function");
          YY.prototype = Object.create(QY && QY.prototype, {
            constructor: {
              value: YY,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(YY, "prototype", {
            writable: !1
          }), QY && CY(YY, QY)
        }(QY, YY), bY = QY, (HY = [{
          key: "render",
          value: function() {
            return lY.createElement(KY, this.props)
          }
        }]) && yY(bY.prototype, HY), vY && yY(bY, vY), Object.defineProperty(bY, "prototype", {
          writable: !1
        }), bY;
        var bY, HY, vY
      }(lY.Component);
    oY(eY, "displayName", "YAxis"), oY(eY, "defaultProps", {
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
  9148: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => FY
    });
    var lY = bY(7912),
      HY = bY.n(lY),
      vY = bY(7801),
      qY = bY(8837),
      BY = bY(8667),
      VY = bY(8960);

    function yY(YY, QY, bY) {
      if (QY < 1) return [];
      if (1 === QY && void 0 === bY) return YY;
      for (var lY = [], HY = 0; HY < YY.length; HY += QY) {
        if (void 0 !== bY && !0 !== bY(YY[HY])) return;
        lY.push(YY[HY])
      }
      return lY
    }

    function pY(YY, QY, bY, lY, HY) {
      if (YY * QY < YY * lY || YY * QY > YY * HY) return !1;
      var vY = bY();
      return YY * (QY - YY * vY / 2 - lY) >= 0 && YY * (QY + YY * vY / 2 - HY) <= 0
    }

    function ZY(YY) {
      return ZY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, ZY(YY)
    }

    function fY(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function CY(YY) {
      for (var QY = 1; QY < arguments.length; QY++) {
        var bY = null != arguments[QY] ? arguments[QY] : {};
        QY % 2 ? fY(Object(bY), !0).forEach((function(QY) {
          oY(YY, QY, bY[QY])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : fY(Object(bY)).forEach((function(QY) {
          Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
        }))
      }
      return YY
    }

    function oY(YY, QY, bY) {
      return (QY = function(YY) {
        var QY = function(YY, QY) {
          if ("object" != ZY(YY) || !YY) return YY;
          var bY = YY[Symbol.toPrimitive];
          if (void 0 !== bY) {
            var lY = bY.call(YY, QY || "default");
            if ("object" != ZY(lY)) return lY;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === QY ? String : Number)(YY)
        }(YY, "string");
        return "symbol" == ZY(QY) ? QY : QY + ""
      }(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }

    function FY(YY, QY, bY) {
      var lY = YY.AZ,
        ZY = YY.ticks,
        fY = YY.viewBox,
        oY = YY.minTickGap,
        FY = YY.orientation,
        xY = YY.interval,
        KY = YY.tickFormatter,
        eY = YY.unit,
        DY = YY.angle;
      if (!ZY || !ZY.length || !lY) return [];
      if ((0, vY.B)(xY) || BY.d.isSsr) return function(YY, QY) {
        return yY(YY, QY + 1)
      }(ZY, "number" === typeof xY && (0, vY.B)(xY) ? xY : 0);
      var GY = [],
        AY = "top" === FY || "bottom" === FY ? "width" : "height",
        LY = eY && "width" === AY ? (0, qY.h)(eY, {
          fontSize: QY,
          letterSpacing: bY
        }) : {
          width: 0,
          height: 0
        },
        mY = function(YY, lY) {
          var vY = HY()(KY) ? KY(YY.value, lY) : YY.value;
          return "width" === AY ? function(YY, QY, bY) {
            var lY = {
              width: YY.width + QY.width,
              height: YY.height + QY.height
            };
            return (0, VY.f)(lY, bY)
          }((0, qY.h)(vY, {
            fontSize: QY,
            letterSpacing: bY
          }), LY, DY) : (0, qY.h)(vY, {
            fontSize: QY,
            letterSpacing: bY
          })[AY]
        },
        PY = ZY.length >= 2 ? (0, vY.F)(ZY[1].coordinate - ZY[0].coordinate) : 1,
        rY = function(YY, QY, bY) {
          var lY = "width" === bY,
            HY = YY.x,
            vY = YY.y,
            qY = YY.width,
            BY = YY.height;
          return 1 === QY ? {
            start: lY ? HY : vY,
            end: lY ? HY + qY : vY + BY
          } : {
            start: lY ? HY + qY : vY + BY,
            end: lY ? HY : vY
          }
        }(fY, PY, AY);
      return "equidistantPreserveStart" === xY ? function(YY, QY, bY, lY, HY) {
        for (var vY, qY = (lY || []).slice(), BY = QY.start, VY = QY.end, ZY = 0, fY = 1, CY = BY, oY = function() {
            var QY = null === lY || void 0 === lY ? void 0 : lY[ZY];
            if (void 0 === QY) return {
              v: yY(lY, fY)
            };
            var vY, qY = ZY,
              oY = function() {
                return void 0 === vY && (vY = bY(QY, qY)), vY
              },
              FY = QY.coordinate,
              xY = 0 === ZY || pY(YY, FY, oY, CY, VY);
            xY || (ZY = 0, CY = BY, fY += 1), xY && (CY = FY + YY * (oY() / 2 + HY), ZY += fY)
          }; fY <= qY.length;)
          if (vY = oY()) return vY.v;
        return []
      }(PY, rY, mY, ZY, oY) : (GY = "preserveStart" === xY || "preserveStartEnd" === xY ? function(YY, QY, bY, lY, HY, vY) {
        var qY = (lY || []).slice(),
          BY = qY.length,
          VY = QY.start,
          yY = QY.end;
        if (vY) {
          var ZY = lY[BY - 1],
            fY = bY(ZY, BY - 1),
            oY = YY * (ZY.coordinate + YY * fY / 2 - yY);
          qY[BY - 1] = ZY = CY(CY({}, ZY), {}, {
            tickCoord: oY > 0 ? ZY.coordinate - oY * YY : ZY.coordinate
          }), pY(YY, ZY.tickCoord, (function() {
            return fY
          }), VY, yY) && (yY = ZY.tickCoord - YY * (fY / 2 + HY), qY[BY - 1] = CY(CY({}, ZY), {}, {
            isShow: !0
          }))
        }
        for (var FY = vY ? BY - 1 : BY, xY = function(QY) {
            var lY, vY = qY[QY],
              BY = function() {
                return void 0 === lY && (lY = bY(vY, QY)), lY
              };
            if (0 === QY) {
              var ZY = YY * (vY.coordinate - YY * BY() / 2 - VY);
              qY[QY] = vY = CY(CY({}, vY), {}, {
                tickCoord: ZY < 0 ? vY.coordinate - ZY * YY : vY.coordinate
              })
            } else qY[QY] = vY = CY(CY({}, vY), {}, {
              tickCoord: vY.coordinate
            });
            pY(YY, vY.tickCoord, BY, VY, yY) && (VY = vY.tickCoord + YY * (BY() / 2 + HY), qY[QY] = CY(CY({}, vY), {}, {
              isShow: !0
            }))
          }, KY = 0; KY < FY; KY++) xY(KY);
        return qY
      }(PY, rY, mY, ZY, oY, "preserveStartEnd" === xY) : function(YY, QY, bY, lY, HY) {
        for (var vY = (lY || []).slice(), qY = vY.length, BY = QY.start, VY = QY.end, yY = function(QY) {
            var lY, yY = vY[QY],
              ZY = function() {
                return void 0 === lY && (lY = bY(yY, QY)), lY
              };
            if (QY === qY - 1) {
              var fY = YY * (yY.coordinate + YY * ZY() / 2 - VY);
              vY[QY] = yY = CY(CY({}, yY), {}, {
                tickCoord: fY > 0 ? yY.coordinate - fY * YY : yY.coordinate
              })
            } else vY[QY] = yY = CY(CY({}, yY), {}, {
              tickCoord: yY.coordinate
            });
            pY(YY, yY.tickCoord, ZY, BY, VY) && (VY = yY.tickCoord - YY * (ZY() / 2 + HY), vY[QY] = CY(CY({}, yY), {}, {
              isShow: !0
            }))
          }, ZY = qY - 1; ZY >= 0; ZY--) yY(ZY);
        return vY
      }(PY, rY, mY, ZY, oY), GY.filter((function(YY) {
        return YY.isShow
      })))
    }
  },
  9167: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => VY
    });
    var lY = bY(8115),
      HY = bY(9007),
      vY = bY(9136),
      qY = bY(9153),
      BY = bY(8960),
      VY = (0, lY.d)({
        chartName: "BarChart",
        GraphicalChild: HY.b,
        defaultTooltipEventType: "axis",
        validateTooltipEventTypes: ["axis", "item"],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: vY.d
        }, {
          axisType: "yAxis",
          AxisComp: qY.b
        }],
        formatAxisMap: BY.e
      })
  },
  8108: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HQ
    });
    var lY = bY(8115),
      HY = bY(9124),
      vY = bY(9007),
      qY = bY(9129),
      BY = bY(64),
      VY = bY(8829),
      yY = bY(8065),
      pY = bY.n(yY),
      ZY = bY(8912),
      fY = bY.n(ZY),
      CY = bY(7912),
      oY = bY.n(CY),
      FY = bY(7714),
      xY = bY(8650),
      KY = bY(9022),
      eY = bY(8076),
      DY = bY(8667);

    function GY(YY) {
      return GY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, GY(YY)
    }

    function AY(YY, QY) {
      for (var bY = 0; bY < QY.length; bY++) {
        var lY = QY[bY];
        lY.enumerable = lY.enumerable || !1, lY.configurable = !0, "value" in lY && (lY.writable = !0), Object.defineProperty(YY, cY(lY.key), lY)
      }
    }

    function LY(YY, QY, bY) {
      return QY = PY(QY),
        function(YY, QY) {
          if (QY && ("object" === GY(QY) || "function" === typeof QY)) return QY;
          if (void 0 !== QY) throw new TypeError("Derived constructors may only return object or undefined");
          return function(YY) {
            if (void 0 === YY) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return YY
          }(YY)
        }(YY, mY() ? Reflect.construct(QY, bY || [], PY(YY).constructor) : QY.apply(YY, bY))
    }

    function mY() {
      try {
        var YY = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (YY) {}
      return (mY = function() {
        return !!YY
      })()
    }

    function PY(YY) {
      return PY = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(YY) {
        return YY.__proto__ || Object.getPrototypeOf(YY)
      }, PY(YY)
    }

    function rY(YY, QY) {
      return rY = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(YY, QY) {
        return YY.__proto__ = QY, YY
      }, rY(YY, QY)
    }

    function jY(YY, QY, bY) {
      return (QY = cY(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }

    function cY(YY) {
      var QY = function(YY, QY) {
        if ("object" != GY(YY) || !YY) return YY;
        var bY = YY[Symbol.toPrimitive];
        if (void 0 !== bY) {
          var lY = bY.call(YY, QY || "default");
          if ("object" != GY(lY)) return lY;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === QY ? String : Number)(YY)
      }(YY, "string");
      return "symbol" == GY(QY) ? QY : QY + ""
    }
    var hY = function(YY) {
      function QY() {
        return function(YY, QY) {
          if (!(YY instanceof QY)) throw new TypeError("Cannot call a class as a function")
        }(this, QY), LY(this, QY, arguments)
      }
      return function(YY, QY) {
        if ("function" !== typeof QY && null !== QY) throw new TypeError("Super expression must either be null or a function");
        YY.prototype = Object.create(QY && QY.prototype, {
          constructor: {
            value: YY,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(YY, "prototype", {
          writable: !1
        }), QY && rY(YY, QY)
      }(QY, YY), bY = QY, (lY = [{
        key: "render",
        value: function() {
          return null
        }
      }]) && AY(bY.prototype, lY), HY && AY(bY, HY), Object.defineProperty(bY, "prototype", {
        writable: !1
      }), bY;
      var bY, lY, HY
    }(BY.Component);
    jY(hY, "displayName", "ZAxis"), jY(hY, "defaultProps", {
      zAxisId: 0,
      range: [64, 64],
      scale: "auto",
      type: "number"
    });
    var wY = bY(9120),
      dY = bY(8923),
      gY = bY(9016),
      zY = bY(7801),
      iY = bY(8842),
      uY = bY(8104),
      OY = bY(8750),
      WY = bY(9040),
      tY = ["option", "isActive"];

    function EY() {
      return EY = Object.assign ? Object.assign.bind() : function(YY) {
        for (var QY = 1; QY < arguments.length; QY++) {
          var bY = arguments[QY];
          for (var lY in bY) Object.prototype.hasOwnProperty.call(bY, lY) && (YY[lY] = bY[lY])
        }
        return YY
      }, EY.apply(this, arguments)
    }

    function UY(YY, QY) {
      if (null == YY) return {};
      var bY, lY, HY = function(YY, QY) {
        if (null == YY) return {};
        var bY = {};
        for (var lY in YY)
          if (Object.prototype.hasOwnProperty.call(YY, lY)) {
            if (QY.indexOf(lY) >= 0) continue;
            bY[lY] = YY[lY]
          } return bY
      }(YY, QY);
      if (Object.getOwnPropertySymbols) {
        var vY = Object.getOwnPropertySymbols(YY);
        for (lY = 0; lY < vY.length; lY++) bY = vY[lY], QY.indexOf(bY) >= 0 || Object.prototype.propertyIsEnumerable.call(YY, bY) && (HY[bY] = YY[bY])
      }
      return HY
    }

    function NY(YY) {
      var QY = YY.option,
        bY = YY.isActive,
        lY = UY(YY, tY);
      return "string" === typeof QY ? BY.createElement(WY.e, EY({
        option: BY.createElement(OY.e, EY({
          type: QY
        }, lY)),
        isActive: bY,
        shapeType: "symbols"
      }, lY)) : BY.createElement(WY.e, EY({
        option: QY,
        isActive: bY,
        shapeType: "symbols"
      }, lY))
    }

    function IY(YY) {
      return IY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, IY(YY)
    }

    function sY() {
      return sY = Object.assign ? Object.assign.bind() : function(YY) {
        for (var QY = 1; QY < arguments.length; QY++) {
          var bY = arguments[QY];
          for (var lY in bY) Object.prototype.hasOwnProperty.call(bY, lY) && (YY[lY] = bY[lY])
        }
        return YY
      }, sY.apply(this, arguments)
    }

    function nY(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function MY(YY) {
      for (var QY = 1; QY < arguments.length; QY++) {
        var bY = null != arguments[QY] ? arguments[QY] : {};
        QY % 2 ? nY(Object(bY), !0).forEach((function(QY) {
          JY(YY, QY, bY[QY])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : nY(Object(bY)).forEach((function(QY) {
          Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
        }))
      }
      return YY
    }

    function aY(YY, QY) {
      for (var bY = 0; bY < QY.length; bY++) {
        var lY = QY[bY];
        lY.enumerable = lY.enumerable || !1, lY.configurable = !0, "value" in lY && (lY.writable = !0), Object.defineProperty(YY, kY(lY.key), lY)
      }
    }

    function XY(YY, QY, bY) {
      return QY = RY(QY),
        function(YY, QY) {
          if (QY && ("object" === IY(QY) || "function" === typeof QY)) return QY;
          if (void 0 !== QY) throw new TypeError("Derived constructors may only return object or undefined");
          return function(YY) {
            if (void 0 === YY) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return YY
          }(YY)
        }(YY, TY() ? Reflect.construct(QY, bY || [], RY(YY).constructor) : QY.apply(YY, bY))
    }

    function TY() {
      try {
        var YY = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (YY) {}
      return (TY = function() {
        return !!YY
      })()
    }

    function RY(YY) {
      return RY = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(YY) {
        return YY.__proto__ || Object.getPrototypeOf(YY)
      }, RY(YY)
    }

    function SY(YY, QY) {
      return SY = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(YY, QY) {
        return YY.__proto__ = QY, YY
      }, SY(YY, QY)
    }

    function JY(YY, QY, bY) {
      return (QY = kY(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }

    function kY(YY) {
      var QY = function(YY, QY) {
        if ("object" != IY(YY) || !YY) return YY;
        var bY = YY[Symbol.toPrimitive];
        if (void 0 !== bY) {
          var lY = bY.call(YY, QY || "default");
          if ("object" != IY(lY)) return lY;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === QY ? String : Number)(YY)
      }(YY, "string");
      return "symbol" == IY(QY) ? QY : QY + ""
    }
    var YQ = function(YY) {
      function QY() {
        var YY;
        ! function(YY, QY) {
          if (!(YY instanceof QY)) throw new TypeError("Cannot call a class as a function")
        }(this, QY);
        for (var bY = arguments.length, lY = new Array(bY), HY = 0; HY < bY; HY++) lY[HY] = arguments[HY];
        return JY(YY = XY(this, QY, [].concat(lY)), "state", {
          isAnimationFinished: !1
        }), JY(YY, "handleAnimationEnd", (function() {
          YY.setState({
            isAnimationFinished: !0
          })
        })), JY(YY, "handleAnimationStart", (function() {
          YY.setState({
            isAnimationFinished: !1
          })
        })), JY(YY, "id", (0, zY.G)("recharts-scatter-")), YY
      }
      return function(YY, QY) {
        if ("function" !== typeof QY && null !== QY) throw new TypeError("Super expression must either be null or a function");
        YY.prototype = Object.create(QY && QY.prototype, {
          constructor: {
            value: YY,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(YY, "prototype", {
          writable: !1
        }), QY && SY(YY, QY)
      }(QY, YY), bY = QY, lY = [{
        key: "renderSymbolsStatically",
        value: function(YY) {
          var QY = this,
            bY = this.props,
            lY = bY.shape,
            HY = bY.activeShape,
            vY = bY.activeIndex,
            qY = (0, eY.e)(this.props, !1);
          return YY.map((function(YY, bY) {
            var VY = vY === bY,
              yY = VY ? HY : lY,
              pY = MY(MY({}, qY), YY);
            return BY.createElement(xY.c, sY({
              className: "recharts-scatter-symbol",
              key: "symbol-".concat(null === YY || void 0 === YY ? void 0 : YY.cx, "-").concat(null === YY || void 0 === YY ? void 0 : YY.cy, "-").concat(null === YY || void 0 === YY ? void 0 : YY.size, "-").concat(bY)
            }, (0, uY.o)(QY.props, YY, bY), {
              role: "img"
            }), BY.createElement(NY, sY({
              option: yY,
              isActive: VY,
              key: "symbol-".concat(bY)
            }, pY)))
          }))
        }
      }, {
        key: "renderSymbolsWithAnimation",
        value: function() {
          var YY = this,
            QY = this.props,
            bY = QY.points,
            lY = QY.isAnimationActive,
            HY = QY.animationBegin,
            vY = QY.animationDuration,
            qY = QY.animationEasing,
            yY = QY.animationId,
            pY = this.state.prevPoints;
          return BY.createElement(VY.b, {
            CZ: HY,
            duration: vY,
            isActive: lY,
            easing: qY,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "pie-".concat(yY),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(QY) {
            var lY = QY.t,
              HY = bY.map((function(YY, QY) {
                var bY = pY && pY[QY];
                if (bY) {
                  var HY = (0, zY.t)(bY.cx, YY.cx),
                    vY = (0, zY.t)(bY.cy, YY.cy),
                    qY = (0, zY.t)(bY.size, YY.size);
                  return MY(MY({}, YY), {}, {
                    cx: HY(lY),
                    cy: vY(lY),
                    size: qY(lY)
                  })
                }
                var BY = (0, zY.t)(0, YY.size);
                return MY(MY({}, YY), {}, {
                  size: BY(lY)
                })
              }));
            return BY.createElement(xY.c, null, YY.renderSymbolsStatically(HY))
          }))
        }
      }, {
        key: "renderSymbols",
        value: function() {
          var YY = this.props,
            QY = YY.points,
            bY = YY.isAnimationActive,
            lY = this.state.prevPoints;
          return !(bY && QY && QY.length) || lY && fY()(lY, QY) ? this.renderSymbolsStatically(QY) : this.renderSymbolsWithAnimation()
        }
      }, {
        key: "renderErrorBar",
        value: function() {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var YY = this.props,
            QY = YY.points,
            bY = YY.xAxis,
            lY = YY.yAxis,
            HY = YY.children,
            vY = (0, eY.f)(HY, dY.d);
          return vY ? vY.map((function(YY, HY) {
            var vY = YY.props,
              qY = vY.direction,
              VY = vY.dataKey;
            return BY.cloneElement(YY, {
              key: "".concat(qY, "-").concat(VY, "-").concat(QY[HY]),
              data: QY,
              xAxis: bY,
              yAxis: lY,
              layout: "x" === qY ? "vertical" : "horizontal",
              dataPointFormatter: function(YY, QY) {
                return {
                  x: YY.cx,
                  y: YY.cy,
                  value: "x" === qY ? +YY.node.x : +YY.node.y,
                  errorVal: (0, iY._)(YY, QY)
                }
              }
            })
          })) : null
        }
      }, {
        key: "renderLine",
        value: function() {
          var YY, QY, bY = this.props,
            lY = bY.points,
            HY = bY.line,
            vY = bY.lineType,
            qY = bY.lineJointType,
            VY = (0, eY.e)(this.props, !1),
            yY = (0, eY.e)(HY, !1);
          if ("joint" === vY) YY = lY.map((function(YY) {
            return {
              x: YY.cx,
              y: YY.cy
            }
          }));
          else if ("fitting" === vY) {
            var pY = (0, zY.n)(lY),
              ZY = pY.xmin,
              fY = pY.xmax,
              CY = pY.a,
              FY = pY.b,
              KY = function(YY) {
                return CY * YY + FY
              };
            YY = [{
              x: ZY,
              y: KY(ZY)
            }, {
              x: fY,
              y: KY(fY)
            }]
          }
          var DY = MY(MY(MY({}, VY), {}, {
            fill: "none",
            stroke: VY && VY.fill
          }, yY), {}, {
            points: YY
          });
          return QY = BY.isValidElement(HY) ? BY.cloneElement(HY, DY) : oY()(HY) ? HY(DY) : BY.createElement(wY.d, sY({}, DY, {
            type: qY
          })), BY.createElement(xY.c, {
            className: "recharts-scatter-line",
            key: "recharts-scatter-line"
          }, QY)
        }
      }, {
        key: "render",
        value: function() {
          var YY = this.props,
            QY = YY.hide,
            bY = YY.points,
            lY = YY.line,
            HY = YY.className,
            vY = YY.xAxis,
            qY = YY.yAxis,
            VY = YY.left,
            yY = YY.top,
            ZY = YY.width,
            fY = YY.height,
            CY = YY.id,
            oY = YY.isAnimationActive;
          if (QY || !bY || !bY.length) return null;
          var eY = this.state.isAnimationFinished,
            DY = (0, FY.d)("recharts-scatter", HY),
            GY = vY && vY.allowDataOverflow,
            AY = qY && qY.allowDataOverflow,
            LY = GY || AY,
            mY = pY()(CY) ? this.id : CY;
          return BY.createElement(xY.c, {
            className: DY,
            clipPath: LY ? "url(#clipPath-".concat(mY, ")") : null
          }, GY || AY ? BY.createElement("defs", null, BY.createElement("clipPath", {
            id: "clipPath-".concat(mY)
          }, BY.createElement("rect", {
            x: GY ? VY : VY - ZY / 2,
            y: AY ? yY : yY - fY / 2,
            width: GY ? ZY : 2 * ZY,
            height: AY ? fY : 2 * fY
          }))) : null, lY && this.renderLine(), this.renderErrorBar(), BY.createElement(xY.c, {
            key: "recharts-scatter-symbols"
          }, this.renderSymbols()), (!oY || eY) && KY.e.renderCallByParent(this.props, bY))
        }
      }], HY = [{
        key: "getDerivedStateFromProps",
        value: function(YY, QY) {
          return YY.animationId !== QY.prevAnimationId ? {
            prevAnimationId: YY.animationId,
            curPoints: YY.points,
            prevPoints: QY.curPoints
          } : YY.points !== QY.curPoints ? {
            curPoints: YY.points
          } : null
        }
      }], lY && aY(bY.prototype, lY), HY && aY(bY, HY), Object.defineProperty(bY, "prototype", {
        writable: !1
      }), bY;
      var bY, lY, HY
    }(BY.PureComponent);
    JY(YQ, "displayName", "Scatter"), JY(YQ, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      zAxisId: 0,
      legendType: "circle",
      lineType: "joint",
      lineJointType: "linear",
      data: [],
      shape: "circle",
      hide: !1,
      isAnimationActive: !DY.d.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "linear"
    }), JY(YQ, "getComposedData", (function(YY) {
      var QY = YY.xAxis,
        bY = YY.yAxis,
        lY = YY.zAxis,
        HY = YY.item,
        vY = YY.displayedData,
        qY = YY.xAxisTicks,
        BY = YY.yAxisTicks,
        VY = YY.offset,
        yY = HY.props.tooltipType,
        ZY = (0, eY.f)(HY.props.children, gY.b),
        fY = pY()(QY.dataKey) ? HY.props.dataKey : QY.dataKey,
        CY = pY()(bY.dataKey) ? HY.props.dataKey : bY.dataKey,
        oY = lY && lY.dataKey,
        FY = lY ? lY.range : hY.defaultProps.range,
        xY = FY && FY[0],
        KY = QY.scale.bandwidth ? QY.scale.bandwidth() : 0,
        DY = bY.scale.bandwidth ? bY.scale.bandwidth() : 0,
        GY = vY.map((function(YY, vY) {
          var VY = (0, iY._)(YY, fY),
            FY = (0, iY._)(YY, CY),
            eY = !pY()(oY) && (0, iY._)(YY, oY) || "-",
            GY = [{
              name: pY()(QY.dataKey) ? HY.props.name : QY.name || QY.dataKey,
              unit: QY.unit || "",
              value: VY,
              payload: YY,
              dataKey: fY,
              type: yY
            }, {
              name: pY()(bY.dataKey) ? HY.props.name : bY.name || bY.dataKey,
              unit: bY.unit || "",
              value: FY,
              payload: YY,
              dataKey: CY,
              type: yY
            }];
          "-" !== eY && GY.push({
            name: lY.name || lY.dataKey,
            unit: lY.unit || "",
            value: eY,
            payload: YY,
            dataKey: oY,
            type: yY
          });
          var AY = (0, iY.D)({
              axis: QY,
              ticks: qY,
              bandSize: KY,
              entry: YY,
              index: vY,
              dataKey: fY
            }),
            LY = (0, iY.D)({
              axis: bY,
              ticks: BY,
              bandSize: DY,
              entry: YY,
              index: vY,
              dataKey: CY
            }),
            mY = "-" !== eY ? lY.scale(eY) : xY,
            PY = Math.sqrt(Math.max(mY, 0) / Math.PI);
          return MY(MY({}, YY), {}, {
            cx: AY,
            cy: LY,
            x: AY - PY,
            y: LY - PY,
            xAxis: QY,
            yAxis: bY,
            zAxis: lY,
            width: 2 * PY,
            height: 2 * PY,
            size: mY,
            node: {
              x: VY,
              y: FY,
              z: eY
            },
            tooltipPayload: GY,
            tooltipPosition: {
              x: AY,
              y: LY
            },
            payload: YY
          }, ZY && ZY[vY] && ZY[vY].props)
        }));
      return MY({
        points: GY
      }, VY)
    }));
    var QQ = bY(9136),
      bQ = bY(9153),
      lQ = bY(8960),
      HQ = (0, lY.d)({
        chartName: "ComposedChart",
        GraphicalChild: [qY.c, HY.e, vY.b, YQ],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: QQ.d
        }, {
          axisType: "yAxis",
          AxisComp: bQ.b
        }, {
          axisType: "zAxis",
          AxisComp: hY
        }],
        formatAxisMap: lQ.e
      })
  },
  8115: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => Eb
    });
    var lY = bY(64),
      HY = bY(8065),
      vY = bY.n(HY),
      qY = bY(7912),
      BY = bY.n(qY),
      VY = bY(8122),
      yY = bY.n(VY),
      pY = bY(7829),
      ZY = bY.n(pY),
      fY = bY(8177),
      CY = bY.n(fY),
      oY = bY(7716),
      FY = bY.n(oY),
      xY = bY(7714),
      KY = bY(8640),
      eY = bY(8644),
      DY = bY(8650),
      GY = bY(8658),
      AY = bY(8742),
      LY = bY(8817),
      mY = bY(8824),
      PY = bY(8076),
      rY = bY(8851),
      jY = bY(8834),
      cY = bY(8842),
      hY = bY(7801);

    function wY(YY) {
      return wY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, wY(YY)
    }

    function dY(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function gY(YY) {
      for (var QY = 1; QY < arguments.length; QY++) {
        var bY = null != arguments[QY] ? arguments[QY] : {};
        QY % 2 ? dY(Object(bY), !0).forEach((function(QY) {
          zY(YY, QY, bY[QY])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : dY(Object(bY)).forEach((function(QY) {
          Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
        }))
      }
      return YY
    }

    function zY(YY, QY, bY) {
      return (QY = function(YY) {
        var QY = function(YY, QY) {
          if ("object" != wY(YY) || !YY) return YY;
          var bY = YY[Symbol.toPrimitive];
          if (void 0 !== bY) {
            var lY = bY.call(YY, QY || "default");
            if ("object" != wY(lY)) return lY;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === QY ? String : Number)(YY)
        }(YY, "string");
        return "symbol" == wY(QY) ? QY : QY + ""
      }(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }
    var iY = ["Webkit", "Moz", "O", "ms"];

    function uY(YY) {
      return uY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, uY(YY)
    }

    function OY() {
      return OY = Object.assign ? Object.assign.bind() : function(YY) {
        for (var QY = 1; QY < arguments.length; QY++) {
          var bY = arguments[QY];
          for (var lY in bY) Object.prototype.hasOwnProperty.call(bY, lY) && (YY[lY] = bY[lY])
        }
        return YY
      }, OY.apply(this, arguments)
    }

    function WY(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function tY(YY) {
      for (var QY = 1; QY < arguments.length; QY++) {
        var bY = null != arguments[QY] ? arguments[QY] : {};
        QY % 2 ? WY(Object(bY), !0).forEach((function(QY) {
          nY(YY, QY, bY[QY])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : WY(Object(bY)).forEach((function(QY) {
          Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
        }))
      }
      return YY
    }

    function EY(YY, QY) {
      for (var bY = 0; bY < QY.length; bY++) {
        var lY = QY[bY];
        lY.enumerable = lY.enumerable || !1, lY.configurable = !0, "value" in lY && (lY.writable = !0), Object.defineProperty(YY, MY(lY.key), lY)
      }
    }

    function UY(YY, QY, bY) {
      return QY = IY(QY),
        function(YY, QY) {
          if (QY && ("object" === uY(QY) || "function" === typeof QY)) return QY;
          if (void 0 !== QY) throw new TypeError("Derived constructors may only return object or undefined");
          return function(YY) {
            if (void 0 === YY) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return YY
          }(YY)
        }(YY, NY() ? Reflect.construct(QY, bY || [], IY(YY).constructor) : QY.apply(YY, bY))
    }

    function NY() {
      try {
        var YY = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (YY) {}
      return (NY = function() {
        return !!YY
      })()
    }

    function IY(YY) {
      return IY = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(YY) {
        return YY.__proto__ || Object.getPrototypeOf(YY)
      }, IY(YY)
    }

    function sY(YY, QY) {
      return sY = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(YY, QY) {
        return YY.__proto__ = QY, YY
      }, sY(YY, QY)
    }

    function nY(YY, QY, bY) {
      return (QY = MY(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }

    function MY(YY) {
      var QY = function(YY, QY) {
        if ("object" != uY(YY) || !YY) return YY;
        var bY = YY[Symbol.toPrimitive];
        if (void 0 !== bY) {
          var lY = bY.call(YY, QY || "default");
          if ("object" != uY(lY)) return lY;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === QY ? String : Number)(YY)
      }(YY, "string");
      return "symbol" == uY(QY) ? QY : QY + ""
    }
    var aY = function(YY) {
        return YY.changedTouches && !!YY.changedTouches.length
      },
      XY = function(YY) {
        function QY(YY) {
          var bY;
          return function(YY, QY) {
            if (!(YY instanceof QY)) throw new TypeError("Cannot call a class as a function")
          }(this, QY), nY(bY = UY(this, QY, [YY]), "handleDrag", (function(YY) {
            bY.leaveTimer && (clearTimeout(bY.leaveTimer), bY.leaveTimer = null), bY.state.isTravellerMoving ? bY.handleTravellerMove(YY) : bY.state.isSlideMoving && bY.handleSlideDrag(YY)
          })), nY(bY, "handleTouchMove", (function(YY) {
            null != YY.changedTouches && YY.changedTouches.length > 0 && bY.handleDrag(YY.changedTouches[0])
          })), nY(bY, "handleDragEnd", (function() {
            bY.setState({
              isTravellerMoving: !1,
              isSlideMoving: !1
            }, (function() {
              var YY = bY.props,
                QY = YY.endIndex,
                lY = YY.onDragEnd,
                HY = YY.startIndex;
              null === lY || void 0 === lY || lY({
                endIndex: QY,
                startIndex: HY
              })
            })), bY.detachDragEndListener()
          })), nY(bY, "handleLeaveWrapper", (function() {
            (bY.state.isTravellerMoving || bY.state.isSlideMoving) && (bY.leaveTimer = window.setTimeout(bY.handleDragEnd, bY.props.leaveTimeOut))
          })), nY(bY, "handleEnterSlideOrTraveller", (function() {
            bY.setState({
              isTextActive: !0
            })
          })), nY(bY, "handleLeaveSlideOrTraveller", (function() {
            bY.setState({
              isTextActive: !1
            })
          })), nY(bY, "handleSlideDragStart", (function(YY) {
            var QY = aY(YY) ? YY.changedTouches[0] : YY;
            bY.setState({
              isTravellerMoving: !1,
              isSlideMoving: !0,
              slideMoveStartX: QY.pageX
            }), bY.attachDragEndListener()
          })), bY.travellerDragStartHandlers = {
            startX: bY.handleTravellerDragStart.bind(bY, "startX"),
            endX: bY.handleTravellerDragStart.bind(bY, "endX")
          }, bY.state = {}, bY
        }
        return function(YY, QY) {
          if ("function" !== typeof QY && null !== QY) throw new TypeError("Super expression must either be null or a function");
          YY.prototype = Object.create(QY && QY.prototype, {
            constructor: {
              value: YY,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(YY, "prototype", {
            writable: !1
          }), QY && sY(YY, QY)
        }(QY, YY), bY = QY, HY = [{
          key: "componentWillUnmount",
          value: function() {
            this.leaveTimer && (clearTimeout(this.leaveTimer), this.leaveTimer = null), this.detachDragEndListener()
          }
        }, {
          key: "getIndex",
          value: function(YY) {
            var bY = YY.startX,
              lY = YY.endX,
              HY = this.state.scaleValues,
              vY = this.props,
              qY = vY.gap,
              BY = vY.data.length - 1,
              VY = Math.min(bY, lY),
              yY = Math.max(bY, lY),
              pY = QY.getIndexInRange(HY, VY),
              ZY = QY.getIndexInRange(HY, yY);
            return {
              startIndex: pY - pY % qY,
              endIndex: ZY === BY ? BY : ZY - ZY % qY
            }
          }
        }, {
          key: "getTextOfTick",
          value: function(YY) {
            var QY = this.props,
              bY = QY.data,
              lY = QY.tickFormatter,
              HY = QY.dataKey,
              vY = (0, cY._)(bY[YY], HY, YY);
            return BY()(lY) ? lY(vY, YY) : vY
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
          value: function(YY) {
            var QY = this.state,
              bY = QY.slideMoveStartX,
              lY = QY.startX,
              HY = QY.endX,
              vY = this.props,
              qY = vY.x,
              BY = vY.width,
              VY = vY.travellerWidth,
              yY = vY.startIndex,
              pY = vY.endIndex,
              ZY = vY.onChange,
              fY = YY.pageX - bY;
            fY > 0 ? fY = Math.min(fY, qY + BY - VY - HY, qY + BY - VY - lY) : fY < 0 && (fY = Math.max(fY, qY - lY, qY - HY));
            var CY = this.getIndex({
              startX: lY + fY,
              endX: HY + fY
            });
            CY.startIndex === yY && CY.endIndex === pY || !ZY || ZY(CY), this.setState({
              startX: lY + fY,
              endX: HY + fY,
              slideMoveStartX: YY.pageX
            })
          }
        }, {
          key: "handleTravellerDragStart",
          value: function(YY, QY) {
            var bY = aY(QY) ? QY.changedTouches[0] : QY;
            this.setState({
              isSlideMoving: !1,
              isTravellerMoving: !0,
              movingTravellerId: YY,
              brushMoveStartX: bY.pageX
            }), this.attachDragEndListener()
          }
        }, {
          key: "handleTravellerMove",
          value: function(YY) {
            var QY = this.state,
              bY = QY.brushMoveStartX,
              lY = QY.movingTravellerId,
              HY = QY.endX,
              vY = QY.startX,
              qY = this.state[lY],
              BY = this.props,
              VY = BY.x,
              yY = BY.width,
              pY = BY.travellerWidth,
              ZY = BY.onChange,
              fY = BY.gap,
              CY = BY.data,
              oY = {
                startX: this.state.startX,
                endX: this.state.endX
              },
              FY = YY.pageX - bY;
            FY > 0 ? FY = Math.min(FY, VY + yY - pY - qY) : FY < 0 && (FY = Math.max(FY, VY - qY)), oY[lY] = qY + FY;
            var xY = this.getIndex(oY),
              KY = xY.startIndex,
              eY = xY.endIndex;
            this.setState(nY(nY({}, lY, qY + FY), "brushMoveStartX", YY.pageX), (function() {
              ZY && function() {
                var YY = CY.length - 1;
                return "startX" === lY && (HY > vY ? KY % fY === 0 : eY % fY === 0) || HY < vY && eY === YY || "endX" === lY && (HY > vY ? eY % fY === 0 : KY % fY === 0) || HY > vY && eY === YY
              }() && ZY(xY)
            }))
          }
        }, {
          key: "handleTravellerMoveKeyboard",
          value: function(YY, QY) {
            var bY = this,
              lY = this.state,
              HY = lY.scaleValues,
              vY = lY.startX,
              qY = lY.endX,
              BY = this.state[QY],
              VY = HY.indexOf(BY);
            if (-1 !== VY) {
              var yY = VY + YY;
              if (!(-1 === yY || yY >= HY.length)) {
                var pY = HY[yY];
                "startX" === QY && pY >= qY || "endX" === QY && pY <= vY || this.setState(nY({}, QY, pY), (function() {
                  bY.props.onChange(bY.getIndex({
                    startX: bY.state.startX,
                    endX: bY.state.endX
                  }))
                }))
              }
            }
          }
        }, {
          key: "renderBackground",
          value: function() {
            var YY = this.props,
              QY = YY.x,
              bY = YY.y,
              HY = YY.width,
              vY = YY.height,
              qY = YY.fill,
              BY = YY.stroke;
            return lY.createElement("rect", {
              stroke: BY,
              fill: qY,
              x: QY,
              y: bY,
              width: HY,
              height: vY
            })
          }
        }, {
          key: "renderPanorama",
          value: function() {
            var YY = this.props,
              QY = YY.x,
              bY = YY.y,
              HY = YY.width,
              vY = YY.height,
              qY = YY.data,
              BY = YY.children,
              VY = YY.padding,
              yY = lY.Children.only(BY);
            return yY ? lY.cloneElement(yY, {
              x: QY,
              y: bY,
              width: HY,
              height: vY,
              margin: VY,
              compact: !0,
              data: qY
            }) : null
          }
        }, {
          key: "renderTravellerLayer",
          value: function(YY, bY) {
            var HY, vY, qY = this,
              BY = this.props,
              VY = BY.y,
              yY = BY.travellerWidth,
              pY = BY.height,
              ZY = BY.traveller,
              fY = BY.ariaLabel,
              CY = BY.data,
              oY = BY.startIndex,
              FY = BY.endIndex,
              xY = Math.max(YY, this.props.x),
              KY = tY(tY({}, (0, PY.e)(this.props, !1)), {}, {
                x: xY,
                y: VY,
                width: yY,
                height: pY
              }),
              eY = fY || "Min value: ".concat(null === (HY = CY[oY]) || void 0 === HY ? void 0 : HY.name, ", Max value: ").concat(null === (vY = CY[FY]) || void 0 === vY ? void 0 : vY.name);
            return lY.createElement(DY.c, {
              tabIndex: 0,
              role: "slider",
              "aria-label": eY,
              "aria-valuenow": YY,
              className: "recharts-brush-traveller",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.travellerDragStartHandlers[bY],
              onTouchStart: this.travellerDragStartHandlers[bY],
              onKeyDown: function(YY) {
                ["ArrowLeft", "ArrowRight"].includes(YY.key) && (YY.preventDefault(), YY.stopPropagation(), qY.handleTravellerMoveKeyboard("ArrowRight" === YY.key ? 1 : -1, bY))
              },
              onFocus: function() {
                qY.setState({
                  isTravellerFocused: !0
                })
              },
              onBlur: function() {
                qY.setState({
                  isTravellerFocused: !1
                })
              },
              style: {
                cursor: "col-resize"
              }
            }, QY.renderTraveller(ZY, KY))
          }
        }, {
          key: "renderSlide",
          value: function(YY, QY) {
            var bY = this.props,
              HY = bY.y,
              vY = bY.height,
              qY = bY.stroke,
              BY = bY.travellerWidth,
              VY = Math.min(YY, QY) + BY,
              yY = Math.max(Math.abs(QY - YY) - BY, 0);
            return lY.createElement("rect", {
              className: "recharts-brush-slide",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.handleSlideDragStart,
              onTouchStart: this.handleSlideDragStart,
              style: {
                cursor: "move"
              },
              stroke: "none",
              fill: qY,
              fillOpacity: .2,
              x: VY,
              y: HY,
              width: yY,
              height: vY
            })
          }
        }, {
          key: "renderText",
          value: function() {
            var YY = this.props,
              QY = YY.startIndex,
              bY = YY.endIndex,
              HY = YY.y,
              vY = YY.height,
              qY = YY.travellerWidth,
              BY = YY.stroke,
              VY = this.state,
              yY = VY.startX,
              pY = VY.endX,
              ZY = {
                pointerEvents: "none",
                fill: BY
              };
            return lY.createElement(DY.c, {
              className: "recharts-brush-texts"
            }, lY.createElement(jY.d, OY({
              textAnchor: "end",
              verticalAnchor: "middle",
              x: Math.min(yY, pY) - 5,
              y: HY + vY / 2
            }, ZY), this.getTextOfTick(QY)), lY.createElement(jY.d, OY({
              textAnchor: "start",
              verticalAnchor: "middle",
              x: Math.max(yY, pY) + qY + 5,
              y: HY + vY / 2
            }, ZY), this.getTextOfTick(bY)))
          }
        }, {
          key: "render",
          value: function() {
            var YY = this.props,
              QY = YY.data,
              bY = YY.className,
              HY = YY.children,
              vY = YY.x,
              qY = YY.y,
              BY = YY.width,
              VY = YY.height,
              yY = YY.alwaysShowText,
              pY = this.state,
              ZY = pY.startX,
              fY = pY.endX,
              CY = pY.isTextActive,
              oY = pY.isSlideMoving,
              FY = pY.isTravellerMoving,
              KY = pY.isTravellerFocused;
            if (!QY || !QY.length || !(0, hY.B)(vY) || !(0, hY.B)(qY) || !(0, hY.B)(BY) || !(0, hY.B)(VY) || BY <= 0 || VY <= 0) return null;
            var eY = (0, xY.d)("recharts-brush", bY),
              GY = 1 === lY.Children.count(HY),
              AY = function(YY, QY) {
                if (!YY) return null;
                var bY = YY.replace(/(\w)/, (function(YY) {
                    return YY.toUpperCase()
                  })),
                  lY = iY.reduce((function(YY, lY) {
                    return gY(gY({}, YY), {}, zY({}, lY + bY, QY))
                  }), {});
                return lY[YY] = QY, lY
              }("userSelect", "none");
            return lY.createElement(DY.c, {
              className: eY,
              onMouseLeave: this.handleLeaveWrapper,
              onTouchMove: this.handleTouchMove,
              style: AY
            }, this.renderBackground(), GY && this.renderPanorama(), this.renderSlide(ZY, fY), this.renderTravellerLayer(ZY, "startX"), this.renderTravellerLayer(fY, "endX"), (CY || oY || FY || KY || yY) && this.renderText())
          }
        }], vY = [{
          key: "renderDefaultTraveller",
          value: function(YY) {
            var QY = YY.x,
              bY = YY.y,
              HY = YY.width,
              vY = YY.height,
              qY = YY.stroke,
              BY = Math.floor(bY + vY / 2) - 1;
            return lY.createElement(lY.Fragment, null, lY.createElement("rect", {
              x: QY,
              y: bY,
              width: HY,
              height: vY,
              fill: qY,
              stroke: "none"
            }), lY.createElement("line", {
              x1: QY + 1,
              y1: BY,
              x2: QY + HY - 1,
              y2: BY,
              fill: "none",
              stroke: "#fff"
            }), lY.createElement("line", {
              x1: QY + 1,
              y1: BY + 2,
              x2: QY + HY - 1,
              y2: BY + 2,
              fill: "none",
              stroke: "#fff"
            }))
          }
        }, {
          key: "renderTraveller",
          value: function(YY, bY) {
            return lY.isValidElement(YY) ? lY.cloneElement(YY, bY) : BY()(YY) ? YY(bY) : QY.renderDefaultTraveller(bY)
          }
        }, {
          key: "getDerivedStateFromProps",
          value: function(YY, QY) {
            var bY = YY.data,
              lY = YY.width,
              HY = YY.x,
              vY = YY.travellerWidth,
              qY = YY.updateId,
              BY = YY.startIndex,
              VY = YY.endIndex;
            if (bY !== QY.prevData || qY !== QY.prevUpdateId) return tY({
              prevData: bY,
              prevTravellerWidth: vY,
              prevUpdateId: qY,
              prevX: HY,
              prevWidth: lY
            }, bY && bY.length ? function(YY) {
              var QY = YY.data,
                bY = YY.startIndex,
                lY = YY.endIndex,
                HY = YY.x,
                vY = YY.width,
                qY = YY.travellerWidth;
              if (!QY || !QY.length) return {};
              var BY = QY.length,
                VY = (0, rY.g)().domain(yY()(0, BY)).range([HY, HY + vY - qY]),
                pY = VY.domain().map((function(YY) {
                  return VY(YY)
                }));
              return {
                isTextActive: !1,
                isSlideMoving: !1,
                isTravellerMoving: !1,
                isTravellerFocused: !1,
                startX: VY(bY),
                endX: VY(lY),
                scale: VY,
                scaleValues: pY
              }
            }({
              data: bY,
              width: lY,
              x: HY,
              travellerWidth: vY,
              startIndex: BY,
              endIndex: VY
            }) : {
              scale: null,
              scaleValues: null
            });
            if (QY.scale && (lY !== QY.prevWidth || HY !== QY.prevX || vY !== QY.prevTravellerWidth)) {
              QY.scale.range([HY, HY + lY - vY]);
              var pY = QY.scale.domain().map((function(YY) {
                return QY.scale(YY)
              }));
              return {
                prevData: bY,
                prevTravellerWidth: vY,
                prevUpdateId: qY,
                prevX: HY,
                prevWidth: lY,
                startX: QY.scale(YY.startIndex),
                endX: QY.scale(YY.endIndex),
                scaleValues: pY
              }
            }
            return null
          }
        }, {
          key: "getIndexInRange",
          value: function(YY, QY) {
            for (var bY = 0, lY = YY.length - 1; lY - bY > 1;) {
              var HY = Math.floor((bY + lY) / 2);
              YY[HY] > QY ? lY = HY : bY = HY
            }
            return QY >= YY[lY] ? lY : bY
          }
        }], HY && EY(bY.prototype, HY), vY && EY(bY, vY), Object.defineProperty(bY, "prototype", {
          writable: !1
        }), bY;
        var bY, HY, vY
      }(lY.PureComponent);
    nY(XY, "displayName", "Brush"), nY(XY, "defaultProps", {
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
    var TY = bY(8837),
      RY = bY(8927),
      SY = bY(8943),
      JY = bY(8954),
      kY = bY(8960),
      YQ = bY(8073);

    function QQ() {
      return QQ = Object.assign ? Object.assign.bind() : function(YY) {
        for (var QY = 1; QY < arguments.length; QY++) {
          var bY = arguments[QY];
          for (var lY in bY) Object.prototype.hasOwnProperty.call(bY, lY) && (YY[lY] = bY[lY])
        }
        return YY
      }, QQ.apply(this, arguments)
    }

    function bQ(YY) {
      return bQ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, bQ(YY)
    }

    function lQ(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function HQ(YY) {
      for (var QY = 1; QY < arguments.length; QY++) {
        var bY = null != arguments[QY] ? arguments[QY] : {};
        QY % 2 ? lQ(Object(bY), !0).forEach((function(QY) {
          pQ(YY, QY, bY[QY])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : lQ(Object(bY)).forEach((function(QY) {
          Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
        }))
      }
      return YY
    }

    function vQ(YY, QY) {
      for (var bY = 0; bY < QY.length; bY++) {
        var lY = QY[bY];
        lY.enumerable = lY.enumerable || !1, lY.configurable = !0, "value" in lY && (lY.writable = !0), Object.defineProperty(YY, ZQ(lY.key), lY)
      }
    }

    function qQ(YY, QY, bY) {
      return QY = VQ(QY),
        function(YY, QY) {
          if (QY && ("object" === bQ(QY) || "function" === typeof QY)) return QY;
          if (void 0 !== QY) throw new TypeError("Derived constructors may only return object or undefined");
          return function(YY) {
            if (void 0 === YY) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return YY
          }(YY)
        }(YY, BQ() ? Reflect.construct(QY, bY || [], VQ(YY).constructor) : QY.apply(YY, bY))
    }

    function BQ() {
      try {
        var YY = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (YY) {}
      return (BQ = function() {
        return !!YY
      })()
    }

    function VQ(YY) {
      return VQ = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(YY) {
        return YY.__proto__ || Object.getPrototypeOf(YY)
      }, VQ(YY)
    }

    function yQ(YY, QY) {
      return yQ = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(YY, QY) {
        return YY.__proto__ = QY, YY
      }, yQ(YY, QY)
    }

    function pQ(YY, QY, bY) {
      return (QY = ZQ(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }

    function ZQ(YY) {
      var QY = function(YY, QY) {
        if ("object" != bQ(YY) || !YY) return YY;
        var bY = YY[Symbol.toPrimitive];
        if (void 0 !== bY) {
          var lY = bY.call(YY, QY || "default");
          if ("object" != bQ(lY)) return lY;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === QY ? String : Number)(YY)
      }(YY, "string");
      return "symbol" == bQ(QY) ? QY : QY + ""
    }
    var fQ = function(YY) {
      function QY() {
        return function(YY, QY) {
          if (!(YY instanceof QY)) throw new TypeError("Cannot call a class as a function")
        }(this, QY), qQ(this, QY, arguments)
      }
      return function(YY, QY) {
        if ("function" !== typeof QY && null !== QY) throw new TypeError("Super expression must either be null or a function");
        YY.prototype = Object.create(QY && QY.prototype, {
          constructor: {
            value: YY,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(YY, "prototype", {
          writable: !1
        }), QY && yQ(YY, QY)
      }(QY, YY), bY = QY, (HY = [{
        key: "render",
        value: function() {
          var YY = this.props,
            bY = YY.x,
            HY = YY.y,
            vY = YY.r,
            qY = YY.alwaysShow,
            BY = YY.clipPathId,
            VY = (0, hY.z)(bY),
            yY = (0, hY.z)(HY);
          if ((0, YQ.b)(void 0 === qY, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.'), !VY || !yY) return null;
          var pY = function(YY) {
            var QY = YY.x,
              bY = YY.y,
              lY = YY.xAxis,
              HY = YY.yAxis,
              vY = (0, kY.b)({
                x: lY.scale,
                y: HY.scale
              }),
              qY = vY.apply({
                x: QY,
                y: bY
              }, {
                bandAware: !0
              });
            return (0, JY.b)(YY, "discard") && !vY.isInRange(qY) ? null : qY
          }(this.props);
          if (!pY) return null;
          var ZY = pY.x,
            fY = pY.y,
            CY = this.props,
            oY = CY.shape,
            FY = CY.className,
            KY = HQ(HQ({
              clipPath: (0, JY.b)(this.props, "hidden") ? "url(#".concat(BY, ")") : void 0
            }, (0, PY.e)(this.props, !0)), {}, {
              cx: ZY,
              cy: fY
            });
          return lY.createElement(DY.c, {
            className: (0, xY.d)("recharts-reference-dot", FY)
          }, QY.renderDot(oY, KY), SY.c.renderCallByParent(this.props, {
            x: ZY - vY,
            y: fY - vY,
            width: 2 * vY,
            height: 2 * vY
          }))
        }
      }]) && vQ(bY.prototype, HY), vY && vQ(bY, vY), Object.defineProperty(bY, "prototype", {
        writable: !1
      }), bY;
      var bY, HY, vY
    }(lY.Component);
    pQ(fQ, "displayName", "ReferenceDot"), pQ(fQ, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#fff",
      stroke: "#ccc",
      fillOpacity: 1,
      strokeWidth: 1
    }), pQ(fQ, "renderDot", (function(YY, QY) {
      return lY.isValidElement(YY) ? lY.cloneElement(YY, QY) : BY()(YY) ? YY(QY) : lY.createElement(LY.c, QQ({}, QY, {
        cx: QY.cx,
        cy: QY.cy,
        className: "recharts-reference-dot-dot"
      }))
    }));
    var CQ = bY(9068);

    function oQ() {
      return oQ = Object.assign ? Object.assign.bind() : function(YY) {
        for (var QY = 1; QY < arguments.length; QY++) {
          var bY = arguments[QY];
          for (var lY in bY) Object.prototype.hasOwnProperty.call(bY, lY) && (YY[lY] = bY[lY])
        }
        return YY
      }, oQ.apply(this, arguments)
    }

    function FQ(YY) {
      return FQ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, FQ(YY)
    }

    function xQ(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function KQ(YY) {
      for (var QY = 1; QY < arguments.length; QY++) {
        var bY = null != arguments[QY] ? arguments[QY] : {};
        QY % 2 ? xQ(Object(bY), !0).forEach((function(QY) {
          mQ(YY, QY, bY[QY])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : xQ(Object(bY)).forEach((function(QY) {
          Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
        }))
      }
      return YY
    }

    function eQ(YY, QY) {
      for (var bY = 0; bY < QY.length; bY++) {
        var lY = QY[bY];
        lY.enumerable = lY.enumerable || !1, lY.configurable = !0, "value" in lY && (lY.writable = !0), Object.defineProperty(YY, PQ(lY.key), lY)
      }
    }

    function DQ(YY, QY, bY) {
      return QY = AQ(QY),
        function(YY, QY) {
          if (QY && ("object" === FQ(QY) || "function" === typeof QY)) return QY;
          if (void 0 !== QY) throw new TypeError("Derived constructors may only return object or undefined");
          return function(YY) {
            if (void 0 === YY) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return YY
          }(YY)
        }(YY, GQ() ? Reflect.construct(QY, bY || [], AQ(YY).constructor) : QY.apply(YY, bY))
    }

    function GQ() {
      try {
        var YY = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (YY) {}
      return (GQ = function() {
        return !!YY
      })()
    }

    function AQ(YY) {
      return AQ = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(YY) {
        return YY.__proto__ || Object.getPrototypeOf(YY)
      }, AQ(YY)
    }

    function LQ(YY, QY) {
      return LQ = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(YY, QY) {
        return YY.__proto__ = QY, YY
      }, LQ(YY, QY)
    }

    function mQ(YY, QY, bY) {
      return (QY = PQ(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }

    function PQ(YY) {
      var QY = function(YY, QY) {
        if ("object" != FQ(YY) || !YY) return YY;
        var bY = YY[Symbol.toPrimitive];
        if (void 0 !== bY) {
          var lY = bY.call(YY, QY || "default");
          if ("object" != FQ(lY)) return lY;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === QY ? String : Number)(YY)
      }(YY, "string");
      return "symbol" == FQ(QY) ? QY : QY + ""
    }
    var rQ = function(YY) {
      function QY() {
        return function(YY, QY) {
          if (!(YY instanceof QY)) throw new TypeError("Cannot call a class as a function")
        }(this, QY), DQ(this, QY, arguments)
      }
      return function(YY, QY) {
        if ("function" !== typeof QY && null !== QY) throw new TypeError("Super expression must either be null or a function");
        YY.prototype = Object.create(QY && QY.prototype, {
          constructor: {
            value: YY,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(YY, "prototype", {
          writable: !1
        }), QY && LQ(YY, QY)
      }(QY, YY), bY = QY, (HY = [{
        key: "render",
        value: function() {
          var YY = this.props,
            bY = YY.x1,
            HY = YY.x2,
            vY = YY.y1,
            qY = YY.y2,
            BY = YY.className,
            VY = YY.alwaysShow,
            yY = YY.clipPathId;
          (0, YQ.b)(void 0 === VY, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
          var pY = (0, hY.z)(bY),
            ZY = (0, hY.z)(HY),
            fY = (0, hY.z)(vY),
            CY = (0, hY.z)(qY),
            oY = this.props.shape;
          if (!pY && !ZY && !fY && !CY && !oY) return null;
          var FY = function(YY, QY, bY, lY, HY) {
            var vY = HY.x1,
              qY = HY.x2,
              BY = HY.y1,
              VY = HY.y2,
              yY = HY.xAxis,
              pY = HY.yAxis;
            if (!yY || !pY) return null;
            var ZY = (0, kY.b)({
                x: yY.scale,
                y: pY.scale
              }),
              fY = {
                x: YY ? ZY.x.apply(vY, {
                  position: "start"
                }) : ZY.x.rangeMin,
                y: bY ? ZY.y.apply(BY, {
                  position: "start"
                }) : ZY.y.rangeMin
              },
              CY = {
                x: QY ? ZY.x.apply(qY, {
                  position: "end"
                }) : ZY.x.rangeMax,
                y: lY ? ZY.y.apply(VY, {
                  position: "end"
                }) : ZY.y.rangeMax
              };
            return !(0, JY.b)(HY, "discard") || ZY.isInRange(fY) && ZY.isInRange(CY) ? (0, kY.k)(fY, CY) : null
          }(pY, ZY, fY, CY, this.props);
          if (!FY && !oY) return null;
          var KY = (0, JY.b)(this.props, "hidden") ? "url(#".concat(yY, ")") : void 0;
          return lY.createElement(DY.c, {
            className: (0, xY.d)("recharts-reference-area", BY)
          }, QY.renderRect(oY, KQ(KQ({
            clipPath: KY
          }, (0, PY.e)(this.props, !0)), FY)), SY.c.renderCallByParent(this.props, FY))
        }
      }]) && eQ(bY.prototype, HY), vY && eQ(bY, vY), Object.defineProperty(bY, "prototype", {
        writable: !1
      }), bY;
      var bY, HY, vY
    }(lY.Component);

    function jQ(YY) {
      return function(YY) {
        if (Array.isArray(YY)) return cQ(YY)
      }(YY) || function(YY) {
        if ("undefined" !== typeof Symbol && null != YY[Symbol.iterator] || null != YY["@@iterator"]) return Array.from(YY)
      }(YY) || function(YY, QY) {
        if (!YY) return;
        if ("string" === typeof YY) return cQ(YY, QY);
        var bY = Object.prototype.toString.call(YY).slice(8, -1);
        "Object" === bY && YY.constructor && (bY = YY.constructor.name);
        if ("Map" === bY || "Set" === bY) return Array.from(YY);
        if ("Arguments" === bY || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(bY)) return cQ(YY, QY)
      }(YY) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function cQ(YY, QY) {
      (null == QY || QY > YY.length) && (QY = YY.length);
      for (var bY = 0, lY = new Array(QY); bY < QY; bY++) lY[bY] = YY[bY];
      return lY
    }
    mQ(rQ, "displayName", "ReferenceArea"), mQ(rQ, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#ccc",
      fillOpacity: .5,
      stroke: "none",
      strokeWidth: 1
    }), mQ(rQ, "renderRect", (function(YY, QY) {
      return lY.isValidElement(YY) ? lY.cloneElement(YY, QY) : BY()(YY) ? YY(QY) : lY.createElement(mY.b, oQ({}, QY, {
        className: "recharts-reference-area-rect"
      }))
    }));
    var hQ = function(YY, QY, bY, lY, HY) {
        var vY = (0, PY.f)(YY, CQ.e),
          qY = (0, PY.f)(YY, fQ),
          BY = [].concat(jQ(vY), jQ(qY)),
          VY = (0, PY.f)(YY, rQ),
          yY = "".concat(lY, "Id"),
          pY = lY[0],
          ZY = QY;
        if (BY.length && (ZY = BY.reduce((function(YY, QY) {
            if (QY.props[yY] === bY && (0, JY.b)(QY.props, "extendDomain") && (0, hY.B)(QY.props[pY])) {
              var lY = QY.props[pY];
              return [Math.min(YY[0], lY), Math.max(YY[1], lY)]
            }
            return YY
          }), ZY)), VY.length) {
          var fY = "".concat(pY, "1"),
            CY = "".concat(pY, "2");
          ZY = VY.reduce((function(YY, QY) {
            if (QY.props[yY] === bY && (0, JY.b)(QY.props, "extendDomain") && (0, hY.B)(QY.props[fY]) && (0, hY.B)(QY.props[CY])) {
              var lY = QY.props[fY],
                HY = QY.props[CY];
              return [Math.min(YY[0], lY, HY), Math.max(YY[1], lY, HY)]
            }
            return YY
          }), ZY)
        }
        return HY && HY.length && (ZY = HY.reduce((function(YY, QY) {
          return (0, hY.B)(QY) ? [Math.min(YY[0], QY), Math.max(YY[1], QY)] : YY
        }), ZY)), ZY
      },
      wQ = bY(8948),
      dQ = bY(8095),
      gQ = bY(24),
      zQ = new(bY.n(gQ)()),
      iQ = "recharts.syncMouseEvents",
      uQ = bY(8104);

    function OQ(YY) {
      return OQ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, OQ(YY)
    }

    function WQ(YY, QY) {
      for (var bY = 0; bY < QY.length; bY++) {
        var lY = QY[bY];
        lY.enumerable = lY.enumerable || !1, lY.configurable = !0, "value" in lY && (lY.writable = !0), Object.defineProperty(YY, EQ(lY.key), lY)
      }
    }

    function tQ(YY, QY, bY) {
      return (QY = EQ(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }

    function EQ(YY) {
      var QY = function(YY, QY) {
        if ("object" != OQ(YY) || !YY) return YY;
        var bY = YY[Symbol.toPrimitive];
        if (void 0 !== bY) {
          var lY = bY.call(YY, QY || "default");
          if ("object" != OQ(lY)) return lY;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === QY ? String : Number)(YY)
      }(YY, "string");
      return "symbol" == OQ(QY) ? QY : QY + ""
    }
    var UQ = function() {
      return YY = function YY() {
        ! function(YY, QY) {
          if (!(YY instanceof QY)) throw new TypeError("Cannot call a class as a function")
        }(this, YY), tQ(this, "activeIndex", 0), tQ(this, "coordinateList", []), tQ(this, "layout", "horizontal")
      }, (QY = [{
        key: "setDetails",
        value: function(YY) {
          var QY, bY = YY.coordinateList,
            lY = void 0 === bY ? null : bY,
            HY = YY.container,
            vY = void 0 === HY ? null : HY,
            qY = YY.layout,
            BY = void 0 === qY ? null : qY,
            VY = YY.offset,
            yY = void 0 === VY ? null : VY,
            pY = YY.mouseHandlerCallback,
            ZY = void 0 === pY ? null : pY;
          this.coordinateList = null !== (QY = null !== lY && void 0 !== lY ? lY : this.coordinateList) && void 0 !== QY ? QY : [], this.container = null !== vY && void 0 !== vY ? vY : this.container, this.layout = null !== BY && void 0 !== BY ? BY : this.layout, this.offset = null !== yY && void 0 !== yY ? yY : this.offset, this.mouseHandlerCallback = null !== ZY && void 0 !== ZY ? ZY : this.mouseHandlerCallback, this.activeIndex = Math.min(Math.max(this.activeIndex, 0), this.coordinateList.length - 1)
        }
      }, {
        key: "focus",
        value: function() {
          this.spoofMouse()
        }
      }, {
        key: "keyboardEvent",
        value: function(YY) {
          if (0 !== this.coordinateList.length) switch (YY.key) {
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
        value: function(YY) {
          this.activeIndex = YY
        }
      }, {
        key: "spoofMouse",
        value: function() {
          var YY, QY;
          if ("horizontal" === this.layout && 0 !== this.coordinateList.length) {
            var bY = this.container.getBoundingClientRect(),
              lY = bY.x,
              HY = bY.y,
              vY = bY.height,
              qY = this.coordinateList[this.activeIndex].coordinate,
              BY = (null === (YY = window) || void 0 === YY ? void 0 : YY.scrollX) || 0,
              VY = (null === (QY = window) || void 0 === QY ? void 0 : QY.scrollY) || 0,
              yY = lY + qY + BY,
              pY = HY + this.offset.top + vY / 2 + VY;
            this.mouseHandlerCallback({
              pageX: yY,
              pageY: pY
            })
          }
        }
      }]) && WQ(YY.prototype, QY), bY && WQ(YY, bY), Object.defineProperty(YY, "prototype", {
        writable: !1
      }), YY;
      var YY, QY, bY
    }();
    var NQ = bY(9040),
      IQ = bY(9120);

    function sQ(YY) {
      return sQ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, sQ(YY)
    }
    var nQ = ["x", "y", "top", "left", "width", "height", "className"];

    function MQ() {
      return MQ = Object.assign ? Object.assign.bind() : function(YY) {
        for (var QY = 1; QY < arguments.length; QY++) {
          var bY = arguments[QY];
          for (var lY in bY) Object.prototype.hasOwnProperty.call(bY, lY) && (YY[lY] = bY[lY])
        }
        return YY
      }, MQ.apply(this, arguments)
    }

    function aQ(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function XQ(YY, QY, bY) {
      return (QY = function(YY) {
        var QY = function(YY, QY) {
          if ("object" != sQ(YY) || !YY) return YY;
          var bY = YY[Symbol.toPrimitive];
          if (void 0 !== bY) {
            var lY = bY.call(YY, QY || "default");
            if ("object" != sQ(lY)) return lY;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === QY ? String : Number)(YY)
        }(YY, "string");
        return "symbol" == sQ(QY) ? QY : QY + ""
      }(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }

    function TQ(YY, QY) {
      if (null == YY) return {};
      var bY, lY, HY = function(YY, QY) {
        if (null == YY) return {};
        var bY = {};
        for (var lY in YY)
          if (Object.prototype.hasOwnProperty.call(YY, lY)) {
            if (QY.indexOf(lY) >= 0) continue;
            bY[lY] = YY[lY]
          } return bY
      }(YY, QY);
      if (Object.getOwnPropertySymbols) {
        var vY = Object.getOwnPropertySymbols(YY);
        for (lY = 0; lY < vY.length; lY++) bY = vY[lY], QY.indexOf(bY) >= 0 || Object.prototype.propertyIsEnumerable.call(YY, bY) && (HY[bY] = YY[bY])
      }
      return HY
    }
    var RQ = function(YY, QY, bY, lY, HY, vY) {
        return "M".concat(YY, ",").concat(HY, "v").concat(lY, "M").concat(vY, ",").concat(QY, "h").concat(bY)
      },
      SQ = function(YY) {
        var QY = YY.x,
          bY = void 0 === QY ? 0 : QY,
          HY = YY.y,
          vY = void 0 === HY ? 0 : HY,
          qY = YY.top,
          BY = void 0 === qY ? 0 : qY,
          VY = YY.left,
          yY = void 0 === VY ? 0 : VY,
          pY = YY.width,
          ZY = void 0 === pY ? 0 : pY,
          fY = YY.height,
          CY = void 0 === fY ? 0 : fY,
          oY = YY.className,
          FY = function(YY) {
            for (var QY = 1; QY < arguments.length; QY++) {
              var bY = null != arguments[QY] ? arguments[QY] : {};
              QY % 2 ? aQ(Object(bY), !0).forEach((function(QY) {
                XQ(YY, QY, bY[QY])
              })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : aQ(Object(bY)).forEach((function(QY) {
                Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
              }))
            }
            return YY
          }({
            x: bY,
            y: vY,
            top: BY,
            left: yY,
            width: ZY,
            height: CY
          }, TQ(YY, nQ));
        return (0, hY.B)(bY) && (0, hY.B)(vY) && (0, hY.B)(ZY) && (0, hY.B)(CY) && (0, hY.B)(BY) && (0, hY.B)(yY) ? lY.createElement("path", MQ({}, (0, PY.e)(FY, !0), {
          className: (0, xY.d)("recharts-cross", oY),
          d: RQ(bY, vY, ZY, CY, BY, yY)
        })) : null
      };

    function JQ(YY) {
      var QY = YY.cx,
        bY = YY.cy,
        lY = YY.radius,
        HY = YY.startAngle,
        vY = YY.endAngle;
      return {
        points: [(0, wQ.k)(QY, bY, lY, HY), (0, wQ.k)(QY, bY, lY, vY)],
        cx: QY,
        cy: bY,
        radius: lY,
        startAngle: HY,
        endAngle: vY
      }
    }
    var kQ = bY(9061);

    function Yb(YY, QY, bY) {
      var lY, HY, vY, qY;
      if ("horizontal" === YY) vY = lY = QY.x, HY = bY.top, qY = bY.top + bY.height;
      else if ("vertical" === YY) qY = HY = QY.y, lY = bY.left, vY = bY.left + bY.width;
      else if (null != QY.cx && null != QY.cy) {
        if ("centric" !== YY) return JQ(QY);
        var BY = QY.cx,
          VY = QY.cy,
          yY = QY.innerRadius,
          pY = QY.outerRadius,
          ZY = QY.angle,
          fY = (0, wQ.k)(BY, VY, yY, ZY),
          CY = (0, wQ.k)(BY, VY, pY, ZY);
        lY = fY.x, HY = fY.y, vY = CY.x, qY = CY.y
      }
      return [{
        x: lY,
        y: HY
      }, {
        x: vY,
        y: qY
      }]
    }

    function Qb(YY) {
      return Qb = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, Qb(YY)
    }

    function bb(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function lb(YY) {
      for (var QY = 1; QY < arguments.length; QY++) {
        var bY = null != arguments[QY] ? arguments[QY] : {};
        QY % 2 ? bb(Object(bY), !0).forEach((function(QY) {
          Hb(YY, QY, bY[QY])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : bb(Object(bY)).forEach((function(QY) {
          Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
        }))
      }
      return YY
    }

    function Hb(YY, QY, bY) {
      return (QY = function(YY) {
        var QY = function(YY, QY) {
          if ("object" != Qb(YY) || !YY) return YY;
          var bY = YY[Symbol.toPrimitive];
          if (void 0 !== bY) {
            var lY = bY.call(YY, QY || "default");
            if ("object" != Qb(lY)) return lY;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === QY ? String : Number)(YY)
        }(YY, "string");
        return "symbol" == Qb(QY) ? QY : QY + ""
      }(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }

    function vb(YY) {
      var QY, bY, HY, vY = YY.element,
        qY = YY.tooltipEventType,
        BY = YY.isActive,
        VY = YY.activeCoordinate,
        yY = YY.activePayload,
        pY = YY.offset,
        ZY = YY.activeTooltipIndex,
        fY = YY.tooltipAxisBandSize,
        CY = YY.layout,
        oY = YY.chartName,
        FY = null !== (QY = vY.props.cursor) && void 0 !== QY ? QY : null === (bY = vY.type.defaultProps) || void 0 === bY ? void 0 : bY.cursor;
      if (!vY || !FY || !BY || !VY || "ScatterChart" !== oY && "axis" !== qY) return null;
      var KY = IQ.d;
      if ("ScatterChart" === oY) HY = VY, KY = SQ;
      else if ("BarChart" === oY) HY = function(YY, QY, bY, lY) {
        var HY = lY / 2;
        return {
          stroke: "none",
          fill: "#ccc",
          x: "horizontal" === YY ? QY.x - HY : bY.left + .5,
          y: "horizontal" === YY ? bY.top + .5 : QY.y - HY,
          width: "horizontal" === YY ? lY : bY.width - 1,
          height: "horizontal" === YY ? bY.height - 1 : lY
        }
      }(CY, VY, pY, fY), KY = mY.b;
      else if ("radial" === CY) {
        var eY = JQ(VY),
          DY = eY.cx,
          GY = eY.cy,
          AY = eY.radius;
        HY = {
          cx: DY,
          cy: GY,
          startAngle: eY.startAngle,
          endAngle: eY.endAngle,
          innerRadius: AY,
          outerRadius: AY
        }, KY = kQ.d
      } else HY = {
        points: Yb(CY, VY, pY)
      }, KY = IQ.d;
      var LY = lb(lb(lb(lb({
        stroke: "#ccc",
        pointerEvents: "none"
      }, pY), HY), (0, PY.e)(FY, !1)), {}, {
        payload: yY,
        payloadIndex: ZY,
        className: (0, xY.d)("recharts-tooltip-cursor", FY.className)
      });
      return (0, lY.isValidElement)(FY) ? (0, lY.cloneElement)(FY, LY) : (0, lY.createElement)(KY, LY)
    }
    var qb = bY(9086),
      Bb = ["item"],
      Vb = ["children", "className", "width", "height", "style", "compact", "title", "desc"];

    function yb(YY) {
      return yb = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, yb(YY)
    }

    function pb() {
      return pb = Object.assign ? Object.assign.bind() : function(YY) {
        for (var QY = 1; QY < arguments.length; QY++) {
          var bY = arguments[QY];
          for (var lY in bY) Object.prototype.hasOwnProperty.call(bY, lY) && (YY[lY] = bY[lY])
        }
        return YY
      }, pb.apply(this, arguments)
    }

    function Zb(YY, QY) {
      return function(YY) {
        if (Array.isArray(YY)) return YY
      }(YY) || function(YY, QY) {
        var bY = null == YY ? null : "undefined" != typeof Symbol && YY[Symbol.iterator] || YY["@@iterator"];
        if (null != bY) {
          var lY, HY, vY, qY, BY = [],
            VY = !0,
            yY = !1;
          try {
            if (vY = (bY = bY.call(YY)).next, 0 === QY) {
              if (Object(bY) !== bY) return;
              VY = !1
            } else
              for (; !(VY = (lY = vY.call(bY)).done) && (BY.push(lY.value), BY.length !== QY); VY = !0);
          } catch (YY) {
            yY = !0, HY = YY
          } finally {
            try {
              if (!VY && null != bY.return && (qY = bY.return(), Object(qY) !== qY)) return
            } finally {
              if (yY) throw HY
            }
          }
          return BY
        }
      }(YY, QY) || Db(YY, QY) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function fb(YY, QY) {
      if (null == YY) return {};
      var bY, lY, HY = function(YY, QY) {
        if (null == YY) return {};
        var bY = {};
        for (var lY in YY)
          if (Object.prototype.hasOwnProperty.call(YY, lY)) {
            if (QY.indexOf(lY) >= 0) continue;
            bY[lY] = YY[lY]
          } return bY
      }(YY, QY);
      if (Object.getOwnPropertySymbols) {
        var vY = Object.getOwnPropertySymbols(YY);
        for (lY = 0; lY < vY.length; lY++) bY = vY[lY], QY.indexOf(bY) >= 0 || Object.prototype.propertyIsEnumerable.call(YY, bY) && (HY[bY] = YY[bY])
      }
      return HY
    }

    function Cb(YY, QY) {
      for (var bY = 0; bY < QY.length; bY++) {
        var lY = QY[bY];
        lY.enumerable = lY.enumerable || !1, lY.configurable = !0, "value" in lY && (lY.writable = !0), Object.defineProperty(YY, Pb(lY.key), lY)
      }
    }

    function ob(YY, QY, bY) {
      return QY = xb(QY),
        function(YY, QY) {
          if (QY && ("object" === yb(QY) || "function" === typeof QY)) return QY;
          if (void 0 !== QY) throw new TypeError("Derived constructors may only return object or undefined");
          return function(YY) {
            if (void 0 === YY) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return YY
          }(YY)
        }(YY, Fb() ? Reflect.construct(QY, bY || [], xb(YY).constructor) : QY.apply(YY, bY))
    }

    function Fb() {
      try {
        var YY = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (YY) {}
      return (Fb = function() {
        return !!YY
      })()
    }

    function xb(YY) {
      return xb = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(YY) {
        return YY.__proto__ || Object.getPrototypeOf(YY)
      }, xb(YY)
    }

    function Kb(YY, QY) {
      return Kb = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(YY, QY) {
        return YY.__proto__ = QY, YY
      }, Kb(YY, QY)
    }

    function eb(YY) {
      return function(YY) {
        if (Array.isArray(YY)) return Gb(YY)
      }(YY) || function(YY) {
        if ("undefined" !== typeof Symbol && null != YY[Symbol.iterator] || null != YY["@@iterator"]) return Array.from(YY)
      }(YY) || Db(YY) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Db(YY, QY) {
      if (YY) {
        if ("string" === typeof YY) return Gb(YY, QY);
        var bY = Object.prototype.toString.call(YY).slice(8, -1);
        return "Object" === bY && YY.constructor && (bY = YY.constructor.name), "Map" === bY || "Set" === bY ? Array.from(YY) : "Arguments" === bY || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(bY) ? Gb(YY, QY) : void 0
      }
    }

    function Gb(YY, QY) {
      (null == QY || QY > YY.length) && (QY = YY.length);
      for (var bY = 0, lY = new Array(QY); bY < QY; bY++) lY[bY] = YY[bY];
      return lY
    }

    function Ab(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function Lb(YY) {
      for (var QY = 1; QY < arguments.length; QY++) {
        var bY = null != arguments[QY] ? arguments[QY] : {};
        QY % 2 ? Ab(Object(bY), !0).forEach((function(QY) {
          mb(YY, QY, bY[QY])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : Ab(Object(bY)).forEach((function(QY) {
          Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
        }))
      }
      return YY
    }

    function mb(YY, QY, bY) {
      return (QY = Pb(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }

    function Pb(YY) {
      var QY = function(YY, QY) {
        if ("object" != yb(YY) || !YY) return YY;
        var bY = YY[Symbol.toPrimitive];
        if (void 0 !== bY) {
          var lY = bY.call(YY, QY || "default");
          if ("object" != yb(lY)) return lY;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === QY ? String : Number)(YY)
      }(YY, "string");
      return "symbol" == yb(QY) ? QY : QY + ""
    }
    var rb = {
        xAxis: ["bottom", "top"],
        yAxis: ["left", "right"]
      },
      jb = {
        width: "100%",
        height: "100%"
      },
      cb = {
        x: 0,
        y: 0
      };

    function hb(YY) {
      return YY
    }
    var wb = function(YY, QY) {
      var bY = QY.graphicalItems,
        lY = QY.dataStartIndex,
        HY = QY.dataEndIndex,
        vY = (null !== bY && void 0 !== bY ? bY : []).reduce((function(YY, QY) {
          var bY = QY.props.data;
          return bY && bY.length ? [].concat(eb(YY), eb(bY)) : YY
        }), []);
      return vY.length > 0 ? vY : YY && YY.length && (0, hY.B)(lY) && (0, hY.B)(HY) ? YY.slice(lY, HY + 1) : []
    };

    function db(YY) {
      return "number" === YY ? [0, "auto"] : void 0
    }
    var gb = function(YY, QY, bY, lY) {
        var HY = YY.graphicalItems,
          vY = YY.tooltipAxis,
          qY = wb(QY, YY);
        return bY < 0 || !HY || !HY.length || bY >= qY.length ? null : HY.reduce((function(HY, BY) {
          var VY, yY, pY = null !== (VY = BY.props.data) && void 0 !== VY ? VY : QY;
          if (pY && YY.dataStartIndex + YY.dataEndIndex !== 0 && YY.dataEndIndex - YY.dataStartIndex >= bY && (pY = pY.slice(YY.dataStartIndex, YY.dataEndIndex + 1)), vY.dataKey && !vY.allowDuplicatedCategory) {
            var ZY = void 0 === pY ? qY : pY;
            yY = (0, hY.f)(ZY, vY.dataKey, lY)
          } else yY = pY && pY[bY] || qY[bY];
          return yY ? [].concat(eb(HY), [(0, cY.Y)(BY, yY)]) : HY
        }), [])
      },
      zb = function(YY, QY, bY, lY) {
        var HY = lY || {
            x: YY.chartX,
            y: YY.chartY
          },
          vY = function(YY, QY) {
            return "horizontal" === QY ? YY.x : "vertical" === QY ? YY.y : "centric" === QY ? YY.angle : YY.radius
          }(HY, bY),
          qY = YY.orderedTooltipTicks,
          BY = YY.tooltipAxis,
          VY = YY.tooltipTicks,
          yY = (0, cY.e)(vY, qY, VY, BY);
        if (yY >= 0 && VY) {
          var pY = VY[yY] && VY[yY].value,
            ZY = gb(YY, QY, yY, pY),
            fY = function(YY, QY, bY, lY) {
              var HY = QY.find((function(YY) {
                return YY && YY.index === bY
              }));
              if (HY) {
                if ("horizontal" === YY) return {
                  x: HY.coordinate,
                  y: lY.y
                };
                if ("vertical" === YY) return {
                  x: lY.x,
                  y: HY.coordinate
                };
                if ("centric" === YY) {
                  var vY = HY.coordinate,
                    qY = lY.radius;
                  return Lb(Lb(Lb({}, lY), (0, wQ.k)(lY.cx, lY.cy, qY, vY)), {}, {
                    angle: vY,
                    radius: qY
                  })
                }
                var BY = HY.coordinate,
                  VY = lY.angle;
                return Lb(Lb(Lb({}, lY), (0, wQ.k)(lY.cx, lY.cy, BY, VY)), {}, {
                  angle: VY,
                  radius: BY
                })
              }
              return cb
            }(bY, qY, yY, HY);
          return {
            activeTooltipIndex: yY,
            activeLabel: pY,
            activePayload: ZY,
            activeCoordinate: fY
          }
        }
        return null
      },
      ib = function(YY, QY) {
        var bY = QY.axes,
          lY = QY.graphicalItems,
          HY = QY.axisType,
          qY = QY.axisIdKey,
          BY = QY.stackGroups,
          VY = QY.dataStartIndex,
          pY = QY.dataEndIndex,
          ZY = YY.layout,
          fY = YY.children,
          CY = YY.stackOffset,
          oY = (0, cY.$)(ZY, HY);
        return bY.reduce((function(QY, bY) {
          var FY, xY = void 0 !== bY.type.defaultProps ? Lb(Lb({}, bY.type.defaultProps), bY.props) : bY.props,
            KY = xY.type,
            eY = xY.dataKey,
            DY = xY.allowDataOverflow,
            GY = xY.allowDuplicatedCategory,
            AY = xY.scale,
            LY = xY.ticks,
            mY = xY.includeHidden,
            PY = xY[qY];
          if (QY[PY]) return QY;
          var rY, jY, wY, dY = wb(YY.data, {
              graphicalItems: lY.filter((function(YY) {
                var QY;
                return (qY in YY.props ? YY.props[qY] : null === (QY = YY.type.defaultProps) || void 0 === QY ? void 0 : QY[qY]) === PY
              })),
              dataStartIndex: VY,
              dataEndIndex: pY
            }),
            gY = dY.length;
          (function(YY, QY, bY) {
            if ("number" === bY && !0 === QY && Array.isArray(YY)) {
              var lY = null === YY || void 0 === YY ? void 0 : YY[0],
                HY = null === YY || void 0 === YY ? void 0 : YY[1];
              if (lY && HY && (0, hY.B)(lY) && (0, hY.B)(HY)) return !0
            }
            return !1
          })(xY.domain, DY, KY) && (rY = (0, cY.nb)(xY.domain, null, DY), !oY || "number" !== KY && "auto" === AY || (wY = (0, cY.F)(dY, eY, "category")));
          var zY = db(KY);
          if (!rY || 0 === rY.length) {
            var iY, uY = null !== (iY = xY.domain) && void 0 !== iY ? iY : zY;
            if (eY) {
              if (rY = (0, cY.F)(dY, eY, KY), "category" === KY && oY) {
                var OY = (0, hY.r)(rY);
                GY && OY ? (jY = rY, rY = yY()(0, gY)) : GY || (rY = (0, cY.cb)(uY, rY, bY).reduce((function(YY, QY) {
                  return YY.indexOf(QY) >= 0 ? YY : [].concat(eb(YY), [QY])
                }), []))
              } else if ("category" === KY) rY = GY ? rY.filter((function(YY) {
                return "" !== YY && !vY()(YY)
              })) : (0, cY.cb)(uY, rY, bY).reduce((function(YY, QY) {
                return YY.indexOf(QY) >= 0 || "" === QY || vY()(QY) ? YY : [].concat(eb(YY), [QY])
              }), []);
              else if ("number" === KY) {
                var WY = (0, cY.gb)(dY, lY.filter((function(YY) {
                  var QY, bY, lY = qY in YY.props ? YY.props[qY] : null === (QY = YY.type.defaultProps) || void 0 === QY ? void 0 : QY[qY],
                    HY = "hide" in YY.props ? YY.props.hide : null === (bY = YY.type.defaultProps) || void 0 === bY ? void 0 : bY.hide;
                  return lY === PY && (mY || !HY)
                })), eY, HY, ZY);
                WY && (rY = WY)
              }!oY || "number" !== KY && "auto" === AY || (wY = (0, cY.F)(dY, eY, "category"))
            } else rY = oY ? yY()(0, gY) : BY && BY[PY] && BY[PY].hasStack && "number" === KY ? "expand" === CY ? [0, 1] : (0, cY.J)(BY[PY].stackGroups, VY, pY) : (0, cY.G)(dY, lY.filter((function(YY) {
              var QY = qY in YY.props ? YY.props[qY] : YY.type.defaultProps[qY],
                bY = "hide" in YY.props ? YY.props.hide : YY.type.defaultProps.hide;
              return QY === PY && (mY || !bY)
            })), KY, ZY, !0);
            if ("number" === KY) rY = hQ(fY, rY, PY, HY, LY), uY && (rY = (0, cY.nb)(uY, rY, DY));
            else if ("category" === KY && uY) {
              var tY = uY;
              rY.every((function(YY) {
                return tY.indexOf(YY) >= 0
              })) && (rY = tY)
            }
          }
          return Lb(Lb({}, QY), {}, mb({}, PY, Lb(Lb({}, xY), {}, {
            axisType: HY,
            domain: rY,
            categoricalDomain: wY,
            duplicateDomain: jY,
            originalDomain: null !== (FY = xY.domain) && void 0 !== FY ? FY : zY,
            isCategorical: oY,
            layout: ZY
          })))
        }), {})
      },
      ub = function(YY, QY) {
        var bY = QY.axisType,
          lY = void 0 === bY ? "xAxis" : bY,
          HY = QY.AxisComp,
          vY = QY.graphicalItems,
          qY = QY.stackGroups,
          BY = QY.dataStartIndex,
          VY = QY.dataEndIndex,
          pY = YY.children,
          fY = "".concat(lY, "Id"),
          CY = (0, PY.f)(pY, HY),
          oY = {};
        return CY && CY.length ? oY = ib(YY, {
          axes: CY,
          graphicalItems: vY,
          axisType: lY,
          axisIdKey: fY,
          stackGroups: qY,
          dataStartIndex: BY,
          dataEndIndex: VY
        }) : vY && vY.length && (oY = function(YY, QY) {
          var bY = QY.graphicalItems,
            lY = QY.Axis,
            HY = QY.axisType,
            vY = QY.axisIdKey,
            qY = QY.stackGroups,
            BY = QY.dataStartIndex,
            VY = QY.dataEndIndex,
            pY = YY.layout,
            fY = YY.children,
            CY = wb(YY.data, {
              graphicalItems: bY,
              dataStartIndex: BY,
              dataEndIndex: VY
            }),
            oY = CY.length,
            FY = (0, cY.$)(pY, HY),
            xY = -1;
          return bY.reduce((function(YY, QY) {
            var KY, eY = (void 0 !== QY.type.defaultProps ? Lb(Lb({}, QY.type.defaultProps), QY.props) : QY.props)[vY],
              DY = db("number");
            return YY[eY] ? YY : (xY++, FY ? KY = yY()(0, oY) : qY && qY[eY] && qY[eY].hasStack ? (KY = (0, cY.J)(qY[eY].stackGroups, BY, VY), KY = hQ(fY, KY, eY, HY)) : (KY = (0, cY.nb)(DY, (0, cY.G)(CY, bY.filter((function(YY) {
              var QY, bY, lY = vY in YY.props ? YY.props[vY] : null === (QY = YY.type.defaultProps) || void 0 === QY ? void 0 : QY[vY],
                HY = "hide" in YY.props ? YY.props.hide : null === (bY = YY.type.defaultProps) || void 0 === bY ? void 0 : bY.hide;
              return lY === eY && !HY
            })), "number", pY), lY.defaultProps.allowDataOverflow), KY = hQ(fY, KY, eY, HY)), Lb(Lb({}, YY), {}, mb({}, eY, Lb(Lb({
              axisType: HY
            }, lY.defaultProps), {}, {
              hide: !0,
              orientation: ZY()(rb, "".concat(HY, ".").concat(xY % 2), null),
              domain: KY,
              originalDomain: DY,
              isCategorical: FY,
              layout: pY
            }))))
          }), {})
        }(YY, {
          Axis: HY,
          graphicalItems: vY,
          axisType: lY,
          axisIdKey: fY,
          stackGroups: qY,
          dataStartIndex: BY,
          dataEndIndex: VY
        })), oY
      },
      Ob = function(YY) {
        var QY = YY.children,
          bY = YY.defaultShowTooltip,
          lY = (0, PY.i)(QY, XY),
          HY = 0,
          vY = 0;
        return YY.data && 0 !== YY.data.length && (vY = YY.data.length - 1), lY && lY.props && (lY.props.startIndex >= 0 && (HY = lY.props.startIndex), lY.props.endIndex >= 0 && (vY = lY.props.endIndex)), {
          chartX: 0,
          chartY: 0,
          dataStartIndex: HY,
          dataEndIndex: vY,
          activeTooltipIndex: -1,
          isTooltipActive: Boolean(bY)
        }
      },
      Wb = function(YY) {
        return "horizontal" === YY ? {
          numericAxisName: "yAxis",
          cateAxisName: "xAxis"
        } : "vertical" === YY ? {
          numericAxisName: "xAxis",
          cateAxisName: "yAxis"
        } : "centric" === YY ? {
          numericAxisName: "radiusAxis",
          cateAxisName: "angleAxis"
        } : {
          numericAxisName: "angleAxis",
          cateAxisName: "radiusAxis"
        }
      },
      tb = function(YY, QY) {
        return "xAxis" === QY ? YY[QY].width : "yAxis" === QY ? YY[QY].height : void 0
      },
      Eb = function(YY) {
        var QY = YY.chartName,
          bY = YY.GraphicalChild,
          HY = YY.defaultTooltipEventType,
          qY = void 0 === HY ? "axis" : HY,
          VY = YY.validateTooltipEventTypes,
          yY = void 0 === VY ? ["axis"] : VY,
          pY = YY.axisComponents,
          fY = YY.legendContent,
          oY = YY.formatAxisMap,
          rY = YY.defaultProps,
          jY = function(YY, QY) {
            var bY = QY.graphicalItems,
              lY = QY.stackGroups,
              HY = QY.offset,
              qY = QY.updateId,
              BY = QY.dataStartIndex,
              VY = QY.dataEndIndex,
              yY = YY.barSize,
              ZY = YY.layout,
              fY = YY.barGap,
              CY = YY.barCategoryGap,
              oY = YY.maxBarSize,
              FY = Wb(ZY),
              xY = FY.numericAxisName,
              eY = FY.cateAxisName,
              DY = function(YY) {
                return !(!YY || !YY.length) && YY.some((function(YY) {
                  var QY = (0, PY.m)(YY && YY.type);
                  return QY && QY.indexOf("Bar") >= 0
                }))
              }(bY),
              GY = [];
            return bY.forEach((function(bY, FY) {
              var AY = wb(YY.data, {
                  graphicalItems: [bY],
                  dataStartIndex: BY,
                  dataEndIndex: VY
                }),
                LY = void 0 !== bY.type.defaultProps ? Lb(Lb({}, bY.type.defaultProps), bY.props) : bY.props,
                mY = LY.dataKey,
                rY = LY.maxBarSize,
                jY = LY["".concat(xY, "Id")],
                hY = LY["".concat(eY, "Id")],
                wY = pY.reduce((function(YY, bY) {
                  var lY = QY["".concat(bY.axisType, "Map")],
                    HY = LY["".concat(bY.axisType, "Id")];
                  lY && lY[HY] || "zAxis" === bY.axisType || (0, KY.d)(!1);
                  var vY = lY[HY];
                  return Lb(Lb({}, YY), {}, mb(mb({}, bY.axisType, vY), "".concat(bY.axisType, "Ticks"), (0, cY.S)(vY)))
                }), {}),
                dY = wY[eY],
                gY = wY["".concat(eY, "Ticks")],
                zY = lY && lY[jY] && lY[jY].hasStack && (0, cY.R)(bY, lY[jY].stackGroups),
                iY = (0, PY.m)(bY.type).indexOf("Bar") >= 0,
                uY = (0, cY.m)(dY, gY),
                OY = [],
                WY = DY && (0, cY.u)({
                  barSize: yY,
                  stackGroups: lY,
                  totalSize: tb(wY, eY)
                });
              if (iY) {
                var tY, EY, UY = vY()(rY) ? oY : rY,
                  NY = null !== (tY = null !== (EY = (0, cY.m)(dY, gY, !0)) && void 0 !== EY ? EY : UY) && void 0 !== tY ? tY : 0;
                OY = (0, cY.q)({
                  barGap: fY,
                  barCategoryGap: CY,
                  bandSize: NY !== uY ? NY : uY,
                  sizeList: WY[hY],
                  maxBarSize: UY
                }), NY !== uY && (OY = OY.map((function(YY) {
                  return Lb(Lb({}, YY), {}, {
                    position: Lb(Lb({}, YY.position), {}, {
                      offset: YY.position.offset - NY / 2
                    })
                  })
                })))
              }
              var IY = bY && bY.type && bY.type.getComposedData;
              IY && GY.push({
                props: Lb(Lb({}, IY(Lb(Lb({}, wY), {}, {
                  displayedData: AY,
                  props: YY,
                  dataKey: mY,
                  item: bY,
                  bandSize: uY,
                  barPosition: OY,
                  offset: HY,
                  stackedData: zY,
                  layout: ZY,
                  dataStartIndex: BY,
                  dataEndIndex: VY
                }))), {}, mb(mb(mb({
                  key: bY.key || "item-".concat(FY)
                }, xY, wY[xY]), eY, wY[eY]), "animationId", qY)),
                childIndex: (0, PY.w)(bY, YY.children),
                item: bY
              })
            })), GY
          },
          wY = function(YY, lY) {
            var HY = YY.props,
              vY = YY.dataStartIndex,
              qY = YY.dataEndIndex,
              BY = YY.updateId;
            if (!(0, PY.B)({
                props: HY
              })) return null;
            var VY = HY.children,
              yY = HY.layout,
              fY = HY.stackOffset,
              FY = HY.data,
              xY = HY.reverseStackOrder,
              KY = Wb(yY),
              eY = KY.numericAxisName,
              DY = KY.cateAxisName,
              GY = (0, PY.f)(VY, bY),
              LY = (0, cY.O)(FY, GY, "".concat(eY, "Id"), "".concat(DY, "Id"), fY, xY),
              mY = pY.reduce((function(YY, QY) {
                var bY = "".concat(QY.axisType, "Map");
                return Lb(Lb({}, YY), {}, mb({}, bY, ub(HY, Lb(Lb({}, QY), {}, {
                  graphicalItems: GY,
                  stackGroups: QY.axisType === eY && LY,
                  dataStartIndex: vY,
                  dataEndIndex: qY
                }))))
              }), {}),
              rY = function(YY, QY) {
                var bY = YY.props,
                  lY = YY.graphicalItems,
                  HY = YY.xAxisMap,
                  vY = void 0 === HY ? {} : HY,
                  qY = YY.yAxisMap,
                  BY = void 0 === qY ? {} : qY,
                  VY = bY.width,
                  yY = bY.height,
                  pY = bY.children,
                  fY = bY.margin || {},
                  CY = (0, PY.i)(pY, XY),
                  oY = (0, PY.i)(pY, AY.e),
                  FY = Object.keys(BY).reduce((function(YY, QY) {
                    var bY = BY[QY],
                      lY = bY.orientation;
                    return bY.mirror || bY.hide ? YY : Lb(Lb({}, YY), {}, mb({}, lY, YY[lY] + bY.width))
                  }), {
                    left: fY.left || 0,
                    right: fY.right || 0
                  }),
                  xY = Object.keys(vY).reduce((function(YY, QY) {
                    var bY = vY[QY],
                      lY = bY.orientation;
                    return bY.mirror || bY.hide ? YY : Lb(Lb({}, YY), {}, mb({}, lY, ZY()(YY, "".concat(lY)) + bY.height))
                  }), {
                    top: fY.top || 0,
                    bottom: fY.bottom || 0
                  }),
                  KY = Lb(Lb({}, xY), FY),
                  eY = KY.bottom;
                CY && (KY.bottom += CY.props.height || XY.defaultProps.height), oY && QY && (KY = (0, cY.c)(KY, lY, bY, QY));
                var DY = VY - KY.left - KY.right,
                  GY = yY - KY.top - KY.bottom;
                return Lb(Lb({
                  brushBottom: eY
                }, KY), {}, {
                  width: Math.max(DY, 0),
                  height: Math.max(GY, 0)
                })
              }(Lb(Lb({}, mY), {}, {
                props: HY,
                graphicalItems: GY
              }), null === lY || void 0 === lY ? void 0 : lY.legendBBox);
            Object.keys(mY).forEach((function(YY) {
              mY[YY] = oY(HY, mY[YY], rY, YY.replace("Map", ""), QY)
            }));
            var wY = function(YY) {
                var QY = (0, hY.j)(YY),
                  bY = (0, cY.S)(QY, !1, !0);
                return {
                  tooltipTicks: bY,
                  orderedTooltipTicks: CY()(bY, (function(YY) {
                    return YY.coordinate
                  })),
                  tooltipAxis: QY,
                  tooltipAxisBandSize: (0, cY.m)(QY, bY)
                }
              }(mY["".concat(DY, "Map")]),
              dY = jY(HY, Lb(Lb({}, mY), {}, {
                dataStartIndex: vY,
                dataEndIndex: qY,
                updateId: BY,
                graphicalItems: GY,
                stackGroups: LY,
                offset: rY
              }));
            return Lb(Lb({
              formattedGraphicalItems: dY,
              graphicalItems: GY,
              offset: rY,
              stackGroups: LY
            }, wY), mY)
          },
          dY = function(YY) {
            function bY(YY) {
              var HY, qY, VY;
              return function(YY, QY) {
                if (!(YY instanceof QY)) throw new TypeError("Cannot call a class as a function")
              }(this, bY), mb(VY = ob(this, bY, [YY]), "eventEmitterSymbol", Symbol("rechartsEventEmitter")), mb(VY, "accessibilityManager", new UQ), mb(VY, "handleLegendBBoxUpdate", (function(YY) {
                if (YY) {
                  var QY = VY.state,
                    bY = QY.dataStartIndex,
                    lY = QY.dataEndIndex,
                    HY = QY.updateId;
                  VY.setState(Lb({
                    legendBBox: YY
                  }, wY({
                    props: VY.props,
                    dataStartIndex: bY,
                    dataEndIndex: lY,
                    updateId: HY
                  }, Lb(Lb({}, VY.state), {}, {
                    legendBBox: YY
                  }))))
                }
              })), mb(VY, "handleReceiveSyncEvent", (function(YY, QY, bY) {
                if (VY.props.syncId === YY) {
                  if (bY === VY.eventEmitterSymbol && "function" !== typeof VY.props.syncMethod) return;
                  VY.applySyncEvent(QY)
                }
              })), mb(VY, "handleBrushChange", (function(YY) {
                var QY = YY.startIndex,
                  bY = YY.endIndex;
                if (QY !== VY.state.dataStartIndex || bY !== VY.state.dataEndIndex) {
                  var lY = VY.state.updateId;
                  VY.setState((function() {
                    return Lb({
                      dataStartIndex: QY,
                      dataEndIndex: bY
                    }, wY({
                      props: VY.props,
                      dataStartIndex: QY,
                      dataEndIndex: bY,
                      updateId: lY
                    }, VY.state))
                  })), VY.triggerSyncEvent({
                    dataStartIndex: QY,
                    dataEndIndex: bY
                  })
                }
              })), mb(VY, "handleMouseEnter", (function(YY) {
                var QY = VY.getMouseInfo(YY);
                if (QY) {
                  var bY = Lb(Lb({}, QY), {}, {
                    isTooltipActive: !0
                  });
                  VY.setState(bY), VY.triggerSyncEvent(bY);
                  var lY = VY.props.onMouseEnter;
                  BY()(lY) && lY(bY, YY)
                }
              })), mb(VY, "triggeredAfterMouseMove", (function(YY) {
                var QY = VY.getMouseInfo(YY),
                  bY = QY ? Lb(Lb({}, QY), {}, {
                    isTooltipActive: !0
                  }) : {
                    isTooltipActive: !1
                  };
                VY.setState(bY), VY.triggerSyncEvent(bY);
                var lY = VY.props.onMouseMove;
                BY()(lY) && lY(bY, YY)
              })), mb(VY, "handleItemMouseEnter", (function(YY) {
                VY.setState((function() {
                  return {
                    isTooltipActive: !0,
                    activeItem: YY,
                    activePayload: YY.tooltipPayload,
                    activeCoordinate: YY.tooltipPosition || {
                      x: YY.cx,
                      y: YY.cy
                    }
                  }
                }))
              })), mb(VY, "handleItemMouseLeave", (function() {
                VY.setState((function() {
                  return {
                    isTooltipActive: !1
                  }
                }))
              })), mb(VY, "handleMouseMove", (function(YY) {
                YY.persist(), VY.throttleTriggeredAfterMouseMove(YY)
              })), mb(VY, "handleMouseLeave", (function(YY) {
                VY.throttleTriggeredAfterMouseMove.cancel();
                var QY = {
                  isTooltipActive: !1
                };
                VY.setState(QY), VY.triggerSyncEvent(QY);
                var bY = VY.props.onMouseLeave;
                BY()(bY) && bY(QY, YY)
              })), mb(VY, "handleOuterEvent", (function(YY) {
                var QY, bY = (0, PY.p)(YY),
                  lY = ZY()(VY.props, "".concat(bY));
                bY && BY()(lY) && lY(null !== (QY = /.*touch.*/i.test(bY) ? VY.getMouseInfo(YY.changedTouches[0]) : VY.getMouseInfo(YY)) && void 0 !== QY ? QY : {}, YY)
              })), mb(VY, "handleClick", (function(YY) {
                var QY = VY.getMouseInfo(YY);
                if (QY) {
                  var bY = Lb(Lb({}, QY), {}, {
                    isTooltipActive: !0
                  });
                  VY.setState(bY), VY.triggerSyncEvent(bY);
                  var lY = VY.props.onClick;
                  BY()(lY) && lY(bY, YY)
                }
              })), mb(VY, "handleMouseDown", (function(YY) {
                var QY = VY.props.onMouseDown;
                BY()(QY) && QY(VY.getMouseInfo(YY), YY)
              })), mb(VY, "handleMouseUp", (function(YY) {
                var QY = VY.props.onMouseUp;
                BY()(QY) && QY(VY.getMouseInfo(YY), YY)
              })), mb(VY, "handleTouchMove", (function(YY) {
                null != YY.changedTouches && YY.changedTouches.length > 0 && VY.throttleTriggeredAfterMouseMove(YY.changedTouches[0])
              })), mb(VY, "handleTouchStart", (function(YY) {
                null != YY.changedTouches && YY.changedTouches.length > 0 && VY.handleMouseDown(YY.changedTouches[0])
              })), mb(VY, "handleTouchEnd", (function(YY) {
                null != YY.changedTouches && YY.changedTouches.length > 0 && VY.handleMouseUp(YY.changedTouches[0])
              })), mb(VY, "handleDoubleClick", (function(YY) {
                var QY = VY.props.onDoubleClick;
                BY()(QY) && QY(VY.getMouseInfo(YY), YY)
              })), mb(VY, "handleContextMenu", (function(YY) {
                var QY = VY.props.onContextMenu;
                BY()(QY) && QY(VY.getMouseInfo(YY), YY)
              })), mb(VY, "triggerSyncEvent", (function(YY) {
                void 0 !== VY.props.syncId && zQ.emit(iQ, VY.props.syncId, YY, VY.eventEmitterSymbol)
              })), mb(VY, "applySyncEvent", (function(YY) {
                var QY = VY.props,
                  bY = QY.layout,
                  lY = QY.syncMethod,
                  HY = VY.state.updateId,
                  vY = YY.dataStartIndex,
                  qY = YY.dataEndIndex;
                if (void 0 !== YY.dataStartIndex || void 0 !== YY.dataEndIndex) VY.setState(Lb({
                  dataStartIndex: vY,
                  dataEndIndex: qY
                }, wY({
                  props: VY.props,
                  dataStartIndex: vY,
                  dataEndIndex: qY,
                  updateId: HY
                }, VY.state)));
                else if (void 0 !== YY.activeTooltipIndex) {
                  var BY = YY.chartX,
                    yY = YY.chartY,
                    pY = YY.activeTooltipIndex,
                    ZY = VY.state,
                    fY = ZY.offset,
                    CY = ZY.tooltipTicks;
                  if (!fY) return;
                  if ("function" === typeof lY) pY = lY(CY, YY);
                  else if ("value" === lY) {
                    pY = -1;
                    for (var oY = 0; oY < CY.length; oY++)
                      if (CY[oY].value === YY.activeLabel) {
                        pY = oY;
                        break
                      }
                  }
                  var FY = Lb(Lb({}, fY), {}, {
                      x: fY.left,
                      y: fY.top
                    }),
                    xY = Math.min(BY, FY.x + FY.width),
                    KY = Math.min(yY, FY.y + FY.height),
                    eY = CY[pY] && CY[pY].value,
                    DY = gb(VY.state, VY.props.data, pY),
                    GY = CY[pY] ? {
                      x: "horizontal" === bY ? CY[pY].coordinate : xY,
                      y: "horizontal" === bY ? KY : CY[pY].coordinate
                    } : cb;
                  VY.setState(Lb(Lb({}, YY), {}, {
                    activeLabel: eY,
                    activeCoordinate: GY,
                    activePayload: DY,
                    activeTooltipIndex: pY
                  }))
                } else VY.setState(YY)
              })), mb(VY, "renderCursor", (function(YY) {
                var bY, HY = VY.state,
                  vY = HY.isTooltipActive,
                  qY = HY.activeCoordinate,
                  BY = HY.activePayload,
                  yY = HY.offset,
                  pY = HY.activeTooltipIndex,
                  ZY = HY.tooltipAxisBandSize,
                  fY = VY.getTooltipEventType(),
                  CY = null !== (bY = YY.props.active) && void 0 !== bY ? bY : vY,
                  oY = VY.props.layout,
                  FY = YY.key || "_recharts-cursor";
                return lY.createElement(vb, {
                  key: FY,
                  activeCoordinate: qY,
                  activePayload: BY,
                  activeTooltipIndex: pY,
                  chartName: QY,
                  element: YY,
                  isActive: CY,
                  layout: oY,
                  offset: yY,
                  tooltipAxisBandSize: ZY,
                  tooltipEventType: fY
                })
              })), mb(VY, "renderPolarAxis", (function(YY, QY, bY) {
                var HY = ZY()(YY, "type.axisType"),
                  vY = ZY()(VY.state, "".concat(HY, "Map")),
                  qY = YY.type.defaultProps,
                  BY = void 0 !== qY ? Lb(Lb({}, qY), YY.props) : YY.props,
                  yY = vY && vY[BY["".concat(HY, "Id")]];
                return (0, lY.cloneElement)(YY, Lb(Lb({}, yY), {}, {
                  className: (0, xY.d)(HY, yY.className),
                  key: YY.key || "".concat(QY, "-").concat(bY),
                  ticks: (0, cY.S)(yY, !0)
                }))
              })), mb(VY, "renderPolarGrid", (function(YY) {
                var QY = YY.props,
                  bY = QY.radialLines,
                  HY = QY.polarAngles,
                  vY = QY.polarRadius,
                  qY = VY.state,
                  BY = qY.radiusAxisMap,
                  yY = qY.angleAxisMap,
                  pY = (0, hY.j)(BY),
                  ZY = (0, hY.j)(yY),
                  fY = ZY.cx,
                  CY = ZY.cy,
                  oY = ZY.innerRadius,
                  FY = ZY.outerRadius;
                return (0, lY.cloneElement)(YY, {
                  polarAngles: Array.isArray(HY) ? HY : (0, cY.S)(ZY, !0).map((function(YY) {
                    return YY.coordinate
                  })),
                  polarRadius: Array.isArray(vY) ? vY : (0, cY.S)(pY, !0).map((function(YY) {
                    return YY.coordinate
                  })),
                  cx: fY,
                  cy: CY,
                  innerRadius: oY,
                  outerRadius: FY,
                  key: YY.key || "polar-grid",
                  radialLines: bY
                })
              })), mb(VY, "renderLegend", (function() {
                var YY = VY.state.formattedGraphicalItems,
                  QY = VY.props,
                  bY = QY.children,
                  HY = QY.width,
                  vY = QY.height,
                  qY = VY.props.margin || {},
                  BY = HY - (qY.left || 0) - (qY.right || 0),
                  yY = (0, RY.b)({
                    children: bY,
                    formattedGraphicalItems: YY,
                    legendWidth: BY,
                    legendContent: fY
                  });
                if (!yY) return null;
                var pY = yY.item,
                  ZY = fb(yY, Bb);
                return (0, lY.cloneElement)(pY, Lb(Lb({}, ZY), {}, {
                  chartWidth: HY,
                  chartHeight: vY,
                  margin: qY,
                  onBBoxUpdate: VY.handleLegendBBoxUpdate
                }))
              })), mb(VY, "renderTooltip", (function() {
                var YY, QY = VY.props,
                  bY = QY.children,
                  HY = QY.accessibilityLayer,
                  vY = (0, PY.i)(bY, GY.b);
                if (!vY) return null;
                var qY = VY.state,
                  BY = qY.isTooltipActive,
                  yY = qY.activeCoordinate,
                  pY = qY.activePayload,
                  ZY = qY.activeLabel,
                  fY = qY.offset,
                  CY = null !== (YY = vY.props.active) && void 0 !== YY ? YY : BY;
                return (0, lY.cloneElement)(vY, {
                  viewBox: Lb(Lb({}, fY), {}, {
                    x: fY.left,
                    y: fY.top
                  }),
                  active: CY,
                  label: ZY,
                  payload: CY ? pY : [],
                  coordinate: yY,
                  accessibilityLayer: HY
                })
              })), mb(VY, "renderBrush", (function(YY) {
                var QY = VY.props,
                  bY = QY.margin,
                  HY = QY.data,
                  vY = VY.state,
                  qY = vY.offset,
                  BY = vY.dataStartIndex,
                  yY = vY.dataEndIndex,
                  pY = vY.updateId;
                return (0, lY.cloneElement)(YY, {
                  key: YY.key || "_recharts-brush",
                  onChange: (0, cY.h)(VY.handleBrushChange, YY.props.onChange),
                  data: HY,
                  x: (0, hY.B)(YY.props.x) ? YY.props.x : qY.left,
                  y: (0, hY.B)(YY.props.y) ? YY.props.y : qY.top + qY.height + qY.brushBottom - (bY.bottom || 0),
                  width: (0, hY.B)(YY.props.width) ? YY.props.width : qY.width,
                  startIndex: BY,
                  endIndex: yY,
                  updateId: "brush-".concat(pY)
                })
              })), mb(VY, "renderReferenceElement", (function(YY, QY, bY) {
                if (!YY) return null;
                var HY = VY.clipPathId,
                  vY = VY.state,
                  qY = vY.xAxisMap,
                  BY = vY.yAxisMap,
                  yY = vY.offset,
                  pY = YY.type.defaultProps || {},
                  ZY = YY.props,
                  fY = ZY.xAxisId,
                  CY = void 0 === fY ? pY.xAxisId : fY,
                  oY = ZY.yAxisId,
                  FY = void 0 === oY ? pY.yAxisId : oY;
                return (0, lY.cloneElement)(YY, {
                  key: YY.key || "".concat(QY, "-").concat(bY),
                  xAxis: qY[CY],
                  yAxis: BY[FY],
                  viewBox: {
                    x: yY.left,
                    y: yY.top,
                    width: yY.width,
                    height: yY.height
                  },
                  clipPathId: HY
                })
              })), mb(VY, "renderActivePoints", (function(YY) {
                var QY = YY.item,
                  lY = YY.activePoint,
                  HY = YY.basePoint,
                  vY = YY.childIndex,
                  qY = YY.isRange,
                  BY = [],
                  VY = QY.props.key,
                  yY = void 0 !== QY.item.type.defaultProps ? Lb(Lb({}, QY.item.type.defaultProps), QY.item.props) : QY.item.props,
                  pY = yY.activeDot,
                  ZY = Lb(Lb({
                    index: vY,
                    dataKey: yY.dataKey,
                    cx: lY.x,
                    cy: lY.y,
                    r: 4,
                    fill: (0, cY.M)(QY.item),
                    strokeWidth: 2,
                    stroke: "#fff",
                    payload: lY.payload,
                    value: lY.value
                  }, (0, PY.e)(pY, !1)), (0, uQ.m)(pY));
                return BY.push(bY.renderActiveDot(pY, ZY, "".concat(VY, "-activePoint-").concat(vY))), HY ? BY.push(bY.renderActiveDot(pY, Lb(Lb({}, ZY), {}, {
                  cx: HY.x,
                  cy: HY.y
                }), "".concat(VY, "-basePoint-").concat(vY))) : qY && BY.push(null), BY
              })), mb(VY, "renderGraphicChild", (function(YY, QY, bY) {
                var HY = VY.filterFormatItem(YY, QY, bY);
                if (!HY) return null;
                var qY = VY.getTooltipEventType(),
                  BY = VY.state,
                  yY = BY.isTooltipActive,
                  pY = BY.tooltipAxis,
                  ZY = BY.activeTooltipIndex,
                  fY = BY.activeLabel,
                  CY = VY.props.children,
                  oY = (0, PY.i)(CY, GY.b),
                  FY = HY.props,
                  xY = FY.points,
                  KY = FY.isRange,
                  eY = FY.baseLine,
                  DY = void 0 !== HY.item.type.defaultProps ? Lb(Lb({}, HY.item.type.defaultProps), HY.item.props) : HY.item.props,
                  AY = DY.activeDot,
                  LY = DY.hide,
                  mY = DY.activeBar,
                  rY = DY.activeShape,
                  jY = Boolean(!LY && yY && oY && (AY || mY || rY)),
                  wY = {};
                "axis" !== qY && oY && "click" === oY.props.trigger ? wY = {
                  onClick: (0, cY.h)(VY.handleItemMouseEnter, YY.props.onClick)
                } : "axis" !== qY && (wY = {
                  onMouseLeave: (0, cY.h)(VY.handleItemMouseLeave, YY.props.onMouseLeave),
                  onMouseEnter: (0, cY.h)(VY.handleItemMouseEnter, YY.props.onMouseEnter)
                });
                var dY = (0, lY.cloneElement)(YY, Lb(Lb({}, HY.props), wY));
                if (jY) {
                  if (!(ZY >= 0)) {
                    var gY, zY = (null !== (gY = VY.getItemByXY(VY.state.activeCoordinate)) && void 0 !== gY ? gY : {
                        graphicalItem: dY
                      }).graphicalItem,
                      iY = zY.item,
                      uY = void 0 === iY ? YY : iY,
                      OY = zY.childIndex,
                      WY = Lb(Lb(Lb({}, HY.props), wY), {}, {
                        activeIndex: OY
                      });
                    return [(0, lY.cloneElement)(uY, WY), null, null]
                  }
                  var tY, EY;
                  if (pY.dataKey && !pY.allowDuplicatedCategory) {
                    var UY = "function" === typeof pY.dataKey ? function(YY) {
                      return "function" === typeof pY.dataKey ? pY.dataKey(YY.payload) : null
                    } : "payload.".concat(pY.dataKey.toString());
                    tY = (0, hY.f)(xY, UY, fY), EY = KY && eY && (0, hY.f)(eY, UY, fY)
                  } else tY = null === xY || void 0 === xY ? void 0 : xY[ZY], EY = KY && eY && eY[ZY];
                  if (rY || mY) {
                    var NY = void 0 !== YY.props.activeIndex ? YY.props.activeIndex : ZY;
                    return [(0, lY.cloneElement)(YY, Lb(Lb(Lb({}, HY.props), wY), {}, {
                      activeIndex: NY
                    })), null, null]
                  }
                  if (!vY()(tY)) return [dY].concat(eb(VY.renderActivePoints({
                    item: HY,
                    activePoint: tY,
                    basePoint: EY,
                    childIndex: ZY,
                    isRange: KY
                  })))
                }
                return KY ? [dY, null, null] : [dY, null]
              })), mb(VY, "renderCustomized", (function(YY, QY, bY) {
                return (0, lY.cloneElement)(YY, Lb(Lb({
                  key: "recharts-customized-".concat(bY)
                }, VY.props), VY.state))
              })), mb(VY, "renderMap", {
                CartesianGrid: {
                  handler: hb,
                  once: !0
                },
                ReferenceArea: {
                  handler: VY.renderReferenceElement
                },
                ReferenceLine: {
                  handler: hb
                },
                ReferenceDot: {
                  handler: VY.renderReferenceElement
                },
                XAxis: {
                  handler: hb
                },
                YAxis: {
                  handler: hb
                },
                Brush: {
                  handler: VY.renderBrush,
                  once: !0
                },
                Bar: {
                  handler: VY.renderGraphicChild
                },
                Line: {
                  handler: VY.renderGraphicChild
                },
                Area: {
                  handler: VY.renderGraphicChild
                },
                Radar: {
                  handler: VY.renderGraphicChild
                },
                RadialBar: {
                  handler: VY.renderGraphicChild
                },
                Scatter: {
                  handler: VY.renderGraphicChild
                },
                Pie: {
                  handler: VY.renderGraphicChild
                },
                Funnel: {
                  handler: VY.renderGraphicChild
                },
                Tooltip: {
                  handler: VY.renderCursor,
                  once: !0
                },
                PolarGrid: {
                  handler: VY.renderPolarGrid,
                  once: !0
                },
                PolarAngleAxis: {
                  handler: VY.renderPolarAxis
                },
                PolarRadiusAxis: {
                  handler: VY.renderPolarAxis
                },
                Customized: {
                  handler: VY.renderCustomized
                }
              }), VY.clipPathId = "".concat(null !== (HY = YY.id) && void 0 !== HY ? HY : (0, hY.G)("recharts"), "-clip"), VY.throttleTriggeredAfterMouseMove = FY()(VY.triggeredAfterMouseMove, null !== (qY = YY.throttleDelay) && void 0 !== qY ? qY : 1e3 / 60), VY.state = {}, VY
            }
            return function(YY, QY) {
              if ("function" !== typeof QY && null !== QY) throw new TypeError("Super expression must either be null or a function");
              YY.prototype = Object.create(QY && QY.prototype, {
                constructor: {
                  value: YY,
                  writable: !0,
                  configurable: !0
                }
              }), Object.defineProperty(YY, "prototype", {
                writable: !1
              }), QY && Kb(YY, QY)
            }(bY, YY), HY = bY, VY = [{
              key: "componentDidMount",
              value: function() {
                var YY, QY;
                this.addListener(), this.accessibilityManager.setDetails({
                  container: this.container,
                  offset: {
                    left: null !== (YY = this.props.margin.left) && void 0 !== YY ? YY : 0,
                    top: null !== (QY = this.props.margin.top) && void 0 !== QY ? QY : 0
                  },
                  coordinateList: this.state.tooltipTicks,
                  mouseHandlerCallback: this.triggeredAfterMouseMove,
                  layout: this.props.layout
                }), this.displayDefaultTooltip()
              }
            }, {
              key: "displayDefaultTooltip",
              value: function() {
                var YY = this.props,
                  QY = YY.children,
                  bY = YY.data,
                  lY = YY.height,
                  HY = YY.layout,
                  vY = (0, PY.i)(QY, GY.b);
                if (vY) {
                  var qY = vY.props.defaultIndex;
                  if (!("number" !== typeof qY || qY < 0 || qY > this.state.tooltipTicks.length - 1)) {
                    var BY = this.state.tooltipTicks[qY] && this.state.tooltipTicks[qY].value,
                      VY = gb(this.state, bY, qY, BY),
                      yY = this.state.tooltipTicks[qY].coordinate,
                      pY = (this.state.offset.top + lY) / 2,
                      ZY = "horizontal" === HY ? {
                        x: yY,
                        y: pY
                      } : {
                        y: yY,
                        x: pY
                      },
                      fY = this.state.formattedGraphicalItems.find((function(YY) {
                        return "Scatter" === YY.item.type.name
                      }));
                    fY && (ZY = Lb(Lb({}, ZY), fY.props.points[qY].tooltipPosition), VY = fY.props.points[qY].tooltipPayload);
                    var CY = {
                      activeTooltipIndex: qY,
                      isTooltipActive: !0,
                      activeLabel: BY,
                      activePayload: VY,
                      activeCoordinate: ZY
                    };
                    this.setState(CY), this.renderCursor(vY), this.accessibilityManager.setIndex(qY)
                  }
                }
              }
            }, {
              key: "getSnapshotBeforeUpdate",
              value: function(YY, QY) {
                return this.props.accessibilityLayer ? (this.state.tooltipTicks !== QY.tooltipTicks && this.accessibilityManager.setDetails({
                  coordinateList: this.state.tooltipTicks
                }), this.props.layout !== YY.layout && this.accessibilityManager.setDetails({
                  layout: this.props.layout
                }), this.props.margin !== YY.margin && this.accessibilityManager.setDetails({
                  offset: {
                    left: null !== (bY = this.props.margin.left) && void 0 !== bY ? bY : 0,
                    top: null !== (lY = this.props.margin.top) && void 0 !== lY ? lY : 0
                  }
                }), null) : null;
                var bY, lY
              }
            }, {
              key: "componentDidUpdate",
              value: function(YY) {
                (0, PY.u)([(0, PY.i)(YY.children, GY.b)], [(0, PY.i)(this.props.children, GY.b)]) || this.displayDefaultTooltip()
              }
            }, {
              key: "componentWillUnmount",
              value: function() {
                this.removeListener(), this.throttleTriggeredAfterMouseMove.cancel()
              }
            }, {
              key: "getTooltipEventType",
              value: function() {
                var YY = (0, PY.i)(this.props.children, GY.b);
                if (YY && "boolean" === typeof YY.props.shared) {
                  var QY = YY.props.shared ? "axis" : "item";
                  return yY.indexOf(QY) >= 0 ? QY : qY
                }
                return qY
              }
            }, {
              key: "getMouseInfo",
              value: function(YY) {
                if (!this.container) return null;
                var QY = this.container,
                  bY = QY.getBoundingClientRect(),
                  lY = (0, TY.d)(bY),
                  HY = {
                    chartX: Math.round(YY.pageX - lY.left),
                    chartY: Math.round(YY.pageY - lY.top)
                  },
                  vY = bY.width / QY.offsetWidth || 1,
                  qY = this.inRange(HY.chartX, HY.chartY, vY);
                if (!qY) return null;
                var BY = this.state,
                  VY = BY.xAxisMap,
                  yY = BY.yAxisMap,
                  pY = this.getTooltipEventType(),
                  ZY = zb(this.state, this.props.data, this.props.layout, qY);
                if ("axis" !== pY && VY && yY) {
                  var fY = (0, hY.j)(VY).scale,
                    CY = (0, hY.j)(yY).scale,
                    oY = fY && fY.invert ? fY.invert(HY.chartX) : null,
                    FY = CY && CY.invert ? CY.invert(HY.chartY) : null;
                  return Lb(Lb({}, HY), {}, {
                    xValue: oY,
                    yValue: FY
                  }, ZY)
                }
                return ZY ? Lb(Lb({}, HY), ZY) : null
              }
            }, {
              key: "inRange",
              value: function(YY, QY) {
                var bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
                  lY = this.props.layout,
                  HY = YY / bY,
                  vY = QY / bY;
                if ("horizontal" === lY || "vertical" === lY) {
                  var qY = this.state.offset;
                  return HY >= qY.left && HY <= qY.left + qY.width && vY >= qY.top && vY <= qY.top + qY.height ? {
                    x: HY,
                    y: vY
                  } : null
                }
                var BY = this.state,
                  VY = BY.angleAxisMap,
                  yY = BY.radiusAxisMap;
                if (VY && yY) {
                  var pY = (0, hY.j)(VY);
                  return (0, wQ.h)({
                    x: HY,
                    y: vY
                  }, pY)
                }
                return null
              }
            }, {
              key: "parseEventsOfWrapper",
              value: function() {
                var YY = this.props.children,
                  QY = this.getTooltipEventType(),
                  bY = (0, PY.i)(YY, GY.b),
                  lY = {};
                return bY && "axis" === QY && (lY = "click" === bY.props.trigger ? {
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
                }), Lb(Lb({}, (0, uQ.m)(this.props, this.handleOuterEvent)), lY)
              }
            }, {
              key: "addListener",
              value: function() {
                zQ.on(iQ, this.handleReceiveSyncEvent)
              }
            }, {
              key: "removeListener",
              value: function() {
                zQ.removeListener(iQ, this.handleReceiveSyncEvent)
              }
            }, {
              key: "filterFormatItem",
              value: function(YY, QY, bY) {
                for (var lY = this.state.formattedGraphicalItems, HY = 0, vY = lY.length; HY < vY; HY++) {
                  var qY = lY[HY];
                  if (qY.item === YY || qY.props.key === YY.key || QY === (0, PY.m)(qY.item.type) && bY === qY.childIndex) return qY
                }
                return null
              }
            }, {
              key: "renderClipPath",
              value: function() {
                var YY = this.clipPathId,
                  QY = this.state.offset,
                  bY = QY.left,
                  HY = QY.top,
                  vY = QY.height,
                  qY = QY.width;
                return lY.createElement("defs", null, lY.createElement("clipPath", {
                  id: YY
                }, lY.createElement("rect", {
                  x: bY,
                  y: HY,
                  height: vY,
                  width: qY
                })))
              }
            }, {
              key: "getXScales",
              value: function() {
                var YY = this.state.xAxisMap;
                return YY ? Object.entries(YY).reduce((function(YY, QY) {
                  var bY = Zb(QY, 2),
                    lY = bY[0],
                    HY = bY[1];
                  return Lb(Lb({}, YY), {}, mb({}, lY, HY.scale))
                }), {}) : null
              }
            }, {
              key: "getYScales",
              value: function() {
                var YY = this.state.yAxisMap;
                return YY ? Object.entries(YY).reduce((function(YY, QY) {
                  var bY = Zb(QY, 2),
                    lY = bY[0],
                    HY = bY[1];
                  return Lb(Lb({}, YY), {}, mb({}, lY, HY.scale))
                }), {}) : null
              }
            }, {
              key: "getXScaleByAxisId",
              value: function(YY) {
                var QY;
                return null === (QY = this.state.xAxisMap) || void 0 === QY || null === (QY = QY[YY]) || void 0 === QY ? void 0 : QY.scale
              }
            }, {
              key: "getYScaleByAxisId",
              value: function(YY) {
                var QY;
                return null === (QY = this.state.yAxisMap) || void 0 === QY || null === (QY = QY[YY]) || void 0 === QY ? void 0 : QY.scale
              }
            }, {
              key: "getItemByXY",
              value: function(YY) {
                var QY = this.state,
                  bY = QY.formattedGraphicalItems,
                  lY = QY.activeItem;
                if (bY && bY.length)
                  for (var HY = 0, vY = bY.length; HY < vY; HY++) {
                    var qY = bY[HY],
                      BY = qY.props,
                      VY = qY.item,
                      yY = void 0 !== VY.type.defaultProps ? Lb(Lb({}, VY.type.defaultProps), VY.props) : VY.props,
                      pY = (0, PY.m)(VY.type);
                    if ("Bar" === pY) {
                      var ZY = (BY.data || []).find((function(QY) {
                        return (0, mY.f)(YY, QY)
                      }));
                      if (ZY) return {
                        graphicalItem: qY,
                        payload: ZY
                      }
                    } else if ("RadialBar" === pY) {
                      var fY = (BY.data || []).find((function(QY) {
                        return (0, wQ.h)(YY, QY)
                      }));
                      if (fY) return {
                        graphicalItem: qY,
                        payload: fY
                      }
                    } else if ((0, NQ.i)(qY, lY) || (0, NQ.m)(qY, lY) || (0, NQ.q)(qY, lY)) {
                      var CY = (0, NQ.g)({
                          graphicalItem: qY,
                          activeTooltipItem: lY,
                          itemData: yY.data
                        }),
                        oY = void 0 === yY.activeIndex ? CY : yY.activeIndex;
                      return {
                        graphicalItem: Lb(Lb({}, qY), {}, {
                          childIndex: oY
                        }),
                        payload: (0, NQ.q)(qY, lY) ? yY.data[CY] : qY.props.data[CY]
                      }
                    }
                  }
                return null
              }
            }, {
              key: "render",
              value: function() {
                var YY = this;
                if (!(0, PY.B)(this)) return null;
                var QY, bY, HY = this.props,
                  vY = HY.children,
                  qY = HY.className,
                  BY = HY.width,
                  VY = HY.height,
                  yY = HY.style,
                  pY = HY.compact,
                  ZY = HY.title,
                  fY = HY.desc,
                  CY = fb(HY, Vb),
                  oY = (0, PY.e)(CY, !1);
                if (pY) return lY.createElement(qb.c, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, lY.createElement(eY.b, pb({}, oY, {
                  width: BY,
                  height: VY,
                  title: ZY,
                  desc: fY
                }), this.renderClipPath(), (0, PY.z)(vY, this.renderMap)));
                this.props.accessibilityLayer && (oY.tabIndex = null !== (QY = this.props.tabIndex) && void 0 !== QY ? QY : 0, oY.role = null !== (bY = this.props.role) && void 0 !== bY ? bY : "application", oY.onKeyDown = function(QY) {
                  YY.accessibilityManager.keyboardEvent(QY)
                }, oY.onFocus = function() {
                  YY.accessibilityManager.focus()
                });
                var FY = this.parseEventsOfWrapper();
                return lY.createElement(qb.c, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, lY.createElement("div", pb({
                  className: (0, xY.d)("recharts-wrapper", qY),
                  style: Lb({
                    position: "relative",
                    cursor: "default",
                    width: BY,
                    height: VY
                  }, yY)
                }, FY, {
                  ref: function(QY) {
                    YY.container = QY
                  }
                }), lY.createElement(eY.b, pb({}, oY, {
                  width: BY,
                  height: VY,
                  title: ZY,
                  desc: fY,
                  style: jb
                }), this.renderClipPath(), (0, PY.z)(vY, this.renderMap)), this.renderLegend(), this.renderTooltip()))
              }
            }], VY && Cb(HY.prototype, VY), pY && Cb(HY, pY), Object.defineProperty(HY, "prototype", {
              writable: !1
            }), HY;
            var HY, VY, pY
          }(lY.Component);
        mb(dY, "displayName", QY), mb(dY, "defaultProps", Lb({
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
        }, rY)), mb(dY, "getDerivedStateFromProps", (function(YY, QY) {
          var bY = YY.dataKey,
            lY = YY.data,
            HY = YY.children,
            qY = YY.width,
            BY = YY.height,
            VY = YY.layout,
            yY = YY.stackOffset,
            pY = YY.margin,
            ZY = QY.dataStartIndex,
            fY = QY.dataEndIndex;
          if (void 0 === QY.updateId) {
            var CY = Ob(YY);
            return Lb(Lb(Lb({}, CY), {}, {
              updateId: 0
            }, wY(Lb(Lb({
              props: YY
            }, CY), {}, {
              updateId: 0
            }), QY)), {}, {
              prevDataKey: bY,
              prevData: lY,
              prevWidth: qY,
              prevHeight: BY,
              prevLayout: VY,
              prevStackOffset: yY,
              prevMargin: pY,
              prevChildren: HY
            })
          }
          if (bY !== QY.prevDataKey || lY !== QY.prevData || qY !== QY.prevWidth || BY !== QY.prevHeight || VY !== QY.prevLayout || yY !== QY.prevStackOffset || !(0, dQ.e)(pY, QY.prevMargin)) {
            var oY = Ob(YY),
              FY = {
                chartX: QY.chartX,
                chartY: QY.chartY,
                isTooltipActive: QY.isTooltipActive
              },
              xY = Lb(Lb({}, zb(QY, lY, VY)), {}, {
                updateId: QY.updateId + 1
              }),
              KY = Lb(Lb(Lb({}, oY), FY), xY);
            return Lb(Lb(Lb({}, KY), wY(Lb({
              props: YY
            }, KY), QY)), {}, {
              prevDataKey: bY,
              prevData: lY,
              prevWidth: qY,
              prevHeight: BY,
              prevLayout: VY,
              prevStackOffset: yY,
              prevMargin: pY,
              prevChildren: HY
            })
          }
          if (!(0, PY.u)(HY, QY.prevChildren)) {
            var eY, DY, GY, AY, LY = (0, PY.i)(HY, XY),
              mY = LY && null !== (eY = null === (DY = LY.props) || void 0 === DY ? void 0 : DY.startIndex) && void 0 !== eY ? eY : ZY,
              rY = LY && null !== (GY = null === (AY = LY.props) || void 0 === AY ? void 0 : AY.endIndex) && void 0 !== GY ? GY : fY,
              jY = mY !== ZY || rY !== fY,
              cY = !vY()(lY) && !jY ? QY.updateId : QY.updateId + 1;
            return Lb(Lb({
              updateId: cY
            }, wY(Lb(Lb({
              props: YY
            }, QY), {}, {
              updateId: cY,
              dataStartIndex: mY,
              dataEndIndex: rY
            }), QY)), {}, {
              prevChildren: HY,
              dataStartIndex: mY,
              dataEndIndex: rY
            })
          }
          return null
        })), mb(dY, "renderActiveDot", (function(YY, QY, bY) {
          var HY;
          return HY = (0, lY.isValidElement)(YY) ? (0, lY.cloneElement)(YY, QY) : BY()(YY) ? YY(QY) : lY.createElement(LY.c, QY), lY.createElement(DY.c, {
            className: "recharts-active-dot",
            key: bY
          }, HY)
        }));
        var gY = (0, lY.forwardRef)((function(YY, QY) {
          return lY.createElement(dY, pb({}, YY, {
            ref: QY
          }))
        }));
        return gY.displayName = dY.displayName, gY
      }
  },
  9016: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => lY
    });
    var lY = function(YY) {
      return null
    };
    lY.displayName = "Cell"
  },
  8943: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => wY
    });
    var lY = bY(64),
      HY = bY(8065),
      vY = bY.n(HY),
      qY = bY(7912),
      BY = bY.n(qY),
      VY = bY(7726),
      yY = bY.n(VY),
      pY = bY(7714),
      ZY = bY(8834),
      fY = bY(8076),
      CY = bY(7801),
      oY = bY(8948);

    function FY(YY) {
      return FY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, FY(YY)
    }
    var xY = ["offset"];

    function KY(YY) {
      return function(YY) {
        if (Array.isArray(YY)) return eY(YY)
      }(YY) || function(YY) {
        if ("undefined" !== typeof Symbol && null != YY[Symbol.iterator] || null != YY["@@iterator"]) return Array.from(YY)
      }(YY) || function(YY, QY) {
        if (!YY) return;
        if ("string" === typeof YY) return eY(YY, QY);
        var bY = Object.prototype.toString.call(YY).slice(8, -1);
        "Object" === bY && YY.constructor && (bY = YY.constructor.name);
        if ("Map" === bY || "Set" === bY) return Array.from(YY);
        if ("Arguments" === bY || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(bY)) return eY(YY, QY)
      }(YY) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function eY(YY, QY) {
      (null == QY || QY > YY.length) && (QY = YY.length);
      for (var bY = 0, lY = new Array(QY); bY < QY; bY++) lY[bY] = YY[bY];
      return lY
    }

    function DY(YY, QY) {
      if (null == YY) return {};
      var bY, lY, HY = function(YY, QY) {
        if (null == YY) return {};
        var bY = {};
        for (var lY in YY)
          if (Object.prototype.hasOwnProperty.call(YY, lY)) {
            if (QY.indexOf(lY) >= 0) continue;
            bY[lY] = YY[lY]
          } return bY
      }(YY, QY);
      if (Object.getOwnPropertySymbols) {
        var vY = Object.getOwnPropertySymbols(YY);
        for (lY = 0; lY < vY.length; lY++) bY = vY[lY], QY.indexOf(bY) >= 0 || Object.prototype.propertyIsEnumerable.call(YY, bY) && (HY[bY] = YY[bY])
      }
      return HY
    }

    function GY(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function AY(YY) {
      for (var QY = 1; QY < arguments.length; QY++) {
        var bY = null != arguments[QY] ? arguments[QY] : {};
        QY % 2 ? GY(Object(bY), !0).forEach((function(QY) {
          LY(YY, QY, bY[QY])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : GY(Object(bY)).forEach((function(QY) {
          Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
        }))
      }
      return YY
    }

    function LY(YY, QY, bY) {
      return (QY = function(YY) {
        var QY = function(YY, QY) {
          if ("object" != FY(YY) || !YY) return YY;
          var bY = YY[Symbol.toPrimitive];
          if (void 0 !== bY) {
            var lY = bY.call(YY, QY || "default");
            if ("object" != FY(lY)) return lY;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === QY ? String : Number)(YY)
        }(YY, "string");
        return "symbol" == FY(QY) ? QY : QY + ""
      }(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }

    function mY() {
      return mY = Object.assign ? Object.assign.bind() : function(YY) {
        for (var QY = 1; QY < arguments.length; QY++) {
          var bY = arguments[QY];
          for (var lY in bY) Object.prototype.hasOwnProperty.call(bY, lY) && (YY[lY] = bY[lY])
        }
        return YY
      }, mY.apply(this, arguments)
    }
    var PY = function(YY) {
        var QY = YY.value,
          bY = YY.formatter,
          lY = vY()(YY.children) ? QY : YY.children;
        return BY()(bY) ? bY(lY) : lY
      },
      rY = function(YY, QY, bY) {
        var HY, qY, BY = YY.position,
          VY = YY.viewBox,
          yY = YY.offset,
          ZY = YY.className,
          fY = VY,
          FY = fY.cx,
          xY = fY.cy,
          KY = fY.innerRadius,
          eY = fY.outerRadius,
          DY = fY.startAngle,
          GY = fY.endAngle,
          AY = fY.clockWise,
          LY = (KY + eY) / 2,
          PY = function(YY, QY) {
            return (0, CY.F)(QY - YY) * Math.min(Math.abs(QY - YY), 360)
          }(DY, GY),
          rY = PY >= 0 ? 1 : -1;
        "insideStart" === BY ? (HY = DY + rY * yY, qY = AY) : "insideEnd" === BY ? (HY = GY - rY * yY, qY = !AY) : "end" === BY && (HY = GY + rY * yY, qY = AY), qY = PY <= 0 ? qY : !qY;
        var jY = (0, oY.k)(FY, xY, LY, HY),
          cY = (0, oY.k)(FY, xY, LY, HY + 359 * (qY ? 1 : -1)),
          hY = "M".concat(jY.x, ",").concat(jY.y, "\n    A").concat(LY, ",").concat(LY, ",0,1,").concat(qY ? 0 : 1, ",\n    ").concat(cY.x, ",").concat(cY.y),
          wY = vY()(YY.id) ? (0, CY.G)("recharts-radial-line-") : YY.id;
        return lY.createElement("text", mY({}, bY, {
          dominantBaseline: "central",
          className: (0, pY.d)("recharts-radial-bar-label", ZY)
        }), lY.createElement("defs", null, lY.createElement("path", {
          id: wY,
          d: hY
        })), lY.createElement("textPath", {
          xlinkHref: "#".concat(wY)
        }, QY))
      },
      jY = function(YY) {
        var QY = YY.viewBox,
          bY = YY.offset,
          lY = YY.position,
          HY = QY,
          vY = HY.cx,
          qY = HY.cy,
          BY = HY.innerRadius,
          VY = HY.outerRadius,
          yY = (HY.startAngle + HY.endAngle) / 2;
        if ("outside" === lY) {
          var pY = (0, oY.k)(vY, qY, VY + bY, yY),
            ZY = pY.x;
          return {
            x: ZY,
            y: pY.y,
            textAnchor: ZY >= vY ? "start" : "end",
            verticalAnchor: "middle"
          }
        }
        if ("center" === lY) return {
          x: vY,
          y: qY,
          textAnchor: "middle",
          verticalAnchor: "middle"
        };
        if ("centerTop" === lY) return {
          x: vY,
          y: qY,
          textAnchor: "middle",
          verticalAnchor: "start"
        };
        if ("centerBottom" === lY) return {
          x: vY,
          y: qY,
          textAnchor: "middle",
          verticalAnchor: "end"
        };
        var fY = (BY + VY) / 2,
          CY = (0, oY.k)(vY, qY, fY, yY);
        return {
          x: CY.x,
          y: CY.y,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }
      },
      cY = function(YY) {
        var QY = YY.viewBox,
          bY = YY.parentViewBox,
          lY = YY.offset,
          HY = YY.position,
          vY = QY,
          qY = vY.x,
          BY = vY.y,
          VY = vY.width,
          pY = vY.height,
          ZY = pY >= 0 ? 1 : -1,
          fY = ZY * lY,
          oY = ZY > 0 ? "end" : "start",
          FY = ZY > 0 ? "start" : "end",
          xY = VY >= 0 ? 1 : -1,
          KY = xY * lY,
          eY = xY > 0 ? "end" : "start",
          DY = xY > 0 ? "start" : "end";
        if ("top" === HY) return AY(AY({}, {
          x: qY + VY / 2,
          y: BY - ZY * lY,
          textAnchor: "middle",
          verticalAnchor: oY
        }), bY ? {
          height: Math.max(BY - bY.y, 0),
          width: VY
        } : {});
        if ("bottom" === HY) return AY(AY({}, {
          x: qY + VY / 2,
          y: BY + pY + fY,
          textAnchor: "middle",
          verticalAnchor: FY
        }), bY ? {
          height: Math.max(bY.y + bY.height - (BY + pY), 0),
          width: VY
        } : {});
        if ("left" === HY) {
          var GY = {
            x: qY - KY,
            y: BY + pY / 2,
            textAnchor: eY,
            verticalAnchor: "middle"
          };
          return AY(AY({}, GY), bY ? {
            width: Math.max(GY.x - bY.x, 0),
            height: pY
          } : {})
        }
        if ("right" === HY) {
          var LY = {
            x: qY + VY + KY,
            y: BY + pY / 2,
            textAnchor: DY,
            verticalAnchor: "middle"
          };
          return AY(AY({}, LY), bY ? {
            width: Math.max(bY.x + bY.width - LY.x, 0),
            height: pY
          } : {})
        }
        var mY = bY ? {
          width: VY,
          height: pY
        } : {};
        return "insideLeft" === HY ? AY({
          x: qY + KY,
          y: BY + pY / 2,
          textAnchor: DY,
          verticalAnchor: "middle"
        }, mY) : "insideRight" === HY ? AY({
          x: qY + VY - KY,
          y: BY + pY / 2,
          textAnchor: eY,
          verticalAnchor: "middle"
        }, mY) : "insideTop" === HY ? AY({
          x: qY + VY / 2,
          y: BY + fY,
          textAnchor: "middle",
          verticalAnchor: FY
        }, mY) : "insideBottom" === HY ? AY({
          x: qY + VY / 2,
          y: BY + pY - fY,
          textAnchor: "middle",
          verticalAnchor: oY
        }, mY) : "insideTopLeft" === HY ? AY({
          x: qY + KY,
          y: BY + fY,
          textAnchor: DY,
          verticalAnchor: FY
        }, mY) : "insideTopRight" === HY ? AY({
          x: qY + VY - KY,
          y: BY + fY,
          textAnchor: eY,
          verticalAnchor: FY
        }, mY) : "insideBottomLeft" === HY ? AY({
          x: qY + KY,
          y: BY + pY - fY,
          textAnchor: DY,
          verticalAnchor: oY
        }, mY) : "insideBottomRight" === HY ? AY({
          x: qY + VY - KY,
          y: BY + pY - fY,
          textAnchor: eY,
          verticalAnchor: oY
        }, mY) : yY()(HY) && ((0, CY.B)(HY.x) || (0, CY.D)(HY.x)) && ((0, CY.B)(HY.y) || (0, CY.D)(HY.y)) ? AY({
          x: qY + (0, CY.q)(HY.x, VY),
          y: BY + (0, CY.q)(HY.y, pY),
          textAnchor: "end",
          verticalAnchor: "end"
        }, mY) : AY({
          x: qY + VY / 2,
          y: BY + pY / 2,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }, mY)
      },
      hY = function(YY) {
        return "cx" in YY && (0, CY.B)(YY.cx)
      };

    function wY(YY) {
      var QY, bY = YY.offset,
        HY = AY({
          offset: void 0 === bY ? 5 : bY
        }, DY(YY, xY)),
        qY = HY.viewBox,
        VY = HY.position,
        yY = HY.value,
        CY = HY.children,
        oY = HY.content,
        FY = HY.className,
        KY = void 0 === FY ? "" : FY,
        eY = HY.textBreakAll;
      if (!qY || vY()(yY) && vY()(CY) && !(0, lY.isValidElement)(oY) && !BY()(oY)) return null;
      if ((0, lY.isValidElement)(oY)) return (0, lY.cloneElement)(oY, HY);
      if (BY()(oY)) {
        if (QY = (0, lY.createElement)(oY, HY), (0, lY.isValidElement)(QY)) return QY
      } else QY = PY(HY);
      var GY = hY(qY),
        LY = (0, fY.e)(HY, !0);
      if (GY && ("insideStart" === VY || "insideEnd" === VY || "end" === VY)) return rY(HY, QY, LY);
      var wY = GY ? jY(HY) : cY(HY);
      return lY.createElement(ZY.d, mY({
        className: (0, pY.d)("recharts-label", KY)
      }, LY, wY, {
        breakAll: eY
      }), QY)
    }
    wY.displayName = "Label";
    var dY = function(YY) {
      var QY = YY.cx,
        bY = YY.cy,
        lY = YY.angle,
        HY = YY.startAngle,
        vY = YY.endAngle,
        qY = YY.r,
        BY = YY.radius,
        VY = YY.innerRadius,
        yY = YY.outerRadius,
        pY = YY.x,
        ZY = YY.y,
        fY = YY.top,
        oY = YY.left,
        FY = YY.width,
        xY = YY.height,
        KY = YY.clockWise,
        eY = YY.labelViewBox;
      if (eY) return eY;
      if ((0, CY.B)(FY) && (0, CY.B)(xY)) {
        if ((0, CY.B)(pY) && (0, CY.B)(ZY)) return {
          x: pY,
          y: ZY,
          width: FY,
          height: xY
        };
        if ((0, CY.B)(fY) && (0, CY.B)(oY)) return {
          x: fY,
          y: oY,
          width: FY,
          height: xY
        }
      }
      return (0, CY.B)(pY) && (0, CY.B)(ZY) ? {
        x: pY,
        y: ZY,
        width: 0,
        height: 0
      } : (0, CY.B)(QY) && (0, CY.B)(bY) ? {
        cx: QY,
        cy: bY,
        startAngle: HY || lY || 0,
        endAngle: vY || lY || 0,
        innerRadius: VY || 0,
        outerRadius: yY || BY || qY || 0,
        clockWise: KY
      } : YY.viewBox ? YY.viewBox : {}
    };
    wY.parseViewBox = dY, wY.renderCallByParent = function(YY, QY) {
      var bY = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!YY || !YY.children && bY && !YY.label) return null;
      var HY = YY.children,
        vY = dY(YY),
        qY = (0, fY.f)(HY, wY).map((function(YY, bY) {
          return (0, lY.cloneElement)(YY, {
            viewBox: QY || vY,
            key: "label-".concat(bY)
          })
        }));
      if (!bY) return qY;
      var VY = function(YY, QY) {
        return YY ? !0 === YY ? lY.createElement(wY, {
          key: "label-implicit",
          viewBox: QY
        }) : (0, CY.z)(YY) ? lY.createElement(wY, {
          key: "label-implicit",
          viewBox: QY,
          value: YY
        }) : (0, lY.isValidElement)(YY) ? YY.type === wY ? (0, lY.cloneElement)(YY, {
          key: "label-implicit",
          viewBox: QY
        }) : lY.createElement(wY, {
          key: "label-implicit",
          content: YY,
          viewBox: QY
        }) : BY()(YY) ? lY.createElement(wY, {
          key: "label-implicit",
          content: YY,
          viewBox: QY
        }) : yY()(YY) ? lY.createElement(wY, mY({
          viewBox: QY
        }, YY, {
          key: "label-implicit"
        })) : null : null
      }(YY.label, QY || vY);
      return [VY].concat(KY(qY))
    }
  },
  9022: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => cY
    });
    var lY = bY(64),
      HY = bY(8065),
      vY = bY.n(HY),
      qY = bY(7726),
      BY = bY.n(qY),
      VY = bY(7912),
      yY = bY.n(VY),
      pY = bY(9031),
      ZY = bY.n(pY),
      fY = bY(8943),
      CY = bY(8650),
      oY = bY(8076),
      FY = bY(8842);

    function xY(YY) {
      return xY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, xY(YY)
    }
    var KY = ["valueAccessor"],
      eY = ["data", "dataKey", "clockWise", "id", "textBreakAll"];

    function DY(YY) {
      return function(YY) {
        if (Array.isArray(YY)) return GY(YY)
      }(YY) || function(YY) {
        if ("undefined" !== typeof Symbol && null != YY[Symbol.iterator] || null != YY["@@iterator"]) return Array.from(YY)
      }(YY) || function(YY, QY) {
        if (!YY) return;
        if ("string" === typeof YY) return GY(YY, QY);
        var bY = Object.prototype.toString.call(YY).slice(8, -1);
        "Object" === bY && YY.constructor && (bY = YY.constructor.name);
        if ("Map" === bY || "Set" === bY) return Array.from(YY);
        if ("Arguments" === bY || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(bY)) return GY(YY, QY)
      }(YY) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function GY(YY, QY) {
      (null == QY || QY > YY.length) && (QY = YY.length);
      for (var bY = 0, lY = new Array(QY); bY < QY; bY++) lY[bY] = YY[bY];
      return lY
    }

    function AY() {
      return AY = Object.assign ? Object.assign.bind() : function(YY) {
        for (var QY = 1; QY < arguments.length; QY++) {
          var bY = arguments[QY];
          for (var lY in bY) Object.prototype.hasOwnProperty.call(bY, lY) && (YY[lY] = bY[lY])
        }
        return YY
      }, AY.apply(this, arguments)
    }

    function LY(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function mY(YY) {
      for (var QY = 1; QY < arguments.length; QY++) {
        var bY = null != arguments[QY] ? arguments[QY] : {};
        QY % 2 ? LY(Object(bY), !0).forEach((function(QY) {
          PY(YY, QY, bY[QY])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : LY(Object(bY)).forEach((function(QY) {
          Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
        }))
      }
      return YY
    }

    function PY(YY, QY, bY) {
      return (QY = function(YY) {
        var QY = function(YY, QY) {
          if ("object" != xY(YY) || !YY) return YY;
          var bY = YY[Symbol.toPrimitive];
          if (void 0 !== bY) {
            var lY = bY.call(YY, QY || "default");
            if ("object" != xY(lY)) return lY;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === QY ? String : Number)(YY)
        }(YY, "string");
        return "symbol" == xY(QY) ? QY : QY + ""
      }(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }

    function rY(YY, QY) {
      if (null == YY) return {};
      var bY, lY, HY = function(YY, QY) {
        if (null == YY) return {};
        var bY = {};
        for (var lY in YY)
          if (Object.prototype.hasOwnProperty.call(YY, lY)) {
            if (QY.indexOf(lY) >= 0) continue;
            bY[lY] = YY[lY]
          } return bY
      }(YY, QY);
      if (Object.getOwnPropertySymbols) {
        var vY = Object.getOwnPropertySymbols(YY);
        for (lY = 0; lY < vY.length; lY++) bY = vY[lY], QY.indexOf(bY) >= 0 || Object.prototype.propertyIsEnumerable.call(YY, bY) && (HY[bY] = YY[bY])
      }
      return HY
    }
    var jY = function(YY) {
      return Array.isArray(YY.value) ? ZY()(YY.value) : YY.value
    };

    function cY(YY) {
      var QY = YY.valueAccessor,
        bY = void 0 === QY ? jY : QY,
        HY = rY(YY, KY),
        qY = HY.data,
        BY = HY.dataKey,
        VY = HY.clockWise,
        yY = HY.id,
        pY = HY.textBreakAll,
        ZY = rY(HY, eY);
      return qY && qY.length ? lY.createElement(CY.c, {
        className: "recharts-label-list"
      }, qY.map((function(YY, QY) {
        var HY = vY()(BY) ? bY(YY, QY) : (0, FY._)(YY && YY.payload, BY),
          qY = vY()(yY) ? {} : {
            id: "".concat(yY, "-").concat(QY)
          };
        return lY.createElement(fY.c, AY({}, (0, oY.e)(YY, !0), ZY, qY, {
          parentViewBox: YY.parentViewBox,
          value: HY,
          textBreakAll: pY,
          viewBox: fY.c.parseViewBox(vY()(VY) ? YY : mY(mY({}, YY), {}, {
            clockWise: VY
          })),
          key: "label-".concat(QY),
          index: QY
        }))
      }))) : null
    }
    cY.displayName = "LabelList", cY.renderCallByParent = function(YY, QY) {
      var bY = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!YY || !YY.children && bY && !YY.label) return null;
      var HY = YY.children,
        vY = (0, oY.f)(HY, cY).map((function(YY, bY) {
          return (0, lY.cloneElement)(YY, {
            data: QY,
            key: "labelList-".concat(bY)
          })
        }));
      return bY ? [function(YY, QY) {
        return YY ? !0 === YY ? lY.createElement(cY, {
          key: "labelList-implicit",
          data: QY
        }) : lY.isValidElement(YY) || yY()(YY) ? lY.createElement(cY, {
          key: "labelList-implicit",
          data: QY,
          content: YY
        }) : BY()(YY) ? lY.createElement(cY, AY({
          data: QY
        }, YY, {
          key: "labelList-implicit"
        })) : null : null
      }(YY.label, QY)].concat(DY(vY)) : vY
    }
  },
  8742: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => EY
    });
    var lY = bY(64),
      HY = bY(7912),
      vY = bY.n(HY),
      qY = bY(7714),
      BY = bY(8073),
      VY = bY(8644),
      yY = bY(8750),
      pY = bY(8104);

    function ZY(YY) {
      return ZY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, ZY(YY)
    }

    function fY() {
      return fY = Object.assign ? Object.assign.bind() : function(YY) {
        for (var QY = 1; QY < arguments.length; QY++) {
          var bY = arguments[QY];
          for (var lY in bY) Object.prototype.hasOwnProperty.call(bY, lY) && (YY[lY] = bY[lY])
        }
        return YY
      }, fY.apply(this, arguments)
    }

    function CY(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function oY(YY, QY) {
      for (var bY = 0; bY < QY.length; bY++) {
        var lY = QY[bY];
        lY.enumerable = lY.enumerable || !1, lY.configurable = !0, "value" in lY && (lY.writable = !0), Object.defineProperty(YY, GY(lY.key), lY)
      }
    }

    function FY(YY, QY, bY) {
      return QY = KY(QY),
        function(YY, QY) {
          if (QY && ("object" === ZY(QY) || "function" === typeof QY)) return QY;
          if (void 0 !== QY) throw new TypeError("Derived constructors may only return object or undefined");
          return function(YY) {
            if (void 0 === YY) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return YY
          }(YY)
        }(YY, xY() ? Reflect.construct(QY, bY || [], KY(YY).constructor) : QY.apply(YY, bY))
    }

    function xY() {
      try {
        var YY = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (YY) {}
      return (xY = function() {
        return !!YY
      })()
    }

    function KY(YY) {
      return KY = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(YY) {
        return YY.__proto__ || Object.getPrototypeOf(YY)
      }, KY(YY)
    }

    function eY(YY, QY) {
      return eY = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(YY, QY) {
        return YY.__proto__ = QY, YY
      }, eY(YY, QY)
    }

    function DY(YY, QY, bY) {
      return (QY = GY(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }

    function GY(YY) {
      var QY = function(YY, QY) {
        if ("object" != ZY(YY) || !YY) return YY;
        var bY = YY[Symbol.toPrimitive];
        if (void 0 !== bY) {
          var lY = bY.call(YY, QY || "default");
          if ("object" != ZY(lY)) return lY;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === QY ? String : Number)(YY)
      }(YY, "string");
      return "symbol" == ZY(QY) ? QY : QY + ""
    }
    var AY = 32,
      LY = function(YY) {
        function QY() {
          return function(YY, QY) {
            if (!(YY instanceof QY)) throw new TypeError("Cannot call a class as a function")
          }(this, QY), FY(this, QY, arguments)
        }
        return function(YY, QY) {
          if ("function" !== typeof QY && null !== QY) throw new TypeError("Super expression must either be null or a function");
          YY.prototype = Object.create(QY && QY.prototype, {
            constructor: {
              value: YY,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(YY, "prototype", {
            writable: !1
          }), QY && eY(YY, QY)
        }(QY, YY), bY = QY, HY = [{
          key: "renderIcon",
          value: function(YY) {
            var QY = this.props.inactiveColor,
              bY = 16,
              HY = AY / 6,
              vY = AY / 3,
              qY = YY.inactive ? QY : YY.color;
            if ("plainline" === YY.type) return lY.createElement("line", {
              strokeWidth: 4,
              fill: "none",
              stroke: qY,
              strokeDasharray: YY.payload.strokeDasharray,
              x1: 0,
              y1: bY,
              x2: AY,
              y2: bY,
              className: "recharts-legend-icon"
            });
            if ("line" === YY.type) return lY.createElement("path", {
              strokeWidth: 4,
              fill: "none",
              stroke: qY,
              d: "M0,".concat(bY, "h").concat(vY, "\n            A").concat(HY, ",").concat(HY, ",0,1,1,").concat(2 * vY, ",").concat(bY, "\n            H").concat(AY, "M").concat(2 * vY, ",").concat(bY, "\n            A").concat(HY, ",").concat(HY, ",0,1,1,").concat(vY, ",").concat(bY),
              className: "recharts-legend-icon"
            });
            if ("rect" === YY.type) return lY.createElement("path", {
              stroke: "none",
              fill: qY,
              d: "M0,".concat(4, "h").concat(AY, "v").concat(24, "h").concat(-32, "z"),
              className: "recharts-legend-icon"
            });
            if (lY.isValidElement(YY.legendIcon)) {
              var BY = function(YY) {
                for (var QY = 1; QY < arguments.length; QY++) {
                  var bY = null != arguments[QY] ? arguments[QY] : {};
                  QY % 2 ? CY(Object(bY), !0).forEach((function(QY) {
                    DY(YY, QY, bY[QY])
                  })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : CY(Object(bY)).forEach((function(QY) {
                    Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
                  }))
                }
                return YY
              }({}, YY);
              return delete BY.legendIcon, lY.cloneElement(YY.legendIcon, BY)
            }
            return lY.createElement(yY.e, {
              fill: qY,
              cx: bY,
              cy: bY,
              size: AY,
              sizeType: "diameter",
              type: YY.type
            })
          }
        }, {
          key: "renderItems",
          value: function() {
            var YY = this,
              QY = this.props,
              bY = QY.payload,
              HY = QY.iconSize,
              yY = QY.layout,
              ZY = QY.formatter,
              CY = QY.inactiveColor,
              oY = {
                x: 0,
                y: 0,
                width: AY,
                height: AY
              },
              FY = {
                display: "horizontal" === yY ? "inline-block" : "block",
                marginRight: 10
              },
              xY = {
                display: "inline-block",
                verticalAlign: "middle",
                marginRight: 4
              };
            return bY.map((function(QY, bY) {
              var yY = QY.formatter || ZY,
                KY = (0, qY.d)(DY(DY({
                  "recharts-legend-item": !0
                }, "legend-item-".concat(bY), !0), "inactive", QY.inactive));
              if ("none" === QY.type) return null;
              var eY = vY()(QY.value) ? null : QY.value;
              (0, BY.b)(!vY()(QY.value), 'The name property is also required when using a function for the dataKey of a chart\'s cartesian components. Ex: <Bar name="Name of my Data"/>');
              var GY = QY.inactive ? CY : QY.color;
              return lY.createElement("li", fY({
                className: KY,
                style: FY,
                key: "legend-item-".concat(bY)
              }, (0, pY.o)(YY.props, QY, bY)), lY.createElement(VY.b, {
                width: HY,
                height: HY,
                viewBox: oY,
                style: xY
              }, YY.renderIcon(QY)), lY.createElement("span", {
                className: "recharts-legend-item-text",
                style: {
                  color: GY
                }
              }, yY ? yY(eY, QY, bY) : eY))
            }))
          }
        }, {
          key: "render",
          value: function() {
            var YY = this.props,
              QY = YY.payload,
              bY = YY.layout,
              HY = YY.align;
            if (!QY || !QY.length) return null;
            var vY = {
              padding: 0,
              margin: 0,
              textAlign: "horizontal" === bY ? HY : "left"
            };
            return lY.createElement("ul", {
              className: "recharts-default-legend",
              style: vY
            }, this.renderItems())
          }
        }], HY && oY(bY.prototype, HY), ZY && oY(bY, ZY), Object.defineProperty(bY, "prototype", {
          writable: !1
        }), bY;
        var bY, HY, ZY
      }(lY.PureComponent);
    DY(LY, "displayName", "Legend"), DY(LY, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "middle",
      inactiveColor: "#ccc"
    });
    var mY = bY(7801),
      PY = bY(8671);

    function rY(YY) {
      return rY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, rY(YY)
    }
    var jY = ["ref"];

    function cY(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function hY(YY) {
      for (var QY = 1; QY < arguments.length; QY++) {
        var bY = null != arguments[QY] ? arguments[QY] : {};
        QY % 2 ? cY(Object(bY), !0).forEach((function(QY) {
          uY(YY, QY, bY[QY])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : cY(Object(bY)).forEach((function(QY) {
          Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
        }))
      }
      return YY
    }

    function wY(YY, QY) {
      for (var bY = 0; bY < QY.length; bY++) {
        var lY = QY[bY];
        lY.enumerable = lY.enumerable || !1, lY.configurable = !0, "value" in lY && (lY.writable = !0), Object.defineProperty(YY, OY(lY.key), lY)
      }
    }

    function dY(YY, QY, bY) {
      return QY = zY(QY),
        function(YY, QY) {
          if (QY && ("object" === rY(QY) || "function" === typeof QY)) return QY;
          if (void 0 !== QY) throw new TypeError("Derived constructors may only return object or undefined");
          return function(YY) {
            if (void 0 === YY) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return YY
          }(YY)
        }(YY, gY() ? Reflect.construct(QY, bY || [], zY(YY).constructor) : QY.apply(YY, bY))
    }

    function gY() {
      try {
        var YY = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (YY) {}
      return (gY = function() {
        return !!YY
      })()
    }

    function zY(YY) {
      return zY = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(YY) {
        return YY.__proto__ || Object.getPrototypeOf(YY)
      }, zY(YY)
    }

    function iY(YY, QY) {
      return iY = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(YY, QY) {
        return YY.__proto__ = QY, YY
      }, iY(YY, QY)
    }

    function uY(YY, QY, bY) {
      return (QY = OY(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }

    function OY(YY) {
      var QY = function(YY, QY) {
        if ("object" != rY(YY) || !YY) return YY;
        var bY = YY[Symbol.toPrimitive];
        if (void 0 !== bY) {
          var lY = bY.call(YY, QY || "default");
          if ("object" != rY(lY)) return lY;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === QY ? String : Number)(YY)
      }(YY, "string");
      return "symbol" == rY(QY) ? QY : QY + ""
    }

    function WY(YY, QY) {
      if (null == YY) return {};
      var bY, lY, HY = function(YY, QY) {
        if (null == YY) return {};
        var bY = {};
        for (var lY in YY)
          if (Object.prototype.hasOwnProperty.call(YY, lY)) {
            if (QY.indexOf(lY) >= 0) continue;
            bY[lY] = YY[lY]
          } return bY
      }(YY, QY);
      if (Object.getOwnPropertySymbols) {
        var vY = Object.getOwnPropertySymbols(YY);
        for (lY = 0; lY < vY.length; lY++) bY = vY[lY], QY.indexOf(bY) >= 0 || Object.prototype.propertyIsEnumerable.call(YY, bY) && (HY[bY] = YY[bY])
      }
      return HY
    }

    function tY(YY) {
      return YY.value
    }
    var EY = function(YY) {
      function QY() {
        var YY;
        ! function(YY, QY) {
          if (!(YY instanceof QY)) throw new TypeError("Cannot call a class as a function")
        }(this, QY);
        for (var bY = arguments.length, lY = new Array(bY), HY = 0; HY < bY; HY++) lY[HY] = arguments[HY];
        return uY(YY = dY(this, QY, [].concat(lY)), "lastBoundingBox", {
          width: -1,
          height: -1
        }), YY
      }
      return function(YY, QY) {
        if ("function" !== typeof QY && null !== QY) throw new TypeError("Super expression must either be null or a function");
        YY.prototype = Object.create(QY && QY.prototype, {
          constructor: {
            value: YY,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(YY, "prototype", {
          writable: !1
        }), QY && iY(YY, QY)
      }(QY, YY), bY = QY, vY = [{
        key: "getWithHeight",
        value: function(YY, QY) {
          var bY = hY(hY({}, this.defaultProps), YY.props).layout;
          return "vertical" === bY && (0, mY.B)(YY.props.height) ? {
            height: YY.props.height
          } : "horizontal" === bY ? {
            width: YY.props.width || QY
          } : null
        }
      }], (HY = [{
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
            var YY = this.wrapperNode.getBoundingClientRect();
            return YY.height = this.wrapperNode.offsetHeight, YY.width = this.wrapperNode.offsetWidth, YY
          }
          return null
        }
      }, {
        key: "updateBBox",
        value: function() {
          var YY = this.props.onBBoxUpdate,
            QY = this.getBBox();
          QY ? (Math.abs(QY.width - this.lastBoundingBox.width) > 1 || Math.abs(QY.height - this.lastBoundingBox.height) > 1) && (this.lastBoundingBox.width = QY.width, this.lastBoundingBox.height = QY.height, YY && YY(QY)) : -1 === this.lastBoundingBox.width && -1 === this.lastBoundingBox.height || (this.lastBoundingBox.width = -1, this.lastBoundingBox.height = -1, YY && YY(null))
        }
      }, {
        key: "getBBoxSnapshot",
        value: function() {
          return this.lastBoundingBox.width >= 0 && this.lastBoundingBox.height >= 0 ? hY({}, this.lastBoundingBox) : {
            width: 0,
            height: 0
          }
        }
      }, {
        key: "getDefaultPosition",
        value: function(YY) {
          var QY, bY, lY = this.props,
            HY = lY.layout,
            vY = lY.align,
            qY = lY.verticalAlign,
            BY = lY.margin,
            VY = lY.chartWidth,
            yY = lY.chartHeight;
          return YY && (void 0 !== YY.left && null !== YY.left || void 0 !== YY.right && null !== YY.right) || (QY = "center" === vY && "vertical" === HY ? {
            left: ((VY || 0) - this.getBBoxSnapshot().width) / 2
          } : "right" === vY ? {
            right: BY && BY.right || 0
          } : {
            left: BY && BY.left || 0
          }), YY && (void 0 !== YY.top && null !== YY.top || void 0 !== YY.bottom && null !== YY.bottom) || (bY = "middle" === qY ? {
            top: ((yY || 0) - this.getBBoxSnapshot().height) / 2
          } : "bottom" === qY ? {
            bottom: BY && BY.bottom || 0
          } : {
            top: BY && BY.top || 0
          }), hY(hY({}, QY), bY)
        }
      }, {
        key: "render",
        value: function() {
          var YY = this,
            QY = this.props,
            bY = QY.content,
            HY = QY.width,
            vY = QY.height,
            qY = QY.wrapperStyle,
            BY = QY.payloadUniqBy,
            VY = QY.payload,
            yY = hY(hY({
              position: "absolute",
              width: HY || "auto",
              height: vY || "auto"
            }, this.getDefaultPosition(qY)), qY);
          return lY.createElement("div", {
            className: "recharts-legend-wrapper",
            style: yY,
            ref: function(QY) {
              YY.wrapperNode = QY
            }
          }, function(YY, QY) {
            if (lY.isValidElement(YY)) return lY.cloneElement(YY, QY);
            if ("function" === typeof YY) return lY.createElement(YY, QY);
            QY.ref;
            var bY = WY(QY, jY);
            return lY.createElement(LY, bY)
          }(bY, hY(hY({}, this.props), {}, {
            payload: (0, PY.d)(VY, BY, tY)
          })))
        }
      }]) && wY(bY.prototype, HY), vY && wY(bY, vY), Object.defineProperty(bY, "prototype", {
        writable: !1
      }), bY;
      var bY, HY, vY
    }(lY.PureComponent);
    uY(EY, "displayName", "Legend"), uY(EY, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "bottom"
    })
  },
  7710: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => xY
    });
    var lY = bY(7714),
      HY = bY(64),
      vY = bY(7716),
      qY = bY.n(vY),
      BY = bY(7801),
      VY = bY(8073),
      yY = bY(8076);

    function pY(YY) {
      return pY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, pY(YY)
    }

    function ZY(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function fY(YY) {
      for (var QY = 1; QY < arguments.length; QY++) {
        var bY = null != arguments[QY] ? arguments[QY] : {};
        QY % 2 ? ZY(Object(bY), !0).forEach((function(QY) {
          CY(YY, QY, bY[QY])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : ZY(Object(bY)).forEach((function(QY) {
          Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
        }))
      }
      return YY
    }

    function CY(YY, QY, bY) {
      return (QY = function(YY) {
        var QY = function(YY, QY) {
          if ("object" != pY(YY) || !YY) return YY;
          var bY = YY[Symbol.toPrimitive];
          if (void 0 !== bY) {
            var lY = bY.call(YY, QY || "default");
            if ("object" != pY(lY)) return lY;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === QY ? String : Number)(YY)
        }(YY, "string");
        return "symbol" == pY(QY) ? QY : QY + ""
      }(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }

    function oY(YY, QY) {
      return function(YY) {
        if (Array.isArray(YY)) return YY
      }(YY) || function(YY, QY) {
        var bY = null == YY ? null : "undefined" != typeof Symbol && YY[Symbol.iterator] || YY["@@iterator"];
        if (null != bY) {
          var lY, HY, vY, qY, BY = [],
            VY = !0,
            yY = !1;
          try {
            if (vY = (bY = bY.call(YY)).next, 0 === QY) {
              if (Object(bY) !== bY) return;
              VY = !1
            } else
              for (; !(VY = (lY = vY.call(bY)).done) && (BY.push(lY.value), BY.length !== QY); VY = !0);
          } catch (YY) {
            yY = !0, HY = YY
          } finally {
            try {
              if (!VY && null != bY.return && (qY = bY.return(), Object(qY) !== qY)) return
            } finally {
              if (yY) throw HY
            }
          }
          return BY
        }
      }(YY, QY) || function(YY, QY) {
        if (!YY) return;
        if ("string" === typeof YY) return FY(YY, QY);
        var bY = Object.prototype.toString.call(YY).slice(8, -1);
        "Object" === bY && YY.constructor && (bY = YY.constructor.name);
        if ("Map" === bY || "Set" === bY) return Array.from(YY);
        if ("Arguments" === bY || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(bY)) return FY(YY, QY)
      }(YY, QY) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function FY(YY, QY) {
      (null == QY || QY > YY.length) && (QY = YY.length);
      for (var bY = 0, lY = new Array(QY); bY < QY; bY++) lY[bY] = YY[bY];
      return lY
    }
    var xY = (0, HY.forwardRef)((function(YY, QY) {
      var bY = YY.aspect,
        vY = YY.initialDimension,
        pY = void 0 === vY ? {
          width: -1,
          height: -1
        } : vY,
        ZY = YY.width,
        CY = void 0 === ZY ? "100%" : ZY,
        FY = YY.height,
        xY = void 0 === FY ? "100%" : FY,
        KY = YY.minWidth,
        eY = void 0 === KY ? 0 : KY,
        DY = YY.minHeight,
        GY = YY.maxHeight,
        AY = YY.children,
        LY = YY.debounce,
        mY = void 0 === LY ? 0 : LY,
        PY = YY.id,
        rY = YY.className,
        jY = YY.WK,
        cY = YY.style,
        hY = void 0 === cY ? {} : cY,
        wY = (0, HY.useRef)(null),
        dY = (0, HY.useRef)();
      dY.current = jY, (0, HY.useImperativeHandle)(QY, (function() {
        return Object.defineProperty(wY.current, "current", {
          get: function() {
            return console.warn("The usage of ref.current.current is deprecated and will no longer be supported."), wY.current
          },
          configurable: !0
        })
      }));
      var gY = oY((0, HY.useState)({
          containerWidth: pY.width,
          containerHeight: pY.height
        }), 2),
        zY = gY[0],
        iY = gY[1],
        uY = (0, HY.useCallback)((function(YY, QY) {
          iY((function(bY) {
            var lY = Math.round(YY),
              HY = Math.round(QY);
            return bY.containerWidth === lY && bY.containerHeight === HY ? bY : {
              containerWidth: lY,
              containerHeight: HY
            }
          }))
        }), []);
      (0, HY.useEffect)((function() {
        var YY = function(YY) {
          var QY, bY = YY[0].contentRect,
            lY = bY.width,
            HY = bY.height;
          uY(lY, HY), null === (QY = dY.current) || void 0 === QY || QY.call(dY, lY, HY)
        };
        mY > 0 && (YY = qY()(YY, mY, {
          trailing: !0,
          leading: !1
        }));
        var QY = new ResizeObserver(YY),
          bY = wY.current.getBoundingClientRect(),
          lY = bY.width,
          HY = bY.height;
        return uY(lY, HY), QY.observe(wY.current),
          function() {
            QY.disconnect()
          }
      }), [uY, mY]);
      var OY = (0, HY.useMemo)((function() {
        var YY = zY.containerWidth,
          QY = zY.containerHeight;
        if (YY < 0 || QY < 0) return null;
        (0, VY.b)((0, BY.D)(CY) || (0, BY.D)(xY), "The width(%s) and height(%s) are both fixed numbers,\n       maybe you don't need to use a ResponsiveContainer.", CY, xY), (0, VY.b)(!bY || bY > 0, "The aspect(%s) must be greater than zero.", bY);
        var lY = (0, BY.D)(CY) ? YY : CY,
          vY = (0, BY.D)(xY) ? QY : xY;
        bY && bY > 0 && (lY ? vY = lY / bY : vY && (lY = vY * bY), GY && vY > GY && (vY = GY)), (0, VY.b)(lY > 0 || vY > 0, "The width(%s) and height(%s) of chart should be greater than 0,\n       please check the style of container, or the props width(%s) and height(%s),\n       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the\n       height and width.", lY, vY, CY, xY, eY, DY, bY);
        var qY = !Array.isArray(AY) && (0, yY.m)(AY.type).endsWith("Chart");
        return HY.Children.map(AY, (function(YY) {
          return HY.isValidElement(YY) ? (0, HY.cloneElement)(YY, fY({
            width: lY,
            height: vY
          }, qY ? {
            style: fY({
              height: "100%",
              width: "100%",
              maxHeight: vY,
              maxWidth: lY
            }, YY.props.style)
          } : {})) : YY
        }))
      }), [bY, AY, xY, GY, DY, eY, zY, CY]);
      return HY.createElement("div", {
        id: PY ? "".concat(PY) : void 0,
        className: (0, lY.d)("recharts-responsive-container", rY),
        style: fY(fY({}, hY), {}, {
          width: CY,
          height: xY,
          minWidth: eY,
          minHeight: DY,
          maxHeight: GY
        }),
        ref: wY
      }, OY)
    }))
  },
  8834: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => UY
    });
    var lY = bY(64),
      HY = bY(8065),
      vY = bY.n(HY),
      qY = bY(7714),
      BY = bY(7801),
      VY = bY(8667),
      yY = bY(8076),
      pY = bY(8837);

    function ZY(YY) {
      return ZY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, ZY(YY)
    }

    function fY(YY, QY) {
      return function(YY) {
        if (Array.isArray(YY)) return YY
      }(YY) || function(YY, QY) {
        var bY = null == YY ? null : "undefined" != typeof Symbol && YY[Symbol.iterator] || YY["@@iterator"];
        if (null != bY) {
          var lY, HY, vY, qY, BY = [],
            VY = !0,
            yY = !1;
          try {
            if (vY = (bY = bY.call(YY)).next, 0 === QY) {
              if (Object(bY) !== bY) return;
              VY = !1
            } else
              for (; !(VY = (lY = vY.call(bY)).done) && (BY.push(lY.value), BY.length !== QY); VY = !0);
          } catch (YY) {
            yY = !0, HY = YY
          } finally {
            try {
              if (!VY && null != bY.return && (qY = bY.return(), Object(qY) !== qY)) return
            } finally {
              if (yY) throw HY
            }
          }
          return BY
        }
      }(YY, QY) || function(YY, QY) {
        if (!YY) return;
        if ("string" === typeof YY) return CY(YY, QY);
        var bY = Object.prototype.toString.call(YY).slice(8, -1);
        "Object" === bY && YY.constructor && (bY = YY.constructor.name);
        if ("Map" === bY || "Set" === bY) return Array.from(YY);
        if ("Arguments" === bY || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(bY)) return CY(YY, QY)
      }(YY, QY) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function CY(YY, QY) {
      (null == QY || QY > YY.length) && (QY = YY.length);
      for (var bY = 0, lY = new Array(QY); bY < QY; bY++) lY[bY] = YY[bY];
      return lY
    }

    function oY(YY, QY) {
      for (var bY = 0; bY < QY.length; bY++) {
        var lY = QY[bY];
        lY.enumerable = lY.enumerable || !1, lY.configurable = !0, "value" in lY && (lY.writable = !0), Object.defineProperty(YY, FY(lY.key), lY)
      }
    }

    function FY(YY) {
      var QY = function(YY, QY) {
        if ("object" != ZY(YY) || !YY) return YY;
        var bY = YY[Symbol.toPrimitive];
        if (void 0 !== bY) {
          var lY = bY.call(YY, QY || "default");
          if ("object" != ZY(lY)) return lY;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === QY ? String : Number)(YY)
      }(YY, "string");
      return "symbol" == ZY(QY) ? QY : QY + ""
    }
    var xY = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      KY = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      eY = /^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/,
      DY = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,
      GY = {
        cm: 96 / 2.54,
        mm: 96 / 25.4,
        pt: 96 / 72,
        pc: 16,
        in: 96,
        Q: 96 / 101.6,
        px: 1
      },
      AY = Object.keys(GY),
      LY = "NaN";
    var mY = function() {
      function YY(QY, bY) {
        ! function(YY, QY) {
          if (!(YY instanceof QY)) throw new TypeError("Cannot call a class as a function")
        }(this, YY), this.num = QY, this.unit = bY, this.num = QY, this.unit = bY, Number.isNaN(QY) && (this.unit = ""), "" === bY || eY.test(bY) || (this.num = NaN, this.unit = ""), AY.includes(bY) && (this.num = function(YY, QY) {
          return YY * GY[QY]
        }(QY, bY), this.unit = "px")
      }
      return QY = YY, lY = [{
        key: "parse",
        value: function(QY) {
          var bY, lY = fY(null !== (bY = DY.exec(QY)) && void 0 !== bY ? bY : [], 3),
            HY = lY[1],
            vY = lY[2];
          return new YY(parseFloat(HY), null !== vY && void 0 !== vY ? vY : "")
        }
      }], (bY = [{
        key: "add",
        value: function(QY) {
          return this.unit !== QY.unit ? new YY(NaN, "") : new YY(this.num + QY.num, this.unit)
        }
      }, {
        key: "subtract",
        value: function(QY) {
          return this.unit !== QY.unit ? new YY(NaN, "") : new YY(this.num - QY.num, this.unit)
        }
      }, {
        key: "multiply",
        value: function(QY) {
          return "" !== this.unit && "" !== QY.unit && this.unit !== QY.unit ? new YY(NaN, "") : new YY(this.num * QY.num, this.unit || QY.unit)
        }
      }, {
        key: "divide",
        value: function(QY) {
          return "" !== this.unit && "" !== QY.unit && this.unit !== QY.unit ? new YY(NaN, "") : new YY(this.num / QY.num, this.unit || QY.unit)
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
      }]) && oY(QY.prototype, bY), lY && oY(QY, lY), Object.defineProperty(QY, "prototype", {
        writable: !1
      }), QY;
      var QY, bY, lY
    }();

    function PY(YY) {
      if (YY.includes(LY)) return LY;
      for (var QY = YY; QY.includes("*") || QY.includes("/");) {
        var bY, lY = fY(null !== (bY = xY.exec(QY)) && void 0 !== bY ? bY : [], 4),
          HY = lY[1],
          vY = lY[2],
          qY = lY[3],
          BY = mY.parse(null !== HY && void 0 !== HY ? HY : ""),
          VY = mY.parse(null !== qY && void 0 !== qY ? qY : ""),
          yY = "*" === vY ? BY.multiply(VY) : BY.divide(VY);
        if (yY.isNaN()) return LY;
        QY = QY.replace(xY, yY.toString())
      }
      for (; QY.includes("+") || /.-\d+(?:\.\d+)?/.test(QY);) {
        var pY, ZY = fY(null !== (pY = KY.exec(QY)) && void 0 !== pY ? pY : [], 4),
          CY = ZY[1],
          oY = ZY[2],
          FY = ZY[3],
          eY = mY.parse(null !== CY && void 0 !== CY ? CY : ""),
          DY = mY.parse(null !== FY && void 0 !== FY ? FY : ""),
          GY = "+" === oY ? eY.add(DY) : eY.subtract(DY);
        if (GY.isNaN()) return LY;
        QY = QY.replace(KY, GY.toString())
      }
      return QY
    }
    var rY = /\(([^()]*)\)/;

    function jY(YY) {
      var QY = YY.replace(/\s+/g, "");
      return QY = function(YY) {
        for (var QY = YY; QY.includes("(");) {
          var bY = fY(rY.exec(QY), 2)[1];
          QY = QY.replace(rY, PY(bY))
        }
        return QY
      }(QY), QY = PY(QY)
    }

    function cY(YY) {
      var QY = function(YY) {
        try {
          return jY(YY)
        } catch (QY) {
          return LY
        }
      }(YY.slice(5, -1));
      return QY === LY ? "" : QY
    }
    var hY = ["x", "y", "lineHeight", "capHeight", "scaleToFit", "textAnchor", "verticalAnchor", "fill"],
      wY = ["dx", "dy", "angle", "className", "breakAll"];

    function dY() {
      return dY = Object.assign ? Object.assign.bind() : function(YY) {
        for (var QY = 1; QY < arguments.length; QY++) {
          var bY = arguments[QY];
          for (var lY in bY) Object.prototype.hasOwnProperty.call(bY, lY) && (YY[lY] = bY[lY])
        }
        return YY
      }, dY.apply(this, arguments)
    }

    function gY(YY, QY) {
      if (null == YY) return {};
      var bY, lY, HY = function(YY, QY) {
        if (null == YY) return {};
        var bY = {};
        for (var lY in YY)
          if (Object.prototype.hasOwnProperty.call(YY, lY)) {
            if (QY.indexOf(lY) >= 0) continue;
            bY[lY] = YY[lY]
          } return bY
      }(YY, QY);
      if (Object.getOwnPropertySymbols) {
        var vY = Object.getOwnPropertySymbols(YY);
        for (lY = 0; lY < vY.length; lY++) bY = vY[lY], QY.indexOf(bY) >= 0 || Object.prototype.propertyIsEnumerable.call(YY, bY) && (HY[bY] = YY[bY])
      }
      return HY
    }

    function zY(YY, QY) {
      return function(YY) {
        if (Array.isArray(YY)) return YY
      }(YY) || function(YY, QY) {
        var bY = null == YY ? null : "undefined" != typeof Symbol && YY[Symbol.iterator] || YY["@@iterator"];
        if (null != bY) {
          var lY, HY, vY, qY, BY = [],
            VY = !0,
            yY = !1;
          try {
            if (vY = (bY = bY.call(YY)).next, 0 === QY) {
              if (Object(bY) !== bY) return;
              VY = !1
            } else
              for (; !(VY = (lY = vY.call(bY)).done) && (BY.push(lY.value), BY.length !== QY); VY = !0);
          } catch (YY) {
            yY = !0, HY = YY
          } finally {
            try {
              if (!VY && null != bY.return && (qY = bY.return(), Object(qY) !== qY)) return
            } finally {
              if (yY) throw HY
            }
          }
          return BY
        }
      }(YY, QY) || function(YY, QY) {
        if (!YY) return;
        if ("string" === typeof YY) return iY(YY, QY);
        var bY = Object.prototype.toString.call(YY).slice(8, -1);
        "Object" === bY && YY.constructor && (bY = YY.constructor.name);
        if ("Map" === bY || "Set" === bY) return Array.from(YY);
        if ("Arguments" === bY || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(bY)) return iY(YY, QY)
      }(YY, QY) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function iY(YY, QY) {
      (null == QY || QY > YY.length) && (QY = YY.length);
      for (var bY = 0, lY = new Array(QY); bY < QY; bY++) lY[bY] = YY[bY];
      return lY
    }
    var uY = /[ \f\n\r\t\v\u2028\u2029]+/,
      OY = function(YY) {
        var QY = YY.children,
          bY = YY.breakAll,
          lY = YY.style;
        try {
          var HY = [];
          return vY()(QY) || (HY = bY ? QY.toString().split("") : QY.toString().split(uY)), {
            wordsWithComputedWidth: HY.map((function(YY) {
              return {
                word: YY,
                width: (0, pY.h)(YY, lY).width
              }
            })),
            spaceWidth: bY ? 0 : (0, pY.h)("\xa0", lY).width
          }
        } catch (qY) {
          return null
        }
      },
      WY = function(YY) {
        return [{
          words: vY()(YY) ? [] : YY.toString().split(uY)
        }]
      },
      tY = function(YY) {
        var QY = YY.width,
          bY = YY.scaleToFit,
          lY = YY.children,
          HY = YY.style,
          vY = YY.breakAll,
          qY = YY.maxLines;
        if ((QY || bY) && !VY.d.isSsr) {
          var yY = OY({
            breakAll: vY,
            children: lY,
            style: HY
          });
          return yY ? function(YY, QY, bY, lY, HY) {
            var vY = YY.maxLines,
              qY = YY.children,
              VY = YY.style,
              yY = YY.breakAll,
              pY = (0, BY.B)(vY),
              ZY = qY,
              fY = function() {
                return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : []).reduce((function(YY, QY) {
                  var vY = QY.word,
                    qY = QY.width,
                    BY = YY[YY.length - 1];
                  if (BY && (null == lY || HY || BY.width + qY + bY < Number(lY))) BY.words.push(vY), BY.width += qY + bY;
                  else {
                    var VY = {
                      words: [vY],
                      width: qY
                    };
                    YY.push(VY)
                  }
                  return YY
                }), [])
              },
              CY = fY(QY);
            if (!pY) return CY;
            for (var oY, FY = function(YY) {
                var QY = ZY.slice(0, YY),
                  bY = OY({
                    breakAll: yY,
                    style: VY,
                    children: QY + "\u2026"
                  }).wordsWithComputedWidth,
                  HY = fY(bY),
                  qY = HY.length > vY || function(YY) {
                    return YY.reduce((function(YY, QY) {
                      return YY.width > QY.width ? YY : QY
                    }))
                  }(HY).width > Number(lY);
                return [qY, HY]
              }, xY = 0, KY = ZY.length - 1, eY = 0; xY <= KY && eY <= ZY.length - 1;) {
              var DY = Math.floor((xY + KY) / 2),
                GY = zY(FY(DY - 1), 2),
                AY = GY[0],
                LY = GY[1],
                mY = zY(FY(DY), 1)[0];
              if (AY || mY || (xY = DY + 1), AY && mY && (KY = DY - 1), !AY && mY) {
                oY = LY;
                break
              }
              eY++
            }
            return oY || CY
          }({
            breakAll: vY,
            children: lY,
            maxLines: qY,
            style: HY
          }, yY.wordsWithComputedWidth, yY.spaceWidth, QY, bY) : WY(lY)
        }
        return WY(lY)
      },
      EY = "#808080",
      UY = function(YY) {
        var QY = YY.x,
          bY = void 0 === QY ? 0 : QY,
          HY = YY.y,
          vY = void 0 === HY ? 0 : HY,
          VY = YY.lineHeight,
          pY = void 0 === VY ? "1em" : VY,
          ZY = YY.capHeight,
          fY = void 0 === ZY ? "0.71em" : ZY,
          CY = YY.scaleToFit,
          oY = void 0 !== CY && CY,
          FY = YY.textAnchor,
          xY = void 0 === FY ? "start" : FY,
          KY = YY.verticalAnchor,
          eY = void 0 === KY ? "end" : KY,
          DY = YY.fill,
          GY = void 0 === DY ? EY : DY,
          AY = gY(YY, hY),
          LY = (0, lY.useMemo)((function() {
            return tY({
              breakAll: AY.breakAll,
              children: AY.children,
              maxLines: AY.maxLines,
              scaleToFit: oY,
              style: AY.style,
              width: AY.width
            })
          }), [AY.breakAll, AY.children, AY.maxLines, oY, AY.style, AY.width]),
          mY = AY.dx,
          PY = AY.dy,
          rY = AY.angle,
          jY = AY.className,
          zY = AY.breakAll,
          iY = gY(AY, wY);
        if (!(0, BY.z)(bY) || !(0, BY.z)(vY)) return null;
        var uY, OY = bY + ((0, BY.B)(mY) ? mY : 0),
          WY = vY + ((0, BY.B)(PY) ? PY : 0);
        switch (eY) {
          case "start":
            uY = cY("calc(".concat(fY, ")"));
            break;
          case "middle":
            uY = cY("calc(".concat((LY.length - 1) / 2, " * -").concat(pY, " + (").concat(fY, " / 2))"));
            break;
          default:
            uY = cY("calc(".concat(LY.length - 1, " * -").concat(pY, ")"))
        }
        var UY = [];
        if (oY) {
          var NY = LY[0].width,
            IY = AY.width;
          UY.push("scale(".concat(((0, BY.B)(IY) ? IY / NY : 1) / NY, ")"))
        }
        return rY && UY.push("rotate(".concat(rY, ", ").concat(OY, ", ").concat(WY, ")")), UY.length && (iY.transform = UY.join(" ")), lY.createElement("text", dY({}, (0, yY.e)(iY, !0), {
          x: OY,
          y: WY,
          className: (0, qY.d)("recharts-text", jY),
          textAnchor: xY,
          fill: GY.includes("url") ? EY : GY
        }), LY.map((function(YY, QY) {
          var bY = YY.words.join(zY ? "" : " ");
          return lY.createElement("tspan", {
            x: OY,
            dy: 0 === QY ? uY : pY,
            key: "".concat(bY, "-").concat(QY)
          }, bY)
        })))
      }
  },
  8658: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => SY
    });
    var lY = bY(64),
      HY = bY(8177),
      vY = bY.n(HY),
      qY = bY(8065),
      BY = bY.n(qY),
      VY = bY(7714),
      yY = bY(7801);

    function pY(YY) {
      return pY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, pY(YY)
    }

    function ZY() {
      return ZY = Object.assign ? Object.assign.bind() : function(YY) {
        for (var QY = 1; QY < arguments.length; QY++) {
          var bY = arguments[QY];
          for (var lY in bY) Object.prototype.hasOwnProperty.call(bY, lY) && (YY[lY] = bY[lY])
        }
        return YY
      }, ZY.apply(this, arguments)
    }

    function fY(YY, QY) {
      return function(YY) {
        if (Array.isArray(YY)) return YY
      }(YY) || function(YY, QY) {
        var bY = null == YY ? null : "undefined" != typeof Symbol && YY[Symbol.iterator] || YY["@@iterator"];
        if (null != bY) {
          var lY, HY, vY, qY, BY = [],
            VY = !0,
            yY = !1;
          try {
            if (vY = (bY = bY.call(YY)).next, 0 === QY) {
              if (Object(bY) !== bY) return;
              VY = !1
            } else
              for (; !(VY = (lY = vY.call(bY)).done) && (BY.push(lY.value), BY.length !== QY); VY = !0);
          } catch (YY) {
            yY = !0, HY = YY
          } finally {
            try {
              if (!VY && null != bY.return && (qY = bY.return(), Object(qY) !== qY)) return
            } finally {
              if (yY) throw HY
            }
          }
          return BY
        }
      }(YY, QY) || function(YY, QY) {
        if (!YY) return;
        if ("string" === typeof YY) return CY(YY, QY);
        var bY = Object.prototype.toString.call(YY).slice(8, -1);
        "Object" === bY && YY.constructor && (bY = YY.constructor.name);
        if ("Map" === bY || "Set" === bY) return Array.from(YY);
        if ("Arguments" === bY || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(bY)) return CY(YY, QY)
      }(YY, QY) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function CY(YY, QY) {
      (null == QY || QY > YY.length) && (QY = YY.length);
      for (var bY = 0, lY = new Array(QY); bY < QY; bY++) lY[bY] = YY[bY];
      return lY
    }

    function oY(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function FY(YY) {
      for (var QY = 1; QY < arguments.length; QY++) {
        var bY = null != arguments[QY] ? arguments[QY] : {};
        QY % 2 ? oY(Object(bY), !0).forEach((function(QY) {
          xY(YY, QY, bY[QY])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : oY(Object(bY)).forEach((function(QY) {
          Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
        }))
      }
      return YY
    }

    function xY(YY, QY, bY) {
      return (QY = function(YY) {
        var QY = function(YY, QY) {
          if ("object" != pY(YY) || !YY) return YY;
          var bY = YY[Symbol.toPrimitive];
          if (void 0 !== bY) {
            var lY = bY.call(YY, QY || "default");
            if ("object" != pY(lY)) return lY;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === QY ? String : Number)(YY)
        }(YY, "string");
        return "symbol" == pY(QY) ? QY : QY + ""
      }(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }

    function KY(YY) {
      return Array.isArray(YY) && (0, yY.z)(YY[0]) && (0, yY.z)(YY[1]) ? YY.join(" ~ ") : YY
    }
    var eY = function(YY) {
      var QY = YY.separator,
        bY = void 0 === QY ? " : " : QY,
        HY = YY.contentStyle,
        qY = void 0 === HY ? {} : HY,
        pY = YY.itemStyle,
        CY = void 0 === pY ? {} : pY,
        oY = YY.labelStyle,
        xY = void 0 === oY ? {} : oY,
        eY = YY.payload,
        DY = YY.formatter,
        GY = YY.itemSorter,
        AY = YY.wrapperClassName,
        LY = YY.labelClassName,
        mY = YY.label,
        PY = YY.labelFormatter,
        rY = YY.accessibilityLayer,
        jY = void 0 !== rY && rY,
        cY = FY({
          margin: 0,
          padding: 10,
          backgroundColor: "#fff",
          border: "1px solid #ccc",
          whiteSpace: "nowrap"
        }, qY),
        hY = FY({
          margin: 0
        }, xY),
        wY = !BY()(mY),
        dY = wY ? mY : "",
        gY = (0, VY.d)("recharts-default-tooltip", AY),
        zY = (0, VY.d)("recharts-tooltip-label", LY);
      wY && PY && void 0 !== eY && null !== eY && (dY = PY(mY, eY));
      var iY = jY ? {
        role: "status",
        "aria-live": "assertive"
      } : {};
      return lY.createElement("div", ZY({
        className: gY,
        style: cY
      }, iY), lY.createElement("p", {
        className: zY,
        style: hY
      }, lY.isValidElement(dY) ? dY : "".concat(dY)), function() {
        if (eY && eY.length) {
          var YY = (GY ? vY()(eY, GY) : eY).map((function(YY, QY) {
            if ("none" === YY.type) return null;
            var HY = FY({
                display: "block",
                paddingTop: 4,
                paddingBottom: 4,
                color: YY.color || "#000"
              }, CY),
              vY = YY.formatter || DY || KY,
              qY = YY.value,
              BY = YY.name,
              VY = qY,
              pY = BY;
            if (vY && null != VY && null != pY) {
              var ZY = vY(qY, BY, YY, QY, eY);
              if (Array.isArray(ZY)) {
                var oY = fY(ZY, 2);
                VY = oY[0], pY = oY[1]
              } else VY = ZY
            }
            return lY.createElement("li", {
              className: "recharts-tooltip-item",
              key: "tooltip-item-".concat(QY),
              style: HY
            }, (0, yY.z)(pY) ? lY.createElement("span", {
              className: "recharts-tooltip-item-name"
            }, pY) : null, (0, yY.z)(pY) ? lY.createElement("span", {
              className: "recharts-tooltip-item-separator"
            }, bY) : null, lY.createElement("span", {
              className: "recharts-tooltip-item-value"
            }, VY), lY.createElement("span", {
              className: "recharts-tooltip-item-unit"
            }, YY.unit || ""))
          }));
          return lY.createElement("ul", {
            className: "recharts-tooltip-item-list",
            style: {
              padding: 0,
              margin: 0
            }
          }, YY)
        }
        return null
      }())
    };

    function DY(YY) {
      return DY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, DY(YY)
    }

    function GY(YY, QY, bY) {
      return (QY = function(YY) {
        var QY = function(YY, QY) {
          if ("object" != DY(YY) || !YY) return YY;
          var bY = YY[Symbol.toPrimitive];
          if (void 0 !== bY) {
            var lY = bY.call(YY, QY || "default");
            if ("object" != DY(lY)) return lY;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === QY ? String : Number)(YY)
        }(YY, "string");
        return "symbol" == DY(QY) ? QY : QY + ""
      }(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }
    var AY = "recharts-tooltip-wrapper",
      LY = {
        visibility: "hidden"
      };

    function mY(YY) {
      var QY = YY.coordinate,
        bY = YY.translateX,
        lY = YY.translateY;
      return (0, VY.d)(AY, GY(GY(GY(GY({}, "".concat(AY, "-right"), (0, yY.B)(bY) && QY && (0, yY.B)(QY.x) && bY >= QY.x), "".concat(AY, "-left"), (0, yY.B)(bY) && QY && (0, yY.B)(QY.x) && bY < QY.x), "".concat(AY, "-bottom"), (0, yY.B)(lY) && QY && (0, yY.B)(QY.y) && lY >= QY.y), "".concat(AY, "-top"), (0, yY.B)(lY) && QY && (0, yY.B)(QY.y) && lY < QY.y))
    }

    function PY(YY) {
      var QY = YY.allowEscapeViewBox,
        bY = YY.coordinate,
        lY = YY.key,
        HY = YY.offsetTopLeft,
        vY = YY.position,
        qY = YY.reverseDirection,
        BY = YY.tooltipDimension,
        VY = YY.viewBox,
        pY = YY.viewBoxDimension;
      if (vY && (0, yY.B)(vY[lY])) return vY[lY];
      var ZY = bY[lY] - BY - HY,
        fY = bY[lY] + HY;
      return QY[lY] ? qY[lY] ? ZY : fY : qY[lY] ? ZY < VY[lY] ? Math.max(fY, VY[lY]) : Math.max(ZY, VY[lY]) : fY + BY > VY[lY] + pY ? Math.max(ZY, VY[lY]) : Math.max(fY, VY[lY])
    }

    function rY(YY) {
      return rY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, rY(YY)
    }

    function jY(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function cY(YY) {
      for (var QY = 1; QY < arguments.length; QY++) {
        var bY = null != arguments[QY] ? arguments[QY] : {};
        QY % 2 ? jY(Object(bY), !0).forEach((function(QY) {
          iY(YY, QY, bY[QY])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : jY(Object(bY)).forEach((function(QY) {
          Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
        }))
      }
      return YY
    }

    function hY(YY, QY) {
      for (var bY = 0; bY < QY.length; bY++) {
        var lY = QY[bY];
        lY.enumerable = lY.enumerable || !1, lY.configurable = !0, "value" in lY && (lY.writable = !0), Object.defineProperty(YY, uY(lY.key), lY)
      }
    }

    function wY(YY, QY, bY) {
      return QY = gY(QY),
        function(YY, QY) {
          if (QY && ("object" === rY(QY) || "function" === typeof QY)) return QY;
          if (void 0 !== QY) throw new TypeError("Derived constructors may only return object or undefined");
          return function(YY) {
            if (void 0 === YY) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return YY
          }(YY)
        }(YY, dY() ? Reflect.construct(QY, bY || [], gY(YY).constructor) : QY.apply(YY, bY))
    }

    function dY() {
      try {
        var YY = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (YY) {}
      return (dY = function() {
        return !!YY
      })()
    }

    function gY(YY) {
      return gY = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(YY) {
        return YY.__proto__ || Object.getPrototypeOf(YY)
      }, gY(YY)
    }

    function zY(YY, QY) {
      return zY = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(YY, QY) {
        return YY.__proto__ = QY, YY
      }, zY(YY, QY)
    }

    function iY(YY, QY, bY) {
      return (QY = uY(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }

    function uY(YY) {
      var QY = function(YY, QY) {
        if ("object" != rY(YY) || !YY) return YY;
        var bY = YY[Symbol.toPrimitive];
        if (void 0 !== bY) {
          var lY = bY.call(YY, QY || "default");
          if ("object" != rY(lY)) return lY;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === QY ? String : Number)(YY)
      }(YY, "string");
      return "symbol" == rY(QY) ? QY : QY + ""
    }
    var OY = function(YY) {
        function QY() {
          var YY;
          ! function(YY, QY) {
            if (!(YY instanceof QY)) throw new TypeError("Cannot call a class as a function")
          }(this, QY);
          for (var bY = arguments.length, lY = new Array(bY), HY = 0; HY < bY; HY++) lY[HY] = arguments[HY];
          return iY(YY = wY(this, QY, [].concat(lY)), "state", {
            dismissed: !1,
            dismissedAtCoordinate: {
              x: 0,
              y: 0
            },
            lastBoundingBox: {
              width: -1,
              height: -1
            }
          }), iY(YY, "handleKeyDown", (function(QY) {
            var bY, lY, HY, vY;
            "Escape" === QY.key && YY.setState({
              dismissed: !0,
              dismissedAtCoordinate: {
                x: null !== (bY = null === (lY = YY.props.coordinate) || void 0 === lY ? void 0 : lY.x) && void 0 !== bY ? bY : 0,
                y: null !== (HY = null === (vY = YY.props.coordinate) || void 0 === vY ? void 0 : vY.y) && void 0 !== HY ? HY : 0
              }
            })
          })), YY
        }
        return function(YY, QY) {
          if ("function" !== typeof QY && null !== QY) throw new TypeError("Super expression must either be null or a function");
          YY.prototype = Object.create(QY && QY.prototype, {
            constructor: {
              value: YY,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(YY, "prototype", {
            writable: !1
          }), QY && zY(YY, QY)
        }(QY, YY), bY = QY, (HY = [{
          key: "updateBBox",
          value: function() {
            if (this.wrapperNode && this.wrapperNode.getBoundingClientRect) {
              var YY = this.wrapperNode.getBoundingClientRect();
              (Math.abs(YY.width - this.state.lastBoundingBox.width) > 1 || Math.abs(YY.height - this.state.lastBoundingBox.height) > 1) && this.setState({
                lastBoundingBox: {
                  width: YY.width,
                  height: YY.height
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
            var YY, QY;
            this.props.active && this.updateBBox(), this.state.dismissed && ((null === (YY = this.props.coordinate) || void 0 === YY ? void 0 : YY.x) === this.state.dismissedAtCoordinate.x && (null === (QY = this.props.coordinate) || void 0 === QY ? void 0 : QY.y) === this.state.dismissedAtCoordinate.y || (this.state.dismissed = !1))
          }
        }, {
          key: "render",
          value: function() {
            var YY = this,
              QY = this.props,
              bY = QY.active,
              HY = QY.allowEscapeViewBox,
              vY = QY.animationDuration,
              qY = QY.animationEasing,
              BY = QY.children,
              VY = QY.coordinate,
              yY = QY.hasPayload,
              pY = QY.isAnimationActive,
              ZY = QY.offset,
              fY = QY.position,
              CY = QY.reverseDirection,
              oY = QY.useTranslate3d,
              FY = QY.viewBox,
              xY = QY.wrapperStyle,
              KY = function(YY) {
                var QY, bY, lY = YY.allowEscapeViewBox,
                  HY = YY.coordinate,
                  vY = YY.offsetTopLeft,
                  qY = YY.position,
                  BY = YY.reverseDirection,
                  VY = YY.tooltipBox,
                  yY = YY.useTranslate3d,
                  pY = YY.viewBox;
                return {
                  cssProperties: VY.height > 0 && VY.width > 0 && HY ? function(YY) {
                    var QY = YY.translateX,
                      bY = YY.translateY;
                    return {
                      transform: YY.useTranslate3d ? "translate3d(".concat(QY, "px, ").concat(bY, "px, 0)") : "translate(".concat(QY, "px, ").concat(bY, "px)")
                    }
                  }({
                    translateX: QY = PY({
                      allowEscapeViewBox: lY,
                      coordinate: HY,
                      key: "x",
                      offsetTopLeft: vY,
                      position: qY,
                      reverseDirection: BY,
                      tooltipDimension: VY.width,
                      viewBox: pY,
                      viewBoxDimension: pY.width
                    }),
                    translateY: bY = PY({
                      allowEscapeViewBox: lY,
                      coordinate: HY,
                      key: "y",
                      offsetTopLeft: vY,
                      position: qY,
                      reverseDirection: BY,
                      tooltipDimension: VY.height,
                      viewBox: pY,
                      viewBoxDimension: pY.height
                    }),
                    useTranslate3d: yY
                  }) : LY,
                  cssClasses: mY({
                    translateX: QY,
                    translateY: bY,
                    coordinate: HY
                  })
                }
              }({
                allowEscapeViewBox: HY,
                coordinate: VY,
                offsetTopLeft: ZY,
                position: fY,
                reverseDirection: CY,
                tooltipBox: this.state.lastBoundingBox,
                useTranslate3d: oY,
                viewBox: FY
              }),
              eY = KY.cssClasses,
              DY = KY.cssProperties,
              GY = cY(cY({
                transition: pY && bY ? "transform ".concat(vY, "ms ").concat(qY) : void 0
              }, DY), {}, {
                pointerEvents: "none",
                visibility: !this.state.dismissed && bY && yY ? "visible" : "hidden",
                position: "absolute",
                top: 0,
                left: 0
              }, xY);
            return lY.createElement("div", {
              tabIndex: -1,
              className: eY,
              style: GY,
              ref: function(QY) {
                YY.wrapperNode = QY
              }
            }, BY)
          }
        }]) && hY(bY.prototype, HY), vY && hY(bY, vY), Object.defineProperty(bY, "prototype", {
          writable: !1
        }), bY;
        var bY, HY, vY
      }(lY.PureComponent),
      WY = bY(8667),
      tY = bY(8671);

    function EY(YY) {
      return EY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, EY(YY)
    }

    function UY(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function NY(YY) {
      for (var QY = 1; QY < arguments.length; QY++) {
        var bY = null != arguments[QY] ? arguments[QY] : {};
        QY % 2 ? UY(Object(bY), !0).forEach((function(QY) {
          XY(YY, QY, bY[QY])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : UY(Object(bY)).forEach((function(QY) {
          Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
        }))
      }
      return YY
    }

    function IY(YY, QY) {
      for (var bY = 0; bY < QY.length; bY++) {
        var lY = QY[bY];
        lY.enumerable = lY.enumerable || !1, lY.configurable = !0, "value" in lY && (lY.writable = !0), Object.defineProperty(YY, TY(lY.key), lY)
      }
    }

    function sY(YY, QY, bY) {
      return QY = MY(QY),
        function(YY, QY) {
          if (QY && ("object" === EY(QY) || "function" === typeof QY)) return QY;
          if (void 0 !== QY) throw new TypeError("Derived constructors may only return object or undefined");
          return function(YY) {
            if (void 0 === YY) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return YY
          }(YY)
        }(YY, nY() ? Reflect.construct(QY, bY || [], MY(YY).constructor) : QY.apply(YY, bY))
    }

    function nY() {
      try {
        var YY = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (YY) {}
      return (nY = function() {
        return !!YY
      })()
    }

    function MY(YY) {
      return MY = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(YY) {
        return YY.__proto__ || Object.getPrototypeOf(YY)
      }, MY(YY)
    }

    function aY(YY, QY) {
      return aY = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(YY, QY) {
        return YY.__proto__ = QY, YY
      }, aY(YY, QY)
    }

    function XY(YY, QY, bY) {
      return (QY = TY(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }

    function TY(YY) {
      var QY = function(YY, QY) {
        if ("object" != EY(YY) || !YY) return YY;
        var bY = YY[Symbol.toPrimitive];
        if (void 0 !== bY) {
          var lY = bY.call(YY, QY || "default");
          if ("object" != EY(lY)) return lY;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === QY ? String : Number)(YY)
      }(YY, "string");
      return "symbol" == EY(QY) ? QY : QY + ""
    }

    function RY(YY) {
      return YY.dataKey
    }
    var SY = function(YY) {
      function QY() {
        return function(YY, QY) {
          if (!(YY instanceof QY)) throw new TypeError("Cannot call a class as a function")
        }(this, QY), sY(this, QY, arguments)
      }
      return function(YY, QY) {
        if ("function" !== typeof QY && null !== QY) throw new TypeError("Super expression must either be null or a function");
        YY.prototype = Object.create(QY && QY.prototype, {
          constructor: {
            value: YY,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(YY, "prototype", {
          writable: !1
        }), QY && aY(YY, QY)
      }(QY, YY), bY = QY, (HY = [{
        key: "render",
        value: function() {
          var YY = this,
            QY = this.props,
            bY = QY.active,
            HY = QY.allowEscapeViewBox,
            vY = QY.animationDuration,
            qY = QY.animationEasing,
            BY = QY.content,
            VY = QY.coordinate,
            yY = QY.filterNull,
            pY = QY.isAnimationActive,
            ZY = QY.offset,
            fY = QY.payload,
            CY = QY.payloadUniqBy,
            oY = QY.position,
            FY = QY.reverseDirection,
            xY = QY.useTranslate3d,
            KY = QY.viewBox,
            DY = QY.wrapperStyle,
            GY = null !== fY && void 0 !== fY ? fY : [];
          yY && GY.length && (GY = (0, tY.d)(fY.filter((function(QY) {
            return null != QY.value && (!0 !== QY.hide || YY.props.includeHidden)
          })), CY, RY));
          var AY = GY.length > 0;
          return lY.createElement(OY, {
            allowEscapeViewBox: HY,
            animationDuration: vY,
            animationEasing: qY,
            isAnimationActive: pY,
            active: bY,
            coordinate: VY,
            hasPayload: AY,
            offset: ZY,
            position: oY,
            reverseDirection: FY,
            useTranslate3d: xY,
            viewBox: KY,
            wrapperStyle: DY
          }, function(YY, QY) {
            return lY.isValidElement(YY) ? lY.cloneElement(YY, QY) : "function" === typeof YY ? lY.createElement(YY, QY) : lY.createElement(eY, QY)
          }(BY, NY(NY({}, this.props), {}, {
            payload: GY
          })))
        }
      }]) && IY(bY.prototype, HY), vY && IY(bY, vY), Object.defineProperty(bY, "prototype", {
        writable: !1
      }), bY;
      var bY, HY, vY
    }(lY.PureComponent);
    XY(SY, "displayName", "Tooltip"), XY(SY, "defaultProps", {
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
      isAnimationActive: !WY.d.isSsr,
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
  8650: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => yY
    });
    var lY = bY(64),
      HY = bY(7714),
      vY = bY(8076),
      qY = ["children", "className"];

    function BY() {
      return BY = Object.assign ? Object.assign.bind() : function(YY) {
        for (var QY = 1; QY < arguments.length; QY++) {
          var bY = arguments[QY];
          for (var lY in bY) Object.prototype.hasOwnProperty.call(bY, lY) && (YY[lY] = bY[lY])
        }
        return YY
      }, BY.apply(this, arguments)
    }

    function VY(YY, QY) {
      if (null == YY) return {};
      var bY, lY, HY = function(YY, QY) {
        if (null == YY) return {};
        var bY = {};
        for (var lY in YY)
          if (Object.prototype.hasOwnProperty.call(YY, lY)) {
            if (QY.indexOf(lY) >= 0) continue;
            bY[lY] = YY[lY]
          } return bY
      }(YY, QY);
      if (Object.getOwnPropertySymbols) {
        var vY = Object.getOwnPropertySymbols(YY);
        for (lY = 0; lY < vY.length; lY++) bY = vY[lY], QY.indexOf(bY) >= 0 || Object.prototype.propertyIsEnumerable.call(YY, bY) && (HY[bY] = YY[bY])
      }
      return HY
    }
    var yY = lY.forwardRef((function(YY, QY) {
      var bY = YY.children,
        yY = YY.className,
        pY = VY(YY, qY),
        ZY = (0, HY.d)("recharts-layer", yY);
      return lY.createElement("g", BY({
        className: ZY
      }, (0, vY.e)(pY, !0), {
        ref: QY
      }), bY)
    }))
  },
  8644: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => yY
    });
    var lY = bY(64),
      HY = bY(7714),
      vY = bY(8076),
      qY = ["children", "width", "height", "viewBox", "className", "style", "title", "desc"];

    function BY() {
      return BY = Object.assign ? Object.assign.bind() : function(YY) {
        for (var QY = 1; QY < arguments.length; QY++) {
          var bY = arguments[QY];
          for (var lY in bY) Object.prototype.hasOwnProperty.call(bY, lY) && (YY[lY] = bY[lY])
        }
        return YY
      }, BY.apply(this, arguments)
    }

    function VY(YY, QY) {
      if (null == YY) return {};
      var bY, lY, HY = function(YY, QY) {
        if (null == YY) return {};
        var bY = {};
        for (var lY in YY)
          if (Object.prototype.hasOwnProperty.call(YY, lY)) {
            if (QY.indexOf(lY) >= 0) continue;
            bY[lY] = YY[lY]
          } return bY
      }(YY, QY);
      if (Object.getOwnPropertySymbols) {
        var vY = Object.getOwnPropertySymbols(YY);
        for (lY = 0; lY < vY.length; lY++) bY = vY[lY], QY.indexOf(bY) >= 0 || Object.prototype.propertyIsEnumerable.call(YY, bY) && (HY[bY] = YY[bY])
      }
      return HY
    }

    function yY(YY) {
      var QY = YY.children,
        bY = YY.width,
        yY = YY.height,
        pY = YY.viewBox,
        ZY = YY.className,
        fY = YY.style,
        CY = YY.title,
        oY = YY.desc,
        FY = VY(YY, qY),
        xY = pY || {
          width: bY,
          height: yY,
          x: 0,
          y: 0
        },
        KY = (0, HY.d)("recharts-surface", ZY);
      return lY.createElement("svg", BY({}, (0, vY.e)(FY, !0, "svg"), {
        className: KY,
        width: bY,
        height: yY,
        style: fY,
        viewBox: "".concat(xY.x, " ").concat(xY.y, " ").concat(xY.width, " ").concat(xY.height)
      }), lY.createElement("title", null, CY), lY.createElement("desc", null, oY), QY)
    }
  },
  9086: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => DY,
      g: () => LY,
      j: () => hY,
      n: () => cY,
      q: () => GY,
      r: () => jY,
      v: () => rY,
      z: () => AY,
      B: () => PY,
      F: () => mY
    });
    var lY = bY(64),
      HY = bY(8640),
      vY = bY(9092),
      qY = bY.n(vY),
      BY = bY(8982),
      VY = bY.n(BY),
      yY = bY(7865),
      pY = bY.n(yY)()((function(YY) {
        return {
          x: YY.left,
          y: YY.top,
          width: YY.width,
          height: YY.height
        }
      }), (function(YY) {
        return ["l", YY.left, "t", YY.top, "w", YY.width, "h", YY.height].join("")
      })),
      ZY = bY(7801);
    var fY = (0, lY.createContext)(void 0),
      CY = (0, lY.createContext)(void 0),
      oY = (0, lY.createContext)(void 0),
      FY = (0, lY.createContext)({}),
      xY = (0, lY.createContext)(void 0),
      KY = (0, lY.createContext)(0),
      eY = (0, lY.createContext)(0),
      DY = function(YY) {
        var QY = YY.state,
          bY = QY.xAxisMap,
          HY = QY.yAxisMap,
          vY = QY.offset,
          qY = YY.clipPathId,
          BY = YY.children,
          VY = YY.width,
          yY = YY.height,
          ZY = pY(vY);
        return lY.createElement(fY.Provider, {
          value: bY
        }, lY.createElement(CY.Provider, {
          value: HY
        }, lY.createElement(FY.Provider, {
          value: vY
        }, lY.createElement(oY.Provider, {
          value: ZY
        }, lY.createElement(xY.Provider, {
          value: qY
        }, lY.createElement(KY.Provider, {
          value: yY
        }, lY.createElement(eY.Provider, {
          value: VY
        }, BY)))))))
      },
      GY = function() {
        return (0, lY.useContext)(xY)
      };
    var AY = function(YY) {
        var QY = (0, lY.useContext)(fY);
        null == QY && (0, HY.d)(!1);
        var bY = QY[YY];
        return null == bY && (0, HY.d)(!1), bY
      },
      LY = function() {
        var YY = (0, lY.useContext)(fY);
        return (0, ZY.j)(YY)
      },
      mY = function() {
        var YY = (0, lY.useContext)(CY);
        return qY()(YY, (function(YY) {
          return VY()(YY.domain, Number.isFinite)
        })) || (0, ZY.j)(YY)
      },
      PY = function(YY) {
        var QY = (0, lY.useContext)(CY);
        null == QY && (0, HY.d)(!1);
        var bY = QY[YY];
        return null == bY && (0, HY.d)(!1), bY
      },
      rY = function() {
        return (0, lY.useContext)(oY)
      },
      jY = function() {
        return (0, lY.useContext)(FY)
      },
      cY = function() {
        return (0, lY.useContext)(eY)
      },
      hY = function() {
        return (0, lY.useContext)(KY)
      }
  },
  9120: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => RY
    });
    var lY = bY(64);

    function HY() {}

    function vY(YY, QY, bY) {
      YY._context.bezierCurveTo((2 * YY._x0 + YY._x1) / 3, (2 * YY._y0 + YY._y1) / 3, (YY._x0 + 2 * YY._x1) / 3, (YY._y0 + 2 * YY._y1) / 3, (YY._x0 + 4 * YY._x1 + QY) / 6, (YY._y0 + 4 * YY._y1 + bY) / 6)
    }

    function qY(YY) {
      this._context = YY
    }

    function BY(YY) {
      this._context = YY
    }

    function VY(YY) {
      this._context = YY
    }
    qY.prototype = {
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
            vY(this, this._x1, this._y1);
          case 2:
            this._context.lineTo(this._x1, this._y1)
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(YY, QY) {
        switch (YY = +YY, QY = +QY, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(YY, QY) : this._context.moveTo(YY, QY);
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
          default:
            vY(this, YY, QY)
        }
        this._x0 = this._x1, this._x1 = YY, this._y0 = this._y1, this._y1 = QY
      }
    }, BY.prototype = {
      areaStart: HY,
      areaEnd: HY,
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
      point: function(YY, QY) {
        switch (YY = +YY, QY = +QY, this._point) {
          case 0:
            this._point = 1, this._x2 = YY, this._y2 = QY;
            break;
          case 1:
            this._point = 2, this._x3 = YY, this._y3 = QY;
            break;
          case 2:
            this._point = 3, this._x4 = YY, this._y4 = QY, this._context.moveTo((this._x0 + 4 * this._x1 + YY) / 6, (this._y0 + 4 * this._y1 + QY) / 6);
            break;
          default:
            vY(this, YY, QY)
        }
        this._x0 = this._x1, this._x1 = YY, this._y0 = this._y1, this._y1 = QY
      }
    }, VY.prototype = {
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
      point: function(YY, QY) {
        switch (YY = +YY, QY = +QY, this._point) {
          case 0:
            this._point = 1;
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3;
            var bY = (this._x0 + 4 * this._x1 + YY) / 6,
              lY = (this._y0 + 4 * this._y1 + QY) / 6;
            this._line ? this._context.lineTo(bY, lY) : this._context.moveTo(bY, lY);
            break;
          case 3:
            this._point = 4;
          default:
            vY(this, YY, QY)
        }
        this._x0 = this._x1, this._x1 = YY, this._y0 = this._y1, this._y1 = QY
      }
    };
    class yY {
      constructor(YY, QY) {
        this._context = YY, this._x = QY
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
      point(YY, QY) {
        switch (YY = +YY, QY = +QY, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(YY, QY) : this._context.moveTo(YY, QY);
            break;
          case 1:
            this._point = 2;
          default:
            this._x ? this._context.bezierCurveTo(this._x0 = (this._x0 + YY) / 2, this._y0, this._x0, QY, YY, QY) : this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + QY) / 2, YY, this._y0, YY, QY)
        }
        this._x0 = YY, this._y0 = QY
      }
    }

    function pY(YY) {
      this._context = YY
    }

    function ZY(YY) {
      this._context = YY
    }

    function fY(YY) {
      return new ZY(YY)
    }

    function CY(YY) {
      return YY < 0 ? -1 : 1
    }

    function oY(YY, QY, bY) {
      var lY = YY._x1 - YY._x0,
        HY = QY - YY._x1,
        vY = (YY._y1 - YY._y0) / (lY || HY < 0 && -0),
        qY = (bY - YY._y1) / (HY || lY < 0 && -0),
        BY = (vY * HY + qY * lY) / (lY + HY);
      return (CY(vY) + CY(qY)) * Math.min(Math.abs(vY), Math.abs(qY), .5 * Math.abs(BY)) || 0
    }

    function FY(YY, QY) {
      var bY = YY._x1 - YY._x0;
      return bY ? (3 * (YY._y1 - YY._y0) / bY - QY) / 2 : QY
    }

    function xY(YY, QY, bY) {
      var lY = YY._x0,
        HY = YY._y0,
        vY = YY._x1,
        qY = YY._y1,
        BY = (vY - lY) / 3;
      YY._context.bezierCurveTo(lY + BY, HY + BY * QY, vY - BY, qY - BY * bY, vY, qY)
    }

    function KY(YY) {
      this._context = YY
    }

    function eY(YY) {
      this._context = new DY(YY)
    }

    function DY(YY) {
      this._context = YY
    }

    function GY(YY) {
      this._context = YY
    }

    function AY(YY) {
      var QY, bY, lY = YY.length - 1,
        HY = new Array(lY),
        vY = new Array(lY),
        qY = new Array(lY);
      for (HY[0] = 0, vY[0] = 2, qY[0] = YY[0] + 2 * YY[1], QY = 1; QY < lY - 1; ++QY) HY[QY] = 1, vY[QY] = 4, qY[QY] = 4 * YY[QY] + 2 * YY[QY + 1];
      for (HY[lY - 1] = 2, vY[lY - 1] = 7, qY[lY - 1] = 8 * YY[lY - 1] + YY[lY], QY = 1; QY < lY; ++QY) bY = HY[QY] / vY[QY - 1], vY[QY] -= bY, qY[QY] -= bY * qY[QY - 1];
      for (HY[lY - 1] = qY[lY - 1] / vY[lY - 1], QY = lY - 2; QY >= 0; --QY) HY[QY] = (qY[QY] - HY[QY + 1]) / vY[QY];
      for (vY[lY - 1] = (YY[lY] + HY[lY - 1]) / 2, QY = 0; QY < lY - 1; ++QY) vY[QY] = 2 * YY[QY + 1] - HY[QY + 1];
      return [HY, vY]
    }

    function LY(YY, QY) {
      this._context = YY, this._t = QY
    }
    pY.prototype = {
      areaStart: HY,
      areaEnd: HY,
      lineStart: function() {
        this._point = 0
      },
      lineEnd: function() {
        this._point && this._context.closePath()
      },
      point: function(YY, QY) {
        YY = +YY, QY = +QY, this._point ? this._context.lineTo(YY, QY) : (this._point = 1, this._context.moveTo(YY, QY))
      }
    }, ZY.prototype = {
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
      point: function(YY, QY) {
        switch (YY = +YY, QY = +QY, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(YY, QY) : this._context.moveTo(YY, QY);
            break;
          case 1:
            this._point = 2;
          default:
            this._context.lineTo(YY, QY)
        }
      }
    }, KY.prototype = {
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
            xY(this, this._t0, FY(this, this._t0))
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(YY, QY) {
        var bY = NaN;
        if (QY = +QY, (YY = +YY) !== this._x1 || QY !== this._y1) {
          switch (this._point) {
            case 0:
              this._point = 1, this._line ? this._context.lineTo(YY, QY) : this._context.moveTo(YY, QY);
              break;
            case 1:
              this._point = 2;
              break;
            case 2:
              this._point = 3, xY(this, FY(this, bY = oY(this, YY, QY)), bY);
              break;
            default:
              xY(this, this._t0, bY = oY(this, YY, QY))
          }
          this._x0 = this._x1, this._x1 = YY, this._y0 = this._y1, this._y1 = QY, this._t0 = bY
        }
      }
    }, (eY.prototype = Object.create(KY.prototype)).point = function(YY, QY) {
      KY.prototype.point.call(this, QY, YY)
    }, DY.prototype = {
      moveTo: function(YY, QY) {
        this._context.moveTo(QY, YY)
      },
      closePath: function() {
        this._context.closePath()
      },
      lineTo: function(YY, QY) {
        this._context.lineTo(QY, YY)
      },
      bezierCurveTo: function(YY, QY, bY, lY, HY, vY) {
        this._context.bezierCurveTo(QY, YY, lY, bY, vY, HY)
      }
    }, GY.prototype = {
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
        var YY = this._x,
          QY = this._y,
          bY = YY.length;
        if (bY)
          if (this._line ? this._context.lineTo(YY[0], QY[0]) : this._context.moveTo(YY[0], QY[0]), 2 === bY) this._context.lineTo(YY[1], QY[1]);
          else
            for (var lY = AY(YY), HY = AY(QY), vY = 0, qY = 1; qY < bY; ++vY, ++qY) this._context.bezierCurveTo(lY[0][vY], HY[0][vY], lY[1][vY], HY[1][vY], YY[qY], QY[qY]);
        (this._line || 0 !== this._line && 1 === bY) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null
      },
      point: function(YY, QY) {
        this._x.push(+YY), this._y.push(+QY)
      }
    }, LY.prototype = {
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
      point: function(YY, QY) {
        switch (YY = +YY, QY = +QY, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(YY, QY) : this._context.moveTo(YY, QY);
            break;
          case 1:
            this._point = 2;
          default:
            if (this._t <= 0) this._context.lineTo(this._x, QY), this._context.lineTo(YY, QY);
            else {
              var bY = this._x * (1 - this._t) + YY * this._t;
              this._context.lineTo(bY, this._y), this._context.lineTo(bY, QY)
            }
        }
        this._x = YY, this._y = QY
      }
    };
    var mY = bY(8936),
      PY = bY(8810),
      rY = bY(8815);

    function jY(YY) {
      return YY[0]
    }

    function cY(YY) {
      return YY[1]
    }

    function hY(YY, QY) {
      var bY = (0, PY.d)(!0),
        lY = null,
        HY = fY,
        vY = null,
        qY = (0, rY.b)(BY);

      function BY(BY) {
        var VY, yY, pY, ZY = (BY = (0, mY.c)(BY)).length,
          fY = !1;
        for (null == lY && (vY = HY(pY = qY())), VY = 0; VY <= ZY; ++VY) !(VY < ZY && bY(yY = BY[VY], VY, BY)) === fY && ((fY = !fY) ? vY.lineStart() : vY.lineEnd()), fY && vY.point(+YY(yY, VY, BY), +QY(yY, VY, BY));
        if (pY) return vY = null, pY + "" || null
      }
      return YY = "function" === typeof YY ? YY : void 0 === YY ? jY : (0, PY.d)(YY), QY = "function" === typeof QY ? QY : void 0 === QY ? cY : (0, PY.d)(QY), BY.x = function(QY) {
        return arguments.length ? (YY = "function" === typeof QY ? QY : (0, PY.d)(+QY), BY) : YY
      }, BY.y = function(YY) {
        return arguments.length ? (QY = "function" === typeof YY ? YY : (0, PY.d)(+YY), BY) : QY
      }, BY.defined = function(YY) {
        return arguments.length ? (bY = "function" === typeof YY ? YY : (0, PY.d)(!!YY), BY) : bY
      }, BY.curve = function(YY) {
        return arguments.length ? (HY = YY, null != lY && (vY = HY(lY)), BY) : HY
      }, BY.context = function(YY) {
        return arguments.length ? (null == YY ? lY = vY = null : vY = HY(lY = YY), BY) : lY
      }, BY
    }

    function wY(YY, QY, bY) {
      var lY = null,
        HY = (0, PY.d)(!0),
        vY = null,
        qY = fY,
        BY = null,
        VY = (0, rY.b)(yY);

      function yY(yY) {
        var pY, ZY, fY, CY, oY, FY = (yY = (0, mY.c)(yY)).length,
          xY = !1,
          KY = new Array(FY),
          eY = new Array(FY);
        for (null == vY && (BY = qY(oY = VY())), pY = 0; pY <= FY; ++pY) {
          if (!(pY < FY && HY(CY = yY[pY], pY, yY)) === xY)
            if (xY = !xY) ZY = pY, BY.areaStart(), BY.lineStart();
            else {
              for (BY.lineEnd(), BY.lineStart(), fY = pY - 1; fY >= ZY; --fY) BY.point(KY[fY], eY[fY]);
              BY.lineEnd(), BY.areaEnd()
            } xY && (KY[pY] = +YY(CY, pY, yY), eY[pY] = +QY(CY, pY, yY), BY.point(lY ? +lY(CY, pY, yY) : KY[pY], bY ? +bY(CY, pY, yY) : eY[pY]))
        }
        if (oY) return BY = null, oY + "" || null
      }

      function pY() {
        return hY().defined(HY).curve(qY).context(vY)
      }
      return YY = "function" === typeof YY ? YY : void 0 === YY ? jY : (0, PY.d)(+YY), QY = "function" === typeof QY ? QY : void 0 === QY ? (0, PY.d)(0) : (0, PY.d)(+QY), bY = "function" === typeof bY ? bY : void 0 === bY ? cY : (0, PY.d)(+bY), yY.x = function(QY) {
        return arguments.length ? (YY = "function" === typeof QY ? QY : (0, PY.d)(+QY), lY = null, yY) : YY
      }, yY.x0 = function(QY) {
        return arguments.length ? (YY = "function" === typeof QY ? QY : (0, PY.d)(+QY), yY) : YY
      }, yY.x1 = function(YY) {
        return arguments.length ? (lY = null == YY ? null : "function" === typeof YY ? YY : (0, PY.d)(+YY), yY) : lY
      }, yY.y = function(YY) {
        return arguments.length ? (QY = "function" === typeof YY ? YY : (0, PY.d)(+YY), bY = null, yY) : QY
      }, yY.y0 = function(YY) {
        return arguments.length ? (QY = "function" === typeof YY ? YY : (0, PY.d)(+YY), yY) : QY
      }, yY.y1 = function(YY) {
        return arguments.length ? (bY = null == YY ? null : "function" === typeof YY ? YY : (0, PY.d)(+YY), yY) : bY
      }, yY.lineX0 = yY.lineY0 = function() {
        return pY().x(YY).y(QY)
      }, yY.lineY1 = function() {
        return pY().x(YY).y(bY)
      }, yY.lineX1 = function() {
        return pY().x(lY).y(QY)
      }, yY.defined = function(YY) {
        return arguments.length ? (HY = "function" === typeof YY ? YY : (0, PY.d)(!!YY), yY) : HY
      }, yY.curve = function(YY) {
        return arguments.length ? (qY = YY, null != vY && (BY = qY(vY)), yY) : qY
      }, yY.context = function(YY) {
        return arguments.length ? (null == YY ? vY = BY = null : BY = qY(vY = YY), yY) : vY
      }, yY
    }
    var dY = bY(8755),
      gY = bY.n(dY),
      zY = bY(7912),
      iY = bY.n(zY),
      uY = bY(7714),
      OY = bY(8104),
      WY = bY(8076),
      tY = bY(7801);

    function EY(YY) {
      return EY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, EY(YY)
    }

    function UY() {
      return UY = Object.assign ? Object.assign.bind() : function(YY) {
        for (var QY = 1; QY < arguments.length; QY++) {
          var bY = arguments[QY];
          for (var lY in bY) Object.prototype.hasOwnProperty.call(bY, lY) && (YY[lY] = bY[lY])
        }
        return YY
      }, UY.apply(this, arguments)
    }

    function NY(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function IY(YY) {
      for (var QY = 1; QY < arguments.length; QY++) {
        var bY = null != arguments[QY] ? arguments[QY] : {};
        QY % 2 ? NY(Object(bY), !0).forEach((function(QY) {
          sY(YY, QY, bY[QY])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : NY(Object(bY)).forEach((function(QY) {
          Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
        }))
      }
      return YY
    }

    function sY(YY, QY, bY) {
      return (QY = function(YY) {
        var QY = function(YY, QY) {
          if ("object" != EY(YY) || !YY) return YY;
          var bY = YY[Symbol.toPrimitive];
          if (void 0 !== bY) {
            var lY = bY.call(YY, QY || "default");
            if ("object" != EY(lY)) return lY;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === QY ? String : Number)(YY)
        }(YY, "string");
        return "symbol" == EY(QY) ? QY : QY + ""
      }(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }
    var nY = {
        curveBasisClosed: function(YY) {
          return new BY(YY)
        },
        curveBasisOpen: function(YY) {
          return new VY(YY)
        },
        curveBasis: function(YY) {
          return new qY(YY)
        },
        curveBumpX: function(YY) {
          return new yY(YY, !0)
        },
        curveBumpY: function(YY) {
          return new yY(YY, !1)
        },
        curveLinearClosed: function(YY) {
          return new pY(YY)
        },
        curveLinear: fY,
        curveMonotoneX: function(YY) {
          return new KY(YY)
        },
        curveMonotoneY: function(YY) {
          return new eY(YY)
        },
        curveNatural: function(YY) {
          return new GY(YY)
        },
        curveStep: function(YY) {
          return new LY(YY, .5)
        },
        curveStepAfter: function(YY) {
          return new LY(YY, 1)
        },
        curveStepBefore: function(YY) {
          return new LY(YY, 0)
        }
      },
      MY = function(YY) {
        return YY.x === +YY.x && YY.y === +YY.y
      },
      aY = function(YY) {
        return YY.x
      },
      XY = function(YY) {
        return YY.y
      },
      TY = function(YY) {
        var QY, bY = YY.type,
          lY = void 0 === bY ? "linear" : bY,
          HY = YY.points,
          vY = void 0 === HY ? [] : HY,
          qY = YY.baseLine,
          BY = YY.layout,
          VY = YY.connectNulls,
          yY = void 0 !== VY && VY,
          pY = function(YY, QY) {
            if (iY()(YY)) return YY;
            var bY = "curve".concat(gY()(YY));
            return "curveMonotone" !== bY && "curveBump" !== bY || !QY ? nY[bY] || fY : nY["".concat(bY).concat("vertical" === QY ? "Y" : "X")]
          }(lY, BY),
          ZY = yY ? vY.filter((function(YY) {
            return MY(YY)
          })) : vY;
        if (Array.isArray(qY)) {
          var CY = yY ? qY.filter((function(YY) {
              return MY(YY)
            })) : qY,
            oY = ZY.map((function(YY, QY) {
              return IY(IY({}, YY), {}, {
                base: CY[QY]
              })
            }));
          return (QY = "vertical" === BY ? wY().y(XY).x1(aY).x0((function(YY) {
            return YY.base.x
          })) : wY().x(aY).y1(XY).y0((function(YY) {
            return YY.base.y
          }))).defined(MY).curve(pY), QY(oY)
        }
        return (QY = "vertical" === BY && (0, tY.B)(qY) ? wY().y(XY).x1(aY).x0(qY) : (0, tY.B)(qY) ? wY().x(aY).y1(XY).y0(qY) : hY().x(aY).y(XY)).defined(MY).curve(pY), QY(ZY)
      },
      RY = function(YY) {
        var QY = YY.className,
          bY = YY.points,
          HY = YY.path,
          vY = YY.pathRef;
        if ((!bY || !bY.length) && !HY) return null;
        var qY = bY && bY.length ? TY(YY) : HY;
        return lY.createElement("path", UY({}, (0, WY.e)(YY, !1), (0, OY.m)(YY), {
          className: (0, uY.d)("recharts-curve", QY),
          d: qY,
          ref: vY
        }))
      }
  },
  8817: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => VY
    });
    var lY = bY(64),
      HY = bY(7714),
      vY = bY(8104),
      qY = bY(8076);

    function BY() {
      return BY = Object.assign ? Object.assign.bind() : function(YY) {
        for (var QY = 1; QY < arguments.length; QY++) {
          var bY = arguments[QY];
          for (var lY in bY) Object.prototype.hasOwnProperty.call(bY, lY) && (YY[lY] = bY[lY])
        }
        return YY
      }, BY.apply(this, arguments)
    }
    var VY = function(YY) {
      var QY = YY.cx,
        bY = YY.cy,
        VY = YY.r,
        yY = YY.className,
        pY = (0, HY.d)("recharts-dot", yY);
      return QY === +QY && bY === +bY && VY === +VY ? lY.createElement("circle", BY({}, (0, qY.e)(YY, !1), (0, vY.m)(YY), {
        className: pY,
        cx: QY,
        cy: bY,
        r: VY
      })) : null
    }
  },
  8824: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => KY,
      f: () => FY
    });
    var lY = bY(64),
      HY = bY(7714),
      vY = bY(8829),
      qY = bY(8076);

    function BY(YY) {
      return BY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, BY(YY)
    }

    function VY() {
      return VY = Object.assign ? Object.assign.bind() : function(YY) {
        for (var QY = 1; QY < arguments.length; QY++) {
          var bY = arguments[QY];
          for (var lY in bY) Object.prototype.hasOwnProperty.call(bY, lY) && (YY[lY] = bY[lY])
        }
        return YY
      }, VY.apply(this, arguments)
    }

    function yY(YY, QY) {
      return function(YY) {
        if (Array.isArray(YY)) return YY
      }(YY) || function(YY, QY) {
        var bY = null == YY ? null : "undefined" != typeof Symbol && YY[Symbol.iterator] || YY["@@iterator"];
        if (null != bY) {
          var lY, HY, vY, qY, BY = [],
            VY = !0,
            yY = !1;
          try {
            if (vY = (bY = bY.call(YY)).next, 0 === QY) {
              if (Object(bY) !== bY) return;
              VY = !1
            } else
              for (; !(VY = (lY = vY.call(bY)).done) && (BY.push(lY.value), BY.length !== QY); VY = !0);
          } catch (YY) {
            yY = !0, HY = YY
          } finally {
            try {
              if (!VY && null != bY.return && (qY = bY.return(), Object(qY) !== qY)) return
            } finally {
              if (yY) throw HY
            }
          }
          return BY
        }
      }(YY, QY) || function(YY, QY) {
        if (!YY) return;
        if ("string" === typeof YY) return pY(YY, QY);
        var bY = Object.prototype.toString.call(YY).slice(8, -1);
        "Object" === bY && YY.constructor && (bY = YY.constructor.name);
        if ("Map" === bY || "Set" === bY) return Array.from(YY);
        if ("Arguments" === bY || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(bY)) return pY(YY, QY)
      }(YY, QY) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function pY(YY, QY) {
      (null == QY || QY > YY.length) && (QY = YY.length);
      for (var bY = 0, lY = new Array(QY); bY < QY; bY++) lY[bY] = YY[bY];
      return lY
    }

    function ZY(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function fY(YY) {
      for (var QY = 1; QY < arguments.length; QY++) {
        var bY = null != arguments[QY] ? arguments[QY] : {};
        QY % 2 ? ZY(Object(bY), !0).forEach((function(QY) {
          CY(YY, QY, bY[QY])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : ZY(Object(bY)).forEach((function(QY) {
          Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
        }))
      }
      return YY
    }

    function CY(YY, QY, bY) {
      return (QY = function(YY) {
        var QY = function(YY, QY) {
          if ("object" != BY(YY) || !YY) return YY;
          var bY = YY[Symbol.toPrimitive];
          if (void 0 !== bY) {
            var lY = bY.call(YY, QY || "default");
            if ("object" != BY(lY)) return lY;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === QY ? String : Number)(YY)
        }(YY, "string");
        return "symbol" == BY(QY) ? QY : QY + ""
      }(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }
    var oY = function(YY, QY, bY, lY, HY) {
        var vY, qY = Math.min(Math.abs(bY) / 2, Math.abs(lY) / 2),
          BY = lY >= 0 ? 1 : -1,
          VY = bY >= 0 ? 1 : -1,
          yY = lY >= 0 && bY >= 0 || lY < 0 && bY < 0 ? 1 : 0;
        if (qY > 0 && HY instanceof Array) {
          for (var pY = [0, 0, 0, 0], ZY = 0; ZY < 4; ZY++) pY[ZY] = HY[ZY] > qY ? qY : HY[ZY];
          vY = "M".concat(YY, ",").concat(QY + BY * pY[0]), pY[0] > 0 && (vY += "A ".concat(pY[0], ",").concat(pY[0], ",0,0,").concat(yY, ",").concat(YY + VY * pY[0], ",").concat(QY)), vY += "L ".concat(YY + bY - VY * pY[1], ",").concat(QY), pY[1] > 0 && (vY += "A ".concat(pY[1], ",").concat(pY[1], ",0,0,").concat(yY, ",\n        ").concat(YY + bY, ",").concat(QY + BY * pY[1])), vY += "L ".concat(YY + bY, ",").concat(QY + lY - BY * pY[2]), pY[2] > 0 && (vY += "A ".concat(pY[2], ",").concat(pY[2], ",0,0,").concat(yY, ",\n        ").concat(YY + bY - VY * pY[2], ",").concat(QY + lY)), vY += "L ".concat(YY + VY * pY[3], ",").concat(QY + lY), pY[3] > 0 && (vY += "A ".concat(pY[3], ",").concat(pY[3], ",0,0,").concat(yY, ",\n        ").concat(YY, ",").concat(QY + lY - BY * pY[3])), vY += "Z"
        } else if (qY > 0 && HY === +HY && HY > 0) {
          var fY = Math.min(qY, HY);
          vY = "M ".concat(YY, ",").concat(QY + BY * fY, "\n            A ").concat(fY, ",").concat(fY, ",0,0,").concat(yY, ",").concat(YY + VY * fY, ",").concat(QY, "\n            L ").concat(YY + bY - VY * fY, ",").concat(QY, "\n            A ").concat(fY, ",").concat(fY, ",0,0,").concat(yY, ",").concat(YY + bY, ",").concat(QY + BY * fY, "\n            L ").concat(YY + bY, ",").concat(QY + lY - BY * fY, "\n            A ").concat(fY, ",").concat(fY, ",0,0,").concat(yY, ",").concat(YY + bY - VY * fY, ",").concat(QY + lY, "\n            L ").concat(YY + VY * fY, ",").concat(QY + lY, "\n            A ").concat(fY, ",").concat(fY, ",0,0,").concat(yY, ",").concat(YY, ",").concat(QY + lY - BY * fY, " Z")
        } else vY = "M ".concat(YY, ",").concat(QY, " h ").concat(bY, " v ").concat(lY, " h ").concat(-bY, " Z");
        return vY
      },
      FY = function(YY, QY) {
        if (!YY || !QY) return !1;
        var bY = YY.x,
          lY = YY.y,
          HY = QY.x,
          vY = QY.y,
          qY = QY.width,
          BY = QY.height;
        if (Math.abs(qY) > 0 && Math.abs(BY) > 0) {
          var VY = Math.min(HY, HY + qY),
            yY = Math.max(HY, HY + qY),
            pY = Math.min(vY, vY + BY),
            ZY = Math.max(vY, vY + BY);
          return bY >= VY && bY <= yY && lY >= pY && lY <= ZY
        }
        return !1
      },
      xY = {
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
      KY = function(YY) {
        var QY = fY(fY({}, xY), YY),
          bY = (0, lY.useRef)(),
          BY = yY((0, lY.useState)(-1), 2),
          pY = BY[0],
          ZY = BY[1];
        (0, lY.useEffect)((function() {
          if (bY.current && bY.current.getTotalLength) try {
            var YY = bY.current.getTotalLength();
            YY && ZY(YY)
          } catch (QY) {}
        }), []);
        var CY = QY.x,
          FY = QY.y,
          KY = QY.width,
          eY = QY.height,
          DY = QY.radius,
          GY = QY.className,
          AY = QY.animationEasing,
          LY = QY.animationDuration,
          mY = QY.animationBegin,
          PY = QY.isAnimationActive,
          rY = QY.isUpdateAnimationActive;
        if (CY !== +CY || FY !== +FY || KY !== +KY || eY !== +eY || 0 === KY || 0 === eY) return null;
        var jY = (0, HY.d)("recharts-rectangle", GY);
        return rY ? lY.createElement(vY.b, {
          canBegin: pY > 0,
          from: {
            width: KY,
            height: eY,
            x: CY,
            y: FY
          },
          to: {
            width: KY,
            height: eY,
            x: CY,
            y: FY
          },
          duration: LY,
          animationEasing: AY,
          isActive: rY
        }, (function(YY) {
          var HY = YY.width,
            BY = YY.height,
            yY = YY.x,
            ZY = YY.y;
          return lY.createElement(vY.b, {
            canBegin: pY > 0,
            from: "0px ".concat(-1 === pY ? 1 : pY, "px"),
            to: "".concat(pY, "px 0px"),
            attributeName: "strokeDasharray",
            CZ: mY,
            duration: LY,
            isActive: PY,
            easing: AY
          }, lY.createElement("path", VY({}, (0, qY.e)(QY, !0), {
            className: jY,
            d: oY(yY, ZY, HY, BY, DY),
            ref: bY
          })))
        })) : lY.createElement("path", VY({}, (0, qY.e)(QY, !0), {
          className: jY,
          d: oY(CY, FY, KY, eY, DY)
        }))
      }
  },
  9061: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => xY
    });
    var lY = bY(64),
      HY = bY(7714),
      vY = bY(8076),
      qY = bY(8948),
      BY = bY(7801);

    function VY(YY) {
      return VY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, VY(YY)
    }

    function yY() {
      return yY = Object.assign ? Object.assign.bind() : function(YY) {
        for (var QY = 1; QY < arguments.length; QY++) {
          var bY = arguments[QY];
          for (var lY in bY) Object.prototype.hasOwnProperty.call(bY, lY) && (YY[lY] = bY[lY])
        }
        return YY
      }, yY.apply(this, arguments)
    }

    function pY(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function ZY(YY) {
      for (var QY = 1; QY < arguments.length; QY++) {
        var bY = null != arguments[QY] ? arguments[QY] : {};
        QY % 2 ? pY(Object(bY), !0).forEach((function(QY) {
          fY(YY, QY, bY[QY])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : pY(Object(bY)).forEach((function(QY) {
          Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
        }))
      }
      return YY
    }

    function fY(YY, QY, bY) {
      return (QY = function(YY) {
        var QY = function(YY, QY) {
          if ("object" != VY(YY) || !YY) return YY;
          var bY = YY[Symbol.toPrimitive];
          if (void 0 !== bY) {
            var lY = bY.call(YY, QY || "default");
            if ("object" != VY(lY)) return lY;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === QY ? String : Number)(YY)
        }(YY, "string");
        return "symbol" == VY(QY) ? QY : QY + ""
      }(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }
    var CY = function(YY) {
        var QY = YY.cx,
          bY = YY.cy,
          lY = YY.radius,
          HY = YY.angle,
          vY = YY.sign,
          BY = YY.isExternal,
          VY = YY.cornerRadius,
          yY = YY.cornerIsExternal,
          pY = VY * (BY ? 1 : -1) + lY,
          ZY = Math.asin(VY / pY) / qY.e,
          fY = yY ? HY : HY + vY * ZY,
          CY = yY ? HY - vY * ZY : HY;
        return {
          center: (0, qY.k)(QY, bY, pY, fY),
          circleTangency: (0, qY.k)(QY, bY, lY, fY),
          lineTangency: (0, qY.k)(QY, bY, pY * Math.cos(ZY * qY.e), CY),
          QZ: ZY
        }
      },
      oY = function(YY) {
        var QY = YY.cx,
          bY = YY.cy,
          lY = YY.innerRadius,
          HY = YY.outerRadius,
          vY = YY.startAngle,
          VY = function(YY, QY) {
            return (0, BY.F)(QY - YY) * Math.min(Math.abs(QY - YY), 359.999)
          }(vY, YY.endAngle),
          yY = vY + VY,
          pY = (0, qY.k)(QY, bY, HY, vY),
          ZY = (0, qY.k)(QY, bY, HY, yY),
          fY = "M ".concat(pY.x, ",").concat(pY.y, "\n    A ").concat(HY, ",").concat(HY, ",0,\n    ").concat(+(Math.abs(VY) > 180), ",").concat(+(vY > yY), ",\n    ").concat(ZY.x, ",").concat(ZY.y, "\n  ");
        if (lY > 0) {
          var CY = (0, qY.k)(QY, bY, lY, vY),
            oY = (0, qY.k)(QY, bY, lY, yY);
          fY += "L ".concat(oY.x, ",").concat(oY.y, "\n            A ").concat(lY, ",").concat(lY, ",0,\n            ").concat(+(Math.abs(VY) > 180), ",").concat(+(vY <= yY), ",\n            ").concat(CY.x, ",").concat(CY.y, " Z")
        } else fY += "L ".concat(QY, ",").concat(bY, " Z");
        return fY
      },
      FY = {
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
      xY = function(YY) {
        var QY = ZY(ZY({}, FY), YY),
          bY = QY.cx,
          qY = QY.cy,
          VY = QY.innerRadius,
          pY = QY.outerRadius,
          fY = QY.cornerRadius,
          xY = QY.forceCornerRadius,
          KY = QY.cornerIsExternal,
          eY = QY.startAngle,
          DY = QY.endAngle,
          GY = QY.className;
        if (pY < VY || eY === DY) return null;
        var AY, LY = (0, HY.d)("recharts-sector", GY),
          mY = pY - VY,
          PY = (0, BY.q)(fY, mY, 0, !0);
        return AY = PY > 0 && Math.abs(eY - DY) < 360 ? function(YY) {
          var QY = YY.cx,
            bY = YY.cy,
            lY = YY.innerRadius,
            HY = YY.outerRadius,
            vY = YY.cornerRadius,
            qY = YY.forceCornerRadius,
            VY = YY.cornerIsExternal,
            yY = YY.startAngle,
            pY = YY.endAngle,
            ZY = (0, BY.F)(pY - yY),
            fY = CY({
              cx: QY,
              cy: bY,
              radius: HY,
              angle: yY,
              sign: ZY,
              cornerRadius: vY,
              cornerIsExternal: VY
            }),
            FY = fY.circleTangency,
            xY = fY.lineTangency,
            KY = fY.QZ,
            eY = CY({
              cx: QY,
              cy: bY,
              radius: HY,
              angle: pY,
              sign: -ZY,
              cornerRadius: vY,
              cornerIsExternal: VY
            }),
            DY = eY.circleTangency,
            GY = eY.lineTangency,
            AY = eY.QZ,
            LY = VY ? Math.abs(yY - pY) : Math.abs(yY - pY) - KY - AY;
          if (LY < 0) return qY ? "M ".concat(xY.x, ",").concat(xY.y, "\n        a").concat(vY, ",").concat(vY, ",0,0,1,").concat(2 * vY, ",0\n        a").concat(vY, ",").concat(vY, ",0,0,1,").concat(2 * -vY, ",0\n      ") : oY({
            cx: QY,
            cy: bY,
            innerRadius: lY,
            outerRadius: HY,
            startAngle: yY,
            endAngle: pY
          });
          var mY = "M ".concat(xY.x, ",").concat(xY.y, "\n    A").concat(vY, ",").concat(vY, ",0,0,").concat(+(ZY < 0), ",").concat(FY.x, ",").concat(FY.y, "\n    A").concat(HY, ",").concat(HY, ",0,").concat(+(LY > 180), ",").concat(+(ZY < 0), ",").concat(DY.x, ",").concat(DY.y, "\n    A").concat(vY, ",").concat(vY, ",0,0,").concat(+(ZY < 0), ",").concat(GY.x, ",").concat(GY.y, "\n  ");
          if (lY > 0) {
            var PY = CY({
                cx: QY,
                cy: bY,
                radius: lY,
                angle: yY,
                sign: ZY,
                isExternal: !0,
                cornerRadius: vY,
                cornerIsExternal: VY
              }),
              rY = PY.circleTangency,
              jY = PY.lineTangency,
              cY = PY.QZ,
              hY = CY({
                cx: QY,
                cy: bY,
                radius: lY,
                angle: pY,
                sign: -ZY,
                isExternal: !0,
                cornerRadius: vY,
                cornerIsExternal: VY
              }),
              wY = hY.circleTangency,
              dY = hY.lineTangency,
              gY = hY.QZ,
              zY = VY ? Math.abs(yY - pY) : Math.abs(yY - pY) - cY - gY;
            if (zY < 0 && 0 === vY) return "".concat(mY, "L").concat(QY, ",").concat(bY, "Z");
            mY += "L".concat(dY.x, ",").concat(dY.y, "\n      A").concat(vY, ",").concat(vY, ",0,0,").concat(+(ZY < 0), ",").concat(wY.x, ",").concat(wY.y, "\n      A").concat(lY, ",").concat(lY, ",0,").concat(+(zY > 180), ",").concat(+(ZY > 0), ",").concat(rY.x, ",").concat(rY.y, "\n      A").concat(vY, ",").concat(vY, ",0,0,").concat(+(ZY < 0), ",").concat(jY.x, ",").concat(jY.y, "Z")
          } else mY += "L".concat(QY, ",").concat(bY, "Z");
          return mY
        }({
          cx: bY,
          cy: qY,
          innerRadius: VY,
          outerRadius: pY,
          cornerRadius: Math.min(PY, mY / 2),
          forceCornerRadius: xY,
          cornerIsExternal: KY,
          startAngle: eY,
          endAngle: DY
        }) : oY({
          cx: bY,
          cy: qY,
          innerRadius: VY,
          outerRadius: pY,
          startAngle: eY,
          endAngle: DY
        }), lY.createElement("path", yY({}, (0, vY.e)(QY, !0), {
          className: LY,
          d: AY,
          role: "img"
        }))
      }
  },
  8750: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => IY
    });
    var lY = bY(64),
      HY = bY(8755),
      vY = bY.n(HY);
    Math.abs, Math.atan2;
    const qY = Math.cos,
      BY = (Math.max, Math.min, Math.sin),
      VY = Math.sqrt,
      yY = Math.PI,
      pY = 2 * yY;
    const ZY = {
        draw(YY, QY) {
          const bY = VY(QY / yY);
          YY.moveTo(bY, 0), YY.arc(0, 0, bY, 0, pY)
        }
      },
      fY = {
        draw(YY, QY) {
          const bY = VY(QY / 5) / 2;
          YY.moveTo(-3 * bY, -bY), YY.lineTo(-bY, -bY), YY.lineTo(-bY, -3 * bY), YY.lineTo(bY, -3 * bY), YY.lineTo(bY, -bY), YY.lineTo(3 * bY, -bY), YY.lineTo(3 * bY, bY), YY.lineTo(bY, bY), YY.lineTo(bY, 3 * bY), YY.lineTo(-bY, 3 * bY), YY.lineTo(-bY, bY), YY.lineTo(-3 * bY, bY), YY.closePath()
        }
      },
      CY = VY(1 / 3),
      oY = 2 * CY,
      FY = {
        draw(YY, QY) {
          const bY = VY(QY / oY),
            lY = bY * CY;
          YY.moveTo(0, -bY), YY.lineTo(lY, 0), YY.lineTo(0, bY), YY.lineTo(-lY, 0), YY.closePath()
        }
      },
      xY = {
        draw(YY, QY) {
          const bY = VY(QY),
            lY = -bY / 2;
          YY.rect(lY, lY, bY, bY)
        }
      },
      KY = BY(yY / 10) / BY(7 * yY / 10),
      eY = BY(pY / 10) * KY,
      DY = -qY(pY / 10) * KY,
      GY = {
        draw(YY, QY) {
          const bY = VY(.8908130915292852 * QY),
            lY = eY * bY,
            HY = DY * bY;
          YY.moveTo(0, -bY), YY.lineTo(lY, HY);
          for (let vY = 1; vY < 5; ++vY) {
            const QY = pY * vY / 5,
              VY = qY(QY),
              yY = BY(QY);
            YY.lineTo(yY * bY, -VY * bY), YY.lineTo(VY * lY - yY * HY, yY * lY + VY * HY)
          }
          YY.closePath()
        }
      },
      AY = VY(3),
      LY = {
        draw(YY, QY) {
          const bY = -VY(QY / (3 * AY));
          YY.moveTo(0, 2 * bY), YY.lineTo(-AY * bY, -bY), YY.lineTo(AY * bY, -bY), YY.closePath()
        }
      },
      mY = -.5,
      PY = VY(3) / 2,
      rY = 1 / VY(12),
      jY = 3 * (rY / 2 + 1),
      cY = {
        draw(YY, QY) {
          const bY = VY(QY / jY),
            lY = bY / 2,
            HY = bY * rY,
            vY = lY,
            qY = bY * rY + bY,
            BY = -vY,
            yY = qY;
          YY.moveTo(lY, HY), YY.lineTo(vY, qY), YY.lineTo(BY, yY), YY.lineTo(mY * lY - PY * HY, PY * lY + mY * HY), YY.lineTo(mY * vY - PY * qY, PY * vY + mY * qY), YY.lineTo(mY * BY - PY * yY, PY * BY + mY * yY), YY.lineTo(mY * lY + PY * HY, mY * HY - PY * lY), YY.lineTo(mY * vY + PY * qY, mY * qY - PY * vY), YY.lineTo(mY * BY + PY * yY, mY * yY - PY * BY), YY.closePath()
        }
      };
    var hY = bY(8810),
      wY = bY(8815);
    VY(3), VY(3);
    var dY = bY(7714),
      gY = bY(8076);

    function zY(YY) {
      return zY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, zY(YY)
    }
    var iY = ["type", "size", "sizeType"];

    function uY() {
      return uY = Object.assign ? Object.assign.bind() : function(YY) {
        for (var QY = 1; QY < arguments.length; QY++) {
          var bY = arguments[QY];
          for (var lY in bY) Object.prototype.hasOwnProperty.call(bY, lY) && (YY[lY] = bY[lY])
        }
        return YY
      }, uY.apply(this, arguments)
    }

    function OY(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function WY(YY) {
      for (var QY = 1; QY < arguments.length; QY++) {
        var bY = null != arguments[QY] ? arguments[QY] : {};
        QY % 2 ? OY(Object(bY), !0).forEach((function(QY) {
          tY(YY, QY, bY[QY])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : OY(Object(bY)).forEach((function(QY) {
          Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
        }))
      }
      return YY
    }

    function tY(YY, QY, bY) {
      return (QY = function(YY) {
        var QY = function(YY, QY) {
          if ("object" != zY(YY) || !YY) return YY;
          var bY = YY[Symbol.toPrimitive];
          if (void 0 !== bY) {
            var lY = bY.call(YY, QY || "default");
            if ("object" != zY(lY)) return lY;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === QY ? String : Number)(YY)
        }(YY, "string");
        return "symbol" == zY(QY) ? QY : QY + ""
      }(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }

    function EY(YY, QY) {
      if (null == YY) return {};
      var bY, lY, HY = function(YY, QY) {
        if (null == YY) return {};
        var bY = {};
        for (var lY in YY)
          if (Object.prototype.hasOwnProperty.call(YY, lY)) {
            if (QY.indexOf(lY) >= 0) continue;
            bY[lY] = YY[lY]
          } return bY
      }(YY, QY);
      if (Object.getOwnPropertySymbols) {
        var vY = Object.getOwnPropertySymbols(YY);
        for (lY = 0; lY < vY.length; lY++) bY = vY[lY], QY.indexOf(bY) >= 0 || Object.prototype.propertyIsEnumerable.call(YY, bY) && (HY[bY] = YY[bY])
      }
      return HY
    }
    var UY = {
        symbolCircle: ZY,
        symbolCross: fY,
        symbolDiamond: FY,
        symbolSquare: xY,
        symbolStar: GY,
        symbolTriangle: LY,
        symbolWye: cY
      },
      NY = Math.PI / 180,
      IY = function(YY) {
        var QY = YY.type,
          bY = void 0 === QY ? "circle" : QY,
          HY = YY.size,
          qY = void 0 === HY ? 64 : HY,
          BY = YY.sizeType,
          VY = void 0 === BY ? "area" : BY,
          yY = WY(WY({}, EY(YY, iY)), {}, {
            type: bY,
            size: qY,
            sizeType: VY
          }),
          pY = yY.className,
          fY = yY.cx,
          CY = yY.cy,
          oY = (0, gY.e)(yY, !0);
        return fY === +fY && CY === +CY && qY === +qY ? lY.createElement("path", uY({}, oY, {
          className: (0, dY.d)("recharts-symbols", pY),
          transform: "translate(".concat(fY, ", ").concat(CY, ")"),
          d: function() {
            var YY = function(YY) {
                var QY = "symbol".concat(vY()(YY));
                return UY[QY] || ZY
              }(bY),
              QY = function(YY, QY) {
                let bY = null,
                  lY = (0, wY.b)(HY);

                function HY() {
                  let HY;
                  if (bY || (bY = HY = lY()), YY.apply(this, arguments).draw(bY, +QY.apply(this, arguments)), HY) return bY = null, HY + "" || null
                }
                return YY = "function" === typeof YY ? YY : (0, hY.d)(YY || ZY), QY = "function" === typeof QY ? QY : (0, hY.d)(void 0 === QY ? 64 : +QY), HY.type = function(QY) {
                  return arguments.length ? (YY = "function" === typeof QY ? QY : (0, hY.d)(QY), HY) : YY
                }, HY.size = function(YY) {
                  return arguments.length ? (QY = "function" === typeof YY ? YY : (0, hY.d)(+YY), HY) : QY
                }, HY.context = function(YY) {
                  return arguments.length ? (bY = null == YY ? null : YY, HY) : bY
                }, HY
              }().type(YY).size(function(YY, QY, bY) {
                if ("area" === QY) return YY;
                switch (bY) {
                  case "cross":
                    return 5 * YY * YY / 9;
                  case "diamond":
                    return .5 * YY * YY / Math.sqrt(3);
                  case "square":
                    return YY * YY;
                  case "star":
                    var lY = 18 * NY;
                    return 1.25 * YY * YY * (Math.tan(lY) - Math.tan(2 * lY) * Math.pow(Math.tan(lY), 2));
                  case "triangle":
                    return Math.sqrt(3) * YY * YY / 4;
                  case "wye":
                    return (21 - 10 * Math.sqrt(3)) * YY * YY / 8;
                  default:
                    return Math.PI * YY * YY / 4
                }
              }(qY, VY, bY));
            return QY()
          }()
        })) : null
      };
    IY.registerSymbol = function(YY, QY) {
      UY["symbol".concat(vY()(YY))] = QY
    }
  },
  9040: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => tY,
      g: () => MY,
      i: () => EY,
      m: () => UY,
      q: () => NY
    });
    var lY = bY(64),
      HY = bY(7912),
      vY = bY.n(HY),
      qY = bY(9048),
      BY = bY.n(qY),
      VY = bY(9057),
      yY = bY.n(VY),
      pY = bY(8912),
      ZY = bY.n(pY),
      fY = bY(8824),
      CY = bY(7714),
      oY = bY(8829),
      FY = bY(8076);

    function xY(YY) {
      return xY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, xY(YY)
    }

    function KY() {
      return KY = Object.assign ? Object.assign.bind() : function(YY) {
        for (var QY = 1; QY < arguments.length; QY++) {
          var bY = arguments[QY];
          for (var lY in bY) Object.prototype.hasOwnProperty.call(bY, lY) && (YY[lY] = bY[lY])
        }
        return YY
      }, KY.apply(this, arguments)
    }

    function eY(YY, QY) {
      return function(YY) {
        if (Array.isArray(YY)) return YY
      }(YY) || function(YY, QY) {
        var bY = null == YY ? null : "undefined" != typeof Symbol && YY[Symbol.iterator] || YY["@@iterator"];
        if (null != bY) {
          var lY, HY, vY, qY, BY = [],
            VY = !0,
            yY = !1;
          try {
            if (vY = (bY = bY.call(YY)).next, 0 === QY) {
              if (Object(bY) !== bY) return;
              VY = !1
            } else
              for (; !(VY = (lY = vY.call(bY)).done) && (BY.push(lY.value), BY.length !== QY); VY = !0);
          } catch (YY) {
            yY = !0, HY = YY
          } finally {
            try {
              if (!VY && null != bY.return && (qY = bY.return(), Object(qY) !== qY)) return
            } finally {
              if (yY) throw HY
            }
          }
          return BY
        }
      }(YY, QY) || function(YY, QY) {
        if (!YY) return;
        if ("string" === typeof YY) return DY(YY, QY);
        var bY = Object.prototype.toString.call(YY).slice(8, -1);
        "Object" === bY && YY.constructor && (bY = YY.constructor.name);
        if ("Map" === bY || "Set" === bY) return Array.from(YY);
        if ("Arguments" === bY || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(bY)) return DY(YY, QY)
      }(YY, QY) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function DY(YY, QY) {
      (null == QY || QY > YY.length) && (QY = YY.length);
      for (var bY = 0, lY = new Array(QY); bY < QY; bY++) lY[bY] = YY[bY];
      return lY
    }

    function GY(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function AY(YY) {
      for (var QY = 1; QY < arguments.length; QY++) {
        var bY = null != arguments[QY] ? arguments[QY] : {};
        QY % 2 ? GY(Object(bY), !0).forEach((function(QY) {
          LY(YY, QY, bY[QY])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : GY(Object(bY)).forEach((function(QY) {
          Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
        }))
      }
      return YY
    }

    function LY(YY, QY, bY) {
      return (QY = function(YY) {
        var QY = function(YY, QY) {
          if ("object" != xY(YY) || !YY) return YY;
          var bY = YY[Symbol.toPrimitive];
          if (void 0 !== bY) {
            var lY = bY.call(YY, QY || "default");
            if ("object" != xY(lY)) return lY;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === QY ? String : Number)(YY)
        }(YY, "string");
        return "symbol" == xY(QY) ? QY : QY + ""
      }(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }
    var mY = function(YY, QY, bY, lY, HY) {
        var vY, qY = bY - lY;
        return vY = "M ".concat(YY, ",").concat(QY), vY += "L ".concat(YY + bY, ",").concat(QY), vY += "L ".concat(YY + bY - qY / 2, ",").concat(QY + HY), vY += "L ".concat(YY + bY - qY / 2 - lY, ",").concat(QY + HY), vY += "L ".concat(YY, ",").concat(QY, " Z")
      },
      PY = {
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
      rY = function(YY) {
        var QY = AY(AY({}, PY), YY),
          bY = (0, lY.useRef)(),
          HY = eY((0, lY.useState)(-1), 2),
          vY = HY[0],
          qY = HY[1];
        (0, lY.useEffect)((function() {
          if (bY.current && bY.current.getTotalLength) try {
            var YY = bY.current.getTotalLength();
            YY && qY(YY)
          } catch (QY) {}
        }), []);
        var BY = QY.x,
          VY = QY.y,
          yY = QY.upperWidth,
          pY = QY.lowerWidth,
          ZY = QY.height,
          fY = QY.className,
          xY = QY.animationEasing,
          DY = QY.animationDuration,
          GY = QY.animationBegin,
          LY = QY.isUpdateAnimationActive;
        if (BY !== +BY || VY !== +VY || yY !== +yY || pY !== +pY || ZY !== +ZY || 0 === yY && 0 === pY || 0 === ZY) return null;
        var rY = (0, CY.d)("recharts-trapezoid", fY);
        return LY ? lY.createElement(oY.b, {
          canBegin: vY > 0,
          from: {
            upperWidth: 0,
            lowerWidth: 0,
            height: ZY,
            x: BY,
            y: VY
          },
          to: {
            upperWidth: yY,
            lowerWidth: pY,
            height: ZY,
            x: BY,
            y: VY
          },
          duration: DY,
          animationEasing: xY,
          isActive: LY
        }, (function(YY) {
          var HY = YY.upperWidth,
            qY = YY.lowerWidth,
            BY = YY.height,
            VY = YY.x,
            yY = YY.y;
          return lY.createElement(oY.b, {
            canBegin: vY > 0,
            from: "0px ".concat(-1 === vY ? 1 : vY, "px"),
            to: "".concat(vY, "px 0px"),
            attributeName: "strokeDasharray",
            CZ: GY,
            duration: DY,
            easing: xY
          }, lY.createElement("path", KY({}, (0, FY.e)(QY, !0), {
            className: rY,
            d: mY(VY, yY, HY, qY, BY),
            ref: bY
          })))
        })) : lY.createElement("g", null, lY.createElement("path", KY({}, (0, FY.e)(QY, !0), {
          className: rY,
          d: mY(BY, VY, yY, pY, ZY)
        })))
      },
      jY = bY(9061),
      cY = bY(8650),
      hY = bY(8750),
      wY = ["option", "shapeType", "propTransformer", "activeClassName", "isActive"];

    function dY(YY) {
      return dY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, dY(YY)
    }

    function gY(YY, QY) {
      if (null == YY) return {};
      var bY, lY, HY = function(YY, QY) {
        if (null == YY) return {};
        var bY = {};
        for (var lY in YY)
          if (Object.prototype.hasOwnProperty.call(YY, lY)) {
            if (QY.indexOf(lY) >= 0) continue;
            bY[lY] = YY[lY]
          } return bY
      }(YY, QY);
      if (Object.getOwnPropertySymbols) {
        var vY = Object.getOwnPropertySymbols(YY);
        for (lY = 0; lY < vY.length; lY++) bY = vY[lY], QY.indexOf(bY) >= 0 || Object.prototype.propertyIsEnumerable.call(YY, bY) && (HY[bY] = YY[bY])
      }
      return HY
    }

    function zY(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function iY(YY) {
      for (var QY = 1; QY < arguments.length; QY++) {
        var bY = null != arguments[QY] ? arguments[QY] : {};
        QY % 2 ? zY(Object(bY), !0).forEach((function(QY) {
          uY(YY, QY, bY[QY])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : zY(Object(bY)).forEach((function(QY) {
          Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
        }))
      }
      return YY
    }

    function uY(YY, QY, bY) {
      return (QY = function(YY) {
        var QY = function(YY, QY) {
          if ("object" != dY(YY) || !YY) return YY;
          var bY = YY[Symbol.toPrimitive];
          if (void 0 !== bY) {
            var lY = bY.call(YY, QY || "default");
            if ("object" != dY(lY)) return lY;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === QY ? String : Number)(YY)
        }(YY, "string");
        return "symbol" == dY(QY) ? QY : QY + ""
      }(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }

    function OY(YY, QY) {
      return iY(iY({}, QY), YY)
    }

    function WY(YY) {
      var QY = YY.shapeType,
        bY = YY.elementProps;
      switch (QY) {
        case "rectangle":
          return lY.createElement(fY.b, bY);
        case "trapezoid":
          return lY.createElement(rY, bY);
        case "sector":
          return lY.createElement(jY.d, bY);
        case "symbols":
          if (function(YY) {
              return "symbols" === YY
            }(QY)) return lY.createElement(hY.e, bY);
          break;
        default:
          return null
      }
    }

    function tY(YY) {
      var QY, bY = YY.option,
        HY = YY.shapeType,
        qY = YY.propTransformer,
        VY = void 0 === qY ? OY : qY,
        pY = YY.activeClassName,
        ZY = void 0 === pY ? "recharts-active-shape" : pY,
        fY = YY.isActive,
        CY = gY(YY, wY);
      if ((0, lY.isValidElement)(bY)) QY = (0, lY.cloneElement)(bY, iY(iY({}, CY), function(YY) {
        return (0, lY.isValidElement)(YY) ? YY.props : YY
      }(bY)));
      else if (vY()(bY)) QY = bY(CY);
      else if (BY()(bY) && !yY()(bY)) {
        var oY = VY(bY, CY);
        QY = lY.createElement(WY, {
          shapeType: HY,
          elementProps: oY
        })
      } else {
        var FY = CY;
        QY = lY.createElement(WY, {
          shapeType: HY,
          elementProps: FY
        })
      }
      return fY ? lY.createElement(cY.c, {
        className: ZY
      }, QY) : QY
    }

    function EY(YY, QY) {
      return null != QY && "trapezoids" in YY.props
    }

    function UY(YY, QY) {
      return null != QY && "sectors" in YY.props
    }

    function NY(YY, QY) {
      return null != QY && "points" in YY.props
    }

    function IY(YY, QY) {
      var bY, lY, HY = YY.x === (null === QY || void 0 === QY || null === (bY = QY.labelViewBox) || void 0 === bY ? void 0 : bY.x) || YY.x === QY.x,
        vY = YY.y === (null === QY || void 0 === QY || null === (lY = QY.labelViewBox) || void 0 === lY ? void 0 : lY.y) || YY.y === QY.y;
      return HY && vY
    }

    function sY(YY, QY) {
      var bY = YY.endAngle === QY.endAngle,
        lY = YY.startAngle === QY.startAngle;
      return bY && lY
    }

    function nY(YY, QY) {
      var bY = YY.x === QY.x,
        lY = YY.y === QY.y,
        HY = YY.z === QY.z;
      return bY && lY && HY
    }

    function MY(YY) {
      var QY = YY.activeTooltipItem,
        bY = YY.graphicalItem,
        lY = YY.itemData,
        HY = function(YY, QY) {
          var bY;
          return EY(YY, QY) ? bY = "trapezoids" : UY(YY, QY) ? bY = "sectors" : NY(YY, QY) && (bY = "points"), bY
        }(bY, QY),
        vY = function(YY, QY) {
          var bY, lY;
          return EY(YY, QY) ? null === (bY = QY.tooltipPayload) || void 0 === bY || null === (bY = bY[0]) || void 0 === bY || null === (bY = bY.payload) || void 0 === bY ? void 0 : bY.payload : UY(YY, QY) ? null === (lY = QY.tooltipPayload) || void 0 === lY || null === (lY = lY[0]) || void 0 === lY || null === (lY = lY.payload) || void 0 === lY ? void 0 : lY.payload : NY(YY, QY) ? QY.payload : {}
        }(bY, QY),
        qY = lY.filter((function(YY, lY) {
          var qY = ZY()(vY, YY),
            BY = bY.props[HY].filter((function(YY) {
              var lY = function(YY, QY) {
                var bY;
                return EY(YY, QY) ? bY = IY : UY(YY, QY) ? bY = sY : NY(YY, QY) && (bY = nY), bY
              }(bY, QY);
              return lY(YY, QY)
            })),
            VY = bY.props[HY].indexOf(BY[BY.length - 1]);
          return qY && lY === VY
        }));
      return lY.indexOf(qY[qY.length - 1])
    }
  },
  8960: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => AY,
      e: () => KY,
      f: () => LY,
      h: () => DY,
      k: () => eY
    });
    var lY = bY(8967),
      HY = bY.n(lY),
      vY = bY(8982),
      qY = bY.n(vY),
      BY = bY(8842),
      VY = bY(8076),
      yY = bY(7801),
      pY = bY(9007);

    function ZY(YY) {
      return ZY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, ZY(YY)
    }

    function fY(YY, QY) {
      for (var bY = 0; bY < QY.length; bY++) {
        var lY = QY[bY];
        lY.enumerable = lY.enumerable || !1, lY.configurable = !0, "value" in lY && (lY.writable = !0), Object.defineProperty(YY, xY(lY.key), lY)
      }
    }

    function CY(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function oY(YY) {
      for (var QY = 1; QY < arguments.length; QY++) {
        var bY = null != arguments[QY] ? arguments[QY] : {};
        QY % 2 ? CY(Object(bY), !0).forEach((function(QY) {
          FY(YY, QY, bY[QY])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : CY(Object(bY)).forEach((function(QY) {
          Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
        }))
      }
      return YY
    }

    function FY(YY, QY, bY) {
      return (QY = xY(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }

    function xY(YY) {
      var QY = function(YY, QY) {
        if ("object" != ZY(YY) || !YY) return YY;
        var bY = YY[Symbol.toPrimitive];
        if (void 0 !== bY) {
          var lY = bY.call(YY, QY || "default");
          if ("object" != ZY(lY)) return lY;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === QY ? String : Number)(YY)
      }(YY, "string");
      return "symbol" == ZY(QY) ? QY : QY + ""
    }
    var KY = function(YY, QY, bY, lY, HY) {
        var vY = YY.width,
          qY = YY.height,
          ZY = YY.layout,
          fY = YY.children,
          CY = Object.keys(QY),
          xY = {
            left: bY.left,
            leftMirror: bY.left,
            right: vY - bY.right,
            rightMirror: vY - bY.right,
            top: bY.top,
            topMirror: bY.top,
            bottom: qY - bY.bottom,
            bottomMirror: qY - bY.bottom
          },
          KY = !!(0, VY.i)(fY, pY.b);
        return CY.reduce((function(vY, qY) {
          var VY, pY, fY, CY, eY, DY = QY[qY],
            GY = DY.orientation,
            AY = DY.domain,
            LY = DY.padding,
            mY = void 0 === LY ? {} : LY,
            PY = DY.mirror,
            rY = DY.reversed,
            jY = "".concat(GY).concat(PY ? "Mirror" : "");
          if ("number" === DY.type && ("gap" === DY.padding || "no-gap" === DY.padding)) {
            var cY = AY[1] - AY[0],
              hY = 1 / 0,
              wY = DY.categoricalDomain.sort(yY.e);
            if (wY.forEach((function(YY, QY) {
                QY > 0 && (hY = Math.min((YY || 0) - (wY[QY - 1] || 0), hY))
              })), Number.isFinite(hY)) {
              var dY = hY / cY,
                gY = "vertical" === DY.layout ? bY.height : bY.width;
              if ("gap" === DY.padding && (VY = dY * gY / 2), "no-gap" === DY.padding) {
                var zY = (0, yY.q)(YY.barCategoryGap, dY * gY),
                  iY = dY * gY / 2;
                VY = iY - zY - (iY - zY) / gY * zY
              }
            }
          }
          pY = "xAxis" === lY ? [bY.left + (mY.left || 0) + (VY || 0), bY.left + bY.width - (mY.right || 0) - (VY || 0)] : "yAxis" === lY ? "horizontal" === ZY ? [bY.top + bY.height - (mY.bottom || 0), bY.top + (mY.top || 0)] : [bY.top + (mY.top || 0) + (VY || 0), bY.top + bY.height - (mY.bottom || 0) - (VY || 0)] : DY.range, rY && (pY = [pY[1], pY[0]]);
          var uY = (0, BY.jb)(DY, HY, KY),
            OY = uY.scale,
            WY = uY.realScaleType;
          OY.domain(AY).range(pY), (0, BY.f)(OY);
          var tY = (0, BY.W)(OY, oY(oY({}, DY), {}, {
            realScaleType: WY
          }));
          "xAxis" === lY ? (eY = "top" === GY && !PY || "bottom" === GY && PY, fY = bY.left, CY = xY[jY] - eY * DY.height) : "yAxis" === lY && (eY = "left" === GY && !PY || "right" === GY && PY, fY = xY[jY] - eY * DY.width, CY = bY.top);
          var EY = oY(oY(oY({}, DY), tY), {}, {
            realScaleType: WY,
            x: fY,
            y: CY,
            scale: OY,
            width: "xAxis" === lY ? bY.width : DY.width,
            height: "yAxis" === lY ? bY.height : DY.height
          });
          return EY.bandSize = (0, BY.m)(EY, tY), DY.hide || "xAxis" !== lY ? DY.hide || (xY[jY] += (eY ? -1 : 1) * EY.width) : xY[jY] += (eY ? -1 : 1) * EY.height, oY(oY({}, vY), {}, FY({}, qY, EY))
        }), {})
      },
      eY = function(YY, QY) {
        var bY = YY.x,
          lY = YY.y,
          HY = QY.x,
          vY = QY.y;
        return {
          x: Math.min(bY, HY),
          y: Math.min(lY, vY),
          width: Math.abs(HY - bY),
          height: Math.abs(vY - lY)
        }
      },
      DY = function(YY) {
        var QY = YY.x1,
          bY = YY.y1,
          lY = YY.x2,
          HY = YY.y2;
        return eY({
          x: QY,
          y: bY
        }, {
          x: lY,
          y: HY
        })
      },
      GY = function() {
        function YY(QY) {
          ! function(YY, QY) {
            if (!(YY instanceof QY)) throw new TypeError("Cannot call a class as a function")
          }(this, YY), this.scale = QY
        }
        return QY = YY, bY = [{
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
          value: function(YY) {
            var QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              bY = QY.bandAware,
              lY = QY.position;
            if (void 0 !== YY) {
              if (lY) switch (lY) {
                case "start":
                default:
                  return this.scale(YY);
                case "middle":
                  var HY = this.bandwidth ? this.bandwidth() / 2 : 0;
                  return this.scale(YY) + HY;
                case "end":
                  var vY = this.bandwidth ? this.bandwidth() : 0;
                  return this.scale(YY) + vY
              }
              if (bY) {
                var qY = this.bandwidth ? this.bandwidth() / 2 : 0;
                return this.scale(YY) + qY
              }
              return this.scale(YY)
            }
          }
        }, {
          key: "isInRange",
          value: function(YY) {
            var QY = this.range(),
              bY = QY[0],
              lY = QY[QY.length - 1];
            return bY <= lY ? YY >= bY && YY <= lY : YY >= lY && YY <= bY
          }
        }], lY = [{
          key: "create",
          value: function(QY) {
            return new YY(QY)
          }
        }], bY && fY(QY.prototype, bY), lY && fY(QY, lY), Object.defineProperty(QY, "prototype", {
          writable: !1
        }), QY;
        var QY, bY, lY
      }();
    FY(GY, "EPS", 1e-4);
    var AY = function(YY) {
      var QY = Object.keys(YY).reduce((function(QY, bY) {
        return oY(oY({}, QY), {}, FY({}, bY, GY.create(YY[bY])))
      }), {});
      return oY(oY({}, QY), {}, {
        apply: function(YY) {
          var bY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            lY = bY.bandAware,
            vY = bY.position;
          return HY()(YY, (function(YY, bY) {
            return QY[bY].apply(YY, {
              bandAware: lY,
              position: vY
            })
          }))
        },
        isInRange: function(YY) {
          return qY()(YY, (function(YY, bY) {
            return QY[bY].isInRange(YY)
          }))
        }
      })
    };
    var LY = function(YY) {
      var QY = YY.width,
        bY = YY.height,
        lY = function(YY) {
          return (YY % 180 + 180) % 180
        }(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0),
        HY = lY * Math.PI / 180,
        vY = Math.atan(bY / QY),
        qY = HY > vY && HY < Math.PI - vY ? bY / Math.sin(HY) : QY / Math.cos(HY);
      return Math.abs(qY)
    }
  },
  8842: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => gq,
      e: () => cq,
      f: () => sq,
      h: () => Uq,
      j: () => nq,
      m: () => vB,
      q: () => dq,
      u: () => wq,
      w: () => kq,
      z: () => Jq,
      D: () => Sq,
      E: () => Wq,
      F: () => jq,
      G: () => uq,
      J: () => QB,
      M: () => hq,
      O: () => Tq,
      R: () => YB,
      S: () => tq,
      W: () => Rq,
      Y: () => BB,
      _: () => rq,
      $: () => Oq,
      cb: () => qB,
      gb: () => iq,
      jb: () => Nq,
      nb: () => HB,
      rb: () => Mq
    });
    var lY = {};
    bY.r(lY), bY.d(lY, {
      scaleBand: () => HY.e,
      scaleDiverging: () => Vv,
      scaleDivergingLog: () => yv,
      scaleDivergingPow: () => Zv,
      scaleDivergingSqrt: () => fv,
      scaleDivergingSymlog: () => pv,
      scaleIdentity: () => TQ,
      scaleImplicit: () => yb.g,
      scaleLinear: () => XQ,
      scaleLog: () => Hb,
      scaleOrdinal: () => yb.e,
      scalePoint: () => HY.g,
      scalePow: () => ob,
      scaleQuantile: () => jb,
      scaleQuantize: () => cb,
      scaleRadial: () => Kb,
      scaleSequential: () => Qv,
      scaleSequentialLog: () => bv,
      scaleSequentialPow: () => Hv,
      scaleSequentialQuantile: () => qv,
      scaleSequentialSqrt: () => vv,
      scaleSequentialSymlog: () => lv,
      scaleSqrt: () => Fb,
      scaleSymlog: () => Vb,
      scaleThreshold: () => hb,
      scaleTime: () => SH,
      scaleUtc: () => JH,
      tickFormat: () => MQ
    });
    var HY = bY(8851);
    const vY = Math.sqrt(50),
      qY = Math.sqrt(10),
      BY = Math.sqrt(2);

    function VY(YY, QY, bY) {
      const lY = (QY - YY) / Math.max(0, bY),
        HY = Math.floor(Math.log10(lY)),
        yY = lY / Math.pow(10, HY),
        pY = yY >= vY ? 10 : yY >= qY ? 5 : yY >= BY ? 2 : 1;
      let ZY, fY, CY;
      return HY < 0 ? (CY = Math.pow(10, -HY) / pY, ZY = Math.round(YY * CY), fY = Math.round(QY * CY), ZY / CY < YY && ++ZY, fY / CY > QY && --fY, CY = -CY) : (CY = Math.pow(10, HY) * pY, ZY = Math.round(YY / CY), fY = Math.round(QY / CY), ZY * CY < YY && ++ZY, fY * CY > QY && --fY), fY < ZY && .5 <= bY && bY < 2 ? VY(YY, QY, 2 * bY) : [ZY, fY, CY]
    }

    function yY(YY, QY, bY) {
      if (!((bY = +bY) > 0)) return [];
      if ((YY = +YY) === (QY = +QY)) return [YY];
      const lY = QY < YY,
        [HY, vY, qY] = lY ? VY(QY, YY, bY) : VY(YY, QY, bY);
      if (!(vY >= HY)) return [];
      const BY = vY - HY + 1,
        yY = new Array(BY);
      if (lY)
        if (qY < 0)
          for (let VY = 0; VY < BY; ++VY) yY[VY] = (vY - VY) / -qY;
        else
          for (let VY = 0; VY < BY; ++VY) yY[VY] = (vY - VY) * qY;
      else if (qY < 0)
        for (let VY = 0; VY < BY; ++VY) yY[VY] = (HY + VY) / -qY;
      else
        for (let VY = 0; VY < BY; ++VY) yY[VY] = (HY + VY) * qY;
      return yY
    }

    function pY(YY, QY, bY) {
      return VY(YY = +YY, QY = +QY, bY = +bY)[2]
    }

    function ZY(YY, QY, bY) {
      bY = +bY;
      const lY = (QY = +QY) < (YY = +YY),
        HY = lY ? pY(QY, YY, bY) : pY(YY, QY, bY);
      return (lY ? -1 : 1) * (HY < 0 ? 1 / -HY : HY)
    }

    function fY(YY, QY) {
      return null == YY || null == QY ? NaN : YY < QY ? -1 : YY > QY ? 1 : YY >= QY ? 0 : NaN
    }

    function CY(YY, QY) {
      return null == YY || null == QY ? NaN : QY < YY ? -1 : QY > YY ? 1 : QY >= YY ? 0 : NaN
    }

    function oY(YY) {
      let QY, bY, lY;

      function HY(YY, lY) {
        let HY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          vY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : YY.length;
        if (HY < vY) {
          if (0 !== QY(lY, lY)) return vY;
          do {
            const QY = HY + vY >>> 1;
            bY(YY[QY], lY) < 0 ? HY = QY + 1 : vY = QY
          } while (HY < vY)
        }
        return HY
      }
      return 2 !== YY.length ? (QY = fY, bY = (QY, bY) => fY(YY(QY), bY), lY = (QY, bY) => YY(QY) - bY) : (QY = YY === fY || YY === CY ? YY : FY, bY = YY, lY = YY), {
        left: HY,
        center: function(YY, QY) {
          let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
          const vY = HY(YY, QY, bY, (arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : YY.length) - 1);
          return vY > bY && lY(YY[vY - 1], QY) > -lY(YY[vY], QY) ? vY - 1 : vY
        },
        right: function(YY, lY) {
          let HY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            vY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : YY.length;
          if (HY < vY) {
            if (0 !== QY(lY, lY)) return vY;
            do {
              const QY = HY + vY >>> 1;
              bY(YY[QY], lY) <= 0 ? HY = QY + 1 : vY = QY
            } while (HY < vY)
          }
          return HY
        }
      }
    }

    function FY() {
      return 0
    }

    function xY(YY) {
      return null === YY ? NaN : +YY
    }
    const KY = oY(fY),
      eY = KY.right,
      DY = (KY.left, oY(xY).center, eY);

    function GY(YY, QY, bY) {
      YY.prototype = QY.prototype = bY, bY.constructor = YY
    }

    function AY(YY, QY) {
      var bY = Object.create(YY.prototype);
      for (var lY in QY) bY[lY] = QY[lY];
      return bY
    }

    function LY() {}
    var mY = .7,
      PY = 1 / mY,
      rY = "\\s*([+-]?\\d+)\\s*",
      jY = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",
      cY = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",
      hY = /^#([0-9a-f]{3,8})$/,
      wY = new RegExp(`^rgb\\(${rY},${rY},${rY}\\)$`),
      dY = new RegExp(`^rgb\\(${cY},${cY},${cY}\\)$`),
      gY = new RegExp(`^rgba\\(${rY},${rY},${rY},${jY}\\)$`),
      zY = new RegExp(`^rgba\\(${cY},${cY},${cY},${jY}\\)$`),
      iY = new RegExp(`^hsl\\(${jY},${cY},${cY}\\)$`),
      uY = new RegExp(`^hsla\\(${jY},${cY},${cY},${jY}\\)$`),
      OY = {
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

    function WY() {
      return this.rgb().formatHex()
    }

    function tY() {
      return this.rgb().formatRgb()
    }

    function EY(YY) {
      var QY, bY;
      return YY = (YY + "").trim().toLowerCase(), (QY = hY.exec(YY)) ? (bY = QY[1].length, QY = parseInt(QY[1], 16), 6 === bY ? UY(QY) : 3 === bY ? new sY(QY >> 8 & 15 | QY >> 4 & 240, QY >> 4 & 15 | 240 & QY, (15 & QY) << 4 | 15 & QY, 1) : 8 === bY ? NY(QY >> 24 & 255, QY >> 16 & 255, QY >> 8 & 255, (255 & QY) / 255) : 4 === bY ? NY(QY >> 12 & 15 | QY >> 8 & 240, QY >> 8 & 15 | QY >> 4 & 240, QY >> 4 & 15 | 240 & QY, ((15 & QY) << 4 | 15 & QY) / 255) : null) : (QY = wY.exec(YY)) ? new sY(QY[1], QY[2], QY[3], 1) : (QY = dY.exec(YY)) ? new sY(255 * QY[1] / 100, 255 * QY[2] / 100, 255 * QY[3] / 100, 1) : (QY = gY.exec(YY)) ? NY(QY[1], QY[2], QY[3], QY[4]) : (QY = zY.exec(YY)) ? NY(255 * QY[1] / 100, 255 * QY[2] / 100, 255 * QY[3] / 100, QY[4]) : (QY = iY.exec(YY)) ? RY(QY[1], QY[2] / 100, QY[3] / 100, 1) : (QY = uY.exec(YY)) ? RY(QY[1], QY[2] / 100, QY[3] / 100, QY[4]) : OY.hasOwnProperty(YY) ? UY(OY[YY]) : "transparent" === YY ? new sY(NaN, NaN, NaN, 0) : null
    }

    function UY(YY) {
      return new sY(YY >> 16 & 255, YY >> 8 & 255, 255 & YY, 1)
    }

    function NY(YY, QY, bY, lY) {
      return lY <= 0 && (YY = QY = bY = NaN), new sY(YY, QY, bY, lY)
    }

    function IY(YY, QY, bY, lY) {
      return 1 === arguments.length ? ((HY = YY) instanceof LY || (HY = EY(HY)), HY ? new sY((HY = HY.rgb()).r, HY.g, HY.b, HY.opacity) : new sY) : new sY(YY, QY, bY, null == lY ? 1 : lY);
      var HY
    }

    function sY(YY, QY, bY, lY) {
      this.r = +YY, this.g = +QY, this.b = +bY, this.opacity = +lY
    }

    function nY() {
      return `#${TY(this.r)}${TY(this.g)}${TY(this.b)}`
    }

    function MY() {
      const YY = aY(this.opacity);
      return `${1===YY?"rgb(":"rgba("}${XY(this.r)}, ${XY(this.g)}, ${XY(this.b)}${1===YY?")":`, ${YY})`}`
    }

    function aY(YY) {
      return isNaN(YY) ? 1 : Math.max(0, Math.min(1, YY))
    }

    function XY(YY) {
      return Math.max(0, Math.min(255, Math.round(YY) || 0))
    }

    function TY(YY) {
      return ((YY = XY(YY)) < 16 ? "0" : "") + YY.toString(16)
    }

    function RY(YY, QY, bY, lY) {
      return lY <= 0 ? YY = QY = bY = NaN : bY <= 0 || bY >= 1 ? YY = QY = NaN : QY <= 0 && (YY = NaN), new JY(YY, QY, bY, lY)
    }

    function SY(YY) {
      if (YY instanceof JY) return new JY(YY.h, YY.s, YY.l, YY.opacity);
      if (YY instanceof LY || (YY = EY(YY)), !YY) return new JY;
      if (YY instanceof JY) return YY;
      var QY = (YY = YY.rgb()).r / 255,
        bY = YY.g / 255,
        lY = YY.b / 255,
        HY = Math.min(QY, bY, lY),
        vY = Math.max(QY, bY, lY),
        qY = NaN,
        BY = vY - HY,
        VY = (vY + HY) / 2;
      return BY ? (qY = QY === vY ? (bY - lY) / BY + 6 * (bY < lY) : bY === vY ? (lY - QY) / BY + 2 : (QY - bY) / BY + 4, BY /= VY < .5 ? vY + HY : 2 - vY - HY, qY *= 60) : BY = VY > 0 && VY < 1 ? 0 : qY, new JY(qY, BY, VY, YY.opacity)
    }

    function JY(YY, QY, bY, lY) {
      this.h = +YY, this.s = +QY, this.l = +bY, this.opacity = +lY
    }

    function kY(YY) {
      return (YY = (YY || 0) % 360) < 0 ? YY + 360 : YY
    }

    function YQ(YY) {
      return Math.max(0, Math.min(1, YY || 0))
    }

    function QQ(YY, QY, bY) {
      return 255 * (YY < 60 ? QY + (bY - QY) * YY / 60 : YY < 180 ? bY : YY < 240 ? QY + (bY - QY) * (240 - YY) / 60 : QY)
    }

    function bQ(YY, QY, bY, lY, HY) {
      var vY = YY * YY,
        qY = vY * YY;
      return ((1 - 3 * YY + 3 * vY - qY) * QY + (4 - 6 * vY + 3 * qY) * bY + (1 + 3 * YY + 3 * vY - 3 * qY) * lY + qY * HY) / 6
    }
    GY(LY, EY, {
      copy(YY) {
        return Object.assign(new this.constructor, this, YY)
      },
      displayable() {
        return this.rgb().displayable()
      },
      hex: WY,
      formatHex: WY,
      formatHex8: function() {
        return this.rgb().formatHex8()
      },
      formatHsl: function() {
        return SY(this).formatHsl()
      },
      formatRgb: tY,
      toString: tY
    }), GY(sY, IY, AY(LY, {
      brighter(YY) {
        return YY = null == YY ? PY : Math.pow(PY, YY), new sY(this.r * YY, this.g * YY, this.b * YY, this.opacity)
      },
      darker(YY) {
        return YY = null == YY ? mY : Math.pow(mY, YY), new sY(this.r * YY, this.g * YY, this.b * YY, this.opacity)
      },
      rgb() {
        return this
      },
      clamp() {
        return new sY(XY(this.r), XY(this.g), XY(this.b), aY(this.opacity))
      },
      displayable() {
        return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1
      },
      hex: nY,
      formatHex: nY,
      formatHex8: function() {
        return `#${TY(this.r)}${TY(this.g)}${TY(this.b)}${TY(255*(isNaN(this.opacity)?1:this.opacity))}`
      },
      formatRgb: MY,
      toString: MY
    })), GY(JY, (function(YY, QY, bY, lY) {
      return 1 === arguments.length ? SY(YY) : new JY(YY, QY, bY, null == lY ? 1 : lY)
    }), AY(LY, {
      brighter(YY) {
        return YY = null == YY ? PY : Math.pow(PY, YY), new JY(this.h, this.s, this.l * YY, this.opacity)
      },
      darker(YY) {
        return YY = null == YY ? mY : Math.pow(mY, YY), new JY(this.h, this.s, this.l * YY, this.opacity)
      },
      rgb() {
        var YY = this.h % 360 + 360 * (this.h < 0),
          QY = isNaN(YY) || isNaN(this.s) ? 0 : this.s,
          bY = this.l,
          lY = bY + (bY < .5 ? bY : 1 - bY) * QY,
          HY = 2 * bY - lY;
        return new sY(QQ(YY >= 240 ? YY - 240 : YY + 120, HY, lY), QQ(YY, HY, lY), QQ(YY < 120 ? YY + 240 : YY - 120, HY, lY), this.opacity)
      },
      clamp() {
        return new JY(kY(this.h), YQ(this.s), YQ(this.l), aY(this.opacity))
      },
      displayable() {
        return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1
      },
      formatHsl() {
        const YY = aY(this.opacity);
        return `${1===YY?"hsl(":"hsla("}${kY(this.h)}, ${100*YQ(this.s)}%, ${100*YQ(this.l)}%${1===YY?")":`, ${YY})`}`
      }
    }));
    const lQ = YY => () => YY;

    function HQ(YY, QY) {
      return function(bY) {
        return YY + bY * QY
      }
    }

    function vQ(YY) {
      return 1 === (YY = +YY) ? qQ : function(QY, bY) {
        return bY - QY ? function(YY, QY, bY) {
          return YY = Math.pow(YY, bY), QY = Math.pow(QY, bY) - YY, bY = 1 / bY,
            function(lY) {
              return Math.pow(YY + lY * QY, bY)
            }
        }(QY, bY, YY) : lQ(isNaN(QY) ? bY : QY)
      }
    }

    function qQ(YY, QY) {
      var bY = QY - YY;
      return bY ? HQ(YY, bY) : lQ(isNaN(YY) ? QY : YY)
    }
    const BQ = function YY(QY) {
      var bY = vQ(QY);

      function lY(YY, QY) {
        var lY = bY((YY = IY(YY)).r, (QY = IY(QY)).r),
          HY = bY(YY.g, QY.g),
          vY = bY(YY.b, QY.b),
          qY = qQ(YY.opacity, QY.opacity);
        return function(QY) {
          return YY.r = lY(QY), YY.g = HY(QY), YY.b = vY(QY), YY.opacity = qY(QY), YY + ""
        }
      }
      return lY.gamma = YY, lY
    }(1);

    function VQ(YY) {
      return function(QY) {
        var bY, lY, HY = QY.length,
          vY = new Array(HY),
          qY = new Array(HY),
          BY = new Array(HY);
        for (bY = 0; bY < HY; ++bY) lY = IY(QY[bY]), vY[bY] = lY.r || 0, qY[bY] = lY.g || 0, BY[bY] = lY.b || 0;
        return vY = YY(vY), qY = YY(qY), BY = YY(BY), lY.opacity = 1,
          function(YY) {
            return lY.r = vY(YY), lY.g = qY(YY), lY.b = BY(YY), lY + ""
          }
      }
    }
    VQ((function(YY) {
      var QY = YY.length - 1;
      return function(bY) {
        var lY = bY <= 0 ? bY = 0 : bY >= 1 ? (bY = 1, QY - 1) : Math.floor(bY * QY),
          HY = YY[lY],
          vY = YY[lY + 1],
          qY = lY > 0 ? YY[lY - 1] : 2 * HY - vY,
          BY = lY < QY - 1 ? YY[lY + 2] : 2 * vY - HY;
        return bQ((bY - lY / QY) * QY, qY, HY, vY, BY)
      }
    })), VQ((function(YY) {
      var QY = YY.length;
      return function(bY) {
        var lY = Math.floor(((bY %= 1) < 0 ? ++bY : bY) * QY),
          HY = YY[(lY + QY - 1) % QY],
          vY = YY[lY % QY],
          qY = YY[(lY + 1) % QY],
          BY = YY[(lY + 2) % QY];
        return bQ((bY - lY / QY) * QY, HY, vY, qY, BY)
      }
    }));

    function yQ(YY, QY) {
      var bY, lY = QY ? QY.length : 0,
        HY = YY ? Math.min(lY, YY.length) : 0,
        vY = new Array(HY),
        qY = new Array(lY);
      for (bY = 0; bY < HY; ++bY) vY[bY] = KQ(YY[bY], QY[bY]);
      for (; bY < lY; ++bY) qY[bY] = QY[bY];
      return function(YY) {
        for (bY = 0; bY < HY; ++bY) qY[bY] = vY[bY](YY);
        return qY
      }
    }

    function pQ(YY, QY) {
      var bY = new Date;
      return YY = +YY, QY = +QY,
        function(lY) {
          return bY.setTime(YY * (1 - lY) + QY * lY), bY
        }
    }

    function ZQ(YY, QY) {
      return YY = +YY, QY = +QY,
        function(bY) {
          return YY * (1 - bY) + QY * bY
        }
    }

    function fQ(YY, QY) {
      var bY, lY = {},
        HY = {};
      for (bY in null !== YY && "object" === typeof YY || (YY = {}), null !== QY && "object" === typeof QY || (QY = {}), QY) bY in YY ? lY[bY] = KQ(YY[bY], QY[bY]) : HY[bY] = QY[bY];
      return function(YY) {
        for (bY in lY) HY[bY] = lY[bY](YY);
        return HY
      }
    }
    var CQ = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
      oQ = new RegExp(CQ.source, "g");

    function FQ(YY, QY) {
      var bY, lY, HY, vY = CQ.lastIndex = oQ.lastIndex = 0,
        qY = -1,
        BY = [],
        VY = [];
      for (YY += "", QY += "";
        (bY = CQ.exec(YY)) && (lY = oQ.exec(QY));)(HY = lY.index) > vY && (HY = QY.slice(vY, HY), BY[qY] ? BY[qY] += HY : BY[++qY] = HY), (bY = bY[0]) === (lY = lY[0]) ? BY[qY] ? BY[qY] += lY : BY[++qY] = lY : (BY[++qY] = null, VY.push({
        i: qY,
        x: ZQ(bY, lY)
      })), vY = oQ.lastIndex;
      return vY < QY.length && (HY = QY.slice(vY), BY[qY] ? BY[qY] += HY : BY[++qY] = HY), BY.length < 2 ? VY[0] ? function(YY) {
        return function(QY) {
          return YY(QY) + ""
        }
      }(VY[0].x) : function(YY) {
        return function() {
          return YY
        }
      }(QY) : (QY = VY.length, function(YY) {
        for (var bY, lY = 0; lY < QY; ++lY) BY[(bY = VY[lY]).i] = bY.x(YY);
        return BY.join("")
      })
    }

    function xQ(YY, QY) {
      QY || (QY = []);
      var bY, lY = YY ? Math.min(QY.length, YY.length) : 0,
        HY = QY.slice();
      return function(vY) {
        for (bY = 0; bY < lY; ++bY) HY[bY] = YY[bY] * (1 - vY) + QY[bY] * vY;
        return HY
      }
    }

    function KQ(YY, QY) {
      var bY, lY, HY = typeof QY;
      return null == QY || "boolean" === HY ? lQ(QY) : ("number" === HY ? ZQ : "string" === HY ? (bY = EY(QY)) ? (QY = bY, BQ) : FQ : QY instanceof EY ? BQ : QY instanceof Date ? pQ : (lY = QY, !ArrayBuffer.isView(lY) || lY instanceof DataView ? Array.isArray(QY) ? yQ : "function" !== typeof QY.valueOf && "function" !== typeof QY.toString || isNaN(QY) ? fQ : ZQ : xQ))(YY, QY)
    }

    function eQ(YY, QY) {
      return YY = +YY, QY = +QY,
        function(bY) {
          return Math.round(YY * (1 - bY) + QY * bY)
        }
    }

    function DQ(YY) {
      return +YY
    }
    var GQ = [0, 1];

    function AQ(YY) {
      return YY
    }

    function LQ(YY, QY) {
      return (QY -= YY = +YY) ? function(bY) {
        return (bY - YY) / QY
      } : (bY = isNaN(QY) ? NaN : .5, function() {
        return bY
      });
      var bY
    }

    function mQ(YY, QY, bY) {
      var lY = YY[0],
        HY = YY[1],
        vY = QY[0],
        qY = QY[1];
      return HY < lY ? (lY = LQ(HY, lY), vY = bY(qY, vY)) : (lY = LQ(lY, HY), vY = bY(vY, qY)),
        function(YY) {
          return vY(lY(YY))
        }
    }

    function PQ(YY, QY, bY) {
      var lY = Math.min(YY.length, QY.length) - 1,
        HY = new Array(lY),
        vY = new Array(lY),
        qY = -1;
      for (YY[lY] < YY[0] && (YY = YY.slice().reverse(), QY = QY.slice().reverse()); ++qY < lY;) HY[qY] = LQ(YY[qY], YY[qY + 1]), vY[qY] = bY(QY[qY], QY[qY + 1]);
      return function(QY) {
        var bY = DY(YY, QY, 1, lY) - 1;
        return vY[bY](HY[bY](QY))
      }
    }

    function rQ(YY, QY) {
      return QY.domain(YY.domain()).range(YY.range()).interpolate(YY.interpolate()).clamp(YY.clamp()).unknown(YY.unknown())
    }

    function jQ() {
      var YY, QY, bY, lY, HY, vY, qY = GQ,
        BY = GQ,
        VY = KQ,
        yY = AQ;

      function pY() {
        var YY = Math.min(qY.length, BY.length);
        return yY !== AQ && (yY = function(YY, QY) {
          var bY;
          return YY > QY && (bY = YY, YY = QY, QY = bY),
            function(bY) {
              return Math.max(YY, Math.min(QY, bY))
            }
        }(qY[0], qY[YY - 1])), lY = YY > 2 ? PQ : mQ, HY = vY = null, ZY
      }

      function ZY(QY) {
        return null == QY || isNaN(QY = +QY) ? bY : (HY || (HY = lY(qY.map(YY), BY, VY)))(YY(yY(QY)))
      }
      return ZY.invert = function(bY) {
          return yY(QY((vY || (vY = lY(BY, qY.map(YY), ZQ)))(bY)))
        }, ZY.domain = function(YY) {
          return arguments.length ? (qY = Array.from(YY, DQ), pY()) : qY.slice()
        }, ZY.range = function(YY) {
          return arguments.length ? (BY = Array.from(YY), pY()) : BY.slice()
        }, ZY.rangeRound = function(YY) {
          return BY = Array.from(YY), VY = eQ, pY()
        }, ZY.clamp = function(YY) {
          return arguments.length ? (yY = !!YY || AQ, pY()) : yY !== AQ
        }, ZY.interpolate = function(YY) {
          return arguments.length ? (VY = YY, pY()) : VY
        }, ZY.unknown = function(YY) {
          return arguments.length ? (bY = YY, ZY) : bY
        },
        function(bY, lY) {
          return YY = bY, QY = lY, pY()
        }
    }

    function cQ() {
      return jQ()(AQ, AQ)
    }
    var hQ, wQ = bY(8856),
      dQ = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;

    function gQ(YY) {
      if (!(QY = dQ.exec(YY))) throw new Error("invalid format: " + YY);
      var QY;
      return new zQ({
        fill: QY[1],
        align: QY[2],
        sign: QY[3],
        symbol: QY[4],
        zero: QY[5],
        width: QY[6],
        comma: QY[7],
        precision: QY[8] && QY[8].slice(1),
        trim: QY[9],
        type: QY[10]
      })
    }

    function zQ(YY) {
      this.fill = void 0 === YY.fill ? " " : YY.fill + "", this.align = void 0 === YY.align ? ">" : YY.align + "", this.sign = void 0 === YY.sign ? "-" : YY.sign + "", this.symbol = void 0 === YY.symbol ? "" : YY.symbol + "", this.zero = !!YY.zero, this.width = void 0 === YY.width ? void 0 : +YY.width, this.comma = !!YY.comma, this.precision = void 0 === YY.precision ? void 0 : +YY.precision, this.trim = !!YY.trim, this.type = void 0 === YY.type ? "" : YY.type + ""
    }

    function iQ(YY, QY) {
      if (!isFinite(YY) || 0 === YY) return null;
      var bY = (YY = QY ? YY.toExponential(QY - 1) : YY.toExponential()).indexOf("e"),
        lY = YY.slice(0, bY);
      return [lY.length > 1 ? lY[0] + lY.slice(2) : lY, +YY.slice(bY + 1)]
    }

    function uQ(YY) {
      return (YY = iQ(Math.abs(YY))) ? YY[1] : NaN
    }

    function OQ(YY, QY) {
      var bY = iQ(YY, QY);
      if (!bY) return YY + "";
      var lY = bY[0],
        HY = bY[1];
      return HY < 0 ? "0." + new Array(-HY).join("0") + lY : lY.length > HY + 1 ? lY.slice(0, HY + 1) + "." + lY.slice(HY + 1) : lY + new Array(HY - lY.length + 2).join("0")
    }
    gQ.prototype = zQ.prototype, zQ.prototype.toString = function() {
      return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (void 0 === this.width ? "" : Math.max(1, 0 | this.width)) + (this.comma ? "," : "") + (void 0 === this.precision ? "" : "." + Math.max(0, 0 | this.precision)) + (this.trim ? "~" : "") + this.type
    };
    const WQ = {
      "%": (YY, QY) => (100 * YY).toFixed(QY),
      b: YY => Math.round(YY).toString(2),
      c: YY => YY + "",
      d: function(YY) {
        return Math.abs(YY = Math.round(YY)) >= 1e21 ? YY.toLocaleString("en").replace(/,/g, "") : YY.toString(10)
      },
      e: (YY, QY) => YY.toExponential(QY),
      f: (YY, QY) => YY.toFixed(QY),
      g: (YY, QY) => YY.toPrecision(QY),
      o: YY => Math.round(YY).toString(8),
      p: (YY, QY) => OQ(100 * YY, QY),
      r: OQ,
      s: function(YY, QY) {
        var bY = iQ(YY, QY);
        if (!bY) return hQ = void 0, YY.toPrecision(QY);
        var lY = bY[0],
          HY = bY[1],
          vY = HY - (hQ = 3 * Math.max(-8, Math.min(8, Math.floor(HY / 3)))) + 1,
          qY = lY.length;
        return vY === qY ? lY : vY > qY ? lY + new Array(vY - qY + 1).join("0") : vY > 0 ? lY.slice(0, vY) + "." + lY.slice(vY) : "0." + new Array(1 - vY).join("0") + iQ(YY, Math.max(0, QY + vY - 1))[0]
      },
      X: YY => Math.round(YY).toString(16).toUpperCase(),
      x: YY => Math.round(YY).toString(16)
    };

    function tQ(YY) {
      return YY
    }
    var EQ, UQ, NQ, IQ = Array.prototype.map,
      sQ = ["y", "z", "a", "f", "p", "n", "\xb5", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];

    function nQ(YY) {
      var QY, bY, lY = void 0 === YY.grouping || void 0 === YY.thousands ? tQ : (QY = IQ.call(YY.grouping, Number), bY = YY.thousands + "", function(YY, lY) {
          for (var HY = YY.length, vY = [], qY = 0, BY = QY[0], VY = 0; HY > 0 && BY > 0 && (VY + BY + 1 > lY && (BY = Math.max(1, lY - VY)), vY.push(YY.substring(HY -= BY, HY + BY)), !((VY += BY + 1) > lY));) BY = QY[qY = (qY + 1) % QY.length];
          return vY.reverse().join(bY)
        }),
        HY = void 0 === YY.currency ? "" : YY.currency[0] + "",
        vY = void 0 === YY.currency ? "" : YY.currency[1] + "",
        qY = void 0 === YY.decimal ? "." : YY.decimal + "",
        BY = void 0 === YY.numerals ? tQ : function(YY) {
          return function(QY) {
            return QY.replace(/[0-9]/g, (function(QY) {
              return YY[+QY]
            }))
          }
        }(IQ.call(YY.numerals, String)),
        VY = void 0 === YY.percent ? "%" : YY.percent + "",
        yY = void 0 === YY.minus ? "\u2212" : YY.minus + "",
        pY = void 0 === YY.nan ? "NaN" : YY.nan + "";

      function ZY(YY, QY) {
        var bY = (YY = gQ(YY)).fill,
          ZY = YY.align,
          fY = YY.sign,
          CY = YY.symbol,
          oY = YY.zero,
          FY = YY.width,
          xY = YY.comma,
          KY = YY.precision,
          eY = YY.trim,
          DY = YY.type;
        "n" === DY ? (xY = !0, DY = "g") : WQ[DY] || (void 0 === KY && (KY = 12), eY = !0, DY = "g"), (oY || "0" === bY && "=" === ZY) && (oY = !0, bY = "0", ZY = "=");
        var GY = (QY && void 0 !== QY.prefix ? QY.prefix : "") + ("$" === CY ? HY : "#" === CY && /[boxX]/.test(DY) ? "0" + DY.toLowerCase() : ""),
          AY = ("$" === CY ? vY : /[%p]/.test(DY) ? VY : "") + (QY && void 0 !== QY.suffix ? QY.suffix : ""),
          LY = WQ[DY],
          mY = /[defgprs%]/.test(DY);

        function PY(YY) {
          var QY, HY, vY, VY = GY,
            CY = AY;
          if ("c" === DY) CY = LY(YY) + CY, YY = "";
          else {
            var PY = (YY = +YY) < 0 || 1 / YY < 0;
            if (YY = isNaN(YY) ? pY : LY(Math.abs(YY), KY), eY && (YY = function(YY) {
                YY: for (var QY, bY = YY.length, lY = 1, HY = -1; lY < bY; ++lY) switch (YY[lY]) {
                  case ".":
                    HY = QY = lY;
                    break;
                  case "0":
                    0 === HY && (HY = lY), QY = lY;
                    break;
                  default:
                    if (!+YY[lY]) break YY;
                    HY > 0 && (HY = 0)
                }
                return HY > 0 ? YY.slice(0, HY) + YY.slice(QY + 1) : YY
              }(YY)), PY && 0 === +YY && "+" !== fY && (PY = !1), VY = (PY ? "(" === fY ? fY : yY : "-" === fY || "(" === fY ? "" : fY) + VY, CY = ("s" !== DY || isNaN(YY) || void 0 === hQ ? "" : sQ[8 + hQ / 3]) + CY + (PY && "(" === fY ? ")" : ""), mY)
              for (QY = -1, HY = YY.length; ++QY < HY;)
                if (48 > (vY = YY.charCodeAt(QY)) || vY > 57) {
                  CY = (46 === vY ? qY + YY.slice(QY + 1) : YY.slice(QY)) + CY, YY = YY.slice(0, QY);
                  break
                }
          }
          xY && !oY && (YY = lY(YY, 1 / 0));
          var rY = VY.length + YY.length + CY.length,
            jY = rY < FY ? new Array(FY - rY + 1).join(bY) : "";
          switch (xY && oY && (YY = lY(jY + YY, jY.length ? FY - CY.length : 1 / 0), jY = ""), ZY) {
            case "<":
              YY = VY + YY + CY + jY;
              break;
            case "=":
              YY = VY + jY + YY + CY;
              break;
            case "^":
              YY = jY.slice(0, rY = jY.length >> 1) + VY + YY + CY + jY.slice(rY);
              break;
            default:
              YY = jY + VY + YY + CY
          }
          return BY(YY)
        }
        return KY = void 0 === KY ? 6 : /[gprs]/.test(DY) ? Math.max(1, Math.min(21, KY)) : Math.max(0, Math.min(20, KY)), PY.toString = function() {
          return YY + ""
        }, PY
      }
      return {
        format: ZY,
        formatPrefix: function(YY, QY) {
          var bY = 3 * Math.max(-8, Math.min(8, Math.floor(uQ(QY) / 3))),
            lY = Math.pow(10, -bY),
            HY = ZY(((YY = gQ(YY)).type = "f", YY), {
              suffix: sQ[8 + bY / 3]
            });
          return function(YY) {
            return HY(lY * YY)
          }
        }
      }
    }

    function MQ(YY, QY, bY, lY) {
      var HY, vY = ZY(YY, QY, bY);
      switch ((lY = gQ(null == lY ? ",f" : lY)).type) {
        case "s":
          var qY = Math.max(Math.abs(YY), Math.abs(QY));
          return null != lY.precision || isNaN(HY = function(YY, QY) {
            return Math.max(0, 3 * Math.max(-8, Math.min(8, Math.floor(uQ(QY) / 3))) - uQ(Math.abs(YY)))
          }(vY, qY)) || (lY.precision = HY), NQ(lY, qY);
        case "":
        case "e":
        case "g":
        case "p":
        case "r":
          null != lY.precision || isNaN(HY = function(YY, QY) {
            return YY = Math.abs(YY), QY = Math.abs(QY) - YY, Math.max(0, uQ(QY) - uQ(YY)) + 1
          }(vY, Math.max(Math.abs(YY), Math.abs(QY)))) || (lY.precision = HY - ("e" === lY.type));
          break;
        case "f":
        case "%":
          null != lY.precision || isNaN(HY = function(YY) {
            return Math.max(0, -uQ(Math.abs(YY)))
          }(vY)) || (lY.precision = HY - 2 * ("%" === lY.type))
      }
      return UQ(lY)
    }

    function aQ(YY) {
      var QY = YY.domain;
      return YY.ticks = function(YY) {
        var bY = QY();
        return yY(bY[0], bY[bY.length - 1], null == YY ? 10 : YY)
      }, YY.tickFormat = function(YY, bY) {
        var lY = QY();
        return MQ(lY[0], lY[lY.length - 1], null == YY ? 10 : YY, bY)
      }, YY.nice = function(bY) {
        null == bY && (bY = 10);
        var lY, HY, vY = QY(),
          qY = 0,
          BY = vY.length - 1,
          VY = vY[qY],
          yY = vY[BY],
          ZY = 10;
        for (yY < VY && (HY = VY, VY = yY, yY = HY, HY = qY, qY = BY, BY = HY); ZY-- > 0;) {
          if ((HY = pY(VY, yY, bY)) === lY) return vY[qY] = VY, vY[BY] = yY, QY(vY);
          if (HY > 0) VY = Math.floor(VY / HY) * HY, yY = Math.ceil(yY / HY) * HY;
          else {
            if (!(HY < 0)) break;
            VY = Math.ceil(VY * HY) / HY, yY = Math.floor(yY * HY) / HY
          }
          lY = HY
        }
        return YY
      }, YY
    }

    function XQ() {
      var YY = cQ();
      return YY.copy = function() {
        return rQ(YY, XQ())
      }, wQ.f.apply(YY, arguments), aQ(YY)
    }

    function TQ(YY) {
      var QY;

      function bY(YY) {
        return null == YY || isNaN(YY = +YY) ? QY : YY
      }
      return bY.invert = bY, bY.domain = bY.range = function(QY) {
        return arguments.length ? (YY = Array.from(QY, DQ), bY) : YY.slice()
      }, bY.unknown = function(YY) {
        return arguments.length ? (QY = YY, bY) : QY
      }, bY.copy = function() {
        return TQ(YY).unknown(QY)
      }, YY = arguments.length ? Array.from(YY, DQ) : [0, 1], aQ(bY)
    }

    function RQ(YY, QY) {
      var bY, lY = 0,
        HY = (YY = YY.slice()).length - 1,
        vY = YY[lY],
        qY = YY[HY];
      return qY < vY && (bY = lY, lY = HY, HY = bY, bY = vY, vY = qY, qY = bY), YY[lY] = QY.floor(vY), YY[HY] = QY.ceil(qY), YY
    }

    function SQ(YY) {
      return Math.log(YY)
    }

    function JQ(YY) {
      return Math.exp(YY)
    }

    function kQ(YY) {
      return -Math.log(-YY)
    }

    function Yb(YY) {
      return -Math.exp(-YY)
    }

    function Qb(YY) {
      return isFinite(YY) ? +("1e" + YY) : YY < 0 ? 0 : YY
    }

    function bb(YY) {
      return (QY, bY) => -YY(-QY, bY)
    }

    function lb(YY) {
      const QY = YY(SQ, JQ),
        bY = QY.domain;
      let lY, HY, vY = 10;

      function qY() {
        return lY = function(YY) {
          return YY === Math.E ? Math.log : 10 === YY && Math.log10 || 2 === YY && Math.log2 || (YY = Math.log(YY), QY => Math.log(QY) / YY)
        }(vY), HY = function(YY) {
          return 10 === YY ? Qb : YY === Math.E ? Math.exp : QY => Math.pow(YY, QY)
        }(vY), bY()[0] < 0 ? (lY = bb(lY), HY = bb(HY), YY(kQ, Yb)) : YY(SQ, JQ), QY
      }
      return QY.base = function(YY) {
        return arguments.length ? (vY = +YY, qY()) : vY
      }, QY.domain = function(YY) {
        return arguments.length ? (bY(YY), qY()) : bY()
      }, QY.ticks = YY => {
        const QY = bY();
        let qY = QY[0],
          BY = QY[QY.length - 1];
        const VY = BY < qY;
        VY && ([qY, BY] = [BY, qY]);
        let pY, ZY, fY = lY(qY),
          CY = lY(BY);
        const oY = null == YY ? 10 : +YY;
        let FY = [];
        if (!(vY % 1) && CY - fY < oY) {
          if (fY = Math.floor(fY), CY = Math.ceil(CY), qY > 0) {
            for (; fY <= CY; ++fY)
              for (pY = 1; pY < vY; ++pY)
                if (ZY = fY < 0 ? pY / HY(-fY) : pY * HY(fY), !(ZY < qY)) {
                  if (ZY > BY) break;
                  FY.push(ZY)
                }
          } else
            for (; fY <= CY; ++fY)
              for (pY = vY - 1; pY >= 1; --pY)
                if (ZY = fY > 0 ? pY / HY(-fY) : pY * HY(fY), !(ZY < qY)) {
                  if (ZY > BY) break;
                  FY.push(ZY)
                } 2 * FY.length < oY && (FY = yY(qY, BY, oY))
        } else FY = yY(fY, CY, Math.min(CY - fY, oY)).map(HY);
        return VY ? FY.reverse() : FY
      }, QY.tickFormat = (YY, bY) => {
        if (null == YY && (YY = 10), null == bY && (bY = 10 === vY ? "s" : ","), "function" !== typeof bY && (vY % 1 || null != (bY = gQ(bY)).precision || (bY.trim = !0), bY = UQ(bY)), YY === 1 / 0) return bY;
        const qY = Math.max(1, vY * YY / QY.ticks().length);
        return YY => {
          let QY = YY / HY(Math.round(lY(YY)));
          return QY * vY < vY - .5 && (QY *= vY), QY <= qY ? bY(YY) : ""
        }
      }, QY.nice = () => bY(RQ(bY(), {
        floor: YY => HY(Math.floor(lY(YY))),
        ceil: YY => HY(Math.ceil(lY(YY)))
      })), QY
    }

    function Hb() {
      const YY = lb(jQ()).domain([1, 10]);
      return YY.copy = () => rQ(YY, Hb()).base(YY.base()), wQ.f.apply(YY, arguments), YY
    }

    function vb(YY) {
      return function(QY) {
        return Math.sign(QY) * Math.log1p(Math.abs(QY / YY))
      }
    }

    function qb(YY) {
      return function(QY) {
        return Math.sign(QY) * Math.expm1(Math.abs(QY)) * YY
      }
    }

    function Bb(YY) {
      var QY = 1,
        bY = YY(vb(QY), qb(QY));
      return bY.constant = function(bY) {
        return arguments.length ? YY(vb(QY = +bY), qb(QY)) : QY
      }, aQ(bY)
    }

    function Vb() {
      var YY = Bb(jQ());
      return YY.copy = function() {
        return rQ(YY, Vb()).constant(YY.constant())
      }, wQ.f.apply(YY, arguments)
    }
    EQ = nQ({
      thousands: ",",
      grouping: [3],
      currency: ["$", ""]
    }), UQ = EQ.format, NQ = EQ.formatPrefix;
    var yb = bY(8865);

    function pb(YY) {
      return function(QY) {
        return QY < 0 ? -Math.pow(-QY, YY) : Math.pow(QY, YY)
      }
    }

    function Zb(YY) {
      return YY < 0 ? -Math.sqrt(-YY) : Math.sqrt(YY)
    }

    function fb(YY) {
      return YY < 0 ? -YY * YY : YY * YY
    }

    function Cb(YY) {
      var QY = YY(AQ, AQ),
        bY = 1;
      return QY.exponent = function(QY) {
        return arguments.length ? 1 === (bY = +QY) ? YY(AQ, AQ) : .5 === bY ? YY(Zb, fb) : YY(pb(bY), pb(1 / bY)) : bY
      }, aQ(QY)
    }

    function ob() {
      var YY = Cb(jQ());
      return YY.copy = function() {
        return rQ(YY, ob()).exponent(YY.exponent())
      }, wQ.f.apply(YY, arguments), YY
    }

    function Fb() {
      return ob.apply(null, arguments).exponent(.5)
    }

    function xb(YY) {
      return Math.sign(YY) * YY * YY
    }

    function Kb() {
      var YY, QY = cQ(),
        bY = [0, 1],
        lY = !1;

      function HY(bY) {
        var HY = function(YY) {
          return Math.sign(YY) * Math.sqrt(Math.abs(YY))
        }(QY(bY));
        return isNaN(HY) ? YY : lY ? Math.round(HY) : HY
      }
      return HY.invert = function(YY) {
        return QY.invert(xb(YY))
      }, HY.domain = function(YY) {
        return arguments.length ? (QY.domain(YY), HY) : QY.domain()
      }, HY.range = function(YY) {
        return arguments.length ? (QY.range((bY = Array.from(YY, DQ)).map(xb)), HY) : bY.slice()
      }, HY.rangeRound = function(YY) {
        return HY.range(YY).round(!0)
      }, HY.round = function(YY) {
        return arguments.length ? (lY = !!YY, HY) : lY
      }, HY.clamp = function(YY) {
        return arguments.length ? (QY.clamp(YY), HY) : QY.clamp()
      }, HY.unknown = function(QY) {
        return arguments.length ? (YY = QY, HY) : YY
      }, HY.copy = function() {
        return Kb(QY.domain(), bY).round(lY).clamp(QY.clamp()).unknown(YY)
      }, wQ.f.apply(HY, arguments), aQ(HY)
    }

    function eb(YY, QY) {
      let bY;
      if (void 0 === QY)
        for (const lY of YY) null != lY && (bY < lY || void 0 === bY && lY >= lY) && (bY = lY);
      else {
        let lY = -1;
        for (let HY of YY) null != (HY = QY(HY, ++lY, YY)) && (bY < HY || void 0 === bY && HY >= HY) && (bY = HY)
      }
      return bY
    }

    function Db(YY, QY) {
      let bY;
      if (void 0 === QY)
        for (const lY of YY) null != lY && (bY > lY || void 0 === bY && lY >= lY) && (bY = lY);
      else {
        let lY = -1;
        for (let HY of YY) null != (HY = QY(HY, ++lY, YY)) && (bY > HY || void 0 === bY && HY >= HY) && (bY = HY)
      }
      return bY
    }

    function Gb() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fY;
      if (YY === fY) return Ab;
      if ("function" !== typeof YY) throw new TypeError("compare is not a function");
      return (QY, bY) => {
        const lY = YY(QY, bY);
        return lY || 0 === lY ? lY : (0 === YY(bY, bY)) - (0 === YY(QY, QY))
      }
    }

    function Ab(YY, QY) {
      return (null == YY || !(YY >= YY)) - (null == QY || !(QY >= QY)) || (YY < QY ? -1 : YY > QY ? 1 : 0)
    }

    function Lb(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1 / 0,
        HY = arguments.length > 4 ? arguments[4] : void 0;
      if (QY = Math.floor(QY), bY = Math.floor(Math.max(0, bY)), lY = Math.floor(Math.min(YY.length - 1, lY)), !(bY <= QY && QY <= lY)) return YY;
      for (HY = void 0 === HY ? Ab : Gb(HY); lY > bY;) {
        if (lY - bY > 600) {
          const vY = lY - bY + 1,
            qY = QY - bY + 1,
            BY = Math.log(vY),
            VY = .5 * Math.exp(2 * BY / 3),
            yY = .5 * Math.sqrt(BY * VY * (vY - VY) / vY) * (qY - vY / 2 < 0 ? -1 : 1);
          Lb(YY, QY, Math.max(bY, Math.floor(QY - qY * VY / vY + yY)), Math.min(lY, Math.floor(QY + (vY - qY) * VY / vY + yY)), HY)
        }
        const vY = YY[QY];
        let qY = bY,
          BY = lY;
        for (mb(YY, bY, QY), HY(YY[lY], vY) > 0 && mb(YY, bY, lY); qY < BY;) {
          for (mb(YY, qY, BY), ++qY, --BY; HY(YY[qY], vY) < 0;) ++qY;
          for (; HY(YY[BY], vY) > 0;) --BY
        }
        0 === HY(YY[bY], vY) ? mb(YY, bY, BY) : (++BY, mb(YY, BY, lY)), BY <= QY && (bY = BY + 1), QY <= BY && (lY = BY - 1)
      }
      return YY
    }

    function mb(YY, QY, bY) {
      const lY = YY[QY];
      YY[QY] = YY[bY], YY[bY] = lY
    }

    function Pb(YY, QY, bY) {
      if (YY = Float64Array.from(function*(YY, QY) {
          if (void 0 === QY)
            for (let bY of YY) null != bY && (bY = +bY) >= bY && (yield bY);
          else {
            let bY = -1;
            for (let lY of YY) null != (lY = QY(lY, ++bY, YY)) && (lY = +lY) >= lY && (yield lY)
          }
        }(YY, bY)), (lY = YY.length) && !isNaN(QY = +QY)) {
        if (QY <= 0 || lY < 2) return Db(YY);
        if (QY >= 1) return eb(YY);
        var lY, HY = (lY - 1) * QY,
          vY = Math.floor(HY),
          qY = eb(Lb(YY, vY).subarray(0, vY + 1));
        return qY + (Db(YY.subarray(vY + 1)) - qY) * (HY - vY)
      }
    }

    function rb(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xY;
      if ((lY = YY.length) && !isNaN(QY = +QY)) {
        if (QY <= 0 || lY < 2) return +bY(YY[0], 0, YY);
        if (QY >= 1) return +bY(YY[lY - 1], lY - 1, YY);
        var lY, HY = (lY - 1) * QY,
          vY = Math.floor(HY),
          qY = +bY(YY[vY], vY, YY);
        return qY + (+bY(YY[vY + 1], vY + 1, YY) - qY) * (HY - vY)
      }
    }

    function jb() {
      var YY, QY = [],
        bY = [],
        lY = [];

      function HY() {
        var YY = 0,
          HY = Math.max(1, bY.length);
        for (lY = new Array(HY - 1); ++YY < HY;) lY[YY - 1] = rb(QY, YY / HY);
        return vY
      }

      function vY(QY) {
        return null == QY || isNaN(QY = +QY) ? YY : bY[DY(lY, QY)]
      }
      return vY.invertExtent = function(YY) {
        var HY = bY.indexOf(YY);
        return HY < 0 ? [NaN, NaN] : [HY > 0 ? lY[HY - 1] : QY[0], HY < lY.length ? lY[HY] : QY[QY.length - 1]]
      }, vY.domain = function(YY) {
        if (!arguments.length) return QY.slice();
        QY = [];
        for (let bY of YY) null == bY || isNaN(bY = +bY) || QY.push(bY);
        return QY.sort(fY), HY()
      }, vY.range = function(YY) {
        return arguments.length ? (bY = Array.from(YY), HY()) : bY.slice()
      }, vY.unknown = function(QY) {
        return arguments.length ? (YY = QY, vY) : YY
      }, vY.quantiles = function() {
        return lY.slice()
      }, vY.copy = function() {
        return jb().domain(QY).range(bY).unknown(YY)
      }, wQ.f.apply(vY, arguments)
    }

    function cb() {
      var YY, QY = 0,
        bY = 1,
        lY = 1,
        HY = [.5],
        vY = [0, 1];

      function qY(QY) {
        return null != QY && QY <= QY ? vY[DY(HY, QY, 0, lY)] : YY
      }

      function BY() {
        var YY = -1;
        for (HY = new Array(lY); ++YY < lY;) HY[YY] = ((YY + 1) * bY - (YY - lY) * QY) / (lY + 1);
        return qY
      }
      return qY.domain = function(YY) {
        return arguments.length ? ([QY, bY] = YY, QY = +QY, bY = +bY, BY()) : [QY, bY]
      }, qY.range = function(YY) {
        return arguments.length ? (lY = (vY = Array.from(YY)).length - 1, BY()) : vY.slice()
      }, qY.invertExtent = function(YY) {
        var qY = vY.indexOf(YY);
        return qY < 0 ? [NaN, NaN] : qY < 1 ? [QY, HY[0]] : qY >= lY ? [HY[lY - 1], bY] : [HY[qY - 1], HY[qY]]
      }, qY.unknown = function(QY) {
        return arguments.length ? (YY = QY, qY) : qY
      }, qY.thresholds = function() {
        return HY.slice()
      }, qY.copy = function() {
        return cb().domain([QY, bY]).range(vY).unknown(YY)
      }, wQ.f.apply(aQ(qY), arguments)
    }

    function hb() {
      var YY, QY = [.5],
        bY = [0, 1],
        lY = 1;

      function HY(HY) {
        return null != HY && HY <= HY ? bY[DY(QY, HY, 0, lY)] : YY
      }
      return HY.domain = function(YY) {
        return arguments.length ? (QY = Array.from(YY), lY = Math.min(QY.length, bY.length - 1), HY) : QY.slice()
      }, HY.range = function(YY) {
        return arguments.length ? (bY = Array.from(YY), lY = Math.min(QY.length, bY.length - 1), HY) : bY.slice()
      }, HY.invertExtent = function(YY) {
        var lY = bY.indexOf(YY);
        return [QY[lY - 1], QY[lY]]
      }, HY.unknown = function(QY) {
        return arguments.length ? (YY = QY, HY) : YY
      }, HY.copy = function() {
        return hb().domain(QY).range(bY).unknown(YY)
      }, wQ.f.apply(HY, arguments)
    }
    const wb = 1e3,
      db = 6e4,
      gb = 36e5,
      zb = 864e5,
      ib = 6048e5,
      ub = 2592e6,
      Ob = 31536e6,
      Wb = new Date,
      tb = new Date;

    function Eb(YY, QY, bY, lY) {
      function HY(QY) {
        return YY(QY = 0 === arguments.length ? new Date : new Date(+QY)), QY
      }
      return HY.floor = QY => (YY(QY = new Date(+QY)), QY), HY.ceil = bY => (YY(bY = new Date(bY - 1)), QY(bY, 1), YY(bY), bY), HY.round = YY => {
        const QY = HY(YY),
          bY = HY.ceil(YY);
        return YY - QY < bY - YY ? QY : bY
      }, HY.offset = (YY, bY) => (QY(YY = new Date(+YY), null == bY ? 1 : Math.floor(bY)), YY), HY.range = (bY, lY, vY) => {
        const qY = [];
        if (bY = HY.ceil(bY), vY = null == vY ? 1 : Math.floor(vY), !(bY < lY) || !(vY > 0)) return qY;
        let BY;
        do {
          qY.push(BY = new Date(+bY)), QY(bY, vY), YY(bY)
        } while (BY < bY && bY < lY);
        return qY
      }, HY.filter = bY => Eb((QY => {
        if (QY >= QY)
          for (; YY(QY), !bY(QY);) QY.setTime(QY - 1)
      }), ((YY, lY) => {
        if (YY >= YY)
          if (lY < 0)
            for (; ++lY <= 0;)
              for (; QY(YY, -1), !bY(YY););
          else
            for (; --lY >= 0;)
              for (; QY(YY, 1), !bY(YY););
      })), bY && (HY.count = (QY, lY) => (Wb.setTime(+QY), tb.setTime(+lY), YY(Wb), YY(tb), Math.floor(bY(Wb, tb))), HY.every = YY => (YY = Math.floor(YY), isFinite(YY) && YY > 0 ? YY > 1 ? HY.filter(lY ? QY => lY(QY) % YY === 0 : QY => HY.count(0, QY) % YY === 0) : HY : null)), HY
    }
    const Ub = Eb((() => {}), ((YY, QY) => {
      YY.setTime(+YY + QY)
    }), ((YY, QY) => QY - YY));
    Ub.every = YY => (YY = Math.floor(YY), isFinite(YY) && YY > 0 ? YY > 1 ? Eb((QY => {
      QY.setTime(Math.floor(QY / YY) * YY)
    }), ((QY, bY) => {
      QY.setTime(+QY + bY * YY)
    }), ((QY, bY) => (bY - QY) / YY)) : Ub : null);
    Ub.range;
    const Nb = Eb((YY => {
        YY.setTime(YY - YY.getMilliseconds())
      }), ((YY, QY) => {
        YY.setTime(+YY + QY * wb)
      }), ((YY, QY) => (QY - YY) / wb), (YY => YY.getUTCSeconds())),
      Ib = (Nb.range, Eb((YY => {
        YY.setTime(YY - YY.getMilliseconds() - YY.getSeconds() * wb)
      }), ((YY, QY) => {
        YY.setTime(+YY + QY * db)
      }), ((YY, QY) => (QY - YY) / db), (YY => YY.getMinutes()))),
      sb = (Ib.range, Eb((YY => {
        YY.setUTCSeconds(0, 0)
      }), ((YY, QY) => {
        YY.setTime(+YY + QY * db)
      }), ((YY, QY) => (QY - YY) / db), (YY => YY.getUTCMinutes()))),
      nb = (sb.range, Eb((YY => {
        YY.setTime(YY - YY.getMilliseconds() - YY.getSeconds() * wb - YY.getMinutes() * db)
      }), ((YY, QY) => {
        YY.setTime(+YY + QY * gb)
      }), ((YY, QY) => (QY - YY) / gb), (YY => YY.getHours()))),
      Mb = (nb.range, Eb((YY => {
        YY.setUTCMinutes(0, 0, 0)
      }), ((YY, QY) => {
        YY.setTime(+YY + QY * gb)
      }), ((YY, QY) => (QY - YY) / gb), (YY => YY.getUTCHours()))),
      ab = (Mb.range, Eb((YY => YY.setHours(0, 0, 0, 0)), ((YY, QY) => YY.setDate(YY.getDate() + QY)), ((YY, QY) => (QY - YY - (QY.getTimezoneOffset() - YY.getTimezoneOffset()) * db) / zb), (YY => YY.getDate() - 1))),
      Xb = (ab.range, Eb((YY => {
        YY.setUTCHours(0, 0, 0, 0)
      }), ((YY, QY) => {
        YY.setUTCDate(YY.getUTCDate() + QY)
      }), ((YY, QY) => (QY - YY) / zb), (YY => YY.getUTCDate() - 1))),
      Tb = (Xb.range, Eb((YY => {
        YY.setUTCHours(0, 0, 0, 0)
      }), ((YY, QY) => {
        YY.setUTCDate(YY.getUTCDate() + QY)
      }), ((YY, QY) => (QY - YY) / zb), (YY => Math.floor(YY / zb))));
    Tb.range;

    function Rb(YY) {
      return Eb((QY => {
        QY.setDate(QY.getDate() - (QY.getDay() + 7 - YY) % 7), QY.setHours(0, 0, 0, 0)
      }), ((YY, QY) => {
        YY.setDate(YY.getDate() + 7 * QY)
      }), ((YY, QY) => (QY - YY - (QY.getTimezoneOffset() - YY.getTimezoneOffset()) * db) / ib))
    }
    const Sb = Rb(0),
      Jb = Rb(1),
      kb = Rb(2),
      Yl = Rb(3),
      Ql = Rb(4),
      bl = Rb(5),
      ll = Rb(6);
    Sb.range, Jb.range, kb.range, Yl.range, Ql.range, bl.range, ll.range;

    function Hl(YY) {
      return Eb((QY => {
        QY.setUTCDate(QY.getUTCDate() - (QY.getUTCDay() + 7 - YY) % 7), QY.setUTCHours(0, 0, 0, 0)
      }), ((YY, QY) => {
        YY.setUTCDate(YY.getUTCDate() + 7 * QY)
      }), ((YY, QY) => (QY - YY) / ib))
    }
    const vl = Hl(0),
      ql = Hl(1),
      Bl = Hl(2),
      Vl = Hl(3),
      yl = Hl(4),
      pl = Hl(5),
      Zl = Hl(6),
      fl = (vl.range, ql.range, Bl.range, Vl.range, yl.range, pl.range, Zl.range, Eb((YY => {
        YY.setDate(1), YY.setHours(0, 0, 0, 0)
      }), ((YY, QY) => {
        YY.setMonth(YY.getMonth() + QY)
      }), ((YY, QY) => QY.getMonth() - YY.getMonth() + 12 * (QY.getFullYear() - YY.getFullYear())), (YY => YY.getMonth()))),
      Cl = (fl.range, Eb((YY => {
        YY.setUTCDate(1), YY.setUTCHours(0, 0, 0, 0)
      }), ((YY, QY) => {
        YY.setUTCMonth(YY.getUTCMonth() + QY)
      }), ((YY, QY) => QY.getUTCMonth() - YY.getUTCMonth() + 12 * (QY.getUTCFullYear() - YY.getUTCFullYear())), (YY => YY.getUTCMonth()))),
      ol = (Cl.range, Eb((YY => {
        YY.setMonth(0, 1), YY.setHours(0, 0, 0, 0)
      }), ((YY, QY) => {
        YY.setFullYear(YY.getFullYear() + QY)
      }), ((YY, QY) => QY.getFullYear() - YY.getFullYear()), (YY => YY.getFullYear())));
    ol.every = YY => isFinite(YY = Math.floor(YY)) && YY > 0 ? Eb((QY => {
      QY.setFullYear(Math.floor(QY.getFullYear() / YY) * YY), QY.setMonth(0, 1), QY.setHours(0, 0, 0, 0)
    }), ((QY, bY) => {
      QY.setFullYear(QY.getFullYear() + bY * YY)
    })) : null;
    ol.range;
    const Fl = Eb((YY => {
      YY.setUTCMonth(0, 1), YY.setUTCHours(0, 0, 0, 0)
    }), ((YY, QY) => {
      YY.setUTCFullYear(YY.getUTCFullYear() + QY)
    }), ((YY, QY) => QY.getUTCFullYear() - YY.getUTCFullYear()), (YY => YY.getUTCFullYear()));
    Fl.every = YY => isFinite(YY = Math.floor(YY)) && YY > 0 ? Eb((QY => {
      QY.setUTCFullYear(Math.floor(QY.getUTCFullYear() / YY) * YY), QY.setUTCMonth(0, 1), QY.setUTCHours(0, 0, 0, 0)
    }), ((QY, bY) => {
      QY.setUTCFullYear(QY.getUTCFullYear() + bY * YY)
    })) : null;
    Fl.range;

    function xl(YY, QY, bY, lY, HY, vY) {
      const qY = [
        [Nb, 1, wb],
        [Nb, 5, 5e3],
        [Nb, 15, 15e3],
        [Nb, 30, 3e4],
        [vY, 1, db],
        [vY, 5, 3e5],
        [vY, 15, 9e5],
        [vY, 30, 18e5],
        [HY, 1, gb],
        [HY, 3, 108e5],
        [HY, 6, 216e5],
        [HY, 12, 432e5],
        [lY, 1, zb],
        [lY, 2, 1728e5],
        [bY, 1, ib],
        [QY, 1, ub],
        [QY, 3, 7776e6],
        [YY, 1, Ob]
      ];

      function BY(QY, bY, lY) {
        const HY = Math.abs(bY - QY) / lY,
          vY = oY((YY => {
            let [, , QY] = YY;
            return QY
          })).right(qY, HY);
        if (vY === qY.length) return YY.every(ZY(QY / Ob, bY / Ob, lY));
        if (0 === vY) return Ub.every(Math.max(ZY(QY, bY, lY), 1));
        const [BY, VY] = qY[HY / qY[vY - 1][2] < qY[vY][2] / HY ? vY - 1 : vY];
        return BY.every(VY)
      }
      return [function(YY, QY, bY) {
        const lY = QY < YY;
        lY && ([YY, QY] = [QY, YY]);
        const HY = bY && "function" === typeof bY.range ? bY : BY(YY, QY, bY),
          vY = HY ? HY.range(YY, +QY + 1) : [];
        return lY ? vY.reverse() : vY
      }, BY]
    }
    const [Kl, el] = xl(Fl, Cl, vl, Tb, Mb, sb), [Dl, Gl] = xl(ol, fl, Sb, ab, nb, Ib);

    function Al(YY) {
      if (0 <= YY.y && YY.y < 100) {
        var QY = new Date(-1, YY.m, YY.d, YY.H, YY.M, YY.S, YY.L);
        return QY.setFullYear(YY.y), QY
      }
      return new Date(YY.y, YY.m, YY.d, YY.H, YY.M, YY.S, YY.L)
    }

    function Ll(YY) {
      if (0 <= YY.y && YY.y < 100) {
        var QY = new Date(Date.UTC(-1, YY.m, YY.d, YY.H, YY.M, YY.S, YY.L));
        return QY.setUTCFullYear(YY.y), QY
      }
      return new Date(Date.UTC(YY.y, YY.m, YY.d, YY.H, YY.M, YY.S, YY.L))
    }

    function ml(YY, QY, bY) {
      return {
        y: YY,
        m: QY,
        d: bY,
        H: 0,
        M: 0,
        S: 0,
        L: 0
      }
    }
    var Pl, rl, jl, cl = {
        "-": "",
        _: " ",
        0: "0"
      },
      hl = /^\s*\d+/,
      wl = /^%/,
      dl = /[\\^$*+?|[\]().{}]/g;

    function gl(YY, QY, bY) {
      var lY = YY < 0 ? "-" : "",
        HY = (lY ? -YY : YY) + "",
        vY = HY.length;
      return lY + (vY < bY ? new Array(bY - vY + 1).join(QY) + HY : HY)
    }

    function zl(YY) {
      return YY.replace(dl, "\\$&")
    }

    function il(YY) {
      return new RegExp("^(?:" + YY.map(zl).join("|") + ")", "i")
    }

    function ul(YY) {
      return new Map(YY.map(((YY, QY) => [YY.toLowerCase(), QY])))
    }

    function Ol(YY, QY, bY) {
      var lY = hl.exec(QY.slice(bY, bY + 1));
      return lY ? (YY.w = +lY[0], bY + lY[0].length) : -1
    }

    function Wl(YY, QY, bY) {
      var lY = hl.exec(QY.slice(bY, bY + 1));
      return lY ? (YY.u = +lY[0], bY + lY[0].length) : -1
    }

    function tl(YY, QY, bY) {
      var lY = hl.exec(QY.slice(bY, bY + 2));
      return lY ? (YY.U = +lY[0], bY + lY[0].length) : -1
    }

    function El(YY, QY, bY) {
      var lY = hl.exec(QY.slice(bY, bY + 2));
      return lY ? (YY.V = +lY[0], bY + lY[0].length) : -1
    }

    function Ul(YY, QY, bY) {
      var lY = hl.exec(QY.slice(bY, bY + 2));
      return lY ? (YY.W = +lY[0], bY + lY[0].length) : -1
    }

    function Nl(YY, QY, bY) {
      var lY = hl.exec(QY.slice(bY, bY + 4));
      return lY ? (YY.y = +lY[0], bY + lY[0].length) : -1
    }

    function Il(YY, QY, bY) {
      var lY = hl.exec(QY.slice(bY, bY + 2));
      return lY ? (YY.y = +lY[0] + (+lY[0] > 68 ? 1900 : 2e3), bY + lY[0].length) : -1
    }

    function sl(YY, QY, bY) {
      var lY = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(QY.slice(bY, bY + 6));
      return lY ? (YY.Z = lY[1] ? 0 : -(lY[2] + (lY[3] || "00")), bY + lY[0].length) : -1
    }

    function nl(YY, QY, bY) {
      var lY = hl.exec(QY.slice(bY, bY + 1));
      return lY ? (YY.q = 3 * lY[0] - 3, bY + lY[0].length) : -1
    }

    function Ml(YY, QY, bY) {
      var lY = hl.exec(QY.slice(bY, bY + 2));
      return lY ? (YY.m = lY[0] - 1, bY + lY[0].length) : -1
    }

    function al(YY, QY, bY) {
      var lY = hl.exec(QY.slice(bY, bY + 2));
      return lY ? (YY.d = +lY[0], bY + lY[0].length) : -1
    }

    function Xl(YY, QY, bY) {
      var lY = hl.exec(QY.slice(bY, bY + 3));
      return lY ? (YY.m = 0, YY.d = +lY[0], bY + lY[0].length) : -1
    }

    function Tl(YY, QY, bY) {
      var lY = hl.exec(QY.slice(bY, bY + 2));
      return lY ? (YY.H = +lY[0], bY + lY[0].length) : -1
    }

    function Rl(YY, QY, bY) {
      var lY = hl.exec(QY.slice(bY, bY + 2));
      return lY ? (YY.M = +lY[0], bY + lY[0].length) : -1
    }

    function Sl(YY, QY, bY) {
      var lY = hl.exec(QY.slice(bY, bY + 2));
      return lY ? (YY.S = +lY[0], bY + lY[0].length) : -1
    }

    function Jl(YY, QY, bY) {
      var lY = hl.exec(QY.slice(bY, bY + 3));
      return lY ? (YY.L = +lY[0], bY + lY[0].length) : -1
    }

    function kl(YY, QY, bY) {
      var lY = hl.exec(QY.slice(bY, bY + 6));
      return lY ? (YY.L = Math.floor(lY[0] / 1e3), bY + lY[0].length) : -1
    }

    function YH(YY, QY, bY) {
      var lY = wl.exec(QY.slice(bY, bY + 1));
      return lY ? bY + lY[0].length : -1
    }

    function QH(YY, QY, bY) {
      var lY = hl.exec(QY.slice(bY));
      return lY ? (YY.Q = +lY[0], bY + lY[0].length) : -1
    }

    function bH(YY, QY, bY) {
      var lY = hl.exec(QY.slice(bY));
      return lY ? (YY.s = +lY[0], bY + lY[0].length) : -1
    }

    function lH(YY, QY) {
      return gl(YY.getDate(), QY, 2)
    }

    function HH(YY, QY) {
      return gl(YY.getHours(), QY, 2)
    }

    function vH(YY, QY) {
      return gl(YY.getHours() % 12 || 12, QY, 2)
    }

    function qH(YY, QY) {
      return gl(1 + ab.count(ol(YY), YY), QY, 3)
    }

    function BH(YY, QY) {
      return gl(YY.getMilliseconds(), QY, 3)
    }

    function VH(YY, QY) {
      return BH(YY, QY) + "000"
    }

    function yH(YY, QY) {
      return gl(YY.getMonth() + 1, QY, 2)
    }

    function pH(YY, QY) {
      return gl(YY.getMinutes(), QY, 2)
    }

    function ZH(YY, QY) {
      return gl(YY.getSeconds(), QY, 2)
    }

    function fH(YY) {
      var QY = YY.getDay();
      return 0 === QY ? 7 : QY
    }

    function CH(YY, QY) {
      return gl(Sb.count(ol(YY) - 1, YY), QY, 2)
    }

    function oH(YY) {
      var QY = YY.getDay();
      return QY >= 4 || 0 === QY ? Ql(YY) : Ql.ceil(YY)
    }

    function FH(YY, QY) {
      return YY = oH(YY), gl(Ql.count(ol(YY), YY) + (4 === ol(YY).getDay()), QY, 2)
    }

    function xH(YY) {
      return YY.getDay()
    }

    function KH(YY, QY) {
      return gl(Jb.count(ol(YY) - 1, YY), QY, 2)
    }

    function eH(YY, QY) {
      return gl(YY.getFullYear() % 100, QY, 2)
    }

    function DH(YY, QY) {
      return gl((YY = oH(YY)).getFullYear() % 100, QY, 2)
    }

    function GH(YY, QY) {
      return gl(YY.getFullYear() % 1e4, QY, 4)
    }

    function AH(YY, QY) {
      var bY = YY.getDay();
      return gl((YY = bY >= 4 || 0 === bY ? Ql(YY) : Ql.ceil(YY)).getFullYear() % 1e4, QY, 4)
    }

    function LH(YY) {
      var QY = YY.getTimezoneOffset();
      return (QY > 0 ? "-" : (QY *= -1, "+")) + gl(QY / 60 | 0, "0", 2) + gl(QY % 60, "0", 2)
    }

    function mH(YY, QY) {
      return gl(YY.getUTCDate(), QY, 2)
    }

    function PH(YY, QY) {
      return gl(YY.getUTCHours(), QY, 2)
    }

    function rH(YY, QY) {
      return gl(YY.getUTCHours() % 12 || 12, QY, 2)
    }

    function jH(YY, QY) {
      return gl(1 + Xb.count(Fl(YY), YY), QY, 3)
    }

    function cH(YY, QY) {
      return gl(YY.getUTCMilliseconds(), QY, 3)
    }

    function hH(YY, QY) {
      return cH(YY, QY) + "000"
    }

    function wH(YY, QY) {
      return gl(YY.getUTCMonth() + 1, QY, 2)
    }

    function dH(YY, QY) {
      return gl(YY.getUTCMinutes(), QY, 2)
    }

    function gH(YY, QY) {
      return gl(YY.getUTCSeconds(), QY, 2)
    }

    function zH(YY) {
      var QY = YY.getUTCDay();
      return 0 === QY ? 7 : QY
    }

    function iH(YY, QY) {
      return gl(vl.count(Fl(YY) - 1, YY), QY, 2)
    }

    function uH(YY) {
      var QY = YY.getUTCDay();
      return QY >= 4 || 0 === QY ? yl(YY) : yl.ceil(YY)
    }

    function OH(YY, QY) {
      return YY = uH(YY), gl(yl.count(Fl(YY), YY) + (4 === Fl(YY).getUTCDay()), QY, 2)
    }

    function WH(YY) {
      return YY.getUTCDay()
    }

    function tH(YY, QY) {
      return gl(ql.count(Fl(YY) - 1, YY), QY, 2)
    }

    function EH(YY, QY) {
      return gl(YY.getUTCFullYear() % 100, QY, 2)
    }

    function UH(YY, QY) {
      return gl((YY = uH(YY)).getUTCFullYear() % 100, QY, 2)
    }

    function NH(YY, QY) {
      return gl(YY.getUTCFullYear() % 1e4, QY, 4)
    }

    function IH(YY, QY) {
      var bY = YY.getUTCDay();
      return gl((YY = bY >= 4 || 0 === bY ? yl(YY) : yl.ceil(YY)).getUTCFullYear() % 1e4, QY, 4)
    }

    function sH() {
      return "+0000"
    }

    function nH() {
      return "%"
    }

    function MH(YY) {
      return +YY
    }

    function aH(YY) {
      return Math.floor(+YY / 1e3)
    }

    function XH(YY) {
      return new Date(YY)
    }

    function TH(YY) {
      return YY instanceof Date ? +YY : +new Date(+YY)
    }

    function RH(YY, QY, bY, lY, HY, vY, qY, BY, VY, yY) {
      var pY = cQ(),
        ZY = pY.invert,
        fY = pY.domain,
        CY = yY(".%L"),
        oY = yY(":%S"),
        FY = yY("%I:%M"),
        xY = yY("%I %p"),
        KY = yY("%a %d"),
        eY = yY("%b %d"),
        DY = yY("%B"),
        GY = yY("%Y");

      function AY(YY) {
        return (VY(YY) < YY ? CY : BY(YY) < YY ? oY : qY(YY) < YY ? FY : vY(YY) < YY ? xY : lY(YY) < YY ? HY(YY) < YY ? KY : eY : bY(YY) < YY ? DY : GY)(YY)
      }
      return pY.invert = function(YY) {
        return new Date(ZY(YY))
      }, pY.domain = function(YY) {
        return arguments.length ? fY(Array.from(YY, TH)) : fY().map(XH)
      }, pY.ticks = function(QY) {
        var bY = fY();
        return YY(bY[0], bY[bY.length - 1], null == QY ? 10 : QY)
      }, pY.tickFormat = function(YY, QY) {
        return null == QY ? AY : yY(QY)
      }, pY.nice = function(YY) {
        var bY = fY();
        return YY && "function" === typeof YY.range || (YY = QY(bY[0], bY[bY.length - 1], null == YY ? 10 : YY)), YY ? fY(RQ(bY, YY)) : pY
      }, pY.copy = function() {
        return rQ(pY, RH(YY, QY, bY, lY, HY, vY, qY, BY, VY, yY))
      }, pY
    }

    function SH() {
      return wQ.f.apply(RH(Dl, Gl, ol, fl, Sb, ab, nb, Ib, Nb, rl).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments)
    }

    function JH() {
      return wQ.f.apply(RH(Kl, el, Fl, Cl, vl, Xb, Mb, sb, Nb, jl).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]), arguments)
    }

    function kH() {
      var YY, QY, bY, lY, HY, vY = 0,
        qY = 1,
        BY = AQ,
        VY = !1;

      function yY(QY) {
        return null == QY || isNaN(QY = +QY) ? HY : BY(0 === bY ? .5 : (QY = (lY(QY) - YY) * bY, VY ? Math.max(0, Math.min(1, QY)) : QY))
      }

      function pY(YY) {
        return function(QY) {
          var bY, lY;
          return arguments.length ? ([bY, lY] = QY, BY = YY(bY, lY), yY) : [BY(0), BY(1)]
        }
      }
      return yY.domain = function(HY) {
          return arguments.length ? ([vY, qY] = HY, YY = lY(vY = +vY), QY = lY(qY = +qY), bY = YY === QY ? 0 : 1 / (QY - YY), yY) : [vY, qY]
        }, yY.clamp = function(YY) {
          return arguments.length ? (VY = !!YY, yY) : VY
        }, yY.interpolator = function(YY) {
          return arguments.length ? (BY = YY, yY) : BY
        }, yY.range = pY(KQ), yY.rangeRound = pY(eQ), yY.unknown = function(YY) {
          return arguments.length ? (HY = YY, yY) : HY
        },
        function(HY) {
          return lY = HY, YY = HY(vY), QY = HY(qY), bY = YY === QY ? 0 : 1 / (QY - YY), yY
        }
    }

    function Yv(YY, QY) {
      return QY.domain(YY.domain()).interpolator(YY.interpolator()).clamp(YY.clamp()).unknown(YY.unknown())
    }

    function Qv() {
      var YY = aQ(kH()(AQ));
      return YY.copy = function() {
        return Yv(YY, Qv())
      }, wQ.d.apply(YY, arguments)
    }

    function bv() {
      var YY = lb(kH()).domain([1, 10]);
      return YY.copy = function() {
        return Yv(YY, bv()).base(YY.base())
      }, wQ.d.apply(YY, arguments)
    }

    function lv() {
      var YY = Bb(kH());
      return YY.copy = function() {
        return Yv(YY, lv()).constant(YY.constant())
      }, wQ.d.apply(YY, arguments)
    }

    function Hv() {
      var YY = Cb(kH());
      return YY.copy = function() {
        return Yv(YY, Hv()).exponent(YY.exponent())
      }, wQ.d.apply(YY, arguments)
    }

    function vv() {
      return Hv.apply(null, arguments).exponent(.5)
    }

    function qv() {
      var YY = [],
        QY = AQ;

      function bY(bY) {
        if (null != bY && !isNaN(bY = +bY)) return QY((DY(YY, bY, 1) - 1) / (YY.length - 1))
      }
      return bY.domain = function(QY) {
        if (!arguments.length) return YY.slice();
        YY = [];
        for (let bY of QY) null == bY || isNaN(bY = +bY) || YY.push(bY);
        return YY.sort(fY), bY
      }, bY.interpolator = function(YY) {
        return arguments.length ? (QY = YY, bY) : QY
      }, bY.range = function() {
        return YY.map(((bY, lY) => QY(lY / (YY.length - 1))))
      }, bY.quantiles = function(QY) {
        return Array.from({
          length: QY + 1
        }, ((bY, lY) => Pb(YY, lY / QY)))
      }, bY.copy = function() {
        return qv(QY).domain(YY)
      }, wQ.d.apply(bY, arguments)
    }

    function Bv() {
      var YY, QY, bY, lY, HY, vY, qY, BY = 0,
        VY = .5,
        yY = 1,
        pY = 1,
        ZY = AQ,
        fY = !1;

      function CY(YY) {
        return isNaN(YY = +YY) ? qY : (YY = .5 + ((YY = +vY(YY)) - QY) * (pY * YY < pY * QY ? lY : HY), ZY(fY ? Math.max(0, Math.min(1, YY)) : YY))
      }

      function oY(YY) {
        return function(QY) {
          var bY, lY, HY;
          return arguments.length ? ([bY, lY, HY] = QY, ZY = function(YY, QY) {
            void 0 === QY && (QY = YY, YY = KQ);
            for (var bY = 0, lY = QY.length - 1, HY = QY[0], vY = new Array(lY < 0 ? 0 : lY); bY < lY;) vY[bY] = YY(HY, HY = QY[++bY]);
            return function(YY) {
              var QY = Math.max(0, Math.min(lY - 1, Math.floor(YY *= lY)));
              return vY[QY](YY - QY)
            }
          }(YY, [bY, lY, HY]), CY) : [ZY(0), ZY(.5), ZY(1)]
        }
      }
      return CY.domain = function(qY) {
          return arguments.length ? ([BY, VY, yY] = qY, YY = vY(BY = +BY), QY = vY(VY = +VY), bY = vY(yY = +yY), lY = YY === QY ? 0 : .5 / (QY - YY), HY = QY === bY ? 0 : .5 / (bY - QY), pY = QY < YY ? -1 : 1, CY) : [BY, VY, yY]
        }, CY.clamp = function(YY) {
          return arguments.length ? (fY = !!YY, CY) : fY
        }, CY.interpolator = function(YY) {
          return arguments.length ? (ZY = YY, CY) : ZY
        }, CY.range = oY(KQ), CY.rangeRound = oY(eQ), CY.unknown = function(YY) {
          return arguments.length ? (qY = YY, CY) : qY
        },
        function(qY) {
          return vY = qY, YY = qY(BY), QY = qY(VY), bY = qY(yY), lY = YY === QY ? 0 : .5 / (QY - YY), HY = QY === bY ? 0 : .5 / (bY - QY), pY = QY < YY ? -1 : 1, CY
        }
    }

    function Vv() {
      var YY = aQ(Bv()(AQ));
      return YY.copy = function() {
        return Yv(YY, Vv())
      }, wQ.d.apply(YY, arguments)
    }

    function yv() {
      var YY = lb(Bv()).domain([.1, 1, 10]);
      return YY.copy = function() {
        return Yv(YY, yv()).base(YY.base())
      }, wQ.d.apply(YY, arguments)
    }

    function pv() {
      var YY = Bb(Bv());
      return YY.copy = function() {
        return Yv(YY, pv()).constant(YY.constant())
      }, wQ.d.apply(YY, arguments)
    }

    function Zv() {
      var YY = Cb(Bv());
      return YY.copy = function() {
        return Yv(YY, Zv()).exponent(YY.exponent())
      }, wQ.d.apply(YY, arguments)
    }

    function fv() {
      return Zv.apply(null, arguments).exponent(.5)
    }

    function Cv(YY, QY) {
      if ((HY = YY.length) > 1)
        for (var bY, lY, HY, vY = 1, qY = YY[QY[0]], BY = qY.length; vY < HY; ++vY)
          for (lY = qY, qY = YY[QY[vY]], bY = 0; bY < BY; ++bY) qY[bY][1] += qY[bY][0] = isNaN(lY[bY][1]) ? lY[bY][0] : lY[bY][1]
    }! function(YY) {
      Pl = function(YY) {
        var QY = YY.dateTime,
          bY = YY.date,
          lY = YY.time,
          HY = YY.periods,
          vY = YY.days,
          qY = YY.shortDays,
          BY = YY.months,
          VY = YY.shortMonths,
          yY = il(HY),
          pY = ul(HY),
          ZY = il(vY),
          fY = ul(vY),
          CY = il(qY),
          oY = ul(qY),
          FY = il(BY),
          xY = ul(BY),
          KY = il(VY),
          eY = ul(VY),
          DY = {
            a: function(YY) {
              return qY[YY.getDay()]
            },
            A: function(YY) {
              return vY[YY.getDay()]
            },
            b: function(YY) {
              return VY[YY.getMonth()]
            },
            B: function(YY) {
              return BY[YY.getMonth()]
            },
            c: null,
            d: lH,
            e: lH,
            f: VH,
            g: DH,
            G: AH,
            H: HH,
            I: vH,
            j: qH,
            L: BH,
            m: yH,
            M: pH,
            p: function(YY) {
              return HY[+(YY.getHours() >= 12)]
            },
            q: function(YY) {
              return 1 + ~~(YY.getMonth() / 3)
            },
            Q: MH,
            s: aH,
            S: ZH,
            u: fH,
            U: CH,
            V: FH,
            w: xH,
            W: KH,
            x: null,
            X: null,
            y: eH,
            Y: GH,
            Z: LH,
            "%": nH
          },
          GY = {
            a: function(YY) {
              return qY[YY.getUTCDay()]
            },
            A: function(YY) {
              return vY[YY.getUTCDay()]
            },
            b: function(YY) {
              return VY[YY.getUTCMonth()]
            },
            B: function(YY) {
              return BY[YY.getUTCMonth()]
            },
            c: null,
            d: mH,
            e: mH,
            f: hH,
            g: UH,
            G: IH,
            H: PH,
            I: rH,
            j: jH,
            L: cH,
            m: wH,
            M: dH,
            p: function(YY) {
              return HY[+(YY.getUTCHours() >= 12)]
            },
            q: function(YY) {
              return 1 + ~~(YY.getUTCMonth() / 3)
            },
            Q: MH,
            s: aH,
            S: gH,
            u: zH,
            U: iH,
            V: OH,
            w: WH,
            W: tH,
            x: null,
            X: null,
            y: EH,
            Y: NH,
            Z: sH,
            "%": nH
          },
          AY = {
            a: function(YY, QY, bY) {
              var lY = CY.exec(QY.slice(bY));
              return lY ? (YY.w = oY.get(lY[0].toLowerCase()), bY + lY[0].length) : -1
            },
            A: function(YY, QY, bY) {
              var lY = ZY.exec(QY.slice(bY));
              return lY ? (YY.w = fY.get(lY[0].toLowerCase()), bY + lY[0].length) : -1
            },
            b: function(YY, QY, bY) {
              var lY = KY.exec(QY.slice(bY));
              return lY ? (YY.m = eY.get(lY[0].toLowerCase()), bY + lY[0].length) : -1
            },
            B: function(YY, QY, bY) {
              var lY = FY.exec(QY.slice(bY));
              return lY ? (YY.m = xY.get(lY[0].toLowerCase()), bY + lY[0].length) : -1
            },
            c: function(YY, bY, lY) {
              return PY(YY, QY, bY, lY)
            },
            d: al,
            e: al,
            f: kl,
            g: Il,
            G: Nl,
            H: Tl,
            I: Tl,
            j: Xl,
            L: Jl,
            m: Ml,
            M: Rl,
            p: function(YY, QY, bY) {
              var lY = yY.exec(QY.slice(bY));
              return lY ? (YY.p = pY.get(lY[0].toLowerCase()), bY + lY[0].length) : -1
            },
            q: nl,
            Q: QH,
            s: bH,
            S: Sl,
            u: Wl,
            U: tl,
            V: El,
            w: Ol,
            W: Ul,
            x: function(YY, QY, lY) {
              return PY(YY, bY, QY, lY)
            },
            X: function(YY, QY, bY) {
              return PY(YY, lY, QY, bY)
            },
            y: Il,
            Y: Nl,
            Z: sl,
            "%": YH
          };

        function LY(YY, QY) {
          return function(bY) {
            var lY, HY, vY, qY = [],
              BY = -1,
              VY = 0,
              yY = YY.length;
            for (bY instanceof Date || (bY = new Date(+bY)); ++BY < yY;) 37 === YY.charCodeAt(BY) && (qY.push(YY.slice(VY, BY)), null != (HY = cl[lY = YY.charAt(++BY)]) ? lY = YY.charAt(++BY) : HY = "e" === lY ? " " : "0", (vY = QY[lY]) && (lY = vY(bY, HY)), qY.push(lY), VY = BY + 1);
            return qY.push(YY.slice(VY, BY)), qY.join("")
          }
        }

        function mY(YY, QY) {
          return function(bY) {
            var lY, HY, vY = ml(1900, void 0, 1);
            if (PY(vY, YY, bY += "", 0) != bY.length) return null;
            if ("Q" in vY) return new Date(vY.Q);
            if ("s" in vY) return new Date(1e3 * vY.s + ("L" in vY ? vY.L : 0));
            if (QY && !("Z" in vY) && (vY.Z = 0), "p" in vY && (vY.H = vY.H % 12 + 12 * vY.p), void 0 === vY.m && (vY.m = "q" in vY ? vY.q : 0), "V" in vY) {
              if (vY.V < 1 || vY.V > 53) return null;
              "w" in vY || (vY.w = 1), "Z" in vY ? (HY = (lY = Ll(ml(vY.y, 0, 1))).getUTCDay(), lY = HY > 4 || 0 === HY ? ql.ceil(lY) : ql(lY), lY = Xb.offset(lY, 7 * (vY.V - 1)), vY.y = lY.getUTCFullYear(), vY.m = lY.getUTCMonth(), vY.d = lY.getUTCDate() + (vY.w + 6) % 7) : (HY = (lY = Al(ml(vY.y, 0, 1))).getDay(), lY = HY > 4 || 0 === HY ? Jb.ceil(lY) : Jb(lY), lY = ab.offset(lY, 7 * (vY.V - 1)), vY.y = lY.getFullYear(), vY.m = lY.getMonth(), vY.d = lY.getDate() + (vY.w + 6) % 7)
            } else("W" in vY || "U" in vY) && ("w" in vY || (vY.w = "u" in vY ? vY.u % 7 : "W" in vY ? 1 : 0), HY = "Z" in vY ? Ll(ml(vY.y, 0, 1)).getUTCDay() : Al(ml(vY.y, 0, 1)).getDay(), vY.m = 0, vY.d = "W" in vY ? (vY.w + 6) % 7 + 7 * vY.W - (HY + 5) % 7 : vY.w + 7 * vY.U - (HY + 6) % 7);
            return "Z" in vY ? (vY.H += vY.Z / 100 | 0, vY.M += vY.Z % 100, Ll(vY)) : Al(vY)
          }
        }

        function PY(YY, QY, bY, lY) {
          for (var HY, vY, qY = 0, BY = QY.length, VY = bY.length; qY < BY;) {
            if (lY >= VY) return -1;
            if (37 === (HY = QY.charCodeAt(qY++))) {
              if (HY = QY.charAt(qY++), !(vY = AY[HY in cl ? QY.charAt(qY++) : HY]) || (lY = vY(YY, bY, lY)) < 0) return -1
            } else if (HY != bY.charCodeAt(lY++)) return -1
          }
          return lY
        }
        return DY.x = LY(bY, DY), DY.X = LY(lY, DY), DY.c = LY(QY, DY), GY.x = LY(bY, GY), GY.X = LY(lY, GY), GY.c = LY(QY, GY), {
          format: function(YY) {
            var QY = LY(YY += "", DY);
            return QY.toString = function() {
              return YY
            }, QY
          },
          parse: function(YY) {
            var QY = mY(YY += "", !1);
            return QY.toString = function() {
              return YY
            }, QY
          },
          utcFormat: function(YY) {
            var QY = LY(YY += "", GY);
            return QY.toString = function() {
              return YY
            }, QY
          },
          utcParse: function(YY) {
            var QY = mY(YY += "", !0);
            return QY.toString = function() {
              return YY
            }, QY
          }
        }
      }(YY), rl = Pl.format, Pl.parse, jl = Pl.utcFormat, Pl.utcParse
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
    var ov = bY(8936),
      Fv = bY(8810);

    function xv(YY) {
      for (var QY = YY.length, bY = new Array(QY); --QY >= 0;) bY[QY] = QY;
      return bY
    }

    function Kv(YY, QY) {
      return YY[QY]
    }

    function ev(YY) {
      const QY = [];
      return QY.key = YY, QY
    }
    var Dv = bY(8873),
      Gv = bY.n(Dv),
      Av = bY(8897),
      Lv = bY.n(Av),
      mv = bY(8065),
      Pv = bY.n(mv),
      rv = bY(7912),
      jv = bY.n(rv),
      cv = bY(7805),
      hv = bY.n(cv),
      wv = bY(7829),
      dv = bY.n(wv),
      gv = bY(8904),
      zv = bY.n(gv),
      iv = bY(7815),
      uv = bY.n(iv),
      Ov = bY(8755),
      Wv = bY.n(Ov),
      tv = bY(8912),
      Ev = bY.n(tv),
      Uv = bY(8177),
      Nv = bY.n(Uv),
      Iv = bY(8918),
      sv = bY.n(Iv);

    function nv(YY) {
      return function(YY) {
        if (Array.isArray(YY)) return Mv(YY)
      }(YY) || function(YY) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(YY)) return Array.from(YY)
      }(YY) || function(YY, QY) {
        if (!YY) return;
        if ("string" === typeof YY) return Mv(YY, QY);
        var bY = Object.prototype.toString.call(YY).slice(8, -1);
        "Object" === bY && YY.constructor && (bY = YY.constructor.name);
        if ("Map" === bY || "Set" === bY) return Array.from(YY);
        if ("Arguments" === bY || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(bY)) return Mv(YY, QY)
      }(YY) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Mv(YY, QY) {
      (null == QY || QY > YY.length) && (QY = YY.length);
      for (var bY = 0, lY = new Array(QY); bY < QY; bY++) lY[bY] = YY[bY];
      return lY
    }
    var av = function(YY) {
        return YY
      },
      Xv = {
        "@@functional/placeholder": !0
      },
      Tv = function(YY) {
        return YY === Xv
      },
      Rv = function(YY) {
        return function QY() {
          return 0 === arguments.length || 1 === arguments.length && Tv(arguments.length <= 0 ? void 0 : arguments[0]) ? QY : YY.apply(void 0, arguments)
        }
      },
      Sv = function YY(QY, bY) {
        return 1 === QY ? bY : Rv((function() {
          for (var lY = arguments.length, HY = new Array(lY), vY = 0; vY < lY; vY++) HY[vY] = arguments[vY];
          var qY = HY.filter((function(YY) {
            return YY !== Xv
          })).length;
          return qY >= QY ? bY.apply(void 0, HY) : YY(QY - qY, Rv((function() {
            for (var YY = arguments.length, QY = new Array(YY), lY = 0; lY < YY; lY++) QY[lY] = arguments[lY];
            var vY = HY.map((function(YY) {
              return Tv(YY) ? QY.shift() : YY
            }));
            return bY.apply(void 0, nv(vY).concat(QY))
          })))
        }))
      },
      Jv = function(YY) {
        return Sv(YY.length, YY)
      },
      kv = function(YY, QY) {
        for (var bY = [], lY = YY; lY < QY; ++lY) bY[lY - YY] = lY;
        return bY
      },
      Yq = Jv((function(YY, QY) {
        return Array.isArray(QY) ? QY.map(YY) : Object.keys(QY).map((function(YY) {
          return QY[YY]
        })).map(YY)
      })),
      Qq = function() {
        for (var YY = arguments.length, QY = new Array(YY), bY = 0; bY < YY; bY++) QY[bY] = arguments[bY];
        if (!QY.length) return av;
        var lY = QY.reverse(),
          HY = lY[0],
          vY = lY.slice(1);
        return function() {
          return vY.reduce((function(YY, QY) {
            return QY(YY)
          }), HY.apply(void 0, arguments))
        }
      },
      bq = function(YY) {
        return Array.isArray(YY) ? YY.reverse() : YY.split("").reverse.join("")
      },
      lq = function(YY) {
        var QY = null,
          bY = null;
        return function() {
          for (var lY = arguments.length, HY = new Array(lY), vY = 0; vY < lY; vY++) HY[vY] = arguments[vY];
          return QY && HY.every((function(YY, bY) {
            return YY === QY[bY]
          })) ? bY : (QY = HY, bY = YY.apply(void 0, HY))
        }
      };
    const Hq = {
      rangeStep: function(YY, QY, bY) {
        for (var lY = new(sv())(YY), HY = 0, vY = []; lY.lt(QY) && HY < 1e5;) vY.push(lY.toNumber()), lY = lY.add(bY), HY++;
        return vY
      },
      getDigitCount: function(YY) {
        return 0 === YY ? 1 : Math.floor(new(sv())(YY).abs().log(10).toNumber()) + 1
      },
      interpolateNumber: Jv((function(YY, QY, bY) {
        var lY = +YY;
        return lY + bY * (+QY - lY)
      })),
      uninterpolateNumber: Jv((function(YY, QY, bY) {
        var lY = QY - +YY;
        return (bY - YY) / (lY = lY || 1 / 0)
      })),
      uninterpolateTruncation: Jv((function(YY, QY, bY) {
        var lY = QY - +YY;
        return lY = lY || 1 / 0, Math.max(0, Math.min(1, (bY - YY) / lY))
      }))
    };

    function vq(YY) {
      return function(YY) {
        if (Array.isArray(YY)) return Vq(YY)
      }(YY) || function(YY) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(YY)) return Array.from(YY)
      }(YY) || Bq(YY) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function qq(YY, QY) {
      return function(YY) {
        if (Array.isArray(YY)) return YY
      }(YY) || function(YY, QY) {
        if ("undefined" === typeof Symbol || !(Symbol.iterator in Object(YY))) return;
        var bY = [],
          lY = !0,
          HY = !1,
          vY = void 0;
        try {
          for (var qY, BY = YY[Symbol.iterator](); !(lY = (qY = BY.next()).done) && (bY.push(qY.value), !QY || bY.length !== QY); lY = !0);
        } catch (VY) {
          HY = !0, vY = VY
        } finally {
          try {
            lY || null == BY.return || BY.return()
          } finally {
            if (HY) throw vY
          }
        }
        return bY
      }(YY, QY) || Bq(YY, QY) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Bq(YY, QY) {
      if (YY) {
        if ("string" === typeof YY) return Vq(YY, QY);
        var bY = Object.prototype.toString.call(YY).slice(8, -1);
        return "Object" === bY && YY.constructor && (bY = YY.constructor.name), "Map" === bY || "Set" === bY ? Array.from(YY) : "Arguments" === bY || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(bY) ? Vq(YY, QY) : void 0
      }
    }

    function Vq(YY, QY) {
      (null == QY || QY > YY.length) && (QY = YY.length);
      for (var bY = 0, lY = new Array(QY); bY < QY; bY++) lY[bY] = YY[bY];
      return lY
    }

    function yq(YY) {
      var QY = qq(YY, 2),
        bY = QY[0],
        lY = QY[1],
        HY = bY,
        vY = lY;
      return bY > lY && (HY = lY, vY = bY), [HY, vY]
    }

    function pq(YY, QY, bY) {
      if (YY.lte(0)) return new(sv())(0);
      var lY = Hq.getDigitCount(YY.toNumber()),
        HY = new(sv())(10).pow(lY),
        vY = YY.div(HY),
        qY = 1 !== lY ? .05 : .1,
        BY = new(sv())(Math.ceil(vY.div(qY).toNumber())).add(bY).mul(qY).mul(HY);
      return QY ? BY : new(sv())(Math.ceil(BY))
    }

    function Zq(YY, QY, bY) {
      var lY = 1,
        HY = new(sv())(YY);
      if (!HY.isint() && bY) {
        var vY = Math.abs(YY);
        vY < 1 ? (lY = new(sv())(10).pow(Hq.getDigitCount(YY) - 1), HY = new(sv())(Math.floor(HY.div(lY).toNumber())).mul(lY)) : vY > 1 && (HY = new(sv())(Math.floor(YY)))
      } else 0 === YY ? HY = new(sv())(Math.floor((QY - 1) / 2)) : bY || (HY = new(sv())(Math.floor(YY)));
      var qY = Math.floor((QY - 1) / 2);
      return Qq(Yq((function(YY) {
        return HY.add(new(sv())(YY - qY).mul(lY)).toNumber()
      })), kv)(0, QY)
    }

    function fq(YY, QY, bY, lY) {
      var HY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      if (!Number.isFinite((QY - YY) / (bY - 1))) return {
        step: new(sv())(0),
        tickMin: new(sv())(0),
        tickMax: new(sv())(0)
      };
      var vY, qY = pq(new(sv())(QY).sub(YY).div(bY - 1), lY, HY);
      vY = YY <= 0 && QY >= 0 ? new(sv())(0) : (vY = new(sv())(YY).add(QY).div(2)).sub(new(sv())(vY).mod(qY));
      var BY = Math.ceil(vY.sub(YY).div(qY).toNumber()),
        VY = Math.ceil(new(sv())(QY).sub(vY).div(qY).toNumber()),
        yY = BY + VY + 1;
      return yY > bY ? fq(YY, QY, bY, lY, HY + 1) : (yY < bY && (VY = QY > 0 ? VY + (bY - yY) : VY, BY = QY > 0 ? BY : BY + (bY - yY)), {
        step: qY,
        tickMin: vY.sub(new(sv())(BY).mul(qY)),
        tickMax: vY.add(new(sv())(VY).mul(qY))
      })
    }
    var Cq = lq((function(YY) {
        var QY = qq(YY, 2),
          bY = QY[0],
          lY = QY[1],
          HY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          vY = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          qY = Math.max(HY, 2),
          BY = qq(yq([bY, lY]), 2),
          VY = BY[0],
          yY = BY[1];
        if (VY === -1 / 0 || yY === 1 / 0) {
          var pY = yY === 1 / 0 ? [VY].concat(vq(kv(0, HY - 1).map((function() {
            return 1 / 0
          })))) : [].concat(vq(kv(0, HY - 1).map((function() {
            return -1 / 0
          }))), [yY]);
          return bY > lY ? bq(pY) : pY
        }
        if (VY === yY) return Zq(VY, HY, vY);
        var ZY = fq(VY, yY, qY, vY),
          fY = ZY.step,
          CY = ZY.tickMin,
          oY = ZY.tickMax,
          FY = Hq.rangeStep(CY, oY.add(new(sv())(.1).mul(fY)), fY);
        return bY > lY ? bq(FY) : FY
      })),
      oq = (lq((function(YY) {
        var QY = qq(YY, 2),
          bY = QY[0],
          lY = QY[1],
          HY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          vY = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          qY = Math.max(HY, 2),
          BY = qq(yq([bY, lY]), 2),
          VY = BY[0],
          yY = BY[1];
        if (VY === -1 / 0 || yY === 1 / 0) return [bY, lY];
        if (VY === yY) return Zq(VY, HY, vY);
        var pY = pq(new(sv())(yY).sub(VY).div(qY - 1), vY, 0),
          ZY = Qq(Yq((function(YY) {
            return new(sv())(VY).add(new(sv())(YY).mul(pY)).toNumber()
          })), kv)(0, qY).filter((function(YY) {
            return YY >= VY && YY <= yY
          }));
        return bY > lY ? bq(ZY) : ZY
      })), lq((function(YY, QY) {
        var bY = qq(YY, 2),
          lY = bY[0],
          HY = bY[1],
          vY = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          qY = qq(yq([lY, HY]), 2),
          BY = qY[0],
          VY = qY[1];
        if (BY === -1 / 0 || VY === 1 / 0) return [lY, HY];
        if (BY === VY) return [BY];
        var yY = Math.max(QY, 2),
          pY = pq(new(sv())(VY).sub(BY).div(yY - 1), vY, 0),
          ZY = [].concat(vq(Hq.rangeStep(new(sv())(BY), new(sv())(VY).sub(new(sv())(.99).mul(pY)), pY)), [VY]);
        return lY > HY ? bq(ZY) : ZY
      }))),
      Fq = bY(8923),
      xq = bY(7801),
      Kq = bY(8076),
      eq = bY(8927);

    function Dq(YY) {
      return Dq = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, Dq(YY)
    }

    function Gq(YY) {
      return function(YY) {
        if (Array.isArray(YY)) return Aq(YY)
      }(YY) || function(YY) {
        if ("undefined" !== typeof Symbol && null != YY[Symbol.iterator] || null != YY["@@iterator"]) return Array.from(YY)
      }(YY) || function(YY, QY) {
        if (!YY) return;
        if ("string" === typeof YY) return Aq(YY, QY);
        var bY = Object.prototype.toString.call(YY).slice(8, -1);
        "Object" === bY && YY.constructor && (bY = YY.constructor.name);
        if ("Map" === bY || "Set" === bY) return Array.from(YY);
        if ("Arguments" === bY || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(bY)) return Aq(YY, QY)
      }(YY) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Aq(YY, QY) {
      (null == QY || QY > YY.length) && (QY = YY.length);
      for (var bY = 0, lY = new Array(QY); bY < QY; bY++) lY[bY] = YY[bY];
      return lY
    }

    function Lq(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function mq(YY) {
      for (var QY = 1; QY < arguments.length; QY++) {
        var bY = null != arguments[QY] ? arguments[QY] : {};
        QY % 2 ? Lq(Object(bY), !0).forEach((function(QY) {
          Pq(YY, QY, bY[QY])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : Lq(Object(bY)).forEach((function(QY) {
          Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
        }))
      }
      return YY
    }

    function Pq(YY, QY, bY) {
      return (QY = function(YY) {
        var QY = function(YY, QY) {
          if ("object" != Dq(YY) || !YY) return YY;
          var bY = YY[Symbol.toPrimitive];
          if (void 0 !== bY) {
            var lY = bY.call(YY, QY || "default");
            if ("object" != Dq(lY)) return lY;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === QY ? String : Number)(YY)
        }(YY, "string");
        return "symbol" == Dq(QY) ? QY : QY + ""
      }(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }

    function rq(YY, QY, bY) {
      return Pv()(YY) || Pv()(QY) ? bY : (0, xq.z)(QY) ? dv()(YY, QY, bY) : jv()(QY) ? QY(YY) : bY
    }

    function jq(YY, QY, bY, lY) {
      var HY = zv()(YY, (function(YY) {
        return rq(YY, QY)
      }));
      if ("number" === bY) {
        var vY = HY.filter((function(YY) {
          return (0, xq.B)(YY) || parseFloat(YY)
        }));
        return vY.length ? [Lv()(vY), Gv()(vY)] : [1 / 0, -1 / 0]
      }
      return (lY ? HY.filter((function(YY) {
        return !Pv()(YY)
      })) : HY).map((function(YY) {
        return (0, xq.z)(YY) || YY instanceof Date ? YY : ""
      }))
    }
    var cq = function(YY) {
        var QY, bY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          lY = arguments.length > 2 ? arguments[2] : void 0,
          HY = arguments.length > 3 ? arguments[3] : void 0,
          vY = -1,
          qY = null !== (QY = null === bY || void 0 === bY ? void 0 : bY.length) && void 0 !== QY ? QY : 0;
        if (qY <= 1) return 0;
        if (HY && "angleAxis" === HY.axisType && Math.abs(Math.abs(HY.range[1] - HY.range[0]) - 360) <= 1e-6)
          for (var BY = HY.range, VY = 0; VY < qY; VY++) {
            var yY = VY > 0 ? lY[VY - 1].coordinate : lY[qY - 1].coordinate,
              pY = lY[VY].coordinate,
              ZY = VY >= qY - 1 ? lY[0].coordinate : lY[VY + 1].coordinate,
              fY = void 0;
            if ((0, xq.F)(pY - yY) !== (0, xq.F)(ZY - pY)) {
              var CY = [];
              if ((0, xq.F)(ZY - pY) === (0, xq.F)(BY[1] - BY[0])) {
                fY = ZY;
                var oY = pY + BY[1] - BY[0];
                CY[0] = Math.min(oY, (oY + yY) / 2), CY[1] = Math.max(oY, (oY + yY) / 2)
              } else {
                fY = yY;
                var FY = ZY + BY[1] - BY[0];
                CY[0] = Math.min(pY, (FY + pY) / 2), CY[1] = Math.max(pY, (FY + pY) / 2)
              }
              var xY = [Math.min(pY, (fY + pY) / 2), Math.max(pY, (fY + pY) / 2)];
              if (YY > xY[0] && YY <= xY[1] || YY >= CY[0] && YY <= CY[1]) {
                vY = lY[VY].index;
                break
              }
            } else {
              var KY = Math.min(yY, ZY),
                eY = Math.max(yY, ZY);
              if (YY > (KY + pY) / 2 && YY <= (eY + pY) / 2) {
                vY = lY[VY].index;
                break
              }
            }
          } else
            for (var DY = 0; DY < qY; DY++)
              if (0 === DY && YY <= (bY[DY].coordinate + bY[DY + 1].coordinate) / 2 || DY > 0 && DY < qY - 1 && YY > (bY[DY].coordinate + bY[DY - 1].coordinate) / 2 && YY <= (bY[DY].coordinate + bY[DY + 1].coordinate) / 2 || DY === qY - 1 && YY > (bY[DY].coordinate + bY[DY - 1].coordinate) / 2) {
                vY = bY[DY].index;
                break
              } return vY
      },
      hq = function(YY) {
        var QY, bY, lY = YY.type.displayName,
          HY = null !== (QY = YY.type) && void 0 !== QY && QY.defaultProps ? mq(mq({}, YY.type.defaultProps), YY.props) : YY.props,
          vY = HY.stroke,
          qY = HY.fill;
        switch (lY) {
          case "Line":
            bY = vY;
            break;
          case "Area":
          case "Radar":
            bY = vY && "none" !== vY ? vY : qY;
            break;
          default:
            bY = qY
        }
        return bY
      },
      wq = function(YY) {
        var QY = YY.barSize,
          bY = YY.totalSize,
          lY = YY.stackGroups,
          HY = void 0 === lY ? {} : lY;
        if (!HY) return {};
        for (var vY = {}, qY = Object.keys(HY), BY = 0, VY = qY.length; BY < VY; BY++)
          for (var yY = HY[qY[BY]].stackGroups, pY = Object.keys(yY), ZY = 0, fY = pY.length; ZY < fY; ZY++) {
            var CY = yY[pY[ZY]],
              oY = CY.items,
              FY = CY.cateAxisId,
              xY = oY.filter((function(YY) {
                return (0, Kq.m)(YY.type).indexOf("Bar") >= 0
              }));
            if (xY && xY.length) {
              var KY = xY[0].type.defaultProps,
                eY = void 0 !== KY ? mq(mq({}, KY), xY[0].props) : xY[0].props,
                DY = eY.barSize,
                GY = eY[FY];
              vY[GY] || (vY[GY] = []);
              var AY = Pv()(DY) ? QY : DY;
              vY[GY].push({
                item: xY[0],
                stackList: xY.slice(1),
                barSize: Pv()(AY) ? void 0 : (0, xq.q)(AY, bY, 0)
              })
            }
          }
        return vY
      },
      dq = function(YY) {
        var QY = YY.barGap,
          bY = YY.barCategoryGap,
          lY = YY.bandSize,
          HY = YY.sizeList,
          vY = void 0 === HY ? [] : HY,
          qY = YY.maxBarSize,
          BY = vY.length;
        if (BY < 1) return null;
        var VY, yY = (0, xq.q)(QY, lY, 0, !0),
          pY = [];
        if (vY[0].barSize === +vY[0].barSize) {
          var ZY = !1,
            fY = lY / BY,
            CY = vY.reduce((function(YY, QY) {
              return YY + QY.barSize || 0
            }), 0);
          (CY += (BY - 1) * yY) >= lY && (CY -= (BY - 1) * yY, yY = 0), CY >= lY && fY > 0 && (ZY = !0, CY = BY * (fY *= .9));
          var oY = {
            offset: ((lY - CY) / 2 | 0) - yY,
            size: 0
          };
          VY = vY.reduce((function(YY, QY) {
            var bY = {
                item: QY.item,
                position: {
                  offset: oY.offset + oY.size + yY,
                  size: ZY ? fY : QY.barSize
                }
              },
              lY = [].concat(Gq(YY), [bY]);
            return oY = lY[lY.length - 1].position, QY.stackList && QY.stackList.length && QY.stackList.forEach((function(YY) {
              lY.push({
                item: YY,
                position: oY
              })
            })), lY
          }), pY)
        } else {
          var FY = (0, xq.q)(bY, lY, 0, !0);
          lY - 2 * FY - (BY - 1) * yY <= 0 && (yY = 0);
          var xY = (lY - 2 * FY - (BY - 1) * yY) / BY;
          xY > 1 && (xY >>= 0);
          var KY = qY === +qY ? Math.min(xY, qY) : xY;
          VY = vY.reduce((function(YY, QY, bY) {
            var lY = [].concat(Gq(YY), [{
              item: QY.item,
              position: {
                offset: FY + (xY + yY) * bY + (xY - KY) / 2,
                size: KY
              }
            }]);
            return QY.stackList && QY.stackList.length && QY.stackList.forEach((function(YY) {
              lY.push({
                item: YY,
                position: lY[lY.length - 1].position
              })
            })), lY
          }), pY)
        }
        return VY
      },
      gq = function(YY, QY, bY, lY) {
        var HY = bY.children,
          vY = bY.width,
          qY = bY.margin,
          BY = vY - (qY.left || 0) - (qY.right || 0),
          VY = (0, eq.b)({
            children: HY,
            legendWidth: BY
          });
        if (VY) {
          var yY = lY || {},
            pY = yY.width,
            ZY = yY.height,
            fY = VY.align,
            CY = VY.verticalAlign,
            oY = VY.layout;
          if (("vertical" === oY || "horizontal" === oY && "middle" === CY) && "center" !== fY && (0, xq.B)(YY[fY])) return mq(mq({}, YY), {}, Pq({}, fY, YY[fY] + (pY || 0)));
          if (("horizontal" === oY || "vertical" === oY && "center" === fY) && "middle" !== CY && (0, xq.B)(YY[CY])) return mq(mq({}, YY), {}, Pq({}, CY, YY[CY] + (ZY || 0)))
        }
        return YY
      },
      zq = function(YY, QY, bY, lY, HY) {
        var vY = QY.props.children,
          qY = (0, Kq.f)(vY, Fq.d).filter((function(YY) {
            return function(YY, QY, bY) {
              return !!Pv()(QY) || ("horizontal" === YY ? "yAxis" === QY : "vertical" === YY || "x" === bY ? "xAxis" === QY : "y" !== bY || "yAxis" === QY)
            }(lY, HY, YY.props.direction)
          }));
        if (qY && qY.length) {
          var BY = qY.map((function(YY) {
            return YY.props.dataKey
          }));
          return YY.reduce((function(YY, QY) {
            var lY = rq(QY, bY);
            if (Pv()(lY)) return YY;
            var HY = Array.isArray(lY) ? [Lv()(lY), Gv()(lY)] : [lY, lY],
              vY = BY.reduce((function(YY, bY) {
                var lY = rq(QY, bY, 0),
                  vY = HY[0] - Math.abs(Array.isArray(lY) ? lY[0] : lY),
                  qY = HY[1] + Math.abs(Array.isArray(lY) ? lY[1] : lY);
                return [Math.min(vY, YY[0]), Math.max(qY, YY[1])]
              }), [1 / 0, -1 / 0]);
            return [Math.min(vY[0], YY[0]), Math.max(vY[1], YY[1])]
          }), [1 / 0, -1 / 0])
        }
        return null
      },
      iq = function(YY, QY, bY, lY, HY) {
        var vY = QY.map((function(QY) {
          return zq(YY, QY, bY, HY, lY)
        })).filter((function(YY) {
          return !Pv()(YY)
        }));
        return vY && vY.length ? vY.reduce((function(YY, QY) {
          return [Math.min(YY[0], QY[0]), Math.max(YY[1], QY[1])]
        }), [1 / 0, -1 / 0]) : null
      },
      uq = function(YY, QY, bY, lY, HY) {
        var vY = QY.map((function(QY) {
          var vY = QY.props.dataKey;
          return "number" === bY && vY && zq(YY, QY, vY, lY) || jq(YY, vY, bY, HY)
        }));
        if ("number" === bY) return vY.reduce((function(YY, QY) {
          return [Math.min(YY[0], QY[0]), Math.max(YY[1], QY[1])]
        }), [1 / 0, -1 / 0]);
        var qY = {};
        return vY.reduce((function(YY, QY) {
          for (var bY = 0, lY = QY.length; bY < lY; bY++) qY[QY[bY]] || (qY[QY[bY]] = !0, YY.push(QY[bY]));
          return YY
        }), [])
      },
      Oq = function(YY, QY) {
        return "horizontal" === YY && "xAxis" === QY || "vertical" === YY && "yAxis" === QY || "centric" === YY && "angleAxis" === QY || "radial" === YY && "radiusAxis" === QY
      },
      Wq = function(YY, QY, bY, lY) {
        if (lY) return YY.map((function(YY) {
          return YY.coordinate
        }));
        var HY, vY, qY = YY.map((function(YY) {
          return YY.coordinate === QY && (HY = !0), YY.coordinate === bY && (vY = !0), YY.coordinate
        }));
        return HY || qY.push(QY), vY || qY.push(bY), qY
      },
      tq = function(YY, QY, bY) {
        if (!YY) return null;
        var lY = YY.scale,
          HY = YY.duplicateDomain,
          vY = YY.type,
          qY = YY.range,
          BY = "scaleBand" === YY.realScaleType ? lY.bandwidth() / 2 : 2,
          VY = (QY || bY) && "category" === vY && lY.bandwidth ? lY.bandwidth() / BY : 0;
        return VY = "angleAxis" === YY.axisType && (null === qY || void 0 === qY ? void 0 : qY.length) >= 2 ? 2 * (0, xq.F)(qY[0] - qY[1]) * VY : VY, QY && (YY.ticks || YY.niceTicks) ? (YY.ticks || YY.niceTicks).map((function(YY) {
          var QY = HY ? HY.indexOf(YY) : YY;
          return {
            coordinate: lY(QY) + VY,
            value: YY,
            offset: VY
          }
        })).filter((function(YY) {
          return !uv()(YY.coordinate)
        })) : YY.isCategorical && YY.categoricalDomain ? YY.categoricalDomain.map((function(YY, QY) {
          return {
            coordinate: lY(YY) + VY,
            value: YY,
            index: QY,
            offset: VY
          }
        })) : lY.ticks && !bY ? lY.ticks(YY.tickCount).map((function(YY) {
          return {
            coordinate: lY(YY) + VY,
            value: YY,
            offset: VY
          }
        })) : lY.domain().map((function(YY, QY) {
          return {
            coordinate: lY(YY) + VY,
            value: HY ? HY[YY] : YY,
            index: QY,
            offset: VY
          }
        }))
      },
      Eq = new WeakMap,
      Uq = function(YY, QY) {
        if ("function" !== typeof QY) return YY;
        Eq.has(YY) || Eq.set(YY, new WeakMap);
        var bY = Eq.get(YY);
        if (bY.has(QY)) return bY.get(QY);
        var lY = function() {
          YY.apply(void 0, arguments), QY.apply(void 0, arguments)
        };
        return bY.set(QY, lY), lY
      },
      Nq = function(YY, QY, bY) {
        var vY = YY.scale,
          qY = YY.type,
          BY = YY.layout,
          VY = YY.axisType;
        if ("auto" === vY) return "radial" === BY && "radiusAxis" === VY ? {
          scale: HY.e(),
          realScaleType: "band"
        } : "radial" === BY && "angleAxis" === VY ? {
          scale: XQ(),
          realScaleType: "linear"
        } : "category" === qY && QY && (QY.indexOf("LineChart") >= 0 || QY.indexOf("AreaChart") >= 0 || QY.indexOf("ComposedChart") >= 0 && !bY) ? {
          scale: HY.g(),
          realScaleType: "point"
        } : "category" === qY ? {
          scale: HY.e(),
          realScaleType: "band"
        } : {
          scale: XQ(),
          realScaleType: "linear"
        };
        if (hv()(vY)) {
          var yY = "scale".concat(Wv()(vY));
          return {
            scale: (lY[yY] || HY.g)(),
            realScaleType: lY[yY] ? yY : "point"
          }
        }
        return jv()(vY) ? {
          scale: vY
        } : {
          scale: HY.g(),
          realScaleType: "point"
        }
      },
      Iq = 1e-4,
      sq = function(YY) {
        var QY = YY.domain();
        if (QY && !(QY.length <= 2)) {
          var bY = QY.length,
            lY = YY.range(),
            HY = Math.min(lY[0], lY[1]) - Iq,
            vY = Math.max(lY[0], lY[1]) + Iq,
            qY = YY(QY[0]),
            BY = YY(QY[bY - 1]);
          (qY < HY || qY > vY || BY < HY || BY > vY) && YY.domain([QY[0], QY[bY - 1]])
        }
      },
      nq = function(YY, QY) {
        if (!YY) return null;
        for (var bY = 0, lY = YY.length; bY < lY; bY++)
          if (YY[bY].item === QY) return YY[bY].position;
        return null
      },
      Mq = function(YY, QY) {
        if (!QY || 2 !== QY.length || !(0, xq.B)(QY[0]) || !(0, xq.B)(QY[1])) return YY;
        var bY = Math.min(QY[0], QY[1]),
          lY = Math.max(QY[0], QY[1]),
          HY = [YY[0], YY[1]];
        return (!(0, xq.B)(YY[0]) || YY[0] < bY) && (HY[0] = bY), (!(0, xq.B)(YY[1]) || YY[1] > lY) && (HY[1] = lY), HY[0] > lY && (HY[0] = lY), HY[1] < bY && (HY[1] = bY), HY
      },
      aq = {
        sign: function(YY) {
          var QY = YY.length;
          if (!(QY <= 0))
            for (var bY = 0, lY = YY[0].length; bY < lY; ++bY)
              for (var HY = 0, vY = 0, qY = 0; qY < QY; ++qY) {
                var BY = uv()(YY[qY][bY][1]) ? YY[qY][bY][0] : YY[qY][bY][1];
                BY >= 0 ? (YY[qY][bY][0] = HY, YY[qY][bY][1] = HY + BY, HY = YY[qY][bY][1]) : (YY[qY][bY][0] = vY, YY[qY][bY][1] = vY + BY, vY = YY[qY][bY][1])
              }
        },
        expand: function(YY, QY) {
          if ((lY = YY.length) > 0) {
            for (var bY, lY, HY, vY = 0, qY = YY[0].length; vY < qY; ++vY) {
              for (HY = bY = 0; bY < lY; ++bY) HY += YY[bY][vY][1] || 0;
              if (HY)
                for (bY = 0; bY < lY; ++bY) YY[bY][vY][1] /= HY
            }
            Cv(YY, QY)
          }
        },
        none: Cv,
        silhouette: function(YY, QY) {
          if ((bY = YY.length) > 0) {
            for (var bY, lY = 0, HY = YY[QY[0]], vY = HY.length; lY < vY; ++lY) {
              for (var qY = 0, BY = 0; qY < bY; ++qY) BY += YY[qY][lY][1] || 0;
              HY[lY][1] += HY[lY][0] = -BY / 2
            }
            Cv(YY, QY)
          }
        },
        wiggle: function(YY, QY) {
          if ((HY = YY.length) > 0 && (lY = (bY = YY[QY[0]]).length) > 0) {
            for (var bY, lY, HY, vY = 0, qY = 1; qY < lY; ++qY) {
              for (var BY = 0, VY = 0, yY = 0; BY < HY; ++BY) {
                for (var pY = YY[QY[BY]], ZY = pY[qY][1] || 0, fY = (ZY - (pY[qY - 1][1] || 0)) / 2, CY = 0; CY < BY; ++CY) {
                  var oY = YY[QY[CY]];
                  fY += (oY[qY][1] || 0) - (oY[qY - 1][1] || 0)
                }
                VY += ZY, yY += fY * ZY
              }
              bY[qY - 1][1] += bY[qY - 1][0] = vY, VY && (vY -= yY / VY)
            }
            bY[qY - 1][1] += bY[qY - 1][0] = vY, Cv(YY, QY)
          }
        },
        positive: function(YY) {
          var QY = YY.length;
          if (!(QY <= 0))
            for (var bY = 0, lY = YY[0].length; bY < lY; ++bY)
              for (var HY = 0, vY = 0; vY < QY; ++vY) {
                var qY = uv()(YY[vY][bY][1]) ? YY[vY][bY][0] : YY[vY][bY][1];
                qY >= 0 ? (YY[vY][bY][0] = HY, YY[vY][bY][1] = HY + qY, HY = YY[vY][bY][1]) : (YY[vY][bY][0] = 0, YY[vY][bY][1] = 0)
              }
        }
      },
      Xq = function(YY, QY, bY) {
        var lY = QY.map((function(YY) {
            return YY.props.dataKey
          })),
          HY = aq[bY],
          vY = function() {
            var YY = (0, Fv.d)([]),
              QY = xv,
              bY = Cv,
              lY = Kv;

            function HY(HY) {
              var vY, qY, BY = Array.from(YY.apply(this, arguments), ev),
                VY = BY.length,
                yY = -1;
              for (const YY of HY)
                for (vY = 0, ++yY; vY < VY; ++vY)(BY[vY][yY] = [0, +lY(YY, BY[vY].key, yY, HY)]).data = YY;
              for (vY = 0, qY = (0, ov.c)(QY(BY)); vY < VY; ++vY) BY[qY[vY]].index = vY;
              return bY(BY, qY), BY
            }
            return HY.keys = function(QY) {
              return arguments.length ? (YY = "function" === typeof QY ? QY : (0, Fv.d)(Array.from(QY)), HY) : YY
            }, HY.value = function(YY) {
              return arguments.length ? (lY = "function" === typeof YY ? YY : (0, Fv.d)(+YY), HY) : lY
            }, HY.order = function(YY) {
              return arguments.length ? (QY = null == YY ? xv : "function" === typeof YY ? YY : (0, Fv.d)(Array.from(YY)), HY) : QY
            }, HY.offset = function(YY) {
              return arguments.length ? (bY = null == YY ? Cv : YY, HY) : bY
            }, HY
          }().keys(lY).value((function(YY, QY) {
            return +rq(YY, QY, 0)
          })).order(xv).offset(HY);
        return vY(YY)
      },
      Tq = function(YY, QY, bY, lY, HY, vY) {
        if (!YY) return null;
        var qY = (vY ? QY.reverse() : QY).reduce((function(YY, QY) {
          var HY, vY = null !== (HY = QY.type) && void 0 !== HY && HY.defaultProps ? mq(mq({}, QY.type.defaultProps), QY.props) : QY.props,
            qY = vY.stackId;
          if (vY.hide) return YY;
          var BY = vY[bY],
            VY = YY[BY] || {
              hasStack: !1,
              stackGroups: {}
            };
          if ((0, xq.z)(qY)) {
            var yY = VY.stackGroups[qY] || {
              numericAxisId: bY,
              cateAxisId: lY,
              items: []
            };
            yY.items.push(QY), VY.hasStack = !0, VY.stackGroups[qY] = yY
          } else VY.stackGroups[(0, xq.G)("_stackId_")] = {
            numericAxisId: bY,
            cateAxisId: lY,
            items: [QY]
          };
          return mq(mq({}, YY), {}, Pq({}, BY, VY))
        }), {});
        return Object.keys(qY).reduce((function(QY, vY) {
          var BY = qY[vY];
          if (BY.hasStack) {
            BY.stackGroups = Object.keys(BY.stackGroups).reduce((function(QY, vY) {
              var qY = BY.stackGroups[vY];
              return mq(mq({}, QY), {}, Pq({}, vY, {
                numericAxisId: bY,
                cateAxisId: lY,
                items: qY.items,
                stackedData: Xq(YY, qY.items, HY)
              }))
            }), {})
          }
          return mq(mq({}, QY), {}, Pq({}, vY, BY))
        }), {})
      },
      Rq = function(YY, QY) {
        var bY = QY.realScaleType,
          lY = QY.type,
          HY = QY.tickCount,
          vY = QY.originalDomain,
          qY = QY.allowDecimals,
          BY = bY || QY.scale;
        if ("auto" !== BY && "linear" !== BY) return null;
        if (HY && "number" === lY && vY && ("auto" === vY[0] || "auto" === vY[1])) {
          var VY = YY.domain();
          if (!VY.length) return null;
          var yY = Cq(VY, HY, qY);
          return YY.domain([Lv()(yY), Gv()(yY)]), {
            niceTicks: yY
          }
        }
        if (HY && "number" === lY) {
          var pY = YY.domain();
          return {
            niceTicks: oq(pY, HY, qY)
          }
        }
        return null
      };

    function Sq(YY) {
      var QY = YY.axis,
        bY = YY.ticks,
        lY = YY.bandSize,
        HY = YY.entry,
        vY = YY.index,
        qY = YY.dataKey;
      if ("category" === QY.type) {
        if (!QY.allowDuplicatedCategory && QY.dataKey && !Pv()(HY[QY.dataKey])) {
          var BY = (0, xq.f)(bY, "value", HY[QY.dataKey]);
          if (BY) return BY.coordinate + lY / 2
        }
        return bY[vY] ? bY[vY].coordinate + lY / 2 : null
      }
      var VY = rq(HY, Pv()(qY) ? QY.dataKey : qY);
      return Pv()(VY) ? null : QY.scale(VY)
    }
    var Jq = function(YY) {
        var QY = YY.axis,
          bY = YY.ticks,
          lY = YY.offset,
          HY = YY.bandSize,
          vY = YY.entry,
          qY = YY.index;
        if ("category" === QY.type) return bY[qY] ? bY[qY].coordinate + lY : null;
        var BY = rq(vY, QY.dataKey, QY.domain[qY]);
        return Pv()(BY) ? null : QY.scale(BY) - HY / 2 + lY
      },
      kq = function(YY) {
        var QY = YY.numericAxis,
          bY = QY.scale.domain();
        if ("number" === QY.type) {
          var lY = Math.min(bY[0], bY[1]),
            HY = Math.max(bY[0], bY[1]);
          return lY <= 0 && HY >= 0 ? 0 : HY < 0 ? HY : lY
        }
        return bY[0]
      },
      YB = function(YY, QY) {
        var bY, lY = (null !== (bY = YY.type) && void 0 !== bY && bY.defaultProps ? mq(mq({}, YY.type.defaultProps), YY.props) : YY.props).stackId;
        if ((0, xq.z)(lY)) {
          var HY = QY[lY];
          if (HY) {
            var vY = HY.items.indexOf(YY);
            return vY >= 0 ? HY.stackedData[vY] : null
          }
        }
        return null
      },
      QB = function(YY, QY, bY) {
        return Object.keys(YY).reduce((function(lY, HY) {
          var vY = YY[HY].stackedData.reduce((function(YY, lY) {
            var HY = lY.slice(QY, bY + 1).reduce((function(YY, QY) {
              return [Lv()(QY.concat([YY[0]]).filter(xq.B)), Gv()(QY.concat([YY[1]]).filter(xq.B))]
            }), [1 / 0, -1 / 0]);
            return [Math.min(YY[0], HY[0]), Math.max(YY[1], HY[1])]
          }), [1 / 0, -1 / 0]);
          return [Math.min(vY[0], lY[0]), Math.max(vY[1], lY[1])]
        }), [1 / 0, -1 / 0]).map((function(YY) {
          return YY === 1 / 0 || YY === -1 / 0 ? 0 : YY
        }))
      },
      bB = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      lB = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      HB = function(YY, QY, bY) {
        if (jv()(YY)) return YY(QY, bY);
        if (!Array.isArray(YY)) return QY;
        var lY = [];
        if ((0, xq.B)(YY[0])) lY[0] = bY ? YY[0] : Math.min(YY[0], QY[0]);
        else if (bB.test(YY[0])) {
          var HY = +bB.exec(YY[0])[1];
          lY[0] = QY[0] - HY
        } else jv()(YY[0]) ? lY[0] = YY[0](QY[0]) : lY[0] = QY[0];
        if ((0, xq.B)(YY[1])) lY[1] = bY ? YY[1] : Math.max(YY[1], QY[1]);
        else if (lB.test(YY[1])) {
          var vY = +lB.exec(YY[1])[1];
          lY[1] = QY[1] + vY
        } else jv()(YY[1]) ? lY[1] = YY[1](QY[1]) : lY[1] = QY[1];
        return lY
      },
      vB = function(YY, QY, bY) {
        if (YY && YY.scale && YY.scale.bandwidth) {
          var lY = YY.scale.bandwidth();
          if (!bY || lY > 0) return lY
        }
        if (YY && QY && QY.length >= 2) {
          for (var HY = Nv()(QY, (function(YY) {
              return YY.coordinate
            })), vY = 1 / 0, qY = 1, BY = HY.length; qY < BY; qY++) {
            var VY = HY[qY],
              yY = HY[qY - 1];
            vY = Math.min((VY.coordinate || 0) - (yY.coordinate || 0), vY)
          }
          return vY === 1 / 0 ? 0 : vY
        }
        return bY ? void 0 : 0
      },
      qB = function(YY, QY, bY) {
        return YY && YY.length ? Ev()(YY, dv()(bY, "type.defaultProps.domain")) ? QY : YY : QY
      },
      BB = function(YY, QY) {
        var bY = YY.type.defaultProps ? mq(mq({}, YY.type.defaultProps), YY.props) : YY.props,
          lY = bY.dataKey,
          HY = bY.name,
          vY = bY.unit,
          qY = bY.formatter,
          BY = bY.tooltipType,
          VY = bY.chartType,
          yY = bY.hide;
        return mq(mq({}, (0, Kq.e)(YY, !1)), {}, {
          dataKey: lY,
          unit: vY,
          formatter: qY,
          name: HY || lY,
          color: hq(YY),
          value: rq(QY, lY),
          type: BY,
          payload: QY,
          chartType: VY,
          hide: yY
        })
      }
  },
  8837: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => fY,
      h: () => ZY
    });
    var lY = bY(8667);

    function HY(YY) {
      return HY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, HY(YY)
    }

    function vY(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function qY(YY) {
      for (var QY = 1; QY < arguments.length; QY++) {
        var bY = null != arguments[QY] ? arguments[QY] : {};
        QY % 2 ? vY(Object(bY), !0).forEach((function(QY) {
          BY(YY, QY, bY[QY])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : vY(Object(bY)).forEach((function(QY) {
          Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
        }))
      }
      return YY
    }

    function BY(YY, QY, bY) {
      return (QY = function(YY) {
        var QY = function(YY, QY) {
          if ("object" != HY(YY) || !YY) return YY;
          var bY = YY[Symbol.toPrimitive];
          if (void 0 !== bY) {
            var lY = bY.call(YY, QY || "default");
            if ("object" != HY(lY)) return lY;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === QY ? String : Number)(YY)
        }(YY, "string");
        return "symbol" == HY(QY) ? QY : QY + ""
      }(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }
    var VY = {
        widthCache: {},
        cacheCount: 0
      },
      yY = {
        position: "absolute",
        top: "-20000px",
        left: 0,
        padding: 0,
        margin: 0,
        border: "none",
        whiteSpace: "pre"
      },
      pY = "recharts_measurement_span";
    var ZY = function(YY) {
        var QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (void 0 === YY || null === YY || lY.d.isSsr) return {
          width: 0,
          height: 0
        };
        var bY = function(YY) {
            var QY = qY({}, YY);
            return Object.keys(QY).forEach((function(YY) {
              QY[YY] || delete QY[YY]
            })), QY
          }(QY),
          HY = JSON.stringify({
            text: YY,
            copyStyle: bY
          });
        if (VY.widthCache[HY]) return VY.widthCache[HY];
        try {
          var vY = document.getElementById(pY);
          vY || ((vY = document.createElement("span")).setAttribute("id", pY), vY.setAttribute("aria-hidden", "true"), document.body.appendChild(vY));
          var BY = qY(qY({}, yY), bY);
          Object.assign(vY.style, BY), vY.textContent = "".concat(YY);
          var ZY = vY.getBoundingClientRect(),
            fY = {
              width: ZY.width,
              height: ZY.height
            };
          return VY.widthCache[HY] = fY, ++VY.cacheCount > 2e3 && (VY.cacheCount = 0, VY.widthCache = {}), fY
        } catch (CY) {
          return {
            width: 0,
            height: 0
          }
        }
      },
      fY = function(YY) {
        return {
          top: YY.top + window.scrollY - document.documentElement.clientTop,
          left: YY.left + window.scrollX - document.documentElement.clientLeft
        }
      }
  },
  7801: (YY, QY, bY) => {
    bY.d(QY, {
      B: () => FY,
      D: () => oY,
      F: () => CY,
      G: () => DY,
      e: () => jY,
      f: () => PY,
      j: () => AY,
      n: () => rY,
      q: () => GY,
      r: () => LY,
      t: () => mY,
      v: () => xY,
      z: () => KY
    });
    var lY = bY(7805),
      HY = bY.n(lY),
      vY = bY(7815),
      qY = bY.n(vY),
      BY = bY(7829),
      VY = bY.n(BY),
      yY = bY(7820),
      pY = bY.n(yY),
      ZY = bY(8065),
      fY = bY.n(ZY),
      CY = function(YY) {
        return 0 === YY ? 0 : YY > 0 ? 1 : -1
      },
      oY = function(YY) {
        return HY()(YY) && YY.indexOf("%") === YY.length - 1
      },
      FY = function(YY) {
        return pY()(YY) && !qY()(YY)
      },
      xY = function(YY) {
        return fY()(YY)
      },
      KY = function(YY) {
        return FY(YY) || HY()(YY)
      },
      eY = 0,
      DY = function(YY) {
        var QY = ++eY;
        return "".concat(YY || "").concat(QY)
      },
      GY = function(YY, QY) {
        var bY, lY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          vY = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!FY(YY) && !HY()(YY)) return lY;
        if (oY(YY)) {
          var BY = YY.indexOf("%");
          bY = QY * parseFloat(YY.slice(0, BY)) / 100
        } else bY = +YY;
        return qY()(bY) && (bY = lY), vY && bY > QY && (bY = QY), bY
      },
      AY = function(YY) {
        if (!YY) return null;
        var QY = Object.keys(YY);
        return QY && QY.length ? YY[QY[0]] : null
      },
      LY = function(YY) {
        if (!Array.isArray(YY)) return !1;
        for (var QY = YY.length, bY = {}, lY = 0; lY < QY; lY++) {
          if (bY[YY[lY]]) return !0;
          bY[YY[lY]] = !0
        }
        return !1
      },
      mY = function(YY, QY) {
        return FY(YY) && FY(QY) ? function(bY) {
          return YY + bY * (QY - YY)
        } : function() {
          return QY
        }
      };

    function PY(YY, QY, bY) {
      return YY && YY.length ? YY.find((function(YY) {
        return YY && ("function" === typeof QY ? QY(YY) : VY()(YY, QY)) === bY
      })) : null
    }
    var rY = function(YY) {
        if (!YY || !YY.length) return null;
        for (var QY = YY.length, bY = 0, lY = 0, HY = 0, vY = 0, qY = 1 / 0, BY = -1 / 0, VY = 0, yY = 0, pY = 0; pY < QY; pY++) bY += VY = YY[pY].cx || 0, lY += yY = YY[pY].cy || 0, HY += VY * yY, vY += VY * VY, qY = Math.min(qY, VY), BY = Math.max(BY, VY);
        var ZY = QY * vY !== bY * bY ? (QY * HY - bY * lY) / (QY * vY - bY * bY) : 0;
        return {
          xmin: qY,
          xmax: BY,
          a: ZY,
          b: (lY - ZY * bY) / QY
        }
      },
      jY = function(YY, QY) {
        return FY(YY) && FY(QY) ? YY - QY : HY()(YY) && HY()(QY) ? YY.localeCompare(QY) : YY instanceof Date && QY instanceof Date ? YY.getTime() - QY.getTime() : String(YY).localeCompare(String(QY))
      }
  },
  8667: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => lY
    });
    var lY = {
      isSsr: !("undefined" !== typeof window && window.document && window.document.createElement && window.setTimeout),
      get: function(YY) {
        return lY[YY]
      },
      set: function(YY, QY) {
        if ("string" === typeof YY) lY[YY] = QY;
        else {
          var bY = Object.keys(YY);
          bY && bY.length && bY.forEach((function(QY) {
            lY[QY] = YY[QY]
          }))
        }
      }
    }
  },
  8954: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => lY
    });
    var lY = function(YY, QY) {
      var bY = YY.alwaysShow,
        lY = YY.ifOverflow;
      return bY && (lY = "extendDomain"), lY === QY
    }
  },
  8073: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => lY
    });
    var lY = function(YY, QY) {
      for (var bY = arguments.length, lY = new Array(bY > 2 ? bY - 2 : 0), HY = 2; HY < bY; HY++) lY[HY - 2] = arguments[HY]
    }
  },
  8948: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => BY,
      h: () => fY,
      k: () => yY
    });
    bY(8065), bY(64), bY(7912);

    function lY(YY) {
      return lY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, lY(YY)
    }

    function HY(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function vY(YY) {
      for (var QY = 1; QY < arguments.length; QY++) {
        var bY = null != arguments[QY] ? arguments[QY] : {};
        QY % 2 ? HY(Object(bY), !0).forEach((function(QY) {
          qY(YY, QY, bY[QY])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : HY(Object(bY)).forEach((function(QY) {
          Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
        }))
      }
      return YY
    }

    function qY(YY, QY, bY) {
      return (QY = function(YY) {
        var QY = function(YY, QY) {
          if ("object" != lY(YY) || !YY) return YY;
          var bY = YY[Symbol.toPrimitive];
          if (void 0 !== bY) {
            var HY = bY.call(YY, QY || "default");
            if ("object" != lY(HY)) return HY;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === QY ? String : Number)(YY)
        }(YY, "string");
        return "symbol" == lY(QY) ? QY : QY + ""
      }(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }
    var BY = Math.PI / 180,
      VY = function(YY) {
        return 180 * YY / Math.PI
      },
      yY = function(YY, QY, bY, lY) {
        return {
          x: YY + Math.cos(-BY * lY) * bY,
          y: QY + Math.sin(-BY * lY) * bY
        }
      },
      pY = function(YY, QY) {
        var bY = YY.x,
          lY = YY.y,
          HY = QY.cx,
          vY = QY.cy,
          qY = function(YY, QY) {
            var bY = YY.x,
              lY = YY.y,
              HY = QY.x,
              vY = QY.y;
            return Math.sqrt(Math.pow(bY - HY, 2) + Math.pow(lY - vY, 2))
          }({
            x: bY,
            y: lY
          }, {
            x: HY,
            y: vY
          });
        if (qY <= 0) return {
          radius: qY
        };
        var BY = (bY - HY) / qY,
          yY = Math.acos(BY);
        return lY > vY && (yY = 2 * Math.PI - yY), {
          radius: qY,
          angle: VY(yY),
          angleInRadian: yY
        }
      },
      ZY = function(YY, QY) {
        var bY = QY.startAngle,
          lY = QY.endAngle,
          HY = Math.floor(bY / 360),
          vY = Math.floor(lY / 360);
        return YY + 360 * Math.min(HY, vY)
      },
      fY = function(YY, QY) {
        var bY = YY.x,
          lY = YY.y,
          HY = pY({
            x: bY,
            y: lY
          }, QY),
          qY = HY.radius,
          BY = HY.angle,
          VY = QY.innerRadius,
          yY = QY.outerRadius;
        if (qY < VY || qY > yY) return !1;
        if (0 === qY) return !0;
        var fY, CY = function(YY) {
            var QY = YY.startAngle,
              bY = YY.endAngle,
              lY = Math.floor(QY / 360),
              HY = Math.floor(bY / 360),
              vY = Math.min(lY, HY);
            return {
              startAngle: QY - 360 * vY,
              endAngle: bY - 360 * vY
            }
          }(QY),
          oY = CY.startAngle,
          FY = CY.endAngle,
          xY = BY;
        if (oY <= FY) {
          for (; xY > FY;) xY -= 360;
          for (; xY < oY;) xY += 360;
          fY = xY >= oY && xY <= FY
        } else {
          for (; xY > oY;) xY -= 360;
          for (; xY < FY;) xY += 360;
          fY = xY >= FY && xY <= oY
        }
        return fY ? vY(vY({}, QY), {}, {
          radius: qY,
          angle: ZY(xY, QY)
        }) : null
      }
  },
  8076: (YY, QY, bY) => {
    bY.d(QY, {
      B: () => wY,
      e: () => iY,
      f: () => cY,
      i: () => hY,
      m: () => mY,
      p: () => tY,
      s: () => zY,
      u: () => uY,
      w: () => EY,
      z: () => WY
    });
    var lY = bY(7829),
      HY = bY.n(lY),
      vY = bY(8065),
      qY = bY.n(vY),
      BY = bY(7805),
      VY = bY.n(BY),
      yY = bY(7912),
      pY = bY.n(yY),
      ZY = bY(7726),
      fY = bY.n(ZY),
      CY = bY(64),
      oY = bY(8079),
      FY = bY(7801),
      xY = bY(8095),
      KY = bY(8104),
      eY = ["children"],
      DY = ["children"];

    function GY(YY, QY) {
      if (null == YY) return {};
      var bY, lY, HY = function(YY, QY) {
        if (null == YY) return {};
        var bY = {};
        for (var lY in YY)
          if (Object.prototype.hasOwnProperty.call(YY, lY)) {
            if (QY.indexOf(lY) >= 0) continue;
            bY[lY] = YY[lY]
          } return bY
      }(YY, QY);
      if (Object.getOwnPropertySymbols) {
        var vY = Object.getOwnPropertySymbols(YY);
        for (lY = 0; lY < vY.length; lY++) bY = vY[lY], QY.indexOf(bY) >= 0 || Object.prototype.propertyIsEnumerable.call(YY, bY) && (HY[bY] = YY[bY])
      }
      return HY
    }

    function AY(YY) {
      return AY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, AY(YY)
    }
    var LY = {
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
      mY = function(YY) {
        return "string" === typeof YY ? YY : YY ? YY.displayName || YY.name || "Component" : ""
      },
      PY = null,
      rY = null,
      jY = function YY(QY) {
        if (QY === PY && Array.isArray(rY)) return rY;
        var bY = [];
        return CY.Children.forEach(QY, (function(QY) {
          qY()(QY) || ((0, oY.isFragment)(QY) ? bY = bY.concat(YY(QY.props.children)) : bY.push(QY))
        })), rY = bY, PY = QY, bY
      };

    function cY(YY, QY) {
      var bY = [],
        lY = [];
      return lY = Array.isArray(QY) ? QY.map((function(YY) {
        return mY(YY)
      })) : [mY(QY)], jY(YY).forEach((function(YY) {
        var QY = HY()(YY, "type.displayName") || HY()(YY, "type.name"); - 1 !== lY.indexOf(QY) && bY.push(YY)
      })), bY
    }

    function hY(YY, QY) {
      var bY = cY(YY, QY);
      return bY && bY[0]
    }
    var wY = function(YY) {
        if (!YY || !YY.props) return !1;
        var QY = YY.props,
          bY = QY.width,
          lY = QY.height;
        return !(!(0, FY.B)(bY) || bY <= 0 || !(0, FY.B)(lY) || lY <= 0)
      },
      dY = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "filter", "font", "font-face", "font-face-format", "font-face-name", "font-face-url", "foreignObject", "g", "glyph", "glyphRef", "hkern", "image", "line", "lineGradient", "marker", "mask", "metadata", "missing-glyph", "mpath", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "script", "set", "stop", "style", "svg", "switch", "symbol", "text", "textPath", "title", "tref", "tspan", "use", "view", "vkern"],
      gY = function(YY) {
        return YY && YY.type && VY()(YY.type) && dY.indexOf(YY.type) >= 0
      },
      zY = function(YY) {
        return YY && "object" === AY(YY) && "clipDot" in YY
      },
      iY = function(YY, QY, bY) {
        if (!YY || "function" === typeof YY || "boolean" === typeof YY) return null;
        var lY = YY;
        if ((0, CY.isValidElement)(YY) && (lY = YY.props), !fY()(lY)) return null;
        var HY = {};
        return Object.keys(lY).forEach((function(YY) {
          var vY;
          (function(YY, QY, bY, lY) {
            var HY, vY = null !== (HY = null === KY.f || void 0 === KY.f ? void 0 : KY.f[lY]) && void 0 !== HY ? HY : [];
            return QY.startsWith("data-") || !pY()(YY) && (lY && vY.includes(QY) || KY.j.includes(QY)) || bY && KY.e.includes(QY)
          })(null === (vY = lY) || void 0 === vY ? void 0 : vY[YY], YY, QY, bY) && (HY[YY] = lY[YY])
        })), HY
      },
      uY = function YY(QY, bY) {
        if (QY === bY) return !0;
        var lY = CY.Children.count(QY);
        if (lY !== CY.Children.count(bY)) return !1;
        if (0 === lY) return !0;
        if (1 === lY) return OY(Array.isArray(QY) ? QY[0] : QY, Array.isArray(bY) ? bY[0] : bY);
        for (var HY = 0; HY < lY; HY++) {
          var vY = QY[HY],
            qY = bY[HY];
          if (Array.isArray(vY) || Array.isArray(qY)) {
            if (!YY(vY, qY)) return !1
          } else if (!OY(vY, qY)) return !1
        }
        return !0
      },
      OY = function(YY, QY) {
        if (qY()(YY) && qY()(QY)) return !0;
        if (!qY()(YY) && !qY()(QY)) {
          var bY = YY.props || {},
            lY = bY.children,
            HY = GY(bY, eY),
            vY = QY.props || {},
            BY = vY.children,
            VY = GY(vY, DY);
          return lY && BY ? (0, xY.e)(HY, VY) && uY(lY, BY) : !lY && !BY && (0, xY.e)(HY, VY)
        }
        return !1
      },
      WY = function(YY, QY) {
        var bY = [],
          lY = {};
        return jY(YY).forEach((function(YY, HY) {
          if (gY(YY)) bY.push(YY);
          else if (YY) {
            var vY = mY(YY.type),
              qY = QY[vY] || {},
              BY = qY.handler,
              VY = qY.once;
            if (BY && (!VY || !lY[vY])) {
              var yY = BY(YY, vY, HY);
              bY.push(yY), lY[vY] = !0
            }
          }
        })), bY
      },
      tY = function(YY) {
        var QY = YY && YY.type;
        return QY && LY[QY] ? LY[QY] : null
      },
      EY = function(YY, QY) {
        return jY(QY).indexOf(YY)
      }
  },
  8095: (YY, QY, bY) => {
    function lY(YY, QY) {
      for (var bY in YY)
        if ({}.hasOwnProperty.call(YY, bY) && (!{}.hasOwnProperty.call(QY, bY) || YY[bY] !== QY[bY])) return !1;
      for (var lY in QY)
        if ({}.hasOwnProperty.call(QY, lY) && !{}.hasOwnProperty.call(YY, lY)) return !1;
      return !0
    }
    bY.d(QY, {
      e: () => lY
    })
  },
  8927: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => pY
    });
    var lY = bY(8742),
      HY = bY(8842),
      vY = bY(8076);

    function qY(YY) {
      return qY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, qY(YY)
    }

    function BY(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function VY(YY) {
      for (var QY = 1; QY < arguments.length; QY++) {
        var bY = null != arguments[QY] ? arguments[QY] : {};
        QY % 2 ? BY(Object(bY), !0).forEach((function(QY) {
          yY(YY, QY, bY[QY])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : BY(Object(bY)).forEach((function(QY) {
          Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
        }))
      }
      return YY
    }

    function yY(YY, QY, bY) {
      return (QY = function(YY) {
        var QY = function(YY, QY) {
          if ("object" != qY(YY) || !YY) return YY;
          var bY = YY[Symbol.toPrimitive];
          if (void 0 !== bY) {
            var lY = bY.call(YY, QY || "default");
            if ("object" != qY(lY)) return lY;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === QY ? String : Number)(YY)
        }(YY, "string");
        return "symbol" == qY(QY) ? QY : QY + ""
      }(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }
    var pY = function(YY) {
      var QY = YY.children,
        bY = YY.formattedGraphicalItems,
        qY = YY.legendWidth,
        BY = YY.legendContent,
        yY = (0, vY.i)(QY, lY.e);
      if (!yY) return null;
      var pY, ZY = lY.e.defaultProps,
        fY = void 0 !== ZY ? VY(VY({}, ZY), yY.props) : {};
      return pY = yY.props && yY.props.payload ? yY.props && yY.props.payload : "children" === BY ? (bY || []).reduce((function(YY, QY) {
        var bY = QY.item,
          lY = QY.props,
          HY = lY.sectors || lY.data || [];
        return YY.concat(HY.map((function(YY) {
          return {
            type: yY.props.iconType || bY.props.legendType,
            value: YY.name,
            color: YY.fill,
            payload: YY
          }
        })))
      }), []) : (bY || []).map((function(YY) {
        var QY = YY.item,
          bY = QY.type.defaultProps,
          lY = void 0 !== bY ? VY(VY({}, bY), QY.props) : {},
          vY = lY.dataKey,
          qY = lY.name,
          BY = lY.legendType;
        return {
          inactive: lY.hide,
          dataKey: vY,
          type: fY.iconType || BY || "square",
          color: (0, HY.M)(QY),
          value: qY || vY,
          payload: lY
        }
      })), VY(VY(VY({}, fY), lY.e.getWithHeight(yY, qY)), {}, {
        payload: pY,
        item: yY
      })
    }
  },
  8671: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => BY
    });
    var lY = bY(8677),
      HY = bY.n(lY),
      vY = bY(7912),
      qY = bY.n(vY);

    function BY(YY, QY, bY) {
      return !0 === QY ? HY()(YY, bY) : qY()(QY) ? HY()(YY, QY) : YY
    }
  },
  8104: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => pY,
      f: () => yY,
      j: () => BY,
      m: () => ZY,
      o: () => fY
    });
    var lY = bY(64),
      HY = bY(7726),
      vY = bY.n(HY);

    function qY(YY) {
      return qY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, qY(YY)
    }
    var BY = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "aria-flowto", "aria-haspopup", "aria-hidden", "aria-invalid", "aria-keyshortcuts", "aria-label", "aria-labelledby", "aria-level", "aria-live", "aria-modal", "aria-multiline", "aria-multiselectable", "aria-orientation", "aria-owns", "aria-placeholder", "aria-posinset", "aria-pressed", "aria-readonly", "aria-relevant", "aria-required", "aria-roledescription", "aria-rowcount", "aria-rowindex", "aria-rowspan", "aria-selected", "aria-setsize", "aria-sort", "aria-valuemax", "aria-valuemin", "aria-valuenow", "aria-valuetext", "className", "color", "height", "id", "lang", "max", "media", "method", "min", "name", "style", "target", "width", "role", "tabIndex", "accentHeight", "accumulate", "additive", "alignmentBaseline", "allowReorder", "alphabetic", "amplitude", "arabicForm", "ascent", "attributeName", "attributeType", "autoReverse", "azimuth", "baseFrequency", "baselineShift", "baseProfile", "bbox", "CZ", "bias", "by", "calcMode", "capHeight", "clip", "clipPath", "clipPathUnits", "clipRule", "colorInterpolation", "colorInterpolationFilters", "colorProfile", "colorRendering", "contentScriptType", "contentStyleType", "cursor", "cx", "cy", "d", "decelerate", "descent", "diffuseConstant", "direction", "display", "divisor", "dominantBaseline", "dur", "dx", "dy", "edgeMode", "elevation", "enableBackground", "end", "exponent", "externalResourcesRequired", "fill", "fillOpacity", "fillRule", "filter", "filterRes", "filterUnits", "floodColor", "floodOpacity", "focusable", "fontFamily", "fontSize", "fontSizeAdjust", "fontStretch", "fontStyle", "fontVariant", "fontWeight", "format", "from", "fx", "fy", "g1", "g2", "glyphName", "glyphOrientationHorizontal", "glyphOrientationVertical", "glyphRef", "gradientTransform", "gradientUnits", "hanging", "horizAdvX", "horizOriginX", "href", "ideographic", "imageRendering", "in2", "in", "intercept", "k1", "k2", "k3", "k4", "k", "kernelMatrix", "kernelUnitLength", "kerning", "keyPoints", "keySplines", "keyTimes", "lengthAdjust", "letterSpacing", "lightingColor", "limitingConeAngle", "local", "markerEnd", "markerHeight", "markerMid", "markerStart", "markerUnits", "markerWidth", "mask", "maskContentUnits", "maskUnits", "mathematical", "mode", "numOctaves", "offset", "opacity", "operator", "order", "orient", "orientation", "origin", "overflow", "overlinePosition", "overlineThickness", "paintOrder", "panose1", "pathLength", "patternContentUnits", "patternTransform", "patternUnits", "pointerEvents", "pointsAtX", "pointsAtY", "pointsAtZ", "preserveAlpha", "preserveAspectRatio", "primitiveUnits", "r", "radius", "refX", "refY", "renderingIntent", "repeatCount", "repeatDur", "requiredExtensions", "requiredFeatures", "restart", "result", "rotate", "rx", "ry", "seed", "shapeRendering", "slope", "spacing", "specularConstant", "specularExponent", "speed", "spreadMethod", "startOffset", "stdDeviation", "stemh", "stemv", "stitchTiles", "stopColor", "stopOpacity", "strikethroughPosition", "strikethroughThickness", "string", "stroke", "strokeDasharray", "strokeDashoffset", "strokeLinecap", "strokeLinejoin", "strokeMiterlimit", "strokeOpacity", "strokeWidth", "surfaceScale", "systemLanguage", "tableValues", "targetX", "targetY", "textAnchor", "textDecoration", "textLength", "textRendering", "to", "transform", "u1", "u2", "underlinePosition", "underlineThickness", "unicode", "unicodeBidi", "unicodeRange", "unitsPerEm", "vAlphabetic", "values", "vectorEffect", "version", "vertAdvY", "vertOriginX", "vertOriginY", "vHanging", "vIdeographic", "viewTarget", "visibility", "vMathematical", "widths", "wordSpacing", "writingMode", "x1", "x2", "x", "xChannelSelector", "xHeight", "xlinkActuate", "xlinkArcrole", "xlinkHref", "xlinkRole", "xlinkShow", "xlinkTitle", "xlinkType", "xmlBase", "xmlLang", "xmlns", "xmlnsXlink", "xmlSpace", "y1", "y2", "y", "yChannelSelector", "z", "zoomAndPan", "ref", "key", "angle"],
      VY = ["points", "pathLength"],
      yY = {
        svg: ["viewBox", "children"],
        polygon: VY,
        polyline: VY
      },
      pY = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus", "onFocusCapture", "onBlur", "onBlurCapture", "onChange", "onChangeCapture", "onBeforeInput", "onBeforeInputCapture", "onInput", "onInputCapture", "onReset", "onResetCapture", "onSubmit", "onSubmitCapture", "onInvalid", "onInvalidCapture", "onLoad", "onLoadCapture", "onError", "onErrorCapture", "onKeyDown", "onKeyDownCapture", "onKeyPress", "onKeyPressCapture", "onKeyUp", "onKeyUpCapture", "onAbort", "onAbortCapture", "onCanPlay", "onCanPlayCapture", "onCanPlayThrough", "onCanPlayThroughCapture", "onDurationChange", "onDurationChangeCapture", "onEmptied", "onEmptiedCapture", "onEncrypted", "onEncryptedCapture", "onEnded", "onEndedCapture", "onLoadedData", "onLoadedDataCapture", "onLoadedMetadata", "onLoadedMetadataCapture", "onLoadStart", "onLoadStartCapture", "onPause", "onPauseCapture", "onPlay", "onPlayCapture", "onPlaying", "onPlayingCapture", "onProgress", "onProgressCapture", "onRateChange", "onRateChangeCapture", "onSeeked", "onSeekedCapture", "onSeeking", "onSeekingCapture", "onStalled", "onStalledCapture", "onSuspend", "onSuspendCapture", "onTimeUpdate", "onTimeUpdateCapture", "onVolumeChange", "onVolumeChangeCapture", "onWaiting", "onWaitingCapture", "onAuxClick", "onAuxClickCapture", "onClick", "onClickCapture", "onContextMenu", "onContextMenuCapture", "onDoubleClick", "onDoubleClickCapture", "onDrag", "onDragCapture", "onDragEnd", "onDragEndCapture", "onDragEnter", "onDragEnterCapture", "onDragExit", "onDragExitCapture", "onDragLeave", "onDragLeaveCapture", "onDragOver", "onDragOverCapture", "onDragStart", "onDragStartCapture", "onDrop", "onDropCapture", "onMouseDown", "onMouseDownCapture", "onMouseEnter", "onMouseLeave", "onMouseMove", "onMouseMoveCapture", "onMouseOut", "onMouseOutCapture", "onMouseOver", "onMouseOverCapture", "onMouseUp", "onMouseUpCapture", "onSelect", "onSelectCapture", "onTouchCancel", "onTouchCancelCapture", "onTouchEnd", "onTouchEndCapture", "onTouchMove", "onTouchMoveCapture", "onTouchStart", "onTouchStartCapture", "onPointerDown", "onPointerDownCapture", "onPointerMove", "onPointerMoveCapture", "onPointerUp", "onPointerUpCapture", "onPointerCancel", "onPointerCancelCapture", "onPointerEnter", "onPointerEnterCapture", "onPointerLeave", "onPointerLeaveCapture", "onPointerOver", "onPointerOverCapture", "onPointerOut", "onPointerOutCapture", "onGotPointerCapture", "onGotPointerCaptureCapture", "onLostPointerCapture", "onLostPointerCaptureCapture", "onScroll", "onScrollCapture", "onWheel", "onWheelCapture", "onAnimationStart", "onAnimationStartCapture", "onAnimationEnd", "onAnimationEndCapture", "onAnimationIteration", "onAnimationIterationCapture", "onTransitionEnd", "onTransitionEndCapture"],
      ZY = function(YY, QY) {
        if (!YY || "function" === typeof YY || "boolean" === typeof YY) return null;
        var bY = YY;
        if ((0, lY.isValidElement)(YY) && (bY = YY.props), !vY()(bY)) return null;
        var HY = {};
        return Object.keys(bY).forEach((function(YY) {
          pY.includes(YY) && (HY[YY] = QY || function(QY) {
            return bY[YY](bY, QY)
          })
        })), HY
      },
      fY = function(YY, QY, bY) {
        if (!vY()(YY) || "object" !== qY(YY)) return null;
        var lY = null;
        return Object.keys(YY).forEach((function(HY) {
          var vY = YY[HY];
          pY.includes(HY) && "function" === typeof vY && (lY || (lY = {}), lY[HY] = function(YY, QY, bY) {
            return function(lY) {
              return YY(QY, bY, lY), null
            }
          }(vY, QY, bY))
        })), lY
      }
  },
  8086: (YY, QY) => {
    var bY, lY = Symbol.for("react.element"),
      HY = Symbol.for("react.portal"),
      vY = Symbol.for("react.fragment"),
      qY = Symbol.for("react.strict_mode"),
      BY = Symbol.for("react.profiler"),
      VY = Symbol.for("react.provider"),
      yY = Symbol.for("react.context"),
      pY = Symbol.for("react.server_context"),
      ZY = Symbol.for("react.forward_ref"),
      fY = Symbol.for("react.suspense"),
      CY = Symbol.for("react.suspense_list"),
      oY = Symbol.for("react.memo"),
      FY = Symbol.for("react.lazy"),
      xY = Symbol.for("react.offscreen");

    function KY(YY) {
      if ("object" === typeof YY && null !== YY) {
        var QY = YY.$$typeof;
        switch (QY) {
          case lY:
            switch (YY = YY.type) {
              case vY:
              case BY:
              case qY:
              case fY:
              case CY:
                return YY;
              default:
                switch (YY = YY && YY.$$typeof) {
                  case pY:
                  case yY:
                  case ZY:
                  case FY:
                  case oY:
                  case VY:
                    return YY;
                  default:
                    return QY
                }
            }
          case HY:
            return QY
        }
      }
    }
    bY = Symbol.for("react.module.reference"), QY.isFragment = function(YY) {
      return KY(YY) === vY
    }
  },
  8079: (YY, QY, bY) => {
    YY.exports = bY(8086)
  },
  7714: (YY, QY, bY) => {
    function lY(YY) {
      var QY, bY, HY = "";
      if ("string" == typeof YY || "number" == typeof YY) HY += YY;
      else if ("object" == typeof YY)
        if (Array.isArray(YY)) {
          var vY = YY.length;
          for (QY = 0; QY < vY; QY++) YY[QY] && (bY = lY(YY[QY])) && (HY && (HY += " "), HY += bY)
        } else
          for (bY in YY) YY[bY] && (HY && (HY += " "), HY += bY);
      return HY
    }
    bY.d(QY, {
      d: () => HY
    });
    const HY = function() {
      for (var YY, QY, bY = 0, HY = "", vY = arguments.length; bY < vY; bY++)(YY = arguments[bY]) && (QY = lY(YY)) && (HY && (HY += " "), HY += QY);
      return HY
    }
  },
  8851: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => vY,
      g: () => BY
    });
    var lY = bY(8856),
      HY = bY(8865);

    function vY() {
      var YY, QY, bY = (0, HY.e)().unknown(void 0),
        qY = bY.domain,
        BY = bY.range,
        VY = 0,
        yY = 1,
        pY = !1,
        ZY = 0,
        fY = 0,
        CY = .5;

      function oY() {
        var bY = qY().length,
          lY = yY < VY,
          HY = lY ? yY : VY,
          vY = lY ? VY : yY;
        YY = (vY - HY) / Math.max(1, bY - ZY + 2 * fY), pY && (YY = Math.floor(YY)), HY += (vY - HY - YY * (bY - ZY)) * CY, QY = YY * (1 - ZY), pY && (HY = Math.round(HY), QY = Math.round(QY));
        var oY = function(YY, QY, bY) {
          YY = +YY, QY = +QY, bY = (HY = arguments.length) < 2 ? (QY = YY, YY = 0, 1) : HY < 3 ? 1 : +bY;
          for (var lY = -1, HY = 0 | Math.max(0, Math.ceil((QY - YY) / bY)), vY = new Array(HY); ++lY < HY;) vY[lY] = YY + lY * bY;
          return vY
        }(bY).map((function(QY) {
          return HY + YY * QY
        }));
        return BY(lY ? oY.reverse() : oY)
      }
      return delete bY.unknown, bY.domain = function(YY) {
        return arguments.length ? (qY(YY), oY()) : qY()
      }, bY.range = function(YY) {
        return arguments.length ? ([VY, yY] = YY, VY = +VY, yY = +yY, oY()) : [VY, yY]
      }, bY.rangeRound = function(YY) {
        return [VY, yY] = YY, VY = +VY, yY = +yY, pY = !0, oY()
      }, bY.bandwidth = function() {
        return QY
      }, bY.step = function() {
        return YY
      }, bY.round = function(YY) {
        return arguments.length ? (pY = !!YY, oY()) : pY
      }, bY.padding = function(YY) {
        return arguments.length ? (ZY = Math.min(1, fY = +YY), oY()) : ZY
      }, bY.paddingInner = function(YY) {
        return arguments.length ? (ZY = Math.min(1, YY), oY()) : ZY
      }, bY.paddingOuter = function(YY) {
        return arguments.length ? (fY = +YY, oY()) : fY
      }, bY.align = function(YY) {
        return arguments.length ? (CY = Math.max(0, Math.min(1, YY)), oY()) : CY
      }, bY.copy = function() {
        return vY(qY(), [VY, yY]).round(pY).paddingInner(ZY).paddingOuter(fY).align(CY)
      }, lY.f.apply(oY(), arguments)
    }

    function qY(YY) {
      var QY = YY.copy;
      return YY.padding = YY.paddingOuter, delete YY.paddingInner, delete YY.paddingOuter, YY.copy = function() {
        return qY(QY())
      }, YY
    }

    function BY() {
      return qY(vY.apply(null, arguments).paddingInner(1))
    }
  },
  8856: (YY, QY, bY) => {
    function lY(YY, QY) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          this.range(YY);
          break;
        default:
          this.range(QY).domain(YY)
      }
      return this
    }

    function HY(YY, QY) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          "function" === typeof YY ? this.interpolator(YY) : this.range(YY);
          break;
        default:
          this.domain(YY), "function" === typeof QY ? this.interpolator(QY) : this.range(QY)
      }
      return this
    }
    bY.d(QY, {
      d: () => HY,
      f: () => lY
    })
  },
  8865: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => pY,
      g: () => yY
    });
    class lY extends Map {
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BY;
        if (super(), Object.defineProperties(this, {
            _intern: {
              value: new Map
            },
            _key: {
              value: QY
            }
          }), null != YY)
          for (const [bY, lY] of YY) this.set(bY, lY)
      }
      get(YY) {
        return super.get(HY(this, YY))
      }
      has(YY) {
        return super.has(HY(this, YY))
      }
      set(YY, QY) {
        return super.set(vY(this, YY), QY)
      }
      delete(YY) {
        return super.delete(qY(this, YY))
      }
    }
    Set;

    function HY(YY, QY) {
      let {
        _intern: bY,
        _key: lY
      } = YY;
      const HY = lY(QY);
      return bY.has(HY) ? bY.get(HY) : QY
    }

    function vY(YY, QY) {
      let {
        _intern: bY,
        _key: lY
      } = YY;
      const HY = lY(QY);
      return bY.has(HY) ? bY.get(HY) : (bY.set(HY, QY), QY)
    }

    function qY(YY, QY) {
      let {
        _intern: bY,
        _key: lY
      } = YY;
      const HY = lY(QY);
      return bY.has(HY) && (QY = bY.get(HY), bY.delete(HY)), QY
    }

    function BY(YY) {
      return null !== YY && "object" === typeof YY ? YY.valueOf() : YY
    }
    var VY = bY(8856);
    const yY = Symbol("implicit");

    function pY() {
      var YY = new lY,
        QY = [],
        bY = [],
        HY = yY;

      function vY(lY) {
        let vY = YY.get(lY);
        if (void 0 === vY) {
          if (HY !== yY) return HY;
          YY.set(lY, vY = QY.push(lY) - 1)
        }
        return bY[vY % bY.length]
      }
      return vY.domain = function(bY) {
        if (!arguments.length) return QY.slice();
        QY = [], YY = new lY;
        for (const lY of bY) YY.has(lY) || YY.set(lY, QY.push(lY) - 1);
        return vY
      }, vY.range = function(YY) {
        return arguments.length ? (bY = Array.from(YY), vY) : bY.slice()
      }, vY.unknown = function(YY) {
        return arguments.length ? (HY = YY, vY) : HY
      }, vY.copy = function() {
        return pY(QY, bY).unknown(HY)
      }, VY.f.apply(vY, arguments), vY
    }
  },
  8936: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => lY
    });
    Array.prototype.slice;

    function lY(YY) {
      return "object" === typeof YY && "length" in YY ? YY : Array.from(YY)
    }
  },
  8810: (YY, QY, bY) => {
    function lY(YY) {
      return function() {
        return YY
      }
    }
    bY.d(QY, {
      d: () => lY
    })
  },
  8815: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => yY
    });
    const lY = Math.PI,
      HY = 2 * lY,
      vY = 1e-6,
      qY = HY - vY;

    function BY(YY) {
      this._ += YY[0];
      for (let QY = 1, bY = YY.length; QY < bY; ++QY) this._ += arguments[QY] + YY[QY]
    }
    class VY {
      constructor(YY) {
        this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == YY ? BY : function(YY) {
          let QY = Math.floor(YY);
          if (!(QY >= 0)) throw new Error(`invalid digits: ${YY}`);
          if (QY > 15) return BY;
          const bY = 10 ** QY;
          return function(YY) {
            this._ += YY[0];
            for (let QY = 1, lY = YY.length; QY < lY; ++QY) this._ += Math.round(arguments[QY] * bY) / bY + YY[QY]
          }
        }(YY)
      }
      moveTo(YY, QY) {
        this._append`M${this._x0=this._x1=+YY},${this._y0=this._y1=+QY}`
      }
      closePath() {
        null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
      }
      lineTo(YY, QY) {
        this._append`L${this._x1=+YY},${this._y1=+QY}`
      }
      quadraticCurveTo(YY, QY, bY, lY) {
        this._append`Q${+YY},${+QY},${this._x1=+bY},${this._y1=+lY}`
      }
      bezierCurveTo(YY, QY, bY, lY, HY, vY) {
        this._append`C${+YY},${+QY},${+bY},${+lY},${this._x1=+HY},${this._y1=+vY}`
      }
      arcTo(YY, QY, bY, HY, qY) {
        if (YY = +YY, QY = +QY, bY = +bY, HY = +HY, (qY = +qY) < 0) throw new Error(`negative radius: ${qY}`);
        let BY = this._x1,
          VY = this._y1,
          yY = bY - YY,
          pY = HY - QY,
          ZY = BY - YY,
          fY = VY - QY,
          CY = ZY * ZY + fY * fY;
        if (null === this._x1) this._append`M${this._x1=YY},${this._y1=QY}`;
        else if (CY > vY)
          if (Math.abs(fY * yY - pY * ZY) > vY && qY) {
            let oY = bY - BY,
              FY = HY - VY,
              xY = yY * yY + pY * pY,
              KY = oY * oY + FY * FY,
              eY = Math.sqrt(xY),
              DY = Math.sqrt(CY),
              GY = qY * Math.tan((lY - Math.acos((xY + CY - KY) / (2 * eY * DY))) / 2),
              AY = GY / DY,
              LY = GY / eY;
            Math.abs(AY - 1) > vY && this._append`L${YY+AY*ZY},${QY+AY*fY}`, this._append`A${qY},${qY},0,0,${+(fY*oY>ZY*FY)},${this._x1=YY+LY*yY},${this._y1=QY+LY*pY}`
          } else this._append`L${this._x1=YY},${this._y1=QY}`;
        else;
      }
      arc(YY, QY, bY, BY, VY, yY) {
        if (YY = +YY, QY = +QY, yY = !!yY, (bY = +bY) < 0) throw new Error(`negative radius: ${bY}`);
        let pY = bY * Math.cos(BY),
          ZY = bY * Math.sin(BY),
          fY = YY + pY,
          CY = QY + ZY,
          oY = 1 ^ yY,
          FY = yY ? BY - VY : VY - BY;
        null === this._x1 ? this._append`M${fY},${CY}` : (Math.abs(this._x1 - fY) > vY || Math.abs(this._y1 - CY) > vY) && this._append`L${fY},${CY}`, bY && (FY < 0 && (FY = FY % HY + HY), FY > qY ? this._append`A${bY},${bY},0,1,${oY},${YY-pY},${QY-ZY}A${bY},${bY},0,1,${oY},${this._x1=fY},${this._y1=CY}` : FY > vY && this._append`A${bY},${bY},0,${+(FY>=lY)},${oY},${this._x1=YY+bY*Math.cos(VY)},${this._y1=QY+bY*Math.sin(VY)}`)
      }
      rect(YY, QY, bY, lY) {
        this._append`M${this._x0=this._x1=+YY},${this._y0=this._y1=+QY}h${bY=+bY}v${+lY}h${-bY}Z`
      }
      toString() {
        return this._
      }
    }

    function yY(YY) {
      let QY = 3;
      return YY.digits = function(bY) {
        if (!arguments.length) return QY;
        if (null == bY) QY = null;
        else {
          const YY = Math.floor(bY);
          if (!(YY >= 0)) throw new RangeError(`invalid digits: ${bY}`);
          QY = YY
        }
        return YY
      }, () => new VY(QY)
    }
    VY.prototype
  },
  8640: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => vY
    });
    var lY = !0,
      HY = "Invariant failed";

    function vY(YY, QY) {
      if (!YY) {
        if (lY) throw new Error(HY);
        var bY = "function" === typeof QY ? QY() : QY,
          vY = bY ? "".concat(HY, ": ").concat(bY) : HY;
        throw new Error(vY)
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);