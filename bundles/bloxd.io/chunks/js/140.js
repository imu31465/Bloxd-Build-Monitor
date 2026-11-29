/*! For license information please see rsoc6a.140.6031be91.chunk.js.LICENSE.txt */
export const id = 140;
export const ids = [140];
export const modules = {
  7114: function(XX, RX, CX) {
    var fX;
    ! function() {
      var aX, nX = 1e9,
        AX = {
          precision: 20,
          rounding: 4,
          toExpNeg: -7,
          toExpPos: 21,
          LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
        },
        oX = !0,
        iX = "[DecimalError] ",
        LX = iX + "Invalid argument: ",
        cX = iX + "Exponent out of range: ",
        dX = Math.floor,
        hX = Math.pow,
        PX = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
        GX = 1e7,
        NX = 9007199254740991,
        eX = dX(1286742750677284.5),
        bX = {};

      function QX(XX, RX) {
        var CX, fX, aX, nX, AX, iX, LX, cX, dX = XX.constructor,
          hX = dX.precision;
        if (!XX.s || !RX.s) return RX.s || (RX = new dX(XX)), oX ? BX(RX, hX) : RX;
        if (LX = XX.d, cX = RX.d, AX = XX.e, aX = RX.e, LX = LX.slice(), nX = AX - aX) {
          for (nX < 0 ? (fX = LX, nX = -nX, iX = cX.length) : (fX = cX, aX = AX, iX = LX.length), nX > (iX = (AX = Math.ceil(hX / 7)) > iX ? AX + 1 : iX + 1) && (nX = iX, fX.length = 1), fX.reverse(); nX--;) fX.push(0);
          fX.reverse()
        }
        for ((iX = LX.length) - (nX = cX.length) < 0 && (nX = iX, fX = cX, cX = LX, LX = fX), CX = 0; nX;) CX = (LX[--nX] = LX[nX] + cX[nX] + CX) / GX | 0, LX[nX] %= GX;
        for (CX && (LX.unshift(CX), ++aX), iX = LX.length; 0 == LX[--iX];) LX.pop();
        return RX.d = LX, RX.e = aX, oX ? BX(RX, hX) : RX
      }

      function TX(XX, RX, CX) {
        if (XX !== ~~XX || XX < RX || XX > CX) throw Error(LX + XX)
      }

      function uX(XX) {
        var RX, CX, fX, aX = XX.length - 1,
          nX = "",
          AX = XX[0];
        if (aX > 0) {
          for (nX += AX, RX = 1; RX < aX; RX++)(CX = 7 - (fX = XX[RX] + "").length) && (nX += ZX(CX)), nX += fX;
          (CX = 7 - (fX = (AX = XX[RX]) + "").length) && (nX += ZX(CX))
        } else if (0 === AX) return "0";
        for (; AX % 10 === 0;) AX /= 10;
        return nX + AX
      }
      bX.absoluteValue = bX.abs = function() {
        var XX = new this.constructor(this);
        return XX.s && (XX.s = 1), XX
      }, bX.comparedTo = bX.cmp = function(XX) {
        var RX, CX, fX, aX, nX = this;
        if (XX = new nX.constructor(XX), nX.s !== XX.s) return nX.s || -XX.s;
        if (nX.e !== XX.e) return nX.e > XX.e ^ nX.s < 0 ? 1 : -1;
        for (RX = 0, CX = (fX = nX.d.length) < (aX = XX.d.length) ? fX : aX; RX < CX; ++RX)
          if (nX.d[RX] !== XX.d[RX]) return nX.d[RX] > XX.d[RX] ^ nX.s < 0 ? 1 : -1;
        return fX === aX ? 0 : fX > aX ^ nX.s < 0 ? 1 : -1
      }, bX.decimalPlaces = bX.dp = function() {
        var XX = this,
          RX = XX.d.length - 1,
          CX = 7 * (RX - XX.e);
        if (RX = XX.d[RX])
          for (; RX % 10 == 0; RX /= 10) CX--;
        return CX < 0 ? 0 : CX
      }, bX.dividedBy = bX.div = function(XX) {
        return jX(this, new this.constructor(XX))
      }, bX.dividedToIntegerBy = bX.idiv = function(XX) {
        var RX = this.constructor;
        return BX(jX(this, new RX(XX), 0, 1), RX.precision)
      }, bX.equals = bX.eq = function(XX) {
        return !this.cmp(XX)
      }, bX.exponent = function() {
        return zX(this)
      }, bX.greaterThan = bX.gt = function(XX) {
        return this.cmp(XX) > 0
      }, bX.greaterThanOrEqualTo = bX.gte = function(XX) {
        return this.cmp(XX) >= 0
      }, bX.isInteger = bX.isint = function() {
        return this.e > this.d.length - 2
      }, bX.isNegative = bX.isneg = function() {
        return this.s < 0
      }, bX.isPositive = bX.ispos = function() {
        return this.s > 0
      }, bX.isZero = function() {
        return 0 === this.s
      }, bX.lessThan = bX.lt = function(XX) {
        return this.cmp(XX) < 0
      }, bX.lessThanOrEqualTo = bX.lte = function(XX) {
        return this.cmp(XX) < 1
      }, bX.logarithm = bX.log = function(XX) {
        var RX, CX = this,
          fX = CX.constructor,
          nX = fX.precision,
          AX = nX + 5;
        if (void 0 === XX) XX = new fX(10);
        else if ((XX = new fX(XX)).s < 1 || XX.eq(aX)) throw Error(iX + "NaN");
        if (CX.s < 1) throw Error(iX + (CX.s ? "NaN" : "-Infinity"));
        return CX.eq(aX) ? new fX(0) : (oX = !1, RX = jX(JX(CX, AX), JX(XX, AX), AX), oX = !0, BX(RX, nX))
      }, bX.minus = bX.sub = function(XX) {
        var RX = this;
        return XX = new RX.constructor(XX), RX.s == XX.s ? VX(RX, XX) : QX(RX, (XX.s = -XX.s, XX))
      }, bX.modulo = bX.mod = function(XX) {
        var RX, CX = this,
          fX = CX.constructor,
          aX = fX.precision;
        if (!(XX = new fX(XX)).s) throw Error(iX + "NaN");
        return CX.s ? (oX = !1, RX = jX(CX, XX, 0, 1).times(XX), oX = !0, CX.minus(RX)) : BX(new fX(CX), aX)
      }, bX.naturalExponential = bX.exp = function() {
        return SX(this)
      }, bX.naturalLogarithm = bX.ln = function() {
        return JX(this)
      }, bX.negated = bX.neg = function() {
        var XX = new this.constructor(this);
        return XX.s = -XX.s || 0, XX
      }, bX.plus = bX.add = function(XX) {
        var RX = this;
        return XX = new RX.constructor(XX), RX.s == XX.s ? QX(RX, XX) : VX(RX, (XX.s = -XX.s, XX))
      }, bX.precision = bX.sd = function(XX) {
        var RX, CX, fX, aX = this;
        if (void 0 !== XX && XX !== !!XX && 1 !== XX && 0 !== XX) throw Error(LX + XX);
        if (RX = zX(aX) + 1, CX = 7 * (fX = aX.d.length - 1) + 1, fX = aX.d[fX]) {
          for (; fX % 10 == 0; fX /= 10) CX--;
          for (fX = aX.d[0]; fX >= 10; fX /= 10) CX++
        }
        return XX && RX > CX ? RX : CX
      }, bX.squareRoot = bX.sqrt = function() {
        var XX, RX, CX, fX, aX, nX, AX, LX = this,
          cX = LX.constructor;
        if (LX.s < 1) {
          if (!LX.s) return new cX(0);
          throw Error(iX + "NaN")
        }
        for (XX = zX(LX), oX = !1, 0 == (aX = Math.sqrt(+LX)) || aX == 1 / 0 ? (((RX = uX(LX.d)).length + XX) % 2 == 0 && (RX += "0"), aX = Math.sqrt(RX), XX = dX((XX + 1) / 2) - (XX < 0 || XX % 2), fX = new cX(RX = aX == 1 / 0 ? "1e" + XX : (RX = aX.toExponential()).slice(0, RX.indexOf("e") + 1) + XX)) : fX = new cX(aX.toString()), aX = AX = (CX = cX.precision) + 3;;)
          if (fX = (nX = fX).plus(jX(LX, nX, AX + 2)).times(.5), uX(nX.d).slice(0, AX) === (RX = uX(fX.d)).slice(0, AX)) {
            if (RX = RX.slice(AX - 3, AX + 1), aX == AX && "4999" == RX) {
              if (BX(nX, CX + 1, 0), nX.times(nX).eq(LX)) {
                fX = nX;
                break
              }
            } else if ("9999" != RX) break;
            AX += 4
          } return oX = !0, BX(fX, CX)
      }, bX.times = bX.mul = function(XX) {
        var RX, CX, fX, aX, nX, AX, iX, LX, cX, dX = this,
          hX = dX.constructor,
          PX = dX.d,
          NX = (XX = new hX(XX)).d;
        if (!dX.s || !XX.s) return new hX(0);
        for (XX.s *= dX.s, CX = dX.e + XX.e, (LX = PX.length) < (cX = NX.length) && (nX = PX, PX = NX, NX = nX, AX = LX, LX = cX, cX = AX), nX = [], fX = AX = LX + cX; fX--;) nX.push(0);
        for (fX = cX; --fX >= 0;) {
          for (RX = 0, aX = LX + fX; aX > fX;) iX = nX[aX] + NX[fX] * PX[aX - fX - 1] + RX, nX[aX--] = iX % GX | 0, RX = iX / GX | 0;
          nX[aX] = (nX[aX] + RX) % GX | 0
        }
        for (; !nX[--AX];) nX.pop();
        return RX ? ++CX : nX.shift(), XX.d = nX, XX.e = CX, oX ? BX(XX, hX.precision) : XX
      }, bX.toDecimalPlaces = bX.todp = function(XX, RX) {
        var CX = this,
          fX = CX.constructor;
        return CX = new fX(CX), void 0 === XX ? CX : (TX(XX, 0, nX), void 0 === RX ? RX = fX.rounding : TX(RX, 0, 8), BX(CX, XX + zX(CX) + 1, RX))
      }, bX.toExponential = function(XX, RX) {
        var CX, fX = this,
          aX = fX.constructor;
        return void 0 === XX ? CX = MX(fX, !0) : (TX(XX, 0, nX), void 0 === RX ? RX = aX.rounding : TX(RX, 0, 8), CX = MX(fX = BX(new aX(fX), XX + 1, RX), !0, XX + 1)), CX
      }, bX.toFixed = function(XX, RX) {
        var CX, fX, aX = this,
          AX = aX.constructor;
        return void 0 === XX ? MX(aX) : (TX(XX, 0, nX), void 0 === RX ? RX = AX.rounding : TX(RX, 0, 8), CX = MX((fX = BX(new AX(aX), XX + zX(aX) + 1, RX)).abs(), !1, XX + zX(fX) + 1), aX.isneg() && !aX.isZero() ? "-" + CX : CX)
      }, bX.toInteger = bX.toint = function() {
        var XX = this,
          RX = XX.constructor;
        return BX(new RX(XX), zX(XX) + 1, RX.rounding)
      }, bX.toNumber = function() {
        return +this
      }, bX.toPower = bX.pow = function(XX) {
        var RX, CX, fX, nX, AX, LX, cX = this,
          hX = cX.constructor,
          PX = +(XX = new hX(XX));
        if (!XX.s) return new hX(aX);
        if (!(cX = new hX(cX)).s) {
          if (XX.s < 1) throw Error(iX + "Infinity");
          return cX
        }
        if (cX.eq(aX)) return cX;
        if (fX = hX.precision, XX.eq(aX)) return BX(cX, fX);
        if (LX = (RX = XX.e) >= (CX = XX.d.length - 1), AX = cX.s, LX) {
          if ((CX = PX < 0 ? -PX : PX) <= NX) {
            for (nX = new hX(aX), RX = Math.ceil(fX / 7 + 4), oX = !1; CX % 2 && UX((nX = nX.times(cX)).d, RX), 0 !== (CX = dX(CX / 2));) UX((cX = cX.times(cX)).d, RX);
            return oX = !0, XX.s < 0 ? new hX(aX).div(nX) : BX(nX, fX)
          }
        } else if (AX < 0) throw Error(iX + "NaN");
        return AX = AX < 0 && 1 & XX.d[Math.max(RX, CX)] ? -1 : 1, cX.s = 1, oX = !1, nX = XX.times(JX(cX, fX + 12)), oX = !0, (nX = SX(nX)).s = AX, nX
      }, bX.toPrecision = function(XX, RX) {
        var CX, fX, aX = this,
          AX = aX.constructor;
        return void 0 === XX ? fX = MX(aX, (CX = zX(aX)) <= AX.toExpNeg || CX >= AX.toExpPos) : (TX(XX, 1, nX), void 0 === RX ? RX = AX.rounding : TX(RX, 0, 8), fX = MX(aX = BX(new AX(aX), XX, RX), XX <= (CX = zX(aX)) || CX <= AX.toExpNeg, XX)), fX
      }, bX.toSignificantDigits = bX.tosd = function(XX, RX) {
        var CX = this.constructor;
        return void 0 === XX ? (XX = CX.precision, RX = CX.rounding) : (TX(XX, 1, nX), void 0 === RX ? RX = CX.rounding : TX(RX, 0, 8)), BX(new CX(this), XX, RX)
      }, bX.toString = bX.valueOf = bX.val = bX.toJSON = function() {
        var XX = this,
          RX = zX(XX),
          CX = XX.constructor;
        return MX(XX, RX <= CX.toExpNeg || RX >= CX.toExpPos)
      };
      var jX = function() {
        function XX(XX, RX) {
          var CX, fX = 0,
            aX = XX.length;
          for (XX = XX.slice(); aX--;) CX = XX[aX] * RX + fX, XX[aX] = CX % GX | 0, fX = CX / GX | 0;
          return fX && XX.unshift(fX), XX
        }

        function RX(XX, RX, CX, fX) {
          var aX, nX;
          if (CX != fX) nX = CX > fX ? 1 : -1;
          else
            for (aX = nX = 0; aX < CX; aX++)
              if (XX[aX] != RX[aX]) {
                nX = XX[aX] > RX[aX] ? 1 : -1;
                break
              } return nX
        }

        function CX(XX, RX, CX) {
          for (var fX = 0; CX--;) XX[CX] -= fX, fX = XX[CX] < RX[CX] ? 1 : 0, XX[CX] = fX * GX + XX[CX] - RX[CX];
          for (; !XX[0] && XX.length > 1;) XX.shift()
        }
        return function(fX, aX, nX, AX) {
          var oX, LX, cX, dX, hX, PX, NX, eX, bX, QX, TX, uX, jX, SX, WX, ZX, JX, pX, VX = fX.constructor,
            MX = fX.s == aX.s ? 1 : -1,
            UX = fX.d,
            FX = aX.d;
          if (!fX.s) return new VX(fX);
          if (!aX.s) throw Error(iX + "Division by zero");
          for (LX = fX.e - aX.e, JX = FX.length, WX = UX.length, eX = (NX = new VX(MX)).d = [], cX = 0; FX[cX] == (UX[cX] || 0);) ++cX;
          if (FX[cX] > (UX[cX] || 0) && --LX, (uX = null == nX ? nX = VX.precision : AX ? nX + (zX(fX) - zX(aX)) + 1 : nX) < 0) return new VX(0);
          if (uX = uX / 7 + 2 | 0, cX = 0, 1 == JX)
            for (dX = 0, FX = FX[0], uX++;
              (cX < WX || dX) && uX--; cX++) jX = dX * GX + (UX[cX] || 0), eX[cX] = jX / FX | 0, dX = jX % FX | 0;
          else {
            for ((dX = GX / (FX[0] + 1) | 0) > 1 && (FX = XX(FX, dX), UX = XX(UX, dX), JX = FX.length, WX = UX.length), SX = JX, QX = (bX = UX.slice(0, JX)).length; QX < JX;) bX[QX++] = 0;
            (pX = FX.slice()).unshift(0), ZX = FX[0], FX[1] >= GX / 2 && ++ZX;
            do {
              dX = 0, (oX = RX(FX, bX, JX, QX)) < 0 ? (TX = bX[0], JX != QX && (TX = TX * GX + (bX[1] || 0)), (dX = TX / ZX | 0) > 1 ? (dX >= GX && (dX = GX - 1), 1 == (oX = RX(hX = XX(FX, dX), bX, PX = hX.length, QX = bX.length)) && (dX--, CX(hX, JX < PX ? pX : FX, PX))) : (0 == dX && (oX = dX = 1), hX = FX.slice()), (PX = hX.length) < QX && hX.unshift(0), CX(bX, hX, QX), -1 == oX && (oX = RX(FX, bX, JX, QX = bX.length)) < 1 && (dX++, CX(bX, JX < QX ? pX : FX, QX)), QX = bX.length) : 0 === oX && (dX++, bX = [0]), eX[cX++] = dX, oX && bX[0] ? bX[QX++] = UX[SX] || 0 : (bX = [UX[SX]], QX = 1)
            } while ((SX++ < WX || void 0 !== bX[0]) && uX--)
          }
          return eX[0] || eX.shift(), NX.e = LX, BX(NX, AX ? nX + zX(NX) + 1 : nX)
        }
      }();

      function SX(XX, RX) {
        var CX, fX, nX, AX, iX, LX = 0,
          dX = 0,
          PX = XX.constructor,
          GX = PX.precision;
        if (zX(XX) > 16) throw Error(cX + zX(XX));
        if (!XX.s) return new PX(aX);
        for (null == RX ? (oX = !1, iX = GX) : iX = RX, AX = new PX(.03125); XX.abs().gte(.1);) XX = XX.times(AX), dX += 5;
        for (iX += Math.log(hX(2, dX)) / Math.LN10 * 2 + 5 | 0, CX = fX = nX = new PX(aX), PX.precision = iX;;) {
          if (fX = BX(fX.times(XX), iX), CX = CX.times(++LX), uX((AX = nX.plus(jX(fX, CX, iX))).d).slice(0, iX) === uX(nX.d).slice(0, iX)) {
            for (; dX--;) nX = BX(nX.times(nX), iX);
            return PX.precision = GX, null == RX ? (oX = !0, BX(nX, GX)) : nX
          }
          nX = AX
        }
      }

      function zX(XX) {
        for (var RX = 7 * XX.e, CX = XX.d[0]; CX >= 10; CX /= 10) RX++;
        return RX
      }

      function WX(XX, RX, CX) {
        if (RX > XX.LN10.sd()) throw oX = !0, CX && (XX.precision = CX), Error(iX + "LN10 precision limit exceeded");
        return BX(new XX(XX.LN10), RX)
      }

      function ZX(XX) {
        for (var RX = ""; XX--;) RX += "0";
        return RX
      }

      function JX(XX, RX) {
        var CX, fX, nX, AX, LX, cX, dX, hX, PX, GX = 1,
          NX = XX,
          eX = NX.d,
          bX = NX.constructor,
          QX = bX.precision;
        if (NX.s < 1) throw Error(iX + (NX.s ? "NaN" : "-Infinity"));
        if (NX.eq(aX)) return new bX(0);
        if (null == RX ? (oX = !1, hX = QX) : hX = RX, NX.eq(10)) return null == RX && (oX = !0), WX(bX, hX);
        if (hX += 10, bX.precision = hX, fX = (CX = uX(eX)).charAt(0), AX = zX(NX), !(Math.abs(AX) < 15e14)) return dX = WX(bX, hX + 2, QX).times(AX + ""), NX = JX(new bX(fX + "." + CX.slice(1)), hX - 10).plus(dX), bX.precision = QX, null == RX ? (oX = !0, BX(NX, QX)) : NX;
        for (; fX < 7 && 1 != fX || 1 == fX && CX.charAt(1) > 3;) fX = (CX = uX((NX = NX.times(XX)).d)).charAt(0), GX++;
        for (AX = zX(NX), fX > 1 ? (NX = new bX("0." + CX), AX++) : NX = new bX(fX + "." + CX.slice(1)), cX = LX = NX = jX(NX.minus(aX), NX.plus(aX), hX), PX = BX(NX.times(NX), hX), nX = 3;;) {
          if (LX = BX(LX.times(PX), hX), uX((dX = cX.plus(jX(LX, new bX(nX), hX))).d).slice(0, hX) === uX(cX.d).slice(0, hX)) return cX = cX.times(2), 0 !== AX && (cX = cX.plus(WX(bX, hX + 2, QX).times(AX + ""))), cX = jX(cX, new bX(GX), hX), bX.precision = QX, null == RX ? (oX = !0, BX(cX, QX)) : cX;
          cX = dX, nX += 2
        }
      }

      function pX(XX, RX) {
        var CX, fX, aX;
        for ((CX = RX.indexOf(".")) > -1 && (RX = RX.replace(".", "")), (fX = RX.search(/e/i)) > 0 ? (CX < 0 && (CX = fX), CX += +RX.slice(fX + 1), RX = RX.substring(0, fX)) : CX < 0 && (CX = RX.length), fX = 0; 48 === RX.charCodeAt(fX);) ++fX;
        for (aX = RX.length; 48 === RX.charCodeAt(aX - 1);) --aX;
        if (RX = RX.slice(fX, aX)) {
          if (aX -= fX, CX = CX - fX - 1, XX.e = dX(CX / 7), XX.d = [], fX = (CX + 1) % 7, CX < 0 && (fX += 7), fX < aX) {
            for (fX && XX.d.push(+RX.slice(0, fX)), aX -= 7; fX < aX;) XX.d.push(+RX.slice(fX, fX += 7));
            fX = 7 - (RX = RX.slice(fX)).length
          } else fX -= aX;
          for (; fX--;) RX += "0";
          if (XX.d.push(+RX), oX && (XX.e > eX || XX.e < -eX)) throw Error(cX + CX)
        } else XX.s = 0, XX.e = 0, XX.d = [0];
        return XX
      }

      function BX(XX, RX, CX) {
        var fX, aX, nX, AX, iX, LX, PX, NX, bX = XX.d;
        for (AX = 1, nX = bX[0]; nX >= 10; nX /= 10) AX++;
        if ((fX = RX - AX) < 0) fX += 7, aX = RX, PX = bX[NX = 0];
        else {
          if ((NX = Math.ceil((fX + 1) / 7)) >= (nX = bX.length)) return XX;
          for (PX = nX = bX[NX], AX = 1; nX >= 10; nX /= 10) AX++;
          aX = (fX %= 7) - 7 + AX
        }
        if (void 0 !== CX && (iX = PX / (nX = hX(10, AX - aX - 1)) % 10 | 0, LX = RX < 0 || void 0 !== bX[NX + 1] || PX % nX, LX = CX < 4 ? (iX || LX) && (0 == CX || CX == (XX.s < 0 ? 3 : 2)) : iX > 5 || 5 == iX && (4 == CX || LX || 6 == CX && (fX > 0 ? aX > 0 ? PX / hX(10, AX - aX) : 0 : bX[NX - 1]) % 10 & 1 || CX == (XX.s < 0 ? 8 : 7))), RX < 1 || !bX[0]) return LX ? (nX = zX(XX), bX.length = 1, RX = RX - nX - 1, bX[0] = hX(10, (7 - RX % 7) % 7), XX.e = dX(-RX / 7) || 0) : (bX.length = 1, bX[0] = XX.e = XX.s = 0), XX;
        if (0 == fX ? (bX.length = NX, nX = 1, NX--) : (bX.length = NX + 1, nX = hX(10, 7 - fX), bX[NX] = aX > 0 ? (PX / hX(10, AX - aX) % hX(10, aX) | 0) * nX : 0), LX)
          for (;;) {
            if (0 == NX) {
              (bX[0] += nX) == GX && (bX[0] = 1, ++XX.e);
              break
            }
            if (bX[NX] += nX, bX[NX] != GX) break;
            bX[NX--] = 0, nX = 1
          }
        for (fX = bX.length; 0 === bX[--fX];) bX.pop();
        if (oX && (XX.e > eX || XX.e < -eX)) throw Error(cX + zX(XX));
        return XX
      }

      function VX(XX, RX) {
        var CX, fX, aX, nX, AX, iX, LX, cX, dX, hX, PX = XX.constructor,
          NX = PX.precision;
        if (!XX.s || !RX.s) return RX.s ? RX.s = -RX.s : RX = new PX(XX), oX ? BX(RX, NX) : RX;
        if (LX = XX.d, hX = RX.d, fX = RX.e, cX = XX.e, LX = LX.slice(), AX = cX - fX) {
          for ((dX = AX < 0) ? (CX = LX, AX = -AX, iX = hX.length) : (CX = hX, fX = cX, iX = LX.length), AX > (aX = Math.max(Math.ceil(NX / 7), iX) + 2) && (AX = aX, CX.length = 1), CX.reverse(), aX = AX; aX--;) CX.push(0);
          CX.reverse()
        } else {
          for ((dX = (aX = LX.length) < (iX = hX.length)) && (iX = aX), aX = 0; aX < iX; aX++)
            if (LX[aX] != hX[aX]) {
              dX = LX[aX] < hX[aX];
              break
            } AX = 0
        }
        for (dX && (CX = LX, LX = hX, hX = CX, RX.s = -RX.s), iX = LX.length, aX = hX.length - iX; aX > 0; --aX) LX[iX++] = 0;
        for (aX = hX.length; aX > AX;) {
          if (LX[--aX] < hX[aX]) {
            for (nX = aX; nX && 0 === LX[--nX];) LX[nX] = GX - 1;
            --LX[nX], LX[aX] += GX
          }
          LX[aX] -= hX[aX]
        }
        for (; 0 === LX[--iX];) LX.pop();
        for (; 0 === LX[0]; LX.shift()) --fX;
        return LX[0] ? (RX.d = LX, RX.e = fX, oX ? BX(RX, NX) : RX) : new PX(0)
      }

      function MX(XX, RX, CX) {
        var fX, aX = zX(XX),
          nX = uX(XX.d),
          AX = nX.length;
        return RX ? (CX && (fX = CX - AX) > 0 ? nX = nX.charAt(0) + "." + nX.slice(1) + ZX(fX) : AX > 1 && (nX = nX.charAt(0) + "." + nX.slice(1)), nX = nX + (aX < 0 ? "e" : "e+") + aX) : aX < 0 ? (nX = "0." + ZX(-aX - 1) + nX, CX && (fX = CX - AX) > 0 && (nX += ZX(fX))) : aX >= AX ? (nX += ZX(aX + 1 - AX), CX && (fX = CX - aX - 1) > 0 && (nX = nX + "." + ZX(fX))) : ((fX = aX + 1) < AX && (nX = nX.slice(0, fX) + "." + nX.slice(fX)), CX && (fX = CX - AX) > 0 && (aX + 1 === AX && (nX += "."), nX += ZX(fX))), XX.s < 0 ? "-" + nX : nX
      }

      function UX(XX, RX) {
        if (XX.length > RX) return XX.length = RX, !0
      }

      function FX(XX) {
        if (!XX || "object" !== typeof XX) throw Error(iX + "Object expected");
        var RX, CX, fX, aX = ["precision", 1, nX, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
        for (RX = 0; RX < aX.length; RX += 3)
          if (void 0 !== (fX = XX[CX = aX[RX]])) {
            if (!(dX(fX) === fX && fX >= aX[RX + 1] && fX <= aX[RX + 2])) throw Error(LX + CX + ": " + fX);
            this[CX] = fX
          } if (void 0 !== (fX = XX[CX = "LN10"])) {
          if (fX != Math.LN10) throw Error(LX + CX + ": " + fX);
          this[CX] = new this(fX)
        }
        return this
      }
      AX = function XX(RX) {
        var CX, fX, aX;

        function nX(XX) {
          var RX = this;
          if (!(RX instanceof nX)) return new nX(XX);
          if (RX.constructor = nX, XX instanceof nX) return RX.s = XX.s, RX.e = XX.e, void(RX.d = (XX = XX.d) ? XX.slice() : XX);
          if ("number" === typeof XX) {
            if (0 * XX !== 0) throw Error(LX + XX);
            if (XX > 0) RX.s = 1;
            else {
              if (!(XX < 0)) return RX.s = 0, RX.e = 0, void(RX.d = [0]);
              XX = -XX, RX.s = -1
            }
            return XX === ~~XX && XX < 1e7 ? (RX.e = 0, void(RX.d = [XX])) : pX(RX, XX.toString())
          }
          if ("string" !== typeof XX) throw Error(LX + XX);
          if (45 === XX.charCodeAt(0) ? (XX = XX.slice(1), RX.s = -1) : RX.s = 1, !PX.test(XX)) throw Error(LX + XX);
          pX(RX, XX)
        }
        if (nX.prototype = bX, nX.ROUND_UP = 0, nX.ROUND_DOWN = 1, nX.ROUND_CEIL = 2, nX.ROUND_FLOOR = 3, nX.ROUND_HALF_UP = 4, nX.ROUND_HALF_DOWN = 5, nX.ROUND_HALF_EVEN = 6, nX.ROUND_HALF_CEIL = 7, nX.ROUND_HALF_FLOOR = 8, nX.clone = XX, nX.config = nX.set = FX, void 0 === RX && (RX = {}), RX)
          for (aX = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], CX = 0; CX < aX.length;) RX.hasOwnProperty(fX = aX[CX++]) || (RX[fX] = this[fX]);
        return nX.config(RX), nX
      }(AX), AX.default = AX.Decimal = AX, aX = new AX(1), void 0 === (fX = function() {
        return AX
      }.call(RX, CX, RX, XX)) || (XX.exports = fX)
    }()
  },
  6697: (XX, RX, CX) => {
    var fX = CX(6163)(CX(6014), "DataView");
    XX.exports = fX
  },
  6147: (XX, RX, CX) => {
    var fX = CX(6154),
      aX = CX(6188),
      nX = CX(6192),
      AX = CX(6197),
      oX = CX(6200);

    function iX(XX) {
      var RX = -1,
        CX = null == XX ? 0 : XX.length;
      for (this.clear(); ++RX < CX;) {
        var fX = XX[RX];
        this.set(fX[0], fX[1])
      }
    }
    iX.prototype.clear = fX, iX.prototype.delete = aX, iX.prototype.get = nX, iX.prototype.has = AX, iX.prototype.set = oX, XX.exports = iX
  },
  6206: (XX, RX, CX) => {
    var fX = CX(6212),
      aX = CX(6215),
      nX = CX(6229),
      AX = CX(6238),
      oX = CX(6241);

    function iX(XX) {
      var RX = -1,
        CX = null == XX ? 0 : XX.length;
      for (this.clear(); ++RX < CX;) {
        var fX = XX[RX];
        this.set(fX[0], fX[1])
      }
    }
    iX.prototype.clear = fX, iX.prototype.delete = aX, iX.prototype.get = nX, iX.prototype.has = AX, iX.prototype.set = oX, XX.exports = iX
  },
  6249: (XX, RX, CX) => {
    var fX = CX(6163)(CX(6014), "Map");
    XX.exports = fX
  },
  6140: (XX, RX, CX) => {
    var fX = CX(6143),
      aX = CX(6254),
      nX = CX(6268),
      AX = CX(6273),
      oX = CX(6282);

    function iX(XX) {
      var RX = -1,
        CX = null == XX ? 0 : XX.length;
      for (this.clear(); ++RX < CX;) {
        var fX = XX[RX];
        this.set(fX[0], fX[1])
      }
    }
    iX.prototype.clear = fX, iX.prototype.delete = aX, iX.prototype.get = nX, iX.prototype.has = AX, iX.prototype.set = oX, XX.exports = iX
  },
  6699: (XX, RX, CX) => {
    var fX = CX(6163)(CX(6014), "Promise");
    XX.exports = fX
  },
  6708: (XX, RX, CX) => {
    var fX = CX(6163)(CX(6014), "Set");
    XX.exports = fX
  },
  6517: (XX, RX, CX) => {
    var fX = CX(6140),
      aX = CX(6520),
      nX = CX(6525);

    function AX(XX) {
      var RX = -1,
        CX = null == XX ? 0 : XX.length;
      for (this.__data__ = new fX; ++RX < CX;) this.add(XX[RX])
    }
    AX.prototype.add = AX.prototype.push = aX, AX.prototype.has = nX, XX.exports = AX
  },
  6471: (XX, RX, CX) => {
    var fX = CX(6206),
      aX = CX(6480),
      nX = CX(6486),
      AX = CX(6492),
      oX = CX(6494),
      iX = CX(6496);

    function LX(XX) {
      var RX = this.__data__ = new fX(XX);
      this.size = RX.size
    }
    LX.prototype.clear = aX, LX.prototype.delete = nX, LX.prototype.get = AX, LX.prototype.has = oX, LX.prototype.set = iX, XX.exports = LX
  },
  6056: (XX, RX, CX) => {
    var fX = CX(6014).Symbol;
    XX.exports = fX
  },
  6552: (XX, RX, CX) => {
    var fX = CX(6014).Uint8Array;
    XX.exports = fX
  },
  6717: (XX, RX, CX) => {
    var fX = CX(6163)(CX(6014), "WeakMap");
    XX.exports = fX
  },
  6842: XX => {
    XX.exports = function(XX, RX, CX) {
      switch (CX.length) {
        case 0:
          return XX.call(RX);
        case 1:
          return XX.call(RX, CX[0]);
        case 2:
          return XX.call(RX, CX[0], CX[1]);
        case 3:
          return XX.call(RX, CX[0], CX[1], CX[2])
      }
      return XX.apply(RX, CX)
    }
  },
  7187: XX => {
    XX.exports = function(XX, RX) {
      for (var CX = -1, fX = null == XX ? 0 : XX.length; ++CX < fX;)
        if (!RX(XX[CX], CX, XX)) return !1;
      return !0
    }
  },
  6595: XX => {
    XX.exports = function(XX, RX) {
      for (var CX = -1, fX = null == XX ? 0 : XX.length, aX = 0, nX = []; ++CX < fX;) {
        var AX = XX[CX];
        RX(AX, CX, XX) && (nX[aX++] = AX)
      }
      return nX
    }
  },
  6912: (XX, RX, CX) => {
    var fX = CX(6919);
    XX.exports = function(XX, RX) {
      return !!(null == XX ? 0 : XX.length) && fX(XX, RX, 0) > -1
    }
  },
  6937: XX => {
    XX.exports = function(XX, RX, CX) {
      for (var fX = -1, aX = null == XX ? 0 : XX.length; ++fX < aX;)
        if (CX(RX, XX[fX])) return !0;
      return !1
    }
  },
  6616: (XX, RX, CX) => {
    var fX = CX(6619),
      aX = CX(6438),
      nX = CX(6090),
      AX = CX(6628),
      oX = CX(6400),
      iX = CX(6643),
      LX = Object.prototype.hasOwnProperty;
    XX.exports = function(XX, RX) {
      var CX = nX(XX),
        cX = !CX && aX(XX),
        dX = !CX && !cX && AX(XX),
        hX = !CX && !cX && !dX && iX(XX),
        PX = CX || cX || dX || hX,
        GX = PX ? fX(XX.length, String) : [],
        NX = GX.length;
      for (var eX in XX) !RX && !LX.call(XX, eX) || PX && ("length" == eX || dX && ("offset" == eX || "parent" == eX) || hX && ("buffer" == eX || "byteLength" == eX || "byteOffset" == eX) || oX(eX, NX)) || GX.push(eX);
      return GX
    }
  },
  6304: XX => {
    XX.exports = function(XX, RX) {
      for (var CX = -1, fX = null == XX ? 0 : XX.length, aX = Array(fX); ++CX < fX;) aX[CX] = RX(XX[CX], CX, XX);
      return aX
    }
  },
  6431: XX => {
    XX.exports = function(XX, RX) {
      for (var CX = -1, fX = RX.length, aX = XX.length; ++CX < fX;) XX[aX + CX] = RX[CX];
      return XX
    }
  },
  6527: XX => {
    XX.exports = function(XX, RX) {
      for (var CX = -1, fX = null == XX ? 0 : XX.length; ++CX < fX;)
        if (RX(XX[CX], CX, XX)) return !0;
      return !1
    }
  },
  7002: XX => {
    XX.exports = function(XX) {
      return XX.split("")
    }
  },
  6219: (XX, RX, CX) => {
    var fX = CX(6223);
    XX.exports = function(XX, RX) {
      for (var CX = XX.length; CX--;)
        if (fX(XX[CX][0], RX)) return CX;
      return -1
    }
  },
  7174: (XX, RX, CX) => {
    var fX = CX(6859);
    XX.exports = function(XX, RX, CX) {
      "__proto__" == RX && fX ? fX(XX, RX, {
        configurable: !0,
        enumerable: !0,
        value: CX,
        writable: !0
      }) : XX[RX] = CX
    }
  },
  6795: (XX, RX, CX) => {
    var fX = CX(6798),
      aX = CX(6811)(fX);
    XX.exports = aX
  },
  7194: (XX, RX, CX) => {
    var fX = CX(6795);
    XX.exports = function(XX, RX) {
      var CX = !0;
      return fX(XX, (function(XX, fX, aX) {
        return CX = !!RX(XX, fX, aX)
      })), CX
    }
  },
  7074: (XX, RX, CX) => {
    var fX = CX(6043);
    XX.exports = function(XX, RX, CX) {
      for (var aX = -1, nX = XX.length; ++aX < nX;) {
        var AX = XX[aX],
          oX = RX(AX);
        if (null != oX && (void 0 === iX ? oX === oX && !fX(oX) : CX(oX, iX))) var iX = oX,
          LX = AX
      }
      return LX
    }
  },
  6926: XX => {
    XX.exports = function(XX, RX, CX, fX) {
      for (var aX = XX.length, nX = CX + (fX ? 1 : -1); fX ? nX-- : ++nX < aX;)
        if (RX(XX[nX], nX, XX)) return nX;
      return -1
    }
  },
  6424: (XX, RX, CX) => {
    var fX = CX(6431),
      aX = CX(6433);
    XX.exports = function XX(RX, CX, nX, AX, oX) {
      var iX = -1,
        LX = RX.length;
      for (nX || (nX = aX), oX || (oX = []); ++iX < LX;) {
        var cX = RX[iX];
        CX > 0 && nX(cX) ? CX > 1 ? XX(cX, CX - 1, nX, AX, oX) : fX(oX, cX) : AX || (oX[oX.length] = cX)
      }
      return oX
    }
  },
  6801: (XX, RX, CX) => {
    var fX = CX(6805)();
    XX.exports = fX
  },
  6798: (XX, RX, CX) => {
    var fX = CX(6801),
      aX = CX(6613);
    XX.exports = function(XX, RX) {
      return XX && fX(XX, RX, aX)
    }
  },
  6117: (XX, RX, CX) => {
    var fX = CX(6119),
      aX = CX(6308);
    XX.exports = function(XX, RX) {
      for (var CX = 0, nX = (RX = fX(RX, XX)).length; null != XX && CX < nX;) XX = XX[aX(RX[CX++])];
      return CX && CX == nX ? XX : void 0
    }
  },
  6579: (XX, RX, CX) => {
    var fX = CX(6431),
      aX = CX(6090);
    XX.exports = function(XX, RX, CX) {
      var nX = RX(XX);
      return aX(XX) ? nX : fX(nX, CX(XX))
    }
  },
  6049: (XX, RX, CX) => {
    var fX = CX(6056),
      aX = CX(6064),
      nX = CX(6067),
      AX = fX ? fX.toStringTag : void 0;
    XX.exports = function(XX) {
      return null == XX ? void 0 === XX ? "[object Undefined]" : "[object Null]" : AX && AX in Object(XX) ? aX(XX) : nX(XX)
    }
  },
  7082: XX => {
    XX.exports = function(XX, RX) {
      return XX > RX
    }
  },
  6752: XX => {
    XX.exports = function(XX, RX) {
      return null != XX && RX in Object(XX)
    }
  },
  6919: (XX, RX, CX) => {
    var fX = CX(6926),
      aX = CX(6928),
      nX = CX(6931);
    XX.exports = function(XX, RX, CX) {
      return RX === RX ? nX(XX, RX, CX) : fX(XX, aX, CX)
    }
  },
  6442: (XX, RX, CX) => {
    var fX = CX(6049),
      aX = CX(6074);
    XX.exports = function(XX) {
      return aX(XX) && "[object Arguments]" == fX(XX)
    }
  },
  6503: (XX, RX, CX) => {
    var fX = CX(6505),
      aX = CX(6074);
    XX.exports = function XX(RX, CX, nX, AX, oX) {
      return RX === CX || (null == RX || null == CX || !aX(RX) && !aX(CX) ? RX !== RX && CX !== CX : fX(RX, CX, nX, AX, XX, oX))
    }
  },
  6505: (XX, RX, CX) => {
    var fX = CX(6471),
      aX = CX(6514),
      nX = CX(6544),
      AX = CX(6563),
      oX = CX(6692),
      iX = CX(6090),
      LX = CX(6628),
      cX = CX(6643),
      dX = "[object Arguments]",
      hX = "[object Array]",
      PX = "[object Object]",
      GX = Object.prototype.hasOwnProperty;
    XX.exports = function(XX, RX, CX, NX, eX, bX) {
      var QX = iX(XX),
        TX = iX(RX),
        uX = QX ? hX : oX(XX),
        jX = TX ? hX : oX(RX),
        SX = (uX = uX == dX ? PX : uX) == PX,
        zX = (jX = jX == dX ? PX : jX) == PX,
        WX = uX == jX;
      if (WX && LX(XX)) {
        if (!LX(RX)) return !1;
        QX = !0, SX = !1
      }
      if (WX && !SX) return bX || (bX = new fX), QX || cX(XX) ? aX(XX, RX, CX, NX, eX, bX) : nX(XX, RX, uX, CX, NX, eX, bX);
      if (!(1 & CX)) {
        var ZX = SX && GX.call(XX, "__wrapped__"),
          JX = zX && GX.call(RX, "__wrapped__");
        if (ZX || JX) {
          var pX = ZX ? XX.value() : XX,
            BX = JX ? RX.value() : RX;
          return bX || (bX = new fX), eX(pX, BX, CX, NX, bX)
        }
      }
      return !!WX && (bX || (bX = new fX), AX(XX, RX, CX, NX, eX, bX))
    }
  },
  6466: (XX, RX, CX) => {
    var fX = CX(6471),
      aX = CX(6503);
    XX.exports = function(XX, RX, CX, nX) {
      var AX = CX.length,
        oX = AX,
        iX = !nX;
      if (null == XX) return !oX;
      for (XX = Object(XX); AX--;) {
        var LX = CX[AX];
        if (iX && LX[2] ? LX[1] !== XX[LX[0]] : !(LX[0] in XX)) return !1
      }
      for (; ++AX < oX;) {
        var cX = (LX = CX[AX])[0],
          dX = XX[cX],
          hX = LX[1];
        if (iX && LX[2]) {
          if (void 0 === dX && !(cX in XX)) return !1
        } else {
          var PX = new fX;
          if (nX) var GX = nX(dX, hX, cX, XX, RX, PX);
          if (!(void 0 === GX ? aX(hX, dX, 3, nX, PX) : GX)) return !1
        }
      }
      return !0
    }
  },
  6928: XX => {
    XX.exports = function(XX) {
      return XX !== XX
    }
  },
  6166: (XX, RX, CX) => {
    var fX = CX(6168),
      aX = CX(6170),
      nX = CX(5999),
      AX = CX(6182),
      oX = /^\[object .+?Constructor\]$/,
      iX = Function.prototype,
      LX = Object.prototype,
      cX = iX.toString,
      dX = LX.hasOwnProperty,
      hX = RegExp("^" + cX.call(dX).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
    XX.exports = function(XX) {
      return !(!nX(XX) || aX(XX)) && (fX(XX) ? hX : oX).test(AX(XX))
    }
  },
  6650: (XX, RX, CX) => {
    var fX = CX(6049),
      aX = CX(6395),
      nX = CX(6074),
      AX = {};
    AX["[object Float32Array]"] = AX["[object Float64Array]"] = AX["[object Int8Array]"] = AX["[object Int16Array]"] = AX["[object Int32Array]"] = AX["[object Uint8Array]"] = AX["[object Uint8ClampedArray]"] = AX["[object Uint16Array]"] = AX["[object Uint32Array]"] = !0, AX["[object Arguments]"] = AX["[object Array]"] = AX["[object ArrayBuffer]"] = AX["[object Boolean]"] = AX["[object DataView]"] = AX["[object Date]"] = AX["[object Error]"] = AX["[object Function]"] = AX["[object Map]"] = AX["[object Number]"] = AX["[object Object]"] = AX["[object RegExp]"] = AX["[object Set]"] = AX["[object String]"] = AX["[object WeakMap]"] = !1, XX.exports = function(XX) {
      return nX(XX) && aX(XX.length) && !!AX[fX(XX)]
    }
  },
  6453: (XX, RX, CX) => {
    var fX = CX(6461),
      aX = CX(6740),
      nX = CX(6767),
      AX = CX(6090),
      oX = CX(6770);
    XX.exports = function(XX) {
      return "function" == typeof XX ? XX : null == XX ? nX : "object" == typeof XX ? AX(XX) ? aX(XX[0], XX[1]) : fX(XX) : oX(XX)
    }
  },
  6673: (XX, RX, CX) => {
    var fX = CX(6676),
      aX = CX(6680),
      nX = Object.prototype.hasOwnProperty;
    XX.exports = function(XX) {
      if (!fX(XX)) return aX(XX);
      var RX = [];
      for (var CX in Object(XX)) nX.call(XX, CX) && "constructor" != CX && RX.push(CX);
      return RX
    }
  },
  7091: XX => {
    XX.exports = function(XX, RX) {
      return XX < RX
    }
  },
  6791: (XX, RX, CX) => {
    var fX = CX(6795),
      aX = CX(6386);
    XX.exports = function(XX, RX) {
      var CX = -1,
        nX = aX(XX) ? Array(XX.length) : [];
      return fX(XX, (function(XX, fX, aX) {
        nX[++CX] = RX(XX, fX, aX)
      })), nX
    }
  },
  6461: (XX, RX, CX) => {
    var fX = CX(6466),
      aX = CX(6721),
      nX = CX(6731);
    XX.exports = function(XX) {
      var RX = aX(XX);
      return 1 == RX.length && RX[0][2] ? nX(RX[0][0], RX[0][1]) : function(CX) {
        return CX === XX || fX(CX, XX, RX)
      }
    }
  },
  6740: (XX, RX, CX) => {
    var fX = CX(6503),
      aX = CX(6110),
      nX = CX(6746),
      AX = CX(6125),
      oX = CX(6729),
      iX = CX(6731),
      LX = CX(6308);
    XX.exports = function(XX, RX) {
      return AX(XX) && oX(RX) ? iX(LX(XX), RX) : function(CX) {
        var AX = aX(CX, XX);
        return void 0 === AX && AX === RX ? nX(CX, XX) : fX(RX, AX, 3)
      }
    }
  },
  6447: (XX, RX, CX) => {
    var fX = CX(6304),
      aX = CX(6117),
      nX = CX(6453),
      AX = CX(6791),
      oX = CX(6818),
      iX = CX(6657),
      LX = CX(6822),
      cX = CX(6767),
      dX = CX(6090);
    XX.exports = function(XX, RX, CX) {
      RX = RX.length ? fX(RX, (function(XX) {
        return dX(XX) ? function(RX) {
          return aX(RX, 1 === XX.length ? XX[0] : XX)
        } : XX
      })) : [cX];
      var hX = -1;
      RX = fX(RX, iX(nX));
      var PX = AX(XX, (function(XX, CX, aX) {
        return {
          criteria: fX(RX, (function(RX) {
            return RX(XX)
          })),
          index: ++hX,
          value: XX
        }
      }));
      return oX(PX, (function(XX, RX) {
        return LX(XX, RX, CX)
      }))
    }
  },
  6773: XX => {
    XX.exports = function(XX) {
      return function(RX) {
        return null == RX ? void 0 : RX[XX]
      }
    }
  },
  6782: (XX, RX, CX) => {
    var fX = CX(6117);
    XX.exports = function(XX) {
      return function(RX) {
        return fX(RX, XX)
      }
    }
  },
  6377: XX => {
    var RX = Math.ceil,
      CX = Math.max;
    XX.exports = function(XX, fX, aX, nX) {
      for (var AX = -1, oX = CX(RX((fX - XX) / (aX || 1)), 0), iX = Array(oX); oX--;) iX[nX ? oX : ++AX] = XX, XX += aX;
      return iX
    }
  },
  6834: (XX, RX, CX) => {
    var fX = CX(6767),
      aX = CX(6836),
      nX = CX(6845);
    XX.exports = function(XX, RX) {
      return nX(aX(XX, RX, fX), XX + "")
    }
  },
  6851: (XX, RX, CX) => {
    var fX = CX(6857),
      aX = CX(6859),
      nX = CX(6767),
      AX = aX ? function(XX, RX) {
        return aX(XX, "toString", {
          configurable: !0,
          enumerable: !1,
          value: fX(RX),
          writable: !0
        })
      } : nX;
    XX.exports = AX
  },
  6985: XX => {
    XX.exports = function(XX, RX, CX) {
      var fX = -1,
        aX = XX.length;
      RX < 0 && (RX = -RX > aX ? 0 : aX + RX), (CX = CX > aX ? aX : CX) < 0 && (CX += aX), aX = RX > CX ? 0 : CX - RX >>> 0, RX >>>= 0;
      for (var nX = Array(aX); ++fX < aX;) nX[fX] = XX[fX + RX];
      return nX
    }
  },
  7255: (XX, RX, CX) => {
    var fX = CX(6795);
    XX.exports = function(XX, RX) {
      var CX;
      return fX(XX, (function(XX, fX, aX) {
        return !(CX = RX(XX, fX, aX))
      })), !!CX
    }
  },
  6818: XX => {
    XX.exports = function(XX, RX) {
      var CX = XX.length;
      for (XX.sort(RX); CX--;) XX[CX] = XX[CX].value;
      return XX
    }
  },
  6619: XX => {
    XX.exports = function(XX, RX) {
      for (var CX = -1, fX = Array(XX); ++CX < XX;) fX[CX] = RX(CX);
      return fX
    }
  },
  6295: (XX, RX, CX) => {
    var fX = CX(6056),
      aX = CX(6304),
      nX = CX(6090),
      AX = CX(6043),
      oX = fX ? fX.prototype : void 0,
      iX = oX ? oX.toString : void 0;
    XX.exports = function XX(RX) {
      if ("string" == typeof RX) return RX;
      if (nX(RX)) return aX(RX, XX) + "";
      if (AX(RX)) return iX ? iX.call(RX) : "";
      var CX = RX + "";
      return "0" == CX && 1 / RX == -1 / 0 ? "-0" : CX
    }
  },
  6034: (XX, RX, CX) => {
    var fX = CX(6041),
      aX = /^\s+/;
    XX.exports = function(XX) {
      return XX ? XX.slice(0, fX(XX) + 1).replace(aX, "") : XX
    }
  },
  6657: XX => {
    XX.exports = function(XX) {
      return function(RX) {
        return XX(RX)
      }
    }
  },
  6905: (XX, RX, CX) => {
    var fX = CX(6517),
      aX = CX(6912),
      nX = CX(6937),
      AX = CX(6536),
      oX = CX(6943),
      iX = CX(6559);
    XX.exports = function(XX, RX, CX) {
      var LX = -1,
        cX = aX,
        dX = XX.length,
        hX = !0,
        PX = [],
        GX = PX;
      if (CX) hX = !1, cX = nX;
      else if (dX >= 200) {
        var NX = RX ? null : oX(XX);
        if (NX) return iX(NX);
        hX = !1, cX = AX, GX = new fX
      } else GX = RX ? [] : PX;
      XX: for (; ++LX < dX;) {
        var eX = XX[LX],
          bX = RX ? RX(eX) : eX;
        if (eX = CX || 0 !== eX ? eX : 0, hX && bX === bX) {
          for (var QX = GX.length; QX--;)
            if (GX[QX] === bX) continue XX;
          RX && GX.push(bX), PX.push(eX)
        } else cX(GX, bX, CX) || (GX !== PX && GX.push(bX), PX.push(eX))
      }
      return PX
    }
  },
  6536: XX => {
    XX.exports = function(XX, RX) {
      return XX.has(RX)
    }
  },
  6119: (XX, RX, CX) => {
    var fX = CX(6090),
      aX = CX(6125),
      nX = CX(6127),
      AX = CX(6286);
    XX.exports = function(XX, RX) {
      return fX(XX) ? XX : aX(XX, RX) ? [XX] : nX(AX(XX))
    }
  },
  6980: (XX, RX, CX) => {
    var fX = CX(6985);
    XX.exports = function(XX, RX, CX) {
      var aX = XX.length;
      return CX = void 0 === CX ? aX : CX, !RX && CX >= aX ? XX : fX(XX, RX, CX)
    }
  },
  6828: (XX, RX, CX) => {
    var fX = CX(6043);
    XX.exports = function(XX, RX) {
      if (XX !== RX) {
        var CX = void 0 !== XX,
          aX = null === XX,
          nX = XX === XX,
          AX = fX(XX),
          oX = void 0 !== RX,
          iX = null === RX,
          LX = RX === RX,
          cX = fX(RX);
        if (!iX && !cX && !AX && XX > RX || AX && oX && LX && !iX && !cX || aX && oX && LX || !CX && LX || !nX) return 1;
        if (!aX && !AX && !cX && XX < RX || cX && CX && nX && !aX && !AX || iX && CX && nX || !oX && nX || !LX) return -1
      }
      return 0
    }
  },
  6822: (XX, RX, CX) => {
    var fX = CX(6828);
    XX.exports = function(XX, RX, CX) {
      for (var aX = -1, nX = XX.criteria, AX = RX.criteria, oX = nX.length, iX = CX.length; ++aX < oX;) {
        var LX = fX(nX[aX], AX[aX]);
        if (LX) return aX >= iX ? LX : LX * ("desc" == CX[aX] ? -1 : 1)
      }
      return XX.index - RX.index
    }
  },
  6174: (XX, RX, CX) => {
    var fX = CX(6014)["__core-js_shared__"];
    XX.exports = fX
  },
  6811: (XX, RX, CX) => {
    var fX = CX(6386);
    XX.exports = function(XX, RX) {
      return function(CX, aX) {
        if (null == CX) return CX;
        if (!fX(CX)) return XX(CX, aX);
        for (var nX = CX.length, AX = RX ? nX : -1, oX = Object(CX);
          (RX ? AX-- : ++AX < nX) && !1 !== aX(oX[AX], AX, oX););
        return CX
      }
    }
  },
  6805: XX => {
    XX.exports = function(XX) {
      return function(RX, CX, fX) {
        for (var aX = -1, nX = Object(RX), AX = fX(RX), oX = AX.length; oX--;) {
          var iX = AX[XX ? oX : ++aX];
          if (!1 === CX(nX[iX], iX, nX)) break
        }
        return RX
      }
    }
  },
  6975: (XX, RX, CX) => {
    var fX = CX(6980),
      aX = CX(6991),
      nX = CX(7e3),
      AX = CX(6286);
    XX.exports = function(XX) {
      return function(RX) {
        RX = AX(RX);
        var CX = aX(RX) ? nX(RX) : void 0,
          oX = CX ? CX[0] : RX.charAt(0),
          iX = CX ? fX(CX, 1).join("") : RX.slice(1);
        return oX[XX]() + iX
      }
    }
  },
  7275: (XX, RX, CX) => {
    var fX = CX(6453),
      aX = CX(6386),
      nX = CX(6613);
    XX.exports = function(XX) {
      return function(RX, CX, AX) {
        var oX = Object(RX);
        if (!aX(RX)) {
          var iX = fX(CX, 3);
          RX = nX(RX), CX = function(XX) {
            return iX(oX[XX], XX, oX)
          }
        }
        var LX = XX(RX, CX, AX);
        return LX > -1 ? oX[iX ? RX[LX] : LX] : void 0
      }
    }
  },
  6373: (XX, RX, CX) => {
    var fX = CX(6377),
      aX = CX(6382),
      nX = CX(6409);
    XX.exports = function(XX) {
      return function(RX, CX, AX) {
        return AX && "number" != typeof AX && aX(RX, CX, AX) && (CX = AX = void 0), RX = nX(RX), void 0 === CX ? (CX = RX, RX = 0) : CX = nX(CX), AX = void 0 === AX ? RX < CX ? 1 : -1 : nX(AX), fX(RX, CX, AX, XX)
      }
    }
  },
  6943: (XX, RX, CX) => {
    var fX = CX(6708),
      aX = CX(6951),
      nX = CX(6559),
      AX = fX && 1 / nX(new fX([, -0]))[1] == 1 / 0 ? function(XX) {
        return new fX(XX)
      } : aX;
    XX.exports = AX
  },
  6859: (XX, RX, CX) => {
    var fX = CX(6163),
      aX = function() {
        try {
          var XX = fX(Object, "defineProperty");
          return XX({}, "", {}), XX
        } catch (RX) {}
      }();
    XX.exports = aX
  },
  6514: (XX, RX, CX) => {
    var fX = CX(6517),
      aX = CX(6527),
      nX = CX(6536);
    XX.exports = function(XX, RX, CX, AX, oX, iX) {
      var LX = 1 & CX,
        cX = XX.length,
        dX = RX.length;
      if (cX != dX && !(LX && dX > cX)) return !1;
      var hX = iX.get(XX),
        PX = iX.get(RX);
      if (hX && PX) return hX == RX && PX == XX;
      var GX = -1,
        NX = !0,
        eX = 2 & CX ? new fX : void 0;
      for (iX.set(XX, RX), iX.set(RX, XX); ++GX < cX;) {
        var bX = XX[GX],
          QX = RX[GX];
        if (AX) var TX = LX ? AX(QX, bX, GX, RX, XX, iX) : AX(bX, QX, GX, XX, RX, iX);
        if (void 0 !== TX) {
          if (TX) continue;
          NX = !1;
          break
        }
        if (eX) {
          if (!aX(RX, (function(XX, RX) {
              if (!nX(eX, RX) && (bX === XX || oX(bX, XX, CX, AX, iX))) return eX.push(RX)
            }))) {
            NX = !1;
            break
          }
        } else if (bX !== QX && !oX(bX, QX, CX, AX, iX)) {
          NX = !1;
          break
        }
      }
      return iX.delete(XX), iX.delete(RX), NX
    }
  },
  6544: (XX, RX, CX) => {
    var fX = CX(6056),
      aX = CX(6552),
      nX = CX(6223),
      AX = CX(6514),
      oX = CX(6555),
      iX = CX(6559),
      LX = fX ? fX.prototype : void 0,
      cX = LX ? LX.valueOf : void 0;
    XX.exports = function(XX, RX, CX, fX, LX, dX, hX) {
      switch (CX) {
        case "[object DataView]":
          if (XX.byteLength != RX.byteLength || XX.byteOffset != RX.byteOffset) return !1;
          XX = XX.buffer, RX = RX.buffer;
        case "[object ArrayBuffer]":
          return !(XX.byteLength != RX.byteLength || !dX(new aX(XX), new aX(RX)));
        case "[object Boolean]":
        case "[object Date]":
        case "[object Number]":
          return nX(+XX, +RX);
        case "[object Error]":
          return XX.name == RX.name && XX.message == RX.message;
        case "[object RegExp]":
        case "[object String]":
          return XX == RX + "";
        case "[object Map]":
          var PX = oX;
        case "[object Set]":
          var GX = 1 & fX;
          if (PX || (PX = iX), XX.size != RX.size && !GX) return !1;
          var NX = hX.get(XX);
          if (NX) return NX == RX;
          fX |= 2, hX.set(XX, RX);
          var eX = AX(PX(XX), PX(RX), fX, LX, dX, hX);
          return hX.delete(XX), eX;
        case "[object Symbol]":
          if (cX) return cX.call(XX) == cX.call(RX)
      }
      return !1
    }
  },
  6563: (XX, RX, CX) => {
    var fX = CX(6572),
      aX = Object.prototype.hasOwnProperty;
    XX.exports = function(XX, RX, CX, nX, AX, oX) {
      var iX = 1 & CX,
        LX = fX(XX),
        cX = LX.length;
      if (cX != fX(RX).length && !iX) return !1;
      for (var dX = cX; dX--;) {
        var hX = LX[dX];
        if (!(iX ? hX in RX : aX.call(RX, hX))) return !1
      }
      var PX = oX.get(XX),
        GX = oX.get(RX);
      if (PX && GX) return PX == RX && GX == XX;
      var NX = !0;
      oX.set(XX, RX), oX.set(RX, XX);
      for (var eX = iX; ++dX < cX;) {
        var bX = XX[hX = LX[dX]],
          QX = RX[hX];
        if (nX) var TX = iX ? nX(QX, bX, hX, RX, XX, oX) : nX(bX, QX, hX, XX, RX, oX);
        if (!(void 0 === TX ? bX === QX || AX(bX, QX, CX, nX, oX) : TX)) {
          NX = !1;
          break
        }
        eX || (eX = "constructor" == hX)
      }
      if (NX && !eX) {
        var uX = XX.constructor,
          jX = RX.constructor;
        uX == jX || !("constructor" in XX) || !("constructor" in RX) || "function" == typeof uX && uX instanceof uX && "function" == typeof jX && jX instanceof jX || (NX = !1)
      }
      return oX.delete(XX), oX.delete(RX), NX
    }
  },
  6020: (XX, RX, CX) => {
    var fX = "object" == typeof CX.g && CX.g && CX.g.Object === Object && CX.g;
    XX.exports = fX
  },
  6572: (XX, RX, CX) => {
    var fX = CX(6579),
      aX = CX(6586),
      nX = CX(6613);
    XX.exports = function(XX) {
      return fX(XX, nX, aX)
    }
  },
  6258: (XX, RX, CX) => {
    var fX = CX(6260);
    XX.exports = function(XX, RX) {
      var CX = XX.__data__;
      return fX(RX) ? CX["string" == typeof RX ? "string" : "hash"] : CX.map
    }
  },
  6721: (XX, RX, CX) => {
    var fX = CX(6729),
      aX = CX(6613);
    XX.exports = function(XX) {
      for (var RX = aX(XX), CX = RX.length; CX--;) {
        var nX = RX[CX],
          AX = XX[nX];
        RX[CX] = [nX, AX, fX(AX)]
      }
      return RX
    }
  },
  6163: (XX, RX, CX) => {
    var fX = CX(6166),
      aX = CX(6186);
    XX.exports = function(XX, RX) {
      var CX = aX(XX, RX);
      return fX(CX) ? CX : void 0
    }
  },
  7231: (XX, RX, CX) => {
    var fX = CX(6684)(Object.getPrototypeOf, Object);
    XX.exports = fX
  },
  6064: (XX, RX, CX) => {
    var fX = CX(6056),
      aX = Object.prototype,
      nX = aX.hasOwnProperty,
      AX = aX.toString,
      oX = fX ? fX.toStringTag : void 0;
    XX.exports = function(XX) {
      var RX = nX.call(XX, oX),
        CX = XX[oX];
      try {
        XX[oX] = void 0;
        var fX = !0
      } catch (iX) {}
      var aX = AX.call(XX);
      return fX && (RX ? XX[oX] = CX : delete XX[oX]), aX
    }
  },
  6586: (XX, RX, CX) => {
    var fX = CX(6595),
      aX = CX(6604),
      nX = Object.prototype.propertyIsEnumerable,
      AX = Object.getOwnPropertySymbols,
      oX = AX ? function(XX) {
        return null == XX ? [] : (XX = Object(XX), fX(AX(XX), (function(RX) {
          return nX.call(XX, RX)
        })))
      } : aX;
    XX.exports = oX
  },
  6692: (XX, RX, CX) => {
    var fX = CX(6697),
      aX = CX(6249),
      nX = CX(6699),
      AX = CX(6708),
      oX = CX(6717),
      iX = CX(6049),
      LX = CX(6182),
      cX = "[object Map]",
      dX = "[object Promise]",
      hX = "[object Set]",
      PX = "[object WeakMap]",
      GX = "[object DataView]",
      NX = LX(fX),
      eX = LX(aX),
      bX = LX(nX),
      QX = LX(AX),
      TX = LX(oX),
      uX = iX;
    (fX && uX(new fX(new ArrayBuffer(1))) != GX || aX && uX(new aX) != cX || nX && uX(nX.resolve()) != dX || AX && uX(new AX) != hX || oX && uX(new oX) != PX) && (uX = function(XX) {
      var RX = iX(XX),
        CX = "[object Object]" == RX ? XX.constructor : void 0,
        fX = CX ? LX(CX) : "";
      if (fX) switch (fX) {
        case NX:
          return GX;
        case eX:
          return cX;
        case bX:
          return dX;
        case QX:
          return hX;
        case TX:
          return PX
      }
      return RX
    }), XX.exports = uX
  },
  6186: XX => {
    XX.exports = function(XX, RX) {
      return null == XX ? void 0 : XX[RX]
    }
  },
  6758: (XX, RX, CX) => {
    var fX = CX(6119),
      aX = CX(6438),
      nX = CX(6090),
      AX = CX(6400),
      oX = CX(6395),
      iX = CX(6308);
    XX.exports = function(XX, RX, CX) {
      for (var LX = -1, cX = (RX = fX(RX, XX)).length, dX = !1; ++LX < cX;) {
        var hX = iX(RX[LX]);
        if (!(dX = null != XX && CX(XX, hX))) break;
        XX = XX[hX]
      }
      return dX || ++LX != cX ? dX : !!(cX = null == XX ? 0 : XX.length) && oX(cX) && AX(hX, cX) && (nX(XX) || aX(XX))
    }
  },
  6991: XX => {
    var RX = RegExp("[\\u200d\\ud800-\\udfff\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff\\ufe0e\\ufe0f]");
    XX.exports = function(XX) {
      return RX.test(XX)
    }
  },
  6154: (XX, RX, CX) => {
    var fX = CX(6159);
    XX.exports = function() {
      this.__data__ = fX ? fX(null) : {}, this.size = 0
    }
  },
  6188: XX => {
    XX.exports = function(XX) {
      var RX = this.has(XX) && delete this.__data__[XX];
      return this.size -= RX ? 1 : 0, RX
    }
  },
  6192: (XX, RX, CX) => {
    var fX = CX(6159),
      aX = Object.prototype.hasOwnProperty;
    XX.exports = function(XX) {
      var RX = this.__data__;
      if (fX) {
        var CX = RX[XX];
        return "__lodash_hash_undefined__" === CX ? void 0 : CX
      }
      return aX.call(RX, XX) ? RX[XX] : void 0
    }
  },
  6197: (XX, RX, CX) => {
    var fX = CX(6159),
      aX = Object.prototype.hasOwnProperty;
    XX.exports = function(XX) {
      var RX = this.__data__;
      return fX ? void 0 !== RX[XX] : aX.call(RX, XX)
    }
  },
  6200: (XX, RX, CX) => {
    var fX = CX(6159);
    XX.exports = function(XX, RX) {
      var CX = this.__data__;
      return this.size += this.has(XX) ? 0 : 1, CX[XX] = fX && void 0 === RX ? "__lodash_hash_undefined__" : RX, this
    }
  },
  6433: (XX, RX, CX) => {
    var fX = CX(6056),
      aX = CX(6438),
      nX = CX(6090),
      AX = fX ? fX.isConcatSpreadable : void 0;
    XX.exports = function(XX) {
      return nX(XX) || aX(XX) || !!(AX && XX && XX[AX])
    }
  },
  6400: XX => {
    var RX = /^(?:0|[1-9]\d*)$/;
    XX.exports = function(XX, CX) {
      var fX = typeof XX;
      return !!(CX = null == CX ? 9007199254740991 : CX) && ("number" == fX || "symbol" != fX && RX.test(XX)) && XX > -1 && XX % 1 == 0 && XX < CX
    }
  },
  6382: (XX, RX, CX) => {
    var fX = CX(6223),
      aX = CX(6386),
      nX = CX(6400),
      AX = CX(5999);
    XX.exports = function(XX, RX, CX) {
      if (!AX(CX)) return !1;
      var oX = typeof RX;
      return !!("number" == oX ? aX(CX) && nX(RX, CX.length) : "string" == oX && RX in CX) && fX(CX[RX], XX)
    }
  },
  6125: (XX, RX, CX) => {
    var fX = CX(6090),
      aX = CX(6043),
      nX = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
      AX = /^\w*$/;
    XX.exports = function(XX, RX) {
      if (fX(XX)) return !1;
      var CX = typeof XX;
      return !("number" != CX && "symbol" != CX && "boolean" != CX && null != XX && !aX(XX)) || (AX.test(XX) || !nX.test(XX) || null != RX && XX in Object(RX))
    }
  },
  6260: XX => {
    XX.exports = function(XX) {
      var RX = typeof XX;
      return "string" == RX || "number" == RX || "symbol" == RX || "boolean" == RX ? "__proto__" !== XX : null === XX
    }
  },
  6170: (XX, RX, CX) => {
    var fX = CX(6174),
      aX = function() {
        var XX = /[^.]+$/.exec(fX && fX.keys && fX.keys.IE_PROTO || "");
        return XX ? "Symbol(src)_1." + XX : ""
      }();
    XX.exports = function(XX) {
      return !!aX && aX in XX
    }
  },
  6676: XX => {
    var RX = Object.prototype;
    XX.exports = function(XX) {
      var CX = XX && XX.constructor;
      return XX === ("function" == typeof CX && CX.prototype || RX)
    }
  },
  6729: (XX, RX, CX) => {
    var fX = CX(5999);
    XX.exports = function(XX) {
      return XX === XX && !fX(XX)
    }
  },
  6212: XX => {
    XX.exports = function() {
      this.__data__ = [], this.size = 0
    }
  },
  6215: (XX, RX, CX) => {
    var fX = CX(6219),
      aX = Array.prototype.splice;
    XX.exports = function(XX) {
      var RX = this.__data__,
        CX = fX(RX, XX);
      return !(CX < 0) && (CX == RX.length - 1 ? RX.pop() : aX.call(RX, CX, 1), --this.size, !0)
    }
  },
  6229: (XX, RX, CX) => {
    var fX = CX(6219);
    XX.exports = function(XX) {
      var RX = this.__data__,
        CX = fX(RX, XX);
      return CX < 0 ? void 0 : RX[CX][1]
    }
  },
  6238: (XX, RX, CX) => {
    var fX = CX(6219);
    XX.exports = function(XX) {
      return fX(this.__data__, XX) > -1
    }
  },
  6241: (XX, RX, CX) => {
    var fX = CX(6219);
    XX.exports = function(XX, RX) {
      var CX = this.__data__,
        aX = fX(CX, XX);
      return aX < 0 ? (++this.size, CX.push([XX, RX])) : CX[aX][1] = RX, this
    }
  },
  6143: (XX, RX, CX) => {
    var fX = CX(6147),
      aX = CX(6206),
      nX = CX(6249);
    XX.exports = function() {
      this.size = 0, this.__data__ = {
        hash: new fX,
        map: new(nX || aX),
        string: new fX
      }
    }
  },
  6254: (XX, RX, CX) => {
    var fX = CX(6258);
    XX.exports = function(XX) {
      var RX = fX(this, XX).delete(XX);
      return this.size -= RX ? 1 : 0, RX
    }
  },
  6268: (XX, RX, CX) => {
    var fX = CX(6258);
    XX.exports = function(XX) {
      return fX(this, XX).get(XX)
    }
  },
  6273: (XX, RX, CX) => {
    var fX = CX(6258);
    XX.exports = function(XX) {
      return fX(this, XX).has(XX)
    }
  },
  6282: (XX, RX, CX) => {
    var fX = CX(6258);
    XX.exports = function(XX, RX) {
      var CX = fX(this, XX),
        aX = CX.size;
      return CX.set(XX, RX), this.size += CX.size == aX ? 0 : 1, this
    }
  },
  6555: XX => {
    XX.exports = function(XX) {
      var RX = -1,
        CX = Array(XX.size);
      return XX.forEach((function(XX, fX) {
        CX[++RX] = [fX, XX]
      })), CX
    }
  },
  6731: XX => {
    XX.exports = function(XX, RX) {
      return function(CX) {
        return null != CX && (CX[XX] === RX && (void 0 !== RX || XX in Object(CX)))
      }
    }
  },
  6133: (XX, RX, CX) => {
    var fX = CX(6137);
    XX.exports = function(XX) {
      var RX = fX(XX, (function(XX) {
          return 500 === CX.size && CX.clear(), XX
        })),
        CX = RX.cache;
      return RX
    }
  },
  6159: (XX, RX, CX) => {
    var fX = CX(6163)(Object, "create");
    XX.exports = fX
  },
  6680: (XX, RX, CX) => {
    var fX = CX(6684)(Object.keys, Object);
    XX.exports = fX
  },
  6666: (XX, RX, CX) => {
    XX = CX.nmd(XX);
    var fX = CX(6020),
      aX = RX && !RX.nodeType && RX,
      nX = aX && XX && !XX.nodeType && XX,
      AX = nX && nX.exports === aX && fX.process,
      oX = function() {
        try {
          var XX = nX && nX.require && nX.require("util").types;
          return XX || AX && AX.binding && AX.binding("util")
        } catch (RX) {}
      }();
    XX.exports = oX
  },
  6067: XX => {
    var RX = Object.prototype.toString;
    XX.exports = function(XX) {
      return RX.call(XX)
    }
  },
  6684: XX => {
    XX.exports = function(XX, RX) {
      return function(CX) {
        return XX(RX(CX))
      }
    }
  },
  6836: (XX, RX, CX) => {
    var fX = CX(6842),
      aX = Math.max;
    XX.exports = function(XX, RX, CX) {
      return RX = aX(void 0 === RX ? XX.length - 1 : RX, 0),
        function() {
          for (var nX = arguments, AX = -1, oX = aX(nX.length - RX, 0), iX = Array(oX); ++AX < oX;) iX[AX] = nX[RX + AX];
          AX = -1;
          for (var LX = Array(RX + 1); ++AX < RX;) LX[AX] = nX[AX];
          return LX[RX] = CX(iX), fX(XX, this, LX)
        }
    }
  },
  6014: (XX, RX, CX) => {
    var fX = CX(6020),
      aX = "object" == typeof self && self && self.Object === Object && self,
      nX = fX || aX || Function("return this")();
    XX.exports = nX
  },
  6520: XX => {
    XX.exports = function(XX) {
      return this.__data__.set(XX, "__lodash_hash_undefined__"), this
    }
  },
  6525: XX => {
    XX.exports = function(XX) {
      return this.__data__.has(XX)
    }
  },
  6559: XX => {
    XX.exports = function(XX) {
      var RX = -1,
        CX = Array(XX.size);
      return XX.forEach((function(XX) {
        CX[++RX] = XX
      })), CX
    }
  },
  6845: (XX, RX, CX) => {
    var fX = CX(6851),
      aX = CX(6861)(fX);
    XX.exports = aX
  },
  6861: XX => {
    var RX = Date.now;
    XX.exports = function(XX) {
      var CX = 0,
        fX = 0;
      return function() {
        var aX = RX(),
          nX = 16 - (aX - fX);
        if (fX = aX, nX > 0) {
          if (++CX >= 800) return arguments[0]
        } else CX = 0;
        return XX.apply(void 0, arguments)
      }
    }
  },
  6480: (XX, RX, CX) => {
    var fX = CX(6206);
    XX.exports = function() {
      this.__data__ = new fX, this.size = 0
    }
  },
  6486: XX => {
    XX.exports = function(XX) {
      var RX = this.__data__,
        CX = RX.delete(XX);
      return this.size = RX.size, CX
    }
  },
  6492: XX => {
    XX.exports = function(XX) {
      return this.__data__.get(XX)
    }
  },
  6494: XX => {
    XX.exports = function(XX) {
      return this.__data__.has(XX)
    }
  },
  6496: (XX, RX, CX) => {
    var fX = CX(6206),
      aX = CX(6249),
      nX = CX(6140);
    XX.exports = function(XX, RX) {
      var CX = this.__data__;
      if (CX instanceof fX) {
        var AX = CX.__data__;
        if (!aX || AX.length < 199) return AX.push([XX, RX]), this.size = ++CX.size, this;
        CX = this.__data__ = new nX(AX)
      }
      return CX.set(XX, RX), this.size = CX.size, this
    }
  },
  6931: XX => {
    XX.exports = function(XX, RX, CX) {
      for (var fX = CX - 1, aX = XX.length; ++fX < aX;)
        if (XX[fX] === RX) return fX;
      return -1
    }
  },
  7e3: (XX, RX, CX) => {
    var fX = CX(7002),
      aX = CX(6991),
      nX = CX(7005);
    XX.exports = function(XX) {
      return aX(XX) ? nX(XX) : fX(XX)
    }
  },
  6127: (XX, RX, CX) => {
    var fX = CX(6133),
      aX = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
      nX = /\\(\\)?/g,
      AX = fX((function(XX) {
        var RX = [];
        return 46 === XX.charCodeAt(0) && RX.push(""), XX.replace(aX, (function(XX, CX, fX, aX) {
          RX.push(fX ? aX.replace(nX, "$1") : CX || XX)
        })), RX
      }));
    XX.exports = AX
  },
  6308: (XX, RX, CX) => {
    var fX = CX(6043);
    XX.exports = function(XX) {
      if ("string" == typeof XX || fX(XX)) return XX;
      var RX = XX + "";
      return "0" == RX && 1 / XX == -1 / 0 ? "-0" : RX
    }
  },
  6182: XX => {
    var RX = Function.prototype.toString;
    XX.exports = function(XX) {
      if (null != XX) {
        try {
          return RX.call(XX)
        } catch (CX) {}
        try {
          return XX + ""
        } catch (CX) {}
      }
      return ""
    }
  },
  6041: XX => {
    var RX = /\s/;
    XX.exports = function(XX) {
      for (var CX = XX.length; CX-- && RX.test(XX.charAt(CX)););
      return CX
    }
  },
  7005: XX => {
    var RX = "\\ud800-\\udfff",
      CX = "[" + RX + "]",
      fX = "[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]",
      aX = "\\ud83c[\\udffb-\\udfff]",
      nX = "[^" + RX + "]",
      AX = "(?:\\ud83c[\\udde6-\\uddff]){2}",
      oX = "[\\ud800-\\udbff][\\udc00-\\udfff]",
      iX = "(?:" + fX + "|" + aX + ")" + "?",
      LX = "[\\ufe0e\\ufe0f]?",
      cX = LX + iX + ("(?:\\u200d(?:" + [nX, AX, oX].join("|") + ")" + LX + iX + ")*"),
      dX = "(?:" + [nX + fX + "?", fX, AX, oX, CX].join("|") + ")",
      hX = RegExp(aX + "(?=" + aX + ")|" + dX + cX, "g");
    XX.exports = function(XX) {
      return XX.match(hX) || []
    }
  },
  6857: XX => {
    XX.exports = function(XX) {
      return function() {
        return XX
      }
    }
  },
  5996: (XX, RX, CX) => {
    var fX = CX(5999),
      aX = CX(6008),
      nX = CX(6029),
      AX = Math.max,
      oX = Math.min;
    XX.exports = function(XX, RX, CX) {
      var iX, LX, cX, dX, hX, PX, GX = 0,
        NX = !1,
        eX = !1,
        bX = !0;
      if ("function" != typeof XX) throw new TypeError("Expected a function");

      function QX(RX) {
        var CX = iX,
          fX = LX;
        return iX = LX = void 0, GX = RX, dX = XX.apply(fX, CX)
      }

      function TX(XX) {
        var CX = XX - PX;
        return void 0 === PX || CX >= RX || CX < 0 || eX && XX - GX >= cX
      }

      function uX() {
        var XX = aX();
        if (TX(XX)) return jX(XX);
        hX = setTimeout(uX, function(XX) {
          var CX = RX - (XX - PX);
          return eX ? oX(CX, cX - (XX - GX)) : CX
        }(XX))
      }

      function jX(XX) {
        return hX = void 0, bX && iX ? QX(XX) : (iX = LX = void 0, dX)
      }

      function SX() {
        var XX = aX(),
          CX = TX(XX);
        if (iX = arguments, LX = this, PX = XX, CX) {
          if (void 0 === hX) return function(XX) {
            return GX = XX, hX = setTimeout(uX, RX), NX ? QX(XX) : dX
          }(PX);
          if (eX) return clearTimeout(hX), hX = setTimeout(uX, RX), QX(PX)
        }
        return void 0 === hX && (hX = setTimeout(uX, RX)), dX
      }
      return RX = nX(RX) || 0, fX(CX) && (NX = !!CX.leading, cX = (eX = "maxWait" in CX) ? AX(nX(CX.maxWait) || 0, RX) : cX, bX = "trailing" in CX ? !!CX.trailing : bX), SX.cancel = function() {
        void 0 !== hX && clearTimeout(hX), GX = 0, iX = PX = LX = hX = void 0
      }, SX.flush = function() {
        return void 0 === hX ? dX : jX(aX())
      }, SX
    }
  },
  6223: XX => {
    XX.exports = function(XX, RX) {
      return XX === RX || XX !== XX && RX !== RX
    }
  },
  7180: (XX, RX, CX) => {
    var fX = CX(7187),
      aX = CX(7194),
      nX = CX(6453),
      AX = CX(6090),
      oX = CX(6382);
    XX.exports = function(XX, RX, CX) {
      var iX = AX(XX) ? fX : aX;
      return CX && oX(XX, RX, CX) && (RX = void 0), iX(XX, nX(RX, 3))
    }
  },
  7269: (XX, RX, CX) => {
    var fX = CX(7275)(CX(7282));
    XX.exports = fX
  },
  7282: (XX, RX, CX) => {
    var fX = CX(6926),
      aX = CX(6453),
      nX = CX(7284),
      AX = Math.max;
    XX.exports = function(XX, RX, CX) {
      var oX = null == XX ? 0 : XX.length;
      if (!oX) return -1;
      var iX = null == CX ? 0 : nX(CX);
      return iX < 0 && (iX = AX(oX + iX, 0)), fX(XX, aX(RX, 3), iX)
    }
  },
  7098: (XX, RX, CX) => {
    var fX = CX(6424),
      aX = CX(7101);
    XX.exports = function(XX, RX) {
      return fX(aX(XX, RX), 1)
    }
  },
  6110: (XX, RX, CX) => {
    var fX = CX(6117);
    XX.exports = function(XX, RX, CX) {
      var aX = null == XX ? void 0 : fX(XX, RX);
      return void 0 === aX ? CX : aX
    }
  },
  6746: (XX, RX, CX) => {
    var fX = CX(6752),
      aX = CX(6758);
    XX.exports = function(XX, RX) {
      return null != XX && aX(XX, RX, fX)
    }
  },
  6767: XX => {
    XX.exports = function(XX) {
      return XX
    }
  },
  6438: (XX, RX, CX) => {
    var fX = CX(6442),
      aX = CX(6074),
      nX = Object.prototype,
      AX = nX.hasOwnProperty,
      oX = nX.propertyIsEnumerable,
      iX = fX(function() {
        return arguments
      }()) ? fX : function(XX) {
        return aX(XX) && AX.call(XX, "callee") && !oX.call(XX, "callee")
      };
    XX.exports = iX
  },
  6090: XX => {
    var RX = Array.isArray;
    XX.exports = RX
  },
  6386: (XX, RX, CX) => {
    var fX = CX(6168),
      aX = CX(6395);
    XX.exports = function(XX) {
      return null != XX && aX(XX.length) && !fX(XX)
    }
  },
  7234: (XX, RX, CX) => {
    var fX = CX(6049),
      aX = CX(6074);
    XX.exports = function(XX) {
      return !0 === XX || !1 === XX || aX(XX) && "[object Boolean]" == fX(XX)
    }
  },
  6628: (XX, RX, CX) => {
    XX = CX.nmd(XX);
    var fX = CX(6014),
      aX = CX(6636),
      nX = RX && !RX.nodeType && RX,
      AX = nX && XX && !XX.nodeType && XX,
      oX = AX && AX.exports === nX ? fX.bd : void 0,
      iX = (oX ? oX.isBuffer : void 0) || aX;
    XX.exports = iX
  },
  7109: (XX, RX, CX) => {
    var fX = CX(6503);
    XX.exports = function(XX, RX) {
      return fX(XX, RX)
    }
  },
  6168: (XX, RX, CX) => {
    var fX = CX(6049),
      aX = CX(5999);
    XX.exports = function(XX) {
      if (!aX(XX)) return !1;
      var RX = fX(XX);
      return "[object Function]" == RX || "[object GeneratorFunction]" == RX || "[object AsyncFunction]" == RX || "[object Proxy]" == RX
    }
  },
  6395: XX => {
    XX.exports = function(XX) {
      return "number" == typeof XX && XX > -1 && XX % 1 == 0 && XX <= 9007199254740991
    }
  },
  6096: (XX, RX, CX) => {
    var fX = CX(6103);
    XX.exports = function(XX) {
      return fX(XX) && XX != +XX
    }
  },
  6317: XX => {
    XX.exports = function(XX) {
      return null == XX
    }
  },
  6103: (XX, RX, CX) => {
    var fX = CX(6049),
      aX = CX(6074);
    XX.exports = function(XX) {
      return "number" == typeof XX || aX(XX) && "[object Number]" == fX(XX)
    }
  },
  5999: XX => {
    XX.exports = function(XX) {
      var RX = typeof XX;
      return null != XX && ("object" == RX || "function" == RX)
    }
  },
  6074: XX => {
    XX.exports = function(XX) {
      return null != XX && "object" == typeof XX
    }
  },
  7222: (XX, RX, CX) => {
    var fX = CX(6049),
      aX = CX(7231),
      nX = CX(6074),
      AX = Function.prototype,
      oX = Object.prototype,
      iX = AX.toString,
      LX = oX.hasOwnProperty,
      cX = iX.call(Object);
    XX.exports = function(XX) {
      if (!nX(XX) || "[object Object]" != fX(XX)) return !1;
      var RX = aX(XX);
      if (null === RX) return !0;
      var CX = LX.call(RX, "constructor") && RX.constructor;
      return "function" == typeof CX && CX instanceof CX && iX.call(CX) == cX
    }
  },
  6087: (XX, RX, CX) => {
    var fX = CX(6049),
      aX = CX(6090),
      nX = CX(6074);
    XX.exports = function(XX) {
      return "string" == typeof XX || !aX(XX) && nX(XX) && "[object String]" == fX(XX)
    }
  },
  6043: (XX, RX, CX) => {
    var fX = CX(6049),
      aX = CX(6074);
    XX.exports = function(XX) {
      return "symbol" == typeof XX || aX(XX) && "[object Symbol]" == fX(XX)
    }
  },
  6643: (XX, RX, CX) => {
    var fX = CX(6650),
      aX = CX(6657),
      nX = CX(6666),
      AX = nX && nX.isTypedArray,
      oX = AX ? aX(AX) : fX;
    XX.exports = oX
  },
  6613: (XX, RX, CX) => {
    var fX = CX(6616),
      aX = CX(6673),
      nX = CX(6386);
    XX.exports = function(XX) {
      return nX(XX) ? fX(XX) : aX(XX)
    }
  },
  7206: XX => {
    XX.exports = function(XX) {
      var RX = null == XX ? 0 : XX.length;
      return RX ? XX[RX - 1] : void 0
    }
  },
  7101: (XX, RX, CX) => {
    var fX = CX(6304),
      aX = CX(6453),
      nX = CX(6791),
      AX = CX(6090);
    XX.exports = function(XX, RX) {
      return (AX(XX) ? fX : nX)(XX, aX(RX, 3))
    }
  },
  7167: (XX, RX, CX) => {
    var fX = CX(7174),
      aX = CX(6798),
      nX = CX(6453);
    XX.exports = function(XX, RX) {
      var CX = {};
      return RX = nX(RX, 3), aX(XX, (function(XX, aX, nX) {
        fX(CX, aX, RX(XX, aX, nX))
      })), CX
    }
  },
  7067: (XX, RX, CX) => {
    var fX = CX(7074),
      aX = CX(7082),
      nX = CX(6767);
    XX.exports = function(XX) {
      return XX && XX.length ? fX(XX, nX, aX) : void 0
    }
  },
  6137: (XX, RX, CX) => {
    var fX = CX(6140);

    function aX(XX, RX) {
      if ("function" != typeof XX || null != RX && "function" != typeof RX) throw new TypeError("Expected a function");
      var CX = function() {
        var fX = arguments,
          aX = RX ? RX.apply(this, fX) : fX[0],
          nX = CX.cache;
        if (nX.has(aX)) return nX.get(aX);
        var AX = XX.apply(this, fX);
        return CX.cache = nX.set(aX, AX) || nX, AX
      };
      return CX.cache = new(aX.Cache || fX), CX
    }
    aX.Cache = fX, XX.exports = aX
  },
  7086: (XX, RX, CX) => {
    var fX = CX(7074),
      aX = CX(7091),
      nX = CX(6767);
    XX.exports = function(XX) {
      return XX && XX.length ? fX(XX, nX, aX) : void 0
    }
  },
  6951: XX => {
    XX.exports = function() {}
  },
  6008: (XX, RX, CX) => {
    var fX = CX(6014);
    XX.exports = function() {
      return fX.Date.now()
    }
  },
  6770: (XX, RX, CX) => {
    var fX = CX(6773),
      aX = CX(6782),
      nX = CX(6125),
      AX = CX(6308);
    XX.exports = function(XX) {
      return nX(XX) ? fX(AX(XX)) : aX(XX)
    }
  },
  6364: (XX, RX, CX) => {
    var fX = CX(6373)();
    XX.exports = fX
  },
  7253: (XX, RX, CX) => {
    var fX = CX(6527),
      aX = CX(6453),
      nX = CX(7255),
      AX = CX(6090),
      oX = CX(6382);
    XX.exports = function(XX, RX, CX) {
      var iX = AX(XX) ? fX : nX;
      return CX && oX(XX, RX, CX) && (RX = void 0), iX(XX, aX(RX, 3))
    }
  },
  6415: (XX, RX, CX) => {
    var fX = CX(6424),
      aX = CX(6447),
      nX = CX(6834),
      AX = CX(6382),
      oX = nX((function(XX, RX) {
        if (null == XX) return [];
        var CX = RX.length;
        return CX > 1 && AX(XX, RX[0], RX[1]) ? RX = [] : CX > 2 && AX(RX[0], RX[1], RX[2]) && (RX = [RX[0]]), aX(XX, fX(RX, 1), [])
      }));
    XX.exports = oX
  },
  6604: XX => {
    XX.exports = function() {
      return []
    }
  },
  6636: XX => {
    XX.exports = function() {
      return !1
    }
  },
  5993: (XX, RX, CX) => {
    var fX = CX(5996),
      aX = CX(5999);
    XX.exports = function(XX, RX, CX) {
      var nX = !0,
        AX = !0;
      if ("function" != typeof XX) throw new TypeError("Expected a function");
      return aX(CX) && (nX = "leading" in CX ? !!CX.leading : nX, AX = "trailing" in CX ? !!CX.trailing : AX), fX(XX, RX, {
        leading: nX,
        maxWait: RX,
        trailing: AX
      })
    }
  },
  6409: (XX, RX, CX) => {
    var fX = CX(6029),
      aX = 1 / 0;
    XX.exports = function(XX) {
      return XX ? (XX = fX(XX)) === aX || XX === -1 / 0 ? 17976931348623157e292 * (XX < 0 ? -1 : 1) : XX === XX ? XX : 0 : 0 === XX ? XX : 0
    }
  },
  7284: (XX, RX, CX) => {
    var fX = CX(6409);
    XX.exports = function(XX) {
      var RX = fX(XX),
        CX = RX % 1;
      return RX === RX ? CX ? RX - CX : RX : 0
    }
  },
  6029: (XX, RX, CX) => {
    var fX = CX(6034),
      aX = CX(5999),
      nX = CX(6043),
      AX = /^[-+]0x[0-9a-f]+$/i,
      oX = /^0b[01]+$/i,
      iX = /^0o[0-7]+$/i,
      LX = parseInt;
    XX.exports = function(XX) {
      if ("number" == typeof XX) return XX;
      if (nX(XX)) return NaN;
      if (aX(XX)) {
        var RX = "function" == typeof XX.valueOf ? XX.valueOf() : XX;
        XX = aX(RX) ? RX + "" : RX
      }
      if ("string" != typeof XX) return 0 === XX ? XX : +XX;
      XX = fX(XX);
      var CX = oX.test(XX);
      return CX || iX.test(XX) ? LX(XX.slice(2), CX ? 2 : 8) : AX.test(XX) ? NaN : +XX
    }
  },
  6286: (XX, RX, CX) => {
    var fX = CX(6295);
    XX.exports = function(XX) {
      return null == XX ? "" : fX(XX)
    }
  },
  6900: (XX, RX, CX) => {
    var fX = CX(6453),
      aX = CX(6905);
    XX.exports = function(XX, RX) {
      return XX && XX.length ? aX(XX, fX(RX, 2)) : []
    }
  },
  6968: (XX, RX, CX) => {
    var fX = CX(6975)("toUpperCase");
    XX.exports = fX
  },
  7027: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => kR
    });
    var fX = CX(58),
      aX = CX(5827),
      nX = CX.n(aX);
    const {
      getOwnPropertyNames: AX,
      getOwnPropertySymbols: oX
    } = Object, {
      hasOwnProperty: iX
    } = Object.prototype;

    function LX(XX, RX) {
      return function(CX, fX, aX) {
        return XX(CX, fX, aX) && RX(CX, fX, aX)
      }
    }

    function cX(XX) {
      return function(RX, CX, fX) {
        if (!RX || !CX || "object" !== typeof RX || "object" !== typeof CX) return XX(RX, CX, fX);
        const {
          cache: aX
        } = fX, nX = aX.get(RX), AX = aX.get(CX);
        if (nX && AX) return nX === CX && AX === RX;
        aX.set(RX, CX), aX.set(CX, RX);
        const oX = XX(RX, CX, fX);
        return aX.delete(RX), aX.delete(CX), oX
      }
    }

    function dX(XX) {
      return AX(XX).concat(oX(XX))
    }
    const hX = Object.hasOwn || ((XX, RX) => iX.call(XX, RX));

    function PX(XX, RX) {
      return XX === RX || !XX && !RX && XX !== XX && RX !== RX
    }
    const {
      getOwnPropertyDescriptor: GX,
      keys: NX
    } = Object;

    function eX(XX, RX) {
      return XX.byteLength === RX.byteLength && VX(new Uint8Array(XX), new Uint8Array(RX))
    }

    function bX(XX, RX, CX) {
      let fX = XX.length;
      if (RX.length !== fX) return !1;
      for (; fX-- > 0;)
        if (!CX.equals(XX[fX], RX[fX], fX, fX, XX, RX, CX)) return !1;
      return !0
    }

    function QX(XX, RX) {
      return XX.byteLength === RX.byteLength && VX(new Uint8Array(XX.buffer, XX.byteOffset, XX.byteLength), new Uint8Array(RX.buffer, RX.byteOffset, RX.byteLength))
    }

    function TX(XX, RX) {
      return PX(XX.getTime(), RX.getTime())
    }

    function uX(XX, RX) {
      return XX.name === RX.name && XX.message === RX.message && XX.cause === RX.cause && XX.stack === RX.stack
    }

    function jX(XX, RX) {
      return XX === RX
    }

    function SX(XX, RX, CX) {
      const fX = XX.size;
      if (fX !== RX.size) return !1;
      if (!fX) return !0;
      const aX = new Array(fX),
        nX = XX.entries();
      let AX, oX, iX = 0;
      for (;
        (AX = nX.next()) && !AX.done;) {
        const fX = RX.entries();
        let nX = !1,
          LX = 0;
        for (;
          (oX = fX.next()) && !oX.done;) {
          if (aX[LX]) {
            LX++;
            continue
          }
          const fX = AX.value,
            cX = oX.value;
          if (CX.equals(fX[0], cX[0], iX, LX, XX, RX, CX) && CX.equals(fX[1], cX[1], fX[0], cX[0], XX, RX, CX)) {
            nX = aX[LX] = !0;
            break
          }
          LX++
        }
        if (!nX) return !1;
        iX++
      }
      return !0
    }
    const zX = PX;

    function WX(XX, RX, CX) {
      const fX = NX(XX);
      let aX = fX.length;
      if (NX(RX).length !== aX) return !1;
      for (; aX-- > 0;)
        if (!UX(XX, RX, CX, fX[aX])) return !1;
      return !0
    }

    function ZX(XX, RX, CX) {
      const fX = dX(XX);
      let aX, nX, AX, oX = fX.length;
      if (dX(RX).length !== oX) return !1;
      for (; oX-- > 0;) {
        if (aX = fX[oX], !UX(XX, RX, CX, aX)) return !1;
        if (nX = GX(XX, aX), AX = GX(RX, aX), (nX || AX) && (!nX || !AX || nX.configurable !== AX.configurable || nX.enumerable !== AX.enumerable || nX.writable !== AX.writable)) return !1
      }
      return !0
    }

    function JX(XX, RX) {
      return PX(XX.valueOf(), RX.valueOf())
    }

    function pX(XX, RX) {
      return XX.source === RX.source && XX.flags === RX.flags
    }

    function BX(XX, RX, CX) {
      const fX = XX.size;
      if (fX !== RX.size) return !1;
      if (!fX) return !0;
      const aX = new Array(fX),
        nX = XX.values();
      let AX, oX;
      for (;
        (AX = nX.next()) && !AX.done;) {
        const fX = RX.values();
        let nX = !1,
          iX = 0;
        for (;
          (oX = fX.next()) && !oX.done;) {
          if (!aX[iX] && CX.equals(AX.value, oX.value, AX.value, oX.value, XX, RX, CX)) {
            nX = aX[iX] = !0;
            break
          }
          iX++
        }
        if (!nX) return !1
      }
      return !0
    }

    function VX(XX, RX) {
      let CX = XX.byteLength;
      if (RX.byteLength !== CX || XX.byteOffset !== RX.byteOffset) return !1;
      for (; CX-- > 0;)
        if (XX[CX] !== RX[CX]) return !1;
      return !0
    }

    function MX(XX, RX) {
      return XX.hostname === RX.hostname && XX.pathname === RX.pathname && XX.protocol === RX.protocol && XX.port === RX.port && XX.hash === RX.hash && XX.username === RX.username && XX.password === RX.password
    }

    function UX(XX, RX, CX, fX) {
      return !("_owner" !== fX && "__o" !== fX && "__v" !== fX || !XX.$$typeof && !RX.$$typeof) || hX(RX, fX) && CX.equals(XX[fX], RX[fX], fX, fX, XX, RX, CX)
    }
    const FX = {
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
      xX = Object.prototype.toString;

    function yX(XX) {
      let {
        areArrayBuffersEqual: RX,
        areArraysEqual: CX,
        areDataViewsEqual: fX,
        areDatesEqual: aX,
        areErrorsEqual: nX,
        areFunctionsEqual: AX,
        areMapsEqual: oX,
        areNumbersEqual: iX,
        areObjectsEqual: LX,
        arePrimitiveWrappersEqual: cX,
        areRegExpsEqual: dX,
        areSetsEqual: hX,
        areTypedArraysEqual: PX,
        areUrlsEqual: GX,
        unknownTagComparators: NX
      } = XX;
      return function(XX, eX, bX) {
        if (XX === eX) return !0;
        if (null == XX || null == eX) return !1;
        const QX = typeof XX;
        if (QX !== typeof eX) return !1;
        if ("object" !== QX) return "number" === QX ? iX(XX, eX, bX) : "function" === QX && AX(XX, eX, bX);
        const TX = XX.constructor;
        if (TX !== eX.constructor) return !1;
        if (TX === Object) return LX(XX, eX, bX);
        if (Array.isArray(XX)) return CX(XX, eX, bX);
        if (TX === Date) return aX(XX, eX, bX);
        if (TX === RegExp) return dX(XX, eX, bX);
        if (TX === Map) return oX(XX, eX, bX);
        if (TX === Set) return hX(XX, eX, bX);
        const uX = xX.call(XX);
        if ("[object Date]" === uX) return aX(XX, eX, bX);
        if ("[object RegExp]" === uX) return dX(XX, eX, bX);
        if ("[object Map]" === uX) return oX(XX, eX, bX);
        if ("[object Set]" === uX) return hX(XX, eX, bX);
        if ("[object Object]" === uX) return "function" !== typeof XX.then && "function" !== typeof eX.then && LX(XX, eX, bX);
        if ("[object URL]" === uX) return GX(XX, eX, bX);
        if ("[object Error]" === uX) return nX(XX, eX, bX);
        if ("[object Arguments]" === uX) return LX(XX, eX, bX);
        if (FX[uX]) return PX(XX, eX, bX);
        if ("[object ArrayBuffer]" === uX) return RX(XX, eX, bX);
        if ("[object DataView]" === uX) return fX(XX, eX, bX);
        if ("[object Boolean]" === uX || "[object Number]" === uX || "[object String]" === uX) return cX(XX, eX, bX);
        if (NX) {
          let RX = NX[uX];
          if (!RX) {
            const CX = null != (jX = XX) ? jX[Symbol.toStringTag] : void 0;
            CX && (RX = NX[CX])
          }
          if (RX) return RX(XX, eX, bX)
        }
        var jX;
        return !1
      }
    }
    const kX = mX();
    mX({
      strict: !0
    }), mX({
      circular: !0
    }), mX({
      circular: !0,
      strict: !0
    }), mX({
      createInternalComparator: () => PX
    }), mX({
      strict: !0,
      createInternalComparator: () => PX
    }), mX({
      circular: !0,
      createInternalComparator: () => PX
    }), mX({
      circular: !0,
      createInternalComparator: () => PX,
      strict: !0
    });

    function mX() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        circular: RX = !1,
        createInternalComparator: CX,
        createState: fX,
        strict: aX = !1
      } = XX, nX = function(XX) {
        let {
          circular: RX,
          createCustomConfig: CX,
          strict: fX
        } = XX, aX = {
          areArrayBuffersEqual: eX,
          areArraysEqual: fX ? ZX : bX,
          areDataViewsEqual: QX,
          areDatesEqual: TX,
          areErrorsEqual: uX,
          areFunctionsEqual: jX,
          areMapsEqual: fX ? LX(SX, ZX) : SX,
          areNumbersEqual: zX,
          areObjectsEqual: fX ? ZX : WX,
          arePrimitiveWrappersEqual: JX,
          areRegExpsEqual: pX,
          areSetsEqual: fX ? LX(BX, ZX) : BX,
          areTypedArraysEqual: fX ? LX(VX, ZX) : VX,
          areUrlsEqual: MX,
          unknownTagComparators: void 0
        };
        if (CX && (aX = Object.assign({}, aX, CX(aX))), RX) {
          const XX = cX(aX.areArraysEqual),
            RX = cX(aX.areMapsEqual),
            CX = cX(aX.areObjectsEqual),
            fX = cX(aX.areSetsEqual);
          aX = Object.assign({}, aX, {
            areArraysEqual: XX,
            areMapsEqual: RX,
            areObjectsEqual: CX,
            areSetsEqual: fX
          })
        }
        return aX
      }(XX), AX = yX(nX);
      var oX;
      return function(XX) {
        let {
          circular: RX,
          comparator: CX,
          createState: fX,
          equals: aX,
          strict: nX
        } = XX;
        if (fX) return function(XX, AX) {
          const {
            cache: oX = (RX ? new WeakMap : void 0),
            meta: iX
          } = fX();
          return CX(XX, AX, {
            cache: oX,
            equals: aX,
            meta: iX,
            strict: nX
          })
        };
        if (RX) return function(XX, RX) {
          return CX(XX, RX, {
            cache: new WeakMap,
            equals: aX,
            meta: void 0,
            strict: nX
          })
        };
        const AX = {
          cache: void 0,
          equals: aX,
          meta: void 0,
          strict: nX
        };
        return function(XX, RX) {
          return CX(XX, RX, AX)
        }
      }({
        circular: RX,
        comparator: AX,
        createState: fX,
        equals: CX ? CX(AX) : (oX = AX, function(XX, RX, CX, fX, aX, nX, AX) {
          return oX(XX, RX, AX)
        }),
        strict: aX
      })
    }

    function vX(XX) {
      var RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        CX = -1;
      requestAnimationFrame((function fX(aX) {
        CX < 0 && (CX = aX), aX - CX > RX ? (XX(aX), CX = -1) : function(XX) {
          "undefined" !== typeof requestAnimationFrame && requestAnimationFrame(XX)
        }(fX)
      }))
    }

    function KX(XX) {
      return KX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, KX(XX)
    }

    function qX(XX) {
      return function(XX) {
        if (Array.isArray(XX)) return XX
      }(XX) || function(XX) {
        if ("undefined" !== typeof Symbol && null != XX[Symbol.iterator] || null != XX["@@iterator"]) return Array.from(XX)
      }(XX) || function(XX, RX) {
        if (!XX) return;
        if ("string" === typeof XX) return lX(XX, RX);
        var CX = Object.prototype.toString.call(XX).slice(8, -1);
        "Object" === CX && XX.constructor && (CX = XX.constructor.name);
        if ("Map" === CX || "Set" === CX) return Array.from(XX);
        if ("Arguments" === CX || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(CX)) return lX(XX, RX)
      }(XX) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function lX(XX, RX) {
      (null == RX || RX > XX.length) && (RX = XX.length);
      for (var CX = 0, fX = new Array(RX); CX < RX; CX++) fX[CX] = XX[CX];
      return fX
    }

    function YX() {
      var XX = function() {
          return null
        },
        RX = !1,
        CX = function CX(fX) {
          if (!RX) {
            if (Array.isArray(fX)) {
              if (!fX.length) return;
              var aX = qX(fX),
                nX = aX[0],
                AX = aX.slice(1);
              return "number" === typeof nX ? void vX(CX.bind(null, AX), nX) : (CX(nX), void vX(CX.bind(null, AX)))
            }
            "object" === KX(fX) && XX(fX), "function" === typeof fX && fX()
          }
        };
      return {
        stop: function() {
          RX = !0
        },
        start: function(XX) {
          RX = !1, CX(XX)
        },
        subscribe: function(RX) {
          return XX = RX,
            function() {
              XX = function() {
                return null
              }
            }
        }
      }
    }

    function DX(XX) {
      return DX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, DX(XX)
    }

    function IX(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function wX(XX) {
      for (var RX = 1; RX < arguments.length; RX++) {
        var CX = null != arguments[RX] ? arguments[RX] : {};
        RX % 2 ? IX(Object(CX), !0).forEach((function(RX) {
          HX(XX, RX, CX[RX])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : IX(Object(CX)).forEach((function(RX) {
          Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
        }))
      }
      return XX
    }

    function HX(XX, RX, CX) {
      return (RX = function(XX) {
        var RX = function(XX, RX) {
          if ("object" !== DX(XX) || null === XX) return XX;
          var CX = XX[Symbol.toPrimitive];
          if (void 0 !== CX) {
            var fX = CX.call(XX, RX || "default");
            if ("object" !== DX(fX)) return fX;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === RX ? String : Number)(XX)
        }(XX, "string");
        return "symbol" === DX(RX) ? RX : String(RX)
      }(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }
    var sX = function(XX) {
        return XX
      },
      OX = function(XX, RX) {
        return Object.keys(RX).reduce((function(CX, fX) {
          return wX(wX({}, CX), {}, HX({}, fX, XX(fX, RX[fX])))
        }), {})
      },
      gX = function(XX, RX, CX) {
        return XX.map((function(XX) {
          return "".concat((fX = XX, fX.replace(/([A-Z])/g, (function(XX) {
            return "-".concat(XX.toLowerCase())
          }))), " ").concat(RX, "ms ").concat(CX);
          var fX
        })).join(",")
      };

    function EX(XX, RX) {
      return function(XX) {
        if (Array.isArray(XX)) return XX
      }(XX) || function(XX, RX) {
        var CX = null == XX ? null : "undefined" != typeof Symbol && XX[Symbol.iterator] || XX["@@iterator"];
        if (null != CX) {
          var fX, aX, nX, AX, oX = [],
            iX = !0,
            LX = !1;
          try {
            if (nX = (CX = CX.call(XX)).next, 0 === RX) {
              if (Object(CX) !== CX) return;
              iX = !1
            } else
              for (; !(iX = (fX = nX.call(CX)).done) && (oX.push(fX.value), oX.length !== RX); iX = !0);
          } catch (XX) {
            LX = !0, aX = XX
          } finally {
            try {
              if (!iX && null != CX.return && (AX = CX.return(), Object(AX) !== AX)) return
            } finally {
              if (LX) throw aX
            }
          }
          return oX
        }
      }(XX, RX) || rX(XX, RX) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function tX(XX) {
      return function(XX) {
        if (Array.isArray(XX)) return XR(XX)
      }(XX) || function(XX) {
        if ("undefined" !== typeof Symbol && null != XX[Symbol.iterator] || null != XX["@@iterator"]) return Array.from(XX)
      }(XX) || rX(XX) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function rX(XX, RX) {
      if (XX) {
        if ("string" === typeof XX) return XR(XX, RX);
        var CX = Object.prototype.toString.call(XX).slice(8, -1);
        return "Object" === CX && XX.constructor && (CX = XX.constructor.name), "Map" === CX || "Set" === CX ? Array.from(XX) : "Arguments" === CX || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(CX) ? XR(XX, RX) : void 0
      }
    }

    function XR(XX, RX) {
      (null == RX || RX > XX.length) && (RX = XX.length);
      for (var CX = 0, fX = new Array(RX); CX < RX; CX++) fX[CX] = XX[CX];
      return fX
    }
    var RR = 1e-4,
      CR = function(XX, RX) {
        return [0, 3 * XX, 3 * RX - 6 * XX, 3 * XX - 3 * RX + 1]
      },
      fR = function(XX, RX) {
        return XX.map((function(XX, CX) {
          return XX * Math.pow(RX, CX)
        })).reduce((function(XX, RX) {
          return XX + RX
        }))
      },
      aR = function(XX, RX) {
        return function(CX) {
          var fX = CR(XX, RX);
          return fR(fX, CX)
        }
      },
      nR = function() {
        for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
        var fX = RX[0],
          aX = RX[1],
          nX = RX[2],
          AX = RX[3];
        if (1 === RX.length) switch (RX[0]) {
          case "linear":
            fX = 0, aX = 0, nX = 1, AX = 1;
            break;
          case "ease":
            fX = .25, aX = .1, nX = .25, AX = 1;
            break;
          case "ease-in":
            fX = .42, aX = 0, nX = 1, AX = 1;
            break;
          case "ease-out":
            fX = .42, aX = 0, nX = .58, AX = 1;
            break;
          case "ease-in-out":
            fX = 0, aX = 0, nX = .58, AX = 1;
            break;
          default:
            var oX = RX[0].split("(");
            if ("cubic-bezier" === oX[0] && 4 === oX[1].split(")")[0].split(",").length) {
              var iX = EX(oX[1].split(")")[0].split(",").map((function(XX) {
                return parseFloat(XX)
              })), 4);
              fX = iX[0], aX = iX[1], nX = iX[2], AX = iX[3]
            }
        } [fX, nX, aX, AX].every((function(XX) {
          return "number" === typeof XX && XX >= 0 && XX <= 1
        }));
        var LX, cX, dX = aR(fX, nX),
          hX = aR(aX, AX),
          PX = (LX = fX, cX = nX, function(XX) {
            var RX = CR(LX, cX),
              CX = [].concat(tX(RX.map((function(XX, RX) {
                return XX * RX
              })).slice(1)), [0]);
            return fR(CX, XX)
          }),
          GX = function(XX) {
            for (var RX, CX = XX > 1 ? 1 : XX, fX = CX, aX = 0; aX < 8; ++aX) {
              var nX = dX(fX) - CX,
                AX = PX(fX);
              if (Math.abs(nX - CX) < RR || AX < RR) return hX(fX);
              fX = (RX = fX - nX / AX) > 1 ? 1 : RX < 0 ? 0 : RX
            }
            return hX(fX)
          };
        return GX.isStepper = !1, GX
      },
      AR = function() {
        for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
        var fX = RX[0];
        if ("string" === typeof fX) switch (fX) {
          case "ease":
          case "ease-in-out":
          case "ease-out":
          case "ease-in":
          case "linear":
            return nR(fX);
          case "spring":
            return function() {
              var XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                RX = XX.stiff,
                CX = void 0 === RX ? 100 : RX,
                fX = XX.damping,
                aX = void 0 === fX ? 8 : fX,
                nX = XX.dt,
                AX = void 0 === nX ? 17 : nX,
                oX = function(XX, RX, fX) {
                  var nX = fX + (-(XX - RX) * CX - fX * aX) * AX / 1e3,
                    oX = fX * AX / 1e3 + XX;
                  return Math.abs(oX - RX) < RR && Math.abs(nX) < RR ? [RX, 0] : [oX, nX]
                };
              return oX.isStepper = !0, oX.dt = AX, oX
            }();
          default:
            if ("cubic-bezier" === fX.split("(")[0]) return nR(fX)
        }
        return "function" === typeof fX ? fX : null
      };

    function oR(XX) {
      return oR = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, oR(XX)
    }

    function iR(XX) {
      return function(XX) {
        if (Array.isArray(XX)) return GR(XX)
      }(XX) || function(XX) {
        if ("undefined" !== typeof Symbol && null != XX[Symbol.iterator] || null != XX["@@iterator"]) return Array.from(XX)
      }(XX) || PR(XX) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function LR(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function cR(XX) {
      for (var RX = 1; RX < arguments.length; RX++) {
        var CX = null != arguments[RX] ? arguments[RX] : {};
        RX % 2 ? LR(Object(CX), !0).forEach((function(RX) {
          dR(XX, RX, CX[RX])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : LR(Object(CX)).forEach((function(RX) {
          Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
        }))
      }
      return XX
    }

    function dR(XX, RX, CX) {
      return (RX = function(XX) {
        var RX = function(XX, RX) {
          if ("object" !== oR(XX) || null === XX) return XX;
          var CX = XX[Symbol.toPrimitive];
          if (void 0 !== CX) {
            var fX = CX.call(XX, RX || "default");
            if ("object" !== oR(fX)) return fX;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === RX ? String : Number)(XX)
        }(XX, "string");
        return "symbol" === oR(RX) ? RX : String(RX)
      }(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }

    function hR(XX, RX) {
      return function(XX) {
        if (Array.isArray(XX)) return XX
      }(XX) || function(XX, RX) {
        var CX = null == XX ? null : "undefined" != typeof Symbol && XX[Symbol.iterator] || XX["@@iterator"];
        if (null != CX) {
          var fX, aX, nX, AX, oX = [],
            iX = !0,
            LX = !1;
          try {
            if (nX = (CX = CX.call(XX)).next, 0 === RX) {
              if (Object(CX) !== CX) return;
              iX = !1
            } else
              for (; !(iX = (fX = nX.call(CX)).done) && (oX.push(fX.value), oX.length !== RX); iX = !0);
          } catch (XX) {
            LX = !0, aX = XX
          } finally {
            try {
              if (!iX && null != CX.return && (AX = CX.return(), Object(AX) !== AX)) return
            } finally {
              if (LX) throw aX
            }
          }
          return oX
        }
      }(XX, RX) || PR(XX, RX) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function PR(XX, RX) {
      if (XX) {
        if ("string" === typeof XX) return GR(XX, RX);
        var CX = Object.prototype.toString.call(XX).slice(8, -1);
        return "Object" === CX && XX.constructor && (CX = XX.constructor.name), "Map" === CX || "Set" === CX ? Array.from(XX) : "Arguments" === CX || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(CX) ? GR(XX, RX) : void 0
      }
    }

    function GR(XX, RX) {
      (null == RX || RX > XX.length) && (RX = XX.length);
      for (var CX = 0, fX = new Array(RX); CX < RX; CX++) fX[CX] = XX[CX];
      return fX
    }
    var NR = function(XX, RX, CX) {
        return XX + (RX - XX) * CX
      },
      eR = function(XX) {
        return XX.from !== XX.to
      },
      bR = function XX(RX, CX, fX) {
        var aX = OX((function(XX, CX) {
          if (eR(CX)) {
            var fX = hR(RX(CX.from, CX.to, CX.Ue), 2),
              aX = fX[0],
              nX = fX[1];
            return cR(cR({}, CX), {}, {
              from: aX,
              Ue: nX
            })
          }
          return CX
        }), CX);
        return fX < 1 ? OX((function(XX, RX) {
          return eR(RX) ? cR(cR({}, RX), {}, {
            Ue: NR(RX.Ue, aX[XX].Ue, fX),
            from: NR(RX.from, aX[XX].from, fX)
          }) : RX
        }), CX) : XX(RX, aX, fX - 1)
      };
    const QR = function(XX, RX, CX, fX, aX) {
      var nX, AX, oX, iX, LX = (nX = XX, AX = RX, [Object.keys(nX), Object.keys(AX)].reduce((function(XX, RX) {
          return XX.filter((function(XX) {
            return RX.includes(XX)
          }))
        }))),
        cX = LX.reduce((function(CX, fX) {
          return cR(cR({}, CX), {}, dR({}, fX, [XX[fX], RX[fX]]))
        }), {}),
        dX = LX.reduce((function(CX, fX) {
          return cR(cR({}, CX), {}, dR({}, fX, {
            from: XX[fX],
            Ue: 0,
            to: RX[fX]
          }))
        }), {}),
        hX = -1,
        PX = function() {
          return null
        };
      return PX = CX.isStepper ? function(fX) {
          oX || (oX = fX);
          var nX = (fX - oX) / CX.dt;
          dX = bR(CX, dX, nX), aX(cR(cR(cR({}, XX), RX), OX((function(XX, RX) {
            return RX.from
          }), dX))), oX = fX, Object.values(dX).filter(eR).length && (hX = requestAnimationFrame(PX))
        } : function(nX) {
          iX || (iX = nX);
          var AX = (nX - iX) / fX,
            oX = OX((function(XX, RX) {
              return NR.apply(void 0, iR(RX).concat([CX(AX)]))
            }), cX);
          if (aX(cR(cR(cR({}, XX), RX), oX)), AX < 1) hX = requestAnimationFrame(PX);
          else {
            var LX = OX((function(XX, RX) {
              return NR.apply(void 0, iR(RX).concat([CX(1)]))
            }), cX);
            aX(cR(cR(cR({}, XX), RX), LX))
          }
        },
        function() {
          return requestAnimationFrame(PX),
            function() {
              cancelAnimationFrame(hX)
            }
        }
    };

    function TR(XX) {
      return TR = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, TR(XX)
    }
    var uR = ["children", "xd", "duration", "attributeName", "easing", "isActive", "steps", "from", "to", "canBegin", "onAnimationEnd", "shouldReAnimate", "onAnimationReStart"];

    function jR(XX, RX) {
      if (null == XX) return {};
      var CX, fX, aX = function(XX, RX) {
        if (null == XX) return {};
        var CX, fX, aX = {},
          nX = Object.keys(XX);
        for (fX = 0; fX < nX.length; fX++) CX = nX[fX], RX.indexOf(CX) >= 0 || (aX[CX] = XX[CX]);
        return aX
      }(XX, RX);
      if (Object.getOwnPropertySymbols) {
        var nX = Object.getOwnPropertySymbols(XX);
        for (fX = 0; fX < nX.length; fX++) CX = nX[fX], RX.indexOf(CX) >= 0 || Object.prototype.propertyIsEnumerable.call(XX, CX) && (aX[CX] = XX[CX])
      }
      return aX
    }

    function SR(XX) {
      return function(XX) {
        if (Array.isArray(XX)) return zR(XX)
      }(XX) || function(XX) {
        if ("undefined" !== typeof Symbol && null != XX[Symbol.iterator] || null != XX["@@iterator"]) return Array.from(XX)
      }(XX) || function(XX, RX) {
        if (!XX) return;
        if ("string" === typeof XX) return zR(XX, RX);
        var CX = Object.prototype.toString.call(XX).slice(8, -1);
        "Object" === CX && XX.constructor && (CX = XX.constructor.name);
        if ("Map" === CX || "Set" === CX) return Array.from(XX);
        if ("Arguments" === CX || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(CX)) return zR(XX, RX)
      }(XX) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function zR(XX, RX) {
      (null == RX || RX > XX.length) && (RX = XX.length);
      for (var CX = 0, fX = new Array(RX); CX < RX; CX++) fX[CX] = XX[CX];
      return fX
    }

    function WR(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function ZR(XX) {
      for (var RX = 1; RX < arguments.length; RX++) {
        var CX = null != arguments[RX] ? arguments[RX] : {};
        RX % 2 ? WR(Object(CX), !0).forEach((function(RX) {
          JR(XX, RX, CX[RX])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : WR(Object(CX)).forEach((function(RX) {
          Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
        }))
      }
      return XX
    }

    function JR(XX, RX, CX) {
      return (RX = BR(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }

    function pR(XX, RX) {
      for (var CX = 0; CX < RX.length; CX++) {
        var fX = RX[CX];
        fX.enumerable = fX.enumerable || !1, fX.configurable = !0, "value" in fX && (fX.writable = !0), Object.defineProperty(XX, BR(fX.key), fX)
      }
    }

    function BR(XX) {
      var RX = function(XX, RX) {
        if ("object" !== TR(XX) || null === XX) return XX;
        var CX = XX[Symbol.toPrimitive];
        if (void 0 !== CX) {
          var fX = CX.call(XX, RX || "default");
          if ("object" !== TR(fX)) return fX;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === RX ? String : Number)(XX)
      }(XX, "string");
      return "symbol" === TR(RX) ? RX : String(RX)
    }

    function VR(XX, RX) {
      return VR = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(XX, RX) {
        return XX.__proto__ = RX, XX
      }, VR(XX, RX)
    }

    function MR(XX) {
      var RX = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (XX) {
          return !1
        }
      }();
      return function() {
        var CX, fX = xR(XX);
        if (RX) {
          var aX = xR(this).constructor;
          CX = Reflect.construct(fX, arguments, aX)
        } else CX = fX.apply(this, arguments);
        return UR(this, CX)
      }
    }

    function UR(XX, RX) {
      if (RX && ("object" === TR(RX) || "function" === typeof RX)) return RX;
      if (void 0 !== RX) throw new TypeError("Derived constructors may only return object or undefined");
      return FR(XX)
    }

    function FR(XX) {
      if (void 0 === XX) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return XX
    }

    function xR(XX) {
      return xR = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(XX) {
        return XX.__proto__ || Object.getPrototypeOf(XX)
      }, xR(XX)
    }
    var yR = function(XX) {
      ! function(XX, RX) {
        if ("function" !== typeof RX && null !== RX) throw new TypeError("Super expression must either be null or a function");
        XX.prototype = Object.create(RX && RX.prototype, {
          constructor: {
            value: XX,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(XX, "prototype", {
          writable: !1
        }), RX && VR(XX, RX)
      }(AX, XX);
      var RX, CX, aX, nX = MR(AX);

      function AX(XX, RX) {
        var CX;
        ! function(XX, RX) {
          if (!(XX instanceof RX)) throw new TypeError("Cannot call a class as a function")
        }(this, AX);
        var fX = (CX = nX.call(this, XX, RX)).props,
          aX = fX.isActive,
          oX = fX.attributeName,
          iX = fX.from,
          LX = fX.to,
          cX = fX.steps,
          dX = fX.children,
          hX = fX.duration;
        if (CX.handleStyleChange = CX.handleStyleChange.bind(FR(CX)), CX.changeStyle = CX.changeStyle.bind(FR(CX)), !aX || hX <= 0) return CX.state = {
          style: {}
        }, "function" === typeof dX && (CX.state = {
          style: LX
        }), UR(CX);
        if (cX && cX.length) CX.state = {
          style: cX[0].style
        };
        else if (iX) {
          if ("function" === typeof dX) return CX.state = {
            style: iX
          }, UR(CX);
          CX.state = {
            style: oX ? JR({}, oX, iX) : iX
          }
        } else CX.state = {
          style: {}
        };
        return CX
      }
      return RX = AX, (CX = [{
        key: "componentDidMount",
        value: function() {
          var XX = this.props,
            RX = XX.isActive,
            CX = XX.canBegin;
          this.mounted = !0, RX && CX && this.runAnimation(this.props)
        }
      }, {
        key: "componentDidUpdate",
        value: function(XX) {
          var RX = this.props,
            CX = RX.isActive,
            fX = RX.canBegin,
            aX = RX.attributeName,
            nX = RX.shouldReAnimate,
            AX = RX.to,
            oX = RX.from,
            iX = this.state.style;
          if (fX)
            if (CX) {
              if (!(kX(XX.to, AX) && XX.canBegin && XX.isActive)) {
                var LX = !XX.canBegin || !XX.isActive;
                this.manager && this.manager.stop(), this.stopJSAnimation && this.stopJSAnimation();
                var cX = LX || nX ? oX : XX.to;
                if (this.state && iX) {
                  var dX = {
                    style: aX ? JR({}, aX, cX) : cX
                  };
                  (aX && iX[aX] !== cX || !aX && iX !== cX) && this.setState(dX)
                }
                this.runAnimation(ZR(ZR({}, this.props), {}, {
                  from: cX,
                  xd: 0
                }))
              }
            } else {
              var hX = {
                style: aX ? JR({}, aX, AX) : AX
              };
              this.state && iX && (aX && iX[aX] !== AX || !aX && iX !== AX) && this.setState(hX)
            }
        }
      }, {
        key: "componentWillUnmount",
        value: function() {
          this.mounted = !1;
          var XX = this.props.onAnimationEnd;
          this.unSubscribe && this.unSubscribe(), this.manager && (this.manager.stop(), this.manager = null), this.stopJSAnimation && this.stopJSAnimation(), XX && XX()
        }
      }, {
        key: "handleStyleChange",
        value: function(XX) {
          this.changeStyle(XX)
        }
      }, {
        key: "changeStyle",
        value: function(XX) {
          this.mounted && this.setState({
            style: XX
          })
        }
      }, {
        key: "runJSAnimation",
        value: function(XX) {
          var RX = this,
            CX = XX.from,
            fX = XX.to,
            aX = XX.duration,
            nX = XX.easing,
            AX = XX.xd,
            oX = XX.onAnimationEnd,
            iX = XX.onAnimationStart,
            LX = QR(CX, fX, AR(nX), aX, this.changeStyle);
          this.manager.start([iX, AX, function() {
            RX.stopJSAnimation = LX()
          }, aX, oX])
        }
      }, {
        key: "runStepAnimation",
        value: function(XX) {
          var RX = this,
            CX = XX.steps,
            fX = XX.xd,
            aX = XX.onAnimationStart,
            nX = CX[0],
            AX = nX.style,
            oX = nX.duration,
            iX = void 0 === oX ? 0 : oX;
          return this.manager.start([aX].concat(SR(CX.reduce((function(XX, fX, aX) {
            if (0 === aX) return XX;
            var nX = fX.duration,
              AX = fX.easing,
              oX = void 0 === AX ? "ease" : AX,
              iX = fX.style,
              LX = fX.properties,
              cX = fX.onAnimationEnd,
              dX = aX > 0 ? CX[aX - 1] : fX,
              hX = LX || Object.keys(iX);
            if ("function" === typeof oX || "spring" === oX) return [].concat(SR(XX), [RX.runJSAnimation.bind(RX, {
              from: dX.style,
              to: iX,
              duration: nX,
              easing: oX
            }), nX]);
            var PX = gX(hX, nX, oX),
              GX = ZR(ZR(ZR({}, dX.style), iX), {}, {
                transition: PX
              });
            return [].concat(SR(XX), [GX, nX, cX]).filter(sX)
          }), [AX, Math.max(iX, fX)])), [XX.onAnimationEnd]))
        }
      }, {
        key: "runAnimation",
        value: function(XX) {
          this.manager || (this.manager = YX());
          var RX = XX.xd,
            CX = XX.duration,
            fX = XX.attributeName,
            aX = XX.to,
            nX = XX.easing,
            AX = XX.onAnimationStart,
            oX = XX.onAnimationEnd,
            iX = XX.steps,
            LX = XX.children,
            cX = this.manager;
          if (this.unSubscribe = cX.subscribe(this.handleStyleChange), "function" !== typeof nX && "function" !== typeof LX && "spring" !== nX)
            if (iX.length > 1) this.runStepAnimation(XX);
            else {
              var dX = fX ? JR({}, fX, aX) : aX,
                hX = gX(Object.keys(dX), CX, nX);
              cX.start([AX, RX, ZR(ZR({}, dX), {}, {
                transition: hX
              }), CX, oX])
            }
          else this.runJSAnimation(XX)
        }
      }, {
        key: "render",
        value: function() {
          var XX = this.props,
            RX = XX.children,
            CX = (XX.xd, XX.duration),
            aX = (XX.attributeName, XX.easing, XX.isActive),
            nX = (XX.steps, XX.from, XX.to, XX.canBegin, XX.onAnimationEnd, XX.shouldReAnimate, XX.onAnimationReStart, jR(XX, uR)),
            AX = fX.Children.count(RX),
            oX = this.state.style;
          if ("function" === typeof RX) return RX(oX);
          if (!aX || 0 === AX || CX <= 0) return RX;
          var iX = function(XX) {
            var RX = XX.props,
              CX = RX.style,
              aX = void 0 === CX ? {} : CX,
              AX = RX.className;
            return (0, fX.cloneElement)(XX, ZR(ZR({}, nX), {}, {
              style: ZR(ZR({}, aX), oX),
              className: AX
            }))
          };
          return 1 === AX ? iX(fX.Children.only(RX)) : fX.createElement("div", null, fX.Children.map(RX, (function(XX) {
            return iX(XX)
          })))
        }
      }]) && pR(RX.prototype, CX), aX && pR(RX, aX), Object.defineProperty(RX, "prototype", {
        writable: !1
      }), AX
    }(fX.PureComponent);
    yR.displayName = "Animate", yR.defaultProps = {
      xd: 0,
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
    }, yR.propTypes = {
      from: nX().oneOfType([nX().object, nX().string]),
      to: nX().oneOfType([nX().object, nX().string]),
      attributeName: nX().string,
      duration: nX().number,
      xd: nX().number,
      easing: nX().oneOfType([nX().string, nX().func]),
      steps: nX().arrayOf(nX().shape({
        duration: nX().number.isRequired,
        style: nX().object.isRequired,
        easing: nX().oneOfType([nX().oneOf(["ease", "ease-in", "ease-out", "ease-in-out", "linear"]), nX().func]),
        properties: nX().arrayOf("string"),
        onAnimationEnd: nX().func
      })),
      children: nX().oneOfType([nX().node, nX().func]),
      isActive: nX().bool,
      canBegin: nX().bool,
      onAnimationEnd: nX().func,
      shouldReAnimate: nX().bool,
      onAnimationStart: nX().func,
      onAnimationReStart: nX().func
    };
    const kR = yR
  },
  7294: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => qX
    });
    var fX, aX = CX(58),
      nX = CX(5985),
      AX = CX(7027),
      oX = CX(6168),
      iX = CX.n(oX),
      LX = CX(7067),
      cX = CX.n(LX),
      dX = CX(6317),
      hX = CX.n(dX),
      PX = CX(6096),
      GX = CX.n(PX),
      NX = CX(7109),
      eX = CX.n(NX),
      bX = CX(7289),
      QX = CX(7015),
      TX = CX(6880),
      uX = CX(7204),
      jX = CX(6889),
      SX = CX(6082),
      zX = CX(7043),
      WX = CX(6327),
      ZX = ["layout", "type", "stroke", "connectNulls", "isRange", "ref"],
      JX = ["key"];

    function pX(XX) {
      return pX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, pX(XX)
    }

    function BX(XX, RX) {
      if (null == XX) return {};
      var CX, fX, aX = function(XX, RX) {
        if (null == XX) return {};
        var CX = {};
        for (var fX in XX)
          if (Object.prototype.hasOwnProperty.call(XX, fX)) {
            if (RX.indexOf(fX) >= 0) continue;
            CX[fX] = XX[fX]
          } return CX
      }(XX, RX);
      if (Object.getOwnPropertySymbols) {
        var nX = Object.getOwnPropertySymbols(XX);
        for (fX = 0; fX < nX.length; fX++) CX = nX[fX], RX.indexOf(CX) >= 0 || Object.prototype.propertyIsEnumerable.call(XX, CX) && (aX[CX] = XX[CX])
      }
      return aX
    }

    function VX() {
      return VX = Object.assign ? Object.assign.bind() : function(XX) {
        for (var RX = 1; RX < arguments.length; RX++) {
          var CX = arguments[RX];
          for (var fX in CX) Object.prototype.hasOwnProperty.call(CX, fX) && (XX[fX] = CX[fX])
        }
        return XX
      }, VX.apply(this, arguments)
    }

    function MX(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function UX(XX) {
      for (var RX = 1; RX < arguments.length; RX++) {
        var CX = null != arguments[RX] ? arguments[RX] : {};
        RX % 2 ? MX(Object(CX), !0).forEach((function(RX) {
          vX(XX, RX, CX[RX])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : MX(Object(CX)).forEach((function(RX) {
          Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
        }))
      }
      return XX
    }

    function FX(XX, RX) {
      for (var CX = 0; CX < RX.length; CX++) {
        var fX = RX[CX];
        fX.enumerable = fX.enumerable || !1, fX.configurable = !0, "value" in fX && (fX.writable = !0), Object.defineProperty(XX, KX(fX.key), fX)
      }
    }

    function xX(XX, RX, CX) {
      return RX = kX(RX),
        function(XX, RX) {
          if (RX && ("object" === pX(RX) || "function" === typeof RX)) return RX;
          if (void 0 !== RX) throw new TypeError("Derived constructors may only return object or undefined");
          return function(XX) {
            if (void 0 === XX) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return XX
          }(XX)
        }(XX, yX() ? Reflect.construct(RX, CX || [], kX(XX).constructor) : RX.apply(XX, CX))
    }

    function yX() {
      try {
        var XX = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (XX) {}
      return (yX = function() {
        return !!XX
      })()
    }

    function kX(XX) {
      return kX = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(XX) {
        return XX.__proto__ || Object.getPrototypeOf(XX)
      }, kX(XX)
    }

    function mX(XX, RX) {
      return mX = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(XX, RX) {
        return XX.__proto__ = RX, XX
      }, mX(XX, RX)
    }

    function vX(XX, RX, CX) {
      return (RX = KX(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }

    function KX(XX) {
      var RX = function(XX, RX) {
        if ("object" != pX(XX) || !XX) return XX;
        var CX = XX[Symbol.toPrimitive];
        if (void 0 !== CX) {
          var fX = CX.call(XX, RX || "default");
          if ("object" != pX(fX)) return fX;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === RX ? String : Number)(XX)
      }(XX, "string");
      return "symbol" == pX(RX) ? RX : RX + ""
    }
    var qX = function(XX) {
      function RX() {
        var XX;
        ! function(XX, RX) {
          if (!(XX instanceof RX)) throw new TypeError("Cannot call a class as a function")
        }(this, RX);
        for (var CX = arguments.length, fX = new Array(CX), aX = 0; aX < CX; aX++) fX[aX] = arguments[aX];
        return vX(XX = xX(this, RX, [].concat(fX)), "state", {
          isAnimationFinished: !0
        }), vX(XX, "id", (0, SX.J)("recharts-area-")), vX(XX, "handleAnimationEnd", (function() {
          var RX = XX.props.onAnimationEnd;
          XX.setState({
            isAnimationFinished: !0
          }), iX()(RX) && RX()
        })), vX(XX, "handleAnimationStart", (function() {
          var RX = XX.props.onAnimationStart;
          XX.setState({
            isAnimationFinished: !1
          }), iX()(RX) && RX()
        })), XX
      }
      return function(XX, RX) {
        if ("function" !== typeof RX && null !== RX) throw new TypeError("Super expression must either be null or a function");
        XX.prototype = Object.create(RX && RX.prototype, {
          constructor: {
            value: XX,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(XX, "prototype", {
          writable: !1
        }), RX && mX(XX, RX)
      }(RX, XX), CX = RX, fX = [{
        key: "renderDots",
        value: function(XX, CX, fX) {
          var nX = this.props.isAnimationActive,
            AX = this.state.isAnimationFinished;
          if (nX && !AX) return null;
          var oX = this.props,
            iX = oX.dot,
            LX = oX.points,
            cX = oX.dataKey,
            dX = (0, WX.b)(this.props, !1),
            hX = (0, WX.b)(iX, !0),
            PX = LX.map((function(XX, CX) {
              var fX = UX(UX(UX({
                key: "dot-".concat(CX),
                r: 3
              }, dX), hX), {}, {
                index: CX,
                cx: XX.x,
                cy: XX.y,
                dataKey: cX,
                value: XX.value,
                payload: XX.payload,
                points: LX
              });
              return RX.renderDotItem(iX, fX)
            })),
            GX = {
              clipPath: XX ? "url(#clipPath-".concat(CX ? "" : "dots-").concat(fX, ")") : null
            };
          return aX.createElement(TX.c, VX({
            className: "recharts-area-dots"
          }, GX), PX)
        }
      }, {
        key: "renderHorizontalRect",
        value: function(XX) {
          var RX = this.props,
            CX = RX.baseLine,
            fX = RX.points,
            nX = RX.strokeWidth,
            AX = fX[0].x,
            oX = fX[fX.length - 1].x,
            iX = XX * Math.abs(AX - oX),
            LX = cX()(fX.map((function(XX) {
              return XX.y || 0
            })));
          return (0, SX.B)(CX) && "number" === typeof CX ? LX = Math.max(CX, LX) : CX && Array.isArray(CX) && CX.length && (LX = Math.max(cX()(CX.map((function(XX) {
            return XX.y || 0
          }))), LX)), (0, SX.B)(LX) ? aX.createElement("rect", {
            x: AX < oX ? AX : AX - iX,
            y: 0,
            width: iX,
            height: Math.floor(LX + (nX ? parseInt("".concat(nX), 10) : 1))
          }) : null
        }
      }, {
        key: "renderVerticalRect",
        value: function(XX) {
          var RX = this.props,
            CX = RX.baseLine,
            fX = RX.points,
            nX = RX.strokeWidth,
            AX = fX[0].y,
            oX = fX[fX.length - 1].y,
            iX = XX * Math.abs(AX - oX),
            LX = cX()(fX.map((function(XX) {
              return XX.x || 0
            })));
          return (0, SX.B)(CX) && "number" === typeof CX ? LX = Math.max(CX, LX) : CX && Array.isArray(CX) && CX.length && (LX = Math.max(cX()(CX.map((function(XX) {
            return XX.x || 0
          }))), LX)), (0, SX.B)(LX) ? aX.createElement("rect", {
            x: 0,
            y: AX < oX ? AX : AX - iX,
            width: LX + (nX ? parseInt("".concat(nX), 10) : 1),
            height: Math.floor(iX)
          }) : null
        }
      }, {
        key: "renderClipRect",
        value: function(XX) {
          return "vertical" === this.props.layout ? this.renderVerticalRect(XX) : this.renderHorizontalRect(XX)
        }
      }, {
        key: "renderAreaStatically",
        value: function(XX, RX, CX, fX) {
          var nX = this.props,
            AX = nX.layout,
            oX = nX.type,
            iX = nX.stroke,
            LX = nX.connectNulls,
            cX = nX.isRange,
            dX = (nX.ref, BX(nX, ZX));
          return aX.createElement(TX.c, {
            clipPath: CX ? "url(#clipPath-".concat(fX, ")") : null
          }, aX.createElement(bX.c, VX({}, (0, WX.b)(dX, !0), {
            points: XX,
            connectNulls: LX,
            type: oX,
            baseLine: RX,
            layout: AX,
            stroke: "none",
            className: "recharts-area-area"
          })), "none" !== iX && aX.createElement(bX.c, VX({}, (0, WX.b)(this.props, !1), {
            className: "recharts-area-curve",
            layout: AX,
            type: oX,
            connectNulls: LX,
            fill: "none",
            points: XX
          })), "none" !== iX && cX && aX.createElement(bX.c, VX({}, (0, WX.b)(this.props, !1), {
            className: "recharts-area-curve",
            layout: AX,
            type: oX,
            connectNulls: LX,
            fill: "none",
            points: RX
          })))
        }
      }, {
        key: "renderAreaWithAnimation",
        value: function(XX, RX) {
          var CX = this,
            fX = this.props,
            nX = fX.points,
            oX = fX.baseLine,
            iX = fX.isAnimationActive,
            LX = fX.animationBegin,
            cX = fX.animationDuration,
            dX = fX.animationEasing,
            PX = fX.animationId,
            NX = this.state,
            eX = NX.prevPoints,
            bX = NX.prevBaseLine;
          return aX.createElement(AX.c, {
            xd: LX,
            duration: cX,
            isActive: iX,
            easing: dX,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "area-".concat(PX),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(fX) {
            var AX = fX.t;
            if (eX) {
              var iX, LX = eX.length / nX.length,
                cX = nX.map((function(XX, RX) {
                  var CX = Math.floor(RX * LX);
                  if (eX[CX]) {
                    var fX = eX[CX],
                      aX = (0, SX.w)(fX.x, XX.x),
                      nX = (0, SX.w)(fX.y, XX.y);
                    return UX(UX({}, XX), {}, {
                      x: aX(AX),
                      y: nX(AX)
                    })
                  }
                  return XX
                }));
              return iX = (0, SX.B)(oX) && "number" === typeof oX ? (0, SX.w)(bX, oX)(AX) : hX()(oX) || GX()(oX) ? (0, SX.w)(bX, 0)(AX) : oX.map((function(XX, RX) {
                var CX = Math.floor(RX * LX);
                if (bX[CX]) {
                  var fX = bX[CX],
                    aX = (0, SX.w)(fX.x, XX.x),
                    nX = (0, SX.w)(fX.y, XX.y);
                  return UX(UX({}, XX), {}, {
                    x: aX(AX),
                    y: nX(AX)
                  })
                }
                return XX
              })), CX.renderAreaStatically(cX, iX, XX, RX)
            }
            return aX.createElement(TX.c, null, aX.createElement("defs", null, aX.createElement("clipPath", {
              id: "animationClipPath-".concat(RX)
            }, CX.renderClipRect(AX))), aX.createElement(TX.c, {
              clipPath: "url(#animationClipPath-".concat(RX, ")")
            }, CX.renderAreaStatically(nX, oX, XX, RX)))
          }))
        }
      }, {
        key: "renderArea",
        value: function(XX, RX) {
          var CX = this.props,
            fX = CX.points,
            aX = CX.baseLine,
            nX = CX.isAnimationActive,
            AX = this.state,
            oX = AX.prevPoints,
            iX = AX.prevBaseLine,
            LX = AX.totalLength;
          return nX && fX && fX.length && (!oX && LX > 0 || !eX()(oX, fX) || !eX()(iX, aX)) ? this.renderAreaWithAnimation(XX, RX) : this.renderAreaStatically(fX, aX, XX, RX)
        }
      }, {
        key: "render",
        value: function() {
          var XX, RX = this.props,
            CX = RX.hide,
            fX = RX.dot,
            AX = RX.points,
            oX = RX.className,
            iX = RX.top,
            LX = RX.left,
            cX = RX.xAxis,
            dX = RX.yAxis,
            PX = RX.width,
            GX = RX.height,
            NX = RX.isAnimationActive,
            eX = RX.id;
          if (CX || !AX || !AX.length) return null;
          var bX = this.state.isAnimationFinished,
            QX = 1 === AX.length,
            jX = (0, nX.c)("recharts-area", oX),
            SX = cX && cX.allowDataOverflow,
            zX = dX && dX.allowDataOverflow,
            ZX = SX || zX,
            JX = hX()(eX) ? this.id : eX,
            pX = null !== (XX = (0, WX.b)(fX, !1)) && void 0 !== XX ? XX : {
              r: 3,
              strokeWidth: 2
            },
            BX = pX.r,
            VX = void 0 === BX ? 3 : BX,
            MX = pX.strokeWidth,
            UX = void 0 === MX ? 2 : MX,
            FX = ((0, WX.s)(fX) ? fX : {}).clipDot,
            xX = void 0 === FX || FX,
            yX = 2 * VX + UX;
          return aX.createElement(TX.c, {
            className: jX
          }, SX || zX ? aX.createElement("defs", null, aX.createElement("clipPath", {
            id: "clipPath-".concat(JX)
          }, aX.createElement("rect", {
            x: SX ? LX : LX - PX / 2,
            y: zX ? iX : iX - GX / 2,
            width: SX ? PX : 2 * PX,
            height: zX ? GX : 2 * GX
          })), !xX && aX.createElement("clipPath", {
            id: "clipPath-dots-".concat(JX)
          }, aX.createElement("rect", {
            x: LX - yX / 2,
            y: iX - yX / 2,
            width: PX + yX,
            height: GX + yX
          }))) : null, QX ? null : this.renderArea(ZX, JX), (fX || QX) && this.renderDots(ZX, xX, JX), (!NX || bX) && uX.e.renderCallByParent(this.props, AX))
        }
      }], oX = [{
        key: "getDerivedStateFromProps",
        value: function(XX, RX) {
          return XX.animationId !== RX.prevAnimationId ? {
            prevAnimationId: XX.animationId,
            curPoints: XX.points,
            curBaseLine: XX.baseLine,
            prevPoints: RX.curPoints,
            prevBaseLine: RX.curBaseLine
          } : XX.points !== RX.curPoints || XX.baseLine !== RX.curBaseLine ? {
            curPoints: XX.points,
            curBaseLine: XX.baseLine
          } : null
        }
      }], fX && FX(CX.prototype, fX), oX && FX(CX, oX), Object.defineProperty(CX, "prototype", {
        writable: !1
      }), CX;
      var CX, fX, oX
    }(aX.PureComponent);
    fX = qX, vX(qX, "displayName", "Area"), vX(qX, "defaultProps", {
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
      isAnimationActive: !jX.e.isSsr,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease"
    }), vX(qX, "getBaseValue", (function(XX, RX, CX, fX) {
      var aX = XX.layout,
        nX = XX.baseValue,
        AX = RX.props.baseValue,
        oX = null !== AX && void 0 !== AX ? AX : nX;
      if ((0, SX.B)(oX) && "number" === typeof oX) return oX;
      var iX = "horizontal" === aX ? fX : CX,
        LX = iX.scale.domain();
      if ("number" === iX.type) {
        var cX = Math.max(LX[0], LX[1]),
          dX = Math.min(LX[0], LX[1]);
        return "dataMin" === oX ? dX : "dataMax" === oX || cX < 0 ? cX : Math.max(Math.min(LX[0], LX[1]), 0)
      }
      return "dataMin" === oX ? LX[0] : "dataMax" === oX ? LX[1] : LX[0]
    })), vX(qX, "getComposedData", (function(XX) {
      var RX, CX = XX.props,
        aX = XX.item,
        nX = XX.xAxis,
        AX = XX.yAxis,
        oX = XX.xAxisTicks,
        iX = XX.yAxisTicks,
        LX = XX.bandSize,
        cX = XX.dataKey,
        dX = XX.stackedData,
        hX = XX.dataStartIndex,
        PX = XX.displayedData,
        GX = XX.offset,
        NX = CX.layout,
        eX = dX && dX.length,
        bX = fX.getBaseValue(CX, aX, nX, AX),
        QX = "horizontal" === NX,
        TX = !1,
        uX = PX.map((function(XX, RX) {
          var CX;
          eX ? CX = dX[hX + RX] : (CX = (0, zX.X)(XX, cX), Array.isArray(CX) ? TX = !0 : CX = [bX, CX]);
          var fX = null == CX[1] || eX && null == (0, zX.X)(XX, cX);
          return QX ? {
            x: (0, zX.y)({
              axis: nX,
              ticks: oX,
              bandSize: LX,
              entry: XX,
              index: RX
            }),
            y: fX ? null : AX.scale(CX[1]),
            value: CX,
            payload: XX
          } : {
            x: fX ? null : nX.scale(CX[1]),
            y: (0, zX.y)({
              axis: AX,
              ticks: iX,
              bandSize: LX,
              entry: XX,
              index: RX
            }),
            value: CX,
            payload: XX
          }
        }));
      return RX = eX || TX ? uX.map((function(XX) {
        var RX = Array.isArray(XX.value) ? XX.value[0] : null;
        return QX ? {
          x: XX.x,
          y: null != RX && null != XX.y ? AX.scale(RX) : null
        } : {
          x: null != RX ? nX.scale(RX) : null,
          y: XX.y
        }
      })) : QX ? AX.scale(bX) : nX.scale(bX), UX({
        points: uX,
        baseLine: RX,
        layout: NX,
        isRange: TX
      }, GX)
    })), vX(qX, "renderDotItem", (function(XX, RX) {
      var CX;
      if (aX.isValidElement(XX)) CX = aX.cloneElement(XX, RX);
      else if (iX()(XX)) CX = XX(RX);
      else {
        var fX = (0, nX.c)("recharts-area-dot", "boolean" !== typeof XX ? XX.className : ""),
          AX = RX.key,
          oX = BX(RX, JX);
        CX = aX.createElement(QX.e, VX({}, oX, {
          key: AX,
          className: fX
        }))
      }
      return CX
    }))
  },
  7197: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => wX
    });
    var fX = CX(58),
      aX = CX(5985),
      nX = CX(7027),
      AX = CX(7109),
      oX = CX.n(AX),
      iX = CX(6317),
      LX = CX.n(iX),
      cX = CX(6880),
      dX = CX(7117),
      hX = CX(7199),
      PX = CX(7204),
      GX = CX(6082),
      NX = CX(6327),
      eX = CX(6889),
      bX = CX(7043),
      QX = CX(6348),
      TX = CX(6868),
      uX = CX(7214),
      jX = ["x", "y"];

    function SX(XX) {
      return SX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, SX(XX)
    }

    function zX() {
      return zX = Object.assign ? Object.assign.bind() : function(XX) {
        for (var RX = 1; RX < arguments.length; RX++) {
          var CX = arguments[RX];
          for (var fX in CX) Object.prototype.hasOwnProperty.call(CX, fX) && (XX[fX] = CX[fX])
        }
        return XX
      }, zX.apply(this, arguments)
    }

    function WX(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function ZX(XX) {
      for (var RX = 1; RX < arguments.length; RX++) {
        var CX = null != arguments[RX] ? arguments[RX] : {};
        RX % 2 ? WX(Object(CX), !0).forEach((function(RX) {
          JX(XX, RX, CX[RX])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : WX(Object(CX)).forEach((function(RX) {
          Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
        }))
      }
      return XX
    }

    function JX(XX, RX, CX) {
      return (RX = function(XX) {
        var RX = function(XX, RX) {
          if ("object" != SX(XX) || !XX) return XX;
          var CX = XX[Symbol.toPrimitive];
          if (void 0 !== CX) {
            var fX = CX.call(XX, RX || "default");
            if ("object" != SX(fX)) return fX;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === RX ? String : Number)(XX)
        }(XX, "string");
        return "symbol" == SX(RX) ? RX : RX + ""
      }(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }

    function pX(XX, RX) {
      if (null == XX) return {};
      var CX, fX, aX = function(XX, RX) {
        if (null == XX) return {};
        var CX = {};
        for (var fX in XX)
          if (Object.prototype.hasOwnProperty.call(XX, fX)) {
            if (RX.indexOf(fX) >= 0) continue;
            CX[fX] = XX[fX]
          } return CX
      }(XX, RX);
      if (Object.getOwnPropertySymbols) {
        var nX = Object.getOwnPropertySymbols(XX);
        for (fX = 0; fX < nX.length; fX++) CX = nX[fX], RX.indexOf(CX) >= 0 || Object.prototype.propertyIsEnumerable.call(XX, CX) && (aX[CX] = XX[CX])
      }
      return aX
    }

    function BX(XX, RX) {
      var CX = XX.x,
        fX = XX.y,
        aX = pX(XX, jX),
        nX = "".concat(CX),
        AX = parseInt(nX, 10),
        oX = "".concat(fX),
        iX = parseInt(oX, 10),
        LX = "".concat(RX.height || aX.height),
        cX = parseInt(LX, 10),
        dX = "".concat(RX.width || aX.width),
        hX = parseInt(dX, 10);
      return ZX(ZX(ZX(ZX(ZX({}, RX), aX), AX ? {
        x: AX
      } : {}), iX ? {
        y: iX
      } : {}), {}, {
        height: cX,
        width: hX,
        name: RX.name,
        radius: RX.radius
      })
    }

    function VX(XX) {
      return fX.createElement(uX.b, zX({
        shapeType: "rectangle",
        propTransformer: BX,
        activeClassName: "recharts-active-bar"
      }, XX))
    }
    var MX, UX = ["value", "background"];

    function FX(XX) {
      return FX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, FX(XX)
    }

    function xX(XX, RX) {
      if (null == XX) return {};
      var CX, fX, aX = function(XX, RX) {
        if (null == XX) return {};
        var CX = {};
        for (var fX in XX)
          if (Object.prototype.hasOwnProperty.call(XX, fX)) {
            if (RX.indexOf(fX) >= 0) continue;
            CX[fX] = XX[fX]
          } return CX
      }(XX, RX);
      if (Object.getOwnPropertySymbols) {
        var nX = Object.getOwnPropertySymbols(XX);
        for (fX = 0; fX < nX.length; fX++) CX = nX[fX], RX.indexOf(CX) >= 0 || Object.prototype.propertyIsEnumerable.call(XX, CX) && (aX[CX] = XX[CX])
      }
      return aX
    }

    function yX() {
      return yX = Object.assign ? Object.assign.bind() : function(XX) {
        for (var RX = 1; RX < arguments.length; RX++) {
          var CX = arguments[RX];
          for (var fX in CX) Object.prototype.hasOwnProperty.call(CX, fX) && (XX[fX] = CX[fX])
        }
        return XX
      }, yX.apply(this, arguments)
    }

    function kX(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function mX(XX) {
      for (var RX = 1; RX < arguments.length; RX++) {
        var CX = null != arguments[RX] ? arguments[RX] : {};
        RX % 2 ? kX(Object(CX), !0).forEach((function(RX) {
          DX(XX, RX, CX[RX])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : kX(Object(CX)).forEach((function(RX) {
          Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
        }))
      }
      return XX
    }

    function vX(XX, RX) {
      for (var CX = 0; CX < RX.length; CX++) {
        var fX = RX[CX];
        fX.enumerable = fX.enumerable || !1, fX.configurable = !0, "value" in fX && (fX.writable = !0), Object.defineProperty(XX, IX(fX.key), fX)
      }
    }

    function KX(XX, RX, CX) {
      return RX = lX(RX),
        function(XX, RX) {
          if (RX && ("object" === FX(RX) || "function" === typeof RX)) return RX;
          if (void 0 !== RX) throw new TypeError("Derived constructors may only return object or undefined");
          return function(XX) {
            if (void 0 === XX) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return XX
          }(XX)
        }(XX, qX() ? Reflect.construct(RX, CX || [], lX(XX).constructor) : RX.apply(XX, CX))
    }

    function qX() {
      try {
        var XX = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (XX) {}
      return (qX = function() {
        return !!XX
      })()
    }

    function lX(XX) {
      return lX = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(XX) {
        return XX.__proto__ || Object.getPrototypeOf(XX)
      }, lX(XX)
    }

    function YX(XX, RX) {
      return YX = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(XX, RX) {
        return XX.__proto__ = RX, XX
      }, YX(XX, RX)
    }

    function DX(XX, RX, CX) {
      return (RX = IX(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }

    function IX(XX) {
      var RX = function(XX, RX) {
        if ("object" != FX(XX) || !XX) return XX;
        var CX = XX[Symbol.toPrimitive];
        if (void 0 !== CX) {
          var fX = CX.call(XX, RX || "default");
          if ("object" != FX(fX)) return fX;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === RX ? String : Number)(XX)
      }(XX, "string");
      return "symbol" == FX(RX) ? RX : RX + ""
    }
    var wX = function(XX) {
      function RX() {
        var XX;
        ! function(XX, RX) {
          if (!(XX instanceof RX)) throw new TypeError("Cannot call a class as a function")
        }(this, RX);
        for (var CX = arguments.length, fX = new Array(CX), aX = 0; aX < CX; aX++) fX[aX] = arguments[aX];
        return DX(XX = KX(this, RX, [].concat(fX)), "state", {
          isAnimationFinished: !1
        }), DX(XX, "id", (0, GX.J)("recharts-bar-")), DX(XX, "handleAnimationEnd", (function() {
          var RX = XX.props.onAnimationEnd;
          XX.setState({
            isAnimationFinished: !0
          }), RX && RX()
        })), DX(XX, "handleAnimationStart", (function() {
          var RX = XX.props.onAnimationStart;
          XX.setState({
            isAnimationFinished: !1
          }), RX && RX()
        })), XX
      }
      return function(XX, RX) {
        if ("function" !== typeof RX && null !== RX) throw new TypeError("Super expression must either be null or a function");
        XX.prototype = Object.create(RX && RX.prototype, {
          constructor: {
            value: XX,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(XX, "prototype", {
          writable: !1
        }), RX && YX(XX, RX)
      }(RX, XX), CX = RX, AX = [{
        key: "renderRectanglesStatically",
        value: function(XX) {
          var RX = this,
            CX = this.props,
            aX = CX.shape,
            nX = CX.dataKey,
            AX = CX.activeIndex,
            oX = CX.activeBar,
            iX = (0, NX.b)(this.props, !1);
          return XX && XX.map((function(XX, CX) {
            var LX = CX === AX,
              dX = LX ? oX : aX,
              hX = mX(mX(mX({}, iX), XX), {}, {
                isActive: LX,
                option: dX,
                index: CX,
                dataKey: nX,
                onAnimationStart: RX.handleAnimationStart,
                onAnimationEnd: RX.handleAnimationEnd
              });
            return fX.createElement(cX.c, yX({
              className: "recharts-bar-rectangle"
            }, (0, QX.h)(RX.props, XX, CX), {
              key: "rectangle-".concat(null === XX || void 0 === XX ? void 0 : XX.x, "-").concat(null === XX || void 0 === XX ? void 0 : XX.y, "-").concat(null === XX || void 0 === XX ? void 0 : XX.value, "-").concat(CX)
            }), fX.createElement(VX, hX))
          }))
        }
      }, {
        key: "renderRectanglesWithAnimation",
        value: function() {
          var XX = this,
            RX = this.props,
            CX = RX.data,
            aX = RX.layout,
            AX = RX.isAnimationActive,
            oX = RX.animationBegin,
            iX = RX.animationDuration,
            LX = RX.animationEasing,
            dX = RX.animationId,
            hX = this.state.prevData;
          return fX.createElement(nX.c, {
            xd: oX,
            duration: iX,
            isActive: AX,
            easing: LX,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "bar-".concat(dX),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(RX) {
            var nX = RX.t,
              AX = CX.map((function(XX, RX) {
                var CX = hX && hX[RX];
                if (CX) {
                  var fX = (0, GX.w)(CX.x, XX.x),
                    AX = (0, GX.w)(CX.y, XX.y),
                    oX = (0, GX.w)(CX.width, XX.width),
                    iX = (0, GX.w)(CX.height, XX.height);
                  return mX(mX({}, XX), {}, {
                    x: fX(nX),
                    y: AX(nX),
                    width: oX(nX),
                    height: iX(nX)
                  })
                }
                if ("horizontal" === aX) {
                  var LX = (0, GX.w)(0, XX.height)(nX);
                  return mX(mX({}, XX), {}, {
                    y: XX.y + XX.height - LX,
                    height: LX
                  })
                }
                var cX = (0, GX.w)(0, XX.width)(nX);
                return mX(mX({}, XX), {}, {
                  width: cX
                })
              }));
            return fX.createElement(cX.c, null, XX.renderRectanglesStatically(AX))
          }))
        }
      }, {
        key: "renderRectangles",
        value: function() {
          var XX = this.props,
            RX = XX.data,
            CX = XX.isAnimationActive,
            fX = this.state.prevData;
          return !(CX && RX && RX.length) || fX && oX()(fX, RX) ? this.renderRectanglesStatically(RX) : this.renderRectanglesWithAnimation()
        }
      }, {
        key: "renderBackground",
        value: function() {
          var XX = this,
            RX = this.props,
            CX = RX.data,
            aX = RX.dataKey,
            nX = RX.activeIndex,
            AX = (0, NX.b)(this.props.background, !1);
          return CX.map((function(RX, CX) {
            RX.value;
            var oX = RX.background,
              iX = xX(RX, UX);
            if (!oX) return null;
            var LX = mX(mX(mX(mX(mX({}, iX), {}, {
              fill: "#eee"
            }, oX), AX), (0, QX.h)(XX.props, RX, CX)), {}, {
              onAnimationStart: XX.handleAnimationStart,
              onAnimationEnd: XX.handleAnimationEnd,
              dataKey: aX,
              index: CX,
              className: "recharts-bar-background-rectangle"
            });
            return fX.createElement(VX, yX({
              key: "background-bar-".concat(CX),
              option: XX.props.background,
              isActive: CX === nX
            }, LX))
          }))
        }
      }, {
        key: "renderErrorBar",
        value: function(XX, RX) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var CX = this.props,
            aX = CX.data,
            nX = CX.xAxis,
            AX = CX.yAxis,
            oX = CX.layout,
            iX = CX.children,
            LX = (0, NX.d)(iX, dX.b);
          if (!LX) return null;
          var hX = "vertical" === oX ? aX[0].height / 2 : aX[0].width / 2,
            PX = function(XX, RX) {
              var CX = Array.isArray(XX.value) ? XX.value[1] : XX.value;
              return {
                x: XX.x,
                y: XX.y,
                value: CX,
                errorVal: (0, bX.X)(XX, RX)
              }
            },
            GX = {
              clipPath: XX ? "url(#clipPath-".concat(RX, ")") : null
            };
          return fX.createElement(cX.c, GX, LX.map((function(XX) {
            return fX.cloneElement(XX, {
              key: "error-bar-".concat(RX, "-").concat(XX.props.dataKey),
              data: aX,
              xAxis: nX,
              yAxis: AX,
              layout: oX,
              offset: hX,
              dataPointFormatter: PX
            })
          })))
        }
      }, {
        key: "render",
        value: function() {
          var XX = this.props,
            RX = XX.hide,
            CX = XX.data,
            nX = XX.className,
            AX = XX.xAxis,
            oX = XX.yAxis,
            iX = XX.left,
            dX = XX.top,
            hX = XX.width,
            GX = XX.height,
            NX = XX.isAnimationActive,
            eX = XX.background,
            bX = XX.id;
          if (RX || !CX || !CX.length) return null;
          var QX = this.state.isAnimationFinished,
            TX = (0, aX.c)("recharts-bar", nX),
            uX = AX && AX.allowDataOverflow,
            jX = oX && oX.allowDataOverflow,
            SX = uX || jX,
            zX = LX()(bX) ? this.id : bX;
          return fX.createElement(cX.c, {
            className: TX
          }, uX || jX ? fX.createElement("defs", null, fX.createElement("clipPath", {
            id: "clipPath-".concat(zX)
          }, fX.createElement("rect", {
            x: uX ? iX : iX - hX / 2,
            y: jX ? dX : dX - GX / 2,
            width: uX ? hX : 2 * hX,
            height: jX ? GX : 2 * GX
          }))) : null, fX.createElement(cX.c, {
            className: "recharts-bar-rectangles",
            clipPath: SX ? "url(#clipPath-".concat(zX, ")") : null
          }, eX ? this.renderBackground() : null, this.renderRectangles()), this.renderErrorBar(SX, zX), (!NX || QX) && PX.e.renderCallByParent(this.props, CX))
        }
      }], iX = [{
        key: "getDerivedStateFromProps",
        value: function(XX, RX) {
          return XX.animationId !== RX.prevAnimationId ? {
            prevAnimationId: XX.animationId,
            curData: XX.data,
            prevData: RX.curData
          } : XX.data !== RX.curData ? {
            curData: XX.data
          } : null
        }
      }], AX && vX(CX.prototype, AX), iX && vX(CX, iX), Object.defineProperty(CX, "prototype", {
        writable: !1
      }), CX;
      var CX, AX, iX
    }(fX.PureComponent);
    MX = wX, DX(wX, "displayName", "Bar"), DX(wX, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      legendType: "rect",
      minPointSize: 0,
      hide: !1,
      data: [],
      layout: "vertical",
      activeBar: !1,
      isAnimationActive: !eX.e.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "ease"
    }), DX(wX, "getComposedData", (function(XX) {
      var RX = XX.props,
        CX = XX.item,
        fX = XX.barPosition,
        aX = XX.bandSize,
        nX = XX.xAxis,
        AX = XX.yAxis,
        oX = XX.xAxisTicks,
        iX = XX.yAxisTicks,
        LX = XX.stackedData,
        cX = XX.dataStartIndex,
        dX = XX.displayedData,
        PX = XX.offset,
        eX = (0, bX.l)(fX, CX);
      if (!eX) return null;
      var QX = RX.layout,
        uX = CX.type.defaultProps,
        jX = void 0 !== uX ? mX(mX({}, uX), CX.props) : CX.props,
        SX = jX.dataKey,
        zX = jX.children,
        WX = jX.minPointSize,
        ZX = "horizontal" === QX ? AX : nX,
        JX = LX ? ZX.scale.domain() : null,
        pX = (0, bX.t)({
          numericAxis: ZX
        }),
        BX = (0, NX.d)(zX, hX.d),
        VX = dX.map((function(XX, RX) {
          var fX, dX, hX, PX, NX, uX;
          LX ? fX = (0, bX.ib)(LX[cX + RX], JX) : (fX = (0, bX.X)(XX, SX), Array.isArray(fX) || (fX = [pX, fX]));
          var jX = function(XX) {
            var RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return function(CX, fX) {
              if ("number" === typeof XX) return XX;
              var aX = (0, GX.B)(CX) || (0, GX.y)(CX);
              return aX ? XX(CX, fX) : (aX || (0, TX.d)(!1), RX)
            }
          }(WX, MX.defaultProps.minPointSize)(fX[1], RX);
          if ("horizontal" === QX) {
            var zX, ZX = [AX.scale(fX[0]), AX.scale(fX[1])],
              VX = ZX[0],
              UX = ZX[1];
            dX = (0, bX.w)({
              axis: nX,
              ticks: oX,
              bandSize: aX,
              offset: eX.offset,
              entry: XX,
              index: RX
            }), hX = null !== (zX = null !== UX && void 0 !== UX ? UX : VX) && void 0 !== zX ? zX : void 0, PX = eX.size;
            var FX = VX - UX;
            if (NX = Number.isNaN(FX) ? 0 : FX, uX = {
                x: dX,
                y: AX.y,
                width: PX,
                height: AX.height
              }, Math.abs(jX) > 0 && Math.abs(NX) < Math.abs(jX)) {
              var xX = (0, GX.F)(NX || jX) * (Math.abs(jX) - Math.abs(NX));
              hX -= xX, NX += xX
            }
          } else {
            var yX = [nX.scale(fX[0]), nX.scale(fX[1])],
              kX = yX[0],
              vX = yX[1];
            if (dX = kX, hX = (0, bX.w)({
                axis: AX,
                ticks: iX,
                bandSize: aX,
                offset: eX.offset,
                entry: XX,
                index: RX
              }), PX = vX - kX, NX = eX.size, uX = {
                x: nX.x,
                y: hX,
                width: nX.width,
                height: NX
              }, Math.abs(jX) > 0 && Math.abs(PX) < Math.abs(jX)) PX += (0, GX.F)(PX || jX) * (Math.abs(jX) - Math.abs(PX))
          }
          return mX(mX(mX({}, XX), {}, {
            x: dX,
            y: hX,
            width: PX,
            height: NX,
            value: LX ? fX : fX[1],
            payload: XX,
            background: uX
          }, BX && BX[RX] && BX[RX].props), {}, {
            tooltipPayload: [(0, bX.W)(CX, XX)],
            tooltipPosition: {
              x: dX + PX / 2,
              y: hX + NX / 2
            }
          })
        }));
      return mX({
        data: VX,
        layout: QX
      }, PX)
    }))
  },
  7315: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => FX
    });
    var fX = CX(58),
      aX = CX(6168),
      nX = CX.n(aX),
      AX = CX(6110),
      oX = CX.n(AX),
      iX = CX(5985),
      LX = CX(6346),
      cX = CX(6880),
      dX = CX(7034),
      hX = CX(7140),
      PX = CX(6082),
      GX = CX(6348),
      NX = CX(6327),
      eX = CX(7319),
      bX = ["viewBox"],
      QX = ["viewBox"],
      TX = ["ticks"];

    function uX(XX) {
      return uX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, uX(XX)
    }

    function jX() {
      return jX = Object.assign ? Object.assign.bind() : function(XX) {
        for (var RX = 1; RX < arguments.length; RX++) {
          var CX = arguments[RX];
          for (var fX in CX) Object.prototype.hasOwnProperty.call(CX, fX) && (XX[fX] = CX[fX])
        }
        return XX
      }, jX.apply(this, arguments)
    }

    function SX(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function zX(XX) {
      for (var RX = 1; RX < arguments.length; RX++) {
        var CX = null != arguments[RX] ? arguments[RX] : {};
        RX % 2 ? SX(Object(CX), !0).forEach((function(RX) {
          MX(XX, RX, CX[RX])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : SX(Object(CX)).forEach((function(RX) {
          Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
        }))
      }
      return XX
    }

    function WX(XX, RX) {
      if (null == XX) return {};
      var CX, fX, aX = function(XX, RX) {
        if (null == XX) return {};
        var CX = {};
        for (var fX in XX)
          if (Object.prototype.hasOwnProperty.call(XX, fX)) {
            if (RX.indexOf(fX) >= 0) continue;
            CX[fX] = XX[fX]
          } return CX
      }(XX, RX);
      if (Object.getOwnPropertySymbols) {
        var nX = Object.getOwnPropertySymbols(XX);
        for (fX = 0; fX < nX.length; fX++) CX = nX[fX], RX.indexOf(CX) >= 0 || Object.prototype.propertyIsEnumerable.call(XX, CX) && (aX[CX] = XX[CX])
      }
      return aX
    }

    function ZX(XX, RX) {
      for (var CX = 0; CX < RX.length; CX++) {
        var fX = RX[CX];
        fX.enumerable = fX.enumerable || !1, fX.configurable = !0, "value" in fX && (fX.writable = !0), Object.defineProperty(XX, UX(fX.key), fX)
      }
    }

    function JX(XX, RX, CX) {
      return RX = BX(RX),
        function(XX, RX) {
          if (RX && ("object" === uX(RX) || "function" === typeof RX)) return RX;
          if (void 0 !== RX) throw new TypeError("Derived constructors may only return object or undefined");
          return function(XX) {
            if (void 0 === XX) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return XX
          }(XX)
        }(XX, pX() ? Reflect.construct(RX, CX || [], BX(XX).constructor) : RX.apply(XX, CX))
    }

    function pX() {
      try {
        var XX = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (XX) {}
      return (pX = function() {
        return !!XX
      })()
    }

    function BX(XX) {
      return BX = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(XX) {
        return XX.__proto__ || Object.getPrototypeOf(XX)
      }, BX(XX)
    }

    function VX(XX, RX) {
      return VX = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(XX, RX) {
        return XX.__proto__ = RX, XX
      }, VX(XX, RX)
    }

    function MX(XX, RX, CX) {
      return (RX = UX(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }

    function UX(XX) {
      var RX = function(XX, RX) {
        if ("object" != uX(XX) || !XX) return XX;
        var CX = XX[Symbol.toPrimitive];
        if (void 0 !== CX) {
          var fX = CX.call(XX, RX || "default");
          if ("object" != uX(fX)) return fX;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === RX ? String : Number)(XX)
      }(XX, "string");
      return "symbol" == uX(RX) ? RX : RX + ""
    }
    var FX = function(XX) {
      function RX(XX) {
        var CX;
        return function(XX, RX) {
          if (!(XX instanceof RX)) throw new TypeError("Cannot call a class as a function")
        }(this, RX), (CX = JX(this, RX, [XX])).state = {
          fontSize: "",
          letterSpacing: ""
        }, CX
      }
      return function(XX, RX) {
        if ("function" !== typeof RX && null !== RX) throw new TypeError("Super expression must either be null or a function");
        XX.prototype = Object.create(RX && RX.prototype, {
          constructor: {
            value: XX,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(XX, "prototype", {
          writable: !1
        }), RX && VX(XX, RX)
      }(RX, XX), CX = RX, AX = [{
        key: "renderTickItem",
        value: function(XX, RX, CX) {
          var aX = (0, iX.c)(RX.className, "recharts-cartesian-axis-tick-value");
          return fX.isValidElement(XX) ? fX.cloneElement(XX, zX(zX({}, RX), {}, {
            className: aX
          })) : nX()(XX) ? XX(zX(zX({}, RX), {}, {
            className: aX
          })) : fX.createElement(dX.c, jX({}, RX, {
            className: "recharts-cartesian-axis-tick-value"
          }), CX)
        }
      }], (aX = [{
        key: "shouldComponentUpdate",
        value: function(XX, RX) {
          var CX = XX.viewBox,
            fX = WX(XX, bX),
            aX = this.props,
            nX = aX.viewBox,
            AX = WX(aX, QX);
          return !(0, LX.b)(CX, nX) || !(0, LX.b)(fX, AX) || !(0, LX.b)(RX, this.state)
        }
      }, {
        key: "componentDidMount",
        value: function() {
          var XX = this.layerReference;
          if (XX) {
            var RX = XX.getElementsByClassName("recharts-cartesian-axis-tick-value")[0];
            RX && this.setState({
              fontSize: window.getComputedStyle(RX).fontSize,
              letterSpacing: window.getComputedStyle(RX).letterSpacing
            })
          }
        }
      }, {
        key: "getTickLineCoord",
        value: function(XX) {
          var RX, CX, fX, aX, nX, AX, oX = this.props,
            iX = oX.x,
            LX = oX.y,
            cX = oX.width,
            dX = oX.height,
            hX = oX.orientation,
            GX = oX.tickSize,
            NX = oX.mirror,
            eX = oX.tickMargin,
            bX = NX ? -1 : 1,
            QX = XX.tickSize || GX,
            TX = (0, PX.B)(XX.tickCoord) ? XX.tickCoord : XX.coordinate;
          switch (hX) {
            case "top":
              RX = CX = XX.coordinate, AX = (fX = (aX = LX + +!NX * dX) - bX * QX) - bX * eX, nX = TX;
              break;
            case "left":
              fX = aX = XX.coordinate, nX = (RX = (CX = iX + +!NX * cX) - bX * QX) - bX * eX, AX = TX;
              break;
            case "right":
              fX = aX = XX.coordinate, nX = (RX = (CX = iX + +NX * cX) + bX * QX) + bX * eX, AX = TX;
              break;
            default:
              RX = CX = XX.coordinate, AX = (fX = (aX = LX + +NX * dX) + bX * QX) + bX * eX, nX = TX
          }
          return {
            line: {
              x1: RX,
              y1: fX,
              x2: CX,
              y2: aX
            },
            Id: {
              x: nX,
              y: AX
            }
          }
        }
      }, {
        key: "getTickTextAnchor",
        value: function() {
          var XX, RX = this.props,
            CX = RX.orientation,
            fX = RX.mirror;
          switch (CX) {
            case "left":
              XX = fX ? "start" : "end";
              break;
            case "right":
              XX = fX ? "end" : "start";
              break;
            default:
              XX = "middle"
          }
          return XX
        }
      }, {
        key: "getTickVerticalAnchor",
        value: function() {
          var XX = this.props,
            RX = XX.orientation,
            CX = XX.mirror,
            fX = "end";
          switch (RX) {
            case "left":
            case "right":
              fX = "middle";
              break;
            case "top":
              fX = CX ? "start" : "end";
              break;
            default:
              fX = CX ? "end" : "start"
          }
          return fX
        }
      }, {
        key: "renderAxisLine",
        value: function() {
          var XX = this.props,
            RX = XX.x,
            CX = XX.y,
            aX = XX.width,
            nX = XX.height,
            AX = XX.orientation,
            LX = XX.mirror,
            cX = XX.axisLine,
            dX = zX(zX(zX({}, (0, NX.b)(this.props, !1)), (0, NX.b)(cX, !1)), {}, {
              fill: "none"
            });
          if ("top" === AX || "bottom" === AX) {
            var hX = +("top" === AX && !LX || "bottom" === AX && LX);
            dX = zX(zX({}, dX), {}, {
              x1: RX,
              y1: CX + hX * nX,
              x2: RX + aX,
              y2: CX + hX * nX
            })
          } else {
            var PX = +("left" === AX && !LX || "right" === AX && LX);
            dX = zX(zX({}, dX), {}, {
              x1: RX + PX * aX,
              y1: CX,
              x2: RX + PX * aX,
              y2: CX + nX
            })
          }
          return fX.createElement("line", jX({}, dX, {
            className: (0, iX.c)("recharts-cartesian-axis-line", oX()(cX, "className"))
          }))
        }
      }, {
        key: "renderTicks",
        value: function(XX, CX, aX) {
          var AX = this,
            LX = this.props,
            dX = LX.tickLine,
            hX = LX.stroke,
            PX = LX.Id,
            bX = LX.tickFormatter,
            QX = LX.unit,
            TX = (0, eX.e)(zX(zX({}, this.props), {}, {
              ticks: XX
            }), CX, aX),
            uX = this.getTickTextAnchor(),
            SX = this.getTickVerticalAnchor(),
            WX = (0, NX.b)(this.props, !1),
            ZX = (0, NX.b)(PX, !1),
            JX = zX(zX({}, WX), {}, {
              fill: "none"
            }, (0, NX.b)(dX, !1)),
            pX = TX.map((function(XX, CX) {
              var aX = AX.getTickLineCoord(XX),
                LX = aX.line,
                NX = aX.Id,
                eX = zX(zX(zX(zX({
                  textAnchor: uX,
                  verticalAnchor: SX
                }, WX), {}, {
                  stroke: "none",
                  fill: hX
                }, ZX), NX), {}, {
                  index: CX,
                  payload: XX,
                  visibleTicksCount: TX.length,
                  tickFormatter: bX
                });
              return fX.createElement(cX.c, jX({
                className: "recharts-cartesian-axis-tick",
                key: "tick-".concat(XX.value, "-").concat(XX.coordinate, "-").concat(XX.tickCoord)
              }, (0, GX.h)(AX.props, XX, CX)), dX && fX.createElement("line", jX({}, JX, LX, {
                className: (0, iX.c)("recharts-cartesian-axis-tick-line", oX()(dX, "className"))
              })), PX && RX.renderTickItem(PX, eX, "".concat(nX()(bX) ? bX(XX.value, CX) : XX.value).concat(QX || "")))
            }));
          return fX.createElement("g", {
            className: "recharts-cartesian-axis-ticks"
          }, pX)
        }
      }, {
        key: "render",
        value: function() {
          var XX = this,
            RX = this.props,
            CX = RX.axisLine,
            aX = RX.width,
            AX = RX.height,
            oX = RX.ticksGenerator,
            LX = RX.className;
          if (RX.hide) return null;
          var dX = this.props,
            PX = dX.ticks,
            GX = WX(dX, TX),
            NX = PX;
          return nX()(oX) && (NX = PX && PX.length > 0 ? oX(this.props) : oX(GX)), aX <= 0 || AX <= 0 || !NX || !NX.length ? null : fX.createElement(cX.c, {
            className: (0, iX.c)("recharts-cartesian-axis", LX),
            ref: function(RX) {
              XX.layerReference = RX
            }
          }, CX && this.renderAxisLine(), this.renderTicks(NX, this.state.fontSize, this.state.letterSpacing), hX.c.renderCallByParent(this.props))
        }
      }]) && ZX(CX.prototype, aX), AX && ZX(CX, AX), Object.defineProperty(CX, "prototype", {
        writable: !1
      }), CX;
      var CX, aX, AX
    }(fX.Component);
    MX(FX, "displayName", "CartesianAxis"), MX(FX, "defaultProps", {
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
      Id: !0,
      mirror: !1,
      minTickGap: 5,
      tickSize: 6,
      tickMargin: 2,
      interval: "preserveEnd"
    })
  },
  7333: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => MX
    });
    var fX = CX(58),
      aX = CX(6168),
      nX = CX.n(aX),
      AX = CX(6320),
      oX = CX(6082),
      iX = CX(6327),
      LX = CX(7043),
      cX = CX(7319),
      dX = CX(7315),
      hX = CX(7264),
      PX = ["x1", "y1", "x2", "y2", "key"],
      GX = ["offset"];

    function NX(XX) {
      return NX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, NX(XX)
    }

    function eX(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function bX(XX) {
      for (var RX = 1; RX < arguments.length; RX++) {
        var CX = null != arguments[RX] ? arguments[RX] : {};
        RX % 2 ? eX(Object(CX), !0).forEach((function(RX) {
          QX(XX, RX, CX[RX])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : eX(Object(CX)).forEach((function(RX) {
          Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
        }))
      }
      return XX
    }

    function QX(XX, RX, CX) {
      return (RX = function(XX) {
        var RX = function(XX, RX) {
          if ("object" != NX(XX) || !XX) return XX;
          var CX = XX[Symbol.toPrimitive];
          if (void 0 !== CX) {
            var fX = CX.call(XX, RX || "default");
            if ("object" != NX(fX)) return fX;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === RX ? String : Number)(XX)
        }(XX, "string");
        return "symbol" == NX(RX) ? RX : RX + ""
      }(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }

    function TX() {
      return TX = Object.assign ? Object.assign.bind() : function(XX) {
        for (var RX = 1; RX < arguments.length; RX++) {
          var CX = arguments[RX];
          for (var fX in CX) Object.prototype.hasOwnProperty.call(CX, fX) && (XX[fX] = CX[fX])
        }
        return XX
      }, TX.apply(this, arguments)
    }

    function uX(XX, RX) {
      if (null == XX) return {};
      var CX, fX, aX = function(XX, RX) {
        if (null == XX) return {};
        var CX = {};
        for (var fX in XX)
          if (Object.prototype.hasOwnProperty.call(XX, fX)) {
            if (RX.indexOf(fX) >= 0) continue;
            CX[fX] = XX[fX]
          } return CX
      }(XX, RX);
      if (Object.getOwnPropertySymbols) {
        var nX = Object.getOwnPropertySymbols(XX);
        for (fX = 0; fX < nX.length; fX++) CX = nX[fX], RX.indexOf(CX) >= 0 || Object.prototype.propertyIsEnumerable.call(XX, CX) && (aX[CX] = XX[CX])
      }
      return aX
    }
    var jX = function(XX) {
      var RX = XX.fill;
      if (!RX || "none" === RX) return null;
      var CX = XX.fillOpacity,
        aX = XX.x,
        nX = XX.y,
        AX = XX.width,
        oX = XX.height,
        iX = XX.ry;
      return fX.createElement("rect", {
        x: aX,
        y: nX,
        ry: iX,
        width: AX,
        height: oX,
        stroke: "none",
        fill: RX,
        fillOpacity: CX,
        className: "recharts-cartesian-grid-bg"
      })
    };

    function SX(XX, RX) {
      var CX;
      if (fX.isValidElement(XX)) CX = fX.cloneElement(XX, RX);
      else if (nX()(XX)) CX = XX(RX);
      else {
        var aX = RX.x1,
          AX = RX.y1,
          oX = RX.x2,
          LX = RX.y2,
          cX = RX.key,
          dX = uX(RX, PX),
          hX = (0, iX.b)(dX, !1),
          NX = (hX.offset, uX(hX, GX));
        CX = fX.createElement("line", TX({}, NX, {
          x1: aX,
          y1: AX,
          x2: oX,
          y2: LX,
          fill: "none",
          key: cX
        }))
      }
      return CX
    }

    function zX(XX) {
      var RX = XX.x,
        CX = XX.width,
        aX = XX.horizontal,
        nX = void 0 === aX || aX,
        AX = XX.horizontalPoints;
      if (!nX || !AX || !AX.length) return null;
      var oX = AX.map((function(fX, aX) {
        var AX = bX(bX({}, XX), {}, {
          x1: RX,
          y1: fX,
          x2: RX + CX,
          y2: fX,
          key: "line-".concat(aX),
          index: aX
        });
        return SX(nX, AX)
      }));
      return fX.createElement("g", {
        className: "recharts-cartesian-grid-horizontal"
      }, oX)
    }

    function WX(XX) {
      var RX = XX.y,
        CX = XX.height,
        aX = XX.vertical,
        nX = void 0 === aX || aX,
        AX = XX.verticalPoints;
      if (!nX || !AX || !AX.length) return null;
      var oX = AX.map((function(fX, aX) {
        var AX = bX(bX({}, XX), {}, {
          x1: fX,
          y1: RX,
          x2: fX,
          y2: RX + CX,
          key: "line-".concat(aX),
          index: aX
        });
        return SX(nX, AX)
      }));
      return fX.createElement("g", {
        className: "recharts-cartesian-grid-vertical"
      }, oX)
    }

    function ZX(XX) {
      var RX = XX.horizontalFill,
        CX = XX.fillOpacity,
        aX = XX.x,
        nX = XX.y,
        AX = XX.width,
        oX = XX.height,
        iX = XX.horizontalPoints,
        LX = XX.horizontal;
      if (!(void 0 === LX || LX) || !RX || !RX.length) return null;
      var cX = iX.map((function(XX) {
        return Math.round(XX + nX - nX)
      })).sort((function(XX, RX) {
        return XX - RX
      }));
      nX !== cX[0] && cX.unshift(0);
      var dX = cX.map((function(XX, iX) {
        var LX = !cX[iX + 1] ? nX + oX - XX : cX[iX + 1] - XX;
        if (LX <= 0) return null;
        var dX = iX % RX.length;
        return fX.createElement("rect", {
          key: "react-".concat(iX),
          y: XX,
          x: aX,
          height: LX,
          width: AX,
          stroke: "none",
          fill: RX[dX],
          fillOpacity: CX,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return fX.createElement("g", {
        className: "recharts-cartesian-gridstripes-horizontal"
      }, dX)
    }

    function JX(XX) {
      var RX = XX.vertical,
        CX = void 0 === RX || RX,
        aX = XX.verticalFill,
        nX = XX.fillOpacity,
        AX = XX.x,
        oX = XX.y,
        iX = XX.width,
        LX = XX.height,
        cX = XX.verticalPoints;
      if (!CX || !aX || !aX.length) return null;
      var dX = cX.map((function(XX) {
        return Math.round(XX + AX - AX)
      })).sort((function(XX, RX) {
        return XX - RX
      }));
      AX !== dX[0] && dX.unshift(0);
      var hX = dX.map((function(XX, RX) {
        var CX = !dX[RX + 1] ? AX + iX - XX : dX[RX + 1] - XX;
        if (CX <= 0) return null;
        var cX = RX % aX.length;
        return fX.createElement("rect", {
          key: "react-".concat(RX),
          x: XX,
          y: oX,
          width: CX,
          height: LX,
          stroke: "none",
          fill: aX[cX],
          fillOpacity: nX,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return fX.createElement("g", {
        className: "recharts-cartesian-gridstripes-vertical"
      }, hX)
    }
    var pX = function(XX, RX) {
        var CX = XX.xAxis,
          fX = XX.width,
          aX = XX.height,
          nX = XX.offset;
        return (0, LX.A)((0, cX.e)(bX(bX(bX({}, dX.c.defaultProps), CX), {}, {
          ticks: (0, LX.R)(CX, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: fX,
            height: aX
          }
        })), nX.left, nX.left + nX.width, RX)
      },
      BX = function(XX, RX) {
        var CX = XX.yAxis,
          fX = XX.width,
          aX = XX.height,
          nX = XX.offset;
        return (0, LX.A)((0, cX.e)(bX(bX(bX({}, dX.c.defaultProps), CX), {}, {
          ticks: (0, LX.R)(CX, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: fX,
            height: aX
          }
        })), nX.top, nX.top + nX.height, RX)
      },
      VX = {
        horizontal: !0,
        vertical: !0,
        horizontalPoints: [],
        verticalPoints: [],
        stroke: "#ccc",
        fill: "none",
        verticalFill: [],
        horizontalFill: []
      };

    function MX(XX) {
      var RX, CX, aX, iX, LX, cX, dX = (0, hX.j)(),
        PX = (0, hX.i)(),
        GX = (0, hX.n)(),
        eX = bX(bX({}, XX), {}, {
          stroke: null !== (RX = XX.stroke) && void 0 !== RX ? RX : VX.stroke,
          fill: null !== (CX = XX.fill) && void 0 !== CX ? CX : VX.fill,
          horizontal: null !== (aX = XX.horizontal) && void 0 !== aX ? aX : VX.horizontal,
          horizontalFill: null !== (iX = XX.horizontalFill) && void 0 !== iX ? iX : VX.horizontalFill,
          vertical: null !== (LX = XX.vertical) && void 0 !== LX ? LX : VX.vertical,
          verticalFill: null !== (cX = XX.verticalFill) && void 0 !== cX ? cX : VX.verticalFill,
          x: (0, oX.B)(XX.x) ? XX.x : GX.left,
          y: (0, oX.B)(XX.y) ? XX.y : GX.top,
          width: (0, oX.B)(XX.width) ? XX.width : GX.width,
          height: (0, oX.B)(XX.height) ? XX.height : GX.height
        }),
        QX = eX.x,
        uX = eX.y,
        SX = eX.width,
        MX = eX.height,
        UX = eX.syncWithTicks,
        FX = eX.horizontalValues,
        xX = eX.verticalValues,
        yX = (0, hX.e)(),
        kX = (0, hX.u)();
      if (!(0, oX.B)(SX) || SX <= 0 || !(0, oX.B)(MX) || MX <= 0 || !(0, oX.B)(QX) || QX !== +QX || !(0, oX.B)(uX) || uX !== +uX) return null;
      var mX = eX.verticalCoordinatesGenerator || pX,
        vX = eX.horizontalCoordinatesGenerator || BX,
        KX = eX.horizontalPoints,
        qX = eX.verticalPoints;
      if ((!KX || !KX.length) && nX()(vX)) {
        var lX = FX && FX.length,
          YX = vX({
            yAxis: kX ? bX(bX({}, kX), {}, {
              ticks: lX ? FX : kX.ticks
            }) : void 0,
            width: dX,
            height: PX,
            offset: GX
          }, !!lX || UX);
        (0, AX.c)(Array.isArray(YX), "horizontalCoordinatesGenerator should return Array but instead it returned [".concat(NX(YX), "]")), Array.isArray(YX) && (KX = YX)
      }
      if ((!qX || !qX.length) && nX()(mX)) {
        var DX = xX && xX.length,
          IX = mX({
            xAxis: yX ? bX(bX({}, yX), {}, {
              ticks: DX ? xX : yX.ticks
            }) : void 0,
            width: dX,
            height: PX,
            offset: GX
          }, !!DX || UX);
        (0, AX.c)(Array.isArray(IX), "verticalCoordinatesGenerator should return Array but instead it returned [".concat(NX(IX), "]")), Array.isArray(IX) && (qX = IX)
      }
      return fX.createElement("g", {
        className: "recharts-cartesian-grid"
      }, fX.createElement(jX, {
        fill: eX.fill,
        fillOpacity: eX.fillOpacity,
        x: eX.x,
        y: eX.y,
        width: eX.width,
        height: eX.height,
        ry: eX.ry
      }), fX.createElement(zX, TX({}, eX, {
        offset: GX,
        horizontalPoints: KX,
        xAxis: yX,
        yAxis: kX
      })), fX.createElement(WX, TX({}, eX, {
        offset: GX,
        verticalPoints: qX,
        xAxis: yX,
        yAxis: kX
      })), fX.createElement(ZX, TX({}, eX, {
        horizontalPoints: KX
      })), fX.createElement(JX, TX({}, eX, {
        verticalPoints: qX
      })))
    }
    MX.displayName = "CartesianGrid"
  },
  7117: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => uX
    });
    var fX = CX(58),
      aX = CX(6868),
      nX = CX(6880),
      AX = CX(6327),
      oX = ["offset", "layout", "width", "dataKey", "data", "dataPointFormatter", "xAxis", "yAxis"];

    function iX(XX) {
      return iX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, iX(XX)
    }

    function LX() {
      return LX = Object.assign ? Object.assign.bind() : function(XX) {
        for (var RX = 1; RX < arguments.length; RX++) {
          var CX = arguments[RX];
          for (var fX in CX) Object.prototype.hasOwnProperty.call(CX, fX) && (XX[fX] = CX[fX])
        }
        return XX
      }, LX.apply(this, arguments)
    }

    function cX(XX, RX) {
      return function(XX) {
        if (Array.isArray(XX)) return XX
      }(XX) || function(XX, RX) {
        var CX = null == XX ? null : "undefined" != typeof Symbol && XX[Symbol.iterator] || XX["@@iterator"];
        if (null != CX) {
          var fX, aX, nX, AX, oX = [],
            iX = !0,
            LX = !1;
          try {
            if (nX = (CX = CX.call(XX)).next, 0 === RX) {
              if (Object(CX) !== CX) return;
              iX = !1
            } else
              for (; !(iX = (fX = nX.call(CX)).done) && (oX.push(fX.value), oX.length !== RX); iX = !0);
          } catch (XX) {
            LX = !0, aX = XX
          } finally {
            try {
              if (!iX && null != CX.return && (AX = CX.return(), Object(AX) !== AX)) return
            } finally {
              if (LX) throw aX
            }
          }
          return oX
        }
      }(XX, RX) || function(XX, RX) {
        if (!XX) return;
        if ("string" === typeof XX) return dX(XX, RX);
        var CX = Object.prototype.toString.call(XX).slice(8, -1);
        "Object" === CX && XX.constructor && (CX = XX.constructor.name);
        if ("Map" === CX || "Set" === CX) return Array.from(XX);
        if ("Arguments" === CX || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(CX)) return dX(XX, RX)
      }(XX, RX) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function dX(XX, RX) {
      (null == RX || RX > XX.length) && (RX = XX.length);
      for (var CX = 0, fX = new Array(RX); CX < RX; CX++) fX[CX] = XX[CX];
      return fX
    }

    function hX(XX, RX) {
      if (null == XX) return {};
      var CX, fX, aX = function(XX, RX) {
        if (null == XX) return {};
        var CX = {};
        for (var fX in XX)
          if (Object.prototype.hasOwnProperty.call(XX, fX)) {
            if (RX.indexOf(fX) >= 0) continue;
            CX[fX] = XX[fX]
          } return CX
      }(XX, RX);
      if (Object.getOwnPropertySymbols) {
        var nX = Object.getOwnPropertySymbols(XX);
        for (fX = 0; fX < nX.length; fX++) CX = nX[fX], RX.indexOf(CX) >= 0 || Object.prototype.propertyIsEnumerable.call(XX, CX) && (aX[CX] = XX[CX])
      }
      return aX
    }

    function PX(XX, RX) {
      for (var CX = 0; CX < RX.length; CX++) {
        var fX = RX[CX];
        fX.enumerable = fX.enumerable || !1, fX.configurable = !0, "value" in fX && (fX.writable = !0), Object.defineProperty(XX, TX(fX.key), fX)
      }
    }

    function GX(XX, RX, CX) {
      return RX = eX(RX),
        function(XX, RX) {
          if (RX && ("object" === iX(RX) || "function" === typeof RX)) return RX;
          if (void 0 !== RX) throw new TypeError("Derived constructors may only return object or undefined");
          return function(XX) {
            if (void 0 === XX) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return XX
          }(XX)
        }(XX, NX() ? Reflect.construct(RX, CX || [], eX(XX).constructor) : RX.apply(XX, CX))
    }

    function NX() {
      try {
        var XX = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (XX) {}
      return (NX = function() {
        return !!XX
      })()
    }

    function eX(XX) {
      return eX = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(XX) {
        return XX.__proto__ || Object.getPrototypeOf(XX)
      }, eX(XX)
    }

    function bX(XX, RX) {
      return bX = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(XX, RX) {
        return XX.__proto__ = RX, XX
      }, bX(XX, RX)
    }

    function QX(XX, RX, CX) {
      return (RX = TX(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }

    function TX(XX) {
      var RX = function(XX, RX) {
        if ("object" != iX(XX) || !XX) return XX;
        var CX = XX[Symbol.toPrimitive];
        if (void 0 !== CX) {
          var fX = CX.call(XX, RX || "default");
          if ("object" != iX(fX)) return fX;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === RX ? String : Number)(XX)
      }(XX, "string");
      return "symbol" == iX(RX) ? RX : RX + ""
    }
    var uX = function(XX) {
      function RX() {
        return function(XX, RX) {
          if (!(XX instanceof RX)) throw new TypeError("Cannot call a class as a function")
        }(this, RX), GX(this, RX, arguments)
      }
      return function(XX, RX) {
        if ("function" !== typeof RX && null !== RX) throw new TypeError("Super expression must either be null or a function");
        XX.prototype = Object.create(RX && RX.prototype, {
          constructor: {
            value: XX,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(XX, "prototype", {
          writable: !1
        }), RX && bX(XX, RX)
      }(RX, XX), CX = RX, (iX = [{
        key: "render",
        value: function() {
          var XX = this.props,
            RX = XX.offset,
            CX = XX.layout,
            iX = XX.width,
            dX = XX.dataKey,
            PX = XX.data,
            GX = XX.dataPointFormatter,
            NX = XX.xAxis,
            eX = XX.yAxis,
            bX = hX(XX, oX),
            QX = (0, AX.b)(bX, !1);
          "x" === this.props.direction && "number" !== NX.type && (0, aX.d)(!1);
          var TX = PX.map((function(XX) {
            var aX = GX(XX, dX),
              AX = aX.x,
              oX = aX.y,
              hX = aX.value,
              PX = aX.errorVal;
            if (!PX) return null;
            var bX, TX, uX = [];
            if (Array.isArray(PX)) {
              var jX = cX(PX, 2);
              bX = jX[0], TX = jX[1]
            } else bX = TX = PX;
            if ("vertical" === CX) {
              var SX = NX.scale,
                zX = oX + RX,
                WX = zX + iX,
                ZX = zX - iX,
                JX = SX(hX - bX),
                pX = SX(hX + TX);
              uX.push({
                x1: pX,
                y1: WX,
                x2: pX,
                y2: ZX
              }), uX.push({
                x1: JX,
                y1: zX,
                x2: pX,
                y2: zX
              }), uX.push({
                x1: JX,
                y1: WX,
                x2: JX,
                y2: ZX
              })
            } else if ("horizontal" === CX) {
              var BX = eX.scale,
                VX = AX + RX,
                MX = VX - iX,
                UX = VX + iX,
                FX = BX(hX - bX),
                xX = BX(hX + TX);
              uX.push({
                x1: MX,
                y1: xX,
                x2: UX,
                y2: xX
              }), uX.push({
                x1: VX,
                y1: FX,
                x2: VX,
                y2: xX
              }), uX.push({
                x1: MX,
                y1: FX,
                x2: UX,
                y2: FX
              })
            }
            return fX.createElement(nX.c, LX({
              className: "recharts-errorBar",
              key: "bar-".concat(uX.map((function(XX) {
                return "".concat(XX.x1, "-").concat(XX.x2, "-").concat(XX.y1, "-").concat(XX.y2)
              })))
            }, QX), uX.map((function(XX) {
              return fX.createElement("line", LX({}, XX, {
                key: "line-".concat(XX.x1, "-").concat(XX.x2, "-").concat(XX.y1, "-").concat(XX.y2)
              }))
            })))
          }));
          return fX.createElement(nX.c, {
            className: "recharts-errorBars"
          }, TX)
        }
      }]) && PX(CX.prototype, iX), dX && PX(CX, dX), Object.defineProperty(CX, "prototype", {
        writable: !1
      }), CX;
      var CX, iX, dX
    }(fX.Component);
    QX(uX, "defaultProps", {
      stroke: "black",
      strokeWidth: 1.5,
      width: 5,
      offset: 0,
      layout: "horizontal"
    }), QX(uX, "displayName", "ErrorBar")
  },
  7300: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => vX
    });
    var fX = CX(58),
      aX = CX(7027),
      nX = CX(6168),
      AX = CX.n(nX),
      oX = CX(6317),
      iX = CX.n(oX),
      LX = CX(7109),
      cX = CX.n(LX),
      dX = CX(5985),
      hX = CX(7289),
      PX = CX(7015),
      GX = CX(6880),
      NX = CX(7204),
      eX = CX(7117),
      bX = CX(6082),
      QX = CX(6327),
      TX = CX(6889),
      uX = CX(7043),
      jX = ["type", "layout", "connectNulls", "ref"],
      SX = ["key"];

    function zX(XX) {
      return zX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, zX(XX)
    }

    function WX(XX, RX) {
      if (null == XX) return {};
      var CX, fX, aX = function(XX, RX) {
        if (null == XX) return {};
        var CX = {};
        for (var fX in XX)
          if (Object.prototype.hasOwnProperty.call(XX, fX)) {
            if (RX.indexOf(fX) >= 0) continue;
            CX[fX] = XX[fX]
          } return CX
      }(XX, RX);
      if (Object.getOwnPropertySymbols) {
        var nX = Object.getOwnPropertySymbols(XX);
        for (fX = 0; fX < nX.length; fX++) CX = nX[fX], RX.indexOf(CX) >= 0 || Object.prototype.propertyIsEnumerable.call(XX, CX) && (aX[CX] = XX[CX])
      }
      return aX
    }

    function ZX() {
      return ZX = Object.assign ? Object.assign.bind() : function(XX) {
        for (var RX = 1; RX < arguments.length; RX++) {
          var CX = arguments[RX];
          for (var fX in CX) Object.prototype.hasOwnProperty.call(CX, fX) && (XX[fX] = CX[fX])
        }
        return XX
      }, ZX.apply(this, arguments)
    }

    function JX(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function pX(XX) {
      for (var RX = 1; RX < arguments.length; RX++) {
        var CX = null != arguments[RX] ? arguments[RX] : {};
        RX % 2 ? JX(Object(CX), !0).forEach((function(RX) {
          kX(XX, RX, CX[RX])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : JX(Object(CX)).forEach((function(RX) {
          Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
        }))
      }
      return XX
    }

    function BX(XX) {
      return function(XX) {
        if (Array.isArray(XX)) return VX(XX)
      }(XX) || function(XX) {
        if ("undefined" !== typeof Symbol && null != XX[Symbol.iterator] || null != XX["@@iterator"]) return Array.from(XX)
      }(XX) || function(XX, RX) {
        if (!XX) return;
        if ("string" === typeof XX) return VX(XX, RX);
        var CX = Object.prototype.toString.call(XX).slice(8, -1);
        "Object" === CX && XX.constructor && (CX = XX.constructor.name);
        if ("Map" === CX || "Set" === CX) return Array.from(XX);
        if ("Arguments" === CX || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(CX)) return VX(XX, RX)
      }(XX) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function VX(XX, RX) {
      (null == RX || RX > XX.length) && (RX = XX.length);
      for (var CX = 0, fX = new Array(RX); CX < RX; CX++) fX[CX] = XX[CX];
      return fX
    }

    function MX(XX, RX) {
      for (var CX = 0; CX < RX.length; CX++) {
        var fX = RX[CX];
        fX.enumerable = fX.enumerable || !1, fX.configurable = !0, "value" in fX && (fX.writable = !0), Object.defineProperty(XX, mX(fX.key), fX)
      }
    }

    function UX(XX, RX, CX) {
      return RX = xX(RX),
        function(XX, RX) {
          if (RX && ("object" === zX(RX) || "function" === typeof RX)) return RX;
          if (void 0 !== RX) throw new TypeError("Derived constructors may only return object or undefined");
          return function(XX) {
            if (void 0 === XX) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return XX
          }(XX)
        }(XX, FX() ? Reflect.construct(RX, CX || [], xX(XX).constructor) : RX.apply(XX, CX))
    }

    function FX() {
      try {
        var XX = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (XX) {}
      return (FX = function() {
        return !!XX
      })()
    }

    function xX(XX) {
      return xX = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(XX) {
        return XX.__proto__ || Object.getPrototypeOf(XX)
      }, xX(XX)
    }

    function yX(XX, RX) {
      return yX = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(XX, RX) {
        return XX.__proto__ = RX, XX
      }, yX(XX, RX)
    }

    function kX(XX, RX, CX) {
      return (RX = mX(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }

    function mX(XX) {
      var RX = function(XX, RX) {
        if ("object" != zX(XX) || !XX) return XX;
        var CX = XX[Symbol.toPrimitive];
        if (void 0 !== CX) {
          var fX = CX.call(XX, RX || "default");
          if ("object" != zX(fX)) return fX;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === RX ? String : Number)(XX)
      }(XX, "string");
      return "symbol" == zX(RX) ? RX : RX + ""
    }
    var vX = function(XX) {
      function RX() {
        var XX;
        ! function(XX, RX) {
          if (!(XX instanceof RX)) throw new TypeError("Cannot call a class as a function")
        }(this, RX);
        for (var CX = arguments.length, fX = new Array(CX), aX = 0; aX < CX; aX++) fX[aX] = arguments[aX];
        return kX(XX = UX(this, RX, [].concat(fX)), "state", {
          isAnimationFinished: !0,
          totalLength: 0
        }), kX(XX, "generateSimpleStrokeDasharray", (function(XX, RX) {
          return "".concat(RX, "px ").concat(XX - RX, "px")
        })), kX(XX, "getStrokeDasharray", (function(CX, fX, aX) {
          var nX = aX.reduce((function(XX, RX) {
            return XX + RX
          }));
          if (!nX) return XX.generateSimpleStrokeDasharray(fX, CX);
          for (var AX = Math.floor(CX / nX), oX = CX % nX, iX = fX - CX, LX = [], cX = 0, dX = 0; cX < aX.length; dX += aX[cX], ++cX)
            if (dX + aX[cX] > oX) {
              LX = [].concat(BX(aX.slice(0, cX)), [oX - dX]);
              break
            } var hX = LX.length % 2 === 0 ? [0, iX] : [iX];
          return [].concat(BX(RX.repeat(aX, AX)), BX(LX), hX).map((function(XX) {
            return "".concat(XX, "px")
          })).join(", ")
        })), kX(XX, "id", (0, bX.J)("recharts-line-")), kX(XX, "pathRef", (function(RX) {
          XX.mainCurve = RX
        })), kX(XX, "handleAnimationEnd", (function() {
          XX.setState({
            isAnimationFinished: !0
          }), XX.props.onAnimationEnd && XX.props.onAnimationEnd()
        })), kX(XX, "handleAnimationStart", (function() {
          XX.setState({
            isAnimationFinished: !1
          }), XX.props.onAnimationStart && XX.props.onAnimationStart()
        })), XX
      }
      return function(XX, RX) {
        if ("function" !== typeof RX && null !== RX) throw new TypeError("Super expression must either be null or a function");
        XX.prototype = Object.create(RX && RX.prototype, {
          constructor: {
            value: XX,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(XX, "prototype", {
          writable: !1
        }), RX && yX(XX, RX)
      }(RX, XX), CX = RX, nX = [{
        key: "componentDidMount",
        value: function() {
          if (this.props.isAnimationActive) {
            var XX = this.getTotalLength();
            this.setState({
              totalLength: XX
            })
          }
        }
      }, {
        key: "componentDidUpdate",
        value: function() {
          if (this.props.isAnimationActive) {
            var XX = this.getTotalLength();
            XX !== this.state.totalLength && this.setState({
              totalLength: XX
            })
          }
        }
      }, {
        key: "getTotalLength",
        value: function() {
          var XX = this.mainCurve;
          try {
            return XX && XX.getTotalLength && XX.getTotalLength() || 0
          } catch (RX) {
            return 0
          }
        }
      }, {
        key: "renderErrorBar",
        value: function(XX, RX) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var CX = this.props,
            aX = CX.points,
            nX = CX.xAxis,
            AX = CX.yAxis,
            oX = CX.layout,
            iX = CX.children,
            LX = (0, QX.d)(iX, eX.b);
          if (!LX) return null;
          var cX = function(XX, RX) {
              return {
                x: XX.x,
                y: XX.y,
                value: XX.value,
                errorVal: (0, uX.X)(XX.payload, RX)
              }
            },
            dX = {
              clipPath: XX ? "url(#clipPath-".concat(RX, ")") : null
            };
          return fX.createElement(GX.c, dX, LX.map((function(XX) {
            return fX.cloneElement(XX, {
              key: "bar-".concat(XX.props.dataKey),
              data: aX,
              xAxis: nX,
              yAxis: AX,
              layout: oX,
              dataPointFormatter: cX
            })
          })))
        }
      }, {
        key: "renderDots",
        value: function(XX, CX, aX) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var nX = this.props,
            AX = nX.dot,
            oX = nX.points,
            iX = nX.dataKey,
            LX = (0, QX.b)(this.props, !1),
            cX = (0, QX.b)(AX, !0),
            dX = oX.map((function(XX, CX) {
              var fX = pX(pX(pX({
                key: "dot-".concat(CX),
                r: 3
              }, LX), cX), {}, {
                index: CX,
                cx: XX.x,
                cy: XX.y,
                value: XX.value,
                dataKey: iX,
                payload: XX.payload,
                points: oX
              });
              return RX.renderDotItem(AX, fX)
            })),
            hX = {
              clipPath: XX ? "url(#clipPath-".concat(CX ? "" : "dots-").concat(aX, ")") : null
            };
          return fX.createElement(GX.c, ZX({
            className: "recharts-line-dots",
            key: "dots"
          }, hX), dX)
        }
      }, {
        key: "renderCurveStatically",
        value: function(XX, RX, CX, aX) {
          var nX = this.props,
            AX = nX.type,
            oX = nX.layout,
            iX = nX.connectNulls,
            LX = (nX.ref, WX(nX, jX)),
            cX = pX(pX(pX({}, (0, QX.b)(LX, !0)), {}, {
              fill: "none",
              className: "recharts-line-curve",
              clipPath: RX ? "url(#clipPath-".concat(CX, ")") : null,
              points: XX
            }, aX), {}, {
              type: AX,
              layout: oX,
              connectNulls: iX
            });
          return fX.createElement(hX.c, ZX({}, cX, {
            pathRef: this.pathRef
          }))
        }
      }, {
        key: "renderCurveWithAnimation",
        value: function(XX, RX) {
          var CX = this,
            nX = this.props,
            AX = nX.points,
            oX = nX.strokeDasharray,
            iX = nX.isAnimationActive,
            LX = nX.animationBegin,
            cX = nX.animationDuration,
            dX = nX.animationEasing,
            hX = nX.animationId,
            PX = nX.animateNewValues,
            GX = nX.width,
            NX = nX.height,
            eX = this.state,
            QX = eX.prevPoints,
            TX = eX.totalLength;
          return fX.createElement(aX.c, {
            xd: LX,
            duration: cX,
            isActive: iX,
            easing: dX,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "line-".concat(hX),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(fX) {
            var aX = fX.t;
            if (QX) {
              var nX = QX.length / AX.length,
                iX = AX.map((function(XX, RX) {
                  var CX = Math.floor(RX * nX);
                  if (QX[CX]) {
                    var fX = QX[CX],
                      AX = (0, bX.w)(fX.x, XX.x),
                      oX = (0, bX.w)(fX.y, XX.y);
                    return pX(pX({}, XX), {}, {
                      x: AX(aX),
                      y: oX(aX)
                    })
                  }
                  if (PX) {
                    var iX = (0, bX.w)(2 * GX, XX.x),
                      LX = (0, bX.w)(NX / 2, XX.y);
                    return pX(pX({}, XX), {}, {
                      x: iX(aX),
                      y: LX(aX)
                    })
                  }
                  return pX(pX({}, XX), {}, {
                    x: XX.x,
                    y: XX.y
                  })
                }));
              return CX.renderCurveStatically(iX, XX, RX)
            }
            var LX, cX = (0, bX.w)(0, TX)(aX);
            if (oX) {
              var dX = "".concat(oX).split(/[,\s]+/gim).map((function(XX) {
                return parseFloat(XX)
              }));
              LX = CX.getStrokeDasharray(cX, TX, dX)
            } else LX = CX.generateSimpleStrokeDasharray(TX, cX);
            return CX.renderCurveStatically(AX, XX, RX, {
              strokeDasharray: LX
            })
          }))
        }
      }, {
        key: "renderCurve",
        value: function(XX, RX) {
          var CX = this.props,
            fX = CX.points,
            aX = CX.isAnimationActive,
            nX = this.state,
            AX = nX.prevPoints,
            oX = nX.totalLength;
          return aX && fX && fX.length && (!AX && oX > 0 || !cX()(AX, fX)) ? this.renderCurveWithAnimation(XX, RX) : this.renderCurveStatically(fX, XX, RX)
        }
      }, {
        key: "render",
        value: function() {
          var XX, RX = this.props,
            CX = RX.hide,
            aX = RX.dot,
            nX = RX.points,
            AX = RX.className,
            oX = RX.xAxis,
            LX = RX.yAxis,
            cX = RX.top,
            hX = RX.left,
            PX = RX.width,
            eX = RX.height,
            bX = RX.isAnimationActive,
            TX = RX.id;
          if (CX || !nX || !nX.length) return null;
          var uX = this.state.isAnimationFinished,
            jX = 1 === nX.length,
            SX = (0, dX.c)("recharts-line", AX),
            zX = oX && oX.allowDataOverflow,
            WX = LX && LX.allowDataOverflow,
            ZX = zX || WX,
            JX = iX()(TX) ? this.id : TX,
            pX = null !== (XX = (0, QX.b)(aX, !1)) && void 0 !== XX ? XX : {
              r: 3,
              strokeWidth: 2
            },
            BX = pX.r,
            VX = void 0 === BX ? 3 : BX,
            MX = pX.strokeWidth,
            UX = void 0 === MX ? 2 : MX,
            FX = ((0, QX.s)(aX) ? aX : {}).clipDot,
            xX = void 0 === FX || FX,
            yX = 2 * VX + UX;
          return fX.createElement(GX.c, {
            className: SX
          }, zX || WX ? fX.createElement("defs", null, fX.createElement("clipPath", {
            id: "clipPath-".concat(JX)
          }, fX.createElement("rect", {
            x: zX ? hX : hX - PX / 2,
            y: WX ? cX : cX - eX / 2,
            width: zX ? PX : 2 * PX,
            height: WX ? eX : 2 * eX
          })), !xX && fX.createElement("clipPath", {
            id: "clipPath-dots-".concat(JX)
          }, fX.createElement("rect", {
            x: hX - yX / 2,
            y: cX - yX / 2,
            width: PX + yX,
            height: eX + yX
          }))) : null, !jX && this.renderCurve(ZX, JX), this.renderErrorBar(ZX, JX), (jX || aX) && this.renderDots(ZX, xX, JX), (!bX || uX) && NX.e.renderCallByParent(this.props, nX))
        }
      }], oX = [{
        key: "getDerivedStateFromProps",
        value: function(XX, RX) {
          return XX.animationId !== RX.prevAnimationId ? {
            prevAnimationId: XX.animationId,
            curPoints: XX.points,
            prevPoints: RX.curPoints
          } : XX.points !== RX.curPoints ? {
            curPoints: XX.points
          } : null
        }
      }, {
        key: "repeat",
        value: function(XX, RX) {
          for (var CX = XX.length % 2 !== 0 ? [].concat(BX(XX), [0]) : XX, fX = [], aX = 0; aX < RX; ++aX) fX = [].concat(BX(fX), BX(CX));
          return fX
        }
      }, {
        key: "renderDotItem",
        value: function(XX, RX) {
          var CX;
          if (fX.isValidElement(XX)) CX = fX.cloneElement(XX, RX);
          else if (AX()(XX)) CX = XX(RX);
          else {
            var aX = RX.key,
              nX = WX(RX, SX),
              oX = (0, dX.c)("recharts-line-dot", "boolean" !== typeof XX ? XX.className : "");
            CX = fX.createElement(PX.e, ZX({
              key: aX
            }, nX, {
              className: oX
            }))
          }
          return CX
        }
      }], nX && MX(CX.prototype, nX), oX && MX(CX, oX), Object.defineProperty(CX, "prototype", {
        writable: !1
      }), CX;
      var CX, nX, oX
    }(fX.PureComponent);
    kX(vX, "displayName", "Line"), kX(vX, "defaultProps", {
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
      isAnimationActive: !TX.e.isSsr,
      animateNewValues: !0,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease",
      hide: !1,
      label: !1
    }), kX(vX, "getComposedData", (function(XX) {
      var RX = XX.props,
        CX = XX.xAxis,
        fX = XX.yAxis,
        aX = XX.xAxisTicks,
        nX = XX.yAxisTicks,
        AX = XX.dataKey,
        oX = XX.bandSize,
        LX = XX.displayedData,
        cX = XX.offset,
        dX = RX.layout;
      return pX({
        points: LX.map((function(XX, RX) {
          var LX = (0, uX.X)(XX, AX);
          return "horizontal" === dX ? {
            x: (0, uX.y)({
              axis: CX,
              ticks: aX,
              bandSize: oX,
              entry: XX,
              index: RX
            }),
            y: iX()(LX) ? null : fX.scale(LX),
            value: LX,
            payload: XX
          } : {
            x: iX()(LX) ? null : CX.scale(LX),
            y: (0, uX.y)({
              axis: fX,
              ticks: nX,
              bandSize: oX,
              entry: XX,
              index: RX
            }),
            value: LX,
            payload: XX
          }
        })),
        layout: dX
      }, cX)
    }))
  },
  7247: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => UX
    });
    var fX = CX(58),
      aX = CX(6168),
      nX = CX.n(aX),
      AX = CX(7253),
      oX = CX.n(AX),
      iX = CX(5985),
      LX = CX(6880),
      cX = CX(7140),
      dX = CX(7154),
      hX = CX(6082),
      PX = CX(7162),
      GX = CX(6320),
      NX = CX(6327),
      eX = CX(7264);

    function bX(XX) {
      return bX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, bX(XX)
    }

    function QX(XX, RX) {
      for (var CX = 0; CX < RX.length; CX++) {
        var fX = RX[CX];
        fX.enumerable = fX.enumerable || !1, fX.configurable = !0, "value" in fX && (fX.writable = !0), Object.defineProperty(XX, JX(fX.key), fX)
      }
    }

    function TX(XX, RX, CX) {
      return RX = jX(RX),
        function(XX, RX) {
          if (RX && ("object" === bX(RX) || "function" === typeof RX)) return RX;
          if (void 0 !== RX) throw new TypeError("Derived constructors may only return object or undefined");
          return function(XX) {
            if (void 0 === XX) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return XX
          }(XX)
        }(XX, uX() ? Reflect.construct(RX, CX || [], jX(XX).constructor) : RX.apply(XX, CX))
    }

    function uX() {
      try {
        var XX = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (XX) {}
      return (uX = function() {
        return !!XX
      })()
    }

    function jX(XX) {
      return jX = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(XX) {
        return XX.__proto__ || Object.getPrototypeOf(XX)
      }, jX(XX)
    }

    function SX(XX, RX) {
      return SX = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(XX, RX) {
        return XX.__proto__ = RX, XX
      }, SX(XX, RX)
    }

    function zX(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function WX(XX) {
      for (var RX = 1; RX < arguments.length; RX++) {
        var CX = null != arguments[RX] ? arguments[RX] : {};
        RX % 2 ? zX(Object(CX), !0).forEach((function(RX) {
          ZX(XX, RX, CX[RX])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : zX(Object(CX)).forEach((function(RX) {
          Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
        }))
      }
      return XX
    }

    function ZX(XX, RX, CX) {
      return (RX = JX(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }

    function JX(XX) {
      var RX = function(XX, RX) {
        if ("object" != bX(XX) || !XX) return XX;
        var CX = XX[Symbol.toPrimitive];
        if (void 0 !== CX) {
          var fX = CX.call(XX, RX || "default");
          if ("object" != bX(fX)) return fX;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === RX ? String : Number)(XX)
      }(XX, "string");
      return "symbol" == bX(RX) ? RX : RX + ""
    }

    function pX(XX, RX) {
      return function(XX) {
        if (Array.isArray(XX)) return XX
      }(XX) || function(XX, RX) {
        var CX = null == XX ? null : "undefined" != typeof Symbol && XX[Symbol.iterator] || XX["@@iterator"];
        if (null != CX) {
          var fX, aX, nX, AX, oX = [],
            iX = !0,
            LX = !1;
          try {
            if (nX = (CX = CX.call(XX)).next, 0 === RX) {
              if (Object(CX) !== CX) return;
              iX = !1
            } else
              for (; !(iX = (fX = nX.call(CX)).done) && (oX.push(fX.value), oX.length !== RX); iX = !0);
          } catch (XX) {
            LX = !0, aX = XX
          } finally {
            try {
              if (!iX && null != CX.return && (AX = CX.return(), Object(AX) !== AX)) return
            } finally {
              if (LX) throw aX
            }
          }
          return oX
        }
      }(XX, RX) || function(XX, RX) {
        if (!XX) return;
        if ("string" === typeof XX) return BX(XX, RX);
        var CX = Object.prototype.toString.call(XX).slice(8, -1);
        "Object" === CX && XX.constructor && (CX = XX.constructor.name);
        if ("Map" === CX || "Set" === CX) return Array.from(XX);
        if ("Arguments" === CX || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(CX)) return BX(XX, RX)
      }(XX, RX) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function BX(XX, RX) {
      (null == RX || RX > XX.length) && (RX = XX.length);
      for (var CX = 0, fX = new Array(RX); CX < RX; CX++) fX[CX] = XX[CX];
      return fX
    }

    function VX() {
      return VX = Object.assign ? Object.assign.bind() : function(XX) {
        for (var RX = 1; RX < arguments.length; RX++) {
          var CX = arguments[RX];
          for (var fX in CX) Object.prototype.hasOwnProperty.call(CX, fX) && (XX[fX] = CX[fX])
        }
        return XX
      }, VX.apply(this, arguments)
    }

    function MX(XX) {
      var RX = XX.x,
        CX = XX.y,
        aX = XX.segment,
        AX = XX.xAxisId,
        bX = XX.yAxisId,
        QX = XX.shape,
        TX = XX.className,
        uX = XX.alwaysShow,
        jX = (0, eX.k)(),
        SX = (0, eX.p)(AX),
        zX = (0, eX.s)(bX),
        ZX = (0, eX.o)();
      if (!jX || !ZX) return null;
      (0, GX.c)(void 0 === uX, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
      var JX = function(XX, RX, CX, fX, aX, nX, AX, iX, LX) {
        var cX = aX.x,
          hX = aX.y,
          PX = aX.width,
          GX = aX.height;
        if (CX) {
          var NX = LX.y,
            eX = XX.y.apply(NX, {
              position: nX
            });
          if ((0, dX.c)(LX, "discard") && !XX.y.isInRange(eX)) return null;
          var bX = [{
            x: cX + PX,
            y: eX
          }, {
            x: cX,
            y: eX
          }];
          return "left" === iX ? bX.reverse() : bX
        }
        if (RX) {
          var QX = LX.x,
            TX = XX.x.apply(QX, {
              position: nX
            });
          if ((0, dX.c)(LX, "discard") && !XX.x.isInRange(TX)) return null;
          var uX = [{
            x: TX,
            y: hX + GX
          }, {
            x: TX,
            y: hX
          }];
          return "top" === AX ? uX.reverse() : uX
        }
        if (fX) {
          var jX = LX.segment.map((function(RX) {
            return XX.apply(RX, {
              position: nX
            })
          }));
          return (0, dX.c)(LX, "discard") && oX()(jX, (function(RX) {
            return !XX.isInRange(RX)
          })) ? null : jX
        }
        return null
      }((0, PX.b)({
        x: SX.scale,
        y: zX.scale
      }), (0, hX.z)(RX), (0, hX.z)(CX), aX && 2 === aX.length, ZX, XX.position, SX.orientation, zX.orientation, XX);
      if (!JX) return null;
      var BX = pX(JX, 2),
        MX = BX[0],
        UX = MX.x,
        FX = MX.y,
        xX = BX[1],
        yX = xX.x,
        kX = xX.y,
        mX = WX(WX({
          clipPath: (0, dX.c)(XX, "hidden") ? "url(#".concat(jX, ")") : void 0
        }, (0, NX.b)(XX, !0)), {}, {
          x1: UX,
          y1: FX,
          x2: yX,
          y2: kX
        });
      return fX.createElement(LX.c, {
        className: (0, iX.c)("recharts-reference-line", TX)
      }, function(XX, RX) {
        return fX.isValidElement(XX) ? fX.cloneElement(XX, RX) : nX()(XX) ? XX(RX) : fX.createElement("line", VX({}, RX, {
          className: "recharts-reference-line-line"
        }))
      }(QX, mX), cX.c.renderCallByParent(XX, (0, PX.f)({
        x1: UX,
        y1: FX,
        x2: yX,
        y2: kX
      })))
    }
    var UX = function(XX) {
      function RX() {
        return function(XX, RX) {
          if (!(XX instanceof RX)) throw new TypeError("Cannot call a class as a function")
        }(this, RX), TX(this, RX, arguments)
      }
      return function(XX, RX) {
        if ("function" !== typeof RX && null !== RX) throw new TypeError("Super expression must either be null or a function");
        XX.prototype = Object.create(RX && RX.prototype, {
          constructor: {
            value: XX,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(XX, "prototype", {
          writable: !1
        }), RX && SX(XX, RX)
      }(RX, XX), CX = RX, (aX = [{
        key: "render",
        value: function() {
          return fX.createElement(MX, this.props)
        }
      }]) && QX(CX.prototype, aX), nX && QX(CX, nX), Object.defineProperty(CX, "prototype", {
        writable: !1
      }), CX;
      var CX, aX, nX
    }(fX.Component);
    ZX(UX, "displayName", "ReferenceLine"), ZX(UX, "defaultProps", {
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
  7309: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => QX
    });
    var fX = CX(58),
      aX = CX(5985),
      nX = CX(7264),
      AX = CX(7315),
      oX = CX(7043);

    function iX(XX) {
      return iX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, iX(XX)
    }

    function LX(XX, RX) {
      for (var CX = 0; CX < RX.length; CX++) {
        var fX = RX[CX];
        fX.enumerable = fX.enumerable || !1, fX.configurable = !0, "value" in fX && (fX.writable = !0), Object.defineProperty(XX, NX(fX.key), fX)
      }
    }

    function cX(XX, RX, CX) {
      return RX = hX(RX),
        function(XX, RX) {
          if (RX && ("object" === iX(RX) || "function" === typeof RX)) return RX;
          if (void 0 !== RX) throw new TypeError("Derived constructors may only return object or undefined");
          return function(XX) {
            if (void 0 === XX) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return XX
          }(XX)
        }(XX, dX() ? Reflect.construct(RX, CX || [], hX(XX).constructor) : RX.apply(XX, CX))
    }

    function dX() {
      try {
        var XX = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (XX) {}
      return (dX = function() {
        return !!XX
      })()
    }

    function hX(XX) {
      return hX = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(XX) {
        return XX.__proto__ || Object.getPrototypeOf(XX)
      }, hX(XX)
    }

    function PX(XX, RX) {
      return PX = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(XX, RX) {
        return XX.__proto__ = RX, XX
      }, PX(XX, RX)
    }

    function GX(XX, RX, CX) {
      return (RX = NX(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }

    function NX(XX) {
      var RX = function(XX, RX) {
        if ("object" != iX(XX) || !XX) return XX;
        var CX = XX[Symbol.toPrimitive];
        if (void 0 !== CX) {
          var fX = CX.call(XX, RX || "default");
          if ("object" != iX(fX)) return fX;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === RX ? String : Number)(XX)
      }(XX, "string");
      return "symbol" == iX(RX) ? RX : RX + ""
    }

    function eX() {
      return eX = Object.assign ? Object.assign.bind() : function(XX) {
        for (var RX = 1; RX < arguments.length; RX++) {
          var CX = arguments[RX];
          for (var fX in CX) Object.prototype.hasOwnProperty.call(CX, fX) && (XX[fX] = CX[fX])
        }
        return XX
      }, eX.apply(this, arguments)
    }

    function bX(XX) {
      var RX = XX.xAxisId,
        CX = (0, nX.j)(),
        iX = (0, nX.i)(),
        LX = (0, nX.p)(RX);
      return null == LX ? null : fX.createElement(AX.c, eX({}, LX, {
        className: (0, aX.c)("recharts-".concat(LX.axisType, " ").concat(LX.axisType), LX.className),
        viewBox: {
          x: 0,
          y: 0,
          width: CX,
          height: iX
        },
        ticksGenerator: function(XX) {
          return (0, oX.R)(XX, !0)
        }
      }))
    }
    var QX = function(XX) {
      function RX() {
        return function(XX, RX) {
          if (!(XX instanceof RX)) throw new TypeError("Cannot call a class as a function")
        }(this, RX), cX(this, RX, arguments)
      }
      return function(XX, RX) {
        if ("function" !== typeof RX && null !== RX) throw new TypeError("Super expression must either be null or a function");
        XX.prototype = Object.create(RX && RX.prototype, {
          constructor: {
            value: XX,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(XX, "prototype", {
          writable: !1
        }), RX && PX(XX, RX)
      }(RX, XX), CX = RX, (aX = [{
        key: "render",
        value: function() {
          return fX.createElement(bX, this.props)
        }
      }]) && LX(CX.prototype, aX), nX && LX(CX, nX), Object.defineProperty(CX, "prototype", {
        writable: !1
      }), CX;
      var CX, aX, nX
    }(fX.Component);
    GX(QX, "displayName", "XAxis"), GX(QX, "defaultProps", {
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
  7328: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => QX
    });
    var fX = CX(58),
      aX = CX(5985),
      nX = CX(7264),
      AX = CX(7315),
      oX = CX(7043);

    function iX(XX) {
      return iX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, iX(XX)
    }

    function LX(XX, RX) {
      for (var CX = 0; CX < RX.length; CX++) {
        var fX = RX[CX];
        fX.enumerable = fX.enumerable || !1, fX.configurable = !0, "value" in fX && (fX.writable = !0), Object.defineProperty(XX, NX(fX.key), fX)
      }
    }

    function cX(XX, RX, CX) {
      return RX = hX(RX),
        function(XX, RX) {
          if (RX && ("object" === iX(RX) || "function" === typeof RX)) return RX;
          if (void 0 !== RX) throw new TypeError("Derived constructors may only return object or undefined");
          return function(XX) {
            if (void 0 === XX) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return XX
          }(XX)
        }(XX, dX() ? Reflect.construct(RX, CX || [], hX(XX).constructor) : RX.apply(XX, CX))
    }

    function dX() {
      try {
        var XX = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (XX) {}
      return (dX = function() {
        return !!XX
      })()
    }

    function hX(XX) {
      return hX = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(XX) {
        return XX.__proto__ || Object.getPrototypeOf(XX)
      }, hX(XX)
    }

    function PX(XX, RX) {
      return PX = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(XX, RX) {
        return XX.__proto__ = RX, XX
      }, PX(XX, RX)
    }

    function GX(XX, RX, CX) {
      return (RX = NX(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }

    function NX(XX) {
      var RX = function(XX, RX) {
        if ("object" != iX(XX) || !XX) return XX;
        var CX = XX[Symbol.toPrimitive];
        if (void 0 !== CX) {
          var fX = CX.call(XX, RX || "default");
          if ("object" != iX(fX)) return fX;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === RX ? String : Number)(XX)
      }(XX, "string");
      return "symbol" == iX(RX) ? RX : RX + ""
    }

    function eX() {
      return eX = Object.assign ? Object.assign.bind() : function(XX) {
        for (var RX = 1; RX < arguments.length; RX++) {
          var CX = arguments[RX];
          for (var fX in CX) Object.prototype.hasOwnProperty.call(CX, fX) && (XX[fX] = CX[fX])
        }
        return XX
      }, eX.apply(this, arguments)
    }
    var bX = function(XX) {
        var RX = XX.yAxisId,
          CX = (0, nX.j)(),
          iX = (0, nX.i)(),
          LX = (0, nX.s)(RX);
        return null == LX ? null : fX.createElement(AX.c, eX({}, LX, {
          className: (0, aX.c)("recharts-".concat(LX.axisType, " ").concat(LX.axisType), LX.className),
          viewBox: {
            x: 0,
            y: 0,
            width: CX,
            height: iX
          },
          ticksGenerator: function(XX) {
            return (0, oX.R)(XX, !0)
          }
        }))
      },
      QX = function(XX) {
        function RX() {
          return function(XX, RX) {
            if (!(XX instanceof RX)) throw new TypeError("Cannot call a class as a function")
          }(this, RX), cX(this, RX, arguments)
        }
        return function(XX, RX) {
          if ("function" !== typeof RX && null !== RX) throw new TypeError("Super expression must either be null or a function");
          XX.prototype = Object.create(RX && RX.prototype, {
            constructor: {
              value: XX,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(XX, "prototype", {
            writable: !1
          }), RX && PX(XX, RX)
        }(RX, XX), CX = RX, (aX = [{
          key: "render",
          value: function() {
            return fX.createElement(bX, this.props)
          }
        }]) && LX(CX.prototype, aX), nX && LX(CX, nX), Object.defineProperty(CX, "prototype", {
          writable: !1
        }), CX;
        var CX, aX, nX
      }(fX.Component);
    GX(QX, "displayName", "YAxis"), GX(QX, "defaultProps", {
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
  7319: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => NX
    });
    var fX = CX(6168),
      aX = CX.n(fX),
      nX = CX(6082),
      AX = CX(7041),
      oX = CX(6889),
      iX = CX(7162);

    function LX(XX, RX, CX) {
      if (RX < 1) return [];
      if (1 === RX && void 0 === CX) return XX;
      for (var fX = [], aX = 0; aX < XX.length; aX += RX) {
        if (void 0 !== CX && !0 !== CX(XX[aX])) return;
        fX.push(XX[aX])
      }
      return fX
    }

    function cX(XX, RX, CX, fX, aX) {
      if (XX * RX < XX * fX || XX * RX > XX * aX) return !1;
      var nX = CX();
      return XX * (RX - XX * nX / 2 - fX) >= 0 && XX * (RX + XX * nX / 2 - aX) <= 0
    }

    function dX(XX) {
      return dX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, dX(XX)
    }

    function hX(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function PX(XX) {
      for (var RX = 1; RX < arguments.length; RX++) {
        var CX = null != arguments[RX] ? arguments[RX] : {};
        RX % 2 ? hX(Object(CX), !0).forEach((function(RX) {
          GX(XX, RX, CX[RX])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : hX(Object(CX)).forEach((function(RX) {
          Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
        }))
      }
      return XX
    }

    function GX(XX, RX, CX) {
      return (RX = function(XX) {
        var RX = function(XX, RX) {
          if ("object" != dX(XX) || !XX) return XX;
          var CX = XX[Symbol.toPrimitive];
          if (void 0 !== CX) {
            var fX = CX.call(XX, RX || "default");
            if ("object" != dX(fX)) return fX;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === RX ? String : Number)(XX)
        }(XX, "string");
        return "symbol" == dX(RX) ? RX : RX + ""
      }(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }

    function NX(XX, RX, CX) {
      var fX = XX.Id,
        dX = XX.ticks,
        hX = XX.viewBox,
        GX = XX.minTickGap,
        NX = XX.orientation,
        eX = XX.interval,
        bX = XX.tickFormatter,
        QX = XX.unit,
        TX = XX.angle;
      if (!dX || !dX.length || !fX) return [];
      if ((0, nX.B)(eX) || oX.e.isSsr) return function(XX, RX) {
        return LX(XX, RX + 1)
      }(dX, "number" === typeof eX && (0, nX.B)(eX) ? eX : 0);
      var uX = [],
        jX = "top" === NX || "bottom" === NX ? "width" : "height",
        SX = QX && "width" === jX ? (0, AX.f)(QX, {
          fontSize: RX,
          letterSpacing: CX
        }) : {
          width: 0,
          height: 0
        },
        zX = function(XX, fX) {
          var nX = aX()(bX) ? bX(XX.value, fX) : XX.value;
          return "width" === jX ? function(XX, RX, CX) {
            var fX = {
              width: XX.width + RX.width,
              height: XX.height + RX.height
            };
            return (0, iX.e)(fX, CX)
          }((0, AX.f)(nX, {
            fontSize: RX,
            letterSpacing: CX
          }), SX, TX) : (0, AX.f)(nX, {
            fontSize: RX,
            letterSpacing: CX
          })[jX]
        },
        WX = dX.length >= 2 ? (0, nX.F)(dX[1].coordinate - dX[0].coordinate) : 1,
        ZX = function(XX, RX, CX) {
          var fX = "width" === CX,
            aX = XX.x,
            nX = XX.y,
            AX = XX.width,
            oX = XX.height;
          return 1 === RX ? {
            start: fX ? aX : nX,
            end: fX ? aX + AX : nX + oX
          } : {
            start: fX ? aX + AX : nX + oX,
            end: fX ? aX : nX
          }
        }(hX, WX, jX);
      return "equidistantPreserveStart" === eX ? function(XX, RX, CX, fX, aX) {
        for (var nX, AX = (fX || []).slice(), oX = RX.start, iX = RX.end, dX = 0, hX = 1, PX = oX, GX = function() {
            var RX = null === fX || void 0 === fX ? void 0 : fX[dX];
            if (void 0 === RX) return {
              v: LX(fX, hX)
            };
            var nX, AX = dX,
              GX = function() {
                return void 0 === nX && (nX = CX(RX, AX)), nX
              },
              NX = RX.coordinate,
              eX = 0 === dX || cX(XX, NX, GX, PX, iX);
            eX || (dX = 0, PX = oX, hX += 1), eX && (PX = NX + XX * (GX() / 2 + aX), dX += hX)
          }; hX <= AX.length;)
          if (nX = GX()) return nX.v;
        return []
      }(WX, ZX, zX, dX, GX) : (uX = "preserveStart" === eX || "preserveStartEnd" === eX ? function(XX, RX, CX, fX, aX, nX) {
        var AX = (fX || []).slice(),
          oX = AX.length,
          iX = RX.start,
          LX = RX.end;
        if (nX) {
          var dX = fX[oX - 1],
            hX = CX(dX, oX - 1),
            GX = XX * (dX.coordinate + XX * hX / 2 - LX);
          AX[oX - 1] = dX = PX(PX({}, dX), {}, {
            tickCoord: GX > 0 ? dX.coordinate - GX * XX : dX.coordinate
          }), cX(XX, dX.tickCoord, (function() {
            return hX
          }), iX, LX) && (LX = dX.tickCoord - XX * (hX / 2 + aX), AX[oX - 1] = PX(PX({}, dX), {}, {
            isShow: !0
          }))
        }
        for (var NX = nX ? oX - 1 : oX, eX = function(RX) {
            var fX, nX = AX[RX],
              oX = function() {
                return void 0 === fX && (fX = CX(nX, RX)), fX
              };
            if (0 === RX) {
              var dX = XX * (nX.coordinate - XX * oX() / 2 - iX);
              AX[RX] = nX = PX(PX({}, nX), {}, {
                tickCoord: dX < 0 ? nX.coordinate - dX * XX : nX.coordinate
              })
            } else AX[RX] = nX = PX(PX({}, nX), {}, {
              tickCoord: nX.coordinate
            });
            cX(XX, nX.tickCoord, oX, iX, LX) && (iX = nX.tickCoord + XX * (oX() / 2 + aX), AX[RX] = PX(PX({}, nX), {}, {
              isShow: !0
            }))
          }, bX = 0; bX < NX; bX++) eX(bX);
        return AX
      }(WX, ZX, zX, dX, GX, "preserveStartEnd" === eX) : function(XX, RX, CX, fX, aX) {
        for (var nX = (fX || []).slice(), AX = nX.length, oX = RX.start, iX = RX.end, LX = function(RX) {
            var fX, LX = nX[RX],
              dX = function() {
                return void 0 === fX && (fX = CX(LX, RX)), fX
              };
            if (RX === AX - 1) {
              var hX = XX * (LX.coordinate + XX * dX() / 2 - iX);
              nX[RX] = LX = PX(PX({}, LX), {}, {
                tickCoord: hX > 0 ? LX.coordinate - hX * XX : LX.coordinate
              })
            } else nX[RX] = LX = PX(PX({}, LX), {}, {
              tickCoord: LX.coordinate
            });
            cX(XX, LX.tickCoord, dX, oX, iX) && (iX = LX.tickCoord - XX * (dX() / 2 + aX), nX[RX] = PX(PX({}, LX), {}, {
              isShow: !0
            }))
          }, dX = AX - 1; dX >= 0; dX--) LX(dX);
        return nX
      }(WX, ZX, zX, dX, GX), uX.filter((function(XX) {
        return XX.isShow
      })))
    }
  },
  7341: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => iX
    });
    var fX = CX(6357),
      aX = CX(7197),
      nX = CX(7309),
      AX = CX(7328),
      oX = CX(7162),
      iX = (0, fX.e)({
        chartName: "BarChart",
        GraphicalChild: aX.e,
        defaultTooltipEventType: "axis",
        validateTooltipEventTypes: ["axis", "item"],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: nX.b
        }, {
          axisType: "yAxis",
          AxisComp: AX.c
        }],
        formatAxisMap: oX.d
      })
  },
  6351: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => aR
    });
    var fX = CX(6357),
      aX = CX(7294),
      nX = CX(7197),
      AX = CX(7300),
      oX = CX(58),
      iX = CX(7027),
      LX = CX(6317),
      cX = CX.n(LX),
      dX = CX(7109),
      hX = CX.n(dX),
      PX = CX(6168),
      GX = CX.n(PX),
      NX = CX(5985),
      eX = CX(6880),
      bX = CX(7204),
      QX = CX(6327),
      TX = CX(6889);

    function uX(XX) {
      return uX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, uX(XX)
    }

    function jX(XX, RX) {
      for (var CX = 0; CX < RX.length; CX++) {
        var fX = RX[CX];
        fX.enumerable = fX.enumerable || !1, fX.configurable = !0, "value" in fX && (fX.writable = !0), Object.defineProperty(XX, pX(fX.key), fX)
      }
    }

    function SX(XX, RX, CX) {
      return RX = WX(RX),
        function(XX, RX) {
          if (RX && ("object" === uX(RX) || "function" === typeof RX)) return RX;
          if (void 0 !== RX) throw new TypeError("Derived constructors may only return object or undefined");
          return function(XX) {
            if (void 0 === XX) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return XX
          }(XX)
        }(XX, zX() ? Reflect.construct(RX, CX || [], WX(XX).constructor) : RX.apply(XX, CX))
    }

    function zX() {
      try {
        var XX = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (XX) {}
      return (zX = function() {
        return !!XX
      })()
    }

    function WX(XX) {
      return WX = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(XX) {
        return XX.__proto__ || Object.getPrototypeOf(XX)
      }, WX(XX)
    }

    function ZX(XX, RX) {
      return ZX = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(XX, RX) {
        return XX.__proto__ = RX, XX
      }, ZX(XX, RX)
    }

    function JX(XX, RX, CX) {
      return (RX = pX(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }

    function pX(XX) {
      var RX = function(XX, RX) {
        if ("object" != uX(XX) || !XX) return XX;
        var CX = XX[Symbol.toPrimitive];
        if (void 0 !== CX) {
          var fX = CX.call(XX, RX || "default");
          if ("object" != uX(fX)) return fX;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === RX ? String : Number)(XX)
      }(XX, "string");
      return "symbol" == uX(RX) ? RX : RX + ""
    }
    var BX = function(XX) {
      function RX() {
        return function(XX, RX) {
          if (!(XX instanceof RX)) throw new TypeError("Cannot call a class as a function")
        }(this, RX), SX(this, RX, arguments)
      }
      return function(XX, RX) {
        if ("function" !== typeof RX && null !== RX) throw new TypeError("Super expression must either be null or a function");
        XX.prototype = Object.create(RX && RX.prototype, {
          constructor: {
            value: XX,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(XX, "prototype", {
          writable: !1
        }), RX && ZX(XX, RX)
      }(RX, XX), CX = RX, (fX = [{
        key: "render",
        value: function() {
          return null
        }
      }]) && jX(CX.prototype, fX), aX && jX(CX, aX), Object.defineProperty(CX, "prototype", {
        writable: !1
      }), CX;
      var CX, fX, aX
    }(oX.Component);
    JX(BX, "displayName", "ZAxis"), JX(BX, "defaultProps", {
      zAxisId: 0,
      range: [64, 64],
      scale: "auto",
      type: "number"
    });
    var VX = CX(7289),
      MX = CX(7117),
      UX = CX(7199),
      FX = CX(6082),
      xX = CX(7043),
      yX = CX(6348),
      kX = CX(6962),
      mX = CX(7214),
      vX = ["option", "isActive"];

    function KX() {
      return KX = Object.assign ? Object.assign.bind() : function(XX) {
        for (var RX = 1; RX < arguments.length; RX++) {
          var CX = arguments[RX];
          for (var fX in CX) Object.prototype.hasOwnProperty.call(CX, fX) && (XX[fX] = CX[fX])
        }
        return XX
      }, KX.apply(this, arguments)
    }

    function qX(XX, RX) {
      if (null == XX) return {};
      var CX, fX, aX = function(XX, RX) {
        if (null == XX) return {};
        var CX = {};
        for (var fX in XX)
          if (Object.prototype.hasOwnProperty.call(XX, fX)) {
            if (RX.indexOf(fX) >= 0) continue;
            CX[fX] = XX[fX]
          } return CX
      }(XX, RX);
      if (Object.getOwnPropertySymbols) {
        var nX = Object.getOwnPropertySymbols(XX);
        for (fX = 0; fX < nX.length; fX++) CX = nX[fX], RX.indexOf(CX) >= 0 || Object.prototype.propertyIsEnumerable.call(XX, CX) && (aX[CX] = XX[CX])
      }
      return aX
    }

    function lX(XX) {
      var RX = XX.option,
        CX = XX.isActive,
        fX = qX(XX, vX);
      return "string" === typeof RX ? oX.createElement(mX.b, KX({
        option: oX.createElement(kX.b, KX({
          type: RX
        }, fX)),
        isActive: CX,
        shapeType: "symbols"
      }, fX)) : oX.createElement(mX.b, KX({
        option: RX,
        isActive: CX,
        shapeType: "symbols"
      }, fX))
    }

    function YX(XX) {
      return YX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, YX(XX)
    }

    function DX() {
      return DX = Object.assign ? Object.assign.bind() : function(XX) {
        for (var RX = 1; RX < arguments.length; RX++) {
          var CX = arguments[RX];
          for (var fX in CX) Object.prototype.hasOwnProperty.call(CX, fX) && (XX[fX] = CX[fX])
        }
        return XX
      }, DX.apply(this, arguments)
    }

    function IX(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function wX(XX) {
      for (var RX = 1; RX < arguments.length; RX++) {
        var CX = null != arguments[RX] ? arguments[RX] : {};
        RX % 2 ? IX(Object(CX), !0).forEach((function(RX) {
          tX(XX, RX, CX[RX])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : IX(Object(CX)).forEach((function(RX) {
          Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
        }))
      }
      return XX
    }

    function HX(XX, RX) {
      for (var CX = 0; CX < RX.length; CX++) {
        var fX = RX[CX];
        fX.enumerable = fX.enumerable || !1, fX.configurable = !0, "value" in fX && (fX.writable = !0), Object.defineProperty(XX, rX(fX.key), fX)
      }
    }

    function sX(XX, RX, CX) {
      return RX = gX(RX),
        function(XX, RX) {
          if (RX && ("object" === YX(RX) || "function" === typeof RX)) return RX;
          if (void 0 !== RX) throw new TypeError("Derived constructors may only return object or undefined");
          return function(XX) {
            if (void 0 === XX) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return XX
          }(XX)
        }(XX, OX() ? Reflect.construct(RX, CX || [], gX(XX).constructor) : RX.apply(XX, CX))
    }

    function OX() {
      try {
        var XX = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (XX) {}
      return (OX = function() {
        return !!XX
      })()
    }

    function gX(XX) {
      return gX = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(XX) {
        return XX.__proto__ || Object.getPrototypeOf(XX)
      }, gX(XX)
    }

    function EX(XX, RX) {
      return EX = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(XX, RX) {
        return XX.__proto__ = RX, XX
      }, EX(XX, RX)
    }

    function tX(XX, RX, CX) {
      return (RX = rX(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }

    function rX(XX) {
      var RX = function(XX, RX) {
        if ("object" != YX(XX) || !XX) return XX;
        var CX = XX[Symbol.toPrimitive];
        if (void 0 !== CX) {
          var fX = CX.call(XX, RX || "default");
          if ("object" != YX(fX)) return fX;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === RX ? String : Number)(XX)
      }(XX, "string");
      return "symbol" == YX(RX) ? RX : RX + ""
    }
    var XR = function(XX) {
      function RX() {
        var XX;
        ! function(XX, RX) {
          if (!(XX instanceof RX)) throw new TypeError("Cannot call a class as a function")
        }(this, RX);
        for (var CX = arguments.length, fX = new Array(CX), aX = 0; aX < CX; aX++) fX[aX] = arguments[aX];
        return tX(XX = sX(this, RX, [].concat(fX)), "state", {
          isAnimationFinished: !1
        }), tX(XX, "handleAnimationEnd", (function() {
          XX.setState({
            isAnimationFinished: !0
          })
        })), tX(XX, "handleAnimationStart", (function() {
          XX.setState({
            isAnimationFinished: !1
          })
        })), tX(XX, "id", (0, FX.J)("recharts-scatter-")), XX
      }
      return function(XX, RX) {
        if ("function" !== typeof RX && null !== RX) throw new TypeError("Super expression must either be null or a function");
        XX.prototype = Object.create(RX && RX.prototype, {
          constructor: {
            value: XX,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(XX, "prototype", {
          writable: !1
        }), RX && EX(XX, RX)
      }(RX, XX), CX = RX, fX = [{
        key: "renderSymbolsStatically",
        value: function(XX) {
          var RX = this,
            CX = this.props,
            fX = CX.shape,
            aX = CX.activeShape,
            nX = CX.activeIndex,
            AX = (0, QX.b)(this.props, !1);
          return XX.map((function(XX, CX) {
            var iX = nX === CX,
              LX = iX ? aX : fX,
              cX = wX(wX({}, AX), XX);
            return oX.createElement(eX.c, DX({
              className: "recharts-scatter-symbol",
              key: "symbol-".concat(null === XX || void 0 === XX ? void 0 : XX.cx, "-").concat(null === XX || void 0 === XX ? void 0 : XX.cy, "-").concat(null === XX || void 0 === XX ? void 0 : XX.size, "-").concat(CX)
            }, (0, yX.h)(RX.props, XX, CX), {
              role: "img"
            }), oX.createElement(lX, DX({
              option: LX,
              isActive: iX,
              key: "symbol-".concat(CX)
            }, cX)))
          }))
        }
      }, {
        key: "renderSymbolsWithAnimation",
        value: function() {
          var XX = this,
            RX = this.props,
            CX = RX.points,
            fX = RX.isAnimationActive,
            aX = RX.animationBegin,
            nX = RX.animationDuration,
            AX = RX.animationEasing,
            LX = RX.animationId,
            cX = this.state.prevPoints;
          return oX.createElement(iX.c, {
            xd: aX,
            duration: nX,
            isActive: fX,
            easing: AX,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "pie-".concat(LX),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(RX) {
            var fX = RX.t,
              aX = CX.map((function(XX, RX) {
                var CX = cX && cX[RX];
                if (CX) {
                  var aX = (0, FX.w)(CX.cx, XX.cx),
                    nX = (0, FX.w)(CX.cy, XX.cy),
                    AX = (0, FX.w)(CX.size, XX.size);
                  return wX(wX({}, XX), {}, {
                    cx: aX(fX),
                    cy: nX(fX),
                    size: AX(fX)
                  })
                }
                var oX = (0, FX.w)(0, XX.size);
                return wX(wX({}, XX), {}, {
                  size: oX(fX)
                })
              }));
            return oX.createElement(eX.c, null, XX.renderSymbolsStatically(aX))
          }))
        }
      }, {
        key: "renderSymbols",
        value: function() {
          var XX = this.props,
            RX = XX.points,
            CX = XX.isAnimationActive,
            fX = this.state.prevPoints;
          return !(CX && RX && RX.length) || fX && hX()(fX, RX) ? this.renderSymbolsStatically(RX) : this.renderSymbolsWithAnimation()
        }
      }, {
        key: "renderErrorBar",
        value: function() {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var XX = this.props,
            RX = XX.points,
            CX = XX.xAxis,
            fX = XX.yAxis,
            aX = XX.children,
            nX = (0, QX.d)(aX, MX.b);
          return nX ? nX.map((function(XX, aX) {
            var nX = XX.props,
              AX = nX.direction,
              iX = nX.dataKey;
            return oX.cloneElement(XX, {
              key: "".concat(AX, "-").concat(iX, "-").concat(RX[aX]),
              data: RX,
              xAxis: CX,
              yAxis: fX,
              layout: "x" === AX ? "vertical" : "horizontal",
              dataPointFormatter: function(XX, RX) {
                return {
                  x: XX.cx,
                  y: XX.cy,
                  value: "x" === AX ? +XX.node.x : +XX.node.y,
                  errorVal: (0, xX.X)(XX, RX)
                }
              }
            })
          })) : null
        }
      }, {
        key: "renderLine",
        value: function() {
          var XX, RX, CX = this.props,
            fX = CX.points,
            aX = CX.line,
            nX = CX.lineType,
            AX = CX.lineJointType,
            iX = (0, QX.b)(this.props, !1),
            LX = (0, QX.b)(aX, !1);
          if ("joint" === nX) XX = fX.map((function(XX) {
            return {
              x: XX.cx,
              y: XX.cy
            }
          }));
          else if ("fitting" === nX) {
            var cX = (0, FX.o)(fX),
              dX = cX.xmin,
              hX = cX.xmax,
              PX = cX.a,
              NX = cX.b,
              bX = function(XX) {
                return PX * XX + NX
              };
            XX = [{
              x: dX,
              y: bX(dX)
            }, {
              x: hX,
              y: bX(hX)
            }]
          }
          var TX = wX(wX(wX({}, iX), {}, {
            fill: "none",
            stroke: iX && iX.fill
          }, LX), {}, {
            points: XX
          });
          return RX = oX.isValidElement(aX) ? oX.cloneElement(aX, TX) : GX()(aX) ? aX(TX) : oX.createElement(VX.c, DX({}, TX, {
            type: AX
          })), oX.createElement(eX.c, {
            className: "recharts-scatter-line",
            key: "recharts-scatter-line"
          }, RX)
        }
      }, {
        key: "render",
        value: function() {
          var XX = this.props,
            RX = XX.hide,
            CX = XX.points,
            fX = XX.line,
            aX = XX.className,
            nX = XX.xAxis,
            AX = XX.yAxis,
            iX = XX.left,
            LX = XX.top,
            dX = XX.width,
            hX = XX.height,
            PX = XX.id,
            GX = XX.isAnimationActive;
          if (RX || !CX || !CX.length) return null;
          var QX = this.state.isAnimationFinished,
            TX = (0, NX.c)("recharts-scatter", aX),
            uX = nX && nX.allowDataOverflow,
            jX = AX && AX.allowDataOverflow,
            SX = uX || jX,
            zX = cX()(PX) ? this.id : PX;
          return oX.createElement(eX.c, {
            className: TX,
            clipPath: SX ? "url(#clipPath-".concat(zX, ")") : null
          }, uX || jX ? oX.createElement("defs", null, oX.createElement("clipPath", {
            id: "clipPath-".concat(zX)
          }, oX.createElement("rect", {
            x: uX ? iX : iX - dX / 2,
            y: jX ? LX : LX - hX / 2,
            width: uX ? dX : 2 * dX,
            height: jX ? hX : 2 * hX
          }))) : null, fX && this.renderLine(), this.renderErrorBar(), oX.createElement(eX.c, {
            key: "recharts-scatter-symbols"
          }, this.renderSymbols()), (!GX || QX) && bX.e.renderCallByParent(this.props, CX))
        }
      }], aX = [{
        key: "getDerivedStateFromProps",
        value: function(XX, RX) {
          return XX.animationId !== RX.prevAnimationId ? {
            prevAnimationId: XX.animationId,
            curPoints: XX.points,
            prevPoints: RX.curPoints
          } : XX.points !== RX.curPoints ? {
            curPoints: XX.points
          } : null
        }
      }], fX && HX(CX.prototype, fX), aX && HX(CX, aX), Object.defineProperty(CX, "prototype", {
        writable: !1
      }), CX;
      var CX, fX, aX
    }(oX.PureComponent);
    tX(XR, "displayName", "Scatter"), tX(XR, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      zAxisId: 0,
      legendType: "circle",
      lineType: "joint",
      lineJointType: "linear",
      data: [],
      shape: "circle",
      hide: !1,
      isAnimationActive: !TX.e.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "linear"
    }), tX(XR, "getComposedData", (function(XX) {
      var RX = XX.xAxis,
        CX = XX.yAxis,
        fX = XX.zAxis,
        aX = XX.item,
        nX = XX.displayedData,
        AX = XX.xAxisTicks,
        oX = XX.yAxisTicks,
        iX = XX.offset,
        LX = aX.props.tooltipType,
        dX = (0, QX.d)(aX.props.children, UX.d),
        hX = cX()(RX.dataKey) ? aX.props.dataKey : RX.dataKey,
        PX = cX()(CX.dataKey) ? aX.props.dataKey : CX.dataKey,
        GX = fX && fX.dataKey,
        NX = fX ? fX.range : BX.defaultProps.range,
        eX = NX && NX[0],
        bX = RX.scale.bandwidth ? RX.scale.bandwidth() : 0,
        TX = CX.scale.bandwidth ? CX.scale.bandwidth() : 0,
        uX = nX.map((function(XX, nX) {
          var iX = (0, xX.X)(XX, hX),
            NX = (0, xX.X)(XX, PX),
            QX = !cX()(GX) && (0, xX.X)(XX, GX) || "-",
            uX = [{
              name: cX()(RX.dataKey) ? aX.props.name : RX.name || RX.dataKey,
              unit: RX.unit || "",
              value: iX,
              payload: XX,
              dataKey: hX,
              type: LX
            }, {
              name: cX()(CX.dataKey) ? aX.props.name : CX.name || CX.dataKey,
              unit: CX.unit || "",
              value: NX,
              payload: XX,
              dataKey: PX,
              type: LX
            }];
          "-" !== QX && uX.push({
            name: fX.name || fX.dataKey,
            unit: fX.unit || "",
            value: QX,
            payload: XX,
            dataKey: GX,
            type: LX
          });
          var jX = (0, xX.y)({
              axis: RX,
              ticks: AX,
              bandSize: bX,
              entry: XX,
              index: nX,
              dataKey: hX
            }),
            SX = (0, xX.y)({
              axis: CX,
              ticks: oX,
              bandSize: TX,
              entry: XX,
              index: nX,
              dataKey: PX
            }),
            zX = "-" !== QX ? fX.scale(QX) : eX,
            WX = Math.sqrt(Math.max(zX, 0) / Math.PI);
          return wX(wX({}, XX), {}, {
            cx: jX,
            cy: SX,
            x: jX - WX,
            y: SX - WX,
            xAxis: RX,
            yAxis: CX,
            zAxis: fX,
            width: 2 * WX,
            height: 2 * WX,
            size: zX,
            node: {
              x: iX,
              y: NX,
              z: QX
            },
            tooltipPayload: uX,
            tooltipPosition: {
              x: jX,
              y: SX
            },
            payload: XX
          }, dX && dX[nX] && dX[nX].props)
        }));
      return wX({
        points: uX
      }, iX)
    }));
    var RR = CX(7309),
      CR = CX(7328),
      fR = CX(7162),
      aR = (0, fX.e)({
        chartName: "ComposedChart",
        GraphicalChild: [AX.c, aX.c, nX.e, XR],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: RR.b
        }, {
          axisType: "yAxis",
          AxisComp: CR.c
        }, {
          axisType: "zAxis",
          AxisComp: BX
        }],
        formatAxisMap: fR.d
      })
  },
  6357: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => KC
    });
    var fX = CX(58),
      aX = CX(6317),
      nX = CX.n(aX),
      AX = CX(6168),
      oX = CX.n(AX),
      iX = CX(6364),
      LX = CX.n(iX),
      cX = CX(6110),
      dX = CX.n(cX),
      hX = CX(6415),
      PX = CX.n(hX),
      GX = CX(5993),
      NX = CX.n(GX),
      eX = CX(5985),
      bX = CX(6868),
      QX = CX(6875),
      TX = CX(6880),
      uX = CX(6885),
      jX = CX(6957),
      SX = CX(7015),
      zX = CX(7020),
      WX = CX(6327),
      ZX = CX(7049),
      JX = CX(7034),
      pX = CX(7043),
      BX = CX(6082);

    function VX(XX) {
      return VX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, VX(XX)
    }

    function MX(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function UX(XX) {
      for (var RX = 1; RX < arguments.length; RX++) {
        var CX = null != arguments[RX] ? arguments[RX] : {};
        RX % 2 ? MX(Object(CX), !0).forEach((function(RX) {
          FX(XX, RX, CX[RX])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : MX(Object(CX)).forEach((function(RX) {
          Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
        }))
      }
      return XX
    }

    function FX(XX, RX, CX) {
      return (RX = function(XX) {
        var RX = function(XX, RX) {
          if ("object" != VX(XX) || !XX) return XX;
          var CX = XX[Symbol.toPrimitive];
          if (void 0 !== CX) {
            var fX = CX.call(XX, RX || "default");
            if ("object" != VX(fX)) return fX;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === RX ? String : Number)(XX)
        }(XX, "string");
        return "symbol" == VX(RX) ? RX : RX + ""
      }(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }
    var xX = ["Webkit", "Moz", "O", "ms"];

    function yX(XX) {
      return yX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, yX(XX)
    }

    function kX() {
      return kX = Object.assign ? Object.assign.bind() : function(XX) {
        for (var RX = 1; RX < arguments.length; RX++) {
          var CX = arguments[RX];
          for (var fX in CX) Object.prototype.hasOwnProperty.call(CX, fX) && (XX[fX] = CX[fX])
        }
        return XX
      }, kX.apply(this, arguments)
    }

    function mX(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function vX(XX) {
      for (var RX = 1; RX < arguments.length; RX++) {
        var CX = null != arguments[RX] ? arguments[RX] : {};
        RX % 2 ? mX(Object(CX), !0).forEach((function(RX) {
          IX(XX, RX, CX[RX])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : mX(Object(CX)).forEach((function(RX) {
          Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
        }))
      }
      return XX
    }

    function KX(XX, RX) {
      for (var CX = 0; CX < RX.length; CX++) {
        var fX = RX[CX];
        fX.enumerable = fX.enumerable || !1, fX.configurable = !0, "value" in fX && (fX.writable = !0), Object.defineProperty(XX, wX(fX.key), fX)
      }
    }

    function qX(XX, RX, CX) {
      return RX = YX(RX),
        function(XX, RX) {
          if (RX && ("object" === yX(RX) || "function" === typeof RX)) return RX;
          if (void 0 !== RX) throw new TypeError("Derived constructors may only return object or undefined");
          return function(XX) {
            if (void 0 === XX) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return XX
          }(XX)
        }(XX, lX() ? Reflect.construct(RX, CX || [], YX(XX).constructor) : RX.apply(XX, CX))
    }

    function lX() {
      try {
        var XX = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (XX) {}
      return (lX = function() {
        return !!XX
      })()
    }

    function YX(XX) {
      return YX = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(XX) {
        return XX.__proto__ || Object.getPrototypeOf(XX)
      }, YX(XX)
    }

    function DX(XX, RX) {
      return DX = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(XX, RX) {
        return XX.__proto__ = RX, XX
      }, DX(XX, RX)
    }

    function IX(XX, RX, CX) {
      return (RX = wX(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }

    function wX(XX) {
      var RX = function(XX, RX) {
        if ("object" != yX(XX) || !XX) return XX;
        var CX = XX[Symbol.toPrimitive];
        if (void 0 !== CX) {
          var fX = CX.call(XX, RX || "default");
          if ("object" != yX(fX)) return fX;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === RX ? String : Number)(XX)
      }(XX, "string");
      return "symbol" == yX(RX) ? RX : RX + ""
    }
    var HX = function(XX) {
        return XX.changedTouches && !!XX.changedTouches.length
      },
      sX = function(XX) {
        function RX(XX) {
          var CX;
          return function(XX, RX) {
            if (!(XX instanceof RX)) throw new TypeError("Cannot call a class as a function")
          }(this, RX), IX(CX = qX(this, RX, [XX]), "handleDrag", (function(XX) {
            CX.leaveTimer && (clearTimeout(CX.leaveTimer), CX.leaveTimer = null), CX.state.isTravellerMoving ? CX.handleTravellerMove(XX) : CX.state.isSlideMoving && CX.handleSlideDrag(XX)
          })), IX(CX, "handleTouchMove", (function(XX) {
            null != XX.changedTouches && XX.changedTouches.length > 0 && CX.handleDrag(XX.changedTouches[0])
          })), IX(CX, "handleDragEnd", (function() {
            CX.setState({
              isTravellerMoving: !1,
              isSlideMoving: !1
            }, (function() {
              var XX = CX.props,
                RX = XX.endIndex,
                fX = XX.onDragEnd,
                aX = XX.startIndex;
              null === fX || void 0 === fX || fX({
                endIndex: RX,
                startIndex: aX
              })
            })), CX.detachDragEndListener()
          })), IX(CX, "handleLeaveWrapper", (function() {
            (CX.state.isTravellerMoving || CX.state.isSlideMoving) && (CX.leaveTimer = window.setTimeout(CX.handleDragEnd, CX.props.leaveTimeOut))
          })), IX(CX, "handleEnterSlideOrTraveller", (function() {
            CX.setState({
              isTextActive: !0
            })
          })), IX(CX, "handleLeaveSlideOrTraveller", (function() {
            CX.setState({
              isTextActive: !1
            })
          })), IX(CX, "handleSlideDragStart", (function(XX) {
            var RX = HX(XX) ? XX.changedTouches[0] : XX;
            CX.setState({
              isTravellerMoving: !1,
              isSlideMoving: !0,
              slideMoveStartX: RX.pageX
            }), CX.attachDragEndListener()
          })), CX.travellerDragStartHandlers = {
            startX: CX.handleTravellerDragStart.bind(CX, "startX"),
            endX: CX.handleTravellerDragStart.bind(CX, "endX")
          }, CX.state = {}, CX
        }
        return function(XX, RX) {
          if ("function" !== typeof RX && null !== RX) throw new TypeError("Super expression must either be null or a function");
          XX.prototype = Object.create(RX && RX.prototype, {
            constructor: {
              value: XX,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(XX, "prototype", {
            writable: !1
          }), RX && DX(XX, RX)
        }(RX, XX), CX = RX, aX = [{
          key: "componentWillUnmount",
          value: function() {
            this.leaveTimer && (clearTimeout(this.leaveTimer), this.leaveTimer = null), this.detachDragEndListener()
          }
        }, {
          key: "getIndex",
          value: function(XX) {
            var CX = XX.startX,
              fX = XX.endX,
              aX = this.state.scaleValues,
              nX = this.props,
              AX = nX.gap,
              oX = nX.data.length - 1,
              iX = Math.min(CX, fX),
              LX = Math.max(CX, fX),
              cX = RX.getIndexInRange(aX, iX),
              dX = RX.getIndexInRange(aX, LX);
            return {
              startIndex: cX - cX % AX,
              endIndex: dX === oX ? oX : dX - dX % AX
            }
          }
        }, {
          key: "getTextOfTick",
          value: function(XX) {
            var RX = this.props,
              CX = RX.data,
              fX = RX.tickFormatter,
              aX = RX.dataKey,
              nX = (0, pX.X)(CX[XX], aX, XX);
            return oX()(fX) ? fX(nX, XX) : nX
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
          value: function(XX) {
            var RX = this.state,
              CX = RX.slideMoveStartX,
              fX = RX.startX,
              aX = RX.endX,
              nX = this.props,
              AX = nX.x,
              oX = nX.width,
              iX = nX.travellerWidth,
              LX = nX.startIndex,
              cX = nX.endIndex,
              dX = nX.onChange,
              hX = XX.pageX - CX;
            hX > 0 ? hX = Math.min(hX, AX + oX - iX - aX, AX + oX - iX - fX) : hX < 0 && (hX = Math.max(hX, AX - fX, AX - aX));
            var PX = this.getIndex({
              startX: fX + hX,
              endX: aX + hX
            });
            PX.startIndex === LX && PX.endIndex === cX || !dX || dX(PX), this.setState({
              startX: fX + hX,
              endX: aX + hX,
              slideMoveStartX: XX.pageX
            })
          }
        }, {
          key: "handleTravellerDragStart",
          value: function(XX, RX) {
            var CX = HX(RX) ? RX.changedTouches[0] : RX;
            this.setState({
              isSlideMoving: !1,
              isTravellerMoving: !0,
              movingTravellerId: XX,
              brushMoveStartX: CX.pageX
            }), this.attachDragEndListener()
          }
        }, {
          key: "handleTravellerMove",
          value: function(XX) {
            var RX = this.state,
              CX = RX.brushMoveStartX,
              fX = RX.movingTravellerId,
              aX = RX.endX,
              nX = RX.startX,
              AX = this.state[fX],
              oX = this.props,
              iX = oX.x,
              LX = oX.width,
              cX = oX.travellerWidth,
              dX = oX.onChange,
              hX = oX.gap,
              PX = oX.data,
              GX = {
                startX: this.state.startX,
                endX: this.state.endX
              },
              NX = XX.pageX - CX;
            NX > 0 ? NX = Math.min(NX, iX + LX - cX - AX) : NX < 0 && (NX = Math.max(NX, iX - AX)), GX[fX] = AX + NX;
            var eX = this.getIndex(GX),
              bX = eX.startIndex,
              QX = eX.endIndex;
            this.setState(IX(IX({}, fX, AX + NX), "brushMoveStartX", XX.pageX), (function() {
              dX && function() {
                var XX = PX.length - 1;
                return "startX" === fX && (aX > nX ? bX % hX === 0 : QX % hX === 0) || aX < nX && QX === XX || "endX" === fX && (aX > nX ? QX % hX === 0 : bX % hX === 0) || aX > nX && QX === XX
              }() && dX(eX)
            }))
          }
        }, {
          key: "handleTravellerMoveKeyboard",
          value: function(XX, RX) {
            var CX = this,
              fX = this.state,
              aX = fX.scaleValues,
              nX = fX.startX,
              AX = fX.endX,
              oX = this.state[RX],
              iX = aX.indexOf(oX);
            if (-1 !== iX) {
              var LX = iX + XX;
              if (!(-1 === LX || LX >= aX.length)) {
                var cX = aX[LX];
                "startX" === RX && cX >= AX || "endX" === RX && cX <= nX || this.setState(IX({}, RX, cX), (function() {
                  CX.props.onChange(CX.getIndex({
                    startX: CX.state.startX,
                    endX: CX.state.endX
                  }))
                }))
              }
            }
          }
        }, {
          key: "renderBackground",
          value: function() {
            var XX = this.props,
              RX = XX.x,
              CX = XX.y,
              aX = XX.width,
              nX = XX.height,
              AX = XX.fill,
              oX = XX.stroke;
            return fX.createElement("rect", {
              stroke: oX,
              fill: AX,
              x: RX,
              y: CX,
              width: aX,
              height: nX
            })
          }
        }, {
          key: "renderPanorama",
          value: function() {
            var XX = this.props,
              RX = XX.x,
              CX = XX.y,
              aX = XX.width,
              nX = XX.height,
              AX = XX.data,
              oX = XX.children,
              iX = XX.padding,
              LX = fX.Children.only(oX);
            return LX ? fX.cloneElement(LX, {
              x: RX,
              y: CX,
              width: aX,
              height: nX,
              margin: iX,
              compact: !0,
              data: AX
            }) : null
          }
        }, {
          key: "renderTravellerLayer",
          value: function(XX, CX) {
            var aX, nX, AX = this,
              oX = this.props,
              iX = oX.y,
              LX = oX.travellerWidth,
              cX = oX.height,
              dX = oX.traveller,
              hX = oX.ariaLabel,
              PX = oX.data,
              GX = oX.startIndex,
              NX = oX.endIndex,
              eX = Math.max(XX, this.props.x),
              bX = vX(vX({}, (0, WX.b)(this.props, !1)), {}, {
                x: eX,
                y: iX,
                width: LX,
                height: cX
              }),
              QX = hX || "Min value: ".concat(null === (aX = PX[GX]) || void 0 === aX ? void 0 : aX.name, ", Max value: ").concat(null === (nX = PX[NX]) || void 0 === nX ? void 0 : nX.name);
            return fX.createElement(TX.c, {
              tabIndex: 0,
              role: "slider",
              "aria-label": QX,
              "aria-valuenow": XX,
              className: "recharts-brush-traveller",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.travellerDragStartHandlers[CX],
              onTouchStart: this.travellerDragStartHandlers[CX],
              onKeyDown: function(XX) {
                ["ArrowLeft", "ArrowRight"].includes(XX.key) && (XX.preventDefault(), XX.stopPropagation(), AX.handleTravellerMoveKeyboard("ArrowRight" === XX.key ? 1 : -1, CX))
              },
              onFocus: function() {
                AX.setState({
                  isTravellerFocused: !0
                })
              },
              onBlur: function() {
                AX.setState({
                  isTravellerFocused: !1
                })
              },
              style: {
                cursor: "col-resize"
              }
            }, RX.renderTraveller(dX, bX))
          }
        }, {
          key: "renderSlide",
          value: function(XX, RX) {
            var CX = this.props,
              aX = CX.y,
              nX = CX.height,
              AX = CX.stroke,
              oX = CX.travellerWidth,
              iX = Math.min(XX, RX) + oX,
              LX = Math.max(Math.abs(RX - XX) - oX, 0);
            return fX.createElement("rect", {
              className: "recharts-brush-slide",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.handleSlideDragStart,
              onTouchStart: this.handleSlideDragStart,
              style: {
                cursor: "move"
              },
              stroke: "none",
              fill: AX,
              fillOpacity: .2,
              x: iX,
              y: aX,
              width: LX,
              height: nX
            })
          }
        }, {
          key: "renderText",
          value: function() {
            var XX = this.props,
              RX = XX.startIndex,
              CX = XX.endIndex,
              aX = XX.y,
              nX = XX.height,
              AX = XX.travellerWidth,
              oX = XX.stroke,
              iX = this.state,
              LX = iX.startX,
              cX = iX.endX,
              dX = {
                pointerEvents: "none",
                fill: oX
              };
            return fX.createElement(TX.c, {
              className: "recharts-brush-texts"
            }, fX.createElement(JX.c, kX({
              textAnchor: "end",
              verticalAnchor: "middle",
              x: Math.min(LX, cX) - 5,
              y: aX + nX / 2
            }, dX), this.getTextOfTick(RX)), fX.createElement(JX.c, kX({
              textAnchor: "start",
              verticalAnchor: "middle",
              x: Math.max(LX, cX) + AX + 5,
              y: aX + nX / 2
            }, dX), this.getTextOfTick(CX)))
          }
        }, {
          key: "render",
          value: function() {
            var XX = this.props,
              RX = XX.data,
              CX = XX.className,
              aX = XX.children,
              nX = XX.x,
              AX = XX.y,
              oX = XX.width,
              iX = XX.height,
              LX = XX.alwaysShowText,
              cX = this.state,
              dX = cX.startX,
              hX = cX.endX,
              PX = cX.isTextActive,
              GX = cX.isSlideMoving,
              NX = cX.isTravellerMoving,
              bX = cX.isTravellerFocused;
            if (!RX || !RX.length || !(0, BX.B)(nX) || !(0, BX.B)(AX) || !(0, BX.B)(oX) || !(0, BX.B)(iX) || oX <= 0 || iX <= 0) return null;
            var QX = (0, eX.c)("recharts-brush", CX),
              uX = 1 === fX.Children.count(aX),
              jX = function(XX, RX) {
                if (!XX) return null;
                var CX = XX.replace(/(\w)/, (function(XX) {
                    return XX.toUpperCase()
                  })),
                  fX = xX.reduce((function(XX, fX) {
                    return UX(UX({}, XX), {}, FX({}, fX + CX, RX))
                  }), {});
                return fX[XX] = RX, fX
              }("userSelect", "none");
            return fX.createElement(TX.c, {
              className: QX,
              onMouseLeave: this.handleLeaveWrapper,
              onTouchMove: this.handleTouchMove,
              style: jX
            }, this.renderBackground(), uX && this.renderPanorama(), this.renderSlide(dX, hX), this.renderTravellerLayer(dX, "startX"), this.renderTravellerLayer(hX, "endX"), (PX || GX || NX || bX || LX) && this.renderText())
          }
        }], nX = [{
          key: "renderDefaultTraveller",
          value: function(XX) {
            var RX = XX.x,
              CX = XX.y,
              aX = XX.width,
              nX = XX.height,
              AX = XX.stroke,
              oX = Math.floor(CX + nX / 2) - 1;
            return fX.createElement(fX.Fragment, null, fX.createElement("rect", {
              x: RX,
              y: CX,
              width: aX,
              height: nX,
              fill: AX,
              stroke: "none"
            }), fX.createElement("line", {
              x1: RX + 1,
              y1: oX,
              x2: RX + aX - 1,
              y2: oX,
              fill: "none",
              stroke: "#fff"
            }), fX.createElement("line", {
              x1: RX + 1,
              y1: oX + 2,
              x2: RX + aX - 1,
              y2: oX + 2,
              fill: "none",
              stroke: "#fff"
            }))
          }
        }, {
          key: "renderTraveller",
          value: function(XX, CX) {
            return fX.isValidElement(XX) ? fX.cloneElement(XX, CX) : oX()(XX) ? XX(CX) : RX.renderDefaultTraveller(CX)
          }
        }, {
          key: "getDerivedStateFromProps",
          value: function(XX, RX) {
            var CX = XX.data,
              fX = XX.width,
              aX = XX.x,
              nX = XX.travellerWidth,
              AX = XX.updateId,
              oX = XX.startIndex,
              iX = XX.endIndex;
            if (CX !== RX.prevData || AX !== RX.prevUpdateId) return vX({
              prevData: CX,
              prevTravellerWidth: nX,
              prevUpdateId: AX,
              prevX: aX,
              prevWidth: fX
            }, CX && CX.length ? function(XX) {
              var RX = XX.data,
                CX = XX.startIndex,
                fX = XX.endIndex,
                aX = XX.x,
                nX = XX.width,
                AX = XX.travellerWidth;
              if (!RX || !RX.length) return {};
              var oX = RX.length,
                iX = (0, ZX.d)().domain(LX()(0, oX)).range([aX, aX + nX - AX]),
                cX = iX.domain().map((function(XX) {
                  return iX(XX)
                }));
              return {
                isTextActive: !1,
                isSlideMoving: !1,
                isTravellerMoving: !1,
                isTravellerFocused: !1,
                startX: iX(CX),
                endX: iX(fX),
                scale: iX,
                scaleValues: cX
              }
            }({
              data: CX,
              width: fX,
              x: aX,
              travellerWidth: nX,
              startIndex: oX,
              endIndex: iX
            }) : {
              scale: null,
              scaleValues: null
            });
            if (RX.scale && (fX !== RX.prevWidth || aX !== RX.prevX || nX !== RX.prevTravellerWidth)) {
              RX.scale.range([aX, aX + fX - nX]);
              var cX = RX.scale.domain().map((function(XX) {
                return RX.scale(XX)
              }));
              return {
                prevData: CX,
                prevTravellerWidth: nX,
                prevUpdateId: AX,
                prevX: aX,
                prevWidth: fX,
                startX: RX.scale(XX.startIndex),
                endX: RX.scale(XX.endIndex),
                scaleValues: cX
              }
            }
            return null
          }
        }, {
          key: "getIndexInRange",
          value: function(XX, RX) {
            for (var CX = 0, fX = XX.length - 1; fX - CX > 1;) {
              var aX = Math.floor((CX + fX) / 2);
              XX[aX] > RX ? fX = aX : CX = aX
            }
            return RX >= XX[fX] ? fX : CX
          }
        }], aX && KX(CX.prototype, aX), nX && KX(CX, nX), Object.defineProperty(CX, "prototype", {
          writable: !1
        }), CX;
        var CX, aX, nX
      }(fX.PureComponent);
    IX(sX, "displayName", "Brush"), IX(sX, "defaultProps", {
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
    var OX = CX(7041),
      gX = CX(7122),
      EX = CX(7140),
      tX = CX(7154),
      rX = CX(7162),
      XR = CX(6320);

    function RR() {
      return RR = Object.assign ? Object.assign.bind() : function(XX) {
        for (var RX = 1; RX < arguments.length; RX++) {
          var CX = arguments[RX];
          for (var fX in CX) Object.prototype.hasOwnProperty.call(CX, fX) && (XX[fX] = CX[fX])
        }
        return XX
      }, RR.apply(this, arguments)
    }

    function CR(XX) {
      return CR = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, CR(XX)
    }

    function fR(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function aR(XX) {
      for (var RX = 1; RX < arguments.length; RX++) {
        var CX = null != arguments[RX] ? arguments[RX] : {};
        RX % 2 ? fR(Object(CX), !0).forEach((function(RX) {
          cR(XX, RX, CX[RX])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : fR(Object(CX)).forEach((function(RX) {
          Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
        }))
      }
      return XX
    }

    function nR(XX, RX) {
      for (var CX = 0; CX < RX.length; CX++) {
        var fX = RX[CX];
        fX.enumerable = fX.enumerable || !1, fX.configurable = !0, "value" in fX && (fX.writable = !0), Object.defineProperty(XX, dR(fX.key), fX)
      }
    }

    function AR(XX, RX, CX) {
      return RX = iR(RX),
        function(XX, RX) {
          if (RX && ("object" === CR(RX) || "function" === typeof RX)) return RX;
          if (void 0 !== RX) throw new TypeError("Derived constructors may only return object or undefined");
          return function(XX) {
            if (void 0 === XX) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return XX
          }(XX)
        }(XX, oR() ? Reflect.construct(RX, CX || [], iR(XX).constructor) : RX.apply(XX, CX))
    }

    function oR() {
      try {
        var XX = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (XX) {}
      return (oR = function() {
        return !!XX
      })()
    }

    function iR(XX) {
      return iR = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(XX) {
        return XX.__proto__ || Object.getPrototypeOf(XX)
      }, iR(XX)
    }

    function LR(XX, RX) {
      return LR = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(XX, RX) {
        return XX.__proto__ = RX, XX
      }, LR(XX, RX)
    }

    function cR(XX, RX, CX) {
      return (RX = dR(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }

    function dR(XX) {
      var RX = function(XX, RX) {
        if ("object" != CR(XX) || !XX) return XX;
        var CX = XX[Symbol.toPrimitive];
        if (void 0 !== CX) {
          var fX = CX.call(XX, RX || "default");
          if ("object" != CR(fX)) return fX;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === RX ? String : Number)(XX)
      }(XX, "string");
      return "symbol" == CR(RX) ? RX : RX + ""
    }
    var hR = function(XX) {
      function RX() {
        return function(XX, RX) {
          if (!(XX instanceof RX)) throw new TypeError("Cannot call a class as a function")
        }(this, RX), AR(this, RX, arguments)
      }
      return function(XX, RX) {
        if ("function" !== typeof RX && null !== RX) throw new TypeError("Super expression must either be null or a function");
        XX.prototype = Object.create(RX && RX.prototype, {
          constructor: {
            value: XX,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(XX, "prototype", {
          writable: !1
        }), RX && LR(XX, RX)
      }(RX, XX), CX = RX, (aX = [{
        key: "render",
        value: function() {
          var XX = this.props,
            CX = XX.x,
            aX = XX.y,
            nX = XX.r,
            AX = XX.alwaysShow,
            oX = XX.clipPathId,
            iX = (0, BX.z)(CX),
            LX = (0, BX.z)(aX);
          if ((0, XR.c)(void 0 === AX, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.'), !iX || !LX) return null;
          var cX = function(XX) {
            var RX = XX.x,
              CX = XX.y,
              fX = XX.xAxis,
              aX = XX.yAxis,
              nX = (0, rX.b)({
                x: fX.scale,
                y: aX.scale
              }),
              AX = nX.apply({
                x: RX,
                y: CX
              }, {
                bandAware: !0
              });
            return (0, tX.c)(XX, "discard") && !nX.isInRange(AX) ? null : AX
          }(this.props);
          if (!cX) return null;
          var dX = cX.x,
            hX = cX.y,
            PX = this.props,
            GX = PX.shape,
            NX = PX.className,
            bX = aR(aR({
              clipPath: (0, tX.c)(this.props, "hidden") ? "url(#".concat(oX, ")") : void 0
            }, (0, WX.b)(this.props, !0)), {}, {
              cx: dX,
              cy: hX
            });
          return fX.createElement(TX.c, {
            className: (0, eX.c)("recharts-reference-dot", NX)
          }, RX.renderDot(GX, bX), EX.c.renderCallByParent(this.props, {
            x: dX - nX,
            y: hX - nX,
            width: 2 * nX,
            height: 2 * nX
          }))
        }
      }]) && nR(CX.prototype, aX), nX && nR(CX, nX), Object.defineProperty(CX, "prototype", {
        writable: !1
      }), CX;
      var CX, aX, nX
    }(fX.Component);
    cR(hR, "displayName", "ReferenceDot"), cR(hR, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#fff",
      stroke: "#ccc",
      fillOpacity: 1,
      strokeWidth: 1
    }), cR(hR, "renderDot", (function(XX, RX) {
      return fX.isValidElement(XX) ? fX.cloneElement(XX, RX) : oX()(XX) ? XX(RX) : fX.createElement(SX.e, RR({}, RX, {
        cx: RX.cx,
        cy: RX.cy,
        className: "recharts-reference-dot-dot"
      }))
    }));
    var PR = CX(7247);

    function GR() {
      return GR = Object.assign ? Object.assign.bind() : function(XX) {
        for (var RX = 1; RX < arguments.length; RX++) {
          var CX = arguments[RX];
          for (var fX in CX) Object.prototype.hasOwnProperty.call(CX, fX) && (XX[fX] = CX[fX])
        }
        return XX
      }, GR.apply(this, arguments)
    }

    function NR(XX) {
      return NR = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, NR(XX)
    }

    function eR(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function bR(XX) {
      for (var RX = 1; RX < arguments.length; RX++) {
        var CX = null != arguments[RX] ? arguments[RX] : {};
        RX % 2 ? eR(Object(CX), !0).forEach((function(RX) {
          zR(XX, RX, CX[RX])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : eR(Object(CX)).forEach((function(RX) {
          Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
        }))
      }
      return XX
    }

    function QR(XX, RX) {
      for (var CX = 0; CX < RX.length; CX++) {
        var fX = RX[CX];
        fX.enumerable = fX.enumerable || !1, fX.configurable = !0, "value" in fX && (fX.writable = !0), Object.defineProperty(XX, WR(fX.key), fX)
      }
    }

    function TR(XX, RX, CX) {
      return RX = jR(RX),
        function(XX, RX) {
          if (RX && ("object" === NR(RX) || "function" === typeof RX)) return RX;
          if (void 0 !== RX) throw new TypeError("Derived constructors may only return object or undefined");
          return function(XX) {
            if (void 0 === XX) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return XX
          }(XX)
        }(XX, uR() ? Reflect.construct(RX, CX || [], jR(XX).constructor) : RX.apply(XX, CX))
    }

    function uR() {
      try {
        var XX = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (XX) {}
      return (uR = function() {
        return !!XX
      })()
    }

    function jR(XX) {
      return jR = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(XX) {
        return XX.__proto__ || Object.getPrototypeOf(XX)
      }, jR(XX)
    }

    function SR(XX, RX) {
      return SR = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(XX, RX) {
        return XX.__proto__ = RX, XX
      }, SR(XX, RX)
    }

    function zR(XX, RX, CX) {
      return (RX = WR(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }

    function WR(XX) {
      var RX = function(XX, RX) {
        if ("object" != NR(XX) || !XX) return XX;
        var CX = XX[Symbol.toPrimitive];
        if (void 0 !== CX) {
          var fX = CX.call(XX, RX || "default");
          if ("object" != NR(fX)) return fX;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === RX ? String : Number)(XX)
      }(XX, "string");
      return "symbol" == NR(RX) ? RX : RX + ""
    }
    var ZR = function(XX) {
      function RX() {
        return function(XX, RX) {
          if (!(XX instanceof RX)) throw new TypeError("Cannot call a class as a function")
        }(this, RX), TR(this, RX, arguments)
      }
      return function(XX, RX) {
        if ("function" !== typeof RX && null !== RX) throw new TypeError("Super expression must either be null or a function");
        XX.prototype = Object.create(RX && RX.prototype, {
          constructor: {
            value: XX,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(XX, "prototype", {
          writable: !1
        }), RX && SR(XX, RX)
      }(RX, XX), CX = RX, (aX = [{
        key: "render",
        value: function() {
          var XX = this.props,
            CX = XX.x1,
            aX = XX.x2,
            nX = XX.y1,
            AX = XX.y2,
            oX = XX.className,
            iX = XX.alwaysShow,
            LX = XX.clipPathId;
          (0, XR.c)(void 0 === iX, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
          var cX = (0, BX.z)(CX),
            dX = (0, BX.z)(aX),
            hX = (0, BX.z)(nX),
            PX = (0, BX.z)(AX),
            GX = this.props.shape;
          if (!cX && !dX && !hX && !PX && !GX) return null;
          var NX = function(XX, RX, CX, fX, aX) {
            var nX = aX.x1,
              AX = aX.x2,
              oX = aX.y1,
              iX = aX.y2,
              LX = aX.xAxis,
              cX = aX.yAxis;
            if (!LX || !cX) return null;
            var dX = (0, rX.b)({
                x: LX.scale,
                y: cX.scale
              }),
              hX = {
                x: XX ? dX.x.apply(nX, {
                  position: "start"
                }) : dX.x.rangeMin,
                y: CX ? dX.y.apply(oX, {
                  position: "start"
                }) : dX.y.rangeMin
              },
              PX = {
                x: RX ? dX.x.apply(AX, {
                  position: "end"
                }) : dX.x.rangeMax,
                y: fX ? dX.y.apply(iX, {
                  position: "end"
                }) : dX.y.rangeMax
              };
            return !(0, tX.c)(aX, "discard") || dX.isInRange(hX) && dX.isInRange(PX) ? (0, rX.j)(hX, PX) : null
          }(cX, dX, hX, PX, this.props);
          if (!NX && !GX) return null;
          var bX = (0, tX.c)(this.props, "hidden") ? "url(#".concat(LX, ")") : void 0;
          return fX.createElement(TX.c, {
            className: (0, eX.c)("recharts-reference-area", oX)
          }, RX.renderRect(GX, bR(bR({
            clipPath: bX
          }, (0, WX.b)(this.props, !0)), NX)), EX.c.renderCallByParent(this.props, NX))
        }
      }]) && QR(CX.prototype, aX), nX && QR(CX, nX), Object.defineProperty(CX, "prototype", {
        writable: !1
      }), CX;
      var CX, aX, nX
    }(fX.Component);

    function JR(XX) {
      return function(XX) {
        if (Array.isArray(XX)) return pR(XX)
      }(XX) || function(XX) {
        if ("undefined" !== typeof Symbol && null != XX[Symbol.iterator] || null != XX["@@iterator"]) return Array.from(XX)
      }(XX) || function(XX, RX) {
        if (!XX) return;
        if ("string" === typeof XX) return pR(XX, RX);
        var CX = Object.prototype.toString.call(XX).slice(8, -1);
        "Object" === CX && XX.constructor && (CX = XX.constructor.name);
        if ("Map" === CX || "Set" === CX) return Array.from(XX);
        if ("Arguments" === CX || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(CX)) return pR(XX, RX)
      }(XX) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function pR(XX, RX) {
      (null == RX || RX > XX.length) && (RX = XX.length);
      for (var CX = 0, fX = new Array(RX); CX < RX; CX++) fX[CX] = XX[CX];
      return fX
    }
    zR(ZR, "displayName", "ReferenceArea"), zR(ZR, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#ccc",
      fillOpacity: .5,
      stroke: "none",
      strokeWidth: 1
    }), zR(ZR, "renderRect", (function(XX, RX) {
      return fX.isValidElement(XX) ? fX.cloneElement(XX, RX) : oX()(XX) ? XX(RX) : fX.createElement(zX.b, GR({}, RX, {
        className: "recharts-reference-area-rect"
      }))
    }));
    var BR = function(XX, RX, CX, fX, aX) {
        var nX = (0, WX.d)(XX, PR.c),
          AX = (0, WX.d)(XX, hR),
          oX = [].concat(JR(nX), JR(AX)),
          iX = (0, WX.d)(XX, ZR),
          LX = "".concat(fX, "Id"),
          cX = fX[0],
          dX = RX;
        if (oX.length && (dX = oX.reduce((function(XX, RX) {
            if (RX.props[LX] === CX && (0, tX.c)(RX.props, "extendDomain") && (0, BX.B)(RX.props[cX])) {
              var fX = RX.props[cX];
              return [Math.min(XX[0], fX), Math.max(XX[1], fX)]
            }
            return XX
          }), dX)), iX.length) {
          var hX = "".concat(cX, "1"),
            PX = "".concat(cX, "2");
          dX = iX.reduce((function(XX, RX) {
            if (RX.props[LX] === CX && (0, tX.c)(RX.props, "extendDomain") && (0, BX.B)(RX.props[hX]) && (0, BX.B)(RX.props[PX])) {
              var fX = RX.props[hX],
                aX = RX.props[PX];
              return [Math.min(XX[0], fX, aX), Math.max(XX[1], fX, aX)]
            }
            return XX
          }), dX)
        }
        return aX && aX.length && (dX = aX.reduce((function(XX, RX) {
          return (0, BX.B)(RX) ? [Math.min(XX[0], RX), Math.max(XX[1], RX)] : XX
        }), dX)), dX
      },
      VR = CX(7146),
      MR = CX(6346),
      UR = CX(29),
      FR = new(CX.n(UR)()),
      xR = "recharts.syncMouseEvents",
      yR = CX(6348);

    function kR(XX) {
      return kR = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, kR(XX)
    }

    function mR(XX, RX) {
      for (var CX = 0; CX < RX.length; CX++) {
        var fX = RX[CX];
        fX.enumerable = fX.enumerable || !1, fX.configurable = !0, "value" in fX && (fX.writable = !0), Object.defineProperty(XX, KR(fX.key), fX)
      }
    }

    function vR(XX, RX, CX) {
      return (RX = KR(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }

    function KR(XX) {
      var RX = function(XX, RX) {
        if ("object" != kR(XX) || !XX) return XX;
        var CX = XX[Symbol.toPrimitive];
        if (void 0 !== CX) {
          var fX = CX.call(XX, RX || "default");
          if ("object" != kR(fX)) return fX;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === RX ? String : Number)(XX)
      }(XX, "string");
      return "symbol" == kR(RX) ? RX : RX + ""
    }
    var qR = function() {
      return XX = function XX() {
        ! function(XX, RX) {
          if (!(XX instanceof RX)) throw new TypeError("Cannot call a class as a function")
        }(this, XX), vR(this, "activeIndex", 0), vR(this, "coordinateList", []), vR(this, "layout", "horizontal")
      }, (RX = [{
        key: "setDetails",
        value: function(XX) {
          var RX, CX = XX.coordinateList,
            fX = void 0 === CX ? null : CX,
            aX = XX.container,
            nX = void 0 === aX ? null : aX,
            AX = XX.layout,
            oX = void 0 === AX ? null : AX,
            iX = XX.offset,
            LX = void 0 === iX ? null : iX,
            cX = XX.mouseHandlerCallback,
            dX = void 0 === cX ? null : cX;
          this.coordinateList = null !== (RX = null !== fX && void 0 !== fX ? fX : this.coordinateList) && void 0 !== RX ? RX : [], this.container = null !== nX && void 0 !== nX ? nX : this.container, this.layout = null !== oX && void 0 !== oX ? oX : this.layout, this.offset = null !== LX && void 0 !== LX ? LX : this.offset, this.mouseHandlerCallback = null !== dX && void 0 !== dX ? dX : this.mouseHandlerCallback, this.activeIndex = Math.min(Math.max(this.activeIndex, 0), this.coordinateList.length - 1)
        }
      }, {
        key: "focus",
        value: function() {
          this.spoofMouse()
        }
      }, {
        key: "keyboardEvent",
        value: function(XX) {
          if (0 !== this.coordinateList.length) switch (XX.key) {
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
        value: function(XX) {
          this.activeIndex = XX
        }
      }, {
        key: "spoofMouse",
        value: function() {
          var XX, RX;
          if ("horizontal" === this.layout && 0 !== this.coordinateList.length) {
            var CX = this.container.getBoundingClientRect(),
              fX = CX.x,
              aX = CX.y,
              nX = CX.height,
              AX = this.coordinateList[this.activeIndex].coordinate,
              oX = (null === (XX = window) || void 0 === XX ? void 0 : XX.scrollX) || 0,
              iX = (null === (RX = window) || void 0 === RX ? void 0 : RX.scrollY) || 0,
              LX = fX + AX + oX,
              cX = aX + this.offset.top + nX / 2 + iX;
            this.mouseHandlerCallback({
              pageX: LX,
              pageY: cX
            })
          }
        }
      }]) && mR(XX.prototype, RX), CX && mR(XX, CX), Object.defineProperty(XX, "prototype", {
        writable: !1
      }), XX;
      var XX, RX, CX
    }();
    var lR = CX(7214),
      YR = CX(7289);

    function DR(XX) {
      return DR = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, DR(XX)
    }
    var IR = ["x", "y", "top", "left", "width", "height", "className"];

    function wR() {
      return wR = Object.assign ? Object.assign.bind() : function(XX) {
        for (var RX = 1; RX < arguments.length; RX++) {
          var CX = arguments[RX];
          for (var fX in CX) Object.prototype.hasOwnProperty.call(CX, fX) && (XX[fX] = CX[fX])
        }
        return XX
      }, wR.apply(this, arguments)
    }

    function HR(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function sR(XX, RX, CX) {
      return (RX = function(XX) {
        var RX = function(XX, RX) {
          if ("object" != DR(XX) || !XX) return XX;
          var CX = XX[Symbol.toPrimitive];
          if (void 0 !== CX) {
            var fX = CX.call(XX, RX || "default");
            if ("object" != DR(fX)) return fX;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === RX ? String : Number)(XX)
        }(XX, "string");
        return "symbol" == DR(RX) ? RX : RX + ""
      }(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }

    function OR(XX, RX) {
      if (null == XX) return {};
      var CX, fX, aX = function(XX, RX) {
        if (null == XX) return {};
        var CX = {};
        for (var fX in XX)
          if (Object.prototype.hasOwnProperty.call(XX, fX)) {
            if (RX.indexOf(fX) >= 0) continue;
            CX[fX] = XX[fX]
          } return CX
      }(XX, RX);
      if (Object.getOwnPropertySymbols) {
        var nX = Object.getOwnPropertySymbols(XX);
        for (fX = 0; fX < nX.length; fX++) CX = nX[fX], RX.indexOf(CX) >= 0 || Object.prototype.propertyIsEnumerable.call(XX, CX) && (aX[CX] = XX[CX])
      }
      return aX
    }
    var gR = function(XX, RX, CX, fX, aX, nX) {
        return "M".concat(XX, ",").concat(aX, "v").concat(fX, "M").concat(nX, ",").concat(RX, "h").concat(CX)
      },
      ER = function(XX) {
        var RX = XX.x,
          CX = void 0 === RX ? 0 : RX,
          aX = XX.y,
          nX = void 0 === aX ? 0 : aX,
          AX = XX.top,
          oX = void 0 === AX ? 0 : AX,
          iX = XX.left,
          LX = void 0 === iX ? 0 : iX,
          cX = XX.width,
          dX = void 0 === cX ? 0 : cX,
          hX = XX.height,
          PX = void 0 === hX ? 0 : hX,
          GX = XX.className,
          NX = function(XX) {
            for (var RX = 1; RX < arguments.length; RX++) {
              var CX = null != arguments[RX] ? arguments[RX] : {};
              RX % 2 ? HR(Object(CX), !0).forEach((function(RX) {
                sR(XX, RX, CX[RX])
              })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : HR(Object(CX)).forEach((function(RX) {
                Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
              }))
            }
            return XX
          }({
            x: CX,
            y: nX,
            top: oX,
            left: LX,
            width: dX,
            height: PX
          }, OR(XX, IR));
        return (0, BX.B)(CX) && (0, BX.B)(nX) && (0, BX.B)(dX) && (0, BX.B)(PX) && (0, BX.B)(oX) && (0, BX.B)(LX) ? fX.createElement("path", wR({}, (0, WX.b)(NX, !0), {
          className: (0, eX.c)("recharts-cross", GX),
          d: gR(CX, nX, dX, PX, oX, LX)
        })) : null
      };

    function tR(XX) {
      var RX = XX.cx,
        CX = XX.cy,
        fX = XX.radius,
        aX = XX.startAngle,
        nX = XX.endAngle;
      return {
        points: [(0, VR.i)(RX, CX, fX, aX), (0, VR.i)(RX, CX, fX, nX)],
        cx: RX,
        cy: CX,
        radius: fX,
        startAngle: aX,
        endAngle: nX
      }
    }
    var rR = CX(7243);

    function XC(XX, RX, CX) {
      var fX, aX, nX, AX;
      if ("horizontal" === XX) nX = fX = RX.x, aX = CX.top, AX = CX.top + CX.height;
      else if ("vertical" === XX) AX = aX = RX.y, fX = CX.left, nX = CX.left + CX.width;
      else if (null != RX.cx && null != RX.cy) {
        if ("centric" !== XX) return tR(RX);
        var oX = RX.cx,
          iX = RX.cy,
          LX = RX.innerRadius,
          cX = RX.outerRadius,
          dX = RX.angle,
          hX = (0, VR.i)(oX, iX, LX, dX),
          PX = (0, VR.i)(oX, iX, cX, dX);
        fX = hX.x, aX = hX.y, nX = PX.x, AX = PX.y
      }
      return [{
        x: fX,
        y: aX
      }, {
        x: nX,
        y: AX
      }]
    }

    function RC(XX) {
      return RC = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, RC(XX)
    }

    function CC(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function fC(XX) {
      for (var RX = 1; RX < arguments.length; RX++) {
        var CX = null != arguments[RX] ? arguments[RX] : {};
        RX % 2 ? CC(Object(CX), !0).forEach((function(RX) {
          aC(XX, RX, CX[RX])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : CC(Object(CX)).forEach((function(RX) {
          Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
        }))
      }
      return XX
    }

    function aC(XX, RX, CX) {
      return (RX = function(XX) {
        var RX = function(XX, RX) {
          if ("object" != RC(XX) || !XX) return XX;
          var CX = XX[Symbol.toPrimitive];
          if (void 0 !== CX) {
            var fX = CX.call(XX, RX || "default");
            if ("object" != RC(fX)) return fX;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === RX ? String : Number)(XX)
        }(XX, "string");
        return "symbol" == RC(RX) ? RX : RX + ""
      }(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }

    function nC(XX) {
      var RX, CX, aX, nX = XX.element,
        AX = XX.tooltipEventType,
        oX = XX.isActive,
        iX = XX.activeCoordinate,
        LX = XX.activePayload,
        cX = XX.offset,
        dX = XX.activeTooltipIndex,
        hX = XX.tooltipAxisBandSize,
        PX = XX.layout,
        GX = XX.chartName,
        NX = null !== (RX = nX.props.cursor) && void 0 !== RX ? RX : null === (CX = nX.type.defaultProps) || void 0 === CX ? void 0 : CX.cursor;
      if (!nX || !NX || !oX || !iX || "ScatterChart" !== GX && "axis" !== AX) return null;
      var bX = YR.c;
      if ("ScatterChart" === GX) aX = iX, bX = ER;
      else if ("BarChart" === GX) aX = function(XX, RX, CX, fX) {
        var aX = fX / 2;
        return {
          stroke: "none",
          fill: "#ccc",
          x: "horizontal" === XX ? RX.x - aX : CX.left + .5,
          y: "horizontal" === XX ? CX.top + .5 : RX.y - aX,
          width: "horizontal" === XX ? fX : CX.width - 1,
          height: "horizontal" === XX ? CX.height - 1 : fX
        }
      }(PX, iX, cX, hX), bX = zX.b;
      else if ("radial" === PX) {
        var QX = tR(iX),
          TX = QX.cx,
          uX = QX.cy,
          jX = QX.radius;
        aX = {
          cx: TX,
          cy: uX,
          startAngle: QX.startAngle,
          endAngle: QX.endAngle,
          innerRadius: jX,
          outerRadius: jX
        }, bX = rR.c
      } else aX = {
        points: XC(PX, iX, cX)
      }, bX = YR.c;
      var SX = fC(fC(fC(fC({
        stroke: "#ccc",
        pointerEvents: "none"
      }, cX), aX), (0, WX.b)(NX, !1)), {}, {
        payload: LX,
        payloadIndex: dX,
        className: (0, eX.c)("recharts-tooltip-cursor", NX.className)
      });
      return (0, fX.isValidElement)(NX) ? (0, fX.cloneElement)(NX, SX) : (0, fX.createElement)(bX, SX)
    }
    var AC = CX(7264),
      oC = ["item"],
      iC = ["children", "className", "width", "height", "style", "compact", "title", "desc"];

    function LC(XX) {
      return LC = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, LC(XX)
    }

    function cC() {
      return cC = Object.assign ? Object.assign.bind() : function(XX) {
        for (var RX = 1; RX < arguments.length; RX++) {
          var CX = arguments[RX];
          for (var fX in CX) Object.prototype.hasOwnProperty.call(CX, fX) && (XX[fX] = CX[fX])
        }
        return XX
      }, cC.apply(this, arguments)
    }

    function dC(XX, RX) {
      return function(XX) {
        if (Array.isArray(XX)) return XX
      }(XX) || function(XX, RX) {
        var CX = null == XX ? null : "undefined" != typeof Symbol && XX[Symbol.iterator] || XX["@@iterator"];
        if (null != CX) {
          var fX, aX, nX, AX, oX = [],
            iX = !0,
            LX = !1;
          try {
            if (nX = (CX = CX.call(XX)).next, 0 === RX) {
              if (Object(CX) !== CX) return;
              iX = !1
            } else
              for (; !(iX = (fX = nX.call(CX)).done) && (oX.push(fX.value), oX.length !== RX); iX = !0);
          } catch (XX) {
            LX = !0, aX = XX
          } finally {
            try {
              if (!iX && null != CX.return && (AX = CX.return(), Object(AX) !== AX)) return
            } finally {
              if (LX) throw aX
            }
          }
          return oX
        }
      }(XX, RX) || TC(XX, RX) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function hC(XX, RX) {
      if (null == XX) return {};
      var CX, fX, aX = function(XX, RX) {
        if (null == XX) return {};
        var CX = {};
        for (var fX in XX)
          if (Object.prototype.hasOwnProperty.call(XX, fX)) {
            if (RX.indexOf(fX) >= 0) continue;
            CX[fX] = XX[fX]
          } return CX
      }(XX, RX);
      if (Object.getOwnPropertySymbols) {
        var nX = Object.getOwnPropertySymbols(XX);
        for (fX = 0; fX < nX.length; fX++) CX = nX[fX], RX.indexOf(CX) >= 0 || Object.prototype.propertyIsEnumerable.call(XX, CX) && (aX[CX] = XX[CX])
      }
      return aX
    }

    function PC(XX, RX) {
      for (var CX = 0; CX < RX.length; CX++) {
        var fX = RX[CX];
        fX.enumerable = fX.enumerable || !1, fX.configurable = !0, "value" in fX && (fX.writable = !0), Object.defineProperty(XX, WC(fX.key), fX)
      }
    }

    function GC(XX, RX, CX) {
      return RX = eC(RX),
        function(XX, RX) {
          if (RX && ("object" === LC(RX) || "function" === typeof RX)) return RX;
          if (void 0 !== RX) throw new TypeError("Derived constructors may only return object or undefined");
          return function(XX) {
            if (void 0 === XX) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return XX
          }(XX)
        }(XX, NC() ? Reflect.construct(RX, CX || [], eC(XX).constructor) : RX.apply(XX, CX))
    }

    function NC() {
      try {
        var XX = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (XX) {}
      return (NC = function() {
        return !!XX
      })()
    }

    function eC(XX) {
      return eC = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(XX) {
        return XX.__proto__ || Object.getPrototypeOf(XX)
      }, eC(XX)
    }

    function bC(XX, RX) {
      return bC = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(XX, RX) {
        return XX.__proto__ = RX, XX
      }, bC(XX, RX)
    }

    function QC(XX) {
      return function(XX) {
        if (Array.isArray(XX)) return uC(XX)
      }(XX) || function(XX) {
        if ("undefined" !== typeof Symbol && null != XX[Symbol.iterator] || null != XX["@@iterator"]) return Array.from(XX)
      }(XX) || TC(XX) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function TC(XX, RX) {
      if (XX) {
        if ("string" === typeof XX) return uC(XX, RX);
        var CX = Object.prototype.toString.call(XX).slice(8, -1);
        return "Object" === CX && XX.constructor && (CX = XX.constructor.name), "Map" === CX || "Set" === CX ? Array.from(XX) : "Arguments" === CX || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(CX) ? uC(XX, RX) : void 0
      }
    }

    function uC(XX, RX) {
      (null == RX || RX > XX.length) && (RX = XX.length);
      for (var CX = 0, fX = new Array(RX); CX < RX; CX++) fX[CX] = XX[CX];
      return fX
    }

    function jC(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function SC(XX) {
      for (var RX = 1; RX < arguments.length; RX++) {
        var CX = null != arguments[RX] ? arguments[RX] : {};
        RX % 2 ? jC(Object(CX), !0).forEach((function(RX) {
          zC(XX, RX, CX[RX])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : jC(Object(CX)).forEach((function(RX) {
          Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
        }))
      }
      return XX
    }

    function zC(XX, RX, CX) {
      return (RX = WC(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }

    function WC(XX) {
      var RX = function(XX, RX) {
        if ("object" != LC(XX) || !XX) return XX;
        var CX = XX[Symbol.toPrimitive];
        if (void 0 !== CX) {
          var fX = CX.call(XX, RX || "default");
          if ("object" != LC(fX)) return fX;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === RX ? String : Number)(XX)
      }(XX, "string");
      return "symbol" == LC(RX) ? RX : RX + ""
    }
    var ZC = {
        xAxis: ["bottom", "top"],
        yAxis: ["left", "right"]
      },
      JC = {
        width: "100%",
        height: "100%"
      },
      pC = {
        x: 0,
        y: 0
      };

    function BC(XX) {
      return XX
    }
    var VC = function(XX, RX) {
      var CX = RX.graphicalItems,
        fX = RX.dataStartIndex,
        aX = RX.dataEndIndex,
        nX = (null !== CX && void 0 !== CX ? CX : []).reduce((function(XX, RX) {
          var CX = RX.props.data;
          return CX && CX.length ? [].concat(QC(XX), QC(CX)) : XX
        }), []);
      return nX.length > 0 ? nX : XX && XX.length && (0, BX.B)(fX) && (0, BX.B)(aX) ? XX.slice(fX, aX + 1) : []
    };

    function MC(XX) {
      return "number" === XX ? [0, "auto"] : void 0
    }
    var UC = function(XX, RX, CX, fX) {
        var aX = XX.graphicalItems,
          nX = XX.tooltipAxis,
          AX = VC(RX, XX);
        return CX < 0 || !aX || !aX.length || CX >= AX.length ? null : aX.reduce((function(aX, oX) {
          var iX, LX, cX = null !== (iX = oX.props.data) && void 0 !== iX ? iX : RX;
          if (cX && XX.dataStartIndex + XX.dataEndIndex !== 0 && XX.dataEndIndex - XX.dataStartIndex >= CX && (cX = cX.slice(XX.dataStartIndex, XX.dataEndIndex + 1)), nX.dataKey && !nX.allowDuplicatedCategory) {
            var dX = void 0 === cX ? AX : cX;
            LX = (0, BX.h)(dX, nX.dataKey, fX)
          } else LX = cX && cX[CX] || AX[CX];
          return LX ? [].concat(QC(aX), [(0, pX.W)(oX, LX)]) : aX
        }), [])
      },
      FC = function(XX, RX, CX, fX) {
        var aX = fX || {
            x: XX.chartX,
            y: XX.chartY
          },
          nX = function(XX, RX) {
            return "horizontal" === RX ? XX.x : "vertical" === RX ? XX.y : "centric" === RX ? XX.angle : XX.radius
          }(aX, CX),
          AX = XX.orderedTooltipTicks,
          oX = XX.tooltipAxis,
          iX = XX.tooltipTicks,
          LX = (0, pX.c)(nX, AX, iX, oX);
        if (LX >= 0 && iX) {
          var cX = iX[LX] && iX[LX].value,
            dX = UC(XX, RX, LX, cX),
            hX = function(XX, RX, CX, fX) {
              var aX = RX.find((function(XX) {
                return XX && XX.index === CX
              }));
              if (aX) {
                if ("horizontal" === XX) return {
                  x: aX.coordinate,
                  y: fX.y
                };
                if ("vertical" === XX) return {
                  x: fX.x,
                  y: aX.coordinate
                };
                if ("centric" === XX) {
                  var nX = aX.coordinate,
                    AX = fX.radius;
                  return SC(SC(SC({}, fX), (0, VR.i)(fX.cx, fX.cy, AX, nX)), {}, {
                    angle: nX,
                    radius: AX
                  })
                }
                var oX = aX.coordinate,
                  iX = fX.angle;
                return SC(SC(SC({}, fX), (0, VR.i)(fX.cx, fX.cy, oX, iX)), {}, {
                  angle: iX,
                  radius: oX
                })
              }
              return pC
            }(CX, AX, LX, aX);
          return {
            activeTooltipIndex: LX,
            activeLabel: cX,
            activePayload: dX,
            activeCoordinate: hX
          }
        }
        return null
      },
      xC = function(XX, RX) {
        var CX = RX.axes,
          fX = RX.graphicalItems,
          aX = RX.axisType,
          AX = RX.axisIdKey,
          oX = RX.stackGroups,
          iX = RX.dataStartIndex,
          cX = RX.dataEndIndex,
          dX = XX.layout,
          hX = XX.children,
          PX = XX.stackOffset,
          GX = (0, pX._)(dX, aX);
        return CX.reduce((function(RX, CX) {
          var NX, eX = void 0 !== CX.type.defaultProps ? SC(SC({}, CX.type.defaultProps), CX.props) : CX.props,
            bX = eX.type,
            QX = eX.dataKey,
            TX = eX.allowDataOverflow,
            uX = eX.allowDuplicatedCategory,
            jX = eX.scale,
            SX = eX.ticks,
            zX = eX.includeHidden,
            WX = eX[AX];
          if (RX[WX]) return RX;
          var ZX, JX, VX, MX = VC(XX.data, {
              graphicalItems: fX.filter((function(XX) {
                var RX;
                return (AX in XX.props ? XX.props[AX] : null === (RX = XX.type.defaultProps) || void 0 === RX ? void 0 : RX[AX]) === WX
              })),
              dataStartIndex: iX,
              dataEndIndex: cX
            }),
            UX = MX.length;
          (function(XX, RX, CX) {
            if ("number" === CX && !0 === RX && Array.isArray(XX)) {
              var fX = null === XX || void 0 === XX ? void 0 : XX[0],
                aX = null === XX || void 0 === XX ? void 0 : XX[1];
              if (fX && aX && (0, BX.B)(fX) && (0, BX.B)(aX)) return !0
            }
            return !1
          })(eX.domain, TX, bX) && (ZX = (0, pX.gb)(eX.domain, null, TX), !GX || "number" !== bX && "auto" === jX || (VX = (0, pX.E)(MX, QX, "category")));
          var FX = MC(bX);
          if (!ZX || 0 === ZX.length) {
            var xX, yX = null !== (xX = eX.domain) && void 0 !== xX ? xX : FX;
            if (QX) {
              if (ZX = (0, pX.E)(MX, QX, bX), "category" === bX && GX) {
                var kX = (0, BX.s)(ZX);
                uX && kX ? (JX = ZX, ZX = LX()(0, UX)) : uX || (ZX = (0, pX.$)(yX, ZX, CX).reduce((function(XX, RX) {
                  return XX.indexOf(RX) >= 0 ? XX : [].concat(QC(XX), [RX])
                }), []))
              } else if ("category" === bX) ZX = uX ? ZX.filter((function(XX) {
                return "" !== XX && !nX()(XX)
              })) : (0, pX.$)(yX, ZX, CX).reduce((function(XX, RX) {
                return XX.indexOf(RX) >= 0 || "" === RX || nX()(RX) ? XX : [].concat(QC(XX), [RX])
              }), []);
              else if ("number" === bX) {
                var mX = (0, pX.bb)(MX, fX.filter((function(XX) {
                  var RX, CX, fX = AX in XX.props ? XX.props[AX] : null === (RX = XX.type.defaultProps) || void 0 === RX ? void 0 : RX[AX],
                    aX = "hide" in XX.props ? XX.props.hide : null === (CX = XX.type.defaultProps) || void 0 === CX ? void 0 : CX.hide;
                  return fX === WX && (zX || !aX)
                })), QX, aX, dX);
                mX && (ZX = mX)
              }!GX || "number" !== bX && "auto" === jX || (VX = (0, pX.E)(MX, QX, "category"))
            } else ZX = GX ? LX()(0, UX) : oX && oX[WX] && oX[WX].hasStack && "number" === bX ? "expand" === PX ? [0, 1] : (0, pX.I)(oX[WX].stackGroups, iX, cX) : (0, pX.G)(MX, fX.filter((function(XX) {
              var RX = AX in XX.props ? XX.props[AX] : XX.type.defaultProps[AX],
                CX = "hide" in XX.props ? XX.props.hide : XX.type.defaultProps.hide;
              return RX === WX && (zX || !CX)
            })), bX, dX, !0);
            if ("number" === bX) ZX = BR(hX, ZX, WX, aX, SX), yX && (ZX = (0, pX.gb)(yX, ZX, TX));
            else if ("category" === bX && yX) {
              var vX = yX;
              ZX.every((function(XX) {
                return vX.indexOf(XX) >= 0
              })) && (ZX = vX)
            }
          }
          return SC(SC({}, RX), {}, zC({}, WX, SC(SC({}, eX), {}, {
            axisType: aX,
            domain: ZX,
            categoricalDomain: VX,
            duplicateDomain: JX,
            originalDomain: null !== (NX = eX.domain) && void 0 !== NX ? NX : FX,
            isCategorical: GX,
            layout: dX
          })))
        }), {})
      },
      yC = function(XX, RX) {
        var CX = RX.axisType,
          fX = void 0 === CX ? "xAxis" : CX,
          aX = RX.AxisComp,
          nX = RX.graphicalItems,
          AX = RX.stackGroups,
          oX = RX.dataStartIndex,
          iX = RX.dataEndIndex,
          cX = XX.children,
          hX = "".concat(fX, "Id"),
          PX = (0, WX.d)(cX, aX),
          GX = {};
        return PX && PX.length ? GX = xC(XX, {
          axes: PX,
          graphicalItems: nX,
          axisType: fX,
          axisIdKey: hX,
          stackGroups: AX,
          dataStartIndex: oX,
          dataEndIndex: iX
        }) : nX && nX.length && (GX = function(XX, RX) {
          var CX = RX.graphicalItems,
            fX = RX.Axis,
            aX = RX.axisType,
            nX = RX.axisIdKey,
            AX = RX.stackGroups,
            oX = RX.dataStartIndex,
            iX = RX.dataEndIndex,
            cX = XX.layout,
            hX = XX.children,
            PX = VC(XX.data, {
              graphicalItems: CX,
              dataStartIndex: oX,
              dataEndIndex: iX
            }),
            GX = PX.length,
            NX = (0, pX._)(cX, aX),
            eX = -1;
          return CX.reduce((function(XX, RX) {
            var bX, QX = (void 0 !== RX.type.defaultProps ? SC(SC({}, RX.type.defaultProps), RX.props) : RX.props)[nX],
              TX = MC("number");
            return XX[QX] ? XX : (eX++, NX ? bX = LX()(0, GX) : AX && AX[QX] && AX[QX].hasStack ? (bX = (0, pX.I)(AX[QX].stackGroups, oX, iX), bX = BR(hX, bX, QX, aX)) : (bX = (0, pX.gb)(TX, (0, pX.G)(PX, CX.filter((function(XX) {
              var RX, CX, fX = nX in XX.props ? XX.props[nX] : null === (RX = XX.type.defaultProps) || void 0 === RX ? void 0 : RX[nX],
                aX = "hide" in XX.props ? XX.props.hide : null === (CX = XX.type.defaultProps) || void 0 === CX ? void 0 : CX.hide;
              return fX === QX && !aX
            })), "number", cX), fX.defaultProps.allowDataOverflow), bX = BR(hX, bX, QX, aX)), SC(SC({}, XX), {}, zC({}, QX, SC(SC({
              axisType: aX
            }, fX.defaultProps), {}, {
              hide: !0,
              orientation: dX()(ZC, "".concat(aX, ".").concat(eX % 2), null),
              domain: bX,
              originalDomain: TX,
              isCategorical: NX,
              layout: cX
            }))))
          }), {})
        }(XX, {
          Axis: aX,
          graphicalItems: nX,
          axisType: fX,
          axisIdKey: hX,
          stackGroups: AX,
          dataStartIndex: oX,
          dataEndIndex: iX
        })), GX
      },
      kC = function(XX) {
        var RX = XX.children,
          CX = XX.defaultShowTooltip,
          fX = (0, WX.g)(RX, sX),
          aX = 0,
          nX = 0;
        return XX.data && 0 !== XX.data.length && (nX = XX.data.length - 1), fX && fX.props && (fX.props.startIndex >= 0 && (aX = fX.props.startIndex), fX.props.endIndex >= 0 && (nX = fX.props.endIndex)), {
          chartX: 0,
          chartY: 0,
          dataStartIndex: aX,
          dataEndIndex: nX,
          activeTooltipIndex: -1,
          isTooltipActive: Boolean(CX)
        }
      },
      mC = function(XX) {
        return "horizontal" === XX ? {
          numericAxisName: "yAxis",
          cateAxisName: "xAxis"
        } : "vertical" === XX ? {
          numericAxisName: "xAxis",
          cateAxisName: "yAxis"
        } : "centric" === XX ? {
          numericAxisName: "radiusAxis",
          cateAxisName: "angleAxis"
        } : {
          numericAxisName: "angleAxis",
          cateAxisName: "radiusAxis"
        }
      },
      vC = function(XX, RX) {
        return "xAxis" === RX ? XX[RX].width : "yAxis" === RX ? XX[RX].height : void 0
      },
      KC = function(XX) {
        var RX = XX.chartName,
          CX = XX.GraphicalChild,
          aX = XX.defaultTooltipEventType,
          AX = void 0 === aX ? "axis" : aX,
          iX = XX.validateTooltipEventTypes,
          LX = void 0 === iX ? ["axis"] : iX,
          cX = XX.axisComponents,
          hX = XX.legendContent,
          GX = XX.formatAxisMap,
          ZX = XX.defaultProps,
          JX = function(XX, RX) {
            var CX = RX.graphicalItems,
              fX = RX.stackGroups,
              aX = RX.offset,
              AX = RX.updateId,
              oX = RX.dataStartIndex,
              iX = RX.dataEndIndex,
              LX = XX.barSize,
              dX = XX.layout,
              hX = XX.barGap,
              PX = XX.barCategoryGap,
              GX = XX.maxBarSize,
              NX = mC(dX),
              eX = NX.numericAxisName,
              QX = NX.cateAxisName,
              TX = function(XX) {
                return !(!XX || !XX.length) && XX.some((function(XX) {
                  var RX = (0, WX.k)(XX && XX.type);
                  return RX && RX.indexOf("Bar") >= 0
                }))
              }(CX),
              uX = [];
            return CX.forEach((function(CX, NX) {
              var jX = VC(XX.data, {
                  graphicalItems: [CX],
                  dataStartIndex: oX,
                  dataEndIndex: iX
                }),
                SX = void 0 !== CX.type.defaultProps ? SC(SC({}, CX.type.defaultProps), CX.props) : CX.props,
                zX = SX.dataKey,
                ZX = SX.maxBarSize,
                JX = SX["".concat(eX, "Id")],
                BX = SX["".concat(QX, "Id")],
                VX = cX.reduce((function(XX, CX) {
                  var fX = RX["".concat(CX.axisType, "Map")],
                    aX = SX["".concat(CX.axisType, "Id")];
                  fX && fX[aX] || "zAxis" === CX.axisType || (0, bX.d)(!1);
                  var nX = fX[aX];
                  return SC(SC({}, XX), {}, zC(zC({}, CX.axisType, nX), "".concat(CX.axisType, "Ticks"), (0, pX.R)(nX)))
                }), {}),
                MX = VX[QX],
                UX = VX["".concat(QX, "Ticks")],
                FX = fX && fX[JX] && fX[JX].hasStack && (0, pX.Q)(CX, fX[JX].stackGroups),
                xX = (0, WX.k)(CX.type).indexOf("Bar") >= 0,
                yX = (0, pX.m)(MX, UX),
                kX = [],
                mX = TX && (0, pX.r)({
                  barSize: LX,
                  stackGroups: fX,
                  totalSize: vC(VX, QX)
                });
              if (xX) {
                var vX, KX, qX = nX()(ZX) ? GX : ZX,
                  lX = null !== (vX = null !== (KX = (0, pX.m)(MX, UX, !0)) && void 0 !== KX ? KX : qX) && void 0 !== vX ? vX : 0;
                kX = (0, pX.n)({
                  barGap: hX,
                  barCategoryGap: PX,
                  bandSize: lX !== yX ? lX : yX,
                  sizeList: mX[BX],
                  maxBarSize: qX
                }), lX !== yX && (kX = kX.map((function(XX) {
                  return SC(SC({}, XX), {}, {
                    position: SC(SC({}, XX.position), {}, {
                      offset: XX.position.offset - lX / 2
                    })
                  })
                })))
              }
              var YX = CX && CX.type && CX.type.getComposedData;
              YX && uX.push({
                props: SC(SC({}, YX(SC(SC({}, VX), {}, {
                  displayedData: jX,
                  props: XX,
                  dataKey: zX,
                  item: CX,
                  bandSize: yX,
                  barPosition: kX,
                  offset: aX,
                  stackedData: FX,
                  layout: dX,
                  dataStartIndex: oX,
                  dataEndIndex: iX
                }))), {}, zC(zC(zC({
                  key: CX.key || "item-".concat(NX)
                }, eX, VX[eX]), QX, VX[QX]), "animationId", AX)),
                childIndex: (0, WX.x)(CX, XX.children),
                item: CX
              })
            })), uX
          },
          VX = function(XX, fX) {
            var aX = XX.props,
              nX = XX.dataStartIndex,
              AX = XX.dataEndIndex,
              oX = XX.updateId;
            if (!(0, WX.D)({
                props: aX
              })) return null;
            var iX = aX.children,
              LX = aX.layout,
              hX = aX.stackOffset,
              NX = aX.data,
              eX = aX.reverseStackOrder,
              bX = mC(LX),
              QX = bX.numericAxisName,
              TX = bX.cateAxisName,
              uX = (0, WX.d)(iX, CX),
              SX = (0, pX.N)(NX, uX, "".concat(QX, "Id"), "".concat(TX, "Id"), hX, eX),
              zX = cX.reduce((function(XX, RX) {
                var CX = "".concat(RX.axisType, "Map");
                return SC(SC({}, XX), {}, zC({}, CX, yC(aX, SC(SC({}, RX), {}, {
                  graphicalItems: uX,
                  stackGroups: RX.axisType === QX && SX,
                  dataStartIndex: nX,
                  dataEndIndex: AX
                }))))
              }), {}),
              ZX = function(XX, RX) {
                var CX = XX.props,
                  fX = XX.graphicalItems,
                  aX = XX.xAxisMap,
                  nX = void 0 === aX ? {} : aX,
                  AX = XX.yAxisMap,
                  oX = void 0 === AX ? {} : AX,
                  iX = CX.width,
                  LX = CX.height,
                  cX = CX.children,
                  hX = CX.margin || {},
                  PX = (0, WX.g)(cX, sX),
                  GX = (0, WX.g)(cX, jX.c),
                  NX = Object.keys(oX).reduce((function(XX, RX) {
                    var CX = oX[RX],
                      fX = CX.orientation;
                    return CX.mirror || CX.hide ? XX : SC(SC({}, XX), {}, zC({}, fX, XX[fX] + CX.width))
                  }), {
                    left: hX.left || 0,
                    right: hX.right || 0
                  }),
                  eX = Object.keys(nX).reduce((function(XX, RX) {
                    var CX = nX[RX],
                      fX = CX.orientation;
                    return CX.mirror || CX.hide ? XX : SC(SC({}, XX), {}, zC({}, fX, dX()(XX, "".concat(fX)) + CX.height))
                  }), {
                    top: hX.top || 0,
                    bottom: hX.bottom || 0
                  }),
                  bX = SC(SC({}, eX), NX),
                  QX = bX.bottom;
                PX && (bX.bottom += PX.props.height || sX.defaultProps.height), GX && RX && (bX = (0, pX.b)(bX, fX, CX, RX));
                var TX = iX - bX.left - bX.right,
                  uX = LX - bX.top - bX.bottom;
                return SC(SC({
                  brushBottom: QX
                }, bX), {}, {
                  width: Math.max(TX, 0),
                  height: Math.max(uX, 0)
                })
              }(SC(SC({}, zX), {}, {
                props: aX,
                graphicalItems: uX
              }), null === fX || void 0 === fX ? void 0 : fX.legendBBox);
            Object.keys(zX).forEach((function(XX) {
              zX[XX] = GX(aX, zX[XX], ZX, XX.replace("Map", ""), RX)
            }));
            var VX = function(XX) {
                var RX = (0, BX.k)(XX),
                  CX = (0, pX.R)(RX, !1, !0);
                return {
                  tooltipTicks: CX,
                  orderedTooltipTicks: PX()(CX, (function(XX) {
                    return XX.coordinate
                  })),
                  tooltipAxis: RX,
                  tooltipAxisBandSize: (0, pX.m)(RX, CX)
                }
              }(zX["".concat(TX, "Map")]),
              MX = JX(aX, SC(SC({}, zX), {}, {
                dataStartIndex: nX,
                dataEndIndex: AX,
                updateId: oX,
                graphicalItems: uX,
                stackGroups: SX,
                offset: ZX
              }));
            return SC(SC({
              formattedGraphicalItems: MX,
              graphicalItems: uX,
              offset: ZX,
              stackGroups: SX
            }, VX), zX)
          },
          MX = function(XX) {
            function CX(XX) {
              var aX, AX, iX;
              return function(XX, RX) {
                if (!(XX instanceof RX)) throw new TypeError("Cannot call a class as a function")
              }(this, CX), zC(iX = GC(this, CX, [XX]), "eventEmitterSymbol", Symbol("rechartsEventEmitter")), zC(iX, "accessibilityManager", new qR), zC(iX, "handleLegendBBoxUpdate", (function(XX) {
                if (XX) {
                  var RX = iX.state,
                    CX = RX.dataStartIndex,
                    fX = RX.dataEndIndex,
                    aX = RX.updateId;
                  iX.setState(SC({
                    legendBBox: XX
                  }, VX({
                    props: iX.props,
                    dataStartIndex: CX,
                    dataEndIndex: fX,
                    updateId: aX
                  }, SC(SC({}, iX.state), {}, {
                    legendBBox: XX
                  }))))
                }
              })), zC(iX, "handleReceiveSyncEvent", (function(XX, RX, CX) {
                if (iX.props.syncId === XX) {
                  if (CX === iX.eventEmitterSymbol && "function" !== typeof iX.props.syncMethod) return;
                  iX.applySyncEvent(RX)
                }
              })), zC(iX, "handleBrushChange", (function(XX) {
                var RX = XX.startIndex,
                  CX = XX.endIndex;
                if (RX !== iX.state.dataStartIndex || CX !== iX.state.dataEndIndex) {
                  var fX = iX.state.updateId;
                  iX.setState((function() {
                    return SC({
                      dataStartIndex: RX,
                      dataEndIndex: CX
                    }, VX({
                      props: iX.props,
                      dataStartIndex: RX,
                      dataEndIndex: CX,
                      updateId: fX
                    }, iX.state))
                  })), iX.triggerSyncEvent({
                    dataStartIndex: RX,
                    dataEndIndex: CX
                  })
                }
              })), zC(iX, "handleMouseEnter", (function(XX) {
                var RX = iX.getMouseInfo(XX);
                if (RX) {
                  var CX = SC(SC({}, RX), {}, {
                    isTooltipActive: !0
                  });
                  iX.setState(CX), iX.triggerSyncEvent(CX);
                  var fX = iX.props.onMouseEnter;
                  oX()(fX) && fX(CX, XX)
                }
              })), zC(iX, "triggeredAfterMouseMove", (function(XX) {
                var RX = iX.getMouseInfo(XX),
                  CX = RX ? SC(SC({}, RX), {}, {
                    isTooltipActive: !0
                  }) : {
                    isTooltipActive: !1
                  };
                iX.setState(CX), iX.triggerSyncEvent(CX);
                var fX = iX.props.onMouseMove;
                oX()(fX) && fX(CX, XX)
              })), zC(iX, "handleItemMouseEnter", (function(XX) {
                iX.setState((function() {
                  return {
                    isTooltipActive: !0,
                    activeItem: XX,
                    activePayload: XX.tooltipPayload,
                    activeCoordinate: XX.tooltipPosition || {
                      x: XX.cx,
                      y: XX.cy
                    }
                  }
                }))
              })), zC(iX, "handleItemMouseLeave", (function() {
                iX.setState((function() {
                  return {
                    isTooltipActive: !1
                  }
                }))
              })), zC(iX, "handleMouseMove", (function(XX) {
                XX.persist(), iX.throttleTriggeredAfterMouseMove(XX)
              })), zC(iX, "handleMouseLeave", (function(XX) {
                iX.throttleTriggeredAfterMouseMove.cancel();
                var RX = {
                  isTooltipActive: !1
                };
                iX.setState(RX), iX.triggerSyncEvent(RX);
                var CX = iX.props.onMouseLeave;
                oX()(CX) && CX(RX, XX)
              })), zC(iX, "handleOuterEvent", (function(XX) {
                var RX, CX = (0, WX.o)(XX),
                  fX = dX()(iX.props, "".concat(CX));
                CX && oX()(fX) && fX(null !== (RX = /.*touch.*/i.test(CX) ? iX.getMouseInfo(XX.changedTouches[0]) : iX.getMouseInfo(XX)) && void 0 !== RX ? RX : {}, XX)
              })), zC(iX, "handleClick", (function(XX) {
                var RX = iX.getMouseInfo(XX);
                if (RX) {
                  var CX = SC(SC({}, RX), {}, {
                    isTooltipActive: !0
                  });
                  iX.setState(CX), iX.triggerSyncEvent(CX);
                  var fX = iX.props.onClick;
                  oX()(fX) && fX(CX, XX)
                }
              })), zC(iX, "handleMouseDown", (function(XX) {
                var RX = iX.props.onMouseDown;
                oX()(RX) && RX(iX.getMouseInfo(XX), XX)
              })), zC(iX, "handleMouseUp", (function(XX) {
                var RX = iX.props.onMouseUp;
                oX()(RX) && RX(iX.getMouseInfo(XX), XX)
              })), zC(iX, "handleTouchMove", (function(XX) {
                null != XX.changedTouches && XX.changedTouches.length > 0 && iX.throttleTriggeredAfterMouseMove(XX.changedTouches[0])
              })), zC(iX, "handleTouchStart", (function(XX) {
                null != XX.changedTouches && XX.changedTouches.length > 0 && iX.handleMouseDown(XX.changedTouches[0])
              })), zC(iX, "handleTouchEnd", (function(XX) {
                null != XX.changedTouches && XX.changedTouches.length > 0 && iX.handleMouseUp(XX.changedTouches[0])
              })), zC(iX, "handleDoubleClick", (function(XX) {
                var RX = iX.props.onDoubleClick;
                oX()(RX) && RX(iX.getMouseInfo(XX), XX)
              })), zC(iX, "handleContextMenu", (function(XX) {
                var RX = iX.props.onContextMenu;
                oX()(RX) && RX(iX.getMouseInfo(XX), XX)
              })), zC(iX, "triggerSyncEvent", (function(XX) {
                void 0 !== iX.props.syncId && FR.emit(xR, iX.props.syncId, XX, iX.eventEmitterSymbol)
              })), zC(iX, "applySyncEvent", (function(XX) {
                var RX = iX.props,
                  CX = RX.layout,
                  fX = RX.syncMethod,
                  aX = iX.state.updateId,
                  nX = XX.dataStartIndex,
                  AX = XX.dataEndIndex;
                if (void 0 !== XX.dataStartIndex || void 0 !== XX.dataEndIndex) iX.setState(SC({
                  dataStartIndex: nX,
                  dataEndIndex: AX
                }, VX({
                  props: iX.props,
                  dataStartIndex: nX,
                  dataEndIndex: AX,
                  updateId: aX
                }, iX.state)));
                else if (void 0 !== XX.activeTooltipIndex) {
                  var oX = XX.chartX,
                    LX = XX.chartY,
                    cX = XX.activeTooltipIndex,
                    dX = iX.state,
                    hX = dX.offset,
                    PX = dX.tooltipTicks;
                  if (!hX) return;
                  if ("function" === typeof fX) cX = fX(PX, XX);
                  else if ("value" === fX) {
                    cX = -1;
                    for (var GX = 0; GX < PX.length; GX++)
                      if (PX[GX].value === XX.activeLabel) {
                        cX = GX;
                        break
                      }
                  }
                  var NX = SC(SC({}, hX), {}, {
                      x: hX.left,
                      y: hX.top
                    }),
                    eX = Math.min(oX, NX.x + NX.width),
                    bX = Math.min(LX, NX.y + NX.height),
                    QX = PX[cX] && PX[cX].value,
                    TX = UC(iX.state, iX.props.data, cX),
                    uX = PX[cX] ? {
                      x: "horizontal" === CX ? PX[cX].coordinate : eX,
                      y: "horizontal" === CX ? bX : PX[cX].coordinate
                    } : pC;
                  iX.setState(SC(SC({}, XX), {}, {
                    activeLabel: QX,
                    activeCoordinate: uX,
                    activePayload: TX,
                    activeTooltipIndex: cX
                  }))
                } else iX.setState(XX)
              })), zC(iX, "renderCursor", (function(XX) {
                var CX, aX = iX.state,
                  nX = aX.isTooltipActive,
                  AX = aX.activeCoordinate,
                  oX = aX.activePayload,
                  LX = aX.offset,
                  cX = aX.activeTooltipIndex,
                  dX = aX.tooltipAxisBandSize,
                  hX = iX.getTooltipEventType(),
                  PX = null !== (CX = XX.props.active) && void 0 !== CX ? CX : nX,
                  GX = iX.props.layout,
                  NX = XX.key || "_recharts-cursor";
                return fX.createElement(nC, {
                  key: NX,
                  activeCoordinate: AX,
                  activePayload: oX,
                  activeTooltipIndex: cX,
                  chartName: RX,
                  element: XX,
                  isActive: PX,
                  layout: GX,
                  offset: LX,
                  tooltipAxisBandSize: dX,
                  tooltipEventType: hX
                })
              })), zC(iX, "renderPolarAxis", (function(XX, RX, CX) {
                var aX = dX()(XX, "type.axisType"),
                  nX = dX()(iX.state, "".concat(aX, "Map")),
                  AX = XX.type.defaultProps,
                  oX = void 0 !== AX ? SC(SC({}, AX), XX.props) : XX.props,
                  LX = nX && nX[oX["".concat(aX, "Id")]];
                return (0, fX.cloneElement)(XX, SC(SC({}, LX), {}, {
                  className: (0, eX.c)(aX, LX.className),
                  key: XX.key || "".concat(RX, "-").concat(CX),
                  ticks: (0, pX.R)(LX, !0)
                }))
              })), zC(iX, "renderPolarGrid", (function(XX) {
                var RX = XX.props,
                  CX = RX.radialLines,
                  aX = RX.polarAngles,
                  nX = RX.polarRadius,
                  AX = iX.state,
                  oX = AX.radiusAxisMap,
                  LX = AX.angleAxisMap,
                  cX = (0, BX.k)(oX),
                  dX = (0, BX.k)(LX),
                  hX = dX.cx,
                  PX = dX.cy,
                  GX = dX.innerRadius,
                  NX = dX.outerRadius;
                return (0, fX.cloneElement)(XX, {
                  polarAngles: Array.isArray(aX) ? aX : (0, pX.R)(dX, !0).map((function(XX) {
                    return XX.coordinate
                  })),
                  polarRadius: Array.isArray(nX) ? nX : (0, pX.R)(cX, !0).map((function(XX) {
                    return XX.coordinate
                  })),
                  cx: hX,
                  cy: PX,
                  innerRadius: GX,
                  outerRadius: NX,
                  key: XX.key || "polar-grid",
                  radialLines: CX
                })
              })), zC(iX, "renderLegend", (function() {
                var XX = iX.state.formattedGraphicalItems,
                  RX = iX.props,
                  CX = RX.children,
                  aX = RX.width,
                  nX = RX.height,
                  AX = iX.props.margin || {},
                  oX = aX - (AX.left || 0) - (AX.right || 0),
                  LX = (0, gX.c)({
                    children: CX,
                    formattedGraphicalItems: XX,
                    legendWidth: oX,
                    legendContent: hX
                  });
                if (!LX) return null;
                var cX = LX.item,
                  dX = hC(LX, oC);
                return (0, fX.cloneElement)(cX, SC(SC({}, dX), {}, {
                  chartWidth: aX,
                  chartHeight: nX,
                  margin: AX,
                  onBBoxUpdate: iX.handleLegendBBoxUpdate
                }))
              })), zC(iX, "renderTooltip", (function() {
                var XX, RX = iX.props,
                  CX = RX.children,
                  aX = RX.accessibilityLayer,
                  nX = (0, WX.g)(CX, uX.d);
                if (!nX) return null;
                var AX = iX.state,
                  oX = AX.isTooltipActive,
                  LX = AX.activeCoordinate,
                  cX = AX.activePayload,
                  dX = AX.activeLabel,
                  hX = AX.offset,
                  PX = null !== (XX = nX.props.active) && void 0 !== XX ? XX : oX;
                return (0, fX.cloneElement)(nX, {
                  viewBox: SC(SC({}, hX), {}, {
                    x: hX.left,
                    y: hX.top
                  }),
                  active: PX,
                  label: dX,
                  payload: PX ? cX : [],
                  coordinate: LX,
                  accessibilityLayer: aX
                })
              })), zC(iX, "renderBrush", (function(XX) {
                var RX = iX.props,
                  CX = RX.margin,
                  aX = RX.data,
                  nX = iX.state,
                  AX = nX.offset,
                  oX = nX.dataStartIndex,
                  LX = nX.dataEndIndex,
                  cX = nX.updateId;
                return (0, fX.cloneElement)(XX, {
                  key: XX.key || "_recharts-brush",
                  onChange: (0, pX.h)(iX.handleBrushChange, XX.props.onChange),
                  data: aX,
                  x: (0, BX.B)(XX.props.x) ? XX.props.x : AX.left,
                  y: (0, BX.B)(XX.props.y) ? XX.props.y : AX.top + AX.height + AX.brushBottom - (CX.bottom || 0),
                  width: (0, BX.B)(XX.props.width) ? XX.props.width : AX.width,
                  startIndex: oX,
                  endIndex: LX,
                  updateId: "brush-".concat(cX)
                })
              })), zC(iX, "renderReferenceElement", (function(XX, RX, CX) {
                if (!XX) return null;
                var aX = iX.clipPathId,
                  nX = iX.state,
                  AX = nX.xAxisMap,
                  oX = nX.yAxisMap,
                  LX = nX.offset,
                  cX = XX.type.defaultProps || {},
                  dX = XX.props,
                  hX = dX.xAxisId,
                  PX = void 0 === hX ? cX.xAxisId : hX,
                  GX = dX.yAxisId,
                  NX = void 0 === GX ? cX.yAxisId : GX;
                return (0, fX.cloneElement)(XX, {
                  key: XX.key || "".concat(RX, "-").concat(CX),
                  xAxis: AX[PX],
                  yAxis: oX[NX],
                  viewBox: {
                    x: LX.left,
                    y: LX.top,
                    width: LX.width,
                    height: LX.height
                  },
                  clipPathId: aX
                })
              })), zC(iX, "renderActivePoints", (function(XX) {
                var RX = XX.item,
                  fX = XX.activePoint,
                  aX = XX.basePoint,
                  nX = XX.childIndex,
                  AX = XX.isRange,
                  oX = [],
                  iX = RX.props.key,
                  LX = void 0 !== RX.item.type.defaultProps ? SC(SC({}, RX.item.type.defaultProps), RX.item.props) : RX.item.props,
                  cX = LX.activeDot,
                  dX = SC(SC({
                    index: nX,
                    dataKey: LX.dataKey,
                    cx: fX.x,
                    cy: fX.y,
                    r: 4,
                    fill: (0, pX.M)(RX.item),
                    strokeWidth: 2,
                    stroke: "#fff",
                    payload: fX.payload,
                    value: fX.value
                  }, (0, WX.b)(cX, !1)), (0, yR.g)(cX));
                return oX.push(CX.renderActiveDot(cX, dX, "".concat(iX, "-activePoint-").concat(nX))), aX ? oX.push(CX.renderActiveDot(cX, SC(SC({}, dX), {}, {
                  cx: aX.x,
                  cy: aX.y
                }), "".concat(iX, "-basePoint-").concat(nX))) : AX && oX.push(null), oX
              })), zC(iX, "renderGraphicChild", (function(XX, RX, CX) {
                var aX = iX.filterFormatItem(XX, RX, CX);
                if (!aX) return null;
                var AX = iX.getTooltipEventType(),
                  oX = iX.state,
                  LX = oX.isTooltipActive,
                  cX = oX.tooltipAxis,
                  dX = oX.activeTooltipIndex,
                  hX = oX.activeLabel,
                  PX = iX.props.children,
                  GX = (0, WX.g)(PX, uX.d),
                  NX = aX.props,
                  eX = NX.points,
                  bX = NX.isRange,
                  QX = NX.baseLine,
                  TX = void 0 !== aX.item.type.defaultProps ? SC(SC({}, aX.item.type.defaultProps), aX.item.props) : aX.item.props,
                  jX = TX.activeDot,
                  SX = TX.hide,
                  zX = TX.activeBar,
                  ZX = TX.activeShape,
                  JX = Boolean(!SX && LX && GX && (jX || zX || ZX)),
                  VX = {};
                "axis" !== AX && GX && "click" === GX.props.trigger ? VX = {
                  onClick: (0, pX.h)(iX.handleItemMouseEnter, XX.props.onClick)
                } : "axis" !== AX && (VX = {
                  onMouseLeave: (0, pX.h)(iX.handleItemMouseLeave, XX.props.onMouseLeave),
                  onMouseEnter: (0, pX.h)(iX.handleItemMouseEnter, XX.props.onMouseEnter)
                });
                var MX = (0, fX.cloneElement)(XX, SC(SC({}, aX.props), VX));
                if (JX) {
                  if (!(dX >= 0)) {
                    var UX, FX = (null !== (UX = iX.getItemByXY(iX.state.activeCoordinate)) && void 0 !== UX ? UX : {
                        graphicalItem: MX
                      }).graphicalItem,
                      xX = FX.item,
                      yX = void 0 === xX ? XX : xX,
                      kX = FX.childIndex,
                      mX = SC(SC(SC({}, aX.props), VX), {}, {
                        activeIndex: kX
                      });
                    return [(0, fX.cloneElement)(yX, mX), null, null]
                  }
                  var vX, KX;
                  if (cX.dataKey && !cX.allowDuplicatedCategory) {
                    var qX = "function" === typeof cX.dataKey ? function(XX) {
                      return "function" === typeof cX.dataKey ? cX.dataKey(XX.payload) : null
                    } : "payload.".concat(cX.dataKey.toString());
                    vX = (0, BX.h)(eX, qX, hX), KX = bX && QX && (0, BX.h)(QX, qX, hX)
                  } else vX = null === eX || void 0 === eX ? void 0 : eX[dX], KX = bX && QX && QX[dX];
                  if (ZX || zX) {
                    var lX = void 0 !== XX.props.activeIndex ? XX.props.activeIndex : dX;
                    return [(0, fX.cloneElement)(XX, SC(SC(SC({}, aX.props), VX), {}, {
                      activeIndex: lX
                    })), null, null]
                  }
                  if (!nX()(vX)) return [MX].concat(QC(iX.renderActivePoints({
                    item: aX,
                    activePoint: vX,
                    basePoint: KX,
                    childIndex: dX,
                    isRange: bX
                  })))
                }
                return bX ? [MX, null, null] : [MX, null]
              })), zC(iX, "renderCustomized", (function(XX, RX, CX) {
                return (0, fX.cloneElement)(XX, SC(SC({
                  key: "recharts-customized-".concat(CX)
                }, iX.props), iX.state))
              })), zC(iX, "renderMap", {
                CartesianGrid: {
                  handler: BC,
                  once: !0
                },
                ReferenceArea: {
                  handler: iX.renderReferenceElement
                },
                ReferenceLine: {
                  handler: BC
                },
                ReferenceDot: {
                  handler: iX.renderReferenceElement
                },
                XAxis: {
                  handler: BC
                },
                YAxis: {
                  handler: BC
                },
                Brush: {
                  handler: iX.renderBrush,
                  once: !0
                },
                Bar: {
                  handler: iX.renderGraphicChild
                },
                Line: {
                  handler: iX.renderGraphicChild
                },
                Area: {
                  handler: iX.renderGraphicChild
                },
                Radar: {
                  handler: iX.renderGraphicChild
                },
                RadialBar: {
                  handler: iX.renderGraphicChild
                },
                Scatter: {
                  handler: iX.renderGraphicChild
                },
                Pie: {
                  handler: iX.renderGraphicChild
                },
                Funnel: {
                  handler: iX.renderGraphicChild
                },
                Tooltip: {
                  handler: iX.renderCursor,
                  once: !0
                },
                PolarGrid: {
                  handler: iX.renderPolarGrid,
                  once: !0
                },
                PolarAngleAxis: {
                  handler: iX.renderPolarAxis
                },
                PolarRadiusAxis: {
                  handler: iX.renderPolarAxis
                },
                Customized: {
                  handler: iX.renderCustomized
                }
              }), iX.clipPathId = "".concat(null !== (aX = XX.id) && void 0 !== aX ? aX : (0, BX.J)("recharts"), "-clip"), iX.throttleTriggeredAfterMouseMove = NX()(iX.triggeredAfterMouseMove, null !== (AX = XX.throttleDelay) && void 0 !== AX ? AX : 1e3 / 60), iX.state = {}, iX
            }
            return function(XX, RX) {
              if ("function" !== typeof RX && null !== RX) throw new TypeError("Super expression must either be null or a function");
              XX.prototype = Object.create(RX && RX.prototype, {
                constructor: {
                  value: XX,
                  writable: !0,
                  configurable: !0
                }
              }), Object.defineProperty(XX, "prototype", {
                writable: !1
              }), RX && bC(XX, RX)
            }(CX, XX), aX = CX, iX = [{
              key: "componentDidMount",
              value: function() {
                var XX, RX;
                this.addListener(), this.accessibilityManager.setDetails({
                  container: this.container,
                  offset: {
                    left: null !== (XX = this.props.margin.left) && void 0 !== XX ? XX : 0,
                    top: null !== (RX = this.props.margin.top) && void 0 !== RX ? RX : 0
                  },
                  coordinateList: this.state.tooltipTicks,
                  mouseHandlerCallback: this.triggeredAfterMouseMove,
                  layout: this.props.layout
                }), this.displayDefaultTooltip()
              }
            }, {
              key: "displayDefaultTooltip",
              value: function() {
                var XX = this.props,
                  RX = XX.children,
                  CX = XX.data,
                  fX = XX.height,
                  aX = XX.layout,
                  nX = (0, WX.g)(RX, uX.d);
                if (nX) {
                  var AX = nX.props.defaultIndex;
                  if (!("number" !== typeof AX || AX < 0 || AX > this.state.tooltipTicks.length - 1)) {
                    var oX = this.state.tooltipTicks[AX] && this.state.tooltipTicks[AX].value,
                      iX = UC(this.state, CX, AX, oX),
                      LX = this.state.tooltipTicks[AX].coordinate,
                      cX = (this.state.offset.top + fX) / 2,
                      dX = "horizontal" === aX ? {
                        x: LX,
                        y: cX
                      } : {
                        y: LX,
                        x: cX
                      },
                      hX = this.state.formattedGraphicalItems.find((function(XX) {
                        return "Scatter" === XX.item.type.name
                      }));
                    hX && (dX = SC(SC({}, dX), hX.props.points[AX].tooltipPosition), iX = hX.props.points[AX].tooltipPayload);
                    var PX = {
                      activeTooltipIndex: AX,
                      isTooltipActive: !0,
                      activeLabel: oX,
                      activePayload: iX,
                      activeCoordinate: dX
                    };
                    this.setState(PX), this.renderCursor(nX), this.accessibilityManager.setIndex(AX)
                  }
                }
              }
            }, {
              key: "getSnapshotBeforeUpdate",
              value: function(XX, RX) {
                return this.props.accessibilityLayer ? (this.state.tooltipTicks !== RX.tooltipTicks && this.accessibilityManager.setDetails({
                  coordinateList: this.state.tooltipTicks
                }), this.props.layout !== XX.layout && this.accessibilityManager.setDetails({
                  layout: this.props.layout
                }), this.props.margin !== XX.margin && this.accessibilityManager.setDetails({
                  offset: {
                    left: null !== (CX = this.props.margin.left) && void 0 !== CX ? CX : 0,
                    top: null !== (fX = this.props.margin.top) && void 0 !== fX ? fX : 0
                  }
                }), null) : null;
                var CX, fX
              }
            }, {
              key: "componentDidUpdate",
              value: function(XX) {
                (0, WX.t)([(0, WX.g)(XX.children, uX.d)], [(0, WX.g)(this.props.children, uX.d)]) || this.displayDefaultTooltip()
              }
            }, {
              key: "componentWillUnmount",
              value: function() {
                this.removeListener(), this.throttleTriggeredAfterMouseMove.cancel()
              }
            }, {
              key: "getTooltipEventType",
              value: function() {
                var XX = (0, WX.g)(this.props.children, uX.d);
                if (XX && "boolean" === typeof XX.props.shared) {
                  var RX = XX.props.shared ? "axis" : "item";
                  return LX.indexOf(RX) >= 0 ? RX : AX
                }
                return AX
              }
            }, {
              key: "getMouseInfo",
              value: function(XX) {
                if (!this.container) return null;
                var RX = this.container,
                  CX = RX.getBoundingClientRect(),
                  fX = (0, OX.b)(CX),
                  aX = {
                    chartX: Math.round(XX.pageX - fX.left),
                    chartY: Math.round(XX.pageY - fX.top)
                  },
                  nX = CX.width / RX.offsetWidth || 1,
                  AX = this.inRange(aX.chartX, aX.chartY, nX);
                if (!AX) return null;
                var oX = this.state,
                  iX = oX.xAxisMap,
                  LX = oX.yAxisMap,
                  cX = this.getTooltipEventType(),
                  dX = FC(this.state, this.props.data, this.props.layout, AX);
                if ("axis" !== cX && iX && LX) {
                  var hX = (0, BX.k)(iX).scale,
                    PX = (0, BX.k)(LX).scale,
                    GX = hX && hX.invert ? hX.invert(aX.chartX) : null,
                    NX = PX && PX.invert ? PX.invert(aX.chartY) : null;
                  return SC(SC({}, aX), {}, {
                    xValue: GX,
                    yValue: NX
                  }, dX)
                }
                return dX ? SC(SC({}, aX), dX) : null
              }
            }, {
              key: "inRange",
              value: function(XX, RX) {
                var CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
                  fX = this.props.layout,
                  aX = XX / CX,
                  nX = RX / CX;
                if ("horizontal" === fX || "vertical" === fX) {
                  var AX = this.state.offset;
                  return aX >= AX.left && aX <= AX.left + AX.width && nX >= AX.top && nX <= AX.top + AX.height ? {
                    x: aX,
                    y: nX
                  } : null
                }
                var oX = this.state,
                  iX = oX.angleAxisMap,
                  LX = oX.radiusAxisMap;
                if (iX && LX) {
                  var cX = (0, BX.k)(iX);
                  return (0, VR.f)({
                    x: aX,
                    y: nX
                  }, cX)
                }
                return null
              }
            }, {
              key: "parseEventsOfWrapper",
              value: function() {
                var XX = this.props.children,
                  RX = this.getTooltipEventType(),
                  CX = (0, WX.g)(XX, uX.d),
                  fX = {};
                return CX && "axis" === RX && (fX = "click" === CX.props.trigger ? {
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
                }), SC(SC({}, (0, yR.g)(this.props, this.handleOuterEvent)), fX)
              }
            }, {
              key: "addListener",
              value: function() {
                FR.on(xR, this.handleReceiveSyncEvent)
              }
            }, {
              key: "removeListener",
              value: function() {
                FR.removeListener(xR, this.handleReceiveSyncEvent)
              }
            }, {
              key: "filterFormatItem",
              value: function(XX, RX, CX) {
                for (var fX = this.state.formattedGraphicalItems, aX = 0, nX = fX.length; aX < nX; aX++) {
                  var AX = fX[aX];
                  if (AX.item === XX || AX.props.key === XX.key || RX === (0, WX.k)(AX.item.type) && CX === AX.childIndex) return AX
                }
                return null
              }
            }, {
              key: "renderClipPath",
              value: function() {
                var XX = this.clipPathId,
                  RX = this.state.offset,
                  CX = RX.left,
                  aX = RX.top,
                  nX = RX.height,
                  AX = RX.width;
                return fX.createElement("defs", null, fX.createElement("clipPath", {
                  id: XX
                }, fX.createElement("rect", {
                  x: CX,
                  y: aX,
                  height: nX,
                  width: AX
                })))
              }
            }, {
              key: "getXScales",
              value: function() {
                var XX = this.state.xAxisMap;
                return XX ? Object.entries(XX).reduce((function(XX, RX) {
                  var CX = dC(RX, 2),
                    fX = CX[0],
                    aX = CX[1];
                  return SC(SC({}, XX), {}, zC({}, fX, aX.scale))
                }), {}) : null
              }
            }, {
              key: "getYScales",
              value: function() {
                var XX = this.state.yAxisMap;
                return XX ? Object.entries(XX).reduce((function(XX, RX) {
                  var CX = dC(RX, 2),
                    fX = CX[0],
                    aX = CX[1];
                  return SC(SC({}, XX), {}, zC({}, fX, aX.scale))
                }), {}) : null
              }
            }, {
              key: "getXScaleByAxisId",
              value: function(XX) {
                var RX;
                return null === (RX = this.state.xAxisMap) || void 0 === RX || null === (RX = RX[XX]) || void 0 === RX ? void 0 : RX.scale
              }
            }, {
              key: "getYScaleByAxisId",
              value: function(XX) {
                var RX;
                return null === (RX = this.state.yAxisMap) || void 0 === RX || null === (RX = RX[XX]) || void 0 === RX ? void 0 : RX.scale
              }
            }, {
              key: "getItemByXY",
              value: function(XX) {
                var RX = this.state,
                  CX = RX.formattedGraphicalItems,
                  fX = RX.activeItem;
                if (CX && CX.length)
                  for (var aX = 0, nX = CX.length; aX < nX; aX++) {
                    var AX = CX[aX],
                      oX = AX.props,
                      iX = AX.item,
                      LX = void 0 !== iX.type.defaultProps ? SC(SC({}, iX.type.defaultProps), iX.props) : iX.props,
                      cX = (0, WX.k)(iX.type);
                    if ("Bar" === cX) {
                      var dX = (oX.data || []).find((function(RX) {
                        return (0, zX.c)(XX, RX)
                      }));
                      if (dX) return {
                        graphicalItem: AX,
                        payload: dX
                      }
                    } else if ("RadialBar" === cX) {
                      var hX = (oX.data || []).find((function(RX) {
                        return (0, VR.f)(XX, RX)
                      }));
                      if (hX) return {
                        graphicalItem: AX,
                        payload: hX
                      }
                    } else if ((0, lR.h)(AX, fX) || (0, lR.j)(AX, fX) || (0, lR.k)(AX, fX)) {
                      var PX = (0, lR.d)({
                          graphicalItem: AX,
                          activeTooltipItem: fX,
                          itemData: LX.data
                        }),
                        GX = void 0 === LX.activeIndex ? PX : LX.activeIndex;
                      return {
                        graphicalItem: SC(SC({}, AX), {}, {
                          childIndex: GX
                        }),
                        payload: (0, lR.k)(AX, fX) ? LX.data[PX] : AX.props.data[PX]
                      }
                    }
                  }
                return null
              }
            }, {
              key: "render",
              value: function() {
                var XX = this;
                if (!(0, WX.D)(this)) return null;
                var RX, CX, aX = this.props,
                  nX = aX.children,
                  AX = aX.className,
                  oX = aX.width,
                  iX = aX.height,
                  LX = aX.style,
                  cX = aX.compact,
                  dX = aX.title,
                  hX = aX.desc,
                  PX = hC(aX, iC),
                  GX = (0, WX.b)(PX, !1);
                if (cX) return fX.createElement(AC.b, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, fX.createElement(QX.e, cC({}, GX, {
                  width: oX,
                  height: iX,
                  title: dX,
                  desc: hX
                }), this.renderClipPath(), (0, WX.B)(nX, this.renderMap)));
                this.props.accessibilityLayer && (GX.tabIndex = null !== (RX = this.props.tabIndex) && void 0 !== RX ? RX : 0, GX.role = null !== (CX = this.props.role) && void 0 !== CX ? CX : "application", GX.onKeyDown = function(RX) {
                  XX.accessibilityManager.keyboardEvent(RX)
                }, GX.onFocus = function() {
                  XX.accessibilityManager.focus()
                });
                var NX = this.parseEventsOfWrapper();
                return fX.createElement(AC.b, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, fX.createElement("div", cC({
                  className: (0, eX.c)("recharts-wrapper", AX),
                  style: SC({
                    position: "relative",
                    cursor: "default",
                    width: oX,
                    height: iX
                  }, LX)
                }, NX, {
                  ref: function(RX) {
                    XX.container = RX
                  }
                }), fX.createElement(QX.e, cC({}, GX, {
                  width: oX,
                  height: iX,
                  title: dX,
                  desc: hX,
                  style: JC
                }), this.renderClipPath(), (0, WX.B)(nX, this.renderMap)), this.renderLegend(), this.renderTooltip()))
              }
            }], iX && PC(aX.prototype, iX), cX && PC(aX, cX), Object.defineProperty(aX, "prototype", {
              writable: !1
            }), aX;
            var aX, iX, cX
          }(fX.Component);
        zC(MX, "displayName", RX), zC(MX, "defaultProps", SC({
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
        }, ZX)), zC(MX, "getDerivedStateFromProps", (function(XX, RX) {
          var CX = XX.dataKey,
            fX = XX.data,
            aX = XX.children,
            AX = XX.width,
            oX = XX.height,
            iX = XX.layout,
            LX = XX.stackOffset,
            cX = XX.margin,
            dX = RX.dataStartIndex,
            hX = RX.dataEndIndex;
          if (void 0 === RX.updateId) {
            var PX = kC(XX);
            return SC(SC(SC({}, PX), {}, {
              updateId: 0
            }, VX(SC(SC({
              props: XX
            }, PX), {}, {
              updateId: 0
            }), RX)), {}, {
              prevDataKey: CX,
              prevData: fX,
              prevWidth: AX,
              prevHeight: oX,
              prevLayout: iX,
              prevStackOffset: LX,
              prevMargin: cX,
              prevChildren: aX
            })
          }
          if (CX !== RX.prevDataKey || fX !== RX.prevData || AX !== RX.prevWidth || oX !== RX.prevHeight || iX !== RX.prevLayout || LX !== RX.prevStackOffset || !(0, MR.b)(cX, RX.prevMargin)) {
            var GX = kC(XX),
              NX = {
                chartX: RX.chartX,
                chartY: RX.chartY,
                isTooltipActive: RX.isTooltipActive
              },
              eX = SC(SC({}, FC(RX, fX, iX)), {}, {
                updateId: RX.updateId + 1
              }),
              bX = SC(SC(SC({}, GX), NX), eX);
            return SC(SC(SC({}, bX), VX(SC({
              props: XX
            }, bX), RX)), {}, {
              prevDataKey: CX,
              prevData: fX,
              prevWidth: AX,
              prevHeight: oX,
              prevLayout: iX,
              prevStackOffset: LX,
              prevMargin: cX,
              prevChildren: aX
            })
          }
          if (!(0, WX.t)(aX, RX.prevChildren)) {
            var QX, TX, uX, jX, SX = (0, WX.g)(aX, sX),
              zX = SX && null !== (QX = null === (TX = SX.props) || void 0 === TX ? void 0 : TX.startIndex) && void 0 !== QX ? QX : dX,
              ZX = SX && null !== (uX = null === (jX = SX.props) || void 0 === jX ? void 0 : jX.endIndex) && void 0 !== uX ? uX : hX,
              JX = zX !== dX || ZX !== hX,
              pX = !nX()(fX) && !JX ? RX.updateId : RX.updateId + 1;
            return SC(SC({
              updateId: pX
            }, VX(SC(SC({
              props: XX
            }, RX), {}, {
              updateId: pX,
              dataStartIndex: zX,
              dataEndIndex: ZX
            }), RX)), {}, {
              prevChildren: aX,
              dataStartIndex: zX,
              dataEndIndex: ZX
            })
          }
          return null
        })), zC(MX, "renderActiveDot", (function(XX, RX, CX) {
          var aX;
          return aX = (0, fX.isValidElement)(XX) ? (0, fX.cloneElement)(XX, RX) : oX()(XX) ? XX(RX) : fX.createElement(SX.e, RX), fX.createElement(TX.c, {
            className: "recharts-active-dot",
            key: CX
          }, aX)
        }));
        var UX = (0, fX.forwardRef)((function(XX, RX) {
          return fX.createElement(MX, cC({}, XX, {
            ref: RX
          }))
        }));
        return UX.displayName = MX.displayName, UX
      }
  },
  7199: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => fX
    });
    var fX = function(XX) {
      return null
    };
    fX.displayName = "Cell"
  },
  7140: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => VX
    });
    var fX = CX(58),
      aX = CX(6317),
      nX = CX.n(aX),
      AX = CX(6168),
      oX = CX.n(AX),
      iX = CX(5999),
      LX = CX.n(iX),
      cX = CX(5985),
      dX = CX(7034),
      hX = CX(6327),
      PX = CX(6082),
      GX = CX(7146);

    function NX(XX) {
      return NX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, NX(XX)
    }
    var eX = ["offset"];

    function bX(XX) {
      return function(XX) {
        if (Array.isArray(XX)) return QX(XX)
      }(XX) || function(XX) {
        if ("undefined" !== typeof Symbol && null != XX[Symbol.iterator] || null != XX["@@iterator"]) return Array.from(XX)
      }(XX) || function(XX, RX) {
        if (!XX) return;
        if ("string" === typeof XX) return QX(XX, RX);
        var CX = Object.prototype.toString.call(XX).slice(8, -1);
        "Object" === CX && XX.constructor && (CX = XX.constructor.name);
        if ("Map" === CX || "Set" === CX) return Array.from(XX);
        if ("Arguments" === CX || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(CX)) return QX(XX, RX)
      }(XX) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function QX(XX, RX) {
      (null == RX || RX > XX.length) && (RX = XX.length);
      for (var CX = 0, fX = new Array(RX); CX < RX; CX++) fX[CX] = XX[CX];
      return fX
    }

    function TX(XX, RX) {
      if (null == XX) return {};
      var CX, fX, aX = function(XX, RX) {
        if (null == XX) return {};
        var CX = {};
        for (var fX in XX)
          if (Object.prototype.hasOwnProperty.call(XX, fX)) {
            if (RX.indexOf(fX) >= 0) continue;
            CX[fX] = XX[fX]
          } return CX
      }(XX, RX);
      if (Object.getOwnPropertySymbols) {
        var nX = Object.getOwnPropertySymbols(XX);
        for (fX = 0; fX < nX.length; fX++) CX = nX[fX], RX.indexOf(CX) >= 0 || Object.prototype.propertyIsEnumerable.call(XX, CX) && (aX[CX] = XX[CX])
      }
      return aX
    }

    function uX(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function jX(XX) {
      for (var RX = 1; RX < arguments.length; RX++) {
        var CX = null != arguments[RX] ? arguments[RX] : {};
        RX % 2 ? uX(Object(CX), !0).forEach((function(RX) {
          SX(XX, RX, CX[RX])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : uX(Object(CX)).forEach((function(RX) {
          Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
        }))
      }
      return XX
    }

    function SX(XX, RX, CX) {
      return (RX = function(XX) {
        var RX = function(XX, RX) {
          if ("object" != NX(XX) || !XX) return XX;
          var CX = XX[Symbol.toPrimitive];
          if (void 0 !== CX) {
            var fX = CX.call(XX, RX || "default");
            if ("object" != NX(fX)) return fX;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === RX ? String : Number)(XX)
        }(XX, "string");
        return "symbol" == NX(RX) ? RX : RX + ""
      }(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }

    function zX() {
      return zX = Object.assign ? Object.assign.bind() : function(XX) {
        for (var RX = 1; RX < arguments.length; RX++) {
          var CX = arguments[RX];
          for (var fX in CX) Object.prototype.hasOwnProperty.call(CX, fX) && (XX[fX] = CX[fX])
        }
        return XX
      }, zX.apply(this, arguments)
    }
    var WX = function(XX) {
        var RX = XX.value,
          CX = XX.formatter,
          fX = nX()(XX.children) ? RX : XX.children;
        return oX()(CX) ? CX(fX) : fX
      },
      ZX = function(XX, RX, CX) {
        var aX, AX, oX = XX.position,
          iX = XX.viewBox,
          LX = XX.offset,
          dX = XX.className,
          hX = iX,
          NX = hX.cx,
          eX = hX.cy,
          bX = hX.innerRadius,
          QX = hX.outerRadius,
          TX = hX.startAngle,
          uX = hX.endAngle,
          jX = hX.clockWise,
          SX = (bX + QX) / 2,
          WX = function(XX, RX) {
            return (0, PX.F)(RX - XX) * Math.min(Math.abs(RX - XX), 360)
          }(TX, uX),
          ZX = WX >= 0 ? 1 : -1;
        "insideStart" === oX ? (aX = TX + ZX * LX, AX = jX) : "insideEnd" === oX ? (aX = uX - ZX * LX, AX = !jX) : "end" === oX && (aX = uX + ZX * LX, AX = jX), AX = WX <= 0 ? AX : !AX;
        var JX = (0, GX.i)(NX, eX, SX, aX),
          pX = (0, GX.i)(NX, eX, SX, aX + 359 * (AX ? 1 : -1)),
          BX = "M".concat(JX.x, ",").concat(JX.y, "\n    A").concat(SX, ",").concat(SX, ",0,1,").concat(AX ? 0 : 1, ",\n    ").concat(pX.x, ",").concat(pX.y),
          VX = nX()(XX.id) ? (0, PX.J)("recharts-radial-line-") : XX.id;
        return fX.createElement("text", zX({}, CX, {
          dominantBaseline: "central",
          className: (0, cX.c)("recharts-radial-bar-label", dX)
        }), fX.createElement("defs", null, fX.createElement("path", {
          id: VX,
          d: BX
        })), fX.createElement("textPath", {
          xlinkHref: "#".concat(VX)
        }, RX))
      },
      JX = function(XX) {
        var RX = XX.viewBox,
          CX = XX.offset,
          fX = XX.position,
          aX = RX,
          nX = aX.cx,
          AX = aX.cy,
          oX = aX.innerRadius,
          iX = aX.outerRadius,
          LX = (aX.startAngle + aX.endAngle) / 2;
        if ("outside" === fX) {
          var cX = (0, GX.i)(nX, AX, iX + CX, LX),
            dX = cX.x;
          return {
            x: dX,
            y: cX.y,
            textAnchor: dX >= nX ? "start" : "end",
            verticalAnchor: "middle"
          }
        }
        if ("center" === fX) return {
          x: nX,
          y: AX,
          textAnchor: "middle",
          verticalAnchor: "middle"
        };
        if ("centerTop" === fX) return {
          x: nX,
          y: AX,
          textAnchor: "middle",
          verticalAnchor: "start"
        };
        if ("centerBottom" === fX) return {
          x: nX,
          y: AX,
          textAnchor: "middle",
          verticalAnchor: "end"
        };
        var hX = (oX + iX) / 2,
          PX = (0, GX.i)(nX, AX, hX, LX);
        return {
          x: PX.x,
          y: PX.y,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }
      },
      pX = function(XX) {
        var RX = XX.viewBox,
          CX = XX.parentViewBox,
          fX = XX.offset,
          aX = XX.position,
          nX = RX,
          AX = nX.x,
          oX = nX.y,
          iX = nX.width,
          cX = nX.height,
          dX = cX >= 0 ? 1 : -1,
          hX = dX * fX,
          GX = dX > 0 ? "end" : "start",
          NX = dX > 0 ? "start" : "end",
          eX = iX >= 0 ? 1 : -1,
          bX = eX * fX,
          QX = eX > 0 ? "end" : "start",
          TX = eX > 0 ? "start" : "end";
        if ("top" === aX) return jX(jX({}, {
          x: AX + iX / 2,
          y: oX - dX * fX,
          textAnchor: "middle",
          verticalAnchor: GX
        }), CX ? {
          height: Math.max(oX - CX.y, 0),
          width: iX
        } : {});
        if ("bottom" === aX) return jX(jX({}, {
          x: AX + iX / 2,
          y: oX + cX + hX,
          textAnchor: "middle",
          verticalAnchor: NX
        }), CX ? {
          height: Math.max(CX.y + CX.height - (oX + cX), 0),
          width: iX
        } : {});
        if ("left" === aX) {
          var uX = {
            x: AX - bX,
            y: oX + cX / 2,
            textAnchor: QX,
            verticalAnchor: "middle"
          };
          return jX(jX({}, uX), CX ? {
            width: Math.max(uX.x - CX.x, 0),
            height: cX
          } : {})
        }
        if ("right" === aX) {
          var SX = {
            x: AX + iX + bX,
            y: oX + cX / 2,
            textAnchor: TX,
            verticalAnchor: "middle"
          };
          return jX(jX({}, SX), CX ? {
            width: Math.max(CX.x + CX.width - SX.x, 0),
            height: cX
          } : {})
        }
        var zX = CX ? {
          width: iX,
          height: cX
        } : {};
        return "insideLeft" === aX ? jX({
          x: AX + bX,
          y: oX + cX / 2,
          textAnchor: TX,
          verticalAnchor: "middle"
        }, zX) : "insideRight" === aX ? jX({
          x: AX + iX - bX,
          y: oX + cX / 2,
          textAnchor: QX,
          verticalAnchor: "middle"
        }, zX) : "insideTop" === aX ? jX({
          x: AX + iX / 2,
          y: oX + hX,
          textAnchor: "middle",
          verticalAnchor: NX
        }, zX) : "insideBottom" === aX ? jX({
          x: AX + iX / 2,
          y: oX + cX - hX,
          textAnchor: "middle",
          verticalAnchor: GX
        }, zX) : "insideTopLeft" === aX ? jX({
          x: AX + bX,
          y: oX + hX,
          textAnchor: TX,
          verticalAnchor: NX
        }, zX) : "insideTopRight" === aX ? jX({
          x: AX + iX - bX,
          y: oX + hX,
          textAnchor: QX,
          verticalAnchor: NX
        }, zX) : "insideBottomLeft" === aX ? jX({
          x: AX + bX,
          y: oX + cX - hX,
          textAnchor: TX,
          verticalAnchor: GX
        }, zX) : "insideBottomRight" === aX ? jX({
          x: AX + iX - bX,
          y: oX + cX - hX,
          textAnchor: QX,
          verticalAnchor: GX
        }, zX) : LX()(aX) && ((0, PX.B)(aX.x) || (0, PX.D)(aX.x)) && ((0, PX.B)(aX.y) || (0, PX.D)(aX.y)) ? jX({
          x: AX + (0, PX.p)(aX.x, iX),
          y: oX + (0, PX.p)(aX.y, cX),
          textAnchor: "end",
          verticalAnchor: "end"
        }, zX) : jX({
          x: AX + iX / 2,
          y: oX + cX / 2,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }, zX)
      },
      BX = function(XX) {
        return "cx" in XX && (0, PX.B)(XX.cx)
      };

    function VX(XX) {
      var RX, CX = XX.offset,
        aX = jX({
          offset: void 0 === CX ? 5 : CX
        }, TX(XX, eX)),
        AX = aX.viewBox,
        iX = aX.position,
        LX = aX.value,
        PX = aX.children,
        GX = aX.content,
        NX = aX.className,
        bX = void 0 === NX ? "" : NX,
        QX = aX.textBreakAll;
      if (!AX || nX()(LX) && nX()(PX) && !(0, fX.isValidElement)(GX) && !oX()(GX)) return null;
      if ((0, fX.isValidElement)(GX)) return (0, fX.cloneElement)(GX, aX);
      if (oX()(GX)) {
        if (RX = (0, fX.createElement)(GX, aX), (0, fX.isValidElement)(RX)) return RX
      } else RX = WX(aX);
      var uX = BX(AX),
        SX = (0, hX.b)(aX, !0);
      if (uX && ("insideStart" === iX || "insideEnd" === iX || "end" === iX)) return ZX(aX, RX, SX);
      var VX = uX ? JX(aX) : pX(aX);
      return fX.createElement(dX.c, zX({
        className: (0, cX.c)("recharts-label", bX)
      }, SX, VX, {
        breakAll: QX
      }), RX)
    }
    VX.displayName = "Label";
    var MX = function(XX) {
      var RX = XX.cx,
        CX = XX.cy,
        fX = XX.angle,
        aX = XX.startAngle,
        nX = XX.endAngle,
        AX = XX.r,
        oX = XX.radius,
        iX = XX.innerRadius,
        LX = XX.outerRadius,
        cX = XX.x,
        dX = XX.y,
        hX = XX.top,
        GX = XX.left,
        NX = XX.width,
        eX = XX.height,
        bX = XX.clockWise,
        QX = XX.labelViewBox;
      if (QX) return QX;
      if ((0, PX.B)(NX) && (0, PX.B)(eX)) {
        if ((0, PX.B)(cX) && (0, PX.B)(dX)) return {
          x: cX,
          y: dX,
          width: NX,
          height: eX
        };
        if ((0, PX.B)(hX) && (0, PX.B)(GX)) return {
          x: hX,
          y: GX,
          width: NX,
          height: eX
        }
      }
      return (0, PX.B)(cX) && (0, PX.B)(dX) ? {
        x: cX,
        y: dX,
        width: 0,
        height: 0
      } : (0, PX.B)(RX) && (0, PX.B)(CX) ? {
        cx: RX,
        cy: CX,
        startAngle: aX || fX || 0,
        endAngle: nX || fX || 0,
        innerRadius: iX || 0,
        outerRadius: LX || oX || AX || 0,
        clockWise: bX
      } : XX.viewBox ? XX.viewBox : {}
    };
    VX.parseViewBox = MX, VX.renderCallByParent = function(XX, RX) {
      var CX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!XX || !XX.children && CX && !XX.label) return null;
      var aX = XX.children,
        nX = MX(XX),
        AX = (0, hX.d)(aX, VX).map((function(XX, CX) {
          return (0, fX.cloneElement)(XX, {
            viewBox: RX || nX,
            key: "label-".concat(CX)
          })
        }));
      if (!CX) return AX;
      var iX = function(XX, RX) {
        return XX ? !0 === XX ? fX.createElement(VX, {
          key: "label-implicit",
          viewBox: RX
        }) : (0, PX.z)(XX) ? fX.createElement(VX, {
          key: "label-implicit",
          viewBox: RX,
          value: XX
        }) : (0, fX.isValidElement)(XX) ? XX.type === VX ? (0, fX.cloneElement)(XX, {
          key: "label-implicit",
          viewBox: RX
        }) : fX.createElement(VX, {
          key: "label-implicit",
          content: XX,
          viewBox: RX
        }) : oX()(XX) ? fX.createElement(VX, {
          key: "label-implicit",
          content: XX,
          viewBox: RX
        }) : LX()(XX) ? fX.createElement(VX, zX({
          viewBox: RX
        }, XX, {
          key: "label-implicit"
        })) : null : null
      }(XX.label, RX || nX);
      return [iX].concat(bX(AX))
    }
  },
  7204: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => pX
    });
    var fX = CX(58),
      aX = CX(6317),
      nX = CX.n(aX),
      AX = CX(5999),
      oX = CX.n(AX),
      iX = CX(6168),
      LX = CX.n(iX),
      cX = CX(7206),
      dX = CX.n(cX),
      hX = CX(7140),
      PX = CX(6880),
      GX = CX(6327),
      NX = CX(7043);

    function eX(XX) {
      return eX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, eX(XX)
    }
    var bX = ["valueAccessor"],
      QX = ["data", "dataKey", "clockWise", "id", "textBreakAll"];

    function TX(XX) {
      return function(XX) {
        if (Array.isArray(XX)) return uX(XX)
      }(XX) || function(XX) {
        if ("undefined" !== typeof Symbol && null != XX[Symbol.iterator] || null != XX["@@iterator"]) return Array.from(XX)
      }(XX) || function(XX, RX) {
        if (!XX) return;
        if ("string" === typeof XX) return uX(XX, RX);
        var CX = Object.prototype.toString.call(XX).slice(8, -1);
        "Object" === CX && XX.constructor && (CX = XX.constructor.name);
        if ("Map" === CX || "Set" === CX) return Array.from(XX);
        if ("Arguments" === CX || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(CX)) return uX(XX, RX)
      }(XX) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function uX(XX, RX) {
      (null == RX || RX > XX.length) && (RX = XX.length);
      for (var CX = 0, fX = new Array(RX); CX < RX; CX++) fX[CX] = XX[CX];
      return fX
    }

    function jX() {
      return jX = Object.assign ? Object.assign.bind() : function(XX) {
        for (var RX = 1; RX < arguments.length; RX++) {
          var CX = arguments[RX];
          for (var fX in CX) Object.prototype.hasOwnProperty.call(CX, fX) && (XX[fX] = CX[fX])
        }
        return XX
      }, jX.apply(this, arguments)
    }

    function SX(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function zX(XX) {
      for (var RX = 1; RX < arguments.length; RX++) {
        var CX = null != arguments[RX] ? arguments[RX] : {};
        RX % 2 ? SX(Object(CX), !0).forEach((function(RX) {
          WX(XX, RX, CX[RX])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : SX(Object(CX)).forEach((function(RX) {
          Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
        }))
      }
      return XX
    }

    function WX(XX, RX, CX) {
      return (RX = function(XX) {
        var RX = function(XX, RX) {
          if ("object" != eX(XX) || !XX) return XX;
          var CX = XX[Symbol.toPrimitive];
          if (void 0 !== CX) {
            var fX = CX.call(XX, RX || "default");
            if ("object" != eX(fX)) return fX;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === RX ? String : Number)(XX)
        }(XX, "string");
        return "symbol" == eX(RX) ? RX : RX + ""
      }(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }

    function ZX(XX, RX) {
      if (null == XX) return {};
      var CX, fX, aX = function(XX, RX) {
        if (null == XX) return {};
        var CX = {};
        for (var fX in XX)
          if (Object.prototype.hasOwnProperty.call(XX, fX)) {
            if (RX.indexOf(fX) >= 0) continue;
            CX[fX] = XX[fX]
          } return CX
      }(XX, RX);
      if (Object.getOwnPropertySymbols) {
        var nX = Object.getOwnPropertySymbols(XX);
        for (fX = 0; fX < nX.length; fX++) CX = nX[fX], RX.indexOf(CX) >= 0 || Object.prototype.propertyIsEnumerable.call(XX, CX) && (aX[CX] = XX[CX])
      }
      return aX
    }
    var JX = function(XX) {
      return Array.isArray(XX.value) ? dX()(XX.value) : XX.value
    };

    function pX(XX) {
      var RX = XX.valueAccessor,
        CX = void 0 === RX ? JX : RX,
        aX = ZX(XX, bX),
        AX = aX.data,
        oX = aX.dataKey,
        iX = aX.clockWise,
        LX = aX.id,
        cX = aX.textBreakAll,
        dX = ZX(aX, QX);
      return AX && AX.length ? fX.createElement(PX.c, {
        className: "recharts-label-list"
      }, AX.map((function(XX, RX) {
        var aX = nX()(oX) ? CX(XX, RX) : (0, NX.X)(XX && XX.payload, oX),
          AX = nX()(LX) ? {} : {
            id: "".concat(LX, "-").concat(RX)
          };
        return fX.createElement(hX.c, jX({}, (0, GX.b)(XX, !0), dX, AX, {
          parentViewBox: XX.parentViewBox,
          value: aX,
          textBreakAll: cX,
          viewBox: hX.c.parseViewBox(nX()(iX) ? XX : zX(zX({}, XX), {}, {
            clockWise: iX
          })),
          key: "label-".concat(RX),
          index: RX
        }))
      }))) : null
    }
    pX.displayName = "LabelList", pX.renderCallByParent = function(XX, RX) {
      var CX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!XX || !XX.children && CX && !XX.label) return null;
      var aX = XX.children,
        nX = (0, GX.d)(aX, pX).map((function(XX, CX) {
          return (0, fX.cloneElement)(XX, {
            data: RX,
            key: "labelList-".concat(CX)
          })
        }));
      return CX ? [function(XX, RX) {
        return XX ? !0 === XX ? fX.createElement(pX, {
          key: "labelList-implicit",
          data: RX
        }) : fX.isValidElement(XX) || LX()(XX) ? fX.createElement(pX, {
          key: "labelList-implicit",
          data: RX,
          content: XX
        }) : oX()(XX) ? fX.createElement(pX, jX({
          data: RX
        }, XX, {
          key: "labelList-implicit"
        })) : null : null
      }(XX.label, RX)].concat(TX(nX)) : nX
    }
  },
  6957: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => KX
    });
    var fX = CX(58),
      aX = CX(6168),
      nX = CX.n(aX),
      AX = CX(5985),
      oX = CX(6320),
      iX = CX(6875),
      LX = CX(6962),
      cX = CX(6348);

    function dX(XX) {
      return dX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, dX(XX)
    }

    function hX() {
      return hX = Object.assign ? Object.assign.bind() : function(XX) {
        for (var RX = 1; RX < arguments.length; RX++) {
          var CX = arguments[RX];
          for (var fX in CX) Object.prototype.hasOwnProperty.call(CX, fX) && (XX[fX] = CX[fX])
        }
        return XX
      }, hX.apply(this, arguments)
    }

    function PX(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function GX(XX, RX) {
      for (var CX = 0; CX < RX.length; CX++) {
        var fX = RX[CX];
        fX.enumerable = fX.enumerable || !1, fX.configurable = !0, "value" in fX && (fX.writable = !0), Object.defineProperty(XX, uX(fX.key), fX)
      }
    }

    function NX(XX, RX, CX) {
      return RX = bX(RX),
        function(XX, RX) {
          if (RX && ("object" === dX(RX) || "function" === typeof RX)) return RX;
          if (void 0 !== RX) throw new TypeError("Derived constructors may only return object or undefined");
          return function(XX) {
            if (void 0 === XX) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return XX
          }(XX)
        }(XX, eX() ? Reflect.construct(RX, CX || [], bX(XX).constructor) : RX.apply(XX, CX))
    }

    function eX() {
      try {
        var XX = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (XX) {}
      return (eX = function() {
        return !!XX
      })()
    }

    function bX(XX) {
      return bX = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(XX) {
        return XX.__proto__ || Object.getPrototypeOf(XX)
      }, bX(XX)
    }

    function QX(XX, RX) {
      return QX = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(XX, RX) {
        return XX.__proto__ = RX, XX
      }, QX(XX, RX)
    }

    function TX(XX, RX, CX) {
      return (RX = uX(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }

    function uX(XX) {
      var RX = function(XX, RX) {
        if ("object" != dX(XX) || !XX) return XX;
        var CX = XX[Symbol.toPrimitive];
        if (void 0 !== CX) {
          var fX = CX.call(XX, RX || "default");
          if ("object" != dX(fX)) return fX;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === RX ? String : Number)(XX)
      }(XX, "string");
      return "symbol" == dX(RX) ? RX : RX + ""
    }
    var jX = 32,
      SX = function(XX) {
        function RX() {
          return function(XX, RX) {
            if (!(XX instanceof RX)) throw new TypeError("Cannot call a class as a function")
          }(this, RX), NX(this, RX, arguments)
        }
        return function(XX, RX) {
          if ("function" !== typeof RX && null !== RX) throw new TypeError("Super expression must either be null or a function");
          XX.prototype = Object.create(RX && RX.prototype, {
            constructor: {
              value: XX,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(XX, "prototype", {
            writable: !1
          }), RX && QX(XX, RX)
        }(RX, XX), CX = RX, aX = [{
          key: "renderIcon",
          value: function(XX) {
            var RX = this.props.inactiveColor,
              CX = 16,
              aX = jX / 6,
              nX = jX / 3,
              AX = XX.inactive ? RX : XX.color;
            if ("plainline" === XX.type) return fX.createElement("line", {
              strokeWidth: 4,
              fill: "none",
              stroke: AX,
              strokeDasharray: XX.payload.strokeDasharray,
              x1: 0,
              y1: CX,
              x2: jX,
              y2: CX,
              className: "recharts-legend-icon"
            });
            if ("line" === XX.type) return fX.createElement("path", {
              strokeWidth: 4,
              fill: "none",
              stroke: AX,
              d: "M0,".concat(CX, "h").concat(nX, "\n            A").concat(aX, ",").concat(aX, ",0,1,1,").concat(2 * nX, ",").concat(CX, "\n            H").concat(jX, "M").concat(2 * nX, ",").concat(CX, "\n            A").concat(aX, ",").concat(aX, ",0,1,1,").concat(nX, ",").concat(CX),
              className: "recharts-legend-icon"
            });
            if ("rect" === XX.type) return fX.createElement("path", {
              stroke: "none",
              fill: AX,
              d: "M0,".concat(4, "h").concat(jX, "v").concat(24, "h").concat(-32, "z"),
              className: "recharts-legend-icon"
            });
            if (fX.isValidElement(XX.legendIcon)) {
              var oX = function(XX) {
                for (var RX = 1; RX < arguments.length; RX++) {
                  var CX = null != arguments[RX] ? arguments[RX] : {};
                  RX % 2 ? PX(Object(CX), !0).forEach((function(RX) {
                    TX(XX, RX, CX[RX])
                  })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : PX(Object(CX)).forEach((function(RX) {
                    Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
                  }))
                }
                return XX
              }({}, XX);
              return delete oX.legendIcon, fX.cloneElement(XX.legendIcon, oX)
            }
            return fX.createElement(LX.b, {
              fill: AX,
              cx: CX,
              cy: CX,
              size: jX,
              sizeType: "diameter",
              type: XX.type
            })
          }
        }, {
          key: "renderItems",
          value: function() {
            var XX = this,
              RX = this.props,
              CX = RX.payload,
              aX = RX.iconSize,
              LX = RX.layout,
              dX = RX.formatter,
              PX = RX.inactiveColor,
              GX = {
                x: 0,
                y: 0,
                width: jX,
                height: jX
              },
              NX = {
                display: "horizontal" === LX ? "inline-block" : "block",
                marginRight: 10
              },
              eX = {
                display: "inline-block",
                verticalAlign: "middle",
                marginRight: 4
              };
            return CX.map((function(RX, CX) {
              var LX = RX.formatter || dX,
                bX = (0, AX.c)(TX(TX({
                  "recharts-legend-item": !0
                }, "legend-item-".concat(CX), !0), "inactive", RX.inactive));
              if ("none" === RX.type) return null;
              var QX = nX()(RX.value) ? null : RX.value;
              (0, oX.c)(!nX()(RX.value), 'The name property is also required when using a function for the dataKey of a chart\'s cartesian components. Ex: <Bar name="Name of my Data"/>');
              var uX = RX.inactive ? PX : RX.color;
              return fX.createElement("li", hX({
                className: bX,
                style: NX,
                key: "legend-item-".concat(CX)
              }, (0, cX.h)(XX.props, RX, CX)), fX.createElement(iX.e, {
                width: aX,
                height: aX,
                viewBox: GX,
                style: eX
              }, XX.renderIcon(RX)), fX.createElement("span", {
                className: "recharts-legend-item-text",
                style: {
                  color: uX
                }
              }, LX ? LX(QX, RX, CX) : QX))
            }))
          }
        }, {
          key: "render",
          value: function() {
            var XX = this.props,
              RX = XX.payload,
              CX = XX.layout,
              aX = XX.align;
            if (!RX || !RX.length) return null;
            var nX = {
              padding: 0,
              margin: 0,
              textAlign: "horizontal" === CX ? aX : "left"
            };
            return fX.createElement("ul", {
              className: "recharts-default-legend",
              style: nX
            }, this.renderItems())
          }
        }], aX && GX(CX.prototype, aX), dX && GX(CX, dX), Object.defineProperty(CX, "prototype", {
          writable: !1
        }), CX;
        var CX, aX, dX
      }(fX.PureComponent);
    TX(SX, "displayName", "Legend"), TX(SX, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "middle",
      inactiveColor: "#ccc"
    });
    var zX = CX(6082),
      WX = CX(6897);

    function ZX(XX) {
      return ZX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, ZX(XX)
    }
    var JX = ["ref"];

    function pX(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function BX(XX) {
      for (var RX = 1; RX < arguments.length; RX++) {
        var CX = null != arguments[RX] ? arguments[RX] : {};
        RX % 2 ? pX(Object(CX), !0).forEach((function(RX) {
          yX(XX, RX, CX[RX])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : pX(Object(CX)).forEach((function(RX) {
          Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
        }))
      }
      return XX
    }

    function VX(XX, RX) {
      for (var CX = 0; CX < RX.length; CX++) {
        var fX = RX[CX];
        fX.enumerable = fX.enumerable || !1, fX.configurable = !0, "value" in fX && (fX.writable = !0), Object.defineProperty(XX, kX(fX.key), fX)
      }
    }

    function MX(XX, RX, CX) {
      return RX = FX(RX),
        function(XX, RX) {
          if (RX && ("object" === ZX(RX) || "function" === typeof RX)) return RX;
          if (void 0 !== RX) throw new TypeError("Derived constructors may only return object or undefined");
          return function(XX) {
            if (void 0 === XX) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return XX
          }(XX)
        }(XX, UX() ? Reflect.construct(RX, CX || [], FX(XX).constructor) : RX.apply(XX, CX))
    }

    function UX() {
      try {
        var XX = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (XX) {}
      return (UX = function() {
        return !!XX
      })()
    }

    function FX(XX) {
      return FX = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(XX) {
        return XX.__proto__ || Object.getPrototypeOf(XX)
      }, FX(XX)
    }

    function xX(XX, RX) {
      return xX = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(XX, RX) {
        return XX.__proto__ = RX, XX
      }, xX(XX, RX)
    }

    function yX(XX, RX, CX) {
      return (RX = kX(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }

    function kX(XX) {
      var RX = function(XX, RX) {
        if ("object" != ZX(XX) || !XX) return XX;
        var CX = XX[Symbol.toPrimitive];
        if (void 0 !== CX) {
          var fX = CX.call(XX, RX || "default");
          if ("object" != ZX(fX)) return fX;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === RX ? String : Number)(XX)
      }(XX, "string");
      return "symbol" == ZX(RX) ? RX : RX + ""
    }

    function mX(XX, RX) {
      if (null == XX) return {};
      var CX, fX, aX = function(XX, RX) {
        if (null == XX) return {};
        var CX = {};
        for (var fX in XX)
          if (Object.prototype.hasOwnProperty.call(XX, fX)) {
            if (RX.indexOf(fX) >= 0) continue;
            CX[fX] = XX[fX]
          } return CX
      }(XX, RX);
      if (Object.getOwnPropertySymbols) {
        var nX = Object.getOwnPropertySymbols(XX);
        for (fX = 0; fX < nX.length; fX++) CX = nX[fX], RX.indexOf(CX) >= 0 || Object.prototype.propertyIsEnumerable.call(XX, CX) && (aX[CX] = XX[CX])
      }
      return aX
    }

    function vX(XX) {
      return XX.value
    }
    var KX = function(XX) {
      function RX() {
        var XX;
        ! function(XX, RX) {
          if (!(XX instanceof RX)) throw new TypeError("Cannot call a class as a function")
        }(this, RX);
        for (var CX = arguments.length, fX = new Array(CX), aX = 0; aX < CX; aX++) fX[aX] = arguments[aX];
        return yX(XX = MX(this, RX, [].concat(fX)), "lastBoundingBox", {
          width: -1,
          height: -1
        }), XX
      }
      return function(XX, RX) {
        if ("function" !== typeof RX && null !== RX) throw new TypeError("Super expression must either be null or a function");
        XX.prototype = Object.create(RX && RX.prototype, {
          constructor: {
            value: XX,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(XX, "prototype", {
          writable: !1
        }), RX && xX(XX, RX)
      }(RX, XX), CX = RX, nX = [{
        key: "getWithHeight",
        value: function(XX, RX) {
          var CX = BX(BX({}, this.defaultProps), XX.props).layout;
          return "vertical" === CX && (0, zX.B)(XX.props.height) ? {
            height: XX.props.height
          } : "horizontal" === CX ? {
            width: XX.props.width || RX
          } : null
        }
      }], (aX = [{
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
            var XX = this.wrapperNode.getBoundingClientRect();
            return XX.height = this.wrapperNode.offsetHeight, XX.width = this.wrapperNode.offsetWidth, XX
          }
          return null
        }
      }, {
        key: "updateBBox",
        value: function() {
          var XX = this.props.onBBoxUpdate,
            RX = this.getBBox();
          RX ? (Math.abs(RX.width - this.lastBoundingBox.width) > 1 || Math.abs(RX.height - this.lastBoundingBox.height) > 1) && (this.lastBoundingBox.width = RX.width, this.lastBoundingBox.height = RX.height, XX && XX(RX)) : -1 === this.lastBoundingBox.width && -1 === this.lastBoundingBox.height || (this.lastBoundingBox.width = -1, this.lastBoundingBox.height = -1, XX && XX(null))
        }
      }, {
        key: "getBBoxSnapshot",
        value: function() {
          return this.lastBoundingBox.width >= 0 && this.lastBoundingBox.height >= 0 ? BX({}, this.lastBoundingBox) : {
            width: 0,
            height: 0
          }
        }
      }, {
        key: "getDefaultPosition",
        value: function(XX) {
          var RX, CX, fX = this.props,
            aX = fX.layout,
            nX = fX.align,
            AX = fX.verticalAlign,
            oX = fX.margin,
            iX = fX.chartWidth,
            LX = fX.chartHeight;
          return XX && (void 0 !== XX.left && null !== XX.left || void 0 !== XX.right && null !== XX.right) || (RX = "center" === nX && "vertical" === aX ? {
            left: ((iX || 0) - this.getBBoxSnapshot().width) / 2
          } : "right" === nX ? {
            right: oX && oX.right || 0
          } : {
            left: oX && oX.left || 0
          }), XX && (void 0 !== XX.top && null !== XX.top || void 0 !== XX.bottom && null !== XX.bottom) || (CX = "middle" === AX ? {
            top: ((LX || 0) - this.getBBoxSnapshot().height) / 2
          } : "bottom" === AX ? {
            bottom: oX && oX.bottom || 0
          } : {
            top: oX && oX.top || 0
          }), BX(BX({}, RX), CX)
        }
      }, {
        key: "render",
        value: function() {
          var XX = this,
            RX = this.props,
            CX = RX.content,
            aX = RX.width,
            nX = RX.height,
            AX = RX.wrapperStyle,
            oX = RX.payloadUniqBy,
            iX = RX.payload,
            LX = BX(BX({
              position: "absolute",
              width: aX || "auto",
              height: nX || "auto"
            }, this.getDefaultPosition(AX)), AX);
          return fX.createElement("div", {
            className: "recharts-legend-wrapper",
            style: LX,
            ref: function(RX) {
              XX.wrapperNode = RX
            }
          }, function(XX, RX) {
            if (fX.isValidElement(XX)) return fX.cloneElement(XX, RX);
            if ("function" === typeof XX) return fX.createElement(XX, RX);
            RX.ref;
            var CX = mX(RX, JX);
            return fX.createElement(SX, CX)
          }(CX, BX(BX({}, this.props), {}, {
            payload: (0, WX.c)(iX, oX, vX)
          })))
        }
      }]) && VX(CX.prototype, aX), nX && VX(CX, nX), Object.defineProperty(CX, "prototype", {
        writable: !1
      }), CX;
      var CX, aX, nX
    }(fX.PureComponent);
    yX(KX, "displayName", "Legend"), yX(KX, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "bottom"
    })
  },
  5976: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => eX
    });
    var fX = CX(5985),
      aX = CX(58),
      nX = CX(5993),
      AX = CX.n(nX),
      oX = CX(6082),
      iX = CX(6320),
      LX = CX(6327);

    function cX(XX) {
      return cX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, cX(XX)
    }

    function dX(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function hX(XX) {
      for (var RX = 1; RX < arguments.length; RX++) {
        var CX = null != arguments[RX] ? arguments[RX] : {};
        RX % 2 ? dX(Object(CX), !0).forEach((function(RX) {
          PX(XX, RX, CX[RX])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : dX(Object(CX)).forEach((function(RX) {
          Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
        }))
      }
      return XX
    }

    function PX(XX, RX, CX) {
      return (RX = function(XX) {
        var RX = function(XX, RX) {
          if ("object" != cX(XX) || !XX) return XX;
          var CX = XX[Symbol.toPrimitive];
          if (void 0 !== CX) {
            var fX = CX.call(XX, RX || "default");
            if ("object" != cX(fX)) return fX;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === RX ? String : Number)(XX)
        }(XX, "string");
        return "symbol" == cX(RX) ? RX : RX + ""
      }(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }

    function GX(XX, RX) {
      return function(XX) {
        if (Array.isArray(XX)) return XX
      }(XX) || function(XX, RX) {
        var CX = null == XX ? null : "undefined" != typeof Symbol && XX[Symbol.iterator] || XX["@@iterator"];
        if (null != CX) {
          var fX, aX, nX, AX, oX = [],
            iX = !0,
            LX = !1;
          try {
            if (nX = (CX = CX.call(XX)).next, 0 === RX) {
              if (Object(CX) !== CX) return;
              iX = !1
            } else
              for (; !(iX = (fX = nX.call(CX)).done) && (oX.push(fX.value), oX.length !== RX); iX = !0);
          } catch (XX) {
            LX = !0, aX = XX
          } finally {
            try {
              if (!iX && null != CX.return && (AX = CX.return(), Object(AX) !== AX)) return
            } finally {
              if (LX) throw aX
            }
          }
          return oX
        }
      }(XX, RX) || function(XX, RX) {
        if (!XX) return;
        if ("string" === typeof XX) return NX(XX, RX);
        var CX = Object.prototype.toString.call(XX).slice(8, -1);
        "Object" === CX && XX.constructor && (CX = XX.constructor.name);
        if ("Map" === CX || "Set" === CX) return Array.from(XX);
        if ("Arguments" === CX || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(CX)) return NX(XX, RX)
      }(XX, RX) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function NX(XX, RX) {
      (null == RX || RX > XX.length) && (RX = XX.length);
      for (var CX = 0, fX = new Array(RX); CX < RX; CX++) fX[CX] = XX[CX];
      return fX
    }
    var eX = (0, aX.forwardRef)((function(XX, RX) {
      var CX = XX.aspect,
        nX = XX.initialDimension,
        cX = void 0 === nX ? {
          width: -1,
          height: -1
        } : nX,
        dX = XX.width,
        PX = void 0 === dX ? "100%" : dX,
        NX = XX.height,
        eX = void 0 === NX ? "100%" : NX,
        bX = XX.minWidth,
        QX = void 0 === bX ? 0 : bX,
        TX = XX.minHeight,
        uX = XX.maxHeight,
        jX = XX.children,
        SX = XX.debounce,
        zX = void 0 === SX ? 0 : SX,
        WX = XX.id,
        ZX = XX.className,
        JX = XX.kS,
        pX = XX.style,
        BX = void 0 === pX ? {} : pX,
        VX = (0, aX.useRef)(null),
        MX = (0, aX.useRef)();
      MX.current = JX, (0, aX.useImperativeHandle)(RX, (function() {
        return Object.defineProperty(VX.current, "current", {
          get: function() {
            return console.warn("The usage of ref.current.current is deprecated and will no longer be supported."), VX.current
          },
          configurable: !0
        })
      }));
      var UX = GX((0, aX.useState)({
          containerWidth: cX.width,
          containerHeight: cX.height
        }), 2),
        FX = UX[0],
        xX = UX[1],
        yX = (0, aX.useCallback)((function(XX, RX) {
          xX((function(CX) {
            var fX = Math.round(XX),
              aX = Math.round(RX);
            return CX.containerWidth === fX && CX.containerHeight === aX ? CX : {
              containerWidth: fX,
              containerHeight: aX
            }
          }))
        }), []);
      (0, aX.useEffect)((function() {
        var XX = function(XX) {
          var RX, CX = XX[0].contentRect,
            fX = CX.width,
            aX = CX.height;
          yX(fX, aX), null === (RX = MX.current) || void 0 === RX || RX.call(MX, fX, aX)
        };
        zX > 0 && (XX = AX()(XX, zX, {
          trailing: !0,
          leading: !1
        }));
        var RX = new ResizeObserver(XX),
          CX = VX.current.getBoundingClientRect(),
          fX = CX.width,
          aX = CX.height;
        return yX(fX, aX), RX.observe(VX.current),
          function() {
            RX.disconnect()
          }
      }), [yX, zX]);
      var kX = (0, aX.useMemo)((function() {
        var XX = FX.containerWidth,
          RX = FX.containerHeight;
        if (XX < 0 || RX < 0) return null;
        (0, iX.c)((0, oX.D)(PX) || (0, oX.D)(eX), "The width(%s) and height(%s) are both fixed numbers,\n       maybe you don't need to use a ResponsiveContainer.", PX, eX), (0, iX.c)(!CX || CX > 0, "The aspect(%s) must be greater than zero.", CX);
        var fX = (0, oX.D)(PX) ? XX : PX,
          nX = (0, oX.D)(eX) ? RX : eX;
        CX && CX > 0 && (fX ? nX = fX / CX : nX && (fX = nX * CX), uX && nX > uX && (nX = uX)), (0, iX.c)(fX > 0 || nX > 0, "The width(%s) and height(%s) of chart should be greater than 0,\n       please check the style of container, or the props width(%s) and height(%s),\n       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the\n       height and width.", fX, nX, PX, eX, QX, TX, CX);
        var AX = !Array.isArray(jX) && (0, LX.k)(jX.type).endsWith("Chart");
        return aX.Children.map(jX, (function(XX) {
          return aX.isValidElement(XX) ? (0, aX.cloneElement)(XX, hX({
            width: fX,
            height: nX
          }, AX ? {
            style: hX({
              height: "100%",
              width: "100%",
              maxHeight: nX,
              maxWidth: fX
            }, XX.props.style)
          } : {})) : XX
        }))
      }), [CX, jX, eX, uX, TX, QX, FX, PX]);
      return aX.createElement("div", {
        id: WX ? "".concat(WX) : void 0,
        className: (0, fX.c)("recharts-responsive-container", ZX),
        style: hX(hX({}, BX), {}, {
          width: PX,
          height: eX,
          minWidth: QX,
          minHeight: TX,
          maxHeight: uX
        }),
        ref: VX
      }, kX)
    }))
  },
  7034: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => qX
    });
    var fX = CX(58),
      aX = CX(6317),
      nX = CX.n(aX),
      AX = CX(5985),
      oX = CX(6082),
      iX = CX(6889),
      LX = CX(6327),
      cX = CX(7041);

    function dX(XX) {
      return dX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, dX(XX)
    }

    function hX(XX, RX) {
      return function(XX) {
        if (Array.isArray(XX)) return XX
      }(XX) || function(XX, RX) {
        var CX = null == XX ? null : "undefined" != typeof Symbol && XX[Symbol.iterator] || XX["@@iterator"];
        if (null != CX) {
          var fX, aX, nX, AX, oX = [],
            iX = !0,
            LX = !1;
          try {
            if (nX = (CX = CX.call(XX)).next, 0 === RX) {
              if (Object(CX) !== CX) return;
              iX = !1
            } else
              for (; !(iX = (fX = nX.call(CX)).done) && (oX.push(fX.value), oX.length !== RX); iX = !0);
          } catch (XX) {
            LX = !0, aX = XX
          } finally {
            try {
              if (!iX && null != CX.return && (AX = CX.return(), Object(AX) !== AX)) return
            } finally {
              if (LX) throw aX
            }
          }
          return oX
        }
      }(XX, RX) || function(XX, RX) {
        if (!XX) return;
        if ("string" === typeof XX) return PX(XX, RX);
        var CX = Object.prototype.toString.call(XX).slice(8, -1);
        "Object" === CX && XX.constructor && (CX = XX.constructor.name);
        if ("Map" === CX || "Set" === CX) return Array.from(XX);
        if ("Arguments" === CX || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(CX)) return PX(XX, RX)
      }(XX, RX) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function PX(XX, RX) {
      (null == RX || RX > XX.length) && (RX = XX.length);
      for (var CX = 0, fX = new Array(RX); CX < RX; CX++) fX[CX] = XX[CX];
      return fX
    }

    function GX(XX, RX) {
      for (var CX = 0; CX < RX.length; CX++) {
        var fX = RX[CX];
        fX.enumerable = fX.enumerable || !1, fX.configurable = !0, "value" in fX && (fX.writable = !0), Object.defineProperty(XX, NX(fX.key), fX)
      }
    }

    function NX(XX) {
      var RX = function(XX, RX) {
        if ("object" != dX(XX) || !XX) return XX;
        var CX = XX[Symbol.toPrimitive];
        if (void 0 !== CX) {
          var fX = CX.call(XX, RX || "default");
          if ("object" != dX(fX)) return fX;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === RX ? String : Number)(XX)
      }(XX, "string");
      return "symbol" == dX(RX) ? RX : RX + ""
    }
    var eX = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      bX = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      QX = /^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/,
      TX = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,
      uX = {
        cm: 96 / 2.54,
        mm: 96 / 25.4,
        pt: 96 / 72,
        pc: 16,
        in: 96,
        Q: 96 / 101.6,
        px: 1
      },
      jX = Object.keys(uX),
      SX = "NaN";
    var zX = function() {
      function XX(RX, CX) {
        ! function(XX, RX) {
          if (!(XX instanceof RX)) throw new TypeError("Cannot call a class as a function")
        }(this, XX), this.num = RX, this.unit = CX, this.num = RX, this.unit = CX, Number.isNaN(RX) && (this.unit = ""), "" === CX || QX.test(CX) || (this.num = NaN, this.unit = ""), jX.includes(CX) && (this.num = function(XX, RX) {
          return XX * uX[RX]
        }(RX, CX), this.unit = "px")
      }
      return RX = XX, fX = [{
        key: "parse",
        value: function(RX) {
          var CX, fX = hX(null !== (CX = TX.exec(RX)) && void 0 !== CX ? CX : [], 3),
            aX = fX[1],
            nX = fX[2];
          return new XX(parseFloat(aX), null !== nX && void 0 !== nX ? nX : "")
        }
      }], (CX = [{
        key: "add",
        value: function(RX) {
          return this.unit !== RX.unit ? new XX(NaN, "") : new XX(this.num + RX.num, this.unit)
        }
      }, {
        key: "subtract",
        value: function(RX) {
          return this.unit !== RX.unit ? new XX(NaN, "") : new XX(this.num - RX.num, this.unit)
        }
      }, {
        key: "multiply",
        value: function(RX) {
          return "" !== this.unit && "" !== RX.unit && this.unit !== RX.unit ? new XX(NaN, "") : new XX(this.num * RX.num, this.unit || RX.unit)
        }
      }, {
        key: "divide",
        value: function(RX) {
          return "" !== this.unit && "" !== RX.unit && this.unit !== RX.unit ? new XX(NaN, "") : new XX(this.num / RX.num, this.unit || RX.unit)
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
      }]) && GX(RX.prototype, CX), fX && GX(RX, fX), Object.defineProperty(RX, "prototype", {
        writable: !1
      }), RX;
      var RX, CX, fX
    }();

    function WX(XX) {
      if (XX.includes(SX)) return SX;
      for (var RX = XX; RX.includes("*") || RX.includes("/");) {
        var CX, fX = hX(null !== (CX = eX.exec(RX)) && void 0 !== CX ? CX : [], 4),
          aX = fX[1],
          nX = fX[2],
          AX = fX[3],
          oX = zX.parse(null !== aX && void 0 !== aX ? aX : ""),
          iX = zX.parse(null !== AX && void 0 !== AX ? AX : ""),
          LX = "*" === nX ? oX.multiply(iX) : oX.divide(iX);
        if (LX.isNaN()) return SX;
        RX = RX.replace(eX, LX.toString())
      }
      for (; RX.includes("+") || /.-\d+(?:\.\d+)?/.test(RX);) {
        var cX, dX = hX(null !== (cX = bX.exec(RX)) && void 0 !== cX ? cX : [], 4),
          PX = dX[1],
          GX = dX[2],
          NX = dX[3],
          QX = zX.parse(null !== PX && void 0 !== PX ? PX : ""),
          TX = zX.parse(null !== NX && void 0 !== NX ? NX : ""),
          uX = "+" === GX ? QX.add(TX) : QX.subtract(TX);
        if (uX.isNaN()) return SX;
        RX = RX.replace(bX, uX.toString())
      }
      return RX
    }
    var ZX = /\(([^()]*)\)/;

    function JX(XX) {
      var RX = XX.replace(/\s+/g, "");
      return RX = function(XX) {
        for (var RX = XX; RX.includes("(");) {
          var CX = hX(ZX.exec(RX), 2)[1];
          RX = RX.replace(ZX, WX(CX))
        }
        return RX
      }(RX), RX = WX(RX)
    }

    function pX(XX) {
      var RX = function(XX) {
        try {
          return JX(XX)
        } catch (RX) {
          return SX
        }
      }(XX.slice(5, -1));
      return RX === SX ? "" : RX
    }
    var BX = ["x", "y", "lineHeight", "capHeight", "scaleToFit", "textAnchor", "verticalAnchor", "fill"],
      VX = ["dx", "dy", "angle", "className", "breakAll"];

    function MX() {
      return MX = Object.assign ? Object.assign.bind() : function(XX) {
        for (var RX = 1; RX < arguments.length; RX++) {
          var CX = arguments[RX];
          for (var fX in CX) Object.prototype.hasOwnProperty.call(CX, fX) && (XX[fX] = CX[fX])
        }
        return XX
      }, MX.apply(this, arguments)
    }

    function UX(XX, RX) {
      if (null == XX) return {};
      var CX, fX, aX = function(XX, RX) {
        if (null == XX) return {};
        var CX = {};
        for (var fX in XX)
          if (Object.prototype.hasOwnProperty.call(XX, fX)) {
            if (RX.indexOf(fX) >= 0) continue;
            CX[fX] = XX[fX]
          } return CX
      }(XX, RX);
      if (Object.getOwnPropertySymbols) {
        var nX = Object.getOwnPropertySymbols(XX);
        for (fX = 0; fX < nX.length; fX++) CX = nX[fX], RX.indexOf(CX) >= 0 || Object.prototype.propertyIsEnumerable.call(XX, CX) && (aX[CX] = XX[CX])
      }
      return aX
    }

    function FX(XX, RX) {
      return function(XX) {
        if (Array.isArray(XX)) return XX
      }(XX) || function(XX, RX) {
        var CX = null == XX ? null : "undefined" != typeof Symbol && XX[Symbol.iterator] || XX["@@iterator"];
        if (null != CX) {
          var fX, aX, nX, AX, oX = [],
            iX = !0,
            LX = !1;
          try {
            if (nX = (CX = CX.call(XX)).next, 0 === RX) {
              if (Object(CX) !== CX) return;
              iX = !1
            } else
              for (; !(iX = (fX = nX.call(CX)).done) && (oX.push(fX.value), oX.length !== RX); iX = !0);
          } catch (XX) {
            LX = !0, aX = XX
          } finally {
            try {
              if (!iX && null != CX.return && (AX = CX.return(), Object(AX) !== AX)) return
            } finally {
              if (LX) throw aX
            }
          }
          return oX
        }
      }(XX, RX) || function(XX, RX) {
        if (!XX) return;
        if ("string" === typeof XX) return xX(XX, RX);
        var CX = Object.prototype.toString.call(XX).slice(8, -1);
        "Object" === CX && XX.constructor && (CX = XX.constructor.name);
        if ("Map" === CX || "Set" === CX) return Array.from(XX);
        if ("Arguments" === CX || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(CX)) return xX(XX, RX)
      }(XX, RX) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function xX(XX, RX) {
      (null == RX || RX > XX.length) && (RX = XX.length);
      for (var CX = 0, fX = new Array(RX); CX < RX; CX++) fX[CX] = XX[CX];
      return fX
    }
    var yX = /[ \f\n\r\t\v\u2028\u2029]+/,
      kX = function(XX) {
        var RX = XX.children,
          CX = XX.breakAll,
          fX = XX.style;
        try {
          var aX = [];
          return nX()(RX) || (aX = CX ? RX.toString().split("") : RX.toString().split(yX)), {
            wordsWithComputedWidth: aX.map((function(XX) {
              return {
                word: XX,
                width: (0, cX.f)(XX, fX).width
              }
            })),
            spaceWidth: CX ? 0 : (0, cX.f)("\xa0", fX).width
          }
        } catch (AX) {
          return null
        }
      },
      mX = function(XX) {
        return [{
          words: nX()(XX) ? [] : XX.toString().split(yX)
        }]
      },
      vX = function(XX) {
        var RX = XX.width,
          CX = XX.scaleToFit,
          fX = XX.children,
          aX = XX.style,
          nX = XX.breakAll,
          AX = XX.maxLines;
        if ((RX || CX) && !iX.e.isSsr) {
          var LX = kX({
            breakAll: nX,
            children: fX,
            style: aX
          });
          return LX ? function(XX, RX, CX, fX, aX) {
            var nX = XX.maxLines,
              AX = XX.children,
              iX = XX.style,
              LX = XX.breakAll,
              cX = (0, oX.B)(nX),
              dX = AX,
              hX = function() {
                return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : []).reduce((function(XX, RX) {
                  var nX = RX.word,
                    AX = RX.width,
                    oX = XX[XX.length - 1];
                  if (oX && (null == fX || aX || oX.width + AX + CX < Number(fX))) oX.words.push(nX), oX.width += AX + CX;
                  else {
                    var iX = {
                      words: [nX],
                      width: AX
                    };
                    XX.push(iX)
                  }
                  return XX
                }), [])
              },
              PX = hX(RX);
            if (!cX) return PX;
            for (var GX, NX = function(XX) {
                var RX = dX.slice(0, XX),
                  CX = kX({
                    breakAll: LX,
                    style: iX,
                    children: RX + "\u2026"
                  }).wordsWithComputedWidth,
                  aX = hX(CX),
                  AX = aX.length > nX || function(XX) {
                    return XX.reduce((function(XX, RX) {
                      return XX.width > RX.width ? XX : RX
                    }))
                  }(aX).width > Number(fX);
                return [AX, aX]
              }, eX = 0, bX = dX.length - 1, QX = 0; eX <= bX && QX <= dX.length - 1;) {
              var TX = Math.floor((eX + bX) / 2),
                uX = FX(NX(TX - 1), 2),
                jX = uX[0],
                SX = uX[1],
                zX = FX(NX(TX), 1)[0];
              if (jX || zX || (eX = TX + 1), jX && zX && (bX = TX - 1), !jX && zX) {
                GX = SX;
                break
              }
              QX++
            }
            return GX || PX
          }({
            breakAll: nX,
            children: fX,
            maxLines: AX,
            style: aX
          }, LX.wordsWithComputedWidth, LX.spaceWidth, RX, CX) : mX(fX)
        }
        return mX(fX)
      },
      KX = "#808080",
      qX = function(XX) {
        var RX = XX.x,
          CX = void 0 === RX ? 0 : RX,
          aX = XX.y,
          nX = void 0 === aX ? 0 : aX,
          iX = XX.lineHeight,
          cX = void 0 === iX ? "1em" : iX,
          dX = XX.capHeight,
          hX = void 0 === dX ? "0.71em" : dX,
          PX = XX.scaleToFit,
          GX = void 0 !== PX && PX,
          NX = XX.textAnchor,
          eX = void 0 === NX ? "start" : NX,
          bX = XX.verticalAnchor,
          QX = void 0 === bX ? "end" : bX,
          TX = XX.fill,
          uX = void 0 === TX ? KX : TX,
          jX = UX(XX, BX),
          SX = (0, fX.useMemo)((function() {
            return vX({
              breakAll: jX.breakAll,
              children: jX.children,
              maxLines: jX.maxLines,
              scaleToFit: GX,
              style: jX.style,
              width: jX.width
            })
          }), [jX.breakAll, jX.children, jX.maxLines, GX, jX.style, jX.width]),
          zX = jX.dx,
          WX = jX.dy,
          ZX = jX.angle,
          JX = jX.className,
          FX = jX.breakAll,
          xX = UX(jX, VX);
        if (!(0, oX.z)(CX) || !(0, oX.z)(nX)) return null;
        var yX, kX = CX + ((0, oX.B)(zX) ? zX : 0),
          mX = nX + ((0, oX.B)(WX) ? WX : 0);
        switch (QX) {
          case "start":
            yX = pX("calc(".concat(hX, ")"));
            break;
          case "middle":
            yX = pX("calc(".concat((SX.length - 1) / 2, " * -").concat(cX, " + (").concat(hX, " / 2))"));
            break;
          default:
            yX = pX("calc(".concat(SX.length - 1, " * -").concat(cX, ")"))
        }
        var qX = [];
        if (GX) {
          var lX = SX[0].width,
            YX = jX.width;
          qX.push("scale(".concat(((0, oX.B)(YX) ? YX / lX : 1) / lX, ")"))
        }
        return ZX && qX.push("rotate(".concat(ZX, ", ").concat(kX, ", ").concat(mX, ")")), qX.length && (xX.transform = qX.join(" ")), fX.createElement("text", MX({}, (0, LX.b)(xX, !0), {
          x: kX,
          y: mX,
          className: (0, AX.c)("recharts-text", JX),
          textAnchor: eX,
          fill: uX.includes("url") ? KX : uX
        }), SX.map((function(XX, RX) {
          var CX = XX.words.join(FX ? "" : " ");
          return fX.createElement("tspan", {
            x: kX,
            dy: 0 === RX ? yX : cX,
            key: "".concat(CX, "-").concat(RX)
          }, CX)
        })))
      }
  },
  6885: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => EX
    });
    var fX = CX(58),
      aX = CX(6415),
      nX = CX.n(aX),
      AX = CX(6317),
      oX = CX.n(AX),
      iX = CX(5985),
      LX = CX(6082);

    function cX(XX) {
      return cX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, cX(XX)
    }

    function dX() {
      return dX = Object.assign ? Object.assign.bind() : function(XX) {
        for (var RX = 1; RX < arguments.length; RX++) {
          var CX = arguments[RX];
          for (var fX in CX) Object.prototype.hasOwnProperty.call(CX, fX) && (XX[fX] = CX[fX])
        }
        return XX
      }, dX.apply(this, arguments)
    }

    function hX(XX, RX) {
      return function(XX) {
        if (Array.isArray(XX)) return XX
      }(XX) || function(XX, RX) {
        var CX = null == XX ? null : "undefined" != typeof Symbol && XX[Symbol.iterator] || XX["@@iterator"];
        if (null != CX) {
          var fX, aX, nX, AX, oX = [],
            iX = !0,
            LX = !1;
          try {
            if (nX = (CX = CX.call(XX)).next, 0 === RX) {
              if (Object(CX) !== CX) return;
              iX = !1
            } else
              for (; !(iX = (fX = nX.call(CX)).done) && (oX.push(fX.value), oX.length !== RX); iX = !0);
          } catch (XX) {
            LX = !0, aX = XX
          } finally {
            try {
              if (!iX && null != CX.return && (AX = CX.return(), Object(AX) !== AX)) return
            } finally {
              if (LX) throw aX
            }
          }
          return oX
        }
      }(XX, RX) || function(XX, RX) {
        if (!XX) return;
        if ("string" === typeof XX) return PX(XX, RX);
        var CX = Object.prototype.toString.call(XX).slice(8, -1);
        "Object" === CX && XX.constructor && (CX = XX.constructor.name);
        if ("Map" === CX || "Set" === CX) return Array.from(XX);
        if ("Arguments" === CX || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(CX)) return PX(XX, RX)
      }(XX, RX) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function PX(XX, RX) {
      (null == RX || RX > XX.length) && (RX = XX.length);
      for (var CX = 0, fX = new Array(RX); CX < RX; CX++) fX[CX] = XX[CX];
      return fX
    }

    function GX(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function NX(XX) {
      for (var RX = 1; RX < arguments.length; RX++) {
        var CX = null != arguments[RX] ? arguments[RX] : {};
        RX % 2 ? GX(Object(CX), !0).forEach((function(RX) {
          eX(XX, RX, CX[RX])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : GX(Object(CX)).forEach((function(RX) {
          Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
        }))
      }
      return XX
    }

    function eX(XX, RX, CX) {
      return (RX = function(XX) {
        var RX = function(XX, RX) {
          if ("object" != cX(XX) || !XX) return XX;
          var CX = XX[Symbol.toPrimitive];
          if (void 0 !== CX) {
            var fX = CX.call(XX, RX || "default");
            if ("object" != cX(fX)) return fX;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === RX ? String : Number)(XX)
        }(XX, "string");
        return "symbol" == cX(RX) ? RX : RX + ""
      }(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }

    function bX(XX) {
      return Array.isArray(XX) && (0, LX.z)(XX[0]) && (0, LX.z)(XX[1]) ? XX.join(" ~ ") : XX
    }
    var QX = function(XX) {
      var RX = XX.separator,
        CX = void 0 === RX ? " : " : RX,
        aX = XX.contentStyle,
        AX = void 0 === aX ? {} : aX,
        cX = XX.itemStyle,
        PX = void 0 === cX ? {} : cX,
        GX = XX.labelStyle,
        eX = void 0 === GX ? {} : GX,
        QX = XX.payload,
        TX = XX.formatter,
        uX = XX.itemSorter,
        jX = XX.wrapperClassName,
        SX = XX.labelClassName,
        zX = XX.label,
        WX = XX.labelFormatter,
        ZX = XX.accessibilityLayer,
        JX = void 0 !== ZX && ZX,
        pX = NX({
          margin: 0,
          padding: 10,
          backgroundColor: "#fff",
          border: "1px solid #ccc",
          whiteSpace: "nowrap"
        }, AX),
        BX = NX({
          margin: 0
        }, eX),
        VX = !oX()(zX),
        MX = VX ? zX : "",
        UX = (0, iX.c)("recharts-default-tooltip", jX),
        FX = (0, iX.c)("recharts-tooltip-label", SX);
      VX && WX && void 0 !== QX && null !== QX && (MX = WX(zX, QX));
      var xX = JX ? {
        role: "status",
        "aria-live": "assertive"
      } : {};
      return fX.createElement("div", dX({
        className: UX,
        style: pX
      }, xX), fX.createElement("p", {
        className: FX,
        style: BX
      }, fX.isValidElement(MX) ? MX : "".concat(MX)), function() {
        if (QX && QX.length) {
          var XX = (uX ? nX()(QX, uX) : QX).map((function(XX, RX) {
            if ("none" === XX.type) return null;
            var aX = NX({
                display: "block",
                paddingTop: 4,
                paddingBottom: 4,
                color: XX.color || "#000"
              }, PX),
              nX = XX.formatter || TX || bX,
              AX = XX.value,
              oX = XX.name,
              iX = AX,
              cX = oX;
            if (nX && null != iX && null != cX) {
              var dX = nX(AX, oX, XX, RX, QX);
              if (Array.isArray(dX)) {
                var GX = hX(dX, 2);
                iX = GX[0], cX = GX[1]
              } else iX = dX
            }
            return fX.createElement("li", {
              className: "recharts-tooltip-item",
              key: "tooltip-item-".concat(RX),
              style: aX
            }, (0, LX.z)(cX) ? fX.createElement("span", {
              className: "recharts-tooltip-item-name"
            }, cX) : null, (0, LX.z)(cX) ? fX.createElement("span", {
              className: "recharts-tooltip-item-separator"
            }, CX) : null, fX.createElement("span", {
              className: "recharts-tooltip-item-value"
            }, iX), fX.createElement("span", {
              className: "recharts-tooltip-item-unit"
            }, XX.unit || ""))
          }));
          return fX.createElement("ul", {
            className: "recharts-tooltip-item-list",
            style: {
              padding: 0,
              margin: 0
            }
          }, XX)
        }
        return null
      }())
    };

    function TX(XX) {
      return TX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, TX(XX)
    }

    function uX(XX, RX, CX) {
      return (RX = function(XX) {
        var RX = function(XX, RX) {
          if ("object" != TX(XX) || !XX) return XX;
          var CX = XX[Symbol.toPrimitive];
          if (void 0 !== CX) {
            var fX = CX.call(XX, RX || "default");
            if ("object" != TX(fX)) return fX;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === RX ? String : Number)(XX)
        }(XX, "string");
        return "symbol" == TX(RX) ? RX : RX + ""
      }(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }
    var jX = "recharts-tooltip-wrapper",
      SX = {
        visibility: "hidden"
      };

    function zX(XX) {
      var RX = XX.coordinate,
        CX = XX.translateX,
        fX = XX.translateY;
      return (0, iX.c)(jX, uX(uX(uX(uX({}, "".concat(jX, "-right"), (0, LX.B)(CX) && RX && (0, LX.B)(RX.x) && CX >= RX.x), "".concat(jX, "-left"), (0, LX.B)(CX) && RX && (0, LX.B)(RX.x) && CX < RX.x), "".concat(jX, "-bottom"), (0, LX.B)(fX) && RX && (0, LX.B)(RX.y) && fX >= RX.y), "".concat(jX, "-top"), (0, LX.B)(fX) && RX && (0, LX.B)(RX.y) && fX < RX.y))
    }

    function WX(XX) {
      var RX = XX.allowEscapeViewBox,
        CX = XX.coordinate,
        fX = XX.key,
        aX = XX.offsetTopLeft,
        nX = XX.position,
        AX = XX.reverseDirection,
        oX = XX.tooltipDimension,
        iX = XX.viewBox,
        cX = XX.viewBoxDimension;
      if (nX && (0, LX.B)(nX[fX])) return nX[fX];
      var dX = CX[fX] - oX - aX,
        hX = CX[fX] + aX;
      return RX[fX] ? AX[fX] ? dX : hX : AX[fX] ? dX < iX[fX] ? Math.max(hX, iX[fX]) : Math.max(dX, iX[fX]) : hX + oX > iX[fX] + cX ? Math.max(dX, iX[fX]) : Math.max(hX, iX[fX])
    }

    function ZX(XX) {
      return ZX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, ZX(XX)
    }

    function JX(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function pX(XX) {
      for (var RX = 1; RX < arguments.length; RX++) {
        var CX = null != arguments[RX] ? arguments[RX] : {};
        RX % 2 ? JX(Object(CX), !0).forEach((function(RX) {
          xX(XX, RX, CX[RX])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : JX(Object(CX)).forEach((function(RX) {
          Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
        }))
      }
      return XX
    }

    function BX(XX, RX) {
      for (var CX = 0; CX < RX.length; CX++) {
        var fX = RX[CX];
        fX.enumerable = fX.enumerable || !1, fX.configurable = !0, "value" in fX && (fX.writable = !0), Object.defineProperty(XX, yX(fX.key), fX)
      }
    }

    function VX(XX, RX, CX) {
      return RX = UX(RX),
        function(XX, RX) {
          if (RX && ("object" === ZX(RX) || "function" === typeof RX)) return RX;
          if (void 0 !== RX) throw new TypeError("Derived constructors may only return object or undefined");
          return function(XX) {
            if (void 0 === XX) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return XX
          }(XX)
        }(XX, MX() ? Reflect.construct(RX, CX || [], UX(XX).constructor) : RX.apply(XX, CX))
    }

    function MX() {
      try {
        var XX = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (XX) {}
      return (MX = function() {
        return !!XX
      })()
    }

    function UX(XX) {
      return UX = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(XX) {
        return XX.__proto__ || Object.getPrototypeOf(XX)
      }, UX(XX)
    }

    function FX(XX, RX) {
      return FX = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(XX, RX) {
        return XX.__proto__ = RX, XX
      }, FX(XX, RX)
    }

    function xX(XX, RX, CX) {
      return (RX = yX(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }

    function yX(XX) {
      var RX = function(XX, RX) {
        if ("object" != ZX(XX) || !XX) return XX;
        var CX = XX[Symbol.toPrimitive];
        if (void 0 !== CX) {
          var fX = CX.call(XX, RX || "default");
          if ("object" != ZX(fX)) return fX;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === RX ? String : Number)(XX)
      }(XX, "string");
      return "symbol" == ZX(RX) ? RX : RX + ""
    }
    var kX = function(XX) {
        function RX() {
          var XX;
          ! function(XX, RX) {
            if (!(XX instanceof RX)) throw new TypeError("Cannot call a class as a function")
          }(this, RX);
          for (var CX = arguments.length, fX = new Array(CX), aX = 0; aX < CX; aX++) fX[aX] = arguments[aX];
          return xX(XX = VX(this, RX, [].concat(fX)), "state", {
            dismissed: !1,
            dismissedAtCoordinate: {
              x: 0,
              y: 0
            },
            lastBoundingBox: {
              width: -1,
              height: -1
            }
          }), xX(XX, "handleKeyDown", (function(RX) {
            var CX, fX, aX, nX;
            "Escape" === RX.key && XX.setState({
              dismissed: !0,
              dismissedAtCoordinate: {
                x: null !== (CX = null === (fX = XX.props.coordinate) || void 0 === fX ? void 0 : fX.x) && void 0 !== CX ? CX : 0,
                y: null !== (aX = null === (nX = XX.props.coordinate) || void 0 === nX ? void 0 : nX.y) && void 0 !== aX ? aX : 0
              }
            })
          })), XX
        }
        return function(XX, RX) {
          if ("function" !== typeof RX && null !== RX) throw new TypeError("Super expression must either be null or a function");
          XX.prototype = Object.create(RX && RX.prototype, {
            constructor: {
              value: XX,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(XX, "prototype", {
            writable: !1
          }), RX && FX(XX, RX)
        }(RX, XX), CX = RX, (aX = [{
          key: "updateBBox",
          value: function() {
            if (this.wrapperNode && this.wrapperNode.getBoundingClientRect) {
              var XX = this.wrapperNode.getBoundingClientRect();
              (Math.abs(XX.width - this.state.lastBoundingBox.width) > 1 || Math.abs(XX.height - this.state.lastBoundingBox.height) > 1) && this.setState({
                lastBoundingBox: {
                  width: XX.width,
                  height: XX.height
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
            var XX, RX;
            this.props.active && this.updateBBox(), this.state.dismissed && ((null === (XX = this.props.coordinate) || void 0 === XX ? void 0 : XX.x) === this.state.dismissedAtCoordinate.x && (null === (RX = this.props.coordinate) || void 0 === RX ? void 0 : RX.y) === this.state.dismissedAtCoordinate.y || (this.state.dismissed = !1))
          }
        }, {
          key: "render",
          value: function() {
            var XX = this,
              RX = this.props,
              CX = RX.active,
              aX = RX.allowEscapeViewBox,
              nX = RX.animationDuration,
              AX = RX.animationEasing,
              oX = RX.children,
              iX = RX.coordinate,
              LX = RX.hasPayload,
              cX = RX.isAnimationActive,
              dX = RX.offset,
              hX = RX.position,
              PX = RX.reverseDirection,
              GX = RX.useTranslate3d,
              NX = RX.viewBox,
              eX = RX.wrapperStyle,
              bX = function(XX) {
                var RX, CX, fX = XX.allowEscapeViewBox,
                  aX = XX.coordinate,
                  nX = XX.offsetTopLeft,
                  AX = XX.position,
                  oX = XX.reverseDirection,
                  iX = XX.tooltipBox,
                  LX = XX.useTranslate3d,
                  cX = XX.viewBox;
                return {
                  cssProperties: iX.height > 0 && iX.width > 0 && aX ? function(XX) {
                    var RX = XX.translateX,
                      CX = XX.translateY;
                    return {
                      transform: XX.useTranslate3d ? "translate3d(".concat(RX, "px, ").concat(CX, "px, 0)") : "translate(".concat(RX, "px, ").concat(CX, "px)")
                    }
                  }({
                    translateX: RX = WX({
                      allowEscapeViewBox: fX,
                      coordinate: aX,
                      key: "x",
                      offsetTopLeft: nX,
                      position: AX,
                      reverseDirection: oX,
                      tooltipDimension: iX.width,
                      viewBox: cX,
                      viewBoxDimension: cX.width
                    }),
                    translateY: CX = WX({
                      allowEscapeViewBox: fX,
                      coordinate: aX,
                      key: "y",
                      offsetTopLeft: nX,
                      position: AX,
                      reverseDirection: oX,
                      tooltipDimension: iX.height,
                      viewBox: cX,
                      viewBoxDimension: cX.height
                    }),
                    useTranslate3d: LX
                  }) : SX,
                  cssClasses: zX({
                    translateX: RX,
                    translateY: CX,
                    coordinate: aX
                  })
                }
              }({
                allowEscapeViewBox: aX,
                coordinate: iX,
                offsetTopLeft: dX,
                position: hX,
                reverseDirection: PX,
                tooltipBox: this.state.lastBoundingBox,
                useTranslate3d: GX,
                viewBox: NX
              }),
              QX = bX.cssClasses,
              TX = bX.cssProperties,
              uX = pX(pX({
                transition: cX && CX ? "transform ".concat(nX, "ms ").concat(AX) : void 0
              }, TX), {}, {
                pointerEvents: "none",
                visibility: !this.state.dismissed && CX && LX ? "visible" : "hidden",
                position: "absolute",
                top: 0,
                left: 0
              }, eX);
            return fX.createElement("div", {
              tabIndex: -1,
              className: QX,
              style: uX,
              ref: function(RX) {
                XX.wrapperNode = RX
              }
            }, oX)
          }
        }]) && BX(CX.prototype, aX), nX && BX(CX, nX), Object.defineProperty(CX, "prototype", {
          writable: !1
        }), CX;
        var CX, aX, nX
      }(fX.PureComponent),
      mX = CX(6889),
      vX = CX(6897);

    function KX(XX) {
      return KX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, KX(XX)
    }

    function qX(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function lX(XX) {
      for (var RX = 1; RX < arguments.length; RX++) {
        var CX = null != arguments[RX] ? arguments[RX] : {};
        RX % 2 ? qX(Object(CX), !0).forEach((function(RX) {
          sX(XX, RX, CX[RX])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : qX(Object(CX)).forEach((function(RX) {
          Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
        }))
      }
      return XX
    }

    function YX(XX, RX) {
      for (var CX = 0; CX < RX.length; CX++) {
        var fX = RX[CX];
        fX.enumerable = fX.enumerable || !1, fX.configurable = !0, "value" in fX && (fX.writable = !0), Object.defineProperty(XX, OX(fX.key), fX)
      }
    }

    function DX(XX, RX, CX) {
      return RX = wX(RX),
        function(XX, RX) {
          if (RX && ("object" === KX(RX) || "function" === typeof RX)) return RX;
          if (void 0 !== RX) throw new TypeError("Derived constructors may only return object or undefined");
          return function(XX) {
            if (void 0 === XX) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return XX
          }(XX)
        }(XX, IX() ? Reflect.construct(RX, CX || [], wX(XX).constructor) : RX.apply(XX, CX))
    }

    function IX() {
      try {
        var XX = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (XX) {}
      return (IX = function() {
        return !!XX
      })()
    }

    function wX(XX) {
      return wX = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(XX) {
        return XX.__proto__ || Object.getPrototypeOf(XX)
      }, wX(XX)
    }

    function HX(XX, RX) {
      return HX = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(XX, RX) {
        return XX.__proto__ = RX, XX
      }, HX(XX, RX)
    }

    function sX(XX, RX, CX) {
      return (RX = OX(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }

    function OX(XX) {
      var RX = function(XX, RX) {
        if ("object" != KX(XX) || !XX) return XX;
        var CX = XX[Symbol.toPrimitive];
        if (void 0 !== CX) {
          var fX = CX.call(XX, RX || "default");
          if ("object" != KX(fX)) return fX;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === RX ? String : Number)(XX)
      }(XX, "string");
      return "symbol" == KX(RX) ? RX : RX + ""
    }

    function gX(XX) {
      return XX.dataKey
    }
    var EX = function(XX) {
      function RX() {
        return function(XX, RX) {
          if (!(XX instanceof RX)) throw new TypeError("Cannot call a class as a function")
        }(this, RX), DX(this, RX, arguments)
      }
      return function(XX, RX) {
        if ("function" !== typeof RX && null !== RX) throw new TypeError("Super expression must either be null or a function");
        XX.prototype = Object.create(RX && RX.prototype, {
          constructor: {
            value: XX,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(XX, "prototype", {
          writable: !1
        }), RX && HX(XX, RX)
      }(RX, XX), CX = RX, (aX = [{
        key: "render",
        value: function() {
          var XX = this,
            RX = this.props,
            CX = RX.active,
            aX = RX.allowEscapeViewBox,
            nX = RX.animationDuration,
            AX = RX.animationEasing,
            oX = RX.content,
            iX = RX.coordinate,
            LX = RX.filterNull,
            cX = RX.isAnimationActive,
            dX = RX.offset,
            hX = RX.payload,
            PX = RX.payloadUniqBy,
            GX = RX.position,
            NX = RX.reverseDirection,
            eX = RX.useTranslate3d,
            bX = RX.viewBox,
            TX = RX.wrapperStyle,
            uX = null !== hX && void 0 !== hX ? hX : [];
          LX && uX.length && (uX = (0, vX.c)(hX.filter((function(RX) {
            return null != RX.value && (!0 !== RX.hide || XX.props.includeHidden)
          })), PX, gX));
          var jX = uX.length > 0;
          return fX.createElement(kX, {
            allowEscapeViewBox: aX,
            animationDuration: nX,
            animationEasing: AX,
            isAnimationActive: cX,
            active: CX,
            coordinate: iX,
            hasPayload: jX,
            offset: dX,
            position: GX,
            reverseDirection: NX,
            useTranslate3d: eX,
            viewBox: bX,
            wrapperStyle: TX
          }, function(XX, RX) {
            return fX.isValidElement(XX) ? fX.cloneElement(XX, RX) : "function" === typeof XX ? fX.createElement(XX, RX) : fX.createElement(QX, RX)
          }(oX, lX(lX({}, this.props), {}, {
            payload: uX
          })))
        }
      }]) && YX(CX.prototype, aX), nX && YX(CX, nX), Object.defineProperty(CX, "prototype", {
        writable: !1
      }), CX;
      var CX, aX, nX
    }(fX.PureComponent);
    sX(EX, "displayName", "Tooltip"), sX(EX, "defaultProps", {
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
      isAnimationActive: !mX.e.isSsr,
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
  6880: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => LX
    });
    var fX = CX(58),
      aX = CX(5985),
      nX = CX(6327),
      AX = ["children", "className"];

    function oX() {
      return oX = Object.assign ? Object.assign.bind() : function(XX) {
        for (var RX = 1; RX < arguments.length; RX++) {
          var CX = arguments[RX];
          for (var fX in CX) Object.prototype.hasOwnProperty.call(CX, fX) && (XX[fX] = CX[fX])
        }
        return XX
      }, oX.apply(this, arguments)
    }

    function iX(XX, RX) {
      if (null == XX) return {};
      var CX, fX, aX = function(XX, RX) {
        if (null == XX) return {};
        var CX = {};
        for (var fX in XX)
          if (Object.prototype.hasOwnProperty.call(XX, fX)) {
            if (RX.indexOf(fX) >= 0) continue;
            CX[fX] = XX[fX]
          } return CX
      }(XX, RX);
      if (Object.getOwnPropertySymbols) {
        var nX = Object.getOwnPropertySymbols(XX);
        for (fX = 0; fX < nX.length; fX++) CX = nX[fX], RX.indexOf(CX) >= 0 || Object.prototype.propertyIsEnumerable.call(XX, CX) && (aX[CX] = XX[CX])
      }
      return aX
    }
    var LX = fX.forwardRef((function(XX, RX) {
      var CX = XX.children,
        LX = XX.className,
        cX = iX(XX, AX),
        dX = (0, aX.c)("recharts-layer", LX);
      return fX.createElement("g", oX({
        className: dX
      }, (0, nX.b)(cX, !0), {
        ref: RX
      }), CX)
    }))
  },
  6875: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => LX
    });
    var fX = CX(58),
      aX = CX(5985),
      nX = CX(6327),
      AX = ["children", "width", "height", "viewBox", "className", "style", "title", "desc"];

    function oX() {
      return oX = Object.assign ? Object.assign.bind() : function(XX) {
        for (var RX = 1; RX < arguments.length; RX++) {
          var CX = arguments[RX];
          for (var fX in CX) Object.prototype.hasOwnProperty.call(CX, fX) && (XX[fX] = CX[fX])
        }
        return XX
      }, oX.apply(this, arguments)
    }

    function iX(XX, RX) {
      if (null == XX) return {};
      var CX, fX, aX = function(XX, RX) {
        if (null == XX) return {};
        var CX = {};
        for (var fX in XX)
          if (Object.prototype.hasOwnProperty.call(XX, fX)) {
            if (RX.indexOf(fX) >= 0) continue;
            CX[fX] = XX[fX]
          } return CX
      }(XX, RX);
      if (Object.getOwnPropertySymbols) {
        var nX = Object.getOwnPropertySymbols(XX);
        for (fX = 0; fX < nX.length; fX++) CX = nX[fX], RX.indexOf(CX) >= 0 || Object.prototype.propertyIsEnumerable.call(XX, CX) && (aX[CX] = XX[CX])
      }
      return aX
    }

    function LX(XX) {
      var RX = XX.children,
        CX = XX.width,
        LX = XX.height,
        cX = XX.viewBox,
        dX = XX.className,
        hX = XX.style,
        PX = XX.title,
        GX = XX.desc,
        NX = iX(XX, AX),
        eX = cX || {
          width: CX,
          height: LX,
          x: 0,
          y: 0
        },
        bX = (0, aX.c)("recharts-surface", dX);
      return fX.createElement("svg", oX({}, (0, nX.b)(NX, !0, "svg"), {
        className: bX,
        width: CX,
        height: LX,
        style: hX,
        viewBox: "".concat(eX.x, " ").concat(eX.y, " ").concat(eX.width, " ").concat(eX.height)
      }), fX.createElement("title", null, PX), fX.createElement("desc", null, GX), RX)
    }
  },
  7264: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => TX,
      e: () => SX,
      i: () => BX,
      j: () => pX,
      k: () => uX,
      n: () => JX,
      o: () => ZX,
      p: () => jX,
      s: () => WX,
      u: () => zX
    });
    var fX = CX(58),
      aX = CX(6868),
      nX = CX(7269),
      AX = CX.n(nX),
      oX = CX(7180),
      iX = CX.n(oX),
      LX = CX(6137),
      cX = CX.n(LX)()((function(XX) {
        return {
          x: XX.left,
          y: XX.top,
          width: XX.width,
          height: XX.height
        }
      }), (function(XX) {
        return ["l", XX.left, "t", XX.top, "w", XX.width, "h", XX.height].join("")
      })),
      dX = CX(6082);
    var hX = (0, fX.createContext)(void 0),
      PX = (0, fX.createContext)(void 0),
      GX = (0, fX.createContext)(void 0),
      NX = (0, fX.createContext)({}),
      eX = (0, fX.createContext)(void 0),
      bX = (0, fX.createContext)(0),
      QX = (0, fX.createContext)(0),
      TX = function(XX) {
        var RX = XX.state,
          CX = RX.xAxisMap,
          aX = RX.yAxisMap,
          nX = RX.offset,
          AX = XX.clipPathId,
          oX = XX.children,
          iX = XX.width,
          LX = XX.height,
          dX = cX(nX);
        return fX.createElement(hX.Provider, {
          value: CX
        }, fX.createElement(PX.Provider, {
          value: aX
        }, fX.createElement(NX.Provider, {
          value: nX
        }, fX.createElement(GX.Provider, {
          value: dX
        }, fX.createElement(eX.Provider, {
          value: AX
        }, fX.createElement(bX.Provider, {
          value: LX
        }, fX.createElement(QX.Provider, {
          value: iX
        }, oX)))))))
      },
      uX = function() {
        return (0, fX.useContext)(eX)
      };
    var jX = function(XX) {
        var RX = (0, fX.useContext)(hX);
        null == RX && (0, aX.d)(!1);
        var CX = RX[XX];
        return null == CX && (0, aX.d)(!1), CX
      },
      SX = function() {
        var XX = (0, fX.useContext)(hX);
        return (0, dX.k)(XX)
      },
      zX = function() {
        var XX = (0, fX.useContext)(PX);
        return AX()(XX, (function(XX) {
          return iX()(XX.domain, Number.isFinite)
        })) || (0, dX.k)(XX)
      },
      WX = function(XX) {
        var RX = (0, fX.useContext)(PX);
        null == RX && (0, aX.d)(!1);
        var CX = RX[XX];
        return null == CX && (0, aX.d)(!1), CX
      },
      ZX = function() {
        return (0, fX.useContext)(GX)
      },
      JX = function() {
        return (0, fX.useContext)(NX)
      },
      pX = function() {
        return (0, fX.useContext)(QX)
      },
      BX = function() {
        return (0, fX.useContext)(bX)
      }
  },
  7289: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => gX
    });
    var fX = CX(58);

    function aX() {}

    function nX(XX, RX, CX) {
      XX._context.bezierCurveTo((2 * XX._x0 + XX._x1) / 3, (2 * XX._y0 + XX._y1) / 3, (XX._x0 + 2 * XX._x1) / 3, (XX._y0 + 2 * XX._y1) / 3, (XX._x0 + 4 * XX._x1 + RX) / 6, (XX._y0 + 4 * XX._y1 + CX) / 6)
    }

    function AX(XX) {
      this._context = XX
    }

    function oX(XX) {
      this._context = XX
    }

    function iX(XX) {
      this._context = XX
    }
    AX.prototype = {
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
            nX(this, this._x1, this._y1);
          case 2:
            this._context.lineTo(this._x1, this._y1)
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(XX, RX) {
        switch (XX = +XX, RX = +RX, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(XX, RX) : this._context.moveTo(XX, RX);
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
          default:
            nX(this, XX, RX)
        }
        this._x0 = this._x1, this._x1 = XX, this._y0 = this._y1, this._y1 = RX
      }
    }, oX.prototype = {
      areaStart: aX,
      areaEnd: aX,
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
      point: function(XX, RX) {
        switch (XX = +XX, RX = +RX, this._point) {
          case 0:
            this._point = 1, this._x2 = XX, this._y2 = RX;
            break;
          case 1:
            this._point = 2, this._x3 = XX, this._y3 = RX;
            break;
          case 2:
            this._point = 3, this._x4 = XX, this._y4 = RX, this._context.moveTo((this._x0 + 4 * this._x1 + XX) / 6, (this._y0 + 4 * this._y1 + RX) / 6);
            break;
          default:
            nX(this, XX, RX)
        }
        this._x0 = this._x1, this._x1 = XX, this._y0 = this._y1, this._y1 = RX
      }
    }, iX.prototype = {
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
      point: function(XX, RX) {
        switch (XX = +XX, RX = +RX, this._point) {
          case 0:
            this._point = 1;
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3;
            var CX = (this._x0 + 4 * this._x1 + XX) / 6,
              fX = (this._y0 + 4 * this._y1 + RX) / 6;
            this._line ? this._context.lineTo(CX, fX) : this._context.moveTo(CX, fX);
            break;
          case 3:
            this._point = 4;
          default:
            nX(this, XX, RX)
        }
        this._x0 = this._x1, this._x1 = XX, this._y0 = this._y1, this._y1 = RX
      }
    };
    class LX {
      constructor(XX, RX) {
        this._context = XX, this._x = RX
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
      point(XX, RX) {
        switch (XX = +XX, RX = +RX, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(XX, RX) : this._context.moveTo(XX, RX);
            break;
          case 1:
            this._point = 2;
          default:
            this._x ? this._context.bezierCurveTo(this._x0 = (this._x0 + XX) / 2, this._y0, this._x0, RX, XX, RX) : this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + RX) / 2, XX, this._y0, XX, RX)
        }
        this._x0 = XX, this._y0 = RX
      }
    }

    function cX(XX) {
      this._context = XX
    }

    function dX(XX) {
      this._context = XX
    }

    function hX(XX) {
      return new dX(XX)
    }

    function PX(XX) {
      return XX < 0 ? -1 : 1
    }

    function GX(XX, RX, CX) {
      var fX = XX._x1 - XX._x0,
        aX = RX - XX._x1,
        nX = (XX._y1 - XX._y0) / (fX || aX < 0 && -0),
        AX = (CX - XX._y1) / (aX || fX < 0 && -0),
        oX = (nX * aX + AX * fX) / (fX + aX);
      return (PX(nX) + PX(AX)) * Math.min(Math.abs(nX), Math.abs(AX), .5 * Math.abs(oX)) || 0
    }

    function NX(XX, RX) {
      var CX = XX._x1 - XX._x0;
      return CX ? (3 * (XX._y1 - XX._y0) / CX - RX) / 2 : RX
    }

    function eX(XX, RX, CX) {
      var fX = XX._x0,
        aX = XX._y0,
        nX = XX._x1,
        AX = XX._y1,
        oX = (nX - fX) / 3;
      XX._context.bezierCurveTo(fX + oX, aX + oX * RX, nX - oX, AX - oX * CX, nX, AX)
    }

    function bX(XX) {
      this._context = XX
    }

    function QX(XX) {
      this._context = new TX(XX)
    }

    function TX(XX) {
      this._context = XX
    }

    function uX(XX) {
      this._context = XX
    }

    function jX(XX) {
      var RX, CX, fX = XX.length - 1,
        aX = new Array(fX),
        nX = new Array(fX),
        AX = new Array(fX);
      for (aX[0] = 0, nX[0] = 2, AX[0] = XX[0] + 2 * XX[1], RX = 1; RX < fX - 1; ++RX) aX[RX] = 1, nX[RX] = 4, AX[RX] = 4 * XX[RX] + 2 * XX[RX + 1];
      for (aX[fX - 1] = 2, nX[fX - 1] = 7, AX[fX - 1] = 8 * XX[fX - 1] + XX[fX], RX = 1; RX < fX; ++RX) CX = aX[RX] / nX[RX - 1], nX[RX] -= CX, AX[RX] -= CX * AX[RX - 1];
      for (aX[fX - 1] = AX[fX - 1] / nX[fX - 1], RX = fX - 2; RX >= 0; --RX) aX[RX] = (AX[RX] - aX[RX + 1]) / nX[RX];
      for (nX[fX - 1] = (XX[fX] + aX[fX - 1]) / 2, RX = 0; RX < fX - 1; ++RX) nX[RX] = 2 * XX[RX + 1] - aX[RX + 1];
      return [aX, nX]
    }

    function SX(XX, RX) {
      this._context = XX, this._t = RX
    }
    cX.prototype = {
      areaStart: aX,
      areaEnd: aX,
      lineStart: function() {
        this._point = 0
      },
      lineEnd: function() {
        this._point && this._context.closePath()
      },
      point: function(XX, RX) {
        XX = +XX, RX = +RX, this._point ? this._context.lineTo(XX, RX) : (this._point = 1, this._context.moveTo(XX, RX))
      }
    }, dX.prototype = {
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
      point: function(XX, RX) {
        switch (XX = +XX, RX = +RX, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(XX, RX) : this._context.moveTo(XX, RX);
            break;
          case 1:
            this._point = 2;
          default:
            this._context.lineTo(XX, RX)
        }
      }
    }, bX.prototype = {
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
            eX(this, this._t0, NX(this, this._t0))
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(XX, RX) {
        var CX = NaN;
        if (RX = +RX, (XX = +XX) !== this._x1 || RX !== this._y1) {
          switch (this._point) {
            case 0:
              this._point = 1, this._line ? this._context.lineTo(XX, RX) : this._context.moveTo(XX, RX);
              break;
            case 1:
              this._point = 2;
              break;
            case 2:
              this._point = 3, eX(this, NX(this, CX = GX(this, XX, RX)), CX);
              break;
            default:
              eX(this, this._t0, CX = GX(this, XX, RX))
          }
          this._x0 = this._x1, this._x1 = XX, this._y0 = this._y1, this._y1 = RX, this._t0 = CX
        }
      }
    }, (QX.prototype = Object.create(bX.prototype)).point = function(XX, RX) {
      bX.prototype.point.call(this, RX, XX)
    }, TX.prototype = {
      moveTo: function(XX, RX) {
        this._context.moveTo(RX, XX)
      },
      closePath: function() {
        this._context.closePath()
      },
      lineTo: function(XX, RX) {
        this._context.lineTo(RX, XX)
      },
      bezierCurveTo: function(XX, RX, CX, fX, aX, nX) {
        this._context.bezierCurveTo(RX, XX, fX, CX, nX, aX)
      }
    }, uX.prototype = {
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
        var XX = this._x,
          RX = this._y,
          CX = XX.length;
        if (CX)
          if (this._line ? this._context.lineTo(XX[0], RX[0]) : this._context.moveTo(XX[0], RX[0]), 2 === CX) this._context.lineTo(XX[1], RX[1]);
          else
            for (var fX = jX(XX), aX = jX(RX), nX = 0, AX = 1; AX < CX; ++nX, ++AX) this._context.bezierCurveTo(fX[0][nX], aX[0][nX], fX[1][nX], aX[1][nX], XX[AX], RX[AX]);
        (this._line || 0 !== this._line && 1 === CX) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null
      },
      point: function(XX, RX) {
        this._x.push(+XX), this._y.push(+RX)
      }
    }, SX.prototype = {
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
      point: function(XX, RX) {
        switch (XX = +XX, RX = +RX, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(XX, RX) : this._context.moveTo(XX, RX);
            break;
          case 1:
            this._point = 2;
          default:
            if (this._t <= 0) this._context.lineTo(this._x, RX), this._context.lineTo(XX, RX);
            else {
              var CX = this._x * (1 - this._t) + XX * this._t;
              this._context.lineTo(CX, this._y), this._context.lineTo(CX, RX)
            }
        }
        this._x = XX, this._y = RX
      }
    };
    var zX = CX(7131),
      WX = CX(7011),
      ZX = CX(7013);

    function JX(XX) {
      return XX[0]
    }

    function pX(XX) {
      return XX[1]
    }

    function BX(XX, RX) {
      var CX = (0, WX.c)(!0),
        fX = null,
        aX = hX,
        nX = null,
        AX = (0, ZX.d)(oX);

      function oX(oX) {
        var iX, LX, cX, dX = (oX = (0, zX.c)(oX)).length,
          hX = !1;
        for (null == fX && (nX = aX(cX = AX())), iX = 0; iX <= dX; ++iX) !(iX < dX && CX(LX = oX[iX], iX, oX)) === hX && ((hX = !hX) ? nX.lineStart() : nX.lineEnd()), hX && nX.point(+XX(LX, iX, oX), +RX(LX, iX, oX));
        if (cX) return nX = null, cX + "" || null
      }
      return XX = "function" === typeof XX ? XX : void 0 === XX ? JX : (0, WX.c)(XX), RX = "function" === typeof RX ? RX : void 0 === RX ? pX : (0, WX.c)(RX), oX.x = function(RX) {
        return arguments.length ? (XX = "function" === typeof RX ? RX : (0, WX.c)(+RX), oX) : XX
      }, oX.y = function(XX) {
        return arguments.length ? (RX = "function" === typeof XX ? XX : (0, WX.c)(+XX), oX) : RX
      }, oX.defined = function(XX) {
        return arguments.length ? (CX = "function" === typeof XX ? XX : (0, WX.c)(!!XX), oX) : CX
      }, oX.curve = function(XX) {
        return arguments.length ? (aX = XX, null != fX && (nX = aX(fX)), oX) : aX
      }, oX.context = function(XX) {
        return arguments.length ? (null == XX ? fX = nX = null : nX = aX(fX = XX), oX) : fX
      }, oX
    }

    function VX(XX, RX, CX) {
      var fX = null,
        aX = (0, WX.c)(!0),
        nX = null,
        AX = hX,
        oX = null,
        iX = (0, ZX.d)(LX);

      function LX(LX) {
        var cX, dX, hX, PX, GX, NX = (LX = (0, zX.c)(LX)).length,
          eX = !1,
          bX = new Array(NX),
          QX = new Array(NX);
        for (null == nX && (oX = AX(GX = iX())), cX = 0; cX <= NX; ++cX) {
          if (!(cX < NX && aX(PX = LX[cX], cX, LX)) === eX)
            if (eX = !eX) dX = cX, oX.areaStart(), oX.lineStart();
            else {
              for (oX.lineEnd(), oX.lineStart(), hX = cX - 1; hX >= dX; --hX) oX.point(bX[hX], QX[hX]);
              oX.lineEnd(), oX.areaEnd()
            } eX && (bX[cX] = +XX(PX, cX, LX), QX[cX] = +RX(PX, cX, LX), oX.point(fX ? +fX(PX, cX, LX) : bX[cX], CX ? +CX(PX, cX, LX) : QX[cX]))
        }
        if (GX) return oX = null, GX + "" || null
      }

      function cX() {
        return BX().defined(aX).curve(AX).context(nX)
      }
      return XX = "function" === typeof XX ? XX : void 0 === XX ? JX : (0, WX.c)(+XX), RX = "function" === typeof RX ? RX : void 0 === RX ? (0, WX.c)(0) : (0, WX.c)(+RX), CX = "function" === typeof CX ? CX : void 0 === CX ? pX : (0, WX.c)(+CX), LX.x = function(RX) {
        return arguments.length ? (XX = "function" === typeof RX ? RX : (0, WX.c)(+RX), fX = null, LX) : XX
      }, LX.x0 = function(RX) {
        return arguments.length ? (XX = "function" === typeof RX ? RX : (0, WX.c)(+RX), LX) : XX
      }, LX.x1 = function(XX) {
        return arguments.length ? (fX = null == XX ? null : "function" === typeof XX ? XX : (0, WX.c)(+XX), LX) : fX
      }, LX.y = function(XX) {
        return arguments.length ? (RX = "function" === typeof XX ? XX : (0, WX.c)(+XX), CX = null, LX) : RX
      }, LX.y0 = function(XX) {
        return arguments.length ? (RX = "function" === typeof XX ? XX : (0, WX.c)(+XX), LX) : RX
      }, LX.y1 = function(XX) {
        return arguments.length ? (CX = null == XX ? null : "function" === typeof XX ? XX : (0, WX.c)(+XX), LX) : CX
      }, LX.lineX0 = LX.lineY0 = function() {
        return cX().x(XX).y(RX)
      }, LX.lineY1 = function() {
        return cX().x(XX).y(CX)
      }, LX.lineX1 = function() {
        return cX().x(fX).y(RX)
      }, LX.defined = function(XX) {
        return arguments.length ? (aX = "function" === typeof XX ? XX : (0, WX.c)(!!XX), LX) : aX
      }, LX.curve = function(XX) {
        return arguments.length ? (AX = XX, null != nX && (oX = AX(nX)), LX) : AX
      }, LX.context = function(XX) {
        return arguments.length ? (null == XX ? nX = oX = null : oX = AX(nX = XX), LX) : nX
      }, LX
    }
    var MX = CX(6968),
      UX = CX.n(MX),
      FX = CX(6168),
      xX = CX.n(FX),
      yX = CX(5985),
      kX = CX(6348),
      mX = CX(6327),
      vX = CX(6082);

    function KX(XX) {
      return KX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, KX(XX)
    }

    function qX() {
      return qX = Object.assign ? Object.assign.bind() : function(XX) {
        for (var RX = 1; RX < arguments.length; RX++) {
          var CX = arguments[RX];
          for (var fX in CX) Object.prototype.hasOwnProperty.call(CX, fX) && (XX[fX] = CX[fX])
        }
        return XX
      }, qX.apply(this, arguments)
    }

    function lX(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function YX(XX) {
      for (var RX = 1; RX < arguments.length; RX++) {
        var CX = null != arguments[RX] ? arguments[RX] : {};
        RX % 2 ? lX(Object(CX), !0).forEach((function(RX) {
          DX(XX, RX, CX[RX])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : lX(Object(CX)).forEach((function(RX) {
          Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
        }))
      }
      return XX
    }

    function DX(XX, RX, CX) {
      return (RX = function(XX) {
        var RX = function(XX, RX) {
          if ("object" != KX(XX) || !XX) return XX;
          var CX = XX[Symbol.toPrimitive];
          if (void 0 !== CX) {
            var fX = CX.call(XX, RX || "default");
            if ("object" != KX(fX)) return fX;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === RX ? String : Number)(XX)
        }(XX, "string");
        return "symbol" == KX(RX) ? RX : RX + ""
      }(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }
    var IX = {
        curveBasisClosed: function(XX) {
          return new oX(XX)
        },
        curveBasisOpen: function(XX) {
          return new iX(XX)
        },
        curveBasis: function(XX) {
          return new AX(XX)
        },
        curveBumpX: function(XX) {
          return new LX(XX, !0)
        },
        curveBumpY: function(XX) {
          return new LX(XX, !1)
        },
        curveLinearClosed: function(XX) {
          return new cX(XX)
        },
        curveLinear: hX,
        curveMonotoneX: function(XX) {
          return new bX(XX)
        },
        curveMonotoneY: function(XX) {
          return new QX(XX)
        },
        curveNatural: function(XX) {
          return new uX(XX)
        },
        curveStep: function(XX) {
          return new SX(XX, .5)
        },
        curveStepAfter: function(XX) {
          return new SX(XX, 1)
        },
        curveStepBefore: function(XX) {
          return new SX(XX, 0)
        }
      },
      wX = function(XX) {
        return XX.x === +XX.x && XX.y === +XX.y
      },
      HX = function(XX) {
        return XX.x
      },
      sX = function(XX) {
        return XX.y
      },
      OX = function(XX) {
        var RX, CX = XX.type,
          fX = void 0 === CX ? "linear" : CX,
          aX = XX.points,
          nX = void 0 === aX ? [] : aX,
          AX = XX.baseLine,
          oX = XX.layout,
          iX = XX.connectNulls,
          LX = void 0 !== iX && iX,
          cX = function(XX, RX) {
            if (xX()(XX)) return XX;
            var CX = "curve".concat(UX()(XX));
            return "curveMonotone" !== CX && "curveBump" !== CX || !RX ? IX[CX] || hX : IX["".concat(CX).concat("vertical" === RX ? "Y" : "X")]
          }(fX, oX),
          dX = LX ? nX.filter((function(XX) {
            return wX(XX)
          })) : nX;
        if (Array.isArray(AX)) {
          var PX = LX ? AX.filter((function(XX) {
              return wX(XX)
            })) : AX,
            GX = dX.map((function(XX, RX) {
              return YX(YX({}, XX), {}, {
                base: PX[RX]
              })
            }));
          return (RX = "vertical" === oX ? VX().y(sX).x1(HX).x0((function(XX) {
            return XX.base.x
          })) : VX().x(HX).y1(sX).y0((function(XX) {
            return XX.base.y
          }))).defined(wX).curve(cX), RX(GX)
        }
        return (RX = "vertical" === oX && (0, vX.B)(AX) ? VX().y(sX).x1(HX).x0(AX) : (0, vX.B)(AX) ? VX().x(HX).y1(sX).y0(AX) : BX().x(HX).y(sX)).defined(wX).curve(cX), RX(dX)
      },
      gX = function(XX) {
        var RX = XX.className,
          CX = XX.points,
          aX = XX.path,
          nX = XX.pathRef;
        if ((!CX || !CX.length) && !aX) return null;
        var AX = CX && CX.length ? OX(XX) : aX;
        return fX.createElement("path", qX({}, (0, mX.b)(XX, !1), (0, kX.g)(XX), {
          className: (0, yX.c)("recharts-curve", RX),
          d: AX,
          ref: nX
        }))
      }
  },
  7015: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => iX
    });
    var fX = CX(58),
      aX = CX(5985),
      nX = CX(6348),
      AX = CX(6327);

    function oX() {
      return oX = Object.assign ? Object.assign.bind() : function(XX) {
        for (var RX = 1; RX < arguments.length; RX++) {
          var CX = arguments[RX];
          for (var fX in CX) Object.prototype.hasOwnProperty.call(CX, fX) && (XX[fX] = CX[fX])
        }
        return XX
      }, oX.apply(this, arguments)
    }
    var iX = function(XX) {
      var RX = XX.cx,
        CX = XX.cy,
        iX = XX.r,
        LX = XX.className,
        cX = (0, aX.c)("recharts-dot", LX);
      return RX === +RX && CX === +CX && iX === +iX ? fX.createElement("circle", oX({}, (0, AX.b)(XX, !1), (0, nX.g)(XX), {
        className: cX,
        cx: RX,
        cy: CX,
        r: iX
      })) : null
    }
  },
  7020: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => bX,
      c: () => NX
    });
    var fX = CX(58),
      aX = CX(5985),
      nX = CX(7027),
      AX = CX(6327);

    function oX(XX) {
      return oX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, oX(XX)
    }

    function iX() {
      return iX = Object.assign ? Object.assign.bind() : function(XX) {
        for (var RX = 1; RX < arguments.length; RX++) {
          var CX = arguments[RX];
          for (var fX in CX) Object.prototype.hasOwnProperty.call(CX, fX) && (XX[fX] = CX[fX])
        }
        return XX
      }, iX.apply(this, arguments)
    }

    function LX(XX, RX) {
      return function(XX) {
        if (Array.isArray(XX)) return XX
      }(XX) || function(XX, RX) {
        var CX = null == XX ? null : "undefined" != typeof Symbol && XX[Symbol.iterator] || XX["@@iterator"];
        if (null != CX) {
          var fX, aX, nX, AX, oX = [],
            iX = !0,
            LX = !1;
          try {
            if (nX = (CX = CX.call(XX)).next, 0 === RX) {
              if (Object(CX) !== CX) return;
              iX = !1
            } else
              for (; !(iX = (fX = nX.call(CX)).done) && (oX.push(fX.value), oX.length !== RX); iX = !0);
          } catch (XX) {
            LX = !0, aX = XX
          } finally {
            try {
              if (!iX && null != CX.return && (AX = CX.return(), Object(AX) !== AX)) return
            } finally {
              if (LX) throw aX
            }
          }
          return oX
        }
      }(XX, RX) || function(XX, RX) {
        if (!XX) return;
        if ("string" === typeof XX) return cX(XX, RX);
        var CX = Object.prototype.toString.call(XX).slice(8, -1);
        "Object" === CX && XX.constructor && (CX = XX.constructor.name);
        if ("Map" === CX || "Set" === CX) return Array.from(XX);
        if ("Arguments" === CX || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(CX)) return cX(XX, RX)
      }(XX, RX) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function cX(XX, RX) {
      (null == RX || RX > XX.length) && (RX = XX.length);
      for (var CX = 0, fX = new Array(RX); CX < RX; CX++) fX[CX] = XX[CX];
      return fX
    }

    function dX(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function hX(XX) {
      for (var RX = 1; RX < arguments.length; RX++) {
        var CX = null != arguments[RX] ? arguments[RX] : {};
        RX % 2 ? dX(Object(CX), !0).forEach((function(RX) {
          PX(XX, RX, CX[RX])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : dX(Object(CX)).forEach((function(RX) {
          Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
        }))
      }
      return XX
    }

    function PX(XX, RX, CX) {
      return (RX = function(XX) {
        var RX = function(XX, RX) {
          if ("object" != oX(XX) || !XX) return XX;
          var CX = XX[Symbol.toPrimitive];
          if (void 0 !== CX) {
            var fX = CX.call(XX, RX || "default");
            if ("object" != oX(fX)) return fX;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === RX ? String : Number)(XX)
        }(XX, "string");
        return "symbol" == oX(RX) ? RX : RX + ""
      }(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }
    var GX = function(XX, RX, CX, fX, aX) {
        var nX, AX = Math.min(Math.abs(CX) / 2, Math.abs(fX) / 2),
          oX = fX >= 0 ? 1 : -1,
          iX = CX >= 0 ? 1 : -1,
          LX = fX >= 0 && CX >= 0 || fX < 0 && CX < 0 ? 1 : 0;
        if (AX > 0 && aX instanceof Array) {
          for (var cX = [0, 0, 0, 0], dX = 0; dX < 4; dX++) cX[dX] = aX[dX] > AX ? AX : aX[dX];
          nX = "M".concat(XX, ",").concat(RX + oX * cX[0]), cX[0] > 0 && (nX += "A ".concat(cX[0], ",").concat(cX[0], ",0,0,").concat(LX, ",").concat(XX + iX * cX[0], ",").concat(RX)), nX += "L ".concat(XX + CX - iX * cX[1], ",").concat(RX), cX[1] > 0 && (nX += "A ".concat(cX[1], ",").concat(cX[1], ",0,0,").concat(LX, ",\n        ").concat(XX + CX, ",").concat(RX + oX * cX[1])), nX += "L ".concat(XX + CX, ",").concat(RX + fX - oX * cX[2]), cX[2] > 0 && (nX += "A ".concat(cX[2], ",").concat(cX[2], ",0,0,").concat(LX, ",\n        ").concat(XX + CX - iX * cX[2], ",").concat(RX + fX)), nX += "L ".concat(XX + iX * cX[3], ",").concat(RX + fX), cX[3] > 0 && (nX += "A ".concat(cX[3], ",").concat(cX[3], ",0,0,").concat(LX, ",\n        ").concat(XX, ",").concat(RX + fX - oX * cX[3])), nX += "Z"
        } else if (AX > 0 && aX === +aX && aX > 0) {
          var hX = Math.min(AX, aX);
          nX = "M ".concat(XX, ",").concat(RX + oX * hX, "\n            A ").concat(hX, ",").concat(hX, ",0,0,").concat(LX, ",").concat(XX + iX * hX, ",").concat(RX, "\n            L ").concat(XX + CX - iX * hX, ",").concat(RX, "\n            A ").concat(hX, ",").concat(hX, ",0,0,").concat(LX, ",").concat(XX + CX, ",").concat(RX + oX * hX, "\n            L ").concat(XX + CX, ",").concat(RX + fX - oX * hX, "\n            A ").concat(hX, ",").concat(hX, ",0,0,").concat(LX, ",").concat(XX + CX - iX * hX, ",").concat(RX + fX, "\n            L ").concat(XX + iX * hX, ",").concat(RX + fX, "\n            A ").concat(hX, ",").concat(hX, ",0,0,").concat(LX, ",").concat(XX, ",").concat(RX + fX - oX * hX, " Z")
        } else nX = "M ".concat(XX, ",").concat(RX, " h ").concat(CX, " v ").concat(fX, " h ").concat(-CX, " Z");
        return nX
      },
      NX = function(XX, RX) {
        if (!XX || !RX) return !1;
        var CX = XX.x,
          fX = XX.y,
          aX = RX.x,
          nX = RX.y,
          AX = RX.width,
          oX = RX.height;
        if (Math.abs(AX) > 0 && Math.abs(oX) > 0) {
          var iX = Math.min(aX, aX + AX),
            LX = Math.max(aX, aX + AX),
            cX = Math.min(nX, nX + oX),
            dX = Math.max(nX, nX + oX);
          return CX >= iX && CX <= LX && fX >= cX && fX <= dX
        }
        return !1
      },
      eX = {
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
      bX = function(XX) {
        var RX = hX(hX({}, eX), XX),
          CX = (0, fX.useRef)(),
          oX = LX((0, fX.useState)(-1), 2),
          cX = oX[0],
          dX = oX[1];
        (0, fX.useEffect)((function() {
          if (CX.current && CX.current.getTotalLength) try {
            var XX = CX.current.getTotalLength();
            XX && dX(XX)
          } catch (RX) {}
        }), []);
        var PX = RX.x,
          NX = RX.y,
          bX = RX.width,
          QX = RX.height,
          TX = RX.radius,
          uX = RX.className,
          jX = RX.animationEasing,
          SX = RX.animationDuration,
          zX = RX.animationBegin,
          WX = RX.isAnimationActive,
          ZX = RX.isUpdateAnimationActive;
        if (PX !== +PX || NX !== +NX || bX !== +bX || QX !== +QX || 0 === bX || 0 === QX) return null;
        var JX = (0, aX.c)("recharts-rectangle", uX);
        return ZX ? fX.createElement(nX.c, {
          canBegin: cX > 0,
          from: {
            width: bX,
            height: QX,
            x: PX,
            y: NX
          },
          to: {
            width: bX,
            height: QX,
            x: PX,
            y: NX
          },
          duration: SX,
          animationEasing: jX,
          isActive: ZX
        }, (function(XX) {
          var aX = XX.width,
            oX = XX.height,
            LX = XX.x,
            dX = XX.y;
          return fX.createElement(nX.c, {
            canBegin: cX > 0,
            from: "0px ".concat(-1 === cX ? 1 : cX, "px"),
            to: "".concat(cX, "px 0px"),
            attributeName: "strokeDasharray",
            xd: zX,
            duration: SX,
            isActive: WX,
            easing: jX
          }, fX.createElement("path", iX({}, (0, AX.b)(RX, !0), {
            className: JX,
            d: GX(LX, dX, aX, oX, TX),
            ref: CX
          })))
        })) : fX.createElement("path", iX({}, (0, AX.b)(RX, !0), {
          className: JX,
          d: GX(PX, NX, bX, QX, TX)
        }))
      }
  },
  7243: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => eX
    });
    var fX = CX(58),
      aX = CX(5985),
      nX = CX(6327),
      AX = CX(7146),
      oX = CX(6082);

    function iX(XX) {
      return iX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, iX(XX)
    }

    function LX() {
      return LX = Object.assign ? Object.assign.bind() : function(XX) {
        for (var RX = 1; RX < arguments.length; RX++) {
          var CX = arguments[RX];
          for (var fX in CX) Object.prototype.hasOwnProperty.call(CX, fX) && (XX[fX] = CX[fX])
        }
        return XX
      }, LX.apply(this, arguments)
    }

    function cX(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function dX(XX) {
      for (var RX = 1; RX < arguments.length; RX++) {
        var CX = null != arguments[RX] ? arguments[RX] : {};
        RX % 2 ? cX(Object(CX), !0).forEach((function(RX) {
          hX(XX, RX, CX[RX])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : cX(Object(CX)).forEach((function(RX) {
          Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
        }))
      }
      return XX
    }

    function hX(XX, RX, CX) {
      return (RX = function(XX) {
        var RX = function(XX, RX) {
          if ("object" != iX(XX) || !XX) return XX;
          var CX = XX[Symbol.toPrimitive];
          if (void 0 !== CX) {
            var fX = CX.call(XX, RX || "default");
            if ("object" != iX(fX)) return fX;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === RX ? String : Number)(XX)
        }(XX, "string");
        return "symbol" == iX(RX) ? RX : RX + ""
      }(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }
    var PX = function(XX) {
        var RX = XX.cx,
          CX = XX.cy,
          fX = XX.radius,
          aX = XX.angle,
          nX = XX.sign,
          oX = XX.isExternal,
          iX = XX.cornerRadius,
          LX = XX.cornerIsExternal,
          cX = iX * (oX ? 1 : -1) + fX,
          dX = Math.asin(iX / cX) / AX.b,
          hX = LX ? aX : aX + nX * dX,
          PX = LX ? aX - nX * dX : aX;
        return {
          center: (0, AX.i)(RX, CX, cX, hX),
          circleTangency: (0, AX.i)(RX, CX, fX, hX),
          lineTangency: (0, AX.i)(RX, CX, cX * Math.cos(dX * AX.b), PX),
          jd: dX
        }
      },
      GX = function(XX) {
        var RX = XX.cx,
          CX = XX.cy,
          fX = XX.innerRadius,
          aX = XX.outerRadius,
          nX = XX.startAngle,
          iX = function(XX, RX) {
            return (0, oX.F)(RX - XX) * Math.min(Math.abs(RX - XX), 359.999)
          }(nX, XX.endAngle),
          LX = nX + iX,
          cX = (0, AX.i)(RX, CX, aX, nX),
          dX = (0, AX.i)(RX, CX, aX, LX),
          hX = "M ".concat(cX.x, ",").concat(cX.y, "\n    A ").concat(aX, ",").concat(aX, ",0,\n    ").concat(+(Math.abs(iX) > 180), ",").concat(+(nX > LX), ",\n    ").concat(dX.x, ",").concat(dX.y, "\n  ");
        if (fX > 0) {
          var PX = (0, AX.i)(RX, CX, fX, nX),
            GX = (0, AX.i)(RX, CX, fX, LX);
          hX += "L ".concat(GX.x, ",").concat(GX.y, "\n            A ").concat(fX, ",").concat(fX, ",0,\n            ").concat(+(Math.abs(iX) > 180), ",").concat(+(nX <= LX), ",\n            ").concat(PX.x, ",").concat(PX.y, " Z")
        } else hX += "L ".concat(RX, ",").concat(CX, " Z");
        return hX
      },
      NX = {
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
      eX = function(XX) {
        var RX = dX(dX({}, NX), XX),
          CX = RX.cx,
          AX = RX.cy,
          iX = RX.innerRadius,
          cX = RX.outerRadius,
          hX = RX.cornerRadius,
          eX = RX.forceCornerRadius,
          bX = RX.cornerIsExternal,
          QX = RX.startAngle,
          TX = RX.endAngle,
          uX = RX.className;
        if (cX < iX || QX === TX) return null;
        var jX, SX = (0, aX.c)("recharts-sector", uX),
          zX = cX - iX,
          WX = (0, oX.p)(hX, zX, 0, !0);
        return jX = WX > 0 && Math.abs(QX - TX) < 360 ? function(XX) {
          var RX = XX.cx,
            CX = XX.cy,
            fX = XX.innerRadius,
            aX = XX.outerRadius,
            nX = XX.cornerRadius,
            AX = XX.forceCornerRadius,
            iX = XX.cornerIsExternal,
            LX = XX.startAngle,
            cX = XX.endAngle,
            dX = (0, oX.F)(cX - LX),
            hX = PX({
              cx: RX,
              cy: CX,
              radius: aX,
              angle: LX,
              sign: dX,
              cornerRadius: nX,
              cornerIsExternal: iX
            }),
            NX = hX.circleTangency,
            eX = hX.lineTangency,
            bX = hX.jd,
            QX = PX({
              cx: RX,
              cy: CX,
              radius: aX,
              angle: cX,
              sign: -dX,
              cornerRadius: nX,
              cornerIsExternal: iX
            }),
            TX = QX.circleTangency,
            uX = QX.lineTangency,
            jX = QX.jd,
            SX = iX ? Math.abs(LX - cX) : Math.abs(LX - cX) - bX - jX;
          if (SX < 0) return AX ? "M ".concat(eX.x, ",").concat(eX.y, "\n        a").concat(nX, ",").concat(nX, ",0,0,1,").concat(2 * nX, ",0\n        a").concat(nX, ",").concat(nX, ",0,0,1,").concat(2 * -nX, ",0\n      ") : GX({
            cx: RX,
            cy: CX,
            innerRadius: fX,
            outerRadius: aX,
            startAngle: LX,
            endAngle: cX
          });
          var zX = "M ".concat(eX.x, ",").concat(eX.y, "\n    A").concat(nX, ",").concat(nX, ",0,0,").concat(+(dX < 0), ",").concat(NX.x, ",").concat(NX.y, "\n    A").concat(aX, ",").concat(aX, ",0,").concat(+(SX > 180), ",").concat(+(dX < 0), ",").concat(TX.x, ",").concat(TX.y, "\n    A").concat(nX, ",").concat(nX, ",0,0,").concat(+(dX < 0), ",").concat(uX.x, ",").concat(uX.y, "\n  ");
          if (fX > 0) {
            var WX = PX({
                cx: RX,
                cy: CX,
                radius: fX,
                angle: LX,
                sign: dX,
                isExternal: !0,
                cornerRadius: nX,
                cornerIsExternal: iX
              }),
              ZX = WX.circleTangency,
              JX = WX.lineTangency,
              pX = WX.jd,
              BX = PX({
                cx: RX,
                cy: CX,
                radius: fX,
                angle: cX,
                sign: -dX,
                isExternal: !0,
                cornerRadius: nX,
                cornerIsExternal: iX
              }),
              VX = BX.circleTangency,
              MX = BX.lineTangency,
              UX = BX.jd,
              FX = iX ? Math.abs(LX - cX) : Math.abs(LX - cX) - pX - UX;
            if (FX < 0 && 0 === nX) return "".concat(zX, "L").concat(RX, ",").concat(CX, "Z");
            zX += "L".concat(MX.x, ",").concat(MX.y, "\n      A").concat(nX, ",").concat(nX, ",0,0,").concat(+(dX < 0), ",").concat(VX.x, ",").concat(VX.y, "\n      A").concat(fX, ",").concat(fX, ",0,").concat(+(FX > 180), ",").concat(+(dX > 0), ",").concat(ZX.x, ",").concat(ZX.y, "\n      A").concat(nX, ",").concat(nX, ",0,0,").concat(+(dX < 0), ",").concat(JX.x, ",").concat(JX.y, "Z")
          } else zX += "L".concat(RX, ",").concat(CX, "Z");
          return zX
        }({
          cx: CX,
          cy: AX,
          innerRadius: iX,
          outerRadius: cX,
          cornerRadius: Math.min(WX, zX / 2),
          forceCornerRadius: eX,
          cornerIsExternal: bX,
          startAngle: QX,
          endAngle: TX
        }) : GX({
          cx: CX,
          cy: AX,
          innerRadius: iX,
          outerRadius: cX,
          startAngle: QX,
          endAngle: TX
        }), fX.createElement("path", LX({}, (0, nX.b)(RX, !0), {
          className: SX,
          d: jX,
          role: "img"
        }))
      }
  },
  6962: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => YX
    });
    var fX = CX(58),
      aX = CX(6968),
      nX = CX.n(aX);
    Math.abs, Math.atan2;
    const AX = Math.cos,
      oX = (Math.max, Math.min, Math.sin),
      iX = Math.sqrt,
      LX = Math.PI,
      cX = 2 * LX;
    const dX = {
        draw(XX, RX) {
          const CX = iX(RX / LX);
          XX.moveTo(CX, 0), XX.arc(0, 0, CX, 0, cX)
        }
      },
      hX = {
        draw(XX, RX) {
          const CX = iX(RX / 5) / 2;
          XX.moveTo(-3 * CX, -CX), XX.lineTo(-CX, -CX), XX.lineTo(-CX, -3 * CX), XX.lineTo(CX, -3 * CX), XX.lineTo(CX, -CX), XX.lineTo(3 * CX, -CX), XX.lineTo(3 * CX, CX), XX.lineTo(CX, CX), XX.lineTo(CX, 3 * CX), XX.lineTo(-CX, 3 * CX), XX.lineTo(-CX, CX), XX.lineTo(-3 * CX, CX), XX.closePath()
        }
      },
      PX = iX(1 / 3),
      GX = 2 * PX,
      NX = {
        draw(XX, RX) {
          const CX = iX(RX / GX),
            fX = CX * PX;
          XX.moveTo(0, -CX), XX.lineTo(fX, 0), XX.lineTo(0, CX), XX.lineTo(-fX, 0), XX.closePath()
        }
      },
      eX = {
        draw(XX, RX) {
          const CX = iX(RX),
            fX = -CX / 2;
          XX.rect(fX, fX, CX, CX)
        }
      },
      bX = oX(LX / 10) / oX(7 * LX / 10),
      QX = oX(cX / 10) * bX,
      TX = -AX(cX / 10) * bX,
      uX = {
        draw(XX, RX) {
          const CX = iX(.8908130915292852 * RX),
            fX = QX * CX,
            aX = TX * CX;
          XX.moveTo(0, -CX), XX.lineTo(fX, aX);
          for (let nX = 1; nX < 5; ++nX) {
            const RX = cX * nX / 5,
              iX = AX(RX),
              LX = oX(RX);
            XX.lineTo(LX * CX, -iX * CX), XX.lineTo(iX * fX - LX * aX, LX * fX + iX * aX)
          }
          XX.closePath()
        }
      },
      jX = iX(3),
      SX = {
        draw(XX, RX) {
          const CX = -iX(RX / (3 * jX));
          XX.moveTo(0, 2 * CX), XX.lineTo(-jX * CX, -CX), XX.lineTo(jX * CX, -CX), XX.closePath()
        }
      },
      zX = -.5,
      WX = iX(3) / 2,
      ZX = 1 / iX(12),
      JX = 3 * (ZX / 2 + 1),
      pX = {
        draw(XX, RX) {
          const CX = iX(RX / JX),
            fX = CX / 2,
            aX = CX * ZX,
            nX = fX,
            AX = CX * ZX + CX,
            oX = -nX,
            LX = AX;
          XX.moveTo(fX, aX), XX.lineTo(nX, AX), XX.lineTo(oX, LX), XX.lineTo(zX * fX - WX * aX, WX * fX + zX * aX), XX.lineTo(zX * nX - WX * AX, WX * nX + zX * AX), XX.lineTo(zX * oX - WX * LX, WX * oX + zX * LX), XX.lineTo(zX * fX + WX * aX, zX * aX - WX * fX), XX.lineTo(zX * nX + WX * AX, zX * AX - WX * nX), XX.lineTo(zX * oX + WX * LX, zX * LX - WX * oX), XX.closePath()
        }
      };
    var BX = CX(7011),
      VX = CX(7013);
    iX(3), iX(3);
    var MX = CX(5985),
      UX = CX(6327);

    function FX(XX) {
      return FX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, FX(XX)
    }
    var xX = ["type", "size", "sizeType"];

    function yX() {
      return yX = Object.assign ? Object.assign.bind() : function(XX) {
        for (var RX = 1; RX < arguments.length; RX++) {
          var CX = arguments[RX];
          for (var fX in CX) Object.prototype.hasOwnProperty.call(CX, fX) && (XX[fX] = CX[fX])
        }
        return XX
      }, yX.apply(this, arguments)
    }

    function kX(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function mX(XX) {
      for (var RX = 1; RX < arguments.length; RX++) {
        var CX = null != arguments[RX] ? arguments[RX] : {};
        RX % 2 ? kX(Object(CX), !0).forEach((function(RX) {
          vX(XX, RX, CX[RX])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : kX(Object(CX)).forEach((function(RX) {
          Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
        }))
      }
      return XX
    }

    function vX(XX, RX, CX) {
      return (RX = function(XX) {
        var RX = function(XX, RX) {
          if ("object" != FX(XX) || !XX) return XX;
          var CX = XX[Symbol.toPrimitive];
          if (void 0 !== CX) {
            var fX = CX.call(XX, RX || "default");
            if ("object" != FX(fX)) return fX;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === RX ? String : Number)(XX)
        }(XX, "string");
        return "symbol" == FX(RX) ? RX : RX + ""
      }(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }

    function KX(XX, RX) {
      if (null == XX) return {};
      var CX, fX, aX = function(XX, RX) {
        if (null == XX) return {};
        var CX = {};
        for (var fX in XX)
          if (Object.prototype.hasOwnProperty.call(XX, fX)) {
            if (RX.indexOf(fX) >= 0) continue;
            CX[fX] = XX[fX]
          } return CX
      }(XX, RX);
      if (Object.getOwnPropertySymbols) {
        var nX = Object.getOwnPropertySymbols(XX);
        for (fX = 0; fX < nX.length; fX++) CX = nX[fX], RX.indexOf(CX) >= 0 || Object.prototype.propertyIsEnumerable.call(XX, CX) && (aX[CX] = XX[CX])
      }
      return aX
    }
    var qX = {
        symbolCircle: dX,
        symbolCross: hX,
        symbolDiamond: NX,
        symbolSquare: eX,
        symbolStar: uX,
        symbolTriangle: SX,
        symbolWye: pX
      },
      lX = Math.PI / 180,
      YX = function(XX) {
        var RX = XX.type,
          CX = void 0 === RX ? "circle" : RX,
          aX = XX.size,
          AX = void 0 === aX ? 64 : aX,
          oX = XX.sizeType,
          iX = void 0 === oX ? "area" : oX,
          LX = mX(mX({}, KX(XX, xX)), {}, {
            type: CX,
            size: AX,
            sizeType: iX
          }),
          cX = LX.className,
          hX = LX.cx,
          PX = LX.cy,
          GX = (0, UX.b)(LX, !0);
        return hX === +hX && PX === +PX && AX === +AX ? fX.createElement("path", yX({}, GX, {
          className: (0, MX.c)("recharts-symbols", cX),
          transform: "translate(".concat(hX, ", ").concat(PX, ")"),
          d: function() {
            var XX = function(XX) {
                var RX = "symbol".concat(nX()(XX));
                return qX[RX] || dX
              }(CX),
              RX = function(XX, RX) {
                let CX = null,
                  fX = (0, VX.d)(aX);

                function aX() {
                  let aX;
                  if (CX || (CX = aX = fX()), XX.apply(this, arguments).draw(CX, +RX.apply(this, arguments)), aX) return CX = null, aX + "" || null
                }
                return XX = "function" === typeof XX ? XX : (0, BX.c)(XX || dX), RX = "function" === typeof RX ? RX : (0, BX.c)(void 0 === RX ? 64 : +RX), aX.type = function(RX) {
                  return arguments.length ? (XX = "function" === typeof RX ? RX : (0, BX.c)(RX), aX) : XX
                }, aX.size = function(XX) {
                  return arguments.length ? (RX = "function" === typeof XX ? XX : (0, BX.c)(+XX), aX) : RX
                }, aX.context = function(XX) {
                  return arguments.length ? (CX = null == XX ? null : XX, aX) : CX
                }, aX
              }().type(XX).size(function(XX, RX, CX) {
                if ("area" === RX) return XX;
                switch (CX) {
                  case "cross":
                    return 5 * XX * XX / 9;
                  case "diamond":
                    return .5 * XX * XX / Math.sqrt(3);
                  case "square":
                    return XX * XX;
                  case "star":
                    var fX = 18 * lX;
                    return 1.25 * XX * XX * (Math.tan(fX) - Math.tan(2 * fX) * Math.pow(Math.tan(fX), 2));
                  case "triangle":
                    return Math.sqrt(3) * XX * XX / 4;
                  case "wye":
                    return (21 - 10 * Math.sqrt(3)) * XX * XX / 8;
                  default:
                    return Math.PI * XX * XX / 4
                }
              }(AX, iX, CX));
            return RX()
          }()
        })) : null
      };
    YX.registerSymbol = function(XX, RX) {
      qX["symbol".concat(nX()(XX))] = RX
    }
  },
  7214: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => vX,
      d: () => wX,
      h: () => KX,
      j: () => qX,
      k: () => lX
    });
    var fX = CX(58),
      aX = CX(6168),
      nX = CX.n(aX),
      AX = CX(7222),
      oX = CX.n(AX),
      iX = CX(7234),
      LX = CX.n(iX),
      cX = CX(7109),
      dX = CX.n(cX),
      hX = CX(7020),
      PX = CX(5985),
      GX = CX(7027),
      NX = CX(6327);

    function eX(XX) {
      return eX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, eX(XX)
    }

    function bX() {
      return bX = Object.assign ? Object.assign.bind() : function(XX) {
        for (var RX = 1; RX < arguments.length; RX++) {
          var CX = arguments[RX];
          for (var fX in CX) Object.prototype.hasOwnProperty.call(CX, fX) && (XX[fX] = CX[fX])
        }
        return XX
      }, bX.apply(this, arguments)
    }

    function QX(XX, RX) {
      return function(XX) {
        if (Array.isArray(XX)) return XX
      }(XX) || function(XX, RX) {
        var CX = null == XX ? null : "undefined" != typeof Symbol && XX[Symbol.iterator] || XX["@@iterator"];
        if (null != CX) {
          var fX, aX, nX, AX, oX = [],
            iX = !0,
            LX = !1;
          try {
            if (nX = (CX = CX.call(XX)).next, 0 === RX) {
              if (Object(CX) !== CX) return;
              iX = !1
            } else
              for (; !(iX = (fX = nX.call(CX)).done) && (oX.push(fX.value), oX.length !== RX); iX = !0);
          } catch (XX) {
            LX = !0, aX = XX
          } finally {
            try {
              if (!iX && null != CX.return && (AX = CX.return(), Object(AX) !== AX)) return
            } finally {
              if (LX) throw aX
            }
          }
          return oX
        }
      }(XX, RX) || function(XX, RX) {
        if (!XX) return;
        if ("string" === typeof XX) return TX(XX, RX);
        var CX = Object.prototype.toString.call(XX).slice(8, -1);
        "Object" === CX && XX.constructor && (CX = XX.constructor.name);
        if ("Map" === CX || "Set" === CX) return Array.from(XX);
        if ("Arguments" === CX || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(CX)) return TX(XX, RX)
      }(XX, RX) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function TX(XX, RX) {
      (null == RX || RX > XX.length) && (RX = XX.length);
      for (var CX = 0, fX = new Array(RX); CX < RX; CX++) fX[CX] = XX[CX];
      return fX
    }

    function uX(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function jX(XX) {
      for (var RX = 1; RX < arguments.length; RX++) {
        var CX = null != arguments[RX] ? arguments[RX] : {};
        RX % 2 ? uX(Object(CX), !0).forEach((function(RX) {
          SX(XX, RX, CX[RX])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : uX(Object(CX)).forEach((function(RX) {
          Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
        }))
      }
      return XX
    }

    function SX(XX, RX, CX) {
      return (RX = function(XX) {
        var RX = function(XX, RX) {
          if ("object" != eX(XX) || !XX) return XX;
          var CX = XX[Symbol.toPrimitive];
          if (void 0 !== CX) {
            var fX = CX.call(XX, RX || "default");
            if ("object" != eX(fX)) return fX;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === RX ? String : Number)(XX)
        }(XX, "string");
        return "symbol" == eX(RX) ? RX : RX + ""
      }(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }
    var zX = function(XX, RX, CX, fX, aX) {
        var nX, AX = CX - fX;
        return nX = "M ".concat(XX, ",").concat(RX), nX += "L ".concat(XX + CX, ",").concat(RX), nX += "L ".concat(XX + CX - AX / 2, ",").concat(RX + aX), nX += "L ".concat(XX + CX - AX / 2 - fX, ",").concat(RX + aX), nX += "L ".concat(XX, ",").concat(RX, " Z")
      },
      WX = {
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
      ZX = function(XX) {
        var RX = jX(jX({}, WX), XX),
          CX = (0, fX.useRef)(),
          aX = QX((0, fX.useState)(-1), 2),
          nX = aX[0],
          AX = aX[1];
        (0, fX.useEffect)((function() {
          if (CX.current && CX.current.getTotalLength) try {
            var XX = CX.current.getTotalLength();
            XX && AX(XX)
          } catch (RX) {}
        }), []);
        var oX = RX.x,
          iX = RX.y,
          LX = RX.upperWidth,
          cX = RX.lowerWidth,
          dX = RX.height,
          hX = RX.className,
          eX = RX.animationEasing,
          TX = RX.animationDuration,
          uX = RX.animationBegin,
          SX = RX.isUpdateAnimationActive;
        if (oX !== +oX || iX !== +iX || LX !== +LX || cX !== +cX || dX !== +dX || 0 === LX && 0 === cX || 0 === dX) return null;
        var ZX = (0, PX.c)("recharts-trapezoid", hX);
        return SX ? fX.createElement(GX.c, {
          canBegin: nX > 0,
          from: {
            upperWidth: 0,
            lowerWidth: 0,
            height: dX,
            x: oX,
            y: iX
          },
          to: {
            upperWidth: LX,
            lowerWidth: cX,
            height: dX,
            x: oX,
            y: iX
          },
          duration: TX,
          animationEasing: eX,
          isActive: SX
        }, (function(XX) {
          var aX = XX.upperWidth,
            AX = XX.lowerWidth,
            oX = XX.height,
            iX = XX.x,
            LX = XX.y;
          return fX.createElement(GX.c, {
            canBegin: nX > 0,
            from: "0px ".concat(-1 === nX ? 1 : nX, "px"),
            to: "".concat(nX, "px 0px"),
            attributeName: "strokeDasharray",
            xd: uX,
            duration: TX,
            easing: eX
          }, fX.createElement("path", bX({}, (0, NX.b)(RX, !0), {
            className: ZX,
            d: zX(iX, LX, aX, AX, oX),
            ref: CX
          })))
        })) : fX.createElement("g", null, fX.createElement("path", bX({}, (0, NX.b)(RX, !0), {
          className: ZX,
          d: zX(oX, iX, LX, cX, dX)
        })))
      },
      JX = CX(7243),
      pX = CX(6880),
      BX = CX(6962),
      VX = ["option", "shapeType", "propTransformer", "activeClassName", "isActive"];

    function MX(XX) {
      return MX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, MX(XX)
    }

    function UX(XX, RX) {
      if (null == XX) return {};
      var CX, fX, aX = function(XX, RX) {
        if (null == XX) return {};
        var CX = {};
        for (var fX in XX)
          if (Object.prototype.hasOwnProperty.call(XX, fX)) {
            if (RX.indexOf(fX) >= 0) continue;
            CX[fX] = XX[fX]
          } return CX
      }(XX, RX);
      if (Object.getOwnPropertySymbols) {
        var nX = Object.getOwnPropertySymbols(XX);
        for (fX = 0; fX < nX.length; fX++) CX = nX[fX], RX.indexOf(CX) >= 0 || Object.prototype.propertyIsEnumerable.call(XX, CX) && (aX[CX] = XX[CX])
      }
      return aX
    }

    function FX(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function xX(XX) {
      for (var RX = 1; RX < arguments.length; RX++) {
        var CX = null != arguments[RX] ? arguments[RX] : {};
        RX % 2 ? FX(Object(CX), !0).forEach((function(RX) {
          yX(XX, RX, CX[RX])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : FX(Object(CX)).forEach((function(RX) {
          Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
        }))
      }
      return XX
    }

    function yX(XX, RX, CX) {
      return (RX = function(XX) {
        var RX = function(XX, RX) {
          if ("object" != MX(XX) || !XX) return XX;
          var CX = XX[Symbol.toPrimitive];
          if (void 0 !== CX) {
            var fX = CX.call(XX, RX || "default");
            if ("object" != MX(fX)) return fX;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === RX ? String : Number)(XX)
        }(XX, "string");
        return "symbol" == MX(RX) ? RX : RX + ""
      }(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }

    function kX(XX, RX) {
      return xX(xX({}, RX), XX)
    }

    function mX(XX) {
      var RX = XX.shapeType,
        CX = XX.elementProps;
      switch (RX) {
        case "rectangle":
          return fX.createElement(hX.b, CX);
        case "trapezoid":
          return fX.createElement(ZX, CX);
        case "sector":
          return fX.createElement(JX.c, CX);
        case "symbols":
          if (function(XX) {
              return "symbols" === XX
            }(RX)) return fX.createElement(BX.b, CX);
          break;
        default:
          return null
      }
    }

    function vX(XX) {
      var RX, CX = XX.option,
        aX = XX.shapeType,
        AX = XX.propTransformer,
        iX = void 0 === AX ? kX : AX,
        cX = XX.activeClassName,
        dX = void 0 === cX ? "recharts-active-shape" : cX,
        hX = XX.isActive,
        PX = UX(XX, VX);
      if ((0, fX.isValidElement)(CX)) RX = (0, fX.cloneElement)(CX, xX(xX({}, PX), function(XX) {
        return (0, fX.isValidElement)(XX) ? XX.props : XX
      }(CX)));
      else if (nX()(CX)) RX = CX(PX);
      else if (oX()(CX) && !LX()(CX)) {
        var GX = iX(CX, PX);
        RX = fX.createElement(mX, {
          shapeType: aX,
          elementProps: GX
        })
      } else {
        var NX = PX;
        RX = fX.createElement(mX, {
          shapeType: aX,
          elementProps: NX
        })
      }
      return hX ? fX.createElement(pX.c, {
        className: dX
      }, RX) : RX
    }

    function KX(XX, RX) {
      return null != RX && "trapezoids" in XX.props
    }

    function qX(XX, RX) {
      return null != RX && "sectors" in XX.props
    }

    function lX(XX, RX) {
      return null != RX && "points" in XX.props
    }

    function YX(XX, RX) {
      var CX, fX, aX = XX.x === (null === RX || void 0 === RX || null === (CX = RX.labelViewBox) || void 0 === CX ? void 0 : CX.x) || XX.x === RX.x,
        nX = XX.y === (null === RX || void 0 === RX || null === (fX = RX.labelViewBox) || void 0 === fX ? void 0 : fX.y) || XX.y === RX.y;
      return aX && nX
    }

    function DX(XX, RX) {
      var CX = XX.endAngle === RX.endAngle,
        fX = XX.startAngle === RX.startAngle;
      return CX && fX
    }

    function IX(XX, RX) {
      var CX = XX.x === RX.x,
        fX = XX.y === RX.y,
        aX = XX.z === RX.z;
      return CX && fX && aX
    }

    function wX(XX) {
      var RX = XX.activeTooltipItem,
        CX = XX.graphicalItem,
        fX = XX.itemData,
        aX = function(XX, RX) {
          var CX;
          return KX(XX, RX) ? CX = "trapezoids" : qX(XX, RX) ? CX = "sectors" : lX(XX, RX) && (CX = "points"), CX
        }(CX, RX),
        nX = function(XX, RX) {
          var CX, fX;
          return KX(XX, RX) ? null === (CX = RX.tooltipPayload) || void 0 === CX || null === (CX = CX[0]) || void 0 === CX || null === (CX = CX.payload) || void 0 === CX ? void 0 : CX.payload : qX(XX, RX) ? null === (fX = RX.tooltipPayload) || void 0 === fX || null === (fX = fX[0]) || void 0 === fX || null === (fX = fX.payload) || void 0 === fX ? void 0 : fX.payload : lX(XX, RX) ? RX.payload : {}
        }(CX, RX),
        AX = fX.filter((function(XX, fX) {
          var AX = dX()(nX, XX),
            oX = CX.props[aX].filter((function(XX) {
              var fX = function(XX, RX) {
                var CX;
                return KX(XX, RX) ? CX = YX : qX(XX, RX) ? CX = DX : lX(XX, RX) && (CX = IX), CX
              }(CX, RX);
              return fX(XX, RX)
            })),
            iX = CX.props[aX].indexOf(oX[oX.length - 1]);
          return AX && fX === iX
        }));
      return fX.indexOf(AX[AX.length - 1])
    }
  },
  7162: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => jX,
      d: () => bX,
      e: () => SX,
      f: () => TX,
      j: () => QX
    });
    var fX = CX(7167),
      aX = CX.n(fX),
      nX = CX(7180),
      AX = CX.n(nX),
      oX = CX(7043),
      iX = CX(6327),
      LX = CX(6082),
      cX = CX(7197);

    function dX(XX) {
      return dX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, dX(XX)
    }

    function hX(XX, RX) {
      for (var CX = 0; CX < RX.length; CX++) {
        var fX = RX[CX];
        fX.enumerable = fX.enumerable || !1, fX.configurable = !0, "value" in fX && (fX.writable = !0), Object.defineProperty(XX, eX(fX.key), fX)
      }
    }

    function PX(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function GX(XX) {
      for (var RX = 1; RX < arguments.length; RX++) {
        var CX = null != arguments[RX] ? arguments[RX] : {};
        RX % 2 ? PX(Object(CX), !0).forEach((function(RX) {
          NX(XX, RX, CX[RX])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : PX(Object(CX)).forEach((function(RX) {
          Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
        }))
      }
      return XX
    }

    function NX(XX, RX, CX) {
      return (RX = eX(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }

    function eX(XX) {
      var RX = function(XX, RX) {
        if ("object" != dX(XX) || !XX) return XX;
        var CX = XX[Symbol.toPrimitive];
        if (void 0 !== CX) {
          var fX = CX.call(XX, RX || "default");
          if ("object" != dX(fX)) return fX;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === RX ? String : Number)(XX)
      }(XX, "string");
      return "symbol" == dX(RX) ? RX : RX + ""
    }
    var bX = function(XX, RX, CX, fX, aX) {
        var nX = XX.width,
          AX = XX.height,
          dX = XX.layout,
          hX = XX.children,
          PX = Object.keys(RX),
          eX = {
            left: CX.left,
            leftMirror: CX.left,
            right: nX - CX.right,
            rightMirror: nX - CX.right,
            top: CX.top,
            topMirror: CX.top,
            bottom: AX - CX.bottom,
            bottomMirror: AX - CX.bottom
          },
          bX = !!(0, iX.g)(hX, cX.e);
        return PX.reduce((function(nX, AX) {
          var iX, cX, hX, PX, QX, TX = RX[AX],
            uX = TX.orientation,
            jX = TX.domain,
            SX = TX.padding,
            zX = void 0 === SX ? {} : SX,
            WX = TX.mirror,
            ZX = TX.reversed,
            JX = "".concat(uX).concat(WX ? "Mirror" : "");
          if ("number" === TX.type && ("gap" === TX.padding || "no-gap" === TX.padding)) {
            var pX = jX[1] - jX[0],
              BX = 1 / 0,
              VX = TX.categoricalDomain.sort(LX.d);
            if (VX.forEach((function(XX, RX) {
                RX > 0 && (BX = Math.min((XX || 0) - (VX[RX - 1] || 0), BX))
              })), Number.isFinite(BX)) {
              var MX = BX / pX,
                UX = "vertical" === TX.layout ? CX.height : CX.width;
              if ("gap" === TX.padding && (iX = MX * UX / 2), "no-gap" === TX.padding) {
                var FX = (0, LX.p)(XX.barCategoryGap, MX * UX),
                  xX = MX * UX / 2;
                iX = xX - FX - (xX - FX) / UX * FX
              }
            }
          }
          cX = "xAxis" === fX ? [CX.left + (zX.left || 0) + (iX || 0), CX.left + CX.width - (zX.right || 0) - (iX || 0)] : "yAxis" === fX ? "horizontal" === dX ? [CX.top + CX.height - (zX.bottom || 0), CX.top + (zX.top || 0)] : [CX.top + (zX.top || 0) + (iX || 0), CX.top + CX.height - (zX.bottom || 0) - (iX || 0)] : TX.range, ZX && (cX = [cX[1], cX[0]]);
          var yX = (0, oX.db)(TX, aX, bX),
            kX = yX.scale,
            mX = yX.realScaleType;
          kX.domain(jX).range(cX), (0, oX.g)(kX);
          var vX = (0, oX.S)(kX, GX(GX({}, TX), {}, {
            realScaleType: mX
          }));
          "xAxis" === fX ? (QX = "top" === uX && !WX || "bottom" === uX && WX, hX = CX.left, PX = eX[JX] - QX * TX.height) : "yAxis" === fX && (QX = "left" === uX && !WX || "right" === uX && WX, hX = eX[JX] - QX * TX.width, PX = CX.top);
          var KX = GX(GX(GX({}, TX), vX), {}, {
            realScaleType: mX,
            x: hX,
            y: PX,
            scale: kX,
            width: "xAxis" === fX ? CX.width : TX.width,
            height: "yAxis" === fX ? CX.height : TX.height
          });
          return KX.bandSize = (0, oX.m)(KX, vX), TX.hide || "xAxis" !== fX ? TX.hide || (eX[JX] += (QX ? -1 : 1) * KX.width) : eX[JX] += (QX ? -1 : 1) * KX.height, GX(GX({}, nX), {}, NX({}, AX, KX))
        }), {})
      },
      QX = function(XX, RX) {
        var CX = XX.x,
          fX = XX.y,
          aX = RX.x,
          nX = RX.y;
        return {
          x: Math.min(CX, aX),
          y: Math.min(fX, nX),
          width: Math.abs(aX - CX),
          height: Math.abs(nX - fX)
        }
      },
      TX = function(XX) {
        var RX = XX.x1,
          CX = XX.y1,
          fX = XX.x2,
          aX = XX.y2;
        return QX({
          x: RX,
          y: CX
        }, {
          x: fX,
          y: aX
        })
      },
      uX = function() {
        function XX(RX) {
          ! function(XX, RX) {
            if (!(XX instanceof RX)) throw new TypeError("Cannot call a class as a function")
          }(this, XX), this.scale = RX
        }
        return RX = XX, CX = [{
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
          value: function(XX) {
            var RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              CX = RX.bandAware,
              fX = RX.position;
            if (void 0 !== XX) {
              if (fX) switch (fX) {
                case "start":
                default:
                  return this.scale(XX);
                case "middle":
                  var aX = this.bandwidth ? this.bandwidth() / 2 : 0;
                  return this.scale(XX) + aX;
                case "end":
                  var nX = this.bandwidth ? this.bandwidth() : 0;
                  return this.scale(XX) + nX
              }
              if (CX) {
                var AX = this.bandwidth ? this.bandwidth() / 2 : 0;
                return this.scale(XX) + AX
              }
              return this.scale(XX)
            }
          }
        }, {
          key: "isInRange",
          value: function(XX) {
            var RX = this.range(),
              CX = RX[0],
              fX = RX[RX.length - 1];
            return CX <= fX ? XX >= CX && XX <= fX : XX >= fX && XX <= CX
          }
        }], fX = [{
          key: "create",
          value: function(RX) {
            return new XX(RX)
          }
        }], CX && hX(RX.prototype, CX), fX && hX(RX, fX), Object.defineProperty(RX, "prototype", {
          writable: !1
        }), RX;
        var RX, CX, fX
      }();
    NX(uX, "EPS", 1e-4);
    var jX = function(XX) {
      var RX = Object.keys(XX).reduce((function(RX, CX) {
        return GX(GX({}, RX), {}, NX({}, CX, uX.create(XX[CX])))
      }), {});
      return GX(GX({}, RX), {}, {
        apply: function(XX) {
          var CX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            fX = CX.bandAware,
            nX = CX.position;
          return aX()(XX, (function(XX, CX) {
            return RX[CX].apply(XX, {
              bandAware: fX,
              position: nX
            })
          }))
        },
        isInRange: function(XX) {
          return AX()(XX, (function(XX, CX) {
            return RX[CX].isInRange(XX)
          }))
        }
      })
    };
    var SX = function(XX) {
      var RX = XX.width,
        CX = XX.height,
        fX = function(XX) {
          return (XX % 180 + 180) % 180
        }(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0),
        aX = fX * Math.PI / 180,
        nX = Math.atan(CX / RX),
        AX = aX > nX && aX < Math.PI - nX ? CX / Math.sin(aX) : RX / Math.cos(aX);
      return Math.abs(AX)
    }
  },
  7043: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => mA,
      c: () => FA,
      g: () => OA,
      h: () => wA,
      l: () => gA,
      m: () => co,
      n: () => kA,
      r: () => yA,
      t: () => ao,
      w: () => fo,
      y: () => Co,
      A: () => YA,
      E: () => UA,
      G: () => qA,
      I: () => Ao,
      M: () => xA,
      N: () => Xo,
      Q: () => no,
      R: () => DA,
      S: () => Ro,
      W: () => Po,
      X: () => MA,
      _: () => lA,
      $: () => ho,
      bb: () => KA,
      db: () => HA,
      gb: () => Lo,
      ib: () => EA
    });
    var fX = {};
    CX.r(fX), CX.d(fX, {
      scaleBand: () => aX.c,
      scaleDiverging: () => hn,
      scaleDivergingLog: () => Pn,
      scaleDivergingPow: () => Nn,
      scaleDivergingSqrt: () => en,
      scaleDivergingSymlog: () => Gn,
      scaleIdentity: () => OR,
      scaleImplicit: () => LC.h,
      scaleLinear: () => sR,
      scaleLog: () => aC,
      scaleOrdinal: () => LC.e,
      scalePoint: () => aX.d,
      scalePow: () => GC,
      scaleQuantile: () => JC,
      scaleQuantize: () => pC,
      scaleRadial: () => bC,
      scaleSequential: () => fn,
      scaleSequentialLog: () => an,
      scaleSequentialPow: () => An,
      scaleSequentialQuantile: () => cn,
      scaleSequentialSqrt: () => Ln,
      scaleSequentialSymlog: () => nn,
      scaleSqrt: () => NC,
      scaleSymlog: () => iC,
      scaleThreshold: () => BC,
      scaleTime: () => ra,
      scaleUtc: () => Xn,
      tickFormat: () => wR
    });
    var aX = CX(7049);
    const nX = Math.sqrt(50),
      AX = Math.sqrt(10),
      oX = Math.sqrt(2);

    function iX(XX, RX, CX) {
      const fX = (RX - XX) / Math.max(0, CX),
        aX = Math.floor(Math.log10(fX)),
        LX = fX / Math.pow(10, aX),
        cX = LX >= nX ? 10 : LX >= AX ? 5 : LX >= oX ? 2 : 1;
      let dX, hX, PX;
      return aX < 0 ? (PX = Math.pow(10, -aX) / cX, dX = Math.round(XX * PX), hX = Math.round(RX * PX), dX / PX < XX && ++dX, hX / PX > RX && --hX, PX = -PX) : (PX = Math.pow(10, aX) * cX, dX = Math.round(XX / PX), hX = Math.round(RX / PX), dX * PX < XX && ++dX, hX * PX > RX && --hX), hX < dX && .5 <= CX && CX < 2 ? iX(XX, RX, 2 * CX) : [dX, hX, PX]
    }

    function LX(XX, RX, CX) {
      if (!((CX = +CX) > 0)) return [];
      if ((XX = +XX) === (RX = +RX)) return [XX];
      const fX = RX < XX,
        [aX, nX, AX] = fX ? iX(RX, XX, CX) : iX(XX, RX, CX);
      if (!(nX >= aX)) return [];
      const oX = nX - aX + 1,
        LX = new Array(oX);
      if (fX)
        if (AX < 0)
          for (let iX = 0; iX < oX; ++iX) LX[iX] = (nX - iX) / -AX;
        else
          for (let iX = 0; iX < oX; ++iX) LX[iX] = (nX - iX) * AX;
      else if (AX < 0)
        for (let iX = 0; iX < oX; ++iX) LX[iX] = (aX + iX) / -AX;
      else
        for (let iX = 0; iX < oX; ++iX) LX[iX] = (aX + iX) * AX;
      return LX
    }

    function cX(XX, RX, CX) {
      return iX(XX = +XX, RX = +RX, CX = +CX)[2]
    }

    function dX(XX, RX, CX) {
      CX = +CX;
      const fX = (RX = +RX) < (XX = +XX),
        aX = fX ? cX(RX, XX, CX) : cX(XX, RX, CX);
      return (fX ? -1 : 1) * (aX < 0 ? 1 / -aX : aX)
    }

    function hX(XX, RX) {
      return null == XX || null == RX ? NaN : XX < RX ? -1 : XX > RX ? 1 : XX >= RX ? 0 : NaN
    }

    function PX(XX, RX) {
      return null == XX || null == RX ? NaN : RX < XX ? -1 : RX > XX ? 1 : RX >= XX ? 0 : NaN
    }

    function GX(XX) {
      let RX, CX, fX;

      function aX(XX, fX) {
        let aX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          nX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : XX.length;
        if (aX < nX) {
          if (0 !== RX(fX, fX)) return nX;
          do {
            const RX = aX + nX >>> 1;
            CX(XX[RX], fX) < 0 ? aX = RX + 1 : nX = RX
          } while (aX < nX)
        }
        return aX
      }
      return 2 !== XX.length ? (RX = hX, CX = (RX, CX) => hX(XX(RX), CX), fX = (RX, CX) => XX(RX) - CX) : (RX = XX === hX || XX === PX ? XX : NX, CX = XX, fX = XX), {
        left: aX,
        center: function(XX, RX) {
          let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
          const nX = aX(XX, RX, CX, (arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : XX.length) - 1);
          return nX > CX && fX(XX[nX - 1], RX) > -fX(XX[nX], RX) ? nX - 1 : nX
        },
        right: function(XX, fX) {
          let aX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            nX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : XX.length;
          if (aX < nX) {
            if (0 !== RX(fX, fX)) return nX;
            do {
              const RX = aX + nX >>> 1;
              CX(XX[RX], fX) <= 0 ? aX = RX + 1 : nX = RX
            } while (aX < nX)
          }
          return aX
        }
      }
    }

    function NX() {
      return 0
    }

    function eX(XX) {
      return null === XX ? NaN : +XX
    }
    const bX = GX(hX),
      QX = bX.right,
      TX = (bX.left, GX(eX).center, QX);

    function uX(XX, RX, CX) {
      XX.prototype = RX.prototype = CX, CX.constructor = XX
    }

    function jX(XX, RX) {
      var CX = Object.create(XX.prototype);
      for (var fX in RX) CX[fX] = RX[fX];
      return CX
    }

    function SX() {}
    var zX = .7,
      WX = 1 / zX,
      ZX = "\\s*([+-]?\\d+)\\s*",
      JX = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",
      pX = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",
      BX = /^#([0-9a-f]{3,8})$/,
      VX = new RegExp(`^rgb\\(${ZX},${ZX},${ZX}\\)$`),
      MX = new RegExp(`^rgb\\(${pX},${pX},${pX}\\)$`),
      UX = new RegExp(`^rgba\\(${ZX},${ZX},${ZX},${JX}\\)$`),
      FX = new RegExp(`^rgba\\(${pX},${pX},${pX},${JX}\\)$`),
      xX = new RegExp(`^hsl\\(${JX},${pX},${pX}\\)$`),
      yX = new RegExp(`^hsla\\(${JX},${pX},${pX},${JX}\\)$`),
      kX = {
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

    function mX() {
      return this.rgb().formatHex()
    }

    function vX() {
      return this.rgb().formatRgb()
    }

    function KX(XX) {
      var RX, CX;
      return XX = (XX + "").trim().toLowerCase(), (RX = BX.exec(XX)) ? (CX = RX[1].length, RX = parseInt(RX[1], 16), 6 === CX ? qX(RX) : 3 === CX ? new DX(RX >> 8 & 15 | RX >> 4 & 240, RX >> 4 & 15 | 240 & RX, (15 & RX) << 4 | 15 & RX, 1) : 8 === CX ? lX(RX >> 24 & 255, RX >> 16 & 255, RX >> 8 & 255, (255 & RX) / 255) : 4 === CX ? lX(RX >> 12 & 15 | RX >> 8 & 240, RX >> 8 & 15 | RX >> 4 & 240, RX >> 4 & 15 | 240 & RX, ((15 & RX) << 4 | 15 & RX) / 255) : null) : (RX = VX.exec(XX)) ? new DX(RX[1], RX[2], RX[3], 1) : (RX = MX.exec(XX)) ? new DX(255 * RX[1] / 100, 255 * RX[2] / 100, 255 * RX[3] / 100, 1) : (RX = UX.exec(XX)) ? lX(RX[1], RX[2], RX[3], RX[4]) : (RX = FX.exec(XX)) ? lX(255 * RX[1] / 100, 255 * RX[2] / 100, 255 * RX[3] / 100, RX[4]) : (RX = xX.exec(XX)) ? gX(RX[1], RX[2] / 100, RX[3] / 100, 1) : (RX = yX.exec(XX)) ? gX(RX[1], RX[2] / 100, RX[3] / 100, RX[4]) : kX.hasOwnProperty(XX) ? qX(kX[XX]) : "transparent" === XX ? new DX(NaN, NaN, NaN, 0) : null
    }

    function qX(XX) {
      return new DX(XX >> 16 & 255, XX >> 8 & 255, 255 & XX, 1)
    }

    function lX(XX, RX, CX, fX) {
      return fX <= 0 && (XX = RX = CX = NaN), new DX(XX, RX, CX, fX)
    }

    function YX(XX, RX, CX, fX) {
      return 1 === arguments.length ? ((aX = XX) instanceof SX || (aX = KX(aX)), aX ? new DX((aX = aX.rgb()).r, aX.g, aX.b, aX.opacity) : new DX) : new DX(XX, RX, CX, null == fX ? 1 : fX);
      var aX
    }

    function DX(XX, RX, CX, fX) {
      this.r = +XX, this.g = +RX, this.b = +CX, this.opacity = +fX
    }

    function IX() {
      return `#${OX(this.r)}${OX(this.g)}${OX(this.b)}`
    }

    function wX() {
      const XX = HX(this.opacity);
      return `${1===XX?"rgb(":"rgba("}${sX(this.r)}, ${sX(this.g)}, ${sX(this.b)}${1===XX?")":`, ${XX})`}`
    }

    function HX(XX) {
      return isNaN(XX) ? 1 : Math.max(0, Math.min(1, XX))
    }

    function sX(XX) {
      return Math.max(0, Math.min(255, Math.round(XX) || 0))
    }

    function OX(XX) {
      return ((XX = sX(XX)) < 16 ? "0" : "") + XX.toString(16)
    }

    function gX(XX, RX, CX, fX) {
      return fX <= 0 ? XX = RX = CX = NaN : CX <= 0 || CX >= 1 ? XX = RX = NaN : RX <= 0 && (XX = NaN), new tX(XX, RX, CX, fX)
    }

    function EX(XX) {
      if (XX instanceof tX) return new tX(XX.h, XX.s, XX.l, XX.opacity);
      if (XX instanceof SX || (XX = KX(XX)), !XX) return new tX;
      if (XX instanceof tX) return XX;
      var RX = (XX = XX.rgb()).r / 255,
        CX = XX.g / 255,
        fX = XX.b / 255,
        aX = Math.min(RX, CX, fX),
        nX = Math.max(RX, CX, fX),
        AX = NaN,
        oX = nX - aX,
        iX = (nX + aX) / 2;
      return oX ? (AX = RX === nX ? (CX - fX) / oX + 6 * (CX < fX) : CX === nX ? (fX - RX) / oX + 2 : (RX - CX) / oX + 4, oX /= iX < .5 ? nX + aX : 2 - nX - aX, AX *= 60) : oX = iX > 0 && iX < 1 ? 0 : AX, new tX(AX, oX, iX, XX.opacity)
    }

    function tX(XX, RX, CX, fX) {
      this.h = +XX, this.s = +RX, this.l = +CX, this.opacity = +fX
    }

    function rX(XX) {
      return (XX = (XX || 0) % 360) < 0 ? XX + 360 : XX
    }

    function XR(XX) {
      return Math.max(0, Math.min(1, XX || 0))
    }

    function RR(XX, RX, CX) {
      return 255 * (XX < 60 ? RX + (CX - RX) * XX / 60 : XX < 180 ? CX : XX < 240 ? RX + (CX - RX) * (240 - XX) / 60 : RX)
    }

    function CR(XX, RX, CX, fX, aX) {
      var nX = XX * XX,
        AX = nX * XX;
      return ((1 - 3 * XX + 3 * nX - AX) * RX + (4 - 6 * nX + 3 * AX) * CX + (1 + 3 * XX + 3 * nX - 3 * AX) * fX + AX * aX) / 6
    }
    uX(SX, KX, {
      copy(XX) {
        return Object.assign(new this.constructor, this, XX)
      },
      displayable() {
        return this.rgb().displayable()
      },
      hex: mX,
      formatHex: mX,
      formatHex8: function() {
        return this.rgb().formatHex8()
      },
      formatHsl: function() {
        return EX(this).formatHsl()
      },
      formatRgb: vX,
      toString: vX
    }), uX(DX, YX, jX(SX, {
      brighter(XX) {
        return XX = null == XX ? WX : Math.pow(WX, XX), new DX(this.r * XX, this.g * XX, this.b * XX, this.opacity)
      },
      darker(XX) {
        return XX = null == XX ? zX : Math.pow(zX, XX), new DX(this.r * XX, this.g * XX, this.b * XX, this.opacity)
      },
      rgb() {
        return this
      },
      clamp() {
        return new DX(sX(this.r), sX(this.g), sX(this.b), HX(this.opacity))
      },
      displayable() {
        return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1
      },
      hex: IX,
      formatHex: IX,
      formatHex8: function() {
        return `#${OX(this.r)}${OX(this.g)}${OX(this.b)}${OX(255*(isNaN(this.opacity)?1:this.opacity))}`
      },
      formatRgb: wX,
      toString: wX
    })), uX(tX, (function(XX, RX, CX, fX) {
      return 1 === arguments.length ? EX(XX) : new tX(XX, RX, CX, null == fX ? 1 : fX)
    }), jX(SX, {
      brighter(XX) {
        return XX = null == XX ? WX : Math.pow(WX, XX), new tX(this.h, this.s, this.l * XX, this.opacity)
      },
      darker(XX) {
        return XX = null == XX ? zX : Math.pow(zX, XX), new tX(this.h, this.s, this.l * XX, this.opacity)
      },
      rgb() {
        var XX = this.h % 360 + 360 * (this.h < 0),
          RX = isNaN(XX) || isNaN(this.s) ? 0 : this.s,
          CX = this.l,
          fX = CX + (CX < .5 ? CX : 1 - CX) * RX,
          aX = 2 * CX - fX;
        return new DX(RR(XX >= 240 ? XX - 240 : XX + 120, aX, fX), RR(XX, aX, fX), RR(XX < 120 ? XX + 240 : XX - 120, aX, fX), this.opacity)
      },
      clamp() {
        return new tX(rX(this.h), XR(this.s), XR(this.l), HX(this.opacity))
      },
      displayable() {
        return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1
      },
      formatHsl() {
        const XX = HX(this.opacity);
        return `${1===XX?"hsl(":"hsla("}${rX(this.h)}, ${100*XR(this.s)}%, ${100*XR(this.l)}%${1===XX?")":`, ${XX})`}`
      }
    }));
    const fR = XX => () => XX;

    function aR(XX, RX) {
      return function(CX) {
        return XX + CX * RX
      }
    }

    function nR(XX) {
      return 1 === (XX = +XX) ? AR : function(RX, CX) {
        return CX - RX ? function(XX, RX, CX) {
          return XX = Math.pow(XX, CX), RX = Math.pow(RX, CX) - XX, CX = 1 / CX,
            function(fX) {
              return Math.pow(XX + fX * RX, CX)
            }
        }(RX, CX, XX) : fR(isNaN(RX) ? CX : RX)
      }
    }

    function AR(XX, RX) {
      var CX = RX - XX;
      return CX ? aR(XX, CX) : fR(isNaN(XX) ? RX : XX)
    }
    const oR = function XX(RX) {
      var CX = nR(RX);

      function fX(XX, RX) {
        var fX = CX((XX = YX(XX)).r, (RX = YX(RX)).r),
          aX = CX(XX.g, RX.g),
          nX = CX(XX.b, RX.b),
          AX = AR(XX.opacity, RX.opacity);
        return function(RX) {
          return XX.r = fX(RX), XX.g = aX(RX), XX.b = nX(RX), XX.opacity = AX(RX), XX + ""
        }
      }
      return fX.gamma = XX, fX
    }(1);

    function iR(XX) {
      return function(RX) {
        var CX, fX, aX = RX.length,
          nX = new Array(aX),
          AX = new Array(aX),
          oX = new Array(aX);
        for (CX = 0; CX < aX; ++CX) fX = YX(RX[CX]), nX[CX] = fX.r || 0, AX[CX] = fX.g || 0, oX[CX] = fX.b || 0;
        return nX = XX(nX), AX = XX(AX), oX = XX(oX), fX.opacity = 1,
          function(XX) {
            return fX.r = nX(XX), fX.g = AX(XX), fX.b = oX(XX), fX + ""
          }
      }
    }
    iR((function(XX) {
      var RX = XX.length - 1;
      return function(CX) {
        var fX = CX <= 0 ? CX = 0 : CX >= 1 ? (CX = 1, RX - 1) : Math.floor(CX * RX),
          aX = XX[fX],
          nX = XX[fX + 1],
          AX = fX > 0 ? XX[fX - 1] : 2 * aX - nX,
          oX = fX < RX - 1 ? XX[fX + 2] : 2 * nX - aX;
        return CR((CX - fX / RX) * RX, AX, aX, nX, oX)
      }
    })), iR((function(XX) {
      var RX = XX.length;
      return function(CX) {
        var fX = Math.floor(((CX %= 1) < 0 ? ++CX : CX) * RX),
          aX = XX[(fX + RX - 1) % RX],
          nX = XX[fX % RX],
          AX = XX[(fX + 1) % RX],
          oX = XX[(fX + 2) % RX];
        return CR((CX - fX / RX) * RX, aX, nX, AX, oX)
      }
    }));

    function LR(XX, RX) {
      var CX, fX = RX ? RX.length : 0,
        aX = XX ? Math.min(fX, XX.length) : 0,
        nX = new Array(aX),
        AX = new Array(fX);
      for (CX = 0; CX < aX; ++CX) nX[CX] = bR(XX[CX], RX[CX]);
      for (; CX < fX; ++CX) AX[CX] = RX[CX];
      return function(XX) {
        for (CX = 0; CX < aX; ++CX) AX[CX] = nX[CX](XX);
        return AX
      }
    }

    function cR(XX, RX) {
      var CX = new Date;
      return XX = +XX, RX = +RX,
        function(fX) {
          return CX.setTime(XX * (1 - fX) + RX * fX), CX
        }
    }

    function dR(XX, RX) {
      return XX = +XX, RX = +RX,
        function(CX) {
          return XX * (1 - CX) + RX * CX
        }
    }

    function hR(XX, RX) {
      var CX, fX = {},
        aX = {};
      for (CX in null !== XX && "object" === typeof XX || (XX = {}), null !== RX && "object" === typeof RX || (RX = {}), RX) CX in XX ? fX[CX] = bR(XX[CX], RX[CX]) : aX[CX] = RX[CX];
      return function(XX) {
        for (CX in fX) aX[CX] = fX[CX](XX);
        return aX
      }
    }
    var PR = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
      GR = new RegExp(PR.source, "g");

    function NR(XX, RX) {
      var CX, fX, aX, nX = PR.lastIndex = GR.lastIndex = 0,
        AX = -1,
        oX = [],
        iX = [];
      for (XX += "", RX += "";
        (CX = PR.exec(XX)) && (fX = GR.exec(RX));)(aX = fX.index) > nX && (aX = RX.slice(nX, aX), oX[AX] ? oX[AX] += aX : oX[++AX] = aX), (CX = CX[0]) === (fX = fX[0]) ? oX[AX] ? oX[AX] += fX : oX[++AX] = fX : (oX[++AX] = null, iX.push({
        i: AX,
        x: dR(CX, fX)
      })), nX = GR.lastIndex;
      return nX < RX.length && (aX = RX.slice(nX), oX[AX] ? oX[AX] += aX : oX[++AX] = aX), oX.length < 2 ? iX[0] ? function(XX) {
        return function(RX) {
          return XX(RX) + ""
        }
      }(iX[0].x) : function(XX) {
        return function() {
          return XX
        }
      }(RX) : (RX = iX.length, function(XX) {
        for (var CX, fX = 0; fX < RX; ++fX) oX[(CX = iX[fX]).i] = CX.x(XX);
        return oX.join("")
      })
    }

    function eR(XX, RX) {
      RX || (RX = []);
      var CX, fX = XX ? Math.min(RX.length, XX.length) : 0,
        aX = RX.slice();
      return function(nX) {
        for (CX = 0; CX < fX; ++CX) aX[CX] = XX[CX] * (1 - nX) + RX[CX] * nX;
        return aX
      }
    }

    function bR(XX, RX) {
      var CX, fX, aX = typeof RX;
      return null == RX || "boolean" === aX ? fR(RX) : ("number" === aX ? dR : "string" === aX ? (CX = KX(RX)) ? (RX = CX, oR) : NR : RX instanceof KX ? oR : RX instanceof Date ? cR : (fX = RX, !ArrayBuffer.isView(fX) || fX instanceof DataView ? Array.isArray(RX) ? LR : "function" !== typeof RX.valueOf && "function" !== typeof RX.toString || isNaN(RX) ? hR : dR : eR))(XX, RX)
    }

    function QR(XX, RX) {
      return XX = +XX, RX = +RX,
        function(CX) {
          return Math.round(XX * (1 - CX) + RX * CX)
        }
    }

    function TR(XX) {
      return +XX
    }
    var uR = [0, 1];

    function jR(XX) {
      return XX
    }

    function SR(XX, RX) {
      return (RX -= XX = +XX) ? function(CX) {
        return (CX - XX) / RX
      } : (CX = isNaN(RX) ? NaN : .5, function() {
        return CX
      });
      var CX
    }

    function zR(XX, RX, CX) {
      var fX = XX[0],
        aX = XX[1],
        nX = RX[0],
        AX = RX[1];
      return aX < fX ? (fX = SR(aX, fX), nX = CX(AX, nX)) : (fX = SR(fX, aX), nX = CX(nX, AX)),
        function(XX) {
          return nX(fX(XX))
        }
    }

    function WR(XX, RX, CX) {
      var fX = Math.min(XX.length, RX.length) - 1,
        aX = new Array(fX),
        nX = new Array(fX),
        AX = -1;
      for (XX[fX] < XX[0] && (XX = XX.slice().reverse(), RX = RX.slice().reverse()); ++AX < fX;) aX[AX] = SR(XX[AX], XX[AX + 1]), nX[AX] = CX(RX[AX], RX[AX + 1]);
      return function(RX) {
        var CX = TX(XX, RX, 1, fX) - 1;
        return nX[CX](aX[CX](RX))
      }
    }

    function ZR(XX, RX) {
      return RX.domain(XX.domain()).range(XX.range()).interpolate(XX.interpolate()).clamp(XX.clamp()).unknown(XX.unknown())
    }

    function JR() {
      var XX, RX, CX, fX, aX, nX, AX = uR,
        oX = uR,
        iX = bR,
        LX = jR;

      function cX() {
        var XX = Math.min(AX.length, oX.length);
        return LX !== jR && (LX = function(XX, RX) {
          var CX;
          return XX > RX && (CX = XX, XX = RX, RX = CX),
            function(CX) {
              return Math.max(XX, Math.min(RX, CX))
            }
        }(AX[0], AX[XX - 1])), fX = XX > 2 ? WR : zR, aX = nX = null, dX
      }

      function dX(RX) {
        return null == RX || isNaN(RX = +RX) ? CX : (aX || (aX = fX(AX.map(XX), oX, iX)))(XX(LX(RX)))
      }
      return dX.invert = function(CX) {
          return LX(RX((nX || (nX = fX(oX, AX.map(XX), dR)))(CX)))
        }, dX.domain = function(XX) {
          return arguments.length ? (AX = Array.from(XX, TR), cX()) : AX.slice()
        }, dX.range = function(XX) {
          return arguments.length ? (oX = Array.from(XX), cX()) : oX.slice()
        }, dX.rangeRound = function(XX) {
          return oX = Array.from(XX), iX = QR, cX()
        }, dX.clamp = function(XX) {
          return arguments.length ? (LX = !!XX || jR, cX()) : LX !== jR
        }, dX.interpolate = function(XX) {
          return arguments.length ? (iX = XX, cX()) : iX
        }, dX.unknown = function(XX) {
          return arguments.length ? (CX = XX, dX) : CX
        },
        function(CX, fX) {
          return XX = CX, RX = fX, cX()
        }
    }

    function pR() {
      return JR()(jR, jR)
    }
    var BR, VR = CX(7054),
      MR = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;

    function UR(XX) {
      if (!(RX = MR.exec(XX))) throw new Error("invalid format: " + XX);
      var RX;
      return new FR({
        fill: RX[1],
        align: RX[2],
        sign: RX[3],
        symbol: RX[4],
        zero: RX[5],
        width: RX[6],
        comma: RX[7],
        precision: RX[8] && RX[8].slice(1),
        trim: RX[9],
        type: RX[10]
      })
    }

    function FR(XX) {
      this.fill = void 0 === XX.fill ? " " : XX.fill + "", this.align = void 0 === XX.align ? ">" : XX.align + "", this.sign = void 0 === XX.sign ? "-" : XX.sign + "", this.symbol = void 0 === XX.symbol ? "" : XX.symbol + "", this.zero = !!XX.zero, this.width = void 0 === XX.width ? void 0 : +XX.width, this.comma = !!XX.comma, this.precision = void 0 === XX.precision ? void 0 : +XX.precision, this.trim = !!XX.trim, this.type = void 0 === XX.type ? "" : XX.type + ""
    }

    function xR(XX, RX) {
      if (!isFinite(XX) || 0 === XX) return null;
      var CX = (XX = RX ? XX.toExponential(RX - 1) : XX.toExponential()).indexOf("e"),
        fX = XX.slice(0, CX);
      return [fX.length > 1 ? fX[0] + fX.slice(2) : fX, +XX.slice(CX + 1)]
    }

    function yR(XX) {
      return (XX = xR(Math.abs(XX))) ? XX[1] : NaN
    }

    function kR(XX, RX) {
      var CX = xR(XX, RX);
      if (!CX) return XX + "";
      var fX = CX[0],
        aX = CX[1];
      return aX < 0 ? "0." + new Array(-aX).join("0") + fX : fX.length > aX + 1 ? fX.slice(0, aX + 1) + "." + fX.slice(aX + 1) : fX + new Array(aX - fX.length + 2).join("0")
    }
    UR.prototype = FR.prototype, FR.prototype.toString = function() {
      return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (void 0 === this.width ? "" : Math.max(1, 0 | this.width)) + (this.comma ? "," : "") + (void 0 === this.precision ? "" : "." + Math.max(0, 0 | this.precision)) + (this.trim ? "~" : "") + this.type
    };
    const mR = {
      "%": (XX, RX) => (100 * XX).toFixed(RX),
      b: XX => Math.round(XX).toString(2),
      c: XX => XX + "",
      d: function(XX) {
        return Math.abs(XX = Math.round(XX)) >= 1e21 ? XX.toLocaleString("en").replace(/,/g, "") : XX.toString(10)
      },
      e: (XX, RX) => XX.toExponential(RX),
      f: (XX, RX) => XX.toFixed(RX),
      g: (XX, RX) => XX.toPrecision(RX),
      o: XX => Math.round(XX).toString(8),
      p: (XX, RX) => kR(100 * XX, RX),
      r: kR,
      s: function(XX, RX) {
        var CX = xR(XX, RX);
        if (!CX) return BR = void 0, XX.toPrecision(RX);
        var fX = CX[0],
          aX = CX[1],
          nX = aX - (BR = 3 * Math.max(-8, Math.min(8, Math.floor(aX / 3)))) + 1,
          AX = fX.length;
        return nX === AX ? fX : nX > AX ? fX + new Array(nX - AX + 1).join("0") : nX > 0 ? fX.slice(0, nX) + "." + fX.slice(nX) : "0." + new Array(1 - nX).join("0") + xR(XX, Math.max(0, RX + nX - 1))[0]
      },
      X: XX => Math.round(XX).toString(16).toUpperCase(),
      x: XX => Math.round(XX).toString(16)
    };

    function vR(XX) {
      return XX
    }
    var KR, qR, lR, YR = Array.prototype.map,
      DR = ["y", "z", "a", "f", "p", "n", "\xb5", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];

    function IR(XX) {
      var RX, CX, fX = void 0 === XX.grouping || void 0 === XX.thousands ? vR : (RX = YR.call(XX.grouping, Number), CX = XX.thousands + "", function(XX, fX) {
          for (var aX = XX.length, nX = [], AX = 0, oX = RX[0], iX = 0; aX > 0 && oX > 0 && (iX + oX + 1 > fX && (oX = Math.max(1, fX - iX)), nX.push(XX.substring(aX -= oX, aX + oX)), !((iX += oX + 1) > fX));) oX = RX[AX = (AX + 1) % RX.length];
          return nX.reverse().join(CX)
        }),
        aX = void 0 === XX.currency ? "" : XX.currency[0] + "",
        nX = void 0 === XX.currency ? "" : XX.currency[1] + "",
        AX = void 0 === XX.decimal ? "." : XX.decimal + "",
        oX = void 0 === XX.numerals ? vR : function(XX) {
          return function(RX) {
            return RX.replace(/[0-9]/g, (function(RX) {
              return XX[+RX]
            }))
          }
        }(YR.call(XX.numerals, String)),
        iX = void 0 === XX.percent ? "%" : XX.percent + "",
        LX = void 0 === XX.minus ? "\u2212" : XX.minus + "",
        cX = void 0 === XX.nan ? "NaN" : XX.nan + "";

      function dX(XX, RX) {
        var CX = (XX = UR(XX)).fill,
          dX = XX.align,
          hX = XX.sign,
          PX = XX.symbol,
          GX = XX.zero,
          NX = XX.width,
          eX = XX.comma,
          bX = XX.precision,
          QX = XX.trim,
          TX = XX.type;
        "n" === TX ? (eX = !0, TX = "g") : mR[TX] || (void 0 === bX && (bX = 12), QX = !0, TX = "g"), (GX || "0" === CX && "=" === dX) && (GX = !0, CX = "0", dX = "=");
        var uX = (RX && void 0 !== RX.prefix ? RX.prefix : "") + ("$" === PX ? aX : "#" === PX && /[boxX]/.test(TX) ? "0" + TX.toLowerCase() : ""),
          jX = ("$" === PX ? nX : /[%p]/.test(TX) ? iX : "") + (RX && void 0 !== RX.suffix ? RX.suffix : ""),
          SX = mR[TX],
          zX = /[defgprs%]/.test(TX);

        function WX(XX) {
          var RX, aX, nX, iX = uX,
            PX = jX;
          if ("c" === TX) PX = SX(XX) + PX, XX = "";
          else {
            var WX = (XX = +XX) < 0 || 1 / XX < 0;
            if (XX = isNaN(XX) ? cX : SX(Math.abs(XX), bX), QX && (XX = function(XX) {
                XX: for (var RX, CX = XX.length, fX = 1, aX = -1; fX < CX; ++fX) switch (XX[fX]) {
                  case ".":
                    aX = RX = fX;
                    break;
                  case "0":
                    0 === aX && (aX = fX), RX = fX;
                    break;
                  default:
                    if (!+XX[fX]) break XX;
                    aX > 0 && (aX = 0)
                }
                return aX > 0 ? XX.slice(0, aX) + XX.slice(RX + 1) : XX
              }(XX)), WX && 0 === +XX && "+" !== hX && (WX = !1), iX = (WX ? "(" === hX ? hX : LX : "-" === hX || "(" === hX ? "" : hX) + iX, PX = ("s" !== TX || isNaN(XX) || void 0 === BR ? "" : DR[8 + BR / 3]) + PX + (WX && "(" === hX ? ")" : ""), zX)
              for (RX = -1, aX = XX.length; ++RX < aX;)
                if (48 > (nX = XX.charCodeAt(RX)) || nX > 57) {
                  PX = (46 === nX ? AX + XX.slice(RX + 1) : XX.slice(RX)) + PX, XX = XX.slice(0, RX);
                  break
                }
          }
          eX && !GX && (XX = fX(XX, 1 / 0));
          var ZX = iX.length + XX.length + PX.length,
            JX = ZX < NX ? new Array(NX - ZX + 1).join(CX) : "";
          switch (eX && GX && (XX = fX(JX + XX, JX.length ? NX - PX.length : 1 / 0), JX = ""), dX) {
            case "<":
              XX = iX + XX + PX + JX;
              break;
            case "=":
              XX = iX + JX + XX + PX;
              break;
            case "^":
              XX = JX.slice(0, ZX = JX.length >> 1) + iX + XX + PX + JX.slice(ZX);
              break;
            default:
              XX = JX + iX + XX + PX
          }
          return oX(XX)
        }
        return bX = void 0 === bX ? 6 : /[gprs]/.test(TX) ? Math.max(1, Math.min(21, bX)) : Math.max(0, Math.min(20, bX)), WX.toString = function() {
          return XX + ""
        }, WX
      }
      return {
        format: dX,
        formatPrefix: function(XX, RX) {
          var CX = 3 * Math.max(-8, Math.min(8, Math.floor(yR(RX) / 3))),
            fX = Math.pow(10, -CX),
            aX = dX(((XX = UR(XX)).type = "f", XX), {
              suffix: DR[8 + CX / 3]
            });
          return function(XX) {
            return aX(fX * XX)
          }
        }
      }
    }

    function wR(XX, RX, CX, fX) {
      var aX, nX = dX(XX, RX, CX);
      switch ((fX = UR(null == fX ? ",f" : fX)).type) {
        case "s":
          var AX = Math.max(Math.abs(XX), Math.abs(RX));
          return null != fX.precision || isNaN(aX = function(XX, RX) {
            return Math.max(0, 3 * Math.max(-8, Math.min(8, Math.floor(yR(RX) / 3))) - yR(Math.abs(XX)))
          }(nX, AX)) || (fX.precision = aX), lR(fX, AX);
        case "":
        case "e":
        case "g":
        case "p":
        case "r":
          null != fX.precision || isNaN(aX = function(XX, RX) {
            return XX = Math.abs(XX), RX = Math.abs(RX) - XX, Math.max(0, yR(RX) - yR(XX)) + 1
          }(nX, Math.max(Math.abs(XX), Math.abs(RX)))) || (fX.precision = aX - ("e" === fX.type));
          break;
        case "f":
        case "%":
          null != fX.precision || isNaN(aX = function(XX) {
            return Math.max(0, -yR(Math.abs(XX)))
          }(nX)) || (fX.precision = aX - 2 * ("%" === fX.type))
      }
      return qR(fX)
    }

    function HR(XX) {
      var RX = XX.domain;
      return XX.ticks = function(XX) {
        var CX = RX();
        return LX(CX[0], CX[CX.length - 1], null == XX ? 10 : XX)
      }, XX.tickFormat = function(XX, CX) {
        var fX = RX();
        return wR(fX[0], fX[fX.length - 1], null == XX ? 10 : XX, CX)
      }, XX.nice = function(CX) {
        null == CX && (CX = 10);
        var fX, aX, nX = RX(),
          AX = 0,
          oX = nX.length - 1,
          iX = nX[AX],
          LX = nX[oX],
          dX = 10;
        for (LX < iX && (aX = iX, iX = LX, LX = aX, aX = AX, AX = oX, oX = aX); dX-- > 0;) {
          if ((aX = cX(iX, LX, CX)) === fX) return nX[AX] = iX, nX[oX] = LX, RX(nX);
          if (aX > 0) iX = Math.floor(iX / aX) * aX, LX = Math.ceil(LX / aX) * aX;
          else {
            if (!(aX < 0)) break;
            iX = Math.ceil(iX * aX) / aX, LX = Math.floor(LX * aX) / aX
          }
          fX = aX
        }
        return XX
      }, XX
    }

    function sR() {
      var XX = pR();
      return XX.copy = function() {
        return ZR(XX, sR())
      }, VR.f.apply(XX, arguments), HR(XX)
    }

    function OR(XX) {
      var RX;

      function CX(XX) {
        return null == XX || isNaN(XX = +XX) ? RX : XX
      }
      return CX.invert = CX, CX.domain = CX.range = function(RX) {
        return arguments.length ? (XX = Array.from(RX, TR), CX) : XX.slice()
      }, CX.unknown = function(XX) {
        return arguments.length ? (RX = XX, CX) : RX
      }, CX.copy = function() {
        return OR(XX).unknown(RX)
      }, XX = arguments.length ? Array.from(XX, TR) : [0, 1], HR(CX)
    }

    function gR(XX, RX) {
      var CX, fX = 0,
        aX = (XX = XX.slice()).length - 1,
        nX = XX[fX],
        AX = XX[aX];
      return AX < nX && (CX = fX, fX = aX, aX = CX, CX = nX, nX = AX, AX = CX), XX[fX] = RX.floor(nX), XX[aX] = RX.ceil(AX), XX
    }

    function ER(XX) {
      return Math.log(XX)
    }

    function tR(XX) {
      return Math.exp(XX)
    }

    function rR(XX) {
      return -Math.log(-XX)
    }

    function XC(XX) {
      return -Math.exp(-XX)
    }

    function RC(XX) {
      return isFinite(XX) ? +("1e" + XX) : XX < 0 ? 0 : XX
    }

    function CC(XX) {
      return (RX, CX) => -XX(-RX, CX)
    }

    function fC(XX) {
      const RX = XX(ER, tR),
        CX = RX.domain;
      let fX, aX, nX = 10;

      function AX() {
        return fX = function(XX) {
          return XX === Math.E ? Math.log : 10 === XX && Math.log10 || 2 === XX && Math.log2 || (XX = Math.log(XX), RX => Math.log(RX) / XX)
        }(nX), aX = function(XX) {
          return 10 === XX ? RC : XX === Math.E ? Math.exp : RX => Math.pow(XX, RX)
        }(nX), CX()[0] < 0 ? (fX = CC(fX), aX = CC(aX), XX(rR, XC)) : XX(ER, tR), RX
      }
      return RX.base = function(XX) {
        return arguments.length ? (nX = +XX, AX()) : nX
      }, RX.domain = function(XX) {
        return arguments.length ? (CX(XX), AX()) : CX()
      }, RX.ticks = XX => {
        const RX = CX();
        let AX = RX[0],
          oX = RX[RX.length - 1];
        const iX = oX < AX;
        iX && ([AX, oX] = [oX, AX]);
        let cX, dX, hX = fX(AX),
          PX = fX(oX);
        const GX = null == XX ? 10 : +XX;
        let NX = [];
        if (!(nX % 1) && PX - hX < GX) {
          if (hX = Math.floor(hX), PX = Math.ceil(PX), AX > 0) {
            for (; hX <= PX; ++hX)
              for (cX = 1; cX < nX; ++cX)
                if (dX = hX < 0 ? cX / aX(-hX) : cX * aX(hX), !(dX < AX)) {
                  if (dX > oX) break;
                  NX.push(dX)
                }
          } else
            for (; hX <= PX; ++hX)
              for (cX = nX - 1; cX >= 1; --cX)
                if (dX = hX > 0 ? cX / aX(-hX) : cX * aX(hX), !(dX < AX)) {
                  if (dX > oX) break;
                  NX.push(dX)
                } 2 * NX.length < GX && (NX = LX(AX, oX, GX))
        } else NX = LX(hX, PX, Math.min(PX - hX, GX)).map(aX);
        return iX ? NX.reverse() : NX
      }, RX.tickFormat = (XX, CX) => {
        if (null == XX && (XX = 10), null == CX && (CX = 10 === nX ? "s" : ","), "function" !== typeof CX && (nX % 1 || null != (CX = UR(CX)).precision || (CX.trim = !0), CX = qR(CX)), XX === 1 / 0) return CX;
        const AX = Math.max(1, nX * XX / RX.ticks().length);
        return XX => {
          let RX = XX / aX(Math.round(fX(XX)));
          return RX * nX < nX - .5 && (RX *= nX), RX <= AX ? CX(XX) : ""
        }
      }, RX.nice = () => CX(gR(CX(), {
        floor: XX => aX(Math.floor(fX(XX))),
        ceil: XX => aX(Math.ceil(fX(XX)))
      })), RX
    }

    function aC() {
      const XX = fC(JR()).domain([1, 10]);
      return XX.copy = () => ZR(XX, aC()).base(XX.base()), VR.f.apply(XX, arguments), XX
    }

    function nC(XX) {
      return function(RX) {
        return Math.sign(RX) * Math.log1p(Math.abs(RX / XX))
      }
    }

    function AC(XX) {
      return function(RX) {
        return Math.sign(RX) * Math.expm1(Math.abs(RX)) * XX
      }
    }

    function oC(XX) {
      var RX = 1,
        CX = XX(nC(RX), AC(RX));
      return CX.constant = function(CX) {
        return arguments.length ? XX(nC(RX = +CX), AC(RX)) : RX
      }, HR(CX)
    }

    function iC() {
      var XX = oC(JR());
      return XX.copy = function() {
        return ZR(XX, iC()).constant(XX.constant())
      }, VR.f.apply(XX, arguments)
    }
    KR = IR({
      thousands: ",",
      grouping: [3],
      currency: ["$", ""]
    }), qR = KR.format, lR = KR.formatPrefix;
    var LC = CX(7059);

    function cC(XX) {
      return function(RX) {
        return RX < 0 ? -Math.pow(-RX, XX) : Math.pow(RX, XX)
      }
    }

    function dC(XX) {
      return XX < 0 ? -Math.sqrt(-XX) : Math.sqrt(XX)
    }

    function hC(XX) {
      return XX < 0 ? -XX * XX : XX * XX
    }

    function PC(XX) {
      var RX = XX(jR, jR),
        CX = 1;
      return RX.exponent = function(RX) {
        return arguments.length ? 1 === (CX = +RX) ? XX(jR, jR) : .5 === CX ? XX(dC, hC) : XX(cC(CX), cC(1 / CX)) : CX
      }, HR(RX)
    }

    function GC() {
      var XX = PC(JR());
      return XX.copy = function() {
        return ZR(XX, GC()).exponent(XX.exponent())
      }, VR.f.apply(XX, arguments), XX
    }

    function NC() {
      return GC.apply(null, arguments).exponent(.5)
    }

    function eC(XX) {
      return Math.sign(XX) * XX * XX
    }

    function bC() {
      var XX, RX = pR(),
        CX = [0, 1],
        fX = !1;

      function aX(CX) {
        var aX = function(XX) {
          return Math.sign(XX) * Math.sqrt(Math.abs(XX))
        }(RX(CX));
        return isNaN(aX) ? XX : fX ? Math.round(aX) : aX
      }
      return aX.invert = function(XX) {
        return RX.invert(eC(XX))
      }, aX.domain = function(XX) {
        return arguments.length ? (RX.domain(XX), aX) : RX.domain()
      }, aX.range = function(XX) {
        return arguments.length ? (RX.range((CX = Array.from(XX, TR)).map(eC)), aX) : CX.slice()
      }, aX.rangeRound = function(XX) {
        return aX.range(XX).round(!0)
      }, aX.round = function(XX) {
        return arguments.length ? (fX = !!XX, aX) : fX
      }, aX.clamp = function(XX) {
        return arguments.length ? (RX.clamp(XX), aX) : RX.clamp()
      }, aX.unknown = function(RX) {
        return arguments.length ? (XX = RX, aX) : XX
      }, aX.copy = function() {
        return bC(RX.domain(), CX).round(fX).clamp(RX.clamp()).unknown(XX)
      }, VR.f.apply(aX, arguments), HR(aX)
    }

    function QC(XX, RX) {
      let CX;
      if (void 0 === RX)
        for (const fX of XX) null != fX && (CX < fX || void 0 === CX && fX >= fX) && (CX = fX);
      else {
        let fX = -1;
        for (let aX of XX) null != (aX = RX(aX, ++fX, XX)) && (CX < aX || void 0 === CX && aX >= aX) && (CX = aX)
      }
      return CX
    }

    function TC(XX, RX) {
      let CX;
      if (void 0 === RX)
        for (const fX of XX) null != fX && (CX > fX || void 0 === CX && fX >= fX) && (CX = fX);
      else {
        let fX = -1;
        for (let aX of XX) null != (aX = RX(aX, ++fX, XX)) && (CX > aX || void 0 === CX && aX >= aX) && (CX = aX)
      }
      return CX
    }

    function uC() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hX;
      if (XX === hX) return jC;
      if ("function" !== typeof XX) throw new TypeError("compare is not a function");
      return (RX, CX) => {
        const fX = XX(RX, CX);
        return fX || 0 === fX ? fX : (0 === XX(CX, CX)) - (0 === XX(RX, RX))
      }
    }

    function jC(XX, RX) {
      return (null == XX || !(XX >= XX)) - (null == RX || !(RX >= RX)) || (XX < RX ? -1 : XX > RX ? 1 : 0)
    }

    function SC(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1 / 0,
        aX = arguments.length > 4 ? arguments[4] : void 0;
      if (RX = Math.floor(RX), CX = Math.floor(Math.max(0, CX)), fX = Math.floor(Math.min(XX.length - 1, fX)), !(CX <= RX && RX <= fX)) return XX;
      for (aX = void 0 === aX ? jC : uC(aX); fX > CX;) {
        if (fX - CX > 600) {
          const nX = fX - CX + 1,
            AX = RX - CX + 1,
            oX = Math.log(nX),
            iX = .5 * Math.exp(2 * oX / 3),
            LX = .5 * Math.sqrt(oX * iX * (nX - iX) / nX) * (AX - nX / 2 < 0 ? -1 : 1);
          SC(XX, RX, Math.max(CX, Math.floor(RX - AX * iX / nX + LX)), Math.min(fX, Math.floor(RX + (nX - AX) * iX / nX + LX)), aX)
        }
        const nX = XX[RX];
        let AX = CX,
          oX = fX;
        for (zC(XX, CX, RX), aX(XX[fX], nX) > 0 && zC(XX, CX, fX); AX < oX;) {
          for (zC(XX, AX, oX), ++AX, --oX; aX(XX[AX], nX) < 0;) ++AX;
          for (; aX(XX[oX], nX) > 0;) --oX
        }
        0 === aX(XX[CX], nX) ? zC(XX, CX, oX) : (++oX, zC(XX, oX, fX)), oX <= RX && (CX = oX + 1), RX <= oX && (fX = oX - 1)
      }
      return XX
    }

    function zC(XX, RX, CX) {
      const fX = XX[RX];
      XX[RX] = XX[CX], XX[CX] = fX
    }

    function WC(XX, RX, CX) {
      if (XX = Float64Array.from(function*(XX, RX) {
          if (void 0 === RX)
            for (let CX of XX) null != CX && (CX = +CX) >= CX && (yield CX);
          else {
            let CX = -1;
            for (let fX of XX) null != (fX = RX(fX, ++CX, XX)) && (fX = +fX) >= fX && (yield fX)
          }
        }(XX, CX)), (fX = XX.length) && !isNaN(RX = +RX)) {
        if (RX <= 0 || fX < 2) return TC(XX);
        if (RX >= 1) return QC(XX);
        var fX, aX = (fX - 1) * RX,
          nX = Math.floor(aX),
          AX = QC(SC(XX, nX).subarray(0, nX + 1));
        return AX + (TC(XX.subarray(nX + 1)) - AX) * (aX - nX)
      }
    }

    function ZC(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : eX;
      if ((fX = XX.length) && !isNaN(RX = +RX)) {
        if (RX <= 0 || fX < 2) return +CX(XX[0], 0, XX);
        if (RX >= 1) return +CX(XX[fX - 1], fX - 1, XX);
        var fX, aX = (fX - 1) * RX,
          nX = Math.floor(aX),
          AX = +CX(XX[nX], nX, XX);
        return AX + (+CX(XX[nX + 1], nX + 1, XX) - AX) * (aX - nX)
      }
    }

    function JC() {
      var XX, RX = [],
        CX = [],
        fX = [];

      function aX() {
        var XX = 0,
          aX = Math.max(1, CX.length);
        for (fX = new Array(aX - 1); ++XX < aX;) fX[XX - 1] = ZC(RX, XX / aX);
        return nX
      }

      function nX(RX) {
        return null == RX || isNaN(RX = +RX) ? XX : CX[TX(fX, RX)]
      }
      return nX.invertExtent = function(XX) {
        var aX = CX.indexOf(XX);
        return aX < 0 ? [NaN, NaN] : [aX > 0 ? fX[aX - 1] : RX[0], aX < fX.length ? fX[aX] : RX[RX.length - 1]]
      }, nX.domain = function(XX) {
        if (!arguments.length) return RX.slice();
        RX = [];
        for (let CX of XX) null == CX || isNaN(CX = +CX) || RX.push(CX);
        return RX.sort(hX), aX()
      }, nX.range = function(XX) {
        return arguments.length ? (CX = Array.from(XX), aX()) : CX.slice()
      }, nX.unknown = function(RX) {
        return arguments.length ? (XX = RX, nX) : XX
      }, nX.quantiles = function() {
        return fX.slice()
      }, nX.copy = function() {
        return JC().domain(RX).range(CX).unknown(XX)
      }, VR.f.apply(nX, arguments)
    }

    function pC() {
      var XX, RX = 0,
        CX = 1,
        fX = 1,
        aX = [.5],
        nX = [0, 1];

      function AX(RX) {
        return null != RX && RX <= RX ? nX[TX(aX, RX, 0, fX)] : XX
      }

      function oX() {
        var XX = -1;
        for (aX = new Array(fX); ++XX < fX;) aX[XX] = ((XX + 1) * CX - (XX - fX) * RX) / (fX + 1);
        return AX
      }
      return AX.domain = function(XX) {
        return arguments.length ? ([RX, CX] = XX, RX = +RX, CX = +CX, oX()) : [RX, CX]
      }, AX.range = function(XX) {
        return arguments.length ? (fX = (nX = Array.from(XX)).length - 1, oX()) : nX.slice()
      }, AX.invertExtent = function(XX) {
        var AX = nX.indexOf(XX);
        return AX < 0 ? [NaN, NaN] : AX < 1 ? [RX, aX[0]] : AX >= fX ? [aX[fX - 1], CX] : [aX[AX - 1], aX[AX]]
      }, AX.unknown = function(RX) {
        return arguments.length ? (XX = RX, AX) : AX
      }, AX.thresholds = function() {
        return aX.slice()
      }, AX.copy = function() {
        return pC().domain([RX, CX]).range(nX).unknown(XX)
      }, VR.f.apply(HR(AX), arguments)
    }

    function BC() {
      var XX, RX = [.5],
        CX = [0, 1],
        fX = 1;

      function aX(aX) {
        return null != aX && aX <= aX ? CX[TX(RX, aX, 0, fX)] : XX
      }
      return aX.domain = function(XX) {
        return arguments.length ? (RX = Array.from(XX), fX = Math.min(RX.length, CX.length - 1), aX) : RX.slice()
      }, aX.range = function(XX) {
        return arguments.length ? (CX = Array.from(XX), fX = Math.min(RX.length, CX.length - 1), aX) : CX.slice()
      }, aX.invertExtent = function(XX) {
        var fX = CX.indexOf(XX);
        return [RX[fX - 1], RX[fX]]
      }, aX.unknown = function(RX) {
        return arguments.length ? (XX = RX, aX) : XX
      }, aX.copy = function() {
        return BC().domain(RX).range(CX).unknown(XX)
      }, VR.f.apply(aX, arguments)
    }
    const VC = 1e3,
      MC = 6e4,
      UC = 36e5,
      FC = 864e5,
      xC = 6048e5,
      yC = 2592e6,
      kC = 31536e6,
      mC = new Date,
      vC = new Date;

    function KC(XX, RX, CX, fX) {
      function aX(RX) {
        return XX(RX = 0 === arguments.length ? new Date : new Date(+RX)), RX
      }
      return aX.floor = RX => (XX(RX = new Date(+RX)), RX), aX.ceil = CX => (XX(CX = new Date(CX - 1)), RX(CX, 1), XX(CX), CX), aX.round = XX => {
        const RX = aX(XX),
          CX = aX.ceil(XX);
        return XX - RX < CX - XX ? RX : CX
      }, aX.offset = (XX, CX) => (RX(XX = new Date(+XX), null == CX ? 1 : Math.floor(CX)), XX), aX.range = (CX, fX, nX) => {
        const AX = [];
        if (CX = aX.ceil(CX), nX = null == nX ? 1 : Math.floor(nX), !(CX < fX) || !(nX > 0)) return AX;
        let oX;
        do {
          AX.push(oX = new Date(+CX)), RX(CX, nX), XX(CX)
        } while (oX < CX && CX < fX);
        return AX
      }, aX.filter = CX => KC((RX => {
        if (RX >= RX)
          for (; XX(RX), !CX(RX);) RX.setTime(RX - 1)
      }), ((XX, fX) => {
        if (XX >= XX)
          if (fX < 0)
            for (; ++fX <= 0;)
              for (; RX(XX, -1), !CX(XX););
          else
            for (; --fX >= 0;)
              for (; RX(XX, 1), !CX(XX););
      })), CX && (aX.count = (RX, fX) => (mC.setTime(+RX), vC.setTime(+fX), XX(mC), XX(vC), Math.floor(CX(mC, vC))), aX.every = XX => (XX = Math.floor(XX), isFinite(XX) && XX > 0 ? XX > 1 ? aX.filter(fX ? RX => fX(RX) % XX === 0 : RX => aX.count(0, RX) % XX === 0) : aX : null)), aX
    }
    const qC = KC((() => {}), ((XX, RX) => {
      XX.setTime(+XX + RX)
    }), ((XX, RX) => RX - XX));
    qC.every = XX => (XX = Math.floor(XX), isFinite(XX) && XX > 0 ? XX > 1 ? KC((RX => {
      RX.setTime(Math.floor(RX / XX) * XX)
    }), ((RX, CX) => {
      RX.setTime(+RX + CX * XX)
    }), ((RX, CX) => (CX - RX) / XX)) : qC : null);
    qC.range;
    const lC = KC((XX => {
        XX.setTime(XX - XX.getMilliseconds())
      }), ((XX, RX) => {
        XX.setTime(+XX + RX * VC)
      }), ((XX, RX) => (RX - XX) / VC), (XX => XX.getUTCSeconds())),
      YC = (lC.range, KC((XX => {
        XX.setTime(XX - XX.getMilliseconds() - XX.getSeconds() * VC)
      }), ((XX, RX) => {
        XX.setTime(+XX + RX * MC)
      }), ((XX, RX) => (RX - XX) / MC), (XX => XX.getMinutes()))),
      DC = (YC.range, KC((XX => {
        XX.setUTCSeconds(0, 0)
      }), ((XX, RX) => {
        XX.setTime(+XX + RX * MC)
      }), ((XX, RX) => (RX - XX) / MC), (XX => XX.getUTCMinutes()))),
      IC = (DC.range, KC((XX => {
        XX.setTime(XX - XX.getMilliseconds() - XX.getSeconds() * VC - XX.getMinutes() * MC)
      }), ((XX, RX) => {
        XX.setTime(+XX + RX * UC)
      }), ((XX, RX) => (RX - XX) / UC), (XX => XX.getHours()))),
      wC = (IC.range, KC((XX => {
        XX.setUTCMinutes(0, 0, 0)
      }), ((XX, RX) => {
        XX.setTime(+XX + RX * UC)
      }), ((XX, RX) => (RX - XX) / UC), (XX => XX.getUTCHours()))),
      HC = (wC.range, KC((XX => XX.setHours(0, 0, 0, 0)), ((XX, RX) => XX.setDate(XX.getDate() + RX)), ((XX, RX) => (RX - XX - (RX.getTimezoneOffset() - XX.getTimezoneOffset()) * MC) / FC), (XX => XX.getDate() - 1))),
      sC = (HC.range, KC((XX => {
        XX.setUTCHours(0, 0, 0, 0)
      }), ((XX, RX) => {
        XX.setUTCDate(XX.getUTCDate() + RX)
      }), ((XX, RX) => (RX - XX) / FC), (XX => XX.getUTCDate() - 1))),
      OC = (sC.range, KC((XX => {
        XX.setUTCHours(0, 0, 0, 0)
      }), ((XX, RX) => {
        XX.setUTCDate(XX.getUTCDate() + RX)
      }), ((XX, RX) => (RX - XX) / FC), (XX => Math.floor(XX / FC))));
    OC.range;

    function gC(XX) {
      return KC((RX => {
        RX.setDate(RX.getDate() - (RX.getDay() + 7 - XX) % 7), RX.setHours(0, 0, 0, 0)
      }), ((XX, RX) => {
        XX.setDate(XX.getDate() + 7 * RX)
      }), ((XX, RX) => (RX - XX - (RX.getTimezoneOffset() - XX.getTimezoneOffset()) * MC) / xC))
    }
    const EC = gC(0),
      tC = gC(1),
      rC = gC(2),
      Xf = gC(3),
      Rf = gC(4),
      Cf = gC(5),
      ff = gC(6);
    EC.range, tC.range, rC.range, Xf.range, Rf.range, Cf.range, ff.range;

    function af(XX) {
      return KC((RX => {
        RX.setUTCDate(RX.getUTCDate() - (RX.getUTCDay() + 7 - XX) % 7), RX.setUTCHours(0, 0, 0, 0)
      }), ((XX, RX) => {
        XX.setUTCDate(XX.getUTCDate() + 7 * RX)
      }), ((XX, RX) => (RX - XX) / xC))
    }
    const nf = af(0),
      Af = af(1),
      of = af(2),
      Lf = af(3),
      df = af(4),
      hf = af(5),
      Pf = af(6),
      Gf = (nf.range, Af.range, of.range, Lf.range, df.range, hf.range, Pf.range, KC((XX => {
        XX.setDate(1), XX.setHours(0, 0, 0, 0)
      }), ((XX, RX) => {
        XX.setMonth(XX.getMonth() + RX)
      }), ((XX, RX) => RX.getMonth() - XX.getMonth() + 12 * (RX.getFullYear() - XX.getFullYear())), (XX => XX.getMonth()))),
      Nf = (Gf.range, KC((XX => {
        XX.setUTCDate(1), XX.setUTCHours(0, 0, 0, 0)
      }), ((XX, RX) => {
        XX.setUTCMonth(XX.getUTCMonth() + RX)
      }), ((XX, RX) => RX.getUTCMonth() - XX.getUTCMonth() + 12 * (RX.getUTCFullYear() - XX.getUTCFullYear())), (XX => XX.getUTCMonth()))),
      ef = (Nf.range, KC((XX => {
        XX.setMonth(0, 1), XX.setHours(0, 0, 0, 0)
      }), ((XX, RX) => {
        XX.setFullYear(XX.getFullYear() + RX)
      }), ((XX, RX) => RX.getFullYear() - XX.getFullYear()), (XX => XX.getFullYear())));
    ef.every = XX => isFinite(XX = Math.floor(XX)) && XX > 0 ? KC((RX => {
      RX.setFullYear(Math.floor(RX.getFullYear() / XX) * XX), RX.setMonth(0, 1), RX.setHours(0, 0, 0, 0)
    }), ((RX, CX) => {
      RX.setFullYear(RX.getFullYear() + CX * XX)
    })) : null;
    ef.range;
    const bf = KC((XX => {
      XX.setUTCMonth(0, 1), XX.setUTCHours(0, 0, 0, 0)
    }), ((XX, RX) => {
      XX.setUTCFullYear(XX.getUTCFullYear() + RX)
    }), ((XX, RX) => RX.getUTCFullYear() - XX.getUTCFullYear()), (XX => XX.getUTCFullYear()));
    bf.every = XX => isFinite(XX = Math.floor(XX)) && XX > 0 ? KC((RX => {
      RX.setUTCFullYear(Math.floor(RX.getUTCFullYear() / XX) * XX), RX.setUTCMonth(0, 1), RX.setUTCHours(0, 0, 0, 0)
    }), ((RX, CX) => {
      RX.setUTCFullYear(RX.getUTCFullYear() + CX * XX)
    })) : null;
    bf.range;

    function Qf(XX, RX, CX, fX, aX, nX) {
      const AX = [
        [lC, 1, VC],
        [lC, 5, 5e3],
        [lC, 15, 15e3],
        [lC, 30, 3e4],
        [nX, 1, MC],
        [nX, 5, 3e5],
        [nX, 15, 9e5],
        [nX, 30, 18e5],
        [aX, 1, UC],
        [aX, 3, 108e5],
        [aX, 6, 216e5],
        [aX, 12, 432e5],
        [fX, 1, FC],
        [fX, 2, 1728e5],
        [CX, 1, xC],
        [RX, 1, yC],
        [RX, 3, 7776e6],
        [XX, 1, kC]
      ];

      function oX(RX, CX, fX) {
        const aX = Math.abs(CX - RX) / fX,
          nX = GX((XX => {
            let [, , RX] = XX;
            return RX
          })).right(AX, aX);
        if (nX === AX.length) return XX.every(dX(RX / kC, CX / kC, fX));
        if (0 === nX) return qC.every(Math.max(dX(RX, CX, fX), 1));
        const [oX, iX] = AX[aX / AX[nX - 1][2] < AX[nX][2] / aX ? nX - 1 : nX];
        return oX.every(iX)
      }
      return [function(XX, RX, CX) {
        const fX = RX < XX;
        fX && ([XX, RX] = [RX, XX]);
        const aX = CX && "function" === typeof CX.range ? CX : oX(XX, RX, CX),
          nX = aX ? aX.range(XX, +RX + 1) : [];
        return fX ? nX.reverse() : nX
      }, oX]
    }
    const [Tf, uf] = Qf(bf, Nf, nf, OC, wC, DC), [jf, Sf] = Qf(ef, Gf, EC, HC, IC, YC);

    function zf(XX) {
      if (0 <= XX.y && XX.y < 100) {
        var RX = new Date(-1, XX.m, XX.d, XX.H, XX.M, XX.S, XX.L);
        return RX.setFullYear(XX.y), RX
      }
      return new Date(XX.y, XX.m, XX.d, XX.H, XX.M, XX.S, XX.L)
    }

    function Wf(XX) {
      if (0 <= XX.y && XX.y < 100) {
        var RX = new Date(Date.UTC(-1, XX.m, XX.d, XX.H, XX.M, XX.S, XX.L));
        return RX.setUTCFullYear(XX.y), RX
      }
      return new Date(Date.UTC(XX.y, XX.m, XX.d, XX.H, XX.M, XX.S, XX.L))
    }

    function Zf(XX, RX, CX) {
      return {
        y: XX,
        m: RX,
        d: CX,
        H: 0,
        M: 0,
        S: 0,
        L: 0
      }
    }
    var Jf, pf, Bf, Vf = {
        "-": "",
        _: " ",
        0: "0"
      },
      Mf = /^\s*\d+/,
      Uf = /^%/,
      Ff = /[\\^$*+?|[\]().{}]/g;

    function xf(XX, RX, CX) {
      var fX = XX < 0 ? "-" : "",
        aX = (fX ? -XX : XX) + "",
        nX = aX.length;
      return fX + (nX < CX ? new Array(CX - nX + 1).join(RX) + aX : aX)
    }

    function yf(XX) {
      return XX.replace(Ff, "\\$&")
    }

    function kf(XX) {
      return new RegExp("^(?:" + XX.map(yf).join("|") + ")", "i")
    }

    function mf(XX) {
      return new Map(XX.map(((XX, RX) => [XX.toLowerCase(), RX])))
    }

    function vf(XX, RX, CX) {
      var fX = Mf.exec(RX.slice(CX, CX + 1));
      return fX ? (XX.w = +fX[0], CX + fX[0].length) : -1
    }

    function Kf(XX, RX, CX) {
      var fX = Mf.exec(RX.slice(CX, CX + 1));
      return fX ? (XX.u = +fX[0], CX + fX[0].length) : -1
    }

    function qf(XX, RX, CX) {
      var fX = Mf.exec(RX.slice(CX, CX + 2));
      return fX ? (XX.U = +fX[0], CX + fX[0].length) : -1
    }

    function lf(XX, RX, CX) {
      var fX = Mf.exec(RX.slice(CX, CX + 2));
      return fX ? (XX.V = +fX[0], CX + fX[0].length) : -1
    }

    function Yf(XX, RX, CX) {
      var fX = Mf.exec(RX.slice(CX, CX + 2));
      return fX ? (XX.W = +fX[0], CX + fX[0].length) : -1
    }

    function Df(XX, RX, CX) {
      var fX = Mf.exec(RX.slice(CX, CX + 4));
      return fX ? (XX.y = +fX[0], CX + fX[0].length) : -1
    }

    function If(XX, RX, CX) {
      var fX = Mf.exec(RX.slice(CX, CX + 2));
      return fX ? (XX.y = +fX[0] + (+fX[0] > 68 ? 1900 : 2e3), CX + fX[0].length) : -1
    }

    function wf(XX, RX, CX) {
      var fX = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(RX.slice(CX, CX + 6));
      return fX ? (XX.Z = fX[1] ? 0 : -(fX[2] + (fX[3] || "00")), CX + fX[0].length) : -1
    }

    function Hf(XX, RX, CX) {
      var fX = Mf.exec(RX.slice(CX, CX + 1));
      return fX ? (XX.q = 3 * fX[0] - 3, CX + fX[0].length) : -1
    }

    function sf(XX, RX, CX) {
      var fX = Mf.exec(RX.slice(CX, CX + 2));
      return fX ? (XX.m = fX[0] - 1, CX + fX[0].length) : -1
    }

    function Of(XX, RX, CX) {
      var fX = Mf.exec(RX.slice(CX, CX + 2));
      return fX ? (XX.d = +fX[0], CX + fX[0].length) : -1
    }

    function gf(XX, RX, CX) {
      var fX = Mf.exec(RX.slice(CX, CX + 3));
      return fX ? (XX.m = 0, XX.d = +fX[0], CX + fX[0].length) : -1
    }

    function Ef(XX, RX, CX) {
      var fX = Mf.exec(RX.slice(CX, CX + 2));
      return fX ? (XX.H = +fX[0], CX + fX[0].length) : -1
    }

    function tf(XX, RX, CX) {
      var fX = Mf.exec(RX.slice(CX, CX + 2));
      return fX ? (XX.M = +fX[0], CX + fX[0].length) : -1
    }

    function rf(XX, RX, CX) {
      var fX = Mf.exec(RX.slice(CX, CX + 2));
      return fX ? (XX.S = +fX[0], CX + fX[0].length) : -1
    }

    function Xa(XX, RX, CX) {
      var fX = Mf.exec(RX.slice(CX, CX + 3));
      return fX ? (XX.L = +fX[0], CX + fX[0].length) : -1
    }

    function Ra(XX, RX, CX) {
      var fX = Mf.exec(RX.slice(CX, CX + 6));
      return fX ? (XX.L = Math.floor(fX[0] / 1e3), CX + fX[0].length) : -1
    }

    function Ca(XX, RX, CX) {
      var fX = Uf.exec(RX.slice(CX, CX + 1));
      return fX ? CX + fX[0].length : -1
    }

    function fa(XX, RX, CX) {
      var fX = Mf.exec(RX.slice(CX));
      return fX ? (XX.Q = +fX[0], CX + fX[0].length) : -1
    }

    function aa(XX, RX, CX) {
      var fX = Mf.exec(RX.slice(CX));
      return fX ? (XX.s = +fX[0], CX + fX[0].length) : -1
    }

    function na(XX, RX) {
      return xf(XX.getDate(), RX, 2)
    }

    function Aa(XX, RX) {
      return xf(XX.getHours(), RX, 2)
    }

    function oa(XX, RX) {
      return xf(XX.getHours() % 12 || 12, RX, 2)
    }

    function ia(XX, RX) {
      return xf(1 + HC.count(ef(XX), XX), RX, 3)
    }

    function La(XX, RX) {
      return xf(XX.getMilliseconds(), RX, 3)
    }

    function ca(XX, RX) {
      return La(XX, RX) + "000"
    }

    function da(XX, RX) {
      return xf(XX.getMonth() + 1, RX, 2)
    }

    function ha(XX, RX) {
      return xf(XX.getMinutes(), RX, 2)
    }

    function Pa(XX, RX) {
      return xf(XX.getSeconds(), RX, 2)
    }

    function Ga(XX) {
      var RX = XX.getDay();
      return 0 === RX ? 7 : RX
    }

    function Na(XX, RX) {
      return xf(EC.count(ef(XX) - 1, XX), RX, 2)
    }

    function ea(XX) {
      var RX = XX.getDay();
      return RX >= 4 || 0 === RX ? Rf(XX) : Rf.ceil(XX)
    }

    function ba(XX, RX) {
      return XX = ea(XX), xf(Rf.count(ef(XX), XX) + (4 === ef(XX).getDay()), RX, 2)
    }

    function Qa(XX) {
      return XX.getDay()
    }

    function Ta(XX, RX) {
      return xf(tC.count(ef(XX) - 1, XX), RX, 2)
    }

    function ua(XX, RX) {
      return xf(XX.getFullYear() % 100, RX, 2)
    }

    function ja(XX, RX) {
      return xf((XX = ea(XX)).getFullYear() % 100, RX, 2)
    }

    function Sa(XX, RX) {
      return xf(XX.getFullYear() % 1e4, RX, 4)
    }

    function za(XX, RX) {
      var CX = XX.getDay();
      return xf((XX = CX >= 4 || 0 === CX ? Rf(XX) : Rf.ceil(XX)).getFullYear() % 1e4, RX, 4)
    }

    function Wa(XX) {
      var RX = XX.getTimezoneOffset();
      return (RX > 0 ? "-" : (RX *= -1, "+")) + xf(RX / 60 | 0, "0", 2) + xf(RX % 60, "0", 2)
    }

    function Za(XX, RX) {
      return xf(XX.getUTCDate(), RX, 2)
    }

    function Ja(XX, RX) {
      return xf(XX.getUTCHours(), RX, 2)
    }

    function pa(XX, RX) {
      return xf(XX.getUTCHours() % 12 || 12, RX, 2)
    }

    function Ba(XX, RX) {
      return xf(1 + sC.count(bf(XX), XX), RX, 3)
    }

    function Va(XX, RX) {
      return xf(XX.getUTCMilliseconds(), RX, 3)
    }

    function Ma(XX, RX) {
      return Va(XX, RX) + "000"
    }

    function Ua(XX, RX) {
      return xf(XX.getUTCMonth() + 1, RX, 2)
    }

    function Fa(XX, RX) {
      return xf(XX.getUTCMinutes(), RX, 2)
    }

    function xa(XX, RX) {
      return xf(XX.getUTCSeconds(), RX, 2)
    }

    function ya(XX) {
      var RX = XX.getUTCDay();
      return 0 === RX ? 7 : RX
    }

    function ka(XX, RX) {
      return xf(nf.count(bf(XX) - 1, XX), RX, 2)
    }

    function ma(XX) {
      var RX = XX.getUTCDay();
      return RX >= 4 || 0 === RX ? df(XX) : df.ceil(XX)
    }

    function va(XX, RX) {
      return XX = ma(XX), xf(df.count(bf(XX), XX) + (4 === bf(XX).getUTCDay()), RX, 2)
    }

    function Ka(XX) {
      return XX.getUTCDay()
    }

    function qa(XX, RX) {
      return xf(Af.count(bf(XX) - 1, XX), RX, 2)
    }

    function la(XX, RX) {
      return xf(XX.getUTCFullYear() % 100, RX, 2)
    }

    function Ya(XX, RX) {
      return xf((XX = ma(XX)).getUTCFullYear() % 100, RX, 2)
    }

    function Da(XX, RX) {
      return xf(XX.getUTCFullYear() % 1e4, RX, 4)
    }

    function Ia(XX, RX) {
      var CX = XX.getUTCDay();
      return xf((XX = CX >= 4 || 0 === CX ? df(XX) : df.ceil(XX)).getUTCFullYear() % 1e4, RX, 4)
    }

    function wa() {
      return "+0000"
    }

    function Ha() {
      return "%"
    }

    function sa(XX) {
      return +XX
    }

    function Oa(XX) {
      return Math.floor(+XX / 1e3)
    }

    function ga(XX) {
      return new Date(XX)
    }

    function Ea(XX) {
      return XX instanceof Date ? +XX : +new Date(+XX)
    }

    function ta(XX, RX, CX, fX, aX, nX, AX, oX, iX, LX) {
      var cX = pR(),
        dX = cX.invert,
        hX = cX.domain,
        PX = LX(".%L"),
        GX = LX(":%S"),
        NX = LX("%I:%M"),
        eX = LX("%I %p"),
        bX = LX("%a %d"),
        QX = LX("%b %d"),
        TX = LX("%B"),
        uX = LX("%Y");

      function jX(XX) {
        return (iX(XX) < XX ? PX : oX(XX) < XX ? GX : AX(XX) < XX ? NX : nX(XX) < XX ? eX : fX(XX) < XX ? aX(XX) < XX ? bX : QX : CX(XX) < XX ? TX : uX)(XX)
      }
      return cX.invert = function(XX) {
        return new Date(dX(XX))
      }, cX.domain = function(XX) {
        return arguments.length ? hX(Array.from(XX, Ea)) : hX().map(ga)
      }, cX.ticks = function(RX) {
        var CX = hX();
        return XX(CX[0], CX[CX.length - 1], null == RX ? 10 : RX)
      }, cX.tickFormat = function(XX, RX) {
        return null == RX ? jX : LX(RX)
      }, cX.nice = function(XX) {
        var CX = hX();
        return XX && "function" === typeof XX.range || (XX = RX(CX[0], CX[CX.length - 1], null == XX ? 10 : XX)), XX ? hX(gR(CX, XX)) : cX
      }, cX.copy = function() {
        return ZR(cX, ta(XX, RX, CX, fX, aX, nX, AX, oX, iX, LX))
      }, cX
    }

    function ra() {
      return VR.f.apply(ta(jf, Sf, ef, Gf, EC, HC, IC, YC, lC, pf).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments)
    }

    function Xn() {
      return VR.f.apply(ta(Tf, uf, bf, Nf, nf, sC, wC, DC, lC, Bf).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]), arguments)
    }

    function Rn() {
      var XX, RX, CX, fX, aX, nX = 0,
        AX = 1,
        oX = jR,
        iX = !1;

      function LX(RX) {
        return null == RX || isNaN(RX = +RX) ? aX : oX(0 === CX ? .5 : (RX = (fX(RX) - XX) * CX, iX ? Math.max(0, Math.min(1, RX)) : RX))
      }

      function cX(XX) {
        return function(RX) {
          var CX, fX;
          return arguments.length ? ([CX, fX] = RX, oX = XX(CX, fX), LX) : [oX(0), oX(1)]
        }
      }
      return LX.domain = function(aX) {
          return arguments.length ? ([nX, AX] = aX, XX = fX(nX = +nX), RX = fX(AX = +AX), CX = XX === RX ? 0 : 1 / (RX - XX), LX) : [nX, AX]
        }, LX.clamp = function(XX) {
          return arguments.length ? (iX = !!XX, LX) : iX
        }, LX.interpolator = function(XX) {
          return arguments.length ? (oX = XX, LX) : oX
        }, LX.range = cX(bR), LX.rangeRound = cX(QR), LX.unknown = function(XX) {
          return arguments.length ? (aX = XX, LX) : aX
        },
        function(aX) {
          return fX = aX, XX = aX(nX), RX = aX(AX), CX = XX === RX ? 0 : 1 / (RX - XX), LX
        }
    }

    function Cn(XX, RX) {
      return RX.domain(XX.domain()).interpolator(XX.interpolator()).clamp(XX.clamp()).unknown(XX.unknown())
    }

    function fn() {
      var XX = HR(Rn()(jR));
      return XX.copy = function() {
        return Cn(XX, fn())
      }, VR.b.apply(XX, arguments)
    }

    function an() {
      var XX = fC(Rn()).domain([1, 10]);
      return XX.copy = function() {
        return Cn(XX, an()).base(XX.base())
      }, VR.b.apply(XX, arguments)
    }

    function nn() {
      var XX = oC(Rn());
      return XX.copy = function() {
        return Cn(XX, nn()).constant(XX.constant())
      }, VR.b.apply(XX, arguments)
    }

    function An() {
      var XX = PC(Rn());
      return XX.copy = function() {
        return Cn(XX, An()).exponent(XX.exponent())
      }, VR.b.apply(XX, arguments)
    }

    function Ln() {
      return An.apply(null, arguments).exponent(.5)
    }

    function cn() {
      var XX = [],
        RX = jR;

      function CX(CX) {
        if (null != CX && !isNaN(CX = +CX)) return RX((TX(XX, CX, 1) - 1) / (XX.length - 1))
      }
      return CX.domain = function(RX) {
        if (!arguments.length) return XX.slice();
        XX = [];
        for (let CX of RX) null == CX || isNaN(CX = +CX) || XX.push(CX);
        return XX.sort(hX), CX
      }, CX.interpolator = function(XX) {
        return arguments.length ? (RX = XX, CX) : RX
      }, CX.range = function() {
        return XX.map(((CX, fX) => RX(fX / (XX.length - 1))))
      }, CX.quantiles = function(RX) {
        return Array.from({
          length: RX + 1
        }, ((CX, fX) => WC(XX, fX / RX)))
      }, CX.copy = function() {
        return cn(RX).domain(XX)
      }, VR.b.apply(CX, arguments)
    }

    function dn() {
      var XX, RX, CX, fX, aX, nX, AX, oX = 0,
        iX = .5,
        LX = 1,
        cX = 1,
        dX = jR,
        hX = !1;

      function PX(XX) {
        return isNaN(XX = +XX) ? AX : (XX = .5 + ((XX = +nX(XX)) - RX) * (cX * XX < cX * RX ? fX : aX), dX(hX ? Math.max(0, Math.min(1, XX)) : XX))
      }

      function GX(XX) {
        return function(RX) {
          var CX, fX, aX;
          return arguments.length ? ([CX, fX, aX] = RX, dX = function(XX, RX) {
            void 0 === RX && (RX = XX, XX = bR);
            for (var CX = 0, fX = RX.length - 1, aX = RX[0], nX = new Array(fX < 0 ? 0 : fX); CX < fX;) nX[CX] = XX(aX, aX = RX[++CX]);
            return function(XX) {
              var RX = Math.max(0, Math.min(fX - 1, Math.floor(XX *= fX)));
              return nX[RX](XX - RX)
            }
          }(XX, [CX, fX, aX]), PX) : [dX(0), dX(.5), dX(1)]
        }
      }
      return PX.domain = function(AX) {
          return arguments.length ? ([oX, iX, LX] = AX, XX = nX(oX = +oX), RX = nX(iX = +iX), CX = nX(LX = +LX), fX = XX === RX ? 0 : .5 / (RX - XX), aX = RX === CX ? 0 : .5 / (CX - RX), cX = RX < XX ? -1 : 1, PX) : [oX, iX, LX]
        }, PX.clamp = function(XX) {
          return arguments.length ? (hX = !!XX, PX) : hX
        }, PX.interpolator = function(XX) {
          return arguments.length ? (dX = XX, PX) : dX
        }, PX.range = GX(bR), PX.rangeRound = GX(QR), PX.unknown = function(XX) {
          return arguments.length ? (AX = XX, PX) : AX
        },
        function(AX) {
          return nX = AX, XX = AX(oX), RX = AX(iX), CX = AX(LX), fX = XX === RX ? 0 : .5 / (RX - XX), aX = RX === CX ? 0 : .5 / (CX - RX), cX = RX < XX ? -1 : 1, PX
        }
    }

    function hn() {
      var XX = HR(dn()(jR));
      return XX.copy = function() {
        return Cn(XX, hn())
      }, VR.b.apply(XX, arguments)
    }

    function Pn() {
      var XX = fC(dn()).domain([.1, 1, 10]);
      return XX.copy = function() {
        return Cn(XX, Pn()).base(XX.base())
      }, VR.b.apply(XX, arguments)
    }

    function Gn() {
      var XX = oC(dn());
      return XX.copy = function() {
        return Cn(XX, Gn()).constant(XX.constant())
      }, VR.b.apply(XX, arguments)
    }

    function Nn() {
      var XX = PC(dn());
      return XX.copy = function() {
        return Cn(XX, Nn()).exponent(XX.exponent())
      }, VR.b.apply(XX, arguments)
    }

    function en() {
      return Nn.apply(null, arguments).exponent(.5)
    }

    function bn(XX, RX) {
      if ((aX = XX.length) > 1)
        for (var CX, fX, aX, nX = 1, AX = XX[RX[0]], oX = AX.length; nX < aX; ++nX)
          for (fX = AX, AX = XX[RX[nX]], CX = 0; CX < oX; ++CX) AX[CX][1] += AX[CX][0] = isNaN(fX[CX][1]) ? fX[CX][0] : fX[CX][1]
    }! function(XX) {
      Jf = function(XX) {
        var RX = XX.dateTime,
          CX = XX.date,
          fX = XX.time,
          aX = XX.periods,
          nX = XX.days,
          AX = XX.shortDays,
          oX = XX.months,
          iX = XX.shortMonths,
          LX = kf(aX),
          cX = mf(aX),
          dX = kf(nX),
          hX = mf(nX),
          PX = kf(AX),
          GX = mf(AX),
          NX = kf(oX),
          eX = mf(oX),
          bX = kf(iX),
          QX = mf(iX),
          TX = {
            a: function(XX) {
              return AX[XX.getDay()]
            },
            A: function(XX) {
              return nX[XX.getDay()]
            },
            b: function(XX) {
              return iX[XX.getMonth()]
            },
            B: function(XX) {
              return oX[XX.getMonth()]
            },
            c: null,
            d: na,
            e: na,
            f: ca,
            g: ja,
            G: za,
            H: Aa,
            I: oa,
            j: ia,
            L: La,
            m: da,
            M: ha,
            p: function(XX) {
              return aX[+(XX.getHours() >= 12)]
            },
            q: function(XX) {
              return 1 + ~~(XX.getMonth() / 3)
            },
            Q: sa,
            s: Oa,
            S: Pa,
            u: Ga,
            U: Na,
            V: ba,
            w: Qa,
            W: Ta,
            x: null,
            X: null,
            y: ua,
            Y: Sa,
            Z: Wa,
            "%": Ha
          },
          uX = {
            a: function(XX) {
              return AX[XX.getUTCDay()]
            },
            A: function(XX) {
              return nX[XX.getUTCDay()]
            },
            b: function(XX) {
              return iX[XX.getUTCMonth()]
            },
            B: function(XX) {
              return oX[XX.getUTCMonth()]
            },
            c: null,
            d: Za,
            e: Za,
            f: Ma,
            g: Ya,
            G: Ia,
            H: Ja,
            I: pa,
            j: Ba,
            L: Va,
            m: Ua,
            M: Fa,
            p: function(XX) {
              return aX[+(XX.getUTCHours() >= 12)]
            },
            q: function(XX) {
              return 1 + ~~(XX.getUTCMonth() / 3)
            },
            Q: sa,
            s: Oa,
            S: xa,
            u: ya,
            U: ka,
            V: va,
            w: Ka,
            W: qa,
            x: null,
            X: null,
            y: la,
            Y: Da,
            Z: wa,
            "%": Ha
          },
          jX = {
            a: function(XX, RX, CX) {
              var fX = PX.exec(RX.slice(CX));
              return fX ? (XX.w = GX.get(fX[0].toLowerCase()), CX + fX[0].length) : -1
            },
            A: function(XX, RX, CX) {
              var fX = dX.exec(RX.slice(CX));
              return fX ? (XX.w = hX.get(fX[0].toLowerCase()), CX + fX[0].length) : -1
            },
            b: function(XX, RX, CX) {
              var fX = bX.exec(RX.slice(CX));
              return fX ? (XX.m = QX.get(fX[0].toLowerCase()), CX + fX[0].length) : -1
            },
            B: function(XX, RX, CX) {
              var fX = NX.exec(RX.slice(CX));
              return fX ? (XX.m = eX.get(fX[0].toLowerCase()), CX + fX[0].length) : -1
            },
            c: function(XX, CX, fX) {
              return WX(XX, RX, CX, fX)
            },
            d: Of,
            e: Of,
            f: Ra,
            g: If,
            G: Df,
            H: Ef,
            I: Ef,
            j: gf,
            L: Xa,
            m: sf,
            M: tf,
            p: function(XX, RX, CX) {
              var fX = LX.exec(RX.slice(CX));
              return fX ? (XX.p = cX.get(fX[0].toLowerCase()), CX + fX[0].length) : -1
            },
            q: Hf,
            Q: fa,
            s: aa,
            S: rf,
            u: Kf,
            U: qf,
            V: lf,
            w: vf,
            W: Yf,
            x: function(XX, RX, fX) {
              return WX(XX, CX, RX, fX)
            },
            X: function(XX, RX, CX) {
              return WX(XX, fX, RX, CX)
            },
            y: If,
            Y: Df,
            Z: wf,
            "%": Ca
          };

        function SX(XX, RX) {
          return function(CX) {
            var fX, aX, nX, AX = [],
              oX = -1,
              iX = 0,
              LX = XX.length;
            for (CX instanceof Date || (CX = new Date(+CX)); ++oX < LX;) 37 === XX.charCodeAt(oX) && (AX.push(XX.slice(iX, oX)), null != (aX = Vf[fX = XX.charAt(++oX)]) ? fX = XX.charAt(++oX) : aX = "e" === fX ? " " : "0", (nX = RX[fX]) && (fX = nX(CX, aX)), AX.push(fX), iX = oX + 1);
            return AX.push(XX.slice(iX, oX)), AX.join("")
          }
        }

        function zX(XX, RX) {
          return function(CX) {
            var fX, aX, nX = Zf(1900, void 0, 1);
            if (WX(nX, XX, CX += "", 0) != CX.length) return null;
            if ("Q" in nX) return new Date(nX.Q);
            if ("s" in nX) return new Date(1e3 * nX.s + ("L" in nX ? nX.L : 0));
            if (RX && !("Z" in nX) && (nX.Z = 0), "p" in nX && (nX.H = nX.H % 12 + 12 * nX.p), void 0 === nX.m && (nX.m = "q" in nX ? nX.q : 0), "V" in nX) {
              if (nX.V < 1 || nX.V > 53) return null;
              "w" in nX || (nX.w = 1), "Z" in nX ? (aX = (fX = Wf(Zf(nX.y, 0, 1))).getUTCDay(), fX = aX > 4 || 0 === aX ? Af.ceil(fX) : Af(fX), fX = sC.offset(fX, 7 * (nX.V - 1)), nX.y = fX.getUTCFullYear(), nX.m = fX.getUTCMonth(), nX.d = fX.getUTCDate() + (nX.w + 6) % 7) : (aX = (fX = zf(Zf(nX.y, 0, 1))).getDay(), fX = aX > 4 || 0 === aX ? tC.ceil(fX) : tC(fX), fX = HC.offset(fX, 7 * (nX.V - 1)), nX.y = fX.getFullYear(), nX.m = fX.getMonth(), nX.d = fX.getDate() + (nX.w + 6) % 7)
            } else("W" in nX || "U" in nX) && ("w" in nX || (nX.w = "u" in nX ? nX.u % 7 : "W" in nX ? 1 : 0), aX = "Z" in nX ? Wf(Zf(nX.y, 0, 1)).getUTCDay() : zf(Zf(nX.y, 0, 1)).getDay(), nX.m = 0, nX.d = "W" in nX ? (nX.w + 6) % 7 + 7 * nX.W - (aX + 5) % 7 : nX.w + 7 * nX.U - (aX + 6) % 7);
            return "Z" in nX ? (nX.H += nX.Z / 100 | 0, nX.M += nX.Z % 100, Wf(nX)) : zf(nX)
          }
        }

        function WX(XX, RX, CX, fX) {
          for (var aX, nX, AX = 0, oX = RX.length, iX = CX.length; AX < oX;) {
            if (fX >= iX) return -1;
            if (37 === (aX = RX.charCodeAt(AX++))) {
              if (aX = RX.charAt(AX++), !(nX = jX[aX in Vf ? RX.charAt(AX++) : aX]) || (fX = nX(XX, CX, fX)) < 0) return -1
            } else if (aX != CX.charCodeAt(fX++)) return -1
          }
          return fX
        }
        return TX.x = SX(CX, TX), TX.X = SX(fX, TX), TX.c = SX(RX, TX), uX.x = SX(CX, uX), uX.X = SX(fX, uX), uX.c = SX(RX, uX), {
          format: function(XX) {
            var RX = SX(XX += "", TX);
            return RX.toString = function() {
              return XX
            }, RX
          },
          parse: function(XX) {
            var RX = zX(XX += "", !1);
            return RX.toString = function() {
              return XX
            }, RX
          },
          utcFormat: function(XX) {
            var RX = SX(XX += "", uX);
            return RX.toString = function() {
              return XX
            }, RX
          },
          utcParse: function(XX) {
            var RX = zX(XX += "", !0);
            return RX.toString = function() {
              return XX
            }, RX
          }
        }
      }(XX), pf = Jf.format, Jf.parse, Bf = Jf.utcFormat, Jf.utcParse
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
    var Qn = CX(7131),
      Tn = CX(7011);

    function un(XX) {
      for (var RX = XX.length, CX = new Array(RX); --RX >= 0;) CX[RX] = RX;
      return CX
    }

    function jn(XX, RX) {
      return XX[RX]
    }

    function Sn(XX) {
      const RX = [];
      return RX.key = XX, RX
    }
    var zn = CX(7067),
      Wn = CX.n(zn),
      Zn = CX(7086),
      Jn = CX.n(Zn),
      pn = CX(6317),
      Bn = CX.n(pn),
      Vn = CX(6168),
      Mn = CX.n(Vn),
      Un = CX(6087),
      Fn = CX.n(Un),
      xn = CX(6110),
      yn = CX.n(xn),
      kn = CX(7098),
      mn = CX.n(kn),
      vn = CX(6096),
      Kn = CX.n(vn),
      qn = CX(6968),
      Yn = CX.n(qn),
      Dn = CX(7109),
      In = CX.n(Dn),
      wn = CX(6415),
      Hn = CX.n(wn),
      sn = CX(7114),
      On = CX.n(sn);

    function gn(XX) {
      return function(XX) {
        if (Array.isArray(XX)) return En(XX)
      }(XX) || function(XX) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(XX)) return Array.from(XX)
      }(XX) || function(XX, RX) {
        if (!XX) return;
        if ("string" === typeof XX) return En(XX, RX);
        var CX = Object.prototype.toString.call(XX).slice(8, -1);
        "Object" === CX && XX.constructor && (CX = XX.constructor.name);
        if ("Map" === CX || "Set" === CX) return Array.from(XX);
        if ("Arguments" === CX || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(CX)) return En(XX, RX)
      }(XX) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function En(XX, RX) {
      (null == RX || RX > XX.length) && (RX = XX.length);
      for (var CX = 0, fX = new Array(RX); CX < RX; CX++) fX[CX] = XX[CX];
      return fX
    }
    var tn = function(XX) {
        return XX
      },
      rn = {
        "@@functional/placeholder": !0
      },
      XA = function(XX) {
        return XX === rn
      },
      RA = function(XX) {
        return function RX() {
          return 0 === arguments.length || 1 === arguments.length && XA(arguments.length <= 0 ? void 0 : arguments[0]) ? RX : XX.apply(void 0, arguments)
        }
      },
      CA = function XX(RX, CX) {
        return 1 === RX ? CX : RA((function() {
          for (var fX = arguments.length, aX = new Array(fX), nX = 0; nX < fX; nX++) aX[nX] = arguments[nX];
          var AX = aX.filter((function(XX) {
            return XX !== rn
          })).length;
          return AX >= RX ? CX.apply(void 0, aX) : XX(RX - AX, RA((function() {
            for (var XX = arguments.length, RX = new Array(XX), fX = 0; fX < XX; fX++) RX[fX] = arguments[fX];
            var nX = aX.map((function(XX) {
              return XA(XX) ? RX.shift() : XX
            }));
            return CX.apply(void 0, gn(nX).concat(RX))
          })))
        }))
      },
      fA = function(XX) {
        return CA(XX.length, XX)
      },
      aA = function(XX, RX) {
        for (var CX = [], fX = XX; fX < RX; ++fX) CX[fX - XX] = fX;
        return CX
      },
      nA = fA((function(XX, RX) {
        return Array.isArray(RX) ? RX.map(XX) : Object.keys(RX).map((function(XX) {
          return RX[XX]
        })).map(XX)
      })),
      AA = function() {
        for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
        if (!RX.length) return tn;
        var fX = RX.reverse(),
          aX = fX[0],
          nX = fX.slice(1);
        return function() {
          return nX.reduce((function(XX, RX) {
            return RX(XX)
          }), aX.apply(void 0, arguments))
        }
      },
      oA = function(XX) {
        return Array.isArray(XX) ? XX.reverse() : XX.split("").reverse.join("")
      },
      iA = function(XX) {
        var RX = null,
          CX = null;
        return function() {
          for (var fX = arguments.length, aX = new Array(fX), nX = 0; nX < fX; nX++) aX[nX] = arguments[nX];
          return RX && aX.every((function(XX, CX) {
            return XX === RX[CX]
          })) ? CX : (RX = aX, CX = XX.apply(void 0, aX))
        }
      };
    const LA = {
      rangeStep: function(XX, RX, CX) {
        for (var fX = new(On())(XX), aX = 0, nX = []; fX.lt(RX) && aX < 1e5;) nX.push(fX.toNumber()), fX = fX.add(CX), aX++;
        return nX
      },
      getDigitCount: function(XX) {
        return 0 === XX ? 1 : Math.floor(new(On())(XX).abs().log(10).toNumber()) + 1
      },
      interpolateNumber: fA((function(XX, RX, CX) {
        var fX = +XX;
        return fX + CX * (+RX - fX)
      })),
      uninterpolateNumber: fA((function(XX, RX, CX) {
        var fX = RX - +XX;
        return (CX - XX) / (fX = fX || 1 / 0)
      })),
      uninterpolateTruncation: fA((function(XX, RX, CX) {
        var fX = RX - +XX;
        return fX = fX || 1 / 0, Math.max(0, Math.min(1, (CX - XX) / fX))
      }))
    };

    function cA(XX) {
      return function(XX) {
        if (Array.isArray(XX)) return PA(XX)
      }(XX) || function(XX) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(XX)) return Array.from(XX)
      }(XX) || hA(XX) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function dA(XX, RX) {
      return function(XX) {
        if (Array.isArray(XX)) return XX
      }(XX) || function(XX, RX) {
        if ("undefined" === typeof Symbol || !(Symbol.iterator in Object(XX))) return;
        var CX = [],
          fX = !0,
          aX = !1,
          nX = void 0;
        try {
          for (var AX, oX = XX[Symbol.iterator](); !(fX = (AX = oX.next()).done) && (CX.push(AX.value), !RX || CX.length !== RX); fX = !0);
        } catch (iX) {
          aX = !0, nX = iX
        } finally {
          try {
            fX || null == oX.return || oX.return()
          } finally {
            if (aX) throw nX
          }
        }
        return CX
      }(XX, RX) || hA(XX, RX) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function hA(XX, RX) {
      if (XX) {
        if ("string" === typeof XX) return PA(XX, RX);
        var CX = Object.prototype.toString.call(XX).slice(8, -1);
        return "Object" === CX && XX.constructor && (CX = XX.constructor.name), "Map" === CX || "Set" === CX ? Array.from(XX) : "Arguments" === CX || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(CX) ? PA(XX, RX) : void 0
      }
    }

    function PA(XX, RX) {
      (null == RX || RX > XX.length) && (RX = XX.length);
      for (var CX = 0, fX = new Array(RX); CX < RX; CX++) fX[CX] = XX[CX];
      return fX
    }

    function GA(XX) {
      var RX = dA(XX, 2),
        CX = RX[0],
        fX = RX[1],
        aX = CX,
        nX = fX;
      return CX > fX && (aX = fX, nX = CX), [aX, nX]
    }

    function NA(XX, RX, CX) {
      if (XX.lte(0)) return new(On())(0);
      var fX = LA.getDigitCount(XX.toNumber()),
        aX = new(On())(10).pow(fX),
        nX = XX.div(aX),
        AX = 1 !== fX ? .05 : .1,
        oX = new(On())(Math.ceil(nX.div(AX).toNumber())).add(CX).mul(AX).mul(aX);
      return RX ? oX : new(On())(Math.ceil(oX))
    }

    function eA(XX, RX, CX) {
      var fX = 1,
        aX = new(On())(XX);
      if (!aX.isint() && CX) {
        var nX = Math.abs(XX);
        nX < 1 ? (fX = new(On())(10).pow(LA.getDigitCount(XX) - 1), aX = new(On())(Math.floor(aX.div(fX).toNumber())).mul(fX)) : nX > 1 && (aX = new(On())(Math.floor(XX)))
      } else 0 === XX ? aX = new(On())(Math.floor((RX - 1) / 2)) : CX || (aX = new(On())(Math.floor(XX)));
      var AX = Math.floor((RX - 1) / 2);
      return AA(nA((function(XX) {
        return aX.add(new(On())(XX - AX).mul(fX)).toNumber()
      })), aA)(0, RX)
    }

    function bA(XX, RX, CX, fX) {
      var aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      if (!Number.isFinite((RX - XX) / (CX - 1))) return {
        step: new(On())(0),
        tickMin: new(On())(0),
        tickMax: new(On())(0)
      };
      var nX, AX = NA(new(On())(RX).sub(XX).div(CX - 1), fX, aX);
      nX = XX <= 0 && RX >= 0 ? new(On())(0) : (nX = new(On())(XX).add(RX).div(2)).sub(new(On())(nX).mod(AX));
      var oX = Math.ceil(nX.sub(XX).div(AX).toNumber()),
        iX = Math.ceil(new(On())(RX).sub(nX).div(AX).toNumber()),
        LX = oX + iX + 1;
      return LX > CX ? bA(XX, RX, CX, fX, aX + 1) : (LX < CX && (iX = RX > 0 ? iX + (CX - LX) : iX, oX = RX > 0 ? oX : oX + (CX - LX)), {
        step: AX,
        tickMin: nX.sub(new(On())(oX).mul(AX)),
        tickMax: nX.add(new(On())(iX).mul(AX))
      })
    }
    var QA = iA((function(XX) {
        var RX = dA(XX, 2),
          CX = RX[0],
          fX = RX[1],
          aX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          nX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          AX = Math.max(aX, 2),
          oX = dA(GA([CX, fX]), 2),
          iX = oX[0],
          LX = oX[1];
        if (iX === -1 / 0 || LX === 1 / 0) {
          var cX = LX === 1 / 0 ? [iX].concat(cA(aA(0, aX - 1).map((function() {
            return 1 / 0
          })))) : [].concat(cA(aA(0, aX - 1).map((function() {
            return -1 / 0
          }))), [LX]);
          return CX > fX ? oA(cX) : cX
        }
        if (iX === LX) return eA(iX, aX, nX);
        var dX = bA(iX, LX, AX, nX),
          hX = dX.step,
          PX = dX.tickMin,
          GX = dX.tickMax,
          NX = LA.rangeStep(PX, GX.add(new(On())(.1).mul(hX)), hX);
        return CX > fX ? oA(NX) : NX
      })),
      TA = (iA((function(XX) {
        var RX = dA(XX, 2),
          CX = RX[0],
          fX = RX[1],
          aX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          nX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          AX = Math.max(aX, 2),
          oX = dA(GA([CX, fX]), 2),
          iX = oX[0],
          LX = oX[1];
        if (iX === -1 / 0 || LX === 1 / 0) return [CX, fX];
        if (iX === LX) return eA(iX, aX, nX);
        var cX = NA(new(On())(LX).sub(iX).div(AX - 1), nX, 0),
          dX = AA(nA((function(XX) {
            return new(On())(iX).add(new(On())(XX).mul(cX)).toNumber()
          })), aA)(0, AX).filter((function(XX) {
            return XX >= iX && XX <= LX
          }));
        return CX > fX ? oA(dX) : dX
      })), iA((function(XX, RX) {
        var CX = dA(XX, 2),
          fX = CX[0],
          aX = CX[1],
          nX = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          AX = dA(GA([fX, aX]), 2),
          oX = AX[0],
          iX = AX[1];
        if (oX === -1 / 0 || iX === 1 / 0) return [fX, aX];
        if (oX === iX) return [oX];
        var LX = Math.max(RX, 2),
          cX = NA(new(On())(iX).sub(oX).div(LX - 1), nX, 0),
          dX = [].concat(cA(LA.rangeStep(new(On())(oX), new(On())(iX).sub(new(On())(.99).mul(cX)), cX)), [iX]);
        return fX > aX ? oA(dX) : dX
      }))),
      uA = CX(7117),
      jA = CX(6082),
      SA = CX(6327),
      zA = CX(7122);

    function WA(XX) {
      return WA = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, WA(XX)
    }

    function ZA(XX) {
      return function(XX) {
        if (Array.isArray(XX)) return JA(XX)
      }(XX) || function(XX) {
        if ("undefined" !== typeof Symbol && null != XX[Symbol.iterator] || null != XX["@@iterator"]) return Array.from(XX)
      }(XX) || function(XX, RX) {
        if (!XX) return;
        if ("string" === typeof XX) return JA(XX, RX);
        var CX = Object.prototype.toString.call(XX).slice(8, -1);
        "Object" === CX && XX.constructor && (CX = XX.constructor.name);
        if ("Map" === CX || "Set" === CX) return Array.from(XX);
        if ("Arguments" === CX || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(CX)) return JA(XX, RX)
      }(XX) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function JA(XX, RX) {
      (null == RX || RX > XX.length) && (RX = XX.length);
      for (var CX = 0, fX = new Array(RX); CX < RX; CX++) fX[CX] = XX[CX];
      return fX
    }

    function pA(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function BA(XX) {
      for (var RX = 1; RX < arguments.length; RX++) {
        var CX = null != arguments[RX] ? arguments[RX] : {};
        RX % 2 ? pA(Object(CX), !0).forEach((function(RX) {
          VA(XX, RX, CX[RX])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : pA(Object(CX)).forEach((function(RX) {
          Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
        }))
      }
      return XX
    }

    function VA(XX, RX, CX) {
      return (RX = function(XX) {
        var RX = function(XX, RX) {
          if ("object" != WA(XX) || !XX) return XX;
          var CX = XX[Symbol.toPrimitive];
          if (void 0 !== CX) {
            var fX = CX.call(XX, RX || "default");
            if ("object" != WA(fX)) return fX;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === RX ? String : Number)(XX)
        }(XX, "string");
        return "symbol" == WA(RX) ? RX : RX + ""
      }(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }

    function MA(XX, RX, CX) {
      return Bn()(XX) || Bn()(RX) ? CX : (0, jA.z)(RX) ? yn()(XX, RX, CX) : Mn()(RX) ? RX(XX) : CX
    }

    function UA(XX, RX, CX, fX) {
      var aX = mn()(XX, (function(XX) {
        return MA(XX, RX)
      }));
      if ("number" === CX) {
        var nX = aX.filter((function(XX) {
          return (0, jA.B)(XX) || parseFloat(XX)
        }));
        return nX.length ? [Jn()(nX), Wn()(nX)] : [1 / 0, -1 / 0]
      }
      return (fX ? aX.filter((function(XX) {
        return !Bn()(XX)
      })) : aX).map((function(XX) {
        return (0, jA.z)(XX) || XX instanceof Date ? XX : ""
      }))
    }
    var FA = function(XX) {
        var RX, CX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          fX = arguments.length > 2 ? arguments[2] : void 0,
          aX = arguments.length > 3 ? arguments[3] : void 0,
          nX = -1,
          AX = null !== (RX = null === CX || void 0 === CX ? void 0 : CX.length) && void 0 !== RX ? RX : 0;
        if (AX <= 1) return 0;
        if (aX && "angleAxis" === aX.axisType && Math.abs(Math.abs(aX.range[1] - aX.range[0]) - 360) <= 1e-6)
          for (var oX = aX.range, iX = 0; iX < AX; iX++) {
            var LX = iX > 0 ? fX[iX - 1].coordinate : fX[AX - 1].coordinate,
              cX = fX[iX].coordinate,
              dX = iX >= AX - 1 ? fX[0].coordinate : fX[iX + 1].coordinate,
              hX = void 0;
            if ((0, jA.F)(cX - LX) !== (0, jA.F)(dX - cX)) {
              var PX = [];
              if ((0, jA.F)(dX - cX) === (0, jA.F)(oX[1] - oX[0])) {
                hX = dX;
                var GX = cX + oX[1] - oX[0];
                PX[0] = Math.min(GX, (GX + LX) / 2), PX[1] = Math.max(GX, (GX + LX) / 2)
              } else {
                hX = LX;
                var NX = dX + oX[1] - oX[0];
                PX[0] = Math.min(cX, (NX + cX) / 2), PX[1] = Math.max(cX, (NX + cX) / 2)
              }
              var eX = [Math.min(cX, (hX + cX) / 2), Math.max(cX, (hX + cX) / 2)];
              if (XX > eX[0] && XX <= eX[1] || XX >= PX[0] && XX <= PX[1]) {
                nX = fX[iX].index;
                break
              }
            } else {
              var bX = Math.min(LX, dX),
                QX = Math.max(LX, dX);
              if (XX > (bX + cX) / 2 && XX <= (QX + cX) / 2) {
                nX = fX[iX].index;
                break
              }
            }
          } else
            for (var TX = 0; TX < AX; TX++)
              if (0 === TX && XX <= (CX[TX].coordinate + CX[TX + 1].coordinate) / 2 || TX > 0 && TX < AX - 1 && XX > (CX[TX].coordinate + CX[TX - 1].coordinate) / 2 && XX <= (CX[TX].coordinate + CX[TX + 1].coordinate) / 2 || TX === AX - 1 && XX > (CX[TX].coordinate + CX[TX - 1].coordinate) / 2) {
                nX = CX[TX].index;
                break
              } return nX
      },
      xA = function(XX) {
        var RX, CX, fX = XX.type.displayName,
          aX = null !== (RX = XX.type) && void 0 !== RX && RX.defaultProps ? BA(BA({}, XX.type.defaultProps), XX.props) : XX.props,
          nX = aX.stroke,
          AX = aX.fill;
        switch (fX) {
          case "Line":
            CX = nX;
            break;
          case "Area":
          case "Radar":
            CX = nX && "none" !== nX ? nX : AX;
            break;
          default:
            CX = AX
        }
        return CX
      },
      yA = function(XX) {
        var RX = XX.barSize,
          CX = XX.totalSize,
          fX = XX.stackGroups,
          aX = void 0 === fX ? {} : fX;
        if (!aX) return {};
        for (var nX = {}, AX = Object.keys(aX), oX = 0, iX = AX.length; oX < iX; oX++)
          for (var LX = aX[AX[oX]].stackGroups, cX = Object.keys(LX), dX = 0, hX = cX.length; dX < hX; dX++) {
            var PX = LX[cX[dX]],
              GX = PX.items,
              NX = PX.cateAxisId,
              eX = GX.filter((function(XX) {
                return (0, SA.k)(XX.type).indexOf("Bar") >= 0
              }));
            if (eX && eX.length) {
              var bX = eX[0].type.defaultProps,
                QX = void 0 !== bX ? BA(BA({}, bX), eX[0].props) : eX[0].props,
                TX = QX.barSize,
                uX = QX[NX];
              nX[uX] || (nX[uX] = []);
              var jX = Bn()(TX) ? RX : TX;
              nX[uX].push({
                item: eX[0],
                stackList: eX.slice(1),
                barSize: Bn()(jX) ? void 0 : (0, jA.p)(jX, CX, 0)
              })
            }
          }
        return nX
      },
      kA = function(XX) {
        var RX = XX.barGap,
          CX = XX.barCategoryGap,
          fX = XX.bandSize,
          aX = XX.sizeList,
          nX = void 0 === aX ? [] : aX,
          AX = XX.maxBarSize,
          oX = nX.length;
        if (oX < 1) return null;
        var iX, LX = (0, jA.p)(RX, fX, 0, !0),
          cX = [];
        if (nX[0].barSize === +nX[0].barSize) {
          var dX = !1,
            hX = fX / oX,
            PX = nX.reduce((function(XX, RX) {
              return XX + RX.barSize || 0
            }), 0);
          (PX += (oX - 1) * LX) >= fX && (PX -= (oX - 1) * LX, LX = 0), PX >= fX && hX > 0 && (dX = !0, PX = oX * (hX *= .9));
          var GX = {
            offset: ((fX - PX) / 2 | 0) - LX,
            size: 0
          };
          iX = nX.reduce((function(XX, RX) {
            var CX = {
                item: RX.item,
                position: {
                  offset: GX.offset + GX.size + LX,
                  size: dX ? hX : RX.barSize
                }
              },
              fX = [].concat(ZA(XX), [CX]);
            return GX = fX[fX.length - 1].position, RX.stackList && RX.stackList.length && RX.stackList.forEach((function(XX) {
              fX.push({
                item: XX,
                position: GX
              })
            })), fX
          }), cX)
        } else {
          var NX = (0, jA.p)(CX, fX, 0, !0);
          fX - 2 * NX - (oX - 1) * LX <= 0 && (LX = 0);
          var eX = (fX - 2 * NX - (oX - 1) * LX) / oX;
          eX > 1 && (eX >>= 0);
          var bX = AX === +AX ? Math.min(eX, AX) : eX;
          iX = nX.reduce((function(XX, RX, CX) {
            var fX = [].concat(ZA(XX), [{
              item: RX.item,
              position: {
                offset: NX + (eX + LX) * CX + (eX - bX) / 2,
                size: bX
              }
            }]);
            return RX.stackList && RX.stackList.length && RX.stackList.forEach((function(XX) {
              fX.push({
                item: XX,
                position: fX[fX.length - 1].position
              })
            })), fX
          }), cX)
        }
        return iX
      },
      mA = function(XX, RX, CX, fX) {
        var aX = CX.children,
          nX = CX.width,
          AX = CX.margin,
          oX = nX - (AX.left || 0) - (AX.right || 0),
          iX = (0, zA.c)({
            children: aX,
            legendWidth: oX
          });
        if (iX) {
          var LX = fX || {},
            cX = LX.width,
            dX = LX.height,
            hX = iX.align,
            PX = iX.verticalAlign,
            GX = iX.layout;
          if (("vertical" === GX || "horizontal" === GX && "middle" === PX) && "center" !== hX && (0, jA.B)(XX[hX])) return BA(BA({}, XX), {}, VA({}, hX, XX[hX] + (cX || 0)));
          if (("horizontal" === GX || "vertical" === GX && "center" === hX) && "middle" !== PX && (0, jA.B)(XX[PX])) return BA(BA({}, XX), {}, VA({}, PX, XX[PX] + (dX || 0)))
        }
        return XX
      },
      vA = function(XX, RX, CX, fX, aX) {
        var nX = RX.props.children,
          AX = (0, SA.d)(nX, uA.b).filter((function(XX) {
            return function(XX, RX, CX) {
              return !!Bn()(RX) || ("horizontal" === XX ? "yAxis" === RX : "vertical" === XX || "x" === CX ? "xAxis" === RX : "y" !== CX || "yAxis" === RX)
            }(fX, aX, XX.props.direction)
          }));
        if (AX && AX.length) {
          var oX = AX.map((function(XX) {
            return XX.props.dataKey
          }));
          return XX.reduce((function(XX, RX) {
            var fX = MA(RX, CX);
            if (Bn()(fX)) return XX;
            var aX = Array.isArray(fX) ? [Jn()(fX), Wn()(fX)] : [fX, fX],
              nX = oX.reduce((function(XX, CX) {
                var fX = MA(RX, CX, 0),
                  nX = aX[0] - Math.abs(Array.isArray(fX) ? fX[0] : fX),
                  AX = aX[1] + Math.abs(Array.isArray(fX) ? fX[1] : fX);
                return [Math.min(nX, XX[0]), Math.max(AX, XX[1])]
              }), [1 / 0, -1 / 0]);
            return [Math.min(nX[0], XX[0]), Math.max(nX[1], XX[1])]
          }), [1 / 0, -1 / 0])
        }
        return null
      },
      KA = function(XX, RX, CX, fX, aX) {
        var nX = RX.map((function(RX) {
          return vA(XX, RX, CX, aX, fX)
        })).filter((function(XX) {
          return !Bn()(XX)
        }));
        return nX && nX.length ? nX.reduce((function(XX, RX) {
          return [Math.min(XX[0], RX[0]), Math.max(XX[1], RX[1])]
        }), [1 / 0, -1 / 0]) : null
      },
      qA = function(XX, RX, CX, fX, aX) {
        var nX = RX.map((function(RX) {
          var nX = RX.props.dataKey;
          return "number" === CX && nX && vA(XX, RX, nX, fX) || UA(XX, nX, CX, aX)
        }));
        if ("number" === CX) return nX.reduce((function(XX, RX) {
          return [Math.min(XX[0], RX[0]), Math.max(XX[1], RX[1])]
        }), [1 / 0, -1 / 0]);
        var AX = {};
        return nX.reduce((function(XX, RX) {
          for (var CX = 0, fX = RX.length; CX < fX; CX++) AX[RX[CX]] || (AX[RX[CX]] = !0, XX.push(RX[CX]));
          return XX
        }), [])
      },
      lA = function(XX, RX) {
        return "horizontal" === XX && "xAxis" === RX || "vertical" === XX && "yAxis" === RX || "centric" === XX && "angleAxis" === RX || "radial" === XX && "radiusAxis" === RX
      },
      YA = function(XX, RX, CX, fX) {
        if (fX) return XX.map((function(XX) {
          return XX.coordinate
        }));
        var aX, nX, AX = XX.map((function(XX) {
          return XX.coordinate === RX && (aX = !0), XX.coordinate === CX && (nX = !0), XX.coordinate
        }));
        return aX || AX.push(RX), nX || AX.push(CX), AX
      },
      DA = function(XX, RX, CX) {
        if (!XX) return null;
        var fX = XX.scale,
          aX = XX.duplicateDomain,
          nX = XX.type,
          AX = XX.range,
          oX = "scaleBand" === XX.realScaleType ? fX.bandwidth() / 2 : 2,
          iX = (RX || CX) && "category" === nX && fX.bandwidth ? fX.bandwidth() / oX : 0;
        return iX = "angleAxis" === XX.axisType && (null === AX || void 0 === AX ? void 0 : AX.length) >= 2 ? 2 * (0, jA.F)(AX[0] - AX[1]) * iX : iX, RX && (XX.ticks || XX.niceTicks) ? (XX.ticks || XX.niceTicks).map((function(XX) {
          var RX = aX ? aX.indexOf(XX) : XX;
          return {
            coordinate: fX(RX) + iX,
            value: XX,
            offset: iX
          }
        })).filter((function(XX) {
          return !Kn()(XX.coordinate)
        })) : XX.isCategorical && XX.categoricalDomain ? XX.categoricalDomain.map((function(XX, RX) {
          return {
            coordinate: fX(XX) + iX,
            value: XX,
            index: RX,
            offset: iX
          }
        })) : fX.ticks && !CX ? fX.ticks(XX.tickCount).map((function(XX) {
          return {
            coordinate: fX(XX) + iX,
            value: XX,
            offset: iX
          }
        })) : fX.domain().map((function(XX, RX) {
          return {
            coordinate: fX(XX) + iX,
            value: aX ? aX[XX] : XX,
            index: RX,
            offset: iX
          }
        }))
      },
      IA = new WeakMap,
      wA = function(XX, RX) {
        if ("function" !== typeof RX) return XX;
        IA.has(XX) || IA.set(XX, new WeakMap);
        var CX = IA.get(XX);
        if (CX.has(RX)) return CX.get(RX);
        var fX = function() {
          XX.apply(void 0, arguments), RX.apply(void 0, arguments)
        };
        return CX.set(RX, fX), fX
      },
      HA = function(XX, RX, CX) {
        var nX = XX.scale,
          AX = XX.type,
          oX = XX.layout,
          iX = XX.axisType;
        if ("auto" === nX) return "radial" === oX && "radiusAxis" === iX ? {
          scale: aX.c(),
          realScaleType: "band"
        } : "radial" === oX && "angleAxis" === iX ? {
          scale: sR(),
          realScaleType: "linear"
        } : "category" === AX && RX && (RX.indexOf("LineChart") >= 0 || RX.indexOf("AreaChart") >= 0 || RX.indexOf("ComposedChart") >= 0 && !CX) ? {
          scale: aX.d(),
          realScaleType: "point"
        } : "category" === AX ? {
          scale: aX.c(),
          realScaleType: "band"
        } : {
          scale: sR(),
          realScaleType: "linear"
        };
        if (Fn()(nX)) {
          var LX = "scale".concat(Yn()(nX));
          return {
            scale: (fX[LX] || aX.d)(),
            realScaleType: fX[LX] ? LX : "point"
          }
        }
        return Mn()(nX) ? {
          scale: nX
        } : {
          scale: aX.d(),
          realScaleType: "point"
        }
      },
      sA = 1e-4,
      OA = function(XX) {
        var RX = XX.domain();
        if (RX && !(RX.length <= 2)) {
          var CX = RX.length,
            fX = XX.range(),
            aX = Math.min(fX[0], fX[1]) - sA,
            nX = Math.max(fX[0], fX[1]) + sA,
            AX = XX(RX[0]),
            oX = XX(RX[CX - 1]);
          (AX < aX || AX > nX || oX < aX || oX > nX) && XX.domain([RX[0], RX[CX - 1]])
        }
      },
      gA = function(XX, RX) {
        if (!XX) return null;
        for (var CX = 0, fX = XX.length; CX < fX; CX++)
          if (XX[CX].item === RX) return XX[CX].position;
        return null
      },
      EA = function(XX, RX) {
        if (!RX || 2 !== RX.length || !(0, jA.B)(RX[0]) || !(0, jA.B)(RX[1])) return XX;
        var CX = Math.min(RX[0], RX[1]),
          fX = Math.max(RX[0], RX[1]),
          aX = [XX[0], XX[1]];
        return (!(0, jA.B)(XX[0]) || XX[0] < CX) && (aX[0] = CX), (!(0, jA.B)(XX[1]) || XX[1] > fX) && (aX[1] = fX), aX[0] > fX && (aX[0] = fX), aX[1] < CX && (aX[1] = CX), aX
      },
      tA = {
        sign: function(XX) {
          var RX = XX.length;
          if (!(RX <= 0))
            for (var CX = 0, fX = XX[0].length; CX < fX; ++CX)
              for (var aX = 0, nX = 0, AX = 0; AX < RX; ++AX) {
                var oX = Kn()(XX[AX][CX][1]) ? XX[AX][CX][0] : XX[AX][CX][1];
                oX >= 0 ? (XX[AX][CX][0] = aX, XX[AX][CX][1] = aX + oX, aX = XX[AX][CX][1]) : (XX[AX][CX][0] = nX, XX[AX][CX][1] = nX + oX, nX = XX[AX][CX][1])
              }
        },
        expand: function(XX, RX) {
          if ((fX = XX.length) > 0) {
            for (var CX, fX, aX, nX = 0, AX = XX[0].length; nX < AX; ++nX) {
              for (aX = CX = 0; CX < fX; ++CX) aX += XX[CX][nX][1] || 0;
              if (aX)
                for (CX = 0; CX < fX; ++CX) XX[CX][nX][1] /= aX
            }
            bn(XX, RX)
          }
        },
        none: bn,
        silhouette: function(XX, RX) {
          if ((CX = XX.length) > 0) {
            for (var CX, fX = 0, aX = XX[RX[0]], nX = aX.length; fX < nX; ++fX) {
              for (var AX = 0, oX = 0; AX < CX; ++AX) oX += XX[AX][fX][1] || 0;
              aX[fX][1] += aX[fX][0] = -oX / 2
            }
            bn(XX, RX)
          }
        },
        wiggle: function(XX, RX) {
          if ((aX = XX.length) > 0 && (fX = (CX = XX[RX[0]]).length) > 0) {
            for (var CX, fX, aX, nX = 0, AX = 1; AX < fX; ++AX) {
              for (var oX = 0, iX = 0, LX = 0; oX < aX; ++oX) {
                for (var cX = XX[RX[oX]], dX = cX[AX][1] || 0, hX = (dX - (cX[AX - 1][1] || 0)) / 2, PX = 0; PX < oX; ++PX) {
                  var GX = XX[RX[PX]];
                  hX += (GX[AX][1] || 0) - (GX[AX - 1][1] || 0)
                }
                iX += dX, LX += hX * dX
              }
              CX[AX - 1][1] += CX[AX - 1][0] = nX, iX && (nX -= LX / iX)
            }
            CX[AX - 1][1] += CX[AX - 1][0] = nX, bn(XX, RX)
          }
        },
        positive: function(XX) {
          var RX = XX.length;
          if (!(RX <= 0))
            for (var CX = 0, fX = XX[0].length; CX < fX; ++CX)
              for (var aX = 0, nX = 0; nX < RX; ++nX) {
                var AX = Kn()(XX[nX][CX][1]) ? XX[nX][CX][0] : XX[nX][CX][1];
                AX >= 0 ? (XX[nX][CX][0] = aX, XX[nX][CX][1] = aX + AX, aX = XX[nX][CX][1]) : (XX[nX][CX][0] = 0, XX[nX][CX][1] = 0)
              }
        }
      },
      rA = function(XX, RX, CX) {
        var fX = RX.map((function(XX) {
            return XX.props.dataKey
          })),
          aX = tA[CX],
          nX = function() {
            var XX = (0, Tn.c)([]),
              RX = un,
              CX = bn,
              fX = jn;

            function aX(aX) {
              var nX, AX, oX = Array.from(XX.apply(this, arguments), Sn),
                iX = oX.length,
                LX = -1;
              for (const XX of aX)
                for (nX = 0, ++LX; nX < iX; ++nX)(oX[nX][LX] = [0, +fX(XX, oX[nX].key, LX, aX)]).data = XX;
              for (nX = 0, AX = (0, Qn.c)(RX(oX)); nX < iX; ++nX) oX[AX[nX]].index = nX;
              return CX(oX, AX), oX
            }
            return aX.keys = function(RX) {
              return arguments.length ? (XX = "function" === typeof RX ? RX : (0, Tn.c)(Array.from(RX)), aX) : XX
            }, aX.value = function(XX) {
              return arguments.length ? (fX = "function" === typeof XX ? XX : (0, Tn.c)(+XX), aX) : fX
            }, aX.order = function(XX) {
              return arguments.length ? (RX = null == XX ? un : "function" === typeof XX ? XX : (0, Tn.c)(Array.from(XX)), aX) : RX
            }, aX.offset = function(XX) {
              return arguments.length ? (CX = null == XX ? bn : XX, aX) : CX
            }, aX
          }().keys(fX).value((function(XX, RX) {
            return +MA(XX, RX, 0)
          })).order(un).offset(aX);
        return nX(XX)
      },
      Xo = function(XX, RX, CX, fX, aX, nX) {
        if (!XX) return null;
        var AX = (nX ? RX.reverse() : RX).reduce((function(XX, RX) {
          var aX, nX = null !== (aX = RX.type) && void 0 !== aX && aX.defaultProps ? BA(BA({}, RX.type.defaultProps), RX.props) : RX.props,
            AX = nX.stackId;
          if (nX.hide) return XX;
          var oX = nX[CX],
            iX = XX[oX] || {
              hasStack: !1,
              stackGroups: {}
            };
          if ((0, jA.z)(AX)) {
            var LX = iX.stackGroups[AX] || {
              numericAxisId: CX,
              cateAxisId: fX,
              items: []
            };
            LX.items.push(RX), iX.hasStack = !0, iX.stackGroups[AX] = LX
          } else iX.stackGroups[(0, jA.J)("_stackId_")] = {
            numericAxisId: CX,
            cateAxisId: fX,
            items: [RX]
          };
          return BA(BA({}, XX), {}, VA({}, oX, iX))
        }), {});
        return Object.keys(AX).reduce((function(RX, nX) {
          var oX = AX[nX];
          if (oX.hasStack) {
            oX.stackGroups = Object.keys(oX.stackGroups).reduce((function(RX, nX) {
              var AX = oX.stackGroups[nX];
              return BA(BA({}, RX), {}, VA({}, nX, {
                numericAxisId: CX,
                cateAxisId: fX,
                items: AX.items,
                stackedData: rA(XX, AX.items, aX)
              }))
            }), {})
          }
          return BA(BA({}, RX), {}, VA({}, nX, oX))
        }), {})
      },
      Ro = function(XX, RX) {
        var CX = RX.realScaleType,
          fX = RX.type,
          aX = RX.tickCount,
          nX = RX.originalDomain,
          AX = RX.allowDecimals,
          oX = CX || RX.scale;
        if ("auto" !== oX && "linear" !== oX) return null;
        if (aX && "number" === fX && nX && ("auto" === nX[0] || "auto" === nX[1])) {
          var iX = XX.domain();
          if (!iX.length) return null;
          var LX = QA(iX, aX, AX);
          return XX.domain([Jn()(LX), Wn()(LX)]), {
            niceTicks: LX
          }
        }
        if (aX && "number" === fX) {
          var cX = XX.domain();
          return {
            niceTicks: TA(cX, aX, AX)
          }
        }
        return null
      };

    function Co(XX) {
      var RX = XX.axis,
        CX = XX.ticks,
        fX = XX.bandSize,
        aX = XX.entry,
        nX = XX.index,
        AX = XX.dataKey;
      if ("category" === RX.type) {
        if (!RX.allowDuplicatedCategory && RX.dataKey && !Bn()(aX[RX.dataKey])) {
          var oX = (0, jA.h)(CX, "value", aX[RX.dataKey]);
          if (oX) return oX.coordinate + fX / 2
        }
        return CX[nX] ? CX[nX].coordinate + fX / 2 : null
      }
      var iX = MA(aX, Bn()(AX) ? RX.dataKey : AX);
      return Bn()(iX) ? null : RX.scale(iX)
    }
    var fo = function(XX) {
        var RX = XX.axis,
          CX = XX.ticks,
          fX = XX.offset,
          aX = XX.bandSize,
          nX = XX.entry,
          AX = XX.index;
        if ("category" === RX.type) return CX[AX] ? CX[AX].coordinate + fX : null;
        var oX = MA(nX, RX.dataKey, RX.domain[AX]);
        return Bn()(oX) ? null : RX.scale(oX) - aX / 2 + fX
      },
      ao = function(XX) {
        var RX = XX.numericAxis,
          CX = RX.scale.domain();
        if ("number" === RX.type) {
          var fX = Math.min(CX[0], CX[1]),
            aX = Math.max(CX[0], CX[1]);
          return fX <= 0 && aX >= 0 ? 0 : aX < 0 ? aX : fX
        }
        return CX[0]
      },
      no = function(XX, RX) {
        var CX, fX = (null !== (CX = XX.type) && void 0 !== CX && CX.defaultProps ? BA(BA({}, XX.type.defaultProps), XX.props) : XX.props).stackId;
        if ((0, jA.z)(fX)) {
          var aX = RX[fX];
          if (aX) {
            var nX = aX.items.indexOf(XX);
            return nX >= 0 ? aX.stackedData[nX] : null
          }
        }
        return null
      },
      Ao = function(XX, RX, CX) {
        return Object.keys(XX).reduce((function(fX, aX) {
          var nX = XX[aX].stackedData.reduce((function(XX, fX) {
            var aX = fX.slice(RX, CX + 1).reduce((function(XX, RX) {
              return [Jn()(RX.concat([XX[0]]).filter(jA.B)), Wn()(RX.concat([XX[1]]).filter(jA.B))]
            }), [1 / 0, -1 / 0]);
            return [Math.min(XX[0], aX[0]), Math.max(XX[1], aX[1])]
          }), [1 / 0, -1 / 0]);
          return [Math.min(nX[0], fX[0]), Math.max(nX[1], fX[1])]
        }), [1 / 0, -1 / 0]).map((function(XX) {
          return XX === 1 / 0 || XX === -1 / 0 ? 0 : XX
        }))
      },
      oo = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      io = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      Lo = function(XX, RX, CX) {
        if (Mn()(XX)) return XX(RX, CX);
        if (!Array.isArray(XX)) return RX;
        var fX = [];
        if ((0, jA.B)(XX[0])) fX[0] = CX ? XX[0] : Math.min(XX[0], RX[0]);
        else if (oo.test(XX[0])) {
          var aX = +oo.exec(XX[0])[1];
          fX[0] = RX[0] - aX
        } else Mn()(XX[0]) ? fX[0] = XX[0](RX[0]) : fX[0] = RX[0];
        if ((0, jA.B)(XX[1])) fX[1] = CX ? XX[1] : Math.max(XX[1], RX[1]);
        else if (io.test(XX[1])) {
          var nX = +io.exec(XX[1])[1];
          fX[1] = RX[1] + nX
        } else Mn()(XX[1]) ? fX[1] = XX[1](RX[1]) : fX[1] = RX[1];
        return fX
      },
      co = function(XX, RX, CX) {
        if (XX && XX.scale && XX.scale.bandwidth) {
          var fX = XX.scale.bandwidth();
          if (!CX || fX > 0) return fX
        }
        if (XX && RX && RX.length >= 2) {
          for (var aX = Hn()(RX, (function(XX) {
              return XX.coordinate
            })), nX = 1 / 0, AX = 1, oX = aX.length; AX < oX; AX++) {
            var iX = aX[AX],
              LX = aX[AX - 1];
            nX = Math.min((iX.coordinate || 0) - (LX.coordinate || 0), nX)
          }
          return nX === 1 / 0 ? 0 : nX
        }
        return CX ? void 0 : 0
      },
      ho = function(XX, RX, CX) {
        return XX && XX.length ? In()(XX, yn()(CX, "type.defaultProps.domain")) ? RX : XX : RX
      },
      Po = function(XX, RX) {
        var CX = XX.type.defaultProps ? BA(BA({}, XX.type.defaultProps), XX.props) : XX.props,
          fX = CX.dataKey,
          aX = CX.name,
          nX = CX.unit,
          AX = CX.formatter,
          oX = CX.tooltipType,
          iX = CX.chartType,
          LX = CX.hide;
        return BA(BA({}, (0, SA.b)(XX, !1)), {}, {
          dataKey: fX,
          unit: nX,
          formatter: AX,
          name: aX || fX,
          color: xA(XX),
          value: MA(RX, fX),
          type: oX,
          payload: RX,
          chartType: iX,
          hide: LX
        })
      }
  },
  7041: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => hX,
      f: () => dX
    });
    var fX = CX(6889);

    function aX(XX) {
      return aX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, aX(XX)
    }

    function nX(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function AX(XX) {
      for (var RX = 1; RX < arguments.length; RX++) {
        var CX = null != arguments[RX] ? arguments[RX] : {};
        RX % 2 ? nX(Object(CX), !0).forEach((function(RX) {
          oX(XX, RX, CX[RX])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : nX(Object(CX)).forEach((function(RX) {
          Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
        }))
      }
      return XX
    }

    function oX(XX, RX, CX) {
      return (RX = function(XX) {
        var RX = function(XX, RX) {
          if ("object" != aX(XX) || !XX) return XX;
          var CX = XX[Symbol.toPrimitive];
          if (void 0 !== CX) {
            var fX = CX.call(XX, RX || "default");
            if ("object" != aX(fX)) return fX;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === RX ? String : Number)(XX)
        }(XX, "string");
        return "symbol" == aX(RX) ? RX : RX + ""
      }(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }
    var iX = {
        widthCache: {},
        cacheCount: 0
      },
      LX = {
        position: "absolute",
        top: "-20000px",
        left: 0,
        padding: 0,
        margin: 0,
        border: "none",
        whiteSpace: "pre"
      },
      cX = "recharts_measurement_span";
    var dX = function(XX) {
        var RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (void 0 === XX || null === XX || fX.e.isSsr) return {
          width: 0,
          height: 0
        };
        var CX = function(XX) {
            var RX = AX({}, XX);
            return Object.keys(RX).forEach((function(XX) {
              RX[XX] || delete RX[XX]
            })), RX
          }(RX),
          aX = JSON.stringify({
            text: XX,
            copyStyle: CX
          });
        if (iX.widthCache[aX]) return iX.widthCache[aX];
        try {
          var nX = document.getElementById(cX);
          nX || ((nX = document.createElement("span")).setAttribute("id", cX), nX.setAttribute("aria-hidden", "true"), document.body.appendChild(nX));
          var oX = AX(AX({}, LX), CX);
          Object.assign(nX.style, oX), nX.textContent = "".concat(XX);
          var dX = nX.getBoundingClientRect(),
            hX = {
              width: dX.width,
              height: dX.height
            };
          return iX.widthCache[aX] = hX, ++iX.cacheCount > 2e3 && (iX.cacheCount = 0, iX.widthCache = {}), hX
        } catch (PX) {
          return {
            width: 0,
            height: 0
          }
        }
      },
      hX = function(XX) {
        return {
          top: XX.top + window.scrollY - document.documentElement.clientTop,
          left: XX.left + window.scrollX - document.documentElement.clientLeft
        }
      }
  },
  6082: (XX, RX, CX) => {
    CX.d(RX, {
      B: () => NX,
      D: () => GX,
      F: () => PX,
      J: () => TX,
      d: () => JX,
      h: () => WX,
      k: () => jX,
      o: () => ZX,
      p: () => uX,
      s: () => SX,
      w: () => zX,
      y: () => eX,
      z: () => bX
    });
    var fX = CX(6087),
      aX = CX.n(fX),
      nX = CX(6096),
      AX = CX.n(nX),
      oX = CX(6110),
      iX = CX.n(oX),
      LX = CX(6103),
      cX = CX.n(LX),
      dX = CX(6317),
      hX = CX.n(dX),
      PX = function(XX) {
        return 0 === XX ? 0 : XX > 0 ? 1 : -1
      },
      GX = function(XX) {
        return aX()(XX) && XX.indexOf("%") === XX.length - 1
      },
      NX = function(XX) {
        return cX()(XX) && !AX()(XX)
      },
      eX = function(XX) {
        return hX()(XX)
      },
      bX = function(XX) {
        return NX(XX) || aX()(XX)
      },
      QX = 0,
      TX = function(XX) {
        var RX = ++QX;
        return "".concat(XX || "").concat(RX)
      },
      uX = function(XX, RX) {
        var CX, fX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          nX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!NX(XX) && !aX()(XX)) return fX;
        if (GX(XX)) {
          var oX = XX.indexOf("%");
          CX = RX * parseFloat(XX.slice(0, oX)) / 100
        } else CX = +XX;
        return AX()(CX) && (CX = fX), nX && CX > RX && (CX = RX), CX
      },
      jX = function(XX) {
        if (!XX) return null;
        var RX = Object.keys(XX);
        return RX && RX.length ? XX[RX[0]] : null
      },
      SX = function(XX) {
        if (!Array.isArray(XX)) return !1;
        for (var RX = XX.length, CX = {}, fX = 0; fX < RX; fX++) {
          if (CX[XX[fX]]) return !0;
          CX[XX[fX]] = !0
        }
        return !1
      },
      zX = function(XX, RX) {
        return NX(XX) && NX(RX) ? function(CX) {
          return XX + CX * (RX - XX)
        } : function() {
          return RX
        }
      };

    function WX(XX, RX, CX) {
      return XX && XX.length ? XX.find((function(XX) {
        return XX && ("function" === typeof RX ? RX(XX) : iX()(XX, RX)) === CX
      })) : null
    }
    var ZX = function(XX) {
        if (!XX || !XX.length) return null;
        for (var RX = XX.length, CX = 0, fX = 0, aX = 0, nX = 0, AX = 1 / 0, oX = -1 / 0, iX = 0, LX = 0, cX = 0; cX < RX; cX++) CX += iX = XX[cX].cx || 0, fX += LX = XX[cX].cy || 0, aX += iX * LX, nX += iX * iX, AX = Math.min(AX, iX), oX = Math.max(oX, iX);
        var dX = RX * nX !== CX * CX ? (RX * aX - CX * fX) / (RX * nX - CX * CX) : 0;
        return {
          xmin: AX,
          xmax: oX,
          a: dX,
          b: (fX - dX * CX) / RX
        }
      },
      JX = function(XX, RX) {
        return NX(XX) && NX(RX) ? XX - RX : aX()(XX) && aX()(RX) ? XX.localeCompare(RX) : XX instanceof Date && RX instanceof Date ? XX.getTime() - RX.getTime() : String(XX).localeCompare(String(RX))
      }
  },
  6889: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => fX
    });
    var fX = {
      isSsr: !("undefined" !== typeof window && window.document && window.document.createElement && window.setTimeout),
      get: function(XX) {
        return fX[XX]
      },
      set: function(XX, RX) {
        if ("string" === typeof XX) fX[XX] = RX;
        else {
          var CX = Object.keys(XX);
          CX && CX.length && CX.forEach((function(RX) {
            fX[RX] = XX[RX]
          }))
        }
      }
    }
  },
  7154: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX
    });
    var fX = function(XX, RX) {
      var CX = XX.alwaysShow,
        fX = XX.ifOverflow;
      return CX && (fX = "extendDomain"), fX === RX
    }
  },
  6320: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX
    });
    var fX = function(XX, RX) {
      for (var CX = arguments.length, fX = new Array(CX > 2 ? CX - 2 : 0), aX = 2; aX < CX; aX++) fX[aX - 2] = arguments[aX]
    }
  },
  7146: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => oX,
      f: () => hX,
      i: () => LX
    });
    CX(6317), CX(58), CX(6168);

    function fX(XX) {
      return fX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, fX(XX)
    }

    function aX(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function nX(XX) {
      for (var RX = 1; RX < arguments.length; RX++) {
        var CX = null != arguments[RX] ? arguments[RX] : {};
        RX % 2 ? aX(Object(CX), !0).forEach((function(RX) {
          AX(XX, RX, CX[RX])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : aX(Object(CX)).forEach((function(RX) {
          Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
        }))
      }
      return XX
    }

    function AX(XX, RX, CX) {
      return (RX = function(XX) {
        var RX = function(XX, RX) {
          if ("object" != fX(XX) || !XX) return XX;
          var CX = XX[Symbol.toPrimitive];
          if (void 0 !== CX) {
            var aX = CX.call(XX, RX || "default");
            if ("object" != fX(aX)) return aX;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === RX ? String : Number)(XX)
        }(XX, "string");
        return "symbol" == fX(RX) ? RX : RX + ""
      }(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }
    var oX = Math.PI / 180,
      iX = function(XX) {
        return 180 * XX / Math.PI
      },
      LX = function(XX, RX, CX, fX) {
        return {
          x: XX + Math.cos(-oX * fX) * CX,
          y: RX + Math.sin(-oX * fX) * CX
        }
      },
      cX = function(XX, RX) {
        var CX = XX.x,
          fX = XX.y,
          aX = RX.cx,
          nX = RX.cy,
          AX = function(XX, RX) {
            var CX = XX.x,
              fX = XX.y,
              aX = RX.x,
              nX = RX.y;
            return Math.sqrt(Math.pow(CX - aX, 2) + Math.pow(fX - nX, 2))
          }({
            x: CX,
            y: fX
          }, {
            x: aX,
            y: nX
          });
        if (AX <= 0) return {
          radius: AX
        };
        var oX = (CX - aX) / AX,
          LX = Math.acos(oX);
        return fX > nX && (LX = 2 * Math.PI - LX), {
          radius: AX,
          angle: iX(LX),
          angleInRadian: LX
        }
      },
      dX = function(XX, RX) {
        var CX = RX.startAngle,
          fX = RX.endAngle,
          aX = Math.floor(CX / 360),
          nX = Math.floor(fX / 360);
        return XX + 360 * Math.min(aX, nX)
      },
      hX = function(XX, RX) {
        var CX = XX.x,
          fX = XX.y,
          aX = cX({
            x: CX,
            y: fX
          }, RX),
          AX = aX.radius,
          oX = aX.angle,
          iX = RX.innerRadius,
          LX = RX.outerRadius;
        if (AX < iX || AX > LX) return !1;
        if (0 === AX) return !0;
        var hX, PX = function(XX) {
            var RX = XX.startAngle,
              CX = XX.endAngle,
              fX = Math.floor(RX / 360),
              aX = Math.floor(CX / 360),
              nX = Math.min(fX, aX);
            return {
              startAngle: RX - 360 * nX,
              endAngle: CX - 360 * nX
            }
          }(RX),
          GX = PX.startAngle,
          NX = PX.endAngle,
          eX = oX;
        if (GX <= NX) {
          for (; eX > NX;) eX -= 360;
          for (; eX < GX;) eX += 360;
          hX = eX >= GX && eX <= NX
        } else {
          for (; eX > GX;) eX -= 360;
          for (; eX < NX;) eX += 360;
          hX = eX >= NX && eX <= GX
        }
        return hX ? nX(nX({}, RX), {}, {
          radius: AX,
          angle: dX(eX, RX)
        }) : null
      }
  },
  6327: (XX, RX, CX) => {
    CX.d(RX, {
      B: () => mX,
      D: () => VX,
      b: () => xX,
      d: () => pX,
      g: () => BX,
      k: () => zX,
      o: () => vX,
      s: () => FX,
      t: () => yX,
      x: () => KX
    });
    var fX = CX(6110),
      aX = CX.n(fX),
      nX = CX(6317),
      AX = CX.n(nX),
      oX = CX(6087),
      iX = CX.n(oX),
      LX = CX(6168),
      cX = CX.n(LX),
      dX = CX(5999),
      hX = CX.n(dX),
      PX = CX(58),
      GX = CX(6332),
      NX = CX(6082),
      eX = CX(6346),
      bX = CX(6348),
      QX = ["children"],
      TX = ["children"];

    function uX(XX, RX) {
      if (null == XX) return {};
      var CX, fX, aX = function(XX, RX) {
        if (null == XX) return {};
        var CX = {};
        for (var fX in XX)
          if (Object.prototype.hasOwnProperty.call(XX, fX)) {
            if (RX.indexOf(fX) >= 0) continue;
            CX[fX] = XX[fX]
          } return CX
      }(XX, RX);
      if (Object.getOwnPropertySymbols) {
        var nX = Object.getOwnPropertySymbols(XX);
        for (fX = 0; fX < nX.length; fX++) CX = nX[fX], RX.indexOf(CX) >= 0 || Object.prototype.propertyIsEnumerable.call(XX, CX) && (aX[CX] = XX[CX])
      }
      return aX
    }

    function jX(XX) {
      return jX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, jX(XX)
    }
    var SX = {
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
      zX = function(XX) {
        return "string" === typeof XX ? XX : XX ? XX.displayName || XX.name || "Component" : ""
      },
      WX = null,
      ZX = null,
      JX = function XX(RX) {
        if (RX === WX && Array.isArray(ZX)) return ZX;
        var CX = [];
        return PX.Children.forEach(RX, (function(RX) {
          AX()(RX) || ((0, GX.isFragment)(RX) ? CX = CX.concat(XX(RX.props.children)) : CX.push(RX))
        })), ZX = CX, WX = RX, CX
      };

    function pX(XX, RX) {
      var CX = [],
        fX = [];
      return fX = Array.isArray(RX) ? RX.map((function(XX) {
        return zX(XX)
      })) : [zX(RX)], JX(XX).forEach((function(XX) {
        var RX = aX()(XX, "type.displayName") || aX()(XX, "type.name"); - 1 !== fX.indexOf(RX) && CX.push(XX)
      })), CX
    }

    function BX(XX, RX) {
      var CX = pX(XX, RX);
      return CX && CX[0]
    }
    var VX = function(XX) {
        if (!XX || !XX.props) return !1;
        var RX = XX.props,
          CX = RX.width,
          fX = RX.height;
        return !(!(0, NX.B)(CX) || CX <= 0 || !(0, NX.B)(fX) || fX <= 0)
      },
      MX = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "filter", "font", "font-face", "font-face-format", "font-face-name", "font-face-url", "foreignObject", "g", "glyph", "glyphRef", "hkern", "image", "line", "lineGradient", "marker", "mask", "metadata", "missing-glyph", "mpath", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "script", "set", "stop", "style", "svg", "switch", "symbol", "text", "textPath", "title", "tref", "tspan", "use", "view", "vkern"],
      UX = function(XX) {
        return XX && XX.type && iX()(XX.type) && MX.indexOf(XX.type) >= 0
      },
      FX = function(XX) {
        return XX && "object" === jX(XX) && "clipDot" in XX
      },
      xX = function(XX, RX, CX) {
        if (!XX || "function" === typeof XX || "boolean" === typeof XX) return null;
        var fX = XX;
        if ((0, PX.isValidElement)(XX) && (fX = XX.props), !hX()(fX)) return null;
        var aX = {};
        return Object.keys(fX).forEach((function(XX) {
          var nX;
          (function(XX, RX, CX, fX) {
            var aX, nX = null !== (aX = null === bX.d || void 0 === bX.d ? void 0 : bX.d[fX]) && void 0 !== aX ? aX : [];
            return RX.startsWith("data-") || !cX()(XX) && (fX && nX.includes(RX) || bX.f.includes(RX)) || CX && bX.b.includes(RX)
          })(null === (nX = fX) || void 0 === nX ? void 0 : nX[XX], XX, RX, CX) && (aX[XX] = fX[XX])
        })), aX
      },
      yX = function XX(RX, CX) {
        if (RX === CX) return !0;
        var fX = PX.Children.count(RX);
        if (fX !== PX.Children.count(CX)) return !1;
        if (0 === fX) return !0;
        if (1 === fX) return kX(Array.isArray(RX) ? RX[0] : RX, Array.isArray(CX) ? CX[0] : CX);
        for (var aX = 0; aX < fX; aX++) {
          var nX = RX[aX],
            AX = CX[aX];
          if (Array.isArray(nX) || Array.isArray(AX)) {
            if (!XX(nX, AX)) return !1
          } else if (!kX(nX, AX)) return !1
        }
        return !0
      },
      kX = function(XX, RX) {
        if (AX()(XX) && AX()(RX)) return !0;
        if (!AX()(XX) && !AX()(RX)) {
          var CX = XX.props || {},
            fX = CX.children,
            aX = uX(CX, QX),
            nX = RX.props || {},
            oX = nX.children,
            iX = uX(nX, TX);
          return fX && oX ? (0, eX.b)(aX, iX) && yX(fX, oX) : !fX && !oX && (0, eX.b)(aX, iX)
        }
        return !1
      },
      mX = function(XX, RX) {
        var CX = [],
          fX = {};
        return JX(XX).forEach((function(XX, aX) {
          if (UX(XX)) CX.push(XX);
          else if (XX) {
            var nX = zX(XX.type),
              AX = RX[nX] || {},
              oX = AX.handler,
              iX = AX.once;
            if (oX && (!iX || !fX[nX])) {
              var LX = oX(XX, nX, aX);
              CX.push(LX), fX[nX] = !0
            }
          }
        })), CX
      },
      vX = function(XX) {
        var RX = XX && XX.type;
        return RX && SX[RX] ? SX[RX] : null
      },
      KX = function(XX, RX) {
        return JX(RX).indexOf(XX)
      }
  },
  6346: (XX, RX, CX) => {
    function fX(XX, RX) {
      for (var CX in XX)
        if ({}.hasOwnProperty.call(XX, CX) && (!{}.hasOwnProperty.call(RX, CX) || XX[CX] !== RX[CX])) return !1;
      for (var fX in RX)
        if ({}.hasOwnProperty.call(RX, fX) && !{}.hasOwnProperty.call(XX, fX)) return !1;
      return !0
    }
    CX.d(RX, {
      b: () => fX
    })
  },
  7122: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => cX
    });
    var fX = CX(6957),
      aX = CX(7043),
      nX = CX(6327);

    function AX(XX) {
      return AX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, AX(XX)
    }

    function oX(XX, RX) {
      var CX = Object.keys(XX);
      if (Object.getOwnPropertySymbols) {
        var fX = Object.getOwnPropertySymbols(XX);
        RX && (fX = fX.filter((function(RX) {
          return Object.getOwnPropertyDescriptor(XX, RX).enumerable
        }))), CX.push.apply(CX, fX)
      }
      return CX
    }

    function iX(XX) {
      for (var RX = 1; RX < arguments.length; RX++) {
        var CX = null != arguments[RX] ? arguments[RX] : {};
        RX % 2 ? oX(Object(CX), !0).forEach((function(RX) {
          LX(XX, RX, CX[RX])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(XX, Object.getOwnPropertyDescriptors(CX)) : oX(Object(CX)).forEach((function(RX) {
          Object.defineProperty(XX, RX, Object.getOwnPropertyDescriptor(CX, RX))
        }))
      }
      return XX
    }

    function LX(XX, RX, CX) {
      return (RX = function(XX) {
        var RX = function(XX, RX) {
          if ("object" != AX(XX) || !XX) return XX;
          var CX = XX[Symbol.toPrimitive];
          if (void 0 !== CX) {
            var fX = CX.call(XX, RX || "default");
            if ("object" != AX(fX)) return fX;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === RX ? String : Number)(XX)
        }(XX, "string");
        return "symbol" == AX(RX) ? RX : RX + ""
      }(RX)) in XX ? Object.defineProperty(XX, RX, {
        value: CX,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : XX[RX] = CX, XX
    }
    var cX = function(XX) {
      var RX = XX.children,
        CX = XX.formattedGraphicalItems,
        AX = XX.legendWidth,
        oX = XX.legendContent,
        LX = (0, nX.g)(RX, fX.c);
      if (!LX) return null;
      var cX, dX = fX.c.defaultProps,
        hX = void 0 !== dX ? iX(iX({}, dX), LX.props) : {};
      return cX = LX.props && LX.props.payload ? LX.props && LX.props.payload : "children" === oX ? (CX || []).reduce((function(XX, RX) {
        var CX = RX.item,
          fX = RX.props,
          aX = fX.sectors || fX.data || [];
        return XX.concat(aX.map((function(XX) {
          return {
            type: LX.props.iconType || CX.props.legendType,
            value: XX.name,
            color: XX.fill,
            payload: XX
          }
        })))
      }), []) : (CX || []).map((function(XX) {
        var RX = XX.item,
          CX = RX.type.defaultProps,
          fX = void 0 !== CX ? iX(iX({}, CX), RX.props) : {},
          nX = fX.dataKey,
          AX = fX.name,
          oX = fX.legendType;
        return {
          inactive: fX.hide,
          dataKey: nX,
          type: hX.iconType || oX || "square",
          color: (0, aX.M)(RX),
          value: AX || nX,
          payload: fX
        }
      })), iX(iX(iX({}, hX), fX.c.getWithHeight(LX, AX)), {}, {
        payload: cX,
        item: LX
      })
    }
  },
  6897: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => oX
    });
    var fX = CX(6900),
      aX = CX.n(fX),
      nX = CX(6168),
      AX = CX.n(nX);

    function oX(XX, RX, CX) {
      return !0 === RX ? aX()(XX, CX) : AX()(RX) ? aX()(XX, RX) : XX
    }
  },
  6348: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => cX,
      d: () => LX,
      f: () => oX,
      g: () => dX,
      h: () => hX
    });
    var fX = CX(58),
      aX = CX(5999),
      nX = CX.n(aX);

    function AX(XX) {
      return AX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(XX) {
        return typeof XX
      } : function(XX) {
        return XX && "function" == typeof Symbol && XX.constructor === Symbol && XX !== Symbol.prototype ? "symbol" : typeof XX
      }, AX(XX)
    }
    var oX = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "aria-flowto", "aria-haspopup", "aria-hidden", "aria-invalid", "aria-keyshortcuts", "aria-label", "aria-labelledby", "aria-level", "aria-live", "aria-modal", "aria-multiline", "aria-multiselectable", "aria-orientation", "aria-owns", "aria-placeholder", "aria-posinset", "aria-pressed", "aria-readonly", "aria-relevant", "aria-required", "aria-roledescription", "aria-rowcount", "aria-rowindex", "aria-rowspan", "aria-selected", "aria-setsize", "aria-sort", "aria-valuemax", "aria-valuemin", "aria-valuenow", "aria-valuetext", "className", "color", "height", "id", "lang", "max", "media", "method", "min", "name", "style", "target", "width", "role", "tabIndex", "accentHeight", "accumulate", "additive", "alignmentBaseline", "allowReorder", "alphabetic", "amplitude", "arabicForm", "ascent", "attributeName", "attributeType", "autoReverse", "azimuth", "baseFrequency", "baselineShift", "baseProfile", "bbox", "xd", "bias", "by", "calcMode", "capHeight", "clip", "clipPath", "clipPathUnits", "clipRule", "colorInterpolation", "colorInterpolationFilters", "colorProfile", "colorRendering", "contentScriptType", "contentStyleType", "cursor", "cx", "cy", "d", "decelerate", "descent", "diffuseConstant", "direction", "display", "divisor", "dominantBaseline", "dur", "dx", "dy", "edgeMode", "elevation", "enableBackground", "end", "exponent", "externalResourcesRequired", "fill", "fillOpacity", "fillRule", "filter", "filterRes", "filterUnits", "floodColor", "floodOpacity", "focusable", "fontFamily", "fontSize", "fontSizeAdjust", "fontStretch", "fontStyle", "fontVariant", "fontWeight", "format", "from", "fx", "fy", "g1", "g2", "glyphName", "glyphOrientationHorizontal", "glyphOrientationVertical", "glyphRef", "gradientTransform", "gradientUnits", "hanging", "horizAdvX", "horizOriginX", "href", "ideographic", "imageRendering", "in2", "in", "intercept", "k1", "k2", "k3", "k4", "k", "kernelMatrix", "kernelUnitLength", "kerning", "keyPoints", "keySplines", "keyTimes", "lengthAdjust", "letterSpacing", "lightingColor", "limitingConeAngle", "local", "markerEnd", "markerHeight", "markerMid", "markerStart", "markerUnits", "markerWidth", "mask", "maskContentUnits", "maskUnits", "mathematical", "mode", "numOctaves", "offset", "opacity", "operator", "order", "orient", "orientation", "origin", "overflow", "overlinePosition", "overlineThickness", "paintOrder", "panose1", "pathLength", "patternContentUnits", "patternTransform", "patternUnits", "pointerEvents", "pointsAtX", "pointsAtY", "pointsAtZ", "preserveAlpha", "preserveAspectRatio", "primitiveUnits", "r", "radius", "refX", "refY", "renderingIntent", "repeatCount", "repeatDur", "requiredExtensions", "requiredFeatures", "restart", "result", "rotate", "rx", "ry", "seed", "shapeRendering", "slope", "spacing", "specularConstant", "specularExponent", "speed", "spreadMethod", "startOffset", "stdDeviation", "stemh", "stemv", "stitchTiles", "stopColor", "stopOpacity", "strikethroughPosition", "strikethroughThickness", "string", "stroke", "strokeDasharray", "strokeDashoffset", "strokeLinecap", "strokeLinejoin", "strokeMiterlimit", "strokeOpacity", "strokeWidth", "surfaceScale", "systemLanguage", "tableValues", "targetX", "targetY", "textAnchor", "textDecoration", "textLength", "textRendering", "to", "transform", "u1", "u2", "underlinePosition", "underlineThickness", "unicode", "unicodeBidi", "unicodeRange", "unitsPerEm", "vAlphabetic", "values", "vectorEffect", "version", "vertAdvY", "vertOriginX", "vertOriginY", "vHanging", "vIdeographic", "viewTarget", "visibility", "vMathematical", "widths", "wordSpacing", "writingMode", "x1", "x2", "x", "xChannelSelector", "xHeight", "xlinkActuate", "xlinkArcrole", "xlinkHref", "xlinkRole", "xlinkShow", "xlinkTitle", "xlinkType", "xmlBase", "xmlLang", "xmlns", "xmlnsXlink", "xmlSpace", "y1", "y2", "y", "yChannelSelector", "z", "zoomAndPan", "ref", "key", "angle"],
      iX = ["points", "pathLength"],
      LX = {
        svg: ["viewBox", "children"],
        polygon: iX,
        polyline: iX
      },
      cX = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus", "onFocusCapture", "onBlur", "onBlurCapture", "onChange", "onChangeCapture", "onBeforeInput", "onBeforeInputCapture", "onInput", "onInputCapture", "onReset", "onResetCapture", "onSubmit", "onSubmitCapture", "onInvalid", "onInvalidCapture", "onLoad", "onLoadCapture", "onError", "onErrorCapture", "onKeyDown", "onKeyDownCapture", "onKeyPress", "onKeyPressCapture", "onKeyUp", "onKeyUpCapture", "onAbort", "onAbortCapture", "onCanPlay", "onCanPlayCapture", "onCanPlayThrough", "onCanPlayThroughCapture", "onDurationChange", "onDurationChangeCapture", "onEmptied", "onEmptiedCapture", "onEncrypted", "onEncryptedCapture", "onEnded", "onEndedCapture", "onLoadedData", "onLoadedDataCapture", "onLoadedMetadata", "onLoadedMetadataCapture", "onLoadStart", "onLoadStartCapture", "onPause", "onPauseCapture", "onPlay", "onPlayCapture", "onPlaying", "onPlayingCapture", "onProgress", "onProgressCapture", "onRateChange", "onRateChangeCapture", "onSeeked", "onSeekedCapture", "onSeeking", "onSeekingCapture", "onStalled", "onStalledCapture", "onSuspend", "onSuspendCapture", "onTimeUpdate", "onTimeUpdateCapture", "onVolumeChange", "onVolumeChangeCapture", "onWaiting", "onWaitingCapture", "onAuxClick", "onAuxClickCapture", "onClick", "onClickCapture", "onContextMenu", "onContextMenuCapture", "onDoubleClick", "onDoubleClickCapture", "onDrag", "onDragCapture", "onDragEnd", "onDragEndCapture", "onDragEnter", "onDragEnterCapture", "onDragExit", "onDragExitCapture", "onDragLeave", "onDragLeaveCapture", "onDragOver", "onDragOverCapture", "onDragStart", "onDragStartCapture", "onDrop", "onDropCapture", "onMouseDown", "onMouseDownCapture", "onMouseEnter", "onMouseLeave", "onMouseMove", "onMouseMoveCapture", "onMouseOut", "onMouseOutCapture", "onMouseOver", "onMouseOverCapture", "onMouseUp", "onMouseUpCapture", "onSelect", "onSelectCapture", "onTouchCancel", "onTouchCancelCapture", "onTouchEnd", "onTouchEndCapture", "onTouchMove", "onTouchMoveCapture", "onTouchStart", "onTouchStartCapture", "onPointerDown", "onPointerDownCapture", "onPointerMove", "onPointerMoveCapture", "onPointerUp", "onPointerUpCapture", "onPointerCancel", "onPointerCancelCapture", "onPointerEnter", "onPointerEnterCapture", "onPointerLeave", "onPointerLeaveCapture", "onPointerOver", "onPointerOverCapture", "onPointerOut", "onPointerOutCapture", "onGotPointerCapture", "onGotPointerCaptureCapture", "onLostPointerCapture", "onLostPointerCaptureCapture", "onScroll", "onScrollCapture", "onWheel", "onWheelCapture", "onAnimationStart", "onAnimationStartCapture", "onAnimationEnd", "onAnimationEndCapture", "onAnimationIteration", "onAnimationIterationCapture", "onTransitionEnd", "onTransitionEndCapture"],
      dX = function(XX, RX) {
        if (!XX || "function" === typeof XX || "boolean" === typeof XX) return null;
        var CX = XX;
        if ((0, fX.isValidElement)(XX) && (CX = XX.props), !nX()(CX)) return null;
        var aX = {};
        return Object.keys(CX).forEach((function(XX) {
          cX.includes(XX) && (aX[XX] = RX || function(RX) {
            return CX[XX](CX, RX)
          })
        })), aX
      },
      hX = function(XX, RX, CX) {
        if (!nX()(XX) || "object" !== AX(XX)) return null;
        var fX = null;
        return Object.keys(XX).forEach((function(aX) {
          var nX = XX[aX];
          cX.includes(aX) && "function" === typeof nX && (fX || (fX = {}), fX[aX] = function(XX, RX, CX) {
            return function(fX) {
              return XX(RX, CX, fX), null
            }
          }(nX, RX, CX))
        })), fX
      }
  },
  6339: (XX, RX) => {
    var CX, fX = Symbol.for("react.element"),
      aX = Symbol.for("react.portal"),
      nX = Symbol.for("react.fragment"),
      AX = Symbol.for("react.strict_mode"),
      oX = Symbol.for("react.profiler"),
      iX = Symbol.for("react.provider"),
      LX = Symbol.for("react.context"),
      cX = Symbol.for("react.server_context"),
      dX = Symbol.for("react.forward_ref"),
      hX = Symbol.for("react.suspense"),
      PX = Symbol.for("react.suspense_list"),
      GX = Symbol.for("react.memo"),
      NX = Symbol.for("react.lazy"),
      eX = Symbol.for("react.offscreen");

    function bX(XX) {
      if ("object" === typeof XX && null !== XX) {
        var RX = XX.$$typeof;
        switch (RX) {
          case fX:
            switch (XX = XX.type) {
              case nX:
              case oX:
              case AX:
              case hX:
              case PX:
                return XX;
              default:
                switch (XX = XX && XX.$$typeof) {
                  case cX:
                  case LX:
                  case dX:
                  case NX:
                  case GX:
                  case iX:
                    return XX;
                  default:
                    return RX
                }
            }
          case aX:
            return RX
        }
      }
    }
    CX = Symbol.for("react.module.reference"), RX.isFragment = function(XX) {
      return bX(XX) === nX
    }
  },
  6332: (XX, RX, CX) => {
    XX.exports = CX(6339)
  },
  5985: (XX, RX, CX) => {
    function fX(XX) {
      var RX, CX, aX = "";
      if ("string" == typeof XX || "number" == typeof XX) aX += XX;
      else if ("object" == typeof XX)
        if (Array.isArray(XX)) {
          var nX = XX.length;
          for (RX = 0; RX < nX; RX++) XX[RX] && (CX = fX(XX[RX])) && (aX && (aX += " "), aX += CX)
        } else
          for (CX in XX) XX[CX] && (aX && (aX += " "), aX += CX);
      return aX
    }
    CX.d(RX, {
      c: () => aX
    });
    const aX = function() {
      for (var XX, RX, CX = 0, aX = "", nX = arguments.length; CX < nX; CX++)(XX = arguments[CX]) && (RX = fX(XX)) && (aX && (aX += " "), aX += RX);
      return aX
    }
  },
  7049: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => nX,
      d: () => oX
    });
    var fX = CX(7054),
      aX = CX(7059);

    function nX() {
      var XX, RX, CX = (0, aX.e)().unknown(void 0),
        AX = CX.domain,
        oX = CX.range,
        iX = 0,
        LX = 1,
        cX = !1,
        dX = 0,
        hX = 0,
        PX = .5;

      function GX() {
        var CX = AX().length,
          fX = LX < iX,
          aX = fX ? LX : iX,
          nX = fX ? iX : LX;
        XX = (nX - aX) / Math.max(1, CX - dX + 2 * hX), cX && (XX = Math.floor(XX)), aX += (nX - aX - XX * (CX - dX)) * PX, RX = XX * (1 - dX), cX && (aX = Math.round(aX), RX = Math.round(RX));
        var GX = function(XX, RX, CX) {
          XX = +XX, RX = +RX, CX = (aX = arguments.length) < 2 ? (RX = XX, XX = 0, 1) : aX < 3 ? 1 : +CX;
          for (var fX = -1, aX = 0 | Math.max(0, Math.ceil((RX - XX) / CX)), nX = new Array(aX); ++fX < aX;) nX[fX] = XX + fX * CX;
          return nX
        }(CX).map((function(RX) {
          return aX + XX * RX
        }));
        return oX(fX ? GX.reverse() : GX)
      }
      return delete CX.unknown, CX.domain = function(XX) {
        return arguments.length ? (AX(XX), GX()) : AX()
      }, CX.range = function(XX) {
        return arguments.length ? ([iX, LX] = XX, iX = +iX, LX = +LX, GX()) : [iX, LX]
      }, CX.rangeRound = function(XX) {
        return [iX, LX] = XX, iX = +iX, LX = +LX, cX = !0, GX()
      }, CX.bandwidth = function() {
        return RX
      }, CX.step = function() {
        return XX
      }, CX.round = function(XX) {
        return arguments.length ? (cX = !!XX, GX()) : cX
      }, CX.padding = function(XX) {
        return arguments.length ? (dX = Math.min(1, hX = +XX), GX()) : dX
      }, CX.paddingInner = function(XX) {
        return arguments.length ? (dX = Math.min(1, XX), GX()) : dX
      }, CX.paddingOuter = function(XX) {
        return arguments.length ? (hX = +XX, GX()) : hX
      }, CX.align = function(XX) {
        return arguments.length ? (PX = Math.max(0, Math.min(1, XX)), GX()) : PX
      }, CX.copy = function() {
        return nX(AX(), [iX, LX]).round(cX).paddingInner(dX).paddingOuter(hX).align(PX)
      }, fX.f.apply(GX(), arguments)
    }

    function AX(XX) {
      var RX = XX.copy;
      return XX.padding = XX.paddingOuter, delete XX.paddingInner, delete XX.paddingOuter, XX.copy = function() {
        return AX(RX())
      }, XX
    }

    function oX() {
      return AX(nX.apply(null, arguments).paddingInner(1))
    }
  },
  7054: (XX, RX, CX) => {
    function fX(XX, RX) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          this.range(XX);
          break;
        default:
          this.range(RX).domain(XX)
      }
      return this
    }

    function aX(XX, RX) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          "function" === typeof XX ? this.interpolator(XX) : this.range(XX);
          break;
        default:
          this.domain(XX), "function" === typeof RX ? this.interpolator(RX) : this.range(RX)
      }
      return this
    }
    CX.d(RX, {
      b: () => aX,
      f: () => fX
    })
  },
  7059: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => cX,
      h: () => LX
    });
    class fX extends Map {
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oX;
        if (super(), Object.defineProperties(this, {
            _intern: {
              value: new Map
            },
            _key: {
              value: RX
            }
          }), null != XX)
          for (const [CX, fX] of XX) this.set(CX, fX)
      }
      get(XX) {
        return super.get(aX(this, XX))
      }
      has(XX) {
        return super.has(aX(this, XX))
      }
      set(XX, RX) {
        return super.set(nX(this, XX), RX)
      }
      delete(XX) {
        return super.delete(AX(this, XX))
      }
    }
    Set;

    function aX(XX, RX) {
      let {
        _intern: CX,
        _key: fX
      } = XX;
      const aX = fX(RX);
      return CX.has(aX) ? CX.get(aX) : RX
    }

    function nX(XX, RX) {
      let {
        _intern: CX,
        _key: fX
      } = XX;
      const aX = fX(RX);
      return CX.has(aX) ? CX.get(aX) : (CX.set(aX, RX), RX)
    }

    function AX(XX, RX) {
      let {
        _intern: CX,
        _key: fX
      } = XX;
      const aX = fX(RX);
      return CX.has(aX) && (RX = CX.get(aX), CX.delete(aX)), RX
    }

    function oX(XX) {
      return null !== XX && "object" === typeof XX ? XX.valueOf() : XX
    }
    var iX = CX(7054);
    const LX = Symbol("implicit");

    function cX() {
      var XX = new fX,
        RX = [],
        CX = [],
        aX = LX;

      function nX(fX) {
        let nX = XX.get(fX);
        if (void 0 === nX) {
          if (aX !== LX) return aX;
          XX.set(fX, nX = RX.push(fX) - 1)
        }
        return CX[nX % CX.length]
      }
      return nX.domain = function(CX) {
        if (!arguments.length) return RX.slice();
        RX = [], XX = new fX;
        for (const fX of CX) XX.has(fX) || XX.set(fX, RX.push(fX) - 1);
        return nX
      }, nX.range = function(XX) {
        return arguments.length ? (CX = Array.from(XX), nX) : CX.slice()
      }, nX.unknown = function(XX) {
        return arguments.length ? (aX = XX, nX) : aX
      }, nX.copy = function() {
        return cX(RX, CX).unknown(aX)
      }, iX.f.apply(nX, arguments), nX
    }
  },
  7131: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX
    });
    Array.prototype.slice;

    function fX(XX) {
      return "object" === typeof XX && "length" in XX ? XX : Array.from(XX)
    }
  },
  7011: (XX, RX, CX) => {
    function fX(XX) {
      return function() {
        return XX
      }
    }
    CX.d(RX, {
      c: () => fX
    })
  },
  7013: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => LX
    });
    const fX = Math.PI,
      aX = 2 * fX,
      nX = 1e-6,
      AX = aX - nX;

    function oX(XX) {
      this._ += XX[0];
      for (let RX = 1, CX = XX.length; RX < CX; ++RX) this._ += arguments[RX] + XX[RX]
    }
    class iX {
      constructor(XX) {
        this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == XX ? oX : function(XX) {
          let RX = Math.floor(XX);
          if (!(RX >= 0)) throw new Error(`invalid digits: ${XX}`);
          if (RX > 15) return oX;
          const CX = 10 ** RX;
          return function(XX) {
            this._ += XX[0];
            for (let RX = 1, fX = XX.length; RX < fX; ++RX) this._ += Math.round(arguments[RX] * CX) / CX + XX[RX]
          }
        }(XX)
      }
      moveTo(XX, RX) {
        this._append`M${this._x0=this._x1=+XX},${this._y0=this._y1=+RX}`
      }
      closePath() {
        null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
      }
      lineTo(XX, RX) {
        this._append`L${this._x1=+XX},${this._y1=+RX}`
      }
      quadraticCurveTo(XX, RX, CX, fX) {
        this._append`Q${+XX},${+RX},${this._x1=+CX},${this._y1=+fX}`
      }
      bezierCurveTo(XX, RX, CX, fX, aX, nX) {
        this._append`C${+XX},${+RX},${+CX},${+fX},${this._x1=+aX},${this._y1=+nX}`
      }
      arcTo(XX, RX, CX, aX, AX) {
        if (XX = +XX, RX = +RX, CX = +CX, aX = +aX, (AX = +AX) < 0) throw new Error(`negative radius: ${AX}`);
        let oX = this._x1,
          iX = this._y1,
          LX = CX - XX,
          cX = aX - RX,
          dX = oX - XX,
          hX = iX - RX,
          PX = dX * dX + hX * hX;
        if (null === this._x1) this._append`M${this._x1=XX},${this._y1=RX}`;
        else if (PX > nX)
          if (Math.abs(hX * LX - cX * dX) > nX && AX) {
            let GX = CX - oX,
              NX = aX - iX,
              eX = LX * LX + cX * cX,
              bX = GX * GX + NX * NX,
              QX = Math.sqrt(eX),
              TX = Math.sqrt(PX),
              uX = AX * Math.tan((fX - Math.acos((eX + PX - bX) / (2 * QX * TX))) / 2),
              jX = uX / TX,
              SX = uX / QX;
            Math.abs(jX - 1) > nX && this._append`L${XX+jX*dX},${RX+jX*hX}`, this._append`A${AX},${AX},0,0,${+(hX*GX>dX*NX)},${this._x1=XX+SX*LX},${this._y1=RX+SX*cX}`
          } else this._append`L${this._x1=XX},${this._y1=RX}`;
        else;
      }
      arc(XX, RX, CX, oX, iX, LX) {
        if (XX = +XX, RX = +RX, LX = !!LX, (CX = +CX) < 0) throw new Error(`negative radius: ${CX}`);
        let cX = CX * Math.cos(oX),
          dX = CX * Math.sin(oX),
          hX = XX + cX,
          PX = RX + dX,
          GX = 1 ^ LX,
          NX = LX ? oX - iX : iX - oX;
        null === this._x1 ? this._append`M${hX},${PX}` : (Math.abs(this._x1 - hX) > nX || Math.abs(this._y1 - PX) > nX) && this._append`L${hX},${PX}`, CX && (NX < 0 && (NX = NX % aX + aX), NX > AX ? this._append`A${CX},${CX},0,1,${GX},${XX-cX},${RX-dX}A${CX},${CX},0,1,${GX},${this._x1=hX},${this._y1=PX}` : NX > nX && this._append`A${CX},${CX},0,${+(NX>=fX)},${GX},${this._x1=XX+CX*Math.cos(iX)},${this._y1=RX+CX*Math.sin(iX)}`)
      }
      rect(XX, RX, CX, fX) {
        this._append`M${this._x0=this._x1=+XX},${this._y0=this._y1=+RX}h${CX=+CX}v${+fX}h${-CX}Z`
      }
      toString() {
        return this._
      }
    }

    function LX(XX) {
      let RX = 3;
      return XX.digits = function(CX) {
        if (!arguments.length) return RX;
        if (null == CX) RX = null;
        else {
          const XX = Math.floor(CX);
          if (!(XX >= 0)) throw new RangeError(`invalid digits: ${CX}`);
          RX = XX
        }
        return XX
      }, () => new iX(RX)
    }
    iX.prototype
  },
  6868: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => nX
    });
    var fX = !0,
      aX = "Invariant failed";

    function nX(XX, RX) {
      if (!XX) {
        if (fX) throw new Error(aX);
        var CX = "function" === typeof RX ? RX() : RX,
          nX = CX ? "".concat(aX, ": ").concat(CX) : aX;
        throw new Error(nX)
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);