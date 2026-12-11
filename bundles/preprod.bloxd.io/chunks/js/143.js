/*! For license information please see bvbs3a.143.0e27c177.chunk.js.LICENSE.txt */
export const id = 143;
export const ids = [143];
export const modules = {
  8561: function(xx, Ex, Hx) {
    var Kx;
    ! function() {
      var rx, vx = 1e9,
        Bx = {
          precision: 20,
          rounding: 4,
          toExpNeg: -7,
          toExpPos: 21,
          LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
        },
        ox = !0,
        fx = "[DecimalError] ",
        cx = fx + "Invalid argument: ",
        Tx = fx + "Exponent out of range: ",
        px = Math.floor,
        hx = Math.pow,
        Px = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
        Zx = 1e7,
        jx = 9007199254740991,
        Yx = px(1286742750677284.5),
        Sx = {};

      function dx(xx, Ex) {
        var Hx, Kx, rx, vx, Bx, fx, cx, Tx, px = xx.constructor,
          hx = px.precision;
        if (!xx.s || !Ex.s) return Ex.s || (Ex = new px(xx)), ox ? wx(Ex, hx) : Ex;
        if (cx = xx.d, Tx = Ex.d, Bx = xx.e, rx = Ex.e, cx = cx.slice(), vx = Bx - rx) {
          for (vx < 0 ? (Kx = cx, vx = -vx, fx = Tx.length) : (Kx = Tx, rx = Bx, fx = cx.length), vx > (fx = (Bx = Math.ceil(hx / 7)) > fx ? Bx + 1 : fx + 1) && (vx = fx, Kx.length = 1), Kx.reverse(); vx--;) Kx.push(0);
          Kx.reverse()
        }
        for ((fx = cx.length) - (vx = Tx.length) < 0 && (vx = fx, Kx = Tx, Tx = cx, cx = Kx), Hx = 0; vx;) Hx = (cx[--vx] = cx[vx] + Tx[vx] + Hx) / Zx | 0, cx[vx] %= Zx;
        for (Hx && (cx.unshift(Hx), ++rx), fx = cx.length; 0 == cx[--fx];) cx.pop();
        return Ex.d = cx, Ex.e = rx, ox ? wx(Ex, hx) : Ex
      }

      function Gx(xx, Ex, Hx) {
        if (xx !== ~~xx || xx < Ex || xx > Hx) throw Error(cx + xx)
      }

      function ux(xx) {
        var Ex, Hx, Kx, rx = xx.length - 1,
          vx = "",
          Bx = xx[0];
        if (rx > 0) {
          for (vx += Bx, Ex = 1; Ex < rx; Ex++)(Hx = 7 - (Kx = xx[Ex] + "").length) && (vx += bx(Hx)), vx += Kx;
          (Hx = 7 - (Kx = (Bx = xx[Ex]) + "").length) && (vx += bx(Hx))
        } else if (0 === Bx) return "0";
        for (; Bx % 10 === 0;) Bx /= 10;
        return vx + Bx
      }
      Sx.absoluteValue = Sx.abs = function() {
        var xx = new this.constructor(this);
        return xx.s && (xx.s = 1), xx
      }, Sx.comparedTo = Sx.cmp = function(xx) {
        var Ex, Hx, Kx, rx, vx = this;
        if (xx = new vx.constructor(xx), vx.s !== xx.s) return vx.s || -xx.s;
        if (vx.e !== xx.e) return vx.e > xx.e ^ vx.s < 0 ? 1 : -1;
        for (Ex = 0, Hx = (Kx = vx.d.length) < (rx = xx.d.length) ? Kx : rx; Ex < Hx; ++Ex)
          if (vx.d[Ex] !== xx.d[Ex]) return vx.d[Ex] > xx.d[Ex] ^ vx.s < 0 ? 1 : -1;
        return Kx === rx ? 0 : Kx > rx ^ vx.s < 0 ? 1 : -1
      }, Sx.decimalPlaces = Sx.dp = function() {
        var xx = this,
          Ex = xx.d.length - 1,
          Hx = 7 * (Ex - xx.e);
        if (Ex = xx.d[Ex])
          for (; Ex % 10 == 0; Ex /= 10) Hx--;
        return Hx < 0 ? 0 : Hx
      }, Sx.dividedBy = Sx.div = function(xx) {
        return ax(this, new this.constructor(xx))
      }, Sx.dividedToIntegerBy = Sx.idiv = function(xx) {
        var Ex = this.constructor;
        return wx(ax(this, new Ex(xx), 0, 1), Ex.precision)
      }, Sx.equals = Sx.eq = function(xx) {
        return !this.cmp(xx)
      }, Sx.exponent = function() {
        return tx(this)
      }, Sx.greaterThan = Sx.gt = function(xx) {
        return this.cmp(xx) > 0
      }, Sx.greaterThanOrEqualTo = Sx.gte = function(xx) {
        return this.cmp(xx) >= 0
      }, Sx.isInteger = Sx.isint = function() {
        return this.e > this.d.length - 2
      }, Sx.isNegative = Sx.isneg = function() {
        return this.s < 0
      }, Sx.isPositive = Sx.ispos = function() {
        return this.s > 0
      }, Sx.isZero = function() {
        return 0 === this.s
      }, Sx.lessThan = Sx.lt = function(xx) {
        return this.cmp(xx) < 0
      }, Sx.lessThanOrEqualTo = Sx.lte = function(xx) {
        return this.cmp(xx) < 1
      }, Sx.logarithm = Sx.log = function(xx) {
        var Ex, Hx = this,
          Kx = Hx.constructor,
          vx = Kx.precision,
          Bx = vx + 5;
        if (void 0 === xx) xx = new Kx(10);
        else if ((xx = new Kx(xx)).s < 1 || xx.eq(rx)) throw Error(fx + "NaN");
        if (Hx.s < 1) throw Error(fx + (Hx.s ? "NaN" : "-Infinity"));
        return Hx.eq(rx) ? new Kx(0) : (ox = !1, Ex = ax(Qx(Hx, Bx), Qx(xx, Bx), Bx), ox = !0, wx(Ex, vx))
      }, Sx.minus = Sx.sub = function(xx) {
        var Ex = this;
        return xx = new Ex.constructor(xx), Ex.s == xx.s ? Dx(Ex, xx) : dx(Ex, (xx.s = -xx.s, xx))
      }, Sx.modulo = Sx.mod = function(xx) {
        var Ex, Hx = this,
          Kx = Hx.constructor,
          rx = Kx.precision;
        if (!(xx = new Kx(xx)).s) throw Error(fx + "NaN");
        return Hx.s ? (ox = !1, Ex = ax(Hx, xx, 0, 1).times(xx), ox = !0, Hx.minus(Ex)) : wx(new Kx(Hx), rx)
      }, Sx.naturalExponential = Sx.exp = function() {
        return Rx(this)
      }, Sx.naturalLogarithm = Sx.ln = function() {
        return Qx(this)
      }, Sx.negated = Sx.neg = function() {
        var xx = new this.constructor(this);
        return xx.s = -xx.s || 0, xx
      }, Sx.plus = Sx.add = function(xx) {
        var Ex = this;
        return xx = new Ex.constructor(xx), Ex.s == xx.s ? dx(Ex, xx) : Dx(Ex, (xx.s = -xx.s, xx))
      }, Sx.precision = Sx.sd = function(xx) {
        var Ex, Hx, Kx, rx = this;
        if (void 0 !== xx && xx !== !!xx && 1 !== xx && 0 !== xx) throw Error(cx + xx);
        if (Ex = tx(rx) + 1, Hx = 7 * (Kx = rx.d.length - 1) + 1, Kx = rx.d[Kx]) {
          for (; Kx % 10 == 0; Kx /= 10) Hx--;
          for (Kx = rx.d[0]; Kx >= 10; Kx /= 10) Hx++
        }
        return xx && Ex > Hx ? Ex : Hx
      }, Sx.squareRoot = Sx.sqrt = function() {
        var xx, Ex, Hx, Kx, rx, vx, Bx, cx = this,
          Tx = cx.constructor;
        if (cx.s < 1) {
          if (!cx.s) return new Tx(0);
          throw Error(fx + "NaN")
        }
        for (xx = tx(cx), ox = !1, 0 == (rx = Math.sqrt(+cx)) || rx == 1 / 0 ? (((Ex = ux(cx.d)).length + xx) % 2 == 0 && (Ex += "0"), rx = Math.sqrt(Ex), xx = px((xx + 1) / 2) - (xx < 0 || xx % 2), Kx = new Tx(Ex = rx == 1 / 0 ? "1e" + xx : (Ex = rx.toExponential()).slice(0, Ex.indexOf("e") + 1) + xx)) : Kx = new Tx(rx.toString()), rx = Bx = (Hx = Tx.precision) + 3;;)
          if (Kx = (vx = Kx).plus(ax(cx, vx, Bx + 2)).times(.5), ux(vx.d).slice(0, Bx) === (Ex = ux(Kx.d)).slice(0, Bx)) {
            if (Ex = Ex.slice(Bx - 3, Bx + 1), rx == Bx && "4999" == Ex) {
              if (wx(vx, Hx + 1, 0), vx.times(vx).eq(cx)) {
                Kx = vx;
                break
              }
            } else if ("9999" != Ex) break;
            Bx += 4
          } return ox = !0, wx(Kx, Hx)
      }, Sx.times = Sx.mul = function(xx) {
        var Ex, Hx, Kx, rx, vx, Bx, fx, cx, Tx, px = this,
          hx = px.constructor,
          Px = px.d,
          jx = (xx = new hx(xx)).d;
        if (!px.s || !xx.s) return new hx(0);
        for (xx.s *= px.s, Hx = px.e + xx.e, (cx = Px.length) < (Tx = jx.length) && (vx = Px, Px = jx, jx = vx, Bx = cx, cx = Tx, Tx = Bx), vx = [], Kx = Bx = cx + Tx; Kx--;) vx.push(0);
        for (Kx = Tx; --Kx >= 0;) {
          for (Ex = 0, rx = cx + Kx; rx > Kx;) fx = vx[rx] + jx[Kx] * Px[rx - Kx - 1] + Ex, vx[rx--] = fx % Zx | 0, Ex = fx / Zx | 0;
          vx[rx] = (vx[rx] + Ex) % Zx | 0
        }
        for (; !vx[--Bx];) vx.pop();
        return Ex ? ++Hx : vx.shift(), xx.d = vx, xx.e = Hx, ox ? wx(xx, hx.precision) : xx
      }, Sx.toDecimalPlaces = Sx.todp = function(xx, Ex) {
        var Hx = this,
          Kx = Hx.constructor;
        return Hx = new Kx(Hx), void 0 === xx ? Hx : (Gx(xx, 0, vx), void 0 === Ex ? Ex = Kx.rounding : Gx(Ex, 0, 8), wx(Hx, xx + tx(Hx) + 1, Ex))
      }, Sx.toExponential = function(xx, Ex) {
        var Hx, Kx = this,
          rx = Kx.constructor;
        return void 0 === xx ? Hx = Fx(Kx, !0) : (Gx(xx, 0, vx), void 0 === Ex ? Ex = rx.rounding : Gx(Ex, 0, 8), Hx = Fx(Kx = wx(new rx(Kx), xx + 1, Ex), !0, xx + 1)), Hx
      }, Sx.toFixed = function(xx, Ex) {
        var Hx, Kx, rx = this,
          Bx = rx.constructor;
        return void 0 === xx ? Fx(rx) : (Gx(xx, 0, vx), void 0 === Ex ? Ex = Bx.rounding : Gx(Ex, 0, 8), Hx = Fx((Kx = wx(new Bx(rx), xx + tx(rx) + 1, Ex)).abs(), !1, xx + tx(Kx) + 1), rx.isneg() && !rx.isZero() ? "-" + Hx : Hx)
      }, Sx.toInteger = Sx.toint = function() {
        var xx = this,
          Ex = xx.constructor;
        return wx(new Ex(xx), tx(xx) + 1, Ex.rounding)
      }, Sx.toNumber = function() {
        return +this
      }, Sx.toPower = Sx.pow = function(xx) {
        var Ex, Hx, Kx, vx, Bx, cx, Tx = this,
          hx = Tx.constructor,
          Px = +(xx = new hx(xx));
        if (!xx.s) return new hx(rx);
        if (!(Tx = new hx(Tx)).s) {
          if (xx.s < 1) throw Error(fx + "Infinity");
          return Tx
        }
        if (Tx.eq(rx)) return Tx;
        if (Kx = hx.precision, xx.eq(rx)) return wx(Tx, Kx);
        if (cx = (Ex = xx.e) >= (Hx = xx.d.length - 1), Bx = Tx.s, cx) {
          if ((Hx = Px < 0 ? -Px : Px) <= jx) {
            for (vx = new hx(rx), Ex = Math.ceil(Kx / 7 + 4), ox = !1; Hx % 2 && Xx((vx = vx.times(Tx)).d, Ex), 0 !== (Hx = px(Hx / 2));) Xx((Tx = Tx.times(Tx)).d, Ex);
            return ox = !0, xx.s < 0 ? new hx(rx).div(vx) : wx(vx, Kx)
          }
        } else if (Bx < 0) throw Error(fx + "NaN");
        return Bx = Bx < 0 && 1 & xx.d[Math.max(Ex, Hx)] ? -1 : 1, Tx.s = 1, ox = !1, vx = xx.times(Qx(Tx, Kx + 12)), ox = !0, (vx = Rx(vx)).s = Bx, vx
      }, Sx.toPrecision = function(xx, Ex) {
        var Hx, Kx, rx = this,
          Bx = rx.constructor;
        return void 0 === xx ? Kx = Fx(rx, (Hx = tx(rx)) <= Bx.toExpNeg || Hx >= Bx.toExpPos) : (Gx(xx, 1, vx), void 0 === Ex ? Ex = Bx.rounding : Gx(Ex, 0, 8), Kx = Fx(rx = wx(new Bx(rx), xx, Ex), xx <= (Hx = tx(rx)) || Hx <= Bx.toExpNeg, xx)), Kx
      }, Sx.toSignificantDigits = Sx.tosd = function(xx, Ex) {
        var Hx = this.constructor;
        return void 0 === xx ? (xx = Hx.precision, Ex = Hx.rounding) : (Gx(xx, 1, vx), void 0 === Ex ? Ex = Hx.rounding : Gx(Ex, 0, 8)), wx(new Hx(this), xx, Ex)
      }, Sx.toString = Sx.valueOf = Sx.val = Sx.toJSON = function() {
        var xx = this,
          Ex = tx(xx),
          Hx = xx.constructor;
        return Fx(xx, Ex <= Hx.toExpNeg || Ex >= Hx.toExpPos)
      };
      var ax = function() {
        function xx(xx, Ex) {
          var Hx, Kx = 0,
            rx = xx.length;
          for (xx = xx.slice(); rx--;) Hx = xx[rx] * Ex + Kx, xx[rx] = Hx % Zx | 0, Kx = Hx / Zx | 0;
          return Kx && xx.unshift(Kx), xx
        }

        function Ex(xx, Ex, Hx, Kx) {
          var rx, vx;
          if (Hx != Kx) vx = Hx > Kx ? 1 : -1;
          else
            for (rx = vx = 0; rx < Hx; rx++)
              if (xx[rx] != Ex[rx]) {
                vx = xx[rx] > Ex[rx] ? 1 : -1;
                break
              } return vx
        }

        function Hx(xx, Ex, Hx) {
          for (var Kx = 0; Hx--;) xx[Hx] -= Kx, Kx = xx[Hx] < Ex[Hx] ? 1 : 0, xx[Hx] = Kx * Zx + xx[Hx] - Ex[Hx];
          for (; !xx[0] && xx.length > 1;) xx.shift()
        }
        return function(Kx, rx, vx, Bx) {
          var ox, cx, Tx, px, hx, Px, jx, Yx, Sx, dx, Gx, ux, ax, Rx, Ax, bx, Qx, nx, Dx = Kx.constructor,
            Fx = Kx.s == rx.s ? 1 : -1,
            Xx = Kx.d,
            qx = rx.d;
          if (!Kx.s) return new Dx(Kx);
          if (!rx.s) throw Error(fx + "Division by zero");
          for (cx = Kx.e - rx.e, Qx = qx.length, Ax = Xx.length, Yx = (jx = new Dx(Fx)).d = [], Tx = 0; qx[Tx] == (Xx[Tx] || 0);) ++Tx;
          if (qx[Tx] > (Xx[Tx] || 0) && --cx, (ux = null == vx ? vx = Dx.precision : Bx ? vx + (tx(Kx) - tx(rx)) + 1 : vx) < 0) return new Dx(0);
          if (ux = ux / 7 + 2 | 0, Tx = 0, 1 == Qx)
            for (px = 0, qx = qx[0], ux++;
              (Tx < Ax || px) && ux--; Tx++) ax = px * Zx + (Xx[Tx] || 0), Yx[Tx] = ax / qx | 0, px = ax % qx | 0;
          else {
            for ((px = Zx / (qx[0] + 1) | 0) > 1 && (qx = xx(qx, px), Xx = xx(Xx, px), Qx = qx.length, Ax = Xx.length), Rx = Qx, dx = (Sx = Xx.slice(0, Qx)).length; dx < Qx;) Sx[dx++] = 0;
            (nx = qx.slice()).unshift(0), bx = qx[0], qx[1] >= Zx / 2 && ++bx;
            do {
              px = 0, (ox = Ex(qx, Sx, Qx, dx)) < 0 ? (Gx = Sx[0], Qx != dx && (Gx = Gx * Zx + (Sx[1] || 0)), (px = Gx / bx | 0) > 1 ? (px >= Zx && (px = Zx - 1), 1 == (ox = Ex(hx = xx(qx, px), Sx, Px = hx.length, dx = Sx.length)) && (px--, Hx(hx, Qx < Px ? nx : qx, Px))) : (0 == px && (ox = px = 1), hx = qx.slice()), (Px = hx.length) < dx && hx.unshift(0), Hx(Sx, hx, dx), -1 == ox && (ox = Ex(qx, Sx, Qx, dx = Sx.length)) < 1 && (px++, Hx(Sx, Qx < dx ? nx : qx, dx)), dx = Sx.length) : 0 === ox && (px++, Sx = [0]), Yx[Tx++] = px, ox && Sx[0] ? Sx[dx++] = Xx[Rx] || 0 : (Sx = [Xx[Rx]], dx = 1)
            } while ((Rx++ < Ax || void 0 !== Sx[0]) && ux--)
          }
          return Yx[0] || Yx.shift(), jx.e = cx, wx(jx, Bx ? vx + tx(jx) + 1 : vx)
        }
      }();

      function Rx(xx, Ex) {
        var Hx, Kx, vx, Bx, fx, cx = 0,
          px = 0,
          Px = xx.constructor,
          Zx = Px.precision;
        if (tx(xx) > 16) throw Error(Tx + tx(xx));
        if (!xx.s) return new Px(rx);
        for (null == Ex ? (ox = !1, fx = Zx) : fx = Ex, Bx = new Px(.03125); xx.abs().gte(.1);) xx = xx.times(Bx), px += 5;
        for (fx += Math.log(hx(2, px)) / Math.LN10 * 2 + 5 | 0, Hx = Kx = vx = new Px(rx), Px.precision = fx;;) {
          if (Kx = wx(Kx.times(xx), fx), Hx = Hx.times(++cx), ux((Bx = vx.plus(ax(Kx, Hx, fx))).d).slice(0, fx) === ux(vx.d).slice(0, fx)) {
            for (; px--;) vx = wx(vx.times(vx), fx);
            return Px.precision = Zx, null == Ex ? (ox = !0, wx(vx, Zx)) : vx
          }
          vx = Bx
        }
      }

      function tx(xx) {
        for (var Ex = 7 * xx.e, Hx = xx.d[0]; Hx >= 10; Hx /= 10) Ex++;
        return Ex
      }

      function Ax(xx, Ex, Hx) {
        if (Ex > xx.LN10.sd()) throw ox = !0, Hx && (xx.precision = Hx), Error(fx + "LN10 precision limit exceeded");
        return wx(new xx(xx.LN10), Ex)
      }

      function bx(xx) {
        for (var Ex = ""; xx--;) Ex += "0";
        return Ex
      }

      function Qx(xx, Ex) {
        var Hx, Kx, vx, Bx, cx, Tx, px, hx, Px, Zx = 1,
          jx = xx,
          Yx = jx.d,
          Sx = jx.constructor,
          dx = Sx.precision;
        if (jx.s < 1) throw Error(fx + (jx.s ? "NaN" : "-Infinity"));
        if (jx.eq(rx)) return new Sx(0);
        if (null == Ex ? (ox = !1, hx = dx) : hx = Ex, jx.eq(10)) return null == Ex && (ox = !0), Ax(Sx, hx);
        if (hx += 10, Sx.precision = hx, Kx = (Hx = ux(Yx)).charAt(0), Bx = tx(jx), !(Math.abs(Bx) < 15e14)) return px = Ax(Sx, hx + 2, dx).times(Bx + ""), jx = Qx(new Sx(Kx + "." + Hx.slice(1)), hx - 10).plus(px), Sx.precision = dx, null == Ex ? (ox = !0, wx(jx, dx)) : jx;
        for (; Kx < 7 && 1 != Kx || 1 == Kx && Hx.charAt(1) > 3;) Kx = (Hx = ux((jx = jx.times(xx)).d)).charAt(0), Zx++;
        for (Bx = tx(jx), Kx > 1 ? (jx = new Sx("0." + Hx), Bx++) : jx = new Sx(Kx + "." + Hx.slice(1)), Tx = cx = jx = ax(jx.minus(rx), jx.plus(rx), hx), Px = wx(jx.times(jx), hx), vx = 3;;) {
          if (cx = wx(cx.times(Px), hx), ux((px = Tx.plus(ax(cx, new Sx(vx), hx))).d).slice(0, hx) === ux(Tx.d).slice(0, hx)) return Tx = Tx.times(2), 0 !== Bx && (Tx = Tx.plus(Ax(Sx, hx + 2, dx).times(Bx + ""))), Tx = ax(Tx, new Sx(Zx), hx), Sx.precision = dx, null == Ex ? (ox = !0, wx(Tx, dx)) : Tx;
          Tx = px, vx += 2
        }
      }

      function nx(xx, Ex) {
        var Hx, Kx, rx;
        for ((Hx = Ex.indexOf(".")) > -1 && (Ex = Ex.replace(".", "")), (Kx = Ex.search(/e/i)) > 0 ? (Hx < 0 && (Hx = Kx), Hx += +Ex.slice(Kx + 1), Ex = Ex.substring(0, Kx)) : Hx < 0 && (Hx = Ex.length), Kx = 0; 48 === Ex.charCodeAt(Kx);) ++Kx;
        for (rx = Ex.length; 48 === Ex.charCodeAt(rx - 1);) --rx;
        if (Ex = Ex.slice(Kx, rx)) {
          if (rx -= Kx, Hx = Hx - Kx - 1, xx.e = px(Hx / 7), xx.d = [], Kx = (Hx + 1) % 7, Hx < 0 && (Kx += 7), Kx < rx) {
            for (Kx && xx.d.push(+Ex.slice(0, Kx)), rx -= 7; Kx < rx;) xx.d.push(+Ex.slice(Kx, Kx += 7));
            Kx = 7 - (Ex = Ex.slice(Kx)).length
          } else Kx -= rx;
          for (; Kx--;) Ex += "0";
          if (xx.d.push(+Ex), ox && (xx.e > Yx || xx.e < -Yx)) throw Error(Tx + Hx)
        } else xx.s = 0, xx.e = 0, xx.d = [0];
        return xx
      }

      function wx(xx, Ex, Hx) {
        var Kx, rx, vx, Bx, fx, cx, Px, jx, Sx = xx.d;
        for (Bx = 1, vx = Sx[0]; vx >= 10; vx /= 10) Bx++;
        if ((Kx = Ex - Bx) < 0) Kx += 7, rx = Ex, Px = Sx[jx = 0];
        else {
          if ((jx = Math.ceil((Kx + 1) / 7)) >= (vx = Sx.length)) return xx;
          for (Px = vx = Sx[jx], Bx = 1; vx >= 10; vx /= 10) Bx++;
          rx = (Kx %= 7) - 7 + Bx
        }
        if (void 0 !== Hx && (fx = Px / (vx = hx(10, Bx - rx - 1)) % 10 | 0, cx = Ex < 0 || void 0 !== Sx[jx + 1] || Px % vx, cx = Hx < 4 ? (fx || cx) && (0 == Hx || Hx == (xx.s < 0 ? 3 : 2)) : fx > 5 || 5 == fx && (4 == Hx || cx || 6 == Hx && (Kx > 0 ? rx > 0 ? Px / hx(10, Bx - rx) : 0 : Sx[jx - 1]) % 10 & 1 || Hx == (xx.s < 0 ? 8 : 7))), Ex < 1 || !Sx[0]) return cx ? (vx = tx(xx), Sx.length = 1, Ex = Ex - vx - 1, Sx[0] = hx(10, (7 - Ex % 7) % 7), xx.e = px(-Ex / 7) || 0) : (Sx.length = 1, Sx[0] = xx.e = xx.s = 0), xx;
        if (0 == Kx ? (Sx.length = jx, vx = 1, jx--) : (Sx.length = jx + 1, vx = hx(10, 7 - Kx), Sx[jx] = rx > 0 ? (Px / hx(10, Bx - rx) % hx(10, rx) | 0) * vx : 0), cx)
          for (;;) {
            if (0 == jx) {
              (Sx[0] += vx) == Zx && (Sx[0] = 1, ++xx.e);
              break
            }
            if (Sx[jx] += vx, Sx[jx] != Zx) break;
            Sx[jx--] = 0, vx = 1
          }
        for (Kx = Sx.length; 0 === Sx[--Kx];) Sx.pop();
        if (ox && (xx.e > Yx || xx.e < -Yx)) throw Error(Tx + tx(xx));
        return xx
      }

      function Dx(xx, Ex) {
        var Hx, Kx, rx, vx, Bx, fx, cx, Tx, px, hx, Px = xx.constructor,
          jx = Px.precision;
        if (!xx.s || !Ex.s) return Ex.s ? Ex.s = -Ex.s : Ex = new Px(xx), ox ? wx(Ex, jx) : Ex;
        if (cx = xx.d, hx = Ex.d, Kx = Ex.e, Tx = xx.e, cx = cx.slice(), Bx = Tx - Kx) {
          for ((px = Bx < 0) ? (Hx = cx, Bx = -Bx, fx = hx.length) : (Hx = hx, Kx = Tx, fx = cx.length), Bx > (rx = Math.max(Math.ceil(jx / 7), fx) + 2) && (Bx = rx, Hx.length = 1), Hx.reverse(), rx = Bx; rx--;) Hx.push(0);
          Hx.reverse()
        } else {
          for ((px = (rx = cx.length) < (fx = hx.length)) && (fx = rx), rx = 0; rx < fx; rx++)
            if (cx[rx] != hx[rx]) {
              px = cx[rx] < hx[rx];
              break
            } Bx = 0
        }
        for (px && (Hx = cx, cx = hx, hx = Hx, Ex.s = -Ex.s), fx = cx.length, rx = hx.length - fx; rx > 0; --rx) cx[fx++] = 0;
        for (rx = hx.length; rx > Bx;) {
          if (cx[--rx] < hx[rx]) {
            for (vx = rx; vx && 0 === cx[--vx];) cx[vx] = Zx - 1;
            --cx[vx], cx[rx] += Zx
          }
          cx[rx] -= hx[rx]
        }
        for (; 0 === cx[--fx];) cx.pop();
        for (; 0 === cx[0]; cx.shift()) --Kx;
        return cx[0] ? (Ex.d = cx, Ex.e = Kx, ox ? wx(Ex, jx) : Ex) : new Px(0)
      }

      function Fx(xx, Ex, Hx) {
        var Kx, rx = tx(xx),
          vx = ux(xx.d),
          Bx = vx.length;
        return Ex ? (Hx && (Kx = Hx - Bx) > 0 ? vx = vx.charAt(0) + "." + vx.slice(1) + bx(Kx) : Bx > 1 && (vx = vx.charAt(0) + "." + vx.slice(1)), vx = vx + (rx < 0 ? "e" : "e+") + rx) : rx < 0 ? (vx = "0." + bx(-rx - 1) + vx, Hx && (Kx = Hx - Bx) > 0 && (vx += bx(Kx))) : rx >= Bx ? (vx += bx(rx + 1 - Bx), Hx && (Kx = Hx - rx - 1) > 0 && (vx = vx + "." + bx(Kx))) : ((Kx = rx + 1) < Bx && (vx = vx.slice(0, Kx) + "." + vx.slice(Kx)), Hx && (Kx = Hx - Bx) > 0 && (rx + 1 === Bx && (vx += "."), vx += bx(Kx))), xx.s < 0 ? "-" + vx : vx
      }

      function Xx(xx, Ex) {
        if (xx.length > Ex) return xx.length = Ex, !0
      }

      function qx(xx) {
        if (!xx || "object" !== typeof xx) throw Error(fx + "Object expected");
        var Ex, Hx, Kx, rx = ["precision", 1, vx, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
        for (Ex = 0; Ex < rx.length; Ex += 3)
          if (void 0 !== (Kx = xx[Hx = rx[Ex]])) {
            if (!(px(Kx) === Kx && Kx >= rx[Ex + 1] && Kx <= rx[Ex + 2])) throw Error(cx + Hx + ": " + Kx);
            this[Hx] = Kx
          } if (void 0 !== (Kx = xx[Hx = "LN10"])) {
          if (Kx != Math.LN10) throw Error(cx + Hx + ": " + Kx);
          this[Hx] = new this(Kx)
        }
        return this
      }
      Bx = function xx(Ex) {
        var Hx, Kx, rx;

        function vx(xx) {
          var Ex = this;
          if (!(Ex instanceof vx)) return new vx(xx);
          if (Ex.constructor = vx, xx instanceof vx) return Ex.s = xx.s, Ex.e = xx.e, void(Ex.d = (xx = xx.d) ? xx.slice() : xx);
          if ("number" === typeof xx) {
            if (0 * xx !== 0) throw Error(cx + xx);
            if (xx > 0) Ex.s = 1;
            else {
              if (!(xx < 0)) return Ex.s = 0, Ex.e = 0, void(Ex.d = [0]);
              xx = -xx, Ex.s = -1
            }
            return xx === ~~xx && xx < 1e7 ? (Ex.e = 0, void(Ex.d = [xx])) : nx(Ex, xx.toString())
          }
          if ("string" !== typeof xx) throw Error(cx + xx);
          if (45 === xx.charCodeAt(0) ? (xx = xx.slice(1), Ex.s = -1) : Ex.s = 1, !Px.test(xx)) throw Error(cx + xx);
          nx(Ex, xx)
        }
        if (vx.prototype = Sx, vx.ROUND_UP = 0, vx.ROUND_DOWN = 1, vx.ROUND_CEIL = 2, vx.ROUND_FLOOR = 3, vx.ROUND_HALF_UP = 4, vx.ROUND_HALF_DOWN = 5, vx.ROUND_HALF_EVEN = 6, vx.ROUND_HALF_CEIL = 7, vx.ROUND_HALF_FLOOR = 8, vx.clone = xx, vx.config = vx.set = qx, void 0 === Ex && (Ex = {}), Ex)
          for (rx = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], Hx = 0; Hx < rx.length;) Ex.hasOwnProperty(Kx = rx[Hx++]) || (Ex[Kx] = this[Kx]);
        return vx.config(Ex), vx
      }(Bx), Bx.default = Bx.Decimal = Bx, rx = new Bx(1), void 0 === (Kx = function() {
        return Bx
      }.call(Ex, Hx, Ex, xx)) || (xx.exports = Kx)
    }()
  },
  8133: (xx, Ex, Hx) => {
    var Kx = Hx(7625)(Hx(7466), "DataView");
    xx.exports = Kx
  },
  7613: (xx, Ex, Hx) => {
    var Kx = Hx(7616),
      rx = Hx(7657),
      vx = Hx(7660),
      Bx = Hx(7666),
      ox = Hx(7671);

    function fx(xx) {
      var Ex = -1,
        Hx = null == xx ? 0 : xx.length;
      for (this.clear(); ++Ex < Hx;) {
        var Kx = xx[Ex];
        this.set(Kx[0], Kx[1])
      }
    }
    fx.prototype.clear = Kx, fx.prototype.delete = rx, fx.prototype.get = vx, fx.prototype.has = Bx, fx.prototype.set = ox, xx.exports = fx
  },
  7678: (xx, Ex, Hx) => {
    var Kx = Hx(7680),
      rx = Hx(7687),
      vx = Hx(7705),
      Bx = Hx(7709),
      ox = Hx(7714);

    function fx(xx) {
      var Ex = -1,
        Hx = null == xx ? 0 : xx.length;
      for (this.clear(); ++Ex < Hx;) {
        var Kx = xx[Ex];
        this.set(Kx[0], Kx[1])
      }
    }
    fx.prototype.clear = Kx, fx.prototype.delete = rx, fx.prototype.get = vx, fx.prototype.has = Bx, fx.prototype.set = ox, xx.exports = fx
  },
  7719: (xx, Ex, Hx) => {
    var Kx = Hx(7625)(Hx(7466), "Map");
    xx.exports = Kx
  },
  7601: (xx, Ex, Hx) => {
    var Kx = Hx(7610),
      rx = Hx(7727),
      vx = Hx(7749),
      Bx = Hx(7752),
      ox = Hx(7757);

    function fx(xx) {
      var Ex = -1,
        Hx = null == xx ? 0 : xx.length;
      for (this.clear(); ++Ex < Hx;) {
        var Kx = xx[Ex];
        this.set(Kx[0], Kx[1])
      }
    }
    fx.prototype.clear = Kx, fx.prototype.delete = rx, fx.prototype.get = vx, fx.prototype.has = Bx, fx.prototype.set = ox, xx.exports = fx
  },
  8141: (xx, Ex, Hx) => {
    var Kx = Hx(7625)(Hx(7466), "Promise");
    xx.exports = Kx
  },
  8146: (xx, Ex, Hx) => {
    var Kx = Hx(7625)(Hx(7466), "Set");
    xx.exports = Kx
  },
  7985: (xx, Ex, Hx) => {
    var Kx = Hx(7601),
      rx = Hx(7989),
      vx = Hx(7997);

    function Bx(xx) {
      var Ex = -1,
        Hx = null == xx ? 0 : xx.length;
      for (this.__data__ = new Kx; ++Ex < Hx;) this.add(xx[Ex])
    }
    Bx.prototype.add = Bx.prototype.push = rx, Bx.prototype.has = vx, xx.exports = Bx
  },
  7922: (xx, Ex, Hx) => {
    var Kx = Hx(7678),
      rx = Hx(7926),
      vx = Hx(7934),
      Bx = Hx(7942),
      ox = Hx(7951),
      fx = Hx(7958);

    function cx(xx) {
      var Ex = this.__data__ = new Kx(xx);
      this.size = Ex.size
    }
    cx.prototype.clear = rx, cx.prototype.delete = vx, cx.prototype.get = Bx, cx.prototype.has = ox, cx.prototype.set = fx, xx.exports = cx
  },
  7501: (xx, Ex, Hx) => {
    var Kx = Hx(7466).Symbol;
    xx.exports = Kx
  },
  8012: (xx, Ex, Hx) => {
    var Kx = Hx(7466).Uint8Array;
    xx.exports = Kx
  },
  8155: (xx, Ex, Hx) => {
    var Kx = Hx(7625)(Hx(7466), "WeakMap");
    xx.exports = Kx
  },
  8290: xx => {
    xx.exports = function(xx, Ex, Hx) {
      switch (Hx.length) {
        case 0:
          return xx.call(Ex);
        case 1:
          return xx.call(Ex, Hx[0]);
        case 2:
          return xx.call(Ex, Hx[0], Hx[1]);
        case 3:
          return xx.call(Ex, Hx[0], Hx[1], Hx[2])
      }
      return xx.apply(Ex, Hx)
    }
  },
  8618: xx => {
    xx.exports = function(xx, Ex) {
      for (var Hx = -1, Kx = null == xx ? 0 : xx.length; ++Hx < Kx;)
        if (!Ex(xx[Hx], Hx, xx)) return !1;
      return !0
    }
  },
  8048: xx => {
    xx.exports = function(xx, Ex) {
      for (var Hx = -1, Kx = null == xx ? 0 : xx.length, rx = 0, vx = []; ++Hx < Kx;) {
        var Bx = xx[Hx];
        Ex(Bx, Hx, xx) && (vx[rx++] = Bx)
      }
      return vx
    }
  },
  8367: (xx, Ex, Hx) => {
    var Kx = Hx(8370);
    xx.exports = function(xx, Ex) {
      return !!(null == xx ? 0 : xx.length) && Kx(xx, Ex, 0) > -1
    }
  },
  8398: xx => {
    xx.exports = function(xx, Ex, Hx) {
      for (var Kx = -1, rx = null == xx ? 0 : xx.length; ++Kx < rx;)
        if (Hx(Ex, xx[Kx])) return !0;
      return !1
    }
  },
  8064: (xx, Ex, Hx) => {
    var Kx = Hx(8067),
      rx = Hx(7883),
      vx = Hx(7534),
      Bx = Hx(8071),
      ox = Hx(7855),
      fx = Hx(8085),
      cx = Object.prototype.hasOwnProperty;
    xx.exports = function(xx, Ex) {
      var Hx = vx(xx),
        Tx = !Hx && rx(xx),
        px = !Hx && !Tx && Bx(xx),
        hx = !Hx && !Tx && !px && fx(xx),
        Px = Hx || Tx || px || hx,
        Zx = Px ? Kx(xx.length, String) : [],
        jx = Zx.length;
      for (var Yx in xx) !Ex && !cx.call(xx, Yx) || Px && ("length" == Yx || px && ("offset" == Yx || "parent" == Yx) || hx && ("buffer" == Yx || "byteLength" == Yx || "byteOffset" == Yx) || ox(Yx, jx)) || Zx.push(Yx);
      return Zx
    }
  },
  7767: xx => {
    xx.exports = function(xx, Ex) {
      for (var Hx = -1, Kx = null == xx ? 0 : xx.length, rx = Array(Kx); ++Hx < Kx;) rx[Hx] = Ex(xx[Hx], Hx, xx);
      return rx
    }
  },
  7873: xx => {
    xx.exports = function(xx, Ex) {
      for (var Hx = -1, Kx = Ex.length, rx = xx.length; ++Hx < Kx;) xx[rx + Hx] = Ex[Hx];
      return xx
    }
  },
  7999: xx => {
    xx.exports = function(xx, Ex) {
      for (var Hx = -1, Kx = null == xx ? 0 : xx.length; ++Hx < Kx;)
        if (Ex(xx[Hx], Hx, xx)) return !0;
      return !1
    }
  },
  8450: xx => {
    xx.exports = function(xx) {
      return xx.split("")
    }
  },
  7689: (xx, Ex, Hx) => {
    var Kx = Hx(7698);
    xx.exports = function(xx, Ex) {
      for (var Hx = xx.length; Hx--;)
        if (Kx(xx[Hx][0], Ex)) return Hx;
      return -1
    }
  },
  8603: (xx, Ex, Hx) => {
    var Kx = Hx(8312);
    xx.exports = function(xx, Ex, Hx) {
      "__proto__" == Ex && Kx ? Kx(xx, Ex, {
        configurable: !0,
        enumerable: !0,
        value: Hx,
        writable: !0
      }) : xx[Ex] = Hx
    }
  },
  8236: (xx, Ex, Hx) => {
    var Kx = Hx(8241),
      rx = Hx(8259)(Kx);
    xx.exports = rx
  },
  8621: (xx, Ex, Hx) => {
    var Kx = Hx(8236);
    xx.exports = function(xx, Ex) {
      var Hx = !0;
      return Kx(xx, (function(xx, Kx, rx) {
        return Hx = !!Ex(xx, Kx, rx)
      })), Hx
    }
  },
  8524: (xx, Ex, Hx) => {
    var Kx = Hx(7493);
    xx.exports = function(xx, Ex, Hx) {
      for (var rx = -1, vx = xx.length; ++rx < vx;) {
        var Bx = xx[rx],
          ox = Ex(Bx);
        if (null != ox && (void 0 === fx ? ox === ox && !Kx(ox) : Hx(ox, fx))) var fx = ox,
          cx = Bx
      }
      return cx
    }
  },
  8379: xx => {
    xx.exports = function(xx, Ex, Hx, Kx) {
      for (var rx = xx.length, vx = Hx + (Kx ? 1 : -1); Kx ? vx-- : ++vx < rx;)
        if (Ex(xx[vx], vx, xx)) return vx;
      return -1
    }
  },
  7869: (xx, Ex, Hx) => {
    var Kx = Hx(7873),
      rx = Hx(7875);
    xx.exports = function xx(Ex, Hx, vx, Bx, ox) {
      var fx = -1,
        cx = Ex.length;
      for (vx || (vx = rx), ox || (ox = []); ++fx < cx;) {
        var Tx = Ex[fx];
        Hx > 0 && vx(Tx) ? Hx > 1 ? xx(Tx, Hx - 1, vx, Bx, ox) : Kx(ox, Tx) : Bx || (ox[ox.length] = Tx)
      }
      return ox
    }
  },
  8250: (xx, Ex, Hx) => {
    var Kx = Hx(8254)();
    xx.exports = Kx
  },
  8241: (xx, Ex, Hx) => {
    var Kx = Hx(8250),
      rx = Hx(8059);
    xx.exports = function(xx, Ex) {
      return xx && Kx(xx, Ex, rx)
    }
  },
  7555: (xx, Ex, Hx) => {
    var Kx = Hx(7564),
      rx = Hx(7772);
    xx.exports = function(xx, Ex) {
      for (var Hx = 0, vx = (Ex = Kx(Ex, xx)).length; null != xx && Hx < vx;) xx = xx[rx(Ex[Hx++])];
      return Hx && Hx == vx ? xx : void 0
    }
  },
  8035: (xx, Ex, Hx) => {
    var Kx = Hx(7873),
      rx = Hx(7534);
    xx.exports = function(xx, Ex, Hx) {
      var vx = Ex(xx);
      return rx(xx) ? vx : Kx(vx, Hx(xx))
    }
  },
  7495: (xx, Ex, Hx) => {
    var Kx = Hx(7501),
      rx = Hx(7510),
      vx = Hx(7513),
      Bx = Kx ? Kx.toStringTag : void 0;
    xx.exports = function(xx) {
      return null == xx ? void 0 === xx ? "[object Undefined]" : "[object Null]" : Bx && Bx in Object(xx) ? rx(xx) : vx(xx)
    }
  },
  8533: xx => {
    xx.exports = function(xx, Ex) {
      return xx > Ex
    }
  },
  8190: xx => {
    xx.exports = function(xx, Ex) {
      return null != xx && Ex in Object(xx)
    }
  },
  8370: (xx, Ex, Hx) => {
    var Kx = Hx(8379),
      rx = Hx(8384),
      vx = Hx(8389);
    xx.exports = function(xx, Ex, Hx) {
      return Ex === Ex ? vx(xx, Ex, Hx) : Kx(xx, rx, Hx)
    }
  },
  7892: (xx, Ex, Hx) => {
    var Kx = Hx(7495),
      rx = Hx(7516);
    xx.exports = function(xx) {
      return rx(xx) && "[object Arguments]" == Kx(xx)
    }
  },
  7967: (xx, Ex, Hx) => {
    var Kx = Hx(7971),
      rx = Hx(7516);
    xx.exports = function xx(Ex, Hx, vx, Bx, ox) {
      return Ex === Hx || (null == Ex || null == Hx || !rx(Ex) && !rx(Hx) ? Ex !== Ex && Hx !== Hx : Kx(Ex, Hx, vx, Bx, xx, ox))
    }
  },
  7971: (xx, Ex, Hx) => {
    var Kx = Hx(7922),
      rx = Hx(7976),
      vx = Hx(8007),
      Bx = Hx(8020),
      ox = Hx(8126),
      fx = Hx(7534),
      cx = Hx(8071),
      Tx = Hx(8085),
      px = "[object Arguments]",
      hx = "[object Array]",
      Px = "[object Object]",
      Zx = Object.prototype.hasOwnProperty;
    xx.exports = function(xx, Ex, Hx, jx, Yx, Sx) {
      var dx = fx(xx),
        Gx = fx(Ex),
        ux = dx ? hx : ox(xx),
        ax = Gx ? hx : ox(Ex),
        Rx = (ux = ux == px ? Px : ux) == Px,
        tx = (ax = ax == px ? Px : ax) == Px,
        Ax = ux == ax;
      if (Ax && cx(xx)) {
        if (!cx(Ex)) return !1;
        dx = !0, Rx = !1
      }
      if (Ax && !Rx) return Sx || (Sx = new Kx), dx || Tx(xx) ? rx(xx, Ex, Hx, jx, Yx, Sx) : vx(xx, Ex, ux, Hx, jx, Yx, Sx);
      if (!(1 & Hx)) {
        var bx = Rx && Zx.call(xx, "__wrapped__"),
          Qx = tx && Zx.call(Ex, "__wrapped__");
        if (bx || Qx) {
          var nx = bx ? xx.value() : xx,
            wx = Qx ? Ex.value() : Ex;
          return Sx || (Sx = new Kx), Yx(nx, wx, Hx, jx, Sx)
        }
      }
      return !!Ax && (Sx || (Sx = new Kx), Bx(xx, Ex, Hx, jx, Yx, Sx))
    }
  },
  7913: (xx, Ex, Hx) => {
    var Kx = Hx(7922),
      rx = Hx(7967);
    xx.exports = function(xx, Ex, Hx, vx) {
      var Bx = Hx.length,
        ox = Bx,
        fx = !vx;
      if (null == xx) return !ox;
      for (xx = Object(xx); Bx--;) {
        var cx = Hx[Bx];
        if (fx && cx[2] ? cx[1] !== xx[cx[0]] : !(cx[0] in xx)) return !1
      }
      for (; ++Bx < ox;) {
        var Tx = (cx = Hx[Bx])[0],
          px = xx[Tx],
          hx = cx[1];
        if (fx && cx[2]) {
          if (void 0 === px && !(Tx in xx)) return !1
        } else {
          var Px = new Kx;
          if (vx) var Zx = vx(px, hx, Tx, xx, Ex, Px);
          if (!(void 0 === Zx ? rx(hx, px, 3, vx, Px) : Zx)) return !1
        }
      }
      return !0
    }
  },
  8384: xx => {
    xx.exports = function(xx) {
      return xx !== xx
    }
  },
  7627: (xx, Ex, Hx) => {
    var Kx = Hx(7632),
      rx = Hx(7639),
      vx = Hx(7455),
      Bx = Hx(7647),
      ox = /^\[object .+?Constructor\]$/,
      fx = Function.prototype,
      cx = Object.prototype,
      Tx = fx.toString,
      px = cx.hasOwnProperty,
      hx = RegExp("^" + Tx.call(px).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
    xx.exports = function(xx) {
      return !(!vx(xx) || rx(xx)) && (Kx(xx) ? hx : ox).test(Bx(xx))
    }
  },
  8091: (xx, Ex, Hx) => {
    var Kx = Hx(7495),
      rx = Hx(7852),
      vx = Hx(7516),
      Bx = {};
    Bx["[object Float32Array]"] = Bx["[object Float64Array]"] = Bx["[object Int8Array]"] = Bx["[object Int16Array]"] = Bx["[object Int32Array]"] = Bx["[object Uint8Array]"] = Bx["[object Uint8ClampedArray]"] = Bx["[object Uint16Array]"] = Bx["[object Uint32Array]"] = !0, Bx["[object Arguments]"] = Bx["[object Array]"] = Bx["[object ArrayBuffer]"] = Bx["[object Boolean]"] = Bx["[object DataView]"] = Bx["[object Date]"] = Bx["[object Error]"] = Bx["[object Function]"] = Bx["[object Map]"] = Bx["[object Number]"] = Bx["[object Object]"] = Bx["[object RegExp]"] = Bx["[object Set]"] = Bx["[object String]"] = Bx["[object WeakMap]"] = !1, xx.exports = function(xx) {
      return vx(xx) && rx(xx.length) && !!Bx[Kx(xx)]
    }
  },
  7907: (xx, Ex, Hx) => {
    var Kx = Hx(7910),
      rx = Hx(8178),
      vx = Hx(8201),
      Bx = Hx(7534),
      ox = Hx(8210);
    xx.exports = function(xx) {
      return "function" == typeof xx ? xx : null == xx ? vx : "object" == typeof xx ? Bx(xx) ? rx(xx[0], xx[1]) : Kx(xx) : ox(xx)
    }
  },
  8104: (xx, Ex, Hx) => {
    var Kx = Hx(8111),
      rx = Hx(8115),
      vx = Object.prototype.hasOwnProperty;
    xx.exports = function(xx) {
      if (!Kx(xx)) return rx(xx);
      var Ex = [];
      for (var Hx in Object(xx)) vx.call(xx, Hx) && "constructor" != Hx && Ex.push(Hx);
      return Ex
    }
  },
  8538: xx => {
    xx.exports = function(xx, Ex) {
      return xx < Ex
    }
  },
  8231: (xx, Ex, Hx) => {
    var Kx = Hx(8236),
      rx = Hx(7844);
    xx.exports = function(xx, Ex) {
      var Hx = -1,
        vx = rx(xx) ? Array(xx.length) : [];
      return Kx(xx, (function(xx, Kx, rx) {
        vx[++Hx] = Ex(xx, Kx, rx)
      })), vx
    }
  },
  7910: (xx, Ex, Hx) => {
    var Kx = Hx(7913),
      rx = Hx(8161),
      vx = Hx(8176);
    xx.exports = function(xx) {
      var Ex = rx(xx);
      return 1 == Ex.length && Ex[0][2] ? vx(Ex[0][0], Ex[0][1]) : function(Hx) {
        return Hx === xx || Kx(Hx, xx, Ex)
      }
    }
  },
  8178: (xx, Ex, Hx) => {
    var Kx = Hx(7967),
      rx = Hx(7552),
      vx = Hx(8187),
      Bx = Hx(7570),
      ox = Hx(8169),
      fx = Hx(8176),
      cx = Hx(7772);
    xx.exports = function(xx, Ex) {
      return Bx(xx) && ox(Ex) ? fx(cx(xx), Ex) : function(Hx) {
        var Bx = rx(Hx, xx);
        return void 0 === Bx && Bx === Ex ? vx(Hx, xx) : Kx(Ex, Bx, 3)
      }
    }
  },
  7901: (xx, Ex, Hx) => {
    var Kx = Hx(7767),
      rx = Hx(7555),
      vx = Hx(7907),
      Bx = Hx(8231),
      ox = Hx(8267),
      fx = Hx(8094),
      cx = Hx(8271),
      Tx = Hx(8201),
      px = Hx(7534);
    xx.exports = function(xx, Ex, Hx) {
      Ex = Ex.length ? Kx(Ex, (function(xx) {
        return px(xx) ? function(Ex) {
          return rx(Ex, 1 === xx.length ? xx[0] : xx)
        } : xx
      })) : [Tx];
      var hx = -1;
      Ex = Kx(Ex, fx(vx));
      var Px = Bx(xx, (function(xx, Hx, rx) {
        return {
          criteria: Kx(Ex, (function(Ex) {
            return Ex(xx)
          })),
          index: ++hx,
          value: xx
        }
      }));
      return ox(Px, (function(xx, Ex) {
        return cx(xx, Ex, Hx)
      }))
    }
  },
  8217: xx => {
    xx.exports = function(xx) {
      return function(Ex) {
        return null == Ex ? void 0 : Ex[xx]
      }
    }
  },
  8226: (xx, Ex, Hx) => {
    var Kx = Hx(7555);
    xx.exports = function(xx) {
      return function(Ex) {
        return Kx(Ex, xx)
      }
    }
  },
  7833: xx => {
    var Ex = Math.ceil,
      Hx = Math.max;
    xx.exports = function(xx, Kx, rx, vx) {
      for (var Bx = -1, ox = Hx(Ex((Kx - xx) / (rx || 1)), 0), fx = Array(ox); ox--;) fx[vx ? ox : ++Bx] = xx, xx += rx;
      return fx
    }
  },
  8283: (xx, Ex, Hx) => {
    var Kx = Hx(8201),
      rx = Hx(8285),
      vx = Hx(8292);
    xx.exports = function(xx, Ex) {
      return vx(rx(xx, Ex, Kx), xx + "")
    }
  },
  8295: (xx, Ex, Hx) => {
    var Kx = Hx(8304),
      rx = Hx(8312),
      vx = Hx(8201),
      Bx = rx ? function(xx, Ex) {
        return rx(xx, "toString", {
          configurable: !0,
          enumerable: !1,
          value: Kx(Ex),
          writable: !0
        })
      } : vx;
    xx.exports = Bx
  },
  8436: xx => {
    xx.exports = function(xx, Ex, Hx) {
      var Kx = -1,
        rx = xx.length;
      Ex < 0 && (Ex = -Ex > rx ? 0 : rx + Ex), (Hx = Hx > rx ? rx : Hx) < 0 && (Hx += rx), rx = Ex > Hx ? 0 : Hx - Ex >>> 0, Ex >>>= 0;
      for (var vx = Array(rx); ++Kx < rx;) vx[Kx] = xx[Kx + Ex];
      return vx
    }
  },
  8689: (xx, Ex, Hx) => {
    var Kx = Hx(8236);
    xx.exports = function(xx, Ex) {
      var Hx;
      return Kx(xx, (function(xx, Kx, rx) {
        return !(Hx = Ex(xx, Kx, rx))
      })), !!Hx
    }
  },
  8267: xx => {
    xx.exports = function(xx, Ex) {
      var Hx = xx.length;
      for (xx.sort(Ex); Hx--;) xx[Hx] = xx[Hx].value;
      return xx
    }
  },
  8067: xx => {
    xx.exports = function(xx, Ex) {
      for (var Hx = -1, Kx = Array(xx); ++Hx < xx;) Kx[Hx] = Ex(Hx);
      return Kx
    }
  },
  7764: (xx, Ex, Hx) => {
    var Kx = Hx(7501),
      rx = Hx(7767),
      vx = Hx(7534),
      Bx = Hx(7493),
      ox = Kx ? Kx.prototype : void 0,
      fx = ox ? ox.toString : void 0;
    xx.exports = function xx(Ex) {
      if ("string" == typeof Ex) return Ex;
      if (vx(Ex)) return rx(Ex, xx) + "";
      if (Bx(Ex)) return fx ? fx.call(Ex) : "";
      var Hx = Ex + "";
      return "0" == Hx && 1 / Ex == -1 / 0 ? "-0" : Hx
    }
  },
  7484: (xx, Ex, Hx) => {
    var Kx = Hx(7491),
      rx = /^\s+/;
    xx.exports = function(xx) {
      return xx ? xx.slice(0, Kx(xx) + 1).replace(rx, "") : xx
    }
  },
  8094: xx => {
    xx.exports = function(xx) {
      return function(Ex) {
        return xx(Ex)
      }
    }
  },
  8363: (xx, Ex, Hx) => {
    var Kx = Hx(7985),
      rx = Hx(8367),
      vx = Hx(8398),
      Bx = Hx(8001),
      ox = Hx(8404),
      fx = Hx(8017);
    xx.exports = function(xx, Ex, Hx) {
      var cx = -1,
        Tx = rx,
        px = xx.length,
        hx = !0,
        Px = [],
        Zx = Px;
      if (Hx) hx = !1, Tx = vx;
      else if (px >= 200) {
        var jx = Ex ? null : ox(xx);
        if (jx) return fx(jx);
        hx = !1, Tx = Bx, Zx = new Kx
      } else Zx = Ex ? [] : Px;
      xx: for (; ++cx < px;) {
        var Yx = xx[cx],
          Sx = Ex ? Ex(Yx) : Yx;
        if (Yx = Hx || 0 !== Yx ? Yx : 0, hx && Sx === Sx) {
          for (var dx = Zx.length; dx--;)
            if (Zx[dx] === Sx) continue xx;
          Ex && Zx.push(Sx), Px.push(Yx)
        } else Tx(Zx, Sx, Hx) || (Zx !== Px && Zx.push(Sx), Px.push(Yx))
      }
      return Px
    }
  },
  8001: xx => {
    xx.exports = function(xx, Ex) {
      return xx.has(Ex)
    }
  },
  7564: (xx, Ex, Hx) => {
    var Kx = Hx(7534),
      rx = Hx(7570),
      vx = Hx(7577),
      Bx = Hx(7759);
    xx.exports = function(xx, Ex) {
      return Kx(xx) ? xx : rx(xx, Ex) ? [xx] : vx(Bx(xx))
    }
  },
  8429: (xx, Ex, Hx) => {
    var Kx = Hx(8436);
    xx.exports = function(xx, Ex, Hx) {
      var rx = xx.length;
      return Hx = void 0 === Hx ? rx : Hx, !Ex && Hx >= rx ? xx : Kx(xx, Ex, Hx)
    }
  },
  8280: (xx, Ex, Hx) => {
    var Kx = Hx(7493);
    xx.exports = function(xx, Ex) {
      if (xx !== Ex) {
        var Hx = void 0 !== xx,
          rx = null === xx,
          vx = xx === xx,
          Bx = Kx(xx),
          ox = void 0 !== Ex,
          fx = null === Ex,
          cx = Ex === Ex,
          Tx = Kx(Ex);
        if (!fx && !Tx && !Bx && xx > Ex || Bx && ox && cx && !fx && !Tx || rx && ox && cx || !Hx && cx || !vx) return 1;
        if (!rx && !Bx && !Tx && xx < Ex || Tx && Hx && vx && !rx && !Bx || fx && Hx && vx || !ox && vx || !cx) return -1
      }
      return 0
    }
  },
  8271: (xx, Ex, Hx) => {
    var Kx = Hx(8280);
    xx.exports = function(xx, Ex, Hx) {
      for (var rx = -1, vx = xx.criteria, Bx = Ex.criteria, ox = vx.length, fx = Hx.length; ++rx < ox;) {
        var cx = Kx(vx[rx], Bx[rx]);
        if (cx) return rx >= fx ? cx : cx * ("desc" == Hx[rx] ? -1 : 1)
      }
      return xx.index - Ex.index
    }
  },
  7645: (xx, Ex, Hx) => {
    var Kx = Hx(7466)["__core-js_shared__"];
    xx.exports = Kx
  },
  8259: (xx, Ex, Hx) => {
    var Kx = Hx(7844);
    xx.exports = function(xx, Ex) {
      return function(Hx, rx) {
        if (null == Hx) return Hx;
        if (!Kx(Hx)) return xx(Hx, rx);
        for (var vx = Hx.length, Bx = Ex ? vx : -1, ox = Object(Hx);
          (Ex ? Bx-- : ++Bx < vx) && !1 !== rx(ox[Bx], Bx, ox););
        return Hx
      }
    }
  },
  8254: xx => {
    xx.exports = function(xx) {
      return function(Ex, Hx, Kx) {
        for (var rx = -1, vx = Object(Ex), Bx = Kx(Ex), ox = Bx.length; ox--;) {
          var fx = Bx[xx ? ox : ++rx];
          if (!1 === Hx(vx[fx], fx, vx)) break
        }
        return Ex
      }
    }
  },
  8426: (xx, Ex, Hx) => {
    var Kx = Hx(8429),
      rx = Hx(8444),
      vx = Hx(8446),
      Bx = Hx(7759);
    xx.exports = function(xx) {
      return function(Ex) {
        Ex = Bx(Ex);
        var Hx = rx(Ex) ? vx(Ex) : void 0,
          ox = Hx ? Hx[0] : Ex.charAt(0),
          fx = Hx ? Kx(Hx, 1).join("") : Ex.slice(1);
        return ox[xx]() + fx
      }
    }
  },
  8704: (xx, Ex, Hx) => {
    var Kx = Hx(7907),
      rx = Hx(7844),
      vx = Hx(8059);
    xx.exports = function(xx) {
      return function(Ex, Hx, Bx) {
        var ox = Object(Ex);
        if (!rx(Ex)) {
          var fx = Kx(Hx, 3);
          Ex = vx(Ex), Hx = function(xx) {
            return fx(ox[xx], xx, ox)
          }
        }
        var cx = xx(Ex, Hx, Bx);
        return cx > -1 ? ox[fx ? Ex[cx] : cx] : void 0
      }
    }
  },
  7831: (xx, Ex, Hx) => {
    var Kx = Hx(7833),
      rx = Hx(7842),
      vx = Hx(7861);
    xx.exports = function(xx) {
      return function(Ex, Hx, Bx) {
        return Bx && "number" != typeof Bx && rx(Ex, Hx, Bx) && (Hx = Bx = void 0), Ex = vx(Ex), void 0 === Hx ? (Hx = Ex, Ex = 0) : Hx = vx(Hx), Bx = void 0 === Bx ? Ex < Hx ? 1 : -1 : vx(Bx), Kx(Ex, Hx, Bx, xx)
      }
    }
  },
  8404: (xx, Ex, Hx) => {
    var Kx = Hx(8146),
      rx = Hx(8406),
      vx = Hx(8017),
      Bx = Kx && 1 / vx(new Kx([, -0]))[1] == 1 / 0 ? function(xx) {
        return new Kx(xx)
      } : rx;
    xx.exports = Bx
  },
  8312: (xx, Ex, Hx) => {
    var Kx = Hx(7625),
      rx = function() {
        try {
          var xx = Kx(Object, "defineProperty");
          return xx({}, "", {}), xx
        } catch (Ex) {}
      }();
    xx.exports = rx
  },
  7976: (xx, Ex, Hx) => {
    var Kx = Hx(7985),
      rx = Hx(7999),
      vx = Hx(8001);
    xx.exports = function(xx, Ex, Hx, Bx, ox, fx) {
      var cx = 1 & Hx,
        Tx = xx.length,
        px = Ex.length;
      if (Tx != px && !(cx && px > Tx)) return !1;
      var hx = fx.get(xx),
        Px = fx.get(Ex);
      if (hx && Px) return hx == Ex && Px == xx;
      var Zx = -1,
        jx = !0,
        Yx = 2 & Hx ? new Kx : void 0;
      for (fx.set(xx, Ex), fx.set(Ex, xx); ++Zx < Tx;) {
        var Sx = xx[Zx],
          dx = Ex[Zx];
        if (Bx) var Gx = cx ? Bx(dx, Sx, Zx, Ex, xx, fx) : Bx(Sx, dx, Zx, xx, Ex, fx);
        if (void 0 !== Gx) {
          if (Gx) continue;
          jx = !1;
          break
        }
        if (Yx) {
          if (!rx(Ex, (function(xx, Ex) {
              if (!vx(Yx, Ex) && (Sx === xx || ox(Sx, xx, Hx, Bx, fx))) return Yx.push(Ex)
            }))) {
            jx = !1;
            break
          }
        } else if (Sx !== dx && !ox(Sx, dx, Hx, Bx, fx)) {
          jx = !1;
          break
        }
      }
      return fx.delete(xx), fx.delete(Ex), jx
    }
  },
  8007: (xx, Ex, Hx) => {
    var Kx = Hx(7501),
      rx = Hx(8012),
      vx = Hx(7698),
      Bx = Hx(7976),
      ox = Hx(8014),
      fx = Hx(8017),
      cx = Kx ? Kx.prototype : void 0,
      Tx = cx ? cx.valueOf : void 0;
    xx.exports = function(xx, Ex, Hx, Kx, cx, px, hx) {
      switch (Hx) {
        case "[object DataView]":
          if (xx.byteLength != Ex.byteLength || xx.byteOffset != Ex.byteOffset) return !1;
          xx = xx.buffer, Ex = Ex.buffer;
        case "[object ArrayBuffer]":
          return !(xx.byteLength != Ex.byteLength || !px(new rx(xx), new rx(Ex)));
        case "[object Boolean]":
        case "[object Date]":
        case "[object Number]":
          return vx(+xx, +Ex);
        case "[object Error]":
          return xx.name == Ex.name && xx.message == Ex.message;
        case "[object RegExp]":
        case "[object String]":
          return xx == Ex + "";
        case "[object Map]":
          var Px = ox;
        case "[object Set]":
          var Zx = 1 & Kx;
          if (Px || (Px = fx), xx.size != Ex.size && !Zx) return !1;
          var jx = hx.get(xx);
          if (jx) return jx == Ex;
          Kx |= 2, hx.set(xx, Ex);
          var Yx = Bx(Px(xx), Px(Ex), Kx, cx, px, hx);
          return hx.delete(xx), Yx;
        case "[object Symbol]":
          if (Tx) return Tx.call(xx) == Tx.call(Ex)
      }
      return !1
    }
  },
  8020: (xx, Ex, Hx) => {
    var Kx = Hx(8028),
      rx = Object.prototype.hasOwnProperty;
    xx.exports = function(xx, Ex, Hx, vx, Bx, ox) {
      var fx = 1 & Hx,
        cx = Kx(xx),
        Tx = cx.length;
      if (Tx != Kx(Ex).length && !fx) return !1;
      for (var px = Tx; px--;) {
        var hx = cx[px];
        if (!(fx ? hx in Ex : rx.call(Ex, hx))) return !1
      }
      var Px = ox.get(xx),
        Zx = ox.get(Ex);
      if (Px && Zx) return Px == Ex && Zx == xx;
      var jx = !0;
      ox.set(xx, Ex), ox.set(Ex, xx);
      for (var Yx = fx; ++px < Tx;) {
        var Sx = xx[hx = cx[px]],
          dx = Ex[hx];
        if (vx) var Gx = fx ? vx(dx, Sx, hx, Ex, xx, ox) : vx(Sx, dx, hx, xx, Ex, ox);
        if (!(void 0 === Gx ? Sx === dx || Bx(Sx, dx, Hx, vx, ox) : Gx)) {
          jx = !1;
          break
        }
        Yx || (Yx = "constructor" == hx)
      }
      if (jx && !Yx) {
        var ux = xx.constructor,
          ax = Ex.constructor;
        ux == ax || !("constructor" in xx) || !("constructor" in Ex) || "function" == typeof ux && ux instanceof ux && "function" == typeof ax && ax instanceof ax || (jx = !1)
      }
      return ox.delete(xx), ox.delete(Ex), jx
    }
  },
  7474: (xx, Ex, Hx) => {
    var Kx = "object" == typeof Hx.g && Hx.g && Hx.g.Object === Object && Hx.g;
    xx.exports = Kx
  },
  8028: (xx, Ex, Hx) => {
    var Kx = Hx(8035),
      rx = Hx(8043),
      vx = Hx(8059);
    xx.exports = function(xx) {
      return Kx(xx, vx, rx)
    }
  },
  7734: (xx, Ex, Hx) => {
    var Kx = Hx(7741);
    xx.exports = function(xx, Ex) {
      var Hx = xx.__data__;
      return Kx(Ex) ? Hx["string" == typeof Ex ? "string" : "hash"] : Hx.map
    }
  },
  8161: (xx, Ex, Hx) => {
    var Kx = Hx(8169),
      rx = Hx(8059);
    xx.exports = function(xx) {
      for (var Ex = rx(xx), Hx = Ex.length; Hx--;) {
        var vx = Ex[Hx],
          Bx = xx[vx];
        Ex[Hx] = [vx, Bx, Kx(Bx)]
      }
      return Ex
    }
  },
  7625: (xx, Ex, Hx) => {
    var Kx = Hx(7627),
      rx = Hx(7649);
    xx.exports = function(xx, Ex) {
      var Hx = rx(xx, Ex);
      return Kx(Hx) ? Hx : void 0
    }
  },
  8659: (xx, Ex, Hx) => {
    var Kx = Hx(8124)(Object.getPrototypeOf, Object);
    xx.exports = Kx
  },
  7510: (xx, Ex, Hx) => {
    var Kx = Hx(7501),
      rx = Object.prototype,
      vx = rx.hasOwnProperty,
      Bx = rx.toString,
      ox = Kx ? Kx.toStringTag : void 0;
    xx.exports = function(xx) {
      var Ex = vx.call(xx, ox),
        Hx = xx[ox];
      try {
        xx[ox] = void 0;
        var Kx = !0
      } catch (fx) {}
      var rx = Bx.call(xx);
      return Kx && (Ex ? xx[ox] = Hx : delete xx[ox]), rx
    }
  },
  8043: (xx, Ex, Hx) => {
    var Kx = Hx(8048),
      rx = Hx(8051),
      vx = Object.prototype.propertyIsEnumerable,
      Bx = Object.getOwnPropertySymbols,
      ox = Bx ? function(xx) {
        return null == xx ? [] : (xx = Object(xx), Kx(Bx(xx), (function(Ex) {
          return vx.call(xx, Ex)
        })))
      } : rx;
    xx.exports = ox
  },
  8126: (xx, Ex, Hx) => {
    var Kx = Hx(8133),
      rx = Hx(7719),
      vx = Hx(8141),
      Bx = Hx(8146),
      ox = Hx(8155),
      fx = Hx(7495),
      cx = Hx(7647),
      Tx = "[object Map]",
      px = "[object Promise]",
      hx = "[object Set]",
      Px = "[object WeakMap]",
      Zx = "[object DataView]",
      jx = cx(Kx),
      Yx = cx(rx),
      Sx = cx(vx),
      dx = cx(Bx),
      Gx = cx(ox),
      ux = fx;
    (Kx && ux(new Kx(new ArrayBuffer(1))) != Zx || rx && ux(new rx) != Tx || vx && ux(vx.resolve()) != px || Bx && ux(new Bx) != hx || ox && ux(new ox) != Px) && (ux = function(xx) {
      var Ex = fx(xx),
        Hx = "[object Object]" == Ex ? xx.constructor : void 0,
        Kx = Hx ? cx(Hx) : "";
      if (Kx) switch (Kx) {
        case jx:
          return Zx;
        case Yx:
          return Tx;
        case Sx:
          return px;
        case dx:
          return hx;
        case Gx:
          return Px
      }
      return Ex
    }), xx.exports = ux
  },
  7649: xx => {
    xx.exports = function(xx, Ex) {
      return null == xx ? void 0 : xx[Ex]
    }
  },
  8196: (xx, Ex, Hx) => {
    var Kx = Hx(7564),
      rx = Hx(7883),
      vx = Hx(7534),
      Bx = Hx(7855),
      ox = Hx(7852),
      fx = Hx(7772);
    xx.exports = function(xx, Ex, Hx) {
      for (var cx = -1, Tx = (Ex = Kx(Ex, xx)).length, px = !1; ++cx < Tx;) {
        var hx = fx(Ex[cx]);
        if (!(px = null != xx && Hx(xx, hx))) break;
        xx = xx[hx]
      }
      return px || ++cx != Tx ? px : !!(Tx = null == xx ? 0 : xx.length) && ox(Tx) && Bx(hx, Tx) && (vx(xx) || rx(xx))
    }
  },
  8444: xx => {
    var Ex = RegExp("[\\u200d\\ud800-\\udfff\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff\\ufe0e\\ufe0f]");
    xx.exports = function(xx) {
      return Ex.test(xx)
    }
  },
  7616: (xx, Ex, Hx) => {
    var Kx = Hx(7621);
    xx.exports = function() {
      this.__data__ = Kx ? Kx(null) : {}, this.size = 0
    }
  },
  7657: xx => {
    xx.exports = function(xx) {
      var Ex = this.has(xx) && delete this.__data__[xx];
      return this.size -= Ex ? 1 : 0, Ex
    }
  },
  7660: (xx, Ex, Hx) => {
    var Kx = Hx(7621),
      rx = Object.prototype.hasOwnProperty;
    xx.exports = function(xx) {
      var Ex = this.__data__;
      if (Kx) {
        var Hx = Ex[xx];
        return "__lodash_hash_undefined__" === Hx ? void 0 : Hx
      }
      return rx.call(Ex, xx) ? Ex[xx] : void 0
    }
  },
  7666: (xx, Ex, Hx) => {
    var Kx = Hx(7621),
      rx = Object.prototype.hasOwnProperty;
    xx.exports = function(xx) {
      var Ex = this.__data__;
      return Kx ? void 0 !== Ex[xx] : rx.call(Ex, xx)
    }
  },
  7671: (xx, Ex, Hx) => {
    var Kx = Hx(7621);
    xx.exports = function(xx, Ex) {
      var Hx = this.__data__;
      return this.size += this.has(xx) ? 0 : 1, Hx[xx] = Kx && void 0 === Ex ? "__lodash_hash_undefined__" : Ex, this
    }
  },
  7875: (xx, Ex, Hx) => {
    var Kx = Hx(7501),
      rx = Hx(7883),
      vx = Hx(7534),
      Bx = Kx ? Kx.isConcatSpreadable : void 0;
    xx.exports = function(xx) {
      return vx(xx) || rx(xx) || !!(Bx && xx && xx[Bx])
    }
  },
  7855: xx => {
    var Ex = /^(?:0|[1-9]\d*)$/;
    xx.exports = function(xx, Hx) {
      var Kx = typeof xx;
      return !!(Hx = null == Hx ? 9007199254740991 : Hx) && ("number" == Kx || "symbol" != Kx && Ex.test(xx)) && xx > -1 && xx % 1 == 0 && xx < Hx
    }
  },
  7842: (xx, Ex, Hx) => {
    var Kx = Hx(7698),
      rx = Hx(7844),
      vx = Hx(7855),
      Bx = Hx(7455);
    xx.exports = function(xx, Ex, Hx) {
      if (!Bx(Hx)) return !1;
      var ox = typeof Ex;
      return !!("number" == ox ? rx(Hx) && vx(Ex, Hx.length) : "string" == ox && Ex in Hx) && Kx(Hx[Ex], xx)
    }
  },
  7570: (xx, Ex, Hx) => {
    var Kx = Hx(7534),
      rx = Hx(7493),
      vx = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
      Bx = /^\w*$/;
    xx.exports = function(xx, Ex) {
      if (Kx(xx)) return !1;
      var Hx = typeof xx;
      return !("number" != Hx && "symbol" != Hx && "boolean" != Hx && null != xx && !rx(xx)) || (Bx.test(xx) || !vx.test(xx) || null != Ex && xx in Object(Ex))
    }
  },
  7741: xx => {
    xx.exports = function(xx) {
      var Ex = typeof xx;
      return "string" == Ex || "number" == Ex || "symbol" == Ex || "boolean" == Ex ? "__proto__" !== xx : null === xx
    }
  },
  7639: (xx, Ex, Hx) => {
    var Kx = Hx(7645),
      rx = function() {
        var xx = /[^.]+$/.exec(Kx && Kx.keys && Kx.keys.IE_PROTO || "");
        return xx ? "Symbol(src)_1." + xx : ""
      }();
    xx.exports = function(xx) {
      return !!rx && rx in xx
    }
  },
  8111: xx => {
    var Ex = Object.prototype;
    xx.exports = function(xx) {
      var Hx = xx && xx.constructor;
      return xx === ("function" == typeof Hx && Hx.prototype || Ex)
    }
  },
  8169: (xx, Ex, Hx) => {
    var Kx = Hx(7455);
    xx.exports = function(xx) {
      return xx === xx && !Kx(xx)
    }
  },
  7680: xx => {
    xx.exports = function() {
      this.__data__ = [], this.size = 0
    }
  },
  7687: (xx, Ex, Hx) => {
    var Kx = Hx(7689),
      rx = Array.prototype.splice;
    xx.exports = function(xx) {
      var Ex = this.__data__,
        Hx = Kx(Ex, xx);
      return !(Hx < 0) && (Hx == Ex.length - 1 ? Ex.pop() : rx.call(Ex, Hx, 1), --this.size, !0)
    }
  },
  7705: (xx, Ex, Hx) => {
    var Kx = Hx(7689);
    xx.exports = function(xx) {
      var Ex = this.__data__,
        Hx = Kx(Ex, xx);
      return Hx < 0 ? void 0 : Ex[Hx][1]
    }
  },
  7709: (xx, Ex, Hx) => {
    var Kx = Hx(7689);
    xx.exports = function(xx) {
      return Kx(this.__data__, xx) > -1
    }
  },
  7714: (xx, Ex, Hx) => {
    var Kx = Hx(7689);
    xx.exports = function(xx, Ex) {
      var Hx = this.__data__,
        rx = Kx(Hx, xx);
      return rx < 0 ? (++this.size, Hx.push([xx, Ex])) : Hx[rx][1] = Ex, this
    }
  },
  7610: (xx, Ex, Hx) => {
    var Kx = Hx(7613),
      rx = Hx(7678),
      vx = Hx(7719);
    xx.exports = function() {
      this.size = 0, this.__data__ = {
        hash: new Kx,
        map: new(vx || rx),
        string: new Kx
      }
    }
  },
  7727: (xx, Ex, Hx) => {
    var Kx = Hx(7734);
    xx.exports = function(xx) {
      var Ex = Kx(this, xx).delete(xx);
      return this.size -= Ex ? 1 : 0, Ex
    }
  },
  7749: (xx, Ex, Hx) => {
    var Kx = Hx(7734);
    xx.exports = function(xx) {
      return Kx(this, xx).get(xx)
    }
  },
  7752: (xx, Ex, Hx) => {
    var Kx = Hx(7734);
    xx.exports = function(xx) {
      return Kx(this, xx).has(xx)
    }
  },
  7757: (xx, Ex, Hx) => {
    var Kx = Hx(7734);
    xx.exports = function(xx, Ex) {
      var Hx = Kx(this, xx),
        rx = Hx.size;
      return Hx.set(xx, Ex), this.size += Hx.size == rx ? 0 : 1, this
    }
  },
  8014: xx => {
    xx.exports = function(xx) {
      var Ex = -1,
        Hx = Array(xx.size);
      return xx.forEach((function(xx, Kx) {
        Hx[++Ex] = [Kx, xx]
      })), Hx
    }
  },
  8176: xx => {
    xx.exports = function(xx, Ex) {
      return function(Hx) {
        return null != Hx && (Hx[xx] === Ex && (void 0 !== Ex || xx in Object(Hx)))
      }
    }
  },
  7585: (xx, Ex, Hx) => {
    var Kx = Hx(7594);
    xx.exports = function(xx) {
      var Ex = Kx(xx, (function(xx) {
          return 500 === Hx.size && Hx.clear(), xx
        })),
        Hx = Ex.cache;
      return Ex
    }
  },
  7621: (xx, Ex, Hx) => {
    var Kx = Hx(7625)(Object, "create");
    xx.exports = Kx
  },
  8115: (xx, Ex, Hx) => {
    var Kx = Hx(8124)(Object.keys, Object);
    xx.exports = Kx
  },
  8102: (xx, Ex, Hx) => {
    xx = Hx.nmd(xx);
    var Kx = Hx(7474),
      rx = Ex && !Ex.nodeType && Ex,
      vx = rx && xx && !xx.nodeType && xx,
      Bx = vx && vx.exports === rx && Kx.process,
      ox = function() {
        try {
          var xx = vx && vx.require && vx.require("util").types;
          return xx || Bx && Bx.binding && Bx.binding("util")
        } catch (Ex) {}
      }();
    xx.exports = ox
  },
  7513: xx => {
    var Ex = Object.prototype.toString;
    xx.exports = function(xx) {
      return Ex.call(xx)
    }
  },
  8124: xx => {
    xx.exports = function(xx, Ex) {
      return function(Hx) {
        return xx(Ex(Hx))
      }
    }
  },
  8285: (xx, Ex, Hx) => {
    var Kx = Hx(8290),
      rx = Math.max;
    xx.exports = function(xx, Ex, Hx) {
      return Ex = rx(void 0 === Ex ? xx.length - 1 : Ex, 0),
        function() {
          for (var vx = arguments, Bx = -1, ox = rx(vx.length - Ex, 0), fx = Array(ox); ++Bx < ox;) fx[Bx] = vx[Ex + Bx];
          Bx = -1;
          for (var cx = Array(Ex + 1); ++Bx < Ex;) cx[Bx] = vx[Bx];
          return cx[Ex] = Hx(fx), Kx(xx, this, cx)
        }
    }
  },
  7466: (xx, Ex, Hx) => {
    var Kx = Hx(7474),
      rx = "object" == typeof self && self && self.Object === Object && self,
      vx = Kx || rx || Function("return this")();
    xx.exports = vx
  },
  7989: xx => {
    xx.exports = function(xx) {
      return this.__data__.set(xx, "__lodash_hash_undefined__"), this
    }
  },
  7997: xx => {
    xx.exports = function(xx) {
      return this.__data__.has(xx)
    }
  },
  8017: xx => {
    xx.exports = function(xx) {
      var Ex = -1,
        Hx = Array(xx.size);
      return xx.forEach((function(xx) {
        Hx[++Ex] = xx
      })), Hx
    }
  },
  8292: (xx, Ex, Hx) => {
    var Kx = Hx(8295),
      rx = Hx(8320)(Kx);
    xx.exports = rx
  },
  8320: xx => {
    var Ex = Date.now;
    xx.exports = function(xx) {
      var Hx = 0,
        Kx = 0;
      return function() {
        var rx = Ex(),
          vx = 16 - (rx - Kx);
        if (Kx = rx, vx > 0) {
          if (++Hx >= 800) return arguments[0]
        } else Hx = 0;
        return xx.apply(void 0, arguments)
      }
    }
  },
  7926: (xx, Ex, Hx) => {
    var Kx = Hx(7678);
    xx.exports = function() {
      this.__data__ = new Kx, this.size = 0
    }
  },
  7934: xx => {
    xx.exports = function(xx) {
      var Ex = this.__data__,
        Hx = Ex.delete(xx);
      return this.size = Ex.size, Hx
    }
  },
  7942: xx => {
    xx.exports = function(xx) {
      return this.__data__.get(xx)
    }
  },
  7951: xx => {
    xx.exports = function(xx) {
      return this.__data__.has(xx)
    }
  },
  7958: (xx, Ex, Hx) => {
    var Kx = Hx(7678),
      rx = Hx(7719),
      vx = Hx(7601);
    xx.exports = function(xx, Ex) {
      var Hx = this.__data__;
      if (Hx instanceof Kx) {
        var Bx = Hx.__data__;
        if (!rx || Bx.length < 199) return Bx.push([xx, Ex]), this.size = ++Hx.size, this;
        Hx = this.__data__ = new vx(Bx)
      }
      return Hx.set(xx, Ex), this.size = Hx.size, this
    }
  },
  8389: xx => {
    xx.exports = function(xx, Ex, Hx) {
      for (var Kx = Hx - 1, rx = xx.length; ++Kx < rx;)
        if (xx[Kx] === Ex) return Kx;
      return -1
    }
  },
  8446: (xx, Ex, Hx) => {
    var Kx = Hx(8450),
      rx = Hx(8444),
      vx = Hx(8459);
    xx.exports = function(xx) {
      return rx(xx) ? vx(xx) : Kx(xx)
    }
  },
  7577: (xx, Ex, Hx) => {
    var Kx = Hx(7585),
      rx = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
      vx = /\\(\\)?/g,
      Bx = Kx((function(xx) {
        var Ex = [];
        return 46 === xx.charCodeAt(0) && Ex.push(""), xx.replace(rx, (function(xx, Hx, Kx, rx) {
          Ex.push(Kx ? rx.replace(vx, "$1") : Hx || xx)
        })), Ex
      }));
    xx.exports = Bx
  },
  7772: (xx, Ex, Hx) => {
    var Kx = Hx(7493);
    xx.exports = function(xx) {
      if ("string" == typeof xx || Kx(xx)) return xx;
      var Ex = xx + "";
      return "0" == Ex && 1 / xx == -1 / 0 ? "-0" : Ex
    }
  },
  7647: xx => {
    var Ex = Function.prototype.toString;
    xx.exports = function(xx) {
      if (null != xx) {
        try {
          return Ex.call(xx)
        } catch (Hx) {}
        try {
          return xx + ""
        } catch (Hx) {}
      }
      return ""
    }
  },
  7491: xx => {
    var Ex = /\s/;
    xx.exports = function(xx) {
      for (var Hx = xx.length; Hx-- && Ex.test(xx.charAt(Hx)););
      return Hx
    }
  },
  8459: xx => {
    var Ex = "\\ud800-\\udfff",
      Hx = "[" + Ex + "]",
      Kx = "[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]",
      rx = "\\ud83c[\\udffb-\\udfff]",
      vx = "[^" + Ex + "]",
      Bx = "(?:\\ud83c[\\udde6-\\uddff]){2}",
      ox = "[\\ud800-\\udbff][\\udc00-\\udfff]",
      fx = "(?:" + Kx + "|" + rx + ")" + "?",
      cx = "[\\ufe0e\\ufe0f]?",
      Tx = cx + fx + ("(?:\\u200d(?:" + [vx, Bx, ox].join("|") + ")" + cx + fx + ")*"),
      px = "(?:" + [vx + Kx + "?", Kx, Bx, ox, Hx].join("|") + ")",
      hx = RegExp(rx + "(?=" + rx + ")|" + px + Tx, "g");
    xx.exports = function(xx) {
      return xx.match(hx) || []
    }
  },
  8304: xx => {
    xx.exports = function(xx) {
      return function() {
        return xx
      }
    }
  },
  7446: (xx, Ex, Hx) => {
    var Kx = Hx(7455),
      rx = Hx(7463),
      vx = Hx(7479),
      Bx = Math.max,
      ox = Math.min;
    xx.exports = function(xx, Ex, Hx) {
      var fx, cx, Tx, px, hx, Px, Zx = 0,
        jx = !1,
        Yx = !1,
        Sx = !0;
      if ("function" != typeof xx) throw new TypeError("Expected a function");

      function dx(Ex) {
        var Hx = fx,
          Kx = cx;
        return fx = cx = void 0, Zx = Ex, px = xx.apply(Kx, Hx)
      }

      function Gx(xx) {
        var Hx = xx - Px;
        return void 0 === Px || Hx >= Ex || Hx < 0 || Yx && xx - Zx >= Tx
      }

      function ux() {
        var xx = rx();
        if (Gx(xx)) return ax(xx);
        hx = setTimeout(ux, function(xx) {
          var Hx = Ex - (xx - Px);
          return Yx ? ox(Hx, Tx - (xx - Zx)) : Hx
        }(xx))
      }

      function ax(xx) {
        return hx = void 0, Sx && fx ? dx(xx) : (fx = cx = void 0, px)
      }

      function Rx() {
        var xx = rx(),
          Hx = Gx(xx);
        if (fx = arguments, cx = this, Px = xx, Hx) {
          if (void 0 === hx) return function(xx) {
            return Zx = xx, hx = setTimeout(ux, Ex), jx ? dx(xx) : px
          }(Px);
          if (Yx) return clearTimeout(hx), hx = setTimeout(ux, Ex), dx(Px)
        }
        return void 0 === hx && (hx = setTimeout(ux, Ex)), px
      }
      return Ex = vx(Ex) || 0, Kx(Hx) && (jx = !!Hx.leading, Tx = (Yx = "maxWait" in Hx) ? Bx(vx(Hx.maxWait) || 0, Ex) : Tx, Sx = "trailing" in Hx ? !!Hx.trailing : Sx), Rx.cancel = function() {
        void 0 !== hx && clearTimeout(hx), Zx = 0, fx = Px = cx = hx = void 0
      }, Rx.flush = function() {
        return void 0 === hx ? px : ax(rx())
      }, Rx
    }
  },
  7698: xx => {
    xx.exports = function(xx, Ex) {
      return xx === Ex || xx !== xx && Ex !== Ex
    }
  },
  8612: (xx, Ex, Hx) => {
    var Kx = Hx(8618),
      rx = Hx(8621),
      vx = Hx(7907),
      Bx = Hx(7534),
      ox = Hx(7842);
    xx.exports = function(xx, Ex, Hx) {
      var fx = Bx(xx) ? Kx : rx;
      return Hx && ox(xx, Ex, Hx) && (Ex = void 0), fx(xx, vx(Ex, 3))
    }
  },
  8697: (xx, Ex, Hx) => {
    var Kx = Hx(8704)(Hx(8713));
    xx.exports = Kx
  },
  8713: (xx, Ex, Hx) => {
    var Kx = Hx(8379),
      rx = Hx(7907),
      vx = Hx(8720),
      Bx = Math.max;
    xx.exports = function(xx, Ex, Hx) {
      var ox = null == xx ? 0 : xx.length;
      if (!ox) return -1;
      var fx = null == Hx ? 0 : vx(Hx);
      return fx < 0 && (fx = Bx(ox + fx, 0)), Kx(xx, rx(Ex, 3), fx)
    }
  },
  8546: (xx, Ex, Hx) => {
    var Kx = Hx(7869),
      rx = Hx(8553);
    xx.exports = function(xx, Ex) {
      return Kx(rx(xx, Ex), 1)
    }
  },
  7552: (xx, Ex, Hx) => {
    var Kx = Hx(7555);
    xx.exports = function(xx, Ex, Hx) {
      var rx = null == xx ? void 0 : Kx(xx, Ex);
      return void 0 === rx ? Hx : rx
    }
  },
  8187: (xx, Ex, Hx) => {
    var Kx = Hx(8190),
      rx = Hx(8196);
    xx.exports = function(xx, Ex) {
      return null != xx && rx(xx, Ex, Kx)
    }
  },
  8201: xx => {
    xx.exports = function(xx) {
      return xx
    }
  },
  7883: (xx, Ex, Hx) => {
    var Kx = Hx(7892),
      rx = Hx(7516),
      vx = Object.prototype,
      Bx = vx.hasOwnProperty,
      ox = vx.propertyIsEnumerable,
      fx = Kx(function() {
        return arguments
      }()) ? Kx : function(xx) {
        return rx(xx) && Bx.call(xx, "callee") && !ox.call(xx, "callee")
      };
    xx.exports = fx
  },
  7534: xx => {
    var Ex = Array.isArray;
    xx.exports = Ex
  },
  7844: (xx, Ex, Hx) => {
    var Kx = Hx(7632),
      rx = Hx(7852);
    xx.exports = function(xx) {
      return null != xx && rx(xx.length) && !Kx(xx)
    }
  },
  8664: (xx, Ex, Hx) => {
    var Kx = Hx(7495),
      rx = Hx(7516);
    xx.exports = function(xx) {
      return !0 === xx || !1 === xx || rx(xx) && "[object Boolean]" == Kx(xx)
    }
  },
  8071: (xx, Ex, Hx) => {
    xx = Hx.nmd(xx);
    var Kx = Hx(7466),
      rx = Hx(8077),
      vx = Ex && !Ex.nodeType && Ex,
      Bx = vx && xx && !xx.nodeType && xx,
      ox = Bx && Bx.exports === vx ? Kx.Rp : void 0,
      fx = (ox ? ox.isBuffer : void 0) || rx;
    xx.exports = fx
  },
  8555: (xx, Ex, Hx) => {
    var Kx = Hx(7967);
    xx.exports = function(xx, Ex) {
      return Kx(xx, Ex)
    }
  },
  7632: (xx, Ex, Hx) => {
    var Kx = Hx(7495),
      rx = Hx(7455);
    xx.exports = function(xx) {
      if (!rx(xx)) return !1;
      var Ex = Kx(xx);
      return "[object Function]" == Ex || "[object GeneratorFunction]" == Ex || "[object AsyncFunction]" == Ex || "[object Proxy]" == Ex
    }
  },
  7852: xx => {
    xx.exports = function(xx) {
      return "number" == typeof xx && xx > -1 && xx % 1 == 0 && xx <= 9007199254740991
    }
  },
  7540: (xx, Ex, Hx) => {
    var Kx = Hx(7547);
    xx.exports = function(xx) {
      return Kx(xx) && xx != +xx
    }
  },
  7779: xx => {
    xx.exports = function(xx) {
      return null == xx
    }
  },
  7547: (xx, Ex, Hx) => {
    var Kx = Hx(7495),
      rx = Hx(7516);
    xx.exports = function(xx) {
      return "number" == typeof xx || rx(xx) && "[object Number]" == Kx(xx)
    }
  },
  7455: xx => {
    xx.exports = function(xx) {
      var Ex = typeof xx;
      return null != xx && ("object" == Ex || "function" == Ex)
    }
  },
  7516: xx => {
    xx.exports = function(xx) {
      return null != xx && "object" == typeof xx
    }
  },
  8652: (xx, Ex, Hx) => {
    var Kx = Hx(7495),
      rx = Hx(8659),
      vx = Hx(7516),
      Bx = Function.prototype,
      ox = Object.prototype,
      fx = Bx.toString,
      cx = ox.hasOwnProperty,
      Tx = fx.call(Object);
    xx.exports = function(xx) {
      if (!vx(xx) || "[object Object]" != Kx(xx)) return !1;
      var Ex = rx(xx);
      if (null === Ex) return !0;
      var Hx = cx.call(Ex, "constructor") && Ex.constructor;
      return "function" == typeof Hx && Hx instanceof Hx && fx.call(Hx) == Tx
    }
  },
  7526: (xx, Ex, Hx) => {
    var Kx = Hx(7495),
      rx = Hx(7534),
      vx = Hx(7516);
    xx.exports = function(xx) {
      return "string" == typeof xx || !rx(xx) && vx(xx) && "[object String]" == Kx(xx)
    }
  },
  7493: (xx, Ex, Hx) => {
    var Kx = Hx(7495),
      rx = Hx(7516);
    xx.exports = function(xx) {
      return "symbol" == typeof xx || rx(xx) && "[object Symbol]" == Kx(xx)
    }
  },
  8085: (xx, Ex, Hx) => {
    var Kx = Hx(8091),
      rx = Hx(8094),
      vx = Hx(8102),
      Bx = vx && vx.isTypedArray,
      ox = Bx ? rx(Bx) : Kx;
    xx.exports = ox
  },
  8059: (xx, Ex, Hx) => {
    var Kx = Hx(8064),
      rx = Hx(8104),
      vx = Hx(7844);
    xx.exports = function(xx) {
      return vx(xx) ? Kx(xx) : rx(xx)
    }
  },
  8643: xx => {
    xx.exports = function(xx) {
      var Ex = null == xx ? 0 : xx.length;
      return Ex ? xx[Ex - 1] : void 0
    }
  },
  8553: (xx, Ex, Hx) => {
    var Kx = Hx(7767),
      rx = Hx(7907),
      vx = Hx(8231),
      Bx = Hx(7534);
    xx.exports = function(xx, Ex) {
      return (Bx(xx) ? Kx : vx)(xx, rx(Ex, 3))
    }
  },
  8597: (xx, Ex, Hx) => {
    var Kx = Hx(8603),
      rx = Hx(8241),
      vx = Hx(7907);
    xx.exports = function(xx, Ex) {
      var Hx = {};
      return Ex = vx(Ex, 3), rx(xx, (function(xx, rx, vx) {
        Kx(Hx, rx, Ex(xx, rx, vx))
      })), Hx
    }
  },
  8522: (xx, Ex, Hx) => {
    var Kx = Hx(8524),
      rx = Hx(8533),
      vx = Hx(8201);
    xx.exports = function(xx) {
      return xx && xx.length ? Kx(xx, vx, rx) : void 0
    }
  },
  7594: (xx, Ex, Hx) => {
    var Kx = Hx(7601);

    function rx(xx, Ex) {
      if ("function" != typeof xx || null != Ex && "function" != typeof Ex) throw new TypeError("Expected a function");
      var Hx = function() {
        var Kx = arguments,
          rx = Ex ? Ex.apply(this, Kx) : Kx[0],
          vx = Hx.cache;
        if (vx.has(rx)) return vx.get(rx);
        var Bx = xx.apply(this, Kx);
        return Hx.cache = vx.set(rx, Bx) || vx, Bx
      };
      return Hx.cache = new(rx.Cache || Kx), Hx
    }
    rx.Cache = Kx, xx.exports = rx
  },
  8535: (xx, Ex, Hx) => {
    var Kx = Hx(8524),
      rx = Hx(8538),
      vx = Hx(8201);
    xx.exports = function(xx) {
      return xx && xx.length ? Kx(xx, vx, rx) : void 0
    }
  },
  8406: xx => {
    xx.exports = function() {}
  },
  7463: (xx, Ex, Hx) => {
    var Kx = Hx(7466);
    xx.exports = function() {
      return Kx.Date.now()
    }
  },
  8210: (xx, Ex, Hx) => {
    var Kx = Hx(8217),
      rx = Hx(8226),
      vx = Hx(7570),
      Bx = Hx(7772);
    xx.exports = function(xx) {
      return vx(xx) ? Kx(Bx(xx)) : rx(xx)
    }
  },
  7826: (xx, Ex, Hx) => {
    var Kx = Hx(7831)();
    xx.exports = Kx
  },
  8681: (xx, Ex, Hx) => {
    var Kx = Hx(7999),
      rx = Hx(7907),
      vx = Hx(8689),
      Bx = Hx(7534),
      ox = Hx(7842);
    xx.exports = function(xx, Ex, Hx) {
      var fx = Bx(xx) ? Kx : vx;
      return Hx && ox(xx, Ex, Hx) && (Ex = void 0), fx(xx, rx(Ex, 3))
    }
  },
  7863: (xx, Ex, Hx) => {
    var Kx = Hx(7869),
      rx = Hx(7901),
      vx = Hx(8283),
      Bx = Hx(7842),
      ox = vx((function(xx, Ex) {
        if (null == xx) return [];
        var Hx = Ex.length;
        return Hx > 1 && Bx(xx, Ex[0], Ex[1]) ? Ex = [] : Hx > 2 && Bx(Ex[0], Ex[1], Ex[2]) && (Ex = [Ex[0]]), rx(xx, Kx(Ex, 1), [])
      }));
    xx.exports = ox
  },
  8051: xx => {
    xx.exports = function() {
      return []
    }
  },
  8077: xx => {
    xx.exports = function() {
      return !1
    }
  },
  7443: (xx, Ex, Hx) => {
    var Kx = Hx(7446),
      rx = Hx(7455);
    xx.exports = function(xx, Ex, Hx) {
      var vx = !0,
        Bx = !0;
      if ("function" != typeof xx) throw new TypeError("Expected a function");
      return rx(Hx) && (vx = "leading" in Hx ? !!Hx.leading : vx, Bx = "trailing" in Hx ? !!Hx.trailing : Bx), Kx(xx, Ex, {
        leading: vx,
        maxWait: Ex,
        trailing: Bx
      })
    }
  },
  7861: (xx, Ex, Hx) => {
    var Kx = Hx(7479),
      rx = 1 / 0;
    xx.exports = function(xx) {
      return xx ? (xx = Kx(xx)) === rx || xx === -1 / 0 ? 17976931348623157e292 * (xx < 0 ? -1 : 1) : xx === xx ? xx : 0 : 0 === xx ? xx : 0
    }
  },
  8720: (xx, Ex, Hx) => {
    var Kx = Hx(7861);
    xx.exports = function(xx) {
      var Ex = Kx(xx),
        Hx = Ex % 1;
      return Ex === Ex ? Hx ? Ex - Hx : Ex : 0
    }
  },
  7479: (xx, Ex, Hx) => {
    var Kx = Hx(7484),
      rx = Hx(7455),
      vx = Hx(7493),
      Bx = /^[-+]0x[0-9a-f]+$/i,
      ox = /^0b[01]+$/i,
      fx = /^0o[0-7]+$/i,
      cx = parseInt;
    xx.exports = function(xx) {
      if ("number" == typeof xx) return xx;
      if (vx(xx)) return NaN;
      if (rx(xx)) {
        var Ex = "function" == typeof xx.valueOf ? xx.valueOf() : xx;
        xx = rx(Ex) ? Ex + "" : Ex
      }
      if ("string" != typeof xx) return 0 === xx ? xx : +xx;
      xx = Kx(xx);
      var Hx = ox.test(xx);
      return Hx || fx.test(xx) ? cx(xx.slice(2), Hx ? 2 : 8) : Bx.test(xx) ? NaN : +xx
    }
  },
  7759: (xx, Ex, Hx) => {
    var Kx = Hx(7764);
    xx.exports = function(xx) {
      return null == xx ? "" : Kx(xx)
    }
  },
  8356: (xx, Ex, Hx) => {
    var Kx = Hx(7907),
      rx = Hx(8363);
    xx.exports = function(xx, Ex) {
      return xx && xx.length ? rx(xx, Kx(Ex, 2)) : []
    }
  },
  8424: (xx, Ex, Hx) => {
    var Kx = Hx(8426)("toUpperCase");
    xx.exports = Kx
  },
  7367: (xx, Ex, Hx) => {
    var Kx = Hx(7370);

    function rx() {}

    function vx() {}
    vx.resetWarningCache = rx, xx.exports = function() {
      function xx(xx, Ex, Hx, rx, vx, Bx) {
        if (Bx !== Kx) {
          var ox = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw ox.name = "Invariant Violation", ox
        }
      }

      function Ex() {
        return xx
      }
      xx.isRequired = xx;
      var Hx = {
        array: xx,
        bigint: xx,
        bool: xx,
        func: xx,
        number: xx,
        object: xx,
        string: xx,
        symbol: xx,
        any: xx,
        arrayOf: Ex,
        element: xx,
        elementType: xx,
        instanceOf: Ex,
        node: xx,
        objectOf: Ex,
        oneOf: Ex,
        oneOfType: Ex,
        shape: Ex,
        exact: Ex,
        checkPropTypes: vx,
        resetWarningCache: rx
      };
      return Hx.PropTypes = Hx, Hx
    }
  },
  7360: (xx, Ex, Hx) => {
    xx.exports = Hx(7367)()
  },
  7370: xx => {
    xx.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  8484: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => IE
    });
    var Kx = Hx(76),
      rx = Hx(7360),
      vx = Hx.n(rx);
    const {
      getOwnPropertyNames: Bx,
      getOwnPropertySymbols: ox
    } = Object, {
      hasOwnProperty: fx
    } = Object.prototype;

    function cx(xx, Ex) {
      return function(Hx, Kx, rx) {
        return xx(Hx, Kx, rx) && Ex(Hx, Kx, rx)
      }
    }

    function Tx(xx) {
      return function(Ex, Hx, Kx) {
        if (!Ex || !Hx || "object" !== typeof Ex || "object" !== typeof Hx) return xx(Ex, Hx, Kx);
        const {
          cache: rx
        } = Kx, vx = rx.get(Ex), Bx = rx.get(Hx);
        if (vx && Bx) return vx === Hx && Bx === Ex;
        rx.set(Ex, Hx), rx.set(Hx, Ex);
        const ox = xx(Ex, Hx, Kx);
        return rx.delete(Ex), rx.delete(Hx), ox
      }
    }

    function px(xx) {
      return Bx(xx).concat(ox(xx))
    }
    const hx = Object.hasOwn || ((xx, Ex) => fx.call(xx, Ex));

    function Px(xx, Ex) {
      return xx === Ex || !xx && !Ex && xx !== xx && Ex !== Ex
    }
    const {
      getOwnPropertyDescriptor: Zx,
      keys: jx
    } = Object;

    function Yx(xx, Ex) {
      return xx.byteLength === Ex.byteLength && Dx(new Uint8Array(xx), new Uint8Array(Ex))
    }

    function Sx(xx, Ex, Hx) {
      let Kx = xx.length;
      if (Ex.length !== Kx) return !1;
      for (; Kx-- > 0;)
        if (!Hx.equals(xx[Kx], Ex[Kx], Kx, Kx, xx, Ex, Hx)) return !1;
      return !0
    }

    function dx(xx, Ex) {
      return xx.byteLength === Ex.byteLength && Dx(new Uint8Array(xx.buffer, xx.byteOffset, xx.byteLength), new Uint8Array(Ex.buffer, Ex.byteOffset, Ex.byteLength))
    }

    function Gx(xx, Ex) {
      return Px(xx.getTime(), Ex.getTime())
    }

    function ux(xx, Ex) {
      return xx.name === Ex.name && xx.message === Ex.message && xx.cause === Ex.cause && xx.stack === Ex.stack
    }

    function ax(xx, Ex) {
      return xx === Ex
    }

    function Rx(xx, Ex, Hx) {
      const Kx = xx.size;
      if (Kx !== Ex.size) return !1;
      if (!Kx) return !0;
      const rx = new Array(Kx),
        vx = xx.entries();
      let Bx, ox, fx = 0;
      for (;
        (Bx = vx.next()) && !Bx.done;) {
        const Kx = Ex.entries();
        let vx = !1,
          cx = 0;
        for (;
          (ox = Kx.next()) && !ox.done;) {
          if (rx[cx]) {
            cx++;
            continue
          }
          const Kx = Bx.value,
            Tx = ox.value;
          if (Hx.equals(Kx[0], Tx[0], fx, cx, xx, Ex, Hx) && Hx.equals(Kx[1], Tx[1], Kx[0], Tx[0], xx, Ex, Hx)) {
            vx = rx[cx] = !0;
            break
          }
          cx++
        }
        if (!vx) return !1;
        fx++
      }
      return !0
    }
    const tx = Px;

    function Ax(xx, Ex, Hx) {
      const Kx = jx(xx);
      let rx = Kx.length;
      if (jx(Ex).length !== rx) return !1;
      for (; rx-- > 0;)
        if (!Xx(xx, Ex, Hx, Kx[rx])) return !1;
      return !0
    }

    function bx(xx, Ex, Hx) {
      const Kx = px(xx);
      let rx, vx, Bx, ox = Kx.length;
      if (px(Ex).length !== ox) return !1;
      for (; ox-- > 0;) {
        if (rx = Kx[ox], !Xx(xx, Ex, Hx, rx)) return !1;
        if (vx = Zx(xx, rx), Bx = Zx(Ex, rx), (vx || Bx) && (!vx || !Bx || vx.configurable !== Bx.configurable || vx.enumerable !== Bx.enumerable || vx.writable !== Bx.writable)) return !1
      }
      return !0
    }

    function Qx(xx, Ex) {
      return Px(xx.valueOf(), Ex.valueOf())
    }

    function nx(xx, Ex) {
      return xx.source === Ex.source && xx.flags === Ex.flags
    }

    function wx(xx, Ex, Hx) {
      const Kx = xx.size;
      if (Kx !== Ex.size) return !1;
      if (!Kx) return !0;
      const rx = new Array(Kx),
        vx = xx.values();
      let Bx, ox;
      for (;
        (Bx = vx.next()) && !Bx.done;) {
        const Kx = Ex.values();
        let vx = !1,
          fx = 0;
        for (;
          (ox = Kx.next()) && !ox.done;) {
          if (!rx[fx] && Hx.equals(Bx.value, ox.value, Bx.value, ox.value, xx, Ex, Hx)) {
            vx = rx[fx] = !0;
            break
          }
          fx++
        }
        if (!vx) return !1
      }
      return !0
    }

    function Dx(xx, Ex) {
      let Hx = xx.byteLength;
      if (Ex.byteLength !== Hx || xx.byteOffset !== Ex.byteOffset) return !1;
      for (; Hx-- > 0;)
        if (xx[Hx] !== Ex[Hx]) return !1;
      return !0
    }

    function Fx(xx, Ex) {
      return xx.hostname === Ex.hostname && xx.pathname === Ex.pathname && xx.protocol === Ex.protocol && xx.port === Ex.port && xx.hash === Ex.hash && xx.username === Ex.username && xx.password === Ex.password
    }

    function Xx(xx, Ex, Hx, Kx) {
      return !("_owner" !== Kx && "__o" !== Kx && "__v" !== Kx || !xx.$$typeof && !Ex.$$typeof) || hx(Ex, Kx) && Hx.equals(xx[Kx], Ex[Kx], Kx, Kx, xx, Ex, Hx)
    }
    const qx = {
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
      gx = Object.prototype.toString;

    function Vx(xx) {
      let {
        areArrayBuffersEqual: Ex,
        areArraysEqual: Hx,
        areDataViewsEqual: Kx,
        areDatesEqual: rx,
        areErrorsEqual: vx,
        areFunctionsEqual: Bx,
        areMapsEqual: ox,
        areNumbersEqual: fx,
        areObjectsEqual: cx,
        arePrimitiveWrappersEqual: Tx,
        areRegExpsEqual: px,
        areSetsEqual: hx,
        areTypedArraysEqual: Px,
        areUrlsEqual: Zx,
        unknownTagComparators: jx
      } = xx;
      return function(xx, Yx, Sx) {
        if (xx === Yx) return !0;
        if (null == xx || null == Yx) return !1;
        const dx = typeof xx;
        if (dx !== typeof Yx) return !1;
        if ("object" !== dx) return "number" === dx ? fx(xx, Yx, Sx) : "function" === dx && Bx(xx, Yx, Sx);
        const Gx = xx.constructor;
        if (Gx !== Yx.constructor) return !1;
        if (Gx === Object) return cx(xx, Yx, Sx);
        if (Array.isArray(xx)) return Hx(xx, Yx, Sx);
        if (Gx === Date) return rx(xx, Yx, Sx);
        if (Gx === RegExp) return px(xx, Yx, Sx);
        if (Gx === Map) return ox(xx, Yx, Sx);
        if (Gx === Set) return hx(xx, Yx, Sx);
        const ux = gx.call(xx);
        if ("[object Date]" === ux) return rx(xx, Yx, Sx);
        if ("[object RegExp]" === ux) return px(xx, Yx, Sx);
        if ("[object Map]" === ux) return ox(xx, Yx, Sx);
        if ("[object Set]" === ux) return hx(xx, Yx, Sx);
        if ("[object Object]" === ux) return "function" !== typeof xx.then && "function" !== typeof Yx.then && cx(xx, Yx, Sx);
        if ("[object URL]" === ux) return Zx(xx, Yx, Sx);
        if ("[object Error]" === ux) return vx(xx, Yx, Sx);
        if ("[object Arguments]" === ux) return cx(xx, Yx, Sx);
        if (qx[ux]) return Px(xx, Yx, Sx);
        if ("[object ArrayBuffer]" === ux) return Ex(xx, Yx, Sx);
        if ("[object DataView]" === ux) return Kx(xx, Yx, Sx);
        if ("[object Boolean]" === ux || "[object Number]" === ux || "[object String]" === ux) return Tx(xx, Yx, Sx);
        if (jx) {
          let Ex = jx[ux];
          if (!Ex) {
            const Hx = null != (ax = xx) ? ax[Symbol.toStringTag] : void 0;
            Hx && (Ex = jx[Hx])
          }
          if (Ex) return Ex(xx, Yx, Sx)
        }
        var ax;
        return !1
      }
    }
    const Ix = lx();
    lx({
      strict: !0
    }), lx({
      circular: !0
    }), lx({
      circular: !0,
      strict: !0
    }), lx({
      createInternalComparator: () => Px
    }), lx({
      strict: !0,
      createInternalComparator: () => Px
    }), lx({
      circular: !0,
      createInternalComparator: () => Px
    }), lx({
      circular: !0,
      createInternalComparator: () => Px,
      strict: !0
    });

    function lx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        circular: Ex = !1,
        createInternalComparator: Hx,
        createState: Kx,
        strict: rx = !1
      } = xx, vx = function(xx) {
        let {
          circular: Ex,
          createCustomConfig: Hx,
          strict: Kx
        } = xx, rx = {
          areArrayBuffersEqual: Yx,
          areArraysEqual: Kx ? bx : Sx,
          areDataViewsEqual: dx,
          areDatesEqual: Gx,
          areErrorsEqual: ux,
          areFunctionsEqual: ax,
          areMapsEqual: Kx ? cx(Rx, bx) : Rx,
          areNumbersEqual: tx,
          areObjectsEqual: Kx ? bx : Ax,
          arePrimitiveWrappersEqual: Qx,
          areRegExpsEqual: nx,
          areSetsEqual: Kx ? cx(wx, bx) : wx,
          areTypedArraysEqual: Kx ? cx(Dx, bx) : Dx,
          areUrlsEqual: Fx,
          unknownTagComparators: void 0
        };
        if (Hx && (rx = Object.assign({}, rx, Hx(rx))), Ex) {
          const xx = Tx(rx.areArraysEqual),
            Ex = Tx(rx.areMapsEqual),
            Hx = Tx(rx.areObjectsEqual),
            Kx = Tx(rx.areSetsEqual);
          rx = Object.assign({}, rx, {
            areArraysEqual: xx,
            areMapsEqual: Ex,
            areObjectsEqual: Hx,
            areSetsEqual: Kx
          })
        }
        return rx
      }(xx), Bx = Vx(vx);
      var ox;
      return function(xx) {
        let {
          circular: Ex,
          comparator: Hx,
          createState: Kx,
          equals: rx,
          strict: vx
        } = xx;
        if (Kx) return function(xx, Bx) {
          const {
            cache: ox = (Ex ? new WeakMap : void 0),
            meta: fx
          } = Kx();
          return Hx(xx, Bx, {
            cache: ox,
            equals: rx,
            meta: fx,
            strict: vx
          })
        };
        if (Ex) return function(xx, Ex) {
          return Hx(xx, Ex, {
            cache: new WeakMap,
            equals: rx,
            meta: void 0,
            strict: vx
          })
        };
        const Bx = {
          cache: void 0,
          equals: rx,
          meta: void 0,
          strict: vx
        };
        return function(xx, Ex) {
          return Hx(xx, Ex, Bx)
        }
      }({
        circular: Ex,
        comparator: Bx,
        createState: Kx,
        equals: Hx ? Hx(Bx) : (ox = Bx, function(xx, Ex, Hx, Kx, rx, vx, Bx) {
          return ox(xx, Ex, Bx)
        }),
        strict: rx
      })
    }

    function yx(xx) {
      var Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Hx = -1;
      requestAnimationFrame((function Kx(rx) {
        Hx < 0 && (Hx = rx), rx - Hx > Ex ? (xx(rx), Hx = -1) : function(xx) {
          "undefined" !== typeof requestAnimationFrame && requestAnimationFrame(xx)
        }(Kx)
      }))
    }

    function Ux(xx) {
      return Ux = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, Ux(xx)
    }

    function kx(xx) {
      return function(xx) {
        if (Array.isArray(xx)) return xx
      }(xx) || function(xx) {
        if ("undefined" !== typeof Symbol && null != xx[Symbol.iterator] || null != xx["@@iterator"]) return Array.from(xx)
      }(xx) || function(xx, Ex) {
        if (!xx) return;
        if ("string" === typeof xx) return Mx(xx, Ex);
        var Hx = Object.prototype.toString.call(xx).slice(8, -1);
        "Object" === Hx && xx.constructor && (Hx = xx.constructor.name);
        if ("Map" === Hx || "Set" === Hx) return Array.from(xx);
        if ("Arguments" === Hx || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Hx)) return Mx(xx, Ex)
      }(xx) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Mx(xx, Ex) {
      (null == Ex || Ex > xx.length) && (Ex = xx.length);
      for (var Hx = 0, Kx = new Array(Ex); Hx < Ex; Hx++) Kx[Hx] = xx[Hx];
      return Kx
    }

    function Jx() {
      var xx = function() {
          return null
        },
        Ex = !1,
        Hx = function Hx(Kx) {
          if (!Ex) {
            if (Array.isArray(Kx)) {
              if (!Kx.length) return;
              var rx = kx(Kx),
                vx = rx[0],
                Bx = rx.slice(1);
              return "number" === typeof vx ? void yx(Hx.bind(null, Bx), vx) : (Hx(vx), void yx(Hx.bind(null, Bx)))
            }
            "object" === Ux(Kx) && xx(Kx), "function" === typeof Kx && Kx()
          }
        };
      return {
        stop: function() {
          Ex = !0
        },
        start: function(xx) {
          Ex = !1, Hx(xx)
        },
        subscribe: function(Ex) {
          return xx = Ex,
            function() {
              xx = function() {
                return null
              }
            }
        }
      }
    }

    function ex(xx) {
      return ex = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, ex(xx)
    }

    function mx(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function Lx(xx) {
      for (var Ex = 1; Ex < arguments.length; Ex++) {
        var Hx = null != arguments[Ex] ? arguments[Ex] : {};
        Ex % 2 ? mx(Object(Hx), !0).forEach((function(Ex) {
          Ox(xx, Ex, Hx[Ex])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : mx(Object(Hx)).forEach((function(Ex) {
          Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
        }))
      }
      return xx
    }

    function Ox(xx, Ex, Hx) {
      return (Ex = function(xx) {
        var Ex = function(xx, Ex) {
          if ("object" !== ex(xx) || null === xx) return xx;
          var Hx = xx[Symbol.toPrimitive];
          if (void 0 !== Hx) {
            var Kx = Hx.call(xx, Ex || "default");
            if ("object" !== ex(Kx)) return Kx;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Ex ? String : Number)(xx)
        }(xx, "string");
        return "symbol" === ex(Ex) ? Ex : String(Ex)
      }(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }
    var Wx = function(xx) {
        return xx
      },
      ix = function(xx, Ex) {
        return Object.keys(Ex).reduce((function(Hx, Kx) {
          return Lx(Lx({}, Hx), {}, Ox({}, Kx, xx(Kx, Ex[Kx])))
        }), {})
      },
      zx = function(xx, Ex, Hx) {
        return xx.map((function(xx) {
          return "".concat((Kx = xx, Kx.replace(/([A-Z])/g, (function(xx) {
            return "-".concat(xx.toLowerCase())
          }))), " ").concat(Ex, "ms ").concat(Hx);
          var Kx
        })).join(",")
      };

    function Nx(xx, Ex) {
      return function(xx) {
        if (Array.isArray(xx)) return xx
      }(xx) || function(xx, Ex) {
        var Hx = null == xx ? null : "undefined" != typeof Symbol && xx[Symbol.iterator] || xx["@@iterator"];
        if (null != Hx) {
          var Kx, rx, vx, Bx, ox = [],
            fx = !0,
            cx = !1;
          try {
            if (vx = (Hx = Hx.call(xx)).next, 0 === Ex) {
              if (Object(Hx) !== Hx) return;
              fx = !1
            } else
              for (; !(fx = (Kx = vx.call(Hx)).done) && (ox.push(Kx.value), ox.length !== Ex); fx = !0);
          } catch (xx) {
            cx = !0, rx = xx
          } finally {
            try {
              if (!fx && null != Hx.return && (Bx = Hx.return(), Object(Bx) !== Bx)) return
            } finally {
              if (cx) throw rx
            }
          }
          return ox
        }
      }(xx, Ex) || sx(xx, Ex) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Cx(xx) {
      return function(xx) {
        if (Array.isArray(xx)) return xE(xx)
      }(xx) || function(xx) {
        if ("undefined" !== typeof Symbol && null != xx[Symbol.iterator] || null != xx["@@iterator"]) return Array.from(xx)
      }(xx) || sx(xx) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function sx(xx, Ex) {
      if (xx) {
        if ("string" === typeof xx) return xE(xx, Ex);
        var Hx = Object.prototype.toString.call(xx).slice(8, -1);
        return "Object" === Hx && xx.constructor && (Hx = xx.constructor.name), "Map" === Hx || "Set" === Hx ? Array.from(xx) : "Arguments" === Hx || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Hx) ? xE(xx, Ex) : void 0
      }
    }

    function xE(xx, Ex) {
      (null == Ex || Ex > xx.length) && (Ex = xx.length);
      for (var Hx = 0, Kx = new Array(Ex); Hx < Ex; Hx++) Kx[Hx] = xx[Hx];
      return Kx
    }
    var EE = 1e-4,
      HE = function(xx, Ex) {
        return [0, 3 * xx, 3 * Ex - 6 * xx, 3 * xx - 3 * Ex + 1]
      },
      KE = function(xx, Ex) {
        return xx.map((function(xx, Hx) {
          return xx * Math.pow(Ex, Hx)
        })).reduce((function(xx, Ex) {
          return xx + Ex
        }))
      },
      rE = function(xx, Ex) {
        return function(Hx) {
          var Kx = HE(xx, Ex);
          return KE(Kx, Hx)
        }
      },
      vE = function() {
        for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
        var Kx = Ex[0],
          rx = Ex[1],
          vx = Ex[2],
          Bx = Ex[3];
        if (1 === Ex.length) switch (Ex[0]) {
          case "linear":
            Kx = 0, rx = 0, vx = 1, Bx = 1;
            break;
          case "ease":
            Kx = .25, rx = .1, vx = .25, Bx = 1;
            break;
          case "ease-in":
            Kx = .42, rx = 0, vx = 1, Bx = 1;
            break;
          case "ease-out":
            Kx = .42, rx = 0, vx = .58, Bx = 1;
            break;
          case "ease-in-out":
            Kx = 0, rx = 0, vx = .58, Bx = 1;
            break;
          default:
            var ox = Ex[0].split("(");
            if ("cubic-bezier" === ox[0] && 4 === ox[1].split(")")[0].split(",").length) {
              var fx = Nx(ox[1].split(")")[0].split(",").map((function(xx) {
                return parseFloat(xx)
              })), 4);
              Kx = fx[0], rx = fx[1], vx = fx[2], Bx = fx[3]
            }
        } [Kx, vx, rx, Bx].every((function(xx) {
          return "number" === typeof xx && xx >= 0 && xx <= 1
        }));
        var cx, Tx, px = rE(Kx, vx),
          hx = rE(rx, Bx),
          Px = (cx = Kx, Tx = vx, function(xx) {
            var Ex = HE(cx, Tx),
              Hx = [].concat(Cx(Ex.map((function(xx, Ex) {
                return xx * Ex
              })).slice(1)), [0]);
            return KE(Hx, xx)
          }),
          Zx = function(xx) {
            for (var Ex, Hx = xx > 1 ? 1 : xx, Kx = Hx, rx = 0; rx < 8; ++rx) {
              var vx = px(Kx) - Hx,
                Bx = Px(Kx);
              if (Math.abs(vx - Hx) < EE || Bx < EE) return hx(Kx);
              Kx = (Ex = Kx - vx / Bx) > 1 ? 1 : Ex < 0 ? 0 : Ex
            }
            return hx(Kx)
          };
        return Zx.isStepper = !1, Zx
      },
      BE = function() {
        for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
        var Kx = Ex[0];
        if ("string" === typeof Kx) switch (Kx) {
          case "ease":
          case "ease-in-out":
          case "ease-out":
          case "ease-in":
          case "linear":
            return vE(Kx);
          case "spring":
            return function() {
              var xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                Ex = xx.stiff,
                Hx = void 0 === Ex ? 100 : Ex,
                Kx = xx.damping,
                rx = void 0 === Kx ? 8 : Kx,
                vx = xx.dt,
                Bx = void 0 === vx ? 17 : vx,
                ox = function(xx, Ex, Kx) {
                  var vx = Kx + (-(xx - Ex) * Hx - Kx * rx) * Bx / 1e3,
                    ox = Kx * Bx / 1e3 + xx;
                  return Math.abs(ox - Ex) < EE && Math.abs(vx) < EE ? [Ex, 0] : [ox, vx]
                };
              return ox.isStepper = !0, ox.dt = Bx, ox
            }();
          default:
            if ("cubic-bezier" === Kx.split("(")[0]) return vE(Kx)
        }
        return "function" === typeof Kx ? Kx : null
      };

    function oE(xx) {
      return oE = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, oE(xx)
    }

    function fE(xx) {
      return function(xx) {
        if (Array.isArray(xx)) return ZE(xx)
      }(xx) || function(xx) {
        if ("undefined" !== typeof Symbol && null != xx[Symbol.iterator] || null != xx["@@iterator"]) return Array.from(xx)
      }(xx) || PE(xx) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function cE(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function TE(xx) {
      for (var Ex = 1; Ex < arguments.length; Ex++) {
        var Hx = null != arguments[Ex] ? arguments[Ex] : {};
        Ex % 2 ? cE(Object(Hx), !0).forEach((function(Ex) {
          pE(xx, Ex, Hx[Ex])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : cE(Object(Hx)).forEach((function(Ex) {
          Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
        }))
      }
      return xx
    }

    function pE(xx, Ex, Hx) {
      return (Ex = function(xx) {
        var Ex = function(xx, Ex) {
          if ("object" !== oE(xx) || null === xx) return xx;
          var Hx = xx[Symbol.toPrimitive];
          if (void 0 !== Hx) {
            var Kx = Hx.call(xx, Ex || "default");
            if ("object" !== oE(Kx)) return Kx;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Ex ? String : Number)(xx)
        }(xx, "string");
        return "symbol" === oE(Ex) ? Ex : String(Ex)
      }(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }

    function hE(xx, Ex) {
      return function(xx) {
        if (Array.isArray(xx)) return xx
      }(xx) || function(xx, Ex) {
        var Hx = null == xx ? null : "undefined" != typeof Symbol && xx[Symbol.iterator] || xx["@@iterator"];
        if (null != Hx) {
          var Kx, rx, vx, Bx, ox = [],
            fx = !0,
            cx = !1;
          try {
            if (vx = (Hx = Hx.call(xx)).next, 0 === Ex) {
              if (Object(Hx) !== Hx) return;
              fx = !1
            } else
              for (; !(fx = (Kx = vx.call(Hx)).done) && (ox.push(Kx.value), ox.length !== Ex); fx = !0);
          } catch (xx) {
            cx = !0, rx = xx
          } finally {
            try {
              if (!fx && null != Hx.return && (Bx = Hx.return(), Object(Bx) !== Bx)) return
            } finally {
              if (cx) throw rx
            }
          }
          return ox
        }
      }(xx, Ex) || PE(xx, Ex) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function PE(xx, Ex) {
      if (xx) {
        if ("string" === typeof xx) return ZE(xx, Ex);
        var Hx = Object.prototype.toString.call(xx).slice(8, -1);
        return "Object" === Hx && xx.constructor && (Hx = xx.constructor.name), "Map" === Hx || "Set" === Hx ? Array.from(xx) : "Arguments" === Hx || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Hx) ? ZE(xx, Ex) : void 0
      }
    }

    function ZE(xx, Ex) {
      (null == Ex || Ex > xx.length) && (Ex = xx.length);
      for (var Hx = 0, Kx = new Array(Ex); Hx < Ex; Hx++) Kx[Hx] = xx[Hx];
      return Kx
    }
    var jE = function(xx, Ex, Hx) {
        return xx + (Ex - xx) * Hx
      },
      YE = function(xx) {
        return xx.from !== xx.to
      },
      SE = function xx(Ex, Hx, Kx) {
        var rx = ix((function(xx, Hx) {
          if (YE(Hx)) {
            var Kx = hE(Ex(Hx.from, Hx.to, Hx.KY), 2),
              rx = Kx[0],
              vx = Kx[1];
            return TE(TE({}, Hx), {}, {
              from: rx,
              KY: vx
            })
          }
          return Hx
        }), Hx);
        return Kx < 1 ? ix((function(xx, Ex) {
          return YE(Ex) ? TE(TE({}, Ex), {}, {
            KY: jE(Ex.KY, rx[xx].KY, Kx),
            from: jE(Ex.from, rx[xx].from, Kx)
          }) : Ex
        }), Hx) : xx(Ex, rx, Kx - 1)
      };
    const dE = function(xx, Ex, Hx, Kx, rx) {
      var vx, Bx, ox, fx, cx = (vx = xx, Bx = Ex, [Object.keys(vx), Object.keys(Bx)].reduce((function(xx, Ex) {
          return xx.filter((function(xx) {
            return Ex.includes(xx)
          }))
        }))),
        Tx = cx.reduce((function(Hx, Kx) {
          return TE(TE({}, Hx), {}, pE({}, Kx, [xx[Kx], Ex[Kx]]))
        }), {}),
        px = cx.reduce((function(Hx, Kx) {
          return TE(TE({}, Hx), {}, pE({}, Kx, {
            from: xx[Kx],
            KY: 0,
            to: Ex[Kx]
          }))
        }), {}),
        hx = -1,
        Px = function() {
          return null
        };
      return Px = Hx.isStepper ? function(Kx) {
          ox || (ox = Kx);
          var vx = (Kx - ox) / Hx.dt;
          px = SE(Hx, px, vx), rx(TE(TE(TE({}, xx), Ex), ix((function(xx, Ex) {
            return Ex.from
          }), px))), ox = Kx, Object.values(px).filter(YE).length && (hx = requestAnimationFrame(Px))
        } : function(vx) {
          fx || (fx = vx);
          var Bx = (vx - fx) / Kx,
            ox = ix((function(xx, Ex) {
              return jE.apply(void 0, fE(Ex).concat([Hx(Bx)]))
            }), Tx);
          if (rx(TE(TE(TE({}, xx), Ex), ox)), Bx < 1) hx = requestAnimationFrame(Px);
          else {
            var cx = ix((function(xx, Ex) {
              return jE.apply(void 0, fE(Ex).concat([Hx(1)]))
            }), Tx);
            rx(TE(TE(TE({}, xx), Ex), cx))
          }
        },
        function() {
          return requestAnimationFrame(Px),
            function() {
              cancelAnimationFrame(hx)
            }
        }
    };

    function GE(xx) {
      return GE = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, GE(xx)
    }
    var uE = ["children", "Up", "duration", "attributeName", "easing", "isActive", "steps", "from", "to", "canBegin", "onAnimationEnd", "shouldReAnimate", "onAnimationReStart"];

    function aE(xx, Ex) {
      if (null == xx) return {};
      var Hx, Kx, rx = function(xx, Ex) {
        if (null == xx) return {};
        var Hx, Kx, rx = {},
          vx = Object.keys(xx);
        for (Kx = 0; Kx < vx.length; Kx++) Hx = vx[Kx], Ex.indexOf(Hx) >= 0 || (rx[Hx] = xx[Hx]);
        return rx
      }(xx, Ex);
      if (Object.getOwnPropertySymbols) {
        var vx = Object.getOwnPropertySymbols(xx);
        for (Kx = 0; Kx < vx.length; Kx++) Hx = vx[Kx], Ex.indexOf(Hx) >= 0 || Object.prototype.propertyIsEnumerable.call(xx, Hx) && (rx[Hx] = xx[Hx])
      }
      return rx
    }

    function RE(xx) {
      return function(xx) {
        if (Array.isArray(xx)) return tE(xx)
      }(xx) || function(xx) {
        if ("undefined" !== typeof Symbol && null != xx[Symbol.iterator] || null != xx["@@iterator"]) return Array.from(xx)
      }(xx) || function(xx, Ex) {
        if (!xx) return;
        if ("string" === typeof xx) return tE(xx, Ex);
        var Hx = Object.prototype.toString.call(xx).slice(8, -1);
        "Object" === Hx && xx.constructor && (Hx = xx.constructor.name);
        if ("Map" === Hx || "Set" === Hx) return Array.from(xx);
        if ("Arguments" === Hx || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Hx)) return tE(xx, Ex)
      }(xx) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function tE(xx, Ex) {
      (null == Ex || Ex > xx.length) && (Ex = xx.length);
      for (var Hx = 0, Kx = new Array(Ex); Hx < Ex; Hx++) Kx[Hx] = xx[Hx];
      return Kx
    }

    function AE(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function bE(xx) {
      for (var Ex = 1; Ex < arguments.length; Ex++) {
        var Hx = null != arguments[Ex] ? arguments[Ex] : {};
        Ex % 2 ? AE(Object(Hx), !0).forEach((function(Ex) {
          QE(xx, Ex, Hx[Ex])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : AE(Object(Hx)).forEach((function(Ex) {
          Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
        }))
      }
      return xx
    }

    function QE(xx, Ex, Hx) {
      return (Ex = wE(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }

    function nE(xx, Ex) {
      for (var Hx = 0; Hx < Ex.length; Hx++) {
        var Kx = Ex[Hx];
        Kx.enumerable = Kx.enumerable || !1, Kx.configurable = !0, "value" in Kx && (Kx.writable = !0), Object.defineProperty(xx, wE(Kx.key), Kx)
      }
    }

    function wE(xx) {
      var Ex = function(xx, Ex) {
        if ("object" !== GE(xx) || null === xx) return xx;
        var Hx = xx[Symbol.toPrimitive];
        if (void 0 !== Hx) {
          var Kx = Hx.call(xx, Ex || "default");
          if ("object" !== GE(Kx)) return Kx;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Ex ? String : Number)(xx)
      }(xx, "string");
      return "symbol" === GE(Ex) ? Ex : String(Ex)
    }

    function DE(xx, Ex) {
      return DE = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(xx, Ex) {
        return xx.__proto__ = Ex, xx
      }, DE(xx, Ex)
    }

    function FE(xx) {
      var Ex = function() {
        if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
        if (Reflect.construct.sham) return !1;
        if ("function" === typeof Proxy) return !0;
        try {
          return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
        } catch (xx) {
          return !1
        }
      }();
      return function() {
        var Hx, Kx = gE(xx);
        if (Ex) {
          var rx = gE(this).constructor;
          Hx = Reflect.construct(Kx, arguments, rx)
        } else Hx = Kx.apply(this, arguments);
        return XE(this, Hx)
      }
    }

    function XE(xx, Ex) {
      if (Ex && ("object" === GE(Ex) || "function" === typeof Ex)) return Ex;
      if (void 0 !== Ex) throw new TypeError("Derived constructors may only return object or undefined");
      return qE(xx)
    }

    function qE(xx) {
      if (void 0 === xx) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      return xx
    }

    function gE(xx) {
      return gE = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(xx) {
        return xx.__proto__ || Object.getPrototypeOf(xx)
      }, gE(xx)
    }
    var VE = function(xx) {
      ! function(xx, Ex) {
        if ("function" !== typeof Ex && null !== Ex) throw new TypeError("Super expression must either be null or a function");
        xx.prototype = Object.create(Ex && Ex.prototype, {
          constructor: {
            value: xx,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(xx, "prototype", {
          writable: !1
        }), Ex && DE(xx, Ex)
      }(Bx, xx);
      var Ex, Hx, rx, vx = FE(Bx);

      function Bx(xx, Ex) {
        var Hx;
        ! function(xx, Ex) {
          if (!(xx instanceof Ex)) throw new TypeError("Cannot call a class as a function")
        }(this, Bx);
        var Kx = (Hx = vx.call(this, xx, Ex)).props,
          rx = Kx.isActive,
          ox = Kx.attributeName,
          fx = Kx.from,
          cx = Kx.to,
          Tx = Kx.steps,
          px = Kx.children,
          hx = Kx.duration;
        if (Hx.handleStyleChange = Hx.handleStyleChange.bind(qE(Hx)), Hx.changeStyle = Hx.changeStyle.bind(qE(Hx)), !rx || hx <= 0) return Hx.state = {
          style: {}
        }, "function" === typeof px && (Hx.state = {
          style: cx
        }), XE(Hx);
        if (Tx && Tx.length) Hx.state = {
          style: Tx[0].style
        };
        else if (fx) {
          if ("function" === typeof px) return Hx.state = {
            style: fx
          }, XE(Hx);
          Hx.state = {
            style: ox ? QE({}, ox, fx) : fx
          }
        } else Hx.state = {
          style: {}
        };
        return Hx
      }
      return Ex = Bx, (Hx = [{
        key: "componentDidMount",
        value: function() {
          var xx = this.props,
            Ex = xx.isActive,
            Hx = xx.canBegin;
          this.mounted = !0, Ex && Hx && this.runAnimation(this.props)
        }
      }, {
        key: "componentDidUpdate",
        value: function(xx) {
          var Ex = this.props,
            Hx = Ex.isActive,
            Kx = Ex.canBegin,
            rx = Ex.attributeName,
            vx = Ex.shouldReAnimate,
            Bx = Ex.to,
            ox = Ex.from,
            fx = this.state.style;
          if (Kx)
            if (Hx) {
              if (!(Ix(xx.to, Bx) && xx.canBegin && xx.isActive)) {
                var cx = !xx.canBegin || !xx.isActive;
                this.manager && this.manager.stop(), this.stopJSAnimation && this.stopJSAnimation();
                var Tx = cx || vx ? ox : xx.to;
                if (this.state && fx) {
                  var px = {
                    style: rx ? QE({}, rx, Tx) : Tx
                  };
                  (rx && fx[rx] !== Tx || !rx && fx !== Tx) && this.setState(px)
                }
                this.runAnimation(bE(bE({}, this.props), {}, {
                  from: Tx,
                  Up: 0
                }))
              }
            } else {
              var hx = {
                style: rx ? QE({}, rx, Bx) : Bx
              };
              this.state && fx && (rx && fx[rx] !== Bx || !rx && fx !== Bx) && this.setState(hx)
            }
        }
      }, {
        key: "componentWillUnmount",
        value: function() {
          this.mounted = !1;
          var xx = this.props.onAnimationEnd;
          this.unSubscribe && this.unSubscribe(), this.manager && (this.manager.stop(), this.manager = null), this.stopJSAnimation && this.stopJSAnimation(), xx && xx()
        }
      }, {
        key: "handleStyleChange",
        value: function(xx) {
          this.changeStyle(xx)
        }
      }, {
        key: "changeStyle",
        value: function(xx) {
          this.mounted && this.setState({
            style: xx
          })
        }
      }, {
        key: "runJSAnimation",
        value: function(xx) {
          var Ex = this,
            Hx = xx.from,
            Kx = xx.to,
            rx = xx.duration,
            vx = xx.easing,
            Bx = xx.Up,
            ox = xx.onAnimationEnd,
            fx = xx.onAnimationStart,
            cx = dE(Hx, Kx, BE(vx), rx, this.changeStyle);
          this.manager.start([fx, Bx, function() {
            Ex.stopJSAnimation = cx()
          }, rx, ox])
        }
      }, {
        key: "runStepAnimation",
        value: function(xx) {
          var Ex = this,
            Hx = xx.steps,
            Kx = xx.Up,
            rx = xx.onAnimationStart,
            vx = Hx[0],
            Bx = vx.style,
            ox = vx.duration,
            fx = void 0 === ox ? 0 : ox;
          return this.manager.start([rx].concat(RE(Hx.reduce((function(xx, Kx, rx) {
            if (0 === rx) return xx;
            var vx = Kx.duration,
              Bx = Kx.easing,
              ox = void 0 === Bx ? "ease" : Bx,
              fx = Kx.style,
              cx = Kx.properties,
              Tx = Kx.onAnimationEnd,
              px = rx > 0 ? Hx[rx - 1] : Kx,
              hx = cx || Object.keys(fx);
            if ("function" === typeof ox || "spring" === ox) return [].concat(RE(xx), [Ex.runJSAnimation.bind(Ex, {
              from: px.style,
              to: fx,
              duration: vx,
              easing: ox
            }), vx]);
            var Px = zx(hx, vx, ox),
              Zx = bE(bE(bE({}, px.style), fx), {}, {
                transition: Px
              });
            return [].concat(RE(xx), [Zx, vx, Tx]).filter(Wx)
          }), [Bx, Math.max(fx, Kx)])), [xx.onAnimationEnd]))
        }
      }, {
        key: "runAnimation",
        value: function(xx) {
          this.manager || (this.manager = Jx());
          var Ex = xx.Up,
            Hx = xx.duration,
            Kx = xx.attributeName,
            rx = xx.to,
            vx = xx.easing,
            Bx = xx.onAnimationStart,
            ox = xx.onAnimationEnd,
            fx = xx.steps,
            cx = xx.children,
            Tx = this.manager;
          if (this.unSubscribe = Tx.subscribe(this.handleStyleChange), "function" !== typeof vx && "function" !== typeof cx && "spring" !== vx)
            if (fx.length > 1) this.runStepAnimation(xx);
            else {
              var px = Kx ? QE({}, Kx, rx) : rx,
                hx = zx(Object.keys(px), Hx, vx);
              Tx.start([Bx, Ex, bE(bE({}, px), {}, {
                transition: hx
              }), Hx, ox])
            }
          else this.runJSAnimation(xx)
        }
      }, {
        key: "render",
        value: function() {
          var xx = this.props,
            Ex = xx.children,
            Hx = (xx.Up, xx.duration),
            rx = (xx.attributeName, xx.easing, xx.isActive),
            vx = (xx.steps, xx.from, xx.to, xx.canBegin, xx.onAnimationEnd, xx.shouldReAnimate, xx.onAnimationReStart, aE(xx, uE)),
            Bx = Kx.Children.count(Ex),
            ox = this.state.style;
          if ("function" === typeof Ex) return Ex(ox);
          if (!rx || 0 === Bx || Hx <= 0) return Ex;
          var fx = function(xx) {
            var Ex = xx.props,
              Hx = Ex.style,
              rx = void 0 === Hx ? {} : Hx,
              Bx = Ex.className;
            return (0, Kx.cloneElement)(xx, bE(bE({}, vx), {}, {
              style: bE(bE({}, rx), ox),
              className: Bx
            }))
          };
          return 1 === Bx ? fx(Kx.Children.only(Ex)) : Kx.createElement("div", null, Kx.Children.map(Ex, (function(xx) {
            return fx(xx)
          })))
        }
      }]) && nE(Ex.prototype, Hx), rx && nE(Ex, rx), Object.defineProperty(Ex, "prototype", {
        writable: !1
      }), Bx
    }(Kx.PureComponent);
    VE.displayName = "Animate", VE.defaultProps = {
      Up: 0,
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
    }, VE.propTypes = {
      from: vx().oneOfType([vx().object, vx().string]),
      to: vx().oneOfType([vx().object, vx().string]),
      attributeName: vx().string,
      duration: vx().number,
      Up: vx().number,
      easing: vx().oneOfType([vx().string, vx().func]),
      steps: vx().arrayOf(vx().shape({
        duration: vx().number.isRequired,
        style: vx().object.isRequired,
        easing: vx().oneOfType([vx().oneOf(["ease", "ease-in", "ease-out", "ease-in-out", "linear"]), vx().func]),
        properties: vx().arrayOf("string"),
        onAnimationEnd: vx().func
      })),
      children: vx().oneOfType([vx().node, vx().func]),
      isActive: vx().bool,
      canBegin: vx().bool,
      onAnimationEnd: vx().func,
      shouldReAnimate: vx().bool,
      onAnimationStart: vx().func,
      onAnimationReStart: vx().func
    };
    const IE = VE
  },
  8734: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => kx
    });
    var Kx, rx = Hx(76),
      vx = Hx(7440),
      Bx = Hx(8484),
      ox = Hx(7632),
      fx = Hx.n(ox),
      cx = Hx(8522),
      Tx = Hx.n(cx),
      px = Hx(7779),
      hx = Hx.n(px),
      Px = Hx(7540),
      Zx = Hx.n(Px),
      jx = Hx(8555),
      Yx = Hx.n(jx),
      Sx = Hx(8726),
      dx = Hx(8468),
      Gx = Hx(8334),
      ux = Hx(8634),
      ax = Hx(8340),
      Rx = Hx(7519),
      tx = Hx(8499),
      Ax = Hx(7791),
      bx = ["layout", "type", "stroke", "connectNulls", "isRange", "ref"],
      Qx = ["key"];

    function nx(xx) {
      return nx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, nx(xx)
    }

    function wx(xx, Ex) {
      if (null == xx) return {};
      var Hx, Kx, rx = function(xx, Ex) {
        if (null == xx) return {};
        var Hx = {};
        for (var Kx in xx)
          if (Object.prototype.hasOwnProperty.call(xx, Kx)) {
            if (Ex.indexOf(Kx) >= 0) continue;
            Hx[Kx] = xx[Kx]
          } return Hx
      }(xx, Ex);
      if (Object.getOwnPropertySymbols) {
        var vx = Object.getOwnPropertySymbols(xx);
        for (Kx = 0; Kx < vx.length; Kx++) Hx = vx[Kx], Ex.indexOf(Hx) >= 0 || Object.prototype.propertyIsEnumerable.call(xx, Hx) && (rx[Hx] = xx[Hx])
      }
      return rx
    }

    function Dx() {
      return Dx = Object.assign ? Object.assign.bind() : function(xx) {
        for (var Ex = 1; Ex < arguments.length; Ex++) {
          var Hx = arguments[Ex];
          for (var Kx in Hx) Object.prototype.hasOwnProperty.call(Hx, Kx) && (xx[Kx] = Hx[Kx])
        }
        return xx
      }, Dx.apply(this, arguments)
    }

    function Fx(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function Xx(xx) {
      for (var Ex = 1; Ex < arguments.length; Ex++) {
        var Hx = null != arguments[Ex] ? arguments[Ex] : {};
        Ex % 2 ? Fx(Object(Hx), !0).forEach((function(Ex) {
          yx(xx, Ex, Hx[Ex])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : Fx(Object(Hx)).forEach((function(Ex) {
          Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
        }))
      }
      return xx
    }

    function qx(xx, Ex) {
      for (var Hx = 0; Hx < Ex.length; Hx++) {
        var Kx = Ex[Hx];
        Kx.enumerable = Kx.enumerable || !1, Kx.configurable = !0, "value" in Kx && (Kx.writable = !0), Object.defineProperty(xx, Ux(Kx.key), Kx)
      }
    }

    function gx(xx, Ex, Hx) {
      return Ex = Ix(Ex),
        function(xx, Ex) {
          if (Ex && ("object" === nx(Ex) || "function" === typeof Ex)) return Ex;
          if (void 0 !== Ex) throw new TypeError("Derived constructors may only return object or undefined");
          return function(xx) {
            if (void 0 === xx) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return xx
          }(xx)
        }(xx, Vx() ? Reflect.construct(Ex, Hx || [], Ix(xx).constructor) : Ex.apply(xx, Hx))
    }

    function Vx() {
      try {
        var xx = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (xx) {}
      return (Vx = function() {
        return !!xx
      })()
    }

    function Ix(xx) {
      return Ix = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(xx) {
        return xx.__proto__ || Object.getPrototypeOf(xx)
      }, Ix(xx)
    }

    function lx(xx, Ex) {
      return lx = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(xx, Ex) {
        return xx.__proto__ = Ex, xx
      }, lx(xx, Ex)
    }

    function yx(xx, Ex, Hx) {
      return (Ex = Ux(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }

    function Ux(xx) {
      var Ex = function(xx, Ex) {
        if ("object" != nx(xx) || !xx) return xx;
        var Hx = xx[Symbol.toPrimitive];
        if (void 0 !== Hx) {
          var Kx = Hx.call(xx, Ex || "default");
          if ("object" != nx(Kx)) return Kx;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Ex ? String : Number)(xx)
      }(xx, "string");
      return "symbol" == nx(Ex) ? Ex : Ex + ""
    }
    var kx = function(xx) {
      function Ex() {
        var xx;
        ! function(xx, Ex) {
          if (!(xx instanceof Ex)) throw new TypeError("Cannot call a class as a function")
        }(this, Ex);
        for (var Hx = arguments.length, Kx = new Array(Hx), rx = 0; rx < Hx; rx++) Kx[rx] = arguments[rx];
        return yx(xx = gx(this, Ex, [].concat(Kx)), "state", {
          isAnimationFinished: !0
        }), yx(xx, "id", (0, Rx.K)("recharts-area-")), yx(xx, "handleAnimationEnd", (function() {
          var Ex = xx.props.onAnimationEnd;
          xx.setState({
            isAnimationFinished: !0
          }), fx()(Ex) && Ex()
        })), yx(xx, "handleAnimationStart", (function() {
          var Ex = xx.props.onAnimationStart;
          xx.setState({
            isAnimationFinished: !1
          }), fx()(Ex) && Ex()
        })), xx
      }
      return function(xx, Ex) {
        if ("function" !== typeof Ex && null !== Ex) throw new TypeError("Super expression must either be null or a function");
        xx.prototype = Object.create(Ex && Ex.prototype, {
          constructor: {
            value: xx,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(xx, "prototype", {
          writable: !1
        }), Ex && lx(xx, Ex)
      }(Ex, xx), Hx = Ex, Kx = [{
        key: "renderDots",
        value: function(xx, Hx, Kx) {
          var vx = this.props.isAnimationActive,
            Bx = this.state.isAnimationFinished;
          if (vx && !Bx) return null;
          var ox = this.props,
            fx = ox.dot,
            cx = ox.points,
            Tx = ox.dataKey,
            px = (0, Ax.e)(this.props, !1),
            hx = (0, Ax.e)(fx, !0),
            Px = cx.map((function(xx, Hx) {
              var Kx = Xx(Xx(Xx({
                key: "dot-".concat(Hx),
                r: 3
              }, px), hx), {}, {
                index: Hx,
                cx: xx.x,
                cy: xx.y,
                dataKey: Tx,
                value: xx.value,
                payload: xx.payload,
                points: cx
              });
              return Ex.renderDotItem(fx, Kx)
            })),
            Zx = {
              clipPath: xx ? "url(#clipPath-".concat(Hx ? "" : "dots-").concat(Kx, ")") : null
            };
          return rx.createElement(Gx.c, Dx({
            className: "recharts-area-dots"
          }, Zx), Px)
        }
      }, {
        key: "renderHorizontalRect",
        value: function(xx) {
          var Ex = this.props,
            Hx = Ex.baseLine,
            Kx = Ex.points,
            vx = Ex.strokeWidth,
            Bx = Kx[0].x,
            ox = Kx[Kx.length - 1].x,
            fx = xx * Math.abs(Bx - ox),
            cx = Tx()(Kx.map((function(xx) {
              return xx.y || 0
            })));
          return (0, Rx.B)(Hx) && "number" === typeof Hx ? cx = Math.max(Hx, cx) : Hx && Array.isArray(Hx) && Hx.length && (cx = Math.max(Tx()(Hx.map((function(xx) {
            return xx.y || 0
          }))), cx)), (0, Rx.B)(cx) ? rx.createElement("rect", {
            x: Bx < ox ? Bx : Bx - fx,
            y: 0,
            width: fx,
            height: Math.floor(cx + (vx ? parseInt("".concat(vx), 10) : 1))
          }) : null
        }
      }, {
        key: "renderVerticalRect",
        value: function(xx) {
          var Ex = this.props,
            Hx = Ex.baseLine,
            Kx = Ex.points,
            vx = Ex.strokeWidth,
            Bx = Kx[0].y,
            ox = Kx[Kx.length - 1].y,
            fx = xx * Math.abs(Bx - ox),
            cx = Tx()(Kx.map((function(xx) {
              return xx.x || 0
            })));
          return (0, Rx.B)(Hx) && "number" === typeof Hx ? cx = Math.max(Hx, cx) : Hx && Array.isArray(Hx) && Hx.length && (cx = Math.max(Tx()(Hx.map((function(xx) {
            return xx.x || 0
          }))), cx)), (0, Rx.B)(cx) ? rx.createElement("rect", {
            x: 0,
            y: Bx < ox ? Bx : Bx - fx,
            width: cx + (vx ? parseInt("".concat(vx), 10) : 1),
            height: Math.floor(fx)
          }) : null
        }
      }, {
        key: "renderClipRect",
        value: function(xx) {
          return "vertical" === this.props.layout ? this.renderVerticalRect(xx) : this.renderHorizontalRect(xx)
        }
      }, {
        key: "renderAreaStatically",
        value: function(xx, Ex, Hx, Kx) {
          var vx = this.props,
            Bx = vx.layout,
            ox = vx.type,
            fx = vx.stroke,
            cx = vx.connectNulls,
            Tx = vx.isRange,
            px = (vx.ref, wx(vx, bx));
          return rx.createElement(Gx.c, {
            clipPath: Hx ? "url(#clipPath-".concat(Kx, ")") : null
          }, rx.createElement(Sx.c, Dx({}, (0, Ax.e)(px, !0), {
            points: xx,
            connectNulls: cx,
            type: ox,
            baseLine: Ex,
            layout: Bx,
            stroke: "none",
            className: "recharts-area-area"
          })), "none" !== fx && rx.createElement(Sx.c, Dx({}, (0, Ax.e)(this.props, !1), {
            className: "recharts-area-curve",
            layout: Bx,
            type: ox,
            connectNulls: cx,
            fill: "none",
            points: xx
          })), "none" !== fx && Tx && rx.createElement(Sx.c, Dx({}, (0, Ax.e)(this.props, !1), {
            className: "recharts-area-curve",
            layout: Bx,
            type: ox,
            connectNulls: cx,
            fill: "none",
            points: Ex
          })))
        }
      }, {
        key: "renderAreaWithAnimation",
        value: function(xx, Ex) {
          var Hx = this,
            Kx = this.props,
            vx = Kx.points,
            ox = Kx.baseLine,
            fx = Kx.isAnimationActive,
            cx = Kx.animationBegin,
            Tx = Kx.animationDuration,
            px = Kx.animationEasing,
            Px = Kx.animationId,
            jx = this.state,
            Yx = jx.prevPoints,
            Sx = jx.prevBaseLine;
          return rx.createElement(Bx.d, {
            Up: cx,
            duration: Tx,
            isActive: fx,
            easing: px,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "area-".concat(Px),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(Kx) {
            var Bx = Kx.t;
            if (Yx) {
              var fx, cx = Yx.length / vx.length,
                Tx = vx.map((function(xx, Ex) {
                  var Hx = Math.floor(Ex * cx);
                  if (Yx[Hx]) {
                    var Kx = Yx[Hx],
                      rx = (0, Rx.s)(Kx.x, xx.x),
                      vx = (0, Rx.s)(Kx.y, xx.y);
                    return Xx(Xx({}, xx), {}, {
                      x: rx(Bx),
                      y: vx(Bx)
                    })
                  }
                  return xx
                }));
              return fx = (0, Rx.B)(ox) && "number" === typeof ox ? (0, Rx.s)(Sx, ox)(Bx) : hx()(ox) || Zx()(ox) ? (0, Rx.s)(Sx, 0)(Bx) : ox.map((function(xx, Ex) {
                var Hx = Math.floor(Ex * cx);
                if (Sx[Hx]) {
                  var Kx = Sx[Hx],
                    rx = (0, Rx.s)(Kx.x, xx.x),
                    vx = (0, Rx.s)(Kx.y, xx.y);
                  return Xx(Xx({}, xx), {}, {
                    x: rx(Bx),
                    y: vx(Bx)
                  })
                }
                return xx
              })), Hx.renderAreaStatically(Tx, fx, xx, Ex)
            }
            return rx.createElement(Gx.c, null, rx.createElement("defs", null, rx.createElement("clipPath", {
              id: "animationClipPath-".concat(Ex)
            }, Hx.renderClipRect(Bx))), rx.createElement(Gx.c, {
              clipPath: "url(#animationClipPath-".concat(Ex, ")")
            }, Hx.renderAreaStatically(vx, ox, xx, Ex)))
          }))
        }
      }, {
        key: "renderArea",
        value: function(xx, Ex) {
          var Hx = this.props,
            Kx = Hx.points,
            rx = Hx.baseLine,
            vx = Hx.isAnimationActive,
            Bx = this.state,
            ox = Bx.prevPoints,
            fx = Bx.prevBaseLine,
            cx = Bx.totalLength;
          return vx && Kx && Kx.length && (!ox && cx > 0 || !Yx()(ox, Kx) || !Yx()(fx, rx)) ? this.renderAreaWithAnimation(xx, Ex) : this.renderAreaStatically(Kx, rx, xx, Ex)
        }
      }, {
        key: "render",
        value: function() {
          var xx, Ex = this.props,
            Hx = Ex.hide,
            Kx = Ex.dot,
            Bx = Ex.points,
            ox = Ex.className,
            fx = Ex.top,
            cx = Ex.left,
            Tx = Ex.xAxis,
            px = Ex.yAxis,
            Px = Ex.width,
            Zx = Ex.height,
            jx = Ex.isAnimationActive,
            Yx = Ex.id;
          if (Hx || !Bx || !Bx.length) return null;
          var Sx = this.state.isAnimationFinished,
            dx = 1 === Bx.length,
            ax = (0, vx.e)("recharts-area", ox),
            Rx = Tx && Tx.allowDataOverflow,
            tx = px && px.allowDataOverflow,
            bx = Rx || tx,
            Qx = hx()(Yx) ? this.id : Yx,
            nx = null !== (xx = (0, Ax.e)(Kx, !1)) && void 0 !== xx ? xx : {
              r: 3,
              strokeWidth: 2
            },
            wx = nx.r,
            Dx = void 0 === wx ? 3 : wx,
            Fx = nx.strokeWidth,
            Xx = void 0 === Fx ? 2 : Fx,
            qx = ((0, Ax.r)(Kx) ? Kx : {}).clipDot,
            gx = void 0 === qx || qx,
            Vx = 2 * Dx + Xx;
          return rx.createElement(Gx.c, {
            className: ax
          }, Rx || tx ? rx.createElement("defs", null, rx.createElement("clipPath", {
            id: "clipPath-".concat(Qx)
          }, rx.createElement("rect", {
            x: Rx ? cx : cx - Px / 2,
            y: tx ? fx : fx - Zx / 2,
            width: Rx ? Px : 2 * Px,
            height: tx ? Zx : 2 * Zx
          })), !gx && rx.createElement("clipPath", {
            id: "clipPath-dots-".concat(Qx)
          }, rx.createElement("rect", {
            x: cx - Vx / 2,
            y: fx - Vx / 2,
            width: Px + Vx,
            height: Zx + Vx
          }))) : null, dx ? null : this.renderArea(bx, Qx), (Kx || dx) && this.renderDots(bx, gx, Qx), (!jx || Sx) && ux.c.renderCallByParent(this.props, Bx))
        }
      }], ox = [{
        key: "getDerivedStateFromProps",
        value: function(xx, Ex) {
          return xx.animationId !== Ex.prevAnimationId ? {
            prevAnimationId: xx.animationId,
            curPoints: xx.points,
            curBaseLine: xx.baseLine,
            prevPoints: Ex.curPoints,
            prevBaseLine: Ex.curBaseLine
          } : xx.points !== Ex.curPoints || xx.baseLine !== Ex.curBaseLine ? {
            curPoints: xx.points,
            curBaseLine: xx.baseLine
          } : null
        }
      }], Kx && qx(Hx.prototype, Kx), ox && qx(Hx, ox), Object.defineProperty(Hx, "prototype", {
        writable: !1
      }), Hx;
      var Hx, Kx, ox
    }(rx.PureComponent);
    Kx = kx, yx(kx, "displayName", "Area"), yx(kx, "defaultProps", {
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
      isAnimationActive: !ax.e.isSsr,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease"
    }), yx(kx, "getBaseValue", (function(xx, Ex, Hx, Kx) {
      var rx = xx.layout,
        vx = xx.baseValue,
        Bx = Ex.props.baseValue,
        ox = null !== Bx && void 0 !== Bx ? Bx : vx;
      if ((0, Rx.B)(ox) && "number" === typeof ox) return ox;
      var fx = "horizontal" === rx ? Kx : Hx,
        cx = fx.scale.domain();
      if ("number" === fx.type) {
        var Tx = Math.max(cx[0], cx[1]),
          px = Math.min(cx[0], cx[1]);
        return "dataMin" === ox ? px : "dataMax" === ox || Tx < 0 ? Tx : Math.max(Math.min(cx[0], cx[1]), 0)
      }
      return "dataMin" === ox ? cx[0] : "dataMax" === ox ? cx[1] : cx[0]
    })), yx(kx, "getComposedData", (function(xx) {
      var Ex, Hx = xx.props,
        rx = xx.item,
        vx = xx.xAxis,
        Bx = xx.yAxis,
        ox = xx.xAxisTicks,
        fx = xx.yAxisTicks,
        cx = xx.bandSize,
        Tx = xx.dataKey,
        px = xx.stackedData,
        hx = xx.dataStartIndex,
        Px = xx.displayedData,
        Zx = xx.offset,
        jx = Hx.layout,
        Yx = px && px.length,
        Sx = Kx.getBaseValue(Hx, rx, vx, Bx),
        dx = "horizontal" === jx,
        Gx = !1,
        ux = Px.map((function(xx, Ex) {
          var Hx;
          Yx ? Hx = px[hx + Ex] : (Hx = (0, tx.bb)(xx, Tx), Array.isArray(Hx) ? Gx = !0 : Hx = [Sx, Hx]);
          var Kx = null == Hx[1] || Yx && null == (0, tx.bb)(xx, Tx);
          return dx ? {
            x: (0, tx.A)({
              axis: vx,
              ticks: ox,
              bandSize: cx,
              entry: xx,
              index: Ex
            }),
            y: Kx ? null : Bx.scale(Hx[1]),
            value: Hx,
            payload: xx
          } : {
            x: Kx ? null : vx.scale(Hx[1]),
            y: (0, tx.A)({
              axis: Bx,
              ticks: fx,
              bandSize: cx,
              entry: xx,
              index: Ex
            }),
            value: Hx,
            payload: xx
          }
        }));
      return Ex = Yx || Gx ? ux.map((function(xx) {
        var Ex = Array.isArray(xx.value) ? xx.value[0] : null;
        return dx ? {
          x: xx.x,
          y: null != Ex && null != xx.y ? Bx.scale(Ex) : null
        } : {
          x: null != Ex ? vx.scale(Ex) : null,
          y: xx.y
        }
      })) : dx ? Bx.scale(Sx) : vx.scale(Sx), Xx({
        points: ux,
        baseLine: Ex,
        layout: jx,
        isRange: Gx
      }, Zx)
    })), yx(kx, "renderDotItem", (function(xx, Ex) {
      var Hx;
      if (rx.isValidElement(xx)) Hx = rx.cloneElement(xx, Ex);
      else if (fx()(xx)) Hx = xx(Ex);
      else {
        var Kx = (0, vx.e)("recharts-area-dot", "boolean" !== typeof xx ? xx.className : ""),
          Bx = Ex.key,
          ox = wx(Ex, Qx);
        Hx = rx.createElement(dx.c, Dx({}, ox, {
          key: Bx,
          className: Kx
        }))
      }
      return Hx
    }))
  },
  8623: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Lx
    });
    var Kx = Hx(76),
      rx = Hx(7440),
      vx = Hx(8484),
      Bx = Hx(8555),
      ox = Hx.n(Bx),
      fx = Hx(7779),
      cx = Hx.n(fx),
      Tx = Hx(8334),
      px = Hx(8569),
      hx = Hx(8628),
      Px = Hx(8634),
      Zx = Hx(7519),
      jx = Hx(7791),
      Yx = Hx(8340),
      Sx = Hx(8499),
      dx = Hx(7818),
      Gx = Hx(8322),
      ux = Hx(8646),
      ax = ["x", "y"];

    function Rx(xx) {
      return Rx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, Rx(xx)
    }

    function tx() {
      return tx = Object.assign ? Object.assign.bind() : function(xx) {
        for (var Ex = 1; Ex < arguments.length; Ex++) {
          var Hx = arguments[Ex];
          for (var Kx in Hx) Object.prototype.hasOwnProperty.call(Hx, Kx) && (xx[Kx] = Hx[Kx])
        }
        return xx
      }, tx.apply(this, arguments)
    }

    function Ax(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function bx(xx) {
      for (var Ex = 1; Ex < arguments.length; Ex++) {
        var Hx = null != arguments[Ex] ? arguments[Ex] : {};
        Ex % 2 ? Ax(Object(Hx), !0).forEach((function(Ex) {
          Qx(xx, Ex, Hx[Ex])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : Ax(Object(Hx)).forEach((function(Ex) {
          Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
        }))
      }
      return xx
    }

    function Qx(xx, Ex, Hx) {
      return (Ex = function(xx) {
        var Ex = function(xx, Ex) {
          if ("object" != Rx(xx) || !xx) return xx;
          var Hx = xx[Symbol.toPrimitive];
          if (void 0 !== Hx) {
            var Kx = Hx.call(xx, Ex || "default");
            if ("object" != Rx(Kx)) return Kx;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Ex ? String : Number)(xx)
        }(xx, "string");
        return "symbol" == Rx(Ex) ? Ex : Ex + ""
      }(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }

    function nx(xx, Ex) {
      if (null == xx) return {};
      var Hx, Kx, rx = function(xx, Ex) {
        if (null == xx) return {};
        var Hx = {};
        for (var Kx in xx)
          if (Object.prototype.hasOwnProperty.call(xx, Kx)) {
            if (Ex.indexOf(Kx) >= 0) continue;
            Hx[Kx] = xx[Kx]
          } return Hx
      }(xx, Ex);
      if (Object.getOwnPropertySymbols) {
        var vx = Object.getOwnPropertySymbols(xx);
        for (Kx = 0; Kx < vx.length; Kx++) Hx = vx[Kx], Ex.indexOf(Hx) >= 0 || Object.prototype.propertyIsEnumerable.call(xx, Hx) && (rx[Hx] = xx[Hx])
      }
      return rx
    }

    function wx(xx, Ex) {
      var Hx = xx.x,
        Kx = xx.y,
        rx = nx(xx, ax),
        vx = "".concat(Hx),
        Bx = parseInt(vx, 10),
        ox = "".concat(Kx),
        fx = parseInt(ox, 10),
        cx = "".concat(Ex.height || rx.height),
        Tx = parseInt(cx, 10),
        px = "".concat(Ex.width || rx.width),
        hx = parseInt(px, 10);
      return bx(bx(bx(bx(bx({}, Ex), rx), Bx ? {
        x: Bx
      } : {}), fx ? {
        y: fx
      } : {}), {}, {
        height: Tx,
        width: hx,
        name: Ex.name,
        radius: Ex.radius
      })
    }

    function Dx(xx) {
      return Kx.createElement(ux.b, tx({
        shapeType: "rectangle",
        propTransformer: wx,
        activeClassName: "recharts-active-bar"
      }, xx))
    }
    var Fx, Xx = ["value", "background"];

    function qx(xx) {
      return qx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, qx(xx)
    }

    function gx(xx, Ex) {
      if (null == xx) return {};
      var Hx, Kx, rx = function(xx, Ex) {
        if (null == xx) return {};
        var Hx = {};
        for (var Kx in xx)
          if (Object.prototype.hasOwnProperty.call(xx, Kx)) {
            if (Ex.indexOf(Kx) >= 0) continue;
            Hx[Kx] = xx[Kx]
          } return Hx
      }(xx, Ex);
      if (Object.getOwnPropertySymbols) {
        var vx = Object.getOwnPropertySymbols(xx);
        for (Kx = 0; Kx < vx.length; Kx++) Hx = vx[Kx], Ex.indexOf(Hx) >= 0 || Object.prototype.propertyIsEnumerable.call(xx, Hx) && (rx[Hx] = xx[Hx])
      }
      return rx
    }

    function Vx() {
      return Vx = Object.assign ? Object.assign.bind() : function(xx) {
        for (var Ex = 1; Ex < arguments.length; Ex++) {
          var Hx = arguments[Ex];
          for (var Kx in Hx) Object.prototype.hasOwnProperty.call(Hx, Kx) && (xx[Kx] = Hx[Kx])
        }
        return xx
      }, Vx.apply(this, arguments)
    }

    function Ix(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function lx(xx) {
      for (var Ex = 1; Ex < arguments.length; Ex++) {
        var Hx = null != arguments[Ex] ? arguments[Ex] : {};
        Ex % 2 ? Ix(Object(Hx), !0).forEach((function(Ex) {
          ex(xx, Ex, Hx[Ex])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : Ix(Object(Hx)).forEach((function(Ex) {
          Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
        }))
      }
      return xx
    }

    function yx(xx, Ex) {
      for (var Hx = 0; Hx < Ex.length; Hx++) {
        var Kx = Ex[Hx];
        Kx.enumerable = Kx.enumerable || !1, Kx.configurable = !0, "value" in Kx && (Kx.writable = !0), Object.defineProperty(xx, mx(Kx.key), Kx)
      }
    }

    function Ux(xx, Ex, Hx) {
      return Ex = Mx(Ex),
        function(xx, Ex) {
          if (Ex && ("object" === qx(Ex) || "function" === typeof Ex)) return Ex;
          if (void 0 !== Ex) throw new TypeError("Derived constructors may only return object or undefined");
          return function(xx) {
            if (void 0 === xx) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return xx
          }(xx)
        }(xx, kx() ? Reflect.construct(Ex, Hx || [], Mx(xx).constructor) : Ex.apply(xx, Hx))
    }

    function kx() {
      try {
        var xx = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (xx) {}
      return (kx = function() {
        return !!xx
      })()
    }

    function Mx(xx) {
      return Mx = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(xx) {
        return xx.__proto__ || Object.getPrototypeOf(xx)
      }, Mx(xx)
    }

    function Jx(xx, Ex) {
      return Jx = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(xx, Ex) {
        return xx.__proto__ = Ex, xx
      }, Jx(xx, Ex)
    }

    function ex(xx, Ex, Hx) {
      return (Ex = mx(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }

    function mx(xx) {
      var Ex = function(xx, Ex) {
        if ("object" != qx(xx) || !xx) return xx;
        var Hx = xx[Symbol.toPrimitive];
        if (void 0 !== Hx) {
          var Kx = Hx.call(xx, Ex || "default");
          if ("object" != qx(Kx)) return Kx;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Ex ? String : Number)(xx)
      }(xx, "string");
      return "symbol" == qx(Ex) ? Ex : Ex + ""
    }
    var Lx = function(xx) {
      function Ex() {
        var xx;
        ! function(xx, Ex) {
          if (!(xx instanceof Ex)) throw new TypeError("Cannot call a class as a function")
        }(this, Ex);
        for (var Hx = arguments.length, Kx = new Array(Hx), rx = 0; rx < Hx; rx++) Kx[rx] = arguments[rx];
        return ex(xx = Ux(this, Ex, [].concat(Kx)), "state", {
          isAnimationFinished: !1
        }), ex(xx, "id", (0, Zx.K)("recharts-bar-")), ex(xx, "handleAnimationEnd", (function() {
          var Ex = xx.props.onAnimationEnd;
          xx.setState({
            isAnimationFinished: !0
          }), Ex && Ex()
        })), ex(xx, "handleAnimationStart", (function() {
          var Ex = xx.props.onAnimationStart;
          xx.setState({
            isAnimationFinished: !1
          }), Ex && Ex()
        })), xx
      }
      return function(xx, Ex) {
        if ("function" !== typeof Ex && null !== Ex) throw new TypeError("Super expression must either be null or a function");
        xx.prototype = Object.create(Ex && Ex.prototype, {
          constructor: {
            value: xx,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(xx, "prototype", {
          writable: !1
        }), Ex && Jx(xx, Ex)
      }(Ex, xx), Hx = Ex, Bx = [{
        key: "renderRectanglesStatically",
        value: function(xx) {
          var Ex = this,
            Hx = this.props,
            rx = Hx.shape,
            vx = Hx.dataKey,
            Bx = Hx.activeIndex,
            ox = Hx.activeBar,
            fx = (0, jx.e)(this.props, !1);
          return xx && xx.map((function(xx, Hx) {
            var cx = Hx === Bx,
              px = cx ? ox : rx,
              hx = lx(lx(lx({}, fx), xx), {}, {
                isActive: cx,
                option: px,
                index: Hx,
                dataKey: vx,
                onAnimationStart: Ex.handleAnimationStart,
                onAnimationEnd: Ex.handleAnimationEnd
              });
            return Kx.createElement(Tx.c, Vx({
              className: "recharts-bar-rectangle"
            }, (0, dx.k)(Ex.props, xx, Hx), {
              key: "rectangle-".concat(null === xx || void 0 === xx ? void 0 : xx.x, "-").concat(null === xx || void 0 === xx ? void 0 : xx.y, "-").concat(null === xx || void 0 === xx ? void 0 : xx.value, "-").concat(Hx)
            }), Kx.createElement(Dx, hx))
          }))
        }
      }, {
        key: "renderRectanglesWithAnimation",
        value: function() {
          var xx = this,
            Ex = this.props,
            Hx = Ex.data,
            rx = Ex.layout,
            Bx = Ex.isAnimationActive,
            ox = Ex.animationBegin,
            fx = Ex.animationDuration,
            cx = Ex.animationEasing,
            px = Ex.animationId,
            hx = this.state.prevData;
          return Kx.createElement(vx.d, {
            Up: ox,
            duration: fx,
            isActive: Bx,
            easing: cx,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "bar-".concat(px),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(Ex) {
            var vx = Ex.t,
              Bx = Hx.map((function(xx, Ex) {
                var Hx = hx && hx[Ex];
                if (Hx) {
                  var Kx = (0, Zx.s)(Hx.x, xx.x),
                    Bx = (0, Zx.s)(Hx.y, xx.y),
                    ox = (0, Zx.s)(Hx.width, xx.width),
                    fx = (0, Zx.s)(Hx.height, xx.height);
                  return lx(lx({}, xx), {}, {
                    x: Kx(vx),
                    y: Bx(vx),
                    width: ox(vx),
                    height: fx(vx)
                  })
                }
                if ("horizontal" === rx) {
                  var cx = (0, Zx.s)(0, xx.height)(vx);
                  return lx(lx({}, xx), {}, {
                    y: xx.y + xx.height - cx,
                    height: cx
                  })
                }
                var Tx = (0, Zx.s)(0, xx.width)(vx);
                return lx(lx({}, xx), {}, {
                  width: Tx
                })
              }));
            return Kx.createElement(Tx.c, null, xx.renderRectanglesStatically(Bx))
          }))
        }
      }, {
        key: "renderRectangles",
        value: function() {
          var xx = this.props,
            Ex = xx.data,
            Hx = xx.isAnimationActive,
            Kx = this.state.prevData;
          return !(Hx && Ex && Ex.length) || Kx && ox()(Kx, Ex) ? this.renderRectanglesStatically(Ex) : this.renderRectanglesWithAnimation()
        }
      }, {
        key: "renderBackground",
        value: function() {
          var xx = this,
            Ex = this.props,
            Hx = Ex.data,
            rx = Ex.dataKey,
            vx = Ex.activeIndex,
            Bx = (0, jx.e)(this.props.background, !1);
          return Hx.map((function(Ex, Hx) {
            Ex.value;
            var ox = Ex.background,
              fx = gx(Ex, Xx);
            if (!ox) return null;
            var cx = lx(lx(lx(lx(lx({}, fx), {}, {
              fill: "#eee"
            }, ox), Bx), (0, dx.k)(xx.props, Ex, Hx)), {}, {
              onAnimationStart: xx.handleAnimationStart,
              onAnimationEnd: xx.handleAnimationEnd,
              dataKey: rx,
              index: Hx,
              className: "recharts-bar-background-rectangle"
            });
            return Kx.createElement(Dx, Vx({
              key: "background-bar-".concat(Hx),
              option: xx.props.background,
              isActive: Hx === vx
            }, cx))
          }))
        }
      }, {
        key: "renderErrorBar",
        value: function(xx, Ex) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var Hx = this.props,
            rx = Hx.data,
            vx = Hx.xAxis,
            Bx = Hx.yAxis,
            ox = Hx.layout,
            fx = Hx.children,
            cx = (0, jx.h)(fx, px.e);
          if (!cx) return null;
          var hx = "vertical" === ox ? rx[0].height / 2 : rx[0].width / 2,
            Px = function(xx, Ex) {
              var Hx = Array.isArray(xx.value) ? xx.value[1] : xx.value;
              return {
                x: xx.x,
                y: xx.y,
                value: Hx,
                errorVal: (0, Sx.bb)(xx, Ex)
              }
            },
            Zx = {
              clipPath: xx ? "url(#clipPath-".concat(Ex, ")") : null
            };
          return Kx.createElement(Tx.c, Zx, cx.map((function(xx) {
            return Kx.cloneElement(xx, {
              key: "error-bar-".concat(Ex, "-").concat(xx.props.dataKey),
              data: rx,
              xAxis: vx,
              yAxis: Bx,
              layout: ox,
              offset: hx,
              dataPointFormatter: Px
            })
          })))
        }
      }, {
        key: "render",
        value: function() {
          var xx = this.props,
            Ex = xx.hide,
            Hx = xx.data,
            vx = xx.className,
            Bx = xx.xAxis,
            ox = xx.yAxis,
            fx = xx.left,
            px = xx.top,
            hx = xx.width,
            Zx = xx.height,
            jx = xx.isAnimationActive,
            Yx = xx.background,
            Sx = xx.id;
          if (Ex || !Hx || !Hx.length) return null;
          var dx = this.state.isAnimationFinished,
            Gx = (0, rx.e)("recharts-bar", vx),
            ux = Bx && Bx.allowDataOverflow,
            ax = ox && ox.allowDataOverflow,
            Rx = ux || ax,
            tx = cx()(Sx) ? this.id : Sx;
          return Kx.createElement(Tx.c, {
            className: Gx
          }, ux || ax ? Kx.createElement("defs", null, Kx.createElement("clipPath", {
            id: "clipPath-".concat(tx)
          }, Kx.createElement("rect", {
            x: ux ? fx : fx - hx / 2,
            y: ax ? px : px - Zx / 2,
            width: ux ? hx : 2 * hx,
            height: ax ? Zx : 2 * Zx
          }))) : null, Kx.createElement(Tx.c, {
            className: "recharts-bar-rectangles",
            clipPath: Rx ? "url(#clipPath-".concat(tx, ")") : null
          }, Yx ? this.renderBackground() : null, this.renderRectangles()), this.renderErrorBar(Rx, tx), (!jx || dx) && Px.c.renderCallByParent(this.props, Hx))
        }
      }], fx = [{
        key: "getDerivedStateFromProps",
        value: function(xx, Ex) {
          return xx.animationId !== Ex.prevAnimationId ? {
            prevAnimationId: xx.animationId,
            curData: xx.data,
            prevData: Ex.curData
          } : xx.data !== Ex.curData ? {
            curData: xx.data
          } : null
        }
      }], Bx && yx(Hx.prototype, Bx), fx && yx(Hx, fx), Object.defineProperty(Hx, "prototype", {
        writable: !1
      }), Hx;
      var Hx, Bx, fx
    }(Kx.PureComponent);
    Fx = Lx, ex(Lx, "displayName", "Bar"), ex(Lx, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      legendType: "rect",
      minPointSize: 0,
      hide: !1,
      data: [],
      layout: "vertical",
      activeBar: !1,
      isAnimationActive: !Yx.e.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "ease"
    }), ex(Lx, "getComposedData", (function(xx) {
      var Ex = xx.props,
        Hx = xx.item,
        Kx = xx.barPosition,
        rx = xx.bandSize,
        vx = xx.xAxis,
        Bx = xx.yAxis,
        ox = xx.xAxisTicks,
        fx = xx.yAxisTicks,
        cx = xx.stackedData,
        Tx = xx.dataStartIndex,
        px = xx.displayedData,
        Px = xx.offset,
        Yx = (0, Sx.k)(Kx, Hx);
      if (!Yx) return null;
      var dx = Ex.layout,
        ux = Hx.type.defaultProps,
        ax = void 0 !== ux ? lx(lx({}, ux), Hx.props) : Hx.props,
        Rx = ax.dataKey,
        tx = ax.children,
        Ax = ax.minPointSize,
        bx = "horizontal" === dx ? Bx : vx,
        Qx = cx ? bx.scale.domain() : null,
        nx = (0, Sx.w)({
          numericAxis: bx
        }),
        wx = (0, jx.h)(tx, hx.d),
        Dx = px.map((function(xx, Ex) {
          var Kx, px, hx, Px, jx, ux;
          cx ? Kx = (0, Sx.sb)(cx[Tx + Ex], Qx) : (Kx = (0, Sx.bb)(xx, Rx), Array.isArray(Kx) || (Kx = [nx, Kx]));
          var ax = function(xx) {
            var Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return function(Hx, Kx) {
              if ("number" === typeof xx) return xx;
              var rx = (0, Zx.B)(Hx) || (0, Zx.w)(Hx);
              return rx ? xx(Hx, Kx) : (rx || (0, Gx.e)(!1), Ex)
            }
          }(Ax, Fx.defaultProps.minPointSize)(Kx[1], Ex);
          if ("horizontal" === dx) {
            var tx, bx = [Bx.scale(Kx[0]), Bx.scale(Kx[1])],
              Dx = bx[0],
              Xx = bx[1];
            px = (0, Sx.z)({
              axis: vx,
              ticks: ox,
              bandSize: rx,
              offset: Yx.offset,
              entry: xx,
              index: Ex
            }), hx = null !== (tx = null !== Xx && void 0 !== Xx ? Xx : Dx) && void 0 !== tx ? tx : void 0, Px = Yx.size;
            var qx = Dx - Xx;
            if (jx = Number.isNaN(qx) ? 0 : qx, ux = {
                x: px,
                y: Bx.y,
                width: Px,
                height: Bx.height
              }, Math.abs(ax) > 0 && Math.abs(jx) < Math.abs(ax)) {
              var gx = (0, Zx.H)(jx || ax) * (Math.abs(ax) - Math.abs(jx));
              hx -= gx, jx += gx
            }
          } else {
            var Vx = [vx.scale(Kx[0]), vx.scale(Kx[1])],
              Ix = Vx[0],
              yx = Vx[1];
            if (px = Ix, hx = (0, Sx.z)({
                axis: Bx,
                ticks: fx,
                bandSize: rx,
                offset: Yx.offset,
                entry: xx,
                index: Ex
              }), Px = yx - Ix, jx = Yx.size, ux = {
                x: vx.x,
                y: hx,
                width: vx.width,
                height: jx
              }, Math.abs(ax) > 0 && Math.abs(Px) < Math.abs(ax)) Px += (0, Zx.H)(Px || ax) * (Math.abs(ax) - Math.abs(Px))
          }
          return lx(lx(lx({}, xx), {}, {
            x: px,
            y: hx,
            width: Px,
            height: jx,
            value: cx ? Kx : Kx[1],
            payload: xx,
            background: ux
          }, wx && wx[Ex] && wx[Ex].props), {}, {
            tooltipPayload: [(0, Sx._)(Hx, xx)],
            tooltipPosition: {
              x: px + Px / 2,
              y: hx + jx / 2
            }
          })
        }));
      return lx({
        data: Dx,
        layout: dx
      }, Px)
    }))
  },
  8752: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => qx
    });
    var Kx = Hx(76),
      rx = Hx(7632),
      vx = Hx.n(rx),
      Bx = Hx(7552),
      ox = Hx.n(Bx),
      fx = Hx(7440),
      cx = Hx(7816),
      Tx = Hx(8334),
      px = Hx(8487),
      hx = Hx(8583),
      Px = Hx(7519),
      Zx = Hx(7818),
      jx = Hx(7791),
      Yx = Hx(8755),
      Sx = ["viewBox"],
      dx = ["viewBox"],
      Gx = ["ticks"];

    function ux(xx) {
      return ux = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, ux(xx)
    }

    function ax() {
      return ax = Object.assign ? Object.assign.bind() : function(xx) {
        for (var Ex = 1; Ex < arguments.length; Ex++) {
          var Hx = arguments[Ex];
          for (var Kx in Hx) Object.prototype.hasOwnProperty.call(Hx, Kx) && (xx[Kx] = Hx[Kx])
        }
        return xx
      }, ax.apply(this, arguments)
    }

    function Rx(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function tx(xx) {
      for (var Ex = 1; Ex < arguments.length; Ex++) {
        var Hx = null != arguments[Ex] ? arguments[Ex] : {};
        Ex % 2 ? Rx(Object(Hx), !0).forEach((function(Ex) {
          Fx(xx, Ex, Hx[Ex])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : Rx(Object(Hx)).forEach((function(Ex) {
          Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
        }))
      }
      return xx
    }

    function Ax(xx, Ex) {
      if (null == xx) return {};
      var Hx, Kx, rx = function(xx, Ex) {
        if (null == xx) return {};
        var Hx = {};
        for (var Kx in xx)
          if (Object.prototype.hasOwnProperty.call(xx, Kx)) {
            if (Ex.indexOf(Kx) >= 0) continue;
            Hx[Kx] = xx[Kx]
          } return Hx
      }(xx, Ex);
      if (Object.getOwnPropertySymbols) {
        var vx = Object.getOwnPropertySymbols(xx);
        for (Kx = 0; Kx < vx.length; Kx++) Hx = vx[Kx], Ex.indexOf(Hx) >= 0 || Object.prototype.propertyIsEnumerable.call(xx, Hx) && (rx[Hx] = xx[Hx])
      }
      return rx
    }

    function bx(xx, Ex) {
      for (var Hx = 0; Hx < Ex.length; Hx++) {
        var Kx = Ex[Hx];
        Kx.enumerable = Kx.enumerable || !1, Kx.configurable = !0, "value" in Kx && (Kx.writable = !0), Object.defineProperty(xx, Xx(Kx.key), Kx)
      }
    }

    function Qx(xx, Ex, Hx) {
      return Ex = wx(Ex),
        function(xx, Ex) {
          if (Ex && ("object" === ux(Ex) || "function" === typeof Ex)) return Ex;
          if (void 0 !== Ex) throw new TypeError("Derived constructors may only return object or undefined");
          return function(xx) {
            if (void 0 === xx) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return xx
          }(xx)
        }(xx, nx() ? Reflect.construct(Ex, Hx || [], wx(xx).constructor) : Ex.apply(xx, Hx))
    }

    function nx() {
      try {
        var xx = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (xx) {}
      return (nx = function() {
        return !!xx
      })()
    }

    function wx(xx) {
      return wx = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(xx) {
        return xx.__proto__ || Object.getPrototypeOf(xx)
      }, wx(xx)
    }

    function Dx(xx, Ex) {
      return Dx = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(xx, Ex) {
        return xx.__proto__ = Ex, xx
      }, Dx(xx, Ex)
    }

    function Fx(xx, Ex, Hx) {
      return (Ex = Xx(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }

    function Xx(xx) {
      var Ex = function(xx, Ex) {
        if ("object" != ux(xx) || !xx) return xx;
        var Hx = xx[Symbol.toPrimitive];
        if (void 0 !== Hx) {
          var Kx = Hx.call(xx, Ex || "default");
          if ("object" != ux(Kx)) return Kx;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Ex ? String : Number)(xx)
      }(xx, "string");
      return "symbol" == ux(Ex) ? Ex : Ex + ""
    }
    var qx = function(xx) {
      function Ex(xx) {
        var Hx;
        return function(xx, Ex) {
          if (!(xx instanceof Ex)) throw new TypeError("Cannot call a class as a function")
        }(this, Ex), (Hx = Qx(this, Ex, [xx])).state = {
          fontSize: "",
          letterSpacing: ""
        }, Hx
      }
      return function(xx, Ex) {
        if ("function" !== typeof Ex && null !== Ex) throw new TypeError("Super expression must either be null or a function");
        xx.prototype = Object.create(Ex && Ex.prototype, {
          constructor: {
            value: xx,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(xx, "prototype", {
          writable: !1
        }), Ex && Dx(xx, Ex)
      }(Ex, xx), Hx = Ex, Bx = [{
        key: "renderTickItem",
        value: function(xx, Ex, Hx) {
          var rx = (0, fx.e)(Ex.className, "recharts-cartesian-axis-tick-value");
          return Kx.isValidElement(xx) ? Kx.cloneElement(xx, tx(tx({}, Ex), {}, {
            className: rx
          })) : vx()(xx) ? xx(tx(tx({}, Ex), {}, {
            className: rx
          })) : Kx.createElement(px.b, ax({}, Ex, {
            className: "recharts-cartesian-axis-tick-value"
          }), Hx)
        }
      }], (rx = [{
        key: "shouldComponentUpdate",
        value: function(xx, Ex) {
          var Hx = xx.viewBox,
            Kx = Ax(xx, Sx),
            rx = this.props,
            vx = rx.viewBox,
            Bx = Ax(rx, dx);
          return !(0, cx.e)(Hx, vx) || !(0, cx.e)(Kx, Bx) || !(0, cx.e)(Ex, this.state)
        }
      }, {
        key: "componentDidMount",
        value: function() {
          var xx = this.layerReference;
          if (xx) {
            var Ex = xx.getElementsByClassName("recharts-cartesian-axis-tick-value")[0];
            Ex && this.setState({
              fontSize: window.getComputedStyle(Ex).fontSize,
              letterSpacing: window.getComputedStyle(Ex).letterSpacing
            })
          }
        }
      }, {
        key: "getTickLineCoord",
        value: function(xx) {
          var Ex, Hx, Kx, rx, vx, Bx, ox = this.props,
            fx = ox.x,
            cx = ox.y,
            Tx = ox.width,
            px = ox.height,
            hx = ox.orientation,
            Zx = ox.tickSize,
            jx = ox.mirror,
            Yx = ox.tickMargin,
            Sx = jx ? -1 : 1,
            dx = xx.tickSize || Zx,
            Gx = (0, Px.B)(xx.tickCoord) ? xx.tickCoord : xx.coordinate;
          switch (hx) {
            case "top":
              Ex = Hx = xx.coordinate, Bx = (Kx = (rx = cx + +!jx * px) - Sx * dx) - Sx * Yx, vx = Gx;
              break;
            case "left":
              Kx = rx = xx.coordinate, vx = (Ex = (Hx = fx + +!jx * Tx) - Sx * dx) - Sx * Yx, Bx = Gx;
              break;
            case "right":
              Kx = rx = xx.coordinate, vx = (Ex = (Hx = fx + +jx * Tx) + Sx * dx) + Sx * Yx, Bx = Gx;
              break;
            default:
              Ex = Hx = xx.coordinate, Bx = (Kx = (rx = cx + +jx * px) + Sx * dx) + Sx * Yx, vx = Gx
          }
          return {
            line: {
              x1: Ex,
              y1: Kx,
              x2: Hx,
              y2: rx
            },
            zp: {
              x: vx,
              y: Bx
            }
          }
        }
      }, {
        key: "getTickTextAnchor",
        value: function() {
          var xx, Ex = this.props,
            Hx = Ex.orientation,
            Kx = Ex.mirror;
          switch (Hx) {
            case "left":
              xx = Kx ? "start" : "end";
              break;
            case "right":
              xx = Kx ? "end" : "start";
              break;
            default:
              xx = "middle"
          }
          return xx
        }
      }, {
        key: "getTickVerticalAnchor",
        value: function() {
          var xx = this.props,
            Ex = xx.orientation,
            Hx = xx.mirror,
            Kx = "end";
          switch (Ex) {
            case "left":
            case "right":
              Kx = "middle";
              break;
            case "top":
              Kx = Hx ? "start" : "end";
              break;
            default:
              Kx = Hx ? "end" : "start"
          }
          return Kx
        }
      }, {
        key: "renderAxisLine",
        value: function() {
          var xx = this.props,
            Ex = xx.x,
            Hx = xx.y,
            rx = xx.width,
            vx = xx.height,
            Bx = xx.orientation,
            cx = xx.mirror,
            Tx = xx.axisLine,
            px = tx(tx(tx({}, (0, jx.e)(this.props, !1)), (0, jx.e)(Tx, !1)), {}, {
              fill: "none"
            });
          if ("top" === Bx || "bottom" === Bx) {
            var hx = +("top" === Bx && !cx || "bottom" === Bx && cx);
            px = tx(tx({}, px), {}, {
              x1: Ex,
              y1: Hx + hx * vx,
              x2: Ex + rx,
              y2: Hx + hx * vx
            })
          } else {
            var Px = +("left" === Bx && !cx || "right" === Bx && cx);
            px = tx(tx({}, px), {}, {
              x1: Ex + Px * rx,
              y1: Hx,
              x2: Ex + Px * rx,
              y2: Hx + vx
            })
          }
          return Kx.createElement("line", ax({}, px, {
            className: (0, fx.e)("recharts-cartesian-axis-line", ox()(Tx, "className"))
          }))
        }
      }, {
        key: "renderTicks",
        value: function(xx, Hx, rx) {
          var Bx = this,
            cx = this.props,
            px = cx.tickLine,
            hx = cx.stroke,
            Px = cx.zp,
            Sx = cx.tickFormatter,
            dx = cx.unit,
            Gx = (0, Yx.e)(tx(tx({}, this.props), {}, {
              ticks: xx
            }), Hx, rx),
            ux = this.getTickTextAnchor(),
            Rx = this.getTickVerticalAnchor(),
            Ax = (0, jx.e)(this.props, !1),
            bx = (0, jx.e)(Px, !1),
            Qx = tx(tx({}, Ax), {}, {
              fill: "none"
            }, (0, jx.e)(px, !1)),
            nx = Gx.map((function(xx, Hx) {
              var rx = Bx.getTickLineCoord(xx),
                cx = rx.line,
                jx = rx.zp,
                Yx = tx(tx(tx(tx({
                  textAnchor: ux,
                  verticalAnchor: Rx
                }, Ax), {}, {
                  stroke: "none",
                  fill: hx
                }, bx), jx), {}, {
                  index: Hx,
                  payload: xx,
                  visibleTicksCount: Gx.length,
                  tickFormatter: Sx
                });
              return Kx.createElement(Tx.c, ax({
                className: "recharts-cartesian-axis-tick",
                key: "tick-".concat(xx.value, "-").concat(xx.coordinate, "-").concat(xx.tickCoord)
              }, (0, Zx.k)(Bx.props, xx, Hx)), px && Kx.createElement("line", ax({}, Qx, cx, {
                className: (0, fx.e)("recharts-cartesian-axis-tick-line", ox()(px, "className"))
              })), Px && Ex.renderTickItem(Px, Yx, "".concat(vx()(Sx) ? Sx(xx.value, Hx) : xx.value).concat(dx || "")))
            }));
          return Kx.createElement("g", {
            className: "recharts-cartesian-axis-ticks"
          }, nx)
        }
      }, {
        key: "render",
        value: function() {
          var xx = this,
            Ex = this.props,
            Hx = Ex.axisLine,
            rx = Ex.width,
            Bx = Ex.height,
            ox = Ex.ticksGenerator,
            cx = Ex.className;
          if (Ex.hide) return null;
          var px = this.props,
            Px = px.ticks,
            Zx = Ax(px, Gx),
            jx = Px;
          return vx()(ox) && (jx = Px && Px.length > 0 ? ox(this.props) : ox(Zx)), rx <= 0 || Bx <= 0 || !jx || !jx.length ? null : Kx.createElement(Tx.c, {
            className: (0, fx.e)("recharts-cartesian-axis", cx),
            ref: function(Ex) {
              xx.layerReference = Ex
            }
          }, Hx && this.renderAxisLine(), this.renderTicks(jx, this.state.fontSize, this.state.letterSpacing), hx.d.renderCallByParent(this.props))
        }
      }]) && bx(Hx.prototype, rx), Bx && bx(Hx, Bx), Object.defineProperty(Hx, "prototype", {
        writable: !1
      }), Hx;
      var Hx, rx, Bx
    }(Kx.Component);
    Fx(qx, "displayName", "CartesianAxis"), Fx(qx, "defaultProps", {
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
      zp: !0,
      mirror: !1,
      minTickGap: 5,
      tickSize: 6,
      tickMargin: 2,
      interval: "preserveEnd"
    })
  },
  8768: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Fx
    });
    var Kx = Hx(76),
      rx = Hx(7632),
      vx = Hx.n(rx),
      Bx = Hx(7788),
      ox = Hx(7519),
      fx = Hx(7791),
      cx = Hx(8499),
      Tx = Hx(8755),
      px = Hx(8752),
      hx = Hx(8693),
      Px = ["x1", "y1", "x2", "y2", "key"],
      Zx = ["offset"];

    function jx(xx) {
      return jx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, jx(xx)
    }

    function Yx(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function Sx(xx) {
      for (var Ex = 1; Ex < arguments.length; Ex++) {
        var Hx = null != arguments[Ex] ? arguments[Ex] : {};
        Ex % 2 ? Yx(Object(Hx), !0).forEach((function(Ex) {
          dx(xx, Ex, Hx[Ex])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : Yx(Object(Hx)).forEach((function(Ex) {
          Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
        }))
      }
      return xx
    }

    function dx(xx, Ex, Hx) {
      return (Ex = function(xx) {
        var Ex = function(xx, Ex) {
          if ("object" != jx(xx) || !xx) return xx;
          var Hx = xx[Symbol.toPrimitive];
          if (void 0 !== Hx) {
            var Kx = Hx.call(xx, Ex || "default");
            if ("object" != jx(Kx)) return Kx;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Ex ? String : Number)(xx)
        }(xx, "string");
        return "symbol" == jx(Ex) ? Ex : Ex + ""
      }(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }

    function Gx() {
      return Gx = Object.assign ? Object.assign.bind() : function(xx) {
        for (var Ex = 1; Ex < arguments.length; Ex++) {
          var Hx = arguments[Ex];
          for (var Kx in Hx) Object.prototype.hasOwnProperty.call(Hx, Kx) && (xx[Kx] = Hx[Kx])
        }
        return xx
      }, Gx.apply(this, arguments)
    }

    function ux(xx, Ex) {
      if (null == xx) return {};
      var Hx, Kx, rx = function(xx, Ex) {
        if (null == xx) return {};
        var Hx = {};
        for (var Kx in xx)
          if (Object.prototype.hasOwnProperty.call(xx, Kx)) {
            if (Ex.indexOf(Kx) >= 0) continue;
            Hx[Kx] = xx[Kx]
          } return Hx
      }(xx, Ex);
      if (Object.getOwnPropertySymbols) {
        var vx = Object.getOwnPropertySymbols(xx);
        for (Kx = 0; Kx < vx.length; Kx++) Hx = vx[Kx], Ex.indexOf(Hx) >= 0 || Object.prototype.propertyIsEnumerable.call(xx, Hx) && (rx[Hx] = xx[Hx])
      }
      return rx
    }
    var ax = function(xx) {
      var Ex = xx.fill;
      if (!Ex || "none" === Ex) return null;
      var Hx = xx.fillOpacity,
        rx = xx.x,
        vx = xx.y,
        Bx = xx.width,
        ox = xx.height,
        fx = xx.ry;
      return Kx.createElement("rect", {
        x: rx,
        y: vx,
        ry: fx,
        width: Bx,
        height: ox,
        stroke: "none",
        fill: Ex,
        fillOpacity: Hx,
        className: "recharts-cartesian-grid-bg"
      })
    };

    function Rx(xx, Ex) {
      var Hx;
      if (Kx.isValidElement(xx)) Hx = Kx.cloneElement(xx, Ex);
      else if (vx()(xx)) Hx = xx(Ex);
      else {
        var rx = Ex.x1,
          Bx = Ex.y1,
          ox = Ex.x2,
          cx = Ex.y2,
          Tx = Ex.key,
          px = ux(Ex, Px),
          hx = (0, fx.e)(px, !1),
          jx = (hx.offset, ux(hx, Zx));
        Hx = Kx.createElement("line", Gx({}, jx, {
          x1: rx,
          y1: Bx,
          x2: ox,
          y2: cx,
          fill: "none",
          key: Tx
        }))
      }
      return Hx
    }

    function tx(xx) {
      var Ex = xx.x,
        Hx = xx.width,
        rx = xx.horizontal,
        vx = void 0 === rx || rx,
        Bx = xx.horizontalPoints;
      if (!vx || !Bx || !Bx.length) return null;
      var ox = Bx.map((function(Kx, rx) {
        var Bx = Sx(Sx({}, xx), {}, {
          x1: Ex,
          y1: Kx,
          x2: Ex + Hx,
          y2: Kx,
          key: "line-".concat(rx),
          index: rx
        });
        return Rx(vx, Bx)
      }));
      return Kx.createElement("g", {
        className: "recharts-cartesian-grid-horizontal"
      }, ox)
    }

    function Ax(xx) {
      var Ex = xx.y,
        Hx = xx.height,
        rx = xx.vertical,
        vx = void 0 === rx || rx,
        Bx = xx.verticalPoints;
      if (!vx || !Bx || !Bx.length) return null;
      var ox = Bx.map((function(Kx, rx) {
        var Bx = Sx(Sx({}, xx), {}, {
          x1: Kx,
          y1: Ex,
          x2: Kx,
          y2: Ex + Hx,
          key: "line-".concat(rx),
          index: rx
        });
        return Rx(vx, Bx)
      }));
      return Kx.createElement("g", {
        className: "recharts-cartesian-grid-vertical"
      }, ox)
    }

    function bx(xx) {
      var Ex = xx.horizontalFill,
        Hx = xx.fillOpacity,
        rx = xx.x,
        vx = xx.y,
        Bx = xx.width,
        ox = xx.height,
        fx = xx.horizontalPoints,
        cx = xx.horizontal;
      if (!(void 0 === cx || cx) || !Ex || !Ex.length) return null;
      var Tx = fx.map((function(xx) {
        return Math.round(xx + vx - vx)
      })).sort((function(xx, Ex) {
        return xx - Ex
      }));
      vx !== Tx[0] && Tx.unshift(0);
      var px = Tx.map((function(xx, fx) {
        var cx = !Tx[fx + 1] ? vx + ox - xx : Tx[fx + 1] - xx;
        if (cx <= 0) return null;
        var px = fx % Ex.length;
        return Kx.createElement("rect", {
          key: "react-".concat(fx),
          y: xx,
          x: rx,
          height: cx,
          width: Bx,
          stroke: "none",
          fill: Ex[px],
          fillOpacity: Hx,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return Kx.createElement("g", {
        className: "recharts-cartesian-gridstripes-horizontal"
      }, px)
    }

    function Qx(xx) {
      var Ex = xx.vertical,
        Hx = void 0 === Ex || Ex,
        rx = xx.verticalFill,
        vx = xx.fillOpacity,
        Bx = xx.x,
        ox = xx.y,
        fx = xx.width,
        cx = xx.height,
        Tx = xx.verticalPoints;
      if (!Hx || !rx || !rx.length) return null;
      var px = Tx.map((function(xx) {
        return Math.round(xx + Bx - Bx)
      })).sort((function(xx, Ex) {
        return xx - Ex
      }));
      Bx !== px[0] && px.unshift(0);
      var hx = px.map((function(xx, Ex) {
        var Hx = !px[Ex + 1] ? Bx + fx - xx : px[Ex + 1] - xx;
        if (Hx <= 0) return null;
        var Tx = Ex % rx.length;
        return Kx.createElement("rect", {
          key: "react-".concat(Ex),
          x: xx,
          y: ox,
          width: Hx,
          height: cx,
          stroke: "none",
          fill: rx[Tx],
          fillOpacity: vx,
          className: "recharts-cartesian-grid-bg"
        })
      }));
      return Kx.createElement("g", {
        className: "recharts-cartesian-gridstripes-vertical"
      }, hx)
    }
    var nx = function(xx, Ex) {
        var Hx = xx.xAxis,
          Kx = xx.width,
          rx = xx.height,
          vx = xx.offset;
        return (0, cx.D)((0, Tx.e)(Sx(Sx(Sx({}, px.d.defaultProps), Hx), {}, {
          ticks: (0, cx.T)(Hx, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: Kx,
            height: rx
          }
        })), vx.left, vx.left + vx.width, Ex)
      },
      wx = function(xx, Ex) {
        var Hx = xx.yAxis,
          Kx = xx.width,
          rx = xx.height,
          vx = xx.offset;
        return (0, cx.D)((0, Tx.e)(Sx(Sx(Sx({}, px.d.defaultProps), Hx), {}, {
          ticks: (0, cx.T)(Hx, !0),
          viewBox: {
            x: 0,
            y: 0,
            width: Kx,
            height: rx
          }
        })), vx.top, vx.top + vx.height, Ex)
      },
      Dx = {
        horizontal: !0,
        vertical: !0,
        horizontalPoints: [],
        verticalPoints: [],
        stroke: "#ccc",
        fill: "none",
        verticalFill: [],
        horizontalFill: []
      };

    function Fx(xx) {
      var Ex, Hx, rx, fx, cx, Tx, px = (0, hx.j)(),
        Px = (0, hx.f)(),
        Zx = (0, hx.p)(),
        Yx = Sx(Sx({}, xx), {}, {
          stroke: null !== (Ex = xx.stroke) && void 0 !== Ex ? Ex : Dx.stroke,
          fill: null !== (Hx = xx.fill) && void 0 !== Hx ? Hx : Dx.fill,
          horizontal: null !== (rx = xx.horizontal) && void 0 !== rx ? rx : Dx.horizontal,
          horizontalFill: null !== (fx = xx.horizontalFill) && void 0 !== fx ? fx : Dx.horizontalFill,
          vertical: null !== (cx = xx.vertical) && void 0 !== cx ? cx : Dx.vertical,
          verticalFill: null !== (Tx = xx.verticalFill) && void 0 !== Tx ? Tx : Dx.verticalFill,
          x: (0, ox.B)(xx.x) ? xx.x : Zx.left,
          y: (0, ox.B)(xx.y) ? xx.y : Zx.top,
          width: (0, ox.B)(xx.width) ? xx.width : Zx.width,
          height: (0, ox.B)(xx.height) ? xx.height : Zx.height
        }),
        dx = Yx.x,
        ux = Yx.y,
        Rx = Yx.width,
        Fx = Yx.height,
        Xx = Yx.syncWithTicks,
        qx = Yx.horizontalValues,
        gx = Yx.verticalValues,
        Vx = (0, hx.c)(),
        Ix = (0, hx.x)();
      if (!(0, ox.B)(Rx) || Rx <= 0 || !(0, ox.B)(Fx) || Fx <= 0 || !(0, ox.B)(dx) || dx !== +dx || !(0, ox.B)(ux) || ux !== +ux) return null;
      var lx = Yx.verticalCoordinatesGenerator || nx,
        yx = Yx.horizontalCoordinatesGenerator || wx,
        Ux = Yx.horizontalPoints,
        kx = Yx.verticalPoints;
      if ((!Ux || !Ux.length) && vx()(yx)) {
        var Mx = qx && qx.length,
          Jx = yx({
            yAxis: Ix ? Sx(Sx({}, Ix), {}, {
              ticks: Mx ? qx : Ix.ticks
            }) : void 0,
            width: px,
            height: Px,
            offset: Zx
          }, !!Mx || Xx);
        (0, Bx.c)(Array.isArray(Jx), "horizontalCoordinatesGenerator should return Array but instead it returned [".concat(jx(Jx), "]")), Array.isArray(Jx) && (Ux = Jx)
      }
      if ((!kx || !kx.length) && vx()(lx)) {
        var ex = gx && gx.length,
          mx = lx({
            xAxis: Vx ? Sx(Sx({}, Vx), {}, {
              ticks: ex ? gx : Vx.ticks
            }) : void 0,
            width: px,
            height: Px,
            offset: Zx
          }, !!ex || Xx);
        (0, Bx.c)(Array.isArray(mx), "verticalCoordinatesGenerator should return Array but instead it returned [".concat(jx(mx), "]")), Array.isArray(mx) && (kx = mx)
      }
      return Kx.createElement("g", {
        className: "recharts-cartesian-grid"
      }, Kx.createElement(ax, {
        fill: Yx.fill,
        fillOpacity: Yx.fillOpacity,
        x: Yx.x,
        y: Yx.y,
        width: Yx.width,
        height: Yx.height,
        ry: Yx.ry
      }), Kx.createElement(tx, Gx({}, Yx, {
        offset: Zx,
        horizontalPoints: Ux,
        xAxis: Vx,
        yAxis: Ix
      })), Kx.createElement(Ax, Gx({}, Yx, {
        offset: Zx,
        verticalPoints: kx,
        xAxis: Vx,
        yAxis: Ix
      })), Kx.createElement(bx, Gx({}, Yx, {
        horizontalPoints: Ux
      })), Kx.createElement(Qx, Gx({}, Yx, {
        verticalPoints: kx
      })))
    }
    Fx.displayName = "CartesianGrid"
  },
  8569: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => ux
    });
    var Kx = Hx(76),
      rx = Hx(8322),
      vx = Hx(8334),
      Bx = Hx(7791),
      ox = ["offset", "layout", "width", "dataKey", "data", "dataPointFormatter", "xAxis", "yAxis"];

    function fx(xx) {
      return fx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, fx(xx)
    }

    function cx() {
      return cx = Object.assign ? Object.assign.bind() : function(xx) {
        for (var Ex = 1; Ex < arguments.length; Ex++) {
          var Hx = arguments[Ex];
          for (var Kx in Hx) Object.prototype.hasOwnProperty.call(Hx, Kx) && (xx[Kx] = Hx[Kx])
        }
        return xx
      }, cx.apply(this, arguments)
    }

    function Tx(xx, Ex) {
      return function(xx) {
        if (Array.isArray(xx)) return xx
      }(xx) || function(xx, Ex) {
        var Hx = null == xx ? null : "undefined" != typeof Symbol && xx[Symbol.iterator] || xx["@@iterator"];
        if (null != Hx) {
          var Kx, rx, vx, Bx, ox = [],
            fx = !0,
            cx = !1;
          try {
            if (vx = (Hx = Hx.call(xx)).next, 0 === Ex) {
              if (Object(Hx) !== Hx) return;
              fx = !1
            } else
              for (; !(fx = (Kx = vx.call(Hx)).done) && (ox.push(Kx.value), ox.length !== Ex); fx = !0);
          } catch (xx) {
            cx = !0, rx = xx
          } finally {
            try {
              if (!fx && null != Hx.return && (Bx = Hx.return(), Object(Bx) !== Bx)) return
            } finally {
              if (cx) throw rx
            }
          }
          return ox
        }
      }(xx, Ex) || function(xx, Ex) {
        if (!xx) return;
        if ("string" === typeof xx) return px(xx, Ex);
        var Hx = Object.prototype.toString.call(xx).slice(8, -1);
        "Object" === Hx && xx.constructor && (Hx = xx.constructor.name);
        if ("Map" === Hx || "Set" === Hx) return Array.from(xx);
        if ("Arguments" === Hx || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Hx)) return px(xx, Ex)
      }(xx, Ex) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function px(xx, Ex) {
      (null == Ex || Ex > xx.length) && (Ex = xx.length);
      for (var Hx = 0, Kx = new Array(Ex); Hx < Ex; Hx++) Kx[Hx] = xx[Hx];
      return Kx
    }

    function hx(xx, Ex) {
      if (null == xx) return {};
      var Hx, Kx, rx = function(xx, Ex) {
        if (null == xx) return {};
        var Hx = {};
        for (var Kx in xx)
          if (Object.prototype.hasOwnProperty.call(xx, Kx)) {
            if (Ex.indexOf(Kx) >= 0) continue;
            Hx[Kx] = xx[Kx]
          } return Hx
      }(xx, Ex);
      if (Object.getOwnPropertySymbols) {
        var vx = Object.getOwnPropertySymbols(xx);
        for (Kx = 0; Kx < vx.length; Kx++) Hx = vx[Kx], Ex.indexOf(Hx) >= 0 || Object.prototype.propertyIsEnumerable.call(xx, Hx) && (rx[Hx] = xx[Hx])
      }
      return rx
    }

    function Px(xx, Ex) {
      for (var Hx = 0; Hx < Ex.length; Hx++) {
        var Kx = Ex[Hx];
        Kx.enumerable = Kx.enumerable || !1, Kx.configurable = !0, "value" in Kx && (Kx.writable = !0), Object.defineProperty(xx, Gx(Kx.key), Kx)
      }
    }

    function Zx(xx, Ex, Hx) {
      return Ex = Yx(Ex),
        function(xx, Ex) {
          if (Ex && ("object" === fx(Ex) || "function" === typeof Ex)) return Ex;
          if (void 0 !== Ex) throw new TypeError("Derived constructors may only return object or undefined");
          return function(xx) {
            if (void 0 === xx) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return xx
          }(xx)
        }(xx, jx() ? Reflect.construct(Ex, Hx || [], Yx(xx).constructor) : Ex.apply(xx, Hx))
    }

    function jx() {
      try {
        var xx = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (xx) {}
      return (jx = function() {
        return !!xx
      })()
    }

    function Yx(xx) {
      return Yx = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(xx) {
        return xx.__proto__ || Object.getPrototypeOf(xx)
      }, Yx(xx)
    }

    function Sx(xx, Ex) {
      return Sx = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(xx, Ex) {
        return xx.__proto__ = Ex, xx
      }, Sx(xx, Ex)
    }

    function dx(xx, Ex, Hx) {
      return (Ex = Gx(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }

    function Gx(xx) {
      var Ex = function(xx, Ex) {
        if ("object" != fx(xx) || !xx) return xx;
        var Hx = xx[Symbol.toPrimitive];
        if (void 0 !== Hx) {
          var Kx = Hx.call(xx, Ex || "default");
          if ("object" != fx(Kx)) return Kx;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Ex ? String : Number)(xx)
      }(xx, "string");
      return "symbol" == fx(Ex) ? Ex : Ex + ""
    }
    var ux = function(xx) {
      function Ex() {
        return function(xx, Ex) {
          if (!(xx instanceof Ex)) throw new TypeError("Cannot call a class as a function")
        }(this, Ex), Zx(this, Ex, arguments)
      }
      return function(xx, Ex) {
        if ("function" !== typeof Ex && null !== Ex) throw new TypeError("Super expression must either be null or a function");
        xx.prototype = Object.create(Ex && Ex.prototype, {
          constructor: {
            value: xx,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(xx, "prototype", {
          writable: !1
        }), Ex && Sx(xx, Ex)
      }(Ex, xx), Hx = Ex, (fx = [{
        key: "render",
        value: function() {
          var xx = this.props,
            Ex = xx.offset,
            Hx = xx.layout,
            fx = xx.width,
            px = xx.dataKey,
            Px = xx.data,
            Zx = xx.dataPointFormatter,
            jx = xx.xAxis,
            Yx = xx.yAxis,
            Sx = hx(xx, ox),
            dx = (0, Bx.e)(Sx, !1);
          "x" === this.props.direction && "number" !== jx.type && (0, rx.e)(!1);
          var Gx = Px.map((function(xx) {
            var rx = Zx(xx, px),
              Bx = rx.x,
              ox = rx.y,
              hx = rx.value,
              Px = rx.errorVal;
            if (!Px) return null;
            var Sx, Gx, ux = [];
            if (Array.isArray(Px)) {
              var ax = Tx(Px, 2);
              Sx = ax[0], Gx = ax[1]
            } else Sx = Gx = Px;
            if ("vertical" === Hx) {
              var Rx = jx.scale,
                tx = ox + Ex,
                Ax = tx + fx,
                bx = tx - fx,
                Qx = Rx(hx - Sx),
                nx = Rx(hx + Gx);
              ux.push({
                x1: nx,
                y1: Ax,
                x2: nx,
                y2: bx
              }), ux.push({
                x1: Qx,
                y1: tx,
                x2: nx,
                y2: tx
              }), ux.push({
                x1: Qx,
                y1: Ax,
                x2: Qx,
                y2: bx
              })
            } else if ("horizontal" === Hx) {
              var wx = Yx.scale,
                Dx = Bx + Ex,
                Fx = Dx - fx,
                Xx = Dx + fx,
                qx = wx(hx - Sx),
                gx = wx(hx + Gx);
              ux.push({
                x1: Fx,
                y1: gx,
                x2: Xx,
                y2: gx
              }), ux.push({
                x1: Dx,
                y1: qx,
                x2: Dx,
                y2: gx
              }), ux.push({
                x1: Fx,
                y1: qx,
                x2: Xx,
                y2: qx
              })
            }
            return Kx.createElement(vx.c, cx({
              className: "recharts-errorBar",
              key: "bar-".concat(ux.map((function(xx) {
                return "".concat(xx.x1, "-").concat(xx.x2, "-").concat(xx.y1, "-").concat(xx.y2)
              })))
            }, dx), ux.map((function(xx) {
              return Kx.createElement("line", cx({}, xx, {
                key: "line-".concat(xx.x1, "-").concat(xx.x2, "-").concat(xx.y1, "-").concat(xx.y2)
              }))
            })))
          }));
          return Kx.createElement(vx.c, {
            className: "recharts-errorBars"
          }, Gx)
        }
      }]) && Px(Hx.prototype, fx), px && Px(Hx, px), Object.defineProperty(Hx, "prototype", {
        writable: !1
      }), Hx;
      var Hx, fx, px
    }(Kx.Component);
    dx(ux, "defaultProps", {
      stroke: "black",
      strokeWidth: 1.5,
      width: 5,
      offset: 0,
      layout: "horizontal"
    }), dx(ux, "displayName", "ErrorBar")
  },
  8741: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => yx
    });
    var Kx = Hx(76),
      rx = Hx(8484),
      vx = Hx(7632),
      Bx = Hx.n(vx),
      ox = Hx(7779),
      fx = Hx.n(ox),
      cx = Hx(8555),
      Tx = Hx.n(cx),
      px = Hx(7440),
      hx = Hx(8726),
      Px = Hx(8468),
      Zx = Hx(8334),
      jx = Hx(8634),
      Yx = Hx(8569),
      Sx = Hx(7519),
      dx = Hx(7791),
      Gx = Hx(8340),
      ux = Hx(8499),
      ax = ["type", "layout", "connectNulls", "ref"],
      Rx = ["key"];

    function tx(xx) {
      return tx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, tx(xx)
    }

    function Ax(xx, Ex) {
      if (null == xx) return {};
      var Hx, Kx, rx = function(xx, Ex) {
        if (null == xx) return {};
        var Hx = {};
        for (var Kx in xx)
          if (Object.prototype.hasOwnProperty.call(xx, Kx)) {
            if (Ex.indexOf(Kx) >= 0) continue;
            Hx[Kx] = xx[Kx]
          } return Hx
      }(xx, Ex);
      if (Object.getOwnPropertySymbols) {
        var vx = Object.getOwnPropertySymbols(xx);
        for (Kx = 0; Kx < vx.length; Kx++) Hx = vx[Kx], Ex.indexOf(Hx) >= 0 || Object.prototype.propertyIsEnumerable.call(xx, Hx) && (rx[Hx] = xx[Hx])
      }
      return rx
    }

    function bx() {
      return bx = Object.assign ? Object.assign.bind() : function(xx) {
        for (var Ex = 1; Ex < arguments.length; Ex++) {
          var Hx = arguments[Ex];
          for (var Kx in Hx) Object.prototype.hasOwnProperty.call(Hx, Kx) && (xx[Kx] = Hx[Kx])
        }
        return xx
      }, bx.apply(this, arguments)
    }

    function Qx(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function nx(xx) {
      for (var Ex = 1; Ex < arguments.length; Ex++) {
        var Hx = null != arguments[Ex] ? arguments[Ex] : {};
        Ex % 2 ? Qx(Object(Hx), !0).forEach((function(Ex) {
          Ix(xx, Ex, Hx[Ex])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : Qx(Object(Hx)).forEach((function(Ex) {
          Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
        }))
      }
      return xx
    }

    function wx(xx) {
      return function(xx) {
        if (Array.isArray(xx)) return Dx(xx)
      }(xx) || function(xx) {
        if ("undefined" !== typeof Symbol && null != xx[Symbol.iterator] || null != xx["@@iterator"]) return Array.from(xx)
      }(xx) || function(xx, Ex) {
        if (!xx) return;
        if ("string" === typeof xx) return Dx(xx, Ex);
        var Hx = Object.prototype.toString.call(xx).slice(8, -1);
        "Object" === Hx && xx.constructor && (Hx = xx.constructor.name);
        if ("Map" === Hx || "Set" === Hx) return Array.from(xx);
        if ("Arguments" === Hx || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Hx)) return Dx(xx, Ex)
      }(xx) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Dx(xx, Ex) {
      (null == Ex || Ex > xx.length) && (Ex = xx.length);
      for (var Hx = 0, Kx = new Array(Ex); Hx < Ex; Hx++) Kx[Hx] = xx[Hx];
      return Kx
    }

    function Fx(xx, Ex) {
      for (var Hx = 0; Hx < Ex.length; Hx++) {
        var Kx = Ex[Hx];
        Kx.enumerable = Kx.enumerable || !1, Kx.configurable = !0, "value" in Kx && (Kx.writable = !0), Object.defineProperty(xx, lx(Kx.key), Kx)
      }
    }

    function Xx(xx, Ex, Hx) {
      return Ex = gx(Ex),
        function(xx, Ex) {
          if (Ex && ("object" === tx(Ex) || "function" === typeof Ex)) return Ex;
          if (void 0 !== Ex) throw new TypeError("Derived constructors may only return object or undefined");
          return function(xx) {
            if (void 0 === xx) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return xx
          }(xx)
        }(xx, qx() ? Reflect.construct(Ex, Hx || [], gx(xx).constructor) : Ex.apply(xx, Hx))
    }

    function qx() {
      try {
        var xx = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (xx) {}
      return (qx = function() {
        return !!xx
      })()
    }

    function gx(xx) {
      return gx = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(xx) {
        return xx.__proto__ || Object.getPrototypeOf(xx)
      }, gx(xx)
    }

    function Vx(xx, Ex) {
      return Vx = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(xx, Ex) {
        return xx.__proto__ = Ex, xx
      }, Vx(xx, Ex)
    }

    function Ix(xx, Ex, Hx) {
      return (Ex = lx(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }

    function lx(xx) {
      var Ex = function(xx, Ex) {
        if ("object" != tx(xx) || !xx) return xx;
        var Hx = xx[Symbol.toPrimitive];
        if (void 0 !== Hx) {
          var Kx = Hx.call(xx, Ex || "default");
          if ("object" != tx(Kx)) return Kx;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Ex ? String : Number)(xx)
      }(xx, "string");
      return "symbol" == tx(Ex) ? Ex : Ex + ""
    }
    var yx = function(xx) {
      function Ex() {
        var xx;
        ! function(xx, Ex) {
          if (!(xx instanceof Ex)) throw new TypeError("Cannot call a class as a function")
        }(this, Ex);
        for (var Hx = arguments.length, Kx = new Array(Hx), rx = 0; rx < Hx; rx++) Kx[rx] = arguments[rx];
        return Ix(xx = Xx(this, Ex, [].concat(Kx)), "state", {
          isAnimationFinished: !0,
          totalLength: 0
        }), Ix(xx, "generateSimpleStrokeDasharray", (function(xx, Ex) {
          return "".concat(Ex, "px ").concat(xx - Ex, "px")
        })), Ix(xx, "getStrokeDasharray", (function(Hx, Kx, rx) {
          var vx = rx.reduce((function(xx, Ex) {
            return xx + Ex
          }));
          if (!vx) return xx.generateSimpleStrokeDasharray(Kx, Hx);
          for (var Bx = Math.floor(Hx / vx), ox = Hx % vx, fx = Kx - Hx, cx = [], Tx = 0, px = 0; Tx < rx.length; px += rx[Tx], ++Tx)
            if (px + rx[Tx] > ox) {
              cx = [].concat(wx(rx.slice(0, Tx)), [ox - px]);
              break
            } var hx = cx.length % 2 === 0 ? [0, fx] : [fx];
          return [].concat(wx(Ex.repeat(rx, Bx)), wx(cx), hx).map((function(xx) {
            return "".concat(xx, "px")
          })).join(", ")
        })), Ix(xx, "id", (0, Sx.K)("recharts-line-")), Ix(xx, "pathRef", (function(Ex) {
          xx.mainCurve = Ex
        })), Ix(xx, "handleAnimationEnd", (function() {
          xx.setState({
            isAnimationFinished: !0
          }), xx.props.onAnimationEnd && xx.props.onAnimationEnd()
        })), Ix(xx, "handleAnimationStart", (function() {
          xx.setState({
            isAnimationFinished: !1
          }), xx.props.onAnimationStart && xx.props.onAnimationStart()
        })), xx
      }
      return function(xx, Ex) {
        if ("function" !== typeof Ex && null !== Ex) throw new TypeError("Super expression must either be null or a function");
        xx.prototype = Object.create(Ex && Ex.prototype, {
          constructor: {
            value: xx,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(xx, "prototype", {
          writable: !1
        }), Ex && Vx(xx, Ex)
      }(Ex, xx), Hx = Ex, vx = [{
        key: "componentDidMount",
        value: function() {
          if (this.props.isAnimationActive) {
            var xx = this.getTotalLength();
            this.setState({
              totalLength: xx
            })
          }
        }
      }, {
        key: "componentDidUpdate",
        value: function() {
          if (this.props.isAnimationActive) {
            var xx = this.getTotalLength();
            xx !== this.state.totalLength && this.setState({
              totalLength: xx
            })
          }
        }
      }, {
        key: "getTotalLength",
        value: function() {
          var xx = this.mainCurve;
          try {
            return xx && xx.getTotalLength && xx.getTotalLength() || 0
          } catch (Ex) {
            return 0
          }
        }
      }, {
        key: "renderErrorBar",
        value: function(xx, Ex) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var Hx = this.props,
            rx = Hx.points,
            vx = Hx.xAxis,
            Bx = Hx.yAxis,
            ox = Hx.layout,
            fx = Hx.children,
            cx = (0, dx.h)(fx, Yx.e);
          if (!cx) return null;
          var Tx = function(xx, Ex) {
              return {
                x: xx.x,
                y: xx.y,
                value: xx.value,
                errorVal: (0, ux.bb)(xx.payload, Ex)
              }
            },
            px = {
              clipPath: xx ? "url(#clipPath-".concat(Ex, ")") : null
            };
          return Kx.createElement(Zx.c, px, cx.map((function(xx) {
            return Kx.cloneElement(xx, {
              key: "bar-".concat(xx.props.dataKey),
              data: rx,
              xAxis: vx,
              yAxis: Bx,
              layout: ox,
              dataPointFormatter: Tx
            })
          })))
        }
      }, {
        key: "renderDots",
        value: function(xx, Hx, rx) {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var vx = this.props,
            Bx = vx.dot,
            ox = vx.points,
            fx = vx.dataKey,
            cx = (0, dx.e)(this.props, !1),
            Tx = (0, dx.e)(Bx, !0),
            px = ox.map((function(xx, Hx) {
              var Kx = nx(nx(nx({
                key: "dot-".concat(Hx),
                r: 3
              }, cx), Tx), {}, {
                index: Hx,
                cx: xx.x,
                cy: xx.y,
                value: xx.value,
                dataKey: fx,
                payload: xx.payload,
                points: ox
              });
              return Ex.renderDotItem(Bx, Kx)
            })),
            hx = {
              clipPath: xx ? "url(#clipPath-".concat(Hx ? "" : "dots-").concat(rx, ")") : null
            };
          return Kx.createElement(Zx.c, bx({
            className: "recharts-line-dots",
            key: "dots"
          }, hx), px)
        }
      }, {
        key: "renderCurveStatically",
        value: function(xx, Ex, Hx, rx) {
          var vx = this.props,
            Bx = vx.type,
            ox = vx.layout,
            fx = vx.connectNulls,
            cx = (vx.ref, Ax(vx, ax)),
            Tx = nx(nx(nx({}, (0, dx.e)(cx, !0)), {}, {
              fill: "none",
              className: "recharts-line-curve",
              clipPath: Ex ? "url(#clipPath-".concat(Hx, ")") : null,
              points: xx
            }, rx), {}, {
              type: Bx,
              layout: ox,
              connectNulls: fx
            });
          return Kx.createElement(hx.c, bx({}, Tx, {
            pathRef: this.pathRef
          }))
        }
      }, {
        key: "renderCurveWithAnimation",
        value: function(xx, Ex) {
          var Hx = this,
            vx = this.props,
            Bx = vx.points,
            ox = vx.strokeDasharray,
            fx = vx.isAnimationActive,
            cx = vx.animationBegin,
            Tx = vx.animationDuration,
            px = vx.animationEasing,
            hx = vx.animationId,
            Px = vx.animateNewValues,
            Zx = vx.width,
            jx = vx.height,
            Yx = this.state,
            dx = Yx.prevPoints,
            Gx = Yx.totalLength;
          return Kx.createElement(rx.d, {
            Up: cx,
            duration: Tx,
            isActive: fx,
            easing: px,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "line-".concat(hx),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(Kx) {
            var rx = Kx.t;
            if (dx) {
              var vx = dx.length / Bx.length,
                fx = Bx.map((function(xx, Ex) {
                  var Hx = Math.floor(Ex * vx);
                  if (dx[Hx]) {
                    var Kx = dx[Hx],
                      Bx = (0, Sx.s)(Kx.x, xx.x),
                      ox = (0, Sx.s)(Kx.y, xx.y);
                    return nx(nx({}, xx), {}, {
                      x: Bx(rx),
                      y: ox(rx)
                    })
                  }
                  if (Px) {
                    var fx = (0, Sx.s)(2 * Zx, xx.x),
                      cx = (0, Sx.s)(jx / 2, xx.y);
                    return nx(nx({}, xx), {}, {
                      x: fx(rx),
                      y: cx(rx)
                    })
                  }
                  return nx(nx({}, xx), {}, {
                    x: xx.x,
                    y: xx.y
                  })
                }));
              return Hx.renderCurveStatically(fx, xx, Ex)
            }
            var cx, Tx = (0, Sx.s)(0, Gx)(rx);
            if (ox) {
              var px = "".concat(ox).split(/[,\s]+/gim).map((function(xx) {
                return parseFloat(xx)
              }));
              cx = Hx.getStrokeDasharray(Tx, Gx, px)
            } else cx = Hx.generateSimpleStrokeDasharray(Gx, Tx);
            return Hx.renderCurveStatically(Bx, xx, Ex, {
              strokeDasharray: cx
            })
          }))
        }
      }, {
        key: "renderCurve",
        value: function(xx, Ex) {
          var Hx = this.props,
            Kx = Hx.points,
            rx = Hx.isAnimationActive,
            vx = this.state,
            Bx = vx.prevPoints,
            ox = vx.totalLength;
          return rx && Kx && Kx.length && (!Bx && ox > 0 || !Tx()(Bx, Kx)) ? this.renderCurveWithAnimation(xx, Ex) : this.renderCurveStatically(Kx, xx, Ex)
        }
      }, {
        key: "render",
        value: function() {
          var xx, Ex = this.props,
            Hx = Ex.hide,
            rx = Ex.dot,
            vx = Ex.points,
            Bx = Ex.className,
            ox = Ex.xAxis,
            cx = Ex.yAxis,
            Tx = Ex.top,
            hx = Ex.left,
            Px = Ex.width,
            Yx = Ex.height,
            Sx = Ex.isAnimationActive,
            Gx = Ex.id;
          if (Hx || !vx || !vx.length) return null;
          var ux = this.state.isAnimationFinished,
            ax = 1 === vx.length,
            Rx = (0, px.e)("recharts-line", Bx),
            tx = ox && ox.allowDataOverflow,
            Ax = cx && cx.allowDataOverflow,
            bx = tx || Ax,
            Qx = fx()(Gx) ? this.id : Gx,
            nx = null !== (xx = (0, dx.e)(rx, !1)) && void 0 !== xx ? xx : {
              r: 3,
              strokeWidth: 2
            },
            wx = nx.r,
            Dx = void 0 === wx ? 3 : wx,
            Fx = nx.strokeWidth,
            Xx = void 0 === Fx ? 2 : Fx,
            qx = ((0, dx.r)(rx) ? rx : {}).clipDot,
            gx = void 0 === qx || qx,
            Vx = 2 * Dx + Xx;
          return Kx.createElement(Zx.c, {
            className: Rx
          }, tx || Ax ? Kx.createElement("defs", null, Kx.createElement("clipPath", {
            id: "clipPath-".concat(Qx)
          }, Kx.createElement("rect", {
            x: tx ? hx : hx - Px / 2,
            y: Ax ? Tx : Tx - Yx / 2,
            width: tx ? Px : 2 * Px,
            height: Ax ? Yx : 2 * Yx
          })), !gx && Kx.createElement("clipPath", {
            id: "clipPath-dots-".concat(Qx)
          }, Kx.createElement("rect", {
            x: hx - Vx / 2,
            y: Tx - Vx / 2,
            width: Px + Vx,
            height: Yx + Vx
          }))) : null, !ax && this.renderCurve(bx, Qx), this.renderErrorBar(bx, Qx), (ax || rx) && this.renderDots(bx, gx, Qx), (!Sx || ux) && jx.c.renderCallByParent(this.props, vx))
        }
      }], ox = [{
        key: "getDerivedStateFromProps",
        value: function(xx, Ex) {
          return xx.animationId !== Ex.prevAnimationId ? {
            prevAnimationId: xx.animationId,
            curPoints: xx.points,
            prevPoints: Ex.curPoints
          } : xx.points !== Ex.curPoints ? {
            curPoints: xx.points
          } : null
        }
      }, {
        key: "repeat",
        value: function(xx, Ex) {
          for (var Hx = xx.length % 2 !== 0 ? [].concat(wx(xx), [0]) : xx, Kx = [], rx = 0; rx < Ex; ++rx) Kx = [].concat(wx(Kx), wx(Hx));
          return Kx
        }
      }, {
        key: "renderDotItem",
        value: function(xx, Ex) {
          var Hx;
          if (Kx.isValidElement(xx)) Hx = Kx.cloneElement(xx, Ex);
          else if (Bx()(xx)) Hx = xx(Ex);
          else {
            var rx = Ex.key,
              vx = Ax(Ex, Rx),
              ox = (0, px.e)("recharts-line-dot", "boolean" !== typeof xx ? xx.className : "");
            Hx = Kx.createElement(Px.c, bx({
              key: rx
            }, vx, {
              className: ox
            }))
          }
          return Hx
        }
      }], vx && Fx(Hx.prototype, vx), ox && Fx(Hx, ox), Object.defineProperty(Hx, "prototype", {
        writable: !1
      }), Hx;
      var Hx, vx, ox
    }(Kx.PureComponent);
    Ix(yx, "displayName", "Line"), Ix(yx, "defaultProps", {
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
      isAnimationActive: !Gx.e.isSsr,
      animateNewValues: !0,
      animationBegin: 0,
      animationDuration: 1500,
      animationEasing: "ease",
      hide: !1,
      label: !1
    }), Ix(yx, "getComposedData", (function(xx) {
      var Ex = xx.props,
        Hx = xx.xAxis,
        Kx = xx.yAxis,
        rx = xx.xAxisTicks,
        vx = xx.yAxisTicks,
        Bx = xx.dataKey,
        ox = xx.bandSize,
        cx = xx.displayedData,
        Tx = xx.offset,
        px = Ex.layout;
      return nx({
        points: cx.map((function(xx, Ex) {
          var cx = (0, ux.bb)(xx, Bx);
          return "horizontal" === px ? {
            x: (0, ux.A)({
              axis: Hx,
              ticks: rx,
              bandSize: ox,
              entry: xx,
              index: Ex
            }),
            y: fx()(cx) ? null : Kx.scale(cx),
            value: cx,
            payload: xx
          } : {
            x: fx()(cx) ? null : Hx.scale(cx),
            y: (0, ux.A)({
              axis: Kx,
              ticks: vx,
              bandSize: ox,
              entry: xx,
              index: Ex
            }),
            value: cx,
            payload: xx
          }
        })),
        layout: px
      }, Tx)
    }))
  },
  8677: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Xx
    });
    var Kx = Hx(76),
      rx = Hx(7632),
      vx = Hx.n(rx),
      Bx = Hx(8681),
      ox = Hx.n(Bx),
      fx = Hx(7440),
      cx = Hx(8334),
      Tx = Hx(8583),
      px = Hx(8589),
      hx = Hx(7519),
      Px = Hx(8591),
      Zx = Hx(7788),
      jx = Hx(7791),
      Yx = Hx(8693);

    function Sx(xx) {
      return Sx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, Sx(xx)
    }

    function dx(xx, Ex) {
      for (var Hx = 0; Hx < Ex.length; Hx++) {
        var Kx = Ex[Hx];
        Kx.enumerable = Kx.enumerable || !1, Kx.configurable = !0, "value" in Kx && (Kx.writable = !0), Object.defineProperty(xx, Qx(Kx.key), Kx)
      }
    }

    function Gx(xx, Ex, Hx) {
      return Ex = ax(Ex),
        function(xx, Ex) {
          if (Ex && ("object" === Sx(Ex) || "function" === typeof Ex)) return Ex;
          if (void 0 !== Ex) throw new TypeError("Derived constructors may only return object or undefined");
          return function(xx) {
            if (void 0 === xx) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return xx
          }(xx)
        }(xx, ux() ? Reflect.construct(Ex, Hx || [], ax(xx).constructor) : Ex.apply(xx, Hx))
    }

    function ux() {
      try {
        var xx = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (xx) {}
      return (ux = function() {
        return !!xx
      })()
    }

    function ax(xx) {
      return ax = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(xx) {
        return xx.__proto__ || Object.getPrototypeOf(xx)
      }, ax(xx)
    }

    function Rx(xx, Ex) {
      return Rx = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(xx, Ex) {
        return xx.__proto__ = Ex, xx
      }, Rx(xx, Ex)
    }

    function tx(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function Ax(xx) {
      for (var Ex = 1; Ex < arguments.length; Ex++) {
        var Hx = null != arguments[Ex] ? arguments[Ex] : {};
        Ex % 2 ? tx(Object(Hx), !0).forEach((function(Ex) {
          bx(xx, Ex, Hx[Ex])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : tx(Object(Hx)).forEach((function(Ex) {
          Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
        }))
      }
      return xx
    }

    function bx(xx, Ex, Hx) {
      return (Ex = Qx(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }

    function Qx(xx) {
      var Ex = function(xx, Ex) {
        if ("object" != Sx(xx) || !xx) return xx;
        var Hx = xx[Symbol.toPrimitive];
        if (void 0 !== Hx) {
          var Kx = Hx.call(xx, Ex || "default");
          if ("object" != Sx(Kx)) return Kx;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Ex ? String : Number)(xx)
      }(xx, "string");
      return "symbol" == Sx(Ex) ? Ex : Ex + ""
    }

    function nx(xx, Ex) {
      return function(xx) {
        if (Array.isArray(xx)) return xx
      }(xx) || function(xx, Ex) {
        var Hx = null == xx ? null : "undefined" != typeof Symbol && xx[Symbol.iterator] || xx["@@iterator"];
        if (null != Hx) {
          var Kx, rx, vx, Bx, ox = [],
            fx = !0,
            cx = !1;
          try {
            if (vx = (Hx = Hx.call(xx)).next, 0 === Ex) {
              if (Object(Hx) !== Hx) return;
              fx = !1
            } else
              for (; !(fx = (Kx = vx.call(Hx)).done) && (ox.push(Kx.value), ox.length !== Ex); fx = !0);
          } catch (xx) {
            cx = !0, rx = xx
          } finally {
            try {
              if (!fx && null != Hx.return && (Bx = Hx.return(), Object(Bx) !== Bx)) return
            } finally {
              if (cx) throw rx
            }
          }
          return ox
        }
      }(xx, Ex) || function(xx, Ex) {
        if (!xx) return;
        if ("string" === typeof xx) return wx(xx, Ex);
        var Hx = Object.prototype.toString.call(xx).slice(8, -1);
        "Object" === Hx && xx.constructor && (Hx = xx.constructor.name);
        if ("Map" === Hx || "Set" === Hx) return Array.from(xx);
        if ("Arguments" === Hx || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Hx)) return wx(xx, Ex)
      }(xx, Ex) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function wx(xx, Ex) {
      (null == Ex || Ex > xx.length) && (Ex = xx.length);
      for (var Hx = 0, Kx = new Array(Ex); Hx < Ex; Hx++) Kx[Hx] = xx[Hx];
      return Kx
    }

    function Dx() {
      return Dx = Object.assign ? Object.assign.bind() : function(xx) {
        for (var Ex = 1; Ex < arguments.length; Ex++) {
          var Hx = arguments[Ex];
          for (var Kx in Hx) Object.prototype.hasOwnProperty.call(Hx, Kx) && (xx[Kx] = Hx[Kx])
        }
        return xx
      }, Dx.apply(this, arguments)
    }

    function Fx(xx) {
      var Ex = xx.x,
        Hx = xx.y,
        rx = xx.segment,
        Bx = xx.xAxisId,
        Sx = xx.yAxisId,
        dx = xx.shape,
        Gx = xx.className,
        ux = xx.alwaysShow,
        ax = (0, Yx.m)(),
        Rx = (0, Yx.t)(Bx),
        tx = (0, Yx.u)(Sx),
        bx = (0, Yx.q)();
      if (!ax || !bx) return null;
      (0, Zx.c)(void 0 === ux, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
      var Qx = function(xx, Ex, Hx, Kx, rx, vx, Bx, fx, cx) {
        var Tx = rx.x,
          hx = rx.y,
          Px = rx.width,
          Zx = rx.height;
        if (Hx) {
          var jx = cx.y,
            Yx = xx.y.apply(jx, {
              position: vx
            });
          if ((0, px.e)(cx, "discard") && !xx.y.isInRange(Yx)) return null;
          var Sx = [{
            x: Tx + Px,
            y: Yx
          }, {
            x: Tx,
            y: Yx
          }];
          return "left" === fx ? Sx.reverse() : Sx
        }
        if (Ex) {
          var dx = cx.x,
            Gx = xx.x.apply(dx, {
              position: vx
            });
          if ((0, px.e)(cx, "discard") && !xx.x.isInRange(Gx)) return null;
          var ux = [{
            x: Gx,
            y: hx + Zx
          }, {
            x: Gx,
            y: hx
          }];
          return "top" === Bx ? ux.reverse() : ux
        }
        if (Kx) {
          var ax = cx.segment.map((function(Ex) {
            return xx.apply(Ex, {
              position: vx
            })
          }));
          return (0, px.e)(cx, "discard") && ox()(ax, (function(Ex) {
            return !xx.isInRange(Ex)
          })) ? null : ax
        }
        return null
      }((0, Px.e)({
        x: Rx.scale,
        y: tx.scale
      }), (0, hx.y)(Ex), (0, hx.y)(Hx), rx && 2 === rx.length, bx, xx.position, Rx.orientation, tx.orientation, xx);
      if (!Qx) return null;
      var wx = nx(Qx, 2),
        Fx = wx[0],
        Xx = Fx.x,
        qx = Fx.y,
        gx = wx[1],
        Vx = gx.x,
        Ix = gx.y,
        lx = Ax(Ax({
          clipPath: (0, px.e)(xx, "hidden") ? "url(#".concat(ax, ")") : void 0
        }, (0, jx.e)(xx, !0)), {}, {
          x1: Xx,
          y1: qx,
          x2: Vx,
          y2: Ix
        });
      return Kx.createElement(cx.c, {
        className: (0, fx.e)("recharts-reference-line", Gx)
      }, function(xx, Ex) {
        return Kx.isValidElement(xx) ? Kx.cloneElement(xx, Ex) : vx()(xx) ? xx(Ex) : Kx.createElement("line", Dx({}, Ex, {
          className: "recharts-reference-line-line"
        }))
      }(dx, lx), Tx.d.renderCallByParent(xx, (0, Px.n)({
        x1: Xx,
        y1: qx,
        x2: Vx,
        y2: Ix
      })))
    }
    var Xx = function(xx) {
      function Ex() {
        return function(xx, Ex) {
          if (!(xx instanceof Ex)) throw new TypeError("Cannot call a class as a function")
        }(this, Ex), Gx(this, Ex, arguments)
      }
      return function(xx, Ex) {
        if ("function" !== typeof Ex && null !== Ex) throw new TypeError("Super expression must either be null or a function");
        xx.prototype = Object.create(Ex && Ex.prototype, {
          constructor: {
            value: xx,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(xx, "prototype", {
          writable: !1
        }), Ex && Rx(xx, Ex)
      }(Ex, xx), Hx = Ex, (rx = [{
        key: "render",
        value: function() {
          return Kx.createElement(Fx, this.props)
        }
      }]) && dx(Hx.prototype, rx), vx && dx(Hx, vx), Object.defineProperty(Hx, "prototype", {
        writable: !1
      }), Hx;
      var Hx, rx, vx
    }(Kx.Component);
    bx(Xx, "displayName", "ReferenceLine"), bx(Xx, "defaultProps", {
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
  8750: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => dx
    });
    var Kx = Hx(76),
      rx = Hx(7440),
      vx = Hx(8693),
      Bx = Hx(8752),
      ox = Hx(8499);

    function fx(xx) {
      return fx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, fx(xx)
    }

    function cx(xx, Ex) {
      for (var Hx = 0; Hx < Ex.length; Hx++) {
        var Kx = Ex[Hx];
        Kx.enumerable = Kx.enumerable || !1, Kx.configurable = !0, "value" in Kx && (Kx.writable = !0), Object.defineProperty(xx, jx(Kx.key), Kx)
      }
    }

    function Tx(xx, Ex, Hx) {
      return Ex = hx(Ex),
        function(xx, Ex) {
          if (Ex && ("object" === fx(Ex) || "function" === typeof Ex)) return Ex;
          if (void 0 !== Ex) throw new TypeError("Derived constructors may only return object or undefined");
          return function(xx) {
            if (void 0 === xx) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return xx
          }(xx)
        }(xx, px() ? Reflect.construct(Ex, Hx || [], hx(xx).constructor) : Ex.apply(xx, Hx))
    }

    function px() {
      try {
        var xx = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (xx) {}
      return (px = function() {
        return !!xx
      })()
    }

    function hx(xx) {
      return hx = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(xx) {
        return xx.__proto__ || Object.getPrototypeOf(xx)
      }, hx(xx)
    }

    function Px(xx, Ex) {
      return Px = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(xx, Ex) {
        return xx.__proto__ = Ex, xx
      }, Px(xx, Ex)
    }

    function Zx(xx, Ex, Hx) {
      return (Ex = jx(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }

    function jx(xx) {
      var Ex = function(xx, Ex) {
        if ("object" != fx(xx) || !xx) return xx;
        var Hx = xx[Symbol.toPrimitive];
        if (void 0 !== Hx) {
          var Kx = Hx.call(xx, Ex || "default");
          if ("object" != fx(Kx)) return Kx;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Ex ? String : Number)(xx)
      }(xx, "string");
      return "symbol" == fx(Ex) ? Ex : Ex + ""
    }

    function Yx() {
      return Yx = Object.assign ? Object.assign.bind() : function(xx) {
        for (var Ex = 1; Ex < arguments.length; Ex++) {
          var Hx = arguments[Ex];
          for (var Kx in Hx) Object.prototype.hasOwnProperty.call(Hx, Kx) && (xx[Kx] = Hx[Kx])
        }
        return xx
      }, Yx.apply(this, arguments)
    }

    function Sx(xx) {
      var Ex = xx.xAxisId,
        Hx = (0, vx.j)(),
        fx = (0, vx.f)(),
        cx = (0, vx.t)(Ex);
      return null == cx ? null : Kx.createElement(Bx.d, Yx({}, cx, {
        className: (0, rx.e)("recharts-".concat(cx.axisType, " ").concat(cx.axisType), cx.className),
        viewBox: {
          x: 0,
          y: 0,
          width: Hx,
          height: fx
        },
        ticksGenerator: function(xx) {
          return (0, ox.T)(xx, !0)
        }
      }))
    }
    var dx = function(xx) {
      function Ex() {
        return function(xx, Ex) {
          if (!(xx instanceof Ex)) throw new TypeError("Cannot call a class as a function")
        }(this, Ex), Tx(this, Ex, arguments)
      }
      return function(xx, Ex) {
        if ("function" !== typeof Ex && null !== Ex) throw new TypeError("Super expression must either be null or a function");
        xx.prototype = Object.create(Ex && Ex.prototype, {
          constructor: {
            value: xx,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(xx, "prototype", {
          writable: !1
        }), Ex && Px(xx, Ex)
      }(Ex, xx), Hx = Ex, (rx = [{
        key: "render",
        value: function() {
          return Kx.createElement(Sx, this.props)
        }
      }]) && cx(Hx.prototype, rx), vx && cx(Hx, vx), Object.defineProperty(Hx, "prototype", {
        writable: !1
      }), Hx;
      var Hx, rx, vx
    }(Kx.Component);
    Zx(dx, "displayName", "XAxis"), Zx(dx, "defaultProps", {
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
  8759: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => dx
    });
    var Kx = Hx(76),
      rx = Hx(7440),
      vx = Hx(8693),
      Bx = Hx(8752),
      ox = Hx(8499);

    function fx(xx) {
      return fx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, fx(xx)
    }

    function cx(xx, Ex) {
      for (var Hx = 0; Hx < Ex.length; Hx++) {
        var Kx = Ex[Hx];
        Kx.enumerable = Kx.enumerable || !1, Kx.configurable = !0, "value" in Kx && (Kx.writable = !0), Object.defineProperty(xx, jx(Kx.key), Kx)
      }
    }

    function Tx(xx, Ex, Hx) {
      return Ex = hx(Ex),
        function(xx, Ex) {
          if (Ex && ("object" === fx(Ex) || "function" === typeof Ex)) return Ex;
          if (void 0 !== Ex) throw new TypeError("Derived constructors may only return object or undefined");
          return function(xx) {
            if (void 0 === xx) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return xx
          }(xx)
        }(xx, px() ? Reflect.construct(Ex, Hx || [], hx(xx).constructor) : Ex.apply(xx, Hx))
    }

    function px() {
      try {
        var xx = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (xx) {}
      return (px = function() {
        return !!xx
      })()
    }

    function hx(xx) {
      return hx = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(xx) {
        return xx.__proto__ || Object.getPrototypeOf(xx)
      }, hx(xx)
    }

    function Px(xx, Ex) {
      return Px = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(xx, Ex) {
        return xx.__proto__ = Ex, xx
      }, Px(xx, Ex)
    }

    function Zx(xx, Ex, Hx) {
      return (Ex = jx(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }

    function jx(xx) {
      var Ex = function(xx, Ex) {
        if ("object" != fx(xx) || !xx) return xx;
        var Hx = xx[Symbol.toPrimitive];
        if (void 0 !== Hx) {
          var Kx = Hx.call(xx, Ex || "default");
          if ("object" != fx(Kx)) return Kx;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Ex ? String : Number)(xx)
      }(xx, "string");
      return "symbol" == fx(Ex) ? Ex : Ex + ""
    }

    function Yx() {
      return Yx = Object.assign ? Object.assign.bind() : function(xx) {
        for (var Ex = 1; Ex < arguments.length; Ex++) {
          var Hx = arguments[Ex];
          for (var Kx in Hx) Object.prototype.hasOwnProperty.call(Hx, Kx) && (xx[Kx] = Hx[Kx])
        }
        return xx
      }, Yx.apply(this, arguments)
    }
    var Sx = function(xx) {
        var Ex = xx.yAxisId,
          Hx = (0, vx.j)(),
          fx = (0, vx.f)(),
          cx = (0, vx.u)(Ex);
        return null == cx ? null : Kx.createElement(Bx.d, Yx({}, cx, {
          className: (0, rx.e)("recharts-".concat(cx.axisType, " ").concat(cx.axisType), cx.className),
          viewBox: {
            x: 0,
            y: 0,
            width: Hx,
            height: fx
          },
          ticksGenerator: function(xx) {
            return (0, ox.T)(xx, !0)
          }
        }))
      },
      dx = function(xx) {
        function Ex() {
          return function(xx, Ex) {
            if (!(xx instanceof Ex)) throw new TypeError("Cannot call a class as a function")
          }(this, Ex), Tx(this, Ex, arguments)
        }
        return function(xx, Ex) {
          if ("function" !== typeof Ex && null !== Ex) throw new TypeError("Super expression must either be null or a function");
          xx.prototype = Object.create(Ex && Ex.prototype, {
            constructor: {
              value: xx,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(xx, "prototype", {
            writable: !1
          }), Ex && Px(xx, Ex)
        }(Ex, xx), Hx = Ex, (rx = [{
          key: "render",
          value: function() {
            return Kx.createElement(Sx, this.props)
          }
        }]) && cx(Hx.prototype, rx), vx && cx(Hx, vx), Object.defineProperty(Hx, "prototype", {
          writable: !1
        }), Hx;
        var Hx, rx, vx
      }(Kx.Component);
    Zx(dx, "displayName", "YAxis"), Zx(dx, "defaultProps", {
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
  8755: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => jx
    });
    var Kx = Hx(7632),
      rx = Hx.n(Kx),
      vx = Hx(7519),
      Bx = Hx(8491),
      ox = Hx(8340),
      fx = Hx(8591);

    function cx(xx, Ex, Hx) {
      if (Ex < 1) return [];
      if (1 === Ex && void 0 === Hx) return xx;
      for (var Kx = [], rx = 0; rx < xx.length; rx += Ex) {
        if (void 0 !== Hx && !0 !== Hx(xx[rx])) return;
        Kx.push(xx[rx])
      }
      return Kx
    }

    function Tx(xx, Ex, Hx, Kx, rx) {
      if (xx * Ex < xx * Kx || xx * Ex > xx * rx) return !1;
      var vx = Hx();
      return xx * (Ex - xx * vx / 2 - Kx) >= 0 && xx * (Ex + xx * vx / 2 - rx) <= 0
    }

    function px(xx) {
      return px = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, px(xx)
    }

    function hx(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function Px(xx) {
      for (var Ex = 1; Ex < arguments.length; Ex++) {
        var Hx = null != arguments[Ex] ? arguments[Ex] : {};
        Ex % 2 ? hx(Object(Hx), !0).forEach((function(Ex) {
          Zx(xx, Ex, Hx[Ex])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : hx(Object(Hx)).forEach((function(Ex) {
          Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
        }))
      }
      return xx
    }

    function Zx(xx, Ex, Hx) {
      return (Ex = function(xx) {
        var Ex = function(xx, Ex) {
          if ("object" != px(xx) || !xx) return xx;
          var Hx = xx[Symbol.toPrimitive];
          if (void 0 !== Hx) {
            var Kx = Hx.call(xx, Ex || "default");
            if ("object" != px(Kx)) return Kx;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Ex ? String : Number)(xx)
        }(xx, "string");
        return "symbol" == px(Ex) ? Ex : Ex + ""
      }(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }

    function jx(xx, Ex, Hx) {
      var Kx = xx.zp,
        px = xx.ticks,
        hx = xx.viewBox,
        Zx = xx.minTickGap,
        jx = xx.orientation,
        Yx = xx.interval,
        Sx = xx.tickFormatter,
        dx = xx.unit,
        Gx = xx.angle;
      if (!px || !px.length || !Kx) return [];
      if ((0, vx.B)(Yx) || ox.e.isSsr) return function(xx, Ex) {
        return cx(xx, Ex + 1)
      }(px, "number" === typeof Yx && (0, vx.B)(Yx) ? Yx : 0);
      var ux = [],
        ax = "top" === jx || "bottom" === jx ? "width" : "height",
        Rx = dx && "width" === ax ? (0, Bx.d)(dx, {
          fontSize: Ex,
          letterSpacing: Hx
        }) : {
          width: 0,
          height: 0
        },
        tx = function(xx, Kx) {
          var vx = rx()(Sx) ? Sx(xx.value, Kx) : xx.value;
          return "width" === ax ? function(xx, Ex, Hx) {
            var Kx = {
              width: xx.width + Ex.width,
              height: xx.height + Ex.height
            };
            return (0, fx.j)(Kx, Hx)
          }((0, Bx.d)(vx, {
            fontSize: Ex,
            letterSpacing: Hx
          }), Rx, Gx) : (0, Bx.d)(vx, {
            fontSize: Ex,
            letterSpacing: Hx
          })[ax]
        },
        Ax = px.length >= 2 ? (0, vx.H)(px[1].coordinate - px[0].coordinate) : 1,
        bx = function(xx, Ex, Hx) {
          var Kx = "width" === Hx,
            rx = xx.x,
            vx = xx.y,
            Bx = xx.width,
            ox = xx.height;
          return 1 === Ex ? {
            start: Kx ? rx : vx,
            end: Kx ? rx + Bx : vx + ox
          } : {
            start: Kx ? rx + Bx : vx + ox,
            end: Kx ? rx : vx
          }
        }(hx, Ax, ax);
      return "equidistantPreserveStart" === Yx ? function(xx, Ex, Hx, Kx, rx) {
        for (var vx, Bx = (Kx || []).slice(), ox = Ex.start, fx = Ex.end, px = 0, hx = 1, Px = ox, Zx = function() {
            var Ex = null === Kx || void 0 === Kx ? void 0 : Kx[px];
            if (void 0 === Ex) return {
              v: cx(Kx, hx)
            };
            var vx, Bx = px,
              Zx = function() {
                return void 0 === vx && (vx = Hx(Ex, Bx)), vx
              },
              jx = Ex.coordinate,
              Yx = 0 === px || Tx(xx, jx, Zx, Px, fx);
            Yx || (px = 0, Px = ox, hx += 1), Yx && (Px = jx + xx * (Zx() / 2 + rx), px += hx)
          }; hx <= Bx.length;)
          if (vx = Zx()) return vx.v;
        return []
      }(Ax, bx, tx, px, Zx) : (ux = "preserveStart" === Yx || "preserveStartEnd" === Yx ? function(xx, Ex, Hx, Kx, rx, vx) {
        var Bx = (Kx || []).slice(),
          ox = Bx.length,
          fx = Ex.start,
          cx = Ex.end;
        if (vx) {
          var px = Kx[ox - 1],
            hx = Hx(px, ox - 1),
            Zx = xx * (px.coordinate + xx * hx / 2 - cx);
          Bx[ox - 1] = px = Px(Px({}, px), {}, {
            tickCoord: Zx > 0 ? px.coordinate - Zx * xx : px.coordinate
          }), Tx(xx, px.tickCoord, (function() {
            return hx
          }), fx, cx) && (cx = px.tickCoord - xx * (hx / 2 + rx), Bx[ox - 1] = Px(Px({}, px), {}, {
            isShow: !0
          }))
        }
        for (var jx = vx ? ox - 1 : ox, Yx = function(Ex) {
            var Kx, vx = Bx[Ex],
              ox = function() {
                return void 0 === Kx && (Kx = Hx(vx, Ex)), Kx
              };
            if (0 === Ex) {
              var px = xx * (vx.coordinate - xx * ox() / 2 - fx);
              Bx[Ex] = vx = Px(Px({}, vx), {}, {
                tickCoord: px < 0 ? vx.coordinate - px * xx : vx.coordinate
              })
            } else Bx[Ex] = vx = Px(Px({}, vx), {}, {
              tickCoord: vx.coordinate
            });
            Tx(xx, vx.tickCoord, ox, fx, cx) && (fx = vx.tickCoord + xx * (ox() / 2 + rx), Bx[Ex] = Px(Px({}, vx), {}, {
              isShow: !0
            }))
          }, Sx = 0; Sx < jx; Sx++) Yx(Sx);
        return Bx
      }(Ax, bx, tx, px, Zx, "preserveStartEnd" === Yx) : function(xx, Ex, Hx, Kx, rx) {
        for (var vx = (Kx || []).slice(), Bx = vx.length, ox = Ex.start, fx = Ex.end, cx = function(Ex) {
            var Kx, cx = vx[Ex],
              px = function() {
                return void 0 === Kx && (Kx = Hx(cx, Ex)), Kx
              };
            if (Ex === Bx - 1) {
              var hx = xx * (cx.coordinate + xx * px() / 2 - fx);
              vx[Ex] = cx = Px(Px({}, cx), {}, {
                tickCoord: hx > 0 ? cx.coordinate - hx * xx : cx.coordinate
              })
            } else vx[Ex] = cx = Px(Px({}, cx), {}, {
              tickCoord: cx.coordinate
            });
            Tx(xx, cx.tickCoord, px, ox, fx) && (fx = cx.tickCoord - xx * (px() / 2 + rx), vx[Ex] = Px(Px({}, cx), {}, {
              isShow: !0
            }))
          }, px = Bx - 1; px >= 0; px--) cx(px);
        return vx
      }(Ax, bx, tx, px, Zx), ux.filter((function(xx) {
        return xx.isShow
      })))
    }
  },
  8777: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => fx
    });
    var Kx = Hx(7823),
      rx = Hx(8623),
      vx = Hx(8750),
      Bx = Hx(8759),
      ox = Hx(8591),
      fx = (0, Kx.c)({
        chartName: "BarChart",
        GraphicalChild: rx.e,
        defaultTooltipEventType: "axis",
        validateTooltipEventTypes: ["axis", "item"],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: vx.e
        }, {
          axisType: "yAxis",
          AxisComp: Bx.e
        }],
        formatAxisMap: ox.f
      })
  },
  7821: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => rE
    });
    var Kx = Hx(7823),
      rx = Hx(8734),
      vx = Hx(8623),
      Bx = Hx(8741),
      ox = Hx(76),
      fx = Hx(8484),
      cx = Hx(7779),
      Tx = Hx.n(cx),
      px = Hx(8555),
      hx = Hx.n(px),
      Px = Hx(7632),
      Zx = Hx.n(Px),
      jx = Hx(7440),
      Yx = Hx(8334),
      Sx = Hx(8634),
      dx = Hx(7791),
      Gx = Hx(8340);

    function ux(xx) {
      return ux = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, ux(xx)
    }

    function ax(xx, Ex) {
      for (var Hx = 0; Hx < Ex.length; Hx++) {
        var Kx = Ex[Hx];
        Kx.enumerable = Kx.enumerable || !1, Kx.configurable = !0, "value" in Kx && (Kx.writable = !0), Object.defineProperty(xx, nx(Kx.key), Kx)
      }
    }

    function Rx(xx, Ex, Hx) {
      return Ex = Ax(Ex),
        function(xx, Ex) {
          if (Ex && ("object" === ux(Ex) || "function" === typeof Ex)) return Ex;
          if (void 0 !== Ex) throw new TypeError("Derived constructors may only return object or undefined");
          return function(xx) {
            if (void 0 === xx) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return xx
          }(xx)
        }(xx, tx() ? Reflect.construct(Ex, Hx || [], Ax(xx).constructor) : Ex.apply(xx, Hx))
    }

    function tx() {
      try {
        var xx = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (xx) {}
      return (tx = function() {
        return !!xx
      })()
    }

    function Ax(xx) {
      return Ax = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(xx) {
        return xx.__proto__ || Object.getPrototypeOf(xx)
      }, Ax(xx)
    }

    function bx(xx, Ex) {
      return bx = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(xx, Ex) {
        return xx.__proto__ = Ex, xx
      }, bx(xx, Ex)
    }

    function Qx(xx, Ex, Hx) {
      return (Ex = nx(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }

    function nx(xx) {
      var Ex = function(xx, Ex) {
        if ("object" != ux(xx) || !xx) return xx;
        var Hx = xx[Symbol.toPrimitive];
        if (void 0 !== Hx) {
          var Kx = Hx.call(xx, Ex || "default");
          if ("object" != ux(Kx)) return Kx;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Ex ? String : Number)(xx)
      }(xx, "string");
      return "symbol" == ux(Ex) ? Ex : Ex + ""
    }
    var wx = function(xx) {
      function Ex() {
        return function(xx, Ex) {
          if (!(xx instanceof Ex)) throw new TypeError("Cannot call a class as a function")
        }(this, Ex), Rx(this, Ex, arguments)
      }
      return function(xx, Ex) {
        if ("function" !== typeof Ex && null !== Ex) throw new TypeError("Super expression must either be null or a function");
        xx.prototype = Object.create(Ex && Ex.prototype, {
          constructor: {
            value: xx,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(xx, "prototype", {
          writable: !1
        }), Ex && bx(xx, Ex)
      }(Ex, xx), Hx = Ex, (Kx = [{
        key: "render",
        value: function() {
          return null
        }
      }]) && ax(Hx.prototype, Kx), rx && ax(Hx, rx), Object.defineProperty(Hx, "prototype", {
        writable: !1
      }), Hx;
      var Hx, Kx, rx
    }(ox.Component);
    Qx(wx, "displayName", "ZAxis"), Qx(wx, "defaultProps", {
      zAxisId: 0,
      range: [64, 64],
      scale: "auto",
      type: "number"
    });
    var Dx = Hx(8726),
      Fx = Hx(8569),
      Xx = Hx(8628),
      qx = Hx(7519),
      gx = Hx(8499),
      Vx = Hx(7818),
      Ix = Hx(8417),
      lx = Hx(8646),
      yx = ["option", "isActive"];

    function Ux() {
      return Ux = Object.assign ? Object.assign.bind() : function(xx) {
        for (var Ex = 1; Ex < arguments.length; Ex++) {
          var Hx = arguments[Ex];
          for (var Kx in Hx) Object.prototype.hasOwnProperty.call(Hx, Kx) && (xx[Kx] = Hx[Kx])
        }
        return xx
      }, Ux.apply(this, arguments)
    }

    function kx(xx, Ex) {
      if (null == xx) return {};
      var Hx, Kx, rx = function(xx, Ex) {
        if (null == xx) return {};
        var Hx = {};
        for (var Kx in xx)
          if (Object.prototype.hasOwnProperty.call(xx, Kx)) {
            if (Ex.indexOf(Kx) >= 0) continue;
            Hx[Kx] = xx[Kx]
          } return Hx
      }(xx, Ex);
      if (Object.getOwnPropertySymbols) {
        var vx = Object.getOwnPropertySymbols(xx);
        for (Kx = 0; Kx < vx.length; Kx++) Hx = vx[Kx], Ex.indexOf(Hx) >= 0 || Object.prototype.propertyIsEnumerable.call(xx, Hx) && (rx[Hx] = xx[Hx])
      }
      return rx
    }

    function Mx(xx) {
      var Ex = xx.option,
        Hx = xx.isActive,
        Kx = kx(xx, yx);
      return "string" === typeof Ex ? ox.createElement(lx.b, Ux({
        option: ox.createElement(Ix.d, Ux({
          type: Ex
        }, Kx)),
        isActive: Hx,
        shapeType: "symbols"
      }, Kx)) : ox.createElement(lx.b, Ux({
        option: Ex,
        isActive: Hx,
        shapeType: "symbols"
      }, Kx))
    }

    function Jx(xx) {
      return Jx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, Jx(xx)
    }

    function ex() {
      return ex = Object.assign ? Object.assign.bind() : function(xx) {
        for (var Ex = 1; Ex < arguments.length; Ex++) {
          var Hx = arguments[Ex];
          for (var Kx in Hx) Object.prototype.hasOwnProperty.call(Hx, Kx) && (xx[Kx] = Hx[Kx])
        }
        return xx
      }, ex.apply(this, arguments)
    }

    function mx(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function Lx(xx) {
      for (var Ex = 1; Ex < arguments.length; Ex++) {
        var Hx = null != arguments[Ex] ? arguments[Ex] : {};
        Ex % 2 ? mx(Object(Hx), !0).forEach((function(Ex) {
          Cx(xx, Ex, Hx[Ex])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : mx(Object(Hx)).forEach((function(Ex) {
          Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
        }))
      }
      return xx
    }

    function Ox(xx, Ex) {
      for (var Hx = 0; Hx < Ex.length; Hx++) {
        var Kx = Ex[Hx];
        Kx.enumerable = Kx.enumerable || !1, Kx.configurable = !0, "value" in Kx && (Kx.writable = !0), Object.defineProperty(xx, sx(Kx.key), Kx)
      }
    }

    function Wx(xx, Ex, Hx) {
      return Ex = zx(Ex),
        function(xx, Ex) {
          if (Ex && ("object" === Jx(Ex) || "function" === typeof Ex)) return Ex;
          if (void 0 !== Ex) throw new TypeError("Derived constructors may only return object or undefined");
          return function(xx) {
            if (void 0 === xx) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return xx
          }(xx)
        }(xx, ix() ? Reflect.construct(Ex, Hx || [], zx(xx).constructor) : Ex.apply(xx, Hx))
    }

    function ix() {
      try {
        var xx = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (xx) {}
      return (ix = function() {
        return !!xx
      })()
    }

    function zx(xx) {
      return zx = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(xx) {
        return xx.__proto__ || Object.getPrototypeOf(xx)
      }, zx(xx)
    }

    function Nx(xx, Ex) {
      return Nx = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(xx, Ex) {
        return xx.__proto__ = Ex, xx
      }, Nx(xx, Ex)
    }

    function Cx(xx, Ex, Hx) {
      return (Ex = sx(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }

    function sx(xx) {
      var Ex = function(xx, Ex) {
        if ("object" != Jx(xx) || !xx) return xx;
        var Hx = xx[Symbol.toPrimitive];
        if (void 0 !== Hx) {
          var Kx = Hx.call(xx, Ex || "default");
          if ("object" != Jx(Kx)) return Kx;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Ex ? String : Number)(xx)
      }(xx, "string");
      return "symbol" == Jx(Ex) ? Ex : Ex + ""
    }
    var xE = function(xx) {
      function Ex() {
        var xx;
        ! function(xx, Ex) {
          if (!(xx instanceof Ex)) throw new TypeError("Cannot call a class as a function")
        }(this, Ex);
        for (var Hx = arguments.length, Kx = new Array(Hx), rx = 0; rx < Hx; rx++) Kx[rx] = arguments[rx];
        return Cx(xx = Wx(this, Ex, [].concat(Kx)), "state", {
          isAnimationFinished: !1
        }), Cx(xx, "handleAnimationEnd", (function() {
          xx.setState({
            isAnimationFinished: !0
          })
        })), Cx(xx, "handleAnimationStart", (function() {
          xx.setState({
            isAnimationFinished: !1
          })
        })), Cx(xx, "id", (0, qx.K)("recharts-scatter-")), xx
      }
      return function(xx, Ex) {
        if ("function" !== typeof Ex && null !== Ex) throw new TypeError("Super expression must either be null or a function");
        xx.prototype = Object.create(Ex && Ex.prototype, {
          constructor: {
            value: xx,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(xx, "prototype", {
          writable: !1
        }), Ex && Nx(xx, Ex)
      }(Ex, xx), Hx = Ex, Kx = [{
        key: "renderSymbolsStatically",
        value: function(xx) {
          var Ex = this,
            Hx = this.props,
            Kx = Hx.shape,
            rx = Hx.activeShape,
            vx = Hx.activeIndex,
            Bx = (0, dx.e)(this.props, !1);
          return xx.map((function(xx, Hx) {
            var fx = vx === Hx,
              cx = fx ? rx : Kx,
              Tx = Lx(Lx({}, Bx), xx);
            return ox.createElement(Yx.c, ex({
              className: "recharts-scatter-symbol",
              key: "symbol-".concat(null === xx || void 0 === xx ? void 0 : xx.cx, "-").concat(null === xx || void 0 === xx ? void 0 : xx.cy, "-").concat(null === xx || void 0 === xx ? void 0 : xx.size, "-").concat(Hx)
            }, (0, Vx.k)(Ex.props, xx, Hx), {
              role: "img"
            }), ox.createElement(Mx, ex({
              option: cx,
              isActive: fx,
              key: "symbol-".concat(Hx)
            }, Tx)))
          }))
        }
      }, {
        key: "renderSymbolsWithAnimation",
        value: function() {
          var xx = this,
            Ex = this.props,
            Hx = Ex.points,
            Kx = Ex.isAnimationActive,
            rx = Ex.animationBegin,
            vx = Ex.animationDuration,
            Bx = Ex.animationEasing,
            cx = Ex.animationId,
            Tx = this.state.prevPoints;
          return ox.createElement(fx.d, {
            Up: rx,
            duration: vx,
            isActive: Kx,
            easing: Bx,
            from: {
              t: 0
            },
            to: {
              t: 1
            },
            key: "pie-".concat(cx),
            onAnimationEnd: this.handleAnimationEnd,
            onAnimationStart: this.handleAnimationStart
          }, (function(Ex) {
            var Kx = Ex.t,
              rx = Hx.map((function(xx, Ex) {
                var Hx = Tx && Tx[Ex];
                if (Hx) {
                  var rx = (0, qx.s)(Hx.cx, xx.cx),
                    vx = (0, qx.s)(Hx.cy, xx.cy),
                    Bx = (0, qx.s)(Hx.size, xx.size);
                  return Lx(Lx({}, xx), {}, {
                    cx: rx(Kx),
                    cy: vx(Kx),
                    size: Bx(Kx)
                  })
                }
                var ox = (0, qx.s)(0, xx.size);
                return Lx(Lx({}, xx), {}, {
                  size: ox(Kx)
                })
              }));
            return ox.createElement(Yx.c, null, xx.renderSymbolsStatically(rx))
          }))
        }
      }, {
        key: "renderSymbols",
        value: function() {
          var xx = this.props,
            Ex = xx.points,
            Hx = xx.isAnimationActive,
            Kx = this.state.prevPoints;
          return !(Hx && Ex && Ex.length) || Kx && hx()(Kx, Ex) ? this.renderSymbolsStatically(Ex) : this.renderSymbolsWithAnimation()
        }
      }, {
        key: "renderErrorBar",
        value: function() {
          if (this.props.isAnimationActive && !this.state.isAnimationFinished) return null;
          var xx = this.props,
            Ex = xx.points,
            Hx = xx.xAxis,
            Kx = xx.yAxis,
            rx = xx.children,
            vx = (0, dx.h)(rx, Fx.e);
          return vx ? vx.map((function(xx, rx) {
            var vx = xx.props,
              Bx = vx.direction,
              fx = vx.dataKey;
            return ox.cloneElement(xx, {
              key: "".concat(Bx, "-").concat(fx, "-").concat(Ex[rx]),
              data: Ex,
              xAxis: Hx,
              yAxis: Kx,
              layout: "x" === Bx ? "vertical" : "horizontal",
              dataPointFormatter: function(xx, Ex) {
                return {
                  x: xx.cx,
                  y: xx.cy,
                  value: "x" === Bx ? +xx.node.x : +xx.node.y,
                  errorVal: (0, gx.bb)(xx, Ex)
                }
              }
            })
          })) : null
        }
      }, {
        key: "renderLine",
        value: function() {
          var xx, Ex, Hx = this.props,
            Kx = Hx.points,
            rx = Hx.line,
            vx = Hx.lineType,
            Bx = Hx.lineJointType,
            fx = (0, dx.e)(this.props, !1),
            cx = (0, dx.e)(rx, !1);
          if ("joint" === vx) xx = Kx.map((function(xx) {
            return {
              x: xx.cx,
              y: xx.cy
            }
          }));
          else if ("fitting" === vx) {
            var Tx = (0, qx.j)(Kx),
              px = Tx.xmin,
              hx = Tx.xmax,
              Px = Tx.a,
              jx = Tx.b,
              Sx = function(xx) {
                return Px * xx + jx
              };
            xx = [{
              x: px,
              y: Sx(px)
            }, {
              x: hx,
              y: Sx(hx)
            }]
          }
          var Gx = Lx(Lx(Lx({}, fx), {}, {
            fill: "none",
            stroke: fx && fx.fill
          }, cx), {}, {
            points: xx
          });
          return Ex = ox.isValidElement(rx) ? ox.cloneElement(rx, Gx) : Zx()(rx) ? rx(Gx) : ox.createElement(Dx.c, ex({}, Gx, {
            type: Bx
          })), ox.createElement(Yx.c, {
            className: "recharts-scatter-line",
            key: "recharts-scatter-line"
          }, Ex)
        }
      }, {
        key: "render",
        value: function() {
          var xx = this.props,
            Ex = xx.hide,
            Hx = xx.points,
            Kx = xx.line,
            rx = xx.className,
            vx = xx.xAxis,
            Bx = xx.yAxis,
            fx = xx.left,
            cx = xx.top,
            px = xx.width,
            hx = xx.height,
            Px = xx.id,
            Zx = xx.isAnimationActive;
          if (Ex || !Hx || !Hx.length) return null;
          var dx = this.state.isAnimationFinished,
            Gx = (0, jx.e)("recharts-scatter", rx),
            ux = vx && vx.allowDataOverflow,
            ax = Bx && Bx.allowDataOverflow,
            Rx = ux || ax,
            tx = Tx()(Px) ? this.id : Px;
          return ox.createElement(Yx.c, {
            className: Gx,
            clipPath: Rx ? "url(#clipPath-".concat(tx, ")") : null
          }, ux || ax ? ox.createElement("defs", null, ox.createElement("clipPath", {
            id: "clipPath-".concat(tx)
          }, ox.createElement("rect", {
            x: ux ? fx : fx - px / 2,
            y: ax ? cx : cx - hx / 2,
            width: ux ? px : 2 * px,
            height: ax ? hx : 2 * hx
          }))) : null, Kx && this.renderLine(), this.renderErrorBar(), ox.createElement(Yx.c, {
            key: "recharts-scatter-symbols"
          }, this.renderSymbols()), (!Zx || dx) && Sx.c.renderCallByParent(this.props, Hx))
        }
      }], rx = [{
        key: "getDerivedStateFromProps",
        value: function(xx, Ex) {
          return xx.animationId !== Ex.prevAnimationId ? {
            prevAnimationId: xx.animationId,
            curPoints: xx.points,
            prevPoints: Ex.curPoints
          } : xx.points !== Ex.curPoints ? {
            curPoints: xx.points
          } : null
        }
      }], Kx && Ox(Hx.prototype, Kx), rx && Ox(Hx, rx), Object.defineProperty(Hx, "prototype", {
        writable: !1
      }), Hx;
      var Hx, Kx, rx
    }(ox.PureComponent);
    Cx(xE, "displayName", "Scatter"), Cx(xE, "defaultProps", {
      xAxisId: 0,
      yAxisId: 0,
      zAxisId: 0,
      legendType: "circle",
      lineType: "joint",
      lineJointType: "linear",
      data: [],
      shape: "circle",
      hide: !1,
      isAnimationActive: !Gx.e.isSsr,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "linear"
    }), Cx(xE, "getComposedData", (function(xx) {
      var Ex = xx.xAxis,
        Hx = xx.yAxis,
        Kx = xx.zAxis,
        rx = xx.item,
        vx = xx.displayedData,
        Bx = xx.xAxisTicks,
        ox = xx.yAxisTicks,
        fx = xx.offset,
        cx = rx.props.tooltipType,
        px = (0, dx.h)(rx.props.children, Xx.d),
        hx = Tx()(Ex.dataKey) ? rx.props.dataKey : Ex.dataKey,
        Px = Tx()(Hx.dataKey) ? rx.props.dataKey : Hx.dataKey,
        Zx = Kx && Kx.dataKey,
        jx = Kx ? Kx.range : wx.defaultProps.range,
        Yx = jx && jx[0],
        Sx = Ex.scale.bandwidth ? Ex.scale.bandwidth() : 0,
        Gx = Hx.scale.bandwidth ? Hx.scale.bandwidth() : 0,
        ux = vx.map((function(xx, vx) {
          var fx = (0, gx.bb)(xx, hx),
            jx = (0, gx.bb)(xx, Px),
            dx = !Tx()(Zx) && (0, gx.bb)(xx, Zx) || "-",
            ux = [{
              name: Tx()(Ex.dataKey) ? rx.props.name : Ex.name || Ex.dataKey,
              unit: Ex.unit || "",
              value: fx,
              payload: xx,
              dataKey: hx,
              type: cx
            }, {
              name: Tx()(Hx.dataKey) ? rx.props.name : Hx.name || Hx.dataKey,
              unit: Hx.unit || "",
              value: jx,
              payload: xx,
              dataKey: Px,
              type: cx
            }];
          "-" !== dx && ux.push({
            name: Kx.name || Kx.dataKey,
            unit: Kx.unit || "",
            value: dx,
            payload: xx,
            dataKey: Zx,
            type: cx
          });
          var ax = (0, gx.A)({
              axis: Ex,
              ticks: Bx,
              bandSize: Sx,
              entry: xx,
              index: vx,
              dataKey: hx
            }),
            Rx = (0, gx.A)({
              axis: Hx,
              ticks: ox,
              bandSize: Gx,
              entry: xx,
              index: vx,
              dataKey: Px
            }),
            tx = "-" !== dx ? Kx.scale(dx) : Yx,
            Ax = Math.sqrt(Math.max(tx, 0) / Math.PI);
          return Lx(Lx({}, xx), {}, {
            cx: ax,
            cy: Rx,
            x: ax - Ax,
            y: Rx - Ax,
            xAxis: Ex,
            yAxis: Hx,
            zAxis: Kx,
            width: 2 * Ax,
            height: 2 * Ax,
            size: tx,
            node: {
              x: fx,
              y: jx,
              z: dx
            },
            tooltipPayload: ux,
            tooltipPosition: {
              x: ax,
              y: Rx
            },
            payload: xx
          }, px && px[vx] && px[vx].props)
        }));
      return Lx({
        points: ux
      }, fx)
    }));
    var EE = Hx(8750),
      HE = Hx(8759),
      KE = Hx(8591),
      rE = (0, Kx.c)({
        chartName: "ComposedChart",
        GraphicalChild: [Bx.c, rx.b, vx.e, xE],
        axisComponents: [{
          axisType: "xAxis",
          AxisComp: EE.e
        }, {
          axisType: "yAxis",
          AxisComp: HE.e
        }, {
          axisType: "zAxis",
          AxisComp: wx
        }],
        formatAxisMap: KE.f
      })
  },
  7823: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => UH
    });
    var Kx = Hx(76),
      rx = Hx(7779),
      vx = Hx.n(rx),
      Bx = Hx(7632),
      ox = Hx.n(Bx),
      fx = Hx(7826),
      cx = Hx.n(fx),
      Tx = Hx(7552),
      px = Hx.n(Tx),
      hx = Hx(7863),
      Px = Hx.n(hx),
      Zx = Hx(7443),
      jx = Hx.n(Zx),
      Yx = Hx(7440),
      Sx = Hx(8322),
      dx = Hx(8327),
      Gx = Hx(8334),
      ux = Hx(8338),
      ax = Hx(8409),
      Rx = Hx(8468),
      tx = Hx(8476),
      Ax = Hx(7791),
      bx = Hx(8506),
      Qx = Hx(8487),
      nx = Hx(8499),
      wx = Hx(7519);

    function Dx(xx) {
      return Dx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, Dx(xx)
    }

    function Fx(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function Xx(xx) {
      for (var Ex = 1; Ex < arguments.length; Ex++) {
        var Hx = null != arguments[Ex] ? arguments[Ex] : {};
        Ex % 2 ? Fx(Object(Hx), !0).forEach((function(Ex) {
          qx(xx, Ex, Hx[Ex])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : Fx(Object(Hx)).forEach((function(Ex) {
          Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
        }))
      }
      return xx
    }

    function qx(xx, Ex, Hx) {
      return (Ex = function(xx) {
        var Ex = function(xx, Ex) {
          if ("object" != Dx(xx) || !xx) return xx;
          var Hx = xx[Symbol.toPrimitive];
          if (void 0 !== Hx) {
            var Kx = Hx.call(xx, Ex || "default");
            if ("object" != Dx(Kx)) return Kx;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Ex ? String : Number)(xx)
        }(xx, "string");
        return "symbol" == Dx(Ex) ? Ex : Ex + ""
      }(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }
    var gx = ["Webkit", "Moz", "O", "ms"];

    function Vx(xx) {
      return Vx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, Vx(xx)
    }

    function Ix() {
      return Ix = Object.assign ? Object.assign.bind() : function(xx) {
        for (var Ex = 1; Ex < arguments.length; Ex++) {
          var Hx = arguments[Ex];
          for (var Kx in Hx) Object.prototype.hasOwnProperty.call(Hx, Kx) && (xx[Kx] = Hx[Kx])
        }
        return xx
      }, Ix.apply(this, arguments)
    }

    function lx(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function yx(xx) {
      for (var Ex = 1; Ex < arguments.length; Ex++) {
        var Hx = null != arguments[Ex] ? arguments[Ex] : {};
        Ex % 2 ? lx(Object(Hx), !0).forEach((function(Ex) {
          mx(xx, Ex, Hx[Ex])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : lx(Object(Hx)).forEach((function(Ex) {
          Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
        }))
      }
      return xx
    }

    function Ux(xx, Ex) {
      for (var Hx = 0; Hx < Ex.length; Hx++) {
        var Kx = Ex[Hx];
        Kx.enumerable = Kx.enumerable || !1, Kx.configurable = !0, "value" in Kx && (Kx.writable = !0), Object.defineProperty(xx, Lx(Kx.key), Kx)
      }
    }

    function kx(xx, Ex, Hx) {
      return Ex = Jx(Ex),
        function(xx, Ex) {
          if (Ex && ("object" === Vx(Ex) || "function" === typeof Ex)) return Ex;
          if (void 0 !== Ex) throw new TypeError("Derived constructors may only return object or undefined");
          return function(xx) {
            if (void 0 === xx) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return xx
          }(xx)
        }(xx, Mx() ? Reflect.construct(Ex, Hx || [], Jx(xx).constructor) : Ex.apply(xx, Hx))
    }

    function Mx() {
      try {
        var xx = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (xx) {}
      return (Mx = function() {
        return !!xx
      })()
    }

    function Jx(xx) {
      return Jx = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(xx) {
        return xx.__proto__ || Object.getPrototypeOf(xx)
      }, Jx(xx)
    }

    function ex(xx, Ex) {
      return ex = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(xx, Ex) {
        return xx.__proto__ = Ex, xx
      }, ex(xx, Ex)
    }

    function mx(xx, Ex, Hx) {
      return (Ex = Lx(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }

    function Lx(xx) {
      var Ex = function(xx, Ex) {
        if ("object" != Vx(xx) || !xx) return xx;
        var Hx = xx[Symbol.toPrimitive];
        if (void 0 !== Hx) {
          var Kx = Hx.call(xx, Ex || "default");
          if ("object" != Vx(Kx)) return Kx;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Ex ? String : Number)(xx)
      }(xx, "string");
      return "symbol" == Vx(Ex) ? Ex : Ex + ""
    }
    var Ox = function(xx) {
        return xx.changedTouches && !!xx.changedTouches.length
      },
      Wx = function(xx) {
        function Ex(xx) {
          var Hx;
          return function(xx, Ex) {
            if (!(xx instanceof Ex)) throw new TypeError("Cannot call a class as a function")
          }(this, Ex), mx(Hx = kx(this, Ex, [xx]), "handleDrag", (function(xx) {
            Hx.leaveTimer && (clearTimeout(Hx.leaveTimer), Hx.leaveTimer = null), Hx.state.isTravellerMoving ? Hx.handleTravellerMove(xx) : Hx.state.isSlideMoving && Hx.handleSlideDrag(xx)
          })), mx(Hx, "handleTouchMove", (function(xx) {
            null != xx.changedTouches && xx.changedTouches.length > 0 && Hx.handleDrag(xx.changedTouches[0])
          })), mx(Hx, "handleDragEnd", (function() {
            Hx.setState({
              isTravellerMoving: !1,
              isSlideMoving: !1
            }, (function() {
              var xx = Hx.props,
                Ex = xx.endIndex,
                Kx = xx.onDragEnd,
                rx = xx.startIndex;
              null === Kx || void 0 === Kx || Kx({
                endIndex: Ex,
                startIndex: rx
              })
            })), Hx.detachDragEndListener()
          })), mx(Hx, "handleLeaveWrapper", (function() {
            (Hx.state.isTravellerMoving || Hx.state.isSlideMoving) && (Hx.leaveTimer = window.setTimeout(Hx.handleDragEnd, Hx.props.leaveTimeOut))
          })), mx(Hx, "handleEnterSlideOrTraveller", (function() {
            Hx.setState({
              isTextActive: !0
            })
          })), mx(Hx, "handleLeaveSlideOrTraveller", (function() {
            Hx.setState({
              isTextActive: !1
            })
          })), mx(Hx, "handleSlideDragStart", (function(xx) {
            var Ex = Ox(xx) ? xx.changedTouches[0] : xx;
            Hx.setState({
              isTravellerMoving: !1,
              isSlideMoving: !0,
              slideMoveStartX: Ex.pageX
            }), Hx.attachDragEndListener()
          })), Hx.travellerDragStartHandlers = {
            startX: Hx.handleTravellerDragStart.bind(Hx, "startX"),
            endX: Hx.handleTravellerDragStart.bind(Hx, "endX")
          }, Hx.state = {}, Hx
        }
        return function(xx, Ex) {
          if ("function" !== typeof Ex && null !== Ex) throw new TypeError("Super expression must either be null or a function");
          xx.prototype = Object.create(Ex && Ex.prototype, {
            constructor: {
              value: xx,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(xx, "prototype", {
            writable: !1
          }), Ex && ex(xx, Ex)
        }(Ex, xx), Hx = Ex, rx = [{
          key: "componentWillUnmount",
          value: function() {
            this.leaveTimer && (clearTimeout(this.leaveTimer), this.leaveTimer = null), this.detachDragEndListener()
          }
        }, {
          key: "getIndex",
          value: function(xx) {
            var Hx = xx.startX,
              Kx = xx.endX,
              rx = this.state.scaleValues,
              vx = this.props,
              Bx = vx.gap,
              ox = vx.data.length - 1,
              fx = Math.min(Hx, Kx),
              cx = Math.max(Hx, Kx),
              Tx = Ex.getIndexInRange(rx, fx),
              px = Ex.getIndexInRange(rx, cx);
            return {
              startIndex: Tx - Tx % Bx,
              endIndex: px === ox ? ox : px - px % Bx
            }
          }
        }, {
          key: "getTextOfTick",
          value: function(xx) {
            var Ex = this.props,
              Hx = Ex.data,
              Kx = Ex.tickFormatter,
              rx = Ex.dataKey,
              vx = (0, nx.bb)(Hx[xx], rx, xx);
            return ox()(Kx) ? Kx(vx, xx) : vx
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
          value: function(xx) {
            var Ex = this.state,
              Hx = Ex.slideMoveStartX,
              Kx = Ex.startX,
              rx = Ex.endX,
              vx = this.props,
              Bx = vx.x,
              ox = vx.width,
              fx = vx.travellerWidth,
              cx = vx.startIndex,
              Tx = vx.endIndex,
              px = vx.onChange,
              hx = xx.pageX - Hx;
            hx > 0 ? hx = Math.min(hx, Bx + ox - fx - rx, Bx + ox - fx - Kx) : hx < 0 && (hx = Math.max(hx, Bx - Kx, Bx - rx));
            var Px = this.getIndex({
              startX: Kx + hx,
              endX: rx + hx
            });
            Px.startIndex === cx && Px.endIndex === Tx || !px || px(Px), this.setState({
              startX: Kx + hx,
              endX: rx + hx,
              slideMoveStartX: xx.pageX
            })
          }
        }, {
          key: "handleTravellerDragStart",
          value: function(xx, Ex) {
            var Hx = Ox(Ex) ? Ex.changedTouches[0] : Ex;
            this.setState({
              isSlideMoving: !1,
              isTravellerMoving: !0,
              movingTravellerId: xx,
              brushMoveStartX: Hx.pageX
            }), this.attachDragEndListener()
          }
        }, {
          key: "handleTravellerMove",
          value: function(xx) {
            var Ex = this.state,
              Hx = Ex.brushMoveStartX,
              Kx = Ex.movingTravellerId,
              rx = Ex.endX,
              vx = Ex.startX,
              Bx = this.state[Kx],
              ox = this.props,
              fx = ox.x,
              cx = ox.width,
              Tx = ox.travellerWidth,
              px = ox.onChange,
              hx = ox.gap,
              Px = ox.data,
              Zx = {
                startX: this.state.startX,
                endX: this.state.endX
              },
              jx = xx.pageX - Hx;
            jx > 0 ? jx = Math.min(jx, fx + cx - Tx - Bx) : jx < 0 && (jx = Math.max(jx, fx - Bx)), Zx[Kx] = Bx + jx;
            var Yx = this.getIndex(Zx),
              Sx = Yx.startIndex,
              dx = Yx.endIndex;
            this.setState(mx(mx({}, Kx, Bx + jx), "brushMoveStartX", xx.pageX), (function() {
              px && function() {
                var xx = Px.length - 1;
                return "startX" === Kx && (rx > vx ? Sx % hx === 0 : dx % hx === 0) || rx < vx && dx === xx || "endX" === Kx && (rx > vx ? dx % hx === 0 : Sx % hx === 0) || rx > vx && dx === xx
              }() && px(Yx)
            }))
          }
        }, {
          key: "handleTravellerMoveKeyboard",
          value: function(xx, Ex) {
            var Hx = this,
              Kx = this.state,
              rx = Kx.scaleValues,
              vx = Kx.startX,
              Bx = Kx.endX,
              ox = this.state[Ex],
              fx = rx.indexOf(ox);
            if (-1 !== fx) {
              var cx = fx + xx;
              if (!(-1 === cx || cx >= rx.length)) {
                var Tx = rx[cx];
                "startX" === Ex && Tx >= Bx || "endX" === Ex && Tx <= vx || this.setState(mx({}, Ex, Tx), (function() {
                  Hx.props.onChange(Hx.getIndex({
                    startX: Hx.state.startX,
                    endX: Hx.state.endX
                  }))
                }))
              }
            }
          }
        }, {
          key: "renderBackground",
          value: function() {
            var xx = this.props,
              Ex = xx.x,
              Hx = xx.y,
              rx = xx.width,
              vx = xx.height,
              Bx = xx.fill,
              ox = xx.stroke;
            return Kx.createElement("rect", {
              stroke: ox,
              fill: Bx,
              x: Ex,
              y: Hx,
              width: rx,
              height: vx
            })
          }
        }, {
          key: "renderPanorama",
          value: function() {
            var xx = this.props,
              Ex = xx.x,
              Hx = xx.y,
              rx = xx.width,
              vx = xx.height,
              Bx = xx.data,
              ox = xx.children,
              fx = xx.padding,
              cx = Kx.Children.only(ox);
            return cx ? Kx.cloneElement(cx, {
              x: Ex,
              y: Hx,
              width: rx,
              height: vx,
              margin: fx,
              compact: !0,
              data: Bx
            }) : null
          }
        }, {
          key: "renderTravellerLayer",
          value: function(xx, Hx) {
            var rx, vx, Bx = this,
              ox = this.props,
              fx = ox.y,
              cx = ox.travellerWidth,
              Tx = ox.height,
              px = ox.traveller,
              hx = ox.ariaLabel,
              Px = ox.data,
              Zx = ox.startIndex,
              jx = ox.endIndex,
              Yx = Math.max(xx, this.props.x),
              Sx = yx(yx({}, (0, Ax.e)(this.props, !1)), {}, {
                x: Yx,
                y: fx,
                width: cx,
                height: Tx
              }),
              dx = hx || "Min value: ".concat(null === (rx = Px[Zx]) || void 0 === rx ? void 0 : rx.name, ", Max value: ").concat(null === (vx = Px[jx]) || void 0 === vx ? void 0 : vx.name);
            return Kx.createElement(Gx.c, {
              tabIndex: 0,
              role: "slider",
              "aria-label": dx,
              "aria-valuenow": xx,
              className: "recharts-brush-traveller",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.travellerDragStartHandlers[Hx],
              onTouchStart: this.travellerDragStartHandlers[Hx],
              onKeyDown: function(xx) {
                ["ArrowLeft", "ArrowRight"].includes(xx.key) && (xx.preventDefault(), xx.stopPropagation(), Bx.handleTravellerMoveKeyboard("ArrowRight" === xx.key ? 1 : -1, Hx))
              },
              onFocus: function() {
                Bx.setState({
                  isTravellerFocused: !0
                })
              },
              onBlur: function() {
                Bx.setState({
                  isTravellerFocused: !1
                })
              },
              style: {
                cursor: "col-resize"
              }
            }, Ex.renderTraveller(px, Sx))
          }
        }, {
          key: "renderSlide",
          value: function(xx, Ex) {
            var Hx = this.props,
              rx = Hx.y,
              vx = Hx.height,
              Bx = Hx.stroke,
              ox = Hx.travellerWidth,
              fx = Math.min(xx, Ex) + ox,
              cx = Math.max(Math.abs(Ex - xx) - ox, 0);
            return Kx.createElement("rect", {
              className: "recharts-brush-slide",
              onMouseEnter: this.handleEnterSlideOrTraveller,
              onMouseLeave: this.handleLeaveSlideOrTraveller,
              onMouseDown: this.handleSlideDragStart,
              onTouchStart: this.handleSlideDragStart,
              style: {
                cursor: "move"
              },
              stroke: "none",
              fill: Bx,
              fillOpacity: .2,
              x: fx,
              y: rx,
              width: cx,
              height: vx
            })
          }
        }, {
          key: "renderText",
          value: function() {
            var xx = this.props,
              Ex = xx.startIndex,
              Hx = xx.endIndex,
              rx = xx.y,
              vx = xx.height,
              Bx = xx.travellerWidth,
              ox = xx.stroke,
              fx = this.state,
              cx = fx.startX,
              Tx = fx.endX,
              px = {
                pointerEvents: "none",
                fill: ox
              };
            return Kx.createElement(Gx.c, {
              className: "recharts-brush-texts"
            }, Kx.createElement(Qx.b, Ix({
              textAnchor: "end",
              verticalAnchor: "middle",
              x: Math.min(cx, Tx) - 5,
              y: rx + vx / 2
            }, px), this.getTextOfTick(Ex)), Kx.createElement(Qx.b, Ix({
              textAnchor: "start",
              verticalAnchor: "middle",
              x: Math.max(cx, Tx) + Bx + 5,
              y: rx + vx / 2
            }, px), this.getTextOfTick(Hx)))
          }
        }, {
          key: "render",
          value: function() {
            var xx = this.props,
              Ex = xx.data,
              Hx = xx.className,
              rx = xx.children,
              vx = xx.x,
              Bx = xx.y,
              ox = xx.width,
              fx = xx.height,
              cx = xx.alwaysShowText,
              Tx = this.state,
              px = Tx.startX,
              hx = Tx.endX,
              Px = Tx.isTextActive,
              Zx = Tx.isSlideMoving,
              jx = Tx.isTravellerMoving,
              Sx = Tx.isTravellerFocused;
            if (!Ex || !Ex.length || !(0, wx.B)(vx) || !(0, wx.B)(Bx) || !(0, wx.B)(ox) || !(0, wx.B)(fx) || ox <= 0 || fx <= 0) return null;
            var dx = (0, Yx.e)("recharts-brush", Hx),
              ux = 1 === Kx.Children.count(rx),
              ax = function(xx, Ex) {
                if (!xx) return null;
                var Hx = xx.replace(/(\w)/, (function(xx) {
                    return xx.toUpperCase()
                  })),
                  Kx = gx.reduce((function(xx, Kx) {
                    return Xx(Xx({}, xx), {}, qx({}, Kx + Hx, Ex))
                  }), {});
                return Kx[xx] = Ex, Kx
              }("userSelect", "none");
            return Kx.createElement(Gx.c, {
              className: dx,
              onMouseLeave: this.handleLeaveWrapper,
              onTouchMove: this.handleTouchMove,
              style: ax
            }, this.renderBackground(), ux && this.renderPanorama(), this.renderSlide(px, hx), this.renderTravellerLayer(px, "startX"), this.renderTravellerLayer(hx, "endX"), (Px || Zx || jx || Sx || cx) && this.renderText())
          }
        }], vx = [{
          key: "renderDefaultTraveller",
          value: function(xx) {
            var Ex = xx.x,
              Hx = xx.y,
              rx = xx.width,
              vx = xx.height,
              Bx = xx.stroke,
              ox = Math.floor(Hx + vx / 2) - 1;
            return Kx.createElement(Kx.Fragment, null, Kx.createElement("rect", {
              x: Ex,
              y: Hx,
              width: rx,
              height: vx,
              fill: Bx,
              stroke: "none"
            }), Kx.createElement("line", {
              x1: Ex + 1,
              y1: ox,
              x2: Ex + rx - 1,
              y2: ox,
              fill: "none",
              stroke: "#fff"
            }), Kx.createElement("line", {
              x1: Ex + 1,
              y1: ox + 2,
              x2: Ex + rx - 1,
              y2: ox + 2,
              fill: "none",
              stroke: "#fff"
            }))
          }
        }, {
          key: "renderTraveller",
          value: function(xx, Hx) {
            return Kx.isValidElement(xx) ? Kx.cloneElement(xx, Hx) : ox()(xx) ? xx(Hx) : Ex.renderDefaultTraveller(Hx)
          }
        }, {
          key: "getDerivedStateFromProps",
          value: function(xx, Ex) {
            var Hx = xx.data,
              Kx = xx.width,
              rx = xx.x,
              vx = xx.travellerWidth,
              Bx = xx.updateId,
              ox = xx.startIndex,
              fx = xx.endIndex;
            if (Hx !== Ex.prevData || Bx !== Ex.prevUpdateId) return yx({
              prevData: Hx,
              prevTravellerWidth: vx,
              prevUpdateId: Bx,
              prevX: rx,
              prevWidth: Kx
            }, Hx && Hx.length ? function(xx) {
              var Ex = xx.data,
                Hx = xx.startIndex,
                Kx = xx.endIndex,
                rx = xx.x,
                vx = xx.width,
                Bx = xx.travellerWidth;
              if (!Ex || !Ex.length) return {};
              var ox = Ex.length,
                fx = (0, bx.f)().domain(cx()(0, ox)).range([rx, rx + vx - Bx]),
                Tx = fx.domain().map((function(xx) {
                  return fx(xx)
                }));
              return {
                isTextActive: !1,
                isSlideMoving: !1,
                isTravellerMoving: !1,
                isTravellerFocused: !1,
                startX: fx(Hx),
                endX: fx(Kx),
                scale: fx,
                scaleValues: Tx
              }
            }({
              data: Hx,
              width: Kx,
              x: rx,
              travellerWidth: vx,
              startIndex: ox,
              endIndex: fx
            }) : {
              scale: null,
              scaleValues: null
            });
            if (Ex.scale && (Kx !== Ex.prevWidth || rx !== Ex.prevX || vx !== Ex.prevTravellerWidth)) {
              Ex.scale.range([rx, rx + Kx - vx]);
              var Tx = Ex.scale.domain().map((function(xx) {
                return Ex.scale(xx)
              }));
              return {
                prevData: Hx,
                prevTravellerWidth: vx,
                prevUpdateId: Bx,
                prevX: rx,
                prevWidth: Kx,
                startX: Ex.scale(xx.startIndex),
                endX: Ex.scale(xx.endIndex),
                scaleValues: Tx
              }
            }
            return null
          }
        }, {
          key: "getIndexInRange",
          value: function(xx, Ex) {
            for (var Hx = 0, Kx = xx.length - 1; Kx - Hx > 1;) {
              var rx = Math.floor((Hx + Kx) / 2);
              xx[rx] > Ex ? Kx = rx : Hx = rx
            }
            return Ex >= xx[Kx] ? Kx : Hx
          }
        }], rx && Ux(Hx.prototype, rx), vx && Ux(Hx, vx), Object.defineProperty(Hx, "prototype", {
          writable: !1
        }), Hx;
        var Hx, rx, vx
      }(Kx.PureComponent);
    mx(Wx, "displayName", "Brush"), mx(Wx, "defaultProps", {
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
    var ix = Hx(8491),
      zx = Hx(8574),
      Nx = Hx(8583),
      Cx = Hx(8589),
      sx = Hx(8591),
      xE = Hx(7788);

    function EE() {
      return EE = Object.assign ? Object.assign.bind() : function(xx) {
        for (var Ex = 1; Ex < arguments.length; Ex++) {
          var Hx = arguments[Ex];
          for (var Kx in Hx) Object.prototype.hasOwnProperty.call(Hx, Kx) && (xx[Kx] = Hx[Kx])
        }
        return xx
      }, EE.apply(this, arguments)
    }

    function HE(xx) {
      return HE = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, HE(xx)
    }

    function KE(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function rE(xx) {
      for (var Ex = 1; Ex < arguments.length; Ex++) {
        var Hx = null != arguments[Ex] ? arguments[Ex] : {};
        Ex % 2 ? KE(Object(Hx), !0).forEach((function(Ex) {
          TE(xx, Ex, Hx[Ex])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : KE(Object(Hx)).forEach((function(Ex) {
          Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
        }))
      }
      return xx
    }

    function vE(xx, Ex) {
      for (var Hx = 0; Hx < Ex.length; Hx++) {
        var Kx = Ex[Hx];
        Kx.enumerable = Kx.enumerable || !1, Kx.configurable = !0, "value" in Kx && (Kx.writable = !0), Object.defineProperty(xx, pE(Kx.key), Kx)
      }
    }

    function BE(xx, Ex, Hx) {
      return Ex = fE(Ex),
        function(xx, Ex) {
          if (Ex && ("object" === HE(Ex) || "function" === typeof Ex)) return Ex;
          if (void 0 !== Ex) throw new TypeError("Derived constructors may only return object or undefined");
          return function(xx) {
            if (void 0 === xx) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return xx
          }(xx)
        }(xx, oE() ? Reflect.construct(Ex, Hx || [], fE(xx).constructor) : Ex.apply(xx, Hx))
    }

    function oE() {
      try {
        var xx = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (xx) {}
      return (oE = function() {
        return !!xx
      })()
    }

    function fE(xx) {
      return fE = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(xx) {
        return xx.__proto__ || Object.getPrototypeOf(xx)
      }, fE(xx)
    }

    function cE(xx, Ex) {
      return cE = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(xx, Ex) {
        return xx.__proto__ = Ex, xx
      }, cE(xx, Ex)
    }

    function TE(xx, Ex, Hx) {
      return (Ex = pE(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }

    function pE(xx) {
      var Ex = function(xx, Ex) {
        if ("object" != HE(xx) || !xx) return xx;
        var Hx = xx[Symbol.toPrimitive];
        if (void 0 !== Hx) {
          var Kx = Hx.call(xx, Ex || "default");
          if ("object" != HE(Kx)) return Kx;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Ex ? String : Number)(xx)
      }(xx, "string");
      return "symbol" == HE(Ex) ? Ex : Ex + ""
    }
    var hE = function(xx) {
      function Ex() {
        return function(xx, Ex) {
          if (!(xx instanceof Ex)) throw new TypeError("Cannot call a class as a function")
        }(this, Ex), BE(this, Ex, arguments)
      }
      return function(xx, Ex) {
        if ("function" !== typeof Ex && null !== Ex) throw new TypeError("Super expression must either be null or a function");
        xx.prototype = Object.create(Ex && Ex.prototype, {
          constructor: {
            value: xx,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(xx, "prototype", {
          writable: !1
        }), Ex && cE(xx, Ex)
      }(Ex, xx), Hx = Ex, (rx = [{
        key: "render",
        value: function() {
          var xx = this.props,
            Hx = xx.x,
            rx = xx.y,
            vx = xx.r,
            Bx = xx.alwaysShow,
            ox = xx.clipPathId,
            fx = (0, wx.y)(Hx),
            cx = (0, wx.y)(rx);
          if ((0, xE.c)(void 0 === Bx, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.'), !fx || !cx) return null;
          var Tx = function(xx) {
            var Ex = xx.x,
              Hx = xx.y,
              Kx = xx.xAxis,
              rx = xx.yAxis,
              vx = (0, sx.e)({
                x: Kx.scale,
                y: rx.scale
              }),
              Bx = vx.apply({
                x: Ex,
                y: Hx
              }, {
                bandAware: !0
              });
            return (0, Cx.e)(xx, "discard") && !vx.isInRange(Bx) ? null : Bx
          }(this.props);
          if (!Tx) return null;
          var px = Tx.x,
            hx = Tx.y,
            Px = this.props,
            Zx = Px.shape,
            jx = Px.className,
            Sx = rE(rE({
              clipPath: (0, Cx.e)(this.props, "hidden") ? "url(#".concat(ox, ")") : void 0
            }, (0, Ax.e)(this.props, !0)), {}, {
              cx: px,
              cy: hx
            });
          return Kx.createElement(Gx.c, {
            className: (0, Yx.e)("recharts-reference-dot", jx)
          }, Ex.renderDot(Zx, Sx), Nx.d.renderCallByParent(this.props, {
            x: px - vx,
            y: hx - vx,
            width: 2 * vx,
            height: 2 * vx
          }))
        }
      }]) && vE(Hx.prototype, rx), vx && vE(Hx, vx), Object.defineProperty(Hx, "prototype", {
        writable: !1
      }), Hx;
      var Hx, rx, vx
    }(Kx.Component);
    TE(hE, "displayName", "ReferenceDot"), TE(hE, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#fff",
      stroke: "#ccc",
      fillOpacity: 1,
      strokeWidth: 1
    }), TE(hE, "renderDot", (function(xx, Ex) {
      return Kx.isValidElement(xx) ? Kx.cloneElement(xx, Ex) : ox()(xx) ? xx(Ex) : Kx.createElement(Rx.c, EE({}, Ex, {
        cx: Ex.cx,
        cy: Ex.cy,
        className: "recharts-reference-dot-dot"
      }))
    }));
    var PE = Hx(8677);

    function ZE() {
      return ZE = Object.assign ? Object.assign.bind() : function(xx) {
        for (var Ex = 1; Ex < arguments.length; Ex++) {
          var Hx = arguments[Ex];
          for (var Kx in Hx) Object.prototype.hasOwnProperty.call(Hx, Kx) && (xx[Kx] = Hx[Kx])
        }
        return xx
      }, ZE.apply(this, arguments)
    }

    function jE(xx) {
      return jE = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, jE(xx)
    }

    function YE(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function SE(xx) {
      for (var Ex = 1; Ex < arguments.length; Ex++) {
        var Hx = null != arguments[Ex] ? arguments[Ex] : {};
        Ex % 2 ? YE(Object(Hx), !0).forEach((function(Ex) {
          tE(xx, Ex, Hx[Ex])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : YE(Object(Hx)).forEach((function(Ex) {
          Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
        }))
      }
      return xx
    }

    function dE(xx, Ex) {
      for (var Hx = 0; Hx < Ex.length; Hx++) {
        var Kx = Ex[Hx];
        Kx.enumerable = Kx.enumerable || !1, Kx.configurable = !0, "value" in Kx && (Kx.writable = !0), Object.defineProperty(xx, AE(Kx.key), Kx)
      }
    }

    function GE(xx, Ex, Hx) {
      return Ex = aE(Ex),
        function(xx, Ex) {
          if (Ex && ("object" === jE(Ex) || "function" === typeof Ex)) return Ex;
          if (void 0 !== Ex) throw new TypeError("Derived constructors may only return object or undefined");
          return function(xx) {
            if (void 0 === xx) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return xx
          }(xx)
        }(xx, uE() ? Reflect.construct(Ex, Hx || [], aE(xx).constructor) : Ex.apply(xx, Hx))
    }

    function uE() {
      try {
        var xx = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (xx) {}
      return (uE = function() {
        return !!xx
      })()
    }

    function aE(xx) {
      return aE = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(xx) {
        return xx.__proto__ || Object.getPrototypeOf(xx)
      }, aE(xx)
    }

    function RE(xx, Ex) {
      return RE = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(xx, Ex) {
        return xx.__proto__ = Ex, xx
      }, RE(xx, Ex)
    }

    function tE(xx, Ex, Hx) {
      return (Ex = AE(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }

    function AE(xx) {
      var Ex = function(xx, Ex) {
        if ("object" != jE(xx) || !xx) return xx;
        var Hx = xx[Symbol.toPrimitive];
        if (void 0 !== Hx) {
          var Kx = Hx.call(xx, Ex || "default");
          if ("object" != jE(Kx)) return Kx;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Ex ? String : Number)(xx)
      }(xx, "string");
      return "symbol" == jE(Ex) ? Ex : Ex + ""
    }
    var bE = function(xx) {
      function Ex() {
        return function(xx, Ex) {
          if (!(xx instanceof Ex)) throw new TypeError("Cannot call a class as a function")
        }(this, Ex), GE(this, Ex, arguments)
      }
      return function(xx, Ex) {
        if ("function" !== typeof Ex && null !== Ex) throw new TypeError("Super expression must either be null or a function");
        xx.prototype = Object.create(Ex && Ex.prototype, {
          constructor: {
            value: xx,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(xx, "prototype", {
          writable: !1
        }), Ex && RE(xx, Ex)
      }(Ex, xx), Hx = Ex, (rx = [{
        key: "render",
        value: function() {
          var xx = this.props,
            Hx = xx.x1,
            rx = xx.x2,
            vx = xx.y1,
            Bx = xx.y2,
            ox = xx.className,
            fx = xx.alwaysShow,
            cx = xx.clipPathId;
          (0, xE.c)(void 0 === fx, 'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.');
          var Tx = (0, wx.y)(Hx),
            px = (0, wx.y)(rx),
            hx = (0, wx.y)(vx),
            Px = (0, wx.y)(Bx),
            Zx = this.props.shape;
          if (!Tx && !px && !hx && !Px && !Zx) return null;
          var jx = function(xx, Ex, Hx, Kx, rx) {
            var vx = rx.x1,
              Bx = rx.x2,
              ox = rx.y1,
              fx = rx.y2,
              cx = rx.xAxis,
              Tx = rx.yAxis;
            if (!cx || !Tx) return null;
            var px = (0, sx.e)({
                x: cx.scale,
                y: Tx.scale
              }),
              hx = {
                x: xx ? px.x.apply(vx, {
                  position: "start"
                }) : px.x.rangeMin,
                y: Hx ? px.y.apply(ox, {
                  position: "start"
                }) : px.y.rangeMin
              },
              Px = {
                x: Ex ? px.x.apply(Bx, {
                  position: "end"
                }) : px.x.rangeMax,
                y: Kx ? px.y.apply(fx, {
                  position: "end"
                }) : px.y.rangeMax
              };
            return !(0, Cx.e)(rx, "discard") || px.isInRange(hx) && px.isInRange(Px) ? (0, sx.r)(hx, Px) : null
          }(Tx, px, hx, Px, this.props);
          if (!jx && !Zx) return null;
          var Sx = (0, Cx.e)(this.props, "hidden") ? "url(#".concat(cx, ")") : void 0;
          return Kx.createElement(Gx.c, {
            className: (0, Yx.e)("recharts-reference-area", ox)
          }, Ex.renderRect(Zx, SE(SE({
            clipPath: Sx
          }, (0, Ax.e)(this.props, !0)), jx)), Nx.d.renderCallByParent(this.props, jx))
        }
      }]) && dE(Hx.prototype, rx), vx && dE(Hx, vx), Object.defineProperty(Hx, "prototype", {
        writable: !1
      }), Hx;
      var Hx, rx, vx
    }(Kx.Component);

    function QE(xx) {
      return function(xx) {
        if (Array.isArray(xx)) return nE(xx)
      }(xx) || function(xx) {
        if ("undefined" !== typeof Symbol && null != xx[Symbol.iterator] || null != xx["@@iterator"]) return Array.from(xx)
      }(xx) || function(xx, Ex) {
        if (!xx) return;
        if ("string" === typeof xx) return nE(xx, Ex);
        var Hx = Object.prototype.toString.call(xx).slice(8, -1);
        "Object" === Hx && xx.constructor && (Hx = xx.constructor.name);
        if ("Map" === Hx || "Set" === Hx) return Array.from(xx);
        if ("Arguments" === Hx || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Hx)) return nE(xx, Ex)
      }(xx) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function nE(xx, Ex) {
      (null == Ex || Ex > xx.length) && (Ex = xx.length);
      for (var Hx = 0, Kx = new Array(Ex); Hx < Ex; Hx++) Kx[Hx] = xx[Hx];
      return Kx
    }
    tE(bE, "displayName", "ReferenceArea"), tE(bE, "defaultProps", {
      isFront: !1,
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      r: 10,
      fill: "#ccc",
      fillOpacity: .5,
      stroke: "none",
      strokeWidth: 1
    }), tE(bE, "renderRect", (function(xx, Ex) {
      return Kx.isValidElement(xx) ? Kx.cloneElement(xx, Ex) : ox()(xx) ? xx(Ex) : Kx.createElement(tx.e, ZE({}, Ex, {
        className: "recharts-reference-area-rect"
      }))
    }));
    var wE = function(xx, Ex, Hx, Kx, rx) {
        var vx = (0, Ax.h)(xx, PE.e),
          Bx = (0, Ax.h)(xx, hE),
          ox = [].concat(QE(vx), QE(Bx)),
          fx = (0, Ax.h)(xx, bE),
          cx = "".concat(Kx, "Id"),
          Tx = Kx[0],
          px = Ex;
        if (ox.length && (px = ox.reduce((function(xx, Ex) {
            if (Ex.props[cx] === Hx && (0, Cx.e)(Ex.props, "extendDomain") && (0, wx.B)(Ex.props[Tx])) {
              var Kx = Ex.props[Tx];
              return [Math.min(xx[0], Kx), Math.max(xx[1], Kx)]
            }
            return xx
          }), px)), fx.length) {
          var hx = "".concat(Tx, "1"),
            Px = "".concat(Tx, "2");
          px = fx.reduce((function(xx, Ex) {
            if (Ex.props[cx] === Hx && (0, Cx.e)(Ex.props, "extendDomain") && (0, wx.B)(Ex.props[hx]) && (0, wx.B)(Ex.props[Px])) {
              var Kx = Ex.props[hx],
                rx = Ex.props[Px];
              return [Math.min(xx[0], Kx, rx), Math.max(xx[1], Kx, rx)]
            }
            return xx
          }), px)
        }
        return rx && rx.length && (px = rx.reduce((function(xx, Ex) {
          return (0, wx.B)(Ex) ? [Math.min(xx[0], Ex), Math.max(xx[1], Ex)] : xx
        }), px)), px
      },
      DE = Hx(8586),
      FE = Hx(7816),
      XE = Hx(39),
      qE = new(Hx.n(XE)()),
      gE = "recharts.syncMouseEvents",
      VE = Hx(7818);

    function IE(xx) {
      return IE = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, IE(xx)
    }

    function lE(xx, Ex) {
      for (var Hx = 0; Hx < Ex.length; Hx++) {
        var Kx = Ex[Hx];
        Kx.enumerable = Kx.enumerable || !1, Kx.configurable = !0, "value" in Kx && (Kx.writable = !0), Object.defineProperty(xx, UE(Kx.key), Kx)
      }
    }

    function yE(xx, Ex, Hx) {
      return (Ex = UE(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }

    function UE(xx) {
      var Ex = function(xx, Ex) {
        if ("object" != IE(xx) || !xx) return xx;
        var Hx = xx[Symbol.toPrimitive];
        if (void 0 !== Hx) {
          var Kx = Hx.call(xx, Ex || "default");
          if ("object" != IE(Kx)) return Kx;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Ex ? String : Number)(xx)
      }(xx, "string");
      return "symbol" == IE(Ex) ? Ex : Ex + ""
    }
    var kE = function() {
      return xx = function xx() {
        ! function(xx, Ex) {
          if (!(xx instanceof Ex)) throw new TypeError("Cannot call a class as a function")
        }(this, xx), yE(this, "activeIndex", 0), yE(this, "coordinateList", []), yE(this, "layout", "horizontal")
      }, (Ex = [{
        key: "setDetails",
        value: function(xx) {
          var Ex, Hx = xx.coordinateList,
            Kx = void 0 === Hx ? null : Hx,
            rx = xx.container,
            vx = void 0 === rx ? null : rx,
            Bx = xx.layout,
            ox = void 0 === Bx ? null : Bx,
            fx = xx.offset,
            cx = void 0 === fx ? null : fx,
            Tx = xx.mouseHandlerCallback,
            px = void 0 === Tx ? null : Tx;
          this.coordinateList = null !== (Ex = null !== Kx && void 0 !== Kx ? Kx : this.coordinateList) && void 0 !== Ex ? Ex : [], this.container = null !== vx && void 0 !== vx ? vx : this.container, this.layout = null !== ox && void 0 !== ox ? ox : this.layout, this.offset = null !== cx && void 0 !== cx ? cx : this.offset, this.mouseHandlerCallback = null !== px && void 0 !== px ? px : this.mouseHandlerCallback, this.activeIndex = Math.min(Math.max(this.activeIndex, 0), this.coordinateList.length - 1)
        }
      }, {
        key: "focus",
        value: function() {
          this.spoofMouse()
        }
      }, {
        key: "keyboardEvent",
        value: function(xx) {
          if (0 !== this.coordinateList.length) switch (xx.key) {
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
        value: function(xx) {
          this.activeIndex = xx
        }
      }, {
        key: "spoofMouse",
        value: function() {
          var xx, Ex;
          if ("horizontal" === this.layout && 0 !== this.coordinateList.length) {
            var Hx = this.container.getBoundingClientRect(),
              Kx = Hx.x,
              rx = Hx.y,
              vx = Hx.height,
              Bx = this.coordinateList[this.activeIndex].coordinate,
              ox = (null === (xx = window) || void 0 === xx ? void 0 : xx.scrollX) || 0,
              fx = (null === (Ex = window) || void 0 === Ex ? void 0 : Ex.scrollY) || 0,
              cx = Kx + Bx + ox,
              Tx = rx + this.offset.top + vx / 2 + fx;
            this.mouseHandlerCallback({
              pageX: cx,
              pageY: Tx
            })
          }
        }
      }]) && lE(xx.prototype, Ex), Hx && lE(xx, Hx), Object.defineProperty(xx, "prototype", {
        writable: !1
      }), xx;
      var xx, Ex, Hx
    }();
    var ME = Hx(8646),
      JE = Hx(8726);

    function eE(xx) {
      return eE = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, eE(xx)
    }
    var mE = ["x", "y", "top", "left", "width", "height", "className"];

    function LE() {
      return LE = Object.assign ? Object.assign.bind() : function(xx) {
        for (var Ex = 1; Ex < arguments.length; Ex++) {
          var Hx = arguments[Ex];
          for (var Kx in Hx) Object.prototype.hasOwnProperty.call(Hx, Kx) && (xx[Kx] = Hx[Kx])
        }
        return xx
      }, LE.apply(this, arguments)
    }

    function OE(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function WE(xx, Ex, Hx) {
      return (Ex = function(xx) {
        var Ex = function(xx, Ex) {
          if ("object" != eE(xx) || !xx) return xx;
          var Hx = xx[Symbol.toPrimitive];
          if (void 0 !== Hx) {
            var Kx = Hx.call(xx, Ex || "default");
            if ("object" != eE(Kx)) return Kx;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Ex ? String : Number)(xx)
        }(xx, "string");
        return "symbol" == eE(Ex) ? Ex : Ex + ""
      }(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }

    function iE(xx, Ex) {
      if (null == xx) return {};
      var Hx, Kx, rx = function(xx, Ex) {
        if (null == xx) return {};
        var Hx = {};
        for (var Kx in xx)
          if (Object.prototype.hasOwnProperty.call(xx, Kx)) {
            if (Ex.indexOf(Kx) >= 0) continue;
            Hx[Kx] = xx[Kx]
          } return Hx
      }(xx, Ex);
      if (Object.getOwnPropertySymbols) {
        var vx = Object.getOwnPropertySymbols(xx);
        for (Kx = 0; Kx < vx.length; Kx++) Hx = vx[Kx], Ex.indexOf(Hx) >= 0 || Object.prototype.propertyIsEnumerable.call(xx, Hx) && (rx[Hx] = xx[Hx])
      }
      return rx
    }
    var zE = function(xx, Ex, Hx, Kx, rx, vx) {
        return "M".concat(xx, ",").concat(rx, "v").concat(Kx, "M").concat(vx, ",").concat(Ex, "h").concat(Hx)
      },
      NE = function(xx) {
        var Ex = xx.x,
          Hx = void 0 === Ex ? 0 : Ex,
          rx = xx.y,
          vx = void 0 === rx ? 0 : rx,
          Bx = xx.top,
          ox = void 0 === Bx ? 0 : Bx,
          fx = xx.left,
          cx = void 0 === fx ? 0 : fx,
          Tx = xx.width,
          px = void 0 === Tx ? 0 : Tx,
          hx = xx.height,
          Px = void 0 === hx ? 0 : hx,
          Zx = xx.className,
          jx = function(xx) {
            for (var Ex = 1; Ex < arguments.length; Ex++) {
              var Hx = null != arguments[Ex] ? arguments[Ex] : {};
              Ex % 2 ? OE(Object(Hx), !0).forEach((function(Ex) {
                WE(xx, Ex, Hx[Ex])
              })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : OE(Object(Hx)).forEach((function(Ex) {
                Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
              }))
            }
            return xx
          }({
            x: Hx,
            y: vx,
            top: ox,
            left: cx,
            width: px,
            height: Px
          }, iE(xx, mE));
        return (0, wx.B)(Hx) && (0, wx.B)(vx) && (0, wx.B)(px) && (0, wx.B)(Px) && (0, wx.B)(ox) && (0, wx.B)(cx) ? Kx.createElement("path", LE({}, (0, Ax.e)(jx, !0), {
          className: (0, Yx.e)("recharts-cross", Zx),
          d: zE(Hx, vx, px, Px, ox, cx)
        })) : null
      };

    function CE(xx) {
      var Ex = xx.cx,
        Hx = xx.cy,
        Kx = xx.radius,
        rx = xx.startAngle,
        vx = xx.endAngle;
      return {
        points: [(0, DE.h)(Ex, Hx, Kx, rx), (0, DE.h)(Ex, Hx, Kx, vx)],
        cx: Ex,
        cy: Hx,
        radius: Kx,
        startAngle: rx,
        endAngle: vx
      }
    }
    var sE = Hx(8669);

    function xH(xx, Ex, Hx) {
      var Kx, rx, vx, Bx;
      if ("horizontal" === xx) vx = Kx = Ex.x, rx = Hx.top, Bx = Hx.top + Hx.height;
      else if ("vertical" === xx) Bx = rx = Ex.y, Kx = Hx.left, vx = Hx.left + Hx.width;
      else if (null != Ex.cx && null != Ex.cy) {
        if ("centric" !== xx) return CE(Ex);
        var ox = Ex.cx,
          fx = Ex.cy,
          cx = Ex.innerRadius,
          Tx = Ex.outerRadius,
          px = Ex.angle,
          hx = (0, DE.h)(ox, fx, cx, px),
          Px = (0, DE.h)(ox, fx, Tx, px);
        Kx = hx.x, rx = hx.y, vx = Px.x, Bx = Px.y
      }
      return [{
        x: Kx,
        y: rx
      }, {
        x: vx,
        y: Bx
      }]
    }

    function EH(xx) {
      return EH = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, EH(xx)
    }

    function HH(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function KH(xx) {
      for (var Ex = 1; Ex < arguments.length; Ex++) {
        var Hx = null != arguments[Ex] ? arguments[Ex] : {};
        Ex % 2 ? HH(Object(Hx), !0).forEach((function(Ex) {
          rH(xx, Ex, Hx[Ex])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : HH(Object(Hx)).forEach((function(Ex) {
          Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
        }))
      }
      return xx
    }

    function rH(xx, Ex, Hx) {
      return (Ex = function(xx) {
        var Ex = function(xx, Ex) {
          if ("object" != EH(xx) || !xx) return xx;
          var Hx = xx[Symbol.toPrimitive];
          if (void 0 !== Hx) {
            var Kx = Hx.call(xx, Ex || "default");
            if ("object" != EH(Kx)) return Kx;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Ex ? String : Number)(xx)
        }(xx, "string");
        return "symbol" == EH(Ex) ? Ex : Ex + ""
      }(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }

    function vH(xx) {
      var Ex, Hx, rx, vx = xx.element,
        Bx = xx.tooltipEventType,
        ox = xx.isActive,
        fx = xx.activeCoordinate,
        cx = xx.activePayload,
        Tx = xx.offset,
        px = xx.activeTooltipIndex,
        hx = xx.tooltipAxisBandSize,
        Px = xx.layout,
        Zx = xx.chartName,
        jx = null !== (Ex = vx.props.cursor) && void 0 !== Ex ? Ex : null === (Hx = vx.type.defaultProps) || void 0 === Hx ? void 0 : Hx.cursor;
      if (!vx || !jx || !ox || !fx || "ScatterChart" !== Zx && "axis" !== Bx) return null;
      var Sx = JE.c;
      if ("ScatterChart" === Zx) rx = fx, Sx = NE;
      else if ("BarChart" === Zx) rx = function(xx, Ex, Hx, Kx) {
        var rx = Kx / 2;
        return {
          stroke: "none",
          fill: "#ccc",
          x: "horizontal" === xx ? Ex.x - rx : Hx.left + .5,
          y: "horizontal" === xx ? Hx.top + .5 : Ex.y - rx,
          width: "horizontal" === xx ? Kx : Hx.width - 1,
          height: "horizontal" === xx ? Hx.height - 1 : Kx
        }
      }(Px, fx, Tx, hx), Sx = tx.e;
      else if ("radial" === Px) {
        var dx = CE(fx),
          Gx = dx.cx,
          ux = dx.cy,
          ax = dx.radius;
        rx = {
          cx: Gx,
          cy: ux,
          startAngle: dx.startAngle,
          endAngle: dx.endAngle,
          innerRadius: ax,
          outerRadius: ax
        }, Sx = sE.d
      } else rx = {
        points: xH(Px, fx, Tx)
      }, Sx = JE.c;
      var Rx = KH(KH(KH(KH({
        stroke: "#ccc",
        pointerEvents: "none"
      }, Tx), rx), (0, Ax.e)(jx, !1)), {}, {
        payload: cx,
        payloadIndex: px,
        className: (0, Yx.e)("recharts-tooltip-cursor", jx.className)
      });
      return (0, Kx.isValidElement)(jx) ? (0, Kx.cloneElement)(jx, Rx) : (0, Kx.createElement)(Sx, Rx)
    }
    var BH = Hx(8693),
      oH = ["item"],
      fH = ["children", "className", "width", "height", "style", "compact", "title", "desc"];

    function cH(xx) {
      return cH = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, cH(xx)
    }

    function TH() {
      return TH = Object.assign ? Object.assign.bind() : function(xx) {
        for (var Ex = 1; Ex < arguments.length; Ex++) {
          var Hx = arguments[Ex];
          for (var Kx in Hx) Object.prototype.hasOwnProperty.call(Hx, Kx) && (xx[Kx] = Hx[Kx])
        }
        return xx
      }, TH.apply(this, arguments)
    }

    function pH(xx, Ex) {
      return function(xx) {
        if (Array.isArray(xx)) return xx
      }(xx) || function(xx, Ex) {
        var Hx = null == xx ? null : "undefined" != typeof Symbol && xx[Symbol.iterator] || xx["@@iterator"];
        if (null != Hx) {
          var Kx, rx, vx, Bx, ox = [],
            fx = !0,
            cx = !1;
          try {
            if (vx = (Hx = Hx.call(xx)).next, 0 === Ex) {
              if (Object(Hx) !== Hx) return;
              fx = !1
            } else
              for (; !(fx = (Kx = vx.call(Hx)).done) && (ox.push(Kx.value), ox.length !== Ex); fx = !0);
          } catch (xx) {
            cx = !0, rx = xx
          } finally {
            try {
              if (!fx && null != Hx.return && (Bx = Hx.return(), Object(Bx) !== Bx)) return
            } finally {
              if (cx) throw rx
            }
          }
          return ox
        }
      }(xx, Ex) || GH(xx, Ex) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function hH(xx, Ex) {
      if (null == xx) return {};
      var Hx, Kx, rx = function(xx, Ex) {
        if (null == xx) return {};
        var Hx = {};
        for (var Kx in xx)
          if (Object.prototype.hasOwnProperty.call(xx, Kx)) {
            if (Ex.indexOf(Kx) >= 0) continue;
            Hx[Kx] = xx[Kx]
          } return Hx
      }(xx, Ex);
      if (Object.getOwnPropertySymbols) {
        var vx = Object.getOwnPropertySymbols(xx);
        for (Kx = 0; Kx < vx.length; Kx++) Hx = vx[Kx], Ex.indexOf(Hx) >= 0 || Object.prototype.propertyIsEnumerable.call(xx, Hx) && (rx[Hx] = xx[Hx])
      }
      return rx
    }

    function PH(xx, Ex) {
      for (var Hx = 0; Hx < Ex.length; Hx++) {
        var Kx = Ex[Hx];
        Kx.enumerable = Kx.enumerable || !1, Kx.configurable = !0, "value" in Kx && (Kx.writable = !0), Object.defineProperty(xx, AH(Kx.key), Kx)
      }
    }

    function ZH(xx, Ex, Hx) {
      return Ex = YH(Ex),
        function(xx, Ex) {
          if (Ex && ("object" === cH(Ex) || "function" === typeof Ex)) return Ex;
          if (void 0 !== Ex) throw new TypeError("Derived constructors may only return object or undefined");
          return function(xx) {
            if (void 0 === xx) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return xx
          }(xx)
        }(xx, jH() ? Reflect.construct(Ex, Hx || [], YH(xx).constructor) : Ex.apply(xx, Hx))
    }

    function jH() {
      try {
        var xx = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (xx) {}
      return (jH = function() {
        return !!xx
      })()
    }

    function YH(xx) {
      return YH = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(xx) {
        return xx.__proto__ || Object.getPrototypeOf(xx)
      }, YH(xx)
    }

    function SH(xx, Ex) {
      return SH = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(xx, Ex) {
        return xx.__proto__ = Ex, xx
      }, SH(xx, Ex)
    }

    function dH(xx) {
      return function(xx) {
        if (Array.isArray(xx)) return uH(xx)
      }(xx) || function(xx) {
        if ("undefined" !== typeof Symbol && null != xx[Symbol.iterator] || null != xx["@@iterator"]) return Array.from(xx)
      }(xx) || GH(xx) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function GH(xx, Ex) {
      if (xx) {
        if ("string" === typeof xx) return uH(xx, Ex);
        var Hx = Object.prototype.toString.call(xx).slice(8, -1);
        return "Object" === Hx && xx.constructor && (Hx = xx.constructor.name), "Map" === Hx || "Set" === Hx ? Array.from(xx) : "Arguments" === Hx || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Hx) ? uH(xx, Ex) : void 0
      }
    }

    function uH(xx, Ex) {
      (null == Ex || Ex > xx.length) && (Ex = xx.length);
      for (var Hx = 0, Kx = new Array(Ex); Hx < Ex; Hx++) Kx[Hx] = xx[Hx];
      return Kx
    }

    function aH(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function RH(xx) {
      for (var Ex = 1; Ex < arguments.length; Ex++) {
        var Hx = null != arguments[Ex] ? arguments[Ex] : {};
        Ex % 2 ? aH(Object(Hx), !0).forEach((function(Ex) {
          tH(xx, Ex, Hx[Ex])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : aH(Object(Hx)).forEach((function(Ex) {
          Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
        }))
      }
      return xx
    }

    function tH(xx, Ex, Hx) {
      return (Ex = AH(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }

    function AH(xx) {
      var Ex = function(xx, Ex) {
        if ("object" != cH(xx) || !xx) return xx;
        var Hx = xx[Symbol.toPrimitive];
        if (void 0 !== Hx) {
          var Kx = Hx.call(xx, Ex || "default");
          if ("object" != cH(Kx)) return Kx;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Ex ? String : Number)(xx)
      }(xx, "string");
      return "symbol" == cH(Ex) ? Ex : Ex + ""
    }
    var bH = {
        xAxis: ["bottom", "top"],
        yAxis: ["left", "right"]
      },
      QH = {
        width: "100%",
        height: "100%"
      },
      nH = {
        x: 0,
        y: 0
      };

    function wH(xx) {
      return xx
    }
    var DH = function(xx, Ex) {
      var Hx = Ex.graphicalItems,
        Kx = Ex.dataStartIndex,
        rx = Ex.dataEndIndex,
        vx = (null !== Hx && void 0 !== Hx ? Hx : []).reduce((function(xx, Ex) {
          var Hx = Ex.props.data;
          return Hx && Hx.length ? [].concat(dH(xx), dH(Hx)) : xx
        }), []);
      return vx.length > 0 ? vx : xx && xx.length && (0, wx.B)(Kx) && (0, wx.B)(rx) ? xx.slice(Kx, rx + 1) : []
    };

    function FH(xx) {
      return "number" === xx ? [0, "auto"] : void 0
    }
    var XH = function(xx, Ex, Hx, Kx) {
        var rx = xx.graphicalItems,
          vx = xx.tooltipAxis,
          Bx = DH(Ex, xx);
        return Hx < 0 || !rx || !rx.length || Hx >= Bx.length ? null : rx.reduce((function(rx, ox) {
          var fx, cx, Tx = null !== (fx = ox.props.data) && void 0 !== fx ? fx : Ex;
          if (Tx && xx.dataStartIndex + xx.dataEndIndex !== 0 && xx.dataEndIndex - xx.dataStartIndex >= Hx && (Tx = Tx.slice(xx.dataStartIndex, xx.dataEndIndex + 1)), vx.dataKey && !vx.allowDuplicatedCategory) {
            var px = void 0 === Tx ? Bx : Tx;
            cx = (0, wx.e)(px, vx.dataKey, Kx)
          } else cx = Tx && Tx[Hx] || Bx[Hx];
          return cx ? [].concat(dH(rx), [(0, nx._)(ox, cx)]) : rx
        }), [])
      },
      qH = function(xx, Ex, Hx, Kx) {
        var rx = Kx || {
            x: xx.chartX,
            y: xx.chartY
          },
          vx = function(xx, Ex) {
            return "horizontal" === Ex ? xx.x : "vertical" === Ex ? xx.y : "centric" === Ex ? xx.angle : xx.radius
          }(rx, Hx),
          Bx = xx.orderedTooltipTicks,
          ox = xx.tooltipAxis,
          fx = xx.tooltipTicks,
          cx = (0, nx.e)(vx, Bx, fx, ox);
        if (cx >= 0 && fx) {
          var Tx = fx[cx] && fx[cx].value,
            px = XH(xx, Ex, cx, Tx),
            hx = function(xx, Ex, Hx, Kx) {
              var rx = Ex.find((function(xx) {
                return xx && xx.index === Hx
              }));
              if (rx) {
                if ("horizontal" === xx) return {
                  x: rx.coordinate,
                  y: Kx.y
                };
                if ("vertical" === xx) return {
                  x: Kx.x,
                  y: rx.coordinate
                };
                if ("centric" === xx) {
                  var vx = rx.coordinate,
                    Bx = Kx.radius;
                  return RH(RH(RH({}, Kx), (0, DE.h)(Kx.cx, Kx.cy, Bx, vx)), {}, {
                    angle: vx,
                    radius: Bx
                  })
                }
                var ox = rx.coordinate,
                  fx = Kx.angle;
                return RH(RH(RH({}, Kx), (0, DE.h)(Kx.cx, Kx.cy, ox, fx)), {}, {
                  angle: fx,
                  radius: ox
                })
              }
              return nH
            }(Hx, Bx, cx, rx);
          return {
            activeTooltipIndex: cx,
            activeLabel: Tx,
            activePayload: px,
            activeCoordinate: hx
          }
        }
        return null
      },
      gH = function(xx, Ex) {
        var Hx = Ex.axes,
          Kx = Ex.graphicalItems,
          rx = Ex.axisType,
          Bx = Ex.axisIdKey,
          ox = Ex.stackGroups,
          fx = Ex.dataStartIndex,
          Tx = Ex.dataEndIndex,
          px = xx.layout,
          hx = xx.children,
          Px = xx.stackOffset,
          Zx = (0, nx.fb)(px, rx);
        return Hx.reduce((function(Ex, Hx) {
          var jx, Yx = void 0 !== Hx.type.defaultProps ? RH(RH({}, Hx.type.defaultProps), Hx.props) : Hx.props,
            Sx = Yx.type,
            dx = Yx.dataKey,
            Gx = Yx.allowDataOverflow,
            ux = Yx.allowDuplicatedCategory,
            ax = Yx.scale,
            Rx = Yx.ticks,
            tx = Yx.includeHidden,
            Ax = Yx[Bx];
          if (Ex[Ax]) return Ex;
          var bx, Qx, Dx, Fx = DH(xx.data, {
              graphicalItems: Kx.filter((function(xx) {
                var Ex;
                return (Bx in xx.props ? xx.props[Bx] : null === (Ex = xx.type.defaultProps) || void 0 === Ex ? void 0 : Ex[Bx]) === Ax
              })),
              dataStartIndex: fx,
              dataEndIndex: Tx
            }),
            Xx = Fx.length;
          (function(xx, Ex, Hx) {
            if ("number" === Hx && !0 === Ex && Array.isArray(xx)) {
              var Kx = null === xx || void 0 === xx ? void 0 : xx[0],
                rx = null === xx || void 0 === xx ? void 0 : xx[1];
              if (Kx && rx && (0, wx.B)(Kx) && (0, wx.B)(rx)) return !0
            }
            return !1
          })(Yx.domain, Gx, Sx) && (bx = (0, nx.qb)(Yx.domain, null, Gx), !Zx || "number" !== Sx && "auto" === ax || (Dx = (0, nx.E)(Fx, dx, "category")));
          var qx = FH(Sx);
          if (!bx || 0 === bx.length) {
            var gx, Vx = null !== (gx = Yx.domain) && void 0 !== gx ? gx : qx;
            if (dx) {
              if (bx = (0, nx.E)(Fx, dx, Sx), "category" === Sx && Zx) {
                var Ix = (0, wx.q)(bx);
                ux && Ix ? (Qx = bx, bx = cx()(0, Xx)) : ux || (bx = (0, nx.hb)(Vx, bx, Hx).reduce((function(xx, Ex) {
                  return xx.indexOf(Ex) >= 0 ? xx : [].concat(dH(xx), [Ex])
                }), []))
              } else if ("category" === Sx) bx = ux ? bx.filter((function(xx) {
                return "" !== xx && !vx()(xx)
              })) : (0, nx.hb)(Vx, bx, Hx).reduce((function(xx, Ex) {
                return xx.indexOf(Ex) >= 0 || "" === Ex || vx()(Ex) ? xx : [].concat(dH(xx), [Ex])
              }), []);
              else if ("number" === Sx) {
                var lx = (0, nx.jb)(Fx, Kx.filter((function(xx) {
                  var Ex, Hx, Kx = Bx in xx.props ? xx.props[Bx] : null === (Ex = xx.type.defaultProps) || void 0 === Ex ? void 0 : Ex[Bx],
                    rx = "hide" in xx.props ? xx.props.hide : null === (Hx = xx.type.defaultProps) || void 0 === Hx ? void 0 : Hx.hide;
                  return Kx === Ax && (tx || !rx)
                })), dx, rx, px);
                lx && (bx = lx)
              }!Zx || "number" !== Sx && "auto" === ax || (Dx = (0, nx.E)(Fx, dx, "category"))
            } else bx = Zx ? cx()(0, Xx) : ox && ox[Ax] && ox[Ax].hasStack && "number" === Sx ? "expand" === Px ? [0, 1] : (0, nx.J)(ox[Ax].stackGroups, fx, Tx) : (0, nx.H)(Fx, Kx.filter((function(xx) {
              var Ex = Bx in xx.props ? xx.props[Bx] : xx.type.defaultProps[Bx],
                Hx = "hide" in xx.props ? xx.props.hide : xx.type.defaultProps.hide;
              return Ex === Ax && (tx || !Hx)
            })), Sx, px, !0);
            if ("number" === Sx) bx = wE(hx, bx, Ax, rx, Rx), Vx && (bx = (0, nx.qb)(Vx, bx, Gx));
            else if ("category" === Sx && Vx) {
              var yx = Vx;
              bx.every((function(xx) {
                return yx.indexOf(xx) >= 0
              })) && (bx = yx)
            }
          }
          return RH(RH({}, Ex), {}, tH({}, Ax, RH(RH({}, Yx), {}, {
            axisType: rx,
            domain: bx,
            categoricalDomain: Dx,
            duplicateDomain: Qx,
            originalDomain: null !== (jx = Yx.domain) && void 0 !== jx ? jx : qx,
            isCategorical: Zx,
            layout: px
          })))
        }), {})
      },
      VH = function(xx, Ex) {
        var Hx = Ex.axisType,
          Kx = void 0 === Hx ? "xAxis" : Hx,
          rx = Ex.AxisComp,
          vx = Ex.graphicalItems,
          Bx = Ex.stackGroups,
          ox = Ex.dataStartIndex,
          fx = Ex.dataEndIndex,
          Tx = xx.children,
          hx = "".concat(Kx, "Id"),
          Px = (0, Ax.h)(Tx, rx),
          Zx = {};
        return Px && Px.length ? Zx = gH(xx, {
          axes: Px,
          graphicalItems: vx,
          axisType: Kx,
          axisIdKey: hx,
          stackGroups: Bx,
          dataStartIndex: ox,
          dataEndIndex: fx
        }) : vx && vx.length && (Zx = function(xx, Ex) {
          var Hx = Ex.graphicalItems,
            Kx = Ex.Axis,
            rx = Ex.axisType,
            vx = Ex.axisIdKey,
            Bx = Ex.stackGroups,
            ox = Ex.dataStartIndex,
            fx = Ex.dataEndIndex,
            Tx = xx.layout,
            hx = xx.children,
            Px = DH(xx.data, {
              graphicalItems: Hx,
              dataStartIndex: ox,
              dataEndIndex: fx
            }),
            Zx = Px.length,
            jx = (0, nx.fb)(Tx, rx),
            Yx = -1;
          return Hx.reduce((function(xx, Ex) {
            var Sx, dx = (void 0 !== Ex.type.defaultProps ? RH(RH({}, Ex.type.defaultProps), Ex.props) : Ex.props)[vx],
              Gx = FH("number");
            return xx[dx] ? xx : (Yx++, jx ? Sx = cx()(0, Zx) : Bx && Bx[dx] && Bx[dx].hasStack ? (Sx = (0, nx.J)(Bx[dx].stackGroups, ox, fx), Sx = wE(hx, Sx, dx, rx)) : (Sx = (0, nx.qb)(Gx, (0, nx.H)(Px, Hx.filter((function(xx) {
              var Ex, Hx, Kx = vx in xx.props ? xx.props[vx] : null === (Ex = xx.type.defaultProps) || void 0 === Ex ? void 0 : Ex[vx],
                rx = "hide" in xx.props ? xx.props.hide : null === (Hx = xx.type.defaultProps) || void 0 === Hx ? void 0 : Hx.hide;
              return Kx === dx && !rx
            })), "number", Tx), Kx.defaultProps.allowDataOverflow), Sx = wE(hx, Sx, dx, rx)), RH(RH({}, xx), {}, tH({}, dx, RH(RH({
              axisType: rx
            }, Kx.defaultProps), {}, {
              hide: !0,
              orientation: px()(bH, "".concat(rx, ".").concat(Yx % 2), null),
              domain: Sx,
              originalDomain: Gx,
              isCategorical: jx,
              layout: Tx
            }))))
          }), {})
        }(xx, {
          Axis: rx,
          graphicalItems: vx,
          axisType: Kx,
          axisIdKey: hx,
          stackGroups: Bx,
          dataStartIndex: ox,
          dataEndIndex: fx
        })), Zx
      },
      IH = function(xx) {
        var Ex = xx.children,
          Hx = xx.defaultShowTooltip,
          Kx = (0, Ax.l)(Ex, Wx),
          rx = 0,
          vx = 0;
        return xx.data && 0 !== xx.data.length && (vx = xx.data.length - 1), Kx && Kx.props && (Kx.props.startIndex >= 0 && (rx = Kx.props.startIndex), Kx.props.endIndex >= 0 && (vx = Kx.props.endIndex)), {
          chartX: 0,
          chartY: 0,
          dataStartIndex: rx,
          dataEndIndex: vx,
          activeTooltipIndex: -1,
          isTooltipActive: Boolean(Hx)
        }
      },
      lH = function(xx) {
        return "horizontal" === xx ? {
          numericAxisName: "yAxis",
          cateAxisName: "xAxis"
        } : "vertical" === xx ? {
          numericAxisName: "xAxis",
          cateAxisName: "yAxis"
        } : "centric" === xx ? {
          numericAxisName: "radiusAxis",
          cateAxisName: "angleAxis"
        } : {
          numericAxisName: "angleAxis",
          cateAxisName: "radiusAxis"
        }
      },
      yH = function(xx, Ex) {
        return "xAxis" === Ex ? xx[Ex].width : "yAxis" === Ex ? xx[Ex].height : void 0
      },
      UH = function(xx) {
        var Ex = xx.chartName,
          Hx = xx.GraphicalChild,
          rx = xx.defaultTooltipEventType,
          Bx = void 0 === rx ? "axis" : rx,
          fx = xx.validateTooltipEventTypes,
          cx = void 0 === fx ? ["axis"] : fx,
          Tx = xx.axisComponents,
          hx = xx.legendContent,
          Zx = xx.formatAxisMap,
          bx = xx.defaultProps,
          Qx = function(xx, Ex) {
            var Hx = Ex.graphicalItems,
              Kx = Ex.stackGroups,
              rx = Ex.offset,
              Bx = Ex.updateId,
              ox = Ex.dataStartIndex,
              fx = Ex.dataEndIndex,
              cx = xx.barSize,
              px = xx.layout,
              hx = xx.barGap,
              Px = xx.barCategoryGap,
              Zx = xx.maxBarSize,
              jx = lH(px),
              Yx = jx.numericAxisName,
              dx = jx.cateAxisName,
              Gx = function(xx) {
                return !(!xx || !xx.length) && xx.some((function(xx) {
                  var Ex = (0, Ax.n)(xx && xx.type);
                  return Ex && Ex.indexOf("Bar") >= 0
                }))
              }(Hx),
              ux = [];
            return Hx.forEach((function(Hx, jx) {
              var ax = DH(xx.data, {
                  graphicalItems: [Hx],
                  dataStartIndex: ox,
                  dataEndIndex: fx
                }),
                Rx = void 0 !== Hx.type.defaultProps ? RH(RH({}, Hx.type.defaultProps), Hx.props) : Hx.props,
                tx = Rx.dataKey,
                bx = Rx.maxBarSize,
                Qx = Rx["".concat(Yx, "Id")],
                wx = Rx["".concat(dx, "Id")],
                Dx = Tx.reduce((function(xx, Hx) {
                  var Kx = Ex["".concat(Hx.axisType, "Map")],
                    rx = Rx["".concat(Hx.axisType, "Id")];
                  Kx && Kx[rx] || "zAxis" === Hx.axisType || (0, Sx.e)(!1);
                  var vx = Kx[rx];
                  return RH(RH({}, xx), {}, tH(tH({}, Hx.axisType, vx), "".concat(Hx.axisType, "Ticks"), (0, nx.T)(vx)))
                }), {}),
                Fx = Dx[dx],
                Xx = Dx["".concat(dx, "Ticks")],
                qx = Kx && Kx[Qx] && Kx[Qx].hasStack && (0, nx.R)(Hx, Kx[Qx].stackGroups),
                gx = (0, Ax.n)(Hx.type).indexOf("Bar") >= 0,
                Vx = (0, nx.o)(Fx, Xx),
                Ix = [],
                lx = Gx && (0, nx.u)({
                  barSize: cx,
                  stackGroups: Kx,
                  totalSize: yH(Dx, dx)
                });
              if (gx) {
                var yx, Ux, kx = vx()(bx) ? Zx : bx,
                  Mx = null !== (yx = null !== (Ux = (0, nx.o)(Fx, Xx, !0)) && void 0 !== Ux ? Ux : kx) && void 0 !== yx ? yx : 0;
                Ix = (0, nx.s)({
                  barGap: hx,
                  barCategoryGap: Px,
                  bandSize: Mx !== Vx ? Mx : Vx,
                  sizeList: lx[wx],
                  maxBarSize: kx
                }), Mx !== Vx && (Ix = Ix.map((function(xx) {
                  return RH(RH({}, xx), {}, {
                    position: RH(RH({}, xx.position), {}, {
                      offset: xx.position.offset - Mx / 2
                    })
                  })
                })))
              }
              var Jx = Hx && Hx.type && Hx.type.getComposedData;
              Jx && ux.push({
                props: RH(RH({}, Jx(RH(RH({}, Dx), {}, {
                  displayedData: ax,
                  props: xx,
                  dataKey: tx,
                  item: Hx,
                  bandSize: Vx,
                  barPosition: Ix,
                  offset: rx,
                  stackedData: qx,
                  layout: px,
                  dataStartIndex: ox,
                  dataEndIndex: fx
                }))), {}, tH(tH(tH({
                  key: Hx.key || "item-".concat(jx)
                }, Yx, Dx[Yx]), dx, Dx[dx]), "animationId", Bx)),
                childIndex: (0, Ax.w)(Hx, xx.children),
                item: Hx
              })
            })), ux
          },
          Dx = function(xx, Kx) {
            var rx = xx.props,
              vx = xx.dataStartIndex,
              Bx = xx.dataEndIndex,
              ox = xx.updateId;
            if (!(0, Ax.C)({
                props: rx
              })) return null;
            var fx = rx.children,
              cx = rx.layout,
              hx = rx.stackOffset,
              jx = rx.data,
              Yx = rx.reverseStackOrder,
              Sx = lH(cx),
              dx = Sx.numericAxisName,
              Gx = Sx.cateAxisName,
              ux = (0, Ax.h)(fx, Hx),
              Rx = (0, nx.P)(jx, ux, "".concat(dx, "Id"), "".concat(Gx, "Id"), hx, Yx),
              tx = Tx.reduce((function(xx, Ex) {
                var Hx = "".concat(Ex.axisType, "Map");
                return RH(RH({}, xx), {}, tH({}, Hx, VH(rx, RH(RH({}, Ex), {}, {
                  graphicalItems: ux,
                  stackGroups: Ex.axisType === dx && Rx,
                  dataStartIndex: vx,
                  dataEndIndex: Bx
                }))))
              }), {}),
              bx = function(xx, Ex) {
                var Hx = xx.props,
                  Kx = xx.graphicalItems,
                  rx = xx.xAxisMap,
                  vx = void 0 === rx ? {} : rx,
                  Bx = xx.yAxisMap,
                  ox = void 0 === Bx ? {} : Bx,
                  fx = Hx.width,
                  cx = Hx.height,
                  Tx = Hx.children,
                  hx = Hx.margin || {},
                  Px = (0, Ax.l)(Tx, Wx),
                  Zx = (0, Ax.l)(Tx, ax.c),
                  jx = Object.keys(ox).reduce((function(xx, Ex) {
                    var Hx = ox[Ex],
                      Kx = Hx.orientation;
                    return Hx.mirror || Hx.hide ? xx : RH(RH({}, xx), {}, tH({}, Kx, xx[Kx] + Hx.width))
                  }), {
                    left: hx.left || 0,
                    right: hx.right || 0
                  }),
                  Yx = Object.keys(vx).reduce((function(xx, Ex) {
                    var Hx = vx[Ex],
                      Kx = Hx.orientation;
                    return Hx.mirror || Hx.hide ? xx : RH(RH({}, xx), {}, tH({}, Kx, px()(xx, "".concat(Kx)) + Hx.height))
                  }), {
                    top: hx.top || 0,
                    bottom: hx.bottom || 0
                  }),
                  Sx = RH(RH({}, Yx), jx),
                  dx = Sx.bottom;
                Px && (Sx.bottom += Px.props.height || Wx.defaultProps.height), Zx && Ex && (Sx = (0, nx.d)(Sx, Kx, Hx, Ex));
                var Gx = fx - Sx.left - Sx.right,
                  ux = cx - Sx.top - Sx.bottom;
                return RH(RH({
                  brushBottom: dx
                }, Sx), {}, {
                  width: Math.max(Gx, 0),
                  height: Math.max(ux, 0)
                })
              }(RH(RH({}, tx), {}, {
                props: rx,
                graphicalItems: ux
              }), null === Kx || void 0 === Kx ? void 0 : Kx.legendBBox);
            Object.keys(tx).forEach((function(xx) {
              tx[xx] = Zx(rx, tx[xx], bx, xx.replace("Map", ""), Ex)
            }));
            var Dx = function(xx) {
                var Ex = (0, wx.h)(xx),
                  Hx = (0, nx.T)(Ex, !1, !0);
                return {
                  tooltipTicks: Hx,
                  orderedTooltipTicks: Px()(Hx, (function(xx) {
                    return xx.coordinate
                  })),
                  tooltipAxis: Ex,
                  tooltipAxisBandSize: (0, nx.o)(Ex, Hx)
                }
              }(tx["".concat(Gx, "Map")]),
              Fx = Qx(rx, RH(RH({}, tx), {}, {
                dataStartIndex: vx,
                dataEndIndex: Bx,
                updateId: ox,
                graphicalItems: ux,
                stackGroups: Rx,
                offset: bx
              }));
            return RH(RH({
              formattedGraphicalItems: Fx,
              graphicalItems: ux,
              offset: bx,
              stackGroups: Rx
            }, Dx), tx)
          },
          Fx = function(xx) {
            function Hx(xx) {
              var rx, Bx, fx;
              return function(xx, Ex) {
                if (!(xx instanceof Ex)) throw new TypeError("Cannot call a class as a function")
              }(this, Hx), tH(fx = ZH(this, Hx, [xx]), "eventEmitterSymbol", Symbol("rechartsEventEmitter")), tH(fx, "accessibilityManager", new kE), tH(fx, "handleLegendBBoxUpdate", (function(xx) {
                if (xx) {
                  var Ex = fx.state,
                    Hx = Ex.dataStartIndex,
                    Kx = Ex.dataEndIndex,
                    rx = Ex.updateId;
                  fx.setState(RH({
                    legendBBox: xx
                  }, Dx({
                    props: fx.props,
                    dataStartIndex: Hx,
                    dataEndIndex: Kx,
                    updateId: rx
                  }, RH(RH({}, fx.state), {}, {
                    legendBBox: xx
                  }))))
                }
              })), tH(fx, "handleReceiveSyncEvent", (function(xx, Ex, Hx) {
                if (fx.props.syncId === xx) {
                  if (Hx === fx.eventEmitterSymbol && "function" !== typeof fx.props.syncMethod) return;
                  fx.applySyncEvent(Ex)
                }
              })), tH(fx, "handleBrushChange", (function(xx) {
                var Ex = xx.startIndex,
                  Hx = xx.endIndex;
                if (Ex !== fx.state.dataStartIndex || Hx !== fx.state.dataEndIndex) {
                  var Kx = fx.state.updateId;
                  fx.setState((function() {
                    return RH({
                      dataStartIndex: Ex,
                      dataEndIndex: Hx
                    }, Dx({
                      props: fx.props,
                      dataStartIndex: Ex,
                      dataEndIndex: Hx,
                      updateId: Kx
                    }, fx.state))
                  })), fx.triggerSyncEvent({
                    dataStartIndex: Ex,
                    dataEndIndex: Hx
                  })
                }
              })), tH(fx, "handleMouseEnter", (function(xx) {
                var Ex = fx.getMouseInfo(xx);
                if (Ex) {
                  var Hx = RH(RH({}, Ex), {}, {
                    isTooltipActive: !0
                  });
                  fx.setState(Hx), fx.triggerSyncEvent(Hx);
                  var Kx = fx.props.onMouseEnter;
                  ox()(Kx) && Kx(Hx, xx)
                }
              })), tH(fx, "triggeredAfterMouseMove", (function(xx) {
                var Ex = fx.getMouseInfo(xx),
                  Hx = Ex ? RH(RH({}, Ex), {}, {
                    isTooltipActive: !0
                  }) : {
                    isTooltipActive: !1
                  };
                fx.setState(Hx), fx.triggerSyncEvent(Hx);
                var Kx = fx.props.onMouseMove;
                ox()(Kx) && Kx(Hx, xx)
              })), tH(fx, "handleItemMouseEnter", (function(xx) {
                fx.setState((function() {
                  return {
                    isTooltipActive: !0,
                    activeItem: xx,
                    activePayload: xx.tooltipPayload,
                    activeCoordinate: xx.tooltipPosition || {
                      x: xx.cx,
                      y: xx.cy
                    }
                  }
                }))
              })), tH(fx, "handleItemMouseLeave", (function() {
                fx.setState((function() {
                  return {
                    isTooltipActive: !1
                  }
                }))
              })), tH(fx, "handleMouseMove", (function(xx) {
                xx.persist(), fx.throttleTriggeredAfterMouseMove(xx)
              })), tH(fx, "handleMouseLeave", (function(xx) {
                fx.throttleTriggeredAfterMouseMove.cancel();
                var Ex = {
                  isTooltipActive: !1
                };
                fx.setState(Ex), fx.triggerSyncEvent(Ex);
                var Hx = fx.props.onMouseLeave;
                ox()(Hx) && Hx(Ex, xx)
              })), tH(fx, "handleOuterEvent", (function(xx) {
                var Ex, Hx = (0, Ax.q)(xx),
                  Kx = px()(fx.props, "".concat(Hx));
                Hx && ox()(Kx) && Kx(null !== (Ex = /.*touch.*/i.test(Hx) ? fx.getMouseInfo(xx.changedTouches[0]) : fx.getMouseInfo(xx)) && void 0 !== Ex ? Ex : {}, xx)
              })), tH(fx, "handleClick", (function(xx) {
                var Ex = fx.getMouseInfo(xx);
                if (Ex) {
                  var Hx = RH(RH({}, Ex), {}, {
                    isTooltipActive: !0
                  });
                  fx.setState(Hx), fx.triggerSyncEvent(Hx);
                  var Kx = fx.props.onClick;
                  ox()(Kx) && Kx(Hx, xx)
                }
              })), tH(fx, "handleMouseDown", (function(xx) {
                var Ex = fx.props.onMouseDown;
                ox()(Ex) && Ex(fx.getMouseInfo(xx), xx)
              })), tH(fx, "handleMouseUp", (function(xx) {
                var Ex = fx.props.onMouseUp;
                ox()(Ex) && Ex(fx.getMouseInfo(xx), xx)
              })), tH(fx, "handleTouchMove", (function(xx) {
                null != xx.changedTouches && xx.changedTouches.length > 0 && fx.throttleTriggeredAfterMouseMove(xx.changedTouches[0])
              })), tH(fx, "handleTouchStart", (function(xx) {
                null != xx.changedTouches && xx.changedTouches.length > 0 && fx.handleMouseDown(xx.changedTouches[0])
              })), tH(fx, "handleTouchEnd", (function(xx) {
                null != xx.changedTouches && xx.changedTouches.length > 0 && fx.handleMouseUp(xx.changedTouches[0])
              })), tH(fx, "handleDoubleClick", (function(xx) {
                var Ex = fx.props.onDoubleClick;
                ox()(Ex) && Ex(fx.getMouseInfo(xx), xx)
              })), tH(fx, "handleContextMenu", (function(xx) {
                var Ex = fx.props.onContextMenu;
                ox()(Ex) && Ex(fx.getMouseInfo(xx), xx)
              })), tH(fx, "triggerSyncEvent", (function(xx) {
                void 0 !== fx.props.syncId && qE.emit(gE, fx.props.syncId, xx, fx.eventEmitterSymbol)
              })), tH(fx, "applySyncEvent", (function(xx) {
                var Ex = fx.props,
                  Hx = Ex.layout,
                  Kx = Ex.syncMethod,
                  rx = fx.state.updateId,
                  vx = xx.dataStartIndex,
                  Bx = xx.dataEndIndex;
                if (void 0 !== xx.dataStartIndex || void 0 !== xx.dataEndIndex) fx.setState(RH({
                  dataStartIndex: vx,
                  dataEndIndex: Bx
                }, Dx({
                  props: fx.props,
                  dataStartIndex: vx,
                  dataEndIndex: Bx,
                  updateId: rx
                }, fx.state)));
                else if (void 0 !== xx.activeTooltipIndex) {
                  var ox = xx.chartX,
                    cx = xx.chartY,
                    Tx = xx.activeTooltipIndex,
                    px = fx.state,
                    hx = px.offset,
                    Px = px.tooltipTicks;
                  if (!hx) return;
                  if ("function" === typeof Kx) Tx = Kx(Px, xx);
                  else if ("value" === Kx) {
                    Tx = -1;
                    for (var Zx = 0; Zx < Px.length; Zx++)
                      if (Px[Zx].value === xx.activeLabel) {
                        Tx = Zx;
                        break
                      }
                  }
                  var jx = RH(RH({}, hx), {}, {
                      x: hx.left,
                      y: hx.top
                    }),
                    Yx = Math.min(ox, jx.x + jx.width),
                    Sx = Math.min(cx, jx.y + jx.height),
                    dx = Px[Tx] && Px[Tx].value,
                    Gx = XH(fx.state, fx.props.data, Tx),
                    ux = Px[Tx] ? {
                      x: "horizontal" === Hx ? Px[Tx].coordinate : Yx,
                      y: "horizontal" === Hx ? Sx : Px[Tx].coordinate
                    } : nH;
                  fx.setState(RH(RH({}, xx), {}, {
                    activeLabel: dx,
                    activeCoordinate: ux,
                    activePayload: Gx,
                    activeTooltipIndex: Tx
                  }))
                } else fx.setState(xx)
              })), tH(fx, "renderCursor", (function(xx) {
                var Hx, rx = fx.state,
                  vx = rx.isTooltipActive,
                  Bx = rx.activeCoordinate,
                  ox = rx.activePayload,
                  cx = rx.offset,
                  Tx = rx.activeTooltipIndex,
                  px = rx.tooltipAxisBandSize,
                  hx = fx.getTooltipEventType(),
                  Px = null !== (Hx = xx.props.active) && void 0 !== Hx ? Hx : vx,
                  Zx = fx.props.layout,
                  jx = xx.key || "_recharts-cursor";
                return Kx.createElement(vH, {
                  key: jx,
                  activeCoordinate: Bx,
                  activePayload: ox,
                  activeTooltipIndex: Tx,
                  chartName: Ex,
                  element: xx,
                  isActive: Px,
                  layout: Zx,
                  offset: cx,
                  tooltipAxisBandSize: px,
                  tooltipEventType: hx
                })
              })), tH(fx, "renderPolarAxis", (function(xx, Ex, Hx) {
                var rx = px()(xx, "type.axisType"),
                  vx = px()(fx.state, "".concat(rx, "Map")),
                  Bx = xx.type.defaultProps,
                  ox = void 0 !== Bx ? RH(RH({}, Bx), xx.props) : xx.props,
                  cx = vx && vx[ox["".concat(rx, "Id")]];
                return (0, Kx.cloneElement)(xx, RH(RH({}, cx), {}, {
                  className: (0, Yx.e)(rx, cx.className),
                  key: xx.key || "".concat(Ex, "-").concat(Hx),
                  ticks: (0, nx.T)(cx, !0)
                }))
              })), tH(fx, "renderPolarGrid", (function(xx) {
                var Ex = xx.props,
                  Hx = Ex.radialLines,
                  rx = Ex.polarAngles,
                  vx = Ex.polarRadius,
                  Bx = fx.state,
                  ox = Bx.radiusAxisMap,
                  cx = Bx.angleAxisMap,
                  Tx = (0, wx.h)(ox),
                  px = (0, wx.h)(cx),
                  hx = px.cx,
                  Px = px.cy,
                  Zx = px.innerRadius,
                  jx = px.outerRadius;
                return (0, Kx.cloneElement)(xx, {
                  polarAngles: Array.isArray(rx) ? rx : (0, nx.T)(px, !0).map((function(xx) {
                    return xx.coordinate
                  })),
                  polarRadius: Array.isArray(vx) ? vx : (0, nx.T)(Tx, !0).map((function(xx) {
                    return xx.coordinate
                  })),
                  cx: hx,
                  cy: Px,
                  innerRadius: Zx,
                  outerRadius: jx,
                  key: xx.key || "polar-grid",
                  radialLines: Hx
                })
              })), tH(fx, "renderLegend", (function() {
                var xx = fx.state.formattedGraphicalItems,
                  Ex = fx.props,
                  Hx = Ex.children,
                  rx = Ex.width,
                  vx = Ex.height,
                  Bx = fx.props.margin || {},
                  ox = rx - (Bx.left || 0) - (Bx.right || 0),
                  cx = (0, zx.d)({
                    children: Hx,
                    formattedGraphicalItems: xx,
                    legendWidth: ox,
                    legendContent: hx
                  });
                if (!cx) return null;
                var Tx = cx.item,
                  px = hH(cx, oH);
                return (0, Kx.cloneElement)(Tx, RH(RH({}, px), {}, {
                  chartWidth: rx,
                  chartHeight: vx,
                  margin: Bx,
                  onBBoxUpdate: fx.handleLegendBBoxUpdate
                }))
              })), tH(fx, "renderTooltip", (function() {
                var xx, Ex = fx.props,
                  Hx = Ex.children,
                  rx = Ex.accessibilityLayer,
                  vx = (0, Ax.l)(Hx, ux.c);
                if (!vx) return null;
                var Bx = fx.state,
                  ox = Bx.isTooltipActive,
                  cx = Bx.activeCoordinate,
                  Tx = Bx.activePayload,
                  px = Bx.activeLabel,
                  hx = Bx.offset,
                  Px = null !== (xx = vx.props.active) && void 0 !== xx ? xx : ox;
                return (0, Kx.cloneElement)(vx, {
                  viewBox: RH(RH({}, hx), {}, {
                    x: hx.left,
                    y: hx.top
                  }),
                  active: Px,
                  label: px,
                  payload: Px ? Tx : [],
                  coordinate: cx,
                  accessibilityLayer: rx
                })
              })), tH(fx, "renderBrush", (function(xx) {
                var Ex = fx.props,
                  Hx = Ex.margin,
                  rx = Ex.data,
                  vx = fx.state,
                  Bx = vx.offset,
                  ox = vx.dataStartIndex,
                  cx = vx.dataEndIndex,
                  Tx = vx.updateId;
                return (0, Kx.cloneElement)(xx, {
                  key: xx.key || "_recharts-brush",
                  onChange: (0, nx.i)(fx.handleBrushChange, xx.props.onChange),
                  data: rx,
                  x: (0, wx.B)(xx.props.x) ? xx.props.x : Bx.left,
                  y: (0, wx.B)(xx.props.y) ? xx.props.y : Bx.top + Bx.height + Bx.brushBottom - (Hx.bottom || 0),
                  width: (0, wx.B)(xx.props.width) ? xx.props.width : Bx.width,
                  startIndex: ox,
                  endIndex: cx,
                  updateId: "brush-".concat(Tx)
                })
              })), tH(fx, "renderReferenceElement", (function(xx, Ex, Hx) {
                if (!xx) return null;
                var rx = fx.clipPathId,
                  vx = fx.state,
                  Bx = vx.xAxisMap,
                  ox = vx.yAxisMap,
                  cx = vx.offset,
                  Tx = xx.type.defaultProps || {},
                  px = xx.props,
                  hx = px.xAxisId,
                  Px = void 0 === hx ? Tx.xAxisId : hx,
                  Zx = px.yAxisId,
                  jx = void 0 === Zx ? Tx.yAxisId : Zx;
                return (0, Kx.cloneElement)(xx, {
                  key: xx.key || "".concat(Ex, "-").concat(Hx),
                  xAxis: Bx[Px],
                  yAxis: ox[jx],
                  viewBox: {
                    x: cx.left,
                    y: cx.top,
                    width: cx.width,
                    height: cx.height
                  },
                  clipPathId: rx
                })
              })), tH(fx, "renderActivePoints", (function(xx) {
                var Ex = xx.item,
                  Kx = xx.activePoint,
                  rx = xx.basePoint,
                  vx = xx.childIndex,
                  Bx = xx.isRange,
                  ox = [],
                  fx = Ex.props.key,
                  cx = void 0 !== Ex.item.type.defaultProps ? RH(RH({}, Ex.item.type.defaultProps), Ex.item.props) : Ex.item.props,
                  Tx = cx.activeDot,
                  px = RH(RH({
                    index: vx,
                    dataKey: cx.dataKey,
                    cx: Kx.x,
                    cy: Kx.y,
                    r: 4,
                    fill: (0, nx.L)(Ex.item),
                    strokeWidth: 2,
                    stroke: "#fff",
                    payload: Kx.payload,
                    value: Kx.value
                  }, (0, Ax.e)(Tx, !1)), (0, VE.j)(Tx));
                return ox.push(Hx.renderActiveDot(Tx, px, "".concat(fx, "-activePoint-").concat(vx))), rx ? ox.push(Hx.renderActiveDot(Tx, RH(RH({}, px), {}, {
                  cx: rx.x,
                  cy: rx.y
                }), "".concat(fx, "-basePoint-").concat(vx))) : Bx && ox.push(null), ox
              })), tH(fx, "renderGraphicChild", (function(xx, Ex, Hx) {
                var rx = fx.filterFormatItem(xx, Ex, Hx);
                if (!rx) return null;
                var Bx = fx.getTooltipEventType(),
                  ox = fx.state,
                  cx = ox.isTooltipActive,
                  Tx = ox.tooltipAxis,
                  px = ox.activeTooltipIndex,
                  hx = ox.activeLabel,
                  Px = fx.props.children,
                  Zx = (0, Ax.l)(Px, ux.c),
                  jx = rx.props,
                  Yx = jx.points,
                  Sx = jx.isRange,
                  dx = jx.baseLine,
                  Gx = void 0 !== rx.item.type.defaultProps ? RH(RH({}, rx.item.type.defaultProps), rx.item.props) : rx.item.props,
                  ax = Gx.activeDot,
                  Rx = Gx.hide,
                  tx = Gx.activeBar,
                  bx = Gx.activeShape,
                  Qx = Boolean(!Rx && cx && Zx && (ax || tx || bx)),
                  Dx = {};
                "axis" !== Bx && Zx && "click" === Zx.props.trigger ? Dx = {
                  onClick: (0, nx.i)(fx.handleItemMouseEnter, xx.props.onClick)
                } : "axis" !== Bx && (Dx = {
                  onMouseLeave: (0, nx.i)(fx.handleItemMouseLeave, xx.props.onMouseLeave),
                  onMouseEnter: (0, nx.i)(fx.handleItemMouseEnter, xx.props.onMouseEnter)
                });
                var Fx = (0, Kx.cloneElement)(xx, RH(RH({}, rx.props), Dx));
                if (Qx) {
                  if (!(px >= 0)) {
                    var Xx, qx = (null !== (Xx = fx.getItemByXY(fx.state.activeCoordinate)) && void 0 !== Xx ? Xx : {
                        graphicalItem: Fx
                      }).graphicalItem,
                      gx = qx.item,
                      Vx = void 0 === gx ? xx : gx,
                      Ix = qx.childIndex,
                      lx = RH(RH(RH({}, rx.props), Dx), {}, {
                        activeIndex: Ix
                      });
                    return [(0, Kx.cloneElement)(Vx, lx), null, null]
                  }
                  var yx, Ux;
                  if (Tx.dataKey && !Tx.allowDuplicatedCategory) {
                    var kx = "function" === typeof Tx.dataKey ? function(xx) {
                      return "function" === typeof Tx.dataKey ? Tx.dataKey(xx.payload) : null
                    } : "payload.".concat(Tx.dataKey.toString());
                    yx = (0, wx.e)(Yx, kx, hx), Ux = Sx && dx && (0, wx.e)(dx, kx, hx)
                  } else yx = null === Yx || void 0 === Yx ? void 0 : Yx[px], Ux = Sx && dx && dx[px];
                  if (bx || tx) {
                    var Mx = void 0 !== xx.props.activeIndex ? xx.props.activeIndex : px;
                    return [(0, Kx.cloneElement)(xx, RH(RH(RH({}, rx.props), Dx), {}, {
                      activeIndex: Mx
                    })), null, null]
                  }
                  if (!vx()(yx)) return [Fx].concat(dH(fx.renderActivePoints({
                    item: rx,
                    activePoint: yx,
                    basePoint: Ux,
                    childIndex: px,
                    isRange: Sx
                  })))
                }
                return Sx ? [Fx, null, null] : [Fx, null]
              })), tH(fx, "renderCustomized", (function(xx, Ex, Hx) {
                return (0, Kx.cloneElement)(xx, RH(RH({
                  key: "recharts-customized-".concat(Hx)
                }, fx.props), fx.state))
              })), tH(fx, "renderMap", {
                CartesianGrid: {
                  handler: wH,
                  once: !0
                },
                ReferenceArea: {
                  handler: fx.renderReferenceElement
                },
                ReferenceLine: {
                  handler: wH
                },
                ReferenceDot: {
                  handler: fx.renderReferenceElement
                },
                XAxis: {
                  handler: wH
                },
                YAxis: {
                  handler: wH
                },
                Brush: {
                  handler: fx.renderBrush,
                  once: !0
                },
                Bar: {
                  handler: fx.renderGraphicChild
                },
                Line: {
                  handler: fx.renderGraphicChild
                },
                Area: {
                  handler: fx.renderGraphicChild
                },
                Radar: {
                  handler: fx.renderGraphicChild
                },
                RadialBar: {
                  handler: fx.renderGraphicChild
                },
                Scatter: {
                  handler: fx.renderGraphicChild
                },
                Pie: {
                  handler: fx.renderGraphicChild
                },
                Funnel: {
                  handler: fx.renderGraphicChild
                },
                Tooltip: {
                  handler: fx.renderCursor,
                  once: !0
                },
                PolarGrid: {
                  handler: fx.renderPolarGrid,
                  once: !0
                },
                PolarAngleAxis: {
                  handler: fx.renderPolarAxis
                },
                PolarRadiusAxis: {
                  handler: fx.renderPolarAxis
                },
                Customized: {
                  handler: fx.renderCustomized
                }
              }), fx.clipPathId = "".concat(null !== (rx = xx.id) && void 0 !== rx ? rx : (0, wx.K)("recharts"), "-clip"), fx.throttleTriggeredAfterMouseMove = jx()(fx.triggeredAfterMouseMove, null !== (Bx = xx.throttleDelay) && void 0 !== Bx ? Bx : 1e3 / 60), fx.state = {}, fx
            }
            return function(xx, Ex) {
              if ("function" !== typeof Ex && null !== Ex) throw new TypeError("Super expression must either be null or a function");
              xx.prototype = Object.create(Ex && Ex.prototype, {
                constructor: {
                  value: xx,
                  writable: !0,
                  configurable: !0
                }
              }), Object.defineProperty(xx, "prototype", {
                writable: !1
              }), Ex && SH(xx, Ex)
            }(Hx, xx), rx = Hx, fx = [{
              key: "componentDidMount",
              value: function() {
                var xx, Ex;
                this.addListener(), this.accessibilityManager.setDetails({
                  container: this.container,
                  offset: {
                    left: null !== (xx = this.props.margin.left) && void 0 !== xx ? xx : 0,
                    top: null !== (Ex = this.props.margin.top) && void 0 !== Ex ? Ex : 0
                  },
                  coordinateList: this.state.tooltipTicks,
                  mouseHandlerCallback: this.triggeredAfterMouseMove,
                  layout: this.props.layout
                }), this.displayDefaultTooltip()
              }
            }, {
              key: "displayDefaultTooltip",
              value: function() {
                var xx = this.props,
                  Ex = xx.children,
                  Hx = xx.data,
                  Kx = xx.height,
                  rx = xx.layout,
                  vx = (0, Ax.l)(Ex, ux.c);
                if (vx) {
                  var Bx = vx.props.defaultIndex;
                  if (!("number" !== typeof Bx || Bx < 0 || Bx > this.state.tooltipTicks.length - 1)) {
                    var ox = this.state.tooltipTicks[Bx] && this.state.tooltipTicks[Bx].value,
                      fx = XH(this.state, Hx, Bx, ox),
                      cx = this.state.tooltipTicks[Bx].coordinate,
                      Tx = (this.state.offset.top + Kx) / 2,
                      px = "horizontal" === rx ? {
                        x: cx,
                        y: Tx
                      } : {
                        y: cx,
                        x: Tx
                      },
                      hx = this.state.formattedGraphicalItems.find((function(xx) {
                        return "Scatter" === xx.item.type.name
                      }));
                    hx && (px = RH(RH({}, px), hx.props.points[Bx].tooltipPosition), fx = hx.props.points[Bx].tooltipPayload);
                    var Px = {
                      activeTooltipIndex: Bx,
                      isTooltipActive: !0,
                      activeLabel: ox,
                      activePayload: fx,
                      activeCoordinate: px
                    };
                    this.setState(Px), this.renderCursor(vx), this.accessibilityManager.setIndex(Bx)
                  }
                }
              }
            }, {
              key: "getSnapshotBeforeUpdate",
              value: function(xx, Ex) {
                return this.props.accessibilityLayer ? (this.state.tooltipTicks !== Ex.tooltipTicks && this.accessibilityManager.setDetails({
                  coordinateList: this.state.tooltipTicks
                }), this.props.layout !== xx.layout && this.accessibilityManager.setDetails({
                  layout: this.props.layout
                }), this.props.margin !== xx.margin && this.accessibilityManager.setDetails({
                  offset: {
                    left: null !== (Hx = this.props.margin.left) && void 0 !== Hx ? Hx : 0,
                    top: null !== (Kx = this.props.margin.top) && void 0 !== Kx ? Kx : 0
                  }
                }), null) : null;
                var Hx, Kx
              }
            }, {
              key: "componentDidUpdate",
              value: function(xx) {
                (0, Ax.u)([(0, Ax.l)(xx.children, ux.c)], [(0, Ax.l)(this.props.children, ux.c)]) || this.displayDefaultTooltip()
              }
            }, {
              key: "componentWillUnmount",
              value: function() {
                this.removeListener(), this.throttleTriggeredAfterMouseMove.cancel()
              }
            }, {
              key: "getTooltipEventType",
              value: function() {
                var xx = (0, Ax.l)(this.props.children, ux.c);
                if (xx && "boolean" === typeof xx.props.shared) {
                  var Ex = xx.props.shared ? "axis" : "item";
                  return cx.indexOf(Ex) >= 0 ? Ex : Bx
                }
                return Bx
              }
            }, {
              key: "getMouseInfo",
              value: function(xx) {
                if (!this.container) return null;
                var Ex = this.container,
                  Hx = Ex.getBoundingClientRect(),
                  Kx = (0, ix.c)(Hx),
                  rx = {
                    chartX: Math.round(xx.pageX - Kx.left),
                    chartY: Math.round(xx.pageY - Kx.top)
                  },
                  vx = Hx.width / Ex.offsetWidth || 1,
                  Bx = this.inRange(rx.chartX, rx.chartY, vx);
                if (!Bx) return null;
                var ox = this.state,
                  fx = ox.xAxisMap,
                  cx = ox.yAxisMap,
                  Tx = this.getTooltipEventType(),
                  px = qH(this.state, this.props.data, this.props.layout, Bx);
                if ("axis" !== Tx && fx && cx) {
                  var hx = (0, wx.h)(fx).scale,
                    Px = (0, wx.h)(cx).scale,
                    Zx = hx && hx.invert ? hx.invert(rx.chartX) : null,
                    jx = Px && Px.invert ? Px.invert(rx.chartY) : null;
                  return RH(RH({}, rx), {}, {
                    xValue: Zx,
                    yValue: jx
                  }, px)
                }
                return px ? RH(RH({}, rx), px) : null
              }
            }, {
              key: "inRange",
              value: function(xx, Ex) {
                var Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
                  Kx = this.props.layout,
                  rx = xx / Hx,
                  vx = Ex / Hx;
                if ("horizontal" === Kx || "vertical" === Kx) {
                  var Bx = this.state.offset;
                  return rx >= Bx.left && rx <= Bx.left + Bx.width && vx >= Bx.top && vx <= Bx.top + Bx.height ? {
                    x: rx,
                    y: vx
                  } : null
                }
                var ox = this.state,
                  fx = ox.angleAxisMap,
                  cx = ox.radiusAxisMap;
                if (fx && cx) {
                  var Tx = (0, wx.h)(fx);
                  return (0, DE.f)({
                    x: rx,
                    y: vx
                  }, Tx)
                }
                return null
              }
            }, {
              key: "parseEventsOfWrapper",
              value: function() {
                var xx = this.props.children,
                  Ex = this.getTooltipEventType(),
                  Hx = (0, Ax.l)(xx, ux.c),
                  Kx = {};
                return Hx && "axis" === Ex && (Kx = "click" === Hx.props.trigger ? {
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
                }), RH(RH({}, (0, VE.j)(this.props, this.handleOuterEvent)), Kx)
              }
            }, {
              key: "addListener",
              value: function() {
                qE.on(gE, this.handleReceiveSyncEvent)
              }
            }, {
              key: "removeListener",
              value: function() {
                qE.removeListener(gE, this.handleReceiveSyncEvent)
              }
            }, {
              key: "filterFormatItem",
              value: function(xx, Ex, Hx) {
                for (var Kx = this.state.formattedGraphicalItems, rx = 0, vx = Kx.length; rx < vx; rx++) {
                  var Bx = Kx[rx];
                  if (Bx.item === xx || Bx.props.key === xx.key || Ex === (0, Ax.n)(Bx.item.type) && Hx === Bx.childIndex) return Bx
                }
                return null
              }
            }, {
              key: "renderClipPath",
              value: function() {
                var xx = this.clipPathId,
                  Ex = this.state.offset,
                  Hx = Ex.left,
                  rx = Ex.top,
                  vx = Ex.height,
                  Bx = Ex.width;
                return Kx.createElement("defs", null, Kx.createElement("clipPath", {
                  id: xx
                }, Kx.createElement("rect", {
                  x: Hx,
                  y: rx,
                  height: vx,
                  width: Bx
                })))
              }
            }, {
              key: "getXScales",
              value: function() {
                var xx = this.state.xAxisMap;
                return xx ? Object.entries(xx).reduce((function(xx, Ex) {
                  var Hx = pH(Ex, 2),
                    Kx = Hx[0],
                    rx = Hx[1];
                  return RH(RH({}, xx), {}, tH({}, Kx, rx.scale))
                }), {}) : null
              }
            }, {
              key: "getYScales",
              value: function() {
                var xx = this.state.yAxisMap;
                return xx ? Object.entries(xx).reduce((function(xx, Ex) {
                  var Hx = pH(Ex, 2),
                    Kx = Hx[0],
                    rx = Hx[1];
                  return RH(RH({}, xx), {}, tH({}, Kx, rx.scale))
                }), {}) : null
              }
            }, {
              key: "getXScaleByAxisId",
              value: function(xx) {
                var Ex;
                return null === (Ex = this.state.xAxisMap) || void 0 === Ex || null === (Ex = Ex[xx]) || void 0 === Ex ? void 0 : Ex.scale
              }
            }, {
              key: "getYScaleByAxisId",
              value: function(xx) {
                var Ex;
                return null === (Ex = this.state.yAxisMap) || void 0 === Ex || null === (Ex = Ex[xx]) || void 0 === Ex ? void 0 : Ex.scale
              }
            }, {
              key: "getItemByXY",
              value: function(xx) {
                var Ex = this.state,
                  Hx = Ex.formattedGraphicalItems,
                  Kx = Ex.activeItem;
                if (Hx && Hx.length)
                  for (var rx = 0, vx = Hx.length; rx < vx; rx++) {
                    var Bx = Hx[rx],
                      ox = Bx.props,
                      fx = Bx.item,
                      cx = void 0 !== fx.type.defaultProps ? RH(RH({}, fx.type.defaultProps), fx.props) : fx.props,
                      Tx = (0, Ax.n)(fx.type);
                    if ("Bar" === Tx) {
                      var px = (ox.data || []).find((function(Ex) {
                        return (0, tx.g)(xx, Ex)
                      }));
                      if (px) return {
                        graphicalItem: Bx,
                        payload: px
                      }
                    } else if ("RadialBar" === Tx) {
                      var hx = (ox.data || []).find((function(Ex) {
                        return (0, DE.f)(xx, Ex)
                      }));
                      if (hx) return {
                        graphicalItem: Bx,
                        payload: hx
                      }
                    } else if ((0, ME.h)(Bx, Kx) || (0, ME.l)(Bx, Kx) || (0, ME.p)(Bx, Kx)) {
                      var Px = (0, ME.e)({
                          graphicalItem: Bx,
                          activeTooltipItem: Kx,
                          itemData: cx.data
                        }),
                        Zx = void 0 === cx.activeIndex ? Px : cx.activeIndex;
                      return {
                        graphicalItem: RH(RH({}, Bx), {}, {
                          childIndex: Zx
                        }),
                        payload: (0, ME.p)(Bx, Kx) ? cx.data[Px] : Bx.props.data[Px]
                      }
                    }
                  }
                return null
              }
            }, {
              key: "render",
              value: function() {
                var xx = this;
                if (!(0, Ax.C)(this)) return null;
                var Ex, Hx, rx = this.props,
                  vx = rx.children,
                  Bx = rx.className,
                  ox = rx.width,
                  fx = rx.height,
                  cx = rx.style,
                  Tx = rx.compact,
                  px = rx.title,
                  hx = rx.desc,
                  Px = hH(rx, fH),
                  Zx = (0, Ax.e)(Px, !1);
                if (Tx) return Kx.createElement(BH.b, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, Kx.createElement(dx.b, TH({}, Zx, {
                  width: ox,
                  height: fx,
                  title: px,
                  desc: hx
                }), this.renderClipPath(), (0, Ax.A)(vx, this.renderMap)));
                this.props.accessibilityLayer && (Zx.tabIndex = null !== (Ex = this.props.tabIndex) && void 0 !== Ex ? Ex : 0, Zx.role = null !== (Hx = this.props.role) && void 0 !== Hx ? Hx : "application", Zx.onKeyDown = function(Ex) {
                  xx.accessibilityManager.keyboardEvent(Ex)
                }, Zx.onFocus = function() {
                  xx.accessibilityManager.focus()
                });
                var jx = this.parseEventsOfWrapper();
                return Kx.createElement(BH.b, {
                  state: this.state,
                  width: this.props.width,
                  height: this.props.height,
                  clipPathId: this.clipPathId
                }, Kx.createElement("div", TH({
                  className: (0, Yx.e)("recharts-wrapper", Bx),
                  style: RH({
                    position: "relative",
                    cursor: "default",
                    width: ox,
                    height: fx
                  }, cx)
                }, jx, {
                  ref: function(Ex) {
                    xx.container = Ex
                  }
                }), Kx.createElement(dx.b, TH({}, Zx, {
                  width: ox,
                  height: fx,
                  title: px,
                  desc: hx,
                  style: QH
                }), this.renderClipPath(), (0, Ax.A)(vx, this.renderMap)), this.renderLegend(), this.renderTooltip()))
              }
            }], fx && PH(rx.prototype, fx), Tx && PH(rx, Tx), Object.defineProperty(rx, "prototype", {
              writable: !1
            }), rx;
            var rx, fx, Tx
          }(Kx.Component);
        tH(Fx, "displayName", Ex), tH(Fx, "defaultProps", RH({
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
        }, bx)), tH(Fx, "getDerivedStateFromProps", (function(xx, Ex) {
          var Hx = xx.dataKey,
            Kx = xx.data,
            rx = xx.children,
            Bx = xx.width,
            ox = xx.height,
            fx = xx.layout,
            cx = xx.stackOffset,
            Tx = xx.margin,
            px = Ex.dataStartIndex,
            hx = Ex.dataEndIndex;
          if (void 0 === Ex.updateId) {
            var Px = IH(xx);
            return RH(RH(RH({}, Px), {}, {
              updateId: 0
            }, Dx(RH(RH({
              props: xx
            }, Px), {}, {
              updateId: 0
            }), Ex)), {}, {
              prevDataKey: Hx,
              prevData: Kx,
              prevWidth: Bx,
              prevHeight: ox,
              prevLayout: fx,
              prevStackOffset: cx,
              prevMargin: Tx,
              prevChildren: rx
            })
          }
          if (Hx !== Ex.prevDataKey || Kx !== Ex.prevData || Bx !== Ex.prevWidth || ox !== Ex.prevHeight || fx !== Ex.prevLayout || cx !== Ex.prevStackOffset || !(0, FE.e)(Tx, Ex.prevMargin)) {
            var Zx = IH(xx),
              jx = {
                chartX: Ex.chartX,
                chartY: Ex.chartY,
                isTooltipActive: Ex.isTooltipActive
              },
              Yx = RH(RH({}, qH(Ex, Kx, fx)), {}, {
                updateId: Ex.updateId + 1
              }),
              Sx = RH(RH(RH({}, Zx), jx), Yx);
            return RH(RH(RH({}, Sx), Dx(RH({
              props: xx
            }, Sx), Ex)), {}, {
              prevDataKey: Hx,
              prevData: Kx,
              prevWidth: Bx,
              prevHeight: ox,
              prevLayout: fx,
              prevStackOffset: cx,
              prevMargin: Tx,
              prevChildren: rx
            })
          }
          if (!(0, Ax.u)(rx, Ex.prevChildren)) {
            var dx, Gx, ux, ax, Rx = (0, Ax.l)(rx, Wx),
              tx = Rx && null !== (dx = null === (Gx = Rx.props) || void 0 === Gx ? void 0 : Gx.startIndex) && void 0 !== dx ? dx : px,
              bx = Rx && null !== (ux = null === (ax = Rx.props) || void 0 === ax ? void 0 : ax.endIndex) && void 0 !== ux ? ux : hx,
              Qx = tx !== px || bx !== hx,
              nx = !vx()(Kx) && !Qx ? Ex.updateId : Ex.updateId + 1;
            return RH(RH({
              updateId: nx
            }, Dx(RH(RH({
              props: xx
            }, Ex), {}, {
              updateId: nx,
              dataStartIndex: tx,
              dataEndIndex: bx
            }), Ex)), {}, {
              prevChildren: rx,
              dataStartIndex: tx,
              dataEndIndex: bx
            })
          }
          return null
        })), tH(Fx, "renderActiveDot", (function(xx, Ex, Hx) {
          var rx;
          return rx = (0, Kx.isValidElement)(xx) ? (0, Kx.cloneElement)(xx, Ex) : ox()(xx) ? xx(Ex) : Kx.createElement(Rx.c, Ex), Kx.createElement(Gx.c, {
            className: "recharts-active-dot",
            key: Hx
          }, rx)
        }));
        var Xx = (0, Kx.forwardRef)((function(xx, Ex) {
          return Kx.createElement(Fx, TH({}, xx, {
            ref: Ex
          }))
        }));
        return Xx.displayName = Fx.displayName, Xx
      }
  },
  8628: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Kx
    });
    var Kx = function(xx) {
      return null
    };
    Kx.displayName = "Cell"
  },
  8583: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Dx
    });
    var Kx = Hx(76),
      rx = Hx(7779),
      vx = Hx.n(rx),
      Bx = Hx(7632),
      ox = Hx.n(Bx),
      fx = Hx(7455),
      cx = Hx.n(fx),
      Tx = Hx(7440),
      px = Hx(8487),
      hx = Hx(7791),
      Px = Hx(7519),
      Zx = Hx(8586);

    function jx(xx) {
      return jx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, jx(xx)
    }
    var Yx = ["offset"];

    function Sx(xx) {
      return function(xx) {
        if (Array.isArray(xx)) return dx(xx)
      }(xx) || function(xx) {
        if ("undefined" !== typeof Symbol && null != xx[Symbol.iterator] || null != xx["@@iterator"]) return Array.from(xx)
      }(xx) || function(xx, Ex) {
        if (!xx) return;
        if ("string" === typeof xx) return dx(xx, Ex);
        var Hx = Object.prototype.toString.call(xx).slice(8, -1);
        "Object" === Hx && xx.constructor && (Hx = xx.constructor.name);
        if ("Map" === Hx || "Set" === Hx) return Array.from(xx);
        if ("Arguments" === Hx || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Hx)) return dx(xx, Ex)
      }(xx) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function dx(xx, Ex) {
      (null == Ex || Ex > xx.length) && (Ex = xx.length);
      for (var Hx = 0, Kx = new Array(Ex); Hx < Ex; Hx++) Kx[Hx] = xx[Hx];
      return Kx
    }

    function Gx(xx, Ex) {
      if (null == xx) return {};
      var Hx, Kx, rx = function(xx, Ex) {
        if (null == xx) return {};
        var Hx = {};
        for (var Kx in xx)
          if (Object.prototype.hasOwnProperty.call(xx, Kx)) {
            if (Ex.indexOf(Kx) >= 0) continue;
            Hx[Kx] = xx[Kx]
          } return Hx
      }(xx, Ex);
      if (Object.getOwnPropertySymbols) {
        var vx = Object.getOwnPropertySymbols(xx);
        for (Kx = 0; Kx < vx.length; Kx++) Hx = vx[Kx], Ex.indexOf(Hx) >= 0 || Object.prototype.propertyIsEnumerable.call(xx, Hx) && (rx[Hx] = xx[Hx])
      }
      return rx
    }

    function ux(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function ax(xx) {
      for (var Ex = 1; Ex < arguments.length; Ex++) {
        var Hx = null != arguments[Ex] ? arguments[Ex] : {};
        Ex % 2 ? ux(Object(Hx), !0).forEach((function(Ex) {
          Rx(xx, Ex, Hx[Ex])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : ux(Object(Hx)).forEach((function(Ex) {
          Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
        }))
      }
      return xx
    }

    function Rx(xx, Ex, Hx) {
      return (Ex = function(xx) {
        var Ex = function(xx, Ex) {
          if ("object" != jx(xx) || !xx) return xx;
          var Hx = xx[Symbol.toPrimitive];
          if (void 0 !== Hx) {
            var Kx = Hx.call(xx, Ex || "default");
            if ("object" != jx(Kx)) return Kx;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Ex ? String : Number)(xx)
        }(xx, "string");
        return "symbol" == jx(Ex) ? Ex : Ex + ""
      }(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }

    function tx() {
      return tx = Object.assign ? Object.assign.bind() : function(xx) {
        for (var Ex = 1; Ex < arguments.length; Ex++) {
          var Hx = arguments[Ex];
          for (var Kx in Hx) Object.prototype.hasOwnProperty.call(Hx, Kx) && (xx[Kx] = Hx[Kx])
        }
        return xx
      }, tx.apply(this, arguments)
    }
    var Ax = function(xx) {
        var Ex = xx.value,
          Hx = xx.formatter,
          Kx = vx()(xx.children) ? Ex : xx.children;
        return ox()(Hx) ? Hx(Kx) : Kx
      },
      bx = function(xx, Ex, Hx) {
        var rx, Bx, ox = xx.position,
          fx = xx.viewBox,
          cx = xx.offset,
          px = xx.className,
          hx = fx,
          jx = hx.cx,
          Yx = hx.cy,
          Sx = hx.innerRadius,
          dx = hx.outerRadius,
          Gx = hx.startAngle,
          ux = hx.endAngle,
          ax = hx.clockWise,
          Rx = (Sx + dx) / 2,
          Ax = function(xx, Ex) {
            return (0, Px.H)(Ex - xx) * Math.min(Math.abs(Ex - xx), 360)
          }(Gx, ux),
          bx = Ax >= 0 ? 1 : -1;
        "insideStart" === ox ? (rx = Gx + bx * cx, Bx = ax) : "insideEnd" === ox ? (rx = ux - bx * cx, Bx = !ax) : "end" === ox && (rx = ux + bx * cx, Bx = ax), Bx = Ax <= 0 ? Bx : !Bx;
        var Qx = (0, Zx.h)(jx, Yx, Rx, rx),
          nx = (0, Zx.h)(jx, Yx, Rx, rx + 359 * (Bx ? 1 : -1)),
          wx = "M".concat(Qx.x, ",").concat(Qx.y, "\n    A").concat(Rx, ",").concat(Rx, ",0,1,").concat(Bx ? 0 : 1, ",\n    ").concat(nx.x, ",").concat(nx.y),
          Dx = vx()(xx.id) ? (0, Px.K)("recharts-radial-line-") : xx.id;
        return Kx.createElement("text", tx({}, Hx, {
          dominantBaseline: "central",
          className: (0, Tx.e)("recharts-radial-bar-label", px)
        }), Kx.createElement("defs", null, Kx.createElement("path", {
          id: Dx,
          d: wx
        })), Kx.createElement("textPath", {
          xlinkHref: "#".concat(Dx)
        }, Ex))
      },
      Qx = function(xx) {
        var Ex = xx.viewBox,
          Hx = xx.offset,
          Kx = xx.position,
          rx = Ex,
          vx = rx.cx,
          Bx = rx.cy,
          ox = rx.innerRadius,
          fx = rx.outerRadius,
          cx = (rx.startAngle + rx.endAngle) / 2;
        if ("outside" === Kx) {
          var Tx = (0, Zx.h)(vx, Bx, fx + Hx, cx),
            px = Tx.x;
          return {
            x: px,
            y: Tx.y,
            textAnchor: px >= vx ? "start" : "end",
            verticalAnchor: "middle"
          }
        }
        if ("center" === Kx) return {
          x: vx,
          y: Bx,
          textAnchor: "middle",
          verticalAnchor: "middle"
        };
        if ("centerTop" === Kx) return {
          x: vx,
          y: Bx,
          textAnchor: "middle",
          verticalAnchor: "start"
        };
        if ("centerBottom" === Kx) return {
          x: vx,
          y: Bx,
          textAnchor: "middle",
          verticalAnchor: "end"
        };
        var hx = (ox + fx) / 2,
          Px = (0, Zx.h)(vx, Bx, hx, cx);
        return {
          x: Px.x,
          y: Px.y,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }
      },
      nx = function(xx) {
        var Ex = xx.viewBox,
          Hx = xx.parentViewBox,
          Kx = xx.offset,
          rx = xx.position,
          vx = Ex,
          Bx = vx.x,
          ox = vx.y,
          fx = vx.width,
          Tx = vx.height,
          px = Tx >= 0 ? 1 : -1,
          hx = px * Kx,
          Zx = px > 0 ? "end" : "start",
          jx = px > 0 ? "start" : "end",
          Yx = fx >= 0 ? 1 : -1,
          Sx = Yx * Kx,
          dx = Yx > 0 ? "end" : "start",
          Gx = Yx > 0 ? "start" : "end";
        if ("top" === rx) return ax(ax({}, {
          x: Bx + fx / 2,
          y: ox - px * Kx,
          textAnchor: "middle",
          verticalAnchor: Zx
        }), Hx ? {
          height: Math.max(ox - Hx.y, 0),
          width: fx
        } : {});
        if ("bottom" === rx) return ax(ax({}, {
          x: Bx + fx / 2,
          y: ox + Tx + hx,
          textAnchor: "middle",
          verticalAnchor: jx
        }), Hx ? {
          height: Math.max(Hx.y + Hx.height - (ox + Tx), 0),
          width: fx
        } : {});
        if ("left" === rx) {
          var ux = {
            x: Bx - Sx,
            y: ox + Tx / 2,
            textAnchor: dx,
            verticalAnchor: "middle"
          };
          return ax(ax({}, ux), Hx ? {
            width: Math.max(ux.x - Hx.x, 0),
            height: Tx
          } : {})
        }
        if ("right" === rx) {
          var Rx = {
            x: Bx + fx + Sx,
            y: ox + Tx / 2,
            textAnchor: Gx,
            verticalAnchor: "middle"
          };
          return ax(ax({}, Rx), Hx ? {
            width: Math.max(Hx.x + Hx.width - Rx.x, 0),
            height: Tx
          } : {})
        }
        var tx = Hx ? {
          width: fx,
          height: Tx
        } : {};
        return "insideLeft" === rx ? ax({
          x: Bx + Sx,
          y: ox + Tx / 2,
          textAnchor: Gx,
          verticalAnchor: "middle"
        }, tx) : "insideRight" === rx ? ax({
          x: Bx + fx - Sx,
          y: ox + Tx / 2,
          textAnchor: dx,
          verticalAnchor: "middle"
        }, tx) : "insideTop" === rx ? ax({
          x: Bx + fx / 2,
          y: ox + hx,
          textAnchor: "middle",
          verticalAnchor: jx
        }, tx) : "insideBottom" === rx ? ax({
          x: Bx + fx / 2,
          y: ox + Tx - hx,
          textAnchor: "middle",
          verticalAnchor: Zx
        }, tx) : "insideTopLeft" === rx ? ax({
          x: Bx + Sx,
          y: ox + hx,
          textAnchor: Gx,
          verticalAnchor: jx
        }, tx) : "insideTopRight" === rx ? ax({
          x: Bx + fx - Sx,
          y: ox + hx,
          textAnchor: dx,
          verticalAnchor: jx
        }, tx) : "insideBottomLeft" === rx ? ax({
          x: Bx + Sx,
          y: ox + Tx - hx,
          textAnchor: Gx,
          verticalAnchor: Zx
        }, tx) : "insideBottomRight" === rx ? ax({
          x: Bx + fx - Sx,
          y: ox + Tx - hx,
          textAnchor: dx,
          verticalAnchor: Zx
        }, tx) : cx()(rx) && ((0, Px.B)(rx.x) || (0, Px.F)(rx.x)) && ((0, Px.B)(rx.y) || (0, Px.F)(rx.y)) ? ax({
          x: Bx + (0, Px.m)(rx.x, fx),
          y: ox + (0, Px.m)(rx.y, Tx),
          textAnchor: "end",
          verticalAnchor: "end"
        }, tx) : ax({
          x: Bx + fx / 2,
          y: ox + Tx / 2,
          textAnchor: "middle",
          verticalAnchor: "middle"
        }, tx)
      },
      wx = function(xx) {
        return "cx" in xx && (0, Px.B)(xx.cx)
      };

    function Dx(xx) {
      var Ex, Hx = xx.offset,
        rx = ax({
          offset: void 0 === Hx ? 5 : Hx
        }, Gx(xx, Yx)),
        Bx = rx.viewBox,
        fx = rx.position,
        cx = rx.value,
        Px = rx.children,
        Zx = rx.content,
        jx = rx.className,
        Sx = void 0 === jx ? "" : jx,
        dx = rx.textBreakAll;
      if (!Bx || vx()(cx) && vx()(Px) && !(0, Kx.isValidElement)(Zx) && !ox()(Zx)) return null;
      if ((0, Kx.isValidElement)(Zx)) return (0, Kx.cloneElement)(Zx, rx);
      if (ox()(Zx)) {
        if (Ex = (0, Kx.createElement)(Zx, rx), (0, Kx.isValidElement)(Ex)) return Ex
      } else Ex = Ax(rx);
      var ux = wx(Bx),
        Rx = (0, hx.e)(rx, !0);
      if (ux && ("insideStart" === fx || "insideEnd" === fx || "end" === fx)) return bx(rx, Ex, Rx);
      var Dx = ux ? Qx(rx) : nx(rx);
      return Kx.createElement(px.b, tx({
        className: (0, Tx.e)("recharts-label", Sx)
      }, Rx, Dx, {
        breakAll: dx
      }), Ex)
    }
    Dx.displayName = "Label";
    var Fx = function(xx) {
      var Ex = xx.cx,
        Hx = xx.cy,
        Kx = xx.angle,
        rx = xx.startAngle,
        vx = xx.endAngle,
        Bx = xx.r,
        ox = xx.radius,
        fx = xx.innerRadius,
        cx = xx.outerRadius,
        Tx = xx.x,
        px = xx.y,
        hx = xx.top,
        Zx = xx.left,
        jx = xx.width,
        Yx = xx.height,
        Sx = xx.clockWise,
        dx = xx.labelViewBox;
      if (dx) return dx;
      if ((0, Px.B)(jx) && (0, Px.B)(Yx)) {
        if ((0, Px.B)(Tx) && (0, Px.B)(px)) return {
          x: Tx,
          y: px,
          width: jx,
          height: Yx
        };
        if ((0, Px.B)(hx) && (0, Px.B)(Zx)) return {
          x: hx,
          y: Zx,
          width: jx,
          height: Yx
        }
      }
      return (0, Px.B)(Tx) && (0, Px.B)(px) ? {
        x: Tx,
        y: px,
        width: 0,
        height: 0
      } : (0, Px.B)(Ex) && (0, Px.B)(Hx) ? {
        cx: Ex,
        cy: Hx,
        startAngle: rx || Kx || 0,
        endAngle: vx || Kx || 0,
        innerRadius: fx || 0,
        outerRadius: cx || ox || Bx || 0,
        clockWise: Sx
      } : xx.viewBox ? xx.viewBox : {}
    };
    Dx.parseViewBox = Fx, Dx.renderCallByParent = function(xx, Ex) {
      var Hx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!xx || !xx.children && Hx && !xx.label) return null;
      var rx = xx.children,
        vx = Fx(xx),
        Bx = (0, hx.h)(rx, Dx).map((function(xx, Hx) {
          return (0, Kx.cloneElement)(xx, {
            viewBox: Ex || vx,
            key: "label-".concat(Hx)
          })
        }));
      if (!Hx) return Bx;
      var fx = function(xx, Ex) {
        return xx ? !0 === xx ? Kx.createElement(Dx, {
          key: "label-implicit",
          viewBox: Ex
        }) : (0, Px.y)(xx) ? Kx.createElement(Dx, {
          key: "label-implicit",
          viewBox: Ex,
          value: xx
        }) : (0, Kx.isValidElement)(xx) ? xx.type === Dx ? (0, Kx.cloneElement)(xx, {
          key: "label-implicit",
          viewBox: Ex
        }) : Kx.createElement(Dx, {
          key: "label-implicit",
          content: xx,
          viewBox: Ex
        }) : ox()(xx) ? Kx.createElement(Dx, {
          key: "label-implicit",
          content: xx,
          viewBox: Ex
        }) : cx()(xx) ? Kx.createElement(Dx, tx({
          viewBox: Ex
        }, xx, {
          key: "label-implicit"
        })) : null : null
      }(xx.label, Ex || vx);
      return [fx].concat(Sx(Bx))
    }
  },
  8634: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => nx
    });
    var Kx = Hx(76),
      rx = Hx(7779),
      vx = Hx.n(rx),
      Bx = Hx(7455),
      ox = Hx.n(Bx),
      fx = Hx(7632),
      cx = Hx.n(fx),
      Tx = Hx(8643),
      px = Hx.n(Tx),
      hx = Hx(8583),
      Px = Hx(8334),
      Zx = Hx(7791),
      jx = Hx(8499);

    function Yx(xx) {
      return Yx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, Yx(xx)
    }
    var Sx = ["valueAccessor"],
      dx = ["data", "dataKey", "clockWise", "id", "textBreakAll"];

    function Gx(xx) {
      return function(xx) {
        if (Array.isArray(xx)) return ux(xx)
      }(xx) || function(xx) {
        if ("undefined" !== typeof Symbol && null != xx[Symbol.iterator] || null != xx["@@iterator"]) return Array.from(xx)
      }(xx) || function(xx, Ex) {
        if (!xx) return;
        if ("string" === typeof xx) return ux(xx, Ex);
        var Hx = Object.prototype.toString.call(xx).slice(8, -1);
        "Object" === Hx && xx.constructor && (Hx = xx.constructor.name);
        if ("Map" === Hx || "Set" === Hx) return Array.from(xx);
        if ("Arguments" === Hx || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Hx)) return ux(xx, Ex)
      }(xx) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function ux(xx, Ex) {
      (null == Ex || Ex > xx.length) && (Ex = xx.length);
      for (var Hx = 0, Kx = new Array(Ex); Hx < Ex; Hx++) Kx[Hx] = xx[Hx];
      return Kx
    }

    function ax() {
      return ax = Object.assign ? Object.assign.bind() : function(xx) {
        for (var Ex = 1; Ex < arguments.length; Ex++) {
          var Hx = arguments[Ex];
          for (var Kx in Hx) Object.prototype.hasOwnProperty.call(Hx, Kx) && (xx[Kx] = Hx[Kx])
        }
        return xx
      }, ax.apply(this, arguments)
    }

    function Rx(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function tx(xx) {
      for (var Ex = 1; Ex < arguments.length; Ex++) {
        var Hx = null != arguments[Ex] ? arguments[Ex] : {};
        Ex % 2 ? Rx(Object(Hx), !0).forEach((function(Ex) {
          Ax(xx, Ex, Hx[Ex])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : Rx(Object(Hx)).forEach((function(Ex) {
          Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
        }))
      }
      return xx
    }

    function Ax(xx, Ex, Hx) {
      return (Ex = function(xx) {
        var Ex = function(xx, Ex) {
          if ("object" != Yx(xx) || !xx) return xx;
          var Hx = xx[Symbol.toPrimitive];
          if (void 0 !== Hx) {
            var Kx = Hx.call(xx, Ex || "default");
            if ("object" != Yx(Kx)) return Kx;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Ex ? String : Number)(xx)
        }(xx, "string");
        return "symbol" == Yx(Ex) ? Ex : Ex + ""
      }(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }

    function bx(xx, Ex) {
      if (null == xx) return {};
      var Hx, Kx, rx = function(xx, Ex) {
        if (null == xx) return {};
        var Hx = {};
        for (var Kx in xx)
          if (Object.prototype.hasOwnProperty.call(xx, Kx)) {
            if (Ex.indexOf(Kx) >= 0) continue;
            Hx[Kx] = xx[Kx]
          } return Hx
      }(xx, Ex);
      if (Object.getOwnPropertySymbols) {
        var vx = Object.getOwnPropertySymbols(xx);
        for (Kx = 0; Kx < vx.length; Kx++) Hx = vx[Kx], Ex.indexOf(Hx) >= 0 || Object.prototype.propertyIsEnumerable.call(xx, Hx) && (rx[Hx] = xx[Hx])
      }
      return rx
    }
    var Qx = function(xx) {
      return Array.isArray(xx.value) ? px()(xx.value) : xx.value
    };

    function nx(xx) {
      var Ex = xx.valueAccessor,
        Hx = void 0 === Ex ? Qx : Ex,
        rx = bx(xx, Sx),
        Bx = rx.data,
        ox = rx.dataKey,
        fx = rx.clockWise,
        cx = rx.id,
        Tx = rx.textBreakAll,
        px = bx(rx, dx);
      return Bx && Bx.length ? Kx.createElement(Px.c, {
        className: "recharts-label-list"
      }, Bx.map((function(xx, Ex) {
        var rx = vx()(ox) ? Hx(xx, Ex) : (0, jx.bb)(xx && xx.payload, ox),
          Bx = vx()(cx) ? {} : {
            id: "".concat(cx, "-").concat(Ex)
          };
        return Kx.createElement(hx.d, ax({}, (0, Zx.e)(xx, !0), px, Bx, {
          parentViewBox: xx.parentViewBox,
          value: rx,
          textBreakAll: Tx,
          viewBox: hx.d.parseViewBox(vx()(fx) ? xx : tx(tx({}, xx), {}, {
            clockWise: fx
          })),
          key: "label-".concat(Ex),
          index: Ex
        }))
      }))) : null
    }
    nx.displayName = "LabelList", nx.renderCallByParent = function(xx, Ex) {
      var Hx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      if (!xx || !xx.children && Hx && !xx.label) return null;
      var rx = xx.children,
        vx = (0, Zx.h)(rx, nx).map((function(xx, Hx) {
          return (0, Kx.cloneElement)(xx, {
            data: Ex,
            key: "labelList-".concat(Hx)
          })
        }));
      return Hx ? [function(xx, Ex) {
        return xx ? !0 === xx ? Kx.createElement(nx, {
          key: "labelList-implicit",
          data: Ex
        }) : Kx.isValidElement(xx) || cx()(xx) ? Kx.createElement(nx, {
          key: "labelList-implicit",
          data: Ex,
          content: xx
        }) : ox()(xx) ? Kx.createElement(nx, ax({
          data: Ex
        }, xx, {
          key: "labelList-implicit"
        })) : null : null
      }(xx.label, Ex)].concat(Gx(vx)) : vx
    }
  },
  8409: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Ux
    });
    var Kx = Hx(76),
      rx = Hx(7632),
      vx = Hx.n(rx),
      Bx = Hx(7440),
      ox = Hx(7788),
      fx = Hx(8327),
      cx = Hx(8417),
      Tx = Hx(7818);

    function px(xx) {
      return px = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, px(xx)
    }

    function hx() {
      return hx = Object.assign ? Object.assign.bind() : function(xx) {
        for (var Ex = 1; Ex < arguments.length; Ex++) {
          var Hx = arguments[Ex];
          for (var Kx in Hx) Object.prototype.hasOwnProperty.call(Hx, Kx) && (xx[Kx] = Hx[Kx])
        }
        return xx
      }, hx.apply(this, arguments)
    }

    function Px(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function Zx(xx, Ex) {
      for (var Hx = 0; Hx < Ex.length; Hx++) {
        var Kx = Ex[Hx];
        Kx.enumerable = Kx.enumerable || !1, Kx.configurable = !0, "value" in Kx && (Kx.writable = !0), Object.defineProperty(xx, ux(Kx.key), Kx)
      }
    }

    function jx(xx, Ex, Hx) {
      return Ex = Sx(Ex),
        function(xx, Ex) {
          if (Ex && ("object" === px(Ex) || "function" === typeof Ex)) return Ex;
          if (void 0 !== Ex) throw new TypeError("Derived constructors may only return object or undefined");
          return function(xx) {
            if (void 0 === xx) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return xx
          }(xx)
        }(xx, Yx() ? Reflect.construct(Ex, Hx || [], Sx(xx).constructor) : Ex.apply(xx, Hx))
    }

    function Yx() {
      try {
        var xx = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (xx) {}
      return (Yx = function() {
        return !!xx
      })()
    }

    function Sx(xx) {
      return Sx = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(xx) {
        return xx.__proto__ || Object.getPrototypeOf(xx)
      }, Sx(xx)
    }

    function dx(xx, Ex) {
      return dx = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(xx, Ex) {
        return xx.__proto__ = Ex, xx
      }, dx(xx, Ex)
    }

    function Gx(xx, Ex, Hx) {
      return (Ex = ux(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }

    function ux(xx) {
      var Ex = function(xx, Ex) {
        if ("object" != px(xx) || !xx) return xx;
        var Hx = xx[Symbol.toPrimitive];
        if (void 0 !== Hx) {
          var Kx = Hx.call(xx, Ex || "default");
          if ("object" != px(Kx)) return Kx;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Ex ? String : Number)(xx)
      }(xx, "string");
      return "symbol" == px(Ex) ? Ex : Ex + ""
    }
    var ax = 32,
      Rx = function(xx) {
        function Ex() {
          return function(xx, Ex) {
            if (!(xx instanceof Ex)) throw new TypeError("Cannot call a class as a function")
          }(this, Ex), jx(this, Ex, arguments)
        }
        return function(xx, Ex) {
          if ("function" !== typeof Ex && null !== Ex) throw new TypeError("Super expression must either be null or a function");
          xx.prototype = Object.create(Ex && Ex.prototype, {
            constructor: {
              value: xx,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(xx, "prototype", {
            writable: !1
          }), Ex && dx(xx, Ex)
        }(Ex, xx), Hx = Ex, rx = [{
          key: "renderIcon",
          value: function(xx) {
            var Ex = this.props.inactiveColor,
              Hx = 16,
              rx = ax / 6,
              vx = ax / 3,
              Bx = xx.inactive ? Ex : xx.color;
            if ("plainline" === xx.type) return Kx.createElement("line", {
              strokeWidth: 4,
              fill: "none",
              stroke: Bx,
              strokeDasharray: xx.payload.strokeDasharray,
              x1: 0,
              y1: Hx,
              x2: ax,
              y2: Hx,
              className: "recharts-legend-icon"
            });
            if ("line" === xx.type) return Kx.createElement("path", {
              strokeWidth: 4,
              fill: "none",
              stroke: Bx,
              d: "M0,".concat(Hx, "h").concat(vx, "\n            A").concat(rx, ",").concat(rx, ",0,1,1,").concat(2 * vx, ",").concat(Hx, "\n            H").concat(ax, "M").concat(2 * vx, ",").concat(Hx, "\n            A").concat(rx, ",").concat(rx, ",0,1,1,").concat(vx, ",").concat(Hx),
              className: "recharts-legend-icon"
            });
            if ("rect" === xx.type) return Kx.createElement("path", {
              stroke: "none",
              fill: Bx,
              d: "M0,".concat(4, "h").concat(ax, "v").concat(24, "h").concat(-32, "z"),
              className: "recharts-legend-icon"
            });
            if (Kx.isValidElement(xx.legendIcon)) {
              var ox = function(xx) {
                for (var Ex = 1; Ex < arguments.length; Ex++) {
                  var Hx = null != arguments[Ex] ? arguments[Ex] : {};
                  Ex % 2 ? Px(Object(Hx), !0).forEach((function(Ex) {
                    Gx(xx, Ex, Hx[Ex])
                  })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : Px(Object(Hx)).forEach((function(Ex) {
                    Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
                  }))
                }
                return xx
              }({}, xx);
              return delete ox.legendIcon, Kx.cloneElement(xx.legendIcon, ox)
            }
            return Kx.createElement(cx.d, {
              fill: Bx,
              cx: Hx,
              cy: Hx,
              size: ax,
              sizeType: "diameter",
              type: xx.type
            })
          }
        }, {
          key: "renderItems",
          value: function() {
            var xx = this,
              Ex = this.props,
              Hx = Ex.payload,
              rx = Ex.iconSize,
              cx = Ex.layout,
              px = Ex.formatter,
              Px = Ex.inactiveColor,
              Zx = {
                x: 0,
                y: 0,
                width: ax,
                height: ax
              },
              jx = {
                display: "horizontal" === cx ? "inline-block" : "block",
                marginRight: 10
              },
              Yx = {
                display: "inline-block",
                verticalAlign: "middle",
                marginRight: 4
              };
            return Hx.map((function(Ex, Hx) {
              var cx = Ex.formatter || px,
                Sx = (0, Bx.e)(Gx(Gx({
                  "recharts-legend-item": !0
                }, "legend-item-".concat(Hx), !0), "inactive", Ex.inactive));
              if ("none" === Ex.type) return null;
              var dx = vx()(Ex.value) ? null : Ex.value;
              (0, ox.c)(!vx()(Ex.value), 'The name property is also required when using a function for the dataKey of a chart\'s cartesian components. Ex: <Bar name="Name of my Data"/>');
              var ux = Ex.inactive ? Px : Ex.color;
              return Kx.createElement("li", hx({
                className: Sx,
                style: jx,
                key: "legend-item-".concat(Hx)
              }, (0, Tx.k)(xx.props, Ex, Hx)), Kx.createElement(fx.b, {
                width: rx,
                height: rx,
                viewBox: Zx,
                style: Yx
              }, xx.renderIcon(Ex)), Kx.createElement("span", {
                className: "recharts-legend-item-text",
                style: {
                  color: ux
                }
              }, cx ? cx(dx, Ex, Hx) : dx))
            }))
          }
        }, {
          key: "render",
          value: function() {
            var xx = this.props,
              Ex = xx.payload,
              Hx = xx.layout,
              rx = xx.align;
            if (!Ex || !Ex.length) return null;
            var vx = {
              padding: 0,
              margin: 0,
              textAlign: "horizontal" === Hx ? rx : "left"
            };
            return Kx.createElement("ul", {
              className: "recharts-default-legend",
              style: vx
            }, this.renderItems())
          }
        }], rx && Zx(Hx.prototype, rx), px && Zx(Hx, px), Object.defineProperty(Hx, "prototype", {
          writable: !1
        }), Hx;
        var Hx, rx, px
      }(Kx.PureComponent);
    Gx(Rx, "displayName", "Legend"), Gx(Rx, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "middle",
      inactiveColor: "#ccc"
    });
    var tx = Hx(7519),
      Ax = Hx(8349);

    function bx(xx) {
      return bx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, bx(xx)
    }
    var Qx = ["ref"];

    function nx(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function wx(xx) {
      for (var Ex = 1; Ex < arguments.length; Ex++) {
        var Hx = null != arguments[Ex] ? arguments[Ex] : {};
        Ex % 2 ? nx(Object(Hx), !0).forEach((function(Ex) {
          Vx(xx, Ex, Hx[Ex])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : nx(Object(Hx)).forEach((function(Ex) {
          Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
        }))
      }
      return xx
    }

    function Dx(xx, Ex) {
      for (var Hx = 0; Hx < Ex.length; Hx++) {
        var Kx = Ex[Hx];
        Kx.enumerable = Kx.enumerable || !1, Kx.configurable = !0, "value" in Kx && (Kx.writable = !0), Object.defineProperty(xx, Ix(Kx.key), Kx)
      }
    }

    function Fx(xx, Ex, Hx) {
      return Ex = qx(Ex),
        function(xx, Ex) {
          if (Ex && ("object" === bx(Ex) || "function" === typeof Ex)) return Ex;
          if (void 0 !== Ex) throw new TypeError("Derived constructors may only return object or undefined");
          return function(xx) {
            if (void 0 === xx) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return xx
          }(xx)
        }(xx, Xx() ? Reflect.construct(Ex, Hx || [], qx(xx).constructor) : Ex.apply(xx, Hx))
    }

    function Xx() {
      try {
        var xx = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (xx) {}
      return (Xx = function() {
        return !!xx
      })()
    }

    function qx(xx) {
      return qx = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(xx) {
        return xx.__proto__ || Object.getPrototypeOf(xx)
      }, qx(xx)
    }

    function gx(xx, Ex) {
      return gx = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(xx, Ex) {
        return xx.__proto__ = Ex, xx
      }, gx(xx, Ex)
    }

    function Vx(xx, Ex, Hx) {
      return (Ex = Ix(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }

    function Ix(xx) {
      var Ex = function(xx, Ex) {
        if ("object" != bx(xx) || !xx) return xx;
        var Hx = xx[Symbol.toPrimitive];
        if (void 0 !== Hx) {
          var Kx = Hx.call(xx, Ex || "default");
          if ("object" != bx(Kx)) return Kx;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Ex ? String : Number)(xx)
      }(xx, "string");
      return "symbol" == bx(Ex) ? Ex : Ex + ""
    }

    function lx(xx, Ex) {
      if (null == xx) return {};
      var Hx, Kx, rx = function(xx, Ex) {
        if (null == xx) return {};
        var Hx = {};
        for (var Kx in xx)
          if (Object.prototype.hasOwnProperty.call(xx, Kx)) {
            if (Ex.indexOf(Kx) >= 0) continue;
            Hx[Kx] = xx[Kx]
          } return Hx
      }(xx, Ex);
      if (Object.getOwnPropertySymbols) {
        var vx = Object.getOwnPropertySymbols(xx);
        for (Kx = 0; Kx < vx.length; Kx++) Hx = vx[Kx], Ex.indexOf(Hx) >= 0 || Object.prototype.propertyIsEnumerable.call(xx, Hx) && (rx[Hx] = xx[Hx])
      }
      return rx
    }

    function yx(xx) {
      return xx.value
    }
    var Ux = function(xx) {
      function Ex() {
        var xx;
        ! function(xx, Ex) {
          if (!(xx instanceof Ex)) throw new TypeError("Cannot call a class as a function")
        }(this, Ex);
        for (var Hx = arguments.length, Kx = new Array(Hx), rx = 0; rx < Hx; rx++) Kx[rx] = arguments[rx];
        return Vx(xx = Fx(this, Ex, [].concat(Kx)), "lastBoundingBox", {
          width: -1,
          height: -1
        }), xx
      }
      return function(xx, Ex) {
        if ("function" !== typeof Ex && null !== Ex) throw new TypeError("Super expression must either be null or a function");
        xx.prototype = Object.create(Ex && Ex.prototype, {
          constructor: {
            value: xx,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(xx, "prototype", {
          writable: !1
        }), Ex && gx(xx, Ex)
      }(Ex, xx), Hx = Ex, vx = [{
        key: "getWithHeight",
        value: function(xx, Ex) {
          var Hx = wx(wx({}, this.defaultProps), xx.props).layout;
          return "vertical" === Hx && (0, tx.B)(xx.props.height) ? {
            height: xx.props.height
          } : "horizontal" === Hx ? {
            width: xx.props.width || Ex
          } : null
        }
      }], (rx = [{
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
            var xx = this.wrapperNode.getBoundingClientRect();
            return xx.height = this.wrapperNode.offsetHeight, xx.width = this.wrapperNode.offsetWidth, xx
          }
          return null
        }
      }, {
        key: "updateBBox",
        value: function() {
          var xx = this.props.onBBoxUpdate,
            Ex = this.getBBox();
          Ex ? (Math.abs(Ex.width - this.lastBoundingBox.width) > 1 || Math.abs(Ex.height - this.lastBoundingBox.height) > 1) && (this.lastBoundingBox.width = Ex.width, this.lastBoundingBox.height = Ex.height, xx && xx(Ex)) : -1 === this.lastBoundingBox.width && -1 === this.lastBoundingBox.height || (this.lastBoundingBox.width = -1, this.lastBoundingBox.height = -1, xx && xx(null))
        }
      }, {
        key: "getBBoxSnapshot",
        value: function() {
          return this.lastBoundingBox.width >= 0 && this.lastBoundingBox.height >= 0 ? wx({}, this.lastBoundingBox) : {
            width: 0,
            height: 0
          }
        }
      }, {
        key: "getDefaultPosition",
        value: function(xx) {
          var Ex, Hx, Kx = this.props,
            rx = Kx.layout,
            vx = Kx.align,
            Bx = Kx.verticalAlign,
            ox = Kx.margin,
            fx = Kx.chartWidth,
            cx = Kx.chartHeight;
          return xx && (void 0 !== xx.left && null !== xx.left || void 0 !== xx.right && null !== xx.right) || (Ex = "center" === vx && "vertical" === rx ? {
            left: ((fx || 0) - this.getBBoxSnapshot().width) / 2
          } : "right" === vx ? {
            right: ox && ox.right || 0
          } : {
            left: ox && ox.left || 0
          }), xx && (void 0 !== xx.top && null !== xx.top || void 0 !== xx.bottom && null !== xx.bottom) || (Hx = "middle" === Bx ? {
            top: ((cx || 0) - this.getBBoxSnapshot().height) / 2
          } : "bottom" === Bx ? {
            bottom: ox && ox.bottom || 0
          } : {
            top: ox && ox.top || 0
          }), wx(wx({}, Ex), Hx)
        }
      }, {
        key: "render",
        value: function() {
          var xx = this,
            Ex = this.props,
            Hx = Ex.content,
            rx = Ex.width,
            vx = Ex.height,
            Bx = Ex.wrapperStyle,
            ox = Ex.payloadUniqBy,
            fx = Ex.payload,
            cx = wx(wx({
              position: "absolute",
              width: rx || "auto",
              height: vx || "auto"
            }, this.getDefaultPosition(Bx)), Bx);
          return Kx.createElement("div", {
            className: "recharts-legend-wrapper",
            style: cx,
            ref: function(Ex) {
              xx.wrapperNode = Ex
            }
          }, function(xx, Ex) {
            if (Kx.isValidElement(xx)) return Kx.cloneElement(xx, Ex);
            if ("function" === typeof xx) return Kx.createElement(xx, Ex);
            Ex.ref;
            var Hx = lx(Ex, Qx);
            return Kx.createElement(Rx, Hx)
          }(Hx, wx(wx({}, this.props), {}, {
            payload: (0, Ax.d)(fx, ox, yx)
          })))
        }
      }]) && Dx(Hx.prototype, rx), vx && Dx(Hx, vx), Object.defineProperty(Hx, "prototype", {
        writable: !1
      }), Hx;
      var Hx, rx, vx
    }(Kx.PureComponent);
    Vx(Ux, "displayName", "Legend"), Vx(Ux, "defaultProps", {
      iconSize: 14,
      layout: "horizontal",
      align: "center",
      verticalAlign: "bottom"
    })
  },
  7437: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Yx
    });
    var Kx = Hx(7440),
      rx = Hx(76),
      vx = Hx(7443),
      Bx = Hx.n(vx),
      ox = Hx(7519),
      fx = Hx(7788),
      cx = Hx(7791);

    function Tx(xx) {
      return Tx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, Tx(xx)
    }

    function px(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function hx(xx) {
      for (var Ex = 1; Ex < arguments.length; Ex++) {
        var Hx = null != arguments[Ex] ? arguments[Ex] : {};
        Ex % 2 ? px(Object(Hx), !0).forEach((function(Ex) {
          Px(xx, Ex, Hx[Ex])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : px(Object(Hx)).forEach((function(Ex) {
          Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
        }))
      }
      return xx
    }

    function Px(xx, Ex, Hx) {
      return (Ex = function(xx) {
        var Ex = function(xx, Ex) {
          if ("object" != Tx(xx) || !xx) return xx;
          var Hx = xx[Symbol.toPrimitive];
          if (void 0 !== Hx) {
            var Kx = Hx.call(xx, Ex || "default");
            if ("object" != Tx(Kx)) return Kx;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Ex ? String : Number)(xx)
        }(xx, "string");
        return "symbol" == Tx(Ex) ? Ex : Ex + ""
      }(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }

    function Zx(xx, Ex) {
      return function(xx) {
        if (Array.isArray(xx)) return xx
      }(xx) || function(xx, Ex) {
        var Hx = null == xx ? null : "undefined" != typeof Symbol && xx[Symbol.iterator] || xx["@@iterator"];
        if (null != Hx) {
          var Kx, rx, vx, Bx, ox = [],
            fx = !0,
            cx = !1;
          try {
            if (vx = (Hx = Hx.call(xx)).next, 0 === Ex) {
              if (Object(Hx) !== Hx) return;
              fx = !1
            } else
              for (; !(fx = (Kx = vx.call(Hx)).done) && (ox.push(Kx.value), ox.length !== Ex); fx = !0);
          } catch (xx) {
            cx = !0, rx = xx
          } finally {
            try {
              if (!fx && null != Hx.return && (Bx = Hx.return(), Object(Bx) !== Bx)) return
            } finally {
              if (cx) throw rx
            }
          }
          return ox
        }
      }(xx, Ex) || function(xx, Ex) {
        if (!xx) return;
        if ("string" === typeof xx) return jx(xx, Ex);
        var Hx = Object.prototype.toString.call(xx).slice(8, -1);
        "Object" === Hx && xx.constructor && (Hx = xx.constructor.name);
        if ("Map" === Hx || "Set" === Hx) return Array.from(xx);
        if ("Arguments" === Hx || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Hx)) return jx(xx, Ex)
      }(xx, Ex) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function jx(xx, Ex) {
      (null == Ex || Ex > xx.length) && (Ex = xx.length);
      for (var Hx = 0, Kx = new Array(Ex); Hx < Ex; Hx++) Kx[Hx] = xx[Hx];
      return Kx
    }
    var Yx = (0, rx.forwardRef)((function(xx, Ex) {
      var Hx = xx.aspect,
        vx = xx.initialDimension,
        Tx = void 0 === vx ? {
          width: -1,
          height: -1
        } : vx,
        px = xx.width,
        Px = void 0 === px ? "100%" : px,
        jx = xx.height,
        Yx = void 0 === jx ? "100%" : jx,
        Sx = xx.minWidth,
        dx = void 0 === Sx ? 0 : Sx,
        Gx = xx.minHeight,
        ux = xx.maxHeight,
        ax = xx.children,
        Rx = xx.debounce,
        tx = void 0 === Rx ? 0 : Rx,
        Ax = xx.id,
        bx = xx.className,
        Qx = xx.pG,
        nx = xx.style,
        wx = void 0 === nx ? {} : nx,
        Dx = (0, rx.useRef)(null),
        Fx = (0, rx.useRef)();
      Fx.current = Qx, (0, rx.useImperativeHandle)(Ex, (function() {
        return Object.defineProperty(Dx.current, "current", {
          get: function() {
            return console.warn("The usage of ref.current.current is deprecated and will no longer be supported."), Dx.current
          },
          configurable: !0
        })
      }));
      var Xx = Zx((0, rx.useState)({
          containerWidth: Tx.width,
          containerHeight: Tx.height
        }), 2),
        qx = Xx[0],
        gx = Xx[1],
        Vx = (0, rx.useCallback)((function(xx, Ex) {
          gx((function(Hx) {
            var Kx = Math.round(xx),
              rx = Math.round(Ex);
            return Hx.containerWidth === Kx && Hx.containerHeight === rx ? Hx : {
              containerWidth: Kx,
              containerHeight: rx
            }
          }))
        }), []);
      (0, rx.useEffect)((function() {
        var xx = function(xx) {
          var Ex, Hx = xx[0].contentRect,
            Kx = Hx.width,
            rx = Hx.height;
          Vx(Kx, rx), null === (Ex = Fx.current) || void 0 === Ex || Ex.call(Fx, Kx, rx)
        };
        tx > 0 && (xx = Bx()(xx, tx, {
          trailing: !0,
          leading: !1
        }));
        var Ex = new ResizeObserver(xx),
          Hx = Dx.current.getBoundingClientRect(),
          Kx = Hx.width,
          rx = Hx.height;
        return Vx(Kx, rx), Ex.observe(Dx.current),
          function() {
            Ex.disconnect()
          }
      }), [Vx, tx]);
      var Ix = (0, rx.useMemo)((function() {
        var xx = qx.containerWidth,
          Ex = qx.containerHeight;
        if (xx < 0 || Ex < 0) return null;
        (0, fx.c)((0, ox.F)(Px) || (0, ox.F)(Yx), "The width(%s) and height(%s) are both fixed numbers,\n       maybe you don't need to use a ResponsiveContainer.", Px, Yx), (0, fx.c)(!Hx || Hx > 0, "The aspect(%s) must be greater than zero.", Hx);
        var Kx = (0, ox.F)(Px) ? xx : Px,
          vx = (0, ox.F)(Yx) ? Ex : Yx;
        Hx && Hx > 0 && (Kx ? vx = Kx / Hx : vx && (Kx = vx * Hx), ux && vx > ux && (vx = ux)), (0, fx.c)(Kx > 0 || vx > 0, "The width(%s) and height(%s) of chart should be greater than 0,\n       please check the style of container, or the props width(%s) and height(%s),\n       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the\n       height and width.", Kx, vx, Px, Yx, dx, Gx, Hx);
        var Bx = !Array.isArray(ax) && (0, cx.n)(ax.type).endsWith("Chart");
        return rx.Children.map(ax, (function(xx) {
          return rx.isValidElement(xx) ? (0, rx.cloneElement)(xx, hx({
            width: Kx,
            height: vx
          }, Bx ? {
            style: hx({
              height: "100%",
              width: "100%",
              maxHeight: vx,
              maxWidth: Kx
            }, xx.props.style)
          } : {})) : xx
        }))
      }), [Hx, ax, Yx, ux, Gx, dx, qx, Px]);
      return rx.createElement("div", {
        id: Ax ? "".concat(Ax) : void 0,
        className: (0, Kx.e)("recharts-responsive-container", bx),
        style: hx(hx({}, wx), {}, {
          width: Px,
          height: Yx,
          minWidth: dx,
          minHeight: Gx,
          maxHeight: ux
        }),
        ref: Dx
      }, Ix)
    }))
  },
  8487: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => kx
    });
    var Kx = Hx(76),
      rx = Hx(7779),
      vx = Hx.n(rx),
      Bx = Hx(7440),
      ox = Hx(7519),
      fx = Hx(8340),
      cx = Hx(7791),
      Tx = Hx(8491);

    function px(xx) {
      return px = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, px(xx)
    }

    function hx(xx, Ex) {
      return function(xx) {
        if (Array.isArray(xx)) return xx
      }(xx) || function(xx, Ex) {
        var Hx = null == xx ? null : "undefined" != typeof Symbol && xx[Symbol.iterator] || xx["@@iterator"];
        if (null != Hx) {
          var Kx, rx, vx, Bx, ox = [],
            fx = !0,
            cx = !1;
          try {
            if (vx = (Hx = Hx.call(xx)).next, 0 === Ex) {
              if (Object(Hx) !== Hx) return;
              fx = !1
            } else
              for (; !(fx = (Kx = vx.call(Hx)).done) && (ox.push(Kx.value), ox.length !== Ex); fx = !0);
          } catch (xx) {
            cx = !0, rx = xx
          } finally {
            try {
              if (!fx && null != Hx.return && (Bx = Hx.return(), Object(Bx) !== Bx)) return
            } finally {
              if (cx) throw rx
            }
          }
          return ox
        }
      }(xx, Ex) || function(xx, Ex) {
        if (!xx) return;
        if ("string" === typeof xx) return Px(xx, Ex);
        var Hx = Object.prototype.toString.call(xx).slice(8, -1);
        "Object" === Hx && xx.constructor && (Hx = xx.constructor.name);
        if ("Map" === Hx || "Set" === Hx) return Array.from(xx);
        if ("Arguments" === Hx || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Hx)) return Px(xx, Ex)
      }(xx, Ex) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Px(xx, Ex) {
      (null == Ex || Ex > xx.length) && (Ex = xx.length);
      for (var Hx = 0, Kx = new Array(Ex); Hx < Ex; Hx++) Kx[Hx] = xx[Hx];
      return Kx
    }

    function Zx(xx, Ex) {
      for (var Hx = 0; Hx < Ex.length; Hx++) {
        var Kx = Ex[Hx];
        Kx.enumerable = Kx.enumerable || !1, Kx.configurable = !0, "value" in Kx && (Kx.writable = !0), Object.defineProperty(xx, jx(Kx.key), Kx)
      }
    }

    function jx(xx) {
      var Ex = function(xx, Ex) {
        if ("object" != px(xx) || !xx) return xx;
        var Hx = xx[Symbol.toPrimitive];
        if (void 0 !== Hx) {
          var Kx = Hx.call(xx, Ex || "default");
          if ("object" != px(Kx)) return Kx;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Ex ? String : Number)(xx)
      }(xx, "string");
      return "symbol" == px(Ex) ? Ex : Ex + ""
    }
    var Yx = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      Sx = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
      dx = /^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/,
      Gx = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,
      ux = {
        cm: 96 / 2.54,
        mm: 96 / 25.4,
        pt: 96 / 72,
        pc: 16,
        in: 96,
        Q: 96 / 101.6,
        px: 1
      },
      ax = Object.keys(ux),
      Rx = "NaN";
    var tx = function() {
      function xx(Ex, Hx) {
        ! function(xx, Ex) {
          if (!(xx instanceof Ex)) throw new TypeError("Cannot call a class as a function")
        }(this, xx), this.num = Ex, this.unit = Hx, this.num = Ex, this.unit = Hx, Number.isNaN(Ex) && (this.unit = ""), "" === Hx || dx.test(Hx) || (this.num = NaN, this.unit = ""), ax.includes(Hx) && (this.num = function(xx, Ex) {
          return xx * ux[Ex]
        }(Ex, Hx), this.unit = "px")
      }
      return Ex = xx, Kx = [{
        key: "parse",
        value: function(Ex) {
          var Hx, Kx = hx(null !== (Hx = Gx.exec(Ex)) && void 0 !== Hx ? Hx : [], 3),
            rx = Kx[1],
            vx = Kx[2];
          return new xx(parseFloat(rx), null !== vx && void 0 !== vx ? vx : "")
        }
      }], (Hx = [{
        key: "add",
        value: function(Ex) {
          return this.unit !== Ex.unit ? new xx(NaN, "") : new xx(this.num + Ex.num, this.unit)
        }
      }, {
        key: "subtract",
        value: function(Ex) {
          return this.unit !== Ex.unit ? new xx(NaN, "") : new xx(this.num - Ex.num, this.unit)
        }
      }, {
        key: "multiply",
        value: function(Ex) {
          return "" !== this.unit && "" !== Ex.unit && this.unit !== Ex.unit ? new xx(NaN, "") : new xx(this.num * Ex.num, this.unit || Ex.unit)
        }
      }, {
        key: "divide",
        value: function(Ex) {
          return "" !== this.unit && "" !== Ex.unit && this.unit !== Ex.unit ? new xx(NaN, "") : new xx(this.num / Ex.num, this.unit || Ex.unit)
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
      }]) && Zx(Ex.prototype, Hx), Kx && Zx(Ex, Kx), Object.defineProperty(Ex, "prototype", {
        writable: !1
      }), Ex;
      var Ex, Hx, Kx
    }();

    function Ax(xx) {
      if (xx.includes(Rx)) return Rx;
      for (var Ex = xx; Ex.includes("*") || Ex.includes("/");) {
        var Hx, Kx = hx(null !== (Hx = Yx.exec(Ex)) && void 0 !== Hx ? Hx : [], 4),
          rx = Kx[1],
          vx = Kx[2],
          Bx = Kx[3],
          ox = tx.parse(null !== rx && void 0 !== rx ? rx : ""),
          fx = tx.parse(null !== Bx && void 0 !== Bx ? Bx : ""),
          cx = "*" === vx ? ox.multiply(fx) : ox.divide(fx);
        if (cx.isNaN()) return Rx;
        Ex = Ex.replace(Yx, cx.toString())
      }
      for (; Ex.includes("+") || /.-\d+(?:\.\d+)?/.test(Ex);) {
        var Tx, px = hx(null !== (Tx = Sx.exec(Ex)) && void 0 !== Tx ? Tx : [], 4),
          Px = px[1],
          Zx = px[2],
          jx = px[3],
          dx = tx.parse(null !== Px && void 0 !== Px ? Px : ""),
          Gx = tx.parse(null !== jx && void 0 !== jx ? jx : ""),
          ux = "+" === Zx ? dx.add(Gx) : dx.subtract(Gx);
        if (ux.isNaN()) return Rx;
        Ex = Ex.replace(Sx, ux.toString())
      }
      return Ex
    }
    var bx = /\(([^()]*)\)/;

    function Qx(xx) {
      var Ex = xx.replace(/\s+/g, "");
      return Ex = function(xx) {
        for (var Ex = xx; Ex.includes("(");) {
          var Hx = hx(bx.exec(Ex), 2)[1];
          Ex = Ex.replace(bx, Ax(Hx))
        }
        return Ex
      }(Ex), Ex = Ax(Ex)
    }

    function nx(xx) {
      var Ex = function(xx) {
        try {
          return Qx(xx)
        } catch (Ex) {
          return Rx
        }
      }(xx.slice(5, -1));
      return Ex === Rx ? "" : Ex
    }
    var wx = ["x", "y", "lineHeight", "capHeight", "scaleToFit", "textAnchor", "verticalAnchor", "fill"],
      Dx = ["dx", "dy", "angle", "className", "breakAll"];

    function Fx() {
      return Fx = Object.assign ? Object.assign.bind() : function(xx) {
        for (var Ex = 1; Ex < arguments.length; Ex++) {
          var Hx = arguments[Ex];
          for (var Kx in Hx) Object.prototype.hasOwnProperty.call(Hx, Kx) && (xx[Kx] = Hx[Kx])
        }
        return xx
      }, Fx.apply(this, arguments)
    }

    function Xx(xx, Ex) {
      if (null == xx) return {};
      var Hx, Kx, rx = function(xx, Ex) {
        if (null == xx) return {};
        var Hx = {};
        for (var Kx in xx)
          if (Object.prototype.hasOwnProperty.call(xx, Kx)) {
            if (Ex.indexOf(Kx) >= 0) continue;
            Hx[Kx] = xx[Kx]
          } return Hx
      }(xx, Ex);
      if (Object.getOwnPropertySymbols) {
        var vx = Object.getOwnPropertySymbols(xx);
        for (Kx = 0; Kx < vx.length; Kx++) Hx = vx[Kx], Ex.indexOf(Hx) >= 0 || Object.prototype.propertyIsEnumerable.call(xx, Hx) && (rx[Hx] = xx[Hx])
      }
      return rx
    }

    function qx(xx, Ex) {
      return function(xx) {
        if (Array.isArray(xx)) return xx
      }(xx) || function(xx, Ex) {
        var Hx = null == xx ? null : "undefined" != typeof Symbol && xx[Symbol.iterator] || xx["@@iterator"];
        if (null != Hx) {
          var Kx, rx, vx, Bx, ox = [],
            fx = !0,
            cx = !1;
          try {
            if (vx = (Hx = Hx.call(xx)).next, 0 === Ex) {
              if (Object(Hx) !== Hx) return;
              fx = !1
            } else
              for (; !(fx = (Kx = vx.call(Hx)).done) && (ox.push(Kx.value), ox.length !== Ex); fx = !0);
          } catch (xx) {
            cx = !0, rx = xx
          } finally {
            try {
              if (!fx && null != Hx.return && (Bx = Hx.return(), Object(Bx) !== Bx)) return
            } finally {
              if (cx) throw rx
            }
          }
          return ox
        }
      }(xx, Ex) || function(xx, Ex) {
        if (!xx) return;
        if ("string" === typeof xx) return gx(xx, Ex);
        var Hx = Object.prototype.toString.call(xx).slice(8, -1);
        "Object" === Hx && xx.constructor && (Hx = xx.constructor.name);
        if ("Map" === Hx || "Set" === Hx) return Array.from(xx);
        if ("Arguments" === Hx || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Hx)) return gx(xx, Ex)
      }(xx, Ex) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function gx(xx, Ex) {
      (null == Ex || Ex > xx.length) && (Ex = xx.length);
      for (var Hx = 0, Kx = new Array(Ex); Hx < Ex; Hx++) Kx[Hx] = xx[Hx];
      return Kx
    }
    var Vx = /[ \f\n\r\t\v\u2028\u2029]+/,
      Ix = function(xx) {
        var Ex = xx.children,
          Hx = xx.breakAll,
          Kx = xx.style;
        try {
          var rx = [];
          return vx()(Ex) || (rx = Hx ? Ex.toString().split("") : Ex.toString().split(Vx)), {
            wordsWithComputedWidth: rx.map((function(xx) {
              return {
                word: xx,
                width: (0, Tx.d)(xx, Kx).width
              }
            })),
            spaceWidth: Hx ? 0 : (0, Tx.d)("\xa0", Kx).width
          }
        } catch (Bx) {
          return null
        }
      },
      lx = function(xx) {
        return [{
          words: vx()(xx) ? [] : xx.toString().split(Vx)
        }]
      },
      yx = function(xx) {
        var Ex = xx.width,
          Hx = xx.scaleToFit,
          Kx = xx.children,
          rx = xx.style,
          vx = xx.breakAll,
          Bx = xx.maxLines;
        if ((Ex || Hx) && !fx.e.isSsr) {
          var cx = Ix({
            breakAll: vx,
            children: Kx,
            style: rx
          });
          return cx ? function(xx, Ex, Hx, Kx, rx) {
            var vx = xx.maxLines,
              Bx = xx.children,
              fx = xx.style,
              cx = xx.breakAll,
              Tx = (0, ox.B)(vx),
              px = Bx,
              hx = function() {
                return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : []).reduce((function(xx, Ex) {
                  var vx = Ex.word,
                    Bx = Ex.width,
                    ox = xx[xx.length - 1];
                  if (ox && (null == Kx || rx || ox.width + Bx + Hx < Number(Kx))) ox.words.push(vx), ox.width += Bx + Hx;
                  else {
                    var fx = {
                      words: [vx],
                      width: Bx
                    };
                    xx.push(fx)
                  }
                  return xx
                }), [])
              },
              Px = hx(Ex);
            if (!Tx) return Px;
            for (var Zx, jx = function(xx) {
                var Ex = px.slice(0, xx),
                  Hx = Ix({
                    breakAll: cx,
                    style: fx,
                    children: Ex + "\u2026"
                  }).wordsWithComputedWidth,
                  rx = hx(Hx),
                  Bx = rx.length > vx || function(xx) {
                    return xx.reduce((function(xx, Ex) {
                      return xx.width > Ex.width ? xx : Ex
                    }))
                  }(rx).width > Number(Kx);
                return [Bx, rx]
              }, Yx = 0, Sx = px.length - 1, dx = 0; Yx <= Sx && dx <= px.length - 1;) {
              var Gx = Math.floor((Yx + Sx) / 2),
                ux = qx(jx(Gx - 1), 2),
                ax = ux[0],
                Rx = ux[1],
                tx = qx(jx(Gx), 1)[0];
              if (ax || tx || (Yx = Gx + 1), ax && tx && (Sx = Gx - 1), !ax && tx) {
                Zx = Rx;
                break
              }
              dx++
            }
            return Zx || Px
          }({
            breakAll: vx,
            children: Kx,
            maxLines: Bx,
            style: rx
          }, cx.wordsWithComputedWidth, cx.spaceWidth, Ex, Hx) : lx(Kx)
        }
        return lx(Kx)
      },
      Ux = "#808080",
      kx = function(xx) {
        var Ex = xx.x,
          Hx = void 0 === Ex ? 0 : Ex,
          rx = xx.y,
          vx = void 0 === rx ? 0 : rx,
          fx = xx.lineHeight,
          Tx = void 0 === fx ? "1em" : fx,
          px = xx.capHeight,
          hx = void 0 === px ? "0.71em" : px,
          Px = xx.scaleToFit,
          Zx = void 0 !== Px && Px,
          jx = xx.textAnchor,
          Yx = void 0 === jx ? "start" : jx,
          Sx = xx.verticalAnchor,
          dx = void 0 === Sx ? "end" : Sx,
          Gx = xx.fill,
          ux = void 0 === Gx ? Ux : Gx,
          ax = Xx(xx, wx),
          Rx = (0, Kx.useMemo)((function() {
            return yx({
              breakAll: ax.breakAll,
              children: ax.children,
              maxLines: ax.maxLines,
              scaleToFit: Zx,
              style: ax.style,
              width: ax.width
            })
          }), [ax.breakAll, ax.children, ax.maxLines, Zx, ax.style, ax.width]),
          tx = ax.dx,
          Ax = ax.dy,
          bx = ax.angle,
          Qx = ax.className,
          qx = ax.breakAll,
          gx = Xx(ax, Dx);
        if (!(0, ox.y)(Hx) || !(0, ox.y)(vx)) return null;
        var Vx, Ix = Hx + ((0, ox.B)(tx) ? tx : 0),
          lx = vx + ((0, ox.B)(Ax) ? Ax : 0);
        switch (dx) {
          case "start":
            Vx = nx("calc(".concat(hx, ")"));
            break;
          case "middle":
            Vx = nx("calc(".concat((Rx.length - 1) / 2, " * -").concat(Tx, " + (").concat(hx, " / 2))"));
            break;
          default:
            Vx = nx("calc(".concat(Rx.length - 1, " * -").concat(Tx, ")"))
        }
        var kx = [];
        if (Zx) {
          var Mx = Rx[0].width,
            Jx = ax.width;
          kx.push("scale(".concat(((0, ox.B)(Jx) ? Jx / Mx : 1) / Mx, ")"))
        }
        return bx && kx.push("rotate(".concat(bx, ", ").concat(Ix, ", ").concat(lx, ")")), kx.length && (gx.transform = kx.join(" ")), Kx.createElement("text", Fx({}, (0, cx.e)(gx, !0), {
          x: Ix,
          y: lx,
          className: (0, Bx.e)("recharts-text", Qx),
          textAnchor: Yx,
          fill: ux.includes("url") ? Ux : ux
        }), Rx.map((function(xx, Ex) {
          var Hx = xx.words.join(qx ? "" : " ");
          return Kx.createElement("tspan", {
            x: Ix,
            dy: 0 === Ex ? Vx : Tx,
            key: "".concat(Hx, "-").concat(Ex)
          }, Hx)
        })))
      }
  },
  8338: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Nx
    });
    var Kx = Hx(76),
      rx = Hx(7863),
      vx = Hx.n(rx),
      Bx = Hx(7779),
      ox = Hx.n(Bx),
      fx = Hx(7440),
      cx = Hx(7519);

    function Tx(xx) {
      return Tx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, Tx(xx)
    }

    function px() {
      return px = Object.assign ? Object.assign.bind() : function(xx) {
        for (var Ex = 1; Ex < arguments.length; Ex++) {
          var Hx = arguments[Ex];
          for (var Kx in Hx) Object.prototype.hasOwnProperty.call(Hx, Kx) && (xx[Kx] = Hx[Kx])
        }
        return xx
      }, px.apply(this, arguments)
    }

    function hx(xx, Ex) {
      return function(xx) {
        if (Array.isArray(xx)) return xx
      }(xx) || function(xx, Ex) {
        var Hx = null == xx ? null : "undefined" != typeof Symbol && xx[Symbol.iterator] || xx["@@iterator"];
        if (null != Hx) {
          var Kx, rx, vx, Bx, ox = [],
            fx = !0,
            cx = !1;
          try {
            if (vx = (Hx = Hx.call(xx)).next, 0 === Ex) {
              if (Object(Hx) !== Hx) return;
              fx = !1
            } else
              for (; !(fx = (Kx = vx.call(Hx)).done) && (ox.push(Kx.value), ox.length !== Ex); fx = !0);
          } catch (xx) {
            cx = !0, rx = xx
          } finally {
            try {
              if (!fx && null != Hx.return && (Bx = Hx.return(), Object(Bx) !== Bx)) return
            } finally {
              if (cx) throw rx
            }
          }
          return ox
        }
      }(xx, Ex) || function(xx, Ex) {
        if (!xx) return;
        if ("string" === typeof xx) return Px(xx, Ex);
        var Hx = Object.prototype.toString.call(xx).slice(8, -1);
        "Object" === Hx && xx.constructor && (Hx = xx.constructor.name);
        if ("Map" === Hx || "Set" === Hx) return Array.from(xx);
        if ("Arguments" === Hx || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Hx)) return Px(xx, Ex)
      }(xx, Ex) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Px(xx, Ex) {
      (null == Ex || Ex > xx.length) && (Ex = xx.length);
      for (var Hx = 0, Kx = new Array(Ex); Hx < Ex; Hx++) Kx[Hx] = xx[Hx];
      return Kx
    }

    function Zx(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function jx(xx) {
      for (var Ex = 1; Ex < arguments.length; Ex++) {
        var Hx = null != arguments[Ex] ? arguments[Ex] : {};
        Ex % 2 ? Zx(Object(Hx), !0).forEach((function(Ex) {
          Yx(xx, Ex, Hx[Ex])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : Zx(Object(Hx)).forEach((function(Ex) {
          Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
        }))
      }
      return xx
    }

    function Yx(xx, Ex, Hx) {
      return (Ex = function(xx) {
        var Ex = function(xx, Ex) {
          if ("object" != Tx(xx) || !xx) return xx;
          var Hx = xx[Symbol.toPrimitive];
          if (void 0 !== Hx) {
            var Kx = Hx.call(xx, Ex || "default");
            if ("object" != Tx(Kx)) return Kx;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Ex ? String : Number)(xx)
        }(xx, "string");
        return "symbol" == Tx(Ex) ? Ex : Ex + ""
      }(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }

    function Sx(xx) {
      return Array.isArray(xx) && (0, cx.y)(xx[0]) && (0, cx.y)(xx[1]) ? xx.join(" ~ ") : xx
    }
    var dx = function(xx) {
      var Ex = xx.separator,
        Hx = void 0 === Ex ? " : " : Ex,
        rx = xx.contentStyle,
        Bx = void 0 === rx ? {} : rx,
        Tx = xx.itemStyle,
        Px = void 0 === Tx ? {} : Tx,
        Zx = xx.labelStyle,
        Yx = void 0 === Zx ? {} : Zx,
        dx = xx.payload,
        Gx = xx.formatter,
        ux = xx.itemSorter,
        ax = xx.wrapperClassName,
        Rx = xx.labelClassName,
        tx = xx.label,
        Ax = xx.labelFormatter,
        bx = xx.accessibilityLayer,
        Qx = void 0 !== bx && bx,
        nx = jx({
          margin: 0,
          padding: 10,
          backgroundColor: "#fff",
          border: "1px solid #ccc",
          whiteSpace: "nowrap"
        }, Bx),
        wx = jx({
          margin: 0
        }, Yx),
        Dx = !ox()(tx),
        Fx = Dx ? tx : "",
        Xx = (0, fx.e)("recharts-default-tooltip", ax),
        qx = (0, fx.e)("recharts-tooltip-label", Rx);
      Dx && Ax && void 0 !== dx && null !== dx && (Fx = Ax(tx, dx));
      var gx = Qx ? {
        role: "status",
        "aria-live": "assertive"
      } : {};
      return Kx.createElement("div", px({
        className: Xx,
        style: nx
      }, gx), Kx.createElement("p", {
        className: qx,
        style: wx
      }, Kx.isValidElement(Fx) ? Fx : "".concat(Fx)), function() {
        if (dx && dx.length) {
          var xx = (ux ? vx()(dx, ux) : dx).map((function(xx, Ex) {
            if ("none" === xx.type) return null;
            var rx = jx({
                display: "block",
                paddingTop: 4,
                paddingBottom: 4,
                color: xx.color || "#000"
              }, Px),
              vx = xx.formatter || Gx || Sx,
              Bx = xx.value,
              ox = xx.name,
              fx = Bx,
              Tx = ox;
            if (vx && null != fx && null != Tx) {
              var px = vx(Bx, ox, xx, Ex, dx);
              if (Array.isArray(px)) {
                var Zx = hx(px, 2);
                fx = Zx[0], Tx = Zx[1]
              } else fx = px
            }
            return Kx.createElement("li", {
              className: "recharts-tooltip-item",
              key: "tooltip-item-".concat(Ex),
              style: rx
            }, (0, cx.y)(Tx) ? Kx.createElement("span", {
              className: "recharts-tooltip-item-name"
            }, Tx) : null, (0, cx.y)(Tx) ? Kx.createElement("span", {
              className: "recharts-tooltip-item-separator"
            }, Hx) : null, Kx.createElement("span", {
              className: "recharts-tooltip-item-value"
            }, fx), Kx.createElement("span", {
              className: "recharts-tooltip-item-unit"
            }, xx.unit || ""))
          }));
          return Kx.createElement("ul", {
            className: "recharts-tooltip-item-list",
            style: {
              padding: 0,
              margin: 0
            }
          }, xx)
        }
        return null
      }())
    };

    function Gx(xx) {
      return Gx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, Gx(xx)
    }

    function ux(xx, Ex, Hx) {
      return (Ex = function(xx) {
        var Ex = function(xx, Ex) {
          if ("object" != Gx(xx) || !xx) return xx;
          var Hx = xx[Symbol.toPrimitive];
          if (void 0 !== Hx) {
            var Kx = Hx.call(xx, Ex || "default");
            if ("object" != Gx(Kx)) return Kx;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Ex ? String : Number)(xx)
        }(xx, "string");
        return "symbol" == Gx(Ex) ? Ex : Ex + ""
      }(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }
    var ax = "recharts-tooltip-wrapper",
      Rx = {
        visibility: "hidden"
      };

    function tx(xx) {
      var Ex = xx.coordinate,
        Hx = xx.translateX,
        Kx = xx.translateY;
      return (0, fx.e)(ax, ux(ux(ux(ux({}, "".concat(ax, "-right"), (0, cx.B)(Hx) && Ex && (0, cx.B)(Ex.x) && Hx >= Ex.x), "".concat(ax, "-left"), (0, cx.B)(Hx) && Ex && (0, cx.B)(Ex.x) && Hx < Ex.x), "".concat(ax, "-bottom"), (0, cx.B)(Kx) && Ex && (0, cx.B)(Ex.y) && Kx >= Ex.y), "".concat(ax, "-top"), (0, cx.B)(Kx) && Ex && (0, cx.B)(Ex.y) && Kx < Ex.y))
    }

    function Ax(xx) {
      var Ex = xx.allowEscapeViewBox,
        Hx = xx.coordinate,
        Kx = xx.key,
        rx = xx.offsetTopLeft,
        vx = xx.position,
        Bx = xx.reverseDirection,
        ox = xx.tooltipDimension,
        fx = xx.viewBox,
        Tx = xx.viewBoxDimension;
      if (vx && (0, cx.B)(vx[Kx])) return vx[Kx];
      var px = Hx[Kx] - ox - rx,
        hx = Hx[Kx] + rx;
      return Ex[Kx] ? Bx[Kx] ? px : hx : Bx[Kx] ? px < fx[Kx] ? Math.max(hx, fx[Kx]) : Math.max(px, fx[Kx]) : hx + ox > fx[Kx] + Tx ? Math.max(px, fx[Kx]) : Math.max(hx, fx[Kx])
    }

    function bx(xx) {
      return bx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, bx(xx)
    }

    function Qx(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function nx(xx) {
      for (var Ex = 1; Ex < arguments.length; Ex++) {
        var Hx = null != arguments[Ex] ? arguments[Ex] : {};
        Ex % 2 ? Qx(Object(Hx), !0).forEach((function(Ex) {
          gx(xx, Ex, Hx[Ex])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : Qx(Object(Hx)).forEach((function(Ex) {
          Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
        }))
      }
      return xx
    }

    function wx(xx, Ex) {
      for (var Hx = 0; Hx < Ex.length; Hx++) {
        var Kx = Ex[Hx];
        Kx.enumerable = Kx.enumerable || !1, Kx.configurable = !0, "value" in Kx && (Kx.writable = !0), Object.defineProperty(xx, Vx(Kx.key), Kx)
      }
    }

    function Dx(xx, Ex, Hx) {
      return Ex = Xx(Ex),
        function(xx, Ex) {
          if (Ex && ("object" === bx(Ex) || "function" === typeof Ex)) return Ex;
          if (void 0 !== Ex) throw new TypeError("Derived constructors may only return object or undefined");
          return function(xx) {
            if (void 0 === xx) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return xx
          }(xx)
        }(xx, Fx() ? Reflect.construct(Ex, Hx || [], Xx(xx).constructor) : Ex.apply(xx, Hx))
    }

    function Fx() {
      try {
        var xx = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (xx) {}
      return (Fx = function() {
        return !!xx
      })()
    }

    function Xx(xx) {
      return Xx = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(xx) {
        return xx.__proto__ || Object.getPrototypeOf(xx)
      }, Xx(xx)
    }

    function qx(xx, Ex) {
      return qx = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(xx, Ex) {
        return xx.__proto__ = Ex, xx
      }, qx(xx, Ex)
    }

    function gx(xx, Ex, Hx) {
      return (Ex = Vx(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }

    function Vx(xx) {
      var Ex = function(xx, Ex) {
        if ("object" != bx(xx) || !xx) return xx;
        var Hx = xx[Symbol.toPrimitive];
        if (void 0 !== Hx) {
          var Kx = Hx.call(xx, Ex || "default");
          if ("object" != bx(Kx)) return Kx;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Ex ? String : Number)(xx)
      }(xx, "string");
      return "symbol" == bx(Ex) ? Ex : Ex + ""
    }
    var Ix = function(xx) {
        function Ex() {
          var xx;
          ! function(xx, Ex) {
            if (!(xx instanceof Ex)) throw new TypeError("Cannot call a class as a function")
          }(this, Ex);
          for (var Hx = arguments.length, Kx = new Array(Hx), rx = 0; rx < Hx; rx++) Kx[rx] = arguments[rx];
          return gx(xx = Dx(this, Ex, [].concat(Kx)), "state", {
            dismissed: !1,
            dismissedAtCoordinate: {
              x: 0,
              y: 0
            },
            lastBoundingBox: {
              width: -1,
              height: -1
            }
          }), gx(xx, "handleKeyDown", (function(Ex) {
            var Hx, Kx, rx, vx;
            "Escape" === Ex.key && xx.setState({
              dismissed: !0,
              dismissedAtCoordinate: {
                x: null !== (Hx = null === (Kx = xx.props.coordinate) || void 0 === Kx ? void 0 : Kx.x) && void 0 !== Hx ? Hx : 0,
                y: null !== (rx = null === (vx = xx.props.coordinate) || void 0 === vx ? void 0 : vx.y) && void 0 !== rx ? rx : 0
              }
            })
          })), xx
        }
        return function(xx, Ex) {
          if ("function" !== typeof Ex && null !== Ex) throw new TypeError("Super expression must either be null or a function");
          xx.prototype = Object.create(Ex && Ex.prototype, {
            constructor: {
              value: xx,
              writable: !0,
              configurable: !0
            }
          }), Object.defineProperty(xx, "prototype", {
            writable: !1
          }), Ex && qx(xx, Ex)
        }(Ex, xx), Hx = Ex, (rx = [{
          key: "updateBBox",
          value: function() {
            if (this.wrapperNode && this.wrapperNode.getBoundingClientRect) {
              var xx = this.wrapperNode.getBoundingClientRect();
              (Math.abs(xx.width - this.state.lastBoundingBox.width) > 1 || Math.abs(xx.height - this.state.lastBoundingBox.height) > 1) && this.setState({
                lastBoundingBox: {
                  width: xx.width,
                  height: xx.height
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
            var xx, Ex;
            this.props.active && this.updateBBox(), this.state.dismissed && ((null === (xx = this.props.coordinate) || void 0 === xx ? void 0 : xx.x) === this.state.dismissedAtCoordinate.x && (null === (Ex = this.props.coordinate) || void 0 === Ex ? void 0 : Ex.y) === this.state.dismissedAtCoordinate.y || (this.state.dismissed = !1))
          }
        }, {
          key: "render",
          value: function() {
            var xx = this,
              Ex = this.props,
              Hx = Ex.active,
              rx = Ex.allowEscapeViewBox,
              vx = Ex.animationDuration,
              Bx = Ex.animationEasing,
              ox = Ex.children,
              fx = Ex.coordinate,
              cx = Ex.hasPayload,
              Tx = Ex.isAnimationActive,
              px = Ex.offset,
              hx = Ex.position,
              Px = Ex.reverseDirection,
              Zx = Ex.useTranslate3d,
              jx = Ex.viewBox,
              Yx = Ex.wrapperStyle,
              Sx = function(xx) {
                var Ex, Hx, Kx = xx.allowEscapeViewBox,
                  rx = xx.coordinate,
                  vx = xx.offsetTopLeft,
                  Bx = xx.position,
                  ox = xx.reverseDirection,
                  fx = xx.tooltipBox,
                  cx = xx.useTranslate3d,
                  Tx = xx.viewBox;
                return {
                  cssProperties: fx.height > 0 && fx.width > 0 && rx ? function(xx) {
                    var Ex = xx.translateX,
                      Hx = xx.translateY;
                    return {
                      transform: xx.useTranslate3d ? "translate3d(".concat(Ex, "px, ").concat(Hx, "px, 0)") : "translate(".concat(Ex, "px, ").concat(Hx, "px)")
                    }
                  }({
                    translateX: Ex = Ax({
                      allowEscapeViewBox: Kx,
                      coordinate: rx,
                      key: "x",
                      offsetTopLeft: vx,
                      position: Bx,
                      reverseDirection: ox,
                      tooltipDimension: fx.width,
                      viewBox: Tx,
                      viewBoxDimension: Tx.width
                    }),
                    translateY: Hx = Ax({
                      allowEscapeViewBox: Kx,
                      coordinate: rx,
                      key: "y",
                      offsetTopLeft: vx,
                      position: Bx,
                      reverseDirection: ox,
                      tooltipDimension: fx.height,
                      viewBox: Tx,
                      viewBoxDimension: Tx.height
                    }),
                    useTranslate3d: cx
                  }) : Rx,
                  cssClasses: tx({
                    translateX: Ex,
                    translateY: Hx,
                    coordinate: rx
                  })
                }
              }({
                allowEscapeViewBox: rx,
                coordinate: fx,
                offsetTopLeft: px,
                position: hx,
                reverseDirection: Px,
                tooltipBox: this.state.lastBoundingBox,
                useTranslate3d: Zx,
                viewBox: jx
              }),
              dx = Sx.cssClasses,
              Gx = Sx.cssProperties,
              ux = nx(nx({
                transition: Tx && Hx ? "transform ".concat(vx, "ms ").concat(Bx) : void 0
              }, Gx), {}, {
                pointerEvents: "none",
                visibility: !this.state.dismissed && Hx && cx ? "visible" : "hidden",
                position: "absolute",
                top: 0,
                left: 0
              }, Yx);
            return Kx.createElement("div", {
              tabIndex: -1,
              className: dx,
              style: ux,
              ref: function(Ex) {
                xx.wrapperNode = Ex
              }
            }, ox)
          }
        }]) && wx(Hx.prototype, rx), vx && wx(Hx, vx), Object.defineProperty(Hx, "prototype", {
          writable: !1
        }), Hx;
        var Hx, rx, vx
      }(Kx.PureComponent),
      lx = Hx(8340),
      yx = Hx(8349);

    function Ux(xx) {
      return Ux = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, Ux(xx)
    }

    function kx(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function Mx(xx) {
      for (var Ex = 1; Ex < arguments.length; Ex++) {
        var Hx = null != arguments[Ex] ? arguments[Ex] : {};
        Ex % 2 ? kx(Object(Hx), !0).forEach((function(Ex) {
          Wx(xx, Ex, Hx[Ex])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : kx(Object(Hx)).forEach((function(Ex) {
          Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
        }))
      }
      return xx
    }

    function Jx(xx, Ex) {
      for (var Hx = 0; Hx < Ex.length; Hx++) {
        var Kx = Ex[Hx];
        Kx.enumerable = Kx.enumerable || !1, Kx.configurable = !0, "value" in Kx && (Kx.writable = !0), Object.defineProperty(xx, ix(Kx.key), Kx)
      }
    }

    function ex(xx, Ex, Hx) {
      return Ex = Lx(Ex),
        function(xx, Ex) {
          if (Ex && ("object" === Ux(Ex) || "function" === typeof Ex)) return Ex;
          if (void 0 !== Ex) throw new TypeError("Derived constructors may only return object or undefined");
          return function(xx) {
            if (void 0 === xx) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return xx
          }(xx)
        }(xx, mx() ? Reflect.construct(Ex, Hx || [], Lx(xx).constructor) : Ex.apply(xx, Hx))
    }

    function mx() {
      try {
        var xx = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})))
      } catch (xx) {}
      return (mx = function() {
        return !!xx
      })()
    }

    function Lx(xx) {
      return Lx = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(xx) {
        return xx.__proto__ || Object.getPrototypeOf(xx)
      }, Lx(xx)
    }

    function Ox(xx, Ex) {
      return Ox = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(xx, Ex) {
        return xx.__proto__ = Ex, xx
      }, Ox(xx, Ex)
    }

    function Wx(xx, Ex, Hx) {
      return (Ex = ix(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }

    function ix(xx) {
      var Ex = function(xx, Ex) {
        if ("object" != Ux(xx) || !xx) return xx;
        var Hx = xx[Symbol.toPrimitive];
        if (void 0 !== Hx) {
          var Kx = Hx.call(xx, Ex || "default");
          if ("object" != Ux(Kx)) return Kx;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Ex ? String : Number)(xx)
      }(xx, "string");
      return "symbol" == Ux(Ex) ? Ex : Ex + ""
    }

    function zx(xx) {
      return xx.dataKey
    }
    var Nx = function(xx) {
      function Ex() {
        return function(xx, Ex) {
          if (!(xx instanceof Ex)) throw new TypeError("Cannot call a class as a function")
        }(this, Ex), ex(this, Ex, arguments)
      }
      return function(xx, Ex) {
        if ("function" !== typeof Ex && null !== Ex) throw new TypeError("Super expression must either be null or a function");
        xx.prototype = Object.create(Ex && Ex.prototype, {
          constructor: {
            value: xx,
            writable: !0,
            configurable: !0
          }
        }), Object.defineProperty(xx, "prototype", {
          writable: !1
        }), Ex && Ox(xx, Ex)
      }(Ex, xx), Hx = Ex, (rx = [{
        key: "render",
        value: function() {
          var xx = this,
            Ex = this.props,
            Hx = Ex.active,
            rx = Ex.allowEscapeViewBox,
            vx = Ex.animationDuration,
            Bx = Ex.animationEasing,
            ox = Ex.content,
            fx = Ex.coordinate,
            cx = Ex.filterNull,
            Tx = Ex.isAnimationActive,
            px = Ex.offset,
            hx = Ex.payload,
            Px = Ex.payloadUniqBy,
            Zx = Ex.position,
            jx = Ex.reverseDirection,
            Yx = Ex.useTranslate3d,
            Sx = Ex.viewBox,
            Gx = Ex.wrapperStyle,
            ux = null !== hx && void 0 !== hx ? hx : [];
          cx && ux.length && (ux = (0, yx.d)(hx.filter((function(Ex) {
            return null != Ex.value && (!0 !== Ex.hide || xx.props.includeHidden)
          })), Px, zx));
          var ax = ux.length > 0;
          return Kx.createElement(Ix, {
            allowEscapeViewBox: rx,
            animationDuration: vx,
            animationEasing: Bx,
            isAnimationActive: Tx,
            active: Hx,
            coordinate: fx,
            hasPayload: ax,
            offset: px,
            position: Zx,
            reverseDirection: jx,
            useTranslate3d: Yx,
            viewBox: Sx,
            wrapperStyle: Gx
          }, function(xx, Ex) {
            return Kx.isValidElement(xx) ? Kx.cloneElement(xx, Ex) : "function" === typeof xx ? Kx.createElement(xx, Ex) : Kx.createElement(dx, Ex)
          }(ox, Mx(Mx({}, this.props), {}, {
            payload: ux
          })))
        }
      }]) && Jx(Hx.prototype, rx), vx && Jx(Hx, vx), Object.defineProperty(Hx, "prototype", {
        writable: !1
      }), Hx;
      var Hx, rx, vx
    }(Kx.PureComponent);
    Wx(Nx, "displayName", "Tooltip"), Wx(Nx, "defaultProps", {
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
      isAnimationActive: !lx.e.isSsr,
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
  8334: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => cx
    });
    var Kx = Hx(76),
      rx = Hx(7440),
      vx = Hx(7791),
      Bx = ["children", "className"];

    function ox() {
      return ox = Object.assign ? Object.assign.bind() : function(xx) {
        for (var Ex = 1; Ex < arguments.length; Ex++) {
          var Hx = arguments[Ex];
          for (var Kx in Hx) Object.prototype.hasOwnProperty.call(Hx, Kx) && (xx[Kx] = Hx[Kx])
        }
        return xx
      }, ox.apply(this, arguments)
    }

    function fx(xx, Ex) {
      if (null == xx) return {};
      var Hx, Kx, rx = function(xx, Ex) {
        if (null == xx) return {};
        var Hx = {};
        for (var Kx in xx)
          if (Object.prototype.hasOwnProperty.call(xx, Kx)) {
            if (Ex.indexOf(Kx) >= 0) continue;
            Hx[Kx] = xx[Kx]
          } return Hx
      }(xx, Ex);
      if (Object.getOwnPropertySymbols) {
        var vx = Object.getOwnPropertySymbols(xx);
        for (Kx = 0; Kx < vx.length; Kx++) Hx = vx[Kx], Ex.indexOf(Hx) >= 0 || Object.prototype.propertyIsEnumerable.call(xx, Hx) && (rx[Hx] = xx[Hx])
      }
      return rx
    }
    var cx = Kx.forwardRef((function(xx, Ex) {
      var Hx = xx.children,
        cx = xx.className,
        Tx = fx(xx, Bx),
        px = (0, rx.e)("recharts-layer", cx);
      return Kx.createElement("g", ox({
        className: px
      }, (0, vx.e)(Tx, !0), {
        ref: Ex
      }), Hx)
    }))
  },
  8327: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => cx
    });
    var Kx = Hx(76),
      rx = Hx(7440),
      vx = Hx(7791),
      Bx = ["children", "width", "height", "viewBox", "className", "style", "title", "desc"];

    function ox() {
      return ox = Object.assign ? Object.assign.bind() : function(xx) {
        for (var Ex = 1; Ex < arguments.length; Ex++) {
          var Hx = arguments[Ex];
          for (var Kx in Hx) Object.prototype.hasOwnProperty.call(Hx, Kx) && (xx[Kx] = Hx[Kx])
        }
        return xx
      }, ox.apply(this, arguments)
    }

    function fx(xx, Ex) {
      if (null == xx) return {};
      var Hx, Kx, rx = function(xx, Ex) {
        if (null == xx) return {};
        var Hx = {};
        for (var Kx in xx)
          if (Object.prototype.hasOwnProperty.call(xx, Kx)) {
            if (Ex.indexOf(Kx) >= 0) continue;
            Hx[Kx] = xx[Kx]
          } return Hx
      }(xx, Ex);
      if (Object.getOwnPropertySymbols) {
        var vx = Object.getOwnPropertySymbols(xx);
        for (Kx = 0; Kx < vx.length; Kx++) Hx = vx[Kx], Ex.indexOf(Hx) >= 0 || Object.prototype.propertyIsEnumerable.call(xx, Hx) && (rx[Hx] = xx[Hx])
      }
      return rx
    }

    function cx(xx) {
      var Ex = xx.children,
        Hx = xx.width,
        cx = xx.height,
        Tx = xx.viewBox,
        px = xx.className,
        hx = xx.style,
        Px = xx.title,
        Zx = xx.desc,
        jx = fx(xx, Bx),
        Yx = Tx || {
          width: Hx,
          height: cx,
          x: 0,
          y: 0
        },
        Sx = (0, rx.e)("recharts-surface", px);
      return Kx.createElement("svg", ox({}, (0, vx.e)(jx, !0, "svg"), {
        className: Sx,
        width: Hx,
        height: cx,
        style: hx,
        viewBox: "".concat(Yx.x, " ").concat(Yx.y, " ").concat(Yx.width, " ").concat(Yx.height)
      }), Kx.createElement("title", null, Px), Kx.createElement("desc", null, Zx), Ex)
    }
  },
  8693: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Gx,
      c: () => Rx,
      f: () => wx,
      j: () => nx,
      m: () => ux,
      p: () => Qx,
      q: () => bx,
      t: () => ax,
      u: () => Ax,
      x: () => tx
    });
    var Kx = Hx(76),
      rx = Hx(8322),
      vx = Hx(8697),
      Bx = Hx.n(vx),
      ox = Hx(8612),
      fx = Hx.n(ox),
      cx = Hx(7594),
      Tx = Hx.n(cx)()((function(xx) {
        return {
          x: xx.left,
          y: xx.top,
          width: xx.width,
          height: xx.height
        }
      }), (function(xx) {
        return ["l", xx.left, "t", xx.top, "w", xx.width, "h", xx.height].join("")
      })),
      px = Hx(7519);
    var hx = (0, Kx.createContext)(void 0),
      Px = (0, Kx.createContext)(void 0),
      Zx = (0, Kx.createContext)(void 0),
      jx = (0, Kx.createContext)({}),
      Yx = (0, Kx.createContext)(void 0),
      Sx = (0, Kx.createContext)(0),
      dx = (0, Kx.createContext)(0),
      Gx = function(xx) {
        var Ex = xx.state,
          Hx = Ex.xAxisMap,
          rx = Ex.yAxisMap,
          vx = Ex.offset,
          Bx = xx.clipPathId,
          ox = xx.children,
          fx = xx.width,
          cx = xx.height,
          px = Tx(vx);
        return Kx.createElement(hx.Provider, {
          value: Hx
        }, Kx.createElement(Px.Provider, {
          value: rx
        }, Kx.createElement(jx.Provider, {
          value: vx
        }, Kx.createElement(Zx.Provider, {
          value: px
        }, Kx.createElement(Yx.Provider, {
          value: Bx
        }, Kx.createElement(Sx.Provider, {
          value: cx
        }, Kx.createElement(dx.Provider, {
          value: fx
        }, ox)))))))
      },
      ux = function() {
        return (0, Kx.useContext)(Yx)
      };
    var ax = function(xx) {
        var Ex = (0, Kx.useContext)(hx);
        null == Ex && (0, rx.e)(!1);
        var Hx = Ex[xx];
        return null == Hx && (0, rx.e)(!1), Hx
      },
      Rx = function() {
        var xx = (0, Kx.useContext)(hx);
        return (0, px.h)(xx)
      },
      tx = function() {
        var xx = (0, Kx.useContext)(Px);
        return Bx()(xx, (function(xx) {
          return fx()(xx.domain, Number.isFinite)
        })) || (0, px.h)(xx)
      },
      Ax = function(xx) {
        var Ex = (0, Kx.useContext)(Px);
        null == Ex && (0, rx.e)(!1);
        var Hx = Ex[xx];
        return null == Hx && (0, rx.e)(!1), Hx
      },
      bx = function() {
        return (0, Kx.useContext)(Zx)
      },
      Qx = function() {
        return (0, Kx.useContext)(jx)
      },
      nx = function() {
        return (0, Kx.useContext)(dx)
      },
      wx = function() {
        return (0, Kx.useContext)(Sx)
      }
  },
  8726: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => zx
    });
    var Kx = Hx(76);

    function rx() {}

    function vx(xx, Ex, Hx) {
      xx._context.bezierCurveTo((2 * xx._x0 + xx._x1) / 3, (2 * xx._y0 + xx._y1) / 3, (xx._x0 + 2 * xx._x1) / 3, (xx._y0 + 2 * xx._y1) / 3, (xx._x0 + 4 * xx._x1 + Ex) / 6, (xx._y0 + 4 * xx._y1 + Hx) / 6)
    }

    function Bx(xx) {
      this._context = xx
    }

    function ox(xx) {
      this._context = xx
    }

    function fx(xx) {
      this._context = xx
    }
    Bx.prototype = {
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
            vx(this, this._x1, this._y1);
          case 2:
            this._context.lineTo(this._x1, this._y1)
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(xx, Ex) {
        switch (xx = +xx, Ex = +Ex, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(xx, Ex) : this._context.moveTo(xx, Ex);
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
          default:
            vx(this, xx, Ex)
        }
        this._x0 = this._x1, this._x1 = xx, this._y0 = this._y1, this._y1 = Ex
      }
    }, ox.prototype = {
      areaStart: rx,
      areaEnd: rx,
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
      point: function(xx, Ex) {
        switch (xx = +xx, Ex = +Ex, this._point) {
          case 0:
            this._point = 1, this._x2 = xx, this._y2 = Ex;
            break;
          case 1:
            this._point = 2, this._x3 = xx, this._y3 = Ex;
            break;
          case 2:
            this._point = 3, this._x4 = xx, this._y4 = Ex, this._context.moveTo((this._x0 + 4 * this._x1 + xx) / 6, (this._y0 + 4 * this._y1 + Ex) / 6);
            break;
          default:
            vx(this, xx, Ex)
        }
        this._x0 = this._x1, this._x1 = xx, this._y0 = this._y1, this._y1 = Ex
      }
    }, fx.prototype = {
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
      point: function(xx, Ex) {
        switch (xx = +xx, Ex = +Ex, this._point) {
          case 0:
            this._point = 1;
            break;
          case 1:
            this._point = 2;
            break;
          case 2:
            this._point = 3;
            var Hx = (this._x0 + 4 * this._x1 + xx) / 6,
              Kx = (this._y0 + 4 * this._y1 + Ex) / 6;
            this._line ? this._context.lineTo(Hx, Kx) : this._context.moveTo(Hx, Kx);
            break;
          case 3:
            this._point = 4;
          default:
            vx(this, xx, Ex)
        }
        this._x0 = this._x1, this._x1 = xx, this._y0 = this._y1, this._y1 = Ex
      }
    };
    class cx {
      constructor(xx, Ex) {
        this._context = xx, this._x = Ex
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
      point(xx, Ex) {
        switch (xx = +xx, Ex = +Ex, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(xx, Ex) : this._context.moveTo(xx, Ex);
            break;
          case 1:
            this._point = 2;
          default:
            this._x ? this._context.bezierCurveTo(this._x0 = (this._x0 + xx) / 2, this._y0, this._x0, Ex, xx, Ex) : this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + Ex) / 2, xx, this._y0, xx, Ex)
        }
        this._x0 = xx, this._y0 = Ex
      }
    }

    function Tx(xx) {
      this._context = xx
    }

    function px(xx) {
      this._context = xx
    }

    function hx(xx) {
      return new px(xx)
    }

    function Px(xx) {
      return xx < 0 ? -1 : 1
    }

    function Zx(xx, Ex, Hx) {
      var Kx = xx._x1 - xx._x0,
        rx = Ex - xx._x1,
        vx = (xx._y1 - xx._y0) / (Kx || rx < 0 && -0),
        Bx = (Hx - xx._y1) / (rx || Kx < 0 && -0),
        ox = (vx * rx + Bx * Kx) / (Kx + rx);
      return (Px(vx) + Px(Bx)) * Math.min(Math.abs(vx), Math.abs(Bx), .5 * Math.abs(ox)) || 0
    }

    function jx(xx, Ex) {
      var Hx = xx._x1 - xx._x0;
      return Hx ? (3 * (xx._y1 - xx._y0) / Hx - Ex) / 2 : Ex
    }

    function Yx(xx, Ex, Hx) {
      var Kx = xx._x0,
        rx = xx._y0,
        vx = xx._x1,
        Bx = xx._y1,
        ox = (vx - Kx) / 3;
      xx._context.bezierCurveTo(Kx + ox, rx + ox * Ex, vx - ox, Bx - ox * Hx, vx, Bx)
    }

    function Sx(xx) {
      this._context = xx
    }

    function dx(xx) {
      this._context = new Gx(xx)
    }

    function Gx(xx) {
      this._context = xx
    }

    function ux(xx) {
      this._context = xx
    }

    function ax(xx) {
      var Ex, Hx, Kx = xx.length - 1,
        rx = new Array(Kx),
        vx = new Array(Kx),
        Bx = new Array(Kx);
      for (rx[0] = 0, vx[0] = 2, Bx[0] = xx[0] + 2 * xx[1], Ex = 1; Ex < Kx - 1; ++Ex) rx[Ex] = 1, vx[Ex] = 4, Bx[Ex] = 4 * xx[Ex] + 2 * xx[Ex + 1];
      for (rx[Kx - 1] = 2, vx[Kx - 1] = 7, Bx[Kx - 1] = 8 * xx[Kx - 1] + xx[Kx], Ex = 1; Ex < Kx; ++Ex) Hx = rx[Ex] / vx[Ex - 1], vx[Ex] -= Hx, Bx[Ex] -= Hx * Bx[Ex - 1];
      for (rx[Kx - 1] = Bx[Kx - 1] / vx[Kx - 1], Ex = Kx - 2; Ex >= 0; --Ex) rx[Ex] = (Bx[Ex] - rx[Ex + 1]) / vx[Ex];
      for (vx[Kx - 1] = (xx[Kx] + rx[Kx - 1]) / 2, Ex = 0; Ex < Kx - 1; ++Ex) vx[Ex] = 2 * xx[Ex + 1] - rx[Ex + 1];
      return [rx, vx]
    }

    function Rx(xx, Ex) {
      this._context = xx, this._t = Ex
    }
    Tx.prototype = {
      areaStart: rx,
      areaEnd: rx,
      lineStart: function() {
        this._point = 0
      },
      lineEnd: function() {
        this._point && this._context.closePath()
      },
      point: function(xx, Ex) {
        xx = +xx, Ex = +Ex, this._point ? this._context.lineTo(xx, Ex) : (this._point = 1, this._context.moveTo(xx, Ex))
      }
    }, px.prototype = {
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
      point: function(xx, Ex) {
        switch (xx = +xx, Ex = +Ex, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(xx, Ex) : this._context.moveTo(xx, Ex);
            break;
          case 1:
            this._point = 2;
          default:
            this._context.lineTo(xx, Ex)
        }
      }
    }, Sx.prototype = {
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
            Yx(this, this._t0, jx(this, this._t0))
        }(this._line || 0 !== this._line && 1 === this._point) && this._context.closePath(), this._line = 1 - this._line
      },
      point: function(xx, Ex) {
        var Hx = NaN;
        if (Ex = +Ex, (xx = +xx) !== this._x1 || Ex !== this._y1) {
          switch (this._point) {
            case 0:
              this._point = 1, this._line ? this._context.lineTo(xx, Ex) : this._context.moveTo(xx, Ex);
              break;
            case 1:
              this._point = 2;
              break;
            case 2:
              this._point = 3, Yx(this, jx(this, Hx = Zx(this, xx, Ex)), Hx);
              break;
            default:
              Yx(this, this._t0, Hx = Zx(this, xx, Ex))
          }
          this._x0 = this._x1, this._x1 = xx, this._y0 = this._y1, this._y1 = Ex, this._t0 = Hx
        }
      }
    }, (dx.prototype = Object.create(Sx.prototype)).point = function(xx, Ex) {
      Sx.prototype.point.call(this, Ex, xx)
    }, Gx.prototype = {
      moveTo: function(xx, Ex) {
        this._context.moveTo(Ex, xx)
      },
      closePath: function() {
        this._context.closePath()
      },
      lineTo: function(xx, Ex) {
        this._context.lineTo(Ex, xx)
      },
      bezierCurveTo: function(xx, Ex, Hx, Kx, rx, vx) {
        this._context.bezierCurveTo(Ex, xx, Kx, Hx, vx, rx)
      }
    }, ux.prototype = {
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
        var xx = this._x,
          Ex = this._y,
          Hx = xx.length;
        if (Hx)
          if (this._line ? this._context.lineTo(xx[0], Ex[0]) : this._context.moveTo(xx[0], Ex[0]), 2 === Hx) this._context.lineTo(xx[1], Ex[1]);
          else
            for (var Kx = ax(xx), rx = ax(Ex), vx = 0, Bx = 1; Bx < Hx; ++vx, ++Bx) this._context.bezierCurveTo(Kx[0][vx], rx[0][vx], Kx[1][vx], rx[1][vx], xx[Bx], Ex[Bx]);
        (this._line || 0 !== this._line && 1 === Hx) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null
      },
      point: function(xx, Ex) {
        this._x.push(+xx), this._y.push(+Ex)
      }
    }, Rx.prototype = {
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
      point: function(xx, Ex) {
        switch (xx = +xx, Ex = +Ex, this._point) {
          case 0:
            this._point = 1, this._line ? this._context.lineTo(xx, Ex) : this._context.moveTo(xx, Ex);
            break;
          case 1:
            this._point = 2;
          default:
            if (this._t <= 0) this._context.lineTo(this._x, Ex), this._context.lineTo(xx, Ex);
            else {
              var Hx = this._x * (1 - this._t) + xx * this._t;
              this._context.lineTo(Hx, this._y), this._context.lineTo(Hx, Ex)
            }
        }
        this._x = xx, this._y = Ex
      }
    };
    var tx = Hx(8580),
      Ax = Hx(8461),
      bx = Hx(8463);

    function Qx(xx) {
      return xx[0]
    }

    function nx(xx) {
      return xx[1]
    }

    function wx(xx, Ex) {
      var Hx = (0, Ax.e)(!0),
        Kx = null,
        rx = hx,
        vx = null,
        Bx = (0, bx.b)(ox);

      function ox(ox) {
        var fx, cx, Tx, px = (ox = (0, tx.e)(ox)).length,
          hx = !1;
        for (null == Kx && (vx = rx(Tx = Bx())), fx = 0; fx <= px; ++fx) !(fx < px && Hx(cx = ox[fx], fx, ox)) === hx && ((hx = !hx) ? vx.lineStart() : vx.lineEnd()), hx && vx.point(+xx(cx, fx, ox), +Ex(cx, fx, ox));
        if (Tx) return vx = null, Tx + "" || null
      }
      return xx = "function" === typeof xx ? xx : void 0 === xx ? Qx : (0, Ax.e)(xx), Ex = "function" === typeof Ex ? Ex : void 0 === Ex ? nx : (0, Ax.e)(Ex), ox.x = function(Ex) {
        return arguments.length ? (xx = "function" === typeof Ex ? Ex : (0, Ax.e)(+Ex), ox) : xx
      }, ox.y = function(xx) {
        return arguments.length ? (Ex = "function" === typeof xx ? xx : (0, Ax.e)(+xx), ox) : Ex
      }, ox.defined = function(xx) {
        return arguments.length ? (Hx = "function" === typeof xx ? xx : (0, Ax.e)(!!xx), ox) : Hx
      }, ox.curve = function(xx) {
        return arguments.length ? (rx = xx, null != Kx && (vx = rx(Kx)), ox) : rx
      }, ox.context = function(xx) {
        return arguments.length ? (null == xx ? Kx = vx = null : vx = rx(Kx = xx), ox) : Kx
      }, ox
    }

    function Dx(xx, Ex, Hx) {
      var Kx = null,
        rx = (0, Ax.e)(!0),
        vx = null,
        Bx = hx,
        ox = null,
        fx = (0, bx.b)(cx);

      function cx(cx) {
        var Tx, px, hx, Px, Zx, jx = (cx = (0, tx.e)(cx)).length,
          Yx = !1,
          Sx = new Array(jx),
          dx = new Array(jx);
        for (null == vx && (ox = Bx(Zx = fx())), Tx = 0; Tx <= jx; ++Tx) {
          if (!(Tx < jx && rx(Px = cx[Tx], Tx, cx)) === Yx)
            if (Yx = !Yx) px = Tx, ox.areaStart(), ox.lineStart();
            else {
              for (ox.lineEnd(), ox.lineStart(), hx = Tx - 1; hx >= px; --hx) ox.point(Sx[hx], dx[hx]);
              ox.lineEnd(), ox.areaEnd()
            } Yx && (Sx[Tx] = +xx(Px, Tx, cx), dx[Tx] = +Ex(Px, Tx, cx), ox.point(Kx ? +Kx(Px, Tx, cx) : Sx[Tx], Hx ? +Hx(Px, Tx, cx) : dx[Tx]))
        }
        if (Zx) return ox = null, Zx + "" || null
      }

      function Tx() {
        return wx().defined(rx).curve(Bx).context(vx)
      }
      return xx = "function" === typeof xx ? xx : void 0 === xx ? Qx : (0, Ax.e)(+xx), Ex = "function" === typeof Ex ? Ex : void 0 === Ex ? (0, Ax.e)(0) : (0, Ax.e)(+Ex), Hx = "function" === typeof Hx ? Hx : void 0 === Hx ? nx : (0, Ax.e)(+Hx), cx.x = function(Ex) {
        return arguments.length ? (xx = "function" === typeof Ex ? Ex : (0, Ax.e)(+Ex), Kx = null, cx) : xx
      }, cx.x0 = function(Ex) {
        return arguments.length ? (xx = "function" === typeof Ex ? Ex : (0, Ax.e)(+Ex), cx) : xx
      }, cx.x1 = function(xx) {
        return arguments.length ? (Kx = null == xx ? null : "function" === typeof xx ? xx : (0, Ax.e)(+xx), cx) : Kx
      }, cx.y = function(xx) {
        return arguments.length ? (Ex = "function" === typeof xx ? xx : (0, Ax.e)(+xx), Hx = null, cx) : Ex
      }, cx.y0 = function(xx) {
        return arguments.length ? (Ex = "function" === typeof xx ? xx : (0, Ax.e)(+xx), cx) : Ex
      }, cx.y1 = function(xx) {
        return arguments.length ? (Hx = null == xx ? null : "function" === typeof xx ? xx : (0, Ax.e)(+xx), cx) : Hx
      }, cx.lineX0 = cx.lineY0 = function() {
        return Tx().x(xx).y(Ex)
      }, cx.lineY1 = function() {
        return Tx().x(xx).y(Hx)
      }, cx.lineX1 = function() {
        return Tx().x(Kx).y(Ex)
      }, cx.defined = function(xx) {
        return arguments.length ? (rx = "function" === typeof xx ? xx : (0, Ax.e)(!!xx), cx) : rx
      }, cx.curve = function(xx) {
        return arguments.length ? (Bx = xx, null != vx && (ox = Bx(vx)), cx) : Bx
      }, cx.context = function(xx) {
        return arguments.length ? (null == xx ? vx = ox = null : ox = Bx(vx = xx), cx) : vx
      }, cx
    }
    var Fx = Hx(8424),
      Xx = Hx.n(Fx),
      qx = Hx(7632),
      gx = Hx.n(qx),
      Vx = Hx(7440),
      Ix = Hx(7818),
      lx = Hx(7791),
      yx = Hx(7519);

    function Ux(xx) {
      return Ux = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, Ux(xx)
    }

    function kx() {
      return kx = Object.assign ? Object.assign.bind() : function(xx) {
        for (var Ex = 1; Ex < arguments.length; Ex++) {
          var Hx = arguments[Ex];
          for (var Kx in Hx) Object.prototype.hasOwnProperty.call(Hx, Kx) && (xx[Kx] = Hx[Kx])
        }
        return xx
      }, kx.apply(this, arguments)
    }

    function Mx(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function Jx(xx) {
      for (var Ex = 1; Ex < arguments.length; Ex++) {
        var Hx = null != arguments[Ex] ? arguments[Ex] : {};
        Ex % 2 ? Mx(Object(Hx), !0).forEach((function(Ex) {
          ex(xx, Ex, Hx[Ex])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : Mx(Object(Hx)).forEach((function(Ex) {
          Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
        }))
      }
      return xx
    }

    function ex(xx, Ex, Hx) {
      return (Ex = function(xx) {
        var Ex = function(xx, Ex) {
          if ("object" != Ux(xx) || !xx) return xx;
          var Hx = xx[Symbol.toPrimitive];
          if (void 0 !== Hx) {
            var Kx = Hx.call(xx, Ex || "default");
            if ("object" != Ux(Kx)) return Kx;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Ex ? String : Number)(xx)
        }(xx, "string");
        return "symbol" == Ux(Ex) ? Ex : Ex + ""
      }(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }
    var mx = {
        curveBasisClosed: function(xx) {
          return new ox(xx)
        },
        curveBasisOpen: function(xx) {
          return new fx(xx)
        },
        curveBasis: function(xx) {
          return new Bx(xx)
        },
        curveBumpX: function(xx) {
          return new cx(xx, !0)
        },
        curveBumpY: function(xx) {
          return new cx(xx, !1)
        },
        curveLinearClosed: function(xx) {
          return new Tx(xx)
        },
        curveLinear: hx,
        curveMonotoneX: function(xx) {
          return new Sx(xx)
        },
        curveMonotoneY: function(xx) {
          return new dx(xx)
        },
        curveNatural: function(xx) {
          return new ux(xx)
        },
        curveStep: function(xx) {
          return new Rx(xx, .5)
        },
        curveStepAfter: function(xx) {
          return new Rx(xx, 1)
        },
        curveStepBefore: function(xx) {
          return new Rx(xx, 0)
        }
      },
      Lx = function(xx) {
        return xx.x === +xx.x && xx.y === +xx.y
      },
      Ox = function(xx) {
        return xx.x
      },
      Wx = function(xx) {
        return xx.y
      },
      ix = function(xx) {
        var Ex, Hx = xx.type,
          Kx = void 0 === Hx ? "linear" : Hx,
          rx = xx.points,
          vx = void 0 === rx ? [] : rx,
          Bx = xx.baseLine,
          ox = xx.layout,
          fx = xx.connectNulls,
          cx = void 0 !== fx && fx,
          Tx = function(xx, Ex) {
            if (gx()(xx)) return xx;
            var Hx = "curve".concat(Xx()(xx));
            return "curveMonotone" !== Hx && "curveBump" !== Hx || !Ex ? mx[Hx] || hx : mx["".concat(Hx).concat("vertical" === Ex ? "Y" : "X")]
          }(Kx, ox),
          px = cx ? vx.filter((function(xx) {
            return Lx(xx)
          })) : vx;
        if (Array.isArray(Bx)) {
          var Px = cx ? Bx.filter((function(xx) {
              return Lx(xx)
            })) : Bx,
            Zx = px.map((function(xx, Ex) {
              return Jx(Jx({}, xx), {}, {
                base: Px[Ex]
              })
            }));
          return (Ex = "vertical" === ox ? Dx().y(Wx).x1(Ox).x0((function(xx) {
            return xx.base.x
          })) : Dx().x(Ox).y1(Wx).y0((function(xx) {
            return xx.base.y
          }))).defined(Lx).curve(Tx), Ex(Zx)
        }
        return (Ex = "vertical" === ox && (0, yx.B)(Bx) ? Dx().y(Wx).x1(Ox).x0(Bx) : (0, yx.B)(Bx) ? Dx().x(Ox).y1(Wx).y0(Bx) : wx().x(Ox).y(Wx)).defined(Lx).curve(Tx), Ex(px)
      },
      zx = function(xx) {
        var Ex = xx.className,
          Hx = xx.points,
          rx = xx.path,
          vx = xx.pathRef;
        if ((!Hx || !Hx.length) && !rx) return null;
        var Bx = Hx && Hx.length ? ix(xx) : rx;
        return Kx.createElement("path", kx({}, (0, lx.e)(xx, !1), (0, Ix.j)(xx), {
          className: (0, Vx.e)("recharts-curve", Ex),
          d: Bx,
          ref: vx
        }))
      }
  },
  8468: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => fx
    });
    var Kx = Hx(76),
      rx = Hx(7440),
      vx = Hx(7818),
      Bx = Hx(7791);

    function ox() {
      return ox = Object.assign ? Object.assign.bind() : function(xx) {
        for (var Ex = 1; Ex < arguments.length; Ex++) {
          var Hx = arguments[Ex];
          for (var Kx in Hx) Object.prototype.hasOwnProperty.call(Hx, Kx) && (xx[Kx] = Hx[Kx])
        }
        return xx
      }, ox.apply(this, arguments)
    }
    var fx = function(xx) {
      var Ex = xx.cx,
        Hx = xx.cy,
        fx = xx.r,
        cx = xx.className,
        Tx = (0, rx.e)("recharts-dot", cx);
      return Ex === +Ex && Hx === +Hx && fx === +fx ? Kx.createElement("circle", ox({}, (0, Bx.e)(xx, !1), (0, vx.j)(xx), {
        className: Tx,
        cx: Ex,
        cy: Hx,
        r: fx
      })) : null
    }
  },
  8476: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Sx,
      g: () => jx
    });
    var Kx = Hx(76),
      rx = Hx(7440),
      vx = Hx(8484),
      Bx = Hx(7791);

    function ox(xx) {
      return ox = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, ox(xx)
    }

    function fx() {
      return fx = Object.assign ? Object.assign.bind() : function(xx) {
        for (var Ex = 1; Ex < arguments.length; Ex++) {
          var Hx = arguments[Ex];
          for (var Kx in Hx) Object.prototype.hasOwnProperty.call(Hx, Kx) && (xx[Kx] = Hx[Kx])
        }
        return xx
      }, fx.apply(this, arguments)
    }

    function cx(xx, Ex) {
      return function(xx) {
        if (Array.isArray(xx)) return xx
      }(xx) || function(xx, Ex) {
        var Hx = null == xx ? null : "undefined" != typeof Symbol && xx[Symbol.iterator] || xx["@@iterator"];
        if (null != Hx) {
          var Kx, rx, vx, Bx, ox = [],
            fx = !0,
            cx = !1;
          try {
            if (vx = (Hx = Hx.call(xx)).next, 0 === Ex) {
              if (Object(Hx) !== Hx) return;
              fx = !1
            } else
              for (; !(fx = (Kx = vx.call(Hx)).done) && (ox.push(Kx.value), ox.length !== Ex); fx = !0);
          } catch (xx) {
            cx = !0, rx = xx
          } finally {
            try {
              if (!fx && null != Hx.return && (Bx = Hx.return(), Object(Bx) !== Bx)) return
            } finally {
              if (cx) throw rx
            }
          }
          return ox
        }
      }(xx, Ex) || function(xx, Ex) {
        if (!xx) return;
        if ("string" === typeof xx) return Tx(xx, Ex);
        var Hx = Object.prototype.toString.call(xx).slice(8, -1);
        "Object" === Hx && xx.constructor && (Hx = xx.constructor.name);
        if ("Map" === Hx || "Set" === Hx) return Array.from(xx);
        if ("Arguments" === Hx || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Hx)) return Tx(xx, Ex)
      }(xx, Ex) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Tx(xx, Ex) {
      (null == Ex || Ex > xx.length) && (Ex = xx.length);
      for (var Hx = 0, Kx = new Array(Ex); Hx < Ex; Hx++) Kx[Hx] = xx[Hx];
      return Kx
    }

    function px(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function hx(xx) {
      for (var Ex = 1; Ex < arguments.length; Ex++) {
        var Hx = null != arguments[Ex] ? arguments[Ex] : {};
        Ex % 2 ? px(Object(Hx), !0).forEach((function(Ex) {
          Px(xx, Ex, Hx[Ex])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : px(Object(Hx)).forEach((function(Ex) {
          Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
        }))
      }
      return xx
    }

    function Px(xx, Ex, Hx) {
      return (Ex = function(xx) {
        var Ex = function(xx, Ex) {
          if ("object" != ox(xx) || !xx) return xx;
          var Hx = xx[Symbol.toPrimitive];
          if (void 0 !== Hx) {
            var Kx = Hx.call(xx, Ex || "default");
            if ("object" != ox(Kx)) return Kx;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Ex ? String : Number)(xx)
        }(xx, "string");
        return "symbol" == ox(Ex) ? Ex : Ex + ""
      }(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }
    var Zx = function(xx, Ex, Hx, Kx, rx) {
        var vx, Bx = Math.min(Math.abs(Hx) / 2, Math.abs(Kx) / 2),
          ox = Kx >= 0 ? 1 : -1,
          fx = Hx >= 0 ? 1 : -1,
          cx = Kx >= 0 && Hx >= 0 || Kx < 0 && Hx < 0 ? 1 : 0;
        if (Bx > 0 && rx instanceof Array) {
          for (var Tx = [0, 0, 0, 0], px = 0; px < 4; px++) Tx[px] = rx[px] > Bx ? Bx : rx[px];
          vx = "M".concat(xx, ",").concat(Ex + ox * Tx[0]), Tx[0] > 0 && (vx += "A ".concat(Tx[0], ",").concat(Tx[0], ",0,0,").concat(cx, ",").concat(xx + fx * Tx[0], ",").concat(Ex)), vx += "L ".concat(xx + Hx - fx * Tx[1], ",").concat(Ex), Tx[1] > 0 && (vx += "A ".concat(Tx[1], ",").concat(Tx[1], ",0,0,").concat(cx, ",\n        ").concat(xx + Hx, ",").concat(Ex + ox * Tx[1])), vx += "L ".concat(xx + Hx, ",").concat(Ex + Kx - ox * Tx[2]), Tx[2] > 0 && (vx += "A ".concat(Tx[2], ",").concat(Tx[2], ",0,0,").concat(cx, ",\n        ").concat(xx + Hx - fx * Tx[2], ",").concat(Ex + Kx)), vx += "L ".concat(xx + fx * Tx[3], ",").concat(Ex + Kx), Tx[3] > 0 && (vx += "A ".concat(Tx[3], ",").concat(Tx[3], ",0,0,").concat(cx, ",\n        ").concat(xx, ",").concat(Ex + Kx - ox * Tx[3])), vx += "Z"
        } else if (Bx > 0 && rx === +rx && rx > 0) {
          var hx = Math.min(Bx, rx);
          vx = "M ".concat(xx, ",").concat(Ex + ox * hx, "\n            A ").concat(hx, ",").concat(hx, ",0,0,").concat(cx, ",").concat(xx + fx * hx, ",").concat(Ex, "\n            L ").concat(xx + Hx - fx * hx, ",").concat(Ex, "\n            A ").concat(hx, ",").concat(hx, ",0,0,").concat(cx, ",").concat(xx + Hx, ",").concat(Ex + ox * hx, "\n            L ").concat(xx + Hx, ",").concat(Ex + Kx - ox * hx, "\n            A ").concat(hx, ",").concat(hx, ",0,0,").concat(cx, ",").concat(xx + Hx - fx * hx, ",").concat(Ex + Kx, "\n            L ").concat(xx + fx * hx, ",").concat(Ex + Kx, "\n            A ").concat(hx, ",").concat(hx, ",0,0,").concat(cx, ",").concat(xx, ",").concat(Ex + Kx - ox * hx, " Z")
        } else vx = "M ".concat(xx, ",").concat(Ex, " h ").concat(Hx, " v ").concat(Kx, " h ").concat(-Hx, " Z");
        return vx
      },
      jx = function(xx, Ex) {
        if (!xx || !Ex) return !1;
        var Hx = xx.x,
          Kx = xx.y,
          rx = Ex.x,
          vx = Ex.y,
          Bx = Ex.width,
          ox = Ex.height;
        if (Math.abs(Bx) > 0 && Math.abs(ox) > 0) {
          var fx = Math.min(rx, rx + Bx),
            cx = Math.max(rx, rx + Bx),
            Tx = Math.min(vx, vx + ox),
            px = Math.max(vx, vx + ox);
          return Hx >= fx && Hx <= cx && Kx >= Tx && Kx <= px
        }
        return !1
      },
      Yx = {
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
      Sx = function(xx) {
        var Ex = hx(hx({}, Yx), xx),
          Hx = (0, Kx.useRef)(),
          ox = cx((0, Kx.useState)(-1), 2),
          Tx = ox[0],
          px = ox[1];
        (0, Kx.useEffect)((function() {
          if (Hx.current && Hx.current.getTotalLength) try {
            var xx = Hx.current.getTotalLength();
            xx && px(xx)
          } catch (Ex) {}
        }), []);
        var Px = Ex.x,
          jx = Ex.y,
          Sx = Ex.width,
          dx = Ex.height,
          Gx = Ex.radius,
          ux = Ex.className,
          ax = Ex.animationEasing,
          Rx = Ex.animationDuration,
          tx = Ex.animationBegin,
          Ax = Ex.isAnimationActive,
          bx = Ex.isUpdateAnimationActive;
        if (Px !== +Px || jx !== +jx || Sx !== +Sx || dx !== +dx || 0 === Sx || 0 === dx) return null;
        var Qx = (0, rx.e)("recharts-rectangle", ux);
        return bx ? Kx.createElement(vx.d, {
          canBegin: Tx > 0,
          from: {
            width: Sx,
            height: dx,
            x: Px,
            y: jx
          },
          to: {
            width: Sx,
            height: dx,
            x: Px,
            y: jx
          },
          duration: Rx,
          animationEasing: ax,
          isActive: bx
        }, (function(xx) {
          var rx = xx.width,
            ox = xx.height,
            cx = xx.x,
            px = xx.y;
          return Kx.createElement(vx.d, {
            canBegin: Tx > 0,
            from: "0px ".concat(-1 === Tx ? 1 : Tx, "px"),
            to: "".concat(Tx, "px 0px"),
            attributeName: "strokeDasharray",
            Up: tx,
            duration: Rx,
            isActive: Ax,
            easing: ax
          }, Kx.createElement("path", fx({}, (0, Bx.e)(Ex, !0), {
            className: Qx,
            d: Zx(cx, px, rx, ox, Gx),
            ref: Hx
          })))
        })) : Kx.createElement("path", fx({}, (0, Bx.e)(Ex, !0), {
          className: Qx,
          d: Zx(Px, jx, Sx, dx, Gx)
        }))
      }
  },
  8669: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Yx
    });
    var Kx = Hx(76),
      rx = Hx(7440),
      vx = Hx(7791),
      Bx = Hx(8586),
      ox = Hx(7519);

    function fx(xx) {
      return fx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, fx(xx)
    }

    function cx() {
      return cx = Object.assign ? Object.assign.bind() : function(xx) {
        for (var Ex = 1; Ex < arguments.length; Ex++) {
          var Hx = arguments[Ex];
          for (var Kx in Hx) Object.prototype.hasOwnProperty.call(Hx, Kx) && (xx[Kx] = Hx[Kx])
        }
        return xx
      }, cx.apply(this, arguments)
    }

    function Tx(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function px(xx) {
      for (var Ex = 1; Ex < arguments.length; Ex++) {
        var Hx = null != arguments[Ex] ? arguments[Ex] : {};
        Ex % 2 ? Tx(Object(Hx), !0).forEach((function(Ex) {
          hx(xx, Ex, Hx[Ex])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : Tx(Object(Hx)).forEach((function(Ex) {
          Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
        }))
      }
      return xx
    }

    function hx(xx, Ex, Hx) {
      return (Ex = function(xx) {
        var Ex = function(xx, Ex) {
          if ("object" != fx(xx) || !xx) return xx;
          var Hx = xx[Symbol.toPrimitive];
          if (void 0 !== Hx) {
            var Kx = Hx.call(xx, Ex || "default");
            if ("object" != fx(Kx)) return Kx;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Ex ? String : Number)(xx)
        }(xx, "string");
        return "symbol" == fx(Ex) ? Ex : Ex + ""
      }(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }
    var Px = function(xx) {
        var Ex = xx.cx,
          Hx = xx.cy,
          Kx = xx.radius,
          rx = xx.angle,
          vx = xx.sign,
          ox = xx.isExternal,
          fx = xx.cornerRadius,
          cx = xx.cornerIsExternal,
          Tx = fx * (ox ? 1 : -1) + Kx,
          px = Math.asin(fx / Tx) / Bx.e,
          hx = cx ? rx : rx + vx * px,
          Px = cx ? rx - vx * px : rx;
        return {
          center: (0, Bx.h)(Ex, Hx, Tx, hx),
          circleTangency: (0, Bx.h)(Ex, Hx, Kx, hx),
          lineTangency: (0, Bx.h)(Ex, Hx, Tx * Math.cos(px * Bx.e), Px),
          Qp: px
        }
      },
      Zx = function(xx) {
        var Ex = xx.cx,
          Hx = xx.cy,
          Kx = xx.innerRadius,
          rx = xx.outerRadius,
          vx = xx.startAngle,
          fx = function(xx, Ex) {
            return (0, ox.H)(Ex - xx) * Math.min(Math.abs(Ex - xx), 359.999)
          }(vx, xx.endAngle),
          cx = vx + fx,
          Tx = (0, Bx.h)(Ex, Hx, rx, vx),
          px = (0, Bx.h)(Ex, Hx, rx, cx),
          hx = "M ".concat(Tx.x, ",").concat(Tx.y, "\n    A ").concat(rx, ",").concat(rx, ",0,\n    ").concat(+(Math.abs(fx) > 180), ",").concat(+(vx > cx), ",\n    ").concat(px.x, ",").concat(px.y, "\n  ");
        if (Kx > 0) {
          var Px = (0, Bx.h)(Ex, Hx, Kx, vx),
            Zx = (0, Bx.h)(Ex, Hx, Kx, cx);
          hx += "L ".concat(Zx.x, ",").concat(Zx.y, "\n            A ").concat(Kx, ",").concat(Kx, ",0,\n            ").concat(+(Math.abs(fx) > 180), ",").concat(+(vx <= cx), ",\n            ").concat(Px.x, ",").concat(Px.y, " Z")
        } else hx += "L ".concat(Ex, ",").concat(Hx, " Z");
        return hx
      },
      jx = {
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
      Yx = function(xx) {
        var Ex = px(px({}, jx), xx),
          Hx = Ex.cx,
          Bx = Ex.cy,
          fx = Ex.innerRadius,
          Tx = Ex.outerRadius,
          hx = Ex.cornerRadius,
          Yx = Ex.forceCornerRadius,
          Sx = Ex.cornerIsExternal,
          dx = Ex.startAngle,
          Gx = Ex.endAngle,
          ux = Ex.className;
        if (Tx < fx || dx === Gx) return null;
        var ax, Rx = (0, rx.e)("recharts-sector", ux),
          tx = Tx - fx,
          Ax = (0, ox.m)(hx, tx, 0, !0);
        return ax = Ax > 0 && Math.abs(dx - Gx) < 360 ? function(xx) {
          var Ex = xx.cx,
            Hx = xx.cy,
            Kx = xx.innerRadius,
            rx = xx.outerRadius,
            vx = xx.cornerRadius,
            Bx = xx.forceCornerRadius,
            fx = xx.cornerIsExternal,
            cx = xx.startAngle,
            Tx = xx.endAngle,
            px = (0, ox.H)(Tx - cx),
            hx = Px({
              cx: Ex,
              cy: Hx,
              radius: rx,
              angle: cx,
              sign: px,
              cornerRadius: vx,
              cornerIsExternal: fx
            }),
            jx = hx.circleTangency,
            Yx = hx.lineTangency,
            Sx = hx.Qp,
            dx = Px({
              cx: Ex,
              cy: Hx,
              radius: rx,
              angle: Tx,
              sign: -px,
              cornerRadius: vx,
              cornerIsExternal: fx
            }),
            Gx = dx.circleTangency,
            ux = dx.lineTangency,
            ax = dx.Qp,
            Rx = fx ? Math.abs(cx - Tx) : Math.abs(cx - Tx) - Sx - ax;
          if (Rx < 0) return Bx ? "M ".concat(Yx.x, ",").concat(Yx.y, "\n        a").concat(vx, ",").concat(vx, ",0,0,1,").concat(2 * vx, ",0\n        a").concat(vx, ",").concat(vx, ",0,0,1,").concat(2 * -vx, ",0\n      ") : Zx({
            cx: Ex,
            cy: Hx,
            innerRadius: Kx,
            outerRadius: rx,
            startAngle: cx,
            endAngle: Tx
          });
          var tx = "M ".concat(Yx.x, ",").concat(Yx.y, "\n    A").concat(vx, ",").concat(vx, ",0,0,").concat(+(px < 0), ",").concat(jx.x, ",").concat(jx.y, "\n    A").concat(rx, ",").concat(rx, ",0,").concat(+(Rx > 180), ",").concat(+(px < 0), ",").concat(Gx.x, ",").concat(Gx.y, "\n    A").concat(vx, ",").concat(vx, ",0,0,").concat(+(px < 0), ",").concat(ux.x, ",").concat(ux.y, "\n  ");
          if (Kx > 0) {
            var Ax = Px({
                cx: Ex,
                cy: Hx,
                radius: Kx,
                angle: cx,
                sign: px,
                isExternal: !0,
                cornerRadius: vx,
                cornerIsExternal: fx
              }),
              bx = Ax.circleTangency,
              Qx = Ax.lineTangency,
              nx = Ax.Qp,
              wx = Px({
                cx: Ex,
                cy: Hx,
                radius: Kx,
                angle: Tx,
                sign: -px,
                isExternal: !0,
                cornerRadius: vx,
                cornerIsExternal: fx
              }),
              Dx = wx.circleTangency,
              Fx = wx.lineTangency,
              Xx = wx.Qp,
              qx = fx ? Math.abs(cx - Tx) : Math.abs(cx - Tx) - nx - Xx;
            if (qx < 0 && 0 === vx) return "".concat(tx, "L").concat(Ex, ",").concat(Hx, "Z");
            tx += "L".concat(Fx.x, ",").concat(Fx.y, "\n      A").concat(vx, ",").concat(vx, ",0,0,").concat(+(px < 0), ",").concat(Dx.x, ",").concat(Dx.y, "\n      A").concat(Kx, ",").concat(Kx, ",0,").concat(+(qx > 180), ",").concat(+(px > 0), ",").concat(bx.x, ",").concat(bx.y, "\n      A").concat(vx, ",").concat(vx, ",0,0,").concat(+(px < 0), ",").concat(Qx.x, ",").concat(Qx.y, "Z")
          } else tx += "L".concat(Ex, ",").concat(Hx, "Z");
          return tx
        }({
          cx: Hx,
          cy: Bx,
          innerRadius: fx,
          outerRadius: Tx,
          cornerRadius: Math.min(Ax, tx / 2),
          forceCornerRadius: Yx,
          cornerIsExternal: Sx,
          startAngle: dx,
          endAngle: Gx
        }) : Zx({
          cx: Hx,
          cy: Bx,
          innerRadius: fx,
          outerRadius: Tx,
          startAngle: dx,
          endAngle: Gx
        }), Kx.createElement("path", cx({}, (0, vx.e)(Ex, !0), {
          className: Rx,
          d: ax,
          role: "img"
        }))
      }
  },
  8417: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Jx
    });
    var Kx = Hx(76),
      rx = Hx(8424),
      vx = Hx.n(rx);
    Math.abs, Math.atan2;
    const Bx = Math.cos,
      ox = (Math.max, Math.min, Math.sin),
      fx = Math.sqrt,
      cx = Math.PI,
      Tx = 2 * cx;
    const px = {
        draw(xx, Ex) {
          const Hx = fx(Ex / cx);
          xx.moveTo(Hx, 0), xx.arc(0, 0, Hx, 0, Tx)
        }
      },
      hx = {
        draw(xx, Ex) {
          const Hx = fx(Ex / 5) / 2;
          xx.moveTo(-3 * Hx, -Hx), xx.lineTo(-Hx, -Hx), xx.lineTo(-Hx, -3 * Hx), xx.lineTo(Hx, -3 * Hx), xx.lineTo(Hx, -Hx), xx.lineTo(3 * Hx, -Hx), xx.lineTo(3 * Hx, Hx), xx.lineTo(Hx, Hx), xx.lineTo(Hx, 3 * Hx), xx.lineTo(-Hx, 3 * Hx), xx.lineTo(-Hx, Hx), xx.lineTo(-3 * Hx, Hx), xx.closePath()
        }
      },
      Px = fx(1 / 3),
      Zx = 2 * Px,
      jx = {
        draw(xx, Ex) {
          const Hx = fx(Ex / Zx),
            Kx = Hx * Px;
          xx.moveTo(0, -Hx), xx.lineTo(Kx, 0), xx.lineTo(0, Hx), xx.lineTo(-Kx, 0), xx.closePath()
        }
      },
      Yx = {
        draw(xx, Ex) {
          const Hx = fx(Ex),
            Kx = -Hx / 2;
          xx.rect(Kx, Kx, Hx, Hx)
        }
      },
      Sx = ox(cx / 10) / ox(7 * cx / 10),
      dx = ox(Tx / 10) * Sx,
      Gx = -Bx(Tx / 10) * Sx,
      ux = {
        draw(xx, Ex) {
          const Hx = fx(.8908130915292852 * Ex),
            Kx = dx * Hx,
            rx = Gx * Hx;
          xx.moveTo(0, -Hx), xx.lineTo(Kx, rx);
          for (let vx = 1; vx < 5; ++vx) {
            const Ex = Tx * vx / 5,
              fx = Bx(Ex),
              cx = ox(Ex);
            xx.lineTo(cx * Hx, -fx * Hx), xx.lineTo(fx * Kx - cx * rx, cx * Kx + fx * rx)
          }
          xx.closePath()
        }
      },
      ax = fx(3),
      Rx = {
        draw(xx, Ex) {
          const Hx = -fx(Ex / (3 * ax));
          xx.moveTo(0, 2 * Hx), xx.lineTo(-ax * Hx, -Hx), xx.lineTo(ax * Hx, -Hx), xx.closePath()
        }
      },
      tx = -.5,
      Ax = fx(3) / 2,
      bx = 1 / fx(12),
      Qx = 3 * (bx / 2 + 1),
      nx = {
        draw(xx, Ex) {
          const Hx = fx(Ex / Qx),
            Kx = Hx / 2,
            rx = Hx * bx,
            vx = Kx,
            Bx = Hx * bx + Hx,
            ox = -vx,
            cx = Bx;
          xx.moveTo(Kx, rx), xx.lineTo(vx, Bx), xx.lineTo(ox, cx), xx.lineTo(tx * Kx - Ax * rx, Ax * Kx + tx * rx), xx.lineTo(tx * vx - Ax * Bx, Ax * vx + tx * Bx), xx.lineTo(tx * ox - Ax * cx, Ax * ox + tx * cx), xx.lineTo(tx * Kx + Ax * rx, tx * rx - Ax * Kx), xx.lineTo(tx * vx + Ax * Bx, tx * Bx - Ax * vx), xx.lineTo(tx * ox + Ax * cx, tx * cx - Ax * ox), xx.closePath()
        }
      };
    var wx = Hx(8461),
      Dx = Hx(8463);
    fx(3), fx(3);
    var Fx = Hx(7440),
      Xx = Hx(7791);

    function qx(xx) {
      return qx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, qx(xx)
    }
    var gx = ["type", "size", "sizeType"];

    function Vx() {
      return Vx = Object.assign ? Object.assign.bind() : function(xx) {
        for (var Ex = 1; Ex < arguments.length; Ex++) {
          var Hx = arguments[Ex];
          for (var Kx in Hx) Object.prototype.hasOwnProperty.call(Hx, Kx) && (xx[Kx] = Hx[Kx])
        }
        return xx
      }, Vx.apply(this, arguments)
    }

    function Ix(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function lx(xx) {
      for (var Ex = 1; Ex < arguments.length; Ex++) {
        var Hx = null != arguments[Ex] ? arguments[Ex] : {};
        Ex % 2 ? Ix(Object(Hx), !0).forEach((function(Ex) {
          yx(xx, Ex, Hx[Ex])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : Ix(Object(Hx)).forEach((function(Ex) {
          Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
        }))
      }
      return xx
    }

    function yx(xx, Ex, Hx) {
      return (Ex = function(xx) {
        var Ex = function(xx, Ex) {
          if ("object" != qx(xx) || !xx) return xx;
          var Hx = xx[Symbol.toPrimitive];
          if (void 0 !== Hx) {
            var Kx = Hx.call(xx, Ex || "default");
            if ("object" != qx(Kx)) return Kx;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Ex ? String : Number)(xx)
        }(xx, "string");
        return "symbol" == qx(Ex) ? Ex : Ex + ""
      }(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }

    function Ux(xx, Ex) {
      if (null == xx) return {};
      var Hx, Kx, rx = function(xx, Ex) {
        if (null == xx) return {};
        var Hx = {};
        for (var Kx in xx)
          if (Object.prototype.hasOwnProperty.call(xx, Kx)) {
            if (Ex.indexOf(Kx) >= 0) continue;
            Hx[Kx] = xx[Kx]
          } return Hx
      }(xx, Ex);
      if (Object.getOwnPropertySymbols) {
        var vx = Object.getOwnPropertySymbols(xx);
        for (Kx = 0; Kx < vx.length; Kx++) Hx = vx[Kx], Ex.indexOf(Hx) >= 0 || Object.prototype.propertyIsEnumerable.call(xx, Hx) && (rx[Hx] = xx[Hx])
      }
      return rx
    }
    var kx = {
        symbolCircle: px,
        symbolCross: hx,
        symbolDiamond: jx,
        symbolSquare: Yx,
        symbolStar: ux,
        symbolTriangle: Rx,
        symbolWye: nx
      },
      Mx = Math.PI / 180,
      Jx = function(xx) {
        var Ex = xx.type,
          Hx = void 0 === Ex ? "circle" : Ex,
          rx = xx.size,
          Bx = void 0 === rx ? 64 : rx,
          ox = xx.sizeType,
          fx = void 0 === ox ? "area" : ox,
          cx = lx(lx({}, Ux(xx, gx)), {}, {
            type: Hx,
            size: Bx,
            sizeType: fx
          }),
          Tx = cx.className,
          hx = cx.cx,
          Px = cx.cy,
          Zx = (0, Xx.e)(cx, !0);
        return hx === +hx && Px === +Px && Bx === +Bx ? Kx.createElement("path", Vx({}, Zx, {
          className: (0, Fx.e)("recharts-symbols", Tx),
          transform: "translate(".concat(hx, ", ").concat(Px, ")"),
          d: function() {
            var xx = function(xx) {
                var Ex = "symbol".concat(vx()(xx));
                return kx[Ex] || px
              }(Hx),
              Ex = function(xx, Ex) {
                let Hx = null,
                  Kx = (0, Dx.b)(rx);

                function rx() {
                  let rx;
                  if (Hx || (Hx = rx = Kx()), xx.apply(this, arguments).draw(Hx, +Ex.apply(this, arguments)), rx) return Hx = null, rx + "" || null
                }
                return xx = "function" === typeof xx ? xx : (0, wx.e)(xx || px), Ex = "function" === typeof Ex ? Ex : (0, wx.e)(void 0 === Ex ? 64 : +Ex), rx.type = function(Ex) {
                  return arguments.length ? (xx = "function" === typeof Ex ? Ex : (0, wx.e)(Ex), rx) : xx
                }, rx.size = function(xx) {
                  return arguments.length ? (Ex = "function" === typeof xx ? xx : (0, wx.e)(+xx), rx) : Ex
                }, rx.context = function(xx) {
                  return arguments.length ? (Hx = null == xx ? null : xx, rx) : Hx
                }, rx
              }().type(xx).size(function(xx, Ex, Hx) {
                if ("area" === Ex) return xx;
                switch (Hx) {
                  case "cross":
                    return 5 * xx * xx / 9;
                  case "diamond":
                    return .5 * xx * xx / Math.sqrt(3);
                  case "square":
                    return xx * xx;
                  case "star":
                    var Kx = 18 * Mx;
                    return 1.25 * xx * xx * (Math.tan(Kx) - Math.tan(2 * Kx) * Math.pow(Math.tan(Kx), 2));
                  case "triangle":
                    return Math.sqrt(3) * xx * xx / 4;
                  case "wye":
                    return (21 - 10 * Math.sqrt(3)) * xx * xx / 8;
                  default:
                    return Math.PI * xx * xx / 4
                }
              }(Bx, fx, Hx));
            return Ex()
          }()
        })) : null
      };
    Jx.registerSymbol = function(xx, Ex) {
      kx["symbol".concat(vx()(xx))] = Ex
    }
  },
  8646: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => yx,
      e: () => Lx,
      h: () => Ux,
      l: () => kx,
      p: () => Mx
    });
    var Kx = Hx(76),
      rx = Hx(7632),
      vx = Hx.n(rx),
      Bx = Hx(8652),
      ox = Hx.n(Bx),
      fx = Hx(8664),
      cx = Hx.n(fx),
      Tx = Hx(8555),
      px = Hx.n(Tx),
      hx = Hx(8476),
      Px = Hx(7440),
      Zx = Hx(8484),
      jx = Hx(7791);

    function Yx(xx) {
      return Yx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, Yx(xx)
    }

    function Sx() {
      return Sx = Object.assign ? Object.assign.bind() : function(xx) {
        for (var Ex = 1; Ex < arguments.length; Ex++) {
          var Hx = arguments[Ex];
          for (var Kx in Hx) Object.prototype.hasOwnProperty.call(Hx, Kx) && (xx[Kx] = Hx[Kx])
        }
        return xx
      }, Sx.apply(this, arguments)
    }

    function dx(xx, Ex) {
      return function(xx) {
        if (Array.isArray(xx)) return xx
      }(xx) || function(xx, Ex) {
        var Hx = null == xx ? null : "undefined" != typeof Symbol && xx[Symbol.iterator] || xx["@@iterator"];
        if (null != Hx) {
          var Kx, rx, vx, Bx, ox = [],
            fx = !0,
            cx = !1;
          try {
            if (vx = (Hx = Hx.call(xx)).next, 0 === Ex) {
              if (Object(Hx) !== Hx) return;
              fx = !1
            } else
              for (; !(fx = (Kx = vx.call(Hx)).done) && (ox.push(Kx.value), ox.length !== Ex); fx = !0);
          } catch (xx) {
            cx = !0, rx = xx
          } finally {
            try {
              if (!fx && null != Hx.return && (Bx = Hx.return(), Object(Bx) !== Bx)) return
            } finally {
              if (cx) throw rx
            }
          }
          return ox
        }
      }(xx, Ex) || function(xx, Ex) {
        if (!xx) return;
        if ("string" === typeof xx) return Gx(xx, Ex);
        var Hx = Object.prototype.toString.call(xx).slice(8, -1);
        "Object" === Hx && xx.constructor && (Hx = xx.constructor.name);
        if ("Map" === Hx || "Set" === Hx) return Array.from(xx);
        if ("Arguments" === Hx || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Hx)) return Gx(xx, Ex)
      }(xx, Ex) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Gx(xx, Ex) {
      (null == Ex || Ex > xx.length) && (Ex = xx.length);
      for (var Hx = 0, Kx = new Array(Ex); Hx < Ex; Hx++) Kx[Hx] = xx[Hx];
      return Kx
    }

    function ux(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function ax(xx) {
      for (var Ex = 1; Ex < arguments.length; Ex++) {
        var Hx = null != arguments[Ex] ? arguments[Ex] : {};
        Ex % 2 ? ux(Object(Hx), !0).forEach((function(Ex) {
          Rx(xx, Ex, Hx[Ex])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : ux(Object(Hx)).forEach((function(Ex) {
          Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
        }))
      }
      return xx
    }

    function Rx(xx, Ex, Hx) {
      return (Ex = function(xx) {
        var Ex = function(xx, Ex) {
          if ("object" != Yx(xx) || !xx) return xx;
          var Hx = xx[Symbol.toPrimitive];
          if (void 0 !== Hx) {
            var Kx = Hx.call(xx, Ex || "default");
            if ("object" != Yx(Kx)) return Kx;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Ex ? String : Number)(xx)
        }(xx, "string");
        return "symbol" == Yx(Ex) ? Ex : Ex + ""
      }(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }
    var tx = function(xx, Ex, Hx, Kx, rx) {
        var vx, Bx = Hx - Kx;
        return vx = "M ".concat(xx, ",").concat(Ex), vx += "L ".concat(xx + Hx, ",").concat(Ex), vx += "L ".concat(xx + Hx - Bx / 2, ",").concat(Ex + rx), vx += "L ".concat(xx + Hx - Bx / 2 - Kx, ",").concat(Ex + rx), vx += "L ".concat(xx, ",").concat(Ex, " Z")
      },
      Ax = {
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
      bx = function(xx) {
        var Ex = ax(ax({}, Ax), xx),
          Hx = (0, Kx.useRef)(),
          rx = dx((0, Kx.useState)(-1), 2),
          vx = rx[0],
          Bx = rx[1];
        (0, Kx.useEffect)((function() {
          if (Hx.current && Hx.current.getTotalLength) try {
            var xx = Hx.current.getTotalLength();
            xx && Bx(xx)
          } catch (Ex) {}
        }), []);
        var ox = Ex.x,
          fx = Ex.y,
          cx = Ex.upperWidth,
          Tx = Ex.lowerWidth,
          px = Ex.height,
          hx = Ex.className,
          Yx = Ex.animationEasing,
          Gx = Ex.animationDuration,
          ux = Ex.animationBegin,
          Rx = Ex.isUpdateAnimationActive;
        if (ox !== +ox || fx !== +fx || cx !== +cx || Tx !== +Tx || px !== +px || 0 === cx && 0 === Tx || 0 === px) return null;
        var bx = (0, Px.e)("recharts-trapezoid", hx);
        return Rx ? Kx.createElement(Zx.d, {
          canBegin: vx > 0,
          from: {
            upperWidth: 0,
            lowerWidth: 0,
            height: px,
            x: ox,
            y: fx
          },
          to: {
            upperWidth: cx,
            lowerWidth: Tx,
            height: px,
            x: ox,
            y: fx
          },
          duration: Gx,
          animationEasing: Yx,
          isActive: Rx
        }, (function(xx) {
          var rx = xx.upperWidth,
            Bx = xx.lowerWidth,
            ox = xx.height,
            fx = xx.x,
            cx = xx.y;
          return Kx.createElement(Zx.d, {
            canBegin: vx > 0,
            from: "0px ".concat(-1 === vx ? 1 : vx, "px"),
            to: "".concat(vx, "px 0px"),
            attributeName: "strokeDasharray",
            Up: ux,
            duration: Gx,
            easing: Yx
          }, Kx.createElement("path", Sx({}, (0, jx.e)(Ex, !0), {
            className: bx,
            d: tx(fx, cx, rx, Bx, ox),
            ref: Hx
          })))
        })) : Kx.createElement("g", null, Kx.createElement("path", Sx({}, (0, jx.e)(Ex, !0), {
          className: bx,
          d: tx(ox, fx, cx, Tx, px)
        })))
      },
      Qx = Hx(8669),
      nx = Hx(8334),
      wx = Hx(8417),
      Dx = ["option", "shapeType", "propTransformer", "activeClassName", "isActive"];

    function Fx(xx) {
      return Fx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, Fx(xx)
    }

    function Xx(xx, Ex) {
      if (null == xx) return {};
      var Hx, Kx, rx = function(xx, Ex) {
        if (null == xx) return {};
        var Hx = {};
        for (var Kx in xx)
          if (Object.prototype.hasOwnProperty.call(xx, Kx)) {
            if (Ex.indexOf(Kx) >= 0) continue;
            Hx[Kx] = xx[Kx]
          } return Hx
      }(xx, Ex);
      if (Object.getOwnPropertySymbols) {
        var vx = Object.getOwnPropertySymbols(xx);
        for (Kx = 0; Kx < vx.length; Kx++) Hx = vx[Kx], Ex.indexOf(Hx) >= 0 || Object.prototype.propertyIsEnumerable.call(xx, Hx) && (rx[Hx] = xx[Hx])
      }
      return rx
    }

    function qx(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function gx(xx) {
      for (var Ex = 1; Ex < arguments.length; Ex++) {
        var Hx = null != arguments[Ex] ? arguments[Ex] : {};
        Ex % 2 ? qx(Object(Hx), !0).forEach((function(Ex) {
          Vx(xx, Ex, Hx[Ex])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : qx(Object(Hx)).forEach((function(Ex) {
          Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
        }))
      }
      return xx
    }

    function Vx(xx, Ex, Hx) {
      return (Ex = function(xx) {
        var Ex = function(xx, Ex) {
          if ("object" != Fx(xx) || !xx) return xx;
          var Hx = xx[Symbol.toPrimitive];
          if (void 0 !== Hx) {
            var Kx = Hx.call(xx, Ex || "default");
            if ("object" != Fx(Kx)) return Kx;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Ex ? String : Number)(xx)
        }(xx, "string");
        return "symbol" == Fx(Ex) ? Ex : Ex + ""
      }(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }

    function Ix(xx, Ex) {
      return gx(gx({}, Ex), xx)
    }

    function lx(xx) {
      var Ex = xx.shapeType,
        Hx = xx.elementProps;
      switch (Ex) {
        case "rectangle":
          return Kx.createElement(hx.e, Hx);
        case "trapezoid":
          return Kx.createElement(bx, Hx);
        case "sector":
          return Kx.createElement(Qx.d, Hx);
        case "symbols":
          if (function(xx) {
              return "symbols" === xx
            }(Ex)) return Kx.createElement(wx.d, Hx);
          break;
        default:
          return null
      }
    }

    function yx(xx) {
      var Ex, Hx = xx.option,
        rx = xx.shapeType,
        Bx = xx.propTransformer,
        fx = void 0 === Bx ? Ix : Bx,
        Tx = xx.activeClassName,
        px = void 0 === Tx ? "recharts-active-shape" : Tx,
        hx = xx.isActive,
        Px = Xx(xx, Dx);
      if ((0, Kx.isValidElement)(Hx)) Ex = (0, Kx.cloneElement)(Hx, gx(gx({}, Px), function(xx) {
        return (0, Kx.isValidElement)(xx) ? xx.props : xx
      }(Hx)));
      else if (vx()(Hx)) Ex = Hx(Px);
      else if (ox()(Hx) && !cx()(Hx)) {
        var Zx = fx(Hx, Px);
        Ex = Kx.createElement(lx, {
          shapeType: rx,
          elementProps: Zx
        })
      } else {
        var jx = Px;
        Ex = Kx.createElement(lx, {
          shapeType: rx,
          elementProps: jx
        })
      }
      return hx ? Kx.createElement(nx.c, {
        className: px
      }, Ex) : Ex
    }

    function Ux(xx, Ex) {
      return null != Ex && "trapezoids" in xx.props
    }

    function kx(xx, Ex) {
      return null != Ex && "sectors" in xx.props
    }

    function Mx(xx, Ex) {
      return null != Ex && "points" in xx.props
    }

    function Jx(xx, Ex) {
      var Hx, Kx, rx = xx.x === (null === Ex || void 0 === Ex || null === (Hx = Ex.labelViewBox) || void 0 === Hx ? void 0 : Hx.x) || xx.x === Ex.x,
        vx = xx.y === (null === Ex || void 0 === Ex || null === (Kx = Ex.labelViewBox) || void 0 === Kx ? void 0 : Kx.y) || xx.y === Ex.y;
      return rx && vx
    }

    function ex(xx, Ex) {
      var Hx = xx.endAngle === Ex.endAngle,
        Kx = xx.startAngle === Ex.startAngle;
      return Hx && Kx
    }

    function mx(xx, Ex) {
      var Hx = xx.x === Ex.x,
        Kx = xx.y === Ex.y,
        rx = xx.z === Ex.z;
      return Hx && Kx && rx
    }

    function Lx(xx) {
      var Ex = xx.activeTooltipItem,
        Hx = xx.graphicalItem,
        Kx = xx.itemData,
        rx = function(xx, Ex) {
          var Hx;
          return Ux(xx, Ex) ? Hx = "trapezoids" : kx(xx, Ex) ? Hx = "sectors" : Mx(xx, Ex) && (Hx = "points"), Hx
        }(Hx, Ex),
        vx = function(xx, Ex) {
          var Hx, Kx;
          return Ux(xx, Ex) ? null === (Hx = Ex.tooltipPayload) || void 0 === Hx || null === (Hx = Hx[0]) || void 0 === Hx || null === (Hx = Hx.payload) || void 0 === Hx ? void 0 : Hx.payload : kx(xx, Ex) ? null === (Kx = Ex.tooltipPayload) || void 0 === Kx || null === (Kx = Kx[0]) || void 0 === Kx || null === (Kx = Kx.payload) || void 0 === Kx ? void 0 : Kx.payload : Mx(xx, Ex) ? Ex.payload : {}
        }(Hx, Ex),
        Bx = Kx.filter((function(xx, Kx) {
          var Bx = px()(vx, xx),
            ox = Hx.props[rx].filter((function(xx) {
              var Kx = function(xx, Ex) {
                var Hx;
                return Ux(xx, Ex) ? Hx = Jx : kx(xx, Ex) ? Hx = ex : Mx(xx, Ex) && (Hx = mx), Hx
              }(Hx, Ex);
              return Kx(xx, Ex)
            })),
            fx = Hx.props[rx].indexOf(ox[ox.length - 1]);
          return Bx && Kx === fx
        }));
      return Kx.indexOf(Bx[Bx.length - 1])
    }
  },
  8591: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => ax,
      f: () => Sx,
      j: () => Rx,
      n: () => Gx,
      r: () => dx
    });
    var Kx = Hx(8597),
      rx = Hx.n(Kx),
      vx = Hx(8612),
      Bx = Hx.n(vx),
      ox = Hx(8499),
      fx = Hx(7791),
      cx = Hx(7519),
      Tx = Hx(8623);

    function px(xx) {
      return px = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, px(xx)
    }

    function hx(xx, Ex) {
      for (var Hx = 0; Hx < Ex.length; Hx++) {
        var Kx = Ex[Hx];
        Kx.enumerable = Kx.enumerable || !1, Kx.configurable = !0, "value" in Kx && (Kx.writable = !0), Object.defineProperty(xx, Yx(Kx.key), Kx)
      }
    }

    function Px(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function Zx(xx) {
      for (var Ex = 1; Ex < arguments.length; Ex++) {
        var Hx = null != arguments[Ex] ? arguments[Ex] : {};
        Ex % 2 ? Px(Object(Hx), !0).forEach((function(Ex) {
          jx(xx, Ex, Hx[Ex])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : Px(Object(Hx)).forEach((function(Ex) {
          Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
        }))
      }
      return xx
    }

    function jx(xx, Ex, Hx) {
      return (Ex = Yx(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }

    function Yx(xx) {
      var Ex = function(xx, Ex) {
        if ("object" != px(xx) || !xx) return xx;
        var Hx = xx[Symbol.toPrimitive];
        if (void 0 !== Hx) {
          var Kx = Hx.call(xx, Ex || "default");
          if ("object" != px(Kx)) return Kx;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Ex ? String : Number)(xx)
      }(xx, "string");
      return "symbol" == px(Ex) ? Ex : Ex + ""
    }
    var Sx = function(xx, Ex, Hx, Kx, rx) {
        var vx = xx.width,
          Bx = xx.height,
          px = xx.layout,
          hx = xx.children,
          Px = Object.keys(Ex),
          Yx = {
            left: Hx.left,
            leftMirror: Hx.left,
            right: vx - Hx.right,
            rightMirror: vx - Hx.right,
            top: Hx.top,
            topMirror: Hx.top,
            bottom: Bx - Hx.bottom,
            bottomMirror: Bx - Hx.bottom
          },
          Sx = !!(0, fx.l)(hx, Tx.e);
        return Px.reduce((function(vx, Bx) {
          var fx, Tx, hx, Px, dx, Gx = Ex[Bx],
            ux = Gx.orientation,
            ax = Gx.domain,
            Rx = Gx.padding,
            tx = void 0 === Rx ? {} : Rx,
            Ax = Gx.mirror,
            bx = Gx.reversed,
            Qx = "".concat(ux).concat(Ax ? "Mirror" : "");
          if ("number" === Gx.type && ("gap" === Gx.padding || "no-gap" === Gx.padding)) {
            var nx = ax[1] - ax[0],
              wx = 1 / 0,
              Dx = Gx.categoricalDomain.sort(cx.d);
            if (Dx.forEach((function(xx, Ex) {
                Ex > 0 && (wx = Math.min((xx || 0) - (Dx[Ex - 1] || 0), wx))
              })), Number.isFinite(wx)) {
              var Fx = wx / nx,
                Xx = "vertical" === Gx.layout ? Hx.height : Hx.width;
              if ("gap" === Gx.padding && (fx = Fx * Xx / 2), "no-gap" === Gx.padding) {
                var qx = (0, cx.m)(xx.barCategoryGap, Fx * Xx),
                  gx = Fx * Xx / 2;
                fx = gx - qx - (gx - qx) / Xx * qx
              }
            }
          }
          Tx = "xAxis" === Kx ? [Hx.left + (tx.left || 0) + (fx || 0), Hx.left + Hx.width - (tx.right || 0) - (fx || 0)] : "yAxis" === Kx ? "horizontal" === px ? [Hx.top + Hx.height - (tx.bottom || 0), Hx.top + (tx.top || 0)] : [Hx.top + (tx.top || 0) + (fx || 0), Hx.top + Hx.height - (tx.bottom || 0) - (fx || 0)] : Gx.range, bx && (Tx = [Tx[1], Tx[0]]);
          var Vx = (0, ox.nb)(Gx, rx, Sx),
            Ix = Vx.scale,
            lx = Vx.realScaleType;
          Ix.domain(ax).range(Tx), (0, ox.f)(Ix);
          var yx = (0, ox.X)(Ix, Zx(Zx({}, Gx), {}, {
            realScaleType: lx
          }));
          "xAxis" === Kx ? (dx = "top" === ux && !Ax || "bottom" === ux && Ax, hx = Hx.left, Px = Yx[Qx] - dx * Gx.height) : "yAxis" === Kx && (dx = "left" === ux && !Ax || "right" === ux && Ax, hx = Yx[Qx] - dx * Gx.width, Px = Hx.top);
          var Ux = Zx(Zx(Zx({}, Gx), yx), {}, {
            realScaleType: lx,
            x: hx,
            y: Px,
            scale: Ix,
            width: "xAxis" === Kx ? Hx.width : Gx.width,
            height: "yAxis" === Kx ? Hx.height : Gx.height
          });
          return Ux.bandSize = (0, ox.o)(Ux, yx), Gx.hide || "xAxis" !== Kx ? Gx.hide || (Yx[Qx] += (dx ? -1 : 1) * Ux.width) : Yx[Qx] += (dx ? -1 : 1) * Ux.height, Zx(Zx({}, vx), {}, jx({}, Bx, Ux))
        }), {})
      },
      dx = function(xx, Ex) {
        var Hx = xx.x,
          Kx = xx.y,
          rx = Ex.x,
          vx = Ex.y;
        return {
          x: Math.min(Hx, rx),
          y: Math.min(Kx, vx),
          width: Math.abs(rx - Hx),
          height: Math.abs(vx - Kx)
        }
      },
      Gx = function(xx) {
        var Ex = xx.x1,
          Hx = xx.y1,
          Kx = xx.x2,
          rx = xx.y2;
        return dx({
          x: Ex,
          y: Hx
        }, {
          x: Kx,
          y: rx
        })
      },
      ux = function() {
        function xx(Ex) {
          ! function(xx, Ex) {
            if (!(xx instanceof Ex)) throw new TypeError("Cannot call a class as a function")
          }(this, xx), this.scale = Ex
        }
        return Ex = xx, Hx = [{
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
          value: function(xx) {
            var Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              Hx = Ex.bandAware,
              Kx = Ex.position;
            if (void 0 !== xx) {
              if (Kx) switch (Kx) {
                case "start":
                default:
                  return this.scale(xx);
                case "middle":
                  var rx = this.bandwidth ? this.bandwidth() / 2 : 0;
                  return this.scale(xx) + rx;
                case "end":
                  var vx = this.bandwidth ? this.bandwidth() : 0;
                  return this.scale(xx) + vx
              }
              if (Hx) {
                var Bx = this.bandwidth ? this.bandwidth() / 2 : 0;
                return this.scale(xx) + Bx
              }
              return this.scale(xx)
            }
          }
        }, {
          key: "isInRange",
          value: function(xx) {
            var Ex = this.range(),
              Hx = Ex[0],
              Kx = Ex[Ex.length - 1];
            return Hx <= Kx ? xx >= Hx && xx <= Kx : xx >= Kx && xx <= Hx
          }
        }], Kx = [{
          key: "create",
          value: function(Ex) {
            return new xx(Ex)
          }
        }], Hx && hx(Ex.prototype, Hx), Kx && hx(Ex, Kx), Object.defineProperty(Ex, "prototype", {
          writable: !1
        }), Ex;
        var Ex, Hx, Kx
      }();
    jx(ux, "EPS", 1e-4);
    var ax = function(xx) {
      var Ex = Object.keys(xx).reduce((function(Ex, Hx) {
        return Zx(Zx({}, Ex), {}, jx({}, Hx, ux.create(xx[Hx])))
      }), {});
      return Zx(Zx({}, Ex), {}, {
        apply: function(xx) {
          var Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Kx = Hx.bandAware,
            vx = Hx.position;
          return rx()(xx, (function(xx, Hx) {
            return Ex[Hx].apply(xx, {
              bandAware: Kx,
              position: vx
            })
          }))
        },
        isInRange: function(xx) {
          return Bx()(xx, (function(xx, Hx) {
            return Ex[Hx].isInRange(xx)
          }))
        }
      })
    };
    var Rx = function(xx) {
      var Ex = xx.width,
        Hx = xx.height,
        Kx = function(xx) {
          return (xx % 180 + 180) % 180
        }(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0),
        rx = Kx * Math.PI / 180,
        vx = Math.atan(Hx / Ex),
        Bx = rx > vx && rx < Math.PI - vx ? Hx / Math.sin(rx) : Ex / Math.cos(rx);
      return Math.abs(Bx)
    }
  },
  8499: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => XB,
      e: () => nB,
      f: () => eB,
      i: () => kB,
      k: () => mB,
      o: () => vo,
      s: () => FB,
      u: () => DB,
      w: () => sB,
      z: () => CB,
      A: () => NB,
      D: () => lB,
      E: () => QB,
      H: () => VB,
      J: () => Eo,
      L: () => wB,
      P: () => iB,
      R: () => xo,
      T: () => yB,
      X: () => zB,
      _: () => oo,
      bb: () => bB,
      fb: () => IB,
      hb: () => Bo,
      jb: () => gB,
      nb: () => MB,
      qb: () => ro,
      sb: () => LB
    });
    var Kx = {};
    Hx.r(Kx), Hx.d(Kx, {
      scaleBand: () => rx.d,
      scaleDiverging: () => fv,
      scaleDivergingLog: () => cv,
      scaleDivergingPow: () => pv,
      scaleDivergingSqrt: () => hv,
      scaleDivergingSymlog: () => Tv,
      scaleIdentity: () => iE,
      scaleImplicit: () => cH.f,
      scaleLinear: () => WE,
      scaleLog: () => rH,
      scaleOrdinal: () => cH.c,
      scalePoint: () => rx.f,
      scalePow: () => ZH,
      scaleQuantile: () => QH,
      scaleQuantize: () => nH,
      scaleRadial: () => SH,
      scaleSequential: () => Ev,
      scaleSequentialLog: () => Hv,
      scaleSequentialPow: () => rv,
      scaleSequentialQuantile: () => Bv,
      scaleSequentialSqrt: () => vv,
      scaleSequentialSymlog: () => Kv,
      scaleSqrt: () => jH,
      scaleSymlog: () => fH,
      scaleThreshold: () => wH,
      scaleTime: () => Nr,
      scaleUtc: () => Cr,
      tickFormat: () => LE
    });
    var rx = Hx(8506);
    const vx = Math.sqrt(50),
      Bx = Math.sqrt(10),
      ox = Math.sqrt(2);

    function fx(xx, Ex, Hx) {
      const Kx = (Ex - xx) / Math.max(0, Hx),
        rx = Math.floor(Math.log10(Kx)),
        cx = Kx / Math.pow(10, rx),
        Tx = cx >= vx ? 10 : cx >= Bx ? 5 : cx >= ox ? 2 : 1;
      let px, hx, Px;
      return rx < 0 ? (Px = Math.pow(10, -rx) / Tx, px = Math.round(xx * Px), hx = Math.round(Ex * Px), px / Px < xx && ++px, hx / Px > Ex && --hx, Px = -Px) : (Px = Math.pow(10, rx) * Tx, px = Math.round(xx / Px), hx = Math.round(Ex / Px), px * Px < xx && ++px, hx * Px > Ex && --hx), hx < px && .5 <= Hx && Hx < 2 ? fx(xx, Ex, 2 * Hx) : [px, hx, Px]
    }

    function cx(xx, Ex, Hx) {
      if (!((Hx = +Hx) > 0)) return [];
      if ((xx = +xx) === (Ex = +Ex)) return [xx];
      const Kx = Ex < xx,
        [rx, vx, Bx] = Kx ? fx(Ex, xx, Hx) : fx(xx, Ex, Hx);
      if (!(vx >= rx)) return [];
      const ox = vx - rx + 1,
        cx = new Array(ox);
      if (Kx)
        if (Bx < 0)
          for (let fx = 0; fx < ox; ++fx) cx[fx] = (vx - fx) / -Bx;
        else
          for (let fx = 0; fx < ox; ++fx) cx[fx] = (vx - fx) * Bx;
      else if (Bx < 0)
        for (let fx = 0; fx < ox; ++fx) cx[fx] = (rx + fx) / -Bx;
      else
        for (let fx = 0; fx < ox; ++fx) cx[fx] = (rx + fx) * Bx;
      return cx
    }

    function Tx(xx, Ex, Hx) {
      return fx(xx = +xx, Ex = +Ex, Hx = +Hx)[2]
    }

    function px(xx, Ex, Hx) {
      Hx = +Hx;
      const Kx = (Ex = +Ex) < (xx = +xx),
        rx = Kx ? Tx(Ex, xx, Hx) : Tx(xx, Ex, Hx);
      return (Kx ? -1 : 1) * (rx < 0 ? 1 / -rx : rx)
    }

    function hx(xx, Ex) {
      return null == xx || null == Ex ? NaN : xx < Ex ? -1 : xx > Ex ? 1 : xx >= Ex ? 0 : NaN
    }

    function Px(xx, Ex) {
      return null == xx || null == Ex ? NaN : Ex < xx ? -1 : Ex > xx ? 1 : Ex >= xx ? 0 : NaN
    }

    function Zx(xx) {
      let Ex, Hx, Kx;

      function rx(xx, Kx) {
        let rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          vx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xx.length;
        if (rx < vx) {
          if (0 !== Ex(Kx, Kx)) return vx;
          do {
            const Ex = rx + vx >>> 1;
            Hx(xx[Ex], Kx) < 0 ? rx = Ex + 1 : vx = Ex
          } while (rx < vx)
        }
        return rx
      }
      return 2 !== xx.length ? (Ex = hx, Hx = (Ex, Hx) => hx(xx(Ex), Hx), Kx = (Ex, Hx) => xx(Ex) - Hx) : (Ex = xx === hx || xx === Px ? xx : jx, Hx = xx, Kx = xx), {
        left: rx,
        center: function(xx, Ex) {
          let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
          const vx = rx(xx, Ex, Hx, (arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xx.length) - 1);
          return vx > Hx && Kx(xx[vx - 1], Ex) > -Kx(xx[vx], Ex) ? vx - 1 : vx
        },
        right: function(xx, Kx) {
          let rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
            vx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xx.length;
          if (rx < vx) {
            if (0 !== Ex(Kx, Kx)) return vx;
            do {
              const Ex = rx + vx >>> 1;
              Hx(xx[Ex], Kx) <= 0 ? rx = Ex + 1 : vx = Ex
            } while (rx < vx)
          }
          return rx
        }
      }
    }

    function jx() {
      return 0
    }

    function Yx(xx) {
      return null === xx ? NaN : +xx
    }
    const Sx = Zx(hx),
      dx = Sx.right,
      Gx = (Sx.left, Zx(Yx).center, dx);

    function ux(xx, Ex, Hx) {
      xx.prototype = Ex.prototype = Hx, Hx.constructor = xx
    }

    function ax(xx, Ex) {
      var Hx = Object.create(xx.prototype);
      for (var Kx in Ex) Hx[Kx] = Ex[Kx];
      return Hx
    }

    function Rx() {}
    var tx = .7,
      Ax = 1 / tx,
      bx = "\\s*([+-]?\\d+)\\s*",
      Qx = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",
      nx = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",
      wx = /^#([0-9a-f]{3,8})$/,
      Dx = new RegExp(`^rgb\\(${bx},${bx},${bx}\\)$`),
      Fx = new RegExp(`^rgb\\(${nx},${nx},${nx}\\)$`),
      Xx = new RegExp(`^rgba\\(${bx},${bx},${bx},${Qx}\\)$`),
      qx = new RegExp(`^rgba\\(${nx},${nx},${nx},${Qx}\\)$`),
      gx = new RegExp(`^hsl\\(${Qx},${nx},${nx}\\)$`),
      Vx = new RegExp(`^hsla\\(${Qx},${nx},${nx},${Qx}\\)$`),
      Ix = {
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

    function lx() {
      return this.rgb().formatHex()
    }

    function yx() {
      return this.rgb().formatRgb()
    }

    function Ux(xx) {
      var Ex, Hx;
      return xx = (xx + "").trim().toLowerCase(), (Ex = wx.exec(xx)) ? (Hx = Ex[1].length, Ex = parseInt(Ex[1], 16), 6 === Hx ? kx(Ex) : 3 === Hx ? new ex(Ex >> 8 & 15 | Ex >> 4 & 240, Ex >> 4 & 15 | 240 & Ex, (15 & Ex) << 4 | 15 & Ex, 1) : 8 === Hx ? Mx(Ex >> 24 & 255, Ex >> 16 & 255, Ex >> 8 & 255, (255 & Ex) / 255) : 4 === Hx ? Mx(Ex >> 12 & 15 | Ex >> 8 & 240, Ex >> 8 & 15 | Ex >> 4 & 240, Ex >> 4 & 15 | 240 & Ex, ((15 & Ex) << 4 | 15 & Ex) / 255) : null) : (Ex = Dx.exec(xx)) ? new ex(Ex[1], Ex[2], Ex[3], 1) : (Ex = Fx.exec(xx)) ? new ex(255 * Ex[1] / 100, 255 * Ex[2] / 100, 255 * Ex[3] / 100, 1) : (Ex = Xx.exec(xx)) ? Mx(Ex[1], Ex[2], Ex[3], Ex[4]) : (Ex = qx.exec(xx)) ? Mx(255 * Ex[1] / 100, 255 * Ex[2] / 100, 255 * Ex[3] / 100, Ex[4]) : (Ex = gx.exec(xx)) ? zx(Ex[1], Ex[2] / 100, Ex[3] / 100, 1) : (Ex = Vx.exec(xx)) ? zx(Ex[1], Ex[2] / 100, Ex[3] / 100, Ex[4]) : Ix.hasOwnProperty(xx) ? kx(Ix[xx]) : "transparent" === xx ? new ex(NaN, NaN, NaN, 0) : null
    }

    function kx(xx) {
      return new ex(xx >> 16 & 255, xx >> 8 & 255, 255 & xx, 1)
    }

    function Mx(xx, Ex, Hx, Kx) {
      return Kx <= 0 && (xx = Ex = Hx = NaN), new ex(xx, Ex, Hx, Kx)
    }

    function Jx(xx, Ex, Hx, Kx) {
      return 1 === arguments.length ? ((rx = xx) instanceof Rx || (rx = Ux(rx)), rx ? new ex((rx = rx.rgb()).r, rx.g, rx.b, rx.opacity) : new ex) : new ex(xx, Ex, Hx, null == Kx ? 1 : Kx);
      var rx
    }

    function ex(xx, Ex, Hx, Kx) {
      this.r = +xx, this.g = +Ex, this.b = +Hx, this.opacity = +Kx
    }

    function mx() {
      return `#${ix(this.r)}${ix(this.g)}${ix(this.b)}`
    }

    function Lx() {
      const xx = Ox(this.opacity);
      return `${1===xx?"rgb(":"rgba("}${Wx(this.r)}, ${Wx(this.g)}, ${Wx(this.b)}${1===xx?")":`, ${xx})`}`
    }

    function Ox(xx) {
      return isNaN(xx) ? 1 : Math.max(0, Math.min(1, xx))
    }

    function Wx(xx) {
      return Math.max(0, Math.min(255, Math.round(xx) || 0))
    }

    function ix(xx) {
      return ((xx = Wx(xx)) < 16 ? "0" : "") + xx.toString(16)
    }

    function zx(xx, Ex, Hx, Kx) {
      return Kx <= 0 ? xx = Ex = Hx = NaN : Hx <= 0 || Hx >= 1 ? xx = Ex = NaN : Ex <= 0 && (xx = NaN), new Cx(xx, Ex, Hx, Kx)
    }

    function Nx(xx) {
      if (xx instanceof Cx) return new Cx(xx.h, xx.s, xx.l, xx.opacity);
      if (xx instanceof Rx || (xx = Ux(xx)), !xx) return new Cx;
      if (xx instanceof Cx) return xx;
      var Ex = (xx = xx.rgb()).r / 255,
        Hx = xx.g / 255,
        Kx = xx.b / 255,
        rx = Math.min(Ex, Hx, Kx),
        vx = Math.max(Ex, Hx, Kx),
        Bx = NaN,
        ox = vx - rx,
        fx = (vx + rx) / 2;
      return ox ? (Bx = Ex === vx ? (Hx - Kx) / ox + 6 * (Hx < Kx) : Hx === vx ? (Kx - Ex) / ox + 2 : (Ex - Hx) / ox + 4, ox /= fx < .5 ? vx + rx : 2 - vx - rx, Bx *= 60) : ox = fx > 0 && fx < 1 ? 0 : Bx, new Cx(Bx, ox, fx, xx.opacity)
    }

    function Cx(xx, Ex, Hx, Kx) {
      this.h = +xx, this.s = +Ex, this.l = +Hx, this.opacity = +Kx
    }

    function sx(xx) {
      return (xx = (xx || 0) % 360) < 0 ? xx + 360 : xx
    }

    function xE(xx) {
      return Math.max(0, Math.min(1, xx || 0))
    }

    function EE(xx, Ex, Hx) {
      return 255 * (xx < 60 ? Ex + (Hx - Ex) * xx / 60 : xx < 180 ? Hx : xx < 240 ? Ex + (Hx - Ex) * (240 - xx) / 60 : Ex)
    }

    function HE(xx, Ex, Hx, Kx, rx) {
      var vx = xx * xx,
        Bx = vx * xx;
      return ((1 - 3 * xx + 3 * vx - Bx) * Ex + (4 - 6 * vx + 3 * Bx) * Hx + (1 + 3 * xx + 3 * vx - 3 * Bx) * Kx + Bx * rx) / 6
    }
    ux(Rx, Ux, {
      copy(xx) {
        return Object.assign(new this.constructor, this, xx)
      },
      displayable() {
        return this.rgb().displayable()
      },
      hex: lx,
      formatHex: lx,
      formatHex8: function() {
        return this.rgb().formatHex8()
      },
      formatHsl: function() {
        return Nx(this).formatHsl()
      },
      formatRgb: yx,
      toString: yx
    }), ux(ex, Jx, ax(Rx, {
      brighter(xx) {
        return xx = null == xx ? Ax : Math.pow(Ax, xx), new ex(this.r * xx, this.g * xx, this.b * xx, this.opacity)
      },
      darker(xx) {
        return xx = null == xx ? tx : Math.pow(tx, xx), new ex(this.r * xx, this.g * xx, this.b * xx, this.opacity)
      },
      rgb() {
        return this
      },
      clamp() {
        return new ex(Wx(this.r), Wx(this.g), Wx(this.b), Ox(this.opacity))
      },
      displayable() {
        return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1
      },
      hex: mx,
      formatHex: mx,
      formatHex8: function() {
        return `#${ix(this.r)}${ix(this.g)}${ix(this.b)}${ix(255*(isNaN(this.opacity)?1:this.opacity))}`
      },
      formatRgb: Lx,
      toString: Lx
    })), ux(Cx, (function(xx, Ex, Hx, Kx) {
      return 1 === arguments.length ? Nx(xx) : new Cx(xx, Ex, Hx, null == Kx ? 1 : Kx)
    }), ax(Rx, {
      brighter(xx) {
        return xx = null == xx ? Ax : Math.pow(Ax, xx), new Cx(this.h, this.s, this.l * xx, this.opacity)
      },
      darker(xx) {
        return xx = null == xx ? tx : Math.pow(tx, xx), new Cx(this.h, this.s, this.l * xx, this.opacity)
      },
      rgb() {
        var xx = this.h % 360 + 360 * (this.h < 0),
          Ex = isNaN(xx) || isNaN(this.s) ? 0 : this.s,
          Hx = this.l,
          Kx = Hx + (Hx < .5 ? Hx : 1 - Hx) * Ex,
          rx = 2 * Hx - Kx;
        return new ex(EE(xx >= 240 ? xx - 240 : xx + 120, rx, Kx), EE(xx, rx, Kx), EE(xx < 120 ? xx + 240 : xx - 120, rx, Kx), this.opacity)
      },
      clamp() {
        return new Cx(sx(this.h), xE(this.s), xE(this.l), Ox(this.opacity))
      },
      displayable() {
        return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1
      },
      formatHsl() {
        const xx = Ox(this.opacity);
        return `${1===xx?"hsl(":"hsla("}${sx(this.h)}, ${100*xE(this.s)}%, ${100*xE(this.l)}%${1===xx?")":`, ${xx})`}`
      }
    }));
    const KE = xx => () => xx;

    function rE(xx, Ex) {
      return function(Hx) {
        return xx + Hx * Ex
      }
    }

    function vE(xx) {
      return 1 === (xx = +xx) ? BE : function(Ex, Hx) {
        return Hx - Ex ? function(xx, Ex, Hx) {
          return xx = Math.pow(xx, Hx), Ex = Math.pow(Ex, Hx) - xx, Hx = 1 / Hx,
            function(Kx) {
              return Math.pow(xx + Kx * Ex, Hx)
            }
        }(Ex, Hx, xx) : KE(isNaN(Ex) ? Hx : Ex)
      }
    }

    function BE(xx, Ex) {
      var Hx = Ex - xx;
      return Hx ? rE(xx, Hx) : KE(isNaN(xx) ? Ex : xx)
    }
    const oE = function xx(Ex) {
      var Hx = vE(Ex);

      function Kx(xx, Ex) {
        var Kx = Hx((xx = Jx(xx)).r, (Ex = Jx(Ex)).r),
          rx = Hx(xx.g, Ex.g),
          vx = Hx(xx.b, Ex.b),
          Bx = BE(xx.opacity, Ex.opacity);
        return function(Ex) {
          return xx.r = Kx(Ex), xx.g = rx(Ex), xx.b = vx(Ex), xx.opacity = Bx(Ex), xx + ""
        }
      }
      return Kx.gamma = xx, Kx
    }(1);

    function fE(xx) {
      return function(Ex) {
        var Hx, Kx, rx = Ex.length,
          vx = new Array(rx),
          Bx = new Array(rx),
          ox = new Array(rx);
        for (Hx = 0; Hx < rx; ++Hx) Kx = Jx(Ex[Hx]), vx[Hx] = Kx.r || 0, Bx[Hx] = Kx.g || 0, ox[Hx] = Kx.b || 0;
        return vx = xx(vx), Bx = xx(Bx), ox = xx(ox), Kx.opacity = 1,
          function(xx) {
            return Kx.r = vx(xx), Kx.g = Bx(xx), Kx.b = ox(xx), Kx + ""
          }
      }
    }
    fE((function(xx) {
      var Ex = xx.length - 1;
      return function(Hx) {
        var Kx = Hx <= 0 ? Hx = 0 : Hx >= 1 ? (Hx = 1, Ex - 1) : Math.floor(Hx * Ex),
          rx = xx[Kx],
          vx = xx[Kx + 1],
          Bx = Kx > 0 ? xx[Kx - 1] : 2 * rx - vx,
          ox = Kx < Ex - 1 ? xx[Kx + 2] : 2 * vx - rx;
        return HE((Hx - Kx / Ex) * Ex, Bx, rx, vx, ox)
      }
    })), fE((function(xx) {
      var Ex = xx.length;
      return function(Hx) {
        var Kx = Math.floor(((Hx %= 1) < 0 ? ++Hx : Hx) * Ex),
          rx = xx[(Kx + Ex - 1) % Ex],
          vx = xx[Kx % Ex],
          Bx = xx[(Kx + 1) % Ex],
          ox = xx[(Kx + 2) % Ex];
        return HE((Hx - Kx / Ex) * Ex, rx, vx, Bx, ox)
      }
    }));

    function cE(xx, Ex) {
      var Hx, Kx = Ex ? Ex.length : 0,
        rx = xx ? Math.min(Kx, xx.length) : 0,
        vx = new Array(rx),
        Bx = new Array(Kx);
      for (Hx = 0; Hx < rx; ++Hx) vx[Hx] = SE(xx[Hx], Ex[Hx]);
      for (; Hx < Kx; ++Hx) Bx[Hx] = Ex[Hx];
      return function(xx) {
        for (Hx = 0; Hx < rx; ++Hx) Bx[Hx] = vx[Hx](xx);
        return Bx
      }
    }

    function TE(xx, Ex) {
      var Hx = new Date;
      return xx = +xx, Ex = +Ex,
        function(Kx) {
          return Hx.setTime(xx * (1 - Kx) + Ex * Kx), Hx
        }
    }

    function pE(xx, Ex) {
      return xx = +xx, Ex = +Ex,
        function(Hx) {
          return xx * (1 - Hx) + Ex * Hx
        }
    }

    function hE(xx, Ex) {
      var Hx, Kx = {},
        rx = {};
      for (Hx in null !== xx && "object" === typeof xx || (xx = {}), null !== Ex && "object" === typeof Ex || (Ex = {}), Ex) Hx in xx ? Kx[Hx] = SE(xx[Hx], Ex[Hx]) : rx[Hx] = Ex[Hx];
      return function(xx) {
        for (Hx in Kx) rx[Hx] = Kx[Hx](xx);
        return rx
      }
    }
    var PE = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
      ZE = new RegExp(PE.source, "g");

    function jE(xx, Ex) {
      var Hx, Kx, rx, vx = PE.lastIndex = ZE.lastIndex = 0,
        Bx = -1,
        ox = [],
        fx = [];
      for (xx += "", Ex += "";
        (Hx = PE.exec(xx)) && (Kx = ZE.exec(Ex));)(rx = Kx.index) > vx && (rx = Ex.slice(vx, rx), ox[Bx] ? ox[Bx] += rx : ox[++Bx] = rx), (Hx = Hx[0]) === (Kx = Kx[0]) ? ox[Bx] ? ox[Bx] += Kx : ox[++Bx] = Kx : (ox[++Bx] = null, fx.push({
        i: Bx,
        x: pE(Hx, Kx)
      })), vx = ZE.lastIndex;
      return vx < Ex.length && (rx = Ex.slice(vx), ox[Bx] ? ox[Bx] += rx : ox[++Bx] = rx), ox.length < 2 ? fx[0] ? function(xx) {
        return function(Ex) {
          return xx(Ex) + ""
        }
      }(fx[0].x) : function(xx) {
        return function() {
          return xx
        }
      }(Ex) : (Ex = fx.length, function(xx) {
        for (var Hx, Kx = 0; Kx < Ex; ++Kx) ox[(Hx = fx[Kx]).i] = Hx.x(xx);
        return ox.join("")
      })
    }

    function YE(xx, Ex) {
      Ex || (Ex = []);
      var Hx, Kx = xx ? Math.min(Ex.length, xx.length) : 0,
        rx = Ex.slice();
      return function(vx) {
        for (Hx = 0; Hx < Kx; ++Hx) rx[Hx] = xx[Hx] * (1 - vx) + Ex[Hx] * vx;
        return rx
      }
    }

    function SE(xx, Ex) {
      var Hx, Kx, rx = typeof Ex;
      return null == Ex || "boolean" === rx ? KE(Ex) : ("number" === rx ? pE : "string" === rx ? (Hx = Ux(Ex)) ? (Ex = Hx, oE) : jE : Ex instanceof Ux ? oE : Ex instanceof Date ? TE : (Kx = Ex, !ArrayBuffer.isView(Kx) || Kx instanceof DataView ? Array.isArray(Ex) ? cE : "function" !== typeof Ex.valueOf && "function" !== typeof Ex.toString || isNaN(Ex) ? hE : pE : YE))(xx, Ex)
    }

    function dE(xx, Ex) {
      return xx = +xx, Ex = +Ex,
        function(Hx) {
          return Math.round(xx * (1 - Hx) + Ex * Hx)
        }
    }

    function GE(xx) {
      return +xx
    }
    var uE = [0, 1];

    function aE(xx) {
      return xx
    }

    function RE(xx, Ex) {
      return (Ex -= xx = +xx) ? function(Hx) {
        return (Hx - xx) / Ex
      } : (Hx = isNaN(Ex) ? NaN : .5, function() {
        return Hx
      });
      var Hx
    }

    function tE(xx, Ex, Hx) {
      var Kx = xx[0],
        rx = xx[1],
        vx = Ex[0],
        Bx = Ex[1];
      return rx < Kx ? (Kx = RE(rx, Kx), vx = Hx(Bx, vx)) : (Kx = RE(Kx, rx), vx = Hx(vx, Bx)),
        function(xx) {
          return vx(Kx(xx))
        }
    }

    function AE(xx, Ex, Hx) {
      var Kx = Math.min(xx.length, Ex.length) - 1,
        rx = new Array(Kx),
        vx = new Array(Kx),
        Bx = -1;
      for (xx[Kx] < xx[0] && (xx = xx.slice().reverse(), Ex = Ex.slice().reverse()); ++Bx < Kx;) rx[Bx] = RE(xx[Bx], xx[Bx + 1]), vx[Bx] = Hx(Ex[Bx], Ex[Bx + 1]);
      return function(Ex) {
        var Hx = Gx(xx, Ex, 1, Kx) - 1;
        return vx[Hx](rx[Hx](Ex))
      }
    }

    function bE(xx, Ex) {
      return Ex.domain(xx.domain()).range(xx.range()).interpolate(xx.interpolate()).clamp(xx.clamp()).unknown(xx.unknown())
    }

    function QE() {
      var xx, Ex, Hx, Kx, rx, vx, Bx = uE,
        ox = uE,
        fx = SE,
        cx = aE;

      function Tx() {
        var xx = Math.min(Bx.length, ox.length);
        return cx !== aE && (cx = function(xx, Ex) {
          var Hx;
          return xx > Ex && (Hx = xx, xx = Ex, Ex = Hx),
            function(Hx) {
              return Math.max(xx, Math.min(Ex, Hx))
            }
        }(Bx[0], Bx[xx - 1])), Kx = xx > 2 ? AE : tE, rx = vx = null, px
      }

      function px(Ex) {
        return null == Ex || isNaN(Ex = +Ex) ? Hx : (rx || (rx = Kx(Bx.map(xx), ox, fx)))(xx(cx(Ex)))
      }
      return px.invert = function(Hx) {
          return cx(Ex((vx || (vx = Kx(ox, Bx.map(xx), pE)))(Hx)))
        }, px.domain = function(xx) {
          return arguments.length ? (Bx = Array.from(xx, GE), Tx()) : Bx.slice()
        }, px.range = function(xx) {
          return arguments.length ? (ox = Array.from(xx), Tx()) : ox.slice()
        }, px.rangeRound = function(xx) {
          return ox = Array.from(xx), fx = dE, Tx()
        }, px.clamp = function(xx) {
          return arguments.length ? (cx = !!xx || aE, Tx()) : cx !== aE
        }, px.interpolate = function(xx) {
          return arguments.length ? (fx = xx, Tx()) : fx
        }, px.unknown = function(xx) {
          return arguments.length ? (Hx = xx, px) : Hx
        },
        function(Hx, Kx) {
          return xx = Hx, Ex = Kx, Tx()
        }
    }

    function nE() {
      return QE()(aE, aE)
    }
    var wE, DE = Hx(8512),
      FE = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;

    function XE(xx) {
      if (!(Ex = FE.exec(xx))) throw new Error("invalid format: " + xx);
      var Ex;
      return new qE({
        fill: Ex[1],
        align: Ex[2],
        sign: Ex[3],
        symbol: Ex[4],
        zero: Ex[5],
        width: Ex[6],
        comma: Ex[7],
        precision: Ex[8] && Ex[8].slice(1),
        trim: Ex[9],
        type: Ex[10]
      })
    }

    function qE(xx) {
      this.fill = void 0 === xx.fill ? " " : xx.fill + "", this.align = void 0 === xx.align ? ">" : xx.align + "", this.sign = void 0 === xx.sign ? "-" : xx.sign + "", this.symbol = void 0 === xx.symbol ? "" : xx.symbol + "", this.zero = !!xx.zero, this.width = void 0 === xx.width ? void 0 : +xx.width, this.comma = !!xx.comma, this.precision = void 0 === xx.precision ? void 0 : +xx.precision, this.trim = !!xx.trim, this.type = void 0 === xx.type ? "" : xx.type + ""
    }

    function gE(xx, Ex) {
      if (!isFinite(xx) || 0 === xx) return null;
      var Hx = (xx = Ex ? xx.toExponential(Ex - 1) : xx.toExponential()).indexOf("e"),
        Kx = xx.slice(0, Hx);
      return [Kx.length > 1 ? Kx[0] + Kx.slice(2) : Kx, +xx.slice(Hx + 1)]
    }

    function VE(xx) {
      return (xx = gE(Math.abs(xx))) ? xx[1] : NaN
    }

    function IE(xx, Ex) {
      var Hx = gE(xx, Ex);
      if (!Hx) return xx + "";
      var Kx = Hx[0],
        rx = Hx[1];
      return rx < 0 ? "0." + new Array(-rx).join("0") + Kx : Kx.length > rx + 1 ? Kx.slice(0, rx + 1) + "." + Kx.slice(rx + 1) : Kx + new Array(rx - Kx.length + 2).join("0")
    }
    XE.prototype = qE.prototype, qE.prototype.toString = function() {
      return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (void 0 === this.width ? "" : Math.max(1, 0 | this.width)) + (this.comma ? "," : "") + (void 0 === this.precision ? "" : "." + Math.max(0, 0 | this.precision)) + (this.trim ? "~" : "") + this.type
    };
    const lE = {
      "%": (xx, Ex) => (100 * xx).toFixed(Ex),
      b: xx => Math.round(xx).toString(2),
      c: xx => xx + "",
      d: function(xx) {
        return Math.abs(xx = Math.round(xx)) >= 1e21 ? xx.toLocaleString("en").replace(/,/g, "") : xx.toString(10)
      },
      e: (xx, Ex) => xx.toExponential(Ex),
      f: (xx, Ex) => xx.toFixed(Ex),
      g: (xx, Ex) => xx.toPrecision(Ex),
      o: xx => Math.round(xx).toString(8),
      p: (xx, Ex) => IE(100 * xx, Ex),
      r: IE,
      s: function(xx, Ex) {
        var Hx = gE(xx, Ex);
        if (!Hx) return wE = void 0, xx.toPrecision(Ex);
        var Kx = Hx[0],
          rx = Hx[1],
          vx = rx - (wE = 3 * Math.max(-8, Math.min(8, Math.floor(rx / 3)))) + 1,
          Bx = Kx.length;
        return vx === Bx ? Kx : vx > Bx ? Kx + new Array(vx - Bx + 1).join("0") : vx > 0 ? Kx.slice(0, vx) + "." + Kx.slice(vx) : "0." + new Array(1 - vx).join("0") + gE(xx, Math.max(0, Ex + vx - 1))[0]
      },
      X: xx => Math.round(xx).toString(16).toUpperCase(),
      x: xx => Math.round(xx).toString(16)
    };

    function yE(xx) {
      return xx
    }
    var UE, kE, ME, JE = Array.prototype.map,
      eE = ["y", "z", "a", "f", "p", "n", "\xb5", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];

    function mE(xx) {
      var Ex, Hx, Kx = void 0 === xx.grouping || void 0 === xx.thousands ? yE : (Ex = JE.call(xx.grouping, Number), Hx = xx.thousands + "", function(xx, Kx) {
          for (var rx = xx.length, vx = [], Bx = 0, ox = Ex[0], fx = 0; rx > 0 && ox > 0 && (fx + ox + 1 > Kx && (ox = Math.max(1, Kx - fx)), vx.push(xx.substring(rx -= ox, rx + ox)), !((fx += ox + 1) > Kx));) ox = Ex[Bx = (Bx + 1) % Ex.length];
          return vx.reverse().join(Hx)
        }),
        rx = void 0 === xx.currency ? "" : xx.currency[0] + "",
        vx = void 0 === xx.currency ? "" : xx.currency[1] + "",
        Bx = void 0 === xx.decimal ? "." : xx.decimal + "",
        ox = void 0 === xx.numerals ? yE : function(xx) {
          return function(Ex) {
            return Ex.replace(/[0-9]/g, (function(Ex) {
              return xx[+Ex]
            }))
          }
        }(JE.call(xx.numerals, String)),
        fx = void 0 === xx.percent ? "%" : xx.percent + "",
        cx = void 0 === xx.minus ? "\u2212" : xx.minus + "",
        Tx = void 0 === xx.nan ? "NaN" : xx.nan + "";

      function px(xx, Ex) {
        var Hx = (xx = XE(xx)).fill,
          px = xx.align,
          hx = xx.sign,
          Px = xx.symbol,
          Zx = xx.zero,
          jx = xx.width,
          Yx = xx.comma,
          Sx = xx.precision,
          dx = xx.trim,
          Gx = xx.type;
        "n" === Gx ? (Yx = !0, Gx = "g") : lE[Gx] || (void 0 === Sx && (Sx = 12), dx = !0, Gx = "g"), (Zx || "0" === Hx && "=" === px) && (Zx = !0, Hx = "0", px = "=");
        var ux = (Ex && void 0 !== Ex.prefix ? Ex.prefix : "") + ("$" === Px ? rx : "#" === Px && /[boxX]/.test(Gx) ? "0" + Gx.toLowerCase() : ""),
          ax = ("$" === Px ? vx : /[%p]/.test(Gx) ? fx : "") + (Ex && void 0 !== Ex.suffix ? Ex.suffix : ""),
          Rx = lE[Gx],
          tx = /[defgprs%]/.test(Gx);

        function Ax(xx) {
          var Ex, rx, vx, fx = ux,
            Px = ax;
          if ("c" === Gx) Px = Rx(xx) + Px, xx = "";
          else {
            var Ax = (xx = +xx) < 0 || 1 / xx < 0;
            if (xx = isNaN(xx) ? Tx : Rx(Math.abs(xx), Sx), dx && (xx = function(xx) {
                xx: for (var Ex, Hx = xx.length, Kx = 1, rx = -1; Kx < Hx; ++Kx) switch (xx[Kx]) {
                  case ".":
                    rx = Ex = Kx;
                    break;
                  case "0":
                    0 === rx && (rx = Kx), Ex = Kx;
                    break;
                  default:
                    if (!+xx[Kx]) break xx;
                    rx > 0 && (rx = 0)
                }
                return rx > 0 ? xx.slice(0, rx) + xx.slice(Ex + 1) : xx
              }(xx)), Ax && 0 === +xx && "+" !== hx && (Ax = !1), fx = (Ax ? "(" === hx ? hx : cx : "-" === hx || "(" === hx ? "" : hx) + fx, Px = ("s" !== Gx || isNaN(xx) || void 0 === wE ? "" : eE[8 + wE / 3]) + Px + (Ax && "(" === hx ? ")" : ""), tx)
              for (Ex = -1, rx = xx.length; ++Ex < rx;)
                if (48 > (vx = xx.charCodeAt(Ex)) || vx > 57) {
                  Px = (46 === vx ? Bx + xx.slice(Ex + 1) : xx.slice(Ex)) + Px, xx = xx.slice(0, Ex);
                  break
                }
          }
          Yx && !Zx && (xx = Kx(xx, 1 / 0));
          var bx = fx.length + xx.length + Px.length,
            Qx = bx < jx ? new Array(jx - bx + 1).join(Hx) : "";
          switch (Yx && Zx && (xx = Kx(Qx + xx, Qx.length ? jx - Px.length : 1 / 0), Qx = ""), px) {
            case "<":
              xx = fx + xx + Px + Qx;
              break;
            case "=":
              xx = fx + Qx + xx + Px;
              break;
            case "^":
              xx = Qx.slice(0, bx = Qx.length >> 1) + fx + xx + Px + Qx.slice(bx);
              break;
            default:
              xx = Qx + fx + xx + Px
          }
          return ox(xx)
        }
        return Sx = void 0 === Sx ? 6 : /[gprs]/.test(Gx) ? Math.max(1, Math.min(21, Sx)) : Math.max(0, Math.min(20, Sx)), Ax.toString = function() {
          return xx + ""
        }, Ax
      }
      return {
        format: px,
        formatPrefix: function(xx, Ex) {
          var Hx = 3 * Math.max(-8, Math.min(8, Math.floor(VE(Ex) / 3))),
            Kx = Math.pow(10, -Hx),
            rx = px(((xx = XE(xx)).type = "f", xx), {
              suffix: eE[8 + Hx / 3]
            });
          return function(xx) {
            return rx(Kx * xx)
          }
        }
      }
    }

    function LE(xx, Ex, Hx, Kx) {
      var rx, vx = px(xx, Ex, Hx);
      switch ((Kx = XE(null == Kx ? ",f" : Kx)).type) {
        case "s":
          var Bx = Math.max(Math.abs(xx), Math.abs(Ex));
          return null != Kx.precision || isNaN(rx = function(xx, Ex) {
            return Math.max(0, 3 * Math.max(-8, Math.min(8, Math.floor(VE(Ex) / 3))) - VE(Math.abs(xx)))
          }(vx, Bx)) || (Kx.precision = rx), ME(Kx, Bx);
        case "":
        case "e":
        case "g":
        case "p":
        case "r":
          null != Kx.precision || isNaN(rx = function(xx, Ex) {
            return xx = Math.abs(xx), Ex = Math.abs(Ex) - xx, Math.max(0, VE(Ex) - VE(xx)) + 1
          }(vx, Math.max(Math.abs(xx), Math.abs(Ex)))) || (Kx.precision = rx - ("e" === Kx.type));
          break;
        case "f":
        case "%":
          null != Kx.precision || isNaN(rx = function(xx) {
            return Math.max(0, -VE(Math.abs(xx)))
          }(vx)) || (Kx.precision = rx - 2 * ("%" === Kx.type))
      }
      return kE(Kx)
    }

    function OE(xx) {
      var Ex = xx.domain;
      return xx.ticks = function(xx) {
        var Hx = Ex();
        return cx(Hx[0], Hx[Hx.length - 1], null == xx ? 10 : xx)
      }, xx.tickFormat = function(xx, Hx) {
        var Kx = Ex();
        return LE(Kx[0], Kx[Kx.length - 1], null == xx ? 10 : xx, Hx)
      }, xx.nice = function(Hx) {
        null == Hx && (Hx = 10);
        var Kx, rx, vx = Ex(),
          Bx = 0,
          ox = vx.length - 1,
          fx = vx[Bx],
          cx = vx[ox],
          px = 10;
        for (cx < fx && (rx = fx, fx = cx, cx = rx, rx = Bx, Bx = ox, ox = rx); px-- > 0;) {
          if ((rx = Tx(fx, cx, Hx)) === Kx) return vx[Bx] = fx, vx[ox] = cx, Ex(vx);
          if (rx > 0) fx = Math.floor(fx / rx) * rx, cx = Math.ceil(cx / rx) * rx;
          else {
            if (!(rx < 0)) break;
            fx = Math.ceil(fx * rx) / rx, cx = Math.floor(cx * rx) / rx
          }
          Kx = rx
        }
        return xx
      }, xx
    }

    function WE() {
      var xx = nE();
      return xx.copy = function() {
        return bE(xx, WE())
      }, DE.d.apply(xx, arguments), OE(xx)
    }

    function iE(xx) {
      var Ex;

      function Hx(xx) {
        return null == xx || isNaN(xx = +xx) ? Ex : xx
      }
      return Hx.invert = Hx, Hx.domain = Hx.range = function(Ex) {
        return arguments.length ? (xx = Array.from(Ex, GE), Hx) : xx.slice()
      }, Hx.unknown = function(xx) {
        return arguments.length ? (Ex = xx, Hx) : Ex
      }, Hx.copy = function() {
        return iE(xx).unknown(Ex)
      }, xx = arguments.length ? Array.from(xx, GE) : [0, 1], OE(Hx)
    }

    function zE(xx, Ex) {
      var Hx, Kx = 0,
        rx = (xx = xx.slice()).length - 1,
        vx = xx[Kx],
        Bx = xx[rx];
      return Bx < vx && (Hx = Kx, Kx = rx, rx = Hx, Hx = vx, vx = Bx, Bx = Hx), xx[Kx] = Ex.floor(vx), xx[rx] = Ex.ceil(Bx), xx
    }

    function NE(xx) {
      return Math.log(xx)
    }

    function CE(xx) {
      return Math.exp(xx)
    }

    function sE(xx) {
      return -Math.log(-xx)
    }

    function xH(xx) {
      return -Math.exp(-xx)
    }

    function EH(xx) {
      return isFinite(xx) ? +("1e" + xx) : xx < 0 ? 0 : xx
    }

    function HH(xx) {
      return (Ex, Hx) => -xx(-Ex, Hx)
    }

    function KH(xx) {
      const Ex = xx(NE, CE),
        Hx = Ex.domain;
      let Kx, rx, vx = 10;

      function Bx() {
        return Kx = function(xx) {
          return xx === Math.E ? Math.log : 10 === xx && Math.log10 || 2 === xx && Math.log2 || (xx = Math.log(xx), Ex => Math.log(Ex) / xx)
        }(vx), rx = function(xx) {
          return 10 === xx ? EH : xx === Math.E ? Math.exp : Ex => Math.pow(xx, Ex)
        }(vx), Hx()[0] < 0 ? (Kx = HH(Kx), rx = HH(rx), xx(sE, xH)) : xx(NE, CE), Ex
      }
      return Ex.base = function(xx) {
        return arguments.length ? (vx = +xx, Bx()) : vx
      }, Ex.domain = function(xx) {
        return arguments.length ? (Hx(xx), Bx()) : Hx()
      }, Ex.ticks = xx => {
        const Ex = Hx();
        let Bx = Ex[0],
          ox = Ex[Ex.length - 1];
        const fx = ox < Bx;
        fx && ([Bx, ox] = [ox, Bx]);
        let Tx, px, hx = Kx(Bx),
          Px = Kx(ox);
        const Zx = null == xx ? 10 : +xx;
        let jx = [];
        if (!(vx % 1) && Px - hx < Zx) {
          if (hx = Math.floor(hx), Px = Math.ceil(Px), Bx > 0) {
            for (; hx <= Px; ++hx)
              for (Tx = 1; Tx < vx; ++Tx)
                if (px = hx < 0 ? Tx / rx(-hx) : Tx * rx(hx), !(px < Bx)) {
                  if (px > ox) break;
                  jx.push(px)
                }
          } else
            for (; hx <= Px; ++hx)
              for (Tx = vx - 1; Tx >= 1; --Tx)
                if (px = hx > 0 ? Tx / rx(-hx) : Tx * rx(hx), !(px < Bx)) {
                  if (px > ox) break;
                  jx.push(px)
                } 2 * jx.length < Zx && (jx = cx(Bx, ox, Zx))
        } else jx = cx(hx, Px, Math.min(Px - hx, Zx)).map(rx);
        return fx ? jx.reverse() : jx
      }, Ex.tickFormat = (xx, Hx) => {
        if (null == xx && (xx = 10), null == Hx && (Hx = 10 === vx ? "s" : ","), "function" !== typeof Hx && (vx % 1 || null != (Hx = XE(Hx)).precision || (Hx.trim = !0), Hx = kE(Hx)), xx === 1 / 0) return Hx;
        const Bx = Math.max(1, vx * xx / Ex.ticks().length);
        return xx => {
          let Ex = xx / rx(Math.round(Kx(xx)));
          return Ex * vx < vx - .5 && (Ex *= vx), Ex <= Bx ? Hx(xx) : ""
        }
      }, Ex.nice = () => Hx(zE(Hx(), {
        floor: xx => rx(Math.floor(Kx(xx))),
        ceil: xx => rx(Math.ceil(Kx(xx)))
      })), Ex
    }

    function rH() {
      const xx = KH(QE()).domain([1, 10]);
      return xx.copy = () => bE(xx, rH()).base(xx.base()), DE.d.apply(xx, arguments), xx
    }

    function vH(xx) {
      return function(Ex) {
        return Math.sign(Ex) * Math.log1p(Math.abs(Ex / xx))
      }
    }

    function BH(xx) {
      return function(Ex) {
        return Math.sign(Ex) * Math.expm1(Math.abs(Ex)) * xx
      }
    }

    function oH(xx) {
      var Ex = 1,
        Hx = xx(vH(Ex), BH(Ex));
      return Hx.constant = function(Hx) {
        return arguments.length ? xx(vH(Ex = +Hx), BH(Ex)) : Ex
      }, OE(Hx)
    }

    function fH() {
      var xx = oH(QE());
      return xx.copy = function() {
        return bE(xx, fH()).constant(xx.constant())
      }, DE.d.apply(xx, arguments)
    }
    UE = mE({
      thousands: ",",
      grouping: [3],
      currency: ["$", ""]
    }), kE = UE.format, ME = UE.formatPrefix;
    var cH = Hx(8516);

    function TH(xx) {
      return function(Ex) {
        return Ex < 0 ? -Math.pow(-Ex, xx) : Math.pow(Ex, xx)
      }
    }

    function pH(xx) {
      return xx < 0 ? -Math.sqrt(-xx) : Math.sqrt(xx)
    }

    function hH(xx) {
      return xx < 0 ? -xx * xx : xx * xx
    }

    function PH(xx) {
      var Ex = xx(aE, aE),
        Hx = 1;
      return Ex.exponent = function(Ex) {
        return arguments.length ? 1 === (Hx = +Ex) ? xx(aE, aE) : .5 === Hx ? xx(pH, hH) : xx(TH(Hx), TH(1 / Hx)) : Hx
      }, OE(Ex)
    }

    function ZH() {
      var xx = PH(QE());
      return xx.copy = function() {
        return bE(xx, ZH()).exponent(xx.exponent())
      }, DE.d.apply(xx, arguments), xx
    }

    function jH() {
      return ZH.apply(null, arguments).exponent(.5)
    }

    function YH(xx) {
      return Math.sign(xx) * xx * xx
    }

    function SH() {
      var xx, Ex = nE(),
        Hx = [0, 1],
        Kx = !1;

      function rx(Hx) {
        var rx = function(xx) {
          return Math.sign(xx) * Math.sqrt(Math.abs(xx))
        }(Ex(Hx));
        return isNaN(rx) ? xx : Kx ? Math.round(rx) : rx
      }
      return rx.invert = function(xx) {
        return Ex.invert(YH(xx))
      }, rx.domain = function(xx) {
        return arguments.length ? (Ex.domain(xx), rx) : Ex.domain()
      }, rx.range = function(xx) {
        return arguments.length ? (Ex.range((Hx = Array.from(xx, GE)).map(YH)), rx) : Hx.slice()
      }, rx.rangeRound = function(xx) {
        return rx.range(xx).round(!0)
      }, rx.round = function(xx) {
        return arguments.length ? (Kx = !!xx, rx) : Kx
      }, rx.clamp = function(xx) {
        return arguments.length ? (Ex.clamp(xx), rx) : Ex.clamp()
      }, rx.unknown = function(Ex) {
        return arguments.length ? (xx = Ex, rx) : xx
      }, rx.copy = function() {
        return SH(Ex.domain(), Hx).round(Kx).clamp(Ex.clamp()).unknown(xx)
      }, DE.d.apply(rx, arguments), OE(rx)
    }

    function dH(xx, Ex) {
      let Hx;
      if (void 0 === Ex)
        for (const Kx of xx) null != Kx && (Hx < Kx || void 0 === Hx && Kx >= Kx) && (Hx = Kx);
      else {
        let Kx = -1;
        for (let rx of xx) null != (rx = Ex(rx, ++Kx, xx)) && (Hx < rx || void 0 === Hx && rx >= rx) && (Hx = rx)
      }
      return Hx
    }

    function GH(xx, Ex) {
      let Hx;
      if (void 0 === Ex)
        for (const Kx of xx) null != Kx && (Hx > Kx || void 0 === Hx && Kx >= Kx) && (Hx = Kx);
      else {
        let Kx = -1;
        for (let rx of xx) null != (rx = Ex(rx, ++Kx, xx)) && (Hx > rx || void 0 === Hx && rx >= rx) && (Hx = rx)
      }
      return Hx
    }

    function uH() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hx;
      if (xx === hx) return aH;
      if ("function" !== typeof xx) throw new TypeError("compare is not a function");
      return (Ex, Hx) => {
        const Kx = xx(Ex, Hx);
        return Kx || 0 === Kx ? Kx : (0 === xx(Hx, Hx)) - (0 === xx(Ex, Ex))
      }
    }

    function aH(xx, Ex) {
      return (null == xx || !(xx >= xx)) - (null == Ex || !(Ex >= Ex)) || (xx < Ex ? -1 : xx > Ex ? 1 : 0)
    }

    function RH(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1 / 0,
        rx = arguments.length > 4 ? arguments[4] : void 0;
      if (Ex = Math.floor(Ex), Hx = Math.floor(Math.max(0, Hx)), Kx = Math.floor(Math.min(xx.length - 1, Kx)), !(Hx <= Ex && Ex <= Kx)) return xx;
      for (rx = void 0 === rx ? aH : uH(rx); Kx > Hx;) {
        if (Kx - Hx > 600) {
          const vx = Kx - Hx + 1,
            Bx = Ex - Hx + 1,
            ox = Math.log(vx),
            fx = .5 * Math.exp(2 * ox / 3),
            cx = .5 * Math.sqrt(ox * fx * (vx - fx) / vx) * (Bx - vx / 2 < 0 ? -1 : 1);
          RH(xx, Ex, Math.max(Hx, Math.floor(Ex - Bx * fx / vx + cx)), Math.min(Kx, Math.floor(Ex + (vx - Bx) * fx / vx + cx)), rx)
        }
        const vx = xx[Ex];
        let Bx = Hx,
          ox = Kx;
        for (tH(xx, Hx, Ex), rx(xx[Kx], vx) > 0 && tH(xx, Hx, Kx); Bx < ox;) {
          for (tH(xx, Bx, ox), ++Bx, --ox; rx(xx[Bx], vx) < 0;) ++Bx;
          for (; rx(xx[ox], vx) > 0;) --ox
        }
        0 === rx(xx[Hx], vx) ? tH(xx, Hx, ox) : (++ox, tH(xx, ox, Kx)), ox <= Ex && (Hx = ox + 1), Ex <= ox && (Kx = ox - 1)
      }
      return xx
    }

    function tH(xx, Ex, Hx) {
      const Kx = xx[Ex];
      xx[Ex] = xx[Hx], xx[Hx] = Kx
    }

    function AH(xx, Ex, Hx) {
      if (xx = Float64Array.from(function*(xx, Ex) {
          if (void 0 === Ex)
            for (let Hx of xx) null != Hx && (Hx = +Hx) >= Hx && (yield Hx);
          else {
            let Hx = -1;
            for (let Kx of xx) null != (Kx = Ex(Kx, ++Hx, xx)) && (Kx = +Kx) >= Kx && (yield Kx)
          }
        }(xx, Hx)), (Kx = xx.length) && !isNaN(Ex = +Ex)) {
        if (Ex <= 0 || Kx < 2) return GH(xx);
        if (Ex >= 1) return dH(xx);
        var Kx, rx = (Kx - 1) * Ex,
          vx = Math.floor(rx),
          Bx = dH(RH(xx, vx).subarray(0, vx + 1));
        return Bx + (GH(xx.subarray(vx + 1)) - Bx) * (rx - vx)
      }
    }

    function bH(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Yx;
      if ((Kx = xx.length) && !isNaN(Ex = +Ex)) {
        if (Ex <= 0 || Kx < 2) return +Hx(xx[0], 0, xx);
        if (Ex >= 1) return +Hx(xx[Kx - 1], Kx - 1, xx);
        var Kx, rx = (Kx - 1) * Ex,
          vx = Math.floor(rx),
          Bx = +Hx(xx[vx], vx, xx);
        return Bx + (+Hx(xx[vx + 1], vx + 1, xx) - Bx) * (rx - vx)
      }
    }

    function QH() {
      var xx, Ex = [],
        Hx = [],
        Kx = [];

      function rx() {
        var xx = 0,
          rx = Math.max(1, Hx.length);
        for (Kx = new Array(rx - 1); ++xx < rx;) Kx[xx - 1] = bH(Ex, xx / rx);
        return vx
      }

      function vx(Ex) {
        return null == Ex || isNaN(Ex = +Ex) ? xx : Hx[Gx(Kx, Ex)]
      }
      return vx.invertExtent = function(xx) {
        var rx = Hx.indexOf(xx);
        return rx < 0 ? [NaN, NaN] : [rx > 0 ? Kx[rx - 1] : Ex[0], rx < Kx.length ? Kx[rx] : Ex[Ex.length - 1]]
      }, vx.domain = function(xx) {
        if (!arguments.length) return Ex.slice();
        Ex = [];
        for (let Hx of xx) null == Hx || isNaN(Hx = +Hx) || Ex.push(Hx);
        return Ex.sort(hx), rx()
      }, vx.range = function(xx) {
        return arguments.length ? (Hx = Array.from(xx), rx()) : Hx.slice()
      }, vx.unknown = function(Ex) {
        return arguments.length ? (xx = Ex, vx) : xx
      }, vx.quantiles = function() {
        return Kx.slice()
      }, vx.copy = function() {
        return QH().domain(Ex).range(Hx).unknown(xx)
      }, DE.d.apply(vx, arguments)
    }

    function nH() {
      var xx, Ex = 0,
        Hx = 1,
        Kx = 1,
        rx = [.5],
        vx = [0, 1];

      function Bx(Ex) {
        return null != Ex && Ex <= Ex ? vx[Gx(rx, Ex, 0, Kx)] : xx
      }

      function ox() {
        var xx = -1;
        for (rx = new Array(Kx); ++xx < Kx;) rx[xx] = ((xx + 1) * Hx - (xx - Kx) * Ex) / (Kx + 1);
        return Bx
      }
      return Bx.domain = function(xx) {
        return arguments.length ? ([Ex, Hx] = xx, Ex = +Ex, Hx = +Hx, ox()) : [Ex, Hx]
      }, Bx.range = function(xx) {
        return arguments.length ? (Kx = (vx = Array.from(xx)).length - 1, ox()) : vx.slice()
      }, Bx.invertExtent = function(xx) {
        var Bx = vx.indexOf(xx);
        return Bx < 0 ? [NaN, NaN] : Bx < 1 ? [Ex, rx[0]] : Bx >= Kx ? [rx[Kx - 1], Hx] : [rx[Bx - 1], rx[Bx]]
      }, Bx.unknown = function(Ex) {
        return arguments.length ? (xx = Ex, Bx) : Bx
      }, Bx.thresholds = function() {
        return rx.slice()
      }, Bx.copy = function() {
        return nH().domain([Ex, Hx]).range(vx).unknown(xx)
      }, DE.d.apply(OE(Bx), arguments)
    }

    function wH() {
      var xx, Ex = [.5],
        Hx = [0, 1],
        Kx = 1;

      function rx(rx) {
        return null != rx && rx <= rx ? Hx[Gx(Ex, rx, 0, Kx)] : xx
      }
      return rx.domain = function(xx) {
        return arguments.length ? (Ex = Array.from(xx), Kx = Math.min(Ex.length, Hx.length - 1), rx) : Ex.slice()
      }, rx.range = function(xx) {
        return arguments.length ? (Hx = Array.from(xx), Kx = Math.min(Ex.length, Hx.length - 1), rx) : Hx.slice()
      }, rx.invertExtent = function(xx) {
        var Kx = Hx.indexOf(xx);
        return [Ex[Kx - 1], Ex[Kx]]
      }, rx.unknown = function(Ex) {
        return arguments.length ? (xx = Ex, rx) : xx
      }, rx.copy = function() {
        return wH().domain(Ex).range(Hx).unknown(xx)
      }, DE.d.apply(rx, arguments)
    }
    const DH = 1e3,
      FH = 6e4,
      XH = 36e5,
      qH = 864e5,
      gH = 6048e5,
      VH = 2592e6,
      IH = 31536e6,
      lH = new Date,
      yH = new Date;

    function UH(xx, Ex, Hx, Kx) {
      function rx(Ex) {
        return xx(Ex = 0 === arguments.length ? new Date : new Date(+Ex)), Ex
      }
      return rx.floor = Ex => (xx(Ex = new Date(+Ex)), Ex), rx.ceil = Hx => (xx(Hx = new Date(Hx - 1)), Ex(Hx, 1), xx(Hx), Hx), rx.round = xx => {
        const Ex = rx(xx),
          Hx = rx.ceil(xx);
        return xx - Ex < Hx - xx ? Ex : Hx
      }, rx.offset = (xx, Hx) => (Ex(xx = new Date(+xx), null == Hx ? 1 : Math.floor(Hx)), xx), rx.range = (Hx, Kx, vx) => {
        const Bx = [];
        if (Hx = rx.ceil(Hx), vx = null == vx ? 1 : Math.floor(vx), !(Hx < Kx) || !(vx > 0)) return Bx;
        let ox;
        do {
          Bx.push(ox = new Date(+Hx)), Ex(Hx, vx), xx(Hx)
        } while (ox < Hx && Hx < Kx);
        return Bx
      }, rx.filter = Hx => UH((Ex => {
        if (Ex >= Ex)
          for (; xx(Ex), !Hx(Ex);) Ex.setTime(Ex - 1)
      }), ((xx, Kx) => {
        if (xx >= xx)
          if (Kx < 0)
            for (; ++Kx <= 0;)
              for (; Ex(xx, -1), !Hx(xx););
          else
            for (; --Kx >= 0;)
              for (; Ex(xx, 1), !Hx(xx););
      })), Hx && (rx.count = (Ex, Kx) => (lH.setTime(+Ex), yH.setTime(+Kx), xx(lH), xx(yH), Math.floor(Hx(lH, yH))), rx.every = xx => (xx = Math.floor(xx), isFinite(xx) && xx > 0 ? xx > 1 ? rx.filter(Kx ? Ex => Kx(Ex) % xx === 0 : Ex => rx.count(0, Ex) % xx === 0) : rx : null)), rx
    }
    const kH = UH((() => {}), ((xx, Ex) => {
      xx.setTime(+xx + Ex)
    }), ((xx, Ex) => Ex - xx));
    kH.every = xx => (xx = Math.floor(xx), isFinite(xx) && xx > 0 ? xx > 1 ? UH((Ex => {
      Ex.setTime(Math.floor(Ex / xx) * xx)
    }), ((Ex, Hx) => {
      Ex.setTime(+Ex + Hx * xx)
    }), ((Ex, Hx) => (Hx - Ex) / xx)) : kH : null);
    kH.range;
    const MH = UH((xx => {
        xx.setTime(xx - xx.getMilliseconds())
      }), ((xx, Ex) => {
        xx.setTime(+xx + Ex * DH)
      }), ((xx, Ex) => (Ex - xx) / DH), (xx => xx.getUTCSeconds())),
      JH = (MH.range, UH((xx => {
        xx.setTime(xx - xx.getMilliseconds() - xx.getSeconds() * DH)
      }), ((xx, Ex) => {
        xx.setTime(+xx + Ex * FH)
      }), ((xx, Ex) => (Ex - xx) / FH), (xx => xx.getMinutes()))),
      eH = (JH.range, UH((xx => {
        xx.setUTCSeconds(0, 0)
      }), ((xx, Ex) => {
        xx.setTime(+xx + Ex * FH)
      }), ((xx, Ex) => (Ex - xx) / FH), (xx => xx.getUTCMinutes()))),
      mH = (eH.range, UH((xx => {
        xx.setTime(xx - xx.getMilliseconds() - xx.getSeconds() * DH - xx.getMinutes() * FH)
      }), ((xx, Ex) => {
        xx.setTime(+xx + Ex * XH)
      }), ((xx, Ex) => (Ex - xx) / XH), (xx => xx.getHours()))),
      LH = (mH.range, UH((xx => {
        xx.setUTCMinutes(0, 0, 0)
      }), ((xx, Ex) => {
        xx.setTime(+xx + Ex * XH)
      }), ((xx, Ex) => (Ex - xx) / XH), (xx => xx.getUTCHours()))),
      OH = (LH.range, UH((xx => xx.setHours(0, 0, 0, 0)), ((xx, Ex) => xx.setDate(xx.getDate() + Ex)), ((xx, Ex) => (Ex - xx - (Ex.getTimezoneOffset() - xx.getTimezoneOffset()) * FH) / qH), (xx => xx.getDate() - 1))),
      WH = (OH.range, UH((xx => {
        xx.setUTCHours(0, 0, 0, 0)
      }), ((xx, Ex) => {
        xx.setUTCDate(xx.getUTCDate() + Ex)
      }), ((xx, Ex) => (Ex - xx) / qH), (xx => xx.getUTCDate() - 1))),
      iH = (WH.range, UH((xx => {
        xx.setUTCHours(0, 0, 0, 0)
      }), ((xx, Ex) => {
        xx.setUTCDate(xx.getUTCDate() + Ex)
      }), ((xx, Ex) => (Ex - xx) / qH), (xx => Math.floor(xx / qH))));
    iH.range;

    function zH(xx) {
      return UH((Ex => {
        Ex.setDate(Ex.getDate() - (Ex.getDay() + 7 - xx) % 7), Ex.setHours(0, 0, 0, 0)
      }), ((xx, Ex) => {
        xx.setDate(xx.getDate() + 7 * Ex)
      }), ((xx, Ex) => (Ex - xx - (Ex.getTimezoneOffset() - xx.getTimezoneOffset()) * FH) / gH))
    }
    const NH = zH(0),
      CH = zH(1),
      sH = zH(2),
      xK = zH(3),
      EK = zH(4),
      HK = zH(5),
      KK = zH(6);
    NH.range, CH.range, sH.range, xK.range, EK.range, HK.range, KK.range;

    function rK(xx) {
      return UH((Ex => {
        Ex.setUTCDate(Ex.getUTCDate() - (Ex.getUTCDay() + 7 - xx) % 7), Ex.setUTCHours(0, 0, 0, 0)
      }), ((xx, Ex) => {
        xx.setUTCDate(xx.getUTCDate() + 7 * Ex)
      }), ((xx, Ex) => (Ex - xx) / gH))
    }
    const vK = rK(0),
      BK = rK(1),
      oK = rK(2),
      fK = rK(3),
      cK = rK(4),
      TK = rK(5),
      pK = rK(6),
      hK = (vK.range, BK.range, oK.range, fK.range, cK.range, TK.range, pK.range, UH((xx => {
        xx.setDate(1), xx.setHours(0, 0, 0, 0)
      }), ((xx, Ex) => {
        xx.setMonth(xx.getMonth() + Ex)
      }), ((xx, Ex) => Ex.getMonth() - xx.getMonth() + 12 * (Ex.getFullYear() - xx.getFullYear())), (xx => xx.getMonth()))),
      PK = (hK.range, UH((xx => {
        xx.setUTCDate(1), xx.setUTCHours(0, 0, 0, 0)
      }), ((xx, Ex) => {
        xx.setUTCMonth(xx.getUTCMonth() + Ex)
      }), ((xx, Ex) => Ex.getUTCMonth() - xx.getUTCMonth() + 12 * (Ex.getUTCFullYear() - xx.getUTCFullYear())), (xx => xx.getUTCMonth()))),
      ZK = (PK.range, UH((xx => {
        xx.setMonth(0, 1), xx.setHours(0, 0, 0, 0)
      }), ((xx, Ex) => {
        xx.setFullYear(xx.getFullYear() + Ex)
      }), ((xx, Ex) => Ex.getFullYear() - xx.getFullYear()), (xx => xx.getFullYear())));
    ZK.every = xx => isFinite(xx = Math.floor(xx)) && xx > 0 ? UH((Ex => {
      Ex.setFullYear(Math.floor(Ex.getFullYear() / xx) * xx), Ex.setMonth(0, 1), Ex.setHours(0, 0, 0, 0)
    }), ((Ex, Hx) => {
      Ex.setFullYear(Ex.getFullYear() + Hx * xx)
    })) : null;
    ZK.range;
    const jK = UH((xx => {
      xx.setUTCMonth(0, 1), xx.setUTCHours(0, 0, 0, 0)
    }), ((xx, Ex) => {
      xx.setUTCFullYear(xx.getUTCFullYear() + Ex)
    }), ((xx, Ex) => Ex.getUTCFullYear() - xx.getUTCFullYear()), (xx => xx.getUTCFullYear()));
    jK.every = xx => isFinite(xx = Math.floor(xx)) && xx > 0 ? UH((Ex => {
      Ex.setUTCFullYear(Math.floor(Ex.getUTCFullYear() / xx) * xx), Ex.setUTCMonth(0, 1), Ex.setUTCHours(0, 0, 0, 0)
    }), ((Ex, Hx) => {
      Ex.setUTCFullYear(Ex.getUTCFullYear() + Hx * xx)
    })) : null;
    jK.range;

    function YK(xx, Ex, Hx, Kx, rx, vx) {
      const Bx = [
        [MH, 1, DH],
        [MH, 5, 5e3],
        [MH, 15, 15e3],
        [MH, 30, 3e4],
        [vx, 1, FH],
        [vx, 5, 3e5],
        [vx, 15, 9e5],
        [vx, 30, 18e5],
        [rx, 1, XH],
        [rx, 3, 108e5],
        [rx, 6, 216e5],
        [rx, 12, 432e5],
        [Kx, 1, qH],
        [Kx, 2, 1728e5],
        [Hx, 1, gH],
        [Ex, 1, VH],
        [Ex, 3, 7776e6],
        [xx, 1, IH]
      ];

      function ox(Ex, Hx, Kx) {
        const rx = Math.abs(Hx - Ex) / Kx,
          vx = Zx((xx => {
            let [, , Ex] = xx;
            return Ex
          })).right(Bx, rx);
        if (vx === Bx.length) return xx.every(px(Ex / IH, Hx / IH, Kx));
        if (0 === vx) return kH.every(Math.max(px(Ex, Hx, Kx), 1));
        const [ox, fx] = Bx[rx / Bx[vx - 1][2] < Bx[vx][2] / rx ? vx - 1 : vx];
        return ox.every(fx)
      }
      return [function(xx, Ex, Hx) {
        const Kx = Ex < xx;
        Kx && ([xx, Ex] = [Ex, xx]);
        const rx = Hx && "function" === typeof Hx.range ? Hx : ox(xx, Ex, Hx),
          vx = rx ? rx.range(xx, +Ex + 1) : [];
        return Kx ? vx.reverse() : vx
      }, ox]
    }
    const [SK, dK] = YK(jK, PK, vK, iH, LH, eH), [GK, uK] = YK(ZK, hK, NH, OH, mH, JH);

    function aK(xx) {
      if (0 <= xx.y && xx.y < 100) {
        var Ex = new Date(-1, xx.m, xx.d, xx.H, xx.M, xx.S, xx.L);
        return Ex.setFullYear(xx.y), Ex
      }
      return new Date(xx.y, xx.m, xx.d, xx.H, xx.M, xx.S, xx.L)
    }

    function RK(xx) {
      if (0 <= xx.y && xx.y < 100) {
        var Ex = new Date(Date.UTC(-1, xx.m, xx.d, xx.H, xx.M, xx.S, xx.L));
        return Ex.setUTCFullYear(xx.y), Ex
      }
      return new Date(Date.UTC(xx.y, xx.m, xx.d, xx.H, xx.M, xx.S, xx.L))
    }

    function tK(xx, Ex, Hx) {
      return {
        y: xx,
        m: Ex,
        d: Hx,
        H: 0,
        M: 0,
        S: 0,
        L: 0
      }
    }
    var AK, bK, QK, nK = {
        "-": "",
        _: " ",
        0: "0"
      },
      wK = /^\s*\d+/,
      DK = /^%/,
      FK = /[\\^$*+?|[\]().{}]/g;

    function XK(xx, Ex, Hx) {
      var Kx = xx < 0 ? "-" : "",
        rx = (Kx ? -xx : xx) + "",
        vx = rx.length;
      return Kx + (vx < Hx ? new Array(Hx - vx + 1).join(Ex) + rx : rx)
    }

    function qK(xx) {
      return xx.replace(FK, "\\$&")
    }

    function gK(xx) {
      return new RegExp("^(?:" + xx.map(qK).join("|") + ")", "i")
    }

    function VK(xx) {
      return new Map(xx.map(((xx, Ex) => [xx.toLowerCase(), Ex])))
    }

    function IK(xx, Ex, Hx) {
      var Kx = wK.exec(Ex.slice(Hx, Hx + 1));
      return Kx ? (xx.w = +Kx[0], Hx + Kx[0].length) : -1
    }

    function lK(xx, Ex, Hx) {
      var Kx = wK.exec(Ex.slice(Hx, Hx + 1));
      return Kx ? (xx.u = +Kx[0], Hx + Kx[0].length) : -1
    }

    function yK(xx, Ex, Hx) {
      var Kx = wK.exec(Ex.slice(Hx, Hx + 2));
      return Kx ? (xx.U = +Kx[0], Hx + Kx[0].length) : -1
    }

    function UK(xx, Ex, Hx) {
      var Kx = wK.exec(Ex.slice(Hx, Hx + 2));
      return Kx ? (xx.V = +Kx[0], Hx + Kx[0].length) : -1
    }

    function kK(xx, Ex, Hx) {
      var Kx = wK.exec(Ex.slice(Hx, Hx + 2));
      return Kx ? (xx.W = +Kx[0], Hx + Kx[0].length) : -1
    }

    function MK(xx, Ex, Hx) {
      var Kx = wK.exec(Ex.slice(Hx, Hx + 4));
      return Kx ? (xx.y = +Kx[0], Hx + Kx[0].length) : -1
    }

    function JK(xx, Ex, Hx) {
      var Kx = wK.exec(Ex.slice(Hx, Hx + 2));
      return Kx ? (xx.y = +Kx[0] + (+Kx[0] > 68 ? 1900 : 2e3), Hx + Kx[0].length) : -1
    }

    function eK(xx, Ex, Hx) {
      var Kx = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(Ex.slice(Hx, Hx + 6));
      return Kx ? (xx.Z = Kx[1] ? 0 : -(Kx[2] + (Kx[3] || "00")), Hx + Kx[0].length) : -1
    }

    function mK(xx, Ex, Hx) {
      var Kx = wK.exec(Ex.slice(Hx, Hx + 1));
      return Kx ? (xx.q = 3 * Kx[0] - 3, Hx + Kx[0].length) : -1
    }

    function LK(xx, Ex, Hx) {
      var Kx = wK.exec(Ex.slice(Hx, Hx + 2));
      return Kx ? (xx.m = Kx[0] - 1, Hx + Kx[0].length) : -1
    }

    function OK(xx, Ex, Hx) {
      var Kx = wK.exec(Ex.slice(Hx, Hx + 2));
      return Kx ? (xx.d = +Kx[0], Hx + Kx[0].length) : -1
    }

    function WK(xx, Ex, Hx) {
      var Kx = wK.exec(Ex.slice(Hx, Hx + 3));
      return Kx ? (xx.m = 0, xx.d = +Kx[0], Hx + Kx[0].length) : -1
    }

    function iK(xx, Ex, Hx) {
      var Kx = wK.exec(Ex.slice(Hx, Hx + 2));
      return Kx ? (xx.H = +Kx[0], Hx + Kx[0].length) : -1
    }

    function zK(xx, Ex, Hx) {
      var Kx = wK.exec(Ex.slice(Hx, Hx + 2));
      return Kx ? (xx.M = +Kx[0], Hx + Kx[0].length) : -1
    }

    function NK(xx, Ex, Hx) {
      var Kx = wK.exec(Ex.slice(Hx, Hx + 2));
      return Kx ? (xx.S = +Kx[0], Hx + Kx[0].length) : -1
    }

    function CK(xx, Ex, Hx) {
      var Kx = wK.exec(Ex.slice(Hx, Hx + 3));
      return Kx ? (xx.L = +Kx[0], Hx + Kx[0].length) : -1
    }

    function sK(xx, Ex, Hx) {
      var Kx = wK.exec(Ex.slice(Hx, Hx + 6));
      return Kx ? (xx.L = Math.floor(Kx[0] / 1e3), Hx + Kx[0].length) : -1
    }

    function xr(xx, Ex, Hx) {
      var Kx = DK.exec(Ex.slice(Hx, Hx + 1));
      return Kx ? Hx + Kx[0].length : -1
    }

    function Er(xx, Ex, Hx) {
      var Kx = wK.exec(Ex.slice(Hx));
      return Kx ? (xx.Q = +Kx[0], Hx + Kx[0].length) : -1
    }

    function Hr(xx, Ex, Hx) {
      var Kx = wK.exec(Ex.slice(Hx));
      return Kx ? (xx.s = +Kx[0], Hx + Kx[0].length) : -1
    }

    function Kr(xx, Ex) {
      return XK(xx.getDate(), Ex, 2)
    }

    function rr(xx, Ex) {
      return XK(xx.getHours(), Ex, 2)
    }

    function vr(xx, Ex) {
      return XK(xx.getHours() % 12 || 12, Ex, 2)
    }

    function Br(xx, Ex) {
      return XK(1 + OH.count(ZK(xx), xx), Ex, 3)
    }

    function or(xx, Ex) {
      return XK(xx.getMilliseconds(), Ex, 3)
    }

    function fr(xx, Ex) {
      return or(xx, Ex) + "000"
    }

    function cr(xx, Ex) {
      return XK(xx.getMonth() + 1, Ex, 2)
    }

    function Tr(xx, Ex) {
      return XK(xx.getMinutes(), Ex, 2)
    }

    function pr(xx, Ex) {
      return XK(xx.getSeconds(), Ex, 2)
    }

    function hr(xx) {
      var Ex = xx.getDay();
      return 0 === Ex ? 7 : Ex
    }

    function Pr(xx, Ex) {
      return XK(NH.count(ZK(xx) - 1, xx), Ex, 2)
    }

    function Zr(xx) {
      var Ex = xx.getDay();
      return Ex >= 4 || 0 === Ex ? EK(xx) : EK.ceil(xx)
    }

    function jr(xx, Ex) {
      return xx = Zr(xx), XK(EK.count(ZK(xx), xx) + (4 === ZK(xx).getDay()), Ex, 2)
    }

    function Yr(xx) {
      return xx.getDay()
    }

    function Sr(xx, Ex) {
      return XK(CH.count(ZK(xx) - 1, xx), Ex, 2)
    }

    function dr(xx, Ex) {
      return XK(xx.getFullYear() % 100, Ex, 2)
    }

    function Gr(xx, Ex) {
      return XK((xx = Zr(xx)).getFullYear() % 100, Ex, 2)
    }

    function ur(xx, Ex) {
      return XK(xx.getFullYear() % 1e4, Ex, 4)
    }

    function ar(xx, Ex) {
      var Hx = xx.getDay();
      return XK((xx = Hx >= 4 || 0 === Hx ? EK(xx) : EK.ceil(xx)).getFullYear() % 1e4, Ex, 4)
    }

    function Rr(xx) {
      var Ex = xx.getTimezoneOffset();
      return (Ex > 0 ? "-" : (Ex *= -1, "+")) + XK(Ex / 60 | 0, "0", 2) + XK(Ex % 60, "0", 2)
    }

    function tr(xx, Ex) {
      return XK(xx.getUTCDate(), Ex, 2)
    }

    function Ar(xx, Ex) {
      return XK(xx.getUTCHours(), Ex, 2)
    }

    function br(xx, Ex) {
      return XK(xx.getUTCHours() % 12 || 12, Ex, 2)
    }

    function Qr(xx, Ex) {
      return XK(1 + WH.count(jK(xx), xx), Ex, 3)
    }

    function nr(xx, Ex) {
      return XK(xx.getUTCMilliseconds(), Ex, 3)
    }

    function wr(xx, Ex) {
      return nr(xx, Ex) + "000"
    }

    function Dr(xx, Ex) {
      return XK(xx.getUTCMonth() + 1, Ex, 2)
    }

    function Fr(xx, Ex) {
      return XK(xx.getUTCMinutes(), Ex, 2)
    }

    function Xr(xx, Ex) {
      return XK(xx.getUTCSeconds(), Ex, 2)
    }

    function qr(xx) {
      var Ex = xx.getUTCDay();
      return 0 === Ex ? 7 : Ex
    }

    function gr(xx, Ex) {
      return XK(vK.count(jK(xx) - 1, xx), Ex, 2)
    }

    function Vr(xx) {
      var Ex = xx.getUTCDay();
      return Ex >= 4 || 0 === Ex ? cK(xx) : cK.ceil(xx)
    }

    function Ir(xx, Ex) {
      return xx = Vr(xx), XK(cK.count(jK(xx), xx) + (4 === jK(xx).getUTCDay()), Ex, 2)
    }

    function lr(xx) {
      return xx.getUTCDay()
    }

    function yr(xx, Ex) {
      return XK(BK.count(jK(xx) - 1, xx), Ex, 2)
    }

    function Ur(xx, Ex) {
      return XK(xx.getUTCFullYear() % 100, Ex, 2)
    }

    function kr(xx, Ex) {
      return XK((xx = Vr(xx)).getUTCFullYear() % 100, Ex, 2)
    }

    function Mr(xx, Ex) {
      return XK(xx.getUTCFullYear() % 1e4, Ex, 4)
    }

    function Jr(xx, Ex) {
      var Hx = xx.getUTCDay();
      return XK((xx = Hx >= 4 || 0 === Hx ? cK(xx) : cK.ceil(xx)).getUTCFullYear() % 1e4, Ex, 4)
    }

    function er() {
      return "+0000"
    }

    function mr() {
      return "%"
    }

    function Lr(xx) {
      return +xx
    }

    function Or(xx) {
      return Math.floor(+xx / 1e3)
    }

    function Wr(xx) {
      return new Date(xx)
    }

    function ir(xx) {
      return xx instanceof Date ? +xx : +new Date(+xx)
    }

    function zr(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx, cx) {
      var Tx = nE(),
        px = Tx.invert,
        hx = Tx.domain,
        Px = cx(".%L"),
        Zx = cx(":%S"),
        jx = cx("%I:%M"),
        Yx = cx("%I %p"),
        Sx = cx("%a %d"),
        dx = cx("%b %d"),
        Gx = cx("%B"),
        ux = cx("%Y");

      function ax(xx) {
        return (fx(xx) < xx ? Px : ox(xx) < xx ? Zx : Bx(xx) < xx ? jx : vx(xx) < xx ? Yx : Kx(xx) < xx ? rx(xx) < xx ? Sx : dx : Hx(xx) < xx ? Gx : ux)(xx)
      }
      return Tx.invert = function(xx) {
        return new Date(px(xx))
      }, Tx.domain = function(xx) {
        return arguments.length ? hx(Array.from(xx, ir)) : hx().map(Wr)
      }, Tx.ticks = function(Ex) {
        var Hx = hx();
        return xx(Hx[0], Hx[Hx.length - 1], null == Ex ? 10 : Ex)
      }, Tx.tickFormat = function(xx, Ex) {
        return null == Ex ? ax : cx(Ex)
      }, Tx.nice = function(xx) {
        var Hx = hx();
        return xx && "function" === typeof xx.range || (xx = Ex(Hx[0], Hx[Hx.length - 1], null == xx ? 10 : xx)), xx ? hx(zE(Hx, xx)) : Tx
      }, Tx.copy = function() {
        return bE(Tx, zr(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx, cx))
      }, Tx
    }

    function Nr() {
      return DE.d.apply(zr(GK, uK, ZK, hK, NH, OH, mH, JH, MH, bK).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments)
    }

    function Cr() {
      return DE.d.apply(zr(SK, dK, jK, PK, vK, WH, LH, eH, MH, QK).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]), arguments)
    }

    function sr() {
      var xx, Ex, Hx, Kx, rx, vx = 0,
        Bx = 1,
        ox = aE,
        fx = !1;

      function cx(Ex) {
        return null == Ex || isNaN(Ex = +Ex) ? rx : ox(0 === Hx ? .5 : (Ex = (Kx(Ex) - xx) * Hx, fx ? Math.max(0, Math.min(1, Ex)) : Ex))
      }

      function Tx(xx) {
        return function(Ex) {
          var Hx, Kx;
          return arguments.length ? ([Hx, Kx] = Ex, ox = xx(Hx, Kx), cx) : [ox(0), ox(1)]
        }
      }
      return cx.domain = function(rx) {
          return arguments.length ? ([vx, Bx] = rx, xx = Kx(vx = +vx), Ex = Kx(Bx = +Bx), Hx = xx === Ex ? 0 : 1 / (Ex - xx), cx) : [vx, Bx]
        }, cx.clamp = function(xx) {
          return arguments.length ? (fx = !!xx, cx) : fx
        }, cx.interpolator = function(xx) {
          return arguments.length ? (ox = xx, cx) : ox
        }, cx.range = Tx(SE), cx.rangeRound = Tx(dE), cx.unknown = function(xx) {
          return arguments.length ? (rx = xx, cx) : rx
        },
        function(rx) {
          return Kx = rx, xx = rx(vx), Ex = rx(Bx), Hx = xx === Ex ? 0 : 1 / (Ex - xx), cx
        }
    }

    function xv(xx, Ex) {
      return Ex.domain(xx.domain()).interpolator(xx.interpolator()).clamp(xx.clamp()).unknown(xx.unknown())
    }

    function Ev() {
      var xx = OE(sr()(aE));
      return xx.copy = function() {
        return xv(xx, Ev())
      }, DE.c.apply(xx, arguments)
    }

    function Hv() {
      var xx = KH(sr()).domain([1, 10]);
      return xx.copy = function() {
        return xv(xx, Hv()).base(xx.base())
      }, DE.c.apply(xx, arguments)
    }

    function Kv() {
      var xx = oH(sr());
      return xx.copy = function() {
        return xv(xx, Kv()).constant(xx.constant())
      }, DE.c.apply(xx, arguments)
    }

    function rv() {
      var xx = PH(sr());
      return xx.copy = function() {
        return xv(xx, rv()).exponent(xx.exponent())
      }, DE.c.apply(xx, arguments)
    }

    function vv() {
      return rv.apply(null, arguments).exponent(.5)
    }

    function Bv() {
      var xx = [],
        Ex = aE;

      function Hx(Hx) {
        if (null != Hx && !isNaN(Hx = +Hx)) return Ex((Gx(xx, Hx, 1) - 1) / (xx.length - 1))
      }
      return Hx.domain = function(Ex) {
        if (!arguments.length) return xx.slice();
        xx = [];
        for (let Hx of Ex) null == Hx || isNaN(Hx = +Hx) || xx.push(Hx);
        return xx.sort(hx), Hx
      }, Hx.interpolator = function(xx) {
        return arguments.length ? (Ex = xx, Hx) : Ex
      }, Hx.range = function() {
        return xx.map(((Hx, Kx) => Ex(Kx / (xx.length - 1))))
      }, Hx.quantiles = function(Ex) {
        return Array.from({
          length: Ex + 1
        }, ((Hx, Kx) => AH(xx, Kx / Ex)))
      }, Hx.copy = function() {
        return Bv(Ex).domain(xx)
      }, DE.c.apply(Hx, arguments)
    }

    function ov() {
      var xx, Ex, Hx, Kx, rx, vx, Bx, ox = 0,
        fx = .5,
        cx = 1,
        Tx = 1,
        px = aE,
        hx = !1;

      function Px(xx) {
        return isNaN(xx = +xx) ? Bx : (xx = .5 + ((xx = +vx(xx)) - Ex) * (Tx * xx < Tx * Ex ? Kx : rx), px(hx ? Math.max(0, Math.min(1, xx)) : xx))
      }

      function Zx(xx) {
        return function(Ex) {
          var Hx, Kx, rx;
          return arguments.length ? ([Hx, Kx, rx] = Ex, px = function(xx, Ex) {
            void 0 === Ex && (Ex = xx, xx = SE);
            for (var Hx = 0, Kx = Ex.length - 1, rx = Ex[0], vx = new Array(Kx < 0 ? 0 : Kx); Hx < Kx;) vx[Hx] = xx(rx, rx = Ex[++Hx]);
            return function(xx) {
              var Ex = Math.max(0, Math.min(Kx - 1, Math.floor(xx *= Kx)));
              return vx[Ex](xx - Ex)
            }
          }(xx, [Hx, Kx, rx]), Px) : [px(0), px(.5), px(1)]
        }
      }
      return Px.domain = function(Bx) {
          return arguments.length ? ([ox, fx, cx] = Bx, xx = vx(ox = +ox), Ex = vx(fx = +fx), Hx = vx(cx = +cx), Kx = xx === Ex ? 0 : .5 / (Ex - xx), rx = Ex === Hx ? 0 : .5 / (Hx - Ex), Tx = Ex < xx ? -1 : 1, Px) : [ox, fx, cx]
        }, Px.clamp = function(xx) {
          return arguments.length ? (hx = !!xx, Px) : hx
        }, Px.interpolator = function(xx) {
          return arguments.length ? (px = xx, Px) : px
        }, Px.range = Zx(SE), Px.rangeRound = Zx(dE), Px.unknown = function(xx) {
          return arguments.length ? (Bx = xx, Px) : Bx
        },
        function(Bx) {
          return vx = Bx, xx = Bx(ox), Ex = Bx(fx), Hx = Bx(cx), Kx = xx === Ex ? 0 : .5 / (Ex - xx), rx = Ex === Hx ? 0 : .5 / (Hx - Ex), Tx = Ex < xx ? -1 : 1, Px
        }
    }

    function fv() {
      var xx = OE(ov()(aE));
      return xx.copy = function() {
        return xv(xx, fv())
      }, DE.c.apply(xx, arguments)
    }

    function cv() {
      var xx = KH(ov()).domain([.1, 1, 10]);
      return xx.copy = function() {
        return xv(xx, cv()).base(xx.base())
      }, DE.c.apply(xx, arguments)
    }

    function Tv() {
      var xx = oH(ov());
      return xx.copy = function() {
        return xv(xx, Tv()).constant(xx.constant())
      }, DE.c.apply(xx, arguments)
    }

    function pv() {
      var xx = PH(ov());
      return xx.copy = function() {
        return xv(xx, pv()).exponent(xx.exponent())
      }, DE.c.apply(xx, arguments)
    }

    function hv() {
      return pv.apply(null, arguments).exponent(.5)
    }

    function Pv(xx, Ex) {
      if ((rx = xx.length) > 1)
        for (var Hx, Kx, rx, vx = 1, Bx = xx[Ex[0]], ox = Bx.length; vx < rx; ++vx)
          for (Kx = Bx, Bx = xx[Ex[vx]], Hx = 0; Hx < ox; ++Hx) Bx[Hx][1] += Bx[Hx][0] = isNaN(Kx[Hx][1]) ? Kx[Hx][0] : Kx[Hx][1]
    }! function(xx) {
      AK = function(xx) {
        var Ex = xx.dateTime,
          Hx = xx.date,
          Kx = xx.time,
          rx = xx.periods,
          vx = xx.days,
          Bx = xx.shortDays,
          ox = xx.months,
          fx = xx.shortMonths,
          cx = gK(rx),
          Tx = VK(rx),
          px = gK(vx),
          hx = VK(vx),
          Px = gK(Bx),
          Zx = VK(Bx),
          jx = gK(ox),
          Yx = VK(ox),
          Sx = gK(fx),
          dx = VK(fx),
          Gx = {
            a: function(xx) {
              return Bx[xx.getDay()]
            },
            A: function(xx) {
              return vx[xx.getDay()]
            },
            b: function(xx) {
              return fx[xx.getMonth()]
            },
            B: function(xx) {
              return ox[xx.getMonth()]
            },
            c: null,
            d: Kr,
            e: Kr,
            f: fr,
            g: Gr,
            G: ar,
            H: rr,
            I: vr,
            j: Br,
            L: or,
            m: cr,
            M: Tr,
            p: function(xx) {
              return rx[+(xx.getHours() >= 12)]
            },
            q: function(xx) {
              return 1 + ~~(xx.getMonth() / 3)
            },
            Q: Lr,
            s: Or,
            S: pr,
            u: hr,
            U: Pr,
            V: jr,
            w: Yr,
            W: Sr,
            x: null,
            X: null,
            y: dr,
            Y: ur,
            Z: Rr,
            "%": mr
          },
          ux = {
            a: function(xx) {
              return Bx[xx.getUTCDay()]
            },
            A: function(xx) {
              return vx[xx.getUTCDay()]
            },
            b: function(xx) {
              return fx[xx.getUTCMonth()]
            },
            B: function(xx) {
              return ox[xx.getUTCMonth()]
            },
            c: null,
            d: tr,
            e: tr,
            f: wr,
            g: kr,
            G: Jr,
            H: Ar,
            I: br,
            j: Qr,
            L: nr,
            m: Dr,
            M: Fr,
            p: function(xx) {
              return rx[+(xx.getUTCHours() >= 12)]
            },
            q: function(xx) {
              return 1 + ~~(xx.getUTCMonth() / 3)
            },
            Q: Lr,
            s: Or,
            S: Xr,
            u: qr,
            U: gr,
            V: Ir,
            w: lr,
            W: yr,
            x: null,
            X: null,
            y: Ur,
            Y: Mr,
            Z: er,
            "%": mr
          },
          ax = {
            a: function(xx, Ex, Hx) {
              var Kx = Px.exec(Ex.slice(Hx));
              return Kx ? (xx.w = Zx.get(Kx[0].toLowerCase()), Hx + Kx[0].length) : -1
            },
            A: function(xx, Ex, Hx) {
              var Kx = px.exec(Ex.slice(Hx));
              return Kx ? (xx.w = hx.get(Kx[0].toLowerCase()), Hx + Kx[0].length) : -1
            },
            b: function(xx, Ex, Hx) {
              var Kx = Sx.exec(Ex.slice(Hx));
              return Kx ? (xx.m = dx.get(Kx[0].toLowerCase()), Hx + Kx[0].length) : -1
            },
            B: function(xx, Ex, Hx) {
              var Kx = jx.exec(Ex.slice(Hx));
              return Kx ? (xx.m = Yx.get(Kx[0].toLowerCase()), Hx + Kx[0].length) : -1
            },
            c: function(xx, Hx, Kx) {
              return Ax(xx, Ex, Hx, Kx)
            },
            d: OK,
            e: OK,
            f: sK,
            g: JK,
            G: MK,
            H: iK,
            I: iK,
            j: WK,
            L: CK,
            m: LK,
            M: zK,
            p: function(xx, Ex, Hx) {
              var Kx = cx.exec(Ex.slice(Hx));
              return Kx ? (xx.p = Tx.get(Kx[0].toLowerCase()), Hx + Kx[0].length) : -1
            },
            q: mK,
            Q: Er,
            s: Hr,
            S: NK,
            u: lK,
            U: yK,
            V: UK,
            w: IK,
            W: kK,
            x: function(xx, Ex, Kx) {
              return Ax(xx, Hx, Ex, Kx)
            },
            X: function(xx, Ex, Hx) {
              return Ax(xx, Kx, Ex, Hx)
            },
            y: JK,
            Y: MK,
            Z: eK,
            "%": xr
          };

        function Rx(xx, Ex) {
          return function(Hx) {
            var Kx, rx, vx, Bx = [],
              ox = -1,
              fx = 0,
              cx = xx.length;
            for (Hx instanceof Date || (Hx = new Date(+Hx)); ++ox < cx;) 37 === xx.charCodeAt(ox) && (Bx.push(xx.slice(fx, ox)), null != (rx = nK[Kx = xx.charAt(++ox)]) ? Kx = xx.charAt(++ox) : rx = "e" === Kx ? " " : "0", (vx = Ex[Kx]) && (Kx = vx(Hx, rx)), Bx.push(Kx), fx = ox + 1);
            return Bx.push(xx.slice(fx, ox)), Bx.join("")
          }
        }

        function tx(xx, Ex) {
          return function(Hx) {
            var Kx, rx, vx = tK(1900, void 0, 1);
            if (Ax(vx, xx, Hx += "", 0) != Hx.length) return null;
            if ("Q" in vx) return new Date(vx.Q);
            if ("s" in vx) return new Date(1e3 * vx.s + ("L" in vx ? vx.L : 0));
            if (Ex && !("Z" in vx) && (vx.Z = 0), "p" in vx && (vx.H = vx.H % 12 + 12 * vx.p), void 0 === vx.m && (vx.m = "q" in vx ? vx.q : 0), "V" in vx) {
              if (vx.V < 1 || vx.V > 53) return null;
              "w" in vx || (vx.w = 1), "Z" in vx ? (rx = (Kx = RK(tK(vx.y, 0, 1))).getUTCDay(), Kx = rx > 4 || 0 === rx ? BK.ceil(Kx) : BK(Kx), Kx = WH.offset(Kx, 7 * (vx.V - 1)), vx.y = Kx.getUTCFullYear(), vx.m = Kx.getUTCMonth(), vx.d = Kx.getUTCDate() + (vx.w + 6) % 7) : (rx = (Kx = aK(tK(vx.y, 0, 1))).getDay(), Kx = rx > 4 || 0 === rx ? CH.ceil(Kx) : CH(Kx), Kx = OH.offset(Kx, 7 * (vx.V - 1)), vx.y = Kx.getFullYear(), vx.m = Kx.getMonth(), vx.d = Kx.getDate() + (vx.w + 6) % 7)
            } else("W" in vx || "U" in vx) && ("w" in vx || (vx.w = "u" in vx ? vx.u % 7 : "W" in vx ? 1 : 0), rx = "Z" in vx ? RK(tK(vx.y, 0, 1)).getUTCDay() : aK(tK(vx.y, 0, 1)).getDay(), vx.m = 0, vx.d = "W" in vx ? (vx.w + 6) % 7 + 7 * vx.W - (rx + 5) % 7 : vx.w + 7 * vx.U - (rx + 6) % 7);
            return "Z" in vx ? (vx.H += vx.Z / 100 | 0, vx.M += vx.Z % 100, RK(vx)) : aK(vx)
          }
        }

        function Ax(xx, Ex, Hx, Kx) {
          for (var rx, vx, Bx = 0, ox = Ex.length, fx = Hx.length; Bx < ox;) {
            if (Kx >= fx) return -1;
            if (37 === (rx = Ex.charCodeAt(Bx++))) {
              if (rx = Ex.charAt(Bx++), !(vx = ax[rx in nK ? Ex.charAt(Bx++) : rx]) || (Kx = vx(xx, Hx, Kx)) < 0) return -1
            } else if (rx != Hx.charCodeAt(Kx++)) return -1
          }
          return Kx
        }
        return Gx.x = Rx(Hx, Gx), Gx.X = Rx(Kx, Gx), Gx.c = Rx(Ex, Gx), ux.x = Rx(Hx, ux), ux.X = Rx(Kx, ux), ux.c = Rx(Ex, ux), {
          format: function(xx) {
            var Ex = Rx(xx += "", Gx);
            return Ex.toString = function() {
              return xx
            }, Ex
          },
          parse: function(xx) {
            var Ex = tx(xx += "", !1);
            return Ex.toString = function() {
              return xx
            }, Ex
          },
          utcFormat: function(xx) {
            var Ex = Rx(xx += "", ux);
            return Ex.toString = function() {
              return xx
            }, Ex
          },
          utcParse: function(xx) {
            var Ex = tx(xx += "", !0);
            return Ex.toString = function() {
              return xx
            }, Ex
          }
        }
      }(xx), bK = AK.format, AK.parse, QK = AK.utcFormat, AK.utcParse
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
    var Zv = Hx(8580),
      jv = Hx(8461);

    function Yv(xx) {
      for (var Ex = xx.length, Hx = new Array(Ex); --Ex >= 0;) Hx[Ex] = Ex;
      return Hx
    }

    function Sv(xx, Ex) {
      return xx[Ex]
    }

    function dv(xx) {
      const Ex = [];
      return Ex.key = xx, Ex
    }
    var Gv = Hx(8522),
      uv = Hx.n(Gv),
      av = Hx(8535),
      Rv = Hx.n(av),
      tv = Hx(7779),
      Av = Hx.n(tv),
      bv = Hx(7632),
      Qv = Hx.n(bv),
      nv = Hx(7526),
      wv = Hx.n(nv),
      Dv = Hx(7552),
      Fv = Hx.n(Dv),
      Xv = Hx(8546),
      qv = Hx.n(Xv),
      gv = Hx(7540),
      Vv = Hx.n(gv),
      Iv = Hx(8424),
      lv = Hx.n(Iv),
      yv = Hx(8555),
      Uv = Hx.n(yv),
      kv = Hx(7863),
      Mv = Hx.n(kv),
      Jv = Hx(8561),
      ev = Hx.n(Jv);

    function mv(xx) {
      return function(xx) {
        if (Array.isArray(xx)) return Lv(xx)
      }(xx) || function(xx) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(xx)) return Array.from(xx)
      }(xx) || function(xx, Ex) {
        if (!xx) return;
        if ("string" === typeof xx) return Lv(xx, Ex);
        var Hx = Object.prototype.toString.call(xx).slice(8, -1);
        "Object" === Hx && xx.constructor && (Hx = xx.constructor.name);
        if ("Map" === Hx || "Set" === Hx) return Array.from(xx);
        if ("Arguments" === Hx || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Hx)) return Lv(xx, Ex)
      }(xx) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function Lv(xx, Ex) {
      (null == Ex || Ex > xx.length) && (Ex = xx.length);
      for (var Hx = 0, Kx = new Array(Ex); Hx < Ex; Hx++) Kx[Hx] = xx[Hx];
      return Kx
    }
    var Ov = function(xx) {
        return xx
      },
      Wv = {
        "@@functional/placeholder": !0
      },
      iv = function(xx) {
        return xx === Wv
      },
      zv = function(xx) {
        return function Ex() {
          return 0 === arguments.length || 1 === arguments.length && iv(arguments.length <= 0 ? void 0 : arguments[0]) ? Ex : xx.apply(void 0, arguments)
        }
      },
      Nv = function xx(Ex, Hx) {
        return 1 === Ex ? Hx : zv((function() {
          for (var Kx = arguments.length, rx = new Array(Kx), vx = 0; vx < Kx; vx++) rx[vx] = arguments[vx];
          var Bx = rx.filter((function(xx) {
            return xx !== Wv
          })).length;
          return Bx >= Ex ? Hx.apply(void 0, rx) : xx(Ex - Bx, zv((function() {
            for (var xx = arguments.length, Ex = new Array(xx), Kx = 0; Kx < xx; Kx++) Ex[Kx] = arguments[Kx];
            var vx = rx.map((function(xx) {
              return iv(xx) ? Ex.shift() : xx
            }));
            return Hx.apply(void 0, mv(vx).concat(Ex))
          })))
        }))
      },
      Cv = function(xx) {
        return Nv(xx.length, xx)
      },
      sv = function(xx, Ex) {
        for (var Hx = [], Kx = xx; Kx < Ex; ++Kx) Hx[Kx - xx] = Kx;
        return Hx
      },
      xB = Cv((function(xx, Ex) {
        return Array.isArray(Ex) ? Ex.map(xx) : Object.keys(Ex).map((function(xx) {
          return Ex[xx]
        })).map(xx)
      })),
      EB = function() {
        for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
        if (!Ex.length) return Ov;
        var Kx = Ex.reverse(),
          rx = Kx[0],
          vx = Kx.slice(1);
        return function() {
          return vx.reduce((function(xx, Ex) {
            return Ex(xx)
          }), rx.apply(void 0, arguments))
        }
      },
      HB = function(xx) {
        return Array.isArray(xx) ? xx.reverse() : xx.split("").reverse.join("")
      },
      KB = function(xx) {
        var Ex = null,
          Hx = null;
        return function() {
          for (var Kx = arguments.length, rx = new Array(Kx), vx = 0; vx < Kx; vx++) rx[vx] = arguments[vx];
          return Ex && rx.every((function(xx, Hx) {
            return xx === Ex[Hx]
          })) ? Hx : (Ex = rx, Hx = xx.apply(void 0, rx))
        }
      };
    const rB = {
      rangeStep: function(xx, Ex, Hx) {
        for (var Kx = new(ev())(xx), rx = 0, vx = []; Kx.lt(Ex) && rx < 1e5;) vx.push(Kx.toNumber()), Kx = Kx.add(Hx), rx++;
        return vx
      },
      getDigitCount: function(xx) {
        return 0 === xx ? 1 : Math.floor(new(ev())(xx).abs().log(10).toNumber()) + 1
      },
      interpolateNumber: Cv((function(xx, Ex, Hx) {
        var Kx = +xx;
        return Kx + Hx * (+Ex - Kx)
      })),
      uninterpolateNumber: Cv((function(xx, Ex, Hx) {
        var Kx = Ex - +xx;
        return (Hx - xx) / (Kx = Kx || 1 / 0)
      })),
      uninterpolateTruncation: Cv((function(xx, Ex, Hx) {
        var Kx = Ex - +xx;
        return Kx = Kx || 1 / 0, Math.max(0, Math.min(1, (Hx - xx) / Kx))
      }))
    };

    function vB(xx) {
      return function(xx) {
        if (Array.isArray(xx)) return fB(xx)
      }(xx) || function(xx) {
        if ("undefined" !== typeof Symbol && Symbol.iterator in Object(xx)) return Array.from(xx)
      }(xx) || oB(xx) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function BB(xx, Ex) {
      return function(xx) {
        if (Array.isArray(xx)) return xx
      }(xx) || function(xx, Ex) {
        if ("undefined" === typeof Symbol || !(Symbol.iterator in Object(xx))) return;
        var Hx = [],
          Kx = !0,
          rx = !1,
          vx = void 0;
        try {
          for (var Bx, ox = xx[Symbol.iterator](); !(Kx = (Bx = ox.next()).done) && (Hx.push(Bx.value), !Ex || Hx.length !== Ex); Kx = !0);
        } catch (fx) {
          rx = !0, vx = fx
        } finally {
          try {
            Kx || null == ox.return || ox.return()
          } finally {
            if (rx) throw vx
          }
        }
        return Hx
      }(xx, Ex) || oB(xx, Ex) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function oB(xx, Ex) {
      if (xx) {
        if ("string" === typeof xx) return fB(xx, Ex);
        var Hx = Object.prototype.toString.call(xx).slice(8, -1);
        return "Object" === Hx && xx.constructor && (Hx = xx.constructor.name), "Map" === Hx || "Set" === Hx ? Array.from(xx) : "Arguments" === Hx || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Hx) ? fB(xx, Ex) : void 0
      }
    }

    function fB(xx, Ex) {
      (null == Ex || Ex > xx.length) && (Ex = xx.length);
      for (var Hx = 0, Kx = new Array(Ex); Hx < Ex; Hx++) Kx[Hx] = xx[Hx];
      return Kx
    }

    function cB(xx) {
      var Ex = BB(xx, 2),
        Hx = Ex[0],
        Kx = Ex[1],
        rx = Hx,
        vx = Kx;
      return Hx > Kx && (rx = Kx, vx = Hx), [rx, vx]
    }

    function TB(xx, Ex, Hx) {
      if (xx.lte(0)) return new(ev())(0);
      var Kx = rB.getDigitCount(xx.toNumber()),
        rx = new(ev())(10).pow(Kx),
        vx = xx.div(rx),
        Bx = 1 !== Kx ? .05 : .1,
        ox = new(ev())(Math.ceil(vx.div(Bx).toNumber())).add(Hx).mul(Bx).mul(rx);
      return Ex ? ox : new(ev())(Math.ceil(ox))
    }

    function pB(xx, Ex, Hx) {
      var Kx = 1,
        rx = new(ev())(xx);
      if (!rx.isint() && Hx) {
        var vx = Math.abs(xx);
        vx < 1 ? (Kx = new(ev())(10).pow(rB.getDigitCount(xx) - 1), rx = new(ev())(Math.floor(rx.div(Kx).toNumber())).mul(Kx)) : vx > 1 && (rx = new(ev())(Math.floor(xx)))
      } else 0 === xx ? rx = new(ev())(Math.floor((Ex - 1) / 2)) : Hx || (rx = new(ev())(Math.floor(xx)));
      var Bx = Math.floor((Ex - 1) / 2);
      return EB(xB((function(xx) {
        return rx.add(new(ev())(xx - Bx).mul(Kx)).toNumber()
      })), sv)(0, Ex)
    }

    function hB(xx, Ex, Hx, Kx) {
      var rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      if (!Number.isFinite((Ex - xx) / (Hx - 1))) return {
        step: new(ev())(0),
        tickMin: new(ev())(0),
        tickMax: new(ev())(0)
      };
      var vx, Bx = TB(new(ev())(Ex).sub(xx).div(Hx - 1), Kx, rx);
      vx = xx <= 0 && Ex >= 0 ? new(ev())(0) : (vx = new(ev())(xx).add(Ex).div(2)).sub(new(ev())(vx).mod(Bx));
      var ox = Math.ceil(vx.sub(xx).div(Bx).toNumber()),
        fx = Math.ceil(new(ev())(Ex).sub(vx).div(Bx).toNumber()),
        cx = ox + fx + 1;
      return cx > Hx ? hB(xx, Ex, Hx, Kx, rx + 1) : (cx < Hx && (fx = Ex > 0 ? fx + (Hx - cx) : fx, ox = Ex > 0 ? ox : ox + (Hx - cx)), {
        step: Bx,
        tickMin: vx.sub(new(ev())(ox).mul(Bx)),
        tickMax: vx.add(new(ev())(fx).mul(Bx))
      })
    }
    var PB = KB((function(xx) {
        var Ex = BB(xx, 2),
          Hx = Ex[0],
          Kx = Ex[1],
          rx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          vx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Bx = Math.max(rx, 2),
          ox = BB(cB([Hx, Kx]), 2),
          fx = ox[0],
          cx = ox[1];
        if (fx === -1 / 0 || cx === 1 / 0) {
          var Tx = cx === 1 / 0 ? [fx].concat(vB(sv(0, rx - 1).map((function() {
            return 1 / 0
          })))) : [].concat(vB(sv(0, rx - 1).map((function() {
            return -1 / 0
          }))), [cx]);
          return Hx > Kx ? HB(Tx) : Tx
        }
        if (fx === cx) return pB(fx, rx, vx);
        var px = hB(fx, cx, Bx, vx),
          hx = px.step,
          Px = px.tickMin,
          Zx = px.tickMax,
          jx = rB.rangeStep(Px, Zx.add(new(ev())(.1).mul(hx)), hx);
        return Hx > Kx ? HB(jx) : jx
      })),
      ZB = (KB((function(xx) {
        var Ex = BB(xx, 2),
          Hx = Ex[0],
          Kx = Ex[1],
          rx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6,
          vx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Bx = Math.max(rx, 2),
          ox = BB(cB([Hx, Kx]), 2),
          fx = ox[0],
          cx = ox[1];
        if (fx === -1 / 0 || cx === 1 / 0) return [Hx, Kx];
        if (fx === cx) return pB(fx, rx, vx);
        var Tx = TB(new(ev())(cx).sub(fx).div(Bx - 1), vx, 0),
          px = EB(xB((function(xx) {
            return new(ev())(fx).add(new(ev())(xx).mul(Tx)).toNumber()
          })), sv)(0, Bx).filter((function(xx) {
            return xx >= fx && xx <= cx
          }));
        return Hx > Kx ? HB(px) : px
      })), KB((function(xx, Ex) {
        var Hx = BB(xx, 2),
          Kx = Hx[0],
          rx = Hx[1],
          vx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Bx = BB(cB([Kx, rx]), 2),
          ox = Bx[0],
          fx = Bx[1];
        if (ox === -1 / 0 || fx === 1 / 0) return [Kx, rx];
        if (ox === fx) return [ox];
        var cx = Math.max(Ex, 2),
          Tx = TB(new(ev())(fx).sub(ox).div(cx - 1), vx, 0),
          px = [].concat(vB(rB.rangeStep(new(ev())(ox), new(ev())(fx).sub(new(ev())(.99).mul(Tx)), Tx)), [fx]);
        return Kx > rx ? HB(px) : px
      }))),
      jB = Hx(8569),
      YB = Hx(7519),
      SB = Hx(7791),
      dB = Hx(8574);

    function GB(xx) {
      return GB = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, GB(xx)
    }

    function uB(xx) {
      return function(xx) {
        if (Array.isArray(xx)) return aB(xx)
      }(xx) || function(xx) {
        if ("undefined" !== typeof Symbol && null != xx[Symbol.iterator] || null != xx["@@iterator"]) return Array.from(xx)
      }(xx) || function(xx, Ex) {
        if (!xx) return;
        if ("string" === typeof xx) return aB(xx, Ex);
        var Hx = Object.prototype.toString.call(xx).slice(8, -1);
        "Object" === Hx && xx.constructor && (Hx = xx.constructor.name);
        if ("Map" === Hx || "Set" === Hx) return Array.from(xx);
        if ("Arguments" === Hx || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Hx)) return aB(xx, Ex)
      }(xx) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
      }()
    }

    function aB(xx, Ex) {
      (null == Ex || Ex > xx.length) && (Ex = xx.length);
      for (var Hx = 0, Kx = new Array(Ex); Hx < Ex; Hx++) Kx[Hx] = xx[Hx];
      return Kx
    }

    function RB(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function tB(xx) {
      for (var Ex = 1; Ex < arguments.length; Ex++) {
        var Hx = null != arguments[Ex] ? arguments[Ex] : {};
        Ex % 2 ? RB(Object(Hx), !0).forEach((function(Ex) {
          AB(xx, Ex, Hx[Ex])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : RB(Object(Hx)).forEach((function(Ex) {
          Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
        }))
      }
      return xx
    }

    function AB(xx, Ex, Hx) {
      return (Ex = function(xx) {
        var Ex = function(xx, Ex) {
          if ("object" != GB(xx) || !xx) return xx;
          var Hx = xx[Symbol.toPrimitive];
          if (void 0 !== Hx) {
            var Kx = Hx.call(xx, Ex || "default");
            if ("object" != GB(Kx)) return Kx;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Ex ? String : Number)(xx)
        }(xx, "string");
        return "symbol" == GB(Ex) ? Ex : Ex + ""
      }(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }

    function bB(xx, Ex, Hx) {
      return Av()(xx) || Av()(Ex) ? Hx : (0, YB.y)(Ex) ? Fv()(xx, Ex, Hx) : Qv()(Ex) ? Ex(xx) : Hx
    }

    function QB(xx, Ex, Hx, Kx) {
      var rx = qv()(xx, (function(xx) {
        return bB(xx, Ex)
      }));
      if ("number" === Hx) {
        var vx = rx.filter((function(xx) {
          return (0, YB.B)(xx) || parseFloat(xx)
        }));
        return vx.length ? [Rv()(vx), uv()(vx)] : [1 / 0, -1 / 0]
      }
      return (Kx ? rx.filter((function(xx) {
        return !Av()(xx)
      })) : rx).map((function(xx) {
        return (0, YB.y)(xx) || xx instanceof Date ? xx : ""
      }))
    }
    var nB = function(xx) {
        var Ex, Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          Kx = arguments.length > 2 ? arguments[2] : void 0,
          rx = arguments.length > 3 ? arguments[3] : void 0,
          vx = -1,
          Bx = null !== (Ex = null === Hx || void 0 === Hx ? void 0 : Hx.length) && void 0 !== Ex ? Ex : 0;
        if (Bx <= 1) return 0;
        if (rx && "angleAxis" === rx.axisType && Math.abs(Math.abs(rx.range[1] - rx.range[0]) - 360) <= 1e-6)
          for (var ox = rx.range, fx = 0; fx < Bx; fx++) {
            var cx = fx > 0 ? Kx[fx - 1].coordinate : Kx[Bx - 1].coordinate,
              Tx = Kx[fx].coordinate,
              px = fx >= Bx - 1 ? Kx[0].coordinate : Kx[fx + 1].coordinate,
              hx = void 0;
            if ((0, YB.H)(Tx - cx) !== (0, YB.H)(px - Tx)) {
              var Px = [];
              if ((0, YB.H)(px - Tx) === (0, YB.H)(ox[1] - ox[0])) {
                hx = px;
                var Zx = Tx + ox[1] - ox[0];
                Px[0] = Math.min(Zx, (Zx + cx) / 2), Px[1] = Math.max(Zx, (Zx + cx) / 2)
              } else {
                hx = cx;
                var jx = px + ox[1] - ox[0];
                Px[0] = Math.min(Tx, (jx + Tx) / 2), Px[1] = Math.max(Tx, (jx + Tx) / 2)
              }
              var Yx = [Math.min(Tx, (hx + Tx) / 2), Math.max(Tx, (hx + Tx) / 2)];
              if (xx > Yx[0] && xx <= Yx[1] || xx >= Px[0] && xx <= Px[1]) {
                vx = Kx[fx].index;
                break
              }
            } else {
              var Sx = Math.min(cx, px),
                dx = Math.max(cx, px);
              if (xx > (Sx + Tx) / 2 && xx <= (dx + Tx) / 2) {
                vx = Kx[fx].index;
                break
              }
            }
          } else
            for (var Gx = 0; Gx < Bx; Gx++)
              if (0 === Gx && xx <= (Hx[Gx].coordinate + Hx[Gx + 1].coordinate) / 2 || Gx > 0 && Gx < Bx - 1 && xx > (Hx[Gx].coordinate + Hx[Gx - 1].coordinate) / 2 && xx <= (Hx[Gx].coordinate + Hx[Gx + 1].coordinate) / 2 || Gx === Bx - 1 && xx > (Hx[Gx].coordinate + Hx[Gx - 1].coordinate) / 2) {
                vx = Hx[Gx].index;
                break
              } return vx
      },
      wB = function(xx) {
        var Ex, Hx, Kx = xx.type.displayName,
          rx = null !== (Ex = xx.type) && void 0 !== Ex && Ex.defaultProps ? tB(tB({}, xx.type.defaultProps), xx.props) : xx.props,
          vx = rx.stroke,
          Bx = rx.fill;
        switch (Kx) {
          case "Line":
            Hx = vx;
            break;
          case "Area":
          case "Radar":
            Hx = vx && "none" !== vx ? vx : Bx;
            break;
          default:
            Hx = Bx
        }
        return Hx
      },
      DB = function(xx) {
        var Ex = xx.barSize,
          Hx = xx.totalSize,
          Kx = xx.stackGroups,
          rx = void 0 === Kx ? {} : Kx;
        if (!rx) return {};
        for (var vx = {}, Bx = Object.keys(rx), ox = 0, fx = Bx.length; ox < fx; ox++)
          for (var cx = rx[Bx[ox]].stackGroups, Tx = Object.keys(cx), px = 0, hx = Tx.length; px < hx; px++) {
            var Px = cx[Tx[px]],
              Zx = Px.items,
              jx = Px.cateAxisId,
              Yx = Zx.filter((function(xx) {
                return (0, SB.n)(xx.type).indexOf("Bar") >= 0
              }));
            if (Yx && Yx.length) {
              var Sx = Yx[0].type.defaultProps,
                dx = void 0 !== Sx ? tB(tB({}, Sx), Yx[0].props) : Yx[0].props,
                Gx = dx.barSize,
                ux = dx[jx];
              vx[ux] || (vx[ux] = []);
              var ax = Av()(Gx) ? Ex : Gx;
              vx[ux].push({
                item: Yx[0],
                stackList: Yx.slice(1),
                barSize: Av()(ax) ? void 0 : (0, YB.m)(ax, Hx, 0)
              })
            }
          }
        return vx
      },
      FB = function(xx) {
        var Ex = xx.barGap,
          Hx = xx.barCategoryGap,
          Kx = xx.bandSize,
          rx = xx.sizeList,
          vx = void 0 === rx ? [] : rx,
          Bx = xx.maxBarSize,
          ox = vx.length;
        if (ox < 1) return null;
        var fx, cx = (0, YB.m)(Ex, Kx, 0, !0),
          Tx = [];
        if (vx[0].barSize === +vx[0].barSize) {
          var px = !1,
            hx = Kx / ox,
            Px = vx.reduce((function(xx, Ex) {
              return xx + Ex.barSize || 0
            }), 0);
          (Px += (ox - 1) * cx) >= Kx && (Px -= (ox - 1) * cx, cx = 0), Px >= Kx && hx > 0 && (px = !0, Px = ox * (hx *= .9));
          var Zx = {
            offset: ((Kx - Px) / 2 | 0) - cx,
            size: 0
          };
          fx = vx.reduce((function(xx, Ex) {
            var Hx = {
                item: Ex.item,
                position: {
                  offset: Zx.offset + Zx.size + cx,
                  size: px ? hx : Ex.barSize
                }
              },
              Kx = [].concat(uB(xx), [Hx]);
            return Zx = Kx[Kx.length - 1].position, Ex.stackList && Ex.stackList.length && Ex.stackList.forEach((function(xx) {
              Kx.push({
                item: xx,
                position: Zx
              })
            })), Kx
          }), Tx)
        } else {
          var jx = (0, YB.m)(Hx, Kx, 0, !0);
          Kx - 2 * jx - (ox - 1) * cx <= 0 && (cx = 0);
          var Yx = (Kx - 2 * jx - (ox - 1) * cx) / ox;
          Yx > 1 && (Yx >>= 0);
          var Sx = Bx === +Bx ? Math.min(Yx, Bx) : Yx;
          fx = vx.reduce((function(xx, Ex, Hx) {
            var Kx = [].concat(uB(xx), [{
              item: Ex.item,
              position: {
                offset: jx + (Yx + cx) * Hx + (Yx - Sx) / 2,
                size: Sx
              }
            }]);
            return Ex.stackList && Ex.stackList.length && Ex.stackList.forEach((function(xx) {
              Kx.push({
                item: xx,
                position: Kx[Kx.length - 1].position
              })
            })), Kx
          }), Tx)
        }
        return fx
      },
      XB = function(xx, Ex, Hx, Kx) {
        var rx = Hx.children,
          vx = Hx.width,
          Bx = Hx.margin,
          ox = vx - (Bx.left || 0) - (Bx.right || 0),
          fx = (0, dB.d)({
            children: rx,
            legendWidth: ox
          });
        if (fx) {
          var cx = Kx || {},
            Tx = cx.width,
            px = cx.height,
            hx = fx.align,
            Px = fx.verticalAlign,
            Zx = fx.layout;
          if (("vertical" === Zx || "horizontal" === Zx && "middle" === Px) && "center" !== hx && (0, YB.B)(xx[hx])) return tB(tB({}, xx), {}, AB({}, hx, xx[hx] + (Tx || 0)));
          if (("horizontal" === Zx || "vertical" === Zx && "center" === hx) && "middle" !== Px && (0, YB.B)(xx[Px])) return tB(tB({}, xx), {}, AB({}, Px, xx[Px] + (px || 0)))
        }
        return xx
      },
      qB = function(xx, Ex, Hx, Kx, rx) {
        var vx = Ex.props.children,
          Bx = (0, SB.h)(vx, jB.e).filter((function(xx) {
            return function(xx, Ex, Hx) {
              return !!Av()(Ex) || ("horizontal" === xx ? "yAxis" === Ex : "vertical" === xx || "x" === Hx ? "xAxis" === Ex : "y" !== Hx || "yAxis" === Ex)
            }(Kx, rx, xx.props.direction)
          }));
        if (Bx && Bx.length) {
          var ox = Bx.map((function(xx) {
            return xx.props.dataKey
          }));
          return xx.reduce((function(xx, Ex) {
            var Kx = bB(Ex, Hx);
            if (Av()(Kx)) return xx;
            var rx = Array.isArray(Kx) ? [Rv()(Kx), uv()(Kx)] : [Kx, Kx],
              vx = ox.reduce((function(xx, Hx) {
                var Kx = bB(Ex, Hx, 0),
                  vx = rx[0] - Math.abs(Array.isArray(Kx) ? Kx[0] : Kx),
                  Bx = rx[1] + Math.abs(Array.isArray(Kx) ? Kx[1] : Kx);
                return [Math.min(vx, xx[0]), Math.max(Bx, xx[1])]
              }), [1 / 0, -1 / 0]);
            return [Math.min(vx[0], xx[0]), Math.max(vx[1], xx[1])]
          }), [1 / 0, -1 / 0])
        }
        return null
      },
      gB = function(xx, Ex, Hx, Kx, rx) {
        var vx = Ex.map((function(Ex) {
          return qB(xx, Ex, Hx, rx, Kx)
        })).filter((function(xx) {
          return !Av()(xx)
        }));
        return vx && vx.length ? vx.reduce((function(xx, Ex) {
          return [Math.min(xx[0], Ex[0]), Math.max(xx[1], Ex[1])]
        }), [1 / 0, -1 / 0]) : null
      },
      VB = function(xx, Ex, Hx, Kx, rx) {
        var vx = Ex.map((function(Ex) {
          var vx = Ex.props.dataKey;
          return "number" === Hx && vx && qB(xx, Ex, vx, Kx) || QB(xx, vx, Hx, rx)
        }));
        if ("number" === Hx) return vx.reduce((function(xx, Ex) {
          return [Math.min(xx[0], Ex[0]), Math.max(xx[1], Ex[1])]
        }), [1 / 0, -1 / 0]);
        var Bx = {};
        return vx.reduce((function(xx, Ex) {
          for (var Hx = 0, Kx = Ex.length; Hx < Kx; Hx++) Bx[Ex[Hx]] || (Bx[Ex[Hx]] = !0, xx.push(Ex[Hx]));
          return xx
        }), [])
      },
      IB = function(xx, Ex) {
        return "horizontal" === xx && "xAxis" === Ex || "vertical" === xx && "yAxis" === Ex || "centric" === xx && "angleAxis" === Ex || "radial" === xx && "radiusAxis" === Ex
      },
      lB = function(xx, Ex, Hx, Kx) {
        if (Kx) return xx.map((function(xx) {
          return xx.coordinate
        }));
        var rx, vx, Bx = xx.map((function(xx) {
          return xx.coordinate === Ex && (rx = !0), xx.coordinate === Hx && (vx = !0), xx.coordinate
        }));
        return rx || Bx.push(Ex), vx || Bx.push(Hx), Bx
      },
      yB = function(xx, Ex, Hx) {
        if (!xx) return null;
        var Kx = xx.scale,
          rx = xx.duplicateDomain,
          vx = xx.type,
          Bx = xx.range,
          ox = "scaleBand" === xx.realScaleType ? Kx.bandwidth() / 2 : 2,
          fx = (Ex || Hx) && "category" === vx && Kx.bandwidth ? Kx.bandwidth() / ox : 0;
        return fx = "angleAxis" === xx.axisType && (null === Bx || void 0 === Bx ? void 0 : Bx.length) >= 2 ? 2 * (0, YB.H)(Bx[0] - Bx[1]) * fx : fx, Ex && (xx.ticks || xx.niceTicks) ? (xx.ticks || xx.niceTicks).map((function(xx) {
          var Ex = rx ? rx.indexOf(xx) : xx;
          return {
            coordinate: Kx(Ex) + fx,
            value: xx,
            offset: fx
          }
        })).filter((function(xx) {
          return !Vv()(xx.coordinate)
        })) : xx.isCategorical && xx.categoricalDomain ? xx.categoricalDomain.map((function(xx, Ex) {
          return {
            coordinate: Kx(xx) + fx,
            value: xx,
            index: Ex,
            offset: fx
          }
        })) : Kx.ticks && !Hx ? Kx.ticks(xx.tickCount).map((function(xx) {
          return {
            coordinate: Kx(xx) + fx,
            value: xx,
            offset: fx
          }
        })) : Kx.domain().map((function(xx, Ex) {
          return {
            coordinate: Kx(xx) + fx,
            value: rx ? rx[xx] : xx,
            index: Ex,
            offset: fx
          }
        }))
      },
      UB = new WeakMap,
      kB = function(xx, Ex) {
        if ("function" !== typeof Ex) return xx;
        UB.has(xx) || UB.set(xx, new WeakMap);
        var Hx = UB.get(xx);
        if (Hx.has(Ex)) return Hx.get(Ex);
        var Kx = function() {
          xx.apply(void 0, arguments), Ex.apply(void 0, arguments)
        };
        return Hx.set(Ex, Kx), Kx
      },
      MB = function(xx, Ex, Hx) {
        var vx = xx.scale,
          Bx = xx.type,
          ox = xx.layout,
          fx = xx.axisType;
        if ("auto" === vx) return "radial" === ox && "radiusAxis" === fx ? {
          scale: rx.d(),
          realScaleType: "band"
        } : "radial" === ox && "angleAxis" === fx ? {
          scale: WE(),
          realScaleType: "linear"
        } : "category" === Bx && Ex && (Ex.indexOf("LineChart") >= 0 || Ex.indexOf("AreaChart") >= 0 || Ex.indexOf("ComposedChart") >= 0 && !Hx) ? {
          scale: rx.f(),
          realScaleType: "point"
        } : "category" === Bx ? {
          scale: rx.d(),
          realScaleType: "band"
        } : {
          scale: WE(),
          realScaleType: "linear"
        };
        if (wv()(vx)) {
          var cx = "scale".concat(lv()(vx));
          return {
            scale: (Kx[cx] || rx.f)(),
            realScaleType: Kx[cx] ? cx : "point"
          }
        }
        return Qv()(vx) ? {
          scale: vx
        } : {
          scale: rx.f(),
          realScaleType: "point"
        }
      },
      JB = 1e-4,
      eB = function(xx) {
        var Ex = xx.domain();
        if (Ex && !(Ex.length <= 2)) {
          var Hx = Ex.length,
            Kx = xx.range(),
            rx = Math.min(Kx[0], Kx[1]) - JB,
            vx = Math.max(Kx[0], Kx[1]) + JB,
            Bx = xx(Ex[0]),
            ox = xx(Ex[Hx - 1]);
          (Bx < rx || Bx > vx || ox < rx || ox > vx) && xx.domain([Ex[0], Ex[Hx - 1]])
        }
      },
      mB = function(xx, Ex) {
        if (!xx) return null;
        for (var Hx = 0, Kx = xx.length; Hx < Kx; Hx++)
          if (xx[Hx].item === Ex) return xx[Hx].position;
        return null
      },
      LB = function(xx, Ex) {
        if (!Ex || 2 !== Ex.length || !(0, YB.B)(Ex[0]) || !(0, YB.B)(Ex[1])) return xx;
        var Hx = Math.min(Ex[0], Ex[1]),
          Kx = Math.max(Ex[0], Ex[1]),
          rx = [xx[0], xx[1]];
        return (!(0, YB.B)(xx[0]) || xx[0] < Hx) && (rx[0] = Hx), (!(0, YB.B)(xx[1]) || xx[1] > Kx) && (rx[1] = Kx), rx[0] > Kx && (rx[0] = Kx), rx[1] < Hx && (rx[1] = Hx), rx
      },
      OB = {
        sign: function(xx) {
          var Ex = xx.length;
          if (!(Ex <= 0))
            for (var Hx = 0, Kx = xx[0].length; Hx < Kx; ++Hx)
              for (var rx = 0, vx = 0, Bx = 0; Bx < Ex; ++Bx) {
                var ox = Vv()(xx[Bx][Hx][1]) ? xx[Bx][Hx][0] : xx[Bx][Hx][1];
                ox >= 0 ? (xx[Bx][Hx][0] = rx, xx[Bx][Hx][1] = rx + ox, rx = xx[Bx][Hx][1]) : (xx[Bx][Hx][0] = vx, xx[Bx][Hx][1] = vx + ox, vx = xx[Bx][Hx][1])
              }
        },
        expand: function(xx, Ex) {
          if ((Kx = xx.length) > 0) {
            for (var Hx, Kx, rx, vx = 0, Bx = xx[0].length; vx < Bx; ++vx) {
              for (rx = Hx = 0; Hx < Kx; ++Hx) rx += xx[Hx][vx][1] || 0;
              if (rx)
                for (Hx = 0; Hx < Kx; ++Hx) xx[Hx][vx][1] /= rx
            }
            Pv(xx, Ex)
          }
        },
        none: Pv,
        silhouette: function(xx, Ex) {
          if ((Hx = xx.length) > 0) {
            for (var Hx, Kx = 0, rx = xx[Ex[0]], vx = rx.length; Kx < vx; ++Kx) {
              for (var Bx = 0, ox = 0; Bx < Hx; ++Bx) ox += xx[Bx][Kx][1] || 0;
              rx[Kx][1] += rx[Kx][0] = -ox / 2
            }
            Pv(xx, Ex)
          }
        },
        wiggle: function(xx, Ex) {
          if ((rx = xx.length) > 0 && (Kx = (Hx = xx[Ex[0]]).length) > 0) {
            for (var Hx, Kx, rx, vx = 0, Bx = 1; Bx < Kx; ++Bx) {
              for (var ox = 0, fx = 0, cx = 0; ox < rx; ++ox) {
                for (var Tx = xx[Ex[ox]], px = Tx[Bx][1] || 0, hx = (px - (Tx[Bx - 1][1] || 0)) / 2, Px = 0; Px < ox; ++Px) {
                  var Zx = xx[Ex[Px]];
                  hx += (Zx[Bx][1] || 0) - (Zx[Bx - 1][1] || 0)
                }
                fx += px, cx += hx * px
              }
              Hx[Bx - 1][1] += Hx[Bx - 1][0] = vx, fx && (vx -= cx / fx)
            }
            Hx[Bx - 1][1] += Hx[Bx - 1][0] = vx, Pv(xx, Ex)
          }
        },
        positive: function(xx) {
          var Ex = xx.length;
          if (!(Ex <= 0))
            for (var Hx = 0, Kx = xx[0].length; Hx < Kx; ++Hx)
              for (var rx = 0, vx = 0; vx < Ex; ++vx) {
                var Bx = Vv()(xx[vx][Hx][1]) ? xx[vx][Hx][0] : xx[vx][Hx][1];
                Bx >= 0 ? (xx[vx][Hx][0] = rx, xx[vx][Hx][1] = rx + Bx, rx = xx[vx][Hx][1]) : (xx[vx][Hx][0] = 0, xx[vx][Hx][1] = 0)
              }
        }
      },
      WB = function(xx, Ex, Hx) {
        var Kx = Ex.map((function(xx) {
            return xx.props.dataKey
          })),
          rx = OB[Hx],
          vx = function() {
            var xx = (0, jv.e)([]),
              Ex = Yv,
              Hx = Pv,
              Kx = Sv;

            function rx(rx) {
              var vx, Bx, ox = Array.from(xx.apply(this, arguments), dv),
                fx = ox.length,
                cx = -1;
              for (const xx of rx)
                for (vx = 0, ++cx; vx < fx; ++vx)(ox[vx][cx] = [0, +Kx(xx, ox[vx].key, cx, rx)]).data = xx;
              for (vx = 0, Bx = (0, Zv.e)(Ex(ox)); vx < fx; ++vx) ox[Bx[vx]].index = vx;
              return Hx(ox, Bx), ox
            }
            return rx.keys = function(Ex) {
              return arguments.length ? (xx = "function" === typeof Ex ? Ex : (0, jv.e)(Array.from(Ex)), rx) : xx
            }, rx.value = function(xx) {
              return arguments.length ? (Kx = "function" === typeof xx ? xx : (0, jv.e)(+xx), rx) : Kx
            }, rx.order = function(xx) {
              return arguments.length ? (Ex = null == xx ? Yv : "function" === typeof xx ? xx : (0, jv.e)(Array.from(xx)), rx) : Ex
            }, rx.offset = function(xx) {
              return arguments.length ? (Hx = null == xx ? Pv : xx, rx) : Hx
            }, rx
          }().keys(Kx).value((function(xx, Ex) {
            return +bB(xx, Ex, 0)
          })).order(Yv).offset(rx);
        return vx(xx)
      },
      iB = function(xx, Ex, Hx, Kx, rx, vx) {
        if (!xx) return null;
        var Bx = (vx ? Ex.reverse() : Ex).reduce((function(xx, Ex) {
          var rx, vx = null !== (rx = Ex.type) && void 0 !== rx && rx.defaultProps ? tB(tB({}, Ex.type.defaultProps), Ex.props) : Ex.props,
            Bx = vx.stackId;
          if (vx.hide) return xx;
          var ox = vx[Hx],
            fx = xx[ox] || {
              hasStack: !1,
              stackGroups: {}
            };
          if ((0, YB.y)(Bx)) {
            var cx = fx.stackGroups[Bx] || {
              numericAxisId: Hx,
              cateAxisId: Kx,
              items: []
            };
            cx.items.push(Ex), fx.hasStack = !0, fx.stackGroups[Bx] = cx
          } else fx.stackGroups[(0, YB.K)("_stackId_")] = {
            numericAxisId: Hx,
            cateAxisId: Kx,
            items: [Ex]
          };
          return tB(tB({}, xx), {}, AB({}, ox, fx))
        }), {});
        return Object.keys(Bx).reduce((function(Ex, vx) {
          var ox = Bx[vx];
          if (ox.hasStack) {
            ox.stackGroups = Object.keys(ox.stackGroups).reduce((function(Ex, vx) {
              var Bx = ox.stackGroups[vx];
              return tB(tB({}, Ex), {}, AB({}, vx, {
                numericAxisId: Hx,
                cateAxisId: Kx,
                items: Bx.items,
                stackedData: WB(xx, Bx.items, rx)
              }))
            }), {})
          }
          return tB(tB({}, Ex), {}, AB({}, vx, ox))
        }), {})
      },
      zB = function(xx, Ex) {
        var Hx = Ex.realScaleType,
          Kx = Ex.type,
          rx = Ex.tickCount,
          vx = Ex.originalDomain,
          Bx = Ex.allowDecimals,
          ox = Hx || Ex.scale;
        if ("auto" !== ox && "linear" !== ox) return null;
        if (rx && "number" === Kx && vx && ("auto" === vx[0] || "auto" === vx[1])) {
          var fx = xx.domain();
          if (!fx.length) return null;
          var cx = PB(fx, rx, Bx);
          return xx.domain([Rv()(cx), uv()(cx)]), {
            niceTicks: cx
          }
        }
        if (rx && "number" === Kx) {
          var Tx = xx.domain();
          return {
            niceTicks: ZB(Tx, rx, Bx)
          }
        }
        return null
      };

    function NB(xx) {
      var Ex = xx.axis,
        Hx = xx.ticks,
        Kx = xx.bandSize,
        rx = xx.entry,
        vx = xx.index,
        Bx = xx.dataKey;
      if ("category" === Ex.type) {
        if (!Ex.allowDuplicatedCategory && Ex.dataKey && !Av()(rx[Ex.dataKey])) {
          var ox = (0, YB.e)(Hx, "value", rx[Ex.dataKey]);
          if (ox) return ox.coordinate + Kx / 2
        }
        return Hx[vx] ? Hx[vx].coordinate + Kx / 2 : null
      }
      var fx = bB(rx, Av()(Bx) ? Ex.dataKey : Bx);
      return Av()(fx) ? null : Ex.scale(fx)
    }
    var CB = function(xx) {
        var Ex = xx.axis,
          Hx = xx.ticks,
          Kx = xx.offset,
          rx = xx.bandSize,
          vx = xx.entry,
          Bx = xx.index;
        if ("category" === Ex.type) return Hx[Bx] ? Hx[Bx].coordinate + Kx : null;
        var ox = bB(vx, Ex.dataKey, Ex.domain[Bx]);
        return Av()(ox) ? null : Ex.scale(ox) - rx / 2 + Kx
      },
      sB = function(xx) {
        var Ex = xx.numericAxis,
          Hx = Ex.scale.domain();
        if ("number" === Ex.type) {
          var Kx = Math.min(Hx[0], Hx[1]),
            rx = Math.max(Hx[0], Hx[1]);
          return Kx <= 0 && rx >= 0 ? 0 : rx < 0 ? rx : Kx
        }
        return Hx[0]
      },
      xo = function(xx, Ex) {
        var Hx, Kx = (null !== (Hx = xx.type) && void 0 !== Hx && Hx.defaultProps ? tB(tB({}, xx.type.defaultProps), xx.props) : xx.props).stackId;
        if ((0, YB.y)(Kx)) {
          var rx = Ex[Kx];
          if (rx) {
            var vx = rx.items.indexOf(xx);
            return vx >= 0 ? rx.stackedData[vx] : null
          }
        }
        return null
      },
      Eo = function(xx, Ex, Hx) {
        return Object.keys(xx).reduce((function(Kx, rx) {
          var vx = xx[rx].stackedData.reduce((function(xx, Kx) {
            var rx = Kx.slice(Ex, Hx + 1).reduce((function(xx, Ex) {
              return [Rv()(Ex.concat([xx[0]]).filter(YB.B)), uv()(Ex.concat([xx[1]]).filter(YB.B))]
            }), [1 / 0, -1 / 0]);
            return [Math.min(xx[0], rx[0]), Math.max(xx[1], rx[1])]
          }), [1 / 0, -1 / 0]);
          return [Math.min(vx[0], Kx[0]), Math.max(vx[1], Kx[1])]
        }), [1 / 0, -1 / 0]).map((function(xx) {
          return xx === 1 / 0 || xx === -1 / 0 ? 0 : xx
        }))
      },
      Ho = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      Ko = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
      ro = function(xx, Ex, Hx) {
        if (Qv()(xx)) return xx(Ex, Hx);
        if (!Array.isArray(xx)) return Ex;
        var Kx = [];
        if ((0, YB.B)(xx[0])) Kx[0] = Hx ? xx[0] : Math.min(xx[0], Ex[0]);
        else if (Ho.test(xx[0])) {
          var rx = +Ho.exec(xx[0])[1];
          Kx[0] = Ex[0] - rx
        } else Qv()(xx[0]) ? Kx[0] = xx[0](Ex[0]) : Kx[0] = Ex[0];
        if ((0, YB.B)(xx[1])) Kx[1] = Hx ? xx[1] : Math.max(xx[1], Ex[1]);
        else if (Ko.test(xx[1])) {
          var vx = +Ko.exec(xx[1])[1];
          Kx[1] = Ex[1] + vx
        } else Qv()(xx[1]) ? Kx[1] = xx[1](Ex[1]) : Kx[1] = Ex[1];
        return Kx
      },
      vo = function(xx, Ex, Hx) {
        if (xx && xx.scale && xx.scale.bandwidth) {
          var Kx = xx.scale.bandwidth();
          if (!Hx || Kx > 0) return Kx
        }
        if (xx && Ex && Ex.length >= 2) {
          for (var rx = Mv()(Ex, (function(xx) {
              return xx.coordinate
            })), vx = 1 / 0, Bx = 1, ox = rx.length; Bx < ox; Bx++) {
            var fx = rx[Bx],
              cx = rx[Bx - 1];
            vx = Math.min((fx.coordinate || 0) - (cx.coordinate || 0), vx)
          }
          return vx === 1 / 0 ? 0 : vx
        }
        return Hx ? void 0 : 0
      },
      Bo = function(xx, Ex, Hx) {
        return xx && xx.length ? Uv()(xx, Fv()(Hx, "type.defaultProps.domain")) ? Ex : xx : Ex
      },
      oo = function(xx, Ex) {
        var Hx = xx.type.defaultProps ? tB(tB({}, xx.type.defaultProps), xx.props) : xx.props,
          Kx = Hx.dataKey,
          rx = Hx.name,
          vx = Hx.unit,
          Bx = Hx.formatter,
          ox = Hx.tooltipType,
          fx = Hx.chartType,
          cx = Hx.hide;
        return tB(tB({}, (0, SB.e)(xx, !1)), {}, {
          dataKey: Kx,
          unit: vx,
          formatter: Bx,
          name: rx || Kx,
          color: wB(xx),
          value: bB(Ex, Kx),
          type: ox,
          payload: Ex,
          chartType: fx,
          hide: cx
        })
      }
  },
  8491: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => hx,
      d: () => px
    });
    var Kx = Hx(8340);

    function rx(xx) {
      return rx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, rx(xx)
    }

    function vx(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function Bx(xx) {
      for (var Ex = 1; Ex < arguments.length; Ex++) {
        var Hx = null != arguments[Ex] ? arguments[Ex] : {};
        Ex % 2 ? vx(Object(Hx), !0).forEach((function(Ex) {
          ox(xx, Ex, Hx[Ex])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : vx(Object(Hx)).forEach((function(Ex) {
          Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
        }))
      }
      return xx
    }

    function ox(xx, Ex, Hx) {
      return (Ex = function(xx) {
        var Ex = function(xx, Ex) {
          if ("object" != rx(xx) || !xx) return xx;
          var Hx = xx[Symbol.toPrimitive];
          if (void 0 !== Hx) {
            var Kx = Hx.call(xx, Ex || "default");
            if ("object" != rx(Kx)) return Kx;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Ex ? String : Number)(xx)
        }(xx, "string");
        return "symbol" == rx(Ex) ? Ex : Ex + ""
      }(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }
    var fx = {
        widthCache: {},
        cacheCount: 0
      },
      cx = {
        position: "absolute",
        top: "-20000px",
        left: 0,
        padding: 0,
        margin: 0,
        border: "none",
        whiteSpace: "pre"
      },
      Tx = "recharts_measurement_span";
    var px = function(xx) {
        var Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (void 0 === xx || null === xx || Kx.e.isSsr) return {
          width: 0,
          height: 0
        };
        var Hx = function(xx) {
            var Ex = Bx({}, xx);
            return Object.keys(Ex).forEach((function(xx) {
              Ex[xx] || delete Ex[xx]
            })), Ex
          }(Ex),
          rx = JSON.stringify({
            text: xx,
            copyStyle: Hx
          });
        if (fx.widthCache[rx]) return fx.widthCache[rx];
        try {
          var vx = document.getElementById(Tx);
          vx || ((vx = document.createElement("span")).setAttribute("id", Tx), vx.setAttribute("aria-hidden", "true"), document.body.appendChild(vx));
          var ox = Bx(Bx({}, cx), Hx);
          Object.assign(vx.style, ox), vx.textContent = "".concat(xx);
          var px = vx.getBoundingClientRect(),
            hx = {
              width: px.width,
              height: px.height
            };
          return fx.widthCache[rx] = hx, ++fx.cacheCount > 2e3 && (fx.cacheCount = 0, fx.widthCache = {}), hx
        } catch (Px) {
          return {
            width: 0,
            height: 0
          }
        }
      },
      hx = function(xx) {
        return {
          top: xx.top + window.scrollY - document.documentElement.clientTop,
          left: xx.left + window.scrollX - document.documentElement.clientLeft
        }
      }
  },
  7519: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      B: () => jx,
      F: () => Zx,
      H: () => Px,
      K: () => Gx,
      d: () => Qx,
      e: () => Ax,
      h: () => ax,
      j: () => bx,
      m: () => ux,
      q: () => Rx,
      s: () => tx,
      w: () => Yx,
      y: () => Sx
    });
    var Kx = Hx(7526),
      rx = Hx.n(Kx),
      vx = Hx(7540),
      Bx = Hx.n(vx),
      ox = Hx(7552),
      fx = Hx.n(ox),
      cx = Hx(7547),
      Tx = Hx.n(cx),
      px = Hx(7779),
      hx = Hx.n(px),
      Px = function(xx) {
        return 0 === xx ? 0 : xx > 0 ? 1 : -1
      },
      Zx = function(xx) {
        return rx()(xx) && xx.indexOf("%") === xx.length - 1
      },
      jx = function(xx) {
        return Tx()(xx) && !Bx()(xx)
      },
      Yx = function(xx) {
        return hx()(xx)
      },
      Sx = function(xx) {
        return jx(xx) || rx()(xx)
      },
      dx = 0,
      Gx = function(xx) {
        var Ex = ++dx;
        return "".concat(xx || "").concat(Ex)
      },
      ux = function(xx, Ex) {
        var Hx, Kx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          vx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (!jx(xx) && !rx()(xx)) return Kx;
        if (Zx(xx)) {
          var ox = xx.indexOf("%");
          Hx = Ex * parseFloat(xx.slice(0, ox)) / 100
        } else Hx = +xx;
        return Bx()(Hx) && (Hx = Kx), vx && Hx > Ex && (Hx = Ex), Hx
      },
      ax = function(xx) {
        if (!xx) return null;
        var Ex = Object.keys(xx);
        return Ex && Ex.length ? xx[Ex[0]] : null
      },
      Rx = function(xx) {
        if (!Array.isArray(xx)) return !1;
        for (var Ex = xx.length, Hx = {}, Kx = 0; Kx < Ex; Kx++) {
          if (Hx[xx[Kx]]) return !0;
          Hx[xx[Kx]] = !0
        }
        return !1
      },
      tx = function(xx, Ex) {
        return jx(xx) && jx(Ex) ? function(Hx) {
          return xx + Hx * (Ex - xx)
        } : function() {
          return Ex
        }
      };

    function Ax(xx, Ex, Hx) {
      return xx && xx.length ? xx.find((function(xx) {
        return xx && ("function" === typeof Ex ? Ex(xx) : fx()(xx, Ex)) === Hx
      })) : null
    }
    var bx = function(xx) {
        if (!xx || !xx.length) return null;
        for (var Ex = xx.length, Hx = 0, Kx = 0, rx = 0, vx = 0, Bx = 1 / 0, ox = -1 / 0, fx = 0, cx = 0, Tx = 0; Tx < Ex; Tx++) Hx += fx = xx[Tx].cx || 0, Kx += cx = xx[Tx].cy || 0, rx += fx * cx, vx += fx * fx, Bx = Math.min(Bx, fx), ox = Math.max(ox, fx);
        var px = Ex * vx !== Hx * Hx ? (Ex * rx - Hx * Kx) / (Ex * vx - Hx * Hx) : 0;
        return {
          xmin: Bx,
          xmax: ox,
          a: px,
          b: (Kx - px * Hx) / Ex
        }
      },
      Qx = function(xx, Ex) {
        return jx(xx) && jx(Ex) ? xx - Ex : rx()(xx) && rx()(Ex) ? xx.localeCompare(Ex) : xx instanceof Date && Ex instanceof Date ? xx.getTime() - Ex.getTime() : String(xx).localeCompare(String(Ex))
      }
  },
  8340: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Kx
    });
    var Kx = {
      isSsr: !("undefined" !== typeof window && window.document && window.document.createElement && window.setTimeout),
      get: function(xx) {
        return Kx[xx]
      },
      set: function(xx, Ex) {
        if ("string" === typeof xx) Kx[xx] = Ex;
        else {
          var Hx = Object.keys(xx);
          Hx && Hx.length && Hx.forEach((function(Ex) {
            Kx[Ex] = xx[Ex]
          }))
        }
      }
    }
  },
  8589: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Kx
    });
    var Kx = function(xx, Ex) {
      var Hx = xx.alwaysShow,
        Kx = xx.ifOverflow;
      return Hx && (Kx = "extendDomain"), Kx === Ex
    }
  },
  7788: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Kx
    });
    var Kx = function(xx, Ex) {
      for (var Hx = arguments.length, Kx = new Array(Hx > 2 ? Hx - 2 : 0), rx = 2; rx < Hx; rx++) Kx[rx - 2] = arguments[rx]
    }
  },
  8586: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => ox,
      f: () => hx,
      h: () => cx
    });
    Hx(7779), Hx(76), Hx(7632);

    function Kx(xx) {
      return Kx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, Kx(xx)
    }

    function rx(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function vx(xx) {
      for (var Ex = 1; Ex < arguments.length; Ex++) {
        var Hx = null != arguments[Ex] ? arguments[Ex] : {};
        Ex % 2 ? rx(Object(Hx), !0).forEach((function(Ex) {
          Bx(xx, Ex, Hx[Ex])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : rx(Object(Hx)).forEach((function(Ex) {
          Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
        }))
      }
      return xx
    }

    function Bx(xx, Ex, Hx) {
      return (Ex = function(xx) {
        var Ex = function(xx, Ex) {
          if ("object" != Kx(xx) || !xx) return xx;
          var Hx = xx[Symbol.toPrimitive];
          if (void 0 !== Hx) {
            var rx = Hx.call(xx, Ex || "default");
            if ("object" != Kx(rx)) return rx;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Ex ? String : Number)(xx)
        }(xx, "string");
        return "symbol" == Kx(Ex) ? Ex : Ex + ""
      }(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }
    var ox = Math.PI / 180,
      fx = function(xx) {
        return 180 * xx / Math.PI
      },
      cx = function(xx, Ex, Hx, Kx) {
        return {
          x: xx + Math.cos(-ox * Kx) * Hx,
          y: Ex + Math.sin(-ox * Kx) * Hx
        }
      },
      Tx = function(xx, Ex) {
        var Hx = xx.x,
          Kx = xx.y,
          rx = Ex.cx,
          vx = Ex.cy,
          Bx = function(xx, Ex) {
            var Hx = xx.x,
              Kx = xx.y,
              rx = Ex.x,
              vx = Ex.y;
            return Math.sqrt(Math.pow(Hx - rx, 2) + Math.pow(Kx - vx, 2))
          }({
            x: Hx,
            y: Kx
          }, {
            x: rx,
            y: vx
          });
        if (Bx <= 0) return {
          radius: Bx
        };
        var ox = (Hx - rx) / Bx,
          cx = Math.acos(ox);
        return Kx > vx && (cx = 2 * Math.PI - cx), {
          radius: Bx,
          angle: fx(cx),
          angleInRadian: cx
        }
      },
      px = function(xx, Ex) {
        var Hx = Ex.startAngle,
          Kx = Ex.endAngle,
          rx = Math.floor(Hx / 360),
          vx = Math.floor(Kx / 360);
        return xx + 360 * Math.min(rx, vx)
      },
      hx = function(xx, Ex) {
        var Hx = xx.x,
          Kx = xx.y,
          rx = Tx({
            x: Hx,
            y: Kx
          }, Ex),
          Bx = rx.radius,
          ox = rx.angle,
          fx = Ex.innerRadius,
          cx = Ex.outerRadius;
        if (Bx < fx || Bx > cx) return !1;
        if (0 === Bx) return !0;
        var hx, Px = function(xx) {
            var Ex = xx.startAngle,
              Hx = xx.endAngle,
              Kx = Math.floor(Ex / 360),
              rx = Math.floor(Hx / 360),
              vx = Math.min(Kx, rx);
            return {
              startAngle: Ex - 360 * vx,
              endAngle: Hx - 360 * vx
            }
          }(Ex),
          Zx = Px.startAngle,
          jx = Px.endAngle,
          Yx = ox;
        if (Zx <= jx) {
          for (; Yx > jx;) Yx -= 360;
          for (; Yx < Zx;) Yx += 360;
          hx = Yx >= Zx && Yx <= jx
        } else {
          for (; Yx > Zx;) Yx -= 360;
          for (; Yx < jx;) Yx += 360;
          hx = Yx >= jx && Yx <= Zx
        }
        return hx ? vx(vx({}, Ex), {}, {
          radius: Bx,
          angle: px(Yx, Ex)
        }) : null
      }
  },
  7791: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      A: () => lx,
      C: () => Dx,
      e: () => gx,
      h: () => nx,
      l: () => wx,
      n: () => tx,
      q: () => yx,
      r: () => qx,
      u: () => Vx,
      w: () => Ux
    });
    var Kx = Hx(7552),
      rx = Hx.n(Kx),
      vx = Hx(7779),
      Bx = Hx.n(vx),
      ox = Hx(7526),
      fx = Hx.n(ox),
      cx = Hx(7632),
      Tx = Hx.n(cx),
      px = Hx(7455),
      hx = Hx.n(px),
      Px = Hx(76),
      Zx = Hx(7799),
      jx = Hx(7519),
      Yx = Hx(7816),
      Sx = Hx(7818),
      dx = ["children"],
      Gx = ["children"];

    function ux(xx, Ex) {
      if (null == xx) return {};
      var Hx, Kx, rx = function(xx, Ex) {
        if (null == xx) return {};
        var Hx = {};
        for (var Kx in xx)
          if (Object.prototype.hasOwnProperty.call(xx, Kx)) {
            if (Ex.indexOf(Kx) >= 0) continue;
            Hx[Kx] = xx[Kx]
          } return Hx
      }(xx, Ex);
      if (Object.getOwnPropertySymbols) {
        var vx = Object.getOwnPropertySymbols(xx);
        for (Kx = 0; Kx < vx.length; Kx++) Hx = vx[Kx], Ex.indexOf(Hx) >= 0 || Object.prototype.propertyIsEnumerable.call(xx, Hx) && (rx[Hx] = xx[Hx])
      }
      return rx
    }

    function ax(xx) {
      return ax = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, ax(xx)
    }
    var Rx = {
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
      tx = function(xx) {
        return "string" === typeof xx ? xx : xx ? xx.displayName || xx.name || "Component" : ""
      },
      Ax = null,
      bx = null,
      Qx = function xx(Ex) {
        if (Ex === Ax && Array.isArray(bx)) return bx;
        var Hx = [];
        return Px.Children.forEach(Ex, (function(Ex) {
          Bx()(Ex) || ((0, Zx.isFragment)(Ex) ? Hx = Hx.concat(xx(Ex.props.children)) : Hx.push(Ex))
        })), bx = Hx, Ax = Ex, Hx
      };

    function nx(xx, Ex) {
      var Hx = [],
        Kx = [];
      return Kx = Array.isArray(Ex) ? Ex.map((function(xx) {
        return tx(xx)
      })) : [tx(Ex)], Qx(xx).forEach((function(xx) {
        var Ex = rx()(xx, "type.displayName") || rx()(xx, "type.name"); - 1 !== Kx.indexOf(Ex) && Hx.push(xx)
      })), Hx
    }

    function wx(xx, Ex) {
      var Hx = nx(xx, Ex);
      return Hx && Hx[0]
    }
    var Dx = function(xx) {
        if (!xx || !xx.props) return !1;
        var Ex = xx.props,
          Hx = Ex.width,
          Kx = Ex.height;
        return !(!(0, jx.B)(Hx) || Hx <= 0 || !(0, jx.B)(Kx) || Kx <= 0)
      },
      Fx = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "filter", "font", "font-face", "font-face-format", "font-face-name", "font-face-url", "foreignObject", "g", "glyph", "glyphRef", "hkern", "image", "line", "lineGradient", "marker", "mask", "metadata", "missing-glyph", "mpath", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "script", "set", "stop", "style", "svg", "switch", "symbol", "text", "textPath", "title", "tref", "tspan", "use", "view", "vkern"],
      Xx = function(xx) {
        return xx && xx.type && fx()(xx.type) && Fx.indexOf(xx.type) >= 0
      },
      qx = function(xx) {
        return xx && "object" === ax(xx) && "clipDot" in xx
      },
      gx = function(xx, Ex, Hx) {
        if (!xx || "function" === typeof xx || "boolean" === typeof xx) return null;
        var Kx = xx;
        if ((0, Px.isValidElement)(xx) && (Kx = xx.props), !hx()(Kx)) return null;
        var rx = {};
        return Object.keys(Kx).forEach((function(xx) {
          var vx;
          (function(xx, Ex, Hx, Kx) {
            var rx, vx = null !== (rx = null === Sx.e || void 0 === Sx.e ? void 0 : Sx.e[Kx]) && void 0 !== rx ? rx : [];
            return Ex.startsWith("data-") || !Tx()(xx) && (Kx && vx.includes(Ex) || Sx.f.includes(Ex)) || Hx && Sx.b.includes(Ex)
          })(null === (vx = Kx) || void 0 === vx ? void 0 : vx[xx], xx, Ex, Hx) && (rx[xx] = Kx[xx])
        })), rx
      },
      Vx = function xx(Ex, Hx) {
        if (Ex === Hx) return !0;
        var Kx = Px.Children.count(Ex);
        if (Kx !== Px.Children.count(Hx)) return !1;
        if (0 === Kx) return !0;
        if (1 === Kx) return Ix(Array.isArray(Ex) ? Ex[0] : Ex, Array.isArray(Hx) ? Hx[0] : Hx);
        for (var rx = 0; rx < Kx; rx++) {
          var vx = Ex[rx],
            Bx = Hx[rx];
          if (Array.isArray(vx) || Array.isArray(Bx)) {
            if (!xx(vx, Bx)) return !1
          } else if (!Ix(vx, Bx)) return !1
        }
        return !0
      },
      Ix = function(xx, Ex) {
        if (Bx()(xx) && Bx()(Ex)) return !0;
        if (!Bx()(xx) && !Bx()(Ex)) {
          var Hx = xx.props || {},
            Kx = Hx.children,
            rx = ux(Hx, dx),
            vx = Ex.props || {},
            ox = vx.children,
            fx = ux(vx, Gx);
          return Kx && ox ? (0, Yx.e)(rx, fx) && Vx(Kx, ox) : !Kx && !ox && (0, Yx.e)(rx, fx)
        }
        return !1
      },
      lx = function(xx, Ex) {
        var Hx = [],
          Kx = {};
        return Qx(xx).forEach((function(xx, rx) {
          if (Xx(xx)) Hx.push(xx);
          else if (xx) {
            var vx = tx(xx.type),
              Bx = Ex[vx] || {},
              ox = Bx.handler,
              fx = Bx.once;
            if (ox && (!fx || !Kx[vx])) {
              var cx = ox(xx, vx, rx);
              Hx.push(cx), Kx[vx] = !0
            }
          }
        })), Hx
      },
      yx = function(xx) {
        var Ex = xx && xx.type;
        return Ex && Rx[Ex] ? Rx[Ex] : null
      },
      Ux = function(xx, Ex) {
        return Qx(Ex).indexOf(xx)
      }
  },
  7816: (xx, Ex, Hx) => {
    function Kx(xx, Ex) {
      for (var Hx in xx)
        if ({}.hasOwnProperty.call(xx, Hx) && (!{}.hasOwnProperty.call(Ex, Hx) || xx[Hx] !== Ex[Hx])) return !1;
      for (var Kx in Ex)
        if ({}.hasOwnProperty.call(Ex, Kx) && !{}.hasOwnProperty.call(xx, Kx)) return !1;
      return !0
    }
    Hx.d(Ex, {
      e: () => Kx
    })
  },
  8574: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Tx
    });
    var Kx = Hx(8409),
      rx = Hx(8499),
      vx = Hx(7791);

    function Bx(xx) {
      return Bx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, Bx(xx)
    }

    function ox(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function fx(xx) {
      for (var Ex = 1; Ex < arguments.length; Ex++) {
        var Hx = null != arguments[Ex] ? arguments[Ex] : {};
        Ex % 2 ? ox(Object(Hx), !0).forEach((function(Ex) {
          cx(xx, Ex, Hx[Ex])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : ox(Object(Hx)).forEach((function(Ex) {
          Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
        }))
      }
      return xx
    }

    function cx(xx, Ex, Hx) {
      return (Ex = function(xx) {
        var Ex = function(xx, Ex) {
          if ("object" != Bx(xx) || !xx) return xx;
          var Hx = xx[Symbol.toPrimitive];
          if (void 0 !== Hx) {
            var Kx = Hx.call(xx, Ex || "default");
            if ("object" != Bx(Kx)) return Kx;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return ("string" === Ex ? String : Number)(xx)
        }(xx, "string");
        return "symbol" == Bx(Ex) ? Ex : Ex + ""
      }(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }
    var Tx = function(xx) {
      var Ex = xx.children,
        Hx = xx.formattedGraphicalItems,
        Bx = xx.legendWidth,
        ox = xx.legendContent,
        cx = (0, vx.l)(Ex, Kx.c);
      if (!cx) return null;
      var Tx, px = Kx.c.defaultProps,
        hx = void 0 !== px ? fx(fx({}, px), cx.props) : {};
      return Tx = cx.props && cx.props.payload ? cx.props && cx.props.payload : "children" === ox ? (Hx || []).reduce((function(xx, Ex) {
        var Hx = Ex.item,
          Kx = Ex.props,
          rx = Kx.sectors || Kx.data || [];
        return xx.concat(rx.map((function(xx) {
          return {
            type: cx.props.iconType || Hx.props.legendType,
            value: xx.name,
            color: xx.fill,
            payload: xx
          }
        })))
      }), []) : (Hx || []).map((function(xx) {
        var Ex = xx.item,
          Hx = Ex.type.defaultProps,
          Kx = void 0 !== Hx ? fx(fx({}, Hx), Ex.props) : {},
          vx = Kx.dataKey,
          Bx = Kx.name,
          ox = Kx.legendType;
        return {
          inactive: Kx.hide,
          dataKey: vx,
          type: hx.iconType || ox || "square",
          color: (0, rx.L)(Ex),
          value: Bx || vx,
          payload: Kx
        }
      })), fx(fx(fx({}, hx), Kx.c.getWithHeight(cx, Bx)), {}, {
        payload: Tx,
        item: cx
      })
    }
  },
  8349: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => ox
    });
    var Kx = Hx(8356),
      rx = Hx.n(Kx),
      vx = Hx(7632),
      Bx = Hx.n(vx);

    function ox(xx, Ex, Hx) {
      return !0 === Ex ? rx()(xx, Hx) : Bx()(Ex) ? rx()(xx, Ex) : xx
    }
  },
  7818: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Tx,
      e: () => cx,
      f: () => ox,
      j: () => px,
      k: () => hx
    });
    var Kx = Hx(76),
      rx = Hx(7455),
      vx = Hx.n(rx);

    function Bx(xx) {
      return Bx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, Bx(xx)
    }
    var ox = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "aria-flowto", "aria-haspopup", "aria-hidden", "aria-invalid", "aria-keyshortcuts", "aria-label", "aria-labelledby", "aria-level", "aria-live", "aria-modal", "aria-multiline", "aria-multiselectable", "aria-orientation", "aria-owns", "aria-placeholder", "aria-posinset", "aria-pressed", "aria-readonly", "aria-relevant", "aria-required", "aria-roledescription", "aria-rowcount", "aria-rowindex", "aria-rowspan", "aria-selected", "aria-setsize", "aria-sort", "aria-valuemax", "aria-valuemin", "aria-valuenow", "aria-valuetext", "className", "color", "height", "id", "lang", "max", "media", "method", "min", "name", "style", "target", "width", "role", "tabIndex", "accentHeight", "accumulate", "additive", "alignmentBaseline", "allowReorder", "alphabetic", "amplitude", "arabicForm", "ascent", "attributeName", "attributeType", "autoReverse", "azimuth", "baseFrequency", "baselineShift", "baseProfile", "bbox", "Up", "bias", "by", "calcMode", "capHeight", "clip", "clipPath", "clipPathUnits", "clipRule", "colorInterpolation", "colorInterpolationFilters", "colorProfile", "colorRendering", "contentScriptType", "contentStyleType", "cursor", "cx", "cy", "d", "decelerate", "descent", "diffuseConstant", "direction", "display", "divisor", "dominantBaseline", "dur", "dx", "dy", "edgeMode", "elevation", "enableBackground", "end", "exponent", "externalResourcesRequired", "fill", "fillOpacity", "fillRule", "filter", "filterRes", "filterUnits", "floodColor", "floodOpacity", "focusable", "fontFamily", "fontSize", "fontSizeAdjust", "fontStretch", "fontStyle", "fontVariant", "fontWeight", "format", "from", "fx", "fy", "g1", "g2", "glyphName", "glyphOrientationHorizontal", "glyphOrientationVertical", "glyphRef", "gradientTransform", "gradientUnits", "hanging", "horizAdvX", "horizOriginX", "href", "ideographic", "imageRendering", "in2", "in", "intercept", "k1", "k2", "k3", "k4", "k", "kernelMatrix", "kernelUnitLength", "kerning", "keyPoints", "keySplines", "keyTimes", "lengthAdjust", "letterSpacing", "lightingColor", "limitingConeAngle", "local", "markerEnd", "markerHeight", "markerMid", "markerStart", "markerUnits", "markerWidth", "mask", "maskContentUnits", "maskUnits", "mathematical", "mode", "numOctaves", "offset", "opacity", "operator", "order", "orient", "orientation", "origin", "overflow", "overlinePosition", "overlineThickness", "paintOrder", "panose1", "pathLength", "patternContentUnits", "patternTransform", "patternUnits", "pointerEvents", "pointsAtX", "pointsAtY", "pointsAtZ", "preserveAlpha", "preserveAspectRatio", "primitiveUnits", "r", "radius", "refX", "refY", "renderingIntent", "repeatCount", "repeatDur", "requiredExtensions", "requiredFeatures", "restart", "result", "rotate", "rx", "ry", "seed", "shapeRendering", "slope", "spacing", "specularConstant", "specularExponent", "speed", "spreadMethod", "startOffset", "stdDeviation", "stemh", "stemv", "stitchTiles", "stopColor", "stopOpacity", "strikethroughPosition", "strikethroughThickness", "string", "stroke", "strokeDasharray", "strokeDashoffset", "strokeLinecap", "strokeLinejoin", "strokeMiterlimit", "strokeOpacity", "strokeWidth", "surfaceScale", "systemLanguage", "tableValues", "targetX", "targetY", "textAnchor", "textDecoration", "textLength", "textRendering", "to", "transform", "u1", "u2", "underlinePosition", "underlineThickness", "unicode", "unicodeBidi", "unicodeRange", "unitsPerEm", "vAlphabetic", "values", "vectorEffect", "version", "vertAdvY", "vertOriginX", "vertOriginY", "vHanging", "vIdeographic", "viewTarget", "visibility", "vMathematical", "widths", "wordSpacing", "writingMode", "x1", "x2", "x", "xChannelSelector", "xHeight", "xlinkActuate", "xlinkArcrole", "xlinkHref", "xlinkRole", "xlinkShow", "xlinkTitle", "xlinkType", "xmlBase", "xmlLang", "xmlns", "xmlnsXlink", "xmlSpace", "y1", "y2", "y", "yChannelSelector", "z", "zoomAndPan", "ref", "key", "angle"],
      fx = ["points", "pathLength"],
      cx = {
        svg: ["viewBox", "children"],
        polygon: fx,
        polyline: fx
      },
      Tx = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus", "onFocusCapture", "onBlur", "onBlurCapture", "onChange", "onChangeCapture", "onBeforeInput", "onBeforeInputCapture", "onInput", "onInputCapture", "onReset", "onResetCapture", "onSubmit", "onSubmitCapture", "onInvalid", "onInvalidCapture", "onLoad", "onLoadCapture", "onError", "onErrorCapture", "onKeyDown", "onKeyDownCapture", "onKeyPress", "onKeyPressCapture", "onKeyUp", "onKeyUpCapture", "onAbort", "onAbortCapture", "onCanPlay", "onCanPlayCapture", "onCanPlayThrough", "onCanPlayThroughCapture", "onDurationChange", "onDurationChangeCapture", "onEmptied", "onEmptiedCapture", "onEncrypted", "onEncryptedCapture", "onEnded", "onEndedCapture", "onLoadedData", "onLoadedDataCapture", "onLoadedMetadata", "onLoadedMetadataCapture", "onLoadStart", "onLoadStartCapture", "onPause", "onPauseCapture", "onPlay", "onPlayCapture", "onPlaying", "onPlayingCapture", "onProgress", "onProgressCapture", "onRateChange", "onRateChangeCapture", "onSeeked", "onSeekedCapture", "onSeeking", "onSeekingCapture", "onStalled", "onStalledCapture", "onSuspend", "onSuspendCapture", "onTimeUpdate", "onTimeUpdateCapture", "onVolumeChange", "onVolumeChangeCapture", "onWaiting", "onWaitingCapture", "onAuxClick", "onAuxClickCapture", "onClick", "onClickCapture", "onContextMenu", "onContextMenuCapture", "onDoubleClick", "onDoubleClickCapture", "onDrag", "onDragCapture", "onDragEnd", "onDragEndCapture", "onDragEnter", "onDragEnterCapture", "onDragExit", "onDragExitCapture", "onDragLeave", "onDragLeaveCapture", "onDragOver", "onDragOverCapture", "onDragStart", "onDragStartCapture", "onDrop", "onDropCapture", "onMouseDown", "onMouseDownCapture", "onMouseEnter", "onMouseLeave", "onMouseMove", "onMouseMoveCapture", "onMouseOut", "onMouseOutCapture", "onMouseOver", "onMouseOverCapture", "onMouseUp", "onMouseUpCapture", "onSelect", "onSelectCapture", "onTouchCancel", "onTouchCancelCapture", "onTouchEnd", "onTouchEndCapture", "onTouchMove", "onTouchMoveCapture", "onTouchStart", "onTouchStartCapture", "onPointerDown", "onPointerDownCapture", "onPointerMove", "onPointerMoveCapture", "onPointerUp", "onPointerUpCapture", "onPointerCancel", "onPointerCancelCapture", "onPointerEnter", "onPointerEnterCapture", "onPointerLeave", "onPointerLeaveCapture", "onPointerOver", "onPointerOverCapture", "onPointerOut", "onPointerOutCapture", "onGotPointerCapture", "onGotPointerCaptureCapture", "onLostPointerCapture", "onLostPointerCaptureCapture", "onScroll", "onScrollCapture", "onWheel", "onWheelCapture", "onAnimationStart", "onAnimationStartCapture", "onAnimationEnd", "onAnimationEndCapture", "onAnimationIteration", "onAnimationIterationCapture", "onTransitionEnd", "onTransitionEndCapture"],
      px = function(xx, Ex) {
        if (!xx || "function" === typeof xx || "boolean" === typeof xx) return null;
        var Hx = xx;
        if ((0, Kx.isValidElement)(xx) && (Hx = xx.props), !vx()(Hx)) return null;
        var rx = {};
        return Object.keys(Hx).forEach((function(xx) {
          Tx.includes(xx) && (rx[xx] = Ex || function(Ex) {
            return Hx[xx](Hx, Ex)
          })
        })), rx
      },
      hx = function(xx, Ex, Hx) {
        if (!vx()(xx) || "object" !== Bx(xx)) return null;
        var Kx = null;
        return Object.keys(xx).forEach((function(rx) {
          var vx = xx[rx];
          Tx.includes(rx) && "function" === typeof vx && (Kx || (Kx = {}), Kx[rx] = function(xx, Ex, Hx) {
            return function(Kx) {
              return xx(Ex, Hx, Kx), null
            }
          }(vx, Ex, Hx))
        })), Kx
      }
  },
  7808: (xx, Ex) => {
    var Hx, Kx = Symbol.for("react.element"),
      rx = Symbol.for("react.portal"),
      vx = Symbol.for("react.fragment"),
      Bx = Symbol.for("react.strict_mode"),
      ox = Symbol.for("react.profiler"),
      fx = Symbol.for("react.provider"),
      cx = Symbol.for("react.context"),
      Tx = Symbol.for("react.server_context"),
      px = Symbol.for("react.forward_ref"),
      hx = Symbol.for("react.suspense"),
      Px = Symbol.for("react.suspense_list"),
      Zx = Symbol.for("react.memo"),
      jx = Symbol.for("react.lazy"),
      Yx = Symbol.for("react.offscreen");

    function Sx(xx) {
      if ("object" === typeof xx && null !== xx) {
        var Ex = xx.$$typeof;
        switch (Ex) {
          case Kx:
            switch (xx = xx.type) {
              case vx:
              case ox:
              case Bx:
              case hx:
              case Px:
                return xx;
              default:
                switch (xx = xx && xx.$$typeof) {
                  case Tx:
                  case cx:
                  case px:
                  case jx:
                  case Zx:
                  case fx:
                    return xx;
                  default:
                    return Ex
                }
            }
          case rx:
            return Ex
        }
      }
    }
    Hx = Symbol.for("react.module.reference"), Ex.isFragment = function(xx) {
      return Sx(xx) === vx
    }
  },
  7799: (xx, Ex, Hx) => {
    xx.exports = Hx(7808)
  },
  7440: (xx, Ex, Hx) => {
    function Kx(xx) {
      var Ex, Hx, rx = "";
      if ("string" == typeof xx || "number" == typeof xx) rx += xx;
      else if ("object" == typeof xx)
        if (Array.isArray(xx)) {
          var vx = xx.length;
          for (Ex = 0; Ex < vx; Ex++) xx[Ex] && (Hx = Kx(xx[Ex])) && (rx && (rx += " "), rx += Hx)
        } else
          for (Hx in xx) xx[Hx] && (rx && (rx += " "), rx += Hx);
      return rx
    }
    Hx.d(Ex, {
      e: () => rx
    });
    const rx = function() {
      for (var xx, Ex, Hx = 0, rx = "", vx = arguments.length; Hx < vx; Hx++)(xx = arguments[Hx]) && (Ex = Kx(xx)) && (rx && (rx += " "), rx += Ex);
      return rx
    }
  },
  8506: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => vx,
      f: () => ox
    });
    var Kx = Hx(8512),
      rx = Hx(8516);

    function vx() {
      var xx, Ex, Hx = (0, rx.c)().unknown(void 0),
        Bx = Hx.domain,
        ox = Hx.range,
        fx = 0,
        cx = 1,
        Tx = !1,
        px = 0,
        hx = 0,
        Px = .5;

      function Zx() {
        var Hx = Bx().length,
          Kx = cx < fx,
          rx = Kx ? cx : fx,
          vx = Kx ? fx : cx;
        xx = (vx - rx) / Math.max(1, Hx - px + 2 * hx), Tx && (xx = Math.floor(xx)), rx += (vx - rx - xx * (Hx - px)) * Px, Ex = xx * (1 - px), Tx && (rx = Math.round(rx), Ex = Math.round(Ex));
        var Zx = function(xx, Ex, Hx) {
          xx = +xx, Ex = +Ex, Hx = (rx = arguments.length) < 2 ? (Ex = xx, xx = 0, 1) : rx < 3 ? 1 : +Hx;
          for (var Kx = -1, rx = 0 | Math.max(0, Math.ceil((Ex - xx) / Hx)), vx = new Array(rx); ++Kx < rx;) vx[Kx] = xx + Kx * Hx;
          return vx
        }(Hx).map((function(Ex) {
          return rx + xx * Ex
        }));
        return ox(Kx ? Zx.reverse() : Zx)
      }
      return delete Hx.unknown, Hx.domain = function(xx) {
        return arguments.length ? (Bx(xx), Zx()) : Bx()
      }, Hx.range = function(xx) {
        return arguments.length ? ([fx, cx] = xx, fx = +fx, cx = +cx, Zx()) : [fx, cx]
      }, Hx.rangeRound = function(xx) {
        return [fx, cx] = xx, fx = +fx, cx = +cx, Tx = !0, Zx()
      }, Hx.bandwidth = function() {
        return Ex
      }, Hx.step = function() {
        return xx
      }, Hx.round = function(xx) {
        return arguments.length ? (Tx = !!xx, Zx()) : Tx
      }, Hx.padding = function(xx) {
        return arguments.length ? (px = Math.min(1, hx = +xx), Zx()) : px
      }, Hx.paddingInner = function(xx) {
        return arguments.length ? (px = Math.min(1, xx), Zx()) : px
      }, Hx.paddingOuter = function(xx) {
        return arguments.length ? (hx = +xx, Zx()) : hx
      }, Hx.align = function(xx) {
        return arguments.length ? (Px = Math.max(0, Math.min(1, xx)), Zx()) : Px
      }, Hx.copy = function() {
        return vx(Bx(), [fx, cx]).round(Tx).paddingInner(px).paddingOuter(hx).align(Px)
      }, Kx.d.apply(Zx(), arguments)
    }

    function Bx(xx) {
      var Ex = xx.copy;
      return xx.padding = xx.paddingOuter, delete xx.paddingInner, delete xx.paddingOuter, xx.copy = function() {
        return Bx(Ex())
      }, xx
    }

    function ox() {
      return Bx(vx.apply(null, arguments).paddingInner(1))
    }
  },
  8512: (xx, Ex, Hx) => {
    function Kx(xx, Ex) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          this.range(xx);
          break;
        default:
          this.range(Ex).domain(xx)
      }
      return this
    }

    function rx(xx, Ex) {
      switch (arguments.length) {
        case 0:
          break;
        case 1:
          "function" === typeof xx ? this.interpolator(xx) : this.range(xx);
          break;
        default:
          this.domain(xx), "function" === typeof Ex ? this.interpolator(Ex) : this.range(Ex)
      }
      return this
    }
    Hx.d(Ex, {
      c: () => rx,
      d: () => Kx
    })
  },
  8516: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Tx,
      f: () => cx
    });
    class Kx extends Map {
      constructor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ox;
        if (super(), Object.defineProperties(this, {
            _intern: {
              value: new Map
            },
            _key: {
              value: Ex
            }
          }), null != xx)
          for (const [Hx, Kx] of xx) this.set(Hx, Kx)
      }
      get(xx) {
        return super.get(rx(this, xx))
      }
      has(xx) {
        return super.has(rx(this, xx))
      }
      set(xx, Ex) {
        return super.set(vx(this, xx), Ex)
      }
      delete(xx) {
        return super.delete(Bx(this, xx))
      }
    }
    Set;

    function rx(xx, Ex) {
      let {
        _intern: Hx,
        _key: Kx
      } = xx;
      const rx = Kx(Ex);
      return Hx.has(rx) ? Hx.get(rx) : Ex
    }

    function vx(xx, Ex) {
      let {
        _intern: Hx,
        _key: Kx
      } = xx;
      const rx = Kx(Ex);
      return Hx.has(rx) ? Hx.get(rx) : (Hx.set(rx, Ex), Ex)
    }

    function Bx(xx, Ex) {
      let {
        _intern: Hx,
        _key: Kx
      } = xx;
      const rx = Kx(Ex);
      return Hx.has(rx) && (Ex = Hx.get(rx), Hx.delete(rx)), Ex
    }

    function ox(xx) {
      return null !== xx && "object" === typeof xx ? xx.valueOf() : xx
    }
    var fx = Hx(8512);
    const cx = Symbol("implicit");

    function Tx() {
      var xx = new Kx,
        Ex = [],
        Hx = [],
        rx = cx;

      function vx(Kx) {
        let vx = xx.get(Kx);
        if (void 0 === vx) {
          if (rx !== cx) return rx;
          xx.set(Kx, vx = Ex.push(Kx) - 1)
        }
        return Hx[vx % Hx.length]
      }
      return vx.domain = function(Hx) {
        if (!arguments.length) return Ex.slice();
        Ex = [], xx = new Kx;
        for (const Kx of Hx) xx.has(Kx) || xx.set(Kx, Ex.push(Kx) - 1);
        return vx
      }, vx.range = function(xx) {
        return arguments.length ? (Hx = Array.from(xx), vx) : Hx.slice()
      }, vx.unknown = function(xx) {
        return arguments.length ? (rx = xx, vx) : rx
      }, vx.copy = function() {
        return Tx(Ex, Hx).unknown(rx)
      }, fx.d.apply(vx, arguments), vx
    }
  },
  8580: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Kx
    });
    Array.prototype.slice;

    function Kx(xx) {
      return "object" === typeof xx && "length" in xx ? xx : Array.from(xx)
    }
  },
  8461: (xx, Ex, Hx) => {
    function Kx(xx) {
      return function() {
        return xx
      }
    }
    Hx.d(Ex, {
      e: () => Kx
    })
  },
  8463: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => cx
    });
    const Kx = Math.PI,
      rx = 2 * Kx,
      vx = 1e-6,
      Bx = rx - vx;

    function ox(xx) {
      this._ += xx[0];
      for (let Ex = 1, Hx = xx.length; Ex < Hx; ++Ex) this._ += arguments[Ex] + xx[Ex]
    }
    class fx {
      constructor(xx) {
        this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == xx ? ox : function(xx) {
          let Ex = Math.floor(xx);
          if (!(Ex >= 0)) throw new Error(`invalid digits: ${xx}`);
          if (Ex > 15) return ox;
          const Hx = 10 ** Ex;
          return function(xx) {
            this._ += xx[0];
            for (let Ex = 1, Kx = xx.length; Ex < Kx; ++Ex) this._ += Math.round(arguments[Ex] * Hx) / Hx + xx[Ex]
          }
        }(xx)
      }
      moveTo(xx, Ex) {
        this._append`M${this._x0=this._x1=+xx},${this._y0=this._y1=+Ex}`
      }
      closePath() {
        null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
      }
      lineTo(xx, Ex) {
        this._append`L${this._x1=+xx},${this._y1=+Ex}`
      }
      quadraticCurveTo(xx, Ex, Hx, Kx) {
        this._append`Q${+xx},${+Ex},${this._x1=+Hx},${this._y1=+Kx}`
      }
      bezierCurveTo(xx, Ex, Hx, Kx, rx, vx) {
        this._append`C${+xx},${+Ex},${+Hx},${+Kx},${this._x1=+rx},${this._y1=+vx}`
      }
      arcTo(xx, Ex, Hx, rx, Bx) {
        if (xx = +xx, Ex = +Ex, Hx = +Hx, rx = +rx, (Bx = +Bx) < 0) throw new Error(`negative radius: ${Bx}`);
        let ox = this._x1,
          fx = this._y1,
          cx = Hx - xx,
          Tx = rx - Ex,
          px = ox - xx,
          hx = fx - Ex,
          Px = px * px + hx * hx;
        if (null === this._x1) this._append`M${this._x1=xx},${this._y1=Ex}`;
        else if (Px > vx)
          if (Math.abs(hx * cx - Tx * px) > vx && Bx) {
            let Zx = Hx - ox,
              jx = rx - fx,
              Yx = cx * cx + Tx * Tx,
              Sx = Zx * Zx + jx * jx,
              dx = Math.sqrt(Yx),
              Gx = Math.sqrt(Px),
              ux = Bx * Math.tan((Kx - Math.acos((Yx + Px - Sx) / (2 * dx * Gx))) / 2),
              ax = ux / Gx,
              Rx = ux / dx;
            Math.abs(ax - 1) > vx && this._append`L${xx+ax*px},${Ex+ax*hx}`, this._append`A${Bx},${Bx},0,0,${+(hx*Zx>px*jx)},${this._x1=xx+Rx*cx},${this._y1=Ex+Rx*Tx}`
          } else this._append`L${this._x1=xx},${this._y1=Ex}`;
        else;
      }
      arc(xx, Ex, Hx, ox, fx, cx) {
        if (xx = +xx, Ex = +Ex, cx = !!cx, (Hx = +Hx) < 0) throw new Error(`negative radius: ${Hx}`);
        let Tx = Hx * Math.cos(ox),
          px = Hx * Math.sin(ox),
          hx = xx + Tx,
          Px = Ex + px,
          Zx = 1 ^ cx,
          jx = cx ? ox - fx : fx - ox;
        null === this._x1 ? this._append`M${hx},${Px}` : (Math.abs(this._x1 - hx) > vx || Math.abs(this._y1 - Px) > vx) && this._append`L${hx},${Px}`, Hx && (jx < 0 && (jx = jx % rx + rx), jx > Bx ? this._append`A${Hx},${Hx},0,1,${Zx},${xx-Tx},${Ex-px}A${Hx},${Hx},0,1,${Zx},${this._x1=hx},${this._y1=Px}` : jx > vx && this._append`A${Hx},${Hx},0,${+(jx>=Kx)},${Zx},${this._x1=xx+Hx*Math.cos(fx)},${this._y1=Ex+Hx*Math.sin(fx)}`)
      }
      rect(xx, Ex, Hx, Kx) {
        this._append`M${this._x0=this._x1=+xx},${this._y0=this._y1=+Ex}h${Hx=+Hx}v${+Kx}h${-Hx}Z`
      }
      toString() {
        return this._
      }
    }

    function cx(xx) {
      let Ex = 3;
      return xx.digits = function(Hx) {
        if (!arguments.length) return Ex;
        if (null == Hx) Ex = null;
        else {
          const xx = Math.floor(Hx);
          if (!(xx >= 0)) throw new RangeError(`invalid digits: ${Hx}`);
          Ex = xx
        }
        return xx
      }, () => new fx(Ex)
    }
    fx.prototype
  },
  8322: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => vx
    });
    var Kx = !0,
      rx = "Invariant failed";

    function vx(xx, Ex) {
      if (!xx) {
        if (Kx) throw new Error(rx);
        var Hx = "function" === typeof Ex ? Ex() : Ex,
          vx = Hx ? "".concat(rx, ": ").concat(Hx) : rx;
        throw new Error(vx)
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);