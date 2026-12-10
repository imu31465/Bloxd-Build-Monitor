/*! For license information please see hvkwon.143.33b2d9ce.chunk.js.LICENSE.txt */
export const id = 143;
export const ids = [143];
export const modules = {
  8650: function(NN, nN, eN) {
    var tN;
    ! function() {
      var ON, VN = 1e9,
        uN = {
          precision: 20,
          rounding: 4,
          toExpNeg: -7,
          toExpPos: 21,
          LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
        },
        KN = !0,
        HN = "[DecimalError] ",
        FN = HN + "Invalid argument: ",
        fN = HN + "Exponent out of range: ",
        rN = Math.floor,
        dN = Math.pow,
        LN = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
        BN = 1e7,
        jN = 9007199254740991,
        TN = rN(1286742750677284.5),
        hN = {};

      function RN(NN, nN) {
        var eN, tN, ON, VN, uN, HN, FN, fN, rN = NN.constructor,
          dN = rN.precision;
        if (!NN.s || !nN.s) return nN.s || (nN = new rN(NN)), KN ? sN(nN, dN) : nN;
        if (FN = NN.d, fN = nN.d, uN = NN.e, ON = nN.e, FN = FN.slice(), VN = uN - ON) {
          for (VN < 0 ? (tN = FN, VN = -VN, HN = fN.length) : (tN = fN, ON = uN, HN = FN.length), VN > (HN = (uN = Math.ceil(dN / 7)) > HN ? uN + 1 : HN + 1) && (VN = HN, tN.length = 1), tN.reverse(); VN--;) tN.push(0);
          tN.reverse()
        }
        for ((HN = FN.length) - (VN = fN.length) < 0 && (VN = HN, tN = fN, fN = FN, FN = tN), eN = 0; VN;) eN = (FN[--VN] = FN[VN] + fN[VN] + eN) / BN | 0, FN[VN] %= BN;
        for (eN && (FN.unshift(eN), ++ON), HN = FN.length; 0 == FN[--HN];) FN.pop();
        return nN.d = FN, nN.e = ON, KN ? sN(nN, dN) : nN
      }

      function XN(NN, nN, eN) {
        if (NN !== ~~NN || NN < nN || NN > eN) throw Error(FN + NN)
      }

      function YN(NN) {
        var nN, eN, tN, ON = NN.length - 1,
          VN = "",
          uN = NN[0];
        if (ON > 0) {
          for (VN += uN, nN = 1; nN < ON; nN++)(eN = 7 - (tN = NN[nN] + "").length) && (VN += ZN(eN)), VN += tN;
          (eN = 7 - (tN = (uN = NN[nN]) + "").length) && (VN += ZN(eN))
        } else if (0 === uN) return "0";
        for (; uN % 10 === 0;) uN /= 10;
        return VN + uN
      }
      hN.absoluteValue = hN.abs = function() {
        var NN = new this.constructor(this);
        return NN.s && (NN.s = 1), NN
      }, hN.comparedTo = hN.cmp = function(NN) {
        var nN, eN, tN, ON, VN = this;
        if (NN = new VN.constructor(NN), VN.s !== NN.s) return VN.s || -NN.s;
        if (VN.e !== NN.e) return VN.e > NN.e ^ VN.s < 0 ? 1 : -1;
        for (nN = 0, eN = (tN = VN.d.length) < (ON = NN.d.length) ? tN : ON; nN < eN; ++nN)
          if (VN.d[nN] !== NN.d[nN]) return VN.d[nN] > NN.d[nN] ^ VN.s < 0 ? 1 : -1;
        return tN === ON ? 0 : tN > ON ^ VN.s < 0 ? 1 : -1
      }, hN.decimalPlaces = hN.dp = function() {
        var NN = this,
          nN = NN.d.length - 1,
          eN = 7 * (nN - NN.e);
        if (nN = NN.d[nN])
          for (; nN % 10 == 0; nN /= 10) eN--;
        return eN < 0 ? 0 : eN
      }, hN.dividedBy = hN.div = function(NN) {
        return gN(this, new this.constructor(NN))
      }, hN.dividedToIntegerBy = hN.idiv = function(NN) {
        var nN = this.constructor;
        return sN(gN(this, new nN(NN), 0, 1), nN.precision)
      }, hN.equals = hN.eq = function(NN) {
        return !this.cmp(NN)
      }, hN.exponent = function() {
        return iN(this)
      }, hN.greaterThan = hN.gt = function(NN) {
        return this.cmp(NN) > 0
      }, hN.greaterThanOrEqualTo = hN.gte = function(NN) {
        return this.cmp(NN) >= 0
      }, hN.isInteger = hN.isint = function() {
        return this.e > this.d.length - 2
      }, hN.isNegative = hN.isneg = function() {
        return this.s < 0
      }, hN.isPositive = hN.ispos = function() {
        return this.s > 0
      }, hN.isZero = function() {
        return 0 === this.s
      }, hN.lessThan = hN.lt = function(NN) {
        return this.cmp(NN) < 0
      }, hN.lessThanOrEqualTo = hN.lte = function(NN) {
        return this.cmp(NN) < 1
      }, hN.logarithm = hN.log = function(NN) {
        var nN, eN = this,
          tN = eN.constructor,
          VN = tN.precision,
          uN = VN + 5;
        if (void 0 === NN) NN = new tN(10);
        else if ((NN = new tN(NN)).s < 1 || NN.eq(ON)) throw Error(HN + "NaN");
        if (eN.s < 1) throw Error(HN + (eN.s ? "NaN" : "-Infinity"));
        return eN.eq(ON) ? new tN(0) : (KN = !1, nN = gN(bN(eN, uN), bN(NN, uN), uN), KN = !0, sN(nN, VN))
      }, hN.minus = hN.sub = function(NN) {
        var nN = this;
        return NN = new nN.constructor(NN), nN.s == NN.s ? cN(nN, NN) : RN(nN, (NN.s = -NN.s, NN))
      }, hN.modulo = hN.mod = function(NN) {
        var nN, eN = this,
          tN = eN.constructor,
          ON = tN.precision;
        if (!(NN = new tN(NN)).s) throw Error(HN + "NaN");
        return eN.s ? (KN = !1, nN = gN(eN, NN, 0, 1).times(NN), KN = !0, eN.minus(nN)) : sN(new tN(eN), ON)
      }, hN.naturalExponential = hN.exp = function() {
        return JN(this)
      }, hN.naturalLogarithm = hN.ln = function() {
        return bN(this)
      }, hN.negated = hN.neg = function() {
        var NN = new this.constructor(this);
        return NN.s = -NN.s || 0, NN
      }, hN.plus = hN.add = function(NN) {
        var nN = this;
        return NN = new nN.constructor(NN), nN.s == NN.s ? RN(nN, NN) : cN(nN, (NN.s = -NN.s, NN))
      }, hN.precision = hN.sd = function(NN) {
        var nN, eN, tN, ON = this;
        if (void 0 !== NN && NN !== !!NN && 1 !== NN && 0 !== NN) throw Error(FN + NN);
        if (nN = iN(ON) + 1, eN = 7 * (tN = ON.d.length - 1) + 1, tN = ON.d[tN]) {
          for (; tN % 10 == 0; tN /= 10) eN--;
          for (tN = ON.d[0]; tN >= 10; tN /= 10) eN++
        }
        return NN && nN > eN ? nN : eN
      }, hN.squareRoot = hN.sqrt = function() {
        var NN, nN, eN, tN, ON, VN, uN, FN = this,
          fN = FN.constructor;
        if (FN.s < 1) {
          if (!FN.s) return new fN(0);
          throw Error(HN + "NaN")
        }
        for (NN = iN(FN), KN = !1, 0 == (ON = Math.sqrt(+FN)) || ON == 1 / 0 ? (((nN = YN(FN.d)).length + NN) % 2 == 0 && (nN += "0"), ON = Math.sqrt(nN), NN = rN((NN + 1) / 2) - (NN < 0 || NN % 2), tN = new fN(nN = ON == 1 / 0 ? "1e" + NN : (nN = ON.toExponential()).slice(0, nN.indexOf("e") + 1) + NN)) : tN = new fN(ON.toString()), ON = uN = (eN = fN.precision) + 3;;)
          if (tN = (VN = tN).plus(gN(FN, VN, uN + 2)).times(.5), YN(VN.d).slice(0, uN) === (nN = YN(tN.d)).slice(0, uN)) {
            if (nN = nN.slice(uN - 3, uN + 1), ON == uN && "4999" == nN) {
              if (sN(VN, eN + 1, 0), VN.times(VN).eq(FN)) {
                tN = VN;
                break
              }
            } else if ("9999" != nN) break;
            uN += 4
          } return KN = !0, sN(tN, eN)
      }, hN.times = hN.mul = function(NN) {
        var nN, eN, tN, ON, VN, uN, HN, FN, fN, rN = this,
          dN = rN.constructor,
          LN = rN.d,
          jN = (NN = new dN(NN)).d;
        if (!rN.s || !NN.s) return new dN(0);
        for (NN.s *= rN.s, eN = rN.e + NN.e, (FN = LN.length) < (fN = jN.length) && (VN = LN, LN = jN, jN = VN, uN = FN, FN = fN, fN = uN), VN = [], tN = uN = FN + fN; tN--;) VN.push(0);
        for (tN = fN; --tN >= 0;) {
          for (nN = 0, ON = FN + tN; ON > tN;) HN = VN[ON] + jN[tN] * LN[ON - tN - 1] + nN, VN[ON--] = HN % BN | 0, nN = HN / BN | 0;
          VN[ON] = (VN[ON] + nN) % BN | 0
        }
        for (; !VN[--uN];) VN.pop();
        return nN ? ++eN : VN.shift(), NN.d = VN, NN.e = eN, KN ? sN(NN, dN.precision) : NN
      }, hN.toDecimalPlaces = hN.todp = function(NN, nN) {
        var eN = this,
          tN = eN.constructor;
        return eN = new tN(eN), void 0 === NN ? eN : (XN(NN, 0, VN), void 0 === nN ? nN = tN.rounding : XN(nN, 0, 8), sN(eN, NN + iN(eN) + 1, nN))
      }, hN.toExponential = function(NN, nN) {
        var eN, tN = this,
          ON = tN.constructor;
        return void 0 === NN ? eN = oN(tN, !0) : (XN(NN, 0, VN), void 0 === nN ? nN = ON.rounding : XN(nN, 0, 8), eN = oN(tN = sN(new ON(tN), NN + 1, nN), !0, NN + 1)), eN
      }, hN.toFixed = function(NN, nN) {
        var eN, tN, ON = this,
          uN = ON.constructor;
        return void 0 === NN ? oN(ON) : (XN(NN, 0, VN), void 0 === nN ? nN = uN.rounding : XN(nN, 0, 8), eN = oN((tN = sN(new uN(ON), NN + iN(ON) + 1, nN)).abs(), !1, NN + iN(tN) + 1), ON.isneg() && !ON.isZero() ? "-" + eN : eN)
      }, hN.toInteger = hN.toint = function() {
        var NN = this,
          nN = NN.constructor;
        return sN(new nN(NN), iN(NN) + 1, nN.rounding)
      }, hN.toNumber = function() {
        return +this
      }, hN.toPower = hN.pow = function(NN) {
        var nN, eN, tN, VN, uN, FN, fN = this,
          dN = fN.constructor,
          LN = +(NN = new dN(NN));
        if (!NN.s) return new dN(ON);
        if (!(fN = new dN(fN)).s) {
          if (NN.s < 1) throw Error(HN + "Infinity");
          return fN
        }
        if (fN.eq(ON)) return fN;
        if (tN = dN.precision, NN.eq(ON)) return sN(fN, tN);
        if (FN = (nN = NN.e) >= (eN = NN.d.length - 1), uN = fN.s, FN) {
          if ((eN = LN < 0 ? -LN : LN) <= jN) {
            for (VN = new dN(ON), nN = Math.ceil(tN / 7 + 4), KN = !1; eN % 2 && yN((VN = VN.times(fN)).d, nN), 0 !== (eN = rN(eN / 2));) yN((fN = fN.times(fN)).d, nN);
            return KN = !0, NN.s < 0 ? new dN(ON).div(VN) : sN(VN, tN)
          }
        } else if (uN < 0) throw Error(HN + "NaN");
        return uN = uN < 0 && 1 & NN.d[Math.max(nN, eN)] ? -1 : 1, fN.s = 1, KN = !1, VN = NN.times(bN(fN, tN + 12)), KN = !0, (VN = JN(VN)).s = uN, VN
      }, hN.toPrecision = function(NN, nN) {
        var eN, tN, ON = this,
          uN = ON.constructor;
        return void 0 === NN ? tN = oN(ON, (eN = iN(ON)) <= uN.toExpNeg || eN >= uN.toExpPos) : (XN(NN, 1, VN), void 0 === nN ? nN = uN.rounding : XN(nN, 0, 8), tN = oN(ON = sN(new uN(ON), NN, nN), NN <= (eN = iN(ON)) || eN <= uN.toExpNeg, NN)), tN
      }, hN.toSignificantDigits = hN.tosd = function(NN, nN) {
        var eN = this.constructor;
        return void 0 === NN ? (NN = eN.precision, nN = eN.rounding) : (XN(NN, 1, VN), void 0 === nN ? nN = eN.rounding : XN(nN, 0, 8)), sN(new eN(this), NN, nN)
      }, hN.toString = hN.valueOf = hN.val = hN.toJSON = function() {
        var NN = this,
          nN = iN(NN),
          eN = NN.constructor;
        return oN(NN, nN <= eN.toExpNeg || nN >= eN.toExpPos)
      };
      var gN = function() {
        function NN(NN, nN) {
          var eN, tN = 0,
            ON = NN.length;
          for (NN = NN.slice(); ON--;) eN = NN[ON] * nN + tN, NN[ON] = eN % BN | 0, tN = eN / BN | 0;
          return tN && NN.unshift(tN), NN
        }

        function nN(NN, nN, eN, tN) {
          var ON, VN;
          if (eN != tN) VN = eN > tN ? 1 : -1;
          else
            for (ON = VN = 0; ON < eN; ON++)
              if (NN[ON] != nN[ON]) {
                VN = NN[ON] > nN[ON] ? 1 : -1;
                break
              } return VN
        }

        function eN(NN, nN, eN) {
          for (var tN = 0; eN--;) NN[eN] -= tN, tN = NN[eN] < nN[eN] ? 1 : 0, NN[eN] = tN * BN + NN[eN] - nN[eN];
          for (; !NN[0] && NN.length > 1;) NN.shift()
        }
        return function(tN, ON, VN, uN) {
          var KN, FN, fN, rN, dN, LN, jN, TN, hN, RN, XN, YN, gN, JN, wN, ZN, bN, GN, cN = tN.constructor,
            oN = tN.s == ON.s ? 1 : -1,
            yN = tN.d,
            CN = ON.d;
          if (!tN.s) return new cN(tN);
          if (!ON.s) throw Error(HN + "Division by zero");
          for (FN = tN.e - ON.e, bN = CN.length, wN = yN.length, TN = (jN = new cN(oN)).d = [], fN = 0; CN[fN] == (yN[fN] || 0);) ++fN;
          if (CN[fN] > (yN[fN] || 0) && --FN, (YN = null == VN ? VN = cN.precision : uN ? VN + (iN(tN) - iN(ON)) + 1 : VN) < 0) return new cN(0);
          if (YN = YN / 7 + 2 | 0, fN = 0, 1 == bN)
            for (rN = 0, CN = CN[0], YN++;
              (fN < wN || rN) && YN--; fN++) gN = rN * BN + (yN[fN] || 0), TN[fN] = gN / CN | 0, rN = gN % CN | 0;
          else {
            for ((rN = BN / (CN[0] + 1) | 0) > 1 && (CN = NN(CN, rN), yN = NN(yN, rN), bN = CN.length, wN = yN.length), JN = bN, RN = (hN = yN.slice(0, bN)).length; RN < bN;) hN[RN++] = 0;
            (GN = CN.slice()).unshift(0), ZN = CN[0], CN[1] >= BN / 2 && ++ZN;
            do {
              rN = 0, (KN = nN(CN, hN, bN, RN)) < 0 ? (XN = hN[0], bN != RN && (XN = XN * BN + (hN[1] || 0)), (rN = XN / ZN | 0) > 1 ? (rN >= BN && (rN = BN - 1), 1 == (KN = nN(dN = NN(CN, rN), hN, LN = dN.length, RN = hN.length)) && (rN--, eN(dN, bN < LN ? GN : CN, LN))) : (0 == rN && (KN = rN = 1), dN = CN.slice()), (LN = dN.length) < RN && dN.unshift(0), eN(hN, dN, RN), -1 == KN && (KN = nN(CN, hN, bN, RN = hN.length)) < 1 && (rN++, eN(hN, bN < RN ? GN : CN, RN)), RN = hN.length) : 0 === KN && (rN++, hN = [0]), TN[fN++] = rN, KN && hN[0] ? hN[RN++] = yN[JN] || 0 : (hN = [yN[JN]], RN = 1)
            } while ((JN++ < wN || void 0 !== hN[0]) && YN--)
          }
          return TN[0] || TN.shift(), jN.e = FN, sN(jN, uN ? VN + iN(jN) + 1 : VN)
        }
      }();

      function JN(NN, nN) {
        var eN, tN, VN, uN, HN, FN = 0,
          rN = 0,
          LN = NN.constructor,
          BN = LN.precision;
        if (iN(NN) > 16) throw Error(fN + iN(NN));
        if (!NN.s) return new LN(ON);
        for (null == nN ? (KN = !1, HN = BN) : HN = nN, uN = new LN(.03125); NN.abs().gte(.1);) NN = NN.times(uN), rN += 5;
        for (HN += Math.log(dN(2, rN)) / Math.LN10 * 2 + 5 | 0, eN = tN = VN = new LN(ON), LN.precision = HN;;) {
          if (tN = sN(tN.times(NN), HN), eN = eN.times(++FN), YN((uN = VN.plus(gN(tN, eN, HN))).d).slice(0, HN) === YN(VN.d).slice(0, HN)) {
            for (; rN--;) VN = sN(VN.times(VN), HN);
            return LN.precision = BN, null == nN ? (KN = !0, sN(VN, BN)) : VN
          }
          VN = uN
        }
      }

      function iN(NN) {
        for (var nN = 7 * NN.e, eN = NN.d[0]; eN >= 10; eN /= 10) nN++;
        return nN
      }

      function wN(NN, nN, eN) {
        if (nN > NN.LN10.sd()) throw KN = !0, eN && (NN.precision = eN), Error(HN + "LN10 precision limit exceeded");
        return sN(new NN(NN.LN10), nN)
      }

      function ZN(NN) {
        for (var nN = ""; NN--;) nN += "0";
        return nN
      }

      function bN(NN, nN) {
        var eN, tN, VN, uN, FN, fN, rN, dN, LN, BN = 1,
          jN = NN,
          TN = jN.d,
          hN = jN.constructor,
          RN = hN.precision;
        if (jN.s < 1) throw Error(HN + (jN.s ? "NaN" : "-Infinity"));
        if (jN.eq(ON)) return new hN(0);
        if (null == nN ? (KN = !1, dN = RN) : dN = nN, jN.eq(10)) return null == nN && (KN = !0), wN(hN, dN);
        if (dN += 10, hN.precision = dN, tN = (eN = YN(TN)).charAt(0), uN = iN(jN), !(Math.abs(uN) < 15e14)) return rN = wN(hN, dN + 2, RN).times(uN + ""), jN = bN(new hN(tN + "." + eN.slice(1)), dN - 10).plus(rN), hN.precision = RN, null == nN ? (KN = !0, sN(jN, RN)) : jN;
        for (; tN < 7 && 1 != tN || 1 == tN && eN.charAt(1) > 3;) tN = (eN = YN((jN = jN.times(NN)).d)).charAt(0), BN++;
        for (uN = iN(jN), tN > 1 ? (jN = new hN("0." + eN), uN++) : jN = new hN(tN + "." + eN.slice(1)), fN = FN = jN = gN(jN.minus(ON), jN.plus(ON), dN), LN = sN(jN.times(jN), dN), VN = 3;;) {
          if (FN = sN(FN.times(LN), dN), YN((rN = fN.plus(gN(FN, new hN(VN), dN))).d).slice(0, dN) === YN(fN.d).slice(0, dN)) return fN = fN.times(2), 0 !== uN && (fN = fN.plus(wN(hN, dN + 2, RN).times(uN + ""))), fN = gN(fN, new hN(BN), dN), hN.precision = RN, null == nN ? (KN = !0, sN(fN, RN)) : fN;
          fN = rN, VN += 2
        }
      }

      function GN(NN, nN) {
        var eN, tN, ON;
        for ((eN = nN.indexOf(".")) > -1 && (nN = nN.replace(".", "")), (tN = nN.search(/e/i)) > 0 ? (eN < 0 && (eN = tN), eN += +nN.slice(tN + 1), nN = nN.substring(0, tN)) : eN < 0 && (eN = nN.length), tN = 0; 48 === nN.charCodeAt(tN);) ++tN;
        for (ON = nN.length; 48 === nN.charCodeAt(ON - 1);) --ON;
        if (nN = nN.slice(tN, ON)) {
          if (ON -= tN, eN = eN - tN - 1, NN.e = rN(eN / 7), NN.d = [], tN = (eN + 1) % 7, eN < 0 && (tN += 7), tN < ON) {
            for (tN && NN.d.push(+nN.slice(0, tN)), ON -= 7; tN < ON;) NN.d.push(+nN.slice(tN, tN += 7));
            tN = 7 - (nN = nN.slice(tN)).length
          } else tN -= ON;
          for (; tN--;) nN += "0";
          if (NN.d.push(+nN), KN && (NN.e > TN || NN.e < -TN)) throw Error(fN + eN)
        } else NN.s = 0, NN.e = 0, NN.d = [0];
        return NN
      }

      function sN(NN, nN, eN) {
        var tN, ON, VN, uN, HN, FN, LN, jN, hN = NN.d;
        for (uN = 1, VN = hN[0]; VN >= 10; VN /= 10) uN++;
        if ((tN = nN - uN) < 0) tN += 7, ON = nN, LN = hN[jN = 0];
        else {
          if ((jN = Math.ceil((tN + 1) / 7)) >= (VN = hN.length)) return NN;
          for (LN = VN = hN[jN], uN = 1; VN >= 10; VN /= 10) uN++;
          ON = (tN %= 7) - 7 + uN
        }
        if (void 0 !== eN && (HN = LN / (VN = dN(10, uN - ON - 1)) % 10 | 0, FN = nN < 0 || void 0 !== hN[jN + 1] || LN % VN, FN = eN < 4 ? (HN || FN) && (0 == eN || eN == (NN.s < 0 ? 3 : 2)) : HN > 5 || 5 == HN && (4 == eN || FN || 6 == eN && (tN > 0 ? ON > 0 ? LN / dN(10, uN - ON) : 0 : hN[jN - 1]) % 10 & 1 || eN == (NN.s < 0 ? 8 : 7))), nN < 1 || !hN[0]) return FN ? (VN = iN(NN), hN.length = 1, nN = nN - VN - 1, hN[0] = dN(10, (7 - nN % 7) % 7), NN.e = rN(-nN / 7) || 0) : (hN.length = 1, hN[0] = NN.e = NN.s = 0), NN;
        if (0 == tN ? (hN.length = jN, VN = 1, jN--) : (hN.length = jN + 1, VN = dN(10, 7 - tN), hN[jN] = ON > 0 ? (LN / dN(10, uN - ON) % dN(10, ON) | 0) * VN : 0), FN)
          for (;;) {
            if (0 == jN) {
              (hN[0] += VN) == BN && (hN[0] = 1, ++NN.e);
              break
            }
            if (hN[jN] += VN, hN[jN] != BN) break;
            hN[jN--] = 0, VN = 1
          }
        for (tN = hN.length; 0 === hN[--tN];) hN.pop();
        if (KN && (NN.e > TN || NN.e < -TN)) throw Error(fN + iN(NN));
        return NN
      }

      function cN(NN, nN) {
        var eN, tN, ON, VN, uN, HN, FN, fN, rN, dN, LN = NN.constructor,
          jN = LN.precision;
        if (!NN.s || !nN.s) return nN.s ? nN.s = -nN.s : nN = new LN(NN), KN ? sN(nN, jN) : nN;
        if (FN = NN.d, dN = nN.d, tN = nN.e, fN = NN.e, FN = FN.slice(), uN = fN - tN) {
          for ((rN = uN < 0) ? (eN = FN, uN = -uN, HN = dN.length) : (eN = dN, tN = fN, HN = FN.length), uN > (ON = Math.max(Math.ceil(jN / 7), HN) + 2) && (uN = ON, eN.length = 1), eN.reverse(), ON = uN; ON--;) eN.push(0);
          eN.reverse()
        } else {
          for ((rN = (ON = FN.length) < (HN = dN.length)) && (HN = ON), ON = 0; ON < HN; ON++)
            if (FN[ON] != dN[ON]) {
              rN = FN[ON] < dN[ON];
              break
            } uN = 0
        }
        for (rN && (eN = FN, FN = dN, dN = eN, nN.s = -nN.s), HN = FN.length, ON = dN.length - HN; ON > 0; --ON) FN[HN++] = 0;
        for (ON = dN.length; ON > uN;) {
          if (FN[--ON] < dN[ON]) {
            for (VN = ON; VN && 0 === FN[--VN];) FN[VN] = BN - 1;
            --FN[VN], FN[ON] += BN
          }
          FN[ON] -= dN[ON]
        }
        for (; 0 === FN[--HN];) FN.pop();
        for (; 0 === FN[0]; FN.shift()) --tN;
        return FN[0] ? (nN.d = FN, nN.e = tN, KN ? sN(nN, jN) : nN) : new LN(0)
      }

      function oN(NN, nN, eN) {
        var tN, ON = iN(NN),
          VN = YN(NN.d),
          uN = VN.length;
        return nN ? (eN && (tN = eN - uN) > 0 ? VN = VN.charAt(0) + "." + VN.slice(1) + ZN(tN) : uN > 1 && (VN = VN.charAt(0) + "." + VN.slice(1)), VN = VN + (ON < 0 ? "e" : "e+") + ON) : ON < 0 ? (VN = "0." + ZN(-ON - 1) + VN, eN && (tN = eN - uN) > 0 && (VN += ZN(tN))) : ON >= uN ? (VN += ZN(ON + 1 - uN), eN && (tN = eN - ON - 1) > 0 && (VN = VN + "." + ZN(tN))) : ((tN = ON + 1) < uN && (VN = VN.slice(0, tN) + "." + VN.slice(tN)), eN && (tN = eN - uN) > 0 && (ON + 1 === uN && (VN += "."), VN += ZN(tN))), NN.s < 0 ? "-" + VN : VN
      }

      function yN(NN, nN) {
        if (NN.length > nN) return NN.length = nN, !0
      }

      function CN(NN) {
        if (!NN || "object" !== typeof NN) throw Error(HN + "Object expected");
        var nN, eN, tN, ON = ["precision", 1, VN, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
        for (nN = 0; nN < ON.length; nN += 3)
          if (void 0 !== (tN = NN[eN = ON[nN]])) {
            if (!(rN(tN) === tN && tN >= ON[nN + 1] && tN <= ON[nN + 2])) throw Error(FN + eN + ": " + tN);
            this[eN] = tN
          } if (void 0 !== (tN = NN[eN = "LN10"])) {
          if (tN != Math.LN10) throw Error(FN + eN + ": " + tN);
          this[eN] = new this(tN)
        }
        return this
      }
      uN = function NN(nN) {
        var eN, tN, ON;

        function VN(NN) {
          var nN = this;
          if (!(nN instanceof VN)) return new VN(NN);
          if (nN.constructor = VN, NN instanceof VN) return nN.s = NN.s, nN.e = NN.e, void(nN.d = (NN = NN.d) ? NN.slice() : NN);
          if ("number" === typeof NN) {
            if (0 * NN !== 0) throw Error(FN + NN);
            if (NN > 0) nN.s = 1;
            else {
              if (!(NN < 0)) return nN.s = 0, nN.e = 0, void(nN.d = [0]);
              NN = -NN, nN.s = -1
            }
            return NN === ~~NN && NN < 1e7 ? (nN.e = 0, void(nN.d = [NN])) : GN(nN, NN.toString())
          }
          if ("string" !== typeof NN) throw Error(FN + NN);
          if (45 === NN.charCodeAt(0) ? (NN = NN.slice(1), nN.s = -1) : nN.s = 1, !LN.test(NN)) throw Error(FN + NN);
          GN(nN, NN)
        }
        if (VN.prototype = hN, VN.ROUND_UP = 0, VN.ROUND_DOWN = 1, VN.ROUND_CEIL = 2, VN.ROUND_FLOOR = 3, VN.ROUND_HALF_UP = 4, VN.ROUND_HALF_DOWN = 5, VN.ROUND_HALF_EVEN = 6, VN.ROUND_HALF_CEIL = 7, VN.ROUND_HALF_FLOOR = 8, VN.clone = NN, VN.config = VN.set = CN, void 0 === nN && (nN = {}), nN)
          for (ON = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], eN = 0; eN < ON.length;) nN.hasOwnProperty(tN = ON[eN++]) || (nN[tN] = this[tN]);
        return VN.config(nN), VN
      }(uN), uN.default = uN.Decimal = uN, ON = new uN(1), void 0 === (tN = function() {
        return uN
      }.call(nN, eN, nN, NN)) || (NN.exports = tN)
    }()
  },
  8207: (NN, nN, eN) => {
    var tN = eN(7665)(eN(7519), "DataView");
    NN.exports = tN
  },
  7651: (NN, nN, eN) => {
    var tN = eN(7654),
      ON = eN(7701),
      VN = eN(7709),
      uN = eN(7717),
      KN = eN(7720);

    function HN(NN) {
      var nN = -1,
        eN = null == NN ? 0 : NN.length;
      for (this.clear(); ++nN < eN;) {
        var tN = NN[nN];
        this.set(tN[0], tN[1])
      }
    }
    HN.prototype.clear = tN, HN.prototype.delete = ON, HN.prototype.get = VN, HN.prototype.has = uN, HN.prototype.set = KN, NN.exports = HN
  },
  7722: (NN, nN, eN) => {
    var tN = eN(7724),
      ON = eN(7728),
      VN = eN(7742),
      uN = eN(7744),
      KN = eN(7752);

    function HN(NN) {
      var nN = -1,
        eN = null == NN ? 0 : NN.length;
      for (this.clear(); ++nN < eN;) {
        var tN = NN[nN];
        this.set(tN[0], tN[1])
      }
    }
    HN.prototype.clear = tN, HN.prototype.delete = ON, HN.prototype.get = VN, HN.prototype.has = uN, HN.prototype.set = KN, NN.exports = HN
  },
  7761: (NN, nN, eN) => {
    var tN = eN(7665)(eN(7519), "Map");
    NN.exports = tN
  },
  7641: (NN, nN, eN) => {
    var tN = eN(7646),
      ON = eN(7766),
      VN = eN(7782),
      uN = eN(7790),
      KN = eN(7797);

    function HN(NN) {
      var nN = -1,
        eN = null == NN ? 0 : NN.length;
      for (this.clear(); ++nN < eN;) {
        var tN = NN[nN];
        this.set(tN[0], tN[1])
      }
    }
    HN.prototype.clear = tN, HN.prototype.delete = ON, HN.prototype.get = VN, HN.prototype.has = uN, HN.prototype.set = KN, NN.exports = HN
  },
  8210: (NN, nN, eN) => {
    var tN = eN(7665)(eN(7519), "Promise");
    NN.exports = tN
  },
  8219: (NN, nN, eN) => {
    var tN = eN(7665)(eN(7519), "Set");
    NN.exports = tN
  },
  8027: (NN, nN, eN) => {
    var tN = eN(7641),
      ON = eN(8030),
      VN = eN(8036);

    function uN(NN) {
      var nN = -1,
        eN = null == NN ? 0 : NN.length;
      for (this.__data__ = new tN; ++nN < eN;) this.add(NN[nN])
    }
    uN.prototype.add = uN.prototype.push = ON, uN.prototype.has = VN, NN.exports = uN
  },
  7979: (NN, nN, eN) => {
    var tN = eN(7722),
      ON = eN(7981),
      VN = eN(7988),
      uN = eN(7991),
      KN = eN(7996),
      HN = eN(8005);

    function FN(NN) {
      var nN = this.__data__ = new tN(NN);
      this.size = nN.size
    }
    FN.prototype.clear = ON, FN.prototype.delete = VN, FN.prototype.get = uN, FN.prototype.has = KN, FN.prototype.set = HN, NN.exports = FN
  },
  7554: (NN, nN, eN) => {
    var tN = eN(7519).Symbol;
    NN.exports = tN
  },
  8064: (NN, nN, eN) => {
    var tN = eN(7519).Uint8Array;
    NN.exports = tN
  },
  8226: (NN, nN, eN) => {
    var tN = eN(7665)(eN(7519), "WeakMap");
    NN.exports = tN
  },
  8368: NN => {
    NN.exports = function(NN, nN, eN) {
      switch (eN.length) {
        case 0:
          return NN.call(nN);
        case 1:
          return NN.call(nN, eN[0]);
        case 2:
          return NN.call(nN, eN[0], eN[1]);
        case 3:
          return NN.call(nN, eN[0], eN[1], eN[2])
      }
      return NN.apply(nN, eN)
    }
  },
  8706: NN => {
    NN.exports = function(NN, nN) {
      for (var eN = -1, tN = null == NN ? 0 : NN.length; ++eN < tN;)
        if (!nN(NN[eN], eN, NN)) return !1;
      return !0
    }
  },
  8106: NN => {
    NN.exports = function(NN, nN) {
      for (var eN = -1, tN = null == NN ? 0 : NN.length, ON = 0, VN = []; ++eN < tN;) {
        var uN = NN[eN];
        nN(uN, eN, NN) && (VN[ON++] = uN)
      }
      return VN
    }
  },
  8448: (NN, nN, eN) => {
    var tN = eN(8453);
    NN.exports = function(NN, nN) {
      return !!(null == NN ? 0 : NN.length) && tN(NN, nN, 0) > -1
    }
  },
  8467: NN => {
    NN.exports = function(NN, nN, eN) {
      for (var tN = -1, ON = null == NN ? 0 : NN.length; ++tN < ON;)
        if (eN(nN, NN[tN])) return !0;
      return !1
    }
  },
  8126: (NN, nN, eN) => {
    var tN = eN(8131),
      ON = eN(7941),
      VN = eN(7583),
      uN = eN(8136),
      KN = eN(7906),
      HN = eN(8150),
      FN = Object.prototype.hasOwnProperty;
    NN.exports = function(NN, nN) {
      var eN = VN(NN),
        fN = !eN && ON(NN),
        rN = !eN && !fN && uN(NN),
        dN = !eN && !fN && !rN && HN(NN),
        LN = eN || fN || rN || dN,
        BN = LN ? tN(NN.length, String) : [],
        jN = BN.length;
      for (var TN in NN) !nN && !FN.call(NN, TN) || LN && ("length" == TN || rN && ("offset" == TN || "parent" == TN) || dN && ("buffer" == TN || "byteLength" == TN || "byteOffset" == TN) || KN(TN, jN)) || BN.push(TN);
      return BN
    }
  },
  7816: NN => {
    NN.exports = function(NN, nN) {
      for (var eN = -1, tN = null == NN ? 0 : NN.length, ON = Array(tN); ++eN < tN;) ON[eN] = nN(NN[eN], eN, NN);
      return ON
    }
  },
  7931: NN => {
    NN.exports = function(NN, nN) {
      for (var eN = -1, tN = nN.length, ON = NN.length; ++eN < tN;) NN[ON + eN] = nN[eN];
      return NN
    }
  },
  8044: NN => {
    NN.exports = function(NN, nN) {
      for (var eN = -1, tN = null == NN ? 0 : NN.length; ++eN < tN;)
        if (nN(NN[eN], eN, NN)) return !0;
      return !1
    }
  },
  8531: NN => {
    NN.exports = function(NN) {
      return NN.split("")
    }
  },
  7730: (NN, nN, eN) => {
    var tN = eN(7738);
    NN.exports = function(NN, nN) {
      for (var eN = NN.length; eN--;)
        if (tN(NN[eN][0], nN)) return eN;
      return -1
    }
  },
  8697: (NN, nN, eN) => {
    var tN = eN(8392);
    NN.exports = function(NN, nN, eN) {
      "__proto__" == nN && tN ? tN(NN, nN, {
        configurable: !0,
        enumerable: !0,
        value: eN,
        writable: !0
      }) : NN[nN] = eN
    }
  },
  8307: (NN, nN, eN) => {
    var tN = eN(8315),
      ON = eN(8334)(tN);
    NN.exports = ON
  },
  8713: (NN, nN, eN) => {
    var tN = eN(8307);
    NN.exports = function(NN, nN) {
      var eN = !0;
      return tN(NN, (function(NN, tN, ON) {
        return eN = !!nN(NN, tN, ON)
      })), eN
    }
  },
  8611: (NN, nN, eN) => {
    var tN = eN(7545);
    NN.exports = function(NN, nN, eN) {
      for (var ON = -1, VN = NN.length; ++ON < VN;) {
        var uN = NN[ON],
          KN = nN(uN);
        if (null != KN && (void 0 === HN ? KN === KN && !tN(KN) : eN(KN, HN))) var HN = KN,
          FN = uN
      }
      return FN
    }
  },
  8459: NN => {
    NN.exports = function(NN, nN, eN, tN) {
      for (var ON = NN.length, VN = eN + (tN ? 1 : -1); tN ? VN-- : ++VN < ON;)
        if (nN(NN[VN], VN, NN)) return VN;
      return -1
    }
  },
  7925: (NN, nN, eN) => {
    var tN = eN(7931),
      ON = eN(7935);
    NN.exports = function NN(nN, eN, VN, uN, KN) {
      var HN = -1,
        FN = nN.length;
      for (VN || (VN = ON), KN || (KN = []); ++HN < FN;) {
        var fN = nN[HN];
        eN > 0 && VN(fN) ? eN > 1 ? NN(fN, eN - 1, VN, uN, KN) : tN(KN, fN) : uN || (KN[KN.length] = fN)
      }
      return KN
    }
  },
  8320: (NN, nN, eN) => {
    var tN = eN(8328)();
    NN.exports = tN
  },
  8315: (NN, nN, eN) => {
    var tN = eN(8320),
      ON = eN(8120);
    NN.exports = function(NN, nN) {
      return NN && tN(NN, nN, ON)
    }
  },
  7602: (NN, nN, eN) => {
    var tN = eN(7611),
      ON = eN(7818);
    NN.exports = function(NN, nN) {
      for (var eN = 0, VN = (nN = tN(nN, NN)).length; null != NN && eN < VN;) NN = NN[ON(nN[eN++])];
      return eN && eN == VN ? NN : void 0
    }
  },
  8092: (NN, nN, eN) => {
    var tN = eN(7931),
      ON = eN(7583);
    NN.exports = function(NN, nN, eN) {
      var VN = nN(NN);
      return ON(NN) ? VN : tN(VN, eN(NN))
    }
  },
  7552: (NN, nN, eN) => {
    var tN = eN(7554),
      ON = eN(7558),
      VN = eN(7565),
      uN = tN ? tN.toStringTag : void 0;
    NN.exports = function(NN) {
      return null == NN ? void 0 === NN ? "[object Undefined]" : "[object Null]" : uN && uN in Object(NN) ? ON(NN) : VN(NN)
    }
  },
  8615: NN => {
    NN.exports = function(NN, nN) {
      return NN > nN
    }
  },
  8261: NN => {
    NN.exports = function(NN, nN) {
      return null != NN && nN in Object(NN)
    }
  },
  8453: (NN, nN, eN) => {
    var tN = eN(8459),
      ON = eN(8461),
      VN = eN(8465);
    NN.exports = function(NN, nN, eN) {
      return nN === nN ? VN(NN, nN, eN) : tN(NN, ON, eN)
    }
  },
  7948: (NN, nN, eN) => {
    var tN = eN(7552),
      ON = eN(7567);
    NN.exports = function(NN) {
      return ON(NN) && "[object Arguments]" == tN(NN)
    }
  },
  8013: (NN, nN, eN) => {
    var tN = eN(8016),
      ON = eN(7567);
    NN.exports = function NN(nN, eN, VN, uN, KN) {
      return nN === eN || (null == nN || null == eN || !ON(nN) && !ON(eN) ? nN !== nN && eN !== eN : tN(nN, eN, VN, uN, NN, KN))
    }
  },
  8016: (NN, nN, eN) => {
    var tN = eN(7979),
      ON = eN(8025),
      VN = eN(8058),
      uN = eN(8077),
      KN = eN(8202),
      HN = eN(7583),
      FN = eN(8136),
      fN = eN(8150),
      rN = "[object Arguments]",
      dN = "[object Array]",
      LN = "[object Object]",
      BN = Object.prototype.hasOwnProperty;
    NN.exports = function(NN, nN, eN, jN, TN, hN) {
      var RN = HN(NN),
        XN = HN(nN),
        YN = RN ? dN : KN(NN),
        gN = XN ? dN : KN(nN),
        JN = (YN = YN == rN ? LN : YN) == LN,
        iN = (gN = gN == rN ? LN : gN) == LN,
        wN = YN == gN;
      if (wN && FN(NN)) {
        if (!FN(nN)) return !1;
        RN = !0, JN = !1
      }
      if (wN && !JN) return hN || (hN = new tN), RN || fN(NN) ? ON(NN, nN, eN, jN, TN, hN) : VN(NN, nN, YN, eN, jN, TN, hN);
      if (!(1 & eN)) {
        var ZN = JN && BN.call(NN, "__wrapped__"),
          bN = iN && BN.call(nN, "__wrapped__");
        if (ZN || bN) {
          var GN = ZN ? NN.value() : NN,
            sN = bN ? nN.value() : nN;
          return hN || (hN = new tN), TN(GN, sN, eN, jN, hN)
        }
      }
      return !!wN && (hN || (hN = new tN), uN(NN, nN, eN, jN, TN, hN))
    }
  },
  7974: (NN, nN, eN) => {
    var tN = eN(7979),
      ON = eN(8013);
    NN.exports = function(NN, nN, eN, VN) {
      var uN = eN.length,
        KN = uN,
        HN = !VN;
      if (null == NN) return !KN;
      for (NN = Object(NN); uN--;) {
        var FN = eN[uN];
        if (HN && FN[2] ? FN[1] !== NN[FN[0]] : !(FN[0] in NN)) return !1
      }
      for (; ++uN < KN;) {
        var fN = (FN = eN[uN])[0],
          rN = NN[fN],
          dN = FN[1];
        if (HN && FN[2]) {
          if (void 0 === rN && !(fN in NN)) return !1
        } else {
          var LN = new tN;
          if (VN) var BN = VN(rN, dN, fN, NN, nN, LN);
          if (!(void 0 === BN ? ON(dN, rN, 3, VN, LN) : BN)) return !1
        }
      }
      return !0
    }
  },
  8461: NN => {
    NN.exports = function(NN) {
      return NN !== NN
    }
  },
  7668: (NN, nN, eN) => {
    var tN = eN(7671),
      ON = eN(7676),
      VN = eN(7508),
      uN = eN(7684),
      KN = /^\[object .+?Constructor\]$/,
      HN = Function.prototype,
      FN = Object.prototype,
      fN = HN.toString,
      rN = FN.hasOwnProperty,
      dN = RegExp("^" + fN.call(rN).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
    NN.exports = function(NN) {
      return !(!VN(NN) || ON(NN)) && (tN(NN) ? dN : KN).test(uN(NN))
    }
  },
  8154: (NN, nN, eN) => {
    var tN = eN(7552),
      ON = eN(7897),
      VN = eN(7567),
      uN = {};
    uN["[object Float32Array]"] = uN["[object Float64Array]"] = uN["[object Int8Array]"] = uN["[object Int16Array]"] = uN["[object Int32Array]"] = uN["[object Uint8Array]"] = uN["[object Uint8ClampedArray]"] = uN["[object Uint16Array]"] = uN["[object Uint32Array]"] = !0, uN["[object Arguments]"] = uN["[object Array]"] = uN["[object ArrayBuffer]"] = uN["[object Boolean]"] = uN["[object DataView]"] = uN["[object Date]"] = uN["[object Error]"] = uN["[object Function]"] = uN["[object Map]"] = uN["[object Number]"] = uN["[object Object]"] = uN["[object RegExp]"] = uN["[object Set]"] = uN["[object String]"] = uN["[object WeakMap]"] = !1, NN.exports = function(NN) {
      return VN(NN) && ON(NN.length) && !!uN[tN(NN)]
    }
  },
  7961: (NN, nN, eN) => {
    var tN = eN(7969),
      ON = eN(8251),
      VN = eN(8272),
      uN = eN(7583),
      KN = eN(8279);
    NN.exports = function(NN) {
      return "function" == typeof NN ? NN : null == NN ? VN : "object" == typeof NN ? uN(NN) ? ON(NN[0], NN[1]) : tN(NN) : KN(NN)
    }
  },
  8173: (NN, nN, eN) => {
    var tN = eN(8180),
      ON = eN(8185),
      VN = Object.prototype.hasOwnProperty;
    NN.exports = function(NN) {
      if (!tN(NN)) return ON(NN);
      var nN = [];
      for (var eN in Object(NN)) VN.call(NN, eN) && "constructor" != eN && nN.push(eN);
      return nN
    }
  },
  8623: NN => {
    NN.exports = function(NN, nN) {
      return NN < nN
    }
  },
  8301: (NN, nN, eN) => {
    var tN = eN(8307),
      ON = eN(7894);
    NN.exports = function(NN, nN) {
      var eN = -1,
        VN = ON(NN) ? Array(NN.length) : [];
      return tN(NN, (function(NN, tN, ON) {
        VN[++eN] = nN(NN, tN, ON)
      })), VN
    }
  },
  7969: (NN, nN, eN) => {
    var tN = eN(7974),
      ON = eN(8234),
      VN = eN(8245);
    NN.exports = function(NN) {
      var nN = ON(NN);
      return 1 == nN.length && nN[0][2] ? VN(nN[0][0], nN[0][1]) : function(eN) {
        return eN === NN || tN(eN, NN, nN)
      }
    }
  },
  8251: (NN, nN, eN) => {
    var tN = eN(8013),
      ON = eN(7597),
      VN = eN(8258),
      uN = eN(7618),
      KN = eN(8242),
      HN = eN(8245),
      FN = eN(7818);
    NN.exports = function(NN, nN) {
      return uN(NN) && KN(nN) ? HN(FN(NN), nN) : function(eN) {
        var uN = ON(eN, NN);
        return void 0 === uN && uN === nN ? VN(eN, NN) : tN(nN, uN, 3)
      }
    }
  },
  7954: (NN, nN, eN) => {
    var tN = eN(7816),
      ON = eN(7602),
      VN = eN(7961),
      uN = eN(8301),
      KN = eN(8337),
      HN = eN(8163),
      FN = eN(8346),
      fN = eN(8272),
      rN = eN(7583);
    NN.exports = function(NN, nN, eN) {
      nN = nN.length ? tN(nN, (function(NN) {
        return rN(NN) ? function(nN) {
          return ON(nN, 1 === NN.length ? NN[0] : NN)
        } : NN
      })) : [fN];
      var dN = -1;
      nN = tN(nN, HN(VN));
      var LN = uN(NN, (function(NN, eN, ON) {
        return {
          criteria: tN(nN, (function(nN) {
            return nN(NN)
          })),
          index: ++dN,
          value: NN
        }
      }));
      return KN(LN, (function(NN, nN) {
        return FN(NN, nN, eN)
      }))
    }
  },
  8285: NN => {
    NN.exports = function(NN) {
      return function(nN) {
        return null == nN ? void 0 : nN[NN]
      }
    }
  },
  8294: (NN, nN, eN) => {
    var tN = eN(7602);
    NN.exports = function(NN) {
      return function(nN) {
        return tN(nN, NN)
      }
    }
  },
  7881: NN => {
    var nN = Math.ceil,
      eN = Math.max;
    NN.exports = function(NN, tN, ON, VN) {
      for (var uN = -1, KN = eN(nN((tN - NN) / (ON || 1)), 0), HN = Array(KN); KN--;) HN[VN ? KN : ++uN] = NN, NN += ON;
      return HN
    }
  },
  8356: (NN, nN, eN) => {
    var tN = eN(8272),
      ON = eN(8362),
      VN = eN(8373);
    NN.exports = function(NN, nN) {
      return VN(ON(NN, nN, tN), NN + "")
    }
  },
  8378: (NN, nN, eN) => {
    var tN = eN(8385),
      ON = eN(8392),
      VN = eN(8272),
      uN = ON ? function(NN, nN) {
        return ON(NN, "toString", {
          configurable: !0,
          enumerable: !1,
          value: tN(nN),
          writable: !0
        })
      } : VN;
    NN.exports = uN
  },
  8509: NN => {
    NN.exports = function(NN, nN, eN) {
      var tN = -1,
        ON = NN.length;
      nN < 0 && (nN = -nN > ON ? 0 : ON + nN), (eN = eN > ON ? ON : eN) < 0 && (eN += ON), ON = nN > eN ? 0 : eN - nN >>> 0, nN >>>= 0;
      for (var VN = Array(ON); ++tN < ON;) VN[tN] = NN[tN + nN];
      return VN
    }
  },
  8774: (NN, nN, eN) => {
    var tN = eN(8307);
    NN.exports = function(NN, nN) {
      var eN;
      return tN(NN, (function(NN, tN, ON) {
        return !(eN = nN(NN, tN, ON))
      })), !!eN
    }
  },
  8337: NN => {
    NN.exports = function(NN, nN) {
      var eN = NN.length;
      for (NN.sort(nN); eN--;) NN[eN] = NN[eN].value;
      return NN
    }
  },
  8131: NN => {
    NN.exports = function(NN, nN) {
      for (var eN = -1, tN = Array(NN); ++eN < NN;) tN[eN] = nN(eN);
      return tN
    }
  },
  7809: (NN, nN, eN) => {
    var tN = eN(7554),
      ON = eN(7816),
      VN = eN(7583),
      uN = eN(7545),
      KN = tN ? tN.prototype : void 0,
      HN = KN ? KN.toString : void 0;
    NN.exports = function NN(nN) {
      if ("string" == typeof nN) return nN;
      if (VN(nN)) return ON(nN, NN) + "";
      if (uN(nN)) return HN ? HN.call(nN) : "";
      var eN = nN + "";
      return "0" == eN && 1 / nN == -1 / 0 ? "-0" : eN
    }
  },
  7539: (NN, nN, eN) => {
    var tN = eN(7542),
      ON = /^\s+/;
    NN.exports = function(NN) {
      return NN ? NN.slice(0, tN(NN) + 1).replace(ON, "") : NN
    }
  },
  8163: NN => {
    NN.exports = function(NN) {
      return function(nN) {
        return NN(nN)
      }
    }
  },
  8445: (NN, nN, eN) => {
    var tN = eN(8027),
      ON = eN(8448),
      VN = eN(8467),
      uN = eN(8050),
      KN = eN(8469),
      HN = eN(8072);
    NN.exports = function(NN, nN, eN) {
      var FN = -1,
        fN = ON,
        rN = NN.length,
        dN = !0,
        LN = [],
        BN = LN;
      if (eN) dN = !1, fN = VN;
      else if (rN >= 200) {
        var jN = nN ? null : KN(NN);
        if (jN) return HN(jN);
        dN = !1, fN = uN, BN = new tN
      } else BN = nN ? [] : LN;
      NN: for (; ++FN < rN;) {
        var TN = NN[FN],
          hN = nN ? nN(TN) : TN;
        if (TN = eN || 0 !== TN ? TN : 0, dN && hN === hN) {
          for (var RN = BN.length; RN--;)
            if (BN[RN] === hN) continue NN;
          nN && BN.push(hN), LN.push(TN)
        } else fN(BN, hN, eN) || (BN !== LN && BN.push(hN), LN.push(TN))
      }
      return LN
    }
  },
  8050: NN => {
    NN.exports = function(NN, nN) {
      return NN.has(nN)
    }
  },
  7611: (NN, nN, eN) => {
    var tN = eN(7583),
      ON = eN(7618),
      VN = eN(7621),
      uN = eN(7806);
    NN.exports = function(NN, nN) {
      return tN(NN) ? NN : ON(NN, nN) ? [NN] : VN(uN(NN))
    }
  },
  8505: (NN, nN, eN) => {
    var tN = eN(8509);
    NN.exports = function(NN, nN, eN) {
      var ON = NN.length;
      return eN = void 0 === eN ? ON : eN, !nN && eN >= ON ? NN : tN(NN, nN, eN)
    }
  },
  8354: (NN, nN, eN) => {
    var tN = eN(7545);
    NN.exports = function(NN, nN) {
      if (NN !== nN) {
        var eN = void 0 !== NN,
          ON = null === NN,
          VN = NN === NN,
          uN = tN(NN),
          KN = void 0 !== nN,
          HN = null === nN,
          FN = nN === nN,
          fN = tN(nN);
        if (!HN && !fN && !uN && NN > nN || uN && KN && FN && !HN && !fN || ON && KN && FN || !eN && FN || !VN) return 1;
        if (!ON && !uN && !fN && NN < nN || fN && eN && VN && !ON && !uN || HN && eN && VN || !KN && VN || !FN) return -1
      }
      return 0
    }
  },
  8346: (NN, nN, eN) => {
    var tN = eN(8354);
    NN.exports = function(NN, nN, eN) {
      for (var ON = -1, VN = NN.criteria, uN = nN.criteria, KN = VN.length, HN = eN.length; ++ON < KN;) {
        var FN = tN(VN[ON], uN[ON]);
        if (FN) return ON >= HN ? FN : FN * ("desc" == eN[ON] ? -1 : 1)
      }
      return NN.index - nN.index
    }
  },
  7679: (NN, nN, eN) => {
    var tN = eN(7519)["__core-js_shared__"];
    NN.exports = tN
  },
  8334: (NN, nN, eN) => {
    var tN = eN(7894);
    NN.exports = function(NN, nN) {
      return function(eN, ON) {
        if (null == eN) return eN;
        if (!tN(eN)) return NN(eN, ON);
        for (var VN = eN.length, uN = nN ? VN : -1, KN = Object(eN);
          (nN ? uN-- : ++uN < VN) && !1 !== ON(KN[uN], uN, KN););
        return eN
      }
    }
  },
  8328: NN => {
    NN.exports = function(NN) {
      return function(nN, eN, tN) {
        for (var ON = -1, VN = Object(nN), uN = tN(nN), KN = uN.length; KN--;) {
          var HN = uN[NN ? KN : ++ON];
          if (!1 === eN(VN[HN], HN, VN)) break
        }
        return nN
      }
    }
  },
  8500: (NN, nN, eN) => {
    var tN = eN(8505),
      ON = eN(8517),
      VN = eN(8525),
      uN = eN(7806);
    NN.exports = function(NN) {
      return function(nN) {
        nN = uN(nN);
        var eN = ON(nN) ? VN(nN) : void 0,
          KN = eN ? eN[0] : nN.charAt(0),
          HN = eN ? tN(eN, 1).join("") : nN.slice(1);
        return KN[NN]() + HN
      }
    }
  },
  8796: (NN, nN, eN) => {
    var tN = eN(7961),
      ON = eN(7894),
      VN = eN(8120);
    NN.exports = function(NN) {
      return function(nN, eN, uN) {
        var KN = Object(nN);
        if (!ON(nN)) {
          var HN = tN(eN, 3);
          nN = VN(nN), eN = function(NN) {
            return HN(KN[NN], NN, KN)
          }
        }
        var FN = NN(nN, eN, uN);
        return FN > -1 ? KN[HN ? nN[FN] : FN] : void 0
      }
    }
  },
  7876: (NN, nN, eN) => {
    var tN = eN(7881),
      ON = eN(7885),
      VN = eN(7914);
    NN.exports = function(NN) {
      return function(nN, eN, uN) {
        return uN && "number" != typeof uN && ON(nN, eN, uN) && (eN = uN = void 0), nN = VN(nN), void 0 === eN ? (eN = nN, nN = 0) : eN = VN(eN), uN = void 0 === uN ? nN < eN ? 1 : -1 : VN(uN), tN(nN, eN, uN, NN)
      }
    }
  },
  8469: (NN, nN, eN) => {
    var tN = eN(8219),
      ON = eN(8476),
      VN = eN(8072),
      uN = tN && 1 / VN(new tN([, -0]))[1] == 1 / 0 ? function(NN) {
        return new tN(NN)
      } : ON;
    NN.exports = uN
  },
  8392: (NN, nN, eN) => {
    var tN = eN(7665),
      ON = function() {
        try {
          var NN = tN(Object, "defineProperty");
          return NN({}, "", {}), NN
        } catch (nN) {}
      }();
    NN.exports = ON
  },
  8025: (NN, nN, eN) => {
    var tN = eN(8027),
      ON = eN(8044),
      VN = eN(8050);
    NN.exports = function(NN, nN, eN, uN, KN, HN) {
      var FN = 1 & eN,
        fN = NN.length,
        rN = nN.length;
      if (fN != rN && !(FN && rN > fN)) return !1;
      var dN = HN.get(NN),
        LN = HN.get(nN);
      if (dN && LN) return dN == nN && LN == NN;
      var BN = -1,
        jN = !0,
        TN = 2 & eN ? new tN : void 0;
      for (HN.set(NN, nN), HN.set(nN, NN); ++BN < fN;) {
        var hN = NN[BN],
          RN = nN[BN];
        if (uN) var XN = FN ? uN(RN, hN, BN, nN, NN, HN) : uN(hN, RN, BN, NN, nN, HN);
        if (void 0 !== XN) {
          if (XN) continue;
          jN = !1;
          break
        }
        if (TN) {
          if (!ON(nN, (function(NN, nN) {
              if (!VN(TN, nN) && (hN === NN || KN(hN, NN, eN, uN, HN))) return TN.push(nN)
            }))) {
            jN = !1;
            break
          }
        } else if (hN !== RN && !KN(hN, RN, eN, uN, HN)) {
          jN = !1;
          break
        }
      }
      return HN.delete(NN), HN.delete(nN), jN
    }
  },
  8058: (NN, nN, eN) => {
    var tN = eN(7554),
      ON = eN(8064),
      VN = eN(7738),
      uN = eN(8025),
      KN = eN(8069),
      HN = eN(8072),
      FN = tN ? tN.prototype : void 0,
      fN = FN ? FN.valueOf : void 0;
    NN.exports = function(NN, nN, eN, tN, FN, rN, dN) {
      switch (eN) {
        case "[object DataView]":
          if (NN.byteLength != nN.byteLength || NN.byteOffset != nN.byteOffset) return !1;
          NN = NN.buffer, nN = nN.buffer;
        case "[object ArrayBuffer]":
          return !(NN.byteLength != nN.byteLength || !rN(new ON(NN), new ON(nN)));
        case "[object Boolean]":
        case "[object Date]":
        case "[object Number]":
          return VN(+NN, +nN);
        case "[object Error]":
          return NN.name == nN.name && NN.message == nN.message;
        case "[object RegExp]":
        case "[object String]":
          return NN == nN + "";
        case "[object Map]":
          var LN = KN;
        case "[object Set]":
          var BN = 1 & tN;
          if (LN || (LN = HN), NN.size != nN.size && !BN) return !1;
          var jN = dN.get(NN);
          if (jN) return jN == nN;
          tN |= 2, dN.set(NN, nN);
          var TN = uN(LN(NN), LN(nN), tN, FN, rN, dN);
          return dN.delete(NN), TN;
        case "[object Symbol]":
          if (fN) return fN.call(NN) == fN.call(nN)
      }
      return !1
    }
  },
  8077: (NN, nN, eN) => {
    var tN = eN(8086),
      ON = Object.prototype.hasOwnProperty;
    NN.exports = function(NN, nN, eN, VN, uN, KN) {
      var HN = 1 & eN,
        FN = tN(NN),
        fN = FN.length;
      if (fN != tN(nN).length && !HN) return !1;
      for (var rN = fN; rN--;) {
        var dN = FN[rN];
        if (!(HN ? dN in nN : ON.call(nN, dN))) return !1
      }
      var LN = KN.get(NN),
        BN = KN.get(nN);
      if (LN && BN) return LN == nN && BN == NN;
      var jN = !0;
      KN.set(NN, nN), KN.set(nN, NN);
      for (var TN = HN; ++rN < fN;) {
        var hN = NN[dN = FN[rN]],
          RN = nN[dN];
        if (VN) var XN = HN ? VN(RN, hN, dN, nN, NN, KN) : VN(hN, RN, dN, NN, nN, KN);
        if (!(void 0 === XN ? hN === RN || uN(hN, RN, eN, VN, KN) : XN)) {
          jN = !1;
          break
        }
        TN || (TN = "constructor" == dN)
      }
      if (jN && !TN) {
        var YN = NN.constructor,
          gN = nN.constructor;
        YN == gN || !("constructor" in NN) || !("constructor" in nN) || "function" == typeof YN && YN instanceof YN && "function" == typeof gN && gN instanceof gN || (jN = !1)
      }
      return KN.delete(NN), KN.delete(nN), jN
    }
  },
  7525: (NN, nN, eN) => {
    var tN = "object" == typeof eN.g && eN.g && eN.g.Object === Object && eN.g;
    NN.exports = tN
  },
  8086: (NN, nN, eN) => {
    var tN = eN(8092),
      ON = eN(8099),
      VN = eN(8120);
    NN.exports = function(NN) {
      return tN(NN, VN, ON)
    }
  },
  7772: (NN, nN, eN) => {
    var tN = eN(7775);
    NN.exports = function(NN, nN) {
      var eN = NN.__data__;
      return tN(nN) ? eN["string" == typeof nN ? "string" : "hash"] : eN.map
    }
  },
  8234: (NN, nN, eN) => {
    var tN = eN(8242),
      ON = eN(8120);
    NN.exports = function(NN) {
      for (var nN = ON(NN), eN = nN.length; eN--;) {
        var VN = nN[eN],
          uN = NN[VN];
        nN[eN] = [VN, uN, tN(uN)]
      }
      return nN
    }
  },
  7665: (NN, nN, eN) => {
    var tN = eN(7668),
      ON = eN(7693);
    NN.exports = function(NN, nN) {
      var eN = ON(NN, nN);
      return tN(eN) ? eN : void 0
    }
  },
  8744: (NN, nN, eN) => {
    var tN = eN(8194)(Object.getPrototypeOf, Object);
    NN.exports = tN
  },
  7558: (NN, nN, eN) => {
    var tN = eN(7554),
      ON = Object.prototype,
      VN = ON.hasOwnProperty,
      uN = ON.toString,
      KN = tN ? tN.toStringTag : void 0;
    NN.exports = function(NN) {
      var nN = VN.call(NN, KN),
        eN = NN[KN];
      try {
        NN[KN] = void 0;
        var tN = !0
      } catch (HN) {}
      var ON = uN.call(NN);
      return tN && (nN ? NN[KN] = eN : delete NN[KN]), ON
    }
  },
  8099: (NN, nN, eN) => {
    var tN = eN(8106),
      ON = eN(8111),
      VN = Object.prototype.propertyIsEnumerable,
      uN = Object.getOwnPropertySymbols,
      KN = uN ? function(NN) {
        return null == NN ? [] : (NN = Object(NN), tN(uN(NN), (function(nN) {
          return VN.call(NN, nN)
        })))
      } : ON;
    NN.exports = KN
  },
  8202: (NN, nN, eN) => {
    var tN = eN(8207),
      ON = eN(7761),
      VN = eN(8210),
      uN = eN(8219),
      KN = eN(8226),
      HN = eN(7552),
      FN = eN(7684),
      fN = "[object Map]",
      rN = "[object Promise]",
      dN = "[object Set]",
      LN = "[object WeakMap]",
      BN = "[object DataView]",
      jN = FN(tN),
      TN = FN(ON),
      hN = FN(VN),
      RN = FN(uN),
      XN = FN(KN),
      YN = HN;
    (tN && YN(new tN(new ArrayBuffer(1))) != BN || ON && YN(new ON) != fN || VN && YN(VN.resolve()) != rN || uN && YN(new uN) != dN || KN && YN(new KN) != LN) && (YN = function(NN) {
      var nN = HN(NN),
        eN = "[object Object]" == nN ? NN.constructor : void 0,
        tN = eN ? FN(eN) : "";
      if (tN) switch (tN) {
        case jN:
          return BN;
        case TN:
          return fN;
        case hN:
          return rN;
        case RN:
          return dN;
        case XN:
          return LN
      }
      return nN
    }), NN.exports = YN
  },
  7693: NN => {
    NN.exports = function(NN, nN) {
      return null == NN ? void 0 : NN[nN]
    }
  },
  8270: (NN, nN, eN) => {
    var tN = eN(7611),
      ON = eN(7941),
      VN = eN(7583),
      uN = eN(7906),
      KN = eN(7897),
      HN = eN(7818);
    NN.exports = function(NN, nN, eN) {
      for (var FN = -1, fN = (nN = tN(nN, NN)).length, rN = !1; ++FN < fN;) {
        var dN = HN(nN[FN]);
        if (!(rN = null != NN && eN(NN, dN))) break;
        NN = NN[dN]
      }
      return rN || ++FN != fN ? rN : !!(fN = null == NN ? 0 : NN.length) && KN(fN) && uN(dN, fN) && (VN(NN) || ON(NN))
    }
  },
  8517: NN => {
    var nN = RegExp("[\\u200d\\ud800-\\udfff\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff\\ufe0e\\ufe0f]");
    NN.exports = function(NN) {
      return nN.test(NN)
    }
  },
  7654: (NN, nN, eN) => {
    var tN = eN(7660);
    NN.exports = function() {
      this.__data__ = tN ? tN(null) : {}, this.size = 0
    }
  },
  7701: NN => {
    NN.exports = function(NN) {
      var nN = this.has(NN) && delete this.__data__[NN];
      return this.size -= nN ? 1 : 0, nN
    }
  },
  7709: (NN, nN, eN) => {
    var tN = eN(7660),
      ON = Object.prototype.hasOwnProperty;
    NN.exports = function(NN) {
      var nN = this.__data__;
      if (tN) {
        var eN = nN[NN];
        return "__lodash_hash_undefined__" === eN ? void 0 : eN
      }
      return ON.call(nN, NN) ? nN[NN] : void 0
    }
  },
  7717: (NN, nN, eN) => {
    var tN = eN(7660),
      ON = Object.prototype.hasOwnProperty;
    NN.exports = function(NN) {
      var nN = this.__data__;
      return tN ? void 0 !== nN[NN] : ON.call(nN, NN)
    }
  },
  7720: (NN, nN, eN) => {
    var tN = eN(7660);
    NN.exports = function(NN, nN) {
      var eN = this.__data__;
      return this.size += this.has(NN) ? 0 : 1, eN[NN] = tN && void 0 === nN ? "__lodash_hash_undefined__" : nN, this
    }
  },
  7935: (NN, nN, eN) => {
    var tN = eN(7554),
      ON = eN(7941),
      VN = eN(7583),
      uN = tN ? tN.isConcatSpreadable : void 0;
    NN.exports = function(NN) {
      return VN(NN) || ON(NN) || !!(uN && NN && NN[uN])
    }
  },
  7906: NN => {
    var nN = /^(?:0|[1-9]\d*)$/;
    NN.exports = function(NN, eN) {
      var tN = typeof NN;
      return !!(eN = null == eN ? 9007199254740991 : eN) && ("number" == tN || "symbol" != tN && nN.test(NN)) && NN > -1 && NN % 1 == 0 && NN < eN
    }
  },
  7885: (NN, nN, eN) => {
    var tN = eN(7738),
      ON = eN(7894),
      VN = eN(7906),
      uN = eN(7508);
    NN.exports = function(NN, nN, eN) {
      if (!uN(eN)) return !1;
      var KN = typeof nN;
      return !!("number" == KN ? ON(eN) && VN(nN, eN.length) : "string" == KN && nN in eN) && tN(eN[nN], NN)
    }
  },
  7618: (NN, nN, eN) => {
    var tN = eN(7583),
      ON = eN(7545),
      VN = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
      uN = /^\w*$/;
    NN.exports = function(NN, nN) {
      if (tN(NN)) return !1;
      var eN = typeof NN;
      return !("number" != eN && "symbol" != eN && "boolean" != eN && null != NN && !ON(NN)) || (uN.test(NN) || !VN.test(NN) || null != nN && NN in Object(nN))
    }
  },
  7775: NN => {
    NN.exports = function(NN) {
      var nN = typeof NN;
      return "string" == nN || "number" == nN || "symbol" == nN || "boolean" == nN ? "__proto__" !== NN : null === NN
    }
  },
  7676: (NN, nN, eN) => {
    var tN = eN(7679),
      ON = function() {
        var NN = /[^.]+$/.exec(tN && tN.keys && tN.keys.IE_PROTO || "");
        return NN ? "Symbol(src)_1." + NN : ""
      }();
    NN.exports = function(NN) {
      return !!ON && ON in NN
    }
  },
  8180: NN => {
    var nN = Object.prototype;
    NN.exports = function(NN) {
      var eN = NN && NN.constructor;
      return NN === ("function" == typeof eN && eN.prototype || nN)
    }
  },
  8242: (NN, nN, eN) => {
    var tN = eN(7508);
    NN.exports = function(NN) {
      return NN === NN && !tN(NN)
    }
  },
  7724: NN => {
    NN.exports = function() {
      this.__data__ = [], this.size = 0
    }
  },
  7728: (NN, nN, eN) => {
    var tN = eN(7730),
      ON = Array.prototype.splice;
    NN.exports = function(NN) {
      var nN = this.__data__,
        eN = tN(nN, NN);
      return !(eN < 0) && (eN == nN.length - 1 ? nN.pop() : ON.call(nN, eN, 1), --this.size, !0)
    }
  },
  7742: (NN, nN, eN) => {
    var tN = eN(7730);
    NN.exports = function(NN) {
      var nN = this.__data__,
        eN = tN(nN, NN);
      return eN < 0 ? void 0 : nN[eN][1]
    }
  },
  7744: (NN, nN, eN) => {
    var tN = eN(7730);
    NN.exports = function(NN) {
      return tN(this.__data__, NN) > -1
    }
  },
  7752: (NN, nN, eN) => {
    var tN = eN(7730);
    NN.exports = function(NN, nN) {
      var eN = this.__data__,
        ON = tN(eN, NN);
      return ON < 0 ? (++this.size, eN.push([NN, nN])) : eN[ON][1] = nN, this
    }
  },
  7646: (NN, nN, eN) => {
    var tN = eN(7651),
      ON = eN(7722),
      VN = eN(7761);
    NN.exports = function() {
      this.size = 0, this.__data__ = {
        hash: new tN,
        map: new(VN || ON),
        string: new tN
      }
    }
  },
  7766: (NN, nN, eN) => {
    var tN = eN(7772);
    NN.exports = function(NN) {
      var nN = tN(this, NN).delete(NN);
      return this.size -= nN ? 1 : 0, nN
    }
  },
  7782: (NN, nN, eN) => {
    var tN = eN(7772);
    NN.exports = function(NN) {
      return tN(this, NN).get(NN)
    }
  },
  7790: (NN, nN, eN) => {
    var tN = eN(7772);
    NN.exports = function(NN) {
      return tN(this, NN).has(NN)
    }
  },
  7797: (NN, nN, eN) => {
    var tN = eN(7772);
    NN.exports = function(NN, nN) {
      var eN = tN(this, NN),
        ON = eN.size;
      return eN.set(NN, nN), this.size += eN.size == ON ? 0 : 1, this
    }
  },
  8069: NN => {
    NN.exports = function(NN) {
      var nN = -1,
        eN = Array(NN.size);
      return NN.forEach((function(NN, tN) {
        eN[++nN] = [tN, NN]
      })), eN
    }
  },
  8245: NN => {
    NN.exports = function(NN, nN) {
      return function(eN) {
        return null != eN && (eN[NN] === nN && (void 0 !== nN || NN in Object(eN)))
      }
    }
  },
  7628: (NN, nN, eN) => {
    var tN = eN(7632);
    NN.exports = function(NN) {
      var nN = tN(NN, (function(NN) {
          return 500 === eN.size && eN.clear(), NN
        })),
        eN = nN.cache;
      return nN
    }
  },
  7660: (NN, nN, eN) => {
    var tN = eN(7665)(Object, "create");
    NN.exports = tN
  },
  8185: (NN, nN, eN) => {
    var tN = eN(8194)(Object.keys, Object);
    NN.exports = tN
  },
  8166: (NN, nN, eN) => {
    NN = eN.nmd(NN);
    var tN = eN(7525),
      ON = nN && !nN.nodeType && nN,
      VN = ON && NN && !NN.nodeType && NN,
      uN = VN && VN.exports === ON && tN.process,
      KN = function() {
        try {
          var NN = VN && VN.require && VN.require("util").types;
          return NN || uN && uN.binding && uN.binding("util")
        } catch (nN) {}
      }();
    NN.exports = KN
  },
  7565: NN => {
    var nN = Object.prototype.toString;
    NN.exports = function(NN) {
      return nN.call(NN)
    }
  },
  8194: NN => {
    NN.exports = function(NN, nN) {
      return function(eN) {
        return NN(nN(eN))
      }
    }
  },
  8362: (NN, nN, eN) => {
    var tN = eN(8368),
      ON = Math.max;
    NN.exports = function(NN, nN, eN) {
      return nN = ON(void 0 === nN ? NN.length - 1 : nN, 0),
        function() {
          for (var VN = arguments, uN = -1, KN = ON(VN.length - nN, 0), HN = Array(KN); ++uN < KN;) HN[uN] = VN[nN + uN];
          uN = -1;
          for (var FN = Array(nN + 1); ++uN < nN;) FN[uN] = VN[uN];
          return FN[nN] = eN(HN), tN(NN, this, FN)
        }
    }
  },
  7519: (NN, nN, eN) => {
    var tN = eN(7525),
      ON = "object" == typeof self && self && self.Object === Object && self,
      VN = tN || ON || Function("return this")();
    NN.exports = VN
  },
  8030: NN => {
    NN.exports = function(NN) {
      return this.__data__.set(NN, "__lodash_hash_undefined__"), this
    }
  },
  8036: NN => {
    NN.exports = function(NN) {
      return this.__data__.has(NN)
    }
  },
  8072: NN => {
    NN.exports = function(NN) {
      var nN = -1,
        eN = Array(NN.size);
      return NN.forEach((function(NN) {
        eN[++nN] = NN
      })), eN
    }
  },
  8373: (NN, nN, eN) => {
    var tN = eN(8378),
      ON = eN(8397)(tN);
    NN.exports = ON
  },
  8397: NN => {
    var nN = Date.now;
    NN.exports = function(NN) {
      var eN = 0,
        tN = 0;
      return function() {
        var ON = nN(),
          VN = 16 - (ON - tN);
        if (tN = ON, VN > 0) {
          if (++eN >= 800) return arguments[0]
        } else eN = 0;
        return NN.apply(void 0, arguments)
      }
    }
  },
  7981: (NN, nN, eN) => {
    var tN = eN(7722);
    NN.exports = function() {
      this.__data__ = new tN, this.size = 0
    }
  },
  7988: NN => {
    NN.exports = function(NN) {
      var nN = this.__data__,
        eN = nN.delete(NN);
      return this.size = nN.size, eN
    }
  },
  7991: NN => {
    NN.exports = function(NN) {
      return this.__data__.get(NN)
    }
  },
  7996: NN => {
    NN.exports = function(NN) {
      return this.__data__.has(NN)
    }
  },
  8005: (NN, nN, eN) => {
    var tN = eN(7722),
      ON = eN(7761),
      VN = eN(7641);
    NN.exports = function(NN, nN) {
      var eN = this.__data__;
      if (eN instanceof tN) {
        var uN = eN.__data__;
        if (!ON || uN.length < 199) return uN.push([NN, nN]), this.size = ++eN.size, this;
        eN = this.__data__ = new VN(uN)
      }
      return eN.set(NN, nN), this.size = eN.size, this
    }
  },
  8465: NN => {
    NN.exports = function(NN, nN, eN) {
      for (var tN = eN - 1, ON = NN.length; ++tN < ON;)
        if (NN[tN] === nN) return tN;
      return -1
    }
  },
  8525: (NN, nN, eN) => {
    var tN = eN(8531),
      ON = eN(8517),
      VN = eN(8538);
    NN.exports = function(NN) {
      return ON(NN) ? VN(NN) : tN(NN)
    }
  },
  7621: (NN, nN, eN) => {
    var tN = eN(7628),
      ON = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
      VN = /\\(\\)?/g,
      uN = tN((function(NN) {
        var nN = [];
        return 46 === NN.charCodeAt(0) && nN.push(""), NN.replace(ON, (function(NN, eN, tN, ON) {
          nN.push(tN ? ON.replace(VN, "$1") : eN || NN)
        })), nN
      }));
    NN.exports = uN
  },
  7818: (NN, nN, eN) => {
    var tN = eN(7545);
    NN.exports = function(NN) {
      if ("string" == typeof NN || tN(NN)) return NN;
      var nN = NN + "";
      return "0" == nN && 1 / NN == -1 / 0 ? "-0" : nN
    }
  },
  7684: NN => {
    var nN = Function.prototype.toString;
    NN.exports = function(NN) {
      if (null != NN) {
        try {
          return nN.call(NN)
        } catch (eN) {}
        try {
          return NN + ""
        } catch (eN) {}
      }
      return ""
    }
  },
  7542: NN => {
    var nN = /\s/;
    NN.exports = function(NN) {
      for (var eN = NN.length; eN-- && nN.test(NN.charAt(eN)););
      return eN
    }
  },
  8538: NN => {
    var nN = "\\ud800-\\udfff",
      eN = "[" + nN + "]",
      tN = "[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]",
      ON = "\\ud83c[\\udffb-\\udfff]",
      VN = "[^" + nN + "]",
      uN = "(?:\\ud83c[\\udde6-\\uddff]){2}",
      KN = "[\\ud800-\\udbff][\\udc00-\\udfff]",
      HN = "(?:" + tN + "|" + ON + ")" + "?",
      FN = "[\\ufe0e\\ufe0f]?",
      fN = FN + HN + ("(?:\\u200d(?:" + [VN, uN, KN].join("|") + ")" + FN + HN + ")*"),
      rN = "(?:" + [VN + tN + "?", tN, uN, KN, eN].join("|") + ")",
      dN = RegExp(ON + "(?=" + ON + ")|" + rN + fN, "g");
    NN.exports = function(NN) {
      return NN.match(dN) || []
    }
  },
  8385: NN => {
    NN.exports = function(NN) {
      return function() {
        return NN
      }
    }
  },
  7506: (NN, nN, eN) => {
    var tN = eN(7508),
      ON = eN(7514),
      VN = eN(7530),
      uN = Math.max,
      KN = Math.min;
    NN.exports = function(NN, nN, eN) {
      var HN, FN, fN, rN, dN, LN, BN = 0,
        jN = !1,
        TN = !1,
        hN = !0;
      if ("function" != typeof NN) throw new TypeError("Expected a function");

      function RN(nN) {
        var eN = HN,
          tN = FN;
        return HN = FN = void 0, BN = nN, rN = NN.apply(tN, eN)
      }

      function XN(NN) {
        var eN = NN - LN;
        return void 0 === LN || eN >= nN || eN < 0 || TN && NN - BN >= fN
      }

      function YN() {
        var NN = ON();
        if (XN(NN)) return gN(NN);
        dN = setTimeout(YN, function(NN) {
          var eN = nN - (NN - LN);
          return TN ? KN(eN, fN - (NN - BN)) : eN
        }(NN))
      }

      function gN(NN) {
        return dN = void 0, hN && HN ? RN(NN) : (HN = FN = void 0, rN)
      }

      function JN() {
        var NN = ON(),
          eN = XN(NN);
        if (HN = arguments, FN = this, LN = NN, eN) {
          if (void 0 === dN) return function(NN) {
            return BN = NN, dN = setTimeout(YN, nN), jN ? RN(NN) : rN
          }(LN);
          if (TN) return clearTimeout(dN), dN = setTimeout(YN, nN), RN(LN)
        }
        return void 0 === dN && (dN = setTimeout(YN, nN)), rN
      }
      return nN = VN(nN) || 0, tN(eN) && (jN = !!eN.leading, fN = (TN = "maxWait" in eN) ? uN(VN(eN.maxWait) || 0, nN) : fN, hN = "trailing" in eN ? !!eN.trailing : hN), JN.cancel = function() {
        void 0 !== dN && clearTimeout(dN), BN = 0, HN = LN = FN = dN = void 0
      }, JN.flush = function() {
        return void 0 === dN ? rN : gN(ON())
      }, JN
    }
  },
  7738: NN => {
    NN.exports = function(NN, nN) {
      return NN === nN || NN !== NN && nN !== nN
    }
  },
  8702: (NN, nN, eN) => {
    var tN = eN(8706),
      ON = eN(8713),
      VN = eN(7961),
      uN = eN(7583),
      KN = eN(7885);
    NN.exports = function(NN, nN, eN) {
      var HN = uN(NN) ? tN : ON;
      return eN && KN(NN, nN, eN) && (nN = void 0), HN(NN, VN(nN, 3))
    }
  },
  8789: (NN, nN, eN) => {
    var tN = eN(8796)(eN(8802));
    NN.exports = tN
  },
  8802: (NN, nN, eN) => {
    var tN = eN(8459),
      ON = eN(7961),
      VN = eN(8807),
      uN = Math.max;
    NN.exports = function(NN, nN, eN) {
      var KN = null == NN ? 0 : NN.length;
      if (!KN) return -1;
      var HN = null == eN ? 0 : VN(eN);
      return HN < 0 && (HN = uN(KN + HN, 0)), tN(NN, ON(nN, 3), HN)
    }
  },
  8631: (NN, nN, eN) => {
    var tN = eN(7925),
      ON = eN(8638);
    NN.exports = function(NN, nN) {
      return tN(ON(NN, nN), 1)
    }
  },
  7597: (NN, nN, eN) => {
    var tN = eN(7602);
    NN.exports = function(NN, nN, eN) {
      var ON = null == NN ? void 0 : tN(NN, nN);
      return void 0 === ON ? eN : ON
    }
  },
  8258: (NN, nN, eN) => {
    var tN = eN(8261),
      ON = eN(8270);
    NN.exports = function(NN, nN) {
      return null != NN && ON(NN, nN, tN)
    }
  },
  8272: NN => {
    NN.exports = function(NN) {
      return NN
    }
  },
  7941: (NN, nN, eN) => {
    var tN = eN(7948),
      ON = eN(7567),
      VN = Object.prototype,
      uN = VN.hasOwnProperty,
      KN = VN.propertyIsEnumerable,
      HN = tN(function() {
        return arguments
      }()) ? tN : function(NN) {
        return ON(NN) && uN.call(NN, "callee") && !KN.call(NN, "callee")
      };
    NN.exports = HN
  },
  7583: NN => {
    var nN = Array.isArray;
    NN.exports = nN
  },
  7894: (NN, nN, eN) => {
    var tN = eN(7671),
      ON = eN(7897);
    NN.exports = function(NN) {
      return null != NN && ON(NN.length) && !tN(NN)
    }
  },
  8747: (NN, nN, eN) => {
    var tN = eN(7552),
      ON = eN(7567);
    NN.exports = function(NN) {
      return !0 === NN || !1 === NN || ON(NN) && "[object Boolean]" == tN(NN)
    }
  },
  8136: (NN, nN, eN) => {
    NN = eN.nmd(NN);
    var tN = eN(7519),
      ON = eN(8142),
      VN = nN && !nN.nodeType && nN,
      uN = VN && NN && !NN.nodeType && NN,
      KN = uN && uN.exports === VN ? tN.Lr : void 0,
      HN = (KN ? KN.isBuffer : void 0) || ON;
    NN.exports = HN
  },
  8641: (NN, nN, eN) => {
    var tN = eN(8013);
    NN.exports = function(NN, nN) {
      return tN(NN, nN)
    }
  },
  7671: (NN, nN, eN) => {
    var tN = eN(7552),
      ON = eN(7508);
    NN.exports = function(NN) {
      if (!ON(NN)) return !1;
      var nN = tN(NN);
      return "[object Function]" == nN || "[object GeneratorFunction]" == nN || "[object AsyncFunction]" == nN || "[object Proxy]" == nN
    }
  },
  7897: NN => {
    NN.exports = function(NN) {
      return "number" == typeof NN && NN > -1 && NN % 1 == 0 && NN <= 9007199254740991
    }
  },
  7589: (NN, nN, eN) => {
    var tN = eN(7593);
    NN.exports = function(NN) {
      return tN(NN) && NN != +NN
    }
  },
  7820: NN => {
    NN.exports = function(NN) {
      return null == NN
    }
  },
  7593: (NN, nN, eN) => {
    var tN = eN(7552),
      ON = eN(7567);
    NN.exports = function(NN) {
      return "number" == typeof NN || ON(NN) && "[object Number]" == tN(NN)
    }
  },
  7508: NN => {
    NN.exports = function(NN) {
      var nN = typeof NN;
      return null != NN && ("object" == nN || "function" == nN)
    }
  },
  7567: NN => {
    NN.exports = function(NN) {
      return null != NN && "object" == typeof NN
    }
  },
  8740: (NN, nN, eN) => {
    var tN = eN(7552),
      ON = eN(8744),
      VN = eN(7567),
      uN = Function.prototype,
      KN = Object.prototype,
      HN = uN.toString,
      FN = KN.hasOwnProperty,
      fN = HN.call(Object);
    NN.exports = function(NN) {
      if (!VN(NN) || "[object Object]" != tN(NN)) return !1;
      var nN = ON(NN);
      if (null === nN) return !0;
      var eN = FN.call(nN, "constructor") && nN.constructor;
      return "function" == typeof eN && eN instanceof eN && HN.call(eN) == fN
    }
  },
  7579: (NN, nN, eN) => {
    var tN = eN(7552),
      ON = eN(7583),
      VN = eN(7567);
    NN.exports = function(NN) {
      return "string" == typeof NN || !ON(NN) && VN(NN) && "[object String]" == tN(NN)
    }
  },
  7545: (NN, nN, eN) => {
    var tN = eN(7552),
      ON = eN(7567);
    NN.exports = function(NN) {
      return "symbol" == typeof NN || ON(NN) && "[object Symbol]" == tN(NN)
    }
  },
  8150: (NN, nN, eN) => {
    var tN = eN(8154),
      ON = eN(8163),
      VN = eN(8166),
      uN = VN && VN.isTypedArray,
      KN = uN ? ON(uN) : tN;
    NN.exports = KN
  },
  8120: (NN, nN, eN) => {
    var tN = eN(8126),
      ON = eN(8173),
      VN = eN(7894);
    NN.exports = function(NN) {
      return VN(NN) ? tN(NN) : ON(NN)
    }
  },
  8732: NN => {
    NN.exports = function(NN) {
      var nN = null == NN ? 0 : NN.length;
      return nN ? NN[nN - 1] : void 0
    }
  },
  8638: (NN, nN, eN) => {
    var tN = eN(7816),
      ON = eN(7961),
      VN = eN(8301),
      uN = eN(7583);
    NN.exports = function(NN, nN) {
      return (uN(NN) ? tN : VN)(NN, ON(nN, 3))
    }
  },
  8692: (NN, nN, eN) => {
    var tN = eN(8697),
      ON = eN(8315),
      VN = eN(7961);
    NN.exports = function(NN, nN) {
      var eN = {};
      return nN = VN(nN, 3), ON(NN, (function(NN, ON, VN) {
        tN(eN, ON, nN(NN, ON, VN))
      })), eN
    }
  },
  8608: (NN, nN, eN) => {
    var tN = eN(8611),
      ON = eN(8615),
      VN = eN(8272);
    NN.exports = function(NN) {
      return NN && NN.length ? tN(NN, VN, ON) : void 0
    }
  },
  7632: (NN, nN, eN) => {
    var tN = eN(7641);

    function ON(NN, nN) {
      if ("function" != typeof NN || null != nN && "function" != typeof nN) throw new TypeError("Expected a function");
      var eN = function() {
        var tN = arguments,
          ON = nN ? nN.apply(this, tN) : tN[0],
          VN = eN.cache;
        if (VN.has(ON)) return VN.get(ON);
        var uN = NN.apply(this, tN);
        return eN.cache = VN.set(ON, uN) || VN, uN
      };
      return eN.cache = new(ON.Cache || tN), eN
    }
    ON.Cache = tN, NN.exports = ON
  },
  8621: (NN, nN, eN) => {
    var tN = eN(8611),
      ON = eN(8623),
      VN = eN(8272);
    NN.exports = function(NN) {
      return NN && NN.length ? tN(NN, VN, ON) : void 0
    }
  },
  8476: NN => {
    NN.exports = function() {}
  },
  7514: (NN, nN, eN) => {
    var tN = eN(7519);
    NN.exports = function() {
      return tN.Date.now()
    }
  },
  8279: (NN, nN, eN) => {
    var tN = eN(8285),
      ON = eN(8294),
      VN = eN(7618),
      uN = eN(7818);
    NN.exports = function(NN) {
      return VN(NN) ? tN(uN(NN)) : ON(NN)
    }
  },
  7867: (NN, nN, eN) => {
    var tN = eN(7876)();
    NN.exports = tN
  },
  8771: (NN, nN, eN) => {
    var tN = eN(8044),
      ON = eN(7961),
      VN = eN(8774),
      uN = eN(7583),
      KN = eN(7885);
    NN.exports = function(NN, nN, eN) {
      var HN = uN(NN) ? tN : VN;
      return eN && KN(NN, nN, eN) && (nN = void 0), HN(NN, ON(nN, 3))
    }
  },
  7917: (NN, nN, eN) => {
    var tN = eN(7925),
      ON = eN(7954),
      VN = eN(8356),
      uN = eN(7885),
      KN = VN((function(NN, nN) {
        if (null == NN) return [];
        var eN = nN.length;
        return eN > 1 && uN(NN, nN[0], nN[1]) ? nN = [] : eN > 2 && uN(nN[0], nN[1], nN[2]) && (nN = [nN[0]]), ON(NN, tN(nN, 1), [])
      }));
    NN.exports = KN
  },
  8111: NN => {
    NN.exports = function() {
      return []
    }
  },
  8142: NN => {
    NN.exports = function() {
      return !1
    }
  },
  7502: (NN, nN, eN) => {
    var tN = eN(7506),
      ON = eN(7508);
    NN.exports = function(NN, nN, eN) {
      var VN = !0,
        uN = !0;
      if ("function" != typeof NN) throw new TypeError("Expected a function");
      return ON(eN) && (VN = "leading" in eN ? !!eN.leading : VN, uN = "trailing" in eN ? !!eN.trailing : uN), tN(NN, nN, {
        leading: VN,
        maxWait: nN,
        trailing: uN
      })
    }
  },
  7914: (NN, nN, eN) => {
    var tN = eN(7530),
      ON = 1 / 0;
    NN.exports = function(NN) {
      return NN ? (NN = tN(NN)) === ON || NN === -1 / 0 ? 17976931348623157e292 * (NN < 0 ? -1 : 1) : NN === NN ? NN : 0 : 0 === NN ? NN : 0
    }
  },
  8807: (NN, nN, eN) => {
    var tN = eN(7914);
    NN.exports = function(NN) {
      var nN = tN(NN),
        eN = nN % 1;
      return nN === nN ? eN ? nN - eN : nN : 0
    }
  },
  7530: (NN, nN, eN) => {
    var tN = eN(7539),
      ON = eN(7508),
      VN = eN(7545),
      uN = /^[-+]0x[0-9a-f]+$/i,
      KN = /^0b[01]+$/i,
      HN = /^0o[0-7]+$/i,
      FN = parseInt;
    NN.exports = function(NN) {
      if ("number" == typeof NN) return NN;
      if (VN(NN)) return NaN;
      if (ON(NN)) {
        var nN = "function" == typeof NN.valueOf ? NN.valueOf() : NN;
        NN = ON(nN) ? nN + "" : nN
      }
      if ("string" != typeof NN) return 0 === NN ? NN : +NN;
      NN = tN(NN);
      var eN = KN.test(NN);
      return eN || HN.test(NN) ? FN(NN.slice(2), eN ? 2 : 8) : uN.test(NN) ? NaN : +NN
    }
  },
  7806: (NN, nN, eN) => {
    var tN = eN(7809);
    NN.exports = function(NN) {
      return null == NN ? "" : tN(NN)
    }
  },
  8440: (NN, nN, eN) => {
    var tN = eN(7961),
      ON = eN(8445);
    NN.exports = function(NN, nN) {
      return NN && NN.length ? ON(NN, tN(nN, 2)) : []
    }
  },
  8491: (NN, nN, eN) => {
    var tN = eN(8500)("toUpperCase");
    NN.exports = tN
  },
  8572: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => In
    });
    var tN = eN(77),
      ON = eN(7385),
      VN = eN.n(ON);
    const {
      getOwnPropertyNames: uN,
      getOwnPropertySymbols: KN
    } = Object, {
      hasOwnProperty: HN
    } = Object.prototype;

    function FN(NN, nN) {
      return function(eN, tN, ON) {
        return NN(eN, tN, ON) && nN(eN, tN, ON)
      }
    }

    function fN(NN) {
      return function(nN, eN, tN) {
        if (!nN || !eN || "object" !== typeof nN || "object" !== typeof eN) return NN(nN, eN, tN);
        const {
          cache: ON
        } = tN, VN = ON.get(nN), uN = ON.get(eN);
        if (VN && uN) return VN === eN && uN === nN;
        ON.set(nN, eN), ON.set(eN, nN);
        const KN = NN(nN, eN, tN);
        return ON.delete(nN), ON.delete(eN), KN
      }
    }

    function rN(NN) {
      return uN(NN).concat(KN(NN))
    }
    const dN = Object.hasOwn || ((NN, nN) => HN.call(NN, nN));

    function LN(NN, nN) {
      return NN === nN || !NN && !nN && NN !== NN && nN !== nN
    }
    const {
      getOwnPropertyDescriptor: BN,
      keys: jN
    } = Object;

    function TN(NN, nN) {
      return NN.byteLength === nN.byteLength && cN(new Uint8Array(NN), new Uint8Array(nN))
    }

    function hN(NN, nN, eN) {
      let tN = NN.length;
      if (nN.length !== tN) return !1;
      for (; tN-- > 0;)
        if (!eN.equals(NN[tN], nN[tN], tN, tN, NN, nN, eN)) return !1;
      return !0
    }

    function RN(NN, nN) {
      return NN.byteLength === nN.byteLength && cN(new Uint8Array(NN.buffer, NN.byteOffset, NN.byteLength), new Uint8Array(nN.buffer, nN.byteOffset, nN.byteLength))
    }

    function XN(NN, nN) {
      return LN(NN.getTime(), nN.getTime())
    }

    function YN(NN, nN) {
      return NN.name === nN.name && NN.message === nN.message && NN.cause === nN.cause && NN.stack === nN.stack
    }

    function gN(NN, nN) {
      return NN === nN
    }

    function JN(NN, nN, eN) {
      const tN = NN.size;
      if (tN !== nN.size) return !1;
      if (!tN) return !0;
      const ON = new Array(tN),
        VN = NN.entries();
      let uN, KN, HN = 0;
      for (;
        (uN = VN.next()) && !uN.done;) {
        const tN = nN.entries();
        let VN = !1,
          FN = 0;
        for (;
          (KN = tN.next()) && !KN.done;) {
          if (ON[FN]) {
            FN++;
            continue
          }
          const tN = uN.value,
            fN = KN.value;
          if (eN.equals(tN[0], fN[0], HN, FN, NN, nN, eN) && eN.equals(tN[1], fN[1], tN[0], fN[0], NN, nN, eN)) {
            VN = ON[FN] = !0;
            break
          }
          FN++
        }
        if (!VN) return !1;
        HN++
      }
      return !0
    }
    const iN = LN;

    function wN(NN, nN, eN) {
      const tN = jN(NN);
      let ON = tN.length;
      if (jN(nN).length !== ON) return !1;
      for (; ON-- > 0;)
        if (!yN(NN, nN, eN, tN[ON])) return !1;
      return !0
    }

    function ZN(NN, nN, eN) {
      const tN = rN(NN);
      let ON, VN, uN, KN = tN.length;
      if (rN(nN).length !== KN) return !1;
      for (; KN-- > 0;) {
        if (ON = tN[KN], !yN(NN, nN, eN, ON)) return !1;
        if (VN = BN(NN, ON), uN = BN(nN, ON), (VN || uN) && (!VN || !uN || VN.configurable !== uN.configurable || VN.enumerable !== uN.enumerable || VN.writable !== uN.writable)) return !1
      }
      return !0
    }

    function bN(NN, nN) {
      return LN(NN.valueOf(), nN.valueOf())
    }

    function GN(NN, nN) {
      return NN.source === nN.source && NN.flags === nN.flags
    }

    function sN(NN, nN, eN) {
      const tN = NN.size;
      if (tN !== nN.size) return !1;
      if (!tN) return !0;
      const ON = new Array(tN),
        VN = NN.values();
      let uN, KN;
      for (;
        (uN = VN.next()) && !uN.done;) {
        const tN = nN.values();
        let VN = !1,
          HN = 0;
        for (;
          (KN = tN.next()) && !KN.done;) {
          if (!ON[HN] && eN.equals(uN.value, KN.value, uN.value, KN.value, NN, nN, eN)) {
            VN = ON[HN] = !0;
            break
          }
          HN++
        }
        if (!VN) return !1
      }
      return !0
    }

    function cN(NN, nN) {
      let eN = NN.byteLength;
      if (nN.byteLength !== eN || NN.byteOffset !== nN.byteOffset) return !1;
      for (; eN-- > 0;)
        if (NN[eN] !== nN[eN]) return !1;
      return !0
    }

    function oN(NN, nN) {
      return NN.hostname === nN.hostname && NN.pathname === nN.pathname && NN.protocol === nN.protocol && NN.port === nN.port && NN.hash === nN.hash && NN.username === nN.username && NN.password === nN.password
    }

    function yN(NN, nN, eN, tN) {
      return !("_owner" !== tN && "__o" !== tN && "__v" !== tN || !NN.$$typeof && !nN.$$typeof) || dN(nN, tN) && eN.equals(NN[tN], nN[tN], tN, tN, NN, nN, eN)
    }
    const CN = {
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
      MN = Object.prototype.toString;

    function DN(NN) {
      let {
        areArrayBuffersEqual: nN,
        areArraysEqual: eN,
        areDataViewsEqual: tN,
        areDatesEqual: ON,
        areErrorsEqual: VN,
        areFunctionsEqual: uN,
        areMapsEqual: KN,
        areNumbersEqual: HN,
        areObjectsEqual: FN,
        arePrimitiveWrappersEqual: fN,
        areRegExpsEqual: rN,
        areSetsEqual: dN,
        areTypedArraysEqual: LN,
        areUrlsEqual: BN,
        unknownTagComparators: jN
      } = NN;
      return function(NN, TN, hN) {
        if (NN === TN) return !0;
        if (null == NN || null == TN) return !1;
        const RN = typeof NN;
        if (RN !== typeof TN) return !1;
        if ("object" !== RN) return "number" === RN ? HN(NN, TN, hN) : "function" === RN && uN(NN, TN, hN);
        const XN = NN.constructor;
        if (XN !== TN.constructor) return !1;
        if (XN === Object) return FN(NN, TN, hN);
        if (Array.isArray(NN)) return eN(NN, TN, hN);
        if (XN === Date) return ON(NN, TN, hN);
        if (XN === RegExp) return rN(NN, TN, hN);
        if (XN === Map) return KN(NN, TN, hN);
        if (XN === Set) return dN(NN, TN, hN);
        const YN = MN.call(NN);
        if ("[object Date]" === YN) return ON(NN, TN, hN);
        if ("[object RegExp]" === YN) return rN(NN, TN, hN);
        if ("[object Map]" === YN) return KN(NN, TN, hN);
        if ("[object Set]" === YN) return dN(NN, TN, hN);
        if ("[object Object]" === YN) return "function" !== typeof NN.then && "function" !== typeof TN.then && FN(NN, TN, hN);
        if ("[object URL]" === YN) return BN(NN, TN, hN);
        if ("[object Error]" === YN) return VN(NN, TN, hN);
        if ("[object Arguments]" === YN) return FN(NN, TN, hN);
        if (CN[YN]) return LN(NN, TN, hN);
        if ("[object ArrayBuffer]" === YN) return nN(NN, TN, hN);
        if ("[object DataView]" === YN) return tN(NN, TN, hN);
        if ("[object Boolean]" === YN || "[object Number]" === YN || "[object String]" === YN) return fN(NN, TN, hN);
        if (jN) {
          let nN = jN[YN];
          if (!nN) {
            const eN = null != (gN = NN) ? gN[Symbol.toStringTag] : void 0;
            eN && (nN = jN[eN])
          }
          if (nN) return nN(NN, TN, hN)
        }
        var gN;
        return !1
      }
    }
    const pN = vN();
    vN({
      strict: !0
    }), vN({
      circular: !0
    }), vN({
      circular: !0,
      strict: !0
    }), vN({
      createInternalComparator: () => LN
    }), vN({
      strict: !0,
      createInternalComparator: () => LN
    }), vN({
      circular: !0,
      createInternalComparator: () => LN
    }), vN({
      circular: !0,
      createInternalComparator: () => LN,
      strict: !0
    });

    function vN() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        circular: nN = !1,
        createInternalComparator: eN,
        createState: tN,
        strict: ON = !1
      } = NN, VN = function(NN) {
        let {
          circular: nN,
          createCustomConfig: eN,
          strict: tN
        } = NN, ON = {
          areArrayBuffersEqual: TN,
          areArraysEqual: tN ? ZN : hN,
          areDataViewsEqual: RN,
          areDatesEqual: XN,
          areErrorsEqual: YN,
          areFunctionsEqual: gN,
          areMapsEqual: tN ? FN(JN, ZN) : JN,
          areNumbersEqual: iN,
          areObjectsEqual: tN ? ZN : wN,
          arePrimitiveWrappersEqual: bN,
          areRegExpsEqual: GN,
          areSetsEqual: tN ? FN(sN, ZN) : sN,
          areTypedArraysEqual: tN ? FN(cN, ZN) : cN,
          areUrlsEqual: oN,
          unknownTagComparators: void 0
        };
        if (eN && (ON = Object.assign({}, ON, eN(ON))), nN) {
          const NN = fN(ON.areArraysEqual),
            nN = fN(ON.areMapsEqual),
            eN = fN(ON.areObjectsEqual),
            tN = fN(ON.areSetsEqual);
          ON = Object.assign({}, ON, {
            areArraysEqual: NN,
            areMapsEqual: nN,
            areObjectsEqual: eN,
            areSetsEqual: tN
          })
        }
        return ON
      }(NN), uN = DN(VN);
      var KN;
      return function(NN) {
        let {
          circular: nN,
          comparator: eN,
          createState: tN,
          equals: ON,
          strict: VN
        } = NN;
        if (tN) return function(NN, uN) {
          const {
            cache: KN = (nN ? new WeakMap : void 0),
            meta: HN
          } = tN();
          return eN(NN, uN, {
            cache: KN,
            equals: ON,
            meta: HN,
            strict: VN
          })
        };
        if (nN) return function(NN, nN) {
          return eN(NN, nN, {
            cache: new WeakMap,
            equals: ON,
            meta: void 0,
            strict: VN
          })
        };
        const uN = {
          cache: void 0,
          equals: ON,
          meta: void 0,
          strict: VN
        };
        return function(NN, nN) {
          return eN(NN, nN, uN)
        }
      }({
        circular: nN,
        comparator: uN,
        createState: tN,
        equals: eN ? eN(uN) : (KN = uN, function(NN, nN, eN, tN, ON, VN, uN) {
          return KN(NN, nN, uN)
        }),
        strict: ON
      })
    }

    function IN(NN) {
      var nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        eN = -1;
      requestAnimationFrame((function tN(ON) {
        eN < 0 && (eN = ON), ON - eN > nN ? (NN(ON), eN = -1) : function(NN) {
          "undefined" !== typeof requestAnimationFrame && requestAnimationFrame(NN)
        }(tN)
      }))
    }

    function SN(NN) {
      return SN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, SN(NN)
    }

    function kN(NN) {
      return function(NN) {
        if (Array.isArray(NN)) return NN
      }(NN) || function(NN) {
        if ("undefined" !== typeof Symbol && null != NN[Symbol.iterator] || null != NN["@@iterator"]) return Array.from(NN)
      }(NN) || function(NN, nN) {
        if (!NN) return;
        if ("string" === typeof NN) return UN(NN, nN);
        var eN = Object.prototype.toString.call(NN).slice(8, -1);
        "Object" === eN && NN.constructor && (eN = NN.constructor.name);
        if ("Map" === eN || "Set" === eN) return Array.from(NN);
        if ("Arguments" === eN || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eN)) return UN(NN, nN)
      }(NN) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function UN(NN, nN) {
      (null == nN || nN > NN.length) && (nN = NN.length);
      for (var eN = 0, tN = new Array(nN); eN < nN; eN++) tN[eN] = NN[eN];
      return tN
    }

    function QN() {
      var NN = function() {
          return null
        },
        nN = !1,
        eN = function eN(tN) {
          if (!nN) {
            if (Array.isArray(tN)) {
              if (!tN.length) return;
              var ON = kN(tN),
                VN = ON[0],
                uN = ON.slice(1);
              return "number" === typeof VN ? void IN(eN.bind(null, uN), VN) : (eN(VN), void IN(eN.bind(null, uN)))
            }
            "object" === SN(tN) && NN(tN), "function" === typeof tN && tN()
          }
        };
      return {
        stop: function() {
          nN = !0
        },
        start: function(NN) {
          nN = !1, eN(NN)
        },
        subscribe: function(nN) {
          return NN = nN,
            function() {
              NN = function() {
                return null
              }
            }
        }
      }
    }

    function lN(NN) {
      return lN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, lN(NN)
    }

    function xN(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function aN(NN) {
      for (var nN = 1; nN < arguments.length; nN++) {
        var eN = null != arguments[nN] ? arguments[nN] : {};
        nN % 2 ? xN(Object(eN), !0).forEach((function(nN) {
          PN(NN, nN, eN[nN])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : xN(Object(eN)).forEach((function(nN) {
          Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
        }))
      }
      return NN
    }

    function PN(NN, nN, eN) {
      return (nN = function(NN) {
        var nN = function(NN, nN) {
          if ("object" !== lN(NN) || null === NN) return NN;
          var eN = NN[Symbol.toPrimitive];
          if (void 0 !== eN) {
            var tN = eN.call(NN, nN || "default");
            if ("object" !== lN(tN)) return tN;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === nN ? String : Number)(NN)
        }(NN, "string");
        return "symbol" === lN(nN) ? nN : String(nN)
      }(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }
    var EN = function(NN) {
        return NN
      },
      mN = function(NN, nN) {
        return Object.keys(nN).reduce((function(eN, tN) {
          return aN(aN({}, eN), {}, PN({}, tN, NN(tN, nN[tN])))
        }), {})
      },
      WN = function(NN, nN, eN) {
        return NN.map((function(NN) {
          return "".concat((tN = NN, tN.replace(/([A-Z])/g, (function(NN) {
            return "-".concat(NN.toLowerCase())
          }))), " ").concat(nN, "ms ").concat(eN);
          var tN
        })).join(",")
      };

    function zN(NN, nN) {
      return function(NN) {
        if (Array.isArray(NN)) return NN
      }(NN) || function(NN, nN) {
        var eN = null == NN ? null : "undefined" != typeof Symbol && NN[Symbol.iterator] || NN["@@iterator"];
        if (null != eN) {
          var tN, ON, VN, uN, KN = [],
            HN = !0,
            FN = !1;
          try {
            if (VN = (eN = eN.call(NN)).next, 0 === nN) {
              if (Object(eN) !== eN) return;
              HN = !1
            } else
              for (; !(HN = (tN = VN.call(eN)).done) && (KN.push(tN.value), KN.length !== nN); HN = !0);
          } catch (NN) {
            FN = !0, ON = NN
          } finally {
            try {
              if (!HN && null != eN.return && (uN = eN.return(), Object(uN) !== uN)) return
            } finally {
              if (FN) throw ON
            }
          }
          return KN
        }
      }(NN, nN) || AN(NN, nN) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function qN(NN) {
      return function(NN) {
        if (Array.isArray(NN)) return Nn(NN)
      }(NN) || function(NN) {
        if ("undefined" !== typeof Symbol && null != NN[Symbol.iterator] || null != NN["@@iterator"]) return Array.from(NN)
      }(NN) || AN(NN) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function AN(NN, nN) {
      if (NN) {
        if ("string" === typeof NN) return Nn(NN, nN);
        var eN = Object.prototype.toString.call(NN).slice(8, -1);
        return "Object" === eN && NN.constructor && (eN = NN.constructor.name), "Map" === eN || "Set" === eN ? Array.from(NN) : "Arguments" === eN || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eN) ? Nn(NN, nN) : void 0
      }
    }

    function Nn(NN, nN) {
      (null == nN || nN > NN.length) && (nN = NN.length);
      for (var eN = 0, tN = new Array(nN); eN < nN; eN++) tN[eN] = NN[eN];
      return tN
    }
    var nn = 1e-4,
      en = function(NN, nN) {
        return [0, 3 * NN, 3 * nN - 6 * NN, 3 * NN - 3 * nN + 1]
      },
      tn = function(NN, nN) {
        return NN.map((function(NN, eN) {
          return NN * Math.pow(nN, eN)
        })).reduce((function(NN, nN) {
          return NN + nN
        }))
      },
      On = function(NN, nN) {
        return function(eN) {
          var tN = en(NN, nN);
          return tn(tN, eN)
        }
      },
      Vn = function() {
        for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
        var tN = nN[0],
          ON = nN[1],
          VN = nN[2],
          uN = nN[3];
        if (1 === nN.length) switch (nN[0]) {
          case "linear":
            tN = 0, ON = 0, VN = 1, uN = 1;
            break;
          case "ease":
            tN = .25, ON = .1, VN = .25, uN = 1;
            break;
          case "ease-in":
            tN = .42, ON = 0, VN = 1, uN = 1;
            break;
          case "ease-out":
            tN = .42, ON = 0, VN = .58, uN = 1;
            break;
          case "ease-in-out":
            tN = 0, ON = 0, VN = .58, uN = 1;
            break;
          default:
            var KN = nN[0].split("(");
            if ("cubic-bezier" === KN[0] && 4 === KN[1].split(")")[0].split(",").length) {
              var HN = zN(KN[1].split(")")[0].split(",").map((function(NN) {
                return parseFloat(NN)
              })), 4);
              tN = HN[0], ON = HN[1], VN = HN[2], uN = HN[3]
            }
        } [tN, VN, ON, uN].every((function(NN) {
          return "number" === typeof NN && NN >= 0 && NN <= 1
        }));
        var FN, fN, rN = On(tN, VN),
          dN = On(ON, uN),
          LN = (FN = tN, fN = VN, function(NN) {
            var nN = en(FN, fN),
              eN = [].concat(qN(nN.map((function(NN, nN) {
                return NN * nN
              })).slice(1)), [0]);
            return tn(eN, NN)
          }),
          BN = function(NN) {
            for (var nN, eN = NN > 1 ? 1 : NN, tN = eN, ON = 0; ON < 8; ++ON) {
              var VN = rN(tN) - eN,
                uN = LN(tN);
              if (Math.abs(VN - eN) < nn || uN < nn) return dN(tN);
              tN = (nN = tN - VN / uN) > 1 ? 1 : nN < 0 ? 0 : nN
            }
            return dN(tN)
          };
        return BN.isStepper = !1, BN
      },
      un = function() {
        for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
        var tN = nN[0];
        if ("string" === typeof tN) switch (tN) {
          case "ease":
          case "ease-in-out":
          case "ease-out":
          case "ease-in":
          case "linear":
            return Vn(tN);
          case "spring":
            return function() {
              var NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                nN = NN.stiff,
                eN = void 0 === nN ? 100 : nN,
                tN = NN.damping,
                ON = void 0 === tN ? 8 : tN,
                VN = NN.dt,
                uN = void 0 === VN ? 17 : VN,
                KN = function(NN, nN, tN) {
                  var VN = tN + (-(NN - nN) * eN - tN * ON) * uN / 1e3,
                    KN = tN * uN / 1e3 + NN;
                  return Math.abs(KN - nN) < nn && Math.abs(VN) < nn ? [nN, 0] : [KN, VN]
                };
              return KN.isStepper = !0, KN.dt = uN, KN
            }();
          default:
            if ("cubic-bezier" === tN.split("(")[0]) return Vn(tN)
        }
        return "function" === typeof tN ? tN : null
      };

    function Kn(NN) {
      return Kn = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, Kn(NN)
    }

    function Hn(NN) {
      return function(NN) {
        if (Array.isArray(NN)) return Bn(NN)
      }(NN) || function(NN) {
        if ("undefined" !== typeof Symbol && null != NN[Symbol.iterator] || null != NN["@@iterator"]) return Array.from(NN)
      }(NN) || Ln(NN) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Fn(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function fn(NN) {
      for (var nN = 1; nN < arguments.length; nN++) {
        var eN = null != arguments[nN] ? arguments[nN] : {};
        nN % 2 ? Fn(Object(eN), !0).forEach((function(nN) {
          rn(NN, nN, eN[nN])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : Fn(Object(eN)).forEach((function(nN) {
          Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
        }))
      }
      return NN
    }

    function rn(NN, nN, eN) {
      return (nN = function(NN) {
        var nN = function(NN, nN) {
          if ("object" !== Kn(NN) || null === NN) return NN;
          var eN = NN[Symbol.toPrimitive];
          if (void 0 !== eN) {
            var tN = eN.call(NN, nN || "default");
            if ("object" !== Kn(tN)) return tN;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === nN ? String : Number)(NN)
        }(NN, "string");
        return "symbol" === Kn(nN) ? nN : String(nN)
      }(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }

    function dn(NN, nN) {
      return function(NN) {
        if (Array.isArray(NN)) return NN
      }(NN) || function(NN, nN) {
        var eN = null == NN ? null : "undefined" != typeof Symbol && NN[Symbol.iterator] || NN["@@iterator"];
        if (null != eN) {
          var tN, ON, VN, uN, KN = [],
            HN = !0,
            FN = !1;
          try {
            if (VN = (eN = eN.call(NN)).next, 0 === nN) {
              if (Object(eN) !== eN) return;
              HN = !1
            } else
              for (; !(HN = (tN = VN.call(eN)).done) && (KN.push(tN.value), KN.length !== nN); HN = !0);
          } catch (NN) {
            FN = !0, ON = NN
          } finally {
            try {
              if (!HN && null != eN.return && (uN = eN.return(), Object(uN) !== uN)) return
            } finally {
              if (FN) throw ON
            }
          }
          return KN
        }
      }(NN, nN) || Ln(NN, nN) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Ln(NN, nN) {
      if (NN) {
        if ("string" === typeof NN) return Bn(NN, nN);
        var eN = Object.prototype.toString.call(NN).slice(8, -1);
        return "Object" === eN && NN.constructor && (eN = NN.constructor.name), "Map" === eN || "Set" === eN ? Array.from(NN) : "Arguments" === eN || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eN) ? Bn(NN, nN) : void 0
      }
    }

    function Bn(NN, nN) {
      (null == nN || nN > NN.length) && (nN = NN.length);
      for (var eN = 0, tN = new Array(nN); eN < nN; eN++) tN[eN] = NN[eN];
      return tN
    }
    var jn = function(NN, nN, eN) {
        return NN + (nN - NN) * eN
      },
      Tn = function(NN) {
        return NN.from !== NN.to
      },
      hn = function NN(nN, eN, tN) {
        var ON = mN((function(NN, eN) {
          if (Tn(eN)) {
            var tN = dn(nN(eN.from, eN.to, eN.oT), 2),
              ON = tN[0],
              VN = tN[1];
            return fn(fn({}, eN), {}, {
              from: ON,
              oT: VN
            })
          }
          return eN
        }), eN);
        return tN < 1 ? mN((function(NN, nN) {
          return Tn(nN) ? fn(fn({}, nN), {}, {
            oT: jn(nN.oT, ON[NN].oT, tN),
            from: jn(nN.from, ON[NN].from, tN)
          }) : nN
        }), eN) : NN(nN, ON, tN - 1)
      };
    const Rn = function(NN, nN, eN, tN, ON) {
      var VN, uN, KN, HN, FN = (VN = NN, uN = nN, [Object.keys(VN), Object.keys(uN)].reduce((function(NN, nN) {
          return NN.filter((function(NN) {
            return nN.includes(NN)
          }))
        }))),
        fN = FN.reduce((function(eN, tN) {
          return fn(fn({}, eN), {}, rn({}, tN, [NN[tN], nN[tN]]))
        }), {}),
        rN = FN.reduce((function(eN, tN) {
          return fn(fn({}, eN), {}, rn({}, tN, {
            from: NN[tN],
            oT: 0,
            to: nN[tN]
          }))
        }), {}),
        dN = -1,
        LN = function() {
          return null
        };
      return LN = eN.isStepper ? function(tN) {
          KN || (KN = tN);
          var VN = (tN - KN) / eN.dt;
          rN = hn(eN, rN, VN), ON(fn(fn(fn({}, NN), nN), mN((function(NN, nN) {
            return nN.from
          }), rN))), KN = tN, Object.values(rN).filter(Tn).length && (dN = requestAnimationFrame(LN))
        } : function(VN) {
          HN || (HN = VN);
          var uN = (VN - HN) / tN,
            KN = mN((function(NN, nN) {
              return jn.apply(void 0, Hn(nN).concat([eN(uN)]))
            }), fN);
          if (ON(fn(fn(fn({}, NN), nN), KN)), uN < 1) dN = requestAnimationFrame(LN);
          else {
            var FN = mN((function(NN, nN) {
              return jn.apply(void 0, Hn(nN).concat([eN(1)]))
            }), fN);
            ON(fn(fn(fn({}, NN), nN), FN))
          }
        },
        function() {
          return requestAnimationFrame(LN),
            function() {
              cancelAnimationFrame(dN)
            }
        }
    };

    function Xn(NN) {
      return Xn = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, Xn(NN)
    }
    var Yn = ["children", "cr", "duration", "attributeName", "easing", "isActive", "steps", "from", "to", "canBegin", "onAnimationEnd", "shouldReAnimate", "onAnimationReStart"];

    function gn(NN, nN) {
      if (null == NN) return {};
      var eN, tN, ON = function(NN, nN) {
        if (null == NN) return {};
        var eN, tN, ON = {},
          VN = Object.keys(NN);
        for (tN = 0; tN < VN.length; tN++) eN = VN[tN], nN.indexOf(eN) >= 0 || (ON[eN] = NN[eN]);
        return ON
      }(NN, nN);
      if (Object.getOwnPropertySymbols) {
        var VN = Object.getOwnPropertySymbols(NN);
        for (tN = 0; tN < VN.length; tN++) eN = VN[tN], nN.indexOf(eN) >= 0 || Object.prototype.propertyIsEnumerable.call(NN, eN) && (ON[eN] = NN[eN])
      }
      return ON
    }

    function Jn(NN) {
      return function(NN) {
        if (Array.isArray(NN)) return wn(NN)
      }(NN) || function(NN) {
        if ("undefined" !== typeof Symbol && null != NN[Symbol.iterator] || null != NN["@@iterator"]) return Array.from(NN)
      }(NN) || function(NN, nN) {
        if (!NN) return;
        if ("string" === typeof NN) return wn(NN, nN);
        var eN = Object.prototype.toString.call(NN).slice(8, -1);
        "Object" === eN && NN.constructor && (eN = NN.constructor.name);
        if ("Map" === eN || "Set" === eN) return Array.from(NN);
        if ("Arguments" === eN || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eN)) return wn(NN, nN)
      }(NN) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function wn(NN, nN) {
      (null == nN || nN > NN.length) && (nN = NN.length);
      for (var eN = 0, tN = new Array(nN); eN < nN; eN++) tN[eN] = NN[eN];
      return tN
    }

    function Zn(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function bn(NN) {
      for (var nN = 1; nN < arguments.length; nN++) {
        var eN = null != arguments[nN] ? arguments[nN] : {};
        nN % 2 ? Zn(Object(eN), !0).forEach((function(nN) {
          Gn(NN, nN, eN[nN])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : Zn(Object(eN)).forEach((function(nN) {
          Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
        }))
      }
      return NN
    }

    function Gn(NN, nN, eN) {
      return (nN = cn(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }

    function sn(NN, nN) {
      for (var eN = 0; eN < nN.length; eN++) {
        var tN = nN[eN];
        tN.enumerable = tN.enumerable || !1, tN.configurable = !0, "value" in tN && (tN.writable = !0), Object.defineProperty(NN, cn(tN.key), tN)
      }
    }

    function cn(NN) {
      var nN = function(NN, nN) {
        if ("object" !== Xn(NN) || null === NN) return NN;
        var eN = NN[Symbol.toPrimitive];
        if (void 0 !== eN) {
          var tN = eN.call(NN, nN || "default");
          if ("object" !== Xn(tN)) return tN;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === nN ? String : Number)(NN)
      }(NN, "string");
      return "symbol" === Xn(nN) ? nN : String(nN)
    }

    function yn(NN, nN) {
      return yn = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(NN, nN) {
        return NN.__proto__ = nN, NN
      }, yn(NN, nN)
    }

    function Cn(NN) {
      var nN = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (NN) {
          return !1
        }
      }();
      return function() {
        var eN, tN = pn(NN);
        if (nN) {
          var ON = pn(this).constructor;
          eN = Reflect.construct(tN, arguments, ON)
        } else eN = tN.apply(this, arguments);
        return Mn(this, eN)
      }
    }

    function Mn(NN, nN) {
      if (nN && ("object" === Xn(nN) || "function" === typeof nN)) return nN;
      if (void 0 !== nN) throw new TypeError("Derived constructors may only return object or undefined");
      return Dn(NN)
    }

    function Dn(NN) {
      if (void 0 === NN) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return NN
    }

    function pn(NN) {
      return pn = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(NN) {
        return NN.__proto__ || Object.getPrototypeOf(NN)
      }, pn(NN)
    }
    var vn = function(NN) {
      ! function(NN, nN) {
        if ("function" !== typeof nN && null !== nN) throw new TypeError("Super expression must either be null or a function");
        NN.prototype = Object.create(nN && nN.prototype, {
          constructor: {
            value: NN,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(NN, "prototype", {
          writable: !1
        }), nN && yn(NN, nN)
      }(uN, NN);
      var nN, eN, ON, VN = Cn(uN);

      function uN(NN, nN) {
        var eN;
        ! function(NN, nN) {
          if (!(NN instanceof nN)) throw new TypeError("Cannot call a class as a function")
        }(this, uN);
        var tN = (eN = VN.call(this, NN, nN)).props,
          ON = tN.isActive,
          KN = tN.attributeName,
          HN = tN.from,
          FN = tN.to,
          fN = tN.steps,
          rN = tN.children,
          dN = tN.duration;
        if (eN.handleStyleChange = eN.handleStyleChange.bind(Dn(eN)), eN.changeStyle = eN.changeStyle.bind(Dn(eN)), !ON || dN <= 0) return eN.state = {
          style: {}
        }, "function" === typeof rN && (eN.state = {
          style: FN
        }), Mn(eN);
        if (fN && fN.length) eN.state = {
          style: fN[0].style
        };
        else if (HN) {
          if ("function" === typeof rN) return eN.state = {
            style: HN
          }, Mn(eN);
          eN.state = {
            style: KN ? Gn({}, KN, HN) : HN
          }
        } else eN.state = {
          style: {}
        };
        return eN
      }
      return nN = uN, (eN = [{
        key: "componentDidMount",
        value: function() {
          var NN = this.props,
            nN = NN.isActive,
            eN = NN.canBegin;
          this.mounted = !0, nN && eN && this.runAnimation(this.props)
        }
      }, {
        key: "componentDidUpdate",
        value: function(NN) {
          var nN = this.props,
            eN = nN.isActive,
            tN = nN.canBegin,
            ON = nN.attributeName,
            VN = nN.shouldReAnimate,
            uN = nN.to,
            KN = nN.from,
            HN = this.state.style;
          if (tN)
            if (eN) {
              if (!(pN(NN.to, uN) && NN.canBegin && NN.isActive)) {
                var FN = !NN.canBegin || !NN.isActive;
                this.manager && this.manager.stop(), this.stopJSAnimation && this.stopJSAnimation();
                var fN = FN || VN ? KN : NN.to;
                if (this.state && HN) {
                  var rN = {
                    style: ON ? Gn({}, ON, fN) : fN
                  };
                  (ON && HN[ON] !== fN || !ON && HN !== fN) && this.setState(rN)
                }
                this.runAnimation(bn(bn({}, this.props), {}, {
                  from: fN,
                  cr: 0
                }))
              }
            } else {
              var dN = {
                style: ON ? Gn({}, ON, uN) : uN
              };
              this.state && HN && (ON && HN[ON] !== uN || !ON && HN !== uN) && this.setState(dN)
            }
        }
      }, {
        key: "componentWillUnmount",
        value: function() {
          this.mounted = !1;
          var NN = this.props.onAnimationEnd;
          this.unSubscribe && this.unSubscribe(), this.manager && (this.manager.stop(), this.manager = null), this.stopJSAnimation && this.stopJSAnimation(), NN && NN()
        }
      }, {
        key: "handleStyleChange",
        value: function(NN) {
          this.changeStyle(NN)
        }
      }, {
        key: "changeStyle",
        value: function(NN) {
          this.mounted && this.setState({
            style: NN
          })
        }
      }, {
        key: "runJSAnimation",
        value: function(NN) {
          var nN = this,
            eN = NN.from,
            tN = NN.to,
            ON = NN.duration,
            VN = NN.easing,
            uN = NN.cr,
            KN = NN.onAnimationEnd,
            HN = NN.onAnimationStart,
            FN = Rn(eN, tN, un(VN), ON, this.changeStyle);
          this.manager.start([HN, uN, function() {
            nN.stopJSAnimation = FN()
          }, ON, KN])
        }
      }, {
        key: "runStepAnimation",
        value: function(NN) {
          var nN = this,
            eN = NN.steps,
            tN = NN.cr,
            ON = NN.onAnimationStart,
            VN = eN[0],
            uN = VN.style,
            KN = VN.duration,
            HN = void 0 === KN ? 0 : KN;
          return this.manager.start([ON].concat(Jn(eN.reduce((function(NN, tN, ON) {
            if (0 === ON) return NN;
            var VN = tN.duration,
              uN = tN.easing,
              KN = void 0 === uN ? "ease" : uN,
              HN = tN.style,
              FN = tN.properties,
              fN = tN.onAnimationEnd,
              rN = ON > 0 ? eN[ON - 1] : tN,
              dN = FN || Object.keys(HN);
            if ("function" === typeof KN || "spring" === KN) return [].concat(Jn(NN), [nN.runJSAnimation.bind(nN, {
              from: rN.style,
              to: HN,
              duration: VN,
              easing: KN
            }), VN]);
            var LN = WN(dN, VN, KN),
              BN = bn(bn(bn({}, rN.style), HN), {}, {
                transition: LN
              });
            return [].concat(Jn(NN), [BN, VN, fN]).filter(EN)
          }), [uN, Math.max(HN, tN)])), [NN.onAnimationEnd]))
        }
      }, {
        key: "runAnimation",
        value: function(NN) {
          this.manager || (this.manager = QN());
          var nN = NN.cr,
            eN = NN.duration,
            tN = NN.attributeName,
            ON = NN.to,
            VN = NN.easing,
            uN = NN.onAnimationStart,
            KN = NN.onAnimationEnd,
            HN = NN.steps,
            FN = NN.children,
            fN = this.manager;
          if (this.unSubscribe = fN.subscribe(this.handleStyleChange), "function" !== typeof VN && "function" !== typeof FN && "spring" !== VN)
            if (HN.length > 1) this.runStepAnimation(NN);
            else {
              var rN = tN ? Gn({}, tN, ON) : ON,
                dN = WN(Object.keys(rN), eN, VN);
              fN.start([uN, nN, bn(bn({}, rN), {}, {
                transition: dN
              }), eN, KN])
            }
          else this.runJSAnimation(NN)
        }
      }, {
        key: "render",
        value: function() {
          var NN = this.props,
            nN = NN.children,
            eN = (NN.cr, NN.duration),
            ON = (NN.attributeName, NN.easing, NN.isActive),
            VN = (NN.steps, NN.from, NN.to, NN.canBegin, NN.onAnimationEnd, NN.shouldReAnimate, NN.onAnimationReStart, gn(NN, Yn)),
            uN = tN.Children.count(nN),
            KN = this.state.style;
          if ("function" === typeof nN) return nN(KN);
          if (!ON || 0 === uN || eN <= 0) return nN;
          var HN = function(NN) {
            var nN = NN.props,
              eN = nN.style,
              ON = void 0 === eN ? {} : eN,
              uN = nN.className;
            return (0, tN.cloneElement)(NN, bn(bn({}, VN), {}, {
              style: bn(bn({}, ON), KN),
              className: uN
            }))
          };
          return 1 === uN ? HN(tN.Children.only(nN)) : tN.createElement("div", null, tN.Children.map(nN, (function(NN) {
            return HN(NN)
          })))
        }
      }]) && sn(nN.prototype, eN), ON && sn(nN, ON), Object.defineProperty(nN, "prototype", {
        writable: !1
      }), uN
    }(tN.PureComponent);
    vn.displayName = "Animate", vn.defaultProps = {
      cr: 0,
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
    }, vn.propTypes = {
      from: VN().oneOfType([VN().object, VN().string]),
      to: VN().oneOfType([VN().object, VN().string]),
      attributeName: VN().string,
      duration: VN().number,
      cr: VN().number,
      easing: VN().oneOfType([VN().string, VN().func]),
      steps: VN().arrayOf(VN().shape({
        duration: VN().number.isRequired,
        style: VN().object.isRequired,
        easing: VN().oneOfType([VN().oneOf(["ease", "ease-in", "ease-out", "ease-in-out", "linear"]), VN().func]),
        properties: VN().arrayOf("string"),
        onAnimationEnd: VN().func
      })),
      children: VN().oneOfType([VN().node, VN().func]),
      isActive: VN().bool,
      canBegin: VN().bool,
      onAnimationEnd: VN().func,
      shouldReAnimate: VN().bool,
      onAnimationStart: VN().func,
      onAnimationReStart: VN().func
    };
    const In = vn
  },
  8818: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => kN
    });
    var tN, ON = eN(77),
      VN = eN(7500),
      uN = eN(8572),
      KN = eN(7671),
      HN = eN.n(KN),
      FN = eN(8608),
      fN = eN.n(FN),
      rN = eN(7820),
      dN = eN.n(rN),
      LN = eN(7589),
      BN = eN.n(LN),
      jN = eN(8641),
      TN = eN.n(jN),
      hN = eN(8813),
      RN = eN(8559),
      XN = eN(8416),
      YN = eN(8725),
      gN = eN(8427),
      JN = eN(7570),
      iN = eN(8590),
      wN = eN(7837),
      ZN = ["layout", "type", "stroke", "connectNulls", "isRange", "ref"],
      bN = ["key"];

    function GN(NN) {
      return GN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, GN(NN)
    }

    function sN(NN, nN) {
      if (null == NN) return {};
      var eN, tN, ON = function(NN, nN) {
        if (null == NN) return {};
        var eN = {};
        for (var tN in NN)
          if (Object.prototype.hasOwnProperty.call(NN, tN)) {
            if (nN.indexOf(tN) >= 0) continue;
            eN[tN] = NN[tN]
          } return eN
      }(NN, nN);
      if (Object.getOwnPropertySymbols) {
        var VN = Object.getOwnPropertySymbols(NN);
        for (tN = 0; tN < VN.length; tN++) eN = VN[tN], nN.indexOf(eN) >= 0 || Object.prototype.propertyIsEnumerable.call(NN, eN) && (ON[eN] = NN[eN])
      }
      return ON
    }

    function cN() {
      return cN = Object.assign ? Object.assign.bind() : function(NN) {
        for (var nN = 1; nN < arguments.length; nN++) {
          var eN = arguments[nN];
          for (var tN in eN) Object.prototype.hasOwnProperty.call(eN, tN) && (NN[tN] = eN[tN])
        }
        return NN
      }, cN.apply(this, arguments)
    }

    function oN(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function yN(NN) {
      for (var nN = 1; nN < arguments.length; nN++) {
        var eN = null != arguments[nN] ? arguments[nN] : {};
        nN % 2 ? oN(Object(eN), !0).forEach((function(nN) {
          IN(NN, nN, eN[nN])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : oN(Object(eN)).forEach((function(nN) {
          Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
        }))
      }
      return NN
    }

    function CN(NN, nN) {
      for (var eN = 0; eN < nN.length; eN++) {
        var tN = nN[eN];
        tN.enumerable = tN.enumerable || !1, tN.configurable = !0, "value" in tN && (tN.writable = !0), Object.defineProperty(NN, SN(tN.key), tN)
      }
    }

    function MN(NN, nN, eN) {
      return nN = pN(nN),
        function(NN, nN) {
          if (nN && ("object" === GN(nN) || "function" === typeof nN)) return nN;
          if (void 0 !== nN) throw new TypeError("Derived constructors may only return object or undefined");
          return function(NN) {
            if (void 0 === NN) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return NN
          }(NN)
        }(NN, DN() ? Reflect.construct(nN, eN || [], pN(NN).constructor) : nN.apply(NN, eN))
    }

    function DN() {
      try {
        var NN = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (NN) {}
      return (DN = function() {
        return !!NN
      })()
    }

    function pN(NN) {
      return pN = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(NN) {
        return NN.__proto__ || Object.getPrototypeOf(NN)
      }, pN(NN)
    }

    function vN(NN, nN) {
      return vN = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(NN, nN) {
        return NN.__proto__ = nN, NN
      }, vN(NN, nN)
    }

    function IN(NN, nN, eN) {
      return (nN = SN(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }

    function SN(NN) {
      var nN = function(NN, nN) {
        if ("object" != GN(NN) || !NN) return NN;
        var eN = NN[Symbol.toPrimitive];
        if (void 0 !== eN) {
          var tN = eN.call(NN, nN || "default");
          if ("object" != GN(tN)) return tN;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === nN ? String : Number)(NN)
      }(NN, "string");
      return "symbol" == GN(nN) ? nN : nN + ""
    }
    var kN = function(NN) {
      function nN() {
        var NN;
        ! function(NN, nN) {
          if (!(NN instanceof nN)) throw new TypeError("Cannot call a class as a function")
        }(this, nN);
        for (var eN = arguments.length, tN = new Array(eN), ON = 0; ON < eN; ON++) tN[ON] = arguments[ON];
        return IN(NN = MN(this, nN, [].concat(tN)), "state", {
          isAnimationFinished: !0
        }), IN(NN, "id", (0, JN.K)("recharts-area-")), IN(NN, "handleAnimationEnd", (function() {
          var nN = NN.props.onAnimationEnd;
          NN.setState({
            isAnimationFinished: !0
          }), HN()(nN) && nN()
        })), IN(NN, "handleAnimationStart", (function() {
          var nN = NN.props.onAnimationStart;
          NN.setState({
            isAnimationFinished: !1
          }), HN()(nN) && nN()
        })), NN
      }
      return function(NN, nN) {
        if ("function" !== typeof nN && null !== nN) throw new TypeError("Super expression must either be null or a function");
        NN.prototype = Object.create(nN && nN.prototype, {
          constructor: {
            value: NN,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(NN, "prototype", {
          writable: !1
        }), nN && vN(NN, nN)
      }(nN, NN), eN = nN, tN = [{
        key: "renderDots",
        value: function(NN, eN, tN) {
          var VN = this.props.isAnimationActive,
            uN = this.state.isAnimationFinished;
          if (VN && !uN) return null;
          var KN = this.props,
            HN = KN.dot,
            FN = KN.points,
            fN = KN.dataKey,
            rN = (0, wN.b)(this.props, !1),
            dN = (0, wN.b)(HN, !0),
            LN = FN.map((function(NN, eN) {
              var tN = yN(yN(yN({
                key: "dot-".concat(eN),
                r: 3
              }, rN), dN), {}, {
                index: eN,
                cx: NN.x,
                cy: NN.y,
                dataKey: fN,
                value: NN.value,
                payload: NN.payload,
                points: FN
              });
              return nN.renderDotItem(HN, tN)
            })),
            BN = {
              clipPath: NN ? "url(#clipPath-".concat(eN ? "" : "dots-").concat(tN, ")") : null
            };
          return ON.createElement(XN.b, cN({
            className: "recharts-area-dots"
          }, BN), LN)
        }
      }, {
        key: "renderHorizontalRect",
        value: function(NN) {
          var nN = this.props,
            eN = nN.baseLine,
            tN = nN.points,
            VN = nN.strokeWidth,
            uN = tN[0].x,
            KN = tN[tN.length - 1].x,
            HN = NN * Math.abs(uN - KN),
            FN = fN()(tN.map((function(NN) {
              return NN.y || 0
            })));
          return (0, JN.C)(eN) && "number" === typeof eN ? FN = Math.max(eN, FN) : eN && Array.isArray(eN) && eN.length && (FN = Math.max(fN()(eN.map((function(NN) {
            return NN.y || 0
          }))), FN)), (0, JN.C)(FN) ? ON.createElement("rect", {
            x: uN < KN ? uN : uN - HN,
            y: 0,
            width: HN,
            height: Math.floor(FN + (VN ? parseInt("".concat(VN), 10) : 1))
          }) : null
        }
      }, {
        key: "renderVerticalRect",
        value: function(NN) {
          var nN = this.props,
            eN = nN.baseLine,
            tN = nN.points,
            VN = nN.strokeWidth,
            uN = tN[0].y,
            KN = tN[tN.length - 1].y,
            HN = NN * Math.abs(uN - KN),
            FN = fN()(tN.map((function(NN) {
              return NN.x || 0
            })));
          return (0, JN.C)(eN) && "number" === typeof eN ? FN = Math.max(eN, FN) : eN && Array.isArray(eN) && eN.length && (FN = Math.max(fN()(eN.map((function(NN) {
            return NN.x || 0
          }))), FN)), (0, JN.C)(FN) ? ON.createElement("rect", {
            x: 0,
            y: uN < KN ? uN : uN - HN,
            width: FN + (VN ? parseInt("".concat(VN), 10) : 1),
            height: Math.floor(HN)
          }) : null
        }
      }, {
        key: "renderClipRect",
        value: function(NN) {
          return "vertical" === this.props.layout ? this.renderVerticalRect(NN) : this.renderHorizontalRect(NN)
        }
      }, {
        key: "renderAreaStatically",
        value: function(NN, nN, eN, tN) {
          var VN = this.props,
            uN = VN.layout,
            KN = VN.type,
            HN = VN.stroke,
            FN = VN.connectNulls,
            fN = VN.isRange,
            rN = (VN.ref, sN(VN, ZN));
          return ON.createElement(XN.b, {
            clipPath: eN ? "url(#clipPath-".concat(tN, ")") : null
          }, ON.createElement(hN.c, cN({}, (0, wN.b)(rN, !0), {
            points: NN,
            connectNulls: FN,
            type: KN,
            baseLine: nN,
            layout: uN,
            stroke: "none",
            className: "recharts-area-area"
          })), "none" !== HN && ON.createElement(hN.c, cN({}, (0, wN.b)(this.props, !1), {
            className: "recharts-area-curve",
            layout: uN,
            type: KN,
            connectNulls: FN,
            fill: "none",
            points: NN
          })), "none" !== HN && fN && ON.createElement(hN.c, cN({}, (0, wN.b)(this.props, !1), {
            className: "recharts-area-curve",
            layout: uN,
            type: KN,
            connectNulls: FN,
            fill: "none",
            points: nN
          })))
        }
      }, {
        key: "renderAreaWithAnimation",
        value: function(NN, nN) {
          var eN = this,
            tN = this.props,
            VN = tN.points,
            KN = tN.baseLine,
            HN = tN.isAnimationActive,
            FN = tN.animationBegin,
            fN = tN.animationDuration,
            rN = tN.animationEasing,
            LN = tN.animationId,
            jN = this.state,
            TN = jN.prevPoints,
            hN = jN.prevBaseLine;
          return ON.createElement(uN.c, {
            cr: FN,
            duration: fN,
            isActive: HN,
            easing: rN,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "area-".concat(LN),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(tN) {
            var uN = tN.t;
            if (TN) {
              var HN, FN = TN.length / VN.length,
                fN = VN.map((function(NN, nN) {
                  var eN = Math.floor(nN * FN);
                  if (TN[eN]) {
                    var tN = TN[eN],
                      ON = (0, JN.r)(tN.x, NN.x),
                      VN = (0, JN.r)(tN.y, NN.y);
                    return yN(yN({}, NN), {}, {
                      x: ON(uN),
                      y: VN(uN)
                    })
                  }
                  return NN
                }));
              return HN = (0, JN.C)(KN) && "number" === typeof KN ? (0, JN.r)(hN, KN)(uN) : dN()(KN) || BN()(KN) ? (0, JN.r)(hN, 0)(uN) : KN.map((function(NN, nN) {
                var eN = Math.floor(nN * FN);
                if (hN[eN]) {
                  var tN = hN[eN],
                    ON = (0, JN.r)(tN.x, NN.x),
                    VN = (0, JN.r)(tN.y, NN.y);
                  return yN(yN({}, NN), {}, {
                    x: ON(uN),
                    y: VN(uN)
                  })
                }
                return NN
              })), eN.renderAreaStatically(fN, HN, NN, nN)
            }
            return ON.createElement(XN.b, null, ON.createElement("defs", null, ON.createElement("clipPath", {
              id: "animationClipPath-".concat(nN)
            }, eN.renderClipRect(uN))), ON.createElement(XN.b, {
              clipPath: "url(#animationClipPath-".concat(nN, ")")
            }, eN.renderAreaStatically(VN, KN, NN, nN)))
          }))
        }
      }, {
        key: "renderArea",
        value: function(NN, nN) {
          var eN = this.props,
            tN = eN.points,
            ON = eN.baseLine,
            VN = eN.isAnimationActive,
            uN = this.state,
            KN = uN.prevPoints,
            HN = uN.prevBaseLine,
            FN = uN.totalLength;
          return VN && tN && tN.length && (!KN && FN > 0 || !TN()(KN, tN) || !TN()(HN, ON)) ? this.renderAreaWithAnimation(NN, nN) : this.renderAreaStatically(tN, ON, NN, nN)
        }
      }, {
        key: "render",
        value: function() {
          var NN, nN = this.props,
            eN = nN.hide,
            tN = nN.dot,
            uN = nN.points,
            KN = nN.className,
            HN = nN.top,
            FN = nN.left,
            fN = nN.xAxis,
            rN = nN.yAxis,
            LN = nN.width,
            BN = nN.height,
            jN = nN.isAnimationActive,
            TN = nN.id;
          if (eN || !uN || !uN.length) return null;
          var hN = this.state.isAnimationFinished,
            RN = 1 === uN.length,
            gN = (0, VN.c)("recharts-area", KN),
            JN = fN && fN.allowDataOverflow,
            iN = rN && rN.allowDataOverflow,
            ZN = JN || iN,
            bN = dN()(TN) ? this.id : TN,
            GN = null !== (NN = (0, wN.b)(tN, !1)) && void 0 !== NN ? NN : {
              r: 3,
              strokeWidth: 2
            },
            sN = GN.r,
            cN = void 0 === sN ? 3 : sN,
            oN = GN.strokeWidth,
            yN = void 0 === oN ? 2 : oN,
            CN = ((0, wN.m)(tN) ? tN : {}).clipDot,
            MN = void 0 === CN || CN,
            DN = 2 * cN + yN;
          return ON.createElement(XN.b, {
            className: gN
          }, JN || iN ? ON.createElement("defs", null, ON.createElement("clipPath", {
            id: "clipPath-".concat(bN)
          }, ON.createElement("rect", {
            x: JN ? FN : FN - LN / 2,
            y: iN ? HN : HN - BN / 2,
            width: JN ? LN : 2 * LN,
            height: iN ? BN : 2 * BN
          })), !MN && ON.createElement("clipPath", {
            id: "clipPath-dots-".concat(bN)
          }, ON.createElement("rect", {
            x: FN - DN / 2,
            y: HN - DN / 2,
            width: LN + DN,
            height: BN + DN
          }))) : null, RN ? null : this.renderArea(ZN, bN), (tN || RN) && this.renderDots(ZN, MN, bN), (!jN || hN) && YN.c.renderCallByParent(this.props, uN))
        }
      }], KN = [{
        key: "getDerivedStateFromProps",
        value: function(NN, nN) {
          return NN.animationId !== nN.prevAnimationId ? {
            prevAnimationId: NN.animationId,
            curPoints: NN.points,
            curBaseLine: NN.baseLine,
            prevPoints: nN.curPoints,
            prevBaseLine: nN.curBaseLine
          } : NN.points !== nN.curPoints || NN.baseLine !== nN.curBaseLine ? {
            curPoints: NN.points,
            curBaseLine: NN.baseLine
          } : null
        }
      }], tN && CN(eN.prototype, tN), KN && CN(eN, KN), Object.defineProperty(eN, "prototype", {
        writable: !1
      }), eN;
      var eN, tN, KN
    }(ON.PureComponent);
    tN = kN, IN(kN, "displayName", "Area"), IN(kN, "defaultProps", {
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
      isAnimationActive: !gN.b.isSsr,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease"
    }), IN(kN, "getBaseValue", (function(NN, nN, eN, tN) {
      var ON = NN.layout,
        VN = NN.baseValue,
        uN = nN.props.baseValue,
        KN = null !== uN && void 0 !== uN ? uN : VN;
      if ((0, JN.C)(KN) && "number" === typeof KN) return KN;
      var HN = "horizontal" === ON ? tN : eN,
        FN = HN.scale.domain();
      if ("number" === HN.type) {
        var fN = Math.max(FN[0], FN[1]),
          rN = Math.min(FN[0], FN[1]);
        return "dataMin" === KN ? rN : "dataMax" === KN || fN < 0 ? fN : Math.max(Math.min(FN[0], FN[1]), 0)
      }
      return "dataMin" === KN ? FN[0] : "dataMax" === KN ? FN[1] : FN[0]
    })), IN(kN, "getComposedData", (function(NN) {
      var nN, eN = NN.props,
        ON = NN.item,
        VN = NN.xAxis,
        uN = NN.yAxis,
        KN = NN.xAxisTicks,
        HN = NN.yAxisTicks,
        FN = NN.bandSize,
        fN = NN.dataKey,
        rN = NN.stackedData,
        dN = NN.dataStartIndex,
        LN = NN.displayedData,
        BN = NN.offset,
        jN = eN.layout,
        TN = rN && rN.length,
        hN = tN.getBaseValue(eN, ON, VN, uN),
        RN = "horizontal" === jN,
        XN = !1,
        YN = LN.map((function(NN, nN) {
          var eN;
          TN ? eN = rN[dN + nN] : (eN = (0, iN.Y)(NN, fN), Array.isArray(eN) ? XN = !0 : eN = [hN, eN]);
          var tN = null == eN[1] || TN && null == (0, iN.Y)(NN, fN);
          return RN ? {
            x: (0, iN.B)({
              axis: VN,
              ticks: KN,
              bandSize: FN,
              entry: NN,
              index: nN
            }),
            y: tN ? null : uN.scale(eN[1]),
            value: eN,
            payload: NN
          } : {
            x: tN ? null : VN.scale(eN[1]),
            y: (0, iN.B)({
              axis: uN,
              ticks: HN,
              bandSize: FN,
              entry: NN,
              index: nN
            }),
            value: eN,
            payload: NN
          }
        }));
      return nN = TN || XN ? YN.map((function(NN) {
        var nN = Array.isArray(NN.value) ? NN.value[0] : null;
        return RN ? {
          x: NN.x,
          y: null != nN && null != NN.y ? uN.scale(nN) : null
        } : {
          x: null != nN ? VN.scale(nN) : null,
          y: NN.y
        }
      })) : RN ? uN.scale(hN) : VN.scale(hN), yN({
        points: YN,
        baseLine: nN,
        layout: jN,
        isRange: XN
      }, BN)
    })), IN(kN, "renderDotItem", (function(NN, nN) {
      var eN;
      if (ON.isValidElement(NN)) eN = ON.cloneElement(NN, nN);
      else if (HN()(NN)) eN = NN(nN);
      else {
        var tN = (0, VN.c)("recharts-area-dot", "boolean" !== typeof NN ? NN.className : ""),
          uN = nN.key,
          KN = sN(nN, bN);
        eN = ON.createElement(RN.e, cN({}, KN, {
          key: uN,
          className: tN
        }))
      }
      return eN
    }))
  },
  8715: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => aN
    });
    var tN = eN(77),
      ON = eN(7500),
      VN = eN(8572),
      uN = eN(8641),
      KN = eN.n(uN),
      HN = eN(7820),
      FN = eN.n(HN),
      fN = eN(8416),
      rN = eN(8658),
      dN = eN(8723),
      LN = eN(8725),
      BN = eN(7570),
      jN = eN(7837),
      TN = eN(8427),
      hN = eN(8590),
      RN = eN(7853),
      XN = eN(8406),
      YN = eN(8734),
      gN = ["x", "y"];

    function JN(NN) {
      return JN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, JN(NN)
    }

    function iN() {
      return iN = Object.assign ? Object.assign.bind() : function(NN) {
        for (var nN = 1; nN < arguments.length; nN++) {
          var eN = arguments[nN];
          for (var tN in eN) Object.prototype.hasOwnProperty.call(eN, tN) && (NN[tN] = eN[tN])
        }
        return NN
      }, iN.apply(this, arguments)
    }

    function wN(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function ZN(NN) {
      for (var nN = 1; nN < arguments.length; nN++) {
        var eN = null != arguments[nN] ? arguments[nN] : {};
        nN % 2 ? wN(Object(eN), !0).forEach((function(nN) {
          bN(NN, nN, eN[nN])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : wN(Object(eN)).forEach((function(nN) {
          Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
        }))
      }
      return NN
    }

    function bN(NN, nN, eN) {
      return (nN = function(NN) {
        var nN = function(NN, nN) {
          if ("object" != JN(NN) || !NN) return NN;
          var eN = NN[Symbol.toPrimitive];
          if (void 0 !== eN) {
            var tN = eN.call(NN, nN || "default");
            if ("object" != JN(tN)) return tN;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === nN ? String : Number)(NN)
        }(NN, "string");
        return "symbol" == JN(nN) ? nN : nN + ""
      }(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }

    function GN(NN, nN) {
      if (null == NN) return {};
      var eN, tN, ON = function(NN, nN) {
        if (null == NN) return {};
        var eN = {};
        for (var tN in NN)
          if (Object.prototype.hasOwnProperty.call(NN, tN)) {
            if (nN.indexOf(tN) >= 0) continue;
            eN[tN] = NN[tN]
          } return eN
      }(NN, nN);
      if (Object.getOwnPropertySymbols) {
        var VN = Object.getOwnPropertySymbols(NN);
        for (tN = 0; tN < VN.length; tN++) eN = VN[tN], nN.indexOf(eN) >= 0 || Object.prototype.propertyIsEnumerable.call(NN, eN) && (ON[eN] = NN[eN])
      }
      return ON
    }

    function sN(NN, nN) {
      var eN = NN.x,
        tN = NN.y,
        ON = GN(NN, gN),
        VN = "".concat(eN),
        uN = parseInt(VN, 10),
        KN = "".concat(tN),
        HN = parseInt(KN, 10),
        FN = "".concat(nN.height || ON.height),
        fN = parseInt(FN, 10),
        rN = "".concat(nN.width || ON.width),
        dN = parseInt(rN, 10);
      return ZN(ZN(ZN(ZN(ZN({}, nN), ON), uN ? {
        x: uN
      } : {}), HN ? {
        y: HN
      } : {}), {}, {
        height: fN,
        width: dN,
        name: nN.name,
        radius: nN.radius
      })
    }

    function cN(NN) {
      return tN.createElement(YN.d, iN({
        shapeType: "rectangle",
        propTransformer: sN,
        activeClassName: "recharts-active-bar"
      }, NN))
    }
    var oN, yN = ["value", "background"];

    function CN(NN) {
      return CN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, CN(NN)
    }

    function MN(NN, nN) {
      if (null == NN) return {};
      var eN, tN, ON = function(NN, nN) {
        if (null == NN) return {};
        var eN = {};
        for (var tN in NN)
          if (Object.prototype.hasOwnProperty.call(NN, tN)) {
            if (nN.indexOf(tN) >= 0) continue;
            eN[tN] = NN[tN]
          } return eN
      }(NN, nN);
      if (Object.getOwnPropertySymbols) {
        var VN = Object.getOwnPropertySymbols(NN);
        for (tN = 0; tN < VN.length; tN++) eN = VN[tN], nN.indexOf(eN) >= 0 || Object.prototype.propertyIsEnumerable.call(NN, eN) && (ON[eN] = NN[eN])
      }
      return ON
    }

    function DN() {
      return DN = Object.assign ? Object.assign.bind() : function(NN) {
        for (var nN = 1; nN < arguments.length; nN++) {
          var eN = arguments[nN];
          for (var tN in eN) Object.prototype.hasOwnProperty.call(eN, tN) && (NN[tN] = eN[tN])
        }
        return NN
      }, DN.apply(this, arguments)
    }

    function pN(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function vN(NN) {
      for (var nN = 1; nN < arguments.length; nN++) {
        var eN = null != arguments[nN] ? arguments[nN] : {};
        nN % 2 ? pN(Object(eN), !0).forEach((function(nN) {
          lN(NN, nN, eN[nN])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : pN(Object(eN)).forEach((function(nN) {
          Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
        }))
      }
      return NN
    }

    function IN(NN, nN) {
      for (var eN = 0; eN < nN.length; eN++) {
        var tN = nN[eN];
        tN.enumerable = tN.enumerable || !1, tN.configurable = !0, "value" in tN && (tN.writable = !0), Object.defineProperty(NN, xN(tN.key), tN)
      }
    }

    function SN(NN, nN, eN) {
      return nN = UN(nN),
        function(NN, nN) {
          if (nN && ("object" === CN(nN) || "function" === typeof nN)) return nN;
          if (void 0 !== nN) throw new TypeError("Derived constructors may only return object or undefined");
          return function(NN) {
            if (void 0 === NN) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return NN
          }(NN)
        }(NN, kN() ? Reflect.construct(nN, eN || [], UN(NN).constructor) : nN.apply(NN, eN))
    }

    function kN() {
      try {
        var NN = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (NN) {}
      return (kN = function() {
        return !!NN
      })()
    }

    function UN(NN) {
      return UN = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(NN) {
        return NN.__proto__ || Object.getPrototypeOf(NN)
      }, UN(NN)
    }

    function QN(NN, nN) {
      return QN = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(NN, nN) {
        return NN.__proto__ = nN, NN
      }, QN(NN, nN)
    }

    function lN(NN, nN, eN) {
      return (nN = xN(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }

    function xN(NN) {
      var nN = function(NN, nN) {
        if ("object" != CN(NN) || !NN) return NN;
        var eN = NN[Symbol.toPrimitive];
        if (void 0 !== eN) {
          var tN = eN.call(NN, nN || "default");
          if ("object" != CN(tN)) return tN;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === nN ? String : Number)(NN)
      }(NN, "string");
      return "symbol" == CN(nN) ? nN : nN + ""
    }
    var aN = function(NN) {
      function nN() {
        var NN;
        ! function(NN, nN) {
          if (!(NN instanceof nN)) throw new TypeError("Cannot call a class as a function")
        }(this, nN);
        for (var eN = arguments.length, tN = new Array(eN), ON = 0; ON < eN; ON++) tN[ON] = arguments[ON];
        return lN(NN = SN(this, nN, [].concat(tN)), "state", {
          isAnimationFinished: !1
        }), lN(NN, "id", (0, BN.K)("recharts-bar-")), lN(NN, "handleAnimationEnd", (function() {
          var nN = NN.props.onAnimationEnd;
          NN.setState({
            isAnimationFinished: !0
          }), nN && nN()
        })), lN(NN, "handleAnimationStart", (function() {
          var nN = NN.props.onAnimationStart;
          NN.setState({
            isAnimationFinished: !1
          }), nN && nN()
        })), NN
      }
      return function(NN, nN) {
        if ("function" !== typeof nN && null !== nN) throw new TypeError("Super expression must either be null or a function");
        NN.prototype = Object.create(nN && nN.prototype, {
          constructor: {
            value: NN,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(NN, "prototype", {
          writable: !1
        }), nN && QN(NN, nN)
      }(nN, NN), eN = nN, uN = [{
        key: "renderRectanglesStatically",
        value: function(NN) {
          var nN = this,
            eN = this.props,
            ON = eN.shape,
            VN = eN.dataKey,
            uN = eN.activeIndex,
            KN = eN.activeBar,
            HN = (0, jN.b)(this.props, !1);
          return NN && NN.map((function(NN, eN) {
            var FN = eN === uN,
              rN = FN ? KN : ON,
              dN = vN(vN(vN({}, HN), NN), {}, {
                isActive: FN,
                option: rN,
                index: eN,
                dataKey: VN,
                onAnimationStart: nN.handleAnimationStart,
                onAnimationEnd: nN.handleAnimationEnd
              });
            return tN.createElement(fN.b, DN({
              className: "recharts-bar-rectangle"
            }, (0, RN.n)(nN.props, NN, eN), {
              key: "rectangle-".concat(null === NN || void 0 === NN ? void 0 : NN.x, "-").concat(null === NN || void 0 === NN ? void 0 : NN.y, "-").concat(null === NN || void 0 === NN ? void 0 : NN.value, "-").concat(eN)
            }), tN.createElement(cN, dN))
          }))
        }
      }, {
        key: "renderRectanglesWithAnimation",
        value: function() {
          var NN = this,
            nN = this.props,
            eN = nN.data,
            ON = nN.layout,
            uN = nN.isAnimationActive,
            KN = nN.animationBegin,
            HN = nN.animationDuration,
            FN = nN.animationEasing,
            rN = nN.animationId,
            dN = this.state.prevData;
          return tN.createElement(VN.c, {
            cr: KN,
            duration: HN,
            isActive: uN,
            easing: FN,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "bar-".concat(rN),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(nN) {
            var VN = nN.t,
              uN = eN.map((function(NN, nN) {
                var eN = dN && dN[nN];
                if (eN) {
                  var tN = (0, BN.r)(eN.x, NN.x),
                    uN = (0, BN.r)(eN.y, NN.y),
                    KN = (0, BN.r)(eN.width, NN.width),
                    HN = (0, BN.r)(eN.height, NN.height);
                  return vN(vN({}, NN), {}, {
                    x: tN(VN),
                    y: uN(VN),
                    width: KN(VN),
                    height: HN(VN)
                  })
                }
                if ("horizontal" === ON) {
                  var FN = (0, BN.r)(0, NN.height)(VN);
                  return vN(vN({}, NN), {}, {
                    y: NN.y + NN.height - FN,
                    height: FN
                  })
                }
                var fN = (0, BN.r)(0, NN.width)(VN);
                return vN(vN({}, NN), {}, {
                  width: fN
                })
              }));
            return tN.createElement(fN.b, null, NN.renderRectanglesStatically(uN))
          }))
        }
      }, {
        key: "renderRectangles",
        value: function() {
          var NN = this.props,
            nN = NN.data,
            eN = NN.isAnimationActive,
            tN = this.state.prevData;
          return !(eN && nN && nN.length) || tN && KN()(tN, nN) ? this.renderRectanglesStatically(nN) : this.renderRectanglesWithAnimation()
        }
      }, {
        key: "renderBackground",
        value: function() {
          var NN = this,
            nN = this.props,
            eN = nN.data,
            ON = nN.dataKey,
            VN = nN.activeIndex,
            uN = (0, jN.b)(this.props.background, !1);
          return eN.map((function(nN, eN) {
            nN.value;
            var KN = nN.background,
              HN = MN(nN, yN);
            if (!KN) return null;
            var FN = vN(vN(vN(vN(vN({}, HN), {}, {
              fill: "#eee"
            }, KN), uN), (0, RN.n)(NN.props, nN, eN)), {}, {
              onAnimationStart: NN.handleAnimationStart,
              onAnimationEnd: NN.handleAnimationEnd,
              dataKey: ON,
              index: eN,
              className: "recharts-bar-background-rectangle"
            });
            return tN.createElement(cN, DN({
              key: "background-bar-".concat(eN),
              option: NN.props.background,
              isActive: eN === VN
            }, FN))
          }))
        }
      }, {
        key: "renderErrorBar",
        value: function(NN, nN) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var eN = this.props,
            ON = eN.data,
            VN = eN.xAxis,
            uN = eN.yAxis,
            KN = eN.layout,
            HN = eN.children,
            FN = (0, jN.f)(HN, rN.c);
          if (!FN) return null;
          var dN = "vertical" === KN ? ON[0].height / 2 : ON[0].width / 2,
            LN = function(NN, nN) {
              var eN = Array.isArray(NN.value) ? NN.value[1] : NN.value;
              return {
                x: NN.x,
                y: NN.y,
                value: eN,
                errorVal: (0, hN.Y)(NN, nN)
              }
            },
            BN = {
              clipPath: NN ? "url(#clipPath-".concat(nN, ")") : null
            };
          return tN.createElement(fN.b, BN, FN.map((function(NN) {
            return tN.cloneElement(NN, {
              key: "error-bar-".concat(nN, "-").concat(NN.props.dataKey),
              data: ON,
              xAxis: VN,
              yAxis: uN,
              layout: KN,
              offset: dN,
              dataPointFormatter: LN
            })
          })))
        }
      }, {
        key: "render",
        value: function() {
          var NN = this.props,
            nN = NN.hide,
            eN = NN.data,
            VN = NN.className,
            uN = NN.xAxis,
            KN = NN.yAxis,
            HN = NN.left,
            rN = NN.top,
            dN = NN.width,
            BN = NN.height,
            jN = NN.isAnimationActive,
            TN = NN.background,
            hN = NN.id;
          if (nN || !eN || !eN.length) return null;
          var RN = this.state.isAnimationFinished,
            XN = (0, ON.c)("recharts-bar", VN),
            YN = uN && uN.allowDataOverflow,
            gN = KN && KN.allowDataOverflow,
            JN = YN || gN,
            iN = FN()(hN) ? this.id : hN;
          return tN.createElement(fN.b, {
            className: XN
          }, YN || gN ? tN.createElement("defs", null, tN.createElement("clipPath", {
            id: "clipPath-".concat(iN)
          }, tN.createElement("rect", {
            x: YN ? HN : HN - dN / 2,
            y: gN ? rN : rN - BN / 2,
            width: YN ? dN : 2 * dN,
            height: gN ? BN : 2 * BN
          }))) : null, tN.createElement(fN.b, {
            className: "recharts-bar-rectangles",
            clipPath: JN ? "url(#clipPath-".concat(iN, ")") : null
          }, TN ? this.renderBackground() : null, this.renderRectangles()), this.renderErrorBar(JN, iN), (!jN || RN) && LN.c.renderCallByParent(this.props, eN))
        }
      }], HN = [{
        key: "getDerivedStateFromProps",
        value: function(NN, nN) {
          return NN.animationId !== nN.prevAnimationId ? {
            prevAnimationId: NN.animationId,
            curData: NN.data,
            prevData: nN.curData
          } : NN.data !== nN.curData ? {
            curData: NN.data
          } : null
        }
      }], uN && IN(eN.prototype, uN), HN && IN(eN, HN), Object.defineProperty(eN, "prototype", {
        writable: !1
      }), eN;
      var eN, uN, HN
    }(tN.PureComponent);
    oN = aN, lN(aN, "displayName", "Bar"), lN(aN, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      legendType: "rect",
      minPointSize: 0,
      hide: !1,
      data: [],
      layout: "vertical",
      activeBar: !1,
      isAnimationActive: !TN.b.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "ease"
    }), lN(aN, "getComposedData", (function(NN) {
      var nN = NN.props,
        eN = NN.item,
        tN = NN.barPosition,
        ON = NN.bandSize,
        VN = NN.xAxis,
        uN = NN.yAxis,
        KN = NN.xAxisTicks,
        HN = NN.yAxisTicks,
        FN = NN.stackedData,
        fN = NN.dataStartIndex,
        rN = NN.displayedData,
        LN = NN.offset,
        TN = (0, hN.j)(tN, eN);
      if (!TN) return null;
      var RN = nN.layout,
        YN = eN.type.defaultProps,
        gN = void 0 !== YN ? vN(vN({}, YN), eN.props) : eN.props,
        JN = gN.dataKey,
        iN = gN.children,
        wN = gN.minPointSize,
        ZN = "horizontal" === RN ? uN : VN,
        bN = FN ? ZN.scale.domain() : null,
        GN = (0, hN.u)({
          numericAxis: ZN
        }),
        sN = (0, jN.f)(iN, dN.b),
        cN = rN.map((function(NN, nN) {
          var tN, rN, dN, LN, jN, YN;
          FN ? tN = (0, hN.kb)(FN[fN + nN], bN) : (tN = (0, hN.Y)(NN, JN), Array.isArray(tN) || (tN = [GN, tN]));
          var gN = function(NN) {
            var nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return function(eN, tN) {
              if ("number" === typeof NN) return NN;
              var ON = (0, BN.C)(eN) || (0, BN.u)(eN);
              return ON ? NN(eN, tN) : (ON || (0, XN.b)(!1), nN)
            }
          }(wN, oN.defaultProps.minPointSize)(tN[1], nN);
          if ("horizontal" === RN) {
            var iN, ZN = [uN.scale(tN[0]), uN.scale(tN[1])],
              cN = ZN[0],
              yN = ZN[1];
            rN = (0, hN.x)({
              axis: VN,
              ticks: KN,
              bandSize: ON,
              offset: TN.offset,
              entry: NN,
              index: nN
            }), dN = null !== (iN = null !== yN && void 0 !== yN ? yN : cN) && void 0 !== iN ? iN : void 0, LN = TN.size;
            var CN = cN - yN;
            if (jN = Number.isNaN(CN) ? 0 : CN, YN = {
                x: rN,
                y: uN.y,
                width: LN,
                height: uN.height
              }, Math.abs(gN) > 0 && Math.abs(jN) < Math.abs(gN)) {
              var MN = (0, BN.I)(jN || gN) * (Math.abs(gN) - Math.abs(jN));
              dN -= MN, jN += MN
            }
          } else {
            var DN = [VN.scale(tN[0]), VN.scale(tN[1])],
              pN = DN[0],
              IN = DN[1];
            if (rN = pN, dN = (0, hN.x)({
                axis: uN,
                ticks: HN,
                bandSize: ON,
                offset: TN.offset,
                entry: NN,
                index: nN
              }), LN = IN - pN, jN = TN.size, YN = {
                x: VN.x,
                y: dN,
                width: VN.width,
                height: jN
              }, Math.abs(gN) > 0 && Math.abs(LN) < Math.abs(gN)) LN += (0, BN.I)(LN || gN) * (Math.abs(gN) - Math.abs(LN))
          }
          return vN(vN(vN({}, NN), {}, {
            x: rN,
            y: dN,
            width: LN,
            height: jN,
            value: FN ? tN : tN[1],
            payload: NN,
            background: YN
          }, sN && sN[nN] && sN[nN].props), {}, {
            tooltipPayload: [(0, hN.X)(eN, NN)],
            tooltipPosition: {
              x: rN + LN / 2,
              y: dN + jN / 2
            }
          })
        }));
      return vN({
        data: cN,
        layout: RN
      }, LN)
    }))
  },
  8835: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => CN
    });
    var tN = eN(77),
      ON = eN(7671),
      VN = eN.n(ON),
      uN = eN(7597),
      KN = eN.n(uN),
      HN = eN(7500),
      FN = eN(7851),
      fN = eN(8416),
      rN = eN(8579),
      dN = eN(8670),
      LN = eN(7570),
      BN = eN(7853),
      jN = eN(7837),
      TN = eN(8844),
      hN = ["viewBox"],
      RN = ["viewBox"],
      XN = ["ticks"];

    function YN(NN) {
      return YN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, YN(NN)
    }

    function gN() {
      return gN = Object.assign ? Object.assign.bind() : function(NN) {
        for (var nN = 1; nN < arguments.length; nN++) {
          var eN = arguments[nN];
          for (var tN in eN) Object.prototype.hasOwnProperty.call(eN, tN) && (NN[tN] = eN[tN])
        }
        return NN
      }, gN.apply(this, arguments)
    }

    function JN(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function iN(NN) {
      for (var nN = 1; nN < arguments.length; nN++) {
        var eN = null != arguments[nN] ? arguments[nN] : {};
        nN % 2 ? JN(Object(eN), !0).forEach((function(nN) {
          oN(NN, nN, eN[nN])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : JN(Object(eN)).forEach((function(nN) {
          Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
        }))
      }
      return NN
    }

    function wN(NN, nN) {
      if (null == NN) return {};
      var eN, tN, ON = function(NN, nN) {
        if (null == NN) return {};
        var eN = {};
        for (var tN in NN)
          if (Object.prototype.hasOwnProperty.call(NN, tN)) {
            if (nN.indexOf(tN) >= 0) continue;
            eN[tN] = NN[tN]
          } return eN
      }(NN, nN);
      if (Object.getOwnPropertySymbols) {
        var VN = Object.getOwnPropertySymbols(NN);
        for (tN = 0; tN < VN.length; tN++) eN = VN[tN], nN.indexOf(eN) >= 0 || Object.prototype.propertyIsEnumerable.call(NN, eN) && (ON[eN] = NN[eN])
      }
      return ON
    }

    function ZN(NN, nN) {
      for (var eN = 0; eN < nN.length; eN++) {
        var tN = nN[eN];
        tN.enumerable = tN.enumerable || !1, tN.configurable = !0, "value" in tN && (tN.writable = !0), Object.defineProperty(NN, yN(tN.key), tN)
      }
    }

    function bN(NN, nN, eN) {
      return nN = sN(nN),
        function(NN, nN) {
          if (nN && ("object" === YN(nN) || "function" === typeof nN)) return nN;
          if (void 0 !== nN) throw new TypeError("Derived constructors may only return object or undefined");
          return function(NN) {
            if (void 0 === NN) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return NN
          }(NN)
        }(NN, GN() ? Reflect.construct(nN, eN || [], sN(NN).constructor) : nN.apply(NN, eN))
    }

    function GN() {
      try {
        var NN = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (NN) {}
      return (GN = function() {
        return !!NN
      })()
    }

    function sN(NN) {
      return sN = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(NN) {
        return NN.__proto__ || Object.getPrototypeOf(NN)
      }, sN(NN)
    }

    function cN(NN, nN) {
      return cN = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(NN, nN) {
        return NN.__proto__ = nN, NN
      }, cN(NN, nN)
    }

    function oN(NN, nN, eN) {
      return (nN = yN(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }

    function yN(NN) {
      var nN = function(NN, nN) {
        if ("object" != YN(NN) || !NN) return NN;
        var eN = NN[Symbol.toPrimitive];
        if (void 0 !== eN) {
          var tN = eN.call(NN, nN || "default");
          if ("object" != YN(tN)) return tN;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === nN ? String : Number)(NN)
      }(NN, "string");
      return "symbol" == YN(nN) ? nN : nN + ""
    }
    var CN = function(NN) {
      function nN(NN) {
        var eN;
        return function(NN, nN) {
          if (!(NN instanceof nN)) throw new TypeError("Cannot call a class as a function")
        }(this, nN), (eN = bN(this, nN, [NN])).state = {
          fontSize: "",
          letterSpacing: ""
        }, eN
      }
      return function(NN, nN) {
        if ("function" !== typeof nN && null !== nN) throw new TypeError("Super expression must either be null or a function");
        NN.prototype = Object.create(nN && nN.prototype, {
          constructor: {
            value: NN,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(NN, "prototype", {
          writable: !1
        }), nN && cN(NN, nN)
      }(nN, NN), eN = nN, uN = [{
        key: "renderTickItem",
        value: function(NN, nN, eN) {
          var ON = (0, HN.c)(nN.className, "recharts-cartesian-axis-tick-value");
          return tN.isValidElement(NN) ? tN.cloneElement(NN, iN(iN({}, nN), {}, {
            className: ON
          })) : VN()(NN) ? NN(iN(iN({}, nN), {}, {
            className: ON
          })) : tN.createElement(rN.b, gN({}, nN, {
            className: "recharts-cartesian-axis-tick-value"
          }), eN)
        }
      }], (ON = [{
        key: "shouldComponentUpdate",
        value: function(NN, nN) {
          var eN = NN.viewBox,
            tN = wN(NN, hN),
            ON = this.props,
            VN = ON.viewBox,
            uN = wN(ON, RN);
          return !(0, FN.c)(eN, VN) || !(0, FN.c)(tN, uN) || !(0, FN.c)(nN, this.state)
        }
      }, {
        key: "componentDidMount",
        value: function() {
          var NN = this.layerReference;
          if (NN) {
            var nN = NN.getElementsByClassName("recharts-cartesian-axis-tick-value")[0];
            nN && this.setState({
              fontSize: window.getComputedStyle(nN).fontSize,
              letterSpacing: window.getComputedStyle(nN).letterSpacing
            })
          }
        }
      }, {
        key: "getTickLineCoord",
        value: function(NN) {
          var nN, eN, tN, ON, VN, uN, KN = this.props,
            HN = KN.x,
            FN = KN.y,
            fN = KN.width,
            rN = KN.height,
            dN = KN.orientation,
            BN = KN.tickSize,
            jN = KN.mirror,
            TN = KN.tickMargin,
            hN = jN ? -1 : 1,
            RN = NN.tickSize || BN,
            XN = (0, LN.C)(NN.tickCoord) ? NN.tickCoord : NN.coordinate;
          switch (dN) {
            case "top":
              nN = eN = NN.coordinate, uN = (tN = (ON = FN + +!jN * rN) - hN * RN) - hN * TN, VN = XN;
              break;
            case "left":
              tN = ON = NN.coordinate, VN = (nN = (eN = HN + +!jN * fN) - hN * RN) - hN * TN, uN = XN;
              break;
            case "right":
              tN = ON = NN.coordinate, VN = (nN = (eN = HN + +jN * fN) + hN * RN) + hN * TN, uN = XN;
              break;
            default:
              nN = eN = NN.coordinate, uN = (tN = (ON = FN + +jN * rN) + hN * RN) + hN * TN, VN = XN
          }
          return {
            line: {
              x1: nN,
              y1: tN,
              x2: eN,
              y2: ON
            },
            kr: {
              x: VN,
              y: uN
            }
          }
        }
      }, {
        key: "getTickTextAnchor",
        value: function() {
          var NN, nN = this.props,
            eN = nN.orientation,
            tN = nN.mirror;
          switch (eN) {
            case "left":
              NN = tN ? "start" : "end";
              break;
            case "right":
              NN = tN ? "end" : "start";
              break;
            default:
              NN = "middle"
          }
          return NN
        }
      }, {
        key: "getTickVerticalAnchor",
        value: function() {
          var NN = this.props,
            nN = NN.orientation,
            eN = NN.mirror,
            tN = "end";
          switch (nN) {
            case "left":
            case "right":
              tN = "middle";
              break;
            case "top":
              tN = eN ? "start" : "end";
              break;
            default:
              tN = eN ? "end" : "start"
          }
          return tN
        }
      }, {
        key: "renderAxisLine",
        value: function() {
          var NN = this.props,
            nN = NN.x,
            eN = NN.y,
            ON = NN.width,
            VN = NN.height,
            uN = NN.orientation,
            FN = NN.mirror,
            fN = NN.axisLine,
            rN = iN(iN(iN({}, (0, jN.b)(this.props, !1)), (0, jN.b)(fN, !1)), {}, {
              fill: "none"
            });
          if ("top" === uN || "bottom" === uN) {
            var dN = +("top" === uN && !FN || "bottom" === uN && FN);
            rN = iN(iN({}, rN), {}, {
              x1: nN,
              y1: eN + dN * VN,
              x2: nN + ON,
              y2: eN + dN * VN
            })
          } else {
            var LN = +("left" === uN && !FN || "right" === uN && FN);
            rN = iN(iN({}, rN), {}, {
              x1: nN + LN * ON,
              y1: eN,
              x2: nN + LN * ON,
              y2: eN + VN
            })
          }
          return tN.createElement("line", gN({}, rN, {
            className: (0, HN.c)("recharts-cartesian-axis-line", KN()(fN, "className"))
          }))
        }
      }, {
        key: "renderTicks",
        value: function(NN, eN, ON) {
          var uN = this,
            FN = this.props,
            rN = FN.tickLine,
            dN = FN.stroke,
            LN = FN.kr,
            hN = FN.tickFormatter,
            RN = FN.unit,
            XN = (0, TN.d)(iN(iN({}, this.props), {}, {
              ticks: NN
            }), eN, ON),
            YN = this.getTickTextAnchor(),
            JN = this.getTickVerticalAnchor(),
            wN = (0, jN.b)(this.props, !1),
            ZN = (0, jN.b)(LN, !1),
            bN = iN(iN({}, wN), {}, {
              fill: "none"
            }, (0, jN.b)(rN, !1)),
            GN = XN.map((function(NN, eN) {
              var ON = uN.getTickLineCoord(NN),
                FN = ON.line,
                jN = ON.kr,
                TN = iN(iN(iN(iN({
                  textAnchor: YN,
                  verticalAnchor: JN
                }, wN), {}, {
                  stroke: "none",
                  fill: dN
                }, ZN), jN), {}, {
                  index: eN,
                  payload: NN,
                  visibleTicksCount: XN.length,
                  tickFormatter: hN
                });
              return tN.createElement(fN.b, gN({
                className: "recharts-cartesian-axis-tick",
                key: "tick-".concat(NN.value, "-").concat(NN.coordinate, "-").concat(NN.tickCoord)
              }, (0, BN.n)(uN.props, NN, eN)), rN && tN.createElement("line", gN({}, bN, FN, {
                className: (0, HN.c)("recharts-cartesian-axis-tick-line", KN()(rN, "className"))
              })), LN && nN.renderTickItem(LN, TN, "".concat(VN()(hN) ? hN(NN.value, eN) : NN.value).concat(RN || "")))
            }));
          return tN.createElement("g", {
            className: "recharts-cartesian-axis-ticks"
          }, GN)
        }
      }, {
        key: "render",
        value: function() {
          var NN = this,
            nN = this.props,
            eN = nN.axisLine,
            ON = nN.width,
            uN = nN.height,
            KN = nN.ticksGenerator,
            FN = nN.className;
          if (nN.hide) return null;
          var rN = this.props,
            LN = rN.ticks,
            BN = wN(rN, XN),
            jN = LN;
          return VN()(KN) && (jN = LN && LN.length > 0 ? KN(this.props) : KN(BN)), ON <= 0 || uN <= 0 || !jN || !jN.length ? null : tN.createElement(fN.b, {
            className: (0, HN.c)("recharts-cartesian-axis", FN),
            ref: function(nN) {
              NN.layerReference = nN
            }
          }, eN && this.renderAxisLine(), this.renderTicks(jN, this.state.fontSize, this.state.letterSpacing), dN.d.renderCallByParent(this.props))
        }
      }]) && ZN(eN.prototype, ON), uN && ZN(eN, uN), Object.defineProperty(eN, "prototype", {
        writable: !1
      }), eN;
      var eN, ON, uN
    }(tN.Component);
    oN(CN, "displayName", "CartesianAxis"), oN(CN, "defaultProps", {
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
      kr: !0,
      mirror: !1,
      minTickGap: 5,
      tickSize: 6,
      tickMargin: 2,
      interval: "preserveEnd"
    })
  },
  8858: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => oN
    });
    var tN = eN(77),
      ON = eN(7671),
      VN = eN.n(ON),
      uN = eN(7828),
      KN = eN(7570),
      HN = eN(7837),
      FN = eN(8590),
      fN = eN(8844),
      rN = eN(8835),
      dN = eN(8782),
      LN = ["x1", "y1", "x2", "y2", "key"],
      BN = ["offset"];

    function jN(NN) {
      return jN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, jN(NN)
    }

    function TN(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function hN(NN) {
      for (var nN = 1; nN < arguments.length; nN++) {
        var eN = null != arguments[nN] ? arguments[nN] : {};
        nN % 2 ? TN(Object(eN), !0).forEach((function(nN) {
          RN(NN, nN, eN[nN])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : TN(Object(eN)).forEach((function(nN) {
          Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
        }))
      }
      return NN
    }

    function RN(NN, nN, eN) {
      return (nN = function(NN) {
        var nN = function(NN, nN) {
          if ("object" != jN(NN) || !NN) return NN;
          var eN = NN[Symbol.toPrimitive];
          if (void 0 !== eN) {
            var tN = eN.call(NN, nN || "default");
            if ("object" != jN(tN)) return tN;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === nN ? String : Number)(NN)
        }(NN, "string");
        return "symbol" == jN(nN) ? nN : nN + ""
      }(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }

    function XN() {
      return XN = Object.assign ? Object.assign.bind() : function(NN) {
        for (var nN = 1; nN < arguments.length; nN++) {
          var eN = arguments[nN];
          for (var tN in eN) Object.prototype.hasOwnProperty.call(eN, tN) && (NN[tN] = eN[tN])
        }
        return NN
      }, XN.apply(this, arguments)
    }

    function YN(NN, nN) {
      if (null == NN) return {};
      var eN, tN, ON = function(NN, nN) {
        if (null == NN) return {};
        var eN = {};
        for (var tN in NN)
          if (Object.prototype.hasOwnProperty.call(NN, tN)) {
            if (nN.indexOf(tN) >= 0) continue;
            eN[tN] = NN[tN]
          } return eN
      }(NN, nN);
      if (Object.getOwnPropertySymbols) {
        var VN = Object.getOwnPropertySymbols(NN);
        for (tN = 0; tN < VN.length; tN++) eN = VN[tN], nN.indexOf(eN) >= 0 || Object.prototype.propertyIsEnumerable.call(NN, eN) && (ON[eN] = NN[eN])
      }
      return ON
    }
    var gN = function(NN) {
      var nN = NN.fill;
      if (!nN || "none" === nN) return null;
      var eN = NN.fillOpacity,
        ON = NN.x,
        VN = NN.y,
        uN = NN.width,
        KN = NN.height,
        HN = NN.ry;
      return tN.createElement("rect", {
        x: ON,
        y: VN,
        ry: HN,
        width: uN,
        height: KN,
        stroke: "none",
        fill: nN,
        fillOpacity: eN,
        className: "recharts-cartesian-grid-bg"
      })
    };

    function JN(NN, nN) {
      var eN;
      if (tN.isValidElement(NN)) eN = tN.cloneElement(NN, nN);
      else if (VN()(NN)) eN = NN(nN);
      else {
        var ON = nN.x1,
          uN = nN.y1,
          KN = nN.x2,
          FN = nN.y2,
          fN = nN.key,
          rN = YN(nN, LN),
          dN = (0, HN.b)(rN, !1),
          jN = (dN.offset, YN(dN, BN));
        eN = tN.createElement("line", XN({}, jN, {
          x1: ON,
          y1: uN,
          x2: KN,
          y2: FN,
          fill: "none",
          key: fN
        }))
      }
      return eN
    }

    function iN(NN) {
      var nN = NN.x,
        eN = NN.width,
        ON = NN.horizontal,
        VN = void 0 === ON || ON,
        uN = NN.horizontalPoints;
      if (!VN || !uN || !uN.length) return null;
      var KN = uN.map((function(tN, ON) {
        var uN = hN(hN({}, NN), {}, {
          x1: nN,
          y1: tN,
          x2: nN + eN,
          y2: tN,
          key: "line-".concat(ON),
          index: ON
        });
        return JN(VN, uN)
      }));
      return tN.createElement("g", {
        className: "recharts-cartesian-grid-horizontal"
      }, KN)
    }

    function wN(NN) {
      var nN = NN.y,
        eN = NN.height,
        ON = NN.vertical,
        VN = void 0 === ON || ON,
        uN = NN.verticalPoints;
      if (!VN || !uN || !uN.length) return null;
      var KN = uN.map((function(tN, ON) {
        var uN = hN(hN({}, NN), {}, {
          x1: tN,
          y1: nN,
          x2: tN,
          y2: nN + eN,
          key: "line-".concat(ON),
          index: ON
        });
        return JN(VN, uN)
      }));
      return tN.createElement("g", {
        className: "recharts-cartesian-grid-vertical"
      }, KN)
    }

    function ZN(NN) {
      var nN = NN.horizontalFill,
        eN = NN.fillOpacity,
        ON = NN.x,
        VN = NN.y,
        uN = NN.width,
        KN = NN.height,
        HN = NN.horizontalPoints,
        FN = NN.horizontal;
      if (!(void 0 === FN || FN) || !nN || !nN.length) return null;
      var fN = HN.map((function(NN) {
        return Math.round(NN + VN - VN)
      })).sort((function(NN, nN) {
        return NN - nN
      }));
      VN !== fN[0] && fN.unshift(0);
      var rN = fN.map((function(NN, HN) {
        var FN = !fN[HN + 1] ? VN + KN - NN : fN[HN + 1] - NN;
        if (FN <= 0) return null;
        var rN = HN % nN.length;
        return tN.createElement("rect", {
          key: "react-".concat(HN),
          y: NN,
          x: ON,
          height: FN,
          width: uN,
          stroke: "none",
          fill: nN[rN],
          fillOpacity: eN,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return tN.createElement("g", {
        className: "recharts-cartesian-gridstripes-horizontal"
      }, rN)
    }

    function bN(NN) {
      var nN = NN.vertical,
        eN = void 0 === nN || nN,
        ON = NN.verticalFill,
        VN = NN.fillOpacity,
        uN = NN.x,
        KN = NN.y,
        HN = NN.width,
        FN = NN.height,
        fN = NN.verticalPoints;
      if (!eN || !ON || !ON.length) return null;
      var rN = fN.map((function(NN) {
        return Math.round(NN + uN - uN)
      })).sort((function(NN, nN) {
        return NN - nN
      }));
      uN !== rN[0] && rN.unshift(0);
      var dN = rN.map((function(NN, nN) {
        var eN = !rN[nN + 1] ? uN + HN - NN : rN[nN + 1] - NN;
        if (eN <= 0) return null;
        var fN = nN % ON.length;
        return tN.createElement("rect", {
          key: "react-".concat(nN),
          x: NN,
          y: KN,
          width: eN,
          height: FN,
          stroke: "none",
          fill: ON[fN],
          fillOpacity: VN,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return tN.createElement("g", {
        className: "recharts-cartesian-gridstripes-vertical"
      }, dN)
    }
    var GN = function(NN, nN) {
        var eN = NN.xAxis,
          tN = NN.width,
          ON = NN.height,
          VN = NN.offset;
        return (0, FN.E)((0, fN.d)(hN(hN(hN({}, rN.e.defaultProps), eN), {}, {
          ticks: (0, FN.S)(eN, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: tN,
            height: ON
          }
        })), VN.left, VN.left + VN.width, nN)
      },
      sN = function(NN, nN) {
        var eN = NN.yAxis,
          tN = NN.width,
          ON = NN.height,
          VN = NN.offset;
        return (0, FN.E)((0, fN.d)(hN(hN(hN({}, rN.e.defaultProps), eN), {}, {
          ticks: (0, FN.S)(eN, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: tN,
            height: ON
          }
        })), VN.top, VN.top + VN.height, nN)
      },
      cN = {
        horizontal: !0,
        vertical: !0,
        horizontalPoints: [],
        verticalPoints: [],
        stroke: "#ccc",
        fill: "none",
        verticalFill: [],
        horizontalFill: []
      };

    function oN(NN) {
      var nN, eN, ON, HN, FN, fN, rN = (0, dN.o)(),
        LN = (0, dN.k)(),
        BN = (0, dN.v)(),
        TN = hN(hN({}, NN), {}, {
          stroke: null !== (nN = NN.stroke) && void 0 !== nN ? nN : cN.stroke,
          fill: null !== (eN = NN.fill) && void 0 !== eN ? eN : cN.fill,
          horizontal: null !== (ON = NN.horizontal) && void 0 !== ON ? ON : cN.horizontal,
          horizontalFill: null !== (HN = NN.horizontalFill) && void 0 !== HN ? HN : cN.horizontalFill,
          vertical: null !== (FN = NN.vertical) && void 0 !== FN ? FN : cN.vertical,
          verticalFill: null !== (fN = NN.verticalFill) && void 0 !== fN ? fN : cN.verticalFill,
          x: (0, KN.C)(NN.x) ? NN.x : BN.left,
          y: (0, KN.C)(NN.y) ? NN.y : BN.top,
          width: (0, KN.C)(NN.width) ? NN.width : BN.width,
          height: (0, KN.C)(NN.height) ? NN.height : BN.height
        }),
        RN = TN.x,
        YN = TN.y,
        JN = TN.width,
        oN = TN.height,
        yN = TN.syncWithTicks,
        CN = TN.horizontalValues,
        MN = TN.verticalValues,
        DN = (0, dN.h)(),
        pN = (0, dN.J)();
      if (!(0, KN.C)(JN) || JN <= 0 || !(0, KN.C)(oN) || oN <= 0 || !(0, KN.C)(RN) || RN !== +RN || !(0, KN.C)(YN) || YN !== +YN) return null;
      var vN = TN.verticalCoordinatesGenerator || GN,
        IN = TN.horizontalCoordinatesGenerator || sN,
        SN = TN.horizontalPoints,
        kN = TN.verticalPoints;
      if ((!SN || !SN.length) && VN()(IN)) {
        var UN = CN && CN.length,
          QN = IN({
            yAxis: pN ? hN(hN({}, pN), {}, {
              ticks: UN ? CN : pN.ticks
            }) : void 0,
            width: rN,
            height: LN,
            offset: BN
          }, !!UN || yN);
        (0, uN.e)(Array.isArray(QN), "horizontalCoordinatesGenerator should return Array but instead it returned [".concat(jN(QN), "]")), Array.isArray(QN) && (SN = QN)
      }
      if ((!kN || !kN.length) && VN()(vN)) {
        var lN = MN && MN.length,
          xN = vN({
            xAxis: DN ? hN(hN({}, DN), {}, {
              ticks: lN ? MN : DN.ticks
            }) : void 0,
            width: rN,
            height: LN,
            offset: BN
          }, !!lN || yN);
        (0, uN.e)(Array.isArray(xN), "verticalCoordinatesGenerator should return Array but instead it returned [".concat(jN(xN), "]")), Array.isArray(xN) && (kN = xN)
      }
      return tN.createElement("g", {
        className: "recharts-cartesian-grid"
      }, tN.createElement(gN, {
        fill: TN.fill,
        fillOpacity: TN.fillOpacity,
        x: TN.x,
        y: TN.y,
        width: TN.width,
        height: TN.height,
        ry: TN.ry
      }), tN.createElement(iN, XN({}, TN, {
        offset: BN,
        horizontalPoints: SN,
        xAxis: DN,
        yAxis: pN
      })), tN.createElement(wN, XN({}, TN, {
        offset: BN,
        verticalPoints: kN,
        xAxis: DN,
        yAxis: pN
      })), tN.createElement(ZN, XN({}, TN, {
        horizontalPoints: SN
      })), tN.createElement(bN, XN({}, TN, {
        verticalPoints: kN
      })))
    }
    oN.displayName = "CartesianGrid"
  },
  8658: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => YN
    });
    var tN = eN(77),
      ON = eN(8406),
      VN = eN(8416),
      uN = eN(7837),
      KN = ["offset", "layout", "width", "dataKey", "data", "dataPointFormatter", "xAxis", "yAxis"];

    function HN(NN) {
      return HN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, HN(NN)
    }

    function FN() {
      return FN = Object.assign ? Object.assign.bind() : function(NN) {
        for (var nN = 1; nN < arguments.length; nN++) {
          var eN = arguments[nN];
          for (var tN in eN) Object.prototype.hasOwnProperty.call(eN, tN) && (NN[tN] = eN[tN])
        }
        return NN
      }, FN.apply(this, arguments)
    }

    function fN(NN, nN) {
      return function(NN) {
        if (Array.isArray(NN)) return NN
      }(NN) || function(NN, nN) {
        var eN = null == NN ? null : "undefined" != typeof Symbol && NN[Symbol.iterator] || NN["@@iterator"];
        if (null != eN) {
          var tN, ON, VN, uN, KN = [],
            HN = !0,
            FN = !1;
          try {
            if (VN = (eN = eN.call(NN)).next, 0 === nN) {
              if (Object(eN) !== eN) return;
              HN = !1
            } else
              for (; !(HN = (tN = VN.call(eN)).done) && (KN.push(tN.value), KN.length !== nN); HN = !0);
          } catch (NN) {
            FN = !0, ON = NN
          } finally {
            try {
              if (!HN && null != eN.return && (uN = eN.return(), Object(uN) !== uN)) return
            } finally {
              if (FN) throw ON
            }
          }
          return KN
        }
      }(NN, nN) || function(NN, nN) {
        if (!NN) return;
        if ("string" === typeof NN) return rN(NN, nN);
        var eN = Object.prototype.toString.call(NN).slice(8, -1);
        "Object" === eN && NN.constructor && (eN = NN.constructor.name);
        if ("Map" === eN || "Set" === eN) return Array.from(NN);
        if ("Arguments" === eN || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eN)) return rN(NN, nN)
      }(NN, nN) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function rN(NN, nN) {
      (null == nN || nN > NN.length) && (nN = NN.length);
      for (var eN = 0, tN = new Array(nN); eN < nN; eN++) tN[eN] = NN[eN];
      return tN
    }

    function dN(NN, nN) {
      if (null == NN) return {};
      var eN, tN, ON = function(NN, nN) {
        if (null == NN) return {};
        var eN = {};
        for (var tN in NN)
          if (Object.prototype.hasOwnProperty.call(NN, tN)) {
            if (nN.indexOf(tN) >= 0) continue;
            eN[tN] = NN[tN]
          } return eN
      }(NN, nN);
      if (Object.getOwnPropertySymbols) {
        var VN = Object.getOwnPropertySymbols(NN);
        for (tN = 0; tN < VN.length; tN++) eN = VN[tN], nN.indexOf(eN) >= 0 || Object.prototype.propertyIsEnumerable.call(NN, eN) && (ON[eN] = NN[eN])
      }
      return ON
    }

    function LN(NN, nN) {
      for (var eN = 0; eN < nN.length; eN++) {
        var tN = nN[eN];
        tN.enumerable = tN.enumerable || !1, tN.configurable = !0, "value" in tN && (tN.writable = !0), Object.defineProperty(NN, XN(tN.key), tN)
      }
    }

    function BN(NN, nN, eN) {
      return nN = TN(nN),
        function(NN, nN) {
          if (nN && ("object" === HN(nN) || "function" === typeof nN)) return nN;
          if (void 0 !== nN) throw new TypeError("Derived constructors may only return object or undefined");
          return function(NN) {
            if (void 0 === NN) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return NN
          }(NN)
        }(NN, jN() ? Reflect.construct(nN, eN || [], TN(NN).constructor) : nN.apply(NN, eN))
    }

    function jN() {
      try {
        var NN = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (NN) {}
      return (jN = function() {
        return !!NN
      })()
    }

    function TN(NN) {
      return TN = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(NN) {
        return NN.__proto__ || Object.getPrototypeOf(NN)
      }, TN(NN)
    }

    function hN(NN, nN) {
      return hN = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(NN, nN) {
        return NN.__proto__ = nN, NN
      }, hN(NN, nN)
    }

    function RN(NN, nN, eN) {
      return (nN = XN(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }

    function XN(NN) {
      var nN = function(NN, nN) {
        if ("object" != HN(NN) || !NN) return NN;
        var eN = NN[Symbol.toPrimitive];
        if (void 0 !== eN) {
          var tN = eN.call(NN, nN || "default");
          if ("object" != HN(tN)) return tN;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === nN ? String : Number)(NN)
      }(NN, "string");
      return "symbol" == HN(nN) ? nN : nN + ""
    }
    var YN = function(NN) {
      function nN() {
        return function(NN, nN) {
          if (!(NN instanceof nN)) throw new TypeError("Cannot call a class as a function")
        }(this, nN), BN(this, nN, arguments)
      }
      return function(NN, nN) {
        if ("function" !== typeof nN && null !== nN) throw new TypeError("Super expression must either be null or a function");
        NN.prototype = Object.create(nN && nN.prototype, {
          constructor: {
            value: NN,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(NN, "prototype", {
          writable: !1
        }), nN && hN(NN, nN)
      }(nN, NN), eN = nN, (HN = [{
        key: "render",
        value: function() {
          var NN = this.props,
            nN = NN.offset,
            eN = NN.layout,
            HN = NN.width,
            rN = NN.dataKey,
            LN = NN.data,
            BN = NN.dataPointFormatter,
            jN = NN.xAxis,
            TN = NN.yAxis,
            hN = dN(NN, KN),
            RN = (0, uN.b)(hN, !1);
          "x" === this.props.direction && "number" !== jN.type && (0, ON.b)(!1);
          var XN = LN.map((function(NN) {
            var ON = BN(NN, rN),
              uN = ON.x,
              KN = ON.y,
              dN = ON.value,
              LN = ON.errorVal;
            if (!LN) return null;
            var hN, XN, YN = [];
            if (Array.isArray(LN)) {
              var gN = fN(LN, 2);
              hN = gN[0], XN = gN[1]
            } else hN = XN = LN;
            if ("vertical" === eN) {
              var JN = jN.scale,
                iN = KN + nN,
                wN = iN + HN,
                ZN = iN - HN,
                bN = JN(dN - hN),
                GN = JN(dN + XN);
              YN.push({
                x1: GN,
                y1: wN,
                x2: GN,
                y2: ZN
              }), YN.push({
                x1: bN,
                y1: iN,
                x2: GN,
                y2: iN
              }), YN.push({
                x1: bN,
                y1: wN,
                x2: bN,
                y2: ZN
              })
            } else if ("horizontal" === eN) {
              var sN = TN.scale,
                cN = uN + nN,
                oN = cN - HN,
                yN = cN + HN,
                CN = sN(dN - hN),
                MN = sN(dN + XN);
              YN.push({
                x1: oN,
                y1: MN,
                x2: yN,
                y2: MN
              }), YN.push({
                x1: cN,
                y1: CN,
                x2: cN,
                y2: MN
              }), YN.push({
                x1: oN,
                y1: CN,
                x2: yN,
                y2: CN
              })
            }
            return tN.createElement(VN.b, FN({
              className: "recharts-errorBar",
              key: "bar-".concat(YN.map((function(NN) {
                return "".concat(NN.x1, "-").concat(NN.x2, "-").concat(NN.y1, "-").concat(NN.y2)
              })))
            }, RN), YN.map((function(NN) {
              return tN.createElement("line", FN({}, NN, {
                key: "line-".concat(NN.x1, "-").concat(NN.x2, "-").concat(NN.y1, "-").concat(NN.y2)
              }))
            })))
          }));
          return tN.createElement(VN.b, {
            className: "recharts-errorBars"
          }, XN)
        }
      }]) && LN(eN.prototype, HN), rN && LN(eN, rN), Object.defineProperty(eN, "prototype", {
        writable: !1
      }), eN;
      var eN, HN, rN
    }(tN.Component);
    RN(YN, "defaultProps", {
      stroke: "black",
      strokeWidth: 1.5,
      width: 5,
      offset: 0,
      layout: "horizontal"
    }), RN(YN, "displayName", "ErrorBar")
  },
  8823: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => IN
    });
    var tN = eN(77),
      ON = eN(8572),
      VN = eN(7671),
      uN = eN.n(VN),
      KN = eN(7820),
      HN = eN.n(KN),
      FN = eN(8641),
      fN = eN.n(FN),
      rN = eN(7500),
      dN = eN(8813),
      LN = eN(8559),
      BN = eN(8416),
      jN = eN(8725),
      TN = eN(8658),
      hN = eN(7570),
      RN = eN(7837),
      XN = eN(8427),
      YN = eN(8590),
      gN = ["type", "layout", "connectNulls", "ref"],
      JN = ["key"];

    function iN(NN) {
      return iN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, iN(NN)
    }

    function wN(NN, nN) {
      if (null == NN) return {};
      var eN, tN, ON = function(NN, nN) {
        if (null == NN) return {};
        var eN = {};
        for (var tN in NN)
          if (Object.prototype.hasOwnProperty.call(NN, tN)) {
            if (nN.indexOf(tN) >= 0) continue;
            eN[tN] = NN[tN]
          } return eN
      }(NN, nN);
      if (Object.getOwnPropertySymbols) {
        var VN = Object.getOwnPropertySymbols(NN);
        for (tN = 0; tN < VN.length; tN++) eN = VN[tN], nN.indexOf(eN) >= 0 || Object.prototype.propertyIsEnumerable.call(NN, eN) && (ON[eN] = NN[eN])
      }
      return ON
    }

    function ZN() {
      return ZN = Object.assign ? Object.assign.bind() : function(NN) {
        for (var nN = 1; nN < arguments.length; nN++) {
          var eN = arguments[nN];
          for (var tN in eN) Object.prototype.hasOwnProperty.call(eN, tN) && (NN[tN] = eN[tN])
        }
        return NN
      }, ZN.apply(this, arguments)
    }

    function bN(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function GN(NN) {
      for (var nN = 1; nN < arguments.length; nN++) {
        var eN = null != arguments[nN] ? arguments[nN] : {};
        nN % 2 ? bN(Object(eN), !0).forEach((function(nN) {
          pN(NN, nN, eN[nN])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : bN(Object(eN)).forEach((function(nN) {
          Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
        }))
      }
      return NN
    }

    function sN(NN) {
      return function(NN) {
        if (Array.isArray(NN)) return cN(NN)
      }(NN) || function(NN) {
        if ("undefined" !== typeof Symbol && null != NN[Symbol.iterator] || null != NN["@@iterator"]) return Array.from(NN)
      }(NN) || function(NN, nN) {
        if (!NN) return;
        if ("string" === typeof NN) return cN(NN, nN);
        var eN = Object.prototype.toString.call(NN).slice(8, -1);
        "Object" === eN && NN.constructor && (eN = NN.constructor.name);
        if ("Map" === eN || "Set" === eN) return Array.from(NN);
        if ("Arguments" === eN || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eN)) return cN(NN, nN)
      }(NN) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function cN(NN, nN) {
      (null == nN || nN > NN.length) && (nN = NN.length);
      for (var eN = 0, tN = new Array(nN); eN < nN; eN++) tN[eN] = NN[eN];
      return tN
    }

    function oN(NN, nN) {
      for (var eN = 0; eN < nN.length; eN++) {
        var tN = nN[eN];
        tN.enumerable = tN.enumerable || !1, tN.configurable = !0, "value" in tN && (tN.writable = !0), Object.defineProperty(NN, vN(tN.key), tN)
      }
    }

    function yN(NN, nN, eN) {
      return nN = MN(nN),
        function(NN, nN) {
          if (nN && ("object" === iN(nN) || "function" === typeof nN)) return nN;
          if (void 0 !== nN) throw new TypeError("Derived constructors may only return object or undefined");
          return function(NN) {
            if (void 0 === NN) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return NN
          }(NN)
        }(NN, CN() ? Reflect.construct(nN, eN || [], MN(NN).constructor) : nN.apply(NN, eN))
    }

    function CN() {
      try {
        var NN = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (NN) {}
      return (CN = function() {
        return !!NN
      })()
    }

    function MN(NN) {
      return MN = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(NN) {
        return NN.__proto__ || Object.getPrototypeOf(NN)
      }, MN(NN)
    }

    function DN(NN, nN) {
      return DN = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(NN, nN) {
        return NN.__proto__ = nN, NN
      }, DN(NN, nN)
    }

    function pN(NN, nN, eN) {
      return (nN = vN(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }

    function vN(NN) {
      var nN = function(NN, nN) {
        if ("object" != iN(NN) || !NN) return NN;
        var eN = NN[Symbol.toPrimitive];
        if (void 0 !== eN) {
          var tN = eN.call(NN, nN || "default");
          if ("object" != iN(tN)) return tN;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === nN ? String : Number)(NN)
      }(NN, "string");
      return "symbol" == iN(nN) ? nN : nN + ""
    }
    var IN = function(NN) {
      function nN() {
        var NN;
        ! function(NN, nN) {
          if (!(NN instanceof nN)) throw new TypeError("Cannot call a class as a function")
        }(this, nN);
        for (var eN = arguments.length, tN = new Array(eN), ON = 0; ON < eN; ON++) tN[ON] = arguments[ON];
        return pN(NN = yN(this, nN, [].concat(tN)), "state", {
          isAnimationFinished: !0,
          totalLength: 0
        }), pN(NN, "generateSimpleStrokeDasharray", (function(NN, nN) {
          return "".concat(nN, "px ").concat(NN - nN, "px")
        })), pN(NN, "getStrokeDasharray", (function(eN, tN, ON) {
          var VN = ON.reduce((function(NN, nN) {
            return NN + nN
          }));
          if (!VN) return NN.generateSimpleStrokeDasharray(tN, eN);
          for (var uN = Math.floor(eN / VN), KN = eN % VN, HN = tN - eN, FN = [], fN = 0, rN = 0; fN < ON.length; rN += ON[fN], ++fN)
            if (rN + ON[fN] > KN) {
              FN = [].concat(sN(ON.slice(0, fN)), [KN - rN]);
              break
            } var dN = FN.length % 2 === 0 ? [0, HN] : [HN];
          return [].concat(sN(nN.repeat(ON, uN)), sN(FN), dN).map((function(NN) {
            return "".concat(NN, "px")
          })).join(", ")
        })), pN(NN, "id", (0, hN.K)("recharts-line-")), pN(NN, "pathRef", (function(nN) {
          NN.mainCurve = nN
        })), pN(NN, "handleAnimationEnd", (function() {
          NN.setState({
            isAnimationFinished: !0
          }), NN.props.onAnimationEnd && NN.props.onAnimationEnd()
        })), pN(NN, "handleAnimationStart", (function() {
          NN.setState({
            isAnimationFinished: !1
          }), NN.props.onAnimationStart && NN.props.onAnimationStart()
        })), NN
      }
      return function(NN, nN) {
        if ("function" !== typeof nN && null !== nN) throw new TypeError("Super expression must either be null or a function");
        NN.prototype = Object.create(nN && nN.prototype, {
          constructor: {
            value: NN,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(NN, "prototype", {
          writable: !1
        }), nN && DN(NN, nN)
      }(nN, NN), eN = nN, VN = [{
        key: "componentDidMount",
        value: function() {
          if (this.props.isAnimationActive) {
            var NN = this.getTotalLength();
            this.setState({
              totalLength: NN
            })
          }
        }
      }, {
        key: "componentDidUpdate",
        value: function() {
          if (this.props.isAnimationActive) {
            var NN = this.getTotalLength();
            NN !== this.state.totalLength && this.setState({
              totalLength: NN
            })
          }
        }
      }, {
        key: "getTotalLength",
        value: function() {
          var NN = this.mainCurve;
          try {
            return NN && NN.getTotalLength && NN.getTotalLength() || 0
          } catch (nN) {
            return 0
          }
        }
      }, {
        key: "renderErrorBar",
        value: function(NN, nN) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var eN = this.props,
            ON = eN.points,
            VN = eN.xAxis,
            uN = eN.yAxis,
            KN = eN.layout,
            HN = eN.children,
            FN = (0, RN.f)(HN, TN.c);
          if (!FN) return null;
          var fN = function(NN, nN) {
              return {
                x: NN.x,
                y: NN.y,
                value: NN.value,
                errorVal: (0, YN.Y)(NN.payload, nN)
              }
            },
            rN = {
              clipPath: NN ? "url(#clipPath-".concat(nN, ")") : null
            };
          return tN.createElement(BN.b, rN, FN.map((function(NN) {
            return tN.cloneElement(NN, {
              key: "bar-".concat(NN.props.dataKey),
              data: ON,
              xAxis: VN,
              yAxis: uN,
              layout: KN,
              dataPointFormatter: fN
            })
          })))
        }
      }, {
        key: "renderDots",
        value: function(NN, eN, ON) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var VN = this.props,
            uN = VN.dot,
            KN = VN.points,
            HN = VN.dataKey,
            FN = (0, RN.b)(this.props, !1),
            fN = (0, RN.b)(uN, !0),
            rN = KN.map((function(NN, eN) {
              var tN = GN(GN(GN({
                key: "dot-".concat(eN),
                r: 3
              }, FN), fN), {}, {
                index: eN,
                cx: NN.x,
                cy: NN.y,
                value: NN.value,
                dataKey: HN,
                payload: NN.payload,
                points: KN
              });
              return nN.renderDotItem(uN, tN)
            })),
            dN = {
              clipPath: NN ? "url(#clipPath-".concat(eN ? "" : "dots-").concat(ON, ")") : null
            };
          return tN.createElement(BN.b, ZN({
            className: "recharts-line-dots",
            key: "dots"
          }, dN), rN)
        }
      }, {
        key: "renderCurveStatically",
        value: function(NN, nN, eN, ON) {
          var VN = this.props,
            uN = VN.type,
            KN = VN.layout,
            HN = VN.connectNulls,
            FN = (VN.ref, wN(VN, gN)),
            fN = GN(GN(GN({}, (0, RN.b)(FN, !0)), {}, {
              fill: "none",
              className: "recharts-line-curve",
              clipPath: nN ? "url(#clipPath-".concat(eN, ")") : null,
              points: NN
            }, ON), {}, {
              type: uN,
              layout: KN,
              connectNulls: HN
            });
          return tN.createElement(dN.c, ZN({}, fN, {
            pathRef: this.pathRef
          }))
        }
      }, {
        key: "renderCurveWithAnimation",
        value: function(NN, nN) {
          var eN = this,
            VN = this.props,
            uN = VN.points,
            KN = VN.strokeDasharray,
            HN = VN.isAnimationActive,
            FN = VN.animationBegin,
            fN = VN.animationDuration,
            rN = VN.animationEasing,
            dN = VN.animationId,
            LN = VN.animateNewValues,
            BN = VN.width,
            jN = VN.height,
            TN = this.state,
            RN = TN.prevPoints,
            XN = TN.totalLength;
          return tN.createElement(ON.c, {
            cr: FN,
            duration: fN,
            isActive: HN,
            easing: rN,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "line-".concat(dN),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(tN) {
            var ON = tN.t;
            if (RN) {
              var VN = RN.length / uN.length,
                HN = uN.map((function(NN, nN) {
                  var eN = Math.floor(nN * VN);
                  if (RN[eN]) {
                    var tN = RN[eN],
                      uN = (0, hN.r)(tN.x, NN.x),
                      KN = (0, hN.r)(tN.y, NN.y);
                    return GN(GN({}, NN), {}, {
                      x: uN(ON),
                      y: KN(ON)
                    })
                  }
                  if (LN) {
                    var HN = (0, hN.r)(2 * BN, NN.x),
                      FN = (0, hN.r)(jN / 2, NN.y);
                    return GN(GN({}, NN), {}, {
                      x: HN(ON),
                      y: FN(ON)
                    })
                  }
                  return GN(GN({}, NN), {}, {
                    x: NN.x,
                    y: NN.y
                  })
                }));
              return eN.renderCurveStatically(HN, NN, nN)
            }
            var FN, fN = (0, hN.r)(0, XN)(ON);
            if (KN) {
              var rN = "".concat(KN).split(/[,\s]+/gim).map((function(NN) {
                return parseFloat(NN)
              }));
              FN = eN.getStrokeDasharray(fN, XN, rN)
            } else FN = eN.generateSimpleStrokeDasharray(XN, fN);
            return eN.renderCurveStatically(uN, NN, nN, {
              strokeDasharray: FN
            })
          }))
        }
      }, {
        key: "renderCurve",
        value: function(NN, nN) {
          var eN = this.props,
            tN = eN.points,
            ON = eN.isAnimationActive,
            VN = this.state,
            uN = VN.prevPoints,
            KN = VN.totalLength;
          return ON && tN && tN.length && (!uN && KN > 0 || !fN()(uN, tN)) ? this.renderCurveWithAnimation(NN, nN) : this.renderCurveStatically(tN, NN, nN)
        }
      }, {
        key: "render",
        value: function() {
          var NN, nN = this.props,
            eN = nN.hide,
            ON = nN.dot,
            VN = nN.points,
            uN = nN.className,
            KN = nN.xAxis,
            FN = nN.yAxis,
            fN = nN.top,
            dN = nN.left,
            LN = nN.width,
            TN = nN.height,
            hN = nN.isAnimationActive,
            XN = nN.id;
          if (eN || !VN || !VN.length) return null;
          var YN = this.state.isAnimationFinished,
            gN = 1 === VN.length,
            JN = (0, rN.c)("recharts-line", uN),
            iN = KN && KN.allowDataOverflow,
            wN = FN && FN.allowDataOverflow,
            ZN = iN || wN,
            bN = HN()(XN) ? this.id : XN,
            GN = null !== (NN = (0, RN.b)(ON, !1)) && void 0 !== NN ? NN : {
              r: 3,
              strokeWidth: 2
            },
            sN = GN.r,
            cN = void 0 === sN ? 3 : sN,
            oN = GN.strokeWidth,
            yN = void 0 === oN ? 2 : oN,
            CN = ((0, RN.m)(ON) ? ON : {}).clipDot,
            MN = void 0 === CN || CN,
            DN = 2 * cN + yN;
          return tN.createElement(BN.b, {
            className: JN
          }, iN || wN ? tN.createElement("defs", null, tN.createElement("clipPath", {
            id: "clipPath-".concat(bN)
          }, tN.createElement("rect", {
            x: iN ? dN : dN - LN / 2,
            y: wN ? fN : fN - TN / 2,
            width: iN ? LN : 2 * LN,
            height: wN ? TN : 2 * TN
          })), !MN && tN.createElement("clipPath", {
            id: "clipPath-dots-".concat(bN)
          }, tN.createElement("rect", {
            x: dN - DN / 2,
            y: fN - DN / 2,
            width: LN + DN,
            height: TN + DN
          }))) : null, !gN && this.renderCurve(ZN, bN), this.renderErrorBar(ZN, bN), (gN || ON) && this.renderDots(ZN, MN, bN), (!hN || YN) && jN.c.renderCallByParent(this.props, VN))
        }
      }], KN = [{
        key: "getDerivedStateFromProps",
        value: function(NN, nN) {
          return NN.animationId !== nN.prevAnimationId ? {
            prevAnimationId: NN.animationId,
            curPoints: NN.points,
            prevPoints: nN.curPoints
          } : NN.points !== nN.curPoints ? {
            curPoints: NN.points
          } : null
        }
      }, {
        key: "repeat",
        value: function(NN, nN) {
          for (var eN = NN.length % 2 !== 0 ? [].concat(sN(NN), [0]) : NN, tN = [], ON = 0; ON < nN; ++ON) tN = [].concat(sN(tN), sN(eN));
          return tN
        }
      }, {
        key: "renderDotItem",
        value: function(NN, nN) {
          var eN;
          if (tN.isValidElement(NN)) eN = tN.cloneElement(NN, nN);
          else if (uN()(NN)) eN = NN(nN);
          else {
            var ON = nN.key,
              VN = wN(nN, JN),
              KN = (0, rN.c)("recharts-line-dot", "boolean" !== typeof NN ? NN.className : "");
            eN = tN.createElement(LN.e, ZN({
              key: ON
            }, VN, {
              className: KN
            }))
          }
          return eN
        }
      }], VN && oN(eN.prototype, VN), KN && oN(eN, KN), Object.defineProperty(eN, "prototype", {
        writable: !1
      }), eN;
      var eN, VN, KN
    }(tN.PureComponent);
    pN(IN, "displayName", "Line"), pN(IN, "defaultProps", {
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
      isAnimationActive: !XN.b.isSsr,
      animateNewValues: !0,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease",
      hide: !1,
      label: !1
    }), pN(IN, "getComposedData", (function(NN) {
      var nN = NN.props,
        eN = NN.xAxis,
        tN = NN.yAxis,
        ON = NN.xAxisTicks,
        VN = NN.yAxisTicks,
        uN = NN.dataKey,
        KN = NN.bandSize,
        FN = NN.displayedData,
        fN = NN.offset,
        rN = nN.layout;
      return GN({
        points: FN.map((function(NN, nN) {
          var FN = (0, YN.Y)(NN, uN);
          return "horizontal" === rN ? {
            x: (0, YN.B)({
              axis: eN,
              ticks: ON,
              bandSize: KN,
              entry: NN,
              index: nN
            }),
            y: HN()(FN) ? null : tN.scale(FN),
            value: FN,
            payload: NN
          } : {
            x: HN()(FN) ? null : eN.scale(FN),
            y: (0, YN.B)({
              axis: tN,
              ticks: VN,
              bandSize: KN,
              entry: NN,
              index: nN
            }),
            value: FN,
            payload: NN
          }
        })),
        layout: rN
      }, fN)
    }))
  },
  8763: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => yN
    });
    var tN = eN(77),
      ON = eN(7671),
      VN = eN.n(ON),
      uN = eN(8771),
      KN = eN.n(uN),
      HN = eN(7500),
      FN = eN(8416),
      fN = eN(8670),
      rN = eN(8683),
      dN = eN(7570),
      LN = eN(8687),
      BN = eN(7828),
      jN = eN(7837),
      TN = eN(8782);

    function hN(NN) {
      return hN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, hN(NN)
    }

    function RN(NN, nN) {
      for (var eN = 0; eN < nN.length; eN++) {
        var tN = nN[eN];
        tN.enumerable = tN.enumerable || !1, tN.configurable = !0, "value" in tN && (tN.writable = !0), Object.defineProperty(NN, bN(tN.key), tN)
      }
    }

    function XN(NN, nN, eN) {
      return nN = gN(nN),
        function(NN, nN) {
          if (nN && ("object" === hN(nN) || "function" === typeof nN)) return nN;
          if (void 0 !== nN) throw new TypeError("Derived constructors may only return object or undefined");
          return function(NN) {
            if (void 0 === NN) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return NN
          }(NN)
        }(NN, YN() ? Reflect.construct(nN, eN || [], gN(NN).constructor) : nN.apply(NN, eN))
    }

    function YN() {
      try {
        var NN = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (NN) {}
      return (YN = function() {
        return !!NN
      })()
    }

    function gN(NN) {
      return gN = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(NN) {
        return NN.__proto__ || Object.getPrototypeOf(NN)
      }, gN(NN)
    }

    function JN(NN, nN) {
      return JN = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(NN, nN) {
        return NN.__proto__ = nN, NN
      }, JN(NN, nN)
    }

    function iN(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function wN(NN) {
      for (var nN = 1; nN < arguments.length; nN++) {
        var eN = null != arguments[nN] ? arguments[nN] : {};
        nN % 2 ? iN(Object(eN), !0).forEach((function(nN) {
          ZN(NN, nN, eN[nN])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : iN(Object(eN)).forEach((function(nN) {
          Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
        }))
      }
      return NN
    }

    function ZN(NN, nN, eN) {
      return (nN = bN(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }

    function bN(NN) {
      var nN = function(NN, nN) {
        if ("object" != hN(NN) || !NN) return NN;
        var eN = NN[Symbol.toPrimitive];
        if (void 0 !== eN) {
          var tN = eN.call(NN, nN || "default");
          if ("object" != hN(tN)) return tN;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === nN ? String : Number)(NN)
      }(NN, "string");
      return "symbol" == hN(nN) ? nN : nN + ""
    }

    function GN(NN, nN) {
      return function(NN) {
        if (Array.isArray(NN)) return NN
      }(NN) || function(NN, nN) {
        var eN = null == NN ? null : "undefined" != typeof Symbol && NN[Symbol.iterator] || NN["@@iterator"];
        if (null != eN) {
          var tN, ON, VN, uN, KN = [],
            HN = !0,
            FN = !1;
          try {
            if (VN = (eN = eN.call(NN)).next, 0 === nN) {
              if (Object(eN) !== eN) return;
              HN = !1
            } else
              for (; !(HN = (tN = VN.call(eN)).done) && (KN.push(tN.value), KN.length !== nN); HN = !0);
          } catch (NN) {
            FN = !0, ON = NN
          } finally {
            try {
              if (!HN && null != eN.return && (uN = eN.return(), Object(uN) !== uN)) return
            } finally {
              if (FN) throw ON
            }
          }
          return KN
        }
      }(NN, nN) || function(NN, nN) {
        if (!NN) return;
        if ("string" === typeof NN) return sN(NN, nN);
        var eN = Object.prototype.toString.call(NN).slice(8, -1);
        "Object" === eN && NN.constructor && (eN = NN.constructor.name);
        if ("Map" === eN || "Set" === eN) return Array.from(NN);
        if ("Arguments" === eN || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eN)) return sN(NN, nN)
      }(NN, nN) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function sN(NN, nN) {
      (null == nN || nN > NN.length) && (nN = NN.length);
      for (var eN = 0, tN = new Array(nN); eN < nN; eN++) tN[eN] = NN[eN];
      return tN
    }

    function cN() {
      return cN = Object.assign ? Object.assign.bind() : function(NN) {
        for (var nN = 1; nN < arguments.length; nN++) {
          var eN = arguments[nN];
          for (var tN in eN) Object.prototype.hasOwnProperty.call(eN, tN) && (NN[tN] = eN[tN])
        }
        return NN
      }, cN.apply(this, arguments)
    }

    function oN(NN) {
      var nN = NN.x,
        eN = NN.y,
        ON = NN.segment,
        uN = NN.xAxisId,
        hN = NN.yAxisId,
        RN = NN.shape,
        XN = NN.className,
        YN = NN.alwaysShow,
        gN = (0, TN.s)(),
        JN = (0, TN.C)(uN),
        iN = (0, TN.G)(hN),
        ZN = (0, TN.z)();
      if (!gN || !ZN) return null;
      (0, BN.e)(void 0 === YN, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
      var bN = function(NN, nN, eN, tN, ON, VN, uN, HN, FN) {
        var fN = ON.x,
          dN = ON.y,
          LN = ON.width,
          BN = ON.height;
        if (eN) {
          var jN = FN.y,
            TN = NN.y.apply(jN, {
              position: VN
            });
          if ((0, rN.c)(FN, "discard") && !NN.y.isInRange(TN)) return null;
          var hN = [{
            x: fN + LN,
            y: TN
          }, {
            x: fN,
            y: TN
          }];
          return "left" === HN ? hN.reverse() : hN
        }
        if (nN) {
          var RN = FN.x,
            XN = NN.x.apply(RN, {
              position: VN
            });
          if ((0, rN.c)(FN, "discard") && !NN.x.isInRange(XN)) return null;
          var YN = [{
            x: XN,
            y: dN + BN
          }, {
            x: XN,
            y: dN
          }];
          return "top" === uN ? YN.reverse() : YN
        }
        if (tN) {
          var gN = FN.segment.map((function(nN) {
            return NN.apply(nN, {
              position: VN
            })
          }));
          return (0, rN.c)(FN, "discard") && KN()(gN, (function(nN) {
            return !NN.isInRange(nN)
          })) ? null : gN
        }
        return null
      }((0, LN.c)({
        x: JN.scale,
        y: iN.scale
      }), (0, dN.y)(nN), (0, dN.y)(eN), ON && 2 === ON.length, ZN, NN.position, JN.orientation, iN.orientation, NN);
      if (!bN) return null;
      var sN = GN(bN, 2),
        oN = sN[0],
        yN = oN.x,
        CN = oN.y,
        MN = sN[1],
        DN = MN.x,
        pN = MN.y,
        vN = wN(wN({
          clipPath: (0, rN.c)(NN, "hidden") ? "url(#".concat(gN, ")") : void 0
        }, (0, jN.b)(NN, !0)), {}, {
          x1: yN,
          y1: CN,
          x2: DN,
          y2: pN
        });
      return tN.createElement(FN.b, {
        className: (0, HN.c)("recharts-reference-line", XN)
      }, function(NN, nN) {
        return tN.isValidElement(NN) ? tN.cloneElement(NN, nN) : VN()(NN) ? NN(nN) : tN.createElement("line", cN({}, nN, {
          className: "recharts-reference-line-line"
        }))
      }(RN, vN), fN.d.renderCallByParent(NN, (0, LN.j)({
        x1: yN,
        y1: CN,
        x2: DN,
        y2: pN
      })))
    }
    var yN = function(NN) {
      function nN() {
        return function(NN, nN) {
          if (!(NN instanceof nN)) throw new TypeError("Cannot call a class as a function")
        }(this, nN), XN(this, nN, arguments)
      }
      return function(NN, nN) {
        if ("function" !== typeof nN && null !== nN) throw new TypeError("Super expression must either be null or a function");
        NN.prototype = Object.create(nN && nN.prototype, {
          constructor: {
            value: NN,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(NN, "prototype", {
          writable: !1
        }), nN && JN(NN, nN)
      }(nN, NN), eN = nN, (ON = [{
        key: "render",
        value: function() {
          return tN.createElement(oN, this.props)
        }
      }]) && RN(eN.prototype, ON), VN && RN(eN, VN), Object.defineProperty(eN, "prototype", {
        writable: !1
      }), eN;
      var eN, ON, VN
    }(tN.Component);
    ZN(yN, "displayName", "ReferenceLine"), ZN(yN, "defaultProps", {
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
  8832: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => RN
    });
    var tN = eN(77),
      ON = eN(7500),
      VN = eN(8782),
      uN = eN(8835),
      KN = eN(8590);

    function HN(NN) {
      return HN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, HN(NN)
    }

    function FN(NN, nN) {
      for (var eN = 0; eN < nN.length; eN++) {
        var tN = nN[eN];
        tN.enumerable = tN.enumerable || !1, tN.configurable = !0, "value" in tN && (tN.writable = !0), Object.defineProperty(NN, jN(tN.key), tN)
      }
    }

    function fN(NN, nN, eN) {
      return nN = dN(nN),
        function(NN, nN) {
          if (nN && ("object" === HN(nN) || "function" === typeof nN)) return nN;
          if (void 0 !== nN) throw new TypeError("Derived constructors may only return object or undefined");
          return function(NN) {
            if (void 0 === NN) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return NN
          }(NN)
        }(NN, rN() ? Reflect.construct(nN, eN || [], dN(NN).constructor) : nN.apply(NN, eN))
    }

    function rN() {
      try {
        var NN = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (NN) {}
      return (rN = function() {
        return !!NN
      })()
    }

    function dN(NN) {
      return dN = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(NN) {
        return NN.__proto__ || Object.getPrototypeOf(NN)
      }, dN(NN)
    }

    function LN(NN, nN) {
      return LN = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(NN, nN) {
        return NN.__proto__ = nN, NN
      }, LN(NN, nN)
    }

    function BN(NN, nN, eN) {
      return (nN = jN(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }

    function jN(NN) {
      var nN = function(NN, nN) {
        if ("object" != HN(NN) || !NN) return NN;
        var eN = NN[Symbol.toPrimitive];
        if (void 0 !== eN) {
          var tN = eN.call(NN, nN || "default");
          if ("object" != HN(tN)) return tN;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === nN ? String : Number)(NN)
      }(NN, "string");
      return "symbol" == HN(nN) ? nN : nN + ""
    }

    function TN() {
      return TN = Object.assign ? Object.assign.bind() : function(NN) {
        for (var nN = 1; nN < arguments.length; nN++) {
          var eN = arguments[nN];
          for (var tN in eN) Object.prototype.hasOwnProperty.call(eN, tN) && (NN[tN] = eN[tN])
        }
        return NN
      }, TN.apply(this, arguments)
    }

    function hN(NN) {
      var nN = NN.xAxisId,
        eN = (0, VN.o)(),
        HN = (0, VN.k)(),
        FN = (0, VN.C)(nN);
      return null == FN ? null : tN.createElement(uN.e, TN({}, FN, {
        className: (0, ON.c)("recharts-".concat(FN.axisType, " ").concat(FN.axisType), FN.className),
        viewBox: {
          x: 0,
          y: 0,
          width: eN,
          height: HN
        },
        ticksGenerator: function(NN) {
          return (0, KN.S)(NN, !0)
        }
      }))
    }
    var RN = function(NN) {
      function nN() {
        return function(NN, nN) {
          if (!(NN instanceof nN)) throw new TypeError("Cannot call a class as a function")
        }(this, nN), fN(this, nN, arguments)
      }
      return function(NN, nN) {
        if ("function" !== typeof nN && null !== nN) throw new TypeError("Super expression must either be null or a function");
        NN.prototype = Object.create(nN && nN.prototype, {
          constructor: {
            value: NN,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(NN, "prototype", {
          writable: !1
        }), nN && LN(NN, nN)
      }(nN, NN), eN = nN, (ON = [{
        key: "render",
        value: function() {
          return tN.createElement(hN, this.props)
        }
      }]) && FN(eN.prototype, ON), VN && FN(eN, VN), Object.defineProperty(eN, "prototype", {
        writable: !1
      }), eN;
      var eN, ON, VN
    }(tN.Component);
    BN(RN, "displayName", "XAxis"), BN(RN, "defaultProps", {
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
  8849: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => RN
    });
    var tN = eN(77),
      ON = eN(7500),
      VN = eN(8782),
      uN = eN(8835),
      KN = eN(8590);

    function HN(NN) {
      return HN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, HN(NN)
    }

    function FN(NN, nN) {
      for (var eN = 0; eN < nN.length; eN++) {
        var tN = nN[eN];
        tN.enumerable = tN.enumerable || !1, tN.configurable = !0, "value" in tN && (tN.writable = !0), Object.defineProperty(NN, jN(tN.key), tN)
      }
    }

    function fN(NN, nN, eN) {
      return nN = dN(nN),
        function(NN, nN) {
          if (nN && ("object" === HN(nN) || "function" === typeof nN)) return nN;
          if (void 0 !== nN) throw new TypeError("Derived constructors may only return object or undefined");
          return function(NN) {
            if (void 0 === NN) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return NN
          }(NN)
        }(NN, rN() ? Reflect.construct(nN, eN || [], dN(NN).constructor) : nN.apply(NN, eN))
    }

    function rN() {
      try {
        var NN = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (NN) {}
      return (rN = function() {
        return !!NN
      })()
    }

    function dN(NN) {
      return dN = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(NN) {
        return NN.__proto__ || Object.getPrototypeOf(NN)
      }, dN(NN)
    }

    function LN(NN, nN) {
      return LN = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(NN, nN) {
        return NN.__proto__ = nN, NN
      }, LN(NN, nN)
    }

    function BN(NN, nN, eN) {
      return (nN = jN(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }

    function jN(NN) {
      var nN = function(NN, nN) {
        if ("object" != HN(NN) || !NN) return NN;
        var eN = NN[Symbol.toPrimitive];
        if (void 0 !== eN) {
          var tN = eN.call(NN, nN || "default");
          if ("object" != HN(tN)) return tN;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === nN ? String : Number)(NN)
      }(NN, "string");
      return "symbol" == HN(nN) ? nN : nN + ""
    }

    function TN() {
      return TN = Object.assign ? Object.assign.bind() : function(NN) {
        for (var nN = 1; nN < arguments.length; nN++) {
          var eN = arguments[nN];
          for (var tN in eN) Object.prototype.hasOwnProperty.call(eN, tN) && (NN[tN] = eN[tN])
        }
        return NN
      }, TN.apply(this, arguments)
    }
    var hN = function(NN) {
        var nN = NN.yAxisId,
          eN = (0, VN.o)(),
          HN = (0, VN.k)(),
          FN = (0, VN.G)(nN);
        return null == FN ? null : tN.createElement(uN.e, TN({}, FN, {
          className: (0, ON.c)("recharts-".concat(FN.axisType, " ").concat(FN.axisType), FN.className),
          viewBox: {
            x: 0,
            y: 0,
            width: eN,
            height: HN
          },
          ticksGenerator: function(NN) {
            return (0, KN.S)(NN, !0)
          }
        }))
      },
      RN = function(NN) {
        function nN() {
          return function(NN, nN) {
            if (!(NN instanceof nN)) throw new TypeError("Cannot call a class as a function")
          }(this, nN), fN(this, nN, arguments)
        }
        return function(NN, nN) {
          if ("function" !== typeof nN && null !== nN) throw new TypeError("Super expression must either be null or a function");
          NN.prototype = Object.create(nN && nN.prototype, {
            constructor: {
              value: NN,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(NN, "prototype", {
            writable: !1
          }), nN && LN(NN, nN)
        }(nN, NN), eN = nN, (ON = [{
          key: "render",
          value: function() {
            return tN.createElement(hN, this.props)
          }
        }]) && FN(eN.prototype, ON), VN && FN(eN, VN), Object.defineProperty(eN, "prototype", {
          writable: !1
        }), eN;
        var eN, ON, VN
      }(tN.Component);
    BN(RN, "displayName", "YAxis"), BN(RN, "defaultProps", {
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
  8844: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => jN
    });
    var tN = eN(7671),
      ON = eN.n(tN),
      VN = eN(7570),
      uN = eN(8587),
      KN = eN(8427),
      HN = eN(8687);

    function FN(NN, nN, eN) {
      if (nN < 1) return [];
      if (1 === nN && void 0 === eN) return NN;
      for (var tN = [], ON = 0; ON < NN.length; ON += nN) {
        if (void 0 !== eN && !0 !== eN(NN[ON])) return;
        tN.push(NN[ON])
      }
      return tN
    }

    function fN(NN, nN, eN, tN, ON) {
      if (NN * nN < NN * tN || NN * nN > NN * ON) return !1;
      var VN = eN();
      return NN * (nN - NN * VN / 2 - tN) >= 0 && NN * (nN + NN * VN / 2 - ON) <= 0
    }

    function rN(NN) {
      return rN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, rN(NN)
    }

    function dN(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function LN(NN) {
      for (var nN = 1; nN < arguments.length; nN++) {
        var eN = null != arguments[nN] ? arguments[nN] : {};
        nN % 2 ? dN(Object(eN), !0).forEach((function(nN) {
          BN(NN, nN, eN[nN])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : dN(Object(eN)).forEach((function(nN) {
          Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
        }))
      }
      return NN
    }

    function BN(NN, nN, eN) {
      return (nN = function(NN) {
        var nN = function(NN, nN) {
          if ("object" != rN(NN) || !NN) return NN;
          var eN = NN[Symbol.toPrimitive];
          if (void 0 !== eN) {
            var tN = eN.call(NN, nN || "default");
            if ("object" != rN(tN)) return tN;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === nN ? String : Number)(NN)
        }(NN, "string");
        return "symbol" == rN(nN) ? nN : nN + ""
      }(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }

    function jN(NN, nN, eN) {
      var tN = NN.kr,
        rN = NN.ticks,
        dN = NN.viewBox,
        BN = NN.minTickGap,
        jN = NN.orientation,
        TN = NN.interval,
        hN = NN.tickFormatter,
        RN = NN.unit,
        XN = NN.angle;
      if (!rN || !rN.length || !tN) return [];
      if ((0, VN.C)(TN) || KN.b.isSsr) return function(NN, nN) {
        return FN(NN, nN + 1)
      }(rN, "number" === typeof TN && (0, VN.C)(TN) ? TN : 0);
      var YN = [],
        gN = "top" === jN || "bottom" === jN ? "width" : "height",
        JN = RN && "width" === gN ? (0, uN.h)(RN, {
          fontSize: nN,
          letterSpacing: eN
        }) : {
          width: 0,
          height: 0
        },
        iN = function(NN, tN) {
          var VN = ON()(hN) ? hN(NN.value, tN) : NN.value;
          return "width" === gN ? function(NN, nN, eN) {
            var tN = {
              width: NN.width + nN.width,
              height: NN.height + nN.height
            };
            return (0, HN.i)(tN, eN)
          }((0, uN.h)(VN, {
            fontSize: nN,
            letterSpacing: eN
          }), JN, XN) : (0, uN.h)(VN, {
            fontSize: nN,
            letterSpacing: eN
          })[gN]
        },
        wN = rN.length >= 2 ? (0, VN.I)(rN[1].coordinate - rN[0].coordinate) : 1,
        ZN = function(NN, nN, eN) {
          var tN = "width" === eN,
            ON = NN.x,
            VN = NN.y,
            uN = NN.width,
            KN = NN.height;
          return 1 === nN ? {
            start: tN ? ON : VN,
            end: tN ? ON + uN : VN + KN
          } : {
            start: tN ? ON + uN : VN + KN,
            end: tN ? ON : VN
          }
        }(dN, wN, gN);
      return "equidistantPreserveStart" === TN ? function(NN, nN, eN, tN, ON) {
        for (var VN, uN = (tN || []).slice(), KN = nN.start, HN = nN.end, rN = 0, dN = 1, LN = KN, BN = function() {
            var nN = null === tN || void 0 === tN ? void 0 : tN[rN];
            if (void 0 === nN) return {
              v: FN(tN, dN)
            };
            var VN, uN = rN,
              BN = function() {
                return void 0 === VN && (VN = eN(nN, uN)), VN
              },
              jN = nN.coordinate,
              TN = 0 === rN || fN(NN, jN, BN, LN, HN);
            TN || (rN = 0, LN = KN, dN += 1), TN && (LN = jN + NN * (BN() / 2 + ON), rN += dN)
          }; dN <= uN.length;)
          if (VN = BN()) return VN.v;
        return []
      }(wN, ZN, iN, rN, BN) : (YN = "preserveStart" === TN || "preserveStartEnd" === TN ? function(NN, nN, eN, tN, ON, VN) {
        var uN = (tN || []).slice(),
          KN = uN.length,
          HN = nN.start,
          FN = nN.end;
        if (VN) {
          var rN = tN[KN - 1],
            dN = eN(rN, KN - 1),
            BN = NN * (rN.coordinate + NN * dN / 2 - FN);
          uN[KN - 1] = rN = LN(LN({}, rN), {}, {
            tickCoord: BN > 0 ? rN.coordinate - BN * NN : rN.coordinate
          }), fN(NN, rN.tickCoord, (function() {
            return dN
          }), HN, FN) && (FN = rN.tickCoord - NN * (dN / 2 + ON), uN[KN - 1] = LN(LN({}, rN), {}, {
            isShow: !0
          }))
        }
        for (var jN = VN ? KN - 1 : KN, TN = function(nN) {
            var tN, VN = uN[nN],
              KN = function() {
                return void 0 === tN && (tN = eN(VN, nN)), tN
              };
            if (0 === nN) {
              var rN = NN * (VN.coordinate - NN * KN() / 2 - HN);
              uN[nN] = VN = LN(LN({}, VN), {}, {
                tickCoord: rN < 0 ? VN.coordinate - rN * NN : VN.coordinate
              })
            } else uN[nN] = VN = LN(LN({}, VN), {}, {
              tickCoord: VN.coordinate
            });
            fN(NN, VN.tickCoord, KN, HN, FN) && (HN = VN.tickCoord + NN * (KN() / 2 + ON), uN[nN] = LN(LN({}, VN), {}, {
              isShow: !0
            }))
          }, hN = 0; hN < jN; hN++) TN(hN);
        return uN
      }(wN, ZN, iN, rN, BN, "preserveStartEnd" === TN) : function(NN, nN, eN, tN, ON) {
        for (var VN = (tN || []).slice(), uN = VN.length, KN = nN.start, HN = nN.end, FN = function(nN) {
            var tN, FN = VN[nN],
              rN = function() {
                return void 0 === tN && (tN = eN(FN, nN)), tN
              };
            if (nN === uN - 1) {
              var dN = NN * (FN.coordinate + NN * rN() / 2 - HN);
              VN[nN] = FN = LN(LN({}, FN), {}, {
                tickCoord: dN > 0 ? FN.coordinate - dN * NN : FN.coordinate
              })
            } else VN[nN] = FN = LN(LN({}, FN), {}, {
              tickCoord: FN.coordinate
            });
            fN(NN, FN.tickCoord, rN, KN, HN) && (HN = FN.tickCoord - NN * (rN() / 2 + ON), VN[nN] = LN(LN({}, FN), {}, {
              isShow: !0
            }))
          }, rN = uN - 1; rN >= 0; rN--) FN(rN);
        return VN
      }(wN, ZN, iN, rN, BN), YN.filter((function(NN) {
        return NN.isShow
      })))
    }
  },
  8860: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => HN
    });
    var tN = eN(7864),
      ON = eN(8715),
      VN = eN(8832),
      uN = eN(8849),
      KN = eN(8687),
      HN = (0, tN.d)({
        chartName: "BarChart",
        GraphicalChild: ON.c,
        defaultTooltipEventType: "axis",
        validateTooltipEventTypes: ["axis", "item"],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: VN.c
        }, {
          axisType: "yAxis",
          AxisComp: uN.d
        }],
        formatAxisMap: KN.g
      })
  },
  7858: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => On
    });
    var tN = eN(7864),
      ON = eN(8818),
      VN = eN(8715),
      uN = eN(8823),
      KN = eN(77),
      HN = eN(8572),
      FN = eN(7820),
      fN = eN.n(FN),
      rN = eN(8641),
      dN = eN.n(rN),
      LN = eN(7671),
      BN = eN.n(LN),
      jN = eN(7500),
      TN = eN(8416),
      hN = eN(8725),
      RN = eN(7837),
      XN = eN(8427);

    function YN(NN) {
      return YN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, YN(NN)
    }

    function gN(NN, nN) {
      for (var eN = 0; eN < nN.length; eN++) {
        var tN = nN[eN];
        tN.enumerable = tN.enumerable || !1, tN.configurable = !0, "value" in tN && (tN.writable = !0), Object.defineProperty(NN, GN(tN.key), tN)
      }
    }

    function JN(NN, nN, eN) {
      return nN = wN(nN),
        function(NN, nN) {
          if (nN && ("object" === YN(nN) || "function" === typeof nN)) return nN;
          if (void 0 !== nN) throw new TypeError("Derived constructors may only return object or undefined");
          return function(NN) {
            if (void 0 === NN) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return NN
          }(NN)
        }(NN, iN() ? Reflect.construct(nN, eN || [], wN(NN).constructor) : nN.apply(NN, eN))
    }

    function iN() {
      try {
        var NN = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (NN) {}
      return (iN = function() {
        return !!NN
      })()
    }

    function wN(NN) {
      return wN = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(NN) {
        return NN.__proto__ || Object.getPrototypeOf(NN)
      }, wN(NN)
    }

    function ZN(NN, nN) {
      return ZN = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(NN, nN) {
        return NN.__proto__ = nN, NN
      }, ZN(NN, nN)
    }

    function bN(NN, nN, eN) {
      return (nN = GN(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }

    function GN(NN) {
      var nN = function(NN, nN) {
        if ("object" != YN(NN) || !NN) return NN;
        var eN = NN[Symbol.toPrimitive];
        if (void 0 !== eN) {
          var tN = eN.call(NN, nN || "default");
          if ("object" != YN(tN)) return tN;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === nN ? String : Number)(NN)
      }(NN, "string");
      return "symbol" == YN(nN) ? nN : nN + ""
    }
    var sN = function(NN) {
      function nN() {
        return function(NN, nN) {
          if (!(NN instanceof nN)) throw new TypeError("Cannot call a class as a function")
        }(this, nN), JN(this, nN, arguments)
      }
      return function(NN, nN) {
        if ("function" !== typeof nN && null !== nN) throw new TypeError("Super expression must either be null or a function");
        NN.prototype = Object.create(nN && nN.prototype, {
          constructor: {
            value: NN,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(NN, "prototype", {
          writable: !1
        }), nN && ZN(NN, nN)
      }(nN, NN), eN = nN, (tN = [{
        key: "render",
        value: function() {
          return null
        }
      }]) && gN(eN.prototype, tN), ON && gN(eN, ON), Object.defineProperty(eN, "prototype", {
        writable: !1
      }), eN;
      var eN, tN, ON
    }(KN.Component);
    bN(sN, "displayName", "ZAxis"), bN(sN, "defaultProps", {
      zAxisId: 0,
      range: [64, 64],
      scale: "auto",
      type: "number"
    });
    var cN = eN(8813),
      oN = eN(8658),
      yN = eN(8723),
      CN = eN(7570),
      MN = eN(8590),
      DN = eN(7853),
      pN = eN(8485),
      vN = eN(8734),
      IN = ["option", "isActive"];

    function SN() {
      return SN = Object.assign ? Object.assign.bind() : function(NN) {
        for (var nN = 1; nN < arguments.length; nN++) {
          var eN = arguments[nN];
          for (var tN in eN) Object.prototype.hasOwnProperty.call(eN, tN) && (NN[tN] = eN[tN])
        }
        return NN
      }, SN.apply(this, arguments)
    }

    function kN(NN, nN) {
      if (null == NN) return {};
      var eN, tN, ON = function(NN, nN) {
        if (null == NN) return {};
        var eN = {};
        for (var tN in NN)
          if (Object.prototype.hasOwnProperty.call(NN, tN)) {
            if (nN.indexOf(tN) >= 0) continue;
            eN[tN] = NN[tN]
          } return eN
      }(NN, nN);
      if (Object.getOwnPropertySymbols) {
        var VN = Object.getOwnPropertySymbols(NN);
        for (tN = 0; tN < VN.length; tN++) eN = VN[tN], nN.indexOf(eN) >= 0 || Object.prototype.propertyIsEnumerable.call(NN, eN) && (ON[eN] = NN[eN])
      }
      return ON
    }

    function UN(NN) {
      var nN = NN.option,
        eN = NN.isActive,
        tN = kN(NN, IN);
      return "string" === typeof nN ? KN.createElement(vN.d, SN({
        option: KN.createElement(pN.e, SN({
          type: nN
        }, tN)),
        isActive: eN,
        shapeType: "symbols"
      }, tN)) : KN.createElement(vN.d, SN({
        option: nN,
        isActive: eN,
        shapeType: "symbols"
      }, tN))
    }

    function QN(NN) {
      return QN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, QN(NN)
    }

    function lN() {
      return lN = Object.assign ? Object.assign.bind() : function(NN) {
        for (var nN = 1; nN < arguments.length; nN++) {
          var eN = arguments[nN];
          for (var tN in eN) Object.prototype.hasOwnProperty.call(eN, tN) && (NN[tN] = eN[tN])
        }
        return NN
      }, lN.apply(this, arguments)
    }

    function xN(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function aN(NN) {
      for (var nN = 1; nN < arguments.length; nN++) {
        var eN = null != arguments[nN] ? arguments[nN] : {};
        nN % 2 ? xN(Object(eN), !0).forEach((function(nN) {
          qN(NN, nN, eN[nN])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : xN(Object(eN)).forEach((function(nN) {
          Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
        }))
      }
      return NN
    }

    function PN(NN, nN) {
      for (var eN = 0; eN < nN.length; eN++) {
        var tN = nN[eN];
        tN.enumerable = tN.enumerable || !1, tN.configurable = !0, "value" in tN && (tN.writable = !0), Object.defineProperty(NN, AN(tN.key), tN)
      }
    }

    function EN(NN, nN, eN) {
      return nN = WN(nN),
        function(NN, nN) {
          if (nN && ("object" === QN(nN) || "function" === typeof nN)) return nN;
          if (void 0 !== nN) throw new TypeError("Derived constructors may only return object or undefined");
          return function(NN) {
            if (void 0 === NN) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return NN
          }(NN)
        }(NN, mN() ? Reflect.construct(nN, eN || [], WN(NN).constructor) : nN.apply(NN, eN))
    }

    function mN() {
      try {
        var NN = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (NN) {}
      return (mN = function() {
        return !!NN
      })()
    }

    function WN(NN) {
      return WN = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(NN) {
        return NN.__proto__ || Object.getPrototypeOf(NN)
      }, WN(NN)
    }

    function zN(NN, nN) {
      return zN = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(NN, nN) {
        return NN.__proto__ = nN, NN
      }, zN(NN, nN)
    }

    function qN(NN, nN, eN) {
      return (nN = AN(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }

    function AN(NN) {
      var nN = function(NN, nN) {
        if ("object" != QN(NN) || !NN) return NN;
        var eN = NN[Symbol.toPrimitive];
        if (void 0 !== eN) {
          var tN = eN.call(NN, nN || "default");
          if ("object" != QN(tN)) return tN;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === nN ? String : Number)(NN)
      }(NN, "string");
      return "symbol" == QN(nN) ? nN : nN + ""
    }
    var Nn = function(NN) {
      function nN() {
        var NN;
        ! function(NN, nN) {
          if (!(NN instanceof nN)) throw new TypeError("Cannot call a class as a function")
        }(this, nN);
        for (var eN = arguments.length, tN = new Array(eN), ON = 0; ON < eN; ON++) tN[ON] = arguments[ON];
        return qN(NN = EN(this, nN, [].concat(tN)), "state", {
          isAnimationFinished: !1
        }), qN(NN, "handleAnimationEnd", (function() {
          NN.setState({
            isAnimationFinished: !0
          })
        })), qN(NN, "handleAnimationStart", (function() {
          NN.setState({
            isAnimationFinished: !1
          })
        })), qN(NN, "id", (0, CN.K)("recharts-scatter-")), NN
      }
      return function(NN, nN) {
        if ("function" !== typeof nN && null !== nN) throw new TypeError("Super expression must either be null or a function");
        NN.prototype = Object.create(nN && nN.prototype, {
          constructor: {
            value: NN,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(NN, "prototype", {
          writable: !1
        }), nN && zN(NN, nN)
      }(nN, NN), eN = nN, tN = [{
        key: "renderSymbolsStatically",
        value: function(NN) {
          var nN = this,
            eN = this.props,
            tN = eN.shape,
            ON = eN.activeShape,
            VN = eN.activeIndex,
            uN = (0, RN.b)(this.props, !1);
          return NN.map((function(NN, eN) {
            var HN = VN === eN,
              FN = HN ? ON : tN,
              fN = aN(aN({}, uN), NN);
            return KN.createElement(TN.b, lN({
              className: "recharts-scatter-symbol",
              key: "symbol-".concat(null === NN || void 0 === NN ? void 0 : NN.cx, "-").concat(null === NN || void 0 === NN ? void 0 : NN.cy, "-").concat(null === NN || void 0 === NN ? void 0 : NN.size, "-").concat(eN)
            }, (0, DN.n)(nN.props, NN, eN), {
              role: "img"
            }), KN.createElement(UN, lN({
              option: FN,
              isActive: HN,
              key: "symbol-".concat(eN)
            }, fN)))
          }))
        }
      }, {
        key: "renderSymbolsWithAnimation",
        value: function() {
          var NN = this,
            nN = this.props,
            eN = nN.points,
            tN = nN.isAnimationActive,
            ON = nN.animationBegin,
            VN = nN.animationDuration,
            uN = nN.animationEasing,
            FN = nN.animationId,
            fN = this.state.prevPoints;
          return KN.createElement(HN.c, {
            cr: ON,
            duration: VN,
            isActive: tN,
            easing: uN,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "pie-".concat(FN),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(nN) {
            var tN = nN.t,
              ON = eN.map((function(NN, nN) {
                var eN = fN && fN[nN];
                if (eN) {
                  var ON = (0, CN.r)(eN.cx, NN.cx),
                    VN = (0, CN.r)(eN.cy, NN.cy),
                    uN = (0, CN.r)(eN.size, NN.size);
                  return aN(aN({}, NN), {}, {
                    cx: ON(tN),
                    cy: VN(tN),
                    size: uN(tN)
                  })
                }
                var KN = (0, CN.r)(0, NN.size);
                return aN(aN({}, NN), {}, {
                  size: KN(tN)
                })
              }));
            return KN.createElement(TN.b, null, NN.renderSymbolsStatically(ON))
          }))
        }
      }, {
        key: "renderSymbols",
        value: function() {
          var NN = this.props,
            nN = NN.points,
            eN = NN.isAnimationActive,
            tN = this.state.prevPoints;
          return !(eN && nN && nN.length) || tN && dN()(tN, nN) ? this.renderSymbolsStatically(nN) : this.renderSymbolsWithAnimation()
        }
      }, {
        key: "renderErrorBar",
        value: function() {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var NN = this.props,
            nN = NN.points,
            eN = NN.xAxis,
            tN = NN.yAxis,
            ON = NN.children,
            VN = (0, RN.f)(ON, oN.c);
          return VN ? VN.map((function(NN, ON) {
            var VN = NN.props,
              uN = VN.direction,
              HN = VN.dataKey;
            return KN.cloneElement(NN, {
              key: "".concat(uN, "-").concat(HN, "-").concat(nN[ON]),
              data: nN,
              xAxis: eN,
              yAxis: tN,
              layout: "x" === uN ? "vertical" : "horizontal",
              dataPointFormatter: function(NN, nN) {
                return {
                  x: NN.cx,
                  y: NN.cy,
                  value: "x" === uN ? +NN.node.x : +NN.node.y,
                  errorVal: (0, MN.Y)(NN, nN)
                }
              }
            })
          })) : null
        }
      }, {
        key: "renderLine",
        value: function() {
          var NN, nN, eN = this.props,
            tN = eN.points,
            ON = eN.line,
            VN = eN.lineType,
            uN = eN.lineJointType,
            HN = (0, RN.b)(this.props, !1),
            FN = (0, RN.b)(ON, !1);
          if ("joint" === VN) NN = tN.map((function(NN) {
            return {
              x: NN.cx,
              y: NN.cy
            }
          }));
          else if ("fitting" === VN) {
            var fN = (0, CN.i)(tN),
              rN = fN.xmin,
              dN = fN.xmax,
              LN = fN.a,
              jN = fN.b,
              hN = function(NN) {
                return LN * NN + jN
              };
            NN = [{
              x: rN,
              y: hN(rN)
            }, {
              x: dN,
              y: hN(dN)
            }]
          }
          var XN = aN(aN(aN({}, HN), {}, {
            fill: "none",
            stroke: HN && HN.fill
          }, FN), {}, {
            points: NN
          });
          return nN = KN.isValidElement(ON) ? KN.cloneElement(ON, XN) : BN()(ON) ? ON(XN) : KN.createElement(cN.c, lN({}, XN, {
            type: uN
          })), KN.createElement(TN.b, {
            className: "recharts-scatter-line",
            key: "recharts-scatter-line"
          }, nN)
        }
      }, {
        key: "render",
        value: function() {
          var NN = this.props,
            nN = NN.hide,
            eN = NN.points,
            tN = NN.line,
            ON = NN.className,
            VN = NN.xAxis,
            uN = NN.yAxis,
            HN = NN.left,
            FN = NN.top,
            rN = NN.width,
            dN = NN.height,
            LN = NN.id,
            BN = NN.isAnimationActive;
          if (nN || !eN || !eN.length) return null;
          var RN = this.state.isAnimationFinished,
            XN = (0, jN.c)("recharts-scatter", ON),
            YN = VN && VN.allowDataOverflow,
            gN = uN && uN.allowDataOverflow,
            JN = YN || gN,
            iN = fN()(LN) ? this.id : LN;
          return KN.createElement(TN.b, {
            className: XN,
            clipPath: JN ? "url(#clipPath-".concat(iN, ")") : null
          }, YN || gN ? KN.createElement("defs", null, KN.createElement("clipPath", {
            id: "clipPath-".concat(iN)
          }, KN.createElement("rect", {
            x: YN ? HN : HN - rN / 2,
            y: gN ? FN : FN - dN / 2,
            width: YN ? rN : 2 * rN,
            height: gN ? dN : 2 * dN
          }))) : null, tN && this.renderLine(), this.renderErrorBar(), KN.createElement(TN.b, {
            key: "recharts-scatter-symbols"
          }, this.renderSymbols()), (!BN || RN) && hN.c.renderCallByParent(this.props, eN))
        }
      }], ON = [{
        key: "getDerivedStateFromProps",
        value: function(NN, nN) {
          return NN.animationId !== nN.prevAnimationId ? {
            prevAnimationId: NN.animationId,
            curPoints: NN.points,
            prevPoints: nN.curPoints
          } : NN.points !== nN.curPoints ? {
            curPoints: NN.points
          } : null
        }
      }], tN && PN(eN.prototype, tN), ON && PN(eN, ON), Object.defineProperty(eN, "prototype", {
        writable: !1
      }), eN;
      var eN, tN, ON
    }(KN.PureComponent);
    qN(Nn, "displayName", "Scatter"), qN(Nn, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      zAxisId: 0,
      legendType: "circle",
      lineType: "joint",
      lineJointType: "linear",
      data: [],
      shape: "circle",
      hide: !1,
      isAnimationActive: !XN.b.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "linear"
    }), qN(Nn, "getComposedData", (function(NN) {
      var nN = NN.xAxis,
        eN = NN.yAxis,
        tN = NN.zAxis,
        ON = NN.item,
        VN = NN.displayedData,
        uN = NN.xAxisTicks,
        KN = NN.yAxisTicks,
        HN = NN.offset,
        FN = ON.props.tooltipType,
        rN = (0, RN.f)(ON.props.children, yN.b),
        dN = fN()(nN.dataKey) ? ON.props.dataKey : nN.dataKey,
        LN = fN()(eN.dataKey) ? ON.props.dataKey : eN.dataKey,
        BN = tN && tN.dataKey,
        jN = tN ? tN.range : sN.defaultProps.range,
        TN = jN && jN[0],
        hN = nN.scale.bandwidth ? nN.scale.bandwidth() : 0,
        XN = eN.scale.bandwidth ? eN.scale.bandwidth() : 0,
        YN = VN.map((function(NN, VN) {
          var HN = (0, MN.Y)(NN, dN),
            jN = (0, MN.Y)(NN, LN),
            RN = !fN()(BN) && (0, MN.Y)(NN, BN) || "-",
            YN = [{
              name: fN()(nN.dataKey) ? ON.props.name : nN.name || nN.dataKey,
              unit: nN.unit || "",
              value: HN,
              payload: NN,
              dataKey: dN,
              type: FN
            }, {
              name: fN()(eN.dataKey) ? ON.props.name : eN.name || eN.dataKey,
              unit: eN.unit || "",
              value: jN,
              payload: NN,
              dataKey: LN,
              type: FN
            }];
          "-" !== RN && YN.push({
            name: tN.name || tN.dataKey,
            unit: tN.unit || "",
            value: RN,
            payload: NN,
            dataKey: BN,
            type: FN
          });
          var gN = (0, MN.B)({
              axis: nN,
              ticks: uN,
              bandSize: hN,
              entry: NN,
              index: VN,
              dataKey: dN
            }),
            JN = (0, MN.B)({
              axis: eN,
              ticks: KN,
              bandSize: XN,
              entry: NN,
              index: VN,
              dataKey: LN
            }),
            iN = "-" !== RN ? tN.scale(RN) : TN,
            wN = Math.sqrt(Math.max(iN, 0) / Math.PI);
          return aN(aN({}, NN), {}, {
            cx: gN,
            cy: JN,
            x: gN - wN,
            y: JN - wN,
            xAxis: nN,
            yAxis: eN,
            zAxis: tN,
            width: 2 * wN,
            height: 2 * wN,
            size: iN,
            node: {
              x: HN,
              y: jN,
              z: RN
            },
            tooltipPayload: YN,
            tooltipPosition: {
              x: gN,
              y: JN
            },
            payload: NN
          }, rN && rN[VN] && rN[VN].props)
        }));
      return aN({
        points: YN
      }, HN)
    }));
    var nn = eN(8832),
      en = eN(8849),
      tn = eN(8687),
      On = (0, tN.d)({
        chartName: "ComposedChart",
        GraphicalChild: [uN.b, ON.d, VN.c, Nn],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: nn.c
        }, {
          axisType: "yAxis",
          AxisComp: en.d
        }, {
          axisType: "zAxis",
          AxisComp: sN
        }],
        formatAxisMap: tn.g
      })
  },
  7864: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => Qe
    });
    var tN = eN(77),
      ON = eN(7820),
      VN = eN.n(ON),
      uN = eN(7671),
      KN = eN.n(uN),
      HN = eN(7867),
      FN = eN.n(HN),
      fN = eN(7597),
      rN = eN.n(fN),
      dN = eN(7917),
      LN = eN.n(dN),
      BN = eN(7502),
      jN = eN.n(BN),
      TN = eN(7500),
      hN = eN(8406),
      RN = eN(8412),
      XN = eN(8416),
      YN = eN(8418),
      gN = eN(8478),
      JN = eN(8559),
      iN = eN(8567),
      wN = eN(7837),
      ZN = eN(8593),
      bN = eN(8579),
      GN = eN(8590),
      sN = eN(7570);

    function cN(NN) {
      return cN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, cN(NN)
    }

    function oN(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function yN(NN) {
      for (var nN = 1; nN < arguments.length; nN++) {
        var eN = null != arguments[nN] ? arguments[nN] : {};
        nN % 2 ? oN(Object(eN), !0).forEach((function(nN) {
          CN(NN, nN, eN[nN])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : oN(Object(eN)).forEach((function(nN) {
          Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
        }))
      }
      return NN
    }

    function CN(NN, nN, eN) {
      return (nN = function(NN) {
        var nN = function(NN, nN) {
          if ("object" != cN(NN) || !NN) return NN;
          var eN = NN[Symbol.toPrimitive];
          if (void 0 !== eN) {
            var tN = eN.call(NN, nN || "default");
            if ("object" != cN(tN)) return tN;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === nN ? String : Number)(NN)
        }(NN, "string");
        return "symbol" == cN(nN) ? nN : nN + ""
      }(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }
    var MN = ["Webkit", "Moz", "O", "ms"];

    function DN(NN) {
      return DN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, DN(NN)
    }

    function pN() {
      return pN = Object.assign ? Object.assign.bind() : function(NN) {
        for (var nN = 1; nN < arguments.length; nN++) {
          var eN = arguments[nN];
          for (var tN in eN) Object.prototype.hasOwnProperty.call(eN, tN) && (NN[tN] = eN[tN])
        }
        return NN
      }, pN.apply(this, arguments)
    }

    function vN(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function IN(NN) {
      for (var nN = 1; nN < arguments.length; nN++) {
        var eN = null != arguments[nN] ? arguments[nN] : {};
        nN % 2 ? vN(Object(eN), !0).forEach((function(nN) {
          xN(NN, nN, eN[nN])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : vN(Object(eN)).forEach((function(nN) {
          Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
        }))
      }
      return NN
    }

    function SN(NN, nN) {
      for (var eN = 0; eN < nN.length; eN++) {
        var tN = nN[eN];
        tN.enumerable = tN.enumerable || !1, tN.configurable = !0, "value" in tN && (tN.writable = !0), Object.defineProperty(NN, aN(tN.key), tN)
      }
    }

    function kN(NN, nN, eN) {
      return nN = QN(nN),
        function(NN, nN) {
          if (nN && ("object" === DN(nN) || "function" === typeof nN)) return nN;
          if (void 0 !== nN) throw new TypeError("Derived constructors may only return object or undefined");
          return function(NN) {
            if (void 0 === NN) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return NN
          }(NN)
        }(NN, UN() ? Reflect.construct(nN, eN || [], QN(NN).constructor) : nN.apply(NN, eN))
    }

    function UN() {
      try {
        var NN = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (NN) {}
      return (UN = function() {
        return !!NN
      })()
    }

    function QN(NN) {
      return QN = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(NN) {
        return NN.__proto__ || Object.getPrototypeOf(NN)
      }, QN(NN)
    }

    function lN(NN, nN) {
      return lN = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(NN, nN) {
        return NN.__proto__ = nN, NN
      }, lN(NN, nN)
    }

    function xN(NN, nN, eN) {
      return (nN = aN(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }

    function aN(NN) {
      var nN = function(NN, nN) {
        if ("object" != DN(NN) || !NN) return NN;
        var eN = NN[Symbol.toPrimitive];
        if (void 0 !== eN) {
          var tN = eN.call(NN, nN || "default");
          if ("object" != DN(tN)) return tN;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === nN ? String : Number)(NN)
      }(NN, "string");
      return "symbol" == DN(nN) ? nN : nN + ""
    }
    var PN = function(NN) {
        return NN.changedTouches && !!NN.changedTouches.length
      },
      EN = function(NN) {
        function nN(NN) {
          var eN;
          return function(NN, nN) {
            if (!(NN instanceof nN)) throw new TypeError("Cannot call a class as a function")
          }(this, nN), xN(eN = kN(this, nN, [NN]), "handleDrag", (function(NN) {
            eN.leaveTimer && (clearTimeout(eN.leaveTimer), eN.leaveTimer = null), eN.state.isTravellerMoving ? eN.handleTravellerMove(NN) : eN.state.isSlideMoving && eN.handleSlideDrag(NN)
          })), xN(eN, "handleTouchMove", (function(NN) {
            null != NN.changedTouches && NN.changedTouches.length > 0 && eN.handleDrag(NN.changedTouches[0])
          })), xN(eN, "handleDragEnd", (function() {
            eN.setState({
              isTravellerMoving: !1,
              isSlideMoving: !1
            }, (function() {
              var NN = eN.props,
                nN = NN.endIndex,
                tN = NN.onDragEnd,
                ON = NN.startIndex;
              null === tN || void 0 === tN || tN({
                endIndex: nN,
                startIndex: ON
              })
            })), eN.detachDragEndListener()
          })), xN(eN, "handleLeaveWrapper", (function() {
            (eN.state.isTravellerMoving || eN.state.isSlideMoving) && (eN.leaveTimer = window.setTimeout(eN.handleDragEnd, eN.props.leaveTimeOut))
          })), xN(eN, "handleEnterSlideOrTraveller", (function() {
            eN.setState({
              isTextActive: !0
            })
          })), xN(eN, "handleLeaveSlideOrTraveller", (function() {
            eN.setState({
              isTextActive: !1
            })
          })), xN(eN, "handleSlideDragStart", (function(NN) {
            var nN = PN(NN) ? NN.changedTouches[0] : NN;
            eN.setState({
              isTravellerMoving: !1,
              isSlideMoving: !0,
              slideMoveStartX: nN.pageX
            }), eN.attachDragEndListener()
          })), eN.travellerDragStartHandlers = {
            startX: eN.handleTravellerDragStart.bind(eN, "startX"),
            endX: eN.handleTravellerDragStart.bind(eN, "endX")
          }, eN.state = {}, eN
        }
        return function(NN, nN) {
          if ("function" !== typeof nN && null !== nN) throw new TypeError("Super expression must either be null or a function");
          NN.prototype = Object.create(nN && nN.prototype, {
            constructor: {
              value: NN,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(NN, "prototype", {
            writable: !1
          }), nN && lN(NN, nN)
        }(nN, NN), eN = nN, ON = [{
          key: "componentWillUnmount",
          value: function() {
            this.leaveTimer && (clearTimeout(this.leaveTimer), this.leaveTimer = null), this.detachDragEndListener()
          }
        }, {
          key: "getIndex",
          value: function(NN) {
            var eN = NN.startX,
              tN = NN.endX,
              ON = this.state.scaleValues,
              VN = this.props,
              uN = VN.gap,
              KN = VN.data.length - 1,
              HN = Math.min(eN, tN),
              FN = Math.max(eN, tN),
              fN = nN.getIndexInRange(ON, HN),
              rN = nN.getIndexInRange(ON, FN);
            return {
              startIndex: fN - fN % uN,
              endIndex: rN === KN ? KN : rN - rN % uN
            }
          }
        }, {
          key: "getTextOfTick",
          value: function(NN) {
            var nN = this.props,
              eN = nN.data,
              tN = nN.tickFormatter,
              ON = nN.dataKey,
              VN = (0, GN.Y)(eN[NN], ON, NN);
            return KN()(tN) ? tN(VN, NN) : VN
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
          value: function(NN) {
            var nN = this.state,
              eN = nN.slideMoveStartX,
              tN = nN.startX,
              ON = nN.endX,
              VN = this.props,
              uN = VN.x,
              KN = VN.width,
              HN = VN.travellerWidth,
              FN = VN.startIndex,
              fN = VN.endIndex,
              rN = VN.onChange,
              dN = NN.pageX - eN;
            dN > 0 ? dN = Math.min(dN, uN + KN - HN - ON, uN + KN - HN - tN) : dN < 0 && (dN = Math.max(dN, uN - tN, uN - ON));
            var LN = this.getIndex({
              startX: tN + dN,
              endX: ON + dN
            });
            LN.startIndex === FN && LN.endIndex === fN || !rN || rN(LN), this.setState({
              startX: tN + dN,
              endX: ON + dN,
              slideMoveStartX: NN.pageX
            })
          }
        }, {
          key: "handleTravellerDragStart",
          value: function(NN, nN) {
            var eN = PN(nN) ? nN.changedTouches[0] : nN;
            this.setState({
              isSlideMoving: !1,
              isTravellerMoving: !0,
              movingTravellerId: NN,
              brushMoveStartX: eN.pageX
            }), this.attachDragEndListener()
          }
        }, {
          key: "handleTravellerMove",
          value: function(NN) {
            var nN = this.state,
              eN = nN.brushMoveStartX,
              tN = nN.movingTravellerId,
              ON = nN.endX,
              VN = nN.startX,
              uN = this.state[tN],
              KN = this.props,
              HN = KN.x,
              FN = KN.width,
              fN = KN.travellerWidth,
              rN = KN.onChange,
              dN = KN.gap,
              LN = KN.data,
              BN = {
                startX: this.state.startX,
                endX: this.state.endX
              },
              jN = NN.pageX - eN;
            jN > 0 ? jN = Math.min(jN, HN + FN - fN - uN) : jN < 0 && (jN = Math.max(jN, HN - uN)), BN[tN] = uN + jN;
            var TN = this.getIndex(BN),
              hN = TN.startIndex,
              RN = TN.endIndex;
            this.setState(xN(xN({}, tN, uN + jN), "brushMoveStartX", NN.pageX), (function() {
              rN && function() {
                var NN = LN.length - 1;
                return "startX" === tN && (ON > VN ? hN % dN === 0 : RN % dN === 0) || ON < VN && RN === NN || "endX" === tN && (ON > VN ? RN % dN === 0 : hN % dN === 0) || ON > VN && RN === NN
              }() && rN(TN)
            }))
          }
        }, {
          key: "handleTravellerMoveKeyboard",
          value: function(NN, nN) {
            var eN = this,
              tN = this.state,
              ON = tN.scaleValues,
              VN = tN.startX,
              uN = tN.endX,
              KN = this.state[nN],
              HN = ON.indexOf(KN);
            if (-1 !== HN) {
              var FN = HN + NN;
              if (!(-1 === FN || FN >= ON.length)) {
                var fN = ON[FN];
                "startX" === nN && fN >= uN || "endX" === nN && fN <= VN || this.setState(xN({}, nN, fN), (function() {
                  eN.props.onChange(eN.getIndex({
                    startX: eN.state.startX,
                    endX: eN.state.endX
                  }))
                }))
              }
            }
          }
        }, {
          key: "renderBackground",
          value: function() {
            var NN = this.props,
              nN = NN.x,
              eN = NN.y,
              ON = NN.width,
              VN = NN.height,
              uN = NN.fill,
              KN = NN.stroke;
            return tN.createElement("rect", {
              stroke: KN,
              fill: uN,
              x: nN,
              y: eN,
              width: ON,
              height: VN
            })
          }
        }, {
          key: "renderPanorama",
          value: function() {
            var NN = this.props,
              nN = NN.x,
              eN = NN.y,
              ON = NN.width,
              VN = NN.height,
              uN = NN.data,
              KN = NN.children,
              HN = NN.padding,
              FN = tN.Children.only(KN);
            return FN ? tN.cloneElement(FN, {
              x: nN,
              y: eN,
              width: ON,
              height: VN,
              margin: HN,
              compact: !0,
              data: uN
            }) : null
          }
        }, {
          key: "renderTravellerLayer",
          value: function(NN, eN) {
            var ON, VN, uN = this,
              KN = this.props,
              HN = KN.y,
              FN = KN.travellerWidth,
              fN = KN.height,
              rN = KN.traveller,
              dN = KN.ariaLabel,
              LN = KN.data,
              BN = KN.startIndex,
              jN = KN.endIndex,
              TN = Math.max(NN, this.props.x),
              hN = IN(IN({}, (0, wN.b)(this.props, !1)), {}, {
                x: TN,
                y: HN,
                width: FN,
                height: fN
              }),
              RN = dN || "Min value: ".concat(null === (ON = LN[BN]) || void 0 === ON ? void 0 : ON.name, ", Max value: ").concat(null === (VN = LN[jN]) || void 0 === VN ? void 0 : VN.name);
            return tN.createElement(XN.b, {
              tabIndex: 0,
              role: "slider",
              "aria-label": RN,
              "aria-valuenow": NN,
              className: "recharts-brush-traveller",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.travellerDragStartHandlers[eN],
              onTouchStart: this.travellerDragStartHandlers[eN],
              onKeyDown: function(NN) {
                ["ArrowLeft", "ArrowRight"].includes(NN.key) && (NN.preventDefault(), NN.stopPropagation(), uN.handleTravellerMoveKeyboard("ArrowRight" === NN.key ? 1 : -1, eN))
              },
              onFocus: function() {
                uN.setState({
                  isTravellerFocused: !0
                })
              },
              onBlur: function() {
                uN.setState({
                  isTravellerFocused: !1
                })
              },
              style: {
                cursor: "col-resize"
              }
            }, nN.renderTraveller(rN, hN))
          }
        }, {
          key: "renderSlide",
          value: function(NN, nN) {
            var eN = this.props,
              ON = eN.y,
              VN = eN.height,
              uN = eN.stroke,
              KN = eN.travellerWidth,
              HN = Math.min(NN, nN) + KN,
              FN = Math.max(Math.abs(nN - NN) - KN, 0);
            return tN.createElement("rect", {
              className: "recharts-brush-slide",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.handleSlideDragStart,
              onTouchStart: this.handleSlideDragStart,
              style: {
                cursor: "move"
              },
              stroke: "none",
              fill: uN,
              fillOpacity: .2,
              x: HN,
              y: ON,
              width: FN,
              height: VN
            })
          }
        }, {
          key: "renderText",
          value: function() {
            var NN = this.props,
              nN = NN.startIndex,
              eN = NN.endIndex,
              ON = NN.y,
              VN = NN.height,
              uN = NN.travellerWidth,
              KN = NN.stroke,
              HN = this.state,
              FN = HN.startX,
              fN = HN.endX,
              rN = {
                pointerEvents: "none",
                fill: KN
              };
            return tN.createElement(XN.b, {
              className: "recharts-brush-texts"
            }, tN.createElement(bN.b, pN({
              textAnchor: "end",
              verticalAnchor: "middle",
              x: Math.min(FN, fN) - 5,
              y: ON + VN / 2
            }, rN), this.getTextOfTick(nN)), tN.createElement(bN.b, pN({
              textAnchor: "start",
              verticalAnchor: "middle",
              x: Math.max(FN, fN) + uN + 5,
              y: ON + VN / 2
            }, rN), this.getTextOfTick(eN)))
          }
        }, {
          key: "render",
          value: function() {
            var NN = this.props,
              nN = NN.data,
              eN = NN.className,
              ON = NN.children,
              VN = NN.x,
              uN = NN.y,
              KN = NN.width,
              HN = NN.height,
              FN = NN.alwaysShowText,
              fN = this.state,
              rN = fN.startX,
              dN = fN.endX,
              LN = fN.isTextActive,
              BN = fN.isSlideMoving,
              jN = fN.isTravellerMoving,
              hN = fN.isTravellerFocused;
            if (!nN || !nN.length || !(0, sN.C)(VN) || !(0, sN.C)(uN) || !(0, sN.C)(KN) || !(0, sN.C)(HN) || KN <= 0 || HN <= 0) return null;
            var RN = (0, TN.c)("recharts-brush", eN),
              YN = 1 === tN.Children.count(ON),
              gN = function(NN, nN) {
                if (!NN) return null;
                var eN = NN.replace(/(\w)/, (function(NN) {
                    return NN.toUpperCase()
                  })),
                  tN = MN.reduce((function(NN, tN) {
                    return yN(yN({}, NN), {}, CN({}, tN + eN, nN))
                  }), {});
                return tN[NN] = nN, tN
              }("userSelect", "none");
            return tN.createElement(XN.b, {
              className: RN,
              onMouseLeave: this.handleLeaveWrapper,
              onTouchMove: this.handleTouchMove,
              style: gN
            }, this.renderBackground(), YN && this.renderPanorama(), this.renderSlide(rN, dN), this.renderTravellerLayer(rN, "startX"), this.renderTravellerLayer(dN, "endX"), (LN || BN || jN || hN || FN) && this.renderText())
          }
        }], VN = [{
          key: "renderDefaultTraveller",
          value: function(NN) {
            var nN = NN.x,
              eN = NN.y,
              ON = NN.width,
              VN = NN.height,
              uN = NN.stroke,
              KN = Math.floor(eN + VN / 2) - 1;
            return tN.createElement(tN.Fragment, null, tN.createElement("rect", {
              x: nN,
              y: eN,
              width: ON,
              height: VN,
              fill: uN,
              stroke: "none"
            }), tN.createElement("line", {
              x1: nN + 1,
              y1: KN,
              x2: nN + ON - 1,
              y2: KN,
              fill: "none",
              stroke: "#fff"
            }), tN.createElement("line", {
              x1: nN + 1,
              y1: KN + 2,
              x2: nN + ON - 1,
              y2: KN + 2,
              fill: "none",
              stroke: "#fff"
            }))
          }
        }, {
          key: "renderTraveller",
          value: function(NN, eN) {
            return tN.isValidElement(NN) ? tN.cloneElement(NN, eN) : KN()(NN) ? NN(eN) : nN.renderDefaultTraveller(eN)
          }
        }, {
          key: "getDerivedStateFromProps",
          value: function(NN, nN) {
            var eN = NN.data,
              tN = NN.width,
              ON = NN.x,
              VN = NN.travellerWidth,
              uN = NN.updateId,
              KN = NN.startIndex,
              HN = NN.endIndex;
            if (eN !== nN.prevData || uN !== nN.prevUpdateId) return IN({
              prevData: eN,
              prevTravellerWidth: VN,
              prevUpdateId: uN,
              prevX: ON,
              prevWidth: tN
            }, eN && eN.length ? function(NN) {
              var nN = NN.data,
                eN = NN.startIndex,
                tN = NN.endIndex,
                ON = NN.x,
                VN = NN.width,
                uN = NN.travellerWidth;
              if (!nN || !nN.length) return {};
              var KN = nN.length,
                HN = (0, ZN.h)().domain(FN()(0, KN)).range([ON, ON + VN - uN]),
                fN = HN.domain().map((function(NN) {
                  return HN(NN)
                }));
              return {
                isTextActive: !1,
                isSlideMoving: !1,
                isTravellerMoving: !1,
                isTravellerFocused: !1,
                startX: HN(eN),
                endX: HN(tN),
                scale: HN,
                scaleValues: fN
              }
            }({
              data: eN,
              width: tN,
              x: ON,
              travellerWidth: VN,
              startIndex: KN,
              endIndex: HN
            }) : {
              scale: null,
              scaleValues: null
            });
            if (nN.scale && (tN !== nN.prevWidth || ON !== nN.prevX || VN !== nN.prevTravellerWidth)) {
              nN.scale.range([ON, ON + tN - VN]);
              var fN = nN.scale.domain().map((function(NN) {
                return nN.scale(NN)
              }));
              return {
                prevData: eN,
                prevTravellerWidth: VN,
                prevUpdateId: uN,
                prevX: ON,
                prevWidth: tN,
                startX: nN.scale(NN.startIndex),
                endX: nN.scale(NN.endIndex),
                scaleValues: fN
              }
            }
            return null
          }
        }, {
          key: "getIndexInRange",
          value: function(NN, nN) {
            for (var eN = 0, tN = NN.length - 1; tN - eN > 1;) {
              var ON = Math.floor((eN + tN) / 2);
              NN[ON] > nN ? tN = ON : eN = ON
            }
            return nN >= NN[tN] ? tN : eN
          }
        }], ON && SN(eN.prototype, ON), VN && SN(eN, VN), Object.defineProperty(eN, "prototype", {
          writable: !1
        }), eN;
        var eN, ON, VN
      }(tN.PureComponent);
    xN(EN, "displayName", "Brush"), xN(EN, "defaultProps", {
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
    var mN = eN(8587),
      WN = eN(8665),
      zN = eN(8670),
      qN = eN(8683),
      AN = eN(8687),
      Nn = eN(7828);

    function nn() {
      return nn = Object.assign ? Object.assign.bind() : function(NN) {
        for (var nN = 1; nN < arguments.length; nN++) {
          var eN = arguments[nN];
          for (var tN in eN) Object.prototype.hasOwnProperty.call(eN, tN) && (NN[tN] = eN[tN])
        }
        return NN
      }, nn.apply(this, arguments)
    }

    function en(NN) {
      return en = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, en(NN)
    }

    function tn(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function On(NN) {
      for (var nN = 1; nN < arguments.length; nN++) {
        var eN = null != arguments[nN] ? arguments[nN] : {};
        nN % 2 ? tn(Object(eN), !0).forEach((function(nN) {
          fn(NN, nN, eN[nN])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : tn(Object(eN)).forEach((function(nN) {
          Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
        }))
      }
      return NN
    }

    function Vn(NN, nN) {
      for (var eN = 0; eN < nN.length; eN++) {
        var tN = nN[eN];
        tN.enumerable = tN.enumerable || !1, tN.configurable = !0, "value" in tN && (tN.writable = !0), Object.defineProperty(NN, rn(tN.key), tN)
      }
    }

    function un(NN, nN, eN) {
      return nN = Hn(nN),
        function(NN, nN) {
          if (nN && ("object" === en(nN) || "function" === typeof nN)) return nN;
          if (void 0 !== nN) throw new TypeError("Derived constructors may only return object or undefined");
          return function(NN) {
            if (void 0 === NN) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return NN
          }(NN)
        }(NN, Kn() ? Reflect.construct(nN, eN || [], Hn(NN).constructor) : nN.apply(NN, eN))
    }

    function Kn() {
      try {
        var NN = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (NN) {}
      return (Kn = function() {
        return !!NN
      })()
    }

    function Hn(NN) {
      return Hn = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(NN) {
        return NN.__proto__ || Object.getPrototypeOf(NN)
      }, Hn(NN)
    }

    function Fn(NN, nN) {
      return Fn = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(NN, nN) {
        return NN.__proto__ = nN, NN
      }, Fn(NN, nN)
    }

    function fn(NN, nN, eN) {
      return (nN = rn(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }

    function rn(NN) {
      var nN = function(NN, nN) {
        if ("object" != en(NN) || !NN) return NN;
        var eN = NN[Symbol.toPrimitive];
        if (void 0 !== eN) {
          var tN = eN.call(NN, nN || "default");
          if ("object" != en(tN)) return tN;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === nN ? String : Number)(NN)
      }(NN, "string");
      return "symbol" == en(nN) ? nN : nN + ""
    }
    var dn = function(NN) {
      function nN() {
        return function(NN, nN) {
          if (!(NN instanceof nN)) throw new TypeError("Cannot call a class as a function")
        }(this, nN), un(this, nN, arguments)
      }
      return function(NN, nN) {
        if ("function" !== typeof nN && null !== nN) throw new TypeError("Super expression must either be null or a function");
        NN.prototype = Object.create(nN && nN.prototype, {
          constructor: {
            value: NN,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(NN, "prototype", {
          writable: !1
        }), nN && Fn(NN, nN)
      }(nN, NN), eN = nN, (ON = [{
        key: "render",
        value: function() {
          var NN = this.props,
            eN = NN.x,
            ON = NN.y,
            VN = NN.r,
            uN = NN.alwaysShow,
            KN = NN.clipPathId,
            HN = (0, sN.y)(eN),
            FN = (0, sN.y)(ON);
          if ((0, Nn.e)(void 0 === uN, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.'), !HN || !FN) return null;
          var fN = function(NN) {
            var nN = NN.x,
              eN = NN.y,
              tN = NN.xAxis,
              ON = NN.yAxis,
              VN = (0, AN.c)({
                x: tN.scale,
                y: ON.scale
              }),
              uN = VN.apply({
                x: nN,
                y: eN
              }, {
                bandAware: !0
              });
            return (0, qN.c)(NN, "discard") && !VN.isInRange(uN) ? null : uN
          }(this.props);
          if (!fN) return null;
          var rN = fN.x,
            dN = fN.y,
            LN = this.props,
            BN = LN.shape,
            jN = LN.className,
            hN = On(On({
              clipPath: (0, qN.c)(this.props, "hidden") ? "url(#".concat(KN, ")") : void 0
            }, (0, wN.b)(this.props, !0)), {}, {
              cx: rN,
              cy: dN
            });
          return tN.createElement(XN.b, {
            className: (0, TN.c)("recharts-reference-dot", jN)
          }, nN.renderDot(BN, hN), zN.d.renderCallByParent(this.props, {
            x: rN - VN,
            y: dN - VN,
            width: 2 * VN,
            height: 2 * VN
          }))
        }
      }]) && Vn(eN.prototype, ON), VN && Vn(eN, VN), Object.defineProperty(eN, "prototype", {
        writable: !1
      }), eN;
      var eN, ON, VN
    }(tN.Component);
    fn(dn, "displayName", "ReferenceDot"), fn(dn, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#fff",
      stroke: "#ccc",
      fillOpacity: 1,
      strokeWidth: 1
    }), fn(dn, "renderDot", (function(NN, nN) {
      return tN.isValidElement(NN) ? tN.cloneElement(NN, nN) : KN()(NN) ? NN(nN) : tN.createElement(JN.e, nn({}, nN, {
        cx: nN.cx,
        cy: nN.cy,
        className: "recharts-reference-dot-dot"
      }))
    }));
    var Ln = eN(8763);

    function Bn() {
      return Bn = Object.assign ? Object.assign.bind() : function(NN) {
        for (var nN = 1; nN < arguments.length; nN++) {
          var eN = arguments[nN];
          for (var tN in eN) Object.prototype.hasOwnProperty.call(eN, tN) && (NN[tN] = eN[tN])
        }
        return NN
      }, Bn.apply(this, arguments)
    }

    function jn(NN) {
      return jn = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, jn(NN)
    }

    function Tn(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function hn(NN) {
      for (var nN = 1; nN < arguments.length; nN++) {
        var eN = null != arguments[nN] ? arguments[nN] : {};
        nN % 2 ? Tn(Object(eN), !0).forEach((function(nN) {
          wn(NN, nN, eN[nN])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : Tn(Object(eN)).forEach((function(nN) {
          Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
        }))
      }
      return NN
    }

    function Rn(NN, nN) {
      for (var eN = 0; eN < nN.length; eN++) {
        var tN = nN[eN];
        tN.enumerable = tN.enumerable || !1, tN.configurable = !0, "value" in tN && (tN.writable = !0), Object.defineProperty(NN, Zn(tN.key), tN)
      }
    }

    function Xn(NN, nN, eN) {
      return nN = gn(nN),
        function(NN, nN) {
          if (nN && ("object" === jn(nN) || "function" === typeof nN)) return nN;
          if (void 0 !== nN) throw new TypeError("Derived constructors may only return object or undefined");
          return function(NN) {
            if (void 0 === NN) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return NN
          }(NN)
        }(NN, Yn() ? Reflect.construct(nN, eN || [], gn(NN).constructor) : nN.apply(NN, eN))
    }

    function Yn() {
      try {
        var NN = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (NN) {}
      return (Yn = function() {
        return !!NN
      })()
    }

    function gn(NN) {
      return gn = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(NN) {
        return NN.__proto__ || Object.getPrototypeOf(NN)
      }, gn(NN)
    }

    function Jn(NN, nN) {
      return Jn = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(NN, nN) {
        return NN.__proto__ = nN, NN
      }, Jn(NN, nN)
    }

    function wn(NN, nN, eN) {
      return (nN = Zn(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }

    function Zn(NN) {
      var nN = function(NN, nN) {
        if ("object" != jn(NN) || !NN) return NN;
        var eN = NN[Symbol.toPrimitive];
        if (void 0 !== eN) {
          var tN = eN.call(NN, nN || "default");
          if ("object" != jn(tN)) return tN;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === nN ? String : Number)(NN)
      }(NN, "string");
      return "symbol" == jn(nN) ? nN : nN + ""
    }
    var bn = function(NN) {
      function nN() {
        return function(NN, nN) {
          if (!(NN instanceof nN)) throw new TypeError("Cannot call a class as a function")
        }(this, nN), Xn(this, nN, arguments)
      }
      return function(NN, nN) {
        if ("function" !== typeof nN && null !== nN) throw new TypeError("Super expression must either be null or a function");
        NN.prototype = Object.create(nN && nN.prototype, {
          constructor: {
            value: NN,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(NN, "prototype", {
          writable: !1
        }), nN && Jn(NN, nN)
      }(nN, NN), eN = nN, (ON = [{
        key: "render",
        value: function() {
          var NN = this.props,
            eN = NN.x1,
            ON = NN.x2,
            VN = NN.y1,
            uN = NN.y2,
            KN = NN.className,
            HN = NN.alwaysShow,
            FN = NN.clipPathId;
          (0, Nn.e)(void 0 === HN, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
          var fN = (0, sN.y)(eN),
            rN = (0, sN.y)(ON),
            dN = (0, sN.y)(VN),
            LN = (0, sN.y)(uN),
            BN = this.props.shape;
          if (!fN && !rN && !dN && !LN && !BN) return null;
          var jN = function(NN, nN, eN, tN, ON) {
            var VN = ON.x1,
              uN = ON.x2,
              KN = ON.y1,
              HN = ON.y2,
              FN = ON.xAxis,
              fN = ON.yAxis;
            if (!FN || !fN) return null;
            var rN = (0, AN.c)({
                x: FN.scale,
                y: fN.scale
              }),
              dN = {
                x: NN ? rN.x.apply(VN, {
                  position: "start"
                }) : rN.x.rangeMin,
                y: eN ? rN.y.apply(KN, {
                  position: "start"
                }) : rN.y.rangeMin
              },
              LN = {
                x: nN ? rN.x.apply(uN, {
                  position: "end"
                }) : rN.x.rangeMax,
                y: tN ? rN.y.apply(HN, {
                  position: "end"
                }) : rN.y.rangeMax
              };
            return !(0, qN.c)(ON, "discard") || rN.isInRange(dN) && rN.isInRange(LN) ? (0, AN.n)(dN, LN) : null
          }(fN, rN, dN, LN, this.props);
          if (!jN && !BN) return null;
          var hN = (0, qN.c)(this.props, "hidden") ? "url(#".concat(FN, ")") : void 0;
          return tN.createElement(XN.b, {
            className: (0, TN.c)("recharts-reference-area", KN)
          }, nN.renderRect(BN, hn(hn({
            clipPath: hN
          }, (0, wN.b)(this.props, !0)), jN)), zN.d.renderCallByParent(this.props, jN))
        }
      }]) && Rn(eN.prototype, ON), VN && Rn(eN, VN), Object.defineProperty(eN, "prototype", {
        writable: !1
      }), eN;
      var eN, ON, VN
    }(tN.Component);

    function Gn(NN) {
      return function(NN) {
        if (Array.isArray(NN)) return sn(NN)
      }(NN) || function(NN) {
        if ("undefined" !== typeof Symbol && null != NN[Symbol.iterator] || null != NN["@@iterator"]) return Array.from(NN)
      }(NN) || function(NN, nN) {
        if (!NN) return;
        if ("string" === typeof NN) return sn(NN, nN);
        var eN = Object.prototype.toString.call(NN).slice(8, -1);
        "Object" === eN && NN.constructor && (eN = NN.constructor.name);
        if ("Map" === eN || "Set" === eN) return Array.from(NN);
        if ("Arguments" === eN || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eN)) return sn(NN, nN)
      }(NN) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function sn(NN, nN) {
      (null == nN || nN > NN.length) && (nN = NN.length);
      for (var eN = 0, tN = new Array(nN); eN < nN; eN++) tN[eN] = NN[eN];
      return tN
    }
    wn(bn, "displayName", "ReferenceArea"), wn(bn, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#ccc",
      fillOpacity: .5,
      stroke: "none",
      strokeWidth: 1
    }), wn(bn, "renderRect", (function(NN, nN) {
      return tN.isValidElement(NN) ? tN.cloneElement(NN, nN) : KN()(NN) ? NN(nN) : tN.createElement(iN.b, Bn({}, nN, {
        className: "recharts-reference-area-rect"
      }))
    }));
    var cn = function(NN, nN, eN, tN, ON) {
        var VN = (0, wN.f)(NN, Ln.d),
          uN = (0, wN.f)(NN, dn),
          KN = [].concat(Gn(VN), Gn(uN)),
          HN = (0, wN.f)(NN, bn),
          FN = "".concat(tN, "Id"),
          fN = tN[0],
          rN = nN;
        if (KN.length && (rN = KN.reduce((function(NN, nN) {
            if (nN.props[FN] === eN && (0, qN.c)(nN.props, "extendDomain") && (0, sN.C)(nN.props[fN])) {
              var tN = nN.props[fN];
              return [Math.min(NN[0], tN), Math.max(NN[1], tN)]
            }
            return NN
          }), rN)), HN.length) {
          var dN = "".concat(fN, "1"),
            LN = "".concat(fN, "2");
          rN = HN.reduce((function(NN, nN) {
            if (nN.props[FN] === eN && (0, qN.c)(nN.props, "extendDomain") && (0, sN.C)(nN.props[dN]) && (0, sN.C)(nN.props[LN])) {
              var tN = nN.props[dN],
                ON = nN.props[LN];
              return [Math.min(NN[0], tN, ON), Math.max(NN[1], tN, ON)]
            }
            return NN
          }), rN)
        }
        return ON && ON.length && (rN = ON.reduce((function(NN, nN) {
          return (0, sN.C)(nN) ? [Math.min(NN[0], nN), Math.max(NN[1], nN)] : NN
        }), rN)), rN
      },
      yn = eN(8678),
      Cn = eN(7851),
      Mn = eN(31),
      Dn = new(eN.n(Mn)()),
      pn = "recharts.syncMouseEvents",
      vn = eN(7853);

    function In(NN) {
      return In = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, In(NN)
    }

    function Sn(NN, nN) {
      for (var eN = 0; eN < nN.length; eN++) {
        var tN = nN[eN];
        tN.enumerable = tN.enumerable || !1, tN.configurable = !0, "value" in tN && (tN.writable = !0), Object.defineProperty(NN, Un(tN.key), tN)
      }
    }

    function kn(NN, nN, eN) {
      return (nN = Un(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }

    function Un(NN) {
      var nN = function(NN, nN) {
        if ("object" != In(NN) || !NN) return NN;
        var eN = NN[Symbol.toPrimitive];
        if (void 0 !== eN) {
          var tN = eN.call(NN, nN || "default");
          if ("object" != In(tN)) return tN;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === nN ? String : Number)(NN)
      }(NN, "string");
      return "symbol" == In(nN) ? nN : nN + ""
    }
    var Qn = function() {
      return NN = function NN() {
        ! function(NN, nN) {
          if (!(NN instanceof nN)) throw new TypeError("Cannot call a class as a function")
        }(this, NN), kn(this, "activeIndex", 0), kn(this, "coordinateList", []), kn(this, "layout", "horizontal")
      }, (nN = [{
        key: "setDetails",
        value: function(NN) {
          var nN, eN = NN.coordinateList,
            tN = void 0 === eN ? null : eN,
            ON = NN.container,
            VN = void 0 === ON ? null : ON,
            uN = NN.layout,
            KN = void 0 === uN ? null : uN,
            HN = NN.offset,
            FN = void 0 === HN ? null : HN,
            fN = NN.mouseHandlerCallback,
            rN = void 0 === fN ? null : fN;
          this.coordinateList = null !== (nN = null !== tN && void 0 !== tN ? tN : this.coordinateList) && void 0 !== nN ? nN : [], this.container = null !== VN && void 0 !== VN ? VN : this.container, this.layout = null !== KN && void 0 !== KN ? KN : this.layout, this.offset = null !== FN && void 0 !== FN ? FN : this.offset, this.mouseHandlerCallback = null !== rN && void 0 !== rN ? rN : this.mouseHandlerCallback, this.activeIndex = Math.min(Math.max(this.activeIndex, 0), this.coordinateList.length - 1)
        }
      }, {
        key: "focus",
        value: function() {
          this.spoofMouse()
        }
      }, {
        key: "keyboardEvent",
        value: function(NN) {
          if (0 !== this.coordinateList.length) switch (NN.key) {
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
        value: function(NN) {
          this.activeIndex = NN
        }
      }, {
        key: "spoofMouse",
        value: function() {
          var NN, nN;
          if ("horizontal" === this.layout && 0 !== this.coordinateList.length) {
            var eN = this.container.getBoundingClientRect(),
              tN = eN.x,
              ON = eN.y,
              VN = eN.height,
              uN = this.coordinateList[this.activeIndex].coordinate,
              KN = (null === (NN = window) || void 0 === NN ? void 0 : NN.scrollX) || 0,
              HN = (null === (nN = window) || void 0 === nN ? void 0 : nN.scrollY) || 0,
              FN = tN + uN + KN,
              fN = ON + this.offset.top + VN / 2 + HN;
            this.mouseHandlerCallback({
              pageX: FN,
              pageY: fN
            })
          }
        }
      }]) && Sn(NN.prototype, nN), eN && Sn(NN, eN), Object.defineProperty(NN, "prototype", {
        writable: !1
      }), NN;
      var NN, nN, eN
    }();
    var xn = eN(8734),
      an = eN(8813);

    function Pn(NN) {
      return Pn = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, Pn(NN)
    }
    var En = ["x", "y", "top", "left", "width", "height", "className"];

    function mn() {
      return mn = Object.assign ? Object.assign.bind() : function(NN) {
        for (var nN = 1; nN < arguments.length; nN++) {
          var eN = arguments[nN];
          for (var tN in eN) Object.prototype.hasOwnProperty.call(eN, tN) && (NN[tN] = eN[tN])
        }
        return NN
      }, mn.apply(this, arguments)
    }

    function Wn(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function zn(NN, nN, eN) {
      return (nN = function(NN) {
        var nN = function(NN, nN) {
          if ("object" != Pn(NN) || !NN) return NN;
          var eN = NN[Symbol.toPrimitive];
          if (void 0 !== eN) {
            var tN = eN.call(NN, nN || "default");
            if ("object" != Pn(tN)) return tN;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === nN ? String : Number)(NN)
        }(NN, "string");
        return "symbol" == Pn(nN) ? nN : nN + ""
      }(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }

    function qn(NN, nN) {
      if (null == NN) return {};
      var eN, tN, ON = function(NN, nN) {
        if (null == NN) return {};
        var eN = {};
        for (var tN in NN)
          if (Object.prototype.hasOwnProperty.call(NN, tN)) {
            if (nN.indexOf(tN) >= 0) continue;
            eN[tN] = NN[tN]
          } return eN
      }(NN, nN);
      if (Object.getOwnPropertySymbols) {
        var VN = Object.getOwnPropertySymbols(NN);
        for (tN = 0; tN < VN.length; tN++) eN = VN[tN], nN.indexOf(eN) >= 0 || Object.prototype.propertyIsEnumerable.call(NN, eN) && (ON[eN] = NN[eN])
      }
      return ON
    }
    var An = function(NN, nN, eN, tN, ON, VN) {
        return "M".concat(NN, ",").concat(ON, "v").concat(tN, "M").concat(VN, ",").concat(nN, "h").concat(eN)
      },
      Ne = function(NN) {
        var nN = NN.x,
          eN = void 0 === nN ? 0 : nN,
          ON = NN.y,
          VN = void 0 === ON ? 0 : ON,
          uN = NN.top,
          KN = void 0 === uN ? 0 : uN,
          HN = NN.left,
          FN = void 0 === HN ? 0 : HN,
          fN = NN.width,
          rN = void 0 === fN ? 0 : fN,
          dN = NN.height,
          LN = void 0 === dN ? 0 : dN,
          BN = NN.className,
          jN = function(NN) {
            for (var nN = 1; nN < arguments.length; nN++) {
              var eN = null != arguments[nN] ? arguments[nN] : {};
              nN % 2 ? Wn(Object(eN), !0).forEach((function(nN) {
                zn(NN, nN, eN[nN])
              })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : Wn(Object(eN)).forEach((function(nN) {
                Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
              }))
            }
            return NN
          }({
            x: eN,
            y: VN,
            top: KN,
            left: FN,
            width: rN,
            height: LN
          }, qn(NN, En));
        return (0, sN.C)(eN) && (0, sN.C)(VN) && (0, sN.C)(rN) && (0, sN.C)(LN) && (0, sN.C)(KN) && (0, sN.C)(FN) ? tN.createElement("path", mn({}, (0, wN.b)(jN, !0), {
          className: (0, TN.c)("recharts-cross", BN),
          d: An(eN, VN, rN, LN, KN, FN)
        })) : null
      };

    function ne(NN) {
      var nN = NN.cx,
        eN = NN.cy,
        tN = NN.radius,
        ON = NN.startAngle,
        VN = NN.endAngle;
      return {
        points: [(0, yn.j)(nN, eN, tN, ON), (0, yn.j)(nN, eN, tN, VN)],
        cx: nN,
        cy: eN,
        radius: tN,
        startAngle: ON,
        endAngle: VN
      }
    }
    var ee = eN(8754);

    function te(NN, nN, eN) {
      var tN, ON, VN, uN;
      if ("horizontal" === NN) VN = tN = nN.x, ON = eN.top, uN = eN.top + eN.height;
      else if ("vertical" === NN) uN = ON = nN.y, tN = eN.left, VN = eN.left + eN.width;
      else if (null != nN.cx && null != nN.cy) {
        if ("centric" !== NN) return ne(nN);
        var KN = nN.cx,
          HN = nN.cy,
          FN = nN.innerRadius,
          fN = nN.outerRadius,
          rN = nN.angle,
          dN = (0, yn.j)(KN, HN, FN, rN),
          LN = (0, yn.j)(KN, HN, fN, rN);
        tN = dN.x, ON = dN.y, VN = LN.x, uN = LN.y
      }
      return [{
        x: tN,
        y: ON
      }, {
        x: VN,
        y: uN
      }]
    }

    function Oe(NN) {
      return Oe = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, Oe(NN)
    }

    function Ve(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function ue(NN) {
      for (var nN = 1; nN < arguments.length; nN++) {
        var eN = null != arguments[nN] ? arguments[nN] : {};
        nN % 2 ? Ve(Object(eN), !0).forEach((function(nN) {
          Ke(NN, nN, eN[nN])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : Ve(Object(eN)).forEach((function(nN) {
          Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
        }))
      }
      return NN
    }

    function Ke(NN, nN, eN) {
      return (nN = function(NN) {
        var nN = function(NN, nN) {
          if ("object" != Oe(NN) || !NN) return NN;
          var eN = NN[Symbol.toPrimitive];
          if (void 0 !== eN) {
            var tN = eN.call(NN, nN || "default");
            if ("object" != Oe(tN)) return tN;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === nN ? String : Number)(NN)
        }(NN, "string");
        return "symbol" == Oe(nN) ? nN : nN + ""
      }(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }

    function He(NN) {
      var nN, eN, ON, VN = NN.element,
        uN = NN.tooltipEventType,
        KN = NN.isActive,
        HN = NN.activeCoordinate,
        FN = NN.activePayload,
        fN = NN.offset,
        rN = NN.activeTooltipIndex,
        dN = NN.tooltipAxisBandSize,
        LN = NN.layout,
        BN = NN.chartName,
        jN = null !== (nN = VN.props.cursor) && void 0 !== nN ? nN : null === (eN = VN.type.defaultProps) || void 0 === eN ? void 0 : eN.cursor;
      if (!VN || !jN || !KN || !HN || "ScatterChart" !== BN && "axis" !== uN) return null;
      var hN = an.c;
      if ("ScatterChart" === BN) ON = HN, hN = Ne;
      else if ("BarChart" === BN) ON = function(NN, nN, eN, tN) {
        var ON = tN / 2;
        return {
          stroke: "none",
          fill: "#ccc",
          x: "horizontal" === NN ? nN.x - ON : eN.left + .5,
          y: "horizontal" === NN ? eN.top + .5 : nN.y - ON,
          width: "horizontal" === NN ? tN : eN.width - 1,
          height: "horizontal" === NN ? eN.height - 1 : tN
        }
      }(LN, HN, fN, dN), hN = iN.b;
      else if ("radial" === LN) {
        var RN = ne(HN),
          XN = RN.cx,
          YN = RN.cy,
          gN = RN.radius;
        ON = {
          cx: XN,
          cy: YN,
          startAngle: RN.startAngle,
          endAngle: RN.endAngle,
          innerRadius: gN,
          outerRadius: gN
        }, hN = ee.b
      } else ON = {
        points: te(LN, HN, fN)
      }, hN = an.c;
      var JN = ue(ue(ue(ue({
        stroke: "#ccc",
        pointerEvents: "none"
      }, fN), ON), (0, wN.b)(jN, !1)), {}, {
        payload: FN,
        payloadIndex: rN,
        className: (0, TN.c)("recharts-tooltip-cursor", jN.className)
      });
      return (0, tN.isValidElement)(jN) ? (0, tN.cloneElement)(jN, JN) : (0, tN.createElement)(hN, JN)
    }
    var Fe = eN(8782),
      fe = ["item"],
      re = ["children", "className", "width", "height", "style", "compact", "title", "desc"];

    function de(NN) {
      return de = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, de(NN)
    }

    function Le() {
      return Le = Object.assign ? Object.assign.bind() : function(NN) {
        for (var nN = 1; nN < arguments.length; nN++) {
          var eN = arguments[nN];
          for (var tN in eN) Object.prototype.hasOwnProperty.call(eN, tN) && (NN[tN] = eN[tN])
        }
        return NN
      }, Le.apply(this, arguments)
    }

    function Be(NN, nN) {
      return function(NN) {
        if (Array.isArray(NN)) return NN
      }(NN) || function(NN, nN) {
        var eN = null == NN ? null : "undefined" != typeof Symbol && NN[Symbol.iterator] || NN["@@iterator"];
        if (null != eN) {
          var tN, ON, VN, uN, KN = [],
            HN = !0,
            FN = !1;
          try {
            if (VN = (eN = eN.call(NN)).next, 0 === nN) {
              if (Object(eN) !== eN) return;
              HN = !1
            } else
              for (; !(HN = (tN = VN.call(eN)).done) && (KN.push(tN.value), KN.length !== nN); HN = !0);
          } catch (NN) {
            FN = !0, ON = NN
          } finally {
            try {
              if (!HN && null != eN.return && (uN = eN.return(), Object(uN) !== uN)) return
            } finally {
              if (FN) throw ON
            }
          }
          return KN
        }
      }(NN, nN) || Je(NN, nN) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function je(NN, nN) {
      if (null == NN) return {};
      var eN, tN, ON = function(NN, nN) {
        if (null == NN) return {};
        var eN = {};
        for (var tN in NN)
          if (Object.prototype.hasOwnProperty.call(NN, tN)) {
            if (nN.indexOf(tN) >= 0) continue;
            eN[tN] = NN[tN]
          } return eN
      }(NN, nN);
      if (Object.getOwnPropertySymbols) {
        var VN = Object.getOwnPropertySymbols(NN);
        for (tN = 0; tN < VN.length; tN++) eN = VN[tN], nN.indexOf(eN) >= 0 || Object.prototype.propertyIsEnumerable.call(NN, eN) && (ON[eN] = NN[eN])
      }
      return ON
    }

    function Te(NN, nN) {
      for (var eN = 0; eN < nN.length; eN++) {
        var tN = nN[eN];
        tN.enumerable = tN.enumerable || !1, tN.configurable = !0, "value" in tN && (tN.writable = !0), Object.defineProperty(NN, Ge(tN.key), tN)
      }
    }

    function he(NN, nN, eN) {
      return nN = Xe(nN),
        function(NN, nN) {
          if (nN && ("object" === de(nN) || "function" === typeof nN)) return nN;
          if (void 0 !== nN) throw new TypeError("Derived constructors may only return object or undefined");
          return function(NN) {
            if (void 0 === NN) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return NN
          }(NN)
        }(NN, Re() ? Reflect.construct(nN, eN || [], Xe(NN).constructor) : nN.apply(NN, eN))
    }

    function Re() {
      try {
        var NN = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (NN) {}
      return (Re = function() {
        return !!NN
      })()
    }

    function Xe(NN) {
      return Xe = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(NN) {
        return NN.__proto__ || Object.getPrototypeOf(NN)
      }, Xe(NN)
    }

    function Ye(NN, nN) {
      return Ye = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(NN, nN) {
        return NN.__proto__ = nN, NN
      }, Ye(NN, nN)
    }

    function ge(NN) {
      return function(NN) {
        if (Array.isArray(NN)) return ie(NN)
      }(NN) || function(NN) {
        if ("undefined" !== typeof Symbol && null != NN[Symbol.iterator] || null != NN["@@iterator"]) return Array.from(NN)
      }(NN) || Je(NN) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Je(NN, nN) {
      if (NN) {
        if ("string" === typeof NN) return ie(NN, nN);
        var eN = Object.prototype.toString.call(NN).slice(8, -1);
        return "Object" === eN && NN.constructor && (eN = NN.constructor.name), "Map" === eN || "Set" === eN ? Array.from(NN) : "Arguments" === eN || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eN) ? ie(NN, nN) : void 0
      }
    }

    function ie(NN, nN) {
      (null == nN || nN > NN.length) && (nN = NN.length);
      for (var eN = 0, tN = new Array(nN); eN < nN; eN++) tN[eN] = NN[eN];
      return tN
    }

    function we(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function Ze(NN) {
      for (var nN = 1; nN < arguments.length; nN++) {
        var eN = null != arguments[nN] ? arguments[nN] : {};
        nN % 2 ? we(Object(eN), !0).forEach((function(nN) {
          be(NN, nN, eN[nN])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : we(Object(eN)).forEach((function(nN) {
          Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
        }))
      }
      return NN
    }

    function be(NN, nN, eN) {
      return (nN = Ge(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }

    function Ge(NN) {
      var nN = function(NN, nN) {
        if ("object" != de(NN) || !NN) return NN;
        var eN = NN[Symbol.toPrimitive];
        if (void 0 !== eN) {
          var tN = eN.call(NN, nN || "default");
          if ("object" != de(tN)) return tN;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === nN ? String : Number)(NN)
      }(NN, "string");
      return "symbol" == de(nN) ? nN : nN + ""
    }
    var se = {
        xAxis: ["bottom", "top"],
        yAxis: ["left", "right"]
      },
      ce = {
        width: "100%",
        height: "100%"
      },
      oe = {
        x: 0,
        y: 0
      };

    function ye(NN) {
      return NN
    }
    var Ce = function(NN, nN) {
      var eN = nN.graphicalItems,
        tN = nN.dataStartIndex,
        ON = nN.dataEndIndex,
        VN = (null !== eN && void 0 !== eN ? eN : []).reduce((function(NN, nN) {
          var eN = nN.props.data;
          return eN && eN.length ? [].concat(ge(NN), ge(eN)) : NN
        }), []);
      return VN.length > 0 ? VN : NN && NN.length && (0, sN.C)(tN) && (0, sN.C)(ON) ? NN.slice(tN, ON + 1) : []
    };

    function Me(NN) {
      return "number" === NN ? [0, "auto"] : void 0
    }
    var De = function(NN, nN, eN, tN) {
        var ON = NN.graphicalItems,
          VN = NN.tooltipAxis,
          uN = Ce(nN, NN);
        return eN < 0 || !ON || !ON.length || eN >= uN.length ? null : ON.reduce((function(ON, KN) {
          var HN, FN, fN = null !== (HN = KN.props.data) && void 0 !== HN ? HN : nN;
          if (fN && NN.dataStartIndex + NN.dataEndIndex !== 0 && NN.dataEndIndex - NN.dataStartIndex >= eN && (fN = fN.slice(NN.dataStartIndex, NN.dataEndIndex + 1)), VN.dataKey && !VN.allowDuplicatedCategory) {
            var rN = void 0 === fN ? uN : fN;
            FN = (0, sN.f)(rN, VN.dataKey, tN)
          } else FN = fN && fN[eN] || uN[eN];
          return FN ? [].concat(ge(ON), [(0, GN.X)(KN, FN)]) : ON
        }), [])
      },
      pe = function(NN, nN, eN, tN) {
        var ON = tN || {
            x: NN.chartX,
            y: NN.chartY
          },
          VN = function(NN, nN) {
            return "horizontal" === nN ? NN.x : "vertical" === nN ? NN.y : "centric" === nN ? NN.angle : NN.radius
          }(ON, eN),
          uN = NN.orderedTooltipTicks,
          KN = NN.tooltipAxis,
          HN = NN.tooltipTicks,
          FN = (0, GN.e)(VN, uN, HN, KN);
        if (FN >= 0 && HN) {
          var fN = HN[FN] && HN[FN].value,
            rN = De(NN, nN, FN, fN),
            dN = function(NN, nN, eN, tN) {
              var ON = nN.find((function(NN) {
                return NN && NN.index === eN
              }));
              if (ON) {
                if ("horizontal" === NN) return {
                  x: ON.coordinate,
                  y: tN.y
                };
                if ("vertical" === NN) return {
                  x: tN.x,
                  y: ON.coordinate
                };
                if ("centric" === NN) {
                  var VN = ON.coordinate,
                    uN = tN.radius;
                  return Ze(Ze(Ze({}, tN), (0, yn.j)(tN.cx, tN.cy, uN, VN)), {}, {
                    angle: VN,
                    radius: uN
                  })
                }
                var KN = ON.coordinate,
                  HN = tN.angle;
                return Ze(Ze(Ze({}, tN), (0, yn.j)(tN.cx, tN.cy, KN, HN)), {}, {
                  angle: HN,
                  radius: KN
                })
              }
              return oe
            }(eN, uN, FN, ON);
          return {
            activeTooltipIndex: FN,
            activeLabel: fN,
            activePayload: rN,
            activeCoordinate: dN
          }
        }
        return null
      },
      ve = function(NN, nN) {
        var eN = nN.axes,
          tN = nN.graphicalItems,
          ON = nN.axisType,
          uN = nN.axisIdKey,
          KN = nN.stackGroups,
          HN = nN.dataStartIndex,
          fN = nN.dataEndIndex,
          rN = NN.layout,
          dN = NN.children,
          LN = NN.stackOffset,
          BN = (0, GN.$)(rN, ON);
        return eN.reduce((function(nN, eN) {
          var jN, TN = void 0 !== eN.type.defaultProps ? Ze(Ze({}, eN.type.defaultProps), eN.props) : eN.props,
            hN = TN.type,
            RN = TN.dataKey,
            XN = TN.allowDataOverflow,
            YN = TN.allowDuplicatedCategory,
            gN = TN.scale,
            JN = TN.ticks,
            iN = TN.includeHidden,
            wN = TN[uN];
          if (nN[wN]) return nN;
          var ZN, bN, cN, oN = Ce(NN.data, {
              graphicalItems: tN.filter((function(NN) {
                var nN;
                return (uN in NN.props ? NN.props[uN] : null === (nN = NN.type.defaultProps) || void 0 === nN ? void 0 : nN[uN]) === wN
              })),
              dataStartIndex: HN,
              dataEndIndex: fN
            }),
            yN = oN.length;
          (function(NN, nN, eN) {
            if ("number" === eN && !0 === nN && Array.isArray(NN)) {
              var tN = null === NN || void 0 === NN ? void 0 : NN[0],
                ON = null === NN || void 0 === NN ? void 0 : NN[1];
              if (tN && ON && (0, sN.C)(tN) && (0, sN.C)(ON)) return !0
            }
            return !1
          })(TN.domain, XN, hN) && (ZN = (0, GN.gb)(TN.domain, null, XN), !BN || "number" !== hN && "auto" === gN || (cN = (0, GN.F)(oN, RN, "category")));
          var CN = Me(hN);
          if (!ZN || 0 === ZN.length) {
            var MN, DN = null !== (MN = TN.domain) && void 0 !== MN ? MN : CN;
            if (RN) {
              if (ZN = (0, GN.F)(oN, RN, hN), "category" === hN && BN) {
                var pN = (0, sN.q)(ZN);
                YN && pN ? (bN = ZN, ZN = FN()(0, yN)) : YN || (ZN = (0, GN.cb)(DN, ZN, eN).reduce((function(NN, nN) {
                  return NN.indexOf(nN) >= 0 ? NN : [].concat(ge(NN), [nN])
                }), []))
              } else if ("category" === hN) ZN = YN ? ZN.filter((function(NN) {
                return "" !== NN && !VN()(NN)
              })) : (0, GN.cb)(DN, ZN, eN).reduce((function(NN, nN) {
                return NN.indexOf(nN) >= 0 || "" === nN || VN()(nN) ? NN : [].concat(ge(NN), [nN])
              }), []);
              else if ("number" === hN) {
                var vN = (0, GN.eb)(oN, tN.filter((function(NN) {
                  var nN, eN, tN = uN in NN.props ? NN.props[uN] : null === (nN = NN.type.defaultProps) || void 0 === nN ? void 0 : nN[uN],
                    ON = "hide" in NN.props ? NN.props.hide : null === (eN = NN.type.defaultProps) || void 0 === eN ? void 0 : eN.hide;
                  return tN === wN && (iN || !ON)
                })), RN, ON, rN);
                vN && (ZN = vN)
              }!BN || "number" !== hN && "auto" === gN || (cN = (0, GN.F)(oN, RN, "category"))
            } else ZN = BN ? FN()(0, yN) : KN && KN[wN] && KN[wN].hasStack && "number" === hN ? "expand" === LN ? [0, 1] : (0, GN.K)(KN[wN].stackGroups, HN, fN) : (0, GN.H)(oN, tN.filter((function(NN) {
              var nN = uN in NN.props ? NN.props[uN] : NN.type.defaultProps[uN],
                eN = "hide" in NN.props ? NN.props.hide : NN.type.defaultProps.hide;
              return nN === wN && (iN || !eN)
            })), hN, rN, !0);
            if ("number" === hN) ZN = cn(dN, ZN, wN, ON, JN), DN && (ZN = (0, GN.gb)(DN, ZN, XN));
            else if ("category" === hN && DN) {
              var IN = DN;
              ZN.every((function(NN) {
                return IN.indexOf(NN) >= 0
              })) && (ZN = IN)
            }
          }
          return Ze(Ze({}, nN), {}, be({}, wN, Ze(Ze({}, TN), {}, {
            axisType: ON,
            domain: ZN,
            categoricalDomain: cN,
            duplicateDomain: bN,
            originalDomain: null !== (jN = TN.domain) && void 0 !== jN ? jN : CN,
            isCategorical: BN,
            layout: rN
          })))
        }), {})
      },
      Ie = function(NN, nN) {
        var eN = nN.axisType,
          tN = void 0 === eN ? "xAxis" : eN,
          ON = nN.AxisComp,
          VN = nN.graphicalItems,
          uN = nN.stackGroups,
          KN = nN.dataStartIndex,
          HN = nN.dataEndIndex,
          fN = NN.children,
          dN = "".concat(tN, "Id"),
          LN = (0, wN.f)(fN, ON),
          BN = {};
        return LN && LN.length ? BN = ve(NN, {
          axes: LN,
          graphicalItems: VN,
          axisType: tN,
          axisIdKey: dN,
          stackGroups: uN,
          dataStartIndex: KN,
          dataEndIndex: HN
        }) : VN && VN.length && (BN = function(NN, nN) {
          var eN = nN.graphicalItems,
            tN = nN.Axis,
            ON = nN.axisType,
            VN = nN.axisIdKey,
            uN = nN.stackGroups,
            KN = nN.dataStartIndex,
            HN = nN.dataEndIndex,
            fN = NN.layout,
            dN = NN.children,
            LN = Ce(NN.data, {
              graphicalItems: eN,
              dataStartIndex: KN,
              dataEndIndex: HN
            }),
            BN = LN.length,
            jN = (0, GN.$)(fN, ON),
            TN = -1;
          return eN.reduce((function(NN, nN) {
            var hN, RN = (void 0 !== nN.type.defaultProps ? Ze(Ze({}, nN.type.defaultProps), nN.props) : nN.props)[VN],
              XN = Me("number");
            return NN[RN] ? NN : (TN++, jN ? hN = FN()(0, BN) : uN && uN[RN] && uN[RN].hasStack ? (hN = (0, GN.K)(uN[RN].stackGroups, KN, HN), hN = cn(dN, hN, RN, ON)) : (hN = (0, GN.gb)(XN, (0, GN.H)(LN, eN.filter((function(NN) {
              var nN, eN, tN = VN in NN.props ? NN.props[VN] : null === (nN = NN.type.defaultProps) || void 0 === nN ? void 0 : nN[VN],
                ON = "hide" in NN.props ? NN.props.hide : null === (eN = NN.type.defaultProps) || void 0 === eN ? void 0 : eN.hide;
              return tN === RN && !ON
            })), "number", fN), tN.defaultProps.allowDataOverflow), hN = cn(dN, hN, RN, ON)), Ze(Ze({}, NN), {}, be({}, RN, Ze(Ze({
              axisType: ON
            }, tN.defaultProps), {}, {
              hide: !0,
              orientation: rN()(se, "".concat(ON, ".").concat(TN % 2), null),
              domain: hN,
              originalDomain: XN,
              isCategorical: jN,
              layout: fN
            }))))
          }), {})
        }(NN, {
          Axis: ON,
          graphicalItems: VN,
          axisType: tN,
          axisIdKey: dN,
          stackGroups: uN,
          dataStartIndex: KN,
          dataEndIndex: HN
        })), BN
      },
      Se = function(NN) {
        var nN = NN.children,
          eN = NN.defaultShowTooltip,
          tN = (0, wN.i)(nN, EN),
          ON = 0,
          VN = 0;
        return NN.data && 0 !== NN.data.length && (VN = NN.data.length - 1), tN && tN.props && (tN.props.startIndex >= 0 && (ON = tN.props.startIndex), tN.props.endIndex >= 0 && (VN = tN.props.endIndex)), {
          chartX: 0,
          chartY: 0,
          dataStartIndex: ON,
          dataEndIndex: VN,
          activeTooltipIndex: -1,
          isTooltipActive: Boolean(eN)
        }
      },
      ke = function(NN) {
        return "horizontal" === NN ? {
          numericAxisName: "yAxis",
          cateAxisName: "xAxis"
        } : "vertical" === NN ? {
          numericAxisName: "xAxis",
          cateAxisName: "yAxis"
        } : "centric" === NN ? {
          numericAxisName: "radiusAxis",
          cateAxisName: "angleAxis"
        } : {
          numericAxisName: "angleAxis",
          cateAxisName: "radiusAxis"
        }
      },
      Ue = function(NN, nN) {
        return "xAxis" === nN ? NN[nN].width : "yAxis" === nN ? NN[nN].height : void 0
      },
      Qe = function(NN) {
        var nN = NN.chartName,
          eN = NN.GraphicalChild,
          ON = NN.defaultTooltipEventType,
          uN = void 0 === ON ? "axis" : ON,
          HN = NN.validateTooltipEventTypes,
          FN = void 0 === HN ? ["axis"] : HN,
          fN = NN.axisComponents,
          dN = NN.legendContent,
          BN = NN.formatAxisMap,
          ZN = NN.defaultProps,
          bN = function(NN, nN) {
            var eN = nN.graphicalItems,
              tN = nN.stackGroups,
              ON = nN.offset,
              uN = nN.updateId,
              KN = nN.dataStartIndex,
              HN = nN.dataEndIndex,
              FN = NN.barSize,
              rN = NN.layout,
              dN = NN.barGap,
              LN = NN.barCategoryGap,
              BN = NN.maxBarSize,
              jN = ke(rN),
              TN = jN.numericAxisName,
              RN = jN.cateAxisName,
              XN = function(NN) {
                return !(!NN || !NN.length) && NN.some((function(NN) {
                  var nN = (0, wN.j)(NN && NN.type);
                  return nN && nN.indexOf("Bar") >= 0
                }))
              }(eN),
              YN = [];
            return eN.forEach((function(eN, jN) {
              var gN = Ce(NN.data, {
                  graphicalItems: [eN],
                  dataStartIndex: KN,
                  dataEndIndex: HN
                }),
                JN = void 0 !== eN.type.defaultProps ? Ze(Ze({}, eN.type.defaultProps), eN.props) : eN.props,
                iN = JN.dataKey,
                ZN = JN.maxBarSize,
                bN = JN["".concat(TN, "Id")],
                sN = JN["".concat(RN, "Id")],
                cN = fN.reduce((function(NN, eN) {
                  var tN = nN["".concat(eN.axisType, "Map")],
                    ON = JN["".concat(eN.axisType, "Id")];
                  tN && tN[ON] || "zAxis" === eN.axisType || (0, hN.b)(!1);
                  var VN = tN[ON];
                  return Ze(Ze({}, NN), {}, be(be({}, eN.axisType, VN), "".concat(eN.axisType, "Ticks"), (0, GN.S)(VN)))
                }), {}),
                oN = cN[RN],
                yN = cN["".concat(RN, "Ticks")],
                CN = tN && tN[bN] && tN[bN].hasStack && (0, GN.Q)(eN, tN[bN].stackGroups),
                MN = (0, wN.j)(eN.type).indexOf("Bar") >= 0,
                DN = (0, GN.l)(oN, yN),
                pN = [],
                vN = XN && (0, GN.r)({
                  barSize: FN,
                  stackGroups: tN,
                  totalSize: Ue(cN, RN)
                });
              if (MN) {
                var IN, SN, kN = VN()(ZN) ? BN : ZN,
                  UN = null !== (IN = null !== (SN = (0, GN.l)(oN, yN, !0)) && void 0 !== SN ? SN : kN) && void 0 !== IN ? IN : 0;
                pN = (0, GN.p)({
                  barGap: dN,
                  barCategoryGap: LN,
                  bandSize: UN !== DN ? UN : DN,
                  sizeList: vN[sN],
                  maxBarSize: kN
                }), UN !== DN && (pN = pN.map((function(NN) {
                  return Ze(Ze({}, NN), {}, {
                    position: Ze(Ze({}, NN.position), {}, {
                      offset: NN.position.offset - UN / 2
                    })
                  })
                })))
              }
              var QN = eN && eN.type && eN.type.getComposedData;
              QN && YN.push({
                props: Ze(Ze({}, QN(Ze(Ze({}, cN), {}, {
                  displayedData: gN,
                  props: NN,
                  dataKey: iN,
                  item: eN,
                  bandSize: DN,
                  barPosition: pN,
                  offset: ON,
                  stackedData: CN,
                  layout: rN,
                  dataStartIndex: KN,
                  dataEndIndex: HN
                }))), {}, be(be(be({
                  key: eN.key || "item-".concat(jN)
                }, TN, cN[TN]), RN, cN[RN]), "animationId", uN)),
                childIndex: (0, wN.q)(eN, NN.children),
                item: eN
              })
            })), YN
          },
          cN = function(NN, tN) {
            var ON = NN.props,
              VN = NN.dataStartIndex,
              uN = NN.dataEndIndex,
              KN = NN.updateId;
            if (!(0, wN.s)({
                props: ON
              })) return null;
            var HN = ON.children,
              FN = ON.layout,
              dN = ON.stackOffset,
              jN = ON.data,
              TN = ON.reverseStackOrder,
              hN = ke(FN),
              RN = hN.numericAxisName,
              XN = hN.cateAxisName,
              YN = (0, wN.f)(HN, eN),
              JN = (0, GN.P)(jN, YN, "".concat(RN, "Id"), "".concat(XN, "Id"), dN, TN),
              iN = fN.reduce((function(NN, nN) {
                var eN = "".concat(nN.axisType, "Map");
                return Ze(Ze({}, NN), {}, be({}, eN, Ie(ON, Ze(Ze({}, nN), {}, {
                  graphicalItems: YN,
                  stackGroups: nN.axisType === RN && JN,
                  dataStartIndex: VN,
                  dataEndIndex: uN
                }))))
              }), {}),
              ZN = function(NN, nN) {
                var eN = NN.props,
                  tN = NN.graphicalItems,
                  ON = NN.xAxisMap,
                  VN = void 0 === ON ? {} : ON,
                  uN = NN.yAxisMap,
                  KN = void 0 === uN ? {} : uN,
                  HN = eN.width,
                  FN = eN.height,
                  fN = eN.children,
                  dN = eN.margin || {},
                  LN = (0, wN.i)(fN, EN),
                  BN = (0, wN.i)(fN, gN.b),
                  jN = Object.keys(KN).reduce((function(NN, nN) {
                    var eN = KN[nN],
                      tN = eN.orientation;
                    return eN.mirror || eN.hide ? NN : Ze(Ze({}, NN), {}, be({}, tN, NN[tN] + eN.width))
                  }), {
                    left: dN.left || 0,
                    right: dN.right || 0
                  }),
                  TN = Object.keys(VN).reduce((function(NN, nN) {
                    var eN = VN[nN],
                      tN = eN.orientation;
                    return eN.mirror || eN.hide ? NN : Ze(Ze({}, NN), {}, be({}, tN, rN()(NN, "".concat(tN)) + eN.height))
                  }), {
                    top: dN.top || 0,
                    bottom: dN.bottom || 0
                  }),
                  hN = Ze(Ze({}, TN), jN),
                  RN = hN.bottom;
                LN && (hN.bottom += LN.props.height || EN.defaultProps.height), BN && nN && (hN = (0, GN.c)(hN, tN, eN, nN));
                var XN = HN - hN.left - hN.right,
                  YN = FN - hN.top - hN.bottom;
                return Ze(Ze({
                  brushBottom: RN
                }, hN), {}, {
                  width: Math.max(XN, 0),
                  height: Math.max(YN, 0)
                })
              }(Ze(Ze({}, iN), {}, {
                props: ON,
                graphicalItems: YN
              }), null === tN || void 0 === tN ? void 0 : tN.legendBBox);
            Object.keys(iN).forEach((function(NN) {
              iN[NN] = BN(ON, iN[NN], ZN, NN.replace("Map", ""), nN)
            }));
            var cN = function(NN) {
                var nN = (0, sN.h)(NN),
                  eN = (0, GN.S)(nN, !1, !0);
                return {
                  tooltipTicks: eN,
                  orderedTooltipTicks: LN()(eN, (function(NN) {
                    return NN.coordinate
                  })),
                  tooltipAxis: nN,
                  tooltipAxisBandSize: (0, GN.l)(nN, eN)
                }
              }(iN["".concat(XN, "Map")]),
              oN = bN(ON, Ze(Ze({}, iN), {}, {
                dataStartIndex: VN,
                dataEndIndex: uN,
                updateId: KN,
                graphicalItems: YN,
                stackGroups: JN,
                offset: ZN
              }));
            return Ze(Ze({
              formattedGraphicalItems: oN,
              graphicalItems: YN,
              offset: ZN,
              stackGroups: JN
            }, cN), iN)
          },
          oN = function(NN) {
            function eN(NN) {
              var ON, uN, HN;
              return function(NN, nN) {
                if (!(NN instanceof nN)) throw new TypeError("Cannot call a class as a function")
              }(this, eN), be(HN = he(this, eN, [NN]), "eventEmitterSymbol", Symbol("rechartsEventEmitter")), be(HN, "accessibilityManager", new Qn), be(HN, "handleLegendBBoxUpdate", (function(NN) {
                if (NN) {
                  var nN = HN.state,
                    eN = nN.dataStartIndex,
                    tN = nN.dataEndIndex,
                    ON = nN.updateId;
                  HN.setState(Ze({
                    legendBBox: NN
                  }, cN({
                    props: HN.props,
                    dataStartIndex: eN,
                    dataEndIndex: tN,
                    updateId: ON
                  }, Ze(Ze({}, HN.state), {}, {
                    legendBBox: NN
                  }))))
                }
              })), be(HN, "handleReceiveSyncEvent", (function(NN, nN, eN) {
                if (HN.props.syncId === NN) {
                  if (eN === HN.eventEmitterSymbol && "function" !== typeof HN.props.syncMethod) return;
                  HN.applySyncEvent(nN)
                }
              })), be(HN, "handleBrushChange", (function(NN) {
                var nN = NN.startIndex,
                  eN = NN.endIndex;
                if (nN !== HN.state.dataStartIndex || eN !== HN.state.dataEndIndex) {
                  var tN = HN.state.updateId;
                  HN.setState((function() {
                    return Ze({
                      dataStartIndex: nN,
                      dataEndIndex: eN
                    }, cN({
                      props: HN.props,
                      dataStartIndex: nN,
                      dataEndIndex: eN,
                      updateId: tN
                    }, HN.state))
                  })), HN.triggerSyncEvent({
                    dataStartIndex: nN,
                    dataEndIndex: eN
                  })
                }
              })), be(HN, "handleMouseEnter", (function(NN) {
                var nN = HN.getMouseInfo(NN);
                if (nN) {
                  var eN = Ze(Ze({}, nN), {}, {
                    isTooltipActive: !0
                  });
                  HN.setState(eN), HN.triggerSyncEvent(eN);
                  var tN = HN.props.onMouseEnter;
                  KN()(tN) && tN(eN, NN)
                }
              })), be(HN, "triggeredAfterMouseMove", (function(NN) {
                var nN = HN.getMouseInfo(NN),
                  eN = nN ? Ze(Ze({}, nN), {}, {
                    isTooltipActive: !0
                  }) : {
                    isTooltipActive: !1
                  };
                HN.setState(eN), HN.triggerSyncEvent(eN);
                var tN = HN.props.onMouseMove;
                KN()(tN) && tN(eN, NN)
              })), be(HN, "handleItemMouseEnter", (function(NN) {
                HN.setState((function() {
                  return {
                    isTooltipActive: !0,
                    activeItem: NN,
                    activePayload: NN.tooltipPayload,
                    activeCoordinate: NN.tooltipPosition || {
                      x: NN.cx,
                      y: NN.cy
                    }
                  }
                }))
              })), be(HN, "handleItemMouseLeave", (function() {
                HN.setState((function() {
                  return {
                    isTooltipActive: !1
                  }
                }))
              })), be(HN, "handleMouseMove", (function(NN) {
                NN.persist(), HN.throttleTriggeredAfterMouseMove(NN)
              })), be(HN, "handleMouseLeave", (function(NN) {
                HN.throttleTriggeredAfterMouseMove.cancel();
                var nN = {
                  isTooltipActive: !1
                };
                HN.setState(nN), HN.triggerSyncEvent(nN);
                var eN = HN.props.onMouseLeave;
                KN()(eN) && eN(nN, NN)
              })), be(HN, "handleOuterEvent", (function(NN) {
                var nN, eN = (0, wN.l)(NN),
                  tN = rN()(HN.props, "".concat(eN));
                eN && KN()(tN) && tN(null !== (nN = /.*touch.*/i.test(eN) ? HN.getMouseInfo(NN.changedTouches[0]) : HN.getMouseInfo(NN)) && void 0 !== nN ? nN : {}, NN)
              })), be(HN, "handleClick", (function(NN) {
                var nN = HN.getMouseInfo(NN);
                if (nN) {
                  var eN = Ze(Ze({}, nN), {}, {
                    isTooltipActive: !0
                  });
                  HN.setState(eN), HN.triggerSyncEvent(eN);
                  var tN = HN.props.onClick;
                  KN()(tN) && tN(eN, NN)
                }
              })), be(HN, "handleMouseDown", (function(NN) {
                var nN = HN.props.onMouseDown;
                KN()(nN) && nN(HN.getMouseInfo(NN), NN)
              })), be(HN, "handleMouseUp", (function(NN) {
                var nN = HN.props.onMouseUp;
                KN()(nN) && nN(HN.getMouseInfo(NN), NN)
              })), be(HN, "handleTouchMove", (function(NN) {
                null != NN.changedTouches && NN.changedTouches.length > 0 && HN.throttleTriggeredAfterMouseMove(NN.changedTouches[0])
              })), be(HN, "handleTouchStart", (function(NN) {
                null != NN.changedTouches && NN.changedTouches.length > 0 && HN.handleMouseDown(NN.changedTouches[0])
              })), be(HN, "handleTouchEnd", (function(NN) {
                null != NN.changedTouches && NN.changedTouches.length > 0 && HN.handleMouseUp(NN.changedTouches[0])
              })), be(HN, "handleDoubleClick", (function(NN) {
                var nN = HN.props.onDoubleClick;
                KN()(nN) && nN(HN.getMouseInfo(NN), NN)
              })), be(HN, "handleContextMenu", (function(NN) {
                var nN = HN.props.onContextMenu;
                KN()(nN) && nN(HN.getMouseInfo(NN), NN)
              })), be(HN, "triggerSyncEvent", (function(NN) {
                void 0 !== HN.props.syncId && Dn.emit(pn, HN.props.syncId, NN, HN.eventEmitterSymbol)
              })), be(HN, "applySyncEvent", (function(NN) {
                var nN = HN.props,
                  eN = nN.layout,
                  tN = nN.syncMethod,
                  ON = HN.state.updateId,
                  VN = NN.dataStartIndex,
                  uN = NN.dataEndIndex;
                if (void 0 !== NN.dataStartIndex || void 0 !== NN.dataEndIndex) HN.setState(Ze({
                  dataStartIndex: VN,
                  dataEndIndex: uN
                }, cN({
                  props: HN.props,
                  dataStartIndex: VN,
                  dataEndIndex: uN,
                  updateId: ON
                }, HN.state)));
                else if (void 0 !== NN.activeTooltipIndex) {
                  var KN = NN.chartX,
                    FN = NN.chartY,
                    fN = NN.activeTooltipIndex,
                    rN = HN.state,
                    dN = rN.offset,
                    LN = rN.tooltipTicks;
                  if (!dN) return;
                  if ("function" === typeof tN) fN = tN(LN, NN);
                  else if ("value" === tN) {
                    fN = -1;
                    for (var BN = 0; BN < LN.length; BN++)
                      if (LN[BN].value === NN.activeLabel) {
                        fN = BN;
                        break
                      }
                  }
                  var jN = Ze(Ze({}, dN), {}, {
                      x: dN.left,
                      y: dN.top
                    }),
                    TN = Math.min(KN, jN.x + jN.width),
                    hN = Math.min(FN, jN.y + jN.height),
                    RN = LN[fN] && LN[fN].value,
                    XN = De(HN.state, HN.props.data, fN),
                    YN = LN[fN] ? {
                      x: "horizontal" === eN ? LN[fN].coordinate : TN,
                      y: "horizontal" === eN ? hN : LN[fN].coordinate
                    } : oe;
                  HN.setState(Ze(Ze({}, NN), {}, {
                    activeLabel: RN,
                    activeCoordinate: YN,
                    activePayload: XN,
                    activeTooltipIndex: fN
                  }))
                } else HN.setState(NN)
              })), be(HN, "renderCursor", (function(NN) {
                var eN, ON = HN.state,
                  VN = ON.isTooltipActive,
                  uN = ON.activeCoordinate,
                  KN = ON.activePayload,
                  FN = ON.offset,
                  fN = ON.activeTooltipIndex,
                  rN = ON.tooltipAxisBandSize,
                  dN = HN.getTooltipEventType(),
                  LN = null !== (eN = NN.props.active) && void 0 !== eN ? eN : VN,
                  BN = HN.props.layout,
                  jN = NN.key || "_recharts-cursor";
                return tN.createElement(He, {
                  key: jN,
                  activeCoordinate: uN,
                  activePayload: KN,
                  activeTooltipIndex: fN,
                  chartName: nN,
                  element: NN,
                  isActive: LN,
                  layout: BN,
                  offset: FN,
                  tooltipAxisBandSize: rN,
                  tooltipEventType: dN
                })
              })), be(HN, "renderPolarAxis", (function(NN, nN, eN) {
                var ON = rN()(NN, "type.axisType"),
                  VN = rN()(HN.state, "".concat(ON, "Map")),
                  uN = NN.type.defaultProps,
                  KN = void 0 !== uN ? Ze(Ze({}, uN), NN.props) : NN.props,
                  FN = VN && VN[KN["".concat(ON, "Id")]];
                return (0, tN.cloneElement)(NN, Ze(Ze({}, FN), {}, {
                  className: (0, TN.c)(ON, FN.className),
                  key: NN.key || "".concat(nN, "-").concat(eN),
                  ticks: (0, GN.S)(FN, !0)
                }))
              })), be(HN, "renderPolarGrid", (function(NN) {
                var nN = NN.props,
                  eN = nN.radialLines,
                  ON = nN.polarAngles,
                  VN = nN.polarRadius,
                  uN = HN.state,
                  KN = uN.radiusAxisMap,
                  FN = uN.angleAxisMap,
                  fN = (0, sN.h)(KN),
                  rN = (0, sN.h)(FN),
                  dN = rN.cx,
                  LN = rN.cy,
                  BN = rN.innerRadius,
                  jN = rN.outerRadius;
                return (0, tN.cloneElement)(NN, {
                  polarAngles: Array.isArray(ON) ? ON : (0, GN.S)(rN, !0).map((function(NN) {
                    return NN.coordinate
                  })),
                  polarRadius: Array.isArray(VN) ? VN : (0, GN.S)(fN, !0).map((function(NN) {
                    return NN.coordinate
                  })),
                  cx: dN,
                  cy: LN,
                  innerRadius: BN,
                  outerRadius: jN,
                  key: NN.key || "polar-grid",
                  radialLines: eN
                })
              })), be(HN, "renderLegend", (function() {
                var NN = HN.state.formattedGraphicalItems,
                  nN = HN.props,
                  eN = nN.children,
                  ON = nN.width,
                  VN = nN.height,
                  uN = HN.props.margin || {},
                  KN = ON - (uN.left || 0) - (uN.right || 0),
                  FN = (0, WN.e)({
                    children: eN,
                    formattedGraphicalItems: NN,
                    legendWidth: KN,
                    legendContent: dN
                  });
                if (!FN) return null;
                var fN = FN.item,
                  rN = je(FN, fe);
                return (0, tN.cloneElement)(fN, Ze(Ze({}, rN), {}, {
                  chartWidth: ON,
                  chartHeight: VN,
                  margin: uN,
                  onBBoxUpdate: HN.handleLegendBBoxUpdate
                }))
              })), be(HN, "renderTooltip", (function() {
                var NN, nN = HN.props,
                  eN = nN.children,
                  ON = nN.accessibilityLayer,
                  VN = (0, wN.i)(eN, YN.c);
                if (!VN) return null;
                var uN = HN.state,
                  KN = uN.isTooltipActive,
                  FN = uN.activeCoordinate,
                  fN = uN.activePayload,
                  rN = uN.activeLabel,
                  dN = uN.offset,
                  LN = null !== (NN = VN.props.active) && void 0 !== NN ? NN : KN;
                return (0, tN.cloneElement)(VN, {
                  viewBox: Ze(Ze({}, dN), {}, {
                    x: dN.left,
                    y: dN.top
                  }),
                  active: LN,
                  label: rN,
                  payload: LN ? fN : [],
                  coordinate: FN,
                  accessibilityLayer: ON
                })
              })), be(HN, "renderBrush", (function(NN) {
                var nN = HN.props,
                  eN = nN.margin,
                  ON = nN.data,
                  VN = HN.state,
                  uN = VN.offset,
                  KN = VN.dataStartIndex,
                  FN = VN.dataEndIndex,
                  fN = VN.updateId;
                return (0, tN.cloneElement)(NN, {
                  key: NN.key || "_recharts-brush",
                  onChange: (0, GN.h)(HN.handleBrushChange, NN.props.onChange),
                  data: ON,
                  x: (0, sN.C)(NN.props.x) ? NN.props.x : uN.left,
                  y: (0, sN.C)(NN.props.y) ? NN.props.y : uN.top + uN.height + uN.brushBottom - (eN.bottom || 0),
                  width: (0, sN.C)(NN.props.width) ? NN.props.width : uN.width,
                  startIndex: KN,
                  endIndex: FN,
                  updateId: "brush-".concat(fN)
                })
              })), be(HN, "renderReferenceElement", (function(NN, nN, eN) {
                if (!NN) return null;
                var ON = HN.clipPathId,
                  VN = HN.state,
                  uN = VN.xAxisMap,
                  KN = VN.yAxisMap,
                  FN = VN.offset,
                  fN = NN.type.defaultProps || {},
                  rN = NN.props,
                  dN = rN.xAxisId,
                  LN = void 0 === dN ? fN.xAxisId : dN,
                  BN = rN.yAxisId,
                  jN = void 0 === BN ? fN.yAxisId : BN;
                return (0, tN.cloneElement)(NN, {
                  key: NN.key || "".concat(nN, "-").concat(eN),
                  xAxis: uN[LN],
                  yAxis: KN[jN],
                  viewBox: {
                    x: FN.left,
                    y: FN.top,
                    width: FN.width,
                    height: FN.height
                  },
                  clipPathId: ON
                })
              })), be(HN, "renderActivePoints", (function(NN) {
                var nN = NN.item,
                  tN = NN.activePoint,
                  ON = NN.basePoint,
                  VN = NN.childIndex,
                  uN = NN.isRange,
                  KN = [],
                  HN = nN.props.key,
                  FN = void 0 !== nN.item.type.defaultProps ? Ze(Ze({}, nN.item.type.defaultProps), nN.item.props) : nN.item.props,
                  fN = FN.activeDot,
                  rN = Ze(Ze({
                    index: VN,
                    dataKey: FN.dataKey,
                    cx: tN.x,
                    cy: tN.y,
                    r: 4,
                    fill: (0, GN.L)(nN.item),
                    strokeWidth: 2,
                    stroke: "#fff",
                    payload: tN.payload,
                    value: tN.value
                  }, (0, wN.b)(fN, !1)), (0, vn.k)(fN));
                return KN.push(eN.renderActiveDot(fN, rN, "".concat(HN, "-activePoint-").concat(VN))), ON ? KN.push(eN.renderActiveDot(fN, Ze(Ze({}, rN), {}, {
                  cx: ON.x,
                  cy: ON.y
                }), "".concat(HN, "-basePoint-").concat(VN))) : uN && KN.push(null), KN
              })), be(HN, "renderGraphicChild", (function(NN, nN, eN) {
                var ON = HN.filterFormatItem(NN, nN, eN);
                if (!ON) return null;
                var uN = HN.getTooltipEventType(),
                  KN = HN.state,
                  FN = KN.isTooltipActive,
                  fN = KN.tooltipAxis,
                  rN = KN.activeTooltipIndex,
                  dN = KN.activeLabel,
                  LN = HN.props.children,
                  BN = (0, wN.i)(LN, YN.c),
                  jN = ON.props,
                  TN = jN.points,
                  hN = jN.isRange,
                  RN = jN.baseLine,
                  XN = void 0 !== ON.item.type.defaultProps ? Ze(Ze({}, ON.item.type.defaultProps), ON.item.props) : ON.item.props,
                  gN = XN.activeDot,
                  JN = XN.hide,
                  iN = XN.activeBar,
                  ZN = XN.activeShape,
                  bN = Boolean(!JN && FN && BN && (gN || iN || ZN)),
                  cN = {};
                "axis" !== uN && BN && "click" === BN.props.trigger ? cN = {
                  onClick: (0, GN.h)(HN.handleItemMouseEnter, NN.props.onClick)
                } : "axis" !== uN && (cN = {
                  onMouseLeave: (0, GN.h)(HN.handleItemMouseLeave, NN.props.onMouseLeave),
                  onMouseEnter: (0, GN.h)(HN.handleItemMouseEnter, NN.props.onMouseEnter)
                });
                var oN = (0, tN.cloneElement)(NN, Ze(Ze({}, ON.props), cN));
                if (bN) {
                  if (!(rN >= 0)) {
                    var yN, CN = (null !== (yN = HN.getItemByXY(HN.state.activeCoordinate)) && void 0 !== yN ? yN : {
                        graphicalItem: oN
                      }).graphicalItem,
                      MN = CN.item,
                      DN = void 0 === MN ? NN : MN,
                      pN = CN.childIndex,
                      vN = Ze(Ze(Ze({}, ON.props), cN), {}, {
                        activeIndex: pN
                      });
                    return [(0, tN.cloneElement)(DN, vN), null, null]
                  }
                  var IN, SN;
                  if (fN.dataKey && !fN.allowDuplicatedCategory) {
                    var kN = "function" === typeof fN.dataKey ? function(NN) {
                      return "function" === typeof fN.dataKey ? fN.dataKey(NN.payload) : null
                    } : "payload.".concat(fN.dataKey.toString());
                    IN = (0, sN.f)(TN, kN, dN), SN = hN && RN && (0, sN.f)(RN, kN, dN)
                  } else IN = null === TN || void 0 === TN ? void 0 : TN[rN], SN = hN && RN && RN[rN];
                  if (ZN || iN) {
                    var UN = void 0 !== NN.props.activeIndex ? NN.props.activeIndex : rN;
                    return [(0, tN.cloneElement)(NN, Ze(Ze(Ze({}, ON.props), cN), {}, {
                      activeIndex: UN
                    })), null, null]
                  }
                  if (!VN()(IN)) return [oN].concat(ge(HN.renderActivePoints({
                    item: ON,
                    activePoint: IN,
                    basePoint: SN,
                    childIndex: rN,
                    isRange: hN
                  })))
                }
                return hN ? [oN, null, null] : [oN, null]
              })), be(HN, "renderCustomized", (function(NN, nN, eN) {
                return (0, tN.cloneElement)(NN, Ze(Ze({
                  key: "recharts-customized-".concat(eN)
                }, HN.props), HN.state))
              })), be(HN, "renderMap", {
                CartesianGrid: {
                  handler: ye,
                  once: !0
                },
                ReferenceArea: {
                  handler: HN.renderReferenceElement
                },
                ReferenceLine: {
                  handler: ye
                },
                ReferenceDot: {
                  handler: HN.renderReferenceElement
                },
                XAxis: {
                  handler: ye
                },
                YAxis: {
                  handler: ye
                },
                Brush: {
                  handler: HN.renderBrush,
                  once: !0
                },
                Bar: {
                  handler: HN.renderGraphicChild
                },
                Line: {
                  handler: HN.renderGraphicChild
                },
                Area: {
                  handler: HN.renderGraphicChild
                },
                Radar: {
                  handler: HN.renderGraphicChild
                },
                RadialBar: {
                  handler: HN.renderGraphicChild
                },
                Scatter: {
                  handler: HN.renderGraphicChild
                },
                Pie: {
                  handler: HN.renderGraphicChild
                },
                Funnel: {
                  handler: HN.renderGraphicChild
                },
                Tooltip: {
                  handler: HN.renderCursor,
                  once: !0
                },
                PolarGrid: {
                  handler: HN.renderPolarGrid,
                  once: !0
                },
                PolarAngleAxis: {
                  handler: HN.renderPolarAxis
                },
                PolarRadiusAxis: {
                  handler: HN.renderPolarAxis
                },
                Customized: {
                  handler: HN.renderCustomized
                }
              }), HN.clipPathId = "".concat(null !== (ON = NN.id) && void 0 !== ON ? ON : (0, sN.K)("recharts"), "-clip"), HN.throttleTriggeredAfterMouseMove = jN()(HN.triggeredAfterMouseMove, null !== (uN = NN.throttleDelay) && void 0 !== uN ? uN : 1e3 / 60), HN.state = {}, HN
            }
            return function(NN, nN) {
              if ("function" !== typeof nN && null !== nN) throw new TypeError("Super expression must either be null or a function");
              NN.prototype = Object.create(nN && nN.prototype, {
                constructor: {
                  value: NN,
                  writable: !0,
                  configurable: !0
                }
              }), Object.defineProperty(NN, "prototype", {
                writable: !1
              }), nN && Ye(NN, nN)
            }(eN, NN), ON = eN, HN = [{
              key: "componentDidMount",
              value: function() {
                var NN, nN;
                this.addListener(), this.accessibilityManager.setDetails({
                  container: this.container,
                  offset: {
                    left: null !== (NN = this.props.margin.left) && void 0 !== NN ? NN : 0,
                    top: null !== (nN = this.props.margin.top) && void 0 !== nN ? nN : 0
                  },
                  coordinateList: this.state.tooltipTicks,
                  mouseHandlerCallback: this.triggeredAfterMouseMove,
                  layout: this.props.layout
                }), this.displayDefaultTooltip()
              }
            }, {
              key: "displayDefaultTooltip",
              value: function() {
                var NN = this.props,
                  nN = NN.children,
                  eN = NN.data,
                  tN = NN.height,
                  ON = NN.layout,
                  VN = (0, wN.i)(nN, YN.c);
                if (VN) {
                  var uN = VN.props.defaultIndex;
                  if (!("number" !== typeof uN || uN < 0 || uN > this.state.tooltipTicks.length - 1)) {
                    var KN = this.state.tooltipTicks[uN] && this.state.tooltipTicks[uN].value,
                      HN = De(this.state, eN, uN, KN),
                      FN = this.state.tooltipTicks[uN].coordinate,
                      fN = (this.state.offset.top + tN) / 2,
                      rN = "horizontal" === ON ? {
                        x: FN,
                        y: fN
                      } : {
                        y: FN,
                        x: fN
                      },
                      dN = this.state.formattedGraphicalItems.find((function(NN) {
                        return "Scatter" === NN.item.type.name
                      }));
                    dN && (rN = Ze(Ze({}, rN), dN.props.points[uN].tooltipPosition), HN = dN.props.points[uN].tooltipPayload);
                    var LN = {
                      activeTooltipIndex: uN,
                      isTooltipActive: !0,
                      activeLabel: KN,
                      activePayload: HN,
                      activeCoordinate: rN
                    };
                    this.setState(LN), this.renderCursor(VN), this.accessibilityManager.setIndex(uN)
                  }
                }
              }
            }, {
              key: "getSnapshotBeforeUpdate",
              value: function(NN, nN) {
                return this.props.accessibilityLayer ? (this.state.tooltipTicks !== nN.tooltipTicks && this.accessibilityManager.setDetails({
                  coordinateList: this.state.tooltipTicks
                }), this.props.layout !== NN.layout && this.accessibilityManager.setDetails({
                  layout: this.props.layout
                }), this.props.margin !== NN.margin && this.accessibilityManager.setDetails({
                  offset: {
                    left: null !== (eN = this.props.margin.left) && void 0 !== eN ? eN : 0,
                    top: null !== (tN = this.props.margin.top) && void 0 !== tN ? tN : 0
                  }
                }), null) : null;
                var eN, tN
              }
            }, {
              key: "componentDidUpdate",
              value: function(NN) {
                (0, wN.o)([(0, wN.i)(NN.children, YN.c)], [(0, wN.i)(this.props.children, YN.c)]) || this.displayDefaultTooltip()
              }
            }, {
              key: "componentWillUnmount",
              value: function() {
                this.removeListener(), this.throttleTriggeredAfterMouseMove.cancel()
              }
            }, {
              key: "getTooltipEventType",
              value: function() {
                var NN = (0, wN.i)(this.props.children, YN.c);
                if (NN && "boolean" === typeof NN.props.shared) {
                  var nN = NN.props.shared ? "axis" : "item";
                  return FN.indexOf(nN) >= 0 ? nN : uN
                }
                return uN
              }
            }, {
              key: "getMouseInfo",
              value: function(NN) {
                if (!this.container) return null;
                var nN = this.container,
                  eN = nN.getBoundingClientRect(),
                  tN = (0, mN.d)(eN),
                  ON = {
                    chartX: Math.round(NN.pageX - tN.left),
                    chartY: Math.round(NN.pageY - tN.top)
                  },
                  VN = eN.width / nN.offsetWidth || 1,
                  uN = this.inRange(ON.chartX, ON.chartY, VN);
                if (!uN) return null;
                var KN = this.state,
                  HN = KN.xAxisMap,
                  FN = KN.yAxisMap,
                  fN = this.getTooltipEventType(),
                  rN = pe(this.state, this.props.data, this.props.layout, uN);
                if ("axis" !== fN && HN && FN) {
                  var dN = (0, sN.h)(HN).scale,
                    LN = (0, sN.h)(FN).scale,
                    BN = dN && dN.invert ? dN.invert(ON.chartX) : null,
                    jN = LN && LN.invert ? LN.invert(ON.chartY) : null;
                  return Ze(Ze({}, ON), {}, {
                    xValue: BN,
                    yValue: jN
                  }, rN)
                }
                return rN ? Ze(Ze({}, ON), rN) : null
              }
            }, {
              key: "inRange",
              value: function(NN, nN) {
                var eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
                  tN = this.props.layout,
                  ON = NN / eN,
                  VN = nN / eN;
                if ("horizontal" === tN || "vertical" === tN) {
                  var uN = this.state.offset;
                  return ON >= uN.left && ON <= uN.left + uN.width && VN >= uN.top && VN <= uN.top + uN.height ? {
                    x: ON,
                    y: VN
                  } : null
                }
                var KN = this.state,
                  HN = KN.angleAxisMap,
                  FN = KN.radiusAxisMap;
                if (HN && FN) {
                  var fN = (0, sN.h)(HN);
                  return (0, yn.f)({
                    x: ON,
                    y: VN
                  }, fN)
                }
                return null
              }
            }, {
              key: "parseEventsOfWrapper",
              value: function() {
                var NN = this.props.children,
                  nN = this.getTooltipEventType(),
                  eN = (0, wN.i)(NN, YN.c),
                  tN = {};
                return eN && "axis" === nN && (tN = "click" === eN.props.trigger ? {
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
                }), Ze(Ze({}, (0, vn.k)(this.props, this.handleOuterEvent)), tN)
              }
            }, {
              key: "addListener",
              value: function() {
                Dn.on(pn, this.handleReceiveSyncEvent)
              }
            }, {
              key: "removeListener",
              value: function() {
                Dn.removeListener(pn, this.handleReceiveSyncEvent)
              }
            }, {
              key: "filterFormatItem",
              value: function(NN, nN, eN) {
                for (var tN = this.state.formattedGraphicalItems, ON = 0, VN = tN.length; ON < VN; ON++) {
                  var uN = tN[ON];
                  if (uN.item === NN || uN.props.key === NN.key || nN === (0, wN.j)(uN.item.type) && eN === uN.childIndex) return uN
                }
                return null
              }
            }, {
              key: "renderClipPath",
              value: function() {
                var NN = this.clipPathId,
                  nN = this.state.offset,
                  eN = nN.left,
                  ON = nN.top,
                  VN = nN.height,
                  uN = nN.width;
                return tN.createElement("defs", null, tN.createElement("clipPath", {
                  id: NN
                }, tN.createElement("rect", {
                  x: eN,
                  y: ON,
                  height: VN,
                  width: uN
                })))
              }
            }, {
              key: "getXScales",
              value: function() {
                var NN = this.state.xAxisMap;
                return NN ? Object.entries(NN).reduce((function(NN, nN) {
                  var eN = Be(nN, 2),
                    tN = eN[0],
                    ON = eN[1];
                  return Ze(Ze({}, NN), {}, be({}, tN, ON.scale))
                }), {}) : null
              }
            }, {
              key: "getYScales",
              value: function() {
                var NN = this.state.yAxisMap;
                return NN ? Object.entries(NN).reduce((function(NN, nN) {
                  var eN = Be(nN, 2),
                    tN = eN[0],
                    ON = eN[1];
                  return Ze(Ze({}, NN), {}, be({}, tN, ON.scale))
                }), {}) : null
              }
            }, {
              key: "getXScaleByAxisId",
              value: function(NN) {
                var nN;
                return null === (nN = this.state.xAxisMap) || void 0 === nN || null === (nN = nN[NN]) || void 0 === nN ? void 0 : nN.scale
              }
            }, {
              key: "getYScaleByAxisId",
              value: function(NN) {
                var nN;
                return null === (nN = this.state.yAxisMap) || void 0 === nN || null === (nN = nN[NN]) || void 0 === nN ? void 0 : nN.scale
              }
            }, {
              key: "getItemByXY",
              value: function(NN) {
                var nN = this.state,
                  eN = nN.formattedGraphicalItems,
                  tN = nN.activeItem;
                if (eN && eN.length)
                  for (var ON = 0, VN = eN.length; ON < VN; ON++) {
                    var uN = eN[ON],
                      KN = uN.props,
                      HN = uN.item,
                      FN = void 0 !== HN.type.defaultProps ? Ze(Ze({}, HN.type.defaultProps), HN.props) : HN.props,
                      fN = (0, wN.j)(HN.type);
                    if ("Bar" === fN) {
                      var rN = (KN.data || []).find((function(nN) {
                        return (0, iN.d)(NN, nN)
                      }));
                      if (rN) return {
                        graphicalItem: uN,
                        payload: rN
                      }
                    } else if ("RadialBar" === fN) {
                      var dN = (KN.data || []).find((function(nN) {
                        return (0, yn.f)(NN, nN)
                      }));
                      if (dN) return {
                        graphicalItem: uN,
                        payload: dN
                      }
                    } else if ((0, xn.h)(uN, tN) || (0, xn.l)(uN, tN) || (0, xn.o)(uN, tN)) {
                      var LN = (0, xn.f)({
                          graphicalItem: uN,
                          activeTooltipItem: tN,
                          itemData: FN.data
                        }),
                        BN = void 0 === FN.activeIndex ? LN : FN.activeIndex;
                      return {
                        graphicalItem: Ze(Ze({}, uN), {}, {
                          childIndex: BN
                        }),
                        payload: (0, xn.o)(uN, tN) ? FN.data[LN] : uN.props.data[LN]
                      }
                    }
                  }
                return null
              }
            }, {
              key: "render",
              value: function() {
                var NN = this;
                if (!(0, wN.s)(this)) return null;
                var nN, eN, ON = this.props,
                  VN = ON.children,
                  uN = ON.className,
                  KN = ON.width,
                  HN = ON.height,
                  FN = ON.style,
                  fN = ON.compact,
                  rN = ON.title,
                  dN = ON.desc,
                  LN = je(ON, re),
                  BN = (0, wN.b)(LN, !1);
                if (fN) return tN.createElement(Fe.d, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, tN.createElement(RN.c, Le({}, BN, {
                  width: KN,
                  height: HN,
                  title: rN,
                  desc: dN
                }), this.renderClipPath(), (0, wN.r)(VN, this.renderMap)));
                this.props.accessibilityLayer && (BN.tabIndex = null !== (nN = this.props.tabIndex) && void 0 !== nN ? nN : 0, BN.role = null !== (eN = this.props.role) && void 0 !== eN ? eN : "application", BN.onKeyDown = function(nN) {
                  NN.accessibilityManager.keyboardEvent(nN)
                }, BN.onFocus = function() {
                  NN.accessibilityManager.focus()
                });
                var jN = this.parseEventsOfWrapper();
                return tN.createElement(Fe.d, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, tN.createElement("div", Le({
                  className: (0, TN.c)("recharts-wrapper", uN),
                  style: Ze({
                    position: "relative",
                    cursor: "default",
                    width: KN,
                    height: HN
                  }, FN)
                }, jN, {
                  ref: function(nN) {
                    NN.container = nN
                  }
                }), tN.createElement(RN.c, Le({}, BN, {
                  width: KN,
                  height: HN,
                  title: rN,
                  desc: dN,
                  style: ce
                }), this.renderClipPath(), (0, wN.r)(VN, this.renderMap)), this.renderLegend(), this.renderTooltip()))
              }
            }], HN && Te(ON.prototype, HN), fN && Te(ON, fN), Object.defineProperty(ON, "prototype", {
              writable: !1
            }), ON;
            var ON, HN, fN
          }(tN.Component);
        be(oN, "displayName", nN), be(oN, "defaultProps", Ze({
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
        }, ZN)), be(oN, "getDerivedStateFromProps", (function(NN, nN) {
          var eN = NN.dataKey,
            tN = NN.data,
            ON = NN.children,
            uN = NN.width,
            KN = NN.height,
            HN = NN.layout,
            FN = NN.stackOffset,
            fN = NN.margin,
            rN = nN.dataStartIndex,
            dN = nN.dataEndIndex;
          if (void 0 === nN.updateId) {
            var LN = Se(NN);
            return Ze(Ze(Ze({}, LN), {}, {
              updateId: 0
            }, cN(Ze(Ze({
              props: NN
            }, LN), {}, {
              updateId: 0
            }), nN)), {}, {
              prevDataKey: eN,
              prevData: tN,
              prevWidth: uN,
              prevHeight: KN,
              prevLayout: HN,
              prevStackOffset: FN,
              prevMargin: fN,
              prevChildren: ON
            })
          }
          if (eN !== nN.prevDataKey || tN !== nN.prevData || uN !== nN.prevWidth || KN !== nN.prevHeight || HN !== nN.prevLayout || FN !== nN.prevStackOffset || !(0, Cn.c)(fN, nN.prevMargin)) {
            var BN = Se(NN),
              jN = {
                chartX: nN.chartX,
                chartY: nN.chartY,
                isTooltipActive: nN.isTooltipActive
              },
              TN = Ze(Ze({}, pe(nN, tN, HN)), {}, {
                updateId: nN.updateId + 1
              }),
              hN = Ze(Ze(Ze({}, BN), jN), TN);
            return Ze(Ze(Ze({}, hN), cN(Ze({
              props: NN
            }, hN), nN)), {}, {
              prevDataKey: eN,
              prevData: tN,
              prevWidth: uN,
              prevHeight: KN,
              prevLayout: HN,
              prevStackOffset: FN,
              prevMargin: fN,
              prevChildren: ON
            })
          }
          if (!(0, wN.o)(ON, nN.prevChildren)) {
            var RN, XN, YN, gN, JN = (0, wN.i)(ON, EN),
              iN = JN && null !== (RN = null === (XN = JN.props) || void 0 === XN ? void 0 : XN.startIndex) && void 0 !== RN ? RN : rN,
              ZN = JN && null !== (YN = null === (gN = JN.props) || void 0 === gN ? void 0 : gN.endIndex) && void 0 !== YN ? YN : dN,
              bN = iN !== rN || ZN !== dN,
              GN = !VN()(tN) && !bN ? nN.updateId : nN.updateId + 1;
            return Ze(Ze({
              updateId: GN
            }, cN(Ze(Ze({
              props: NN
            }, nN), {}, {
              updateId: GN,
              dataStartIndex: iN,
              dataEndIndex: ZN
            }), nN)), {}, {
              prevChildren: ON,
              dataStartIndex: iN,
              dataEndIndex: ZN
            })
          }
          return null
        })), be(oN, "renderActiveDot", (function(NN, nN, eN) {
          var ON;
          return ON = (0, tN.isValidElement)(NN) ? (0, tN.cloneElement)(NN, nN) : KN()(NN) ? NN(nN) : tN.createElement(JN.e, nN), tN.createElement(XN.b, {
            className: "recharts-active-dot",
            key: eN
          }, ON)
        }));
        var yN = (0, tN.forwardRef)((function(NN, nN) {
          return tN.createElement(oN, Le({}, NN, {
            ref: nN
          }))
        }));
        return yN.displayName = oN.displayName, yN
      }
  },
  8723: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => tN
    });
    var tN = function(NN) {
      return null
    };
    tN.displayName = "Cell"
  },
  8670: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => cN
    });
    var tN = eN(77),
      ON = eN(7820),
      VN = eN.n(ON),
      uN = eN(7671),
      KN = eN.n(uN),
      HN = eN(7508),
      FN = eN.n(HN),
      fN = eN(7500),
      rN = eN(8579),
      dN = eN(7837),
      LN = eN(7570),
      BN = eN(8678);

    function jN(NN) {
      return jN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, jN(NN)
    }
    var TN = ["offset"];

    function hN(NN) {
      return function(NN) {
        if (Array.isArray(NN)) return RN(NN)
      }(NN) || function(NN) {
        if ("undefined" !== typeof Symbol && null != NN[Symbol.iterator] || null != NN["@@iterator"]) return Array.from(NN)
      }(NN) || function(NN, nN) {
        if (!NN) return;
        if ("string" === typeof NN) return RN(NN, nN);
        var eN = Object.prototype.toString.call(NN).slice(8, -1);
        "Object" === eN && NN.constructor && (eN = NN.constructor.name);
        if ("Map" === eN || "Set" === eN) return Array.from(NN);
        if ("Arguments" === eN || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eN)) return RN(NN, nN)
      }(NN) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function RN(NN, nN) {
      (null == nN || nN > NN.length) && (nN = NN.length);
      for (var eN = 0, tN = new Array(nN); eN < nN; eN++) tN[eN] = NN[eN];
      return tN
    }

    function XN(NN, nN) {
      if (null == NN) return {};
      var eN, tN, ON = function(NN, nN) {
        if (null == NN) return {};
        var eN = {};
        for (var tN in NN)
          if (Object.prototype.hasOwnProperty.call(NN, tN)) {
            if (nN.indexOf(tN) >= 0) continue;
            eN[tN] = NN[tN]
          } return eN
      }(NN, nN);
      if (Object.getOwnPropertySymbols) {
        var VN = Object.getOwnPropertySymbols(NN);
        for (tN = 0; tN < VN.length; tN++) eN = VN[tN], nN.indexOf(eN) >= 0 || Object.prototype.propertyIsEnumerable.call(NN, eN) && (ON[eN] = NN[eN])
      }
      return ON
    }

    function YN(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function gN(NN) {
      for (var nN = 1; nN < arguments.length; nN++) {
        var eN = null != arguments[nN] ? arguments[nN] : {};
        nN % 2 ? YN(Object(eN), !0).forEach((function(nN) {
          JN(NN, nN, eN[nN])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : YN(Object(eN)).forEach((function(nN) {
          Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
        }))
      }
      return NN
    }

    function JN(NN, nN, eN) {
      return (nN = function(NN) {
        var nN = function(NN, nN) {
          if ("object" != jN(NN) || !NN) return NN;
          var eN = NN[Symbol.toPrimitive];
          if (void 0 !== eN) {
            var tN = eN.call(NN, nN || "default");
            if ("object" != jN(tN)) return tN;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === nN ? String : Number)(NN)
        }(NN, "string");
        return "symbol" == jN(nN) ? nN : nN + ""
      }(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }

    function iN() {
      return iN = Object.assign ? Object.assign.bind() : function(NN) {
        for (var nN = 1; nN < arguments.length; nN++) {
          var eN = arguments[nN];
          for (var tN in eN) Object.prototype.hasOwnProperty.call(eN, tN) && (NN[tN] = eN[tN])
        }
        return NN
      }, iN.apply(this, arguments)
    }
    var wN = function(NN) {
        var nN = NN.value,
          eN = NN.formatter,
          tN = VN()(NN.children) ? nN : NN.children;
        return KN()(eN) ? eN(tN) : tN
      },
      ZN = function(NN, nN, eN) {
        var ON, uN, KN = NN.position,
          HN = NN.viewBox,
          FN = NN.offset,
          rN = NN.className,
          dN = HN,
          jN = dN.cx,
          TN = dN.cy,
          hN = dN.innerRadius,
          RN = dN.outerRadius,
          XN = dN.startAngle,
          YN = dN.endAngle,
          gN = dN.clockWise,
          JN = (hN + RN) / 2,
          wN = function(NN, nN) {
            return (0, LN.I)(nN - NN) * Math.min(Math.abs(nN - NN), 360)
          }(XN, YN),
          ZN = wN >= 0 ? 1 : -1;
        "insideStart" === KN ? (ON = XN + ZN * FN, uN = gN) : "insideEnd" === KN ? (ON = YN - ZN * FN, uN = !gN) : "end" === KN && (ON = YN + ZN * FN, uN = gN), uN = wN <= 0 ? uN : !uN;
        var bN = (0, BN.j)(jN, TN, JN, ON),
          GN = (0, BN.j)(jN, TN, JN, ON + 359 * (uN ? 1 : -1)),
          sN = "M".concat(bN.x, ",").concat(bN.y, "\n    A").concat(JN, ",").concat(JN, ",0,1,").concat(uN ? 0 : 1, ",\n    ").concat(GN.x, ",").concat(GN.y),
          cN = VN()(NN.id) ? (0, LN.K)("recharts-radial-line-") : NN.id;
        return tN.createElement("text", iN({}, eN, {
          dominantBaseline: "central",
          className: (0, fN.c)("recharts-radial-bar-label", rN)
        }), tN.createElement("defs", null, tN.createElement("path", {
          id: cN,
          d: sN
        })), tN.createElement("textPath", {
          xlinkHref: "#".concat(cN)
        }, nN))
      },
      bN = function(NN) {
        var nN = NN.viewBox,
          eN = NN.offset,
          tN = NN.position,
          ON = nN,
          VN = ON.cx,
          uN = ON.cy,
          KN = ON.innerRadius,
          HN = ON.outerRadius,
          FN = (ON.startAngle + ON.endAngle) / 2;
        if ("outside" === tN) {
          var fN = (0, BN.j)(VN, uN, HN + eN, FN),
            rN = fN.x;
          return {
            x: rN,
            y: fN.y,
            textAnchor: rN >= VN ? "start" : "end",
            verticalAnchor: "middle"
          }
        }
        if ("center" === tN) return {
          x: VN,
          y: uN,
          textAnchor: "middle",
          verticalAnchor: "middle"
        };
        if ("centerTop" === tN) return {
          x: VN,
          y: uN,
          textAnchor: "middle",
          verticalAnchor: "start"
        };
        if ("centerBottom" === tN) return {
          x: VN,
          y: uN,
          textAnchor: "middle",
          verticalAnchor: "end"
        };
        var dN = (KN + HN) / 2,
          LN = (0, BN.j)(VN, uN, dN, FN);
        return {
          x: LN.x,
          y: LN.y,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }
      },
      GN = function(NN) {
        var nN = NN.viewBox,
          eN = NN.parentViewBox,
          tN = NN.offset,
          ON = NN.position,
          VN = nN,
          uN = VN.x,
          KN = VN.y,
          HN = VN.width,
          fN = VN.height,
          rN = fN >= 0 ? 1 : -1,
          dN = rN * tN,
          BN = rN > 0 ? "end" : "start",
          jN = rN > 0 ? "start" : "end",
          TN = HN >= 0 ? 1 : -1,
          hN = TN * tN,
          RN = TN > 0 ? "end" : "start",
          XN = TN > 0 ? "start" : "end";
        if ("top" === ON) return gN(gN({}, {
          x: uN + HN / 2,
          y: KN - rN * tN,
          textAnchor: "middle",
          verticalAnchor: BN
        }), eN ? {
          height: Math.max(KN - eN.y, 0),
          width: HN
        } : {});
        if ("bottom" === ON) return gN(gN({}, {
          x: uN + HN / 2,
          y: KN + fN + dN,
          textAnchor: "middle",
          verticalAnchor: jN
        }), eN ? {
          height: Math.max(eN.y + eN.height - (KN + fN), 0),
          width: HN
        } : {});
        if ("left" === ON) {
          var YN = {
            x: uN - hN,
            y: KN + fN / 2,
            textAnchor: RN,
            verticalAnchor: "middle"
          };
          return gN(gN({}, YN), eN ? {
            width: Math.max(YN.x - eN.x, 0),
            height: fN
          } : {})
        }
        if ("right" === ON) {
          var JN = {
            x: uN + HN + hN,
            y: KN + fN / 2,
            textAnchor: XN,
            verticalAnchor: "middle"
          };
          return gN(gN({}, JN), eN ? {
            width: Math.max(eN.x + eN.width - JN.x, 0),
            height: fN
          } : {})
        }
        var iN = eN ? {
          width: HN,
          height: fN
        } : {};
        return "insideLeft" === ON ? gN({
          x: uN + hN,
          y: KN + fN / 2,
          textAnchor: XN,
          verticalAnchor: "middle"
        }, iN) : "insideRight" === ON ? gN({
          x: uN + HN - hN,
          y: KN + fN / 2,
          textAnchor: RN,
          verticalAnchor: "middle"
        }, iN) : "insideTop" === ON ? gN({
          x: uN + HN / 2,
          y: KN + dN,
          textAnchor: "middle",
          verticalAnchor: jN
        }, iN) : "insideBottom" === ON ? gN({
          x: uN + HN / 2,
          y: KN + fN - dN,
          textAnchor: "middle",
          verticalAnchor: BN
        }, iN) : "insideTopLeft" === ON ? gN({
          x: uN + hN,
          y: KN + dN,
          textAnchor: XN,
          verticalAnchor: jN
        }, iN) : "insideTopRight" === ON ? gN({
          x: uN + HN - hN,
          y: KN + dN,
          textAnchor: RN,
          verticalAnchor: jN
        }, iN) : "insideBottomLeft" === ON ? gN({
          x: uN + hN,
          y: KN + fN - dN,
          textAnchor: XN,
          verticalAnchor: BN
        }, iN) : "insideBottomRight" === ON ? gN({
          x: uN + HN - hN,
          y: KN + fN - dN,
          textAnchor: RN,
          verticalAnchor: BN
        }, iN) : FN()(ON) && ((0, LN.C)(ON.x) || (0, LN.F)(ON.x)) && ((0, LN.C)(ON.y) || (0, LN.F)(ON.y)) ? gN({
          x: uN + (0, LN.m)(ON.x, HN),
          y: KN + (0, LN.m)(ON.y, fN),
          textAnchor: "end",
          verticalAnchor: "end"
        }, iN) : gN({
          x: uN + HN / 2,
          y: KN + fN / 2,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }, iN)
      },
      sN = function(NN) {
        return "cx" in NN && (0, LN.C)(NN.cx)
      };

    function cN(NN) {
      var nN, eN = NN.offset,
        ON = gN({
          offset: void 0 === eN ? 5 : eN
        }, XN(NN, TN)),
        uN = ON.viewBox,
        HN = ON.position,
        FN = ON.value,
        LN = ON.children,
        BN = ON.content,
        jN = ON.className,
        hN = void 0 === jN ? "" : jN,
        RN = ON.textBreakAll;
      if (!uN || VN()(FN) && VN()(LN) && !(0, tN.isValidElement)(BN) && !KN()(BN)) return null;
      if ((0, tN.isValidElement)(BN)) return (0, tN.cloneElement)(BN, ON);
      if (KN()(BN)) {
        if (nN = (0, tN.createElement)(BN, ON), (0, tN.isValidElement)(nN)) return nN
      } else nN = wN(ON);
      var YN = sN(uN),
        JN = (0, dN.b)(ON, !0);
      if (YN && ("insideStart" === HN || "insideEnd" === HN || "end" === HN)) return ZN(ON, nN, JN);
      var cN = YN ? bN(ON) : GN(ON);
      return tN.createElement(rN.b, iN({
        className: (0, fN.c)("recharts-label", hN)
      }, JN, cN, {
        breakAll: RN
      }), nN)
    }
    cN.displayName = "Label";
    var oN = function(NN) {
      var nN = NN.cx,
        eN = NN.cy,
        tN = NN.angle,
        ON = NN.startAngle,
        VN = NN.endAngle,
        uN = NN.r,
        KN = NN.radius,
        HN = NN.innerRadius,
        FN = NN.outerRadius,
        fN = NN.x,
        rN = NN.y,
        dN = NN.top,
        BN = NN.left,
        jN = NN.width,
        TN = NN.height,
        hN = NN.clockWise,
        RN = NN.labelViewBox;
      if (RN) return RN;
      if ((0, LN.C)(jN) && (0, LN.C)(TN)) {
        if ((0, LN.C)(fN) && (0, LN.C)(rN)) return {
          x: fN,
          y: rN,
          width: jN,
          height: TN
        };
        if ((0, LN.C)(dN) && (0, LN.C)(BN)) return {
          x: dN,
          y: BN,
          width: jN,
          height: TN
        }
      }
      return (0, LN.C)(fN) && (0, LN.C)(rN) ? {
        x: fN,
        y: rN,
        width: 0,
        height: 0
      } : (0, LN.C)(nN) && (0, LN.C)(eN) ? {
        cx: nN,
        cy: eN,
        startAngle: ON || tN || 0,
        endAngle: VN || tN || 0,
        innerRadius: HN || 0,
        outerRadius: FN || KN || uN || 0,
        clockWise: hN
      } : NN.viewBox ? NN.viewBox : {}
    };
    cN.parseViewBox = oN, cN.renderCallByParent = function(NN, nN) {
      var eN = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!NN || !NN.children && eN && !NN.label) return null;
      var ON = NN.children,
        VN = oN(NN),
        uN = (0, dN.f)(ON, cN).map((function(NN, eN) {
          return (0, tN.cloneElement)(NN, {
            viewBox: nN || VN,
            key: "label-".concat(eN)
          })
        }));
      if (!eN) return uN;
      var HN = function(NN, nN) {
        return NN ? !0 === NN ? tN.createElement(cN, {
          key: "label-implicit",
          viewBox: nN
        }) : (0, LN.y)(NN) ? tN.createElement(cN, {
          key: "label-implicit",
          viewBox: nN,
          value: NN
        }) : (0, tN.isValidElement)(NN) ? NN.type === cN ? (0, tN.cloneElement)(NN, {
          key: "label-implicit",
          viewBox: nN
        }) : tN.createElement(cN, {
          key: "label-implicit",
          content: NN,
          viewBox: nN
        }) : KN()(NN) ? tN.createElement(cN, {
          key: "label-implicit",
          content: NN,
          viewBox: nN
        }) : FN()(NN) ? tN.createElement(cN, iN({
          viewBox: nN
        }, NN, {
          key: "label-implicit"
        })) : null : null
      }(NN.label, nN || VN);
      return [HN].concat(hN(uN))
    }
  },
  8725: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => GN
    });
    var tN = eN(77),
      ON = eN(7820),
      VN = eN.n(ON),
      uN = eN(7508),
      KN = eN.n(uN),
      HN = eN(7671),
      FN = eN.n(HN),
      fN = eN(8732),
      rN = eN.n(fN),
      dN = eN(8670),
      LN = eN(8416),
      BN = eN(7837),
      jN = eN(8590);

    function TN(NN) {
      return TN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, TN(NN)
    }
    var hN = ["valueAccessor"],
      RN = ["data", "dataKey", "clockWise", "id", "textBreakAll"];

    function XN(NN) {
      return function(NN) {
        if (Array.isArray(NN)) return YN(NN)
      }(NN) || function(NN) {
        if ("undefined" !== typeof Symbol && null != NN[Symbol.iterator] || null != NN["@@iterator"]) return Array.from(NN)
      }(NN) || function(NN, nN) {
        if (!NN) return;
        if ("string" === typeof NN) return YN(NN, nN);
        var eN = Object.prototype.toString.call(NN).slice(8, -1);
        "Object" === eN && NN.constructor && (eN = NN.constructor.name);
        if ("Map" === eN || "Set" === eN) return Array.from(NN);
        if ("Arguments" === eN || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eN)) return YN(NN, nN)
      }(NN) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function YN(NN, nN) {
      (null == nN || nN > NN.length) && (nN = NN.length);
      for (var eN = 0, tN = new Array(nN); eN < nN; eN++) tN[eN] = NN[eN];
      return tN
    }

    function gN() {
      return gN = Object.assign ? Object.assign.bind() : function(NN) {
        for (var nN = 1; nN < arguments.length; nN++) {
          var eN = arguments[nN];
          for (var tN in eN) Object.prototype.hasOwnProperty.call(eN, tN) && (NN[tN] = eN[tN])
        }
        return NN
      }, gN.apply(this, arguments)
    }

    function JN(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function iN(NN) {
      for (var nN = 1; nN < arguments.length; nN++) {
        var eN = null != arguments[nN] ? arguments[nN] : {};
        nN % 2 ? JN(Object(eN), !0).forEach((function(nN) {
          wN(NN, nN, eN[nN])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : JN(Object(eN)).forEach((function(nN) {
          Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
        }))
      }
      return NN
    }

    function wN(NN, nN, eN) {
      return (nN = function(NN) {
        var nN = function(NN, nN) {
          if ("object" != TN(NN) || !NN) return NN;
          var eN = NN[Symbol.toPrimitive];
          if (void 0 !== eN) {
            var tN = eN.call(NN, nN || "default");
            if ("object" != TN(tN)) return tN;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === nN ? String : Number)(NN)
        }(NN, "string");
        return "symbol" == TN(nN) ? nN : nN + ""
      }(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }

    function ZN(NN, nN) {
      if (null == NN) return {};
      var eN, tN, ON = function(NN, nN) {
        if (null == NN) return {};
        var eN = {};
        for (var tN in NN)
          if (Object.prototype.hasOwnProperty.call(NN, tN)) {
            if (nN.indexOf(tN) >= 0) continue;
            eN[tN] = NN[tN]
          } return eN
      }(NN, nN);
      if (Object.getOwnPropertySymbols) {
        var VN = Object.getOwnPropertySymbols(NN);
        for (tN = 0; tN < VN.length; tN++) eN = VN[tN], nN.indexOf(eN) >= 0 || Object.prototype.propertyIsEnumerable.call(NN, eN) && (ON[eN] = NN[eN])
      }
      return ON
    }
    var bN = function(NN) {
      return Array.isArray(NN.value) ? rN()(NN.value) : NN.value
    };

    function GN(NN) {
      var nN = NN.valueAccessor,
        eN = void 0 === nN ? bN : nN,
        ON = ZN(NN, hN),
        uN = ON.data,
        KN = ON.dataKey,
        HN = ON.clockWise,
        FN = ON.id,
        fN = ON.textBreakAll,
        rN = ZN(ON, RN);
      return uN && uN.length ? tN.createElement(LN.b, {
        className: "recharts-label-list"
      }, uN.map((function(NN, nN) {
        var ON = VN()(KN) ? eN(NN, nN) : (0, jN.Y)(NN && NN.payload, KN),
          uN = VN()(FN) ? {} : {
            id: "".concat(FN, "-").concat(nN)
          };
        return tN.createElement(dN.d, gN({}, (0, BN.b)(NN, !0), rN, uN, {
          parentViewBox: NN.parentViewBox,
          value: ON,
          textBreakAll: fN,
          viewBox: dN.d.parseViewBox(VN()(HN) ? NN : iN(iN({}, NN), {}, {
            clockWise: HN
          })),
          key: "label-".concat(nN),
          index: nN
        }))
      }))) : null
    }
    GN.displayName = "LabelList", GN.renderCallByParent = function(NN, nN) {
      var eN = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!NN || !NN.children && eN && !NN.label) return null;
      var ON = NN.children,
        VN = (0, BN.f)(ON, GN).map((function(NN, eN) {
          return (0, tN.cloneElement)(NN, {
            data: nN,
            key: "labelList-".concat(eN)
          })
        }));
      return eN ? [function(NN, nN) {
        return NN ? !0 === NN ? tN.createElement(GN, {
          key: "labelList-implicit",
          data: nN
        }) : tN.isValidElement(NN) || FN()(NN) ? tN.createElement(GN, {
          key: "labelList-implicit",
          data: nN,
          content: NN
        }) : KN()(NN) ? tN.createElement(GN, gN({
          data: nN
        }, NN, {
          key: "labelList-implicit"
        })) : null : null
      }(NN.label, nN)].concat(XN(VN)) : VN
    }
  },
  8478: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => SN
    });
    var tN = eN(77),
      ON = eN(7671),
      VN = eN.n(ON),
      uN = eN(7500),
      KN = eN(7828),
      HN = eN(8412),
      FN = eN(8485),
      fN = eN(7853);

    function rN(NN) {
      return rN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, rN(NN)
    }

    function dN() {
      return dN = Object.assign ? Object.assign.bind() : function(NN) {
        for (var nN = 1; nN < arguments.length; nN++) {
          var eN = arguments[nN];
          for (var tN in eN) Object.prototype.hasOwnProperty.call(eN, tN) && (NN[tN] = eN[tN])
        }
        return NN
      }, dN.apply(this, arguments)
    }

    function LN(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function BN(NN, nN) {
      for (var eN = 0; eN < nN.length; eN++) {
        var tN = nN[eN];
        tN.enumerable = tN.enumerable || !1, tN.configurable = !0, "value" in tN && (tN.writable = !0), Object.defineProperty(NN, YN(tN.key), tN)
      }
    }

    function jN(NN, nN, eN) {
      return nN = hN(nN),
        function(NN, nN) {
          if (nN && ("object" === rN(nN) || "function" === typeof nN)) return nN;
          if (void 0 !== nN) throw new TypeError("Derived constructors may only return object or undefined");
          return function(NN) {
            if (void 0 === NN) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return NN
          }(NN)
        }(NN, TN() ? Reflect.construct(nN, eN || [], hN(NN).constructor) : nN.apply(NN, eN))
    }

    function TN() {
      try {
        var NN = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (NN) {}
      return (TN = function() {
        return !!NN
      })()
    }

    function hN(NN) {
      return hN = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(NN) {
        return NN.__proto__ || Object.getPrototypeOf(NN)
      }, hN(NN)
    }

    function RN(NN, nN) {
      return RN = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(NN, nN) {
        return NN.__proto__ = nN, NN
      }, RN(NN, nN)
    }

    function XN(NN, nN, eN) {
      return (nN = YN(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }

    function YN(NN) {
      var nN = function(NN, nN) {
        if ("object" != rN(NN) || !NN) return NN;
        var eN = NN[Symbol.toPrimitive];
        if (void 0 !== eN) {
          var tN = eN.call(NN, nN || "default");
          if ("object" != rN(tN)) return tN;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === nN ? String : Number)(NN)
      }(NN, "string");
      return "symbol" == rN(nN) ? nN : nN + ""
    }
    var gN = 32,
      JN = function(NN) {
        function nN() {
          return function(NN, nN) {
            if (!(NN instanceof nN)) throw new TypeError("Cannot call a class as a function")
          }(this, nN), jN(this, nN, arguments)
        }
        return function(NN, nN) {
          if ("function" !== typeof nN && null !== nN) throw new TypeError("Super expression must either be null or a function");
          NN.prototype = Object.create(nN && nN.prototype, {
            constructor: {
              value: NN,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(NN, "prototype", {
            writable: !1
          }), nN && RN(NN, nN)
        }(nN, NN), eN = nN, ON = [{
          key: "renderIcon",
          value: function(NN) {
            var nN = this.props.inactiveColor,
              eN = 16,
              ON = gN / 6,
              VN = gN / 3,
              uN = NN.inactive ? nN : NN.color;
            if ("plainline" === NN.type) return tN.createElement("line", {
              strokeWidth: 4,
              fill: "none",
              stroke: uN,
              strokeDasharray: NN.payload.strokeDasharray,
              x1: 0,
              y1: eN,
              x2: gN,
              y2: eN,
              className: "recharts-legend-icon"
            });
            if ("line" === NN.type) return tN.createElement("path", {
              strokeWidth: 4,
              fill: "none",
              stroke: uN,
              d: "M0,".concat(eN, "h").concat(VN, "\n            A").concat(ON, ",").concat(ON, ",0,1,1,").concat(2 * VN, ",").concat(eN, "\n            H").concat(gN, "M").concat(2 * VN, ",").concat(eN, "\n            A").concat(ON, ",").concat(ON, ",0,1,1,").concat(VN, ",").concat(eN),
              className: "recharts-legend-icon"
            });
            if ("rect" === NN.type) return tN.createElement("path", {
              stroke: "none",
              fill: uN,
              d: "M0,".concat(4, "h").concat(gN, "v").concat(24, "h").concat(-32, "z"),
              className: "recharts-legend-icon"
            });
            if (tN.isValidElement(NN.legendIcon)) {
              var KN = function(NN) {
                for (var nN = 1; nN < arguments.length; nN++) {
                  var eN = null != arguments[nN] ? arguments[nN] : {};
                  nN % 2 ? LN(Object(eN), !0).forEach((function(nN) {
                    XN(NN, nN, eN[nN])
                  })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : LN(Object(eN)).forEach((function(nN) {
                    Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
                  }))
                }
                return NN
              }({}, NN);
              return delete KN.legendIcon, tN.cloneElement(NN.legendIcon, KN)
            }
            return tN.createElement(FN.e, {
              fill: uN,
              cx: eN,
              cy: eN,
              size: gN,
              sizeType: "diameter",
              type: NN.type
            })
          }
        }, {
          key: "renderItems",
          value: function() {
            var NN = this,
              nN = this.props,
              eN = nN.payload,
              ON = nN.iconSize,
              FN = nN.layout,
              rN = nN.formatter,
              LN = nN.inactiveColor,
              BN = {
                x: 0,
                y: 0,
                width: gN,
                height: gN
              },
              jN = {
                display: "horizontal" === FN ? "inline-block" : "block",
                marginRight: 10
              },
              TN = {
                display: "inline-block",
                verticalAlign: "middle",
                marginRight: 4
              };
            return eN.map((function(nN, eN) {
              var FN = nN.formatter || rN,
                hN = (0, uN.c)(XN(XN({
                  "recharts-legend-item": !0
                }, "legend-item-".concat(eN), !0), "inactive", nN.inactive));
              if ("none" === nN.type) return null;
              var RN = VN()(nN.value) ? null : nN.value;
              (0, KN.e)(!VN()(nN.value), 'The name property is also required when using a function for the dataKey of a chart\'s cartesian components. Ex: <Bar name="Name of my Data"/>');
              var YN = nN.inactive ? LN : nN.color;
              return tN.createElement("li", dN({
                className: hN,
                style: jN,
                key: "legend-item-".concat(eN)
              }, (0, fN.n)(NN.props, nN, eN)), tN.createElement(HN.c, {
                width: ON,
                height: ON,
                viewBox: BN,
                style: TN
              }, NN.renderIcon(nN)), tN.createElement("span", {
                className: "recharts-legend-item-text",
                style: {
                  color: YN
                }
              }, FN ? FN(RN, nN, eN) : RN))
            }))
          }
        }, {
          key: "render",
          value: function() {
            var NN = this.props,
              nN = NN.payload,
              eN = NN.layout,
              ON = NN.align;
            if (!nN || !nN.length) return null;
            var VN = {
              padding: 0,
              margin: 0,
              textAlign: "horizontal" === eN ? ON : "left"
            };
            return tN.createElement("ul", {
              className: "recharts-default-legend",
              style: VN
            }, this.renderItems())
          }
        }], ON && BN(eN.prototype, ON), rN && BN(eN, rN), Object.defineProperty(eN, "prototype", {
          writable: !1
        }), eN;
        var eN, ON, rN
      }(tN.PureComponent);
    XN(JN, "displayName", "Legend"), XN(JN, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "middle",
      inactiveColor: "#ccc"
    });
    var iN = eN(7570),
      wN = eN(8435);

    function ZN(NN) {
      return ZN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, ZN(NN)
    }
    var bN = ["ref"];

    function GN(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function sN(NN) {
      for (var nN = 1; nN < arguments.length; nN++) {
        var eN = null != arguments[nN] ? arguments[nN] : {};
        nN % 2 ? GN(Object(eN), !0).forEach((function(nN) {
          DN(NN, nN, eN[nN])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : GN(Object(eN)).forEach((function(nN) {
          Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
        }))
      }
      return NN
    }

    function cN(NN, nN) {
      for (var eN = 0; eN < nN.length; eN++) {
        var tN = nN[eN];
        tN.enumerable = tN.enumerable || !1, tN.configurable = !0, "value" in tN && (tN.writable = !0), Object.defineProperty(NN, pN(tN.key), tN)
      }
    }

    function oN(NN, nN, eN) {
      return nN = CN(nN),
        function(NN, nN) {
          if (nN && ("object" === ZN(nN) || "function" === typeof nN)) return nN;
          if (void 0 !== nN) throw new TypeError("Derived constructors may only return object or undefined");
          return function(NN) {
            if (void 0 === NN) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return NN
          }(NN)
        }(NN, yN() ? Reflect.construct(nN, eN || [], CN(NN).constructor) : nN.apply(NN, eN))
    }

    function yN() {
      try {
        var NN = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (NN) {}
      return (yN = function() {
        return !!NN
      })()
    }

    function CN(NN) {
      return CN = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(NN) {
        return NN.__proto__ || Object.getPrototypeOf(NN)
      }, CN(NN)
    }

    function MN(NN, nN) {
      return MN = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(NN, nN) {
        return NN.__proto__ = nN, NN
      }, MN(NN, nN)
    }

    function DN(NN, nN, eN) {
      return (nN = pN(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }

    function pN(NN) {
      var nN = function(NN, nN) {
        if ("object" != ZN(NN) || !NN) return NN;
        var eN = NN[Symbol.toPrimitive];
        if (void 0 !== eN) {
          var tN = eN.call(NN, nN || "default");
          if ("object" != ZN(tN)) return tN;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === nN ? String : Number)(NN)
      }(NN, "string");
      return "symbol" == ZN(nN) ? nN : nN + ""
    }

    function vN(NN, nN) {
      if (null == NN) return {};
      var eN, tN, ON = function(NN, nN) {
        if (null == NN) return {};
        var eN = {};
        for (var tN in NN)
          if (Object.prototype.hasOwnProperty.call(NN, tN)) {
            if (nN.indexOf(tN) >= 0) continue;
            eN[tN] = NN[tN]
          } return eN
      }(NN, nN);
      if (Object.getOwnPropertySymbols) {
        var VN = Object.getOwnPropertySymbols(NN);
        for (tN = 0; tN < VN.length; tN++) eN = VN[tN], nN.indexOf(eN) >= 0 || Object.prototype.propertyIsEnumerable.call(NN, eN) && (ON[eN] = NN[eN])
      }
      return ON
    }

    function IN(NN) {
      return NN.value
    }
    var SN = function(NN) {
      function nN() {
        var NN;
        ! function(NN, nN) {
          if (!(NN instanceof nN)) throw new TypeError("Cannot call a class as a function")
        }(this, nN);
        for (var eN = arguments.length, tN = new Array(eN), ON = 0; ON < eN; ON++) tN[ON] = arguments[ON];
        return DN(NN = oN(this, nN, [].concat(tN)), "lastBoundingBox", {
          width: -1,
          height: -1
        }), NN
      }
      return function(NN, nN) {
        if ("function" !== typeof nN && null !== nN) throw new TypeError("Super expression must either be null or a function");
        NN.prototype = Object.create(nN && nN.prototype, {
          constructor: {
            value: NN,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(NN, "prototype", {
          writable: !1
        }), nN && MN(NN, nN)
      }(nN, NN), eN = nN, VN = [{
        key: "getWithHeight",
        value: function(NN, nN) {
          var eN = sN(sN({}, this.defaultProps), NN.props).layout;
          return "vertical" === eN && (0, iN.C)(NN.props.height) ? {
            height: NN.props.height
          } : "horizontal" === eN ? {
            width: NN.props.width || nN
          } : null
        }
      }], (ON = [{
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
            var NN = this.wrapperNode.getBoundingClientRect();
            return NN.height = this.wrapperNode.offsetHeight, NN.width = this.wrapperNode.offsetWidth, NN
          }
          return null
        }
      }, {
        key: "updateBBox",
        value: function() {
          var NN = this.props.onBBoxUpdate,
            nN = this.getBBox();
          nN ? (Math.abs(nN.width - this.lastBoundingBox.width) > 1 || Math.abs(nN.height - this.lastBoundingBox.height) > 1) && (this.lastBoundingBox.width = nN.width, this.lastBoundingBox.height = nN.height, NN && NN(nN)) : -1 === this.lastBoundingBox.width && -1 === this.lastBoundingBox.height || (this.lastBoundingBox.width = -1, this.lastBoundingBox.height = -1, NN && NN(null))
        }
      }, {
        key: "getBBoxSnapshot",
        value: function() {
          return this.lastBoundingBox.width >= 0 && this.lastBoundingBox.height >= 0 ? sN({}, this.lastBoundingBox) : {
            width: 0,
            height: 0
          }
        }
      }, {
        key: "getDefaultPosition",
        value: function(NN) {
          var nN, eN, tN = this.props,
            ON = tN.layout,
            VN = tN.align,
            uN = tN.verticalAlign,
            KN = tN.margin,
            HN = tN.chartWidth,
            FN = tN.chartHeight;
          return NN && (void 0 !== NN.left && null !== NN.left || void 0 !== NN.right && null !== NN.right) || (nN = "center" === VN && "vertical" === ON ? {
            left: ((HN || 0) - this.getBBoxSnapshot().width) / 2
          } : "right" === VN ? {
            right: KN && KN.right || 0
          } : {
            left: KN && KN.left || 0
          }), NN && (void 0 !== NN.top && null !== NN.top || void 0 !== NN.bottom && null !== NN.bottom) || (eN = "middle" === uN ? {
            top: ((FN || 0) - this.getBBoxSnapshot().height) / 2
          } : "bottom" === uN ? {
            bottom: KN && KN.bottom || 0
          } : {
            top: KN && KN.top || 0
          }), sN(sN({}, nN), eN)
        }
      }, {
        key: "render",
        value: function() {
          var NN = this,
            nN = this.props,
            eN = nN.content,
            ON = nN.width,
            VN = nN.height,
            uN = nN.wrapperStyle,
            KN = nN.payloadUniqBy,
            HN = nN.payload,
            FN = sN(sN({
              position: "absolute",
              width: ON || "auto",
              height: VN || "auto"
            }, this.getDefaultPosition(uN)), uN);
          return tN.createElement("div", {
            className: "recharts-legend-wrapper",
            style: FN,
            ref: function(nN) {
              NN.wrapperNode = nN
            }
          }, function(NN, nN) {
            if (tN.isValidElement(NN)) return tN.cloneElement(NN, nN);
            if ("function" === typeof NN) return tN.createElement(NN, nN);
            nN.ref;
            var eN = vN(nN, bN);
            return tN.createElement(JN, eN)
          }(eN, sN(sN({}, this.props), {}, {
            payload: (0, wN.b)(HN, KN, IN)
          })))
        }
      }]) && cN(eN.prototype, ON), VN && cN(eN, VN), Object.defineProperty(eN, "prototype", {
        writable: !1
      }), eN;
      var eN, ON, VN
    }(tN.PureComponent);
    DN(SN, "displayName", "Legend"), DN(SN, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "bottom"
    })
  },
  7493: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => TN
    });
    var tN = eN(7500),
      ON = eN(77),
      VN = eN(7502),
      uN = eN.n(VN),
      KN = eN(7570),
      HN = eN(7828),
      FN = eN(7837);

    function fN(NN) {
      return fN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, fN(NN)
    }

    function rN(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function dN(NN) {
      for (var nN = 1; nN < arguments.length; nN++) {
        var eN = null != arguments[nN] ? arguments[nN] : {};
        nN % 2 ? rN(Object(eN), !0).forEach((function(nN) {
          LN(NN, nN, eN[nN])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : rN(Object(eN)).forEach((function(nN) {
          Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
        }))
      }
      return NN
    }

    function LN(NN, nN, eN) {
      return (nN = function(NN) {
        var nN = function(NN, nN) {
          if ("object" != fN(NN) || !NN) return NN;
          var eN = NN[Symbol.toPrimitive];
          if (void 0 !== eN) {
            var tN = eN.call(NN, nN || "default");
            if ("object" != fN(tN)) return tN;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === nN ? String : Number)(NN)
        }(NN, "string");
        return "symbol" == fN(nN) ? nN : nN + ""
      }(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }

    function BN(NN, nN) {
      return function(NN) {
        if (Array.isArray(NN)) return NN
      }(NN) || function(NN, nN) {
        var eN = null == NN ? null : "undefined" != typeof Symbol && NN[Symbol.iterator] || NN["@@iterator"];
        if (null != eN) {
          var tN, ON, VN, uN, KN = [],
            HN = !0,
            FN = !1;
          try {
            if (VN = (eN = eN.call(NN)).next, 0 === nN) {
              if (Object(eN) !== eN) return;
              HN = !1
            } else
              for (; !(HN = (tN = VN.call(eN)).done) && (KN.push(tN.value), KN.length !== nN); HN = !0);
          } catch (NN) {
            FN = !0, ON = NN
          } finally {
            try {
              if (!HN && null != eN.return && (uN = eN.return(), Object(uN) !== uN)) return
            } finally {
              if (FN) throw ON
            }
          }
          return KN
        }
      }(NN, nN) || function(NN, nN) {
        if (!NN) return;
        if ("string" === typeof NN) return jN(NN, nN);
        var eN = Object.prototype.toString.call(NN).slice(8, -1);
        "Object" === eN && NN.constructor && (eN = NN.constructor.name);
        if ("Map" === eN || "Set" === eN) return Array.from(NN);
        if ("Arguments" === eN || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eN)) return jN(NN, nN)
      }(NN, nN) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function jN(NN, nN) {
      (null == nN || nN > NN.length) && (nN = NN.length);
      for (var eN = 0, tN = new Array(nN); eN < nN; eN++) tN[eN] = NN[eN];
      return tN
    }
    var TN = (0, ON.forwardRef)((function(NN, nN) {
      var eN = NN.aspect,
        VN = NN.initialDimension,
        fN = void 0 === VN ? {
          width: -1,
          height: -1
        } : VN,
        rN = NN.width,
        LN = void 0 === rN ? "100%" : rN,
        jN = NN.height,
        TN = void 0 === jN ? "100%" : jN,
        hN = NN.minWidth,
        RN = void 0 === hN ? 0 : hN,
        XN = NN.minHeight,
        YN = NN.maxHeight,
        gN = NN.children,
        JN = NN.debounce,
        iN = void 0 === JN ? 0 : JN,
        wN = NN.id,
        ZN = NN.className,
        bN = NN.ZY,
        GN = NN.style,
        sN = void 0 === GN ? {} : GN,
        cN = (0, ON.useRef)(null),
        oN = (0, ON.useRef)();
      oN.current = bN, (0, ON.useImperativeHandle)(nN, (function() {
        return Object.defineProperty(cN.current, "current", {
          get: function() {
            return console.warn("The usage of ref.current.current is deprecated and will no longer be supported."), cN.current
          },
          configurable: !0
        })
      }));
      var yN = BN((0, ON.useState)({
          containerWidth: fN.width,
          containerHeight: fN.height
        }), 2),
        CN = yN[0],
        MN = yN[1],
        DN = (0, ON.useCallback)((function(NN, nN) {
          MN((function(eN) {
            var tN = Math.round(NN),
              ON = Math.round(nN);
            return eN.containerWidth === tN && eN.containerHeight === ON ? eN : {
              containerWidth: tN,
              containerHeight: ON
            }
          }))
        }), []);
      (0, ON.useEffect)((function() {
        var NN = function(NN) {
          var nN, eN = NN[0].contentRect,
            tN = eN.width,
            ON = eN.height;
          DN(tN, ON), null === (nN = oN.current) || void 0 === nN || nN.call(oN, tN, ON)
        };
        iN > 0 && (NN = uN()(NN, iN, {
          trailing: !0,
          leading: !1
        }));
        var nN = new ResizeObserver(NN),
          eN = cN.current.getBoundingClientRect(),
          tN = eN.width,
          ON = eN.height;
        return DN(tN, ON), nN.observe(cN.current),
          function() {
            nN.disconnect()
          }
      }), [DN, iN]);
      var pN = (0, ON.useMemo)((function() {
        var NN = CN.containerWidth,
          nN = CN.containerHeight;
        if (NN < 0 || nN < 0) return null;
        (0, HN.e)((0, KN.F)(LN) || (0, KN.F)(TN), "The width(%s) and height(%s) are both fixed numbers,\n       maybe you don't need to use a ResponsiveContainer.", LN, TN), (0, HN.e)(!eN || eN > 0, "The aspect(%s) must be greater than zero.", eN);
        var tN = (0, KN.F)(LN) ? NN : LN,
          VN = (0, KN.F)(TN) ? nN : TN;
        eN && eN > 0 && (tN ? VN = tN / eN : VN && (tN = VN * eN), YN && VN > YN && (VN = YN)), (0, HN.e)(tN > 0 || VN > 0, "The width(%s) and height(%s) of chart should be greater than 0,\n       please check the style of container, or the props width(%s) and height(%s),\n       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the\n       height and width.", tN, VN, LN, TN, RN, XN, eN);
        var uN = !Array.isArray(gN) && (0, FN.j)(gN.type).endsWith("Chart");
        return ON.Children.map(gN, (function(NN) {
          return ON.isValidElement(NN) ? (0, ON.cloneElement)(NN, dN({
            width: tN,
            height: VN
          }, uN ? {
            style: dN({
              height: "100%",
              width: "100%",
              maxHeight: VN,
              maxWidth: tN
            }, NN.props.style)
          } : {})) : NN
        }))
      }), [eN, gN, TN, YN, XN, RN, CN, LN]);
      return ON.createElement("div", {
        id: wN ? "".concat(wN) : void 0,
        className: (0, tN.c)("recharts-responsive-container", ZN),
        style: dN(dN({}, sN), {}, {
          width: LN,
          height: TN,
          minWidth: RN,
          minHeight: XN,
          maxHeight: YN
        }),
        ref: cN
      }, pN)
    }))
  },
  8579: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => kN
    });
    var tN = eN(77),
      ON = eN(7820),
      VN = eN.n(ON),
      uN = eN(7500),
      KN = eN(7570),
      HN = eN(8427),
      FN = eN(7837),
      fN = eN(8587);

    function rN(NN) {
      return rN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, rN(NN)
    }

    function dN(NN, nN) {
      return function(NN) {
        if (Array.isArray(NN)) return NN
      }(NN) || function(NN, nN) {
        var eN = null == NN ? null : "undefined" != typeof Symbol && NN[Symbol.iterator] || NN["@@iterator"];
        if (null != eN) {
          var tN, ON, VN, uN, KN = [],
            HN = !0,
            FN = !1;
          try {
            if (VN = (eN = eN.call(NN)).next, 0 === nN) {
              if (Object(eN) !== eN) return;
              HN = !1
            } else
              for (; !(HN = (tN = VN.call(eN)).done) && (KN.push(tN.value), KN.length !== nN); HN = !0);
          } catch (NN) {
            FN = !0, ON = NN
          } finally {
            try {
              if (!HN && null != eN.return && (uN = eN.return(), Object(uN) !== uN)) return
            } finally {
              if (FN) throw ON
            }
          }
          return KN
        }
      }(NN, nN) || function(NN, nN) {
        if (!NN) return;
        if ("string" === typeof NN) return LN(NN, nN);
        var eN = Object.prototype.toString.call(NN).slice(8, -1);
        "Object" === eN && NN.constructor && (eN = NN.constructor.name);
        if ("Map" === eN || "Set" === eN) return Array.from(NN);
        if ("Arguments" === eN || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eN)) return LN(NN, nN)
      }(NN, nN) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function LN(NN, nN) {
      (null == nN || nN > NN.length) && (nN = NN.length);
      for (var eN = 0, tN = new Array(nN); eN < nN; eN++) tN[eN] = NN[eN];
      return tN
    }

    function BN(NN, nN) {
      for (var eN = 0; eN < nN.length; eN++) {
        var tN = nN[eN];
        tN.enumerable = tN.enumerable || !1, tN.configurable = !0, "value" in tN && (tN.writable = !0), Object.defineProperty(NN, jN(tN.key), tN)
      }
    }

    function jN(NN) {
      var nN = function(NN, nN) {
        if ("object" != rN(NN) || !NN) return NN;
        var eN = NN[Symbol.toPrimitive];
        if (void 0 !== eN) {
          var tN = eN.call(NN, nN || "default");
          if ("object" != rN(tN)) return tN;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === nN ? String : Number)(NN)
      }(NN, "string");
      return "symbol" == rN(nN) ? nN : nN + ""
    }
    var TN = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      hN = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      RN = /^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/,
      XN = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,
      YN = {
        cm: 96 / 2.54,
        mm: 96 / 25.4,
        pt: 96 / 72,
        pc: 16,
        in: 96,
        Q: 96 / 101.6,
        px: 1
      },
      gN = Object.keys(YN),
      JN = "NaN";
    var iN = function() {
      function NN(nN, eN) {
        ! function(NN, nN) {
          if (!(NN instanceof nN)) throw new TypeError("Cannot call a class as a function")
        }(this, NN), this.num = nN, this.unit = eN, this.num = nN, this.unit = eN, Number.isNaN(nN) && (this.unit = ""), "" === eN || RN.test(eN) || (this.num = NaN, this.unit = ""), gN.includes(eN) && (this.num = function(NN, nN) {
          return NN * YN[nN]
        }(nN, eN), this.unit = "px")
      }
      return nN = NN, tN = [{
        key: "parse",
        value: function(nN) {
          var eN, tN = dN(null !== (eN = XN.exec(nN)) && void 0 !== eN ? eN : [], 3),
            ON = tN[1],
            VN = tN[2];
          return new NN(parseFloat(ON), null !== VN && void 0 !== VN ? VN : "")
        }
      }], (eN = [{
        key: "add",
        value: function(nN) {
          return this.unit !== nN.unit ? new NN(NaN, "") : new NN(this.num + nN.num, this.unit)
        }
      }, {
        key: "subtract",
        value: function(nN) {
          return this.unit !== nN.unit ? new NN(NaN, "") : new NN(this.num - nN.num, this.unit)
        }
      }, {
        key: "multiply",
        value: function(nN) {
          return "" !== this.unit && "" !== nN.unit && this.unit !== nN.unit ? new NN(NaN, "") : new NN(this.num * nN.num, this.unit || nN.unit)
        }
      }, {
        key: "divide",
        value: function(nN) {
          return "" !== this.unit && "" !== nN.unit && this.unit !== nN.unit ? new NN(NaN, "") : new NN(this.num / nN.num, this.unit || nN.unit)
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
      }]) && BN(nN.prototype, eN), tN && BN(nN, tN), Object.defineProperty(nN, "prototype", {
        writable: !1
      }), nN;
      var nN, eN, tN
    }();

    function wN(NN) {
      if (NN.includes(JN)) return JN;
      for (var nN = NN; nN.includes("*") || nN.includes("/");) {
        var eN, tN = dN(null !== (eN = TN.exec(nN)) && void 0 !== eN ? eN : [], 4),
          ON = tN[1],
          VN = tN[2],
          uN = tN[3],
          KN = iN.parse(null !== ON && void 0 !== ON ? ON : ""),
          HN = iN.parse(null !== uN && void 0 !== uN ? uN : ""),
          FN = "*" === VN ? KN.multiply(HN) : KN.divide(HN);
        if (FN.isNaN()) return JN;
        nN = nN.replace(TN, FN.toString())
      }
      for (; nN.includes("+") || /.-\d+(?:\.\d+)?/.test(nN);) {
        var fN, rN = dN(null !== (fN = hN.exec(nN)) && void 0 !== fN ? fN : [], 4),
          LN = rN[1],
          BN = rN[2],
          jN = rN[3],
          RN = iN.parse(null !== LN && void 0 !== LN ? LN : ""),
          XN = iN.parse(null !== jN && void 0 !== jN ? jN : ""),
          YN = "+" === BN ? RN.add(XN) : RN.subtract(XN);
        if (YN.isNaN()) return JN;
        nN = nN.replace(hN, YN.toString())
      }
      return nN
    }
    var ZN = /\(([^()]*)\)/;

    function bN(NN) {
      var nN = NN.replace(/\s+/g, "");
      return nN = function(NN) {
        for (var nN = NN; nN.includes("(");) {
          var eN = dN(ZN.exec(nN), 2)[1];
          nN = nN.replace(ZN, wN(eN))
        }
        return nN
      }(nN), nN = wN(nN)
    }

    function GN(NN) {
      var nN = function(NN) {
        try {
          return bN(NN)
        } catch (nN) {
          return JN
        }
      }(NN.slice(5, -1));
      return nN === JN ? "" : nN
    }
    var sN = ["x", "y", "lineHeight", "capHeight", "scaleToFit", "textAnchor", "verticalAnchor", "fill"],
      cN = ["dx", "dy", "angle", "className", "breakAll"];

    function oN() {
      return oN = Object.assign ? Object.assign.bind() : function(NN) {
        for (var nN = 1; nN < arguments.length; nN++) {
          var eN = arguments[nN];
          for (var tN in eN) Object.prototype.hasOwnProperty.call(eN, tN) && (NN[tN] = eN[tN])
        }
        return NN
      }, oN.apply(this, arguments)
    }

    function yN(NN, nN) {
      if (null == NN) return {};
      var eN, tN, ON = function(NN, nN) {
        if (null == NN) return {};
        var eN = {};
        for (var tN in NN)
          if (Object.prototype.hasOwnProperty.call(NN, tN)) {
            if (nN.indexOf(tN) >= 0) continue;
            eN[tN] = NN[tN]
          } return eN
      }(NN, nN);
      if (Object.getOwnPropertySymbols) {
        var VN = Object.getOwnPropertySymbols(NN);
        for (tN = 0; tN < VN.length; tN++) eN = VN[tN], nN.indexOf(eN) >= 0 || Object.prototype.propertyIsEnumerable.call(NN, eN) && (ON[eN] = NN[eN])
      }
      return ON
    }

    function CN(NN, nN) {
      return function(NN) {
        if (Array.isArray(NN)) return NN
      }(NN) || function(NN, nN) {
        var eN = null == NN ? null : "undefined" != typeof Symbol && NN[Symbol.iterator] || NN["@@iterator"];
        if (null != eN) {
          var tN, ON, VN, uN, KN = [],
            HN = !0,
            FN = !1;
          try {
            if (VN = (eN = eN.call(NN)).next, 0 === nN) {
              if (Object(eN) !== eN) return;
              HN = !1
            } else
              for (; !(HN = (tN = VN.call(eN)).done) && (KN.push(tN.value), KN.length !== nN); HN = !0);
          } catch (NN) {
            FN = !0, ON = NN
          } finally {
            try {
              if (!HN && null != eN.return && (uN = eN.return(), Object(uN) !== uN)) return
            } finally {
              if (FN) throw ON
            }
          }
          return KN
        }
      }(NN, nN) || function(NN, nN) {
        if (!NN) return;
        if ("string" === typeof NN) return MN(NN, nN);
        var eN = Object.prototype.toString.call(NN).slice(8, -1);
        "Object" === eN && NN.constructor && (eN = NN.constructor.name);
        if ("Map" === eN || "Set" === eN) return Array.from(NN);
        if ("Arguments" === eN || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eN)) return MN(NN, nN)
      }(NN, nN) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function MN(NN, nN) {
      (null == nN || nN > NN.length) && (nN = NN.length);
      for (var eN = 0, tN = new Array(nN); eN < nN; eN++) tN[eN] = NN[eN];
      return tN
    }
    var DN = /[ \f\n\r\t\v\u2028\u2029]+/,
      pN = function(NN) {
        var nN = NN.children,
          eN = NN.breakAll,
          tN = NN.style;
        try {
          var ON = [];
          return VN()(nN) || (ON = eN ? nN.toString().split("") : nN.toString().split(DN)), {
            wordsWithComputedWidth: ON.map((function(NN) {
              return {
                word: NN,
                width: (0, fN.h)(NN, tN).width
              }
            })),
            spaceWidth: eN ? 0 : (0, fN.h)("\xa0", tN).width
          }
        } catch (uN) {
          return null
        }
      },
      vN = function(NN) {
        return [{
          words: VN()(NN) ? [] : NN.toString().split(DN)
        }]
      },
      IN = function(NN) {
        var nN = NN.width,
          eN = NN.scaleToFit,
          tN = NN.children,
          ON = NN.style,
          VN = NN.breakAll,
          uN = NN.maxLines;
        if ((nN || eN) && !HN.b.isSsr) {
          var FN = pN({
            breakAll: VN,
            children: tN,
            style: ON
          });
          return FN ? function(NN, nN, eN, tN, ON) {
            var VN = NN.maxLines,
              uN = NN.children,
              HN = NN.style,
              FN = NN.breakAll,
              fN = (0, KN.C)(VN),
              rN = uN,
              dN = function() {
                return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : []).reduce((function(NN, nN) {
                  var VN = nN.word,
                    uN = nN.width,
                    KN = NN[NN.length - 1];
                  if (KN && (null == tN || ON || KN.width + uN + eN < Number(tN))) KN.words.push(VN), KN.width += uN + eN;
                  else {
                    var HN = {
                      words: [VN],
                      width: uN
                    };
                    NN.push(HN)
                  }
                  return NN
                }), [])
              },
              LN = dN(nN);
            if (!fN) return LN;
            for (var BN, jN = function(NN) {
                var nN = rN.slice(0, NN),
                  eN = pN({
                    breakAll: FN,
                    style: HN,
                    children: nN + "\u2026"
                  }).wordsWithComputedWidth,
                  ON = dN(eN),
                  uN = ON.length > VN || function(NN) {
                    return NN.reduce((function(NN, nN) {
                      return NN.width > nN.width ? NN : nN
                    }))
                  }(ON).width > Number(tN);
                return [uN, ON]
              }, TN = 0, hN = rN.length - 1, RN = 0; TN <= hN && RN <= rN.length - 1;) {
              var XN = Math.floor((TN + hN) / 2),
                YN = CN(jN(XN - 1), 2),
                gN = YN[0],
                JN = YN[1],
                iN = CN(jN(XN), 1)[0];
              if (gN || iN || (TN = XN + 1), gN && iN && (hN = XN - 1), !gN && iN) {
                BN = JN;
                break
              }
              RN++
            }
            return BN || LN
          }({
            breakAll: VN,
            children: tN,
            maxLines: uN,
            style: ON
          }, FN.wordsWithComputedWidth, FN.spaceWidth, nN, eN) : vN(tN)
        }
        return vN(tN)
      },
      SN = "#808080",
      kN = function(NN) {
        var nN = NN.x,
          eN = void 0 === nN ? 0 : nN,
          ON = NN.y,
          VN = void 0 === ON ? 0 : ON,
          HN = NN.lineHeight,
          fN = void 0 === HN ? "1em" : HN,
          rN = NN.capHeight,
          dN = void 0 === rN ? "0.71em" : rN,
          LN = NN.scaleToFit,
          BN = void 0 !== LN && LN,
          jN = NN.textAnchor,
          TN = void 0 === jN ? "start" : jN,
          hN = NN.verticalAnchor,
          RN = void 0 === hN ? "end" : hN,
          XN = NN.fill,
          YN = void 0 === XN ? SN : XN,
          gN = yN(NN, sN),
          JN = (0, tN.useMemo)((function() {
            return IN({
              breakAll: gN.breakAll,
              children: gN.children,
              maxLines: gN.maxLines,
              scaleToFit: BN,
              style: gN.style,
              width: gN.width
            })
          }), [gN.breakAll, gN.children, gN.maxLines, BN, gN.style, gN.width]),
          iN = gN.dx,
          wN = gN.dy,
          ZN = gN.angle,
          bN = gN.className,
          CN = gN.breakAll,
          MN = yN(gN, cN);
        if (!(0, KN.y)(eN) || !(0, KN.y)(VN)) return null;
        var DN, pN = eN + ((0, KN.C)(iN) ? iN : 0),
          vN = VN + ((0, KN.C)(wN) ? wN : 0);
        switch (RN) {
          case "start":
            DN = GN("calc(".concat(dN, ")"));
            break;
          case "middle":
            DN = GN("calc(".concat((JN.length - 1) / 2, " * -").concat(fN, " + (").concat(dN, " / 2))"));
            break;
          default:
            DN = GN("calc(".concat(JN.length - 1, " * -").concat(fN, ")"))
        }
        var kN = [];
        if (BN) {
          var UN = JN[0].width,
            QN = gN.width;
          kN.push("scale(".concat(((0, KN.C)(QN) ? QN / UN : 1) / UN, ")"))
        }
        return ZN && kN.push("rotate(".concat(ZN, ", ").concat(pN, ", ").concat(vN, ")")), kN.length && (MN.transform = kN.join(" ")), tN.createElement("text", oN({}, (0, FN.b)(MN, !0), {
          x: pN,
          y: vN,
          className: (0, uN.c)("recharts-text", bN),
          textAnchor: TN,
          fill: YN.includes("url") ? SN : YN
        }), JN.map((function(NN, nN) {
          var eN = NN.words.join(CN ? "" : " ");
          return tN.createElement("tspan", {
            x: pN,
            dy: 0 === nN ? DN : fN,
            key: "".concat(eN, "-").concat(nN)
          }, eN)
        })))
      }
  },
  8418: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => zN
    });
    var tN = eN(77),
      ON = eN(7917),
      VN = eN.n(ON),
      uN = eN(7820),
      KN = eN.n(uN),
      HN = eN(7500),
      FN = eN(7570);

    function fN(NN) {
      return fN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, fN(NN)
    }

    function rN() {
      return rN = Object.assign ? Object.assign.bind() : function(NN) {
        for (var nN = 1; nN < arguments.length; nN++) {
          var eN = arguments[nN];
          for (var tN in eN) Object.prototype.hasOwnProperty.call(eN, tN) && (NN[tN] = eN[tN])
        }
        return NN
      }, rN.apply(this, arguments)
    }

    function dN(NN, nN) {
      return function(NN) {
        if (Array.isArray(NN)) return NN
      }(NN) || function(NN, nN) {
        var eN = null == NN ? null : "undefined" != typeof Symbol && NN[Symbol.iterator] || NN["@@iterator"];
        if (null != eN) {
          var tN, ON, VN, uN, KN = [],
            HN = !0,
            FN = !1;
          try {
            if (VN = (eN = eN.call(NN)).next, 0 === nN) {
              if (Object(eN) !== eN) return;
              HN = !1
            } else
              for (; !(HN = (tN = VN.call(eN)).done) && (KN.push(tN.value), KN.length !== nN); HN = !0);
          } catch (NN) {
            FN = !0, ON = NN
          } finally {
            try {
              if (!HN && null != eN.return && (uN = eN.return(), Object(uN) !== uN)) return
            } finally {
              if (FN) throw ON
            }
          }
          return KN
        }
      }(NN, nN) || function(NN, nN) {
        if (!NN) return;
        if ("string" === typeof NN) return LN(NN, nN);
        var eN = Object.prototype.toString.call(NN).slice(8, -1);
        "Object" === eN && NN.constructor && (eN = NN.constructor.name);
        if ("Map" === eN || "Set" === eN) return Array.from(NN);
        if ("Arguments" === eN || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eN)) return LN(NN, nN)
      }(NN, nN) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function LN(NN, nN) {
      (null == nN || nN > NN.length) && (nN = NN.length);
      for (var eN = 0, tN = new Array(nN); eN < nN; eN++) tN[eN] = NN[eN];
      return tN
    }

    function BN(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function jN(NN) {
      for (var nN = 1; nN < arguments.length; nN++) {
        var eN = null != arguments[nN] ? arguments[nN] : {};
        nN % 2 ? BN(Object(eN), !0).forEach((function(nN) {
          TN(NN, nN, eN[nN])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : BN(Object(eN)).forEach((function(nN) {
          Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
        }))
      }
      return NN
    }

    function TN(NN, nN, eN) {
      return (nN = function(NN) {
        var nN = function(NN, nN) {
          if ("object" != fN(NN) || !NN) return NN;
          var eN = NN[Symbol.toPrimitive];
          if (void 0 !== eN) {
            var tN = eN.call(NN, nN || "default");
            if ("object" != fN(tN)) return tN;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === nN ? String : Number)(NN)
        }(NN, "string");
        return "symbol" == fN(nN) ? nN : nN + ""
      }(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }

    function hN(NN) {
      return Array.isArray(NN) && (0, FN.y)(NN[0]) && (0, FN.y)(NN[1]) ? NN.join(" ~ ") : NN
    }
    var RN = function(NN) {
      var nN = NN.separator,
        eN = void 0 === nN ? " : " : nN,
        ON = NN.contentStyle,
        uN = void 0 === ON ? {} : ON,
        fN = NN.itemStyle,
        LN = void 0 === fN ? {} : fN,
        BN = NN.labelStyle,
        TN = void 0 === BN ? {} : BN,
        RN = NN.payload,
        XN = NN.formatter,
        YN = NN.itemSorter,
        gN = NN.wrapperClassName,
        JN = NN.labelClassName,
        iN = NN.label,
        wN = NN.labelFormatter,
        ZN = NN.accessibilityLayer,
        bN = void 0 !== ZN && ZN,
        GN = jN({
          margin: 0,
          padding: 10,
          backgroundColor: "#fff",
          border: "1px solid #ccc",
          whiteSpace: "nowrap"
        }, uN),
        sN = jN({
          margin: 0
        }, TN),
        cN = !KN()(iN),
        oN = cN ? iN : "",
        yN = (0, HN.c)("recharts-default-tooltip", gN),
        CN = (0, HN.c)("recharts-tooltip-label", JN);
      cN && wN && void 0 !== RN && null !== RN && (oN = wN(iN, RN));
      var MN = bN ? {
        role: "status",
        "aria-live": "assertive"
      } : {};
      return tN.createElement("div", rN({
        className: yN,
        style: GN
      }, MN), tN.createElement("p", {
        className: CN,
        style: sN
      }, tN.isValidElement(oN) ? oN : "".concat(oN)), function() {
        if (RN && RN.length) {
          var NN = (YN ? VN()(RN, YN) : RN).map((function(NN, nN) {
            if ("none" === NN.type) return null;
            var ON = jN({
                display: "block",
                paddingTop: 4,
                paddingBottom: 4,
                color: NN.color || "#000"
              }, LN),
              VN = NN.formatter || XN || hN,
              uN = NN.value,
              KN = NN.name,
              HN = uN,
              fN = KN;
            if (VN && null != HN && null != fN) {
              var rN = VN(uN, KN, NN, nN, RN);
              if (Array.isArray(rN)) {
                var BN = dN(rN, 2);
                HN = BN[0], fN = BN[1]
              } else HN = rN
            }
            return tN.createElement("li", {
              className: "recharts-tooltip-item",
              key: "tooltip-item-".concat(nN),
              style: ON
            }, (0, FN.y)(fN) ? tN.createElement("span", {
              className: "recharts-tooltip-item-name"
            }, fN) : null, (0, FN.y)(fN) ? tN.createElement("span", {
              className: "recharts-tooltip-item-separator"
            }, eN) : null, tN.createElement("span", {
              className: "recharts-tooltip-item-value"
            }, HN), tN.createElement("span", {
              className: "recharts-tooltip-item-unit"
            }, NN.unit || ""))
          }));
          return tN.createElement("ul", {
            className: "recharts-tooltip-item-list",
            style: {
              padding: 0,
              margin: 0
            }
          }, NN)
        }
        return null
      }())
    };

    function XN(NN) {
      return XN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, XN(NN)
    }

    function YN(NN, nN, eN) {
      return (nN = function(NN) {
        var nN = function(NN, nN) {
          if ("object" != XN(NN) || !NN) return NN;
          var eN = NN[Symbol.toPrimitive];
          if (void 0 !== eN) {
            var tN = eN.call(NN, nN || "default");
            if ("object" != XN(tN)) return tN;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === nN ? String : Number)(NN)
        }(NN, "string");
        return "symbol" == XN(nN) ? nN : nN + ""
      }(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }
    var gN = "recharts-tooltip-wrapper",
      JN = {
        visibility: "hidden"
      };

    function iN(NN) {
      var nN = NN.coordinate,
        eN = NN.translateX,
        tN = NN.translateY;
      return (0, HN.c)(gN, YN(YN(YN(YN({}, "".concat(gN, "-right"), (0, FN.C)(eN) && nN && (0, FN.C)(nN.x) && eN >= nN.x), "".concat(gN, "-left"), (0, FN.C)(eN) && nN && (0, FN.C)(nN.x) && eN < nN.x), "".concat(gN, "-bottom"), (0, FN.C)(tN) && nN && (0, FN.C)(nN.y) && tN >= nN.y), "".concat(gN, "-top"), (0, FN.C)(tN) && nN && (0, FN.C)(nN.y) && tN < nN.y))
    }

    function wN(NN) {
      var nN = NN.allowEscapeViewBox,
        eN = NN.coordinate,
        tN = NN.key,
        ON = NN.offsetTopLeft,
        VN = NN.position,
        uN = NN.reverseDirection,
        KN = NN.tooltipDimension,
        HN = NN.viewBox,
        fN = NN.viewBoxDimension;
      if (VN && (0, FN.C)(VN[tN])) return VN[tN];
      var rN = eN[tN] - KN - ON,
        dN = eN[tN] + ON;
      return nN[tN] ? uN[tN] ? rN : dN : uN[tN] ? rN < HN[tN] ? Math.max(dN, HN[tN]) : Math.max(rN, HN[tN]) : dN + KN > HN[tN] + fN ? Math.max(rN, HN[tN]) : Math.max(dN, HN[tN])
    }

    function ZN(NN) {
      return ZN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, ZN(NN)
    }

    function bN(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function GN(NN) {
      for (var nN = 1; nN < arguments.length; nN++) {
        var eN = null != arguments[nN] ? arguments[nN] : {};
        nN % 2 ? bN(Object(eN), !0).forEach((function(nN) {
          MN(NN, nN, eN[nN])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : bN(Object(eN)).forEach((function(nN) {
          Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
        }))
      }
      return NN
    }

    function sN(NN, nN) {
      for (var eN = 0; eN < nN.length; eN++) {
        var tN = nN[eN];
        tN.enumerable = tN.enumerable || !1, tN.configurable = !0, "value" in tN && (tN.writable = !0), Object.defineProperty(NN, DN(tN.key), tN)
      }
    }

    function cN(NN, nN, eN) {
      return nN = yN(nN),
        function(NN, nN) {
          if (nN && ("object" === ZN(nN) || "function" === typeof nN)) return nN;
          if (void 0 !== nN) throw new TypeError("Derived constructors may only return object or undefined");
          return function(NN) {
            if (void 0 === NN) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return NN
          }(NN)
        }(NN, oN() ? Reflect.construct(nN, eN || [], yN(NN).constructor) : nN.apply(NN, eN))
    }

    function oN() {
      try {
        var NN = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (NN) {}
      return (oN = function() {
        return !!NN
      })()
    }

    function yN(NN) {
      return yN = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(NN) {
        return NN.__proto__ || Object.getPrototypeOf(NN)
      }, yN(NN)
    }

    function CN(NN, nN) {
      return CN = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(NN, nN) {
        return NN.__proto__ = nN, NN
      }, CN(NN, nN)
    }

    function MN(NN, nN, eN) {
      return (nN = DN(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }

    function DN(NN) {
      var nN = function(NN, nN) {
        if ("object" != ZN(NN) || !NN) return NN;
        var eN = NN[Symbol.toPrimitive];
        if (void 0 !== eN) {
          var tN = eN.call(NN, nN || "default");
          if ("object" != ZN(tN)) return tN;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === nN ? String : Number)(NN)
      }(NN, "string");
      return "symbol" == ZN(nN) ? nN : nN + ""
    }
    var pN = function(NN) {
        function nN() {
          var NN;
          ! function(NN, nN) {
            if (!(NN instanceof nN)) throw new TypeError("Cannot call a class as a function")
          }(this, nN);
          for (var eN = arguments.length, tN = new Array(eN), ON = 0; ON < eN; ON++) tN[ON] = arguments[ON];
          return MN(NN = cN(this, nN, [].concat(tN)), "state", {
            dismissed: !1,
            dismissedAtCoordinate: {
              x: 0,
              y: 0
            },
            lastBoundingBox: {
              width: -1,
              height: -1
            }
          }), MN(NN, "handleKeyDown", (function(nN) {
            var eN, tN, ON, VN;
            "Escape" === nN.key && NN.setState({
              dismissed: !0,
              dismissedAtCoordinate: {
                x: null !== (eN = null === (tN = NN.props.coordinate) || void 0 === tN ? void 0 : tN.x) && void 0 !== eN ? eN : 0,
                y: null !== (ON = null === (VN = NN.props.coordinate) || void 0 === VN ? void 0 : VN.y) && void 0 !== ON ? ON : 0
              }
            })
          })), NN
        }
        return function(NN, nN) {
          if ("function" !== typeof nN && null !== nN) throw new TypeError("Super expression must either be null or a function");
          NN.prototype = Object.create(nN && nN.prototype, {
            constructor: {
              value: NN,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(NN, "prototype", {
            writable: !1
          }), nN && CN(NN, nN)
        }(nN, NN), eN = nN, (ON = [{
          key: "updateBBox",
          value: function() {
            if (this.wrapperNode && this.wrapperNode.getBoundingClientRect) {
              var NN = this.wrapperNode.getBoundingClientRect();
              (Math.abs(NN.width - this.state.lastBoundingBox.width) > 1 || Math.abs(NN.height - this.state.lastBoundingBox.height) > 1) && this.setState({
                lastBoundingBox: {
                  width: NN.width,
                  height: NN.height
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
            var NN, nN;
            this.props.active && this.updateBBox(), this.state.dismissed && ((null === (NN = this.props.coordinate) || void 0 === NN ? void 0 : NN.x) === this.state.dismissedAtCoordinate.x && (null === (nN = this.props.coordinate) || void 0 === nN ? void 0 : nN.y) === this.state.dismissedAtCoordinate.y || (this.state.dismissed = !1))
          }
        }, {
          key: "render",
          value: function() {
            var NN = this,
              nN = this.props,
              eN = nN.active,
              ON = nN.allowEscapeViewBox,
              VN = nN.animationDuration,
              uN = nN.animationEasing,
              KN = nN.children,
              HN = nN.coordinate,
              FN = nN.hasPayload,
              fN = nN.isAnimationActive,
              rN = nN.offset,
              dN = nN.position,
              LN = nN.reverseDirection,
              BN = nN.useTranslate3d,
              jN = nN.viewBox,
              TN = nN.wrapperStyle,
              hN = function(NN) {
                var nN, eN, tN = NN.allowEscapeViewBox,
                  ON = NN.coordinate,
                  VN = NN.offsetTopLeft,
                  uN = NN.position,
                  KN = NN.reverseDirection,
                  HN = NN.tooltipBox,
                  FN = NN.useTranslate3d,
                  fN = NN.viewBox;
                return {
                  cssProperties: HN.height > 0 && HN.width > 0 && ON ? function(NN) {
                    var nN = NN.translateX,
                      eN = NN.translateY;
                    return {
                      transform: NN.useTranslate3d ? "translate3d(".concat(nN, "px, ").concat(eN, "px, 0)") : "translate(".concat(nN, "px, ").concat(eN, "px)")
                    }
                  }({
                    translateX: nN = wN({
                      allowEscapeViewBox: tN,
                      coordinate: ON,
                      key: "x",
                      offsetTopLeft: VN,
                      position: uN,
                      reverseDirection: KN,
                      tooltipDimension: HN.width,
                      viewBox: fN,
                      viewBoxDimension: fN.width
                    }),
                    translateY: eN = wN({
                      allowEscapeViewBox: tN,
                      coordinate: ON,
                      key: "y",
                      offsetTopLeft: VN,
                      position: uN,
                      reverseDirection: KN,
                      tooltipDimension: HN.height,
                      viewBox: fN,
                      viewBoxDimension: fN.height
                    }),
                    useTranslate3d: FN
                  }) : JN,
                  cssClasses: iN({
                    translateX: nN,
                    translateY: eN,
                    coordinate: ON
                  })
                }
              }({
                allowEscapeViewBox: ON,
                coordinate: HN,
                offsetTopLeft: rN,
                position: dN,
                reverseDirection: LN,
                tooltipBox: this.state.lastBoundingBox,
                useTranslate3d: BN,
                viewBox: jN
              }),
              RN = hN.cssClasses,
              XN = hN.cssProperties,
              YN = GN(GN({
                transition: fN && eN ? "transform ".concat(VN, "ms ").concat(uN) : void 0
              }, XN), {}, {
                pointerEvents: "none",
                visibility: !this.state.dismissed && eN && FN ? "visible" : "hidden",
                position: "absolute",
                top: 0,
                left: 0
              }, TN);
            return tN.createElement("div", {
              tabIndex: -1,
              className: RN,
              style: YN,
              ref: function(nN) {
                NN.wrapperNode = nN
              }
            }, KN)
          }
        }]) && sN(eN.prototype, ON), VN && sN(eN, VN), Object.defineProperty(eN, "prototype", {
          writable: !1
        }), eN;
        var eN, ON, VN
      }(tN.PureComponent),
      vN = eN(8427),
      IN = eN(8435);

    function SN(NN) {
      return SN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, SN(NN)
    }

    function kN(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function UN(NN) {
      for (var nN = 1; nN < arguments.length; nN++) {
        var eN = null != arguments[nN] ? arguments[nN] : {};
        nN % 2 ? kN(Object(eN), !0).forEach((function(nN) {
          EN(NN, nN, eN[nN])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : kN(Object(eN)).forEach((function(nN) {
          Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
        }))
      }
      return NN
    }

    function QN(NN, nN) {
      for (var eN = 0; eN < nN.length; eN++) {
        var tN = nN[eN];
        tN.enumerable = tN.enumerable || !1, tN.configurable = !0, "value" in tN && (tN.writable = !0), Object.defineProperty(NN, mN(tN.key), tN)
      }
    }

    function lN(NN, nN, eN) {
      return nN = aN(nN),
        function(NN, nN) {
          if (nN && ("object" === SN(nN) || "function" === typeof nN)) return nN;
          if (void 0 !== nN) throw new TypeError("Derived constructors may only return object or undefined");
          return function(NN) {
            if (void 0 === NN) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return NN
          }(NN)
        }(NN, xN() ? Reflect.construct(nN, eN || [], aN(NN).constructor) : nN.apply(NN, eN))
    }

    function xN() {
      try {
        var NN = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (NN) {}
      return (xN = function() {
        return !!NN
      })()
    }

    function aN(NN) {
      return aN = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(NN) {
        return NN.__proto__ || Object.getPrototypeOf(NN)
      }, aN(NN)
    }

    function PN(NN, nN) {
      return PN = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(NN, nN) {
        return NN.__proto__ = nN, NN
      }, PN(NN, nN)
    }

    function EN(NN, nN, eN) {
      return (nN = mN(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }

    function mN(NN) {
      var nN = function(NN, nN) {
        if ("object" != SN(NN) || !NN) return NN;
        var eN = NN[Symbol.toPrimitive];
        if (void 0 !== eN) {
          var tN = eN.call(NN, nN || "default");
          if ("object" != SN(tN)) return tN;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === nN ? String : Number)(NN)
      }(NN, "string");
      return "symbol" == SN(nN) ? nN : nN + ""
    }

    function WN(NN) {
      return NN.dataKey
    }
    var zN = function(NN) {
      function nN() {
        return function(NN, nN) {
          if (!(NN instanceof nN)) throw new TypeError("Cannot call a class as a function")
        }(this, nN), lN(this, nN, arguments)
      }
      return function(NN, nN) {
        if ("function" !== typeof nN && null !== nN) throw new TypeError("Super expression must either be null or a function");
        NN.prototype = Object.create(nN && nN.prototype, {
          constructor: {
            value: NN,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(NN, "prototype", {
          writable: !1
        }), nN && PN(NN, nN)
      }(nN, NN), eN = nN, (ON = [{
        key: "render",
        value: function() {
          var NN = this,
            nN = this.props,
            eN = nN.active,
            ON = nN.allowEscapeViewBox,
            VN = nN.animationDuration,
            uN = nN.animationEasing,
            KN = nN.content,
            HN = nN.coordinate,
            FN = nN.filterNull,
            fN = nN.isAnimationActive,
            rN = nN.offset,
            dN = nN.payload,
            LN = nN.payloadUniqBy,
            BN = nN.position,
            jN = nN.reverseDirection,
            TN = nN.useTranslate3d,
            hN = nN.viewBox,
            XN = nN.wrapperStyle,
            YN = null !== dN && void 0 !== dN ? dN : [];
          FN && YN.length && (YN = (0, IN.b)(dN.filter((function(nN) {
            return null != nN.value && (!0 !== nN.hide || NN.props.includeHidden)
          })), LN, WN));
          var gN = YN.length > 0;
          return tN.createElement(pN, {
            allowEscapeViewBox: ON,
            animationDuration: VN,
            animationEasing: uN,
            isAnimationActive: fN,
            active: eN,
            coordinate: HN,
            hasPayload: gN,
            offset: rN,
            position: BN,
            reverseDirection: jN,
            useTranslate3d: TN,
            viewBox: hN,
            wrapperStyle: XN
          }, function(NN, nN) {
            return tN.isValidElement(NN) ? tN.cloneElement(NN, nN) : "function" === typeof NN ? tN.createElement(NN, nN) : tN.createElement(RN, nN)
          }(KN, UN(UN({}, this.props), {}, {
            payload: YN
          })))
        }
      }]) && QN(eN.prototype, ON), VN && QN(eN, VN), Object.defineProperty(eN, "prototype", {
        writable: !1
      }), eN;
      var eN, ON, VN
    }(tN.PureComponent);
    EN(zN, "displayName", "Tooltip"), EN(zN, "defaultProps", {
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
      isAnimationActive: !vN.b.isSsr,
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
  8416: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => FN
    });
    var tN = eN(77),
      ON = eN(7500),
      VN = eN(7837),
      uN = ["children", "className"];

    function KN() {
      return KN = Object.assign ? Object.assign.bind() : function(NN) {
        for (var nN = 1; nN < arguments.length; nN++) {
          var eN = arguments[nN];
          for (var tN in eN) Object.prototype.hasOwnProperty.call(eN, tN) && (NN[tN] = eN[tN])
        }
        return NN
      }, KN.apply(this, arguments)
    }

    function HN(NN, nN) {
      if (null == NN) return {};
      var eN, tN, ON = function(NN, nN) {
        if (null == NN) return {};
        var eN = {};
        for (var tN in NN)
          if (Object.prototype.hasOwnProperty.call(NN, tN)) {
            if (nN.indexOf(tN) >= 0) continue;
            eN[tN] = NN[tN]
          } return eN
      }(NN, nN);
      if (Object.getOwnPropertySymbols) {
        var VN = Object.getOwnPropertySymbols(NN);
        for (tN = 0; tN < VN.length; tN++) eN = VN[tN], nN.indexOf(eN) >= 0 || Object.prototype.propertyIsEnumerable.call(NN, eN) && (ON[eN] = NN[eN])
      }
      return ON
    }
    var FN = tN.forwardRef((function(NN, nN) {
      var eN = NN.children,
        FN = NN.className,
        fN = HN(NN, uN),
        rN = (0, ON.c)("recharts-layer", FN);
      return tN.createElement("g", KN({
        className: rN
      }, (0, VN.b)(fN, !0), {
        ref: nN
      }), eN)
    }))
  },
  8412: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => FN
    });
    var tN = eN(77),
      ON = eN(7500),
      VN = eN(7837),
      uN = ["children", "width", "height", "viewBox", "className", "style", "title", "desc"];

    function KN() {
      return KN = Object.assign ? Object.assign.bind() : function(NN) {
        for (var nN = 1; nN < arguments.length; nN++) {
          var eN = arguments[nN];
          for (var tN in eN) Object.prototype.hasOwnProperty.call(eN, tN) && (NN[tN] = eN[tN])
        }
        return NN
      }, KN.apply(this, arguments)
    }

    function HN(NN, nN) {
      if (null == NN) return {};
      var eN, tN, ON = function(NN, nN) {
        if (null == NN) return {};
        var eN = {};
        for (var tN in NN)
          if (Object.prototype.hasOwnProperty.call(NN, tN)) {
            if (nN.indexOf(tN) >= 0) continue;
            eN[tN] = NN[tN]
          } return eN
      }(NN, nN);
      if (Object.getOwnPropertySymbols) {
        var VN = Object.getOwnPropertySymbols(NN);
        for (tN = 0; tN < VN.length; tN++) eN = VN[tN], nN.indexOf(eN) >= 0 || Object.prototype.propertyIsEnumerable.call(NN, eN) && (ON[eN] = NN[eN])
      }
      return ON
    }

    function FN(NN) {
      var nN = NN.children,
        eN = NN.width,
        FN = NN.height,
        fN = NN.viewBox,
        rN = NN.className,
        dN = NN.style,
        LN = NN.title,
        BN = NN.desc,
        jN = HN(NN, uN),
        TN = fN || {
          width: eN,
          height: FN,
          x: 0,
          y: 0
        },
        hN = (0, ON.c)("recharts-surface", rN);
      return tN.createElement("svg", KN({}, (0, VN.b)(jN, !0, "svg"), {
        className: hN,
        width: eN,
        height: FN,
        style: dN,
        viewBox: "".concat(TN.x, " ").concat(TN.y, " ").concat(TN.width, " ").concat(TN.height)
      }), tN.createElement("title", null, LN), tN.createElement("desc", null, BN), nN)
    }
  },
  8782: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => XN,
      h: () => JN,
      k: () => sN,
      o: () => GN,
      s: () => YN,
      v: () => bN,
      z: () => ZN,
      C: () => gN,
      G: () => wN,
      J: () => iN
    });
    var tN = eN(77),
      ON = eN(8406),
      VN = eN(8789),
      uN = eN.n(VN),
      KN = eN(8702),
      HN = eN.n(KN),
      FN = eN(7632),
      fN = eN.n(FN)()((function(NN) {
        return {
          x: NN.left,
          y: NN.top,
          width: NN.width,
          height: NN.height
        }
      }), (function(NN) {
        return ["l", NN.left, "t", NN.top, "w", NN.width, "h", NN.height].join("")
      })),
      rN = eN(7570);
    var dN = (0, tN.createContext)(void 0),
      LN = (0, tN.createContext)(void 0),
      BN = (0, tN.createContext)(void 0),
      jN = (0, tN.createContext)({}),
      TN = (0, tN.createContext)(void 0),
      hN = (0, tN.createContext)(0),
      RN = (0, tN.createContext)(0),
      XN = function(NN) {
        var nN = NN.state,
          eN = nN.xAxisMap,
          ON = nN.yAxisMap,
          VN = nN.offset,
          uN = NN.clipPathId,
          KN = NN.children,
          HN = NN.width,
          FN = NN.height,
          rN = fN(VN);
        return tN.createElement(dN.Provider, {
          value: eN
        }, tN.createElement(LN.Provider, {
          value: ON
        }, tN.createElement(jN.Provider, {
          value: VN
        }, tN.createElement(BN.Provider, {
          value: rN
        }, tN.createElement(TN.Provider, {
          value: uN
        }, tN.createElement(hN.Provider, {
          value: FN
        }, tN.createElement(RN.Provider, {
          value: HN
        }, KN)))))))
      },
      YN = function() {
        return (0, tN.useContext)(TN)
      };
    var gN = function(NN) {
        var nN = (0, tN.useContext)(dN);
        null == nN && (0, ON.b)(!1);
        var eN = nN[NN];
        return null == eN && (0, ON.b)(!1), eN
      },
      JN = function() {
        var NN = (0, tN.useContext)(dN);
        return (0, rN.h)(NN)
      },
      iN = function() {
        var NN = (0, tN.useContext)(LN);
        return uN()(NN, (function(NN) {
          return HN()(NN.domain, Number.isFinite)
        })) || (0, rN.h)(NN)
      },
      wN = function(NN) {
        var nN = (0, tN.useContext)(LN);
        null == nN && (0, ON.b)(!1);
        var eN = nN[NN];
        return null == eN && (0, ON.b)(!1), eN
      },
      ZN = function() {
        return (0, tN.useContext)(BN)
      },
      bN = function() {
        return (0, tN.useContext)(jN)
      },
      GN = function() {
        return (0, tN.useContext)(RN)
      },
      sN = function() {
        return (0, tN.useContext)(hN)
      }
  },
  8813: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => WN
    });
    var tN = eN(77);

    function ON() {}

    function VN(NN, nN, eN) {
      NN._context.bezierCurveTo((2 * NN._x0 + NN._x1) / 3, (2 * NN._y0 + NN._y1) / 3, (NN._x0 + 2 * NN._x1) / 3, (NN._y0 + 2 * NN._y1) / 3, (NN._x0 + 4 * NN._x1 + nN) / 6, (NN._y0 + 4 * NN._y1 + eN) / 6)
    }

    function uN(NN) {
      this._context = NN
    }

    function KN(NN) {
      this._context = NN
    }

    function HN(NN) {
      this._context = NN
    }
    uN.prototype = {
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
            VN(this, this._x1, this._y1);
          case 2:
            this._context.lineTo(this._x1, this._y1)
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(NN, nN) {
        switch (NN = +NN, nN = +nN, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(NN, nN) : this._context.moveTo(NN, nN);
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
          default:
            VN(this, NN, nN)
        }
        this._x0 = this._x1, this._x1 = NN, this._y0 = this._y1, this._y1 = nN
      }
    }, KN.prototype = {
      areaStart: ON,
      areaEnd: ON,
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
      point: function(NN, nN) {
        switch (NN = +NN, nN = +nN, this._point) {
          case 0:
            this._point = 1, this._x2 = NN, this._y2 = nN;
            break;
          case 1:
            this._point = 2, this._x3 = NN, this._y3 = nN;
            break;
          case 2:
            this._point = 3, this._x4 = NN, this._y4 = nN, this._context.moveTo((this._x0 + 4 * this._x1 + NN) / 6, (this._y0 + 4 * this._y1 + nN) / 6);
            break;
          default:
            VN(this, NN, nN)
        }
        this._x0 = this._x1, this._x1 = NN, this._y0 = this._y1, this._y1 = nN
      }
    }, HN.prototype = {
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
      point: function(NN, nN) {
        switch (NN = +NN, nN = +nN, this._point) {
          case 0:
            this._point = 1;
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3;
            var eN = (this._x0 + 4 * this._x1 + NN) / 6,
              tN = (this._y0 + 4 * this._y1 + nN) / 6;
            this._line ? this._context.lineTo(eN, tN) : this._context.moveTo(eN, tN);
            break;
          case 3:
            this._point = 4;
          default:
            VN(this, NN, nN)
        }
        this._x0 = this._x1, this._x1 = NN, this._y0 = this._y1, this._y1 = nN
      }
    };
    class FN {
      constructor(NN, nN) {
        this._context = NN, this._x = nN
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
      point(NN, nN) {
        switch (NN = +NN, nN = +nN, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(NN, nN) : this._context.moveTo(NN, nN);
            break;
          case 1:
            this._point = 2;
          default:
            this._x ? this._context.bezierCurveTo(this._x0 = (this._x0 + NN) / 2, this._y0, this._x0, nN, NN, nN) : this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + nN) / 2, NN, this._y0, NN, nN)
        }
        this._x0 = NN, this._y0 = nN
      }
    }

    function fN(NN) {
      this._context = NN
    }

    function rN(NN) {
      this._context = NN
    }

    function dN(NN) {
      return new rN(NN)
    }

    function LN(NN) {
      return NN < 0 ? -1 : 1
    }

    function BN(NN, nN, eN) {
      var tN = NN._x1 - NN._x0,
        ON = nN - NN._x1,
        VN = (NN._y1 - NN._y0) / (tN || ON < 0 && -0),
        uN = (eN - NN._y1) / (ON || tN < 0 && -0),
        KN = (VN * ON + uN * tN) / (tN + ON);
      return (LN(VN) + LN(uN)) * Math.min(Math.abs(VN), Math.abs(uN), .5 * Math.abs(KN)) || 0
    }

    function jN(NN, nN) {
      var eN = NN._x1 - NN._x0;
      return eN ? (3 * (NN._y1 - NN._y0) / eN - nN) / 2 : nN
    }

    function TN(NN, nN, eN) {
      var tN = NN._x0,
        ON = NN._y0,
        VN = NN._x1,
        uN = NN._y1,
        KN = (VN - tN) / 3;
      NN._context.bezierCurveTo(tN + KN, ON + KN * nN, VN - KN, uN - KN * eN, VN, uN)
    }

    function hN(NN) {
      this._context = NN
    }

    function RN(NN) {
      this._context = new XN(NN)
    }

    function XN(NN) {
      this._context = NN
    }

    function YN(NN) {
      this._context = NN
    }

    function gN(NN) {
      var nN, eN, tN = NN.length - 1,
        ON = new Array(tN),
        VN = new Array(tN),
        uN = new Array(tN);
      for (ON[0] = 0, VN[0] = 2, uN[0] = NN[0] + 2 * NN[1], nN = 1; nN < tN - 1; ++nN) ON[nN] = 1, VN[nN] = 4, uN[nN] = 4 * NN[nN] + 2 * NN[nN + 1];
      for (ON[tN - 1] = 2, VN[tN - 1] = 7, uN[tN - 1] = 8 * NN[tN - 1] + NN[tN], nN = 1; nN < tN; ++nN) eN = ON[nN] / VN[nN - 1], VN[nN] -= eN, uN[nN] -= eN * uN[nN - 1];
      for (ON[tN - 1] = uN[tN - 1] / VN[tN - 1], nN = tN - 2; nN >= 0; --nN) ON[nN] = (uN[nN] - ON[nN + 1]) / VN[nN];
      for (VN[tN - 1] = (NN[tN] + ON[tN - 1]) / 2, nN = 0; nN < tN - 1; ++nN) VN[nN] = 2 * NN[nN + 1] - ON[nN + 1];
      return [ON, VN]
    }

    function JN(NN, nN) {
      this._context = NN, this._t = nN
    }
    fN.prototype = {
      areaStart: ON,
      areaEnd: ON,
      lineStart: function() {
        this._point = 0
      },
      lineEnd: function() {
        this._point && this._context.closePath()
      },
      point: function(NN, nN) {
        NN = +NN, nN = +nN, this._point ? this._context.lineTo(NN, nN) : (this._point = 1, this._context.moveTo(NN, nN))
      }
    }, rN.prototype = {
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
      point: function(NN, nN) {
        switch (NN = +NN, nN = +nN, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(NN, nN) : this._context.moveTo(NN, nN);
            break;
          case 1:
            this._point = 2;
          default:
            this._context.lineTo(NN, nN)
        }
      }
    }, hN.prototype = {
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
            TN(this, this._t0, jN(this, this._t0))
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(NN, nN) {
        var eN = NaN;
        if (nN = +nN, (NN = +NN) !== this._x1 || nN !== this._y1) {
          switch (this._point) {
            case 0:
              this._point = 1, this._line ? this._context.lineTo(NN, nN) : this._context.moveTo(NN, nN);
              break;
            case 1:
              this._point = 2;
              break;
            case 2:
              this._point = 3, TN(this, jN(this, eN = BN(this, NN, nN)), eN);
              break;
            default:
              TN(this, this._t0, eN = BN(this, NN, nN))
          }
          this._x0 = this._x1, this._x1 = NN, this._y0 = this._y1, this._y1 = nN, this._t0 = eN
        }
      }
    }, (RN.prototype = Object.create(hN.prototype)).point = function(NN, nN) {
      hN.prototype.point.call(this, nN, NN)
    }, XN.prototype = {
      moveTo: function(NN, nN) {
        this._context.moveTo(nN, NN)
      },
      closePath: function() {
        this._context.closePath()
      },
      lineTo: function(NN, nN) {
        this._context.lineTo(nN, NN)
      },
      bezierCurveTo: function(NN, nN, eN, tN, ON, VN) {
        this._context.bezierCurveTo(nN, NN, tN, eN, VN, ON)
      }
    }, YN.prototype = {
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
        var NN = this._x,
          nN = this._y,
          eN = NN.length;
        if (eN)
          if (this._line ? this._context.lineTo(NN[0], nN[0]) : this._context.moveTo(NN[0], nN[0]), 2 === eN) this._context.lineTo(NN[1], nN[1]);
          else
            for (var tN = gN(NN), ON = gN(nN), VN = 0, uN = 1; uN < eN; ++VN, ++uN) this._context.bezierCurveTo(tN[0][VN], ON[0][VN], tN[1][VN], ON[1][VN], NN[uN], nN[uN]);
        (this._line || 0 !== this._line && 1 === eN) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null
      },
      point: function(NN, nN) {
        this._x.push(+NN), this._y.push(+nN)
      }
    }, JN.prototype = {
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
      point: function(NN, nN) {
        switch (NN = +NN, nN = +nN, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(NN, nN) : this._context.moveTo(NN, nN);
            break;
          case 1:
            this._point = 2;
          default:
            if (this._t <= 0) this._context.lineTo(this._x, nN), this._context.lineTo(NN, nN);
            else {
              var eN = this._x * (1 - this._t) + NN * this._t;
              this._context.lineTo(eN, this._y), this._context.lineTo(eN, nN)
            }
        }
        this._x = NN, this._y = nN
      }
    };
    var iN = eN(8667),
      wN = eN(8546),
      ZN = eN(8553);

    function bN(NN) {
      return NN[0]
    }

    function GN(NN) {
      return NN[1]
    }

    function sN(NN, nN) {
      var eN = (0, wN.c)(!0),
        tN = null,
        ON = dN,
        VN = null,
        uN = (0, ZN.e)(KN);

      function KN(KN) {
        var HN, FN, fN, rN = (KN = (0, iN.b)(KN)).length,
          dN = !1;
        for (null == tN && (VN = ON(fN = uN())), HN = 0; HN <= rN; ++HN) !(HN < rN && eN(FN = KN[HN], HN, KN)) === dN && ((dN = !dN) ? VN.lineStart() : VN.lineEnd()), dN && VN.point(+NN(FN, HN, KN), +nN(FN, HN, KN));
        if (fN) return VN = null, fN + "" || null
      }
      return NN = "function" === typeof NN ? NN : void 0 === NN ? bN : (0, wN.c)(NN), nN = "function" === typeof nN ? nN : void 0 === nN ? GN : (0, wN.c)(nN), KN.x = function(nN) {
        return arguments.length ? (NN = "function" === typeof nN ? nN : (0, wN.c)(+nN), KN) : NN
      }, KN.y = function(NN) {
        return arguments.length ? (nN = "function" === typeof NN ? NN : (0, wN.c)(+NN), KN) : nN
      }, KN.defined = function(NN) {
        return arguments.length ? (eN = "function" === typeof NN ? NN : (0, wN.c)(!!NN), KN) : eN
      }, KN.curve = function(NN) {
        return arguments.length ? (ON = NN, null != tN && (VN = ON(tN)), KN) : ON
      }, KN.context = function(NN) {
        return arguments.length ? (null == NN ? tN = VN = null : VN = ON(tN = NN), KN) : tN
      }, KN
    }

    function cN(NN, nN, eN) {
      var tN = null,
        ON = (0, wN.c)(!0),
        VN = null,
        uN = dN,
        KN = null,
        HN = (0, ZN.e)(FN);

      function FN(FN) {
        var fN, rN, dN, LN, BN, jN = (FN = (0, iN.b)(FN)).length,
          TN = !1,
          hN = new Array(jN),
          RN = new Array(jN);
        for (null == VN && (KN = uN(BN = HN())), fN = 0; fN <= jN; ++fN) {
          if (!(fN < jN && ON(LN = FN[fN], fN, FN)) === TN)
            if (TN = !TN) rN = fN, KN.areaStart(), KN.lineStart();
            else {
              for (KN.lineEnd(), KN.lineStart(), dN = fN - 1; dN >= rN; --dN) KN.point(hN[dN], RN[dN]);
              KN.lineEnd(), KN.areaEnd()
            } TN && (hN[fN] = +NN(LN, fN, FN), RN[fN] = +nN(LN, fN, FN), KN.point(tN ? +tN(LN, fN, FN) : hN[fN], eN ? +eN(LN, fN, FN) : RN[fN]))
        }
        if (BN) return KN = null, BN + "" || null
      }

      function fN() {
        return sN().defined(ON).curve(uN).context(VN)
      }
      return NN = "function" === typeof NN ? NN : void 0 === NN ? bN : (0, wN.c)(+NN), nN = "function" === typeof nN ? nN : void 0 === nN ? (0, wN.c)(0) : (0, wN.c)(+nN), eN = "function" === typeof eN ? eN : void 0 === eN ? GN : (0, wN.c)(+eN), FN.x = function(nN) {
        return arguments.length ? (NN = "function" === typeof nN ? nN : (0, wN.c)(+nN), tN = null, FN) : NN
      }, FN.x0 = function(nN) {
        return arguments.length ? (NN = "function" === typeof nN ? nN : (0, wN.c)(+nN), FN) : NN
      }, FN.x1 = function(NN) {
        return arguments.length ? (tN = null == NN ? null : "function" === typeof NN ? NN : (0, wN.c)(+NN), FN) : tN
      }, FN.y = function(NN) {
        return arguments.length ? (nN = "function" === typeof NN ? NN : (0, wN.c)(+NN), eN = null, FN) : nN
      }, FN.y0 = function(NN) {
        return arguments.length ? (nN = "function" === typeof NN ? NN : (0, wN.c)(+NN), FN) : nN
      }, FN.y1 = function(NN) {
        return arguments.length ? (eN = null == NN ? null : "function" === typeof NN ? NN : (0, wN.c)(+NN), FN) : eN
      }, FN.lineX0 = FN.lineY0 = function() {
        return fN().x(NN).y(nN)
      }, FN.lineY1 = function() {
        return fN().x(NN).y(eN)
      }, FN.lineX1 = function() {
        return fN().x(tN).y(nN)
      }, FN.defined = function(NN) {
        return arguments.length ? (ON = "function" === typeof NN ? NN : (0, wN.c)(!!NN), FN) : ON
      }, FN.curve = function(NN) {
        return arguments.length ? (uN = NN, null != VN && (KN = uN(VN)), FN) : uN
      }, FN.context = function(NN) {
        return arguments.length ? (null == NN ? VN = KN = null : KN = uN(VN = NN), FN) : VN
      }, FN
    }
    var oN = eN(8491),
      yN = eN.n(oN),
      CN = eN(7671),
      MN = eN.n(CN),
      DN = eN(7500),
      pN = eN(7853),
      vN = eN(7837),
      IN = eN(7570);

    function SN(NN) {
      return SN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, SN(NN)
    }

    function kN() {
      return kN = Object.assign ? Object.assign.bind() : function(NN) {
        for (var nN = 1; nN < arguments.length; nN++) {
          var eN = arguments[nN];
          for (var tN in eN) Object.prototype.hasOwnProperty.call(eN, tN) && (NN[tN] = eN[tN])
        }
        return NN
      }, kN.apply(this, arguments)
    }

    function UN(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function QN(NN) {
      for (var nN = 1; nN < arguments.length; nN++) {
        var eN = null != arguments[nN] ? arguments[nN] : {};
        nN % 2 ? UN(Object(eN), !0).forEach((function(nN) {
          lN(NN, nN, eN[nN])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : UN(Object(eN)).forEach((function(nN) {
          Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
        }))
      }
      return NN
    }

    function lN(NN, nN, eN) {
      return (nN = function(NN) {
        var nN = function(NN, nN) {
          if ("object" != SN(NN) || !NN) return NN;
          var eN = NN[Symbol.toPrimitive];
          if (void 0 !== eN) {
            var tN = eN.call(NN, nN || "default");
            if ("object" != SN(tN)) return tN;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === nN ? String : Number)(NN)
        }(NN, "string");
        return "symbol" == SN(nN) ? nN : nN + ""
      }(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }
    var xN = {
        curveBasisClosed: function(NN) {
          return new KN(NN)
        },
        curveBasisOpen: function(NN) {
          return new HN(NN)
        },
        curveBasis: function(NN) {
          return new uN(NN)
        },
        curveBumpX: function(NN) {
          return new FN(NN, !0)
        },
        curveBumpY: function(NN) {
          return new FN(NN, !1)
        },
        curveLinearClosed: function(NN) {
          return new fN(NN)
        },
        curveLinear: dN,
        curveMonotoneX: function(NN) {
          return new hN(NN)
        },
        curveMonotoneY: function(NN) {
          return new RN(NN)
        },
        curveNatural: function(NN) {
          return new YN(NN)
        },
        curveStep: function(NN) {
          return new JN(NN, .5)
        },
        curveStepAfter: function(NN) {
          return new JN(NN, 1)
        },
        curveStepBefore: function(NN) {
          return new JN(NN, 0)
        }
      },
      aN = function(NN) {
        return NN.x === +NN.x && NN.y === +NN.y
      },
      PN = function(NN) {
        return NN.x
      },
      EN = function(NN) {
        return NN.y
      },
      mN = function(NN) {
        var nN, eN = NN.type,
          tN = void 0 === eN ? "linear" : eN,
          ON = NN.points,
          VN = void 0 === ON ? [] : ON,
          uN = NN.baseLine,
          KN = NN.layout,
          HN = NN.connectNulls,
          FN = void 0 !== HN && HN,
          fN = function(NN, nN) {
            if (MN()(NN)) return NN;
            var eN = "curve".concat(yN()(NN));
            return "curveMonotone" !== eN && "curveBump" !== eN || !nN ? xN[eN] || dN : xN["".concat(eN).concat("vertical" === nN ? "Y" : "X")]
          }(tN, KN),
          rN = FN ? VN.filter((function(NN) {
            return aN(NN)
          })) : VN;
        if (Array.isArray(uN)) {
          var LN = FN ? uN.filter((function(NN) {
              return aN(NN)
            })) : uN,
            BN = rN.map((function(NN, nN) {
              return QN(QN({}, NN), {}, {
                base: LN[nN]
              })
            }));
          return (nN = "vertical" === KN ? cN().y(EN).x1(PN).x0((function(NN) {
            return NN.base.x
          })) : cN().x(PN).y1(EN).y0((function(NN) {
            return NN.base.y
          }))).defined(aN).curve(fN), nN(BN)
        }
        return (nN = "vertical" === KN && (0, IN.C)(uN) ? cN().y(EN).x1(PN).x0(uN) : (0, IN.C)(uN) ? cN().x(PN).y1(EN).y0(uN) : sN().x(PN).y(EN)).defined(aN).curve(fN), nN(rN)
      },
      WN = function(NN) {
        var nN = NN.className,
          eN = NN.points,
          ON = NN.path,
          VN = NN.pathRef;
        if ((!eN || !eN.length) && !ON) return null;
        var uN = eN && eN.length ? mN(NN) : ON;
        return tN.createElement("path", kN({}, (0, vN.b)(NN, !1), (0, pN.k)(NN), {
          className: (0, DN.c)("recharts-curve", nN),
          d: uN,
          ref: VN
        }))
      }
  },
  8559: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => HN
    });
    var tN = eN(77),
      ON = eN(7500),
      VN = eN(7853),
      uN = eN(7837);

    function KN() {
      return KN = Object.assign ? Object.assign.bind() : function(NN) {
        for (var nN = 1; nN < arguments.length; nN++) {
          var eN = arguments[nN];
          for (var tN in eN) Object.prototype.hasOwnProperty.call(eN, tN) && (NN[tN] = eN[tN])
        }
        return NN
      }, KN.apply(this, arguments)
    }
    var HN = function(NN) {
      var nN = NN.cx,
        eN = NN.cy,
        HN = NN.r,
        FN = NN.className,
        fN = (0, ON.c)("recharts-dot", FN);
      return nN === +nN && eN === +eN && HN === +HN ? tN.createElement("circle", KN({}, (0, uN.b)(NN, !1), (0, VN.k)(NN), {
        className: fN,
        cx: nN,
        cy: eN,
        r: HN
      })) : null
    }
  },
  8567: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => hN,
      d: () => jN
    });
    var tN = eN(77),
      ON = eN(7500),
      VN = eN(8572),
      uN = eN(7837);

    function KN(NN) {
      return KN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, KN(NN)
    }

    function HN() {
      return HN = Object.assign ? Object.assign.bind() : function(NN) {
        for (var nN = 1; nN < arguments.length; nN++) {
          var eN = arguments[nN];
          for (var tN in eN) Object.prototype.hasOwnProperty.call(eN, tN) && (NN[tN] = eN[tN])
        }
        return NN
      }, HN.apply(this, arguments)
    }

    function FN(NN, nN) {
      return function(NN) {
        if (Array.isArray(NN)) return NN
      }(NN) || function(NN, nN) {
        var eN = null == NN ? null : "undefined" != typeof Symbol && NN[Symbol.iterator] || NN["@@iterator"];
        if (null != eN) {
          var tN, ON, VN, uN, KN = [],
            HN = !0,
            FN = !1;
          try {
            if (VN = (eN = eN.call(NN)).next, 0 === nN) {
              if (Object(eN) !== eN) return;
              HN = !1
            } else
              for (; !(HN = (tN = VN.call(eN)).done) && (KN.push(tN.value), KN.length !== nN); HN = !0);
          } catch (NN) {
            FN = !0, ON = NN
          } finally {
            try {
              if (!HN && null != eN.return && (uN = eN.return(), Object(uN) !== uN)) return
            } finally {
              if (FN) throw ON
            }
          }
          return KN
        }
      }(NN, nN) || function(NN, nN) {
        if (!NN) return;
        if ("string" === typeof NN) return fN(NN, nN);
        var eN = Object.prototype.toString.call(NN).slice(8, -1);
        "Object" === eN && NN.constructor && (eN = NN.constructor.name);
        if ("Map" === eN || "Set" === eN) return Array.from(NN);
        if ("Arguments" === eN || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eN)) return fN(NN, nN)
      }(NN, nN) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function fN(NN, nN) {
      (null == nN || nN > NN.length) && (nN = NN.length);
      for (var eN = 0, tN = new Array(nN); eN < nN; eN++) tN[eN] = NN[eN];
      return tN
    }

    function rN(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function dN(NN) {
      for (var nN = 1; nN < arguments.length; nN++) {
        var eN = null != arguments[nN] ? arguments[nN] : {};
        nN % 2 ? rN(Object(eN), !0).forEach((function(nN) {
          LN(NN, nN, eN[nN])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : rN(Object(eN)).forEach((function(nN) {
          Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
        }))
      }
      return NN
    }

    function LN(NN, nN, eN) {
      return (nN = function(NN) {
        var nN = function(NN, nN) {
          if ("object" != KN(NN) || !NN) return NN;
          var eN = NN[Symbol.toPrimitive];
          if (void 0 !== eN) {
            var tN = eN.call(NN, nN || "default");
            if ("object" != KN(tN)) return tN;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === nN ? String : Number)(NN)
        }(NN, "string");
        return "symbol" == KN(nN) ? nN : nN + ""
      }(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }
    var BN = function(NN, nN, eN, tN, ON) {
        var VN, uN = Math.min(Math.abs(eN) / 2, Math.abs(tN) / 2),
          KN = tN >= 0 ? 1 : -1,
          HN = eN >= 0 ? 1 : -1,
          FN = tN >= 0 && eN >= 0 || tN < 0 && eN < 0 ? 1 : 0;
        if (uN > 0 && ON instanceof Array) {
          for (var fN = [0, 0, 0, 0], rN = 0; rN < 4; rN++) fN[rN] = ON[rN] > uN ? uN : ON[rN];
          VN = "M".concat(NN, ",").concat(nN + KN * fN[0]), fN[0] > 0 && (VN += "A ".concat(fN[0], ",").concat(fN[0], ",0,0,").concat(FN, ",").concat(NN + HN * fN[0], ",").concat(nN)), VN += "L ".concat(NN + eN - HN * fN[1], ",").concat(nN), fN[1] > 0 && (VN += "A ".concat(fN[1], ",").concat(fN[1], ",0,0,").concat(FN, ",\n        ").concat(NN + eN, ",").concat(nN + KN * fN[1])), VN += "L ".concat(NN + eN, ",").concat(nN + tN - KN * fN[2]), fN[2] > 0 && (VN += "A ".concat(fN[2], ",").concat(fN[2], ",0,0,").concat(FN, ",\n        ").concat(NN + eN - HN * fN[2], ",").concat(nN + tN)), VN += "L ".concat(NN + HN * fN[3], ",").concat(nN + tN), fN[3] > 0 && (VN += "A ".concat(fN[3], ",").concat(fN[3], ",0,0,").concat(FN, ",\n        ").concat(NN, ",").concat(nN + tN - KN * fN[3])), VN += "Z"
        } else if (uN > 0 && ON === +ON && ON > 0) {
          var dN = Math.min(uN, ON);
          VN = "M ".concat(NN, ",").concat(nN + KN * dN, "\n            A ").concat(dN, ",").concat(dN, ",0,0,").concat(FN, ",").concat(NN + HN * dN, ",").concat(nN, "\n            L ").concat(NN + eN - HN * dN, ",").concat(nN, "\n            A ").concat(dN, ",").concat(dN, ",0,0,").concat(FN, ",").concat(NN + eN, ",").concat(nN + KN * dN, "\n            L ").concat(NN + eN, ",").concat(nN + tN - KN * dN, "\n            A ").concat(dN, ",").concat(dN, ",0,0,").concat(FN, ",").concat(NN + eN - HN * dN, ",").concat(nN + tN, "\n            L ").concat(NN + HN * dN, ",").concat(nN + tN, "\n            A ").concat(dN, ",").concat(dN, ",0,0,").concat(FN, ",").concat(NN, ",").concat(nN + tN - KN * dN, " Z")
        } else VN = "M ".concat(NN, ",").concat(nN, " h ").concat(eN, " v ").concat(tN, " h ").concat(-eN, " Z");
        return VN
      },
      jN = function(NN, nN) {
        if (!NN || !nN) return !1;
        var eN = NN.x,
          tN = NN.y,
          ON = nN.x,
          VN = nN.y,
          uN = nN.width,
          KN = nN.height;
        if (Math.abs(uN) > 0 && Math.abs(KN) > 0) {
          var HN = Math.min(ON, ON + uN),
            FN = Math.max(ON, ON + uN),
            fN = Math.min(VN, VN + KN),
            rN = Math.max(VN, VN + KN);
          return eN >= HN && eN <= FN && tN >= fN && tN <= rN
        }
        return !1
      },
      TN = {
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
      hN = function(NN) {
        var nN = dN(dN({}, TN), NN),
          eN = (0, tN.useRef)(),
          KN = FN((0, tN.useState)(-1), 2),
          fN = KN[0],
          rN = KN[1];
        (0, tN.useEffect)((function() {
          if (eN.current && eN.current.getTotalLength) try {
            var NN = eN.current.getTotalLength();
            NN && rN(NN)
          } catch (nN) {}
        }), []);
        var LN = nN.x,
          jN = nN.y,
          hN = nN.width,
          RN = nN.height,
          XN = nN.radius,
          YN = nN.className,
          gN = nN.animationEasing,
          JN = nN.animationDuration,
          iN = nN.animationBegin,
          wN = nN.isAnimationActive,
          ZN = nN.isUpdateAnimationActive;
        if (LN !== +LN || jN !== +jN || hN !== +hN || RN !== +RN || 0 === hN || 0 === RN) return null;
        var bN = (0, ON.c)("recharts-rectangle", YN);
        return ZN ? tN.createElement(VN.c, {
          canBegin: fN > 0,
          from: {
            width: hN,
            height: RN,
            x: LN,
            y: jN
          },
          to: {
            width: hN,
            height: RN,
            x: LN,
            y: jN
          },
          duration: JN,
          animationEasing: gN,
          isActive: ZN
        }, (function(NN) {
          var ON = NN.width,
            KN = NN.height,
            FN = NN.x,
            rN = NN.y;
          return tN.createElement(VN.c, {
            canBegin: fN > 0,
            from: "0px ".concat(-1 === fN ? 1 : fN, "px"),
            to: "".concat(fN, "px 0px"),
            attributeName: "strokeDasharray",
            cr: iN,
            duration: JN,
            isActive: wN,
            easing: gN
          }, tN.createElement("path", HN({}, (0, uN.b)(nN, !0), {
            className: bN,
            d: BN(FN, rN, ON, KN, XN),
            ref: eN
          })))
        })) : tN.createElement("path", HN({}, (0, uN.b)(nN, !0), {
          className: bN,
          d: BN(LN, jN, hN, RN, XN)
        }))
      }
  },
  8754: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => TN
    });
    var tN = eN(77),
      ON = eN(7500),
      VN = eN(7837),
      uN = eN(8678),
      KN = eN(7570);

    function HN(NN) {
      return HN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, HN(NN)
    }

    function FN() {
      return FN = Object.assign ? Object.assign.bind() : function(NN) {
        for (var nN = 1; nN < arguments.length; nN++) {
          var eN = arguments[nN];
          for (var tN in eN) Object.prototype.hasOwnProperty.call(eN, tN) && (NN[tN] = eN[tN])
        }
        return NN
      }, FN.apply(this, arguments)
    }

    function fN(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function rN(NN) {
      for (var nN = 1; nN < arguments.length; nN++) {
        var eN = null != arguments[nN] ? arguments[nN] : {};
        nN % 2 ? fN(Object(eN), !0).forEach((function(nN) {
          dN(NN, nN, eN[nN])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : fN(Object(eN)).forEach((function(nN) {
          Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
        }))
      }
      return NN
    }

    function dN(NN, nN, eN) {
      return (nN = function(NN) {
        var nN = function(NN, nN) {
          if ("object" != HN(NN) || !NN) return NN;
          var eN = NN[Symbol.toPrimitive];
          if (void 0 !== eN) {
            var tN = eN.call(NN, nN || "default");
            if ("object" != HN(tN)) return tN;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === nN ? String : Number)(NN)
        }(NN, "string");
        return "symbol" == HN(nN) ? nN : nN + ""
      }(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }
    var LN = function(NN) {
        var nN = NN.cx,
          eN = NN.cy,
          tN = NN.radius,
          ON = NN.angle,
          VN = NN.sign,
          KN = NN.isExternal,
          HN = NN.cornerRadius,
          FN = NN.cornerIsExternal,
          fN = HN * (KN ? 1 : -1) + tN,
          rN = Math.asin(HN / fN) / uN.d,
          dN = FN ? ON : ON + VN * rN,
          LN = FN ? ON - VN * rN : ON;
        return {
          center: (0, uN.j)(nN, eN, fN, dN),
          circleTangency: (0, uN.j)(nN, eN, tN, dN),
          lineTangency: (0, uN.j)(nN, eN, fN * Math.cos(rN * uN.d), LN),
          hr: rN
        }
      },
      BN = function(NN) {
        var nN = NN.cx,
          eN = NN.cy,
          tN = NN.innerRadius,
          ON = NN.outerRadius,
          VN = NN.startAngle,
          HN = function(NN, nN) {
            return (0, KN.I)(nN - NN) * Math.min(Math.abs(nN - NN), 359.999)
          }(VN, NN.endAngle),
          FN = VN + HN,
          fN = (0, uN.j)(nN, eN, ON, VN),
          rN = (0, uN.j)(nN, eN, ON, FN),
          dN = "M ".concat(fN.x, ",").concat(fN.y, "\n    A ").concat(ON, ",").concat(ON, ",0,\n    ").concat(+(Math.abs(HN) > 180), ",").concat(+(VN > FN), ",\n    ").concat(rN.x, ",").concat(rN.y, "\n  ");
        if (tN > 0) {
          var LN = (0, uN.j)(nN, eN, tN, VN),
            BN = (0, uN.j)(nN, eN, tN, FN);
          dN += "L ".concat(BN.x, ",").concat(BN.y, "\n            A ").concat(tN, ",").concat(tN, ",0,\n            ").concat(+(Math.abs(HN) > 180), ",").concat(+(VN <= FN), ",\n            ").concat(LN.x, ",").concat(LN.y, " Z")
        } else dN += "L ".concat(nN, ",").concat(eN, " Z");
        return dN
      },
      jN = {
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
      TN = function(NN) {
        var nN = rN(rN({}, jN), NN),
          eN = nN.cx,
          uN = nN.cy,
          HN = nN.innerRadius,
          fN = nN.outerRadius,
          dN = nN.cornerRadius,
          TN = nN.forceCornerRadius,
          hN = nN.cornerIsExternal,
          RN = nN.startAngle,
          XN = nN.endAngle,
          YN = nN.className;
        if (fN < HN || RN === XN) return null;
        var gN, JN = (0, ON.c)("recharts-sector", YN),
          iN = fN - HN,
          wN = (0, KN.m)(dN, iN, 0, !0);
        return gN = wN > 0 && Math.abs(RN - XN) < 360 ? function(NN) {
          var nN = NN.cx,
            eN = NN.cy,
            tN = NN.innerRadius,
            ON = NN.outerRadius,
            VN = NN.cornerRadius,
            uN = NN.forceCornerRadius,
            HN = NN.cornerIsExternal,
            FN = NN.startAngle,
            fN = NN.endAngle,
            rN = (0, KN.I)(fN - FN),
            dN = LN({
              cx: nN,
              cy: eN,
              radius: ON,
              angle: FN,
              sign: rN,
              cornerRadius: VN,
              cornerIsExternal: HN
            }),
            jN = dN.circleTangency,
            TN = dN.lineTangency,
            hN = dN.hr,
            RN = LN({
              cx: nN,
              cy: eN,
              radius: ON,
              angle: fN,
              sign: -rN,
              cornerRadius: VN,
              cornerIsExternal: HN
            }),
            XN = RN.circleTangency,
            YN = RN.lineTangency,
            gN = RN.hr,
            JN = HN ? Math.abs(FN - fN) : Math.abs(FN - fN) - hN - gN;
          if (JN < 0) return uN ? "M ".concat(TN.x, ",").concat(TN.y, "\n        a").concat(VN, ",").concat(VN, ",0,0,1,").concat(2 * VN, ",0\n        a").concat(VN, ",").concat(VN, ",0,0,1,").concat(2 * -VN, ",0\n      ") : BN({
            cx: nN,
            cy: eN,
            innerRadius: tN,
            outerRadius: ON,
            startAngle: FN,
            endAngle: fN
          });
          var iN = "M ".concat(TN.x, ",").concat(TN.y, "\n    A").concat(VN, ",").concat(VN, ",0,0,").concat(+(rN < 0), ",").concat(jN.x, ",").concat(jN.y, "\n    A").concat(ON, ",").concat(ON, ",0,").concat(+(JN > 180), ",").concat(+(rN < 0), ",").concat(XN.x, ",").concat(XN.y, "\n    A").concat(VN, ",").concat(VN, ",0,0,").concat(+(rN < 0), ",").concat(YN.x, ",").concat(YN.y, "\n  ");
          if (tN > 0) {
            var wN = LN({
                cx: nN,
                cy: eN,
                radius: tN,
                angle: FN,
                sign: rN,
                isExternal: !0,
                cornerRadius: VN,
                cornerIsExternal: HN
              }),
              ZN = wN.circleTangency,
              bN = wN.lineTangency,
              GN = wN.hr,
              sN = LN({
                cx: nN,
                cy: eN,
                radius: tN,
                angle: fN,
                sign: -rN,
                isExternal: !0,
                cornerRadius: VN,
                cornerIsExternal: HN
              }),
              cN = sN.circleTangency,
              oN = sN.lineTangency,
              yN = sN.hr,
              CN = HN ? Math.abs(FN - fN) : Math.abs(FN - fN) - GN - yN;
            if (CN < 0 && 0 === VN) return "".concat(iN, "L").concat(nN, ",").concat(eN, "Z");
            iN += "L".concat(oN.x, ",").concat(oN.y, "\n      A").concat(VN, ",").concat(VN, ",0,0,").concat(+(rN < 0), ",").concat(cN.x, ",").concat(cN.y, "\n      A").concat(tN, ",").concat(tN, ",0,").concat(+(CN > 180), ",").concat(+(rN > 0), ",").concat(ZN.x, ",").concat(ZN.y, "\n      A").concat(VN, ",").concat(VN, ",0,0,").concat(+(rN < 0), ",").concat(bN.x, ",").concat(bN.y, "Z")
          } else iN += "L".concat(nN, ",").concat(eN, "Z");
          return iN
        }({
          cx: eN,
          cy: uN,
          innerRadius: HN,
          outerRadius: fN,
          cornerRadius: Math.min(wN, iN / 2),
          forceCornerRadius: TN,
          cornerIsExternal: hN,
          startAngle: RN,
          endAngle: XN
        }) : BN({
          cx: eN,
          cy: uN,
          innerRadius: HN,
          outerRadius: fN,
          startAngle: RN,
          endAngle: XN
        }), tN.createElement("path", FN({}, (0, VN.b)(nN, !0), {
          className: JN,
          d: gN,
          role: "img"
        }))
      }
  },
  8485: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => QN
    });
    var tN = eN(77),
      ON = eN(8491),
      VN = eN.n(ON);
    Math.abs, Math.atan2;
    const uN = Math.cos,
      KN = (Math.max, Math.min, Math.sin),
      HN = Math.sqrt,
      FN = Math.PI,
      fN = 2 * FN;
    const rN = {
        draw(NN, nN) {
          const eN = HN(nN / FN);
          NN.moveTo(eN, 0), NN.arc(0, 0, eN, 0, fN)
        }
      },
      dN = {
        draw(NN, nN) {
          const eN = HN(nN / 5) / 2;
          NN.moveTo(-3 * eN, -eN), NN.lineTo(-eN, -eN), NN.lineTo(-eN, -3 * eN), NN.lineTo(eN, -3 * eN), NN.lineTo(eN, -eN), NN.lineTo(3 * eN, -eN), NN.lineTo(3 * eN, eN), NN.lineTo(eN, eN), NN.lineTo(eN, 3 * eN), NN.lineTo(-eN, 3 * eN), NN.lineTo(-eN, eN), NN.lineTo(-3 * eN, eN), NN.closePath()
        }
      },
      LN = HN(1 / 3),
      BN = 2 * LN,
      jN = {
        draw(NN, nN) {
          const eN = HN(nN / BN),
            tN = eN * LN;
          NN.moveTo(0, -eN), NN.lineTo(tN, 0), NN.lineTo(0, eN), NN.lineTo(-tN, 0), NN.closePath()
        }
      },
      TN = {
        draw(NN, nN) {
          const eN = HN(nN),
            tN = -eN / 2;
          NN.rect(tN, tN, eN, eN)
        }
      },
      hN = KN(FN / 10) / KN(7 * FN / 10),
      RN = KN(fN / 10) * hN,
      XN = -uN(fN / 10) * hN,
      YN = {
        draw(NN, nN) {
          const eN = HN(.8908130915292852 * nN),
            tN = RN * eN,
            ON = XN * eN;
          NN.moveTo(0, -eN), NN.lineTo(tN, ON);
          for (let VN = 1; VN < 5; ++VN) {
            const nN = fN * VN / 5,
              HN = uN(nN),
              FN = KN(nN);
            NN.lineTo(FN * eN, -HN * eN), NN.lineTo(HN * tN - FN * ON, FN * tN + HN * ON)
          }
          NN.closePath()
        }
      },
      gN = HN(3),
      JN = {
        draw(NN, nN) {
          const eN = -HN(nN / (3 * gN));
          NN.moveTo(0, 2 * eN), NN.lineTo(-gN * eN, -eN), NN.lineTo(gN * eN, -eN), NN.closePath()
        }
      },
      iN = -.5,
      wN = HN(3) / 2,
      ZN = 1 / HN(12),
      bN = 3 * (ZN / 2 + 1),
      GN = {
        draw(NN, nN) {
          const eN = HN(nN / bN),
            tN = eN / 2,
            ON = eN * ZN,
            VN = tN,
            uN = eN * ZN + eN,
            KN = -VN,
            FN = uN;
          NN.moveTo(tN, ON), NN.lineTo(VN, uN), NN.lineTo(KN, FN), NN.lineTo(iN * tN - wN * ON, wN * tN + iN * ON), NN.lineTo(iN * VN - wN * uN, wN * VN + iN * uN), NN.lineTo(iN * KN - wN * FN, wN * KN + iN * FN), NN.lineTo(iN * tN + wN * ON, iN * ON - wN * tN), NN.lineTo(iN * VN + wN * uN, iN * uN - wN * VN), NN.lineTo(iN * KN + wN * FN, iN * FN - wN * KN), NN.closePath()
        }
      };
    var sN = eN(8546),
      cN = eN(8553);
    HN(3), HN(3);
    var oN = eN(7500),
      yN = eN(7837);

    function CN(NN) {
      return CN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, CN(NN)
    }
    var MN = ["type", "size", "sizeType"];

    function DN() {
      return DN = Object.assign ? Object.assign.bind() : function(NN) {
        for (var nN = 1; nN < arguments.length; nN++) {
          var eN = arguments[nN];
          for (var tN in eN) Object.prototype.hasOwnProperty.call(eN, tN) && (NN[tN] = eN[tN])
        }
        return NN
      }, DN.apply(this, arguments)
    }

    function pN(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function vN(NN) {
      for (var nN = 1; nN < arguments.length; nN++) {
        var eN = null != arguments[nN] ? arguments[nN] : {};
        nN % 2 ? pN(Object(eN), !0).forEach((function(nN) {
          IN(NN, nN, eN[nN])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : pN(Object(eN)).forEach((function(nN) {
          Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
        }))
      }
      return NN
    }

    function IN(NN, nN, eN) {
      return (nN = function(NN) {
        var nN = function(NN, nN) {
          if ("object" != CN(NN) || !NN) return NN;
          var eN = NN[Symbol.toPrimitive];
          if (void 0 !== eN) {
            var tN = eN.call(NN, nN || "default");
            if ("object" != CN(tN)) return tN;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === nN ? String : Number)(NN)
        }(NN, "string");
        return "symbol" == CN(nN) ? nN : nN + ""
      }(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }

    function SN(NN, nN) {
      if (null == NN) return {};
      var eN, tN, ON = function(NN, nN) {
        if (null == NN) return {};
        var eN = {};
        for (var tN in NN)
          if (Object.prototype.hasOwnProperty.call(NN, tN)) {
            if (nN.indexOf(tN) >= 0) continue;
            eN[tN] = NN[tN]
          } return eN
      }(NN, nN);
      if (Object.getOwnPropertySymbols) {
        var VN = Object.getOwnPropertySymbols(NN);
        for (tN = 0; tN < VN.length; tN++) eN = VN[tN], nN.indexOf(eN) >= 0 || Object.prototype.propertyIsEnumerable.call(NN, eN) && (ON[eN] = NN[eN])
      }
      return ON
    }
    var kN = {
        symbolCircle: rN,
        symbolCross: dN,
        symbolDiamond: jN,
        symbolSquare: TN,
        symbolStar: YN,
        symbolTriangle: JN,
        symbolWye: GN
      },
      UN = Math.PI / 180,
      QN = function(NN) {
        var nN = NN.type,
          eN = void 0 === nN ? "circle" : nN,
          ON = NN.size,
          uN = void 0 === ON ? 64 : ON,
          KN = NN.sizeType,
          HN = void 0 === KN ? "area" : KN,
          FN = vN(vN({}, SN(NN, MN)), {}, {
            type: eN,
            size: uN,
            sizeType: HN
          }),
          fN = FN.className,
          dN = FN.cx,
          LN = FN.cy,
          BN = (0, yN.b)(FN, !0);
        return dN === +dN && LN === +LN && uN === +uN ? tN.createElement("path", DN({}, BN, {
          className: (0, oN.c)("recharts-symbols", fN),
          transform: "translate(".concat(dN, ", ").concat(LN, ")"),
          d: function() {
            var NN = function(NN) {
                var nN = "symbol".concat(VN()(NN));
                return kN[nN] || rN
              }(eN),
              nN = function(NN, nN) {
                let eN = null,
                  tN = (0, cN.e)(ON);

                function ON() {
                  let ON;
                  if (eN || (eN = ON = tN()), NN.apply(this, arguments).draw(eN, +nN.apply(this, arguments)), ON) return eN = null, ON + "" || null
                }
                return NN = "function" === typeof NN ? NN : (0, sN.c)(NN || rN), nN = "function" === typeof nN ? nN : (0, sN.c)(void 0 === nN ? 64 : +nN), ON.type = function(nN) {
                  return arguments.length ? (NN = "function" === typeof nN ? nN : (0, sN.c)(nN), ON) : NN
                }, ON.size = function(NN) {
                  return arguments.length ? (nN = "function" === typeof NN ? NN : (0, sN.c)(+NN), ON) : nN
                }, ON.context = function(NN) {
                  return arguments.length ? (eN = null == NN ? null : NN, ON) : eN
                }, ON
              }().type(NN).size(function(NN, nN, eN) {
                if ("area" === nN) return NN;
                switch (eN) {
                  case "cross":
                    return 5 * NN * NN / 9;
                  case "diamond":
                    return .5 * NN * NN / Math.sqrt(3);
                  case "square":
                    return NN * NN;
                  case "star":
                    var tN = 18 * UN;
                    return 1.25 * NN * NN * (Math.tan(tN) - Math.tan(2 * tN) * Math.pow(Math.tan(tN), 2));
                  case "triangle":
                    return Math.sqrt(3) * NN * NN / 4;
                  case "wye":
                    return (21 - 10 * Math.sqrt(3)) * NN * NN / 8;
                  default:
                    return Math.PI * NN * NN / 4
                }
              }(uN, HN, eN));
            return nN()
          }()
        })) : null
      };
    QN.registerSymbol = function(NN, nN) {
      kN["symbol".concat(VN()(NN))] = nN
    }
  },
  8734: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => IN,
      f: () => aN,
      h: () => SN,
      l: () => kN,
      o: () => UN
    });
    var tN = eN(77),
      ON = eN(7671),
      VN = eN.n(ON),
      uN = eN(8740),
      KN = eN.n(uN),
      HN = eN(8747),
      FN = eN.n(HN),
      fN = eN(8641),
      rN = eN.n(fN),
      dN = eN(8567),
      LN = eN(7500),
      BN = eN(8572),
      jN = eN(7837);

    function TN(NN) {
      return TN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, TN(NN)
    }

    function hN() {
      return hN = Object.assign ? Object.assign.bind() : function(NN) {
        for (var nN = 1; nN < arguments.length; nN++) {
          var eN = arguments[nN];
          for (var tN in eN) Object.prototype.hasOwnProperty.call(eN, tN) && (NN[tN] = eN[tN])
        }
        return NN
      }, hN.apply(this, arguments)
    }

    function RN(NN, nN) {
      return function(NN) {
        if (Array.isArray(NN)) return NN
      }(NN) || function(NN, nN) {
        var eN = null == NN ? null : "undefined" != typeof Symbol && NN[Symbol.iterator] || NN["@@iterator"];
        if (null != eN) {
          var tN, ON, VN, uN, KN = [],
            HN = !0,
            FN = !1;
          try {
            if (VN = (eN = eN.call(NN)).next, 0 === nN) {
              if (Object(eN) !== eN) return;
              HN = !1
            } else
              for (; !(HN = (tN = VN.call(eN)).done) && (KN.push(tN.value), KN.length !== nN); HN = !0);
          } catch (NN) {
            FN = !0, ON = NN
          } finally {
            try {
              if (!HN && null != eN.return && (uN = eN.return(), Object(uN) !== uN)) return
            } finally {
              if (FN) throw ON
            }
          }
          return KN
        }
      }(NN, nN) || function(NN, nN) {
        if (!NN) return;
        if ("string" === typeof NN) return XN(NN, nN);
        var eN = Object.prototype.toString.call(NN).slice(8, -1);
        "Object" === eN && NN.constructor && (eN = NN.constructor.name);
        if ("Map" === eN || "Set" === eN) return Array.from(NN);
        if ("Arguments" === eN || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eN)) return XN(NN, nN)
      }(NN, nN) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function XN(NN, nN) {
      (null == nN || nN > NN.length) && (nN = NN.length);
      for (var eN = 0, tN = new Array(nN); eN < nN; eN++) tN[eN] = NN[eN];
      return tN
    }

    function YN(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function gN(NN) {
      for (var nN = 1; nN < arguments.length; nN++) {
        var eN = null != arguments[nN] ? arguments[nN] : {};
        nN % 2 ? YN(Object(eN), !0).forEach((function(nN) {
          JN(NN, nN, eN[nN])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : YN(Object(eN)).forEach((function(nN) {
          Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
        }))
      }
      return NN
    }

    function JN(NN, nN, eN) {
      return (nN = function(NN) {
        var nN = function(NN, nN) {
          if ("object" != TN(NN) || !NN) return NN;
          var eN = NN[Symbol.toPrimitive];
          if (void 0 !== eN) {
            var tN = eN.call(NN, nN || "default");
            if ("object" != TN(tN)) return tN;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === nN ? String : Number)(NN)
        }(NN, "string");
        return "symbol" == TN(nN) ? nN : nN + ""
      }(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }
    var iN = function(NN, nN, eN, tN, ON) {
        var VN, uN = eN - tN;
        return VN = "M ".concat(NN, ",").concat(nN), VN += "L ".concat(NN + eN, ",").concat(nN), VN += "L ".concat(NN + eN - uN / 2, ",").concat(nN + ON), VN += "L ".concat(NN + eN - uN / 2 - tN, ",").concat(nN + ON), VN += "L ".concat(NN, ",").concat(nN, " Z")
      },
      wN = {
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
      ZN = function(NN) {
        var nN = gN(gN({}, wN), NN),
          eN = (0, tN.useRef)(),
          ON = RN((0, tN.useState)(-1), 2),
          VN = ON[0],
          uN = ON[1];
        (0, tN.useEffect)((function() {
          if (eN.current && eN.current.getTotalLength) try {
            var NN = eN.current.getTotalLength();
            NN && uN(NN)
          } catch (nN) {}
        }), []);
        var KN = nN.x,
          HN = nN.y,
          FN = nN.upperWidth,
          fN = nN.lowerWidth,
          rN = nN.height,
          dN = nN.className,
          TN = nN.animationEasing,
          XN = nN.animationDuration,
          YN = nN.animationBegin,
          JN = nN.isUpdateAnimationActive;
        if (KN !== +KN || HN !== +HN || FN !== +FN || fN !== +fN || rN !== +rN || 0 === FN && 0 === fN || 0 === rN) return null;
        var ZN = (0, LN.c)("recharts-trapezoid", dN);
        return JN ? tN.createElement(BN.c, {
          canBegin: VN > 0,
          from: {
            upperWidth: 0,
            lowerWidth: 0,
            height: rN,
            x: KN,
            y: HN
          },
          to: {
            upperWidth: FN,
            lowerWidth: fN,
            height: rN,
            x: KN,
            y: HN
          },
          duration: XN,
          animationEasing: TN,
          isActive: JN
        }, (function(NN) {
          var ON = NN.upperWidth,
            uN = NN.lowerWidth,
            KN = NN.height,
            HN = NN.x,
            FN = NN.y;
          return tN.createElement(BN.c, {
            canBegin: VN > 0,
            from: "0px ".concat(-1 === VN ? 1 : VN, "px"),
            to: "".concat(VN, "px 0px"),
            attributeName: "strokeDasharray",
            cr: YN,
            duration: XN,
            easing: TN
          }, tN.createElement("path", hN({}, (0, jN.b)(nN, !0), {
            className: ZN,
            d: iN(HN, FN, ON, uN, KN),
            ref: eN
          })))
        })) : tN.createElement("g", null, tN.createElement("path", hN({}, (0, jN.b)(nN, !0), {
          className: ZN,
          d: iN(KN, HN, FN, fN, rN)
        })))
      },
      bN = eN(8754),
      GN = eN(8416),
      sN = eN(8485),
      cN = ["option", "shapeType", "propTransformer", "activeClassName", "isActive"];

    function oN(NN) {
      return oN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, oN(NN)
    }

    function yN(NN, nN) {
      if (null == NN) return {};
      var eN, tN, ON = function(NN, nN) {
        if (null == NN) return {};
        var eN = {};
        for (var tN in NN)
          if (Object.prototype.hasOwnProperty.call(NN, tN)) {
            if (nN.indexOf(tN) >= 0) continue;
            eN[tN] = NN[tN]
          } return eN
      }(NN, nN);
      if (Object.getOwnPropertySymbols) {
        var VN = Object.getOwnPropertySymbols(NN);
        for (tN = 0; tN < VN.length; tN++) eN = VN[tN], nN.indexOf(eN) >= 0 || Object.prototype.propertyIsEnumerable.call(NN, eN) && (ON[eN] = NN[eN])
      }
      return ON
    }

    function CN(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function MN(NN) {
      for (var nN = 1; nN < arguments.length; nN++) {
        var eN = null != arguments[nN] ? arguments[nN] : {};
        nN % 2 ? CN(Object(eN), !0).forEach((function(nN) {
          DN(NN, nN, eN[nN])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : CN(Object(eN)).forEach((function(nN) {
          Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
        }))
      }
      return NN
    }

    function DN(NN, nN, eN) {
      return (nN = function(NN) {
        var nN = function(NN, nN) {
          if ("object" != oN(NN) || !NN) return NN;
          var eN = NN[Symbol.toPrimitive];
          if (void 0 !== eN) {
            var tN = eN.call(NN, nN || "default");
            if ("object" != oN(tN)) return tN;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === nN ? String : Number)(NN)
        }(NN, "string");
        return "symbol" == oN(nN) ? nN : nN + ""
      }(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }

    function pN(NN, nN) {
      return MN(MN({}, nN), NN)
    }

    function vN(NN) {
      var nN = NN.shapeType,
        eN = NN.elementProps;
      switch (nN) {
        case "rectangle":
          return tN.createElement(dN.b, eN);
        case "trapezoid":
          return tN.createElement(ZN, eN);
        case "sector":
          return tN.createElement(bN.b, eN);
        case "symbols":
          if (function(NN) {
              return "symbols" === NN
            }(nN)) return tN.createElement(sN.e, eN);
          break;
        default:
          return null
      }
    }

    function IN(NN) {
      var nN, eN = NN.option,
        ON = NN.shapeType,
        uN = NN.propTransformer,
        HN = void 0 === uN ? pN : uN,
        fN = NN.activeClassName,
        rN = void 0 === fN ? "recharts-active-shape" : fN,
        dN = NN.isActive,
        LN = yN(NN, cN);
      if ((0, tN.isValidElement)(eN)) nN = (0, tN.cloneElement)(eN, MN(MN({}, LN), function(NN) {
        return (0, tN.isValidElement)(NN) ? NN.props : NN
      }(eN)));
      else if (VN()(eN)) nN = eN(LN);
      else if (KN()(eN) && !FN()(eN)) {
        var BN = HN(eN, LN);
        nN = tN.createElement(vN, {
          shapeType: ON,
          elementProps: BN
        })
      } else {
        var jN = LN;
        nN = tN.createElement(vN, {
          shapeType: ON,
          elementProps: jN
        })
      }
      return dN ? tN.createElement(GN.b, {
        className: rN
      }, nN) : nN
    }

    function SN(NN, nN) {
      return null != nN && "trapezoids" in NN.props
    }

    function kN(NN, nN) {
      return null != nN && "sectors" in NN.props
    }

    function UN(NN, nN) {
      return null != nN && "points" in NN.props
    }

    function QN(NN, nN) {
      var eN, tN, ON = NN.x === (null === nN || void 0 === nN || null === (eN = nN.labelViewBox) || void 0 === eN ? void 0 : eN.x) || NN.x === nN.x,
        VN = NN.y === (null === nN || void 0 === nN || null === (tN = nN.labelViewBox) || void 0 === tN ? void 0 : tN.y) || NN.y === nN.y;
      return ON && VN
    }

    function lN(NN, nN) {
      var eN = NN.endAngle === nN.endAngle,
        tN = NN.startAngle === nN.startAngle;
      return eN && tN
    }

    function xN(NN, nN) {
      var eN = NN.x === nN.x,
        tN = NN.y === nN.y,
        ON = NN.z === nN.z;
      return eN && tN && ON
    }

    function aN(NN) {
      var nN = NN.activeTooltipItem,
        eN = NN.graphicalItem,
        tN = NN.itemData,
        ON = function(NN, nN) {
          var eN;
          return SN(NN, nN) ? eN = "trapezoids" : kN(NN, nN) ? eN = "sectors" : UN(NN, nN) && (eN = "points"), eN
        }(eN, nN),
        VN = function(NN, nN) {
          var eN, tN;
          return SN(NN, nN) ? null === (eN = nN.tooltipPayload) || void 0 === eN || null === (eN = eN[0]) || void 0 === eN || null === (eN = eN.payload) || void 0 === eN ? void 0 : eN.payload : kN(NN, nN) ? null === (tN = nN.tooltipPayload) || void 0 === tN || null === (tN = tN[0]) || void 0 === tN || null === (tN = tN.payload) || void 0 === tN ? void 0 : tN.payload : UN(NN, nN) ? nN.payload : {}
        }(eN, nN),
        uN = tN.filter((function(NN, tN) {
          var uN = rN()(VN, NN),
            KN = eN.props[ON].filter((function(NN) {
              var tN = function(NN, nN) {
                var eN;
                return SN(NN, nN) ? eN = QN : kN(NN, nN) ? eN = lN : UN(NN, nN) && (eN = xN), eN
              }(eN, nN);
              return tN(NN, nN)
            })),
            HN = eN.props[ON].indexOf(KN[KN.length - 1]);
          return uN && tN === HN
        }));
      return tN.indexOf(uN[uN.length - 1])
    }
  },
  8687: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => gN,
      g: () => hN,
      i: () => JN,
      j: () => XN,
      n: () => RN
    });
    var tN = eN(8692),
      ON = eN.n(tN),
      VN = eN(8702),
      uN = eN.n(VN),
      KN = eN(8590),
      HN = eN(7837),
      FN = eN(7570),
      fN = eN(8715);

    function rN(NN) {
      return rN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, rN(NN)
    }

    function dN(NN, nN) {
      for (var eN = 0; eN < nN.length; eN++) {
        var tN = nN[eN];
        tN.enumerable = tN.enumerable || !1, tN.configurable = !0, "value" in tN && (tN.writable = !0), Object.defineProperty(NN, TN(tN.key), tN)
      }
    }

    function LN(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function BN(NN) {
      for (var nN = 1; nN < arguments.length; nN++) {
        var eN = null != arguments[nN] ? arguments[nN] : {};
        nN % 2 ? LN(Object(eN), !0).forEach((function(nN) {
          jN(NN, nN, eN[nN])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : LN(Object(eN)).forEach((function(nN) {
          Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
        }))
      }
      return NN
    }

    function jN(NN, nN, eN) {
      return (nN = TN(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }

    function TN(NN) {
      var nN = function(NN, nN) {
        if ("object" != rN(NN) || !NN) return NN;
        var eN = NN[Symbol.toPrimitive];
        if (void 0 !== eN) {
          var tN = eN.call(NN, nN || "default");
          if ("object" != rN(tN)) return tN;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === nN ? String : Number)(NN)
      }(NN, "string");
      return "symbol" == rN(nN) ? nN : nN + ""
    }
    var hN = function(NN, nN, eN, tN, ON) {
        var VN = NN.width,
          uN = NN.height,
          rN = NN.layout,
          dN = NN.children,
          LN = Object.keys(nN),
          TN = {
            left: eN.left,
            leftMirror: eN.left,
            right: VN - eN.right,
            rightMirror: VN - eN.right,
            top: eN.top,
            topMirror: eN.top,
            bottom: uN - eN.bottom,
            bottomMirror: uN - eN.bottom
          },
          hN = !!(0, HN.i)(dN, fN.c);
        return LN.reduce((function(VN, uN) {
          var HN, fN, dN, LN, RN, XN = nN[uN],
            YN = XN.orientation,
            gN = XN.domain,
            JN = XN.padding,
            iN = void 0 === JN ? {} : JN,
            wN = XN.mirror,
            ZN = XN.reversed,
            bN = "".concat(YN).concat(wN ? "Mirror" : "");
          if ("number" === XN.type && ("gap" === XN.padding || "no-gap" === XN.padding)) {
            var GN = gN[1] - gN[0],
              sN = 1 / 0,
              cN = XN.categoricalDomain.sort(FN.d);
            if (cN.forEach((function(NN, nN) {
                nN > 0 && (sN = Math.min((NN || 0) - (cN[nN - 1] || 0), sN))
              })), Number.isFinite(sN)) {
              var oN = sN / GN,
                yN = "vertical" === XN.layout ? eN.height : eN.width;
              if ("gap" === XN.padding && (HN = oN * yN / 2), "no-gap" === XN.padding) {
                var CN = (0, FN.m)(NN.barCategoryGap, oN * yN),
                  MN = oN * yN / 2;
                HN = MN - CN - (MN - CN) / yN * CN
              }
            }
          }
          fN = "xAxis" === tN ? [eN.left + (iN.left || 0) + (HN || 0), eN.left + eN.width - (iN.right || 0) - (HN || 0)] : "yAxis" === tN ? "horizontal" === rN ? [eN.top + eN.height - (iN.bottom || 0), eN.top + (iN.top || 0)] : [eN.top + (iN.top || 0) + (HN || 0), eN.top + eN.height - (iN.bottom || 0) - (HN || 0)] : XN.range, ZN && (fN = [fN[1], fN[0]]);
          var DN = (0, KN.fb)(XN, ON, hN),
            pN = DN.scale,
            vN = DN.realScaleType;
          pN.domain(gN).range(fN), (0, KN.f)(pN);
          var IN = (0, KN.W)(pN, BN(BN({}, XN), {}, {
            realScaleType: vN
          }));
          "xAxis" === tN ? (RN = "top" === YN && !wN || "bottom" === YN && wN, dN = eN.left, LN = TN[bN] - RN * XN.height) : "yAxis" === tN && (RN = "left" === YN && !wN || "right" === YN && wN, dN = TN[bN] - RN * XN.width, LN = eN.top);
          var SN = BN(BN(BN({}, XN), IN), {}, {
            realScaleType: vN,
            x: dN,
            y: LN,
            scale: pN,
            width: "xAxis" === tN ? eN.width : XN.width,
            height: "yAxis" === tN ? eN.height : XN.height
          });
          return SN.bandSize = (0, KN.l)(SN, IN), XN.hide || "xAxis" !== tN ? XN.hide || (TN[bN] += (RN ? -1 : 1) * SN.width) : TN[bN] += (RN ? -1 : 1) * SN.height, BN(BN({}, VN), {}, jN({}, uN, SN))
        }), {})
      },
      RN = function(NN, nN) {
        var eN = NN.x,
          tN = NN.y,
          ON = nN.x,
          VN = nN.y;
        return {
          x: Math.min(eN, ON),
          y: Math.min(tN, VN),
          width: Math.abs(ON - eN),
          height: Math.abs(VN - tN)
        }
      },
      XN = function(NN) {
        var nN = NN.x1,
          eN = NN.y1,
          tN = NN.x2,
          ON = NN.y2;
        return RN({
          x: nN,
          y: eN
        }, {
          x: tN,
          y: ON
        })
      },
      YN = function() {
        function NN(nN) {
          ! function(NN, nN) {
            if (!(NN instanceof nN)) throw new TypeError("Cannot call a class as a function")
          }(this, NN), this.scale = nN
        }
        return nN = NN, eN = [{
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
          value: function(NN) {
            var nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              eN = nN.bandAware,
              tN = nN.position;
            if (void 0 !== NN) {
              if (tN) switch (tN) {
                case "start":
                default:
                  return this.scale(NN);
                case "middle":
                  var ON = this.bandwidth ? this.bandwidth() / 2 : 0;
                  return this.scale(NN) + ON;
                case "end":
                  var VN = this.bandwidth ? this.bandwidth() : 0;
                  return this.scale(NN) + VN
              }
              if (eN) {
                var uN = this.bandwidth ? this.bandwidth() / 2 : 0;
                return this.scale(NN) + uN
              }
              return this.scale(NN)
            }
          }
        }, {
          key: "isInRange",
          value: function(NN) {
            var nN = this.range(),
              eN = nN[0],
              tN = nN[nN.length - 1];
            return eN <= tN ? NN >= eN && NN <= tN : NN >= tN && NN <= eN
          }
        }], tN = [{
          key: "create",
          value: function(nN) {
            return new NN(nN)
          }
        }], eN && dN(nN.prototype, eN), tN && dN(nN, tN), Object.defineProperty(nN, "prototype", {
          writable: !1
        }), nN;
        var nN, eN, tN
      }();
    jN(YN, "EPS", 1e-4);
    var gN = function(NN) {
      var nN = Object.keys(NN).reduce((function(nN, eN) {
        return BN(BN({}, nN), {}, jN({}, eN, YN.create(NN[eN])))
      }), {});
      return BN(BN({}, nN), {}, {
        apply: function(NN) {
          var eN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            tN = eN.bandAware,
            VN = eN.position;
          return ON()(NN, (function(NN, eN) {
            return nN[eN].apply(NN, {
              bandAware: tN,
              position: VN
            })
          }))
        },
        isInRange: function(NN) {
          return uN()(NN, (function(NN, eN) {
            return nN[eN].isInRange(NN)
          }))
        }
      })
    };
    var JN = function(NN) {
      var nN = NN.width,
        eN = NN.height,
        tN = function(NN) {
          return (NN % 180 + 180) % 180
        }(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0),
        ON = tN * Math.PI / 180,
        VN = Math.atan(eN / nN),
        uN = ON > VN && ON < Math.PI - VN ? eN / Math.sin(ON) : nN / Math.cos(ON);
      return Math.abs(uN)
    }
  },
  8590: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => pu,
      e: () => yu,
      f: () => Eu,
      h: () => xu,
      j: () => mu,
      l: () => FK,
      p: () => Du,
      r: () => Mu,
      u: () => tK,
      x: () => eK,
      B: () => nK,
      E: () => Uu,
      F: () => ou,
      H: () => Su,
      K: () => VK,
      L: () => Cu,
      P: () => Au,
      Q: () => OK,
      S: () => Qu,
      W: () => NK,
      X: () => rK,
      Y: () => cu,
      $: () => ku,
      cb: () => fK,
      eb: () => Iu,
      fb: () => au,
      gb: () => HK,
      kb: () => Wu
    });
    var tN = {};
    eN.r(tN), eN.d(tN, {
      scaleBand: () => ON.d,
      scaleDiverging: () => dV,
      scaleDivergingLog: () => LV,
      scaleDivergingPow: () => jV,
      scaleDivergingSqrt: () => TV,
      scaleDivergingSymlog: () => BV,
      scaleIdentity: () => qn,
      scaleImplicit: () => de.i,
      scaleLinear: () => zn,
      scaleLog: () => Ke,
      scaleOrdinal: () => de.e,
      scalePoint: () => ON.h,
      scalePow: () => he,
      scaleQuantile: () => ce,
      scaleQuantize: () => oe,
      scaleRadial: () => Ye,
      scaleSequential: () => VV,
      scaleSequentialLog: () => uV,
      scaleSequentialPow: () => HV,
      scaleSequentialQuantile: () => fV,
      scaleSequentialSqrt: () => FV,
      scaleSequentialSymlog: () => KV,
      scaleSqrt: () => Re,
      scaleSymlog: () => re,
      scaleThreshold: () => ye,
      scaleTime: () => nV,
      scaleUtc: () => eV,
      tickFormat: () => mn
    });
    var ON = eN(8593);
    const VN = Math.sqrt(50),
      uN = Math.sqrt(10),
      KN = Math.sqrt(2);

    function HN(NN, nN, eN) {
      const tN = (nN - NN) / Math.max(0, eN),
        ON = Math.floor(Math.log10(tN)),
        FN = tN / Math.pow(10, ON),
        fN = FN >= VN ? 10 : FN >= uN ? 5 : FN >= KN ? 2 : 1;
      let rN, dN, LN;
      return ON < 0 ? (LN = Math.pow(10, -ON) / fN, rN = Math.round(NN * LN), dN = Math.round(nN * LN), rN / LN < NN && ++rN, dN / LN > nN && --dN, LN = -LN) : (LN = Math.pow(10, ON) * fN, rN = Math.round(NN / LN), dN = Math.round(nN / LN), rN * LN < NN && ++rN, dN * LN > nN && --dN), dN < rN && .5 <= eN && eN < 2 ? HN(NN, nN, 2 * eN) : [rN, dN, LN]
    }

    function FN(NN, nN, eN) {
      if (!((eN = +eN) > 0)) return [];
      if ((NN = +NN) === (nN = +nN)) return [NN];
      const tN = nN < NN,
        [ON, VN, uN] = tN ? HN(nN, NN, eN) : HN(NN, nN, eN);
      if (!(VN >= ON)) return [];
      const KN = VN - ON + 1,
        FN = new Array(KN);
      if (tN)
        if (uN < 0)
          for (let HN = 0; HN < KN; ++HN) FN[HN] = (VN - HN) / -uN;
        else
          for (let HN = 0; HN < KN; ++HN) FN[HN] = (VN - HN) * uN;
      else if (uN < 0)
        for (let HN = 0; HN < KN; ++HN) FN[HN] = (ON + HN) / -uN;
      else
        for (let HN = 0; HN < KN; ++HN) FN[HN] = (ON + HN) * uN;
      return FN
    }

    function fN(NN, nN, eN) {
      return HN(NN = +NN, nN = +nN, eN = +eN)[2]
    }

    function rN(NN, nN, eN) {
      eN = +eN;
      const tN = (nN = +nN) < (NN = +NN),
        ON = tN ? fN(nN, NN, eN) : fN(NN, nN, eN);
      return (tN ? -1 : 1) * (ON < 0 ? 1 / -ON : ON)
    }

    function dN(NN, nN) {
      return null == NN || null == nN ? NaN : NN < nN ? -1 : NN > nN ? 1 : NN >= nN ? 0 : NaN
    }

    function LN(NN, nN) {
      return null == NN || null == nN ? NaN : nN < NN ? -1 : nN > NN ? 1 : nN >= NN ? 0 : NaN
    }

    function BN(NN) {
      let nN, eN, tN;

      function ON(NN, tN) {
        let ON = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          VN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : NN.length;
        if (ON < VN) {
          if (0 !== nN(tN, tN)) return VN;
          do {
            const nN = ON + VN >>> 1;
            eN(NN[nN], tN) < 0 ? ON = nN + 1 : VN = nN
          } while (ON < VN)
        }
        return ON
      }
      return 2 !== NN.length ? (nN = dN, eN = (nN, eN) => dN(NN(nN), eN), tN = (nN, eN) => NN(nN) - eN) : (nN = NN === dN || NN === LN ? NN : jN, eN = NN, tN = NN), {
        left: ON,
        center: function(NN, nN) {
          let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
          const VN = ON(NN, nN, eN, (arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : NN.length) - 1);
          return VN > eN && tN(NN[VN - 1], nN) > -tN(NN[VN], nN) ? VN - 1 : VN
        },
        right: function(NN, tN) {
          let ON = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            VN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : NN.length;
          if (ON < VN) {
            if (0 !== nN(tN, tN)) return VN;
            do {
              const nN = ON + VN >>> 1;
              eN(NN[nN], tN) <= 0 ? ON = nN + 1 : VN = nN
            } while (ON < VN)
          }
          return ON
        }
      }
    }

    function jN() {
      return 0
    }

    function TN(NN) {
      return null === NN ? NaN : +NN
    }
    const hN = BN(dN),
      RN = hN.right,
      XN = (hN.left, BN(TN).center, RN);

    function YN(NN, nN, eN) {
      NN.prototype = nN.prototype = eN, eN.constructor = NN
    }

    function gN(NN, nN) {
      var eN = Object.create(NN.prototype);
      for (var tN in nN) eN[tN] = nN[tN];
      return eN
    }

    function JN() {}
    var iN = .7,
      wN = 1 / iN,
      ZN = "\\s*([+-]?\\d+)\\s*",
      bN = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",
      GN = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",
      sN = /^#([0-9a-f]{3,8})$/,
      cN = new RegExp(`^rgb\\(${ZN},${ZN},${ZN}\\)$`),
      oN = new RegExp(`^rgb\\(${GN},${GN},${GN}\\)$`),
      yN = new RegExp(`^rgba\\(${ZN},${ZN},${ZN},${bN}\\)$`),
      CN = new RegExp(`^rgba\\(${GN},${GN},${GN},${bN}\\)$`),
      MN = new RegExp(`^hsl\\(${bN},${GN},${GN}\\)$`),
      DN = new RegExp(`^hsla\\(${bN},${GN},${GN},${bN}\\)$`),
      pN = {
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

    function vN() {
      return this.rgb().formatHex()
    }

    function IN() {
      return this.rgb().formatRgb()
    }

    function SN(NN) {
      var nN, eN;
      return NN = (NN + "").trim().toLowerCase(), (nN = sN.exec(NN)) ? (eN = nN[1].length, nN = parseInt(nN[1], 16), 6 === eN ? kN(nN) : 3 === eN ? new lN(nN >> 8 & 15 | nN >> 4 & 240, nN >> 4 & 15 | 240 & nN, (15 & nN) << 4 | 15 & nN, 1) : 8 === eN ? UN(nN >> 24 & 255, nN >> 16 & 255, nN >> 8 & 255, (255 & nN) / 255) : 4 === eN ? UN(nN >> 12 & 15 | nN >> 8 & 240, nN >> 8 & 15 | nN >> 4 & 240, nN >> 4 & 15 | 240 & nN, ((15 & nN) << 4 | 15 & nN) / 255) : null) : (nN = cN.exec(NN)) ? new lN(nN[1], nN[2], nN[3], 1) : (nN = oN.exec(NN)) ? new lN(255 * nN[1] / 100, 255 * nN[2] / 100, 255 * nN[3] / 100, 1) : (nN = yN.exec(NN)) ? UN(nN[1], nN[2], nN[3], nN[4]) : (nN = CN.exec(NN)) ? UN(255 * nN[1] / 100, 255 * nN[2] / 100, 255 * nN[3] / 100, nN[4]) : (nN = MN.exec(NN)) ? WN(nN[1], nN[2] / 100, nN[3] / 100, 1) : (nN = DN.exec(NN)) ? WN(nN[1], nN[2] / 100, nN[3] / 100, nN[4]) : pN.hasOwnProperty(NN) ? kN(pN[NN]) : "transparent" === NN ? new lN(NaN, NaN, NaN, 0) : null
    }

    function kN(NN) {
      return new lN(NN >> 16 & 255, NN >> 8 & 255, 255 & NN, 1)
    }

    function UN(NN, nN, eN, tN) {
      return tN <= 0 && (NN = nN = eN = NaN), new lN(NN, nN, eN, tN)
    }

    function QN(NN, nN, eN, tN) {
      return 1 === arguments.length ? ((ON = NN) instanceof JN || (ON = SN(ON)), ON ? new lN((ON = ON.rgb()).r, ON.g, ON.b, ON.opacity) : new lN) : new lN(NN, nN, eN, null == tN ? 1 : tN);
      var ON
    }

    function lN(NN, nN, eN, tN) {
      this.r = +NN, this.g = +nN, this.b = +eN, this.opacity = +tN
    }

    function xN() {
      return `#${mN(this.r)}${mN(this.g)}${mN(this.b)}`
    }

    function aN() {
      const NN = PN(this.opacity);
      return `${1===NN?"rgb(":"rgba("}${EN(this.r)}, ${EN(this.g)}, ${EN(this.b)}${1===NN?")":`, ${NN})`}`
    }

    function PN(NN) {
      return isNaN(NN) ? 1 : Math.max(0, Math.min(1, NN))
    }

    function EN(NN) {
      return Math.max(0, Math.min(255, Math.round(NN) || 0))
    }

    function mN(NN) {
      return ((NN = EN(NN)) < 16 ? "0" : "") + NN.toString(16)
    }

    function WN(NN, nN, eN, tN) {
      return tN <= 0 ? NN = nN = eN = NaN : eN <= 0 || eN >= 1 ? NN = nN = NaN : nN <= 0 && (NN = NaN), new qN(NN, nN, eN, tN)
    }

    function zN(NN) {
      if (NN instanceof qN) return new qN(NN.h, NN.s, NN.l, NN.opacity);
      if (NN instanceof JN || (NN = SN(NN)), !NN) return new qN;
      if (NN instanceof qN) return NN;
      var nN = (NN = NN.rgb()).r / 255,
        eN = NN.g / 255,
        tN = NN.b / 255,
        ON = Math.min(nN, eN, tN),
        VN = Math.max(nN, eN, tN),
        uN = NaN,
        KN = VN - ON,
        HN = (VN + ON) / 2;
      return KN ? (uN = nN === VN ? (eN - tN) / KN + 6 * (eN < tN) : eN === VN ? (tN - nN) / KN + 2 : (nN - eN) / KN + 4, KN /= HN < .5 ? VN + ON : 2 - VN - ON, uN *= 60) : KN = HN > 0 && HN < 1 ? 0 : uN, new qN(uN, KN, HN, NN.opacity)
    }

    function qN(NN, nN, eN, tN) {
      this.h = +NN, this.s = +nN, this.l = +eN, this.opacity = +tN
    }

    function AN(NN) {
      return (NN = (NN || 0) % 360) < 0 ? NN + 360 : NN
    }

    function Nn(NN) {
      return Math.max(0, Math.min(1, NN || 0))
    }

    function nn(NN, nN, eN) {
      return 255 * (NN < 60 ? nN + (eN - nN) * NN / 60 : NN < 180 ? eN : NN < 240 ? nN + (eN - nN) * (240 - NN) / 60 : nN)
    }

    function en(NN, nN, eN, tN, ON) {
      var VN = NN * NN,
        uN = VN * NN;
      return ((1 - 3 * NN + 3 * VN - uN) * nN + (4 - 6 * VN + 3 * uN) * eN + (1 + 3 * NN + 3 * VN - 3 * uN) * tN + uN * ON) / 6
    }
    YN(JN, SN, {
      copy(NN) {
        return Object.assign(new this.constructor, this, NN)
      },
      displayable() {
        return this.rgb().displayable()
      },
      hex: vN,
      formatHex: vN,
      formatHex8: function() {
        return this.rgb().formatHex8()
      },
      formatHsl: function() {
        return zN(this).formatHsl()
      },
      formatRgb: IN,
      toString: IN
    }), YN(lN, QN, gN(JN, {
      brighter(NN) {
        return NN = null == NN ? wN : Math.pow(wN, NN), new lN(this.r * NN, this.g * NN, this.b * NN, this.opacity)
      },
      darker(NN) {
        return NN = null == NN ? iN : Math.pow(iN, NN), new lN(this.r * NN, this.g * NN, this.b * NN, this.opacity)
      },
      rgb() {
        return this
      },
      clamp() {
        return new lN(EN(this.r), EN(this.g), EN(this.b), PN(this.opacity))
      },
      displayable() {
        return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1
      },
      hex: xN,
      formatHex: xN,
      formatHex8: function() {
        return `#${mN(this.r)}${mN(this.g)}${mN(this.b)}${mN(255*(isNaN(this.opacity)?1:this.opacity))}`
      },
      formatRgb: aN,
      toString: aN
    })), YN(qN, (function(NN, nN, eN, tN) {
      return 1 === arguments.length ? zN(NN) : new qN(NN, nN, eN, null == tN ? 1 : tN)
    }), gN(JN, {
      brighter(NN) {
        return NN = null == NN ? wN : Math.pow(wN, NN), new qN(this.h, this.s, this.l * NN, this.opacity)
      },
      darker(NN) {
        return NN = null == NN ? iN : Math.pow(iN, NN), new qN(this.h, this.s, this.l * NN, this.opacity)
      },
      rgb() {
        var NN = this.h % 360 + 360 * (this.h < 0),
          nN = isNaN(NN) || isNaN(this.s) ? 0 : this.s,
          eN = this.l,
          tN = eN + (eN < .5 ? eN : 1 - eN) * nN,
          ON = 2 * eN - tN;
        return new lN(nn(NN >= 240 ? NN - 240 : NN + 120, ON, tN), nn(NN, ON, tN), nn(NN < 120 ? NN + 240 : NN - 120, ON, tN), this.opacity)
      },
      clamp() {
        return new qN(AN(this.h), Nn(this.s), Nn(this.l), PN(this.opacity))
      },
      displayable() {
        return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1
      },
      formatHsl() {
        const NN = PN(this.opacity);
        return `${1===NN?"hsl(":"hsla("}${AN(this.h)}, ${100*Nn(this.s)}%, ${100*Nn(this.l)}%${1===NN?")":`, ${NN})`}`
      }
    }));
    const tn = NN => () => NN;

    function On(NN, nN) {
      return function(eN) {
        return NN + eN * nN
      }
    }

    function Vn(NN) {
      return 1 === (NN = +NN) ? un : function(nN, eN) {
        return eN - nN ? function(NN, nN, eN) {
          return NN = Math.pow(NN, eN), nN = Math.pow(nN, eN) - NN, eN = 1 / eN,
            function(tN) {
              return Math.pow(NN + tN * nN, eN)
            }
        }(nN, eN, NN) : tn(isNaN(nN) ? eN : nN)
      }
    }

    function un(NN, nN) {
      var eN = nN - NN;
      return eN ? On(NN, eN) : tn(isNaN(NN) ? nN : NN)
    }
    const Kn = function NN(nN) {
      var eN = Vn(nN);

      function tN(NN, nN) {
        var tN = eN((NN = QN(NN)).r, (nN = QN(nN)).r),
          ON = eN(NN.g, nN.g),
          VN = eN(NN.b, nN.b),
          uN = un(NN.opacity, nN.opacity);
        return function(nN) {
          return NN.r = tN(nN), NN.g = ON(nN), NN.b = VN(nN), NN.opacity = uN(nN), NN + ""
        }
      }
      return tN.gamma = NN, tN
    }(1);

    function Hn(NN) {
      return function(nN) {
        var eN, tN, ON = nN.length,
          VN = new Array(ON),
          uN = new Array(ON),
          KN = new Array(ON);
        for (eN = 0; eN < ON; ++eN) tN = QN(nN[eN]), VN[eN] = tN.r || 0, uN[eN] = tN.g || 0, KN[eN] = tN.b || 0;
        return VN = NN(VN), uN = NN(uN), KN = NN(KN), tN.opacity = 1,
          function(NN) {
            return tN.r = VN(NN), tN.g = uN(NN), tN.b = KN(NN), tN + ""
          }
      }
    }
    Hn((function(NN) {
      var nN = NN.length - 1;
      return function(eN) {
        var tN = eN <= 0 ? eN = 0 : eN >= 1 ? (eN = 1, nN - 1) : Math.floor(eN * nN),
          ON = NN[tN],
          VN = NN[tN + 1],
          uN = tN > 0 ? NN[tN - 1] : 2 * ON - VN,
          KN = tN < nN - 1 ? NN[tN + 2] : 2 * VN - ON;
        return en((eN - tN / nN) * nN, uN, ON, VN, KN)
      }
    })), Hn((function(NN) {
      var nN = NN.length;
      return function(eN) {
        var tN = Math.floor(((eN %= 1) < 0 ? ++eN : eN) * nN),
          ON = NN[(tN + nN - 1) % nN],
          VN = NN[tN % nN],
          uN = NN[(tN + 1) % nN],
          KN = NN[(tN + 2) % nN];
        return en((eN - tN / nN) * nN, ON, VN, uN, KN)
      }
    }));

    function Fn(NN, nN) {
      var eN, tN = nN ? nN.length : 0,
        ON = NN ? Math.min(tN, NN.length) : 0,
        VN = new Array(ON),
        uN = new Array(tN);
      for (eN = 0; eN < ON; ++eN) VN[eN] = hn(NN[eN], nN[eN]);
      for (; eN < tN; ++eN) uN[eN] = nN[eN];
      return function(NN) {
        for (eN = 0; eN < ON; ++eN) uN[eN] = VN[eN](NN);
        return uN
      }
    }

    function fn(NN, nN) {
      var eN = new Date;
      return NN = +NN, nN = +nN,
        function(tN) {
          return eN.setTime(NN * (1 - tN) + nN * tN), eN
        }
    }

    function rn(NN, nN) {
      return NN = +NN, nN = +nN,
        function(eN) {
          return NN * (1 - eN) + nN * eN
        }
    }

    function dn(NN, nN) {
      var eN, tN = {},
        ON = {};
      for (eN in null !== NN && "object" === typeof NN || (NN = {}), null !== nN && "object" === typeof nN || (nN = {}), nN) eN in NN ? tN[eN] = hn(NN[eN], nN[eN]) : ON[eN] = nN[eN];
      return function(NN) {
        for (eN in tN) ON[eN] = tN[eN](NN);
        return ON
      }
    }
    var Ln = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
      Bn = new RegExp(Ln.source, "g");

    function jn(NN, nN) {
      var eN, tN, ON, VN = Ln.lastIndex = Bn.lastIndex = 0,
        uN = -1,
        KN = [],
        HN = [];
      for (NN += "", nN += "";
        (eN = Ln.exec(NN)) && (tN = Bn.exec(nN));)(ON = tN.index) > VN && (ON = nN.slice(VN, ON), KN[uN] ? KN[uN] += ON : KN[++uN] = ON), (eN = eN[0]) === (tN = tN[0]) ? KN[uN] ? KN[uN] += tN : KN[++uN] = tN : (KN[++uN] = null, HN.push({
        i: uN,
        x: rn(eN, tN)
      })), VN = Bn.lastIndex;
      return VN < nN.length && (ON = nN.slice(VN), KN[uN] ? KN[uN] += ON : KN[++uN] = ON), KN.length < 2 ? HN[0] ? function(NN) {
        return function(nN) {
          return NN(nN) + ""
        }
      }(HN[0].x) : function(NN) {
        return function() {
          return NN
        }
      }(nN) : (nN = HN.length, function(NN) {
        for (var eN, tN = 0; tN < nN; ++tN) KN[(eN = HN[tN]).i] = eN.x(NN);
        return KN.join("")
      })
    }

    function Tn(NN, nN) {
      nN || (nN = []);
      var eN, tN = NN ? Math.min(nN.length, NN.length) : 0,
        ON = nN.slice();
      return function(VN) {
        for (eN = 0; eN < tN; ++eN) ON[eN] = NN[eN] * (1 - VN) + nN[eN] * VN;
        return ON
      }
    }

    function hn(NN, nN) {
      var eN, tN, ON = typeof nN;
      return null == nN || "boolean" === ON ? tn(nN) : ("number" === ON ? rn : "string" === ON ? (eN = SN(nN)) ? (nN = eN, Kn) : jn : nN instanceof SN ? Kn : nN instanceof Date ? fn : (tN = nN, !ArrayBuffer.isView(tN) || tN instanceof DataView ? Array.isArray(nN) ? Fn : "function" !== typeof nN.valueOf && "function" !== typeof nN.toString || isNaN(nN) ? dn : rn : Tn))(NN, nN)
    }

    function Rn(NN, nN) {
      return NN = +NN, nN = +nN,
        function(eN) {
          return Math.round(NN * (1 - eN) + nN * eN)
        }
    }

    function Xn(NN) {
      return +NN
    }
    var Yn = [0, 1];

    function gn(NN) {
      return NN
    }

    function Jn(NN, nN) {
      return (nN -= NN = +NN) ? function(eN) {
        return (eN - NN) / nN
      } : (eN = isNaN(nN) ? NaN : .5, function() {
        return eN
      });
      var eN
    }

    function wn(NN, nN, eN) {
      var tN = NN[0],
        ON = NN[1],
        VN = nN[0],
        uN = nN[1];
      return ON < tN ? (tN = Jn(ON, tN), VN = eN(uN, VN)) : (tN = Jn(tN, ON), VN = eN(VN, uN)),
        function(NN) {
          return VN(tN(NN))
        }
    }

    function Zn(NN, nN, eN) {
      var tN = Math.min(NN.length, nN.length) - 1,
        ON = new Array(tN),
        VN = new Array(tN),
        uN = -1;
      for (NN[tN] < NN[0] && (NN = NN.slice().reverse(), nN = nN.slice().reverse()); ++uN < tN;) ON[uN] = Jn(NN[uN], NN[uN + 1]), VN[uN] = eN(nN[uN], nN[uN + 1]);
      return function(nN) {
        var eN = XN(NN, nN, 1, tN) - 1;
        return VN[eN](ON[eN](nN))
      }
    }

    function bn(NN, nN) {
      return nN.domain(NN.domain()).range(NN.range()).interpolate(NN.interpolate()).clamp(NN.clamp()).unknown(NN.unknown())
    }

    function Gn() {
      var NN, nN, eN, tN, ON, VN, uN = Yn,
        KN = Yn,
        HN = hn,
        FN = gn;

      function fN() {
        var NN = Math.min(uN.length, KN.length);
        return FN !== gn && (FN = function(NN, nN) {
          var eN;
          return NN > nN && (eN = NN, NN = nN, nN = eN),
            function(eN) {
              return Math.max(NN, Math.min(nN, eN))
            }
        }(uN[0], uN[NN - 1])), tN = NN > 2 ? Zn : wn, ON = VN = null, rN
      }

      function rN(nN) {
        return null == nN || isNaN(nN = +nN) ? eN : (ON || (ON = tN(uN.map(NN), KN, HN)))(NN(FN(nN)))
      }
      return rN.invert = function(eN) {
          return FN(nN((VN || (VN = tN(KN, uN.map(NN), rn)))(eN)))
        }, rN.domain = function(NN) {
          return arguments.length ? (uN = Array.from(NN, Xn), fN()) : uN.slice()
        }, rN.range = function(NN) {
          return arguments.length ? (KN = Array.from(NN), fN()) : KN.slice()
        }, rN.rangeRound = function(NN) {
          return KN = Array.from(NN), HN = Rn, fN()
        }, rN.clamp = function(NN) {
          return arguments.length ? (FN = !!NN || gn, fN()) : FN !== gn
        }, rN.interpolate = function(NN) {
          return arguments.length ? (HN = NN, fN()) : HN
        }, rN.unknown = function(NN) {
          return arguments.length ? (eN = NN, rN) : eN
        },
        function(eN, tN) {
          return NN = eN, nN = tN, fN()
        }
    }

    function sn() {
      return Gn()(gn, gn)
    }
    var cn, yn = eN(8596),
      Cn = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;

    function Mn(NN) {
      if (!(nN = Cn.exec(NN))) throw new Error("invalid format: " + NN);
      var nN;
      return new Dn({
        fill: nN[1],
        align: nN[2],
        sign: nN[3],
        symbol: nN[4],
        zero: nN[5],
        width: nN[6],
        comma: nN[7],
        precision: nN[8] && nN[8].slice(1),
        trim: nN[9],
        type: nN[10]
      })
    }

    function Dn(NN) {
      this.fill = void 0 === NN.fill ? " " : NN.fill + "", this.align = void 0 === NN.align ? ">" : NN.align + "", this.sign = void 0 === NN.sign ? "-" : NN.sign + "", this.symbol = void 0 === NN.symbol ? "" : NN.symbol + "", this.zero = !!NN.zero, this.width = void 0 === NN.width ? void 0 : +NN.width, this.comma = !!NN.comma, this.precision = void 0 === NN.precision ? void 0 : +NN.precision, this.trim = !!NN.trim, this.type = void 0 === NN.type ? "" : NN.type + ""
    }

    function pn(NN, nN) {
      if (!isFinite(NN) || 0 === NN) return null;
      var eN = (NN = nN ? NN.toExponential(nN - 1) : NN.toExponential()).indexOf("e"),
        tN = NN.slice(0, eN);
      return [tN.length > 1 ? tN[0] + tN.slice(2) : tN, +NN.slice(eN + 1)]
    }

    function vn(NN) {
      return (NN = pn(Math.abs(NN))) ? NN[1] : NaN
    }

    function In(NN, nN) {
      var eN = pn(NN, nN);
      if (!eN) return NN + "";
      var tN = eN[0],
        ON = eN[1];
      return ON < 0 ? "0." + new Array(-ON).join("0") + tN : tN.length > ON + 1 ? tN.slice(0, ON + 1) + "." + tN.slice(ON + 1) : tN + new Array(ON - tN.length + 2).join("0")
    }
    Mn.prototype = Dn.prototype, Dn.prototype.toString = function() {
      return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (void 0 === this.width ? "" : Math.max(1, 0 | this.width)) + (this.comma ? "," : "") + (void 0 === this.precision ? "" : "." + Math.max(0, 0 | this.precision)) + (this.trim ? "~" : "") + this.type
    };
    const Sn = {
      "%": (NN, nN) => (100 * NN).toFixed(nN),
      b: NN => Math.round(NN).toString(2),
      c: NN => NN + "",
      d: function(NN) {
        return Math.abs(NN = Math.round(NN)) >= 1e21 ? NN.toLocaleString("en").replace(/,/g, "") : NN.toString(10)
      },
      e: (NN, nN) => NN.toExponential(nN),
      f: (NN, nN) => NN.toFixed(nN),
      g: (NN, nN) => NN.toPrecision(nN),
      o: NN => Math.round(NN).toString(8),
      p: (NN, nN) => In(100 * NN, nN),
      r: In,
      s: function(NN, nN) {
        var eN = pn(NN, nN);
        if (!eN) return cn = void 0, NN.toPrecision(nN);
        var tN = eN[0],
          ON = eN[1],
          VN = ON - (cn = 3 * Math.max(-8, Math.min(8, Math.floor(ON / 3)))) + 1,
          uN = tN.length;
        return VN === uN ? tN : VN > uN ? tN + new Array(VN - uN + 1).join("0") : VN > 0 ? tN.slice(0, VN) + "." + tN.slice(VN) : "0." + new Array(1 - VN).join("0") + pn(NN, Math.max(0, nN + VN - 1))[0]
      },
      X: NN => Math.round(NN).toString(16).toUpperCase(),
      x: NN => Math.round(NN).toString(16)
    };

    function kn(NN) {
      return NN
    }
    var Un, Qn, xn, an = Array.prototype.map,
      Pn = ["y", "z", "a", "f", "p", "n", "\xb5", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];

    function En(NN) {
      var nN, eN, tN = void 0 === NN.grouping || void 0 === NN.thousands ? kn : (nN = an.call(NN.grouping, Number), eN = NN.thousands + "", function(NN, tN) {
          for (var ON = NN.length, VN = [], uN = 0, KN = nN[0], HN = 0; ON > 0 && KN > 0 && (HN + KN + 1 > tN && (KN = Math.max(1, tN - HN)), VN.push(NN.substring(ON -= KN, ON + KN)), !((HN += KN + 1) > tN));) KN = nN[uN = (uN + 1) % nN.length];
          return VN.reverse().join(eN)
        }),
        ON = void 0 === NN.currency ? "" : NN.currency[0] + "",
        VN = void 0 === NN.currency ? "" : NN.currency[1] + "",
        uN = void 0 === NN.decimal ? "." : NN.decimal + "",
        KN = void 0 === NN.numerals ? kn : function(NN) {
          return function(nN) {
            return nN.replace(/[0-9]/g, (function(nN) {
              return NN[+nN]
            }))
          }
        }(an.call(NN.numerals, String)),
        HN = void 0 === NN.percent ? "%" : NN.percent + "",
        FN = void 0 === NN.minus ? "\u2212" : NN.minus + "",
        fN = void 0 === NN.nan ? "NaN" : NN.nan + "";

      function rN(NN, nN) {
        var eN = (NN = Mn(NN)).fill,
          rN = NN.align,
          dN = NN.sign,
          LN = NN.symbol,
          BN = NN.zero,
          jN = NN.width,
          TN = NN.comma,
          hN = NN.precision,
          RN = NN.trim,
          XN = NN.type;
        "n" === XN ? (TN = !0, XN = "g") : Sn[XN] || (void 0 === hN && (hN = 12), RN = !0, XN = "g"), (BN || "0" === eN && "=" === rN) && (BN = !0, eN = "0", rN = "=");
        var YN = (nN && void 0 !== nN.prefix ? nN.prefix : "") + ("$" === LN ? ON : "#" === LN && /[boxX]/.test(XN) ? "0" + XN.toLowerCase() : ""),
          gN = ("$" === LN ? VN : /[%p]/.test(XN) ? HN : "") + (nN && void 0 !== nN.suffix ? nN.suffix : ""),
          JN = Sn[XN],
          iN = /[defgprs%]/.test(XN);

        function wN(NN) {
          var nN, ON, VN, HN = YN,
            LN = gN;
          if ("c" === XN) LN = JN(NN) + LN, NN = "";
          else {
            var wN = (NN = +NN) < 0 || 1 / NN < 0;
            if (NN = isNaN(NN) ? fN : JN(Math.abs(NN), hN), RN && (NN = function(NN) {
                NN: for (var nN, eN = NN.length, tN = 1, ON = -1; tN < eN; ++tN) switch (NN[tN]) {
                  case ".":
                    ON = nN = tN;
                    break;
                  case "0":
                    0 === ON && (ON = tN), nN = tN;
                    break;
                  default:
                    if (!+NN[tN]) break NN;
                    ON > 0 && (ON = 0)
                }
                return ON > 0 ? NN.slice(0, ON) + NN.slice(nN + 1) : NN
              }(NN)), wN && 0 === +NN && "+" !== dN && (wN = !1), HN = (wN ? "(" === dN ? dN : FN : "-" === dN || "(" === dN ? "" : dN) + HN, LN = ("s" !== XN || isNaN(NN) || void 0 === cn ? "" : Pn[8 + cn / 3]) + LN + (wN && "(" === dN ? ")" : ""), iN)
              for (nN = -1, ON = NN.length; ++nN < ON;)
                if (48 > (VN = NN.charCodeAt(nN)) || VN > 57) {
                  LN = (46 === VN ? uN + NN.slice(nN + 1) : NN.slice(nN)) + LN, NN = NN.slice(0, nN);
                  break
                }
          }
          TN && !BN && (NN = tN(NN, 1 / 0));
          var ZN = HN.length + NN.length + LN.length,
            bN = ZN < jN ? new Array(jN - ZN + 1).join(eN) : "";
          switch (TN && BN && (NN = tN(bN + NN, bN.length ? jN - LN.length : 1 / 0), bN = ""), rN) {
            case "<":
              NN = HN + NN + LN + bN;
              break;
            case "=":
              NN = HN + bN + NN + LN;
              break;
            case "^":
              NN = bN.slice(0, ZN = bN.length >> 1) + HN + NN + LN + bN.slice(ZN);
              break;
            default:
              NN = bN + HN + NN + LN
          }
          return KN(NN)
        }
        return hN = void 0 === hN ? 6 : /[gprs]/.test(XN) ? Math.max(1, Math.min(21, hN)) : Math.max(0, Math.min(20, hN)), wN.toString = function() {
          return NN + ""
        }, wN
      }
      return {
        format: rN,
        formatPrefix: function(NN, nN) {
          var eN = 3 * Math.max(-8, Math.min(8, Math.floor(vn(nN) / 3))),
            tN = Math.pow(10, -eN),
            ON = rN(((NN = Mn(NN)).type = "f", NN), {
              suffix: Pn[8 + eN / 3]
            });
          return function(NN) {
            return ON(tN * NN)
          }
        }
      }
    }

    function mn(NN, nN, eN, tN) {
      var ON, VN = rN(NN, nN, eN);
      switch ((tN = Mn(null == tN ? ",f" : tN)).type) {
        case "s":
          var uN = Math.max(Math.abs(NN), Math.abs(nN));
          return null != tN.precision || isNaN(ON = function(NN, nN) {
            return Math.max(0, 3 * Math.max(-8, Math.min(8, Math.floor(vn(nN) / 3))) - vn(Math.abs(NN)))
          }(VN, uN)) || (tN.precision = ON), xn(tN, uN);
        case "":
        case "e":
        case "g":
        case "p":
        case "r":
          null != tN.precision || isNaN(ON = function(NN, nN) {
            return NN = Math.abs(NN), nN = Math.abs(nN) - NN, Math.max(0, vn(nN) - vn(NN)) + 1
          }(VN, Math.max(Math.abs(NN), Math.abs(nN)))) || (tN.precision = ON - ("e" === tN.type));
          break;
        case "f":
        case "%":
          null != tN.precision || isNaN(ON = function(NN) {
            return Math.max(0, -vn(Math.abs(NN)))
          }(VN)) || (tN.precision = ON - 2 * ("%" === tN.type))
      }
      return Qn(tN)
    }

    function Wn(NN) {
      var nN = NN.domain;
      return NN.ticks = function(NN) {
        var eN = nN();
        return FN(eN[0], eN[eN.length - 1], null == NN ? 10 : NN)
      }, NN.tickFormat = function(NN, eN) {
        var tN = nN();
        return mn(tN[0], tN[tN.length - 1], null == NN ? 10 : NN, eN)
      }, NN.nice = function(eN) {
        null == eN && (eN = 10);
        var tN, ON, VN = nN(),
          uN = 0,
          KN = VN.length - 1,
          HN = VN[uN],
          FN = VN[KN],
          rN = 10;
        for (FN < HN && (ON = HN, HN = FN, FN = ON, ON = uN, uN = KN, KN = ON); rN-- > 0;) {
          if ((ON = fN(HN, FN, eN)) === tN) return VN[uN] = HN, VN[KN] = FN, nN(VN);
          if (ON > 0) HN = Math.floor(HN / ON) * ON, FN = Math.ceil(FN / ON) * ON;
          else {
            if (!(ON < 0)) break;
            HN = Math.ceil(HN * ON) / ON, FN = Math.floor(FN * ON) / ON
          }
          tN = ON
        }
        return NN
      }, NN
    }

    function zn() {
      var NN = sn();
      return NN.copy = function() {
        return bn(NN, zn())
      }, yn.i.apply(NN, arguments), Wn(NN)
    }

    function qn(NN) {
      var nN;

      function eN(NN) {
        return null == NN || isNaN(NN = +NN) ? nN : NN
      }
      return eN.invert = eN, eN.domain = eN.range = function(nN) {
        return arguments.length ? (NN = Array.from(nN, Xn), eN) : NN.slice()
      }, eN.unknown = function(NN) {
        return arguments.length ? (nN = NN, eN) : nN
      }, eN.copy = function() {
        return qn(NN).unknown(nN)
      }, NN = arguments.length ? Array.from(NN, Xn) : [0, 1], Wn(eN)
    }

    function An(NN, nN) {
      var eN, tN = 0,
        ON = (NN = NN.slice()).length - 1,
        VN = NN[tN],
        uN = NN[ON];
      return uN < VN && (eN = tN, tN = ON, ON = eN, eN = VN, VN = uN, uN = eN), NN[tN] = nN.floor(VN), NN[ON] = nN.ceil(uN), NN
    }

    function Ne(NN) {
      return Math.log(NN)
    }

    function ne(NN) {
      return Math.exp(NN)
    }

    function ee(NN) {
      return -Math.log(-NN)
    }

    function te(NN) {
      return -Math.exp(-NN)
    }

    function Oe(NN) {
      return isFinite(NN) ? +("1e" + NN) : NN < 0 ? 0 : NN
    }

    function Ve(NN) {
      return (nN, eN) => -NN(-nN, eN)
    }

    function ue(NN) {
      const nN = NN(Ne, ne),
        eN = nN.domain;
      let tN, ON, VN = 10;

      function uN() {
        return tN = function(NN) {
          return NN === Math.E ? Math.log : 10 === NN && Math.log10 || 2 === NN && Math.log2 || (NN = Math.log(NN), nN => Math.log(nN) / NN)
        }(VN), ON = function(NN) {
          return 10 === NN ? Oe : NN === Math.E ? Math.exp : nN => Math.pow(NN, nN)
        }(VN), eN()[0] < 0 ? (tN = Ve(tN), ON = Ve(ON), NN(ee, te)) : NN(Ne, ne), nN
      }
      return nN.base = function(NN) {
        return arguments.length ? (VN = +NN, uN()) : VN
      }, nN.domain = function(NN) {
        return arguments.length ? (eN(NN), uN()) : eN()
      }, nN.ticks = NN => {
        const nN = eN();
        let uN = nN[0],
          KN = nN[nN.length - 1];
        const HN = KN < uN;
        HN && ([uN, KN] = [KN, uN]);
        let fN, rN, dN = tN(uN),
          LN = tN(KN);
        const BN = null == NN ? 10 : +NN;
        let jN = [];
        if (!(VN % 1) && LN - dN < BN) {
          if (dN = Math.floor(dN), LN = Math.ceil(LN), uN > 0) {
            for (; dN <= LN; ++dN)
              for (fN = 1; fN < VN; ++fN)
                if (rN = dN < 0 ? fN / ON(-dN) : fN * ON(dN), !(rN < uN)) {
                  if (rN > KN) break;
                  jN.push(rN)
                }
          } else
            for (; dN <= LN; ++dN)
              for (fN = VN - 1; fN >= 1; --fN)
                if (rN = dN > 0 ? fN / ON(-dN) : fN * ON(dN), !(rN < uN)) {
                  if (rN > KN) break;
                  jN.push(rN)
                } 2 * jN.length < BN && (jN = FN(uN, KN, BN))
        } else jN = FN(dN, LN, Math.min(LN - dN, BN)).map(ON);
        return HN ? jN.reverse() : jN
      }, nN.tickFormat = (NN, eN) => {
        if (null == NN && (NN = 10), null == eN && (eN = 10 === VN ? "s" : ","), "function" !== typeof eN && (VN % 1 || null != (eN = Mn(eN)).precision || (eN.trim = !0), eN = Qn(eN)), NN === 1 / 0) return eN;
        const uN = Math.max(1, VN * NN / nN.ticks().length);
        return NN => {
          let nN = NN / ON(Math.round(tN(NN)));
          return nN * VN < VN - .5 && (nN *= VN), nN <= uN ? eN(NN) : ""
        }
      }, nN.nice = () => eN(An(eN(), {
        floor: NN => ON(Math.floor(tN(NN))),
        ceil: NN => ON(Math.ceil(tN(NN)))
      })), nN
    }

    function Ke() {
      const NN = ue(Gn()).domain([1, 10]);
      return NN.copy = () => bn(NN, Ke()).base(NN.base()), yn.i.apply(NN, arguments), NN
    }

    function He(NN) {
      return function(nN) {
        return Math.sign(nN) * Math.log1p(Math.abs(nN / NN))
      }
    }

    function Fe(NN) {
      return function(nN) {
        return Math.sign(nN) * Math.expm1(Math.abs(nN)) * NN
      }
    }

    function fe(NN) {
      var nN = 1,
        eN = NN(He(nN), Fe(nN));
      return eN.constant = function(eN) {
        return arguments.length ? NN(He(nN = +eN), Fe(nN)) : nN
      }, Wn(eN)
    }

    function re() {
      var NN = fe(Gn());
      return NN.copy = function() {
        return bn(NN, re()).constant(NN.constant())
      }, yn.i.apply(NN, arguments)
    }
    Un = En({
      thousands: ",",
      grouping: [3],
      currency: ["$", ""]
    }), Qn = Un.format, xn = Un.formatPrefix;
    var de = eN(8604);

    function Le(NN) {
      return function(nN) {
        return nN < 0 ? -Math.pow(-nN, NN) : Math.pow(nN, NN)
      }
    }

    function Be(NN) {
      return NN < 0 ? -Math.sqrt(-NN) : Math.sqrt(NN)
    }

    function je(NN) {
      return NN < 0 ? -NN * NN : NN * NN
    }

    function Te(NN) {
      var nN = NN(gn, gn),
        eN = 1;
      return nN.exponent = function(nN) {
        return arguments.length ? 1 === (eN = +nN) ? NN(gn, gn) : .5 === eN ? NN(Be, je) : NN(Le(eN), Le(1 / eN)) : eN
      }, Wn(nN)
    }

    function he() {
      var NN = Te(Gn());
      return NN.copy = function() {
        return bn(NN, he()).exponent(NN.exponent())
      }, yn.i.apply(NN, arguments), NN
    }

    function Re() {
      return he.apply(null, arguments).exponent(.5)
    }

    function Xe(NN) {
      return Math.sign(NN) * NN * NN
    }

    function Ye() {
      var NN, nN = sn(),
        eN = [0, 1],
        tN = !1;

      function ON(eN) {
        var ON = function(NN) {
          return Math.sign(NN) * Math.sqrt(Math.abs(NN))
        }(nN(eN));
        return isNaN(ON) ? NN : tN ? Math.round(ON) : ON
      }
      return ON.invert = function(NN) {
        return nN.invert(Xe(NN))
      }, ON.domain = function(NN) {
        return arguments.length ? (nN.domain(NN), ON) : nN.domain()
      }, ON.range = function(NN) {
        return arguments.length ? (nN.range((eN = Array.from(NN, Xn)).map(Xe)), ON) : eN.slice()
      }, ON.rangeRound = function(NN) {
        return ON.range(NN).round(!0)
      }, ON.round = function(NN) {
        return arguments.length ? (tN = !!NN, ON) : tN
      }, ON.clamp = function(NN) {
        return arguments.length ? (nN.clamp(NN), ON) : nN.clamp()
      }, ON.unknown = function(nN) {
        return arguments.length ? (NN = nN, ON) : NN
      }, ON.copy = function() {
        return Ye(nN.domain(), eN).round(tN).clamp(nN.clamp()).unknown(NN)
      }, yn.i.apply(ON, arguments), Wn(ON)
    }

    function ge(NN, nN) {
      let eN;
      if (void 0 === nN)
        for (const tN of NN) null != tN && (eN < tN || void 0 === eN && tN >= tN) && (eN = tN);
      else {
        let tN = -1;
        for (let ON of NN) null != (ON = nN(ON, ++tN, NN)) && (eN < ON || void 0 === eN && ON >= ON) && (eN = ON)
      }
      return eN
    }

    function Je(NN, nN) {
      let eN;
      if (void 0 === nN)
        for (const tN of NN) null != tN && (eN > tN || void 0 === eN && tN >= tN) && (eN = tN);
      else {
        let tN = -1;
        for (let ON of NN) null != (ON = nN(ON, ++tN, NN)) && (eN > ON || void 0 === eN && ON >= ON) && (eN = ON)
      }
      return eN
    }

    function ie() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dN;
      if (NN === dN) return we;
      if ("function" !== typeof NN) throw new TypeError("compare is not a function");
      return (nN, eN) => {
        const tN = NN(nN, eN);
        return tN || 0 === tN ? tN : (0 === NN(eN, eN)) - (0 === NN(nN, nN))
      }
    }

    function we(NN, nN) {
      return (null == NN || !(NN >= NN)) - (null == nN || !(nN >= nN)) || (NN < nN ? -1 : NN > nN ? 1 : 0)
    }

    function Ze(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1 / 0,
        ON = arguments.length > 4 ? arguments[4] : void 0;
      if (nN = Math.floor(nN), eN = Math.floor(Math.max(0, eN)), tN = Math.floor(Math.min(NN.length - 1, tN)), !(eN <= nN && nN <= tN)) return NN;
      for (ON = void 0 === ON ? we : ie(ON); tN > eN;) {
        if (tN - eN > 600) {
          const VN = tN - eN + 1,
            uN = nN - eN + 1,
            KN = Math.log(VN),
            HN = .5 * Math.exp(2 * KN / 3),
            FN = .5 * Math.sqrt(KN * HN * (VN - HN) / VN) * (uN - VN / 2 < 0 ? -1 : 1);
          Ze(NN, nN, Math.max(eN, Math.floor(nN - uN * HN / VN + FN)), Math.min(tN, Math.floor(nN + (VN - uN) * HN / VN + FN)), ON)
        }
        const VN = NN[nN];
        let uN = eN,
          KN = tN;
        for (be(NN, eN, nN), ON(NN[tN], VN) > 0 && be(NN, eN, tN); uN < KN;) {
          for (be(NN, uN, KN), ++uN, --KN; ON(NN[uN], VN) < 0;) ++uN;
          for (; ON(NN[KN], VN) > 0;) --KN
        }
        0 === ON(NN[eN], VN) ? be(NN, eN, KN) : (++KN, be(NN, KN, tN)), KN <= nN && (eN = KN + 1), nN <= KN && (tN = KN - 1)
      }
      return NN
    }

    function be(NN, nN, eN) {
      const tN = NN[nN];
      NN[nN] = NN[eN], NN[eN] = tN
    }

    function Ge(NN, nN, eN) {
      if (NN = Float64Array.from(function*(NN, nN) {
          if (void 0 === nN)
            for (let eN of NN) null != eN && (eN = +eN) >= eN && (yield eN);
          else {
            let eN = -1;
            for (let tN of NN) null != (tN = nN(tN, ++eN, NN)) && (tN = +tN) >= tN && (yield tN)
          }
        }(NN, eN)), (tN = NN.length) && !isNaN(nN = +nN)) {
        if (nN <= 0 || tN < 2) return Je(NN);
        if (nN >= 1) return ge(NN);
        var tN, ON = (tN - 1) * nN,
          VN = Math.floor(ON),
          uN = ge(Ze(NN, VN).subarray(0, VN + 1));
        return uN + (Je(NN.subarray(VN + 1)) - uN) * (ON - VN)
      }
    }

    function se(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TN;
      if ((tN = NN.length) && !isNaN(nN = +nN)) {
        if (nN <= 0 || tN < 2) return +eN(NN[0], 0, NN);
        if (nN >= 1) return +eN(NN[tN - 1], tN - 1, NN);
        var tN, ON = (tN - 1) * nN,
          VN = Math.floor(ON),
          uN = +eN(NN[VN], VN, NN);
        return uN + (+eN(NN[VN + 1], VN + 1, NN) - uN) * (ON - VN)
      }
    }

    function ce() {
      var NN, nN = [],
        eN = [],
        tN = [];

      function ON() {
        var NN = 0,
          ON = Math.max(1, eN.length);
        for (tN = new Array(ON - 1); ++NN < ON;) tN[NN - 1] = se(nN, NN / ON);
        return VN
      }

      function VN(nN) {
        return null == nN || isNaN(nN = +nN) ? NN : eN[XN(tN, nN)]
      }
      return VN.invertExtent = function(NN) {
        var ON = eN.indexOf(NN);
        return ON < 0 ? [NaN, NaN] : [ON > 0 ? tN[ON - 1] : nN[0], ON < tN.length ? tN[ON] : nN[nN.length - 1]]
      }, VN.domain = function(NN) {
        if (!arguments.length) return nN.slice();
        nN = [];
        for (let eN of NN) null == eN || isNaN(eN = +eN) || nN.push(eN);
        return nN.sort(dN), ON()
      }, VN.range = function(NN) {
        return arguments.length ? (eN = Array.from(NN), ON()) : eN.slice()
      }, VN.unknown = function(nN) {
        return arguments.length ? (NN = nN, VN) : NN
      }, VN.quantiles = function() {
        return tN.slice()
      }, VN.copy = function() {
        return ce().domain(nN).range(eN).unknown(NN)
      }, yn.i.apply(VN, arguments)
    }

    function oe() {
      var NN, nN = 0,
        eN = 1,
        tN = 1,
        ON = [.5],
        VN = [0, 1];

      function uN(nN) {
        return null != nN && nN <= nN ? VN[XN(ON, nN, 0, tN)] : NN
      }

      function KN() {
        var NN = -1;
        for (ON = new Array(tN); ++NN < tN;) ON[NN] = ((NN + 1) * eN - (NN - tN) * nN) / (tN + 1);
        return uN
      }
      return uN.domain = function(NN) {
        return arguments.length ? ([nN, eN] = NN, nN = +nN, eN = +eN, KN()) : [nN, eN]
      }, uN.range = function(NN) {
        return arguments.length ? (tN = (VN = Array.from(NN)).length - 1, KN()) : VN.slice()
      }, uN.invertExtent = function(NN) {
        var uN = VN.indexOf(NN);
        return uN < 0 ? [NaN, NaN] : uN < 1 ? [nN, ON[0]] : uN >= tN ? [ON[tN - 1], eN] : [ON[uN - 1], ON[uN]]
      }, uN.unknown = function(nN) {
        return arguments.length ? (NN = nN, uN) : uN
      }, uN.thresholds = function() {
        return ON.slice()
      }, uN.copy = function() {
        return oe().domain([nN, eN]).range(VN).unknown(NN)
      }, yn.i.apply(Wn(uN), arguments)
    }

    function ye() {
      var NN, nN = [.5],
        eN = [0, 1],
        tN = 1;

      function ON(ON) {
        return null != ON && ON <= ON ? eN[XN(nN, ON, 0, tN)] : NN
      }
      return ON.domain = function(NN) {
        return arguments.length ? (nN = Array.from(NN), tN = Math.min(nN.length, eN.length - 1), ON) : nN.slice()
      }, ON.range = function(NN) {
        return arguments.length ? (eN = Array.from(NN), tN = Math.min(nN.length, eN.length - 1), ON) : eN.slice()
      }, ON.invertExtent = function(NN) {
        var tN = eN.indexOf(NN);
        return [nN[tN - 1], nN[tN]]
      }, ON.unknown = function(nN) {
        return arguments.length ? (NN = nN, ON) : NN
      }, ON.copy = function() {
        return ye().domain(nN).range(eN).unknown(NN)
      }, yn.i.apply(ON, arguments)
    }
    const Ce = 1e3,
      Me = 6e4,
      De = 36e5,
      pe = 864e5,
      ve = 6048e5,
      Ie = 2592e6,
      Se = 31536e6,
      ke = new Date,
      Ue = new Date;

    function Qe(NN, nN, eN, tN) {
      function ON(nN) {
        return NN(nN = 0 === arguments.length ? new Date : new Date(+nN)), nN
      }
      return ON.floor = nN => (NN(nN = new Date(+nN)), nN), ON.ceil = eN => (NN(eN = new Date(eN - 1)), nN(eN, 1), NN(eN), eN), ON.round = NN => {
        const nN = ON(NN),
          eN = ON.ceil(NN);
        return NN - nN < eN - NN ? nN : eN
      }, ON.offset = (NN, eN) => (nN(NN = new Date(+NN), null == eN ? 1 : Math.floor(eN)), NN), ON.range = (eN, tN, VN) => {
        const uN = [];
        if (eN = ON.ceil(eN), VN = null == VN ? 1 : Math.floor(VN), !(eN < tN) || !(VN > 0)) return uN;
        let KN;
        do {
          uN.push(KN = new Date(+eN)), nN(eN, VN), NN(eN)
        } while (KN < eN && eN < tN);
        return uN
      }, ON.filter = eN => Qe((nN => {
        if (nN >= nN)
          for (; NN(nN), !eN(nN);) nN.setTime(nN - 1)
      }), ((NN, tN) => {
        if (NN >= NN)
          if (tN < 0)
            for (; ++tN <= 0;)
              for (; nN(NN, -1), !eN(NN););
          else
            for (; --tN >= 0;)
              for (; nN(NN, 1), !eN(NN););
      })), eN && (ON.count = (nN, tN) => (ke.setTime(+nN), Ue.setTime(+tN), NN(ke), NN(Ue), Math.floor(eN(ke, Ue))), ON.every = NN => (NN = Math.floor(NN), isFinite(NN) && NN > 0 ? NN > 1 ? ON.filter(tN ? nN => tN(nN) % NN === 0 : nN => ON.count(0, nN) % NN === 0) : ON : null)), ON
    }
    const le = Qe((() => {}), ((NN, nN) => {
      NN.setTime(+NN + nN)
    }), ((NN, nN) => nN - NN));
    le.every = NN => (NN = Math.floor(NN), isFinite(NN) && NN > 0 ? NN > 1 ? Qe((nN => {
      nN.setTime(Math.floor(nN / NN) * NN)
    }), ((nN, eN) => {
      nN.setTime(+nN + eN * NN)
    }), ((nN, eN) => (eN - nN) / NN)) : le : null);
    le.range;
    const xe = Qe((NN => {
        NN.setTime(NN - NN.getMilliseconds())
      }), ((NN, nN) => {
        NN.setTime(+NN + nN * Ce)
      }), ((NN, nN) => (nN - NN) / Ce), (NN => NN.getUTCSeconds())),
      ae = (xe.range, Qe((NN => {
        NN.setTime(NN - NN.getMilliseconds() - NN.getSeconds() * Ce)
      }), ((NN, nN) => {
        NN.setTime(+NN + nN * Me)
      }), ((NN, nN) => (nN - NN) / Me), (NN => NN.getMinutes()))),
      Pe = (ae.range, Qe((NN => {
        NN.setUTCSeconds(0, 0)
      }), ((NN, nN) => {
        NN.setTime(+NN + nN * Me)
      }), ((NN, nN) => (nN - NN) / Me), (NN => NN.getUTCMinutes()))),
      Ee = (Pe.range, Qe((NN => {
        NN.setTime(NN - NN.getMilliseconds() - NN.getSeconds() * Ce - NN.getMinutes() * Me)
      }), ((NN, nN) => {
        NN.setTime(+NN + nN * De)
      }), ((NN, nN) => (nN - NN) / De), (NN => NN.getHours()))),
      me = (Ee.range, Qe((NN => {
        NN.setUTCMinutes(0, 0, 0)
      }), ((NN, nN) => {
        NN.setTime(+NN + nN * De)
      }), ((NN, nN) => (nN - NN) / De), (NN => NN.getUTCHours()))),
      We = (me.range, Qe((NN => NN.setHours(0, 0, 0, 0)), ((NN, nN) => NN.setDate(NN.getDate() + nN)), ((NN, nN) => (nN - NN - (nN.getTimezoneOffset() - NN.getTimezoneOffset()) * Me) / pe), (NN => NN.getDate() - 1))),
      ze = (We.range, Qe((NN => {
        NN.setUTCHours(0, 0, 0, 0)
      }), ((NN, nN) => {
        NN.setUTCDate(NN.getUTCDate() + nN)
      }), ((NN, nN) => (nN - NN) / pe), (NN => NN.getUTCDate() - 1))),
      qe = (ze.range, Qe((NN => {
        NN.setUTCHours(0, 0, 0, 0)
      }), ((NN, nN) => {
        NN.setUTCDate(NN.getUTCDate() + nN)
      }), ((NN, nN) => (nN - NN) / pe), (NN => Math.floor(NN / pe))));
    qe.range;

    function Ae(NN) {
      return Qe((nN => {
        nN.setDate(nN.getDate() - (nN.getDay() + 7 - NN) % 7), nN.setHours(0, 0, 0, 0)
      }), ((NN, nN) => {
        NN.setDate(NN.getDate() + 7 * nN)
      }), ((NN, nN) => (nN - NN - (nN.getTimezoneOffset() - NN.getTimezoneOffset()) * Me) / ve))
    }
    const Nt = Ae(0),
      nt = Ae(1),
      et = Ae(2),
      tt = Ae(3),
      Ot = Ae(4),
      Vt = Ae(5),
      ut = Ae(6);
    Nt.range, nt.range, et.range, tt.range, Ot.range, Vt.range, ut.range;

    function Kt(NN) {
      return Qe((nN => {
        nN.setUTCDate(nN.getUTCDate() - (nN.getUTCDay() + 7 - NN) % 7), nN.setUTCHours(0, 0, 0, 0)
      }), ((NN, nN) => {
        NN.setUTCDate(NN.getUTCDate() + 7 * nN)
      }), ((NN, nN) => (nN - NN) / ve))
    }
    const Ht = Kt(0),
      Ft = Kt(1),
      ft = Kt(2),
      rt = Kt(3),
      dt = Kt(4),
      Lt = Kt(5),
      Bt = Kt(6),
      jt = (Ht.range, Ft.range, ft.range, rt.range, dt.range, Lt.range, Bt.range, Qe((NN => {
        NN.setDate(1), NN.setHours(0, 0, 0, 0)
      }), ((NN, nN) => {
        NN.setMonth(NN.getMonth() + nN)
      }), ((NN, nN) => nN.getMonth() - NN.getMonth() + 12 * (nN.getFullYear() - NN.getFullYear())), (NN => NN.getMonth()))),
      Tt = (jt.range, Qe((NN => {
        NN.setUTCDate(1), NN.setUTCHours(0, 0, 0, 0)
      }), ((NN, nN) => {
        NN.setUTCMonth(NN.getUTCMonth() + nN)
      }), ((NN, nN) => nN.getUTCMonth() - NN.getUTCMonth() + 12 * (nN.getUTCFullYear() - NN.getUTCFullYear())), (NN => NN.getUTCMonth()))),
      ht = (Tt.range, Qe((NN => {
        NN.setMonth(0, 1), NN.setHours(0, 0, 0, 0)
      }), ((NN, nN) => {
        NN.setFullYear(NN.getFullYear() + nN)
      }), ((NN, nN) => nN.getFullYear() - NN.getFullYear()), (NN => NN.getFullYear())));
    ht.every = NN => isFinite(NN = Math.floor(NN)) && NN > 0 ? Qe((nN => {
      nN.setFullYear(Math.floor(nN.getFullYear() / NN) * NN), nN.setMonth(0, 1), nN.setHours(0, 0, 0, 0)
    }), ((nN, eN) => {
      nN.setFullYear(nN.getFullYear() + eN * NN)
    })) : null;
    ht.range;
    const Rt = Qe((NN => {
      NN.setUTCMonth(0, 1), NN.setUTCHours(0, 0, 0, 0)
    }), ((NN, nN) => {
      NN.setUTCFullYear(NN.getUTCFullYear() + nN)
    }), ((NN, nN) => nN.getUTCFullYear() - NN.getUTCFullYear()), (NN => NN.getUTCFullYear()));
    Rt.every = NN => isFinite(NN = Math.floor(NN)) && NN > 0 ? Qe((nN => {
      nN.setUTCFullYear(Math.floor(nN.getUTCFullYear() / NN) * NN), nN.setUTCMonth(0, 1), nN.setUTCHours(0, 0, 0, 0)
    }), ((nN, eN) => {
      nN.setUTCFullYear(nN.getUTCFullYear() + eN * NN)
    })) : null;
    Rt.range;

    function Xt(NN, nN, eN, tN, ON, VN) {
      const uN = [
        [xe, 1, Ce],
        [xe, 5, 5e3],
        [xe, 15, 15e3],
        [xe, 30, 3e4],
        [VN, 1, Me],
        [VN, 5, 3e5],
        [VN, 15, 9e5],
        [VN, 30, 18e5],
        [ON, 1, De],
        [ON, 3, 108e5],
        [ON, 6, 216e5],
        [ON, 12, 432e5],
        [tN, 1, pe],
        [tN, 2, 1728e5],
        [eN, 1, ve],
        [nN, 1, Ie],
        [nN, 3, 7776e6],
        [NN, 1, Se]
      ];

      function KN(nN, eN, tN) {
        const ON = Math.abs(eN - nN) / tN,
          VN = BN((NN => {
            let [, , nN] = NN;
            return nN
          })).right(uN, ON);
        if (VN === uN.length) return NN.every(rN(nN / Se, eN / Se, tN));
        if (0 === VN) return le.every(Math.max(rN(nN, eN, tN), 1));
        const [KN, HN] = uN[ON / uN[VN - 1][2] < uN[VN][2] / ON ? VN - 1 : VN];
        return KN.every(HN)
      }
      return [function(NN, nN, eN) {
        const tN = nN < NN;
        tN && ([NN, nN] = [nN, NN]);
        const ON = eN && "function" === typeof eN.range ? eN : KN(NN, nN, eN),
          VN = ON ? ON.range(NN, +nN + 1) : [];
        return tN ? VN.reverse() : VN
      }, KN]
    }
    const [Yt, gt] = Xt(Rt, Tt, Ht, qe, me, Pe), [Jt, it] = Xt(ht, jt, Nt, We, Ee, ae);

    function wt(NN) {
      if (0 <= NN.y && NN.y < 100) {
        var nN = new Date(-1, NN.m, NN.d, NN.H, NN.M, NN.S, NN.L);
        return nN.setFullYear(NN.y), nN
      }
      return new Date(NN.y, NN.m, NN.d, NN.H, NN.M, NN.S, NN.L)
    }

    function Zt(NN) {
      if (0 <= NN.y && NN.y < 100) {
        var nN = new Date(Date.UTC(-1, NN.m, NN.d, NN.H, NN.M, NN.S, NN.L));
        return nN.setUTCFullYear(NN.y), nN
      }
      return new Date(Date.UTC(NN.y, NN.m, NN.d, NN.H, NN.M, NN.S, NN.L))
    }

    function bt(NN, nN, eN) {
      return {
        y: NN,
        m: nN,
        d: eN,
        H: 0,
        M: 0,
        S: 0,
        L: 0
      }
    }
    var Gt, st, ct, ot = {
        "-": "",
        _: " ",
        0: "0"
      },
      yt = /^\s*\d+/,
      Ct = /^%/,
      Mt = /[\\^$*+?|[\]().{}]/g;

    function Dt(NN, nN, eN) {
      var tN = NN < 0 ? "-" : "",
        ON = (tN ? -NN : NN) + "",
        VN = ON.length;
      return tN + (VN < eN ? new Array(eN - VN + 1).join(nN) + ON : ON)
    }

    function pt(NN) {
      return NN.replace(Mt, "\\$&")
    }

    function vt(NN) {
      return new RegExp("^(?:" + NN.map(pt).join("|") + ")", "i")
    }

    function It(NN) {
      return new Map(NN.map(((NN, nN) => [NN.toLowerCase(), nN])))
    }

    function St(NN, nN, eN) {
      var tN = yt.exec(nN.slice(eN, eN + 1));
      return tN ? (NN.w = +tN[0], eN + tN[0].length) : -1
    }

    function kt(NN, nN, eN) {
      var tN = yt.exec(nN.slice(eN, eN + 1));
      return tN ? (NN.u = +tN[0], eN + tN[0].length) : -1
    }

    function Ut(NN, nN, eN) {
      var tN = yt.exec(nN.slice(eN, eN + 2));
      return tN ? (NN.U = +tN[0], eN + tN[0].length) : -1
    }

    function Qt(NN, nN, eN) {
      var tN = yt.exec(nN.slice(eN, eN + 2));
      return tN ? (NN.V = +tN[0], eN + tN[0].length) : -1
    }

    function lt(NN, nN, eN) {
      var tN = yt.exec(nN.slice(eN, eN + 2));
      return tN ? (NN.W = +tN[0], eN + tN[0].length) : -1
    }

    function xt(NN, nN, eN) {
      var tN = yt.exec(nN.slice(eN, eN + 4));
      return tN ? (NN.y = +tN[0], eN + tN[0].length) : -1
    }

    function Pt(NN, nN, eN) {
      var tN = yt.exec(nN.slice(eN, eN + 2));
      return tN ? (NN.y = +tN[0] + (+tN[0] > 68 ? 1900 : 2e3), eN + tN[0].length) : -1
    }

    function Et(NN, nN, eN) {
      var tN = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(nN.slice(eN, eN + 6));
      return tN ? (NN.Z = tN[1] ? 0 : -(tN[2] + (tN[3] || "00")), eN + tN[0].length) : -1
    }

    function mt(NN, nN, eN) {
      var tN = yt.exec(nN.slice(eN, eN + 1));
      return tN ? (NN.q = 3 * tN[0] - 3, eN + tN[0].length) : -1
    }

    function Wt(NN, nN, eN) {
      var tN = yt.exec(nN.slice(eN, eN + 2));
      return tN ? (NN.m = tN[0] - 1, eN + tN[0].length) : -1
    }

    function zt(NN, nN, eN) {
      var tN = yt.exec(nN.slice(eN, eN + 2));
      return tN ? (NN.d = +tN[0], eN + tN[0].length) : -1
    }

    function qt(NN, nN, eN) {
      var tN = yt.exec(nN.slice(eN, eN + 3));
      return tN ? (NN.m = 0, NN.d = +tN[0], eN + tN[0].length) : -1
    }

    function At(NN, nN, eN) {
      var tN = yt.exec(nN.slice(eN, eN + 2));
      return tN ? (NN.H = +tN[0], eN + tN[0].length) : -1
    }

    function NO(NN, nN, eN) {
      var tN = yt.exec(nN.slice(eN, eN + 2));
      return tN ? (NN.M = +tN[0], eN + tN[0].length) : -1
    }

    function nO(NN, nN, eN) {
      var tN = yt.exec(nN.slice(eN, eN + 2));
      return tN ? (NN.S = +tN[0], eN + tN[0].length) : -1
    }

    function eO(NN, nN, eN) {
      var tN = yt.exec(nN.slice(eN, eN + 3));
      return tN ? (NN.L = +tN[0], eN + tN[0].length) : -1
    }

    function tO(NN, nN, eN) {
      var tN = yt.exec(nN.slice(eN, eN + 6));
      return tN ? (NN.L = Math.floor(tN[0] / 1e3), eN + tN[0].length) : -1
    }

    function OO(NN, nN, eN) {
      var tN = Ct.exec(nN.slice(eN, eN + 1));
      return tN ? eN + tN[0].length : -1
    }

    function VO(NN, nN, eN) {
      var tN = yt.exec(nN.slice(eN));
      return tN ? (NN.Q = +tN[0], eN + tN[0].length) : -1
    }

    function uO(NN, nN, eN) {
      var tN = yt.exec(nN.slice(eN));
      return tN ? (NN.s = +tN[0], eN + tN[0].length) : -1
    }

    function KO(NN, nN) {
      return Dt(NN.getDate(), nN, 2)
    }

    function HO(NN, nN) {
      return Dt(NN.getHours(), nN, 2)
    }

    function FO(NN, nN) {
      return Dt(NN.getHours() % 12 || 12, nN, 2)
    }

    function fO(NN, nN) {
      return Dt(1 + We.count(ht(NN), NN), nN, 3)
    }

    function rO(NN, nN) {
      return Dt(NN.getMilliseconds(), nN, 3)
    }

    function dO(NN, nN) {
      return rO(NN, nN) + "000"
    }

    function LO(NN, nN) {
      return Dt(NN.getMonth() + 1, nN, 2)
    }

    function BO(NN, nN) {
      return Dt(NN.getMinutes(), nN, 2)
    }

    function jO(NN, nN) {
      return Dt(NN.getSeconds(), nN, 2)
    }

    function TO(NN) {
      var nN = NN.getDay();
      return 0 === nN ? 7 : nN
    }

    function hO(NN, nN) {
      return Dt(Nt.count(ht(NN) - 1, NN), nN, 2)
    }

    function RO(NN) {
      var nN = NN.getDay();
      return nN >= 4 || 0 === nN ? Ot(NN) : Ot.ceil(NN)
    }

    function XO(NN, nN) {
      return NN = RO(NN), Dt(Ot.count(ht(NN), NN) + (4 === ht(NN).getDay()), nN, 2)
    }

    function YO(NN) {
      return NN.getDay()
    }

    function gO(NN, nN) {
      return Dt(nt.count(ht(NN) - 1, NN), nN, 2)
    }

    function JO(NN, nN) {
      return Dt(NN.getFullYear() % 100, nN, 2)
    }

    function iO(NN, nN) {
      return Dt((NN = RO(NN)).getFullYear() % 100, nN, 2)
    }

    function wO(NN, nN) {
      return Dt(NN.getFullYear() % 1e4, nN, 4)
    }

    function ZO(NN, nN) {
      var eN = NN.getDay();
      return Dt((NN = eN >= 4 || 0 === eN ? Ot(NN) : Ot.ceil(NN)).getFullYear() % 1e4, nN, 4)
    }

    function bO(NN) {
      var nN = NN.getTimezoneOffset();
      return (nN > 0 ? "-" : (nN *= -1, "+")) + Dt(nN / 60 | 0, "0", 2) + Dt(nN % 60, "0", 2)
    }

    function GO(NN, nN) {
      return Dt(NN.getUTCDate(), nN, 2)
    }

    function sO(NN, nN) {
      return Dt(NN.getUTCHours(), nN, 2)
    }

    function cO(NN, nN) {
      return Dt(NN.getUTCHours() % 12 || 12, nN, 2)
    }

    function oO(NN, nN) {
      return Dt(1 + ze.count(Rt(NN), NN), nN, 3)
    }

    function yO(NN, nN) {
      return Dt(NN.getUTCMilliseconds(), nN, 3)
    }

    function CO(NN, nN) {
      return yO(NN, nN) + "000"
    }

    function MO(NN, nN) {
      return Dt(NN.getUTCMonth() + 1, nN, 2)
    }

    function DO(NN, nN) {
      return Dt(NN.getUTCMinutes(), nN, 2)
    }

    function pO(NN, nN) {
      return Dt(NN.getUTCSeconds(), nN, 2)
    }

    function vO(NN) {
      var nN = NN.getUTCDay();
      return 0 === nN ? 7 : nN
    }

    function IO(NN, nN) {
      return Dt(Ht.count(Rt(NN) - 1, NN), nN, 2)
    }

    function SO(NN) {
      var nN = NN.getUTCDay();
      return nN >= 4 || 0 === nN ? dt(NN) : dt.ceil(NN)
    }

    function kO(NN, nN) {
      return NN = SO(NN), Dt(dt.count(Rt(NN), NN) + (4 === Rt(NN).getUTCDay()), nN, 2)
    }

    function UO(NN) {
      return NN.getUTCDay()
    }

    function QO(NN, nN) {
      return Dt(Ft.count(Rt(NN) - 1, NN), nN, 2)
    }

    function lO(NN, nN) {
      return Dt(NN.getUTCFullYear() % 100, nN, 2)
    }

    function xO(NN, nN) {
      return Dt((NN = SO(NN)).getUTCFullYear() % 100, nN, 2)
    }

    function aO(NN, nN) {
      return Dt(NN.getUTCFullYear() % 1e4, nN, 4)
    }

    function PO(NN, nN) {
      var eN = NN.getUTCDay();
      return Dt((NN = eN >= 4 || 0 === eN ? dt(NN) : dt.ceil(NN)).getUTCFullYear() % 1e4, nN, 4)
    }

    function EO() {
      return "+0000"
    }

    function mO() {
      return "%"
    }

    function WO(NN) {
      return +NN
    }

    function zO(NN) {
      return Math.floor(+NN / 1e3)
    }

    function qO(NN) {
      return new Date(NN)
    }

    function AO(NN) {
      return NN instanceof Date ? +NN : +new Date(+NN)
    }

    function NV(NN, nN, eN, tN, ON, VN, uN, KN, HN, FN) {
      var fN = sn(),
        rN = fN.invert,
        dN = fN.domain,
        LN = FN(".%L"),
        BN = FN(":%S"),
        jN = FN("%I:%M"),
        TN = FN("%I %p"),
        hN = FN("%a %d"),
        RN = FN("%b %d"),
        XN = FN("%B"),
        YN = FN("%Y");

      function gN(NN) {
        return (HN(NN) < NN ? LN : KN(NN) < NN ? BN : uN(NN) < NN ? jN : VN(NN) < NN ? TN : tN(NN) < NN ? ON(NN) < NN ? hN : RN : eN(NN) < NN ? XN : YN)(NN)
      }
      return fN.invert = function(NN) {
        return new Date(rN(NN))
      }, fN.domain = function(NN) {
        return arguments.length ? dN(Array.from(NN, AO)) : dN().map(qO)
      }, fN.ticks = function(nN) {
        var eN = dN();
        return NN(eN[0], eN[eN.length - 1], null == nN ? 10 : nN)
      }, fN.tickFormat = function(NN, nN) {
        return null == nN ? gN : FN(nN)
      }, fN.nice = function(NN) {
        var eN = dN();
        return NN && "function" === typeof NN.range || (NN = nN(eN[0], eN[eN.length - 1], null == NN ? 10 : NN)), NN ? dN(An(eN, NN)) : fN
      }, fN.copy = function() {
        return bn(fN, NV(NN, nN, eN, tN, ON, VN, uN, KN, HN, FN))
      }, fN
    }

    function nV() {
      return yn.i.apply(NV(Jt, it, ht, jt, Nt, We, Ee, ae, xe, st).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments)
    }

    function eV() {
      return yn.i.apply(NV(Yt, gt, Rt, Tt, Ht, ze, me, Pe, xe, ct).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]), arguments)
    }

    function tV() {
      var NN, nN, eN, tN, ON, VN = 0,
        uN = 1,
        KN = gn,
        HN = !1;

      function FN(nN) {
        return null == nN || isNaN(nN = +nN) ? ON : KN(0 === eN ? .5 : (nN = (tN(nN) - NN) * eN, HN ? Math.max(0, Math.min(1, nN)) : nN))
      }

      function fN(NN) {
        return function(nN) {
          var eN, tN;
          return arguments.length ? ([eN, tN] = nN, KN = NN(eN, tN), FN) : [KN(0), KN(1)]
        }
      }
      return FN.domain = function(ON) {
          return arguments.length ? ([VN, uN] = ON, NN = tN(VN = +VN), nN = tN(uN = +uN), eN = NN === nN ? 0 : 1 / (nN - NN), FN) : [VN, uN]
        }, FN.clamp = function(NN) {
          return arguments.length ? (HN = !!NN, FN) : HN
        }, FN.interpolator = function(NN) {
          return arguments.length ? (KN = NN, FN) : KN
        }, FN.range = fN(hn), FN.rangeRound = fN(Rn), FN.unknown = function(NN) {
          return arguments.length ? (ON = NN, FN) : ON
        },
        function(ON) {
          return tN = ON, NN = ON(VN), nN = ON(uN), eN = NN === nN ? 0 : 1 / (nN - NN), FN
        }
    }

    function OV(NN, nN) {
      return nN.domain(NN.domain()).interpolator(NN.interpolator()).clamp(NN.clamp()).unknown(NN.unknown())
    }

    function VV() {
      var NN = Wn(tV()(gn));
      return NN.copy = function() {
        return OV(NN, VV())
      }, yn.e.apply(NN, arguments)
    }

    function uV() {
      var NN = ue(tV()).domain([1, 10]);
      return NN.copy = function() {
        return OV(NN, uV()).base(NN.base())
      }, yn.e.apply(NN, arguments)
    }

    function KV() {
      var NN = fe(tV());
      return NN.copy = function() {
        return OV(NN, KV()).constant(NN.constant())
      }, yn.e.apply(NN, arguments)
    }

    function HV() {
      var NN = Te(tV());
      return NN.copy = function() {
        return OV(NN, HV()).exponent(NN.exponent())
      }, yn.e.apply(NN, arguments)
    }

    function FV() {
      return HV.apply(null, arguments).exponent(.5)
    }

    function fV() {
      var NN = [],
        nN = gn;

      function eN(eN) {
        if (null != eN && !isNaN(eN = +eN)) return nN((XN(NN, eN, 1) - 1) / (NN.length - 1))
      }
      return eN.domain = function(nN) {
        if (!arguments.length) return NN.slice();
        NN = [];
        for (let eN of nN) null == eN || isNaN(eN = +eN) || NN.push(eN);
        return NN.sort(dN), eN
      }, eN.interpolator = function(NN) {
        return arguments.length ? (nN = NN, eN) : nN
      }, eN.range = function() {
        return NN.map(((eN, tN) => nN(tN / (NN.length - 1))))
      }, eN.quantiles = function(nN) {
        return Array.from({
          length: nN + 1
        }, ((eN, tN) => Ge(NN, tN / nN)))
      }, eN.copy = function() {
        return fV(nN).domain(NN)
      }, yn.e.apply(eN, arguments)
    }

    function rV() {
      var NN, nN, eN, tN, ON, VN, uN, KN = 0,
        HN = .5,
        FN = 1,
        fN = 1,
        rN = gn,
        dN = !1;

      function LN(NN) {
        return isNaN(NN = +NN) ? uN : (NN = .5 + ((NN = +VN(NN)) - nN) * (fN * NN < fN * nN ? tN : ON), rN(dN ? Math.max(0, Math.min(1, NN)) : NN))
      }

      function BN(NN) {
        return function(nN) {
          var eN, tN, ON;
          return arguments.length ? ([eN, tN, ON] = nN, rN = function(NN, nN) {
            void 0 === nN && (nN = NN, NN = hn);
            for (var eN = 0, tN = nN.length - 1, ON = nN[0], VN = new Array(tN < 0 ? 0 : tN); eN < tN;) VN[eN] = NN(ON, ON = nN[++eN]);
            return function(NN) {
              var nN = Math.max(0, Math.min(tN - 1, Math.floor(NN *= tN)));
              return VN[nN](NN - nN)
            }
          }(NN, [eN, tN, ON]), LN) : [rN(0), rN(.5), rN(1)]
        }
      }
      return LN.domain = function(uN) {
          return arguments.length ? ([KN, HN, FN] = uN, NN = VN(KN = +KN), nN = VN(HN = +HN), eN = VN(FN = +FN), tN = NN === nN ? 0 : .5 / (nN - NN), ON = nN === eN ? 0 : .5 / (eN - nN), fN = nN < NN ? -1 : 1, LN) : [KN, HN, FN]
        }, LN.clamp = function(NN) {
          return arguments.length ? (dN = !!NN, LN) : dN
        }, LN.interpolator = function(NN) {
          return arguments.length ? (rN = NN, LN) : rN
        }, LN.range = BN(hn), LN.rangeRound = BN(Rn), LN.unknown = function(NN) {
          return arguments.length ? (uN = NN, LN) : uN
        },
        function(uN) {
          return VN = uN, NN = uN(KN), nN = uN(HN), eN = uN(FN), tN = NN === nN ? 0 : .5 / (nN - NN), ON = nN === eN ? 0 : .5 / (eN - nN), fN = nN < NN ? -1 : 1, LN
        }
    }

    function dV() {
      var NN = Wn(rV()(gn));
      return NN.copy = function() {
        return OV(NN, dV())
      }, yn.e.apply(NN, arguments)
    }

    function LV() {
      var NN = ue(rV()).domain([.1, 1, 10]);
      return NN.copy = function() {
        return OV(NN, LV()).base(NN.base())
      }, yn.e.apply(NN, arguments)
    }

    function BV() {
      var NN = fe(rV());
      return NN.copy = function() {
        return OV(NN, BV()).constant(NN.constant())
      }, yn.e.apply(NN, arguments)
    }

    function jV() {
      var NN = Te(rV());
      return NN.copy = function() {
        return OV(NN, jV()).exponent(NN.exponent())
      }, yn.e.apply(NN, arguments)
    }

    function TV() {
      return jV.apply(null, arguments).exponent(.5)
    }

    function hV(NN, nN) {
      if ((ON = NN.length) > 1)
        for (var eN, tN, ON, VN = 1, uN = NN[nN[0]], KN = uN.length; VN < ON; ++VN)
          for (tN = uN, uN = NN[nN[VN]], eN = 0; eN < KN; ++eN) uN[eN][1] += uN[eN][0] = isNaN(tN[eN][1]) ? tN[eN][0] : tN[eN][1]
    }! function(NN) {
      Gt = function(NN) {
        var nN = NN.dateTime,
          eN = NN.date,
          tN = NN.time,
          ON = NN.periods,
          VN = NN.days,
          uN = NN.shortDays,
          KN = NN.months,
          HN = NN.shortMonths,
          FN = vt(ON),
          fN = It(ON),
          rN = vt(VN),
          dN = It(VN),
          LN = vt(uN),
          BN = It(uN),
          jN = vt(KN),
          TN = It(KN),
          hN = vt(HN),
          RN = It(HN),
          XN = {
            a: function(NN) {
              return uN[NN.getDay()]
            },
            A: function(NN) {
              return VN[NN.getDay()]
            },
            b: function(NN) {
              return HN[NN.getMonth()]
            },
            B: function(NN) {
              return KN[NN.getMonth()]
            },
            c: null,
            d: KO,
            e: KO,
            f: dO,
            g: iO,
            G: ZO,
            H: HO,
            I: FO,
            j: fO,
            L: rO,
            m: LO,
            M: BO,
            p: function(NN) {
              return ON[+(NN.getHours() >= 12)]
            },
            q: function(NN) {
              return 1 + ~~(NN.getMonth() / 3)
            },
            Q: WO,
            s: zO,
            S: jO,
            u: TO,
            U: hO,
            V: XO,
            w: YO,
            W: gO,
            x: null,
            X: null,
            y: JO,
            Y: wO,
            Z: bO,
            "%": mO
          },
          YN = {
            a: function(NN) {
              return uN[NN.getUTCDay()]
            },
            A: function(NN) {
              return VN[NN.getUTCDay()]
            },
            b: function(NN) {
              return HN[NN.getUTCMonth()]
            },
            B: function(NN) {
              return KN[NN.getUTCMonth()]
            },
            c: null,
            d: GO,
            e: GO,
            f: CO,
            g: xO,
            G: PO,
            H: sO,
            I: cO,
            j: oO,
            L: yO,
            m: MO,
            M: DO,
            p: function(NN) {
              return ON[+(NN.getUTCHours() >= 12)]
            },
            q: function(NN) {
              return 1 + ~~(NN.getUTCMonth() / 3)
            },
            Q: WO,
            s: zO,
            S: pO,
            u: vO,
            U: IO,
            V: kO,
            w: UO,
            W: QO,
            x: null,
            X: null,
            y: lO,
            Y: aO,
            Z: EO,
            "%": mO
          },
          gN = {
            a: function(NN, nN, eN) {
              var tN = LN.exec(nN.slice(eN));
              return tN ? (NN.w = BN.get(tN[0].toLowerCase()), eN + tN[0].length) : -1
            },
            A: function(NN, nN, eN) {
              var tN = rN.exec(nN.slice(eN));
              return tN ? (NN.w = dN.get(tN[0].toLowerCase()), eN + tN[0].length) : -1
            },
            b: function(NN, nN, eN) {
              var tN = hN.exec(nN.slice(eN));
              return tN ? (NN.m = RN.get(tN[0].toLowerCase()), eN + tN[0].length) : -1
            },
            B: function(NN, nN, eN) {
              var tN = jN.exec(nN.slice(eN));
              return tN ? (NN.m = TN.get(tN[0].toLowerCase()), eN + tN[0].length) : -1
            },
            c: function(NN, eN, tN) {
              return wN(NN, nN, eN, tN)
            },
            d: zt,
            e: zt,
            f: tO,
            g: Pt,
            G: xt,
            H: At,
            I: At,
            j: qt,
            L: eO,
            m: Wt,
            M: NO,
            p: function(NN, nN, eN) {
              var tN = FN.exec(nN.slice(eN));
              return tN ? (NN.p = fN.get(tN[0].toLowerCase()), eN + tN[0].length) : -1
            },
            q: mt,
            Q: VO,
            s: uO,
            S: nO,
            u: kt,
            U: Ut,
            V: Qt,
            w: St,
            W: lt,
            x: function(NN, nN, tN) {
              return wN(NN, eN, nN, tN)
            },
            X: function(NN, nN, eN) {
              return wN(NN, tN, nN, eN)
            },
            y: Pt,
            Y: xt,
            Z: Et,
            "%": OO
          };

        function JN(NN, nN) {
          return function(eN) {
            var tN, ON, VN, uN = [],
              KN = -1,
              HN = 0,
              FN = NN.length;
            for (eN instanceof Date || (eN = new Date(+eN)); ++KN < FN;) 37 === NN.charCodeAt(KN) && (uN.push(NN.slice(HN, KN)), null != (ON = ot[tN = NN.charAt(++KN)]) ? tN = NN.charAt(++KN) : ON = "e" === tN ? " " : "0", (VN = nN[tN]) && (tN = VN(eN, ON)), uN.push(tN), HN = KN + 1);
            return uN.push(NN.slice(HN, KN)), uN.join("")
          }
        }

        function iN(NN, nN) {
          return function(eN) {
            var tN, ON, VN = bt(1900, void 0, 1);
            if (wN(VN, NN, eN += "", 0) != eN.length) return null;
            if ("Q" in VN) return new Date(VN.Q);
            if ("s" in VN) return new Date(1e3 * VN.s + ("L" in VN ? VN.L : 0));
            if (nN && !("Z" in VN) && (VN.Z = 0), "p" in VN && (VN.H = VN.H % 12 + 12 * VN.p), void 0 === VN.m && (VN.m = "q" in VN ? VN.q : 0), "V" in VN) {
              if (VN.V < 1 || VN.V > 53) return null;
              "w" in VN || (VN.w = 1), "Z" in VN ? (ON = (tN = Zt(bt(VN.y, 0, 1))).getUTCDay(), tN = ON > 4 || 0 === ON ? Ft.ceil(tN) : Ft(tN), tN = ze.offset(tN, 7 * (VN.V - 1)), VN.y = tN.getUTCFullYear(), VN.m = tN.getUTCMonth(), VN.d = tN.getUTCDate() + (VN.w + 6) % 7) : (ON = (tN = wt(bt(VN.y, 0, 1))).getDay(), tN = ON > 4 || 0 === ON ? nt.ceil(tN) : nt(tN), tN = We.offset(tN, 7 * (VN.V - 1)), VN.y = tN.getFullYear(), VN.m = tN.getMonth(), VN.d = tN.getDate() + (VN.w + 6) % 7)
            } else("W" in VN || "U" in VN) && ("w" in VN || (VN.w = "u" in VN ? VN.u % 7 : "W" in VN ? 1 : 0), ON = "Z" in VN ? Zt(bt(VN.y, 0, 1)).getUTCDay() : wt(bt(VN.y, 0, 1)).getDay(), VN.m = 0, VN.d = "W" in VN ? (VN.w + 6) % 7 + 7 * VN.W - (ON + 5) % 7 : VN.w + 7 * VN.U - (ON + 6) % 7);
            return "Z" in VN ? (VN.H += VN.Z / 100 | 0, VN.M += VN.Z % 100, Zt(VN)) : wt(VN)
          }
        }

        function wN(NN, nN, eN, tN) {
          for (var ON, VN, uN = 0, KN = nN.length, HN = eN.length; uN < KN;) {
            if (tN >= HN) return -1;
            if (37 === (ON = nN.charCodeAt(uN++))) {
              if (ON = nN.charAt(uN++), !(VN = gN[ON in ot ? nN.charAt(uN++) : ON]) || (tN = VN(NN, eN, tN)) < 0) return -1
            } else if (ON != eN.charCodeAt(tN++)) return -1
          }
          return tN
        }
        return XN.x = JN(eN, XN), XN.X = JN(tN, XN), XN.c = JN(nN, XN), YN.x = JN(eN, YN), YN.X = JN(tN, YN), YN.c = JN(nN, YN), {
          format: function(NN) {
            var nN = JN(NN += "", XN);
            return nN.toString = function() {
              return NN
            }, nN
          },
          parse: function(NN) {
            var nN = iN(NN += "", !1);
            return nN.toString = function() {
              return NN
            }, nN
          },
          utcFormat: function(NN) {
            var nN = JN(NN += "", YN);
            return nN.toString = function() {
              return NN
            }, nN
          },
          utcParse: function(NN) {
            var nN = iN(NN += "", !0);
            return nN.toString = function() {
              return NN
            }, nN
          }
        }
      }(NN), st = Gt.format, Gt.parse, ct = Gt.utcFormat, Gt.utcParse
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
    var RV = eN(8667),
      XV = eN(8546);

    function YV(NN) {
      for (var nN = NN.length, eN = new Array(nN); --nN >= 0;) eN[nN] = nN;
      return eN
    }

    function gV(NN, nN) {
      return NN[nN]
    }

    function JV(NN) {
      const nN = [];
      return nN.key = NN, nN
    }
    var iV = eN(8608),
      wV = eN.n(iV),
      ZV = eN(8621),
      bV = eN.n(ZV),
      GV = eN(7820),
      sV = eN.n(GV),
      cV = eN(7671),
      oV = eN.n(cV),
      yV = eN(7579),
      CV = eN.n(yV),
      MV = eN(7597),
      DV = eN.n(MV),
      pV = eN(8631),
      vV = eN.n(pV),
      IV = eN(7589),
      SV = eN.n(IV),
      kV = eN(8491),
      UV = eN.n(kV),
      QV = eN(8641),
      lV = eN.n(QV),
      xV = eN(7917),
      aV = eN.n(xV),
      PV = eN(8650),
      EV = eN.n(PV);

    function mV(NN) {
      return function(NN) {
        if (Array.isArray(NN)) return WV(NN)
      }(NN) || function(NN) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(NN)) return Array.from(NN)
      }(NN) || function(NN, nN) {
        if (!NN) return;
        if ("string" === typeof NN) return WV(NN, nN);
        var eN = Object.prototype.toString.call(NN).slice(8, -1);
        "Object" === eN && NN.constructor && (eN = NN.constructor.name);
        if ("Map" === eN || "Set" === eN) return Array.from(NN);
        if ("Arguments" === eN || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eN)) return WV(NN, nN)
      }(NN) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function WV(NN, nN) {
      (null == nN || nN > NN.length) && (nN = NN.length);
      for (var eN = 0, tN = new Array(nN); eN < nN; eN++) tN[eN] = NN[eN];
      return tN
    }
    var zV = function(NN) {
        return NN
      },
      qV = {
        "@@functional/placeholder": !0
      },
      AV = function(NN) {
        return NN === qV
      },
      Nu = function(NN) {
        return function nN() {
          return 0 === arguments.length || 1 === arguments.length && AV(arguments.length <= 0 ? void 0 : arguments[0]) ? nN : NN.apply(void 0, arguments)
        }
      },
      nu = function NN(nN, eN) {
        return 1 === nN ? eN : Nu((function() {
          for (var tN = arguments.length, ON = new Array(tN), VN = 0; VN < tN; VN++) ON[VN] = arguments[VN];
          var uN = ON.filter((function(NN) {
            return NN !== qV
          })).length;
          return uN >= nN ? eN.apply(void 0, ON) : NN(nN - uN, Nu((function() {
            for (var NN = arguments.length, nN = new Array(NN), tN = 0; tN < NN; tN++) nN[tN] = arguments[tN];
            var VN = ON.map((function(NN) {
              return AV(NN) ? nN.shift() : NN
            }));
            return eN.apply(void 0, mV(VN).concat(nN))
          })))
        }))
      },
      eu = function(NN) {
        return nu(NN.length, NN)
      },
      tu = function(NN, nN) {
        for (var eN = [], tN = NN; tN < nN; ++tN) eN[tN - NN] = tN;
        return eN
      },
      Ou = eu((function(NN, nN) {
        return Array.isArray(nN) ? nN.map(NN) : Object.keys(nN).map((function(NN) {
          return nN[NN]
        })).map(NN)
      })),
      Vu = function() {
        for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
        if (!nN.length) return zV;
        var tN = nN.reverse(),
          ON = tN[0],
          VN = tN.slice(1);
        return function() {
          return VN.reduce((function(NN, nN) {
            return nN(NN)
          }), ON.apply(void 0, arguments))
        }
      },
      uu = function(NN) {
        return Array.isArray(NN) ? NN.reverse() : NN.split("").reverse.join("")
      },
      Ku = function(NN) {
        var nN = null,
          eN = null;
        return function() {
          for (var tN = arguments.length, ON = new Array(tN), VN = 0; VN < tN; VN++) ON[VN] = arguments[VN];
          return nN && ON.every((function(NN, eN) {
            return NN === nN[eN]
          })) ? eN : (nN = ON, eN = NN.apply(void 0, ON))
        }
      };
    const Hu = {
      rangeStep: function(NN, nN, eN) {
        for (var tN = new(EV())(NN), ON = 0, VN = []; tN.lt(nN) && ON < 1e5;) VN.push(tN.toNumber()), tN = tN.add(eN), ON++;
        return VN
      },
      getDigitCount: function(NN) {
        return 0 === NN ? 1 : Math.floor(new(EV())(NN).abs().log(10).toNumber()) + 1
      },
      interpolateNumber: eu((function(NN, nN, eN) {
        var tN = +NN;
        return tN + eN * (+nN - tN)
      })),
      uninterpolateNumber: eu((function(NN, nN, eN) {
        var tN = nN - +NN;
        return (eN - NN) / (tN = tN || 1 / 0)
      })),
      uninterpolateTruncation: eu((function(NN, nN, eN) {
        var tN = nN - +NN;
        return tN = tN || 1 / 0, Math.max(0, Math.min(1, (eN - NN) / tN))
      }))
    };

    function Fu(NN) {
      return function(NN) {
        if (Array.isArray(NN)) return du(NN)
      }(NN) || function(NN) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(NN)) return Array.from(NN)
      }(NN) || ru(NN) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function fu(NN, nN) {
      return function(NN) {
        if (Array.isArray(NN)) return NN
      }(NN) || function(NN, nN) {
        if ("undefined" === typeof Symbol || !(Symbol.iterator in Object(NN))) return;
        var eN = [],
          tN = !0,
          ON = !1,
          VN = void 0;
        try {
          for (var uN, KN = NN[Symbol.iterator](); !(tN = (uN = KN.next()).done) && (eN.push(uN.value), !nN || eN.length !== nN); tN = !0);
        } catch (HN) {
          ON = !0, VN = HN
        } finally {
          try {
            tN || null == KN.return || KN.return()
          } finally {
            if (ON) throw VN
          }
        }
        return eN
      }(NN, nN) || ru(NN, nN) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ru(NN, nN) {
      if (NN) {
        if ("string" === typeof NN) return du(NN, nN);
        var eN = Object.prototype.toString.call(NN).slice(8, -1);
        return "Object" === eN && NN.constructor && (eN = NN.constructor.name), "Map" === eN || "Set" === eN ? Array.from(NN) : "Arguments" === eN || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eN) ? du(NN, nN) : void 0
      }
    }

    function du(NN, nN) {
      (null == nN || nN > NN.length) && (nN = NN.length);
      for (var eN = 0, tN = new Array(nN); eN < nN; eN++) tN[eN] = NN[eN];
      return tN
    }

    function Lu(NN) {
      var nN = fu(NN, 2),
        eN = nN[0],
        tN = nN[1],
        ON = eN,
        VN = tN;
      return eN > tN && (ON = tN, VN = eN), [ON, VN]
    }

    function Bu(NN, nN, eN) {
      if (NN.lte(0)) return new(EV())(0);
      var tN = Hu.getDigitCount(NN.toNumber()),
        ON = new(EV())(10).pow(tN),
        VN = NN.div(ON),
        uN = 1 !== tN ? .05 : .1,
        KN = new(EV())(Math.ceil(VN.div(uN).toNumber())).add(eN).mul(uN).mul(ON);
      return nN ? KN : new(EV())(Math.ceil(KN))
    }

    function ju(NN, nN, eN) {
      var tN = 1,
        ON = new(EV())(NN);
      if (!ON.isint() && eN) {
        var VN = Math.abs(NN);
        VN < 1 ? (tN = new(EV())(10).pow(Hu.getDigitCount(NN) - 1), ON = new(EV())(Math.floor(ON.div(tN).toNumber())).mul(tN)) : VN > 1 && (ON = new(EV())(Math.floor(NN)))
      } else 0 === NN ? ON = new(EV())(Math.floor((nN - 1) / 2)) : eN || (ON = new(EV())(Math.floor(NN)));
      var uN = Math.floor((nN - 1) / 2);
      return Vu(Ou((function(NN) {
        return ON.add(new(EV())(NN - uN).mul(tN)).toNumber()
      })), tu)(0, nN)
    }

    function Tu(NN, nN, eN, tN) {
      var ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      if (!Number.isFinite((nN - NN) / (eN - 1))) return {
        step: new(EV())(0),
        tickMin: new(EV())(0),
        tickMax: new(EV())(0)
      };
      var VN, uN = Bu(new(EV())(nN).sub(NN).div(eN - 1), tN, ON);
      VN = NN <= 0 && nN >= 0 ? new(EV())(0) : (VN = new(EV())(NN).add(nN).div(2)).sub(new(EV())(VN).mod(uN));
      var KN = Math.ceil(VN.sub(NN).div(uN).toNumber()),
        HN = Math.ceil(new(EV())(nN).sub(VN).div(uN).toNumber()),
        FN = KN + HN + 1;
      return FN > eN ? Tu(NN, nN, eN, tN, ON + 1) : (FN < eN && (HN = nN > 0 ? HN + (eN - FN) : HN, KN = nN > 0 ? KN : KN + (eN - FN)), {
        step: uN,
        tickMin: VN.sub(new(EV())(KN).mul(uN)),
        tickMax: VN.add(new(EV())(HN).mul(uN))
      })
    }
    var hu = Ku((function(NN) {
        var nN = fu(NN, 2),
          eN = nN[0],
          tN = nN[1],
          ON = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          VN = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          uN = Math.max(ON, 2),
          KN = fu(Lu([eN, tN]), 2),
          HN = KN[0],
          FN = KN[1];
        if (HN === -1 / 0 || FN === 1 / 0) {
          var fN = FN === 1 / 0 ? [HN].concat(Fu(tu(0, ON - 1).map((function() {
            return 1 / 0
          })))) : [].concat(Fu(tu(0, ON - 1).map((function() {
            return -1 / 0
          }))), [FN]);
          return eN > tN ? uu(fN) : fN
        }
        if (HN === FN) return ju(HN, ON, VN);
        var rN = Tu(HN, FN, uN, VN),
          dN = rN.step,
          LN = rN.tickMin,
          BN = rN.tickMax,
          jN = Hu.rangeStep(LN, BN.add(new(EV())(.1).mul(dN)), dN);
        return eN > tN ? uu(jN) : jN
      })),
      Ru = (Ku((function(NN) {
        var nN = fu(NN, 2),
          eN = nN[0],
          tN = nN[1],
          ON = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          VN = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          uN = Math.max(ON, 2),
          KN = fu(Lu([eN, tN]), 2),
          HN = KN[0],
          FN = KN[1];
        if (HN === -1 / 0 || FN === 1 / 0) return [eN, tN];
        if (HN === FN) return ju(HN, ON, VN);
        var fN = Bu(new(EV())(FN).sub(HN).div(uN - 1), VN, 0),
          rN = Vu(Ou((function(NN) {
            return new(EV())(HN).add(new(EV())(NN).mul(fN)).toNumber()
          })), tu)(0, uN).filter((function(NN) {
            return NN >= HN && NN <= FN
          }));
        return eN > tN ? uu(rN) : rN
      })), Ku((function(NN, nN) {
        var eN = fu(NN, 2),
          tN = eN[0],
          ON = eN[1],
          VN = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          uN = fu(Lu([tN, ON]), 2),
          KN = uN[0],
          HN = uN[1];
        if (KN === -1 / 0 || HN === 1 / 0) return [tN, ON];
        if (KN === HN) return [KN];
        var FN = Math.max(nN, 2),
          fN = Bu(new(EV())(HN).sub(KN).div(FN - 1), VN, 0),
          rN = [].concat(Fu(Hu.rangeStep(new(EV())(KN), new(EV())(HN).sub(new(EV())(.99).mul(fN)), fN)), [HN]);
        return tN > ON ? uu(rN) : rN
      }))),
      Xu = eN(8658),
      Yu = eN(7570),
      gu = eN(7837),
      Ju = eN(8665);

    function iu(NN) {
      return iu = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, iu(NN)
    }

    function wu(NN) {
      return function(NN) {
        if (Array.isArray(NN)) return Zu(NN)
      }(NN) || function(NN) {
        if ("undefined" !== typeof Symbol && null != NN[Symbol.iterator] || null != NN["@@iterator"]) return Array.from(NN)
      }(NN) || function(NN, nN) {
        if (!NN) return;
        if ("string" === typeof NN) return Zu(NN, nN);
        var eN = Object.prototype.toString.call(NN).slice(8, -1);
        "Object" === eN && NN.constructor && (eN = NN.constructor.name);
        if ("Map" === eN || "Set" === eN) return Array.from(NN);
        if ("Arguments" === eN || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(eN)) return Zu(NN, nN)
      }(NN) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Zu(NN, nN) {
      (null == nN || nN > NN.length) && (nN = NN.length);
      for (var eN = 0, tN = new Array(nN); eN < nN; eN++) tN[eN] = NN[eN];
      return tN
    }

    function bu(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function Gu(NN) {
      for (var nN = 1; nN < arguments.length; nN++) {
        var eN = null != arguments[nN] ? arguments[nN] : {};
        nN % 2 ? bu(Object(eN), !0).forEach((function(nN) {
          su(NN, nN, eN[nN])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : bu(Object(eN)).forEach((function(nN) {
          Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
        }))
      }
      return NN
    }

    function su(NN, nN, eN) {
      return (nN = function(NN) {
        var nN = function(NN, nN) {
          if ("object" != iu(NN) || !NN) return NN;
          var eN = NN[Symbol.toPrimitive];
          if (void 0 !== eN) {
            var tN = eN.call(NN, nN || "default");
            if ("object" != iu(tN)) return tN;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === nN ? String : Number)(NN)
        }(NN, "string");
        return "symbol" == iu(nN) ? nN : nN + ""
      }(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }

    function cu(NN, nN, eN) {
      return sV()(NN) || sV()(nN) ? eN : (0, Yu.y)(nN) ? DV()(NN, nN, eN) : oV()(nN) ? nN(NN) : eN
    }

    function ou(NN, nN, eN, tN) {
      var ON = vV()(NN, (function(NN) {
        return cu(NN, nN)
      }));
      if ("number" === eN) {
        var VN = ON.filter((function(NN) {
          return (0, Yu.C)(NN) || parseFloat(NN)
        }));
        return VN.length ? [bV()(VN), wV()(VN)] : [1 / 0, -1 / 0]
      }
      return (tN ? ON.filter((function(NN) {
        return !sV()(NN)
      })) : ON).map((function(NN) {
        return (0, Yu.y)(NN) || NN instanceof Date ? NN : ""
      }))
    }
    var yu = function(NN) {
        var nN, eN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          tN = arguments.length > 2 ? arguments[2] : void 0,
          ON = arguments.length > 3 ? arguments[3] : void 0,
          VN = -1,
          uN = null !== (nN = null === eN || void 0 === eN ? void 0 : eN.length) && void 0 !== nN ? nN : 0;
        if (uN <= 1) return 0;
        if (ON && "angleAxis" === ON.axisType && Math.abs(Math.abs(ON.range[1] - ON.range[0]) - 360) <= 1e-6)
          for (var KN = ON.range, HN = 0; HN < uN; HN++) {
            var FN = HN > 0 ? tN[HN - 1].coordinate : tN[uN - 1].coordinate,
              fN = tN[HN].coordinate,
              rN = HN >= uN - 1 ? tN[0].coordinate : tN[HN + 1].coordinate,
              dN = void 0;
            if ((0, Yu.I)(fN - FN) !== (0, Yu.I)(rN - fN)) {
              var LN = [];
              if ((0, Yu.I)(rN - fN) === (0, Yu.I)(KN[1] - KN[0])) {
                dN = rN;
                var BN = fN + KN[1] - KN[0];
                LN[0] = Math.min(BN, (BN + FN) / 2), LN[1] = Math.max(BN, (BN + FN) / 2)
              } else {
                dN = FN;
                var jN = rN + KN[1] - KN[0];
                LN[0] = Math.min(fN, (jN + fN) / 2), LN[1] = Math.max(fN, (jN + fN) / 2)
              }
              var TN = [Math.min(fN, (dN + fN) / 2), Math.max(fN, (dN + fN) / 2)];
              if (NN > TN[0] && NN <= TN[1] || NN >= LN[0] && NN <= LN[1]) {
                VN = tN[HN].index;
                break
              }
            } else {
              var hN = Math.min(FN, rN),
                RN = Math.max(FN, rN);
              if (NN > (hN + fN) / 2 && NN <= (RN + fN) / 2) {
                VN = tN[HN].index;
                break
              }
            }
          } else
            for (var XN = 0; XN < uN; XN++)
              if (0 === XN && NN <= (eN[XN].coordinate + eN[XN + 1].coordinate) / 2 || XN > 0 && XN < uN - 1 && NN > (eN[XN].coordinate + eN[XN - 1].coordinate) / 2 && NN <= (eN[XN].coordinate + eN[XN + 1].coordinate) / 2 || XN === uN - 1 && NN > (eN[XN].coordinate + eN[XN - 1].coordinate) / 2) {
                VN = eN[XN].index;
                break
              } return VN
      },
      Cu = function(NN) {
        var nN, eN, tN = NN.type.displayName,
          ON = null !== (nN = NN.type) && void 0 !== nN && nN.defaultProps ? Gu(Gu({}, NN.type.defaultProps), NN.props) : NN.props,
          VN = ON.stroke,
          uN = ON.fill;
        switch (tN) {
          case "Line":
            eN = VN;
            break;
          case "Area":
          case "Radar":
            eN = VN && "none" !== VN ? VN : uN;
            break;
          default:
            eN = uN
        }
        return eN
      },
      Mu = function(NN) {
        var nN = NN.barSize,
          eN = NN.totalSize,
          tN = NN.stackGroups,
          ON = void 0 === tN ? {} : tN;
        if (!ON) return {};
        for (var VN = {}, uN = Object.keys(ON), KN = 0, HN = uN.length; KN < HN; KN++)
          for (var FN = ON[uN[KN]].stackGroups, fN = Object.keys(FN), rN = 0, dN = fN.length; rN < dN; rN++) {
            var LN = FN[fN[rN]],
              BN = LN.items,
              jN = LN.cateAxisId,
              TN = BN.filter((function(NN) {
                return (0, gu.j)(NN.type).indexOf("Bar") >= 0
              }));
            if (TN && TN.length) {
              var hN = TN[0].type.defaultProps,
                RN = void 0 !== hN ? Gu(Gu({}, hN), TN[0].props) : TN[0].props,
                XN = RN.barSize,
                YN = RN[jN];
              VN[YN] || (VN[YN] = []);
              var gN = sV()(XN) ? nN : XN;
              VN[YN].push({
                item: TN[0],
                stackList: TN.slice(1),
                barSize: sV()(gN) ? void 0 : (0, Yu.m)(gN, eN, 0)
              })
            }
          }
        return VN
      },
      Du = function(NN) {
        var nN = NN.barGap,
          eN = NN.barCategoryGap,
          tN = NN.bandSize,
          ON = NN.sizeList,
          VN = void 0 === ON ? [] : ON,
          uN = NN.maxBarSize,
          KN = VN.length;
        if (KN < 1) return null;
        var HN, FN = (0, Yu.m)(nN, tN, 0, !0),
          fN = [];
        if (VN[0].barSize === +VN[0].barSize) {
          var rN = !1,
            dN = tN / KN,
            LN = VN.reduce((function(NN, nN) {
              return NN + nN.barSize || 0
            }), 0);
          (LN += (KN - 1) * FN) >= tN && (LN -= (KN - 1) * FN, FN = 0), LN >= tN && dN > 0 && (rN = !0, LN = KN * (dN *= .9));
          var BN = {
            offset: ((tN - LN) / 2 | 0) - FN,
            size: 0
          };
          HN = VN.reduce((function(NN, nN) {
            var eN = {
                item: nN.item,
                position: {
                  offset: BN.offset + BN.size + FN,
                  size: rN ? dN : nN.barSize
                }
              },
              tN = [].concat(wu(NN), [eN]);
            return BN = tN[tN.length - 1].position, nN.stackList && nN.stackList.length && nN.stackList.forEach((function(NN) {
              tN.push({
                item: NN,
                position: BN
              })
            })), tN
          }), fN)
        } else {
          var jN = (0, Yu.m)(eN, tN, 0, !0);
          tN - 2 * jN - (KN - 1) * FN <= 0 && (FN = 0);
          var TN = (tN - 2 * jN - (KN - 1) * FN) / KN;
          TN > 1 && (TN >>= 0);
          var hN = uN === +uN ? Math.min(TN, uN) : TN;
          HN = VN.reduce((function(NN, nN, eN) {
            var tN = [].concat(wu(NN), [{
              item: nN.item,
              position: {
                offset: jN + (TN + FN) * eN + (TN - hN) / 2,
                size: hN
              }
            }]);
            return nN.stackList && nN.stackList.length && nN.stackList.forEach((function(NN) {
              tN.push({
                item: NN,
                position: tN[tN.length - 1].position
              })
            })), tN
          }), fN)
        }
        return HN
      },
      pu = function(NN, nN, eN, tN) {
        var ON = eN.children,
          VN = eN.width,
          uN = eN.margin,
          KN = VN - (uN.left || 0) - (uN.right || 0),
          HN = (0, Ju.e)({
            children: ON,
            legendWidth: KN
          });
        if (HN) {
          var FN = tN || {},
            fN = FN.width,
            rN = FN.height,
            dN = HN.align,
            LN = HN.verticalAlign,
            BN = HN.layout;
          if (("vertical" === BN || "horizontal" === BN && "middle" === LN) && "center" !== dN && (0, Yu.C)(NN[dN])) return Gu(Gu({}, NN), {}, su({}, dN, NN[dN] + (fN || 0)));
          if (("horizontal" === BN || "vertical" === BN && "center" === dN) && "middle" !== LN && (0, Yu.C)(NN[LN])) return Gu(Gu({}, NN), {}, su({}, LN, NN[LN] + (rN || 0)))
        }
        return NN
      },
      vu = function(NN, nN, eN, tN, ON) {
        var VN = nN.props.children,
          uN = (0, gu.f)(VN, Xu.c).filter((function(NN) {
            return function(NN, nN, eN) {
              return !!sV()(nN) || ("horizontal" === NN ? "yAxis" === nN : "vertical" === NN || "x" === eN ? "xAxis" === nN : "y" !== eN || "yAxis" === nN)
            }(tN, ON, NN.props.direction)
          }));
        if (uN && uN.length) {
          var KN = uN.map((function(NN) {
            return NN.props.dataKey
          }));
          return NN.reduce((function(NN, nN) {
            var tN = cu(nN, eN);
            if (sV()(tN)) return NN;
            var ON = Array.isArray(tN) ? [bV()(tN), wV()(tN)] : [tN, tN],
              VN = KN.reduce((function(NN, eN) {
                var tN = cu(nN, eN, 0),
                  VN = ON[0] - Math.abs(Array.isArray(tN) ? tN[0] : tN),
                  uN = ON[1] + Math.abs(Array.isArray(tN) ? tN[1] : tN);
                return [Math.min(VN, NN[0]), Math.max(uN, NN[1])]
              }), [1 / 0, -1 / 0]);
            return [Math.min(VN[0], NN[0]), Math.max(VN[1], NN[1])]
          }), [1 / 0, -1 / 0])
        }
        return null
      },
      Iu = function(NN, nN, eN, tN, ON) {
        var VN = nN.map((function(nN) {
          return vu(NN, nN, eN, ON, tN)
        })).filter((function(NN) {
          return !sV()(NN)
        }));
        return VN && VN.length ? VN.reduce((function(NN, nN) {
          return [Math.min(NN[0], nN[0]), Math.max(NN[1], nN[1])]
        }), [1 / 0, -1 / 0]) : null
      },
      Su = function(NN, nN, eN, tN, ON) {
        var VN = nN.map((function(nN) {
          var VN = nN.props.dataKey;
          return "number" === eN && VN && vu(NN, nN, VN, tN) || ou(NN, VN, eN, ON)
        }));
        if ("number" === eN) return VN.reduce((function(NN, nN) {
          return [Math.min(NN[0], nN[0]), Math.max(NN[1], nN[1])]
        }), [1 / 0, -1 / 0]);
        var uN = {};
        return VN.reduce((function(NN, nN) {
          for (var eN = 0, tN = nN.length; eN < tN; eN++) uN[nN[eN]] || (uN[nN[eN]] = !0, NN.push(nN[eN]));
          return NN
        }), [])
      },
      ku = function(NN, nN) {
        return "horizontal" === NN && "xAxis" === nN || "vertical" === NN && "yAxis" === nN || "centric" === NN && "angleAxis" === nN || "radial" === NN && "radiusAxis" === nN
      },
      Uu = function(NN, nN, eN, tN) {
        if (tN) return NN.map((function(NN) {
          return NN.coordinate
        }));
        var ON, VN, uN = NN.map((function(NN) {
          return NN.coordinate === nN && (ON = !0), NN.coordinate === eN && (VN = !0), NN.coordinate
        }));
        return ON || uN.push(nN), VN || uN.push(eN), uN
      },
      Qu = function(NN, nN, eN) {
        if (!NN) return null;
        var tN = NN.scale,
          ON = NN.duplicateDomain,
          VN = NN.type,
          uN = NN.range,
          KN = "scaleBand" === NN.realScaleType ? tN.bandwidth() / 2 : 2,
          HN = (nN || eN) && "category" === VN && tN.bandwidth ? tN.bandwidth() / KN : 0;
        return HN = "angleAxis" === NN.axisType && (null === uN || void 0 === uN ? void 0 : uN.length) >= 2 ? 2 * (0, Yu.I)(uN[0] - uN[1]) * HN : HN, nN && (NN.ticks || NN.niceTicks) ? (NN.ticks || NN.niceTicks).map((function(NN) {
          var nN = ON ? ON.indexOf(NN) : NN;
          return {
            coordinate: tN(nN) + HN,
            value: NN,
            offset: HN
          }
        })).filter((function(NN) {
          return !SV()(NN.coordinate)
        })) : NN.isCategorical && NN.categoricalDomain ? NN.categoricalDomain.map((function(NN, nN) {
          return {
            coordinate: tN(NN) + HN,
            value: NN,
            index: nN,
            offset: HN
          }
        })) : tN.ticks && !eN ? tN.ticks(NN.tickCount).map((function(NN) {
          return {
            coordinate: tN(NN) + HN,
            value: NN,
            offset: HN
          }
        })) : tN.domain().map((function(NN, nN) {
          return {
            coordinate: tN(NN) + HN,
            value: ON ? ON[NN] : NN,
            index: nN,
            offset: HN
          }
        }))
      },
      lu = new WeakMap,
      xu = function(NN, nN) {
        if ("function" !== typeof nN) return NN;
        lu.has(NN) || lu.set(NN, new WeakMap);
        var eN = lu.get(NN);
        if (eN.has(nN)) return eN.get(nN);
        var tN = function() {
          NN.apply(void 0, arguments), nN.apply(void 0, arguments)
        };
        return eN.set(nN, tN), tN
      },
      au = function(NN, nN, eN) {
        var VN = NN.scale,
          uN = NN.type,
          KN = NN.layout,
          HN = NN.axisType;
        if ("auto" === VN) return "radial" === KN && "radiusAxis" === HN ? {
          scale: ON.d(),
          realScaleType: "band"
        } : "radial" === KN && "angleAxis" === HN ? {
          scale: zn(),
          realScaleType: "linear"
        } : "category" === uN && nN && (nN.indexOf("LineChart") >= 0 || nN.indexOf("AreaChart") >= 0 || nN.indexOf("ComposedChart") >= 0 && !eN) ? {
          scale: ON.h(),
          realScaleType: "point"
        } : "category" === uN ? {
          scale: ON.d(),
          realScaleType: "band"
        } : {
          scale: zn(),
          realScaleType: "linear"
        };
        if (CV()(VN)) {
          var FN = "scale".concat(UV()(VN));
          return {
            scale: (tN[FN] || ON.h)(),
            realScaleType: tN[FN] ? FN : "point"
          }
        }
        return oV()(VN) ? {
          scale: VN
        } : {
          scale: ON.h(),
          realScaleType: "point"
        }
      },
      Pu = 1e-4,
      Eu = function(NN) {
        var nN = NN.domain();
        if (nN && !(nN.length <= 2)) {
          var eN = nN.length,
            tN = NN.range(),
            ON = Math.min(tN[0], tN[1]) - Pu,
            VN = Math.max(tN[0], tN[1]) + Pu,
            uN = NN(nN[0]),
            KN = NN(nN[eN - 1]);
          (uN < ON || uN > VN || KN < ON || KN > VN) && NN.domain([nN[0], nN[eN - 1]])
        }
      },
      mu = function(NN, nN) {
        if (!NN) return null;
        for (var eN = 0, tN = NN.length; eN < tN; eN++)
          if (NN[eN].item === nN) return NN[eN].position;
        return null
      },
      Wu = function(NN, nN) {
        if (!nN || 2 !== nN.length || !(0, Yu.C)(nN[0]) || !(0, Yu.C)(nN[1])) return NN;
        var eN = Math.min(nN[0], nN[1]),
          tN = Math.max(nN[0], nN[1]),
          ON = [NN[0], NN[1]];
        return (!(0, Yu.C)(NN[0]) || NN[0] < eN) && (ON[0] = eN), (!(0, Yu.C)(NN[1]) || NN[1] > tN) && (ON[1] = tN), ON[0] > tN && (ON[0] = tN), ON[1] < eN && (ON[1] = eN), ON
      },
      zu = {
        sign: function(NN) {
          var nN = NN.length;
          if (!(nN <= 0))
            for (var eN = 0, tN = NN[0].length; eN < tN; ++eN)
              for (var ON = 0, VN = 0, uN = 0; uN < nN; ++uN) {
                var KN = SV()(NN[uN][eN][1]) ? NN[uN][eN][0] : NN[uN][eN][1];
                KN >= 0 ? (NN[uN][eN][0] = ON, NN[uN][eN][1] = ON + KN, ON = NN[uN][eN][1]) : (NN[uN][eN][0] = VN, NN[uN][eN][1] = VN + KN, VN = NN[uN][eN][1])
              }
        },
        expand: function(NN, nN) {
          if ((tN = NN.length) > 0) {
            for (var eN, tN, ON, VN = 0, uN = NN[0].length; VN < uN; ++VN) {
              for (ON = eN = 0; eN < tN; ++eN) ON += NN[eN][VN][1] || 0;
              if (ON)
                for (eN = 0; eN < tN; ++eN) NN[eN][VN][1] /= ON
            }
            hV(NN, nN)
          }
        },
        none: hV,
        silhouette: function(NN, nN) {
          if ((eN = NN.length) > 0) {
            for (var eN, tN = 0, ON = NN[nN[0]], VN = ON.length; tN < VN; ++tN) {
              for (var uN = 0, KN = 0; uN < eN; ++uN) KN += NN[uN][tN][1] || 0;
              ON[tN][1] += ON[tN][0] = -KN / 2
            }
            hV(NN, nN)
          }
        },
        wiggle: function(NN, nN) {
          if ((ON = NN.length) > 0 && (tN = (eN = NN[nN[0]]).length) > 0) {
            for (var eN, tN, ON, VN = 0, uN = 1; uN < tN; ++uN) {
              for (var KN = 0, HN = 0, FN = 0; KN < ON; ++KN) {
                for (var fN = NN[nN[KN]], rN = fN[uN][1] || 0, dN = (rN - (fN[uN - 1][1] || 0)) / 2, LN = 0; LN < KN; ++LN) {
                  var BN = NN[nN[LN]];
                  dN += (BN[uN][1] || 0) - (BN[uN - 1][1] || 0)
                }
                HN += rN, FN += dN * rN
              }
              eN[uN - 1][1] += eN[uN - 1][0] = VN, HN && (VN -= FN / HN)
            }
            eN[uN - 1][1] += eN[uN - 1][0] = VN, hV(NN, nN)
          }
        },
        positive: function(NN) {
          var nN = NN.length;
          if (!(nN <= 0))
            for (var eN = 0, tN = NN[0].length; eN < tN; ++eN)
              for (var ON = 0, VN = 0; VN < nN; ++VN) {
                var uN = SV()(NN[VN][eN][1]) ? NN[VN][eN][0] : NN[VN][eN][1];
                uN >= 0 ? (NN[VN][eN][0] = ON, NN[VN][eN][1] = ON + uN, ON = NN[VN][eN][1]) : (NN[VN][eN][0] = 0, NN[VN][eN][1] = 0)
              }
        }
      },
      qu = function(NN, nN, eN) {
        var tN = nN.map((function(NN) {
            return NN.props.dataKey
          })),
          ON = zu[eN],
          VN = function() {
            var NN = (0, XV.c)([]),
              nN = YV,
              eN = hV,
              tN = gV;

            function ON(ON) {
              var VN, uN, KN = Array.from(NN.apply(this, arguments), JV),
                HN = KN.length,
                FN = -1;
              for (const NN of ON)
                for (VN = 0, ++FN; VN < HN; ++VN)(KN[VN][FN] = [0, +tN(NN, KN[VN].key, FN, ON)]).data = NN;
              for (VN = 0, uN = (0, RV.b)(nN(KN)); VN < HN; ++VN) KN[uN[VN]].index = VN;
              return eN(KN, uN), KN
            }
            return ON.keys = function(nN) {
              return arguments.length ? (NN = "function" === typeof nN ? nN : (0, XV.c)(Array.from(nN)), ON) : NN
            }, ON.value = function(NN) {
              return arguments.length ? (tN = "function" === typeof NN ? NN : (0, XV.c)(+NN), ON) : tN
            }, ON.order = function(NN) {
              return arguments.length ? (nN = null == NN ? YV : "function" === typeof NN ? NN : (0, XV.c)(Array.from(NN)), ON) : nN
            }, ON.offset = function(NN) {
              return arguments.length ? (eN = null == NN ? hV : NN, ON) : eN
            }, ON
          }().keys(tN).value((function(NN, nN) {
            return +cu(NN, nN, 0)
          })).order(YV).offset(ON);
        return VN(NN)
      },
      Au = function(NN, nN, eN, tN, ON, VN) {
        if (!NN) return null;
        var uN = (VN ? nN.reverse() : nN).reduce((function(NN, nN) {
          var ON, VN = null !== (ON = nN.type) && void 0 !== ON && ON.defaultProps ? Gu(Gu({}, nN.type.defaultProps), nN.props) : nN.props,
            uN = VN.stackId;
          if (VN.hide) return NN;
          var KN = VN[eN],
            HN = NN[KN] || {
              hasStack: !1,
              stackGroups: {}
            };
          if ((0, Yu.y)(uN)) {
            var FN = HN.stackGroups[uN] || {
              numericAxisId: eN,
              cateAxisId: tN,
              items: []
            };
            FN.items.push(nN), HN.hasStack = !0, HN.stackGroups[uN] = FN
          } else HN.stackGroups[(0, Yu.K)("_stackId_")] = {
            numericAxisId: eN,
            cateAxisId: tN,
            items: [nN]
          };
          return Gu(Gu({}, NN), {}, su({}, KN, HN))
        }), {});
        return Object.keys(uN).reduce((function(nN, VN) {
          var KN = uN[VN];
          if (KN.hasStack) {
            KN.stackGroups = Object.keys(KN.stackGroups).reduce((function(nN, VN) {
              var uN = KN.stackGroups[VN];
              return Gu(Gu({}, nN), {}, su({}, VN, {
                numericAxisId: eN,
                cateAxisId: tN,
                items: uN.items,
                stackedData: qu(NN, uN.items, ON)
              }))
            }), {})
          }
          return Gu(Gu({}, nN), {}, su({}, VN, KN))
        }), {})
      },
      NK = function(NN, nN) {
        var eN = nN.realScaleType,
          tN = nN.type,
          ON = nN.tickCount,
          VN = nN.originalDomain,
          uN = nN.allowDecimals,
          KN = eN || nN.scale;
        if ("auto" !== KN && "linear" !== KN) return null;
        if (ON && "number" === tN && VN && ("auto" === VN[0] || "auto" === VN[1])) {
          var HN = NN.domain();
          if (!HN.length) return null;
          var FN = hu(HN, ON, uN);
          return NN.domain([bV()(FN), wV()(FN)]), {
            niceTicks: FN
          }
        }
        if (ON && "number" === tN) {
          var fN = NN.domain();
          return {
            niceTicks: Ru(fN, ON, uN)
          }
        }
        return null
      };

    function nK(NN) {
      var nN = NN.axis,
        eN = NN.ticks,
        tN = NN.bandSize,
        ON = NN.entry,
        VN = NN.index,
        uN = NN.dataKey;
      if ("category" === nN.type) {
        if (!nN.allowDuplicatedCategory && nN.dataKey && !sV()(ON[nN.dataKey])) {
          var KN = (0, Yu.f)(eN, "value", ON[nN.dataKey]);
          if (KN) return KN.coordinate + tN / 2
        }
        return eN[VN] ? eN[VN].coordinate + tN / 2 : null
      }
      var HN = cu(ON, sV()(uN) ? nN.dataKey : uN);
      return sV()(HN) ? null : nN.scale(HN)
    }
    var eK = function(NN) {
        var nN = NN.axis,
          eN = NN.ticks,
          tN = NN.offset,
          ON = NN.bandSize,
          VN = NN.entry,
          uN = NN.index;
        if ("category" === nN.type) return eN[uN] ? eN[uN].coordinate + tN : null;
        var KN = cu(VN, nN.dataKey, nN.domain[uN]);
        return sV()(KN) ? null : nN.scale(KN) - ON / 2 + tN
      },
      tK = function(NN) {
        var nN = NN.numericAxis,
          eN = nN.scale.domain();
        if ("number" === nN.type) {
          var tN = Math.min(eN[0], eN[1]),
            ON = Math.max(eN[0], eN[1]);
          return tN <= 0 && ON >= 0 ? 0 : ON < 0 ? ON : tN
        }
        return eN[0]
      },
      OK = function(NN, nN) {
        var eN, tN = (null !== (eN = NN.type) && void 0 !== eN && eN.defaultProps ? Gu(Gu({}, NN.type.defaultProps), NN.props) : NN.props).stackId;
        if ((0, Yu.y)(tN)) {
          var ON = nN[tN];
          if (ON) {
            var VN = ON.items.indexOf(NN);
            return VN >= 0 ? ON.stackedData[VN] : null
          }
        }
        return null
      },
      VK = function(NN, nN, eN) {
        return Object.keys(NN).reduce((function(tN, ON) {
          var VN = NN[ON].stackedData.reduce((function(NN, tN) {
            var ON = tN.slice(nN, eN + 1).reduce((function(NN, nN) {
              return [bV()(nN.concat([NN[0]]).filter(Yu.C)), wV()(nN.concat([NN[1]]).filter(Yu.C))]
            }), [1 / 0, -1 / 0]);
            return [Math.min(NN[0], ON[0]), Math.max(NN[1], ON[1])]
          }), [1 / 0, -1 / 0]);
          return [Math.min(VN[0], tN[0]), Math.max(VN[1], tN[1])]
        }), [1 / 0, -1 / 0]).map((function(NN) {
          return NN === 1 / 0 || NN === -1 / 0 ? 0 : NN
        }))
      },
      uK = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      KK = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      HK = function(NN, nN, eN) {
        if (oV()(NN)) return NN(nN, eN);
        if (!Array.isArray(NN)) return nN;
        var tN = [];
        if ((0, Yu.C)(NN[0])) tN[0] = eN ? NN[0] : Math.min(NN[0], nN[0]);
        else if (uK.test(NN[0])) {
          var ON = +uK.exec(NN[0])[1];
          tN[0] = nN[0] - ON
        } else oV()(NN[0]) ? tN[0] = NN[0](nN[0]) : tN[0] = nN[0];
        if ((0, Yu.C)(NN[1])) tN[1] = eN ? NN[1] : Math.max(NN[1], nN[1]);
        else if (KK.test(NN[1])) {
          var VN = +KK.exec(NN[1])[1];
          tN[1] = nN[1] + VN
        } else oV()(NN[1]) ? tN[1] = NN[1](nN[1]) : tN[1] = nN[1];
        return tN
      },
      FK = function(NN, nN, eN) {
        if (NN && NN.scale && NN.scale.bandwidth) {
          var tN = NN.scale.bandwidth();
          if (!eN || tN > 0) return tN
        }
        if (NN && nN && nN.length >= 2) {
          for (var ON = aV()(nN, (function(NN) {
              return NN.coordinate
            })), VN = 1 / 0, uN = 1, KN = ON.length; uN < KN; uN++) {
            var HN = ON[uN],
              FN = ON[uN - 1];
            VN = Math.min((HN.coordinate || 0) - (FN.coordinate || 0), VN)
          }
          return VN === 1 / 0 ? 0 : VN
        }
        return eN ? void 0 : 0
      },
      fK = function(NN, nN, eN) {
        return NN && NN.length ? lV()(NN, DV()(eN, "type.defaultProps.domain")) ? nN : NN : nN
      },
      rK = function(NN, nN) {
        var eN = NN.type.defaultProps ? Gu(Gu({}, NN.type.defaultProps), NN.props) : NN.props,
          tN = eN.dataKey,
          ON = eN.name,
          VN = eN.unit,
          uN = eN.formatter,
          KN = eN.tooltipType,
          HN = eN.chartType,
          FN = eN.hide;
        return Gu(Gu({}, (0, gu.b)(NN, !1)), {}, {
          dataKey: tN,
          unit: VN,
          formatter: uN,
          name: ON || tN,
          color: Cu(NN),
          value: cu(nN, tN),
          type: KN,
          payload: nN,
          chartType: HN,
          hide: FN
        })
      }
  },
  8587: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => dN,
      h: () => rN
    });
    var tN = eN(8427);

    function ON(NN) {
      return ON = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, ON(NN)
    }

    function VN(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function uN(NN) {
      for (var nN = 1; nN < arguments.length; nN++) {
        var eN = null != arguments[nN] ? arguments[nN] : {};
        nN % 2 ? VN(Object(eN), !0).forEach((function(nN) {
          KN(NN, nN, eN[nN])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : VN(Object(eN)).forEach((function(nN) {
          Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
        }))
      }
      return NN
    }

    function KN(NN, nN, eN) {
      return (nN = function(NN) {
        var nN = function(NN, nN) {
          if ("object" != ON(NN) || !NN) return NN;
          var eN = NN[Symbol.toPrimitive];
          if (void 0 !== eN) {
            var tN = eN.call(NN, nN || "default");
            if ("object" != ON(tN)) return tN;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === nN ? String : Number)(NN)
        }(NN, "string");
        return "symbol" == ON(nN) ? nN : nN + ""
      }(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }
    var HN = {
        widthCache: {},
        cacheCount: 0
      },
      FN = {
        position: "absolute",
        top: "-20000px",
        left: 0,
        padding: 0,
        margin: 0,
        border: "none",
        whiteSpace: "pre"
      },
      fN = "recharts_measurement_span";
    var rN = function(NN) {
        var nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (void 0 === NN || null === NN || tN.b.isSsr) return {
          width: 0,
          height: 0
        };
        var eN = function(NN) {
            var nN = uN({}, NN);
            return Object.keys(nN).forEach((function(NN) {
              nN[NN] || delete nN[NN]
            })), nN
          }(nN),
          ON = JSON.stringify({
            text: NN,
            copyStyle: eN
          });
        if (HN.widthCache[ON]) return HN.widthCache[ON];
        try {
          var VN = document.getElementById(fN);
          VN || ((VN = document.createElement("span")).setAttribute("id", fN), VN.setAttribute("aria-hidden", "true"), document.body.appendChild(VN));
          var KN = uN(uN({}, FN), eN);
          Object.assign(VN.style, KN), VN.textContent = "".concat(NN);
          var rN = VN.getBoundingClientRect(),
            dN = {
              width: rN.width,
              height: rN.height
            };
          return HN.widthCache[ON] = dN, ++HN.cacheCount > 2e3 && (HN.cacheCount = 0, HN.widthCache = {}), dN
        } catch (LN) {
          return {
            width: 0,
            height: 0
          }
        }
      },
      dN = function(NN) {
        return {
          top: NN.top + window.scrollY - document.documentElement.clientTop,
          left: NN.left + window.scrollX - document.documentElement.clientLeft
        }
      }
  },
  7570: (NN, nN, eN) => {
    eN.d(nN, {
      C: () => jN,
      F: () => BN,
      I: () => LN,
      K: () => XN,
      d: () => bN,
      f: () => wN,
      h: () => gN,
      i: () => ZN,
      m: () => YN,
      q: () => JN,
      r: () => iN,
      u: () => TN,
      y: () => hN
    });
    var tN = eN(7579),
      ON = eN.n(tN),
      VN = eN(7589),
      uN = eN.n(VN),
      KN = eN(7597),
      HN = eN.n(KN),
      FN = eN(7593),
      fN = eN.n(FN),
      rN = eN(7820),
      dN = eN.n(rN),
      LN = function(NN) {
        return 0 === NN ? 0 : NN > 0 ? 1 : -1
      },
      BN = function(NN) {
        return ON()(NN) && NN.indexOf("%") === NN.length - 1
      },
      jN = function(NN) {
        return fN()(NN) && !uN()(NN)
      },
      TN = function(NN) {
        return dN()(NN)
      },
      hN = function(NN) {
        return jN(NN) || ON()(NN)
      },
      RN = 0,
      XN = function(NN) {
        var nN = ++RN;
        return "".concat(NN || "").concat(nN)
      },
      YN = function(NN, nN) {
        var eN, tN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          VN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!jN(NN) && !ON()(NN)) return tN;
        if (BN(NN)) {
          var KN = NN.indexOf("%");
          eN = nN * parseFloat(NN.slice(0, KN)) / 100
        } else eN = +NN;
        return uN()(eN) && (eN = tN), VN && eN > nN && (eN = nN), eN
      },
      gN = function(NN) {
        if (!NN) return null;
        var nN = Object.keys(NN);
        return nN && nN.length ? NN[nN[0]] : null
      },
      JN = function(NN) {
        if (!Array.isArray(NN)) return !1;
        for (var nN = NN.length, eN = {}, tN = 0; tN < nN; tN++) {
          if (eN[NN[tN]]) return !0;
          eN[NN[tN]] = !0
        }
        return !1
      },
      iN = function(NN, nN) {
        return jN(NN) && jN(nN) ? function(eN) {
          return NN + eN * (nN - NN)
        } : function() {
          return nN
        }
      };

    function wN(NN, nN, eN) {
      return NN && NN.length ? NN.find((function(NN) {
        return NN && ("function" === typeof nN ? nN(NN) : HN()(NN, nN)) === eN
      })) : null
    }
    var ZN = function(NN) {
        if (!NN || !NN.length) return null;
        for (var nN = NN.length, eN = 0, tN = 0, ON = 0, VN = 0, uN = 1 / 0, KN = -1 / 0, HN = 0, FN = 0, fN = 0; fN < nN; fN++) eN += HN = NN[fN].cx || 0, tN += FN = NN[fN].cy || 0, ON += HN * FN, VN += HN * HN, uN = Math.min(uN, HN), KN = Math.max(KN, HN);
        var rN = nN * VN !== eN * eN ? (nN * ON - eN * tN) / (nN * VN - eN * eN) : 0;
        return {
          xmin: uN,
          xmax: KN,
          a: rN,
          b: (tN - rN * eN) / nN
        }
      },
      bN = function(NN, nN) {
        return jN(NN) && jN(nN) ? NN - nN : ON()(NN) && ON()(nN) ? NN.localeCompare(nN) : NN instanceof Date && nN instanceof Date ? NN.getTime() - nN.getTime() : String(NN).localeCompare(String(nN))
      }
  },
  8427: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => tN
    });
    var tN = {
      isSsr: !("undefined" !== typeof window && window.document && window.document.createElement && window.setTimeout),
      get: function(NN) {
        return tN[NN]
      },
      set: function(NN, nN) {
        if ("string" === typeof NN) tN[NN] = nN;
        else {
          var eN = Object.keys(NN);
          eN && eN.length && eN.forEach((function(nN) {
            tN[nN] = NN[nN]
          }))
        }
      }
    }
  },
  8683: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => tN
    });
    var tN = function(NN, nN) {
      var eN = NN.alwaysShow,
        tN = NN.ifOverflow;
      return eN && (tN = "extendDomain"), tN === nN
    }
  },
  7828: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => tN
    });
    var tN = function(NN, nN) {
      for (var eN = arguments.length, tN = new Array(eN > 2 ? eN - 2 : 0), ON = 2; ON < eN; ON++) tN[ON - 2] = arguments[ON]
    }
  },
  8678: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => KN,
      f: () => dN,
      j: () => FN
    });
    eN(7820), eN(77), eN(7671);

    function tN(NN) {
      return tN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, tN(NN)
    }

    function ON(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function VN(NN) {
      for (var nN = 1; nN < arguments.length; nN++) {
        var eN = null != arguments[nN] ? arguments[nN] : {};
        nN % 2 ? ON(Object(eN), !0).forEach((function(nN) {
          uN(NN, nN, eN[nN])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : ON(Object(eN)).forEach((function(nN) {
          Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
        }))
      }
      return NN
    }

    function uN(NN, nN, eN) {
      return (nN = function(NN) {
        var nN = function(NN, nN) {
          if ("object" != tN(NN) || !NN) return NN;
          var eN = NN[Symbol.toPrimitive];
          if (void 0 !== eN) {
            var ON = eN.call(NN, nN || "default");
            if ("object" != tN(ON)) return ON;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === nN ? String : Number)(NN)
        }(NN, "string");
        return "symbol" == tN(nN) ? nN : nN + ""
      }(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }
    var KN = Math.PI / 180,
      HN = function(NN) {
        return 180 * NN / Math.PI
      },
      FN = function(NN, nN, eN, tN) {
        return {
          x: NN + Math.cos(-KN * tN) * eN,
          y: nN + Math.sin(-KN * tN) * eN
        }
      },
      fN = function(NN, nN) {
        var eN = NN.x,
          tN = NN.y,
          ON = nN.cx,
          VN = nN.cy,
          uN = function(NN, nN) {
            var eN = NN.x,
              tN = NN.y,
              ON = nN.x,
              VN = nN.y;
            return Math.sqrt(Math.pow(eN - ON, 2) + Math.pow(tN - VN, 2))
          }({
            x: eN,
            y: tN
          }, {
            x: ON,
            y: VN
          });
        if (uN <= 0) return {
          radius: uN
        };
        var KN = (eN - ON) / uN,
          FN = Math.acos(KN);
        return tN > VN && (FN = 2 * Math.PI - FN), {
          radius: uN,
          angle: HN(FN),
          angleInRadian: FN
        }
      },
      rN = function(NN, nN) {
        var eN = nN.startAngle,
          tN = nN.endAngle,
          ON = Math.floor(eN / 360),
          VN = Math.floor(tN / 360);
        return NN + 360 * Math.min(ON, VN)
      },
      dN = function(NN, nN) {
        var eN = NN.x,
          tN = NN.y,
          ON = fN({
            x: eN,
            y: tN
          }, nN),
          uN = ON.radius,
          KN = ON.angle,
          HN = nN.innerRadius,
          FN = nN.outerRadius;
        if (uN < HN || uN > FN) return !1;
        if (0 === uN) return !0;
        var dN, LN = function(NN) {
            var nN = NN.startAngle,
              eN = NN.endAngle,
              tN = Math.floor(nN / 360),
              ON = Math.floor(eN / 360),
              VN = Math.min(tN, ON);
            return {
              startAngle: nN - 360 * VN,
              endAngle: eN - 360 * VN
            }
          }(nN),
          BN = LN.startAngle,
          jN = LN.endAngle,
          TN = KN;
        if (BN <= jN) {
          for (; TN > jN;) TN -= 360;
          for (; TN < BN;) TN += 360;
          dN = TN >= BN && TN <= jN
        } else {
          for (; TN > BN;) TN -= 360;
          for (; TN < jN;) TN += 360;
          dN = TN >= jN && TN <= BN
        }
        return dN ? VN(VN({}, nN), {}, {
          radius: uN,
          angle: rN(TN, nN)
        }) : null
      }
  },
  7837: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => MN,
      f: () => GN,
      i: () => sN,
      j: () => iN,
      l: () => IN,
      m: () => CN,
      o: () => DN,
      q: () => SN,
      r: () => vN,
      s: () => cN
    });
    var tN = eN(7597),
      ON = eN.n(tN),
      VN = eN(7820),
      uN = eN.n(VN),
      KN = eN(7579),
      HN = eN.n(KN),
      FN = eN(7671),
      fN = eN.n(FN),
      rN = eN(7508),
      dN = eN.n(rN),
      LN = eN(77),
      BN = eN(7843),
      jN = eN(7570),
      TN = eN(7851),
      hN = eN(7853),
      RN = ["children"],
      XN = ["children"];

    function YN(NN, nN) {
      if (null == NN) return {};
      var eN, tN, ON = function(NN, nN) {
        if (null == NN) return {};
        var eN = {};
        for (var tN in NN)
          if (Object.prototype.hasOwnProperty.call(NN, tN)) {
            if (nN.indexOf(tN) >= 0) continue;
            eN[tN] = NN[tN]
          } return eN
      }(NN, nN);
      if (Object.getOwnPropertySymbols) {
        var VN = Object.getOwnPropertySymbols(NN);
        for (tN = 0; tN < VN.length; tN++) eN = VN[tN], nN.indexOf(eN) >= 0 || Object.prototype.propertyIsEnumerable.call(NN, eN) && (ON[eN] = NN[eN])
      }
      return ON
    }

    function gN(NN) {
      return gN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, gN(NN)
    }
    var JN = {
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
      iN = function(NN) {
        return "string" === typeof NN ? NN : NN ? NN.displayName || NN.name || "Component" : ""
      },
      wN = null,
      ZN = null,
      bN = function NN(nN) {
        if (nN === wN && Array.isArray(ZN)) return ZN;
        var eN = [];
        return LN.Children.forEach(nN, (function(nN) {
          uN()(nN) || ((0, BN.isFragment)(nN) ? eN = eN.concat(NN(nN.props.children)) : eN.push(nN))
        })), ZN = eN, wN = nN, eN
      };

    function GN(NN, nN) {
      var eN = [],
        tN = [];
      return tN = Array.isArray(nN) ? nN.map((function(NN) {
        return iN(NN)
      })) : [iN(nN)], bN(NN).forEach((function(NN) {
        var nN = ON()(NN, "type.displayName") || ON()(NN, "type.name"); - 1 !== tN.indexOf(nN) && eN.push(NN)
      })), eN
    }

    function sN(NN, nN) {
      var eN = GN(NN, nN);
      return eN && eN[0]
    }
    var cN = function(NN) {
        if (!NN || !NN.props) return !1;
        var nN = NN.props,
          eN = nN.width,
          tN = nN.height;
        return !(!(0, jN.C)(eN) || eN <= 0 || !(0, jN.C)(tN) || tN <= 0)
      },
      oN = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "filter", "font", "font-face", "font-face-format", "font-face-name", "font-face-url", "foreignObject", "g", "glyph", "glyphRef", "hkern", "image", "line", "lineGradient", "marker", "mask", "metadata", "missing-glyph", "mpath", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "script", "set", "stop", "style", "svg", "switch", "symbol", "text", "textPath", "title", "tref", "tspan", "use", "view", "vkern"],
      yN = function(NN) {
        return NN && NN.type && HN()(NN.type) && oN.indexOf(NN.type) >= 0
      },
      CN = function(NN) {
        return NN && "object" === gN(NN) && "clipDot" in NN
      },
      MN = function(NN, nN, eN) {
        if (!NN || "function" === typeof NN || "boolean" === typeof NN) return null;
        var tN = NN;
        if ((0, LN.isValidElement)(NN) && (tN = NN.props), !dN()(tN)) return null;
        var ON = {};
        return Object.keys(tN).forEach((function(NN) {
          var VN;
          (function(NN, nN, eN, tN) {
            var ON, VN = null !== (ON = null === hN.d || void 0 === hN.d ? void 0 : hN.d[tN]) && void 0 !== ON ? ON : [];
            return nN.startsWith("data-") || !fN()(NN) && (tN && VN.includes(nN) || hN.g.includes(nN)) || eN && hN.b.includes(nN)
          })(null === (VN = tN) || void 0 === VN ? void 0 : VN[NN], NN, nN, eN) && (ON[NN] = tN[NN])
        })), ON
      },
      DN = function NN(nN, eN) {
        if (nN === eN) return !0;
        var tN = LN.Children.count(nN);
        if (tN !== LN.Children.count(eN)) return !1;
        if (0 === tN) return !0;
        if (1 === tN) return pN(Array.isArray(nN) ? nN[0] : nN, Array.isArray(eN) ? eN[0] : eN);
        for (var ON = 0; ON < tN; ON++) {
          var VN = nN[ON],
            uN = eN[ON];
          if (Array.isArray(VN) || Array.isArray(uN)) {
            if (!NN(VN, uN)) return !1
          } else if (!pN(VN, uN)) return !1
        }
        return !0
      },
      pN = function(NN, nN) {
        if (uN()(NN) && uN()(nN)) return !0;
        if (!uN()(NN) && !uN()(nN)) {
          var eN = NN.props || {},
            tN = eN.children,
            ON = YN(eN, RN),
            VN = nN.props || {},
            KN = VN.children,
            HN = YN(VN, XN);
          return tN && KN ? (0, TN.c)(ON, HN) && DN(tN, KN) : !tN && !KN && (0, TN.c)(ON, HN)
        }
        return !1
      },
      vN = function(NN, nN) {
        var eN = [],
          tN = {};
        return bN(NN).forEach((function(NN, ON) {
          if (yN(NN)) eN.push(NN);
          else if (NN) {
            var VN = iN(NN.type),
              uN = nN[VN] || {},
              KN = uN.handler,
              HN = uN.once;
            if (KN && (!HN || !tN[VN])) {
              var FN = KN(NN, VN, ON);
              eN.push(FN), tN[VN] = !0
            }
          }
        })), eN
      },
      IN = function(NN) {
        var nN = NN && NN.type;
        return nN && JN[nN] ? JN[nN] : null
      },
      SN = function(NN, nN) {
        return bN(nN).indexOf(NN)
      }
  },
  7851: (NN, nN, eN) => {
    function tN(NN, nN) {
      for (var eN in NN)
        if ({}.hasOwnProperty.call(NN, eN) && (!{}.hasOwnProperty.call(nN, eN) || NN[eN] !== nN[eN])) return !1;
      for (var tN in nN)
        if ({}.hasOwnProperty.call(nN, tN) && !{}.hasOwnProperty.call(NN, tN)) return !1;
      return !0
    }
    eN.d(nN, {
      c: () => tN
    })
  },
  8665: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => fN
    });
    var tN = eN(8478),
      ON = eN(8590),
      VN = eN(7837);

    function uN(NN) {
      return uN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, uN(NN)
    }

    function KN(NN, nN) {
      var eN = Object.keys(NN);
      if (Object.getOwnPropertySymbols) {
        var tN = Object.getOwnPropertySymbols(NN);
        nN && (tN = tN.filter((function(nN) {
          return Object.getOwnPropertyDescriptor(NN, nN).enumerable
        }))), eN.push.apply(eN, tN)
      }
      return eN
    }

    function HN(NN) {
      for (var nN = 1; nN < arguments.length; nN++) {
        var eN = null != arguments[nN] ? arguments[nN] : {};
        nN % 2 ? KN(Object(eN), !0).forEach((function(nN) {
          FN(NN, nN, eN[nN])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(NN, Object.getOwnPropertyDescriptors(eN)) : KN(Object(eN)).forEach((function(nN) {
          Object.defineProperty(NN, nN, Object.getOwnPropertyDescriptor(eN, nN))
        }))
      }
      return NN
    }

    function FN(NN, nN, eN) {
      return (nN = function(NN) {
        var nN = function(NN, nN) {
          if ("object" != uN(NN) || !NN) return NN;
          var eN = NN[Symbol.toPrimitive];
          if (void 0 !== eN) {
            var tN = eN.call(NN, nN || "default");
            if ("object" != uN(tN)) return tN;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === nN ? String : Number)(NN)
        }(NN, "string");
        return "symbol" == uN(nN) ? nN : nN + ""
      }(nN)) in NN ? Object.defineProperty(NN, nN, {
        value: eN,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : NN[nN] = eN, NN
    }
    var fN = function(NN) {
      var nN = NN.children,
        eN = NN.formattedGraphicalItems,
        uN = NN.legendWidth,
        KN = NN.legendContent,
        FN = (0, VN.i)(nN, tN.b);
      if (!FN) return null;
      var fN, rN = tN.b.defaultProps,
        dN = void 0 !== rN ? HN(HN({}, rN), FN.props) : {};
      return fN = FN.props && FN.props.payload ? FN.props && FN.props.payload : "children" === KN ? (eN || []).reduce((function(NN, nN) {
        var eN = nN.item,
          tN = nN.props,
          ON = tN.sectors || tN.data || [];
        return NN.concat(ON.map((function(NN) {
          return {
            type: FN.props.iconType || eN.props.legendType,
            value: NN.name,
            color: NN.fill,
            payload: NN
          }
        })))
      }), []) : (eN || []).map((function(NN) {
        var nN = NN.item,
          eN = nN.type.defaultProps,
          tN = void 0 !== eN ? HN(HN({}, eN), nN.props) : {},
          VN = tN.dataKey,
          uN = tN.name,
          KN = tN.legendType;
        return {
          inactive: tN.hide,
          dataKey: VN,
          type: dN.iconType || KN || "square",
          color: (0, ON.L)(nN),
          value: uN || VN,
          payload: tN
        }
      })), HN(HN(HN({}, dN), tN.b.getWithHeight(FN, uN)), {}, {
        payload: fN,
        item: FN
      })
    }
  },
  8435: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => KN
    });
    var tN = eN(8440),
      ON = eN.n(tN),
      VN = eN(7671),
      uN = eN.n(VN);

    function KN(NN, nN, eN) {
      return !0 === nN ? ON()(NN, eN) : uN()(nN) ? ON()(NN, nN) : NN
    }
  },
  7853: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => fN,
      d: () => FN,
      g: () => KN,
      k: () => rN,
      n: () => dN
    });
    var tN = eN(77),
      ON = eN(7508),
      VN = eN.n(ON);

    function uN(NN) {
      return uN = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(NN) {
        return typeof NN
      } : function(NN) {
        return NN && "function" == typeof Symbol && NN.constructor === Symbol && NN !== Symbol.prototype ? "symbol" : typeof NN
      }, uN(NN)
    }
    var KN = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "aria-flowto", "aria-haspopup", "aria-hidden", "aria-invalid", "aria-keyshortcuts", "aria-label", "aria-labelledby", "aria-level", "aria-live", "aria-modal", "aria-multiline", "aria-multiselectable", "aria-orientation", "aria-owns", "aria-placeholder", "aria-posinset", "aria-pressed", "aria-readonly", "aria-relevant", "aria-required", "aria-roledescription", "aria-rowcount", "aria-rowindex", "aria-rowspan", "aria-selected", "aria-setsize", "aria-sort", "aria-valuemax", "aria-valuemin", "aria-valuenow", "aria-valuetext", "className", "color", "height", "id", "lang", "max", "media", "method", "min", "name", "style", "target", "width", "role", "tabIndex", "accentHeight", "accumulate", "additive", "alignmentBaseline", "allowReorder", "alphabetic", "amplitude", "arabicForm", "ascent", "attributeName", "attributeType", "autoReverse", "azimuth", "baseFrequency", "baselineShift", "baseProfile", "bbox", "cr", "bias", "by", "calcMode", "capHeight", "clip", "clipPath", "clipPathUnits", "clipRule", "colorInterpolation", "colorInterpolationFilters", "colorProfile", "colorRendering", "contentScriptType", "contentStyleType", "cursor", "cx", "cy", "d", "decelerate", "descent", "diffuseConstant", "direction", "display", "divisor", "dominantBaseline", "dur", "dx", "dy", "edgeMode", "elevation", "enableBackground", "end", "exponent", "externalResourcesRequired", "fill", "fillOpacity", "fillRule", "filter", "filterRes", "filterUnits", "floodColor", "floodOpacity", "focusable", "fontFamily", "fontSize", "fontSizeAdjust", "fontStretch", "fontStyle", "fontVariant", "fontWeight", "format", "from", "fx", "fy", "g1", "g2", "glyphName", "glyphOrientationHorizontal", "glyphOrientationVertical", "glyphRef", "gradientTransform", "gradientUnits", "hanging", "horizAdvX", "horizOriginX", "href", "ideographic", "imageRendering", "in2", "in", "intercept", "k1", "k2", "k3", "k4", "k", "kernelMatrix", "kernelUnitLength", "kerning", "keyPoints", "keySplines", "keyTimes", "lengthAdjust", "letterSpacing", "lightingColor", "limitingConeAngle", "local", "markerEnd", "markerHeight", "markerMid", "markerStart", "markerUnits", "markerWidth", "mask", "maskContentUnits", "maskUnits", "mathematical", "mode", "numOctaves", "offset", "opacity", "operator", "order", "orient", "orientation", "origin", "overflow", "overlinePosition", "overlineThickness", "paintOrder", "panose1", "pathLength", "patternContentUnits", "patternTransform", "patternUnits", "pointerEvents", "pointsAtX", "pointsAtY", "pointsAtZ", "preserveAlpha", "preserveAspectRatio", "primitiveUnits", "r", "radius", "refX", "refY", "renderingIntent", "repeatCount", "repeatDur", "requiredExtensions", "requiredFeatures", "restart", "result", "rotate", "rx", "ry", "seed", "shapeRendering", "slope", "spacing", "specularConstant", "specularExponent", "speed", "spreadMethod", "startOffset", "stdDeviation", "stemh", "stemv", "stitchTiles", "stopColor", "stopOpacity", "strikethroughPosition", "strikethroughThickness", "string", "stroke", "strokeDasharray", "strokeDashoffset", "strokeLinecap", "strokeLinejoin", "strokeMiterlimit", "strokeOpacity", "strokeWidth", "surfaceScale", "systemLanguage", "tableValues", "targetX", "targetY", "textAnchor", "textDecoration", "textLength", "textRendering", "to", "transform", "u1", "u2", "underlinePosition", "underlineThickness", "unicode", "unicodeBidi", "unicodeRange", "unitsPerEm", "vAlphabetic", "values", "vectorEffect", "version", "vertAdvY", "vertOriginX", "vertOriginY", "vHanging", "vIdeographic", "viewTarget", "visibility", "vMathematical", "widths", "wordSpacing", "writingMode", "x1", "x2", "x", "xChannelSelector", "xHeight", "xlinkActuate", "xlinkArcrole", "xlinkHref", "xlinkRole", "xlinkShow", "xlinkTitle", "xlinkType", "xmlBase", "xmlLang", "xmlns", "xmlnsXlink", "xmlSpace", "y1", "y2", "y", "yChannelSelector", "z", "zoomAndPan", "ref", "key", "angle"],
      HN = ["points", "pathLength"],
      FN = {
        svg: ["viewBox", "children"],
        polygon: HN,
        polyline: HN
      },
      fN = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus", "onFocusCapture", "onBlur", "onBlurCapture", "onChange", "onChangeCapture", "onBeforeInput", "onBeforeInputCapture", "onInput", "onInputCapture", "onReset", "onResetCapture", "onSubmit", "onSubmitCapture", "onInvalid", "onInvalidCapture", "onLoad", "onLoadCapture", "onError", "onErrorCapture", "onKeyDown", "onKeyDownCapture", "onKeyPress", "onKeyPressCapture", "onKeyUp", "onKeyUpCapture", "onAbort", "onAbortCapture", "onCanPlay", "onCanPlayCapture", "onCanPlayThrough", "onCanPlayThroughCapture", "onDurationChange", "onDurationChangeCapture", "onEmptied", "onEmptiedCapture", "onEncrypted", "onEncryptedCapture", "onEnded", "onEndedCapture", "onLoadedData", "onLoadedDataCapture", "onLoadedMetadata", "onLoadedMetadataCapture", "onLoadStart", "onLoadStartCapture", "onPause", "onPauseCapture", "onPlay", "onPlayCapture", "onPlaying", "onPlayingCapture", "onProgress", "onProgressCapture", "onRateChange", "onRateChangeCapture", "onSeeked", "onSeekedCapture", "onSeeking", "onSeekingCapture", "onStalled", "onStalledCapture", "onSuspend", "onSuspendCapture", "onTimeUpdate", "onTimeUpdateCapture", "onVolumeChange", "onVolumeChangeCapture", "onWaiting", "onWaitingCapture", "onAuxClick", "onAuxClickCapture", "onClick", "onClickCapture", "onContextMenu", "onContextMenuCapture", "onDoubleClick", "onDoubleClickCapture", "onDrag", "onDragCapture", "onDragEnd", "onDragEndCapture", "onDragEnter", "onDragEnterCapture", "onDragExit", "onDragExitCapture", "onDragLeave", "onDragLeaveCapture", "onDragOver", "onDragOverCapture", "onDragStart", "onDragStartCapture", "onDrop", "onDropCapture", "onMouseDown", "onMouseDownCapture", "onMouseEnter", "onMouseLeave", "onMouseMove", "onMouseMoveCapture", "onMouseOut", "onMouseOutCapture", "onMouseOver", "onMouseOverCapture", "onMouseUp", "onMouseUpCapture", "onSelect", "onSelectCapture", "onTouchCancel", "onTouchCancelCapture", "onTouchEnd", "onTouchEndCapture", "onTouchMove", "onTouchMoveCapture", "onTouchStart", "onTouchStartCapture", "onPointerDown", "onPointerDownCapture", "onPointerMove", "onPointerMoveCapture", "onPointerUp", "onPointerUpCapture", "onPointerCancel", "onPointerCancelCapture", "onPointerEnter", "onPointerEnterCapture", "onPointerLeave", "onPointerLeaveCapture", "onPointerOver", "onPointerOverCapture", "onPointerOut", "onPointerOutCapture", "onGotPointerCapture", "onGotPointerCaptureCapture", "onLostPointerCapture", "onLostPointerCaptureCapture", "onScroll", "onScrollCapture", "onWheel", "onWheelCapture", "onAnimationStart", "onAnimationStartCapture", "onAnimationEnd", "onAnimationEndCapture", "onAnimationIteration", "onAnimationIterationCapture", "onTransitionEnd", "onTransitionEndCapture"],
      rN = function(NN, nN) {
        if (!NN || "function" === typeof NN || "boolean" === typeof NN) return null;
        var eN = NN;
        if ((0, tN.isValidElement)(NN) && (eN = NN.props), !VN()(eN)) return null;
        var ON = {};
        return Object.keys(eN).forEach((function(NN) {
          fN.includes(NN) && (ON[NN] = nN || function(nN) {
            return eN[NN](eN, nN)
          })
        })), ON
      },
      dN = function(NN, nN, eN) {
        if (!VN()(NN) || "object" !== uN(NN)) return null;
        var tN = null;
        return Object.keys(NN).forEach((function(ON) {
          var VN = NN[ON];
          fN.includes(ON) && "function" === typeof VN && (tN || (tN = {}), tN[ON] = function(NN, nN, eN) {
            return function(tN) {
              return NN(nN, eN, tN), null
            }
          }(VN, nN, eN))
        })), tN
      }
  },
  7849: (NN, nN) => {
    var eN, tN = Symbol.for("react.element"),
      ON = Symbol.for("react.portal"),
      VN = Symbol.for("react.fragment"),
      uN = Symbol.for("react.strict_mode"),
      KN = Symbol.for("react.profiler"),
      HN = Symbol.for("react.provider"),
      FN = Symbol.for("react.context"),
      fN = Symbol.for("react.server_context"),
      rN = Symbol.for("react.forward_ref"),
      dN = Symbol.for("react.suspense"),
      LN = Symbol.for("react.suspense_list"),
      BN = Symbol.for("react.memo"),
      jN = Symbol.for("react.lazy"),
      TN = Symbol.for("react.offscreen");

    function hN(NN) {
      if ("object" === typeof NN && null !== NN) {
        var nN = NN.$$typeof;
        switch (nN) {
          case tN:
            switch (NN = NN.type) {
              case VN:
              case KN:
              case uN:
              case dN:
              case LN:
                return NN;
              default:
                switch (NN = NN && NN.$$typeof) {
                  case fN:
                  case FN:
                  case rN:
                  case jN:
                  case BN:
                  case HN:
                    return NN;
                  default:
                    return nN
                }
            }
          case ON:
            return nN
        }
      }
    }
    eN = Symbol.for("react.module.reference"), nN.isFragment = function(NN) {
      return hN(NN) === VN
    }
  },
  7843: (NN, nN, eN) => {
    NN.exports = eN(7849)
  },
  7500: (NN, nN, eN) => {
    function tN(NN) {
      var nN, eN, ON = "";
      if ("string" == typeof NN || "number" == typeof NN) ON += NN;
      else if ("object" == typeof NN)
        if (Array.isArray(NN)) {
          var VN = NN.length;
          for (nN = 0; nN < VN; nN++) NN[nN] && (eN = tN(NN[nN])) && (ON && (ON += " "), ON += eN)
        } else
          for (eN in NN) NN[eN] && (ON && (ON += " "), ON += eN);
      return ON
    }
    eN.d(nN, {
      c: () => ON
    });
    const ON = function() {
      for (var NN, nN, eN = 0, ON = "", VN = arguments.length; eN < VN; eN++)(NN = arguments[eN]) && (nN = tN(NN)) && (ON && (ON += " "), ON += nN);
      return ON
    }
  },
  8593: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN,
      h: () => KN
    });
    var tN = eN(8596),
      ON = eN(8604);

    function VN() {
      var NN, nN, eN = (0, ON.e)().unknown(void 0),
        uN = eN.domain,
        KN = eN.range,
        HN = 0,
        FN = 1,
        fN = !1,
        rN = 0,
        dN = 0,
        LN = .5;

      function BN() {
        var eN = uN().length,
          tN = FN < HN,
          ON = tN ? FN : HN,
          VN = tN ? HN : FN;
        NN = (VN - ON) / Math.max(1, eN - rN + 2 * dN), fN && (NN = Math.floor(NN)), ON += (VN - ON - NN * (eN - rN)) * LN, nN = NN * (1 - rN), fN && (ON = Math.round(ON), nN = Math.round(nN));
        var BN = function(NN, nN, eN) {
          NN = +NN, nN = +nN, eN = (ON = arguments.length) < 2 ? (nN = NN, NN = 0, 1) : ON < 3 ? 1 : +eN;
          for (var tN = -1, ON = 0 | Math.max(0, Math.ceil((nN - NN) / eN)), VN = new Array(ON); ++tN < ON;) VN[tN] = NN + tN * eN;
          return VN
        }(eN).map((function(nN) {
          return ON + NN * nN
        }));
        return KN(tN ? BN.reverse() : BN)
      }
      return delete eN.unknown, eN.domain = function(NN) {
        return arguments.length ? (uN(NN), BN()) : uN()
      }, eN.range = function(NN) {
        return arguments.length ? ([HN, FN] = NN, HN = +HN, FN = +FN, BN()) : [HN, FN]
      }, eN.rangeRound = function(NN) {
        return [HN, FN] = NN, HN = +HN, FN = +FN, fN = !0, BN()
      }, eN.bandwidth = function() {
        return nN
      }, eN.step = function() {
        return NN
      }, eN.round = function(NN) {
        return arguments.length ? (fN = !!NN, BN()) : fN
      }, eN.padding = function(NN) {
        return arguments.length ? (rN = Math.min(1, dN = +NN), BN()) : rN
      }, eN.paddingInner = function(NN) {
        return arguments.length ? (rN = Math.min(1, NN), BN()) : rN
      }, eN.paddingOuter = function(NN) {
        return arguments.length ? (dN = +NN, BN()) : dN
      }, eN.align = function(NN) {
        return arguments.length ? (LN = Math.max(0, Math.min(1, NN)), BN()) : LN
      }, eN.copy = function() {
        return VN(uN(), [HN, FN]).round(fN).paddingInner(rN).paddingOuter(dN).align(LN)
      }, tN.i.apply(BN(), arguments)
    }

    function uN(NN) {
      var nN = NN.copy;
      return NN.padding = NN.paddingOuter, delete NN.paddingInner, delete NN.paddingOuter, NN.copy = function() {
        return uN(nN())
      }, NN
    }

    function KN() {
      return uN(VN.apply(null, arguments).paddingInner(1))
    }
  },
  8596: (NN, nN, eN) => {
    function tN(NN, nN) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          this.range(NN);
          break;
        default:
          this.range(nN).domain(NN)
      }
      return this
    }

    function ON(NN, nN) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          "function" === typeof NN ? this.interpolator(NN) : this.range(NN);
          break;
        default:
          this.domain(NN), "function" === typeof nN ? this.interpolator(nN) : this.range(nN)
      }
      return this
    }
    eN.d(nN, {
      e: () => ON,
      i: () => tN
    })
  },
  8604: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => fN,
      i: () => FN
    });
    class tN extends Map {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KN;
        if (super(), Object.defineProperties(this, {
            _intern: {
              value: new Map
            },
            _key: {
              value: nN
            }
          }), null != NN)
          for (const [eN, tN] of NN) this.set(eN, tN)
      }
      get(NN) {
        return super.get(ON(this, NN))
      }
      has(NN) {
        return super.has(ON(this, NN))
      }
      set(NN, nN) {
        return super.set(VN(this, NN), nN)
      }
      delete(NN) {
        return super.delete(uN(this, NN))
      }
    }
    Set;

    function ON(NN, nN) {
      let {
        _intern: eN,
        _key: tN
      } = NN;
      const ON = tN(nN);
      return eN.has(ON) ? eN.get(ON) : nN
    }

    function VN(NN, nN) {
      let {
        _intern: eN,
        _key: tN
      } = NN;
      const ON = tN(nN);
      return eN.has(ON) ? eN.get(ON) : (eN.set(ON, nN), nN)
    }

    function uN(NN, nN) {
      let {
        _intern: eN,
        _key: tN
      } = NN;
      const ON = tN(nN);
      return eN.has(ON) && (nN = eN.get(ON), eN.delete(ON)), nN
    }

    function KN(NN) {
      return null !== NN && "object" === typeof NN ? NN.valueOf() : NN
    }
    var HN = eN(8596);
    const FN = Symbol("implicit");

    function fN() {
      var NN = new tN,
        nN = [],
        eN = [],
        ON = FN;

      function VN(tN) {
        let VN = NN.get(tN);
        if (void 0 === VN) {
          if (ON !== FN) return ON;
          NN.set(tN, VN = nN.push(tN) - 1)
        }
        return eN[VN % eN.length]
      }
      return VN.domain = function(eN) {
        if (!arguments.length) return nN.slice();
        nN = [], NN = new tN;
        for (const tN of eN) NN.has(tN) || NN.set(tN, nN.push(tN) - 1);
        return VN
      }, VN.range = function(NN) {
        return arguments.length ? (eN = Array.from(NN), VN) : eN.slice()
      }, VN.unknown = function(NN) {
        return arguments.length ? (ON = NN, VN) : ON
      }, VN.copy = function() {
        return fN(nN, eN).unknown(ON)
      }, HN.i.apply(VN, arguments), VN
    }
  },
  8667: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => tN
    });
    Array.prototype.slice;

    function tN(NN) {
      return "object" === typeof NN && "length" in NN ? NN : Array.from(NN)
    }
  },
  8546: (NN, nN, eN) => {
    function tN(NN) {
      return function() {
        return NN
      }
    }
    eN.d(nN, {
      c: () => tN
    })
  },
  8553: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => FN
    });
    const tN = Math.PI,
      ON = 2 * tN,
      VN = 1e-6,
      uN = ON - VN;

    function KN(NN) {
      this._ += NN[0];
      for (let nN = 1, eN = NN.length; nN < eN; ++nN) this._ += arguments[nN] + NN[nN]
    }
    class HN {
      constructor(NN) {
        this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == NN ? KN : function(NN) {
          let nN = Math.floor(NN);
          if (!(nN >= 0)) throw new Error(`invalid digits: ${NN}`);
          if (nN > 15) return KN;
          const eN = 10 ** nN;
          return function(NN) {
            this._ += NN[0];
            for (let nN = 1, tN = NN.length; nN < tN; ++nN) this._ += Math.round(arguments[nN] * eN) / eN + NN[nN]
          }
        }(NN)
      }
      moveTo(NN, nN) {
        this._append`M${this._x0=this._x1=+NN},${this._y0=this._y1=+nN}`
      }
      closePath() {
        null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
      }
      lineTo(NN, nN) {
        this._append`L${this._x1=+NN},${this._y1=+nN}`
      }
      quadraticCurveTo(NN, nN, eN, tN) {
        this._append`Q${+NN},${+nN},${this._x1=+eN},${this._y1=+tN}`
      }
      bezierCurveTo(NN, nN, eN, tN, ON, VN) {
        this._append`C${+NN},${+nN},${+eN},${+tN},${this._x1=+ON},${this._y1=+VN}`
      }
      arcTo(NN, nN, eN, ON, uN) {
        if (NN = +NN, nN = +nN, eN = +eN, ON = +ON, (uN = +uN) < 0) throw new Error(`negative radius: ${uN}`);
        let KN = this._x1,
          HN = this._y1,
          FN = eN - NN,
          fN = ON - nN,
          rN = KN - NN,
          dN = HN - nN,
          LN = rN * rN + dN * dN;
        if (null === this._x1) this._append`M${this._x1=NN},${this._y1=nN}`;
        else if (LN > VN)
          if (Math.abs(dN * FN - fN * rN) > VN && uN) {
            let BN = eN - KN,
              jN = ON - HN,
              TN = FN * FN + fN * fN,
              hN = BN * BN + jN * jN,
              RN = Math.sqrt(TN),
              XN = Math.sqrt(LN),
              YN = uN * Math.tan((tN - Math.acos((TN + LN - hN) / (2 * RN * XN))) / 2),
              gN = YN / XN,
              JN = YN / RN;
            Math.abs(gN - 1) > VN && this._append`L${NN+gN*rN},${nN+gN*dN}`, this._append`A${uN},${uN},0,0,${+(dN*BN>rN*jN)},${this._x1=NN+JN*FN},${this._y1=nN+JN*fN}`
          } else this._append`L${this._x1=NN},${this._y1=nN}`;
        else;
      }
      arc(NN, nN, eN, KN, HN, FN) {
        if (NN = +NN, nN = +nN, FN = !!FN, (eN = +eN) < 0) throw new Error(`negative radius: ${eN}`);
        let fN = eN * Math.cos(KN),
          rN = eN * Math.sin(KN),
          dN = NN + fN,
          LN = nN + rN,
          BN = 1 ^ FN,
          jN = FN ? KN - HN : HN - KN;
        null === this._x1 ? this._append`M${dN},${LN}` : (Math.abs(this._x1 - dN) > VN || Math.abs(this._y1 - LN) > VN) && this._append`L${dN},${LN}`, eN && (jN < 0 && (jN = jN % ON + ON), jN > uN ? this._append`A${eN},${eN},0,1,${BN},${NN-fN},${nN-rN}A${eN},${eN},0,1,${BN},${this._x1=dN},${this._y1=LN}` : jN > VN && this._append`A${eN},${eN},0,${+(jN>=tN)},${BN},${this._x1=NN+eN*Math.cos(HN)},${this._y1=nN+eN*Math.sin(HN)}`)
      }
      rect(NN, nN, eN, tN) {
        this._append`M${this._x0=this._x1=+NN},${this._y0=this._y1=+nN}h${eN=+eN}v${+tN}h${-eN}Z`
      }
      toString() {
        return this._
      }
    }

    function FN(NN) {
      let nN = 3;
      return NN.digits = function(eN) {
        if (!arguments.length) return nN;
        if (null == eN) nN = null;
        else {
          const NN = Math.floor(eN);
          if (!(NN >= 0)) throw new RangeError(`invalid digits: ${eN}`);
          nN = NN
        }
        return NN
      }, () => new HN(nN)
    }
    HN.prototype
  },
  8406: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => VN
    });
    var tN = !0,
      ON = "Invariant failed";

    function VN(NN, nN) {
      if (!NN) {
        if (tN) throw new Error(ON);
        var eN = "function" === typeof nN ? nN() : nN,
          VN = eN ? "".concat(ON, ": ").concat(eN) : ON;
        throw new Error(VN)
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);