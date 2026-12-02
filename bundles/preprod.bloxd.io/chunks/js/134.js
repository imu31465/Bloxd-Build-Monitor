/*! For license information please see e4gpbt.134.0e47cf15.chunk.js.LICENSE.txt */
export const id = 134;
export const ids = [134];
export const modules = {
  7668: function(VV, XV, PV) {
    var tV;
    ! function() {
      var pV, fV = 1e9,
        IV = {
          precision: 20,
          rounding: 4,
          toExpNeg: -7,
          toExpPos: 21,
          LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
        },
        SV = !0,
        gV = "[DecimalError] ",
        jV = gV + "Invalid argument: ",
        ZV = gV + "Exponent out of range: ",
        cV = Math.floor,
        bV = Math.pow,
        kV = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
        LV = 1e7,
        TV = 9007199254740991,
        wV = cV(1286742750677284.5),
        nV = {};

      function eV(VV, XV) {
        var PV, tV, pV, fV, IV, gV, jV, ZV, cV = VV.constructor,
          bV = cV.precision;
        if (!VV.s || !XV.s) return XV.s || (XV = new cV(VV)), SV ? rV(XV, bV) : XV;
        if (jV = VV.d, ZV = XV.d, IV = VV.e, pV = XV.e, jV = jV.slice(), fV = IV - pV) {
          for (fV < 0 ? (tV = jV, fV = -fV, gV = ZV.length) : (tV = ZV, pV = IV, gV = jV.length), fV > (gV = (IV = Math.ceil(bV / 7)) > gV ? IV + 1 : gV + 1) && (fV = gV, tV.length = 1), tV.reverse(); fV--;) tV.push(0);
          tV.reverse()
        }
        for ((gV = jV.length) - (fV = ZV.length) < 0 && (fV = gV, tV = ZV, ZV = jV, jV = tV), PV = 0; fV;) PV = (jV[--fV] = jV[fV] + ZV[fV] + PV) / LV | 0, jV[fV] %= LV;
        for (PV && (jV.unshift(PV), ++pV), gV = jV.length; 0 == jV[--gV];) jV.pop();
        return XV.d = jV, XV.e = pV, SV ? rV(XV, bV) : XV
      }

      function sV(VV, XV, PV) {
        if (VV !== ~~VV || VV < XV || VV > PV) throw Error(jV + VV)
      }

      function YV(VV) {
        var XV, PV, tV, pV = VV.length - 1,
          fV = "",
          IV = VV[0];
        if (pV > 0) {
          for (fV += IV, XV = 1; XV < pV; XV++)(PV = 7 - (tV = VV[XV] + "").length) && (fV += OV(PV)), fV += tV;
          (PV = 7 - (tV = (IV = VV[XV]) + "").length) && (fV += OV(PV))
        } else if (0 === IV) return "0";
        for (; IV % 10 === 0;) IV /= 10;
        return fV + IV
      }
      nV.absoluteValue = nV.abs = function() {
        var VV = new this.constructor(this);
        return VV.s && (VV.s = 1), VV
      }, nV.comparedTo = nV.cmp = function(VV) {
        var XV, PV, tV, pV, fV = this;
        if (VV = new fV.constructor(VV), fV.s !== VV.s) return fV.s || -VV.s;
        if (fV.e !== VV.e) return fV.e > VV.e ^ fV.s < 0 ? 1 : -1;
        for (XV = 0, PV = (tV = fV.d.length) < (pV = VV.d.length) ? tV : pV; XV < PV; ++XV)
          if (fV.d[XV] !== VV.d[XV]) return fV.d[XV] > VV.d[XV] ^ fV.s < 0 ? 1 : -1;
        return tV === pV ? 0 : tV > pV ^ fV.s < 0 ? 1 : -1
      }, nV.decimalPlaces = nV.dp = function() {
        var VV = this,
          XV = VV.d.length - 1,
          PV = 7 * (XV - VV.e);
        if (XV = VV.d[XV])
          for (; XV % 10 == 0; XV /= 10) PV--;
        return PV < 0 ? 0 : PV
      }, nV.dividedBy = nV.div = function(VV) {
        return UV(this, new this.constructor(VV))
      }, nV.dividedToIntegerBy = nV.idiv = function(VV) {
        var XV = this.constructor;
        return rV(UV(this, new XV(VV), 0, 1), XV.precision)
      }, nV.equals = nV.eq = function(VV) {
        return !this.cmp(VV)
      }, nV.exponent = function() {
        return lV(this)
      }, nV.greaterThan = nV.gt = function(VV) {
        return this.cmp(VV) > 0
      }, nV.greaterThanOrEqualTo = nV.gte = function(VV) {
        return this.cmp(VV) >= 0
      }, nV.isInteger = nV.isint = function() {
        return this.e > this.d.length - 2
      }, nV.isNegative = nV.isneg = function() {
        return this.s < 0
      }, nV.isPositive = nV.ispos = function() {
        return this.s > 0
      }, nV.isZero = function() {
        return 0 === this.s
      }, nV.lessThan = nV.lt = function(VV) {
        return this.cmp(VV) < 0
      }, nV.lessThanOrEqualTo = nV.lte = function(VV) {
        return this.cmp(VV) < 1
      }, nV.logarithm = nV.log = function(VV) {
        var XV, PV = this,
          tV = PV.constructor,
          fV = tV.precision,
          IV = fV + 5;
        if (void 0 === VV) VV = new tV(10);
        else if ((VV = new tV(VV)).s < 1 || VV.eq(pV)) throw Error(gV + "NaN");
        if (PV.s < 1) throw Error(gV + (PV.s ? "NaN" : "-Infinity"));
        return PV.eq(pV) ? new tV(0) : (SV = !1, XV = UV(FV(PV, IV), FV(VV, IV), IV), SV = !0, rV(XV, fV))
      }, nV.minus = nV.sub = function(VV) {
        var XV = this;
        return VV = new XV.constructor(VV), XV.s == VV.s ? WV(XV, VV) : eV(XV, (VV.s = -VV.s, VV))
      }, nV.modulo = nV.mod = function(VV) {
        var XV, PV = this,
          tV = PV.constructor,
          pV = tV.precision;
        if (!(VV = new tV(VV)).s) throw Error(gV + "NaN");
        return PV.s ? (SV = !1, XV = UV(PV, VV, 0, 1).times(VV), SV = !0, PV.minus(XV)) : rV(new tV(PV), pV)
      }, nV.naturalExponential = nV.exp = function() {
        return CV(this)
      }, nV.naturalLogarithm = nV.ln = function() {
        return FV(this)
      }, nV.negated = nV.neg = function() {
        var VV = new this.constructor(this);
        return VV.s = -VV.s || 0, VV
      }, nV.plus = nV.add = function(VV) {
        var XV = this;
        return VV = new XV.constructor(VV), XV.s == VV.s ? eV(XV, VV) : WV(XV, (VV.s = -VV.s, VV))
      }, nV.precision = nV.sd = function(VV) {
        var XV, PV, tV, pV = this;
        if (void 0 !== VV && VV !== !!VV && 1 !== VV && 0 !== VV) throw Error(jV + VV);
        if (XV = lV(pV) + 1, PV = 7 * (tV = pV.d.length - 1) + 1, tV = pV.d[tV]) {
          for (; tV % 10 == 0; tV /= 10) PV--;
          for (tV = pV.d[0]; tV >= 10; tV /= 10) PV++
        }
        return VV && XV > PV ? XV : PV
      }, nV.squareRoot = nV.sqrt = function() {
        var VV, XV, PV, tV, pV, fV, IV, jV = this,
          ZV = jV.constructor;
        if (jV.s < 1) {
          if (!jV.s) return new ZV(0);
          throw Error(gV + "NaN")
        }
        for (VV = lV(jV), SV = !1, 0 == (pV = Math.sqrt(+jV)) || pV == 1 / 0 ? (((XV = YV(jV.d)).length + VV) % 2 == 0 && (XV += "0"), pV = Math.sqrt(XV), VV = cV((VV + 1) / 2) - (VV < 0 || VV % 2), tV = new ZV(XV = pV == 1 / 0 ? "1e" + VV : (XV = pV.toExponential()).slice(0, XV.indexOf("e") + 1) + VV)) : tV = new ZV(pV.toString()), pV = IV = (PV = ZV.precision) + 3;;)
          if (tV = (fV = tV).plus(UV(jV, fV, IV + 2)).times(.5), YV(fV.d).slice(0, IV) === (XV = YV(tV.d)).slice(0, IV)) {
            if (XV = XV.slice(IV - 3, IV + 1), pV == IV && "4999" == XV) {
              if (rV(fV, PV + 1, 0), fV.times(fV).eq(jV)) {
                tV = fV;
                break
              }
            } else if ("9999" != XV) break;
            IV += 4
          } return SV = !0, rV(tV, PV)
      }, nV.times = nV.mul = function(VV) {
        var XV, PV, tV, pV, fV, IV, gV, jV, ZV, cV = this,
          bV = cV.constructor,
          kV = cV.d,
          TV = (VV = new bV(VV)).d;
        if (!cV.s || !VV.s) return new bV(0);
        for (VV.s *= cV.s, PV = cV.e + VV.e, (jV = kV.length) < (ZV = TV.length) && (fV = kV, kV = TV, TV = fV, IV = jV, jV = ZV, ZV = IV), fV = [], tV = IV = jV + ZV; tV--;) fV.push(0);
        for (tV = ZV; --tV >= 0;) {
          for (XV = 0, pV = jV + tV; pV > tV;) gV = fV[pV] + TV[tV] * kV[pV - tV - 1] + XV, fV[pV--] = gV % LV | 0, XV = gV / LV | 0;
          fV[pV] = (fV[pV] + XV) % LV | 0
        }
        for (; !fV[--IV];) fV.pop();
        return XV ? ++PV : fV.shift(), VV.d = fV, VV.e = PV, SV ? rV(VV, bV.precision) : VV
      }, nV.toDecimalPlaces = nV.todp = function(VV, XV) {
        var PV = this,
          tV = PV.constructor;
        return PV = new tV(PV), void 0 === VV ? PV : (sV(VV, 0, fV), void 0 === XV ? XV = tV.rounding : sV(XV, 0, 8), rV(PV, VV + lV(PV) + 1, XV))
      }, nV.toExponential = function(VV, XV) {
        var PV, tV = this,
          pV = tV.constructor;
        return void 0 === VV ? PV = dV(tV, !0) : (sV(VV, 0, fV), void 0 === XV ? XV = pV.rounding : sV(XV, 0, 8), PV = dV(tV = rV(new pV(tV), VV + 1, XV), !0, VV + 1)), PV
      }, nV.toFixed = function(VV, XV) {
        var PV, tV, pV = this,
          IV = pV.constructor;
        return void 0 === VV ? dV(pV) : (sV(VV, 0, fV), void 0 === XV ? XV = IV.rounding : sV(XV, 0, 8), PV = dV((tV = rV(new IV(pV), VV + lV(pV) + 1, XV)).abs(), !1, VV + lV(tV) + 1), pV.isneg() && !pV.isZero() ? "-" + PV : PV)
      }, nV.toInteger = nV.toint = function() {
        var VV = this,
          XV = VV.constructor;
        return rV(new XV(VV), lV(VV) + 1, XV.rounding)
      }, nV.toNumber = function() {
        return +this
      }, nV.toPower = nV.pow = function(VV) {
        var XV, PV, tV, fV, IV, jV, ZV = this,
          bV = ZV.constructor,
          kV = +(VV = new bV(VV));
        if (!VV.s) return new bV(pV);
        if (!(ZV = new bV(ZV)).s) {
          if (VV.s < 1) throw Error(gV + "Infinity");
          return ZV
        }
        if (ZV.eq(pV)) return ZV;
        if (tV = bV.precision, VV.eq(pV)) return rV(ZV, tV);
        if (jV = (XV = VV.e) >= (PV = VV.d.length - 1), IV = ZV.s, jV) {
          if ((PV = kV < 0 ? -kV : kV) <= TV) {
            for (fV = new bV(pV), XV = Math.ceil(tV / 7 + 4), SV = !1; PV % 2 && aV((fV = fV.times(ZV)).d, XV), 0 !== (PV = cV(PV / 2));) aV((ZV = ZV.times(ZV)).d, XV);
            return SV = !0, VV.s < 0 ? new bV(pV).div(fV) : rV(fV, tV)
          }
        } else if (IV < 0) throw Error(gV + "NaN");
        return IV = IV < 0 && 1 & VV.d[Math.max(XV, PV)] ? -1 : 1, ZV.s = 1, SV = !1, fV = VV.times(FV(ZV, tV + 12)), SV = !0, (fV = CV(fV)).s = IV, fV
      }, nV.toPrecision = function(VV, XV) {
        var PV, tV, pV = this,
          IV = pV.constructor;
        return void 0 === VV ? tV = dV(pV, (PV = lV(pV)) <= IV.toExpNeg || PV >= IV.toExpPos) : (sV(VV, 1, fV), void 0 === XV ? XV = IV.rounding : sV(XV, 0, 8), tV = dV(pV = rV(new IV(pV), VV, XV), VV <= (PV = lV(pV)) || PV <= IV.toExpNeg, VV)), tV
      }, nV.toSignificantDigits = nV.tosd = function(VV, XV) {
        var PV = this.constructor;
        return void 0 === VV ? (VV = PV.precision, XV = PV.rounding) : (sV(VV, 1, fV), void 0 === XV ? XV = PV.rounding : sV(XV, 0, 8)), rV(new PV(this), VV, XV)
      }, nV.toString = nV.valueOf = nV.val = nV.toJSON = function() {
        var VV = this,
          XV = lV(VV),
          PV = VV.constructor;
        return dV(VV, XV <= PV.toExpNeg || XV >= PV.toExpPos)
      };
      var UV = function() {
        function VV(VV, XV) {
          var PV, tV = 0,
            pV = VV.length;
          for (VV = VV.slice(); pV--;) PV = VV[pV] * XV + tV, VV[pV] = PV % LV | 0, tV = PV / LV | 0;
          return tV && VV.unshift(tV), VV
        }

        function XV(VV, XV, PV, tV) {
          var pV, fV;
          if (PV != tV) fV = PV > tV ? 1 : -1;
          else
            for (pV = fV = 0; pV < PV; pV++)
              if (VV[pV] != XV[pV]) {
                fV = VV[pV] > XV[pV] ? 1 : -1;
                break
              } return fV
        }

        function PV(VV, XV, PV) {
          for (var tV = 0; PV--;) VV[PV] -= tV, tV = VV[PV] < XV[PV] ? 1 : 0, VV[PV] = tV * LV + VV[PV] - XV[PV];
          for (; !VV[0] && VV.length > 1;) VV.shift()
        }
        return function(tV, pV, fV, IV) {
          var SV, jV, ZV, cV, bV, kV, TV, wV, nV, eV, sV, YV, UV, CV, EV, OV, FV, KV, WV = tV.constructor,
            dV = tV.s == pV.s ? 1 : -1,
            aV = tV.d,
            iV = pV.d;
          if (!tV.s) return new WV(tV);
          if (!pV.s) throw Error(gV + "Division by zero");
          for (jV = tV.e - pV.e, FV = iV.length, EV = aV.length, wV = (TV = new WV(dV)).d = [], ZV = 0; iV[ZV] == (aV[ZV] || 0);) ++ZV;
          if (iV[ZV] > (aV[ZV] || 0) && --jV, (YV = null == fV ? fV = WV.precision : IV ? fV + (lV(tV) - lV(pV)) + 1 : fV) < 0) return new WV(0);
          if (YV = YV / 7 + 2 | 0, ZV = 0, 1 == FV)
            for (cV = 0, iV = iV[0], YV++;
              (ZV < EV || cV) && YV--; ZV++) UV = cV * LV + (aV[ZV] || 0), wV[ZV] = UV / iV | 0, cV = UV % iV | 0;
          else {
            for ((cV = LV / (iV[0] + 1) | 0) > 1 && (iV = VV(iV, cV), aV = VV(aV, cV), FV = iV.length, EV = aV.length), CV = FV, eV = (nV = aV.slice(0, FV)).length; eV < FV;) nV[eV++] = 0;
            (KV = iV.slice()).unshift(0), OV = iV[0], iV[1] >= LV / 2 && ++OV;
            do {
              cV = 0, (SV = XV(iV, nV, FV, eV)) < 0 ? (sV = nV[0], FV != eV && (sV = sV * LV + (nV[1] || 0)), (cV = sV / OV | 0) > 1 ? (cV >= LV && (cV = LV - 1), 1 == (SV = XV(bV = VV(iV, cV), nV, kV = bV.length, eV = nV.length)) && (cV--, PV(bV, FV < kV ? KV : iV, kV))) : (0 == cV && (SV = cV = 1), bV = iV.slice()), (kV = bV.length) < eV && bV.unshift(0), PV(nV, bV, eV), -1 == SV && (SV = XV(iV, nV, FV, eV = nV.length)) < 1 && (cV++, PV(nV, FV < eV ? KV : iV, eV)), eV = nV.length) : 0 === SV && (cV++, nV = [0]), wV[ZV++] = cV, SV && nV[0] ? nV[eV++] = aV[CV] || 0 : (nV = [aV[CV]], eV = 1)
            } while ((CV++ < EV || void 0 !== nV[0]) && YV--)
          }
          return wV[0] || wV.shift(), TV.e = jV, rV(TV, IV ? fV + lV(TV) + 1 : fV)
        }
      }();

      function CV(VV, XV) {
        var PV, tV, fV, IV, gV, jV = 0,
          cV = 0,
          kV = VV.constructor,
          LV = kV.precision;
        if (lV(VV) > 16) throw Error(ZV + lV(VV));
        if (!VV.s) return new kV(pV);
        for (null == XV ? (SV = !1, gV = LV) : gV = XV, IV = new kV(.03125); VV.abs().gte(.1);) VV = VV.times(IV), cV += 5;
        for (gV += Math.log(bV(2, cV)) / Math.LN10 * 2 + 5 | 0, PV = tV = fV = new kV(pV), kV.precision = gV;;) {
          if (tV = rV(tV.times(VV), gV), PV = PV.times(++jV), YV((IV = fV.plus(UV(tV, PV, gV))).d).slice(0, gV) === YV(fV.d).slice(0, gV)) {
            for (; cV--;) fV = rV(fV.times(fV), gV);
            return kV.precision = LV, null == XV ? (SV = !0, rV(fV, LV)) : fV
          }
          fV = IV
        }
      }

      function lV(VV) {
        for (var XV = 7 * VV.e, PV = VV.d[0]; PV >= 10; PV /= 10) XV++;
        return XV
      }

      function EV(VV, XV, PV) {
        if (XV > VV.LN10.sd()) throw SV = !0, PV && (VV.precision = PV), Error(gV + "LN10 precision limit exceeded");
        return rV(new VV(VV.LN10), XV)
      }

      function OV(VV) {
        for (var XV = ""; VV--;) XV += "0";
        return XV
      }

      function FV(VV, XV) {
        var PV, tV, fV, IV, jV, ZV, cV, bV, kV, LV = 1,
          TV = VV,
          wV = TV.d,
          nV = TV.constructor,
          eV = nV.precision;
        if (TV.s < 1) throw Error(gV + (TV.s ? "NaN" : "-Infinity"));
        if (TV.eq(pV)) return new nV(0);
        if (null == XV ? (SV = !1, bV = eV) : bV = XV, TV.eq(10)) return null == XV && (SV = !0), EV(nV, bV);
        if (bV += 10, nV.precision = bV, tV = (PV = YV(wV)).charAt(0), IV = lV(TV), !(Math.abs(IV) < 15e14)) return cV = EV(nV, bV + 2, eV).times(IV + ""), TV = FV(new nV(tV + "." + PV.slice(1)), bV - 10).plus(cV), nV.precision = eV, null == XV ? (SV = !0, rV(TV, eV)) : TV;
        for (; tV < 7 && 1 != tV || 1 == tV && PV.charAt(1) > 3;) tV = (PV = YV((TV = TV.times(VV)).d)).charAt(0), LV++;
        for (IV = lV(TV), tV > 1 ? (TV = new nV("0." + PV), IV++) : TV = new nV(tV + "." + PV.slice(1)), ZV = jV = TV = UV(TV.minus(pV), TV.plus(pV), bV), kV = rV(TV.times(TV), bV), fV = 3;;) {
          if (jV = rV(jV.times(kV), bV), YV((cV = ZV.plus(UV(jV, new nV(fV), bV))).d).slice(0, bV) === YV(ZV.d).slice(0, bV)) return ZV = ZV.times(2), 0 !== IV && (ZV = ZV.plus(EV(nV, bV + 2, eV).times(IV + ""))), ZV = UV(ZV, new nV(LV), bV), nV.precision = eV, null == XV ? (SV = !0, rV(ZV, eV)) : ZV;
          ZV = cV, fV += 2
        }
      }

      function KV(VV, XV) {
        var PV, tV, pV;
        for ((PV = XV.indexOf(".")) > -1 && (XV = XV.replace(".", "")), (tV = XV.search(/e/i)) > 0 ? (PV < 0 && (PV = tV), PV += +XV.slice(tV + 1), XV = XV.substring(0, tV)) : PV < 0 && (PV = XV.length), tV = 0; 48 === XV.charCodeAt(tV);) ++tV;
        for (pV = XV.length; 48 === XV.charCodeAt(pV - 1);) --pV;
        if (XV = XV.slice(tV, pV)) {
          if (pV -= tV, PV = PV - tV - 1, VV.e = cV(PV / 7), VV.d = [], tV = (PV + 1) % 7, PV < 0 && (tV += 7), tV < pV) {
            for (tV && VV.d.push(+XV.slice(0, tV)), pV -= 7; tV < pV;) VV.d.push(+XV.slice(tV, tV += 7));
            tV = 7 - (XV = XV.slice(tV)).length
          } else tV -= pV;
          for (; tV--;) XV += "0";
          if (VV.d.push(+XV), SV && (VV.e > wV || VV.e < -wV)) throw Error(ZV + PV)
        } else VV.s = 0, VV.e = 0, VV.d = [0];
        return VV
      }

      function rV(VV, XV, PV) {
        var tV, pV, fV, IV, gV, jV, kV, TV, nV = VV.d;
        for (IV = 1, fV = nV[0]; fV >= 10; fV /= 10) IV++;
        if ((tV = XV - IV) < 0) tV += 7, pV = XV, kV = nV[TV = 0];
        else {
          if ((TV = Math.ceil((tV + 1) / 7)) >= (fV = nV.length)) return VV;
          for (kV = fV = nV[TV], IV = 1; fV >= 10; fV /= 10) IV++;
          pV = (tV %= 7) - 7 + IV
        }
        if (void 0 !== PV && (gV = kV / (fV = bV(10, IV - pV - 1)) % 10 | 0, jV = XV < 0 || void 0 !== nV[TV + 1] || kV % fV, jV = PV < 4 ? (gV || jV) && (0 == PV || PV == (VV.s < 0 ? 3 : 2)) : gV > 5 || 5 == gV && (4 == PV || jV || 6 == PV && (tV > 0 ? pV > 0 ? kV / bV(10, IV - pV) : 0 : nV[TV - 1]) % 10 & 1 || PV == (VV.s < 0 ? 8 : 7))), XV < 1 || !nV[0]) return jV ? (fV = lV(VV), nV.length = 1, XV = XV - fV - 1, nV[0] = bV(10, (7 - XV % 7) % 7), VV.e = cV(-XV / 7) || 0) : (nV.length = 1, nV[0] = VV.e = VV.s = 0), VV;
        if (0 == tV ? (nV.length = TV, fV = 1, TV--) : (nV.length = TV + 1, fV = bV(10, 7 - tV), nV[TV] = pV > 0 ? (kV / bV(10, IV - pV) % bV(10, pV) | 0) * fV : 0), jV)
          for (;;) {
            if (0 == TV) {
              (nV[0] += fV) == LV && (nV[0] = 1, ++VV.e);
              break
            }
            if (nV[TV] += fV, nV[TV] != LV) break;
            nV[TV--] = 0, fV = 1
          }
        for (tV = nV.length; 0 === nV[--tV];) nV.pop();
        if (SV && (VV.e > wV || VV.e < -wV)) throw Error(ZV + lV(VV));
        return VV
      }

      function WV(VV, XV) {
        var PV, tV, pV, fV, IV, gV, jV, ZV, cV, bV, kV = VV.constructor,
          TV = kV.precision;
        if (!VV.s || !XV.s) return XV.s ? XV.s = -XV.s : XV = new kV(VV), SV ? rV(XV, TV) : XV;
        if (jV = VV.d, bV = XV.d, tV = XV.e, ZV = VV.e, jV = jV.slice(), IV = ZV - tV) {
          for ((cV = IV < 0) ? (PV = jV, IV = -IV, gV = bV.length) : (PV = bV, tV = ZV, gV = jV.length), IV > (pV = Math.max(Math.ceil(TV / 7), gV) + 2) && (IV = pV, PV.length = 1), PV.reverse(), pV = IV; pV--;) PV.push(0);
          PV.reverse()
        } else {
          for ((cV = (pV = jV.length) < (gV = bV.length)) && (gV = pV), pV = 0; pV < gV; pV++)
            if (jV[pV] != bV[pV]) {
              cV = jV[pV] < bV[pV];
              break
            } IV = 0
        }
        for (cV && (PV = jV, jV = bV, bV = PV, XV.s = -XV.s), gV = jV.length, pV = bV.length - gV; pV > 0; --pV) jV[gV++] = 0;
        for (pV = bV.length; pV > IV;) {
          if (jV[--pV] < bV[pV]) {
            for (fV = pV; fV && 0 === jV[--fV];) jV[fV] = LV - 1;
            --jV[fV], jV[pV] += LV
          }
          jV[pV] -= bV[pV]
        }
        for (; 0 === jV[--gV];) jV.pop();
        for (; 0 === jV[0]; jV.shift()) --tV;
        return jV[0] ? (XV.d = jV, XV.e = tV, SV ? rV(XV, TV) : XV) : new kV(0)
      }

      function dV(VV, XV, PV) {
        var tV, pV = lV(VV),
          fV = YV(VV.d),
          IV = fV.length;
        return XV ? (PV && (tV = PV - IV) > 0 ? fV = fV.charAt(0) + "." + fV.slice(1) + OV(tV) : IV > 1 && (fV = fV.charAt(0) + "." + fV.slice(1)), fV = fV + (pV < 0 ? "e" : "e+") + pV) : pV < 0 ? (fV = "0." + OV(-pV - 1) + fV, PV && (tV = PV - IV) > 0 && (fV += OV(tV))) : pV >= IV ? (fV += OV(pV + 1 - IV), PV && (tV = PV - pV - 1) > 0 && (fV = fV + "." + OV(tV))) : ((tV = pV + 1) < IV && (fV = fV.slice(0, tV) + "." + fV.slice(tV)), PV && (tV = PV - IV) > 0 && (pV + 1 === IV && (fV += "."), fV += OV(tV))), VV.s < 0 ? "-" + fV : fV
      }

      function aV(VV, XV) {
        if (VV.length > XV) return VV.length = XV, !0
      }

      function iV(VV) {
        if (!VV || "object" !== typeof VV) throw Error(gV + "Object expected");
        var XV, PV, tV, pV = ["precision", 1, fV, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
        for (XV = 0; XV < pV.length; XV += 3)
          if (void 0 !== (tV = VV[PV = pV[XV]])) {
            if (!(cV(tV) === tV && tV >= pV[XV + 1] && tV <= pV[XV + 2])) throw Error(jV + PV + ": " + tV);
            this[PV] = tV
          } if (void 0 !== (tV = VV[PV = "LN10"])) {
          if (tV != Math.LN10) throw Error(jV + PV + ": " + tV);
          this[PV] = new this(tV)
        }
        return this
      }
      IV = function VV(XV) {
        var PV, tV, pV;

        function fV(VV) {
          var XV = this;
          if (!(XV instanceof fV)) return new fV(VV);
          if (XV.constructor = fV, VV instanceof fV) return XV.s = VV.s, XV.e = VV.e, void(XV.d = (VV = VV.d) ? VV.slice() : VV);
          if ("number" === typeof VV) {
            if (0 * VV !== 0) throw Error(jV + VV);
            if (VV > 0) XV.s = 1;
            else {
              if (!(VV < 0)) return XV.s = 0, XV.e = 0, void(XV.d = [0]);
              VV = -VV, XV.s = -1
            }
            return VV === ~~VV && VV < 1e7 ? (XV.e = 0, void(XV.d = [VV])) : KV(XV, VV.toString())
          }
          if ("string" !== typeof VV) throw Error(jV + VV);
          if (45 === VV.charCodeAt(0) ? (VV = VV.slice(1), XV.s = -1) : XV.s = 1, !kV.test(VV)) throw Error(jV + VV);
          KV(XV, VV)
        }
        if (fV.prototype = nV, fV.ROUND_UP = 0, fV.ROUND_DOWN = 1, fV.ROUND_CEIL = 2, fV.ROUND_FLOOR = 3, fV.ROUND_HALF_UP = 4, fV.ROUND_HALF_DOWN = 5, fV.ROUND_HALF_EVEN = 6, fV.ROUND_HALF_CEIL = 7, fV.ROUND_HALF_FLOOR = 8, fV.clone = VV, fV.config = fV.set = iV, void 0 === XV && (XV = {}), XV)
          for (pV = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], PV = 0; PV < pV.length;) XV.hasOwnProperty(tV = pV[PV++]) || (XV[tV] = this[tV]);
        return fV.config(XV), fV
      }(IV), IV.default = IV.Decimal = IV, pV = new IV(1), void 0 === (tV = function() {
        return IV
      }.call(XV, PV, XV, VV)) || (VV.exports = tV)
    }()
  },
  7247: (VV, XV, PV) => {
    var tV = PV(6708)(PV(6560), "DataView");
    VV.exports = tV
  },
  6687: (VV, XV, PV) => {
    var tV = PV(6693),
      pV = PV(6742),
      fV = PV(6747),
      IV = PV(6755),
      SV = PV(6762);

    function gV(VV) {
      var XV = -1,
        PV = null == VV ? 0 : VV.length;
      for (this.clear(); ++XV < PV;) {
        var tV = VV[XV];
        this.set(tV[0], tV[1])
      }
    }
    gV.prototype.clear = tV, gV.prototype.delete = pV, gV.prototype.get = fV, gV.prototype.has = IV, gV.prototype.set = SV, VV.exports = gV
  },
  6770: (VV, XV, PV) => {
    var tV = PV(6773),
      pV = PV(6775),
      fV = PV(6795),
      IV = PV(6803),
      SV = PV(6807);

    function gV(VV) {
      var XV = -1,
        PV = null == VV ? 0 : VV.length;
      for (this.clear(); ++XV < PV;) {
        var tV = VV[XV];
        this.set(tV[0], tV[1])
      }
    }
    gV.prototype.clear = tV, gV.prototype.delete = pV, gV.prototype.get = fV, gV.prototype.has = IV, gV.prototype.set = SV, VV.exports = gV
  },
  6811: (VV, XV, PV) => {
    var tV = PV(6708)(PV(6560), "Map");
    VV.exports = tV
  },
  6678: (VV, XV, PV) => {
    var tV = PV(6684),
      pV = PV(6817),
      fV = PV(6831),
      IV = PV(6839),
      SV = PV(6845);

    function gV(VV) {
      var XV = -1,
        PV = null == VV ? 0 : VV.length;
      for (this.clear(); ++XV < PV;) {
        var tV = VV[XV];
        this.set(tV[0], tV[1])
      }
    }
    gV.prototype.clear = tV, gV.prototype.delete = pV, gV.prototype.get = fV, gV.prototype.has = IV, gV.prototype.set = SV, VV.exports = gV
  },
  7249: (VV, XV, PV) => {
    var tV = PV(6708)(PV(6560), "Promise");
    VV.exports = tV
  },
  7257: (VV, XV, PV) => {
    var tV = PV(6708)(PV(6560), "Set");
    VV.exports = tV
  },
  7066: (VV, XV, PV) => {
    var tV = PV(6678),
      pV = PV(7073),
      fV = PV(7081);

    function IV(VV) {
      var XV = -1,
        PV = null == VV ? 0 : VV.length;
      for (this.__data__ = new tV; ++XV < PV;) this.add(VV[XV])
    }
    IV.prototype.add = IV.prototype.push = pV, IV.prototype.has = fV, VV.exports = IV
  },
  7010: (VV, XV, PV) => {
    var tV = PV(6770),
      pV = PV(7015),
      fV = PV(7023),
      IV = PV(7031),
      SV = PV(7037),
      gV = PV(7040);

    function jV(VV) {
      var XV = this.__data__ = new tV(VV);
      this.size = XV.size
    }
    jV.prototype.clear = pV, jV.prototype.delete = fV, jV.prototype.get = IV, jV.prototype.has = SV, jV.prototype.set = gV, VV.exports = jV
  },
  6594: (VV, XV, PV) => {
    var tV = PV(6560).Symbol;
    VV.exports = tV
  },
  7100: (VV, XV, PV) => {
    var tV = PV(6560).Uint8Array;
    VV.exports = tV
  },
  7266: (VV, XV, PV) => {
    var tV = PV(6708)(PV(6560), "WeakMap");
    VV.exports = tV
  },
  7386: VV => {
    VV.exports = function(VV, XV, PV) {
      switch (PV.length) {
        case 0:
          return VV.call(XV);
        case 1:
          return VV.call(XV, PV[0]);
        case 2:
          return VV.call(XV, PV[0], PV[1]);
        case 3:
          return VV.call(XV, PV[0], PV[1], PV[2])
      }
      return VV.apply(XV, PV)
    }
  },
  7717: VV => {
    VV.exports = function(VV, XV) {
      for (var PV = -1, tV = null == VV ? 0 : VV.length; ++PV < tV;)
        if (!XV(VV[PV], PV, VV)) return !1;
      return !0
    }
  },
  7150: VV => {
    VV.exports = function(VV, XV) {
      for (var PV = -1, tV = null == VV ? 0 : VV.length, pV = 0, fV = []; ++PV < tV;) {
        var IV = VV[PV];
        XV(IV, PV, VV) && (fV[pV++] = IV)
      }
      return fV
    }
  },
  7480: (VV, XV, PV) => {
    var tV = PV(7489);
    VV.exports = function(VV, XV) {
      return !!(null == VV ? 0 : VV.length) && tV(VV, XV, 0) > -1
    }
  },
  7507: VV => {
    VV.exports = function(VV, XV, PV) {
      for (var tV = -1, pV = null == VV ? 0 : VV.length; ++tV < pV;)
        if (PV(XV, VV[tV])) return !0;
      return !1
    }
  },
  7168: (VV, XV, PV) => {
    var tV = PV(7172),
      pV = PV(6975),
      fV = PV(6621),
      IV = PV(7177),
      SV = PV(6948),
      gV = PV(7187),
      jV = Object.prototype.hasOwnProperty;
    VV.exports = function(VV, XV) {
      var PV = fV(VV),
        ZV = !PV && pV(VV),
        cV = !PV && !ZV && IV(VV),
        bV = !PV && !ZV && !cV && gV(VV),
        kV = PV || ZV || cV || bV,
        LV = kV ? tV(VV.length, String) : [],
        TV = LV.length;
      for (var wV in VV) !XV && !jV.call(VV, wV) || kV && ("length" == wV || cV && ("offset" == wV || "parent" == wV) || bV && ("buffer" == wV || "byteLength" == wV || "byteOffset" == wV) || SV(wV, TV)) || LV.push(wV);
      return LV
    }
  },
  6854: VV => {
    VV.exports = function(VV, XV) {
      for (var PV = -1, tV = null == VV ? 0 : VV.length, pV = Array(tV); ++PV < tV;) pV[PV] = XV(VV[PV], PV, VV);
      return pV
    }
  },
  6967: VV => {
    VV.exports = function(VV, XV) {
      for (var PV = -1, tV = XV.length, pV = VV.length; ++PV < tV;) VV[pV + PV] = XV[PV];
      return VV
    }
  },
  7086: VV => {
    VV.exports = function(VV, XV) {
      for (var PV = -1, tV = null == VV ? 0 : VV.length; ++PV < tV;)
        if (XV(VV[PV], PV, VV)) return !0;
      return !1
    }
  },
  7556: VV => {
    VV.exports = function(VV) {
      return VV.split("")
    }
  },
  6779: (VV, XV, PV) => {
    var tV = PV(6786);
    VV.exports = function(VV, XV) {
      for (var PV = VV.length; PV--;)
        if (tV(VV[PV][0], XV)) return PV;
      return -1
    }
  },
  7712: (VV, XV, PV) => {
    var tV = PV(7413);
    VV.exports = function(VV, XV, PV) {
      "__proto__" == XV && tV ? tV(VV, XV, {
        configurable: !0,
        enumerable: !0,
        value: PV,
        writable: !0
      }) : VV[XV] = PV
    }
  },
  7341: (VV, XV, PV) => {
    var tV = PV(7344),
      pV = PV(7359)(tV);
    VV.exports = pV
  },
  7720: (VV, XV, PV) => {
    var tV = PV(7341);
    VV.exports = function(VV, XV) {
      var PV = !0;
      return tV(VV, (function(VV, tV, pV) {
        return PV = !!XV(VV, tV, pV)
      })), PV
    }
  },
  7631: (VV, XV, PV) => {
    var tV = PV(6580);
    VV.exports = function(VV, XV, PV) {
      for (var pV = -1, fV = VV.length; ++pV < fV;) {
        var IV = VV[pV],
          SV = XV(IV);
        if (null != SV && (void 0 === gV ? SV === SV && !tV(SV) : PV(SV, gV))) var gV = SV,
          jV = IV
      }
      return jV
    }
  },
  7496: VV => {
    VV.exports = function(VV, XV, PV, tV) {
      for (var pV = VV.length, fV = PV + (tV ? 1 : -1); tV ? fV-- : ++fV < pV;)
        if (XV(VV[fV], fV, VV)) return fV;
      return -1
    }
  },
  6961: (VV, XV, PV) => {
    var tV = PV(6967),
      pV = PV(6971);
    VV.exports = function VV(XV, PV, fV, IV, SV) {
      var gV = -1,
        jV = XV.length;
      for (fV || (fV = pV), SV || (SV = []); ++gV < jV;) {
        var ZV = XV[gV];
        PV > 0 && fV(ZV) ? PV > 1 ? VV(ZV, PV - 1, fV, IV, SV) : tV(SV, ZV) : IV || (SV[SV.length] = ZV)
      }
      return SV
    }
  },
  7348: (VV, XV, PV) => {
    var tV = PV(7354)();
    VV.exports = tV
  },
  7344: (VV, XV, PV) => {
    var tV = PV(7348),
      pV = PV(7161);
    VV.exports = function(VV, XV) {
      return VV && tV(VV, XV, pV)
    }
  },
  6643: (VV, XV, PV) => {
    var tV = PV(6652),
      pV = PV(6857);
    VV.exports = function(VV, XV) {
      for (var PV = 0, fV = (XV = tV(XV, VV)).length; null != VV && PV < fV;) VV = VV[pV(XV[PV++])];
      return PV && PV == fV ? VV : void 0
    }
  },
  7135: (VV, XV, PV) => {
    var tV = PV(6967),
      pV = PV(6621);
    VV.exports = function(VV, XV, PV) {
      var fV = XV(VV);
      return pV(VV) ? fV : tV(fV, PV(VV))
    }
  },
  6589: (VV, XV, PV) => {
    var tV = PV(6594),
      pV = PV(6599),
      fV = PV(6603),
      IV = tV ? tV.toStringTag : void 0;
    VV.exports = function(VV) {
      return null == VV ? void 0 === VV ? "[object Undefined]" : "[object Null]" : IV && IV in Object(VV) ? pV(VV) : fV(VV)
    }
  },
  7638: VV => {
    VV.exports = function(VV, XV) {
      return VV > XV
    }
  },
  7299: VV => {
    VV.exports = function(VV, XV) {
      return null != VV && XV in Object(VV)
    }
  },
  7489: (VV, XV, PV) => {
    var tV = PV(7496),
      pV = PV(7500),
      fV = PV(7505);
    VV.exports = function(VV, XV, PV) {
      return XV === XV ? fV(VV, XV, PV) : tV(VV, pV, PV)
    }
  },
  6981: (VV, XV, PV) => {
    var tV = PV(6589),
      pV = PV(6611);
    VV.exports = function(VV) {
      return pV(VV) && "[object Arguments]" == tV(VV)
    }
  },
  7046: (VV, XV, PV) => {
    var tV = PV(7051),
      pV = PV(6611);
    VV.exports = function VV(XV, PV, fV, IV, SV) {
      return XV === PV || (null == XV || null == PV || !pV(XV) && !pV(PV) ? XV !== XV && PV !== PV : tV(XV, PV, fV, IV, VV, SV))
    }
  },
  7051: (VV, XV, PV) => {
    var tV = PV(7010),
      pV = PV(7058),
      fV = PV(7096),
      IV = PV(7119),
      SV = PV(7243),
      gV = PV(6621),
      jV = PV(7177),
      ZV = PV(7187),
      cV = "[object Arguments]",
      bV = "[object Array]",
      kV = "[object Object]",
      LV = Object.prototype.hasOwnProperty;
    VV.exports = function(VV, XV, PV, TV, wV, nV) {
      var eV = gV(VV),
        sV = gV(XV),
        YV = eV ? bV : SV(VV),
        UV = sV ? bV : SV(XV),
        CV = (YV = YV == cV ? kV : YV) == kV,
        lV = (UV = UV == cV ? kV : UV) == kV,
        EV = YV == UV;
      if (EV && jV(VV)) {
        if (!jV(XV)) return !1;
        eV = !0, CV = !1
      }
      if (EV && !CV) return nV || (nV = new tV), eV || ZV(VV) ? pV(VV, XV, PV, TV, wV, nV) : fV(VV, XV, YV, PV, TV, wV, nV);
      if (!(1 & PV)) {
        var OV = CV && LV.call(VV, "__wrapped__"),
          FV = lV && LV.call(XV, "__wrapped__");
        if (OV || FV) {
          var KV = OV ? VV.value() : VV,
            rV = FV ? XV.value() : XV;
          return nV || (nV = new tV), wV(KV, rV, PV, TV, nV)
        }
      }
      return !!EV && (nV || (nV = new tV), IV(VV, XV, PV, TV, wV, nV))
    }
  },
  7006: (VV, XV, PV) => {
    var tV = PV(7010),
      pV = PV(7046);
    VV.exports = function(VV, XV, PV, fV) {
      var IV = PV.length,
        SV = IV,
        gV = !fV;
      if (null == VV) return !SV;
      for (VV = Object(VV); IV--;) {
        var jV = PV[IV];
        if (gV && jV[2] ? jV[1] !== VV[jV[0]] : !(jV[0] in VV)) return !1
      }
      for (; ++IV < SV;) {
        var ZV = (jV = PV[IV])[0],
          cV = VV[ZV],
          bV = jV[1];
        if (gV && jV[2]) {
          if (void 0 === cV && !(ZV in VV)) return !1
        } else {
          var kV = new tV;
          if (fV) var LV = fV(cV, bV, ZV, VV, XV, kV);
          if (!(void 0 === LV ? pV(bV, cV, 3, fV, kV) : LV)) return !1
        }
      }
      return !0
    }
  },
  7500: VV => {
    VV.exports = function(VV) {
      return VV !== VV
    }
  },
  6715: (VV, XV, PV) => {
    var tV = PV(6723),
      pV = PV(6729),
      fV = PV(6545),
      IV = PV(6735),
      SV = /^\[object .+?Constructor\]$/,
      gV = Function.prototype,
      jV = Object.prototype,
      ZV = gV.toString,
      cV = jV.hasOwnProperty,
      bV = RegExp("^" + ZV.call(cV).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
    VV.exports = function(VV) {
      return !(!fV(VV) || pV(VV)) && (tV(VV) ? bV : SV).test(IV(VV))
    }
  },
  7195: (VV, XV, PV) => {
    var tV = PV(6589),
      pV = PV(6943),
      fV = PV(6611),
      IV = {};
    IV["[object Float32Array]"] = IV["[object Float64Array]"] = IV["[object Int8Array]"] = IV["[object Int16Array]"] = IV["[object Int32Array]"] = IV["[object Uint8Array]"] = IV["[object Uint8ClampedArray]"] = IV["[object Uint16Array]"] = IV["[object Uint32Array]"] = !0, IV["[object Arguments]"] = IV["[object Array]"] = IV["[object ArrayBuffer]"] = IV["[object Boolean]"] = IV["[object DataView]"] = IV["[object Date]"] = IV["[object Error]"] = IV["[object Function]"] = IV["[object Map]"] = IV["[object Number]"] = IV["[object Object]"] = IV["[object RegExp]"] = IV["[object Set]"] = IV["[object String]"] = IV["[object WeakMap]"] = !1, VV.exports = function(VV) {
      return fV(VV) && pV(VV.length) && !!IV[tV(VV)]
    }
  },
  6994: (VV, XV, PV) => {
    var tV = PV(7003),
      pV = PV(7287),
      fV = PV(7311),
      IV = PV(6621),
      SV = PV(7319);
    VV.exports = function(VV) {
      return "function" == typeof VV ? VV : null == VV ? fV : "object" == typeof VV ? IV(VV) ? pV(VV[0], VV[1]) : tV(VV) : SV(VV)
    }
  },
  7218: (VV, XV, PV) => {
    var tV = PV(7226),
      pV = PV(7230),
      fV = Object.prototype.hasOwnProperty;
    VV.exports = function(VV) {
      if (!tV(VV)) return pV(VV);
      var XV = [];
      for (var PV in Object(VV)) fV.call(VV, PV) && "constructor" != PV && XV.push(PV);
      return XV
    }
  },
  7645: VV => {
    VV.exports = function(VV, XV) {
      return VV < XV
    }
  },
  7337: (VV, XV, PV) => {
    var tV = PV(7341),
      pV = PV(6938);
    VV.exports = function(VV, XV) {
      var PV = -1,
        fV = pV(VV) ? Array(VV.length) : [];
      return tV(VV, (function(VV, tV, pV) {
        fV[++PV] = XV(VV, tV, pV)
      })), fV
    }
  },
  7003: (VV, XV, PV) => {
    var tV = PV(7006),
      pV = PV(7273),
      fV = PV(7285);
    VV.exports = function(VV) {
      var XV = pV(VV);
      return 1 == XV.length && XV[0][2] ? fV(XV[0][0], XV[0][1]) : function(PV) {
        return PV === VV || tV(PV, VV, XV)
      }
    }
  },
  7287: (VV, XV, PV) => {
    var tV = PV(7046),
      pV = PV(6634),
      fV = PV(7293),
      IV = PV(6660),
      SV = PV(7282),
      gV = PV(7285),
      jV = PV(6857);
    VV.exports = function(VV, XV) {
      return IV(VV) && SV(XV) ? gV(jV(VV), XV) : function(PV) {
        var IV = pV(PV, VV);
        return void 0 === IV && IV === XV ? fV(PV, VV) : tV(XV, IV, 3)
      }
    }
  },
  6987: (VV, XV, PV) => {
    var tV = PV(6854),
      pV = PV(6643),
      fV = PV(6994),
      IV = PV(7337),
      SV = PV(7365),
      gV = PV(7203),
      jV = PV(7371),
      ZV = PV(7311),
      cV = PV(6621);
    VV.exports = function(VV, XV, PV) {
      XV = XV.length ? tV(XV, (function(VV) {
        return cV(VV) ? function(XV) {
          return pV(XV, 1 === VV.length ? VV[0] : VV)
        } : VV
      })) : [ZV];
      var bV = -1;
      XV = tV(XV, gV(fV));
      var kV = IV(VV, (function(VV, PV, pV) {
        return {
          criteria: tV(XV, (function(XV) {
            return XV(VV)
          })),
          index: ++bV,
          value: VV
        }
      }));
      return SV(kV, (function(VV, XV) {
        return jV(VV, XV, PV)
      }))
    }
  },
  7328: VV => {
    VV.exports = function(VV) {
      return function(XV) {
        return null == XV ? void 0 : XV[VV]
      }
    }
  },
  7333: (VV, XV, PV) => {
    var tV = PV(6643);
    VV.exports = function(VV) {
      return function(XV) {
        return tV(XV, VV)
      }
    }
  },
  6932: VV => {
    var XV = Math.ceil,
      PV = Math.max;
    VV.exports = function(VV, tV, pV, fV) {
      for (var IV = -1, SV = PV(XV((tV - VV) / (pV || 1)), 0), gV = Array(SV); SV--;) gV[fV ? SV : ++IV] = VV, VV += pV;
      return gV
    }
  },
  7382: (VV, XV, PV) => {
    var tV = PV(7311),
      pV = PV(7384),
      fV = PV(7390);
    VV.exports = function(VV, XV) {
      return fV(pV(VV, XV, tV), VV + "")
    }
  },
  7396: (VV, XV, PV) => {
    var tV = PV(7405),
      pV = PV(7413),
      fV = PV(7311),
      IV = pV ? function(VV, XV) {
        return pV(VV, "toString", {
          configurable: !0,
          enumerable: !1,
          value: tV(XV),
          writable: !0
        })
      } : fV;
    VV.exports = IV
  },
  7542: VV => {
    VV.exports = function(VV, XV, PV) {
      var tV = -1,
        pV = VV.length;
      XV < 0 && (XV = -XV > pV ? 0 : pV + XV), (PV = PV > pV ? pV : PV) < 0 && (PV += pV), pV = XV > PV ? 0 : PV - XV >>> 0, XV >>>= 0;
      for (var fV = Array(pV); ++tV < pV;) fV[tV] = VV[tV + XV];
      return fV
    }
  },
  7774: (VV, XV, PV) => {
    var tV = PV(7341);
    VV.exports = function(VV, XV) {
      var PV;
      return tV(VV, (function(VV, tV, pV) {
        return !(PV = XV(VV, tV, pV))
      })), !!PV
    }
  },
  7365: VV => {
    VV.exports = function(VV, XV) {
      var PV = VV.length;
      for (VV.sort(XV); PV--;) VV[PV] = VV[PV].value;
      return VV
    }
  },
  7172: VV => {
    VV.exports = function(VV, XV) {
      for (var PV = -1, tV = Array(VV); ++PV < VV;) tV[PV] = XV(PV);
      return tV
    }
  },
  6850: (VV, XV, PV) => {
    var tV = PV(6594),
      pV = PV(6854),
      fV = PV(6621),
      IV = PV(6580),
      SV = tV ? tV.prototype : void 0,
      gV = SV ? SV.toString : void 0;
    VV.exports = function VV(XV) {
      if ("string" == typeof XV) return XV;
      if (fV(XV)) return pV(XV, VV) + "";
      if (IV(XV)) return gV ? gV.call(XV) : "";
      var PV = XV + "";
      return "0" == PV && 1 / XV == -1 / 0 ? "-0" : PV
    }
  },
  6571: (VV, XV, PV) => {
    var tV = PV(6576),
      pV = /^\s+/;
    VV.exports = function(VV) {
      return VV ? VV.slice(0, tV(VV) + 1).replace(pV, "") : VV
    }
  },
  7203: VV => {
    VV.exports = function(VV) {
      return function(XV) {
        return VV(XV)
      }
    }
  },
  7477: (VV, XV, PV) => {
    var tV = PV(7066),
      pV = PV(7480),
      fV = PV(7507),
      IV = PV(7092),
      SV = PV(7511),
      gV = PV(7112);
    VV.exports = function(VV, XV, PV) {
      var jV = -1,
        ZV = pV,
        cV = VV.length,
        bV = !0,
        kV = [],
        LV = kV;
      if (PV) bV = !1, ZV = fV;
      else if (cV >= 200) {
        var TV = XV ? null : SV(VV);
        if (TV) return gV(TV);
        bV = !1, ZV = IV, LV = new tV
      } else LV = XV ? [] : kV;
      VV: for (; ++jV < cV;) {
        var wV = VV[jV],
          nV = XV ? XV(wV) : wV;
        if (wV = PV || 0 !== wV ? wV : 0, bV && nV === nV) {
          for (var eV = LV.length; eV--;)
            if (LV[eV] === nV) continue VV;
          XV && LV.push(nV), kV.push(wV)
        } else ZV(LV, nV, PV) || (LV !== kV && LV.push(nV), kV.push(wV))
      }
      return kV
    }
  },
  7092: VV => {
    VV.exports = function(VV, XV) {
      return VV.has(XV)
    }
  },
  6652: (VV, XV, PV) => {
    var tV = PV(6621),
      pV = PV(6660),
      fV = PV(6663),
      IV = PV(6848);
    VV.exports = function(VV, XV) {
      return tV(VV) ? VV : pV(VV, XV) ? [VV] : fV(IV(VV))
    }
  },
  7538: (VV, XV, PV) => {
    var tV = PV(7542);
    VV.exports = function(VV, XV, PV) {
      var pV = VV.length;
      return PV = void 0 === PV ? pV : PV, !XV && PV >= pV ? VV : tV(VV, XV, PV)
    }
  },
  7375: (VV, XV, PV) => {
    var tV = PV(6580);
    VV.exports = function(VV, XV) {
      if (VV !== XV) {
        var PV = void 0 !== VV,
          pV = null === VV,
          fV = VV === VV,
          IV = tV(VV),
          SV = void 0 !== XV,
          gV = null === XV,
          jV = XV === XV,
          ZV = tV(XV);
        if (!gV && !ZV && !IV && VV > XV || IV && SV && jV && !gV && !ZV || pV && SV && jV || !PV && jV || !fV) return 1;
        if (!pV && !IV && !ZV && VV < XV || ZV && PV && fV && !pV && !IV || gV && PV && fV || !SV && fV || !jV) return -1
      }
      return 0
    }
  },
  7371: (VV, XV, PV) => {
    var tV = PV(7375);
    VV.exports = function(VV, XV, PV) {
      for (var pV = -1, fV = VV.criteria, IV = XV.criteria, SV = fV.length, gV = PV.length; ++pV < SV;) {
        var jV = tV(fV[pV], IV[pV]);
        if (jV) return pV >= gV ? jV : jV * ("desc" == PV[pV] ? -1 : 1)
      }
      return VV.index - XV.index
    }
  },
  6732: (VV, XV, PV) => {
    var tV = PV(6560)["__core-js_shared__"];
    VV.exports = tV
  },
  7359: (VV, XV, PV) => {
    var tV = PV(6938);
    VV.exports = function(VV, XV) {
      return function(PV, pV) {
        if (null == PV) return PV;
        if (!tV(PV)) return VV(PV, pV);
        for (var fV = PV.length, IV = XV ? fV : -1, SV = Object(PV);
          (XV ? IV-- : ++IV < fV) && !1 !== pV(SV[IV], IV, SV););
        return PV
      }
    }
  },
  7354: VV => {
    VV.exports = function(VV) {
      return function(XV, PV, tV) {
        for (var pV = -1, fV = Object(XV), IV = tV(XV), SV = IV.length; SV--;) {
          var gV = IV[VV ? SV : ++pV];
          if (!1 === PV(fV[gV], gV, fV)) break
        }
        return XV
      }
    }
  },
  7532: (VV, XV, PV) => {
    var tV = PV(7538),
      pV = PV(7550),
      fV = PV(7552),
      IV = PV(6848);
    VV.exports = function(VV) {
      return function(XV) {
        XV = IV(XV);
        var PV = pV(XV) ? fV(XV) : void 0,
          SV = PV ? PV[0] : XV.charAt(0),
          gV = PV ? tV(PV, 1).join("") : XV.slice(1);
        return SV[VV]() + gV
      }
    }
  },
  7790: (VV, XV, PV) => {
    var tV = PV(6994),
      pV = PV(6938),
      fV = PV(7161);
    VV.exports = function(VV) {
      return function(XV, PV, IV) {
        var SV = Object(XV);
        if (!pV(XV)) {
          var gV = tV(PV, 3);
          XV = fV(XV), PV = function(VV) {
            return gV(SV[VV], VV, SV)
          }
        }
        var jV = VV(XV, PV, IV);
        return jV > -1 ? SV[gV ? XV[jV] : jV] : void 0
      }
    }
  },
  6926: (VV, XV, PV) => {
    var tV = PV(6932),
      pV = PV(6936),
      fV = PV(6951);
    VV.exports = function(VV) {
      return function(XV, PV, IV) {
        return IV && "number" != typeof IV && pV(XV, PV, IV) && (PV = IV = void 0), XV = fV(XV), void 0 === PV ? (PV = XV, XV = 0) : PV = fV(PV), IV = void 0 === IV ? XV < PV ? 1 : -1 : fV(IV), tV(XV, PV, IV, VV)
      }
    }
  },
  7511: (VV, XV, PV) => {
    var tV = PV(7257),
      pV = PV(7515),
      fV = PV(7112),
      IV = tV && 1 / fV(new tV([, -0]))[1] == 1 / 0 ? function(VV) {
        return new tV(VV)
      } : pV;
    VV.exports = IV
  },
  7413: (VV, XV, PV) => {
    var tV = PV(6708),
      pV = function() {
        try {
          var VV = tV(Object, "defineProperty");
          return VV({}, "", {}), VV
        } catch (XV) {}
      }();
    VV.exports = pV
  },
  7058: (VV, XV, PV) => {
    var tV = PV(7066),
      pV = PV(7086),
      fV = PV(7092);
    VV.exports = function(VV, XV, PV, IV, SV, gV) {
      var jV = 1 & PV,
        ZV = VV.length,
        cV = XV.length;
      if (ZV != cV && !(jV && cV > ZV)) return !1;
      var bV = gV.get(VV),
        kV = gV.get(XV);
      if (bV && kV) return bV == XV && kV == VV;
      var LV = -1,
        TV = !0,
        wV = 2 & PV ? new tV : void 0;
      for (gV.set(VV, XV), gV.set(XV, VV); ++LV < ZV;) {
        var nV = VV[LV],
          eV = XV[LV];
        if (IV) var sV = jV ? IV(eV, nV, LV, XV, VV, gV) : IV(nV, eV, LV, VV, XV, gV);
        if (void 0 !== sV) {
          if (sV) continue;
          TV = !1;
          break
        }
        if (wV) {
          if (!pV(XV, (function(VV, XV) {
              if (!fV(wV, XV) && (nV === VV || SV(nV, VV, PV, IV, gV))) return wV.push(XV)
            }))) {
            TV = !1;
            break
          }
        } else if (nV !== eV && !SV(nV, eV, PV, IV, gV)) {
          TV = !1;
          break
        }
      }
      return gV.delete(VV), gV.delete(XV), TV
    }
  },
  7096: (VV, XV, PV) => {
    var tV = PV(6594),
      pV = PV(7100),
      fV = PV(6786),
      IV = PV(7058),
      SV = PV(7103),
      gV = PV(7112),
      jV = tV ? tV.prototype : void 0,
      ZV = jV ? jV.valueOf : void 0;
    VV.exports = function(VV, XV, PV, tV, jV, cV, bV) {
      switch (PV) {
        case "[object DataView]":
          if (VV.byteLength != XV.byteLength || VV.byteOffset != XV.byteOffset) return !1;
          VV = VV.buffer, XV = XV.buffer;
        case "[object ArrayBuffer]":
          return !(VV.byteLength != XV.byteLength || !cV(new pV(VV), new pV(XV)));
        case "[object Boolean]":
        case "[object Date]":
        case "[object Number]":
          return fV(+VV, +XV);
        case "[object Error]":
          return VV.name == XV.name && VV.message == XV.message;
        case "[object RegExp]":
        case "[object String]":
          return VV == XV + "";
        case "[object Map]":
          var kV = SV;
        case "[object Set]":
          var LV = 1 & tV;
          if (kV || (kV = gV), VV.size != XV.size && !LV) return !1;
          var TV = bV.get(VV);
          if (TV) return TV == XV;
          tV |= 2, bV.set(VV, XV);
          var wV = IV(kV(VV), kV(XV), tV, jV, cV, bV);
          return bV.delete(VV), wV;
        case "[object Symbol]":
          if (ZV) return ZV.call(VV) == ZV.call(XV)
      }
      return !1
    }
  },
  7119: (VV, XV, PV) => {
    var tV = PV(7126),
      pV = Object.prototype.hasOwnProperty;
    VV.exports = function(VV, XV, PV, fV, IV, SV) {
      var gV = 1 & PV,
        jV = tV(VV),
        ZV = jV.length;
      if (ZV != tV(XV).length && !gV) return !1;
      for (var cV = ZV; cV--;) {
        var bV = jV[cV];
        if (!(gV ? bV in XV : pV.call(XV, bV))) return !1
      }
      var kV = SV.get(VV),
        LV = SV.get(XV);
      if (kV && LV) return kV == XV && LV == VV;
      var TV = !0;
      SV.set(VV, XV), SV.set(XV, VV);
      for (var wV = gV; ++cV < ZV;) {
        var nV = VV[bV = jV[cV]],
          eV = XV[bV];
        if (fV) var sV = gV ? fV(eV, nV, bV, XV, VV, SV) : fV(nV, eV, bV, VV, XV, SV);
        if (!(void 0 === sV ? nV === eV || IV(nV, eV, PV, fV, SV) : sV)) {
          TV = !1;
          break
        }
        wV || (wV = "constructor" == bV)
      }
      if (TV && !wV) {
        var YV = VV.constructor,
          UV = XV.constructor;
        YV == UV || !("constructor" in VV) || !("constructor" in XV) || "function" == typeof YV && YV instanceof YV && "function" == typeof UV && UV instanceof UV || (TV = !1)
      }
      return SV.delete(VV), SV.delete(XV), TV
    }
  },
  6562: (VV, XV, PV) => {
    var tV = "object" == typeof PV.g && PV.g && PV.g.Object === Object && PV.g;
    VV.exports = tV
  },
  7126: (VV, XV, PV) => {
    var tV = PV(7135),
      pV = PV(7144),
      fV = PV(7161);
    VV.exports = function(VV) {
      return tV(VV, fV, pV)
    }
  },
  6822: (VV, XV, PV) => {
    var tV = PV(6828);
    VV.exports = function(VV, XV) {
      var PV = VV.__data__;
      return tV(XV) ? PV["string" == typeof XV ? "string" : "hash"] : PV.map
    }
  },
  7273: (VV, XV, PV) => {
    var tV = PV(7282),
      pV = PV(7161);
    VV.exports = function(VV) {
      for (var XV = pV(VV), PV = XV.length; PV--;) {
        var fV = XV[PV],
          IV = VV[fV];
        XV[PV] = [fV, IV, tV(IV)]
      }
      return XV
    }
  },
  6708: (VV, XV, PV) => {
    var tV = PV(6715),
      pV = PV(6737);
    VV.exports = function(VV, XV) {
      var PV = pV(VV, XV);
      return tV(PV) ? PV : void 0
    }
  },
  7747: (VV, XV, PV) => {
    var tV = PV(7236)(Object.getPrototypeOf, Object);
    VV.exports = tV
  },
  6599: (VV, XV, PV) => {
    var tV = PV(6594),
      pV = Object.prototype,
      fV = pV.hasOwnProperty,
      IV = pV.toString,
      SV = tV ? tV.toStringTag : void 0;
    VV.exports = function(VV) {
      var XV = fV.call(VV, SV),
        PV = VV[SV];
      try {
        VV[SV] = void 0;
        var tV = !0
      } catch (gV) {}
      var pV = IV.call(VV);
      return tV && (XV ? VV[SV] = PV : delete VV[SV]), pV
    }
  },
  7144: (VV, XV, PV) => {
    var tV = PV(7150),
      pV = PV(7157),
      fV = Object.prototype.propertyIsEnumerable,
      IV = Object.getOwnPropertySymbols,
      SV = IV ? function(VV) {
        return null == VV ? [] : (VV = Object(VV), tV(IV(VV), (function(XV) {
          return fV.call(VV, XV)
        })))
      } : pV;
    VV.exports = SV
  },
  7243: (VV, XV, PV) => {
    var tV = PV(7247),
      pV = PV(6811),
      fV = PV(7249),
      IV = PV(7257),
      SV = PV(7266),
      gV = PV(6589),
      jV = PV(6735),
      ZV = "[object Map]",
      cV = "[object Promise]",
      bV = "[object Set]",
      kV = "[object WeakMap]",
      LV = "[object DataView]",
      TV = jV(tV),
      wV = jV(pV),
      nV = jV(fV),
      eV = jV(IV),
      sV = jV(SV),
      YV = gV;
    (tV && YV(new tV(new ArrayBuffer(1))) != LV || pV && YV(new pV) != ZV || fV && YV(fV.resolve()) != cV || IV && YV(new IV) != bV || SV && YV(new SV) != kV) && (YV = function(VV) {
      var XV = gV(VV),
        PV = "[object Object]" == XV ? VV.constructor : void 0,
        tV = PV ? jV(PV) : "";
      if (tV) switch (tV) {
        case TV:
          return LV;
        case wV:
          return ZV;
        case nV:
          return cV;
        case eV:
          return bV;
        case sV:
          return kV
      }
      return XV
    }), VV.exports = YV
  },
  6737: VV => {
    VV.exports = function(VV, XV) {
      return null == VV ? void 0 : VV[XV]
    }
  },
  7303: (VV, XV, PV) => {
    var tV = PV(6652),
      pV = PV(6975),
      fV = PV(6621),
      IV = PV(6948),
      SV = PV(6943),
      gV = PV(6857);
    VV.exports = function(VV, XV, PV) {
      for (var jV = -1, ZV = (XV = tV(XV, VV)).length, cV = !1; ++jV < ZV;) {
        var bV = gV(XV[jV]);
        if (!(cV = null != VV && PV(VV, bV))) break;
        VV = VV[bV]
      }
      return cV || ++jV != ZV ? cV : !!(ZV = null == VV ? 0 : VV.length) && SV(ZV) && IV(bV, ZV) && (fV(VV) || pV(VV))
    }
  },
  7550: VV => {
    var XV = RegExp("[\\u200d\\ud800-\\udfff\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff\\ufe0e\\ufe0f]");
    VV.exports = function(VV) {
      return XV.test(VV)
    }
  },
  6693: (VV, XV, PV) => {
    var tV = PV(6699);
    VV.exports = function() {
      this.__data__ = tV ? tV(null) : {}, this.size = 0
    }
  },
  6742: VV => {
    VV.exports = function(VV) {
      var XV = this.has(VV) && delete this.__data__[VV];
      return this.size -= XV ? 1 : 0, XV
    }
  },
  6747: (VV, XV, PV) => {
    var tV = PV(6699),
      pV = Object.prototype.hasOwnProperty;
    VV.exports = function(VV) {
      var XV = this.__data__;
      if (tV) {
        var PV = XV[VV];
        return "__lodash_hash_undefined__" === PV ? void 0 : PV
      }
      return pV.call(XV, VV) ? XV[VV] : void 0
    }
  },
  6755: (VV, XV, PV) => {
    var tV = PV(6699),
      pV = Object.prototype.hasOwnProperty;
    VV.exports = function(VV) {
      var XV = this.__data__;
      return tV ? void 0 !== XV[VV] : pV.call(XV, VV)
    }
  },
  6762: (VV, XV, PV) => {
    var tV = PV(6699);
    VV.exports = function(VV, XV) {
      var PV = this.__data__;
      return this.size += this.has(VV) ? 0 : 1, PV[VV] = tV && void 0 === XV ? "__lodash_hash_undefined__" : XV, this
    }
  },
  6971: (VV, XV, PV) => {
    var tV = PV(6594),
      pV = PV(6975),
      fV = PV(6621),
      IV = tV ? tV.isConcatSpreadable : void 0;
    VV.exports = function(VV) {
      return fV(VV) || pV(VV) || !!(IV && VV && VV[IV])
    }
  },
  6948: VV => {
    var XV = /^(?:0|[1-9]\d*)$/;
    VV.exports = function(VV, PV) {
      var tV = typeof VV;
      return !!(PV = null == PV ? 9007199254740991 : PV) && ("number" == tV || "symbol" != tV && XV.test(VV)) && VV > -1 && VV % 1 == 0 && VV < PV
    }
  },
  6936: (VV, XV, PV) => {
    var tV = PV(6786),
      pV = PV(6938),
      fV = PV(6948),
      IV = PV(6545);
    VV.exports = function(VV, XV, PV) {
      if (!IV(PV)) return !1;
      var SV = typeof XV;
      return !!("number" == SV ? pV(PV) && fV(XV, PV.length) : "string" == SV && XV in PV) && tV(PV[XV], VV)
    }
  },
  6660: (VV, XV, PV) => {
    var tV = PV(6621),
      pV = PV(6580),
      fV = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
      IV = /^\w*$/;
    VV.exports = function(VV, XV) {
      if (tV(VV)) return !1;
      var PV = typeof VV;
      return !("number" != PV && "symbol" != PV && "boolean" != PV && null != VV && !pV(VV)) || (IV.test(VV) || !fV.test(VV) || null != XV && VV in Object(XV))
    }
  },
  6828: VV => {
    VV.exports = function(VV) {
      var XV = typeof VV;
      return "string" == XV || "number" == XV || "symbol" == XV || "boolean" == XV ? "__proto__" !== VV : null === VV
    }
  },
  6729: (VV, XV, PV) => {
    var tV = PV(6732),
      pV = function() {
        var VV = /[^.]+$/.exec(tV && tV.keys && tV.keys.IE_PROTO || "");
        return VV ? "Symbol(src)_1." + VV : ""
      }();
    VV.exports = function(VV) {
      return !!pV && pV in VV
    }
  },
  7226: VV => {
    var XV = Object.prototype;
    VV.exports = function(VV) {
      var PV = VV && VV.constructor;
      return VV === ("function" == typeof PV && PV.prototype || XV)
    }
  },
  7282: (VV, XV, PV) => {
    var tV = PV(6545);
    VV.exports = function(VV) {
      return VV === VV && !tV(VV)
    }
  },
  6773: VV => {
    VV.exports = function() {
      this.__data__ = [], this.size = 0
    }
  },
  6775: (VV, XV, PV) => {
    var tV = PV(6779),
      pV = Array.prototype.splice;
    VV.exports = function(VV) {
      var XV = this.__data__,
        PV = tV(XV, VV);
      return !(PV < 0) && (PV == XV.length - 1 ? XV.pop() : pV.call(XV, PV, 1), --this.size, !0)
    }
  },
  6795: (VV, XV, PV) => {
    var tV = PV(6779);
    VV.exports = function(VV) {
      var XV = this.__data__,
        PV = tV(XV, VV);
      return PV < 0 ? void 0 : XV[PV][1]
    }
  },
  6803: (VV, XV, PV) => {
    var tV = PV(6779);
    VV.exports = function(VV) {
      return tV(this.__data__, VV) > -1
    }
  },
  6807: (VV, XV, PV) => {
    var tV = PV(6779);
    VV.exports = function(VV, XV) {
      var PV = this.__data__,
        pV = tV(PV, VV);
      return pV < 0 ? (++this.size, PV.push([VV, XV])) : PV[pV][1] = XV, this
    }
  },
  6684: (VV, XV, PV) => {
    var tV = PV(6687),
      pV = PV(6770),
      fV = PV(6811);
    VV.exports = function() {
      this.size = 0, this.__data__ = {
        hash: new tV,
        map: new(fV || pV),
        string: new tV
      }
    }
  },
  6817: (VV, XV, PV) => {
    var tV = PV(6822);
    VV.exports = function(VV) {
      var XV = tV(this, VV).delete(VV);
      return this.size -= XV ? 1 : 0, XV
    }
  },
  6831: (VV, XV, PV) => {
    var tV = PV(6822);
    VV.exports = function(VV) {
      return tV(this, VV).get(VV)
    }
  },
  6839: (VV, XV, PV) => {
    var tV = PV(6822);
    VV.exports = function(VV) {
      return tV(this, VV).has(VV)
    }
  },
  6845: (VV, XV, PV) => {
    var tV = PV(6822);
    VV.exports = function(VV, XV) {
      var PV = tV(this, VV),
        pV = PV.size;
      return PV.set(VV, XV), this.size += PV.size == pV ? 0 : 1, this
    }
  },
  7103: VV => {
    VV.exports = function(VV) {
      var XV = -1,
        PV = Array(VV.size);
      return VV.forEach((function(VV, tV) {
        PV[++XV] = [tV, VV]
      })), PV
    }
  },
  7285: VV => {
    VV.exports = function(VV, XV) {
      return function(PV) {
        return null != PV && (PV[VV] === XV && (void 0 !== XV || VV in Object(PV)))
      }
    }
  },
  6669: (VV, XV, PV) => {
    var tV = PV(6674);
    VV.exports = function(VV) {
      var XV = tV(VV, (function(VV) {
          return 500 === PV.size && PV.clear(), VV
        })),
        PV = XV.cache;
      return XV
    }
  },
  6699: (VV, XV, PV) => {
    var tV = PV(6708)(Object, "create");
    VV.exports = tV
  },
  7230: (VV, XV, PV) => {
    var tV = PV(7236)(Object.keys, Object);
    VV.exports = tV
  },
  7210: (VV, XV, PV) => {
    VV = PV.nmd(VV);
    var tV = PV(6562),
      pV = XV && !XV.nodeType && XV,
      fV = pV && VV && !VV.nodeType && VV,
      IV = fV && fV.exports === pV && tV.process,
      SV = function() {
        try {
          var VV = fV && fV.require && fV.require("util").types;
          return VV || IV && IV.binding && IV.binding("util")
        } catch (XV) {}
      }();
    VV.exports = SV
  },
  6603: VV => {
    var XV = Object.prototype.toString;
    VV.exports = function(VV) {
      return XV.call(VV)
    }
  },
  7236: VV => {
    VV.exports = function(VV, XV) {
      return function(PV) {
        return VV(XV(PV))
      }
    }
  },
  7384: (VV, XV, PV) => {
    var tV = PV(7386),
      pV = Math.max;
    VV.exports = function(VV, XV, PV) {
      return XV = pV(void 0 === XV ? VV.length - 1 : XV, 0),
        function() {
          for (var fV = arguments, IV = -1, SV = pV(fV.length - XV, 0), gV = Array(SV); ++IV < SV;) gV[IV] = fV[XV + IV];
          IV = -1;
          for (var jV = Array(XV + 1); ++IV < XV;) jV[IV] = fV[IV];
          return jV[XV] = PV(gV), tV(VV, this, jV)
        }
    }
  },
  6560: (VV, XV, PV) => {
    var tV = PV(6562),
      pV = "object" == typeof self && self && self.Object === Object && self,
      fV = tV || pV || Function("return this")();
    VV.exports = fV
  },
  7073: VV => {
    VV.exports = function(VV) {
      return this.__data__.set(VV, "__lodash_hash_undefined__"), this
    }
  },
  7081: VV => {
    VV.exports = function(VV) {
      return this.__data__.has(VV)
    }
  },
  7112: VV => {
    VV.exports = function(VV) {
      var XV = -1,
        PV = Array(VV.size);
      return VV.forEach((function(VV) {
        PV[++XV] = VV
      })), PV
    }
  },
  7390: (VV, XV, PV) => {
    var tV = PV(7396),
      pV = PV(7422)(tV);
    VV.exports = pV
  },
  7422: VV => {
    var XV = Date.now;
    VV.exports = function(VV) {
      var PV = 0,
        tV = 0;
      return function() {
        var pV = XV(),
          fV = 16 - (pV - tV);
        if (tV = pV, fV > 0) {
          if (++PV >= 800) return arguments[0]
        } else PV = 0;
        return VV.apply(void 0, arguments)
      }
    }
  },
  7015: (VV, XV, PV) => {
    var tV = PV(6770);
    VV.exports = function() {
      this.__data__ = new tV, this.size = 0
    }
  },
  7023: VV => {
    VV.exports = function(VV) {
      var XV = this.__data__,
        PV = XV.delete(VV);
      return this.size = XV.size, PV
    }
  },
  7031: VV => {
    VV.exports = function(VV) {
      return this.__data__.get(VV)
    }
  },
  7037: VV => {
    VV.exports = function(VV) {
      return this.__data__.has(VV)
    }
  },
  7040: (VV, XV, PV) => {
    var tV = PV(6770),
      pV = PV(6811),
      fV = PV(6678);
    VV.exports = function(VV, XV) {
      var PV = this.__data__;
      if (PV instanceof tV) {
        var IV = PV.__data__;
        if (!pV || IV.length < 199) return IV.push([VV, XV]), this.size = ++PV.size, this;
        PV = this.__data__ = new fV(IV)
      }
      return PV.set(VV, XV), this.size = PV.size, this
    }
  },
  7505: VV => {
    VV.exports = function(VV, XV, PV) {
      for (var tV = PV - 1, pV = VV.length; ++tV < pV;)
        if (VV[tV] === XV) return tV;
      return -1
    }
  },
  7552: (VV, XV, PV) => {
    var tV = PV(7556),
      pV = PV(7550),
      fV = PV(7558);
    VV.exports = function(VV) {
      return pV(VV) ? fV(VV) : tV(VV)
    }
  },
  6663: (VV, XV, PV) => {
    var tV = PV(6669),
      pV = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
      fV = /\\(\\)?/g,
      IV = tV((function(VV) {
        var XV = [];
        return 46 === VV.charCodeAt(0) && XV.push(""), VV.replace(pV, (function(VV, PV, tV, pV) {
          XV.push(tV ? pV.replace(fV, "$1") : PV || VV)
        })), XV
      }));
    VV.exports = IV
  },
  6857: (VV, XV, PV) => {
    var tV = PV(6580);
    VV.exports = function(VV) {
      if ("string" == typeof VV || tV(VV)) return VV;
      var XV = VV + "";
      return "0" == XV && 1 / VV == -1 / 0 ? "-0" : XV
    }
  },
  6735: VV => {
    var XV = Function.prototype.toString;
    VV.exports = function(VV) {
      if (null != VV) {
        try {
          return XV.call(VV)
        } catch (PV) {}
        try {
          return VV + ""
        } catch (PV) {}
      }
      return ""
    }
  },
  6576: VV => {
    var XV = /\s/;
    VV.exports = function(VV) {
      for (var PV = VV.length; PV-- && XV.test(VV.charAt(PV)););
      return PV
    }
  },
  7558: VV => {
    var XV = "\\ud800-\\udfff",
      PV = "[" + XV + "]",
      tV = "[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]",
      pV = "\\ud83c[\\udffb-\\udfff]",
      fV = "[^" + XV + "]",
      IV = "(?:\\ud83c[\\udde6-\\uddff]){2}",
      SV = "[\\ud800-\\udbff][\\udc00-\\udfff]",
      gV = "(?:" + tV + "|" + pV + ")" + "?",
      jV = "[\\ufe0e\\ufe0f]?",
      ZV = jV + gV + ("(?:\\u200d(?:" + [fV, IV, SV].join("|") + ")" + jV + gV + ")*"),
      cV = "(?:" + [fV + tV + "?", tV, IV, SV, PV].join("|") + ")",
      bV = RegExp(pV + "(?=" + pV + ")|" + cV + ZV, "g");
    VV.exports = function(VV) {
      return VV.match(bV) || []
    }
  },
  7405: VV => {
    VV.exports = function(VV) {
      return function() {
        return VV
      }
    }
  },
  6538: (VV, XV, PV) => {
    var tV = PV(6545),
      pV = PV(6552),
      fV = PV(6568),
      IV = Math.max,
      SV = Math.min;
    VV.exports = function(VV, XV, PV) {
      var gV, jV, ZV, cV, bV, kV, LV = 0,
        TV = !1,
        wV = !1,
        nV = !0;
      if ("function" != typeof VV) throw new TypeError("Expected a function");

      function eV(XV) {
        var PV = gV,
          tV = jV;
        return gV = jV = void 0, LV = XV, cV = VV.apply(tV, PV)
      }

      function sV(VV) {
        var PV = VV - kV;
        return void 0 === kV || PV >= XV || PV < 0 || wV && VV - LV >= ZV
      }

      function YV() {
        var VV = pV();
        if (sV(VV)) return UV(VV);
        bV = setTimeout(YV, function(VV) {
          var PV = XV - (VV - kV);
          return wV ? SV(PV, ZV - (VV - LV)) : PV
        }(VV))
      }

      function UV(VV) {
        return bV = void 0, nV && gV ? eV(VV) : (gV = jV = void 0, cV)
      }

      function CV() {
        var VV = pV(),
          PV = sV(VV);
        if (gV = arguments, jV = this, kV = VV, PV) {
          if (void 0 === bV) return function(VV) {
            return LV = VV, bV = setTimeout(YV, XV), TV ? eV(VV) : cV
          }(kV);
          if (wV) return clearTimeout(bV), bV = setTimeout(YV, XV), eV(kV)
        }
        return void 0 === bV && (bV = setTimeout(YV, XV)), cV
      }
      return XV = fV(XV) || 0, tV(PV) && (TV = !!PV.leading, ZV = (wV = "maxWait" in PV) ? IV(fV(PV.maxWait) || 0, XV) : ZV, nV = "trailing" in PV ? !!PV.trailing : nV), CV.cancel = function() {
        void 0 !== bV && clearTimeout(bV), LV = 0, gV = kV = jV = bV = void 0
      }, CV.flush = function() {
        return void 0 === bV ? cV : UV(pV())
      }, CV
    }
  },
  6786: VV => {
    VV.exports = function(VV, XV) {
      return VV === XV || VV !== VV && XV !== XV
    }
  },
  7715: (VV, XV, PV) => {
    var tV = PV(7717),
      pV = PV(7720),
      fV = PV(6994),
      IV = PV(6621),
      SV = PV(6936);
    VV.exports = function(VV, XV, PV) {
      var gV = IV(VV) ? tV : pV;
      return PV && SV(VV, XV, PV) && (XV = void 0), gV(VV, fV(XV, 3))
    }
  },
  7784: (VV, XV, PV) => {
    var tV = PV(7790)(PV(7792));
    VV.exports = tV
  },
  7792: (VV, XV, PV) => {
    var tV = PV(7496),
      pV = PV(6994),
      fV = PV(7801),
      IV = Math.max;
    VV.exports = function(VV, XV, PV) {
      var SV = null == VV ? 0 : VV.length;
      if (!SV) return -1;
      var gV = null == PV ? 0 : fV(PV);
      return gV < 0 && (gV = IV(SV + gV, 0)), tV(VV, pV(XV, 3), gV)
    }
  },
  7651: (VV, XV, PV) => {
    var tV = PV(6961),
      pV = PV(7656);
    VV.exports = function(VV, XV) {
      return tV(pV(VV, XV), 1)
    }
  },
  6634: (VV, XV, PV) => {
    var tV = PV(6643);
    VV.exports = function(VV, XV, PV) {
      var pV = null == VV ? void 0 : tV(VV, XV);
      return void 0 === pV ? PV : pV
    }
  },
  7293: (VV, XV, PV) => {
    var tV = PV(7299),
      pV = PV(7303);
    VV.exports = function(VV, XV) {
      return null != VV && pV(VV, XV, tV)
    }
  },
  7311: VV => {
    VV.exports = function(VV) {
      return VV
    }
  },
  6975: (VV, XV, PV) => {
    var tV = PV(6981),
      pV = PV(6611),
      fV = Object.prototype,
      IV = fV.hasOwnProperty,
      SV = fV.propertyIsEnumerable,
      gV = tV(function() {
        return arguments
      }()) ? tV : function(VV) {
        return pV(VV) && IV.call(VV, "callee") && !SV.call(VV, "callee")
      };
    VV.exports = gV
  },
  6621: VV => {
    var XV = Array.isArray;
    VV.exports = XV
  },
  6938: (VV, XV, PV) => {
    var tV = PV(6723),
      pV = PV(6943);
    VV.exports = function(VV) {
      return null != VV && pV(VV.length) && !tV(VV)
    }
  },
  7752: (VV, XV, PV) => {
    var tV = PV(6589),
      pV = PV(6611);
    VV.exports = function(VV) {
      return !0 === VV || !1 === VV || pV(VV) && "[object Boolean]" == tV(VV)
    }
  },
  7177: (VV, XV, PV) => {
    VV = PV.nmd(VV);
    var tV = PV(6560),
      pV = PV(7179),
      fV = XV && !XV.nodeType && XV,
      IV = fV && VV && !VV.nodeType && VV,
      SV = IV && IV.exports === fV ? tV.Vc : void 0,
      gV = (SV ? SV.isBuffer : void 0) || pV;
    VV.exports = gV
  },
  7659: (VV, XV, PV) => {
    var tV = PV(7046);
    VV.exports = function(VV, XV) {
      return tV(VV, XV)
    }
  },
  6723: (VV, XV, PV) => {
    var tV = PV(6589),
      pV = PV(6545);
    VV.exports = function(VV) {
      if (!pV(VV)) return !1;
      var XV = tV(VV);
      return "[object Function]" == XV || "[object GeneratorFunction]" == XV || "[object AsyncFunction]" == XV || "[object Proxy]" == XV
    }
  },
  6943: VV => {
    VV.exports = function(VV) {
      return "number" == typeof VV && VV > -1 && VV % 1 == 0 && VV <= 9007199254740991
    }
  },
  6627: (VV, XV, PV) => {
    var tV = PV(6631);
    VV.exports = function(VV) {
      return tV(VV) && VV != +VV
    }
  },
  6865: VV => {
    VV.exports = function(VV) {
      return null == VV
    }
  },
  6631: (VV, XV, PV) => {
    var tV = PV(6589),
      pV = PV(6611);
    VV.exports = function(VV) {
      return "number" == typeof VV || pV(VV) && "[object Number]" == tV(VV)
    }
  },
  6545: VV => {
    VV.exports = function(VV) {
      var XV = typeof VV;
      return null != VV && ("object" == XV || "function" == XV)
    }
  },
  6611: VV => {
    VV.exports = function(VV) {
      return null != VV && "object" == typeof VV
    }
  },
  7744: (VV, XV, PV) => {
    var tV = PV(6589),
      pV = PV(7747),
      fV = PV(6611),
      IV = Function.prototype,
      SV = Object.prototype,
      gV = IV.toString,
      jV = SV.hasOwnProperty,
      ZV = gV.call(Object);
    VV.exports = function(VV) {
      if (!fV(VV) || "[object Object]" != tV(VV)) return !1;
      var XV = pV(VV);
      if (null === XV) return !0;
      var PV = jV.call(XV, "constructor") && XV.constructor;
      return "function" == typeof PV && PV instanceof PV && gV.call(PV) == ZV
    }
  },
  6619: (VV, XV, PV) => {
    var tV = PV(6589),
      pV = PV(6621),
      fV = PV(6611);
    VV.exports = function(VV) {
      return "string" == typeof VV || !pV(VV) && fV(VV) && "[object String]" == tV(VV)
    }
  },
  6580: (VV, XV, PV) => {
    var tV = PV(6589),
      pV = PV(6611);
    VV.exports = function(VV) {
      return "symbol" == typeof VV || pV(VV) && "[object Symbol]" == tV(VV)
    }
  },
  7187: (VV, XV, PV) => {
    var tV = PV(7195),
      pV = PV(7203),
      fV = PV(7210),
      IV = fV && fV.isTypedArray,
      SV = IV ? pV(IV) : tV;
    VV.exports = SV
  },
  7161: (VV, XV, PV) => {
    var tV = PV(7168),
      pV = PV(7218),
      fV = PV(6938);
    VV.exports = function(VV) {
      return fV(VV) ? tV(VV) : pV(VV)
    }
  },
  7735: VV => {
    VV.exports = function(VV) {
      var XV = null == VV ? 0 : VV.length;
      return XV ? VV[XV - 1] : void 0
    }
  },
  7656: (VV, XV, PV) => {
    var tV = PV(6854),
      pV = PV(6994),
      fV = PV(7337),
      IV = PV(6621);
    VV.exports = function(VV, XV) {
      return (IV(VV) ? tV : fV)(VV, pV(XV, 3))
    }
  },
  7706: (VV, XV, PV) => {
    var tV = PV(7712),
      pV = PV(7344),
      fV = PV(6994);
    VV.exports = function(VV, XV) {
      var PV = {};
      return XV = fV(XV, 3), pV(VV, (function(VV, pV, fV) {
        tV(PV, pV, XV(VV, pV, fV))
      })), PV
    }
  },
  7629: (VV, XV, PV) => {
    var tV = PV(7631),
      pV = PV(7638),
      fV = PV(7311);
    VV.exports = function(VV) {
      return VV && VV.length ? tV(VV, fV, pV) : void 0
    }
  },
  6674: (VV, XV, PV) => {
    var tV = PV(6678);

    function pV(VV, XV) {
      if ("function" != typeof VV || null != XV && "function" != typeof XV) throw new TypeError("Expected a function");
      var PV = function() {
        var tV = arguments,
          pV = XV ? XV.apply(this, tV) : tV[0],
          fV = PV.cache;
        if (fV.has(pV)) return fV.get(pV);
        var IV = VV.apply(this, tV);
        return PV.cache = fV.set(pV, IV) || fV, IV
      };
      return PV.cache = new(pV.Cache || tV), PV
    }
    pV.Cache = tV, VV.exports = pV
  },
  7640: (VV, XV, PV) => {
    var tV = PV(7631),
      pV = PV(7645),
      fV = PV(7311);
    VV.exports = function(VV) {
      return VV && VV.length ? tV(VV, fV, pV) : void 0
    }
  },
  7515: VV => {
    VV.exports = function() {}
  },
  6552: (VV, XV, PV) => {
    var tV = PV(6560);
    VV.exports = function() {
      return tV.Date.now()
    }
  },
  7319: (VV, XV, PV) => {
    var tV = PV(7328),
      pV = PV(7333),
      fV = PV(6660),
      IV = PV(6857);
    VV.exports = function(VV) {
      return fV(VV) ? tV(IV(VV)) : pV(VV)
    }
  },
  6924: (VV, XV, PV) => {
    var tV = PV(6926)();
    VV.exports = tV
  },
  7770: (VV, XV, PV) => {
    var tV = PV(7086),
      pV = PV(6994),
      fV = PV(7774),
      IV = PV(6621),
      SV = PV(6936);
    VV.exports = function(VV, XV, PV) {
      var gV = IV(VV) ? tV : fV;
      return PV && SV(VV, XV, PV) && (XV = void 0), gV(VV, pV(XV, 3))
    }
  },
  6958: (VV, XV, PV) => {
    var tV = PV(6961),
      pV = PV(6987),
      fV = PV(7382),
      IV = PV(6936),
      SV = fV((function(VV, XV) {
        if (null == VV) return [];
        var PV = XV.length;
        return PV > 1 && IV(VV, XV[0], XV[1]) ? XV = [] : PV > 2 && IV(XV[0], XV[1], XV[2]) && (XV = [XV[0]]), pV(VV, tV(XV, 1), [])
      }));
    VV.exports = SV
  },
  7157: VV => {
    VV.exports = function() {
      return []
    }
  },
  7179: VV => {
    VV.exports = function() {
      return !1
    }
  },
  6530: (VV, XV, PV) => {
    var tV = PV(6538),
      pV = PV(6545);
    VV.exports = function(VV, XV, PV) {
      var fV = !0,
        IV = !0;
      if ("function" != typeof VV) throw new TypeError("Expected a function");
      return pV(PV) && (fV = "leading" in PV ? !!PV.leading : fV, IV = "trailing" in PV ? !!PV.trailing : IV), tV(VV, XV, {
        leading: fV,
        maxWait: XV,
        trailing: IV
      })
    }
  },
  6951: (VV, XV, PV) => {
    var tV = PV(6568),
      pV = 1 / 0;
    VV.exports = function(VV) {
      return VV ? (VV = tV(VV)) === pV || VV === -1 / 0 ? 17976931348623157e292 * (VV < 0 ? -1 : 1) : VV === VV ? VV : 0 : 0 === VV ? VV : 0
    }
  },
  7801: (VV, XV, PV) => {
    var tV = PV(6951);
    VV.exports = function(VV) {
      var XV = tV(VV),
        PV = XV % 1;
      return XV === XV ? PV ? XV - PV : XV : 0
    }
  },
  6568: (VV, XV, PV) => {
    var tV = PV(6571),
      pV = PV(6545),
      fV = PV(6580),
      IV = /^[-+]0x[0-9a-f]+$/i,
      SV = /^0b[01]+$/i,
      gV = /^0o[0-7]+$/i,
      jV = parseInt;
    VV.exports = function(VV) {
      if ("number" == typeof VV) return VV;
      if (fV(VV)) return NaN;
      if (pV(VV)) {
        var XV = "function" == typeof VV.valueOf ? VV.valueOf() : VV;
        VV = pV(XV) ? XV + "" : XV
      }
      if ("string" != typeof VV) return 0 === VV ? VV : +VV;
      VV = tV(VV);
      var PV = SV.test(VV);
      return PV || gV.test(VV) ? jV(VV.slice(2), PV ? 2 : 8) : IV.test(VV) ? NaN : +VV
    }
  },
  6848: (VV, XV, PV) => {
    var tV = PV(6850);
    VV.exports = function(VV) {
      return null == VV ? "" : tV(VV)
    }
  },
  7475: (VV, XV, PV) => {
    var tV = PV(6994),
      pV = PV(7477);
    VV.exports = function(VV, XV) {
      return VV && VV.length ? pV(VV, tV(XV, 2)) : []
    }
  },
  7530: (VV, XV, PV) => {
    var tV = PV(7532)("toUpperCase");
    VV.exports = tV
  },
  7588: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => vX
    });
    var tV = PV(70),
      pV = PV(6410),
      fV = PV.n(pV);
    const {
      getOwnPropertyNames: IV,
      getOwnPropertySymbols: SV
    } = Object, {
      hasOwnProperty: gV
    } = Object.prototype;

    function jV(VV, XV) {
      return function(PV, tV, pV) {
        return VV(PV, tV, pV) && XV(PV, tV, pV)
      }
    }

    function ZV(VV) {
      return function(XV, PV, tV) {
        if (!XV || !PV || "object" !== typeof XV || "object" !== typeof PV) return VV(XV, PV, tV);
        const {
          cache: pV
        } = tV, fV = pV.get(XV), IV = pV.get(PV);
        if (fV && IV) return fV === PV && IV === XV;
        pV.set(XV, PV), pV.set(PV, XV);
        const SV = VV(XV, PV, tV);
        return pV.delete(XV), pV.delete(PV), SV
      }
    }

    function cV(VV) {
      return IV(VV).concat(SV(VV))
    }
    const bV = Object.hasOwn || ((VV, XV) => gV.call(VV, XV));

    function kV(VV, XV) {
      return VV === XV || !VV && !XV && VV !== VV && XV !== XV
    }
    const {
      getOwnPropertyDescriptor: LV,
      keys: TV
    } = Object;

    function wV(VV, XV) {
      return VV.byteLength === XV.byteLength && WV(new Uint8Array(VV), new Uint8Array(XV))
    }

    function nV(VV, XV, PV) {
      let tV = VV.length;
      if (XV.length !== tV) return !1;
      for (; tV-- > 0;)
        if (!PV.equals(VV[tV], XV[tV], tV, tV, VV, XV, PV)) return !1;
      return !0
    }

    function eV(VV, XV) {
      return VV.byteLength === XV.byteLength && WV(new Uint8Array(VV.buffer, VV.byteOffset, VV.byteLength), new Uint8Array(XV.buffer, XV.byteOffset, XV.byteLength))
    }

    function sV(VV, XV) {
      return kV(VV.getTime(), XV.getTime())
    }

    function YV(VV, XV) {
      return VV.name === XV.name && VV.message === XV.message && VV.cause === XV.cause && VV.stack === XV.stack
    }

    function UV(VV, XV) {
      return VV === XV
    }

    function CV(VV, XV, PV) {
      const tV = VV.size;
      if (tV !== XV.size) return !1;
      if (!tV) return !0;
      const pV = new Array(tV),
        fV = VV.entries();
      let IV, SV, gV = 0;
      for (;
        (IV = fV.next()) && !IV.done;) {
        const tV = XV.entries();
        let fV = !1,
          jV = 0;
        for (;
          (SV = tV.next()) && !SV.done;) {
          if (pV[jV]) {
            jV++;
            continue
          }
          const tV = IV.value,
            ZV = SV.value;
          if (PV.equals(tV[0], ZV[0], gV, jV, VV, XV, PV) && PV.equals(tV[1], ZV[1], tV[0], ZV[0], VV, XV, PV)) {
            fV = pV[jV] = !0;
            break
          }
          jV++
        }
        if (!fV) return !1;
        gV++
      }
      return !0
    }
    const lV = kV;

    function EV(VV, XV, PV) {
      const tV = TV(VV);
      let pV = tV.length;
      if (TV(XV).length !== pV) return !1;
      for (; pV-- > 0;)
        if (!aV(VV, XV, PV, tV[pV])) return !1;
      return !0
    }

    function OV(VV, XV, PV) {
      const tV = cV(VV);
      let pV, fV, IV, SV = tV.length;
      if (cV(XV).length !== SV) return !1;
      for (; SV-- > 0;) {
        if (pV = tV[SV], !aV(VV, XV, PV, pV)) return !1;
        if (fV = LV(VV, pV), IV = LV(XV, pV), (fV || IV) && (!fV || !IV || fV.configurable !== IV.configurable || fV.enumerable !== IV.enumerable || fV.writable !== IV.writable)) return !1
      }
      return !0
    }

    function FV(VV, XV) {
      return kV(VV.valueOf(), XV.valueOf())
    }

    function KV(VV, XV) {
      return VV.source === XV.source && VV.flags === XV.flags
    }

    function rV(VV, XV, PV) {
      const tV = VV.size;
      if (tV !== XV.size) return !1;
      if (!tV) return !0;
      const pV = new Array(tV),
        fV = VV.values();
      let IV, SV;
      for (;
        (IV = fV.next()) && !IV.done;) {
        const tV = XV.values();
        let fV = !1,
          gV = 0;
        for (;
          (SV = tV.next()) && !SV.done;) {
          if (!pV[gV] && PV.equals(IV.value, SV.value, IV.value, SV.value, VV, XV, PV)) {
            fV = pV[gV] = !0;
            break
          }
          gV++
        }
        if (!fV) return !1
      }
      return !0
    }

    function WV(VV, XV) {
      let PV = VV.byteLength;
      if (XV.byteLength !== PV || VV.byteOffset !== XV.byteOffset) return !1;
      for (; PV-- > 0;)
        if (VV[PV] !== XV[PV]) return !1;
      return !0
    }

    function dV(VV, XV) {
      return VV.hostname === XV.hostname && VV.pathname === XV.pathname && VV.protocol === XV.protocol && VV.port === XV.port && VV.hash === XV.hash && VV.username === XV.username && VV.password === XV.password
    }

    function aV(VV, XV, PV, tV) {
      return !("_owner" !== tV && "__o" !== tV && "__v" !== tV || !VV.$$typeof && !XV.$$typeof) || bV(XV, tV) && PV.equals(VV[tV], XV[tV], tV, tV, VV, XV, PV)
    }
    const iV = {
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
      zV = Object.prototype.toString;

    function uV(VV) {
      let {
        areArrayBuffersEqual: XV,
        areArraysEqual: PV,
        areDataViewsEqual: tV,
        areDatesEqual: pV,
        areErrorsEqual: fV,
        areFunctionsEqual: IV,
        areMapsEqual: SV,
        areNumbersEqual: gV,
        areObjectsEqual: jV,
        arePrimitiveWrappersEqual: ZV,
        areRegExpsEqual: cV,
        areSetsEqual: bV,
        areTypedArraysEqual: kV,
        areUrlsEqual: LV,
        unknownTagComparators: TV
      } = VV;
      return function(VV, wV, nV) {
        if (VV === wV) return !0;
        if (null == VV || null == wV) return !1;
        const eV = typeof VV;
        if (eV !== typeof wV) return !1;
        if ("object" !== eV) return "number" === eV ? gV(VV, wV, nV) : "function" === eV && IV(VV, wV, nV);
        const sV = VV.constructor;
        if (sV !== wV.constructor) return !1;
        if (sV === Object) return jV(VV, wV, nV);
        if (Array.isArray(VV)) return PV(VV, wV, nV);
        if (sV === Date) return pV(VV, wV, nV);
        if (sV === RegExp) return cV(VV, wV, nV);
        if (sV === Map) return SV(VV, wV, nV);
        if (sV === Set) return bV(VV, wV, nV);
        const YV = zV.call(VV);
        if ("[object Date]" === YV) return pV(VV, wV, nV);
        if ("[object RegExp]" === YV) return cV(VV, wV, nV);
        if ("[object Map]" === YV) return SV(VV, wV, nV);
        if ("[object Set]" === YV) return bV(VV, wV, nV);
        if ("[object Object]" === YV) return "function" !== typeof VV.then && "function" !== typeof wV.then && jV(VV, wV, nV);
        if ("[object URL]" === YV) return LV(VV, wV, nV);
        if ("[object Error]" === YV) return fV(VV, wV, nV);
        if ("[object Arguments]" === YV) return jV(VV, wV, nV);
        if (iV[YV]) return kV(VV, wV, nV);
        if ("[object ArrayBuffer]" === YV) return XV(VV, wV, nV);
        if ("[object DataView]" === YV) return tV(VV, wV, nV);
        if ("[object Boolean]" === YV || "[object Number]" === YV || "[object String]" === YV) return ZV(VV, wV, nV);
        if (TV) {
          let XV = TV[YV];
          if (!XV) {
            const PV = null != (UV = VV) ? UV[Symbol.toStringTag] : void 0;
            PV && (XV = TV[PV])
          }
          if (XV) return XV(VV, wV, nV)
        }
        var UV;
        return !1
      }
    }
    const vV = DV();
    DV({
      strict: !0
    }), DV({
      circular: !0
    }), DV({
      circular: !0,
      strict: !0
    }), DV({
      createInternalComparator: () => kV
    }), DV({
      strict: !0,
      createInternalComparator: () => kV
    }), DV({
      circular: !0,
      createInternalComparator: () => kV
    }), DV({
      circular: !0,
      createInternalComparator: () => kV,
      strict: !0
    });

    function DV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        circular: XV = !1,
        createInternalComparator: PV,
        createState: tV,
        strict: pV = !1
      } = VV, fV = function(VV) {
        let {
          circular: XV,
          createCustomConfig: PV,
          strict: tV
        } = VV, pV = {
          areArrayBuffersEqual: wV,
          areArraysEqual: tV ? OV : nV,
          areDataViewsEqual: eV,
          areDatesEqual: sV,
          areErrorsEqual: YV,
          areFunctionsEqual: UV,
          areMapsEqual: tV ? jV(CV, OV) : CV,
          areNumbersEqual: lV,
          areObjectsEqual: tV ? OV : EV,
          arePrimitiveWrappersEqual: FV,
          areRegExpsEqual: KV,
          areSetsEqual: tV ? jV(rV, OV) : rV,
          areTypedArraysEqual: tV ? jV(WV, OV) : WV,
          areUrlsEqual: dV,
          unknownTagComparators: void 0
        };
        if (PV && (pV = Object.assign({}, pV, PV(pV))), XV) {
          const VV = ZV(pV.areArraysEqual),
            XV = ZV(pV.areMapsEqual),
            PV = ZV(pV.areObjectsEqual),
            tV = ZV(pV.areSetsEqual);
          pV = Object.assign({}, pV, {
            areArraysEqual: VV,
            areMapsEqual: XV,
            areObjectsEqual: PV,
            areSetsEqual: tV
          })
        }
        return pV
      }(VV), IV = uV(fV);
      var SV;
      return function(VV) {
        let {
          circular: XV,
          comparator: PV,
          createState: tV,
          equals: pV,
          strict: fV
        } = VV;
        if (tV) return function(VV, IV) {
          const {
            cache: SV = (XV ? new WeakMap : void 0),
            meta: gV
          } = tV();
          return PV(VV, IV, {
            cache: SV,
            equals: pV,
            meta: gV,
            strict: fV
          })
        };
        if (XV) return function(VV, XV) {
          return PV(VV, XV, {
            cache: new WeakMap,
            equals: pV,
            meta: void 0,
            strict: fV
          })
        };
        const IV = {
          cache: void 0,
          equals: pV,
          meta: void 0,
          strict: fV
        };
        return function(VV, XV) {
          return PV(VV, XV, IV)
        }
      }({
        circular: XV,
        comparator: IV,
        createState: tV,
        equals: PV ? PV(IV) : (SV = IV, function(VV, XV, PV, tV, pV, fV, IV) {
          return SV(VV, XV, IV)
        }),
        strict: pV
      })
    }

    function BV(VV) {
      var XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        PV = -1;
      requestAnimationFrame((function tV(pV) {
        PV < 0 && (PV = pV), pV - PV > XV ? (VV(pV), PV = -1) : function(VV) {
          "undefined" !== typeof requestAnimationFrame && requestAnimationFrame(VV)
        }(tV)
      }))
    }

    function QV(VV) {
      return QV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, QV(VV)
    }

    function oV(VV) {
      return function(VV) {
        if (Array.isArray(VV)) return VV
      }(VV) || function(VV) {
        if ("undefined" !== typeof Symbol && null != VV[Symbol.iterator] || null != VV["@@iterator"]) return Array.from(VV)
      }(VV) || function(VV, XV) {
        if (!VV) return;
        if ("string" === typeof VV) return hV(VV, XV);
        var PV = Object.prototype.toString.call(VV).slice(8, -1);
        "Object" === PV && VV.constructor && (PV = VV.constructor.name);
        if ("Map" === PV || "Set" === PV) return Array.from(VV);
        if ("Arguments" === PV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(PV)) return hV(VV, XV)
      }(VV) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function hV(VV, XV) {
      (null == XV || XV > VV.length) && (XV = VV.length);
      for (var PV = 0, tV = new Array(XV); PV < XV; PV++) tV[PV] = VV[PV];
      return tV
    }

    function qV() {
      var VV = function() {
          return null
        },
        XV = !1,
        PV = function PV(tV) {
          if (!XV) {
            if (Array.isArray(tV)) {
              if (!tV.length) return;
              var pV = oV(tV),
                fV = pV[0],
                IV = pV.slice(1);
              return "number" === typeof fV ? void BV(PV.bind(null, IV), fV) : (PV(fV), void BV(PV.bind(null, IV)))
            }
            "object" === QV(tV) && VV(tV), "function" === typeof tV && tV()
          }
        };
      return {
        stop: function() {
          XV = !0
        },
        start: function(VV) {
          XV = !1, PV(VV)
        },
        subscribe: function(XV) {
          return VV = XV,
            function() {
              VV = function() {
                return null
              }
            }
        }
      }
    }

    function GV(VV) {
      return GV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, GV(VV)
    }

    function JV(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function NV(VV) {
      for (var XV = 1; XV < arguments.length; XV++) {
        var PV = null != arguments[XV] ? arguments[XV] : {};
        XV % 2 ? JV(Object(PV), !0).forEach((function(XV) {
          RV(VV, XV, PV[XV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : JV(Object(PV)).forEach((function(XV) {
          Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
        }))
      }
      return VV
    }

    function RV(VV, XV, PV) {
      return (XV = function(VV) {
        var XV = function(VV, XV) {
          if ("object" !== GV(VV) || null === VV) return VV;
          var PV = VV[Symbol.toPrimitive];
          if (void 0 !== PV) {
            var tV = PV.call(VV, XV || "default");
            if ("object" !== GV(tV)) return tV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === XV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" === GV(XV) ? XV : String(XV)
      }(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }
    var MV = function(VV) {
        return VV
      },
      AV = function(VV, XV) {
        return Object.keys(XV).reduce((function(PV, tV) {
          return NV(NV({}, PV), {}, RV({}, tV, VV(tV, XV[tV])))
        }), {})
      },
      yV = function(VV, XV, PV) {
        return VV.map((function(VV) {
          return "".concat((tV = VV, tV.replace(/([A-Z])/g, (function(VV) {
            return "-".concat(VV.toLowerCase())
          }))), " ").concat(XV, "ms ").concat(PV);
          var tV
        })).join(",")
      };

    function xV(VV, XV) {
      return function(VV) {
        if (Array.isArray(VV)) return VV
      }(VV) || function(VV, XV) {
        var PV = null == VV ? null : "undefined" != typeof Symbol && VV[Symbol.iterator] || VV["@@iterator"];
        if (null != PV) {
          var tV, pV, fV, IV, SV = [],
            gV = !0,
            jV = !1;
          try {
            if (fV = (PV = PV.call(VV)).next, 0 === XV) {
              if (Object(PV) !== PV) return;
              gV = !1
            } else
              for (; !(gV = (tV = fV.call(PV)).done) && (SV.push(tV.value), SV.length !== XV); gV = !0);
          } catch (VV) {
            jV = !0, pV = VV
          } finally {
            try {
              if (!gV && null != PV.return && (IV = PV.return(), Object(IV) !== IV)) return
            } finally {
              if (jV) throw pV
            }
          }
          return SV
        }
      }(VV, XV) || mV(VV, XV) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function HV(VV) {
      return function(VV) {
        if (Array.isArray(VV)) return VX(VV)
      }(VV) || function(VV) {
        if ("undefined" !== typeof Symbol && null != VV[Symbol.iterator] || null != VV["@@iterator"]) return Array.from(VV)
      }(VV) || mV(VV) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function mV(VV, XV) {
      if (VV) {
        if ("string" === typeof VV) return VX(VV, XV);
        var PV = Object.prototype.toString.call(VV).slice(8, -1);
        return "Object" === PV && VV.constructor && (PV = VV.constructor.name), "Map" === PV || "Set" === PV ? Array.from(VV) : "Arguments" === PV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(PV) ? VX(VV, XV) : void 0
      }
    }

    function VX(VV, XV) {
      (null == XV || XV > VV.length) && (XV = VV.length);
      for (var PV = 0, tV = new Array(XV); PV < XV; PV++) tV[PV] = VV[PV];
      return tV
    }
    var XX = 1e-4,
      PX = function(VV, XV) {
        return [0, 3 * VV, 3 * XV - 6 * VV, 3 * VV - 3 * XV + 1]
      },
      tX = function(VV, XV) {
        return VV.map((function(VV, PV) {
          return VV * Math.pow(XV, PV)
        })).reduce((function(VV, XV) {
          return VV + XV
        }))
      },
      pX = function(VV, XV) {
        return function(PV) {
          var tV = PX(VV, XV);
          return tX(tV, PV)
        }
      },
      fX = function() {
        for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
        var tV = XV[0],
          pV = XV[1],
          fV = XV[2],
          IV = XV[3];
        if (1 === XV.length) switch (XV[0]) {
          case "linear":
            tV = 0, pV = 0, fV = 1, IV = 1;
            break;
          case "ease":
            tV = .25, pV = .1, fV = .25, IV = 1;
            break;
          case "ease-in":
            tV = .42, pV = 0, fV = 1, IV = 1;
            break;
          case "ease-out":
            tV = .42, pV = 0, fV = .58, IV = 1;
            break;
          case "ease-in-out":
            tV = 0, pV = 0, fV = .58, IV = 1;
            break;
          default:
            var SV = XV[0].split("(");
            if ("cubic-bezier" === SV[0] && 4 === SV[1].split(")")[0].split(",").length) {
              var gV = xV(SV[1].split(")")[0].split(",").map((function(VV) {
                return parseFloat(VV)
              })), 4);
              tV = gV[0], pV = gV[1], fV = gV[2], IV = gV[3]
            }
        } [tV, fV, pV, IV].every((function(VV) {
          return "number" === typeof VV && VV >= 0 && VV <= 1
        }));
        var jV, ZV, cV = pX(tV, fV),
          bV = pX(pV, IV),
          kV = (jV = tV, ZV = fV, function(VV) {
            var XV = PX(jV, ZV),
              PV = [].concat(HV(XV.map((function(VV, XV) {
                return VV * XV
              })).slice(1)), [0]);
            return tX(PV, VV)
          }),
          LV = function(VV) {
            for (var XV, PV = VV > 1 ? 1 : VV, tV = PV, pV = 0; pV < 8; ++pV) {
              var fV = cV(tV) - PV,
                IV = kV(tV);
              if (Math.abs(fV - PV) < XX || IV < XX) return bV(tV);
              tV = (XV = tV - fV / IV) > 1 ? 1 : XV < 0 ? 0 : XV
            }
            return bV(tV)
          };
        return LV.isStepper = !1, LV
      },
      IX = function() {
        for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
        var tV = XV[0];
        if ("string" === typeof tV) switch (tV) {
          case "ease":
          case "ease-in-out":
          case "ease-out":
          case "ease-in":
          case "linear":
            return fX(tV);
          case "spring":
            return function() {
              var VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                XV = VV.stiff,
                PV = void 0 === XV ? 100 : XV,
                tV = VV.damping,
                pV = void 0 === tV ? 8 : tV,
                fV = VV.dt,
                IV = void 0 === fV ? 17 : fV,
                SV = function(VV, XV, tV) {
                  var fV = tV + (-(VV - XV) * PV - tV * pV) * IV / 1e3,
                    SV = tV * IV / 1e3 + VV;
                  return Math.abs(SV - XV) < XX && Math.abs(fV) < XX ? [XV, 0] : [SV, fV]
                };
              return SV.isStepper = !0, SV.dt = IV, SV
            }();
          default:
            if ("cubic-bezier" === tV.split("(")[0]) return fX(tV)
        }
        return "function" === typeof tV ? tV : null
      };

    function SX(VV) {
      return SX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, SX(VV)
    }

    function gX(VV) {
      return function(VV) {
        if (Array.isArray(VV)) return LX(VV)
      }(VV) || function(VV) {
        if ("undefined" !== typeof Symbol && null != VV[Symbol.iterator] || null != VV["@@iterator"]) return Array.from(VV)
      }(VV) || kX(VV) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function jX(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function ZX(VV) {
      for (var XV = 1; XV < arguments.length; XV++) {
        var PV = null != arguments[XV] ? arguments[XV] : {};
        XV % 2 ? jX(Object(PV), !0).forEach((function(XV) {
          cX(VV, XV, PV[XV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : jX(Object(PV)).forEach((function(XV) {
          Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
        }))
      }
      return VV
    }

    function cX(VV, XV, PV) {
      return (XV = function(VV) {
        var XV = function(VV, XV) {
          if ("object" !== SX(VV) || null === VV) return VV;
          var PV = VV[Symbol.toPrimitive];
          if (void 0 !== PV) {
            var tV = PV.call(VV, XV || "default");
            if ("object" !== SX(tV)) return tV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === XV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" === SX(XV) ? XV : String(XV)
      }(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }

    function bX(VV, XV) {
      return function(VV) {
        if (Array.isArray(VV)) return VV
      }(VV) || function(VV, XV) {
        var PV = null == VV ? null : "undefined" != typeof Symbol && VV[Symbol.iterator] || VV["@@iterator"];
        if (null != PV) {
          var tV, pV, fV, IV, SV = [],
            gV = !0,
            jV = !1;
          try {
            if (fV = (PV = PV.call(VV)).next, 0 === XV) {
              if (Object(PV) !== PV) return;
              gV = !1
            } else
              for (; !(gV = (tV = fV.call(PV)).done) && (SV.push(tV.value), SV.length !== XV); gV = !0);
          } catch (VV) {
            jV = !0, pV = VV
          } finally {
            try {
              if (!gV && null != PV.return && (IV = PV.return(), Object(IV) !== IV)) return
            } finally {
              if (jV) throw pV
            }
          }
          return SV
        }
      }(VV, XV) || kX(VV, XV) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function kX(VV, XV) {
      if (VV) {
        if ("string" === typeof VV) return LX(VV, XV);
        var PV = Object.prototype.toString.call(VV).slice(8, -1);
        return "Object" === PV && VV.constructor && (PV = VV.constructor.name), "Map" === PV || "Set" === PV ? Array.from(VV) : "Arguments" === PV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(PV) ? LX(VV, XV) : void 0
      }
    }

    function LX(VV, XV) {
      (null == XV || XV > VV.length) && (XV = VV.length);
      for (var PV = 0, tV = new Array(XV); PV < XV; PV++) tV[PV] = VV[PV];
      return tV
    }
    var TX = function(VV, XV, PV) {
        return VV + (XV - VV) * PV
      },
      wX = function(VV) {
        return VV.from !== VV.to
      },
      nX = function VV(XV, PV, tV) {
        var pV = AV((function(VV, PV) {
          if (wX(PV)) {
            var tV = bX(XV(PV.from, PV.to, PV.sw), 2),
              pV = tV[0],
              fV = tV[1];
            return ZX(ZX({}, PV), {}, {
              from: pV,
              sw: fV
            })
          }
          return PV
        }), PV);
        return tV < 1 ? AV((function(VV, XV) {
          return wX(XV) ? ZX(ZX({}, XV), {}, {
            sw: TX(XV.sw, pV[VV].sw, tV),
            from: TX(XV.from, pV[VV].from, tV)
          }) : XV
        }), PV) : VV(XV, pV, tV - 1)
      };
    const eX = function(VV, XV, PV, tV, pV) {
      var fV, IV, SV, gV, jV = (fV = VV, IV = XV, [Object.keys(fV), Object.keys(IV)].reduce((function(VV, XV) {
          return VV.filter((function(VV) {
            return XV.includes(VV)
          }))
        }))),
        ZV = jV.reduce((function(PV, tV) {
          return ZX(ZX({}, PV), {}, cX({}, tV, [VV[tV], XV[tV]]))
        }), {}),
        cV = jV.reduce((function(PV, tV) {
          return ZX(ZX({}, PV), {}, cX({}, tV, {
            from: VV[tV],
            sw: 0,
            to: XV[tV]
          }))
        }), {}),
        bV = -1,
        kV = function() {
          return null
        };
      return kV = PV.isStepper ? function(tV) {
          SV || (SV = tV);
          var fV = (tV - SV) / PV.dt;
          cV = nX(PV, cV, fV), pV(ZX(ZX(ZX({}, VV), XV), AV((function(VV, XV) {
            return XV.from
          }), cV))), SV = tV, Object.values(cV).filter(wX).length && (bV = requestAnimationFrame(kV))
        } : function(fV) {
          gV || (gV = fV);
          var IV = (fV - gV) / tV,
            SV = AV((function(VV, XV) {
              return TX.apply(void 0, gX(XV).concat([PV(IV)]))
            }), ZV);
          if (pV(ZX(ZX(ZX({}, VV), XV), SV)), IV < 1) bV = requestAnimationFrame(kV);
          else {
            var jV = AV((function(VV, XV) {
              return TX.apply(void 0, gX(XV).concat([PV(1)]))
            }), ZV);
            pV(ZX(ZX(ZX({}, VV), XV), jV))
          }
        },
        function() {
          return requestAnimationFrame(kV),
            function() {
              cancelAnimationFrame(bV)
            }
        }
    };

    function sX(VV) {
      return sX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, sX(VV)
    }
    var YX = ["children", "sc", "duration", "attributeName", "easing", "isActive", "steps", "from", "to", "canBegin", "onAnimationEnd", "shouldReAnimate", "onAnimationReStart"];

    function UX(VV, XV) {
      if (null == VV) return {};
      var PV, tV, pV = function(VV, XV) {
        if (null == VV) return {};
        var PV, tV, pV = {},
          fV = Object.keys(VV);
        for (tV = 0; tV < fV.length; tV++) PV = fV[tV], XV.indexOf(PV) >= 0 || (pV[PV] = VV[PV]);
        return pV
      }(VV, XV);
      if (Object.getOwnPropertySymbols) {
        var fV = Object.getOwnPropertySymbols(VV);
        for (tV = 0; tV < fV.length; tV++) PV = fV[tV], XV.indexOf(PV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, PV) && (pV[PV] = VV[PV])
      }
      return pV
    }

    function CX(VV) {
      return function(VV) {
        if (Array.isArray(VV)) return lX(VV)
      }(VV) || function(VV) {
        if ("undefined" !== typeof Symbol && null != VV[Symbol.iterator] || null != VV["@@iterator"]) return Array.from(VV)
      }(VV) || function(VV, XV) {
        if (!VV) return;
        if ("string" === typeof VV) return lX(VV, XV);
        var PV = Object.prototype.toString.call(VV).slice(8, -1);
        "Object" === PV && VV.constructor && (PV = VV.constructor.name);
        if ("Map" === PV || "Set" === PV) return Array.from(VV);
        if ("Arguments" === PV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(PV)) return lX(VV, XV)
      }(VV) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function lX(VV, XV) {
      (null == XV || XV > VV.length) && (XV = VV.length);
      for (var PV = 0, tV = new Array(XV); PV < XV; PV++) tV[PV] = VV[PV];
      return tV
    }

    function EX(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function OX(VV) {
      for (var XV = 1; XV < arguments.length; XV++) {
        var PV = null != arguments[XV] ? arguments[XV] : {};
        XV % 2 ? EX(Object(PV), !0).forEach((function(XV) {
          FX(VV, XV, PV[XV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : EX(Object(PV)).forEach((function(XV) {
          Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
        }))
      }
      return VV
    }

    function FX(VV, XV, PV) {
      return (XV = rX(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }

    function KX(VV, XV) {
      for (var PV = 0; PV < XV.length; PV++) {
        var tV = XV[PV];
        tV.enumerable = tV.enumerable || !1, tV.configurable = !0, "value" in tV && (tV.writable = !0), Object.defineProperty(VV, rX(tV.key), tV)
      }
    }

    function rX(VV) {
      var XV = function(VV, XV) {
        if ("object" !== sX(VV) || null === VV) return VV;
        var PV = VV[Symbol.toPrimitive];
        if (void 0 !== PV) {
          var tV = PV.call(VV, XV || "default");
          if ("object" !== sX(tV)) return tV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === XV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" === sX(XV) ? XV : String(XV)
    }

    function WX(VV, XV) {
      return WX = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(VV, XV) {
        return VV.__proto__ = XV, VV
      }, WX(VV, XV)
    }

    function dX(VV) {
      var XV = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (VV) {
          return !1
        }
      }();
      return function() {
        var PV, tV = zX(VV);
        if (XV) {
          var pV = zX(this).constructor;
          PV = Reflect.construct(tV, arguments, pV)
        } else PV = tV.apply(this, arguments);
        return aX(this, PV)
      }
    }

    function aX(VV, XV) {
      if (XV && ("object" === sX(XV) || "function" === typeof XV)) return XV;
      if (void 0 !== XV) throw new TypeError("Derived constructors may only return object or undefined");
      return iX(VV)
    }

    function iX(VV) {
      if (void 0 === VV) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return VV
    }

    function zX(VV) {
      return zX = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(VV) {
        return VV.__proto__ || Object.getPrototypeOf(VV)
      }, zX(VV)
    }
    var uX = function(VV) {
      ! function(VV, XV) {
        if ("function" !== typeof XV && null !== XV) throw new TypeError("Super expression must either be null or a function");
        VV.prototype = Object.create(XV && XV.prototype, {
          constructor: {
            value: VV,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(VV, "prototype", {
          writable: !1
        }), XV && WX(VV, XV)
      }(IV, VV);
      var XV, PV, pV, fV = dX(IV);

      function IV(VV, XV) {
        var PV;
        ! function(VV, XV) {
          if (!(VV instanceof XV)) throw new TypeError("Cannot call a class as a function")
        }(this, IV);
        var tV = (PV = fV.call(this, VV, XV)).props,
          pV = tV.isActive,
          SV = tV.attributeName,
          gV = tV.from,
          jV = tV.to,
          ZV = tV.steps,
          cV = tV.children,
          bV = tV.duration;
        if (PV.handleStyleChange = PV.handleStyleChange.bind(iX(PV)), PV.changeStyle = PV.changeStyle.bind(iX(PV)), !pV || bV <= 0) return PV.state = {
          style: {}
        }, "function" === typeof cV && (PV.state = {
          style: jV
        }), aX(PV);
        if (ZV && ZV.length) PV.state = {
          style: ZV[0].style
        };
        else if (gV) {
          if ("function" === typeof cV) return PV.state = {
            style: gV
          }, aX(PV);
          PV.state = {
            style: SV ? FX({}, SV, gV) : gV
          }
        } else PV.state = {
          style: {}
        };
        return PV
      }
      return XV = IV, (PV = [{
        key: "componentDidMount",
        value: function() {
          var VV = this.props,
            XV = VV.isActive,
            PV = VV.canBegin;
          this.mounted = !0, XV && PV && this.runAnimation(this.props)
        }
      }, {
        key: "componentDidUpdate",
        value: function(VV) {
          var XV = this.props,
            PV = XV.isActive,
            tV = XV.canBegin,
            pV = XV.attributeName,
            fV = XV.shouldReAnimate,
            IV = XV.to,
            SV = XV.from,
            gV = this.state.style;
          if (tV)
            if (PV) {
              if (!(vV(VV.to, IV) && VV.canBegin && VV.isActive)) {
                var jV = !VV.canBegin || !VV.isActive;
                this.manager && this.manager.stop(), this.stopJSAnimation && this.stopJSAnimation();
                var ZV = jV || fV ? SV : VV.to;
                if (this.state && gV) {
                  var cV = {
                    style: pV ? FX({}, pV, ZV) : ZV
                  };
                  (pV && gV[pV] !== ZV || !pV && gV !== ZV) && this.setState(cV)
                }
                this.runAnimation(OX(OX({}, this.props), {}, {
                  from: ZV,
                  sc: 0
                }))
              }
            } else {
              var bV = {
                style: pV ? FX({}, pV, IV) : IV
              };
              this.state && gV && (pV && gV[pV] !== IV || !pV && gV !== IV) && this.setState(bV)
            }
        }
      }, {
        key: "componentWillUnmount",
        value: function() {
          this.mounted = !1;
          var VV = this.props.onAnimationEnd;
          this.unSubscribe && this.unSubscribe(), this.manager && (this.manager.stop(), this.manager = null), this.stopJSAnimation && this.stopJSAnimation(), VV && VV()
        }
      }, {
        key: "handleStyleChange",
        value: function(VV) {
          this.changeStyle(VV)
        }
      }, {
        key: "changeStyle",
        value: function(VV) {
          this.mounted && this.setState({
            style: VV
          })
        }
      }, {
        key: "runJSAnimation",
        value: function(VV) {
          var XV = this,
            PV = VV.from,
            tV = VV.to,
            pV = VV.duration,
            fV = VV.easing,
            IV = VV.sc,
            SV = VV.onAnimationEnd,
            gV = VV.onAnimationStart,
            jV = eX(PV, tV, IX(fV), pV, this.changeStyle);
          this.manager.start([gV, IV, function() {
            XV.stopJSAnimation = jV()
          }, pV, SV])
        }
      }, {
        key: "runStepAnimation",
        value: function(VV) {
          var XV = this,
            PV = VV.steps,
            tV = VV.sc,
            pV = VV.onAnimationStart,
            fV = PV[0],
            IV = fV.style,
            SV = fV.duration,
            gV = void 0 === SV ? 0 : SV;
          return this.manager.start([pV].concat(CX(PV.reduce((function(VV, tV, pV) {
            if (0 === pV) return VV;
            var fV = tV.duration,
              IV = tV.easing,
              SV = void 0 === IV ? "ease" : IV,
              gV = tV.style,
              jV = tV.properties,
              ZV = tV.onAnimationEnd,
              cV = pV > 0 ? PV[pV - 1] : tV,
              bV = jV || Object.keys(gV);
            if ("function" === typeof SV || "spring" === SV) return [].concat(CX(VV), [XV.runJSAnimation.bind(XV, {
              from: cV.style,
              to: gV,
              duration: fV,
              easing: SV
            }), fV]);
            var kV = yV(bV, fV, SV),
              LV = OX(OX(OX({}, cV.style), gV), {}, {
                transition: kV
              });
            return [].concat(CX(VV), [LV, fV, ZV]).filter(MV)
          }), [IV, Math.max(gV, tV)])), [VV.onAnimationEnd]))
        }
      }, {
        key: "runAnimation",
        value: function(VV) {
          this.manager || (this.manager = qV());
          var XV = VV.sc,
            PV = VV.duration,
            tV = VV.attributeName,
            pV = VV.to,
            fV = VV.easing,
            IV = VV.onAnimationStart,
            SV = VV.onAnimationEnd,
            gV = VV.steps,
            jV = VV.children,
            ZV = this.manager;
          if (this.unSubscribe = ZV.subscribe(this.handleStyleChange), "function" !== typeof fV && "function" !== typeof jV && "spring" !== fV)
            if (gV.length > 1) this.runStepAnimation(VV);
            else {
              var cV = tV ? FX({}, tV, pV) : pV,
                bV = yV(Object.keys(cV), PV, fV);
              ZV.start([IV, XV, OX(OX({}, cV), {}, {
                transition: bV
              }), PV, SV])
            }
          else this.runJSAnimation(VV)
        }
      }, {
        key: "render",
        value: function() {
          var VV = this.props,
            XV = VV.children,
            PV = (VV.sc, VV.duration),
            pV = (VV.attributeName, VV.easing, VV.isActive),
            fV = (VV.steps, VV.from, VV.to, VV.canBegin, VV.onAnimationEnd, VV.shouldReAnimate, VV.onAnimationReStart, UX(VV, YX)),
            IV = tV.Children.count(XV),
            SV = this.state.style;
          if ("function" === typeof XV) return XV(SV);
          if (!pV || 0 === IV || PV <= 0) return XV;
          var gV = function(VV) {
            var XV = VV.props,
              PV = XV.style,
              pV = void 0 === PV ? {} : PV,
              IV = XV.className;
            return (0, tV.cloneElement)(VV, OX(OX({}, fV), {}, {
              style: OX(OX({}, pV), SV),
              className: IV
            }))
          };
          return 1 === IV ? gV(tV.Children.only(XV)) : tV.createElement("div", null, tV.Children.map(XV, (function(VV) {
            return gV(VV)
          })))
        }
      }]) && KX(XV.prototype, PV), pV && KX(XV, pV), Object.defineProperty(XV, "prototype", {
        writable: !1
      }), IV
    }(tV.PureComponent);
    uX.displayName = "Animate", uX.defaultProps = {
      sc: 0,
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
    }, uX.propTypes = {
      from: fV().oneOfType([fV().object, fV().string]),
      to: fV().oneOfType([fV().object, fV().string]),
      attributeName: fV().string,
      duration: fV().number,
      sc: fV().number,
      easing: fV().oneOfType([fV().string, fV().func]),
      steps: fV().arrayOf(fV().shape({
        duration: fV().number.isRequired,
        style: fV().object.isRequired,
        easing: fV().oneOfType([fV().oneOf(["ease", "ease-in", "ease-out", "ease-in-out", "linear"]), fV().func]),
        properties: fV().arrayOf("string"),
        onAnimationEnd: fV().func
      })),
      children: fV().oneOfType([fV().node, fV().func]),
      isActive: fV().bool,
      canBegin: fV().bool,
      onAnimationEnd: fV().func,
      shouldReAnimate: fV().bool,
      onAnimationStart: fV().func,
      onAnimationReStart: fV().func
    };
    const vX = uX
  },
  7814: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => oV
    });
    var tV, pV = PV(70),
      fV = PV(6524),
      IV = PV(7588),
      SV = PV(6723),
      gV = PV.n(SV),
      jV = PV(7629),
      ZV = PV.n(jV),
      cV = PV(6865),
      bV = PV.n(cV),
      kV = PV(6627),
      LV = PV.n(kV),
      TV = PV(7659),
      wV = PV.n(TV),
      nV = PV(7806),
      eV = PV(7579),
      sV = PV(7440),
      YV = PV(7733),
      UV = PV(7457),
      CV = PV(6614),
      lV = PV(7605),
      EV = PV(6880),
      OV = ["layout", "type", "stroke", "connectNulls", "isRange", "ref"],
      FV = ["key"];

    function KV(VV) {
      return KV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, KV(VV)
    }

    function rV(VV, XV) {
      if (null == VV) return {};
      var PV, tV, pV = function(VV, XV) {
        if (null == VV) return {};
        var PV = {};
        for (var tV in VV)
          if (Object.prototype.hasOwnProperty.call(VV, tV)) {
            if (XV.indexOf(tV) >= 0) continue;
            PV[tV] = VV[tV]
          } return PV
      }(VV, XV);
      if (Object.getOwnPropertySymbols) {
        var fV = Object.getOwnPropertySymbols(VV);
        for (tV = 0; tV < fV.length; tV++) PV = fV[tV], XV.indexOf(PV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, PV) && (pV[PV] = VV[PV])
      }
      return pV
    }

    function WV() {
      return WV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var XV = 1; XV < arguments.length; XV++) {
          var PV = arguments[XV];
          for (var tV in PV) Object.prototype.hasOwnProperty.call(PV, tV) && (VV[tV] = PV[tV])
        }
        return VV
      }, WV.apply(this, arguments)
    }

    function dV(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function aV(VV) {
      for (var XV = 1; XV < arguments.length; XV++) {
        var PV = null != arguments[XV] ? arguments[XV] : {};
        XV % 2 ? dV(Object(PV), !0).forEach((function(XV) {
          BV(VV, XV, PV[XV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : dV(Object(PV)).forEach((function(XV) {
          Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
        }))
      }
      return VV
    }

    function iV(VV, XV) {
      for (var PV = 0; PV < XV.length; PV++) {
        var tV = XV[PV];
        tV.enumerable = tV.enumerable || !1, tV.configurable = !0, "value" in tV && (tV.writable = !0), Object.defineProperty(VV, QV(tV.key), tV)
      }
    }

    function zV(VV, XV, PV) {
      return XV = vV(XV),
        function(VV, XV) {
          if (XV && ("object" === KV(XV) || "function" === typeof XV)) return XV;
          if (void 0 !== XV) throw new TypeError("Derived constructors may only return object or undefined");
          return function(VV) {
            if (void 0 === VV) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return VV
          }(VV)
        }(VV, uV() ? Reflect.construct(XV, PV || [], vV(VV).constructor) : XV.apply(VV, PV))
    }

    function uV() {
      try {
        var VV = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (VV) {}
      return (uV = function() {
        return !!VV
      })()
    }

    function vV(VV) {
      return vV = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(VV) {
        return VV.__proto__ || Object.getPrototypeOf(VV)
      }, vV(VV)
    }

    function DV(VV, XV) {
      return DV = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(VV, XV) {
        return VV.__proto__ = XV, VV
      }, DV(VV, XV)
    }

    function BV(VV, XV, PV) {
      return (XV = QV(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }

    function QV(VV) {
      var XV = function(VV, XV) {
        if ("object" != KV(VV) || !VV) return VV;
        var PV = VV[Symbol.toPrimitive];
        if (void 0 !== PV) {
          var tV = PV.call(VV, XV || "default");
          if ("object" != KV(tV)) return tV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === XV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == KV(XV) ? XV : XV + ""
    }
    var oV = function(VV) {
      function XV() {
        var VV;
        ! function(VV, XV) {
          if (!(VV instanceof XV)) throw new TypeError("Cannot call a class as a function")
        }(this, XV);
        for (var PV = arguments.length, tV = new Array(PV), pV = 0; pV < PV; pV++) tV[pV] = arguments[pV];
        return BV(VV = zV(this, XV, [].concat(tV)), "state", {
          isAnimationFinished: !0
        }), BV(VV, "id", (0, CV.I)("recharts-area-")), BV(VV, "handleAnimationEnd", (function() {
          var XV = VV.props.onAnimationEnd;
          VV.setState({
            isAnimationFinished: !0
          }), gV()(XV) && XV()
        })), BV(VV, "handleAnimationStart", (function() {
          var XV = VV.props.onAnimationStart;
          VV.setState({
            isAnimationFinished: !1
          }), gV()(XV) && XV()
        })), VV
      }
      return function(VV, XV) {
        if ("function" !== typeof XV && null !== XV) throw new TypeError("Super expression must either be null or a function");
        VV.prototype = Object.create(XV && XV.prototype, {
          constructor: {
            value: VV,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(VV, "prototype", {
          writable: !1
        }), XV && DV(VV, XV)
      }(XV, VV), PV = XV, tV = [{
        key: "renderDots",
        value: function(VV, PV, tV) {
          var fV = this.props.isAnimationActive,
            IV = this.state.isAnimationFinished;
          if (fV && !IV) return null;
          var SV = this.props,
            gV = SV.dot,
            jV = SV.points,
            ZV = SV.dataKey,
            cV = (0, EV.c)(this.props, !1),
            bV = (0, EV.c)(gV, !0),
            kV = jV.map((function(VV, PV) {
              var tV = aV(aV(aV({
                key: "dot-".concat(PV),
                r: 3
              }, cV), bV), {}, {
                index: PV,
                cx: VV.x,
                cy: VV.y,
                dataKey: ZV,
                value: VV.value,
                payload: VV.payload,
                points: jV
              });
              return XV.renderDotItem(gV, tV)
            })),
            LV = {
              clipPath: VV ? "url(#clipPath-".concat(PV ? "" : "dots-").concat(tV, ")") : null
            };
          return pV.createElement(sV.b, WV({
            className: "recharts-area-dots"
          }, LV), kV)
        }
      }, {
        key: "renderHorizontalRect",
        value: function(VV) {
          var XV = this.props,
            PV = XV.baseLine,
            tV = XV.points,
            fV = XV.strokeWidth,
            IV = tV[0].x,
            SV = tV[tV.length - 1].x,
            gV = VV * Math.abs(IV - SV),
            jV = ZV()(tV.map((function(VV) {
              return VV.y || 0
            })));
          return (0, CV.D)(PV) && "number" === typeof PV ? jV = Math.max(PV, jV) : PV && Array.isArray(PV) && PV.length && (jV = Math.max(ZV()(PV.map((function(VV) {
            return VV.y || 0
          }))), jV)), (0, CV.D)(jV) ? pV.createElement("rect", {
            x: IV < SV ? IV : IV - gV,
            y: 0,
            width: gV,
            height: Math.floor(jV + (fV ? parseInt("".concat(fV), 10) : 1))
          }) : null
        }
      }, {
        key: "renderVerticalRect",
        value: function(VV) {
          var XV = this.props,
            PV = XV.baseLine,
            tV = XV.points,
            fV = XV.strokeWidth,
            IV = tV[0].y,
            SV = tV[tV.length - 1].y,
            gV = VV * Math.abs(IV - SV),
            jV = ZV()(tV.map((function(VV) {
              return VV.x || 0
            })));
          return (0, CV.D)(PV) && "number" === typeof PV ? jV = Math.max(PV, jV) : PV && Array.isArray(PV) && PV.length && (jV = Math.max(ZV()(PV.map((function(VV) {
            return VV.x || 0
          }))), jV)), (0, CV.D)(jV) ? pV.createElement("rect", {
            x: 0,
            y: IV < SV ? IV : IV - gV,
            width: jV + (fV ? parseInt("".concat(fV), 10) : 1),
            height: Math.floor(gV)
          }) : null
        }
      }, {
        key: "renderClipRect",
        value: function(VV) {
          return "vertical" === this.props.layout ? this.renderVerticalRect(VV) : this.renderHorizontalRect(VV)
        }
      }, {
        key: "renderAreaStatically",
        value: function(VV, XV, PV, tV) {
          var fV = this.props,
            IV = fV.layout,
            SV = fV.type,
            gV = fV.stroke,
            jV = fV.connectNulls,
            ZV = fV.isRange,
            cV = (fV.ref, rV(fV, OV));
          return pV.createElement(sV.b, {
            clipPath: PV ? "url(#clipPath-".concat(tV, ")") : null
          }, pV.createElement(nV.d, WV({}, (0, EV.c)(cV, !0), {
            points: VV,
            connectNulls: jV,
            type: SV,
            baseLine: XV,
            layout: IV,
            stroke: "none",
            className: "recharts-area-area"
          })), "none" !== gV && pV.createElement(nV.d, WV({}, (0, EV.c)(this.props, !1), {
            className: "recharts-area-curve",
            layout: IV,
            type: SV,
            connectNulls: jV,
            fill: "none",
            points: VV
          })), "none" !== gV && ZV && pV.createElement(nV.d, WV({}, (0, EV.c)(this.props, !1), {
            className: "recharts-area-curve",
            layout: IV,
            type: SV,
            connectNulls: jV,
            fill: "none",
            points: XV
          })))
        }
      }, {
        key: "renderAreaWithAnimation",
        value: function(VV, XV) {
          var PV = this,
            tV = this.props,
            fV = tV.points,
            SV = tV.baseLine,
            gV = tV.isAnimationActive,
            jV = tV.animationBegin,
            ZV = tV.animationDuration,
            cV = tV.animationEasing,
            kV = tV.animationId,
            TV = this.state,
            wV = TV.prevPoints,
            nV = TV.prevBaseLine;
          return pV.createElement(IV.c, {
            sc: jV,
            duration: ZV,
            isActive: gV,
            easing: cV,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "area-".concat(kV),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(tV) {
            var IV = tV.t;
            if (wV) {
              var gV, jV = wV.length / fV.length,
                ZV = fV.map((function(VV, XV) {
                  var PV = Math.floor(XV * jV);
                  if (wV[PV]) {
                    var tV = wV[PV],
                      pV = (0, CV.t)(tV.x, VV.x),
                      fV = (0, CV.t)(tV.y, VV.y);
                    return aV(aV({}, VV), {}, {
                      x: pV(IV),
                      y: fV(IV)
                    })
                  }
                  return VV
                }));
              return gV = (0, CV.D)(SV) && "number" === typeof SV ? (0, CV.t)(nV, SV)(IV) : bV()(SV) || LV()(SV) ? (0, CV.t)(nV, 0)(IV) : SV.map((function(VV, XV) {
                var PV = Math.floor(XV * jV);
                if (nV[PV]) {
                  var tV = nV[PV],
                    pV = (0, CV.t)(tV.x, VV.x),
                    fV = (0, CV.t)(tV.y, VV.y);
                  return aV(aV({}, VV), {}, {
                    x: pV(IV),
                    y: fV(IV)
                  })
                }
                return VV
              })), PV.renderAreaStatically(ZV, gV, VV, XV)
            }
            return pV.createElement(sV.b, null, pV.createElement("defs", null, pV.createElement("clipPath", {
              id: "animationClipPath-".concat(XV)
            }, PV.renderClipRect(IV))), pV.createElement(sV.b, {
              clipPath: "url(#animationClipPath-".concat(XV, ")")
            }, PV.renderAreaStatically(fV, SV, VV, XV)))
          }))
        }
      }, {
        key: "renderArea",
        value: function(VV, XV) {
          var PV = this.props,
            tV = PV.points,
            pV = PV.baseLine,
            fV = PV.isAnimationActive,
            IV = this.state,
            SV = IV.prevPoints,
            gV = IV.prevBaseLine,
            jV = IV.totalLength;
          return fV && tV && tV.length && (!SV && jV > 0 || !wV()(SV, tV) || !wV()(gV, pV)) ? this.renderAreaWithAnimation(VV, XV) : this.renderAreaStatically(tV, pV, VV, XV)
        }
      }, {
        key: "render",
        value: function() {
          var VV, XV = this.props,
            PV = XV.hide,
            tV = XV.dot,
            IV = XV.points,
            SV = XV.className,
            gV = XV.top,
            jV = XV.left,
            ZV = XV.xAxis,
            cV = XV.yAxis,
            kV = XV.width,
            LV = XV.height,
            TV = XV.isAnimationActive,
            wV = XV.id;
          if (PV || !IV || !IV.length) return null;
          var nV = this.state.isAnimationFinished,
            eV = 1 === IV.length,
            UV = (0, fV.d)("recharts-area", SV),
            CV = ZV && ZV.allowDataOverflow,
            lV = cV && cV.allowDataOverflow,
            OV = CV || lV,
            FV = bV()(wV) ? this.id : wV,
            KV = null !== (VV = (0, EV.c)(tV, !1)) && void 0 !== VV ? VV : {
              r: 3,
              strokeWidth: 2
            },
            rV = KV.r,
            WV = void 0 === rV ? 3 : rV,
            dV = KV.strokeWidth,
            aV = void 0 === dV ? 2 : dV,
            iV = ((0, EV.q)(tV) ? tV : {}).clipDot,
            zV = void 0 === iV || iV,
            uV = 2 * WV + aV;
          return pV.createElement(sV.b, {
            className: UV
          }, CV || lV ? pV.createElement("defs", null, pV.createElement("clipPath", {
            id: "clipPath-".concat(FV)
          }, pV.createElement("rect", {
            x: CV ? jV : jV - kV / 2,
            y: lV ? gV : gV - LV / 2,
            width: CV ? kV : 2 * kV,
            height: lV ? LV : 2 * LV
          })), !zV && pV.createElement("clipPath", {
            id: "clipPath-dots-".concat(FV)
          }, pV.createElement("rect", {
            x: jV - uV / 2,
            y: gV - uV / 2,
            width: kV + uV,
            height: LV + uV
          }))) : null, eV ? null : this.renderArea(OV, FV), (tV || eV) && this.renderDots(OV, zV, FV), (!TV || nV) && YV.d.renderCallByParent(this.props, IV))
        }
      }], SV = [{
        key: "getDerivedStateFromProps",
        value: function(VV, XV) {
          return VV.animationId !== XV.prevAnimationId ? {
            prevAnimationId: VV.animationId,
            curPoints: VV.points,
            curBaseLine: VV.baseLine,
            prevPoints: XV.curPoints,
            prevBaseLine: XV.curBaseLine
          } : VV.points !== XV.curPoints || VV.baseLine !== XV.curBaseLine ? {
            curPoints: VV.points,
            curBaseLine: VV.baseLine
          } : null
        }
      }], tV && iV(PV.prototype, tV), SV && iV(PV, SV), Object.defineProperty(PV, "prototype", {
        writable: !1
      }), PV;
      var PV, tV, SV
    }(pV.PureComponent);
    tV = oV, BV(oV, "displayName", "Area"), BV(oV, "defaultProps", {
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
      isAnimationActive: !UV.c.isSsr,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease"
    }), BV(oV, "getBaseValue", (function(VV, XV, PV, tV) {
      var pV = VV.layout,
        fV = VV.baseValue,
        IV = XV.props.baseValue,
        SV = null !== IV && void 0 !== IV ? IV : fV;
      if ((0, CV.D)(SV) && "number" === typeof SV) return SV;
      var gV = "horizontal" === pV ? tV : PV,
        jV = gV.scale.domain();
      if ("number" === gV.type) {
        var ZV = Math.max(jV[0], jV[1]),
          cV = Math.min(jV[0], jV[1]);
        return "dataMin" === SV ? cV : "dataMax" === SV || ZV < 0 ? ZV : Math.max(Math.min(jV[0], jV[1]), 0)
      }
      return "dataMin" === SV ? jV[0] : "dataMax" === SV ? jV[1] : jV[0]
    })), BV(oV, "getComposedData", (function(VV) {
      var XV, PV = VV.props,
        pV = VV.item,
        fV = VV.xAxis,
        IV = VV.yAxis,
        SV = VV.xAxisTicks,
        gV = VV.yAxisTicks,
        jV = VV.bandSize,
        ZV = VV.dataKey,
        cV = VV.stackedData,
        bV = VV.dataStartIndex,
        kV = VV.displayedData,
        LV = VV.offset,
        TV = PV.layout,
        wV = cV && cV.length,
        nV = tV.getBaseValue(PV, pV, fV, IV),
        eV = "horizontal" === TV,
        sV = !1,
        YV = kV.map((function(VV, XV) {
          var PV;
          wV ? PV = cV[bV + XV] : (PV = (0, lV.V)(VV, ZV), Array.isArray(PV) ? sV = !0 : PV = [nV, PV]);
          var tV = null == PV[1] || wV && null == (0, lV.V)(VV, ZV);
          return eV ? {
            x: (0, lV.y)({
              axis: fV,
              ticks: SV,
              bandSize: jV,
              entry: VV,
              index: XV
            }),
            y: tV ? null : IV.scale(PV[1]),
            value: PV,
            payload: VV
          } : {
            x: tV ? null : fV.scale(PV[1]),
            y: (0, lV.y)({
              axis: IV,
              ticks: gV,
              bandSize: jV,
              entry: VV,
              index: XV
            }),
            value: PV,
            payload: VV
          }
        }));
      return XV = wV || sV ? YV.map((function(VV) {
        var XV = Array.isArray(VV.value) ? VV.value[0] : null;
        return eV ? {
          x: VV.x,
          y: null != XV && null != VV.y ? IV.scale(XV) : null
        } : {
          x: null != XV ? fV.scale(XV) : null,
          y: VV.y
        }
      })) : eV ? IV.scale(nV) : fV.scale(nV), aV({
        points: YV,
        baseLine: XV,
        layout: TV,
        isRange: sV
      }, LV)
    })), BV(oV, "renderDotItem", (function(VV, XV) {
      var PV;
      if (pV.isValidElement(VV)) PV = pV.cloneElement(VV, XV);
      else if (gV()(VV)) PV = VV(XV);
      else {
        var tV = (0, fV.d)("recharts-area-dot", "boolean" !== typeof VV ? VV.className : ""),
          IV = XV.key,
          SV = rV(XV, FV);
        PV = pV.createElement(eV.e, WV({}, SV, {
          key: IV,
          className: tV
        }))
      }
      return PV
    }))
  },
  7722: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => NV
    });
    var tV = PV(70),
      pV = PV(6524),
      fV = PV(7588),
      IV = PV(7659),
      SV = PV.n(IV),
      gV = PV(6865),
      jV = PV.n(gV),
      ZV = PV(7440),
      cV = PV(7677),
      bV = PV(7727),
      kV = PV(7733),
      LV = PV(6614),
      TV = PV(6880),
      wV = PV(7457),
      nV = PV(7605),
      eV = PV(6904),
      sV = PV(7428),
      YV = PV(7742),
      UV = ["x", "y"];

    function CV(VV) {
      return CV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, CV(VV)
    }

    function lV() {
      return lV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var XV = 1; XV < arguments.length; XV++) {
          var PV = arguments[XV];
          for (var tV in PV) Object.prototype.hasOwnProperty.call(PV, tV) && (VV[tV] = PV[tV])
        }
        return VV
      }, lV.apply(this, arguments)
    }

    function EV(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function OV(VV) {
      for (var XV = 1; XV < arguments.length; XV++) {
        var PV = null != arguments[XV] ? arguments[XV] : {};
        XV % 2 ? EV(Object(PV), !0).forEach((function(XV) {
          FV(VV, XV, PV[XV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : EV(Object(PV)).forEach((function(XV) {
          Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
        }))
      }
      return VV
    }

    function FV(VV, XV, PV) {
      return (XV = function(VV) {
        var XV = function(VV, XV) {
          if ("object" != CV(VV) || !VV) return VV;
          var PV = VV[Symbol.toPrimitive];
          if (void 0 !== PV) {
            var tV = PV.call(VV, XV || "default");
            if ("object" != CV(tV)) return tV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === XV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == CV(XV) ? XV : XV + ""
      }(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }

    function KV(VV, XV) {
      if (null == VV) return {};
      var PV, tV, pV = function(VV, XV) {
        if (null == VV) return {};
        var PV = {};
        for (var tV in VV)
          if (Object.prototype.hasOwnProperty.call(VV, tV)) {
            if (XV.indexOf(tV) >= 0) continue;
            PV[tV] = VV[tV]
          } return PV
      }(VV, XV);
      if (Object.getOwnPropertySymbols) {
        var fV = Object.getOwnPropertySymbols(VV);
        for (tV = 0; tV < fV.length; tV++) PV = fV[tV], XV.indexOf(PV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, PV) && (pV[PV] = VV[PV])
      }
      return pV
    }

    function rV(VV, XV) {
      var PV = VV.x,
        tV = VV.y,
        pV = KV(VV, UV),
        fV = "".concat(PV),
        IV = parseInt(fV, 10),
        SV = "".concat(tV),
        gV = parseInt(SV, 10),
        jV = "".concat(XV.height || pV.height),
        ZV = parseInt(jV, 10),
        cV = "".concat(XV.width || pV.width),
        bV = parseInt(cV, 10);
      return OV(OV(OV(OV(OV({}, XV), pV), IV ? {
        x: IV
      } : {}), gV ? {
        y: gV
      } : {}), {}, {
        height: ZV,
        width: bV,
        name: XV.name,
        radius: XV.radius
      })
    }

    function WV(VV) {
      return tV.createElement(YV.d, lV({
        shapeType: "rectangle",
        propTransformer: rV,
        activeClassName: "recharts-active-bar"
      }, VV))
    }
    var dV, aV = ["value", "background"];

    function iV(VV) {
      return iV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, iV(VV)
    }

    function zV(VV, XV) {
      if (null == VV) return {};
      var PV, tV, pV = function(VV, XV) {
        if (null == VV) return {};
        var PV = {};
        for (var tV in VV)
          if (Object.prototype.hasOwnProperty.call(VV, tV)) {
            if (XV.indexOf(tV) >= 0) continue;
            PV[tV] = VV[tV]
          } return PV
      }(VV, XV);
      if (Object.getOwnPropertySymbols) {
        var fV = Object.getOwnPropertySymbols(VV);
        for (tV = 0; tV < fV.length; tV++) PV = fV[tV], XV.indexOf(PV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, PV) && (pV[PV] = VV[PV])
      }
      return pV
    }

    function uV() {
      return uV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var XV = 1; XV < arguments.length; XV++) {
          var PV = arguments[XV];
          for (var tV in PV) Object.prototype.hasOwnProperty.call(PV, tV) && (VV[tV] = PV[tV])
        }
        return VV
      }, uV.apply(this, arguments)
    }

    function vV(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function DV(VV) {
      for (var XV = 1; XV < arguments.length; XV++) {
        var PV = null != arguments[XV] ? arguments[XV] : {};
        XV % 2 ? vV(Object(PV), !0).forEach((function(XV) {
          GV(VV, XV, PV[XV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : vV(Object(PV)).forEach((function(XV) {
          Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
        }))
      }
      return VV
    }

    function BV(VV, XV) {
      for (var PV = 0; PV < XV.length; PV++) {
        var tV = XV[PV];
        tV.enumerable = tV.enumerable || !1, tV.configurable = !0, "value" in tV && (tV.writable = !0), Object.defineProperty(VV, JV(tV.key), tV)
      }
    }

    function QV(VV, XV, PV) {
      return XV = hV(XV),
        function(VV, XV) {
          if (XV && ("object" === iV(XV) || "function" === typeof XV)) return XV;
          if (void 0 !== XV) throw new TypeError("Derived constructors may only return object or undefined");
          return function(VV) {
            if (void 0 === VV) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return VV
          }(VV)
        }(VV, oV() ? Reflect.construct(XV, PV || [], hV(VV).constructor) : XV.apply(VV, PV))
    }

    function oV() {
      try {
        var VV = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (VV) {}
      return (oV = function() {
        return !!VV
      })()
    }

    function hV(VV) {
      return hV = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(VV) {
        return VV.__proto__ || Object.getPrototypeOf(VV)
      }, hV(VV)
    }

    function qV(VV, XV) {
      return qV = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(VV, XV) {
        return VV.__proto__ = XV, VV
      }, qV(VV, XV)
    }

    function GV(VV, XV, PV) {
      return (XV = JV(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }

    function JV(VV) {
      var XV = function(VV, XV) {
        if ("object" != iV(VV) || !VV) return VV;
        var PV = VV[Symbol.toPrimitive];
        if (void 0 !== PV) {
          var tV = PV.call(VV, XV || "default");
          if ("object" != iV(tV)) return tV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === XV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == iV(XV) ? XV : XV + ""
    }
    var NV = function(VV) {
      function XV() {
        var VV;
        ! function(VV, XV) {
          if (!(VV instanceof XV)) throw new TypeError("Cannot call a class as a function")
        }(this, XV);
        for (var PV = arguments.length, tV = new Array(PV), pV = 0; pV < PV; pV++) tV[pV] = arguments[pV];
        return GV(VV = QV(this, XV, [].concat(tV)), "state", {
          isAnimationFinished: !1
        }), GV(VV, "id", (0, LV.I)("recharts-bar-")), GV(VV, "handleAnimationEnd", (function() {
          var XV = VV.props.onAnimationEnd;
          VV.setState({
            isAnimationFinished: !0
          }), XV && XV()
        })), GV(VV, "handleAnimationStart", (function() {
          var XV = VV.props.onAnimationStart;
          VV.setState({
            isAnimationFinished: !1
          }), XV && XV()
        })), VV
      }
      return function(VV, XV) {
        if ("function" !== typeof XV && null !== XV) throw new TypeError("Super expression must either be null or a function");
        VV.prototype = Object.create(XV && XV.prototype, {
          constructor: {
            value: VV,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(VV, "prototype", {
          writable: !1
        }), XV && qV(VV, XV)
      }(XV, VV), PV = XV, IV = [{
        key: "renderRectanglesStatically",
        value: function(VV) {
          var XV = this,
            PV = this.props,
            pV = PV.shape,
            fV = PV.dataKey,
            IV = PV.activeIndex,
            SV = PV.activeBar,
            gV = (0, TV.c)(this.props, !1);
          return VV && VV.map((function(VV, PV) {
            var jV = PV === IV,
              cV = jV ? SV : pV,
              bV = DV(DV(DV({}, gV), VV), {}, {
                isActive: jV,
                option: cV,
                index: PV,
                dataKey: fV,
                onAnimationStart: XV.handleAnimationStart,
                onAnimationEnd: XV.handleAnimationEnd
              });
            return tV.createElement(ZV.b, uV({
              className: "recharts-bar-rectangle"
            }, (0, eV.n)(XV.props, VV, PV), {
              key: "rectangle-".concat(null === VV || void 0 === VV ? void 0 : VV.x, "-").concat(null === VV || void 0 === VV ? void 0 : VV.y, "-").concat(null === VV || void 0 === VV ? void 0 : VV.value, "-").concat(PV)
            }), tV.createElement(WV, bV))
          }))
        }
      }, {
        key: "renderRectanglesWithAnimation",
        value: function() {
          var VV = this,
            XV = this.props,
            PV = XV.data,
            pV = XV.layout,
            IV = XV.isAnimationActive,
            SV = XV.animationBegin,
            gV = XV.animationDuration,
            jV = XV.animationEasing,
            cV = XV.animationId,
            bV = this.state.prevData;
          return tV.createElement(fV.c, {
            sc: SV,
            duration: gV,
            isActive: IV,
            easing: jV,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "bar-".concat(cV),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(XV) {
            var fV = XV.t,
              IV = PV.map((function(VV, XV) {
                var PV = bV && bV[XV];
                if (PV) {
                  var tV = (0, LV.t)(PV.x, VV.x),
                    IV = (0, LV.t)(PV.y, VV.y),
                    SV = (0, LV.t)(PV.width, VV.width),
                    gV = (0, LV.t)(PV.height, VV.height);
                  return DV(DV({}, VV), {}, {
                    x: tV(fV),
                    y: IV(fV),
                    width: SV(fV),
                    height: gV(fV)
                  })
                }
                if ("horizontal" === pV) {
                  var jV = (0, LV.t)(0, VV.height)(fV);
                  return DV(DV({}, VV), {}, {
                    y: VV.y + VV.height - jV,
                    height: jV
                  })
                }
                var ZV = (0, LV.t)(0, VV.width)(fV);
                return DV(DV({}, VV), {}, {
                  width: ZV
                })
              }));
            return tV.createElement(ZV.b, null, VV.renderRectanglesStatically(IV))
          }))
        }
      }, {
        key: "renderRectangles",
        value: function() {
          var VV = this.props,
            XV = VV.data,
            PV = VV.isAnimationActive,
            tV = this.state.prevData;
          return !(PV && XV && XV.length) || tV && SV()(tV, XV) ? this.renderRectanglesStatically(XV) : this.renderRectanglesWithAnimation()
        }
      }, {
        key: "renderBackground",
        value: function() {
          var VV = this,
            XV = this.props,
            PV = XV.data,
            pV = XV.dataKey,
            fV = XV.activeIndex,
            IV = (0, TV.c)(this.props.background, !1);
          return PV.map((function(XV, PV) {
            XV.value;
            var SV = XV.background,
              gV = zV(XV, aV);
            if (!SV) return null;
            var jV = DV(DV(DV(DV(DV({}, gV), {}, {
              fill: "#eee"
            }, SV), IV), (0, eV.n)(VV.props, XV, PV)), {}, {
              onAnimationStart: VV.handleAnimationStart,
              onAnimationEnd: VV.handleAnimationEnd,
              dataKey: pV,
              index: PV,
              className: "recharts-bar-background-rectangle"
            });
            return tV.createElement(WV, uV({
              key: "background-bar-".concat(PV),
              option: VV.props.background,
              isActive: PV === fV
            }, jV))
          }))
        }
      }, {
        key: "renderErrorBar",
        value: function(VV, XV) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var PV = this.props,
            pV = PV.data,
            fV = PV.xAxis,
            IV = PV.yAxis,
            SV = PV.layout,
            gV = PV.children,
            jV = (0, TV.g)(gV, cV.d);
          if (!jV) return null;
          var bV = "vertical" === SV ? pV[0].height / 2 : pV[0].width / 2,
            kV = function(VV, XV) {
              var PV = Array.isArray(VV.value) ? VV.value[1] : VV.value;
              return {
                x: VV.x,
                y: VV.y,
                value: PV,
                errorVal: (0, nV.V)(VV, XV)
              }
            },
            LV = {
              clipPath: VV ? "url(#clipPath-".concat(XV, ")") : null
            };
          return tV.createElement(ZV.b, LV, jV.map((function(VV) {
            return tV.cloneElement(VV, {
              key: "error-bar-".concat(XV, "-").concat(VV.props.dataKey),
              data: pV,
              xAxis: fV,
              yAxis: IV,
              layout: SV,
              offset: bV,
              dataPointFormatter: kV
            })
          })))
        }
      }, {
        key: "render",
        value: function() {
          var VV = this.props,
            XV = VV.hide,
            PV = VV.data,
            fV = VV.className,
            IV = VV.xAxis,
            SV = VV.yAxis,
            gV = VV.left,
            cV = VV.top,
            bV = VV.width,
            LV = VV.height,
            TV = VV.isAnimationActive,
            wV = VV.background,
            nV = VV.id;
          if (XV || !PV || !PV.length) return null;
          var eV = this.state.isAnimationFinished,
            sV = (0, pV.d)("recharts-bar", fV),
            YV = IV && IV.allowDataOverflow,
            UV = SV && SV.allowDataOverflow,
            CV = YV || UV,
            lV = jV()(nV) ? this.id : nV;
          return tV.createElement(ZV.b, {
            className: sV
          }, YV || UV ? tV.createElement("defs", null, tV.createElement("clipPath", {
            id: "clipPath-".concat(lV)
          }, tV.createElement("rect", {
            x: YV ? gV : gV - bV / 2,
            y: UV ? cV : cV - LV / 2,
            width: YV ? bV : 2 * bV,
            height: UV ? LV : 2 * LV
          }))) : null, tV.createElement(ZV.b, {
            className: "recharts-bar-rectangles",
            clipPath: CV ? "url(#clipPath-".concat(lV, ")") : null
          }, wV ? this.renderBackground() : null, this.renderRectangles()), this.renderErrorBar(CV, lV), (!TV || eV) && kV.d.renderCallByParent(this.props, PV))
        }
      }], gV = [{
        key: "getDerivedStateFromProps",
        value: function(VV, XV) {
          return VV.animationId !== XV.prevAnimationId ? {
            prevAnimationId: VV.animationId,
            curData: VV.data,
            prevData: XV.curData
          } : VV.data !== XV.curData ? {
            curData: VV.data
          } : null
        }
      }], IV && BV(PV.prototype, IV), gV && BV(PV, gV), Object.defineProperty(PV, "prototype", {
        writable: !1
      }), PV;
      var PV, IV, gV
    }(tV.PureComponent);
    dV = NV, GV(NV, "displayName", "Bar"), GV(NV, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      legendType: "rect",
      minPointSize: 0,
      hide: !1,
      data: [],
      layout: "vertical",
      activeBar: !1,
      isAnimationActive: !wV.c.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "ease"
    }), GV(NV, "getComposedData", (function(VV) {
      var XV = VV.props,
        PV = VV.item,
        tV = VV.barPosition,
        pV = VV.bandSize,
        fV = VV.xAxis,
        IV = VV.yAxis,
        SV = VV.xAxisTicks,
        gV = VV.yAxisTicks,
        jV = VV.stackedData,
        ZV = VV.dataStartIndex,
        cV = VV.displayedData,
        kV = VV.offset,
        wV = (0, nV.l)(tV, PV);
      if (!wV) return null;
      var eV = XV.layout,
        YV = PV.type.defaultProps,
        UV = void 0 !== YV ? DV(DV({}, YV), PV.props) : PV.props,
        CV = UV.dataKey,
        lV = UV.children,
        EV = UV.minPointSize,
        OV = "horizontal" === eV ? IV : fV,
        FV = jV ? OV.scale.domain() : null,
        KV = (0, nV.w)({
          numericAxis: OV
        }),
        rV = (0, TV.g)(lV, bV.b),
        WV = cV.map((function(VV, XV) {
          var tV, cV, bV, kV, TV, YV;
          jV ? tV = (0, nV.hb)(jV[ZV + XV], FV) : (tV = (0, nV.V)(VV, CV), Array.isArray(tV) || (tV = [KV, tV]));
          var UV = function(VV) {
            var XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return function(PV, tV) {
              if ("number" === typeof VV) return VV;
              var pV = (0, LV.D)(PV) || (0, LV.x)(PV);
              return pV ? VV(PV, tV) : (pV || (0, sV.c)(!1), XV)
            }
          }(EV, dV.defaultProps.minPointSize)(tV[1], XV);
          if ("horizontal" === eV) {
            var lV, OV = [IV.scale(tV[0]), IV.scale(tV[1])],
              WV = OV[0],
              aV = OV[1];
            cV = (0, nV.x)({
              axis: fV,
              ticks: SV,
              bandSize: pV,
              offset: wV.offset,
              entry: VV,
              index: XV
            }), bV = null !== (lV = null !== aV && void 0 !== aV ? aV : WV) && void 0 !== lV ? lV : void 0, kV = wV.size;
            var iV = WV - aV;
            if (TV = Number.isNaN(iV) ? 0 : iV, YV = {
                x: cV,
                y: IV.y,
                width: kV,
                height: IV.height
              }, Math.abs(UV) > 0 && Math.abs(TV) < Math.abs(UV)) {
              var zV = (0, LV.H)(TV || UV) * (Math.abs(UV) - Math.abs(TV));
              bV -= zV, TV += zV
            }
          } else {
            var uV = [fV.scale(tV[0]), fV.scale(tV[1])],
              vV = uV[0],
              BV = uV[1];
            if (cV = vV, bV = (0, nV.x)({
                axis: IV,
                ticks: gV,
                bandSize: pV,
                offset: wV.offset,
                entry: VV,
                index: XV
              }), kV = BV - vV, TV = wV.size, YV = {
                x: fV.x,
                y: bV,
                width: fV.width,
                height: TV
              }, Math.abs(UV) > 0 && Math.abs(kV) < Math.abs(UV)) kV += (0, LV.H)(kV || UV) * (Math.abs(UV) - Math.abs(kV))
          }
          return DV(DV(DV({}, VV), {}, {
            x: cV,
            y: bV,
            width: kV,
            height: TV,
            value: jV ? tV : tV[1],
            payload: VV,
            background: YV
          }, rV && rV[XV] && rV[XV].props), {}, {
            tooltipPayload: [(0, nV.T)(PV, VV)],
            tooltipPosition: {
              x: cV + kV / 2,
              y: bV + TV / 2
            }
          })
        }));
      return DV({
        data: WV,
        layout: eV
      }, kV)
    }))
  },
  7831: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => iV
    });
    var tV = PV(70),
      pV = PV(6723),
      fV = PV.n(pV),
      IV = PV(6634),
      SV = PV.n(IV),
      gV = PV(6524),
      jV = PV(6895),
      ZV = PV(7440),
      cV = PV(7594),
      bV = PV(7689),
      kV = PV(6614),
      LV = PV(6904),
      TV = PV(6880),
      wV = PV(7835),
      nV = ["viewBox"],
      eV = ["viewBox"],
      sV = ["ticks"];

    function YV(VV) {
      return YV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, YV(VV)
    }

    function UV() {
      return UV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var XV = 1; XV < arguments.length; XV++) {
          var PV = arguments[XV];
          for (var tV in PV) Object.prototype.hasOwnProperty.call(PV, tV) && (VV[tV] = PV[tV])
        }
        return VV
      }, UV.apply(this, arguments)
    }

    function CV(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function lV(VV) {
      for (var XV = 1; XV < arguments.length; XV++) {
        var PV = null != arguments[XV] ? arguments[XV] : {};
        XV % 2 ? CV(Object(PV), !0).forEach((function(XV) {
          dV(VV, XV, PV[XV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : CV(Object(PV)).forEach((function(XV) {
          Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
        }))
      }
      return VV
    }

    function EV(VV, XV) {
      if (null == VV) return {};
      var PV, tV, pV = function(VV, XV) {
        if (null == VV) return {};
        var PV = {};
        for (var tV in VV)
          if (Object.prototype.hasOwnProperty.call(VV, tV)) {
            if (XV.indexOf(tV) >= 0) continue;
            PV[tV] = VV[tV]
          } return PV
      }(VV, XV);
      if (Object.getOwnPropertySymbols) {
        var fV = Object.getOwnPropertySymbols(VV);
        for (tV = 0; tV < fV.length; tV++) PV = fV[tV], XV.indexOf(PV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, PV) && (pV[PV] = VV[PV])
      }
      return pV
    }

    function OV(VV, XV) {
      for (var PV = 0; PV < XV.length; PV++) {
        var tV = XV[PV];
        tV.enumerable = tV.enumerable || !1, tV.configurable = !0, "value" in tV && (tV.writable = !0), Object.defineProperty(VV, aV(tV.key), tV)
      }
    }

    function FV(VV, XV, PV) {
      return XV = rV(XV),
        function(VV, XV) {
          if (XV && ("object" === YV(XV) || "function" === typeof XV)) return XV;
          if (void 0 !== XV) throw new TypeError("Derived constructors may only return object or undefined");
          return function(VV) {
            if (void 0 === VV) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return VV
          }(VV)
        }(VV, KV() ? Reflect.construct(XV, PV || [], rV(VV).constructor) : XV.apply(VV, PV))
    }

    function KV() {
      try {
        var VV = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (VV) {}
      return (KV = function() {
        return !!VV
      })()
    }

    function rV(VV) {
      return rV = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(VV) {
        return VV.__proto__ || Object.getPrototypeOf(VV)
      }, rV(VV)
    }

    function WV(VV, XV) {
      return WV = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(VV, XV) {
        return VV.__proto__ = XV, VV
      }, WV(VV, XV)
    }

    function dV(VV, XV, PV) {
      return (XV = aV(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }

    function aV(VV) {
      var XV = function(VV, XV) {
        if ("object" != YV(VV) || !VV) return VV;
        var PV = VV[Symbol.toPrimitive];
        if (void 0 !== PV) {
          var tV = PV.call(VV, XV || "default");
          if ("object" != YV(tV)) return tV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === XV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == YV(XV) ? XV : XV + ""
    }
    var iV = function(VV) {
      function XV(VV) {
        var PV;
        return function(VV, XV) {
          if (!(VV instanceof XV)) throw new TypeError("Cannot call a class as a function")
        }(this, XV), (PV = FV(this, XV, [VV])).state = {
          fontSize: "",
          letterSpacing: ""
        }, PV
      }
      return function(VV, XV) {
        if ("function" !== typeof XV && null !== XV) throw new TypeError("Super expression must either be null or a function");
        VV.prototype = Object.create(XV && XV.prototype, {
          constructor: {
            value: VV,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(VV, "prototype", {
          writable: !1
        }), XV && WV(VV, XV)
      }(XV, VV), PV = XV, IV = [{
        key: "renderTickItem",
        value: function(VV, XV, PV) {
          var pV = (0, gV.d)(XV.className, "recharts-cartesian-axis-tick-value");
          return tV.isValidElement(VV) ? tV.cloneElement(VV, lV(lV({}, XV), {}, {
            className: pV
          })) : fV()(VV) ? VV(lV(lV({}, XV), {}, {
            className: pV
          })) : tV.createElement(cV.b, UV({}, XV, {
            className: "recharts-cartesian-axis-tick-value"
          }), PV)
        }
      }], (pV = [{
        key: "shouldComponentUpdate",
        value: function(VV, XV) {
          var PV = VV.viewBox,
            tV = EV(VV, nV),
            pV = this.props,
            fV = pV.viewBox,
            IV = EV(pV, eV);
          return !(0, jV.d)(PV, fV) || !(0, jV.d)(tV, IV) || !(0, jV.d)(XV, this.state)
        }
      }, {
        key: "componentDidMount",
        value: function() {
          var VV = this.layerReference;
          if (VV) {
            var XV = VV.getElementsByClassName("recharts-cartesian-axis-tick-value")[0];
            XV && this.setState({
              fontSize: window.getComputedStyle(XV).fontSize,
              letterSpacing: window.getComputedStyle(XV).letterSpacing
            })
          }
        }
      }, {
        key: "getTickLineCoord",
        value: function(VV) {
          var XV, PV, tV, pV, fV, IV, SV = this.props,
            gV = SV.x,
            jV = SV.y,
            ZV = SV.width,
            cV = SV.height,
            bV = SV.orientation,
            LV = SV.tickSize,
            TV = SV.mirror,
            wV = SV.tickMargin,
            nV = TV ? -1 : 1,
            eV = VV.tickSize || LV,
            sV = (0, kV.D)(VV.tickCoord) ? VV.tickCoord : VV.coordinate;
          switch (bV) {
            case "top":
              XV = PV = VV.coordinate, IV = (tV = (pV = jV + +!TV * cV) - nV * eV) - nV * wV, fV = sV;
              break;
            case "left":
              tV = pV = VV.coordinate, fV = (XV = (PV = gV + +!TV * ZV) - nV * eV) - nV * wV, IV = sV;
              break;
            case "right":
              tV = pV = VV.coordinate, fV = (XV = (PV = gV + +TV * ZV) + nV * eV) + nV * wV, IV = sV;
              break;
            default:
              XV = PV = VV.coordinate, IV = (tV = (pV = jV + +TV * cV) + nV * eV) + nV * wV, fV = sV
          }
          return {
            line: {
              x1: XV,
              y1: tV,
              x2: PV,
              y2: pV
            },
            rc: {
              x: fV,
              y: IV
            }
          }
        }
      }, {
        key: "getTickTextAnchor",
        value: function() {
          var VV, XV = this.props,
            PV = XV.orientation,
            tV = XV.mirror;
          switch (PV) {
            case "left":
              VV = tV ? "start" : "end";
              break;
            case "right":
              VV = tV ? "end" : "start";
              break;
            default:
              VV = "middle"
          }
          return VV
        }
      }, {
        key: "getTickVerticalAnchor",
        value: function() {
          var VV = this.props,
            XV = VV.orientation,
            PV = VV.mirror,
            tV = "end";
          switch (XV) {
            case "left":
            case "right":
              tV = "middle";
              break;
            case "top":
              tV = PV ? "start" : "end";
              break;
            default:
              tV = PV ? "end" : "start"
          }
          return tV
        }
      }, {
        key: "renderAxisLine",
        value: function() {
          var VV = this.props,
            XV = VV.x,
            PV = VV.y,
            pV = VV.width,
            fV = VV.height,
            IV = VV.orientation,
            jV = VV.mirror,
            ZV = VV.axisLine,
            cV = lV(lV(lV({}, (0, TV.c)(this.props, !1)), (0, TV.c)(ZV, !1)), {}, {
              fill: "none"
            });
          if ("top" === IV || "bottom" === IV) {
            var bV = +("top" === IV && !jV || "bottom" === IV && jV);
            cV = lV(lV({}, cV), {}, {
              x1: XV,
              y1: PV + bV * fV,
              x2: XV + pV,
              y2: PV + bV * fV
            })
          } else {
            var kV = +("left" === IV && !jV || "right" === IV && jV);
            cV = lV(lV({}, cV), {}, {
              x1: XV + kV * pV,
              y1: PV,
              x2: XV + kV * pV,
              y2: PV + fV
            })
          }
          return tV.createElement("line", UV({}, cV, {
            className: (0, gV.d)("recharts-cartesian-axis-line", SV()(ZV, "className"))
          }))
        }
      }, {
        key: "renderTicks",
        value: function(VV, PV, pV) {
          var IV = this,
            jV = this.props,
            cV = jV.tickLine,
            bV = jV.stroke,
            kV = jV.rc,
            nV = jV.tickFormatter,
            eV = jV.unit,
            sV = (0, wV.e)(lV(lV({}, this.props), {}, {
              ticks: VV
            }), PV, pV),
            YV = this.getTickTextAnchor(),
            CV = this.getTickVerticalAnchor(),
            EV = (0, TV.c)(this.props, !1),
            OV = (0, TV.c)(kV, !1),
            FV = lV(lV({}, EV), {}, {
              fill: "none"
            }, (0, TV.c)(cV, !1)),
            KV = sV.map((function(VV, PV) {
              var pV = IV.getTickLineCoord(VV),
                jV = pV.line,
                TV = pV.rc,
                wV = lV(lV(lV(lV({
                  textAnchor: YV,
                  verticalAnchor: CV
                }, EV), {}, {
                  stroke: "none",
                  fill: bV
                }, OV), TV), {}, {
                  index: PV,
                  payload: VV,
                  visibleTicksCount: sV.length,
                  tickFormatter: nV
                });
              return tV.createElement(ZV.b, UV({
                className: "recharts-cartesian-axis-tick",
                key: "tick-".concat(VV.value, "-").concat(VV.coordinate, "-").concat(VV.tickCoord)
              }, (0, LV.n)(IV.props, VV, PV)), cV && tV.createElement("line", UV({}, FV, jV, {
                className: (0, gV.d)("recharts-cartesian-axis-tick-line", SV()(cV, "className"))
              })), kV && XV.renderTickItem(kV, wV, "".concat(fV()(nV) ? nV(VV.value, PV) : VV.value).concat(eV || "")))
            }));
          return tV.createElement("g", {
            className: "recharts-cartesian-axis-ticks"
          }, KV)
        }
      }, {
        key: "render",
        value: function() {
          var VV = this,
            XV = this.props,
            PV = XV.axisLine,
            pV = XV.width,
            IV = XV.height,
            SV = XV.ticksGenerator,
            jV = XV.className;
          if (XV.hide) return null;
          var cV = this.props,
            kV = cV.ticks,
            LV = EV(cV, sV),
            TV = kV;
          return fV()(SV) && (TV = kV && kV.length > 0 ? SV(this.props) : SV(LV)), pV <= 0 || IV <= 0 || !TV || !TV.length ? null : tV.createElement(ZV.b, {
            className: (0, gV.d)("recharts-cartesian-axis", jV),
            ref: function(XV) {
              VV.layerReference = XV
            }
          }, PV && this.renderAxisLine(), this.renderTicks(TV, this.state.fontSize, this.state.letterSpacing), bV.d.renderCallByParent(this.props))
        }
      }]) && OV(PV.prototype, pV), IV && OV(PV, IV), Object.defineProperty(PV, "prototype", {
        writable: !1
      }), PV;
      var PV, pV, IV
    }(tV.Component);
    dV(iV, "displayName", "CartesianAxis"), dV(iV, "defaultProps", {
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
      rc: !0,
      mirror: !1,
      minTickGap: 5,
      tickSize: 6,
      tickMargin: 2,
      interval: "preserveEnd"
    })
  },
  7849: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => dV
    });
    var tV = PV(70),
      pV = PV(6723),
      fV = PV.n(pV),
      IV = PV(6873),
      SV = PV(6614),
      gV = PV(6880),
      jV = PV(7605),
      ZV = PV(7835),
      cV = PV(7831),
      bV = PV(7780),
      kV = ["x1", "y1", "x2", "y2", "key"],
      LV = ["offset"];

    function TV(VV) {
      return TV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, TV(VV)
    }

    function wV(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function nV(VV) {
      for (var XV = 1; XV < arguments.length; XV++) {
        var PV = null != arguments[XV] ? arguments[XV] : {};
        XV % 2 ? wV(Object(PV), !0).forEach((function(XV) {
          eV(VV, XV, PV[XV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : wV(Object(PV)).forEach((function(XV) {
          Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
        }))
      }
      return VV
    }

    function eV(VV, XV, PV) {
      return (XV = function(VV) {
        var XV = function(VV, XV) {
          if ("object" != TV(VV) || !VV) return VV;
          var PV = VV[Symbol.toPrimitive];
          if (void 0 !== PV) {
            var tV = PV.call(VV, XV || "default");
            if ("object" != TV(tV)) return tV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === XV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == TV(XV) ? XV : XV + ""
      }(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }

    function sV() {
      return sV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var XV = 1; XV < arguments.length; XV++) {
          var PV = arguments[XV];
          for (var tV in PV) Object.prototype.hasOwnProperty.call(PV, tV) && (VV[tV] = PV[tV])
        }
        return VV
      }, sV.apply(this, arguments)
    }

    function YV(VV, XV) {
      if (null == VV) return {};
      var PV, tV, pV = function(VV, XV) {
        if (null == VV) return {};
        var PV = {};
        for (var tV in VV)
          if (Object.prototype.hasOwnProperty.call(VV, tV)) {
            if (XV.indexOf(tV) >= 0) continue;
            PV[tV] = VV[tV]
          } return PV
      }(VV, XV);
      if (Object.getOwnPropertySymbols) {
        var fV = Object.getOwnPropertySymbols(VV);
        for (tV = 0; tV < fV.length; tV++) PV = fV[tV], XV.indexOf(PV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, PV) && (pV[PV] = VV[PV])
      }
      return pV
    }
    var UV = function(VV) {
      var XV = VV.fill;
      if (!XV || "none" === XV) return null;
      var PV = VV.fillOpacity,
        pV = VV.x,
        fV = VV.y,
        IV = VV.width,
        SV = VV.height,
        gV = VV.ry;
      return tV.createElement("rect", {
        x: pV,
        y: fV,
        ry: gV,
        width: IV,
        height: SV,
        stroke: "none",
        fill: XV,
        fillOpacity: PV,
        className: "recharts-cartesian-grid-bg"
      })
    };

    function CV(VV, XV) {
      var PV;
      if (tV.isValidElement(VV)) PV = tV.cloneElement(VV, XV);
      else if (fV()(VV)) PV = VV(XV);
      else {
        var pV = XV.x1,
          IV = XV.y1,
          SV = XV.x2,
          jV = XV.y2,
          ZV = XV.key,
          cV = YV(XV, kV),
          bV = (0, gV.c)(cV, !1),
          TV = (bV.offset, YV(bV, LV));
        PV = tV.createElement("line", sV({}, TV, {
          x1: pV,
          y1: IV,
          x2: SV,
          y2: jV,
          fill: "none",
          key: ZV
        }))
      }
      return PV
    }

    function lV(VV) {
      var XV = VV.x,
        PV = VV.width,
        pV = VV.horizontal,
        fV = void 0 === pV || pV,
        IV = VV.horizontalPoints;
      if (!fV || !IV || !IV.length) return null;
      var SV = IV.map((function(tV, pV) {
        var IV = nV(nV({}, VV), {}, {
          x1: XV,
          y1: tV,
          x2: XV + PV,
          y2: tV,
          key: "line-".concat(pV),
          index: pV
        });
        return CV(fV, IV)
      }));
      return tV.createElement("g", {
        className: "recharts-cartesian-grid-horizontal"
      }, SV)
    }

    function EV(VV) {
      var XV = VV.y,
        PV = VV.height,
        pV = VV.vertical,
        fV = void 0 === pV || pV,
        IV = VV.verticalPoints;
      if (!fV || !IV || !IV.length) return null;
      var SV = IV.map((function(tV, pV) {
        var IV = nV(nV({}, VV), {}, {
          x1: tV,
          y1: XV,
          x2: tV,
          y2: XV + PV,
          key: "line-".concat(pV),
          index: pV
        });
        return CV(fV, IV)
      }));
      return tV.createElement("g", {
        className: "recharts-cartesian-grid-vertical"
      }, SV)
    }

    function OV(VV) {
      var XV = VV.horizontalFill,
        PV = VV.fillOpacity,
        pV = VV.x,
        fV = VV.y,
        IV = VV.width,
        SV = VV.height,
        gV = VV.horizontalPoints,
        jV = VV.horizontal;
      if (!(void 0 === jV || jV) || !XV || !XV.length) return null;
      var ZV = gV.map((function(VV) {
        return Math.round(VV + fV - fV)
      })).sort((function(VV, XV) {
        return VV - XV
      }));
      fV !== ZV[0] && ZV.unshift(0);
      var cV = ZV.map((function(VV, gV) {
        var jV = !ZV[gV + 1] ? fV + SV - VV : ZV[gV + 1] - VV;
        if (jV <= 0) return null;
        var cV = gV % XV.length;
        return tV.createElement("rect", {
          key: "react-".concat(gV),
          y: VV,
          x: pV,
          height: jV,
          width: IV,
          stroke: "none",
          fill: XV[cV],
          fillOpacity: PV,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return tV.createElement("g", {
        className: "recharts-cartesian-gridstripes-horizontal"
      }, cV)
    }

    function FV(VV) {
      var XV = VV.vertical,
        PV = void 0 === XV || XV,
        pV = VV.verticalFill,
        fV = VV.fillOpacity,
        IV = VV.x,
        SV = VV.y,
        gV = VV.width,
        jV = VV.height,
        ZV = VV.verticalPoints;
      if (!PV || !pV || !pV.length) return null;
      var cV = ZV.map((function(VV) {
        return Math.round(VV + IV - IV)
      })).sort((function(VV, XV) {
        return VV - XV
      }));
      IV !== cV[0] && cV.unshift(0);
      var bV = cV.map((function(VV, XV) {
        var PV = !cV[XV + 1] ? IV + gV - VV : cV[XV + 1] - VV;
        if (PV <= 0) return null;
        var ZV = XV % pV.length;
        return tV.createElement("rect", {
          key: "react-".concat(XV),
          x: VV,
          y: SV,
          width: PV,
          height: jV,
          stroke: "none",
          fill: pV[ZV],
          fillOpacity: fV,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return tV.createElement("g", {
        className: "recharts-cartesian-gridstripes-vertical"
      }, bV)
    }
    var KV = function(VV, XV) {
        var PV = VV.xAxis,
          tV = VV.width,
          pV = VV.height,
          fV = VV.offset;
        return (0, jV.B)((0, ZV.e)(nV(nV(nV({}, cV.d.defaultProps), PV), {}, {
          ticks: (0, jV.R)(PV, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: tV,
            height: pV
          }
        })), fV.left, fV.left + fV.width, XV)
      },
      rV = function(VV, XV) {
        var PV = VV.yAxis,
          tV = VV.width,
          pV = VV.height,
          fV = VV.offset;
        return (0, jV.B)((0, ZV.e)(nV(nV(nV({}, cV.d.defaultProps), PV), {}, {
          ticks: (0, jV.R)(PV, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: tV,
            height: pV
          }
        })), fV.top, fV.top + fV.height, XV)
      },
      WV = {
        horizontal: !0,
        vertical: !0,
        horizontalPoints: [],
        verticalPoints: [],
        stroke: "#ccc",
        fill: "none",
        verticalFill: [],
        horizontalFill: []
      };

    function dV(VV) {
      var XV, PV, pV, gV, jV, ZV, cV = (0, bV.m)(),
        kV = (0, bV.i)(),
        LV = (0, bV.u)(),
        wV = nV(nV({}, VV), {}, {
          stroke: null !== (XV = VV.stroke) && void 0 !== XV ? XV : WV.stroke,
          fill: null !== (PV = VV.fill) && void 0 !== PV ? PV : WV.fill,
          horizontal: null !== (pV = VV.horizontal) && void 0 !== pV ? pV : WV.horizontal,
          horizontalFill: null !== (gV = VV.horizontalFill) && void 0 !== gV ? gV : WV.horizontalFill,
          vertical: null !== (jV = VV.vertical) && void 0 !== jV ? jV : WV.vertical,
          verticalFill: null !== (ZV = VV.verticalFill) && void 0 !== ZV ? ZV : WV.verticalFill,
          x: (0, SV.D)(VV.x) ? VV.x : LV.left,
          y: (0, SV.D)(VV.y) ? VV.y : LV.top,
          width: (0, SV.D)(VV.width) ? VV.width : LV.width,
          height: (0, SV.D)(VV.height) ? VV.height : LV.height
        }),
        eV = wV.x,
        YV = wV.y,
        CV = wV.width,
        dV = wV.height,
        aV = wV.syncWithTicks,
        iV = wV.horizontalValues,
        zV = wV.verticalValues,
        uV = (0, bV.h)(),
        vV = (0, bV.F)();
      if (!(0, SV.D)(CV) || CV <= 0 || !(0, SV.D)(dV) || dV <= 0 || !(0, SV.D)(eV) || eV !== +eV || !(0, SV.D)(YV) || YV !== +YV) return null;
      var DV = wV.verticalCoordinatesGenerator || KV,
        BV = wV.horizontalCoordinatesGenerator || rV,
        QV = wV.horizontalPoints,
        oV = wV.verticalPoints;
      if ((!QV || !QV.length) && fV()(BV)) {
        var hV = iV && iV.length,
          qV = BV({
            yAxis: vV ? nV(nV({}, vV), {}, {
              ticks: hV ? iV : vV.ticks
            }) : void 0,
            width: cV,
            height: kV,
            offset: LV
          }, !!hV || aV);
        (0, IV.b)(Array.isArray(qV), "horizontalCoordinatesGenerator should return Array but instead it returned [".concat(TV(qV), "]")), Array.isArray(qV) && (QV = qV)
      }
      if ((!oV || !oV.length) && fV()(DV)) {
        var GV = zV && zV.length,
          JV = DV({
            xAxis: uV ? nV(nV({}, uV), {}, {
              ticks: GV ? zV : uV.ticks
            }) : void 0,
            width: cV,
            height: kV,
            offset: LV
          }, !!GV || aV);
        (0, IV.b)(Array.isArray(JV), "verticalCoordinatesGenerator should return Array but instead it returned [".concat(TV(JV), "]")), Array.isArray(JV) && (oV = JV)
      }
      return tV.createElement("g", {
        className: "recharts-cartesian-grid"
      }, tV.createElement(UV, {
        fill: wV.fill,
        fillOpacity: wV.fillOpacity,
        x: wV.x,
        y: wV.y,
        width: wV.width,
        height: wV.height,
        ry: wV.ry
      }), tV.createElement(lV, sV({}, wV, {
        offset: LV,
        horizontalPoints: QV,
        xAxis: uV,
        yAxis: vV
      })), tV.createElement(EV, sV({}, wV, {
        offset: LV,
        verticalPoints: oV,
        xAxis: uV,
        yAxis: vV
      })), tV.createElement(OV, sV({}, wV, {
        horizontalPoints: QV
      })), tV.createElement(FV, sV({}, wV, {
        verticalPoints: oV
      })))
    }
    dV.displayName = "CartesianGrid"
  },
  7677: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => YV
    });
    var tV = PV(70),
      pV = PV(7428),
      fV = PV(7440),
      IV = PV(6880),
      SV = ["offset", "layout", "width", "dataKey", "data", "dataPointFormatter", "xAxis", "yAxis"];

    function gV(VV) {
      return gV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, gV(VV)
    }

    function jV() {
      return jV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var XV = 1; XV < arguments.length; XV++) {
          var PV = arguments[XV];
          for (var tV in PV) Object.prototype.hasOwnProperty.call(PV, tV) && (VV[tV] = PV[tV])
        }
        return VV
      }, jV.apply(this, arguments)
    }

    function ZV(VV, XV) {
      return function(VV) {
        if (Array.isArray(VV)) return VV
      }(VV) || function(VV, XV) {
        var PV = null == VV ? null : "undefined" != typeof Symbol && VV[Symbol.iterator] || VV["@@iterator"];
        if (null != PV) {
          var tV, pV, fV, IV, SV = [],
            gV = !0,
            jV = !1;
          try {
            if (fV = (PV = PV.call(VV)).next, 0 === XV) {
              if (Object(PV) !== PV) return;
              gV = !1
            } else
              for (; !(gV = (tV = fV.call(PV)).done) && (SV.push(tV.value), SV.length !== XV); gV = !0);
          } catch (VV) {
            jV = !0, pV = VV
          } finally {
            try {
              if (!gV && null != PV.return && (IV = PV.return(), Object(IV) !== IV)) return
            } finally {
              if (jV) throw pV
            }
          }
          return SV
        }
      }(VV, XV) || function(VV, XV) {
        if (!VV) return;
        if ("string" === typeof VV) return cV(VV, XV);
        var PV = Object.prototype.toString.call(VV).slice(8, -1);
        "Object" === PV && VV.constructor && (PV = VV.constructor.name);
        if ("Map" === PV || "Set" === PV) return Array.from(VV);
        if ("Arguments" === PV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(PV)) return cV(VV, XV)
      }(VV, XV) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function cV(VV, XV) {
      (null == XV || XV > VV.length) && (XV = VV.length);
      for (var PV = 0, tV = new Array(XV); PV < XV; PV++) tV[PV] = VV[PV];
      return tV
    }

    function bV(VV, XV) {
      if (null == VV) return {};
      var PV, tV, pV = function(VV, XV) {
        if (null == VV) return {};
        var PV = {};
        for (var tV in VV)
          if (Object.prototype.hasOwnProperty.call(VV, tV)) {
            if (XV.indexOf(tV) >= 0) continue;
            PV[tV] = VV[tV]
          } return PV
      }(VV, XV);
      if (Object.getOwnPropertySymbols) {
        var fV = Object.getOwnPropertySymbols(VV);
        for (tV = 0; tV < fV.length; tV++) PV = fV[tV], XV.indexOf(PV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, PV) && (pV[PV] = VV[PV])
      }
      return pV
    }

    function kV(VV, XV) {
      for (var PV = 0; PV < XV.length; PV++) {
        var tV = XV[PV];
        tV.enumerable = tV.enumerable || !1, tV.configurable = !0, "value" in tV && (tV.writable = !0), Object.defineProperty(VV, sV(tV.key), tV)
      }
    }

    function LV(VV, XV, PV) {
      return XV = wV(XV),
        function(VV, XV) {
          if (XV && ("object" === gV(XV) || "function" === typeof XV)) return XV;
          if (void 0 !== XV) throw new TypeError("Derived constructors may only return object or undefined");
          return function(VV) {
            if (void 0 === VV) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return VV
          }(VV)
        }(VV, TV() ? Reflect.construct(XV, PV || [], wV(VV).constructor) : XV.apply(VV, PV))
    }

    function TV() {
      try {
        var VV = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (VV) {}
      return (TV = function() {
        return !!VV
      })()
    }

    function wV(VV) {
      return wV = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(VV) {
        return VV.__proto__ || Object.getPrototypeOf(VV)
      }, wV(VV)
    }

    function nV(VV, XV) {
      return nV = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(VV, XV) {
        return VV.__proto__ = XV, VV
      }, nV(VV, XV)
    }

    function eV(VV, XV, PV) {
      return (XV = sV(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }

    function sV(VV) {
      var XV = function(VV, XV) {
        if ("object" != gV(VV) || !VV) return VV;
        var PV = VV[Symbol.toPrimitive];
        if (void 0 !== PV) {
          var tV = PV.call(VV, XV || "default");
          if ("object" != gV(tV)) return tV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === XV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == gV(XV) ? XV : XV + ""
    }
    var YV = function(VV) {
      function XV() {
        return function(VV, XV) {
          if (!(VV instanceof XV)) throw new TypeError("Cannot call a class as a function")
        }(this, XV), LV(this, XV, arguments)
      }
      return function(VV, XV) {
        if ("function" !== typeof XV && null !== XV) throw new TypeError("Super expression must either be null or a function");
        VV.prototype = Object.create(XV && XV.prototype, {
          constructor: {
            value: VV,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(VV, "prototype", {
          writable: !1
        }), XV && nV(VV, XV)
      }(XV, VV), PV = XV, (gV = [{
        key: "render",
        value: function() {
          var VV = this.props,
            XV = VV.offset,
            PV = VV.layout,
            gV = VV.width,
            cV = VV.dataKey,
            kV = VV.data,
            LV = VV.dataPointFormatter,
            TV = VV.xAxis,
            wV = VV.yAxis,
            nV = bV(VV, SV),
            eV = (0, IV.c)(nV, !1);
          "x" === this.props.direction && "number" !== TV.type && (0, pV.c)(!1);
          var sV = kV.map((function(VV) {
            var pV = LV(VV, cV),
              IV = pV.x,
              SV = pV.y,
              bV = pV.value,
              kV = pV.errorVal;
            if (!kV) return null;
            var nV, sV, YV = [];
            if (Array.isArray(kV)) {
              var UV = ZV(kV, 2);
              nV = UV[0], sV = UV[1]
            } else nV = sV = kV;
            if ("vertical" === PV) {
              var CV = TV.scale,
                lV = SV + XV,
                EV = lV + gV,
                OV = lV - gV,
                FV = CV(bV - nV),
                KV = CV(bV + sV);
              YV.push({
                x1: KV,
                y1: EV,
                x2: KV,
                y2: OV
              }), YV.push({
                x1: FV,
                y1: lV,
                x2: KV,
                y2: lV
              }), YV.push({
                x1: FV,
                y1: EV,
                x2: FV,
                y2: OV
              })
            } else if ("horizontal" === PV) {
              var rV = wV.scale,
                WV = IV + XV,
                dV = WV - gV,
                aV = WV + gV,
                iV = rV(bV - nV),
                zV = rV(bV + sV);
              YV.push({
                x1: dV,
                y1: zV,
                x2: aV,
                y2: zV
              }), YV.push({
                x1: WV,
                y1: iV,
                x2: WV,
                y2: zV
              }), YV.push({
                x1: dV,
                y1: iV,
                x2: aV,
                y2: iV
              })
            }
            return tV.createElement(fV.b, jV({
              className: "recharts-errorBar",
              key: "bar-".concat(YV.map((function(VV) {
                return "".concat(VV.x1, "-").concat(VV.x2, "-").concat(VV.y1, "-").concat(VV.y2)
              })))
            }, eV), YV.map((function(VV) {
              return tV.createElement("line", jV({}, VV, {
                key: "line-".concat(VV.x1, "-").concat(VV.x2, "-").concat(VV.y1, "-").concat(VV.y2)
              }))
            })))
          }));
          return tV.createElement(fV.b, {
            className: "recharts-errorBars"
          }, sV)
        }
      }]) && kV(PV.prototype, gV), cV && kV(PV, cV), Object.defineProperty(PV, "prototype", {
        writable: !1
      }), PV;
      var PV, gV, cV
    }(tV.Component);
    eV(YV, "defaultProps", {
      stroke: "black",
      strokeWidth: 1.5,
      width: 5,
      offset: 0,
      layout: "horizontal"
    }), eV(YV, "displayName", "ErrorBar")
  },
  7818: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => BV
    });
    var tV = PV(70),
      pV = PV(7588),
      fV = PV(6723),
      IV = PV.n(fV),
      SV = PV(6865),
      gV = PV.n(SV),
      jV = PV(7659),
      ZV = PV.n(jV),
      cV = PV(6524),
      bV = PV(7806),
      kV = PV(7579),
      LV = PV(7440),
      TV = PV(7733),
      wV = PV(7677),
      nV = PV(6614),
      eV = PV(6880),
      sV = PV(7457),
      YV = PV(7605),
      UV = ["type", "layout", "connectNulls", "ref"],
      CV = ["key"];

    function lV(VV) {
      return lV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, lV(VV)
    }

    function EV(VV, XV) {
      if (null == VV) return {};
      var PV, tV, pV = function(VV, XV) {
        if (null == VV) return {};
        var PV = {};
        for (var tV in VV)
          if (Object.prototype.hasOwnProperty.call(VV, tV)) {
            if (XV.indexOf(tV) >= 0) continue;
            PV[tV] = VV[tV]
          } return PV
      }(VV, XV);
      if (Object.getOwnPropertySymbols) {
        var fV = Object.getOwnPropertySymbols(VV);
        for (tV = 0; tV < fV.length; tV++) PV = fV[tV], XV.indexOf(PV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, PV) && (pV[PV] = VV[PV])
      }
      return pV
    }

    function OV() {
      return OV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var XV = 1; XV < arguments.length; XV++) {
          var PV = arguments[XV];
          for (var tV in PV) Object.prototype.hasOwnProperty.call(PV, tV) && (VV[tV] = PV[tV])
        }
        return VV
      }, OV.apply(this, arguments)
    }

    function FV(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function KV(VV) {
      for (var XV = 1; XV < arguments.length; XV++) {
        var PV = null != arguments[XV] ? arguments[XV] : {};
        XV % 2 ? FV(Object(PV), !0).forEach((function(XV) {
          vV(VV, XV, PV[XV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : FV(Object(PV)).forEach((function(XV) {
          Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
        }))
      }
      return VV
    }

    function rV(VV) {
      return function(VV) {
        if (Array.isArray(VV)) return WV(VV)
      }(VV) || function(VV) {
        if ("undefined" !== typeof Symbol && null != VV[Symbol.iterator] || null != VV["@@iterator"]) return Array.from(VV)
      }(VV) || function(VV, XV) {
        if (!VV) return;
        if ("string" === typeof VV) return WV(VV, XV);
        var PV = Object.prototype.toString.call(VV).slice(8, -1);
        "Object" === PV && VV.constructor && (PV = VV.constructor.name);
        if ("Map" === PV || "Set" === PV) return Array.from(VV);
        if ("Arguments" === PV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(PV)) return WV(VV, XV)
      }(VV) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function WV(VV, XV) {
      (null == XV || XV > VV.length) && (XV = VV.length);
      for (var PV = 0, tV = new Array(XV); PV < XV; PV++) tV[PV] = VV[PV];
      return tV
    }

    function dV(VV, XV) {
      for (var PV = 0; PV < XV.length; PV++) {
        var tV = XV[PV];
        tV.enumerable = tV.enumerable || !1, tV.configurable = !0, "value" in tV && (tV.writable = !0), Object.defineProperty(VV, DV(tV.key), tV)
      }
    }

    function aV(VV, XV, PV) {
      return XV = zV(XV),
        function(VV, XV) {
          if (XV && ("object" === lV(XV) || "function" === typeof XV)) return XV;
          if (void 0 !== XV) throw new TypeError("Derived constructors may only return object or undefined");
          return function(VV) {
            if (void 0 === VV) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return VV
          }(VV)
        }(VV, iV() ? Reflect.construct(XV, PV || [], zV(VV).constructor) : XV.apply(VV, PV))
    }

    function iV() {
      try {
        var VV = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (VV) {}
      return (iV = function() {
        return !!VV
      })()
    }

    function zV(VV) {
      return zV = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(VV) {
        return VV.__proto__ || Object.getPrototypeOf(VV)
      }, zV(VV)
    }

    function uV(VV, XV) {
      return uV = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(VV, XV) {
        return VV.__proto__ = XV, VV
      }, uV(VV, XV)
    }

    function vV(VV, XV, PV) {
      return (XV = DV(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }

    function DV(VV) {
      var XV = function(VV, XV) {
        if ("object" != lV(VV) || !VV) return VV;
        var PV = VV[Symbol.toPrimitive];
        if (void 0 !== PV) {
          var tV = PV.call(VV, XV || "default");
          if ("object" != lV(tV)) return tV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === XV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == lV(XV) ? XV : XV + ""
    }
    var BV = function(VV) {
      function XV() {
        var VV;
        ! function(VV, XV) {
          if (!(VV instanceof XV)) throw new TypeError("Cannot call a class as a function")
        }(this, XV);
        for (var PV = arguments.length, tV = new Array(PV), pV = 0; pV < PV; pV++) tV[pV] = arguments[pV];
        return vV(VV = aV(this, XV, [].concat(tV)), "state", {
          isAnimationFinished: !0,
          totalLength: 0
        }), vV(VV, "generateSimpleStrokeDasharray", (function(VV, XV) {
          return "".concat(XV, "px ").concat(VV - XV, "px")
        })), vV(VV, "getStrokeDasharray", (function(PV, tV, pV) {
          var fV = pV.reduce((function(VV, XV) {
            return VV + XV
          }));
          if (!fV) return VV.generateSimpleStrokeDasharray(tV, PV);
          for (var IV = Math.floor(PV / fV), SV = PV % fV, gV = tV - PV, jV = [], ZV = 0, cV = 0; ZV < pV.length; cV += pV[ZV], ++ZV)
            if (cV + pV[ZV] > SV) {
              jV = [].concat(rV(pV.slice(0, ZV)), [SV - cV]);
              break
            } var bV = jV.length % 2 === 0 ? [0, gV] : [gV];
          return [].concat(rV(XV.repeat(pV, IV)), rV(jV), bV).map((function(VV) {
            return "".concat(VV, "px")
          })).join(", ")
        })), vV(VV, "id", (0, nV.I)("recharts-line-")), vV(VV, "pathRef", (function(XV) {
          VV.mainCurve = XV
        })), vV(VV, "handleAnimationEnd", (function() {
          VV.setState({
            isAnimationFinished: !0
          }), VV.props.onAnimationEnd && VV.props.onAnimationEnd()
        })), vV(VV, "handleAnimationStart", (function() {
          VV.setState({
            isAnimationFinished: !1
          }), VV.props.onAnimationStart && VV.props.onAnimationStart()
        })), VV
      }
      return function(VV, XV) {
        if ("function" !== typeof XV && null !== XV) throw new TypeError("Super expression must either be null or a function");
        VV.prototype = Object.create(XV && XV.prototype, {
          constructor: {
            value: VV,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(VV, "prototype", {
          writable: !1
        }), XV && uV(VV, XV)
      }(XV, VV), PV = XV, fV = [{
        key: "componentDidMount",
        value: function() {
          if (this.props.isAnimationActive) {
            var VV = this.getTotalLength();
            this.setState({
              totalLength: VV
            })
          }
        }
      }, {
        key: "componentDidUpdate",
        value: function() {
          if (this.props.isAnimationActive) {
            var VV = this.getTotalLength();
            VV !== this.state.totalLength && this.setState({
              totalLength: VV
            })
          }
        }
      }, {
        key: "getTotalLength",
        value: function() {
          var VV = this.mainCurve;
          try {
            return VV && VV.getTotalLength && VV.getTotalLength() || 0
          } catch (XV) {
            return 0
          }
        }
      }, {
        key: "renderErrorBar",
        value: function(VV, XV) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var PV = this.props,
            pV = PV.points,
            fV = PV.xAxis,
            IV = PV.yAxis,
            SV = PV.layout,
            gV = PV.children,
            jV = (0, eV.g)(gV, wV.d);
          if (!jV) return null;
          var ZV = function(VV, XV) {
              return {
                x: VV.x,
                y: VV.y,
                value: VV.value,
                errorVal: (0, YV.V)(VV.payload, XV)
              }
            },
            cV = {
              clipPath: VV ? "url(#clipPath-".concat(XV, ")") : null
            };
          return tV.createElement(LV.b, cV, jV.map((function(VV) {
            return tV.cloneElement(VV, {
              key: "bar-".concat(VV.props.dataKey),
              data: pV,
              xAxis: fV,
              yAxis: IV,
              layout: SV,
              dataPointFormatter: ZV
            })
          })))
        }
      }, {
        key: "renderDots",
        value: function(VV, PV, pV) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var fV = this.props,
            IV = fV.dot,
            SV = fV.points,
            gV = fV.dataKey,
            jV = (0, eV.c)(this.props, !1),
            ZV = (0, eV.c)(IV, !0),
            cV = SV.map((function(VV, PV) {
              var tV = KV(KV(KV({
                key: "dot-".concat(PV),
                r: 3
              }, jV), ZV), {}, {
                index: PV,
                cx: VV.x,
                cy: VV.y,
                value: VV.value,
                dataKey: gV,
                payload: VV.payload,
                points: SV
              });
              return XV.renderDotItem(IV, tV)
            })),
            bV = {
              clipPath: VV ? "url(#clipPath-".concat(PV ? "" : "dots-").concat(pV, ")") : null
            };
          return tV.createElement(LV.b, OV({
            className: "recharts-line-dots",
            key: "dots"
          }, bV), cV)
        }
      }, {
        key: "renderCurveStatically",
        value: function(VV, XV, PV, pV) {
          var fV = this.props,
            IV = fV.type,
            SV = fV.layout,
            gV = fV.connectNulls,
            jV = (fV.ref, EV(fV, UV)),
            ZV = KV(KV(KV({}, (0, eV.c)(jV, !0)), {}, {
              fill: "none",
              className: "recharts-line-curve",
              clipPath: XV ? "url(#clipPath-".concat(PV, ")") : null,
              points: VV
            }, pV), {}, {
              type: IV,
              layout: SV,
              connectNulls: gV
            });
          return tV.createElement(bV.d, OV({}, ZV, {
            pathRef: this.pathRef
          }))
        }
      }, {
        key: "renderCurveWithAnimation",
        value: function(VV, XV) {
          var PV = this,
            fV = this.props,
            IV = fV.points,
            SV = fV.strokeDasharray,
            gV = fV.isAnimationActive,
            jV = fV.animationBegin,
            ZV = fV.animationDuration,
            cV = fV.animationEasing,
            bV = fV.animationId,
            kV = fV.animateNewValues,
            LV = fV.width,
            TV = fV.height,
            wV = this.state,
            eV = wV.prevPoints,
            sV = wV.totalLength;
          return tV.createElement(pV.c, {
            sc: jV,
            duration: ZV,
            isActive: gV,
            easing: cV,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "line-".concat(bV),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(tV) {
            var pV = tV.t;
            if (eV) {
              var fV = eV.length / IV.length,
                gV = IV.map((function(VV, XV) {
                  var PV = Math.floor(XV * fV);
                  if (eV[PV]) {
                    var tV = eV[PV],
                      IV = (0, nV.t)(tV.x, VV.x),
                      SV = (0, nV.t)(tV.y, VV.y);
                    return KV(KV({}, VV), {}, {
                      x: IV(pV),
                      y: SV(pV)
                    })
                  }
                  if (kV) {
                    var gV = (0, nV.t)(2 * LV, VV.x),
                      jV = (0, nV.t)(TV / 2, VV.y);
                    return KV(KV({}, VV), {}, {
                      x: gV(pV),
                      y: jV(pV)
                    })
                  }
                  return KV(KV({}, VV), {}, {
                    x: VV.x,
                    y: VV.y
                  })
                }));
              return PV.renderCurveStatically(gV, VV, XV)
            }
            var jV, ZV = (0, nV.t)(0, sV)(pV);
            if (SV) {
              var cV = "".concat(SV).split(/[,\s]+/gim).map((function(VV) {
                return parseFloat(VV)
              }));
              jV = PV.getStrokeDasharray(ZV, sV, cV)
            } else jV = PV.generateSimpleStrokeDasharray(sV, ZV);
            return PV.renderCurveStatically(IV, VV, XV, {
              strokeDasharray: jV
            })
          }))
        }
      }, {
        key: "renderCurve",
        value: function(VV, XV) {
          var PV = this.props,
            tV = PV.points,
            pV = PV.isAnimationActive,
            fV = this.state,
            IV = fV.prevPoints,
            SV = fV.totalLength;
          return pV && tV && tV.length && (!IV && SV > 0 || !ZV()(IV, tV)) ? this.renderCurveWithAnimation(VV, XV) : this.renderCurveStatically(tV, VV, XV)
        }
      }, {
        key: "render",
        value: function() {
          var VV, XV = this.props,
            PV = XV.hide,
            pV = XV.dot,
            fV = XV.points,
            IV = XV.className,
            SV = XV.xAxis,
            jV = XV.yAxis,
            ZV = XV.top,
            bV = XV.left,
            kV = XV.width,
            wV = XV.height,
            nV = XV.isAnimationActive,
            sV = XV.id;
          if (PV || !fV || !fV.length) return null;
          var YV = this.state.isAnimationFinished,
            UV = 1 === fV.length,
            CV = (0, cV.d)("recharts-line", IV),
            lV = SV && SV.allowDataOverflow,
            EV = jV && jV.allowDataOverflow,
            OV = lV || EV,
            FV = gV()(sV) ? this.id : sV,
            KV = null !== (VV = (0, eV.c)(pV, !1)) && void 0 !== VV ? VV : {
              r: 3,
              strokeWidth: 2
            },
            rV = KV.r,
            WV = void 0 === rV ? 3 : rV,
            dV = KV.strokeWidth,
            aV = void 0 === dV ? 2 : dV,
            iV = ((0, eV.q)(pV) ? pV : {}).clipDot,
            zV = void 0 === iV || iV,
            uV = 2 * WV + aV;
          return tV.createElement(LV.b, {
            className: CV
          }, lV || EV ? tV.createElement("defs", null, tV.createElement("clipPath", {
            id: "clipPath-".concat(FV)
          }, tV.createElement("rect", {
            x: lV ? bV : bV - kV / 2,
            y: EV ? ZV : ZV - wV / 2,
            width: lV ? kV : 2 * kV,
            height: EV ? wV : 2 * wV
          })), !zV && tV.createElement("clipPath", {
            id: "clipPath-dots-".concat(FV)
          }, tV.createElement("rect", {
            x: bV - uV / 2,
            y: ZV - uV / 2,
            width: kV + uV,
            height: wV + uV
          }))) : null, !UV && this.renderCurve(OV, FV), this.renderErrorBar(OV, FV), (UV || pV) && this.renderDots(OV, zV, FV), (!nV || YV) && TV.d.renderCallByParent(this.props, fV))
        }
      }], SV = [{
        key: "getDerivedStateFromProps",
        value: function(VV, XV) {
          return VV.animationId !== XV.prevAnimationId ? {
            prevAnimationId: VV.animationId,
            curPoints: VV.points,
            prevPoints: XV.curPoints
          } : VV.points !== XV.curPoints ? {
            curPoints: VV.points
          } : null
        }
      }, {
        key: "repeat",
        value: function(VV, XV) {
          for (var PV = VV.length % 2 !== 0 ? [].concat(rV(VV), [0]) : VV, tV = [], pV = 0; pV < XV; ++pV) tV = [].concat(rV(tV), rV(PV));
          return tV
        }
      }, {
        key: "renderDotItem",
        value: function(VV, XV) {
          var PV;
          if (tV.isValidElement(VV)) PV = tV.cloneElement(VV, XV);
          else if (IV()(VV)) PV = VV(XV);
          else {
            var pV = XV.key,
              fV = EV(XV, CV),
              SV = (0, cV.d)("recharts-line-dot", "boolean" !== typeof VV ? VV.className : "");
            PV = tV.createElement(kV.e, OV({
              key: pV
            }, fV, {
              className: SV
            }))
          }
          return PV
        }
      }], fV && dV(PV.prototype, fV), SV && dV(PV, SV), Object.defineProperty(PV, "prototype", {
        writable: !1
      }), PV;
      var PV, fV, SV
    }(tV.PureComponent);
    vV(BV, "displayName", "Line"), vV(BV, "defaultProps", {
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
      isAnimationActive: !sV.c.isSsr,
      animateNewValues: !0,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease",
      hide: !1,
      label: !1
    }), vV(BV, "getComposedData", (function(VV) {
      var XV = VV.props,
        PV = VV.xAxis,
        tV = VV.yAxis,
        pV = VV.xAxisTicks,
        fV = VV.yAxisTicks,
        IV = VV.dataKey,
        SV = VV.bandSize,
        jV = VV.displayedData,
        ZV = VV.offset,
        cV = XV.layout;
      return KV({
        points: jV.map((function(VV, XV) {
          var jV = (0, YV.V)(VV, IV);
          return "horizontal" === cV ? {
            x: (0, YV.y)({
              axis: PV,
              ticks: pV,
              bandSize: SV,
              entry: VV,
              index: XV
            }),
            y: gV()(jV) ? null : tV.scale(jV),
            value: jV,
            payload: VV
          } : {
            x: gV()(jV) ? null : PV.scale(jV),
            y: (0, YV.y)({
              axis: tV,
              ticks: fV,
              bandSize: SV,
              entry: VV,
              index: XV
            }),
            value: jV,
            payload: VV
          }
        })),
        layout: cV
      }, ZV)
    }))
  },
  7768: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => aV
    });
    var tV = PV(70),
      pV = PV(6723),
      fV = PV.n(pV),
      IV = PV(7770),
      SV = PV.n(IV),
      gV = PV(6524),
      jV = PV(7440),
      ZV = PV(7689),
      cV = PV(7701),
      bV = PV(6614),
      kV = PV(7704),
      LV = PV(6873),
      TV = PV(6880),
      wV = PV(7780);

    function nV(VV) {
      return nV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, nV(VV)
    }

    function eV(VV, XV) {
      for (var PV = 0; PV < XV.length; PV++) {
        var tV = XV[PV];
        tV.enumerable = tV.enumerable || !1, tV.configurable = !0, "value" in tV && (tV.writable = !0), Object.defineProperty(VV, FV(tV.key), tV)
      }
    }

    function sV(VV, XV, PV) {
      return XV = UV(XV),
        function(VV, XV) {
          if (XV && ("object" === nV(XV) || "function" === typeof XV)) return XV;
          if (void 0 !== XV) throw new TypeError("Derived constructors may only return object or undefined");
          return function(VV) {
            if (void 0 === VV) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return VV
          }(VV)
        }(VV, YV() ? Reflect.construct(XV, PV || [], UV(VV).constructor) : XV.apply(VV, PV))
    }

    function YV() {
      try {
        var VV = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (VV) {}
      return (YV = function() {
        return !!VV
      })()
    }

    function UV(VV) {
      return UV = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(VV) {
        return VV.__proto__ || Object.getPrototypeOf(VV)
      }, UV(VV)
    }

    function CV(VV, XV) {
      return CV = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(VV, XV) {
        return VV.__proto__ = XV, VV
      }, CV(VV, XV)
    }

    function lV(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function EV(VV) {
      for (var XV = 1; XV < arguments.length; XV++) {
        var PV = null != arguments[XV] ? arguments[XV] : {};
        XV % 2 ? lV(Object(PV), !0).forEach((function(XV) {
          OV(VV, XV, PV[XV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : lV(Object(PV)).forEach((function(XV) {
          Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
        }))
      }
      return VV
    }

    function OV(VV, XV, PV) {
      return (XV = FV(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }

    function FV(VV) {
      var XV = function(VV, XV) {
        if ("object" != nV(VV) || !VV) return VV;
        var PV = VV[Symbol.toPrimitive];
        if (void 0 !== PV) {
          var tV = PV.call(VV, XV || "default");
          if ("object" != nV(tV)) return tV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === XV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == nV(XV) ? XV : XV + ""
    }

    function KV(VV, XV) {
      return function(VV) {
        if (Array.isArray(VV)) return VV
      }(VV) || function(VV, XV) {
        var PV = null == VV ? null : "undefined" != typeof Symbol && VV[Symbol.iterator] || VV["@@iterator"];
        if (null != PV) {
          var tV, pV, fV, IV, SV = [],
            gV = !0,
            jV = !1;
          try {
            if (fV = (PV = PV.call(VV)).next, 0 === XV) {
              if (Object(PV) !== PV) return;
              gV = !1
            } else
              for (; !(gV = (tV = fV.call(PV)).done) && (SV.push(tV.value), SV.length !== XV); gV = !0);
          } catch (VV) {
            jV = !0, pV = VV
          } finally {
            try {
              if (!gV && null != PV.return && (IV = PV.return(), Object(IV) !== IV)) return
            } finally {
              if (jV) throw pV
            }
          }
          return SV
        }
      }(VV, XV) || function(VV, XV) {
        if (!VV) return;
        if ("string" === typeof VV) return rV(VV, XV);
        var PV = Object.prototype.toString.call(VV).slice(8, -1);
        "Object" === PV && VV.constructor && (PV = VV.constructor.name);
        if ("Map" === PV || "Set" === PV) return Array.from(VV);
        if ("Arguments" === PV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(PV)) return rV(VV, XV)
      }(VV, XV) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function rV(VV, XV) {
      (null == XV || XV > VV.length) && (XV = VV.length);
      for (var PV = 0, tV = new Array(XV); PV < XV; PV++) tV[PV] = VV[PV];
      return tV
    }

    function WV() {
      return WV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var XV = 1; XV < arguments.length; XV++) {
          var PV = arguments[XV];
          for (var tV in PV) Object.prototype.hasOwnProperty.call(PV, tV) && (VV[tV] = PV[tV])
        }
        return VV
      }, WV.apply(this, arguments)
    }

    function dV(VV) {
      var XV = VV.x,
        PV = VV.y,
        pV = VV.segment,
        IV = VV.xAxisId,
        nV = VV.yAxisId,
        eV = VV.shape,
        sV = VV.className,
        YV = VV.alwaysShow,
        UV = (0, wV.q)(),
        CV = (0, wV.C)(IV),
        lV = (0, wV.D)(nV),
        OV = (0, wV.y)();
      if (!UV || !OV) return null;
      (0, LV.b)(void 0 === YV, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
      var FV = function(VV, XV, PV, tV, pV, fV, IV, gV, jV) {
        var ZV = pV.x,
          bV = pV.y,
          kV = pV.width,
          LV = pV.height;
        if (PV) {
          var TV = jV.y,
            wV = VV.y.apply(TV, {
              position: fV
            });
          if ((0, cV.c)(jV, "discard") && !VV.y.isInRange(wV)) return null;
          var nV = [{
            x: ZV + kV,
            y: wV
          }, {
            x: ZV,
            y: wV
          }];
          return "left" === gV ? nV.reverse() : nV
        }
        if (XV) {
          var eV = jV.x,
            sV = VV.x.apply(eV, {
              position: fV
            });
          if ((0, cV.c)(jV, "discard") && !VV.x.isInRange(sV)) return null;
          var YV = [{
            x: sV,
            y: bV + LV
          }, {
            x: sV,
            y: bV
          }];
          return "top" === IV ? YV.reverse() : YV
        }
        if (tV) {
          var UV = jV.segment.map((function(XV) {
            return VV.apply(XV, {
              position: fV
            })
          }));
          return (0, cV.c)(jV, "discard") && SV()(UV, (function(XV) {
            return !VV.isInRange(XV)
          })) ? null : UV
        }
        return null
      }((0, kV.e)({
        x: CV.scale,
        y: lV.scale
      }), (0, bV.z)(XV), (0, bV.z)(PV), pV && 2 === pV.length, OV, VV.position, CV.orientation, lV.orientation, VV);
      if (!FV) return null;
      var rV = KV(FV, 2),
        dV = rV[0],
        aV = dV.x,
        iV = dV.y,
        zV = rV[1],
        uV = zV.x,
        vV = zV.y,
        DV = EV(EV({
          clipPath: (0, cV.c)(VV, "hidden") ? "url(#".concat(UV, ")") : void 0
        }, (0, TV.c)(VV, !0)), {}, {
          x1: aV,
          y1: iV,
          x2: uV,
          y2: vV
        });
      return tV.createElement(jV.b, {
        className: (0, gV.d)("recharts-reference-line", sV)
      }, function(VV, XV) {
        return tV.isValidElement(VV) ? tV.cloneElement(VV, XV) : fV()(VV) ? VV(XV) : tV.createElement("line", WV({}, XV, {
          className: "recharts-reference-line-line"
        }))
      }(eV, DV), ZV.d.renderCallByParent(VV, (0, kV.o)({
        x1: aV,
        y1: iV,
        x2: uV,
        y2: vV
      })))
    }
    var aV = function(VV) {
      function XV() {
        return function(VV, XV) {
          if (!(VV instanceof XV)) throw new TypeError("Cannot call a class as a function")
        }(this, XV), sV(this, XV, arguments)
      }
      return function(VV, XV) {
        if ("function" !== typeof XV && null !== XV) throw new TypeError("Super expression must either be null or a function");
        VV.prototype = Object.create(XV && XV.prototype, {
          constructor: {
            value: VV,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(VV, "prototype", {
          writable: !1
        }), XV && CV(VV, XV)
      }(XV, VV), PV = XV, (pV = [{
        key: "render",
        value: function() {
          return tV.createElement(dV, this.props)
        }
      }]) && eV(PV.prototype, pV), fV && eV(PV, fV), Object.defineProperty(PV, "prototype", {
        writable: !1
      }), PV;
      var PV, pV, fV
    }(tV.Component);
    OV(aV, "displayName", "ReferenceLine"), OV(aV, "defaultProps", {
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
  7823: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => eV
    });
    var tV = PV(70),
      pV = PV(6524),
      fV = PV(7780),
      IV = PV(7831),
      SV = PV(7605);

    function gV(VV) {
      return gV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, gV(VV)
    }

    function jV(VV, XV) {
      for (var PV = 0; PV < XV.length; PV++) {
        var tV = XV[PV];
        tV.enumerable = tV.enumerable || !1, tV.configurable = !0, "value" in tV && (tV.writable = !0), Object.defineProperty(VV, TV(tV.key), tV)
      }
    }

    function ZV(VV, XV, PV) {
      return XV = bV(XV),
        function(VV, XV) {
          if (XV && ("object" === gV(XV) || "function" === typeof XV)) return XV;
          if (void 0 !== XV) throw new TypeError("Derived constructors may only return object or undefined");
          return function(VV) {
            if (void 0 === VV) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return VV
          }(VV)
        }(VV, cV() ? Reflect.construct(XV, PV || [], bV(VV).constructor) : XV.apply(VV, PV))
    }

    function cV() {
      try {
        var VV = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (VV) {}
      return (cV = function() {
        return !!VV
      })()
    }

    function bV(VV) {
      return bV = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(VV) {
        return VV.__proto__ || Object.getPrototypeOf(VV)
      }, bV(VV)
    }

    function kV(VV, XV) {
      return kV = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(VV, XV) {
        return VV.__proto__ = XV, VV
      }, kV(VV, XV)
    }

    function LV(VV, XV, PV) {
      return (XV = TV(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }

    function TV(VV) {
      var XV = function(VV, XV) {
        if ("object" != gV(VV) || !VV) return VV;
        var PV = VV[Symbol.toPrimitive];
        if (void 0 !== PV) {
          var tV = PV.call(VV, XV || "default");
          if ("object" != gV(tV)) return tV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === XV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == gV(XV) ? XV : XV + ""
    }

    function wV() {
      return wV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var XV = 1; XV < arguments.length; XV++) {
          var PV = arguments[XV];
          for (var tV in PV) Object.prototype.hasOwnProperty.call(PV, tV) && (VV[tV] = PV[tV])
        }
        return VV
      }, wV.apply(this, arguments)
    }

    function nV(VV) {
      var XV = VV.xAxisId,
        PV = (0, fV.m)(),
        gV = (0, fV.i)(),
        jV = (0, fV.C)(XV);
      return null == jV ? null : tV.createElement(IV.d, wV({}, jV, {
        className: (0, pV.d)("recharts-".concat(jV.axisType, " ").concat(jV.axisType), jV.className),
        viewBox: {
          x: 0,
          y: 0,
          width: PV,
          height: gV
        },
        ticksGenerator: function(VV) {
          return (0, SV.R)(VV, !0)
        }
      }))
    }
    var eV = function(VV) {
      function XV() {
        return function(VV, XV) {
          if (!(VV instanceof XV)) throw new TypeError("Cannot call a class as a function")
        }(this, XV), ZV(this, XV, arguments)
      }
      return function(VV, XV) {
        if ("function" !== typeof XV && null !== XV) throw new TypeError("Super expression must either be null or a function");
        VV.prototype = Object.create(XV && XV.prototype, {
          constructor: {
            value: VV,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(VV, "prototype", {
          writable: !1
        }), XV && kV(VV, XV)
      }(XV, VV), PV = XV, (pV = [{
        key: "render",
        value: function() {
          return tV.createElement(nV, this.props)
        }
      }]) && jV(PV.prototype, pV), fV && jV(PV, fV), Object.defineProperty(PV, "prototype", {
        writable: !1
      }), PV;
      var PV, pV, fV
    }(tV.Component);
    LV(eV, "displayName", "XAxis"), LV(eV, "defaultProps", {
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
  7842: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => eV
    });
    var tV = PV(70),
      pV = PV(6524),
      fV = PV(7780),
      IV = PV(7831),
      SV = PV(7605);

    function gV(VV) {
      return gV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, gV(VV)
    }

    function jV(VV, XV) {
      for (var PV = 0; PV < XV.length; PV++) {
        var tV = XV[PV];
        tV.enumerable = tV.enumerable || !1, tV.configurable = !0, "value" in tV && (tV.writable = !0), Object.defineProperty(VV, TV(tV.key), tV)
      }
    }

    function ZV(VV, XV, PV) {
      return XV = bV(XV),
        function(VV, XV) {
          if (XV && ("object" === gV(XV) || "function" === typeof XV)) return XV;
          if (void 0 !== XV) throw new TypeError("Derived constructors may only return object or undefined");
          return function(VV) {
            if (void 0 === VV) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return VV
          }(VV)
        }(VV, cV() ? Reflect.construct(XV, PV || [], bV(VV).constructor) : XV.apply(VV, PV))
    }

    function cV() {
      try {
        var VV = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (VV) {}
      return (cV = function() {
        return !!VV
      })()
    }

    function bV(VV) {
      return bV = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(VV) {
        return VV.__proto__ || Object.getPrototypeOf(VV)
      }, bV(VV)
    }

    function kV(VV, XV) {
      return kV = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(VV, XV) {
        return VV.__proto__ = XV, VV
      }, kV(VV, XV)
    }

    function LV(VV, XV, PV) {
      return (XV = TV(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }

    function TV(VV) {
      var XV = function(VV, XV) {
        if ("object" != gV(VV) || !VV) return VV;
        var PV = VV[Symbol.toPrimitive];
        if (void 0 !== PV) {
          var tV = PV.call(VV, XV || "default");
          if ("object" != gV(tV)) return tV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === XV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == gV(XV) ? XV : XV + ""
    }

    function wV() {
      return wV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var XV = 1; XV < arguments.length; XV++) {
          var PV = arguments[XV];
          for (var tV in PV) Object.prototype.hasOwnProperty.call(PV, tV) && (VV[tV] = PV[tV])
        }
        return VV
      }, wV.apply(this, arguments)
    }
    var nV = function(VV) {
        var XV = VV.yAxisId,
          PV = (0, fV.m)(),
          gV = (0, fV.i)(),
          jV = (0, fV.D)(XV);
        return null == jV ? null : tV.createElement(IV.d, wV({}, jV, {
          className: (0, pV.d)("recharts-".concat(jV.axisType, " ").concat(jV.axisType), jV.className),
          viewBox: {
            x: 0,
            y: 0,
            width: PV,
            height: gV
          },
          ticksGenerator: function(VV) {
            return (0, SV.R)(VV, !0)
          }
        }))
      },
      eV = function(VV) {
        function XV() {
          return function(VV, XV) {
            if (!(VV instanceof XV)) throw new TypeError("Cannot call a class as a function")
          }(this, XV), ZV(this, XV, arguments)
        }
        return function(VV, XV) {
          if ("function" !== typeof XV && null !== XV) throw new TypeError("Super expression must either be null or a function");
          VV.prototype = Object.create(XV && XV.prototype, {
            constructor: {
              value: VV,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(VV, "prototype", {
            writable: !1
          }), XV && kV(VV, XV)
        }(XV, VV), PV = XV, (pV = [{
          key: "render",
          value: function() {
            return tV.createElement(nV, this.props)
          }
        }]) && jV(PV.prototype, pV), fV && jV(PV, fV), Object.defineProperty(PV, "prototype", {
          writable: !1
        }), PV;
        var PV, pV, fV
      }(tV.Component);
    LV(eV, "displayName", "YAxis"), LV(eV, "defaultProps", {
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
  7835: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => TV
    });
    var tV = PV(6723),
      pV = PV.n(tV),
      fV = PV(6614),
      IV = PV(7602),
      SV = PV(7457),
      gV = PV(7704);

    function jV(VV, XV, PV) {
      if (XV < 1) return [];
      if (1 === XV && void 0 === PV) return VV;
      for (var tV = [], pV = 0; pV < VV.length; pV += XV) {
        if (void 0 !== PV && !0 !== PV(VV[pV])) return;
        tV.push(VV[pV])
      }
      return tV
    }

    function ZV(VV, XV, PV, tV, pV) {
      if (VV * XV < VV * tV || VV * XV > VV * pV) return !1;
      var fV = PV();
      return VV * (XV - VV * fV / 2 - tV) >= 0 && VV * (XV + VV * fV / 2 - pV) <= 0
    }

    function cV(VV) {
      return cV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, cV(VV)
    }

    function bV(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function kV(VV) {
      for (var XV = 1; XV < arguments.length; XV++) {
        var PV = null != arguments[XV] ? arguments[XV] : {};
        XV % 2 ? bV(Object(PV), !0).forEach((function(XV) {
          LV(VV, XV, PV[XV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : bV(Object(PV)).forEach((function(XV) {
          Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
        }))
      }
      return VV
    }

    function LV(VV, XV, PV) {
      return (XV = function(VV) {
        var XV = function(VV, XV) {
          if ("object" != cV(VV) || !VV) return VV;
          var PV = VV[Symbol.toPrimitive];
          if (void 0 !== PV) {
            var tV = PV.call(VV, XV || "default");
            if ("object" != cV(tV)) return tV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === XV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == cV(XV) ? XV : XV + ""
      }(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }

    function TV(VV, XV, PV) {
      var tV = VV.rc,
        cV = VV.ticks,
        bV = VV.viewBox,
        LV = VV.minTickGap,
        TV = VV.orientation,
        wV = VV.interval,
        nV = VV.tickFormatter,
        eV = VV.unit,
        sV = VV.angle;
      if (!cV || !cV.length || !tV) return [];
      if ((0, fV.D)(wV) || SV.c.isSsr) return function(VV, XV) {
        return jV(VV, XV + 1)
      }(cV, "number" === typeof wV && (0, fV.D)(wV) ? wV : 0);
      var YV = [],
        UV = "top" === TV || "bottom" === TV ? "width" : "height",
        CV = eV && "width" === UV ? (0, IV.c)(eV, {
          fontSize: XV,
          letterSpacing: PV
        }) : {
          width: 0,
          height: 0
        },
        lV = function(VV, tV) {
          var fV = pV()(nV) ? nV(VV.value, tV) : VV.value;
          return "width" === UV ? function(VV, XV, PV) {
            var tV = {
              width: VV.width + XV.width,
              height: VV.height + XV.height
            };
            return (0, gV.k)(tV, PV)
          }((0, IV.c)(fV, {
            fontSize: XV,
            letterSpacing: PV
          }), CV, sV) : (0, IV.c)(fV, {
            fontSize: XV,
            letterSpacing: PV
          })[UV]
        },
        EV = cV.length >= 2 ? (0, fV.H)(cV[1].coordinate - cV[0].coordinate) : 1,
        OV = function(VV, XV, PV) {
          var tV = "width" === PV,
            pV = VV.x,
            fV = VV.y,
            IV = VV.width,
            SV = VV.height;
          return 1 === XV ? {
            start: tV ? pV : fV,
            end: tV ? pV + IV : fV + SV
          } : {
            start: tV ? pV + IV : fV + SV,
            end: tV ? pV : fV
          }
        }(bV, EV, UV);
      return "equidistantPreserveStart" === wV ? function(VV, XV, PV, tV, pV) {
        for (var fV, IV = (tV || []).slice(), SV = XV.start, gV = XV.end, cV = 0, bV = 1, kV = SV, LV = function() {
            var XV = null === tV || void 0 === tV ? void 0 : tV[cV];
            if (void 0 === XV) return {
              v: jV(tV, bV)
            };
            var fV, IV = cV,
              LV = function() {
                return void 0 === fV && (fV = PV(XV, IV)), fV
              },
              TV = XV.coordinate,
              wV = 0 === cV || ZV(VV, TV, LV, kV, gV);
            wV || (cV = 0, kV = SV, bV += 1), wV && (kV = TV + VV * (LV() / 2 + pV), cV += bV)
          }; bV <= IV.length;)
          if (fV = LV()) return fV.v;
        return []
      }(EV, OV, lV, cV, LV) : (YV = "preserveStart" === wV || "preserveStartEnd" === wV ? function(VV, XV, PV, tV, pV, fV) {
        var IV = (tV || []).slice(),
          SV = IV.length,
          gV = XV.start,
          jV = XV.end;
        if (fV) {
          var cV = tV[SV - 1],
            bV = PV(cV, SV - 1),
            LV = VV * (cV.coordinate + VV * bV / 2 - jV);
          IV[SV - 1] = cV = kV(kV({}, cV), {}, {
            tickCoord: LV > 0 ? cV.coordinate - LV * VV : cV.coordinate
          }), ZV(VV, cV.tickCoord, (function() {
            return bV
          }), gV, jV) && (jV = cV.tickCoord - VV * (bV / 2 + pV), IV[SV - 1] = kV(kV({}, cV), {}, {
            isShow: !0
          }))
        }
        for (var TV = fV ? SV - 1 : SV, wV = function(XV) {
            var tV, fV = IV[XV],
              SV = function() {
                return void 0 === tV && (tV = PV(fV, XV)), tV
              };
            if (0 === XV) {
              var cV = VV * (fV.coordinate - VV * SV() / 2 - gV);
              IV[XV] = fV = kV(kV({}, fV), {}, {
                tickCoord: cV < 0 ? fV.coordinate - cV * VV : fV.coordinate
              })
            } else IV[XV] = fV = kV(kV({}, fV), {}, {
              tickCoord: fV.coordinate
            });
            ZV(VV, fV.tickCoord, SV, gV, jV) && (gV = fV.tickCoord + VV * (SV() / 2 + pV), IV[XV] = kV(kV({}, fV), {}, {
              isShow: !0
            }))
          }, nV = 0; nV < TV; nV++) wV(nV);
        return IV
      }(EV, OV, lV, cV, LV, "preserveStartEnd" === wV) : function(VV, XV, PV, tV, pV) {
        for (var fV = (tV || []).slice(), IV = fV.length, SV = XV.start, gV = XV.end, jV = function(XV) {
            var tV, jV = fV[XV],
              cV = function() {
                return void 0 === tV && (tV = PV(jV, XV)), tV
              };
            if (XV === IV - 1) {
              var bV = VV * (jV.coordinate + VV * cV() / 2 - gV);
              fV[XV] = jV = kV(kV({}, jV), {}, {
                tickCoord: bV > 0 ? jV.coordinate - bV * VV : jV.coordinate
              })
            } else fV[XV] = jV = kV(kV({}, jV), {}, {
              tickCoord: jV.coordinate
            });
            ZV(VV, jV.tickCoord, cV, SV, gV) && (gV = jV.tickCoord - VV * (cV() / 2 + pV), fV[XV] = kV(kV({}, jV), {}, {
              isShow: !0
            }))
          }, cV = IV - 1; cV >= 0; cV--) jV(cV);
        return fV
      }(EV, OV, lV, cV, LV), YV.filter((function(VV) {
        return VV.isShow
      })))
    }
  },
  7855: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => gV
    });
    var tV = PV(6917),
      pV = PV(7722),
      fV = PV(7823),
      IV = PV(7842),
      SV = PV(7704),
      gV = (0, tV.e)({
        chartName: "BarChart",
        GraphicalChild: pV.c,
        defaultTooltipEventType: "axis",
        validateTooltipEventTypes: ["axis", "item"],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: fV.c
        }, {
          axisType: "yAxis",
          AxisComp: IV.d
        }],
        formatAxisMap: SV.h
      })
  },
  6910: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => pX
    });
    var tV = PV(6917),
      pV = PV(7814),
      fV = PV(7722),
      IV = PV(7818),
      SV = PV(70),
      gV = PV(7588),
      jV = PV(6865),
      ZV = PV.n(jV),
      cV = PV(7659),
      bV = PV.n(cV),
      kV = PV(6723),
      LV = PV.n(kV),
      TV = PV(6524),
      wV = PV(7440),
      nV = PV(7733),
      eV = PV(6880),
      sV = PV(7457);

    function YV(VV) {
      return YV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, YV(VV)
    }

    function UV(VV, XV) {
      for (var PV = 0; PV < XV.length; PV++) {
        var tV = XV[PV];
        tV.enumerable = tV.enumerable || !1, tV.configurable = !0, "value" in tV && (tV.writable = !0), Object.defineProperty(VV, KV(tV.key), tV)
      }
    }

    function CV(VV, XV, PV) {
      return XV = EV(XV),
        function(VV, XV) {
          if (XV && ("object" === YV(XV) || "function" === typeof XV)) return XV;
          if (void 0 !== XV) throw new TypeError("Derived constructors may only return object or undefined");
          return function(VV) {
            if (void 0 === VV) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return VV
          }(VV)
        }(VV, lV() ? Reflect.construct(XV, PV || [], EV(VV).constructor) : XV.apply(VV, PV))
    }

    function lV() {
      try {
        var VV = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (VV) {}
      return (lV = function() {
        return !!VV
      })()
    }

    function EV(VV) {
      return EV = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(VV) {
        return VV.__proto__ || Object.getPrototypeOf(VV)
      }, EV(VV)
    }

    function OV(VV, XV) {
      return OV = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(VV, XV) {
        return VV.__proto__ = XV, VV
      }, OV(VV, XV)
    }

    function FV(VV, XV, PV) {
      return (XV = KV(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }

    function KV(VV) {
      var XV = function(VV, XV) {
        if ("object" != YV(VV) || !VV) return VV;
        var PV = VV[Symbol.toPrimitive];
        if (void 0 !== PV) {
          var tV = PV.call(VV, XV || "default");
          if ("object" != YV(tV)) return tV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === XV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == YV(XV) ? XV : XV + ""
    }
    var rV = function(VV) {
      function XV() {
        return function(VV, XV) {
          if (!(VV instanceof XV)) throw new TypeError("Cannot call a class as a function")
        }(this, XV), CV(this, XV, arguments)
      }
      return function(VV, XV) {
        if ("function" !== typeof XV && null !== XV) throw new TypeError("Super expression must either be null or a function");
        VV.prototype = Object.create(XV && XV.prototype, {
          constructor: {
            value: VV,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(VV, "prototype", {
          writable: !1
        }), XV && OV(VV, XV)
      }(XV, VV), PV = XV, (tV = [{
        key: "render",
        value: function() {
          return null
        }
      }]) && UV(PV.prototype, tV), pV && UV(PV, pV), Object.defineProperty(PV, "prototype", {
        writable: !1
      }), PV;
      var PV, tV, pV
    }(SV.Component);
    FV(rV, "displayName", "ZAxis"), FV(rV, "defaultProps", {
      zAxisId: 0,
      range: [64, 64],
      scale: "auto",
      type: "number"
    });
    var WV = PV(7806),
      dV = PV(7677),
      aV = PV(7727),
      iV = PV(6614),
      zV = PV(7605),
      uV = PV(6904),
      vV = PV(7521),
      DV = PV(7742),
      BV = ["option", "isActive"];

    function QV() {
      return QV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var XV = 1; XV < arguments.length; XV++) {
          var PV = arguments[XV];
          for (var tV in PV) Object.prototype.hasOwnProperty.call(PV, tV) && (VV[tV] = PV[tV])
        }
        return VV
      }, QV.apply(this, arguments)
    }

    function oV(VV, XV) {
      if (null == VV) return {};
      var PV, tV, pV = function(VV, XV) {
        if (null == VV) return {};
        var PV = {};
        for (var tV in VV)
          if (Object.prototype.hasOwnProperty.call(VV, tV)) {
            if (XV.indexOf(tV) >= 0) continue;
            PV[tV] = VV[tV]
          } return PV
      }(VV, XV);
      if (Object.getOwnPropertySymbols) {
        var fV = Object.getOwnPropertySymbols(VV);
        for (tV = 0; tV < fV.length; tV++) PV = fV[tV], XV.indexOf(PV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, PV) && (pV[PV] = VV[PV])
      }
      return pV
    }

    function hV(VV) {
      var XV = VV.option,
        PV = VV.isActive,
        tV = oV(VV, BV);
      return "string" === typeof XV ? SV.createElement(DV.d, QV({
        option: SV.createElement(vV.b, QV({
          type: XV
        }, tV)),
        isActive: PV,
        shapeType: "symbols"
      }, tV)) : SV.createElement(DV.d, QV({
        option: XV,
        isActive: PV,
        shapeType: "symbols"
      }, tV))
    }

    function qV(VV) {
      return qV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, qV(VV)
    }

    function GV() {
      return GV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var XV = 1; XV < arguments.length; XV++) {
          var PV = arguments[XV];
          for (var tV in PV) Object.prototype.hasOwnProperty.call(PV, tV) && (VV[tV] = PV[tV])
        }
        return VV
      }, GV.apply(this, arguments)
    }

    function JV(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function NV(VV) {
      for (var XV = 1; XV < arguments.length; XV++) {
        var PV = null != arguments[XV] ? arguments[XV] : {};
        XV % 2 ? JV(Object(PV), !0).forEach((function(XV) {
          HV(VV, XV, PV[XV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : JV(Object(PV)).forEach((function(XV) {
          Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
        }))
      }
      return VV
    }

    function RV(VV, XV) {
      for (var PV = 0; PV < XV.length; PV++) {
        var tV = XV[PV];
        tV.enumerable = tV.enumerable || !1, tV.configurable = !0, "value" in tV && (tV.writable = !0), Object.defineProperty(VV, mV(tV.key), tV)
      }
    }

    function MV(VV, XV, PV) {
      return XV = yV(XV),
        function(VV, XV) {
          if (XV && ("object" === qV(XV) || "function" === typeof XV)) return XV;
          if (void 0 !== XV) throw new TypeError("Derived constructors may only return object or undefined");
          return function(VV) {
            if (void 0 === VV) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return VV
          }(VV)
        }(VV, AV() ? Reflect.construct(XV, PV || [], yV(VV).constructor) : XV.apply(VV, PV))
    }

    function AV() {
      try {
        var VV = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (VV) {}
      return (AV = function() {
        return !!VV
      })()
    }

    function yV(VV) {
      return yV = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(VV) {
        return VV.__proto__ || Object.getPrototypeOf(VV)
      }, yV(VV)
    }

    function xV(VV, XV) {
      return xV = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(VV, XV) {
        return VV.__proto__ = XV, VV
      }, xV(VV, XV)
    }

    function HV(VV, XV, PV) {
      return (XV = mV(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }

    function mV(VV) {
      var XV = function(VV, XV) {
        if ("object" != qV(VV) || !VV) return VV;
        var PV = VV[Symbol.toPrimitive];
        if (void 0 !== PV) {
          var tV = PV.call(VV, XV || "default");
          if ("object" != qV(tV)) return tV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === XV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == qV(XV) ? XV : XV + ""
    }
    var VX = function(VV) {
      function XV() {
        var VV;
        ! function(VV, XV) {
          if (!(VV instanceof XV)) throw new TypeError("Cannot call a class as a function")
        }(this, XV);
        for (var PV = arguments.length, tV = new Array(PV), pV = 0; pV < PV; pV++) tV[pV] = arguments[pV];
        return HV(VV = MV(this, XV, [].concat(tV)), "state", {
          isAnimationFinished: !1
        }), HV(VV, "handleAnimationEnd", (function() {
          VV.setState({
            isAnimationFinished: !0
          })
        })), HV(VV, "handleAnimationStart", (function() {
          VV.setState({
            isAnimationFinished: !1
          })
        })), HV(VV, "id", (0, iV.I)("recharts-scatter-")), VV
      }
      return function(VV, XV) {
        if ("function" !== typeof XV && null !== XV) throw new TypeError("Super expression must either be null or a function");
        VV.prototype = Object.create(XV && XV.prototype, {
          constructor: {
            value: VV,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(VV, "prototype", {
          writable: !1
        }), XV && xV(VV, XV)
      }(XV, VV), PV = XV, tV = [{
        key: "renderSymbolsStatically",
        value: function(VV) {
          var XV = this,
            PV = this.props,
            tV = PV.shape,
            pV = PV.activeShape,
            fV = PV.activeIndex,
            IV = (0, eV.c)(this.props, !1);
          return VV.map((function(VV, PV) {
            var gV = fV === PV,
              jV = gV ? pV : tV,
              ZV = NV(NV({}, IV), VV);
            return SV.createElement(wV.b, GV({
              className: "recharts-scatter-symbol",
              key: "symbol-".concat(null === VV || void 0 === VV ? void 0 : VV.cx, "-").concat(null === VV || void 0 === VV ? void 0 : VV.cy, "-").concat(null === VV || void 0 === VV ? void 0 : VV.size, "-").concat(PV)
            }, (0, uV.n)(XV.props, VV, PV), {
              role: "img"
            }), SV.createElement(hV, GV({
              option: jV,
              isActive: gV,
              key: "symbol-".concat(PV)
            }, ZV)))
          }))
        }
      }, {
        key: "renderSymbolsWithAnimation",
        value: function() {
          var VV = this,
            XV = this.props,
            PV = XV.points,
            tV = XV.isAnimationActive,
            pV = XV.animationBegin,
            fV = XV.animationDuration,
            IV = XV.animationEasing,
            jV = XV.animationId,
            ZV = this.state.prevPoints;
          return SV.createElement(gV.c, {
            sc: pV,
            duration: fV,
            isActive: tV,
            easing: IV,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "pie-".concat(jV),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(XV) {
            var tV = XV.t,
              pV = PV.map((function(VV, XV) {
                var PV = ZV && ZV[XV];
                if (PV) {
                  var pV = (0, iV.t)(PV.cx, VV.cx),
                    fV = (0, iV.t)(PV.cy, VV.cy),
                    IV = (0, iV.t)(PV.size, VV.size);
                  return NV(NV({}, VV), {}, {
                    cx: pV(tV),
                    cy: fV(tV),
                    size: IV(tV)
                  })
                }
                var SV = (0, iV.t)(0, VV.size);
                return NV(NV({}, VV), {}, {
                  size: SV(tV)
                })
              }));
            return SV.createElement(wV.b, null, VV.renderSymbolsStatically(pV))
          }))
        }
      }, {
        key: "renderSymbols",
        value: function() {
          var VV = this.props,
            XV = VV.points,
            PV = VV.isAnimationActive,
            tV = this.state.prevPoints;
          return !(PV && XV && XV.length) || tV && bV()(tV, XV) ? this.renderSymbolsStatically(XV) : this.renderSymbolsWithAnimation()
        }
      }, {
        key: "renderErrorBar",
        value: function() {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var VV = this.props,
            XV = VV.points,
            PV = VV.xAxis,
            tV = VV.yAxis,
            pV = VV.children,
            fV = (0, eV.g)(pV, dV.d);
          return fV ? fV.map((function(VV, pV) {
            var fV = VV.props,
              IV = fV.direction,
              gV = fV.dataKey;
            return SV.cloneElement(VV, {
              key: "".concat(IV, "-").concat(gV, "-").concat(XV[pV]),
              data: XV,
              xAxis: PV,
              yAxis: tV,
              layout: "x" === IV ? "vertical" : "horizontal",
              dataPointFormatter: function(VV, XV) {
                return {
                  x: VV.cx,
                  y: VV.cy,
                  value: "x" === IV ? +VV.node.x : +VV.node.y,
                  errorVal: (0, zV.V)(VV, XV)
                }
              }
            })
          })) : null
        }
      }, {
        key: "renderLine",
        value: function() {
          var VV, XV, PV = this.props,
            tV = PV.points,
            pV = PV.line,
            fV = PV.lineType,
            IV = PV.lineJointType,
            gV = (0, eV.c)(this.props, !1),
            jV = (0, eV.c)(pV, !1);
          if ("joint" === fV) VV = tV.map((function(VV) {
            return {
              x: VV.cx,
              y: VV.cy
            }
          }));
          else if ("fitting" === fV) {
            var ZV = (0, iV.l)(tV),
              cV = ZV.xmin,
              bV = ZV.xmax,
              kV = ZV.a,
              TV = ZV.b,
              nV = function(VV) {
                return kV * VV + TV
              };
            VV = [{
              x: cV,
              y: nV(cV)
            }, {
              x: bV,
              y: nV(bV)
            }]
          }
          var sV = NV(NV(NV({}, gV), {}, {
            fill: "none",
            stroke: gV && gV.fill
          }, jV), {}, {
            points: VV
          });
          return XV = SV.isValidElement(pV) ? SV.cloneElement(pV, sV) : LV()(pV) ? pV(sV) : SV.createElement(WV.d, GV({}, sV, {
            type: IV
          })), SV.createElement(wV.b, {
            className: "recharts-scatter-line",
            key: "recharts-scatter-line"
          }, XV)
        }
      }, {
        key: "render",
        value: function() {
          var VV = this.props,
            XV = VV.hide,
            PV = VV.points,
            tV = VV.line,
            pV = VV.className,
            fV = VV.xAxis,
            IV = VV.yAxis,
            gV = VV.left,
            jV = VV.top,
            cV = VV.width,
            bV = VV.height,
            kV = VV.id,
            LV = VV.isAnimationActive;
          if (XV || !PV || !PV.length) return null;
          var eV = this.state.isAnimationFinished,
            sV = (0, TV.d)("recharts-scatter", pV),
            YV = fV && fV.allowDataOverflow,
            UV = IV && IV.allowDataOverflow,
            CV = YV || UV,
            lV = ZV()(kV) ? this.id : kV;
          return SV.createElement(wV.b, {
            className: sV,
            clipPath: CV ? "url(#clipPath-".concat(lV, ")") : null
          }, YV || UV ? SV.createElement("defs", null, SV.createElement("clipPath", {
            id: "clipPath-".concat(lV)
          }, SV.createElement("rect", {
            x: YV ? gV : gV - cV / 2,
            y: UV ? jV : jV - bV / 2,
            width: YV ? cV : 2 * cV,
            height: UV ? bV : 2 * bV
          }))) : null, tV && this.renderLine(), this.renderErrorBar(), SV.createElement(wV.b, {
            key: "recharts-scatter-symbols"
          }, this.renderSymbols()), (!LV || eV) && nV.d.renderCallByParent(this.props, PV))
        }
      }], pV = [{
        key: "getDerivedStateFromProps",
        value: function(VV, XV) {
          return VV.animationId !== XV.prevAnimationId ? {
            prevAnimationId: VV.animationId,
            curPoints: VV.points,
            prevPoints: XV.curPoints
          } : VV.points !== XV.curPoints ? {
            curPoints: VV.points
          } : null
        }
      }], tV && RV(PV.prototype, tV), pV && RV(PV, pV), Object.defineProperty(PV, "prototype", {
        writable: !1
      }), PV;
      var PV, tV, pV
    }(SV.PureComponent);
    HV(VX, "displayName", "Scatter"), HV(VX, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      zAxisId: 0,
      legendType: "circle",
      lineType: "joint",
      lineJointType: "linear",
      data: [],
      shape: "circle",
      hide: !1,
      isAnimationActive: !sV.c.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "linear"
    }), HV(VX, "getComposedData", (function(VV) {
      var XV = VV.xAxis,
        PV = VV.yAxis,
        tV = VV.zAxis,
        pV = VV.item,
        fV = VV.displayedData,
        IV = VV.xAxisTicks,
        SV = VV.yAxisTicks,
        gV = VV.offset,
        jV = pV.props.tooltipType,
        cV = (0, eV.g)(pV.props.children, aV.b),
        bV = ZV()(XV.dataKey) ? pV.props.dataKey : XV.dataKey,
        kV = ZV()(PV.dataKey) ? pV.props.dataKey : PV.dataKey,
        LV = tV && tV.dataKey,
        TV = tV ? tV.range : rV.defaultProps.range,
        wV = TV && TV[0],
        nV = XV.scale.bandwidth ? XV.scale.bandwidth() : 0,
        sV = PV.scale.bandwidth ? PV.scale.bandwidth() : 0,
        YV = fV.map((function(VV, fV) {
          var gV = (0, zV.V)(VV, bV),
            TV = (0, zV.V)(VV, kV),
            eV = !ZV()(LV) && (0, zV.V)(VV, LV) || "-",
            YV = [{
              name: ZV()(XV.dataKey) ? pV.props.name : XV.name || XV.dataKey,
              unit: XV.unit || "",
              value: gV,
              payload: VV,
              dataKey: bV,
              type: jV
            }, {
              name: ZV()(PV.dataKey) ? pV.props.name : PV.name || PV.dataKey,
              unit: PV.unit || "",
              value: TV,
              payload: VV,
              dataKey: kV,
              type: jV
            }];
          "-" !== eV && YV.push({
            name: tV.name || tV.dataKey,
            unit: tV.unit || "",
            value: eV,
            payload: VV,
            dataKey: LV,
            type: jV
          });
          var UV = (0, zV.y)({
              axis: XV,
              ticks: IV,
              bandSize: nV,
              entry: VV,
              index: fV,
              dataKey: bV
            }),
            CV = (0, zV.y)({
              axis: PV,
              ticks: SV,
              bandSize: sV,
              entry: VV,
              index: fV,
              dataKey: kV
            }),
            lV = "-" !== eV ? tV.scale(eV) : wV,
            EV = Math.sqrt(Math.max(lV, 0) / Math.PI);
          return NV(NV({}, VV), {}, {
            cx: UV,
            cy: CV,
            x: UV - EV,
            y: CV - EV,
            xAxis: XV,
            yAxis: PV,
            zAxis: tV,
            width: 2 * EV,
            height: 2 * EV,
            size: lV,
            node: {
              x: gV,
              y: TV,
              z: eV
            },
            tooltipPayload: YV,
            tooltipPosition: {
              x: UV,
              y: CV
            },
            payload: VV
          }, cV && cV[fV] && cV[fV].props)
        }));
      return NV({
        points: YV
      }, gV)
    }));
    var XX = PV(7823),
      PX = PV(7842),
      tX = PV(7704),
      pX = (0, tV.e)({
        chartName: "ComposedChart",
        GraphicalChild: [IV.b, pV.e, fV.c, VX],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: XX.c
        }, {
          axisType: "yAxis",
          AxisComp: PX.d
        }, {
          axisType: "zAxis",
          AxisComp: rV
        }],
        formatAxisMap: tX.h
      })
  },
  6917: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => QP
    });
    var tV = PV(70),
      pV = PV(6865),
      fV = PV.n(pV),
      IV = PV(6723),
      SV = PV.n(IV),
      gV = PV(6924),
      jV = PV.n(gV),
      ZV = PV(6634),
      cV = PV.n(ZV),
      bV = PV(6958),
      kV = PV.n(bV),
      LV = PV(6530),
      TV = PV.n(LV),
      wV = PV(6524),
      nV = PV(7428),
      eV = PV(7436),
      sV = PV(7440),
      YV = PV(7448),
      UV = PV(7517),
      CV = PV(7579),
      lV = PV(7582),
      EV = PV(6880),
      OV = PV(7611),
      FV = PV(7594),
      KV = PV(7605),
      rV = PV(6614);

    function WV(VV) {
      return WV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, WV(VV)
    }

    function dV(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function aV(VV) {
      for (var XV = 1; XV < arguments.length; XV++) {
        var PV = null != arguments[XV] ? arguments[XV] : {};
        XV % 2 ? dV(Object(PV), !0).forEach((function(XV) {
          iV(VV, XV, PV[XV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : dV(Object(PV)).forEach((function(XV) {
          Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
        }))
      }
      return VV
    }

    function iV(VV, XV, PV) {
      return (XV = function(VV) {
        var XV = function(VV, XV) {
          if ("object" != WV(VV) || !VV) return VV;
          var PV = VV[Symbol.toPrimitive];
          if (void 0 !== PV) {
            var tV = PV.call(VV, XV || "default");
            if ("object" != WV(tV)) return tV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === XV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == WV(XV) ? XV : XV + ""
      }(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }
    var zV = ["Webkit", "Moz", "O", "ms"];

    function uV(VV) {
      return uV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, uV(VV)
    }

    function vV() {
      return vV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var XV = 1; XV < arguments.length; XV++) {
          var PV = arguments[XV];
          for (var tV in PV) Object.prototype.hasOwnProperty.call(PV, tV) && (VV[tV] = PV[tV])
        }
        return VV
      }, vV.apply(this, arguments)
    }

    function DV(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function BV(VV) {
      for (var XV = 1; XV < arguments.length; XV++) {
        var PV = null != arguments[XV] ? arguments[XV] : {};
        XV % 2 ? DV(Object(PV), !0).forEach((function(XV) {
          JV(VV, XV, PV[XV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : DV(Object(PV)).forEach((function(XV) {
          Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
        }))
      }
      return VV
    }

    function QV(VV, XV) {
      for (var PV = 0; PV < XV.length; PV++) {
        var tV = XV[PV];
        tV.enumerable = tV.enumerable || !1, tV.configurable = !0, "value" in tV && (tV.writable = !0), Object.defineProperty(VV, NV(tV.key), tV)
      }
    }

    function oV(VV, XV, PV) {
      return XV = qV(XV),
        function(VV, XV) {
          if (XV && ("object" === uV(XV) || "function" === typeof XV)) return XV;
          if (void 0 !== XV) throw new TypeError("Derived constructors may only return object or undefined");
          return function(VV) {
            if (void 0 === VV) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return VV
          }(VV)
        }(VV, hV() ? Reflect.construct(XV, PV || [], qV(VV).constructor) : XV.apply(VV, PV))
    }

    function hV() {
      try {
        var VV = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (VV) {}
      return (hV = function() {
        return !!VV
      })()
    }

    function qV(VV) {
      return qV = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(VV) {
        return VV.__proto__ || Object.getPrototypeOf(VV)
      }, qV(VV)
    }

    function GV(VV, XV) {
      return GV = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(VV, XV) {
        return VV.__proto__ = XV, VV
      }, GV(VV, XV)
    }

    function JV(VV, XV, PV) {
      return (XV = NV(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }

    function NV(VV) {
      var XV = function(VV, XV) {
        if ("object" != uV(VV) || !VV) return VV;
        var PV = VV[Symbol.toPrimitive];
        if (void 0 !== PV) {
          var tV = PV.call(VV, XV || "default");
          if ("object" != uV(tV)) return tV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === XV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == uV(XV) ? XV : XV + ""
    }
    var RV = function(VV) {
        return VV.changedTouches && !!VV.changedTouches.length
      },
      MV = function(VV) {
        function XV(VV) {
          var PV;
          return function(VV, XV) {
            if (!(VV instanceof XV)) throw new TypeError("Cannot call a class as a function")
          }(this, XV), JV(PV = oV(this, XV, [VV]), "handleDrag", (function(VV) {
            PV.leaveTimer && (clearTimeout(PV.leaveTimer), PV.leaveTimer = null), PV.state.isTravellerMoving ? PV.handleTravellerMove(VV) : PV.state.isSlideMoving && PV.handleSlideDrag(VV)
          })), JV(PV, "handleTouchMove", (function(VV) {
            null != VV.changedTouches && VV.changedTouches.length > 0 && PV.handleDrag(VV.changedTouches[0])
          })), JV(PV, "handleDragEnd", (function() {
            PV.setState({
              isTravellerMoving: !1,
              isSlideMoving: !1
            }, (function() {
              var VV = PV.props,
                XV = VV.endIndex,
                tV = VV.onDragEnd,
                pV = VV.startIndex;
              null === tV || void 0 === tV || tV({
                endIndex: XV,
                startIndex: pV
              })
            })), PV.detachDragEndListener()
          })), JV(PV, "handleLeaveWrapper", (function() {
            (PV.state.isTravellerMoving || PV.state.isSlideMoving) && (PV.leaveTimer = window.setTimeout(PV.handleDragEnd, PV.props.leaveTimeOut))
          })), JV(PV, "handleEnterSlideOrTraveller", (function() {
            PV.setState({
              isTextActive: !0
            })
          })), JV(PV, "handleLeaveSlideOrTraveller", (function() {
            PV.setState({
              isTextActive: !1
            })
          })), JV(PV, "handleSlideDragStart", (function(VV) {
            var XV = RV(VV) ? VV.changedTouches[0] : VV;
            PV.setState({
              isTravellerMoving: !1,
              isSlideMoving: !0,
              slideMoveStartX: XV.pageX
            }), PV.attachDragEndListener()
          })), PV.travellerDragStartHandlers = {
            startX: PV.handleTravellerDragStart.bind(PV, "startX"),
            endX: PV.handleTravellerDragStart.bind(PV, "endX")
          }, PV.state = {}, PV
        }
        return function(VV, XV) {
          if ("function" !== typeof XV && null !== XV) throw new TypeError("Super expression must either be null or a function");
          VV.prototype = Object.create(XV && XV.prototype, {
            constructor: {
              value: VV,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(VV, "prototype", {
            writable: !1
          }), XV && GV(VV, XV)
        }(XV, VV), PV = XV, pV = [{
          key: "componentWillUnmount",
          value: function() {
            this.leaveTimer && (clearTimeout(this.leaveTimer), this.leaveTimer = null), this.detachDragEndListener()
          }
        }, {
          key: "getIndex",
          value: function(VV) {
            var PV = VV.startX,
              tV = VV.endX,
              pV = this.state.scaleValues,
              fV = this.props,
              IV = fV.gap,
              SV = fV.data.length - 1,
              gV = Math.min(PV, tV),
              jV = Math.max(PV, tV),
              ZV = XV.getIndexInRange(pV, gV),
              cV = XV.getIndexInRange(pV, jV);
            return {
              startIndex: ZV - ZV % IV,
              endIndex: cV === SV ? SV : cV - cV % IV
            }
          }
        }, {
          key: "getTextOfTick",
          value: function(VV) {
            var XV = this.props,
              PV = XV.data,
              tV = XV.tickFormatter,
              pV = XV.dataKey,
              fV = (0, KV.V)(PV[VV], pV, VV);
            return SV()(tV) ? tV(fV, VV) : fV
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
          value: function(VV) {
            var XV = this.state,
              PV = XV.slideMoveStartX,
              tV = XV.startX,
              pV = XV.endX,
              fV = this.props,
              IV = fV.x,
              SV = fV.width,
              gV = fV.travellerWidth,
              jV = fV.startIndex,
              ZV = fV.endIndex,
              cV = fV.onChange,
              bV = VV.pageX - PV;
            bV > 0 ? bV = Math.min(bV, IV + SV - gV - pV, IV + SV - gV - tV) : bV < 0 && (bV = Math.max(bV, IV - tV, IV - pV));
            var kV = this.getIndex({
              startX: tV + bV,
              endX: pV + bV
            });
            kV.startIndex === jV && kV.endIndex === ZV || !cV || cV(kV), this.setState({
              startX: tV + bV,
              endX: pV + bV,
              slideMoveStartX: VV.pageX
            })
          }
        }, {
          key: "handleTravellerDragStart",
          value: function(VV, XV) {
            var PV = RV(XV) ? XV.changedTouches[0] : XV;
            this.setState({
              isSlideMoving: !1,
              isTravellerMoving: !0,
              movingTravellerId: VV,
              brushMoveStartX: PV.pageX
            }), this.attachDragEndListener()
          }
        }, {
          key: "handleTravellerMove",
          value: function(VV) {
            var XV = this.state,
              PV = XV.brushMoveStartX,
              tV = XV.movingTravellerId,
              pV = XV.endX,
              fV = XV.startX,
              IV = this.state[tV],
              SV = this.props,
              gV = SV.x,
              jV = SV.width,
              ZV = SV.travellerWidth,
              cV = SV.onChange,
              bV = SV.gap,
              kV = SV.data,
              LV = {
                startX: this.state.startX,
                endX: this.state.endX
              },
              TV = VV.pageX - PV;
            TV > 0 ? TV = Math.min(TV, gV + jV - ZV - IV) : TV < 0 && (TV = Math.max(TV, gV - IV)), LV[tV] = IV + TV;
            var wV = this.getIndex(LV),
              nV = wV.startIndex,
              eV = wV.endIndex;
            this.setState(JV(JV({}, tV, IV + TV), "brushMoveStartX", VV.pageX), (function() {
              cV && function() {
                var VV = kV.length - 1;
                return "startX" === tV && (pV > fV ? nV % bV === 0 : eV % bV === 0) || pV < fV && eV === VV || "endX" === tV && (pV > fV ? eV % bV === 0 : nV % bV === 0) || pV > fV && eV === VV
              }() && cV(wV)
            }))
          }
        }, {
          key: "handleTravellerMoveKeyboard",
          value: function(VV, XV) {
            var PV = this,
              tV = this.state,
              pV = tV.scaleValues,
              fV = tV.startX,
              IV = tV.endX,
              SV = this.state[XV],
              gV = pV.indexOf(SV);
            if (-1 !== gV) {
              var jV = gV + VV;
              if (!(-1 === jV || jV >= pV.length)) {
                var ZV = pV[jV];
                "startX" === XV && ZV >= IV || "endX" === XV && ZV <= fV || this.setState(JV({}, XV, ZV), (function() {
                  PV.props.onChange(PV.getIndex({
                    startX: PV.state.startX,
                    endX: PV.state.endX
                  }))
                }))
              }
            }
          }
        }, {
          key: "renderBackground",
          value: function() {
            var VV = this.props,
              XV = VV.x,
              PV = VV.y,
              pV = VV.width,
              fV = VV.height,
              IV = VV.fill,
              SV = VV.stroke;
            return tV.createElement("rect", {
              stroke: SV,
              fill: IV,
              x: XV,
              y: PV,
              width: pV,
              height: fV
            })
          }
        }, {
          key: "renderPanorama",
          value: function() {
            var VV = this.props,
              XV = VV.x,
              PV = VV.y,
              pV = VV.width,
              fV = VV.height,
              IV = VV.data,
              SV = VV.children,
              gV = VV.padding,
              jV = tV.Children.only(SV);
            return jV ? tV.cloneElement(jV, {
              x: XV,
              y: PV,
              width: pV,
              height: fV,
              margin: gV,
              compact: !0,
              data: IV
            }) : null
          }
        }, {
          key: "renderTravellerLayer",
          value: function(VV, PV) {
            var pV, fV, IV = this,
              SV = this.props,
              gV = SV.y,
              jV = SV.travellerWidth,
              ZV = SV.height,
              cV = SV.traveller,
              bV = SV.ariaLabel,
              kV = SV.data,
              LV = SV.startIndex,
              TV = SV.endIndex,
              wV = Math.max(VV, this.props.x),
              nV = BV(BV({}, (0, EV.c)(this.props, !1)), {}, {
                x: wV,
                y: gV,
                width: jV,
                height: ZV
              }),
              eV = bV || "Min value: ".concat(null === (pV = kV[LV]) || void 0 === pV ? void 0 : pV.name, ", Max value: ").concat(null === (fV = kV[TV]) || void 0 === fV ? void 0 : fV.name);
            return tV.createElement(sV.b, {
              tabIndex: 0,
              role: "slider",
              "aria-label": eV,
              "aria-valuenow": VV,
              className: "recharts-brush-traveller",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.travellerDragStartHandlers[PV],
              onTouchStart: this.travellerDragStartHandlers[PV],
              onKeyDown: function(VV) {
                ["ArrowLeft", "ArrowRight"].includes(VV.key) && (VV.preventDefault(), VV.stopPropagation(), IV.handleTravellerMoveKeyboard("ArrowRight" === VV.key ? 1 : -1, PV))
              },
              onFocus: function() {
                IV.setState({
                  isTravellerFocused: !0
                })
              },
              onBlur: function() {
                IV.setState({
                  isTravellerFocused: !1
                })
              },
              style: {
                cursor: "col-resize"
              }
            }, XV.renderTraveller(cV, nV))
          }
        }, {
          key: "renderSlide",
          value: function(VV, XV) {
            var PV = this.props,
              pV = PV.y,
              fV = PV.height,
              IV = PV.stroke,
              SV = PV.travellerWidth,
              gV = Math.min(VV, XV) + SV,
              jV = Math.max(Math.abs(XV - VV) - SV, 0);
            return tV.createElement("rect", {
              className: "recharts-brush-slide",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.handleSlideDragStart,
              onTouchStart: this.handleSlideDragStart,
              style: {
                cursor: "move"
              },
              stroke: "none",
              fill: IV,
              fillOpacity: .2,
              x: gV,
              y: pV,
              width: jV,
              height: fV
            })
          }
        }, {
          key: "renderText",
          value: function() {
            var VV = this.props,
              XV = VV.startIndex,
              PV = VV.endIndex,
              pV = VV.y,
              fV = VV.height,
              IV = VV.travellerWidth,
              SV = VV.stroke,
              gV = this.state,
              jV = gV.startX,
              ZV = gV.endX,
              cV = {
                pointerEvents: "none",
                fill: SV
              };
            return tV.createElement(sV.b, {
              className: "recharts-brush-texts"
            }, tV.createElement(FV.b, vV({
              textAnchor: "end",
              verticalAnchor: "middle",
              x: Math.min(jV, ZV) - 5,
              y: pV + fV / 2
            }, cV), this.getTextOfTick(XV)), tV.createElement(FV.b, vV({
              textAnchor: "start",
              verticalAnchor: "middle",
              x: Math.max(jV, ZV) + IV + 5,
              y: pV + fV / 2
            }, cV), this.getTextOfTick(PV)))
          }
        }, {
          key: "render",
          value: function() {
            var VV = this.props,
              XV = VV.data,
              PV = VV.className,
              pV = VV.children,
              fV = VV.x,
              IV = VV.y,
              SV = VV.width,
              gV = VV.height,
              jV = VV.alwaysShowText,
              ZV = this.state,
              cV = ZV.startX,
              bV = ZV.endX,
              kV = ZV.isTextActive,
              LV = ZV.isSlideMoving,
              TV = ZV.isTravellerMoving,
              nV = ZV.isTravellerFocused;
            if (!XV || !XV.length || !(0, rV.D)(fV) || !(0, rV.D)(IV) || !(0, rV.D)(SV) || !(0, rV.D)(gV) || SV <= 0 || gV <= 0) return null;
            var eV = (0, wV.d)("recharts-brush", PV),
              YV = 1 === tV.Children.count(pV),
              UV = function(VV, XV) {
                if (!VV) return null;
                var PV = VV.replace(/(\w)/, (function(VV) {
                    return VV.toUpperCase()
                  })),
                  tV = zV.reduce((function(VV, tV) {
                    return aV(aV({}, VV), {}, iV({}, tV + PV, XV))
                  }), {});
                return tV[VV] = XV, tV
              }("userSelect", "none");
            return tV.createElement(sV.b, {
              className: eV,
              onMouseLeave: this.handleLeaveWrapper,
              onTouchMove: this.handleTouchMove,
              style: UV
            }, this.renderBackground(), YV && this.renderPanorama(), this.renderSlide(cV, bV), this.renderTravellerLayer(cV, "startX"), this.renderTravellerLayer(bV, "endX"), (kV || LV || TV || nV || jV) && this.renderText())
          }
        }], fV = [{
          key: "renderDefaultTraveller",
          value: function(VV) {
            var XV = VV.x,
              PV = VV.y,
              pV = VV.width,
              fV = VV.height,
              IV = VV.stroke,
              SV = Math.floor(PV + fV / 2) - 1;
            return tV.createElement(tV.Fragment, null, tV.createElement("rect", {
              x: XV,
              y: PV,
              width: pV,
              height: fV,
              fill: IV,
              stroke: "none"
            }), tV.createElement("line", {
              x1: XV + 1,
              y1: SV,
              x2: XV + pV - 1,
              y2: SV,
              fill: "none",
              stroke: "#fff"
            }), tV.createElement("line", {
              x1: XV + 1,
              y1: SV + 2,
              x2: XV + pV - 1,
              y2: SV + 2,
              fill: "none",
              stroke: "#fff"
            }))
          }
        }, {
          key: "renderTraveller",
          value: function(VV, PV) {
            return tV.isValidElement(VV) ? tV.cloneElement(VV, PV) : SV()(VV) ? VV(PV) : XV.renderDefaultTraveller(PV)
          }
        }, {
          key: "getDerivedStateFromProps",
          value: function(VV, XV) {
            var PV = VV.data,
              tV = VV.width,
              pV = VV.x,
              fV = VV.travellerWidth,
              IV = VV.updateId,
              SV = VV.startIndex,
              gV = VV.endIndex;
            if (PV !== XV.prevData || IV !== XV.prevUpdateId) return BV({
              prevData: PV,
              prevTravellerWidth: fV,
              prevUpdateId: IV,
              prevX: pV,
              prevWidth: tV
            }, PV && PV.length ? function(VV) {
              var XV = VV.data,
                PV = VV.startIndex,
                tV = VV.endIndex,
                pV = VV.x,
                fV = VV.width,
                IV = VV.travellerWidth;
              if (!XV || !XV.length) return {};
              var SV = XV.length,
                gV = (0, OV.h)().domain(jV()(0, SV)).range([pV, pV + fV - IV]),
                ZV = gV.domain().map((function(VV) {
                  return gV(VV)
                }));
              return {
                isTextActive: !1,
                isSlideMoving: !1,
                isTravellerMoving: !1,
                isTravellerFocused: !1,
                startX: gV(PV),
                endX: gV(tV),
                scale: gV,
                scaleValues: ZV
              }
            }({
              data: PV,
              width: tV,
              x: pV,
              travellerWidth: fV,
              startIndex: SV,
              endIndex: gV
            }) : {
              scale: null,
              scaleValues: null
            });
            if (XV.scale && (tV !== XV.prevWidth || pV !== XV.prevX || fV !== XV.prevTravellerWidth)) {
              XV.scale.range([pV, pV + tV - fV]);
              var ZV = XV.scale.domain().map((function(VV) {
                return XV.scale(VV)
              }));
              return {
                prevData: PV,
                prevTravellerWidth: fV,
                prevUpdateId: IV,
                prevX: pV,
                prevWidth: tV,
                startX: XV.scale(VV.startIndex),
                endX: XV.scale(VV.endIndex),
                scaleValues: ZV
              }
            }
            return null
          }
        }, {
          key: "getIndexInRange",
          value: function(VV, XV) {
            for (var PV = 0, tV = VV.length - 1; tV - PV > 1;) {
              var pV = Math.floor((PV + tV) / 2);
              VV[pV] > XV ? tV = pV : PV = pV
            }
            return XV >= VV[tV] ? tV : PV
          }
        }], pV && QV(PV.prototype, pV), fV && QV(PV, fV), Object.defineProperty(PV, "prototype", {
          writable: !1
        }), PV;
        var PV, pV, fV
      }(tV.PureComponent);
    JV(MV, "displayName", "Brush"), JV(MV, "defaultProps", {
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
    var AV = PV(7602),
      yV = PV(7684),
      xV = PV(7689),
      HV = PV(7701),
      mV = PV(7704),
      VX = PV(6873);

    function XX() {
      return XX = Object.assign ? Object.assign.bind() : function(VV) {
        for (var XV = 1; XV < arguments.length; XV++) {
          var PV = arguments[XV];
          for (var tV in PV) Object.prototype.hasOwnProperty.call(PV, tV) && (VV[tV] = PV[tV])
        }
        return VV
      }, XX.apply(this, arguments)
    }

    function PX(VV) {
      return PX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, PX(VV)
    }

    function tX(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function pX(VV) {
      for (var XV = 1; XV < arguments.length; XV++) {
        var PV = null != arguments[XV] ? arguments[XV] : {};
        XV % 2 ? tX(Object(PV), !0).forEach((function(XV) {
          ZX(VV, XV, PV[XV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : tX(Object(PV)).forEach((function(XV) {
          Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
        }))
      }
      return VV
    }

    function fX(VV, XV) {
      for (var PV = 0; PV < XV.length; PV++) {
        var tV = XV[PV];
        tV.enumerable = tV.enumerable || !1, tV.configurable = !0, "value" in tV && (tV.writable = !0), Object.defineProperty(VV, cX(tV.key), tV)
      }
    }

    function IX(VV, XV, PV) {
      return XV = gX(XV),
        function(VV, XV) {
          if (XV && ("object" === PX(XV) || "function" === typeof XV)) return XV;
          if (void 0 !== XV) throw new TypeError("Derived constructors may only return object or undefined");
          return function(VV) {
            if (void 0 === VV) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return VV
          }(VV)
        }(VV, SX() ? Reflect.construct(XV, PV || [], gX(VV).constructor) : XV.apply(VV, PV))
    }

    function SX() {
      try {
        var VV = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (VV) {}
      return (SX = function() {
        return !!VV
      })()
    }

    function gX(VV) {
      return gX = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(VV) {
        return VV.__proto__ || Object.getPrototypeOf(VV)
      }, gX(VV)
    }

    function jX(VV, XV) {
      return jX = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(VV, XV) {
        return VV.__proto__ = XV, VV
      }, jX(VV, XV)
    }

    function ZX(VV, XV, PV) {
      return (XV = cX(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }

    function cX(VV) {
      var XV = function(VV, XV) {
        if ("object" != PX(VV) || !VV) return VV;
        var PV = VV[Symbol.toPrimitive];
        if (void 0 !== PV) {
          var tV = PV.call(VV, XV || "default");
          if ("object" != PX(tV)) return tV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === XV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == PX(XV) ? XV : XV + ""
    }
    var bX = function(VV) {
      function XV() {
        return function(VV, XV) {
          if (!(VV instanceof XV)) throw new TypeError("Cannot call a class as a function")
        }(this, XV), IX(this, XV, arguments)
      }
      return function(VV, XV) {
        if ("function" !== typeof XV && null !== XV) throw new TypeError("Super expression must either be null or a function");
        VV.prototype = Object.create(XV && XV.prototype, {
          constructor: {
            value: VV,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(VV, "prototype", {
          writable: !1
        }), XV && jX(VV, XV)
      }(XV, VV), PV = XV, (pV = [{
        key: "render",
        value: function() {
          var VV = this.props,
            PV = VV.x,
            pV = VV.y,
            fV = VV.r,
            IV = VV.alwaysShow,
            SV = VV.clipPathId,
            gV = (0, rV.z)(PV),
            jV = (0, rV.z)(pV);
          if ((0, VX.b)(void 0 === IV, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.'), !gV || !jV) return null;
          var ZV = function(VV) {
            var XV = VV.x,
              PV = VV.y,
              tV = VV.xAxis,
              pV = VV.yAxis,
              fV = (0, mV.e)({
                x: tV.scale,
                y: pV.scale
              }),
              IV = fV.apply({
                x: XV,
                y: PV
              }, {
                bandAware: !0
              });
            return (0, HV.c)(VV, "discard") && !fV.isInRange(IV) ? null : IV
          }(this.props);
          if (!ZV) return null;
          var cV = ZV.x,
            bV = ZV.y,
            kV = this.props,
            LV = kV.shape,
            TV = kV.className,
            nV = pX(pX({
              clipPath: (0, HV.c)(this.props, "hidden") ? "url(#".concat(SV, ")") : void 0
            }, (0, EV.c)(this.props, !0)), {}, {
              cx: cV,
              cy: bV
            });
          return tV.createElement(sV.b, {
            className: (0, wV.d)("recharts-reference-dot", TV)
          }, XV.renderDot(LV, nV), xV.d.renderCallByParent(this.props, {
            x: cV - fV,
            y: bV - fV,
            width: 2 * fV,
            height: 2 * fV
          }))
        }
      }]) && fX(PV.prototype, pV), fV && fX(PV, fV), Object.defineProperty(PV, "prototype", {
        writable: !1
      }), PV;
      var PV, pV, fV
    }(tV.Component);
    ZX(bX, "displayName", "ReferenceDot"), ZX(bX, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#fff",
      stroke: "#ccc",
      fillOpacity: 1,
      strokeWidth: 1
    }), ZX(bX, "renderDot", (function(VV, XV) {
      return tV.isValidElement(VV) ? tV.cloneElement(VV, XV) : SV()(VV) ? VV(XV) : tV.createElement(CV.e, XX({}, XV, {
        cx: XV.cx,
        cy: XV.cy,
        className: "recharts-reference-dot-dot"
      }))
    }));
    var kX = PV(7768);

    function LX() {
      return LX = Object.assign ? Object.assign.bind() : function(VV) {
        for (var XV = 1; XV < arguments.length; XV++) {
          var PV = arguments[XV];
          for (var tV in PV) Object.prototype.hasOwnProperty.call(PV, tV) && (VV[tV] = PV[tV])
        }
        return VV
      }, LX.apply(this, arguments)
    }

    function TX(VV) {
      return TX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, TX(VV)
    }

    function wX(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function nX(VV) {
      for (var XV = 1; XV < arguments.length; XV++) {
        var PV = null != arguments[XV] ? arguments[XV] : {};
        XV % 2 ? wX(Object(PV), !0).forEach((function(XV) {
          lX(VV, XV, PV[XV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : wX(Object(PV)).forEach((function(XV) {
          Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
        }))
      }
      return VV
    }

    function eX(VV, XV) {
      for (var PV = 0; PV < XV.length; PV++) {
        var tV = XV[PV];
        tV.enumerable = tV.enumerable || !1, tV.configurable = !0, "value" in tV && (tV.writable = !0), Object.defineProperty(VV, EX(tV.key), tV)
      }
    }

    function sX(VV, XV, PV) {
      return XV = UX(XV),
        function(VV, XV) {
          if (XV && ("object" === TX(XV) || "function" === typeof XV)) return XV;
          if (void 0 !== XV) throw new TypeError("Derived constructors may only return object or undefined");
          return function(VV) {
            if (void 0 === VV) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return VV
          }(VV)
        }(VV, YX() ? Reflect.construct(XV, PV || [], UX(VV).constructor) : XV.apply(VV, PV))
    }

    function YX() {
      try {
        var VV = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (VV) {}
      return (YX = function() {
        return !!VV
      })()
    }

    function UX(VV) {
      return UX = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(VV) {
        return VV.__proto__ || Object.getPrototypeOf(VV)
      }, UX(VV)
    }

    function CX(VV, XV) {
      return CX = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(VV, XV) {
        return VV.__proto__ = XV, VV
      }, CX(VV, XV)
    }

    function lX(VV, XV, PV) {
      return (XV = EX(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }

    function EX(VV) {
      var XV = function(VV, XV) {
        if ("object" != TX(VV) || !VV) return VV;
        var PV = VV[Symbol.toPrimitive];
        if (void 0 !== PV) {
          var tV = PV.call(VV, XV || "default");
          if ("object" != TX(tV)) return tV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === XV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == TX(XV) ? XV : XV + ""
    }
    var OX = function(VV) {
      function XV() {
        return function(VV, XV) {
          if (!(VV instanceof XV)) throw new TypeError("Cannot call a class as a function")
        }(this, XV), sX(this, XV, arguments)
      }
      return function(VV, XV) {
        if ("function" !== typeof XV && null !== XV) throw new TypeError("Super expression must either be null or a function");
        VV.prototype = Object.create(XV && XV.prototype, {
          constructor: {
            value: VV,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(VV, "prototype", {
          writable: !1
        }), XV && CX(VV, XV)
      }(XV, VV), PV = XV, (pV = [{
        key: "render",
        value: function() {
          var VV = this.props,
            PV = VV.x1,
            pV = VV.x2,
            fV = VV.y1,
            IV = VV.y2,
            SV = VV.className,
            gV = VV.alwaysShow,
            jV = VV.clipPathId;
          (0, VX.b)(void 0 === gV, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
          var ZV = (0, rV.z)(PV),
            cV = (0, rV.z)(pV),
            bV = (0, rV.z)(fV),
            kV = (0, rV.z)(IV),
            LV = this.props.shape;
          if (!ZV && !cV && !bV && !kV && !LV) return null;
          var TV = function(VV, XV, PV, tV, pV) {
            var fV = pV.x1,
              IV = pV.x2,
              SV = pV.y1,
              gV = pV.y2,
              jV = pV.xAxis,
              ZV = pV.yAxis;
            if (!jV || !ZV) return null;
            var cV = (0, mV.e)({
                x: jV.scale,
                y: ZV.scale
              }),
              bV = {
                x: VV ? cV.x.apply(fV, {
                  position: "start"
                }) : cV.x.rangeMin,
                y: PV ? cV.y.apply(SV, {
                  position: "start"
                }) : cV.y.rangeMin
              },
              kV = {
                x: XV ? cV.x.apply(IV, {
                  position: "end"
                }) : cV.x.rangeMax,
                y: tV ? cV.y.apply(gV, {
                  position: "end"
                }) : cV.y.rangeMax
              };
            return !(0, HV.c)(pV, "discard") || cV.isInRange(bV) && cV.isInRange(kV) ? (0, mV.p)(bV, kV) : null
          }(ZV, cV, bV, kV, this.props);
          if (!TV && !LV) return null;
          var nV = (0, HV.c)(this.props, "hidden") ? "url(#".concat(jV, ")") : void 0;
          return tV.createElement(sV.b, {
            className: (0, wV.d)("recharts-reference-area", SV)
          }, XV.renderRect(LV, nX(nX({
            clipPath: nV
          }, (0, EV.c)(this.props, !0)), TV)), xV.d.renderCallByParent(this.props, TV))
        }
      }]) && eX(PV.prototype, pV), fV && eX(PV, fV), Object.defineProperty(PV, "prototype", {
        writable: !1
      }), PV;
      var PV, pV, fV
    }(tV.Component);

    function FX(VV) {
      return function(VV) {
        if (Array.isArray(VV)) return KX(VV)
      }(VV) || function(VV) {
        if ("undefined" !== typeof Symbol && null != VV[Symbol.iterator] || null != VV["@@iterator"]) return Array.from(VV)
      }(VV) || function(VV, XV) {
        if (!VV) return;
        if ("string" === typeof VV) return KX(VV, XV);
        var PV = Object.prototype.toString.call(VV).slice(8, -1);
        "Object" === PV && VV.constructor && (PV = VV.constructor.name);
        if ("Map" === PV || "Set" === PV) return Array.from(VV);
        if ("Arguments" === PV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(PV)) return KX(VV, XV)
      }(VV) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function KX(VV, XV) {
      (null == XV || XV > VV.length) && (XV = VV.length);
      for (var PV = 0, tV = new Array(XV); PV < XV; PV++) tV[PV] = VV[PV];
      return tV
    }
    lX(OX, "displayName", "ReferenceArea"), lX(OX, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#ccc",
      fillOpacity: .5,
      stroke: "none",
      strokeWidth: 1
    }), lX(OX, "renderRect", (function(VV, XV) {
      return tV.isValidElement(VV) ? tV.cloneElement(VV, XV) : SV()(VV) ? VV(XV) : tV.createElement(lV.c, LX({}, XV, {
        className: "recharts-reference-area-rect"
      }))
    }));
    var rX = function(VV, XV, PV, tV, pV) {
        var fV = (0, EV.g)(VV, kX.c),
          IV = (0, EV.g)(VV, bX),
          SV = [].concat(FX(fV), FX(IV)),
          gV = (0, EV.g)(VV, OX),
          jV = "".concat(tV, "Id"),
          ZV = tV[0],
          cV = XV;
        if (SV.length && (cV = SV.reduce((function(VV, XV) {
            if (XV.props[jV] === PV && (0, HV.c)(XV.props, "extendDomain") && (0, rV.D)(XV.props[ZV])) {
              var tV = XV.props[ZV];
              return [Math.min(VV[0], tV), Math.max(VV[1], tV)]
            }
            return VV
          }), cV)), gV.length) {
          var bV = "".concat(ZV, "1"),
            kV = "".concat(ZV, "2");
          cV = gV.reduce((function(VV, XV) {
            if (XV.props[jV] === PV && (0, HV.c)(XV.props, "extendDomain") && (0, rV.D)(XV.props[bV]) && (0, rV.D)(XV.props[kV])) {
              var tV = XV.props[bV],
                pV = XV.props[kV];
              return [Math.min(VV[0], tV, pV), Math.max(VV[1], tV, pV)]
            }
            return VV
          }), cV)
        }
        return pV && pV.length && (cV = pV.reduce((function(VV, XV) {
          return (0, rV.D)(XV) ? [Math.min(VV[0], XV), Math.max(VV[1], XV)] : VV
        }), cV)), cV
      },
      WX = PV(7696),
      dX = PV(6895),
      aX = PV(35),
      iX = new(PV.n(aX)()),
      zX = "recharts.syncMouseEvents",
      uX = PV(6904);

    function vX(VV) {
      return vX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, vX(VV)
    }

    function DX(VV, XV) {
      for (var PV = 0; PV < XV.length; PV++) {
        var tV = XV[PV];
        tV.enumerable = tV.enumerable || !1, tV.configurable = !0, "value" in tV && (tV.writable = !0), Object.defineProperty(VV, QX(tV.key), tV)
      }
    }

    function BX(VV, XV, PV) {
      return (XV = QX(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }

    function QX(VV) {
      var XV = function(VV, XV) {
        if ("object" != vX(VV) || !VV) return VV;
        var PV = VV[Symbol.toPrimitive];
        if (void 0 !== PV) {
          var tV = PV.call(VV, XV || "default");
          if ("object" != vX(tV)) return tV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === XV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == vX(XV) ? XV : XV + ""
    }
    var oX = function() {
      return VV = function VV() {
        ! function(VV, XV) {
          if (!(VV instanceof XV)) throw new TypeError("Cannot call a class as a function")
        }(this, VV), BX(this, "activeIndex", 0), BX(this, "coordinateList", []), BX(this, "layout", "horizontal")
      }, (XV = [{
        key: "setDetails",
        value: function(VV) {
          var XV, PV = VV.coordinateList,
            tV = void 0 === PV ? null : PV,
            pV = VV.container,
            fV = void 0 === pV ? null : pV,
            IV = VV.layout,
            SV = void 0 === IV ? null : IV,
            gV = VV.offset,
            jV = void 0 === gV ? null : gV,
            ZV = VV.mouseHandlerCallback,
            cV = void 0 === ZV ? null : ZV;
          this.coordinateList = null !== (XV = null !== tV && void 0 !== tV ? tV : this.coordinateList) && void 0 !== XV ? XV : [], this.container = null !== fV && void 0 !== fV ? fV : this.container, this.layout = null !== SV && void 0 !== SV ? SV : this.layout, this.offset = null !== jV && void 0 !== jV ? jV : this.offset, this.mouseHandlerCallback = null !== cV && void 0 !== cV ? cV : this.mouseHandlerCallback, this.activeIndex = Math.min(Math.max(this.activeIndex, 0), this.coordinateList.length - 1)
        }
      }, {
        key: "focus",
        value: function() {
          this.spoofMouse()
        }
      }, {
        key: "keyboardEvent",
        value: function(VV) {
          if (0 !== this.coordinateList.length) switch (VV.key) {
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
        value: function(VV) {
          this.activeIndex = VV
        }
      }, {
        key: "spoofMouse",
        value: function() {
          var VV, XV;
          if ("horizontal" === this.layout && 0 !== this.coordinateList.length) {
            var PV = this.container.getBoundingClientRect(),
              tV = PV.x,
              pV = PV.y,
              fV = PV.height,
              IV = this.coordinateList[this.activeIndex].coordinate,
              SV = (null === (VV = window) || void 0 === VV ? void 0 : VV.scrollX) || 0,
              gV = (null === (XV = window) || void 0 === XV ? void 0 : XV.scrollY) || 0,
              jV = tV + IV + SV,
              ZV = pV + this.offset.top + fV / 2 + gV;
            this.mouseHandlerCallback({
              pageX: jV,
              pageY: ZV
            })
          }
        }
      }]) && DX(VV.prototype, XV), PV && DX(VV, PV), Object.defineProperty(VV, "prototype", {
        writable: !1
      }), VV;
      var VV, XV, PV
    }();
    var hX = PV(7742),
      qX = PV(7806);

    function GX(VV) {
      return GX = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, GX(VV)
    }
    var JX = ["x", "y", "top", "left", "width", "height", "className"];

    function NX() {
      return NX = Object.assign ? Object.assign.bind() : function(VV) {
        for (var XV = 1; XV < arguments.length; XV++) {
          var PV = arguments[XV];
          for (var tV in PV) Object.prototype.hasOwnProperty.call(PV, tV) && (VV[tV] = PV[tV])
        }
        return VV
      }, NX.apply(this, arguments)
    }

    function RX(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function MX(VV, XV, PV) {
      return (XV = function(VV) {
        var XV = function(VV, XV) {
          if ("object" != GX(VV) || !VV) return VV;
          var PV = VV[Symbol.toPrimitive];
          if (void 0 !== PV) {
            var tV = PV.call(VV, XV || "default");
            if ("object" != GX(tV)) return tV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === XV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == GX(XV) ? XV : XV + ""
      }(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }

    function AX(VV, XV) {
      if (null == VV) return {};
      var PV, tV, pV = function(VV, XV) {
        if (null == VV) return {};
        var PV = {};
        for (var tV in VV)
          if (Object.prototype.hasOwnProperty.call(VV, tV)) {
            if (XV.indexOf(tV) >= 0) continue;
            PV[tV] = VV[tV]
          } return PV
      }(VV, XV);
      if (Object.getOwnPropertySymbols) {
        var fV = Object.getOwnPropertySymbols(VV);
        for (tV = 0; tV < fV.length; tV++) PV = fV[tV], XV.indexOf(PV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, PV) && (pV[PV] = VV[PV])
      }
      return pV
    }
    var yX = function(VV, XV, PV, tV, pV, fV) {
        return "M".concat(VV, ",").concat(pV, "v").concat(tV, "M").concat(fV, ",").concat(XV, "h").concat(PV)
      },
      xX = function(VV) {
        var XV = VV.x,
          PV = void 0 === XV ? 0 : XV,
          pV = VV.y,
          fV = void 0 === pV ? 0 : pV,
          IV = VV.top,
          SV = void 0 === IV ? 0 : IV,
          gV = VV.left,
          jV = void 0 === gV ? 0 : gV,
          ZV = VV.width,
          cV = void 0 === ZV ? 0 : ZV,
          bV = VV.height,
          kV = void 0 === bV ? 0 : bV,
          LV = VV.className,
          TV = function(VV) {
            for (var XV = 1; XV < arguments.length; XV++) {
              var PV = null != arguments[XV] ? arguments[XV] : {};
              XV % 2 ? RX(Object(PV), !0).forEach((function(XV) {
                MX(VV, XV, PV[XV])
              })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : RX(Object(PV)).forEach((function(XV) {
                Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
              }))
            }
            return VV
          }({
            x: PV,
            y: fV,
            top: SV,
            left: jV,
            width: cV,
            height: kV
          }, AX(VV, JX));
        return (0, rV.D)(PV) && (0, rV.D)(fV) && (0, rV.D)(cV) && (0, rV.D)(kV) && (0, rV.D)(SV) && (0, rV.D)(jV) ? tV.createElement("path", NX({}, (0, EV.c)(TV, !0), {
          className: (0, wV.d)("recharts-cross", LV),
          d: yX(PV, fV, cV, kV, SV, jV)
        })) : null
      };

    function HX(VV) {
      var XV = VV.cx,
        PV = VV.cy,
        tV = VV.radius,
        pV = VV.startAngle,
        fV = VV.endAngle;
      return {
        points: [(0, WX.g)(XV, PV, tV, pV), (0, WX.g)(XV, PV, tV, fV)],
        cx: XV,
        cy: PV,
        radius: tV,
        startAngle: pV,
        endAngle: fV
      }
    }
    var mX = PV(7760);

    function VP(VV, XV, PV) {
      var tV, pV, fV, IV;
      if ("horizontal" === VV) fV = tV = XV.x, pV = PV.top, IV = PV.top + PV.height;
      else if ("vertical" === VV) IV = pV = XV.y, tV = PV.left, fV = PV.left + PV.width;
      else if (null != XV.cx && null != XV.cy) {
        if ("centric" !== VV) return HX(XV);
        var SV = XV.cx,
          gV = XV.cy,
          jV = XV.innerRadius,
          ZV = XV.outerRadius,
          cV = XV.angle,
          bV = (0, WX.g)(SV, gV, jV, cV),
          kV = (0, WX.g)(SV, gV, ZV, cV);
        tV = bV.x, pV = bV.y, fV = kV.x, IV = kV.y
      }
      return [{
        x: tV,
        y: pV
      }, {
        x: fV,
        y: IV
      }]
    }

    function XP(VV) {
      return XP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, XP(VV)
    }

    function PP(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function tP(VV) {
      for (var XV = 1; XV < arguments.length; XV++) {
        var PV = null != arguments[XV] ? arguments[XV] : {};
        XV % 2 ? PP(Object(PV), !0).forEach((function(XV) {
          pP(VV, XV, PV[XV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : PP(Object(PV)).forEach((function(XV) {
          Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
        }))
      }
      return VV
    }

    function pP(VV, XV, PV) {
      return (XV = function(VV) {
        var XV = function(VV, XV) {
          if ("object" != XP(VV) || !VV) return VV;
          var PV = VV[Symbol.toPrimitive];
          if (void 0 !== PV) {
            var tV = PV.call(VV, XV || "default");
            if ("object" != XP(tV)) return tV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === XV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == XP(XV) ? XV : XV + ""
      }(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }

    function fP(VV) {
      var XV, PV, pV, fV = VV.element,
        IV = VV.tooltipEventType,
        SV = VV.isActive,
        gV = VV.activeCoordinate,
        jV = VV.activePayload,
        ZV = VV.offset,
        cV = VV.activeTooltipIndex,
        bV = VV.tooltipAxisBandSize,
        kV = VV.layout,
        LV = VV.chartName,
        TV = null !== (XV = fV.props.cursor) && void 0 !== XV ? XV : null === (PV = fV.type.defaultProps) || void 0 === PV ? void 0 : PV.cursor;
      if (!fV || !TV || !SV || !gV || "ScatterChart" !== LV && "axis" !== IV) return null;
      var nV = qX.d;
      if ("ScatterChart" === LV) pV = gV, nV = xX;
      else if ("BarChart" === LV) pV = function(VV, XV, PV, tV) {
        var pV = tV / 2;
        return {
          stroke: "none",
          fill: "#ccc",
          x: "horizontal" === VV ? XV.x - pV : PV.left + .5,
          y: "horizontal" === VV ? PV.top + .5 : XV.y - pV,
          width: "horizontal" === VV ? tV : PV.width - 1,
          height: "horizontal" === VV ? PV.height - 1 : tV
        }
      }(kV, gV, ZV, bV), nV = lV.c;
      else if ("radial" === kV) {
        var eV = HX(gV),
          sV = eV.cx,
          YV = eV.cy,
          UV = eV.radius;
        pV = {
          cx: sV,
          cy: YV,
          startAngle: eV.startAngle,
          endAngle: eV.endAngle,
          innerRadius: UV,
          outerRadius: UV
        }, nV = mX.e
      } else pV = {
        points: VP(kV, gV, ZV)
      }, nV = qX.d;
      var CV = tP(tP(tP(tP({
        stroke: "#ccc",
        pointerEvents: "none"
      }, ZV), pV), (0, EV.c)(TV, !1)), {}, {
        payload: jV,
        payloadIndex: cV,
        className: (0, wV.d)("recharts-tooltip-cursor", TV.className)
      });
      return (0, tV.isValidElement)(TV) ? (0, tV.cloneElement)(TV, CV) : (0, tV.createElement)(nV, CV)
    }
    var IP = PV(7780),
      SP = ["item"],
      gP = ["children", "className", "width", "height", "style", "compact", "title", "desc"];

    function jP(VV) {
      return jP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, jP(VV)
    }

    function ZP() {
      return ZP = Object.assign ? Object.assign.bind() : function(VV) {
        for (var XV = 1; XV < arguments.length; XV++) {
          var PV = arguments[XV];
          for (var tV in PV) Object.prototype.hasOwnProperty.call(PV, tV) && (VV[tV] = PV[tV])
        }
        return VV
      }, ZP.apply(this, arguments)
    }

    function cP(VV, XV) {
      return function(VV) {
        if (Array.isArray(VV)) return VV
      }(VV) || function(VV, XV) {
        var PV = null == VV ? null : "undefined" != typeof Symbol && VV[Symbol.iterator] || VV["@@iterator"];
        if (null != PV) {
          var tV, pV, fV, IV, SV = [],
            gV = !0,
            jV = !1;
          try {
            if (fV = (PV = PV.call(VV)).next, 0 === XV) {
              if (Object(PV) !== PV) return;
              gV = !1
            } else
              for (; !(gV = (tV = fV.call(PV)).done) && (SV.push(tV.value), SV.length !== XV); gV = !0);
          } catch (VV) {
            jV = !0, pV = VV
          } finally {
            try {
              if (!gV && null != PV.return && (IV = PV.return(), Object(IV) !== IV)) return
            } finally {
              if (jV) throw pV
            }
          }
          return SV
        }
      }(VV, XV) || sP(VV, XV) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function bP(VV, XV) {
      if (null == VV) return {};
      var PV, tV, pV = function(VV, XV) {
        if (null == VV) return {};
        var PV = {};
        for (var tV in VV)
          if (Object.prototype.hasOwnProperty.call(VV, tV)) {
            if (XV.indexOf(tV) >= 0) continue;
            PV[tV] = VV[tV]
          } return PV
      }(VV, XV);
      if (Object.getOwnPropertySymbols) {
        var fV = Object.getOwnPropertySymbols(VV);
        for (tV = 0; tV < fV.length; tV++) PV = fV[tV], XV.indexOf(PV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, PV) && (pV[PV] = VV[PV])
      }
      return pV
    }

    function kP(VV, XV) {
      for (var PV = 0; PV < XV.length; PV++) {
        var tV = XV[PV];
        tV.enumerable = tV.enumerable || !1, tV.configurable = !0, "value" in tV && (tV.writable = !0), Object.defineProperty(VV, EP(tV.key), tV)
      }
    }

    function LP(VV, XV, PV) {
      return XV = wP(XV),
        function(VV, XV) {
          if (XV && ("object" === jP(XV) || "function" === typeof XV)) return XV;
          if (void 0 !== XV) throw new TypeError("Derived constructors may only return object or undefined");
          return function(VV) {
            if (void 0 === VV) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return VV
          }(VV)
        }(VV, TP() ? Reflect.construct(XV, PV || [], wP(VV).constructor) : XV.apply(VV, PV))
    }

    function TP() {
      try {
        var VV = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (VV) {}
      return (TP = function() {
        return !!VV
      })()
    }

    function wP(VV) {
      return wP = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(VV) {
        return VV.__proto__ || Object.getPrototypeOf(VV)
      }, wP(VV)
    }

    function nP(VV, XV) {
      return nP = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(VV, XV) {
        return VV.__proto__ = XV, VV
      }, nP(VV, XV)
    }

    function eP(VV) {
      return function(VV) {
        if (Array.isArray(VV)) return YP(VV)
      }(VV) || function(VV) {
        if ("undefined" !== typeof Symbol && null != VV[Symbol.iterator] || null != VV["@@iterator"]) return Array.from(VV)
      }(VV) || sP(VV) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function sP(VV, XV) {
      if (VV) {
        if ("string" === typeof VV) return YP(VV, XV);
        var PV = Object.prototype.toString.call(VV).slice(8, -1);
        return "Object" === PV && VV.constructor && (PV = VV.constructor.name), "Map" === PV || "Set" === PV ? Array.from(VV) : "Arguments" === PV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(PV) ? YP(VV, XV) : void 0
      }
    }

    function YP(VV, XV) {
      (null == XV || XV > VV.length) && (XV = VV.length);
      for (var PV = 0, tV = new Array(XV); PV < XV; PV++) tV[PV] = VV[PV];
      return tV
    }

    function UP(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function CP(VV) {
      for (var XV = 1; XV < arguments.length; XV++) {
        var PV = null != arguments[XV] ? arguments[XV] : {};
        XV % 2 ? UP(Object(PV), !0).forEach((function(XV) {
          lP(VV, XV, PV[XV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : UP(Object(PV)).forEach((function(XV) {
          Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
        }))
      }
      return VV
    }

    function lP(VV, XV, PV) {
      return (XV = EP(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }

    function EP(VV) {
      var XV = function(VV, XV) {
        if ("object" != jP(VV) || !VV) return VV;
        var PV = VV[Symbol.toPrimitive];
        if (void 0 !== PV) {
          var tV = PV.call(VV, XV || "default");
          if ("object" != jP(tV)) return tV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === XV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == jP(XV) ? XV : XV + ""
    }
    var OP = {
        xAxis: ["bottom", "top"],
        yAxis: ["left", "right"]
      },
      FP = {
        width: "100%",
        height: "100%"
      },
      KP = {
        x: 0,
        y: 0
      };

    function rP(VV) {
      return VV
    }
    var WP = function(VV, XV) {
      var PV = XV.graphicalItems,
        tV = XV.dataStartIndex,
        pV = XV.dataEndIndex,
        fV = (null !== PV && void 0 !== PV ? PV : []).reduce((function(VV, XV) {
          var PV = XV.props.data;
          return PV && PV.length ? [].concat(eP(VV), eP(PV)) : VV
        }), []);
      return fV.length > 0 ? fV : VV && VV.length && (0, rV.D)(tV) && (0, rV.D)(pV) ? VV.slice(tV, pV + 1) : []
    };

    function dP(VV) {
      return "number" === VV ? [0, "auto"] : void 0
    }
    var aP = function(VV, XV, PV, tV) {
        var pV = VV.graphicalItems,
          fV = VV.tooltipAxis,
          IV = WP(XV, VV);
        return PV < 0 || !pV || !pV.length || PV >= IV.length ? null : pV.reduce((function(pV, SV) {
          var gV, jV, ZV = null !== (gV = SV.props.data) && void 0 !== gV ? gV : XV;
          if (ZV && VV.dataStartIndex + VV.dataEndIndex !== 0 && VV.dataEndIndex - VV.dataStartIndex >= PV && (ZV = ZV.slice(VV.dataStartIndex, VV.dataEndIndex + 1)), fV.dataKey && !fV.allowDuplicatedCategory) {
            var cV = void 0 === ZV ? IV : ZV;
            jV = (0, rV.e)(cV, fV.dataKey, tV)
          } else jV = ZV && ZV[PV] || IV[PV];
          return jV ? [].concat(eP(pV), [(0, KV.T)(SV, jV)]) : pV
        }), [])
      },
      iP = function(VV, XV, PV, tV) {
        var pV = tV || {
            x: VV.chartX,
            y: VV.chartY
          },
          fV = function(VV, XV) {
            return "horizontal" === XV ? VV.x : "vertical" === XV ? VV.y : "centric" === XV ? VV.angle : VV.radius
          }(pV, PV),
          IV = VV.orderedTooltipTicks,
          SV = VV.tooltipAxis,
          gV = VV.tooltipTicks,
          jV = (0, KV.f)(fV, IV, gV, SV);
        if (jV >= 0 && gV) {
          var ZV = gV[jV] && gV[jV].value,
            cV = aP(VV, XV, jV, ZV),
            bV = function(VV, XV, PV, tV) {
              var pV = XV.find((function(VV) {
                return VV && VV.index === PV
              }));
              if (pV) {
                if ("horizontal" === VV) return {
                  x: pV.coordinate,
                  y: tV.y
                };
                if ("vertical" === VV) return {
                  x: tV.x,
                  y: pV.coordinate
                };
                if ("centric" === VV) {
                  var fV = pV.coordinate,
                    IV = tV.radius;
                  return CP(CP(CP({}, tV), (0, WX.g)(tV.cx, tV.cy, IV, fV)), {}, {
                    angle: fV,
                    radius: IV
                  })
                }
                var SV = pV.coordinate,
                  gV = tV.angle;
                return CP(CP(CP({}, tV), (0, WX.g)(tV.cx, tV.cy, SV, gV)), {}, {
                  angle: gV,
                  radius: SV
                })
              }
              return KP
            }(PV, IV, jV, pV);
          return {
            activeTooltipIndex: jV,
            activeLabel: ZV,
            activePayload: cV,
            activeCoordinate: bV
          }
        }
        return null
      },
      zP = function(VV, XV) {
        var PV = XV.axes,
          tV = XV.graphicalItems,
          pV = XV.axisType,
          IV = XV.axisIdKey,
          SV = XV.stackGroups,
          gV = XV.dataStartIndex,
          ZV = XV.dataEndIndex,
          cV = VV.layout,
          bV = VV.children,
          kV = VV.stackOffset,
          LV = (0, KV.X)(cV, pV);
        return PV.reduce((function(XV, PV) {
          var TV, wV = void 0 !== PV.type.defaultProps ? CP(CP({}, PV.type.defaultProps), PV.props) : PV.props,
            nV = wV.type,
            eV = wV.dataKey,
            sV = wV.allowDataOverflow,
            YV = wV.allowDuplicatedCategory,
            UV = wV.scale,
            CV = wV.ticks,
            lV = wV.includeHidden,
            EV = wV[IV];
          if (XV[EV]) return XV;
          var OV, FV, WV, dV = WP(VV.data, {
              graphicalItems: tV.filter((function(VV) {
                var XV;
                return (IV in VV.props ? VV.props[IV] : null === (XV = VV.type.defaultProps) || void 0 === XV ? void 0 : XV[IV]) === EV
              })),
              dataStartIndex: gV,
              dataEndIndex: ZV
            }),
            aV = dV.length;
          (function(VV, XV, PV) {
            if ("number" === PV && !0 === XV && Array.isArray(VV)) {
              var tV = null === VV || void 0 === VV ? void 0 : VV[0],
                pV = null === VV || void 0 === VV ? void 0 : VV[1];
              if (tV && pV && (0, rV.D)(tV) && (0, rV.D)(pV)) return !0
            }
            return !1
          })(wV.domain, sV, nV) && (OV = (0, KV.gb)(wV.domain, null, sV), !LV || "number" !== nV && "auto" === UV || (WV = (0, KV.D)(dV, eV, "category")));
          var iV = dP(nV);
          if (!OV || 0 === OV.length) {
            var zV, uV = null !== (zV = wV.domain) && void 0 !== zV ? zV : iV;
            if (eV) {
              if (OV = (0, KV.D)(dV, eV, nV), "category" === nV && LV) {
                var vV = (0, rV.s)(OV);
                YV && vV ? (FV = OV, OV = jV()(0, aV)) : YV || (OV = (0, KV._)(uV, OV, PV).reduce((function(VV, XV) {
                  return VV.indexOf(XV) >= 0 ? VV : [].concat(eP(VV), [XV])
                }), []))
              } else if ("category" === nV) OV = YV ? OV.filter((function(VV) {
                return "" !== VV && !fV()(VV)
              })) : (0, KV._)(uV, OV, PV).reduce((function(VV, XV) {
                return VV.indexOf(XV) >= 0 || "" === XV || fV()(XV) ? VV : [].concat(eP(VV), [XV])
              }), []);
              else if ("number" === nV) {
                var DV = (0, KV.ab)(dV, tV.filter((function(VV) {
                  var XV, PV, tV = IV in VV.props ? VV.props[IV] : null === (XV = VV.type.defaultProps) || void 0 === XV ? void 0 : XV[IV],
                    pV = "hide" in VV.props ? VV.props.hide : null === (PV = VV.type.defaultProps) || void 0 === PV ? void 0 : PV.hide;
                  return tV === EV && (lV || !pV)
                })), eV, pV, cV);
                DV && (OV = DV)
              }!LV || "number" !== nV && "auto" === UV || (WV = (0, KV.D)(dV, eV, "category"))
            } else OV = LV ? jV()(0, aV) : SV && SV[EV] && SV[EV].hasStack && "number" === nV ? "expand" === kV ? [0, 1] : (0, KV.J)(SV[EV].stackGroups, gV, ZV) : (0, KV.F)(dV, tV.filter((function(VV) {
              var XV = IV in VV.props ? VV.props[IV] : VV.type.defaultProps[IV],
                PV = "hide" in VV.props ? VV.props.hide : VV.type.defaultProps.hide;
              return XV === EV && (lV || !PV)
            })), nV, cV, !0);
            if ("number" === nV) OV = rX(bV, OV, EV, pV, CV), uV && (OV = (0, KV.gb)(uV, OV, sV));
            else if ("category" === nV && uV) {
              var BV = uV;
              OV.every((function(VV) {
                return BV.indexOf(VV) >= 0
              })) && (OV = BV)
            }
          }
          return CP(CP({}, XV), {}, lP({}, EV, CP(CP({}, wV), {}, {
            axisType: pV,
            domain: OV,
            categoricalDomain: WV,
            duplicateDomain: FV,
            originalDomain: null !== (TV = wV.domain) && void 0 !== TV ? TV : iV,
            isCategorical: LV,
            layout: cV
          })))
        }), {})
      },
      uP = function(VV, XV) {
        var PV = XV.axisType,
          tV = void 0 === PV ? "xAxis" : PV,
          pV = XV.AxisComp,
          fV = XV.graphicalItems,
          IV = XV.stackGroups,
          SV = XV.dataStartIndex,
          gV = XV.dataEndIndex,
          ZV = VV.children,
          bV = "".concat(tV, "Id"),
          kV = (0, EV.g)(ZV, pV),
          LV = {};
        return kV && kV.length ? LV = zP(VV, {
          axes: kV,
          graphicalItems: fV,
          axisType: tV,
          axisIdKey: bV,
          stackGroups: IV,
          dataStartIndex: SV,
          dataEndIndex: gV
        }) : fV && fV.length && (LV = function(VV, XV) {
          var PV = XV.graphicalItems,
            tV = XV.Axis,
            pV = XV.axisType,
            fV = XV.axisIdKey,
            IV = XV.stackGroups,
            SV = XV.dataStartIndex,
            gV = XV.dataEndIndex,
            ZV = VV.layout,
            bV = VV.children,
            kV = WP(VV.data, {
              graphicalItems: PV,
              dataStartIndex: SV,
              dataEndIndex: gV
            }),
            LV = kV.length,
            TV = (0, KV.X)(ZV, pV),
            wV = -1;
          return PV.reduce((function(VV, XV) {
            var nV, eV = (void 0 !== XV.type.defaultProps ? CP(CP({}, XV.type.defaultProps), XV.props) : XV.props)[fV],
              sV = dP("number");
            return VV[eV] ? VV : (wV++, TV ? nV = jV()(0, LV) : IV && IV[eV] && IV[eV].hasStack ? (nV = (0, KV.J)(IV[eV].stackGroups, SV, gV), nV = rX(bV, nV, eV, pV)) : (nV = (0, KV.gb)(sV, (0, KV.F)(kV, PV.filter((function(VV) {
              var XV, PV, tV = fV in VV.props ? VV.props[fV] : null === (XV = VV.type.defaultProps) || void 0 === XV ? void 0 : XV[fV],
                pV = "hide" in VV.props ? VV.props.hide : null === (PV = VV.type.defaultProps) || void 0 === PV ? void 0 : PV.hide;
              return tV === eV && !pV
            })), "number", ZV), tV.defaultProps.allowDataOverflow), nV = rX(bV, nV, eV, pV)), CP(CP({}, VV), {}, lP({}, eV, CP(CP({
              axisType: pV
            }, tV.defaultProps), {}, {
              hide: !0,
              orientation: cV()(OP, "".concat(pV, ".").concat(wV % 2), null),
              domain: nV,
              originalDomain: sV,
              isCategorical: TV,
              layout: ZV
            }))))
          }), {})
        }(VV, {
          Axis: pV,
          graphicalItems: fV,
          axisType: tV,
          axisIdKey: bV,
          stackGroups: IV,
          dataStartIndex: SV,
          dataEndIndex: gV
        })), LV
      },
      vP = function(VV) {
        var XV = VV.children,
          PV = VV.defaultShowTooltip,
          tV = (0, EV.h)(XV, MV),
          pV = 0,
          fV = 0;
        return VV.data && 0 !== VV.data.length && (fV = VV.data.length - 1), tV && tV.props && (tV.props.startIndex >= 0 && (pV = tV.props.startIndex), tV.props.endIndex >= 0 && (fV = tV.props.endIndex)), {
          chartX: 0,
          chartY: 0,
          dataStartIndex: pV,
          dataEndIndex: fV,
          activeTooltipIndex: -1,
          isTooltipActive: Boolean(PV)
        }
      },
      DP = function(VV) {
        return "horizontal" === VV ? {
          numericAxisName: "yAxis",
          cateAxisName: "xAxis"
        } : "vertical" === VV ? {
          numericAxisName: "xAxis",
          cateAxisName: "yAxis"
        } : "centric" === VV ? {
          numericAxisName: "radiusAxis",
          cateAxisName: "angleAxis"
        } : {
          numericAxisName: "angleAxis",
          cateAxisName: "radiusAxis"
        }
      },
      BP = function(VV, XV) {
        return "xAxis" === XV ? VV[XV].width : "yAxis" === XV ? VV[XV].height : void 0
      },
      QP = function(VV) {
        var XV = VV.chartName,
          PV = VV.GraphicalChild,
          pV = VV.defaultTooltipEventType,
          IV = void 0 === pV ? "axis" : pV,
          gV = VV.validateTooltipEventTypes,
          jV = void 0 === gV ? ["axis"] : gV,
          ZV = VV.axisComponents,
          bV = VV.legendContent,
          LV = VV.formatAxisMap,
          OV = VV.defaultProps,
          FV = function(VV, XV) {
            var PV = XV.graphicalItems,
              tV = XV.stackGroups,
              pV = XV.offset,
              IV = XV.updateId,
              SV = XV.dataStartIndex,
              gV = XV.dataEndIndex,
              jV = VV.barSize,
              cV = VV.layout,
              bV = VV.barGap,
              kV = VV.barCategoryGap,
              LV = VV.maxBarSize,
              TV = DP(cV),
              wV = TV.numericAxisName,
              eV = TV.cateAxisName,
              sV = function(VV) {
                return !(!VV || !VV.length) && VV.some((function(VV) {
                  var XV = (0, EV.j)(VV && VV.type);
                  return XV && XV.indexOf("Bar") >= 0
                }))
              }(PV),
              YV = [];
            return PV.forEach((function(PV, TV) {
              var UV = WP(VV.data, {
                  graphicalItems: [PV],
                  dataStartIndex: SV,
                  dataEndIndex: gV
                }),
                CV = void 0 !== PV.type.defaultProps ? CP(CP({}, PV.type.defaultProps), PV.props) : PV.props,
                lV = CV.dataKey,
                OV = CV.maxBarSize,
                FV = CV["".concat(wV, "Id")],
                rV = CV["".concat(eV, "Id")],
                WV = ZV.reduce((function(VV, PV) {
                  var tV = XV["".concat(PV.axisType, "Map")],
                    pV = CV["".concat(PV.axisType, "Id")];
                  tV && tV[pV] || "zAxis" === PV.axisType || (0, nV.c)(!1);
                  var fV = tV[pV];
                  return CP(CP({}, VV), {}, lP(lP({}, PV.axisType, fV), "".concat(PV.axisType, "Ticks"), (0, KV.R)(fV)))
                }), {}),
                dV = WV[eV],
                aV = WV["".concat(eV, "Ticks")],
                iV = tV && tV[FV] && tV[FV].hasStack && (0, KV.O)(PV, tV[FV].stackGroups),
                zV = (0, EV.j)(PV.type).indexOf("Bar") >= 0,
                uV = (0, KV.o)(dV, aV),
                vV = [],
                DV = sV && (0, KV.s)({
                  barSize: jV,
                  stackGroups: tV,
                  totalSize: BP(WV, eV)
                });
              if (zV) {
                var BV, QV, oV = fV()(OV) ? LV : OV,
                  hV = null !== (BV = null !== (QV = (0, KV.o)(dV, aV, !0)) && void 0 !== QV ? QV : oV) && void 0 !== BV ? BV : 0;
                vV = (0, KV.q)({
                  barGap: bV,
                  barCategoryGap: kV,
                  bandSize: hV !== uV ? hV : uV,
                  sizeList: DV[rV],
                  maxBarSize: oV
                }), hV !== uV && (vV = vV.map((function(VV) {
                  return CP(CP({}, VV), {}, {
                    position: CP(CP({}, VV.position), {}, {
                      offset: VV.position.offset - hV / 2
                    })
                  })
                })))
              }
              var qV = PV && PV.type && PV.type.getComposedData;
              qV && YV.push({
                props: CP(CP({}, qV(CP(CP({}, WV), {}, {
                  displayedData: UV,
                  props: VV,
                  dataKey: lV,
                  item: PV,
                  bandSize: uV,
                  barPosition: vV,
                  offset: pV,
                  stackedData: iV,
                  layout: cV,
                  dataStartIndex: SV,
                  dataEndIndex: gV
                }))), {}, lP(lP(lP({
                  key: PV.key || "item-".concat(TV)
                }, wV, WV[wV]), eV, WV[eV]), "animationId", IV)),
                childIndex: (0, EV.v)(PV, VV.children),
                item: PV
              })
            })), YV
          },
          WV = function(VV, tV) {
            var pV = VV.props,
              fV = VV.dataStartIndex,
              IV = VV.dataEndIndex,
              SV = VV.updateId;
            if (!(0, EV.z)({
                props: pV
              })) return null;
            var gV = pV.children,
              jV = pV.layout,
              bV = pV.stackOffset,
              TV = pV.data,
              wV = pV.reverseStackOrder,
              nV = DP(jV),
              eV = nV.numericAxisName,
              sV = nV.cateAxisName,
              YV = (0, EV.g)(gV, PV),
              CV = (0, KV.N)(TV, YV, "".concat(eV, "Id"), "".concat(sV, "Id"), bV, wV),
              lV = ZV.reduce((function(VV, XV) {
                var PV = "".concat(XV.axisType, "Map");
                return CP(CP({}, VV), {}, lP({}, PV, uP(pV, CP(CP({}, XV), {}, {
                  graphicalItems: YV,
                  stackGroups: XV.axisType === eV && CV,
                  dataStartIndex: fV,
                  dataEndIndex: IV
                }))))
              }), {}),
              OV = function(VV, XV) {
                var PV = VV.props,
                  tV = VV.graphicalItems,
                  pV = VV.xAxisMap,
                  fV = void 0 === pV ? {} : pV,
                  IV = VV.yAxisMap,
                  SV = void 0 === IV ? {} : IV,
                  gV = PV.width,
                  jV = PV.height,
                  ZV = PV.children,
                  bV = PV.margin || {},
                  kV = (0, EV.h)(ZV, MV),
                  LV = (0, EV.h)(ZV, UV.e),
                  TV = Object.keys(SV).reduce((function(VV, XV) {
                    var PV = SV[XV],
                      tV = PV.orientation;
                    return PV.mirror || PV.hide ? VV : CP(CP({}, VV), {}, lP({}, tV, VV[tV] + PV.width))
                  }), {
                    left: bV.left || 0,
                    right: bV.right || 0
                  }),
                  wV = Object.keys(fV).reduce((function(VV, XV) {
                    var PV = fV[XV],
                      tV = PV.orientation;
                    return PV.mirror || PV.hide ? VV : CP(CP({}, VV), {}, lP({}, tV, cV()(VV, "".concat(tV)) + PV.height))
                  }), {
                    top: bV.top || 0,
                    bottom: bV.bottom || 0
                  }),
                  nV = CP(CP({}, wV), TV),
                  eV = nV.bottom;
                kV && (nV.bottom += kV.props.height || MV.defaultProps.height), LV && XV && (nV = (0, KV.d)(nV, tV, PV, XV));
                var sV = gV - nV.left - nV.right,
                  YV = jV - nV.top - nV.bottom;
                return CP(CP({
                  brushBottom: eV
                }, nV), {}, {
                  width: Math.max(sV, 0),
                  height: Math.max(YV, 0)
                })
              }(CP(CP({}, lV), {}, {
                props: pV,
                graphicalItems: YV
              }), null === tV || void 0 === tV ? void 0 : tV.legendBBox);
            Object.keys(lV).forEach((function(VV) {
              lV[VV] = LV(pV, lV[VV], OV, VV.replace("Map", ""), XV)
            }));
            var WV = function(VV) {
                var XV = (0, rV.i)(VV),
                  PV = (0, KV.R)(XV, !1, !0);
                return {
                  tooltipTicks: PV,
                  orderedTooltipTicks: kV()(PV, (function(VV) {
                    return VV.coordinate
                  })),
                  tooltipAxis: XV,
                  tooltipAxisBandSize: (0, KV.o)(XV, PV)
                }
              }(lV["".concat(sV, "Map")]),
              dV = FV(pV, CP(CP({}, lV), {}, {
                dataStartIndex: fV,
                dataEndIndex: IV,
                updateId: SV,
                graphicalItems: YV,
                stackGroups: CV,
                offset: OV
              }));
            return CP(CP({
              formattedGraphicalItems: dV,
              graphicalItems: YV,
              offset: OV,
              stackGroups: CV
            }, WV), lV)
          },
          dV = function(VV) {
            function PV(VV) {
              var pV, IV, gV;
              return function(VV, XV) {
                if (!(VV instanceof XV)) throw new TypeError("Cannot call a class as a function")
              }(this, PV), lP(gV = LP(this, PV, [VV]), "eventEmitterSymbol", Symbol("rechartsEventEmitter")), lP(gV, "accessibilityManager", new oX), lP(gV, "handleLegendBBoxUpdate", (function(VV) {
                if (VV) {
                  var XV = gV.state,
                    PV = XV.dataStartIndex,
                    tV = XV.dataEndIndex,
                    pV = XV.updateId;
                  gV.setState(CP({
                    legendBBox: VV
                  }, WV({
                    props: gV.props,
                    dataStartIndex: PV,
                    dataEndIndex: tV,
                    updateId: pV
                  }, CP(CP({}, gV.state), {}, {
                    legendBBox: VV
                  }))))
                }
              })), lP(gV, "handleReceiveSyncEvent", (function(VV, XV, PV) {
                if (gV.props.syncId === VV) {
                  if (PV === gV.eventEmitterSymbol && "function" !== typeof gV.props.syncMethod) return;
                  gV.applySyncEvent(XV)
                }
              })), lP(gV, "handleBrushChange", (function(VV) {
                var XV = VV.startIndex,
                  PV = VV.endIndex;
                if (XV !== gV.state.dataStartIndex || PV !== gV.state.dataEndIndex) {
                  var tV = gV.state.updateId;
                  gV.setState((function() {
                    return CP({
                      dataStartIndex: XV,
                      dataEndIndex: PV
                    }, WV({
                      props: gV.props,
                      dataStartIndex: XV,
                      dataEndIndex: PV,
                      updateId: tV
                    }, gV.state))
                  })), gV.triggerSyncEvent({
                    dataStartIndex: XV,
                    dataEndIndex: PV
                  })
                }
              })), lP(gV, "handleMouseEnter", (function(VV) {
                var XV = gV.getMouseInfo(VV);
                if (XV) {
                  var PV = CP(CP({}, XV), {}, {
                    isTooltipActive: !0
                  });
                  gV.setState(PV), gV.triggerSyncEvent(PV);
                  var tV = gV.props.onMouseEnter;
                  SV()(tV) && tV(PV, VV)
                }
              })), lP(gV, "triggeredAfterMouseMove", (function(VV) {
                var XV = gV.getMouseInfo(VV),
                  PV = XV ? CP(CP({}, XV), {}, {
                    isTooltipActive: !0
                  }) : {
                    isTooltipActive: !1
                  };
                gV.setState(PV), gV.triggerSyncEvent(PV);
                var tV = gV.props.onMouseMove;
                SV()(tV) && tV(PV, VV)
              })), lP(gV, "handleItemMouseEnter", (function(VV) {
                gV.setState((function() {
                  return {
                    isTooltipActive: !0,
                    activeItem: VV,
                    activePayload: VV.tooltipPayload,
                    activeCoordinate: VV.tooltipPosition || {
                      x: VV.cx,
                      y: VV.cy
                    }
                  }
                }))
              })), lP(gV, "handleItemMouseLeave", (function() {
                gV.setState((function() {
                  return {
                    isTooltipActive: !1
                  }
                }))
              })), lP(gV, "handleMouseMove", (function(VV) {
                VV.persist(), gV.throttleTriggeredAfterMouseMove(VV)
              })), lP(gV, "handleMouseLeave", (function(VV) {
                gV.throttleTriggeredAfterMouseMove.cancel();
                var XV = {
                  isTooltipActive: !1
                };
                gV.setState(XV), gV.triggerSyncEvent(XV);
                var PV = gV.props.onMouseLeave;
                SV()(PV) && PV(XV, VV)
              })), lP(gV, "handleOuterEvent", (function(VV) {
                var XV, PV = (0, EV.m)(VV),
                  tV = cV()(gV.props, "".concat(PV));
                PV && SV()(tV) && tV(null !== (XV = /.*touch.*/i.test(PV) ? gV.getMouseInfo(VV.changedTouches[0]) : gV.getMouseInfo(VV)) && void 0 !== XV ? XV : {}, VV)
              })), lP(gV, "handleClick", (function(VV) {
                var XV = gV.getMouseInfo(VV);
                if (XV) {
                  var PV = CP(CP({}, XV), {}, {
                    isTooltipActive: !0
                  });
                  gV.setState(PV), gV.triggerSyncEvent(PV);
                  var tV = gV.props.onClick;
                  SV()(tV) && tV(PV, VV)
                }
              })), lP(gV, "handleMouseDown", (function(VV) {
                var XV = gV.props.onMouseDown;
                SV()(XV) && XV(gV.getMouseInfo(VV), VV)
              })), lP(gV, "handleMouseUp", (function(VV) {
                var XV = gV.props.onMouseUp;
                SV()(XV) && XV(gV.getMouseInfo(VV), VV)
              })), lP(gV, "handleTouchMove", (function(VV) {
                null != VV.changedTouches && VV.changedTouches.length > 0 && gV.throttleTriggeredAfterMouseMove(VV.changedTouches[0])
              })), lP(gV, "handleTouchStart", (function(VV) {
                null != VV.changedTouches && VV.changedTouches.length > 0 && gV.handleMouseDown(VV.changedTouches[0])
              })), lP(gV, "handleTouchEnd", (function(VV) {
                null != VV.changedTouches && VV.changedTouches.length > 0 && gV.handleMouseUp(VV.changedTouches[0])
              })), lP(gV, "handleDoubleClick", (function(VV) {
                var XV = gV.props.onDoubleClick;
                SV()(XV) && XV(gV.getMouseInfo(VV), VV)
              })), lP(gV, "handleContextMenu", (function(VV) {
                var XV = gV.props.onContextMenu;
                SV()(XV) && XV(gV.getMouseInfo(VV), VV)
              })), lP(gV, "triggerSyncEvent", (function(VV) {
                void 0 !== gV.props.syncId && iX.emit(zX, gV.props.syncId, VV, gV.eventEmitterSymbol)
              })), lP(gV, "applySyncEvent", (function(VV) {
                var XV = gV.props,
                  PV = XV.layout,
                  tV = XV.syncMethod,
                  pV = gV.state.updateId,
                  fV = VV.dataStartIndex,
                  IV = VV.dataEndIndex;
                if (void 0 !== VV.dataStartIndex || void 0 !== VV.dataEndIndex) gV.setState(CP({
                  dataStartIndex: fV,
                  dataEndIndex: IV
                }, WV({
                  props: gV.props,
                  dataStartIndex: fV,
                  dataEndIndex: IV,
                  updateId: pV
                }, gV.state)));
                else if (void 0 !== VV.activeTooltipIndex) {
                  var SV = VV.chartX,
                    jV = VV.chartY,
                    ZV = VV.activeTooltipIndex,
                    cV = gV.state,
                    bV = cV.offset,
                    kV = cV.tooltipTicks;
                  if (!bV) return;
                  if ("function" === typeof tV) ZV = tV(kV, VV);
                  else if ("value" === tV) {
                    ZV = -1;
                    for (var LV = 0; LV < kV.length; LV++)
                      if (kV[LV].value === VV.activeLabel) {
                        ZV = LV;
                        break
                      }
                  }
                  var TV = CP(CP({}, bV), {}, {
                      x: bV.left,
                      y: bV.top
                    }),
                    wV = Math.min(SV, TV.x + TV.width),
                    nV = Math.min(jV, TV.y + TV.height),
                    eV = kV[ZV] && kV[ZV].value,
                    sV = aP(gV.state, gV.props.data, ZV),
                    YV = kV[ZV] ? {
                      x: "horizontal" === PV ? kV[ZV].coordinate : wV,
                      y: "horizontal" === PV ? nV : kV[ZV].coordinate
                    } : KP;
                  gV.setState(CP(CP({}, VV), {}, {
                    activeLabel: eV,
                    activeCoordinate: YV,
                    activePayload: sV,
                    activeTooltipIndex: ZV
                  }))
                } else gV.setState(VV)
              })), lP(gV, "renderCursor", (function(VV) {
                var PV, pV = gV.state,
                  fV = pV.isTooltipActive,
                  IV = pV.activeCoordinate,
                  SV = pV.activePayload,
                  jV = pV.offset,
                  ZV = pV.activeTooltipIndex,
                  cV = pV.tooltipAxisBandSize,
                  bV = gV.getTooltipEventType(),
                  kV = null !== (PV = VV.props.active) && void 0 !== PV ? PV : fV,
                  LV = gV.props.layout,
                  TV = VV.key || "_recharts-cursor";
                return tV.createElement(fP, {
                  key: TV,
                  activeCoordinate: IV,
                  activePayload: SV,
                  activeTooltipIndex: ZV,
                  chartName: XV,
                  element: VV,
                  isActive: kV,
                  layout: LV,
                  offset: jV,
                  tooltipAxisBandSize: cV,
                  tooltipEventType: bV
                })
              })), lP(gV, "renderPolarAxis", (function(VV, XV, PV) {
                var pV = cV()(VV, "type.axisType"),
                  fV = cV()(gV.state, "".concat(pV, "Map")),
                  IV = VV.type.defaultProps,
                  SV = void 0 !== IV ? CP(CP({}, IV), VV.props) : VV.props,
                  jV = fV && fV[SV["".concat(pV, "Id")]];
                return (0, tV.cloneElement)(VV, CP(CP({}, jV), {}, {
                  className: (0, wV.d)(pV, jV.className),
                  key: VV.key || "".concat(XV, "-").concat(PV),
                  ticks: (0, KV.R)(jV, !0)
                }))
              })), lP(gV, "renderPolarGrid", (function(VV) {
                var XV = VV.props,
                  PV = XV.radialLines,
                  pV = XV.polarAngles,
                  fV = XV.polarRadius,
                  IV = gV.state,
                  SV = IV.radiusAxisMap,
                  jV = IV.angleAxisMap,
                  ZV = (0, rV.i)(SV),
                  cV = (0, rV.i)(jV),
                  bV = cV.cx,
                  kV = cV.cy,
                  LV = cV.innerRadius,
                  TV = cV.outerRadius;
                return (0, tV.cloneElement)(VV, {
                  polarAngles: Array.isArray(pV) ? pV : (0, KV.R)(cV, !0).map((function(VV) {
                    return VV.coordinate
                  })),
                  polarRadius: Array.isArray(fV) ? fV : (0, KV.R)(ZV, !0).map((function(VV) {
                    return VV.coordinate
                  })),
                  cx: bV,
                  cy: kV,
                  innerRadius: LV,
                  outerRadius: TV,
                  key: VV.key || "polar-grid",
                  radialLines: PV
                })
              })), lP(gV, "renderLegend", (function() {
                var VV = gV.state.formattedGraphicalItems,
                  XV = gV.props,
                  PV = XV.children,
                  pV = XV.width,
                  fV = XV.height,
                  IV = gV.props.margin || {},
                  SV = pV - (IV.left || 0) - (IV.right || 0),
                  jV = (0, yV.b)({
                    children: PV,
                    formattedGraphicalItems: VV,
                    legendWidth: SV,
                    legendContent: bV
                  });
                if (!jV) return null;
                var ZV = jV.item,
                  cV = bP(jV, SP);
                return (0, tV.cloneElement)(ZV, CP(CP({}, cV), {}, {
                  chartWidth: pV,
                  chartHeight: fV,
                  margin: IV,
                  onBBoxUpdate: gV.handleLegendBBoxUpdate
                }))
              })), lP(gV, "renderTooltip", (function() {
                var VV, XV = gV.props,
                  PV = XV.children,
                  pV = XV.accessibilityLayer,
                  fV = (0, EV.h)(PV, YV.c);
                if (!fV) return null;
                var IV = gV.state,
                  SV = IV.isTooltipActive,
                  jV = IV.activeCoordinate,
                  ZV = IV.activePayload,
                  cV = IV.activeLabel,
                  bV = IV.offset,
                  kV = null !== (VV = fV.props.active) && void 0 !== VV ? VV : SV;
                return (0, tV.cloneElement)(fV, {
                  viewBox: CP(CP({}, bV), {}, {
                    x: bV.left,
                    y: bV.top
                  }),
                  active: kV,
                  label: cV,
                  payload: kV ? ZV : [],
                  coordinate: jV,
                  accessibilityLayer: pV
                })
              })), lP(gV, "renderBrush", (function(VV) {
                var XV = gV.props,
                  PV = XV.margin,
                  pV = XV.data,
                  fV = gV.state,
                  IV = fV.offset,
                  SV = fV.dataStartIndex,
                  jV = fV.dataEndIndex,
                  ZV = fV.updateId;
                return (0, tV.cloneElement)(VV, {
                  key: VV.key || "_recharts-brush",
                  onChange: (0, KV.j)(gV.handleBrushChange, VV.props.onChange),
                  data: pV,
                  x: (0, rV.D)(VV.props.x) ? VV.props.x : IV.left,
                  y: (0, rV.D)(VV.props.y) ? VV.props.y : IV.top + IV.height + IV.brushBottom - (PV.bottom || 0),
                  width: (0, rV.D)(VV.props.width) ? VV.props.width : IV.width,
                  startIndex: SV,
                  endIndex: jV,
                  updateId: "brush-".concat(ZV)
                })
              })), lP(gV, "renderReferenceElement", (function(VV, XV, PV) {
                if (!VV) return null;
                var pV = gV.clipPathId,
                  fV = gV.state,
                  IV = fV.xAxisMap,
                  SV = fV.yAxisMap,
                  jV = fV.offset,
                  ZV = VV.type.defaultProps || {},
                  cV = VV.props,
                  bV = cV.xAxisId,
                  kV = void 0 === bV ? ZV.xAxisId : bV,
                  LV = cV.yAxisId,
                  TV = void 0 === LV ? ZV.yAxisId : LV;
                return (0, tV.cloneElement)(VV, {
                  key: VV.key || "".concat(XV, "-").concat(PV),
                  xAxis: IV[kV],
                  yAxis: SV[TV],
                  viewBox: {
                    x: jV.left,
                    y: jV.top,
                    width: jV.width,
                    height: jV.height
                  },
                  clipPathId: pV
                })
              })), lP(gV, "renderActivePoints", (function(VV) {
                var XV = VV.item,
                  tV = VV.activePoint,
                  pV = VV.basePoint,
                  fV = VV.childIndex,
                  IV = VV.isRange,
                  SV = [],
                  gV = XV.props.key,
                  jV = void 0 !== XV.item.type.defaultProps ? CP(CP({}, XV.item.type.defaultProps), XV.item.props) : XV.item.props,
                  ZV = jV.activeDot,
                  cV = CP(CP({
                    index: fV,
                    dataKey: jV.dataKey,
                    cx: tV.x,
                    cy: tV.y,
                    r: 4,
                    fill: (0, KV.K)(XV.item),
                    strokeWidth: 2,
                    stroke: "#fff",
                    payload: tV.payload,
                    value: tV.value
                  }, (0, EV.c)(ZV, !1)), (0, uX.m)(ZV));
                return SV.push(PV.renderActiveDot(ZV, cV, "".concat(gV, "-activePoint-").concat(fV))), pV ? SV.push(PV.renderActiveDot(ZV, CP(CP({}, cV), {}, {
                  cx: pV.x,
                  cy: pV.y
                }), "".concat(gV, "-basePoint-").concat(fV))) : IV && SV.push(null), SV
              })), lP(gV, "renderGraphicChild", (function(VV, XV, PV) {
                var pV = gV.filterFormatItem(VV, XV, PV);
                if (!pV) return null;
                var IV = gV.getTooltipEventType(),
                  SV = gV.state,
                  jV = SV.isTooltipActive,
                  ZV = SV.tooltipAxis,
                  cV = SV.activeTooltipIndex,
                  bV = SV.activeLabel,
                  kV = gV.props.children,
                  LV = (0, EV.h)(kV, YV.c),
                  TV = pV.props,
                  wV = TV.points,
                  nV = TV.isRange,
                  eV = TV.baseLine,
                  sV = void 0 !== pV.item.type.defaultProps ? CP(CP({}, pV.item.type.defaultProps), pV.item.props) : pV.item.props,
                  UV = sV.activeDot,
                  CV = sV.hide,
                  lV = sV.activeBar,
                  OV = sV.activeShape,
                  FV = Boolean(!CV && jV && LV && (UV || lV || OV)),
                  WV = {};
                "axis" !== IV && LV && "click" === LV.props.trigger ? WV = {
                  onClick: (0, KV.j)(gV.handleItemMouseEnter, VV.props.onClick)
                } : "axis" !== IV && (WV = {
                  onMouseLeave: (0, KV.j)(gV.handleItemMouseLeave, VV.props.onMouseLeave),
                  onMouseEnter: (0, KV.j)(gV.handleItemMouseEnter, VV.props.onMouseEnter)
                });
                var dV = (0, tV.cloneElement)(VV, CP(CP({}, pV.props), WV));
                if (FV) {
                  if (!(cV >= 0)) {
                    var aV, iV = (null !== (aV = gV.getItemByXY(gV.state.activeCoordinate)) && void 0 !== aV ? aV : {
                        graphicalItem: dV
                      }).graphicalItem,
                      zV = iV.item,
                      uV = void 0 === zV ? VV : zV,
                      vV = iV.childIndex,
                      DV = CP(CP(CP({}, pV.props), WV), {}, {
                        activeIndex: vV
                      });
                    return [(0, tV.cloneElement)(uV, DV), null, null]
                  }
                  var BV, QV;
                  if (ZV.dataKey && !ZV.allowDuplicatedCategory) {
                    var oV = "function" === typeof ZV.dataKey ? function(VV) {
                      return "function" === typeof ZV.dataKey ? ZV.dataKey(VV.payload) : null
                    } : "payload.".concat(ZV.dataKey.toString());
                    BV = (0, rV.e)(wV, oV, bV), QV = nV && eV && (0, rV.e)(eV, oV, bV)
                  } else BV = null === wV || void 0 === wV ? void 0 : wV[cV], QV = nV && eV && eV[cV];
                  if (OV || lV) {
                    var hV = void 0 !== VV.props.activeIndex ? VV.props.activeIndex : cV;
                    return [(0, tV.cloneElement)(VV, CP(CP(CP({}, pV.props), WV), {}, {
                      activeIndex: hV
                    })), null, null]
                  }
                  if (!fV()(BV)) return [dV].concat(eP(gV.renderActivePoints({
                    item: pV,
                    activePoint: BV,
                    basePoint: QV,
                    childIndex: cV,
                    isRange: nV
                  })))
                }
                return nV ? [dV, null, null] : [dV, null]
              })), lP(gV, "renderCustomized", (function(VV, XV, PV) {
                return (0, tV.cloneElement)(VV, CP(CP({
                  key: "recharts-customized-".concat(PV)
                }, gV.props), gV.state))
              })), lP(gV, "renderMap", {
                CartesianGrid: {
                  handler: rP,
                  once: !0
                },
                ReferenceArea: {
                  handler: gV.renderReferenceElement
                },
                ReferenceLine: {
                  handler: rP
                },
                ReferenceDot: {
                  handler: gV.renderReferenceElement
                },
                XAxis: {
                  handler: rP
                },
                YAxis: {
                  handler: rP
                },
                Brush: {
                  handler: gV.renderBrush,
                  once: !0
                },
                Bar: {
                  handler: gV.renderGraphicChild
                },
                Line: {
                  handler: gV.renderGraphicChild
                },
                Area: {
                  handler: gV.renderGraphicChild
                },
                Radar: {
                  handler: gV.renderGraphicChild
                },
                RadialBar: {
                  handler: gV.renderGraphicChild
                },
                Scatter: {
                  handler: gV.renderGraphicChild
                },
                Pie: {
                  handler: gV.renderGraphicChild
                },
                Funnel: {
                  handler: gV.renderGraphicChild
                },
                Tooltip: {
                  handler: gV.renderCursor,
                  once: !0
                },
                PolarGrid: {
                  handler: gV.renderPolarGrid,
                  once: !0
                },
                PolarAngleAxis: {
                  handler: gV.renderPolarAxis
                },
                PolarRadiusAxis: {
                  handler: gV.renderPolarAxis
                },
                Customized: {
                  handler: gV.renderCustomized
                }
              }), gV.clipPathId = "".concat(null !== (pV = VV.id) && void 0 !== pV ? pV : (0, rV.I)("recharts"), "-clip"), gV.throttleTriggeredAfterMouseMove = TV()(gV.triggeredAfterMouseMove, null !== (IV = VV.throttleDelay) && void 0 !== IV ? IV : 1e3 / 60), gV.state = {}, gV
            }
            return function(VV, XV) {
              if ("function" !== typeof XV && null !== XV) throw new TypeError("Super expression must either be null or a function");
              VV.prototype = Object.create(XV && XV.prototype, {
                constructor: {
                  value: VV,
                  writable: !0,
                  configurable: !0
                }
              }), Object.defineProperty(VV, "prototype", {
                writable: !1
              }), XV && nP(VV, XV)
            }(PV, VV), pV = PV, gV = [{
              key: "componentDidMount",
              value: function() {
                var VV, XV;
                this.addListener(), this.accessibilityManager.setDetails({
                  container: this.container,
                  offset: {
                    left: null !== (VV = this.props.margin.left) && void 0 !== VV ? VV : 0,
                    top: null !== (XV = this.props.margin.top) && void 0 !== XV ? XV : 0
                  },
                  coordinateList: this.state.tooltipTicks,
                  mouseHandlerCallback: this.triggeredAfterMouseMove,
                  layout: this.props.layout
                }), this.displayDefaultTooltip()
              }
            }, {
              key: "displayDefaultTooltip",
              value: function() {
                var VV = this.props,
                  XV = VV.children,
                  PV = VV.data,
                  tV = VV.height,
                  pV = VV.layout,
                  fV = (0, EV.h)(XV, YV.c);
                if (fV) {
                  var IV = fV.props.defaultIndex;
                  if (!("number" !== typeof IV || IV < 0 || IV > this.state.tooltipTicks.length - 1)) {
                    var SV = this.state.tooltipTicks[IV] && this.state.tooltipTicks[IV].value,
                      gV = aP(this.state, PV, IV, SV),
                      jV = this.state.tooltipTicks[IV].coordinate,
                      ZV = (this.state.offset.top + tV) / 2,
                      cV = "horizontal" === pV ? {
                        x: jV,
                        y: ZV
                      } : {
                        y: jV,
                        x: ZV
                      },
                      bV = this.state.formattedGraphicalItems.find((function(VV) {
                        return "Scatter" === VV.item.type.name
                      }));
                    bV && (cV = CP(CP({}, cV), bV.props.points[IV].tooltipPosition), gV = bV.props.points[IV].tooltipPayload);
                    var kV = {
                      activeTooltipIndex: IV,
                      isTooltipActive: !0,
                      activeLabel: SV,
                      activePayload: gV,
                      activeCoordinate: cV
                    };
                    this.setState(kV), this.renderCursor(fV), this.accessibilityManager.setIndex(IV)
                  }
                }
              }
            }, {
              key: "getSnapshotBeforeUpdate",
              value: function(VV, XV) {
                return this.props.accessibilityLayer ? (this.state.tooltipTicks !== XV.tooltipTicks && this.accessibilityManager.setDetails({
                  coordinateList: this.state.tooltipTicks
                }), this.props.layout !== VV.layout && this.accessibilityManager.setDetails({
                  layout: this.props.layout
                }), this.props.margin !== VV.margin && this.accessibilityManager.setDetails({
                  offset: {
                    left: null !== (PV = this.props.margin.left) && void 0 !== PV ? PV : 0,
                    top: null !== (tV = this.props.margin.top) && void 0 !== tV ? tV : 0
                  }
                }), null) : null;
                var PV, tV
              }
            }, {
              key: "componentDidUpdate",
              value: function(VV) {
                (0, EV.s)([(0, EV.h)(VV.children, YV.c)], [(0, EV.h)(this.props.children, YV.c)]) || this.displayDefaultTooltip()
              }
            }, {
              key: "componentWillUnmount",
              value: function() {
                this.removeListener(), this.throttleTriggeredAfterMouseMove.cancel()
              }
            }, {
              key: "getTooltipEventType",
              value: function() {
                var VV = (0, EV.h)(this.props.children, YV.c);
                if (VV && "boolean" === typeof VV.props.shared) {
                  var XV = VV.props.shared ? "axis" : "item";
                  return jV.indexOf(XV) >= 0 ? XV : IV
                }
                return IV
              }
            }, {
              key: "getMouseInfo",
              value: function(VV) {
                if (!this.container) return null;
                var XV = this.container,
                  PV = XV.getBoundingClientRect(),
                  tV = (0, AV.b)(PV),
                  pV = {
                    chartX: Math.round(VV.pageX - tV.left),
                    chartY: Math.round(VV.pageY - tV.top)
                  },
                  fV = PV.width / XV.offsetWidth || 1,
                  IV = this.inRange(pV.chartX, pV.chartY, fV);
                if (!IV) return null;
                var SV = this.state,
                  gV = SV.xAxisMap,
                  jV = SV.yAxisMap,
                  ZV = this.getTooltipEventType(),
                  cV = iP(this.state, this.props.data, this.props.layout, IV);
                if ("axis" !== ZV && gV && jV) {
                  var bV = (0, rV.i)(gV).scale,
                    kV = (0, rV.i)(jV).scale,
                    LV = bV && bV.invert ? bV.invert(pV.chartX) : null,
                    TV = kV && kV.invert ? kV.invert(pV.chartY) : null;
                  return CP(CP({}, pV), {}, {
                    xValue: LV,
                    yValue: TV
                  }, cV)
                }
                return cV ? CP(CP({}, pV), cV) : null
              }
            }, {
              key: "inRange",
              value: function(VV, XV) {
                var PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
                  tV = this.props.layout,
                  pV = VV / PV,
                  fV = XV / PV;
                if ("horizontal" === tV || "vertical" === tV) {
                  var IV = this.state.offset;
                  return pV >= IV.left && pV <= IV.left + IV.width && fV >= IV.top && fV <= IV.top + IV.height ? {
                    x: pV,
                    y: fV
                  } : null
                }
                var SV = this.state,
                  gV = SV.angleAxisMap,
                  jV = SV.radiusAxisMap;
                if (gV && jV) {
                  var ZV = (0, rV.i)(gV);
                  return (0, WX.e)({
                    x: pV,
                    y: fV
                  }, ZV)
                }
                return null
              }
            }, {
              key: "parseEventsOfWrapper",
              value: function() {
                var VV = this.props.children,
                  XV = this.getTooltipEventType(),
                  PV = (0, EV.h)(VV, YV.c),
                  tV = {};
                return PV && "axis" === XV && (tV = "click" === PV.props.trigger ? {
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
                }), CP(CP({}, (0, uX.m)(this.props, this.handleOuterEvent)), tV)
              }
            }, {
              key: "addListener",
              value: function() {
                iX.on(zX, this.handleReceiveSyncEvent)
              }
            }, {
              key: "removeListener",
              value: function() {
                iX.removeListener(zX, this.handleReceiveSyncEvent)
              }
            }, {
              key: "filterFormatItem",
              value: function(VV, XV, PV) {
                for (var tV = this.state.formattedGraphicalItems, pV = 0, fV = tV.length; pV < fV; pV++) {
                  var IV = tV[pV];
                  if (IV.item === VV || IV.props.key === VV.key || XV === (0, EV.j)(IV.item.type) && PV === IV.childIndex) return IV
                }
                return null
              }
            }, {
              key: "renderClipPath",
              value: function() {
                var VV = this.clipPathId,
                  XV = this.state.offset,
                  PV = XV.left,
                  pV = XV.top,
                  fV = XV.height,
                  IV = XV.width;
                return tV.createElement("defs", null, tV.createElement("clipPath", {
                  id: VV
                }, tV.createElement("rect", {
                  x: PV,
                  y: pV,
                  height: fV,
                  width: IV
                })))
              }
            }, {
              key: "getXScales",
              value: function() {
                var VV = this.state.xAxisMap;
                return VV ? Object.entries(VV).reduce((function(VV, XV) {
                  var PV = cP(XV, 2),
                    tV = PV[0],
                    pV = PV[1];
                  return CP(CP({}, VV), {}, lP({}, tV, pV.scale))
                }), {}) : null
              }
            }, {
              key: "getYScales",
              value: function() {
                var VV = this.state.yAxisMap;
                return VV ? Object.entries(VV).reduce((function(VV, XV) {
                  var PV = cP(XV, 2),
                    tV = PV[0],
                    pV = PV[1];
                  return CP(CP({}, VV), {}, lP({}, tV, pV.scale))
                }), {}) : null
              }
            }, {
              key: "getXScaleByAxisId",
              value: function(VV) {
                var XV;
                return null === (XV = this.state.xAxisMap) || void 0 === XV || null === (XV = XV[VV]) || void 0 === XV ? void 0 : XV.scale
              }
            }, {
              key: "getYScaleByAxisId",
              value: function(VV) {
                var XV;
                return null === (XV = this.state.yAxisMap) || void 0 === XV || null === (XV = XV[VV]) || void 0 === XV ? void 0 : XV.scale
              }
            }, {
              key: "getItemByXY",
              value: function(VV) {
                var XV = this.state,
                  PV = XV.formattedGraphicalItems,
                  tV = XV.activeItem;
                if (PV && PV.length)
                  for (var pV = 0, fV = PV.length; pV < fV; pV++) {
                    var IV = PV[pV],
                      SV = IV.props,
                      gV = IV.item,
                      jV = void 0 !== gV.type.defaultProps ? CP(CP({}, gV.type.defaultProps), gV.props) : gV.props,
                      ZV = (0, EV.j)(gV.type);
                    if ("Bar" === ZV) {
                      var cV = (SV.data || []).find((function(XV) {
                        return (0, lV.d)(VV, XV)
                      }));
                      if (cV) return {
                        graphicalItem: IV,
                        payload: cV
                      }
                    } else if ("RadialBar" === ZV) {
                      var bV = (SV.data || []).find((function(XV) {
                        return (0, WX.e)(VV, XV)
                      }));
                      if (bV) return {
                        graphicalItem: IV,
                        payload: bV
                      }
                    } else if ((0, hX.f)(IV, tV) || (0, hX.h)(IV, tV) || (0, hX.k)(IV, tV)) {
                      var kV = (0, hX.e)({
                          graphicalItem: IV,
                          activeTooltipItem: tV,
                          itemData: jV.data
                        }),
                        LV = void 0 === jV.activeIndex ? kV : jV.activeIndex;
                      return {
                        graphicalItem: CP(CP({}, IV), {}, {
                          childIndex: LV
                        }),
                        payload: (0, hX.k)(IV, tV) ? jV.data[kV] : IV.props.data[kV]
                      }
                    }
                  }
                return null
              }
            }, {
              key: "render",
              value: function() {
                var VV = this;
                if (!(0, EV.z)(this)) return null;
                var XV, PV, pV = this.props,
                  fV = pV.children,
                  IV = pV.className,
                  SV = pV.width,
                  gV = pV.height,
                  jV = pV.style,
                  ZV = pV.compact,
                  cV = pV.title,
                  bV = pV.desc,
                  kV = bP(pV, gP),
                  LV = (0, EV.c)(kV, !1);
                if (ZV) return tV.createElement(IP.e, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, tV.createElement(eV.b, ZP({}, LV, {
                  width: SV,
                  height: gV,
                  title: cV,
                  desc: bV
                }), this.renderClipPath(), (0, EV.y)(fV, this.renderMap)));
                this.props.accessibilityLayer && (LV.tabIndex = null !== (XV = this.props.tabIndex) && void 0 !== XV ? XV : 0, LV.role = null !== (PV = this.props.role) && void 0 !== PV ? PV : "application", LV.onKeyDown = function(XV) {
                  VV.accessibilityManager.keyboardEvent(XV)
                }, LV.onFocus = function() {
                  VV.accessibilityManager.focus()
                });
                var TV = this.parseEventsOfWrapper();
                return tV.createElement(IP.e, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, tV.createElement("div", ZP({
                  className: (0, wV.d)("recharts-wrapper", IV),
                  style: CP({
                    position: "relative",
                    cursor: "default",
                    width: SV,
                    height: gV
                  }, jV)
                }, TV, {
                  ref: function(XV) {
                    VV.container = XV
                  }
                }), tV.createElement(eV.b, ZP({}, LV, {
                  width: SV,
                  height: gV,
                  title: cV,
                  desc: bV,
                  style: FP
                }), this.renderClipPath(), (0, EV.y)(fV, this.renderMap)), this.renderLegend(), this.renderTooltip()))
              }
            }], gV && kP(pV.prototype, gV), ZV && kP(pV, ZV), Object.defineProperty(pV, "prototype", {
              writable: !1
            }), pV;
            var pV, gV, ZV
          }(tV.Component);
        lP(dV, "displayName", XV), lP(dV, "defaultProps", CP({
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
        }, OV)), lP(dV, "getDerivedStateFromProps", (function(VV, XV) {
          var PV = VV.dataKey,
            tV = VV.data,
            pV = VV.children,
            IV = VV.width,
            SV = VV.height,
            gV = VV.layout,
            jV = VV.stackOffset,
            ZV = VV.margin,
            cV = XV.dataStartIndex,
            bV = XV.dataEndIndex;
          if (void 0 === XV.updateId) {
            var kV = vP(VV);
            return CP(CP(CP({}, kV), {}, {
              updateId: 0
            }, WV(CP(CP({
              props: VV
            }, kV), {}, {
              updateId: 0
            }), XV)), {}, {
              prevDataKey: PV,
              prevData: tV,
              prevWidth: IV,
              prevHeight: SV,
              prevLayout: gV,
              prevStackOffset: jV,
              prevMargin: ZV,
              prevChildren: pV
            })
          }
          if (PV !== XV.prevDataKey || tV !== XV.prevData || IV !== XV.prevWidth || SV !== XV.prevHeight || gV !== XV.prevLayout || jV !== XV.prevStackOffset || !(0, dX.d)(ZV, XV.prevMargin)) {
            var LV = vP(VV),
              TV = {
                chartX: XV.chartX,
                chartY: XV.chartY,
                isTooltipActive: XV.isTooltipActive
              },
              wV = CP(CP({}, iP(XV, tV, gV)), {}, {
                updateId: XV.updateId + 1
              }),
              nV = CP(CP(CP({}, LV), TV), wV);
            return CP(CP(CP({}, nV), WV(CP({
              props: VV
            }, nV), XV)), {}, {
              prevDataKey: PV,
              prevData: tV,
              prevWidth: IV,
              prevHeight: SV,
              prevLayout: gV,
              prevStackOffset: jV,
              prevMargin: ZV,
              prevChildren: pV
            })
          }
          if (!(0, EV.s)(pV, XV.prevChildren)) {
            var eV, sV, YV, UV, CV = (0, EV.h)(pV, MV),
              lV = CV && null !== (eV = null === (sV = CV.props) || void 0 === sV ? void 0 : sV.startIndex) && void 0 !== eV ? eV : cV,
              OV = CV && null !== (YV = null === (UV = CV.props) || void 0 === UV ? void 0 : UV.endIndex) && void 0 !== YV ? YV : bV,
              FV = lV !== cV || OV !== bV,
              KV = !fV()(tV) && !FV ? XV.updateId : XV.updateId + 1;
            return CP(CP({
              updateId: KV
            }, WV(CP(CP({
              props: VV
            }, XV), {}, {
              updateId: KV,
              dataStartIndex: lV,
              dataEndIndex: OV
            }), XV)), {}, {
              prevChildren: pV,
              dataStartIndex: lV,
              dataEndIndex: OV
            })
          }
          return null
        })), lP(dV, "renderActiveDot", (function(VV, XV, PV) {
          var pV;
          return pV = (0, tV.isValidElement)(VV) ? (0, tV.cloneElement)(VV, XV) : SV()(VV) ? VV(XV) : tV.createElement(CV.e, XV), tV.createElement(sV.b, {
            className: "recharts-active-dot",
            key: PV
          }, pV)
        }));
        var aV = (0, tV.forwardRef)((function(VV, XV) {
          return tV.createElement(dV, ZP({}, VV, {
            ref: XV
          }))
        }));
        return aV.displayName = dV.displayName, aV
      }
  },
  7727: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => tV
    });
    var tV = function(VV) {
      return null
    };
    tV.displayName = "Cell"
  },
  7689: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => WV
    });
    var tV = PV(70),
      pV = PV(6865),
      fV = PV.n(pV),
      IV = PV(6723),
      SV = PV.n(IV),
      gV = PV(6545),
      jV = PV.n(gV),
      ZV = PV(6524),
      cV = PV(7594),
      bV = PV(6880),
      kV = PV(6614),
      LV = PV(7696);

    function TV(VV) {
      return TV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, TV(VV)
    }
    var wV = ["offset"];

    function nV(VV) {
      return function(VV) {
        if (Array.isArray(VV)) return eV(VV)
      }(VV) || function(VV) {
        if ("undefined" !== typeof Symbol && null != VV[Symbol.iterator] || null != VV["@@iterator"]) return Array.from(VV)
      }(VV) || function(VV, XV) {
        if (!VV) return;
        if ("string" === typeof VV) return eV(VV, XV);
        var PV = Object.prototype.toString.call(VV).slice(8, -1);
        "Object" === PV && VV.constructor && (PV = VV.constructor.name);
        if ("Map" === PV || "Set" === PV) return Array.from(VV);
        if ("Arguments" === PV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(PV)) return eV(VV, XV)
      }(VV) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function eV(VV, XV) {
      (null == XV || XV > VV.length) && (XV = VV.length);
      for (var PV = 0, tV = new Array(XV); PV < XV; PV++) tV[PV] = VV[PV];
      return tV
    }

    function sV(VV, XV) {
      if (null == VV) return {};
      var PV, tV, pV = function(VV, XV) {
        if (null == VV) return {};
        var PV = {};
        for (var tV in VV)
          if (Object.prototype.hasOwnProperty.call(VV, tV)) {
            if (XV.indexOf(tV) >= 0) continue;
            PV[tV] = VV[tV]
          } return PV
      }(VV, XV);
      if (Object.getOwnPropertySymbols) {
        var fV = Object.getOwnPropertySymbols(VV);
        for (tV = 0; tV < fV.length; tV++) PV = fV[tV], XV.indexOf(PV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, PV) && (pV[PV] = VV[PV])
      }
      return pV
    }

    function YV(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function UV(VV) {
      for (var XV = 1; XV < arguments.length; XV++) {
        var PV = null != arguments[XV] ? arguments[XV] : {};
        XV % 2 ? YV(Object(PV), !0).forEach((function(XV) {
          CV(VV, XV, PV[XV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : YV(Object(PV)).forEach((function(XV) {
          Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
        }))
      }
      return VV
    }

    function CV(VV, XV, PV) {
      return (XV = function(VV) {
        var XV = function(VV, XV) {
          if ("object" != TV(VV) || !VV) return VV;
          var PV = VV[Symbol.toPrimitive];
          if (void 0 !== PV) {
            var tV = PV.call(VV, XV || "default");
            if ("object" != TV(tV)) return tV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === XV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == TV(XV) ? XV : XV + ""
      }(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }

    function lV() {
      return lV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var XV = 1; XV < arguments.length; XV++) {
          var PV = arguments[XV];
          for (var tV in PV) Object.prototype.hasOwnProperty.call(PV, tV) && (VV[tV] = PV[tV])
        }
        return VV
      }, lV.apply(this, arguments)
    }
    var EV = function(VV) {
        var XV = VV.value,
          PV = VV.formatter,
          tV = fV()(VV.children) ? XV : VV.children;
        return SV()(PV) ? PV(tV) : tV
      },
      OV = function(VV, XV, PV) {
        var pV, IV, SV = VV.position,
          gV = VV.viewBox,
          jV = VV.offset,
          cV = VV.className,
          bV = gV,
          TV = bV.cx,
          wV = bV.cy,
          nV = bV.innerRadius,
          eV = bV.outerRadius,
          sV = bV.startAngle,
          YV = bV.endAngle,
          UV = bV.clockWise,
          CV = (nV + eV) / 2,
          EV = function(VV, XV) {
            return (0, kV.H)(XV - VV) * Math.min(Math.abs(XV - VV), 360)
          }(sV, YV),
          OV = EV >= 0 ? 1 : -1;
        "insideStart" === SV ? (pV = sV + OV * jV, IV = UV) : "insideEnd" === SV ? (pV = YV - OV * jV, IV = !UV) : "end" === SV && (pV = YV + OV * jV, IV = UV), IV = EV <= 0 ? IV : !IV;
        var FV = (0, LV.g)(TV, wV, CV, pV),
          KV = (0, LV.g)(TV, wV, CV, pV + 359 * (IV ? 1 : -1)),
          rV = "M".concat(FV.x, ",").concat(FV.y, "\n    A").concat(CV, ",").concat(CV, ",0,1,").concat(IV ? 0 : 1, ",\n    ").concat(KV.x, ",").concat(KV.y),
          WV = fV()(VV.id) ? (0, kV.I)("recharts-radial-line-") : VV.id;
        return tV.createElement("text", lV({}, PV, {
          dominantBaseline: "central",
          className: (0, ZV.d)("recharts-radial-bar-label", cV)
        }), tV.createElement("defs", null, tV.createElement("path", {
          id: WV,
          d: rV
        })), tV.createElement("textPath", {
          xlinkHref: "#".concat(WV)
        }, XV))
      },
      FV = function(VV) {
        var XV = VV.viewBox,
          PV = VV.offset,
          tV = VV.position,
          pV = XV,
          fV = pV.cx,
          IV = pV.cy,
          SV = pV.innerRadius,
          gV = pV.outerRadius,
          jV = (pV.startAngle + pV.endAngle) / 2;
        if ("outside" === tV) {
          var ZV = (0, LV.g)(fV, IV, gV + PV, jV),
            cV = ZV.x;
          return {
            x: cV,
            y: ZV.y,
            textAnchor: cV >= fV ? "start" : "end",
            verticalAnchor: "middle"
          }
        }
        if ("center" === tV) return {
          x: fV,
          y: IV,
          textAnchor: "middle",
          verticalAnchor: "middle"
        };
        if ("centerTop" === tV) return {
          x: fV,
          y: IV,
          textAnchor: "middle",
          verticalAnchor: "start"
        };
        if ("centerBottom" === tV) return {
          x: fV,
          y: IV,
          textAnchor: "middle",
          verticalAnchor: "end"
        };
        var bV = (SV + gV) / 2,
          kV = (0, LV.g)(fV, IV, bV, jV);
        return {
          x: kV.x,
          y: kV.y,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }
      },
      KV = function(VV) {
        var XV = VV.viewBox,
          PV = VV.parentViewBox,
          tV = VV.offset,
          pV = VV.position,
          fV = XV,
          IV = fV.x,
          SV = fV.y,
          gV = fV.width,
          ZV = fV.height,
          cV = ZV >= 0 ? 1 : -1,
          bV = cV * tV,
          LV = cV > 0 ? "end" : "start",
          TV = cV > 0 ? "start" : "end",
          wV = gV >= 0 ? 1 : -1,
          nV = wV * tV,
          eV = wV > 0 ? "end" : "start",
          sV = wV > 0 ? "start" : "end";
        if ("top" === pV) return UV(UV({}, {
          x: IV + gV / 2,
          y: SV - cV * tV,
          textAnchor: "middle",
          verticalAnchor: LV
        }), PV ? {
          height: Math.max(SV - PV.y, 0),
          width: gV
        } : {});
        if ("bottom" === pV) return UV(UV({}, {
          x: IV + gV / 2,
          y: SV + ZV + bV,
          textAnchor: "middle",
          verticalAnchor: TV
        }), PV ? {
          height: Math.max(PV.y + PV.height - (SV + ZV), 0),
          width: gV
        } : {});
        if ("left" === pV) {
          var YV = {
            x: IV - nV,
            y: SV + ZV / 2,
            textAnchor: eV,
            verticalAnchor: "middle"
          };
          return UV(UV({}, YV), PV ? {
            width: Math.max(YV.x - PV.x, 0),
            height: ZV
          } : {})
        }
        if ("right" === pV) {
          var CV = {
            x: IV + gV + nV,
            y: SV + ZV / 2,
            textAnchor: sV,
            verticalAnchor: "middle"
          };
          return UV(UV({}, CV), PV ? {
            width: Math.max(PV.x + PV.width - CV.x, 0),
            height: ZV
          } : {})
        }
        var lV = PV ? {
          width: gV,
          height: ZV
        } : {};
        return "insideLeft" === pV ? UV({
          x: IV + nV,
          y: SV + ZV / 2,
          textAnchor: sV,
          verticalAnchor: "middle"
        }, lV) : "insideRight" === pV ? UV({
          x: IV + gV - nV,
          y: SV + ZV / 2,
          textAnchor: eV,
          verticalAnchor: "middle"
        }, lV) : "insideTop" === pV ? UV({
          x: IV + gV / 2,
          y: SV + bV,
          textAnchor: "middle",
          verticalAnchor: TV
        }, lV) : "insideBottom" === pV ? UV({
          x: IV + gV / 2,
          y: SV + ZV - bV,
          textAnchor: "middle",
          verticalAnchor: LV
        }, lV) : "insideTopLeft" === pV ? UV({
          x: IV + nV,
          y: SV + bV,
          textAnchor: sV,
          verticalAnchor: TV
        }, lV) : "insideTopRight" === pV ? UV({
          x: IV + gV - nV,
          y: SV + bV,
          textAnchor: eV,
          verticalAnchor: TV
        }, lV) : "insideBottomLeft" === pV ? UV({
          x: IV + nV,
          y: SV + ZV - bV,
          textAnchor: sV,
          verticalAnchor: LV
        }, lV) : "insideBottomRight" === pV ? UV({
          x: IV + gV - nV,
          y: SV + ZV - bV,
          textAnchor: eV,
          verticalAnchor: LV
        }, lV) : jV()(pV) && ((0, kV.D)(pV.x) || (0, kV.F)(pV.x)) && ((0, kV.D)(pV.y) || (0, kV.F)(pV.y)) ? UV({
          x: IV + (0, kV.p)(pV.x, gV),
          y: SV + (0, kV.p)(pV.y, ZV),
          textAnchor: "end",
          verticalAnchor: "end"
        }, lV) : UV({
          x: IV + gV / 2,
          y: SV + ZV / 2,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }, lV)
      },
      rV = function(VV) {
        return "cx" in VV && (0, kV.D)(VV.cx)
      };

    function WV(VV) {
      var XV, PV = VV.offset,
        pV = UV({
          offset: void 0 === PV ? 5 : PV
        }, sV(VV, wV)),
        IV = pV.viewBox,
        gV = pV.position,
        jV = pV.value,
        kV = pV.children,
        LV = pV.content,
        TV = pV.className,
        nV = void 0 === TV ? "" : TV,
        eV = pV.textBreakAll;
      if (!IV || fV()(jV) && fV()(kV) && !(0, tV.isValidElement)(LV) && !SV()(LV)) return null;
      if ((0, tV.isValidElement)(LV)) return (0, tV.cloneElement)(LV, pV);
      if (SV()(LV)) {
        if (XV = (0, tV.createElement)(LV, pV), (0, tV.isValidElement)(XV)) return XV
      } else XV = EV(pV);
      var YV = rV(IV),
        CV = (0, bV.c)(pV, !0);
      if (YV && ("insideStart" === gV || "insideEnd" === gV || "end" === gV)) return OV(pV, XV, CV);
      var WV = YV ? FV(pV) : KV(pV);
      return tV.createElement(cV.b, lV({
        className: (0, ZV.d)("recharts-label", nV)
      }, CV, WV, {
        breakAll: eV
      }), XV)
    }
    WV.displayName = "Label";
    var dV = function(VV) {
      var XV = VV.cx,
        PV = VV.cy,
        tV = VV.angle,
        pV = VV.startAngle,
        fV = VV.endAngle,
        IV = VV.r,
        SV = VV.radius,
        gV = VV.innerRadius,
        jV = VV.outerRadius,
        ZV = VV.x,
        cV = VV.y,
        bV = VV.top,
        LV = VV.left,
        TV = VV.width,
        wV = VV.height,
        nV = VV.clockWise,
        eV = VV.labelViewBox;
      if (eV) return eV;
      if ((0, kV.D)(TV) && (0, kV.D)(wV)) {
        if ((0, kV.D)(ZV) && (0, kV.D)(cV)) return {
          x: ZV,
          y: cV,
          width: TV,
          height: wV
        };
        if ((0, kV.D)(bV) && (0, kV.D)(LV)) return {
          x: bV,
          y: LV,
          width: TV,
          height: wV
        }
      }
      return (0, kV.D)(ZV) && (0, kV.D)(cV) ? {
        x: ZV,
        y: cV,
        width: 0,
        height: 0
      } : (0, kV.D)(XV) && (0, kV.D)(PV) ? {
        cx: XV,
        cy: PV,
        startAngle: pV || tV || 0,
        endAngle: fV || tV || 0,
        innerRadius: gV || 0,
        outerRadius: jV || SV || IV || 0,
        clockWise: nV
      } : VV.viewBox ? VV.viewBox : {}
    };
    WV.parseViewBox = dV, WV.renderCallByParent = function(VV, XV) {
      var PV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!VV || !VV.children && PV && !VV.label) return null;
      var pV = VV.children,
        fV = dV(VV),
        IV = (0, bV.g)(pV, WV).map((function(VV, PV) {
          return (0, tV.cloneElement)(VV, {
            viewBox: XV || fV,
            key: "label-".concat(PV)
          })
        }));
      if (!PV) return IV;
      var gV = function(VV, XV) {
        return VV ? !0 === VV ? tV.createElement(WV, {
          key: "label-implicit",
          viewBox: XV
        }) : (0, kV.z)(VV) ? tV.createElement(WV, {
          key: "label-implicit",
          viewBox: XV,
          value: VV
        }) : (0, tV.isValidElement)(VV) ? VV.type === WV ? (0, tV.cloneElement)(VV, {
          key: "label-implicit",
          viewBox: XV
        }) : tV.createElement(WV, {
          key: "label-implicit",
          content: VV,
          viewBox: XV
        }) : SV()(VV) ? tV.createElement(WV, {
          key: "label-implicit",
          content: VV,
          viewBox: XV
        }) : jV()(VV) ? tV.createElement(WV, lV({
          viewBox: XV
        }, VV, {
          key: "label-implicit"
        })) : null : null
      }(VV.label, XV || fV);
      return [gV].concat(nV(IV))
    }
  },
  7733: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => KV
    });
    var tV = PV(70),
      pV = PV(6865),
      fV = PV.n(pV),
      IV = PV(6545),
      SV = PV.n(IV),
      gV = PV(6723),
      jV = PV.n(gV),
      ZV = PV(7735),
      cV = PV.n(ZV),
      bV = PV(7689),
      kV = PV(7440),
      LV = PV(6880),
      TV = PV(7605);

    function wV(VV) {
      return wV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, wV(VV)
    }
    var nV = ["valueAccessor"],
      eV = ["data", "dataKey", "clockWise", "id", "textBreakAll"];

    function sV(VV) {
      return function(VV) {
        if (Array.isArray(VV)) return YV(VV)
      }(VV) || function(VV) {
        if ("undefined" !== typeof Symbol && null != VV[Symbol.iterator] || null != VV["@@iterator"]) return Array.from(VV)
      }(VV) || function(VV, XV) {
        if (!VV) return;
        if ("string" === typeof VV) return YV(VV, XV);
        var PV = Object.prototype.toString.call(VV).slice(8, -1);
        "Object" === PV && VV.constructor && (PV = VV.constructor.name);
        if ("Map" === PV || "Set" === PV) return Array.from(VV);
        if ("Arguments" === PV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(PV)) return YV(VV, XV)
      }(VV) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function YV(VV, XV) {
      (null == XV || XV > VV.length) && (XV = VV.length);
      for (var PV = 0, tV = new Array(XV); PV < XV; PV++) tV[PV] = VV[PV];
      return tV
    }

    function UV() {
      return UV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var XV = 1; XV < arguments.length; XV++) {
          var PV = arguments[XV];
          for (var tV in PV) Object.prototype.hasOwnProperty.call(PV, tV) && (VV[tV] = PV[tV])
        }
        return VV
      }, UV.apply(this, arguments)
    }

    function CV(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function lV(VV) {
      for (var XV = 1; XV < arguments.length; XV++) {
        var PV = null != arguments[XV] ? arguments[XV] : {};
        XV % 2 ? CV(Object(PV), !0).forEach((function(XV) {
          EV(VV, XV, PV[XV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : CV(Object(PV)).forEach((function(XV) {
          Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
        }))
      }
      return VV
    }

    function EV(VV, XV, PV) {
      return (XV = function(VV) {
        var XV = function(VV, XV) {
          if ("object" != wV(VV) || !VV) return VV;
          var PV = VV[Symbol.toPrimitive];
          if (void 0 !== PV) {
            var tV = PV.call(VV, XV || "default");
            if ("object" != wV(tV)) return tV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === XV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == wV(XV) ? XV : XV + ""
      }(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }

    function OV(VV, XV) {
      if (null == VV) return {};
      var PV, tV, pV = function(VV, XV) {
        if (null == VV) return {};
        var PV = {};
        for (var tV in VV)
          if (Object.prototype.hasOwnProperty.call(VV, tV)) {
            if (XV.indexOf(tV) >= 0) continue;
            PV[tV] = VV[tV]
          } return PV
      }(VV, XV);
      if (Object.getOwnPropertySymbols) {
        var fV = Object.getOwnPropertySymbols(VV);
        for (tV = 0; tV < fV.length; tV++) PV = fV[tV], XV.indexOf(PV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, PV) && (pV[PV] = VV[PV])
      }
      return pV
    }
    var FV = function(VV) {
      return Array.isArray(VV.value) ? cV()(VV.value) : VV.value
    };

    function KV(VV) {
      var XV = VV.valueAccessor,
        PV = void 0 === XV ? FV : XV,
        pV = OV(VV, nV),
        IV = pV.data,
        SV = pV.dataKey,
        gV = pV.clockWise,
        jV = pV.id,
        ZV = pV.textBreakAll,
        cV = OV(pV, eV);
      return IV && IV.length ? tV.createElement(kV.b, {
        className: "recharts-label-list"
      }, IV.map((function(VV, XV) {
        var pV = fV()(SV) ? PV(VV, XV) : (0, TV.V)(VV && VV.payload, SV),
          IV = fV()(jV) ? {} : {
            id: "".concat(jV, "-").concat(XV)
          };
        return tV.createElement(bV.d, UV({}, (0, LV.c)(VV, !0), cV, IV, {
          parentViewBox: VV.parentViewBox,
          value: pV,
          textBreakAll: ZV,
          viewBox: bV.d.parseViewBox(fV()(gV) ? VV : lV(lV({}, VV), {}, {
            clockWise: gV
          })),
          key: "label-".concat(XV),
          index: XV
        }))
      }))) : null
    }
    KV.displayName = "LabelList", KV.renderCallByParent = function(VV, XV) {
      var PV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!VV || !VV.children && PV && !VV.label) return null;
      var pV = VV.children,
        fV = (0, LV.g)(pV, KV).map((function(VV, PV) {
          return (0, tV.cloneElement)(VV, {
            data: XV,
            key: "labelList-".concat(PV)
          })
        }));
      return PV ? [function(VV, XV) {
        return VV ? !0 === VV ? tV.createElement(KV, {
          key: "labelList-implicit",
          data: XV
        }) : tV.isValidElement(VV) || jV()(VV) ? tV.createElement(KV, {
          key: "labelList-implicit",
          data: XV,
          content: VV
        }) : SV()(VV) ? tV.createElement(KV, UV({
          data: XV
        }, VV, {
          key: "labelList-implicit"
        })) : null : null
      }(VV.label, XV)].concat(sV(fV)) : fV
    }
  },
  7517: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => QV
    });
    var tV = PV(70),
      pV = PV(6723),
      fV = PV.n(pV),
      IV = PV(6524),
      SV = PV(6873),
      gV = PV(7436),
      jV = PV(7521),
      ZV = PV(6904);

    function cV(VV) {
      return cV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, cV(VV)
    }

    function bV() {
      return bV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var XV = 1; XV < arguments.length; XV++) {
          var PV = arguments[XV];
          for (var tV in PV) Object.prototype.hasOwnProperty.call(PV, tV) && (VV[tV] = PV[tV])
        }
        return VV
      }, bV.apply(this, arguments)
    }

    function kV(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function LV(VV, XV) {
      for (var PV = 0; PV < XV.length; PV++) {
        var tV = XV[PV];
        tV.enumerable = tV.enumerable || !1, tV.configurable = !0, "value" in tV && (tV.writable = !0), Object.defineProperty(VV, YV(tV.key), tV)
      }
    }

    function TV(VV, XV, PV) {
      return XV = nV(XV),
        function(VV, XV) {
          if (XV && ("object" === cV(XV) || "function" === typeof XV)) return XV;
          if (void 0 !== XV) throw new TypeError("Derived constructors may only return object or undefined");
          return function(VV) {
            if (void 0 === VV) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return VV
          }(VV)
        }(VV, wV() ? Reflect.construct(XV, PV || [], nV(VV).constructor) : XV.apply(VV, PV))
    }

    function wV() {
      try {
        var VV = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (VV) {}
      return (wV = function() {
        return !!VV
      })()
    }

    function nV(VV) {
      return nV = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(VV) {
        return VV.__proto__ || Object.getPrototypeOf(VV)
      }, nV(VV)
    }

    function eV(VV, XV) {
      return eV = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(VV, XV) {
        return VV.__proto__ = XV, VV
      }, eV(VV, XV)
    }

    function sV(VV, XV, PV) {
      return (XV = YV(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }

    function YV(VV) {
      var XV = function(VV, XV) {
        if ("object" != cV(VV) || !VV) return VV;
        var PV = VV[Symbol.toPrimitive];
        if (void 0 !== PV) {
          var tV = PV.call(VV, XV || "default");
          if ("object" != cV(tV)) return tV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === XV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == cV(XV) ? XV : XV + ""
    }
    var UV = 32,
      CV = function(VV) {
        function XV() {
          return function(VV, XV) {
            if (!(VV instanceof XV)) throw new TypeError("Cannot call a class as a function")
          }(this, XV), TV(this, XV, arguments)
        }
        return function(VV, XV) {
          if ("function" !== typeof XV && null !== XV) throw new TypeError("Super expression must either be null or a function");
          VV.prototype = Object.create(XV && XV.prototype, {
            constructor: {
              value: VV,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(VV, "prototype", {
            writable: !1
          }), XV && eV(VV, XV)
        }(XV, VV), PV = XV, pV = [{
          key: "renderIcon",
          value: function(VV) {
            var XV = this.props.inactiveColor,
              PV = 16,
              pV = UV / 6,
              fV = UV / 3,
              IV = VV.inactive ? XV : VV.color;
            if ("plainline" === VV.type) return tV.createElement("line", {
              strokeWidth: 4,
              fill: "none",
              stroke: IV,
              strokeDasharray: VV.payload.strokeDasharray,
              x1: 0,
              y1: PV,
              x2: UV,
              y2: PV,
              className: "recharts-legend-icon"
            });
            if ("line" === VV.type) return tV.createElement("path", {
              strokeWidth: 4,
              fill: "none",
              stroke: IV,
              d: "M0,".concat(PV, "h").concat(fV, "\n            A").concat(pV, ",").concat(pV, ",0,1,1,").concat(2 * fV, ",").concat(PV, "\n            H").concat(UV, "M").concat(2 * fV, ",").concat(PV, "\n            A").concat(pV, ",").concat(pV, ",0,1,1,").concat(fV, ",").concat(PV),
              className: "recharts-legend-icon"
            });
            if ("rect" === VV.type) return tV.createElement("path", {
              stroke: "none",
              fill: IV,
              d: "M0,".concat(4, "h").concat(UV, "v").concat(24, "h").concat(-32, "z"),
              className: "recharts-legend-icon"
            });
            if (tV.isValidElement(VV.legendIcon)) {
              var SV = function(VV) {
                for (var XV = 1; XV < arguments.length; XV++) {
                  var PV = null != arguments[XV] ? arguments[XV] : {};
                  XV % 2 ? kV(Object(PV), !0).forEach((function(XV) {
                    sV(VV, XV, PV[XV])
                  })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : kV(Object(PV)).forEach((function(XV) {
                    Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
                  }))
                }
                return VV
              }({}, VV);
              return delete SV.legendIcon, tV.cloneElement(VV.legendIcon, SV)
            }
            return tV.createElement(jV.b, {
              fill: IV,
              cx: PV,
              cy: PV,
              size: UV,
              sizeType: "diameter",
              type: VV.type
            })
          }
        }, {
          key: "renderItems",
          value: function() {
            var VV = this,
              XV = this.props,
              PV = XV.payload,
              pV = XV.iconSize,
              jV = XV.layout,
              cV = XV.formatter,
              kV = XV.inactiveColor,
              LV = {
                x: 0,
                y: 0,
                width: UV,
                height: UV
              },
              TV = {
                display: "horizontal" === jV ? "inline-block" : "block",
                marginRight: 10
              },
              wV = {
                display: "inline-block",
                verticalAlign: "middle",
                marginRight: 4
              };
            return PV.map((function(XV, PV) {
              var jV = XV.formatter || cV,
                nV = (0, IV.d)(sV(sV({
                  "recharts-legend-item": !0
                }, "legend-item-".concat(PV), !0), "inactive", XV.inactive));
              if ("none" === XV.type) return null;
              var eV = fV()(XV.value) ? null : XV.value;
              (0, SV.b)(!fV()(XV.value), 'The name property is also required when using a function for the dataKey of a chart\'s cartesian components. Ex: <Bar name="Name of my Data"/>');
              var YV = XV.inactive ? kV : XV.color;
              return tV.createElement("li", bV({
                className: nV,
                style: TV,
                key: "legend-item-".concat(PV)
              }, (0, ZV.n)(VV.props, XV, PV)), tV.createElement(gV.b, {
                width: pV,
                height: pV,
                viewBox: LV,
                style: wV
              }, VV.renderIcon(XV)), tV.createElement("span", {
                className: "recharts-legend-item-text",
                style: {
                  color: YV
                }
              }, jV ? jV(eV, XV, PV) : eV))
            }))
          }
        }, {
          key: "render",
          value: function() {
            var VV = this.props,
              XV = VV.payload,
              PV = VV.layout,
              pV = VV.align;
            if (!XV || !XV.length) return null;
            var fV = {
              padding: 0,
              margin: 0,
              textAlign: "horizontal" === PV ? pV : "left"
            };
            return tV.createElement("ul", {
              className: "recharts-default-legend",
              style: fV
            }, this.renderItems())
          }
        }], pV && LV(PV.prototype, pV), cV && LV(PV, cV), Object.defineProperty(PV, "prototype", {
          writable: !1
        }), PV;
        var PV, pV, cV
      }(tV.PureComponent);
    sV(CV, "displayName", "Legend"), sV(CV, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "middle",
      inactiveColor: "#ccc"
    });
    var lV = PV(6614),
      EV = PV(7466);

    function OV(VV) {
      return OV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, OV(VV)
    }
    var FV = ["ref"];

    function KV(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function rV(VV) {
      for (var XV = 1; XV < arguments.length; XV++) {
        var PV = null != arguments[XV] ? arguments[XV] : {};
        XV % 2 ? KV(Object(PV), !0).forEach((function(XV) {
          uV(VV, XV, PV[XV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : KV(Object(PV)).forEach((function(XV) {
          Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
        }))
      }
      return VV
    }

    function WV(VV, XV) {
      for (var PV = 0; PV < XV.length; PV++) {
        var tV = XV[PV];
        tV.enumerable = tV.enumerable || !1, tV.configurable = !0, "value" in tV && (tV.writable = !0), Object.defineProperty(VV, vV(tV.key), tV)
      }
    }

    function dV(VV, XV, PV) {
      return XV = iV(XV),
        function(VV, XV) {
          if (XV && ("object" === OV(XV) || "function" === typeof XV)) return XV;
          if (void 0 !== XV) throw new TypeError("Derived constructors may only return object or undefined");
          return function(VV) {
            if (void 0 === VV) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return VV
          }(VV)
        }(VV, aV() ? Reflect.construct(XV, PV || [], iV(VV).constructor) : XV.apply(VV, PV))
    }

    function aV() {
      try {
        var VV = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (VV) {}
      return (aV = function() {
        return !!VV
      })()
    }

    function iV(VV) {
      return iV = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(VV) {
        return VV.__proto__ || Object.getPrototypeOf(VV)
      }, iV(VV)
    }

    function zV(VV, XV) {
      return zV = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(VV, XV) {
        return VV.__proto__ = XV, VV
      }, zV(VV, XV)
    }

    function uV(VV, XV, PV) {
      return (XV = vV(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }

    function vV(VV) {
      var XV = function(VV, XV) {
        if ("object" != OV(VV) || !VV) return VV;
        var PV = VV[Symbol.toPrimitive];
        if (void 0 !== PV) {
          var tV = PV.call(VV, XV || "default");
          if ("object" != OV(tV)) return tV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === XV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == OV(XV) ? XV : XV + ""
    }

    function DV(VV, XV) {
      if (null == VV) return {};
      var PV, tV, pV = function(VV, XV) {
        if (null == VV) return {};
        var PV = {};
        for (var tV in VV)
          if (Object.prototype.hasOwnProperty.call(VV, tV)) {
            if (XV.indexOf(tV) >= 0) continue;
            PV[tV] = VV[tV]
          } return PV
      }(VV, XV);
      if (Object.getOwnPropertySymbols) {
        var fV = Object.getOwnPropertySymbols(VV);
        for (tV = 0; tV < fV.length; tV++) PV = fV[tV], XV.indexOf(PV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, PV) && (pV[PV] = VV[PV])
      }
      return pV
    }

    function BV(VV) {
      return VV.value
    }
    var QV = function(VV) {
      function XV() {
        var VV;
        ! function(VV, XV) {
          if (!(VV instanceof XV)) throw new TypeError("Cannot call a class as a function")
        }(this, XV);
        for (var PV = arguments.length, tV = new Array(PV), pV = 0; pV < PV; pV++) tV[pV] = arguments[pV];
        return uV(VV = dV(this, XV, [].concat(tV)), "lastBoundingBox", {
          width: -1,
          height: -1
        }), VV
      }
      return function(VV, XV) {
        if ("function" !== typeof XV && null !== XV) throw new TypeError("Super expression must either be null or a function");
        VV.prototype = Object.create(XV && XV.prototype, {
          constructor: {
            value: VV,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(VV, "prototype", {
          writable: !1
        }), XV && zV(VV, XV)
      }(XV, VV), PV = XV, fV = [{
        key: "getWithHeight",
        value: function(VV, XV) {
          var PV = rV(rV({}, this.defaultProps), VV.props).layout;
          return "vertical" === PV && (0, lV.D)(VV.props.height) ? {
            height: VV.props.height
          } : "horizontal" === PV ? {
            width: VV.props.width || XV
          } : null
        }
      }], (pV = [{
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
            var VV = this.wrapperNode.getBoundingClientRect();
            return VV.height = this.wrapperNode.offsetHeight, VV.width = this.wrapperNode.offsetWidth, VV
          }
          return null
        }
      }, {
        key: "updateBBox",
        value: function() {
          var VV = this.props.onBBoxUpdate,
            XV = this.getBBox();
          XV ? (Math.abs(XV.width - this.lastBoundingBox.width) > 1 || Math.abs(XV.height - this.lastBoundingBox.height) > 1) && (this.lastBoundingBox.width = XV.width, this.lastBoundingBox.height = XV.height, VV && VV(XV)) : -1 === this.lastBoundingBox.width && -1 === this.lastBoundingBox.height || (this.lastBoundingBox.width = -1, this.lastBoundingBox.height = -1, VV && VV(null))
        }
      }, {
        key: "getBBoxSnapshot",
        value: function() {
          return this.lastBoundingBox.width >= 0 && this.lastBoundingBox.height >= 0 ? rV({}, this.lastBoundingBox) : {
            width: 0,
            height: 0
          }
        }
      }, {
        key: "getDefaultPosition",
        value: function(VV) {
          var XV, PV, tV = this.props,
            pV = tV.layout,
            fV = tV.align,
            IV = tV.verticalAlign,
            SV = tV.margin,
            gV = tV.chartWidth,
            jV = tV.chartHeight;
          return VV && (void 0 !== VV.left && null !== VV.left || void 0 !== VV.right && null !== VV.right) || (XV = "center" === fV && "vertical" === pV ? {
            left: ((gV || 0) - this.getBBoxSnapshot().width) / 2
          } : "right" === fV ? {
            right: SV && SV.right || 0
          } : {
            left: SV && SV.left || 0
          }), VV && (void 0 !== VV.top && null !== VV.top || void 0 !== VV.bottom && null !== VV.bottom) || (PV = "middle" === IV ? {
            top: ((jV || 0) - this.getBBoxSnapshot().height) / 2
          } : "bottom" === IV ? {
            bottom: SV && SV.bottom || 0
          } : {
            top: SV && SV.top || 0
          }), rV(rV({}, XV), PV)
        }
      }, {
        key: "render",
        value: function() {
          var VV = this,
            XV = this.props,
            PV = XV.content,
            pV = XV.width,
            fV = XV.height,
            IV = XV.wrapperStyle,
            SV = XV.payloadUniqBy,
            gV = XV.payload,
            jV = rV(rV({
              position: "absolute",
              width: pV || "auto",
              height: fV || "auto"
            }, this.getDefaultPosition(IV)), IV);
          return tV.createElement("div", {
            className: "recharts-legend-wrapper",
            style: jV,
            ref: function(XV) {
              VV.wrapperNode = XV
            }
          }, function(VV, XV) {
            if (tV.isValidElement(VV)) return tV.cloneElement(VV, XV);
            if ("function" === typeof VV) return tV.createElement(VV, XV);
            XV.ref;
            var PV = DV(XV, FV);
            return tV.createElement(CV, PV)
          }(PV, rV(rV({}, this.props), {}, {
            payload: (0, EV.c)(gV, SV, BV)
          })))
        }
      }]) && WV(PV.prototype, pV), fV && WV(PV, fV), Object.defineProperty(PV, "prototype", {
        writable: !1
      }), PV;
      var PV, pV, fV
    }(tV.PureComponent);
    uV(QV, "displayName", "Legend"), uV(QV, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "bottom"
    })
  },
  6515: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => wV
    });
    var tV = PV(6524),
      pV = PV(70),
      fV = PV(6530),
      IV = PV.n(fV),
      SV = PV(6614),
      gV = PV(6873),
      jV = PV(6880);

    function ZV(VV) {
      return ZV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, ZV(VV)
    }

    function cV(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function bV(VV) {
      for (var XV = 1; XV < arguments.length; XV++) {
        var PV = null != arguments[XV] ? arguments[XV] : {};
        XV % 2 ? cV(Object(PV), !0).forEach((function(XV) {
          kV(VV, XV, PV[XV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : cV(Object(PV)).forEach((function(XV) {
          Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
        }))
      }
      return VV
    }

    function kV(VV, XV, PV) {
      return (XV = function(VV) {
        var XV = function(VV, XV) {
          if ("object" != ZV(VV) || !VV) return VV;
          var PV = VV[Symbol.toPrimitive];
          if (void 0 !== PV) {
            var tV = PV.call(VV, XV || "default");
            if ("object" != ZV(tV)) return tV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === XV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == ZV(XV) ? XV : XV + ""
      }(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }

    function LV(VV, XV) {
      return function(VV) {
        if (Array.isArray(VV)) return VV
      }(VV) || function(VV, XV) {
        var PV = null == VV ? null : "undefined" != typeof Symbol && VV[Symbol.iterator] || VV["@@iterator"];
        if (null != PV) {
          var tV, pV, fV, IV, SV = [],
            gV = !0,
            jV = !1;
          try {
            if (fV = (PV = PV.call(VV)).next, 0 === XV) {
              if (Object(PV) !== PV) return;
              gV = !1
            } else
              for (; !(gV = (tV = fV.call(PV)).done) && (SV.push(tV.value), SV.length !== XV); gV = !0);
          } catch (VV) {
            jV = !0, pV = VV
          } finally {
            try {
              if (!gV && null != PV.return && (IV = PV.return(), Object(IV) !== IV)) return
            } finally {
              if (jV) throw pV
            }
          }
          return SV
        }
      }(VV, XV) || function(VV, XV) {
        if (!VV) return;
        if ("string" === typeof VV) return TV(VV, XV);
        var PV = Object.prototype.toString.call(VV).slice(8, -1);
        "Object" === PV && VV.constructor && (PV = VV.constructor.name);
        if ("Map" === PV || "Set" === PV) return Array.from(VV);
        if ("Arguments" === PV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(PV)) return TV(VV, XV)
      }(VV, XV) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function TV(VV, XV) {
      (null == XV || XV > VV.length) && (XV = VV.length);
      for (var PV = 0, tV = new Array(XV); PV < XV; PV++) tV[PV] = VV[PV];
      return tV
    }
    var wV = (0, pV.forwardRef)((function(VV, XV) {
      var PV = VV.aspect,
        fV = VV.initialDimension,
        ZV = void 0 === fV ? {
          width: -1,
          height: -1
        } : fV,
        cV = VV.width,
        kV = void 0 === cV ? "100%" : cV,
        TV = VV.height,
        wV = void 0 === TV ? "100%" : TV,
        nV = VV.minWidth,
        eV = void 0 === nV ? 0 : nV,
        sV = VV.minHeight,
        YV = VV.maxHeight,
        UV = VV.children,
        CV = VV.debounce,
        lV = void 0 === CV ? 0 : CV,
        EV = VV.id,
        OV = VV.className,
        FV = VV.AY,
        KV = VV.style,
        rV = void 0 === KV ? {} : KV,
        WV = (0, pV.useRef)(null),
        dV = (0, pV.useRef)();
      dV.current = FV, (0, pV.useImperativeHandle)(XV, (function() {
        return Object.defineProperty(WV.current, "current", {
          get: function() {
            return console.warn("The usage of ref.current.current is deprecated and will no longer be supported."), WV.current
          },
          configurable: !0
        })
      }));
      var aV = LV((0, pV.useState)({
          containerWidth: ZV.width,
          containerHeight: ZV.height
        }), 2),
        iV = aV[0],
        zV = aV[1],
        uV = (0, pV.useCallback)((function(VV, XV) {
          zV((function(PV) {
            var tV = Math.round(VV),
              pV = Math.round(XV);
            return PV.containerWidth === tV && PV.containerHeight === pV ? PV : {
              containerWidth: tV,
              containerHeight: pV
            }
          }))
        }), []);
      (0, pV.useEffect)((function() {
        var VV = function(VV) {
          var XV, PV = VV[0].contentRect,
            tV = PV.width,
            pV = PV.height;
          uV(tV, pV), null === (XV = dV.current) || void 0 === XV || XV.call(dV, tV, pV)
        };
        lV > 0 && (VV = IV()(VV, lV, {
          trailing: !0,
          leading: !1
        }));
        var XV = new ResizeObserver(VV),
          PV = WV.current.getBoundingClientRect(),
          tV = PV.width,
          pV = PV.height;
        return uV(tV, pV), XV.observe(WV.current),
          function() {
            XV.disconnect()
          }
      }), [uV, lV]);
      var vV = (0, pV.useMemo)((function() {
        var VV = iV.containerWidth,
          XV = iV.containerHeight;
        if (VV < 0 || XV < 0) return null;
        (0, gV.b)((0, SV.F)(kV) || (0, SV.F)(wV), "The width(%s) and height(%s) are both fixed numbers,\n       maybe you don't need to use a ResponsiveContainer.", kV, wV), (0, gV.b)(!PV || PV > 0, "The aspect(%s) must be greater than zero.", PV);
        var tV = (0, SV.F)(kV) ? VV : kV,
          fV = (0, SV.F)(wV) ? XV : wV;
        PV && PV > 0 && (tV ? fV = tV / PV : fV && (tV = fV * PV), YV && fV > YV && (fV = YV)), (0, gV.b)(tV > 0 || fV > 0, "The width(%s) and height(%s) of chart should be greater than 0,\n       please check the style of container, or the props width(%s) and height(%s),\n       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the\n       height and width.", tV, fV, kV, wV, eV, sV, PV);
        var IV = !Array.isArray(UV) && (0, jV.j)(UV.type).endsWith("Chart");
        return pV.Children.map(UV, (function(VV) {
          return pV.isValidElement(VV) ? (0, pV.cloneElement)(VV, bV({
            width: tV,
            height: fV
          }, IV ? {
            style: bV({
              height: "100%",
              width: "100%",
              maxHeight: fV,
              maxWidth: tV
            }, VV.props.style)
          } : {})) : VV
        }))
      }), [PV, UV, wV, YV, sV, eV, iV, kV]);
      return pV.createElement("div", {
        id: EV ? "".concat(EV) : void 0,
        className: (0, tV.d)("recharts-responsive-container", OV),
        style: bV(bV({}, rV), {}, {
          width: kV,
          height: wV,
          minWidth: eV,
          minHeight: sV,
          maxHeight: YV
        }),
        ref: WV
      }, vV)
    }))
  },
  7594: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => oV
    });
    var tV = PV(70),
      pV = PV(6865),
      fV = PV.n(pV),
      IV = PV(6524),
      SV = PV(6614),
      gV = PV(7457),
      jV = PV(6880),
      ZV = PV(7602);

    function cV(VV) {
      return cV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, cV(VV)
    }

    function bV(VV, XV) {
      return function(VV) {
        if (Array.isArray(VV)) return VV
      }(VV) || function(VV, XV) {
        var PV = null == VV ? null : "undefined" != typeof Symbol && VV[Symbol.iterator] || VV["@@iterator"];
        if (null != PV) {
          var tV, pV, fV, IV, SV = [],
            gV = !0,
            jV = !1;
          try {
            if (fV = (PV = PV.call(VV)).next, 0 === XV) {
              if (Object(PV) !== PV) return;
              gV = !1
            } else
              for (; !(gV = (tV = fV.call(PV)).done) && (SV.push(tV.value), SV.length !== XV); gV = !0);
          } catch (VV) {
            jV = !0, pV = VV
          } finally {
            try {
              if (!gV && null != PV.return && (IV = PV.return(), Object(IV) !== IV)) return
            } finally {
              if (jV) throw pV
            }
          }
          return SV
        }
      }(VV, XV) || function(VV, XV) {
        if (!VV) return;
        if ("string" === typeof VV) return kV(VV, XV);
        var PV = Object.prototype.toString.call(VV).slice(8, -1);
        "Object" === PV && VV.constructor && (PV = VV.constructor.name);
        if ("Map" === PV || "Set" === PV) return Array.from(VV);
        if ("Arguments" === PV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(PV)) return kV(VV, XV)
      }(VV, XV) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function kV(VV, XV) {
      (null == XV || XV > VV.length) && (XV = VV.length);
      for (var PV = 0, tV = new Array(XV); PV < XV; PV++) tV[PV] = VV[PV];
      return tV
    }

    function LV(VV, XV) {
      for (var PV = 0; PV < XV.length; PV++) {
        var tV = XV[PV];
        tV.enumerable = tV.enumerable || !1, tV.configurable = !0, "value" in tV && (tV.writable = !0), Object.defineProperty(VV, TV(tV.key), tV)
      }
    }

    function TV(VV) {
      var XV = function(VV, XV) {
        if ("object" != cV(VV) || !VV) return VV;
        var PV = VV[Symbol.toPrimitive];
        if (void 0 !== PV) {
          var tV = PV.call(VV, XV || "default");
          if ("object" != cV(tV)) return tV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === XV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == cV(XV) ? XV : XV + ""
    }
    var wV = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      nV = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      eV = /^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/,
      sV = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,
      YV = {
        cm: 96 / 2.54,
        mm: 96 / 25.4,
        pt: 96 / 72,
        pc: 16,
        in: 96,
        Q: 96 / 101.6,
        px: 1
      },
      UV = Object.keys(YV),
      CV = "NaN";
    var lV = function() {
      function VV(XV, PV) {
        ! function(VV, XV) {
          if (!(VV instanceof XV)) throw new TypeError("Cannot call a class as a function")
        }(this, VV), this.num = XV, this.unit = PV, this.num = XV, this.unit = PV, Number.isNaN(XV) && (this.unit = ""), "" === PV || eV.test(PV) || (this.num = NaN, this.unit = ""), UV.includes(PV) && (this.num = function(VV, XV) {
          return VV * YV[XV]
        }(XV, PV), this.unit = "px")
      }
      return XV = VV, tV = [{
        key: "parse",
        value: function(XV) {
          var PV, tV = bV(null !== (PV = sV.exec(XV)) && void 0 !== PV ? PV : [], 3),
            pV = tV[1],
            fV = tV[2];
          return new VV(parseFloat(pV), null !== fV && void 0 !== fV ? fV : "")
        }
      }], (PV = [{
        key: "add",
        value: function(XV) {
          return this.unit !== XV.unit ? new VV(NaN, "") : new VV(this.num + XV.num, this.unit)
        }
      }, {
        key: "subtract",
        value: function(XV) {
          return this.unit !== XV.unit ? new VV(NaN, "") : new VV(this.num - XV.num, this.unit)
        }
      }, {
        key: "multiply",
        value: function(XV) {
          return "" !== this.unit && "" !== XV.unit && this.unit !== XV.unit ? new VV(NaN, "") : new VV(this.num * XV.num, this.unit || XV.unit)
        }
      }, {
        key: "divide",
        value: function(XV) {
          return "" !== this.unit && "" !== XV.unit && this.unit !== XV.unit ? new VV(NaN, "") : new VV(this.num / XV.num, this.unit || XV.unit)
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
      }]) && LV(XV.prototype, PV), tV && LV(XV, tV), Object.defineProperty(XV, "prototype", {
        writable: !1
      }), XV;
      var XV, PV, tV
    }();

    function EV(VV) {
      if (VV.includes(CV)) return CV;
      for (var XV = VV; XV.includes("*") || XV.includes("/");) {
        var PV, tV = bV(null !== (PV = wV.exec(XV)) && void 0 !== PV ? PV : [], 4),
          pV = tV[1],
          fV = tV[2],
          IV = tV[3],
          SV = lV.parse(null !== pV && void 0 !== pV ? pV : ""),
          gV = lV.parse(null !== IV && void 0 !== IV ? IV : ""),
          jV = "*" === fV ? SV.multiply(gV) : SV.divide(gV);
        if (jV.isNaN()) return CV;
        XV = XV.replace(wV, jV.toString())
      }
      for (; XV.includes("+") || /.-\d+(?:\.\d+)?/.test(XV);) {
        var ZV, cV = bV(null !== (ZV = nV.exec(XV)) && void 0 !== ZV ? ZV : [], 4),
          kV = cV[1],
          LV = cV[2],
          TV = cV[3],
          eV = lV.parse(null !== kV && void 0 !== kV ? kV : ""),
          sV = lV.parse(null !== TV && void 0 !== TV ? TV : ""),
          YV = "+" === LV ? eV.add(sV) : eV.subtract(sV);
        if (YV.isNaN()) return CV;
        XV = XV.replace(nV, YV.toString())
      }
      return XV
    }
    var OV = /\(([^()]*)\)/;

    function FV(VV) {
      var XV = VV.replace(/\s+/g, "");
      return XV = function(VV) {
        for (var XV = VV; XV.includes("(");) {
          var PV = bV(OV.exec(XV), 2)[1];
          XV = XV.replace(OV, EV(PV))
        }
        return XV
      }(XV), XV = EV(XV)
    }

    function KV(VV) {
      var XV = function(VV) {
        try {
          return FV(VV)
        } catch (XV) {
          return CV
        }
      }(VV.slice(5, -1));
      return XV === CV ? "" : XV
    }
    var rV = ["x", "y", "lineHeight", "capHeight", "scaleToFit", "textAnchor", "verticalAnchor", "fill"],
      WV = ["dx", "dy", "angle", "className", "breakAll"];

    function dV() {
      return dV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var XV = 1; XV < arguments.length; XV++) {
          var PV = arguments[XV];
          for (var tV in PV) Object.prototype.hasOwnProperty.call(PV, tV) && (VV[tV] = PV[tV])
        }
        return VV
      }, dV.apply(this, arguments)
    }

    function aV(VV, XV) {
      if (null == VV) return {};
      var PV, tV, pV = function(VV, XV) {
        if (null == VV) return {};
        var PV = {};
        for (var tV in VV)
          if (Object.prototype.hasOwnProperty.call(VV, tV)) {
            if (XV.indexOf(tV) >= 0) continue;
            PV[tV] = VV[tV]
          } return PV
      }(VV, XV);
      if (Object.getOwnPropertySymbols) {
        var fV = Object.getOwnPropertySymbols(VV);
        for (tV = 0; tV < fV.length; tV++) PV = fV[tV], XV.indexOf(PV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, PV) && (pV[PV] = VV[PV])
      }
      return pV
    }

    function iV(VV, XV) {
      return function(VV) {
        if (Array.isArray(VV)) return VV
      }(VV) || function(VV, XV) {
        var PV = null == VV ? null : "undefined" != typeof Symbol && VV[Symbol.iterator] || VV["@@iterator"];
        if (null != PV) {
          var tV, pV, fV, IV, SV = [],
            gV = !0,
            jV = !1;
          try {
            if (fV = (PV = PV.call(VV)).next, 0 === XV) {
              if (Object(PV) !== PV) return;
              gV = !1
            } else
              for (; !(gV = (tV = fV.call(PV)).done) && (SV.push(tV.value), SV.length !== XV); gV = !0);
          } catch (VV) {
            jV = !0, pV = VV
          } finally {
            try {
              if (!gV && null != PV.return && (IV = PV.return(), Object(IV) !== IV)) return
            } finally {
              if (jV) throw pV
            }
          }
          return SV
        }
      }(VV, XV) || function(VV, XV) {
        if (!VV) return;
        if ("string" === typeof VV) return zV(VV, XV);
        var PV = Object.prototype.toString.call(VV).slice(8, -1);
        "Object" === PV && VV.constructor && (PV = VV.constructor.name);
        if ("Map" === PV || "Set" === PV) return Array.from(VV);
        if ("Arguments" === PV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(PV)) return zV(VV, XV)
      }(VV, XV) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function zV(VV, XV) {
      (null == XV || XV > VV.length) && (XV = VV.length);
      for (var PV = 0, tV = new Array(XV); PV < XV; PV++) tV[PV] = VV[PV];
      return tV
    }
    var uV = /[ \f\n\r\t\v\u2028\u2029]+/,
      vV = function(VV) {
        var XV = VV.children,
          PV = VV.breakAll,
          tV = VV.style;
        try {
          var pV = [];
          return fV()(XV) || (pV = PV ? XV.toString().split("") : XV.toString().split(uV)), {
            wordsWithComputedWidth: pV.map((function(VV) {
              return {
                word: VV,
                width: (0, ZV.c)(VV, tV).width
              }
            })),
            spaceWidth: PV ? 0 : (0, ZV.c)("\xa0", tV).width
          }
        } catch (IV) {
          return null
        }
      },
      DV = function(VV) {
        return [{
          words: fV()(VV) ? [] : VV.toString().split(uV)
        }]
      },
      BV = function(VV) {
        var XV = VV.width,
          PV = VV.scaleToFit,
          tV = VV.children,
          pV = VV.style,
          fV = VV.breakAll,
          IV = VV.maxLines;
        if ((XV || PV) && !gV.c.isSsr) {
          var jV = vV({
            breakAll: fV,
            children: tV,
            style: pV
          });
          return jV ? function(VV, XV, PV, tV, pV) {
            var fV = VV.maxLines,
              IV = VV.children,
              gV = VV.style,
              jV = VV.breakAll,
              ZV = (0, SV.D)(fV),
              cV = IV,
              bV = function() {
                return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : []).reduce((function(VV, XV) {
                  var fV = XV.word,
                    IV = XV.width,
                    SV = VV[VV.length - 1];
                  if (SV && (null == tV || pV || SV.width + IV + PV < Number(tV))) SV.words.push(fV), SV.width += IV + PV;
                  else {
                    var gV = {
                      words: [fV],
                      width: IV
                    };
                    VV.push(gV)
                  }
                  return VV
                }), [])
              },
              kV = bV(XV);
            if (!ZV) return kV;
            for (var LV, TV = function(VV) {
                var XV = cV.slice(0, VV),
                  PV = vV({
                    breakAll: jV,
                    style: gV,
                    children: XV + "\u2026"
                  }).wordsWithComputedWidth,
                  pV = bV(PV),
                  IV = pV.length > fV || function(VV) {
                    return VV.reduce((function(VV, XV) {
                      return VV.width > XV.width ? VV : XV
                    }))
                  }(pV).width > Number(tV);
                return [IV, pV]
              }, wV = 0, nV = cV.length - 1, eV = 0; wV <= nV && eV <= cV.length - 1;) {
              var sV = Math.floor((wV + nV) / 2),
                YV = iV(TV(sV - 1), 2),
                UV = YV[0],
                CV = YV[1],
                lV = iV(TV(sV), 1)[0];
              if (UV || lV || (wV = sV + 1), UV && lV && (nV = sV - 1), !UV && lV) {
                LV = CV;
                break
              }
              eV++
            }
            return LV || kV
          }({
            breakAll: fV,
            children: tV,
            maxLines: IV,
            style: pV
          }, jV.wordsWithComputedWidth, jV.spaceWidth, XV, PV) : DV(tV)
        }
        return DV(tV)
      },
      QV = "#808080",
      oV = function(VV) {
        var XV = VV.x,
          PV = void 0 === XV ? 0 : XV,
          pV = VV.y,
          fV = void 0 === pV ? 0 : pV,
          gV = VV.lineHeight,
          ZV = void 0 === gV ? "1em" : gV,
          cV = VV.capHeight,
          bV = void 0 === cV ? "0.71em" : cV,
          kV = VV.scaleToFit,
          LV = void 0 !== kV && kV,
          TV = VV.textAnchor,
          wV = void 0 === TV ? "start" : TV,
          nV = VV.verticalAnchor,
          eV = void 0 === nV ? "end" : nV,
          sV = VV.fill,
          YV = void 0 === sV ? QV : sV,
          UV = aV(VV, rV),
          CV = (0, tV.useMemo)((function() {
            return BV({
              breakAll: UV.breakAll,
              children: UV.children,
              maxLines: UV.maxLines,
              scaleToFit: LV,
              style: UV.style,
              width: UV.width
            })
          }), [UV.breakAll, UV.children, UV.maxLines, LV, UV.style, UV.width]),
          lV = UV.dx,
          EV = UV.dy,
          OV = UV.angle,
          FV = UV.className,
          iV = UV.breakAll,
          zV = aV(UV, WV);
        if (!(0, SV.z)(PV) || !(0, SV.z)(fV)) return null;
        var uV, vV = PV + ((0, SV.D)(lV) ? lV : 0),
          DV = fV + ((0, SV.D)(EV) ? EV : 0);
        switch (eV) {
          case "start":
            uV = KV("calc(".concat(bV, ")"));
            break;
          case "middle":
            uV = KV("calc(".concat((CV.length - 1) / 2, " * -").concat(ZV, " + (").concat(bV, " / 2))"));
            break;
          default:
            uV = KV("calc(".concat(CV.length - 1, " * -").concat(ZV, ")"))
        }
        var oV = [];
        if (LV) {
          var hV = CV[0].width,
            qV = UV.width;
          oV.push("scale(".concat(((0, SV.D)(qV) ? qV / hV : 1) / hV, ")"))
        }
        return OV && oV.push("rotate(".concat(OV, ", ").concat(vV, ", ").concat(DV, ")")), oV.length && (zV.transform = oV.join(" ")), tV.createElement("text", dV({}, (0, jV.c)(zV, !0), {
          x: vV,
          y: DV,
          className: (0, IV.d)("recharts-text", FV),
          textAnchor: wV,
          fill: YV.includes("url") ? QV : YV
        }), CV.map((function(VV, XV) {
          var PV = VV.words.join(iV ? "" : " ");
          return tV.createElement("tspan", {
            x: vV,
            dy: 0 === XV ? uV : ZV,
            key: "".concat(PV, "-").concat(XV)
          }, PV)
        })))
      }
  },
  7448: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => xV
    });
    var tV = PV(70),
      pV = PV(6958),
      fV = PV.n(pV),
      IV = PV(6865),
      SV = PV.n(IV),
      gV = PV(6524),
      jV = PV(6614);

    function ZV(VV) {
      return ZV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, ZV(VV)
    }

    function cV() {
      return cV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var XV = 1; XV < arguments.length; XV++) {
          var PV = arguments[XV];
          for (var tV in PV) Object.prototype.hasOwnProperty.call(PV, tV) && (VV[tV] = PV[tV])
        }
        return VV
      }, cV.apply(this, arguments)
    }

    function bV(VV, XV) {
      return function(VV) {
        if (Array.isArray(VV)) return VV
      }(VV) || function(VV, XV) {
        var PV = null == VV ? null : "undefined" != typeof Symbol && VV[Symbol.iterator] || VV["@@iterator"];
        if (null != PV) {
          var tV, pV, fV, IV, SV = [],
            gV = !0,
            jV = !1;
          try {
            if (fV = (PV = PV.call(VV)).next, 0 === XV) {
              if (Object(PV) !== PV) return;
              gV = !1
            } else
              for (; !(gV = (tV = fV.call(PV)).done) && (SV.push(tV.value), SV.length !== XV); gV = !0);
          } catch (VV) {
            jV = !0, pV = VV
          } finally {
            try {
              if (!gV && null != PV.return && (IV = PV.return(), Object(IV) !== IV)) return
            } finally {
              if (jV) throw pV
            }
          }
          return SV
        }
      }(VV, XV) || function(VV, XV) {
        if (!VV) return;
        if ("string" === typeof VV) return kV(VV, XV);
        var PV = Object.prototype.toString.call(VV).slice(8, -1);
        "Object" === PV && VV.constructor && (PV = VV.constructor.name);
        if ("Map" === PV || "Set" === PV) return Array.from(VV);
        if ("Arguments" === PV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(PV)) return kV(VV, XV)
      }(VV, XV) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function kV(VV, XV) {
      (null == XV || XV > VV.length) && (XV = VV.length);
      for (var PV = 0, tV = new Array(XV); PV < XV; PV++) tV[PV] = VV[PV];
      return tV
    }

    function LV(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function TV(VV) {
      for (var XV = 1; XV < arguments.length; XV++) {
        var PV = null != arguments[XV] ? arguments[XV] : {};
        XV % 2 ? LV(Object(PV), !0).forEach((function(XV) {
          wV(VV, XV, PV[XV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : LV(Object(PV)).forEach((function(XV) {
          Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
        }))
      }
      return VV
    }

    function wV(VV, XV, PV) {
      return (XV = function(VV) {
        var XV = function(VV, XV) {
          if ("object" != ZV(VV) || !VV) return VV;
          var PV = VV[Symbol.toPrimitive];
          if (void 0 !== PV) {
            var tV = PV.call(VV, XV || "default");
            if ("object" != ZV(tV)) return tV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === XV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == ZV(XV) ? XV : XV + ""
      }(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }

    function nV(VV) {
      return Array.isArray(VV) && (0, jV.z)(VV[0]) && (0, jV.z)(VV[1]) ? VV.join(" ~ ") : VV
    }
    var eV = function(VV) {
      var XV = VV.separator,
        PV = void 0 === XV ? " : " : XV,
        pV = VV.contentStyle,
        IV = void 0 === pV ? {} : pV,
        ZV = VV.itemStyle,
        kV = void 0 === ZV ? {} : ZV,
        LV = VV.labelStyle,
        wV = void 0 === LV ? {} : LV,
        eV = VV.payload,
        sV = VV.formatter,
        YV = VV.itemSorter,
        UV = VV.wrapperClassName,
        CV = VV.labelClassName,
        lV = VV.label,
        EV = VV.labelFormatter,
        OV = VV.accessibilityLayer,
        FV = void 0 !== OV && OV,
        KV = TV({
          margin: 0,
          padding: 10,
          backgroundColor: "#fff",
          border: "1px solid #ccc",
          whiteSpace: "nowrap"
        }, IV),
        rV = TV({
          margin: 0
        }, wV),
        WV = !SV()(lV),
        dV = WV ? lV : "",
        aV = (0, gV.d)("recharts-default-tooltip", UV),
        iV = (0, gV.d)("recharts-tooltip-label", CV);
      WV && EV && void 0 !== eV && null !== eV && (dV = EV(lV, eV));
      var zV = FV ? {
        role: "status",
        "aria-live": "assertive"
      } : {};
      return tV.createElement("div", cV({
        className: aV,
        style: KV
      }, zV), tV.createElement("p", {
        className: iV,
        style: rV
      }, tV.isValidElement(dV) ? dV : "".concat(dV)), function() {
        if (eV && eV.length) {
          var VV = (YV ? fV()(eV, YV) : eV).map((function(VV, XV) {
            if ("none" === VV.type) return null;
            var pV = TV({
                display: "block",
                paddingTop: 4,
                paddingBottom: 4,
                color: VV.color || "#000"
              }, kV),
              fV = VV.formatter || sV || nV,
              IV = VV.value,
              SV = VV.name,
              gV = IV,
              ZV = SV;
            if (fV && null != gV && null != ZV) {
              var cV = fV(IV, SV, VV, XV, eV);
              if (Array.isArray(cV)) {
                var LV = bV(cV, 2);
                gV = LV[0], ZV = LV[1]
              } else gV = cV
            }
            return tV.createElement("li", {
              className: "recharts-tooltip-item",
              key: "tooltip-item-".concat(XV),
              style: pV
            }, (0, jV.z)(ZV) ? tV.createElement("span", {
              className: "recharts-tooltip-item-name"
            }, ZV) : null, (0, jV.z)(ZV) ? tV.createElement("span", {
              className: "recharts-tooltip-item-separator"
            }, PV) : null, tV.createElement("span", {
              className: "recharts-tooltip-item-value"
            }, gV), tV.createElement("span", {
              className: "recharts-tooltip-item-unit"
            }, VV.unit || ""))
          }));
          return tV.createElement("ul", {
            className: "recharts-tooltip-item-list",
            style: {
              padding: 0,
              margin: 0
            }
          }, VV)
        }
        return null
      }())
    };

    function sV(VV) {
      return sV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, sV(VV)
    }

    function YV(VV, XV, PV) {
      return (XV = function(VV) {
        var XV = function(VV, XV) {
          if ("object" != sV(VV) || !VV) return VV;
          var PV = VV[Symbol.toPrimitive];
          if (void 0 !== PV) {
            var tV = PV.call(VV, XV || "default");
            if ("object" != sV(tV)) return tV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === XV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == sV(XV) ? XV : XV + ""
      }(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }
    var UV = "recharts-tooltip-wrapper",
      CV = {
        visibility: "hidden"
      };

    function lV(VV) {
      var XV = VV.coordinate,
        PV = VV.translateX,
        tV = VV.translateY;
      return (0, gV.d)(UV, YV(YV(YV(YV({}, "".concat(UV, "-right"), (0, jV.D)(PV) && XV && (0, jV.D)(XV.x) && PV >= XV.x), "".concat(UV, "-left"), (0, jV.D)(PV) && XV && (0, jV.D)(XV.x) && PV < XV.x), "".concat(UV, "-bottom"), (0, jV.D)(tV) && XV && (0, jV.D)(XV.y) && tV >= XV.y), "".concat(UV, "-top"), (0, jV.D)(tV) && XV && (0, jV.D)(XV.y) && tV < XV.y))
    }

    function EV(VV) {
      var XV = VV.allowEscapeViewBox,
        PV = VV.coordinate,
        tV = VV.key,
        pV = VV.offsetTopLeft,
        fV = VV.position,
        IV = VV.reverseDirection,
        SV = VV.tooltipDimension,
        gV = VV.viewBox,
        ZV = VV.viewBoxDimension;
      if (fV && (0, jV.D)(fV[tV])) return fV[tV];
      var cV = PV[tV] - SV - pV,
        bV = PV[tV] + pV;
      return XV[tV] ? IV[tV] ? cV : bV : IV[tV] ? cV < gV[tV] ? Math.max(bV, gV[tV]) : Math.max(cV, gV[tV]) : bV + SV > gV[tV] + ZV ? Math.max(cV, gV[tV]) : Math.max(bV, gV[tV])
    }

    function OV(VV) {
      return OV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, OV(VV)
    }

    function FV(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function KV(VV) {
      for (var XV = 1; XV < arguments.length; XV++) {
        var PV = null != arguments[XV] ? arguments[XV] : {};
        XV % 2 ? FV(Object(PV), !0).forEach((function(XV) {
          zV(VV, XV, PV[XV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : FV(Object(PV)).forEach((function(XV) {
          Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
        }))
      }
      return VV
    }

    function rV(VV, XV) {
      for (var PV = 0; PV < XV.length; PV++) {
        var tV = XV[PV];
        tV.enumerable = tV.enumerable || !1, tV.configurable = !0, "value" in tV && (tV.writable = !0), Object.defineProperty(VV, uV(tV.key), tV)
      }
    }

    function WV(VV, XV, PV) {
      return XV = aV(XV),
        function(VV, XV) {
          if (XV && ("object" === OV(XV) || "function" === typeof XV)) return XV;
          if (void 0 !== XV) throw new TypeError("Derived constructors may only return object or undefined");
          return function(VV) {
            if (void 0 === VV) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return VV
          }(VV)
        }(VV, dV() ? Reflect.construct(XV, PV || [], aV(VV).constructor) : XV.apply(VV, PV))
    }

    function dV() {
      try {
        var VV = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (VV) {}
      return (dV = function() {
        return !!VV
      })()
    }

    function aV(VV) {
      return aV = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(VV) {
        return VV.__proto__ || Object.getPrototypeOf(VV)
      }, aV(VV)
    }

    function iV(VV, XV) {
      return iV = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(VV, XV) {
        return VV.__proto__ = XV, VV
      }, iV(VV, XV)
    }

    function zV(VV, XV, PV) {
      return (XV = uV(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }

    function uV(VV) {
      var XV = function(VV, XV) {
        if ("object" != OV(VV) || !VV) return VV;
        var PV = VV[Symbol.toPrimitive];
        if (void 0 !== PV) {
          var tV = PV.call(VV, XV || "default");
          if ("object" != OV(tV)) return tV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === XV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == OV(XV) ? XV : XV + ""
    }
    var vV = function(VV) {
        function XV() {
          var VV;
          ! function(VV, XV) {
            if (!(VV instanceof XV)) throw new TypeError("Cannot call a class as a function")
          }(this, XV);
          for (var PV = arguments.length, tV = new Array(PV), pV = 0; pV < PV; pV++) tV[pV] = arguments[pV];
          return zV(VV = WV(this, XV, [].concat(tV)), "state", {
            dismissed: !1,
            dismissedAtCoordinate: {
              x: 0,
              y: 0
            },
            lastBoundingBox: {
              width: -1,
              height: -1
            }
          }), zV(VV, "handleKeyDown", (function(XV) {
            var PV, tV, pV, fV;
            "Escape" === XV.key && VV.setState({
              dismissed: !0,
              dismissedAtCoordinate: {
                x: null !== (PV = null === (tV = VV.props.coordinate) || void 0 === tV ? void 0 : tV.x) && void 0 !== PV ? PV : 0,
                y: null !== (pV = null === (fV = VV.props.coordinate) || void 0 === fV ? void 0 : fV.y) && void 0 !== pV ? pV : 0
              }
            })
          })), VV
        }
        return function(VV, XV) {
          if ("function" !== typeof XV && null !== XV) throw new TypeError("Super expression must either be null or a function");
          VV.prototype = Object.create(XV && XV.prototype, {
            constructor: {
              value: VV,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(VV, "prototype", {
            writable: !1
          }), XV && iV(VV, XV)
        }(XV, VV), PV = XV, (pV = [{
          key: "updateBBox",
          value: function() {
            if (this.wrapperNode && this.wrapperNode.getBoundingClientRect) {
              var VV = this.wrapperNode.getBoundingClientRect();
              (Math.abs(VV.width - this.state.lastBoundingBox.width) > 1 || Math.abs(VV.height - this.state.lastBoundingBox.height) > 1) && this.setState({
                lastBoundingBox: {
                  width: VV.width,
                  height: VV.height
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
            var VV, XV;
            this.props.active && this.updateBBox(), this.state.dismissed && ((null === (VV = this.props.coordinate) || void 0 === VV ? void 0 : VV.x) === this.state.dismissedAtCoordinate.x && (null === (XV = this.props.coordinate) || void 0 === XV ? void 0 : XV.y) === this.state.dismissedAtCoordinate.y || (this.state.dismissed = !1))
          }
        }, {
          key: "render",
          value: function() {
            var VV = this,
              XV = this.props,
              PV = XV.active,
              pV = XV.allowEscapeViewBox,
              fV = XV.animationDuration,
              IV = XV.animationEasing,
              SV = XV.children,
              gV = XV.coordinate,
              jV = XV.hasPayload,
              ZV = XV.isAnimationActive,
              cV = XV.offset,
              bV = XV.position,
              kV = XV.reverseDirection,
              LV = XV.useTranslate3d,
              TV = XV.viewBox,
              wV = XV.wrapperStyle,
              nV = function(VV) {
                var XV, PV, tV = VV.allowEscapeViewBox,
                  pV = VV.coordinate,
                  fV = VV.offsetTopLeft,
                  IV = VV.position,
                  SV = VV.reverseDirection,
                  gV = VV.tooltipBox,
                  jV = VV.useTranslate3d,
                  ZV = VV.viewBox;
                return {
                  cssProperties: gV.height > 0 && gV.width > 0 && pV ? function(VV) {
                    var XV = VV.translateX,
                      PV = VV.translateY;
                    return {
                      transform: VV.useTranslate3d ? "translate3d(".concat(XV, "px, ").concat(PV, "px, 0)") : "translate(".concat(XV, "px, ").concat(PV, "px)")
                    }
                  }({
                    translateX: XV = EV({
                      allowEscapeViewBox: tV,
                      coordinate: pV,
                      key: "x",
                      offsetTopLeft: fV,
                      position: IV,
                      reverseDirection: SV,
                      tooltipDimension: gV.width,
                      viewBox: ZV,
                      viewBoxDimension: ZV.width
                    }),
                    translateY: PV = EV({
                      allowEscapeViewBox: tV,
                      coordinate: pV,
                      key: "y",
                      offsetTopLeft: fV,
                      position: IV,
                      reverseDirection: SV,
                      tooltipDimension: gV.height,
                      viewBox: ZV,
                      viewBoxDimension: ZV.height
                    }),
                    useTranslate3d: jV
                  }) : CV,
                  cssClasses: lV({
                    translateX: XV,
                    translateY: PV,
                    coordinate: pV
                  })
                }
              }({
                allowEscapeViewBox: pV,
                coordinate: gV,
                offsetTopLeft: cV,
                position: bV,
                reverseDirection: kV,
                tooltipBox: this.state.lastBoundingBox,
                useTranslate3d: LV,
                viewBox: TV
              }),
              eV = nV.cssClasses,
              sV = nV.cssProperties,
              YV = KV(KV({
                transition: ZV && PV ? "transform ".concat(fV, "ms ").concat(IV) : void 0
              }, sV), {}, {
                pointerEvents: "none",
                visibility: !this.state.dismissed && PV && jV ? "visible" : "hidden",
                position: "absolute",
                top: 0,
                left: 0
              }, wV);
            return tV.createElement("div", {
              tabIndex: -1,
              className: eV,
              style: YV,
              ref: function(XV) {
                VV.wrapperNode = XV
              }
            }, SV)
          }
        }]) && rV(PV.prototype, pV), fV && rV(PV, fV), Object.defineProperty(PV, "prototype", {
          writable: !1
        }), PV;
        var PV, pV, fV
      }(tV.PureComponent),
      DV = PV(7457),
      BV = PV(7466);

    function QV(VV) {
      return QV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, QV(VV)
    }

    function oV(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function hV(VV) {
      for (var XV = 1; XV < arguments.length; XV++) {
        var PV = null != arguments[XV] ? arguments[XV] : {};
        XV % 2 ? oV(Object(PV), !0).forEach((function(XV) {
          MV(VV, XV, PV[XV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : oV(Object(PV)).forEach((function(XV) {
          Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
        }))
      }
      return VV
    }

    function qV(VV, XV) {
      for (var PV = 0; PV < XV.length; PV++) {
        var tV = XV[PV];
        tV.enumerable = tV.enumerable || !1, tV.configurable = !0, "value" in tV && (tV.writable = !0), Object.defineProperty(VV, AV(tV.key), tV)
      }
    }

    function GV(VV, XV, PV) {
      return XV = NV(XV),
        function(VV, XV) {
          if (XV && ("object" === QV(XV) || "function" === typeof XV)) return XV;
          if (void 0 !== XV) throw new TypeError("Derived constructors may only return object or undefined");
          return function(VV) {
            if (void 0 === VV) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return VV
          }(VV)
        }(VV, JV() ? Reflect.construct(XV, PV || [], NV(VV).constructor) : XV.apply(VV, PV))
    }

    function JV() {
      try {
        var VV = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (VV) {}
      return (JV = function() {
        return !!VV
      })()
    }

    function NV(VV) {
      return NV = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(VV) {
        return VV.__proto__ || Object.getPrototypeOf(VV)
      }, NV(VV)
    }

    function RV(VV, XV) {
      return RV = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(VV, XV) {
        return VV.__proto__ = XV, VV
      }, RV(VV, XV)
    }

    function MV(VV, XV, PV) {
      return (XV = AV(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }

    function AV(VV) {
      var XV = function(VV, XV) {
        if ("object" != QV(VV) || !VV) return VV;
        var PV = VV[Symbol.toPrimitive];
        if (void 0 !== PV) {
          var tV = PV.call(VV, XV || "default");
          if ("object" != QV(tV)) return tV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === XV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == QV(XV) ? XV : XV + ""
    }

    function yV(VV) {
      return VV.dataKey
    }
    var xV = function(VV) {
      function XV() {
        return function(VV, XV) {
          if (!(VV instanceof XV)) throw new TypeError("Cannot call a class as a function")
        }(this, XV), GV(this, XV, arguments)
      }
      return function(VV, XV) {
        if ("function" !== typeof XV && null !== XV) throw new TypeError("Super expression must either be null or a function");
        VV.prototype = Object.create(XV && XV.prototype, {
          constructor: {
            value: VV,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(VV, "prototype", {
          writable: !1
        }), XV && RV(VV, XV)
      }(XV, VV), PV = XV, (pV = [{
        key: "render",
        value: function() {
          var VV = this,
            XV = this.props,
            PV = XV.active,
            pV = XV.allowEscapeViewBox,
            fV = XV.animationDuration,
            IV = XV.animationEasing,
            SV = XV.content,
            gV = XV.coordinate,
            jV = XV.filterNull,
            ZV = XV.isAnimationActive,
            cV = XV.offset,
            bV = XV.payload,
            kV = XV.payloadUniqBy,
            LV = XV.position,
            TV = XV.reverseDirection,
            wV = XV.useTranslate3d,
            nV = XV.viewBox,
            sV = XV.wrapperStyle,
            YV = null !== bV && void 0 !== bV ? bV : [];
          jV && YV.length && (YV = (0, BV.c)(bV.filter((function(XV) {
            return null != XV.value && (!0 !== XV.hide || VV.props.includeHidden)
          })), kV, yV));
          var UV = YV.length > 0;
          return tV.createElement(vV, {
            allowEscapeViewBox: pV,
            animationDuration: fV,
            animationEasing: IV,
            isAnimationActive: ZV,
            active: PV,
            coordinate: gV,
            hasPayload: UV,
            offset: cV,
            position: LV,
            reverseDirection: TV,
            useTranslate3d: wV,
            viewBox: nV,
            wrapperStyle: sV
          }, function(VV, XV) {
            return tV.isValidElement(VV) ? tV.cloneElement(VV, XV) : "function" === typeof VV ? tV.createElement(VV, XV) : tV.createElement(eV, XV)
          }(SV, hV(hV({}, this.props), {}, {
            payload: YV
          })))
        }
      }]) && qV(PV.prototype, pV), fV && qV(PV, fV), Object.defineProperty(PV, "prototype", {
        writable: !1
      }), PV;
      var PV, pV, fV
    }(tV.PureComponent);
    MV(xV, "displayName", "Tooltip"), MV(xV, "defaultProps", {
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
      isAnimationActive: !DV.c.isSsr,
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
  7440: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => jV
    });
    var tV = PV(70),
      pV = PV(6524),
      fV = PV(6880),
      IV = ["children", "className"];

    function SV() {
      return SV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var XV = 1; XV < arguments.length; XV++) {
          var PV = arguments[XV];
          for (var tV in PV) Object.prototype.hasOwnProperty.call(PV, tV) && (VV[tV] = PV[tV])
        }
        return VV
      }, SV.apply(this, arguments)
    }

    function gV(VV, XV) {
      if (null == VV) return {};
      var PV, tV, pV = function(VV, XV) {
        if (null == VV) return {};
        var PV = {};
        for (var tV in VV)
          if (Object.prototype.hasOwnProperty.call(VV, tV)) {
            if (XV.indexOf(tV) >= 0) continue;
            PV[tV] = VV[tV]
          } return PV
      }(VV, XV);
      if (Object.getOwnPropertySymbols) {
        var fV = Object.getOwnPropertySymbols(VV);
        for (tV = 0; tV < fV.length; tV++) PV = fV[tV], XV.indexOf(PV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, PV) && (pV[PV] = VV[PV])
      }
      return pV
    }
    var jV = tV.forwardRef((function(VV, XV) {
      var PV = VV.children,
        jV = VV.className,
        ZV = gV(VV, IV),
        cV = (0, pV.d)("recharts-layer", jV);
      return tV.createElement("g", SV({
        className: cV
      }, (0, fV.c)(ZV, !0), {
        ref: XV
      }), PV)
    }))
  },
  7436: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => jV
    });
    var tV = PV(70),
      pV = PV(6524),
      fV = PV(6880),
      IV = ["children", "width", "height", "viewBox", "className", "style", "title", "desc"];

    function SV() {
      return SV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var XV = 1; XV < arguments.length; XV++) {
          var PV = arguments[XV];
          for (var tV in PV) Object.prototype.hasOwnProperty.call(PV, tV) && (VV[tV] = PV[tV])
        }
        return VV
      }, SV.apply(this, arguments)
    }

    function gV(VV, XV) {
      if (null == VV) return {};
      var PV, tV, pV = function(VV, XV) {
        if (null == VV) return {};
        var PV = {};
        for (var tV in VV)
          if (Object.prototype.hasOwnProperty.call(VV, tV)) {
            if (XV.indexOf(tV) >= 0) continue;
            PV[tV] = VV[tV]
          } return PV
      }(VV, XV);
      if (Object.getOwnPropertySymbols) {
        var fV = Object.getOwnPropertySymbols(VV);
        for (tV = 0; tV < fV.length; tV++) PV = fV[tV], XV.indexOf(PV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, PV) && (pV[PV] = VV[PV])
      }
      return pV
    }

    function jV(VV) {
      var XV = VV.children,
        PV = VV.width,
        jV = VV.height,
        ZV = VV.viewBox,
        cV = VV.className,
        bV = VV.style,
        kV = VV.title,
        LV = VV.desc,
        TV = gV(VV, IV),
        wV = ZV || {
          width: PV,
          height: jV,
          x: 0,
          y: 0
        },
        nV = (0, pV.d)("recharts-surface", cV);
      return tV.createElement("svg", SV({}, (0, fV.c)(TV, !0, "svg"), {
        className: nV,
        width: PV,
        height: jV,
        style: bV,
        viewBox: "".concat(wV.x, " ").concat(wV.y, " ").concat(wV.width, " ").concat(wV.height)
      }), tV.createElement("title", null, kV), tV.createElement("desc", null, LV), XV)
    }
  },
  7780: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => sV,
      h: () => CV,
      i: () => rV,
      m: () => KV,
      q: () => YV,
      u: () => FV,
      y: () => OV,
      C: () => UV,
      D: () => EV,
      F: () => lV
    });
    var tV = PV(70),
      pV = PV(7428),
      fV = PV(7784),
      IV = PV.n(fV),
      SV = PV(7715),
      gV = PV.n(SV),
      jV = PV(6674),
      ZV = PV.n(jV)()((function(VV) {
        return {
          x: VV.left,
          y: VV.top,
          width: VV.width,
          height: VV.height
        }
      }), (function(VV) {
        return ["l", VV.left, "t", VV.top, "w", VV.width, "h", VV.height].join("")
      })),
      cV = PV(6614);
    var bV = (0, tV.createContext)(void 0),
      kV = (0, tV.createContext)(void 0),
      LV = (0, tV.createContext)(void 0),
      TV = (0, tV.createContext)({}),
      wV = (0, tV.createContext)(void 0),
      nV = (0, tV.createContext)(0),
      eV = (0, tV.createContext)(0),
      sV = function(VV) {
        var XV = VV.state,
          PV = XV.xAxisMap,
          pV = XV.yAxisMap,
          fV = XV.offset,
          IV = VV.clipPathId,
          SV = VV.children,
          gV = VV.width,
          jV = VV.height,
          cV = ZV(fV);
        return tV.createElement(bV.Provider, {
          value: PV
        }, tV.createElement(kV.Provider, {
          value: pV
        }, tV.createElement(TV.Provider, {
          value: fV
        }, tV.createElement(LV.Provider, {
          value: cV
        }, tV.createElement(wV.Provider, {
          value: IV
        }, tV.createElement(nV.Provider, {
          value: jV
        }, tV.createElement(eV.Provider, {
          value: gV
        }, SV)))))))
      },
      YV = function() {
        return (0, tV.useContext)(wV)
      };
    var UV = function(VV) {
        var XV = (0, tV.useContext)(bV);
        null == XV && (0, pV.c)(!1);
        var PV = XV[VV];
        return null == PV && (0, pV.c)(!1), PV
      },
      CV = function() {
        var VV = (0, tV.useContext)(bV);
        return (0, cV.i)(VV)
      },
      lV = function() {
        var VV = (0, tV.useContext)(kV);
        return IV()(VV, (function(VV) {
          return gV()(VV.domain, Number.isFinite)
        })) || (0, cV.i)(VV)
      },
      EV = function(VV) {
        var XV = (0, tV.useContext)(kV);
        null == XV && (0, pV.c)(!1);
        var PV = XV[VV];
        return null == PV && (0, pV.c)(!1), PV
      },
      OV = function() {
        return (0, tV.useContext)(LV)
      },
      FV = function() {
        return (0, tV.useContext)(TV)
      },
      KV = function() {
        return (0, tV.useContext)(eV)
      },
      rV = function() {
        return (0, tV.useContext)(nV)
      }
  },
  7806: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => yV
    });
    var tV = PV(70);

    function pV() {}

    function fV(VV, XV, PV) {
      VV._context.bezierCurveTo((2 * VV._x0 + VV._x1) / 3, (2 * VV._y0 + VV._y1) / 3, (VV._x0 + 2 * VV._x1) / 3, (VV._y0 + 2 * VV._y1) / 3, (VV._x0 + 4 * VV._x1 + XV) / 6, (VV._y0 + 4 * VV._y1 + PV) / 6)
    }

    function IV(VV) {
      this._context = VV
    }

    function SV(VV) {
      this._context = VV
    }

    function gV(VV) {
      this._context = VV
    }
    IV.prototype = {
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
            fV(this, this._x1, this._y1);
          case 2:
            this._context.lineTo(this._x1, this._y1)
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(VV, XV) {
        switch (VV = +VV, XV = +XV, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(VV, XV) : this._context.moveTo(VV, XV);
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
          default:
            fV(this, VV, XV)
        }
        this._x0 = this._x1, this._x1 = VV, this._y0 = this._y1, this._y1 = XV
      }
    }, SV.prototype = {
      areaStart: pV,
      areaEnd: pV,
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
      point: function(VV, XV) {
        switch (VV = +VV, XV = +XV, this._point) {
          case 0:
            this._point = 1, this._x2 = VV, this._y2 = XV;
            break;
          case 1:
            this._point = 2, this._x3 = VV, this._y3 = XV;
            break;
          case 2:
            this._point = 3, this._x4 = VV, this._y4 = XV, this._context.moveTo((this._x0 + 4 * this._x1 + VV) / 6, (this._y0 + 4 * this._y1 + XV) / 6);
            break;
          default:
            fV(this, VV, XV)
        }
        this._x0 = this._x1, this._x1 = VV, this._y0 = this._y1, this._y1 = XV
      }
    }, gV.prototype = {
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
      point: function(VV, XV) {
        switch (VV = +VV, XV = +XV, this._point) {
          case 0:
            this._point = 1;
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3;
            var PV = (this._x0 + 4 * this._x1 + VV) / 6,
              tV = (this._y0 + 4 * this._y1 + XV) / 6;
            this._line ? this._context.lineTo(PV, tV) : this._context.moveTo(PV, tV);
            break;
          case 3:
            this._point = 4;
          default:
            fV(this, VV, XV)
        }
        this._x0 = this._x1, this._x1 = VV, this._y0 = this._y1, this._y1 = XV
      }
    };
    class jV {
      constructor(VV, XV) {
        this._context = VV, this._x = XV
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
      point(VV, XV) {
        switch (VV = +VV, XV = +XV, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(VV, XV) : this._context.moveTo(VV, XV);
            break;
          case 1:
            this._point = 2;
          default:
            this._x ? this._context.bezierCurveTo(this._x0 = (this._x0 + VV) / 2, this._y0, this._x0, XV, VV, XV) : this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + XV) / 2, VV, this._y0, VV, XV)
        }
        this._x0 = VV, this._y0 = XV
      }
    }

    function ZV(VV) {
      this._context = VV
    }

    function cV(VV) {
      this._context = VV
    }

    function bV(VV) {
      return new cV(VV)
    }

    function kV(VV) {
      return VV < 0 ? -1 : 1
    }

    function LV(VV, XV, PV) {
      var tV = VV._x1 - VV._x0,
        pV = XV - VV._x1,
        fV = (VV._y1 - VV._y0) / (tV || pV < 0 && -0),
        IV = (PV - VV._y1) / (pV || tV < 0 && -0),
        SV = (fV * pV + IV * tV) / (tV + pV);
      return (kV(fV) + kV(IV)) * Math.min(Math.abs(fV), Math.abs(IV), .5 * Math.abs(SV)) || 0
    }

    function TV(VV, XV) {
      var PV = VV._x1 - VV._x0;
      return PV ? (3 * (VV._y1 - VV._y0) / PV - XV) / 2 : XV
    }

    function wV(VV, XV, PV) {
      var tV = VV._x0,
        pV = VV._y0,
        fV = VV._x1,
        IV = VV._y1,
        SV = (fV - tV) / 3;
      VV._context.bezierCurveTo(tV + SV, pV + SV * XV, fV - SV, IV - SV * PV, fV, IV)
    }

    function nV(VV) {
      this._context = VV
    }

    function eV(VV) {
      this._context = new sV(VV)
    }

    function sV(VV) {
      this._context = VV
    }

    function YV(VV) {
      this._context = VV
    }

    function UV(VV) {
      var XV, PV, tV = VV.length - 1,
        pV = new Array(tV),
        fV = new Array(tV),
        IV = new Array(tV);
      for (pV[0] = 0, fV[0] = 2, IV[0] = VV[0] + 2 * VV[1], XV = 1; XV < tV - 1; ++XV) pV[XV] = 1, fV[XV] = 4, IV[XV] = 4 * VV[XV] + 2 * VV[XV + 1];
      for (pV[tV - 1] = 2, fV[tV - 1] = 7, IV[tV - 1] = 8 * VV[tV - 1] + VV[tV], XV = 1; XV < tV; ++XV) PV = pV[XV] / fV[XV - 1], fV[XV] -= PV, IV[XV] -= PV * IV[XV - 1];
      for (pV[tV - 1] = IV[tV - 1] / fV[tV - 1], XV = tV - 2; XV >= 0; --XV) pV[XV] = (IV[XV] - pV[XV + 1]) / fV[XV];
      for (fV[tV - 1] = (VV[tV] + pV[tV - 1]) / 2, XV = 0; XV < tV - 1; ++XV) fV[XV] = 2 * VV[XV + 1] - pV[XV + 1];
      return [pV, fV]
    }

    function CV(VV, XV) {
      this._context = VV, this._t = XV
    }
    ZV.prototype = {
      areaStart: pV,
      areaEnd: pV,
      lineStart: function() {
        this._point = 0
      },
      lineEnd: function() {
        this._point && this._context.closePath()
      },
      point: function(VV, XV) {
        VV = +VV, XV = +XV, this._point ? this._context.lineTo(VV, XV) : (this._point = 1, this._context.moveTo(VV, XV))
      }
    }, cV.prototype = {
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
      point: function(VV, XV) {
        switch (VV = +VV, XV = +XV, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(VV, XV) : this._context.moveTo(VV, XV);
            break;
          case 1:
            this._point = 2;
          default:
            this._context.lineTo(VV, XV)
        }
      }
    }, nV.prototype = {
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
            wV(this, this._t0, TV(this, this._t0))
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(VV, XV) {
        var PV = NaN;
        if (XV = +XV, (VV = +VV) !== this._x1 || XV !== this._y1) {
          switch (this._point) {
            case 0:
              this._point = 1, this._line ? this._context.lineTo(VV, XV) : this._context.moveTo(VV, XV);
              break;
            case 1:
              this._point = 2;
              break;
            case 2:
              this._point = 3, wV(this, TV(this, PV = LV(this, VV, XV)), PV);
              break;
            default:
              wV(this, this._t0, PV = LV(this, VV, XV))
          }
          this._x0 = this._x1, this._x1 = VV, this._y0 = this._y1, this._y1 = XV, this._t0 = PV
        }
      }
    }, (eV.prototype = Object.create(nV.prototype)).point = function(VV, XV) {
      nV.prototype.point.call(this, XV, VV)
    }, sV.prototype = {
      moveTo: function(VV, XV) {
        this._context.moveTo(XV, VV)
      },
      closePath: function() {
        this._context.closePath()
      },
      lineTo: function(VV, XV) {
        this._context.lineTo(XV, VV)
      },
      bezierCurveTo: function(VV, XV, PV, tV, pV, fV) {
        this._context.bezierCurveTo(XV, VV, tV, PV, fV, pV)
      }
    }, YV.prototype = {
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
        var VV = this._x,
          XV = this._y,
          PV = VV.length;
        if (PV)
          if (this._line ? this._context.lineTo(VV[0], XV[0]) : this._context.moveTo(VV[0], XV[0]), 2 === PV) this._context.lineTo(VV[1], XV[1]);
          else
            for (var tV = UV(VV), pV = UV(XV), fV = 0, IV = 1; IV < PV; ++fV, ++IV) this._context.bezierCurveTo(tV[0][fV], pV[0][fV], tV[1][fV], pV[1][fV], VV[IV], XV[IV]);
        (this._line || 0 !== this._line && 1 === PV) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null
      },
      point: function(VV, XV) {
        this._x.push(+VV), this._y.push(+XV)
      }
    }, CV.prototype = {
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
      point: function(VV, XV) {
        switch (VV = +VV, XV = +XV, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(VV, XV) : this._context.moveTo(VV, XV);
            break;
          case 1:
            this._point = 2;
          default:
            if (this._t <= 0) this._context.lineTo(this._x, XV), this._context.lineTo(VV, XV);
            else {
              var PV = this._x * (1 - this._t) + VV * this._t;
              this._context.lineTo(PV, this._y), this._context.lineTo(PV, XV)
            }
        }
        this._x = VV, this._y = XV
      }
    };
    var lV = PV(7686),
      EV = PV(7566),
      OV = PV(7575);

    function FV(VV) {
      return VV[0]
    }

    function KV(VV) {
      return VV[1]
    }

    function rV(VV, XV) {
      var PV = (0, EV.d)(!0),
        tV = null,
        pV = bV,
        fV = null,
        IV = (0, OV.c)(SV);

      function SV(SV) {
        var gV, jV, ZV, cV = (SV = (0, lV.e)(SV)).length,
          bV = !1;
        for (null == tV && (fV = pV(ZV = IV())), gV = 0; gV <= cV; ++gV) !(gV < cV && PV(jV = SV[gV], gV, SV)) === bV && ((bV = !bV) ? fV.lineStart() : fV.lineEnd()), bV && fV.point(+VV(jV, gV, SV), +XV(jV, gV, SV));
        if (ZV) return fV = null, ZV + "" || null
      }
      return VV = "function" === typeof VV ? VV : void 0 === VV ? FV : (0, EV.d)(VV), XV = "function" === typeof XV ? XV : void 0 === XV ? KV : (0, EV.d)(XV), SV.x = function(XV) {
        return arguments.length ? (VV = "function" === typeof XV ? XV : (0, EV.d)(+XV), SV) : VV
      }, SV.y = function(VV) {
        return arguments.length ? (XV = "function" === typeof VV ? VV : (0, EV.d)(+VV), SV) : XV
      }, SV.defined = function(VV) {
        return arguments.length ? (PV = "function" === typeof VV ? VV : (0, EV.d)(!!VV), SV) : PV
      }, SV.curve = function(VV) {
        return arguments.length ? (pV = VV, null != tV && (fV = pV(tV)), SV) : pV
      }, SV.context = function(VV) {
        return arguments.length ? (null == VV ? tV = fV = null : fV = pV(tV = VV), SV) : tV
      }, SV
    }

    function WV(VV, XV, PV) {
      var tV = null,
        pV = (0, EV.d)(!0),
        fV = null,
        IV = bV,
        SV = null,
        gV = (0, OV.c)(jV);

      function jV(jV) {
        var ZV, cV, bV, kV, LV, TV = (jV = (0, lV.e)(jV)).length,
          wV = !1,
          nV = new Array(TV),
          eV = new Array(TV);
        for (null == fV && (SV = IV(LV = gV())), ZV = 0; ZV <= TV; ++ZV) {
          if (!(ZV < TV && pV(kV = jV[ZV], ZV, jV)) === wV)
            if (wV = !wV) cV = ZV, SV.areaStart(), SV.lineStart();
            else {
              for (SV.lineEnd(), SV.lineStart(), bV = ZV - 1; bV >= cV; --bV) SV.point(nV[bV], eV[bV]);
              SV.lineEnd(), SV.areaEnd()
            } wV && (nV[ZV] = +VV(kV, ZV, jV), eV[ZV] = +XV(kV, ZV, jV), SV.point(tV ? +tV(kV, ZV, jV) : nV[ZV], PV ? +PV(kV, ZV, jV) : eV[ZV]))
        }
        if (LV) return SV = null, LV + "" || null
      }

      function ZV() {
        return rV().defined(pV).curve(IV).context(fV)
      }
      return VV = "function" === typeof VV ? VV : void 0 === VV ? FV : (0, EV.d)(+VV), XV = "function" === typeof XV ? XV : void 0 === XV ? (0, EV.d)(0) : (0, EV.d)(+XV), PV = "function" === typeof PV ? PV : void 0 === PV ? KV : (0, EV.d)(+PV), jV.x = function(XV) {
        return arguments.length ? (VV = "function" === typeof XV ? XV : (0, EV.d)(+XV), tV = null, jV) : VV
      }, jV.x0 = function(XV) {
        return arguments.length ? (VV = "function" === typeof XV ? XV : (0, EV.d)(+XV), jV) : VV
      }, jV.x1 = function(VV) {
        return arguments.length ? (tV = null == VV ? null : "function" === typeof VV ? VV : (0, EV.d)(+VV), jV) : tV
      }, jV.y = function(VV) {
        return arguments.length ? (XV = "function" === typeof VV ? VV : (0, EV.d)(+VV), PV = null, jV) : XV
      }, jV.y0 = function(VV) {
        return arguments.length ? (XV = "function" === typeof VV ? VV : (0, EV.d)(+VV), jV) : XV
      }, jV.y1 = function(VV) {
        return arguments.length ? (PV = null == VV ? null : "function" === typeof VV ? VV : (0, EV.d)(+VV), jV) : PV
      }, jV.lineX0 = jV.lineY0 = function() {
        return ZV().x(VV).y(XV)
      }, jV.lineY1 = function() {
        return ZV().x(VV).y(PV)
      }, jV.lineX1 = function() {
        return ZV().x(tV).y(XV)
      }, jV.defined = function(VV) {
        return arguments.length ? (pV = "function" === typeof VV ? VV : (0, EV.d)(!!VV), jV) : pV
      }, jV.curve = function(VV) {
        return arguments.length ? (IV = VV, null != fV && (SV = IV(fV)), jV) : IV
      }, jV.context = function(VV) {
        return arguments.length ? (null == VV ? fV = SV = null : SV = IV(fV = VV), jV) : fV
      }, jV
    }
    var dV = PV(7530),
      aV = PV.n(dV),
      iV = PV(6723),
      zV = PV.n(iV),
      uV = PV(6524),
      vV = PV(6904),
      DV = PV(6880),
      BV = PV(6614);

    function QV(VV) {
      return QV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, QV(VV)
    }

    function oV() {
      return oV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var XV = 1; XV < arguments.length; XV++) {
          var PV = arguments[XV];
          for (var tV in PV) Object.prototype.hasOwnProperty.call(PV, tV) && (VV[tV] = PV[tV])
        }
        return VV
      }, oV.apply(this, arguments)
    }

    function hV(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function qV(VV) {
      for (var XV = 1; XV < arguments.length; XV++) {
        var PV = null != arguments[XV] ? arguments[XV] : {};
        XV % 2 ? hV(Object(PV), !0).forEach((function(XV) {
          GV(VV, XV, PV[XV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : hV(Object(PV)).forEach((function(XV) {
          Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
        }))
      }
      return VV
    }

    function GV(VV, XV, PV) {
      return (XV = function(VV) {
        var XV = function(VV, XV) {
          if ("object" != QV(VV) || !VV) return VV;
          var PV = VV[Symbol.toPrimitive];
          if (void 0 !== PV) {
            var tV = PV.call(VV, XV || "default");
            if ("object" != QV(tV)) return tV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === XV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == QV(XV) ? XV : XV + ""
      }(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }
    var JV = {
        curveBasisClosed: function(VV) {
          return new SV(VV)
        },
        curveBasisOpen: function(VV) {
          return new gV(VV)
        },
        curveBasis: function(VV) {
          return new IV(VV)
        },
        curveBumpX: function(VV) {
          return new jV(VV, !0)
        },
        curveBumpY: function(VV) {
          return new jV(VV, !1)
        },
        curveLinearClosed: function(VV) {
          return new ZV(VV)
        },
        curveLinear: bV,
        curveMonotoneX: function(VV) {
          return new nV(VV)
        },
        curveMonotoneY: function(VV) {
          return new eV(VV)
        },
        curveNatural: function(VV) {
          return new YV(VV)
        },
        curveStep: function(VV) {
          return new CV(VV, .5)
        },
        curveStepAfter: function(VV) {
          return new CV(VV, 1)
        },
        curveStepBefore: function(VV) {
          return new CV(VV, 0)
        }
      },
      NV = function(VV) {
        return VV.x === +VV.x && VV.y === +VV.y
      },
      RV = function(VV) {
        return VV.x
      },
      MV = function(VV) {
        return VV.y
      },
      AV = function(VV) {
        var XV, PV = VV.type,
          tV = void 0 === PV ? "linear" : PV,
          pV = VV.points,
          fV = void 0 === pV ? [] : pV,
          IV = VV.baseLine,
          SV = VV.layout,
          gV = VV.connectNulls,
          jV = void 0 !== gV && gV,
          ZV = function(VV, XV) {
            if (zV()(VV)) return VV;
            var PV = "curve".concat(aV()(VV));
            return "curveMonotone" !== PV && "curveBump" !== PV || !XV ? JV[PV] || bV : JV["".concat(PV).concat("vertical" === XV ? "Y" : "X")]
          }(tV, SV),
          cV = jV ? fV.filter((function(VV) {
            return NV(VV)
          })) : fV;
        if (Array.isArray(IV)) {
          var kV = jV ? IV.filter((function(VV) {
              return NV(VV)
            })) : IV,
            LV = cV.map((function(VV, XV) {
              return qV(qV({}, VV), {}, {
                base: kV[XV]
              })
            }));
          return (XV = "vertical" === SV ? WV().y(MV).x1(RV).x0((function(VV) {
            return VV.base.x
          })) : WV().x(RV).y1(MV).y0((function(VV) {
            return VV.base.y
          }))).defined(NV).curve(ZV), XV(LV)
        }
        return (XV = "vertical" === SV && (0, BV.D)(IV) ? WV().y(MV).x1(RV).x0(IV) : (0, BV.D)(IV) ? WV().x(RV).y1(MV).y0(IV) : rV().x(RV).y(MV)).defined(NV).curve(ZV), XV(cV)
      },
      yV = function(VV) {
        var XV = VV.className,
          PV = VV.points,
          pV = VV.path,
          fV = VV.pathRef;
        if ((!PV || !PV.length) && !pV) return null;
        var IV = PV && PV.length ? AV(VV) : pV;
        return tV.createElement("path", oV({}, (0, DV.c)(VV, !1), (0, vV.m)(VV), {
          className: (0, uV.d)("recharts-curve", XV),
          d: IV,
          ref: fV
        }))
      }
  },
  7579: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => gV
    });
    var tV = PV(70),
      pV = PV(6524),
      fV = PV(6904),
      IV = PV(6880);

    function SV() {
      return SV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var XV = 1; XV < arguments.length; XV++) {
          var PV = arguments[XV];
          for (var tV in PV) Object.prototype.hasOwnProperty.call(PV, tV) && (VV[tV] = PV[tV])
        }
        return VV
      }, SV.apply(this, arguments)
    }
    var gV = function(VV) {
      var XV = VV.cx,
        PV = VV.cy,
        gV = VV.r,
        jV = VV.className,
        ZV = (0, pV.d)("recharts-dot", jV);
      return XV === +XV && PV === +PV && gV === +gV ? tV.createElement("circle", SV({}, (0, IV.c)(VV, !1), (0, fV.m)(VV), {
        className: ZV,
        cx: XV,
        cy: PV,
        r: gV
      })) : null
    }
  },
  7582: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => nV,
      d: () => TV
    });
    var tV = PV(70),
      pV = PV(6524),
      fV = PV(7588),
      IV = PV(6880);

    function SV(VV) {
      return SV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, SV(VV)
    }

    function gV() {
      return gV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var XV = 1; XV < arguments.length; XV++) {
          var PV = arguments[XV];
          for (var tV in PV) Object.prototype.hasOwnProperty.call(PV, tV) && (VV[tV] = PV[tV])
        }
        return VV
      }, gV.apply(this, arguments)
    }

    function jV(VV, XV) {
      return function(VV) {
        if (Array.isArray(VV)) return VV
      }(VV) || function(VV, XV) {
        var PV = null == VV ? null : "undefined" != typeof Symbol && VV[Symbol.iterator] || VV["@@iterator"];
        if (null != PV) {
          var tV, pV, fV, IV, SV = [],
            gV = !0,
            jV = !1;
          try {
            if (fV = (PV = PV.call(VV)).next, 0 === XV) {
              if (Object(PV) !== PV) return;
              gV = !1
            } else
              for (; !(gV = (tV = fV.call(PV)).done) && (SV.push(tV.value), SV.length !== XV); gV = !0);
          } catch (VV) {
            jV = !0, pV = VV
          } finally {
            try {
              if (!gV && null != PV.return && (IV = PV.return(), Object(IV) !== IV)) return
            } finally {
              if (jV) throw pV
            }
          }
          return SV
        }
      }(VV, XV) || function(VV, XV) {
        if (!VV) return;
        if ("string" === typeof VV) return ZV(VV, XV);
        var PV = Object.prototype.toString.call(VV).slice(8, -1);
        "Object" === PV && VV.constructor && (PV = VV.constructor.name);
        if ("Map" === PV || "Set" === PV) return Array.from(VV);
        if ("Arguments" === PV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(PV)) return ZV(VV, XV)
      }(VV, XV) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ZV(VV, XV) {
      (null == XV || XV > VV.length) && (XV = VV.length);
      for (var PV = 0, tV = new Array(XV); PV < XV; PV++) tV[PV] = VV[PV];
      return tV
    }

    function cV(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function bV(VV) {
      for (var XV = 1; XV < arguments.length; XV++) {
        var PV = null != arguments[XV] ? arguments[XV] : {};
        XV % 2 ? cV(Object(PV), !0).forEach((function(XV) {
          kV(VV, XV, PV[XV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : cV(Object(PV)).forEach((function(XV) {
          Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
        }))
      }
      return VV
    }

    function kV(VV, XV, PV) {
      return (XV = function(VV) {
        var XV = function(VV, XV) {
          if ("object" != SV(VV) || !VV) return VV;
          var PV = VV[Symbol.toPrimitive];
          if (void 0 !== PV) {
            var tV = PV.call(VV, XV || "default");
            if ("object" != SV(tV)) return tV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === XV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == SV(XV) ? XV : XV + ""
      }(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }
    var LV = function(VV, XV, PV, tV, pV) {
        var fV, IV = Math.min(Math.abs(PV) / 2, Math.abs(tV) / 2),
          SV = tV >= 0 ? 1 : -1,
          gV = PV >= 0 ? 1 : -1,
          jV = tV >= 0 && PV >= 0 || tV < 0 && PV < 0 ? 1 : 0;
        if (IV > 0 && pV instanceof Array) {
          for (var ZV = [0, 0, 0, 0], cV = 0; cV < 4; cV++) ZV[cV] = pV[cV] > IV ? IV : pV[cV];
          fV = "M".concat(VV, ",").concat(XV + SV * ZV[0]), ZV[0] > 0 && (fV += "A ".concat(ZV[0], ",").concat(ZV[0], ",0,0,").concat(jV, ",").concat(VV + gV * ZV[0], ",").concat(XV)), fV += "L ".concat(VV + PV - gV * ZV[1], ",").concat(XV), ZV[1] > 0 && (fV += "A ".concat(ZV[1], ",").concat(ZV[1], ",0,0,").concat(jV, ",\n        ").concat(VV + PV, ",").concat(XV + SV * ZV[1])), fV += "L ".concat(VV + PV, ",").concat(XV + tV - SV * ZV[2]), ZV[2] > 0 && (fV += "A ".concat(ZV[2], ",").concat(ZV[2], ",0,0,").concat(jV, ",\n        ").concat(VV + PV - gV * ZV[2], ",").concat(XV + tV)), fV += "L ".concat(VV + gV * ZV[3], ",").concat(XV + tV), ZV[3] > 0 && (fV += "A ".concat(ZV[3], ",").concat(ZV[3], ",0,0,").concat(jV, ",\n        ").concat(VV, ",").concat(XV + tV - SV * ZV[3])), fV += "Z"
        } else if (IV > 0 && pV === +pV && pV > 0) {
          var bV = Math.min(IV, pV);
          fV = "M ".concat(VV, ",").concat(XV + SV * bV, "\n            A ").concat(bV, ",").concat(bV, ",0,0,").concat(jV, ",").concat(VV + gV * bV, ",").concat(XV, "\n            L ").concat(VV + PV - gV * bV, ",").concat(XV, "\n            A ").concat(bV, ",").concat(bV, ",0,0,").concat(jV, ",").concat(VV + PV, ",").concat(XV + SV * bV, "\n            L ").concat(VV + PV, ",").concat(XV + tV - SV * bV, "\n            A ").concat(bV, ",").concat(bV, ",0,0,").concat(jV, ",").concat(VV + PV - gV * bV, ",").concat(XV + tV, "\n            L ").concat(VV + gV * bV, ",").concat(XV + tV, "\n            A ").concat(bV, ",").concat(bV, ",0,0,").concat(jV, ",").concat(VV, ",").concat(XV + tV - SV * bV, " Z")
        } else fV = "M ".concat(VV, ",").concat(XV, " h ").concat(PV, " v ").concat(tV, " h ").concat(-PV, " Z");
        return fV
      },
      TV = function(VV, XV) {
        if (!VV || !XV) return !1;
        var PV = VV.x,
          tV = VV.y,
          pV = XV.x,
          fV = XV.y,
          IV = XV.width,
          SV = XV.height;
        if (Math.abs(IV) > 0 && Math.abs(SV) > 0) {
          var gV = Math.min(pV, pV + IV),
            jV = Math.max(pV, pV + IV),
            ZV = Math.min(fV, fV + SV),
            cV = Math.max(fV, fV + SV);
          return PV >= gV && PV <= jV && tV >= ZV && tV <= cV
        }
        return !1
      },
      wV = {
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
      nV = function(VV) {
        var XV = bV(bV({}, wV), VV),
          PV = (0, tV.useRef)(),
          SV = jV((0, tV.useState)(-1), 2),
          ZV = SV[0],
          cV = SV[1];
        (0, tV.useEffect)((function() {
          if (PV.current && PV.current.getTotalLength) try {
            var VV = PV.current.getTotalLength();
            VV && cV(VV)
          } catch (XV) {}
        }), []);
        var kV = XV.x,
          TV = XV.y,
          nV = XV.width,
          eV = XV.height,
          sV = XV.radius,
          YV = XV.className,
          UV = XV.animationEasing,
          CV = XV.animationDuration,
          lV = XV.animationBegin,
          EV = XV.isAnimationActive,
          OV = XV.isUpdateAnimationActive;
        if (kV !== +kV || TV !== +TV || nV !== +nV || eV !== +eV || 0 === nV || 0 === eV) return null;
        var FV = (0, pV.d)("recharts-rectangle", YV);
        return OV ? tV.createElement(fV.c, {
          canBegin: ZV > 0,
          from: {
            width: nV,
            height: eV,
            x: kV,
            y: TV
          },
          to: {
            width: nV,
            height: eV,
            x: kV,
            y: TV
          },
          duration: CV,
          animationEasing: UV,
          isActive: OV
        }, (function(VV) {
          var pV = VV.width,
            SV = VV.height,
            jV = VV.x,
            cV = VV.y;
          return tV.createElement(fV.c, {
            canBegin: ZV > 0,
            from: "0px ".concat(-1 === ZV ? 1 : ZV, "px"),
            to: "".concat(ZV, "px 0px"),
            attributeName: "strokeDasharray",
            sc: lV,
            duration: CV,
            isActive: EV,
            easing: UV
          }, tV.createElement("path", gV({}, (0, IV.c)(XV, !0), {
            className: FV,
            d: LV(jV, cV, pV, SV, sV),
            ref: PV
          })))
        })) : tV.createElement("path", gV({}, (0, IV.c)(XV, !0), {
          className: FV,
          d: LV(kV, TV, nV, eV, sV)
        }))
      }
  },
  7760: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => wV
    });
    var tV = PV(70),
      pV = PV(6524),
      fV = PV(6880),
      IV = PV(7696),
      SV = PV(6614);

    function gV(VV) {
      return gV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, gV(VV)
    }

    function jV() {
      return jV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var XV = 1; XV < arguments.length; XV++) {
          var PV = arguments[XV];
          for (var tV in PV) Object.prototype.hasOwnProperty.call(PV, tV) && (VV[tV] = PV[tV])
        }
        return VV
      }, jV.apply(this, arguments)
    }

    function ZV(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function cV(VV) {
      for (var XV = 1; XV < arguments.length; XV++) {
        var PV = null != arguments[XV] ? arguments[XV] : {};
        XV % 2 ? ZV(Object(PV), !0).forEach((function(XV) {
          bV(VV, XV, PV[XV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : ZV(Object(PV)).forEach((function(XV) {
          Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
        }))
      }
      return VV
    }

    function bV(VV, XV, PV) {
      return (XV = function(VV) {
        var XV = function(VV, XV) {
          if ("object" != gV(VV) || !VV) return VV;
          var PV = VV[Symbol.toPrimitive];
          if (void 0 !== PV) {
            var tV = PV.call(VV, XV || "default");
            if ("object" != gV(tV)) return tV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === XV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == gV(XV) ? XV : XV + ""
      }(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }
    var kV = function(VV) {
        var XV = VV.cx,
          PV = VV.cy,
          tV = VV.radius,
          pV = VV.angle,
          fV = VV.sign,
          SV = VV.isExternal,
          gV = VV.cornerRadius,
          jV = VV.cornerIsExternal,
          ZV = gV * (SV ? 1 : -1) + tV,
          cV = Math.asin(gV / ZV) / IV.d,
          bV = jV ? pV : pV + fV * cV,
          kV = jV ? pV - fV * cV : pV;
        return {
          center: (0, IV.g)(XV, PV, ZV, bV),
          circleTangency: (0, IV.g)(XV, PV, tV, bV),
          lineTangency: (0, IV.g)(XV, PV, ZV * Math.cos(cV * IV.d), kV),
          fc: cV
        }
      },
      LV = function(VV) {
        var XV = VV.cx,
          PV = VV.cy,
          tV = VV.innerRadius,
          pV = VV.outerRadius,
          fV = VV.startAngle,
          gV = function(VV, XV) {
            return (0, SV.H)(XV - VV) * Math.min(Math.abs(XV - VV), 359.999)
          }(fV, VV.endAngle),
          jV = fV + gV,
          ZV = (0, IV.g)(XV, PV, pV, fV),
          cV = (0, IV.g)(XV, PV, pV, jV),
          bV = "M ".concat(ZV.x, ",").concat(ZV.y, "\n    A ").concat(pV, ",").concat(pV, ",0,\n    ").concat(+(Math.abs(gV) > 180), ",").concat(+(fV > jV), ",\n    ").concat(cV.x, ",").concat(cV.y, "\n  ");
        if (tV > 0) {
          var kV = (0, IV.g)(XV, PV, tV, fV),
            LV = (0, IV.g)(XV, PV, tV, jV);
          bV += "L ".concat(LV.x, ",").concat(LV.y, "\n            A ").concat(tV, ",").concat(tV, ",0,\n            ").concat(+(Math.abs(gV) > 180), ",").concat(+(fV <= jV), ",\n            ").concat(kV.x, ",").concat(kV.y, " Z")
        } else bV += "L ".concat(XV, ",").concat(PV, " Z");
        return bV
      },
      TV = {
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
      wV = function(VV) {
        var XV = cV(cV({}, TV), VV),
          PV = XV.cx,
          IV = XV.cy,
          gV = XV.innerRadius,
          ZV = XV.outerRadius,
          bV = XV.cornerRadius,
          wV = XV.forceCornerRadius,
          nV = XV.cornerIsExternal,
          eV = XV.startAngle,
          sV = XV.endAngle,
          YV = XV.className;
        if (ZV < gV || eV === sV) return null;
        var UV, CV = (0, pV.d)("recharts-sector", YV),
          lV = ZV - gV,
          EV = (0, SV.p)(bV, lV, 0, !0);
        return UV = EV > 0 && Math.abs(eV - sV) < 360 ? function(VV) {
          var XV = VV.cx,
            PV = VV.cy,
            tV = VV.innerRadius,
            pV = VV.outerRadius,
            fV = VV.cornerRadius,
            IV = VV.forceCornerRadius,
            gV = VV.cornerIsExternal,
            jV = VV.startAngle,
            ZV = VV.endAngle,
            cV = (0, SV.H)(ZV - jV),
            bV = kV({
              cx: XV,
              cy: PV,
              radius: pV,
              angle: jV,
              sign: cV,
              cornerRadius: fV,
              cornerIsExternal: gV
            }),
            TV = bV.circleTangency,
            wV = bV.lineTangency,
            nV = bV.fc,
            eV = kV({
              cx: XV,
              cy: PV,
              radius: pV,
              angle: ZV,
              sign: -cV,
              cornerRadius: fV,
              cornerIsExternal: gV
            }),
            sV = eV.circleTangency,
            YV = eV.lineTangency,
            UV = eV.fc,
            CV = gV ? Math.abs(jV - ZV) : Math.abs(jV - ZV) - nV - UV;
          if (CV < 0) return IV ? "M ".concat(wV.x, ",").concat(wV.y, "\n        a").concat(fV, ",").concat(fV, ",0,0,1,").concat(2 * fV, ",0\n        a").concat(fV, ",").concat(fV, ",0,0,1,").concat(2 * -fV, ",0\n      ") : LV({
            cx: XV,
            cy: PV,
            innerRadius: tV,
            outerRadius: pV,
            startAngle: jV,
            endAngle: ZV
          });
          var lV = "M ".concat(wV.x, ",").concat(wV.y, "\n    A").concat(fV, ",").concat(fV, ",0,0,").concat(+(cV < 0), ",").concat(TV.x, ",").concat(TV.y, "\n    A").concat(pV, ",").concat(pV, ",0,").concat(+(CV > 180), ",").concat(+(cV < 0), ",").concat(sV.x, ",").concat(sV.y, "\n    A").concat(fV, ",").concat(fV, ",0,0,").concat(+(cV < 0), ",").concat(YV.x, ",").concat(YV.y, "\n  ");
          if (tV > 0) {
            var EV = kV({
                cx: XV,
                cy: PV,
                radius: tV,
                angle: jV,
                sign: cV,
                isExternal: !0,
                cornerRadius: fV,
                cornerIsExternal: gV
              }),
              OV = EV.circleTangency,
              FV = EV.lineTangency,
              KV = EV.fc,
              rV = kV({
                cx: XV,
                cy: PV,
                radius: tV,
                angle: ZV,
                sign: -cV,
                isExternal: !0,
                cornerRadius: fV,
                cornerIsExternal: gV
              }),
              WV = rV.circleTangency,
              dV = rV.lineTangency,
              aV = rV.fc,
              iV = gV ? Math.abs(jV - ZV) : Math.abs(jV - ZV) - KV - aV;
            if (iV < 0 && 0 === fV) return "".concat(lV, "L").concat(XV, ",").concat(PV, "Z");
            lV += "L".concat(dV.x, ",").concat(dV.y, "\n      A").concat(fV, ",").concat(fV, ",0,0,").concat(+(cV < 0), ",").concat(WV.x, ",").concat(WV.y, "\n      A").concat(tV, ",").concat(tV, ",0,").concat(+(iV > 180), ",").concat(+(cV > 0), ",").concat(OV.x, ",").concat(OV.y, "\n      A").concat(fV, ",").concat(fV, ",0,0,").concat(+(cV < 0), ",").concat(FV.x, ",").concat(FV.y, "Z")
          } else lV += "L".concat(XV, ",").concat(PV, "Z");
          return lV
        }({
          cx: PV,
          cy: IV,
          innerRadius: gV,
          outerRadius: ZV,
          cornerRadius: Math.min(EV, lV / 2),
          forceCornerRadius: wV,
          cornerIsExternal: nV,
          startAngle: eV,
          endAngle: sV
        }) : LV({
          cx: PV,
          cy: IV,
          innerRadius: gV,
          outerRadius: ZV,
          startAngle: eV,
          endAngle: sV
        }), tV.createElement("path", jV({}, (0, fV.c)(XV, !0), {
          className: CV,
          d: UV,
          role: "img"
        }))
      }
  },
  7521: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => qV
    });
    var tV = PV(70),
      pV = PV(7530),
      fV = PV.n(pV);
    Math.abs, Math.atan2;
    const IV = Math.cos,
      SV = (Math.max, Math.min, Math.sin),
      gV = Math.sqrt,
      jV = Math.PI,
      ZV = 2 * jV;
    const cV = {
        draw(VV, XV) {
          const PV = gV(XV / jV);
          VV.moveTo(PV, 0), VV.arc(0, 0, PV, 0, ZV)
        }
      },
      bV = {
        draw(VV, XV) {
          const PV = gV(XV / 5) / 2;
          VV.moveTo(-3 * PV, -PV), VV.lineTo(-PV, -PV), VV.lineTo(-PV, -3 * PV), VV.lineTo(PV, -3 * PV), VV.lineTo(PV, -PV), VV.lineTo(3 * PV, -PV), VV.lineTo(3 * PV, PV), VV.lineTo(PV, PV), VV.lineTo(PV, 3 * PV), VV.lineTo(-PV, 3 * PV), VV.lineTo(-PV, PV), VV.lineTo(-3 * PV, PV), VV.closePath()
        }
      },
      kV = gV(1 / 3),
      LV = 2 * kV,
      TV = {
        draw(VV, XV) {
          const PV = gV(XV / LV),
            tV = PV * kV;
          VV.moveTo(0, -PV), VV.lineTo(tV, 0), VV.lineTo(0, PV), VV.lineTo(-tV, 0), VV.closePath()
        }
      },
      wV = {
        draw(VV, XV) {
          const PV = gV(XV),
            tV = -PV / 2;
          VV.rect(tV, tV, PV, PV)
        }
      },
      nV = SV(jV / 10) / SV(7 * jV / 10),
      eV = SV(ZV / 10) * nV,
      sV = -IV(ZV / 10) * nV,
      YV = {
        draw(VV, XV) {
          const PV = gV(.8908130915292852 * XV),
            tV = eV * PV,
            pV = sV * PV;
          VV.moveTo(0, -PV), VV.lineTo(tV, pV);
          for (let fV = 1; fV < 5; ++fV) {
            const XV = ZV * fV / 5,
              gV = IV(XV),
              jV = SV(XV);
            VV.lineTo(jV * PV, -gV * PV), VV.lineTo(gV * tV - jV * pV, jV * tV + gV * pV)
          }
          VV.closePath()
        }
      },
      UV = gV(3),
      CV = {
        draw(VV, XV) {
          const PV = -gV(XV / (3 * UV));
          VV.moveTo(0, 2 * PV), VV.lineTo(-UV * PV, -PV), VV.lineTo(UV * PV, -PV), VV.closePath()
        }
      },
      lV = -.5,
      EV = gV(3) / 2,
      OV = 1 / gV(12),
      FV = 3 * (OV / 2 + 1),
      KV = {
        draw(VV, XV) {
          const PV = gV(XV / FV),
            tV = PV / 2,
            pV = PV * OV,
            fV = tV,
            IV = PV * OV + PV,
            SV = -fV,
            jV = IV;
          VV.moveTo(tV, pV), VV.lineTo(fV, IV), VV.lineTo(SV, jV), VV.lineTo(lV * tV - EV * pV, EV * tV + lV * pV), VV.lineTo(lV * fV - EV * IV, EV * fV + lV * IV), VV.lineTo(lV * SV - EV * jV, EV * SV + lV * jV), VV.lineTo(lV * tV + EV * pV, lV * pV - EV * tV), VV.lineTo(lV * fV + EV * IV, lV * IV - EV * fV), VV.lineTo(lV * SV + EV * jV, lV * jV - EV * SV), VV.closePath()
        }
      };
    var rV = PV(7566),
      WV = PV(7575);
    gV(3), gV(3);
    var dV = PV(6524),
      aV = PV(6880);

    function iV(VV) {
      return iV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, iV(VV)
    }
    var zV = ["type", "size", "sizeType"];

    function uV() {
      return uV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var XV = 1; XV < arguments.length; XV++) {
          var PV = arguments[XV];
          for (var tV in PV) Object.prototype.hasOwnProperty.call(PV, tV) && (VV[tV] = PV[tV])
        }
        return VV
      }, uV.apply(this, arguments)
    }

    function vV(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function DV(VV) {
      for (var XV = 1; XV < arguments.length; XV++) {
        var PV = null != arguments[XV] ? arguments[XV] : {};
        XV % 2 ? vV(Object(PV), !0).forEach((function(XV) {
          BV(VV, XV, PV[XV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : vV(Object(PV)).forEach((function(XV) {
          Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
        }))
      }
      return VV
    }

    function BV(VV, XV, PV) {
      return (XV = function(VV) {
        var XV = function(VV, XV) {
          if ("object" != iV(VV) || !VV) return VV;
          var PV = VV[Symbol.toPrimitive];
          if (void 0 !== PV) {
            var tV = PV.call(VV, XV || "default");
            if ("object" != iV(tV)) return tV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === XV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == iV(XV) ? XV : XV + ""
      }(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }

    function QV(VV, XV) {
      if (null == VV) return {};
      var PV, tV, pV = function(VV, XV) {
        if (null == VV) return {};
        var PV = {};
        for (var tV in VV)
          if (Object.prototype.hasOwnProperty.call(VV, tV)) {
            if (XV.indexOf(tV) >= 0) continue;
            PV[tV] = VV[tV]
          } return PV
      }(VV, XV);
      if (Object.getOwnPropertySymbols) {
        var fV = Object.getOwnPropertySymbols(VV);
        for (tV = 0; tV < fV.length; tV++) PV = fV[tV], XV.indexOf(PV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, PV) && (pV[PV] = VV[PV])
      }
      return pV
    }
    var oV = {
        symbolCircle: cV,
        symbolCross: bV,
        symbolDiamond: TV,
        symbolSquare: wV,
        symbolStar: YV,
        symbolTriangle: CV,
        symbolWye: KV
      },
      hV = Math.PI / 180,
      qV = function(VV) {
        var XV = VV.type,
          PV = void 0 === XV ? "circle" : XV,
          pV = VV.size,
          IV = void 0 === pV ? 64 : pV,
          SV = VV.sizeType,
          gV = void 0 === SV ? "area" : SV,
          jV = DV(DV({}, QV(VV, zV)), {}, {
            type: PV,
            size: IV,
            sizeType: gV
          }),
          ZV = jV.className,
          bV = jV.cx,
          kV = jV.cy,
          LV = (0, aV.c)(jV, !0);
        return bV === +bV && kV === +kV && IV === +IV ? tV.createElement("path", uV({}, LV, {
          className: (0, dV.d)("recharts-symbols", ZV),
          transform: "translate(".concat(bV, ", ").concat(kV, ")"),
          d: function() {
            var VV = function(VV) {
                var XV = "symbol".concat(fV()(VV));
                return oV[XV] || cV
              }(PV),
              XV = function(VV, XV) {
                let PV = null,
                  tV = (0, WV.c)(pV);

                function pV() {
                  let pV;
                  if (PV || (PV = pV = tV()), VV.apply(this, arguments).draw(PV, +XV.apply(this, arguments)), pV) return PV = null, pV + "" || null
                }
                return VV = "function" === typeof VV ? VV : (0, rV.d)(VV || cV), XV = "function" === typeof XV ? XV : (0, rV.d)(void 0 === XV ? 64 : +XV), pV.type = function(XV) {
                  return arguments.length ? (VV = "function" === typeof XV ? XV : (0, rV.d)(XV), pV) : VV
                }, pV.size = function(VV) {
                  return arguments.length ? (XV = "function" === typeof VV ? VV : (0, rV.d)(+VV), pV) : XV
                }, pV.context = function(VV) {
                  return arguments.length ? (PV = null == VV ? null : VV, pV) : PV
                }, pV
              }().type(VV).size(function(VV, XV, PV) {
                if ("area" === XV) return VV;
                switch (PV) {
                  case "cross":
                    return 5 * VV * VV / 9;
                  case "diamond":
                    return .5 * VV * VV / Math.sqrt(3);
                  case "square":
                    return VV * VV;
                  case "star":
                    var tV = 18 * hV;
                    return 1.25 * VV * VV * (Math.tan(tV) - Math.tan(2 * tV) * Math.pow(Math.tan(tV), 2));
                  case "triangle":
                    return Math.sqrt(3) * VV * VV / 4;
                  case "wye":
                    return (21 - 10 * Math.sqrt(3)) * VV * VV / 8;
                  default:
                    return Math.PI * VV * VV / 4
                }
              }(IV, gV, PV));
            return XV()
          }()
        })) : null
      };
    qV.registerSymbol = function(VV, XV) {
      oV["symbol".concat(fV()(VV))] = XV
    }
  },
  7742: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => BV,
      e: () => NV,
      f: () => QV,
      h: () => oV,
      k: () => hV
    });
    var tV = PV(70),
      pV = PV(6723),
      fV = PV.n(pV),
      IV = PV(7744),
      SV = PV.n(IV),
      gV = PV(7752),
      jV = PV.n(gV),
      ZV = PV(7659),
      cV = PV.n(ZV),
      bV = PV(7582),
      kV = PV(6524),
      LV = PV(7588),
      TV = PV(6880);

    function wV(VV) {
      return wV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, wV(VV)
    }

    function nV() {
      return nV = Object.assign ? Object.assign.bind() : function(VV) {
        for (var XV = 1; XV < arguments.length; XV++) {
          var PV = arguments[XV];
          for (var tV in PV) Object.prototype.hasOwnProperty.call(PV, tV) && (VV[tV] = PV[tV])
        }
        return VV
      }, nV.apply(this, arguments)
    }

    function eV(VV, XV) {
      return function(VV) {
        if (Array.isArray(VV)) return VV
      }(VV) || function(VV, XV) {
        var PV = null == VV ? null : "undefined" != typeof Symbol && VV[Symbol.iterator] || VV["@@iterator"];
        if (null != PV) {
          var tV, pV, fV, IV, SV = [],
            gV = !0,
            jV = !1;
          try {
            if (fV = (PV = PV.call(VV)).next, 0 === XV) {
              if (Object(PV) !== PV) return;
              gV = !1
            } else
              for (; !(gV = (tV = fV.call(PV)).done) && (SV.push(tV.value), SV.length !== XV); gV = !0);
          } catch (VV) {
            jV = !0, pV = VV
          } finally {
            try {
              if (!gV && null != PV.return && (IV = PV.return(), Object(IV) !== IV)) return
            } finally {
              if (jV) throw pV
            }
          }
          return SV
        }
      }(VV, XV) || function(VV, XV) {
        if (!VV) return;
        if ("string" === typeof VV) return sV(VV, XV);
        var PV = Object.prototype.toString.call(VV).slice(8, -1);
        "Object" === PV && VV.constructor && (PV = VV.constructor.name);
        if ("Map" === PV || "Set" === PV) return Array.from(VV);
        if ("Arguments" === PV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(PV)) return sV(VV, XV)
      }(VV, XV) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function sV(VV, XV) {
      (null == XV || XV > VV.length) && (XV = VV.length);
      for (var PV = 0, tV = new Array(XV); PV < XV; PV++) tV[PV] = VV[PV];
      return tV
    }

    function YV(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function UV(VV) {
      for (var XV = 1; XV < arguments.length; XV++) {
        var PV = null != arguments[XV] ? arguments[XV] : {};
        XV % 2 ? YV(Object(PV), !0).forEach((function(XV) {
          CV(VV, XV, PV[XV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : YV(Object(PV)).forEach((function(XV) {
          Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
        }))
      }
      return VV
    }

    function CV(VV, XV, PV) {
      return (XV = function(VV) {
        var XV = function(VV, XV) {
          if ("object" != wV(VV) || !VV) return VV;
          var PV = VV[Symbol.toPrimitive];
          if (void 0 !== PV) {
            var tV = PV.call(VV, XV || "default");
            if ("object" != wV(tV)) return tV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === XV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == wV(XV) ? XV : XV + ""
      }(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }
    var lV = function(VV, XV, PV, tV, pV) {
        var fV, IV = PV - tV;
        return fV = "M ".concat(VV, ",").concat(XV), fV += "L ".concat(VV + PV, ",").concat(XV), fV += "L ".concat(VV + PV - IV / 2, ",").concat(XV + pV), fV += "L ".concat(VV + PV - IV / 2 - tV, ",").concat(XV + pV), fV += "L ".concat(VV, ",").concat(XV, " Z")
      },
      EV = {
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
      OV = function(VV) {
        var XV = UV(UV({}, EV), VV),
          PV = (0, tV.useRef)(),
          pV = eV((0, tV.useState)(-1), 2),
          fV = pV[0],
          IV = pV[1];
        (0, tV.useEffect)((function() {
          if (PV.current && PV.current.getTotalLength) try {
            var VV = PV.current.getTotalLength();
            VV && IV(VV)
          } catch (XV) {}
        }), []);
        var SV = XV.x,
          gV = XV.y,
          jV = XV.upperWidth,
          ZV = XV.lowerWidth,
          cV = XV.height,
          bV = XV.className,
          wV = XV.animationEasing,
          sV = XV.animationDuration,
          YV = XV.animationBegin,
          CV = XV.isUpdateAnimationActive;
        if (SV !== +SV || gV !== +gV || jV !== +jV || ZV !== +ZV || cV !== +cV || 0 === jV && 0 === ZV || 0 === cV) return null;
        var OV = (0, kV.d)("recharts-trapezoid", bV);
        return CV ? tV.createElement(LV.c, {
          canBegin: fV > 0,
          from: {
            upperWidth: 0,
            lowerWidth: 0,
            height: cV,
            x: SV,
            y: gV
          },
          to: {
            upperWidth: jV,
            lowerWidth: ZV,
            height: cV,
            x: SV,
            y: gV
          },
          duration: sV,
          animationEasing: wV,
          isActive: CV
        }, (function(VV) {
          var pV = VV.upperWidth,
            IV = VV.lowerWidth,
            SV = VV.height,
            gV = VV.x,
            jV = VV.y;
          return tV.createElement(LV.c, {
            canBegin: fV > 0,
            from: "0px ".concat(-1 === fV ? 1 : fV, "px"),
            to: "".concat(fV, "px 0px"),
            attributeName: "strokeDasharray",
            sc: YV,
            duration: sV,
            easing: wV
          }, tV.createElement("path", nV({}, (0, TV.c)(XV, !0), {
            className: OV,
            d: lV(gV, jV, pV, IV, SV),
            ref: PV
          })))
        })) : tV.createElement("g", null, tV.createElement("path", nV({}, (0, TV.c)(XV, !0), {
          className: OV,
          d: lV(SV, gV, jV, ZV, cV)
        })))
      },
      FV = PV(7760),
      KV = PV(7440),
      rV = PV(7521),
      WV = ["option", "shapeType", "propTransformer", "activeClassName", "isActive"];

    function dV(VV) {
      return dV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, dV(VV)
    }

    function aV(VV, XV) {
      if (null == VV) return {};
      var PV, tV, pV = function(VV, XV) {
        if (null == VV) return {};
        var PV = {};
        for (var tV in VV)
          if (Object.prototype.hasOwnProperty.call(VV, tV)) {
            if (XV.indexOf(tV) >= 0) continue;
            PV[tV] = VV[tV]
          } return PV
      }(VV, XV);
      if (Object.getOwnPropertySymbols) {
        var fV = Object.getOwnPropertySymbols(VV);
        for (tV = 0; tV < fV.length; tV++) PV = fV[tV], XV.indexOf(PV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, PV) && (pV[PV] = VV[PV])
      }
      return pV
    }

    function iV(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function zV(VV) {
      for (var XV = 1; XV < arguments.length; XV++) {
        var PV = null != arguments[XV] ? arguments[XV] : {};
        XV % 2 ? iV(Object(PV), !0).forEach((function(XV) {
          uV(VV, XV, PV[XV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : iV(Object(PV)).forEach((function(XV) {
          Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
        }))
      }
      return VV
    }

    function uV(VV, XV, PV) {
      return (XV = function(VV) {
        var XV = function(VV, XV) {
          if ("object" != dV(VV) || !VV) return VV;
          var PV = VV[Symbol.toPrimitive];
          if (void 0 !== PV) {
            var tV = PV.call(VV, XV || "default");
            if ("object" != dV(tV)) return tV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === XV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == dV(XV) ? XV : XV + ""
      }(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }

    function vV(VV, XV) {
      return zV(zV({}, XV), VV)
    }

    function DV(VV) {
      var XV = VV.shapeType,
        PV = VV.elementProps;
      switch (XV) {
        case "rectangle":
          return tV.createElement(bV.c, PV);
        case "trapezoid":
          return tV.createElement(OV, PV);
        case "sector":
          return tV.createElement(FV.e, PV);
        case "symbols":
          if (function(VV) {
              return "symbols" === VV
            }(XV)) return tV.createElement(rV.b, PV);
          break;
        default:
          return null
      }
    }

    function BV(VV) {
      var XV, PV = VV.option,
        pV = VV.shapeType,
        IV = VV.propTransformer,
        gV = void 0 === IV ? vV : IV,
        ZV = VV.activeClassName,
        cV = void 0 === ZV ? "recharts-active-shape" : ZV,
        bV = VV.isActive,
        kV = aV(VV, WV);
      if ((0, tV.isValidElement)(PV)) XV = (0, tV.cloneElement)(PV, zV(zV({}, kV), function(VV) {
        return (0, tV.isValidElement)(VV) ? VV.props : VV
      }(PV)));
      else if (fV()(PV)) XV = PV(kV);
      else if (SV()(PV) && !jV()(PV)) {
        var LV = gV(PV, kV);
        XV = tV.createElement(DV, {
          shapeType: pV,
          elementProps: LV
        })
      } else {
        var TV = kV;
        XV = tV.createElement(DV, {
          shapeType: pV,
          elementProps: TV
        })
      }
      return bV ? tV.createElement(KV.b, {
        className: cV
      }, XV) : XV
    }

    function QV(VV, XV) {
      return null != XV && "trapezoids" in VV.props
    }

    function oV(VV, XV) {
      return null != XV && "sectors" in VV.props
    }

    function hV(VV, XV) {
      return null != XV && "points" in VV.props
    }

    function qV(VV, XV) {
      var PV, tV, pV = VV.x === (null === XV || void 0 === XV || null === (PV = XV.labelViewBox) || void 0 === PV ? void 0 : PV.x) || VV.x === XV.x,
        fV = VV.y === (null === XV || void 0 === XV || null === (tV = XV.labelViewBox) || void 0 === tV ? void 0 : tV.y) || VV.y === XV.y;
      return pV && fV
    }

    function GV(VV, XV) {
      var PV = VV.endAngle === XV.endAngle,
        tV = VV.startAngle === XV.startAngle;
      return PV && tV
    }

    function JV(VV, XV) {
      var PV = VV.x === XV.x,
        tV = VV.y === XV.y,
        pV = VV.z === XV.z;
      return PV && tV && pV
    }

    function NV(VV) {
      var XV = VV.activeTooltipItem,
        PV = VV.graphicalItem,
        tV = VV.itemData,
        pV = function(VV, XV) {
          var PV;
          return QV(VV, XV) ? PV = "trapezoids" : oV(VV, XV) ? PV = "sectors" : hV(VV, XV) && (PV = "points"), PV
        }(PV, XV),
        fV = function(VV, XV) {
          var PV, tV;
          return QV(VV, XV) ? null === (PV = XV.tooltipPayload) || void 0 === PV || null === (PV = PV[0]) || void 0 === PV || null === (PV = PV.payload) || void 0 === PV ? void 0 : PV.payload : oV(VV, XV) ? null === (tV = XV.tooltipPayload) || void 0 === tV || null === (tV = tV[0]) || void 0 === tV || null === (tV = tV.payload) || void 0 === tV ? void 0 : tV.payload : hV(VV, XV) ? XV.payload : {}
        }(PV, XV),
        IV = tV.filter((function(VV, tV) {
          var IV = cV()(fV, VV),
            SV = PV.props[pV].filter((function(VV) {
              var tV = function(VV, XV) {
                var PV;
                return QV(VV, XV) ? PV = qV : oV(VV, XV) ? PV = GV : hV(VV, XV) && (PV = JV), PV
              }(PV, XV);
              return tV(VV, XV)
            })),
            gV = PV.props[pV].indexOf(SV[SV.length - 1]);
          return IV && tV === gV
        }));
      return tV.indexOf(IV[IV.length - 1])
    }
  },
  7704: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => UV,
      h: () => nV,
      k: () => CV,
      o: () => sV,
      p: () => eV
    });
    var tV = PV(7706),
      pV = PV.n(tV),
      fV = PV(7715),
      IV = PV.n(fV),
      SV = PV(7605),
      gV = PV(6880),
      jV = PV(6614),
      ZV = PV(7722);

    function cV(VV) {
      return cV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, cV(VV)
    }

    function bV(VV, XV) {
      for (var PV = 0; PV < XV.length; PV++) {
        var tV = XV[PV];
        tV.enumerable = tV.enumerable || !1, tV.configurable = !0, "value" in tV && (tV.writable = !0), Object.defineProperty(VV, wV(tV.key), tV)
      }
    }

    function kV(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function LV(VV) {
      for (var XV = 1; XV < arguments.length; XV++) {
        var PV = null != arguments[XV] ? arguments[XV] : {};
        XV % 2 ? kV(Object(PV), !0).forEach((function(XV) {
          TV(VV, XV, PV[XV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : kV(Object(PV)).forEach((function(XV) {
          Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
        }))
      }
      return VV
    }

    function TV(VV, XV, PV) {
      return (XV = wV(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }

    function wV(VV) {
      var XV = function(VV, XV) {
        if ("object" != cV(VV) || !VV) return VV;
        var PV = VV[Symbol.toPrimitive];
        if (void 0 !== PV) {
          var tV = PV.call(VV, XV || "default");
          if ("object" != cV(tV)) return tV;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === XV ? String : Number)(VV)
      }(VV, "string");
      return "symbol" == cV(XV) ? XV : XV + ""
    }
    var nV = function(VV, XV, PV, tV, pV) {
        var fV = VV.width,
          IV = VV.height,
          cV = VV.layout,
          bV = VV.children,
          kV = Object.keys(XV),
          wV = {
            left: PV.left,
            leftMirror: PV.left,
            right: fV - PV.right,
            rightMirror: fV - PV.right,
            top: PV.top,
            topMirror: PV.top,
            bottom: IV - PV.bottom,
            bottomMirror: IV - PV.bottom
          },
          nV = !!(0, gV.h)(bV, ZV.c);
        return kV.reduce((function(fV, IV) {
          var gV, ZV, bV, kV, eV, sV = XV[IV],
            YV = sV.orientation,
            UV = sV.domain,
            CV = sV.padding,
            lV = void 0 === CV ? {} : CV,
            EV = sV.mirror,
            OV = sV.reversed,
            FV = "".concat(YV).concat(EV ? "Mirror" : "");
          if ("number" === sV.type && ("gap" === sV.padding || "no-gap" === sV.padding)) {
            var KV = UV[1] - UV[0],
              rV = 1 / 0,
              WV = sV.categoricalDomain.sort(jV.b);
            if (WV.forEach((function(VV, XV) {
                XV > 0 && (rV = Math.min((VV || 0) - (WV[XV - 1] || 0), rV))
              })), Number.isFinite(rV)) {
              var dV = rV / KV,
                aV = "vertical" === sV.layout ? PV.height : PV.width;
              if ("gap" === sV.padding && (gV = dV * aV / 2), "no-gap" === sV.padding) {
                var iV = (0, jV.p)(VV.barCategoryGap, dV * aV),
                  zV = dV * aV / 2;
                gV = zV - iV - (zV - iV) / aV * iV
              }
            }
          }
          ZV = "xAxis" === tV ? [PV.left + (lV.left || 0) + (gV || 0), PV.left + PV.width - (lV.right || 0) - (gV || 0)] : "yAxis" === tV ? "horizontal" === cV ? [PV.top + PV.height - (lV.bottom || 0), PV.top + (lV.top || 0)] : [PV.top + (lV.top || 0) + (gV || 0), PV.top + PV.height - (lV.bottom || 0) - (gV || 0)] : sV.range, OV && (ZV = [ZV[1], ZV[0]]);
          var uV = (0, SV.eb)(sV, pV, nV),
            vV = uV.scale,
            DV = uV.realScaleType;
          vV.domain(UV).range(ZV), (0, SV.g)(vV);
          var BV = (0, SV.S)(vV, LV(LV({}, sV), {}, {
            realScaleType: DV
          }));
          "xAxis" === tV ? (eV = "top" === YV && !EV || "bottom" === YV && EV, bV = PV.left, kV = wV[FV] - eV * sV.height) : "yAxis" === tV && (eV = "left" === YV && !EV || "right" === YV && EV, bV = wV[FV] - eV * sV.width, kV = PV.top);
          var QV = LV(LV(LV({}, sV), BV), {}, {
            realScaleType: DV,
            x: bV,
            y: kV,
            scale: vV,
            width: "xAxis" === tV ? PV.width : sV.width,
            height: "yAxis" === tV ? PV.height : sV.height
          });
          return QV.bandSize = (0, SV.o)(QV, BV), sV.hide || "xAxis" !== tV ? sV.hide || (wV[FV] += (eV ? -1 : 1) * QV.width) : wV[FV] += (eV ? -1 : 1) * QV.height, LV(LV({}, fV), {}, TV({}, IV, QV))
        }), {})
      },
      eV = function(VV, XV) {
        var PV = VV.x,
          tV = VV.y,
          pV = XV.x,
          fV = XV.y;
        return {
          x: Math.min(PV, pV),
          y: Math.min(tV, fV),
          width: Math.abs(pV - PV),
          height: Math.abs(fV - tV)
        }
      },
      sV = function(VV) {
        var XV = VV.x1,
          PV = VV.y1,
          tV = VV.x2,
          pV = VV.y2;
        return eV({
          x: XV,
          y: PV
        }, {
          x: tV,
          y: pV
        })
      },
      YV = function() {
        function VV(XV) {
          ! function(VV, XV) {
            if (!(VV instanceof XV)) throw new TypeError("Cannot call a class as a function")
          }(this, VV), this.scale = XV
        }
        return XV = VV, PV = [{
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
          value: function(VV) {
            var XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              PV = XV.bandAware,
              tV = XV.position;
            if (void 0 !== VV) {
              if (tV) switch (tV) {
                case "start":
                default:
                  return this.scale(VV);
                case "middle":
                  var pV = this.bandwidth ? this.bandwidth() / 2 : 0;
                  return this.scale(VV) + pV;
                case "end":
                  var fV = this.bandwidth ? this.bandwidth() : 0;
                  return this.scale(VV) + fV
              }
              if (PV) {
                var IV = this.bandwidth ? this.bandwidth() / 2 : 0;
                return this.scale(VV) + IV
              }
              return this.scale(VV)
            }
          }
        }, {
          key: "isInRange",
          value: function(VV) {
            var XV = this.range(),
              PV = XV[0],
              tV = XV[XV.length - 1];
            return PV <= tV ? VV >= PV && VV <= tV : VV >= tV && VV <= PV
          }
        }], tV = [{
          key: "create",
          value: function(XV) {
            return new VV(XV)
          }
        }], PV && bV(XV.prototype, PV), tV && bV(XV, tV), Object.defineProperty(XV, "prototype", {
          writable: !1
        }), XV;
        var XV, PV, tV
      }();
    TV(YV, "EPS", 1e-4);
    var UV = function(VV) {
      var XV = Object.keys(VV).reduce((function(XV, PV) {
        return LV(LV({}, XV), {}, TV({}, PV, YV.create(VV[PV])))
      }), {});
      return LV(LV({}, XV), {}, {
        apply: function(VV) {
          var PV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            tV = PV.bandAware,
            fV = PV.position;
          return pV()(VV, (function(VV, PV) {
            return XV[PV].apply(VV, {
              bandAware: tV,
              position: fV
            })
          }))
        },
        isInRange: function(VV) {
          return IV()(VV, (function(VV, PV) {
            return XV[PV].isInRange(VV)
          }))
        }
      })
    };
    var CV = function(VV) {
      var XV = VV.width,
        PV = VV.height,
        tV = function(VV) {
          return (VV % 180 + 180) % 180
        }(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0),
        pV = tV * Math.PI / 180,
        fV = Math.atan(PV / XV),
        IV = pV > fV && pV < Math.PI - fV ? PV / Math.sin(pV) : XV / Math.cos(pV);
      return Math.abs(IV)
    }
  },
  7605: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => vI,
      f: () => aI,
      g: () => MI,
      j: () => JI,
      l: () => AI,
      o: () => jS,
      q: () => uI,
      s: () => zI,
      w: () => tS,
      x: () => PS,
      y: () => XS,
      B: () => hI,
      D: () => dI,
      F: () => QI,
      J: () => fS,
      K: () => iI,
      N: () => mI,
      O: () => pS,
      R: () => qI,
      S: () => VS,
      T: () => cS,
      V: () => WI,
      X: () => oI,
      _: () => ZS,
      ab: () => BI,
      eb: () => NI,
      gb: () => gS,
      hb: () => yI
    });
    var tV = {};
    PV.r(tV), PV.d(tV, {
      scaleBand: () => pV.e,
      scaleDiverging: () => Zf,
      scaleDivergingLog: () => bf,
      scaleDivergingPow: () => Lf,
      scaleDivergingSqrt: () => Tf,
      scaleDivergingSymlog: () => kf,
      scaleIdentity: () => AX,
      scaleImplicit: () => jP.g,
      scaleLinear: () => MX,
      scaleLog: () => pP,
      scaleOrdinal: () => jP.e,
      scalePoint: () => pV.h,
      scalePow: () => LP,
      scaleQuantile: () => FP,
      scaleQuantize: () => KP,
      scaleRadial: () => nP,
      scaleSequential: () => tf,
      scaleSequentialLog: () => pf,
      scaleSequentialPow: () => If,
      scaleSequentialQuantile: () => gf,
      scaleSequentialSqrt: () => Sf,
      scaleSequentialSymlog: () => ff,
      scaleSqrt: () => TP,
      scaleSymlog: () => gP,
      scaleThreshold: () => rP,
      scaleTime: () => mp,
      scaleUtc: () => Vf,
      tickFormat: () => NX
    });
    var pV = PV(7611);
    const fV = Math.sqrt(50),
      IV = Math.sqrt(10),
      SV = Math.sqrt(2);

    function gV(VV, XV, PV) {
      const tV = (XV - VV) / Math.max(0, PV),
        pV = Math.floor(Math.log10(tV)),
        jV = tV / Math.pow(10, pV),
        ZV = jV >= fV ? 10 : jV >= IV ? 5 : jV >= SV ? 2 : 1;
      let cV, bV, kV;
      return pV < 0 ? (kV = Math.pow(10, -pV) / ZV, cV = Math.round(VV * kV), bV = Math.round(XV * kV), cV / kV < VV && ++cV, bV / kV > XV && --bV, kV = -kV) : (kV = Math.pow(10, pV) * ZV, cV = Math.round(VV / kV), bV = Math.round(XV / kV), cV * kV < VV && ++cV, bV * kV > XV && --bV), bV < cV && .5 <= PV && PV < 2 ? gV(VV, XV, 2 * PV) : [cV, bV, kV]
    }

    function jV(VV, XV, PV) {
      if (!((PV = +PV) > 0)) return [];
      if ((VV = +VV) === (XV = +XV)) return [VV];
      const tV = XV < VV,
        [pV, fV, IV] = tV ? gV(XV, VV, PV) : gV(VV, XV, PV);
      if (!(fV >= pV)) return [];
      const SV = fV - pV + 1,
        jV = new Array(SV);
      if (tV)
        if (IV < 0)
          for (let gV = 0; gV < SV; ++gV) jV[gV] = (fV - gV) / -IV;
        else
          for (let gV = 0; gV < SV; ++gV) jV[gV] = (fV - gV) * IV;
      else if (IV < 0)
        for (let gV = 0; gV < SV; ++gV) jV[gV] = (pV + gV) / -IV;
      else
        for (let gV = 0; gV < SV; ++gV) jV[gV] = (pV + gV) * IV;
      return jV
    }

    function ZV(VV, XV, PV) {
      return gV(VV = +VV, XV = +XV, PV = +PV)[2]
    }

    function cV(VV, XV, PV) {
      PV = +PV;
      const tV = (XV = +XV) < (VV = +VV),
        pV = tV ? ZV(XV, VV, PV) : ZV(VV, XV, PV);
      return (tV ? -1 : 1) * (pV < 0 ? 1 / -pV : pV)
    }

    function bV(VV, XV) {
      return null == VV || null == XV ? NaN : VV < XV ? -1 : VV > XV ? 1 : VV >= XV ? 0 : NaN
    }

    function kV(VV, XV) {
      return null == VV || null == XV ? NaN : XV < VV ? -1 : XV > VV ? 1 : XV >= VV ? 0 : NaN
    }

    function LV(VV) {
      let XV, PV, tV;

      function pV(VV, tV) {
        let pV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          fV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : VV.length;
        if (pV < fV) {
          if (0 !== XV(tV, tV)) return fV;
          do {
            const XV = pV + fV >>> 1;
            PV(VV[XV], tV) < 0 ? pV = XV + 1 : fV = XV
          } while (pV < fV)
        }
        return pV
      }
      return 2 !== VV.length ? (XV = bV, PV = (XV, PV) => bV(VV(XV), PV), tV = (XV, PV) => VV(XV) - PV) : (XV = VV === bV || VV === kV ? VV : TV, PV = VV, tV = VV), {
        left: pV,
        center: function(VV, XV) {
          let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
          const fV = pV(VV, XV, PV, (arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : VV.length) - 1);
          return fV > PV && tV(VV[fV - 1], XV) > -tV(VV[fV], XV) ? fV - 1 : fV
        },
        right: function(VV, tV) {
          let pV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            fV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : VV.length;
          if (pV < fV) {
            if (0 !== XV(tV, tV)) return fV;
            do {
              const XV = pV + fV >>> 1;
              PV(VV[XV], tV) <= 0 ? pV = XV + 1 : fV = XV
            } while (pV < fV)
          }
          return pV
        }
      }
    }

    function TV() {
      return 0
    }

    function wV(VV) {
      return null === VV ? NaN : +VV
    }
    const nV = LV(bV),
      eV = nV.right,
      sV = (nV.left, LV(wV).center, eV);

    function YV(VV, XV, PV) {
      VV.prototype = XV.prototype = PV, PV.constructor = VV
    }

    function UV(VV, XV) {
      var PV = Object.create(VV.prototype);
      for (var tV in XV) PV[tV] = XV[tV];
      return PV
    }

    function CV() {}
    var lV = .7,
      EV = 1 / lV,
      OV = "\\s*([+-]?\\d+)\\s*",
      FV = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",
      KV = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",
      rV = /^#([0-9a-f]{3,8})$/,
      WV = new RegExp(`^rgb\\(${OV},${OV},${OV}\\)$`),
      dV = new RegExp(`^rgb\\(${KV},${KV},${KV}\\)$`),
      aV = new RegExp(`^rgba\\(${OV},${OV},${OV},${FV}\\)$`),
      iV = new RegExp(`^rgba\\(${KV},${KV},${KV},${FV}\\)$`),
      zV = new RegExp(`^hsl\\(${FV},${KV},${KV}\\)$`),
      uV = new RegExp(`^hsla\\(${FV},${KV},${KV},${FV}\\)$`),
      vV = {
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

    function DV() {
      return this.rgb().formatHex()
    }

    function BV() {
      return this.rgb().formatRgb()
    }

    function QV(VV) {
      var XV, PV;
      return VV = (VV + "").trim().toLowerCase(), (XV = rV.exec(VV)) ? (PV = XV[1].length, XV = parseInt(XV[1], 16), 6 === PV ? oV(XV) : 3 === PV ? new GV(XV >> 8 & 15 | XV >> 4 & 240, XV >> 4 & 15 | 240 & XV, (15 & XV) << 4 | 15 & XV, 1) : 8 === PV ? hV(XV >> 24 & 255, XV >> 16 & 255, XV >> 8 & 255, (255 & XV) / 255) : 4 === PV ? hV(XV >> 12 & 15 | XV >> 8 & 240, XV >> 8 & 15 | XV >> 4 & 240, XV >> 4 & 15 | 240 & XV, ((15 & XV) << 4 | 15 & XV) / 255) : null) : (XV = WV.exec(VV)) ? new GV(XV[1], XV[2], XV[3], 1) : (XV = dV.exec(VV)) ? new GV(255 * XV[1] / 100, 255 * XV[2] / 100, 255 * XV[3] / 100, 1) : (XV = aV.exec(VV)) ? hV(XV[1], XV[2], XV[3], XV[4]) : (XV = iV.exec(VV)) ? hV(255 * XV[1] / 100, 255 * XV[2] / 100, 255 * XV[3] / 100, XV[4]) : (XV = zV.exec(VV)) ? yV(XV[1], XV[2] / 100, XV[3] / 100, 1) : (XV = uV.exec(VV)) ? yV(XV[1], XV[2] / 100, XV[3] / 100, XV[4]) : vV.hasOwnProperty(VV) ? oV(vV[VV]) : "transparent" === VV ? new GV(NaN, NaN, NaN, 0) : null
    }

    function oV(VV) {
      return new GV(VV >> 16 & 255, VV >> 8 & 255, 255 & VV, 1)
    }

    function hV(VV, XV, PV, tV) {
      return tV <= 0 && (VV = XV = PV = NaN), new GV(VV, XV, PV, tV)
    }

    function qV(VV, XV, PV, tV) {
      return 1 === arguments.length ? ((pV = VV) instanceof CV || (pV = QV(pV)), pV ? new GV((pV = pV.rgb()).r, pV.g, pV.b, pV.opacity) : new GV) : new GV(VV, XV, PV, null == tV ? 1 : tV);
      var pV
    }

    function GV(VV, XV, PV, tV) {
      this.r = +VV, this.g = +XV, this.b = +PV, this.opacity = +tV
    }

    function JV() {
      return `#${AV(this.r)}${AV(this.g)}${AV(this.b)}`
    }

    function NV() {
      const VV = RV(this.opacity);
      return `${1===VV?"rgb(":"rgba("}${MV(this.r)}, ${MV(this.g)}, ${MV(this.b)}${1===VV?")":`, ${VV})`}`
    }

    function RV(VV) {
      return isNaN(VV) ? 1 : Math.max(0, Math.min(1, VV))
    }

    function MV(VV) {
      return Math.max(0, Math.min(255, Math.round(VV) || 0))
    }

    function AV(VV) {
      return ((VV = MV(VV)) < 16 ? "0" : "") + VV.toString(16)
    }

    function yV(VV, XV, PV, tV) {
      return tV <= 0 ? VV = XV = PV = NaN : PV <= 0 || PV >= 1 ? VV = XV = NaN : XV <= 0 && (VV = NaN), new HV(VV, XV, PV, tV)
    }

    function xV(VV) {
      if (VV instanceof HV) return new HV(VV.h, VV.s, VV.l, VV.opacity);
      if (VV instanceof CV || (VV = QV(VV)), !VV) return new HV;
      if (VV instanceof HV) return VV;
      var XV = (VV = VV.rgb()).r / 255,
        PV = VV.g / 255,
        tV = VV.b / 255,
        pV = Math.min(XV, PV, tV),
        fV = Math.max(XV, PV, tV),
        IV = NaN,
        SV = fV - pV,
        gV = (fV + pV) / 2;
      return SV ? (IV = XV === fV ? (PV - tV) / SV + 6 * (PV < tV) : PV === fV ? (tV - XV) / SV + 2 : (XV - PV) / SV + 4, SV /= gV < .5 ? fV + pV : 2 - fV - pV, IV *= 60) : SV = gV > 0 && gV < 1 ? 0 : IV, new HV(IV, SV, gV, VV.opacity)
    }

    function HV(VV, XV, PV, tV) {
      this.h = +VV, this.s = +XV, this.l = +PV, this.opacity = +tV
    }

    function mV(VV) {
      return (VV = (VV || 0) % 360) < 0 ? VV + 360 : VV
    }

    function VX(VV) {
      return Math.max(0, Math.min(1, VV || 0))
    }

    function XX(VV, XV, PV) {
      return 255 * (VV < 60 ? XV + (PV - XV) * VV / 60 : VV < 180 ? PV : VV < 240 ? XV + (PV - XV) * (240 - VV) / 60 : XV)
    }

    function PX(VV, XV, PV, tV, pV) {
      var fV = VV * VV,
        IV = fV * VV;
      return ((1 - 3 * VV + 3 * fV - IV) * XV + (4 - 6 * fV + 3 * IV) * PV + (1 + 3 * VV + 3 * fV - 3 * IV) * tV + IV * pV) / 6
    }
    YV(CV, QV, {
      copy(VV) {
        return Object.assign(new this.constructor, this, VV)
      },
      displayable() {
        return this.rgb().displayable()
      },
      hex: DV,
      formatHex: DV,
      formatHex8: function() {
        return this.rgb().formatHex8()
      },
      formatHsl: function() {
        return xV(this).formatHsl()
      },
      formatRgb: BV,
      toString: BV
    }), YV(GV, qV, UV(CV, {
      brighter(VV) {
        return VV = null == VV ? EV : Math.pow(EV, VV), new GV(this.r * VV, this.g * VV, this.b * VV, this.opacity)
      },
      darker(VV) {
        return VV = null == VV ? lV : Math.pow(lV, VV), new GV(this.r * VV, this.g * VV, this.b * VV, this.opacity)
      },
      rgb() {
        return this
      },
      clamp() {
        return new GV(MV(this.r), MV(this.g), MV(this.b), RV(this.opacity))
      },
      displayable() {
        return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1
      },
      hex: JV,
      formatHex: JV,
      formatHex8: function() {
        return `#${AV(this.r)}${AV(this.g)}${AV(this.b)}${AV(255*(isNaN(this.opacity)?1:this.opacity))}`
      },
      formatRgb: NV,
      toString: NV
    })), YV(HV, (function(VV, XV, PV, tV) {
      return 1 === arguments.length ? xV(VV) : new HV(VV, XV, PV, null == tV ? 1 : tV)
    }), UV(CV, {
      brighter(VV) {
        return VV = null == VV ? EV : Math.pow(EV, VV), new HV(this.h, this.s, this.l * VV, this.opacity)
      },
      darker(VV) {
        return VV = null == VV ? lV : Math.pow(lV, VV), new HV(this.h, this.s, this.l * VV, this.opacity)
      },
      rgb() {
        var VV = this.h % 360 + 360 * (this.h < 0),
          XV = isNaN(VV) || isNaN(this.s) ? 0 : this.s,
          PV = this.l,
          tV = PV + (PV < .5 ? PV : 1 - PV) * XV,
          pV = 2 * PV - tV;
        return new GV(XX(VV >= 240 ? VV - 240 : VV + 120, pV, tV), XX(VV, pV, tV), XX(VV < 120 ? VV + 240 : VV - 120, pV, tV), this.opacity)
      },
      clamp() {
        return new HV(mV(this.h), VX(this.s), VX(this.l), RV(this.opacity))
      },
      displayable() {
        return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1
      },
      formatHsl() {
        const VV = RV(this.opacity);
        return `${1===VV?"hsl(":"hsla("}${mV(this.h)}, ${100*VX(this.s)}%, ${100*VX(this.l)}%${1===VV?")":`, ${VV})`}`
      }
    }));
    const tX = VV => () => VV;

    function pX(VV, XV) {
      return function(PV) {
        return VV + PV * XV
      }
    }

    function fX(VV) {
      return 1 === (VV = +VV) ? IX : function(XV, PV) {
        return PV - XV ? function(VV, XV, PV) {
          return VV = Math.pow(VV, PV), XV = Math.pow(XV, PV) - VV, PV = 1 / PV,
            function(tV) {
              return Math.pow(VV + tV * XV, PV)
            }
        }(XV, PV, VV) : tX(isNaN(XV) ? PV : XV)
      }
    }

    function IX(VV, XV) {
      var PV = XV - VV;
      return PV ? pX(VV, PV) : tX(isNaN(VV) ? XV : VV)
    }
    const SX = function VV(XV) {
      var PV = fX(XV);

      function tV(VV, XV) {
        var tV = PV((VV = qV(VV)).r, (XV = qV(XV)).r),
          pV = PV(VV.g, XV.g),
          fV = PV(VV.b, XV.b),
          IV = IX(VV.opacity, XV.opacity);
        return function(XV) {
          return VV.r = tV(XV), VV.g = pV(XV), VV.b = fV(XV), VV.opacity = IV(XV), VV + ""
        }
      }
      return tV.gamma = VV, tV
    }(1);

    function gX(VV) {
      return function(XV) {
        var PV, tV, pV = XV.length,
          fV = new Array(pV),
          IV = new Array(pV),
          SV = new Array(pV);
        for (PV = 0; PV < pV; ++PV) tV = qV(XV[PV]), fV[PV] = tV.r || 0, IV[PV] = tV.g || 0, SV[PV] = tV.b || 0;
        return fV = VV(fV), IV = VV(IV), SV = VV(SV), tV.opacity = 1,
          function(VV) {
            return tV.r = fV(VV), tV.g = IV(VV), tV.b = SV(VV), tV + ""
          }
      }
    }
    gX((function(VV) {
      var XV = VV.length - 1;
      return function(PV) {
        var tV = PV <= 0 ? PV = 0 : PV >= 1 ? (PV = 1, XV - 1) : Math.floor(PV * XV),
          pV = VV[tV],
          fV = VV[tV + 1],
          IV = tV > 0 ? VV[tV - 1] : 2 * pV - fV,
          SV = tV < XV - 1 ? VV[tV + 2] : 2 * fV - pV;
        return PX((PV - tV / XV) * XV, IV, pV, fV, SV)
      }
    })), gX((function(VV) {
      var XV = VV.length;
      return function(PV) {
        var tV = Math.floor(((PV %= 1) < 0 ? ++PV : PV) * XV),
          pV = VV[(tV + XV - 1) % XV],
          fV = VV[tV % XV],
          IV = VV[(tV + 1) % XV],
          SV = VV[(tV + 2) % XV];
        return PX((PV - tV / XV) * XV, pV, fV, IV, SV)
      }
    }));

    function jX(VV, XV) {
      var PV, tV = XV ? XV.length : 0,
        pV = VV ? Math.min(tV, VV.length) : 0,
        fV = new Array(pV),
        IV = new Array(tV);
      for (PV = 0; PV < pV; ++PV) fV[PV] = nX(VV[PV], XV[PV]);
      for (; PV < tV; ++PV) IV[PV] = XV[PV];
      return function(VV) {
        for (PV = 0; PV < pV; ++PV) IV[PV] = fV[PV](VV);
        return IV
      }
    }

    function ZX(VV, XV) {
      var PV = new Date;
      return VV = +VV, XV = +XV,
        function(tV) {
          return PV.setTime(VV * (1 - tV) + XV * tV), PV
        }
    }

    function cX(VV, XV) {
      return VV = +VV, XV = +XV,
        function(PV) {
          return VV * (1 - PV) + XV * PV
        }
    }

    function bX(VV, XV) {
      var PV, tV = {},
        pV = {};
      for (PV in null !== VV && "object" === typeof VV || (VV = {}), null !== XV && "object" === typeof XV || (XV = {}), XV) PV in VV ? tV[PV] = nX(VV[PV], XV[PV]) : pV[PV] = XV[PV];
      return function(VV) {
        for (PV in tV) pV[PV] = tV[PV](VV);
        return pV
      }
    }
    var kX = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
      LX = new RegExp(kX.source, "g");

    function TX(VV, XV) {
      var PV, tV, pV, fV = kX.lastIndex = LX.lastIndex = 0,
        IV = -1,
        SV = [],
        gV = [];
      for (VV += "", XV += "";
        (PV = kX.exec(VV)) && (tV = LX.exec(XV));)(pV = tV.index) > fV && (pV = XV.slice(fV, pV), SV[IV] ? SV[IV] += pV : SV[++IV] = pV), (PV = PV[0]) === (tV = tV[0]) ? SV[IV] ? SV[IV] += tV : SV[++IV] = tV : (SV[++IV] = null, gV.push({
        i: IV,
        x: cX(PV, tV)
      })), fV = LX.lastIndex;
      return fV < XV.length && (pV = XV.slice(fV), SV[IV] ? SV[IV] += pV : SV[++IV] = pV), SV.length < 2 ? gV[0] ? function(VV) {
        return function(XV) {
          return VV(XV) + ""
        }
      }(gV[0].x) : function(VV) {
        return function() {
          return VV
        }
      }(XV) : (XV = gV.length, function(VV) {
        for (var PV, tV = 0; tV < XV; ++tV) SV[(PV = gV[tV]).i] = PV.x(VV);
        return SV.join("")
      })
    }

    function wX(VV, XV) {
      XV || (XV = []);
      var PV, tV = VV ? Math.min(XV.length, VV.length) : 0,
        pV = XV.slice();
      return function(fV) {
        for (PV = 0; PV < tV; ++PV) pV[PV] = VV[PV] * (1 - fV) + XV[PV] * fV;
        return pV
      }
    }

    function nX(VV, XV) {
      var PV, tV, pV = typeof XV;
      return null == XV || "boolean" === pV ? tX(XV) : ("number" === pV ? cX : "string" === pV ? (PV = QV(XV)) ? (XV = PV, SX) : TX : XV instanceof QV ? SX : XV instanceof Date ? ZX : (tV = XV, !ArrayBuffer.isView(tV) || tV instanceof DataView ? Array.isArray(XV) ? jX : "function" !== typeof XV.valueOf && "function" !== typeof XV.toString || isNaN(XV) ? bX : cX : wX))(VV, XV)
    }

    function eX(VV, XV) {
      return VV = +VV, XV = +XV,
        function(PV) {
          return Math.round(VV * (1 - PV) + XV * PV)
        }
    }

    function sX(VV) {
      return +VV
    }
    var YX = [0, 1];

    function UX(VV) {
      return VV
    }

    function CX(VV, XV) {
      return (XV -= VV = +VV) ? function(PV) {
        return (PV - VV) / XV
      } : (PV = isNaN(XV) ? NaN : .5, function() {
        return PV
      });
      var PV
    }

    function lX(VV, XV, PV) {
      var tV = VV[0],
        pV = VV[1],
        fV = XV[0],
        IV = XV[1];
      return pV < tV ? (tV = CX(pV, tV), fV = PV(IV, fV)) : (tV = CX(tV, pV), fV = PV(fV, IV)),
        function(VV) {
          return fV(tV(VV))
        }
    }

    function EX(VV, XV, PV) {
      var tV = Math.min(VV.length, XV.length) - 1,
        pV = new Array(tV),
        fV = new Array(tV),
        IV = -1;
      for (VV[tV] < VV[0] && (VV = VV.slice().reverse(), XV = XV.slice().reverse()); ++IV < tV;) pV[IV] = CX(VV[IV], VV[IV + 1]), fV[IV] = PV(XV[IV], XV[IV + 1]);
      return function(XV) {
        var PV = sV(VV, XV, 1, tV) - 1;
        return fV[PV](pV[PV](XV))
      }
    }

    function OX(VV, XV) {
      return XV.domain(VV.domain()).range(VV.range()).interpolate(VV.interpolate()).clamp(VV.clamp()).unknown(VV.unknown())
    }

    function FX() {
      var VV, XV, PV, tV, pV, fV, IV = YX,
        SV = YX,
        gV = nX,
        jV = UX;

      function ZV() {
        var VV = Math.min(IV.length, SV.length);
        return jV !== UX && (jV = function(VV, XV) {
          var PV;
          return VV > XV && (PV = VV, VV = XV, XV = PV),
            function(PV) {
              return Math.max(VV, Math.min(XV, PV))
            }
        }(IV[0], IV[VV - 1])), tV = VV > 2 ? EX : lX, pV = fV = null, cV
      }

      function cV(XV) {
        return null == XV || isNaN(XV = +XV) ? PV : (pV || (pV = tV(IV.map(VV), SV, gV)))(VV(jV(XV)))
      }
      return cV.invert = function(PV) {
          return jV(XV((fV || (fV = tV(SV, IV.map(VV), cX)))(PV)))
        }, cV.domain = function(VV) {
          return arguments.length ? (IV = Array.from(VV, sX), ZV()) : IV.slice()
        }, cV.range = function(VV) {
          return arguments.length ? (SV = Array.from(VV), ZV()) : SV.slice()
        }, cV.rangeRound = function(VV) {
          return SV = Array.from(VV), gV = eX, ZV()
        }, cV.clamp = function(VV) {
          return arguments.length ? (jV = !!VV || UX, ZV()) : jV !== UX
        }, cV.interpolate = function(VV) {
          return arguments.length ? (gV = VV, ZV()) : gV
        }, cV.unknown = function(VV) {
          return arguments.length ? (PV = VV, cV) : PV
        },
        function(PV, tV) {
          return VV = PV, XV = tV, ZV()
        }
    }

    function KX() {
      return FX()(UX, UX)
    }
    var rX, WX = PV(7614),
      dX = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;

    function aX(VV) {
      if (!(XV = dX.exec(VV))) throw new Error("invalid format: " + VV);
      var XV;
      return new iX({
        fill: XV[1],
        align: XV[2],
        sign: XV[3],
        symbol: XV[4],
        zero: XV[5],
        width: XV[6],
        comma: XV[7],
        precision: XV[8] && XV[8].slice(1),
        trim: XV[9],
        type: XV[10]
      })
    }

    function iX(VV) {
      this.fill = void 0 === VV.fill ? " " : VV.fill + "", this.align = void 0 === VV.align ? ">" : VV.align + "", this.sign = void 0 === VV.sign ? "-" : VV.sign + "", this.symbol = void 0 === VV.symbol ? "" : VV.symbol + "", this.zero = !!VV.zero, this.width = void 0 === VV.width ? void 0 : +VV.width, this.comma = !!VV.comma, this.precision = void 0 === VV.precision ? void 0 : +VV.precision, this.trim = !!VV.trim, this.type = void 0 === VV.type ? "" : VV.type + ""
    }

    function zX(VV, XV) {
      if (!isFinite(VV) || 0 === VV) return null;
      var PV = (VV = XV ? VV.toExponential(XV - 1) : VV.toExponential()).indexOf("e"),
        tV = VV.slice(0, PV);
      return [tV.length > 1 ? tV[0] + tV.slice(2) : tV, +VV.slice(PV + 1)]
    }

    function uX(VV) {
      return (VV = zX(Math.abs(VV))) ? VV[1] : NaN
    }

    function vX(VV, XV) {
      var PV = zX(VV, XV);
      if (!PV) return VV + "";
      var tV = PV[0],
        pV = PV[1];
      return pV < 0 ? "0." + new Array(-pV).join("0") + tV : tV.length > pV + 1 ? tV.slice(0, pV + 1) + "." + tV.slice(pV + 1) : tV + new Array(pV - tV.length + 2).join("0")
    }
    aX.prototype = iX.prototype, iX.prototype.toString = function() {
      return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (void 0 === this.width ? "" : Math.max(1, 0 | this.width)) + (this.comma ? "," : "") + (void 0 === this.precision ? "" : "." + Math.max(0, 0 | this.precision)) + (this.trim ? "~" : "") + this.type
    };
    const DX = {
      "%": (VV, XV) => (100 * VV).toFixed(XV),
      b: VV => Math.round(VV).toString(2),
      c: VV => VV + "",
      d: function(VV) {
        return Math.abs(VV = Math.round(VV)) >= 1e21 ? VV.toLocaleString("en").replace(/,/g, "") : VV.toString(10)
      },
      e: (VV, XV) => VV.toExponential(XV),
      f: (VV, XV) => VV.toFixed(XV),
      g: (VV, XV) => VV.toPrecision(XV),
      o: VV => Math.round(VV).toString(8),
      p: (VV, XV) => vX(100 * VV, XV),
      r: vX,
      s: function(VV, XV) {
        var PV = zX(VV, XV);
        if (!PV) return rX = void 0, VV.toPrecision(XV);
        var tV = PV[0],
          pV = PV[1],
          fV = pV - (rX = 3 * Math.max(-8, Math.min(8, Math.floor(pV / 3)))) + 1,
          IV = tV.length;
        return fV === IV ? tV : fV > IV ? tV + new Array(fV - IV + 1).join("0") : fV > 0 ? tV.slice(0, fV) + "." + tV.slice(fV) : "0." + new Array(1 - fV).join("0") + zX(VV, Math.max(0, XV + fV - 1))[0]
      },
      X: VV => Math.round(VV).toString(16).toUpperCase(),
      x: VV => Math.round(VV).toString(16)
    };

    function BX(VV) {
      return VV
    }
    var QX, oX, hX, qX = Array.prototype.map,
      GX = ["y", "z", "a", "f", "p", "n", "\xb5", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];

    function JX(VV) {
      var XV, PV, tV = void 0 === VV.grouping || void 0 === VV.thousands ? BX : (XV = qX.call(VV.grouping, Number), PV = VV.thousands + "", function(VV, tV) {
          for (var pV = VV.length, fV = [], IV = 0, SV = XV[0], gV = 0; pV > 0 && SV > 0 && (gV + SV + 1 > tV && (SV = Math.max(1, tV - gV)), fV.push(VV.substring(pV -= SV, pV + SV)), !((gV += SV + 1) > tV));) SV = XV[IV = (IV + 1) % XV.length];
          return fV.reverse().join(PV)
        }),
        pV = void 0 === VV.currency ? "" : VV.currency[0] + "",
        fV = void 0 === VV.currency ? "" : VV.currency[1] + "",
        IV = void 0 === VV.decimal ? "." : VV.decimal + "",
        SV = void 0 === VV.numerals ? BX : function(VV) {
          return function(XV) {
            return XV.replace(/[0-9]/g, (function(XV) {
              return VV[+XV]
            }))
          }
        }(qX.call(VV.numerals, String)),
        gV = void 0 === VV.percent ? "%" : VV.percent + "",
        jV = void 0 === VV.minus ? "\u2212" : VV.minus + "",
        ZV = void 0 === VV.nan ? "NaN" : VV.nan + "";

      function cV(VV, XV) {
        var PV = (VV = aX(VV)).fill,
          cV = VV.align,
          bV = VV.sign,
          kV = VV.symbol,
          LV = VV.zero,
          TV = VV.width,
          wV = VV.comma,
          nV = VV.precision,
          eV = VV.trim,
          sV = VV.type;
        "n" === sV ? (wV = !0, sV = "g") : DX[sV] || (void 0 === nV && (nV = 12), eV = !0, sV = "g"), (LV || "0" === PV && "=" === cV) && (LV = !0, PV = "0", cV = "=");
        var YV = (XV && void 0 !== XV.prefix ? XV.prefix : "") + ("$" === kV ? pV : "#" === kV && /[boxX]/.test(sV) ? "0" + sV.toLowerCase() : ""),
          UV = ("$" === kV ? fV : /[%p]/.test(sV) ? gV : "") + (XV && void 0 !== XV.suffix ? XV.suffix : ""),
          CV = DX[sV],
          lV = /[defgprs%]/.test(sV);

        function EV(VV) {
          var XV, pV, fV, gV = YV,
            kV = UV;
          if ("c" === sV) kV = CV(VV) + kV, VV = "";
          else {
            var EV = (VV = +VV) < 0 || 1 / VV < 0;
            if (VV = isNaN(VV) ? ZV : CV(Math.abs(VV), nV), eV && (VV = function(VV) {
                VV: for (var XV, PV = VV.length, tV = 1, pV = -1; tV < PV; ++tV) switch (VV[tV]) {
                  case ".":
                    pV = XV = tV;
                    break;
                  case "0":
                    0 === pV && (pV = tV), XV = tV;
                    break;
                  default:
                    if (!+VV[tV]) break VV;
                    pV > 0 && (pV = 0)
                }
                return pV > 0 ? VV.slice(0, pV) + VV.slice(XV + 1) : VV
              }(VV)), EV && 0 === +VV && "+" !== bV && (EV = !1), gV = (EV ? "(" === bV ? bV : jV : "-" === bV || "(" === bV ? "" : bV) + gV, kV = ("s" !== sV || isNaN(VV) || void 0 === rX ? "" : GX[8 + rX / 3]) + kV + (EV && "(" === bV ? ")" : ""), lV)
              for (XV = -1, pV = VV.length; ++XV < pV;)
                if (48 > (fV = VV.charCodeAt(XV)) || fV > 57) {
                  kV = (46 === fV ? IV + VV.slice(XV + 1) : VV.slice(XV)) + kV, VV = VV.slice(0, XV);
                  break
                }
          }
          wV && !LV && (VV = tV(VV, 1 / 0));
          var OV = gV.length + VV.length + kV.length,
            FV = OV < TV ? new Array(TV - OV + 1).join(PV) : "";
          switch (wV && LV && (VV = tV(FV + VV, FV.length ? TV - kV.length : 1 / 0), FV = ""), cV) {
            case "<":
              VV = gV + VV + kV + FV;
              break;
            case "=":
              VV = gV + FV + VV + kV;
              break;
            case "^":
              VV = FV.slice(0, OV = FV.length >> 1) + gV + VV + kV + FV.slice(OV);
              break;
            default:
              VV = FV + gV + VV + kV
          }
          return SV(VV)
        }
        return nV = void 0 === nV ? 6 : /[gprs]/.test(sV) ? Math.max(1, Math.min(21, nV)) : Math.max(0, Math.min(20, nV)), EV.toString = function() {
          return VV + ""
        }, EV
      }
      return {
        format: cV,
        formatPrefix: function(VV, XV) {
          var PV = 3 * Math.max(-8, Math.min(8, Math.floor(uX(XV) / 3))),
            tV = Math.pow(10, -PV),
            pV = cV(((VV = aX(VV)).type = "f", VV), {
              suffix: GX[8 + PV / 3]
            });
          return function(VV) {
            return pV(tV * VV)
          }
        }
      }
    }

    function NX(VV, XV, PV, tV) {
      var pV, fV = cV(VV, XV, PV);
      switch ((tV = aX(null == tV ? ",f" : tV)).type) {
        case "s":
          var IV = Math.max(Math.abs(VV), Math.abs(XV));
          return null != tV.precision || isNaN(pV = function(VV, XV) {
            return Math.max(0, 3 * Math.max(-8, Math.min(8, Math.floor(uX(XV) / 3))) - uX(Math.abs(VV)))
          }(fV, IV)) || (tV.precision = pV), hX(tV, IV);
        case "":
        case "e":
        case "g":
        case "p":
        case "r":
          null != tV.precision || isNaN(pV = function(VV, XV) {
            return VV = Math.abs(VV), XV = Math.abs(XV) - VV, Math.max(0, uX(XV) - uX(VV)) + 1
          }(fV, Math.max(Math.abs(VV), Math.abs(XV)))) || (tV.precision = pV - ("e" === tV.type));
          break;
        case "f":
        case "%":
          null != tV.precision || isNaN(pV = function(VV) {
            return Math.max(0, -uX(Math.abs(VV)))
          }(fV)) || (tV.precision = pV - 2 * ("%" === tV.type))
      }
      return oX(tV)
    }

    function RX(VV) {
      var XV = VV.domain;
      return VV.ticks = function(VV) {
        var PV = XV();
        return jV(PV[0], PV[PV.length - 1], null == VV ? 10 : VV)
      }, VV.tickFormat = function(VV, PV) {
        var tV = XV();
        return NX(tV[0], tV[tV.length - 1], null == VV ? 10 : VV, PV)
      }, VV.nice = function(PV) {
        null == PV && (PV = 10);
        var tV, pV, fV = XV(),
          IV = 0,
          SV = fV.length - 1,
          gV = fV[IV],
          jV = fV[SV],
          cV = 10;
        for (jV < gV && (pV = gV, gV = jV, jV = pV, pV = IV, IV = SV, SV = pV); cV-- > 0;) {
          if ((pV = ZV(gV, jV, PV)) === tV) return fV[IV] = gV, fV[SV] = jV, XV(fV);
          if (pV > 0) gV = Math.floor(gV / pV) * pV, jV = Math.ceil(jV / pV) * pV;
          else {
            if (!(pV < 0)) break;
            gV = Math.ceil(gV * pV) / pV, jV = Math.floor(jV * pV) / pV
          }
          tV = pV
        }
        return VV
      }, VV
    }

    function MX() {
      var VV = KX();
      return VV.copy = function() {
        return OX(VV, MX())
      }, WX.i.apply(VV, arguments), RX(VV)
    }

    function AX(VV) {
      var XV;

      function PV(VV) {
        return null == VV || isNaN(VV = +VV) ? XV : VV
      }
      return PV.invert = PV, PV.domain = PV.range = function(XV) {
        return arguments.length ? (VV = Array.from(XV, sX), PV) : VV.slice()
      }, PV.unknown = function(VV) {
        return arguments.length ? (XV = VV, PV) : XV
      }, PV.copy = function() {
        return AX(VV).unknown(XV)
      }, VV = arguments.length ? Array.from(VV, sX) : [0, 1], RX(PV)
    }

    function yX(VV, XV) {
      var PV, tV = 0,
        pV = (VV = VV.slice()).length - 1,
        fV = VV[tV],
        IV = VV[pV];
      return IV < fV && (PV = tV, tV = pV, pV = PV, PV = fV, fV = IV, IV = PV), VV[tV] = XV.floor(fV), VV[pV] = XV.ceil(IV), VV
    }

    function xX(VV) {
      return Math.log(VV)
    }

    function HX(VV) {
      return Math.exp(VV)
    }

    function mX(VV) {
      return -Math.log(-VV)
    }

    function VP(VV) {
      return -Math.exp(-VV)
    }

    function XP(VV) {
      return isFinite(VV) ? +("1e" + VV) : VV < 0 ? 0 : VV
    }

    function PP(VV) {
      return (XV, PV) => -VV(-XV, PV)
    }

    function tP(VV) {
      const XV = VV(xX, HX),
        PV = XV.domain;
      let tV, pV, fV = 10;

      function IV() {
        return tV = function(VV) {
          return VV === Math.E ? Math.log : 10 === VV && Math.log10 || 2 === VV && Math.log2 || (VV = Math.log(VV), XV => Math.log(XV) / VV)
        }(fV), pV = function(VV) {
          return 10 === VV ? XP : VV === Math.E ? Math.exp : XV => Math.pow(VV, XV)
        }(fV), PV()[0] < 0 ? (tV = PP(tV), pV = PP(pV), VV(mX, VP)) : VV(xX, HX), XV
      }
      return XV.base = function(VV) {
        return arguments.length ? (fV = +VV, IV()) : fV
      }, XV.domain = function(VV) {
        return arguments.length ? (PV(VV), IV()) : PV()
      }, XV.ticks = VV => {
        const XV = PV();
        let IV = XV[0],
          SV = XV[XV.length - 1];
        const gV = SV < IV;
        gV && ([IV, SV] = [SV, IV]);
        let ZV, cV, bV = tV(IV),
          kV = tV(SV);
        const LV = null == VV ? 10 : +VV;
        let TV = [];
        if (!(fV % 1) && kV - bV < LV) {
          if (bV = Math.floor(bV), kV = Math.ceil(kV), IV > 0) {
            for (; bV <= kV; ++bV)
              for (ZV = 1; ZV < fV; ++ZV)
                if (cV = bV < 0 ? ZV / pV(-bV) : ZV * pV(bV), !(cV < IV)) {
                  if (cV > SV) break;
                  TV.push(cV)
                }
          } else
            for (; bV <= kV; ++bV)
              for (ZV = fV - 1; ZV >= 1; --ZV)
                if (cV = bV > 0 ? ZV / pV(-bV) : ZV * pV(bV), !(cV < IV)) {
                  if (cV > SV) break;
                  TV.push(cV)
                } 2 * TV.length < LV && (TV = jV(IV, SV, LV))
        } else TV = jV(bV, kV, Math.min(kV - bV, LV)).map(pV);
        return gV ? TV.reverse() : TV
      }, XV.tickFormat = (VV, PV) => {
        if (null == VV && (VV = 10), null == PV && (PV = 10 === fV ? "s" : ","), "function" !== typeof PV && (fV % 1 || null != (PV = aX(PV)).precision || (PV.trim = !0), PV = oX(PV)), VV === 1 / 0) return PV;
        const IV = Math.max(1, fV * VV / XV.ticks().length);
        return VV => {
          let XV = VV / pV(Math.round(tV(VV)));
          return XV * fV < fV - .5 && (XV *= fV), XV <= IV ? PV(VV) : ""
        }
      }, XV.nice = () => PV(yX(PV(), {
        floor: VV => pV(Math.floor(tV(VV))),
        ceil: VV => pV(Math.ceil(tV(VV)))
      })), XV
    }

    function pP() {
      const VV = tP(FX()).domain([1, 10]);
      return VV.copy = () => OX(VV, pP()).base(VV.base()), WX.i.apply(VV, arguments), VV
    }

    function fP(VV) {
      return function(XV) {
        return Math.sign(XV) * Math.log1p(Math.abs(XV / VV))
      }
    }

    function IP(VV) {
      return function(XV) {
        return Math.sign(XV) * Math.expm1(Math.abs(XV)) * VV
      }
    }

    function SP(VV) {
      var XV = 1,
        PV = VV(fP(XV), IP(XV));
      return PV.constant = function(PV) {
        return arguments.length ? VV(fP(XV = +PV), IP(XV)) : XV
      }, RX(PV)
    }

    function gP() {
      var VV = SP(FX());
      return VV.copy = function() {
        return OX(VV, gP()).constant(VV.constant())
      }, WX.i.apply(VV, arguments)
    }
    QX = JX({
      thousands: ",",
      grouping: [3],
      currency: ["$", ""]
    }), oX = QX.format, hX = QX.formatPrefix;
    var jP = PV(7621);

    function ZP(VV) {
      return function(XV) {
        return XV < 0 ? -Math.pow(-XV, VV) : Math.pow(XV, VV)
      }
    }

    function cP(VV) {
      return VV < 0 ? -Math.sqrt(-VV) : Math.sqrt(VV)
    }

    function bP(VV) {
      return VV < 0 ? -VV * VV : VV * VV
    }

    function kP(VV) {
      var XV = VV(UX, UX),
        PV = 1;
      return XV.exponent = function(XV) {
        return arguments.length ? 1 === (PV = +XV) ? VV(UX, UX) : .5 === PV ? VV(cP, bP) : VV(ZP(PV), ZP(1 / PV)) : PV
      }, RX(XV)
    }

    function LP() {
      var VV = kP(FX());
      return VV.copy = function() {
        return OX(VV, LP()).exponent(VV.exponent())
      }, WX.i.apply(VV, arguments), VV
    }

    function TP() {
      return LP.apply(null, arguments).exponent(.5)
    }

    function wP(VV) {
      return Math.sign(VV) * VV * VV
    }

    function nP() {
      var VV, XV = KX(),
        PV = [0, 1],
        tV = !1;

      function pV(PV) {
        var pV = function(VV) {
          return Math.sign(VV) * Math.sqrt(Math.abs(VV))
        }(XV(PV));
        return isNaN(pV) ? VV : tV ? Math.round(pV) : pV
      }
      return pV.invert = function(VV) {
        return XV.invert(wP(VV))
      }, pV.domain = function(VV) {
        return arguments.length ? (XV.domain(VV), pV) : XV.domain()
      }, pV.range = function(VV) {
        return arguments.length ? (XV.range((PV = Array.from(VV, sX)).map(wP)), pV) : PV.slice()
      }, pV.rangeRound = function(VV) {
        return pV.range(VV).round(!0)
      }, pV.round = function(VV) {
        return arguments.length ? (tV = !!VV, pV) : tV
      }, pV.clamp = function(VV) {
        return arguments.length ? (XV.clamp(VV), pV) : XV.clamp()
      }, pV.unknown = function(XV) {
        return arguments.length ? (VV = XV, pV) : VV
      }, pV.copy = function() {
        return nP(XV.domain(), PV).round(tV).clamp(XV.clamp()).unknown(VV)
      }, WX.i.apply(pV, arguments), RX(pV)
    }

    function eP(VV, XV) {
      let PV;
      if (void 0 === XV)
        for (const tV of VV) null != tV && (PV < tV || void 0 === PV && tV >= tV) && (PV = tV);
      else {
        let tV = -1;
        for (let pV of VV) null != (pV = XV(pV, ++tV, VV)) && (PV < pV || void 0 === PV && pV >= pV) && (PV = pV)
      }
      return PV
    }

    function sP(VV, XV) {
      let PV;
      if (void 0 === XV)
        for (const tV of VV) null != tV && (PV > tV || void 0 === PV && tV >= tV) && (PV = tV);
      else {
        let tV = -1;
        for (let pV of VV) null != (pV = XV(pV, ++tV, VV)) && (PV > pV || void 0 === PV && pV >= pV) && (PV = pV)
      }
      return PV
    }

    function YP() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bV;
      if (VV === bV) return UP;
      if ("function" !== typeof VV) throw new TypeError("compare is not a function");
      return (XV, PV) => {
        const tV = VV(XV, PV);
        return tV || 0 === tV ? tV : (0 === VV(PV, PV)) - (0 === VV(XV, XV))
      }
    }

    function UP(VV, XV) {
      return (null == VV || !(VV >= VV)) - (null == XV || !(XV >= XV)) || (VV < XV ? -1 : VV > XV ? 1 : 0)
    }

    function CP(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1 / 0,
        pV = arguments.length > 4 ? arguments[4] : void 0;
      if (XV = Math.floor(XV), PV = Math.floor(Math.max(0, PV)), tV = Math.floor(Math.min(VV.length - 1, tV)), !(PV <= XV && XV <= tV)) return VV;
      for (pV = void 0 === pV ? UP : YP(pV); tV > PV;) {
        if (tV - PV > 600) {
          const fV = tV - PV + 1,
            IV = XV - PV + 1,
            SV = Math.log(fV),
            gV = .5 * Math.exp(2 * SV / 3),
            jV = .5 * Math.sqrt(SV * gV * (fV - gV) / fV) * (IV - fV / 2 < 0 ? -1 : 1);
          CP(VV, XV, Math.max(PV, Math.floor(XV - IV * gV / fV + jV)), Math.min(tV, Math.floor(XV + (fV - IV) * gV / fV + jV)), pV)
        }
        const fV = VV[XV];
        let IV = PV,
          SV = tV;
        for (lP(VV, PV, XV), pV(VV[tV], fV) > 0 && lP(VV, PV, tV); IV < SV;) {
          for (lP(VV, IV, SV), ++IV, --SV; pV(VV[IV], fV) < 0;) ++IV;
          for (; pV(VV[SV], fV) > 0;) --SV
        }
        0 === pV(VV[PV], fV) ? lP(VV, PV, SV) : (++SV, lP(VV, SV, tV)), SV <= XV && (PV = SV + 1), XV <= SV && (tV = SV - 1)
      }
      return VV
    }

    function lP(VV, XV, PV) {
      const tV = VV[XV];
      VV[XV] = VV[PV], VV[PV] = tV
    }

    function EP(VV, XV, PV) {
      if (VV = Float64Array.from(function*(VV, XV) {
          if (void 0 === XV)
            for (let PV of VV) null != PV && (PV = +PV) >= PV && (yield PV);
          else {
            let PV = -1;
            for (let tV of VV) null != (tV = XV(tV, ++PV, VV)) && (tV = +tV) >= tV && (yield tV)
          }
        }(VV, PV)), (tV = VV.length) && !isNaN(XV = +XV)) {
        if (XV <= 0 || tV < 2) return sP(VV);
        if (XV >= 1) return eP(VV);
        var tV, pV = (tV - 1) * XV,
          fV = Math.floor(pV),
          IV = eP(CP(VV, fV).subarray(0, fV + 1));
        return IV + (sP(VV.subarray(fV + 1)) - IV) * (pV - fV)
      }
    }

    function OP(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : wV;
      if ((tV = VV.length) && !isNaN(XV = +XV)) {
        if (XV <= 0 || tV < 2) return +PV(VV[0], 0, VV);
        if (XV >= 1) return +PV(VV[tV - 1], tV - 1, VV);
        var tV, pV = (tV - 1) * XV,
          fV = Math.floor(pV),
          IV = +PV(VV[fV], fV, VV);
        return IV + (+PV(VV[fV + 1], fV + 1, VV) - IV) * (pV - fV)
      }
    }

    function FP() {
      var VV, XV = [],
        PV = [],
        tV = [];

      function pV() {
        var VV = 0,
          pV = Math.max(1, PV.length);
        for (tV = new Array(pV - 1); ++VV < pV;) tV[VV - 1] = OP(XV, VV / pV);
        return fV
      }

      function fV(XV) {
        return null == XV || isNaN(XV = +XV) ? VV : PV[sV(tV, XV)]
      }
      return fV.invertExtent = function(VV) {
        var pV = PV.indexOf(VV);
        return pV < 0 ? [NaN, NaN] : [pV > 0 ? tV[pV - 1] : XV[0], pV < tV.length ? tV[pV] : XV[XV.length - 1]]
      }, fV.domain = function(VV) {
        if (!arguments.length) return XV.slice();
        XV = [];
        for (let PV of VV) null == PV || isNaN(PV = +PV) || XV.push(PV);
        return XV.sort(bV), pV()
      }, fV.range = function(VV) {
        return arguments.length ? (PV = Array.from(VV), pV()) : PV.slice()
      }, fV.unknown = function(XV) {
        return arguments.length ? (VV = XV, fV) : VV
      }, fV.quantiles = function() {
        return tV.slice()
      }, fV.copy = function() {
        return FP().domain(XV).range(PV).unknown(VV)
      }, WX.i.apply(fV, arguments)
    }

    function KP() {
      var VV, XV = 0,
        PV = 1,
        tV = 1,
        pV = [.5],
        fV = [0, 1];

      function IV(XV) {
        return null != XV && XV <= XV ? fV[sV(pV, XV, 0, tV)] : VV
      }

      function SV() {
        var VV = -1;
        for (pV = new Array(tV); ++VV < tV;) pV[VV] = ((VV + 1) * PV - (VV - tV) * XV) / (tV + 1);
        return IV
      }
      return IV.domain = function(VV) {
        return arguments.length ? ([XV, PV] = VV, XV = +XV, PV = +PV, SV()) : [XV, PV]
      }, IV.range = function(VV) {
        return arguments.length ? (tV = (fV = Array.from(VV)).length - 1, SV()) : fV.slice()
      }, IV.invertExtent = function(VV) {
        var IV = fV.indexOf(VV);
        return IV < 0 ? [NaN, NaN] : IV < 1 ? [XV, pV[0]] : IV >= tV ? [pV[tV - 1], PV] : [pV[IV - 1], pV[IV]]
      }, IV.unknown = function(XV) {
        return arguments.length ? (VV = XV, IV) : IV
      }, IV.thresholds = function() {
        return pV.slice()
      }, IV.copy = function() {
        return KP().domain([XV, PV]).range(fV).unknown(VV)
      }, WX.i.apply(RX(IV), arguments)
    }

    function rP() {
      var VV, XV = [.5],
        PV = [0, 1],
        tV = 1;

      function pV(pV) {
        return null != pV && pV <= pV ? PV[sV(XV, pV, 0, tV)] : VV
      }
      return pV.domain = function(VV) {
        return arguments.length ? (XV = Array.from(VV), tV = Math.min(XV.length, PV.length - 1), pV) : XV.slice()
      }, pV.range = function(VV) {
        return arguments.length ? (PV = Array.from(VV), tV = Math.min(XV.length, PV.length - 1), pV) : PV.slice()
      }, pV.invertExtent = function(VV) {
        var tV = PV.indexOf(VV);
        return [XV[tV - 1], XV[tV]]
      }, pV.unknown = function(XV) {
        return arguments.length ? (VV = XV, pV) : VV
      }, pV.copy = function() {
        return rP().domain(XV).range(PV).unknown(VV)
      }, WX.i.apply(pV, arguments)
    }
    const WP = 1e3,
      dP = 6e4,
      aP = 36e5,
      iP = 864e5,
      zP = 6048e5,
      uP = 2592e6,
      vP = 31536e6,
      DP = new Date,
      BP = new Date;

    function QP(VV, XV, PV, tV) {
      function pV(XV) {
        return VV(XV = 0 === arguments.length ? new Date : new Date(+XV)), XV
      }
      return pV.floor = XV => (VV(XV = new Date(+XV)), XV), pV.ceil = PV => (VV(PV = new Date(PV - 1)), XV(PV, 1), VV(PV), PV), pV.round = VV => {
        const XV = pV(VV),
          PV = pV.ceil(VV);
        return VV - XV < PV - VV ? XV : PV
      }, pV.offset = (VV, PV) => (XV(VV = new Date(+VV), null == PV ? 1 : Math.floor(PV)), VV), pV.range = (PV, tV, fV) => {
        const IV = [];
        if (PV = pV.ceil(PV), fV = null == fV ? 1 : Math.floor(fV), !(PV < tV) || !(fV > 0)) return IV;
        let SV;
        do {
          IV.push(SV = new Date(+PV)), XV(PV, fV), VV(PV)
        } while (SV < PV && PV < tV);
        return IV
      }, pV.filter = PV => QP((XV => {
        if (XV >= XV)
          for (; VV(XV), !PV(XV);) XV.setTime(XV - 1)
      }), ((VV, tV) => {
        if (VV >= VV)
          if (tV < 0)
            for (; ++tV <= 0;)
              for (; XV(VV, -1), !PV(VV););
          else
            for (; --tV >= 0;)
              for (; XV(VV, 1), !PV(VV););
      })), PV && (pV.count = (XV, tV) => (DP.setTime(+XV), BP.setTime(+tV), VV(DP), VV(BP), Math.floor(PV(DP, BP))), pV.every = VV => (VV = Math.floor(VV), isFinite(VV) && VV > 0 ? VV > 1 ? pV.filter(tV ? XV => tV(XV) % VV === 0 : XV => pV.count(0, XV) % VV === 0) : pV : null)), pV
    }
    const oP = QP((() => {}), ((VV, XV) => {
      VV.setTime(+VV + XV)
    }), ((VV, XV) => XV - VV));
    oP.every = VV => (VV = Math.floor(VV), isFinite(VV) && VV > 0 ? VV > 1 ? QP((XV => {
      XV.setTime(Math.floor(XV / VV) * VV)
    }), ((XV, PV) => {
      XV.setTime(+XV + PV * VV)
    }), ((XV, PV) => (PV - XV) / VV)) : oP : null);
    oP.range;
    const hP = QP((VV => {
        VV.setTime(VV - VV.getMilliseconds())
      }), ((VV, XV) => {
        VV.setTime(+VV + XV * WP)
      }), ((VV, XV) => (XV - VV) / WP), (VV => VV.getUTCSeconds())),
      qP = (hP.range, QP((VV => {
        VV.setTime(VV - VV.getMilliseconds() - VV.getSeconds() * WP)
      }), ((VV, XV) => {
        VV.setTime(+VV + XV * dP)
      }), ((VV, XV) => (XV - VV) / dP), (VV => VV.getMinutes()))),
      GP = (qP.range, QP((VV => {
        VV.setUTCSeconds(0, 0)
      }), ((VV, XV) => {
        VV.setTime(+VV + XV * dP)
      }), ((VV, XV) => (XV - VV) / dP), (VV => VV.getUTCMinutes()))),
      JP = (GP.range, QP((VV => {
        VV.setTime(VV - VV.getMilliseconds() - VV.getSeconds() * WP - VV.getMinutes() * dP)
      }), ((VV, XV) => {
        VV.setTime(+VV + XV * aP)
      }), ((VV, XV) => (XV - VV) / aP), (VV => VV.getHours()))),
      NP = (JP.range, QP((VV => {
        VV.setUTCMinutes(0, 0, 0)
      }), ((VV, XV) => {
        VV.setTime(+VV + XV * aP)
      }), ((VV, XV) => (XV - VV) / aP), (VV => VV.getUTCHours()))),
      RP = (NP.range, QP((VV => VV.setHours(0, 0, 0, 0)), ((VV, XV) => VV.setDate(VV.getDate() + XV)), ((VV, XV) => (XV - VV - (XV.getTimezoneOffset() - VV.getTimezoneOffset()) * dP) / iP), (VV => VV.getDate() - 1))),
      MP = (RP.range, QP((VV => {
        VV.setUTCHours(0, 0, 0, 0)
      }), ((VV, XV) => {
        VV.setUTCDate(VV.getUTCDate() + XV)
      }), ((VV, XV) => (XV - VV) / iP), (VV => VV.getUTCDate() - 1))),
      AP = (MP.range, QP((VV => {
        VV.setUTCHours(0, 0, 0, 0)
      }), ((VV, XV) => {
        VV.setUTCDate(VV.getUTCDate() + XV)
      }), ((VV, XV) => (XV - VV) / iP), (VV => Math.floor(VV / iP))));
    AP.range;

    function yP(VV) {
      return QP((XV => {
        XV.setDate(XV.getDate() - (XV.getDay() + 7 - VV) % 7), XV.setHours(0, 0, 0, 0)
      }), ((VV, XV) => {
        VV.setDate(VV.getDate() + 7 * XV)
      }), ((VV, XV) => (XV - VV - (XV.getTimezoneOffset() - VV.getTimezoneOffset()) * dP) / zP))
    }
    const xP = yP(0),
      HP = yP(1),
      mP = yP(2),
      Vt = yP(3),
      Xt = yP(4),
      Pt = yP(5),
      tt = yP(6);
    xP.range, HP.range, mP.range, Vt.range, Xt.range, Pt.range, tt.range;

    function pt(VV) {
      return QP((XV => {
        XV.setUTCDate(XV.getUTCDate() - (XV.getUTCDay() + 7 - VV) % 7), XV.setUTCHours(0, 0, 0, 0)
      }), ((VV, XV) => {
        VV.setUTCDate(VV.getUTCDate() + 7 * XV)
      }), ((VV, XV) => (XV - VV) / zP))
    }
    const ft = pt(0),
      It = pt(1),
      St = pt(2),
      gt = pt(3),
      jt = pt(4),
      Zt = pt(5),
      ct = pt(6),
      bt = (ft.range, It.range, St.range, gt.range, jt.range, Zt.range, ct.range, QP((VV => {
        VV.setDate(1), VV.setHours(0, 0, 0, 0)
      }), ((VV, XV) => {
        VV.setMonth(VV.getMonth() + XV)
      }), ((VV, XV) => XV.getMonth() - VV.getMonth() + 12 * (XV.getFullYear() - VV.getFullYear())), (VV => VV.getMonth()))),
      kt = (bt.range, QP((VV => {
        VV.setUTCDate(1), VV.setUTCHours(0, 0, 0, 0)
      }), ((VV, XV) => {
        VV.setUTCMonth(VV.getUTCMonth() + XV)
      }), ((VV, XV) => XV.getUTCMonth() - VV.getUTCMonth() + 12 * (XV.getUTCFullYear() - VV.getUTCFullYear())), (VV => VV.getUTCMonth()))),
      Lt = (kt.range, QP((VV => {
        VV.setMonth(0, 1), VV.setHours(0, 0, 0, 0)
      }), ((VV, XV) => {
        VV.setFullYear(VV.getFullYear() + XV)
      }), ((VV, XV) => XV.getFullYear() - VV.getFullYear()), (VV => VV.getFullYear())));
    Lt.every = VV => isFinite(VV = Math.floor(VV)) && VV > 0 ? QP((XV => {
      XV.setFullYear(Math.floor(XV.getFullYear() / VV) * VV), XV.setMonth(0, 1), XV.setHours(0, 0, 0, 0)
    }), ((XV, PV) => {
      XV.setFullYear(XV.getFullYear() + PV * VV)
    })) : null;
    Lt.range;
    const Tt = QP((VV => {
      VV.setUTCMonth(0, 1), VV.setUTCHours(0, 0, 0, 0)
    }), ((VV, XV) => {
      VV.setUTCFullYear(VV.getUTCFullYear() + XV)
    }), ((VV, XV) => XV.getUTCFullYear() - VV.getUTCFullYear()), (VV => VV.getUTCFullYear()));
    Tt.every = VV => isFinite(VV = Math.floor(VV)) && VV > 0 ? QP((XV => {
      XV.setUTCFullYear(Math.floor(XV.getUTCFullYear() / VV) * VV), XV.setUTCMonth(0, 1), XV.setUTCHours(0, 0, 0, 0)
    }), ((XV, PV) => {
      XV.setUTCFullYear(XV.getUTCFullYear() + PV * VV)
    })) : null;
    Tt.range;

    function wt(VV, XV, PV, tV, pV, fV) {
      const IV = [
        [hP, 1, WP],
        [hP, 5, 5e3],
        [hP, 15, 15e3],
        [hP, 30, 3e4],
        [fV, 1, dP],
        [fV, 5, 3e5],
        [fV, 15, 9e5],
        [fV, 30, 18e5],
        [pV, 1, aP],
        [pV, 3, 108e5],
        [pV, 6, 216e5],
        [pV, 12, 432e5],
        [tV, 1, iP],
        [tV, 2, 1728e5],
        [PV, 1, zP],
        [XV, 1, uP],
        [XV, 3, 7776e6],
        [VV, 1, vP]
      ];

      function SV(XV, PV, tV) {
        const pV = Math.abs(PV - XV) / tV,
          fV = LV((VV => {
            let [, , XV] = VV;
            return XV
          })).right(IV, pV);
        if (fV === IV.length) return VV.every(cV(XV / vP, PV / vP, tV));
        if (0 === fV) return oP.every(Math.max(cV(XV, PV, tV), 1));
        const [SV, gV] = IV[pV / IV[fV - 1][2] < IV[fV][2] / pV ? fV - 1 : fV];
        return SV.every(gV)
      }
      return [function(VV, XV, PV) {
        const tV = XV < VV;
        tV && ([VV, XV] = [XV, VV]);
        const pV = PV && "function" === typeof PV.range ? PV : SV(VV, XV, PV),
          fV = pV ? pV.range(VV, +XV + 1) : [];
        return tV ? fV.reverse() : fV
      }, SV]
    }
    const [nt, et] = wt(Tt, kt, ft, AP, NP, GP), [st, Yt] = wt(Lt, bt, xP, RP, JP, qP);

    function Ut(VV) {
      if (0 <= VV.y && VV.y < 100) {
        var XV = new Date(-1, VV.m, VV.d, VV.H, VV.M, VV.S, VV.L);
        return XV.setFullYear(VV.y), XV
      }
      return new Date(VV.y, VV.m, VV.d, VV.H, VV.M, VV.S, VV.L)
    }

    function Ct(VV) {
      if (0 <= VV.y && VV.y < 100) {
        var XV = new Date(Date.UTC(-1, VV.m, VV.d, VV.H, VV.M, VV.S, VV.L));
        return XV.setUTCFullYear(VV.y), XV
      }
      return new Date(Date.UTC(VV.y, VV.m, VV.d, VV.H, VV.M, VV.S, VV.L))
    }

    function lt(VV, XV, PV) {
      return {
        y: VV,
        m: XV,
        d: PV,
        H: 0,
        M: 0,
        S: 0,
        L: 0
      }
    }
    var Et, Ot, Ft, Kt = {
        "-": "",
        _: " ",
        0: "0"
      },
      rt = /^\s*\d+/,
      Wt = /^%/,
      dt = /[\\^$*+?|[\]().{}]/g;

    function it(VV, XV, PV) {
      var tV = VV < 0 ? "-" : "",
        pV = (tV ? -VV : VV) + "",
        fV = pV.length;
      return tV + (fV < PV ? new Array(PV - fV + 1).join(XV) + pV : pV)
    }

    function zt(VV) {
      return VV.replace(dt, "\\$&")
    }

    function ut(VV) {
      return new RegExp("^(?:" + VV.map(zt).join("|") + ")", "i")
    }

    function vt(VV) {
      return new Map(VV.map(((VV, XV) => [VV.toLowerCase(), XV])))
    }

    function Dt(VV, XV, PV) {
      var tV = rt.exec(XV.slice(PV, PV + 1));
      return tV ? (VV.w = +tV[0], PV + tV[0].length) : -1
    }

    function Bt(VV, XV, PV) {
      var tV = rt.exec(XV.slice(PV, PV + 1));
      return tV ? (VV.u = +tV[0], PV + tV[0].length) : -1
    }

    function Qt(VV, XV, PV) {
      var tV = rt.exec(XV.slice(PV, PV + 2));
      return tV ? (VV.U = +tV[0], PV + tV[0].length) : -1
    }

    function ot(VV, XV, PV) {
      var tV = rt.exec(XV.slice(PV, PV + 2));
      return tV ? (VV.V = +tV[0], PV + tV[0].length) : -1
    }

    function ht(VV, XV, PV) {
      var tV = rt.exec(XV.slice(PV, PV + 2));
      return tV ? (VV.W = +tV[0], PV + tV[0].length) : -1
    }

    function qt(VV, XV, PV) {
      var tV = rt.exec(XV.slice(PV, PV + 4));
      return tV ? (VV.y = +tV[0], PV + tV[0].length) : -1
    }

    function Gt(VV, XV, PV) {
      var tV = rt.exec(XV.slice(PV, PV + 2));
      return tV ? (VV.y = +tV[0] + (+tV[0] > 68 ? 1900 : 2e3), PV + tV[0].length) : -1
    }

    function Jt(VV, XV, PV) {
      var tV = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(XV.slice(PV, PV + 6));
      return tV ? (VV.Z = tV[1] ? 0 : -(tV[2] + (tV[3] || "00")), PV + tV[0].length) : -1
    }

    function Nt(VV, XV, PV) {
      var tV = rt.exec(XV.slice(PV, PV + 1));
      return tV ? (VV.q = 3 * tV[0] - 3, PV + tV[0].length) : -1
    }

    function Rt(VV, XV, PV) {
      var tV = rt.exec(XV.slice(PV, PV + 2));
      return tV ? (VV.m = tV[0] - 1, PV + tV[0].length) : -1
    }

    function Mt(VV, XV, PV) {
      var tV = rt.exec(XV.slice(PV, PV + 2));
      return tV ? (VV.d = +tV[0], PV + tV[0].length) : -1
    }

    function At(VV, XV, PV) {
      var tV = rt.exec(XV.slice(PV, PV + 3));
      return tV ? (VV.m = 0, VV.d = +tV[0], PV + tV[0].length) : -1
    }

    function yt(VV, XV, PV) {
      var tV = rt.exec(XV.slice(PV, PV + 2));
      return tV ? (VV.H = +tV[0], PV + tV[0].length) : -1
    }

    function xt(VV, XV, PV) {
      var tV = rt.exec(XV.slice(PV, PV + 2));
      return tV ? (VV.M = +tV[0], PV + tV[0].length) : -1
    }

    function Ht(VV, XV, PV) {
      var tV = rt.exec(XV.slice(PV, PV + 2));
      return tV ? (VV.S = +tV[0], PV + tV[0].length) : -1
    }

    function mt(VV, XV, PV) {
      var tV = rt.exec(XV.slice(PV, PV + 3));
      return tV ? (VV.L = +tV[0], PV + tV[0].length) : -1
    }

    function Vp(VV, XV, PV) {
      var tV = rt.exec(XV.slice(PV, PV + 6));
      return tV ? (VV.L = Math.floor(tV[0] / 1e3), PV + tV[0].length) : -1
    }

    function Xp(VV, XV, PV) {
      var tV = Wt.exec(XV.slice(PV, PV + 1));
      return tV ? PV + tV[0].length : -1
    }

    function Pp(VV, XV, PV) {
      var tV = rt.exec(XV.slice(PV));
      return tV ? (VV.Q = +tV[0], PV + tV[0].length) : -1
    }

    function tp(VV, XV, PV) {
      var tV = rt.exec(XV.slice(PV));
      return tV ? (VV.s = +tV[0], PV + tV[0].length) : -1
    }

    function pp(VV, XV) {
      return it(VV.getDate(), XV, 2)
    }

    function fp(VV, XV) {
      return it(VV.getHours(), XV, 2)
    }

    function Ip(VV, XV) {
      return it(VV.getHours() % 12 || 12, XV, 2)
    }

    function Sp(VV, XV) {
      return it(1 + RP.count(Lt(VV), VV), XV, 3)
    }

    function gp(VV, XV) {
      return it(VV.getMilliseconds(), XV, 3)
    }

    function jp(VV, XV) {
      return gp(VV, XV) + "000"
    }

    function Zp(VV, XV) {
      return it(VV.getMonth() + 1, XV, 2)
    }

    function cp(VV, XV) {
      return it(VV.getMinutes(), XV, 2)
    }

    function bp(VV, XV) {
      return it(VV.getSeconds(), XV, 2)
    }

    function kp(VV) {
      var XV = VV.getDay();
      return 0 === XV ? 7 : XV
    }

    function Lp(VV, XV) {
      return it(xP.count(Lt(VV) - 1, VV), XV, 2)
    }

    function Tp(VV) {
      var XV = VV.getDay();
      return XV >= 4 || 0 === XV ? Xt(VV) : Xt.ceil(VV)
    }

    function wp(VV, XV) {
      return VV = Tp(VV), it(Xt.count(Lt(VV), VV) + (4 === Lt(VV).getDay()), XV, 2)
    }

    function np(VV) {
      return VV.getDay()
    }

    function ep(VV, XV) {
      return it(HP.count(Lt(VV) - 1, VV), XV, 2)
    }

    function sp(VV, XV) {
      return it(VV.getFullYear() % 100, XV, 2)
    }

    function Yp(VV, XV) {
      return it((VV = Tp(VV)).getFullYear() % 100, XV, 2)
    }

    function Up(VV, XV) {
      return it(VV.getFullYear() % 1e4, XV, 4)
    }

    function Cp(VV, XV) {
      var PV = VV.getDay();
      return it((VV = PV >= 4 || 0 === PV ? Xt(VV) : Xt.ceil(VV)).getFullYear() % 1e4, XV, 4)
    }

    function lp(VV) {
      var XV = VV.getTimezoneOffset();
      return (XV > 0 ? "-" : (XV *= -1, "+")) + it(XV / 60 | 0, "0", 2) + it(XV % 60, "0", 2)
    }

    function Ep(VV, XV) {
      return it(VV.getUTCDate(), XV, 2)
    }

    function Op(VV, XV) {
      return it(VV.getUTCHours(), XV, 2)
    }

    function Fp(VV, XV) {
      return it(VV.getUTCHours() % 12 || 12, XV, 2)
    }

    function Kp(VV, XV) {
      return it(1 + MP.count(Tt(VV), VV), XV, 3)
    }

    function rp(VV, XV) {
      return it(VV.getUTCMilliseconds(), XV, 3)
    }

    function Wp(VV, XV) {
      return rp(VV, XV) + "000"
    }

    function dp(VV, XV) {
      return it(VV.getUTCMonth() + 1, XV, 2)
    }

    function ap(VV, XV) {
      return it(VV.getUTCMinutes(), XV, 2)
    }

    function ip(VV, XV) {
      return it(VV.getUTCSeconds(), XV, 2)
    }

    function zp(VV) {
      var XV = VV.getUTCDay();
      return 0 === XV ? 7 : XV
    }

    function vp(VV, XV) {
      return it(ft.count(Tt(VV) - 1, VV), XV, 2)
    }

    function Dp(VV) {
      var XV = VV.getUTCDay();
      return XV >= 4 || 0 === XV ? jt(VV) : jt.ceil(VV)
    }

    function Bp(VV, XV) {
      return VV = Dp(VV), it(jt.count(Tt(VV), VV) + (4 === Tt(VV).getUTCDay()), XV, 2)
    }

    function Qp(VV) {
      return VV.getUTCDay()
    }

    function op(VV, XV) {
      return it(It.count(Tt(VV) - 1, VV), XV, 2)
    }

    function hp(VV, XV) {
      return it(VV.getUTCFullYear() % 100, XV, 2)
    }

    function qp(VV, XV) {
      return it((VV = Dp(VV)).getUTCFullYear() % 100, XV, 2)
    }

    function Gp(VV, XV) {
      return it(VV.getUTCFullYear() % 1e4, XV, 4)
    }

    function Jp(VV, XV) {
      var PV = VV.getUTCDay();
      return it((VV = PV >= 4 || 0 === PV ? jt(VV) : jt.ceil(VV)).getUTCFullYear() % 1e4, XV, 4)
    }

    function Np() {
      return "+0000"
    }

    function Rp() {
      return "%"
    }

    function Mp(VV) {
      return +VV
    }

    function Ap(VV) {
      return Math.floor(+VV / 1e3)
    }

    function yp(VV) {
      return new Date(VV)
    }

    function xp(VV) {
      return VV instanceof Date ? +VV : +new Date(+VV)
    }

    function Hp(VV, XV, PV, tV, pV, fV, IV, SV, gV, jV) {
      var ZV = KX(),
        cV = ZV.invert,
        bV = ZV.domain,
        kV = jV(".%L"),
        LV = jV(":%S"),
        TV = jV("%I:%M"),
        wV = jV("%I %p"),
        nV = jV("%a %d"),
        eV = jV("%b %d"),
        sV = jV("%B"),
        YV = jV("%Y");

      function UV(VV) {
        return (gV(VV) < VV ? kV : SV(VV) < VV ? LV : IV(VV) < VV ? TV : fV(VV) < VV ? wV : tV(VV) < VV ? pV(VV) < VV ? nV : eV : PV(VV) < VV ? sV : YV)(VV)
      }
      return ZV.invert = function(VV) {
        return new Date(cV(VV))
      }, ZV.domain = function(VV) {
        return arguments.length ? bV(Array.from(VV, xp)) : bV().map(yp)
      }, ZV.ticks = function(XV) {
        var PV = bV();
        return VV(PV[0], PV[PV.length - 1], null == XV ? 10 : XV)
      }, ZV.tickFormat = function(VV, XV) {
        return null == XV ? UV : jV(XV)
      }, ZV.nice = function(VV) {
        var PV = bV();
        return VV && "function" === typeof VV.range || (VV = XV(PV[0], PV[PV.length - 1], null == VV ? 10 : VV)), VV ? bV(yX(PV, VV)) : ZV
      }, ZV.copy = function() {
        return OX(ZV, Hp(VV, XV, PV, tV, pV, fV, IV, SV, gV, jV))
      }, ZV
    }

    function mp() {
      return WX.i.apply(Hp(st, Yt, Lt, bt, xP, RP, JP, qP, hP, Ot).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments)
    }

    function Vf() {
      return WX.i.apply(Hp(nt, et, Tt, kt, ft, MP, NP, GP, hP, Ft).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]), arguments)
    }

    function Xf() {
      var VV, XV, PV, tV, pV, fV = 0,
        IV = 1,
        SV = UX,
        gV = !1;

      function jV(XV) {
        return null == XV || isNaN(XV = +XV) ? pV : SV(0 === PV ? .5 : (XV = (tV(XV) - VV) * PV, gV ? Math.max(0, Math.min(1, XV)) : XV))
      }

      function ZV(VV) {
        return function(XV) {
          var PV, tV;
          return arguments.length ? ([PV, tV] = XV, SV = VV(PV, tV), jV) : [SV(0), SV(1)]
        }
      }
      return jV.domain = function(pV) {
          return arguments.length ? ([fV, IV] = pV, VV = tV(fV = +fV), XV = tV(IV = +IV), PV = VV === XV ? 0 : 1 / (XV - VV), jV) : [fV, IV]
        }, jV.clamp = function(VV) {
          return arguments.length ? (gV = !!VV, jV) : gV
        }, jV.interpolator = function(VV) {
          return arguments.length ? (SV = VV, jV) : SV
        }, jV.range = ZV(nX), jV.rangeRound = ZV(eX), jV.unknown = function(VV) {
          return arguments.length ? (pV = VV, jV) : pV
        },
        function(pV) {
          return tV = pV, VV = pV(fV), XV = pV(IV), PV = VV === XV ? 0 : 1 / (XV - VV), jV
        }
    }

    function Pf(VV, XV) {
      return XV.domain(VV.domain()).interpolator(VV.interpolator()).clamp(VV.clamp()).unknown(VV.unknown())
    }

    function tf() {
      var VV = RX(Xf()(UX));
      return VV.copy = function() {
        return Pf(VV, tf())
      }, WX.e.apply(VV, arguments)
    }

    function pf() {
      var VV = tP(Xf()).domain([1, 10]);
      return VV.copy = function() {
        return Pf(VV, pf()).base(VV.base())
      }, WX.e.apply(VV, arguments)
    }

    function ff() {
      var VV = SP(Xf());
      return VV.copy = function() {
        return Pf(VV, ff()).constant(VV.constant())
      }, WX.e.apply(VV, arguments)
    }

    function If() {
      var VV = kP(Xf());
      return VV.copy = function() {
        return Pf(VV, If()).exponent(VV.exponent())
      }, WX.e.apply(VV, arguments)
    }

    function Sf() {
      return If.apply(null, arguments).exponent(.5)
    }

    function gf() {
      var VV = [],
        XV = UX;

      function PV(PV) {
        if (null != PV && !isNaN(PV = +PV)) return XV((sV(VV, PV, 1) - 1) / (VV.length - 1))
      }
      return PV.domain = function(XV) {
        if (!arguments.length) return VV.slice();
        VV = [];
        for (let PV of XV) null == PV || isNaN(PV = +PV) || VV.push(PV);
        return VV.sort(bV), PV
      }, PV.interpolator = function(VV) {
        return arguments.length ? (XV = VV, PV) : XV
      }, PV.range = function() {
        return VV.map(((PV, tV) => XV(tV / (VV.length - 1))))
      }, PV.quantiles = function(XV) {
        return Array.from({
          length: XV + 1
        }, ((PV, tV) => EP(VV, tV / XV)))
      }, PV.copy = function() {
        return gf(XV).domain(VV)
      }, WX.e.apply(PV, arguments)
    }

    function jf() {
      var VV, XV, PV, tV, pV, fV, IV, SV = 0,
        gV = .5,
        jV = 1,
        ZV = 1,
        cV = UX,
        bV = !1;

      function kV(VV) {
        return isNaN(VV = +VV) ? IV : (VV = .5 + ((VV = +fV(VV)) - XV) * (ZV * VV < ZV * XV ? tV : pV), cV(bV ? Math.max(0, Math.min(1, VV)) : VV))
      }

      function LV(VV) {
        return function(XV) {
          var PV, tV, pV;
          return arguments.length ? ([PV, tV, pV] = XV, cV = function(VV, XV) {
            void 0 === XV && (XV = VV, VV = nX);
            for (var PV = 0, tV = XV.length - 1, pV = XV[0], fV = new Array(tV < 0 ? 0 : tV); PV < tV;) fV[PV] = VV(pV, pV = XV[++PV]);
            return function(VV) {
              var XV = Math.max(0, Math.min(tV - 1, Math.floor(VV *= tV)));
              return fV[XV](VV - XV)
            }
          }(VV, [PV, tV, pV]), kV) : [cV(0), cV(.5), cV(1)]
        }
      }
      return kV.domain = function(IV) {
          return arguments.length ? ([SV, gV, jV] = IV, VV = fV(SV = +SV), XV = fV(gV = +gV), PV = fV(jV = +jV), tV = VV === XV ? 0 : .5 / (XV - VV), pV = XV === PV ? 0 : .5 / (PV - XV), ZV = XV < VV ? -1 : 1, kV) : [SV, gV, jV]
        }, kV.clamp = function(VV) {
          return arguments.length ? (bV = !!VV, kV) : bV
        }, kV.interpolator = function(VV) {
          return arguments.length ? (cV = VV, kV) : cV
        }, kV.range = LV(nX), kV.rangeRound = LV(eX), kV.unknown = function(VV) {
          return arguments.length ? (IV = VV, kV) : IV
        },
        function(IV) {
          return fV = IV, VV = IV(SV), XV = IV(gV), PV = IV(jV), tV = VV === XV ? 0 : .5 / (XV - VV), pV = XV === PV ? 0 : .5 / (PV - XV), ZV = XV < VV ? -1 : 1, kV
        }
    }

    function Zf() {
      var VV = RX(jf()(UX));
      return VV.copy = function() {
        return Pf(VV, Zf())
      }, WX.e.apply(VV, arguments)
    }

    function bf() {
      var VV = tP(jf()).domain([.1, 1, 10]);
      return VV.copy = function() {
        return Pf(VV, bf()).base(VV.base())
      }, WX.e.apply(VV, arguments)
    }

    function kf() {
      var VV = SP(jf());
      return VV.copy = function() {
        return Pf(VV, kf()).constant(VV.constant())
      }, WX.e.apply(VV, arguments)
    }

    function Lf() {
      var VV = kP(jf());
      return VV.copy = function() {
        return Pf(VV, Lf()).exponent(VV.exponent())
      }, WX.e.apply(VV, arguments)
    }

    function Tf() {
      return Lf.apply(null, arguments).exponent(.5)
    }

    function wf(VV, XV) {
      if ((pV = VV.length) > 1)
        for (var PV, tV, pV, fV = 1, IV = VV[XV[0]], SV = IV.length; fV < pV; ++fV)
          for (tV = IV, IV = VV[XV[fV]], PV = 0; PV < SV; ++PV) IV[PV][1] += IV[PV][0] = isNaN(tV[PV][1]) ? tV[PV][0] : tV[PV][1]
    }! function(VV) {
      Et = function(VV) {
        var XV = VV.dateTime,
          PV = VV.date,
          tV = VV.time,
          pV = VV.periods,
          fV = VV.days,
          IV = VV.shortDays,
          SV = VV.months,
          gV = VV.shortMonths,
          jV = ut(pV),
          ZV = vt(pV),
          cV = ut(fV),
          bV = vt(fV),
          kV = ut(IV),
          LV = vt(IV),
          TV = ut(SV),
          wV = vt(SV),
          nV = ut(gV),
          eV = vt(gV),
          sV = {
            a: function(VV) {
              return IV[VV.getDay()]
            },
            A: function(VV) {
              return fV[VV.getDay()]
            },
            b: function(VV) {
              return gV[VV.getMonth()]
            },
            B: function(VV) {
              return SV[VV.getMonth()]
            },
            c: null,
            d: pp,
            e: pp,
            f: jp,
            g: Yp,
            G: Cp,
            H: fp,
            I: Ip,
            j: Sp,
            L: gp,
            m: Zp,
            M: cp,
            p: function(VV) {
              return pV[+(VV.getHours() >= 12)]
            },
            q: function(VV) {
              return 1 + ~~(VV.getMonth() / 3)
            },
            Q: Mp,
            s: Ap,
            S: bp,
            u: kp,
            U: Lp,
            V: wp,
            w: np,
            W: ep,
            x: null,
            X: null,
            y: sp,
            Y: Up,
            Z: lp,
            "%": Rp
          },
          YV = {
            a: function(VV) {
              return IV[VV.getUTCDay()]
            },
            A: function(VV) {
              return fV[VV.getUTCDay()]
            },
            b: function(VV) {
              return gV[VV.getUTCMonth()]
            },
            B: function(VV) {
              return SV[VV.getUTCMonth()]
            },
            c: null,
            d: Ep,
            e: Ep,
            f: Wp,
            g: qp,
            G: Jp,
            H: Op,
            I: Fp,
            j: Kp,
            L: rp,
            m: dp,
            M: ap,
            p: function(VV) {
              return pV[+(VV.getUTCHours() >= 12)]
            },
            q: function(VV) {
              return 1 + ~~(VV.getUTCMonth() / 3)
            },
            Q: Mp,
            s: Ap,
            S: ip,
            u: zp,
            U: vp,
            V: Bp,
            w: Qp,
            W: op,
            x: null,
            X: null,
            y: hp,
            Y: Gp,
            Z: Np,
            "%": Rp
          },
          UV = {
            a: function(VV, XV, PV) {
              var tV = kV.exec(XV.slice(PV));
              return tV ? (VV.w = LV.get(tV[0].toLowerCase()), PV + tV[0].length) : -1
            },
            A: function(VV, XV, PV) {
              var tV = cV.exec(XV.slice(PV));
              return tV ? (VV.w = bV.get(tV[0].toLowerCase()), PV + tV[0].length) : -1
            },
            b: function(VV, XV, PV) {
              var tV = nV.exec(XV.slice(PV));
              return tV ? (VV.m = eV.get(tV[0].toLowerCase()), PV + tV[0].length) : -1
            },
            B: function(VV, XV, PV) {
              var tV = TV.exec(XV.slice(PV));
              return tV ? (VV.m = wV.get(tV[0].toLowerCase()), PV + tV[0].length) : -1
            },
            c: function(VV, PV, tV) {
              return EV(VV, XV, PV, tV)
            },
            d: Mt,
            e: Mt,
            f: Vp,
            g: Gt,
            G: qt,
            H: yt,
            I: yt,
            j: At,
            L: mt,
            m: Rt,
            M: xt,
            p: function(VV, XV, PV) {
              var tV = jV.exec(XV.slice(PV));
              return tV ? (VV.p = ZV.get(tV[0].toLowerCase()), PV + tV[0].length) : -1
            },
            q: Nt,
            Q: Pp,
            s: tp,
            S: Ht,
            u: Bt,
            U: Qt,
            V: ot,
            w: Dt,
            W: ht,
            x: function(VV, XV, tV) {
              return EV(VV, PV, XV, tV)
            },
            X: function(VV, XV, PV) {
              return EV(VV, tV, XV, PV)
            },
            y: Gt,
            Y: qt,
            Z: Jt,
            "%": Xp
          };

        function CV(VV, XV) {
          return function(PV) {
            var tV, pV, fV, IV = [],
              SV = -1,
              gV = 0,
              jV = VV.length;
            for (PV instanceof Date || (PV = new Date(+PV)); ++SV < jV;) 37 === VV.charCodeAt(SV) && (IV.push(VV.slice(gV, SV)), null != (pV = Kt[tV = VV.charAt(++SV)]) ? tV = VV.charAt(++SV) : pV = "e" === tV ? " " : "0", (fV = XV[tV]) && (tV = fV(PV, pV)), IV.push(tV), gV = SV + 1);
            return IV.push(VV.slice(gV, SV)), IV.join("")
          }
        }

        function lV(VV, XV) {
          return function(PV) {
            var tV, pV, fV = lt(1900, void 0, 1);
            if (EV(fV, VV, PV += "", 0) != PV.length) return null;
            if ("Q" in fV) return new Date(fV.Q);
            if ("s" in fV) return new Date(1e3 * fV.s + ("L" in fV ? fV.L : 0));
            if (XV && !("Z" in fV) && (fV.Z = 0), "p" in fV && (fV.H = fV.H % 12 + 12 * fV.p), void 0 === fV.m && (fV.m = "q" in fV ? fV.q : 0), "V" in fV) {
              if (fV.V < 1 || fV.V > 53) return null;
              "w" in fV || (fV.w = 1), "Z" in fV ? (pV = (tV = Ct(lt(fV.y, 0, 1))).getUTCDay(), tV = pV > 4 || 0 === pV ? It.ceil(tV) : It(tV), tV = MP.offset(tV, 7 * (fV.V - 1)), fV.y = tV.getUTCFullYear(), fV.m = tV.getUTCMonth(), fV.d = tV.getUTCDate() + (fV.w + 6) % 7) : (pV = (tV = Ut(lt(fV.y, 0, 1))).getDay(), tV = pV > 4 || 0 === pV ? HP.ceil(tV) : HP(tV), tV = RP.offset(tV, 7 * (fV.V - 1)), fV.y = tV.getFullYear(), fV.m = tV.getMonth(), fV.d = tV.getDate() + (fV.w + 6) % 7)
            } else("W" in fV || "U" in fV) && ("w" in fV || (fV.w = "u" in fV ? fV.u % 7 : "W" in fV ? 1 : 0), pV = "Z" in fV ? Ct(lt(fV.y, 0, 1)).getUTCDay() : Ut(lt(fV.y, 0, 1)).getDay(), fV.m = 0, fV.d = "W" in fV ? (fV.w + 6) % 7 + 7 * fV.W - (pV + 5) % 7 : fV.w + 7 * fV.U - (pV + 6) % 7);
            return "Z" in fV ? (fV.H += fV.Z / 100 | 0, fV.M += fV.Z % 100, Ct(fV)) : Ut(fV)
          }
        }

        function EV(VV, XV, PV, tV) {
          for (var pV, fV, IV = 0, SV = XV.length, gV = PV.length; IV < SV;) {
            if (tV >= gV) return -1;
            if (37 === (pV = XV.charCodeAt(IV++))) {
              if (pV = XV.charAt(IV++), !(fV = UV[pV in Kt ? XV.charAt(IV++) : pV]) || (tV = fV(VV, PV, tV)) < 0) return -1
            } else if (pV != PV.charCodeAt(tV++)) return -1
          }
          return tV
        }
        return sV.x = CV(PV, sV), sV.X = CV(tV, sV), sV.c = CV(XV, sV), YV.x = CV(PV, YV), YV.X = CV(tV, YV), YV.c = CV(XV, YV), {
          format: function(VV) {
            var XV = CV(VV += "", sV);
            return XV.toString = function() {
              return VV
            }, XV
          },
          parse: function(VV) {
            var XV = lV(VV += "", !1);
            return XV.toString = function() {
              return VV
            }, XV
          },
          utcFormat: function(VV) {
            var XV = CV(VV += "", YV);
            return XV.toString = function() {
              return VV
            }, XV
          },
          utcParse: function(VV) {
            var XV = lV(VV += "", !0);
            return XV.toString = function() {
              return VV
            }, XV
          }
        }
      }(VV), Ot = Et.format, Et.parse, Ft = Et.utcFormat, Et.utcParse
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
    var nf = PV(7686),
      ef = PV(7566);

    function sf(VV) {
      for (var XV = VV.length, PV = new Array(XV); --XV >= 0;) PV[XV] = XV;
      return PV
    }

    function Yf(VV, XV) {
      return VV[XV]
    }

    function Uf(VV) {
      const XV = [];
      return XV.key = VV, XV
    }
    var Cf = PV(7629),
      lf = PV.n(Cf),
      Ef = PV(7640),
      Of = PV.n(Ef),
      Ff = PV(6865),
      Kf = PV.n(Ff),
      rf = PV(6723),
      Wf = PV.n(rf),
      df = PV(6619),
      af = PV.n(df),
      zf = PV(6634),
      uf = PV.n(zf),
      vf = PV(7651),
      Df = PV.n(vf),
      Bf = PV(6627),
      Qf = PV.n(Bf),
      of = PV(7530),
      hf = PV.n(of),
      qf = PV(7659),
      Gf = PV.n(qf),
      Jf = PV(6958),
      Nf = PV.n(Jf),
      Rf = PV(7668),
      Mf = PV.n(Rf);

    function Af(VV) {
      return function(VV) {
        if (Array.isArray(VV)) return yf(VV)
      }(VV) || function(VV) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(VV)) return Array.from(VV)
      }(VV) || function(VV, XV) {
        if (!VV) return;
        if ("string" === typeof VV) return yf(VV, XV);
        var PV = Object.prototype.toString.call(VV).slice(8, -1);
        "Object" === PV && VV.constructor && (PV = VV.constructor.name);
        if ("Map" === PV || "Set" === PV) return Array.from(VV);
        if ("Arguments" === PV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(PV)) return yf(VV, XV)
      }(VV) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function yf(VV, XV) {
      (null == XV || XV > VV.length) && (XV = VV.length);
      for (var PV = 0, tV = new Array(XV); PV < XV; PV++) tV[PV] = VV[PV];
      return tV
    }
    var xf = function(VV) {
        return VV
      },
      Hf = {
        "@@functional/placeholder": !0
      },
      mf = function(VV) {
        return VV === Hf
      },
      VI = function(VV) {
        return function XV() {
          return 0 === arguments.length || 1 === arguments.length && mf(arguments.length <= 0 ? void 0 : arguments[0]) ? XV : VV.apply(void 0, arguments)
        }
      },
      XI = function VV(XV, PV) {
        return 1 === XV ? PV : VI((function() {
          for (var tV = arguments.length, pV = new Array(tV), fV = 0; fV < tV; fV++) pV[fV] = arguments[fV];
          var IV = pV.filter((function(VV) {
            return VV !== Hf
          })).length;
          return IV >= XV ? PV.apply(void 0, pV) : VV(XV - IV, VI((function() {
            for (var VV = arguments.length, XV = new Array(VV), tV = 0; tV < VV; tV++) XV[tV] = arguments[tV];
            var fV = pV.map((function(VV) {
              return mf(VV) ? XV.shift() : VV
            }));
            return PV.apply(void 0, Af(fV).concat(XV))
          })))
        }))
      },
      PI = function(VV) {
        return XI(VV.length, VV)
      },
      tI = function(VV, XV) {
        for (var PV = [], tV = VV; tV < XV; ++tV) PV[tV - VV] = tV;
        return PV
      },
      pI = PI((function(VV, XV) {
        return Array.isArray(XV) ? XV.map(VV) : Object.keys(XV).map((function(VV) {
          return XV[VV]
        })).map(VV)
      })),
      fI = function() {
        for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
        if (!XV.length) return xf;
        var tV = XV.reverse(),
          pV = tV[0],
          fV = tV.slice(1);
        return function() {
          return fV.reduce((function(VV, XV) {
            return XV(VV)
          }), pV.apply(void 0, arguments))
        }
      },
      II = function(VV) {
        return Array.isArray(VV) ? VV.reverse() : VV.split("").reverse.join("")
      },
      SI = function(VV) {
        var XV = null,
          PV = null;
        return function() {
          for (var tV = arguments.length, pV = new Array(tV), fV = 0; fV < tV; fV++) pV[fV] = arguments[fV];
          return XV && pV.every((function(VV, PV) {
            return VV === XV[PV]
          })) ? PV : (XV = pV, PV = VV.apply(void 0, pV))
        }
      };
    const gI = {
      rangeStep: function(VV, XV, PV) {
        for (var tV = new(Mf())(VV), pV = 0, fV = []; tV.lt(XV) && pV < 1e5;) fV.push(tV.toNumber()), tV = tV.add(PV), pV++;
        return fV
      },
      getDigitCount: function(VV) {
        return 0 === VV ? 1 : Math.floor(new(Mf())(VV).abs().log(10).toNumber()) + 1
      },
      interpolateNumber: PI((function(VV, XV, PV) {
        var tV = +VV;
        return tV + PV * (+XV - tV)
      })),
      uninterpolateNumber: PI((function(VV, XV, PV) {
        var tV = XV - +VV;
        return (PV - VV) / (tV = tV || 1 / 0)
      })),
      uninterpolateTruncation: PI((function(VV, XV, PV) {
        var tV = XV - +VV;
        return tV = tV || 1 / 0, Math.max(0, Math.min(1, (PV - VV) / tV))
      }))
    };

    function jI(VV) {
      return function(VV) {
        if (Array.isArray(VV)) return bI(VV)
      }(VV) || function(VV) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(VV)) return Array.from(VV)
      }(VV) || cI(VV) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ZI(VV, XV) {
      return function(VV) {
        if (Array.isArray(VV)) return VV
      }(VV) || function(VV, XV) {
        if ("undefined" === typeof Symbol || !(Symbol.iterator in Object(VV))) return;
        var PV = [],
          tV = !0,
          pV = !1,
          fV = void 0;
        try {
          for (var IV, SV = VV[Symbol.iterator](); !(tV = (IV = SV.next()).done) && (PV.push(IV.value), !XV || PV.length !== XV); tV = !0);
        } catch (gV) {
          pV = !0, fV = gV
        } finally {
          try {
            tV || null == SV.return || SV.return()
          } finally {
            if (pV) throw fV
          }
        }
        return PV
      }(VV, XV) || cI(VV, XV) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function cI(VV, XV) {
      if (VV) {
        if ("string" === typeof VV) return bI(VV, XV);
        var PV = Object.prototype.toString.call(VV).slice(8, -1);
        return "Object" === PV && VV.constructor && (PV = VV.constructor.name), "Map" === PV || "Set" === PV ? Array.from(VV) : "Arguments" === PV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(PV) ? bI(VV, XV) : void 0
      }
    }

    function bI(VV, XV) {
      (null == XV || XV > VV.length) && (XV = VV.length);
      for (var PV = 0, tV = new Array(XV); PV < XV; PV++) tV[PV] = VV[PV];
      return tV
    }

    function kI(VV) {
      var XV = ZI(VV, 2),
        PV = XV[0],
        tV = XV[1],
        pV = PV,
        fV = tV;
      return PV > tV && (pV = tV, fV = PV), [pV, fV]
    }

    function LI(VV, XV, PV) {
      if (VV.lte(0)) return new(Mf())(0);
      var tV = gI.getDigitCount(VV.toNumber()),
        pV = new(Mf())(10).pow(tV),
        fV = VV.div(pV),
        IV = 1 !== tV ? .05 : .1,
        SV = new(Mf())(Math.ceil(fV.div(IV).toNumber())).add(PV).mul(IV).mul(pV);
      return XV ? SV : new(Mf())(Math.ceil(SV))
    }

    function TI(VV, XV, PV) {
      var tV = 1,
        pV = new(Mf())(VV);
      if (!pV.isint() && PV) {
        var fV = Math.abs(VV);
        fV < 1 ? (tV = new(Mf())(10).pow(gI.getDigitCount(VV) - 1), pV = new(Mf())(Math.floor(pV.div(tV).toNumber())).mul(tV)) : fV > 1 && (pV = new(Mf())(Math.floor(VV)))
      } else 0 === VV ? pV = new(Mf())(Math.floor((XV - 1) / 2)) : PV || (pV = new(Mf())(Math.floor(VV)));
      var IV = Math.floor((XV - 1) / 2);
      return fI(pI((function(VV) {
        return pV.add(new(Mf())(VV - IV).mul(tV)).toNumber()
      })), tI)(0, XV)
    }

    function wI(VV, XV, PV, tV) {
      var pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      if (!Number.isFinite((XV - VV) / (PV - 1))) return {
        step: new(Mf())(0),
        tickMin: new(Mf())(0),
        tickMax: new(Mf())(0)
      };
      var fV, IV = LI(new(Mf())(XV).sub(VV).div(PV - 1), tV, pV);
      fV = VV <= 0 && XV >= 0 ? new(Mf())(0) : (fV = new(Mf())(VV).add(XV).div(2)).sub(new(Mf())(fV).mod(IV));
      var SV = Math.ceil(fV.sub(VV).div(IV).toNumber()),
        gV = Math.ceil(new(Mf())(XV).sub(fV).div(IV).toNumber()),
        jV = SV + gV + 1;
      return jV > PV ? wI(VV, XV, PV, tV, pV + 1) : (jV < PV && (gV = XV > 0 ? gV + (PV - jV) : gV, SV = XV > 0 ? SV : SV + (PV - jV)), {
        step: IV,
        tickMin: fV.sub(new(Mf())(SV).mul(IV)),
        tickMax: fV.add(new(Mf())(gV).mul(IV))
      })
    }
    var nI = SI((function(VV) {
        var XV = ZI(VV, 2),
          PV = XV[0],
          tV = XV[1],
          pV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          fV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          IV = Math.max(pV, 2),
          SV = ZI(kI([PV, tV]), 2),
          gV = SV[0],
          jV = SV[1];
        if (gV === -1 / 0 || jV === 1 / 0) {
          var ZV = jV === 1 / 0 ? [gV].concat(jI(tI(0, pV - 1).map((function() {
            return 1 / 0
          })))) : [].concat(jI(tI(0, pV - 1).map((function() {
            return -1 / 0
          }))), [jV]);
          return PV > tV ? II(ZV) : ZV
        }
        if (gV === jV) return TI(gV, pV, fV);
        var cV = wI(gV, jV, IV, fV),
          bV = cV.step,
          kV = cV.tickMin,
          LV = cV.tickMax,
          TV = gI.rangeStep(kV, LV.add(new(Mf())(.1).mul(bV)), bV);
        return PV > tV ? II(TV) : TV
      })),
      eI = (SI((function(VV) {
        var XV = ZI(VV, 2),
          PV = XV[0],
          tV = XV[1],
          pV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          fV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          IV = Math.max(pV, 2),
          SV = ZI(kI([PV, tV]), 2),
          gV = SV[0],
          jV = SV[1];
        if (gV === -1 / 0 || jV === 1 / 0) return [PV, tV];
        if (gV === jV) return TI(gV, pV, fV);
        var ZV = LI(new(Mf())(jV).sub(gV).div(IV - 1), fV, 0),
          cV = fI(pI((function(VV) {
            return new(Mf())(gV).add(new(Mf())(VV).mul(ZV)).toNumber()
          })), tI)(0, IV).filter((function(VV) {
            return VV >= gV && VV <= jV
          }));
        return PV > tV ? II(cV) : cV
      })), SI((function(VV, XV) {
        var PV = ZI(VV, 2),
          tV = PV[0],
          pV = PV[1],
          fV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          IV = ZI(kI([tV, pV]), 2),
          SV = IV[0],
          gV = IV[1];
        if (SV === -1 / 0 || gV === 1 / 0) return [tV, pV];
        if (SV === gV) return [SV];
        var jV = Math.max(XV, 2),
          ZV = LI(new(Mf())(gV).sub(SV).div(jV - 1), fV, 0),
          cV = [].concat(jI(gI.rangeStep(new(Mf())(SV), new(Mf())(gV).sub(new(Mf())(.99).mul(ZV)), ZV)), [gV]);
        return tV > pV ? II(cV) : cV
      }))),
      sI = PV(7677),
      YI = PV(6614),
      UI = PV(6880),
      CI = PV(7684);

    function lI(VV) {
      return lI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, lI(VV)
    }

    function EI(VV) {
      return function(VV) {
        if (Array.isArray(VV)) return OI(VV)
      }(VV) || function(VV) {
        if ("undefined" !== typeof Symbol && null != VV[Symbol.iterator] || null != VV["@@iterator"]) return Array.from(VV)
      }(VV) || function(VV, XV) {
        if (!VV) return;
        if ("string" === typeof VV) return OI(VV, XV);
        var PV = Object.prototype.toString.call(VV).slice(8, -1);
        "Object" === PV && VV.constructor && (PV = VV.constructor.name);
        if ("Map" === PV || "Set" === PV) return Array.from(VV);
        if ("Arguments" === PV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(PV)) return OI(VV, XV)
      }(VV) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function OI(VV, XV) {
      (null == XV || XV > VV.length) && (XV = VV.length);
      for (var PV = 0, tV = new Array(XV); PV < XV; PV++) tV[PV] = VV[PV];
      return tV
    }

    function FI(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function KI(VV) {
      for (var XV = 1; XV < arguments.length; XV++) {
        var PV = null != arguments[XV] ? arguments[XV] : {};
        XV % 2 ? FI(Object(PV), !0).forEach((function(XV) {
          rI(VV, XV, PV[XV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : FI(Object(PV)).forEach((function(XV) {
          Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
        }))
      }
      return VV
    }

    function rI(VV, XV, PV) {
      return (XV = function(VV) {
        var XV = function(VV, XV) {
          if ("object" != lI(VV) || !VV) return VV;
          var PV = VV[Symbol.toPrimitive];
          if (void 0 !== PV) {
            var tV = PV.call(VV, XV || "default");
            if ("object" != lI(tV)) return tV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === XV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == lI(XV) ? XV : XV + ""
      }(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }

    function WI(VV, XV, PV) {
      return Kf()(VV) || Kf()(XV) ? PV : (0, YI.z)(XV) ? uf()(VV, XV, PV) : Wf()(XV) ? XV(VV) : PV
    }

    function dI(VV, XV, PV, tV) {
      var pV = Df()(VV, (function(VV) {
        return WI(VV, XV)
      }));
      if ("number" === PV) {
        var fV = pV.filter((function(VV) {
          return (0, YI.D)(VV) || parseFloat(VV)
        }));
        return fV.length ? [Of()(fV), lf()(fV)] : [1 / 0, -1 / 0]
      }
      return (tV ? pV.filter((function(VV) {
        return !Kf()(VV)
      })) : pV).map((function(VV) {
        return (0, YI.z)(VV) || VV instanceof Date ? VV : ""
      }))
    }
    var aI = function(VV) {
        var XV, PV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          tV = arguments.length > 2 ? arguments[2] : void 0,
          pV = arguments.length > 3 ? arguments[3] : void 0,
          fV = -1,
          IV = null !== (XV = null === PV || void 0 === PV ? void 0 : PV.length) && void 0 !== XV ? XV : 0;
        if (IV <= 1) return 0;
        if (pV && "angleAxis" === pV.axisType && Math.abs(Math.abs(pV.range[1] - pV.range[0]) - 360) <= 1e-6)
          for (var SV = pV.range, gV = 0; gV < IV; gV++) {
            var jV = gV > 0 ? tV[gV - 1].coordinate : tV[IV - 1].coordinate,
              ZV = tV[gV].coordinate,
              cV = gV >= IV - 1 ? tV[0].coordinate : tV[gV + 1].coordinate,
              bV = void 0;
            if ((0, YI.H)(ZV - jV) !== (0, YI.H)(cV - ZV)) {
              var kV = [];
              if ((0, YI.H)(cV - ZV) === (0, YI.H)(SV[1] - SV[0])) {
                bV = cV;
                var LV = ZV + SV[1] - SV[0];
                kV[0] = Math.min(LV, (LV + jV) / 2), kV[1] = Math.max(LV, (LV + jV) / 2)
              } else {
                bV = jV;
                var TV = cV + SV[1] - SV[0];
                kV[0] = Math.min(ZV, (TV + ZV) / 2), kV[1] = Math.max(ZV, (TV + ZV) / 2)
              }
              var wV = [Math.min(ZV, (bV + ZV) / 2), Math.max(ZV, (bV + ZV) / 2)];
              if (VV > wV[0] && VV <= wV[1] || VV >= kV[0] && VV <= kV[1]) {
                fV = tV[gV].index;
                break
              }
            } else {
              var nV = Math.min(jV, cV),
                eV = Math.max(jV, cV);
              if (VV > (nV + ZV) / 2 && VV <= (eV + ZV) / 2) {
                fV = tV[gV].index;
                break
              }
            }
          } else
            for (var sV = 0; sV < IV; sV++)
              if (0 === sV && VV <= (PV[sV].coordinate + PV[sV + 1].coordinate) / 2 || sV > 0 && sV < IV - 1 && VV > (PV[sV].coordinate + PV[sV - 1].coordinate) / 2 && VV <= (PV[sV].coordinate + PV[sV + 1].coordinate) / 2 || sV === IV - 1 && VV > (PV[sV].coordinate + PV[sV - 1].coordinate) / 2) {
                fV = PV[sV].index;
                break
              } return fV
      },
      iI = function(VV) {
        var XV, PV, tV = VV.type.displayName,
          pV = null !== (XV = VV.type) && void 0 !== XV && XV.defaultProps ? KI(KI({}, VV.type.defaultProps), VV.props) : VV.props,
          fV = pV.stroke,
          IV = pV.fill;
        switch (tV) {
          case "Line":
            PV = fV;
            break;
          case "Area":
          case "Radar":
            PV = fV && "none" !== fV ? fV : IV;
            break;
          default:
            PV = IV
        }
        return PV
      },
      zI = function(VV) {
        var XV = VV.barSize,
          PV = VV.totalSize,
          tV = VV.stackGroups,
          pV = void 0 === tV ? {} : tV;
        if (!pV) return {};
        for (var fV = {}, IV = Object.keys(pV), SV = 0, gV = IV.length; SV < gV; SV++)
          for (var jV = pV[IV[SV]].stackGroups, ZV = Object.keys(jV), cV = 0, bV = ZV.length; cV < bV; cV++) {
            var kV = jV[ZV[cV]],
              LV = kV.items,
              TV = kV.cateAxisId,
              wV = LV.filter((function(VV) {
                return (0, UI.j)(VV.type).indexOf("Bar") >= 0
              }));
            if (wV && wV.length) {
              var nV = wV[0].type.defaultProps,
                eV = void 0 !== nV ? KI(KI({}, nV), wV[0].props) : wV[0].props,
                sV = eV.barSize,
                YV = eV[TV];
              fV[YV] || (fV[YV] = []);
              var UV = Kf()(sV) ? XV : sV;
              fV[YV].push({
                item: wV[0],
                stackList: wV.slice(1),
                barSize: Kf()(UV) ? void 0 : (0, YI.p)(UV, PV, 0)
              })
            }
          }
        return fV
      },
      uI = function(VV) {
        var XV = VV.barGap,
          PV = VV.barCategoryGap,
          tV = VV.bandSize,
          pV = VV.sizeList,
          fV = void 0 === pV ? [] : pV,
          IV = VV.maxBarSize,
          SV = fV.length;
        if (SV < 1) return null;
        var gV, jV = (0, YI.p)(XV, tV, 0, !0),
          ZV = [];
        if (fV[0].barSize === +fV[0].barSize) {
          var cV = !1,
            bV = tV / SV,
            kV = fV.reduce((function(VV, XV) {
              return VV + XV.barSize || 0
            }), 0);
          (kV += (SV - 1) * jV) >= tV && (kV -= (SV - 1) * jV, jV = 0), kV >= tV && bV > 0 && (cV = !0, kV = SV * (bV *= .9));
          var LV = {
            offset: ((tV - kV) / 2 | 0) - jV,
            size: 0
          };
          gV = fV.reduce((function(VV, XV) {
            var PV = {
                item: XV.item,
                position: {
                  offset: LV.offset + LV.size + jV,
                  size: cV ? bV : XV.barSize
                }
              },
              tV = [].concat(EI(VV), [PV]);
            return LV = tV[tV.length - 1].position, XV.stackList && XV.stackList.length && XV.stackList.forEach((function(VV) {
              tV.push({
                item: VV,
                position: LV
              })
            })), tV
          }), ZV)
        } else {
          var TV = (0, YI.p)(PV, tV, 0, !0);
          tV - 2 * TV - (SV - 1) * jV <= 0 && (jV = 0);
          var wV = (tV - 2 * TV - (SV - 1) * jV) / SV;
          wV > 1 && (wV >>= 0);
          var nV = IV === +IV ? Math.min(wV, IV) : wV;
          gV = fV.reduce((function(VV, XV, PV) {
            var tV = [].concat(EI(VV), [{
              item: XV.item,
              position: {
                offset: TV + (wV + jV) * PV + (wV - nV) / 2,
                size: nV
              }
            }]);
            return XV.stackList && XV.stackList.length && XV.stackList.forEach((function(VV) {
              tV.push({
                item: VV,
                position: tV[tV.length - 1].position
              })
            })), tV
          }), ZV)
        }
        return gV
      },
      vI = function(VV, XV, PV, tV) {
        var pV = PV.children,
          fV = PV.width,
          IV = PV.margin,
          SV = fV - (IV.left || 0) - (IV.right || 0),
          gV = (0, CI.b)({
            children: pV,
            legendWidth: SV
          });
        if (gV) {
          var jV = tV || {},
            ZV = jV.width,
            cV = jV.height,
            bV = gV.align,
            kV = gV.verticalAlign,
            LV = gV.layout;
          if (("vertical" === LV || "horizontal" === LV && "middle" === kV) && "center" !== bV && (0, YI.D)(VV[bV])) return KI(KI({}, VV), {}, rI({}, bV, VV[bV] + (ZV || 0)));
          if (("horizontal" === LV || "vertical" === LV && "center" === bV) && "middle" !== kV && (0, YI.D)(VV[kV])) return KI(KI({}, VV), {}, rI({}, kV, VV[kV] + (cV || 0)))
        }
        return VV
      },
      DI = function(VV, XV, PV, tV, pV) {
        var fV = XV.props.children,
          IV = (0, UI.g)(fV, sI.d).filter((function(VV) {
            return function(VV, XV, PV) {
              return !!Kf()(XV) || ("horizontal" === VV ? "yAxis" === XV : "vertical" === VV || "x" === PV ? "xAxis" === XV : "y" !== PV || "yAxis" === XV)
            }(tV, pV, VV.props.direction)
          }));
        if (IV && IV.length) {
          var SV = IV.map((function(VV) {
            return VV.props.dataKey
          }));
          return VV.reduce((function(VV, XV) {
            var tV = WI(XV, PV);
            if (Kf()(tV)) return VV;
            var pV = Array.isArray(tV) ? [Of()(tV), lf()(tV)] : [tV, tV],
              fV = SV.reduce((function(VV, PV) {
                var tV = WI(XV, PV, 0),
                  fV = pV[0] - Math.abs(Array.isArray(tV) ? tV[0] : tV),
                  IV = pV[1] + Math.abs(Array.isArray(tV) ? tV[1] : tV);
                return [Math.min(fV, VV[0]), Math.max(IV, VV[1])]
              }), [1 / 0, -1 / 0]);
            return [Math.min(fV[0], VV[0]), Math.max(fV[1], VV[1])]
          }), [1 / 0, -1 / 0])
        }
        return null
      },
      BI = function(VV, XV, PV, tV, pV) {
        var fV = XV.map((function(XV) {
          return DI(VV, XV, PV, pV, tV)
        })).filter((function(VV) {
          return !Kf()(VV)
        }));
        return fV && fV.length ? fV.reduce((function(VV, XV) {
          return [Math.min(VV[0], XV[0]), Math.max(VV[1], XV[1])]
        }), [1 / 0, -1 / 0]) : null
      },
      QI = function(VV, XV, PV, tV, pV) {
        var fV = XV.map((function(XV) {
          var fV = XV.props.dataKey;
          return "number" === PV && fV && DI(VV, XV, fV, tV) || dI(VV, fV, PV, pV)
        }));
        if ("number" === PV) return fV.reduce((function(VV, XV) {
          return [Math.min(VV[0], XV[0]), Math.max(VV[1], XV[1])]
        }), [1 / 0, -1 / 0]);
        var IV = {};
        return fV.reduce((function(VV, XV) {
          for (var PV = 0, tV = XV.length; PV < tV; PV++) IV[XV[PV]] || (IV[XV[PV]] = !0, VV.push(XV[PV]));
          return VV
        }), [])
      },
      oI = function(VV, XV) {
        return "horizontal" === VV && "xAxis" === XV || "vertical" === VV && "yAxis" === XV || "centric" === VV && "angleAxis" === XV || "radial" === VV && "radiusAxis" === XV
      },
      hI = function(VV, XV, PV, tV) {
        if (tV) return VV.map((function(VV) {
          return VV.coordinate
        }));
        var pV, fV, IV = VV.map((function(VV) {
          return VV.coordinate === XV && (pV = !0), VV.coordinate === PV && (fV = !0), VV.coordinate
        }));
        return pV || IV.push(XV), fV || IV.push(PV), IV
      },
      qI = function(VV, XV, PV) {
        if (!VV) return null;
        var tV = VV.scale,
          pV = VV.duplicateDomain,
          fV = VV.type,
          IV = VV.range,
          SV = "scaleBand" === VV.realScaleType ? tV.bandwidth() / 2 : 2,
          gV = (XV || PV) && "category" === fV && tV.bandwidth ? tV.bandwidth() / SV : 0;
        return gV = "angleAxis" === VV.axisType && (null === IV || void 0 === IV ? void 0 : IV.length) >= 2 ? 2 * (0, YI.H)(IV[0] - IV[1]) * gV : gV, XV && (VV.ticks || VV.niceTicks) ? (VV.ticks || VV.niceTicks).map((function(VV) {
          var XV = pV ? pV.indexOf(VV) : VV;
          return {
            coordinate: tV(XV) + gV,
            value: VV,
            offset: gV
          }
        })).filter((function(VV) {
          return !Qf()(VV.coordinate)
        })) : VV.isCategorical && VV.categoricalDomain ? VV.categoricalDomain.map((function(VV, XV) {
          return {
            coordinate: tV(VV) + gV,
            value: VV,
            index: XV,
            offset: gV
          }
        })) : tV.ticks && !PV ? tV.ticks(VV.tickCount).map((function(VV) {
          return {
            coordinate: tV(VV) + gV,
            value: VV,
            offset: gV
          }
        })) : tV.domain().map((function(VV, XV) {
          return {
            coordinate: tV(VV) + gV,
            value: pV ? pV[VV] : VV,
            index: XV,
            offset: gV
          }
        }))
      },
      GI = new WeakMap,
      JI = function(VV, XV) {
        if ("function" !== typeof XV) return VV;
        GI.has(VV) || GI.set(VV, new WeakMap);
        var PV = GI.get(VV);
        if (PV.has(XV)) return PV.get(XV);
        var tV = function() {
          VV.apply(void 0, arguments), XV.apply(void 0, arguments)
        };
        return PV.set(XV, tV), tV
      },
      NI = function(VV, XV, PV) {
        var fV = VV.scale,
          IV = VV.type,
          SV = VV.layout,
          gV = VV.axisType;
        if ("auto" === fV) return "radial" === SV && "radiusAxis" === gV ? {
          scale: pV.e(),
          realScaleType: "band"
        } : "radial" === SV && "angleAxis" === gV ? {
          scale: MX(),
          realScaleType: "linear"
        } : "category" === IV && XV && (XV.indexOf("LineChart") >= 0 || XV.indexOf("AreaChart") >= 0 || XV.indexOf("ComposedChart") >= 0 && !PV) ? {
          scale: pV.h(),
          realScaleType: "point"
        } : "category" === IV ? {
          scale: pV.e(),
          realScaleType: "band"
        } : {
          scale: MX(),
          realScaleType: "linear"
        };
        if (af()(fV)) {
          var jV = "scale".concat(hf()(fV));
          return {
            scale: (tV[jV] || pV.h)(),
            realScaleType: tV[jV] ? jV : "point"
          }
        }
        return Wf()(fV) ? {
          scale: fV
        } : {
          scale: pV.h(),
          realScaleType: "point"
        }
      },
      RI = 1e-4,
      MI = function(VV) {
        var XV = VV.domain();
        if (XV && !(XV.length <= 2)) {
          var PV = XV.length,
            tV = VV.range(),
            pV = Math.min(tV[0], tV[1]) - RI,
            fV = Math.max(tV[0], tV[1]) + RI,
            IV = VV(XV[0]),
            SV = VV(XV[PV - 1]);
          (IV < pV || IV > fV || SV < pV || SV > fV) && VV.domain([XV[0], XV[PV - 1]])
        }
      },
      AI = function(VV, XV) {
        if (!VV) return null;
        for (var PV = 0, tV = VV.length; PV < tV; PV++)
          if (VV[PV].item === XV) return VV[PV].position;
        return null
      },
      yI = function(VV, XV) {
        if (!XV || 2 !== XV.length || !(0, YI.D)(XV[0]) || !(0, YI.D)(XV[1])) return VV;
        var PV = Math.min(XV[0], XV[1]),
          tV = Math.max(XV[0], XV[1]),
          pV = [VV[0], VV[1]];
        return (!(0, YI.D)(VV[0]) || VV[0] < PV) && (pV[0] = PV), (!(0, YI.D)(VV[1]) || VV[1] > tV) && (pV[1] = tV), pV[0] > tV && (pV[0] = tV), pV[1] < PV && (pV[1] = PV), pV
      },
      xI = {
        sign: function(VV) {
          var XV = VV.length;
          if (!(XV <= 0))
            for (var PV = 0, tV = VV[0].length; PV < tV; ++PV)
              for (var pV = 0, fV = 0, IV = 0; IV < XV; ++IV) {
                var SV = Qf()(VV[IV][PV][1]) ? VV[IV][PV][0] : VV[IV][PV][1];
                SV >= 0 ? (VV[IV][PV][0] = pV, VV[IV][PV][1] = pV + SV, pV = VV[IV][PV][1]) : (VV[IV][PV][0] = fV, VV[IV][PV][1] = fV + SV, fV = VV[IV][PV][1])
              }
        },
        expand: function(VV, XV) {
          if ((tV = VV.length) > 0) {
            for (var PV, tV, pV, fV = 0, IV = VV[0].length; fV < IV; ++fV) {
              for (pV = PV = 0; PV < tV; ++PV) pV += VV[PV][fV][1] || 0;
              if (pV)
                for (PV = 0; PV < tV; ++PV) VV[PV][fV][1] /= pV
            }
            wf(VV, XV)
          }
        },
        none: wf,
        silhouette: function(VV, XV) {
          if ((PV = VV.length) > 0) {
            for (var PV, tV = 0, pV = VV[XV[0]], fV = pV.length; tV < fV; ++tV) {
              for (var IV = 0, SV = 0; IV < PV; ++IV) SV += VV[IV][tV][1] || 0;
              pV[tV][1] += pV[tV][0] = -SV / 2
            }
            wf(VV, XV)
          }
        },
        wiggle: function(VV, XV) {
          if ((pV = VV.length) > 0 && (tV = (PV = VV[XV[0]]).length) > 0) {
            for (var PV, tV, pV, fV = 0, IV = 1; IV < tV; ++IV) {
              for (var SV = 0, gV = 0, jV = 0; SV < pV; ++SV) {
                for (var ZV = VV[XV[SV]], cV = ZV[IV][1] || 0, bV = (cV - (ZV[IV - 1][1] || 0)) / 2, kV = 0; kV < SV; ++kV) {
                  var LV = VV[XV[kV]];
                  bV += (LV[IV][1] || 0) - (LV[IV - 1][1] || 0)
                }
                gV += cV, jV += bV * cV
              }
              PV[IV - 1][1] += PV[IV - 1][0] = fV, gV && (fV -= jV / gV)
            }
            PV[IV - 1][1] += PV[IV - 1][0] = fV, wf(VV, XV)
          }
        },
        positive: function(VV) {
          var XV = VV.length;
          if (!(XV <= 0))
            for (var PV = 0, tV = VV[0].length; PV < tV; ++PV)
              for (var pV = 0, fV = 0; fV < XV; ++fV) {
                var IV = Qf()(VV[fV][PV][1]) ? VV[fV][PV][0] : VV[fV][PV][1];
                IV >= 0 ? (VV[fV][PV][0] = pV, VV[fV][PV][1] = pV + IV, pV = VV[fV][PV][1]) : (VV[fV][PV][0] = 0, VV[fV][PV][1] = 0)
              }
        }
      },
      HI = function(VV, XV, PV) {
        var tV = XV.map((function(VV) {
            return VV.props.dataKey
          })),
          pV = xI[PV],
          fV = function() {
            var VV = (0, ef.d)([]),
              XV = sf,
              PV = wf,
              tV = Yf;

            function pV(pV) {
              var fV, IV, SV = Array.from(VV.apply(this, arguments), Uf),
                gV = SV.length,
                jV = -1;
              for (const VV of pV)
                for (fV = 0, ++jV; fV < gV; ++fV)(SV[fV][jV] = [0, +tV(VV, SV[fV].key, jV, pV)]).data = VV;
              for (fV = 0, IV = (0, nf.e)(XV(SV)); fV < gV; ++fV) SV[IV[fV]].index = fV;
              return PV(SV, IV), SV
            }
            return pV.keys = function(XV) {
              return arguments.length ? (VV = "function" === typeof XV ? XV : (0, ef.d)(Array.from(XV)), pV) : VV
            }, pV.value = function(VV) {
              return arguments.length ? (tV = "function" === typeof VV ? VV : (0, ef.d)(+VV), pV) : tV
            }, pV.order = function(VV) {
              return arguments.length ? (XV = null == VV ? sf : "function" === typeof VV ? VV : (0, ef.d)(Array.from(VV)), pV) : XV
            }, pV.offset = function(VV) {
              return arguments.length ? (PV = null == VV ? wf : VV, pV) : PV
            }, pV
          }().keys(tV).value((function(VV, XV) {
            return +WI(VV, XV, 0)
          })).order(sf).offset(pV);
        return fV(VV)
      },
      mI = function(VV, XV, PV, tV, pV, fV) {
        if (!VV) return null;
        var IV = (fV ? XV.reverse() : XV).reduce((function(VV, XV) {
          var pV, fV = null !== (pV = XV.type) && void 0 !== pV && pV.defaultProps ? KI(KI({}, XV.type.defaultProps), XV.props) : XV.props,
            IV = fV.stackId;
          if (fV.hide) return VV;
          var SV = fV[PV],
            gV = VV[SV] || {
              hasStack: !1,
              stackGroups: {}
            };
          if ((0, YI.z)(IV)) {
            var jV = gV.stackGroups[IV] || {
              numericAxisId: PV,
              cateAxisId: tV,
              items: []
            };
            jV.items.push(XV), gV.hasStack = !0, gV.stackGroups[IV] = jV
          } else gV.stackGroups[(0, YI.I)("_stackId_")] = {
            numericAxisId: PV,
            cateAxisId: tV,
            items: [XV]
          };
          return KI(KI({}, VV), {}, rI({}, SV, gV))
        }), {});
        return Object.keys(IV).reduce((function(XV, fV) {
          var SV = IV[fV];
          if (SV.hasStack) {
            SV.stackGroups = Object.keys(SV.stackGroups).reduce((function(XV, fV) {
              var IV = SV.stackGroups[fV];
              return KI(KI({}, XV), {}, rI({}, fV, {
                numericAxisId: PV,
                cateAxisId: tV,
                items: IV.items,
                stackedData: HI(VV, IV.items, pV)
              }))
            }), {})
          }
          return KI(KI({}, XV), {}, rI({}, fV, SV))
        }), {})
      },
      VS = function(VV, XV) {
        var PV = XV.realScaleType,
          tV = XV.type,
          pV = XV.tickCount,
          fV = XV.originalDomain,
          IV = XV.allowDecimals,
          SV = PV || XV.scale;
        if ("auto" !== SV && "linear" !== SV) return null;
        if (pV && "number" === tV && fV && ("auto" === fV[0] || "auto" === fV[1])) {
          var gV = VV.domain();
          if (!gV.length) return null;
          var jV = nI(gV, pV, IV);
          return VV.domain([Of()(jV), lf()(jV)]), {
            niceTicks: jV
          }
        }
        if (pV && "number" === tV) {
          var ZV = VV.domain();
          return {
            niceTicks: eI(ZV, pV, IV)
          }
        }
        return null
      };

    function XS(VV) {
      var XV = VV.axis,
        PV = VV.ticks,
        tV = VV.bandSize,
        pV = VV.entry,
        fV = VV.index,
        IV = VV.dataKey;
      if ("category" === XV.type) {
        if (!XV.allowDuplicatedCategory && XV.dataKey && !Kf()(pV[XV.dataKey])) {
          var SV = (0, YI.e)(PV, "value", pV[XV.dataKey]);
          if (SV) return SV.coordinate + tV / 2
        }
        return PV[fV] ? PV[fV].coordinate + tV / 2 : null
      }
      var gV = WI(pV, Kf()(IV) ? XV.dataKey : IV);
      return Kf()(gV) ? null : XV.scale(gV)
    }
    var PS = function(VV) {
        var XV = VV.axis,
          PV = VV.ticks,
          tV = VV.offset,
          pV = VV.bandSize,
          fV = VV.entry,
          IV = VV.index;
        if ("category" === XV.type) return PV[IV] ? PV[IV].coordinate + tV : null;
        var SV = WI(fV, XV.dataKey, XV.domain[IV]);
        return Kf()(SV) ? null : XV.scale(SV) - pV / 2 + tV
      },
      tS = function(VV) {
        var XV = VV.numericAxis,
          PV = XV.scale.domain();
        if ("number" === XV.type) {
          var tV = Math.min(PV[0], PV[1]),
            pV = Math.max(PV[0], PV[1]);
          return tV <= 0 && pV >= 0 ? 0 : pV < 0 ? pV : tV
        }
        return PV[0]
      },
      pS = function(VV, XV) {
        var PV, tV = (null !== (PV = VV.type) && void 0 !== PV && PV.defaultProps ? KI(KI({}, VV.type.defaultProps), VV.props) : VV.props).stackId;
        if ((0, YI.z)(tV)) {
          var pV = XV[tV];
          if (pV) {
            var fV = pV.items.indexOf(VV);
            return fV >= 0 ? pV.stackedData[fV] : null
          }
        }
        return null
      },
      fS = function(VV, XV, PV) {
        return Object.keys(VV).reduce((function(tV, pV) {
          var fV = VV[pV].stackedData.reduce((function(VV, tV) {
            var pV = tV.slice(XV, PV + 1).reduce((function(VV, XV) {
              return [Of()(XV.concat([VV[0]]).filter(YI.D)), lf()(XV.concat([VV[1]]).filter(YI.D))]
            }), [1 / 0, -1 / 0]);
            return [Math.min(VV[0], pV[0]), Math.max(VV[1], pV[1])]
          }), [1 / 0, -1 / 0]);
          return [Math.min(fV[0], tV[0]), Math.max(fV[1], tV[1])]
        }), [1 / 0, -1 / 0]).map((function(VV) {
          return VV === 1 / 0 || VV === -1 / 0 ? 0 : VV
        }))
      },
      IS = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      SS = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      gS = function(VV, XV, PV) {
        if (Wf()(VV)) return VV(XV, PV);
        if (!Array.isArray(VV)) return XV;
        var tV = [];
        if ((0, YI.D)(VV[0])) tV[0] = PV ? VV[0] : Math.min(VV[0], XV[0]);
        else if (IS.test(VV[0])) {
          var pV = +IS.exec(VV[0])[1];
          tV[0] = XV[0] - pV
        } else Wf()(VV[0]) ? tV[0] = VV[0](XV[0]) : tV[0] = XV[0];
        if ((0, YI.D)(VV[1])) tV[1] = PV ? VV[1] : Math.max(VV[1], XV[1]);
        else if (SS.test(VV[1])) {
          var fV = +SS.exec(VV[1])[1];
          tV[1] = XV[1] + fV
        } else Wf()(VV[1]) ? tV[1] = VV[1](XV[1]) : tV[1] = XV[1];
        return tV
      },
      jS = function(VV, XV, PV) {
        if (VV && VV.scale && VV.scale.bandwidth) {
          var tV = VV.scale.bandwidth();
          if (!PV || tV > 0) return tV
        }
        if (VV && XV && XV.length >= 2) {
          for (var pV = Nf()(XV, (function(VV) {
              return VV.coordinate
            })), fV = 1 / 0, IV = 1, SV = pV.length; IV < SV; IV++) {
            var gV = pV[IV],
              jV = pV[IV - 1];
            fV = Math.min((gV.coordinate || 0) - (jV.coordinate || 0), fV)
          }
          return fV === 1 / 0 ? 0 : fV
        }
        return PV ? void 0 : 0
      },
      ZS = function(VV, XV, PV) {
        return VV && VV.length ? Gf()(VV, uf()(PV, "type.defaultProps.domain")) ? XV : VV : XV
      },
      cS = function(VV, XV) {
        var PV = VV.type.defaultProps ? KI(KI({}, VV.type.defaultProps), VV.props) : VV.props,
          tV = PV.dataKey,
          pV = PV.name,
          fV = PV.unit,
          IV = PV.formatter,
          SV = PV.tooltipType,
          gV = PV.chartType,
          jV = PV.hide;
        return KI(KI({}, (0, UI.c)(VV, !1)), {}, {
          dataKey: tV,
          unit: fV,
          formatter: IV,
          name: pV || tV,
          color: iI(VV),
          value: WI(XV, tV),
          type: SV,
          payload: XV,
          chartType: gV,
          hide: jV
        })
      }
  },
  7602: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => bV,
      c: () => cV
    });
    var tV = PV(7457);

    function pV(VV) {
      return pV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, pV(VV)
    }

    function fV(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function IV(VV) {
      for (var XV = 1; XV < arguments.length; XV++) {
        var PV = null != arguments[XV] ? arguments[XV] : {};
        XV % 2 ? fV(Object(PV), !0).forEach((function(XV) {
          SV(VV, XV, PV[XV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : fV(Object(PV)).forEach((function(XV) {
          Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
        }))
      }
      return VV
    }

    function SV(VV, XV, PV) {
      return (XV = function(VV) {
        var XV = function(VV, XV) {
          if ("object" != pV(VV) || !VV) return VV;
          var PV = VV[Symbol.toPrimitive];
          if (void 0 !== PV) {
            var tV = PV.call(VV, XV || "default");
            if ("object" != pV(tV)) return tV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === XV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == pV(XV) ? XV : XV + ""
      }(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }
    var gV = {
        widthCache: {},
        cacheCount: 0
      },
      jV = {
        position: "absolute",
        top: "-20000px",
        left: 0,
        padding: 0,
        margin: 0,
        border: "none",
        whiteSpace: "pre"
      },
      ZV = "recharts_measurement_span";
    var cV = function(VV) {
        var XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (void 0 === VV || null === VV || tV.c.isSsr) return {
          width: 0,
          height: 0
        };
        var PV = function(VV) {
            var XV = IV({}, VV);
            return Object.keys(XV).forEach((function(VV) {
              XV[VV] || delete XV[VV]
            })), XV
          }(XV),
          pV = JSON.stringify({
            text: VV,
            copyStyle: PV
          });
        if (gV.widthCache[pV]) return gV.widthCache[pV];
        try {
          var fV = document.getElementById(ZV);
          fV || ((fV = document.createElement("span")).setAttribute("id", ZV), fV.setAttribute("aria-hidden", "true"), document.body.appendChild(fV));
          var SV = IV(IV({}, jV), PV);
          Object.assign(fV.style, SV), fV.textContent = "".concat(VV);
          var cV = fV.getBoundingClientRect(),
            bV = {
              width: cV.width,
              height: cV.height
            };
          return gV.widthCache[pV] = bV, ++gV.cacheCount > 2e3 && (gV.cacheCount = 0, gV.widthCache = {}), bV
        } catch (kV) {
          return {
            width: 0,
            height: 0
          }
        }
      },
      bV = function(VV) {
        return {
          top: VV.top + window.scrollY - document.documentElement.clientTop,
          left: VV.left + window.scrollX - document.documentElement.clientLeft
        }
      }
  },
  6614: (VV, XV, PV) => {
    PV.d(XV, {
      D: () => TV,
      F: () => LV,
      H: () => kV,
      I: () => sV,
      b: () => FV,
      e: () => EV,
      i: () => UV,
      l: () => OV,
      p: () => YV,
      s: () => CV,
      t: () => lV,
      x: () => wV,
      z: () => nV
    });
    var tV = PV(6619),
      pV = PV.n(tV),
      fV = PV(6627),
      IV = PV.n(fV),
      SV = PV(6634),
      gV = PV.n(SV),
      jV = PV(6631),
      ZV = PV.n(jV),
      cV = PV(6865),
      bV = PV.n(cV),
      kV = function(VV) {
        return 0 === VV ? 0 : VV > 0 ? 1 : -1
      },
      LV = function(VV) {
        return pV()(VV) && VV.indexOf("%") === VV.length - 1
      },
      TV = function(VV) {
        return ZV()(VV) && !IV()(VV)
      },
      wV = function(VV) {
        return bV()(VV)
      },
      nV = function(VV) {
        return TV(VV) || pV()(VV)
      },
      eV = 0,
      sV = function(VV) {
        var XV = ++eV;
        return "".concat(VV || "").concat(XV)
      },
      YV = function(VV, XV) {
        var PV, tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          fV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!TV(VV) && !pV()(VV)) return tV;
        if (LV(VV)) {
          var SV = VV.indexOf("%");
          PV = XV * parseFloat(VV.slice(0, SV)) / 100
        } else PV = +VV;
        return IV()(PV) && (PV = tV), fV && PV > XV && (PV = XV), PV
      },
      UV = function(VV) {
        if (!VV) return null;
        var XV = Object.keys(VV);
        return XV && XV.length ? VV[XV[0]] : null
      },
      CV = function(VV) {
        if (!Array.isArray(VV)) return !1;
        for (var XV = VV.length, PV = {}, tV = 0; tV < XV; tV++) {
          if (PV[VV[tV]]) return !0;
          PV[VV[tV]] = !0
        }
        return !1
      },
      lV = function(VV, XV) {
        return TV(VV) && TV(XV) ? function(PV) {
          return VV + PV * (XV - VV)
        } : function() {
          return XV
        }
      };

    function EV(VV, XV, PV) {
      return VV && VV.length ? VV.find((function(VV) {
        return VV && ("function" === typeof XV ? XV(VV) : gV()(VV, XV)) === PV
      })) : null
    }
    var OV = function(VV) {
        if (!VV || !VV.length) return null;
        for (var XV = VV.length, PV = 0, tV = 0, pV = 0, fV = 0, IV = 1 / 0, SV = -1 / 0, gV = 0, jV = 0, ZV = 0; ZV < XV; ZV++) PV += gV = VV[ZV].cx || 0, tV += jV = VV[ZV].cy || 0, pV += gV * jV, fV += gV * gV, IV = Math.min(IV, gV), SV = Math.max(SV, gV);
        var cV = XV * fV !== PV * PV ? (XV * pV - PV * tV) / (XV * fV - PV * PV) : 0;
        return {
          xmin: IV,
          xmax: SV,
          a: cV,
          b: (tV - cV * PV) / XV
        }
      },
      FV = function(VV, XV) {
        return TV(VV) && TV(XV) ? VV - XV : pV()(VV) && pV()(XV) ? VV.localeCompare(XV) : VV instanceof Date && XV instanceof Date ? VV.getTime() - XV.getTime() : String(VV).localeCompare(String(XV))
      }
  },
  7457: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV
    });
    var tV = {
      isSsr: !("undefined" !== typeof window && window.document && window.document.createElement && window.setTimeout),
      get: function(VV) {
        return tV[VV]
      },
      set: function(VV, XV) {
        if ("string" === typeof VV) tV[VV] = XV;
        else {
          var PV = Object.keys(VV);
          PV && PV.length && PV.forEach((function(XV) {
            tV[XV] = VV[XV]
          }))
        }
      }
    }
  },
  7701: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV
    });
    var tV = function(VV, XV) {
      var PV = VV.alwaysShow,
        tV = VV.ifOverflow;
      return PV && (tV = "extendDomain"), tV === XV
    }
  },
  6873: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => tV
    });
    var tV = function(VV, XV) {
      for (var PV = arguments.length, tV = new Array(PV > 2 ? PV - 2 : 0), pV = 2; pV < PV; pV++) tV[pV - 2] = arguments[pV]
    }
  },
  7696: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => SV,
      e: () => bV,
      g: () => jV
    });
    PV(6865), PV(70), PV(6723);

    function tV(VV) {
      return tV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, tV(VV)
    }

    function pV(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function fV(VV) {
      for (var XV = 1; XV < arguments.length; XV++) {
        var PV = null != arguments[XV] ? arguments[XV] : {};
        XV % 2 ? pV(Object(PV), !0).forEach((function(XV) {
          IV(VV, XV, PV[XV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : pV(Object(PV)).forEach((function(XV) {
          Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
        }))
      }
      return VV
    }

    function IV(VV, XV, PV) {
      return (XV = function(VV) {
        var XV = function(VV, XV) {
          if ("object" != tV(VV) || !VV) return VV;
          var PV = VV[Symbol.toPrimitive];
          if (void 0 !== PV) {
            var pV = PV.call(VV, XV || "default");
            if ("object" != tV(pV)) return pV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === XV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == tV(XV) ? XV : XV + ""
      }(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }
    var SV = Math.PI / 180,
      gV = function(VV) {
        return 180 * VV / Math.PI
      },
      jV = function(VV, XV, PV, tV) {
        return {
          x: VV + Math.cos(-SV * tV) * PV,
          y: XV + Math.sin(-SV * tV) * PV
        }
      },
      ZV = function(VV, XV) {
        var PV = VV.x,
          tV = VV.y,
          pV = XV.cx,
          fV = XV.cy,
          IV = function(VV, XV) {
            var PV = VV.x,
              tV = VV.y,
              pV = XV.x,
              fV = XV.y;
            return Math.sqrt(Math.pow(PV - pV, 2) + Math.pow(tV - fV, 2))
          }({
            x: PV,
            y: tV
          }, {
            x: pV,
            y: fV
          });
        if (IV <= 0) return {
          radius: IV
        };
        var SV = (PV - pV) / IV,
          jV = Math.acos(SV);
        return tV > fV && (jV = 2 * Math.PI - jV), {
          radius: IV,
          angle: gV(jV),
          angleInRadian: jV
        }
      },
      cV = function(VV, XV) {
        var PV = XV.startAngle,
          tV = XV.endAngle,
          pV = Math.floor(PV / 360),
          fV = Math.floor(tV / 360);
        return VV + 360 * Math.min(pV, fV)
      },
      bV = function(VV, XV) {
        var PV = VV.x,
          tV = VV.y,
          pV = ZV({
            x: PV,
            y: tV
          }, XV),
          IV = pV.radius,
          SV = pV.angle,
          gV = XV.innerRadius,
          jV = XV.outerRadius;
        if (IV < gV || IV > jV) return !1;
        if (0 === IV) return !0;
        var bV, kV = function(VV) {
            var XV = VV.startAngle,
              PV = VV.endAngle,
              tV = Math.floor(XV / 360),
              pV = Math.floor(PV / 360),
              fV = Math.min(tV, pV);
            return {
              startAngle: XV - 360 * fV,
              endAngle: PV - 360 * fV
            }
          }(XV),
          LV = kV.startAngle,
          TV = kV.endAngle,
          wV = SV;
        if (LV <= TV) {
          for (; wV > TV;) wV -= 360;
          for (; wV < LV;) wV += 360;
          bV = wV >= LV && wV <= TV
        } else {
          for (; wV > LV;) wV -= 360;
          for (; wV < TV;) wV += 360;
          bV = wV >= TV && wV <= LV
        }
        return bV ? fV(fV({}, XV), {}, {
          radius: IV,
          angle: cV(wV, XV)
        }) : null
      }
  },
  6880: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => zV,
      g: () => KV,
      h: () => rV,
      j: () => lV,
      m: () => BV,
      q: () => iV,
      s: () => uV,
      v: () => QV,
      y: () => DV,
      z: () => WV
    });
    var tV = PV(6634),
      pV = PV.n(tV),
      fV = PV(6865),
      IV = PV.n(fV),
      SV = PV(6619),
      gV = PV.n(SV),
      jV = PV(6723),
      ZV = PV.n(jV),
      cV = PV(6545),
      bV = PV.n(cV),
      kV = PV(70),
      LV = PV(6887),
      TV = PV(6614),
      wV = PV(6895),
      nV = PV(6904),
      eV = ["children"],
      sV = ["children"];

    function YV(VV, XV) {
      if (null == VV) return {};
      var PV, tV, pV = function(VV, XV) {
        if (null == VV) return {};
        var PV = {};
        for (var tV in VV)
          if (Object.prototype.hasOwnProperty.call(VV, tV)) {
            if (XV.indexOf(tV) >= 0) continue;
            PV[tV] = VV[tV]
          } return PV
      }(VV, XV);
      if (Object.getOwnPropertySymbols) {
        var fV = Object.getOwnPropertySymbols(VV);
        for (tV = 0; tV < fV.length; tV++) PV = fV[tV], XV.indexOf(PV) >= 0 || Object.prototype.propertyIsEnumerable.call(VV, PV) && (pV[PV] = VV[PV])
      }
      return pV
    }

    function UV(VV) {
      return UV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, UV(VV)
    }
    var CV = {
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
      lV = function(VV) {
        return "string" === typeof VV ? VV : VV ? VV.displayName || VV.name || "Component" : ""
      },
      EV = null,
      OV = null,
      FV = function VV(XV) {
        if (XV === EV && Array.isArray(OV)) return OV;
        var PV = [];
        return kV.Children.forEach(XV, (function(XV) {
          IV()(XV) || ((0, LV.isFragment)(XV) ? PV = PV.concat(VV(XV.props.children)) : PV.push(XV))
        })), OV = PV, EV = XV, PV
      };

    function KV(VV, XV) {
      var PV = [],
        tV = [];
      return tV = Array.isArray(XV) ? XV.map((function(VV) {
        return lV(VV)
      })) : [lV(XV)], FV(VV).forEach((function(VV) {
        var XV = pV()(VV, "type.displayName") || pV()(VV, "type.name"); - 1 !== tV.indexOf(XV) && PV.push(VV)
      })), PV
    }

    function rV(VV, XV) {
      var PV = KV(VV, XV);
      return PV && PV[0]
    }
    var WV = function(VV) {
        if (!VV || !VV.props) return !1;
        var XV = VV.props,
          PV = XV.width,
          tV = XV.height;
        return !(!(0, TV.D)(PV) || PV <= 0 || !(0, TV.D)(tV) || tV <= 0)
      },
      dV = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "filter", "font", "font-face", "font-face-format", "font-face-name", "font-face-url", "foreignObject", "g", "glyph", "glyphRef", "hkern", "image", "line", "lineGradient", "marker", "mask", "metadata", "missing-glyph", "mpath", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "script", "set", "stop", "style", "svg", "switch", "symbol", "text", "textPath", "title", "tref", "tspan", "use", "view", "vkern"],
      aV = function(VV) {
        return VV && VV.type && gV()(VV.type) && dV.indexOf(VV.type) >= 0
      },
      iV = function(VV) {
        return VV && "object" === UV(VV) && "clipDot" in VV
      },
      zV = function(VV, XV, PV) {
        if (!VV || "function" === typeof VV || "boolean" === typeof VV) return null;
        var tV = VV;
        if ((0, kV.isValidElement)(VV) && (tV = VV.props), !bV()(tV)) return null;
        var pV = {};
        return Object.keys(tV).forEach((function(VV) {
          var fV;
          (function(VV, XV, PV, tV) {
            var pV, fV = null !== (pV = null === nV.g || void 0 === nV.g ? void 0 : nV.g[tV]) && void 0 !== pV ? pV : [];
            return XV.startsWith("data-") || !ZV()(VV) && (tV && fV.includes(XV) || nV.k.includes(XV)) || PV && nV.e.includes(XV)
          })(null === (fV = tV) || void 0 === fV ? void 0 : fV[VV], VV, XV, PV) && (pV[VV] = tV[VV])
        })), pV
      },
      uV = function VV(XV, PV) {
        if (XV === PV) return !0;
        var tV = kV.Children.count(XV);
        if (tV !== kV.Children.count(PV)) return !1;
        if (0 === tV) return !0;
        if (1 === tV) return vV(Array.isArray(XV) ? XV[0] : XV, Array.isArray(PV) ? PV[0] : PV);
        for (var pV = 0; pV < tV; pV++) {
          var fV = XV[pV],
            IV = PV[pV];
          if (Array.isArray(fV) || Array.isArray(IV)) {
            if (!VV(fV, IV)) return !1
          } else if (!vV(fV, IV)) return !1
        }
        return !0
      },
      vV = function(VV, XV) {
        if (IV()(VV) && IV()(XV)) return !0;
        if (!IV()(VV) && !IV()(XV)) {
          var PV = VV.props || {},
            tV = PV.children,
            pV = YV(PV, eV),
            fV = XV.props || {},
            SV = fV.children,
            gV = YV(fV, sV);
          return tV && SV ? (0, wV.d)(pV, gV) && uV(tV, SV) : !tV && !SV && (0, wV.d)(pV, gV)
        }
        return !1
      },
      DV = function(VV, XV) {
        var PV = [],
          tV = {};
        return FV(VV).forEach((function(VV, pV) {
          if (aV(VV)) PV.push(VV);
          else if (VV) {
            var fV = lV(VV.type),
              IV = XV[fV] || {},
              SV = IV.handler,
              gV = IV.once;
            if (SV && (!gV || !tV[fV])) {
              var jV = SV(VV, fV, pV);
              PV.push(jV), tV[fV] = !0
            }
          }
        })), PV
      },
      BV = function(VV) {
        var XV = VV && VV.type;
        return XV && CV[XV] ? CV[XV] : null
      },
      QV = function(VV, XV) {
        return FV(XV).indexOf(VV)
      }
  },
  6895: (VV, XV, PV) => {
    function tV(VV, XV) {
      for (var PV in VV)
        if ({}.hasOwnProperty.call(VV, PV) && (!{}.hasOwnProperty.call(XV, PV) || VV[PV] !== XV[PV])) return !1;
      for (var tV in XV)
        if ({}.hasOwnProperty.call(XV, tV) && !{}.hasOwnProperty.call(VV, tV)) return !1;
      return !0
    }
    PV.d(XV, {
      d: () => tV
    })
  },
  7684: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => ZV
    });
    var tV = PV(7517),
      pV = PV(7605),
      fV = PV(6880);

    function IV(VV) {
      return IV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, IV(VV)
    }

    function SV(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function gV(VV) {
      for (var XV = 1; XV < arguments.length; XV++) {
        var PV = null != arguments[XV] ? arguments[XV] : {};
        XV % 2 ? SV(Object(PV), !0).forEach((function(XV) {
          jV(VV, XV, PV[XV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : SV(Object(PV)).forEach((function(XV) {
          Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
        }))
      }
      return VV
    }

    function jV(VV, XV, PV) {
      return (XV = function(VV) {
        var XV = function(VV, XV) {
          if ("object" != IV(VV) || !VV) return VV;
          var PV = VV[Symbol.toPrimitive];
          if (void 0 !== PV) {
            var tV = PV.call(VV, XV || "default");
            if ("object" != IV(tV)) return tV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === XV ? String : Number)(VV)
        }(VV, "string");
        return "symbol" == IV(XV) ? XV : XV + ""
      }(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }
    var ZV = function(VV) {
      var XV = VV.children,
        PV = VV.formattedGraphicalItems,
        IV = VV.legendWidth,
        SV = VV.legendContent,
        jV = (0, fV.h)(XV, tV.e);
      if (!jV) return null;
      var ZV, cV = tV.e.defaultProps,
        bV = void 0 !== cV ? gV(gV({}, cV), jV.props) : {};
      return ZV = jV.props && jV.props.payload ? jV.props && jV.props.payload : "children" === SV ? (PV || []).reduce((function(VV, XV) {
        var PV = XV.item,
          tV = XV.props,
          pV = tV.sectors || tV.data || [];
        return VV.concat(pV.map((function(VV) {
          return {
            type: jV.props.iconType || PV.props.legendType,
            value: VV.name,
            color: VV.fill,
            payload: VV
          }
        })))
      }), []) : (PV || []).map((function(VV) {
        var XV = VV.item,
          PV = XV.type.defaultProps,
          tV = void 0 !== PV ? gV(gV({}, PV), XV.props) : {},
          fV = tV.dataKey,
          IV = tV.name,
          SV = tV.legendType;
        return {
          inactive: tV.hide,
          dataKey: fV,
          type: bV.iconType || SV || "square",
          color: (0, pV.K)(XV),
          value: IV || fV,
          payload: tV
        }
      })), gV(gV(gV({}, bV), tV.e.getWithHeight(jV, IV)), {}, {
        payload: ZV,
        item: jV
      })
    }
  },
  7466: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => SV
    });
    var tV = PV(7475),
      pV = PV.n(tV),
      fV = PV(6723),
      IV = PV.n(fV);

    function SV(VV, XV, PV) {
      return !0 === XV ? pV()(VV, PV) : IV()(XV) ? pV()(VV, XV) : VV
    }
  },
  6904: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => ZV,
      g: () => jV,
      k: () => SV,
      m: () => cV,
      n: () => bV
    });
    var tV = PV(70),
      pV = PV(6545),
      fV = PV.n(pV);

    function IV(VV) {
      return IV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, IV(VV)
    }
    var SV = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "aria-flowto", "aria-haspopup", "aria-hidden", "aria-invalid", "aria-keyshortcuts", "aria-label", "aria-labelledby", "aria-level", "aria-live", "aria-modal", "aria-multiline", "aria-multiselectable", "aria-orientation", "aria-owns", "aria-placeholder", "aria-posinset", "aria-pressed", "aria-readonly", "aria-relevant", "aria-required", "aria-roledescription", "aria-rowcount", "aria-rowindex", "aria-rowspan", "aria-selected", "aria-setsize", "aria-sort", "aria-valuemax", "aria-valuemin", "aria-valuenow", "aria-valuetext", "className", "color", "height", "id", "lang", "max", "media", "method", "min", "name", "style", "target", "width", "role", "tabIndex", "accentHeight", "accumulate", "additive", "alignmentBaseline", "allowReorder", "alphabetic", "amplitude", "arabicForm", "ascent", "attributeName", "attributeType", "autoReverse", "azimuth", "baseFrequency", "baselineShift", "baseProfile", "bbox", "sc", "bias", "by", "calcMode", "capHeight", "clip", "clipPath", "clipPathUnits", "clipRule", "colorInterpolation", "colorInterpolationFilters", "colorProfile", "colorRendering", "contentScriptType", "contentStyleType", "cursor", "cx", "cy", "d", "decelerate", "descent", "diffuseConstant", "direction", "display", "divisor", "dominantBaseline", "dur", "dx", "dy", "edgeMode", "elevation", "enableBackground", "end", "exponent", "externalResourcesRequired", "fill", "fillOpacity", "fillRule", "filter", "filterRes", "filterUnits", "floodColor", "floodOpacity", "focusable", "fontFamily", "fontSize", "fontSizeAdjust", "fontStretch", "fontStyle", "fontVariant", "fontWeight", "format", "from", "fx", "fy", "g1", "g2", "glyphName", "glyphOrientationHorizontal", "glyphOrientationVertical", "glyphRef", "gradientTransform", "gradientUnits", "hanging", "horizAdvX", "horizOriginX", "href", "ideographic", "imageRendering", "in2", "in", "intercept", "k1", "k2", "k3", "k4", "k", "kernelMatrix", "kernelUnitLength", "kerning", "keyPoints", "keySplines", "keyTimes", "lengthAdjust", "letterSpacing", "lightingColor", "limitingConeAngle", "local", "markerEnd", "markerHeight", "markerMid", "markerStart", "markerUnits", "markerWidth", "mask", "maskContentUnits", "maskUnits", "mathematical", "mode", "numOctaves", "offset", "opacity", "operator", "order", "orient", "orientation", "origin", "overflow", "overlinePosition", "overlineThickness", "paintOrder", "panose1", "pathLength", "patternContentUnits", "patternTransform", "patternUnits", "pointerEvents", "pointsAtX", "pointsAtY", "pointsAtZ", "preserveAlpha", "preserveAspectRatio", "primitiveUnits", "r", "radius", "refX", "refY", "renderingIntent", "repeatCount", "repeatDur", "requiredExtensions", "requiredFeatures", "restart", "result", "rotate", "rx", "ry", "seed", "shapeRendering", "slope", "spacing", "specularConstant", "specularExponent", "speed", "spreadMethod", "startOffset", "stdDeviation", "stemh", "stemv", "stitchTiles", "stopColor", "stopOpacity", "strikethroughPosition", "strikethroughThickness", "string", "stroke", "strokeDasharray", "strokeDashoffset", "strokeLinecap", "strokeLinejoin", "strokeMiterlimit", "strokeOpacity", "strokeWidth", "surfaceScale", "systemLanguage", "tableValues", "targetX", "targetY", "textAnchor", "textDecoration", "textLength", "textRendering", "to", "transform", "u1", "u2", "underlinePosition", "underlineThickness", "unicode", "unicodeBidi", "unicodeRange", "unitsPerEm", "vAlphabetic", "values", "vectorEffect", "version", "vertAdvY", "vertOriginX", "vertOriginY", "vHanging", "vIdeographic", "viewTarget", "visibility", "vMathematical", "widths", "wordSpacing", "writingMode", "x1", "x2", "x", "xChannelSelector", "xHeight", "xlinkActuate", "xlinkArcrole", "xlinkHref", "xlinkRole", "xlinkShow", "xlinkTitle", "xlinkType", "xmlBase", "xmlLang", "xmlns", "xmlnsXlink", "xmlSpace", "y1", "y2", "y", "yChannelSelector", "z", "zoomAndPan", "ref", "key", "angle"],
      gV = ["points", "pathLength"],
      jV = {
        svg: ["viewBox", "children"],
        polygon: gV,
        polyline: gV
      },
      ZV = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus", "onFocusCapture", "onBlur", "onBlurCapture", "onChange", "onChangeCapture", "onBeforeInput", "onBeforeInputCapture", "onInput", "onInputCapture", "onReset", "onResetCapture", "onSubmit", "onSubmitCapture", "onInvalid", "onInvalidCapture", "onLoad", "onLoadCapture", "onError", "onErrorCapture", "onKeyDown", "onKeyDownCapture", "onKeyPress", "onKeyPressCapture", "onKeyUp", "onKeyUpCapture", "onAbort", "onAbortCapture", "onCanPlay", "onCanPlayCapture", "onCanPlayThrough", "onCanPlayThroughCapture", "onDurationChange", "onDurationChangeCapture", "onEmptied", "onEmptiedCapture", "onEncrypted", "onEncryptedCapture", "onEnded", "onEndedCapture", "onLoadedData", "onLoadedDataCapture", "onLoadedMetadata", "onLoadedMetadataCapture", "onLoadStart", "onLoadStartCapture", "onPause", "onPauseCapture", "onPlay", "onPlayCapture", "onPlaying", "onPlayingCapture", "onProgress", "onProgressCapture", "onRateChange", "onRateChangeCapture", "onSeeked", "onSeekedCapture", "onSeeking", "onSeekingCapture", "onStalled", "onStalledCapture", "onSuspend", "onSuspendCapture", "onTimeUpdate", "onTimeUpdateCapture", "onVolumeChange", "onVolumeChangeCapture", "onWaiting", "onWaitingCapture", "onAuxClick", "onAuxClickCapture", "onClick", "onClickCapture", "onContextMenu", "onContextMenuCapture", "onDoubleClick", "onDoubleClickCapture", "onDrag", "onDragCapture", "onDragEnd", "onDragEndCapture", "onDragEnter", "onDragEnterCapture", "onDragExit", "onDragExitCapture", "onDragLeave", "onDragLeaveCapture", "onDragOver", "onDragOverCapture", "onDragStart", "onDragStartCapture", "onDrop", "onDropCapture", "onMouseDown", "onMouseDownCapture", "onMouseEnter", "onMouseLeave", "onMouseMove", "onMouseMoveCapture", "onMouseOut", "onMouseOutCapture", "onMouseOver", "onMouseOverCapture", "onMouseUp", "onMouseUpCapture", "onSelect", "onSelectCapture", "onTouchCancel", "onTouchCancelCapture", "onTouchEnd", "onTouchEndCapture", "onTouchMove", "onTouchMoveCapture", "onTouchStart", "onTouchStartCapture", "onPointerDown", "onPointerDownCapture", "onPointerMove", "onPointerMoveCapture", "onPointerUp", "onPointerUpCapture", "onPointerCancel", "onPointerCancelCapture", "onPointerEnter", "onPointerEnterCapture", "onPointerLeave", "onPointerLeaveCapture", "onPointerOver", "onPointerOverCapture", "onPointerOut", "onPointerOutCapture", "onGotPointerCapture", "onGotPointerCaptureCapture", "onLostPointerCapture", "onLostPointerCaptureCapture", "onScroll", "onScrollCapture", "onWheel", "onWheelCapture", "onAnimationStart", "onAnimationStartCapture", "onAnimationEnd", "onAnimationEndCapture", "onAnimationIteration", "onAnimationIterationCapture", "onTransitionEnd", "onTransitionEndCapture"],
      cV = function(VV, XV) {
        if (!VV || "function" === typeof VV || "boolean" === typeof VV) return null;
        var PV = VV;
        if ((0, tV.isValidElement)(VV) && (PV = VV.props), !fV()(PV)) return null;
        var pV = {};
        return Object.keys(PV).forEach((function(VV) {
          ZV.includes(VV) && (pV[VV] = XV || function(XV) {
            return PV[VV](PV, XV)
          })
        })), pV
      },
      bV = function(VV, XV, PV) {
        if (!fV()(VV) || "object" !== IV(VV)) return null;
        var tV = null;
        return Object.keys(VV).forEach((function(pV) {
          var fV = VV[pV];
          ZV.includes(pV) && "function" === typeof fV && (tV || (tV = {}), tV[pV] = function(VV, XV, PV) {
            return function(tV) {
              return VV(XV, PV, tV), null
            }
          }(fV, XV, PV))
        })), tV
      }
  },
  6893: (VV, XV) => {
    var PV, tV = Symbol.for("react.element"),
      pV = Symbol.for("react.portal"),
      fV = Symbol.for("react.fragment"),
      IV = Symbol.for("react.strict_mode"),
      SV = Symbol.for("react.profiler"),
      gV = Symbol.for("react.provider"),
      jV = Symbol.for("react.context"),
      ZV = Symbol.for("react.server_context"),
      cV = Symbol.for("react.forward_ref"),
      bV = Symbol.for("react.suspense"),
      kV = Symbol.for("react.suspense_list"),
      LV = Symbol.for("react.memo"),
      TV = Symbol.for("react.lazy"),
      wV = Symbol.for("react.offscreen");

    function nV(VV) {
      if ("object" === typeof VV && null !== VV) {
        var XV = VV.$$typeof;
        switch (XV) {
          case tV:
            switch (VV = VV.type) {
              case fV:
              case SV:
              case IV:
              case bV:
              case kV:
                return VV;
              default:
                switch (VV = VV && VV.$$typeof) {
                  case ZV:
                  case jV:
                  case cV:
                  case TV:
                  case LV:
                  case gV:
                    return VV;
                  default:
                    return XV
                }
            }
          case pV:
            return XV
        }
      }
    }
    PV = Symbol.for("react.module.reference"), XV.isFragment = function(VV) {
      return nV(VV) === fV
    }
  },
  6887: (VV, XV, PV) => {
    VV.exports = PV(6893)
  },
  6524: (VV, XV, PV) => {
    function tV(VV) {
      var XV, PV, pV = "";
      if ("string" == typeof VV || "number" == typeof VV) pV += VV;
      else if ("object" == typeof VV)
        if (Array.isArray(VV)) {
          var fV = VV.length;
          for (XV = 0; XV < fV; XV++) VV[XV] && (PV = tV(VV[XV])) && (pV && (pV += " "), pV += PV)
        } else
          for (PV in VV) VV[PV] && (pV && (pV += " "), pV += PV);
      return pV
    }
    PV.d(XV, {
      d: () => pV
    });
    const pV = function() {
      for (var VV, XV, PV = 0, pV = "", fV = arguments.length; PV < fV; PV++)(VV = arguments[PV]) && (XV = tV(VV)) && (pV && (pV += " "), pV += XV);
      return pV
    }
  },
  7611: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => fV,
      h: () => SV
    });
    var tV = PV(7614),
      pV = PV(7621);

    function fV() {
      var VV, XV, PV = (0, pV.e)().unknown(void 0),
        IV = PV.domain,
        SV = PV.range,
        gV = 0,
        jV = 1,
        ZV = !1,
        cV = 0,
        bV = 0,
        kV = .5;

      function LV() {
        var PV = IV().length,
          tV = jV < gV,
          pV = tV ? jV : gV,
          fV = tV ? gV : jV;
        VV = (fV - pV) / Math.max(1, PV - cV + 2 * bV), ZV && (VV = Math.floor(VV)), pV += (fV - pV - VV * (PV - cV)) * kV, XV = VV * (1 - cV), ZV && (pV = Math.round(pV), XV = Math.round(XV));
        var LV = function(VV, XV, PV) {
          VV = +VV, XV = +XV, PV = (pV = arguments.length) < 2 ? (XV = VV, VV = 0, 1) : pV < 3 ? 1 : +PV;
          for (var tV = -1, pV = 0 | Math.max(0, Math.ceil((XV - VV) / PV)), fV = new Array(pV); ++tV < pV;) fV[tV] = VV + tV * PV;
          return fV
        }(PV).map((function(XV) {
          return pV + VV * XV
        }));
        return SV(tV ? LV.reverse() : LV)
      }
      return delete PV.unknown, PV.domain = function(VV) {
        return arguments.length ? (IV(VV), LV()) : IV()
      }, PV.range = function(VV) {
        return arguments.length ? ([gV, jV] = VV, gV = +gV, jV = +jV, LV()) : [gV, jV]
      }, PV.rangeRound = function(VV) {
        return [gV, jV] = VV, gV = +gV, jV = +jV, ZV = !0, LV()
      }, PV.bandwidth = function() {
        return XV
      }, PV.step = function() {
        return VV
      }, PV.round = function(VV) {
        return arguments.length ? (ZV = !!VV, LV()) : ZV
      }, PV.padding = function(VV) {
        return arguments.length ? (cV = Math.min(1, bV = +VV), LV()) : cV
      }, PV.paddingInner = function(VV) {
        return arguments.length ? (cV = Math.min(1, VV), LV()) : cV
      }, PV.paddingOuter = function(VV) {
        return arguments.length ? (bV = +VV, LV()) : bV
      }, PV.align = function(VV) {
        return arguments.length ? (kV = Math.max(0, Math.min(1, VV)), LV()) : kV
      }, PV.copy = function() {
        return fV(IV(), [gV, jV]).round(ZV).paddingInner(cV).paddingOuter(bV).align(kV)
      }, tV.i.apply(LV(), arguments)
    }

    function IV(VV) {
      var XV = VV.copy;
      return VV.padding = VV.paddingOuter, delete VV.paddingInner, delete VV.paddingOuter, VV.copy = function() {
        return IV(XV())
      }, VV
    }

    function SV() {
      return IV(fV.apply(null, arguments).paddingInner(1))
    }
  },
  7614: (VV, XV, PV) => {
    function tV(VV, XV) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          this.range(VV);
          break;
        default:
          this.range(XV).domain(VV)
      }
      return this
    }

    function pV(VV, XV) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          "function" === typeof VV ? this.interpolator(VV) : this.range(VV);
          break;
        default:
          this.domain(VV), "function" === typeof XV ? this.interpolator(XV) : this.range(XV)
      }
      return this
    }
    PV.d(XV, {
      e: () => pV,
      i: () => tV
    })
  },
  7621: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => ZV,
      g: () => jV
    });
    class tV extends Map {
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SV;
        if (super(), Object.defineProperties(this, {
            _intern: {
              value: new Map
            },
            _key: {
              value: XV
            }
          }), null != VV)
          for (const [PV, tV] of VV) this.set(PV, tV)
      }
      get(VV) {
        return super.get(pV(this, VV))
      }
      has(VV) {
        return super.has(pV(this, VV))
      }
      set(VV, XV) {
        return super.set(fV(this, VV), XV)
      }
      delete(VV) {
        return super.delete(IV(this, VV))
      }
    }
    Set;

    function pV(VV, XV) {
      let {
        _intern: PV,
        _key: tV
      } = VV;
      const pV = tV(XV);
      return PV.has(pV) ? PV.get(pV) : XV
    }

    function fV(VV, XV) {
      let {
        _intern: PV,
        _key: tV
      } = VV;
      const pV = tV(XV);
      return PV.has(pV) ? PV.get(pV) : (PV.set(pV, XV), XV)
    }

    function IV(VV, XV) {
      let {
        _intern: PV,
        _key: tV
      } = VV;
      const pV = tV(XV);
      return PV.has(pV) && (XV = PV.get(pV), PV.delete(pV)), XV
    }

    function SV(VV) {
      return null !== VV && "object" === typeof VV ? VV.valueOf() : VV
    }
    var gV = PV(7614);
    const jV = Symbol("implicit");

    function ZV() {
      var VV = new tV,
        XV = [],
        PV = [],
        pV = jV;

      function fV(tV) {
        let fV = VV.get(tV);
        if (void 0 === fV) {
          if (pV !== jV) return pV;
          VV.set(tV, fV = XV.push(tV) - 1)
        }
        return PV[fV % PV.length]
      }
      return fV.domain = function(PV) {
        if (!arguments.length) return XV.slice();
        XV = [], VV = new tV;
        for (const tV of PV) VV.has(tV) || VV.set(tV, XV.push(tV) - 1);
        return fV
      }, fV.range = function(VV) {
        return arguments.length ? (PV = Array.from(VV), fV) : PV.slice()
      }, fV.unknown = function(VV) {
        return arguments.length ? (pV = VV, fV) : pV
      }, fV.copy = function() {
        return ZV(XV, PV).unknown(pV)
      }, gV.i.apply(fV, arguments), fV
    }
  },
  7686: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => tV
    });
    Array.prototype.slice;

    function tV(VV) {
      return "object" === typeof VV && "length" in VV ? VV : Array.from(VV)
    }
  },
  7566: (VV, XV, PV) => {
    function tV(VV) {
      return function() {
        return VV
      }
    }
    PV.d(XV, {
      d: () => tV
    })
  },
  7575: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => jV
    });
    const tV = Math.PI,
      pV = 2 * tV,
      fV = 1e-6,
      IV = pV - fV;

    function SV(VV) {
      this._ += VV[0];
      for (let XV = 1, PV = VV.length; XV < PV; ++XV) this._ += arguments[XV] + VV[XV]
    }
    class gV {
      constructor(VV) {
        this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == VV ? SV : function(VV) {
          let XV = Math.floor(VV);
          if (!(XV >= 0)) throw new Error(`invalid digits: ${VV}`);
          if (XV > 15) return SV;
          const PV = 10 ** XV;
          return function(VV) {
            this._ += VV[0];
            for (let XV = 1, tV = VV.length; XV < tV; ++XV) this._ += Math.round(arguments[XV] * PV) / PV + VV[XV]
          }
        }(VV)
      }
      moveTo(VV, XV) {
        this._append`M${this._x0=this._x1=+VV},${this._y0=this._y1=+XV}`
      }
      closePath() {
        null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
      }
      lineTo(VV, XV) {
        this._append`L${this._x1=+VV},${this._y1=+XV}`
      }
      quadraticCurveTo(VV, XV, PV, tV) {
        this._append`Q${+VV},${+XV},${this._x1=+PV},${this._y1=+tV}`
      }
      bezierCurveTo(VV, XV, PV, tV, pV, fV) {
        this._append`C${+VV},${+XV},${+PV},${+tV},${this._x1=+pV},${this._y1=+fV}`
      }
      arcTo(VV, XV, PV, pV, IV) {
        if (VV = +VV, XV = +XV, PV = +PV, pV = +pV, (IV = +IV) < 0) throw new Error(`negative radius: ${IV}`);
        let SV = this._x1,
          gV = this._y1,
          jV = PV - VV,
          ZV = pV - XV,
          cV = SV - VV,
          bV = gV - XV,
          kV = cV * cV + bV * bV;
        if (null === this._x1) this._append`M${this._x1=VV},${this._y1=XV}`;
        else if (kV > fV)
          if (Math.abs(bV * jV - ZV * cV) > fV && IV) {
            let LV = PV - SV,
              TV = pV - gV,
              wV = jV * jV + ZV * ZV,
              nV = LV * LV + TV * TV,
              eV = Math.sqrt(wV),
              sV = Math.sqrt(kV),
              YV = IV * Math.tan((tV - Math.acos((wV + kV - nV) / (2 * eV * sV))) / 2),
              UV = YV / sV,
              CV = YV / eV;
            Math.abs(UV - 1) > fV && this._append`L${VV+UV*cV},${XV+UV*bV}`, this._append`A${IV},${IV},0,0,${+(bV*LV>cV*TV)},${this._x1=VV+CV*jV},${this._y1=XV+CV*ZV}`
          } else this._append`L${this._x1=VV},${this._y1=XV}`;
        else;
      }
      arc(VV, XV, PV, SV, gV, jV) {
        if (VV = +VV, XV = +XV, jV = !!jV, (PV = +PV) < 0) throw new Error(`negative radius: ${PV}`);
        let ZV = PV * Math.cos(SV),
          cV = PV * Math.sin(SV),
          bV = VV + ZV,
          kV = XV + cV,
          LV = 1 ^ jV,
          TV = jV ? SV - gV : gV - SV;
        null === this._x1 ? this._append`M${bV},${kV}` : (Math.abs(this._x1 - bV) > fV || Math.abs(this._y1 - kV) > fV) && this._append`L${bV},${kV}`, PV && (TV < 0 && (TV = TV % pV + pV), TV > IV ? this._append`A${PV},${PV},0,1,${LV},${VV-ZV},${XV-cV}A${PV},${PV},0,1,${LV},${this._x1=bV},${this._y1=kV}` : TV > fV && this._append`A${PV},${PV},0,${+(TV>=tV)},${LV},${this._x1=VV+PV*Math.cos(gV)},${this._y1=XV+PV*Math.sin(gV)}`)
      }
      rect(VV, XV, PV, tV) {
        this._append`M${this._x0=this._x1=+VV},${this._y0=this._y1=+XV}h${PV=+PV}v${+tV}h${-PV}Z`
      }
      toString() {
        return this._
      }
    }

    function jV(VV) {
      let XV = 3;
      return VV.digits = function(PV) {
        if (!arguments.length) return XV;
        if (null == PV) XV = null;
        else {
          const VV = Math.floor(PV);
          if (!(VV >= 0)) throw new RangeError(`invalid digits: ${PV}`);
          XV = VV
        }
        return VV
      }, () => new gV(XV)
    }
    gV.prototype
  },
  7428: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => fV
    });
    var tV = !0,
      pV = "Invariant failed";

    function fV(VV, XV) {
      if (!VV) {
        if (tV) throw new Error(pV);
        var PV = "function" === typeof XV ? XV() : XV,
          fV = PV ? "".concat(pV, ": ").concat(PV) : pV;
        throw new Error(fV)
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);