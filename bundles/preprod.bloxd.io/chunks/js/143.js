/*! For license information please see i61msn.143.c883f050.chunk.js.LICENSE.txt */
export const id = 143;
export const ids = [143];
export const modules = {
  8294: function(PP, JP, RP) {
    var AP;
    ! function() {
      var fP, sP = 1e9,
        SP = {
          precision: 20,
          rounding: 4,
          toExpNeg: -7,
          toExpPos: 21,
          LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
        },
        GP = !0,
        lP = "[DecimalError] ",
        wP = lP + "Invalid argument: ",
        IP = lP + "Exponent out of range: ",
        gP = Math.floor,
        jP = Math.pow,
        vP = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
        yP = 1e7,
        zP = 9007199254740991,
        pP = gP(1286742750677284.5),
        xP = {};

      function LP(PP, JP) {
        var RP, AP, fP, sP, SP, lP, wP, IP, gP = PP.constructor,
          jP = gP.precision;
        if (!PP.s || !JP.s) return JP.s || (JP = new gP(PP)), GP ? WP(JP, jP) : JP;
        if (wP = PP.d, IP = JP.d, SP = PP.e, fP = JP.e, wP = wP.slice(), sP = SP - fP) {
          for (sP < 0 ? (AP = wP, sP = -sP, lP = IP.length) : (AP = IP, fP = SP, lP = wP.length), sP > (lP = (SP = Math.ceil(jP / 7)) > lP ? SP + 1 : lP + 1) && (sP = lP, AP.length = 1), AP.reverse(); sP--;) AP.push(0);
          AP.reverse()
        }
        for ((lP = wP.length) - (sP = IP.length) < 0 && (sP = lP, AP = IP, IP = wP, wP = AP), RP = 0; sP;) RP = (wP[--sP] = wP[sP] + IP[sP] + RP) / yP | 0, wP[sP] %= yP;
        for (RP && (wP.unshift(RP), ++fP), lP = wP.length; 0 == wP[--lP];) wP.pop();
        return JP.d = wP, JP.e = fP, GP ? WP(JP, jP) : JP
      }

      function HP(PP, JP, RP) {
        if (PP !== ~~PP || PP < JP || PP > RP) throw Error(wP + PP)
      }

      function ZP(PP) {
        var JP, RP, AP, fP = PP.length - 1,
          sP = "",
          SP = PP[0];
        if (fP > 0) {
          for (sP += SP, JP = 1; JP < fP; JP++)(RP = 7 - (AP = PP[JP] + "").length) && (sP += aP(RP)), sP += AP;
          (RP = 7 - (AP = (SP = PP[JP]) + "").length) && (sP += aP(RP))
        } else if (0 === SP) return "0";
        for (; SP % 10 === 0;) SP /= 10;
        return sP + SP
      }
      xP.absoluteValue = xP.abs = function() {
        var PP = new this.constructor(this);
        return PP.s && (PP.s = 1), PP
      }, xP.comparedTo = xP.cmp = function(PP) {
        var JP, RP, AP, fP, sP = this;
        if (PP = new sP.constructor(PP), sP.s !== PP.s) return sP.s || -PP.s;
        if (sP.e !== PP.e) return sP.e > PP.e ^ sP.s < 0 ? 1 : -1;
        for (JP = 0, RP = (AP = sP.d.length) < (fP = PP.d.length) ? AP : fP; JP < RP; ++JP)
          if (sP.d[JP] !== PP.d[JP]) return sP.d[JP] > PP.d[JP] ^ sP.s < 0 ? 1 : -1;
        return AP === fP ? 0 : AP > fP ^ sP.s < 0 ? 1 : -1
      }, xP.decimalPlaces = xP.dp = function() {
        var PP = this,
          JP = PP.d.length - 1,
          RP = 7 * (JP - PP.e);
        if (JP = PP.d[JP])
          for (; JP % 10 == 0; JP /= 10) RP--;
        return RP < 0 ? 0 : RP
      }, xP.dividedBy = xP.div = function(PP) {
        return nP(this, new this.constructor(PP))
      }, xP.dividedToIntegerBy = xP.idiv = function(PP) {
        var JP = this.constructor;
        return WP(nP(this, new JP(PP), 0, 1), JP.precision)
      }, xP.equals = xP.eq = function(PP) {
        return !this.cmp(PP)
      }, xP.exponent = function() {
        return TP(this)
      }, xP.greaterThan = xP.gt = function(PP) {
        return this.cmp(PP) > 0
      }, xP.greaterThanOrEqualTo = xP.gte = function(PP) {
        return this.cmp(PP) >= 0
      }, xP.isInteger = xP.isint = function() {
        return this.e > this.d.length - 2
      }, xP.isNegative = xP.isneg = function() {
        return this.s < 0
      }, xP.isPositive = xP.ispos = function() {
        return this.s > 0
      }, xP.isZero = function() {
        return 0 === this.s
      }, xP.lessThan = xP.lt = function(PP) {
        return this.cmp(PP) < 0
      }, xP.lessThanOrEqualTo = xP.lte = function(PP) {
        return this.cmp(PP) < 1
      }, xP.logarithm = xP.log = function(PP) {
        var JP, RP = this,
          AP = RP.constructor,
          sP = AP.precision,
          SP = sP + 5;
        if (void 0 === PP) PP = new AP(10);
        else if ((PP = new AP(PP)).s < 1 || PP.eq(fP)) throw Error(lP + "NaN");
        if (RP.s < 1) throw Error(lP + (RP.s ? "NaN" : "-Infinity"));
        return RP.eq(fP) ? new AP(0) : (GP = !1, JP = nP(YP(RP, SP), YP(PP, SP), SP), GP = !0, WP(JP, sP))
      }, xP.minus = xP.sub = function(PP) {
        var JP = this;
        return PP = new JP.constructor(PP), JP.s == PP.s ? mP(JP, PP) : LP(JP, (PP.s = -PP.s, PP))
      }, xP.modulo = xP.mod = function(PP) {
        var JP, RP = this,
          AP = RP.constructor,
          fP = AP.precision;
        if (!(PP = new AP(PP)).s) throw Error(lP + "NaN");
        return RP.s ? (GP = !1, JP = nP(RP, PP, 0, 1).times(PP), GP = !0, RP.minus(JP)) : WP(new AP(RP), fP)
      }, xP.naturalExponential = xP.exp = function() {
        return DP(this)
      }, xP.naturalLogarithm = xP.ln = function() {
        return YP(this)
      }, xP.negated = xP.neg = function() {
        var PP = new this.constructor(this);
        return PP.s = -PP.s || 0, PP
      }, xP.plus = xP.add = function(PP) {
        var JP = this;
        return PP = new JP.constructor(PP), JP.s == PP.s ? LP(JP, PP) : mP(JP, (PP.s = -PP.s, PP))
      }, xP.precision = xP.sd = function(PP) {
        var JP, RP, AP, fP = this;
        if (void 0 !== PP && PP !== !!PP && 1 !== PP && 0 !== PP) throw Error(wP + PP);
        if (JP = TP(fP) + 1, RP = 7 * (AP = fP.d.length - 1) + 1, AP = fP.d[AP]) {
          for (; AP % 10 == 0; AP /= 10) RP--;
          for (AP = fP.d[0]; AP >= 10; AP /= 10) RP++
        }
        return PP && JP > RP ? JP : RP
      }, xP.squareRoot = xP.sqrt = function() {
        var PP, JP, RP, AP, fP, sP, SP, wP = this,
          IP = wP.constructor;
        if (wP.s < 1) {
          if (!wP.s) return new IP(0);
          throw Error(lP + "NaN")
        }
        for (PP = TP(wP), GP = !1, 0 == (fP = Math.sqrt(+wP)) || fP == 1 / 0 ? (((JP = ZP(wP.d)).length + PP) % 2 == 0 && (JP += "0"), fP = Math.sqrt(JP), PP = gP((PP + 1) / 2) - (PP < 0 || PP % 2), AP = new IP(JP = fP == 1 / 0 ? "1e" + PP : (JP = fP.toExponential()).slice(0, JP.indexOf("e") + 1) + PP)) : AP = new IP(fP.toString()), fP = SP = (RP = IP.precision) + 3;;)
          if (AP = (sP = AP).plus(nP(wP, sP, SP + 2)).times(.5), ZP(sP.d).slice(0, SP) === (JP = ZP(AP.d)).slice(0, SP)) {
            if (JP = JP.slice(SP - 3, SP + 1), fP == SP && "4999" == JP) {
              if (WP(sP, RP + 1, 0), sP.times(sP).eq(wP)) {
                AP = sP;
                break
              }
            } else if ("9999" != JP) break;
            SP += 4
          } return GP = !0, WP(AP, RP)
      }, xP.times = xP.mul = function(PP) {
        var JP, RP, AP, fP, sP, SP, lP, wP, IP, gP = this,
          jP = gP.constructor,
          vP = gP.d,
          zP = (PP = new jP(PP)).d;
        if (!gP.s || !PP.s) return new jP(0);
        for (PP.s *= gP.s, RP = gP.e + PP.e, (wP = vP.length) < (IP = zP.length) && (sP = vP, vP = zP, zP = sP, SP = wP, wP = IP, IP = SP), sP = [], AP = SP = wP + IP; AP--;) sP.push(0);
        for (AP = IP; --AP >= 0;) {
          for (JP = 0, fP = wP + AP; fP > AP;) lP = sP[fP] + zP[AP] * vP[fP - AP - 1] + JP, sP[fP--] = lP % yP | 0, JP = lP / yP | 0;
          sP[fP] = (sP[fP] + JP) % yP | 0
        }
        for (; !sP[--SP];) sP.pop();
        return JP ? ++RP : sP.shift(), PP.d = sP, PP.e = RP, GP ? WP(PP, jP.precision) : PP
      }, xP.toDecimalPlaces = xP.todp = function(PP, JP) {
        var RP = this,
          AP = RP.constructor;
        return RP = new AP(RP), void 0 === PP ? RP : (HP(PP, 0, sP), void 0 === JP ? JP = AP.rounding : HP(JP, 0, 8), WP(RP, PP + TP(RP) + 1, JP))
      }, xP.toExponential = function(PP, JP) {
        var RP, AP = this,
          fP = AP.constructor;
        return void 0 === PP ? RP = OP(AP, !0) : (HP(PP, 0, sP), void 0 === JP ? JP = fP.rounding : HP(JP, 0, 8), RP = OP(AP = WP(new fP(AP), PP + 1, JP), !0, PP + 1)), RP
      }, xP.toFixed = function(PP, JP) {
        var RP, AP, fP = this,
          SP = fP.constructor;
        return void 0 === PP ? OP(fP) : (HP(PP, 0, sP), void 0 === JP ? JP = SP.rounding : HP(JP, 0, 8), RP = OP((AP = WP(new SP(fP), PP + TP(fP) + 1, JP)).abs(), !1, PP + TP(AP) + 1), fP.isneg() && !fP.isZero() ? "-" + RP : RP)
      }, xP.toInteger = xP.toint = function() {
        var PP = this,
          JP = PP.constructor;
        return WP(new JP(PP), TP(PP) + 1, JP.rounding)
      }, xP.toNumber = function() {
        return +this
      }, xP.toPower = xP.pow = function(PP) {
        var JP, RP, AP, sP, SP, wP, IP = this,
          jP = IP.constructor,
          vP = +(PP = new jP(PP));
        if (!PP.s) return new jP(fP);
        if (!(IP = new jP(IP)).s) {
          if (PP.s < 1) throw Error(lP + "Infinity");
          return IP
        }
        if (IP.eq(fP)) return IP;
        if (AP = jP.precision, PP.eq(fP)) return WP(IP, AP);
        if (wP = (JP = PP.e) >= (RP = PP.d.length - 1), SP = IP.s, wP) {
          if ((RP = vP < 0 ? -vP : vP) <= zP) {
            for (sP = new jP(fP), JP = Math.ceil(AP / 7 + 4), GP = !1; RP % 2 && rP((sP = sP.times(IP)).d, JP), 0 !== (RP = gP(RP / 2));) rP((IP = IP.times(IP)).d, JP);
            return GP = !0, PP.s < 0 ? new jP(fP).div(sP) : WP(sP, AP)
          }
        } else if (SP < 0) throw Error(lP + "NaN");
        return SP = SP < 0 && 1 & PP.d[Math.max(JP, RP)] ? -1 : 1, IP.s = 1, GP = !1, sP = PP.times(YP(IP, AP + 12)), GP = !0, (sP = DP(sP)).s = SP, sP
      }, xP.toPrecision = function(PP, JP) {
        var RP, AP, fP = this,
          SP = fP.constructor;
        return void 0 === PP ? AP = OP(fP, (RP = TP(fP)) <= SP.toExpNeg || RP >= SP.toExpPos) : (HP(PP, 1, sP), void 0 === JP ? JP = SP.rounding : HP(JP, 0, 8), AP = OP(fP = WP(new SP(fP), PP, JP), PP <= (RP = TP(fP)) || RP <= SP.toExpNeg, PP)), AP
      }, xP.toSignificantDigits = xP.tosd = function(PP, JP) {
        var RP = this.constructor;
        return void 0 === PP ? (PP = RP.precision, JP = RP.rounding) : (HP(PP, 1, sP), void 0 === JP ? JP = RP.rounding : HP(JP, 0, 8)), WP(new RP(this), PP, JP)
      }, xP.toString = xP.valueOf = xP.val = xP.toJSON = function() {
        var PP = this,
          JP = TP(PP),
          RP = PP.constructor;
        return OP(PP, JP <= RP.toExpNeg || JP >= RP.toExpPos)
      };
      var nP = function() {
        function PP(PP, JP) {
          var RP, AP = 0,
            fP = PP.length;
          for (PP = PP.slice(); fP--;) RP = PP[fP] * JP + AP, PP[fP] = RP % yP | 0, AP = RP / yP | 0;
          return AP && PP.unshift(AP), PP
        }

        function JP(PP, JP, RP, AP) {
          var fP, sP;
          if (RP != AP) sP = RP > AP ? 1 : -1;
          else
            for (fP = sP = 0; fP < RP; fP++)
              if (PP[fP] != JP[fP]) {
                sP = PP[fP] > JP[fP] ? 1 : -1;
                break
              } return sP
        }

        function RP(PP, JP, RP) {
          for (var AP = 0; RP--;) PP[RP] -= AP, AP = PP[RP] < JP[RP] ? 1 : 0, PP[RP] = AP * yP + PP[RP] - JP[RP];
          for (; !PP[0] && PP.length > 1;) PP.shift()
        }
        return function(AP, fP, sP, SP) {
          var GP, wP, IP, gP, jP, vP, zP, pP, xP, LP, HP, ZP, nP, DP, hP, aP, YP, iP, mP = AP.constructor,
            OP = AP.s == fP.s ? 1 : -1,
            rP = AP.d,
            XP = fP.d;
          if (!AP.s) return new mP(AP);
          if (!fP.s) throw Error(lP + "Division by zero");
          for (wP = AP.e - fP.e, YP = XP.length, hP = rP.length, pP = (zP = new mP(OP)).d = [], IP = 0; XP[IP] == (rP[IP] || 0);) ++IP;
          if (XP[IP] > (rP[IP] || 0) && --wP, (ZP = null == sP ? sP = mP.precision : SP ? sP + (TP(AP) - TP(fP)) + 1 : sP) < 0) return new mP(0);
          if (ZP = ZP / 7 + 2 | 0, IP = 0, 1 == YP)
            for (gP = 0, XP = XP[0], ZP++;
              (IP < hP || gP) && ZP--; IP++) nP = gP * yP + (rP[IP] || 0), pP[IP] = nP / XP | 0, gP = nP % XP | 0;
          else {
            for ((gP = yP / (XP[0] + 1) | 0) > 1 && (XP = PP(XP, gP), rP = PP(rP, gP), YP = XP.length, hP = rP.length), DP = YP, LP = (xP = rP.slice(0, YP)).length; LP < YP;) xP[LP++] = 0;
            (iP = XP.slice()).unshift(0), aP = XP[0], XP[1] >= yP / 2 && ++aP;
            do {
              gP = 0, (GP = JP(XP, xP, YP, LP)) < 0 ? (HP = xP[0], YP != LP && (HP = HP * yP + (xP[1] || 0)), (gP = HP / aP | 0) > 1 ? (gP >= yP && (gP = yP - 1), 1 == (GP = JP(jP = PP(XP, gP), xP, vP = jP.length, LP = xP.length)) && (gP--, RP(jP, YP < vP ? iP : XP, vP))) : (0 == gP && (GP = gP = 1), jP = XP.slice()), (vP = jP.length) < LP && jP.unshift(0), RP(xP, jP, LP), -1 == GP && (GP = JP(XP, xP, YP, LP = xP.length)) < 1 && (gP++, RP(xP, YP < LP ? iP : XP, LP)), LP = xP.length) : 0 === GP && (gP++, xP = [0]), pP[IP++] = gP, GP && xP[0] ? xP[LP++] = rP[DP] || 0 : (xP = [rP[DP]], LP = 1)
            } while ((DP++ < hP || void 0 !== xP[0]) && ZP--)
          }
          return pP[0] || pP.shift(), zP.e = wP, WP(zP, SP ? sP + TP(zP) + 1 : sP)
        }
      }();

      function DP(PP, JP) {
        var RP, AP, sP, SP, lP, wP = 0,
          gP = 0,
          vP = PP.constructor,
          yP = vP.precision;
        if (TP(PP) > 16) throw Error(IP + TP(PP));
        if (!PP.s) return new vP(fP);
        for (null == JP ? (GP = !1, lP = yP) : lP = JP, SP = new vP(.03125); PP.abs().gte(.1);) PP = PP.times(SP), gP += 5;
        for (lP += Math.log(jP(2, gP)) / Math.LN10 * 2 + 5 | 0, RP = AP = sP = new vP(fP), vP.precision = lP;;) {
          if (AP = WP(AP.times(PP), lP), RP = RP.times(++wP), ZP((SP = sP.plus(nP(AP, RP, lP))).d).slice(0, lP) === ZP(sP.d).slice(0, lP)) {
            for (; gP--;) sP = WP(sP.times(sP), lP);
            return vP.precision = yP, null == JP ? (GP = !0, WP(sP, yP)) : sP
          }
          sP = SP
        }
      }

      function TP(PP) {
        for (var JP = 7 * PP.e, RP = PP.d[0]; RP >= 10; RP /= 10) JP++;
        return JP
      }

      function hP(PP, JP, RP) {
        if (JP > PP.LN10.sd()) throw GP = !0, RP && (PP.precision = RP), Error(lP + "LN10 precision limit exceeded");
        return WP(new PP(PP.LN10), JP)
      }

      function aP(PP) {
        for (var JP = ""; PP--;) JP += "0";
        return JP
      }

      function YP(PP, JP) {
        var RP, AP, sP, SP, wP, IP, gP, jP, vP, yP = 1,
          zP = PP,
          pP = zP.d,
          xP = zP.constructor,
          LP = xP.precision;
        if (zP.s < 1) throw Error(lP + (zP.s ? "NaN" : "-Infinity"));
        if (zP.eq(fP)) return new xP(0);
        if (null == JP ? (GP = !1, jP = LP) : jP = JP, zP.eq(10)) return null == JP && (GP = !0), hP(xP, jP);
        if (jP += 10, xP.precision = jP, AP = (RP = ZP(pP)).charAt(0), SP = TP(zP), !(Math.abs(SP) < 15e14)) return gP = hP(xP, jP + 2, LP).times(SP + ""), zP = YP(new xP(AP + "." + RP.slice(1)), jP - 10).plus(gP), xP.precision = LP, null == JP ? (GP = !0, WP(zP, LP)) : zP;
        for (; AP < 7 && 1 != AP || 1 == AP && RP.charAt(1) > 3;) AP = (RP = ZP((zP = zP.times(PP)).d)).charAt(0), yP++;
        for (SP = TP(zP), AP > 1 ? (zP = new xP("0." + RP), SP++) : zP = new xP(AP + "." + RP.slice(1)), IP = wP = zP = nP(zP.minus(fP), zP.plus(fP), jP), vP = WP(zP.times(zP), jP), sP = 3;;) {
          if (wP = WP(wP.times(vP), jP), ZP((gP = IP.plus(nP(wP, new xP(sP), jP))).d).slice(0, jP) === ZP(IP.d).slice(0, jP)) return IP = IP.times(2), 0 !== SP && (IP = IP.plus(hP(xP, jP + 2, LP).times(SP + ""))), IP = nP(IP, new xP(yP), jP), xP.precision = LP, null == JP ? (GP = !0, WP(IP, LP)) : IP;
          IP = gP, sP += 2
        }
      }

      function iP(PP, JP) {
        var RP, AP, fP;
        for ((RP = JP.indexOf(".")) > -1 && (JP = JP.replace(".", "")), (AP = JP.search(/e/i)) > 0 ? (RP < 0 && (RP = AP), RP += +JP.slice(AP + 1), JP = JP.substring(0, AP)) : RP < 0 && (RP = JP.length), AP = 0; 48 === JP.charCodeAt(AP);) ++AP;
        for (fP = JP.length; 48 === JP.charCodeAt(fP - 1);) --fP;
        if (JP = JP.slice(AP, fP)) {
          if (fP -= AP, RP = RP - AP - 1, PP.e = gP(RP / 7), PP.d = [], AP = (RP + 1) % 7, RP < 0 && (AP += 7), AP < fP) {
            for (AP && PP.d.push(+JP.slice(0, AP)), fP -= 7; AP < fP;) PP.d.push(+JP.slice(AP, AP += 7));
            AP = 7 - (JP = JP.slice(AP)).length
          } else AP -= fP;
          for (; AP--;) JP += "0";
          if (PP.d.push(+JP), GP && (PP.e > pP || PP.e < -pP)) throw Error(IP + RP)
        } else PP.s = 0, PP.e = 0, PP.d = [0];
        return PP
      }

      function WP(PP, JP, RP) {
        var AP, fP, sP, SP, lP, wP, vP, zP, xP = PP.d;
        for (SP = 1, sP = xP[0]; sP >= 10; sP /= 10) SP++;
        if ((AP = JP - SP) < 0) AP += 7, fP = JP, vP = xP[zP = 0];
        else {
          if ((zP = Math.ceil((AP + 1) / 7)) >= (sP = xP.length)) return PP;
          for (vP = sP = xP[zP], SP = 1; sP >= 10; sP /= 10) SP++;
          fP = (AP %= 7) - 7 + SP
        }
        if (void 0 !== RP && (lP = vP / (sP = jP(10, SP - fP - 1)) % 10 | 0, wP = JP < 0 || void 0 !== xP[zP + 1] || vP % sP, wP = RP < 4 ? (lP || wP) && (0 == RP || RP == (PP.s < 0 ? 3 : 2)) : lP > 5 || 5 == lP && (4 == RP || wP || 6 == RP && (AP > 0 ? fP > 0 ? vP / jP(10, SP - fP) : 0 : xP[zP - 1]) % 10 & 1 || RP == (PP.s < 0 ? 8 : 7))), JP < 1 || !xP[0]) return wP ? (sP = TP(PP), xP.length = 1, JP = JP - sP - 1, xP[0] = jP(10, (7 - JP % 7) % 7), PP.e = gP(-JP / 7) || 0) : (xP.length = 1, xP[0] = PP.e = PP.s = 0), PP;
        if (0 == AP ? (xP.length = zP, sP = 1, zP--) : (xP.length = zP + 1, sP = jP(10, 7 - AP), xP[zP] = fP > 0 ? (vP / jP(10, SP - fP) % jP(10, fP) | 0) * sP : 0), wP)
          for (;;) {
            if (0 == zP) {
              (xP[0] += sP) == yP && (xP[0] = 1, ++PP.e);
              break
            }
            if (xP[zP] += sP, xP[zP] != yP) break;
            xP[zP--] = 0, sP = 1
          }
        for (AP = xP.length; 0 === xP[--AP];) xP.pop();
        if (GP && (PP.e > pP || PP.e < -pP)) throw Error(IP + TP(PP));
        return PP
      }

      function mP(PP, JP) {
        var RP, AP, fP, sP, SP, lP, wP, IP, gP, jP, vP = PP.constructor,
          zP = vP.precision;
        if (!PP.s || !JP.s) return JP.s ? JP.s = -JP.s : JP = new vP(PP), GP ? WP(JP, zP) : JP;
        if (wP = PP.d, jP = JP.d, AP = JP.e, IP = PP.e, wP = wP.slice(), SP = IP - AP) {
          for ((gP = SP < 0) ? (RP = wP, SP = -SP, lP = jP.length) : (RP = jP, AP = IP, lP = wP.length), SP > (fP = Math.max(Math.ceil(zP / 7), lP) + 2) && (SP = fP, RP.length = 1), RP.reverse(), fP = SP; fP--;) RP.push(0);
          RP.reverse()
        } else {
          for ((gP = (fP = wP.length) < (lP = jP.length)) && (lP = fP), fP = 0; fP < lP; fP++)
            if (wP[fP] != jP[fP]) {
              gP = wP[fP] < jP[fP];
              break
            } SP = 0
        }
        for (gP && (RP = wP, wP = jP, jP = RP, JP.s = -JP.s), lP = wP.length, fP = jP.length - lP; fP > 0; --fP) wP[lP++] = 0;
        for (fP = jP.length; fP > SP;) {
          if (wP[--fP] < jP[fP]) {
            for (sP = fP; sP && 0 === wP[--sP];) wP[sP] = yP - 1;
            --wP[sP], wP[fP] += yP
          }
          wP[fP] -= jP[fP]
        }
        for (; 0 === wP[--lP];) wP.pop();
        for (; 0 === wP[0]; wP.shift()) --AP;
        return wP[0] ? (JP.d = wP, JP.e = AP, GP ? WP(JP, zP) : JP) : new vP(0)
      }

      function OP(PP, JP, RP) {
        var AP, fP = TP(PP),
          sP = ZP(PP.d),
          SP = sP.length;
        return JP ? (RP && (AP = RP - SP) > 0 ? sP = sP.charAt(0) + "." + sP.slice(1) + aP(AP) : SP > 1 && (sP = sP.charAt(0) + "." + sP.slice(1)), sP = sP + (fP < 0 ? "e" : "e+") + fP) : fP < 0 ? (sP = "0." + aP(-fP - 1) + sP, RP && (AP = RP - SP) > 0 && (sP += aP(AP))) : fP >= SP ? (sP += aP(fP + 1 - SP), RP && (AP = RP - fP - 1) > 0 && (sP = sP + "." + aP(AP))) : ((AP = fP + 1) < SP && (sP = sP.slice(0, AP) + "." + sP.slice(AP)), RP && (AP = RP - SP) > 0 && (fP + 1 === SP && (sP += "."), sP += aP(AP))), PP.s < 0 ? "-" + sP : sP
      }

      function rP(PP, JP) {
        if (PP.length > JP) return PP.length = JP, !0
      }

      function XP(PP) {
        if (!PP || "object" !== typeof PP) throw Error(lP + "Object expected");
        var JP, RP, AP, fP = ["precision", 1, sP, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
        for (JP = 0; JP < fP.length; JP += 3)
          if (void 0 !== (AP = PP[RP = fP[JP]])) {
            if (!(gP(AP) === AP && AP >= fP[JP + 1] && AP <= fP[JP + 2])) throw Error(wP + RP + ": " + AP);
            this[RP] = AP
          } if (void 0 !== (AP = PP[RP = "LN10"])) {
          if (AP != Math.LN10) throw Error(wP + RP + ": " + AP);
          this[RP] = new this(AP)
        }
        return this
      }
      SP = function PP(JP) {
        var RP, AP, fP;

        function sP(PP) {
          var JP = this;
          if (!(JP instanceof sP)) return new sP(PP);
          if (JP.constructor = sP, PP instanceof sP) return JP.s = PP.s, JP.e = PP.e, void(JP.d = (PP = PP.d) ? PP.slice() : PP);
          if ("number" === typeof PP) {
            if (0 * PP !== 0) throw Error(wP + PP);
            if (PP > 0) JP.s = 1;
            else {
              if (!(PP < 0)) return JP.s = 0, JP.e = 0, void(JP.d = [0]);
              PP = -PP, JP.s = -1
            }
            return PP === ~~PP && PP < 1e7 ? (JP.e = 0, void(JP.d = [PP])) : iP(JP, PP.toString())
          }
          if ("string" !== typeof PP) throw Error(wP + PP);
          if (45 === PP.charCodeAt(0) ? (PP = PP.slice(1), JP.s = -1) : JP.s = 1, !vP.test(PP)) throw Error(wP + PP);
          iP(JP, PP)
        }
        if (sP.prototype = xP, sP.ROUND_UP = 0, sP.ROUND_DOWN = 1, sP.ROUND_CEIL = 2, sP.ROUND_FLOOR = 3, sP.ROUND_HALF_UP = 4, sP.ROUND_HALF_DOWN = 5, sP.ROUND_HALF_EVEN = 6, sP.ROUND_HALF_CEIL = 7, sP.ROUND_HALF_FLOOR = 8, sP.clone = PP, sP.config = sP.set = XP, void 0 === JP && (JP = {}), JP)
          for (fP = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], RP = 0; RP < fP.length;) JP.hasOwnProperty(AP = fP[RP++]) || (JP[AP] = this[AP]);
        return sP.config(JP), sP
      }(SP), SP.default = SP.Decimal = SP, fP = new SP(1), void 0 === (AP = function() {
        return SP
      }.call(JP, RP, JP, PP)) || (PP.exports = AP)
    }()
  },
  7857: (PP, JP, RP) => {
    var AP = RP(7325)(RP(7196), "DataView");
    PP.exports = AP
  },
  7315: (PP, JP, RP) => {
    var AP = RP(7320),
      fP = RP(7359),
      sP = RP(7362),
      SP = RP(7371),
      GP = RP(7380);

    function lP(PP) {
      var JP = -1,
        RP = null == PP ? 0 : PP.length;
      for (this.clear(); ++JP < RP;) {
        var AP = PP[JP];
        this.set(AP[0], AP[1])
      }
    }
    lP.prototype.clear = AP, lP.prototype.delete = fP, lP.prototype.get = sP, lP.prototype.has = SP, lP.prototype.set = GP, PP.exports = lP
  },
  7386: (PP, JP, RP) => {
    var AP = RP(7388),
      fP = RP(7390),
      sP = RP(7406),
      SP = RP(7412),
      GP = RP(7416);

    function lP(PP) {
      var JP = -1,
        RP = null == PP ? 0 : PP.length;
      for (this.clear(); ++JP < RP;) {
        var AP = PP[JP];
        this.set(AP[0], AP[1])
      }
    }
    lP.prototype.clear = AP, lP.prototype.delete = fP, lP.prototype.get = sP, lP.prototype.has = SP, lP.prototype.set = GP, PP.exports = lP
  },
  7420: (PP, JP, RP) => {
    var AP = RP(7325)(RP(7196), "Map");
    PP.exports = AP
  },
  7305: (PP, JP, RP) => {
    var AP = RP(7308),
      fP = RP(7428),
      sP = RP(7449),
      SP = RP(7456),
      GP = RP(7459);

    function lP(PP) {
      var JP = -1,
        RP = null == PP ? 0 : PP.length;
      for (this.clear(); ++JP < RP;) {
        var AP = PP[JP];
        this.set(AP[0], AP[1])
      }
    }
    lP.prototype.clear = AP, lP.prototype.delete = fP, lP.prototype.get = sP, lP.prototype.has = SP, lP.prototype.set = GP, PP.exports = lP
  },
  7861: (PP, JP, RP) => {
    var AP = RP(7325)(RP(7196), "Promise");
    PP.exports = AP
  },
  7863: (PP, JP, RP) => {
    var AP = RP(7325)(RP(7196), "Set");
    PP.exports = AP
  },
  7695: (PP, JP, RP) => {
    var AP = RP(7305),
      fP = RP(7698),
      sP = RP(7700);

    function SP(PP) {
      var JP = -1,
        RP = null == PP ? 0 : PP.length;
      for (this.__data__ = new AP; ++JP < RP;) this.add(PP[JP])
    }
    SP.prototype.add = SP.prototype.push = fP, SP.prototype.has = sP, PP.exports = SP
  },
  7639: (PP, JP, RP) => {
    var AP = RP(7386),
      fP = RP(7644),
      sP = RP(7653),
      SP = RP(7655),
      GP = RP(7660),
      lP = RP(7667);

    function wP(PP) {
      var JP = this.__data__ = new AP(PP);
      this.size = JP.size
    }
    wP.prototype.clear = fP, wP.prototype.delete = sP, wP.prototype.get = SP, wP.prototype.has = GP, wP.prototype.set = lP, PP.exports = wP
  },
  7225: (PP, JP, RP) => {
    var AP = RP(7196).Symbol;
    PP.exports = AP
  },
  7723: (PP, JP, RP) => {
    var AP = RP(7196).Uint8Array;
    PP.exports = AP
  },
  7872: (PP, JP, RP) => {
    var AP = RP(7325)(RP(7196), "WeakMap");
    PP.exports = AP
  },
  8009: PP => {
    PP.exports = function(PP, JP, RP) {
      switch (RP.length) {
        case 0:
          return PP.call(JP);
        case 1:
          return PP.call(JP, RP[0]);
        case 2:
          return PP.call(JP, RP[0], RP[1]);
        case 3:
          return PP.call(JP, RP[0], RP[1], RP[2])
      }
      return PP.apply(JP, RP)
    }
  },
  8351: PP => {
    PP.exports = function(PP, JP) {
      for (var RP = -1, AP = null == PP ? 0 : PP.length; ++RP < AP;)
        if (!JP(PP[RP], RP, PP)) return !1;
      return !0
    }
  },
  7770: PP => {
    PP.exports = function(PP, JP) {
      for (var RP = -1, AP = null == PP ? 0 : PP.length, fP = 0, sP = []; ++RP < AP;) {
        var SP = PP[RP];
        JP(SP, RP, PP) && (sP[fP++] = SP)
      }
      return sP
    }
  },
  8093: (PP, JP, RP) => {
    var AP = RP(8099);
    PP.exports = function(PP, JP) {
      return !!(null == PP ? 0 : PP.length) && AP(PP, JP, 0) > -1
    }
  },
  8118: PP => {
    PP.exports = function(PP, JP, RP) {
      for (var AP = -1, fP = null == PP ? 0 : PP.length; ++AP < fP;)
        if (RP(JP, PP[AP])) return !0;
      return !1
    }
  },
  7784: (PP, JP, RP) => {
    var AP = RP(7791),
      fP = RP(7605),
      sP = RP(7259),
      SP = RP(7797),
      GP = RP(7577),
      lP = RP(7814),
      wP = Object.prototype.hasOwnProperty;
    PP.exports = function(PP, JP) {
      var RP = sP(PP),
        IP = !RP && fP(PP),
        gP = !RP && !IP && SP(PP),
        jP = !RP && !IP && !gP && lP(PP),
        vP = RP || IP || gP || jP,
        yP = vP ? AP(PP.length, String) : [],
        zP = yP.length;
      for (var pP in PP) !JP && !wP.call(PP, pP) || vP && ("length" == pP || gP && ("offset" == pP || "parent" == pP) || jP && ("buffer" == pP || "byteLength" == pP || "byteOffset" == pP) || GP(pP, zP)) || yP.push(pP);
      return yP
    }
  },
  7476: PP => {
    PP.exports = function(PP, JP) {
      for (var RP = -1, AP = null == PP ? 0 : PP.length, fP = Array(AP); ++RP < AP;) fP[RP] = JP(PP[RP], RP, PP);
      return fP
    }
  },
  7594: PP => {
    PP.exports = function(PP, JP) {
      for (var RP = -1, AP = JP.length, fP = PP.length; ++RP < AP;) PP[fP + RP] = JP[RP];
      return PP
    }
  },
  7704: PP => {
    PP.exports = function(PP, JP) {
      for (var RP = -1, AP = null == PP ? 0 : PP.length; ++RP < AP;)
        if (JP(PP[RP], RP, PP)) return !0;
      return !1
    }
  },
  8177: PP => {
    PP.exports = function(PP) {
      return PP.split("")
    }
  },
  7393: (PP, JP, RP) => {
    var AP = RP(7397);
    PP.exports = function(PP, JP) {
      for (var RP = PP.length; RP--;)
        if (AP(PP[RP][0], JP)) return RP;
      return -1
    }
  },
  8336: (PP, JP, RP) => {
    var AP = RP(8031);
    PP.exports = function(PP, JP, RP) {
      "__proto__" == JP && AP ? AP(PP, JP, {
        configurable: !0,
        enumerable: !0,
        value: RP,
        writable: !0
      }) : PP[JP] = RP
    }
  },
  7944: (PP, JP, RP) => {
    var AP = RP(7953),
      fP = RP(7966)(AP);
    PP.exports = fP
  },
  8356: (PP, JP, RP) => {
    var AP = RP(7944);
    PP.exports = function(PP, JP) {
      var RP = !0;
      return AP(PP, (function(PP, AP, fP) {
        return RP = !!JP(PP, AP, fP)
      })), RP
    }
  },
  8258: (PP, JP, RP) => {
    var AP = RP(7215);
    PP.exports = function(PP, JP, RP) {
      for (var fP = -1, sP = PP.length; ++fP < sP;) {
        var SP = PP[fP],
          GP = JP(SP);
        if (null != GP && (void 0 === lP ? GP === GP && !AP(GP) : RP(GP, lP))) var lP = GP,
          wP = SP
      }
      return wP
    }
  },
  8103: PP => {
    PP.exports = function(PP, JP, RP, AP) {
      for (var fP = PP.length, sP = RP + (AP ? 1 : -1); AP ? sP-- : ++sP < fP;)
        if (JP(PP[sP], sP, PP)) return sP;
      return -1
    }
  },
  7592: (PP, JP, RP) => {
    var AP = RP(7594),
      fP = RP(7599);
    PP.exports = function PP(JP, RP, sP, SP, GP) {
      var lP = -1,
        wP = JP.length;
      for (sP || (sP = fP), GP || (GP = []); ++lP < wP;) {
        var IP = JP[lP];
        RP > 0 && sP(IP) ? RP > 1 ? PP(IP, RP - 1, sP, SP, GP) : AP(GP, IP) : SP || (GP[GP.length] = IP)
      }
      return GP
    }
  },
  7958: (PP, JP, RP) => {
    var AP = RP(7961)();
    PP.exports = AP
  },
  7953: (PP, JP, RP) => {
    var AP = RP(7958),
      fP = RP(7780);
    PP.exports = function(PP, JP) {
      return PP && AP(PP, JP, fP)
    }
  },
  7285: (PP, JP, RP) => {
    var AP = RP(7287),
      fP = RP(7480);
    PP.exports = function(PP, JP) {
      for (var RP = 0, sP = (JP = AP(JP, PP)).length; null != PP && RP < sP;) PP = PP[fP(JP[RP++])];
      return RP && RP == sP ? PP : void 0
    }
  },
  7758: (PP, JP, RP) => {
    var AP = RP(7594),
      fP = RP(7259);
    PP.exports = function(PP, JP, RP) {
      var sP = JP(PP);
      return fP(PP) ? sP : AP(sP, RP(PP))
    }
  },
  7222: (PP, JP, RP) => {
    var AP = RP(7225),
      fP = RP(7233),
      sP = RP(7238),
      SP = AP ? AP.toStringTag : void 0;
    PP.exports = function(PP) {
      return null == PP ? void 0 === PP ? "[object Undefined]" : "[object Null]" : SP && SP in Object(PP) ? fP(PP) : sP(PP)
    }
  },
  8262: PP => {
    PP.exports = function(PP, JP) {
      return PP > JP
    }
  },
  7899: PP => {
    PP.exports = function(PP, JP) {
      return null != PP && JP in Object(PP)
    }
  },
  8099: (PP, JP, RP) => {
    var AP = RP(8103),
      fP = RP(8107),
      sP = RP(8109);
    PP.exports = function(PP, JP, RP) {
      return JP === JP ? sP(PP, JP, RP) : AP(PP, fP, RP)
    }
  },
  7607: (PP, JP, RP) => {
    var AP = RP(7222),
      fP = RP(7243);
    PP.exports = function(PP) {
      return fP(PP) && "[object Arguments]" == AP(PP)
    }
  },
  7676: (PP, JP, RP) => {
    var AP = RP(7684),
      fP = RP(7243);
    PP.exports = function PP(JP, RP, sP, SP, GP) {
      return JP === RP || (null == JP || null == RP || !fP(JP) && !fP(RP) ? JP !== JP && RP !== RP : AP(JP, RP, sP, SP, PP, GP))
    }
  },
  7684: (PP, JP, RP) => {
    var AP = RP(7639),
      fP = RP(7687),
      sP = RP(7720),
      SP = RP(7745),
      GP = RP(7854),
      lP = RP(7259),
      wP = RP(7797),
      IP = RP(7814),
      gP = "[object Arguments]",
      jP = "[object Array]",
      vP = "[object Object]",
      yP = Object.prototype.hasOwnProperty;
    PP.exports = function(PP, JP, RP, zP, pP, xP) {
      var LP = lP(PP),
        HP = lP(JP),
        ZP = LP ? jP : GP(PP),
        nP = HP ? jP : GP(JP),
        DP = (ZP = ZP == gP ? vP : ZP) == vP,
        TP = (nP = nP == gP ? vP : nP) == vP,
        hP = ZP == nP;
      if (hP && wP(PP)) {
        if (!wP(JP)) return !1;
        LP = !0, DP = !1
      }
      if (hP && !DP) return xP || (xP = new AP), LP || IP(PP) ? fP(PP, JP, RP, zP, pP, xP) : sP(PP, JP, ZP, RP, zP, pP, xP);
      if (!(1 & RP)) {
        var aP = DP && yP.call(PP, "__wrapped__"),
          YP = TP && yP.call(JP, "__wrapped__");
        if (aP || YP) {
          var iP = aP ? PP.value() : PP,
            WP = YP ? JP.value() : JP;
          return xP || (xP = new AP), pP(iP, WP, RP, zP, xP)
        }
      }
      return !!hP && (xP || (xP = new AP), SP(PP, JP, RP, zP, pP, xP))
    }
  },
  7633: (PP, JP, RP) => {
    var AP = RP(7639),
      fP = RP(7676);
    PP.exports = function(PP, JP, RP, sP) {
      var SP = RP.length,
        GP = SP,
        lP = !sP;
      if (null == PP) return !GP;
      for (PP = Object(PP); SP--;) {
        var wP = RP[SP];
        if (lP && wP[2] ? wP[1] !== PP[wP[0]] : !(wP[0] in PP)) return !1
      }
      for (; ++SP < GP;) {
        var IP = (wP = RP[SP])[0],
          gP = PP[IP],
          jP = wP[1];
        if (lP && wP[2]) {
          if (void 0 === gP && !(IP in PP)) return !1
        } else {
          var vP = new AP;
          if (sP) var yP = sP(gP, jP, IP, PP, JP, vP);
          if (!(void 0 === yP ? fP(jP, gP, 3, sP, vP) : yP)) return !1
        }
      }
      return !0
    }
  },
  8107: PP => {
    PP.exports = function(PP) {
      return PP !== PP
    }
  },
  7327: (PP, JP, RP) => {
    var AP = RP(7331),
      fP = RP(7337),
      sP = RP(7181),
      SP = RP(7345),
      GP = /^\[object .+?Constructor\]$/,
      lP = Function.prototype,
      wP = Object.prototype,
      IP = lP.toString,
      gP = wP.hasOwnProperty,
      jP = RegExp("^" + IP.call(gP).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
    PP.exports = function(PP) {
      return !(!sP(PP) || fP(PP)) && (AP(PP) ? jP : GP).test(SP(PP))
    }
  },
  7819: (PP, JP, RP) => {
    var AP = RP(7222),
      fP = RP(7569),
      sP = RP(7243),
      SP = {};
    SP["[object Float32Array]"] = SP["[object Float64Array]"] = SP["[object Int8Array]"] = SP["[object Int16Array]"] = SP["[object Int32Array]"] = SP["[object Uint8Array]"] = SP["[object Uint8ClampedArray]"] = SP["[object Uint16Array]"] = SP["[object Uint32Array]"] = !0, SP["[object Arguments]"] = SP["[object Array]"] = SP["[object ArrayBuffer]"] = SP["[object Boolean]"] = SP["[object DataView]"] = SP["[object Date]"] = SP["[object Error]"] = SP["[object Function]"] = SP["[object Map]"] = SP["[object Number]"] = SP["[object Object]"] = SP["[object RegExp]"] = SP["[object Set]"] = SP["[object String]"] = SP["[object WeakMap]"] = !1, PP.exports = function(PP) {
      return sP(PP) && fP(PP.length) && !!SP[AP(PP)]
    }
  },
  7618: (PP, JP, RP) => {
    var AP = RP(7624),
      fP = RP(7890),
      sP = RP(7911),
      SP = RP(7259),
      GP = RP(7919);
    PP.exports = function(PP) {
      return "function" == typeof PP ? PP : null == PP ? sP : "object" == typeof PP ? SP(PP) ? fP(PP[0], PP[1]) : AP(PP) : GP(PP)
    }
  },
  7831: (PP, JP, RP) => {
    var AP = RP(7837),
      fP = RP(7843),
      sP = Object.prototype.hasOwnProperty;
    PP.exports = function(PP) {
      if (!AP(PP)) return fP(PP);
      var JP = [];
      for (var RP in Object(PP)) sP.call(PP, RP) && "constructor" != RP && JP.push(RP);
      return JP
    }
  },
  8274: PP => {
    PP.exports = function(PP, JP) {
      return PP < JP
    }
  },
  7936: (PP, JP, RP) => {
    var AP = RP(7944),
      fP = RP(7564);
    PP.exports = function(PP, JP) {
      var RP = -1,
        sP = fP(PP) ? Array(PP.length) : [];
      return AP(PP, (function(PP, AP, fP) {
        sP[++RP] = JP(PP, AP, fP)
      })), sP
    }
  },
  7624: (PP, JP, RP) => {
    var AP = RP(7633),
      fP = RP(7876),
      sP = RP(7887);
    PP.exports = function(PP) {
      var JP = fP(PP);
      return 1 == JP.length && JP[0][2] ? sP(JP[0][0], JP[0][1]) : function(RP) {
        return RP === PP || AP(RP, PP, JP)
      }
    }
  },
  7890: (PP, JP, RP) => {
    var AP = RP(7676),
      fP = RP(7279),
      sP = RP(7896),
      SP = RP(7290),
      GP = RP(7883),
      lP = RP(7887),
      wP = RP(7480);
    PP.exports = function(PP, JP) {
      return SP(PP) && GP(JP) ? lP(wP(PP), JP) : function(RP) {
        var SP = fP(RP, PP);
        return void 0 === SP && SP === JP ? sP(RP, PP) : AP(JP, SP, 3)
      }
    }
  },
  7611: (PP, JP, RP) => {
    var AP = RP(7476),
      fP = RP(7285),
      sP = RP(7618),
      SP = RP(7936),
      GP = RP(7971),
      lP = RP(7827),
      wP = RP(7978),
      IP = RP(7911),
      gP = RP(7259);
    PP.exports = function(PP, JP, RP) {
      JP = JP.length ? AP(JP, (function(PP) {
        return gP(PP) ? function(JP) {
          return fP(JP, 1 === PP.length ? PP[0] : PP)
        } : PP
      })) : [IP];
      var jP = -1;
      JP = AP(JP, lP(sP));
      var vP = SP(PP, (function(PP, RP, fP) {
        return {
          criteria: AP(JP, (function(JP) {
            return JP(PP)
          })),
          index: ++jP,
          value: PP
        }
      }));
      return GP(vP, (function(PP, JP) {
        return wP(PP, JP, RP)
      }))
    }
  },
  7925: PP => {
    PP.exports = function(PP) {
      return function(JP) {
        return null == JP ? void 0 : JP[PP]
      }
    }
  },
  7929: (PP, JP, RP) => {
    var AP = RP(7285);
    PP.exports = function(PP) {
      return function(JP) {
        return AP(JP, PP)
      }
    }
  },
  7548: PP => {
    var JP = Math.ceil,
      RP = Math.max;
    PP.exports = function(PP, AP, fP, sP) {
      for (var SP = -1, GP = RP(JP((AP - PP) / (fP || 1)), 0), lP = Array(GP); GP--;) lP[sP ? GP : ++SP] = PP, PP += fP;
      return lP
    }
  },
  7993: (PP, JP, RP) => {
    var AP = RP(7911),
      fP = RP(8002),
      sP = RP(8018);
    PP.exports = function(PP, JP) {
      return sP(fP(PP, JP, AP), PP + "")
    }
  },
  8022: (PP, JP, RP) => {
    var AP = RP(8026),
      fP = RP(8031),
      sP = RP(7911),
      SP = fP ? function(PP, JP) {
        return fP(PP, "toString", {
          configurable: !0,
          enumerable: !1,
          value: AP(JP),
          writable: !0
        })
      } : sP;
    PP.exports = SP
  },
  8162: PP => {
    PP.exports = function(PP, JP, RP) {
      var AP = -1,
        fP = PP.length;
      JP < 0 && (JP = -JP > fP ? 0 : fP + JP), (RP = RP > fP ? fP : RP) < 0 && (RP += fP), fP = JP > RP ? 0 : RP - JP >>> 0, JP >>>= 0;
      for (var sP = Array(fP); ++AP < fP;) sP[AP] = PP[AP + JP];
      return sP
    }
  },
  8404: (PP, JP, RP) => {
    var AP = RP(7944);
    PP.exports = function(PP, JP) {
      var RP;
      return AP(PP, (function(PP, AP, fP) {
        return !(RP = JP(PP, AP, fP))
      })), !!RP
    }
  },
  7971: PP => {
    PP.exports = function(PP, JP) {
      var RP = PP.length;
      for (PP.sort(JP); RP--;) PP[RP] = PP[RP].value;
      return PP
    }
  },
  7791: PP => {
    PP.exports = function(PP, JP) {
      for (var RP = -1, AP = Array(PP); ++RP < PP;) AP[RP] = JP(RP);
      return AP
    }
  },
  7467: (PP, JP, RP) => {
    var AP = RP(7225),
      fP = RP(7476),
      sP = RP(7259),
      SP = RP(7215),
      GP = AP ? AP.prototype : void 0,
      lP = GP ? GP.toString : void 0;
    PP.exports = function PP(JP) {
      if ("string" == typeof JP) return JP;
      if (sP(JP)) return fP(JP, PP) + "";
      if (SP(JP)) return lP ? lP.call(JP) : "";
      var RP = JP + "";
      return "0" == RP && 1 / JP == -1 / 0 ? "-0" : RP
    }
  },
  7211: (PP, JP, RP) => {
    var AP = RP(7213),
      fP = /^\s+/;
    PP.exports = function(PP) {
      return PP ? PP.slice(0, AP(PP) + 1).replace(fP, "") : PP
    }
  },
  7827: PP => {
    PP.exports = function(PP) {
      return function(JP) {
        return PP(JP)
      }
    }
  },
  8084: (PP, JP, RP) => {
    var AP = RP(7695),
      fP = RP(8093),
      sP = RP(8118),
      SP = RP(7712),
      GP = RP(8122),
      lP = RP(7738);
    PP.exports = function(PP, JP, RP) {
      var wP = -1,
        IP = fP,
        gP = PP.length,
        jP = !0,
        vP = [],
        yP = vP;
      if (RP) jP = !1, IP = sP;
      else if (gP >= 200) {
        var zP = JP ? null : GP(PP);
        if (zP) return lP(zP);
        jP = !1, IP = SP, yP = new AP
      } else yP = JP ? [] : vP;
      PP: for (; ++wP < gP;) {
        var pP = PP[wP],
          xP = JP ? JP(pP) : pP;
        if (pP = RP || 0 !== pP ? pP : 0, jP && xP === xP) {
          for (var LP = yP.length; LP--;)
            if (yP[LP] === xP) continue PP;
          JP && yP.push(xP), vP.push(pP)
        } else IP(yP, xP, RP) || (yP !== vP && yP.push(xP), vP.push(pP))
      }
      return vP
    }
  },
  7712: PP => {
    PP.exports = function(PP, JP) {
      return PP.has(JP)
    }
  },
  7287: (PP, JP, RP) => {
    var AP = RP(7259),
      fP = RP(7290),
      sP = RP(7293),
      SP = RP(7461);
    PP.exports = function(PP, JP) {
      return AP(PP) ? PP : fP(PP, JP) ? [PP] : sP(SP(PP))
    }
  },
  8160: (PP, JP, RP) => {
    var AP = RP(8162);
    PP.exports = function(PP, JP, RP) {
      var fP = PP.length;
      return RP = void 0 === RP ? fP : RP, !JP && RP >= fP ? PP : AP(PP, JP, RP)
    }
  },
  7984: (PP, JP, RP) => {
    var AP = RP(7215);
    PP.exports = function(PP, JP) {
      if (PP !== JP) {
        var RP = void 0 !== PP,
          fP = null === PP,
          sP = PP === PP,
          SP = AP(PP),
          GP = void 0 !== JP,
          lP = null === JP,
          wP = JP === JP,
          IP = AP(JP);
        if (!lP && !IP && !SP && PP > JP || SP && GP && wP && !lP && !IP || fP && GP && wP || !RP && wP || !sP) return 1;
        if (!fP && !SP && !IP && PP < JP || IP && RP && sP && !fP && !SP || lP && RP && sP || !GP && sP || !wP) return -1
      }
      return 0
    }
  },
  7978: (PP, JP, RP) => {
    var AP = RP(7984);
    PP.exports = function(PP, JP, RP) {
      for (var fP = -1, sP = PP.criteria, SP = JP.criteria, GP = sP.length, lP = RP.length; ++fP < GP;) {
        var wP = AP(sP[fP], SP[fP]);
        if (wP) return fP >= lP ? wP : wP * ("desc" == RP[fP] ? -1 : 1)
      }
      return PP.index - JP.index
    }
  },
  7340: (PP, JP, RP) => {
    var AP = RP(7196)["__core-js_shared__"];
    PP.exports = AP
  },
  7966: (PP, JP, RP) => {
    var AP = RP(7564);
    PP.exports = function(PP, JP) {
      return function(RP, fP) {
        if (null == RP) return RP;
        if (!AP(RP)) return PP(RP, fP);
        for (var sP = RP.length, SP = JP ? sP : -1, GP = Object(RP);
          (JP ? SP-- : ++SP < sP) && !1 !== fP(GP[SP], SP, GP););
        return RP
      }
    }
  },
  7961: PP => {
    PP.exports = function(PP) {
      return function(JP, RP, AP) {
        for (var fP = -1, sP = Object(JP), SP = AP(JP), GP = SP.length; GP--;) {
          var lP = SP[PP ? GP : ++fP];
          if (!1 === RP(sP[lP], lP, sP)) break
        }
        return JP
      }
    }
  },
  8153: (PP, JP, RP) => {
    var AP = RP(8160),
      fP = RP(8167),
      sP = RP(8172),
      SP = RP(7461);
    PP.exports = function(PP) {
      return function(JP) {
        JP = SP(JP);
        var RP = fP(JP) ? sP(JP) : void 0,
          GP = RP ? RP[0] : JP.charAt(0),
          lP = RP ? AP(RP, 1).join("") : JP.slice(1);
        return GP[PP]() + lP
      }
    }
  },
  8423: (PP, JP, RP) => {
    var AP = RP(7618),
      fP = RP(7564),
      sP = RP(7780);
    PP.exports = function(PP) {
      return function(JP, RP, SP) {
        var GP = Object(JP);
        if (!fP(JP)) {
          var lP = AP(RP, 3);
          JP = sP(JP), RP = function(PP) {
            return lP(GP[PP], PP, GP)
          }
        }
        var wP = PP(JP, RP, SP);
        return wP > -1 ? GP[lP ? JP[wP] : wP] : void 0
      }
    }
  },
  7542: (PP, JP, RP) => {
    var AP = RP(7548),
      fP = RP(7556),
      sP = RP(7586);
    PP.exports = function(PP) {
      return function(JP, RP, SP) {
        return SP && "number" != typeof SP && fP(JP, RP, SP) && (RP = SP = void 0), JP = sP(JP), void 0 === RP ? (RP = JP, JP = 0) : RP = sP(RP), SP = void 0 === SP ? JP < RP ? 1 : -1 : sP(SP), AP(JP, RP, SP, PP)
      }
    }
  },
  8122: (PP, JP, RP) => {
    var AP = RP(7863),
      fP = RP(8127),
      sP = RP(7738),
      SP = AP && 1 / sP(new AP([, -0]))[1] == 1 / 0 ? function(PP) {
        return new AP(PP)
      } : fP;
    PP.exports = SP
  },
  8031: (PP, JP, RP) => {
    var AP = RP(7325),
      fP = function() {
        try {
          var PP = AP(Object, "defineProperty");
          return PP({}, "", {}), PP
        } catch (JP) {}
      }();
    PP.exports = fP
  },
  7687: (PP, JP, RP) => {
    var AP = RP(7695),
      fP = RP(7704),
      sP = RP(7712);
    PP.exports = function(PP, JP, RP, SP, GP, lP) {
      var wP = 1 & RP,
        IP = PP.length,
        gP = JP.length;
      if (IP != gP && !(wP && gP > IP)) return !1;
      var jP = lP.get(PP),
        vP = lP.get(JP);
      if (jP && vP) return jP == JP && vP == PP;
      var yP = -1,
        zP = !0,
        pP = 2 & RP ? new AP : void 0;
      for (lP.set(PP, JP), lP.set(JP, PP); ++yP < IP;) {
        var xP = PP[yP],
          LP = JP[yP];
        if (SP) var HP = wP ? SP(LP, xP, yP, JP, PP, lP) : SP(xP, LP, yP, PP, JP, lP);
        if (void 0 !== HP) {
          if (HP) continue;
          zP = !1;
          break
        }
        if (pP) {
          if (!fP(JP, (function(PP, JP) {
              if (!sP(pP, JP) && (xP === PP || GP(xP, PP, RP, SP, lP))) return pP.push(JP)
            }))) {
            zP = !1;
            break
          }
        } else if (xP !== LP && !GP(xP, LP, RP, SP, lP)) {
          zP = !1;
          break
        }
      }
      return lP.delete(PP), lP.delete(JP), zP
    }
  },
  7720: (PP, JP, RP) => {
    var AP = RP(7225),
      fP = RP(7723),
      sP = RP(7397),
      SP = RP(7687),
      GP = RP(7732),
      lP = RP(7738),
      wP = AP ? AP.prototype : void 0,
      IP = wP ? wP.valueOf : void 0;
    PP.exports = function(PP, JP, RP, AP, wP, gP, jP) {
      switch (RP) {
        case "[object DataView]":
          if (PP.byteLength != JP.byteLength || PP.byteOffset != JP.byteOffset) return !1;
          PP = PP.buffer, JP = JP.buffer;
        case "[object ArrayBuffer]":
          return !(PP.byteLength != JP.byteLength || !gP(new fP(PP), new fP(JP)));
        case "[object Boolean]":
        case "[object Date]":
        case "[object Number]":
          return sP(+PP, +JP);
        case "[object Error]":
          return PP.name == JP.name && PP.message == JP.message;
        case "[object RegExp]":
        case "[object String]":
          return PP == JP + "";
        case "[object Map]":
          var vP = GP;
        case "[object Set]":
          var yP = 1 & AP;
          if (vP || (vP = lP), PP.size != JP.size && !yP) return !1;
          var zP = jP.get(PP);
          if (zP) return zP == JP;
          AP |= 2, jP.set(PP, JP);
          var pP = SP(vP(PP), vP(JP), AP, wP, gP, jP);
          return jP.delete(PP), pP;
        case "[object Symbol]":
          if (IP) return IP.call(PP) == IP.call(JP)
      }
      return !1
    }
  },
  7745: (PP, JP, RP) => {
    var AP = RP(7750),
      fP = Object.prototype.hasOwnProperty;
    PP.exports = function(PP, JP, RP, sP, SP, GP) {
      var lP = 1 & RP,
        wP = AP(PP),
        IP = wP.length;
      if (IP != AP(JP).length && !lP) return !1;
      for (var gP = IP; gP--;) {
        var jP = wP[gP];
        if (!(lP ? jP in JP : fP.call(JP, jP))) return !1
      }
      var vP = GP.get(PP),
        yP = GP.get(JP);
      if (vP && yP) return vP == JP && yP == PP;
      var zP = !0;
      GP.set(PP, JP), GP.set(JP, PP);
      for (var pP = lP; ++gP < IP;) {
        var xP = PP[jP = wP[gP]],
          LP = JP[jP];
        if (sP) var HP = lP ? sP(LP, xP, jP, JP, PP, GP) : sP(xP, LP, jP, PP, JP, GP);
        if (!(void 0 === HP ? xP === LP || SP(xP, LP, RP, sP, GP) : HP)) {
          zP = !1;
          break
        }
        pP || (pP = "constructor" == jP)
      }
      if (zP && !pP) {
        var ZP = PP.constructor,
          nP = JP.constructor;
        ZP == nP || !("constructor" in PP) || !("constructor" in JP) || "function" == typeof ZP && ZP instanceof ZP && "function" == typeof nP && nP instanceof nP || (zP = !1)
      }
      return GP.delete(PP), GP.delete(JP), zP
    }
  },
  7204: (PP, JP, RP) => {
    var AP = "object" == typeof RP.g && RP.g && RP.g.Object === Object && RP.g;
    PP.exports = AP
  },
  7750: (PP, JP, RP) => {
    var AP = RP(7758),
      fP = RP(7766),
      sP = RP(7780);
    PP.exports = function(PP) {
      return AP(PP, sP, fP)
    }
  },
  7436: (PP, JP, RP) => {
    var AP = RP(7441);
    PP.exports = function(PP, JP) {
      var RP = PP.__data__;
      return AP(JP) ? RP["string" == typeof JP ? "string" : "hash"] : RP.map
    }
  },
  7876: (PP, JP, RP) => {
    var AP = RP(7883),
      fP = RP(7780);
    PP.exports = function(PP) {
      for (var JP = fP(PP), RP = JP.length; RP--;) {
        var sP = JP[RP],
          SP = PP[sP];
        JP[RP] = [sP, SP, AP(SP)]
      }
      return JP
    }
  },
  7325: (PP, JP, RP) => {
    var AP = RP(7327),
      fP = RP(7351);
    PP.exports = function(PP, JP) {
      var RP = fP(PP, JP);
      return AP(RP) ? RP : void 0
    }
  },
  8390: (PP, JP, RP) => {
    var AP = RP(7845)(Object.getPrototypeOf, Object);
    PP.exports = AP
  },
  7233: (PP, JP, RP) => {
    var AP = RP(7225),
      fP = Object.prototype,
      sP = fP.hasOwnProperty,
      SP = fP.toString,
      GP = AP ? AP.toStringTag : void 0;
    PP.exports = function(PP) {
      var JP = sP.call(PP, GP),
        RP = PP[GP];
      try {
        PP[GP] = void 0;
        var AP = !0
      } catch (lP) {}
      var fP = SP.call(PP);
      return AP && (JP ? PP[GP] = RP : delete PP[GP]), fP
    }
  },
  7766: (PP, JP, RP) => {
    var AP = RP(7770),
      fP = RP(7775),
      sP = Object.prototype.propertyIsEnumerable,
      SP = Object.getOwnPropertySymbols,
      GP = SP ? function(PP) {
        return null == PP ? [] : (PP = Object(PP), AP(SP(PP), (function(JP) {
          return sP.call(PP, JP)
        })))
      } : fP;
    PP.exports = GP
  },
  7854: (PP, JP, RP) => {
    var AP = RP(7857),
      fP = RP(7420),
      sP = RP(7861),
      SP = RP(7863),
      GP = RP(7872),
      lP = RP(7222),
      wP = RP(7345),
      IP = "[object Map]",
      gP = "[object Promise]",
      jP = "[object Set]",
      vP = "[object WeakMap]",
      yP = "[object DataView]",
      zP = wP(AP),
      pP = wP(fP),
      xP = wP(sP),
      LP = wP(SP),
      HP = wP(GP),
      ZP = lP;
    (AP && ZP(new AP(new ArrayBuffer(1))) != yP || fP && ZP(new fP) != IP || sP && ZP(sP.resolve()) != gP || SP && ZP(new SP) != jP || GP && ZP(new GP) != vP) && (ZP = function(PP) {
      var JP = lP(PP),
        RP = "[object Object]" == JP ? PP.constructor : void 0,
        AP = RP ? wP(RP) : "";
      if (AP) switch (AP) {
        case zP:
          return yP;
        case pP:
          return IP;
        case xP:
          return gP;
        case LP:
          return jP;
        case HP:
          return vP
      }
      return JP
    }), PP.exports = ZP
  },
  7351: PP => {
    PP.exports = function(PP, JP) {
      return null == PP ? void 0 : PP[JP]
    }
  },
  7903: (PP, JP, RP) => {
    var AP = RP(7287),
      fP = RP(7605),
      sP = RP(7259),
      SP = RP(7577),
      GP = RP(7569),
      lP = RP(7480);
    PP.exports = function(PP, JP, RP) {
      for (var wP = -1, IP = (JP = AP(JP, PP)).length, gP = !1; ++wP < IP;) {
        var jP = lP(JP[wP]);
        if (!(gP = null != PP && RP(PP, jP))) break;
        PP = PP[jP]
      }
      return gP || ++wP != IP ? gP : !!(IP = null == PP ? 0 : PP.length) && GP(IP) && SP(jP, IP) && (sP(PP) || fP(PP))
    }
  },
  8167: PP => {
    var JP = RegExp("[\\u200d\\ud800-\\udfff\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff\\ufe0e\\ufe0f]");
    PP.exports = function(PP) {
      return JP.test(PP)
    }
  },
  7320: (PP, JP, RP) => {
    var AP = RP(7323);
    PP.exports = function() {
      this.__data__ = AP ? AP(null) : {}, this.size = 0
    }
  },
  7359: PP => {
    PP.exports = function(PP) {
      var JP = this.has(PP) && delete this.__data__[PP];
      return this.size -= JP ? 1 : 0, JP
    }
  },
  7362: (PP, JP, RP) => {
    var AP = RP(7323),
      fP = Object.prototype.hasOwnProperty;
    PP.exports = function(PP) {
      var JP = this.__data__;
      if (AP) {
        var RP = JP[PP];
        return "__lodash_hash_undefined__" === RP ? void 0 : RP
      }
      return fP.call(JP, PP) ? JP[PP] : void 0
    }
  },
  7371: (PP, JP, RP) => {
    var AP = RP(7323),
      fP = Object.prototype.hasOwnProperty;
    PP.exports = function(PP) {
      var JP = this.__data__;
      return AP ? void 0 !== JP[PP] : fP.call(JP, PP)
    }
  },
  7380: (PP, JP, RP) => {
    var AP = RP(7323);
    PP.exports = function(PP, JP) {
      var RP = this.__data__;
      return this.size += this.has(PP) ? 0 : 1, RP[PP] = AP && void 0 === JP ? "__lodash_hash_undefined__" : JP, this
    }
  },
  7599: (PP, JP, RP) => {
    var AP = RP(7225),
      fP = RP(7605),
      sP = RP(7259),
      SP = AP ? AP.isConcatSpreadable : void 0;
    PP.exports = function(PP) {
      return sP(PP) || fP(PP) || !!(SP && PP && PP[SP])
    }
  },
  7577: PP => {
    var JP = /^(?:0|[1-9]\d*)$/;
    PP.exports = function(PP, RP) {
      var AP = typeof PP;
      return !!(RP = null == RP ? 9007199254740991 : RP) && ("number" == AP || "symbol" != AP && JP.test(PP)) && PP > -1 && PP % 1 == 0 && PP < RP
    }
  },
  7556: (PP, JP, RP) => {
    var AP = RP(7397),
      fP = RP(7564),
      sP = RP(7577),
      SP = RP(7181);
    PP.exports = function(PP, JP, RP) {
      if (!SP(RP)) return !1;
      var GP = typeof JP;
      return !!("number" == GP ? fP(RP) && sP(JP, RP.length) : "string" == GP && JP in RP) && AP(RP[JP], PP)
    }
  },
  7290: (PP, JP, RP) => {
    var AP = RP(7259),
      fP = RP(7215),
      sP = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
      SP = /^\w*$/;
    PP.exports = function(PP, JP) {
      if (AP(PP)) return !1;
      var RP = typeof PP;
      return !("number" != RP && "symbol" != RP && "boolean" != RP && null != PP && !fP(PP)) || (SP.test(PP) || !sP.test(PP) || null != JP && PP in Object(JP))
    }
  },
  7441: PP => {
    PP.exports = function(PP) {
      var JP = typeof PP;
      return "string" == JP || "number" == JP || "symbol" == JP || "boolean" == JP ? "__proto__" !== PP : null === PP
    }
  },
  7337: (PP, JP, RP) => {
    var AP = RP(7340),
      fP = function() {
        var PP = /[^.]+$/.exec(AP && AP.keys && AP.keys.IE_PROTO || "");
        return PP ? "Symbol(src)_1." + PP : ""
      }();
    PP.exports = function(PP) {
      return !!fP && fP in PP
    }
  },
  7837: PP => {
    var JP = Object.prototype;
    PP.exports = function(PP) {
      var RP = PP && PP.constructor;
      return PP === ("function" == typeof RP && RP.prototype || JP)
    }
  },
  7883: (PP, JP, RP) => {
    var AP = RP(7181);
    PP.exports = function(PP) {
      return PP === PP && !AP(PP)
    }
  },
  7388: PP => {
    PP.exports = function() {
      this.__data__ = [], this.size = 0
    }
  },
  7390: (PP, JP, RP) => {
    var AP = RP(7393),
      fP = Array.prototype.splice;
    PP.exports = function(PP) {
      var JP = this.__data__,
        RP = AP(JP, PP);
      return !(RP < 0) && (RP == JP.length - 1 ? JP.pop() : fP.call(JP, RP, 1), --this.size, !0)
    }
  },
  7406: (PP, JP, RP) => {
    var AP = RP(7393);
    PP.exports = function(PP) {
      var JP = this.__data__,
        RP = AP(JP, PP);
      return RP < 0 ? void 0 : JP[RP][1]
    }
  },
  7412: (PP, JP, RP) => {
    var AP = RP(7393);
    PP.exports = function(PP) {
      return AP(this.__data__, PP) > -1
    }
  },
  7416: (PP, JP, RP) => {
    var AP = RP(7393);
    PP.exports = function(PP, JP) {
      var RP = this.__data__,
        fP = AP(RP, PP);
      return fP < 0 ? (++this.size, RP.push([PP, JP])) : RP[fP][1] = JP, this
    }
  },
  7308: (PP, JP, RP) => {
    var AP = RP(7315),
      fP = RP(7386),
      sP = RP(7420);
    PP.exports = function() {
      this.size = 0, this.__data__ = {
        hash: new AP,
        map: new(sP || fP),
        string: new AP
      }
    }
  },
  7428: (PP, JP, RP) => {
    var AP = RP(7436);
    PP.exports = function(PP) {
      var JP = AP(this, PP).delete(PP);
      return this.size -= JP ? 1 : 0, JP
    }
  },
  7449: (PP, JP, RP) => {
    var AP = RP(7436);
    PP.exports = function(PP) {
      return AP(this, PP).get(PP)
    }
  },
  7456: (PP, JP, RP) => {
    var AP = RP(7436);
    PP.exports = function(PP) {
      return AP(this, PP).has(PP)
    }
  },
  7459: (PP, JP, RP) => {
    var AP = RP(7436);
    PP.exports = function(PP, JP) {
      var RP = AP(this, PP),
        fP = RP.size;
      return RP.set(PP, JP), this.size += RP.size == fP ? 0 : 1, this
    }
  },
  7732: PP => {
    PP.exports = function(PP) {
      var JP = -1,
        RP = Array(PP.size);
      return PP.forEach((function(PP, AP) {
        RP[++JP] = [AP, PP]
      })), RP
    }
  },
  7887: PP => {
    PP.exports = function(PP, JP) {
      return function(RP) {
        return null != RP && (RP[PP] === JP && (void 0 !== JP || PP in Object(RP)))
      }
    }
  },
  7301: (PP, JP, RP) => {
    var AP = RP(7303);
    PP.exports = function(PP) {
      var JP = AP(PP, (function(PP) {
          return 500 === RP.size && RP.clear(), PP
        })),
        RP = JP.cache;
      return JP
    }
  },
  7323: (PP, JP, RP) => {
    var AP = RP(7325)(Object, "create");
    PP.exports = AP
  },
  7843: (PP, JP, RP) => {
    var AP = RP(7845)(Object.keys, Object);
    PP.exports = AP
  },
  7829: (PP, JP, RP) => {
    PP = RP.nmd(PP);
    var AP = RP(7204),
      fP = JP && !JP.nodeType && JP,
      sP = fP && PP && !PP.nodeType && PP,
      SP = sP && sP.exports === fP && AP.process,
      GP = function() {
        try {
          var PP = sP && sP.require && sP.require("util").types;
          return PP || SP && SP.binding && SP.binding("util")
        } catch (JP) {}
      }();
    PP.exports = GP
  },
  7238: PP => {
    var JP = Object.prototype.toString;
    PP.exports = function(PP) {
      return JP.call(PP)
    }
  },
  7845: PP => {
    PP.exports = function(PP, JP) {
      return function(RP) {
        return PP(JP(RP))
      }
    }
  },
  8002: (PP, JP, RP) => {
    var AP = RP(8009),
      fP = Math.max;
    PP.exports = function(PP, JP, RP) {
      return JP = fP(void 0 === JP ? PP.length - 1 : JP, 0),
        function() {
          for (var sP = arguments, SP = -1, GP = fP(sP.length - JP, 0), lP = Array(GP); ++SP < GP;) lP[SP] = sP[JP + SP];
          SP = -1;
          for (var wP = Array(JP + 1); ++SP < JP;) wP[SP] = sP[SP];
          return wP[JP] = RP(lP), AP(PP, this, wP)
        }
    }
  },
  7196: (PP, JP, RP) => {
    var AP = RP(7204),
      fP = "object" == typeof self && self && self.Object === Object && self,
      sP = AP || fP || Function("return this")();
    PP.exports = sP
  },
  7698: PP => {
    PP.exports = function(PP) {
      return this.__data__.set(PP, "__lodash_hash_undefined__"), this
    }
  },
  7700: PP => {
    PP.exports = function(PP) {
      return this.__data__.has(PP)
    }
  },
  7738: PP => {
    PP.exports = function(PP) {
      var JP = -1,
        RP = Array(PP.size);
      return PP.forEach((function(PP) {
        RP[++JP] = PP
      })), RP
    }
  },
  8018: (PP, JP, RP) => {
    var AP = RP(8022),
      fP = RP(8035)(AP);
    PP.exports = fP
  },
  8035: PP => {
    var JP = Date.now;
    PP.exports = function(PP) {
      var RP = 0,
        AP = 0;
      return function() {
        var fP = JP(),
          sP = 16 - (fP - AP);
        if (AP = fP, sP > 0) {
          if (++RP >= 800) return arguments[0]
        } else RP = 0;
        return PP.apply(void 0, arguments)
      }
    }
  },
  7644: (PP, JP, RP) => {
    var AP = RP(7386);
    PP.exports = function() {
      this.__data__ = new AP, this.size = 0
    }
  },
  7653: PP => {
    PP.exports = function(PP) {
      var JP = this.__data__,
        RP = JP.delete(PP);
      return this.size = JP.size, RP
    }
  },
  7655: PP => {
    PP.exports = function(PP) {
      return this.__data__.get(PP)
    }
  },
  7660: PP => {
    PP.exports = function(PP) {
      return this.__data__.has(PP)
    }
  },
  7667: (PP, JP, RP) => {
    var AP = RP(7386),
      fP = RP(7420),
      sP = RP(7305);
    PP.exports = function(PP, JP) {
      var RP = this.__data__;
      if (RP instanceof AP) {
        var SP = RP.__data__;
        if (!fP || SP.length < 199) return SP.push([PP, JP]), this.size = ++RP.size, this;
        RP = this.__data__ = new sP(SP)
      }
      return RP.set(PP, JP), this.size = RP.size, this
    }
  },
  8109: PP => {
    PP.exports = function(PP, JP, RP) {
      for (var AP = RP - 1, fP = PP.length; ++AP < fP;)
        if (PP[AP] === JP) return AP;
      return -1
    }
  },
  8172: (PP, JP, RP) => {
    var AP = RP(8177),
      fP = RP(8167),
      sP = RP(8182);
    PP.exports = function(PP) {
      return fP(PP) ? sP(PP) : AP(PP)
    }
  },
  7293: (PP, JP, RP) => {
    var AP = RP(7301),
      fP = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
      sP = /\\(\\)?/g,
      SP = AP((function(PP) {
        var JP = [];
        return 46 === PP.charCodeAt(0) && JP.push(""), PP.replace(fP, (function(PP, RP, AP, fP) {
          JP.push(AP ? fP.replace(sP, "$1") : RP || PP)
        })), JP
      }));
    PP.exports = SP
  },
  7480: (PP, JP, RP) => {
    var AP = RP(7215);
    PP.exports = function(PP) {
      if ("string" == typeof PP || AP(PP)) return PP;
      var JP = PP + "";
      return "0" == JP && 1 / PP == -1 / 0 ? "-0" : JP
    }
  },
  7345: PP => {
    var JP = Function.prototype.toString;
    PP.exports = function(PP) {
      if (null != PP) {
        try {
          return JP.call(PP)
        } catch (RP) {}
        try {
          return PP + ""
        } catch (RP) {}
      }
      return ""
    }
  },
  7213: PP => {
    var JP = /\s/;
    PP.exports = function(PP) {
      for (var RP = PP.length; RP-- && JP.test(PP.charAt(RP)););
      return RP
    }
  },
  8182: PP => {
    var JP = "\\ud800-\\udfff",
      RP = "[" + JP + "]",
      AP = "[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]",
      fP = "\\ud83c[\\udffb-\\udfff]",
      sP = "[^" + JP + "]",
      SP = "(?:\\ud83c[\\udde6-\\uddff]){2}",
      GP = "[\\ud800-\\udbff][\\udc00-\\udfff]",
      lP = "(?:" + AP + "|" + fP + ")" + "?",
      wP = "[\\ufe0e\\ufe0f]?",
      IP = wP + lP + ("(?:\\u200d(?:" + [sP, SP, GP].join("|") + ")" + wP + lP + ")*"),
      gP = "(?:" + [sP + AP + "?", AP, SP, GP, RP].join("|") + ")",
      jP = RegExp(fP + "(?=" + fP + ")|" + gP + IP, "g");
    PP.exports = function(PP) {
      return PP.match(jP) || []
    }
  },
  8026: PP => {
    PP.exports = function(PP) {
      return function() {
        return PP
      }
    }
  },
  7174: (PP, JP, RP) => {
    var AP = RP(7181),
      fP = RP(7190),
      sP = RP(7206),
      SP = Math.max,
      GP = Math.min;
    PP.exports = function(PP, JP, RP) {
      var lP, wP, IP, gP, jP, vP, yP = 0,
        zP = !1,
        pP = !1,
        xP = !0;
      if ("function" != typeof PP) throw new TypeError("Expected a function");

      function LP(JP) {
        var RP = lP,
          AP = wP;
        return lP = wP = void 0, yP = JP, gP = PP.apply(AP, RP)
      }

      function HP(PP) {
        var RP = PP - vP;
        return void 0 === vP || RP >= JP || RP < 0 || pP && PP - yP >= IP
      }

      function ZP() {
        var PP = fP();
        if (HP(PP)) return nP(PP);
        jP = setTimeout(ZP, function(PP) {
          var RP = JP - (PP - vP);
          return pP ? GP(RP, IP - (PP - yP)) : RP
        }(PP))
      }

      function nP(PP) {
        return jP = void 0, xP && lP ? LP(PP) : (lP = wP = void 0, gP)
      }

      function DP() {
        var PP = fP(),
          RP = HP(PP);
        if (lP = arguments, wP = this, vP = PP, RP) {
          if (void 0 === jP) return function(PP) {
            return yP = PP, jP = setTimeout(ZP, JP), zP ? LP(PP) : gP
          }(vP);
          if (pP) return clearTimeout(jP), jP = setTimeout(ZP, JP), LP(vP)
        }
        return void 0 === jP && (jP = setTimeout(ZP, JP)), gP
      }
      return JP = sP(JP) || 0, AP(RP) && (zP = !!RP.leading, IP = (pP = "maxWait" in RP) ? SP(sP(RP.maxWait) || 0, JP) : IP, xP = "trailing" in RP ? !!RP.trailing : xP), DP.cancel = function() {
        void 0 !== jP && clearTimeout(jP), yP = 0, lP = vP = wP = jP = void 0
      }, DP.flush = function() {
        return void 0 === jP ? gP : nP(fP())
      }, DP
    }
  },
  7397: PP => {
    PP.exports = function(PP, JP) {
      return PP === JP || PP !== PP && JP !== JP
    }
  },
  8345: (PP, JP, RP) => {
    var AP = RP(8351),
      fP = RP(8356),
      sP = RP(7618),
      SP = RP(7259),
      GP = RP(7556);
    PP.exports = function(PP, JP, RP) {
      var lP = SP(PP) ? AP : fP;
      return RP && GP(PP, JP, RP) && (JP = void 0), lP(PP, sP(JP, 3))
    }
  },
  8417: (PP, JP, RP) => {
    var AP = RP(8423)(RP(8427));
    PP.exports = AP
  },
  8427: (PP, JP, RP) => {
    var AP = RP(8103),
      fP = RP(7618),
      sP = RP(8435),
      SP = Math.max;
    PP.exports = function(PP, JP, RP) {
      var GP = null == PP ? 0 : PP.length;
      if (!GP) return -1;
      var lP = null == RP ? 0 : sP(RP);
      return lP < 0 && (lP = SP(GP + lP, 0)), AP(PP, fP(JP, 3), lP)
    }
  },
  8282: (PP, JP, RP) => {
    var AP = RP(7592),
      fP = RP(8284);
    PP.exports = function(PP, JP) {
      return AP(fP(PP, JP), 1)
    }
  },
  7279: (PP, JP, RP) => {
    var AP = RP(7285);
    PP.exports = function(PP, JP, RP) {
      var fP = null == PP ? void 0 : AP(PP, JP);
      return void 0 === fP ? RP : fP
    }
  },
  7896: (PP, JP, RP) => {
    var AP = RP(7899),
      fP = RP(7903);
    PP.exports = function(PP, JP) {
      return null != PP && fP(PP, JP, AP)
    }
  },
  7911: PP => {
    PP.exports = function(PP) {
      return PP
    }
  },
  7605: (PP, JP, RP) => {
    var AP = RP(7607),
      fP = RP(7243),
      sP = Object.prototype,
      SP = sP.hasOwnProperty,
      GP = sP.propertyIsEnumerable,
      lP = AP(function() {
        return arguments
      }()) ? AP : function(PP) {
        return fP(PP) && SP.call(PP, "callee") && !GP.call(PP, "callee")
      };
    PP.exports = lP
  },
  7259: PP => {
    var JP = Array.isArray;
    PP.exports = JP
  },
  7564: (PP, JP, RP) => {
    var AP = RP(7331),
      fP = RP(7569);
    PP.exports = function(PP) {
      return null != PP && fP(PP.length) && !AP(PP)
    }
  },
  8394: (PP, JP, RP) => {
    var AP = RP(7222),
      fP = RP(7243);
    PP.exports = function(PP) {
      return !0 === PP || !1 === PP || fP(PP) && "[object Boolean]" == AP(PP)
    }
  },
  7797: (PP, JP, RP) => {
    PP = RP.nmd(PP);
    var AP = RP(7196),
      fP = RP(7805),
      sP = JP && !JP.nodeType && JP,
      SP = sP && PP && !PP.nodeType && PP,
      GP = SP && SP.exports === sP ? AP.Ig : void 0,
      lP = (GP ? GP.isBuffer : void 0) || fP;
    PP.exports = lP
  },
  8290: (PP, JP, RP) => {
    var AP = RP(7676);
    PP.exports = function(PP, JP) {
      return AP(PP, JP)
    }
  },
  7331: (PP, JP, RP) => {
    var AP = RP(7222),
      fP = RP(7181);
    PP.exports = function(PP) {
      if (!fP(PP)) return !1;
      var JP = AP(PP);
      return "[object Function]" == JP || "[object GeneratorFunction]" == JP || "[object AsyncFunction]" == JP || "[object Proxy]" == JP
    }
  },
  7569: PP => {
    PP.exports = function(PP) {
      return "number" == typeof PP && PP > -1 && PP % 1 == 0 && PP <= 9007199254740991
    }
  },
  7268: (PP, JP, RP) => {
    var AP = RP(7273);
    PP.exports = function(PP) {
      return AP(PP) && PP != +PP
    }
  },
  7484: PP => {
    PP.exports = function(PP) {
      return null == PP
    }
  },
  7273: (PP, JP, RP) => {
    var AP = RP(7222),
      fP = RP(7243);
    PP.exports = function(PP) {
      return "number" == typeof PP || fP(PP) && "[object Number]" == AP(PP)
    }
  },
  7181: PP => {
    PP.exports = function(PP) {
      var JP = typeof PP;
      return null != PP && ("object" == JP || "function" == JP)
    }
  },
  7243: PP => {
    PP.exports = function(PP) {
      return null != PP && "object" == typeof PP
    }
  },
  8383: (PP, JP, RP) => {
    var AP = RP(7222),
      fP = RP(8390),
      sP = RP(7243),
      SP = Function.prototype,
      GP = Object.prototype,
      lP = SP.toString,
      wP = GP.hasOwnProperty,
      IP = lP.call(Object);
    PP.exports = function(PP) {
      if (!sP(PP) || "[object Object]" != AP(PP)) return !1;
      var JP = fP(PP);
      if (null === JP) return !0;
      var RP = wP.call(JP, "constructor") && JP.constructor;
      return "function" == typeof RP && RP instanceof RP && lP.call(RP) == IP
    }
  },
  7256: (PP, JP, RP) => {
    var AP = RP(7222),
      fP = RP(7259),
      sP = RP(7243);
    PP.exports = function(PP) {
      return "string" == typeof PP || !fP(PP) && sP(PP) && "[object String]" == AP(PP)
    }
  },
  7215: (PP, JP, RP) => {
    var AP = RP(7222),
      fP = RP(7243);
    PP.exports = function(PP) {
      return "symbol" == typeof PP || fP(PP) && "[object Symbol]" == AP(PP)
    }
  },
  7814: (PP, JP, RP) => {
    var AP = RP(7819),
      fP = RP(7827),
      sP = RP(7829),
      SP = sP && sP.isTypedArray,
      GP = SP ? fP(SP) : AP;
    PP.exports = GP
  },
  7780: (PP, JP, RP) => {
    var AP = RP(7784),
      fP = RP(7831),
      sP = RP(7564);
    PP.exports = function(PP) {
      return sP(PP) ? AP(PP) : fP(PP)
    }
  },
  8378: PP => {
    PP.exports = function(PP) {
      var JP = null == PP ? 0 : PP.length;
      return JP ? PP[JP - 1] : void 0
    }
  },
  8284: (PP, JP, RP) => {
    var AP = RP(7476),
      fP = RP(7618),
      sP = RP(7936),
      SP = RP(7259);
    PP.exports = function(PP, JP) {
      return (SP(PP) ? AP : sP)(PP, fP(JP, 3))
    }
  },
  8334: (PP, JP, RP) => {
    var AP = RP(8336),
      fP = RP(7953),
      sP = RP(7618);
    PP.exports = function(PP, JP) {
      var RP = {};
      return JP = sP(JP, 3), fP(PP, (function(PP, fP, sP) {
        AP(RP, fP, JP(PP, fP, sP))
      })), RP
    }
  },
  8250: (PP, JP, RP) => {
    var AP = RP(8258),
      fP = RP(8262),
      sP = RP(7911);
    PP.exports = function(PP) {
      return PP && PP.length ? AP(PP, sP, fP) : void 0
    }
  },
  7303: (PP, JP, RP) => {
    var AP = RP(7305);

    function fP(PP, JP) {
      if ("function" != typeof PP || null != JP && "function" != typeof JP) throw new TypeError("Expected a function");
      var RP = function() {
        var AP = arguments,
          fP = JP ? JP.apply(this, AP) : AP[0],
          sP = RP.cache;
        if (sP.has(fP)) return sP.get(fP);
        var SP = PP.apply(this, AP);
        return RP.cache = sP.set(fP, SP) || sP, SP
      };
      return RP.cache = new(fP.Cache || AP), RP
    }
    fP.Cache = AP, PP.exports = fP
  },
  8267: (PP, JP, RP) => {
    var AP = RP(8258),
      fP = RP(8274),
      sP = RP(7911);
    PP.exports = function(PP) {
      return PP && PP.length ? AP(PP, sP, fP) : void 0
    }
  },
  8127: PP => {
    PP.exports = function() {}
  },
  7190: (PP, JP, RP) => {
    var AP = RP(7196);
    PP.exports = function() {
      return AP.Date.now()
    }
  },
  7919: (PP, JP, RP) => {
    var AP = RP(7925),
      fP = RP(7929),
      sP = RP(7290),
      SP = RP(7480);
    PP.exports = function(PP) {
      return sP(PP) ? AP(SP(PP)) : fP(PP)
    }
  },
  7534: (PP, JP, RP) => {
    var AP = RP(7542)();
    PP.exports = AP
  },
  8402: (PP, JP, RP) => {
    var AP = RP(7704),
      fP = RP(7618),
      sP = RP(8404),
      SP = RP(7259),
      GP = RP(7556);
    PP.exports = function(PP, JP, RP) {
      var lP = SP(PP) ? AP : sP;
      return RP && GP(PP, JP, RP) && (JP = void 0), lP(PP, fP(JP, 3))
    }
  },
  7588: (PP, JP, RP) => {
    var AP = RP(7592),
      fP = RP(7611),
      sP = RP(7993),
      SP = RP(7556),
      GP = sP((function(PP, JP) {
        if (null == PP) return [];
        var RP = JP.length;
        return RP > 1 && SP(PP, JP[0], JP[1]) ? JP = [] : RP > 2 && SP(JP[0], JP[1], JP[2]) && (JP = [JP[0]]), fP(PP, AP(JP, 1), [])
      }));
    PP.exports = GP
  },
  7775: PP => {
    PP.exports = function() {
      return []
    }
  },
  7805: PP => {
    PP.exports = function() {
      return !1
    }
  },
  7165: (PP, JP, RP) => {
    var AP = RP(7174),
      fP = RP(7181);
    PP.exports = function(PP, JP, RP) {
      var sP = !0,
        SP = !0;
      if ("function" != typeof PP) throw new TypeError("Expected a function");
      return fP(RP) && (sP = "leading" in RP ? !!RP.leading : sP, SP = "trailing" in RP ? !!RP.trailing : SP), AP(PP, JP, {
        leading: sP,
        maxWait: JP,
        trailing: SP
      })
    }
  },
  7586: (PP, JP, RP) => {
    var AP = RP(7206),
      fP = 1 / 0;
    PP.exports = function(PP) {
      return PP ? (PP = AP(PP)) === fP || PP === -1 / 0 ? 17976931348623157e292 * (PP < 0 ? -1 : 1) : PP === PP ? PP : 0 : 0 === PP ? PP : 0
    }
  },
  8435: (PP, JP, RP) => {
    var AP = RP(7586);
    PP.exports = function(PP) {
      var JP = AP(PP),
        RP = JP % 1;
      return JP === JP ? RP ? JP - RP : JP : 0
    }
  },
  7206: (PP, JP, RP) => {
    var AP = RP(7211),
      fP = RP(7181),
      sP = RP(7215),
      SP = /^[-+]0x[0-9a-f]+$/i,
      GP = /^0b[01]+$/i,
      lP = /^0o[0-7]+$/i,
      wP = parseInt;
    PP.exports = function(PP) {
      if ("number" == typeof PP) return PP;
      if (sP(PP)) return NaN;
      if (fP(PP)) {
        var JP = "function" == typeof PP.valueOf ? PP.valueOf() : PP;
        PP = fP(JP) ? JP + "" : JP
      }
      if ("string" != typeof PP) return 0 === PP ? PP : +PP;
      PP = AP(PP);
      var RP = GP.test(PP);
      return RP || lP.test(PP) ? wP(PP.slice(2), RP ? 2 : 8) : SP.test(PP) ? NaN : +PP
    }
  },
  7461: (PP, JP, RP) => {
    var AP = RP(7467);
    PP.exports = function(PP) {
      return null == PP ? "" : AP(PP)
    }
  },
  8077: (PP, JP, RP) => {
    var AP = RP(7618),
      fP = RP(8084);
    PP.exports = function(PP, JP) {
      return PP && PP.length ? fP(PP, AP(JP, 2)) : []
    }
  },
  8146: (PP, JP, RP) => {
    var AP = RP(8153)("toUpperCase");
    PP.exports = AP
  },
  8210: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => cJ
    });
    var AP = RP(71),
      fP = RP(7046),
      sP = RP.n(fP);
    const {
      getOwnPropertyNames: SP,
      getOwnPropertySymbols: GP
    } = Object, {
      hasOwnProperty: lP
    } = Object.prototype;

    function wP(PP, JP) {
      return function(RP, AP, fP) {
        return PP(RP, AP, fP) && JP(RP, AP, fP)
      }
    }

    function IP(PP) {
      return function(JP, RP, AP) {
        if (!JP || !RP || "object" !== typeof JP || "object" !== typeof RP) return PP(JP, RP, AP);
        const {
          cache: fP
        } = AP, sP = fP.get(JP), SP = fP.get(RP);
        if (sP && SP) return sP === RP && SP === JP;
        fP.set(JP, RP), fP.set(RP, JP);
        const GP = PP(JP, RP, AP);
        return fP.delete(JP), fP.delete(RP), GP
      }
    }

    function gP(PP) {
      return SP(PP).concat(GP(PP))
    }
    const jP = Object.hasOwn || ((PP, JP) => lP.call(PP, JP));

    function vP(PP, JP) {
      return PP === JP || !PP && !JP && PP !== PP && JP !== JP
    }
    const {
      getOwnPropertyDescriptor: yP,
      keys: zP
    } = Object;

    function pP(PP, JP) {
      return PP.byteLength === JP.byteLength && mP(new Uint8Array(PP), new Uint8Array(JP))
    }

    function xP(PP, JP, RP) {
      let AP = PP.length;
      if (JP.length !== AP) return !1;
      for (; AP-- > 0;)
        if (!RP.equals(PP[AP], JP[AP], AP, AP, PP, JP, RP)) return !1;
      return !0
    }

    function LP(PP, JP) {
      return PP.byteLength === JP.byteLength && mP(new Uint8Array(PP.buffer, PP.byteOffset, PP.byteLength), new Uint8Array(JP.buffer, JP.byteOffset, JP.byteLength))
    }

    function HP(PP, JP) {
      return vP(PP.getTime(), JP.getTime())
    }

    function ZP(PP, JP) {
      return PP.name === JP.name && PP.message === JP.message && PP.cause === JP.cause && PP.stack === JP.stack
    }

    function nP(PP, JP) {
      return PP === JP
    }

    function DP(PP, JP, RP) {
      const AP = PP.size;
      if (AP !== JP.size) return !1;
      if (!AP) return !0;
      const fP = new Array(AP),
        sP = PP.entries();
      let SP, GP, lP = 0;
      for (;
        (SP = sP.next()) && !SP.done;) {
        const AP = JP.entries();
        let sP = !1,
          wP = 0;
        for (;
          (GP = AP.next()) && !GP.done;) {
          if (fP[wP]) {
            wP++;
            continue
          }
          const AP = SP.value,
            IP = GP.value;
          if (RP.equals(AP[0], IP[0], lP, wP, PP, JP, RP) && RP.equals(AP[1], IP[1], AP[0], IP[0], PP, JP, RP)) {
            sP = fP[wP] = !0;
            break
          }
          wP++
        }
        if (!sP) return !1;
        lP++
      }
      return !0
    }
    const TP = vP;

    function hP(PP, JP, RP) {
      const AP = zP(PP);
      let fP = AP.length;
      if (zP(JP).length !== fP) return !1;
      for (; fP-- > 0;)
        if (!rP(PP, JP, RP, AP[fP])) return !1;
      return !0
    }

    function aP(PP, JP, RP) {
      const AP = gP(PP);
      let fP, sP, SP, GP = AP.length;
      if (gP(JP).length !== GP) return !1;
      for (; GP-- > 0;) {
        if (fP = AP[GP], !rP(PP, JP, RP, fP)) return !1;
        if (sP = yP(PP, fP), SP = yP(JP, fP), (sP || SP) && (!sP || !SP || sP.configurable !== SP.configurable || sP.enumerable !== SP.enumerable || sP.writable !== SP.writable)) return !1
      }
      return !0
    }

    function YP(PP, JP) {
      return vP(PP.valueOf(), JP.valueOf())
    }

    function iP(PP, JP) {
      return PP.source === JP.source && PP.flags === JP.flags
    }

    function WP(PP, JP, RP) {
      const AP = PP.size;
      if (AP !== JP.size) return !1;
      if (!AP) return !0;
      const fP = new Array(AP),
        sP = PP.values();
      let SP, GP;
      for (;
        (SP = sP.next()) && !SP.done;) {
        const AP = JP.values();
        let sP = !1,
          lP = 0;
        for (;
          (GP = AP.next()) && !GP.done;) {
          if (!fP[lP] && RP.equals(SP.value, GP.value, SP.value, GP.value, PP, JP, RP)) {
            sP = fP[lP] = !0;
            break
          }
          lP++
        }
        if (!sP) return !1
      }
      return !0
    }

    function mP(PP, JP) {
      let RP = PP.byteLength;
      if (JP.byteLength !== RP || PP.byteOffset !== JP.byteOffset) return !1;
      for (; RP-- > 0;)
        if (PP[RP] !== JP[RP]) return !1;
      return !0
    }

    function OP(PP, JP) {
      return PP.hostname === JP.hostname && PP.pathname === JP.pathname && PP.protocol === JP.protocol && PP.port === JP.port && PP.hash === JP.hash && PP.username === JP.username && PP.password === JP.password
    }

    function rP(PP, JP, RP, AP) {
      return !("_owner" !== AP && "__o" !== AP && "__v" !== AP || !PP.$$typeof && !JP.$$typeof) || jP(JP, AP) && RP.equals(PP[AP], JP[AP], AP, AP, PP, JP, RP)
    }
    const XP = {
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
      oP = Object.prototype.toString;

    function NP(PP) {
      let {
        areArrayBuffersEqual: JP,
        areArraysEqual: RP,
        areDataViewsEqual: AP,
        areDatesEqual: fP,
        areErrorsEqual: sP,
        areFunctionsEqual: SP,
        areMapsEqual: GP,
        areNumbersEqual: lP,
        areObjectsEqual: wP,
        arePrimitiveWrappersEqual: IP,
        areRegExpsEqual: gP,
        areSetsEqual: jP,
        areTypedArraysEqual: vP,
        areUrlsEqual: yP,
        unknownTagComparators: zP
      } = PP;
      return function(PP, pP, xP) {
        if (PP === pP) return !0;
        if (null == PP || null == pP) return !1;
        const LP = typeof PP;
        if (LP !== typeof pP) return !1;
        if ("object" !== LP) return "number" === LP ? lP(PP, pP, xP) : "function" === LP && SP(PP, pP, xP);
        const HP = PP.constructor;
        if (HP !== pP.constructor) return !1;
        if (HP === Object) return wP(PP, pP, xP);
        if (Array.isArray(PP)) return RP(PP, pP, xP);
        if (HP === Date) return fP(PP, pP, xP);
        if (HP === RegExp) return gP(PP, pP, xP);
        if (HP === Map) return GP(PP, pP, xP);
        if (HP === Set) return jP(PP, pP, xP);
        const ZP = oP.call(PP);
        if ("[object Date]" === ZP) return fP(PP, pP, xP);
        if ("[object RegExp]" === ZP) return gP(PP, pP, xP);
        if ("[object Map]" === ZP) return GP(PP, pP, xP);
        if ("[object Set]" === ZP) return jP(PP, pP, xP);
        if ("[object Object]" === ZP) return "function" !== typeof PP.then && "function" !== typeof pP.then && wP(PP, pP, xP);
        if ("[object URL]" === ZP) return yP(PP, pP, xP);
        if ("[object Error]" === ZP) return sP(PP, pP, xP);
        if ("[object Arguments]" === ZP) return wP(PP, pP, xP);
        if (XP[ZP]) return vP(PP, pP, xP);
        if ("[object ArrayBuffer]" === ZP) return JP(PP, pP, xP);
        if ("[object DataView]" === ZP) return AP(PP, pP, xP);
        if ("[object Boolean]" === ZP || "[object Number]" === ZP || "[object String]" === ZP) return IP(PP, pP, xP);
        if (zP) {
          let JP = zP[ZP];
          if (!JP) {
            const RP = null != (nP = PP) ? nP[Symbol.toStringTag] : void 0;
            RP && (JP = zP[RP])
          }
          if (JP) return JP(PP, pP, xP)
        }
        var nP;
        return !1
      }
    }
    const cP = FP();
    FP({
      strict: !0
    }), FP({
      circular: !0
    }), FP({
      circular: !0,
      strict: !0
    }), FP({
      createInternalComparator: () => vP
    }), FP({
      strict: !0,
      createInternalComparator: () => vP
    }), FP({
      circular: !0,
      createInternalComparator: () => vP
    }), FP({
      circular: !0,
      createInternalComparator: () => vP,
      strict: !0
    });

    function FP() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        circular: JP = !1,
        createInternalComparator: RP,
        createState: AP,
        strict: fP = !1
      } = PP, sP = function(PP) {
        let {
          circular: JP,
          createCustomConfig: RP,
          strict: AP
        } = PP, fP = {
          areArrayBuffersEqual: pP,
          areArraysEqual: AP ? aP : xP,
          areDataViewsEqual: LP,
          areDatesEqual: HP,
          areErrorsEqual: ZP,
          areFunctionsEqual: nP,
          areMapsEqual: AP ? wP(DP, aP) : DP,
          areNumbersEqual: TP,
          areObjectsEqual: AP ? aP : hP,
          arePrimitiveWrappersEqual: YP,
          areRegExpsEqual: iP,
          areSetsEqual: AP ? wP(WP, aP) : WP,
          areTypedArraysEqual: AP ? wP(mP, aP) : mP,
          areUrlsEqual: OP,
          unknownTagComparators: void 0
        };
        if (RP && (fP = Object.assign({}, fP, RP(fP))), JP) {
          const PP = IP(fP.areArraysEqual),
            JP = IP(fP.areMapsEqual),
            RP = IP(fP.areObjectsEqual),
            AP = IP(fP.areSetsEqual);
          fP = Object.assign({}, fP, {
            areArraysEqual: PP,
            areMapsEqual: JP,
            areObjectsEqual: RP,
            areSetsEqual: AP
          })
        }
        return fP
      }(PP), SP = NP(sP);
      var GP;
      return function(PP) {
        let {
          circular: JP,
          comparator: RP,
          createState: AP,
          equals: fP,
          strict: sP
        } = PP;
        if (AP) return function(PP, SP) {
          const {
            cache: GP = (JP ? new WeakMap : void 0),
            meta: lP
          } = AP();
          return RP(PP, SP, {
            cache: GP,
            equals: fP,
            meta: lP,
            strict: sP
          })
        };
        if (JP) return function(PP, JP) {
          return RP(PP, JP, {
            cache: new WeakMap,
            equals: fP,
            meta: void 0,
            strict: sP
          })
        };
        const SP = {
          cache: void 0,
          equals: fP,
          meta: void 0,
          strict: sP
        };
        return function(PP, JP) {
          return RP(PP, JP, SP)
        }
      }({
        circular: JP,
        comparator: SP,
        createState: AP,
        equals: RP ? RP(SP) : (GP = SP, function(PP, JP, RP, AP, fP, sP, SP) {
          return GP(PP, JP, SP)
        }),
        strict: fP
      })
    }

    function kP(PP) {
      var JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        RP = -1;
      requestAnimationFrame((function AP(fP) {
        RP < 0 && (RP = fP), fP - RP > JP ? (PP(fP), RP = -1) : function(PP) {
          "undefined" !== typeof requestAnimationFrame && requestAnimationFrame(PP)
        }(AP)
      }))
    }

    function qP(PP) {
      return qP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, qP(PP)
    }

    function eP(PP) {
      return function(PP) {
        if (Array.isArray(PP)) return PP
      }(PP) || function(PP) {
        if ("undefined" !== typeof Symbol && null != PP[Symbol.iterator] || null != PP["@@iterator"]) return Array.from(PP)
      }(PP) || function(PP, JP) {
        if (!PP) return;
        if ("string" === typeof PP) return dP(PP, JP);
        var RP = Object.prototype.toString.call(PP).slice(8, -1);
        "Object" === RP && PP.constructor && (RP = PP.constructor.name);
        if ("Map" === RP || "Set" === RP) return Array.from(PP);
        if ("Arguments" === RP || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(RP)) return dP(PP, JP)
      }(PP) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function dP(PP, JP) {
      (null == JP || JP > PP.length) && (JP = PP.length);
      for (var RP = 0, AP = new Array(JP); RP < JP; RP++) AP[RP] = PP[RP];
      return AP
    }

    function KP() {
      var PP = function() {
          return null
        },
        JP = !1,
        RP = function RP(AP) {
          if (!JP) {
            if (Array.isArray(AP)) {
              if (!AP.length) return;
              var fP = eP(AP),
                sP = fP[0],
                SP = fP.slice(1);
              return "number" === typeof sP ? void kP(RP.bind(null, SP), sP) : (RP(sP), void kP(RP.bind(null, SP)))
            }
            "object" === qP(AP) && PP(AP), "function" === typeof AP && AP()
          }
        };
      return {
        stop: function() {
          JP = !0
        },
        start: function(PP) {
          JP = !1, RP(PP)
        },
        subscribe: function(JP) {
          return PP = JP,
            function() {
              PP = function() {
                return null
              }
            }
        }
      }
    }

    function BP(PP) {
      return BP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, BP(PP)
    }

    function QP(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function CP(PP) {
      for (var JP = 1; JP < arguments.length; JP++) {
        var RP = null != arguments[JP] ? arguments[JP] : {};
        JP % 2 ? QP(Object(RP), !0).forEach((function(JP) {
          MP(PP, JP, RP[JP])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : QP(Object(RP)).forEach((function(JP) {
          Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
        }))
      }
      return PP
    }

    function MP(PP, JP, RP) {
      return (JP = function(PP) {
        var JP = function(PP, JP) {
          if ("object" !== BP(PP) || null === PP) return PP;
          var RP = PP[Symbol.toPrimitive];
          if (void 0 !== RP) {
            var AP = RP.call(PP, JP || "default");
            if ("object" !== BP(AP)) return AP;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JP ? String : Number)(PP)
        }(PP, "string");
        return "symbol" === BP(JP) ? JP : String(JP)
      }(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }
    var UP = function(PP) {
        return PP
      },
      tP = function(PP, JP) {
        return Object.keys(JP).reduce((function(RP, AP) {
          return CP(CP({}, RP), {}, MP({}, AP, PP(AP, JP[AP])))
        }), {})
      },
      bP = function(PP, JP, RP) {
        return PP.map((function(PP) {
          return "".concat((AP = PP, AP.replace(/([A-Z])/g, (function(PP) {
            return "-".concat(PP.toLowerCase())
          }))), " ").concat(JP, "ms ").concat(RP);
          var AP
        })).join(",")
      };

    function VP(PP, JP) {
      return function(PP) {
        if (Array.isArray(PP)) return PP
      }(PP) || function(PP, JP) {
        var RP = null == PP ? null : "undefined" != typeof Symbol && PP[Symbol.iterator] || PP["@@iterator"];
        if (null != RP) {
          var AP, fP, sP, SP, GP = [],
            lP = !0,
            wP = !1;
          try {
            if (sP = (RP = RP.call(PP)).next, 0 === JP) {
              if (Object(RP) !== RP) return;
              lP = !1
            } else
              for (; !(lP = (AP = sP.call(RP)).done) && (GP.push(AP.value), GP.length !== JP); lP = !0);
          } catch (PP) {
            wP = !0, fP = PP
          } finally {
            try {
              if (!lP && null != RP.return && (SP = RP.return(), Object(SP) !== SP)) return
            } finally {
              if (wP) throw fP
            }
          }
          return GP
        }
      }(PP, JP) || uP(PP, JP) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function EP(PP) {
      return function(PP) {
        if (Array.isArray(PP)) return PJ(PP)
      }(PP) || function(PP) {
        if ("undefined" !== typeof Symbol && null != PP[Symbol.iterator] || null != PP["@@iterator"]) return Array.from(PP)
      }(PP) || uP(PP) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function uP(PP, JP) {
      if (PP) {
        if ("string" === typeof PP) return PJ(PP, JP);
        var RP = Object.prototype.toString.call(PP).slice(8, -1);
        return "Object" === RP && PP.constructor && (RP = PP.constructor.name), "Map" === RP || "Set" === RP ? Array.from(PP) : "Arguments" === RP || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(RP) ? PJ(PP, JP) : void 0
      }
    }

    function PJ(PP, JP) {
      (null == JP || JP > PP.length) && (JP = PP.length);
      for (var RP = 0, AP = new Array(JP); RP < JP; RP++) AP[RP] = PP[RP];
      return AP
    }
    var JJ = 1e-4,
      RJ = function(PP, JP) {
        return [0, 3 * PP, 3 * JP - 6 * PP, 3 * PP - 3 * JP + 1]
      },
      AJ = function(PP, JP) {
        return PP.map((function(PP, RP) {
          return PP * Math.pow(JP, RP)
        })).reduce((function(PP, JP) {
          return PP + JP
        }))
      },
      fJ = function(PP, JP) {
        return function(RP) {
          var AP = RJ(PP, JP);
          return AJ(AP, RP)
        }
      },
      sJ = function() {
        for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
        var AP = JP[0],
          fP = JP[1],
          sP = JP[2],
          SP = JP[3];
        if (1 === JP.length) switch (JP[0]) {
          case "linear":
            AP = 0, fP = 0, sP = 1, SP = 1;
            break;
          case "ease":
            AP = .25, fP = .1, sP = .25, SP = 1;
            break;
          case "ease-in":
            AP = .42, fP = 0, sP = 1, SP = 1;
            break;
          case "ease-out":
            AP = .42, fP = 0, sP = .58, SP = 1;
            break;
          case "ease-in-out":
            AP = 0, fP = 0, sP = .58, SP = 1;
            break;
          default:
            var GP = JP[0].split("(");
            if ("cubic-bezier" === GP[0] && 4 === GP[1].split(")")[0].split(",").length) {
              var lP = VP(GP[1].split(")")[0].split(",").map((function(PP) {
                return parseFloat(PP)
              })), 4);
              AP = lP[0], fP = lP[1], sP = lP[2], SP = lP[3]
            }
        } [AP, sP, fP, SP].every((function(PP) {
          return "number" === typeof PP && PP >= 0 && PP <= 1
        }));
        var wP, IP, gP = fJ(AP, sP),
          jP = fJ(fP, SP),
          vP = (wP = AP, IP = sP, function(PP) {
            var JP = RJ(wP, IP),
              RP = [].concat(EP(JP.map((function(PP, JP) {
                return PP * JP
              })).slice(1)), [0]);
            return AJ(RP, PP)
          }),
          yP = function(PP) {
            for (var JP, RP = PP > 1 ? 1 : PP, AP = RP, fP = 0; fP < 8; ++fP) {
              var sP = gP(AP) - RP,
                SP = vP(AP);
              if (Math.abs(sP - RP) < JJ || SP < JJ) return jP(AP);
              AP = (JP = AP - sP / SP) > 1 ? 1 : JP < 0 ? 0 : JP
            }
            return jP(AP)
          };
        return yP.isStepper = !1, yP
      },
      SJ = function() {
        for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
        var AP = JP[0];
        if ("string" === typeof AP) switch (AP) {
          case "ease":
          case "ease-in-out":
          case "ease-out":
          case "ease-in":
          case "linear":
            return sJ(AP);
          case "spring":
            return function() {
              var PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                JP = PP.stiff,
                RP = void 0 === JP ? 100 : JP,
                AP = PP.damping,
                fP = void 0 === AP ? 8 : AP,
                sP = PP.dt,
                SP = void 0 === sP ? 17 : sP,
                GP = function(PP, JP, AP) {
                  var sP = AP + (-(PP - JP) * RP - AP * fP) * SP / 1e3,
                    GP = AP * SP / 1e3 + PP;
                  return Math.abs(GP - JP) < JJ && Math.abs(sP) < JJ ? [JP, 0] : [GP, sP]
                };
              return GP.isStepper = !0, GP.dt = SP, GP
            }();
          default:
            if ("cubic-bezier" === AP.split("(")[0]) return sJ(AP)
        }
        return "function" === typeof AP ? AP : null
      };

    function GJ(PP) {
      return GJ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, GJ(PP)
    }

    function lJ(PP) {
      return function(PP) {
        if (Array.isArray(PP)) return yJ(PP)
      }(PP) || function(PP) {
        if ("undefined" !== typeof Symbol && null != PP[Symbol.iterator] || null != PP["@@iterator"]) return Array.from(PP)
      }(PP) || vJ(PP) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function wJ(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function IJ(PP) {
      for (var JP = 1; JP < arguments.length; JP++) {
        var RP = null != arguments[JP] ? arguments[JP] : {};
        JP % 2 ? wJ(Object(RP), !0).forEach((function(JP) {
          gJ(PP, JP, RP[JP])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : wJ(Object(RP)).forEach((function(JP) {
          Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
        }))
      }
      return PP
    }

    function gJ(PP, JP, RP) {
      return (JP = function(PP) {
        var JP = function(PP, JP) {
          if ("object" !== GJ(PP) || null === PP) return PP;
          var RP = PP[Symbol.toPrimitive];
          if (void 0 !== RP) {
            var AP = RP.call(PP, JP || "default");
            if ("object" !== GJ(AP)) return AP;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JP ? String : Number)(PP)
        }(PP, "string");
        return "symbol" === GJ(JP) ? JP : String(JP)
      }(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }

    function jJ(PP, JP) {
      return function(PP) {
        if (Array.isArray(PP)) return PP
      }(PP) || function(PP, JP) {
        var RP = null == PP ? null : "undefined" != typeof Symbol && PP[Symbol.iterator] || PP["@@iterator"];
        if (null != RP) {
          var AP, fP, sP, SP, GP = [],
            lP = !0,
            wP = !1;
          try {
            if (sP = (RP = RP.call(PP)).next, 0 === JP) {
              if (Object(RP) !== RP) return;
              lP = !1
            } else
              for (; !(lP = (AP = sP.call(RP)).done) && (GP.push(AP.value), GP.length !== JP); lP = !0);
          } catch (PP) {
            wP = !0, fP = PP
          } finally {
            try {
              if (!lP && null != RP.return && (SP = RP.return(), Object(SP) !== SP)) return
            } finally {
              if (wP) throw fP
            }
          }
          return GP
        }
      }(PP, JP) || vJ(PP, JP) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function vJ(PP, JP) {
      if (PP) {
        if ("string" === typeof PP) return yJ(PP, JP);
        var RP = Object.prototype.toString.call(PP).slice(8, -1);
        return "Object" === RP && PP.constructor && (RP = PP.constructor.name), "Map" === RP || "Set" === RP ? Array.from(PP) : "Arguments" === RP || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(RP) ? yJ(PP, JP) : void 0
      }
    }

    function yJ(PP, JP) {
      (null == JP || JP > PP.length) && (JP = PP.length);
      for (var RP = 0, AP = new Array(JP); RP < JP; RP++) AP[RP] = PP[RP];
      return AP
    }
    var zJ = function(PP, JP, RP) {
        return PP + (JP - PP) * RP
      },
      pJ = function(PP) {
        return PP.from !== PP.to
      },
      xJ = function PP(JP, RP, AP) {
        var fP = tP((function(PP, RP) {
          if (pJ(RP)) {
            var AP = jJ(JP(RP.from, RP.to, RP.Yp), 2),
              fP = AP[0],
              sP = AP[1];
            return IJ(IJ({}, RP), {}, {
              from: fP,
              Yp: sP
            })
          }
          return RP
        }), RP);
        return AP < 1 ? tP((function(PP, JP) {
          return pJ(JP) ? IJ(IJ({}, JP), {}, {
            Yp: zJ(JP.Yp, fP[PP].Yp, AP),
            from: zJ(JP.from, fP[PP].from, AP)
          }) : JP
        }), RP) : PP(JP, fP, AP - 1)
      };
    const LJ = function(PP, JP, RP, AP, fP) {
      var sP, SP, GP, lP, wP = (sP = PP, SP = JP, [Object.keys(sP), Object.keys(SP)].reduce((function(PP, JP) {
          return PP.filter((function(PP) {
            return JP.includes(PP)
          }))
        }))),
        IP = wP.reduce((function(RP, AP) {
          return IJ(IJ({}, RP), {}, gJ({}, AP, [PP[AP], JP[AP]]))
        }), {}),
        gP = wP.reduce((function(RP, AP) {
          return IJ(IJ({}, RP), {}, gJ({}, AP, {
            from: PP[AP],
            Yp: 0,
            to: JP[AP]
          }))
        }), {}),
        jP = -1,
        vP = function() {
          return null
        };
      return vP = RP.isStepper ? function(AP) {
          GP || (GP = AP);
          var sP = (AP - GP) / RP.dt;
          gP = xJ(RP, gP, sP), fP(IJ(IJ(IJ({}, PP), JP), tP((function(PP, JP) {
            return JP.from
          }), gP))), GP = AP, Object.values(gP).filter(pJ).length && (jP = requestAnimationFrame(vP))
        } : function(sP) {
          lP || (lP = sP);
          var SP = (sP - lP) / AP,
            GP = tP((function(PP, JP) {
              return zJ.apply(void 0, lJ(JP).concat([RP(SP)]))
            }), IP);
          if (fP(IJ(IJ(IJ({}, PP), JP), GP)), SP < 1) jP = requestAnimationFrame(vP);
          else {
            var wP = tP((function(PP, JP) {
              return zJ.apply(void 0, lJ(JP).concat([RP(1)]))
            }), IP);
            fP(IJ(IJ(IJ({}, PP), JP), wP))
          }
        },
        function() {
          return requestAnimationFrame(vP),
            function() {
              cancelAnimationFrame(jP)
            }
        }
    };

    function HJ(PP) {
      return HJ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, HJ(PP)
    }
    var ZJ = ["children", "Yg", "duration", "attributeName", "easing", "isActive", "steps", "from", "to", "canBegin", "onAnimationEnd", "shouldReAnimate", "onAnimationReStart"];

    function nJ(PP, JP) {
      if (null == PP) return {};
      var RP, AP, fP = function(PP, JP) {
        if (null == PP) return {};
        var RP, AP, fP = {},
          sP = Object.keys(PP);
        for (AP = 0; AP < sP.length; AP++) RP = sP[AP], JP.indexOf(RP) >= 0 || (fP[RP] = PP[RP]);
        return fP
      }(PP, JP);
      if (Object.getOwnPropertySymbols) {
        var sP = Object.getOwnPropertySymbols(PP);
        for (AP = 0; AP < sP.length; AP++) RP = sP[AP], JP.indexOf(RP) >= 0 || Object.prototype.propertyIsEnumerable.call(PP, RP) && (fP[RP] = PP[RP])
      }
      return fP
    }

    function DJ(PP) {
      return function(PP) {
        if (Array.isArray(PP)) return TJ(PP)
      }(PP) || function(PP) {
        if ("undefined" !== typeof Symbol && null != PP[Symbol.iterator] || null != PP["@@iterator"]) return Array.from(PP)
      }(PP) || function(PP, JP) {
        if (!PP) return;
        if ("string" === typeof PP) return TJ(PP, JP);
        var RP = Object.prototype.toString.call(PP).slice(8, -1);
        "Object" === RP && PP.constructor && (RP = PP.constructor.name);
        if ("Map" === RP || "Set" === RP) return Array.from(PP);
        if ("Arguments" === RP || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(RP)) return TJ(PP, JP)
      }(PP) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function TJ(PP, JP) {
      (null == JP || JP > PP.length) && (JP = PP.length);
      for (var RP = 0, AP = new Array(JP); RP < JP; RP++) AP[RP] = PP[RP];
      return AP
    }

    function hJ(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function aJ(PP) {
      for (var JP = 1; JP < arguments.length; JP++) {
        var RP = null != arguments[JP] ? arguments[JP] : {};
        JP % 2 ? hJ(Object(RP), !0).forEach((function(JP) {
          YJ(PP, JP, RP[JP])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : hJ(Object(RP)).forEach((function(JP) {
          Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
        }))
      }
      return PP
    }

    function YJ(PP, JP, RP) {
      return (JP = WJ(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }

    function iJ(PP, JP) {
      for (var RP = 0; RP < JP.length; RP++) {
        var AP = JP[RP];
        AP.enumerable = AP.enumerable || !1, AP.configurable = !0, "value" in AP && (AP.writable = !0), Object.defineProperty(PP, WJ(AP.key), AP)
      }
    }

    function WJ(PP) {
      var JP = function(PP, JP) {
        if ("object" !== HJ(PP) || null === PP) return PP;
        var RP = PP[Symbol.toPrimitive];
        if (void 0 !== RP) {
          var AP = RP.call(PP, JP || "default");
          if ("object" !== HJ(AP)) return AP;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JP ? String : Number)(PP)
      }(PP, "string");
      return "symbol" === HJ(JP) ? JP : String(JP)
    }

    function mJ(PP, JP) {
      return mJ = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(PP, JP) {
        return PP.__proto__ = JP, PP
      }, mJ(PP, JP)
    }

    function OJ(PP) {
      var JP = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (PP) {
          return !1
        }
      }();
      return function() {
        var RP, AP = oJ(PP);
        if (JP) {
          var fP = oJ(this).constructor;
          RP = Reflect.construct(AP, arguments, fP)
        } else RP = AP.apply(this, arguments);
        return rJ(this, RP)
      }
    }

    function rJ(PP, JP) {
      if (JP && ("object" === HJ(JP) || "function" === typeof JP)) return JP;
      if (void 0 !== JP) throw new TypeError("Derived constructors may only return object or undefined");
      return XJ(PP)
    }

    function XJ(PP) {
      if (void 0 === PP) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return PP
    }

    function oJ(PP) {
      return oJ = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(PP) {
        return PP.__proto__ || Object.getPrototypeOf(PP)
      }, oJ(PP)
    }
    var NJ = function(PP) {
      ! function(PP, JP) {
        if ("function" !== typeof JP && null !== JP) throw new TypeError("Super expression must either be null or a function");
        PP.prototype = Object.create(JP && JP.prototype, {
          constructor: {
            value: PP,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(PP, "prototype", {
          writable: !1
        }), JP && mJ(PP, JP)
      }(SP, PP);
      var JP, RP, fP, sP = OJ(SP);

      function SP(PP, JP) {
        var RP;
        ! function(PP, JP) {
          if (!(PP instanceof JP)) throw new TypeError("Cannot call a class as a function")
        }(this, SP);
        var AP = (RP = sP.call(this, PP, JP)).props,
          fP = AP.isActive,
          GP = AP.attributeName,
          lP = AP.from,
          wP = AP.to,
          IP = AP.steps,
          gP = AP.children,
          jP = AP.duration;
        if (RP.handleStyleChange = RP.handleStyleChange.bind(XJ(RP)), RP.changeStyle = RP.changeStyle.bind(XJ(RP)), !fP || jP <= 0) return RP.state = {
          style: {}
        }, "function" === typeof gP && (RP.state = {
          style: wP
        }), rJ(RP);
        if (IP && IP.length) RP.state = {
          style: IP[0].style
        };
        else if (lP) {
          if ("function" === typeof gP) return RP.state = {
            style: lP
          }, rJ(RP);
          RP.state = {
            style: GP ? YJ({}, GP, lP) : lP
          }
        } else RP.state = {
          style: {}
        };
        return RP
      }
      return JP = SP, (RP = [{
        key: "componentDidMount",
        value: function() {
          var PP = this.props,
            JP = PP.isActive,
            RP = PP.canBegin;
          this.mounted = !0, JP && RP && this.runAnimation(this.props)
        }
      }, {
        key: "componentDidUpdate",
        value: function(PP) {
          var JP = this.props,
            RP = JP.isActive,
            AP = JP.canBegin,
            fP = JP.attributeName,
            sP = JP.shouldReAnimate,
            SP = JP.to,
            GP = JP.from,
            lP = this.state.style;
          if (AP)
            if (RP) {
              if (!(cP(PP.to, SP) && PP.canBegin && PP.isActive)) {
                var wP = !PP.canBegin || !PP.isActive;
                this.manager && this.manager.stop(), this.stopJSAnimation && this.stopJSAnimation();
                var IP = wP || sP ? GP : PP.to;
                if (this.state && lP) {
                  var gP = {
                    style: fP ? YJ({}, fP, IP) : IP
                  };
                  (fP && lP[fP] !== IP || !fP && lP !== IP) && this.setState(gP)
                }
                this.runAnimation(aJ(aJ({}, this.props), {}, {
                  from: IP,
                  Yg: 0
                }))
              }
            } else {
              var jP = {
                style: fP ? YJ({}, fP, SP) : SP
              };
              this.state && lP && (fP && lP[fP] !== SP || !fP && lP !== SP) && this.setState(jP)
            }
        }
      }, {
        key: "componentWillUnmount",
        value: function() {
          this.mounted = !1;
          var PP = this.props.onAnimationEnd;
          this.unSubscribe && this.unSubscribe(), this.manager && (this.manager.stop(), this.manager = null), this.stopJSAnimation && this.stopJSAnimation(), PP && PP()
        }
      }, {
        key: "handleStyleChange",
        value: function(PP) {
          this.changeStyle(PP)
        }
      }, {
        key: "changeStyle",
        value: function(PP) {
          this.mounted && this.setState({
            style: PP
          })
        }
      }, {
        key: "runJSAnimation",
        value: function(PP) {
          var JP = this,
            RP = PP.from,
            AP = PP.to,
            fP = PP.duration,
            sP = PP.easing,
            SP = PP.Yg,
            GP = PP.onAnimationEnd,
            lP = PP.onAnimationStart,
            wP = LJ(RP, AP, SJ(sP), fP, this.changeStyle);
          this.manager.start([lP, SP, function() {
            JP.stopJSAnimation = wP()
          }, fP, GP])
        }
      }, {
        key: "runStepAnimation",
        value: function(PP) {
          var JP = this,
            RP = PP.steps,
            AP = PP.Yg,
            fP = PP.onAnimationStart,
            sP = RP[0],
            SP = sP.style,
            GP = sP.duration,
            lP = void 0 === GP ? 0 : GP;
          return this.manager.start([fP].concat(DJ(RP.reduce((function(PP, AP, fP) {
            if (0 === fP) return PP;
            var sP = AP.duration,
              SP = AP.easing,
              GP = void 0 === SP ? "ease" : SP,
              lP = AP.style,
              wP = AP.properties,
              IP = AP.onAnimationEnd,
              gP = fP > 0 ? RP[fP - 1] : AP,
              jP = wP || Object.keys(lP);
            if ("function" === typeof GP || "spring" === GP) return [].concat(DJ(PP), [JP.runJSAnimation.bind(JP, {
              from: gP.style,
              to: lP,
              duration: sP,
              easing: GP
            }), sP]);
            var vP = bP(jP, sP, GP),
              yP = aJ(aJ(aJ({}, gP.style), lP), {}, {
                transition: vP
              });
            return [].concat(DJ(PP), [yP, sP, IP]).filter(UP)
          }), [SP, Math.max(lP, AP)])), [PP.onAnimationEnd]))
        }
      }, {
        key: "runAnimation",
        value: function(PP) {
          this.manager || (this.manager = KP());
          var JP = PP.Yg,
            RP = PP.duration,
            AP = PP.attributeName,
            fP = PP.to,
            sP = PP.easing,
            SP = PP.onAnimationStart,
            GP = PP.onAnimationEnd,
            lP = PP.steps,
            wP = PP.children,
            IP = this.manager;
          if (this.unSubscribe = IP.subscribe(this.handleStyleChange), "function" !== typeof sP && "function" !== typeof wP && "spring" !== sP)
            if (lP.length > 1) this.runStepAnimation(PP);
            else {
              var gP = AP ? YJ({}, AP, fP) : fP,
                jP = bP(Object.keys(gP), RP, sP);
              IP.start([SP, JP, aJ(aJ({}, gP), {}, {
                transition: jP
              }), RP, GP])
            }
          else this.runJSAnimation(PP)
        }
      }, {
        key: "render",
        value: function() {
          var PP = this.props,
            JP = PP.children,
            RP = (PP.Yg, PP.duration),
            fP = (PP.attributeName, PP.easing, PP.isActive),
            sP = (PP.steps, PP.from, PP.to, PP.canBegin, PP.onAnimationEnd, PP.shouldReAnimate, PP.onAnimationReStart, nJ(PP, ZJ)),
            SP = AP.Children.count(JP),
            GP = this.state.style;
          if ("function" === typeof JP) return JP(GP);
          if (!fP || 0 === SP || RP <= 0) return JP;
          var lP = function(PP) {
            var JP = PP.props,
              RP = JP.style,
              fP = void 0 === RP ? {} : RP,
              SP = JP.className;
            return (0, AP.cloneElement)(PP, aJ(aJ({}, sP), {}, {
              style: aJ(aJ({}, fP), GP),
              className: SP
            }))
          };
          return 1 === SP ? lP(AP.Children.only(JP)) : AP.createElement("div", null, AP.Children.map(JP, (function(PP) {
            return lP(PP)
          })))
        }
      }]) && iJ(JP.prototype, RP), fP && iJ(JP, fP), Object.defineProperty(JP, "prototype", {
        writable: !1
      }), SP
    }(AP.PureComponent);
    NJ.displayName = "Animate", NJ.defaultProps = {
      Yg: 0,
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
    }, NJ.propTypes = {
      from: sP().oneOfType([sP().object, sP().string]),
      to: sP().oneOfType([sP().object, sP().string]),
      attributeName: sP().string,
      duration: sP().number,
      Yg: sP().number,
      easing: sP().oneOfType([sP().string, sP().func]),
      steps: sP().arrayOf(sP().shape({
        duration: sP().number.isRequired,
        style: sP().object.isRequired,
        easing: sP().oneOfType([sP().oneOf(["ease", "ease-in", "ease-out", "ease-in-out", "linear"]), sP().func]),
        properties: sP().arrayOf("string"),
        onAnimationEnd: sP().func
      })),
      children: sP().oneOfType([sP().node, sP().func]),
      isActive: sP().bool,
      canBegin: sP().bool,
      onAnimationEnd: sP().func,
      shouldReAnimate: sP().bool,
      onAnimationStart: sP().func,
      onAnimationReStart: sP().func
    };
    const cJ = NJ
  },
  8443: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => eP
    });
    var AP, fP = RP(71),
      sP = RP(7159),
      SP = RP(8210),
      GP = RP(7331),
      lP = RP.n(GP),
      wP = RP(8250),
      IP = RP.n(wP),
      gP = RP(7484),
      jP = RP.n(gP),
      vP = RP(7268),
      yP = RP.n(vP),
      zP = RP(8290),
      pP = RP.n(zP),
      xP = RP(8437),
      LP = RP(8195),
      HP = RP(8051),
      ZP = RP(8372),
      nP = RP(8063),
      DP = RP(7247),
      TP = RP(8219),
      hP = RP(7494),
      aP = ["layout", "type", "stroke", "connectNulls", "isRange", "ref"],
      YP = ["key"];

    function iP(PP) {
      return iP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, iP(PP)
    }

    function WP(PP, JP) {
      if (null == PP) return {};
      var RP, AP, fP = function(PP, JP) {
        if (null == PP) return {};
        var RP = {};
        for (var AP in PP)
          if (Object.prototype.hasOwnProperty.call(PP, AP)) {
            if (JP.indexOf(AP) >= 0) continue;
            RP[AP] = PP[AP]
          } return RP
      }(PP, JP);
      if (Object.getOwnPropertySymbols) {
        var sP = Object.getOwnPropertySymbols(PP);
        for (AP = 0; AP < sP.length; AP++) RP = sP[AP], JP.indexOf(RP) >= 0 || Object.prototype.propertyIsEnumerable.call(PP, RP) && (fP[RP] = PP[RP])
      }
      return fP
    }

    function mP() {
      return mP = Object.assign ? Object.assign.bind() : function(PP) {
        for (var JP = 1; JP < arguments.length; JP++) {
          var RP = arguments[JP];
          for (var AP in RP) Object.prototype.hasOwnProperty.call(RP, AP) && (PP[AP] = RP[AP])
        }
        return PP
      }, mP.apply(this, arguments)
    }

    function OP(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function rP(PP) {
      for (var JP = 1; JP < arguments.length; JP++) {
        var RP = null != arguments[JP] ? arguments[JP] : {};
        JP % 2 ? OP(Object(RP), !0).forEach((function(JP) {
          kP(PP, JP, RP[JP])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : OP(Object(RP)).forEach((function(JP) {
          Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
        }))
      }
      return PP
    }

    function XP(PP, JP) {
      for (var RP = 0; RP < JP.length; RP++) {
        var AP = JP[RP];
        AP.enumerable = AP.enumerable || !1, AP.configurable = !0, "value" in AP && (AP.writable = !0), Object.defineProperty(PP, qP(AP.key), AP)
      }
    }

    function oP(PP, JP, RP) {
      return JP = cP(JP),
        function(PP, JP) {
          if (JP && ("object" === iP(JP) || "function" === typeof JP)) return JP;
          if (void 0 !== JP) throw new TypeError("Derived constructors may only return object or undefined");
          return function(PP) {
            if (void 0 === PP) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return PP
          }(PP)
        }(PP, NP() ? Reflect.construct(JP, RP || [], cP(PP).constructor) : JP.apply(PP, RP))
    }

    function NP() {
      try {
        var PP = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (PP) {}
      return (NP = function() {
        return !!PP
      })()
    }

    function cP(PP) {
      return cP = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(PP) {
        return PP.__proto__ || Object.getPrototypeOf(PP)
      }, cP(PP)
    }

    function FP(PP, JP) {
      return FP = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(PP, JP) {
        return PP.__proto__ = JP, PP
      }, FP(PP, JP)
    }

    function kP(PP, JP, RP) {
      return (JP = qP(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }

    function qP(PP) {
      var JP = function(PP, JP) {
        if ("object" != iP(PP) || !PP) return PP;
        var RP = PP[Symbol.toPrimitive];
        if (void 0 !== RP) {
          var AP = RP.call(PP, JP || "default");
          if ("object" != iP(AP)) return AP;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JP ? String : Number)(PP)
      }(PP, "string");
      return "symbol" == iP(JP) ? JP : JP + ""
    }
    var eP = function(PP) {
      function JP() {
        var PP;
        ! function(PP, JP) {
          if (!(PP instanceof JP)) throw new TypeError("Cannot call a class as a function")
        }(this, JP);
        for (var RP = arguments.length, AP = new Array(RP), fP = 0; fP < RP; fP++) AP[fP] = arguments[fP];
        return kP(PP = oP(this, JP, [].concat(AP)), "state", {
          isAnimationFinished: !0
        }), kP(PP, "id", (0, DP.I)("recharts-area-")), kP(PP, "handleAnimationEnd", (function() {
          var JP = PP.props.onAnimationEnd;
          PP.setState({
            isAnimationFinished: !0
          }), lP()(JP) && JP()
        })), kP(PP, "handleAnimationStart", (function() {
          var JP = PP.props.onAnimationStart;
          PP.setState({
            isAnimationFinished: !1
          }), lP()(JP) && JP()
        })), PP
      }
      return function(PP, JP) {
        if ("function" !== typeof JP && null !== JP) throw new TypeError("Super expression must either be null or a function");
        PP.prototype = Object.create(JP && JP.prototype, {
          constructor: {
            value: PP,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(PP, "prototype", {
          writable: !1
        }), JP && FP(PP, JP)
      }(JP, PP), RP = JP, AP = [{
        key: "renderDots",
        value: function(PP, RP, AP) {
          var sP = this.props.isAnimationActive,
            SP = this.state.isAnimationFinished;
          if (sP && !SP) return null;
          var GP = this.props,
            lP = GP.dot,
            wP = GP.points,
            IP = GP.dataKey,
            gP = (0, hP.b)(this.props, !1),
            jP = (0, hP.b)(lP, !0),
            vP = wP.map((function(PP, RP) {
              var AP = rP(rP(rP({
                key: "dot-".concat(RP),
                r: 3
              }, gP), jP), {}, {
                index: RP,
                cx: PP.x,
                cy: PP.y,
                dataKey: IP,
                value: PP.value,
                payload: PP.payload,
                points: wP
              });
              return JP.renderDotItem(lP, AP)
            })),
            yP = {
              clipPath: PP ? "url(#clipPath-".concat(RP ? "" : "dots-").concat(AP, ")") : null
            };
          return fP.createElement(HP.d, mP({
            className: "recharts-area-dots"
          }, yP), vP)
        }
      }, {
        key: "renderHorizontalRect",
        value: function(PP) {
          var JP = this.props,
            RP = JP.baseLine,
            AP = JP.points,
            sP = JP.strokeWidth,
            SP = AP[0].x,
            GP = AP[AP.length - 1].x,
            lP = PP * Math.abs(SP - GP),
            wP = IP()(AP.map((function(PP) {
              return PP.y || 0
            })));
          return (0, DP.A)(RP) && "number" === typeof RP ? wP = Math.max(RP, wP) : RP && Array.isArray(RP) && RP.length && (wP = Math.max(IP()(RP.map((function(PP) {
            return PP.y || 0
          }))), wP)), (0, DP.A)(wP) ? fP.createElement("rect", {
            x: SP < GP ? SP : SP - lP,
            y: 0,
            width: lP,
            height: Math.floor(wP + (sP ? parseInt("".concat(sP), 10) : 1))
          }) : null
        }
      }, {
        key: "renderVerticalRect",
        value: function(PP) {
          var JP = this.props,
            RP = JP.baseLine,
            AP = JP.points,
            sP = JP.strokeWidth,
            SP = AP[0].y,
            GP = AP[AP.length - 1].y,
            lP = PP * Math.abs(SP - GP),
            wP = IP()(AP.map((function(PP) {
              return PP.x || 0
            })));
          return (0, DP.A)(RP) && "number" === typeof RP ? wP = Math.max(RP, wP) : RP && Array.isArray(RP) && RP.length && (wP = Math.max(IP()(RP.map((function(PP) {
            return PP.x || 0
          }))), wP)), (0, DP.A)(wP) ? fP.createElement("rect", {
            x: 0,
            y: SP < GP ? SP : SP - lP,
            width: wP + (sP ? parseInt("".concat(sP), 10) : 1),
            height: Math.floor(lP)
          }) : null
        }
      }, {
        key: "renderClipRect",
        value: function(PP) {
          return "vertical" === this.props.layout ? this.renderVerticalRect(PP) : this.renderHorizontalRect(PP)
        }
      }, {
        key: "renderAreaStatically",
        value: function(PP, JP, RP, AP) {
          var sP = this.props,
            SP = sP.layout,
            GP = sP.type,
            lP = sP.stroke,
            wP = sP.connectNulls,
            IP = sP.isRange,
            gP = (sP.ref, WP(sP, aP));
          return fP.createElement(HP.d, {
            clipPath: RP ? "url(#clipPath-".concat(AP, ")") : null
          }, fP.createElement(xP.c, mP({}, (0, hP.b)(gP, !0), {
            points: PP,
            connectNulls: wP,
            type: GP,
            baseLine: JP,
            layout: SP,
            stroke: "none",
            className: "recharts-area-area"
          })), "none" !== lP && fP.createElement(xP.c, mP({}, (0, hP.b)(this.props, !1), {
            className: "recharts-area-curve",
            layout: SP,
            type: GP,
            connectNulls: wP,
            fill: "none",
            points: PP
          })), "none" !== lP && IP && fP.createElement(xP.c, mP({}, (0, hP.b)(this.props, !1), {
            className: "recharts-area-curve",
            layout: SP,
            type: GP,
            connectNulls: wP,
            fill: "none",
            points: JP
          })))
        }
      }, {
        key: "renderAreaWithAnimation",
        value: function(PP, JP) {
          var RP = this,
            AP = this.props,
            sP = AP.points,
            GP = AP.baseLine,
            lP = AP.isAnimationActive,
            wP = AP.animationBegin,
            IP = AP.animationDuration,
            gP = AP.animationEasing,
            vP = AP.animationId,
            zP = this.state,
            pP = zP.prevPoints,
            xP = zP.prevBaseLine;
          return fP.createElement(SP.d, {
            Yg: wP,
            duration: IP,
            isActive: lP,
            easing: gP,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "area-".concat(vP),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(AP) {
            var SP = AP.t;
            if (pP) {
              var lP, wP = pP.length / sP.length,
                IP = sP.map((function(PP, JP) {
                  var RP = Math.floor(JP * wP);
                  if (pP[RP]) {
                    var AP = pP[RP],
                      fP = (0, DP.p)(AP.x, PP.x),
                      sP = (0, DP.p)(AP.y, PP.y);
                    return rP(rP({}, PP), {}, {
                      x: fP(SP),
                      y: sP(SP)
                    })
                  }
                  return PP
                }));
              return lP = (0, DP.A)(GP) && "number" === typeof GP ? (0, DP.p)(xP, GP)(SP) : jP()(GP) || yP()(GP) ? (0, DP.p)(xP, 0)(SP) : GP.map((function(PP, JP) {
                var RP = Math.floor(JP * wP);
                if (xP[RP]) {
                  var AP = xP[RP],
                    fP = (0, DP.p)(AP.x, PP.x),
                    sP = (0, DP.p)(AP.y, PP.y);
                  return rP(rP({}, PP), {}, {
                    x: fP(SP),
                    y: sP(SP)
                  })
                }
                return PP
              })), RP.renderAreaStatically(IP, lP, PP, JP)
            }
            return fP.createElement(HP.d, null, fP.createElement("defs", null, fP.createElement("clipPath", {
              id: "animationClipPath-".concat(JP)
            }, RP.renderClipRect(SP))), fP.createElement(HP.d, {
              clipPath: "url(#animationClipPath-".concat(JP, ")")
            }, RP.renderAreaStatically(sP, GP, PP, JP)))
          }))
        }
      }, {
        key: "renderArea",
        value: function(PP, JP) {
          var RP = this.props,
            AP = RP.points,
            fP = RP.baseLine,
            sP = RP.isAnimationActive,
            SP = this.state,
            GP = SP.prevPoints,
            lP = SP.prevBaseLine,
            wP = SP.totalLength;
          return sP && AP && AP.length && (!GP && wP > 0 || !pP()(GP, AP) || !pP()(lP, fP)) ? this.renderAreaWithAnimation(PP, JP) : this.renderAreaStatically(AP, fP, PP, JP)
        }
      }, {
        key: "render",
        value: function() {
          var PP, JP = this.props,
            RP = JP.hide,
            AP = JP.dot,
            SP = JP.points,
            GP = JP.className,
            lP = JP.top,
            wP = JP.left,
            IP = JP.xAxis,
            gP = JP.yAxis,
            vP = JP.width,
            yP = JP.height,
            zP = JP.isAnimationActive,
            pP = JP.id;
          if (RP || !SP || !SP.length) return null;
          var xP = this.state.isAnimationFinished,
            LP = 1 === SP.length,
            nP = (0, sP.d)("recharts-area", GP),
            DP = IP && IP.allowDataOverflow,
            TP = gP && gP.allowDataOverflow,
            aP = DP || TP,
            YP = jP()(pP) ? this.id : pP,
            iP = null !== (PP = (0, hP.b)(AP, !1)) && void 0 !== PP ? PP : {
              r: 3,
              strokeWidth: 2
            },
            WP = iP.r,
            mP = void 0 === WP ? 3 : WP,
            OP = iP.strokeWidth,
            rP = void 0 === OP ? 2 : OP,
            XP = ((0, hP.n)(AP) ? AP : {}).clipDot,
            oP = void 0 === XP || XP,
            NP = 2 * mP + rP;
          return fP.createElement(HP.d, {
            className: nP
          }, DP || TP ? fP.createElement("defs", null, fP.createElement("clipPath", {
            id: "clipPath-".concat(YP)
          }, fP.createElement("rect", {
            x: DP ? wP : wP - vP / 2,
            y: TP ? lP : lP - yP / 2,
            width: DP ? vP : 2 * vP,
            height: TP ? yP : 2 * yP
          })), !oP && fP.createElement("clipPath", {
            id: "clipPath-dots-".concat(YP)
          }, fP.createElement("rect", {
            x: wP - NP / 2,
            y: lP - NP / 2,
            width: vP + NP,
            height: yP + NP
          }))) : null, LP ? null : this.renderArea(aP, YP), (AP || LP) && this.renderDots(aP, oP, YP), (!zP || xP) && ZP.b.renderCallByParent(this.props, SP))
        }
      }], GP = [{
        key: "getDerivedStateFromProps",
        value: function(PP, JP) {
          return PP.animationId !== JP.prevAnimationId ? {
            prevAnimationId: PP.animationId,
            curPoints: PP.points,
            curBaseLine: PP.baseLine,
            prevPoints: JP.curPoints,
            prevBaseLine: JP.curBaseLine
          } : PP.points !== JP.curPoints || PP.baseLine !== JP.curBaseLine ? {
            curPoints: PP.points,
            curBaseLine: PP.baseLine
          } : null
        }
      }], AP && XP(RP.prototype, AP), GP && XP(RP, GP), Object.defineProperty(RP, "prototype", {
        writable: !1
      }), RP;
      var RP, AP, GP
    }(fP.PureComponent);
    AP = eP, kP(eP, "displayName", "Area"), kP(eP, "defaultProps", {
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
      isAnimationActive: !nP.e.isSsr,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease"
    }), kP(eP, "getBaseValue", (function(PP, JP, RP, AP) {
      var fP = PP.layout,
        sP = PP.baseValue,
        SP = JP.props.baseValue,
        GP = null !== SP && void 0 !== SP ? SP : sP;
      if ((0, DP.A)(GP) && "number" === typeof GP) return GP;
      var lP = "horizontal" === fP ? AP : RP,
        wP = lP.scale.domain();
      if ("number" === lP.type) {
        var IP = Math.max(wP[0], wP[1]),
          gP = Math.min(wP[0], wP[1]);
        return "dataMin" === GP ? gP : "dataMax" === GP || IP < 0 ? IP : Math.max(Math.min(wP[0], wP[1]), 0)
      }
      return "dataMin" === GP ? wP[0] : "dataMax" === GP ? wP[1] : wP[0]
    })), kP(eP, "getComposedData", (function(PP) {
      var JP, RP = PP.props,
        fP = PP.item,
        sP = PP.xAxis,
        SP = PP.yAxis,
        GP = PP.xAxisTicks,
        lP = PP.yAxisTicks,
        wP = PP.bandSize,
        IP = PP.dataKey,
        gP = PP.stackedData,
        jP = PP.dataStartIndex,
        vP = PP.displayedData,
        yP = PP.offset,
        zP = RP.layout,
        pP = gP && gP.length,
        xP = AP.getBaseValue(RP, fP, sP, SP),
        LP = "horizontal" === zP,
        HP = !1,
        ZP = vP.map((function(PP, JP) {
          var RP;
          pP ? RP = gP[jP + JP] : (RP = (0, TP.db)(PP, IP), Array.isArray(RP) ? HP = !0 : RP = [xP, RP]);
          var AP = null == RP[1] || pP && null == (0, TP.db)(PP, IP);
          return LP ? {
            x: (0, TP.H)({
              axis: sP,
              ticks: GP,
              bandSize: wP,
              entry: PP,
              index: JP
            }),
            y: AP ? null : SP.scale(RP[1]),
            value: RP,
            payload: PP
          } : {
            x: AP ? null : sP.scale(RP[1]),
            y: (0, TP.H)({
              axis: SP,
              ticks: lP,
              bandSize: wP,
              entry: PP,
              index: JP
            }),
            value: RP,
            payload: PP
          }
        }));
      return JP = pP || HP ? ZP.map((function(PP) {
        var JP = Array.isArray(PP.value) ? PP.value[0] : null;
        return LP ? {
          x: PP.x,
          y: null != JP && null != PP.y ? SP.scale(JP) : null
        } : {
          x: null != JP ? sP.scale(JP) : null,
          y: PP.y
        }
      })) : LP ? SP.scale(xP) : sP.scale(xP), rP({
        points: ZP,
        baseLine: JP,
        layout: zP,
        isRange: HP
      }, yP)
    })), kP(eP, "renderDotItem", (function(PP, JP) {
      var RP;
      if (fP.isValidElement(PP)) RP = fP.cloneElement(PP, JP);
      else if (lP()(PP)) RP = PP(JP);
      else {
        var AP = (0, sP.d)("recharts-area-dot", "boolean" !== typeof PP ? PP.className : ""),
          SP = JP.key,
          GP = WP(JP, YP);
        RP = fP.createElement(LP.b, mP({}, GP, {
          key: SP,
          className: AP
        }))
      }
      return RP
    }))
  },
  8361: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => CP
    });
    var AP = RP(71),
      fP = RP(7159),
      sP = RP(8210),
      SP = RP(8290),
      GP = RP.n(SP),
      lP = RP(7484),
      wP = RP.n(lP),
      IP = RP(8051),
      gP = RP(8296),
      jP = RP(8365),
      vP = RP(8372),
      yP = RP(7247),
      zP = RP(7494),
      pP = RP(8063),
      xP = RP(8219),
      LP = RP(7513),
      HP = RP(8044),
      ZP = RP(8380),
      nP = ["x", "y"];

    function DP(PP) {
      return DP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, DP(PP)
    }

    function TP() {
      return TP = Object.assign ? Object.assign.bind() : function(PP) {
        for (var JP = 1; JP < arguments.length; JP++) {
          var RP = arguments[JP];
          for (var AP in RP) Object.prototype.hasOwnProperty.call(RP, AP) && (PP[AP] = RP[AP])
        }
        return PP
      }, TP.apply(this, arguments)
    }

    function hP(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function aP(PP) {
      for (var JP = 1; JP < arguments.length; JP++) {
        var RP = null != arguments[JP] ? arguments[JP] : {};
        JP % 2 ? hP(Object(RP), !0).forEach((function(JP) {
          YP(PP, JP, RP[JP])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : hP(Object(RP)).forEach((function(JP) {
          Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
        }))
      }
      return PP
    }

    function YP(PP, JP, RP) {
      return (JP = function(PP) {
        var JP = function(PP, JP) {
          if ("object" != DP(PP) || !PP) return PP;
          var RP = PP[Symbol.toPrimitive];
          if (void 0 !== RP) {
            var AP = RP.call(PP, JP || "default");
            if ("object" != DP(AP)) return AP;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JP ? String : Number)(PP)
        }(PP, "string");
        return "symbol" == DP(JP) ? JP : JP + ""
      }(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }

    function iP(PP, JP) {
      if (null == PP) return {};
      var RP, AP, fP = function(PP, JP) {
        if (null == PP) return {};
        var RP = {};
        for (var AP in PP)
          if (Object.prototype.hasOwnProperty.call(PP, AP)) {
            if (JP.indexOf(AP) >= 0) continue;
            RP[AP] = PP[AP]
          } return RP
      }(PP, JP);
      if (Object.getOwnPropertySymbols) {
        var sP = Object.getOwnPropertySymbols(PP);
        for (AP = 0; AP < sP.length; AP++) RP = sP[AP], JP.indexOf(RP) >= 0 || Object.prototype.propertyIsEnumerable.call(PP, RP) && (fP[RP] = PP[RP])
      }
      return fP
    }

    function WP(PP, JP) {
      var RP = PP.x,
        AP = PP.y,
        fP = iP(PP, nP),
        sP = "".concat(RP),
        SP = parseInt(sP, 10),
        GP = "".concat(AP),
        lP = parseInt(GP, 10),
        wP = "".concat(JP.height || fP.height),
        IP = parseInt(wP, 10),
        gP = "".concat(JP.width || fP.width),
        jP = parseInt(gP, 10);
      return aP(aP(aP(aP(aP({}, JP), fP), SP ? {
        x: SP
      } : {}), lP ? {
        y: lP
      } : {}), {}, {
        height: IP,
        width: jP,
        name: JP.name,
        radius: JP.radius
      })
    }

    function mP(PP) {
      return AP.createElement(ZP.d, TP({
        shapeType: "rectangle",
        propTransformer: WP,
        activeClassName: "recharts-active-bar"
      }, PP))
    }
    var OP, rP = ["value", "background"];

    function XP(PP) {
      return XP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, XP(PP)
    }

    function oP(PP, JP) {
      if (null == PP) return {};
      var RP, AP, fP = function(PP, JP) {
        if (null == PP) return {};
        var RP = {};
        for (var AP in PP)
          if (Object.prototype.hasOwnProperty.call(PP, AP)) {
            if (JP.indexOf(AP) >= 0) continue;
            RP[AP] = PP[AP]
          } return RP
      }(PP, JP);
      if (Object.getOwnPropertySymbols) {
        var sP = Object.getOwnPropertySymbols(PP);
        for (AP = 0; AP < sP.length; AP++) RP = sP[AP], JP.indexOf(RP) >= 0 || Object.prototype.propertyIsEnumerable.call(PP, RP) && (fP[RP] = PP[RP])
      }
      return fP
    }

    function NP() {
      return NP = Object.assign ? Object.assign.bind() : function(PP) {
        for (var JP = 1; JP < arguments.length; JP++) {
          var RP = arguments[JP];
          for (var AP in RP) Object.prototype.hasOwnProperty.call(RP, AP) && (PP[AP] = RP[AP])
        }
        return PP
      }, NP.apply(this, arguments)
    }

    function cP(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function FP(PP) {
      for (var JP = 1; JP < arguments.length; JP++) {
        var RP = null != arguments[JP] ? arguments[JP] : {};
        JP % 2 ? cP(Object(RP), !0).forEach((function(JP) {
          BP(PP, JP, RP[JP])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : cP(Object(RP)).forEach((function(JP) {
          Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
        }))
      }
      return PP
    }

    function kP(PP, JP) {
      for (var RP = 0; RP < JP.length; RP++) {
        var AP = JP[RP];
        AP.enumerable = AP.enumerable || !1, AP.configurable = !0, "value" in AP && (AP.writable = !0), Object.defineProperty(PP, QP(AP.key), AP)
      }
    }

    function qP(PP, JP, RP) {
      return JP = dP(JP),
        function(PP, JP) {
          if (JP && ("object" === XP(JP) || "function" === typeof JP)) return JP;
          if (void 0 !== JP) throw new TypeError("Derived constructors may only return object or undefined");
          return function(PP) {
            if (void 0 === PP) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return PP
          }(PP)
        }(PP, eP() ? Reflect.construct(JP, RP || [], dP(PP).constructor) : JP.apply(PP, RP))
    }

    function eP() {
      try {
        var PP = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (PP) {}
      return (eP = function() {
        return !!PP
      })()
    }

    function dP(PP) {
      return dP = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(PP) {
        return PP.__proto__ || Object.getPrototypeOf(PP)
      }, dP(PP)
    }

    function KP(PP, JP) {
      return KP = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(PP, JP) {
        return PP.__proto__ = JP, PP
      }, KP(PP, JP)
    }

    function BP(PP, JP, RP) {
      return (JP = QP(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }

    function QP(PP) {
      var JP = function(PP, JP) {
        if ("object" != XP(PP) || !PP) return PP;
        var RP = PP[Symbol.toPrimitive];
        if (void 0 !== RP) {
          var AP = RP.call(PP, JP || "default");
          if ("object" != XP(AP)) return AP;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JP ? String : Number)(PP)
      }(PP, "string");
      return "symbol" == XP(JP) ? JP : JP + ""
    }
    var CP = function(PP) {
      function JP() {
        var PP;
        ! function(PP, JP) {
          if (!(PP instanceof JP)) throw new TypeError("Cannot call a class as a function")
        }(this, JP);
        for (var RP = arguments.length, AP = new Array(RP), fP = 0; fP < RP; fP++) AP[fP] = arguments[fP];
        return BP(PP = qP(this, JP, [].concat(AP)), "state", {
          isAnimationFinished: !1
        }), BP(PP, "id", (0, yP.I)("recharts-bar-")), BP(PP, "handleAnimationEnd", (function() {
          var JP = PP.props.onAnimationEnd;
          PP.setState({
            isAnimationFinished: !0
          }), JP && JP()
        })), BP(PP, "handleAnimationStart", (function() {
          var JP = PP.props.onAnimationStart;
          PP.setState({
            isAnimationFinished: !1
          }), JP && JP()
        })), PP
      }
      return function(PP, JP) {
        if ("function" !== typeof JP && null !== JP) throw new TypeError("Super expression must either be null or a function");
        PP.prototype = Object.create(JP && JP.prototype, {
          constructor: {
            value: PP,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(PP, "prototype", {
          writable: !1
        }), JP && KP(PP, JP)
      }(JP, PP), RP = JP, SP = [{
        key: "renderRectanglesStatically",
        value: function(PP) {
          var JP = this,
            RP = this.props,
            fP = RP.shape,
            sP = RP.dataKey,
            SP = RP.activeIndex,
            GP = RP.activeBar,
            lP = (0, zP.b)(this.props, !1);
          return PP && PP.map((function(PP, RP) {
            var wP = RP === SP,
              gP = wP ? GP : fP,
              jP = FP(FP(FP({}, lP), PP), {}, {
                isActive: wP,
                option: gP,
                index: RP,
                dataKey: sP,
                onAnimationStart: JP.handleAnimationStart,
                onAnimationEnd: JP.handleAnimationEnd
              });
            return AP.createElement(IP.d, NP({
              className: "recharts-bar-rectangle"
            }, (0, LP.h)(JP.props, PP, RP), {
              key: "rectangle-".concat(null === PP || void 0 === PP ? void 0 : PP.x, "-").concat(null === PP || void 0 === PP ? void 0 : PP.y, "-").concat(null === PP || void 0 === PP ? void 0 : PP.value, "-").concat(RP)
            }), AP.createElement(mP, jP))
          }))
        }
      }, {
        key: "renderRectanglesWithAnimation",
        value: function() {
          var PP = this,
            JP = this.props,
            RP = JP.data,
            fP = JP.layout,
            SP = JP.isAnimationActive,
            GP = JP.animationBegin,
            lP = JP.animationDuration,
            wP = JP.animationEasing,
            gP = JP.animationId,
            jP = this.state.prevData;
          return AP.createElement(sP.d, {
            Yg: GP,
            duration: lP,
            isActive: SP,
            easing: wP,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "bar-".concat(gP),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(JP) {
            var sP = JP.t,
              SP = RP.map((function(PP, JP) {
                var RP = jP && jP[JP];
                if (RP) {
                  var AP = (0, yP.p)(RP.x, PP.x),
                    SP = (0, yP.p)(RP.y, PP.y),
                    GP = (0, yP.p)(RP.width, PP.width),
                    lP = (0, yP.p)(RP.height, PP.height);
                  return FP(FP({}, PP), {}, {
                    x: AP(sP),
                    y: SP(sP),
                    width: GP(sP),
                    height: lP(sP)
                  })
                }
                if ("horizontal" === fP) {
                  var wP = (0, yP.p)(0, PP.height)(sP);
                  return FP(FP({}, PP), {}, {
                    y: PP.y + PP.height - wP,
                    height: wP
                  })
                }
                var IP = (0, yP.p)(0, PP.width)(sP);
                return FP(FP({}, PP), {}, {
                  width: IP
                })
              }));
            return AP.createElement(IP.d, null, PP.renderRectanglesStatically(SP))
          }))
        }
      }, {
        key: "renderRectangles",
        value: function() {
          var PP = this.props,
            JP = PP.data,
            RP = PP.isAnimationActive,
            AP = this.state.prevData;
          return !(RP && JP && JP.length) || AP && GP()(AP, JP) ? this.renderRectanglesStatically(JP) : this.renderRectanglesWithAnimation()
        }
      }, {
        key: "renderBackground",
        value: function() {
          var PP = this,
            JP = this.props,
            RP = JP.data,
            fP = JP.dataKey,
            sP = JP.activeIndex,
            SP = (0, zP.b)(this.props.background, !1);
          return RP.map((function(JP, RP) {
            JP.value;
            var GP = JP.background,
              lP = oP(JP, rP);
            if (!GP) return null;
            var wP = FP(FP(FP(FP(FP({}, lP), {}, {
              fill: "#eee"
            }, GP), SP), (0, LP.h)(PP.props, JP, RP)), {}, {
              onAnimationStart: PP.handleAnimationStart,
              onAnimationEnd: PP.handleAnimationEnd,
              dataKey: fP,
              index: RP,
              className: "recharts-bar-background-rectangle"
            });
            return AP.createElement(mP, NP({
              key: "background-bar-".concat(RP),
              option: PP.props.background,
              isActive: RP === sP
            }, wP))
          }))
        }
      }, {
        key: "renderErrorBar",
        value: function(PP, JP) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var RP = this.props,
            fP = RP.data,
            sP = RP.xAxis,
            SP = RP.yAxis,
            GP = RP.layout,
            lP = RP.children,
            wP = (0, zP.f)(lP, gP.c);
          if (!wP) return null;
          var jP = "vertical" === GP ? fP[0].height / 2 : fP[0].width / 2,
            vP = function(PP, JP) {
              var RP = Array.isArray(PP.value) ? PP.value[1] : PP.value;
              return {
                x: PP.x,
                y: PP.y,
                value: RP,
                errorVal: (0, xP.db)(PP, JP)
              }
            },
            yP = {
              clipPath: PP ? "url(#clipPath-".concat(JP, ")") : null
            };
          return AP.createElement(IP.d, yP, wP.map((function(PP) {
            return AP.cloneElement(PP, {
              key: "error-bar-".concat(JP, "-").concat(PP.props.dataKey),
              data: fP,
              xAxis: sP,
              yAxis: SP,
              layout: GP,
              offset: jP,
              dataPointFormatter: vP
            })
          })))
        }
      }, {
        key: "render",
        value: function() {
          var PP = this.props,
            JP = PP.hide,
            RP = PP.data,
            sP = PP.className,
            SP = PP.xAxis,
            GP = PP.yAxis,
            lP = PP.left,
            gP = PP.top,
            jP = PP.width,
            yP = PP.height,
            zP = PP.isAnimationActive,
            pP = PP.background,
            xP = PP.id;
          if (JP || !RP || !RP.length) return null;
          var LP = this.state.isAnimationFinished,
            HP = (0, fP.d)("recharts-bar", sP),
            ZP = SP && SP.allowDataOverflow,
            nP = GP && GP.allowDataOverflow,
            DP = ZP || nP,
            TP = wP()(xP) ? this.id : xP;
          return AP.createElement(IP.d, {
            className: HP
          }, ZP || nP ? AP.createElement("defs", null, AP.createElement("clipPath", {
            id: "clipPath-".concat(TP)
          }, AP.createElement("rect", {
            x: ZP ? lP : lP - jP / 2,
            y: nP ? gP : gP - yP / 2,
            width: ZP ? jP : 2 * jP,
            height: nP ? yP : 2 * yP
          }))) : null, AP.createElement(IP.d, {
            className: "recharts-bar-rectangles",
            clipPath: DP ? "url(#clipPath-".concat(TP, ")") : null
          }, pP ? this.renderBackground() : null, this.renderRectangles()), this.renderErrorBar(DP, TP), (!zP || LP) && vP.b.renderCallByParent(this.props, RP))
        }
      }], lP = [{
        key: "getDerivedStateFromProps",
        value: function(PP, JP) {
          return PP.animationId !== JP.prevAnimationId ? {
            prevAnimationId: PP.animationId,
            curData: PP.data,
            prevData: JP.curData
          } : PP.data !== JP.curData ? {
            curData: PP.data
          } : null
        }
      }], SP && kP(RP.prototype, SP), lP && kP(RP, lP), Object.defineProperty(RP, "prototype", {
        writable: !1
      }), RP;
      var RP, SP, lP
    }(AP.PureComponent);
    OP = CP, BP(CP, "displayName", "Bar"), BP(CP, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      legendType: "rect",
      minPointSize: 0,
      hide: !1,
      data: [],
      layout: "vertical",
      activeBar: !1,
      isAnimationActive: !pP.e.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "ease"
    }), BP(CP, "getComposedData", (function(PP) {
      var JP = PP.props,
        RP = PP.item,
        AP = PP.barPosition,
        fP = PP.bandSize,
        sP = PP.xAxis,
        SP = PP.yAxis,
        GP = PP.xAxisTicks,
        lP = PP.yAxisTicks,
        wP = PP.stackedData,
        IP = PP.dataStartIndex,
        gP = PP.displayedData,
        vP = PP.offset,
        pP = (0, xP.o)(AP, RP);
      if (!pP) return null;
      var LP = JP.layout,
        ZP = RP.type.defaultProps,
        nP = void 0 !== ZP ? FP(FP({}, ZP), RP.props) : RP.props,
        DP = nP.dataKey,
        TP = nP.children,
        hP = nP.minPointSize,
        aP = "horizontal" === LP ? SP : sP,
        YP = wP ? aP.scale.domain() : null,
        iP = (0, xP.B)({
          numericAxis: aP
        }),
        WP = (0, zP.f)(TP, jP.e),
        mP = gP.map((function(PP, JP) {
          var AP, gP, jP, vP, zP, ZP;
          wP ? AP = (0, xP.qb)(wP[IP + JP], YP) : (AP = (0, xP.db)(PP, DP), Array.isArray(AP) || (AP = [iP, AP]));
          var nP = function(PP) {
            var JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return function(RP, AP) {
              if ("number" === typeof PP) return PP;
              var fP = (0, yP.A)(RP) || (0, yP.t)(RP);
              return fP ? PP(RP, AP) : (fP || (0, HP.e)(!1), JP)
            }
          }(hP, OP.defaultProps.minPointSize)(AP[1], JP);
          if ("horizontal" === LP) {
            var TP, aP = [SP.scale(AP[0]), SP.scale(AP[1])],
              mP = aP[0],
              rP = aP[1];
            gP = (0, xP.F)({
              axis: sP,
              ticks: GP,
              bandSize: fP,
              offset: pP.offset,
              entry: PP,
              index: JP
            }), jP = null !== (TP = null !== rP && void 0 !== rP ? rP : mP) && void 0 !== TP ? TP : void 0, vP = pP.size;
            var XP = mP - rP;
            if (zP = Number.isNaN(XP) ? 0 : XP, ZP = {
                x: gP,
                y: SP.y,
                width: vP,
                height: SP.height
              }, Math.abs(nP) > 0 && Math.abs(zP) < Math.abs(nP)) {
              var oP = (0, yP.F)(zP || nP) * (Math.abs(nP) - Math.abs(zP));
              jP -= oP, zP += oP
            }
          } else {
            var NP = [sP.scale(AP[0]), sP.scale(AP[1])],
              cP = NP[0],
              kP = NP[1];
            if (gP = cP, jP = (0, xP.F)({
                axis: SP,
                ticks: lP,
                bandSize: fP,
                offset: pP.offset,
                entry: PP,
                index: JP
              }), vP = kP - cP, zP = pP.size, ZP = {
                x: sP.x,
                y: jP,
                width: sP.width,
                height: zP
              }, Math.abs(nP) > 0 && Math.abs(vP) < Math.abs(nP)) vP += (0, yP.F)(vP || nP) * (Math.abs(nP) - Math.abs(vP))
          }
          return FP(FP(FP({}, PP), {}, {
            x: gP,
            y: jP,
            width: vP,
            height: zP,
            value: wP ? AP : AP[1],
            payload: PP,
            background: ZP
          }, WP && WP[JP] && WP[JP].props), {}, {
            tooltipPayload: [(0, xP.bb)(RP, PP)],
            tooltipPosition: {
              x: gP + vP / 2,
              y: jP + zP / 2
            }
          })
        }));
      return FP({
        data: mP,
        layout: LP
      }, vP)
    }))
  },
  8462: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => XP
    });
    var AP = RP(71),
      fP = RP(7331),
      sP = RP.n(fP),
      SP = RP(7279),
      GP = RP.n(SP),
      lP = RP(7159),
      wP = RP(7509),
      IP = RP(8051),
      gP = RP(8215),
      jP = RP(8314),
      vP = RP(7247),
      yP = RP(7513),
      zP = RP(7494),
      pP = RP(8467),
      xP = ["viewBox"],
      LP = ["viewBox"],
      HP = ["ticks"];

    function ZP(PP) {
      return ZP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, ZP(PP)
    }

    function nP() {
      return nP = Object.assign ? Object.assign.bind() : function(PP) {
        for (var JP = 1; JP < arguments.length; JP++) {
          var RP = arguments[JP];
          for (var AP in RP) Object.prototype.hasOwnProperty.call(RP, AP) && (PP[AP] = RP[AP])
        }
        return PP
      }, nP.apply(this, arguments)
    }

    function DP(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function TP(PP) {
      for (var JP = 1; JP < arguments.length; JP++) {
        var RP = null != arguments[JP] ? arguments[JP] : {};
        JP % 2 ? DP(Object(RP), !0).forEach((function(JP) {
          OP(PP, JP, RP[JP])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : DP(Object(RP)).forEach((function(JP) {
          Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
        }))
      }
      return PP
    }

    function hP(PP, JP) {
      if (null == PP) return {};
      var RP, AP, fP = function(PP, JP) {
        if (null == PP) return {};
        var RP = {};
        for (var AP in PP)
          if (Object.prototype.hasOwnProperty.call(PP, AP)) {
            if (JP.indexOf(AP) >= 0) continue;
            RP[AP] = PP[AP]
          } return RP
      }(PP, JP);
      if (Object.getOwnPropertySymbols) {
        var sP = Object.getOwnPropertySymbols(PP);
        for (AP = 0; AP < sP.length; AP++) RP = sP[AP], JP.indexOf(RP) >= 0 || Object.prototype.propertyIsEnumerable.call(PP, RP) && (fP[RP] = PP[RP])
      }
      return fP
    }

    function aP(PP, JP) {
      for (var RP = 0; RP < JP.length; RP++) {
        var AP = JP[RP];
        AP.enumerable = AP.enumerable || !1, AP.configurable = !0, "value" in AP && (AP.writable = !0), Object.defineProperty(PP, rP(AP.key), AP)
      }
    }

    function YP(PP, JP, RP) {
      return JP = WP(JP),
        function(PP, JP) {
          if (JP && ("object" === ZP(JP) || "function" === typeof JP)) return JP;
          if (void 0 !== JP) throw new TypeError("Derived constructors may only return object or undefined");
          return function(PP) {
            if (void 0 === PP) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return PP
          }(PP)
        }(PP, iP() ? Reflect.construct(JP, RP || [], WP(PP).constructor) : JP.apply(PP, RP))
    }

    function iP() {
      try {
        var PP = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (PP) {}
      return (iP = function() {
        return !!PP
      })()
    }

    function WP(PP) {
      return WP = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(PP) {
        return PP.__proto__ || Object.getPrototypeOf(PP)
      }, WP(PP)
    }

    function mP(PP, JP) {
      return mP = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(PP, JP) {
        return PP.__proto__ = JP, PP
      }, mP(PP, JP)
    }

    function OP(PP, JP, RP) {
      return (JP = rP(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }

    function rP(PP) {
      var JP = function(PP, JP) {
        if ("object" != ZP(PP) || !PP) return PP;
        var RP = PP[Symbol.toPrimitive];
        if (void 0 !== RP) {
          var AP = RP.call(PP, JP || "default");
          if ("object" != ZP(AP)) return AP;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JP ? String : Number)(PP)
      }(PP, "string");
      return "symbol" == ZP(JP) ? JP : JP + ""
    }
    var XP = function(PP) {
      function JP(PP) {
        var RP;
        return function(PP, JP) {
          if (!(PP instanceof JP)) throw new TypeError("Cannot call a class as a function")
        }(this, JP), (RP = YP(this, JP, [PP])).state = {
          fontSize: "",
          letterSpacing: ""
        }, RP
      }
      return function(PP, JP) {
        if ("function" !== typeof JP && null !== JP) throw new TypeError("Super expression must either be null or a function");
        PP.prototype = Object.create(JP && JP.prototype, {
          constructor: {
            value: PP,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(PP, "prototype", {
          writable: !1
        }), JP && mP(PP, JP)
      }(JP, PP), RP = JP, SP = [{
        key: "renderTickItem",
        value: function(PP, JP, RP) {
          var fP = (0, lP.d)(JP.className, "recharts-cartesian-axis-tick-value");
          return AP.isValidElement(PP) ? AP.cloneElement(PP, TP(TP({}, JP), {}, {
            className: fP
          })) : sP()(PP) ? PP(TP(TP({}, JP), {}, {
            className: fP
          })) : AP.createElement(gP.e, nP({}, JP, {
            className: "recharts-cartesian-axis-tick-value"
          }), RP)
        }
      }], (fP = [{
        key: "shouldComponentUpdate",
        value: function(PP, JP) {
          var RP = PP.viewBox,
            AP = hP(PP, xP),
            fP = this.props,
            sP = fP.viewBox,
            SP = hP(fP, LP);
          return !(0, wP.b)(RP, sP) || !(0, wP.b)(AP, SP) || !(0, wP.b)(JP, this.state)
        }
      }, {
        key: "componentDidMount",
        value: function() {
          var PP = this.layerReference;
          if (PP) {
            var JP = PP.getElementsByClassName("recharts-cartesian-axis-tick-value")[0];
            JP && this.setState({
              fontSize: window.getComputedStyle(JP).fontSize,
              letterSpacing: window.getComputedStyle(JP).letterSpacing
            })
          }
        }
      }, {
        key: "getTickLineCoord",
        value: function(PP) {
          var JP, RP, AP, fP, sP, SP, GP = this.props,
            lP = GP.x,
            wP = GP.y,
            IP = GP.width,
            gP = GP.height,
            jP = GP.orientation,
            yP = GP.tickSize,
            zP = GP.mirror,
            pP = GP.tickMargin,
            xP = zP ? -1 : 1,
            LP = PP.tickSize || yP,
            HP = (0, vP.A)(PP.tickCoord) ? PP.tickCoord : PP.coordinate;
          switch (jP) {
            case "top":
              JP = RP = PP.coordinate, SP = (AP = (fP = wP + +!zP * gP) - xP * LP) - xP * pP, sP = HP;
              break;
            case "left":
              AP = fP = PP.coordinate, sP = (JP = (RP = lP + +!zP * IP) - xP * LP) - xP * pP, SP = HP;
              break;
            case "right":
              AP = fP = PP.coordinate, sP = (JP = (RP = lP + +zP * IP) + xP * LP) + xP * pP, SP = HP;
              break;
            default:
              JP = RP = PP.coordinate, SP = (AP = (fP = wP + +zP * gP) + xP * LP) + xP * pP, sP = HP
          }
          return {
            line: {
              x1: JP,
              y1: AP,
              x2: RP,
              y2: fP
            },
            cg: {
              x: sP,
              y: SP
            }
          }
        }
      }, {
        key: "getTickTextAnchor",
        value: function() {
          var PP, JP = this.props,
            RP = JP.orientation,
            AP = JP.mirror;
          switch (RP) {
            case "left":
              PP = AP ? "start" : "end";
              break;
            case "right":
              PP = AP ? "end" : "start";
              break;
            default:
              PP = "middle"
          }
          return PP
        }
      }, {
        key: "getTickVerticalAnchor",
        value: function() {
          var PP = this.props,
            JP = PP.orientation,
            RP = PP.mirror,
            AP = "end";
          switch (JP) {
            case "left":
            case "right":
              AP = "middle";
              break;
            case "top":
              AP = RP ? "start" : "end";
              break;
            default:
              AP = RP ? "end" : "start"
          }
          return AP
        }
      }, {
        key: "renderAxisLine",
        value: function() {
          var PP = this.props,
            JP = PP.x,
            RP = PP.y,
            fP = PP.width,
            sP = PP.height,
            SP = PP.orientation,
            wP = PP.mirror,
            IP = PP.axisLine,
            gP = TP(TP(TP({}, (0, zP.b)(this.props, !1)), (0, zP.b)(IP, !1)), {}, {
              fill: "none"
            });
          if ("top" === SP || "bottom" === SP) {
            var jP = +("top" === SP && !wP || "bottom" === SP && wP);
            gP = TP(TP({}, gP), {}, {
              x1: JP,
              y1: RP + jP * sP,
              x2: JP + fP,
              y2: RP + jP * sP
            })
          } else {
            var vP = +("left" === SP && !wP || "right" === SP && wP);
            gP = TP(TP({}, gP), {}, {
              x1: JP + vP * fP,
              y1: RP,
              x2: JP + vP * fP,
              y2: RP + sP
            })
          }
          return AP.createElement("line", nP({}, gP, {
            className: (0, lP.d)("recharts-cartesian-axis-line", GP()(IP, "className"))
          }))
        }
      }, {
        key: "renderTicks",
        value: function(PP, RP, fP) {
          var SP = this,
            wP = this.props,
            gP = wP.tickLine,
            jP = wP.stroke,
            vP = wP.cg,
            xP = wP.tickFormatter,
            LP = wP.unit,
            HP = (0, pP.d)(TP(TP({}, this.props), {}, {
              ticks: PP
            }), RP, fP),
            ZP = this.getTickTextAnchor(),
            DP = this.getTickVerticalAnchor(),
            hP = (0, zP.b)(this.props, !1),
            aP = (0, zP.b)(vP, !1),
            YP = TP(TP({}, hP), {}, {
              fill: "none"
            }, (0, zP.b)(gP, !1)),
            iP = HP.map((function(PP, RP) {
              var fP = SP.getTickLineCoord(PP),
                wP = fP.line,
                zP = fP.cg,
                pP = TP(TP(TP(TP({
                  textAnchor: ZP,
                  verticalAnchor: DP
                }, hP), {}, {
                  stroke: "none",
                  fill: jP
                }, aP), zP), {}, {
                  index: RP,
                  payload: PP,
                  visibleTicksCount: HP.length,
                  tickFormatter: xP
                });
              return AP.createElement(IP.d, nP({
                className: "recharts-cartesian-axis-tick",
                key: "tick-".concat(PP.value, "-").concat(PP.coordinate, "-").concat(PP.tickCoord)
              }, (0, yP.h)(SP.props, PP, RP)), gP && AP.createElement("line", nP({}, YP, wP, {
                className: (0, lP.d)("recharts-cartesian-axis-tick-line", GP()(gP, "className"))
              })), vP && JP.renderTickItem(vP, pP, "".concat(sP()(xP) ? xP(PP.value, RP) : PP.value).concat(LP || "")))
            }));
          return AP.createElement("g", {
            className: "recharts-cartesian-axis-ticks"
          }, iP)
        }
      }, {
        key: "render",
        value: function() {
          var PP = this,
            JP = this.props,
            RP = JP.axisLine,
            fP = JP.width,
            SP = JP.height,
            GP = JP.ticksGenerator,
            wP = JP.className;
          if (JP.hide) return null;
          var gP = this.props,
            vP = gP.ticks,
            yP = hP(gP, HP),
            zP = vP;
          return sP()(GP) && (zP = vP && vP.length > 0 ? GP(this.props) : GP(yP)), fP <= 0 || SP <= 0 || !zP || !zP.length ? null : AP.createElement(IP.d, {
            className: (0, lP.d)("recharts-cartesian-axis", wP),
            ref: function(JP) {
              PP.layerReference = JP
            }
          }, RP && this.renderAxisLine(), this.renderTicks(zP, this.state.fontSize, this.state.letterSpacing), jP.d.renderCallByParent(this.props))
        }
      }]) && aP(RP.prototype, fP), SP && aP(RP, SP), Object.defineProperty(RP, "prototype", {
        writable: !1
      }), RP;
      var RP, fP, SP
    }(AP.Component);
    OP(XP, "displayName", "CartesianAxis"), OP(XP, "defaultProps", {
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
      cg: !0,
      mirror: !1,
      minTickGap: 5,
      tickSize: 6,
      tickMargin: 2,
      interval: "preserveEnd"
    })
  },
  8474: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => OP
    });
    var AP = RP(71),
      fP = RP(7331),
      sP = RP.n(fP),
      SP = RP(7490),
      GP = RP(7247),
      lP = RP(7494),
      wP = RP(8219),
      IP = RP(8467),
      gP = RP(8462),
      jP = RP(8413),
      vP = ["x1", "y1", "x2", "y2", "key"],
      yP = ["offset"];

    function zP(PP) {
      return zP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, zP(PP)
    }

    function pP(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function xP(PP) {
      for (var JP = 1; JP < arguments.length; JP++) {
        var RP = null != arguments[JP] ? arguments[JP] : {};
        JP % 2 ? pP(Object(RP), !0).forEach((function(JP) {
          LP(PP, JP, RP[JP])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : pP(Object(RP)).forEach((function(JP) {
          Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
        }))
      }
      return PP
    }

    function LP(PP, JP, RP) {
      return (JP = function(PP) {
        var JP = function(PP, JP) {
          if ("object" != zP(PP) || !PP) return PP;
          var RP = PP[Symbol.toPrimitive];
          if (void 0 !== RP) {
            var AP = RP.call(PP, JP || "default");
            if ("object" != zP(AP)) return AP;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JP ? String : Number)(PP)
        }(PP, "string");
        return "symbol" == zP(JP) ? JP : JP + ""
      }(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }

    function HP() {
      return HP = Object.assign ? Object.assign.bind() : function(PP) {
        for (var JP = 1; JP < arguments.length; JP++) {
          var RP = arguments[JP];
          for (var AP in RP) Object.prototype.hasOwnProperty.call(RP, AP) && (PP[AP] = RP[AP])
        }
        return PP
      }, HP.apply(this, arguments)
    }

    function ZP(PP, JP) {
      if (null == PP) return {};
      var RP, AP, fP = function(PP, JP) {
        if (null == PP) return {};
        var RP = {};
        for (var AP in PP)
          if (Object.prototype.hasOwnProperty.call(PP, AP)) {
            if (JP.indexOf(AP) >= 0) continue;
            RP[AP] = PP[AP]
          } return RP
      }(PP, JP);
      if (Object.getOwnPropertySymbols) {
        var sP = Object.getOwnPropertySymbols(PP);
        for (AP = 0; AP < sP.length; AP++) RP = sP[AP], JP.indexOf(RP) >= 0 || Object.prototype.propertyIsEnumerable.call(PP, RP) && (fP[RP] = PP[RP])
      }
      return fP
    }
    var nP = function(PP) {
      var JP = PP.fill;
      if (!JP || "none" === JP) return null;
      var RP = PP.fillOpacity,
        fP = PP.x,
        sP = PP.y,
        SP = PP.width,
        GP = PP.height,
        lP = PP.ry;
      return AP.createElement("rect", {
        x: fP,
        y: sP,
        ry: lP,
        width: SP,
        height: GP,
        stroke: "none",
        fill: JP,
        fillOpacity: RP,
        className: "recharts-cartesian-grid-bg"
      })
    };

    function DP(PP, JP) {
      var RP;
      if (AP.isValidElement(PP)) RP = AP.cloneElement(PP, JP);
      else if (sP()(PP)) RP = PP(JP);
      else {
        var fP = JP.x1,
          SP = JP.y1,
          GP = JP.x2,
          wP = JP.y2,
          IP = JP.key,
          gP = ZP(JP, vP),
          jP = (0, lP.b)(gP, !1),
          zP = (jP.offset, ZP(jP, yP));
        RP = AP.createElement("line", HP({}, zP, {
          x1: fP,
          y1: SP,
          x2: GP,
          y2: wP,
          fill: "none",
          key: IP
        }))
      }
      return RP
    }

    function TP(PP) {
      var JP = PP.x,
        RP = PP.width,
        fP = PP.horizontal,
        sP = void 0 === fP || fP,
        SP = PP.horizontalPoints;
      if (!sP || !SP || !SP.length) return null;
      var GP = SP.map((function(AP, fP) {
        var SP = xP(xP({}, PP), {}, {
          x1: JP,
          y1: AP,
          x2: JP + RP,
          y2: AP,
          key: "line-".concat(fP),
          index: fP
        });
        return DP(sP, SP)
      }));
      return AP.createElement("g", {
        className: "recharts-cartesian-grid-horizontal"
      }, GP)
    }

    function hP(PP) {
      var JP = PP.y,
        RP = PP.height,
        fP = PP.vertical,
        sP = void 0 === fP || fP,
        SP = PP.verticalPoints;
      if (!sP || !SP || !SP.length) return null;
      var GP = SP.map((function(AP, fP) {
        var SP = xP(xP({}, PP), {}, {
          x1: AP,
          y1: JP,
          x2: AP,
          y2: JP + RP,
          key: "line-".concat(fP),
          index: fP
        });
        return DP(sP, SP)
      }));
      return AP.createElement("g", {
        className: "recharts-cartesian-grid-vertical"
      }, GP)
    }

    function aP(PP) {
      var JP = PP.horizontalFill,
        RP = PP.fillOpacity,
        fP = PP.x,
        sP = PP.y,
        SP = PP.width,
        GP = PP.height,
        lP = PP.horizontalPoints,
        wP = PP.horizontal;
      if (!(void 0 === wP || wP) || !JP || !JP.length) return null;
      var IP = lP.map((function(PP) {
        return Math.round(PP + sP - sP)
      })).sort((function(PP, JP) {
        return PP - JP
      }));
      sP !== IP[0] && IP.unshift(0);
      var gP = IP.map((function(PP, lP) {
        var wP = !IP[lP + 1] ? sP + GP - PP : IP[lP + 1] - PP;
        if (wP <= 0) return null;
        var gP = lP % JP.length;
        return AP.createElement("rect", {
          key: "react-".concat(lP),
          y: PP,
          x: fP,
          height: wP,
          width: SP,
          stroke: "none",
          fill: JP[gP],
          fillOpacity: RP,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return AP.createElement("g", {
        className: "recharts-cartesian-gridstripes-horizontal"
      }, gP)
    }

    function YP(PP) {
      var JP = PP.vertical,
        RP = void 0 === JP || JP,
        fP = PP.verticalFill,
        sP = PP.fillOpacity,
        SP = PP.x,
        GP = PP.y,
        lP = PP.width,
        wP = PP.height,
        IP = PP.verticalPoints;
      if (!RP || !fP || !fP.length) return null;
      var gP = IP.map((function(PP) {
        return Math.round(PP + SP - SP)
      })).sort((function(PP, JP) {
        return PP - JP
      }));
      SP !== gP[0] && gP.unshift(0);
      var jP = gP.map((function(PP, JP) {
        var RP = !gP[JP + 1] ? SP + lP - PP : gP[JP + 1] - PP;
        if (RP <= 0) return null;
        var IP = JP % fP.length;
        return AP.createElement("rect", {
          key: "react-".concat(JP),
          x: PP,
          y: GP,
          width: RP,
          height: wP,
          stroke: "none",
          fill: fP[IP],
          fillOpacity: sP,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return AP.createElement("g", {
        className: "recharts-cartesian-gridstripes-vertical"
      }, jP)
    }
    var iP = function(PP, JP) {
        var RP = PP.xAxis,
          AP = PP.width,
          fP = PP.height,
          sP = PP.offset;
        return (0, wP.I)((0, IP.d)(xP(xP(xP({}, gP.d.defaultProps), RP), {}, {
          ticks: (0, wP.$)(RP, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: AP,
            height: fP
          }
        })), sP.left, sP.left + sP.width, JP)
      },
      WP = function(PP, JP) {
        var RP = PP.yAxis,
          AP = PP.width,
          fP = PP.height,
          sP = PP.offset;
        return (0, wP.I)((0, IP.d)(xP(xP(xP({}, gP.d.defaultProps), RP), {}, {
          ticks: (0, wP.$)(RP, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: AP,
            height: fP
          }
        })), sP.top, sP.top + sP.height, JP)
      },
      mP = {
        horizontal: !0,
        vertical: !0,
        horizontalPoints: [],
        verticalPoints: [],
        stroke: "#ccc",
        fill: "none",
        verticalFill: [],
        horizontalFill: []
      };

    function OP(PP) {
      var JP, RP, fP, lP, wP, IP, gP = (0, jP.h)(),
        vP = (0, jP.g)(),
        yP = (0, jP.p)(),
        pP = xP(xP({}, PP), {}, {
          stroke: null !== (JP = PP.stroke) && void 0 !== JP ? JP : mP.stroke,
          fill: null !== (RP = PP.fill) && void 0 !== RP ? RP : mP.fill,
          horizontal: null !== (fP = PP.horizontal) && void 0 !== fP ? fP : mP.horizontal,
          horizontalFill: null !== (lP = PP.horizontalFill) && void 0 !== lP ? lP : mP.horizontalFill,
          vertical: null !== (wP = PP.vertical) && void 0 !== wP ? wP : mP.vertical,
          verticalFill: null !== (IP = PP.verticalFill) && void 0 !== IP ? IP : mP.verticalFill,
          x: (0, GP.A)(PP.x) ? PP.x : yP.left,
          y: (0, GP.A)(PP.y) ? PP.y : yP.top,
          width: (0, GP.A)(PP.width) ? PP.width : yP.width,
          height: (0, GP.A)(PP.height) ? PP.height : yP.height
        }),
        LP = pP.x,
        ZP = pP.y,
        DP = pP.width,
        OP = pP.height,
        rP = pP.syncWithTicks,
        XP = pP.horizontalValues,
        oP = pP.verticalValues,
        NP = (0, jP.f)(),
        cP = (0, jP.A)();
      if (!(0, GP.A)(DP) || DP <= 0 || !(0, GP.A)(OP) || OP <= 0 || !(0, GP.A)(LP) || LP !== +LP || !(0, GP.A)(ZP) || ZP !== +ZP) return null;
      var FP = pP.verticalCoordinatesGenerator || iP,
        kP = pP.horizontalCoordinatesGenerator || WP,
        qP = pP.horizontalPoints,
        eP = pP.verticalPoints;
      if ((!qP || !qP.length) && sP()(kP)) {
        var dP = XP && XP.length,
          KP = kP({
            yAxis: cP ? xP(xP({}, cP), {}, {
              ticks: dP ? XP : cP.ticks
            }) : void 0,
            width: gP,
            height: vP,
            offset: yP
          }, !!dP || rP);
        (0, SP.b)(Array.isArray(KP), "horizontalCoordinatesGenerator should return Array but instead it returned [".concat(zP(KP), "]")), Array.isArray(KP) && (qP = KP)
      }
      if ((!eP || !eP.length) && sP()(FP)) {
        var BP = oP && oP.length,
          QP = FP({
            xAxis: NP ? xP(xP({}, NP), {}, {
              ticks: BP ? oP : NP.ticks
            }) : void 0,
            width: gP,
            height: vP,
            offset: yP
          }, !!BP || rP);
        (0, SP.b)(Array.isArray(QP), "verticalCoordinatesGenerator should return Array but instead it returned [".concat(zP(QP), "]")), Array.isArray(QP) && (eP = QP)
      }
      return AP.createElement("g", {
        className: "recharts-cartesian-grid"
      }, AP.createElement(nP, {
        fill: pP.fill,
        fillOpacity: pP.fillOpacity,
        x: pP.x,
        y: pP.y,
        width: pP.width,
        height: pP.height,
        ry: pP.ry
      }), AP.createElement(TP, HP({}, pP, {
        offset: yP,
        horizontalPoints: qP,
        xAxis: NP,
        yAxis: cP
      })), AP.createElement(hP, HP({}, pP, {
        offset: yP,
        verticalPoints: eP,
        xAxis: NP,
        yAxis: cP
      })), AP.createElement(aP, HP({}, pP, {
        horizontalPoints: qP
      })), AP.createElement(YP, HP({}, pP, {
        verticalPoints: eP
      })))
    }
    OP.displayName = "CartesianGrid"
  },
  8296: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => ZP
    });
    var AP = RP(71),
      fP = RP(8044),
      sP = RP(8051),
      SP = RP(7494),
      GP = ["offset", "layout", "width", "dataKey", "data", "dataPointFormatter", "xAxis", "yAxis"];

    function lP(PP) {
      return lP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, lP(PP)
    }

    function wP() {
      return wP = Object.assign ? Object.assign.bind() : function(PP) {
        for (var JP = 1; JP < arguments.length; JP++) {
          var RP = arguments[JP];
          for (var AP in RP) Object.prototype.hasOwnProperty.call(RP, AP) && (PP[AP] = RP[AP])
        }
        return PP
      }, wP.apply(this, arguments)
    }

    function IP(PP, JP) {
      return function(PP) {
        if (Array.isArray(PP)) return PP
      }(PP) || function(PP, JP) {
        var RP = null == PP ? null : "undefined" != typeof Symbol && PP[Symbol.iterator] || PP["@@iterator"];
        if (null != RP) {
          var AP, fP, sP, SP, GP = [],
            lP = !0,
            wP = !1;
          try {
            if (sP = (RP = RP.call(PP)).next, 0 === JP) {
              if (Object(RP) !== RP) return;
              lP = !1
            } else
              for (; !(lP = (AP = sP.call(RP)).done) && (GP.push(AP.value), GP.length !== JP); lP = !0);
          } catch (PP) {
            wP = !0, fP = PP
          } finally {
            try {
              if (!lP && null != RP.return && (SP = RP.return(), Object(SP) !== SP)) return
            } finally {
              if (wP) throw fP
            }
          }
          return GP
        }
      }(PP, JP) || function(PP, JP) {
        if (!PP) return;
        if ("string" === typeof PP) return gP(PP, JP);
        var RP = Object.prototype.toString.call(PP).slice(8, -1);
        "Object" === RP && PP.constructor && (RP = PP.constructor.name);
        if ("Map" === RP || "Set" === RP) return Array.from(PP);
        if ("Arguments" === RP || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(RP)) return gP(PP, JP)
      }(PP, JP) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function gP(PP, JP) {
      (null == JP || JP > PP.length) && (JP = PP.length);
      for (var RP = 0, AP = new Array(JP); RP < JP; RP++) AP[RP] = PP[RP];
      return AP
    }

    function jP(PP, JP) {
      if (null == PP) return {};
      var RP, AP, fP = function(PP, JP) {
        if (null == PP) return {};
        var RP = {};
        for (var AP in PP)
          if (Object.prototype.hasOwnProperty.call(PP, AP)) {
            if (JP.indexOf(AP) >= 0) continue;
            RP[AP] = PP[AP]
          } return RP
      }(PP, JP);
      if (Object.getOwnPropertySymbols) {
        var sP = Object.getOwnPropertySymbols(PP);
        for (AP = 0; AP < sP.length; AP++) RP = sP[AP], JP.indexOf(RP) >= 0 || Object.prototype.propertyIsEnumerable.call(PP, RP) && (fP[RP] = PP[RP])
      }
      return fP
    }

    function vP(PP, JP) {
      for (var RP = 0; RP < JP.length; RP++) {
        var AP = JP[RP];
        AP.enumerable = AP.enumerable || !1, AP.configurable = !0, "value" in AP && (AP.writable = !0), Object.defineProperty(PP, HP(AP.key), AP)
      }
    }

    function yP(PP, JP, RP) {
      return JP = pP(JP),
        function(PP, JP) {
          if (JP && ("object" === lP(JP) || "function" === typeof JP)) return JP;
          if (void 0 !== JP) throw new TypeError("Derived constructors may only return object or undefined");
          return function(PP) {
            if (void 0 === PP) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return PP
          }(PP)
        }(PP, zP() ? Reflect.construct(JP, RP || [], pP(PP).constructor) : JP.apply(PP, RP))
    }

    function zP() {
      try {
        var PP = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (PP) {}
      return (zP = function() {
        return !!PP
      })()
    }

    function pP(PP) {
      return pP = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(PP) {
        return PP.__proto__ || Object.getPrototypeOf(PP)
      }, pP(PP)
    }

    function xP(PP, JP) {
      return xP = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(PP, JP) {
        return PP.__proto__ = JP, PP
      }, xP(PP, JP)
    }

    function LP(PP, JP, RP) {
      return (JP = HP(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }

    function HP(PP) {
      var JP = function(PP, JP) {
        if ("object" != lP(PP) || !PP) return PP;
        var RP = PP[Symbol.toPrimitive];
        if (void 0 !== RP) {
          var AP = RP.call(PP, JP || "default");
          if ("object" != lP(AP)) return AP;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JP ? String : Number)(PP)
      }(PP, "string");
      return "symbol" == lP(JP) ? JP : JP + ""
    }
    var ZP = function(PP) {
      function JP() {
        return function(PP, JP) {
          if (!(PP instanceof JP)) throw new TypeError("Cannot call a class as a function")
        }(this, JP), yP(this, JP, arguments)
      }
      return function(PP, JP) {
        if ("function" !== typeof JP && null !== JP) throw new TypeError("Super expression must either be null or a function");
        PP.prototype = Object.create(JP && JP.prototype, {
          constructor: {
            value: PP,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(PP, "prototype", {
          writable: !1
        }), JP && xP(PP, JP)
      }(JP, PP), RP = JP, (lP = [{
        key: "render",
        value: function() {
          var PP = this.props,
            JP = PP.offset,
            RP = PP.layout,
            lP = PP.width,
            gP = PP.dataKey,
            vP = PP.data,
            yP = PP.dataPointFormatter,
            zP = PP.xAxis,
            pP = PP.yAxis,
            xP = jP(PP, GP),
            LP = (0, SP.b)(xP, !1);
          "x" === this.props.direction && "number" !== zP.type && (0, fP.e)(!1);
          var HP = vP.map((function(PP) {
            var fP = yP(PP, gP),
              SP = fP.x,
              GP = fP.y,
              jP = fP.value,
              vP = fP.errorVal;
            if (!vP) return null;
            var xP, HP, ZP = [];
            if (Array.isArray(vP)) {
              var nP = IP(vP, 2);
              xP = nP[0], HP = nP[1]
            } else xP = HP = vP;
            if ("vertical" === RP) {
              var DP = zP.scale,
                TP = GP + JP,
                hP = TP + lP,
                aP = TP - lP,
                YP = DP(jP - xP),
                iP = DP(jP + HP);
              ZP.push({
                x1: iP,
                y1: hP,
                x2: iP,
                y2: aP
              }), ZP.push({
                x1: YP,
                y1: TP,
                x2: iP,
                y2: TP
              }), ZP.push({
                x1: YP,
                y1: hP,
                x2: YP,
                y2: aP
              })
            } else if ("horizontal" === RP) {
              var WP = pP.scale,
                mP = SP + JP,
                OP = mP - lP,
                rP = mP + lP,
                XP = WP(jP - xP),
                oP = WP(jP + HP);
              ZP.push({
                x1: OP,
                y1: oP,
                x2: rP,
                y2: oP
              }), ZP.push({
                x1: mP,
                y1: XP,
                x2: mP,
                y2: oP
              }), ZP.push({
                x1: OP,
                y1: XP,
                x2: rP,
                y2: XP
              })
            }
            return AP.createElement(sP.d, wP({
              className: "recharts-errorBar",
              key: "bar-".concat(ZP.map((function(PP) {
                return "".concat(PP.x1, "-").concat(PP.x2, "-").concat(PP.y1, "-").concat(PP.y2)
              })))
            }, LP), ZP.map((function(PP) {
              return AP.createElement("line", wP({}, PP, {
                key: "line-".concat(PP.x1, "-").concat(PP.x2, "-").concat(PP.y1, "-").concat(PP.y2)
              }))
            })))
          }));
          return AP.createElement(sP.d, {
            className: "recharts-errorBars"
          }, HP)
        }
      }]) && vP(RP.prototype, lP), gP && vP(RP, gP), Object.defineProperty(RP, "prototype", {
        writable: !1
      }), RP;
      var RP, lP, gP
    }(AP.Component);
    LP(ZP, "defaultProps", {
      stroke: "black",
      strokeWidth: 1.5,
      width: 5,
      offset: 0,
      layout: "horizontal"
    }), LP(ZP, "displayName", "ErrorBar")
  },
  8451: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => kP
    });
    var AP = RP(71),
      fP = RP(8210),
      sP = RP(7331),
      SP = RP.n(sP),
      GP = RP(7484),
      lP = RP.n(GP),
      wP = RP(8290),
      IP = RP.n(wP),
      gP = RP(7159),
      jP = RP(8437),
      vP = RP(8195),
      yP = RP(8051),
      zP = RP(8372),
      pP = RP(8296),
      xP = RP(7247),
      LP = RP(7494),
      HP = RP(8063),
      ZP = RP(8219),
      nP = ["type", "layout", "connectNulls", "ref"],
      DP = ["key"];

    function TP(PP) {
      return TP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, TP(PP)
    }

    function hP(PP, JP) {
      if (null == PP) return {};
      var RP, AP, fP = function(PP, JP) {
        if (null == PP) return {};
        var RP = {};
        for (var AP in PP)
          if (Object.prototype.hasOwnProperty.call(PP, AP)) {
            if (JP.indexOf(AP) >= 0) continue;
            RP[AP] = PP[AP]
          } return RP
      }(PP, JP);
      if (Object.getOwnPropertySymbols) {
        var sP = Object.getOwnPropertySymbols(PP);
        for (AP = 0; AP < sP.length; AP++) RP = sP[AP], JP.indexOf(RP) >= 0 || Object.prototype.propertyIsEnumerable.call(PP, RP) && (fP[RP] = PP[RP])
      }
      return fP
    }

    function aP() {
      return aP = Object.assign ? Object.assign.bind() : function(PP) {
        for (var JP = 1; JP < arguments.length; JP++) {
          var RP = arguments[JP];
          for (var AP in RP) Object.prototype.hasOwnProperty.call(RP, AP) && (PP[AP] = RP[AP])
        }
        return PP
      }, aP.apply(this, arguments)
    }

    function YP(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function iP(PP) {
      for (var JP = 1; JP < arguments.length; JP++) {
        var RP = null != arguments[JP] ? arguments[JP] : {};
        JP % 2 ? YP(Object(RP), !0).forEach((function(JP) {
          cP(PP, JP, RP[JP])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : YP(Object(RP)).forEach((function(JP) {
          Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
        }))
      }
      return PP
    }

    function WP(PP) {
      return function(PP) {
        if (Array.isArray(PP)) return mP(PP)
      }(PP) || function(PP) {
        if ("undefined" !== typeof Symbol && null != PP[Symbol.iterator] || null != PP["@@iterator"]) return Array.from(PP)
      }(PP) || function(PP, JP) {
        if (!PP) return;
        if ("string" === typeof PP) return mP(PP, JP);
        var RP = Object.prototype.toString.call(PP).slice(8, -1);
        "Object" === RP && PP.constructor && (RP = PP.constructor.name);
        if ("Map" === RP || "Set" === RP) return Array.from(PP);
        if ("Arguments" === RP || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(RP)) return mP(PP, JP)
      }(PP) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function mP(PP, JP) {
      (null == JP || JP > PP.length) && (JP = PP.length);
      for (var RP = 0, AP = new Array(JP); RP < JP; RP++) AP[RP] = PP[RP];
      return AP
    }

    function OP(PP, JP) {
      for (var RP = 0; RP < JP.length; RP++) {
        var AP = JP[RP];
        AP.enumerable = AP.enumerable || !1, AP.configurable = !0, "value" in AP && (AP.writable = !0), Object.defineProperty(PP, FP(AP.key), AP)
      }
    }

    function rP(PP, JP, RP) {
      return JP = oP(JP),
        function(PP, JP) {
          if (JP && ("object" === TP(JP) || "function" === typeof JP)) return JP;
          if (void 0 !== JP) throw new TypeError("Derived constructors may only return object or undefined");
          return function(PP) {
            if (void 0 === PP) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return PP
          }(PP)
        }(PP, XP() ? Reflect.construct(JP, RP || [], oP(PP).constructor) : JP.apply(PP, RP))
    }

    function XP() {
      try {
        var PP = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (PP) {}
      return (XP = function() {
        return !!PP
      })()
    }

    function oP(PP) {
      return oP = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(PP) {
        return PP.__proto__ || Object.getPrototypeOf(PP)
      }, oP(PP)
    }

    function NP(PP, JP) {
      return NP = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(PP, JP) {
        return PP.__proto__ = JP, PP
      }, NP(PP, JP)
    }

    function cP(PP, JP, RP) {
      return (JP = FP(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }

    function FP(PP) {
      var JP = function(PP, JP) {
        if ("object" != TP(PP) || !PP) return PP;
        var RP = PP[Symbol.toPrimitive];
        if (void 0 !== RP) {
          var AP = RP.call(PP, JP || "default");
          if ("object" != TP(AP)) return AP;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JP ? String : Number)(PP)
      }(PP, "string");
      return "symbol" == TP(JP) ? JP : JP + ""
    }
    var kP = function(PP) {
      function JP() {
        var PP;
        ! function(PP, JP) {
          if (!(PP instanceof JP)) throw new TypeError("Cannot call a class as a function")
        }(this, JP);
        for (var RP = arguments.length, AP = new Array(RP), fP = 0; fP < RP; fP++) AP[fP] = arguments[fP];
        return cP(PP = rP(this, JP, [].concat(AP)), "state", {
          isAnimationFinished: !0,
          totalLength: 0
        }), cP(PP, "generateSimpleStrokeDasharray", (function(PP, JP) {
          return "".concat(JP, "px ").concat(PP - JP, "px")
        })), cP(PP, "getStrokeDasharray", (function(RP, AP, fP) {
          var sP = fP.reduce((function(PP, JP) {
            return PP + JP
          }));
          if (!sP) return PP.generateSimpleStrokeDasharray(AP, RP);
          for (var SP = Math.floor(RP / sP), GP = RP % sP, lP = AP - RP, wP = [], IP = 0, gP = 0; IP < fP.length; gP += fP[IP], ++IP)
            if (gP + fP[IP] > GP) {
              wP = [].concat(WP(fP.slice(0, IP)), [GP - gP]);
              break
            } var jP = wP.length % 2 === 0 ? [0, lP] : [lP];
          return [].concat(WP(JP.repeat(fP, SP)), WP(wP), jP).map((function(PP) {
            return "".concat(PP, "px")
          })).join(", ")
        })), cP(PP, "id", (0, xP.I)("recharts-line-")), cP(PP, "pathRef", (function(JP) {
          PP.mainCurve = JP
        })), cP(PP, "handleAnimationEnd", (function() {
          PP.setState({
            isAnimationFinished: !0
          }), PP.props.onAnimationEnd && PP.props.onAnimationEnd()
        })), cP(PP, "handleAnimationStart", (function() {
          PP.setState({
            isAnimationFinished: !1
          }), PP.props.onAnimationStart && PP.props.onAnimationStart()
        })), PP
      }
      return function(PP, JP) {
        if ("function" !== typeof JP && null !== JP) throw new TypeError("Super expression must either be null or a function");
        PP.prototype = Object.create(JP && JP.prototype, {
          constructor: {
            value: PP,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(PP, "prototype", {
          writable: !1
        }), JP && NP(PP, JP)
      }(JP, PP), RP = JP, sP = [{
        key: "componentDidMount",
        value: function() {
          if (this.props.isAnimationActive) {
            var PP = this.getTotalLength();
            this.setState({
              totalLength: PP
            })
          }
        }
      }, {
        key: "componentDidUpdate",
        value: function() {
          if (this.props.isAnimationActive) {
            var PP = this.getTotalLength();
            PP !== this.state.totalLength && this.setState({
              totalLength: PP
            })
          }
        }
      }, {
        key: "getTotalLength",
        value: function() {
          var PP = this.mainCurve;
          try {
            return PP && PP.getTotalLength && PP.getTotalLength() || 0
          } catch (JP) {
            return 0
          }
        }
      }, {
        key: "renderErrorBar",
        value: function(PP, JP) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var RP = this.props,
            fP = RP.points,
            sP = RP.xAxis,
            SP = RP.yAxis,
            GP = RP.layout,
            lP = RP.children,
            wP = (0, LP.f)(lP, pP.c);
          if (!wP) return null;
          var IP = function(PP, JP) {
              return {
                x: PP.x,
                y: PP.y,
                value: PP.value,
                errorVal: (0, ZP.db)(PP.payload, JP)
              }
            },
            gP = {
              clipPath: PP ? "url(#clipPath-".concat(JP, ")") : null
            };
          return AP.createElement(yP.d, gP, wP.map((function(PP) {
            return AP.cloneElement(PP, {
              key: "bar-".concat(PP.props.dataKey),
              data: fP,
              xAxis: sP,
              yAxis: SP,
              layout: GP,
              dataPointFormatter: IP
            })
          })))
        }
      }, {
        key: "renderDots",
        value: function(PP, RP, fP) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var sP = this.props,
            SP = sP.dot,
            GP = sP.points,
            lP = sP.dataKey,
            wP = (0, LP.b)(this.props, !1),
            IP = (0, LP.b)(SP, !0),
            gP = GP.map((function(PP, RP) {
              var AP = iP(iP(iP({
                key: "dot-".concat(RP),
                r: 3
              }, wP), IP), {}, {
                index: RP,
                cx: PP.x,
                cy: PP.y,
                value: PP.value,
                dataKey: lP,
                payload: PP.payload,
                points: GP
              });
              return JP.renderDotItem(SP, AP)
            })),
            jP = {
              clipPath: PP ? "url(#clipPath-".concat(RP ? "" : "dots-").concat(fP, ")") : null
            };
          return AP.createElement(yP.d, aP({
            className: "recharts-line-dots",
            key: "dots"
          }, jP), gP)
        }
      }, {
        key: "renderCurveStatically",
        value: function(PP, JP, RP, fP) {
          var sP = this.props,
            SP = sP.type,
            GP = sP.layout,
            lP = sP.connectNulls,
            wP = (sP.ref, hP(sP, nP)),
            IP = iP(iP(iP({}, (0, LP.b)(wP, !0)), {}, {
              fill: "none",
              className: "recharts-line-curve",
              clipPath: JP ? "url(#clipPath-".concat(RP, ")") : null,
              points: PP
            }, fP), {}, {
              type: SP,
              layout: GP,
              connectNulls: lP
            });
          return AP.createElement(jP.c, aP({}, IP, {
            pathRef: this.pathRef
          }))
        }
      }, {
        key: "renderCurveWithAnimation",
        value: function(PP, JP) {
          var RP = this,
            sP = this.props,
            SP = sP.points,
            GP = sP.strokeDasharray,
            lP = sP.isAnimationActive,
            wP = sP.animationBegin,
            IP = sP.animationDuration,
            gP = sP.animationEasing,
            jP = sP.animationId,
            vP = sP.animateNewValues,
            yP = sP.width,
            zP = sP.height,
            pP = this.state,
            LP = pP.prevPoints,
            HP = pP.totalLength;
          return AP.createElement(fP.d, {
            Yg: wP,
            duration: IP,
            isActive: lP,
            easing: gP,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "line-".concat(jP),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(AP) {
            var fP = AP.t;
            if (LP) {
              var sP = LP.length / SP.length,
                lP = SP.map((function(PP, JP) {
                  var RP = Math.floor(JP * sP);
                  if (LP[RP]) {
                    var AP = LP[RP],
                      SP = (0, xP.p)(AP.x, PP.x),
                      GP = (0, xP.p)(AP.y, PP.y);
                    return iP(iP({}, PP), {}, {
                      x: SP(fP),
                      y: GP(fP)
                    })
                  }
                  if (vP) {
                    var lP = (0, xP.p)(2 * yP, PP.x),
                      wP = (0, xP.p)(zP / 2, PP.y);
                    return iP(iP({}, PP), {}, {
                      x: lP(fP),
                      y: wP(fP)
                    })
                  }
                  return iP(iP({}, PP), {}, {
                    x: PP.x,
                    y: PP.y
                  })
                }));
              return RP.renderCurveStatically(lP, PP, JP)
            }
            var wP, IP = (0, xP.p)(0, HP)(fP);
            if (GP) {
              var gP = "".concat(GP).split(/[,\s]+/gim).map((function(PP) {
                return parseFloat(PP)
              }));
              wP = RP.getStrokeDasharray(IP, HP, gP)
            } else wP = RP.generateSimpleStrokeDasharray(HP, IP);
            return RP.renderCurveStatically(SP, PP, JP, {
              strokeDasharray: wP
            })
          }))
        }
      }, {
        key: "renderCurve",
        value: function(PP, JP) {
          var RP = this.props,
            AP = RP.points,
            fP = RP.isAnimationActive,
            sP = this.state,
            SP = sP.prevPoints,
            GP = sP.totalLength;
          return fP && AP && AP.length && (!SP && GP > 0 || !IP()(SP, AP)) ? this.renderCurveWithAnimation(PP, JP) : this.renderCurveStatically(AP, PP, JP)
        }
      }, {
        key: "render",
        value: function() {
          var PP, JP = this.props,
            RP = JP.hide,
            fP = JP.dot,
            sP = JP.points,
            SP = JP.className,
            GP = JP.xAxis,
            wP = JP.yAxis,
            IP = JP.top,
            jP = JP.left,
            vP = JP.width,
            pP = JP.height,
            xP = JP.isAnimationActive,
            HP = JP.id;
          if (RP || !sP || !sP.length) return null;
          var ZP = this.state.isAnimationFinished,
            nP = 1 === sP.length,
            DP = (0, gP.d)("recharts-line", SP),
            TP = GP && GP.allowDataOverflow,
            hP = wP && wP.allowDataOverflow,
            aP = TP || hP,
            YP = lP()(HP) ? this.id : HP,
            iP = null !== (PP = (0, LP.b)(fP, !1)) && void 0 !== PP ? PP : {
              r: 3,
              strokeWidth: 2
            },
            WP = iP.r,
            mP = void 0 === WP ? 3 : WP,
            OP = iP.strokeWidth,
            rP = void 0 === OP ? 2 : OP,
            XP = ((0, LP.n)(fP) ? fP : {}).clipDot,
            oP = void 0 === XP || XP,
            NP = 2 * mP + rP;
          return AP.createElement(yP.d, {
            className: DP
          }, TP || hP ? AP.createElement("defs", null, AP.createElement("clipPath", {
            id: "clipPath-".concat(YP)
          }, AP.createElement("rect", {
            x: TP ? jP : jP - vP / 2,
            y: hP ? IP : IP - pP / 2,
            width: TP ? vP : 2 * vP,
            height: hP ? pP : 2 * pP
          })), !oP && AP.createElement("clipPath", {
            id: "clipPath-dots-".concat(YP)
          }, AP.createElement("rect", {
            x: jP - NP / 2,
            y: IP - NP / 2,
            width: vP + NP,
            height: pP + NP
          }))) : null, !nP && this.renderCurve(aP, YP), this.renderErrorBar(aP, YP), (nP || fP) && this.renderDots(aP, oP, YP), (!xP || ZP) && zP.b.renderCallByParent(this.props, sP))
        }
      }], GP = [{
        key: "getDerivedStateFromProps",
        value: function(PP, JP) {
          return PP.animationId !== JP.prevAnimationId ? {
            prevAnimationId: PP.animationId,
            curPoints: PP.points,
            prevPoints: JP.curPoints
          } : PP.points !== JP.curPoints ? {
            curPoints: PP.points
          } : null
        }
      }, {
        key: "repeat",
        value: function(PP, JP) {
          for (var RP = PP.length % 2 !== 0 ? [].concat(WP(PP), [0]) : PP, AP = [], fP = 0; fP < JP; ++fP) AP = [].concat(WP(AP), WP(RP));
          return AP
        }
      }, {
        key: "renderDotItem",
        value: function(PP, JP) {
          var RP;
          if (AP.isValidElement(PP)) RP = AP.cloneElement(PP, JP);
          else if (SP()(PP)) RP = PP(JP);
          else {
            var fP = JP.key,
              sP = hP(JP, DP),
              GP = (0, gP.d)("recharts-line-dot", "boolean" !== typeof PP ? PP.className : "");
            RP = AP.createElement(vP.b, aP({
              key: fP
            }, sP, {
              className: GP
            }))
          }
          return RP
        }
      }], sP && OP(RP.prototype, sP), GP && OP(RP, GP), Object.defineProperty(RP, "prototype", {
        writable: !1
      }), RP;
      var RP, sP, GP
    }(AP.PureComponent);
    cP(kP, "displayName", "Line"), cP(kP, "defaultProps", {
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
      isAnimationActive: !HP.e.isSsr,
      animateNewValues: !0,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease",
      hide: !1,
      label: !1
    }), cP(kP, "getComposedData", (function(PP) {
      var JP = PP.props,
        RP = PP.xAxis,
        AP = PP.yAxis,
        fP = PP.xAxisTicks,
        sP = PP.yAxisTicks,
        SP = PP.dataKey,
        GP = PP.bandSize,
        wP = PP.displayedData,
        IP = PP.offset,
        gP = JP.layout;
      return iP({
        points: wP.map((function(PP, JP) {
          var wP = (0, ZP.db)(PP, SP);
          return "horizontal" === gP ? {
            x: (0, ZP.H)({
              axis: RP,
              ticks: fP,
              bandSize: GP,
              entry: PP,
              index: JP
            }),
            y: lP()(wP) ? null : AP.scale(wP),
            value: wP,
            payload: PP
          } : {
            x: lP()(wP) ? null : RP.scale(wP),
            y: (0, ZP.H)({
              axis: AP,
              ticks: sP,
              bandSize: GP,
              entry: PP,
              index: JP
            }),
            value: wP,
            payload: PP
          }
        })),
        layout: gP
      }, IP)
    }))
  },
  8399: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => rP
    });
    var AP = RP(71),
      fP = RP(7331),
      sP = RP.n(fP),
      SP = RP(8402),
      GP = RP.n(SP),
      lP = RP(7159),
      wP = RP(8051),
      IP = RP(8314),
      gP = RP(8324),
      jP = RP(7247),
      vP = RP(8328),
      yP = RP(7490),
      zP = RP(7494),
      pP = RP(8413);

    function xP(PP) {
      return xP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, xP(PP)
    }

    function LP(PP, JP) {
      for (var RP = 0; RP < JP.length; RP++) {
        var AP = JP[RP];
        AP.enumerable = AP.enumerable || !1, AP.configurable = !0, "value" in AP && (AP.writable = !0), Object.defineProperty(PP, YP(AP.key), AP)
      }
    }

    function HP(PP, JP, RP) {
      return JP = nP(JP),
        function(PP, JP) {
          if (JP && ("object" === xP(JP) || "function" === typeof JP)) return JP;
          if (void 0 !== JP) throw new TypeError("Derived constructors may only return object or undefined");
          return function(PP) {
            if (void 0 === PP) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return PP
          }(PP)
        }(PP, ZP() ? Reflect.construct(JP, RP || [], nP(PP).constructor) : JP.apply(PP, RP))
    }

    function ZP() {
      try {
        var PP = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (PP) {}
      return (ZP = function() {
        return !!PP
      })()
    }

    function nP(PP) {
      return nP = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(PP) {
        return PP.__proto__ || Object.getPrototypeOf(PP)
      }, nP(PP)
    }

    function DP(PP, JP) {
      return DP = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(PP, JP) {
        return PP.__proto__ = JP, PP
      }, DP(PP, JP)
    }

    function TP(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function hP(PP) {
      for (var JP = 1; JP < arguments.length; JP++) {
        var RP = null != arguments[JP] ? arguments[JP] : {};
        JP % 2 ? TP(Object(RP), !0).forEach((function(JP) {
          aP(PP, JP, RP[JP])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : TP(Object(RP)).forEach((function(JP) {
          Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
        }))
      }
      return PP
    }

    function aP(PP, JP, RP) {
      return (JP = YP(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }

    function YP(PP) {
      var JP = function(PP, JP) {
        if ("object" != xP(PP) || !PP) return PP;
        var RP = PP[Symbol.toPrimitive];
        if (void 0 !== RP) {
          var AP = RP.call(PP, JP || "default");
          if ("object" != xP(AP)) return AP;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JP ? String : Number)(PP)
      }(PP, "string");
      return "symbol" == xP(JP) ? JP : JP + ""
    }

    function iP(PP, JP) {
      return function(PP) {
        if (Array.isArray(PP)) return PP
      }(PP) || function(PP, JP) {
        var RP = null == PP ? null : "undefined" != typeof Symbol && PP[Symbol.iterator] || PP["@@iterator"];
        if (null != RP) {
          var AP, fP, sP, SP, GP = [],
            lP = !0,
            wP = !1;
          try {
            if (sP = (RP = RP.call(PP)).next, 0 === JP) {
              if (Object(RP) !== RP) return;
              lP = !1
            } else
              for (; !(lP = (AP = sP.call(RP)).done) && (GP.push(AP.value), GP.length !== JP); lP = !0);
          } catch (PP) {
            wP = !0, fP = PP
          } finally {
            try {
              if (!lP && null != RP.return && (SP = RP.return(), Object(SP) !== SP)) return
            } finally {
              if (wP) throw fP
            }
          }
          return GP
        }
      }(PP, JP) || function(PP, JP) {
        if (!PP) return;
        if ("string" === typeof PP) return WP(PP, JP);
        var RP = Object.prototype.toString.call(PP).slice(8, -1);
        "Object" === RP && PP.constructor && (RP = PP.constructor.name);
        if ("Map" === RP || "Set" === RP) return Array.from(PP);
        if ("Arguments" === RP || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(RP)) return WP(PP, JP)
      }(PP, JP) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function WP(PP, JP) {
      (null == JP || JP > PP.length) && (JP = PP.length);
      for (var RP = 0, AP = new Array(JP); RP < JP; RP++) AP[RP] = PP[RP];
      return AP
    }

    function mP() {
      return mP = Object.assign ? Object.assign.bind() : function(PP) {
        for (var JP = 1; JP < arguments.length; JP++) {
          var RP = arguments[JP];
          for (var AP in RP) Object.prototype.hasOwnProperty.call(RP, AP) && (PP[AP] = RP[AP])
        }
        return PP
      }, mP.apply(this, arguments)
    }

    function OP(PP) {
      var JP = PP.x,
        RP = PP.y,
        fP = PP.segment,
        SP = PP.xAxisId,
        xP = PP.yAxisId,
        LP = PP.shape,
        HP = PP.className,
        ZP = PP.alwaysShow,
        nP = (0, pP.l)(),
        DP = (0, pP.u)(SP),
        TP = (0, pP.y)(xP),
        aP = (0, pP.r)();
      if (!nP || !aP) return null;
      (0, yP.b)(void 0 === ZP, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
      var YP = function(PP, JP, RP, AP, fP, sP, SP, lP, wP) {
        var IP = fP.x,
          jP = fP.y,
          vP = fP.width,
          yP = fP.height;
        if (RP) {
          var zP = wP.y,
            pP = PP.y.apply(zP, {
              position: sP
            });
          if ((0, gP.e)(wP, "discard") && !PP.y.isInRange(pP)) return null;
          var xP = [{
            x: IP + vP,
            y: pP
          }, {
            x: IP,
            y: pP
          }];
          return "left" === lP ? xP.reverse() : xP
        }
        if (JP) {
          var LP = wP.x,
            HP = PP.x.apply(LP, {
              position: sP
            });
          if ((0, gP.e)(wP, "discard") && !PP.x.isInRange(HP)) return null;
          var ZP = [{
            x: HP,
            y: jP + yP
          }, {
            x: HP,
            y: jP
          }];
          return "top" === SP ? ZP.reverse() : ZP
        }
        if (AP) {
          var nP = wP.segment.map((function(JP) {
            return PP.apply(JP, {
              position: sP
            })
          }));
          return (0, gP.e)(wP, "discard") && GP()(nP, (function(JP) {
            return !PP.isInRange(JP)
          })) ? null : nP
        }
        return null
      }((0, vP.e)({
        x: DP.scale,
        y: TP.scale
      }), (0, jP.w)(JP), (0, jP.w)(RP), fP && 2 === fP.length, aP, PP.position, DP.orientation, TP.orientation, PP);
      if (!YP) return null;
      var WP = iP(YP, 2),
        OP = WP[0],
        rP = OP.x,
        XP = OP.y,
        oP = WP[1],
        NP = oP.x,
        cP = oP.y,
        FP = hP(hP({
          clipPath: (0, gP.e)(PP, "hidden") ? "url(#".concat(nP, ")") : void 0
        }, (0, zP.b)(PP, !0)), {}, {
          x1: rP,
          y1: XP,
          x2: NP,
          y2: cP
        });
      return AP.createElement(wP.d, {
        className: (0, lP.d)("recharts-reference-line", HP)
      }, function(PP, JP) {
        return AP.isValidElement(PP) ? AP.cloneElement(PP, JP) : sP()(PP) ? PP(JP) : AP.createElement("line", mP({}, JP, {
          className: "recharts-reference-line-line"
        }))
      }(LP, FP), IP.d.renderCallByParent(PP, (0, vP.l)({
        x1: rP,
        y1: XP,
        x2: NP,
        y2: cP
      })))
    }
    var rP = function(PP) {
      function JP() {
        return function(PP, JP) {
          if (!(PP instanceof JP)) throw new TypeError("Cannot call a class as a function")
        }(this, JP), HP(this, JP, arguments)
      }
      return function(PP, JP) {
        if ("function" !== typeof JP && null !== JP) throw new TypeError("Super expression must either be null or a function");
        PP.prototype = Object.create(JP && JP.prototype, {
          constructor: {
            value: PP,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(PP, "prototype", {
          writable: !1
        }), JP && DP(PP, JP)
      }(JP, PP), RP = JP, (fP = [{
        key: "render",
        value: function() {
          return AP.createElement(OP, this.props)
        }
      }]) && LP(RP.prototype, fP), sP && LP(RP, sP), Object.defineProperty(RP, "prototype", {
        writable: !1
      }), RP;
      var RP, fP, sP
    }(AP.Component);
    aP(rP, "displayName", "ReferenceLine"), aP(rP, "defaultProps", {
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
  8457: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => LP
    });
    var AP = RP(71),
      fP = RP(7159),
      sP = RP(8413),
      SP = RP(8462),
      GP = RP(8219);

    function lP(PP) {
      return lP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, lP(PP)
    }

    function wP(PP, JP) {
      for (var RP = 0; RP < JP.length; RP++) {
        var AP = JP[RP];
        AP.enumerable = AP.enumerable || !1, AP.configurable = !0, "value" in AP && (AP.writable = !0), Object.defineProperty(PP, zP(AP.key), AP)
      }
    }

    function IP(PP, JP, RP) {
      return JP = jP(JP),
        function(PP, JP) {
          if (JP && ("object" === lP(JP) || "function" === typeof JP)) return JP;
          if (void 0 !== JP) throw new TypeError("Derived constructors may only return object or undefined");
          return function(PP) {
            if (void 0 === PP) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return PP
          }(PP)
        }(PP, gP() ? Reflect.construct(JP, RP || [], jP(PP).constructor) : JP.apply(PP, RP))
    }

    function gP() {
      try {
        var PP = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (PP) {}
      return (gP = function() {
        return !!PP
      })()
    }

    function jP(PP) {
      return jP = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(PP) {
        return PP.__proto__ || Object.getPrototypeOf(PP)
      }, jP(PP)
    }

    function vP(PP, JP) {
      return vP = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(PP, JP) {
        return PP.__proto__ = JP, PP
      }, vP(PP, JP)
    }

    function yP(PP, JP, RP) {
      return (JP = zP(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }

    function zP(PP) {
      var JP = function(PP, JP) {
        if ("object" != lP(PP) || !PP) return PP;
        var RP = PP[Symbol.toPrimitive];
        if (void 0 !== RP) {
          var AP = RP.call(PP, JP || "default");
          if ("object" != lP(AP)) return AP;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JP ? String : Number)(PP)
      }(PP, "string");
      return "symbol" == lP(JP) ? JP : JP + ""
    }

    function pP() {
      return pP = Object.assign ? Object.assign.bind() : function(PP) {
        for (var JP = 1; JP < arguments.length; JP++) {
          var RP = arguments[JP];
          for (var AP in RP) Object.prototype.hasOwnProperty.call(RP, AP) && (PP[AP] = RP[AP])
        }
        return PP
      }, pP.apply(this, arguments)
    }

    function xP(PP) {
      var JP = PP.xAxisId,
        RP = (0, sP.h)(),
        lP = (0, sP.g)(),
        wP = (0, sP.u)(JP);
      return null == wP ? null : AP.createElement(SP.d, pP({}, wP, {
        className: (0, fP.d)("recharts-".concat(wP.axisType, " ").concat(wP.axisType), wP.className),
        viewBox: {
          x: 0,
          y: 0,
          width: RP,
          height: lP
        },
        ticksGenerator: function(PP) {
          return (0, GP.$)(PP, !0)
        }
      }))
    }
    var LP = function(PP) {
      function JP() {
        return function(PP, JP) {
          if (!(PP instanceof JP)) throw new TypeError("Cannot call a class as a function")
        }(this, JP), IP(this, JP, arguments)
      }
      return function(PP, JP) {
        if ("function" !== typeof JP && null !== JP) throw new TypeError("Super expression must either be null or a function");
        PP.prototype = Object.create(JP && JP.prototype, {
          constructor: {
            value: PP,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(PP, "prototype", {
          writable: !1
        }), JP && vP(PP, JP)
      }(JP, PP), RP = JP, (fP = [{
        key: "render",
        value: function() {
          return AP.createElement(xP, this.props)
        }
      }]) && wP(RP.prototype, fP), sP && wP(RP, sP), Object.defineProperty(RP, "prototype", {
        writable: !1
      }), RP;
      var RP, fP, sP
    }(AP.Component);
    yP(LP, "displayName", "XAxis"), yP(LP, "defaultProps", {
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
  8470: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => LP
    });
    var AP = RP(71),
      fP = RP(7159),
      sP = RP(8413),
      SP = RP(8462),
      GP = RP(8219);

    function lP(PP) {
      return lP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, lP(PP)
    }

    function wP(PP, JP) {
      for (var RP = 0; RP < JP.length; RP++) {
        var AP = JP[RP];
        AP.enumerable = AP.enumerable || !1, AP.configurable = !0, "value" in AP && (AP.writable = !0), Object.defineProperty(PP, zP(AP.key), AP)
      }
    }

    function IP(PP, JP, RP) {
      return JP = jP(JP),
        function(PP, JP) {
          if (JP && ("object" === lP(JP) || "function" === typeof JP)) return JP;
          if (void 0 !== JP) throw new TypeError("Derived constructors may only return object or undefined");
          return function(PP) {
            if (void 0 === PP) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return PP
          }(PP)
        }(PP, gP() ? Reflect.construct(JP, RP || [], jP(PP).constructor) : JP.apply(PP, RP))
    }

    function gP() {
      try {
        var PP = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (PP) {}
      return (gP = function() {
        return !!PP
      })()
    }

    function jP(PP) {
      return jP = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(PP) {
        return PP.__proto__ || Object.getPrototypeOf(PP)
      }, jP(PP)
    }

    function vP(PP, JP) {
      return vP = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(PP, JP) {
        return PP.__proto__ = JP, PP
      }, vP(PP, JP)
    }

    function yP(PP, JP, RP) {
      return (JP = zP(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }

    function zP(PP) {
      var JP = function(PP, JP) {
        if ("object" != lP(PP) || !PP) return PP;
        var RP = PP[Symbol.toPrimitive];
        if (void 0 !== RP) {
          var AP = RP.call(PP, JP || "default");
          if ("object" != lP(AP)) return AP;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JP ? String : Number)(PP)
      }(PP, "string");
      return "symbol" == lP(JP) ? JP : JP + ""
    }

    function pP() {
      return pP = Object.assign ? Object.assign.bind() : function(PP) {
        for (var JP = 1; JP < arguments.length; JP++) {
          var RP = arguments[JP];
          for (var AP in RP) Object.prototype.hasOwnProperty.call(RP, AP) && (PP[AP] = RP[AP])
        }
        return PP
      }, pP.apply(this, arguments)
    }
    var xP = function(PP) {
        var JP = PP.yAxisId,
          RP = (0, sP.h)(),
          lP = (0, sP.g)(),
          wP = (0, sP.y)(JP);
        return null == wP ? null : AP.createElement(SP.d, pP({}, wP, {
          className: (0, fP.d)("recharts-".concat(wP.axisType, " ").concat(wP.axisType), wP.className),
          viewBox: {
            x: 0,
            y: 0,
            width: RP,
            height: lP
          },
          ticksGenerator: function(PP) {
            return (0, GP.$)(PP, !0)
          }
        }))
      },
      LP = function(PP) {
        function JP() {
          return function(PP, JP) {
            if (!(PP instanceof JP)) throw new TypeError("Cannot call a class as a function")
          }(this, JP), IP(this, JP, arguments)
        }
        return function(PP, JP) {
          if ("function" !== typeof JP && null !== JP) throw new TypeError("Super expression must either be null or a function");
          PP.prototype = Object.create(JP && JP.prototype, {
            constructor: {
              value: PP,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(PP, "prototype", {
            writable: !1
          }), JP && vP(PP, JP)
        }(JP, PP), RP = JP, (fP = [{
          key: "render",
          value: function() {
            return AP.createElement(xP, this.props)
          }
        }]) && wP(RP.prototype, fP), sP && wP(RP, sP), Object.defineProperty(RP, "prototype", {
          writable: !1
        }), RP;
        var RP, fP, sP
      }(AP.Component);
    yP(LP, "displayName", "YAxis"), yP(LP, "defaultProps", {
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
  8467: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => zP
    });
    var AP = RP(7331),
      fP = RP.n(AP),
      sP = RP(7247),
      SP = RP(8217),
      GP = RP(8063),
      lP = RP(8328);

    function wP(PP, JP, RP) {
      if (JP < 1) return [];
      if (1 === JP && void 0 === RP) return PP;
      for (var AP = [], fP = 0; fP < PP.length; fP += JP) {
        if (void 0 !== RP && !0 !== RP(PP[fP])) return;
        AP.push(PP[fP])
      }
      return AP
    }

    function IP(PP, JP, RP, AP, fP) {
      if (PP * JP < PP * AP || PP * JP > PP * fP) return !1;
      var sP = RP();
      return PP * (JP - PP * sP / 2 - AP) >= 0 && PP * (JP + PP * sP / 2 - fP) <= 0
    }

    function gP(PP) {
      return gP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, gP(PP)
    }

    function jP(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function vP(PP) {
      for (var JP = 1; JP < arguments.length; JP++) {
        var RP = null != arguments[JP] ? arguments[JP] : {};
        JP % 2 ? jP(Object(RP), !0).forEach((function(JP) {
          yP(PP, JP, RP[JP])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : jP(Object(RP)).forEach((function(JP) {
          Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
        }))
      }
      return PP
    }

    function yP(PP, JP, RP) {
      return (JP = function(PP) {
        var JP = function(PP, JP) {
          if ("object" != gP(PP) || !PP) return PP;
          var RP = PP[Symbol.toPrimitive];
          if (void 0 !== RP) {
            var AP = RP.call(PP, JP || "default");
            if ("object" != gP(AP)) return AP;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JP ? String : Number)(PP)
        }(PP, "string");
        return "symbol" == gP(JP) ? JP : JP + ""
      }(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }

    function zP(PP, JP, RP) {
      var AP = PP.cg,
        gP = PP.ticks,
        jP = PP.viewBox,
        yP = PP.minTickGap,
        zP = PP.orientation,
        pP = PP.interval,
        xP = PP.tickFormatter,
        LP = PP.unit,
        HP = PP.angle;
      if (!gP || !gP.length || !AP) return [];
      if ((0, sP.A)(pP) || GP.e.isSsr) return function(PP, JP) {
        return wP(PP, JP + 1)
      }(gP, "number" === typeof pP && (0, sP.A)(pP) ? pP : 0);
      var ZP = [],
        nP = "top" === zP || "bottom" === zP ? "width" : "height",
        DP = LP && "width" === nP ? (0, SP.d)(LP, {
          fontSize: JP,
          letterSpacing: RP
        }) : {
          width: 0,
          height: 0
        },
        TP = function(PP, AP) {
          var sP = fP()(xP) ? xP(PP.value, AP) : PP.value;
          return "width" === nP ? function(PP, JP, RP) {
            var AP = {
              width: PP.width + JP.width,
              height: PP.height + JP.height
            };
            return (0, lP.k)(AP, RP)
          }((0, SP.d)(sP, {
            fontSize: JP,
            letterSpacing: RP
          }), DP, HP) : (0, SP.d)(sP, {
            fontSize: JP,
            letterSpacing: RP
          })[nP]
        },
        hP = gP.length >= 2 ? (0, sP.F)(gP[1].coordinate - gP[0].coordinate) : 1,
        aP = function(PP, JP, RP) {
          var AP = "width" === RP,
            fP = PP.x,
            sP = PP.y,
            SP = PP.width,
            GP = PP.height;
          return 1 === JP ? {
            start: AP ? fP : sP,
            end: AP ? fP + SP : sP + GP
          } : {
            start: AP ? fP + SP : sP + GP,
            end: AP ? fP : sP
          }
        }(jP, hP, nP);
      return "equidistantPreserveStart" === pP ? function(PP, JP, RP, AP, fP) {
        for (var sP, SP = (AP || []).slice(), GP = JP.start, lP = JP.end, gP = 0, jP = 1, vP = GP, yP = function() {
            var JP = null === AP || void 0 === AP ? void 0 : AP[gP];
            if (void 0 === JP) return {
              v: wP(AP, jP)
            };
            var sP, SP = gP,
              yP = function() {
                return void 0 === sP && (sP = RP(JP, SP)), sP
              },
              zP = JP.coordinate,
              pP = 0 === gP || IP(PP, zP, yP, vP, lP);
            pP || (gP = 0, vP = GP, jP += 1), pP && (vP = zP + PP * (yP() / 2 + fP), gP += jP)
          }; jP <= SP.length;)
          if (sP = yP()) return sP.v;
        return []
      }(hP, aP, TP, gP, yP) : (ZP = "preserveStart" === pP || "preserveStartEnd" === pP ? function(PP, JP, RP, AP, fP, sP) {
        var SP = (AP || []).slice(),
          GP = SP.length,
          lP = JP.start,
          wP = JP.end;
        if (sP) {
          var gP = AP[GP - 1],
            jP = RP(gP, GP - 1),
            yP = PP * (gP.coordinate + PP * jP / 2 - wP);
          SP[GP - 1] = gP = vP(vP({}, gP), {}, {
            tickCoord: yP > 0 ? gP.coordinate - yP * PP : gP.coordinate
          }), IP(PP, gP.tickCoord, (function() {
            return jP
          }), lP, wP) && (wP = gP.tickCoord - PP * (jP / 2 + fP), SP[GP - 1] = vP(vP({}, gP), {}, {
            isShow: !0
          }))
        }
        for (var zP = sP ? GP - 1 : GP, pP = function(JP) {
            var AP, sP = SP[JP],
              GP = function() {
                return void 0 === AP && (AP = RP(sP, JP)), AP
              };
            if (0 === JP) {
              var gP = PP * (sP.coordinate - PP * GP() / 2 - lP);
              SP[JP] = sP = vP(vP({}, sP), {}, {
                tickCoord: gP < 0 ? sP.coordinate - gP * PP : sP.coordinate
              })
            } else SP[JP] = sP = vP(vP({}, sP), {}, {
              tickCoord: sP.coordinate
            });
            IP(PP, sP.tickCoord, GP, lP, wP) && (lP = sP.tickCoord + PP * (GP() / 2 + fP), SP[JP] = vP(vP({}, sP), {}, {
              isShow: !0
            }))
          }, xP = 0; xP < zP; xP++) pP(xP);
        return SP
      }(hP, aP, TP, gP, yP, "preserveStartEnd" === pP) : function(PP, JP, RP, AP, fP) {
        for (var sP = (AP || []).slice(), SP = sP.length, GP = JP.start, lP = JP.end, wP = function(JP) {
            var AP, wP = sP[JP],
              gP = function() {
                return void 0 === AP && (AP = RP(wP, JP)), AP
              };
            if (JP === SP - 1) {
              var jP = PP * (wP.coordinate + PP * gP() / 2 - lP);
              sP[JP] = wP = vP(vP({}, wP), {}, {
                tickCoord: jP > 0 ? wP.coordinate - jP * PP : wP.coordinate
              })
            } else sP[JP] = wP = vP(vP({}, wP), {}, {
              tickCoord: wP.coordinate
            });
            IP(PP, wP.tickCoord, gP, GP, lP) && (lP = wP.tickCoord - PP * (gP() / 2 + fP), sP[JP] = vP(vP({}, wP), {}, {
              isShow: !0
            }))
          }, gP = SP - 1; gP >= 0; gP--) wP(gP);
        return sP
      }(hP, aP, TP, gP, yP), ZP.filter((function(PP) {
        return PP.isShow
      })))
    }
  },
  8476: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => lP
    });
    var AP = RP(7530),
      fP = RP(8361),
      sP = RP(8457),
      SP = RP(8470),
      GP = RP(8328),
      lP = (0, AP.c)({
        chartName: "BarChart",
        GraphicalChild: fP.e,
        defaultTooltipEventType: "axis",
        validateTooltipEventTypes: ["axis", "item"],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: sP.b
        }, {
          axisType: "yAxis",
          AxisComp: SP.b
        }],
        formatAxisMap: GP.h
      })
  },
  7522: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => fJ
    });
    var AP = RP(7530),
      fP = RP(8443),
      sP = RP(8361),
      SP = RP(8451),
      GP = RP(71),
      lP = RP(8210),
      wP = RP(7484),
      IP = RP.n(wP),
      gP = RP(8290),
      jP = RP.n(gP),
      vP = RP(7331),
      yP = RP.n(vP),
      zP = RP(7159),
      pP = RP(8051),
      xP = RP(8372),
      LP = RP(7494),
      HP = RP(8063);

    function ZP(PP) {
      return ZP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, ZP(PP)
    }

    function nP(PP, JP) {
      for (var RP = 0; RP < JP.length; RP++) {
        var AP = JP[RP];
        AP.enumerable = AP.enumerable || !1, AP.configurable = !0, "value" in AP && (AP.writable = !0), Object.defineProperty(PP, iP(AP.key), AP)
      }
    }

    function DP(PP, JP, RP) {
      return JP = hP(JP),
        function(PP, JP) {
          if (JP && ("object" === ZP(JP) || "function" === typeof JP)) return JP;
          if (void 0 !== JP) throw new TypeError("Derived constructors may only return object or undefined");
          return function(PP) {
            if (void 0 === PP) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return PP
          }(PP)
        }(PP, TP() ? Reflect.construct(JP, RP || [], hP(PP).constructor) : JP.apply(PP, RP))
    }

    function TP() {
      try {
        var PP = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (PP) {}
      return (TP = function() {
        return !!PP
      })()
    }

    function hP(PP) {
      return hP = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(PP) {
        return PP.__proto__ || Object.getPrototypeOf(PP)
      }, hP(PP)
    }

    function aP(PP, JP) {
      return aP = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(PP, JP) {
        return PP.__proto__ = JP, PP
      }, aP(PP, JP)
    }

    function YP(PP, JP, RP) {
      return (JP = iP(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }

    function iP(PP) {
      var JP = function(PP, JP) {
        if ("object" != ZP(PP) || !PP) return PP;
        var RP = PP[Symbol.toPrimitive];
        if (void 0 !== RP) {
          var AP = RP.call(PP, JP || "default");
          if ("object" != ZP(AP)) return AP;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JP ? String : Number)(PP)
      }(PP, "string");
      return "symbol" == ZP(JP) ? JP : JP + ""
    }
    var WP = function(PP) {
      function JP() {
        return function(PP, JP) {
          if (!(PP instanceof JP)) throw new TypeError("Cannot call a class as a function")
        }(this, JP), DP(this, JP, arguments)
      }
      return function(PP, JP) {
        if ("function" !== typeof JP && null !== JP) throw new TypeError("Super expression must either be null or a function");
        PP.prototype = Object.create(JP && JP.prototype, {
          constructor: {
            value: PP,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(PP, "prototype", {
          writable: !1
        }), JP && aP(PP, JP)
      }(JP, PP), RP = JP, (AP = [{
        key: "render",
        value: function() {
          return null
        }
      }]) && nP(RP.prototype, AP), fP && nP(RP, fP), Object.defineProperty(RP, "prototype", {
        writable: !1
      }), RP;
      var RP, AP, fP
    }(GP.Component);
    YP(WP, "displayName", "ZAxis"), YP(WP, "defaultProps", {
      zAxisId: 0,
      range: [64, 64],
      scale: "auto",
      type: "number"
    });
    var mP = RP(8437),
      OP = RP(8296),
      rP = RP(8365),
      XP = RP(7247),
      oP = RP(8219),
      NP = RP(7513),
      cP = RP(8138),
      FP = RP(8380),
      kP = ["option", "isActive"];

    function qP() {
      return qP = Object.assign ? Object.assign.bind() : function(PP) {
        for (var JP = 1; JP < arguments.length; JP++) {
          var RP = arguments[JP];
          for (var AP in RP) Object.prototype.hasOwnProperty.call(RP, AP) && (PP[AP] = RP[AP])
        }
        return PP
      }, qP.apply(this, arguments)
    }

    function eP(PP, JP) {
      if (null == PP) return {};
      var RP, AP, fP = function(PP, JP) {
        if (null == PP) return {};
        var RP = {};
        for (var AP in PP)
          if (Object.prototype.hasOwnProperty.call(PP, AP)) {
            if (JP.indexOf(AP) >= 0) continue;
            RP[AP] = PP[AP]
          } return RP
      }(PP, JP);
      if (Object.getOwnPropertySymbols) {
        var sP = Object.getOwnPropertySymbols(PP);
        for (AP = 0; AP < sP.length; AP++) RP = sP[AP], JP.indexOf(RP) >= 0 || Object.prototype.propertyIsEnumerable.call(PP, RP) && (fP[RP] = PP[RP])
      }
      return fP
    }

    function dP(PP) {
      var JP = PP.option,
        RP = PP.isActive,
        AP = eP(PP, kP);
      return "string" === typeof JP ? GP.createElement(FP.d, qP({
        option: GP.createElement(cP.c, qP({
          type: JP
        }, AP)),
        isActive: RP,
        shapeType: "symbols"
      }, AP)) : GP.createElement(FP.d, qP({
        option: JP,
        isActive: RP,
        shapeType: "symbols"
      }, AP))
    }

    function KP(PP) {
      return KP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, KP(PP)
    }

    function BP() {
      return BP = Object.assign ? Object.assign.bind() : function(PP) {
        for (var JP = 1; JP < arguments.length; JP++) {
          var RP = arguments[JP];
          for (var AP in RP) Object.prototype.hasOwnProperty.call(RP, AP) && (PP[AP] = RP[AP])
        }
        return PP
      }, BP.apply(this, arguments)
    }

    function QP(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function CP(PP) {
      for (var JP = 1; JP < arguments.length; JP++) {
        var RP = null != arguments[JP] ? arguments[JP] : {};
        JP % 2 ? QP(Object(RP), !0).forEach((function(JP) {
          EP(PP, JP, RP[JP])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : QP(Object(RP)).forEach((function(JP) {
          Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
        }))
      }
      return PP
    }

    function MP(PP, JP) {
      for (var RP = 0; RP < JP.length; RP++) {
        var AP = JP[RP];
        AP.enumerable = AP.enumerable || !1, AP.configurable = !0, "value" in AP && (AP.writable = !0), Object.defineProperty(PP, uP(AP.key), AP)
      }
    }

    function UP(PP, JP, RP) {
      return JP = bP(JP),
        function(PP, JP) {
          if (JP && ("object" === KP(JP) || "function" === typeof JP)) return JP;
          if (void 0 !== JP) throw new TypeError("Derived constructors may only return object or undefined");
          return function(PP) {
            if (void 0 === PP) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return PP
          }(PP)
        }(PP, tP() ? Reflect.construct(JP, RP || [], bP(PP).constructor) : JP.apply(PP, RP))
    }

    function tP() {
      try {
        var PP = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (PP) {}
      return (tP = function() {
        return !!PP
      })()
    }

    function bP(PP) {
      return bP = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(PP) {
        return PP.__proto__ || Object.getPrototypeOf(PP)
      }, bP(PP)
    }

    function VP(PP, JP) {
      return VP = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(PP, JP) {
        return PP.__proto__ = JP, PP
      }, VP(PP, JP)
    }

    function EP(PP, JP, RP) {
      return (JP = uP(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }

    function uP(PP) {
      var JP = function(PP, JP) {
        if ("object" != KP(PP) || !PP) return PP;
        var RP = PP[Symbol.toPrimitive];
        if (void 0 !== RP) {
          var AP = RP.call(PP, JP || "default");
          if ("object" != KP(AP)) return AP;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JP ? String : Number)(PP)
      }(PP, "string");
      return "symbol" == KP(JP) ? JP : JP + ""
    }
    var PJ = function(PP) {
      function JP() {
        var PP;
        ! function(PP, JP) {
          if (!(PP instanceof JP)) throw new TypeError("Cannot call a class as a function")
        }(this, JP);
        for (var RP = arguments.length, AP = new Array(RP), fP = 0; fP < RP; fP++) AP[fP] = arguments[fP];
        return EP(PP = UP(this, JP, [].concat(AP)), "state", {
          isAnimationFinished: !1
        }), EP(PP, "handleAnimationEnd", (function() {
          PP.setState({
            isAnimationFinished: !0
          })
        })), EP(PP, "handleAnimationStart", (function() {
          PP.setState({
            isAnimationFinished: !1
          })
        })), EP(PP, "id", (0, XP.I)("recharts-scatter-")), PP
      }
      return function(PP, JP) {
        if ("function" !== typeof JP && null !== JP) throw new TypeError("Super expression must either be null or a function");
        PP.prototype = Object.create(JP && JP.prototype, {
          constructor: {
            value: PP,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(PP, "prototype", {
          writable: !1
        }), JP && VP(PP, JP)
      }(JP, PP), RP = JP, AP = [{
        key: "renderSymbolsStatically",
        value: function(PP) {
          var JP = this,
            RP = this.props,
            AP = RP.shape,
            fP = RP.activeShape,
            sP = RP.activeIndex,
            SP = (0, LP.b)(this.props, !1);
          return PP.map((function(PP, RP) {
            var lP = sP === RP,
              wP = lP ? fP : AP,
              IP = CP(CP({}, SP), PP);
            return GP.createElement(pP.d, BP({
              className: "recharts-scatter-symbol",
              key: "symbol-".concat(null === PP || void 0 === PP ? void 0 : PP.cx, "-").concat(null === PP || void 0 === PP ? void 0 : PP.cy, "-").concat(null === PP || void 0 === PP ? void 0 : PP.size, "-").concat(RP)
            }, (0, NP.h)(JP.props, PP, RP), {
              role: "img"
            }), GP.createElement(dP, BP({
              option: wP,
              isActive: lP,
              key: "symbol-".concat(RP)
            }, IP)))
          }))
        }
      }, {
        key: "renderSymbolsWithAnimation",
        value: function() {
          var PP = this,
            JP = this.props,
            RP = JP.points,
            AP = JP.isAnimationActive,
            fP = JP.animationBegin,
            sP = JP.animationDuration,
            SP = JP.animationEasing,
            wP = JP.animationId,
            IP = this.state.prevPoints;
          return GP.createElement(lP.d, {
            Yg: fP,
            duration: sP,
            isActive: AP,
            easing: SP,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "pie-".concat(wP),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(JP) {
            var AP = JP.t,
              fP = RP.map((function(PP, JP) {
                var RP = IP && IP[JP];
                if (RP) {
                  var fP = (0, XP.p)(RP.cx, PP.cx),
                    sP = (0, XP.p)(RP.cy, PP.cy),
                    SP = (0, XP.p)(RP.size, PP.size);
                  return CP(CP({}, PP), {}, {
                    cx: fP(AP),
                    cy: sP(AP),
                    size: SP(AP)
                  })
                }
                var GP = (0, XP.p)(0, PP.size);
                return CP(CP({}, PP), {}, {
                  size: GP(AP)
                })
              }));
            return GP.createElement(pP.d, null, PP.renderSymbolsStatically(fP))
          }))
        }
      }, {
        key: "renderSymbols",
        value: function() {
          var PP = this.props,
            JP = PP.points,
            RP = PP.isAnimationActive,
            AP = this.state.prevPoints;
          return !(RP && JP && JP.length) || AP && jP()(AP, JP) ? this.renderSymbolsStatically(JP) : this.renderSymbolsWithAnimation()
        }
      }, {
        key: "renderErrorBar",
        value: function() {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var PP = this.props,
            JP = PP.points,
            RP = PP.xAxis,
            AP = PP.yAxis,
            fP = PP.children,
            sP = (0, LP.f)(fP, OP.c);
          return sP ? sP.map((function(PP, fP) {
            var sP = PP.props,
              SP = sP.direction,
              lP = sP.dataKey;
            return GP.cloneElement(PP, {
              key: "".concat(SP, "-").concat(lP, "-").concat(JP[fP]),
              data: JP,
              xAxis: RP,
              yAxis: AP,
              layout: "x" === SP ? "vertical" : "horizontal",
              dataPointFormatter: function(PP, JP) {
                return {
                  x: PP.cx,
                  y: PP.cy,
                  value: "x" === SP ? +PP.node.x : +PP.node.y,
                  errorVal: (0, oP.db)(PP, JP)
                }
              }
            })
          })) : null
        }
      }, {
        key: "renderLine",
        value: function() {
          var PP, JP, RP = this.props,
            AP = RP.points,
            fP = RP.line,
            sP = RP.lineType,
            SP = RP.lineJointType,
            lP = (0, LP.b)(this.props, !1),
            wP = (0, LP.b)(fP, !1);
          if ("joint" === sP) PP = AP.map((function(PP) {
            return {
              x: PP.cx,
              y: PP.cy
            }
          }));
          else if ("fitting" === sP) {
            var IP = (0, XP.j)(AP),
              gP = IP.xmin,
              jP = IP.xmax,
              vP = IP.a,
              zP = IP.b,
              xP = function(PP) {
                return vP * PP + zP
              };
            PP = [{
              x: gP,
              y: xP(gP)
            }, {
              x: jP,
              y: xP(jP)
            }]
          }
          var HP = CP(CP(CP({}, lP), {}, {
            fill: "none",
            stroke: lP && lP.fill
          }, wP), {}, {
            points: PP
          });
          return JP = GP.isValidElement(fP) ? GP.cloneElement(fP, HP) : yP()(fP) ? fP(HP) : GP.createElement(mP.c, BP({}, HP, {
            type: SP
          })), GP.createElement(pP.d, {
            className: "recharts-scatter-line",
            key: "recharts-scatter-line"
          }, JP)
        }
      }, {
        key: "render",
        value: function() {
          var PP = this.props,
            JP = PP.hide,
            RP = PP.points,
            AP = PP.line,
            fP = PP.className,
            sP = PP.xAxis,
            SP = PP.yAxis,
            lP = PP.left,
            wP = PP.top,
            gP = PP.width,
            jP = PP.height,
            vP = PP.id,
            yP = PP.isAnimationActive;
          if (JP || !RP || !RP.length) return null;
          var LP = this.state.isAnimationFinished,
            HP = (0, zP.d)("recharts-scatter", fP),
            ZP = sP && sP.allowDataOverflow,
            nP = SP && SP.allowDataOverflow,
            DP = ZP || nP,
            TP = IP()(vP) ? this.id : vP;
          return GP.createElement(pP.d, {
            className: HP,
            clipPath: DP ? "url(#clipPath-".concat(TP, ")") : null
          }, ZP || nP ? GP.createElement("defs", null, GP.createElement("clipPath", {
            id: "clipPath-".concat(TP)
          }, GP.createElement("rect", {
            x: ZP ? lP : lP - gP / 2,
            y: nP ? wP : wP - jP / 2,
            width: ZP ? gP : 2 * gP,
            height: nP ? jP : 2 * jP
          }))) : null, AP && this.renderLine(), this.renderErrorBar(), GP.createElement(pP.d, {
            key: "recharts-scatter-symbols"
          }, this.renderSymbols()), (!yP || LP) && xP.b.renderCallByParent(this.props, RP))
        }
      }], fP = [{
        key: "getDerivedStateFromProps",
        value: function(PP, JP) {
          return PP.animationId !== JP.prevAnimationId ? {
            prevAnimationId: PP.animationId,
            curPoints: PP.points,
            prevPoints: JP.curPoints
          } : PP.points !== JP.curPoints ? {
            curPoints: PP.points
          } : null
        }
      }], AP && MP(RP.prototype, AP), fP && MP(RP, fP), Object.defineProperty(RP, "prototype", {
        writable: !1
      }), RP;
      var RP, AP, fP
    }(GP.PureComponent);
    EP(PJ, "displayName", "Scatter"), EP(PJ, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      zAxisId: 0,
      legendType: "circle",
      lineType: "joint",
      lineJointType: "linear",
      data: [],
      shape: "circle",
      hide: !1,
      isAnimationActive: !HP.e.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "linear"
    }), EP(PJ, "getComposedData", (function(PP) {
      var JP = PP.xAxis,
        RP = PP.yAxis,
        AP = PP.zAxis,
        fP = PP.item,
        sP = PP.displayedData,
        SP = PP.xAxisTicks,
        GP = PP.yAxisTicks,
        lP = PP.offset,
        wP = fP.props.tooltipType,
        gP = (0, LP.f)(fP.props.children, rP.e),
        jP = IP()(JP.dataKey) ? fP.props.dataKey : JP.dataKey,
        vP = IP()(RP.dataKey) ? fP.props.dataKey : RP.dataKey,
        yP = AP && AP.dataKey,
        zP = AP ? AP.range : WP.defaultProps.range,
        pP = zP && zP[0],
        xP = JP.scale.bandwidth ? JP.scale.bandwidth() : 0,
        HP = RP.scale.bandwidth ? RP.scale.bandwidth() : 0,
        ZP = sP.map((function(PP, sP) {
          var lP = (0, oP.db)(PP, jP),
            zP = (0, oP.db)(PP, vP),
            LP = !IP()(yP) && (0, oP.db)(PP, yP) || "-",
            ZP = [{
              name: IP()(JP.dataKey) ? fP.props.name : JP.name || JP.dataKey,
              unit: JP.unit || "",
              value: lP,
              payload: PP,
              dataKey: jP,
              type: wP
            }, {
              name: IP()(RP.dataKey) ? fP.props.name : RP.name || RP.dataKey,
              unit: RP.unit || "",
              value: zP,
              payload: PP,
              dataKey: vP,
              type: wP
            }];
          "-" !== LP && ZP.push({
            name: AP.name || AP.dataKey,
            unit: AP.unit || "",
            value: LP,
            payload: PP,
            dataKey: yP,
            type: wP
          });
          var nP = (0, oP.H)({
              axis: JP,
              ticks: SP,
              bandSize: xP,
              entry: PP,
              index: sP,
              dataKey: jP
            }),
            DP = (0, oP.H)({
              axis: RP,
              ticks: GP,
              bandSize: HP,
              entry: PP,
              index: sP,
              dataKey: vP
            }),
            TP = "-" !== LP ? AP.scale(LP) : pP,
            hP = Math.sqrt(Math.max(TP, 0) / Math.PI);
          return CP(CP({}, PP), {}, {
            cx: nP,
            cy: DP,
            x: nP - hP,
            y: DP - hP,
            xAxis: JP,
            yAxis: RP,
            zAxis: AP,
            width: 2 * hP,
            height: 2 * hP,
            size: TP,
            node: {
              x: lP,
              y: zP,
              z: LP
            },
            tooltipPayload: ZP,
            tooltipPosition: {
              x: nP,
              y: DP
            },
            payload: PP
          }, gP && gP[sP] && gP[sP].props)
        }));
      return CP({
        points: ZP
      }, lP)
    }));
    var JJ = RP(8457),
      RJ = RP(8470),
      AJ = RP(8328),
      fJ = (0, AP.c)({
        chartName: "ComposedChart",
        GraphicalChild: [SP.d, fP.c, sP.e, PJ],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: JJ.b
        }, {
          axisType: "yAxis",
          AxisComp: RJ.b
        }, {
          axisType: "zAxis",
          AxisComp: WP
        }],
        formatAxisMap: AJ.h
      })
  },
  7530: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => qR
    });
    var AP = RP(71),
      fP = RP(7484),
      sP = RP.n(fP),
      SP = RP(7331),
      GP = RP.n(SP),
      lP = RP(7534),
      wP = RP.n(lP),
      IP = RP(7279),
      gP = RP.n(IP),
      jP = RP(7588),
      vP = RP.n(jP),
      yP = RP(7165),
      zP = RP.n(yP),
      pP = RP(7159),
      xP = RP(8044),
      LP = RP(8048),
      HP = RP(8051),
      ZP = RP(8056),
      nP = RP(8130),
      DP = RP(8195),
      TP = RP(8201),
      hP = RP(7494),
      aP = RP(8226),
      YP = RP(8215),
      iP = RP(8219),
      WP = RP(7247);

    function mP(PP) {
      return mP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, mP(PP)
    }

    function OP(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function rP(PP) {
      for (var JP = 1; JP < arguments.length; JP++) {
        var RP = null != arguments[JP] ? arguments[JP] : {};
        JP % 2 ? OP(Object(RP), !0).forEach((function(JP) {
          XP(PP, JP, RP[JP])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : OP(Object(RP)).forEach((function(JP) {
          Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
        }))
      }
      return PP
    }

    function XP(PP, JP, RP) {
      return (JP = function(PP) {
        var JP = function(PP, JP) {
          if ("object" != mP(PP) || !PP) return PP;
          var RP = PP[Symbol.toPrimitive];
          if (void 0 !== RP) {
            var AP = RP.call(PP, JP || "default");
            if ("object" != mP(AP)) return AP;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JP ? String : Number)(PP)
        }(PP, "string");
        return "symbol" == mP(JP) ? JP : JP + ""
      }(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }
    var oP = ["Webkit", "Moz", "O", "ms"];

    function NP(PP) {
      return NP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, NP(PP)
    }

    function cP() {
      return cP = Object.assign ? Object.assign.bind() : function(PP) {
        for (var JP = 1; JP < arguments.length; JP++) {
          var RP = arguments[JP];
          for (var AP in RP) Object.prototype.hasOwnProperty.call(RP, AP) && (PP[AP] = RP[AP])
        }
        return PP
      }, cP.apply(this, arguments)
    }

    function FP(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function kP(PP) {
      for (var JP = 1; JP < arguments.length; JP++) {
        var RP = null != arguments[JP] ? arguments[JP] : {};
        JP % 2 ? FP(Object(RP), !0).forEach((function(JP) {
          QP(PP, JP, RP[JP])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : FP(Object(RP)).forEach((function(JP) {
          Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
        }))
      }
      return PP
    }

    function qP(PP, JP) {
      for (var RP = 0; RP < JP.length; RP++) {
        var AP = JP[RP];
        AP.enumerable = AP.enumerable || !1, AP.configurable = !0, "value" in AP && (AP.writable = !0), Object.defineProperty(PP, CP(AP.key), AP)
      }
    }

    function eP(PP, JP, RP) {
      return JP = KP(JP),
        function(PP, JP) {
          if (JP && ("object" === NP(JP) || "function" === typeof JP)) return JP;
          if (void 0 !== JP) throw new TypeError("Derived constructors may only return object or undefined");
          return function(PP) {
            if (void 0 === PP) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return PP
          }(PP)
        }(PP, dP() ? Reflect.construct(JP, RP || [], KP(PP).constructor) : JP.apply(PP, RP))
    }

    function dP() {
      try {
        var PP = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (PP) {}
      return (dP = function() {
        return !!PP
      })()
    }

    function KP(PP) {
      return KP = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(PP) {
        return PP.__proto__ || Object.getPrototypeOf(PP)
      }, KP(PP)
    }

    function BP(PP, JP) {
      return BP = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(PP, JP) {
        return PP.__proto__ = JP, PP
      }, BP(PP, JP)
    }

    function QP(PP, JP, RP) {
      return (JP = CP(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }

    function CP(PP) {
      var JP = function(PP, JP) {
        if ("object" != NP(PP) || !PP) return PP;
        var RP = PP[Symbol.toPrimitive];
        if (void 0 !== RP) {
          var AP = RP.call(PP, JP || "default");
          if ("object" != NP(AP)) return AP;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JP ? String : Number)(PP)
      }(PP, "string");
      return "symbol" == NP(JP) ? JP : JP + ""
    }
    var MP = function(PP) {
        return PP.changedTouches && !!PP.changedTouches.length
      },
      UP = function(PP) {
        function JP(PP) {
          var RP;
          return function(PP, JP) {
            if (!(PP instanceof JP)) throw new TypeError("Cannot call a class as a function")
          }(this, JP), QP(RP = eP(this, JP, [PP]), "handleDrag", (function(PP) {
            RP.leaveTimer && (clearTimeout(RP.leaveTimer), RP.leaveTimer = null), RP.state.isTravellerMoving ? RP.handleTravellerMove(PP) : RP.state.isSlideMoving && RP.handleSlideDrag(PP)
          })), QP(RP, "handleTouchMove", (function(PP) {
            null != PP.changedTouches && PP.changedTouches.length > 0 && RP.handleDrag(PP.changedTouches[0])
          })), QP(RP, "handleDragEnd", (function() {
            RP.setState({
              isTravellerMoving: !1,
              isSlideMoving: !1
            }, (function() {
              var PP = RP.props,
                JP = PP.endIndex,
                AP = PP.onDragEnd,
                fP = PP.startIndex;
              null === AP || void 0 === AP || AP({
                endIndex: JP,
                startIndex: fP
              })
            })), RP.detachDragEndListener()
          })), QP(RP, "handleLeaveWrapper", (function() {
            (RP.state.isTravellerMoving || RP.state.isSlideMoving) && (RP.leaveTimer = window.setTimeout(RP.handleDragEnd, RP.props.leaveTimeOut))
          })), QP(RP, "handleEnterSlideOrTraveller", (function() {
            RP.setState({
              isTextActive: !0
            })
          })), QP(RP, "handleLeaveSlideOrTraveller", (function() {
            RP.setState({
              isTextActive: !1
            })
          })), QP(RP, "handleSlideDragStart", (function(PP) {
            var JP = MP(PP) ? PP.changedTouches[0] : PP;
            RP.setState({
              isTravellerMoving: !1,
              isSlideMoving: !0,
              slideMoveStartX: JP.pageX
            }), RP.attachDragEndListener()
          })), RP.travellerDragStartHandlers = {
            startX: RP.handleTravellerDragStart.bind(RP, "startX"),
            endX: RP.handleTravellerDragStart.bind(RP, "endX")
          }, RP.state = {}, RP
        }
        return function(PP, JP) {
          if ("function" !== typeof JP && null !== JP) throw new TypeError("Super expression must either be null or a function");
          PP.prototype = Object.create(JP && JP.prototype, {
            constructor: {
              value: PP,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(PP, "prototype", {
            writable: !1
          }), JP && BP(PP, JP)
        }(JP, PP), RP = JP, fP = [{
          key: "componentWillUnmount",
          value: function() {
            this.leaveTimer && (clearTimeout(this.leaveTimer), this.leaveTimer = null), this.detachDragEndListener()
          }
        }, {
          key: "getIndex",
          value: function(PP) {
            var RP = PP.startX,
              AP = PP.endX,
              fP = this.state.scaleValues,
              sP = this.props,
              SP = sP.gap,
              GP = sP.data.length - 1,
              lP = Math.min(RP, AP),
              wP = Math.max(RP, AP),
              IP = JP.getIndexInRange(fP, lP),
              gP = JP.getIndexInRange(fP, wP);
            return {
              startIndex: IP - IP % SP,
              endIndex: gP === GP ? GP : gP - gP % SP
            }
          }
        }, {
          key: "getTextOfTick",
          value: function(PP) {
            var JP = this.props,
              RP = JP.data,
              AP = JP.tickFormatter,
              fP = JP.dataKey,
              sP = (0, iP.db)(RP[PP], fP, PP);
            return GP()(AP) ? AP(sP, PP) : sP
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
          value: function(PP) {
            var JP = this.state,
              RP = JP.slideMoveStartX,
              AP = JP.startX,
              fP = JP.endX,
              sP = this.props,
              SP = sP.x,
              GP = sP.width,
              lP = sP.travellerWidth,
              wP = sP.startIndex,
              IP = sP.endIndex,
              gP = sP.onChange,
              jP = PP.pageX - RP;
            jP > 0 ? jP = Math.min(jP, SP + GP - lP - fP, SP + GP - lP - AP) : jP < 0 && (jP = Math.max(jP, SP - AP, SP - fP));
            var vP = this.getIndex({
              startX: AP + jP,
              endX: fP + jP
            });
            vP.startIndex === wP && vP.endIndex === IP || !gP || gP(vP), this.setState({
              startX: AP + jP,
              endX: fP + jP,
              slideMoveStartX: PP.pageX
            })
          }
        }, {
          key: "handleTravellerDragStart",
          value: function(PP, JP) {
            var RP = MP(JP) ? JP.changedTouches[0] : JP;
            this.setState({
              isSlideMoving: !1,
              isTravellerMoving: !0,
              movingTravellerId: PP,
              brushMoveStartX: RP.pageX
            }), this.attachDragEndListener()
          }
        }, {
          key: "handleTravellerMove",
          value: function(PP) {
            var JP = this.state,
              RP = JP.brushMoveStartX,
              AP = JP.movingTravellerId,
              fP = JP.endX,
              sP = JP.startX,
              SP = this.state[AP],
              GP = this.props,
              lP = GP.x,
              wP = GP.width,
              IP = GP.travellerWidth,
              gP = GP.onChange,
              jP = GP.gap,
              vP = GP.data,
              yP = {
                startX: this.state.startX,
                endX: this.state.endX
              },
              zP = PP.pageX - RP;
            zP > 0 ? zP = Math.min(zP, lP + wP - IP - SP) : zP < 0 && (zP = Math.max(zP, lP - SP)), yP[AP] = SP + zP;
            var pP = this.getIndex(yP),
              xP = pP.startIndex,
              LP = pP.endIndex;
            this.setState(QP(QP({}, AP, SP + zP), "brushMoveStartX", PP.pageX), (function() {
              gP && function() {
                var PP = vP.length - 1;
                return "startX" === AP && (fP > sP ? xP % jP === 0 : LP % jP === 0) || fP < sP && LP === PP || "endX" === AP && (fP > sP ? LP % jP === 0 : xP % jP === 0) || fP > sP && LP === PP
              }() && gP(pP)
            }))
          }
        }, {
          key: "handleTravellerMoveKeyboard",
          value: function(PP, JP) {
            var RP = this,
              AP = this.state,
              fP = AP.scaleValues,
              sP = AP.startX,
              SP = AP.endX,
              GP = this.state[JP],
              lP = fP.indexOf(GP);
            if (-1 !== lP) {
              var wP = lP + PP;
              if (!(-1 === wP || wP >= fP.length)) {
                var IP = fP[wP];
                "startX" === JP && IP >= SP || "endX" === JP && IP <= sP || this.setState(QP({}, JP, IP), (function() {
                  RP.props.onChange(RP.getIndex({
                    startX: RP.state.startX,
                    endX: RP.state.endX
                  }))
                }))
              }
            }
          }
        }, {
          key: "renderBackground",
          value: function() {
            var PP = this.props,
              JP = PP.x,
              RP = PP.y,
              fP = PP.width,
              sP = PP.height,
              SP = PP.fill,
              GP = PP.stroke;
            return AP.createElement("rect", {
              stroke: GP,
              fill: SP,
              x: JP,
              y: RP,
              width: fP,
              height: sP
            })
          }
        }, {
          key: "renderPanorama",
          value: function() {
            var PP = this.props,
              JP = PP.x,
              RP = PP.y,
              fP = PP.width,
              sP = PP.height,
              SP = PP.data,
              GP = PP.children,
              lP = PP.padding,
              wP = AP.Children.only(GP);
            return wP ? AP.cloneElement(wP, {
              x: JP,
              y: RP,
              width: fP,
              height: sP,
              margin: lP,
              compact: !0,
              data: SP
            }) : null
          }
        }, {
          key: "renderTravellerLayer",
          value: function(PP, RP) {
            var fP, sP, SP = this,
              GP = this.props,
              lP = GP.y,
              wP = GP.travellerWidth,
              IP = GP.height,
              gP = GP.traveller,
              jP = GP.ariaLabel,
              vP = GP.data,
              yP = GP.startIndex,
              zP = GP.endIndex,
              pP = Math.max(PP, this.props.x),
              xP = kP(kP({}, (0, hP.b)(this.props, !1)), {}, {
                x: pP,
                y: lP,
                width: wP,
                height: IP
              }),
              LP = jP || "Min value: ".concat(null === (fP = vP[yP]) || void 0 === fP ? void 0 : fP.name, ", Max value: ").concat(null === (sP = vP[zP]) || void 0 === sP ? void 0 : sP.name);
            return AP.createElement(HP.d, {
              tabIndex: 0,
              role: "slider",
              "aria-label": LP,
              "aria-valuenow": PP,
              className: "recharts-brush-traveller",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.travellerDragStartHandlers[RP],
              onTouchStart: this.travellerDragStartHandlers[RP],
              onKeyDown: function(PP) {
                ["ArrowLeft", "ArrowRight"].includes(PP.key) && (PP.preventDefault(), PP.stopPropagation(), SP.handleTravellerMoveKeyboard("ArrowRight" === PP.key ? 1 : -1, RP))
              },
              onFocus: function() {
                SP.setState({
                  isTravellerFocused: !0
                })
              },
              onBlur: function() {
                SP.setState({
                  isTravellerFocused: !1
                })
              },
              style: {
                cursor: "col-resize"
              }
            }, JP.renderTraveller(gP, xP))
          }
        }, {
          key: "renderSlide",
          value: function(PP, JP) {
            var RP = this.props,
              fP = RP.y,
              sP = RP.height,
              SP = RP.stroke,
              GP = RP.travellerWidth,
              lP = Math.min(PP, JP) + GP,
              wP = Math.max(Math.abs(JP - PP) - GP, 0);
            return AP.createElement("rect", {
              className: "recharts-brush-slide",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.handleSlideDragStart,
              onTouchStart: this.handleSlideDragStart,
              style: {
                cursor: "move"
              },
              stroke: "none",
              fill: SP,
              fillOpacity: .2,
              x: lP,
              y: fP,
              width: wP,
              height: sP
            })
          }
        }, {
          key: "renderText",
          value: function() {
            var PP = this.props,
              JP = PP.startIndex,
              RP = PP.endIndex,
              fP = PP.y,
              sP = PP.height,
              SP = PP.travellerWidth,
              GP = PP.stroke,
              lP = this.state,
              wP = lP.startX,
              IP = lP.endX,
              gP = {
                pointerEvents: "none",
                fill: GP
              };
            return AP.createElement(HP.d, {
              className: "recharts-brush-texts"
            }, AP.createElement(YP.e, cP({
              textAnchor: "end",
              verticalAnchor: "middle",
              x: Math.min(wP, IP) - 5,
              y: fP + sP / 2
            }, gP), this.getTextOfTick(JP)), AP.createElement(YP.e, cP({
              textAnchor: "start",
              verticalAnchor: "middle",
              x: Math.max(wP, IP) + SP + 5,
              y: fP + sP / 2
            }, gP), this.getTextOfTick(RP)))
          }
        }, {
          key: "render",
          value: function() {
            var PP = this.props,
              JP = PP.data,
              RP = PP.className,
              fP = PP.children,
              sP = PP.x,
              SP = PP.y,
              GP = PP.width,
              lP = PP.height,
              wP = PP.alwaysShowText,
              IP = this.state,
              gP = IP.startX,
              jP = IP.endX,
              vP = IP.isTextActive,
              yP = IP.isSlideMoving,
              zP = IP.isTravellerMoving,
              xP = IP.isTravellerFocused;
            if (!JP || !JP.length || !(0, WP.A)(sP) || !(0, WP.A)(SP) || !(0, WP.A)(GP) || !(0, WP.A)(lP) || GP <= 0 || lP <= 0) return null;
            var LP = (0, pP.d)("recharts-brush", RP),
              ZP = 1 === AP.Children.count(fP),
              nP = function(PP, JP) {
                if (!PP) return null;
                var RP = PP.replace(/(\w)/, (function(PP) {
                    return PP.toUpperCase()
                  })),
                  AP = oP.reduce((function(PP, AP) {
                    return rP(rP({}, PP), {}, XP({}, AP + RP, JP))
                  }), {});
                return AP[PP] = JP, AP
              }("userSelect", "none");
            return AP.createElement(HP.d, {
              className: LP,
              onMouseLeave: this.handleLeaveWrapper,
              onTouchMove: this.handleTouchMove,
              style: nP
            }, this.renderBackground(), ZP && this.renderPanorama(), this.renderSlide(gP, jP), this.renderTravellerLayer(gP, "startX"), this.renderTravellerLayer(jP, "endX"), (vP || yP || zP || xP || wP) && this.renderText())
          }
        }], sP = [{
          key: "renderDefaultTraveller",
          value: function(PP) {
            var JP = PP.x,
              RP = PP.y,
              fP = PP.width,
              sP = PP.height,
              SP = PP.stroke,
              GP = Math.floor(RP + sP / 2) - 1;
            return AP.createElement(AP.Fragment, null, AP.createElement("rect", {
              x: JP,
              y: RP,
              width: fP,
              height: sP,
              fill: SP,
              stroke: "none"
            }), AP.createElement("line", {
              x1: JP + 1,
              y1: GP,
              x2: JP + fP - 1,
              y2: GP,
              fill: "none",
              stroke: "#fff"
            }), AP.createElement("line", {
              x1: JP + 1,
              y1: GP + 2,
              x2: JP + fP - 1,
              y2: GP + 2,
              fill: "none",
              stroke: "#fff"
            }))
          }
        }, {
          key: "renderTraveller",
          value: function(PP, RP) {
            return AP.isValidElement(PP) ? AP.cloneElement(PP, RP) : GP()(PP) ? PP(RP) : JP.renderDefaultTraveller(RP)
          }
        }, {
          key: "getDerivedStateFromProps",
          value: function(PP, JP) {
            var RP = PP.data,
              AP = PP.width,
              fP = PP.x,
              sP = PP.travellerWidth,
              SP = PP.updateId,
              GP = PP.startIndex,
              lP = PP.endIndex;
            if (RP !== JP.prevData || SP !== JP.prevUpdateId) return kP({
              prevData: RP,
              prevTravellerWidth: sP,
              prevUpdateId: SP,
              prevX: fP,
              prevWidth: AP
            }, RP && RP.length ? function(PP) {
              var JP = PP.data,
                RP = PP.startIndex,
                AP = PP.endIndex,
                fP = PP.x,
                sP = PP.width,
                SP = PP.travellerWidth;
              if (!JP || !JP.length) return {};
              var GP = JP.length,
                lP = (0, aP.g)().domain(wP()(0, GP)).range([fP, fP + sP - SP]),
                IP = lP.domain().map((function(PP) {
                  return lP(PP)
                }));
              return {
                isTextActive: !1,
                isSlideMoving: !1,
                isTravellerMoving: !1,
                isTravellerFocused: !1,
                startX: lP(RP),
                endX: lP(AP),
                scale: lP,
                scaleValues: IP
              }
            }({
              data: RP,
              width: AP,
              x: fP,
              travellerWidth: sP,
              startIndex: GP,
              endIndex: lP
            }) : {
              scale: null,
              scaleValues: null
            });
            if (JP.scale && (AP !== JP.prevWidth || fP !== JP.prevX || sP !== JP.prevTravellerWidth)) {
              JP.scale.range([fP, fP + AP - sP]);
              var IP = JP.scale.domain().map((function(PP) {
                return JP.scale(PP)
              }));
              return {
                prevData: RP,
                prevTravellerWidth: sP,
                prevUpdateId: SP,
                prevX: fP,
                prevWidth: AP,
                startX: JP.scale(PP.startIndex),
                endX: JP.scale(PP.endIndex),
                scaleValues: IP
              }
            }
            return null
          }
        }, {
          key: "getIndexInRange",
          value: function(PP, JP) {
            for (var RP = 0, AP = PP.length - 1; AP - RP > 1;) {
              var fP = Math.floor((RP + AP) / 2);
              PP[fP] > JP ? AP = fP : RP = fP
            }
            return JP >= PP[AP] ? AP : RP
          }
        }], fP && qP(RP.prototype, fP), sP && qP(RP, sP), Object.defineProperty(RP, "prototype", {
          writable: !1
        }), RP;
        var RP, fP, sP
      }(AP.PureComponent);
    QP(UP, "displayName", "Brush"), QP(UP, "defaultProps", {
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
    var tP = RP(8217),
      bP = RP(8299),
      VP = RP(8314),
      EP = RP(8324),
      uP = RP(8328),
      PJ = RP(7490);

    function JJ() {
      return JJ = Object.assign ? Object.assign.bind() : function(PP) {
        for (var JP = 1; JP < arguments.length; JP++) {
          var RP = arguments[JP];
          for (var AP in RP) Object.prototype.hasOwnProperty.call(RP, AP) && (PP[AP] = RP[AP])
        }
        return PP
      }, JJ.apply(this, arguments)
    }

    function RJ(PP) {
      return RJ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, RJ(PP)
    }

    function AJ(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function fJ(PP) {
      for (var JP = 1; JP < arguments.length; JP++) {
        var RP = null != arguments[JP] ? arguments[JP] : {};
        JP % 2 ? AJ(Object(RP), !0).forEach((function(JP) {
          IJ(PP, JP, RP[JP])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : AJ(Object(RP)).forEach((function(JP) {
          Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
        }))
      }
      return PP
    }

    function sJ(PP, JP) {
      for (var RP = 0; RP < JP.length; RP++) {
        var AP = JP[RP];
        AP.enumerable = AP.enumerable || !1, AP.configurable = !0, "value" in AP && (AP.writable = !0), Object.defineProperty(PP, gJ(AP.key), AP)
      }
    }

    function SJ(PP, JP, RP) {
      return JP = lJ(JP),
        function(PP, JP) {
          if (JP && ("object" === RJ(JP) || "function" === typeof JP)) return JP;
          if (void 0 !== JP) throw new TypeError("Derived constructors may only return object or undefined");
          return function(PP) {
            if (void 0 === PP) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return PP
          }(PP)
        }(PP, GJ() ? Reflect.construct(JP, RP || [], lJ(PP).constructor) : JP.apply(PP, RP))
    }

    function GJ() {
      try {
        var PP = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (PP) {}
      return (GJ = function() {
        return !!PP
      })()
    }

    function lJ(PP) {
      return lJ = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(PP) {
        return PP.__proto__ || Object.getPrototypeOf(PP)
      }, lJ(PP)
    }

    function wJ(PP, JP) {
      return wJ = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(PP, JP) {
        return PP.__proto__ = JP, PP
      }, wJ(PP, JP)
    }

    function IJ(PP, JP, RP) {
      return (JP = gJ(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }

    function gJ(PP) {
      var JP = function(PP, JP) {
        if ("object" != RJ(PP) || !PP) return PP;
        var RP = PP[Symbol.toPrimitive];
        if (void 0 !== RP) {
          var AP = RP.call(PP, JP || "default");
          if ("object" != RJ(AP)) return AP;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JP ? String : Number)(PP)
      }(PP, "string");
      return "symbol" == RJ(JP) ? JP : JP + ""
    }
    var jJ = function(PP) {
      function JP() {
        return function(PP, JP) {
          if (!(PP instanceof JP)) throw new TypeError("Cannot call a class as a function")
        }(this, JP), SJ(this, JP, arguments)
      }
      return function(PP, JP) {
        if ("function" !== typeof JP && null !== JP) throw new TypeError("Super expression must either be null or a function");
        PP.prototype = Object.create(JP && JP.prototype, {
          constructor: {
            value: PP,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(PP, "prototype", {
          writable: !1
        }), JP && wJ(PP, JP)
      }(JP, PP), RP = JP, (fP = [{
        key: "render",
        value: function() {
          var PP = this.props,
            RP = PP.x,
            fP = PP.y,
            sP = PP.r,
            SP = PP.alwaysShow,
            GP = PP.clipPathId,
            lP = (0, WP.w)(RP),
            wP = (0, WP.w)(fP);
          if ((0, PJ.b)(void 0 === SP, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.'), !lP || !wP) return null;
          var IP = function(PP) {
            var JP = PP.x,
              RP = PP.y,
              AP = PP.xAxis,
              fP = PP.yAxis,
              sP = (0, uP.e)({
                x: AP.scale,
                y: fP.scale
              }),
              SP = sP.apply({
                x: JP,
                y: RP
              }, {
                bandAware: !0
              });
            return (0, EP.e)(PP, "discard") && !sP.isInRange(SP) ? null : SP
          }(this.props);
          if (!IP) return null;
          var gP = IP.x,
            jP = IP.y,
            vP = this.props,
            yP = vP.shape,
            zP = vP.className,
            xP = fJ(fJ({
              clipPath: (0, EP.e)(this.props, "hidden") ? "url(#".concat(GP, ")") : void 0
            }, (0, hP.b)(this.props, !0)), {}, {
              cx: gP,
              cy: jP
            });
          return AP.createElement(HP.d, {
            className: (0, pP.d)("recharts-reference-dot", zP)
          }, JP.renderDot(yP, xP), VP.d.renderCallByParent(this.props, {
            x: gP - sP,
            y: jP - sP,
            width: 2 * sP,
            height: 2 * sP
          }))
        }
      }]) && sJ(RP.prototype, fP), sP && sJ(RP, sP), Object.defineProperty(RP, "prototype", {
        writable: !1
      }), RP;
      var RP, fP, sP
    }(AP.Component);
    IJ(jJ, "displayName", "ReferenceDot"), IJ(jJ, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#fff",
      stroke: "#ccc",
      fillOpacity: 1,
      strokeWidth: 1
    }), IJ(jJ, "renderDot", (function(PP, JP) {
      return AP.isValidElement(PP) ? AP.cloneElement(PP, JP) : GP()(PP) ? PP(JP) : AP.createElement(DP.b, JJ({}, JP, {
        cx: JP.cx,
        cy: JP.cy,
        className: "recharts-reference-dot-dot"
      }))
    }));
    var vJ = RP(8399);

    function yJ() {
      return yJ = Object.assign ? Object.assign.bind() : function(PP) {
        for (var JP = 1; JP < arguments.length; JP++) {
          var RP = arguments[JP];
          for (var AP in RP) Object.prototype.hasOwnProperty.call(RP, AP) && (PP[AP] = RP[AP])
        }
        return PP
      }, yJ.apply(this, arguments)
    }

    function zJ(PP) {
      return zJ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, zJ(PP)
    }

    function pJ(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function xJ(PP) {
      for (var JP = 1; JP < arguments.length; JP++) {
        var RP = null != arguments[JP] ? arguments[JP] : {};
        JP % 2 ? pJ(Object(RP), !0).forEach((function(JP) {
          TJ(PP, JP, RP[JP])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : pJ(Object(RP)).forEach((function(JP) {
          Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
        }))
      }
      return PP
    }

    function LJ(PP, JP) {
      for (var RP = 0; RP < JP.length; RP++) {
        var AP = JP[RP];
        AP.enumerable = AP.enumerable || !1, AP.configurable = !0, "value" in AP && (AP.writable = !0), Object.defineProperty(PP, hJ(AP.key), AP)
      }
    }

    function HJ(PP, JP, RP) {
      return JP = nJ(JP),
        function(PP, JP) {
          if (JP && ("object" === zJ(JP) || "function" === typeof JP)) return JP;
          if (void 0 !== JP) throw new TypeError("Derived constructors may only return object or undefined");
          return function(PP) {
            if (void 0 === PP) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return PP
          }(PP)
        }(PP, ZJ() ? Reflect.construct(JP, RP || [], nJ(PP).constructor) : JP.apply(PP, RP))
    }

    function ZJ() {
      try {
        var PP = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (PP) {}
      return (ZJ = function() {
        return !!PP
      })()
    }

    function nJ(PP) {
      return nJ = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(PP) {
        return PP.__proto__ || Object.getPrototypeOf(PP)
      }, nJ(PP)
    }

    function DJ(PP, JP) {
      return DJ = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(PP, JP) {
        return PP.__proto__ = JP, PP
      }, DJ(PP, JP)
    }

    function TJ(PP, JP, RP) {
      return (JP = hJ(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }

    function hJ(PP) {
      var JP = function(PP, JP) {
        if ("object" != zJ(PP) || !PP) return PP;
        var RP = PP[Symbol.toPrimitive];
        if (void 0 !== RP) {
          var AP = RP.call(PP, JP || "default");
          if ("object" != zJ(AP)) return AP;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JP ? String : Number)(PP)
      }(PP, "string");
      return "symbol" == zJ(JP) ? JP : JP + ""
    }
    var aJ = function(PP) {
      function JP() {
        return function(PP, JP) {
          if (!(PP instanceof JP)) throw new TypeError("Cannot call a class as a function")
        }(this, JP), HJ(this, JP, arguments)
      }
      return function(PP, JP) {
        if ("function" !== typeof JP && null !== JP) throw new TypeError("Super expression must either be null or a function");
        PP.prototype = Object.create(JP && JP.prototype, {
          constructor: {
            value: PP,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(PP, "prototype", {
          writable: !1
        }), JP && DJ(PP, JP)
      }(JP, PP), RP = JP, (fP = [{
        key: "render",
        value: function() {
          var PP = this.props,
            RP = PP.x1,
            fP = PP.x2,
            sP = PP.y1,
            SP = PP.y2,
            GP = PP.className,
            lP = PP.alwaysShow,
            wP = PP.clipPathId;
          (0, PJ.b)(void 0 === lP, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
          var IP = (0, WP.w)(RP),
            gP = (0, WP.w)(fP),
            jP = (0, WP.w)(sP),
            vP = (0, WP.w)(SP),
            yP = this.props.shape;
          if (!IP && !gP && !jP && !vP && !yP) return null;
          var zP = function(PP, JP, RP, AP, fP) {
            var sP = fP.x1,
              SP = fP.x2,
              GP = fP.y1,
              lP = fP.y2,
              wP = fP.xAxis,
              IP = fP.yAxis;
            if (!wP || !IP) return null;
            var gP = (0, uP.e)({
                x: wP.scale,
                y: IP.scale
              }),
              jP = {
                x: PP ? gP.x.apply(sP, {
                  position: "start"
                }) : gP.x.rangeMin,
                y: RP ? gP.y.apply(GP, {
                  position: "start"
                }) : gP.y.rangeMin
              },
              vP = {
                x: JP ? gP.x.apply(SP, {
                  position: "end"
                }) : gP.x.rangeMax,
                y: AP ? gP.y.apply(lP, {
                  position: "end"
                }) : gP.y.rangeMax
              };
            return !(0, EP.e)(fP, "discard") || gP.isInRange(jP) && gP.isInRange(vP) ? (0, uP.n)(jP, vP) : null
          }(IP, gP, jP, vP, this.props);
          if (!zP && !yP) return null;
          var xP = (0, EP.e)(this.props, "hidden") ? "url(#".concat(wP, ")") : void 0;
          return AP.createElement(HP.d, {
            className: (0, pP.d)("recharts-reference-area", GP)
          }, JP.renderRect(yP, xJ(xJ({
            clipPath: xP
          }, (0, hP.b)(this.props, !0)), zP)), VP.d.renderCallByParent(this.props, zP))
        }
      }]) && LJ(RP.prototype, fP), sP && LJ(RP, sP), Object.defineProperty(RP, "prototype", {
        writable: !1
      }), RP;
      var RP, fP, sP
    }(AP.Component);

    function YJ(PP) {
      return function(PP) {
        if (Array.isArray(PP)) return iJ(PP)
      }(PP) || function(PP) {
        if ("undefined" !== typeof Symbol && null != PP[Symbol.iterator] || null != PP["@@iterator"]) return Array.from(PP)
      }(PP) || function(PP, JP) {
        if (!PP) return;
        if ("string" === typeof PP) return iJ(PP, JP);
        var RP = Object.prototype.toString.call(PP).slice(8, -1);
        "Object" === RP && PP.constructor && (RP = PP.constructor.name);
        if ("Map" === RP || "Set" === RP) return Array.from(PP);
        if ("Arguments" === RP || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(RP)) return iJ(PP, JP)
      }(PP) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function iJ(PP, JP) {
      (null == JP || JP > PP.length) && (JP = PP.length);
      for (var RP = 0, AP = new Array(JP); RP < JP; RP++) AP[RP] = PP[RP];
      return AP
    }
    TJ(aJ, "displayName", "ReferenceArea"), TJ(aJ, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#ccc",
      fillOpacity: .5,
      stroke: "none",
      strokeWidth: 1
    }), TJ(aJ, "renderRect", (function(PP, JP) {
      return AP.isValidElement(PP) ? AP.cloneElement(PP, JP) : GP()(PP) ? PP(JP) : AP.createElement(TP.d, yJ({}, JP, {
        className: "recharts-reference-area-rect"
      }))
    }));
    var WJ = function(PP, JP, RP, AP, fP) {
        var sP = (0, hP.f)(PP, vJ.b),
          SP = (0, hP.f)(PP, jJ),
          GP = [].concat(YJ(sP), YJ(SP)),
          lP = (0, hP.f)(PP, aJ),
          wP = "".concat(AP, "Id"),
          IP = AP[0],
          gP = JP;
        if (GP.length && (gP = GP.reduce((function(PP, JP) {
            if (JP.props[wP] === RP && (0, EP.e)(JP.props, "extendDomain") && (0, WP.A)(JP.props[IP])) {
              var AP = JP.props[IP];
              return [Math.min(PP[0], AP), Math.max(PP[1], AP)]
            }
            return PP
          }), gP)), lP.length) {
          var jP = "".concat(IP, "1"),
            vP = "".concat(IP, "2");
          gP = lP.reduce((function(PP, JP) {
            if (JP.props[wP] === RP && (0, EP.e)(JP.props, "extendDomain") && (0, WP.A)(JP.props[jP]) && (0, WP.A)(JP.props[vP])) {
              var AP = JP.props[jP],
                fP = JP.props[vP];
              return [Math.min(PP[0], AP, fP), Math.max(PP[1], AP, fP)]
            }
            return PP
          }), gP)
        }
        return fP && fP.length && (gP = fP.reduce((function(PP, JP) {
          return (0, WP.A)(JP) ? [Math.min(PP[0], JP), Math.max(PP[1], JP)] : PP
        }), gP)), gP
      },
      mJ = RP(8316),
      OJ = RP(7509),
      rJ = RP(32),
      XJ = new(RP.n(rJ)()),
      oJ = "recharts.syncMouseEvents",
      NJ = RP(7513);

    function cJ(PP) {
      return cJ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, cJ(PP)
    }

    function FJ(PP, JP) {
      for (var RP = 0; RP < JP.length; RP++) {
        var AP = JP[RP];
        AP.enumerable = AP.enumerable || !1, AP.configurable = !0, "value" in AP && (AP.writable = !0), Object.defineProperty(PP, qJ(AP.key), AP)
      }
    }

    function kJ(PP, JP, RP) {
      return (JP = qJ(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }

    function qJ(PP) {
      var JP = function(PP, JP) {
        if ("object" != cJ(PP) || !PP) return PP;
        var RP = PP[Symbol.toPrimitive];
        if (void 0 !== RP) {
          var AP = RP.call(PP, JP || "default");
          if ("object" != cJ(AP)) return AP;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JP ? String : Number)(PP)
      }(PP, "string");
      return "symbol" == cJ(JP) ? JP : JP + ""
    }
    var eJ = function() {
      return PP = function PP() {
        ! function(PP, JP) {
          if (!(PP instanceof JP)) throw new TypeError("Cannot call a class as a function")
        }(this, PP), kJ(this, "activeIndex", 0), kJ(this, "coordinateList", []), kJ(this, "layout", "horizontal")
      }, (JP = [{
        key: "setDetails",
        value: function(PP) {
          var JP, RP = PP.coordinateList,
            AP = void 0 === RP ? null : RP,
            fP = PP.container,
            sP = void 0 === fP ? null : fP,
            SP = PP.layout,
            GP = void 0 === SP ? null : SP,
            lP = PP.offset,
            wP = void 0 === lP ? null : lP,
            IP = PP.mouseHandlerCallback,
            gP = void 0 === IP ? null : IP;
          this.coordinateList = null !== (JP = null !== AP && void 0 !== AP ? AP : this.coordinateList) && void 0 !== JP ? JP : [], this.container = null !== sP && void 0 !== sP ? sP : this.container, this.layout = null !== GP && void 0 !== GP ? GP : this.layout, this.offset = null !== wP && void 0 !== wP ? wP : this.offset, this.mouseHandlerCallback = null !== gP && void 0 !== gP ? gP : this.mouseHandlerCallback, this.activeIndex = Math.min(Math.max(this.activeIndex, 0), this.coordinateList.length - 1)
        }
      }, {
        key: "focus",
        value: function() {
          this.spoofMouse()
        }
      }, {
        key: "keyboardEvent",
        value: function(PP) {
          if (0 !== this.coordinateList.length) switch (PP.key) {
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
        value: function(PP) {
          this.activeIndex = PP
        }
      }, {
        key: "spoofMouse",
        value: function() {
          var PP, JP;
          if ("horizontal" === this.layout && 0 !== this.coordinateList.length) {
            var RP = this.container.getBoundingClientRect(),
              AP = RP.x,
              fP = RP.y,
              sP = RP.height,
              SP = this.coordinateList[this.activeIndex].coordinate,
              GP = (null === (PP = window) || void 0 === PP ? void 0 : PP.scrollX) || 0,
              lP = (null === (JP = window) || void 0 === JP ? void 0 : JP.scrollY) || 0,
              wP = AP + SP + GP,
              IP = fP + this.offset.top + sP / 2 + lP;
            this.mouseHandlerCallback({
              pageX: wP,
              pageY: IP
            })
          }
        }
      }]) && FJ(PP.prototype, JP), RP && FJ(PP, RP), Object.defineProperty(PP, "prototype", {
        writable: !1
      }), PP;
      var PP, JP, RP
    }();
    var dJ = RP(8380),
      KJ = RP(8437);

    function BJ(PP) {
      return BJ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, BJ(PP)
    }
    var QJ = ["x", "y", "top", "left", "width", "height", "className"];

    function CJ() {
      return CJ = Object.assign ? Object.assign.bind() : function(PP) {
        for (var JP = 1; JP < arguments.length; JP++) {
          var RP = arguments[JP];
          for (var AP in RP) Object.prototype.hasOwnProperty.call(RP, AP) && (PP[AP] = RP[AP])
        }
        return PP
      }, CJ.apply(this, arguments)
    }

    function MJ(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function UJ(PP, JP, RP) {
      return (JP = function(PP) {
        var JP = function(PP, JP) {
          if ("object" != BJ(PP) || !PP) return PP;
          var RP = PP[Symbol.toPrimitive];
          if (void 0 !== RP) {
            var AP = RP.call(PP, JP || "default");
            if ("object" != BJ(AP)) return AP;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JP ? String : Number)(PP)
        }(PP, "string");
        return "symbol" == BJ(JP) ? JP : JP + ""
      }(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }

    function tJ(PP, JP) {
      if (null == PP) return {};
      var RP, AP, fP = function(PP, JP) {
        if (null == PP) return {};
        var RP = {};
        for (var AP in PP)
          if (Object.prototype.hasOwnProperty.call(PP, AP)) {
            if (JP.indexOf(AP) >= 0) continue;
            RP[AP] = PP[AP]
          } return RP
      }(PP, JP);
      if (Object.getOwnPropertySymbols) {
        var sP = Object.getOwnPropertySymbols(PP);
        for (AP = 0; AP < sP.length; AP++) RP = sP[AP], JP.indexOf(RP) >= 0 || Object.prototype.propertyIsEnumerable.call(PP, RP) && (fP[RP] = PP[RP])
      }
      return fP
    }
    var bJ = function(PP, JP, RP, AP, fP, sP) {
        return "M".concat(PP, ",").concat(fP, "v").concat(AP, "M").concat(sP, ",").concat(JP, "h").concat(RP)
      },
      VJ = function(PP) {
        var JP = PP.x,
          RP = void 0 === JP ? 0 : JP,
          fP = PP.y,
          sP = void 0 === fP ? 0 : fP,
          SP = PP.top,
          GP = void 0 === SP ? 0 : SP,
          lP = PP.left,
          wP = void 0 === lP ? 0 : lP,
          IP = PP.width,
          gP = void 0 === IP ? 0 : IP,
          jP = PP.height,
          vP = void 0 === jP ? 0 : jP,
          yP = PP.className,
          zP = function(PP) {
            for (var JP = 1; JP < arguments.length; JP++) {
              var RP = null != arguments[JP] ? arguments[JP] : {};
              JP % 2 ? MJ(Object(RP), !0).forEach((function(JP) {
                UJ(PP, JP, RP[JP])
              })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : MJ(Object(RP)).forEach((function(JP) {
                Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
              }))
            }
            return PP
          }({
            x: RP,
            y: sP,
            top: GP,
            left: wP,
            width: gP,
            height: vP
          }, tJ(PP, QJ));
        return (0, WP.A)(RP) && (0, WP.A)(sP) && (0, WP.A)(gP) && (0, WP.A)(vP) && (0, WP.A)(GP) && (0, WP.A)(wP) ? AP.createElement("path", CJ({}, (0, hP.b)(zP, !0), {
          className: (0, pP.d)("recharts-cross", yP),
          d: bJ(RP, sP, gP, vP, GP, wP)
        })) : null
      };

    function EJ(PP) {
      var JP = PP.cx,
        RP = PP.cy,
        AP = PP.radius,
        fP = PP.startAngle,
        sP = PP.endAngle;
      return {
        points: [(0, mJ.h)(JP, RP, AP, fP), (0, mJ.h)(JP, RP, AP, sP)],
        cx: JP,
        cy: RP,
        radius: AP,
        startAngle: fP,
        endAngle: sP
      }
    }
    var uJ = RP(8397);

    function PR(PP, JP, RP) {
      var AP, fP, sP, SP;
      if ("horizontal" === PP) sP = AP = JP.x, fP = RP.top, SP = RP.top + RP.height;
      else if ("vertical" === PP) SP = fP = JP.y, AP = RP.left, sP = RP.left + RP.width;
      else if (null != JP.cx && null != JP.cy) {
        if ("centric" !== PP) return EJ(JP);
        var GP = JP.cx,
          lP = JP.cy,
          wP = JP.innerRadius,
          IP = JP.outerRadius,
          gP = JP.angle,
          jP = (0, mJ.h)(GP, lP, wP, gP),
          vP = (0, mJ.h)(GP, lP, IP, gP);
        AP = jP.x, fP = jP.y, sP = vP.x, SP = vP.y
      }
      return [{
        x: AP,
        y: fP
      }, {
        x: sP,
        y: SP
      }]
    }

    function JR(PP) {
      return JR = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, JR(PP)
    }

    function RR(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function AR(PP) {
      for (var JP = 1; JP < arguments.length; JP++) {
        var RP = null != arguments[JP] ? arguments[JP] : {};
        JP % 2 ? RR(Object(RP), !0).forEach((function(JP) {
          fR(PP, JP, RP[JP])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : RR(Object(RP)).forEach((function(JP) {
          Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
        }))
      }
      return PP
    }

    function fR(PP, JP, RP) {
      return (JP = function(PP) {
        var JP = function(PP, JP) {
          if ("object" != JR(PP) || !PP) return PP;
          var RP = PP[Symbol.toPrimitive];
          if (void 0 !== RP) {
            var AP = RP.call(PP, JP || "default");
            if ("object" != JR(AP)) return AP;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JP ? String : Number)(PP)
        }(PP, "string");
        return "symbol" == JR(JP) ? JP : JP + ""
      }(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }

    function sR(PP) {
      var JP, RP, fP, sP = PP.element,
        SP = PP.tooltipEventType,
        GP = PP.isActive,
        lP = PP.activeCoordinate,
        wP = PP.activePayload,
        IP = PP.offset,
        gP = PP.activeTooltipIndex,
        jP = PP.tooltipAxisBandSize,
        vP = PP.layout,
        yP = PP.chartName,
        zP = null !== (JP = sP.props.cursor) && void 0 !== JP ? JP : null === (RP = sP.type.defaultProps) || void 0 === RP ? void 0 : RP.cursor;
      if (!sP || !zP || !GP || !lP || "ScatterChart" !== yP && "axis" !== SP) return null;
      var xP = KJ.c;
      if ("ScatterChart" === yP) fP = lP, xP = VJ;
      else if ("BarChart" === yP) fP = function(PP, JP, RP, AP) {
        var fP = AP / 2;
        return {
          stroke: "none",
          fill: "#ccc",
          x: "horizontal" === PP ? JP.x - fP : RP.left + .5,
          y: "horizontal" === PP ? RP.top + .5 : JP.y - fP,
          width: "horizontal" === PP ? AP : RP.width - 1,
          height: "horizontal" === PP ? RP.height - 1 : AP
        }
      }(vP, lP, IP, jP), xP = TP.d;
      else if ("radial" === vP) {
        var LP = EJ(lP),
          HP = LP.cx,
          ZP = LP.cy,
          nP = LP.radius;
        fP = {
          cx: HP,
          cy: ZP,
          startAngle: LP.startAngle,
          endAngle: LP.endAngle,
          innerRadius: nP,
          outerRadius: nP
        }, xP = uJ.b
      } else fP = {
        points: PR(vP, lP, IP)
      }, xP = KJ.c;
      var DP = AR(AR(AR(AR({
        stroke: "#ccc",
        pointerEvents: "none"
      }, IP), fP), (0, hP.b)(zP, !1)), {}, {
        payload: wP,
        payloadIndex: gP,
        className: (0, pP.d)("recharts-tooltip-cursor", zP.className)
      });
      return (0, AP.isValidElement)(zP) ? (0, AP.cloneElement)(zP, DP) : (0, AP.createElement)(xP, DP)
    }
    var SR = RP(8413),
      GR = ["item"],
      lR = ["children", "className", "width", "height", "style", "compact", "title", "desc"];

    function wR(PP) {
      return wR = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, wR(PP)
    }

    function IR() {
      return IR = Object.assign ? Object.assign.bind() : function(PP) {
        for (var JP = 1; JP < arguments.length; JP++) {
          var RP = arguments[JP];
          for (var AP in RP) Object.prototype.hasOwnProperty.call(RP, AP) && (PP[AP] = RP[AP])
        }
        return PP
      }, IR.apply(this, arguments)
    }

    function gR(PP, JP) {
      return function(PP) {
        if (Array.isArray(PP)) return PP
      }(PP) || function(PP, JP) {
        var RP = null == PP ? null : "undefined" != typeof Symbol && PP[Symbol.iterator] || PP["@@iterator"];
        if (null != RP) {
          var AP, fP, sP, SP, GP = [],
            lP = !0,
            wP = !1;
          try {
            if (sP = (RP = RP.call(PP)).next, 0 === JP) {
              if (Object(RP) !== RP) return;
              lP = !1
            } else
              for (; !(lP = (AP = sP.call(RP)).done) && (GP.push(AP.value), GP.length !== JP); lP = !0);
          } catch (PP) {
            wP = !0, fP = PP
          } finally {
            try {
              if (!lP && null != RP.return && (SP = RP.return(), Object(SP) !== SP)) return
            } finally {
              if (wP) throw fP
            }
          }
          return GP
        }
      }(PP, JP) || HR(PP, JP) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function jR(PP, JP) {
      if (null == PP) return {};
      var RP, AP, fP = function(PP, JP) {
        if (null == PP) return {};
        var RP = {};
        for (var AP in PP)
          if (Object.prototype.hasOwnProperty.call(PP, AP)) {
            if (JP.indexOf(AP) >= 0) continue;
            RP[AP] = PP[AP]
          } return RP
      }(PP, JP);
      if (Object.getOwnPropertySymbols) {
        var sP = Object.getOwnPropertySymbols(PP);
        for (AP = 0; AP < sP.length; AP++) RP = sP[AP], JP.indexOf(RP) >= 0 || Object.prototype.propertyIsEnumerable.call(PP, RP) && (fP[RP] = PP[RP])
      }
      return fP
    }

    function vR(PP, JP) {
      for (var RP = 0; RP < JP.length; RP++) {
        var AP = JP[RP];
        AP.enumerable = AP.enumerable || !1, AP.configurable = !0, "value" in AP && (AP.writable = !0), Object.defineProperty(PP, hR(AP.key), AP)
      }
    }

    function yR(PP, JP, RP) {
      return JP = pR(JP),
        function(PP, JP) {
          if (JP && ("object" === wR(JP) || "function" === typeof JP)) return JP;
          if (void 0 !== JP) throw new TypeError("Derived constructors may only return object or undefined");
          return function(PP) {
            if (void 0 === PP) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return PP
          }(PP)
        }(PP, zR() ? Reflect.construct(JP, RP || [], pR(PP).constructor) : JP.apply(PP, RP))
    }

    function zR() {
      try {
        var PP = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (PP) {}
      return (zR = function() {
        return !!PP
      })()
    }

    function pR(PP) {
      return pR = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(PP) {
        return PP.__proto__ || Object.getPrototypeOf(PP)
      }, pR(PP)
    }

    function xR(PP, JP) {
      return xR = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(PP, JP) {
        return PP.__proto__ = JP, PP
      }, xR(PP, JP)
    }

    function LR(PP) {
      return function(PP) {
        if (Array.isArray(PP)) return ZR(PP)
      }(PP) || function(PP) {
        if ("undefined" !== typeof Symbol && null != PP[Symbol.iterator] || null != PP["@@iterator"]) return Array.from(PP)
      }(PP) || HR(PP) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function HR(PP, JP) {
      if (PP) {
        if ("string" === typeof PP) return ZR(PP, JP);
        var RP = Object.prototype.toString.call(PP).slice(8, -1);
        return "Object" === RP && PP.constructor && (RP = PP.constructor.name), "Map" === RP || "Set" === RP ? Array.from(PP) : "Arguments" === RP || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(RP) ? ZR(PP, JP) : void 0
      }
    }

    function ZR(PP, JP) {
      (null == JP || JP > PP.length) && (JP = PP.length);
      for (var RP = 0, AP = new Array(JP); RP < JP; RP++) AP[RP] = PP[RP];
      return AP
    }

    function nR(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function DR(PP) {
      for (var JP = 1; JP < arguments.length; JP++) {
        var RP = null != arguments[JP] ? arguments[JP] : {};
        JP % 2 ? nR(Object(RP), !0).forEach((function(JP) {
          TR(PP, JP, RP[JP])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : nR(Object(RP)).forEach((function(JP) {
          Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
        }))
      }
      return PP
    }

    function TR(PP, JP, RP) {
      return (JP = hR(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }

    function hR(PP) {
      var JP = function(PP, JP) {
        if ("object" != wR(PP) || !PP) return PP;
        var RP = PP[Symbol.toPrimitive];
        if (void 0 !== RP) {
          var AP = RP.call(PP, JP || "default");
          if ("object" != wR(AP)) return AP;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JP ? String : Number)(PP)
      }(PP, "string");
      return "symbol" == wR(JP) ? JP : JP + ""
    }
    var aR = {
        xAxis: ["bottom", "top"],
        yAxis: ["left", "right"]
      },
      YR = {
        width: "100%",
        height: "100%"
      },
      iR = {
        x: 0,
        y: 0
      };

    function WR(PP) {
      return PP
    }
    var mR = function(PP, JP) {
      var RP = JP.graphicalItems,
        AP = JP.dataStartIndex,
        fP = JP.dataEndIndex,
        sP = (null !== RP && void 0 !== RP ? RP : []).reduce((function(PP, JP) {
          var RP = JP.props.data;
          return RP && RP.length ? [].concat(LR(PP), LR(RP)) : PP
        }), []);
      return sP.length > 0 ? sP : PP && PP.length && (0, WP.A)(AP) && (0, WP.A)(fP) ? PP.slice(AP, fP + 1) : []
    };

    function OR(PP) {
      return "number" === PP ? [0, "auto"] : void 0
    }
    var rR = function(PP, JP, RP, AP) {
        var fP = PP.graphicalItems,
          sP = PP.tooltipAxis,
          SP = mR(JP, PP);
        return RP < 0 || !fP || !fP.length || RP >= SP.length ? null : fP.reduce((function(fP, GP) {
          var lP, wP, IP = null !== (lP = GP.props.data) && void 0 !== lP ? lP : JP;
          if (IP && PP.dataStartIndex + PP.dataEndIndex !== 0 && PP.dataEndIndex - PP.dataStartIndex >= RP && (IP = IP.slice(PP.dataStartIndex, PP.dataEndIndex + 1)), sP.dataKey && !sP.allowDuplicatedCategory) {
            var gP = void 0 === IP ? SP : IP;
            wP = (0, WP.g)(gP, sP.dataKey, AP)
          } else wP = IP && IP[RP] || SP[RP];
          return wP ? [].concat(LR(fP), [(0, iP.bb)(GP, wP)]) : fP
        }), [])
      },
      XR = function(PP, JP, RP, AP) {
        var fP = AP || {
            x: PP.chartX,
            y: PP.chartY
          },
          sP = function(PP, JP) {
            return "horizontal" === JP ? PP.x : "vertical" === JP ? PP.y : "centric" === JP ? PP.angle : PP.radius
          }(fP, RP),
          SP = PP.orderedTooltipTicks,
          GP = PP.tooltipAxis,
          lP = PP.tooltipTicks,
          wP = (0, iP.f)(sP, SP, lP, GP);
        if (wP >= 0 && lP) {
          var IP = lP[wP] && lP[wP].value,
            gP = rR(PP, JP, wP, IP),
            jP = function(PP, JP, RP, AP) {
              var fP = JP.find((function(PP) {
                return PP && PP.index === RP
              }));
              if (fP) {
                if ("horizontal" === PP) return {
                  x: fP.coordinate,
                  y: AP.y
                };
                if ("vertical" === PP) return {
                  x: AP.x,
                  y: fP.coordinate
                };
                if ("centric" === PP) {
                  var sP = fP.coordinate,
                    SP = AP.radius;
                  return DR(DR(DR({}, AP), (0, mJ.h)(AP.cx, AP.cy, SP, sP)), {}, {
                    angle: sP,
                    radius: SP
                  })
                }
                var GP = fP.coordinate,
                  lP = AP.angle;
                return DR(DR(DR({}, AP), (0, mJ.h)(AP.cx, AP.cy, GP, lP)), {}, {
                  angle: lP,
                  radius: GP
                })
              }
              return iR
            }(RP, SP, wP, fP);
          return {
            activeTooltipIndex: wP,
            activeLabel: IP,
            activePayload: gP,
            activeCoordinate: jP
          }
        }
        return null
      },
      oR = function(PP, JP) {
        var RP = JP.axes,
          AP = JP.graphicalItems,
          fP = JP.axisType,
          SP = JP.axisIdKey,
          GP = JP.stackGroups,
          lP = JP.dataStartIndex,
          IP = JP.dataEndIndex,
          gP = PP.layout,
          jP = PP.children,
          vP = PP.stackOffset,
          yP = (0, iP.fb)(gP, fP);
        return RP.reduce((function(JP, RP) {
          var zP, pP = void 0 !== RP.type.defaultProps ? DR(DR({}, RP.type.defaultProps), RP.props) : RP.props,
            xP = pP.type,
            LP = pP.dataKey,
            HP = pP.allowDataOverflow,
            ZP = pP.allowDuplicatedCategory,
            nP = pP.scale,
            DP = pP.ticks,
            TP = pP.includeHidden,
            hP = pP[SP];
          if (JP[hP]) return JP;
          var aP, YP, mP, OP = mR(PP.data, {
              graphicalItems: AP.filter((function(PP) {
                var JP;
                return (SP in PP.props ? PP.props[SP] : null === (JP = PP.type.defaultProps) || void 0 === JP ? void 0 : JP[SP]) === hP
              })),
              dataStartIndex: lP,
              dataEndIndex: IP
            }),
            rP = OP.length;
          (function(PP, JP, RP) {
            if ("number" === RP && !0 === JP && Array.isArray(PP)) {
              var AP = null === PP || void 0 === PP ? void 0 : PP[0],
                fP = null === PP || void 0 === PP ? void 0 : PP[1];
              if (AP && fP && (0, WP.A)(AP) && (0, WP.A)(fP)) return !0
            }
            return !1
          })(pP.domain, HP, xP) && (aP = (0, iP.mb)(pP.domain, null, HP), !yP || "number" !== xP && "auto" === nP || (mP = (0, iP.M)(OP, LP, "category")));
          var XP = OR(xP);
          if (!aP || 0 === aP.length) {
            var oP, NP = null !== (oP = pP.domain) && void 0 !== oP ? oP : XP;
            if (LP) {
              if (aP = (0, iP.M)(OP, LP, xP), "category" === xP && yP) {
                var cP = (0, WP.o)(aP);
                ZP && cP ? (YP = aP, aP = wP()(0, rP)) : ZP || (aP = (0, iP.gb)(NP, aP, RP).reduce((function(PP, JP) {
                  return PP.indexOf(JP) >= 0 ? PP : [].concat(LR(PP), [JP])
                }), []))
              } else if ("category" === xP) aP = ZP ? aP.filter((function(PP) {
                return "" !== PP && !sP()(PP)
              })) : (0, iP.gb)(NP, aP, RP).reduce((function(PP, JP) {
                return PP.indexOf(JP) >= 0 || "" === JP || sP()(JP) ? PP : [].concat(LR(PP), [JP])
              }), []);
              else if ("number" === xP) {
                var FP = (0, iP.jb)(OP, AP.filter((function(PP) {
                  var JP, RP, AP = SP in PP.props ? PP.props[SP] : null === (JP = PP.type.defaultProps) || void 0 === JP ? void 0 : JP[SP],
                    fP = "hide" in PP.props ? PP.props.hide : null === (RP = PP.type.defaultProps) || void 0 === RP ? void 0 : RP.hide;
                  return AP === hP && (TP || !fP)
                })), LP, fP, gP);
                FP && (aP = FP)
              }!yP || "number" !== xP && "auto" === nP || (mP = (0, iP.M)(OP, LP, "category"))
            } else aP = yP ? wP()(0, rP) : GP && GP[hP] && GP[hP].hasStack && "number" === xP ? "expand" === vP ? [0, 1] : (0, iP.T)(GP[hP].stackGroups, lP, IP) : (0, iP.P)(OP, AP.filter((function(PP) {
              var JP = SP in PP.props ? PP.props[SP] : PP.type.defaultProps[SP],
                RP = "hide" in PP.props ? PP.props.hide : PP.type.defaultProps.hide;
              return JP === hP && (TP || !RP)
            })), xP, gP, !0);
            if ("number" === xP) aP = WJ(jP, aP, hP, fP, DP), NP && (aP = (0, iP.mb)(NP, aP, HP));
            else if ("category" === xP && NP) {
              var kP = NP;
              aP.every((function(PP) {
                return kP.indexOf(PP) >= 0
              })) && (aP = kP)
            }
          }
          return DR(DR({}, JP), {}, TR({}, hP, DR(DR({}, pP), {}, {
            axisType: fP,
            domain: aP,
            categoricalDomain: mP,
            duplicateDomain: YP,
            originalDomain: null !== (zP = pP.domain) && void 0 !== zP ? zP : XP,
            isCategorical: yP,
            layout: gP
          })))
        }), {})
      },
      NR = function(PP, JP) {
        var RP = JP.axisType,
          AP = void 0 === RP ? "xAxis" : RP,
          fP = JP.AxisComp,
          sP = JP.graphicalItems,
          SP = JP.stackGroups,
          GP = JP.dataStartIndex,
          lP = JP.dataEndIndex,
          IP = PP.children,
          jP = "".concat(AP, "Id"),
          vP = (0, hP.f)(IP, fP),
          yP = {};
        return vP && vP.length ? yP = oR(PP, {
          axes: vP,
          graphicalItems: sP,
          axisType: AP,
          axisIdKey: jP,
          stackGroups: SP,
          dataStartIndex: GP,
          dataEndIndex: lP
        }) : sP && sP.length && (yP = function(PP, JP) {
          var RP = JP.graphicalItems,
            AP = JP.Axis,
            fP = JP.axisType,
            sP = JP.axisIdKey,
            SP = JP.stackGroups,
            GP = JP.dataStartIndex,
            lP = JP.dataEndIndex,
            IP = PP.layout,
            jP = PP.children,
            vP = mR(PP.data, {
              graphicalItems: RP,
              dataStartIndex: GP,
              dataEndIndex: lP
            }),
            yP = vP.length,
            zP = (0, iP.fb)(IP, fP),
            pP = -1;
          return RP.reduce((function(PP, JP) {
            var xP, LP = (void 0 !== JP.type.defaultProps ? DR(DR({}, JP.type.defaultProps), JP.props) : JP.props)[sP],
              HP = OR("number");
            return PP[LP] ? PP : (pP++, zP ? xP = wP()(0, yP) : SP && SP[LP] && SP[LP].hasStack ? (xP = (0, iP.T)(SP[LP].stackGroups, GP, lP), xP = WJ(jP, xP, LP, fP)) : (xP = (0, iP.mb)(HP, (0, iP.P)(vP, RP.filter((function(PP) {
              var JP, RP, AP = sP in PP.props ? PP.props[sP] : null === (JP = PP.type.defaultProps) || void 0 === JP ? void 0 : JP[sP],
                fP = "hide" in PP.props ? PP.props.hide : null === (RP = PP.type.defaultProps) || void 0 === RP ? void 0 : RP.hide;
              return AP === LP && !fP
            })), "number", IP), AP.defaultProps.allowDataOverflow), xP = WJ(jP, xP, LP, fP)), DR(DR({}, PP), {}, TR({}, LP, DR(DR({
              axisType: fP
            }, AP.defaultProps), {}, {
              hide: !0,
              orientation: gP()(aR, "".concat(fP, ".").concat(pP % 2), null),
              domain: xP,
              originalDomain: HP,
              isCategorical: zP,
              layout: IP
            }))))
          }), {})
        }(PP, {
          Axis: fP,
          graphicalItems: sP,
          axisType: AP,
          axisIdKey: jP,
          stackGroups: SP,
          dataStartIndex: GP,
          dataEndIndex: lP
        })), yP
      },
      cR = function(PP) {
        var JP = PP.children,
          RP = PP.defaultShowTooltip,
          AP = (0, hP.g)(JP, UP),
          fP = 0,
          sP = 0;
        return PP.data && 0 !== PP.data.length && (sP = PP.data.length - 1), AP && AP.props && (AP.props.startIndex >= 0 && (fP = AP.props.startIndex), AP.props.endIndex >= 0 && (sP = AP.props.endIndex)), {
          chartX: 0,
          chartY: 0,
          dataStartIndex: fP,
          dataEndIndex: sP,
          activeTooltipIndex: -1,
          isTooltipActive: Boolean(RP)
        }
      },
      FR = function(PP) {
        return "horizontal" === PP ? {
          numericAxisName: "yAxis",
          cateAxisName: "xAxis"
        } : "vertical" === PP ? {
          numericAxisName: "xAxis",
          cateAxisName: "yAxis"
        } : "centric" === PP ? {
          numericAxisName: "radiusAxis",
          cateAxisName: "angleAxis"
        } : {
          numericAxisName: "angleAxis",
          cateAxisName: "radiusAxis"
        }
      },
      kR = function(PP, JP) {
        return "xAxis" === JP ? PP[JP].width : "yAxis" === JP ? PP[JP].height : void 0
      },
      qR = function(PP) {
        var JP = PP.chartName,
          RP = PP.GraphicalChild,
          fP = PP.defaultTooltipEventType,
          SP = void 0 === fP ? "axis" : fP,
          lP = PP.validateTooltipEventTypes,
          wP = void 0 === lP ? ["axis"] : lP,
          IP = PP.axisComponents,
          jP = PP.legendContent,
          yP = PP.formatAxisMap,
          aP = PP.defaultProps,
          YP = function(PP, JP) {
            var RP = JP.graphicalItems,
              AP = JP.stackGroups,
              fP = JP.offset,
              SP = JP.updateId,
              GP = JP.dataStartIndex,
              lP = JP.dataEndIndex,
              wP = PP.barSize,
              gP = PP.layout,
              jP = PP.barGap,
              vP = PP.barCategoryGap,
              yP = PP.maxBarSize,
              zP = FR(gP),
              pP = zP.numericAxisName,
              LP = zP.cateAxisName,
              HP = function(PP) {
                return !(!PP || !PP.length) && PP.some((function(PP) {
                  var JP = (0, hP.j)(PP && PP.type);
                  return JP && JP.indexOf("Bar") >= 0
                }))
              }(RP),
              ZP = [];
            return RP.forEach((function(RP, zP) {
              var nP = mR(PP.data, {
                  graphicalItems: [RP],
                  dataStartIndex: GP,
                  dataEndIndex: lP
                }),
                DP = void 0 !== RP.type.defaultProps ? DR(DR({}, RP.type.defaultProps), RP.props) : RP.props,
                TP = DP.dataKey,
                aP = DP.maxBarSize,
                YP = DP["".concat(pP, "Id")],
                WP = DP["".concat(LP, "Id")],
                mP = IP.reduce((function(PP, RP) {
                  var AP = JP["".concat(RP.axisType, "Map")],
                    fP = DP["".concat(RP.axisType, "Id")];
                  AP && AP[fP] || "zAxis" === RP.axisType || (0, xP.e)(!1);
                  var sP = AP[fP];
                  return DR(DR({}, PP), {}, TR(TR({}, RP.axisType, sP), "".concat(RP.axisType, "Ticks"), (0, iP.$)(sP)))
                }), {}),
                OP = mP[LP],
                rP = mP["".concat(LP, "Ticks")],
                XP = AP && AP[YP] && AP[YP].hasStack && (0, iP.Y)(RP, AP[YP].stackGroups),
                oP = (0, hP.j)(RP.type).indexOf("Bar") >= 0,
                NP = (0, iP.q)(OP, rP),
                cP = [],
                FP = HP && (0, iP.x)({
                  barSize: wP,
                  stackGroups: AP,
                  totalSize: kR(mP, LP)
                });
              if (oP) {
                var kP, qP, eP = sP()(aP) ? yP : aP,
                  dP = null !== (kP = null !== (qP = (0, iP.q)(OP, rP, !0)) && void 0 !== qP ? qP : eP) && void 0 !== kP ? kP : 0;
                cP = (0, iP.u)({
                  barGap: jP,
                  barCategoryGap: vP,
                  bandSize: dP !== NP ? dP : NP,
                  sizeList: FP[WP],
                  maxBarSize: eP
                }), dP !== NP && (cP = cP.map((function(PP) {
                  return DR(DR({}, PP), {}, {
                    position: DR(DR({}, PP.position), {}, {
                      offset: PP.position.offset - dP / 2
                    })
                  })
                })))
              }
              var KP = RP && RP.type && RP.type.getComposedData;
              KP && ZP.push({
                props: DR(DR({}, KP(DR(DR({}, mP), {}, {
                  displayedData: nP,
                  props: PP,
                  dataKey: TP,
                  item: RP,
                  bandSize: NP,
                  barPosition: cP,
                  offset: fP,
                  stackedData: XP,
                  layout: gP,
                  dataStartIndex: GP,
                  dataEndIndex: lP
                }))), {}, TR(TR(TR({
                  key: RP.key || "item-".concat(zP)
                }, pP, mP[pP]), LP, mP[LP]), "animationId", SP)),
                childIndex: (0, hP.s)(RP, PP.children),
                item: RP
              })
            })), ZP
          },
          mP = function(PP, AP) {
            var fP = PP.props,
              sP = PP.dataStartIndex,
              SP = PP.dataEndIndex,
              GP = PP.updateId;
            if (!(0, hP.x)({
                props: fP
              })) return null;
            var lP = fP.children,
              wP = fP.layout,
              jP = fP.stackOffset,
              zP = fP.data,
              pP = fP.reverseStackOrder,
              xP = FR(wP),
              LP = xP.numericAxisName,
              HP = xP.cateAxisName,
              ZP = (0, hP.f)(lP, RP),
              DP = (0, iP.X)(zP, ZP, "".concat(LP, "Id"), "".concat(HP, "Id"), jP, pP),
              TP = IP.reduce((function(PP, JP) {
                var RP = "".concat(JP.axisType, "Map");
                return DR(DR({}, PP), {}, TR({}, RP, NR(fP, DR(DR({}, JP), {}, {
                  graphicalItems: ZP,
                  stackGroups: JP.axisType === LP && DP,
                  dataStartIndex: sP,
                  dataEndIndex: SP
                }))))
              }), {}),
              aP = function(PP, JP) {
                var RP = PP.props,
                  AP = PP.graphicalItems,
                  fP = PP.xAxisMap,
                  sP = void 0 === fP ? {} : fP,
                  SP = PP.yAxisMap,
                  GP = void 0 === SP ? {} : SP,
                  lP = RP.width,
                  wP = RP.height,
                  IP = RP.children,
                  jP = RP.margin || {},
                  vP = (0, hP.g)(IP, UP),
                  yP = (0, hP.g)(IP, nP.c),
                  zP = Object.keys(GP).reduce((function(PP, JP) {
                    var RP = GP[JP],
                      AP = RP.orientation;
                    return RP.mirror || RP.hide ? PP : DR(DR({}, PP), {}, TR({}, AP, PP[AP] + RP.width))
                  }), {
                    left: jP.left || 0,
                    right: jP.right || 0
                  }),
                  pP = Object.keys(sP).reduce((function(PP, JP) {
                    var RP = sP[JP],
                      AP = RP.orientation;
                    return RP.mirror || RP.hide ? PP : DR(DR({}, PP), {}, TR({}, AP, gP()(PP, "".concat(AP)) + RP.height))
                  }), {
                    top: jP.top || 0,
                    bottom: jP.bottom || 0
                  }),
                  xP = DR(DR({}, pP), zP),
                  LP = xP.bottom;
                vP && (xP.bottom += vP.props.height || UP.defaultProps.height), yP && JP && (xP = (0, iP.d)(xP, AP, RP, JP));
                var HP = lP - xP.left - xP.right,
                  ZP = wP - xP.top - xP.bottom;
                return DR(DR({
                  brushBottom: LP
                }, xP), {}, {
                  width: Math.max(HP, 0),
                  height: Math.max(ZP, 0)
                })
              }(DR(DR({}, TP), {}, {
                props: fP,
                graphicalItems: ZP
              }), null === AP || void 0 === AP ? void 0 : AP.legendBBox);
            Object.keys(TP).forEach((function(PP) {
              TP[PP] = yP(fP, TP[PP], aP, PP.replace("Map", ""), JP)
            }));
            var mP = function(PP) {
                var JP = (0, WP.i)(PP),
                  RP = (0, iP.$)(JP, !1, !0);
                return {
                  tooltipTicks: RP,
                  orderedTooltipTicks: vP()(RP, (function(PP) {
                    return PP.coordinate
                  })),
                  tooltipAxis: JP,
                  tooltipAxisBandSize: (0, iP.q)(JP, RP)
                }
              }(TP["".concat(HP, "Map")]),
              OP = YP(fP, DR(DR({}, TP), {}, {
                dataStartIndex: sP,
                dataEndIndex: SP,
                updateId: GP,
                graphicalItems: ZP,
                stackGroups: DP,
                offset: aP
              }));
            return DR(DR({
              formattedGraphicalItems: OP,
              graphicalItems: ZP,
              offset: aP,
              stackGroups: DP
            }, mP), TP)
          },
          OP = function(PP) {
            function RP(PP) {
              var fP, SP, lP;
              return function(PP, JP) {
                if (!(PP instanceof JP)) throw new TypeError("Cannot call a class as a function")
              }(this, RP), TR(lP = yR(this, RP, [PP]), "eventEmitterSymbol", Symbol("rechartsEventEmitter")), TR(lP, "accessibilityManager", new eJ), TR(lP, "handleLegendBBoxUpdate", (function(PP) {
                if (PP) {
                  var JP = lP.state,
                    RP = JP.dataStartIndex,
                    AP = JP.dataEndIndex,
                    fP = JP.updateId;
                  lP.setState(DR({
                    legendBBox: PP
                  }, mP({
                    props: lP.props,
                    dataStartIndex: RP,
                    dataEndIndex: AP,
                    updateId: fP
                  }, DR(DR({}, lP.state), {}, {
                    legendBBox: PP
                  }))))
                }
              })), TR(lP, "handleReceiveSyncEvent", (function(PP, JP, RP) {
                if (lP.props.syncId === PP) {
                  if (RP === lP.eventEmitterSymbol && "function" !== typeof lP.props.syncMethod) return;
                  lP.applySyncEvent(JP)
                }
              })), TR(lP, "handleBrushChange", (function(PP) {
                var JP = PP.startIndex,
                  RP = PP.endIndex;
                if (JP !== lP.state.dataStartIndex || RP !== lP.state.dataEndIndex) {
                  var AP = lP.state.updateId;
                  lP.setState((function() {
                    return DR({
                      dataStartIndex: JP,
                      dataEndIndex: RP
                    }, mP({
                      props: lP.props,
                      dataStartIndex: JP,
                      dataEndIndex: RP,
                      updateId: AP
                    }, lP.state))
                  })), lP.triggerSyncEvent({
                    dataStartIndex: JP,
                    dataEndIndex: RP
                  })
                }
              })), TR(lP, "handleMouseEnter", (function(PP) {
                var JP = lP.getMouseInfo(PP);
                if (JP) {
                  var RP = DR(DR({}, JP), {}, {
                    isTooltipActive: !0
                  });
                  lP.setState(RP), lP.triggerSyncEvent(RP);
                  var AP = lP.props.onMouseEnter;
                  GP()(AP) && AP(RP, PP)
                }
              })), TR(lP, "triggeredAfterMouseMove", (function(PP) {
                var JP = lP.getMouseInfo(PP),
                  RP = JP ? DR(DR({}, JP), {}, {
                    isTooltipActive: !0
                  }) : {
                    isTooltipActive: !1
                  };
                lP.setState(RP), lP.triggerSyncEvent(RP);
                var AP = lP.props.onMouseMove;
                GP()(AP) && AP(RP, PP)
              })), TR(lP, "handleItemMouseEnter", (function(PP) {
                lP.setState((function() {
                  return {
                    isTooltipActive: !0,
                    activeItem: PP,
                    activePayload: PP.tooltipPayload,
                    activeCoordinate: PP.tooltipPosition || {
                      x: PP.cx,
                      y: PP.cy
                    }
                  }
                }))
              })), TR(lP, "handleItemMouseLeave", (function() {
                lP.setState((function() {
                  return {
                    isTooltipActive: !1
                  }
                }))
              })), TR(lP, "handleMouseMove", (function(PP) {
                PP.persist(), lP.throttleTriggeredAfterMouseMove(PP)
              })), TR(lP, "handleMouseLeave", (function(PP) {
                lP.throttleTriggeredAfterMouseMove.cancel();
                var JP = {
                  isTooltipActive: !1
                };
                lP.setState(JP), lP.triggerSyncEvent(JP);
                var RP = lP.props.onMouseLeave;
                GP()(RP) && RP(JP, PP)
              })), TR(lP, "handleOuterEvent", (function(PP) {
                var JP, RP = (0, hP.k)(PP),
                  AP = gP()(lP.props, "".concat(RP));
                RP && GP()(AP) && AP(null !== (JP = /.*touch.*/i.test(RP) ? lP.getMouseInfo(PP.changedTouches[0]) : lP.getMouseInfo(PP)) && void 0 !== JP ? JP : {}, PP)
              })), TR(lP, "handleClick", (function(PP) {
                var JP = lP.getMouseInfo(PP);
                if (JP) {
                  var RP = DR(DR({}, JP), {}, {
                    isTooltipActive: !0
                  });
                  lP.setState(RP), lP.triggerSyncEvent(RP);
                  var AP = lP.props.onClick;
                  GP()(AP) && AP(RP, PP)
                }
              })), TR(lP, "handleMouseDown", (function(PP) {
                var JP = lP.props.onMouseDown;
                GP()(JP) && JP(lP.getMouseInfo(PP), PP)
              })), TR(lP, "handleMouseUp", (function(PP) {
                var JP = lP.props.onMouseUp;
                GP()(JP) && JP(lP.getMouseInfo(PP), PP)
              })), TR(lP, "handleTouchMove", (function(PP) {
                null != PP.changedTouches && PP.changedTouches.length > 0 && lP.throttleTriggeredAfterMouseMove(PP.changedTouches[0])
              })), TR(lP, "handleTouchStart", (function(PP) {
                null != PP.changedTouches && PP.changedTouches.length > 0 && lP.handleMouseDown(PP.changedTouches[0])
              })), TR(lP, "handleTouchEnd", (function(PP) {
                null != PP.changedTouches && PP.changedTouches.length > 0 && lP.handleMouseUp(PP.changedTouches[0])
              })), TR(lP, "handleDoubleClick", (function(PP) {
                var JP = lP.props.onDoubleClick;
                GP()(JP) && JP(lP.getMouseInfo(PP), PP)
              })), TR(lP, "handleContextMenu", (function(PP) {
                var JP = lP.props.onContextMenu;
                GP()(JP) && JP(lP.getMouseInfo(PP), PP)
              })), TR(lP, "triggerSyncEvent", (function(PP) {
                void 0 !== lP.props.syncId && XJ.emit(oJ, lP.props.syncId, PP, lP.eventEmitterSymbol)
              })), TR(lP, "applySyncEvent", (function(PP) {
                var JP = lP.props,
                  RP = JP.layout,
                  AP = JP.syncMethod,
                  fP = lP.state.updateId,
                  sP = PP.dataStartIndex,
                  SP = PP.dataEndIndex;
                if (void 0 !== PP.dataStartIndex || void 0 !== PP.dataEndIndex) lP.setState(DR({
                  dataStartIndex: sP,
                  dataEndIndex: SP
                }, mP({
                  props: lP.props,
                  dataStartIndex: sP,
                  dataEndIndex: SP,
                  updateId: fP
                }, lP.state)));
                else if (void 0 !== PP.activeTooltipIndex) {
                  var GP = PP.chartX,
                    wP = PP.chartY,
                    IP = PP.activeTooltipIndex,
                    gP = lP.state,
                    jP = gP.offset,
                    vP = gP.tooltipTicks;
                  if (!jP) return;
                  if ("function" === typeof AP) IP = AP(vP, PP);
                  else if ("value" === AP) {
                    IP = -1;
                    for (var yP = 0; yP < vP.length; yP++)
                      if (vP[yP].value === PP.activeLabel) {
                        IP = yP;
                        break
                      }
                  }
                  var zP = DR(DR({}, jP), {}, {
                      x: jP.left,
                      y: jP.top
                    }),
                    pP = Math.min(GP, zP.x + zP.width),
                    xP = Math.min(wP, zP.y + zP.height),
                    LP = vP[IP] && vP[IP].value,
                    HP = rR(lP.state, lP.props.data, IP),
                    ZP = vP[IP] ? {
                      x: "horizontal" === RP ? vP[IP].coordinate : pP,
                      y: "horizontal" === RP ? xP : vP[IP].coordinate
                    } : iR;
                  lP.setState(DR(DR({}, PP), {}, {
                    activeLabel: LP,
                    activeCoordinate: ZP,
                    activePayload: HP,
                    activeTooltipIndex: IP
                  }))
                } else lP.setState(PP)
              })), TR(lP, "renderCursor", (function(PP) {
                var RP, fP = lP.state,
                  sP = fP.isTooltipActive,
                  SP = fP.activeCoordinate,
                  GP = fP.activePayload,
                  wP = fP.offset,
                  IP = fP.activeTooltipIndex,
                  gP = fP.tooltipAxisBandSize,
                  jP = lP.getTooltipEventType(),
                  vP = null !== (RP = PP.props.active) && void 0 !== RP ? RP : sP,
                  yP = lP.props.layout,
                  zP = PP.key || "_recharts-cursor";
                return AP.createElement(sR, {
                  key: zP,
                  activeCoordinate: SP,
                  activePayload: GP,
                  activeTooltipIndex: IP,
                  chartName: JP,
                  element: PP,
                  isActive: vP,
                  layout: yP,
                  offset: wP,
                  tooltipAxisBandSize: gP,
                  tooltipEventType: jP
                })
              })), TR(lP, "renderPolarAxis", (function(PP, JP, RP) {
                var fP = gP()(PP, "type.axisType"),
                  sP = gP()(lP.state, "".concat(fP, "Map")),
                  SP = PP.type.defaultProps,
                  GP = void 0 !== SP ? DR(DR({}, SP), PP.props) : PP.props,
                  wP = sP && sP[GP["".concat(fP, "Id")]];
                return (0, AP.cloneElement)(PP, DR(DR({}, wP), {}, {
                  className: (0, pP.d)(fP, wP.className),
                  key: PP.key || "".concat(JP, "-").concat(RP),
                  ticks: (0, iP.$)(wP, !0)
                }))
              })), TR(lP, "renderPolarGrid", (function(PP) {
                var JP = PP.props,
                  RP = JP.radialLines,
                  fP = JP.polarAngles,
                  sP = JP.polarRadius,
                  SP = lP.state,
                  GP = SP.radiusAxisMap,
                  wP = SP.angleAxisMap,
                  IP = (0, WP.i)(GP),
                  gP = (0, WP.i)(wP),
                  jP = gP.cx,
                  vP = gP.cy,
                  yP = gP.innerRadius,
                  zP = gP.outerRadius;
                return (0, AP.cloneElement)(PP, {
                  polarAngles: Array.isArray(fP) ? fP : (0, iP.$)(gP, !0).map((function(PP) {
                    return PP.coordinate
                  })),
                  polarRadius: Array.isArray(sP) ? sP : (0, iP.$)(IP, !0).map((function(PP) {
                    return PP.coordinate
                  })),
                  cx: jP,
                  cy: vP,
                  innerRadius: yP,
                  outerRadius: zP,
                  key: PP.key || "polar-grid",
                  radialLines: RP
                })
              })), TR(lP, "renderLegend", (function() {
                var PP = lP.state.formattedGraphicalItems,
                  JP = lP.props,
                  RP = JP.children,
                  fP = JP.width,
                  sP = JP.height,
                  SP = lP.props.margin || {},
                  GP = fP - (SP.left || 0) - (SP.right || 0),
                  wP = (0, bP.d)({
                    children: RP,
                    formattedGraphicalItems: PP,
                    legendWidth: GP,
                    legendContent: jP
                  });
                if (!wP) return null;
                var IP = wP.item,
                  gP = jR(wP, GR);
                return (0, AP.cloneElement)(IP, DR(DR({}, gP), {}, {
                  chartWidth: fP,
                  chartHeight: sP,
                  margin: SP,
                  onBBoxUpdate: lP.handleLegendBBoxUpdate
                }))
              })), TR(lP, "renderTooltip", (function() {
                var PP, JP = lP.props,
                  RP = JP.children,
                  fP = JP.accessibilityLayer,
                  sP = (0, hP.g)(RP, ZP.c);
                if (!sP) return null;
                var SP = lP.state,
                  GP = SP.isTooltipActive,
                  wP = SP.activeCoordinate,
                  IP = SP.activePayload,
                  gP = SP.activeLabel,
                  jP = SP.offset,
                  vP = null !== (PP = sP.props.active) && void 0 !== PP ? PP : GP;
                return (0, AP.cloneElement)(sP, {
                  viewBox: DR(DR({}, jP), {}, {
                    x: jP.left,
                    y: jP.top
                  }),
                  active: vP,
                  label: gP,
                  payload: vP ? IP : [],
                  coordinate: wP,
                  accessibilityLayer: fP
                })
              })), TR(lP, "renderBrush", (function(PP) {
                var JP = lP.props,
                  RP = JP.margin,
                  fP = JP.data,
                  sP = lP.state,
                  SP = sP.offset,
                  GP = sP.dataStartIndex,
                  wP = sP.dataEndIndex,
                  IP = sP.updateId;
                return (0, AP.cloneElement)(PP, {
                  key: PP.key || "_recharts-brush",
                  onChange: (0, iP.n)(lP.handleBrushChange, PP.props.onChange),
                  data: fP,
                  x: (0, WP.A)(PP.props.x) ? PP.props.x : SP.left,
                  y: (0, WP.A)(PP.props.y) ? PP.props.y : SP.top + SP.height + SP.brushBottom - (RP.bottom || 0),
                  width: (0, WP.A)(PP.props.width) ? PP.props.width : SP.width,
                  startIndex: GP,
                  endIndex: wP,
                  updateId: "brush-".concat(IP)
                })
              })), TR(lP, "renderReferenceElement", (function(PP, JP, RP) {
                if (!PP) return null;
                var fP = lP.clipPathId,
                  sP = lP.state,
                  SP = sP.xAxisMap,
                  GP = sP.yAxisMap,
                  wP = sP.offset,
                  IP = PP.type.defaultProps || {},
                  gP = PP.props,
                  jP = gP.xAxisId,
                  vP = void 0 === jP ? IP.xAxisId : jP,
                  yP = gP.yAxisId,
                  zP = void 0 === yP ? IP.yAxisId : yP;
                return (0, AP.cloneElement)(PP, {
                  key: PP.key || "".concat(JP, "-").concat(RP),
                  xAxis: SP[vP],
                  yAxis: GP[zP],
                  viewBox: {
                    x: wP.left,
                    y: wP.top,
                    width: wP.width,
                    height: wP.height
                  },
                  clipPathId: fP
                })
              })), TR(lP, "renderActivePoints", (function(PP) {
                var JP = PP.item,
                  AP = PP.activePoint,
                  fP = PP.basePoint,
                  sP = PP.childIndex,
                  SP = PP.isRange,
                  GP = [],
                  lP = JP.props.key,
                  wP = void 0 !== JP.item.type.defaultProps ? DR(DR({}, JP.item.type.defaultProps), JP.item.props) : JP.item.props,
                  IP = wP.activeDot,
                  gP = DR(DR({
                    index: sP,
                    dataKey: wP.dataKey,
                    cx: AP.x,
                    cy: AP.y,
                    r: 4,
                    fill: (0, iP.W)(JP.item),
                    strokeWidth: 2,
                    stroke: "#fff",
                    payload: AP.payload,
                    value: AP.value
                  }, (0, hP.b)(IP, !1)), (0, NJ.g)(IP));
                return GP.push(RP.renderActiveDot(IP, gP, "".concat(lP, "-activePoint-").concat(sP))), fP ? GP.push(RP.renderActiveDot(IP, DR(DR({}, gP), {}, {
                  cx: fP.x,
                  cy: fP.y
                }), "".concat(lP, "-basePoint-").concat(sP))) : SP && GP.push(null), GP
              })), TR(lP, "renderGraphicChild", (function(PP, JP, RP) {
                var fP = lP.filterFormatItem(PP, JP, RP);
                if (!fP) return null;
                var SP = lP.getTooltipEventType(),
                  GP = lP.state,
                  wP = GP.isTooltipActive,
                  IP = GP.tooltipAxis,
                  gP = GP.activeTooltipIndex,
                  jP = GP.activeLabel,
                  vP = lP.props.children,
                  yP = (0, hP.g)(vP, ZP.c),
                  zP = fP.props,
                  pP = zP.points,
                  xP = zP.isRange,
                  LP = zP.baseLine,
                  HP = void 0 !== fP.item.type.defaultProps ? DR(DR({}, fP.item.type.defaultProps), fP.item.props) : fP.item.props,
                  nP = HP.activeDot,
                  DP = HP.hide,
                  TP = HP.activeBar,
                  aP = HP.activeShape,
                  YP = Boolean(!DP && wP && yP && (nP || TP || aP)),
                  mP = {};
                "axis" !== SP && yP && "click" === yP.props.trigger ? mP = {
                  onClick: (0, iP.n)(lP.handleItemMouseEnter, PP.props.onClick)
                } : "axis" !== SP && (mP = {
                  onMouseLeave: (0, iP.n)(lP.handleItemMouseLeave, PP.props.onMouseLeave),
                  onMouseEnter: (0, iP.n)(lP.handleItemMouseEnter, PP.props.onMouseEnter)
                });
                var OP = (0, AP.cloneElement)(PP, DR(DR({}, fP.props), mP));
                if (YP) {
                  if (!(gP >= 0)) {
                    var rP, XP = (null !== (rP = lP.getItemByXY(lP.state.activeCoordinate)) && void 0 !== rP ? rP : {
                        graphicalItem: OP
                      }).graphicalItem,
                      oP = XP.item,
                      NP = void 0 === oP ? PP : oP,
                      cP = XP.childIndex,
                      FP = DR(DR(DR({}, fP.props), mP), {}, {
                        activeIndex: cP
                      });
                    return [(0, AP.cloneElement)(NP, FP), null, null]
                  }
                  var kP, qP;
                  if (IP.dataKey && !IP.allowDuplicatedCategory) {
                    var eP = "function" === typeof IP.dataKey ? function(PP) {
                      return "function" === typeof IP.dataKey ? IP.dataKey(PP.payload) : null
                    } : "payload.".concat(IP.dataKey.toString());
                    kP = (0, WP.g)(pP, eP, jP), qP = xP && LP && (0, WP.g)(LP, eP, jP)
                  } else kP = null === pP || void 0 === pP ? void 0 : pP[gP], qP = xP && LP && LP[gP];
                  if (aP || TP) {
                    var dP = void 0 !== PP.props.activeIndex ? PP.props.activeIndex : gP;
                    return [(0, AP.cloneElement)(PP, DR(DR(DR({}, fP.props), mP), {}, {
                      activeIndex: dP
                    })), null, null]
                  }
                  if (!sP()(kP)) return [OP].concat(LR(lP.renderActivePoints({
                    item: fP,
                    activePoint: kP,
                    basePoint: qP,
                    childIndex: gP,
                    isRange: xP
                  })))
                }
                return xP ? [OP, null, null] : [OP, null]
              })), TR(lP, "renderCustomized", (function(PP, JP, RP) {
                return (0, AP.cloneElement)(PP, DR(DR({
                  key: "recharts-customized-".concat(RP)
                }, lP.props), lP.state))
              })), TR(lP, "renderMap", {
                CartesianGrid: {
                  handler: WR,
                  once: !0
                },
                ReferenceArea: {
                  handler: lP.renderReferenceElement
                },
                ReferenceLine: {
                  handler: WR
                },
                ReferenceDot: {
                  handler: lP.renderReferenceElement
                },
                XAxis: {
                  handler: WR
                },
                YAxis: {
                  handler: WR
                },
                Brush: {
                  handler: lP.renderBrush,
                  once: !0
                },
                Bar: {
                  handler: lP.renderGraphicChild
                },
                Line: {
                  handler: lP.renderGraphicChild
                },
                Area: {
                  handler: lP.renderGraphicChild
                },
                Radar: {
                  handler: lP.renderGraphicChild
                },
                RadialBar: {
                  handler: lP.renderGraphicChild
                },
                Scatter: {
                  handler: lP.renderGraphicChild
                },
                Pie: {
                  handler: lP.renderGraphicChild
                },
                Funnel: {
                  handler: lP.renderGraphicChild
                },
                Tooltip: {
                  handler: lP.renderCursor,
                  once: !0
                },
                PolarGrid: {
                  handler: lP.renderPolarGrid,
                  once: !0
                },
                PolarAngleAxis: {
                  handler: lP.renderPolarAxis
                },
                PolarRadiusAxis: {
                  handler: lP.renderPolarAxis
                },
                Customized: {
                  handler: lP.renderCustomized
                }
              }), lP.clipPathId = "".concat(null !== (fP = PP.id) && void 0 !== fP ? fP : (0, WP.I)("recharts"), "-clip"), lP.throttleTriggeredAfterMouseMove = zP()(lP.triggeredAfterMouseMove, null !== (SP = PP.throttleDelay) && void 0 !== SP ? SP : 1e3 / 60), lP.state = {}, lP
            }
            return function(PP, JP) {
              if ("function" !== typeof JP && null !== JP) throw new TypeError("Super expression must either be null or a function");
              PP.prototype = Object.create(JP && JP.prototype, {
                constructor: {
                  value: PP,
                  writable: !0,
                  configurable: !0
                }
              }), Object.defineProperty(PP, "prototype", {
                writable: !1
              }), JP && xR(PP, JP)
            }(RP, PP), fP = RP, lP = [{
              key: "componentDidMount",
              value: function() {
                var PP, JP;
                this.addListener(), this.accessibilityManager.setDetails({
                  container: this.container,
                  offset: {
                    left: null !== (PP = this.props.margin.left) && void 0 !== PP ? PP : 0,
                    top: null !== (JP = this.props.margin.top) && void 0 !== JP ? JP : 0
                  },
                  coordinateList: this.state.tooltipTicks,
                  mouseHandlerCallback: this.triggeredAfterMouseMove,
                  layout: this.props.layout
                }), this.displayDefaultTooltip()
              }
            }, {
              key: "displayDefaultTooltip",
              value: function() {
                var PP = this.props,
                  JP = PP.children,
                  RP = PP.data,
                  AP = PP.height,
                  fP = PP.layout,
                  sP = (0, hP.g)(JP, ZP.c);
                if (sP) {
                  var SP = sP.props.defaultIndex;
                  if (!("number" !== typeof SP || SP < 0 || SP > this.state.tooltipTicks.length - 1)) {
                    var GP = this.state.tooltipTicks[SP] && this.state.tooltipTicks[SP].value,
                      lP = rR(this.state, RP, SP, GP),
                      wP = this.state.tooltipTicks[SP].coordinate,
                      IP = (this.state.offset.top + AP) / 2,
                      gP = "horizontal" === fP ? {
                        x: wP,
                        y: IP
                      } : {
                        y: wP,
                        x: IP
                      },
                      jP = this.state.formattedGraphicalItems.find((function(PP) {
                        return "Scatter" === PP.item.type.name
                      }));
                    jP && (gP = DR(DR({}, gP), jP.props.points[SP].tooltipPosition), lP = jP.props.points[SP].tooltipPayload);
                    var vP = {
                      activeTooltipIndex: SP,
                      isTooltipActive: !0,
                      activeLabel: GP,
                      activePayload: lP,
                      activeCoordinate: gP
                    };
                    this.setState(vP), this.renderCursor(sP), this.accessibilityManager.setIndex(SP)
                  }
                }
              }
            }, {
              key: "getSnapshotBeforeUpdate",
              value: function(PP, JP) {
                return this.props.accessibilityLayer ? (this.state.tooltipTicks !== JP.tooltipTicks && this.accessibilityManager.setDetails({
                  coordinateList: this.state.tooltipTicks
                }), this.props.layout !== PP.layout && this.accessibilityManager.setDetails({
                  layout: this.props.layout
                }), this.props.margin !== PP.margin && this.accessibilityManager.setDetails({
                  offset: {
                    left: null !== (RP = this.props.margin.left) && void 0 !== RP ? RP : 0,
                    top: null !== (AP = this.props.margin.top) && void 0 !== AP ? AP : 0
                  }
                }), null) : null;
                var RP, AP
              }
            }, {
              key: "componentDidUpdate",
              value: function(PP) {
                (0, hP.p)([(0, hP.g)(PP.children, ZP.c)], [(0, hP.g)(this.props.children, ZP.c)]) || this.displayDefaultTooltip()
              }
            }, {
              key: "componentWillUnmount",
              value: function() {
                this.removeListener(), this.throttleTriggeredAfterMouseMove.cancel()
              }
            }, {
              key: "getTooltipEventType",
              value: function() {
                var PP = (0, hP.g)(this.props.children, ZP.c);
                if (PP && "boolean" === typeof PP.props.shared) {
                  var JP = PP.props.shared ? "axis" : "item";
                  return wP.indexOf(JP) >= 0 ? JP : SP
                }
                return SP
              }
            }, {
              key: "getMouseInfo",
              value: function(PP) {
                if (!this.container) return null;
                var JP = this.container,
                  RP = JP.getBoundingClientRect(),
                  AP = (0, tP.b)(RP),
                  fP = {
                    chartX: Math.round(PP.pageX - AP.left),
                    chartY: Math.round(PP.pageY - AP.top)
                  },
                  sP = RP.width / JP.offsetWidth || 1,
                  SP = this.inRange(fP.chartX, fP.chartY, sP);
                if (!SP) return null;
                var GP = this.state,
                  lP = GP.xAxisMap,
                  wP = GP.yAxisMap,
                  IP = this.getTooltipEventType(),
                  gP = XR(this.state, this.props.data, this.props.layout, SP);
                if ("axis" !== IP && lP && wP) {
                  var jP = (0, WP.i)(lP).scale,
                    vP = (0, WP.i)(wP).scale,
                    yP = jP && jP.invert ? jP.invert(fP.chartX) : null,
                    zP = vP && vP.invert ? vP.invert(fP.chartY) : null;
                  return DR(DR({}, fP), {}, {
                    xValue: yP,
                    yValue: zP
                  }, gP)
                }
                return gP ? DR(DR({}, fP), gP) : null
              }
            }, {
              key: "inRange",
              value: function(PP, JP) {
                var RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
                  AP = this.props.layout,
                  fP = PP / RP,
                  sP = JP / RP;
                if ("horizontal" === AP || "vertical" === AP) {
                  var SP = this.state.offset;
                  return fP >= SP.left && fP <= SP.left + SP.width && sP >= SP.top && sP <= SP.top + SP.height ? {
                    x: fP,
                    y: sP
                  } : null
                }
                var GP = this.state,
                  lP = GP.angleAxisMap,
                  wP = GP.radiusAxisMap;
                if (lP && wP) {
                  var IP = (0, WP.i)(lP);
                  return (0, mJ.f)({
                    x: fP,
                    y: sP
                  }, IP)
                }
                return null
              }
            }, {
              key: "parseEventsOfWrapper",
              value: function() {
                var PP = this.props.children,
                  JP = this.getTooltipEventType(),
                  RP = (0, hP.g)(PP, ZP.c),
                  AP = {};
                return RP && "axis" === JP && (AP = "click" === RP.props.trigger ? {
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
                }), DR(DR({}, (0, NJ.g)(this.props, this.handleOuterEvent)), AP)
              }
            }, {
              key: "addListener",
              value: function() {
                XJ.on(oJ, this.handleReceiveSyncEvent)
              }
            }, {
              key: "removeListener",
              value: function() {
                XJ.removeListener(oJ, this.handleReceiveSyncEvent)
              }
            }, {
              key: "filterFormatItem",
              value: function(PP, JP, RP) {
                for (var AP = this.state.formattedGraphicalItems, fP = 0, sP = AP.length; fP < sP; fP++) {
                  var SP = AP[fP];
                  if (SP.item === PP || SP.props.key === PP.key || JP === (0, hP.j)(SP.item.type) && RP === SP.childIndex) return SP
                }
                return null
              }
            }, {
              key: "renderClipPath",
              value: function() {
                var PP = this.clipPathId,
                  JP = this.state.offset,
                  RP = JP.left,
                  fP = JP.top,
                  sP = JP.height,
                  SP = JP.width;
                return AP.createElement("defs", null, AP.createElement("clipPath", {
                  id: PP
                }, AP.createElement("rect", {
                  x: RP,
                  y: fP,
                  height: sP,
                  width: SP
                })))
              }
            }, {
              key: "getXScales",
              value: function() {
                var PP = this.state.xAxisMap;
                return PP ? Object.entries(PP).reduce((function(PP, JP) {
                  var RP = gR(JP, 2),
                    AP = RP[0],
                    fP = RP[1];
                  return DR(DR({}, PP), {}, TR({}, AP, fP.scale))
                }), {}) : null
              }
            }, {
              key: "getYScales",
              value: function() {
                var PP = this.state.yAxisMap;
                return PP ? Object.entries(PP).reduce((function(PP, JP) {
                  var RP = gR(JP, 2),
                    AP = RP[0],
                    fP = RP[1];
                  return DR(DR({}, PP), {}, TR({}, AP, fP.scale))
                }), {}) : null
              }
            }, {
              key: "getXScaleByAxisId",
              value: function(PP) {
                var JP;
                return null === (JP = this.state.xAxisMap) || void 0 === JP || null === (JP = JP[PP]) || void 0 === JP ? void 0 : JP.scale
              }
            }, {
              key: "getYScaleByAxisId",
              value: function(PP) {
                var JP;
                return null === (JP = this.state.yAxisMap) || void 0 === JP || null === (JP = JP[PP]) || void 0 === JP ? void 0 : JP.scale
              }
            }, {
              key: "getItemByXY",
              value: function(PP) {
                var JP = this.state,
                  RP = JP.formattedGraphicalItems,
                  AP = JP.activeItem;
                if (RP && RP.length)
                  for (var fP = 0, sP = RP.length; fP < sP; fP++) {
                    var SP = RP[fP],
                      GP = SP.props,
                      lP = SP.item,
                      wP = void 0 !== lP.type.defaultProps ? DR(DR({}, lP.type.defaultProps), lP.props) : lP.props,
                      IP = (0, hP.j)(lP.type);
                    if ("Bar" === IP) {
                      var gP = (GP.data || []).find((function(JP) {
                        return (0, TP.f)(PP, JP)
                      }));
                      if (gP) return {
                        graphicalItem: SP,
                        payload: gP
                      }
                    } else if ("RadialBar" === IP) {
                      var jP = (GP.data || []).find((function(JP) {
                        return (0, mJ.f)(PP, JP)
                      }));
                      if (jP) return {
                        graphicalItem: SP,
                        payload: jP
                      }
                    } else if ((0, dJ.k)(SP, AP) || (0, dJ.o)(SP, AP) || (0, dJ.q)(SP, AP)) {
                      var vP = (0, dJ.h)({
                          graphicalItem: SP,
                          activeTooltipItem: AP,
                          itemData: wP.data
                        }),
                        yP = void 0 === wP.activeIndex ? vP : wP.activeIndex;
                      return {
                        graphicalItem: DR(DR({}, SP), {}, {
                          childIndex: yP
                        }),
                        payload: (0, dJ.q)(SP, AP) ? wP.data[vP] : SP.props.data[vP]
                      }
                    }
                  }
                return null
              }
            }, {
              key: "render",
              value: function() {
                var PP = this;
                if (!(0, hP.x)(this)) return null;
                var JP, RP, fP = this.props,
                  sP = fP.children,
                  SP = fP.className,
                  GP = fP.width,
                  lP = fP.height,
                  wP = fP.style,
                  IP = fP.compact,
                  gP = fP.title,
                  jP = fP.desc,
                  vP = jR(fP, lR),
                  yP = (0, hP.b)(vP, !1);
                if (IP) return AP.createElement(SR.b, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, AP.createElement(LP.b, IR({}, yP, {
                  width: GP,
                  height: lP,
                  title: gP,
                  desc: jP
                }), this.renderClipPath(), (0, hP.v)(sP, this.renderMap)));
                this.props.accessibilityLayer && (yP.tabIndex = null !== (JP = this.props.tabIndex) && void 0 !== JP ? JP : 0, yP.role = null !== (RP = this.props.role) && void 0 !== RP ? RP : "application", yP.onKeyDown = function(JP) {
                  PP.accessibilityManager.keyboardEvent(JP)
                }, yP.onFocus = function() {
                  PP.accessibilityManager.focus()
                });
                var zP = this.parseEventsOfWrapper();
                return AP.createElement(SR.b, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, AP.createElement("div", IR({
                  className: (0, pP.d)("recharts-wrapper", SP),
                  style: DR({
                    position: "relative",
                    cursor: "default",
                    width: GP,
                    height: lP
                  }, wP)
                }, zP, {
                  ref: function(JP) {
                    PP.container = JP
                  }
                }), AP.createElement(LP.b, IR({}, yP, {
                  width: GP,
                  height: lP,
                  title: gP,
                  desc: jP,
                  style: YR
                }), this.renderClipPath(), (0, hP.v)(sP, this.renderMap)), this.renderLegend(), this.renderTooltip()))
              }
            }], lP && vR(fP.prototype, lP), IP && vR(fP, IP), Object.defineProperty(fP, "prototype", {
              writable: !1
            }), fP;
            var fP, lP, IP
          }(AP.Component);
        TR(OP, "displayName", JP), TR(OP, "defaultProps", DR({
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
        }, aP)), TR(OP, "getDerivedStateFromProps", (function(PP, JP) {
          var RP = PP.dataKey,
            AP = PP.data,
            fP = PP.children,
            SP = PP.width,
            GP = PP.height,
            lP = PP.layout,
            wP = PP.stackOffset,
            IP = PP.margin,
            gP = JP.dataStartIndex,
            jP = JP.dataEndIndex;
          if (void 0 === JP.updateId) {
            var vP = cR(PP);
            return DR(DR(DR({}, vP), {}, {
              updateId: 0
            }, mP(DR(DR({
              props: PP
            }, vP), {}, {
              updateId: 0
            }), JP)), {}, {
              prevDataKey: RP,
              prevData: AP,
              prevWidth: SP,
              prevHeight: GP,
              prevLayout: lP,
              prevStackOffset: wP,
              prevMargin: IP,
              prevChildren: fP
            })
          }
          if (RP !== JP.prevDataKey || AP !== JP.prevData || SP !== JP.prevWidth || GP !== JP.prevHeight || lP !== JP.prevLayout || wP !== JP.prevStackOffset || !(0, OJ.b)(IP, JP.prevMargin)) {
            var yP = cR(PP),
              zP = {
                chartX: JP.chartX,
                chartY: JP.chartY,
                isTooltipActive: JP.isTooltipActive
              },
              pP = DR(DR({}, XR(JP, AP, lP)), {}, {
                updateId: JP.updateId + 1
              }),
              xP = DR(DR(DR({}, yP), zP), pP);
            return DR(DR(DR({}, xP), mP(DR({
              props: PP
            }, xP), JP)), {}, {
              prevDataKey: RP,
              prevData: AP,
              prevWidth: SP,
              prevHeight: GP,
              prevLayout: lP,
              prevStackOffset: wP,
              prevMargin: IP,
              prevChildren: fP
            })
          }
          if (!(0, hP.p)(fP, JP.prevChildren)) {
            var LP, HP, ZP, nP, DP = (0, hP.g)(fP, UP),
              TP = DP && null !== (LP = null === (HP = DP.props) || void 0 === HP ? void 0 : HP.startIndex) && void 0 !== LP ? LP : gP,
              aP = DP && null !== (ZP = null === (nP = DP.props) || void 0 === nP ? void 0 : nP.endIndex) && void 0 !== ZP ? ZP : jP,
              YP = TP !== gP || aP !== jP,
              iP = !sP()(AP) && !YP ? JP.updateId : JP.updateId + 1;
            return DR(DR({
              updateId: iP
            }, mP(DR(DR({
              props: PP
            }, JP), {}, {
              updateId: iP,
              dataStartIndex: TP,
              dataEndIndex: aP
            }), JP)), {}, {
              prevChildren: fP,
              dataStartIndex: TP,
              dataEndIndex: aP
            })
          }
          return null
        })), TR(OP, "renderActiveDot", (function(PP, JP, RP) {
          var fP;
          return fP = (0, AP.isValidElement)(PP) ? (0, AP.cloneElement)(PP, JP) : GP()(PP) ? PP(JP) : AP.createElement(DP.b, JP), AP.createElement(HP.d, {
            className: "recharts-active-dot",
            key: RP
          }, fP)
        }));
        var rP = (0, AP.forwardRef)((function(PP, JP) {
          return AP.createElement(OP, IR({}, PP, {
            ref: JP
          }))
        }));
        return rP.displayName = OP.displayName, rP
      }
  },
  8365: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP
    });
    var AP = function(PP) {
      return null
    };
    AP.displayName = "Cell"
  },
  8314: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => mP
    });
    var AP = RP(71),
      fP = RP(7484),
      sP = RP.n(fP),
      SP = RP(7331),
      GP = RP.n(SP),
      lP = RP(7181),
      wP = RP.n(lP),
      IP = RP(7159),
      gP = RP(8215),
      jP = RP(7494),
      vP = RP(7247),
      yP = RP(8316);

    function zP(PP) {
      return zP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, zP(PP)
    }
    var pP = ["offset"];

    function xP(PP) {
      return function(PP) {
        if (Array.isArray(PP)) return LP(PP)
      }(PP) || function(PP) {
        if ("undefined" !== typeof Symbol && null != PP[Symbol.iterator] || null != PP["@@iterator"]) return Array.from(PP)
      }(PP) || function(PP, JP) {
        if (!PP) return;
        if ("string" === typeof PP) return LP(PP, JP);
        var RP = Object.prototype.toString.call(PP).slice(8, -1);
        "Object" === RP && PP.constructor && (RP = PP.constructor.name);
        if ("Map" === RP || "Set" === RP) return Array.from(PP);
        if ("Arguments" === RP || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(RP)) return LP(PP, JP)
      }(PP) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function LP(PP, JP) {
      (null == JP || JP > PP.length) && (JP = PP.length);
      for (var RP = 0, AP = new Array(JP); RP < JP; RP++) AP[RP] = PP[RP];
      return AP
    }

    function HP(PP, JP) {
      if (null == PP) return {};
      var RP, AP, fP = function(PP, JP) {
        if (null == PP) return {};
        var RP = {};
        for (var AP in PP)
          if (Object.prototype.hasOwnProperty.call(PP, AP)) {
            if (JP.indexOf(AP) >= 0) continue;
            RP[AP] = PP[AP]
          } return RP
      }(PP, JP);
      if (Object.getOwnPropertySymbols) {
        var sP = Object.getOwnPropertySymbols(PP);
        for (AP = 0; AP < sP.length; AP++) RP = sP[AP], JP.indexOf(RP) >= 0 || Object.prototype.propertyIsEnumerable.call(PP, RP) && (fP[RP] = PP[RP])
      }
      return fP
    }

    function ZP(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function nP(PP) {
      for (var JP = 1; JP < arguments.length; JP++) {
        var RP = null != arguments[JP] ? arguments[JP] : {};
        JP % 2 ? ZP(Object(RP), !0).forEach((function(JP) {
          DP(PP, JP, RP[JP])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : ZP(Object(RP)).forEach((function(JP) {
          Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
        }))
      }
      return PP
    }

    function DP(PP, JP, RP) {
      return (JP = function(PP) {
        var JP = function(PP, JP) {
          if ("object" != zP(PP) || !PP) return PP;
          var RP = PP[Symbol.toPrimitive];
          if (void 0 !== RP) {
            var AP = RP.call(PP, JP || "default");
            if ("object" != zP(AP)) return AP;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JP ? String : Number)(PP)
        }(PP, "string");
        return "symbol" == zP(JP) ? JP : JP + ""
      }(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }

    function TP() {
      return TP = Object.assign ? Object.assign.bind() : function(PP) {
        for (var JP = 1; JP < arguments.length; JP++) {
          var RP = arguments[JP];
          for (var AP in RP) Object.prototype.hasOwnProperty.call(RP, AP) && (PP[AP] = RP[AP])
        }
        return PP
      }, TP.apply(this, arguments)
    }
    var hP = function(PP) {
        var JP = PP.value,
          RP = PP.formatter,
          AP = sP()(PP.children) ? JP : PP.children;
        return GP()(RP) ? RP(AP) : AP
      },
      aP = function(PP, JP, RP) {
        var fP, SP, GP = PP.position,
          lP = PP.viewBox,
          wP = PP.offset,
          gP = PP.className,
          jP = lP,
          zP = jP.cx,
          pP = jP.cy,
          xP = jP.innerRadius,
          LP = jP.outerRadius,
          HP = jP.startAngle,
          ZP = jP.endAngle,
          nP = jP.clockWise,
          DP = (xP + LP) / 2,
          hP = function(PP, JP) {
            return (0, vP.F)(JP - PP) * Math.min(Math.abs(JP - PP), 360)
          }(HP, ZP),
          aP = hP >= 0 ? 1 : -1;
        "insideStart" === GP ? (fP = HP + aP * wP, SP = nP) : "insideEnd" === GP ? (fP = ZP - aP * wP, SP = !nP) : "end" === GP && (fP = ZP + aP * wP, SP = nP), SP = hP <= 0 ? SP : !SP;
        var YP = (0, yP.h)(zP, pP, DP, fP),
          iP = (0, yP.h)(zP, pP, DP, fP + 359 * (SP ? 1 : -1)),
          WP = "M".concat(YP.x, ",").concat(YP.y, "\n    A").concat(DP, ",").concat(DP, ",0,1,").concat(SP ? 0 : 1, ",\n    ").concat(iP.x, ",").concat(iP.y),
          mP = sP()(PP.id) ? (0, vP.I)("recharts-radial-line-") : PP.id;
        return AP.createElement("text", TP({}, RP, {
          dominantBaseline: "central",
          className: (0, IP.d)("recharts-radial-bar-label", gP)
        }), AP.createElement("defs", null, AP.createElement("path", {
          id: mP,
          d: WP
        })), AP.createElement("textPath", {
          xlinkHref: "#".concat(mP)
        }, JP))
      },
      YP = function(PP) {
        var JP = PP.viewBox,
          RP = PP.offset,
          AP = PP.position,
          fP = JP,
          sP = fP.cx,
          SP = fP.cy,
          GP = fP.innerRadius,
          lP = fP.outerRadius,
          wP = (fP.startAngle + fP.endAngle) / 2;
        if ("outside" === AP) {
          var IP = (0, yP.h)(sP, SP, lP + RP, wP),
            gP = IP.x;
          return {
            x: gP,
            y: IP.y,
            textAnchor: gP >= sP ? "start" : "end",
            verticalAnchor: "middle"
          }
        }
        if ("center" === AP) return {
          x: sP,
          y: SP,
          textAnchor: "middle",
          verticalAnchor: "middle"
        };
        if ("centerTop" === AP) return {
          x: sP,
          y: SP,
          textAnchor: "middle",
          verticalAnchor: "start"
        };
        if ("centerBottom" === AP) return {
          x: sP,
          y: SP,
          textAnchor: "middle",
          verticalAnchor: "end"
        };
        var jP = (GP + lP) / 2,
          vP = (0, yP.h)(sP, SP, jP, wP);
        return {
          x: vP.x,
          y: vP.y,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }
      },
      iP = function(PP) {
        var JP = PP.viewBox,
          RP = PP.parentViewBox,
          AP = PP.offset,
          fP = PP.position,
          sP = JP,
          SP = sP.x,
          GP = sP.y,
          lP = sP.width,
          IP = sP.height,
          gP = IP >= 0 ? 1 : -1,
          jP = gP * AP,
          yP = gP > 0 ? "end" : "start",
          zP = gP > 0 ? "start" : "end",
          pP = lP >= 0 ? 1 : -1,
          xP = pP * AP,
          LP = pP > 0 ? "end" : "start",
          HP = pP > 0 ? "start" : "end";
        if ("top" === fP) return nP(nP({}, {
          x: SP + lP / 2,
          y: GP - gP * AP,
          textAnchor: "middle",
          verticalAnchor: yP
        }), RP ? {
          height: Math.max(GP - RP.y, 0),
          width: lP
        } : {});
        if ("bottom" === fP) return nP(nP({}, {
          x: SP + lP / 2,
          y: GP + IP + jP,
          textAnchor: "middle",
          verticalAnchor: zP
        }), RP ? {
          height: Math.max(RP.y + RP.height - (GP + IP), 0),
          width: lP
        } : {});
        if ("left" === fP) {
          var ZP = {
            x: SP - xP,
            y: GP + IP / 2,
            textAnchor: LP,
            verticalAnchor: "middle"
          };
          return nP(nP({}, ZP), RP ? {
            width: Math.max(ZP.x - RP.x, 0),
            height: IP
          } : {})
        }
        if ("right" === fP) {
          var DP = {
            x: SP + lP + xP,
            y: GP + IP / 2,
            textAnchor: HP,
            verticalAnchor: "middle"
          };
          return nP(nP({}, DP), RP ? {
            width: Math.max(RP.x + RP.width - DP.x, 0),
            height: IP
          } : {})
        }
        var TP = RP ? {
          width: lP,
          height: IP
        } : {};
        return "insideLeft" === fP ? nP({
          x: SP + xP,
          y: GP + IP / 2,
          textAnchor: HP,
          verticalAnchor: "middle"
        }, TP) : "insideRight" === fP ? nP({
          x: SP + lP - xP,
          y: GP + IP / 2,
          textAnchor: LP,
          verticalAnchor: "middle"
        }, TP) : "insideTop" === fP ? nP({
          x: SP + lP / 2,
          y: GP + jP,
          textAnchor: "middle",
          verticalAnchor: zP
        }, TP) : "insideBottom" === fP ? nP({
          x: SP + lP / 2,
          y: GP + IP - jP,
          textAnchor: "middle",
          verticalAnchor: yP
        }, TP) : "insideTopLeft" === fP ? nP({
          x: SP + xP,
          y: GP + jP,
          textAnchor: HP,
          verticalAnchor: zP
        }, TP) : "insideTopRight" === fP ? nP({
          x: SP + lP - xP,
          y: GP + jP,
          textAnchor: LP,
          verticalAnchor: zP
        }, TP) : "insideBottomLeft" === fP ? nP({
          x: SP + xP,
          y: GP + IP - jP,
          textAnchor: HP,
          verticalAnchor: yP
        }, TP) : "insideBottomRight" === fP ? nP({
          x: SP + lP - xP,
          y: GP + IP - jP,
          textAnchor: LP,
          verticalAnchor: yP
        }, TP) : wP()(fP) && ((0, vP.A)(fP.x) || (0, vP.E)(fP.x)) && ((0, vP.A)(fP.y) || (0, vP.E)(fP.y)) ? nP({
          x: SP + (0, vP.n)(fP.x, lP),
          y: GP + (0, vP.n)(fP.y, IP),
          textAnchor: "end",
          verticalAnchor: "end"
        }, TP) : nP({
          x: SP + lP / 2,
          y: GP + IP / 2,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }, TP)
      },
      WP = function(PP) {
        return "cx" in PP && (0, vP.A)(PP.cx)
      };

    function mP(PP) {
      var JP, RP = PP.offset,
        fP = nP({
          offset: void 0 === RP ? 5 : RP
        }, HP(PP, pP)),
        SP = fP.viewBox,
        lP = fP.position,
        wP = fP.value,
        vP = fP.children,
        yP = fP.content,
        zP = fP.className,
        xP = void 0 === zP ? "" : zP,
        LP = fP.textBreakAll;
      if (!SP || sP()(wP) && sP()(vP) && !(0, AP.isValidElement)(yP) && !GP()(yP)) return null;
      if ((0, AP.isValidElement)(yP)) return (0, AP.cloneElement)(yP, fP);
      if (GP()(yP)) {
        if (JP = (0, AP.createElement)(yP, fP), (0, AP.isValidElement)(JP)) return JP
      } else JP = hP(fP);
      var ZP = WP(SP),
        DP = (0, jP.b)(fP, !0);
      if (ZP && ("insideStart" === lP || "insideEnd" === lP || "end" === lP)) return aP(fP, JP, DP);
      var mP = ZP ? YP(fP) : iP(fP);
      return AP.createElement(gP.e, TP({
        className: (0, IP.d)("recharts-label", xP)
      }, DP, mP, {
        breakAll: LP
      }), JP)
    }
    mP.displayName = "Label";
    var OP = function(PP) {
      var JP = PP.cx,
        RP = PP.cy,
        AP = PP.angle,
        fP = PP.startAngle,
        sP = PP.endAngle,
        SP = PP.r,
        GP = PP.radius,
        lP = PP.innerRadius,
        wP = PP.outerRadius,
        IP = PP.x,
        gP = PP.y,
        jP = PP.top,
        yP = PP.left,
        zP = PP.width,
        pP = PP.height,
        xP = PP.clockWise,
        LP = PP.labelViewBox;
      if (LP) return LP;
      if ((0, vP.A)(zP) && (0, vP.A)(pP)) {
        if ((0, vP.A)(IP) && (0, vP.A)(gP)) return {
          x: IP,
          y: gP,
          width: zP,
          height: pP
        };
        if ((0, vP.A)(jP) && (0, vP.A)(yP)) return {
          x: jP,
          y: yP,
          width: zP,
          height: pP
        }
      }
      return (0, vP.A)(IP) && (0, vP.A)(gP) ? {
        x: IP,
        y: gP,
        width: 0,
        height: 0
      } : (0, vP.A)(JP) && (0, vP.A)(RP) ? {
        cx: JP,
        cy: RP,
        startAngle: fP || AP || 0,
        endAngle: sP || AP || 0,
        innerRadius: lP || 0,
        outerRadius: wP || GP || SP || 0,
        clockWise: xP
      } : PP.viewBox ? PP.viewBox : {}
    };
    mP.parseViewBox = OP, mP.renderCallByParent = function(PP, JP) {
      var RP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!PP || !PP.children && RP && !PP.label) return null;
      var fP = PP.children,
        sP = OP(PP),
        SP = (0, jP.f)(fP, mP).map((function(PP, RP) {
          return (0, AP.cloneElement)(PP, {
            viewBox: JP || sP,
            key: "label-".concat(RP)
          })
        }));
      if (!RP) return SP;
      var lP = function(PP, JP) {
        return PP ? !0 === PP ? AP.createElement(mP, {
          key: "label-implicit",
          viewBox: JP
        }) : (0, vP.w)(PP) ? AP.createElement(mP, {
          key: "label-implicit",
          viewBox: JP,
          value: PP
        }) : (0, AP.isValidElement)(PP) ? PP.type === mP ? (0, AP.cloneElement)(PP, {
          key: "label-implicit",
          viewBox: JP
        }) : AP.createElement(mP, {
          key: "label-implicit",
          content: PP,
          viewBox: JP
        }) : GP()(PP) ? AP.createElement(mP, {
          key: "label-implicit",
          content: PP,
          viewBox: JP
        }) : wP()(PP) ? AP.createElement(mP, TP({
          viewBox: JP
        }, PP, {
          key: "label-implicit"
        })) : null : null
      }(PP.label, JP || sP);
      return [lP].concat(xP(SP))
    }
  },
  8372: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => iP
    });
    var AP = RP(71),
      fP = RP(7484),
      sP = RP.n(fP),
      SP = RP(7181),
      GP = RP.n(SP),
      lP = RP(7331),
      wP = RP.n(lP),
      IP = RP(8378),
      gP = RP.n(IP),
      jP = RP(8314),
      vP = RP(8051),
      yP = RP(7494),
      zP = RP(8219);

    function pP(PP) {
      return pP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, pP(PP)
    }
    var xP = ["valueAccessor"],
      LP = ["data", "dataKey", "clockWise", "id", "textBreakAll"];

    function HP(PP) {
      return function(PP) {
        if (Array.isArray(PP)) return ZP(PP)
      }(PP) || function(PP) {
        if ("undefined" !== typeof Symbol && null != PP[Symbol.iterator] || null != PP["@@iterator"]) return Array.from(PP)
      }(PP) || function(PP, JP) {
        if (!PP) return;
        if ("string" === typeof PP) return ZP(PP, JP);
        var RP = Object.prototype.toString.call(PP).slice(8, -1);
        "Object" === RP && PP.constructor && (RP = PP.constructor.name);
        if ("Map" === RP || "Set" === RP) return Array.from(PP);
        if ("Arguments" === RP || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(RP)) return ZP(PP, JP)
      }(PP) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ZP(PP, JP) {
      (null == JP || JP > PP.length) && (JP = PP.length);
      for (var RP = 0, AP = new Array(JP); RP < JP; RP++) AP[RP] = PP[RP];
      return AP
    }

    function nP() {
      return nP = Object.assign ? Object.assign.bind() : function(PP) {
        for (var JP = 1; JP < arguments.length; JP++) {
          var RP = arguments[JP];
          for (var AP in RP) Object.prototype.hasOwnProperty.call(RP, AP) && (PP[AP] = RP[AP])
        }
        return PP
      }, nP.apply(this, arguments)
    }

    function DP(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function TP(PP) {
      for (var JP = 1; JP < arguments.length; JP++) {
        var RP = null != arguments[JP] ? arguments[JP] : {};
        JP % 2 ? DP(Object(RP), !0).forEach((function(JP) {
          hP(PP, JP, RP[JP])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : DP(Object(RP)).forEach((function(JP) {
          Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
        }))
      }
      return PP
    }

    function hP(PP, JP, RP) {
      return (JP = function(PP) {
        var JP = function(PP, JP) {
          if ("object" != pP(PP) || !PP) return PP;
          var RP = PP[Symbol.toPrimitive];
          if (void 0 !== RP) {
            var AP = RP.call(PP, JP || "default");
            if ("object" != pP(AP)) return AP;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JP ? String : Number)(PP)
        }(PP, "string");
        return "symbol" == pP(JP) ? JP : JP + ""
      }(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }

    function aP(PP, JP) {
      if (null == PP) return {};
      var RP, AP, fP = function(PP, JP) {
        if (null == PP) return {};
        var RP = {};
        for (var AP in PP)
          if (Object.prototype.hasOwnProperty.call(PP, AP)) {
            if (JP.indexOf(AP) >= 0) continue;
            RP[AP] = PP[AP]
          } return RP
      }(PP, JP);
      if (Object.getOwnPropertySymbols) {
        var sP = Object.getOwnPropertySymbols(PP);
        for (AP = 0; AP < sP.length; AP++) RP = sP[AP], JP.indexOf(RP) >= 0 || Object.prototype.propertyIsEnumerable.call(PP, RP) && (fP[RP] = PP[RP])
      }
      return fP
    }
    var YP = function(PP) {
      return Array.isArray(PP.value) ? gP()(PP.value) : PP.value
    };

    function iP(PP) {
      var JP = PP.valueAccessor,
        RP = void 0 === JP ? YP : JP,
        fP = aP(PP, xP),
        SP = fP.data,
        GP = fP.dataKey,
        lP = fP.clockWise,
        wP = fP.id,
        IP = fP.textBreakAll,
        gP = aP(fP, LP);
      return SP && SP.length ? AP.createElement(vP.d, {
        className: "recharts-label-list"
      }, SP.map((function(PP, JP) {
        var fP = sP()(GP) ? RP(PP, JP) : (0, zP.db)(PP && PP.payload, GP),
          SP = sP()(wP) ? {} : {
            id: "".concat(wP, "-").concat(JP)
          };
        return AP.createElement(jP.d, nP({}, (0, yP.b)(PP, !0), gP, SP, {
          parentViewBox: PP.parentViewBox,
          value: fP,
          textBreakAll: IP,
          viewBox: jP.d.parseViewBox(sP()(lP) ? PP : TP(TP({}, PP), {}, {
            clockWise: lP
          })),
          key: "label-".concat(JP),
          index: JP
        }))
      }))) : null
    }
    iP.displayName = "LabelList", iP.renderCallByParent = function(PP, JP) {
      var RP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!PP || !PP.children && RP && !PP.label) return null;
      var fP = PP.children,
        sP = (0, yP.f)(fP, iP).map((function(PP, RP) {
          return (0, AP.cloneElement)(PP, {
            data: JP,
            key: "labelList-".concat(RP)
          })
        }));
      return RP ? [function(PP, JP) {
        return PP ? !0 === PP ? AP.createElement(iP, {
          key: "labelList-implicit",
          data: JP
        }) : AP.isValidElement(PP) || wP()(PP) ? AP.createElement(iP, {
          key: "labelList-implicit",
          data: JP,
          content: PP
        }) : GP()(PP) ? AP.createElement(iP, nP({
          data: JP
        }, PP, {
          key: "labelList-implicit"
        })) : null : null
      }(PP.label, JP)].concat(HP(sP)) : sP
    }
  },
  8130: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => qP
    });
    var AP = RP(71),
      fP = RP(7331),
      sP = RP.n(fP),
      SP = RP(7159),
      GP = RP(7490),
      lP = RP(8048),
      wP = RP(8138),
      IP = RP(7513);

    function gP(PP) {
      return gP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, gP(PP)
    }

    function jP() {
      return jP = Object.assign ? Object.assign.bind() : function(PP) {
        for (var JP = 1; JP < arguments.length; JP++) {
          var RP = arguments[JP];
          for (var AP in RP) Object.prototype.hasOwnProperty.call(RP, AP) && (PP[AP] = RP[AP])
        }
        return PP
      }, jP.apply(this, arguments)
    }

    function vP(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function yP(PP, JP) {
      for (var RP = 0; RP < JP.length; RP++) {
        var AP = JP[RP];
        AP.enumerable = AP.enumerable || !1, AP.configurable = !0, "value" in AP && (AP.writable = !0), Object.defineProperty(PP, ZP(AP.key), AP)
      }
    }

    function zP(PP, JP, RP) {
      return JP = xP(JP),
        function(PP, JP) {
          if (JP && ("object" === gP(JP) || "function" === typeof JP)) return JP;
          if (void 0 !== JP) throw new TypeError("Derived constructors may only return object or undefined");
          return function(PP) {
            if (void 0 === PP) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return PP
          }(PP)
        }(PP, pP() ? Reflect.construct(JP, RP || [], xP(PP).constructor) : JP.apply(PP, RP))
    }

    function pP() {
      try {
        var PP = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (PP) {}
      return (pP = function() {
        return !!PP
      })()
    }

    function xP(PP) {
      return xP = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(PP) {
        return PP.__proto__ || Object.getPrototypeOf(PP)
      }, xP(PP)
    }

    function LP(PP, JP) {
      return LP = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(PP, JP) {
        return PP.__proto__ = JP, PP
      }, LP(PP, JP)
    }

    function HP(PP, JP, RP) {
      return (JP = ZP(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }

    function ZP(PP) {
      var JP = function(PP, JP) {
        if ("object" != gP(PP) || !PP) return PP;
        var RP = PP[Symbol.toPrimitive];
        if (void 0 !== RP) {
          var AP = RP.call(PP, JP || "default");
          if ("object" != gP(AP)) return AP;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JP ? String : Number)(PP)
      }(PP, "string");
      return "symbol" == gP(JP) ? JP : JP + ""
    }
    var nP = 32,
      DP = function(PP) {
        function JP() {
          return function(PP, JP) {
            if (!(PP instanceof JP)) throw new TypeError("Cannot call a class as a function")
          }(this, JP), zP(this, JP, arguments)
        }
        return function(PP, JP) {
          if ("function" !== typeof JP && null !== JP) throw new TypeError("Super expression must either be null or a function");
          PP.prototype = Object.create(JP && JP.prototype, {
            constructor: {
              value: PP,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(PP, "prototype", {
            writable: !1
          }), JP && LP(PP, JP)
        }(JP, PP), RP = JP, fP = [{
          key: "renderIcon",
          value: function(PP) {
            var JP = this.props.inactiveColor,
              RP = 16,
              fP = nP / 6,
              sP = nP / 3,
              SP = PP.inactive ? JP : PP.color;
            if ("plainline" === PP.type) return AP.createElement("line", {
              strokeWidth: 4,
              fill: "none",
              stroke: SP,
              strokeDasharray: PP.payload.strokeDasharray,
              x1: 0,
              y1: RP,
              x2: nP,
              y2: RP,
              className: "recharts-legend-icon"
            });
            if ("line" === PP.type) return AP.createElement("path", {
              strokeWidth: 4,
              fill: "none",
              stroke: SP,
              d: "M0,".concat(RP, "h").concat(sP, "\n            A").concat(fP, ",").concat(fP, ",0,1,1,").concat(2 * sP, ",").concat(RP, "\n            H").concat(nP, "M").concat(2 * sP, ",").concat(RP, "\n            A").concat(fP, ",").concat(fP, ",0,1,1,").concat(sP, ",").concat(RP),
              className: "recharts-legend-icon"
            });
            if ("rect" === PP.type) return AP.createElement("path", {
              stroke: "none",
              fill: SP,
              d: "M0,".concat(4, "h").concat(nP, "v").concat(24, "h").concat(-32, "z"),
              className: "recharts-legend-icon"
            });
            if (AP.isValidElement(PP.legendIcon)) {
              var GP = function(PP) {
                for (var JP = 1; JP < arguments.length; JP++) {
                  var RP = null != arguments[JP] ? arguments[JP] : {};
                  JP % 2 ? vP(Object(RP), !0).forEach((function(JP) {
                    HP(PP, JP, RP[JP])
                  })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : vP(Object(RP)).forEach((function(JP) {
                    Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
                  }))
                }
                return PP
              }({}, PP);
              return delete GP.legendIcon, AP.cloneElement(PP.legendIcon, GP)
            }
            return AP.createElement(wP.c, {
              fill: SP,
              cx: RP,
              cy: RP,
              size: nP,
              sizeType: "diameter",
              type: PP.type
            })
          }
        }, {
          key: "renderItems",
          value: function() {
            var PP = this,
              JP = this.props,
              RP = JP.payload,
              fP = JP.iconSize,
              wP = JP.layout,
              gP = JP.formatter,
              vP = JP.inactiveColor,
              yP = {
                x: 0,
                y: 0,
                width: nP,
                height: nP
              },
              zP = {
                display: "horizontal" === wP ? "inline-block" : "block",
                marginRight: 10
              },
              pP = {
                display: "inline-block",
                verticalAlign: "middle",
                marginRight: 4
              };
            return RP.map((function(JP, RP) {
              var wP = JP.formatter || gP,
                xP = (0, SP.d)(HP(HP({
                  "recharts-legend-item": !0
                }, "legend-item-".concat(RP), !0), "inactive", JP.inactive));
              if ("none" === JP.type) return null;
              var LP = sP()(JP.value) ? null : JP.value;
              (0, GP.b)(!sP()(JP.value), 'The name property is also required when using a function for the dataKey of a chart\'s cartesian components. Ex: <Bar name="Name of my Data"/>');
              var ZP = JP.inactive ? vP : JP.color;
              return AP.createElement("li", jP({
                className: xP,
                style: zP,
                key: "legend-item-".concat(RP)
              }, (0, IP.h)(PP.props, JP, RP)), AP.createElement(lP.b, {
                width: fP,
                height: fP,
                viewBox: yP,
                style: pP
              }, PP.renderIcon(JP)), AP.createElement("span", {
                className: "recharts-legend-item-text",
                style: {
                  color: ZP
                }
              }, wP ? wP(LP, JP, RP) : LP))
            }))
          }
        }, {
          key: "render",
          value: function() {
            var PP = this.props,
              JP = PP.payload,
              RP = PP.layout,
              fP = PP.align;
            if (!JP || !JP.length) return null;
            var sP = {
              padding: 0,
              margin: 0,
              textAlign: "horizontal" === RP ? fP : "left"
            };
            return AP.createElement("ul", {
              className: "recharts-default-legend",
              style: sP
            }, this.renderItems())
          }
        }], fP && yP(RP.prototype, fP), gP && yP(RP, gP), Object.defineProperty(RP, "prototype", {
          writable: !1
        }), RP;
        var RP, fP, gP
      }(AP.PureComponent);
    HP(DP, "displayName", "Legend"), HP(DP, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "middle",
      inactiveColor: "#ccc"
    });
    var TP = RP(7247),
      hP = RP(8072);

    function aP(PP) {
      return aP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, aP(PP)
    }
    var YP = ["ref"];

    function iP(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function WP(PP) {
      for (var JP = 1; JP < arguments.length; JP++) {
        var RP = null != arguments[JP] ? arguments[JP] : {};
        JP % 2 ? iP(Object(RP), !0).forEach((function(JP) {
          NP(PP, JP, RP[JP])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : iP(Object(RP)).forEach((function(JP) {
          Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
        }))
      }
      return PP
    }

    function mP(PP, JP) {
      for (var RP = 0; RP < JP.length; RP++) {
        var AP = JP[RP];
        AP.enumerable = AP.enumerable || !1, AP.configurable = !0, "value" in AP && (AP.writable = !0), Object.defineProperty(PP, cP(AP.key), AP)
      }
    }

    function OP(PP, JP, RP) {
      return JP = XP(JP),
        function(PP, JP) {
          if (JP && ("object" === aP(JP) || "function" === typeof JP)) return JP;
          if (void 0 !== JP) throw new TypeError("Derived constructors may only return object or undefined");
          return function(PP) {
            if (void 0 === PP) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return PP
          }(PP)
        }(PP, rP() ? Reflect.construct(JP, RP || [], XP(PP).constructor) : JP.apply(PP, RP))
    }

    function rP() {
      try {
        var PP = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (PP) {}
      return (rP = function() {
        return !!PP
      })()
    }

    function XP(PP) {
      return XP = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(PP) {
        return PP.__proto__ || Object.getPrototypeOf(PP)
      }, XP(PP)
    }

    function oP(PP, JP) {
      return oP = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(PP, JP) {
        return PP.__proto__ = JP, PP
      }, oP(PP, JP)
    }

    function NP(PP, JP, RP) {
      return (JP = cP(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }

    function cP(PP) {
      var JP = function(PP, JP) {
        if ("object" != aP(PP) || !PP) return PP;
        var RP = PP[Symbol.toPrimitive];
        if (void 0 !== RP) {
          var AP = RP.call(PP, JP || "default");
          if ("object" != aP(AP)) return AP;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JP ? String : Number)(PP)
      }(PP, "string");
      return "symbol" == aP(JP) ? JP : JP + ""
    }

    function FP(PP, JP) {
      if (null == PP) return {};
      var RP, AP, fP = function(PP, JP) {
        if (null == PP) return {};
        var RP = {};
        for (var AP in PP)
          if (Object.prototype.hasOwnProperty.call(PP, AP)) {
            if (JP.indexOf(AP) >= 0) continue;
            RP[AP] = PP[AP]
          } return RP
      }(PP, JP);
      if (Object.getOwnPropertySymbols) {
        var sP = Object.getOwnPropertySymbols(PP);
        for (AP = 0; AP < sP.length; AP++) RP = sP[AP], JP.indexOf(RP) >= 0 || Object.prototype.propertyIsEnumerable.call(PP, RP) && (fP[RP] = PP[RP])
      }
      return fP
    }

    function kP(PP) {
      return PP.value
    }
    var qP = function(PP) {
      function JP() {
        var PP;
        ! function(PP, JP) {
          if (!(PP instanceof JP)) throw new TypeError("Cannot call a class as a function")
        }(this, JP);
        for (var RP = arguments.length, AP = new Array(RP), fP = 0; fP < RP; fP++) AP[fP] = arguments[fP];
        return NP(PP = OP(this, JP, [].concat(AP)), "lastBoundingBox", {
          width: -1,
          height: -1
        }), PP
      }
      return function(PP, JP) {
        if ("function" !== typeof JP && null !== JP) throw new TypeError("Super expression must either be null or a function");
        PP.prototype = Object.create(JP && JP.prototype, {
          constructor: {
            value: PP,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(PP, "prototype", {
          writable: !1
        }), JP && oP(PP, JP)
      }(JP, PP), RP = JP, sP = [{
        key: "getWithHeight",
        value: function(PP, JP) {
          var RP = WP(WP({}, this.defaultProps), PP.props).layout;
          return "vertical" === RP && (0, TP.A)(PP.props.height) ? {
            height: PP.props.height
          } : "horizontal" === RP ? {
            width: PP.props.width || JP
          } : null
        }
      }], (fP = [{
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
            var PP = this.wrapperNode.getBoundingClientRect();
            return PP.height = this.wrapperNode.offsetHeight, PP.width = this.wrapperNode.offsetWidth, PP
          }
          return null
        }
      }, {
        key: "updateBBox",
        value: function() {
          var PP = this.props.onBBoxUpdate,
            JP = this.getBBox();
          JP ? (Math.abs(JP.width - this.lastBoundingBox.width) > 1 || Math.abs(JP.height - this.lastBoundingBox.height) > 1) && (this.lastBoundingBox.width = JP.width, this.lastBoundingBox.height = JP.height, PP && PP(JP)) : -1 === this.lastBoundingBox.width && -1 === this.lastBoundingBox.height || (this.lastBoundingBox.width = -1, this.lastBoundingBox.height = -1, PP && PP(null))
        }
      }, {
        key: "getBBoxSnapshot",
        value: function() {
          return this.lastBoundingBox.width >= 0 && this.lastBoundingBox.height >= 0 ? WP({}, this.lastBoundingBox) : {
            width: 0,
            height: 0
          }
        }
      }, {
        key: "getDefaultPosition",
        value: function(PP) {
          var JP, RP, AP = this.props,
            fP = AP.layout,
            sP = AP.align,
            SP = AP.verticalAlign,
            GP = AP.margin,
            lP = AP.chartWidth,
            wP = AP.chartHeight;
          return PP && (void 0 !== PP.left && null !== PP.left || void 0 !== PP.right && null !== PP.right) || (JP = "center" === sP && "vertical" === fP ? {
            left: ((lP || 0) - this.getBBoxSnapshot().width) / 2
          } : "right" === sP ? {
            right: GP && GP.right || 0
          } : {
            left: GP && GP.left || 0
          }), PP && (void 0 !== PP.top && null !== PP.top || void 0 !== PP.bottom && null !== PP.bottom) || (RP = "middle" === SP ? {
            top: ((wP || 0) - this.getBBoxSnapshot().height) / 2
          } : "bottom" === SP ? {
            bottom: GP && GP.bottom || 0
          } : {
            top: GP && GP.top || 0
          }), WP(WP({}, JP), RP)
        }
      }, {
        key: "render",
        value: function() {
          var PP = this,
            JP = this.props,
            RP = JP.content,
            fP = JP.width,
            sP = JP.height,
            SP = JP.wrapperStyle,
            GP = JP.payloadUniqBy,
            lP = JP.payload,
            wP = WP(WP({
              position: "absolute",
              width: fP || "auto",
              height: sP || "auto"
            }, this.getDefaultPosition(SP)), SP);
          return AP.createElement("div", {
            className: "recharts-legend-wrapper",
            style: wP,
            ref: function(JP) {
              PP.wrapperNode = JP
            }
          }, function(PP, JP) {
            if (AP.isValidElement(PP)) return AP.cloneElement(PP, JP);
            if ("function" === typeof PP) return AP.createElement(PP, JP);
            JP.ref;
            var RP = FP(JP, YP);
            return AP.createElement(DP, RP)
          }(RP, WP(WP({}, this.props), {}, {
            payload: (0, hP.e)(lP, GP, kP)
          })))
        }
      }]) && mP(RP.prototype, fP), sP && mP(RP, sP), Object.defineProperty(RP, "prototype", {
        writable: !1
      }), RP;
      var RP, fP, sP
    }(AP.PureComponent);
    NP(qP, "displayName", "Legend"), NP(qP, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "bottom"
    })
  },
  7156: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => pP
    });
    var AP = RP(7159),
      fP = RP(71),
      sP = RP(7165),
      SP = RP.n(sP),
      GP = RP(7247),
      lP = RP(7490),
      wP = RP(7494);

    function IP(PP) {
      return IP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, IP(PP)
    }

    function gP(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function jP(PP) {
      for (var JP = 1; JP < arguments.length; JP++) {
        var RP = null != arguments[JP] ? arguments[JP] : {};
        JP % 2 ? gP(Object(RP), !0).forEach((function(JP) {
          vP(PP, JP, RP[JP])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : gP(Object(RP)).forEach((function(JP) {
          Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
        }))
      }
      return PP
    }

    function vP(PP, JP, RP) {
      return (JP = function(PP) {
        var JP = function(PP, JP) {
          if ("object" != IP(PP) || !PP) return PP;
          var RP = PP[Symbol.toPrimitive];
          if (void 0 !== RP) {
            var AP = RP.call(PP, JP || "default");
            if ("object" != IP(AP)) return AP;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JP ? String : Number)(PP)
        }(PP, "string");
        return "symbol" == IP(JP) ? JP : JP + ""
      }(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }

    function yP(PP, JP) {
      return function(PP) {
        if (Array.isArray(PP)) return PP
      }(PP) || function(PP, JP) {
        var RP = null == PP ? null : "undefined" != typeof Symbol && PP[Symbol.iterator] || PP["@@iterator"];
        if (null != RP) {
          var AP, fP, sP, SP, GP = [],
            lP = !0,
            wP = !1;
          try {
            if (sP = (RP = RP.call(PP)).next, 0 === JP) {
              if (Object(RP) !== RP) return;
              lP = !1
            } else
              for (; !(lP = (AP = sP.call(RP)).done) && (GP.push(AP.value), GP.length !== JP); lP = !0);
          } catch (PP) {
            wP = !0, fP = PP
          } finally {
            try {
              if (!lP && null != RP.return && (SP = RP.return(), Object(SP) !== SP)) return
            } finally {
              if (wP) throw fP
            }
          }
          return GP
        }
      }(PP, JP) || function(PP, JP) {
        if (!PP) return;
        if ("string" === typeof PP) return zP(PP, JP);
        var RP = Object.prototype.toString.call(PP).slice(8, -1);
        "Object" === RP && PP.constructor && (RP = PP.constructor.name);
        if ("Map" === RP || "Set" === RP) return Array.from(PP);
        if ("Arguments" === RP || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(RP)) return zP(PP, JP)
      }(PP, JP) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function zP(PP, JP) {
      (null == JP || JP > PP.length) && (JP = PP.length);
      for (var RP = 0, AP = new Array(JP); RP < JP; RP++) AP[RP] = PP[RP];
      return AP
    }
    var pP = (0, fP.forwardRef)((function(PP, JP) {
      var RP = PP.aspect,
        sP = PP.initialDimension,
        IP = void 0 === sP ? {
          width: -1,
          height: -1
        } : sP,
        gP = PP.width,
        vP = void 0 === gP ? "100%" : gP,
        zP = PP.height,
        pP = void 0 === zP ? "100%" : zP,
        xP = PP.minWidth,
        LP = void 0 === xP ? 0 : xP,
        HP = PP.minHeight,
        ZP = PP.maxHeight,
        nP = PP.children,
        DP = PP.debounce,
        TP = void 0 === DP ? 0 : DP,
        hP = PP.id,
        aP = PP.className,
        YP = PP.ZH,
        iP = PP.style,
        WP = void 0 === iP ? {} : iP,
        mP = (0, fP.useRef)(null),
        OP = (0, fP.useRef)();
      OP.current = YP, (0, fP.useImperativeHandle)(JP, (function() {
        return Object.defineProperty(mP.current, "current", {
          get: function() {
            return console.warn("The usage of ref.current.current is deprecated and will no longer be supported."), mP.current
          },
          configurable: !0
        })
      }));
      var rP = yP((0, fP.useState)({
          containerWidth: IP.width,
          containerHeight: IP.height
        }), 2),
        XP = rP[0],
        oP = rP[1],
        NP = (0, fP.useCallback)((function(PP, JP) {
          oP((function(RP) {
            var AP = Math.round(PP),
              fP = Math.round(JP);
            return RP.containerWidth === AP && RP.containerHeight === fP ? RP : {
              containerWidth: AP,
              containerHeight: fP
            }
          }))
        }), []);
      (0, fP.useEffect)((function() {
        var PP = function(PP) {
          var JP, RP = PP[0].contentRect,
            AP = RP.width,
            fP = RP.height;
          NP(AP, fP), null === (JP = OP.current) || void 0 === JP || JP.call(OP, AP, fP)
        };
        TP > 0 && (PP = SP()(PP, TP, {
          trailing: !0,
          leading: !1
        }));
        var JP = new ResizeObserver(PP),
          RP = mP.current.getBoundingClientRect(),
          AP = RP.width,
          fP = RP.height;
        return NP(AP, fP), JP.observe(mP.current),
          function() {
            JP.disconnect()
          }
      }), [NP, TP]);
      var cP = (0, fP.useMemo)((function() {
        var PP = XP.containerWidth,
          JP = XP.containerHeight;
        if (PP < 0 || JP < 0) return null;
        (0, lP.b)((0, GP.E)(vP) || (0, GP.E)(pP), "The width(%s) and height(%s) are both fixed numbers,\n       maybe you don't need to use a ResponsiveContainer.", vP, pP), (0, lP.b)(!RP || RP > 0, "The aspect(%s) must be greater than zero.", RP);
        var AP = (0, GP.E)(vP) ? PP : vP,
          sP = (0, GP.E)(pP) ? JP : pP;
        RP && RP > 0 && (AP ? sP = AP / RP : sP && (AP = sP * RP), ZP && sP > ZP && (sP = ZP)), (0, lP.b)(AP > 0 || sP > 0, "The width(%s) and height(%s) of chart should be greater than 0,\n       please check the style of container, or the props width(%s) and height(%s),\n       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the\n       height and width.", AP, sP, vP, pP, LP, HP, RP);
        var SP = !Array.isArray(nP) && (0, wP.j)(nP.type).endsWith("Chart");
        return fP.Children.map(nP, (function(PP) {
          return fP.isValidElement(PP) ? (0, fP.cloneElement)(PP, jP({
            width: AP,
            height: sP
          }, SP ? {
            style: jP({
              height: "100%",
              width: "100%",
              maxHeight: sP,
              maxWidth: AP
            }, PP.props.style)
          } : {})) : PP
        }))
      }), [RP, nP, pP, ZP, HP, LP, XP, vP]);
      return fP.createElement("div", {
        id: hP ? "".concat(hP) : void 0,
        className: (0, AP.d)("recharts-responsive-container", aP),
        style: jP(jP({}, WP), {}, {
          width: vP,
          height: pP,
          minWidth: LP,
          minHeight: HP,
          maxHeight: ZP
        }),
        ref: mP
      }, cP)
    }))
  },
  8215: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => eP
    });
    var AP = RP(71),
      fP = RP(7484),
      sP = RP.n(fP),
      SP = RP(7159),
      GP = RP(7247),
      lP = RP(8063),
      wP = RP(7494),
      IP = RP(8217);

    function gP(PP) {
      return gP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, gP(PP)
    }

    function jP(PP, JP) {
      return function(PP) {
        if (Array.isArray(PP)) return PP
      }(PP) || function(PP, JP) {
        var RP = null == PP ? null : "undefined" != typeof Symbol && PP[Symbol.iterator] || PP["@@iterator"];
        if (null != RP) {
          var AP, fP, sP, SP, GP = [],
            lP = !0,
            wP = !1;
          try {
            if (sP = (RP = RP.call(PP)).next, 0 === JP) {
              if (Object(RP) !== RP) return;
              lP = !1
            } else
              for (; !(lP = (AP = sP.call(RP)).done) && (GP.push(AP.value), GP.length !== JP); lP = !0);
          } catch (PP) {
            wP = !0, fP = PP
          } finally {
            try {
              if (!lP && null != RP.return && (SP = RP.return(), Object(SP) !== SP)) return
            } finally {
              if (wP) throw fP
            }
          }
          return GP
        }
      }(PP, JP) || function(PP, JP) {
        if (!PP) return;
        if ("string" === typeof PP) return vP(PP, JP);
        var RP = Object.prototype.toString.call(PP).slice(8, -1);
        "Object" === RP && PP.constructor && (RP = PP.constructor.name);
        if ("Map" === RP || "Set" === RP) return Array.from(PP);
        if ("Arguments" === RP || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(RP)) return vP(PP, JP)
      }(PP, JP) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function vP(PP, JP) {
      (null == JP || JP > PP.length) && (JP = PP.length);
      for (var RP = 0, AP = new Array(JP); RP < JP; RP++) AP[RP] = PP[RP];
      return AP
    }

    function yP(PP, JP) {
      for (var RP = 0; RP < JP.length; RP++) {
        var AP = JP[RP];
        AP.enumerable = AP.enumerable || !1, AP.configurable = !0, "value" in AP && (AP.writable = !0), Object.defineProperty(PP, zP(AP.key), AP)
      }
    }

    function zP(PP) {
      var JP = function(PP, JP) {
        if ("object" != gP(PP) || !PP) return PP;
        var RP = PP[Symbol.toPrimitive];
        if (void 0 !== RP) {
          var AP = RP.call(PP, JP || "default");
          if ("object" != gP(AP)) return AP;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JP ? String : Number)(PP)
      }(PP, "string");
      return "symbol" == gP(JP) ? JP : JP + ""
    }
    var pP = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      xP = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      LP = /^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/,
      HP = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,
      ZP = {
        cm: 96 / 2.54,
        mm: 96 / 25.4,
        pt: 96 / 72,
        pc: 16,
        in: 96,
        Q: 96 / 101.6,
        px: 1
      },
      nP = Object.keys(ZP),
      DP = "NaN";
    var TP = function() {
      function PP(JP, RP) {
        ! function(PP, JP) {
          if (!(PP instanceof JP)) throw new TypeError("Cannot call a class as a function")
        }(this, PP), this.num = JP, this.unit = RP, this.num = JP, this.unit = RP, Number.isNaN(JP) && (this.unit = ""), "" === RP || LP.test(RP) || (this.num = NaN, this.unit = ""), nP.includes(RP) && (this.num = function(PP, JP) {
          return PP * ZP[JP]
        }(JP, RP), this.unit = "px")
      }
      return JP = PP, AP = [{
        key: "parse",
        value: function(JP) {
          var RP, AP = jP(null !== (RP = HP.exec(JP)) && void 0 !== RP ? RP : [], 3),
            fP = AP[1],
            sP = AP[2];
          return new PP(parseFloat(fP), null !== sP && void 0 !== sP ? sP : "")
        }
      }], (RP = [{
        key: "add",
        value: function(JP) {
          return this.unit !== JP.unit ? new PP(NaN, "") : new PP(this.num + JP.num, this.unit)
        }
      }, {
        key: "subtract",
        value: function(JP) {
          return this.unit !== JP.unit ? new PP(NaN, "") : new PP(this.num - JP.num, this.unit)
        }
      }, {
        key: "multiply",
        value: function(JP) {
          return "" !== this.unit && "" !== JP.unit && this.unit !== JP.unit ? new PP(NaN, "") : new PP(this.num * JP.num, this.unit || JP.unit)
        }
      }, {
        key: "divide",
        value: function(JP) {
          return "" !== this.unit && "" !== JP.unit && this.unit !== JP.unit ? new PP(NaN, "") : new PP(this.num / JP.num, this.unit || JP.unit)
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
      }]) && yP(JP.prototype, RP), AP && yP(JP, AP), Object.defineProperty(JP, "prototype", {
        writable: !1
      }), JP;
      var JP, RP, AP
    }();

    function hP(PP) {
      if (PP.includes(DP)) return DP;
      for (var JP = PP; JP.includes("*") || JP.includes("/");) {
        var RP, AP = jP(null !== (RP = pP.exec(JP)) && void 0 !== RP ? RP : [], 4),
          fP = AP[1],
          sP = AP[2],
          SP = AP[3],
          GP = TP.parse(null !== fP && void 0 !== fP ? fP : ""),
          lP = TP.parse(null !== SP && void 0 !== SP ? SP : ""),
          wP = "*" === sP ? GP.multiply(lP) : GP.divide(lP);
        if (wP.isNaN()) return DP;
        JP = JP.replace(pP, wP.toString())
      }
      for (; JP.includes("+") || /.-\d+(?:\.\d+)?/.test(JP);) {
        var IP, gP = jP(null !== (IP = xP.exec(JP)) && void 0 !== IP ? IP : [], 4),
          vP = gP[1],
          yP = gP[2],
          zP = gP[3],
          LP = TP.parse(null !== vP && void 0 !== vP ? vP : ""),
          HP = TP.parse(null !== zP && void 0 !== zP ? zP : ""),
          ZP = "+" === yP ? LP.add(HP) : LP.subtract(HP);
        if (ZP.isNaN()) return DP;
        JP = JP.replace(xP, ZP.toString())
      }
      return JP
    }
    var aP = /\(([^()]*)\)/;

    function YP(PP) {
      var JP = PP.replace(/\s+/g, "");
      return JP = function(PP) {
        for (var JP = PP; JP.includes("(");) {
          var RP = jP(aP.exec(JP), 2)[1];
          JP = JP.replace(aP, hP(RP))
        }
        return JP
      }(JP), JP = hP(JP)
    }

    function iP(PP) {
      var JP = function(PP) {
        try {
          return YP(PP)
        } catch (JP) {
          return DP
        }
      }(PP.slice(5, -1));
      return JP === DP ? "" : JP
    }
    var WP = ["x", "y", "lineHeight", "capHeight", "scaleToFit", "textAnchor", "verticalAnchor", "fill"],
      mP = ["dx", "dy", "angle", "className", "breakAll"];

    function OP() {
      return OP = Object.assign ? Object.assign.bind() : function(PP) {
        for (var JP = 1; JP < arguments.length; JP++) {
          var RP = arguments[JP];
          for (var AP in RP) Object.prototype.hasOwnProperty.call(RP, AP) && (PP[AP] = RP[AP])
        }
        return PP
      }, OP.apply(this, arguments)
    }

    function rP(PP, JP) {
      if (null == PP) return {};
      var RP, AP, fP = function(PP, JP) {
        if (null == PP) return {};
        var RP = {};
        for (var AP in PP)
          if (Object.prototype.hasOwnProperty.call(PP, AP)) {
            if (JP.indexOf(AP) >= 0) continue;
            RP[AP] = PP[AP]
          } return RP
      }(PP, JP);
      if (Object.getOwnPropertySymbols) {
        var sP = Object.getOwnPropertySymbols(PP);
        for (AP = 0; AP < sP.length; AP++) RP = sP[AP], JP.indexOf(RP) >= 0 || Object.prototype.propertyIsEnumerable.call(PP, RP) && (fP[RP] = PP[RP])
      }
      return fP
    }

    function XP(PP, JP) {
      return function(PP) {
        if (Array.isArray(PP)) return PP
      }(PP) || function(PP, JP) {
        var RP = null == PP ? null : "undefined" != typeof Symbol && PP[Symbol.iterator] || PP["@@iterator"];
        if (null != RP) {
          var AP, fP, sP, SP, GP = [],
            lP = !0,
            wP = !1;
          try {
            if (sP = (RP = RP.call(PP)).next, 0 === JP) {
              if (Object(RP) !== RP) return;
              lP = !1
            } else
              for (; !(lP = (AP = sP.call(RP)).done) && (GP.push(AP.value), GP.length !== JP); lP = !0);
          } catch (PP) {
            wP = !0, fP = PP
          } finally {
            try {
              if (!lP && null != RP.return && (SP = RP.return(), Object(SP) !== SP)) return
            } finally {
              if (wP) throw fP
            }
          }
          return GP
        }
      }(PP, JP) || function(PP, JP) {
        if (!PP) return;
        if ("string" === typeof PP) return oP(PP, JP);
        var RP = Object.prototype.toString.call(PP).slice(8, -1);
        "Object" === RP && PP.constructor && (RP = PP.constructor.name);
        if ("Map" === RP || "Set" === RP) return Array.from(PP);
        if ("Arguments" === RP || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(RP)) return oP(PP, JP)
      }(PP, JP) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function oP(PP, JP) {
      (null == JP || JP > PP.length) && (JP = PP.length);
      for (var RP = 0, AP = new Array(JP); RP < JP; RP++) AP[RP] = PP[RP];
      return AP
    }
    var NP = /[ \f\n\r\t\v\u2028\u2029]+/,
      cP = function(PP) {
        var JP = PP.children,
          RP = PP.breakAll,
          AP = PP.style;
        try {
          var fP = [];
          return sP()(JP) || (fP = RP ? JP.toString().split("") : JP.toString().split(NP)), {
            wordsWithComputedWidth: fP.map((function(PP) {
              return {
                word: PP,
                width: (0, IP.d)(PP, AP).width
              }
            })),
            spaceWidth: RP ? 0 : (0, IP.d)("\xa0", AP).width
          }
        } catch (SP) {
          return null
        }
      },
      FP = function(PP) {
        return [{
          words: sP()(PP) ? [] : PP.toString().split(NP)
        }]
      },
      kP = function(PP) {
        var JP = PP.width,
          RP = PP.scaleToFit,
          AP = PP.children,
          fP = PP.style,
          sP = PP.breakAll,
          SP = PP.maxLines;
        if ((JP || RP) && !lP.e.isSsr) {
          var wP = cP({
            breakAll: sP,
            children: AP,
            style: fP
          });
          return wP ? function(PP, JP, RP, AP, fP) {
            var sP = PP.maxLines,
              SP = PP.children,
              lP = PP.style,
              wP = PP.breakAll,
              IP = (0, GP.A)(sP),
              gP = SP,
              jP = function() {
                return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : []).reduce((function(PP, JP) {
                  var sP = JP.word,
                    SP = JP.width,
                    GP = PP[PP.length - 1];
                  if (GP && (null == AP || fP || GP.width + SP + RP < Number(AP))) GP.words.push(sP), GP.width += SP + RP;
                  else {
                    var lP = {
                      words: [sP],
                      width: SP
                    };
                    PP.push(lP)
                  }
                  return PP
                }), [])
              },
              vP = jP(JP);
            if (!IP) return vP;
            for (var yP, zP = function(PP) {
                var JP = gP.slice(0, PP),
                  RP = cP({
                    breakAll: wP,
                    style: lP,
                    children: JP + "\u2026"
                  }).wordsWithComputedWidth,
                  fP = jP(RP),
                  SP = fP.length > sP || function(PP) {
                    return PP.reduce((function(PP, JP) {
                      return PP.width > JP.width ? PP : JP
                    }))
                  }(fP).width > Number(AP);
                return [SP, fP]
              }, pP = 0, xP = gP.length - 1, LP = 0; pP <= xP && LP <= gP.length - 1;) {
              var HP = Math.floor((pP + xP) / 2),
                ZP = XP(zP(HP - 1), 2),
                nP = ZP[0],
                DP = ZP[1],
                TP = XP(zP(HP), 1)[0];
              if (nP || TP || (pP = HP + 1), nP && TP && (xP = HP - 1), !nP && TP) {
                yP = DP;
                break
              }
              LP++
            }
            return yP || vP
          }({
            breakAll: sP,
            children: AP,
            maxLines: SP,
            style: fP
          }, wP.wordsWithComputedWidth, wP.spaceWidth, JP, RP) : FP(AP)
        }
        return FP(AP)
      },
      qP = "#808080",
      eP = function(PP) {
        var JP = PP.x,
          RP = void 0 === JP ? 0 : JP,
          fP = PP.y,
          sP = void 0 === fP ? 0 : fP,
          lP = PP.lineHeight,
          IP = void 0 === lP ? "1em" : lP,
          gP = PP.capHeight,
          jP = void 0 === gP ? "0.71em" : gP,
          vP = PP.scaleToFit,
          yP = void 0 !== vP && vP,
          zP = PP.textAnchor,
          pP = void 0 === zP ? "start" : zP,
          xP = PP.verticalAnchor,
          LP = void 0 === xP ? "end" : xP,
          HP = PP.fill,
          ZP = void 0 === HP ? qP : HP,
          nP = rP(PP, WP),
          DP = (0, AP.useMemo)((function() {
            return kP({
              breakAll: nP.breakAll,
              children: nP.children,
              maxLines: nP.maxLines,
              scaleToFit: yP,
              style: nP.style,
              width: nP.width
            })
          }), [nP.breakAll, nP.children, nP.maxLines, yP, nP.style, nP.width]),
          TP = nP.dx,
          hP = nP.dy,
          aP = nP.angle,
          YP = nP.className,
          XP = nP.breakAll,
          oP = rP(nP, mP);
        if (!(0, GP.w)(RP) || !(0, GP.w)(sP)) return null;
        var NP, cP = RP + ((0, GP.A)(TP) ? TP : 0),
          FP = sP + ((0, GP.A)(hP) ? hP : 0);
        switch (LP) {
          case "start":
            NP = iP("calc(".concat(jP, ")"));
            break;
          case "middle":
            NP = iP("calc(".concat((DP.length - 1) / 2, " * -").concat(IP, " + (").concat(jP, " / 2))"));
            break;
          default:
            NP = iP("calc(".concat(DP.length - 1, " * -").concat(IP, ")"))
        }
        var eP = [];
        if (yP) {
          var dP = DP[0].width,
            KP = nP.width;
          eP.push("scale(".concat(((0, GP.A)(KP) ? KP / dP : 1) / dP, ")"))
        }
        return aP && eP.push("rotate(".concat(aP, ", ").concat(cP, ", ").concat(FP, ")")), eP.length && (oP.transform = eP.join(" ")), AP.createElement("text", OP({}, (0, wP.b)(oP, !0), {
          x: cP,
          y: FP,
          className: (0, SP.d)("recharts-text", YP),
          textAnchor: pP,
          fill: ZP.includes("url") ? qP : ZP
        }), DP.map((function(PP, JP) {
          var RP = PP.words.join(XP ? "" : " ");
          return AP.createElement("tspan", {
            x: cP,
            dy: 0 === JP ? NP : IP,
            key: "".concat(RP, "-").concat(JP)
          }, RP)
        })))
      }
  },
  8056: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => VP
    });
    var AP = RP(71),
      fP = RP(7588),
      sP = RP.n(fP),
      SP = RP(7484),
      GP = RP.n(SP),
      lP = RP(7159),
      wP = RP(7247);

    function IP(PP) {
      return IP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, IP(PP)
    }

    function gP() {
      return gP = Object.assign ? Object.assign.bind() : function(PP) {
        for (var JP = 1; JP < arguments.length; JP++) {
          var RP = arguments[JP];
          for (var AP in RP) Object.prototype.hasOwnProperty.call(RP, AP) && (PP[AP] = RP[AP])
        }
        return PP
      }, gP.apply(this, arguments)
    }

    function jP(PP, JP) {
      return function(PP) {
        if (Array.isArray(PP)) return PP
      }(PP) || function(PP, JP) {
        var RP = null == PP ? null : "undefined" != typeof Symbol && PP[Symbol.iterator] || PP["@@iterator"];
        if (null != RP) {
          var AP, fP, sP, SP, GP = [],
            lP = !0,
            wP = !1;
          try {
            if (sP = (RP = RP.call(PP)).next, 0 === JP) {
              if (Object(RP) !== RP) return;
              lP = !1
            } else
              for (; !(lP = (AP = sP.call(RP)).done) && (GP.push(AP.value), GP.length !== JP); lP = !0);
          } catch (PP) {
            wP = !0, fP = PP
          } finally {
            try {
              if (!lP && null != RP.return && (SP = RP.return(), Object(SP) !== SP)) return
            } finally {
              if (wP) throw fP
            }
          }
          return GP
        }
      }(PP, JP) || function(PP, JP) {
        if (!PP) return;
        if ("string" === typeof PP) return vP(PP, JP);
        var RP = Object.prototype.toString.call(PP).slice(8, -1);
        "Object" === RP && PP.constructor && (RP = PP.constructor.name);
        if ("Map" === RP || "Set" === RP) return Array.from(PP);
        if ("Arguments" === RP || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(RP)) return vP(PP, JP)
      }(PP, JP) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function vP(PP, JP) {
      (null == JP || JP > PP.length) && (JP = PP.length);
      for (var RP = 0, AP = new Array(JP); RP < JP; RP++) AP[RP] = PP[RP];
      return AP
    }

    function yP(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function zP(PP) {
      for (var JP = 1; JP < arguments.length; JP++) {
        var RP = null != arguments[JP] ? arguments[JP] : {};
        JP % 2 ? yP(Object(RP), !0).forEach((function(JP) {
          pP(PP, JP, RP[JP])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : yP(Object(RP)).forEach((function(JP) {
          Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
        }))
      }
      return PP
    }

    function pP(PP, JP, RP) {
      return (JP = function(PP) {
        var JP = function(PP, JP) {
          if ("object" != IP(PP) || !PP) return PP;
          var RP = PP[Symbol.toPrimitive];
          if (void 0 !== RP) {
            var AP = RP.call(PP, JP || "default");
            if ("object" != IP(AP)) return AP;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JP ? String : Number)(PP)
        }(PP, "string");
        return "symbol" == IP(JP) ? JP : JP + ""
      }(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }

    function xP(PP) {
      return Array.isArray(PP) && (0, wP.w)(PP[0]) && (0, wP.w)(PP[1]) ? PP.join(" ~ ") : PP
    }
    var LP = function(PP) {
      var JP = PP.separator,
        RP = void 0 === JP ? " : " : JP,
        fP = PP.contentStyle,
        SP = void 0 === fP ? {} : fP,
        IP = PP.itemStyle,
        vP = void 0 === IP ? {} : IP,
        yP = PP.labelStyle,
        pP = void 0 === yP ? {} : yP,
        LP = PP.payload,
        HP = PP.formatter,
        ZP = PP.itemSorter,
        nP = PP.wrapperClassName,
        DP = PP.labelClassName,
        TP = PP.label,
        hP = PP.labelFormatter,
        aP = PP.accessibilityLayer,
        YP = void 0 !== aP && aP,
        iP = zP({
          margin: 0,
          padding: 10,
          backgroundColor: "#fff",
          border: "1px solid #ccc",
          whiteSpace: "nowrap"
        }, SP),
        WP = zP({
          margin: 0
        }, pP),
        mP = !GP()(TP),
        OP = mP ? TP : "",
        rP = (0, lP.d)("recharts-default-tooltip", nP),
        XP = (0, lP.d)("recharts-tooltip-label", DP);
      mP && hP && void 0 !== LP && null !== LP && (OP = hP(TP, LP));
      var oP = YP ? {
        role: "status",
        "aria-live": "assertive"
      } : {};
      return AP.createElement("div", gP({
        className: rP,
        style: iP
      }, oP), AP.createElement("p", {
        className: XP,
        style: WP
      }, AP.isValidElement(OP) ? OP : "".concat(OP)), function() {
        if (LP && LP.length) {
          var PP = (ZP ? sP()(LP, ZP) : LP).map((function(PP, JP) {
            if ("none" === PP.type) return null;
            var fP = zP({
                display: "block",
                paddingTop: 4,
                paddingBottom: 4,
                color: PP.color || "#000"
              }, vP),
              sP = PP.formatter || HP || xP,
              SP = PP.value,
              GP = PP.name,
              lP = SP,
              IP = GP;
            if (sP && null != lP && null != IP) {
              var gP = sP(SP, GP, PP, JP, LP);
              if (Array.isArray(gP)) {
                var yP = jP(gP, 2);
                lP = yP[0], IP = yP[1]
              } else lP = gP
            }
            return AP.createElement("li", {
              className: "recharts-tooltip-item",
              key: "tooltip-item-".concat(JP),
              style: fP
            }, (0, wP.w)(IP) ? AP.createElement("span", {
              className: "recharts-tooltip-item-name"
            }, IP) : null, (0, wP.w)(IP) ? AP.createElement("span", {
              className: "recharts-tooltip-item-separator"
            }, RP) : null, AP.createElement("span", {
              className: "recharts-tooltip-item-value"
            }, lP), AP.createElement("span", {
              className: "recharts-tooltip-item-unit"
            }, PP.unit || ""))
          }));
          return AP.createElement("ul", {
            className: "recharts-tooltip-item-list",
            style: {
              padding: 0,
              margin: 0
            }
          }, PP)
        }
        return null
      }())
    };

    function HP(PP) {
      return HP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, HP(PP)
    }

    function ZP(PP, JP, RP) {
      return (JP = function(PP) {
        var JP = function(PP, JP) {
          if ("object" != HP(PP) || !PP) return PP;
          var RP = PP[Symbol.toPrimitive];
          if (void 0 !== RP) {
            var AP = RP.call(PP, JP || "default");
            if ("object" != HP(AP)) return AP;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JP ? String : Number)(PP)
        }(PP, "string");
        return "symbol" == HP(JP) ? JP : JP + ""
      }(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }
    var nP = "recharts-tooltip-wrapper",
      DP = {
        visibility: "hidden"
      };

    function TP(PP) {
      var JP = PP.coordinate,
        RP = PP.translateX,
        AP = PP.translateY;
      return (0, lP.d)(nP, ZP(ZP(ZP(ZP({}, "".concat(nP, "-right"), (0, wP.A)(RP) && JP && (0, wP.A)(JP.x) && RP >= JP.x), "".concat(nP, "-left"), (0, wP.A)(RP) && JP && (0, wP.A)(JP.x) && RP < JP.x), "".concat(nP, "-bottom"), (0, wP.A)(AP) && JP && (0, wP.A)(JP.y) && AP >= JP.y), "".concat(nP, "-top"), (0, wP.A)(AP) && JP && (0, wP.A)(JP.y) && AP < JP.y))
    }

    function hP(PP) {
      var JP = PP.allowEscapeViewBox,
        RP = PP.coordinate,
        AP = PP.key,
        fP = PP.offsetTopLeft,
        sP = PP.position,
        SP = PP.reverseDirection,
        GP = PP.tooltipDimension,
        lP = PP.viewBox,
        IP = PP.viewBoxDimension;
      if (sP && (0, wP.A)(sP[AP])) return sP[AP];
      var gP = RP[AP] - GP - fP,
        jP = RP[AP] + fP;
      return JP[AP] ? SP[AP] ? gP : jP : SP[AP] ? gP < lP[AP] ? Math.max(jP, lP[AP]) : Math.max(gP, lP[AP]) : jP + GP > lP[AP] + IP ? Math.max(gP, lP[AP]) : Math.max(jP, lP[AP])
    }

    function aP(PP) {
      return aP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, aP(PP)
    }

    function YP(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function iP(PP) {
      for (var JP = 1; JP < arguments.length; JP++) {
        var RP = null != arguments[JP] ? arguments[JP] : {};
        JP % 2 ? YP(Object(RP), !0).forEach((function(JP) {
          oP(PP, JP, RP[JP])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : YP(Object(RP)).forEach((function(JP) {
          Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
        }))
      }
      return PP
    }

    function WP(PP, JP) {
      for (var RP = 0; RP < JP.length; RP++) {
        var AP = JP[RP];
        AP.enumerable = AP.enumerable || !1, AP.configurable = !0, "value" in AP && (AP.writable = !0), Object.defineProperty(PP, NP(AP.key), AP)
      }
    }

    function mP(PP, JP, RP) {
      return JP = rP(JP),
        function(PP, JP) {
          if (JP && ("object" === aP(JP) || "function" === typeof JP)) return JP;
          if (void 0 !== JP) throw new TypeError("Derived constructors may only return object or undefined");
          return function(PP) {
            if (void 0 === PP) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return PP
          }(PP)
        }(PP, OP() ? Reflect.construct(JP, RP || [], rP(PP).constructor) : JP.apply(PP, RP))
    }

    function OP() {
      try {
        var PP = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (PP) {}
      return (OP = function() {
        return !!PP
      })()
    }

    function rP(PP) {
      return rP = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(PP) {
        return PP.__proto__ || Object.getPrototypeOf(PP)
      }, rP(PP)
    }

    function XP(PP, JP) {
      return XP = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(PP, JP) {
        return PP.__proto__ = JP, PP
      }, XP(PP, JP)
    }

    function oP(PP, JP, RP) {
      return (JP = NP(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }

    function NP(PP) {
      var JP = function(PP, JP) {
        if ("object" != aP(PP) || !PP) return PP;
        var RP = PP[Symbol.toPrimitive];
        if (void 0 !== RP) {
          var AP = RP.call(PP, JP || "default");
          if ("object" != aP(AP)) return AP;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JP ? String : Number)(PP)
      }(PP, "string");
      return "symbol" == aP(JP) ? JP : JP + ""
    }
    var cP = function(PP) {
        function JP() {
          var PP;
          ! function(PP, JP) {
            if (!(PP instanceof JP)) throw new TypeError("Cannot call a class as a function")
          }(this, JP);
          for (var RP = arguments.length, AP = new Array(RP), fP = 0; fP < RP; fP++) AP[fP] = arguments[fP];
          return oP(PP = mP(this, JP, [].concat(AP)), "state", {
            dismissed: !1,
            dismissedAtCoordinate: {
              x: 0,
              y: 0
            },
            lastBoundingBox: {
              width: -1,
              height: -1
            }
          }), oP(PP, "handleKeyDown", (function(JP) {
            var RP, AP, fP, sP;
            "Escape" === JP.key && PP.setState({
              dismissed: !0,
              dismissedAtCoordinate: {
                x: null !== (RP = null === (AP = PP.props.coordinate) || void 0 === AP ? void 0 : AP.x) && void 0 !== RP ? RP : 0,
                y: null !== (fP = null === (sP = PP.props.coordinate) || void 0 === sP ? void 0 : sP.y) && void 0 !== fP ? fP : 0
              }
            })
          })), PP
        }
        return function(PP, JP) {
          if ("function" !== typeof JP && null !== JP) throw new TypeError("Super expression must either be null or a function");
          PP.prototype = Object.create(JP && JP.prototype, {
            constructor: {
              value: PP,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(PP, "prototype", {
            writable: !1
          }), JP && XP(PP, JP)
        }(JP, PP), RP = JP, (fP = [{
          key: "updateBBox",
          value: function() {
            if (this.wrapperNode && this.wrapperNode.getBoundingClientRect) {
              var PP = this.wrapperNode.getBoundingClientRect();
              (Math.abs(PP.width - this.state.lastBoundingBox.width) > 1 || Math.abs(PP.height - this.state.lastBoundingBox.height) > 1) && this.setState({
                lastBoundingBox: {
                  width: PP.width,
                  height: PP.height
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
            var PP, JP;
            this.props.active && this.updateBBox(), this.state.dismissed && ((null === (PP = this.props.coordinate) || void 0 === PP ? void 0 : PP.x) === this.state.dismissedAtCoordinate.x && (null === (JP = this.props.coordinate) || void 0 === JP ? void 0 : JP.y) === this.state.dismissedAtCoordinate.y || (this.state.dismissed = !1))
          }
        }, {
          key: "render",
          value: function() {
            var PP = this,
              JP = this.props,
              RP = JP.active,
              fP = JP.allowEscapeViewBox,
              sP = JP.animationDuration,
              SP = JP.animationEasing,
              GP = JP.children,
              lP = JP.coordinate,
              wP = JP.hasPayload,
              IP = JP.isAnimationActive,
              gP = JP.offset,
              jP = JP.position,
              vP = JP.reverseDirection,
              yP = JP.useTranslate3d,
              zP = JP.viewBox,
              pP = JP.wrapperStyle,
              xP = function(PP) {
                var JP, RP, AP = PP.allowEscapeViewBox,
                  fP = PP.coordinate,
                  sP = PP.offsetTopLeft,
                  SP = PP.position,
                  GP = PP.reverseDirection,
                  lP = PP.tooltipBox,
                  wP = PP.useTranslate3d,
                  IP = PP.viewBox;
                return {
                  cssProperties: lP.height > 0 && lP.width > 0 && fP ? function(PP) {
                    var JP = PP.translateX,
                      RP = PP.translateY;
                    return {
                      transform: PP.useTranslate3d ? "translate3d(".concat(JP, "px, ").concat(RP, "px, 0)") : "translate(".concat(JP, "px, ").concat(RP, "px)")
                    }
                  }({
                    translateX: JP = hP({
                      allowEscapeViewBox: AP,
                      coordinate: fP,
                      key: "x",
                      offsetTopLeft: sP,
                      position: SP,
                      reverseDirection: GP,
                      tooltipDimension: lP.width,
                      viewBox: IP,
                      viewBoxDimension: IP.width
                    }),
                    translateY: RP = hP({
                      allowEscapeViewBox: AP,
                      coordinate: fP,
                      key: "y",
                      offsetTopLeft: sP,
                      position: SP,
                      reverseDirection: GP,
                      tooltipDimension: lP.height,
                      viewBox: IP,
                      viewBoxDimension: IP.height
                    }),
                    useTranslate3d: wP
                  }) : DP,
                  cssClasses: TP({
                    translateX: JP,
                    translateY: RP,
                    coordinate: fP
                  })
                }
              }({
                allowEscapeViewBox: fP,
                coordinate: lP,
                offsetTopLeft: gP,
                position: jP,
                reverseDirection: vP,
                tooltipBox: this.state.lastBoundingBox,
                useTranslate3d: yP,
                viewBox: zP
              }),
              LP = xP.cssClasses,
              HP = xP.cssProperties,
              ZP = iP(iP({
                transition: IP && RP ? "transform ".concat(sP, "ms ").concat(SP) : void 0
              }, HP), {}, {
                pointerEvents: "none",
                visibility: !this.state.dismissed && RP && wP ? "visible" : "hidden",
                position: "absolute",
                top: 0,
                left: 0
              }, pP);
            return AP.createElement("div", {
              tabIndex: -1,
              className: LP,
              style: ZP,
              ref: function(JP) {
                PP.wrapperNode = JP
              }
            }, GP)
          }
        }]) && WP(RP.prototype, fP), sP && WP(RP, sP), Object.defineProperty(RP, "prototype", {
          writable: !1
        }), RP;
        var RP, fP, sP
      }(AP.PureComponent),
      FP = RP(8063),
      kP = RP(8072);

    function qP(PP) {
      return qP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, qP(PP)
    }

    function eP(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function dP(PP) {
      for (var JP = 1; JP < arguments.length; JP++) {
        var RP = null != arguments[JP] ? arguments[JP] : {};
        JP % 2 ? eP(Object(RP), !0).forEach((function(JP) {
          UP(PP, JP, RP[JP])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : eP(Object(RP)).forEach((function(JP) {
          Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
        }))
      }
      return PP
    }

    function KP(PP, JP) {
      for (var RP = 0; RP < JP.length; RP++) {
        var AP = JP[RP];
        AP.enumerable = AP.enumerable || !1, AP.configurable = !0, "value" in AP && (AP.writable = !0), Object.defineProperty(PP, tP(AP.key), AP)
      }
    }

    function BP(PP, JP, RP) {
      return JP = CP(JP),
        function(PP, JP) {
          if (JP && ("object" === qP(JP) || "function" === typeof JP)) return JP;
          if (void 0 !== JP) throw new TypeError("Derived constructors may only return object or undefined");
          return function(PP) {
            if (void 0 === PP) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return PP
          }(PP)
        }(PP, QP() ? Reflect.construct(JP, RP || [], CP(PP).constructor) : JP.apply(PP, RP))
    }

    function QP() {
      try {
        var PP = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (PP) {}
      return (QP = function() {
        return !!PP
      })()
    }

    function CP(PP) {
      return CP = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(PP) {
        return PP.__proto__ || Object.getPrototypeOf(PP)
      }, CP(PP)
    }

    function MP(PP, JP) {
      return MP = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(PP, JP) {
        return PP.__proto__ = JP, PP
      }, MP(PP, JP)
    }

    function UP(PP, JP, RP) {
      return (JP = tP(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }

    function tP(PP) {
      var JP = function(PP, JP) {
        if ("object" != qP(PP) || !PP) return PP;
        var RP = PP[Symbol.toPrimitive];
        if (void 0 !== RP) {
          var AP = RP.call(PP, JP || "default");
          if ("object" != qP(AP)) return AP;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JP ? String : Number)(PP)
      }(PP, "string");
      return "symbol" == qP(JP) ? JP : JP + ""
    }

    function bP(PP) {
      return PP.dataKey
    }
    var VP = function(PP) {
      function JP() {
        return function(PP, JP) {
          if (!(PP instanceof JP)) throw new TypeError("Cannot call a class as a function")
        }(this, JP), BP(this, JP, arguments)
      }
      return function(PP, JP) {
        if ("function" !== typeof JP && null !== JP) throw new TypeError("Super expression must either be null or a function");
        PP.prototype = Object.create(JP && JP.prototype, {
          constructor: {
            value: PP,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(PP, "prototype", {
          writable: !1
        }), JP && MP(PP, JP)
      }(JP, PP), RP = JP, (fP = [{
        key: "render",
        value: function() {
          var PP = this,
            JP = this.props,
            RP = JP.active,
            fP = JP.allowEscapeViewBox,
            sP = JP.animationDuration,
            SP = JP.animationEasing,
            GP = JP.content,
            lP = JP.coordinate,
            wP = JP.filterNull,
            IP = JP.isAnimationActive,
            gP = JP.offset,
            jP = JP.payload,
            vP = JP.payloadUniqBy,
            yP = JP.position,
            zP = JP.reverseDirection,
            pP = JP.useTranslate3d,
            xP = JP.viewBox,
            HP = JP.wrapperStyle,
            ZP = null !== jP && void 0 !== jP ? jP : [];
          wP && ZP.length && (ZP = (0, kP.e)(jP.filter((function(JP) {
            return null != JP.value && (!0 !== JP.hide || PP.props.includeHidden)
          })), vP, bP));
          var nP = ZP.length > 0;
          return AP.createElement(cP, {
            allowEscapeViewBox: fP,
            animationDuration: sP,
            animationEasing: SP,
            isAnimationActive: IP,
            active: RP,
            coordinate: lP,
            hasPayload: nP,
            offset: gP,
            position: yP,
            reverseDirection: zP,
            useTranslate3d: pP,
            viewBox: xP,
            wrapperStyle: HP
          }, function(PP, JP) {
            return AP.isValidElement(PP) ? AP.cloneElement(PP, JP) : "function" === typeof PP ? AP.createElement(PP, JP) : AP.createElement(LP, JP)
          }(GP, dP(dP({}, this.props), {}, {
            payload: ZP
          })))
        }
      }]) && KP(RP.prototype, fP), sP && KP(RP, sP), Object.defineProperty(RP, "prototype", {
        writable: !1
      }), RP;
      var RP, fP, sP
    }(AP.PureComponent);
    UP(VP, "displayName", "Tooltip"), UP(VP, "defaultProps", {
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
      isAnimationActive: !FP.e.isSsr,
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
  8051: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => wP
    });
    var AP = RP(71),
      fP = RP(7159),
      sP = RP(7494),
      SP = ["children", "className"];

    function GP() {
      return GP = Object.assign ? Object.assign.bind() : function(PP) {
        for (var JP = 1; JP < arguments.length; JP++) {
          var RP = arguments[JP];
          for (var AP in RP) Object.prototype.hasOwnProperty.call(RP, AP) && (PP[AP] = RP[AP])
        }
        return PP
      }, GP.apply(this, arguments)
    }

    function lP(PP, JP) {
      if (null == PP) return {};
      var RP, AP, fP = function(PP, JP) {
        if (null == PP) return {};
        var RP = {};
        for (var AP in PP)
          if (Object.prototype.hasOwnProperty.call(PP, AP)) {
            if (JP.indexOf(AP) >= 0) continue;
            RP[AP] = PP[AP]
          } return RP
      }(PP, JP);
      if (Object.getOwnPropertySymbols) {
        var sP = Object.getOwnPropertySymbols(PP);
        for (AP = 0; AP < sP.length; AP++) RP = sP[AP], JP.indexOf(RP) >= 0 || Object.prototype.propertyIsEnumerable.call(PP, RP) && (fP[RP] = PP[RP])
      }
      return fP
    }
    var wP = AP.forwardRef((function(PP, JP) {
      var RP = PP.children,
        wP = PP.className,
        IP = lP(PP, SP),
        gP = (0, fP.d)("recharts-layer", wP);
      return AP.createElement("g", GP({
        className: gP
      }, (0, sP.b)(IP, !0), {
        ref: JP
      }), RP)
    }))
  },
  8048: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => wP
    });
    var AP = RP(71),
      fP = RP(7159),
      sP = RP(7494),
      SP = ["children", "width", "height", "viewBox", "className", "style", "title", "desc"];

    function GP() {
      return GP = Object.assign ? Object.assign.bind() : function(PP) {
        for (var JP = 1; JP < arguments.length; JP++) {
          var RP = arguments[JP];
          for (var AP in RP) Object.prototype.hasOwnProperty.call(RP, AP) && (PP[AP] = RP[AP])
        }
        return PP
      }, GP.apply(this, arguments)
    }

    function lP(PP, JP) {
      if (null == PP) return {};
      var RP, AP, fP = function(PP, JP) {
        if (null == PP) return {};
        var RP = {};
        for (var AP in PP)
          if (Object.prototype.hasOwnProperty.call(PP, AP)) {
            if (JP.indexOf(AP) >= 0) continue;
            RP[AP] = PP[AP]
          } return RP
      }(PP, JP);
      if (Object.getOwnPropertySymbols) {
        var sP = Object.getOwnPropertySymbols(PP);
        for (AP = 0; AP < sP.length; AP++) RP = sP[AP], JP.indexOf(RP) >= 0 || Object.prototype.propertyIsEnumerable.call(PP, RP) && (fP[RP] = PP[RP])
      }
      return fP
    }

    function wP(PP) {
      var JP = PP.children,
        RP = PP.width,
        wP = PP.height,
        IP = PP.viewBox,
        gP = PP.className,
        jP = PP.style,
        vP = PP.title,
        yP = PP.desc,
        zP = lP(PP, SP),
        pP = IP || {
          width: RP,
          height: wP,
          x: 0,
          y: 0
        },
        xP = (0, fP.d)("recharts-surface", gP);
      return AP.createElement("svg", GP({}, (0, sP.b)(zP, !0, "svg"), {
        className: xP,
        width: RP,
        height: wP,
        style: jP,
        viewBox: "".concat(pP.x, " ").concat(pP.y, " ").concat(pP.width, " ").concat(pP.height)
      }), AP.createElement("title", null, vP), AP.createElement("desc", null, yP), JP)
    }
  },
  8413: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => HP,
      f: () => DP,
      g: () => WP,
      h: () => iP,
      l: () => ZP,
      p: () => YP,
      r: () => aP,
      u: () => nP,
      y: () => hP,
      A: () => TP
    });
    var AP = RP(71),
      fP = RP(8044),
      sP = RP(8417),
      SP = RP.n(sP),
      GP = RP(8345),
      lP = RP.n(GP),
      wP = RP(7303),
      IP = RP.n(wP)()((function(PP) {
        return {
          x: PP.left,
          y: PP.top,
          width: PP.width,
          height: PP.height
        }
      }), (function(PP) {
        return ["l", PP.left, "t", PP.top, "w", PP.width, "h", PP.height].join("")
      })),
      gP = RP(7247);
    var jP = (0, AP.createContext)(void 0),
      vP = (0, AP.createContext)(void 0),
      yP = (0, AP.createContext)(void 0),
      zP = (0, AP.createContext)({}),
      pP = (0, AP.createContext)(void 0),
      xP = (0, AP.createContext)(0),
      LP = (0, AP.createContext)(0),
      HP = function(PP) {
        var JP = PP.state,
          RP = JP.xAxisMap,
          fP = JP.yAxisMap,
          sP = JP.offset,
          SP = PP.clipPathId,
          GP = PP.children,
          lP = PP.width,
          wP = PP.height,
          gP = IP(sP);
        return AP.createElement(jP.Provider, {
          value: RP
        }, AP.createElement(vP.Provider, {
          value: fP
        }, AP.createElement(zP.Provider, {
          value: sP
        }, AP.createElement(yP.Provider, {
          value: gP
        }, AP.createElement(pP.Provider, {
          value: SP
        }, AP.createElement(xP.Provider, {
          value: wP
        }, AP.createElement(LP.Provider, {
          value: lP
        }, GP)))))))
      },
      ZP = function() {
        return (0, AP.useContext)(pP)
      };
    var nP = function(PP) {
        var JP = (0, AP.useContext)(jP);
        null == JP && (0, fP.e)(!1);
        var RP = JP[PP];
        return null == RP && (0, fP.e)(!1), RP
      },
      DP = function() {
        var PP = (0, AP.useContext)(jP);
        return (0, gP.i)(PP)
      },
      TP = function() {
        var PP = (0, AP.useContext)(vP);
        return SP()(PP, (function(PP) {
          return lP()(PP.domain, Number.isFinite)
        })) || (0, gP.i)(PP)
      },
      hP = function(PP) {
        var JP = (0, AP.useContext)(vP);
        null == JP && (0, fP.e)(!1);
        var RP = JP[PP];
        return null == RP && (0, fP.e)(!1), RP
      },
      aP = function() {
        return (0, AP.useContext)(yP)
      },
      YP = function() {
        return (0, AP.useContext)(zP)
      },
      iP = function() {
        return (0, AP.useContext)(LP)
      },
      WP = function() {
        return (0, AP.useContext)(xP)
      }
  },
  8437: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => bP
    });
    var AP = RP(71);

    function fP() {}

    function sP(PP, JP, RP) {
      PP._context.bezierCurveTo((2 * PP._x0 + PP._x1) / 3, (2 * PP._y0 + PP._y1) / 3, (PP._x0 + 2 * PP._x1) / 3, (PP._y0 + 2 * PP._y1) / 3, (PP._x0 + 4 * PP._x1 + JP) / 6, (PP._y0 + 4 * PP._y1 + RP) / 6)
    }

    function SP(PP) {
      this._context = PP
    }

    function GP(PP) {
      this._context = PP
    }

    function lP(PP) {
      this._context = PP
    }
    SP.prototype = {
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
            sP(this, this._x1, this._y1);
          case 2:
            this._context.lineTo(this._x1, this._y1)
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(PP, JP) {
        switch (PP = +PP, JP = +JP, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(PP, JP) : this._context.moveTo(PP, JP);
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
          default:
            sP(this, PP, JP)
        }
        this._x0 = this._x1, this._x1 = PP, this._y0 = this._y1, this._y1 = JP
      }
    }, GP.prototype = {
      areaStart: fP,
      areaEnd: fP,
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
      point: function(PP, JP) {
        switch (PP = +PP, JP = +JP, this._point) {
          case 0:
            this._point = 1, this._x2 = PP, this._y2 = JP;
            break;
          case 1:
            this._point = 2, this._x3 = PP, this._y3 = JP;
            break;
          case 2:
            this._point = 3, this._x4 = PP, this._y4 = JP, this._context.moveTo((this._x0 + 4 * this._x1 + PP) / 6, (this._y0 + 4 * this._y1 + JP) / 6);
            break;
          default:
            sP(this, PP, JP)
        }
        this._x0 = this._x1, this._x1 = PP, this._y0 = this._y1, this._y1 = JP
      }
    }, lP.prototype = {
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
      point: function(PP, JP) {
        switch (PP = +PP, JP = +JP, this._point) {
          case 0:
            this._point = 1;
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3;
            var RP = (this._x0 + 4 * this._x1 + PP) / 6,
              AP = (this._y0 + 4 * this._y1 + JP) / 6;
            this._line ? this._context.lineTo(RP, AP) : this._context.moveTo(RP, AP);
            break;
          case 3:
            this._point = 4;
          default:
            sP(this, PP, JP)
        }
        this._x0 = this._x1, this._x1 = PP, this._y0 = this._y1, this._y1 = JP
      }
    };
    class wP {
      constructor(PP, JP) {
        this._context = PP, this._x = JP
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
      point(PP, JP) {
        switch (PP = +PP, JP = +JP, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(PP, JP) : this._context.moveTo(PP, JP);
            break;
          case 1:
            this._point = 2;
          default:
            this._x ? this._context.bezierCurveTo(this._x0 = (this._x0 + PP) / 2, this._y0, this._x0, JP, PP, JP) : this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + JP) / 2, PP, this._y0, PP, JP)
        }
        this._x0 = PP, this._y0 = JP
      }
    }

    function IP(PP) {
      this._context = PP
    }

    function gP(PP) {
      this._context = PP
    }

    function jP(PP) {
      return new gP(PP)
    }

    function vP(PP) {
      return PP < 0 ? -1 : 1
    }

    function yP(PP, JP, RP) {
      var AP = PP._x1 - PP._x0,
        fP = JP - PP._x1,
        sP = (PP._y1 - PP._y0) / (AP || fP < 0 && -0),
        SP = (RP - PP._y1) / (fP || AP < 0 && -0),
        GP = (sP * fP + SP * AP) / (AP + fP);
      return (vP(sP) + vP(SP)) * Math.min(Math.abs(sP), Math.abs(SP), .5 * Math.abs(GP)) || 0
    }

    function zP(PP, JP) {
      var RP = PP._x1 - PP._x0;
      return RP ? (3 * (PP._y1 - PP._y0) / RP - JP) / 2 : JP
    }

    function pP(PP, JP, RP) {
      var AP = PP._x0,
        fP = PP._y0,
        sP = PP._x1,
        SP = PP._y1,
        GP = (sP - AP) / 3;
      PP._context.bezierCurveTo(AP + GP, fP + GP * JP, sP - GP, SP - GP * RP, sP, SP)
    }

    function xP(PP) {
      this._context = PP
    }

    function LP(PP) {
      this._context = new HP(PP)
    }

    function HP(PP) {
      this._context = PP
    }

    function ZP(PP) {
      this._context = PP
    }

    function nP(PP) {
      var JP, RP, AP = PP.length - 1,
        fP = new Array(AP),
        sP = new Array(AP),
        SP = new Array(AP);
      for (fP[0] = 0, sP[0] = 2, SP[0] = PP[0] + 2 * PP[1], JP = 1; JP < AP - 1; ++JP) fP[JP] = 1, sP[JP] = 4, SP[JP] = 4 * PP[JP] + 2 * PP[JP + 1];
      for (fP[AP - 1] = 2, sP[AP - 1] = 7, SP[AP - 1] = 8 * PP[AP - 1] + PP[AP], JP = 1; JP < AP; ++JP) RP = fP[JP] / sP[JP - 1], sP[JP] -= RP, SP[JP] -= RP * SP[JP - 1];
      for (fP[AP - 1] = SP[AP - 1] / sP[AP - 1], JP = AP - 2; JP >= 0; --JP) fP[JP] = (SP[JP] - fP[JP + 1]) / sP[JP];
      for (sP[AP - 1] = (PP[AP] + fP[AP - 1]) / 2, JP = 0; JP < AP - 1; ++JP) sP[JP] = 2 * PP[JP + 1] - fP[JP + 1];
      return [fP, sP]
    }

    function DP(PP, JP) {
      this._context = PP, this._t = JP
    }
    IP.prototype = {
      areaStart: fP,
      areaEnd: fP,
      lineStart: function() {
        this._point = 0
      },
      lineEnd: function() {
        this._point && this._context.closePath()
      },
      point: function(PP, JP) {
        PP = +PP, JP = +JP, this._point ? this._context.lineTo(PP, JP) : (this._point = 1, this._context.moveTo(PP, JP))
      }
    }, gP.prototype = {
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
      point: function(PP, JP) {
        switch (PP = +PP, JP = +JP, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(PP, JP) : this._context.moveTo(PP, JP);
            break;
          case 1:
            this._point = 2;
          default:
            this._context.lineTo(PP, JP)
        }
      }
    }, xP.prototype = {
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
            pP(this, this._t0, zP(this, this._t0))
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(PP, JP) {
        var RP = NaN;
        if (JP = +JP, (PP = +PP) !== this._x1 || JP !== this._y1) {
          switch (this._point) {
            case 0:
              this._point = 1, this._line ? this._context.lineTo(PP, JP) : this._context.moveTo(PP, JP);
              break;
            case 1:
              this._point = 2;
              break;
            case 2:
              this._point = 3, pP(this, zP(this, RP = yP(this, PP, JP)), RP);
              break;
            default:
              pP(this, this._t0, RP = yP(this, PP, JP))
          }
          this._x0 = this._x1, this._x1 = PP, this._y0 = this._y1, this._y1 = JP, this._t0 = RP
        }
      }
    }, (LP.prototype = Object.create(xP.prototype)).point = function(PP, JP) {
      xP.prototype.point.call(this, JP, PP)
    }, HP.prototype = {
      moveTo: function(PP, JP) {
        this._context.moveTo(JP, PP)
      },
      closePath: function() {
        this._context.closePath()
      },
      lineTo: function(PP, JP) {
        this._context.lineTo(JP, PP)
      },
      bezierCurveTo: function(PP, JP, RP, AP, fP, sP) {
        this._context.bezierCurveTo(JP, PP, AP, RP, sP, fP)
      }
    }, ZP.prototype = {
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
        var PP = this._x,
          JP = this._y,
          RP = PP.length;
        if (RP)
          if (this._line ? this._context.lineTo(PP[0], JP[0]) : this._context.moveTo(PP[0], JP[0]), 2 === RP) this._context.lineTo(PP[1], JP[1]);
          else
            for (var AP = nP(PP), fP = nP(JP), sP = 0, SP = 1; SP < RP; ++sP, ++SP) this._context.bezierCurveTo(AP[0][sP], fP[0][sP], AP[1][sP], fP[1][sP], PP[SP], JP[SP]);
        (this._line || 0 !== this._line && 1 === RP) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null
      },
      point: function(PP, JP) {
        this._x.push(+PP), this._y.push(+JP)
      }
    }, DP.prototype = {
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
      point: function(PP, JP) {
        switch (PP = +PP, JP = +JP, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(PP, JP) : this._context.moveTo(PP, JP);
            break;
          case 1:
            this._point = 2;
          default:
            if (this._t <= 0) this._context.lineTo(this._x, JP), this._context.lineTo(PP, JP);
            else {
              var RP = this._x * (1 - this._t) + PP * this._t;
              this._context.lineTo(RP, this._y), this._context.lineTo(RP, JP)
            }
        }
        this._x = PP, this._y = JP
      }
    };
    var TP = RP(8308),
      hP = RP(8185),
      aP = RP(8191);

    function YP(PP) {
      return PP[0]
    }

    function iP(PP) {
      return PP[1]
    }

    function WP(PP, JP) {
      var RP = (0, hP.d)(!0),
        AP = null,
        fP = jP,
        sP = null,
        SP = (0, aP.e)(GP);

      function GP(GP) {
        var lP, wP, IP, gP = (GP = (0, TP.d)(GP)).length,
          jP = !1;
        for (null == AP && (sP = fP(IP = SP())), lP = 0; lP <= gP; ++lP) !(lP < gP && RP(wP = GP[lP], lP, GP)) === jP && ((jP = !jP) ? sP.lineStart() : sP.lineEnd()), jP && sP.point(+PP(wP, lP, GP), +JP(wP, lP, GP));
        if (IP) return sP = null, IP + "" || null
      }
      return PP = "function" === typeof PP ? PP : void 0 === PP ? YP : (0, hP.d)(PP), JP = "function" === typeof JP ? JP : void 0 === JP ? iP : (0, hP.d)(JP), GP.x = function(JP) {
        return arguments.length ? (PP = "function" === typeof JP ? JP : (0, hP.d)(+JP), GP) : PP
      }, GP.y = function(PP) {
        return arguments.length ? (JP = "function" === typeof PP ? PP : (0, hP.d)(+PP), GP) : JP
      }, GP.defined = function(PP) {
        return arguments.length ? (RP = "function" === typeof PP ? PP : (0, hP.d)(!!PP), GP) : RP
      }, GP.curve = function(PP) {
        return arguments.length ? (fP = PP, null != AP && (sP = fP(AP)), GP) : fP
      }, GP.context = function(PP) {
        return arguments.length ? (null == PP ? AP = sP = null : sP = fP(AP = PP), GP) : AP
      }, GP
    }

    function mP(PP, JP, RP) {
      var AP = null,
        fP = (0, hP.d)(!0),
        sP = null,
        SP = jP,
        GP = null,
        lP = (0, aP.e)(wP);

      function wP(wP) {
        var IP, gP, jP, vP, yP, zP = (wP = (0, TP.d)(wP)).length,
          pP = !1,
          xP = new Array(zP),
          LP = new Array(zP);
        for (null == sP && (GP = SP(yP = lP())), IP = 0; IP <= zP; ++IP) {
          if (!(IP < zP && fP(vP = wP[IP], IP, wP)) === pP)
            if (pP = !pP) gP = IP, GP.areaStart(), GP.lineStart();
            else {
              for (GP.lineEnd(), GP.lineStart(), jP = IP - 1; jP >= gP; --jP) GP.point(xP[jP], LP[jP]);
              GP.lineEnd(), GP.areaEnd()
            } pP && (xP[IP] = +PP(vP, IP, wP), LP[IP] = +JP(vP, IP, wP), GP.point(AP ? +AP(vP, IP, wP) : xP[IP], RP ? +RP(vP, IP, wP) : LP[IP]))
        }
        if (yP) return GP = null, yP + "" || null
      }

      function IP() {
        return WP().defined(fP).curve(SP).context(sP)
      }
      return PP = "function" === typeof PP ? PP : void 0 === PP ? YP : (0, hP.d)(+PP), JP = "function" === typeof JP ? JP : void 0 === JP ? (0, hP.d)(0) : (0, hP.d)(+JP), RP = "function" === typeof RP ? RP : void 0 === RP ? iP : (0, hP.d)(+RP), wP.x = function(JP) {
        return arguments.length ? (PP = "function" === typeof JP ? JP : (0, hP.d)(+JP), AP = null, wP) : PP
      }, wP.x0 = function(JP) {
        return arguments.length ? (PP = "function" === typeof JP ? JP : (0, hP.d)(+JP), wP) : PP
      }, wP.x1 = function(PP) {
        return arguments.length ? (AP = null == PP ? null : "function" === typeof PP ? PP : (0, hP.d)(+PP), wP) : AP
      }, wP.y = function(PP) {
        return arguments.length ? (JP = "function" === typeof PP ? PP : (0, hP.d)(+PP), RP = null, wP) : JP
      }, wP.y0 = function(PP) {
        return arguments.length ? (JP = "function" === typeof PP ? PP : (0, hP.d)(+PP), wP) : JP
      }, wP.y1 = function(PP) {
        return arguments.length ? (RP = null == PP ? null : "function" === typeof PP ? PP : (0, hP.d)(+PP), wP) : RP
      }, wP.lineX0 = wP.lineY0 = function() {
        return IP().x(PP).y(JP)
      }, wP.lineY1 = function() {
        return IP().x(PP).y(RP)
      }, wP.lineX1 = function() {
        return IP().x(AP).y(JP)
      }, wP.defined = function(PP) {
        return arguments.length ? (fP = "function" === typeof PP ? PP : (0, hP.d)(!!PP), wP) : fP
      }, wP.curve = function(PP) {
        return arguments.length ? (SP = PP, null != sP && (GP = SP(sP)), wP) : SP
      }, wP.context = function(PP) {
        return arguments.length ? (null == PP ? sP = GP = null : GP = SP(sP = PP), wP) : sP
      }, wP
    }
    var OP = RP(8146),
      rP = RP.n(OP),
      XP = RP(7331),
      oP = RP.n(XP),
      NP = RP(7159),
      cP = RP(7513),
      FP = RP(7494),
      kP = RP(7247);

    function qP(PP) {
      return qP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, qP(PP)
    }

    function eP() {
      return eP = Object.assign ? Object.assign.bind() : function(PP) {
        for (var JP = 1; JP < arguments.length; JP++) {
          var RP = arguments[JP];
          for (var AP in RP) Object.prototype.hasOwnProperty.call(RP, AP) && (PP[AP] = RP[AP])
        }
        return PP
      }, eP.apply(this, arguments)
    }

    function dP(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function KP(PP) {
      for (var JP = 1; JP < arguments.length; JP++) {
        var RP = null != arguments[JP] ? arguments[JP] : {};
        JP % 2 ? dP(Object(RP), !0).forEach((function(JP) {
          BP(PP, JP, RP[JP])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : dP(Object(RP)).forEach((function(JP) {
          Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
        }))
      }
      return PP
    }

    function BP(PP, JP, RP) {
      return (JP = function(PP) {
        var JP = function(PP, JP) {
          if ("object" != qP(PP) || !PP) return PP;
          var RP = PP[Symbol.toPrimitive];
          if (void 0 !== RP) {
            var AP = RP.call(PP, JP || "default");
            if ("object" != qP(AP)) return AP;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JP ? String : Number)(PP)
        }(PP, "string");
        return "symbol" == qP(JP) ? JP : JP + ""
      }(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }
    var QP = {
        curveBasisClosed: function(PP) {
          return new GP(PP)
        },
        curveBasisOpen: function(PP) {
          return new lP(PP)
        },
        curveBasis: function(PP) {
          return new SP(PP)
        },
        curveBumpX: function(PP) {
          return new wP(PP, !0)
        },
        curveBumpY: function(PP) {
          return new wP(PP, !1)
        },
        curveLinearClosed: function(PP) {
          return new IP(PP)
        },
        curveLinear: jP,
        curveMonotoneX: function(PP) {
          return new xP(PP)
        },
        curveMonotoneY: function(PP) {
          return new LP(PP)
        },
        curveNatural: function(PP) {
          return new ZP(PP)
        },
        curveStep: function(PP) {
          return new DP(PP, .5)
        },
        curveStepAfter: function(PP) {
          return new DP(PP, 1)
        },
        curveStepBefore: function(PP) {
          return new DP(PP, 0)
        }
      },
      CP = function(PP) {
        return PP.x === +PP.x && PP.y === +PP.y
      },
      MP = function(PP) {
        return PP.x
      },
      UP = function(PP) {
        return PP.y
      },
      tP = function(PP) {
        var JP, RP = PP.type,
          AP = void 0 === RP ? "linear" : RP,
          fP = PP.points,
          sP = void 0 === fP ? [] : fP,
          SP = PP.baseLine,
          GP = PP.layout,
          lP = PP.connectNulls,
          wP = void 0 !== lP && lP,
          IP = function(PP, JP) {
            if (oP()(PP)) return PP;
            var RP = "curve".concat(rP()(PP));
            return "curveMonotone" !== RP && "curveBump" !== RP || !JP ? QP[RP] || jP : QP["".concat(RP).concat("vertical" === JP ? "Y" : "X")]
          }(AP, GP),
          gP = wP ? sP.filter((function(PP) {
            return CP(PP)
          })) : sP;
        if (Array.isArray(SP)) {
          var vP = wP ? SP.filter((function(PP) {
              return CP(PP)
            })) : SP,
            yP = gP.map((function(PP, JP) {
              return KP(KP({}, PP), {}, {
                base: vP[JP]
              })
            }));
          return (JP = "vertical" === GP ? mP().y(UP).x1(MP).x0((function(PP) {
            return PP.base.x
          })) : mP().x(MP).y1(UP).y0((function(PP) {
            return PP.base.y
          }))).defined(CP).curve(IP), JP(yP)
        }
        return (JP = "vertical" === GP && (0, kP.A)(SP) ? mP().y(UP).x1(MP).x0(SP) : (0, kP.A)(SP) ? mP().x(MP).y1(UP).y0(SP) : WP().x(MP).y(UP)).defined(CP).curve(IP), JP(gP)
      },
      bP = function(PP) {
        var JP = PP.className,
          RP = PP.points,
          fP = PP.path,
          sP = PP.pathRef;
        if ((!RP || !RP.length) && !fP) return null;
        var SP = RP && RP.length ? tP(PP) : fP;
        return AP.createElement("path", eP({}, (0, FP.b)(PP, !1), (0, cP.g)(PP), {
          className: (0, NP.d)("recharts-curve", JP),
          d: SP,
          ref: sP
        }))
      }
  },
  8195: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => lP
    });
    var AP = RP(71),
      fP = RP(7159),
      sP = RP(7513),
      SP = RP(7494);

    function GP() {
      return GP = Object.assign ? Object.assign.bind() : function(PP) {
        for (var JP = 1; JP < arguments.length; JP++) {
          var RP = arguments[JP];
          for (var AP in RP) Object.prototype.hasOwnProperty.call(RP, AP) && (PP[AP] = RP[AP])
        }
        return PP
      }, GP.apply(this, arguments)
    }
    var lP = function(PP) {
      var JP = PP.cx,
        RP = PP.cy,
        lP = PP.r,
        wP = PP.className,
        IP = (0, fP.d)("recharts-dot", wP);
      return JP === +JP && RP === +RP && lP === +lP ? AP.createElement("circle", GP({}, (0, SP.b)(PP, !1), (0, sP.g)(PP), {
        className: IP,
        cx: JP,
        cy: RP,
        r: lP
      })) : null
    }
  },
  8201: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => xP,
      f: () => zP
    });
    var AP = RP(71),
      fP = RP(7159),
      sP = RP(8210),
      SP = RP(7494);

    function GP(PP) {
      return GP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, GP(PP)
    }

    function lP() {
      return lP = Object.assign ? Object.assign.bind() : function(PP) {
        for (var JP = 1; JP < arguments.length; JP++) {
          var RP = arguments[JP];
          for (var AP in RP) Object.prototype.hasOwnProperty.call(RP, AP) && (PP[AP] = RP[AP])
        }
        return PP
      }, lP.apply(this, arguments)
    }

    function wP(PP, JP) {
      return function(PP) {
        if (Array.isArray(PP)) return PP
      }(PP) || function(PP, JP) {
        var RP = null == PP ? null : "undefined" != typeof Symbol && PP[Symbol.iterator] || PP["@@iterator"];
        if (null != RP) {
          var AP, fP, sP, SP, GP = [],
            lP = !0,
            wP = !1;
          try {
            if (sP = (RP = RP.call(PP)).next, 0 === JP) {
              if (Object(RP) !== RP) return;
              lP = !1
            } else
              for (; !(lP = (AP = sP.call(RP)).done) && (GP.push(AP.value), GP.length !== JP); lP = !0);
          } catch (PP) {
            wP = !0, fP = PP
          } finally {
            try {
              if (!lP && null != RP.return && (SP = RP.return(), Object(SP) !== SP)) return
            } finally {
              if (wP) throw fP
            }
          }
          return GP
        }
      }(PP, JP) || function(PP, JP) {
        if (!PP) return;
        if ("string" === typeof PP) return IP(PP, JP);
        var RP = Object.prototype.toString.call(PP).slice(8, -1);
        "Object" === RP && PP.constructor && (RP = PP.constructor.name);
        if ("Map" === RP || "Set" === RP) return Array.from(PP);
        if ("Arguments" === RP || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(RP)) return IP(PP, JP)
      }(PP, JP) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function IP(PP, JP) {
      (null == JP || JP > PP.length) && (JP = PP.length);
      for (var RP = 0, AP = new Array(JP); RP < JP; RP++) AP[RP] = PP[RP];
      return AP
    }

    function gP(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function jP(PP) {
      for (var JP = 1; JP < arguments.length; JP++) {
        var RP = null != arguments[JP] ? arguments[JP] : {};
        JP % 2 ? gP(Object(RP), !0).forEach((function(JP) {
          vP(PP, JP, RP[JP])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : gP(Object(RP)).forEach((function(JP) {
          Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
        }))
      }
      return PP
    }

    function vP(PP, JP, RP) {
      return (JP = function(PP) {
        var JP = function(PP, JP) {
          if ("object" != GP(PP) || !PP) return PP;
          var RP = PP[Symbol.toPrimitive];
          if (void 0 !== RP) {
            var AP = RP.call(PP, JP || "default");
            if ("object" != GP(AP)) return AP;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JP ? String : Number)(PP)
        }(PP, "string");
        return "symbol" == GP(JP) ? JP : JP + ""
      }(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }
    var yP = function(PP, JP, RP, AP, fP) {
        var sP, SP = Math.min(Math.abs(RP) / 2, Math.abs(AP) / 2),
          GP = AP >= 0 ? 1 : -1,
          lP = RP >= 0 ? 1 : -1,
          wP = AP >= 0 && RP >= 0 || AP < 0 && RP < 0 ? 1 : 0;
        if (SP > 0 && fP instanceof Array) {
          for (var IP = [0, 0, 0, 0], gP = 0; gP < 4; gP++) IP[gP] = fP[gP] > SP ? SP : fP[gP];
          sP = "M".concat(PP, ",").concat(JP + GP * IP[0]), IP[0] > 0 && (sP += "A ".concat(IP[0], ",").concat(IP[0], ",0,0,").concat(wP, ",").concat(PP + lP * IP[0], ",").concat(JP)), sP += "L ".concat(PP + RP - lP * IP[1], ",").concat(JP), IP[1] > 0 && (sP += "A ".concat(IP[1], ",").concat(IP[1], ",0,0,").concat(wP, ",\n        ").concat(PP + RP, ",").concat(JP + GP * IP[1])), sP += "L ".concat(PP + RP, ",").concat(JP + AP - GP * IP[2]), IP[2] > 0 && (sP += "A ".concat(IP[2], ",").concat(IP[2], ",0,0,").concat(wP, ",\n        ").concat(PP + RP - lP * IP[2], ",").concat(JP + AP)), sP += "L ".concat(PP + lP * IP[3], ",").concat(JP + AP), IP[3] > 0 && (sP += "A ".concat(IP[3], ",").concat(IP[3], ",0,0,").concat(wP, ",\n        ").concat(PP, ",").concat(JP + AP - GP * IP[3])), sP += "Z"
        } else if (SP > 0 && fP === +fP && fP > 0) {
          var jP = Math.min(SP, fP);
          sP = "M ".concat(PP, ",").concat(JP + GP * jP, "\n            A ").concat(jP, ",").concat(jP, ",0,0,").concat(wP, ",").concat(PP + lP * jP, ",").concat(JP, "\n            L ").concat(PP + RP - lP * jP, ",").concat(JP, "\n            A ").concat(jP, ",").concat(jP, ",0,0,").concat(wP, ",").concat(PP + RP, ",").concat(JP + GP * jP, "\n            L ").concat(PP + RP, ",").concat(JP + AP - GP * jP, "\n            A ").concat(jP, ",").concat(jP, ",0,0,").concat(wP, ",").concat(PP + RP - lP * jP, ",").concat(JP + AP, "\n            L ").concat(PP + lP * jP, ",").concat(JP + AP, "\n            A ").concat(jP, ",").concat(jP, ",0,0,").concat(wP, ",").concat(PP, ",").concat(JP + AP - GP * jP, " Z")
        } else sP = "M ".concat(PP, ",").concat(JP, " h ").concat(RP, " v ").concat(AP, " h ").concat(-RP, " Z");
        return sP
      },
      zP = function(PP, JP) {
        if (!PP || !JP) return !1;
        var RP = PP.x,
          AP = PP.y,
          fP = JP.x,
          sP = JP.y,
          SP = JP.width,
          GP = JP.height;
        if (Math.abs(SP) > 0 && Math.abs(GP) > 0) {
          var lP = Math.min(fP, fP + SP),
            wP = Math.max(fP, fP + SP),
            IP = Math.min(sP, sP + GP),
            gP = Math.max(sP, sP + GP);
          return RP >= lP && RP <= wP && AP >= IP && AP <= gP
        }
        return !1
      },
      pP = {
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
      xP = function(PP) {
        var JP = jP(jP({}, pP), PP),
          RP = (0, AP.useRef)(),
          GP = wP((0, AP.useState)(-1), 2),
          IP = GP[0],
          gP = GP[1];
        (0, AP.useEffect)((function() {
          if (RP.current && RP.current.getTotalLength) try {
            var PP = RP.current.getTotalLength();
            PP && gP(PP)
          } catch (JP) {}
        }), []);
        var vP = JP.x,
          zP = JP.y,
          xP = JP.width,
          LP = JP.height,
          HP = JP.radius,
          ZP = JP.className,
          nP = JP.animationEasing,
          DP = JP.animationDuration,
          TP = JP.animationBegin,
          hP = JP.isAnimationActive,
          aP = JP.isUpdateAnimationActive;
        if (vP !== +vP || zP !== +zP || xP !== +xP || LP !== +LP || 0 === xP || 0 === LP) return null;
        var YP = (0, fP.d)("recharts-rectangle", ZP);
        return aP ? AP.createElement(sP.d, {
          canBegin: IP > 0,
          from: {
            width: xP,
            height: LP,
            x: vP,
            y: zP
          },
          to: {
            width: xP,
            height: LP,
            x: vP,
            y: zP
          },
          duration: DP,
          animationEasing: nP,
          isActive: aP
        }, (function(PP) {
          var fP = PP.width,
            GP = PP.height,
            wP = PP.x,
            gP = PP.y;
          return AP.createElement(sP.d, {
            canBegin: IP > 0,
            from: "0px ".concat(-1 === IP ? 1 : IP, "px"),
            to: "".concat(IP, "px 0px"),
            attributeName: "strokeDasharray",
            Yg: TP,
            duration: DP,
            isActive: hP,
            easing: nP
          }, AP.createElement("path", lP({}, (0, SP.b)(JP, !0), {
            className: YP,
            d: yP(wP, gP, fP, GP, HP),
            ref: RP
          })))
        })) : AP.createElement("path", lP({}, (0, SP.b)(JP, !0), {
          className: YP,
          d: yP(vP, zP, xP, LP, HP)
        }))
      }
  },
  8397: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => pP
    });
    var AP = RP(71),
      fP = RP(7159),
      sP = RP(7494),
      SP = RP(8316),
      GP = RP(7247);

    function lP(PP) {
      return lP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, lP(PP)
    }

    function wP() {
      return wP = Object.assign ? Object.assign.bind() : function(PP) {
        for (var JP = 1; JP < arguments.length; JP++) {
          var RP = arguments[JP];
          for (var AP in RP) Object.prototype.hasOwnProperty.call(RP, AP) && (PP[AP] = RP[AP])
        }
        return PP
      }, wP.apply(this, arguments)
    }

    function IP(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function gP(PP) {
      for (var JP = 1; JP < arguments.length; JP++) {
        var RP = null != arguments[JP] ? arguments[JP] : {};
        JP % 2 ? IP(Object(RP), !0).forEach((function(JP) {
          jP(PP, JP, RP[JP])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : IP(Object(RP)).forEach((function(JP) {
          Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
        }))
      }
      return PP
    }

    function jP(PP, JP, RP) {
      return (JP = function(PP) {
        var JP = function(PP, JP) {
          if ("object" != lP(PP) || !PP) return PP;
          var RP = PP[Symbol.toPrimitive];
          if (void 0 !== RP) {
            var AP = RP.call(PP, JP || "default");
            if ("object" != lP(AP)) return AP;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JP ? String : Number)(PP)
        }(PP, "string");
        return "symbol" == lP(JP) ? JP : JP + ""
      }(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }
    var vP = function(PP) {
        var JP = PP.cx,
          RP = PP.cy,
          AP = PP.radius,
          fP = PP.angle,
          sP = PP.sign,
          GP = PP.isExternal,
          lP = PP.cornerRadius,
          wP = PP.cornerIsExternal,
          IP = lP * (GP ? 1 : -1) + AP,
          gP = Math.asin(lP / IP) / SP.e,
          jP = wP ? fP : fP + sP * gP,
          vP = wP ? fP - sP * gP : fP;
        return {
          center: (0, SP.h)(JP, RP, IP, jP),
          circleTangency: (0, SP.h)(JP, RP, AP, jP),
          lineTangency: (0, SP.h)(JP, RP, IP * Math.cos(gP * SP.e), vP),
          yg: gP
        }
      },
      yP = function(PP) {
        var JP = PP.cx,
          RP = PP.cy,
          AP = PP.innerRadius,
          fP = PP.outerRadius,
          sP = PP.startAngle,
          lP = function(PP, JP) {
            return (0, GP.F)(JP - PP) * Math.min(Math.abs(JP - PP), 359.999)
          }(sP, PP.endAngle),
          wP = sP + lP,
          IP = (0, SP.h)(JP, RP, fP, sP),
          gP = (0, SP.h)(JP, RP, fP, wP),
          jP = "M ".concat(IP.x, ",").concat(IP.y, "\n    A ").concat(fP, ",").concat(fP, ",0,\n    ").concat(+(Math.abs(lP) > 180), ",").concat(+(sP > wP), ",\n    ").concat(gP.x, ",").concat(gP.y, "\n  ");
        if (AP > 0) {
          var vP = (0, SP.h)(JP, RP, AP, sP),
            yP = (0, SP.h)(JP, RP, AP, wP);
          jP += "L ".concat(yP.x, ",").concat(yP.y, "\n            A ").concat(AP, ",").concat(AP, ",0,\n            ").concat(+(Math.abs(lP) > 180), ",").concat(+(sP <= wP), ",\n            ").concat(vP.x, ",").concat(vP.y, " Z")
        } else jP += "L ".concat(JP, ",").concat(RP, " Z");
        return jP
      },
      zP = {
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
      pP = function(PP) {
        var JP = gP(gP({}, zP), PP),
          RP = JP.cx,
          SP = JP.cy,
          lP = JP.innerRadius,
          IP = JP.outerRadius,
          jP = JP.cornerRadius,
          pP = JP.forceCornerRadius,
          xP = JP.cornerIsExternal,
          LP = JP.startAngle,
          HP = JP.endAngle,
          ZP = JP.className;
        if (IP < lP || LP === HP) return null;
        var nP, DP = (0, fP.d)("recharts-sector", ZP),
          TP = IP - lP,
          hP = (0, GP.n)(jP, TP, 0, !0);
        return nP = hP > 0 && Math.abs(LP - HP) < 360 ? function(PP) {
          var JP = PP.cx,
            RP = PP.cy,
            AP = PP.innerRadius,
            fP = PP.outerRadius,
            sP = PP.cornerRadius,
            SP = PP.forceCornerRadius,
            lP = PP.cornerIsExternal,
            wP = PP.startAngle,
            IP = PP.endAngle,
            gP = (0, GP.F)(IP - wP),
            jP = vP({
              cx: JP,
              cy: RP,
              radius: fP,
              angle: wP,
              sign: gP,
              cornerRadius: sP,
              cornerIsExternal: lP
            }),
            zP = jP.circleTangency,
            pP = jP.lineTangency,
            xP = jP.yg,
            LP = vP({
              cx: JP,
              cy: RP,
              radius: fP,
              angle: IP,
              sign: -gP,
              cornerRadius: sP,
              cornerIsExternal: lP
            }),
            HP = LP.circleTangency,
            ZP = LP.lineTangency,
            nP = LP.yg,
            DP = lP ? Math.abs(wP - IP) : Math.abs(wP - IP) - xP - nP;
          if (DP < 0) return SP ? "M ".concat(pP.x, ",").concat(pP.y, "\n        a").concat(sP, ",").concat(sP, ",0,0,1,").concat(2 * sP, ",0\n        a").concat(sP, ",").concat(sP, ",0,0,1,").concat(2 * -sP, ",0\n      ") : yP({
            cx: JP,
            cy: RP,
            innerRadius: AP,
            outerRadius: fP,
            startAngle: wP,
            endAngle: IP
          });
          var TP = "M ".concat(pP.x, ",").concat(pP.y, "\n    A").concat(sP, ",").concat(sP, ",0,0,").concat(+(gP < 0), ",").concat(zP.x, ",").concat(zP.y, "\n    A").concat(fP, ",").concat(fP, ",0,").concat(+(DP > 180), ",").concat(+(gP < 0), ",").concat(HP.x, ",").concat(HP.y, "\n    A").concat(sP, ",").concat(sP, ",0,0,").concat(+(gP < 0), ",").concat(ZP.x, ",").concat(ZP.y, "\n  ");
          if (AP > 0) {
            var hP = vP({
                cx: JP,
                cy: RP,
                radius: AP,
                angle: wP,
                sign: gP,
                isExternal: !0,
                cornerRadius: sP,
                cornerIsExternal: lP
              }),
              aP = hP.circleTangency,
              YP = hP.lineTangency,
              iP = hP.yg,
              WP = vP({
                cx: JP,
                cy: RP,
                radius: AP,
                angle: IP,
                sign: -gP,
                isExternal: !0,
                cornerRadius: sP,
                cornerIsExternal: lP
              }),
              mP = WP.circleTangency,
              OP = WP.lineTangency,
              rP = WP.yg,
              XP = lP ? Math.abs(wP - IP) : Math.abs(wP - IP) - iP - rP;
            if (XP < 0 && 0 === sP) return "".concat(TP, "L").concat(JP, ",").concat(RP, "Z");
            TP += "L".concat(OP.x, ",").concat(OP.y, "\n      A").concat(sP, ",").concat(sP, ",0,0,").concat(+(gP < 0), ",").concat(mP.x, ",").concat(mP.y, "\n      A").concat(AP, ",").concat(AP, ",0,").concat(+(XP > 180), ",").concat(+(gP > 0), ",").concat(aP.x, ",").concat(aP.y, "\n      A").concat(sP, ",").concat(sP, ",0,0,").concat(+(gP < 0), ",").concat(YP.x, ",").concat(YP.y, "Z")
          } else TP += "L".concat(JP, ",").concat(RP, "Z");
          return TP
        }({
          cx: RP,
          cy: SP,
          innerRadius: lP,
          outerRadius: IP,
          cornerRadius: Math.min(hP, TP / 2),
          forceCornerRadius: pP,
          cornerIsExternal: xP,
          startAngle: LP,
          endAngle: HP
        }) : yP({
          cx: RP,
          cy: SP,
          innerRadius: lP,
          outerRadius: IP,
          startAngle: LP,
          endAngle: HP
        }), AP.createElement("path", wP({}, (0, sP.b)(JP, !0), {
          className: DP,
          d: nP,
          role: "img"
        }))
      }
  },
  8138: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => KP
    });
    var AP = RP(71),
      fP = RP(8146),
      sP = RP.n(fP);
    Math.abs, Math.atan2;
    const SP = Math.cos,
      GP = (Math.max, Math.min, Math.sin),
      lP = Math.sqrt,
      wP = Math.PI,
      IP = 2 * wP;
    const gP = {
        draw(PP, JP) {
          const RP = lP(JP / wP);
          PP.moveTo(RP, 0), PP.arc(0, 0, RP, 0, IP)
        }
      },
      jP = {
        draw(PP, JP) {
          const RP = lP(JP / 5) / 2;
          PP.moveTo(-3 * RP, -RP), PP.lineTo(-RP, -RP), PP.lineTo(-RP, -3 * RP), PP.lineTo(RP, -3 * RP), PP.lineTo(RP, -RP), PP.lineTo(3 * RP, -RP), PP.lineTo(3 * RP, RP), PP.lineTo(RP, RP), PP.lineTo(RP, 3 * RP), PP.lineTo(-RP, 3 * RP), PP.lineTo(-RP, RP), PP.lineTo(-3 * RP, RP), PP.closePath()
        }
      },
      vP = lP(1 / 3),
      yP = 2 * vP,
      zP = {
        draw(PP, JP) {
          const RP = lP(JP / yP),
            AP = RP * vP;
          PP.moveTo(0, -RP), PP.lineTo(AP, 0), PP.lineTo(0, RP), PP.lineTo(-AP, 0), PP.closePath()
        }
      },
      pP = {
        draw(PP, JP) {
          const RP = lP(JP),
            AP = -RP / 2;
          PP.rect(AP, AP, RP, RP)
        }
      },
      xP = GP(wP / 10) / GP(7 * wP / 10),
      LP = GP(IP / 10) * xP,
      HP = -SP(IP / 10) * xP,
      ZP = {
        draw(PP, JP) {
          const RP = lP(.8908130915292852 * JP),
            AP = LP * RP,
            fP = HP * RP;
          PP.moveTo(0, -RP), PP.lineTo(AP, fP);
          for (let sP = 1; sP < 5; ++sP) {
            const JP = IP * sP / 5,
              lP = SP(JP),
              wP = GP(JP);
            PP.lineTo(wP * RP, -lP * RP), PP.lineTo(lP * AP - wP * fP, wP * AP + lP * fP)
          }
          PP.closePath()
        }
      },
      nP = lP(3),
      DP = {
        draw(PP, JP) {
          const RP = -lP(JP / (3 * nP));
          PP.moveTo(0, 2 * RP), PP.lineTo(-nP * RP, -RP), PP.lineTo(nP * RP, -RP), PP.closePath()
        }
      },
      TP = -.5,
      hP = lP(3) / 2,
      aP = 1 / lP(12),
      YP = 3 * (aP / 2 + 1),
      iP = {
        draw(PP, JP) {
          const RP = lP(JP / YP),
            AP = RP / 2,
            fP = RP * aP,
            sP = AP,
            SP = RP * aP + RP,
            GP = -sP,
            wP = SP;
          PP.moveTo(AP, fP), PP.lineTo(sP, SP), PP.lineTo(GP, wP), PP.lineTo(TP * AP - hP * fP, hP * AP + TP * fP), PP.lineTo(TP * sP - hP * SP, hP * sP + TP * SP), PP.lineTo(TP * GP - hP * wP, hP * GP + TP * wP), PP.lineTo(TP * AP + hP * fP, TP * fP - hP * AP), PP.lineTo(TP * sP + hP * SP, TP * SP - hP * sP), PP.lineTo(TP * GP + hP * wP, TP * wP - hP * GP), PP.closePath()
        }
      };
    var WP = RP(8185),
      mP = RP(8191);
    lP(3), lP(3);
    var OP = RP(7159),
      rP = RP(7494);

    function XP(PP) {
      return XP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, XP(PP)
    }
    var oP = ["type", "size", "sizeType"];

    function NP() {
      return NP = Object.assign ? Object.assign.bind() : function(PP) {
        for (var JP = 1; JP < arguments.length; JP++) {
          var RP = arguments[JP];
          for (var AP in RP) Object.prototype.hasOwnProperty.call(RP, AP) && (PP[AP] = RP[AP])
        }
        return PP
      }, NP.apply(this, arguments)
    }

    function cP(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function FP(PP) {
      for (var JP = 1; JP < arguments.length; JP++) {
        var RP = null != arguments[JP] ? arguments[JP] : {};
        JP % 2 ? cP(Object(RP), !0).forEach((function(JP) {
          kP(PP, JP, RP[JP])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : cP(Object(RP)).forEach((function(JP) {
          Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
        }))
      }
      return PP
    }

    function kP(PP, JP, RP) {
      return (JP = function(PP) {
        var JP = function(PP, JP) {
          if ("object" != XP(PP) || !PP) return PP;
          var RP = PP[Symbol.toPrimitive];
          if (void 0 !== RP) {
            var AP = RP.call(PP, JP || "default");
            if ("object" != XP(AP)) return AP;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JP ? String : Number)(PP)
        }(PP, "string");
        return "symbol" == XP(JP) ? JP : JP + ""
      }(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }

    function qP(PP, JP) {
      if (null == PP) return {};
      var RP, AP, fP = function(PP, JP) {
        if (null == PP) return {};
        var RP = {};
        for (var AP in PP)
          if (Object.prototype.hasOwnProperty.call(PP, AP)) {
            if (JP.indexOf(AP) >= 0) continue;
            RP[AP] = PP[AP]
          } return RP
      }(PP, JP);
      if (Object.getOwnPropertySymbols) {
        var sP = Object.getOwnPropertySymbols(PP);
        for (AP = 0; AP < sP.length; AP++) RP = sP[AP], JP.indexOf(RP) >= 0 || Object.prototype.propertyIsEnumerable.call(PP, RP) && (fP[RP] = PP[RP])
      }
      return fP
    }
    var eP = {
        symbolCircle: gP,
        symbolCross: jP,
        symbolDiamond: zP,
        symbolSquare: pP,
        symbolStar: ZP,
        symbolTriangle: DP,
        symbolWye: iP
      },
      dP = Math.PI / 180,
      KP = function(PP) {
        var JP = PP.type,
          RP = void 0 === JP ? "circle" : JP,
          fP = PP.size,
          SP = void 0 === fP ? 64 : fP,
          GP = PP.sizeType,
          lP = void 0 === GP ? "area" : GP,
          wP = FP(FP({}, qP(PP, oP)), {}, {
            type: RP,
            size: SP,
            sizeType: lP
          }),
          IP = wP.className,
          jP = wP.cx,
          vP = wP.cy,
          yP = (0, rP.b)(wP, !0);
        return jP === +jP && vP === +vP && SP === +SP ? AP.createElement("path", NP({}, yP, {
          className: (0, OP.d)("recharts-symbols", IP),
          transform: "translate(".concat(jP, ", ").concat(vP, ")"),
          d: function() {
            var PP = function(PP) {
                var JP = "symbol".concat(sP()(PP));
                return eP[JP] || gP
              }(RP),
              JP = function(PP, JP) {
                let RP = null,
                  AP = (0, mP.e)(fP);

                function fP() {
                  let fP;
                  if (RP || (RP = fP = AP()), PP.apply(this, arguments).draw(RP, +JP.apply(this, arguments)), fP) return RP = null, fP + "" || null
                }
                return PP = "function" === typeof PP ? PP : (0, WP.d)(PP || gP), JP = "function" === typeof JP ? JP : (0, WP.d)(void 0 === JP ? 64 : +JP), fP.type = function(JP) {
                  return arguments.length ? (PP = "function" === typeof JP ? JP : (0, WP.d)(JP), fP) : PP
                }, fP.size = function(PP) {
                  return arguments.length ? (JP = "function" === typeof PP ? PP : (0, WP.d)(+PP), fP) : JP
                }, fP.context = function(PP) {
                  return arguments.length ? (RP = null == PP ? null : PP, fP) : RP
                }, fP
              }().type(PP).size(function(PP, JP, RP) {
                if ("area" === JP) return PP;
                switch (RP) {
                  case "cross":
                    return 5 * PP * PP / 9;
                  case "diamond":
                    return .5 * PP * PP / Math.sqrt(3);
                  case "square":
                    return PP * PP;
                  case "star":
                    var AP = 18 * dP;
                    return 1.25 * PP * PP * (Math.tan(AP) - Math.tan(2 * AP) * Math.pow(Math.tan(AP), 2));
                  case "triangle":
                    return Math.sqrt(3) * PP * PP / 4;
                  case "wye":
                    return (21 - 10 * Math.sqrt(3)) * PP * PP / 8;
                  default:
                    return Math.PI * PP * PP / 4
                }
              }(SP, lP, RP));
            return JP()
          }()
        })) : null
      };
    KP.registerSymbol = function(PP, JP) {
      eP["symbol".concat(sP()(PP))] = JP
    }
  },
  8380: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => kP,
      h: () => CP,
      k: () => qP,
      o: () => eP,
      q: () => dP
    });
    var AP = RP(71),
      fP = RP(7331),
      sP = RP.n(fP),
      SP = RP(8383),
      GP = RP.n(SP),
      lP = RP(8394),
      wP = RP.n(lP),
      IP = RP(8290),
      gP = RP.n(IP),
      jP = RP(8201),
      vP = RP(7159),
      yP = RP(8210),
      zP = RP(7494);

    function pP(PP) {
      return pP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, pP(PP)
    }

    function xP() {
      return xP = Object.assign ? Object.assign.bind() : function(PP) {
        for (var JP = 1; JP < arguments.length; JP++) {
          var RP = arguments[JP];
          for (var AP in RP) Object.prototype.hasOwnProperty.call(RP, AP) && (PP[AP] = RP[AP])
        }
        return PP
      }, xP.apply(this, arguments)
    }

    function LP(PP, JP) {
      return function(PP) {
        if (Array.isArray(PP)) return PP
      }(PP) || function(PP, JP) {
        var RP = null == PP ? null : "undefined" != typeof Symbol && PP[Symbol.iterator] || PP["@@iterator"];
        if (null != RP) {
          var AP, fP, sP, SP, GP = [],
            lP = !0,
            wP = !1;
          try {
            if (sP = (RP = RP.call(PP)).next, 0 === JP) {
              if (Object(RP) !== RP) return;
              lP = !1
            } else
              for (; !(lP = (AP = sP.call(RP)).done) && (GP.push(AP.value), GP.length !== JP); lP = !0);
          } catch (PP) {
            wP = !0, fP = PP
          } finally {
            try {
              if (!lP && null != RP.return && (SP = RP.return(), Object(SP) !== SP)) return
            } finally {
              if (wP) throw fP
            }
          }
          return GP
        }
      }(PP, JP) || function(PP, JP) {
        if (!PP) return;
        if ("string" === typeof PP) return HP(PP, JP);
        var RP = Object.prototype.toString.call(PP).slice(8, -1);
        "Object" === RP && PP.constructor && (RP = PP.constructor.name);
        if ("Map" === RP || "Set" === RP) return Array.from(PP);
        if ("Arguments" === RP || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(RP)) return HP(PP, JP)
      }(PP, JP) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function HP(PP, JP) {
      (null == JP || JP > PP.length) && (JP = PP.length);
      for (var RP = 0, AP = new Array(JP); RP < JP; RP++) AP[RP] = PP[RP];
      return AP
    }

    function ZP(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function nP(PP) {
      for (var JP = 1; JP < arguments.length; JP++) {
        var RP = null != arguments[JP] ? arguments[JP] : {};
        JP % 2 ? ZP(Object(RP), !0).forEach((function(JP) {
          DP(PP, JP, RP[JP])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : ZP(Object(RP)).forEach((function(JP) {
          Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
        }))
      }
      return PP
    }

    function DP(PP, JP, RP) {
      return (JP = function(PP) {
        var JP = function(PP, JP) {
          if ("object" != pP(PP) || !PP) return PP;
          var RP = PP[Symbol.toPrimitive];
          if (void 0 !== RP) {
            var AP = RP.call(PP, JP || "default");
            if ("object" != pP(AP)) return AP;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JP ? String : Number)(PP)
        }(PP, "string");
        return "symbol" == pP(JP) ? JP : JP + ""
      }(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }
    var TP = function(PP, JP, RP, AP, fP) {
        var sP, SP = RP - AP;
        return sP = "M ".concat(PP, ",").concat(JP), sP += "L ".concat(PP + RP, ",").concat(JP), sP += "L ".concat(PP + RP - SP / 2, ",").concat(JP + fP), sP += "L ".concat(PP + RP - SP / 2 - AP, ",").concat(JP + fP), sP += "L ".concat(PP, ",").concat(JP, " Z")
      },
      hP = {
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
      aP = function(PP) {
        var JP = nP(nP({}, hP), PP),
          RP = (0, AP.useRef)(),
          fP = LP((0, AP.useState)(-1), 2),
          sP = fP[0],
          SP = fP[1];
        (0, AP.useEffect)((function() {
          if (RP.current && RP.current.getTotalLength) try {
            var PP = RP.current.getTotalLength();
            PP && SP(PP)
          } catch (JP) {}
        }), []);
        var GP = JP.x,
          lP = JP.y,
          wP = JP.upperWidth,
          IP = JP.lowerWidth,
          gP = JP.height,
          jP = JP.className,
          pP = JP.animationEasing,
          HP = JP.animationDuration,
          ZP = JP.animationBegin,
          DP = JP.isUpdateAnimationActive;
        if (GP !== +GP || lP !== +lP || wP !== +wP || IP !== +IP || gP !== +gP || 0 === wP && 0 === IP || 0 === gP) return null;
        var aP = (0, vP.d)("recharts-trapezoid", jP);
        return DP ? AP.createElement(yP.d, {
          canBegin: sP > 0,
          from: {
            upperWidth: 0,
            lowerWidth: 0,
            height: gP,
            x: GP,
            y: lP
          },
          to: {
            upperWidth: wP,
            lowerWidth: IP,
            height: gP,
            x: GP,
            y: lP
          },
          duration: HP,
          animationEasing: pP,
          isActive: DP
        }, (function(PP) {
          var fP = PP.upperWidth,
            SP = PP.lowerWidth,
            GP = PP.height,
            lP = PP.x,
            wP = PP.y;
          return AP.createElement(yP.d, {
            canBegin: sP > 0,
            from: "0px ".concat(-1 === sP ? 1 : sP, "px"),
            to: "".concat(sP, "px 0px"),
            attributeName: "strokeDasharray",
            Yg: ZP,
            duration: HP,
            easing: pP
          }, AP.createElement("path", xP({}, (0, zP.b)(JP, !0), {
            className: aP,
            d: TP(lP, wP, fP, SP, GP),
            ref: RP
          })))
        })) : AP.createElement("g", null, AP.createElement("path", xP({}, (0, zP.b)(JP, !0), {
          className: aP,
          d: TP(GP, lP, wP, IP, gP)
        })))
      },
      YP = RP(8397),
      iP = RP(8051),
      WP = RP(8138),
      mP = ["option", "shapeType", "propTransformer", "activeClassName", "isActive"];

    function OP(PP) {
      return OP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, OP(PP)
    }

    function rP(PP, JP) {
      if (null == PP) return {};
      var RP, AP, fP = function(PP, JP) {
        if (null == PP) return {};
        var RP = {};
        for (var AP in PP)
          if (Object.prototype.hasOwnProperty.call(PP, AP)) {
            if (JP.indexOf(AP) >= 0) continue;
            RP[AP] = PP[AP]
          } return RP
      }(PP, JP);
      if (Object.getOwnPropertySymbols) {
        var sP = Object.getOwnPropertySymbols(PP);
        for (AP = 0; AP < sP.length; AP++) RP = sP[AP], JP.indexOf(RP) >= 0 || Object.prototype.propertyIsEnumerable.call(PP, RP) && (fP[RP] = PP[RP])
      }
      return fP
    }

    function XP(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function oP(PP) {
      for (var JP = 1; JP < arguments.length; JP++) {
        var RP = null != arguments[JP] ? arguments[JP] : {};
        JP % 2 ? XP(Object(RP), !0).forEach((function(JP) {
          NP(PP, JP, RP[JP])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : XP(Object(RP)).forEach((function(JP) {
          Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
        }))
      }
      return PP
    }

    function NP(PP, JP, RP) {
      return (JP = function(PP) {
        var JP = function(PP, JP) {
          if ("object" != OP(PP) || !PP) return PP;
          var RP = PP[Symbol.toPrimitive];
          if (void 0 !== RP) {
            var AP = RP.call(PP, JP || "default");
            if ("object" != OP(AP)) return AP;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JP ? String : Number)(PP)
        }(PP, "string");
        return "symbol" == OP(JP) ? JP : JP + ""
      }(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }

    function cP(PP, JP) {
      return oP(oP({}, JP), PP)
    }

    function FP(PP) {
      var JP = PP.shapeType,
        RP = PP.elementProps;
      switch (JP) {
        case "rectangle":
          return AP.createElement(jP.d, RP);
        case "trapezoid":
          return AP.createElement(aP, RP);
        case "sector":
          return AP.createElement(YP.b, RP);
        case "symbols":
          if (function(PP) {
              return "symbols" === PP
            }(JP)) return AP.createElement(WP.c, RP);
          break;
        default:
          return null
      }
    }

    function kP(PP) {
      var JP, RP = PP.option,
        fP = PP.shapeType,
        SP = PP.propTransformer,
        lP = void 0 === SP ? cP : SP,
        IP = PP.activeClassName,
        gP = void 0 === IP ? "recharts-active-shape" : IP,
        jP = PP.isActive,
        vP = rP(PP, mP);
      if ((0, AP.isValidElement)(RP)) JP = (0, AP.cloneElement)(RP, oP(oP({}, vP), function(PP) {
        return (0, AP.isValidElement)(PP) ? PP.props : PP
      }(RP)));
      else if (sP()(RP)) JP = RP(vP);
      else if (GP()(RP) && !wP()(RP)) {
        var yP = lP(RP, vP);
        JP = AP.createElement(FP, {
          shapeType: fP,
          elementProps: yP
        })
      } else {
        var zP = vP;
        JP = AP.createElement(FP, {
          shapeType: fP,
          elementProps: zP
        })
      }
      return jP ? AP.createElement(iP.d, {
        className: gP
      }, JP) : JP
    }

    function qP(PP, JP) {
      return null != JP && "trapezoids" in PP.props
    }

    function eP(PP, JP) {
      return null != JP && "sectors" in PP.props
    }

    function dP(PP, JP) {
      return null != JP && "points" in PP.props
    }

    function KP(PP, JP) {
      var RP, AP, fP = PP.x === (null === JP || void 0 === JP || null === (RP = JP.labelViewBox) || void 0 === RP ? void 0 : RP.x) || PP.x === JP.x,
        sP = PP.y === (null === JP || void 0 === JP || null === (AP = JP.labelViewBox) || void 0 === AP ? void 0 : AP.y) || PP.y === JP.y;
      return fP && sP
    }

    function BP(PP, JP) {
      var RP = PP.endAngle === JP.endAngle,
        AP = PP.startAngle === JP.startAngle;
      return RP && AP
    }

    function QP(PP, JP) {
      var RP = PP.x === JP.x,
        AP = PP.y === JP.y,
        fP = PP.z === JP.z;
      return RP && AP && fP
    }

    function CP(PP) {
      var JP = PP.activeTooltipItem,
        RP = PP.graphicalItem,
        AP = PP.itemData,
        fP = function(PP, JP) {
          var RP;
          return qP(PP, JP) ? RP = "trapezoids" : eP(PP, JP) ? RP = "sectors" : dP(PP, JP) && (RP = "points"), RP
        }(RP, JP),
        sP = function(PP, JP) {
          var RP, AP;
          return qP(PP, JP) ? null === (RP = JP.tooltipPayload) || void 0 === RP || null === (RP = RP[0]) || void 0 === RP || null === (RP = RP.payload) || void 0 === RP ? void 0 : RP.payload : eP(PP, JP) ? null === (AP = JP.tooltipPayload) || void 0 === AP || null === (AP = AP[0]) || void 0 === AP || null === (AP = AP.payload) || void 0 === AP ? void 0 : AP.payload : dP(PP, JP) ? JP.payload : {}
        }(RP, JP),
        SP = AP.filter((function(PP, AP) {
          var SP = gP()(sP, PP),
            GP = RP.props[fP].filter((function(PP) {
              var AP = function(PP, JP) {
                var RP;
                return qP(PP, JP) ? RP = KP : eP(PP, JP) ? RP = BP : dP(PP, JP) && (RP = QP), RP
              }(RP, JP);
              return AP(PP, JP)
            })),
            lP = RP.props[fP].indexOf(GP[GP.length - 1]);
          return SP && AP === lP
        }));
      return AP.indexOf(SP[SP.length - 1])
    }
  },
  8328: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => nP,
      h: () => xP,
      k: () => DP,
      l: () => HP,
      n: () => LP
    });
    var AP = RP(8334),
      fP = RP.n(AP),
      sP = RP(8345),
      SP = RP.n(sP),
      GP = RP(8219),
      lP = RP(7494),
      wP = RP(7247),
      IP = RP(8361);

    function gP(PP) {
      return gP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, gP(PP)
    }

    function jP(PP, JP) {
      for (var RP = 0; RP < JP.length; RP++) {
        var AP = JP[RP];
        AP.enumerable = AP.enumerable || !1, AP.configurable = !0, "value" in AP && (AP.writable = !0), Object.defineProperty(PP, pP(AP.key), AP)
      }
    }

    function vP(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function yP(PP) {
      for (var JP = 1; JP < arguments.length; JP++) {
        var RP = null != arguments[JP] ? arguments[JP] : {};
        JP % 2 ? vP(Object(RP), !0).forEach((function(JP) {
          zP(PP, JP, RP[JP])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : vP(Object(RP)).forEach((function(JP) {
          Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
        }))
      }
      return PP
    }

    function zP(PP, JP, RP) {
      return (JP = pP(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }

    function pP(PP) {
      var JP = function(PP, JP) {
        if ("object" != gP(PP) || !PP) return PP;
        var RP = PP[Symbol.toPrimitive];
        if (void 0 !== RP) {
          var AP = RP.call(PP, JP || "default");
          if ("object" != gP(AP)) return AP;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === JP ? String : Number)(PP)
      }(PP, "string");
      return "symbol" == gP(JP) ? JP : JP + ""
    }
    var xP = function(PP, JP, RP, AP, fP) {
        var sP = PP.width,
          SP = PP.height,
          gP = PP.layout,
          jP = PP.children,
          vP = Object.keys(JP),
          pP = {
            left: RP.left,
            leftMirror: RP.left,
            right: sP - RP.right,
            rightMirror: sP - RP.right,
            top: RP.top,
            topMirror: RP.top,
            bottom: SP - RP.bottom,
            bottomMirror: SP - RP.bottom
          },
          xP = !!(0, lP.g)(jP, IP.e);
        return vP.reduce((function(sP, SP) {
          var lP, IP, jP, vP, LP, HP = JP[SP],
            ZP = HP.orientation,
            nP = HP.domain,
            DP = HP.padding,
            TP = void 0 === DP ? {} : DP,
            hP = HP.mirror,
            aP = HP.reversed,
            YP = "".concat(ZP).concat(hP ? "Mirror" : "");
          if ("number" === HP.type && ("gap" === HP.padding || "no-gap" === HP.padding)) {
            var iP = nP[1] - nP[0],
              WP = 1 / 0,
              mP = HP.categoricalDomain.sort(wP.c);
            if (mP.forEach((function(PP, JP) {
                JP > 0 && (WP = Math.min((PP || 0) - (mP[JP - 1] || 0), WP))
              })), Number.isFinite(WP)) {
              var OP = WP / iP,
                rP = "vertical" === HP.layout ? RP.height : RP.width;
              if ("gap" === HP.padding && (lP = OP * rP / 2), "no-gap" === HP.padding) {
                var XP = (0, wP.n)(PP.barCategoryGap, OP * rP),
                  oP = OP * rP / 2;
                lP = oP - XP - (oP - XP) / rP * XP
              }
            }
          }
          IP = "xAxis" === AP ? [RP.left + (TP.left || 0) + (lP || 0), RP.left + RP.width - (TP.right || 0) - (lP || 0)] : "yAxis" === AP ? "horizontal" === gP ? [RP.top + RP.height - (TP.bottom || 0), RP.top + (TP.top || 0)] : [RP.top + (TP.top || 0) + (lP || 0), RP.top + RP.height - (TP.bottom || 0) - (lP || 0)] : HP.range, aP && (IP = [IP[1], IP[0]]);
          var NP = (0, GP.lb)(HP, fP, xP),
            cP = NP.scale,
            FP = NP.realScaleType;
          cP.domain(nP).range(IP), (0, GP.j)(cP);
          var kP = (0, GP.ab)(cP, yP(yP({}, HP), {}, {
            realScaleType: FP
          }));
          "xAxis" === AP ? (LP = "top" === ZP && !hP || "bottom" === ZP && hP, jP = RP.left, vP = pP[YP] - LP * HP.height) : "yAxis" === AP && (LP = "left" === ZP && !hP || "right" === ZP && hP, jP = pP[YP] - LP * HP.width, vP = RP.top);
          var qP = yP(yP(yP({}, HP), kP), {}, {
            realScaleType: FP,
            x: jP,
            y: vP,
            scale: cP,
            width: "xAxis" === AP ? RP.width : HP.width,
            height: "yAxis" === AP ? RP.height : HP.height
          });
          return qP.bandSize = (0, GP.q)(qP, kP), HP.hide || "xAxis" !== AP ? HP.hide || (pP[YP] += (LP ? -1 : 1) * qP.width) : pP[YP] += (LP ? -1 : 1) * qP.height, yP(yP({}, sP), {}, zP({}, SP, qP))
        }), {})
      },
      LP = function(PP, JP) {
        var RP = PP.x,
          AP = PP.y,
          fP = JP.x,
          sP = JP.y;
        return {
          x: Math.min(RP, fP),
          y: Math.min(AP, sP),
          width: Math.abs(fP - RP),
          height: Math.abs(sP - AP)
        }
      },
      HP = function(PP) {
        var JP = PP.x1,
          RP = PP.y1,
          AP = PP.x2,
          fP = PP.y2;
        return LP({
          x: JP,
          y: RP
        }, {
          x: AP,
          y: fP
        })
      },
      ZP = function() {
        function PP(JP) {
          ! function(PP, JP) {
            if (!(PP instanceof JP)) throw new TypeError("Cannot call a class as a function")
          }(this, PP), this.scale = JP
        }
        return JP = PP, RP = [{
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
          value: function(PP) {
            var JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              RP = JP.bandAware,
              AP = JP.position;
            if (void 0 !== PP) {
              if (AP) switch (AP) {
                case "start":
                default:
                  return this.scale(PP);
                case "middle":
                  var fP = this.bandwidth ? this.bandwidth() / 2 : 0;
                  return this.scale(PP) + fP;
                case "end":
                  var sP = this.bandwidth ? this.bandwidth() : 0;
                  return this.scale(PP) + sP
              }
              if (RP) {
                var SP = this.bandwidth ? this.bandwidth() / 2 : 0;
                return this.scale(PP) + SP
              }
              return this.scale(PP)
            }
          }
        }, {
          key: "isInRange",
          value: function(PP) {
            var JP = this.range(),
              RP = JP[0],
              AP = JP[JP.length - 1];
            return RP <= AP ? PP >= RP && PP <= AP : PP >= AP && PP <= RP
          }
        }], AP = [{
          key: "create",
          value: function(JP) {
            return new PP(JP)
          }
        }], RP && jP(JP.prototype, RP), AP && jP(JP, AP), Object.defineProperty(JP, "prototype", {
          writable: !1
        }), JP;
        var JP, RP, AP
      }();
    zP(ZP, "EPS", 1e-4);
    var nP = function(PP) {
      var JP = Object.keys(PP).reduce((function(JP, RP) {
        return yP(yP({}, JP), {}, zP({}, RP, ZP.create(PP[RP])))
      }), {});
      return yP(yP({}, JP), {}, {
        apply: function(PP) {
          var RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            AP = RP.bandAware,
            sP = RP.position;
          return fP()(PP, (function(PP, RP) {
            return JP[RP].apply(PP, {
              bandAware: AP,
              position: sP
            })
          }))
        },
        isInRange: function(PP) {
          return SP()(PP, (function(PP, RP) {
            return JP[RP].isInRange(PP)
          }))
        }
      })
    };
    var DP = function(PP) {
      var JP = PP.width,
        RP = PP.height,
        AP = function(PP) {
          return (PP % 180 + 180) % 180
        }(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0),
        fP = AP * Math.PI / 180,
        sP = Math.atan(RP / JP),
        SP = fP > sP && fP < Math.PI - sP ? RP / Math.sin(fP) : JP / Math.cos(fP);
      return Math.abs(SP)
    }
  },
  8219: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => cS,
      f: () => rS,
      j: () => US,
      n: () => QS,
      o: () => tS,
      q: () => wG,
      u: () => NS,
      x: () => oS,
      B: () => AG,
      F: () => RG,
      H: () => JG,
      I: () => dS,
      M: () => OS,
      P: () => qS,
      T: () => sG,
      W: () => XS,
      X: () => uS,
      Y: () => fG,
      $: () => KS,
      ab: () => PG,
      bb: () => gG,
      db: () => mS,
      fb: () => eS,
      gb: () => IG,
      jb: () => kS,
      lb: () => CS,
      mb: () => lG,
      qb: () => bS
    });
    var AP = {};
    RP.r(AP), RP.d(AP, {
      scaleBand: () => fP.c,
      scaleDiverging: () => gs,
      scaleDivergingLog: () => vs,
      scaleDivergingPow: () => zs,
      scaleDivergingSqrt: () => ps,
      scaleDivergingSymlog: () => ys,
      scaleIdentity: () => tJ,
      scaleImplicit: () => wR.e,
      scaleLinear: () => UJ,
      scaleLog: () => fR,
      scaleOrdinal: () => wR.d,
      scalePoint: () => fP.g,
      scalePow: () => yR,
      scaleQuantile: () => YR,
      scaleQuantize: () => iR,
      scaleRadial: () => xR,
      scaleSequential: () => fs,
      scaleSequentialLog: () => ss,
      scaleSequentialPow: () => Gs,
      scaleSequentialQuantile: () => ws,
      scaleSequentialSqrt: () => ls,
      scaleSequentialSymlog: () => Ss,
      scaleSqrt: () => zR,
      scaleSymlog: () => lR,
      scaleThreshold: () => WR,
      scaleTime: () => uf,
      scaleUtc: () => Ps,
      tickFormat: () => CJ
    });
    var fP = RP(8226);
    const sP = Math.sqrt(50),
      SP = Math.sqrt(10),
      GP = Math.sqrt(2);

    function lP(PP, JP, RP) {
      const AP = (JP - PP) / Math.max(0, RP),
        fP = Math.floor(Math.log10(AP)),
        wP = AP / Math.pow(10, fP),
        IP = wP >= sP ? 10 : wP >= SP ? 5 : wP >= GP ? 2 : 1;
      let gP, jP, vP;
      return fP < 0 ? (vP = Math.pow(10, -fP) / IP, gP = Math.round(PP * vP), jP = Math.round(JP * vP), gP / vP < PP && ++gP, jP / vP > JP && --jP, vP = -vP) : (vP = Math.pow(10, fP) * IP, gP = Math.round(PP / vP), jP = Math.round(JP / vP), gP * vP < PP && ++gP, jP * vP > JP && --jP), jP < gP && .5 <= RP && RP < 2 ? lP(PP, JP, 2 * RP) : [gP, jP, vP]
    }

    function wP(PP, JP, RP) {
      if (!((RP = +RP) > 0)) return [];
      if ((PP = +PP) === (JP = +JP)) return [PP];
      const AP = JP < PP,
        [fP, sP, SP] = AP ? lP(JP, PP, RP) : lP(PP, JP, RP);
      if (!(sP >= fP)) return [];
      const GP = sP - fP + 1,
        wP = new Array(GP);
      if (AP)
        if (SP < 0)
          for (let lP = 0; lP < GP; ++lP) wP[lP] = (sP - lP) / -SP;
        else
          for (let lP = 0; lP < GP; ++lP) wP[lP] = (sP - lP) * SP;
      else if (SP < 0)
        for (let lP = 0; lP < GP; ++lP) wP[lP] = (fP + lP) / -SP;
      else
        for (let lP = 0; lP < GP; ++lP) wP[lP] = (fP + lP) * SP;
      return wP
    }

    function IP(PP, JP, RP) {
      return lP(PP = +PP, JP = +JP, RP = +RP)[2]
    }

    function gP(PP, JP, RP) {
      RP = +RP;
      const AP = (JP = +JP) < (PP = +PP),
        fP = AP ? IP(JP, PP, RP) : IP(PP, JP, RP);
      return (AP ? -1 : 1) * (fP < 0 ? 1 / -fP : fP)
    }

    function jP(PP, JP) {
      return null == PP || null == JP ? NaN : PP < JP ? -1 : PP > JP ? 1 : PP >= JP ? 0 : NaN
    }

    function vP(PP, JP) {
      return null == PP || null == JP ? NaN : JP < PP ? -1 : JP > PP ? 1 : JP >= PP ? 0 : NaN
    }

    function yP(PP) {
      let JP, RP, AP;

      function fP(PP, AP) {
        let fP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          sP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : PP.length;
        if (fP < sP) {
          if (0 !== JP(AP, AP)) return sP;
          do {
            const JP = fP + sP >>> 1;
            RP(PP[JP], AP) < 0 ? fP = JP + 1 : sP = JP
          } while (fP < sP)
        }
        return fP
      }
      return 2 !== PP.length ? (JP = jP, RP = (JP, RP) => jP(PP(JP), RP), AP = (JP, RP) => PP(JP) - RP) : (JP = PP === jP || PP === vP ? PP : zP, RP = PP, AP = PP), {
        left: fP,
        center: function(PP, JP) {
          let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
          const sP = fP(PP, JP, RP, (arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : PP.length) - 1);
          return sP > RP && AP(PP[sP - 1], JP) > -AP(PP[sP], JP) ? sP - 1 : sP
        },
        right: function(PP, AP) {
          let fP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            sP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : PP.length;
          if (fP < sP) {
            if (0 !== JP(AP, AP)) return sP;
            do {
              const JP = fP + sP >>> 1;
              RP(PP[JP], AP) <= 0 ? fP = JP + 1 : sP = JP
            } while (fP < sP)
          }
          return fP
        }
      }
    }

    function zP() {
      return 0
    }

    function pP(PP) {
      return null === PP ? NaN : +PP
    }
    const xP = yP(jP),
      LP = xP.right,
      HP = (xP.left, yP(pP).center, LP);

    function ZP(PP, JP, RP) {
      PP.prototype = JP.prototype = RP, RP.constructor = PP
    }

    function nP(PP, JP) {
      var RP = Object.create(PP.prototype);
      for (var AP in JP) RP[AP] = JP[AP];
      return RP
    }

    function DP() {}
    var TP = .7,
      hP = 1 / TP,
      aP = "\\s*([+-]?\\d+)\\s*",
      YP = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",
      iP = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",
      WP = /^#([0-9a-f]{3,8})$/,
      mP = new RegExp(`^rgb\\(${aP},${aP},${aP}\\)$`),
      OP = new RegExp(`^rgb\\(${iP},${iP},${iP}\\)$`),
      rP = new RegExp(`^rgba\\(${aP},${aP},${aP},${YP}\\)$`),
      XP = new RegExp(`^rgba\\(${iP},${iP},${iP},${YP}\\)$`),
      oP = new RegExp(`^hsl\\(${YP},${iP},${iP}\\)$`),
      NP = new RegExp(`^hsla\\(${YP},${iP},${iP},${YP}\\)$`),
      cP = {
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

    function FP() {
      return this.rgb().formatHex()
    }

    function kP() {
      return this.rgb().formatRgb()
    }

    function qP(PP) {
      var JP, RP;
      return PP = (PP + "").trim().toLowerCase(), (JP = WP.exec(PP)) ? (RP = JP[1].length, JP = parseInt(JP[1], 16), 6 === RP ? eP(JP) : 3 === RP ? new BP(JP >> 8 & 15 | JP >> 4 & 240, JP >> 4 & 15 | 240 & JP, (15 & JP) << 4 | 15 & JP, 1) : 8 === RP ? dP(JP >> 24 & 255, JP >> 16 & 255, JP >> 8 & 255, (255 & JP) / 255) : 4 === RP ? dP(JP >> 12 & 15 | JP >> 8 & 240, JP >> 8 & 15 | JP >> 4 & 240, JP >> 4 & 15 | 240 & JP, ((15 & JP) << 4 | 15 & JP) / 255) : null) : (JP = mP.exec(PP)) ? new BP(JP[1], JP[2], JP[3], 1) : (JP = OP.exec(PP)) ? new BP(255 * JP[1] / 100, 255 * JP[2] / 100, 255 * JP[3] / 100, 1) : (JP = rP.exec(PP)) ? dP(JP[1], JP[2], JP[3], JP[4]) : (JP = XP.exec(PP)) ? dP(255 * JP[1] / 100, 255 * JP[2] / 100, 255 * JP[3] / 100, JP[4]) : (JP = oP.exec(PP)) ? bP(JP[1], JP[2] / 100, JP[3] / 100, 1) : (JP = NP.exec(PP)) ? bP(JP[1], JP[2] / 100, JP[3] / 100, JP[4]) : cP.hasOwnProperty(PP) ? eP(cP[PP]) : "transparent" === PP ? new BP(NaN, NaN, NaN, 0) : null
    }

    function eP(PP) {
      return new BP(PP >> 16 & 255, PP >> 8 & 255, 255 & PP, 1)
    }

    function dP(PP, JP, RP, AP) {
      return AP <= 0 && (PP = JP = RP = NaN), new BP(PP, JP, RP, AP)
    }

    function KP(PP, JP, RP, AP) {
      return 1 === arguments.length ? ((fP = PP) instanceof DP || (fP = qP(fP)), fP ? new BP((fP = fP.rgb()).r, fP.g, fP.b, fP.opacity) : new BP) : new BP(PP, JP, RP, null == AP ? 1 : AP);
      var fP
    }

    function BP(PP, JP, RP, AP) {
      this.r = +PP, this.g = +JP, this.b = +RP, this.opacity = +AP
    }

    function QP() {
      return `#${tP(this.r)}${tP(this.g)}${tP(this.b)}`
    }

    function CP() {
      const PP = MP(this.opacity);
      return `${1===PP?"rgb(":"rgba("}${UP(this.r)}, ${UP(this.g)}, ${UP(this.b)}${1===PP?")":`, ${PP})`}`
    }

    function MP(PP) {
      return isNaN(PP) ? 1 : Math.max(0, Math.min(1, PP))
    }

    function UP(PP) {
      return Math.max(0, Math.min(255, Math.round(PP) || 0))
    }

    function tP(PP) {
      return ((PP = UP(PP)) < 16 ? "0" : "") + PP.toString(16)
    }

    function bP(PP, JP, RP, AP) {
      return AP <= 0 ? PP = JP = RP = NaN : RP <= 0 || RP >= 1 ? PP = JP = NaN : JP <= 0 && (PP = NaN), new EP(PP, JP, RP, AP)
    }

    function VP(PP) {
      if (PP instanceof EP) return new EP(PP.h, PP.s, PP.l, PP.opacity);
      if (PP instanceof DP || (PP = qP(PP)), !PP) return new EP;
      if (PP instanceof EP) return PP;
      var JP = (PP = PP.rgb()).r / 255,
        RP = PP.g / 255,
        AP = PP.b / 255,
        fP = Math.min(JP, RP, AP),
        sP = Math.max(JP, RP, AP),
        SP = NaN,
        GP = sP - fP,
        lP = (sP + fP) / 2;
      return GP ? (SP = JP === sP ? (RP - AP) / GP + 6 * (RP < AP) : RP === sP ? (AP - JP) / GP + 2 : (JP - RP) / GP + 4, GP /= lP < .5 ? sP + fP : 2 - sP - fP, SP *= 60) : GP = lP > 0 && lP < 1 ? 0 : SP, new EP(SP, GP, lP, PP.opacity)
    }

    function EP(PP, JP, RP, AP) {
      this.h = +PP, this.s = +JP, this.l = +RP, this.opacity = +AP
    }

    function uP(PP) {
      return (PP = (PP || 0) % 360) < 0 ? PP + 360 : PP
    }

    function PJ(PP) {
      return Math.max(0, Math.min(1, PP || 0))
    }

    function JJ(PP, JP, RP) {
      return 255 * (PP < 60 ? JP + (RP - JP) * PP / 60 : PP < 180 ? RP : PP < 240 ? JP + (RP - JP) * (240 - PP) / 60 : JP)
    }

    function RJ(PP, JP, RP, AP, fP) {
      var sP = PP * PP,
        SP = sP * PP;
      return ((1 - 3 * PP + 3 * sP - SP) * JP + (4 - 6 * sP + 3 * SP) * RP + (1 + 3 * PP + 3 * sP - 3 * SP) * AP + SP * fP) / 6
    }
    ZP(DP, qP, {
      copy(PP) {
        return Object.assign(new this.constructor, this, PP)
      },
      displayable() {
        return this.rgb().displayable()
      },
      hex: FP,
      formatHex: FP,
      formatHex8: function() {
        return this.rgb().formatHex8()
      },
      formatHsl: function() {
        return VP(this).formatHsl()
      },
      formatRgb: kP,
      toString: kP
    }), ZP(BP, KP, nP(DP, {
      brighter(PP) {
        return PP = null == PP ? hP : Math.pow(hP, PP), new BP(this.r * PP, this.g * PP, this.b * PP, this.opacity)
      },
      darker(PP) {
        return PP = null == PP ? TP : Math.pow(TP, PP), new BP(this.r * PP, this.g * PP, this.b * PP, this.opacity)
      },
      rgb() {
        return this
      },
      clamp() {
        return new BP(UP(this.r), UP(this.g), UP(this.b), MP(this.opacity))
      },
      displayable() {
        return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1
      },
      hex: QP,
      formatHex: QP,
      formatHex8: function() {
        return `#${tP(this.r)}${tP(this.g)}${tP(this.b)}${tP(255*(isNaN(this.opacity)?1:this.opacity))}`
      },
      formatRgb: CP,
      toString: CP
    })), ZP(EP, (function(PP, JP, RP, AP) {
      return 1 === arguments.length ? VP(PP) : new EP(PP, JP, RP, null == AP ? 1 : AP)
    }), nP(DP, {
      brighter(PP) {
        return PP = null == PP ? hP : Math.pow(hP, PP), new EP(this.h, this.s, this.l * PP, this.opacity)
      },
      darker(PP) {
        return PP = null == PP ? TP : Math.pow(TP, PP), new EP(this.h, this.s, this.l * PP, this.opacity)
      },
      rgb() {
        var PP = this.h % 360 + 360 * (this.h < 0),
          JP = isNaN(PP) || isNaN(this.s) ? 0 : this.s,
          RP = this.l,
          AP = RP + (RP < .5 ? RP : 1 - RP) * JP,
          fP = 2 * RP - AP;
        return new BP(JJ(PP >= 240 ? PP - 240 : PP + 120, fP, AP), JJ(PP, fP, AP), JJ(PP < 120 ? PP + 240 : PP - 120, fP, AP), this.opacity)
      },
      clamp() {
        return new EP(uP(this.h), PJ(this.s), PJ(this.l), MP(this.opacity))
      },
      displayable() {
        return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1
      },
      formatHsl() {
        const PP = MP(this.opacity);
        return `${1===PP?"hsl(":"hsla("}${uP(this.h)}, ${100*PJ(this.s)}%, ${100*PJ(this.l)}%${1===PP?")":`, ${PP})`}`
      }
    }));
    const AJ = PP => () => PP;

    function fJ(PP, JP) {
      return function(RP) {
        return PP + RP * JP
      }
    }

    function sJ(PP) {
      return 1 === (PP = +PP) ? SJ : function(JP, RP) {
        return RP - JP ? function(PP, JP, RP) {
          return PP = Math.pow(PP, RP), JP = Math.pow(JP, RP) - PP, RP = 1 / RP,
            function(AP) {
              return Math.pow(PP + AP * JP, RP)
            }
        }(JP, RP, PP) : AJ(isNaN(JP) ? RP : JP)
      }
    }

    function SJ(PP, JP) {
      var RP = JP - PP;
      return RP ? fJ(PP, RP) : AJ(isNaN(PP) ? JP : PP)
    }
    const GJ = function PP(JP) {
      var RP = sJ(JP);

      function AP(PP, JP) {
        var AP = RP((PP = KP(PP)).r, (JP = KP(JP)).r),
          fP = RP(PP.g, JP.g),
          sP = RP(PP.b, JP.b),
          SP = SJ(PP.opacity, JP.opacity);
        return function(JP) {
          return PP.r = AP(JP), PP.g = fP(JP), PP.b = sP(JP), PP.opacity = SP(JP), PP + ""
        }
      }
      return AP.gamma = PP, AP
    }(1);

    function lJ(PP) {
      return function(JP) {
        var RP, AP, fP = JP.length,
          sP = new Array(fP),
          SP = new Array(fP),
          GP = new Array(fP);
        for (RP = 0; RP < fP; ++RP) AP = KP(JP[RP]), sP[RP] = AP.r || 0, SP[RP] = AP.g || 0, GP[RP] = AP.b || 0;
        return sP = PP(sP), SP = PP(SP), GP = PP(GP), AP.opacity = 1,
          function(PP) {
            return AP.r = sP(PP), AP.g = SP(PP), AP.b = GP(PP), AP + ""
          }
      }
    }
    lJ((function(PP) {
      var JP = PP.length - 1;
      return function(RP) {
        var AP = RP <= 0 ? RP = 0 : RP >= 1 ? (RP = 1, JP - 1) : Math.floor(RP * JP),
          fP = PP[AP],
          sP = PP[AP + 1],
          SP = AP > 0 ? PP[AP - 1] : 2 * fP - sP,
          GP = AP < JP - 1 ? PP[AP + 2] : 2 * sP - fP;
        return RJ((RP - AP / JP) * JP, SP, fP, sP, GP)
      }
    })), lJ((function(PP) {
      var JP = PP.length;
      return function(RP) {
        var AP = Math.floor(((RP %= 1) < 0 ? ++RP : RP) * JP),
          fP = PP[(AP + JP - 1) % JP],
          sP = PP[AP % JP],
          SP = PP[(AP + 1) % JP],
          GP = PP[(AP + 2) % JP];
        return RJ((RP - AP / JP) * JP, fP, sP, SP, GP)
      }
    }));

    function wJ(PP, JP) {
      var RP, AP = JP ? JP.length : 0,
        fP = PP ? Math.min(AP, PP.length) : 0,
        sP = new Array(fP),
        SP = new Array(AP);
      for (RP = 0; RP < fP; ++RP) sP[RP] = xJ(PP[RP], JP[RP]);
      for (; RP < AP; ++RP) SP[RP] = JP[RP];
      return function(PP) {
        for (RP = 0; RP < fP; ++RP) SP[RP] = sP[RP](PP);
        return SP
      }
    }

    function IJ(PP, JP) {
      var RP = new Date;
      return PP = +PP, JP = +JP,
        function(AP) {
          return RP.setTime(PP * (1 - AP) + JP * AP), RP
        }
    }

    function gJ(PP, JP) {
      return PP = +PP, JP = +JP,
        function(RP) {
          return PP * (1 - RP) + JP * RP
        }
    }

    function jJ(PP, JP) {
      var RP, AP = {},
        fP = {};
      for (RP in null !== PP && "object" === typeof PP || (PP = {}), null !== JP && "object" === typeof JP || (JP = {}), JP) RP in PP ? AP[RP] = xJ(PP[RP], JP[RP]) : fP[RP] = JP[RP];
      return function(PP) {
        for (RP in AP) fP[RP] = AP[RP](PP);
        return fP
      }
    }
    var vJ = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
      yJ = new RegExp(vJ.source, "g");

    function zJ(PP, JP) {
      var RP, AP, fP, sP = vJ.lastIndex = yJ.lastIndex = 0,
        SP = -1,
        GP = [],
        lP = [];
      for (PP += "", JP += "";
        (RP = vJ.exec(PP)) && (AP = yJ.exec(JP));)(fP = AP.index) > sP && (fP = JP.slice(sP, fP), GP[SP] ? GP[SP] += fP : GP[++SP] = fP), (RP = RP[0]) === (AP = AP[0]) ? GP[SP] ? GP[SP] += AP : GP[++SP] = AP : (GP[++SP] = null, lP.push({
        i: SP,
        x: gJ(RP, AP)
      })), sP = yJ.lastIndex;
      return sP < JP.length && (fP = JP.slice(sP), GP[SP] ? GP[SP] += fP : GP[++SP] = fP), GP.length < 2 ? lP[0] ? function(PP) {
        return function(JP) {
          return PP(JP) + ""
        }
      }(lP[0].x) : function(PP) {
        return function() {
          return PP
        }
      }(JP) : (JP = lP.length, function(PP) {
        for (var RP, AP = 0; AP < JP; ++AP) GP[(RP = lP[AP]).i] = RP.x(PP);
        return GP.join("")
      })
    }

    function pJ(PP, JP) {
      JP || (JP = []);
      var RP, AP = PP ? Math.min(JP.length, PP.length) : 0,
        fP = JP.slice();
      return function(sP) {
        for (RP = 0; RP < AP; ++RP) fP[RP] = PP[RP] * (1 - sP) + JP[RP] * sP;
        return fP
      }
    }

    function xJ(PP, JP) {
      var RP, AP, fP = typeof JP;
      return null == JP || "boolean" === fP ? AJ(JP) : ("number" === fP ? gJ : "string" === fP ? (RP = qP(JP)) ? (JP = RP, GJ) : zJ : JP instanceof qP ? GJ : JP instanceof Date ? IJ : (AP = JP, !ArrayBuffer.isView(AP) || AP instanceof DataView ? Array.isArray(JP) ? wJ : "function" !== typeof JP.valueOf && "function" !== typeof JP.toString || isNaN(JP) ? jJ : gJ : pJ))(PP, JP)
    }

    function LJ(PP, JP) {
      return PP = +PP, JP = +JP,
        function(RP) {
          return Math.round(PP * (1 - RP) + JP * RP)
        }
    }

    function HJ(PP) {
      return +PP
    }
    var ZJ = [0, 1];

    function nJ(PP) {
      return PP
    }

    function DJ(PP, JP) {
      return (JP -= PP = +PP) ? function(RP) {
        return (RP - PP) / JP
      } : (RP = isNaN(JP) ? NaN : .5, function() {
        return RP
      });
      var RP
    }

    function TJ(PP, JP, RP) {
      var AP = PP[0],
        fP = PP[1],
        sP = JP[0],
        SP = JP[1];
      return fP < AP ? (AP = DJ(fP, AP), sP = RP(SP, sP)) : (AP = DJ(AP, fP), sP = RP(sP, SP)),
        function(PP) {
          return sP(AP(PP))
        }
    }

    function hJ(PP, JP, RP) {
      var AP = Math.min(PP.length, JP.length) - 1,
        fP = new Array(AP),
        sP = new Array(AP),
        SP = -1;
      for (PP[AP] < PP[0] && (PP = PP.slice().reverse(), JP = JP.slice().reverse()); ++SP < AP;) fP[SP] = DJ(PP[SP], PP[SP + 1]), sP[SP] = RP(JP[SP], JP[SP + 1]);
      return function(JP) {
        var RP = HP(PP, JP, 1, AP) - 1;
        return sP[RP](fP[RP](JP))
      }
    }

    function aJ(PP, JP) {
      return JP.domain(PP.domain()).range(PP.range()).interpolate(PP.interpolate()).clamp(PP.clamp()).unknown(PP.unknown())
    }

    function YJ() {
      var PP, JP, RP, AP, fP, sP, SP = ZJ,
        GP = ZJ,
        lP = xJ,
        wP = nJ;

      function IP() {
        var PP = Math.min(SP.length, GP.length);
        return wP !== nJ && (wP = function(PP, JP) {
          var RP;
          return PP > JP && (RP = PP, PP = JP, JP = RP),
            function(RP) {
              return Math.max(PP, Math.min(JP, RP))
            }
        }(SP[0], SP[PP - 1])), AP = PP > 2 ? hJ : TJ, fP = sP = null, gP
      }

      function gP(JP) {
        return null == JP || isNaN(JP = +JP) ? RP : (fP || (fP = AP(SP.map(PP), GP, lP)))(PP(wP(JP)))
      }
      return gP.invert = function(RP) {
          return wP(JP((sP || (sP = AP(GP, SP.map(PP), gJ)))(RP)))
        }, gP.domain = function(PP) {
          return arguments.length ? (SP = Array.from(PP, HJ), IP()) : SP.slice()
        }, gP.range = function(PP) {
          return arguments.length ? (GP = Array.from(PP), IP()) : GP.slice()
        }, gP.rangeRound = function(PP) {
          return GP = Array.from(PP), lP = LJ, IP()
        }, gP.clamp = function(PP) {
          return arguments.length ? (wP = !!PP || nJ, IP()) : wP !== nJ
        }, gP.interpolate = function(PP) {
          return arguments.length ? (lP = PP, IP()) : lP
        }, gP.unknown = function(PP) {
          return arguments.length ? (RP = PP, gP) : RP
        },
        function(RP, AP) {
          return PP = RP, JP = AP, IP()
        }
    }

    function iJ() {
      return YJ()(nJ, nJ)
    }
    var WJ, mJ = RP(8233),
      OJ = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;

    function rJ(PP) {
      if (!(JP = OJ.exec(PP))) throw new Error("invalid format: " + PP);
      var JP;
      return new XJ({
        fill: JP[1],
        align: JP[2],
        sign: JP[3],
        symbol: JP[4],
        zero: JP[5],
        width: JP[6],
        comma: JP[7],
        precision: JP[8] && JP[8].slice(1),
        trim: JP[9],
        type: JP[10]
      })
    }

    function XJ(PP) {
      this.fill = void 0 === PP.fill ? " " : PP.fill + "", this.align = void 0 === PP.align ? ">" : PP.align + "", this.sign = void 0 === PP.sign ? "-" : PP.sign + "", this.symbol = void 0 === PP.symbol ? "" : PP.symbol + "", this.zero = !!PP.zero, this.width = void 0 === PP.width ? void 0 : +PP.width, this.comma = !!PP.comma, this.precision = void 0 === PP.precision ? void 0 : +PP.precision, this.trim = !!PP.trim, this.type = void 0 === PP.type ? "" : PP.type + ""
    }

    function oJ(PP, JP) {
      if (!isFinite(PP) || 0 === PP) return null;
      var RP = (PP = JP ? PP.toExponential(JP - 1) : PP.toExponential()).indexOf("e"),
        AP = PP.slice(0, RP);
      return [AP.length > 1 ? AP[0] + AP.slice(2) : AP, +PP.slice(RP + 1)]
    }

    function NJ(PP) {
      return (PP = oJ(Math.abs(PP))) ? PP[1] : NaN
    }

    function cJ(PP, JP) {
      var RP = oJ(PP, JP);
      if (!RP) return PP + "";
      var AP = RP[0],
        fP = RP[1];
      return fP < 0 ? "0." + new Array(-fP).join("0") + AP : AP.length > fP + 1 ? AP.slice(0, fP + 1) + "." + AP.slice(fP + 1) : AP + new Array(fP - AP.length + 2).join("0")
    }
    rJ.prototype = XJ.prototype, XJ.prototype.toString = function() {
      return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (void 0 === this.width ? "" : Math.max(1, 0 | this.width)) + (this.comma ? "," : "") + (void 0 === this.precision ? "" : "." + Math.max(0, 0 | this.precision)) + (this.trim ? "~" : "") + this.type
    };
    const FJ = {
      "%": (PP, JP) => (100 * PP).toFixed(JP),
      b: PP => Math.round(PP).toString(2),
      c: PP => PP + "",
      d: function(PP) {
        return Math.abs(PP = Math.round(PP)) >= 1e21 ? PP.toLocaleString("en").replace(/,/g, "") : PP.toString(10)
      },
      e: (PP, JP) => PP.toExponential(JP),
      f: (PP, JP) => PP.toFixed(JP),
      g: (PP, JP) => PP.toPrecision(JP),
      o: PP => Math.round(PP).toString(8),
      p: (PP, JP) => cJ(100 * PP, JP),
      r: cJ,
      s: function(PP, JP) {
        var RP = oJ(PP, JP);
        if (!RP) return WJ = void 0, PP.toPrecision(JP);
        var AP = RP[0],
          fP = RP[1],
          sP = fP - (WJ = 3 * Math.max(-8, Math.min(8, Math.floor(fP / 3)))) + 1,
          SP = AP.length;
        return sP === SP ? AP : sP > SP ? AP + new Array(sP - SP + 1).join("0") : sP > 0 ? AP.slice(0, sP) + "." + AP.slice(sP) : "0." + new Array(1 - sP).join("0") + oJ(PP, Math.max(0, JP + sP - 1))[0]
      },
      X: PP => Math.round(PP).toString(16).toUpperCase(),
      x: PP => Math.round(PP).toString(16)
    };

    function kJ(PP) {
      return PP
    }
    var qJ, eJ, dJ, KJ = Array.prototype.map,
      BJ = ["y", "z", "a", "f", "p", "n", "\xb5", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];

    function QJ(PP) {
      var JP, RP, AP = void 0 === PP.grouping || void 0 === PP.thousands ? kJ : (JP = KJ.call(PP.grouping, Number), RP = PP.thousands + "", function(PP, AP) {
          for (var fP = PP.length, sP = [], SP = 0, GP = JP[0], lP = 0; fP > 0 && GP > 0 && (lP + GP + 1 > AP && (GP = Math.max(1, AP - lP)), sP.push(PP.substring(fP -= GP, fP + GP)), !((lP += GP + 1) > AP));) GP = JP[SP = (SP + 1) % JP.length];
          return sP.reverse().join(RP)
        }),
        fP = void 0 === PP.currency ? "" : PP.currency[0] + "",
        sP = void 0 === PP.currency ? "" : PP.currency[1] + "",
        SP = void 0 === PP.decimal ? "." : PP.decimal + "",
        GP = void 0 === PP.numerals ? kJ : function(PP) {
          return function(JP) {
            return JP.replace(/[0-9]/g, (function(JP) {
              return PP[+JP]
            }))
          }
        }(KJ.call(PP.numerals, String)),
        lP = void 0 === PP.percent ? "%" : PP.percent + "",
        wP = void 0 === PP.minus ? "\u2212" : PP.minus + "",
        IP = void 0 === PP.nan ? "NaN" : PP.nan + "";

      function gP(PP, JP) {
        var RP = (PP = rJ(PP)).fill,
          gP = PP.align,
          jP = PP.sign,
          vP = PP.symbol,
          yP = PP.zero,
          zP = PP.width,
          pP = PP.comma,
          xP = PP.precision,
          LP = PP.trim,
          HP = PP.type;
        "n" === HP ? (pP = !0, HP = "g") : FJ[HP] || (void 0 === xP && (xP = 12), LP = !0, HP = "g"), (yP || "0" === RP && "=" === gP) && (yP = !0, RP = "0", gP = "=");
        var ZP = (JP && void 0 !== JP.prefix ? JP.prefix : "") + ("$" === vP ? fP : "#" === vP && /[boxX]/.test(HP) ? "0" + HP.toLowerCase() : ""),
          nP = ("$" === vP ? sP : /[%p]/.test(HP) ? lP : "") + (JP && void 0 !== JP.suffix ? JP.suffix : ""),
          DP = FJ[HP],
          TP = /[defgprs%]/.test(HP);

        function hP(PP) {
          var JP, fP, sP, lP = ZP,
            vP = nP;
          if ("c" === HP) vP = DP(PP) + vP, PP = "";
          else {
            var hP = (PP = +PP) < 0 || 1 / PP < 0;
            if (PP = isNaN(PP) ? IP : DP(Math.abs(PP), xP), LP && (PP = function(PP) {
                PP: for (var JP, RP = PP.length, AP = 1, fP = -1; AP < RP; ++AP) switch (PP[AP]) {
                  case ".":
                    fP = JP = AP;
                    break;
                  case "0":
                    0 === fP && (fP = AP), JP = AP;
                    break;
                  default:
                    if (!+PP[AP]) break PP;
                    fP > 0 && (fP = 0)
                }
                return fP > 0 ? PP.slice(0, fP) + PP.slice(JP + 1) : PP
              }(PP)), hP && 0 === +PP && "+" !== jP && (hP = !1), lP = (hP ? "(" === jP ? jP : wP : "-" === jP || "(" === jP ? "" : jP) + lP, vP = ("s" !== HP || isNaN(PP) || void 0 === WJ ? "" : BJ[8 + WJ / 3]) + vP + (hP && "(" === jP ? ")" : ""), TP)
              for (JP = -1, fP = PP.length; ++JP < fP;)
                if (48 > (sP = PP.charCodeAt(JP)) || sP > 57) {
                  vP = (46 === sP ? SP + PP.slice(JP + 1) : PP.slice(JP)) + vP, PP = PP.slice(0, JP);
                  break
                }
          }
          pP && !yP && (PP = AP(PP, 1 / 0));
          var aP = lP.length + PP.length + vP.length,
            YP = aP < zP ? new Array(zP - aP + 1).join(RP) : "";
          switch (pP && yP && (PP = AP(YP + PP, YP.length ? zP - vP.length : 1 / 0), YP = ""), gP) {
            case "<":
              PP = lP + PP + vP + YP;
              break;
            case "=":
              PP = lP + YP + PP + vP;
              break;
            case "^":
              PP = YP.slice(0, aP = YP.length >> 1) + lP + PP + vP + YP.slice(aP);
              break;
            default:
              PP = YP + lP + PP + vP
          }
          return GP(PP)
        }
        return xP = void 0 === xP ? 6 : /[gprs]/.test(HP) ? Math.max(1, Math.min(21, xP)) : Math.max(0, Math.min(20, xP)), hP.toString = function() {
          return PP + ""
        }, hP
      }
      return {
        format: gP,
        formatPrefix: function(PP, JP) {
          var RP = 3 * Math.max(-8, Math.min(8, Math.floor(NJ(JP) / 3))),
            AP = Math.pow(10, -RP),
            fP = gP(((PP = rJ(PP)).type = "f", PP), {
              suffix: BJ[8 + RP / 3]
            });
          return function(PP) {
            return fP(AP * PP)
          }
        }
      }
    }

    function CJ(PP, JP, RP, AP) {
      var fP, sP = gP(PP, JP, RP);
      switch ((AP = rJ(null == AP ? ",f" : AP)).type) {
        case "s":
          var SP = Math.max(Math.abs(PP), Math.abs(JP));
          return null != AP.precision || isNaN(fP = function(PP, JP) {
            return Math.max(0, 3 * Math.max(-8, Math.min(8, Math.floor(NJ(JP) / 3))) - NJ(Math.abs(PP)))
          }(sP, SP)) || (AP.precision = fP), dJ(AP, SP);
        case "":
        case "e":
        case "g":
        case "p":
        case "r":
          null != AP.precision || isNaN(fP = function(PP, JP) {
            return PP = Math.abs(PP), JP = Math.abs(JP) - PP, Math.max(0, NJ(JP) - NJ(PP)) + 1
          }(sP, Math.max(Math.abs(PP), Math.abs(JP)))) || (AP.precision = fP - ("e" === AP.type));
          break;
        case "f":
        case "%":
          null != AP.precision || isNaN(fP = function(PP) {
            return Math.max(0, -NJ(Math.abs(PP)))
          }(sP)) || (AP.precision = fP - 2 * ("%" === AP.type))
      }
      return eJ(AP)
    }

    function MJ(PP) {
      var JP = PP.domain;
      return PP.ticks = function(PP) {
        var RP = JP();
        return wP(RP[0], RP[RP.length - 1], null == PP ? 10 : PP)
      }, PP.tickFormat = function(PP, RP) {
        var AP = JP();
        return CJ(AP[0], AP[AP.length - 1], null == PP ? 10 : PP, RP)
      }, PP.nice = function(RP) {
        null == RP && (RP = 10);
        var AP, fP, sP = JP(),
          SP = 0,
          GP = sP.length - 1,
          lP = sP[SP],
          wP = sP[GP],
          gP = 10;
        for (wP < lP && (fP = lP, lP = wP, wP = fP, fP = SP, SP = GP, GP = fP); gP-- > 0;) {
          if ((fP = IP(lP, wP, RP)) === AP) return sP[SP] = lP, sP[GP] = wP, JP(sP);
          if (fP > 0) lP = Math.floor(lP / fP) * fP, wP = Math.ceil(wP / fP) * fP;
          else {
            if (!(fP < 0)) break;
            lP = Math.ceil(lP * fP) / fP, wP = Math.floor(wP * fP) / fP
          }
          AP = fP
        }
        return PP
      }, PP
    }

    function UJ() {
      var PP = iJ();
      return PP.copy = function() {
        return aJ(PP, UJ())
      }, mJ.g.apply(PP, arguments), MJ(PP)
    }

    function tJ(PP) {
      var JP;

      function RP(PP) {
        return null == PP || isNaN(PP = +PP) ? JP : PP
      }
      return RP.invert = RP, RP.domain = RP.range = function(JP) {
        return arguments.length ? (PP = Array.from(JP, HJ), RP) : PP.slice()
      }, RP.unknown = function(PP) {
        return arguments.length ? (JP = PP, RP) : JP
      }, RP.copy = function() {
        return tJ(PP).unknown(JP)
      }, PP = arguments.length ? Array.from(PP, HJ) : [0, 1], MJ(RP)
    }

    function bJ(PP, JP) {
      var RP, AP = 0,
        fP = (PP = PP.slice()).length - 1,
        sP = PP[AP],
        SP = PP[fP];
      return SP < sP && (RP = AP, AP = fP, fP = RP, RP = sP, sP = SP, SP = RP), PP[AP] = JP.floor(sP), PP[fP] = JP.ceil(SP), PP
    }

    function VJ(PP) {
      return Math.log(PP)
    }

    function EJ(PP) {
      return Math.exp(PP)
    }

    function uJ(PP) {
      return -Math.log(-PP)
    }

    function PR(PP) {
      return -Math.exp(-PP)
    }

    function JR(PP) {
      return isFinite(PP) ? +("1e" + PP) : PP < 0 ? 0 : PP
    }

    function RR(PP) {
      return (JP, RP) => -PP(-JP, RP)
    }

    function AR(PP) {
      const JP = PP(VJ, EJ),
        RP = JP.domain;
      let AP, fP, sP = 10;

      function SP() {
        return AP = function(PP) {
          return PP === Math.E ? Math.log : 10 === PP && Math.log10 || 2 === PP && Math.log2 || (PP = Math.log(PP), JP => Math.log(JP) / PP)
        }(sP), fP = function(PP) {
          return 10 === PP ? JR : PP === Math.E ? Math.exp : JP => Math.pow(PP, JP)
        }(sP), RP()[0] < 0 ? (AP = RR(AP), fP = RR(fP), PP(uJ, PR)) : PP(VJ, EJ), JP
      }
      return JP.base = function(PP) {
        return arguments.length ? (sP = +PP, SP()) : sP
      }, JP.domain = function(PP) {
        return arguments.length ? (RP(PP), SP()) : RP()
      }, JP.ticks = PP => {
        const JP = RP();
        let SP = JP[0],
          GP = JP[JP.length - 1];
        const lP = GP < SP;
        lP && ([SP, GP] = [GP, SP]);
        let IP, gP, jP = AP(SP),
          vP = AP(GP);
        const yP = null == PP ? 10 : +PP;
        let zP = [];
        if (!(sP % 1) && vP - jP < yP) {
          if (jP = Math.floor(jP), vP = Math.ceil(vP), SP > 0) {
            for (; jP <= vP; ++jP)
              for (IP = 1; IP < sP; ++IP)
                if (gP = jP < 0 ? IP / fP(-jP) : IP * fP(jP), !(gP < SP)) {
                  if (gP > GP) break;
                  zP.push(gP)
                }
          } else
            for (; jP <= vP; ++jP)
              for (IP = sP - 1; IP >= 1; --IP)
                if (gP = jP > 0 ? IP / fP(-jP) : IP * fP(jP), !(gP < SP)) {
                  if (gP > GP) break;
                  zP.push(gP)
                } 2 * zP.length < yP && (zP = wP(SP, GP, yP))
        } else zP = wP(jP, vP, Math.min(vP - jP, yP)).map(fP);
        return lP ? zP.reverse() : zP
      }, JP.tickFormat = (PP, RP) => {
        if (null == PP && (PP = 10), null == RP && (RP = 10 === sP ? "s" : ","), "function" !== typeof RP && (sP % 1 || null != (RP = rJ(RP)).precision || (RP.trim = !0), RP = eJ(RP)), PP === 1 / 0) return RP;
        const SP = Math.max(1, sP * PP / JP.ticks().length);
        return PP => {
          let JP = PP / fP(Math.round(AP(PP)));
          return JP * sP < sP - .5 && (JP *= sP), JP <= SP ? RP(PP) : ""
        }
      }, JP.nice = () => RP(bJ(RP(), {
        floor: PP => fP(Math.floor(AP(PP))),
        ceil: PP => fP(Math.ceil(AP(PP)))
      })), JP
    }

    function fR() {
      const PP = AR(YJ()).domain([1, 10]);
      return PP.copy = () => aJ(PP, fR()).base(PP.base()), mJ.g.apply(PP, arguments), PP
    }

    function sR(PP) {
      return function(JP) {
        return Math.sign(JP) * Math.log1p(Math.abs(JP / PP))
      }
    }

    function SR(PP) {
      return function(JP) {
        return Math.sign(JP) * Math.expm1(Math.abs(JP)) * PP
      }
    }

    function GR(PP) {
      var JP = 1,
        RP = PP(sR(JP), SR(JP));
      return RP.constant = function(RP) {
        return arguments.length ? PP(sR(JP = +RP), SR(JP)) : JP
      }, MJ(RP)
    }

    function lR() {
      var PP = GR(YJ());
      return PP.copy = function() {
        return aJ(PP, lR()).constant(PP.constant())
      }, mJ.g.apply(PP, arguments)
    }
    qJ = QJ({
      thousands: ",",
      grouping: [3],
      currency: ["$", ""]
    }), eJ = qJ.format, dJ = qJ.formatPrefix;
    var wR = RP(8242);

    function IR(PP) {
      return function(JP) {
        return JP < 0 ? -Math.pow(-JP, PP) : Math.pow(JP, PP)
      }
    }

    function gR(PP) {
      return PP < 0 ? -Math.sqrt(-PP) : Math.sqrt(PP)
    }

    function jR(PP) {
      return PP < 0 ? -PP * PP : PP * PP
    }

    function vR(PP) {
      var JP = PP(nJ, nJ),
        RP = 1;
      return JP.exponent = function(JP) {
        return arguments.length ? 1 === (RP = +JP) ? PP(nJ, nJ) : .5 === RP ? PP(gR, jR) : PP(IR(RP), IR(1 / RP)) : RP
      }, MJ(JP)
    }

    function yR() {
      var PP = vR(YJ());
      return PP.copy = function() {
        return aJ(PP, yR()).exponent(PP.exponent())
      }, mJ.g.apply(PP, arguments), PP
    }

    function zR() {
      return yR.apply(null, arguments).exponent(.5)
    }

    function pR(PP) {
      return Math.sign(PP) * PP * PP
    }

    function xR() {
      var PP, JP = iJ(),
        RP = [0, 1],
        AP = !1;

      function fP(RP) {
        var fP = function(PP) {
          return Math.sign(PP) * Math.sqrt(Math.abs(PP))
        }(JP(RP));
        return isNaN(fP) ? PP : AP ? Math.round(fP) : fP
      }
      return fP.invert = function(PP) {
        return JP.invert(pR(PP))
      }, fP.domain = function(PP) {
        return arguments.length ? (JP.domain(PP), fP) : JP.domain()
      }, fP.range = function(PP) {
        return arguments.length ? (JP.range((RP = Array.from(PP, HJ)).map(pR)), fP) : RP.slice()
      }, fP.rangeRound = function(PP) {
        return fP.range(PP).round(!0)
      }, fP.round = function(PP) {
        return arguments.length ? (AP = !!PP, fP) : AP
      }, fP.clamp = function(PP) {
        return arguments.length ? (JP.clamp(PP), fP) : JP.clamp()
      }, fP.unknown = function(JP) {
        return arguments.length ? (PP = JP, fP) : PP
      }, fP.copy = function() {
        return xR(JP.domain(), RP).round(AP).clamp(JP.clamp()).unknown(PP)
      }, mJ.g.apply(fP, arguments), MJ(fP)
    }

    function LR(PP, JP) {
      let RP;
      if (void 0 === JP)
        for (const AP of PP) null != AP && (RP < AP || void 0 === RP && AP >= AP) && (RP = AP);
      else {
        let AP = -1;
        for (let fP of PP) null != (fP = JP(fP, ++AP, PP)) && (RP < fP || void 0 === RP && fP >= fP) && (RP = fP)
      }
      return RP
    }

    function HR(PP, JP) {
      let RP;
      if (void 0 === JP)
        for (const AP of PP) null != AP && (RP > AP || void 0 === RP && AP >= AP) && (RP = AP);
      else {
        let AP = -1;
        for (let fP of PP) null != (fP = JP(fP, ++AP, PP)) && (RP > fP || void 0 === RP && fP >= fP) && (RP = fP)
      }
      return RP
    }

    function ZR() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jP;
      if (PP === jP) return nR;
      if ("function" !== typeof PP) throw new TypeError("compare is not a function");
      return (JP, RP) => {
        const AP = PP(JP, RP);
        return AP || 0 === AP ? AP : (0 === PP(RP, RP)) - (0 === PP(JP, JP))
      }
    }

    function nR(PP, JP) {
      return (null == PP || !(PP >= PP)) - (null == JP || !(JP >= JP)) || (PP < JP ? -1 : PP > JP ? 1 : 0)
    }

    function DR(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1 / 0,
        fP = arguments.length > 4 ? arguments[4] : void 0;
      if (JP = Math.floor(JP), RP = Math.floor(Math.max(0, RP)), AP = Math.floor(Math.min(PP.length - 1, AP)), !(RP <= JP && JP <= AP)) return PP;
      for (fP = void 0 === fP ? nR : ZR(fP); AP > RP;) {
        if (AP - RP > 600) {
          const sP = AP - RP + 1,
            SP = JP - RP + 1,
            GP = Math.log(sP),
            lP = .5 * Math.exp(2 * GP / 3),
            wP = .5 * Math.sqrt(GP * lP * (sP - lP) / sP) * (SP - sP / 2 < 0 ? -1 : 1);
          DR(PP, JP, Math.max(RP, Math.floor(JP - SP * lP / sP + wP)), Math.min(AP, Math.floor(JP + (sP - SP) * lP / sP + wP)), fP)
        }
        const sP = PP[JP];
        let SP = RP,
          GP = AP;
        for (TR(PP, RP, JP), fP(PP[AP], sP) > 0 && TR(PP, RP, AP); SP < GP;) {
          for (TR(PP, SP, GP), ++SP, --GP; fP(PP[SP], sP) < 0;) ++SP;
          for (; fP(PP[GP], sP) > 0;) --GP
        }
        0 === fP(PP[RP], sP) ? TR(PP, RP, GP) : (++GP, TR(PP, GP, AP)), GP <= JP && (RP = GP + 1), JP <= GP && (AP = GP - 1)
      }
      return PP
    }

    function TR(PP, JP, RP) {
      const AP = PP[JP];
      PP[JP] = PP[RP], PP[RP] = AP
    }

    function hR(PP, JP, RP) {
      if (PP = Float64Array.from(function*(PP, JP) {
          if (void 0 === JP)
            for (let RP of PP) null != RP && (RP = +RP) >= RP && (yield RP);
          else {
            let RP = -1;
            for (let AP of PP) null != (AP = JP(AP, ++RP, PP)) && (AP = +AP) >= AP && (yield AP)
          }
        }(PP, RP)), (AP = PP.length) && !isNaN(JP = +JP)) {
        if (JP <= 0 || AP < 2) return HR(PP);
        if (JP >= 1) return LR(PP);
        var AP, fP = (AP - 1) * JP,
          sP = Math.floor(fP),
          SP = LR(DR(PP, sP).subarray(0, sP + 1));
        return SP + (HR(PP.subarray(sP + 1)) - SP) * (fP - sP)
      }
    }

    function aR(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pP;
      if ((AP = PP.length) && !isNaN(JP = +JP)) {
        if (JP <= 0 || AP < 2) return +RP(PP[0], 0, PP);
        if (JP >= 1) return +RP(PP[AP - 1], AP - 1, PP);
        var AP, fP = (AP - 1) * JP,
          sP = Math.floor(fP),
          SP = +RP(PP[sP], sP, PP);
        return SP + (+RP(PP[sP + 1], sP + 1, PP) - SP) * (fP - sP)
      }
    }

    function YR() {
      var PP, JP = [],
        RP = [],
        AP = [];

      function fP() {
        var PP = 0,
          fP = Math.max(1, RP.length);
        for (AP = new Array(fP - 1); ++PP < fP;) AP[PP - 1] = aR(JP, PP / fP);
        return sP
      }

      function sP(JP) {
        return null == JP || isNaN(JP = +JP) ? PP : RP[HP(AP, JP)]
      }
      return sP.invertExtent = function(PP) {
        var fP = RP.indexOf(PP);
        return fP < 0 ? [NaN, NaN] : [fP > 0 ? AP[fP - 1] : JP[0], fP < AP.length ? AP[fP] : JP[JP.length - 1]]
      }, sP.domain = function(PP) {
        if (!arguments.length) return JP.slice();
        JP = [];
        for (let RP of PP) null == RP || isNaN(RP = +RP) || JP.push(RP);
        return JP.sort(jP), fP()
      }, sP.range = function(PP) {
        return arguments.length ? (RP = Array.from(PP), fP()) : RP.slice()
      }, sP.unknown = function(JP) {
        return arguments.length ? (PP = JP, sP) : PP
      }, sP.quantiles = function() {
        return AP.slice()
      }, sP.copy = function() {
        return YR().domain(JP).range(RP).unknown(PP)
      }, mJ.g.apply(sP, arguments)
    }

    function iR() {
      var PP, JP = 0,
        RP = 1,
        AP = 1,
        fP = [.5],
        sP = [0, 1];

      function SP(JP) {
        return null != JP && JP <= JP ? sP[HP(fP, JP, 0, AP)] : PP
      }

      function GP() {
        var PP = -1;
        for (fP = new Array(AP); ++PP < AP;) fP[PP] = ((PP + 1) * RP - (PP - AP) * JP) / (AP + 1);
        return SP
      }
      return SP.domain = function(PP) {
        return arguments.length ? ([JP, RP] = PP, JP = +JP, RP = +RP, GP()) : [JP, RP]
      }, SP.range = function(PP) {
        return arguments.length ? (AP = (sP = Array.from(PP)).length - 1, GP()) : sP.slice()
      }, SP.invertExtent = function(PP) {
        var SP = sP.indexOf(PP);
        return SP < 0 ? [NaN, NaN] : SP < 1 ? [JP, fP[0]] : SP >= AP ? [fP[AP - 1], RP] : [fP[SP - 1], fP[SP]]
      }, SP.unknown = function(JP) {
        return arguments.length ? (PP = JP, SP) : SP
      }, SP.thresholds = function() {
        return fP.slice()
      }, SP.copy = function() {
        return iR().domain([JP, RP]).range(sP).unknown(PP)
      }, mJ.g.apply(MJ(SP), arguments)
    }

    function WR() {
      var PP, JP = [.5],
        RP = [0, 1],
        AP = 1;

      function fP(fP) {
        return null != fP && fP <= fP ? RP[HP(JP, fP, 0, AP)] : PP
      }
      return fP.domain = function(PP) {
        return arguments.length ? (JP = Array.from(PP), AP = Math.min(JP.length, RP.length - 1), fP) : JP.slice()
      }, fP.range = function(PP) {
        return arguments.length ? (RP = Array.from(PP), AP = Math.min(JP.length, RP.length - 1), fP) : RP.slice()
      }, fP.invertExtent = function(PP) {
        var AP = RP.indexOf(PP);
        return [JP[AP - 1], JP[AP]]
      }, fP.unknown = function(JP) {
        return arguments.length ? (PP = JP, fP) : PP
      }, fP.copy = function() {
        return WR().domain(JP).range(RP).unknown(PP)
      }, mJ.g.apply(fP, arguments)
    }
    const mR = 1e3,
      OR = 6e4,
      rR = 36e5,
      XR = 864e5,
      oR = 6048e5,
      NR = 2592e6,
      cR = 31536e6,
      FR = new Date,
      kR = new Date;

    function qR(PP, JP, RP, AP) {
      function fP(JP) {
        return PP(JP = 0 === arguments.length ? new Date : new Date(+JP)), JP
      }
      return fP.floor = JP => (PP(JP = new Date(+JP)), JP), fP.ceil = RP => (PP(RP = new Date(RP - 1)), JP(RP, 1), PP(RP), RP), fP.round = PP => {
        const JP = fP(PP),
          RP = fP.ceil(PP);
        return PP - JP < RP - PP ? JP : RP
      }, fP.offset = (PP, RP) => (JP(PP = new Date(+PP), null == RP ? 1 : Math.floor(RP)), PP), fP.range = (RP, AP, sP) => {
        const SP = [];
        if (RP = fP.ceil(RP), sP = null == sP ? 1 : Math.floor(sP), !(RP < AP) || !(sP > 0)) return SP;
        let GP;
        do {
          SP.push(GP = new Date(+RP)), JP(RP, sP), PP(RP)
        } while (GP < RP && RP < AP);
        return SP
      }, fP.filter = RP => qR((JP => {
        if (JP >= JP)
          for (; PP(JP), !RP(JP);) JP.setTime(JP - 1)
      }), ((PP, AP) => {
        if (PP >= PP)
          if (AP < 0)
            for (; ++AP <= 0;)
              for (; JP(PP, -1), !RP(PP););
          else
            for (; --AP >= 0;)
              for (; JP(PP, 1), !RP(PP););
      })), RP && (fP.count = (JP, AP) => (FR.setTime(+JP), kR.setTime(+AP), PP(FR), PP(kR), Math.floor(RP(FR, kR))), fP.every = PP => (PP = Math.floor(PP), isFinite(PP) && PP > 0 ? PP > 1 ? fP.filter(AP ? JP => AP(JP) % PP === 0 : JP => fP.count(0, JP) % PP === 0) : fP : null)), fP
    }
    const eR = qR((() => {}), ((PP, JP) => {
      PP.setTime(+PP + JP)
    }), ((PP, JP) => JP - PP));
    eR.every = PP => (PP = Math.floor(PP), isFinite(PP) && PP > 0 ? PP > 1 ? qR((JP => {
      JP.setTime(Math.floor(JP / PP) * PP)
    }), ((JP, RP) => {
      JP.setTime(+JP + RP * PP)
    }), ((JP, RP) => (RP - JP) / PP)) : eR : null);
    eR.range;
    const dR = qR((PP => {
        PP.setTime(PP - PP.getMilliseconds())
      }), ((PP, JP) => {
        PP.setTime(+PP + JP * mR)
      }), ((PP, JP) => (JP - PP) / mR), (PP => PP.getUTCSeconds())),
      KR = (dR.range, qR((PP => {
        PP.setTime(PP - PP.getMilliseconds() - PP.getSeconds() * mR)
      }), ((PP, JP) => {
        PP.setTime(+PP + JP * OR)
      }), ((PP, JP) => (JP - PP) / OR), (PP => PP.getMinutes()))),
      BR = (KR.range, qR((PP => {
        PP.setUTCSeconds(0, 0)
      }), ((PP, JP) => {
        PP.setTime(+PP + JP * OR)
      }), ((PP, JP) => (JP - PP) / OR), (PP => PP.getUTCMinutes()))),
      QR = (BR.range, qR((PP => {
        PP.setTime(PP - PP.getMilliseconds() - PP.getSeconds() * mR - PP.getMinutes() * OR)
      }), ((PP, JP) => {
        PP.setTime(+PP + JP * rR)
      }), ((PP, JP) => (JP - PP) / rR), (PP => PP.getHours()))),
      CR = (QR.range, qR((PP => {
        PP.setUTCMinutes(0, 0, 0)
      }), ((PP, JP) => {
        PP.setTime(+PP + JP * rR)
      }), ((PP, JP) => (JP - PP) / rR), (PP => PP.getUTCHours()))),
      MR = (CR.range, qR((PP => PP.setHours(0, 0, 0, 0)), ((PP, JP) => PP.setDate(PP.getDate() + JP)), ((PP, JP) => (JP - PP - (JP.getTimezoneOffset() - PP.getTimezoneOffset()) * OR) / XR), (PP => PP.getDate() - 1))),
      UR = (MR.range, qR((PP => {
        PP.setUTCHours(0, 0, 0, 0)
      }), ((PP, JP) => {
        PP.setUTCDate(PP.getUTCDate() + JP)
      }), ((PP, JP) => (JP - PP) / XR), (PP => PP.getUTCDate() - 1))),
      tR = (UR.range, qR((PP => {
        PP.setUTCHours(0, 0, 0, 0)
      }), ((PP, JP) => {
        PP.setUTCDate(PP.getUTCDate() + JP)
      }), ((PP, JP) => (JP - PP) / XR), (PP => Math.floor(PP / XR))));
    tR.range;

    function bR(PP) {
      return qR((JP => {
        JP.setDate(JP.getDate() - (JP.getDay() + 7 - PP) % 7), JP.setHours(0, 0, 0, 0)
      }), ((PP, JP) => {
        PP.setDate(PP.getDate() + 7 * JP)
      }), ((PP, JP) => (JP - PP - (JP.getTimezoneOffset() - PP.getTimezoneOffset()) * OR) / oR))
    }
    const VR = bR(0),
      ER = bR(1),
      uR = bR(2),
      PA = bR(3),
      JA = bR(4),
      RA = bR(5),
      AA = bR(6);
    VR.range, ER.range, uR.range, PA.range, JA.range, RA.range, AA.range;

    function fA(PP) {
      return qR((JP => {
        JP.setUTCDate(JP.getUTCDate() - (JP.getUTCDay() + 7 - PP) % 7), JP.setUTCHours(0, 0, 0, 0)
      }), ((PP, JP) => {
        PP.setUTCDate(PP.getUTCDate() + 7 * JP)
      }), ((PP, JP) => (JP - PP) / oR))
    }
    const sA = fA(0),
      SA = fA(1),
      GA = fA(2),
      lA = fA(3),
      wA = fA(4),
      IA = fA(5),
      gA = fA(6),
      jA = (sA.range, SA.range, GA.range, lA.range, wA.range, IA.range, gA.range, qR((PP => {
        PP.setDate(1), PP.setHours(0, 0, 0, 0)
      }), ((PP, JP) => {
        PP.setMonth(PP.getMonth() + JP)
      }), ((PP, JP) => JP.getMonth() - PP.getMonth() + 12 * (JP.getFullYear() - PP.getFullYear())), (PP => PP.getMonth()))),
      vA = (jA.range, qR((PP => {
        PP.setUTCDate(1), PP.setUTCHours(0, 0, 0, 0)
      }), ((PP, JP) => {
        PP.setUTCMonth(PP.getUTCMonth() + JP)
      }), ((PP, JP) => JP.getUTCMonth() - PP.getUTCMonth() + 12 * (JP.getUTCFullYear() - PP.getUTCFullYear())), (PP => PP.getUTCMonth()))),
      yA = (vA.range, qR((PP => {
        PP.setMonth(0, 1), PP.setHours(0, 0, 0, 0)
      }), ((PP, JP) => {
        PP.setFullYear(PP.getFullYear() + JP)
      }), ((PP, JP) => JP.getFullYear() - PP.getFullYear()), (PP => PP.getFullYear())));
    yA.every = PP => isFinite(PP = Math.floor(PP)) && PP > 0 ? qR((JP => {
      JP.setFullYear(Math.floor(JP.getFullYear() / PP) * PP), JP.setMonth(0, 1), JP.setHours(0, 0, 0, 0)
    }), ((JP, RP) => {
      JP.setFullYear(JP.getFullYear() + RP * PP)
    })) : null;
    yA.range;
    const zA = qR((PP => {
      PP.setUTCMonth(0, 1), PP.setUTCHours(0, 0, 0, 0)
    }), ((PP, JP) => {
      PP.setUTCFullYear(PP.getUTCFullYear() + JP)
    }), ((PP, JP) => JP.getUTCFullYear() - PP.getUTCFullYear()), (PP => PP.getUTCFullYear()));
    zA.every = PP => isFinite(PP = Math.floor(PP)) && PP > 0 ? qR((JP => {
      JP.setUTCFullYear(Math.floor(JP.getUTCFullYear() / PP) * PP), JP.setUTCMonth(0, 1), JP.setUTCHours(0, 0, 0, 0)
    }), ((JP, RP) => {
      JP.setUTCFullYear(JP.getUTCFullYear() + RP * PP)
    })) : null;
    zA.range;

    function pA(PP, JP, RP, AP, fP, sP) {
      const SP = [
        [dR, 1, mR],
        [dR, 5, 5e3],
        [dR, 15, 15e3],
        [dR, 30, 3e4],
        [sP, 1, OR],
        [sP, 5, 3e5],
        [sP, 15, 9e5],
        [sP, 30, 18e5],
        [fP, 1, rR],
        [fP, 3, 108e5],
        [fP, 6, 216e5],
        [fP, 12, 432e5],
        [AP, 1, XR],
        [AP, 2, 1728e5],
        [RP, 1, oR],
        [JP, 1, NR],
        [JP, 3, 7776e6],
        [PP, 1, cR]
      ];

      function GP(JP, RP, AP) {
        const fP = Math.abs(RP - JP) / AP,
          sP = yP((PP => {
            let [, , JP] = PP;
            return JP
          })).right(SP, fP);
        if (sP === SP.length) return PP.every(gP(JP / cR, RP / cR, AP));
        if (0 === sP) return eR.every(Math.max(gP(JP, RP, AP), 1));
        const [GP, lP] = SP[fP / SP[sP - 1][2] < SP[sP][2] / fP ? sP - 1 : sP];
        return GP.every(lP)
      }
      return [function(PP, JP, RP) {
        const AP = JP < PP;
        AP && ([PP, JP] = [JP, PP]);
        const fP = RP && "function" === typeof RP.range ? RP : GP(PP, JP, RP),
          sP = fP ? fP.range(PP, +JP + 1) : [];
        return AP ? sP.reverse() : sP
      }, GP]
    }
    const [xA, LA] = pA(zA, vA, sA, tR, CR, BR), [HA, ZA] = pA(yA, jA, VR, MR, QR, KR);

    function nA(PP) {
      if (0 <= PP.y && PP.y < 100) {
        var JP = new Date(-1, PP.m, PP.d, PP.H, PP.M, PP.S, PP.L);
        return JP.setFullYear(PP.y), JP
      }
      return new Date(PP.y, PP.m, PP.d, PP.H, PP.M, PP.S, PP.L)
    }

    function DA(PP) {
      if (0 <= PP.y && PP.y < 100) {
        var JP = new Date(Date.UTC(-1, PP.m, PP.d, PP.H, PP.M, PP.S, PP.L));
        return JP.setUTCFullYear(PP.y), JP
      }
      return new Date(Date.UTC(PP.y, PP.m, PP.d, PP.H, PP.M, PP.S, PP.L))
    }

    function TA(PP, JP, RP) {
      return {
        y: PP,
        m: JP,
        d: RP,
        H: 0,
        M: 0,
        S: 0,
        L: 0
      }
    }
    var hA, aA, YA, iA = {
        "-": "",
        _: " ",
        0: "0"
      },
      WA = /^\s*\d+/,
      mA = /^%/,
      OA = /[\\^$*+?|[\]().{}]/g;

    function rA(PP, JP, RP) {
      var AP = PP < 0 ? "-" : "",
        fP = (AP ? -PP : PP) + "",
        sP = fP.length;
      return AP + (sP < RP ? new Array(RP - sP + 1).join(JP) + fP : fP)
    }

    function XA(PP) {
      return PP.replace(OA, "\\$&")
    }

    function oA(PP) {
      return new RegExp("^(?:" + PP.map(XA).join("|") + ")", "i")
    }

    function NA(PP) {
      return new Map(PP.map(((PP, JP) => [PP.toLowerCase(), JP])))
    }

    function cA(PP, JP, RP) {
      var AP = WA.exec(JP.slice(RP, RP + 1));
      return AP ? (PP.w = +AP[0], RP + AP[0].length) : -1
    }

    function FA(PP, JP, RP) {
      var AP = WA.exec(JP.slice(RP, RP + 1));
      return AP ? (PP.u = +AP[0], RP + AP[0].length) : -1
    }

    function kA(PP, JP, RP) {
      var AP = WA.exec(JP.slice(RP, RP + 2));
      return AP ? (PP.U = +AP[0], RP + AP[0].length) : -1
    }

    function qA(PP, JP, RP) {
      var AP = WA.exec(JP.slice(RP, RP + 2));
      return AP ? (PP.V = +AP[0], RP + AP[0].length) : -1
    }

    function eA(PP, JP, RP) {
      var AP = WA.exec(JP.slice(RP, RP + 2));
      return AP ? (PP.W = +AP[0], RP + AP[0].length) : -1
    }

    function dA(PP, JP, RP) {
      var AP = WA.exec(JP.slice(RP, RP + 4));
      return AP ? (PP.y = +AP[0], RP + AP[0].length) : -1
    }

    function KA(PP, JP, RP) {
      var AP = WA.exec(JP.slice(RP, RP + 2));
      return AP ? (PP.y = +AP[0] + (+AP[0] > 68 ? 1900 : 2e3), RP + AP[0].length) : -1
    }

    function BA(PP, JP, RP) {
      var AP = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(JP.slice(RP, RP + 6));
      return AP ? (PP.Z = AP[1] ? 0 : -(AP[2] + (AP[3] || "00")), RP + AP[0].length) : -1
    }

    function QA(PP, JP, RP) {
      var AP = WA.exec(JP.slice(RP, RP + 1));
      return AP ? (PP.q = 3 * AP[0] - 3, RP + AP[0].length) : -1
    }

    function CA(PP, JP, RP) {
      var AP = WA.exec(JP.slice(RP, RP + 2));
      return AP ? (PP.m = AP[0] - 1, RP + AP[0].length) : -1
    }

    function MA(PP, JP, RP) {
      var AP = WA.exec(JP.slice(RP, RP + 2));
      return AP ? (PP.d = +AP[0], RP + AP[0].length) : -1
    }

    function UA(PP, JP, RP) {
      var AP = WA.exec(JP.slice(RP, RP + 3));
      return AP ? (PP.m = 0, PP.d = +AP[0], RP + AP[0].length) : -1
    }

    function tA(PP, JP, RP) {
      var AP = WA.exec(JP.slice(RP, RP + 2));
      return AP ? (PP.H = +AP[0], RP + AP[0].length) : -1
    }

    function bA(PP, JP, RP) {
      var AP = WA.exec(JP.slice(RP, RP + 2));
      return AP ? (PP.M = +AP[0], RP + AP[0].length) : -1
    }

    function VA(PP, JP, RP) {
      var AP = WA.exec(JP.slice(RP, RP + 2));
      return AP ? (PP.S = +AP[0], RP + AP[0].length) : -1
    }

    function EA(PP, JP, RP) {
      var AP = WA.exec(JP.slice(RP, RP + 3));
      return AP ? (PP.L = +AP[0], RP + AP[0].length) : -1
    }

    function uA(PP, JP, RP) {
      var AP = WA.exec(JP.slice(RP, RP + 6));
      return AP ? (PP.L = Math.floor(AP[0] / 1e3), RP + AP[0].length) : -1
    }

    function Pf(PP, JP, RP) {
      var AP = mA.exec(JP.slice(RP, RP + 1));
      return AP ? RP + AP[0].length : -1
    }

    function Jf(PP, JP, RP) {
      var AP = WA.exec(JP.slice(RP));
      return AP ? (PP.Q = +AP[0], RP + AP[0].length) : -1
    }

    function Rf(PP, JP, RP) {
      var AP = WA.exec(JP.slice(RP));
      return AP ? (PP.s = +AP[0], RP + AP[0].length) : -1
    }

    function Af(PP, JP) {
      return rA(PP.getDate(), JP, 2)
    }

    function ff(PP, JP) {
      return rA(PP.getHours(), JP, 2)
    }

    function sf(PP, JP) {
      return rA(PP.getHours() % 12 || 12, JP, 2)
    }

    function Sf(PP, JP) {
      return rA(1 + MR.count(yA(PP), PP), JP, 3)
    }

    function Gf(PP, JP) {
      return rA(PP.getMilliseconds(), JP, 3)
    }

    function lf(PP, JP) {
      return Gf(PP, JP) + "000"
    }

    function wf(PP, JP) {
      return rA(PP.getMonth() + 1, JP, 2)
    }

    function If(PP, JP) {
      return rA(PP.getMinutes(), JP, 2)
    }

    function gf(PP, JP) {
      return rA(PP.getSeconds(), JP, 2)
    }

    function jf(PP) {
      var JP = PP.getDay();
      return 0 === JP ? 7 : JP
    }

    function vf(PP, JP) {
      return rA(VR.count(yA(PP) - 1, PP), JP, 2)
    }

    function yf(PP) {
      var JP = PP.getDay();
      return JP >= 4 || 0 === JP ? JA(PP) : JA.ceil(PP)
    }

    function zf(PP, JP) {
      return PP = yf(PP), rA(JA.count(yA(PP), PP) + (4 === yA(PP).getDay()), JP, 2)
    }

    function pf(PP) {
      return PP.getDay()
    }

    function xf(PP, JP) {
      return rA(ER.count(yA(PP) - 1, PP), JP, 2)
    }

    function Lf(PP, JP) {
      return rA(PP.getFullYear() % 100, JP, 2)
    }

    function Hf(PP, JP) {
      return rA((PP = yf(PP)).getFullYear() % 100, JP, 2)
    }

    function Zf(PP, JP) {
      return rA(PP.getFullYear() % 1e4, JP, 4)
    }

    function nf(PP, JP) {
      var RP = PP.getDay();
      return rA((PP = RP >= 4 || 0 === RP ? JA(PP) : JA.ceil(PP)).getFullYear() % 1e4, JP, 4)
    }

    function Df(PP) {
      var JP = PP.getTimezoneOffset();
      return (JP > 0 ? "-" : (JP *= -1, "+")) + rA(JP / 60 | 0, "0", 2) + rA(JP % 60, "0", 2)
    }

    function Tf(PP, JP) {
      return rA(PP.getUTCDate(), JP, 2)
    }

    function hf(PP, JP) {
      return rA(PP.getUTCHours(), JP, 2)
    }

    function af(PP, JP) {
      return rA(PP.getUTCHours() % 12 || 12, JP, 2)
    }

    function Yf(PP, JP) {
      return rA(1 + UR.count(zA(PP), PP), JP, 3)
    }

    function Wf(PP, JP) {
      return rA(PP.getUTCMilliseconds(), JP, 3)
    }

    function mf(PP, JP) {
      return Wf(PP, JP) + "000"
    }

    function Of(PP, JP) {
      return rA(PP.getUTCMonth() + 1, JP, 2)
    }

    function rf(PP, JP) {
      return rA(PP.getUTCMinutes(), JP, 2)
    }

    function Xf(PP, JP) {
      return rA(PP.getUTCSeconds(), JP, 2)
    }

    function of(PP) {
      var JP = PP.getUTCDay();
      return 0 === JP ? 7 : JP
    }

    function Nf(PP, JP) {
      return rA(sA.count(zA(PP) - 1, PP), JP, 2)
    }

    function Ff(PP) {
      var JP = PP.getUTCDay();
      return JP >= 4 || 0 === JP ? wA(PP) : wA.ceil(PP)
    }

    function kf(PP, JP) {
      return PP = Ff(PP), rA(wA.count(zA(PP), PP) + (4 === zA(PP).getUTCDay()), JP, 2)
    }

    function qf(PP) {
      return PP.getUTCDay()
    }

    function ef(PP, JP) {
      return rA(SA.count(zA(PP) - 1, PP), JP, 2)
    }

    function df(PP, JP) {
      return rA(PP.getUTCFullYear() % 100, JP, 2)
    }

    function Kf(PP, JP) {
      return rA((PP = Ff(PP)).getUTCFullYear() % 100, JP, 2)
    }

    function Bf(PP, JP) {
      return rA(PP.getUTCFullYear() % 1e4, JP, 4)
    }

    function Qf(PP, JP) {
      var RP = PP.getUTCDay();
      return rA((PP = RP >= 4 || 0 === RP ? wA(PP) : wA.ceil(PP)).getUTCFullYear() % 1e4, JP, 4)
    }

    function Cf() {
      return "+0000"
    }

    function Mf() {
      return "%"
    }

    function Uf(PP) {
      return +PP
    }

    function tf(PP) {
      return Math.floor(+PP / 1e3)
    }

    function bf(PP) {
      return new Date(PP)
    }

    function Vf(PP) {
      return PP instanceof Date ? +PP : +new Date(+PP)
    }

    function Ef(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP) {
      var IP = iJ(),
        gP = IP.invert,
        jP = IP.domain,
        vP = wP(".%L"),
        yP = wP(":%S"),
        zP = wP("%I:%M"),
        pP = wP("%I %p"),
        xP = wP("%a %d"),
        LP = wP("%b %d"),
        HP = wP("%B"),
        ZP = wP("%Y");

      function nP(PP) {
        return (lP(PP) < PP ? vP : GP(PP) < PP ? yP : SP(PP) < PP ? zP : sP(PP) < PP ? pP : AP(PP) < PP ? fP(PP) < PP ? xP : LP : RP(PP) < PP ? HP : ZP)(PP)
      }
      return IP.invert = function(PP) {
        return new Date(gP(PP))
      }, IP.domain = function(PP) {
        return arguments.length ? jP(Array.from(PP, Vf)) : jP().map(bf)
      }, IP.ticks = function(JP) {
        var RP = jP();
        return PP(RP[0], RP[RP.length - 1], null == JP ? 10 : JP)
      }, IP.tickFormat = function(PP, JP) {
        return null == JP ? nP : wP(JP)
      }, IP.nice = function(PP) {
        var RP = jP();
        return PP && "function" === typeof PP.range || (PP = JP(RP[0], RP[RP.length - 1], null == PP ? 10 : PP)), PP ? jP(bJ(RP, PP)) : IP
      }, IP.copy = function() {
        return aJ(IP, Ef(PP, JP, RP, AP, fP, sP, SP, GP, lP, wP))
      }, IP
    }

    function uf() {
      return mJ.g.apply(Ef(HA, ZA, yA, jA, VR, MR, QR, KR, dR, aA).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments)
    }

    function Ps() {
      return mJ.g.apply(Ef(xA, LA, zA, vA, sA, UR, CR, BR, dR, YA).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]), arguments)
    }

    function Rs() {
      var PP, JP, RP, AP, fP, sP = 0,
        SP = 1,
        GP = nJ,
        lP = !1;

      function wP(JP) {
        return null == JP || isNaN(JP = +JP) ? fP : GP(0 === RP ? .5 : (JP = (AP(JP) - PP) * RP, lP ? Math.max(0, Math.min(1, JP)) : JP))
      }

      function IP(PP) {
        return function(JP) {
          var RP, AP;
          return arguments.length ? ([RP, AP] = JP, GP = PP(RP, AP), wP) : [GP(0), GP(1)]
        }
      }
      return wP.domain = function(fP) {
          return arguments.length ? ([sP, SP] = fP, PP = AP(sP = +sP), JP = AP(SP = +SP), RP = PP === JP ? 0 : 1 / (JP - PP), wP) : [sP, SP]
        }, wP.clamp = function(PP) {
          return arguments.length ? (lP = !!PP, wP) : lP
        }, wP.interpolator = function(PP) {
          return arguments.length ? (GP = PP, wP) : GP
        }, wP.range = IP(xJ), wP.rangeRound = IP(LJ), wP.unknown = function(PP) {
          return arguments.length ? (fP = PP, wP) : fP
        },
        function(fP) {
          return AP = fP, PP = fP(sP), JP = fP(SP), RP = PP === JP ? 0 : 1 / (JP - PP), wP
        }
    }

    function As(PP, JP) {
      return JP.domain(PP.domain()).interpolator(PP.interpolator()).clamp(PP.clamp()).unknown(PP.unknown())
    }

    function fs() {
      var PP = MJ(Rs()(nJ));
      return PP.copy = function() {
        return As(PP, fs())
      }, mJ.d.apply(PP, arguments)
    }

    function ss() {
      var PP = AR(Rs()).domain([1, 10]);
      return PP.copy = function() {
        return As(PP, ss()).base(PP.base())
      }, mJ.d.apply(PP, arguments)
    }

    function Ss() {
      var PP = GR(Rs());
      return PP.copy = function() {
        return As(PP, Ss()).constant(PP.constant())
      }, mJ.d.apply(PP, arguments)
    }

    function Gs() {
      var PP = vR(Rs());
      return PP.copy = function() {
        return As(PP, Gs()).exponent(PP.exponent())
      }, mJ.d.apply(PP, arguments)
    }

    function ls() {
      return Gs.apply(null, arguments).exponent(.5)
    }

    function ws() {
      var PP = [],
        JP = nJ;

      function RP(RP) {
        if (null != RP && !isNaN(RP = +RP)) return JP((HP(PP, RP, 1) - 1) / (PP.length - 1))
      }
      return RP.domain = function(JP) {
        if (!arguments.length) return PP.slice();
        PP = [];
        for (let RP of JP) null == RP || isNaN(RP = +RP) || PP.push(RP);
        return PP.sort(jP), RP
      }, RP.interpolator = function(PP) {
        return arguments.length ? (JP = PP, RP) : JP
      }, RP.range = function() {
        return PP.map(((RP, AP) => JP(AP / (PP.length - 1))))
      }, RP.quantiles = function(JP) {
        return Array.from({
          length: JP + 1
        }, ((RP, AP) => hR(PP, AP / JP)))
      }, RP.copy = function() {
        return ws(JP).domain(PP)
      }, mJ.d.apply(RP, arguments)
    }

    function Is() {
      var PP, JP, RP, AP, fP, sP, SP, GP = 0,
        lP = .5,
        wP = 1,
        IP = 1,
        gP = nJ,
        jP = !1;

      function vP(PP) {
        return isNaN(PP = +PP) ? SP : (PP = .5 + ((PP = +sP(PP)) - JP) * (IP * PP < IP * JP ? AP : fP), gP(jP ? Math.max(0, Math.min(1, PP)) : PP))
      }

      function yP(PP) {
        return function(JP) {
          var RP, AP, fP;
          return arguments.length ? ([RP, AP, fP] = JP, gP = function(PP, JP) {
            void 0 === JP && (JP = PP, PP = xJ);
            for (var RP = 0, AP = JP.length - 1, fP = JP[0], sP = new Array(AP < 0 ? 0 : AP); RP < AP;) sP[RP] = PP(fP, fP = JP[++RP]);
            return function(PP) {
              var JP = Math.max(0, Math.min(AP - 1, Math.floor(PP *= AP)));
              return sP[JP](PP - JP)
            }
          }(PP, [RP, AP, fP]), vP) : [gP(0), gP(.5), gP(1)]
        }
      }
      return vP.domain = function(SP) {
          return arguments.length ? ([GP, lP, wP] = SP, PP = sP(GP = +GP), JP = sP(lP = +lP), RP = sP(wP = +wP), AP = PP === JP ? 0 : .5 / (JP - PP), fP = JP === RP ? 0 : .5 / (RP - JP), IP = JP < PP ? -1 : 1, vP) : [GP, lP, wP]
        }, vP.clamp = function(PP) {
          return arguments.length ? (jP = !!PP, vP) : jP
        }, vP.interpolator = function(PP) {
          return arguments.length ? (gP = PP, vP) : gP
        }, vP.range = yP(xJ), vP.rangeRound = yP(LJ), vP.unknown = function(PP) {
          return arguments.length ? (SP = PP, vP) : SP
        },
        function(SP) {
          return sP = SP, PP = SP(GP), JP = SP(lP), RP = SP(wP), AP = PP === JP ? 0 : .5 / (JP - PP), fP = JP === RP ? 0 : .5 / (RP - JP), IP = JP < PP ? -1 : 1, vP
        }
    }

    function gs() {
      var PP = MJ(Is()(nJ));
      return PP.copy = function() {
        return As(PP, gs())
      }, mJ.d.apply(PP, arguments)
    }

    function vs() {
      var PP = AR(Is()).domain([.1, 1, 10]);
      return PP.copy = function() {
        return As(PP, vs()).base(PP.base())
      }, mJ.d.apply(PP, arguments)
    }

    function ys() {
      var PP = GR(Is());
      return PP.copy = function() {
        return As(PP, ys()).constant(PP.constant())
      }, mJ.d.apply(PP, arguments)
    }

    function zs() {
      var PP = vR(Is());
      return PP.copy = function() {
        return As(PP, zs()).exponent(PP.exponent())
      }, mJ.d.apply(PP, arguments)
    }

    function ps() {
      return zs.apply(null, arguments).exponent(.5)
    }

    function xs(PP, JP) {
      if ((fP = PP.length) > 1)
        for (var RP, AP, fP, sP = 1, SP = PP[JP[0]], GP = SP.length; sP < fP; ++sP)
          for (AP = SP, SP = PP[JP[sP]], RP = 0; RP < GP; ++RP) SP[RP][1] += SP[RP][0] = isNaN(AP[RP][1]) ? AP[RP][0] : AP[RP][1]
    }! function(PP) {
      hA = function(PP) {
        var JP = PP.dateTime,
          RP = PP.date,
          AP = PP.time,
          fP = PP.periods,
          sP = PP.days,
          SP = PP.shortDays,
          GP = PP.months,
          lP = PP.shortMonths,
          wP = oA(fP),
          IP = NA(fP),
          gP = oA(sP),
          jP = NA(sP),
          vP = oA(SP),
          yP = NA(SP),
          zP = oA(GP),
          pP = NA(GP),
          xP = oA(lP),
          LP = NA(lP),
          HP = {
            a: function(PP) {
              return SP[PP.getDay()]
            },
            A: function(PP) {
              return sP[PP.getDay()]
            },
            b: function(PP) {
              return lP[PP.getMonth()]
            },
            B: function(PP) {
              return GP[PP.getMonth()]
            },
            c: null,
            d: Af,
            e: Af,
            f: lf,
            g: Hf,
            G: nf,
            H: ff,
            I: sf,
            j: Sf,
            L: Gf,
            m: wf,
            M: If,
            p: function(PP) {
              return fP[+(PP.getHours() >= 12)]
            },
            q: function(PP) {
              return 1 + ~~(PP.getMonth() / 3)
            },
            Q: Uf,
            s: tf,
            S: gf,
            u: jf,
            U: vf,
            V: zf,
            w: pf,
            W: xf,
            x: null,
            X: null,
            y: Lf,
            Y: Zf,
            Z: Df,
            "%": Mf
          },
          ZP = {
            a: function(PP) {
              return SP[PP.getUTCDay()]
            },
            A: function(PP) {
              return sP[PP.getUTCDay()]
            },
            b: function(PP) {
              return lP[PP.getUTCMonth()]
            },
            B: function(PP) {
              return GP[PP.getUTCMonth()]
            },
            c: null,
            d: Tf,
            e: Tf,
            f: mf,
            g: Kf,
            G: Qf,
            H: hf,
            I: af,
            j: Yf,
            L: Wf,
            m: Of,
            M: rf,
            p: function(PP) {
              return fP[+(PP.getUTCHours() >= 12)]
            },
            q: function(PP) {
              return 1 + ~~(PP.getUTCMonth() / 3)
            },
            Q: Uf,
            s: tf,
            S: Xf,
            u: of,
            U: Nf,
            V: kf,
            w: qf,
            W: ef,
            x: null,
            X: null,
            y: df,
            Y: Bf,
            Z: Cf,
            "%": Mf
          },
          nP = {
            a: function(PP, JP, RP) {
              var AP = vP.exec(JP.slice(RP));
              return AP ? (PP.w = yP.get(AP[0].toLowerCase()), RP + AP[0].length) : -1
            },
            A: function(PP, JP, RP) {
              var AP = gP.exec(JP.slice(RP));
              return AP ? (PP.w = jP.get(AP[0].toLowerCase()), RP + AP[0].length) : -1
            },
            b: function(PP, JP, RP) {
              var AP = xP.exec(JP.slice(RP));
              return AP ? (PP.m = LP.get(AP[0].toLowerCase()), RP + AP[0].length) : -1
            },
            B: function(PP, JP, RP) {
              var AP = zP.exec(JP.slice(RP));
              return AP ? (PP.m = pP.get(AP[0].toLowerCase()), RP + AP[0].length) : -1
            },
            c: function(PP, RP, AP) {
              return hP(PP, JP, RP, AP)
            },
            d: MA,
            e: MA,
            f: uA,
            g: KA,
            G: dA,
            H: tA,
            I: tA,
            j: UA,
            L: EA,
            m: CA,
            M: bA,
            p: function(PP, JP, RP) {
              var AP = wP.exec(JP.slice(RP));
              return AP ? (PP.p = IP.get(AP[0].toLowerCase()), RP + AP[0].length) : -1
            },
            q: QA,
            Q: Jf,
            s: Rf,
            S: VA,
            u: FA,
            U: kA,
            V: qA,
            w: cA,
            W: eA,
            x: function(PP, JP, AP) {
              return hP(PP, RP, JP, AP)
            },
            X: function(PP, JP, RP) {
              return hP(PP, AP, JP, RP)
            },
            y: KA,
            Y: dA,
            Z: BA,
            "%": Pf
          };

        function DP(PP, JP) {
          return function(RP) {
            var AP, fP, sP, SP = [],
              GP = -1,
              lP = 0,
              wP = PP.length;
            for (RP instanceof Date || (RP = new Date(+RP)); ++GP < wP;) 37 === PP.charCodeAt(GP) && (SP.push(PP.slice(lP, GP)), null != (fP = iA[AP = PP.charAt(++GP)]) ? AP = PP.charAt(++GP) : fP = "e" === AP ? " " : "0", (sP = JP[AP]) && (AP = sP(RP, fP)), SP.push(AP), lP = GP + 1);
            return SP.push(PP.slice(lP, GP)), SP.join("")
          }
        }

        function TP(PP, JP) {
          return function(RP) {
            var AP, fP, sP = TA(1900, void 0, 1);
            if (hP(sP, PP, RP += "", 0) != RP.length) return null;
            if ("Q" in sP) return new Date(sP.Q);
            if ("s" in sP) return new Date(1e3 * sP.s + ("L" in sP ? sP.L : 0));
            if (JP && !("Z" in sP) && (sP.Z = 0), "p" in sP && (sP.H = sP.H % 12 + 12 * sP.p), void 0 === sP.m && (sP.m = "q" in sP ? sP.q : 0), "V" in sP) {
              if (sP.V < 1 || sP.V > 53) return null;
              "w" in sP || (sP.w = 1), "Z" in sP ? (fP = (AP = DA(TA(sP.y, 0, 1))).getUTCDay(), AP = fP > 4 || 0 === fP ? SA.ceil(AP) : SA(AP), AP = UR.offset(AP, 7 * (sP.V - 1)), sP.y = AP.getUTCFullYear(), sP.m = AP.getUTCMonth(), sP.d = AP.getUTCDate() + (sP.w + 6) % 7) : (fP = (AP = nA(TA(sP.y, 0, 1))).getDay(), AP = fP > 4 || 0 === fP ? ER.ceil(AP) : ER(AP), AP = MR.offset(AP, 7 * (sP.V - 1)), sP.y = AP.getFullYear(), sP.m = AP.getMonth(), sP.d = AP.getDate() + (sP.w + 6) % 7)
            } else("W" in sP || "U" in sP) && ("w" in sP || (sP.w = "u" in sP ? sP.u % 7 : "W" in sP ? 1 : 0), fP = "Z" in sP ? DA(TA(sP.y, 0, 1)).getUTCDay() : nA(TA(sP.y, 0, 1)).getDay(), sP.m = 0, sP.d = "W" in sP ? (sP.w + 6) % 7 + 7 * sP.W - (fP + 5) % 7 : sP.w + 7 * sP.U - (fP + 6) % 7);
            return "Z" in sP ? (sP.H += sP.Z / 100 | 0, sP.M += sP.Z % 100, DA(sP)) : nA(sP)
          }
        }

        function hP(PP, JP, RP, AP) {
          for (var fP, sP, SP = 0, GP = JP.length, lP = RP.length; SP < GP;) {
            if (AP >= lP) return -1;
            if (37 === (fP = JP.charCodeAt(SP++))) {
              if (fP = JP.charAt(SP++), !(sP = nP[fP in iA ? JP.charAt(SP++) : fP]) || (AP = sP(PP, RP, AP)) < 0) return -1
            } else if (fP != RP.charCodeAt(AP++)) return -1
          }
          return AP
        }
        return HP.x = DP(RP, HP), HP.X = DP(AP, HP), HP.c = DP(JP, HP), ZP.x = DP(RP, ZP), ZP.X = DP(AP, ZP), ZP.c = DP(JP, ZP), {
          format: function(PP) {
            var JP = DP(PP += "", HP);
            return JP.toString = function() {
              return PP
            }, JP
          },
          parse: function(PP) {
            var JP = TP(PP += "", !1);
            return JP.toString = function() {
              return PP
            }, JP
          },
          utcFormat: function(PP) {
            var JP = DP(PP += "", ZP);
            return JP.toString = function() {
              return PP
            }, JP
          },
          utcParse: function(PP) {
            var JP = TP(PP += "", !0);
            return JP.toString = function() {
              return PP
            }, JP
          }
        }
      }(PP), aA = hA.format, hA.parse, YA = hA.utcFormat, hA.utcParse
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
    var Ls = RP(8308),
      Hs = RP(8185);

    function Zs(PP) {
      for (var JP = PP.length, RP = new Array(JP); --JP >= 0;) RP[JP] = JP;
      return RP
    }

    function ns(PP, JP) {
      return PP[JP]
    }

    function Ds(PP) {
      const JP = [];
      return JP.key = PP, JP
    }
    var Ts = RP(8250),
      hs = RP.n(Ts),
      as = RP(8267),
      Ys = RP.n(as),
      is = RP(7484),
      Ws = RP.n(is),
      ms = RP(7331),
      Os = RP.n(ms),
      rs = RP(7256),
      Xs = RP.n(rs),
      os = RP(7279),
      Ns = RP.n(os),
      cs = RP(8282),
      Fs = RP.n(cs),
      ks = RP(7268),
      qs = RP.n(ks),
      es = RP(8146),
      ds = RP.n(es),
      Ks = RP(8290),
      Bs = RP.n(Ks),
      Qs = RP(7588),
      Cs = RP.n(Qs),
      Ms = RP(8294),
      Us = RP.n(Ms);

    function ts(PP) {
      return function(PP) {
        if (Array.isArray(PP)) return bs(PP)
      }(PP) || function(PP) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(PP)) return Array.from(PP)
      }(PP) || function(PP, JP) {
        if (!PP) return;
        if ("string" === typeof PP) return bs(PP, JP);
        var RP = Object.prototype.toString.call(PP).slice(8, -1);
        "Object" === RP && PP.constructor && (RP = PP.constructor.name);
        if ("Map" === RP || "Set" === RP) return Array.from(PP);
        if ("Arguments" === RP || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(RP)) return bs(PP, JP)
      }(PP) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function bs(PP, JP) {
      (null == JP || JP > PP.length) && (JP = PP.length);
      for (var RP = 0, AP = new Array(JP); RP < JP; RP++) AP[RP] = PP[RP];
      return AP
    }
    var Vs = function(PP) {
        return PP
      },
      Es = {
        "@@functional/placeholder": !0
      },
      us = function(PP) {
        return PP === Es
      },
      PS = function(PP) {
        return function JP() {
          return 0 === arguments.length || 1 === arguments.length && us(arguments.length <= 0 ? void 0 : arguments[0]) ? JP : PP.apply(void 0, arguments)
        }
      },
      JS = function PP(JP, RP) {
        return 1 === JP ? RP : PS((function() {
          for (var AP = arguments.length, fP = new Array(AP), sP = 0; sP < AP; sP++) fP[sP] = arguments[sP];
          var SP = fP.filter((function(PP) {
            return PP !== Es
          })).length;
          return SP >= JP ? RP.apply(void 0, fP) : PP(JP - SP, PS((function() {
            for (var PP = arguments.length, JP = new Array(PP), AP = 0; AP < PP; AP++) JP[AP] = arguments[AP];
            var sP = fP.map((function(PP) {
              return us(PP) ? JP.shift() : PP
            }));
            return RP.apply(void 0, ts(sP).concat(JP))
          })))
        }))
      },
      RS = function(PP) {
        return JS(PP.length, PP)
      },
      AS = function(PP, JP) {
        for (var RP = [], AP = PP; AP < JP; ++AP) RP[AP - PP] = AP;
        return RP
      },
      fS = RS((function(PP, JP) {
        return Array.isArray(JP) ? JP.map(PP) : Object.keys(JP).map((function(PP) {
          return JP[PP]
        })).map(PP)
      })),
      sS = function() {
        for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
        if (!JP.length) return Vs;
        var AP = JP.reverse(),
          fP = AP[0],
          sP = AP.slice(1);
        return function() {
          return sP.reduce((function(PP, JP) {
            return JP(PP)
          }), fP.apply(void 0, arguments))
        }
      },
      SS = function(PP) {
        return Array.isArray(PP) ? PP.reverse() : PP.split("").reverse.join("")
      },
      GS = function(PP) {
        var JP = null,
          RP = null;
        return function() {
          for (var AP = arguments.length, fP = new Array(AP), sP = 0; sP < AP; sP++) fP[sP] = arguments[sP];
          return JP && fP.every((function(PP, RP) {
            return PP === JP[RP]
          })) ? RP : (JP = fP, RP = PP.apply(void 0, fP))
        }
      };
    const lS = {
      rangeStep: function(PP, JP, RP) {
        for (var AP = new(Us())(PP), fP = 0, sP = []; AP.lt(JP) && fP < 1e5;) sP.push(AP.toNumber()), AP = AP.add(RP), fP++;
        return sP
      },
      getDigitCount: function(PP) {
        return 0 === PP ? 1 : Math.floor(new(Us())(PP).abs().log(10).toNumber()) + 1
      },
      interpolateNumber: RS((function(PP, JP, RP) {
        var AP = +PP;
        return AP + RP * (+JP - AP)
      })),
      uninterpolateNumber: RS((function(PP, JP, RP) {
        var AP = JP - +PP;
        return (RP - PP) / (AP = AP || 1 / 0)
      })),
      uninterpolateTruncation: RS((function(PP, JP, RP) {
        var AP = JP - +PP;
        return AP = AP || 1 / 0, Math.max(0, Math.min(1, (RP - PP) / AP))
      }))
    };

    function wS(PP) {
      return function(PP) {
        if (Array.isArray(PP)) return jS(PP)
      }(PP) || function(PP) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(PP)) return Array.from(PP)
      }(PP) || gS(PP) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function IS(PP, JP) {
      return function(PP) {
        if (Array.isArray(PP)) return PP
      }(PP) || function(PP, JP) {
        if ("undefined" === typeof Symbol || !(Symbol.iterator in Object(PP))) return;
        var RP = [],
          AP = !0,
          fP = !1,
          sP = void 0;
        try {
          for (var SP, GP = PP[Symbol.iterator](); !(AP = (SP = GP.next()).done) && (RP.push(SP.value), !JP || RP.length !== JP); AP = !0);
        } catch (lP) {
          fP = !0, sP = lP
        } finally {
          try {
            AP || null == GP.return || GP.return()
          } finally {
            if (fP) throw sP
          }
        }
        return RP
      }(PP, JP) || gS(PP, JP) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function gS(PP, JP) {
      if (PP) {
        if ("string" === typeof PP) return jS(PP, JP);
        var RP = Object.prototype.toString.call(PP).slice(8, -1);
        return "Object" === RP && PP.constructor && (RP = PP.constructor.name), "Map" === RP || "Set" === RP ? Array.from(PP) : "Arguments" === RP || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(RP) ? jS(PP, JP) : void 0
      }
    }

    function jS(PP, JP) {
      (null == JP || JP > PP.length) && (JP = PP.length);
      for (var RP = 0, AP = new Array(JP); RP < JP; RP++) AP[RP] = PP[RP];
      return AP
    }

    function vS(PP) {
      var JP = IS(PP, 2),
        RP = JP[0],
        AP = JP[1],
        fP = RP,
        sP = AP;
      return RP > AP && (fP = AP, sP = RP), [fP, sP]
    }

    function yS(PP, JP, RP) {
      if (PP.lte(0)) return new(Us())(0);
      var AP = lS.getDigitCount(PP.toNumber()),
        fP = new(Us())(10).pow(AP),
        sP = PP.div(fP),
        SP = 1 !== AP ? .05 : .1,
        GP = new(Us())(Math.ceil(sP.div(SP).toNumber())).add(RP).mul(SP).mul(fP);
      return JP ? GP : new(Us())(Math.ceil(GP))
    }

    function zS(PP, JP, RP) {
      var AP = 1,
        fP = new(Us())(PP);
      if (!fP.isint() && RP) {
        var sP = Math.abs(PP);
        sP < 1 ? (AP = new(Us())(10).pow(lS.getDigitCount(PP) - 1), fP = new(Us())(Math.floor(fP.div(AP).toNumber())).mul(AP)) : sP > 1 && (fP = new(Us())(Math.floor(PP)))
      } else 0 === PP ? fP = new(Us())(Math.floor((JP - 1) / 2)) : RP || (fP = new(Us())(Math.floor(PP)));
      var SP = Math.floor((JP - 1) / 2);
      return sS(fS((function(PP) {
        return fP.add(new(Us())(PP - SP).mul(AP)).toNumber()
      })), AS)(0, JP)
    }

    function pS(PP, JP, RP, AP) {
      var fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      if (!Number.isFinite((JP - PP) / (RP - 1))) return {
        step: new(Us())(0),
        tickMin: new(Us())(0),
        tickMax: new(Us())(0)
      };
      var sP, SP = yS(new(Us())(JP).sub(PP).div(RP - 1), AP, fP);
      sP = PP <= 0 && JP >= 0 ? new(Us())(0) : (sP = new(Us())(PP).add(JP).div(2)).sub(new(Us())(sP).mod(SP));
      var GP = Math.ceil(sP.sub(PP).div(SP).toNumber()),
        lP = Math.ceil(new(Us())(JP).sub(sP).div(SP).toNumber()),
        wP = GP + lP + 1;
      return wP > RP ? pS(PP, JP, RP, AP, fP + 1) : (wP < RP && (lP = JP > 0 ? lP + (RP - wP) : lP, GP = JP > 0 ? GP : GP + (RP - wP)), {
        step: SP,
        tickMin: sP.sub(new(Us())(GP).mul(SP)),
        tickMax: sP.add(new(Us())(lP).mul(SP))
      })
    }
    var xS = GS((function(PP) {
        var JP = IS(PP, 2),
          RP = JP[0],
          AP = JP[1],
          fP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          sP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          SP = Math.max(fP, 2),
          GP = IS(vS([RP, AP]), 2),
          lP = GP[0],
          wP = GP[1];
        if (lP === -1 / 0 || wP === 1 / 0) {
          var IP = wP === 1 / 0 ? [lP].concat(wS(AS(0, fP - 1).map((function() {
            return 1 / 0
          })))) : [].concat(wS(AS(0, fP - 1).map((function() {
            return -1 / 0
          }))), [wP]);
          return RP > AP ? SS(IP) : IP
        }
        if (lP === wP) return zS(lP, fP, sP);
        var gP = pS(lP, wP, SP, sP),
          jP = gP.step,
          vP = gP.tickMin,
          yP = gP.tickMax,
          zP = lS.rangeStep(vP, yP.add(new(Us())(.1).mul(jP)), jP);
        return RP > AP ? SS(zP) : zP
      })),
      LS = (GS((function(PP) {
        var JP = IS(PP, 2),
          RP = JP[0],
          AP = JP[1],
          fP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          sP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          SP = Math.max(fP, 2),
          GP = IS(vS([RP, AP]), 2),
          lP = GP[0],
          wP = GP[1];
        if (lP === -1 / 0 || wP === 1 / 0) return [RP, AP];
        if (lP === wP) return zS(lP, fP, sP);
        var IP = yS(new(Us())(wP).sub(lP).div(SP - 1), sP, 0),
          gP = sS(fS((function(PP) {
            return new(Us())(lP).add(new(Us())(PP).mul(IP)).toNumber()
          })), AS)(0, SP).filter((function(PP) {
            return PP >= lP && PP <= wP
          }));
        return RP > AP ? SS(gP) : gP
      })), GS((function(PP, JP) {
        var RP = IS(PP, 2),
          AP = RP[0],
          fP = RP[1],
          sP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          SP = IS(vS([AP, fP]), 2),
          GP = SP[0],
          lP = SP[1];
        if (GP === -1 / 0 || lP === 1 / 0) return [AP, fP];
        if (GP === lP) return [GP];
        var wP = Math.max(JP, 2),
          IP = yS(new(Us())(lP).sub(GP).div(wP - 1), sP, 0),
          gP = [].concat(wS(lS.rangeStep(new(Us())(GP), new(Us())(lP).sub(new(Us())(.99).mul(IP)), IP)), [lP]);
        return AP > fP ? SS(gP) : gP
      }))),
      HS = RP(8296),
      ZS = RP(7247),
      nS = RP(7494),
      DS = RP(8299);

    function TS(PP) {
      return TS = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, TS(PP)
    }

    function hS(PP) {
      return function(PP) {
        if (Array.isArray(PP)) return aS(PP)
      }(PP) || function(PP) {
        if ("undefined" !== typeof Symbol && null != PP[Symbol.iterator] || null != PP["@@iterator"]) return Array.from(PP)
      }(PP) || function(PP, JP) {
        if (!PP) return;
        if ("string" === typeof PP) return aS(PP, JP);
        var RP = Object.prototype.toString.call(PP).slice(8, -1);
        "Object" === RP && PP.constructor && (RP = PP.constructor.name);
        if ("Map" === RP || "Set" === RP) return Array.from(PP);
        if ("Arguments" === RP || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(RP)) return aS(PP, JP)
      }(PP) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function aS(PP, JP) {
      (null == JP || JP > PP.length) && (JP = PP.length);
      for (var RP = 0, AP = new Array(JP); RP < JP; RP++) AP[RP] = PP[RP];
      return AP
    }

    function YS(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function iS(PP) {
      for (var JP = 1; JP < arguments.length; JP++) {
        var RP = null != arguments[JP] ? arguments[JP] : {};
        JP % 2 ? YS(Object(RP), !0).forEach((function(JP) {
          WS(PP, JP, RP[JP])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : YS(Object(RP)).forEach((function(JP) {
          Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
        }))
      }
      return PP
    }

    function WS(PP, JP, RP) {
      return (JP = function(PP) {
        var JP = function(PP, JP) {
          if ("object" != TS(PP) || !PP) return PP;
          var RP = PP[Symbol.toPrimitive];
          if (void 0 !== RP) {
            var AP = RP.call(PP, JP || "default");
            if ("object" != TS(AP)) return AP;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JP ? String : Number)(PP)
        }(PP, "string");
        return "symbol" == TS(JP) ? JP : JP + ""
      }(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }

    function mS(PP, JP, RP) {
      return Ws()(PP) || Ws()(JP) ? RP : (0, ZS.w)(JP) ? Ns()(PP, JP, RP) : Os()(JP) ? JP(PP) : RP
    }

    function OS(PP, JP, RP, AP) {
      var fP = Fs()(PP, (function(PP) {
        return mS(PP, JP)
      }));
      if ("number" === RP) {
        var sP = fP.filter((function(PP) {
          return (0, ZS.A)(PP) || parseFloat(PP)
        }));
        return sP.length ? [Ys()(sP), hs()(sP)] : [1 / 0, -1 / 0]
      }
      return (AP ? fP.filter((function(PP) {
        return !Ws()(PP)
      })) : fP).map((function(PP) {
        return (0, ZS.w)(PP) || PP instanceof Date ? PP : ""
      }))
    }
    var rS = function(PP) {
        var JP, RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          AP = arguments.length > 2 ? arguments[2] : void 0,
          fP = arguments.length > 3 ? arguments[3] : void 0,
          sP = -1,
          SP = null !== (JP = null === RP || void 0 === RP ? void 0 : RP.length) && void 0 !== JP ? JP : 0;
        if (SP <= 1) return 0;
        if (fP && "angleAxis" === fP.axisType && Math.abs(Math.abs(fP.range[1] - fP.range[0]) - 360) <= 1e-6)
          for (var GP = fP.range, lP = 0; lP < SP; lP++) {
            var wP = lP > 0 ? AP[lP - 1].coordinate : AP[SP - 1].coordinate,
              IP = AP[lP].coordinate,
              gP = lP >= SP - 1 ? AP[0].coordinate : AP[lP + 1].coordinate,
              jP = void 0;
            if ((0, ZS.F)(IP - wP) !== (0, ZS.F)(gP - IP)) {
              var vP = [];
              if ((0, ZS.F)(gP - IP) === (0, ZS.F)(GP[1] - GP[0])) {
                jP = gP;
                var yP = IP + GP[1] - GP[0];
                vP[0] = Math.min(yP, (yP + wP) / 2), vP[1] = Math.max(yP, (yP + wP) / 2)
              } else {
                jP = wP;
                var zP = gP + GP[1] - GP[0];
                vP[0] = Math.min(IP, (zP + IP) / 2), vP[1] = Math.max(IP, (zP + IP) / 2)
              }
              var pP = [Math.min(IP, (jP + IP) / 2), Math.max(IP, (jP + IP) / 2)];
              if (PP > pP[0] && PP <= pP[1] || PP >= vP[0] && PP <= vP[1]) {
                sP = AP[lP].index;
                break
              }
            } else {
              var xP = Math.min(wP, gP),
                LP = Math.max(wP, gP);
              if (PP > (xP + IP) / 2 && PP <= (LP + IP) / 2) {
                sP = AP[lP].index;
                break
              }
            }
          } else
            for (var HP = 0; HP < SP; HP++)
              if (0 === HP && PP <= (RP[HP].coordinate + RP[HP + 1].coordinate) / 2 || HP > 0 && HP < SP - 1 && PP > (RP[HP].coordinate + RP[HP - 1].coordinate) / 2 && PP <= (RP[HP].coordinate + RP[HP + 1].coordinate) / 2 || HP === SP - 1 && PP > (RP[HP].coordinate + RP[HP - 1].coordinate) / 2) {
                sP = RP[HP].index;
                break
              } return sP
      },
      XS = function(PP) {
        var JP, RP, AP = PP.type.displayName,
          fP = null !== (JP = PP.type) && void 0 !== JP && JP.defaultProps ? iS(iS({}, PP.type.defaultProps), PP.props) : PP.props,
          sP = fP.stroke,
          SP = fP.fill;
        switch (AP) {
          case "Line":
            RP = sP;
            break;
          case "Area":
          case "Radar":
            RP = sP && "none" !== sP ? sP : SP;
            break;
          default:
            RP = SP
        }
        return RP
      },
      oS = function(PP) {
        var JP = PP.barSize,
          RP = PP.totalSize,
          AP = PP.stackGroups,
          fP = void 0 === AP ? {} : AP;
        if (!fP) return {};
        for (var sP = {}, SP = Object.keys(fP), GP = 0, lP = SP.length; GP < lP; GP++)
          for (var wP = fP[SP[GP]].stackGroups, IP = Object.keys(wP), gP = 0, jP = IP.length; gP < jP; gP++) {
            var vP = wP[IP[gP]],
              yP = vP.items,
              zP = vP.cateAxisId,
              pP = yP.filter((function(PP) {
                return (0, nS.j)(PP.type).indexOf("Bar") >= 0
              }));
            if (pP && pP.length) {
              var xP = pP[0].type.defaultProps,
                LP = void 0 !== xP ? iS(iS({}, xP), pP[0].props) : pP[0].props,
                HP = LP.barSize,
                ZP = LP[zP];
              sP[ZP] || (sP[ZP] = []);
              var nP = Ws()(HP) ? JP : HP;
              sP[ZP].push({
                item: pP[0],
                stackList: pP.slice(1),
                barSize: Ws()(nP) ? void 0 : (0, ZS.n)(nP, RP, 0)
              })
            }
          }
        return sP
      },
      NS = function(PP) {
        var JP = PP.barGap,
          RP = PP.barCategoryGap,
          AP = PP.bandSize,
          fP = PP.sizeList,
          sP = void 0 === fP ? [] : fP,
          SP = PP.maxBarSize,
          GP = sP.length;
        if (GP < 1) return null;
        var lP, wP = (0, ZS.n)(JP, AP, 0, !0),
          IP = [];
        if (sP[0].barSize === +sP[0].barSize) {
          var gP = !1,
            jP = AP / GP,
            vP = sP.reduce((function(PP, JP) {
              return PP + JP.barSize || 0
            }), 0);
          (vP += (GP - 1) * wP) >= AP && (vP -= (GP - 1) * wP, wP = 0), vP >= AP && jP > 0 && (gP = !0, vP = GP * (jP *= .9));
          var yP = {
            offset: ((AP - vP) / 2 | 0) - wP,
            size: 0
          };
          lP = sP.reduce((function(PP, JP) {
            var RP = {
                item: JP.item,
                position: {
                  offset: yP.offset + yP.size + wP,
                  size: gP ? jP : JP.barSize
                }
              },
              AP = [].concat(hS(PP), [RP]);
            return yP = AP[AP.length - 1].position, JP.stackList && JP.stackList.length && JP.stackList.forEach((function(PP) {
              AP.push({
                item: PP,
                position: yP
              })
            })), AP
          }), IP)
        } else {
          var zP = (0, ZS.n)(RP, AP, 0, !0);
          AP - 2 * zP - (GP - 1) * wP <= 0 && (wP = 0);
          var pP = (AP - 2 * zP - (GP - 1) * wP) / GP;
          pP > 1 && (pP >>= 0);
          var xP = SP === +SP ? Math.min(pP, SP) : pP;
          lP = sP.reduce((function(PP, JP, RP) {
            var AP = [].concat(hS(PP), [{
              item: JP.item,
              position: {
                offset: zP + (pP + wP) * RP + (pP - xP) / 2,
                size: xP
              }
            }]);
            return JP.stackList && JP.stackList.length && JP.stackList.forEach((function(PP) {
              AP.push({
                item: PP,
                position: AP[AP.length - 1].position
              })
            })), AP
          }), IP)
        }
        return lP
      },
      cS = function(PP, JP, RP, AP) {
        var fP = RP.children,
          sP = RP.width,
          SP = RP.margin,
          GP = sP - (SP.left || 0) - (SP.right || 0),
          lP = (0, DS.d)({
            children: fP,
            legendWidth: GP
          });
        if (lP) {
          var wP = AP || {},
            IP = wP.width,
            gP = wP.height,
            jP = lP.align,
            vP = lP.verticalAlign,
            yP = lP.layout;
          if (("vertical" === yP || "horizontal" === yP && "middle" === vP) && "center" !== jP && (0, ZS.A)(PP[jP])) return iS(iS({}, PP), {}, WS({}, jP, PP[jP] + (IP || 0)));
          if (("horizontal" === yP || "vertical" === yP && "center" === jP) && "middle" !== vP && (0, ZS.A)(PP[vP])) return iS(iS({}, PP), {}, WS({}, vP, PP[vP] + (gP || 0)))
        }
        return PP
      },
      FS = function(PP, JP, RP, AP, fP) {
        var sP = JP.props.children,
          SP = (0, nS.f)(sP, HS.c).filter((function(PP) {
            return function(PP, JP, RP) {
              return !!Ws()(JP) || ("horizontal" === PP ? "yAxis" === JP : "vertical" === PP || "x" === RP ? "xAxis" === JP : "y" !== RP || "yAxis" === JP)
            }(AP, fP, PP.props.direction)
          }));
        if (SP && SP.length) {
          var GP = SP.map((function(PP) {
            return PP.props.dataKey
          }));
          return PP.reduce((function(PP, JP) {
            var AP = mS(JP, RP);
            if (Ws()(AP)) return PP;
            var fP = Array.isArray(AP) ? [Ys()(AP), hs()(AP)] : [AP, AP],
              sP = GP.reduce((function(PP, RP) {
                var AP = mS(JP, RP, 0),
                  sP = fP[0] - Math.abs(Array.isArray(AP) ? AP[0] : AP),
                  SP = fP[1] + Math.abs(Array.isArray(AP) ? AP[1] : AP);
                return [Math.min(sP, PP[0]), Math.max(SP, PP[1])]
              }), [1 / 0, -1 / 0]);
            return [Math.min(sP[0], PP[0]), Math.max(sP[1], PP[1])]
          }), [1 / 0, -1 / 0])
        }
        return null
      },
      kS = function(PP, JP, RP, AP, fP) {
        var sP = JP.map((function(JP) {
          return FS(PP, JP, RP, fP, AP)
        })).filter((function(PP) {
          return !Ws()(PP)
        }));
        return sP && sP.length ? sP.reduce((function(PP, JP) {
          return [Math.min(PP[0], JP[0]), Math.max(PP[1], JP[1])]
        }), [1 / 0, -1 / 0]) : null
      },
      qS = function(PP, JP, RP, AP, fP) {
        var sP = JP.map((function(JP) {
          var sP = JP.props.dataKey;
          return "number" === RP && sP && FS(PP, JP, sP, AP) || OS(PP, sP, RP, fP)
        }));
        if ("number" === RP) return sP.reduce((function(PP, JP) {
          return [Math.min(PP[0], JP[0]), Math.max(PP[1], JP[1])]
        }), [1 / 0, -1 / 0]);
        var SP = {};
        return sP.reduce((function(PP, JP) {
          for (var RP = 0, AP = JP.length; RP < AP; RP++) SP[JP[RP]] || (SP[JP[RP]] = !0, PP.push(JP[RP]));
          return PP
        }), [])
      },
      eS = function(PP, JP) {
        return "horizontal" === PP && "xAxis" === JP || "vertical" === PP && "yAxis" === JP || "centric" === PP && "angleAxis" === JP || "radial" === PP && "radiusAxis" === JP
      },
      dS = function(PP, JP, RP, AP) {
        if (AP) return PP.map((function(PP) {
          return PP.coordinate
        }));
        var fP, sP, SP = PP.map((function(PP) {
          return PP.coordinate === JP && (fP = !0), PP.coordinate === RP && (sP = !0), PP.coordinate
        }));
        return fP || SP.push(JP), sP || SP.push(RP), SP
      },
      KS = function(PP, JP, RP) {
        if (!PP) return null;
        var AP = PP.scale,
          fP = PP.duplicateDomain,
          sP = PP.type,
          SP = PP.range,
          GP = "scaleBand" === PP.realScaleType ? AP.bandwidth() / 2 : 2,
          lP = (JP || RP) && "category" === sP && AP.bandwidth ? AP.bandwidth() / GP : 0;
        return lP = "angleAxis" === PP.axisType && (null === SP || void 0 === SP ? void 0 : SP.length) >= 2 ? 2 * (0, ZS.F)(SP[0] - SP[1]) * lP : lP, JP && (PP.ticks || PP.niceTicks) ? (PP.ticks || PP.niceTicks).map((function(PP) {
          var JP = fP ? fP.indexOf(PP) : PP;
          return {
            coordinate: AP(JP) + lP,
            value: PP,
            offset: lP
          }
        })).filter((function(PP) {
          return !qs()(PP.coordinate)
        })) : PP.isCategorical && PP.categoricalDomain ? PP.categoricalDomain.map((function(PP, JP) {
          return {
            coordinate: AP(PP) + lP,
            value: PP,
            index: JP,
            offset: lP
          }
        })) : AP.ticks && !RP ? AP.ticks(PP.tickCount).map((function(PP) {
          return {
            coordinate: AP(PP) + lP,
            value: PP,
            offset: lP
          }
        })) : AP.domain().map((function(PP, JP) {
          return {
            coordinate: AP(PP) + lP,
            value: fP ? fP[PP] : PP,
            index: JP,
            offset: lP
          }
        }))
      },
      BS = new WeakMap,
      QS = function(PP, JP) {
        if ("function" !== typeof JP) return PP;
        BS.has(PP) || BS.set(PP, new WeakMap);
        var RP = BS.get(PP);
        if (RP.has(JP)) return RP.get(JP);
        var AP = function() {
          PP.apply(void 0, arguments), JP.apply(void 0, arguments)
        };
        return RP.set(JP, AP), AP
      },
      CS = function(PP, JP, RP) {
        var sP = PP.scale,
          SP = PP.type,
          GP = PP.layout,
          lP = PP.axisType;
        if ("auto" === sP) return "radial" === GP && "radiusAxis" === lP ? {
          scale: fP.c(),
          realScaleType: "band"
        } : "radial" === GP && "angleAxis" === lP ? {
          scale: UJ(),
          realScaleType: "linear"
        } : "category" === SP && JP && (JP.indexOf("LineChart") >= 0 || JP.indexOf("AreaChart") >= 0 || JP.indexOf("ComposedChart") >= 0 && !RP) ? {
          scale: fP.g(),
          realScaleType: "point"
        } : "category" === SP ? {
          scale: fP.c(),
          realScaleType: "band"
        } : {
          scale: UJ(),
          realScaleType: "linear"
        };
        if (Xs()(sP)) {
          var wP = "scale".concat(ds()(sP));
          return {
            scale: (AP[wP] || fP.g)(),
            realScaleType: AP[wP] ? wP : "point"
          }
        }
        return Os()(sP) ? {
          scale: sP
        } : {
          scale: fP.g(),
          realScaleType: "point"
        }
      },
      MS = 1e-4,
      US = function(PP) {
        var JP = PP.domain();
        if (JP && !(JP.length <= 2)) {
          var RP = JP.length,
            AP = PP.range(),
            fP = Math.min(AP[0], AP[1]) - MS,
            sP = Math.max(AP[0], AP[1]) + MS,
            SP = PP(JP[0]),
            GP = PP(JP[RP - 1]);
          (SP < fP || SP > sP || GP < fP || GP > sP) && PP.domain([JP[0], JP[RP - 1]])
        }
      },
      tS = function(PP, JP) {
        if (!PP) return null;
        for (var RP = 0, AP = PP.length; RP < AP; RP++)
          if (PP[RP].item === JP) return PP[RP].position;
        return null
      },
      bS = function(PP, JP) {
        if (!JP || 2 !== JP.length || !(0, ZS.A)(JP[0]) || !(0, ZS.A)(JP[1])) return PP;
        var RP = Math.min(JP[0], JP[1]),
          AP = Math.max(JP[0], JP[1]),
          fP = [PP[0], PP[1]];
        return (!(0, ZS.A)(PP[0]) || PP[0] < RP) && (fP[0] = RP), (!(0, ZS.A)(PP[1]) || PP[1] > AP) && (fP[1] = AP), fP[0] > AP && (fP[0] = AP), fP[1] < RP && (fP[1] = RP), fP
      },
      VS = {
        sign: function(PP) {
          var JP = PP.length;
          if (!(JP <= 0))
            for (var RP = 0, AP = PP[0].length; RP < AP; ++RP)
              for (var fP = 0, sP = 0, SP = 0; SP < JP; ++SP) {
                var GP = qs()(PP[SP][RP][1]) ? PP[SP][RP][0] : PP[SP][RP][1];
                GP >= 0 ? (PP[SP][RP][0] = fP, PP[SP][RP][1] = fP + GP, fP = PP[SP][RP][1]) : (PP[SP][RP][0] = sP, PP[SP][RP][1] = sP + GP, sP = PP[SP][RP][1])
              }
        },
        expand: function(PP, JP) {
          if ((AP = PP.length) > 0) {
            for (var RP, AP, fP, sP = 0, SP = PP[0].length; sP < SP; ++sP) {
              for (fP = RP = 0; RP < AP; ++RP) fP += PP[RP][sP][1] || 0;
              if (fP)
                for (RP = 0; RP < AP; ++RP) PP[RP][sP][1] /= fP
            }
            xs(PP, JP)
          }
        },
        none: xs,
        silhouette: function(PP, JP) {
          if ((RP = PP.length) > 0) {
            for (var RP, AP = 0, fP = PP[JP[0]], sP = fP.length; AP < sP; ++AP) {
              for (var SP = 0, GP = 0; SP < RP; ++SP) GP += PP[SP][AP][1] || 0;
              fP[AP][1] += fP[AP][0] = -GP / 2
            }
            xs(PP, JP)
          }
        },
        wiggle: function(PP, JP) {
          if ((fP = PP.length) > 0 && (AP = (RP = PP[JP[0]]).length) > 0) {
            for (var RP, AP, fP, sP = 0, SP = 1; SP < AP; ++SP) {
              for (var GP = 0, lP = 0, wP = 0; GP < fP; ++GP) {
                for (var IP = PP[JP[GP]], gP = IP[SP][1] || 0, jP = (gP - (IP[SP - 1][1] || 0)) / 2, vP = 0; vP < GP; ++vP) {
                  var yP = PP[JP[vP]];
                  jP += (yP[SP][1] || 0) - (yP[SP - 1][1] || 0)
                }
                lP += gP, wP += jP * gP
              }
              RP[SP - 1][1] += RP[SP - 1][0] = sP, lP && (sP -= wP / lP)
            }
            RP[SP - 1][1] += RP[SP - 1][0] = sP, xs(PP, JP)
          }
        },
        positive: function(PP) {
          var JP = PP.length;
          if (!(JP <= 0))
            for (var RP = 0, AP = PP[0].length; RP < AP; ++RP)
              for (var fP = 0, sP = 0; sP < JP; ++sP) {
                var SP = qs()(PP[sP][RP][1]) ? PP[sP][RP][0] : PP[sP][RP][1];
                SP >= 0 ? (PP[sP][RP][0] = fP, PP[sP][RP][1] = fP + SP, fP = PP[sP][RP][1]) : (PP[sP][RP][0] = 0, PP[sP][RP][1] = 0)
              }
        }
      },
      ES = function(PP, JP, RP) {
        var AP = JP.map((function(PP) {
            return PP.props.dataKey
          })),
          fP = VS[RP],
          sP = function() {
            var PP = (0, Hs.d)([]),
              JP = Zs,
              RP = xs,
              AP = ns;

            function fP(fP) {
              var sP, SP, GP = Array.from(PP.apply(this, arguments), Ds),
                lP = GP.length,
                wP = -1;
              for (const PP of fP)
                for (sP = 0, ++wP; sP < lP; ++sP)(GP[sP][wP] = [0, +AP(PP, GP[sP].key, wP, fP)]).data = PP;
              for (sP = 0, SP = (0, Ls.d)(JP(GP)); sP < lP; ++sP) GP[SP[sP]].index = sP;
              return RP(GP, SP), GP
            }
            return fP.keys = function(JP) {
              return arguments.length ? (PP = "function" === typeof JP ? JP : (0, Hs.d)(Array.from(JP)), fP) : PP
            }, fP.value = function(PP) {
              return arguments.length ? (AP = "function" === typeof PP ? PP : (0, Hs.d)(+PP), fP) : AP
            }, fP.order = function(PP) {
              return arguments.length ? (JP = null == PP ? Zs : "function" === typeof PP ? PP : (0, Hs.d)(Array.from(PP)), fP) : JP
            }, fP.offset = function(PP) {
              return arguments.length ? (RP = null == PP ? xs : PP, fP) : RP
            }, fP
          }().keys(AP).value((function(PP, JP) {
            return +mS(PP, JP, 0)
          })).order(Zs).offset(fP);
        return sP(PP)
      },
      uS = function(PP, JP, RP, AP, fP, sP) {
        if (!PP) return null;
        var SP = (sP ? JP.reverse() : JP).reduce((function(PP, JP) {
          var fP, sP = null !== (fP = JP.type) && void 0 !== fP && fP.defaultProps ? iS(iS({}, JP.type.defaultProps), JP.props) : JP.props,
            SP = sP.stackId;
          if (sP.hide) return PP;
          var GP = sP[RP],
            lP = PP[GP] || {
              hasStack: !1,
              stackGroups: {}
            };
          if ((0, ZS.w)(SP)) {
            var wP = lP.stackGroups[SP] || {
              numericAxisId: RP,
              cateAxisId: AP,
              items: []
            };
            wP.items.push(JP), lP.hasStack = !0, lP.stackGroups[SP] = wP
          } else lP.stackGroups[(0, ZS.I)("_stackId_")] = {
            numericAxisId: RP,
            cateAxisId: AP,
            items: [JP]
          };
          return iS(iS({}, PP), {}, WS({}, GP, lP))
        }), {});
        return Object.keys(SP).reduce((function(JP, sP) {
          var GP = SP[sP];
          if (GP.hasStack) {
            GP.stackGroups = Object.keys(GP.stackGroups).reduce((function(JP, sP) {
              var SP = GP.stackGroups[sP];
              return iS(iS({}, JP), {}, WS({}, sP, {
                numericAxisId: RP,
                cateAxisId: AP,
                items: SP.items,
                stackedData: ES(PP, SP.items, fP)
              }))
            }), {})
          }
          return iS(iS({}, JP), {}, WS({}, sP, GP))
        }), {})
      },
      PG = function(PP, JP) {
        var RP = JP.realScaleType,
          AP = JP.type,
          fP = JP.tickCount,
          sP = JP.originalDomain,
          SP = JP.allowDecimals,
          GP = RP || JP.scale;
        if ("auto" !== GP && "linear" !== GP) return null;
        if (fP && "number" === AP && sP && ("auto" === sP[0] || "auto" === sP[1])) {
          var lP = PP.domain();
          if (!lP.length) return null;
          var wP = xS(lP, fP, SP);
          return PP.domain([Ys()(wP), hs()(wP)]), {
            niceTicks: wP
          }
        }
        if (fP && "number" === AP) {
          var IP = PP.domain();
          return {
            niceTicks: LS(IP, fP, SP)
          }
        }
        return null
      };

    function JG(PP) {
      var JP = PP.axis,
        RP = PP.ticks,
        AP = PP.bandSize,
        fP = PP.entry,
        sP = PP.index,
        SP = PP.dataKey;
      if ("category" === JP.type) {
        if (!JP.allowDuplicatedCategory && JP.dataKey && !Ws()(fP[JP.dataKey])) {
          var GP = (0, ZS.g)(RP, "value", fP[JP.dataKey]);
          if (GP) return GP.coordinate + AP / 2
        }
        return RP[sP] ? RP[sP].coordinate + AP / 2 : null
      }
      var lP = mS(fP, Ws()(SP) ? JP.dataKey : SP);
      return Ws()(lP) ? null : JP.scale(lP)
    }
    var RG = function(PP) {
        var JP = PP.axis,
          RP = PP.ticks,
          AP = PP.offset,
          fP = PP.bandSize,
          sP = PP.entry,
          SP = PP.index;
        if ("category" === JP.type) return RP[SP] ? RP[SP].coordinate + AP : null;
        var GP = mS(sP, JP.dataKey, JP.domain[SP]);
        return Ws()(GP) ? null : JP.scale(GP) - fP / 2 + AP
      },
      AG = function(PP) {
        var JP = PP.numericAxis,
          RP = JP.scale.domain();
        if ("number" === JP.type) {
          var AP = Math.min(RP[0], RP[1]),
            fP = Math.max(RP[0], RP[1]);
          return AP <= 0 && fP >= 0 ? 0 : fP < 0 ? fP : AP
        }
        return RP[0]
      },
      fG = function(PP, JP) {
        var RP, AP = (null !== (RP = PP.type) && void 0 !== RP && RP.defaultProps ? iS(iS({}, PP.type.defaultProps), PP.props) : PP.props).stackId;
        if ((0, ZS.w)(AP)) {
          var fP = JP[AP];
          if (fP) {
            var sP = fP.items.indexOf(PP);
            return sP >= 0 ? fP.stackedData[sP] : null
          }
        }
        return null
      },
      sG = function(PP, JP, RP) {
        return Object.keys(PP).reduce((function(AP, fP) {
          var sP = PP[fP].stackedData.reduce((function(PP, AP) {
            var fP = AP.slice(JP, RP + 1).reduce((function(PP, JP) {
              return [Ys()(JP.concat([PP[0]]).filter(ZS.A)), hs()(JP.concat([PP[1]]).filter(ZS.A))]
            }), [1 / 0, -1 / 0]);
            return [Math.min(PP[0], fP[0]), Math.max(PP[1], fP[1])]
          }), [1 / 0, -1 / 0]);
          return [Math.min(sP[0], AP[0]), Math.max(sP[1], AP[1])]
        }), [1 / 0, -1 / 0]).map((function(PP) {
          return PP === 1 / 0 || PP === -1 / 0 ? 0 : PP
        }))
      },
      SG = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      GG = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      lG = function(PP, JP, RP) {
        if (Os()(PP)) return PP(JP, RP);
        if (!Array.isArray(PP)) return JP;
        var AP = [];
        if ((0, ZS.A)(PP[0])) AP[0] = RP ? PP[0] : Math.min(PP[0], JP[0]);
        else if (SG.test(PP[0])) {
          var fP = +SG.exec(PP[0])[1];
          AP[0] = JP[0] - fP
        } else Os()(PP[0]) ? AP[0] = PP[0](JP[0]) : AP[0] = JP[0];
        if ((0, ZS.A)(PP[1])) AP[1] = RP ? PP[1] : Math.max(PP[1], JP[1]);
        else if (GG.test(PP[1])) {
          var sP = +GG.exec(PP[1])[1];
          AP[1] = JP[1] + sP
        } else Os()(PP[1]) ? AP[1] = PP[1](JP[1]) : AP[1] = JP[1];
        return AP
      },
      wG = function(PP, JP, RP) {
        if (PP && PP.scale && PP.scale.bandwidth) {
          var AP = PP.scale.bandwidth();
          if (!RP || AP > 0) return AP
        }
        if (PP && JP && JP.length >= 2) {
          for (var fP = Cs()(JP, (function(PP) {
              return PP.coordinate
            })), sP = 1 / 0, SP = 1, GP = fP.length; SP < GP; SP++) {
            var lP = fP[SP],
              wP = fP[SP - 1];
            sP = Math.min((lP.coordinate || 0) - (wP.coordinate || 0), sP)
          }
          return sP === 1 / 0 ? 0 : sP
        }
        return RP ? void 0 : 0
      },
      IG = function(PP, JP, RP) {
        return PP && PP.length ? Bs()(PP, Ns()(RP, "type.defaultProps.domain")) ? JP : PP : JP
      },
      gG = function(PP, JP) {
        var RP = PP.type.defaultProps ? iS(iS({}, PP.type.defaultProps), PP.props) : PP.props,
          AP = RP.dataKey,
          fP = RP.name,
          sP = RP.unit,
          SP = RP.formatter,
          GP = RP.tooltipType,
          lP = RP.chartType,
          wP = RP.hide;
        return iS(iS({}, (0, nS.b)(PP, !1)), {}, {
          dataKey: AP,
          unit: sP,
          formatter: SP,
          name: fP || AP,
          color: XS(PP),
          value: mS(JP, AP),
          type: GP,
          payload: JP,
          chartType: lP,
          hide: wP
        })
      }
  },
  8217: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => jP,
      d: () => gP
    });
    var AP = RP(8063);

    function fP(PP) {
      return fP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, fP(PP)
    }

    function sP(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function SP(PP) {
      for (var JP = 1; JP < arguments.length; JP++) {
        var RP = null != arguments[JP] ? arguments[JP] : {};
        JP % 2 ? sP(Object(RP), !0).forEach((function(JP) {
          GP(PP, JP, RP[JP])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : sP(Object(RP)).forEach((function(JP) {
          Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
        }))
      }
      return PP
    }

    function GP(PP, JP, RP) {
      return (JP = function(PP) {
        var JP = function(PP, JP) {
          if ("object" != fP(PP) || !PP) return PP;
          var RP = PP[Symbol.toPrimitive];
          if (void 0 !== RP) {
            var AP = RP.call(PP, JP || "default");
            if ("object" != fP(AP)) return AP;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JP ? String : Number)(PP)
        }(PP, "string");
        return "symbol" == fP(JP) ? JP : JP + ""
      }(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }
    var lP = {
        widthCache: {},
        cacheCount: 0
      },
      wP = {
        position: "absolute",
        top: "-20000px",
        left: 0,
        padding: 0,
        margin: 0,
        border: "none",
        whiteSpace: "pre"
      },
      IP = "recharts_measurement_span";
    var gP = function(PP) {
        var JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (void 0 === PP || null === PP || AP.e.isSsr) return {
          width: 0,
          height: 0
        };
        var RP = function(PP) {
            var JP = SP({}, PP);
            return Object.keys(JP).forEach((function(PP) {
              JP[PP] || delete JP[PP]
            })), JP
          }(JP),
          fP = JSON.stringify({
            text: PP,
            copyStyle: RP
          });
        if (lP.widthCache[fP]) return lP.widthCache[fP];
        try {
          var sP = document.getElementById(IP);
          sP || ((sP = document.createElement("span")).setAttribute("id", IP), sP.setAttribute("aria-hidden", "true"), document.body.appendChild(sP));
          var GP = SP(SP({}, wP), RP);
          Object.assign(sP.style, GP), sP.textContent = "".concat(PP);
          var gP = sP.getBoundingClientRect(),
            jP = {
              width: gP.width,
              height: gP.height
            };
          return lP.widthCache[fP] = jP, ++lP.cacheCount > 2e3 && (lP.cacheCount = 0, lP.widthCache = {}), jP
        } catch (vP) {
          return {
            width: 0,
            height: 0
          }
        }
      },
      jP = function(PP) {
        return {
          top: PP.top + window.scrollY - document.documentElement.clientTop,
          left: PP.left + window.scrollX - document.documentElement.clientLeft
        }
      }
  },
  7247: (PP, JP, RP) => {
    RP.d(JP, {
      A: () => zP,
      E: () => yP,
      F: () => vP,
      I: () => HP,
      c: () => YP,
      g: () => hP,
      i: () => nP,
      j: () => aP,
      n: () => ZP,
      o: () => DP,
      p: () => TP,
      t: () => pP,
      w: () => xP
    });
    var AP = RP(7256),
      fP = RP.n(AP),
      sP = RP(7268),
      SP = RP.n(sP),
      GP = RP(7279),
      lP = RP.n(GP),
      wP = RP(7273),
      IP = RP.n(wP),
      gP = RP(7484),
      jP = RP.n(gP),
      vP = function(PP) {
        return 0 === PP ? 0 : PP > 0 ? 1 : -1
      },
      yP = function(PP) {
        return fP()(PP) && PP.indexOf("%") === PP.length - 1
      },
      zP = function(PP) {
        return IP()(PP) && !SP()(PP)
      },
      pP = function(PP) {
        return jP()(PP)
      },
      xP = function(PP) {
        return zP(PP) || fP()(PP)
      },
      LP = 0,
      HP = function(PP) {
        var JP = ++LP;
        return "".concat(PP || "").concat(JP)
      },
      ZP = function(PP, JP) {
        var RP, AP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          sP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!zP(PP) && !fP()(PP)) return AP;
        if (yP(PP)) {
          var GP = PP.indexOf("%");
          RP = JP * parseFloat(PP.slice(0, GP)) / 100
        } else RP = +PP;
        return SP()(RP) && (RP = AP), sP && RP > JP && (RP = JP), RP
      },
      nP = function(PP) {
        if (!PP) return null;
        var JP = Object.keys(PP);
        return JP && JP.length ? PP[JP[0]] : null
      },
      DP = function(PP) {
        if (!Array.isArray(PP)) return !1;
        for (var JP = PP.length, RP = {}, AP = 0; AP < JP; AP++) {
          if (RP[PP[AP]]) return !0;
          RP[PP[AP]] = !0
        }
        return !1
      },
      TP = function(PP, JP) {
        return zP(PP) && zP(JP) ? function(RP) {
          return PP + RP * (JP - PP)
        } : function() {
          return JP
        }
      };

    function hP(PP, JP, RP) {
      return PP && PP.length ? PP.find((function(PP) {
        return PP && ("function" === typeof JP ? JP(PP) : lP()(PP, JP)) === RP
      })) : null
    }
    var aP = function(PP) {
        if (!PP || !PP.length) return null;
        for (var JP = PP.length, RP = 0, AP = 0, fP = 0, sP = 0, SP = 1 / 0, GP = -1 / 0, lP = 0, wP = 0, IP = 0; IP < JP; IP++) RP += lP = PP[IP].cx || 0, AP += wP = PP[IP].cy || 0, fP += lP * wP, sP += lP * lP, SP = Math.min(SP, lP), GP = Math.max(GP, lP);
        var gP = JP * sP !== RP * RP ? (JP * fP - RP * AP) / (JP * sP - RP * RP) : 0;
        return {
          xmin: SP,
          xmax: GP,
          a: gP,
          b: (AP - gP * RP) / JP
        }
      },
      YP = function(PP, JP) {
        return zP(PP) && zP(JP) ? PP - JP : fP()(PP) && fP()(JP) ? PP.localeCompare(JP) : PP instanceof Date && JP instanceof Date ? PP.getTime() - JP.getTime() : String(PP).localeCompare(String(JP))
      }
  },
  8063: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP
    });
    var AP = {
      isSsr: !("undefined" !== typeof window && window.document && window.document.createElement && window.setTimeout),
      get: function(PP) {
        return AP[PP]
      },
      set: function(PP, JP) {
        if ("string" === typeof PP) AP[PP] = JP;
        else {
          var RP = Object.keys(PP);
          RP && RP.length && RP.forEach((function(JP) {
            AP[JP] = PP[JP]
          }))
        }
      }
    }
  },
  8324: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP
    });
    var AP = function(PP, JP) {
      var RP = PP.alwaysShow,
        AP = PP.ifOverflow;
      return RP && (AP = "extendDomain"), AP === JP
    }
  },
  7490: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => AP
    });
    var AP = function(PP, JP) {
      for (var RP = arguments.length, AP = new Array(RP > 2 ? RP - 2 : 0), fP = 2; fP < RP; fP++) AP[fP - 2] = arguments[fP]
    }
  },
  8316: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => GP,
      f: () => jP,
      h: () => wP
    });
    RP(7484), RP(71), RP(7331);

    function AP(PP) {
      return AP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, AP(PP)
    }

    function fP(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function sP(PP) {
      for (var JP = 1; JP < arguments.length; JP++) {
        var RP = null != arguments[JP] ? arguments[JP] : {};
        JP % 2 ? fP(Object(RP), !0).forEach((function(JP) {
          SP(PP, JP, RP[JP])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : fP(Object(RP)).forEach((function(JP) {
          Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
        }))
      }
      return PP
    }

    function SP(PP, JP, RP) {
      return (JP = function(PP) {
        var JP = function(PP, JP) {
          if ("object" != AP(PP) || !PP) return PP;
          var RP = PP[Symbol.toPrimitive];
          if (void 0 !== RP) {
            var fP = RP.call(PP, JP || "default");
            if ("object" != AP(fP)) return fP;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JP ? String : Number)(PP)
        }(PP, "string");
        return "symbol" == AP(JP) ? JP : JP + ""
      }(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }
    var GP = Math.PI / 180,
      lP = function(PP) {
        return 180 * PP / Math.PI
      },
      wP = function(PP, JP, RP, AP) {
        return {
          x: PP + Math.cos(-GP * AP) * RP,
          y: JP + Math.sin(-GP * AP) * RP
        }
      },
      IP = function(PP, JP) {
        var RP = PP.x,
          AP = PP.y,
          fP = JP.cx,
          sP = JP.cy,
          SP = function(PP, JP) {
            var RP = PP.x,
              AP = PP.y,
              fP = JP.x,
              sP = JP.y;
            return Math.sqrt(Math.pow(RP - fP, 2) + Math.pow(AP - sP, 2))
          }({
            x: RP,
            y: AP
          }, {
            x: fP,
            y: sP
          });
        if (SP <= 0) return {
          radius: SP
        };
        var GP = (RP - fP) / SP,
          wP = Math.acos(GP);
        return AP > sP && (wP = 2 * Math.PI - wP), {
          radius: SP,
          angle: lP(wP),
          angleInRadian: wP
        }
      },
      gP = function(PP, JP) {
        var RP = JP.startAngle,
          AP = JP.endAngle,
          fP = Math.floor(RP / 360),
          sP = Math.floor(AP / 360);
        return PP + 360 * Math.min(fP, sP)
      },
      jP = function(PP, JP) {
        var RP = PP.x,
          AP = PP.y,
          fP = IP({
            x: RP,
            y: AP
          }, JP),
          SP = fP.radius,
          GP = fP.angle,
          lP = JP.innerRadius,
          wP = JP.outerRadius;
        if (SP < lP || SP > wP) return !1;
        if (0 === SP) return !0;
        var jP, vP = function(PP) {
            var JP = PP.startAngle,
              RP = PP.endAngle,
              AP = Math.floor(JP / 360),
              fP = Math.floor(RP / 360),
              sP = Math.min(AP, fP);
            return {
              startAngle: JP - 360 * sP,
              endAngle: RP - 360 * sP
            }
          }(JP),
          yP = vP.startAngle,
          zP = vP.endAngle,
          pP = GP;
        if (yP <= zP) {
          for (; pP > zP;) pP -= 360;
          for (; pP < yP;) pP += 360;
          jP = pP >= yP && pP <= zP
        } else {
          for (; pP > yP;) pP -= 360;
          for (; pP < zP;) pP += 360;
          jP = pP >= zP && pP <= yP
        }
        return jP ? sP(sP({}, JP), {}, {
          radius: SP,
          angle: gP(pP, JP)
        }) : null
      }
  },
  7494: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => oP,
      f: () => iP,
      g: () => WP,
      j: () => TP,
      k: () => kP,
      n: () => XP,
      p: () => NP,
      s: () => qP,
      v: () => FP,
      x: () => mP
    });
    var AP = RP(7279),
      fP = RP.n(AP),
      sP = RP(7484),
      SP = RP.n(sP),
      GP = RP(7256),
      lP = RP.n(GP),
      wP = RP(7331),
      IP = RP.n(wP),
      gP = RP(7181),
      jP = RP.n(gP),
      vP = RP(71),
      yP = RP(7496),
      zP = RP(7247),
      pP = RP(7509),
      xP = RP(7513),
      LP = ["children"],
      HP = ["children"];

    function ZP(PP, JP) {
      if (null == PP) return {};
      var RP, AP, fP = function(PP, JP) {
        if (null == PP) return {};
        var RP = {};
        for (var AP in PP)
          if (Object.prototype.hasOwnProperty.call(PP, AP)) {
            if (JP.indexOf(AP) >= 0) continue;
            RP[AP] = PP[AP]
          } return RP
      }(PP, JP);
      if (Object.getOwnPropertySymbols) {
        var sP = Object.getOwnPropertySymbols(PP);
        for (AP = 0; AP < sP.length; AP++) RP = sP[AP], JP.indexOf(RP) >= 0 || Object.prototype.propertyIsEnumerable.call(PP, RP) && (fP[RP] = PP[RP])
      }
      return fP
    }

    function nP(PP) {
      return nP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, nP(PP)
    }
    var DP = {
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
      TP = function(PP) {
        return "string" === typeof PP ? PP : PP ? PP.displayName || PP.name || "Component" : ""
      },
      hP = null,
      aP = null,
      YP = function PP(JP) {
        if (JP === hP && Array.isArray(aP)) return aP;
        var RP = [];
        return vP.Children.forEach(JP, (function(JP) {
          SP()(JP) || ((0, yP.isFragment)(JP) ? RP = RP.concat(PP(JP.props.children)) : RP.push(JP))
        })), aP = RP, hP = JP, RP
      };

    function iP(PP, JP) {
      var RP = [],
        AP = [];
      return AP = Array.isArray(JP) ? JP.map((function(PP) {
        return TP(PP)
      })) : [TP(JP)], YP(PP).forEach((function(PP) {
        var JP = fP()(PP, "type.displayName") || fP()(PP, "type.name"); - 1 !== AP.indexOf(JP) && RP.push(PP)
      })), RP
    }

    function WP(PP, JP) {
      var RP = iP(PP, JP);
      return RP && RP[0]
    }
    var mP = function(PP) {
        if (!PP || !PP.props) return !1;
        var JP = PP.props,
          RP = JP.width,
          AP = JP.height;
        return !(!(0, zP.A)(RP) || RP <= 0 || !(0, zP.A)(AP) || AP <= 0)
      },
      OP = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "filter", "font", "font-face", "font-face-format", "font-face-name", "font-face-url", "foreignObject", "g", "glyph", "glyphRef", "hkern", "image", "line", "lineGradient", "marker", "mask", "metadata", "missing-glyph", "mpath", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "script", "set", "stop", "style", "svg", "switch", "symbol", "text", "textPath", "title", "tref", "tspan", "use", "view", "vkern"],
      rP = function(PP) {
        return PP && PP.type && lP()(PP.type) && OP.indexOf(PP.type) >= 0
      },
      XP = function(PP) {
        return PP && "object" === nP(PP) && "clipDot" in PP
      },
      oP = function(PP, JP, RP) {
        if (!PP || "function" === typeof PP || "boolean" === typeof PP) return null;
        var AP = PP;
        if ((0, vP.isValidElement)(PP) && (AP = PP.props), !jP()(AP)) return null;
        var fP = {};
        return Object.keys(AP).forEach((function(PP) {
          var sP;
          (function(PP, JP, RP, AP) {
            var fP, sP = null !== (fP = null === xP.c || void 0 === xP.c ? void 0 : xP.c[AP]) && void 0 !== fP ? fP : [];
            return JP.startsWith("data-") || !IP()(PP) && (AP && sP.includes(JP) || xP.f.includes(JP)) || RP && xP.b.includes(JP)
          })(null === (sP = AP) || void 0 === sP ? void 0 : sP[PP], PP, JP, RP) && (fP[PP] = AP[PP])
        })), fP
      },
      NP = function PP(JP, RP) {
        if (JP === RP) return !0;
        var AP = vP.Children.count(JP);
        if (AP !== vP.Children.count(RP)) return !1;
        if (0 === AP) return !0;
        if (1 === AP) return cP(Array.isArray(JP) ? JP[0] : JP, Array.isArray(RP) ? RP[0] : RP);
        for (var fP = 0; fP < AP; fP++) {
          var sP = JP[fP],
            SP = RP[fP];
          if (Array.isArray(sP) || Array.isArray(SP)) {
            if (!PP(sP, SP)) return !1
          } else if (!cP(sP, SP)) return !1
        }
        return !0
      },
      cP = function(PP, JP) {
        if (SP()(PP) && SP()(JP)) return !0;
        if (!SP()(PP) && !SP()(JP)) {
          var RP = PP.props || {},
            AP = RP.children,
            fP = ZP(RP, LP),
            sP = JP.props || {},
            GP = sP.children,
            lP = ZP(sP, HP);
          return AP && GP ? (0, pP.b)(fP, lP) && NP(AP, GP) : !AP && !GP && (0, pP.b)(fP, lP)
        }
        return !1
      },
      FP = function(PP, JP) {
        var RP = [],
          AP = {};
        return YP(PP).forEach((function(PP, fP) {
          if (rP(PP)) RP.push(PP);
          else if (PP) {
            var sP = TP(PP.type),
              SP = JP[sP] || {},
              GP = SP.handler,
              lP = SP.once;
            if (GP && (!lP || !AP[sP])) {
              var wP = GP(PP, sP, fP);
              RP.push(wP), AP[sP] = !0
            }
          }
        })), RP
      },
      kP = function(PP) {
        var JP = PP && PP.type;
        return JP && DP[JP] ? DP[JP] : null
      },
      qP = function(PP, JP) {
        return YP(JP).indexOf(PP)
      }
  },
  7509: (PP, JP, RP) => {
    function AP(PP, JP) {
      for (var RP in PP)
        if ({}.hasOwnProperty.call(PP, RP) && (!{}.hasOwnProperty.call(JP, RP) || PP[RP] !== JP[RP])) return !1;
      for (var AP in JP)
        if ({}.hasOwnProperty.call(JP, AP) && !{}.hasOwnProperty.call(PP, AP)) return !1;
      return !0
    }
    RP.d(JP, {
      b: () => AP
    })
  },
  8299: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => IP
    });
    var AP = RP(8130),
      fP = RP(8219),
      sP = RP(7494);

    function SP(PP) {
      return SP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, SP(PP)
    }

    function GP(PP, JP) {
      var RP = Object.keys(PP);
      if (Object.getOwnPropertySymbols) {
        var AP = Object.getOwnPropertySymbols(PP);
        JP && (AP = AP.filter((function(JP) {
          return Object.getOwnPropertyDescriptor(PP, JP).enumerable
        }))), RP.push.apply(RP, AP)
      }
      return RP
    }

    function lP(PP) {
      for (var JP = 1; JP < arguments.length; JP++) {
        var RP = null != arguments[JP] ? arguments[JP] : {};
        JP % 2 ? GP(Object(RP), !0).forEach((function(JP) {
          wP(PP, JP, RP[JP])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(PP, Object.getOwnPropertyDescriptors(RP)) : GP(Object(RP)).forEach((function(JP) {
          Object.defineProperty(PP, JP, Object.getOwnPropertyDescriptor(RP, JP))
        }))
      }
      return PP
    }

    function wP(PP, JP, RP) {
      return (JP = function(PP) {
        var JP = function(PP, JP) {
          if ("object" != SP(PP) || !PP) return PP;
          var RP = PP[Symbol.toPrimitive];
          if (void 0 !== RP) {
            var AP = RP.call(PP, JP || "default");
            if ("object" != SP(AP)) return AP;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === JP ? String : Number)(PP)
        }(PP, "string");
        return "symbol" == SP(JP) ? JP : JP + ""
      }(JP)) in PP ? Object.defineProperty(PP, JP, {
        value: RP,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : PP[JP] = RP, PP
    }
    var IP = function(PP) {
      var JP = PP.children,
        RP = PP.formattedGraphicalItems,
        SP = PP.legendWidth,
        GP = PP.legendContent,
        wP = (0, sP.g)(JP, AP.c);
      if (!wP) return null;
      var IP, gP = AP.c.defaultProps,
        jP = void 0 !== gP ? lP(lP({}, gP), wP.props) : {};
      return IP = wP.props && wP.props.payload ? wP.props && wP.props.payload : "children" === GP ? (RP || []).reduce((function(PP, JP) {
        var RP = JP.item,
          AP = JP.props,
          fP = AP.sectors || AP.data || [];
        return PP.concat(fP.map((function(PP) {
          return {
            type: wP.props.iconType || RP.props.legendType,
            value: PP.name,
            color: PP.fill,
            payload: PP
          }
        })))
      }), []) : (RP || []).map((function(PP) {
        var JP = PP.item,
          RP = JP.type.defaultProps,
          AP = void 0 !== RP ? lP(lP({}, RP), JP.props) : {},
          sP = AP.dataKey,
          SP = AP.name,
          GP = AP.legendType;
        return {
          inactive: AP.hide,
          dataKey: sP,
          type: jP.iconType || GP || "square",
          color: (0, fP.W)(JP),
          value: SP || sP,
          payload: AP
        }
      })), lP(lP(lP({}, jP), AP.c.getWithHeight(wP, SP)), {}, {
        payload: IP,
        item: wP
      })
    }
  },
  8072: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => GP
    });
    var AP = RP(8077),
      fP = RP.n(AP),
      sP = RP(7331),
      SP = RP.n(sP);

    function GP(PP, JP, RP) {
      return !0 === JP ? fP()(PP, RP) : SP()(JP) ? fP()(PP, JP) : PP
    }
  },
  7513: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => IP,
      c: () => wP,
      f: () => GP,
      g: () => gP,
      h: () => jP
    });
    var AP = RP(71),
      fP = RP(7181),
      sP = RP.n(fP);

    function SP(PP) {
      return SP = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(PP) {
        return typeof PP
      } : function(PP) {
        return PP && "function" == typeof Symbol && PP.constructor === Symbol && PP !== Symbol.prototype ? "symbol" : typeof PP
      }, SP(PP)
    }
    var GP = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "aria-flowto", "aria-haspopup", "aria-hidden", "aria-invalid", "aria-keyshortcuts", "aria-label", "aria-labelledby", "aria-level", "aria-live", "aria-modal", "aria-multiline", "aria-multiselectable", "aria-orientation", "aria-owns", "aria-placeholder", "aria-posinset", "aria-pressed", "aria-readonly", "aria-relevant", "aria-required", "aria-roledescription", "aria-rowcount", "aria-rowindex", "aria-rowspan", "aria-selected", "aria-setsize", "aria-sort", "aria-valuemax", "aria-valuemin", "aria-valuenow", "aria-valuetext", "className", "color", "height", "id", "lang", "max", "media", "method", "min", "name", "style", "target", "width", "role", "tabIndex", "accentHeight", "accumulate", "additive", "alignmentBaseline", "allowReorder", "alphabetic", "amplitude", "arabicForm", "ascent", "attributeName", "attributeType", "autoReverse", "azimuth", "baseFrequency", "baselineShift", "baseProfile", "bbox", "Yg", "bias", "by", "calcMode", "capHeight", "clip", "clipPath", "clipPathUnits", "clipRule", "colorInterpolation", "colorInterpolationFilters", "colorProfile", "colorRendering", "contentScriptType", "contentStyleType", "cursor", "cx", "cy", "d", "decelerate", "descent", "diffuseConstant", "direction", "display", "divisor", "dominantBaseline", "dur", "dx", "dy", "edgeMode", "elevation", "enableBackground", "end", "exponent", "externalResourcesRequired", "fill", "fillOpacity", "fillRule", "filter", "filterRes", "filterUnits", "floodColor", "floodOpacity", "focusable", "fontFamily", "fontSize", "fontSizeAdjust", "fontStretch", "fontStyle", "fontVariant", "fontWeight", "format", "from", "fx", "fy", "g1", "g2", "glyphName", "glyphOrientationHorizontal", "glyphOrientationVertical", "glyphRef", "gradientTransform", "gradientUnits", "hanging", "horizAdvX", "horizOriginX", "href", "ideographic", "imageRendering", "in2", "in", "intercept", "k1", "k2", "k3", "k4", "k", "kernelMatrix", "kernelUnitLength", "kerning", "keyPoints", "keySplines", "keyTimes", "lengthAdjust", "letterSpacing", "lightingColor", "limitingConeAngle", "local", "markerEnd", "markerHeight", "markerMid", "markerStart", "markerUnits", "markerWidth", "mask", "maskContentUnits", "maskUnits", "mathematical", "mode", "numOctaves", "offset", "opacity", "operator", "order", "orient", "orientation", "origin", "overflow", "overlinePosition", "overlineThickness", "paintOrder", "panose1", "pathLength", "patternContentUnits", "patternTransform", "patternUnits", "pointerEvents", "pointsAtX", "pointsAtY", "pointsAtZ", "preserveAlpha", "preserveAspectRatio", "primitiveUnits", "r", "radius", "refX", "refY", "renderingIntent", "repeatCount", "repeatDur", "requiredExtensions", "requiredFeatures", "restart", "result", "rotate", "rx", "ry", "seed", "shapeRendering", "slope", "spacing", "specularConstant", "specularExponent", "speed", "spreadMethod", "startOffset", "stdDeviation", "stemh", "stemv", "stitchTiles", "stopColor", "stopOpacity", "strikethroughPosition", "strikethroughThickness", "string", "stroke", "strokeDasharray", "strokeDashoffset", "strokeLinecap", "strokeLinejoin", "strokeMiterlimit", "strokeOpacity", "strokeWidth", "surfaceScale", "systemLanguage", "tableValues", "targetX", "targetY", "textAnchor", "textDecoration", "textLength", "textRendering", "to", "transform", "u1", "u2", "underlinePosition", "underlineThickness", "unicode", "unicodeBidi", "unicodeRange", "unitsPerEm", "vAlphabetic", "values", "vectorEffect", "version", "vertAdvY", "vertOriginX", "vertOriginY", "vHanging", "vIdeographic", "viewTarget", "visibility", "vMathematical", "widths", "wordSpacing", "writingMode", "x1", "x2", "x", "xChannelSelector", "xHeight", "xlinkActuate", "xlinkArcrole", "xlinkHref", "xlinkRole", "xlinkShow", "xlinkTitle", "xlinkType", "xmlBase", "xmlLang", "xmlns", "xmlnsXlink", "xmlSpace", "y1", "y2", "y", "yChannelSelector", "z", "zoomAndPan", "ref", "key", "angle"],
      lP = ["points", "pathLength"],
      wP = {
        svg: ["viewBox", "children"],
        polygon: lP,
        polyline: lP
      },
      IP = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus", "onFocusCapture", "onBlur", "onBlurCapture", "onChange", "onChangeCapture", "onBeforeInput", "onBeforeInputCapture", "onInput", "onInputCapture", "onReset", "onResetCapture", "onSubmit", "onSubmitCapture", "onInvalid", "onInvalidCapture", "onLoad", "onLoadCapture", "onError", "onErrorCapture", "onKeyDown", "onKeyDownCapture", "onKeyPress", "onKeyPressCapture", "onKeyUp", "onKeyUpCapture", "onAbort", "onAbortCapture", "onCanPlay", "onCanPlayCapture", "onCanPlayThrough", "onCanPlayThroughCapture", "onDurationChange", "onDurationChangeCapture", "onEmptied", "onEmptiedCapture", "onEncrypted", "onEncryptedCapture", "onEnded", "onEndedCapture", "onLoadedData", "onLoadedDataCapture", "onLoadedMetadata", "onLoadedMetadataCapture", "onLoadStart", "onLoadStartCapture", "onPause", "onPauseCapture", "onPlay", "onPlayCapture", "onPlaying", "onPlayingCapture", "onProgress", "onProgressCapture", "onRateChange", "onRateChangeCapture", "onSeeked", "onSeekedCapture", "onSeeking", "onSeekingCapture", "onStalled", "onStalledCapture", "onSuspend", "onSuspendCapture", "onTimeUpdate", "onTimeUpdateCapture", "onVolumeChange", "onVolumeChangeCapture", "onWaiting", "onWaitingCapture", "onAuxClick", "onAuxClickCapture", "onClick", "onClickCapture", "onContextMenu", "onContextMenuCapture", "onDoubleClick", "onDoubleClickCapture", "onDrag", "onDragCapture", "onDragEnd", "onDragEndCapture", "onDragEnter", "onDragEnterCapture", "onDragExit", "onDragExitCapture", "onDragLeave", "onDragLeaveCapture", "onDragOver", "onDragOverCapture", "onDragStart", "onDragStartCapture", "onDrop", "onDropCapture", "onMouseDown", "onMouseDownCapture", "onMouseEnter", "onMouseLeave", "onMouseMove", "onMouseMoveCapture", "onMouseOut", "onMouseOutCapture", "onMouseOver", "onMouseOverCapture", "onMouseUp", "onMouseUpCapture", "onSelect", "onSelectCapture", "onTouchCancel", "onTouchCancelCapture", "onTouchEnd", "onTouchEndCapture", "onTouchMove", "onTouchMoveCapture", "onTouchStart", "onTouchStartCapture", "onPointerDown", "onPointerDownCapture", "onPointerMove", "onPointerMoveCapture", "onPointerUp", "onPointerUpCapture", "onPointerCancel", "onPointerCancelCapture", "onPointerEnter", "onPointerEnterCapture", "onPointerLeave", "onPointerLeaveCapture", "onPointerOver", "onPointerOverCapture", "onPointerOut", "onPointerOutCapture", "onGotPointerCapture", "onGotPointerCaptureCapture", "onLostPointerCapture", "onLostPointerCaptureCapture", "onScroll", "onScrollCapture", "onWheel", "onWheelCapture", "onAnimationStart", "onAnimationStartCapture", "onAnimationEnd", "onAnimationEndCapture", "onAnimationIteration", "onAnimationIterationCapture", "onTransitionEnd", "onTransitionEndCapture"],
      gP = function(PP, JP) {
        if (!PP || "function" === typeof PP || "boolean" === typeof PP) return null;
        var RP = PP;
        if ((0, AP.isValidElement)(PP) && (RP = PP.props), !sP()(RP)) return null;
        var fP = {};
        return Object.keys(RP).forEach((function(PP) {
          IP.includes(PP) && (fP[PP] = JP || function(JP) {
            return RP[PP](RP, JP)
          })
        })), fP
      },
      jP = function(PP, JP, RP) {
        if (!sP()(PP) || "object" !== SP(PP)) return null;
        var AP = null;
        return Object.keys(PP).forEach((function(fP) {
          var sP = PP[fP];
          IP.includes(fP) && "function" === typeof sP && (AP || (AP = {}), AP[fP] = function(PP, JP, RP) {
            return function(AP) {
              return PP(JP, RP, AP), null
            }
          }(sP, JP, RP))
        })), AP
      }
  },
  7501: (PP, JP) => {
    var RP, AP = Symbol.for("react.element"),
      fP = Symbol.for("react.portal"),
      sP = Symbol.for("react.fragment"),
      SP = Symbol.for("react.strict_mode"),
      GP = Symbol.for("react.profiler"),
      lP = Symbol.for("react.provider"),
      wP = Symbol.for("react.context"),
      IP = Symbol.for("react.server_context"),
      gP = Symbol.for("react.forward_ref"),
      jP = Symbol.for("react.suspense"),
      vP = Symbol.for("react.suspense_list"),
      yP = Symbol.for("react.memo"),
      zP = Symbol.for("react.lazy"),
      pP = Symbol.for("react.offscreen");

    function xP(PP) {
      if ("object" === typeof PP && null !== PP) {
        var JP = PP.$$typeof;
        switch (JP) {
          case AP:
            switch (PP = PP.type) {
              case sP:
              case GP:
              case SP:
              case jP:
              case vP:
                return PP;
              default:
                switch (PP = PP && PP.$$typeof) {
                  case IP:
                  case wP:
                  case gP:
                  case zP:
                  case yP:
                  case lP:
                    return PP;
                  default:
                    return JP
                }
            }
          case fP:
            return JP
        }
      }
    }
    RP = Symbol.for("react.module.reference"), JP.isFragment = function(PP) {
      return xP(PP) === sP
    }
  },
  7496: (PP, JP, RP) => {
    PP.exports = RP(7501)
  },
  7159: (PP, JP, RP) => {
    function AP(PP) {
      var JP, RP, fP = "";
      if ("string" == typeof PP || "number" == typeof PP) fP += PP;
      else if ("object" == typeof PP)
        if (Array.isArray(PP)) {
          var sP = PP.length;
          for (JP = 0; JP < sP; JP++) PP[JP] && (RP = AP(PP[JP])) && (fP && (fP += " "), fP += RP)
        } else
          for (RP in PP) PP[RP] && (fP && (fP += " "), fP += RP);
      return fP
    }
    RP.d(JP, {
      d: () => fP
    });
    const fP = function() {
      for (var PP, JP, RP = 0, fP = "", sP = arguments.length; RP < sP; RP++)(PP = arguments[RP]) && (JP = AP(PP)) && (fP && (fP += " "), fP += JP);
      return fP
    }
  },
  8226: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => sP,
      g: () => GP
    });
    var AP = RP(8233),
      fP = RP(8242);

    function sP() {
      var PP, JP, RP = (0, fP.d)().unknown(void 0),
        SP = RP.domain,
        GP = RP.range,
        lP = 0,
        wP = 1,
        IP = !1,
        gP = 0,
        jP = 0,
        vP = .5;

      function yP() {
        var RP = SP().length,
          AP = wP < lP,
          fP = AP ? wP : lP,
          sP = AP ? lP : wP;
        PP = (sP - fP) / Math.max(1, RP - gP + 2 * jP), IP && (PP = Math.floor(PP)), fP += (sP - fP - PP * (RP - gP)) * vP, JP = PP * (1 - gP), IP && (fP = Math.round(fP), JP = Math.round(JP));
        var yP = function(PP, JP, RP) {
          PP = +PP, JP = +JP, RP = (fP = arguments.length) < 2 ? (JP = PP, PP = 0, 1) : fP < 3 ? 1 : +RP;
          for (var AP = -1, fP = 0 | Math.max(0, Math.ceil((JP - PP) / RP)), sP = new Array(fP); ++AP < fP;) sP[AP] = PP + AP * RP;
          return sP
        }(RP).map((function(JP) {
          return fP + PP * JP
        }));
        return GP(AP ? yP.reverse() : yP)
      }
      return delete RP.unknown, RP.domain = function(PP) {
        return arguments.length ? (SP(PP), yP()) : SP()
      }, RP.range = function(PP) {
        return arguments.length ? ([lP, wP] = PP, lP = +lP, wP = +wP, yP()) : [lP, wP]
      }, RP.rangeRound = function(PP) {
        return [lP, wP] = PP, lP = +lP, wP = +wP, IP = !0, yP()
      }, RP.bandwidth = function() {
        return JP
      }, RP.step = function() {
        return PP
      }, RP.round = function(PP) {
        return arguments.length ? (IP = !!PP, yP()) : IP
      }, RP.padding = function(PP) {
        return arguments.length ? (gP = Math.min(1, jP = +PP), yP()) : gP
      }, RP.paddingInner = function(PP) {
        return arguments.length ? (gP = Math.min(1, PP), yP()) : gP
      }, RP.paddingOuter = function(PP) {
        return arguments.length ? (jP = +PP, yP()) : jP
      }, RP.align = function(PP) {
        return arguments.length ? (vP = Math.max(0, Math.min(1, PP)), yP()) : vP
      }, RP.copy = function() {
        return sP(SP(), [lP, wP]).round(IP).paddingInner(gP).paddingOuter(jP).align(vP)
      }, AP.g.apply(yP(), arguments)
    }

    function SP(PP) {
      var JP = PP.copy;
      return PP.padding = PP.paddingOuter, delete PP.paddingInner, delete PP.paddingOuter, PP.copy = function() {
        return SP(JP())
      }, PP
    }

    function GP() {
      return SP(sP.apply(null, arguments).paddingInner(1))
    }
  },
  8233: (PP, JP, RP) => {
    function AP(PP, JP) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          this.range(PP);
          break;
        default:
          this.range(JP).domain(PP)
      }
      return this
    }

    function fP(PP, JP) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          "function" === typeof PP ? this.interpolator(PP) : this.range(PP);
          break;
        default:
          this.domain(PP), "function" === typeof JP ? this.interpolator(JP) : this.range(JP)
      }
      return this
    }
    RP.d(JP, {
      d: () => fP,
      g: () => AP
    })
  },
  8242: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => IP,
      e: () => wP
    });
    class AP extends Map {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GP;
        if (super(), Object.defineProperties(this, {
            _intern: {
              value: new Map
            },
            _key: {
              value: JP
            }
          }), null != PP)
          for (const [RP, AP] of PP) this.set(RP, AP)
      }
      get(PP) {
        return super.get(fP(this, PP))
      }
      has(PP) {
        return super.has(fP(this, PP))
      }
      set(PP, JP) {
        return super.set(sP(this, PP), JP)
      }
      delete(PP) {
        return super.delete(SP(this, PP))
      }
    }
    Set;

    function fP(PP, JP) {
      let {
        _intern: RP,
        _key: AP
      } = PP;
      const fP = AP(JP);
      return RP.has(fP) ? RP.get(fP) : JP
    }

    function sP(PP, JP) {
      let {
        _intern: RP,
        _key: AP
      } = PP;
      const fP = AP(JP);
      return RP.has(fP) ? RP.get(fP) : (RP.set(fP, JP), JP)
    }

    function SP(PP, JP) {
      let {
        _intern: RP,
        _key: AP
      } = PP;
      const fP = AP(JP);
      return RP.has(fP) && (JP = RP.get(fP), RP.delete(fP)), JP
    }

    function GP(PP) {
      return null !== PP && "object" === typeof PP ? PP.valueOf() : PP
    }
    var lP = RP(8233);
    const wP = Symbol("implicit");

    function IP() {
      var PP = new AP,
        JP = [],
        RP = [],
        fP = wP;

      function sP(AP) {
        let sP = PP.get(AP);
        if (void 0 === sP) {
          if (fP !== wP) return fP;
          PP.set(AP, sP = JP.push(AP) - 1)
        }
        return RP[sP % RP.length]
      }
      return sP.domain = function(RP) {
        if (!arguments.length) return JP.slice();
        JP = [], PP = new AP;
        for (const AP of RP) PP.has(AP) || PP.set(AP, JP.push(AP) - 1);
        return sP
      }, sP.range = function(PP) {
        return arguments.length ? (RP = Array.from(PP), sP) : RP.slice()
      }, sP.unknown = function(PP) {
        return arguments.length ? (fP = PP, sP) : fP
      }, sP.copy = function() {
        return IP(JP, RP).unknown(fP)
      }, lP.g.apply(sP, arguments), sP
    }
  },
  8308: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => AP
    });
    Array.prototype.slice;

    function AP(PP) {
      return "object" === typeof PP && "length" in PP ? PP : Array.from(PP)
    }
  },
  8185: (PP, JP, RP) => {
    function AP(PP) {
      return function() {
        return PP
      }
    }
    RP.d(JP, {
      d: () => AP
    })
  },
  8191: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => wP
    });
    const AP = Math.PI,
      fP = 2 * AP,
      sP = 1e-6,
      SP = fP - sP;

    function GP(PP) {
      this._ += PP[0];
      for (let JP = 1, RP = PP.length; JP < RP; ++JP) this._ += arguments[JP] + PP[JP]
    }
    class lP {
      constructor(PP) {
        this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == PP ? GP : function(PP) {
          let JP = Math.floor(PP);
          if (!(JP >= 0)) throw new Error(`invalid digits: ${PP}`);
          if (JP > 15) return GP;
          const RP = 10 ** JP;
          return function(PP) {
            this._ += PP[0];
            for (let JP = 1, AP = PP.length; JP < AP; ++JP) this._ += Math.round(arguments[JP] * RP) / RP + PP[JP]
          }
        }(PP)
      }
      moveTo(PP, JP) {
        this._append`M${this._x0=this._x1=+PP},${this._y0=this._y1=+JP}`
      }
      closePath() {
        null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
      }
      lineTo(PP, JP) {
        this._append`L${this._x1=+PP},${this._y1=+JP}`
      }
      quadraticCurveTo(PP, JP, RP, AP) {
        this._append`Q${+PP},${+JP},${this._x1=+RP},${this._y1=+AP}`
      }
      bezierCurveTo(PP, JP, RP, AP, fP, sP) {
        this._append`C${+PP},${+JP},${+RP},${+AP},${this._x1=+fP},${this._y1=+sP}`
      }
      arcTo(PP, JP, RP, fP, SP) {
        if (PP = +PP, JP = +JP, RP = +RP, fP = +fP, (SP = +SP) < 0) throw new Error(`negative radius: ${SP}`);
        let GP = this._x1,
          lP = this._y1,
          wP = RP - PP,
          IP = fP - JP,
          gP = GP - PP,
          jP = lP - JP,
          vP = gP * gP + jP * jP;
        if (null === this._x1) this._append`M${this._x1=PP},${this._y1=JP}`;
        else if (vP > sP)
          if (Math.abs(jP * wP - IP * gP) > sP && SP) {
            let yP = RP - GP,
              zP = fP - lP,
              pP = wP * wP + IP * IP,
              xP = yP * yP + zP * zP,
              LP = Math.sqrt(pP),
              HP = Math.sqrt(vP),
              ZP = SP * Math.tan((AP - Math.acos((pP + vP - xP) / (2 * LP * HP))) / 2),
              nP = ZP / HP,
              DP = ZP / LP;
            Math.abs(nP - 1) > sP && this._append`L${PP+nP*gP},${JP+nP*jP}`, this._append`A${SP},${SP},0,0,${+(jP*yP>gP*zP)},${this._x1=PP+DP*wP},${this._y1=JP+DP*IP}`
          } else this._append`L${this._x1=PP},${this._y1=JP}`;
        else;
      }
      arc(PP, JP, RP, GP, lP, wP) {
        if (PP = +PP, JP = +JP, wP = !!wP, (RP = +RP) < 0) throw new Error(`negative radius: ${RP}`);
        let IP = RP * Math.cos(GP),
          gP = RP * Math.sin(GP),
          jP = PP + IP,
          vP = JP + gP,
          yP = 1 ^ wP,
          zP = wP ? GP - lP : lP - GP;
        null === this._x1 ? this._append`M${jP},${vP}` : (Math.abs(this._x1 - jP) > sP || Math.abs(this._y1 - vP) > sP) && this._append`L${jP},${vP}`, RP && (zP < 0 && (zP = zP % fP + fP), zP > SP ? this._append`A${RP},${RP},0,1,${yP},${PP-IP},${JP-gP}A${RP},${RP},0,1,${yP},${this._x1=jP},${this._y1=vP}` : zP > sP && this._append`A${RP},${RP},0,${+(zP>=AP)},${yP},${this._x1=PP+RP*Math.cos(lP)},${this._y1=JP+RP*Math.sin(lP)}`)
      }
      rect(PP, JP, RP, AP) {
        this._append`M${this._x0=this._x1=+PP},${this._y0=this._y1=+JP}h${RP=+RP}v${+AP}h${-RP}Z`
      }
      toString() {
        return this._
      }
    }

    function wP(PP) {
      let JP = 3;
      return PP.digits = function(RP) {
        if (!arguments.length) return JP;
        if (null == RP) JP = null;
        else {
          const PP = Math.floor(RP);
          if (!(PP >= 0)) throw new RangeError(`invalid digits: ${RP}`);
          JP = PP
        }
        return PP
      }, () => new lP(JP)
    }
    lP.prototype
  },
  8044: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => sP
    });
    var AP = !0,
      fP = "Invariant failed";

    function sP(PP, JP) {
      if (!PP) {
        if (AP) throw new Error(fP);
        var RP = "function" === typeof JP ? JP() : JP,
          sP = RP ? "".concat(fP, ": ").concat(RP) : fP;
        throw new Error(sP)
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);