export const id = 328;
export const ids = [328];
export const modules = {
  53421: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => dE,
      h: () => Xx,
      ChangeSet: () => qx,
      k: () => DE,
      o: () => Mx,
      p: () => gE,
      s: () => mx,
      v: () => Fx,
      w: () => rE,
      D: () => ME,
      A: () => JE,
      H: () => IE,
      L: () => aE,
      P: () => Cx,
      R: () => jx,
      V: () => RE,
      Y: () => Qx,
      ab: () => wx,
      bb: () => VE,
      fb: () => xH,
      ib: () => bx,
      kb: () => EH,
      nb: () => nx
    });
    let Kx = [],
      rx = [];

    function vx(xx) {
      if (xx < 768) return !1;
      for (let Ex = 0, Hx = Kx.length;;) {
        let vx = Ex + Hx >> 1;
        if (xx < Kx[vx]) Hx = vx;
        else {
          if (!(xx >= rx[vx])) return !0;
          Ex = vx + 1
        }
        if (Ex == Hx) return !1
      }
    }

    function Bx(xx) {
      return xx >= 127462 && xx <= 127487
    }(() => {
      let xx = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((xx => xx ? parseInt(xx, 36) : 1));
      for (let Ex = 0, Hx = 0; Ex < xx.length; Ex++)(Ex % 2 ? rx : Kx).push(Hx += xx[Ex])
    })();
    const ox = 8205;

    function fx(xx, Ex) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? cx : Tx)(xx, Ex, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function cx(xx, Ex, Hx) {
      if (Ex == xx.length) return Ex;
      Ex && hx(xx.charCodeAt(Ex)) && Px(xx.charCodeAt(Ex - 1)) && Ex--;
      let Kx = px(xx, Ex);
      for (Ex += Zx(Kx); Ex < xx.length;) {
        let rx = px(xx, Ex);
        if (Kx == ox || rx == ox || Hx && vx(rx)) Ex += Zx(rx), Kx = rx;
        else {
          if (!Bx(rx)) break;
          {
            let Hx = 0,
              Kx = Ex - 2;
            for (; Kx >= 0 && Bx(px(xx, Kx));) Hx++, Kx -= 2;
            if (Hx % 2 == 0) break;
            Ex += 2
          }
        }
      }
      return Ex
    }

    function Tx(xx, Ex, Hx) {
      for (; Ex > 0;) {
        let Kx = cx(xx, Ex - 2, Hx);
        if (Kx < Ex) return Kx;
        Ex--
      }
      return 0
    }

    function px(xx, Ex) {
      let Hx = xx.charCodeAt(Ex);
      if (!Px(Hx) || Ex + 1 == xx.length) return Hx;
      let Kx = xx.charCodeAt(Ex + 1);
      return hx(Kx) ? Kx - 56320 + (Hx - 55296 << 10) + 65536 : Hx
    }

    function hx(xx) {
      return xx >= 56320 && xx < 57344
    }

    function Px(xx) {
      return xx >= 55296 && xx < 56320
    }

    function Zx(xx) {
      return xx < 65536 ? 1 : 2
    }
    class jx {
      lineAt(xx) {
        if (xx < 0 || xx > this.length) throw new RangeError(`Invalid position ${xx} in document of length ${this.length}`);
        return this.lineInner(xx, !1, 1, 0)
      }
      line(xx) {
        if (xx < 1 || xx > this.lines) throw new RangeError(`Invalid line number ${xx} in ${this.lines}-line document`);
        return this.lineInner(xx, !0, 1, 0)
      }
      replace(xx, Ex, Hx) {
        [xx, Ex] = Ax(this, xx, Ex);
        let Kx = [];
        return this.decompose(0, xx, Kx, 2), Hx.length && Hx.decompose(0, Hx.length, Kx, 3), this.decompose(Ex, this.length, Kx, 1), Sx.from(Kx, this.length - (Ex - xx) + Hx.length)
      }
      append(xx) {
        return this.replace(this.length, this.length, xx)
      }
      slice(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [xx, Ex] = Ax(this, xx, Ex);
        let Hx = [];
        return this.decompose(xx, Ex, Hx, 0), Sx.from(Hx, Ex - xx)
      }
      eq(xx) {
        if (xx == this) return !0;
        if (xx.length != this.length || xx.lines != this.lines) return !1;
        let Ex = this.scanIdentical(xx, 1),
          Hx = this.length - this.scanIdentical(xx, -1),
          Kx = new ux(this),
          rx = new ux(xx);
        for (let vx = Ex, Bx = Ex;;) {
          if (Kx.next(vx), rx.next(vx), vx = 0, Kx.lineBreak != rx.lineBreak || Kx.done != rx.done || Kx.value != rx.value) return !1;
          if (Bx += Kx.value.length, Kx.done || Bx >= Hx) return !0
        }
      }
      iter() {
        return new ux(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new ax(this, xx, Ex)
      }
      iterLines(xx, Ex) {
        let Hx;
        if (null == xx) Hx = this.iter();
        else {
          null == Ex && (Ex = this.lines + 1);
          let Kx = this.line(xx).from;
          Hx = this.iterRange(Kx, Math.max(Kx, Ex == this.lines + 1 ? this.length : Ex <= 1 ? 0 : this.line(Ex - 1).to))
        }
        return new Rx(Hx)
      }
      toString() {
        return this.sliceString(0)
      }
      toJSON() {
        let xx = [];
        return this.flatten(xx), xx
      }
      constructor() {}
      static of (xx) {
        if (0 == xx.length) throw new RangeError("A document must have at least one line");
        return 1 != xx.length || xx[0] ? xx.length <= 32 ? new Yx(xx) : Sx.from(Yx.split(xx, [])) : jx.empty
      }
    }
    class Yx extends jx {
      constructor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(xx) {
          let Ex = -1;
          for (let Hx of xx) Ex += Hx.length + 1;
          return Ex
        }(xx);
        super(), this.text = xx, this.length = Ex
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(xx, Ex, Hx, Kx) {
        for (let rx = 0;; rx++) {
          let vx = this.text[rx],
            Bx = Kx + vx.length;
          if ((Ex ? Hx : Bx) >= xx) return new tx(Kx, Bx, Hx, vx);
          Kx = Bx + 1, Hx++
        }
      }
      decompose(xx, Ex, Hx, Kx) {
        let rx = xx <= 0 && Ex >= this.length ? this : new Yx(Gx(this.text, xx, Ex), Math.min(Ex, this.length) - Math.max(0, xx));
        if (1 & Kx) {
          let xx = Hx.pop(),
            Ex = dx(rx.text, xx.text.slice(), 0, rx.length);
          if (Ex.length <= 32) Hx.push(new Yx(Ex, xx.length + rx.length));
          else {
            let xx = Ex.length >> 1;
            Hx.push(new Yx(Ex.slice(0, xx)), new Yx(Ex.slice(xx)))
          }
        } else Hx.push(rx)
      }
      replace(xx, Ex, Hx) {
        if (!(Hx instanceof Yx)) return super.replace(xx, Ex, Hx);
        [xx, Ex] = Ax(this, xx, Ex);
        let Kx = dx(this.text, dx(Hx.text, Gx(this.text, 0, xx)), Ex),
          rx = this.length + Hx.length - (Ex - xx);
        return Kx.length <= 32 ? new Yx(Kx, rx) : Sx.from(Yx.split(Kx, []), rx)
      }
      sliceString(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [xx, Ex] = Ax(this, xx, Ex);
        let Kx = "";
        for (let rx = 0, vx = 0; rx <= Ex && vx < this.text.length; vx++) {
          let Bx = this.text[vx],
            ox = rx + Bx.length;
          rx > xx && vx && (Kx += Hx), xx < ox && Ex > rx && (Kx += Bx.slice(Math.max(0, xx - rx), Ex - rx)), rx = ox + 1
        }
        return Kx
      }
      flatten(xx) {
        for (let Ex of this.text) xx.push(Ex)
      }
      scanIdentical() {
        return 0
      }
      static split(xx, Ex) {
        let Hx = [],
          Kx = -1;
        for (let rx of xx) Hx.push(rx), Kx += rx.length + 1, 32 == Hx.length && (Ex.push(new Yx(Hx, Kx)), Hx = [], Kx = -1);
        return Kx > -1 && Ex.push(new Yx(Hx, Kx)), Ex
      }
    }
    class Sx extends jx {
      constructor(xx, Ex) {
        super(), this.children = xx, this.length = Ex, this.lines = 0;
        for (let Hx of xx) this.lines += Hx.lines
      }
      lineInner(xx, Ex, Hx, Kx) {
        for (let rx = 0;; rx++) {
          let vx = this.children[rx],
            Bx = Kx + vx.length,
            ox = Hx + vx.lines - 1;
          if ((Ex ? ox : Bx) >= xx) return vx.lineInner(xx, Ex, Hx, Kx);
          Kx = Bx + 1, Hx = ox + 1
        }
      }
      decompose(xx, Ex, Hx, Kx) {
        for (let rx = 0, vx = 0; vx <= Ex && rx < this.children.length; rx++) {
          let Bx = this.children[rx],
            ox = vx + Bx.length;
          if (xx <= ox && Ex >= vx) {
            let rx = Kx & ((vx <= xx ? 1 : 0) | (ox >= Ex ? 2 : 0));
            vx >= xx && ox <= Ex && !rx ? Hx.push(Bx) : Bx.decompose(xx - vx, Ex - vx, Hx, rx)
          }
          vx = ox + 1
        }
      }
      replace(xx, Ex, Hx) {
        if ([xx, Ex] = Ax(this, xx, Ex), Hx.lines < this.lines)
          for (let Kx = 0, rx = 0; Kx < this.children.length; Kx++) {
            let vx = this.children[Kx],
              Bx = rx + vx.length;
            if (xx >= rx && Ex <= Bx) {
              let ox = vx.replace(xx - rx, Ex - rx, Hx),
                fx = this.lines - vx.lines + ox.lines;
              if (ox.lines < fx >> 4 && ox.lines > fx >> 6) {
                let rx = this.children.slice();
                return rx[Kx] = ox, new Sx(rx, this.length - (Ex - xx) + Hx.length)
              }
              return super.replace(rx, Bx, ox)
            }
            rx = Bx + 1
          }
        return super.replace(xx, Ex, Hx)
      }
      sliceString(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [xx, Ex] = Ax(this, xx, Ex);
        let Kx = "";
        for (let rx = 0, vx = 0; rx < this.children.length && vx <= Ex; rx++) {
          let Bx = this.children[rx],
            ox = vx + Bx.length;
          vx > xx && rx && (Kx += Hx), xx < ox && Ex > vx && (Kx += Bx.sliceString(xx - vx, Ex - vx, Hx)), vx = ox + 1
        }
        return Kx
      }
      flatten(xx) {
        for (let Ex of this.children) Ex.flatten(xx)
      }
      scanIdentical(xx, Ex) {
        if (!(xx instanceof Sx)) return 0;
        let Hx = 0,
          [Kx, rx, vx, Bx] = Ex > 0 ? [0, 0, this.children.length, xx.children.length] : [this.children.length - 1, xx.children.length - 1, -1, -1];
        for (;; Kx += Ex, rx += Ex) {
          if (Kx == vx || rx == Bx) return Hx;
          let ox = this.children[Kx],
            fx = xx.children[rx];
          if (ox != fx) return Hx + ox.scanIdentical(fx, Ex);
          Hx += ox.length + 1
        }
      }
      static from(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx.reduce(((xx, Ex) => xx + Ex.length + 1), -1),
          Hx = 0;
        for (let hx of xx) Hx += hx.lines;
        if (Hx < 32) {
          let Hx = [];
          for (let Ex of xx) Ex.flatten(Hx);
          return new Yx(Hx, Ex)
        }
        let Kx = Math.max(32, Hx >> 5),
          rx = Kx << 1,
          vx = Kx >> 1,
          Bx = [],
          ox = 0,
          fx = -1,
          cx = [];

        function Tx(xx) {
          let Ex;
          if (xx.lines > rx && xx instanceof Sx)
            for (let Hx of xx.children) Tx(Hx);
          else xx.lines > vx && (ox > vx || !ox) ? (px(), Bx.push(xx)) : xx instanceof Yx && ox && (Ex = cx[cx.length - 1]) instanceof Yx && xx.lines + Ex.lines <= 32 ? (ox += xx.lines, fx += xx.length + 1, cx[cx.length - 1] = new Yx(Ex.text.concat(xx.text), Ex.length + 1 + xx.length)) : (ox + xx.lines > Kx && px(), ox += xx.lines, fx += xx.length + 1, cx.push(xx))
        }

        function px() {
          0 != ox && (Bx.push(1 == cx.length ? cx[0] : Sx.from(cx, fx)), fx = -1, ox = cx.length = 0)
        }
        for (let hx of xx) Tx(hx);
        return px(), 1 == Bx.length ? Bx[0] : new Sx(Bx, Ex)
      }
    }

    function dx(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let rx = 0, vx = 0, Bx = !0; vx < xx.length && rx <= Kx; vx++) {
        let ox = xx[vx],
          fx = rx + ox.length;
        fx >= Hx && (fx > Kx && (ox = ox.slice(0, Kx - rx)), rx < Hx && (ox = ox.slice(Hx - rx)), Bx ? (Ex[Ex.length - 1] += ox, Bx = !1) : Ex.push(ox)), rx = fx + 1
      }
      return Ex
    }

    function Gx(xx, Ex, Hx) {
      return dx(xx, [""], Ex, Hx)
    }
    jx.empty = new Yx([""], 0);
    class ux {
      constructor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = Ex, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [xx], this.offsets = [Ex > 0 ? 1 : (xx instanceof Yx ? xx.text.length : xx.children.length) << 1]
      }
      nextInner(xx, Ex) {
        for (this.done = this.lineBreak = !1;;) {
          let Hx = this.nodes.length - 1,
            Kx = this.nodes[Hx],
            rx = this.offsets[Hx],
            vx = rx >> 1,
            Bx = Kx instanceof Yx ? Kx.text.length : Kx.children.length;
          if (vx == (Ex > 0 ? Bx : 0)) {
            if (0 == Hx) return this.done = !0, this.value = "", this;
            Ex > 0 && this.offsets[Hx - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & rx) == (Ex > 0 ? 0 : 1)) {
            if (this.offsets[Hx] += Ex, 0 == xx) return this.lineBreak = !0, this.value = "\n", this;
            xx--
          } else if (Kx instanceof Yx) {
            let rx = Kx.text[vx + (Ex < 0 ? -1 : 0)];
            if (this.offsets[Hx] += Ex, rx.length > Math.max(0, xx)) return this.value = 0 == xx ? rx : Ex > 0 ? rx.slice(xx) : rx.slice(0, rx.length - xx), this;
            xx -= rx.length
          } else {
            let rx = Kx.children[vx + (Ex < 0 ? -1 : 0)];
            xx > rx.length ? (xx -= rx.length, this.offsets[Hx] += Ex) : (Ex < 0 && this.offsets[Hx]--, this.nodes.push(rx), this.offsets.push(Ex > 0 ? 1 : (rx instanceof Yx ? rx.text.length : rx.children.length) << 1))
          }
        }
      }
      next() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return xx < 0 && (this.nextInner(-xx, -this.dir), xx = this.value.length), this.nextInner(xx, this.dir)
      }
    }
    class ax {
      constructor(xx, Ex, Hx) {
        this.value = "", this.done = !1, this.cursor = new ux(xx, Ex > Hx ? -1 : 1), this.pos = Ex > Hx ? xx.length : 0, this.from = Math.min(Ex, Hx), this.to = Math.max(Ex, Hx)
      }
      nextInner(xx, Ex) {
        if (Ex < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        xx += Math.max(0, Ex < 0 ? this.pos - this.to : this.from - this.pos);
        let Hx = Ex < 0 ? this.pos - this.from : this.to - this.pos;
        xx > Hx && (xx = Hx), Hx -= xx;
        let {
          value: Kx
        } = this.cursor.next(xx);
        return this.pos += (Kx.length + xx) * Ex, this.value = Kx.length <= Hx ? Kx : Ex < 0 ? Kx.slice(Kx.length - Hx) : Kx.slice(0, Hx), this.done = !this.value, this
      }
      next() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return xx < 0 ? xx = Math.max(xx, this.from - this.pos) : xx > 0 && (xx = Math.min(xx, this.to - this.pos)), this.nextInner(xx, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class Rx {
      constructor(xx) {
        this.inner = xx, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: Ex,
            lineBreak: Hx,
            value: Kx
          } = this.inner.next(xx);
        return Ex && this.afterBreak ? (this.value = "", this.afterBreak = !1) : Ex ? (this.done = !0, this.value = "") : Hx ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = Kx, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (jx.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, ux.prototype[Symbol.iterator] = ax.prototype[Symbol.iterator] = Rx.prototype[Symbol.iterator] = function() {
      return this
    });
    class tx {
      constructor(xx, Ex, Hx, Kx) {
        this.from = xx, this.to = Ex, this.number = Hx, this.text = Kx
      }
      get length() {
        return this.to - this.from
      }
    }

    function Ax(xx, Ex, Hx) {
      return [Ex = Math.max(0, Math.min(xx.length, Ex)), Math.max(Ex, Math.min(xx.length, Hx))]
    }

    function bx(xx, Ex) {
      return fx(xx, Ex, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function Qx(xx, Ex) {
      let Hx = xx.charCodeAt(Ex);
      if (!((Kx = Hx) >= 55296 && Kx < 56320) || Ex + 1 == xx.length) return Hx;
      var Kx;
      let rx = xx.charCodeAt(Ex + 1);
      return function(xx) {
        return xx >= 56320 && xx < 57344
      }(rx) ? rx - 56320 + (Hx - 55296 << 10) + 65536 : Hx
    }

    function nx(xx) {
      return xx <= 65535 ? String.fromCharCode(xx) : (xx -= 65536, String.fromCharCode(55296 + (xx >> 10), 56320 + (1023 & xx)))
    }

    function wx(xx) {
      return xx < 65536 ? 1 : 2
    }
    const Dx = /\r\n?|\n/;
    var Fx = function(xx) {
      return xx[xx.Simple = 0] = "Simple", xx[xx.TrackDel = 1] = "TrackDel", xx[xx.TrackBefore = 2] = "TrackBefore", xx[xx.TrackAfter = 3] = "TrackAfter", xx
    }(Fx || (Fx = {}));
    class Xx {
      constructor(xx) {
        this.sections = xx
      }
      get length() {
        let xx = 0;
        for (let Ex = 0; Ex < this.sections.length; Ex += 2) xx += this.sections[Ex];
        return xx
      }
      get newLength() {
        let xx = 0;
        for (let Ex = 0; Ex < this.sections.length; Ex += 2) {
          let Hx = this.sections[Ex + 1];
          xx += Hx < 0 ? this.sections[Ex] : Hx
        }
        return xx
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(xx) {
        for (let Ex = 0, Hx = 0, Kx = 0; Ex < this.sections.length;) {
          let rx = this.sections[Ex++],
            vx = this.sections[Ex++];
          vx < 0 ? (xx(Hx, Kx, rx), Kx += rx) : Kx += vx, Hx += rx
        }
      }
      iterChangedRanges(xx) {
        Ix(this, xx, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let xx = [];
        for (let Ex = 0; Ex < this.sections.length;) {
          let Hx = this.sections[Ex++],
            Kx = this.sections[Ex++];
          Kx < 0 ? xx.push(Hx, Kx) : xx.push(Kx, Hx)
        }
        return new Xx(xx)
      }
      composeDesc(xx) {
        return this.empty ? xx : xx.empty ? this : yx(this, xx)
      }
      mapDesc(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return xx.empty ? this : lx(this, xx, Ex)
      }
      mapPos(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Fx.Simple,
          Kx = 0,
          rx = 0;
        for (let vx = 0; vx < this.sections.length;) {
          let Bx = this.sections[vx++],
            ox = this.sections[vx++],
            fx = Kx + Bx;
          if (ox < 0) {
            if (fx > xx) return rx + (xx - Kx);
            rx += Bx
          } else {
            if (Hx != Fx.Simple && fx >= xx && (Hx == Fx.TrackDel && Kx < xx && fx > xx || Hx == Fx.TrackBefore && Kx < xx || Hx == Fx.TrackAfter && fx > xx)) return null;
            if (fx > xx || fx == xx && Ex < 0 && !Bx) return xx == Kx || Ex < 0 ? rx : rx + ox;
            rx += ox
          }
          Kx = fx
        }
        if (xx > Kx) throw new RangeError(`Position ${xx} is out of range for changeset of length ${Kx}`);
        return rx
      }
      touchesRange(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx;
        for (let Hx = 0, Kx = 0; Hx < this.sections.length && Kx <= Ex;) {
          let rx = Kx + this.sections[Hx++];
          if (this.sections[Hx++] >= 0 && Kx <= Ex && rx >= xx) return !(Kx < xx && rx > Ex) || "cover";
          Kx = rx
        }
        return !1
      }
      toString() {
        let xx = "";
        for (let Ex = 0; Ex < this.sections.length;) {
          let Hx = this.sections[Ex++],
            Kx = this.sections[Ex++];
          xx += (xx ? " " : "") + Hx + (Kx >= 0 ? ":" + Kx : "")
        }
        return xx
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(xx) {
        if (!Array.isArray(xx) || xx.length % 2 || xx.some((xx => "number" != typeof xx))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new Xx(xx)
      }
      static create(xx) {
        return new Xx(xx)
      }
    }
    class qx extends Xx {
      constructor(xx, Ex) {
        super(xx), this.inserted = Ex
      }
      apply(xx) {
        if (this.length != xx.length) throw new RangeError("Applying change set to a document with the wrong length");
        return Ix(this, ((Ex, Hx, Kx, rx, vx) => xx = xx.replace(Kx, Kx + (Hx - Ex), vx)), !1), xx
      }
      mapDesc(xx) {
        return lx(this, xx, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(xx) {
        let Ex = this.sections.slice(),
          Hx = [];
        for (let Kx = 0, rx = 0; Kx < Ex.length; Kx += 2) {
          let vx = Ex[Kx],
            Bx = Ex[Kx + 1];
          if (Bx >= 0) {
            Ex[Kx] = Bx, Ex[Kx + 1] = vx;
            let ox = Kx >> 1;
            for (; Hx.length < ox;) Hx.push(jx.empty);
            Hx.push(vx ? xx.slice(rx, rx + vx) : jx.empty)
          }
          rx += vx
        }
        return new qx(Ex, Hx)
      }
      compose(xx) {
        return this.empty ? xx : xx.empty ? this : yx(this, xx, !0)
      }
      map(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return xx.empty ? this : lx(this, xx, Ex, !0)
      }
      iterChanges(xx) {
        Ix(this, xx, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return Xx.create(this.sections)
      }
      filter(xx) {
        let Ex = [],
          Hx = [],
          Kx = [],
          rx = new Ux(this);
        xx: for (let vx = 0, Bx = 0;;) {
          let ox = vx == xx.length ? 1e9 : xx[vx++];
          for (; Bx < ox || Bx == ox && 0 == rx.len;) {
            if (rx.done) break xx;
            let xx = Math.min(rx.len, ox - Bx);
            gx(Kx, xx, -1);
            let vx = -1 == rx.ins ? -1 : 0 == rx.off ? rx.ins : 0;
            gx(Ex, xx, vx), vx > 0 && Vx(Hx, Ex, rx.text), rx.forward(xx), Bx += xx
          }
          let fx = xx[vx++];
          for (; Bx < fx;) {
            if (rx.done) break xx;
            let xx = Math.min(rx.len, fx - Bx);
            gx(Ex, xx, -1), gx(Kx, xx, -1 == rx.ins ? -1 : 0 == rx.off ? rx.ins : 0), rx.forward(xx), Bx += xx
          }
        }
        return {
          changes: new qx(Ex, Hx),
          filtered: Xx.create(Kx)
        }
      }
      toJSON() {
        let xx = [];
        for (let Ex = 0; Ex < this.sections.length; Ex += 2) {
          let Hx = this.sections[Ex],
            Kx = this.sections[Ex + 1];
          Kx < 0 ? xx.push(Hx) : 0 == Kx ? xx.push([Hx]) : xx.push([Hx].concat(this.inserted[Ex >> 1].toJSON()))
        }
        return xx
      }
      static of (xx, Ex, Hx) {
        let Kx = [],
          rx = [],
          vx = 0,
          Bx = null;

        function ox() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !Kx.length) return;
          vx < Ex && gx(Kx, Ex - vx, -1);
          let xx = new qx(Kx, rx);
          Bx = Bx ? Bx.compose(xx.map(Bx)) : xx, Kx = [], rx = [], vx = 0
        }
        return function xx(fx) {
          if (Array.isArray(fx))
            for (let Ex of fx) xx(Ex);
          else if (fx instanceof qx) {
            if (fx.length != Ex) throw new RangeError(`Mismatched change set length (got ${fx.length}, expected ${Ex})`);
            ox(), Bx = Bx ? Bx.compose(fx.map(Bx)) : fx
          } else {
            let {
              from: xx,
              to: Bx = xx,
              insert: cx
            } = fx;
            if (xx > Bx || xx < 0 || Bx > Ex) throw new RangeError(`Invalid change range ${xx} to ${Bx} (in doc of length ${Ex})`);
            let Tx = cx ? "string" == typeof cx ? jx.of(cx.split(Hx || Dx)) : cx : jx.empty,
              px = Tx.length;
            if (xx == Bx && 0 == px) return;
            xx < vx && ox(), xx > vx && gx(Kx, xx - vx, -1), gx(Kx, Bx - xx, px), Vx(rx, Kx, Tx), vx = Bx
          }
        }(xx), ox(!Bx), Bx
      }
      static empty(xx) {
        return new qx(xx ? [xx, -1] : [], [])
      }
      static fromJSON(xx) {
        if (!Array.isArray(xx)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let Ex = [],
          Hx = [];
        for (let Kx = 0; Kx < xx.length; Kx++) {
          let rx = xx[Kx];
          if ("number" == typeof rx) Ex.push(rx, -1);
          else {
            if (!Array.isArray(rx) || "number" != typeof rx[0] || rx.some(((xx, Ex) => Ex && "string" != typeof xx))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == rx.length) Ex.push(rx[0], 0);
            else {
              for (; Hx.length < Kx;) Hx.push(jx.empty);
              Hx[Kx] = jx.of(rx.slice(1)), Ex.push(rx[0], Hx[Kx].length)
            }
          }
        }
        return new qx(Ex, Hx)
      }
      static createSet(xx, Ex) {
        return new qx(xx, Ex)
      }
    }

    function gx(xx, Ex, Hx) {
      let Kx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == Ex && Hx <= 0) return;
      let rx = xx.length - 2;
      rx >= 0 && Hx <= 0 && Hx == xx[rx + 1] ? xx[rx] += Ex : rx >= 0 && 0 == Ex && 0 == xx[rx] ? xx[rx + 1] += Hx : Kx ? (xx[rx] += Ex, xx[rx + 1] += Hx) : xx.push(Ex, Hx)
    }

    function Vx(xx, Ex, Hx) {
      if (0 == Hx.length) return;
      let Kx = Ex.length - 2 >> 1;
      if (Kx < xx.length) xx[xx.length - 1] = xx[xx.length - 1].append(Hx);
      else {
        for (; xx.length < Kx;) xx.push(jx.empty);
        xx.push(Hx)
      }
    }

    function Ix(xx, Ex, Hx) {
      let Kx = xx.inserted;
      for (let rx = 0, vx = 0, Bx = 0; Bx < xx.sections.length;) {
        let ox = xx.sections[Bx++],
          fx = xx.sections[Bx++];
        if (fx < 0) rx += ox, vx += ox;
        else {
          let cx = rx,
            Tx = vx,
            px = jx.empty;
          for (; cx += ox, Tx += fx, fx && Kx && (px = px.append(Kx[Bx - 2 >> 1])), !(Hx || Bx == xx.sections.length || xx.sections[Bx + 1] < 0);) ox = xx.sections[Bx++], fx = xx.sections[Bx++];
          Ex(rx, cx, vx, Tx, px), rx = cx, vx = Tx
        }
      }
    }

    function lx(xx, Ex, Hx) {
      let Kx = [],
        rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        vx = new Ux(xx),
        Bx = new Ux(Ex),
        ox = 0;
      for (let fx = -1;;) {
        if (++ox > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (vx.done && Bx.len || Bx.done && vx.len) throw new Error("Mismatched change set lengths");
        if (-1 == vx.ins && -1 == Bx.ins) {
          let xx = Math.min(vx.len, Bx.len);
          gx(Kx, xx, -1), vx.forward(xx), Bx.forward(xx)
        } else if (Bx.ins >= 0 && (vx.ins < 0 || fx == vx.i || 0 == vx.off && (Bx.len < vx.len || Bx.len == vx.len && !Hx))) {
          let xx = Bx.len;
          for (gx(Kx, Bx.ins, -1); xx;) {
            if (++ox > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let Ex = Math.min(vx.len, xx);
            vx.ins >= 0 && fx < vx.i && vx.len <= Ex && (gx(Kx, 0, vx.ins), rx && Vx(rx, Kx, vx.text), fx = vx.i), vx.forward(Ex), xx -= Ex
          }
          Bx.next()
        } else {
          if (!(vx.ins >= 0)) {
            if (vx.done && Bx.done) return rx ? qx.createSet(Kx, rx) : Xx.create(Kx);
            throw new Error("Mismatched change set lengths")
          } {
            let xx = 0,
              Ex = vx.len;
            for (; Ex;) {
              if (++ox > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == Bx.ins) {
                let Hx = Math.min(Ex, Bx.len);
                xx += Hx, Ex -= Hx, Bx.forward(Hx)
              } else {
                if (!(0 == Bx.ins && Bx.len < Ex)) break;
                Ex -= Bx.len, Bx.next()
              }
            }
            gx(Kx, xx, fx < vx.i ? vx.ins : 0), rx && fx < vx.i && Vx(rx, Kx, vx.text), fx = vx.i, vx.forward(vx.len - Ex)
          }
        }
      }
    }

    function yx(xx, Ex) {
      let Hx = [],
        Kx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        rx = new Ux(xx),
        vx = new Ux(Ex),
        Bx = 0;
      for (let ox = !1;;) {
        if (++Bx > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (rx.done && vx.done) return Kx ? qx.createSet(Hx, Kx) : Xx.create(Hx);
        if (0 == rx.ins) gx(Hx, rx.len, 0, ox), rx.next();
        else if (0 != vx.len || vx.done) {
          if (rx.done || vx.done) throw new Error("Mismatched change set lengths");
          {
            let xx = Math.min(rx.len2, vx.len),
              Ex = Hx.length;
            if (-1 == rx.ins) {
              let Ex = -1 == vx.ins ? -1 : vx.off ? 0 : vx.ins;
              gx(Hx, xx, Ex, ox), Kx && Ex && Vx(Kx, Hx, vx.text)
            } else - 1 == vx.ins ? (gx(Hx, rx.off ? 0 : rx.len, xx, ox), Kx && Vx(Kx, Hx, rx.textBit(xx))) : (gx(Hx, rx.off ? 0 : rx.len, vx.off ? 0 : vx.ins, ox), Kx && !vx.off && Vx(Kx, Hx, vx.text));
            ox = (rx.ins > xx || vx.ins >= 0 && vx.len > xx) && (ox || Hx.length > Ex), rx.forward2(xx), vx.forward(xx)
          }
        } else gx(Hx, 0, vx.ins, ox), Kx && Vx(Kx, Hx, vx.text), vx.next()
      }
    }
    class Ux {
      constructor(xx) {
        this.set = xx, this.i = 0, this.next()
      }
      next() {
        let {
          sections: xx
        } = this.set;
        this.i < xx.length ? (this.len = xx[this.i++], this.ins = xx[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
      }
      get done() {
        return -2 == this.ins
      }
      get len2() {
        return this.ins < 0 ? this.len : this.ins
      }
      get text() {
        let {
          inserted: xx
        } = this.set, Ex = this.i - 2 >> 1;
        return Ex >= xx.length ? jx.empty : xx[Ex]
      }
      textBit(xx) {
        let {
          inserted: Ex
        } = this.set, Hx = this.i - 2 >> 1;
        return Hx >= Ex.length && !xx ? jx.empty : Ex[Hx].slice(this.off, null == xx ? void 0 : this.off + xx)
      }
      forward(xx) {
        xx == this.len ? this.next() : (this.len -= xx, this.off += xx)
      }
      forward2(xx) {
        -1 == this.ins ? this.forward(xx) : xx == this.ins ? this.next() : (this.ins -= xx, this.off += xx)
      }
    }
    class kx {
      constructor(xx, Ex, Hx) {
        this.from = xx, this.to = Ex, this.flags = Hx
      }
      get anchor() {
        return 32 & this.flags ? this.to : this.from
      }
      get head() {
        return 32 & this.flags ? this.from : this.to
      }
      get empty() {
        return this.from == this.to
      }
      get assoc() {
        return 8 & this.flags ? -1 : 16 & this.flags ? 1 : 0
      }
      get bidiLevel() {
        let xx = 7 & this.flags;
        return 7 == xx ? null : xx
      }
      get goalColumn() {
        let xx = this.flags >> 6;
        return 16777215 == xx ? void 0 : xx
      }
      map(xx) {
        let Ex, Hx, Kx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? Ex = Hx = xx.mapPos(this.from, Kx) : (Ex = xx.mapPos(this.from, 1), Hx = xx.mapPos(this.to, -1)), Ex == this.from && Hx == this.to ? this : new kx(Ex, Hx, this.flags)
      }
      extend(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx,
          Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (xx <= this.anchor && Ex >= this.anchor) return Mx.range(xx, Ex, void 0, void 0, Hx);
        let Kx = Math.abs(xx - this.anchor) > Math.abs(Ex - this.anchor) ? xx : Ex;
        return Mx.range(this.anchor, Kx, void 0, void 0, Hx)
      }
      eq(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == xx.anchor && this.head == xx.head && this.goalColumn == xx.goalColumn && (!Ex || !this.empty || this.assoc == xx.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(xx) {
        if (!xx || "number" != typeof xx.anchor || "number" != typeof xx.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return Mx.range(xx.anchor, xx.head)
      }
      static create(xx, Ex, Hx) {
        return new kx(xx, Ex, Hx)
      }
    }
    class Mx {
      constructor(xx, Ex) {
        this.Ph = xx, this.mainIndex = Ex
      }
      map(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return xx.empty ? this : Mx.create(this.Ph.map((Hx => Hx.map(xx, Ex))), this.mainIndex)
      }
      eq(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.Ph.length != xx.Ph.length || this.mainIndex != xx.mainIndex) return !1;
        for (let Hx = 0; Hx < this.Ph.length; Hx++)
          if (!this.Ph[Hx].eq(xx.Ph[Hx], Ex)) return !1;
        return !0
      }
      get main() {
        return this.Ph[this.mainIndex]
      }
      asSingle() {
        return 1 == this.Ph.length ? this : new Mx([this.main], 0)
      }
      addRange(xx) {
        let Ex = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return Mx.create([xx].concat(this.Ph), Ex ? 0 : this.mainIndex + 1)
      }
      replaceRange(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          Hx = this.Ph.slice();
        return Hx[Ex] = xx, Mx.create(Hx, this.mainIndex)
      }
      toJSON() {
        return {
          Ph: this.Ph.map((xx => xx.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(xx) {
        if (!xx || !Array.isArray(xx.Ph) || "number" != typeof xx.main || xx.main >= xx.Ph.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new Mx(xx.Ph.map((xx => kx.fromJSON(xx))), xx.main)
      }
      static single(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx;
        return new Mx([Mx.range(xx, Ex)], 0)
      }
      static create(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == xx.length) throw new RangeError("A selection needs at least one range");
        for (let Hx = 0, Kx = 0; Kx < xx.length; Kx++) {
          let rx = xx[Kx];
          if (rx.empty ? rx.from <= Hx : rx.from < Hx) return Mx.normalized(xx.slice(), Ex);
          Hx = rx.to
        }
        return new Mx(xx, Ex)
      }
      static cursor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Hx = arguments.length > 2 ? arguments[2] : void 0,
          Kx = arguments.length > 3 ? arguments[3] : void 0;
        return kx.create(xx, xx, (0 == Ex ? 0 : Ex < 0 ? 8 : 16) | (null == Hx ? 7 : Math.min(6, Hx)) | (null !== Kx && void 0 !== Kx ? Kx : 16777215) << 6)
      }
      static range(xx, Ex, Hx, Kx, rx) {
        let vx = (null !== Hx && void 0 !== Hx ? Hx : 16777215) << 6 | (null == Kx ? 7 : Math.min(6, Kx));
        return rx || xx == Ex || (rx = Ex < xx ? 1 : -1), Ex < xx ? kx.create(Ex, xx, 48 | vx) : kx.create(xx, Ex, (rx ? rx < 0 ? 8 : 16 : 0) | vx)
      }
      static normalized(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Hx = xx[Ex];
        xx.sort(((xx, Ex) => xx.from - Ex.from)), Ex = xx.indexOf(Hx);
        for (let Kx = 1; Kx < xx.length; Kx++) {
          let Hx = xx[Kx],
            rx = xx[Kx - 1];
          if (Hx.empty ? Hx.from <= rx.to : Hx.from < rx.to) {
            let vx = rx.from,
              Bx = Math.max(Hx.to, rx.to);
            Kx <= Ex && Ex--, xx.splice(--Kx, 2, Hx.anchor > Hx.head ? Mx.range(Bx, vx) : Mx.range(vx, Bx))
          }
        }
        return new Mx(xx, Ex)
      }
    }

    function Jx(xx, Ex) {
      for (let Hx of xx.Ph)
        if (Hx.to > Ex) throw new RangeError("Selection points outside of document")
    }
    let ex = 0;
    class mx {
      constructor(xx, Ex, Hx, Kx, rx) {
        this.combine = xx, this.compareInput = Ex, this.compare = Hx, this.isStatic = Kx, this.id = ex++, this.default = xx([]), this.extensions = "function" == typeof rx ? rx(this) : rx
      }
      get reader() {
        return this
      }
      static define() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new mx(xx.combine || (xx => xx), xx.compareInput || ((xx, Ex) => xx === Ex), xx.compare || (xx.combine ? (xx, Ex) => xx === Ex : Lx), !!xx.static, xx.enables)
      }
      of(xx) {
        return new Ox([], this, 0, xx)
      }
      compute(xx, Ex) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new Ox(xx, this, 1, Ex)
      }
      computeN(xx, Ex) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new Ox(xx, this, 2, Ex)
      }
      from(xx, Ex) {
        return Ex || (Ex = xx => xx), this.compute([xx], (Hx => Ex(Hx.field(xx))))
      }
    }

    function Lx(xx, Ex) {
      return xx == Ex || xx.length == Ex.length && xx.every(((xx, Hx) => xx === Ex[Hx]))
    }
    class Ox {
      constructor(xx, Ex, Hx, Kx) {
        this.dependencies = xx, this.facet = Ex, this.type = Hx, this.value = Kx, this.id = ex++
      }
      dynamicSlot(xx) {
        var Ex;
        let Hx = this.value,
          Kx = this.facet.compareInput,
          rx = this.id,
          vx = xx[rx] >> 1,
          Bx = 2 == this.type,
          ox = !1,
          fx = !1,
          cx = [];
        for (let Tx of this.dependencies) "doc" == Tx ? ox = !0 : "selection" == Tx ? fx = !0 : 0 == (1 & (null !== (Ex = xx[Tx.id]) && void 0 !== Ex ? Ex : 1)) && cx.push(xx[Tx.id]);
        return {
          create: xx => (xx.values[vx] = Hx(xx), 1),
          update(xx, Ex) {
            if (ox && Ex.docChanged || fx && (Ex.docChanged || Ex.selection) || ix(xx, cx)) {
              let Ex = Hx(xx);
              if (Bx ? !Wx(Ex, xx.values[vx], Kx) : !Kx(Ex, xx.values[vx])) return xx.values[vx] = Ex, 1
            }
            return 0
          },
          reconfigure: (xx, Ex) => {
            let ox, fx = Ex.config.address[rx];
            if (null != fx) {
              let rx = TE(Ex, fx);
              if (this.dependencies.every((Hx => Hx instanceof mx ? Ex.facet(Hx) === xx.facet(Hx) : !(Hx instanceof Cx) || Ex.field(Hx, !1) == xx.field(Hx, !1))) || (Bx ? Wx(ox = Hx(xx), rx, Kx) : Kx(ox = Hx(xx), rx))) return xx.values[vx] = rx, 0
            } else ox = Hx(xx);
            return xx.values[vx] = ox, 1
          }
        }
      }
    }

    function Wx(xx, Ex, Hx) {
      if (xx.length != Ex.length) return !1;
      for (let Kx = 0; Kx < xx.length; Kx++)
        if (!Hx(xx[Kx], Ex[Kx])) return !1;
      return !0
    }

    function ix(xx, Ex) {
      let Hx = !1;
      for (let Kx of Ex) 1 & cE(xx, Kx) && (Hx = !0);
      return Hx
    }

    function zx(xx, Ex, Hx) {
      let Kx = Hx.map((Ex => xx[Ex.id])),
        rx = Hx.map((xx => xx.type)),
        vx = Kx.filter((xx => !(1 & xx))),
        Bx = xx[Ex.id] >> 1;

      function ox(xx) {
        let Hx = [];
        for (let Ex = 0; Ex < Kx.length; Ex++) {
          let vx = TE(xx, Kx[Ex]);
          if (2 == rx[Ex])
            for (let xx of vx) Hx.push(xx);
          else Hx.push(vx)
        }
        return Ex.combine(Hx)
      }
      return {
        create(xx) {
          for (let Ex of Kx) cE(xx, Ex);
          return xx.values[Bx] = ox(xx), 1
        },
        update(xx, Hx) {
          if (!ix(xx, vx)) return 0;
          let Kx = ox(xx);
          return Ex.compare(Kx, xx.values[Bx]) ? 0 : (xx.values[Bx] = Kx, 1)
        },
        reconfigure(xx, rx) {
          let vx = ix(xx, Kx),
            fx = rx.config.facets[Ex.id],
            cx = rx.facet(Ex);
          if (fx && !vx && Lx(Hx, fx)) return xx.values[Bx] = cx, 0;
          let Tx = ox(xx);
          return Ex.compare(Tx, cx) ? (xx.values[Bx] = cx, 0) : (xx.values[Bx] = Tx, 1)
        }
      }
    }
    const Nx = mx.define({
      static: !0
    });
    class Cx {
      constructor(xx, Ex, Hx, Kx, rx) {
        this.id = xx, this.createF = Ex, this.updateF = Hx, this.compareF = Kx, this.spec = rx, this.provides = void 0
      }
      static define(xx) {
        let Ex = new Cx(ex++, xx.create, xx.update, xx.compare || ((xx, Ex) => xx === Ex), xx);
        return xx.provide && (Ex.provides = xx.provide(Ex)), Ex
      }
      create(xx) {
        let Ex = xx.facet(Nx).find((xx => xx.field == this));
        return ((null === Ex || void 0 === Ex ? void 0 : Ex.create) || this.createF)(xx)
      }
      slot(xx) {
        let Ex = xx[this.id] >> 1;
        return {
          create: xx => (xx.values[Ex] = this.create(xx), 1),
          update: (xx, Hx) => {
            let Kx = xx.values[Ex],
              rx = this.updateF(Kx, Hx);
            return this.compareF(Kx, rx) ? 0 : (xx.values[Ex] = rx, 1)
          },
          reconfigure: (xx, Hx) => {
            let Kx, rx = xx.facet(Nx),
              vx = Hx.facet(Nx);
            return (Kx = rx.find((xx => xx.field == this))) && Kx != vx.find((xx => xx.field == this)) ? (xx.values[Ex] = Kx.create(xx), 1) : null != Hx.config.address[this.id] ? (xx.values[Ex] = Hx.field(this), 0) : (xx.values[Ex] = this.create(xx), 1)
          }
        }
      }
      init(xx) {
        return [this, Nx.of({
          field: this,
          create: xx
        })]
      }
      get extension() {
        return this
      }
    }
    const sx = 4,
      xE = 3,
      EE = 2,
      HE = 1;

    function KE(xx) {
      return Ex => new vE(Ex, xx)
    }
    const rE = {
      highest: KE(0),
      high: KE(HE),
      default: KE(EE),
      low: KE(xE),
      lowest: KE(sx)
    };
    class vE {
      constructor(xx, Ex) {
        this.inner = xx, this.prec = Ex
      }
    }
    class BE {
      of(xx) {
        return new oE(this, xx)
      }
      reconfigure(xx) {
        return BE.reconfigure.of({
          compartment: this,
          extension: xx
        })
      }
      get(xx) {
        return xx.config.compartments.get(this)
      }
    }
    class oE {
      constructor(xx, Ex) {
        this.compartment = xx, this.inner = Ex
      }
    }
    class fE {
      constructor(xx, Ex, Hx, Kx, rx, vx) {
        for (this.base = xx, this.compartments = Ex, this.dynamicSlots = Hx, this.address = Kx, this.staticValues = rx, this.facets = vx, this.statusTemplate = []; this.statusTemplate.length < Hx.length;) this.statusTemplate.push(0)
      }
      staticFacet(xx) {
        let Ex = this.address[xx.id];
        return null == Ex ? xx.default : this.staticValues[Ex >> 1]
      }
      static resolve(xx, Ex, Hx) {
        let Kx = [],
          rx = Object.create(null),
          vx = new Map;
        for (let px of function(xx, Ex, Hx) {
            let Kx = [
                [],
                [],
                [],
                [],
                []
              ],
              rx = new Map;

            function vx(xx, Bx) {
              let ox = rx.get(xx);
              if (null != ox) {
                if (ox <= Bx) return;
                let Ex = Kx[ox].indexOf(xx);
                Ex > -1 && Kx[ox].splice(Ex, 1), xx instanceof oE && Hx.delete(xx.compartment)
              }
              if (rx.set(xx, Bx), Array.isArray(xx))
                for (let Ex of xx) vx(Ex, Bx);
              else if (xx instanceof oE) {
                if (Hx.has(xx.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let Kx = Ex.get(xx.compartment) || xx.inner;
                Hx.set(xx.compartment, Kx), vx(Kx, Bx)
              } else if (xx instanceof vE) vx(xx.inner, xx.prec);
              else if (xx instanceof Cx) Kx[Bx].push(xx), xx.provides && vx(xx.provides, Bx);
              else if (xx instanceof Ox) Kx[Bx].push(xx), xx.facet.extensions && vx(xx.facet.extensions, EE);
              else {
                let Ex = xx.extension;
                if (!Ex) throw new Error(`Unrecognized extension value in extension set (${xx}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                vx(Ex, Bx)
              }
            }
            return vx(xx, EE), Kx.reduce(((xx, Ex) => xx.concat(Ex)))
          }(xx, Ex, vx)) px instanceof Cx ? Kx.push(px) : (rx[px.facet.id] || (rx[px.facet.id] = [])).push(px);
        let Bx = Object.create(null),
          ox = [],
          fx = [];
        for (let px of Kx) Bx[px.id] = fx.length << 1, fx.push((xx => px.slot(xx)));
        let cx = null === Hx || void 0 === Hx ? void 0 : Hx.config.facets;
        for (let px in rx) {
          let xx = rx[px],
            Ex = xx[0].facet,
            Kx = cx && cx[px] || [];
          if (xx.every((xx => 0 == xx.type)))
            if (Bx[Ex.id] = ox.length << 1 | 1, Lx(Kx, xx)) ox.push(Hx.facet(Ex));
            else {
              let Kx = Ex.combine(xx.map((xx => xx.value)));
              ox.push(Hx && Ex.compare(Kx, Hx.facet(Ex)) ? Hx.facet(Ex) : Kx)
            }
          else {
            for (let Ex of xx) 0 == Ex.type ? (Bx[Ex.id] = ox.length << 1 | 1, ox.push(Ex.value)) : (Bx[Ex.id] = fx.length << 1, fx.push((xx => Ex.dynamicSlot(xx))));
            Bx[Ex.id] = fx.length << 1, fx.push((Hx => zx(Hx, Ex, xx)))
          }
        }
        let Tx = fx.map((xx => xx(Bx)));
        return new fE(xx, vx, Tx, Bx, ox, rx)
      }
    }

    function cE(xx, Ex) {
      if (1 & Ex) return 2;
      let Hx = Ex >> 1,
        Kx = xx.status[Hx];
      if (4 == Kx) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & Kx) return Kx;
      xx.status[Hx] = 4;
      let rx = xx.computeSlot(xx, xx.config.dynamicSlots[Hx]);
      return xx.status[Hx] = 2 | rx
    }

    function TE(xx, Ex) {
      return 1 & Ex ? xx.config.staticValues[Ex >> 1] : xx.values[Ex >> 1]
    }
    const pE = mx.define(),
      hE = mx.define({
        combine: xx => xx.some((xx => xx)),
        static: !0
      }),
      PE = mx.define({
        combine: xx => xx.length ? xx[0] : void 0,
        static: !0
      }),
      ZE = mx.define(),
      jE = mx.define(),
      YE = mx.define(),
      SE = mx.define({
        combine: xx => !!xx.length && xx[0]
      });
    class dE {
      constructor(xx, Ex) {
        this.type = xx, this.value = Ex
      }
      static define() {
        return new GE
      }
    }
    class GE {
      of(xx) {
        return new dE(this, xx)
      }
    }
    class uE {
      constructor(xx) {
        this.map = xx
      }
      of(xx) {
        return new aE(this, xx)
      }
    }
    class aE {
      constructor(xx, Ex) {
        this.type = xx, this.value = Ex
      }
      map(xx) {
        let Ex = this.type.map(this.value, xx);
        return void 0 === Ex ? void 0 : Ex == this.value ? this : new aE(this.type, Ex)
      }
      is(xx) {
        return this.type == xx
      }
      static define() {
        return new uE((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (xx => xx))
      }
      static mapEffects(xx, Ex) {
        if (!xx.length) return xx;
        let Hx = [];
        for (let Kx of xx) {
          let xx = Kx.map(Ex);
          xx && Hx.push(xx)
        }
        return Hx
      }
    }
    aE.reconfigure = aE.define(), aE.appendConfig = aE.define();
    class RE {
      constructor(xx, Ex, Hx, Kx, rx, vx) {
        this.startState = xx, this.changes = Ex, this.selection = Hx, this.effects = Kx, this.annotations = rx, this.scrollIntoView = vx, this._doc = null, this._state = null, Hx && Jx(Hx, Ex.newLength), rx.some((xx => xx.type == RE.time)) || (this.annotations = rx.concat(RE.time.of(Date.now())))
      }
      static create(xx, Ex, Hx, Kx, rx, vx) {
        return new RE(xx, Ex, Hx, Kx, rx, vx)
      }
      get newDoc() {
        return this._doc || (this._doc = this.changes.apply(this.startState.doc))
      }
      get newSelection() {
        return this.selection || this.startState.selection.map(this.changes)
      }
      get state() {
        return this._state || this.startState.applyTransaction(this), this._state
      }
      annotation(xx) {
        for (let Ex of this.annotations)
          if (Ex.type == xx) return Ex.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(xx) {
        let Ex = this.annotation(RE.userEvent);
        return !(!Ex || !(Ex == xx || Ex.length > xx.length && Ex.slice(0, xx.length) == xx && "." == Ex[xx.length]))
      }
    }

    function tE(xx, Ex) {
      let Hx = [];
      for (let Kx = 0, rx = 0;;) {
        let vx, Bx;
        if (Kx < xx.length && (rx == Ex.length || Ex[rx] >= xx[Kx])) vx = xx[Kx++], Bx = xx[Kx++];
        else {
          if (!(rx < Ex.length)) return Hx;
          vx = Ex[rx++], Bx = Ex[rx++]
        }!Hx.length || Hx[Hx.length - 1] < vx ? Hx.push(vx, Bx) : Hx[Hx.length - 1] < Bx && (Hx[Hx.length - 1] = Bx)
      }
    }

    function AE(xx, Ex, Hx) {
      var Kx;
      let rx, vx, Bx;
      return Hx ? (rx = Ex.changes, vx = qx.empty(Ex.changes.length), Bx = xx.changes.compose(Ex.changes)) : (rx = Ex.changes.map(xx.changes), vx = xx.changes.mapDesc(Ex.changes, !0), Bx = xx.changes.compose(rx)), {
        changes: Bx,
        selection: Ex.selection ? Ex.selection.map(vx) : null === (Kx = xx.selection) || void 0 === Kx ? void 0 : Kx.map(rx),
        effects: aE.mapEffects(xx.effects, rx).concat(aE.mapEffects(Ex.effects, vx)),
        annotations: xx.annotations.length ? xx.annotations.concat(Ex.annotations) : Ex.annotations,
        scrollIntoView: xx.scrollIntoView || Ex.scrollIntoView
      }
    }

    function bE(xx, Ex, Hx) {
      let Kx = Ex.selection,
        rx = wE(Ex.annotations);
      return Ex.userEvent && (rx = rx.concat(RE.userEvent.of(Ex.userEvent))), {
        changes: Ex.changes instanceof qx ? Ex.changes : qx.of(Ex.changes || [], Hx, xx.facet(PE)),
        selection: Kx && (Kx instanceof Mx ? Kx : Mx.single(Kx.anchor, Kx.head)),
        effects: wE(Ex.effects),
        annotations: rx,
        scrollIntoView: !!Ex.scrollIntoView
      }
    }

    function QE(xx, Ex, Hx) {
      let Kx = bE(xx, Ex.length ? Ex[0] : {}, xx.doc.length);
      Ex.length && !1 === Ex[0].filter && (Hx = !1);
      for (let vx = 1; vx < Ex.length; vx++) {
        !1 === Ex[vx].filter && (Hx = !1);
        let rx = !!Ex[vx].sequential;
        Kx = AE(Kx, bE(xx, Ex[vx], rx ? Kx.changes.newLength : xx.doc.length), rx)
      }
      let rx = RE.create(xx, Kx.changes, Kx.selection, Kx.effects, Kx.annotations, Kx.scrollIntoView);
      return function(xx) {
        let Ex = xx.startState,
          Hx = Ex.facet(YE),
          Kx = xx;
        for (let rx = Hx.length - 1; rx >= 0; rx--) {
          let vx = Hx[rx](xx);
          vx && Object.keys(vx).length && (Kx = AE(Kx, bE(Ex, vx, xx.changes.newLength), !0))
        }
        return Kx == xx ? xx : RE.create(Ex, xx.changes, xx.selection, Kx.effects, Kx.annotations, Kx.scrollIntoView)
      }(Hx ? function(xx) {
        let Ex = xx.startState,
          Hx = !0;
        for (let rx of Ex.facet(ZE)) {
          let Ex = rx(xx);
          if (!1 === Ex) {
            Hx = !1;
            break
          }
          Array.isArray(Ex) && (Hx = !0 === Hx ? Ex : tE(Hx, Ex))
        }
        if (!0 !== Hx) {
          let Kx, rx;
          if (!1 === Hx) rx = xx.changes.invertedDesc, Kx = qx.empty(Ex.doc.length);
          else {
            let Ex = xx.changes.filter(Hx);
            Kx = Ex.changes, rx = Ex.filtered.mapDesc(Ex.changes).invertedDesc
          }
          xx = RE.create(Ex, Kx, xx.selection && xx.selection.map(rx), aE.mapEffects(xx.effects, rx), xx.annotations, xx.scrollIntoView)
        }
        let Kx = Ex.facet(jE);
        for (let rx = Kx.length - 1; rx >= 0; rx--) {
          let Hx = Kx[rx](xx);
          xx = Hx instanceof RE ? Hx : Array.isArray(Hx) && 1 == Hx.length && Hx[0] instanceof RE ? Hx[0] : QE(Ex, wE(Hx), !1)
        }
        return xx
      }(rx) : rx)
    }
    RE.time = dE.define(), RE.userEvent = dE.define(), RE.addToHistory = dE.define(), RE.remote = dE.define();
    const nE = [];

    function wE(xx) {
      return null == xx ? nE : Array.isArray(xx) ? xx : [xx]
    }
    var DE = function(xx) {
      return xx[xx.Word = 0] = "Word", xx[xx.Space = 1] = "Space", xx[xx.Other = 2] = "Other", xx
    }(DE || (DE = {}));
    const FE = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let XE;
    try {
      XE = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (HH) {}

    function qE(xx) {
      return Ex => {
        if (!/\S/.test(Ex)) return DE.Space;
        if (function(xx) {
            if (XE) return XE.test(xx);
            for (let Ex = 0; Ex < xx.length; Ex++) {
              let Hx = xx[Ex];
              if (/\w/.test(Hx) || Hx > "\x80" && (Hx.toUpperCase() != Hx.toLowerCase() || FE.test(Hx))) return !0
            }
            return !1
          }(Ex)) return DE.Word;
        for (let Hx = 0; Hx < xx.length; Hx++)
          if (Ex.indexOf(xx[Hx]) > -1) return DE.Word;
        return DE.Other
      }
    }
    class gE {
      constructor(xx, Ex, Hx, Kx, rx, vx) {
        this.config = xx, this.doc = Ex, this.selection = Hx, this.values = Kx, this.status = xx.statusTemplate.slice(), this.computeSlot = rx, vx && (vx._state = this);
        for (let Bx = 0; Bx < this.config.dynamicSlots.length; Bx++) cE(this, Bx << 1);
        this.computeSlot = null
      }
      field(xx) {
        let Ex = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Hx = this.config.address[xx.id];
        if (null != Hx) return cE(this, Hx), TE(this, Hx);
        if (Ex) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
        return QE(this, Ex, !0)
      }
      applyTransaction(xx) {
        let Ex, Hx = this.config,
          {
            base: Kx,
            compartments: rx
          } = Hx;
        for (let Bx of xx.effects) Bx.is(BE.reconfigure) ? (Hx && (rx = new Map, Hx.compartments.forEach(((xx, Ex) => rx.set(Ex, xx))), Hx = null), rx.set(Bx.value.compartment, Bx.value.extension)) : Bx.is(aE.reconfigure) ? (Hx = null, Kx = Bx.value) : Bx.is(aE.appendConfig) && (Hx = null, Kx = wE(Kx).concat(Bx.value));
        if (Hx) Ex = xx.startState.values.slice();
        else {
          Hx = fE.resolve(Kx, rx, this), Ex = new gE(Hx, this.doc, this.selection, Hx.dynamicSlots.map((() => null)), ((xx, Ex) => Ex.reconfigure(xx, this)), null).values
        }
        let vx = xx.startState.facet(hE) ? xx.newSelection : xx.newSelection.asSingle();
        new gE(Hx, xx.newDoc, vx, Ex, ((Ex, Hx) => Hx.update(Ex, xx)), xx)
      }
      replaceSelection(xx) {
        return "string" == typeof xx && (xx = this.toText(xx)), this.changeByRange((Ex => ({
          changes: {
            from: Ex.from,
            to: Ex.to,
            insert: xx
          },
          range: Mx.cursor(Ex.from + xx.length)
        })))
      }
      changeByRange(xx) {
        let Ex = this.selection,
          Hx = xx(Ex.Ph[0]),
          Kx = this.changes(Hx.changes),
          rx = [Hx.range],
          vx = wE(Hx.effects);
        for (let Bx = 1; Bx < Ex.Ph.length; Bx++) {
          let Hx = xx(Ex.Ph[Bx]),
            ox = this.changes(Hx.changes),
            fx = ox.map(Kx);
          for (let xx = 0; xx < Bx; xx++) rx[xx] = rx[xx].map(fx);
          let cx = Kx.mapDesc(ox, !0);
          rx.push(Hx.range.map(cx)), Kx = Kx.compose(fx), vx = aE.mapEffects(vx, fx).concat(aE.mapEffects(wE(Hx.effects), cx))
        }
        return {
          changes: Kx,
          selection: Mx.create(rx, Ex.mainIndex),
          effects: vx
        }
      }
      changes() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return xx instanceof qx ? xx : qx.of(xx, this.doc.length, this.facet(gE.lineSeparator))
      }
      toText(xx) {
        return jx.of(xx.split(this.facet(gE.lineSeparator) || Dx))
      }
      sliceDoc() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(xx, Ex, this.lineBreak)
      }
      facet(xx) {
        let Ex = this.config.address[xx.id];
        return null == Ex ? xx.default : (cE(this, Ex), TE(this, Ex))
      }
      toJSON(xx) {
        let Ex = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (xx)
          for (let Hx in xx) {
            let Kx = xx[Hx];
            Kx instanceof Cx && null != this.config.address[Kx.id] && (Ex[Hx] = Kx.spec.toJSON(this.field(xx[Hx]), this))
          }
        return Ex
      }
      static fromJSON(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Hx = arguments.length > 2 ? arguments[2] : void 0;
        if (!xx || "string" != typeof xx.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let Kx = [];
        if (Hx)
          for (let rx in Hx)
            if (Object.prototype.hasOwnProperty.call(xx, rx)) {
              let Ex = Hx[rx],
                vx = xx[rx];
              Kx.push(Ex.init((xx => Ex.spec.fromJSON(vx, xx))))
            } return gE.create({
          doc: xx.doc,
          selection: Mx.fromJSON(xx.selection),
          extensions: Ex.extensions ? Kx.concat([Ex.extensions]) : Kx
        })
      }
      static create() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          Ex = fE.resolve(xx.extensions || [], new Map),
          Hx = xx.doc instanceof jx ? xx.doc : jx.of((xx.doc || "").split(Ex.staticFacet(gE.lineSeparator) || Dx)),
          Kx = xx.selection ? xx.selection instanceof Mx ? xx.selection : Mx.single(xx.selection.anchor, xx.selection.head) : Mx.single(0);
        return Jx(Kx, Hx.length), Ex.staticFacet(hE) || (Kx = Kx.asSingle()), new gE(Ex, Hx, Kx, Ex.dynamicSlots.map((() => null)), ((xx, Ex) => Ex.create(xx)), null)
      }
      get tabSize() {
        return this.facet(gE.tabSize)
      }
      get lineBreak() {
        return this.facet(gE.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(SE)
      }
      phrase(xx) {
        for (var Ex = arguments.length, Hx = new Array(Ex > 1 ? Ex - 1 : 0), Kx = 1; Kx < Ex; Kx++) Hx[Kx - 1] = arguments[Kx];
        for (let rx of this.facet(gE.phrases))
          if (Object.prototype.hasOwnProperty.call(rx, xx)) {
            xx = rx[xx];
            break
          } return Hx.length && (xx = xx.replace(/\$(\$|\d*)/g, ((xx, Ex) => {
          if ("$" == Ex) return "$";
          let Kx = +(Ex || 1);
          return !Kx || Kx > Hx.length ? xx : Hx[Kx - 1]
        }))), xx
      }
      languageDataAt(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          Kx = [];
        for (let rx of this.facet(pE))
          for (let vx of rx(this, Ex, Hx)) Object.prototype.hasOwnProperty.call(vx, xx) && Kx.push(vx[xx]);
        return Kx
      }
      charCategorizer(xx) {
        let Ex = this.languageDataAt("wordChars", xx);
        return qE(Ex.length ? Ex[0] : "")
      }
      wordAt(xx) {
        let {
          text: Ex,
          from: Hx,
          length: Kx
        } = this.doc.lineAt(xx), rx = this.charCategorizer(xx), vx = xx - Hx, Bx = xx - Hx;
        for (; vx > 0;) {
          let xx = bx(Ex, vx, !1);
          if (rx(Ex.slice(xx, vx)) != DE.Word) break;
          vx = xx
        }
        for (; Bx < Kx;) {
          let xx = bx(Ex, Bx);
          if (rx(Ex.slice(Bx, xx)) != DE.Word) break;
          Bx = xx
        }
        return vx == Bx ? null : Mx.range(vx + Hx, Bx + Hx)
      }
    }

    function VE(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        Kx = {};
      for (let rx of xx)
        for (let xx of Object.keys(rx)) {
          let Ex = rx[xx],
            vx = Kx[xx];
          if (void 0 === vx) Kx[xx] = Ex;
          else if (vx === Ex || void 0 === Ex);
          else {
            if (!Object.hasOwnProperty.call(Hx, xx)) throw new Error("Config merge conflict for field " + xx);
            Kx[xx] = Hx[xx](vx, Ex)
          }
        }
      for (let rx in Ex) void 0 === Kx[rx] && (Kx[rx] = Ex[rx]);
      return Kx
    }
    gE.allowMultipleSelections = hE, gE.tabSize = mx.define({
      combine: xx => xx.length ? xx[0] : 4
    }), gE.lineSeparator = PE, gE.readOnly = SE, gE.phrases = mx.define({
      compare(xx, Ex) {
        let Hx = Object.keys(xx),
          Kx = Object.keys(Ex);
        return Hx.length == Kx.length && Hx.every((Hx => xx[Hx] == Ex[Hx]))
      }
    }), gE.languageData = pE, gE.changeFilter = ZE, gE.transactionFilter = jE, gE.transactionExtender = YE, BE.reconfigure = aE.define();
    class IE {
      eq(xx) {
        return this == xx
      }
      range(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx;
        return yE.create(xx, Ex, this)
      }
    }

    function lE(xx, Ex) {
      return xx == Ex || xx.constructor == Ex.constructor && xx.eq(Ex)
    }
    IE.prototype.startSide = IE.prototype.endSide = 0, IE.prototype.point = !1, IE.prototype.mapMode = Fx.TrackDel;
    class yE {
      constructor(xx, Ex, Hx) {
        this.from = xx, this.to = Ex, this.value = Hx
      }
      static create(xx, Ex, Hx) {
        return new yE(xx, Ex, Hx)
      }
    }

    function UE(xx, Ex) {
      return xx.from - Ex.from || xx.value.startSide - Ex.value.startSide
    }
    class kE {
      constructor(xx, Ex, Hx, Kx) {
        this.from = xx, this.to = Ex, this.value = Hx, this.pHx = Kx
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(xx, Ex, Hx) {
        let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          rx = Hx ? this.to : this.from;
        for (let vx = Kx, Bx = rx.length;;) {
          if (vx == Bx) return vx;
          let Kx = vx + Bx >> 1,
            ox = rx[Kx] - xx || (Hx ? this.value[Kx].endSide : this.value[Kx].startSide) - Ex;
          if (Kx == vx) return ox >= 0 ? vx : Bx;
          ox >= 0 ? Bx = Kx : vx = Kx + 1
        }
      }
      between(xx, Ex, Hx, Kx) {
        for (let rx = this.findIndex(Ex, -1e9, !0), vx = this.findIndex(Hx, 1e9, !1, rx); rx < vx; rx++)
          if (!1 === Kx(this.from[rx] + xx, this.to[rx] + xx, this.value[rx])) return !1
      }
      map(xx, Ex) {
        let Hx = [],
          Kx = [],
          rx = [],
          vx = -1,
          Bx = -1;
        for (let ox = 0; ox < this.value.length; ox++) {
          let fx, cx, Tx = this.value[ox],
            px = this.from[ox] + xx,
            hx = this.to[ox] + xx;
          if (px == hx) {
            let xx = Ex.mapPos(px, Tx.startSide, Tx.mapMode);
            if (null == xx) continue;
            if (fx = cx = xx, Tx.startSide != Tx.endSide && (cx = Ex.mapPos(px, Tx.endSide), cx < fx)) continue
          } else if (fx = Ex.mapPos(px, Tx.startSide), cx = Ex.mapPos(hx, Tx.endSide), fx > cx || fx == cx && Tx.startSide > 0 && Tx.endSide <= 0) continue;
          (cx - fx || Tx.endSide - Tx.startSide) < 0 || (vx < 0 && (vx = fx), Tx.point && (Bx = Math.max(Bx, cx - fx)), Hx.push(Tx), Kx.push(fx - vx), rx.push(cx - vx))
        }
        return {
          mapped: Hx.length ? new kE(Kx, rx, Hx, Bx) : null,
          pos: vx
        }
      }
    }
    class ME {
      constructor(xx, Ex, Hx, Kx) {
        this.chunkPos = xx, this.chunk = Ex, this.nextLayer = Hx, this.pHx = Kx
      }
      static create(xx, Ex, Hx, Kx) {
        return new ME(xx, Ex, Hx, Kx)
      }
      get length() {
        let xx = this.chunk.length - 1;
        return xx < 0 ? 0 : Math.max(this.chunkEnd(xx), this.nextLayer.length)
      }
      get size() {
        if (this.kp) return 0;
        let xx = this.nextLayer.size;
        for (let Ex of this.chunk) xx += Ex.value.length;
        return xx
      }
      chunkEnd(xx) {
        return this.chunkPos[xx] + this.chunk[xx].length
      }
      update(xx) {
        let {
          add: Ex = [],
          sort: Hx = !1,
          filterFrom: Kx = 0,
          filterTo: rx = this.length
        } = xx, vx = xx.filter;
        if (0 == Ex.length && !vx) return this;
        if (Hx && (Ex = Ex.slice().sort(UE)), this.kp) return Ex.length ? ME.of(Ex) : this;
        let Bx = new mE(this, null, -1).goto(0),
          ox = 0,
          fx = [],
          cx = new JE;
        for (; Bx.value || ox < Ex.length;)
          if (ox < Ex.length && (Bx.from - Ex[ox].from || Bx.startSide - Ex[ox].value.startSide) >= 0) {
            let xx = Ex[ox++];
            cx.addInner(xx.from, xx.to, xx.value) || fx.push(xx)
          } else 1 == Bx.rangeIndex && Bx.chunkIndex < this.chunk.length && (ox == Ex.length || this.chunkEnd(Bx.chunkIndex) < Ex[ox].from) && (!vx || Kx > this.chunkEnd(Bx.chunkIndex) || rx < this.chunkPos[Bx.chunkIndex]) && cx.addChunk(this.chunkPos[Bx.chunkIndex], this.chunk[Bx.chunkIndex]) ? Bx.nextChunk() : ((!vx || Kx > Bx.to || rx < Bx.from || vx(Bx.from, Bx.to, Bx.value)) && (cx.addInner(Bx.from, Bx.to, Bx.value) || fx.push(yE.create(Bx.from, Bx.to, Bx.value))), Bx.next());
        return cx.finishInner(this.nextLayer.kp && !fx.length ? ME.empty : this.nextLayer.update({
          add: fx,
          filter: vx,
          filterFrom: Kx,
          filterTo: rx
        }))
      }
      map(xx) {
        if (xx.empty || this.kp) return this;
        let Ex = [],
          Hx = [],
          Kx = -1;
        for (let vx = 0; vx < this.chunk.length; vx++) {
          let rx = this.chunkPos[vx],
            Bx = this.chunk[vx],
            ox = xx.touchesRange(rx, rx + Bx.length);
          if (!1 === ox) Kx = Math.max(Kx, Bx.pHx), Ex.push(Bx), Hx.push(xx.mapPos(rx));
          else if (!0 === ox) {
            let {
              mapped: vx,
              pos: ox
            } = Bx.map(rx, xx);
            vx && (Kx = Math.max(Kx, vx.pHx), Ex.push(vx), Hx.push(ox))
          }
        }
        let rx = this.nextLayer.map(xx);
        return 0 == Ex.length ? rx : new ME(Hx, Ex, rx || ME.empty, Kx)
      }
      between(xx, Ex, Hx) {
        if (!this.kp) {
          for (let Kx = 0; Kx < this.chunk.length; Kx++) {
            let rx = this.chunkPos[Kx],
              vx = this.chunk[Kx];
            if (Ex >= rx && xx <= rx + vx.length && !1 === vx.between(rx, xx - rx, Ex - rx, Hx)) return
          }
          this.nextLayer.between(xx, Ex, Hx)
        }
      }
      iter() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return LE.from([this]).goto(xx)
      }
      get kp() {
        return this.nextLayer == this
      }
      static iter(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return LE.from(xx).goto(Ex)
      }
      static compare(xx, Ex, Hx, Kx) {
        let rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          vx = xx.filter((xx => xx.pHx > 0 || !xx.kp && xx.pHx >= rx)),
          Bx = Ex.filter((xx => xx.pHx > 0 || !xx.kp && xx.pHx >= rx)),
          ox = eE(vx, Bx, Hx),
          fx = new WE(vx, ox, rx),
          cx = new WE(Bx, ox, rx);
        Hx.iterGaps(((xx, Ex, Hx) => iE(fx, xx, cx, Ex, Hx, Kx))), Hx.empty && 0 == Hx.length && iE(fx, 0, cx, 0, 0, Kx)
      }
      static eq(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Kx = arguments.length > 3 ? arguments[3] : void 0;
        null == Kx && (Kx = 999999999);
        let rx = xx.filter((xx => !xx.kp && Ex.indexOf(xx) < 0)),
          vx = Ex.filter((Ex => !Ex.kp && xx.indexOf(Ex) < 0));
        if (rx.length != vx.length) return !1;
        if (!rx.length) return !0;
        let Bx = eE(rx, vx),
          ox = new WE(rx, Bx, 0).goto(Hx),
          fx = new WE(vx, Bx, 0).goto(Hx);
        for (;;) {
          if (ox.to != fx.to || !zE(ox.active, fx.active) || ox.point && (!fx.point || !lE(ox.point, fx.point))) return !1;
          if (ox.to > Kx) return !0;
          ox.next(), fx.next()
        }
      }
      static spans(xx, Ex, Hx, Kx) {
        let rx = new WE(xx, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(Ex),
          vx = Ex,
          Bx = rx.openStart;
        for (;;) {
          let xx = Math.min(rx.to, Hx);
          if (rx.point) {
            let Hx = rx.activeForPoint(rx.to),
              ox = rx.pointFrom < Ex ? Hx.length + 1 : rx.point.startSide < 0 ? Hx.length : Math.min(Hx.length, Bx);
            Kx.point(vx, xx, rx.point, Hx, ox, rx.pointRank), Bx = Math.min(rx.openEnd(xx), Hx.length)
          } else xx > vx && (Kx.span(vx, xx, rx.active, Bx), Bx = rx.openEnd(xx));
          if (rx.to > Hx) return Bx + (rx.point && rx.to > Hx ? 1 : 0);
          vx = rx.to, rx.next()
        }
      }
      static of (xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Hx = new JE;
        for (let Kx of xx instanceof yE ? [xx] : Ex ? function(xx) {
            if (xx.length > 1)
              for (let Ex = xx[0], Hx = 1; Hx < xx.length; Hx++) {
                let Kx = xx[Hx];
                if (UE(Ex, Kx) > 0) return xx.slice().sort(UE);
                Ex = Kx
              }
            return xx
          }(xx) : xx) Hx.add(Kx.from, Kx.to, Kx.value);
        return Hx.finish()
      }
      static join(xx) {
        if (!xx.length) return ME.empty;
        let Ex = xx[xx.length - 1];
        for (let Hx = xx.length - 2; Hx >= 0; Hx--)
          for (let Kx = xx[Hx]; Kx != ME.empty; Kx = Kx.nextLayer) Ex = new ME(Kx.chunkPos, Kx.chunk, Ex, Math.max(Kx.pHx, Ex.pHx));
        return Ex
      }
    }
    ME.empty = new ME([], [], null, -1), ME.empty.nextLayer = ME.empty;
    class JE {
      finishChunk(xx) {
        this.chunks.push(new kE(this.from, this.to, this.value, this.pHx)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.pHx), this.pHx = -1, xx && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.pHx = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(xx, Ex, Hx) {
        this.addInner(xx, Ex, Hx) || (this.nextLayer || (this.nextLayer = new JE)).add(xx, Ex, Hx)
      }
      addInner(xx, Ex, Hx) {
        let Kx = xx - this.lastTo || Hx.startSide - this.last.endSide;
        if (Kx <= 0 && (xx - this.lastFrom || Hx.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(Kx < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = xx), this.from.push(xx - this.chunkStart), this.to.push(Ex - this.chunkStart), this.last = Hx, this.lastFrom = xx, this.lastTo = Ex, this.value.push(Hx), Hx.point && (this.pHx = Math.max(this.pHx, Ex - xx)), !0)
      }
      addChunk(xx, Ex) {
        if ((xx - this.lastTo || Ex.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, Ex.pHx), this.chunks.push(Ex), this.chunkPos.push(xx);
        let Hx = Ex.value.length - 1;
        return this.last = Ex.value[Hx], this.lastFrom = Ex.from[Hx] + xx, this.lastTo = Ex.to[Hx] + xx, !0
      }
      finish() {
        return this.finishInner(ME.empty)
      }
      finishInner(xx) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return xx;
        let Ex = ME.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(xx) : xx, this.setMaxPoint);
        return this.from = null, Ex
      }
    }

    function eE(xx, Ex, Hx) {
      let Kx = new Map;
      for (let vx of xx)
        for (let xx = 0; xx < vx.chunk.length; xx++) vx.chunk[xx].pHx <= 0 && Kx.set(vx.chunk[xx], vx.chunkPos[xx]);
      let rx = new Set;
      for (let vx of Ex)
        for (let xx = 0; xx < vx.chunk.length; xx++) {
          let Ex = Kx.get(vx.chunk[xx]);
          null == Ex || (Hx ? Hx.mapPos(Ex) : Ex) != vx.chunkPos[xx] || (null === Hx || void 0 === Hx ? void 0 : Hx.touchesRange(Ex, Ex + vx.chunk[xx].length)) || rx.add(vx.chunk[xx])
        }
      return rx
    }
    class mE {
      constructor(xx, Ex, Hx) {
        let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = xx, this.skip = Ex, this.hHx = Hx, this.rank = Kx
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(xx, Ex, !1), this
      }
      gotoInner(xx, Ex, Hx) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let Ex = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(Ex) || this.layer.chunkEnd(this.chunkIndex) < xx || Ex.pHx < this.hHx)) break;
          this.chunkIndex++, Hx = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let Kx = this.layer.chunk[this.chunkIndex].findIndex(xx - this.layer.chunkPos[this.chunkIndex], Ex, !0);
          (!Hx || this.rangeIndex < Kx) && this.setRangeIndex(Kx)
        }
        this.next()
      }
      forward(xx, Ex) {
        (this.to - xx || this.endSide - Ex) < 0 && this.gotoInner(xx, Ex, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let xx = this.layer.chunkPos[this.chunkIndex],
              Ex = this.layer.chunk[this.chunkIndex],
              Hx = xx + Ex.from[this.rangeIndex];
            if (this.from = Hx, this.to = xx + Ex.to[this.rangeIndex], this.value = Ex.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.hHx < 0 || this.value.point && this.to - this.from >= this.hHx) break
          }
        }
      }
      setRangeIndex(xx) {
        if (xx == this.layer.chunk[this.chunkIndex].value.length) {
          if (this.chunkIndex++, this.skip)
            for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
          this.rangeIndex = 0
        } else this.rangeIndex = xx
      }
      nextChunk() {
        this.chunkIndex++, this.rangeIndex = 0, this.next()
      }
      compare(xx) {
        return this.from - xx.from || this.startSide - xx.startSide || this.rank - xx.rank || this.to - xx.to || this.endSide - xx.endSide
      }
    }
    class LE {
      constructor(xx) {
        this.heap = xx
      }
      static from(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          Kx = [];
        for (let rx = 0; rx < xx.length; rx++)
          for (let vx = xx[rx]; !vx.kp; vx = vx.nextLayer) vx.pHx >= Hx && Kx.push(new mE(vx, Ex, Hx, rx));
        return 1 == Kx.length ? Kx[0] : new LE(Kx)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let Hx of this.heap) Hx.goto(xx, Ex);
        for (let Hx = this.heap.length >> 1; Hx >= 0; Hx--) OE(this.heap, Hx);
        return this.next(), this
      }
      forward(xx, Ex) {
        for (let Hx of this.heap) Hx.forward(xx, Ex);
        for (let Hx = this.heap.length >> 1; Hx >= 0; Hx--) OE(this.heap, Hx);
        (this.to - xx || this.value.endSide - Ex) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let xx = this.heap[0];
          this.from = xx.from, this.to = xx.to, this.value = xx.value, this.rank = xx.rank, xx.value && xx.next(), OE(this.heap, 0)
        }
      }
    }

    function OE(xx, Ex) {
      for (let Hx = xx[Ex];;) {
        let Kx = 1 + (Ex << 1);
        if (Kx >= xx.length) break;
        let rx = xx[Kx];
        if (Kx + 1 < xx.length && rx.compare(xx[Kx + 1]) >= 0 && (rx = xx[Kx + 1], Kx++), Hx.compare(rx) < 0) break;
        xx[Kx] = Hx, xx[Ex] = rx, Ex = Kx
      }
    }
    class WE {
      constructor(xx, Ex, Hx) {
        this.hHx = Hx, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = LE.from(xx, Ex, Hx)
      }
      goto(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(xx, Ex), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = xx, this.endSide = Ex, this.openStart = -1, this.next(), this
      }
      forward(xx, Ex) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - xx || this.active[this.minActive].endSide - Ex) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(xx, Ex)
      }
      removeActive(xx) {
        NE(this.active, xx), NE(this.activeTo, xx), NE(this.activeRank, xx), this.minActive = sE(this.active, this.activeTo)
      }
      addActive(xx) {
        let Ex = 0,
          {
            value: Hx,
            to: Kx,
            rank: rx
          } = this.cursor;
        for (; Ex < this.activeRank.length && (rx - this.activeRank[Ex] || Kx - this.activeTo[Ex]) > 0;) Ex++;
        CE(this.active, Ex, Hx), CE(this.activeTo, Ex, Kx), CE(this.activeRank, Ex, rx), xx && CE(xx, Ex, this.cursor.from), this.minActive = sE(this.active, this.activeTo)
      }
      next() {
        let xx = this.to,
          Ex = this.point;
        this.point = null;
        let Hx = this.openStart < 0 ? [] : null;
        for (;;) {
          let Kx = this.minActive;
          if (Kx > -1 && (this.activeTo[Kx] - this.cursor.from || this.active[Kx].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[Kx] > xx) {
              this.to = this.activeTo[Kx], this.endSide = this.active[Kx].endSide;
              break
            }
            this.removeActive(Kx), Hx && NE(Hx, Kx)
          } else {
            if (!this.cursor.value) {
              this.to = this.endSide = 1e9;
              break
            }
            if (this.cursor.from > xx) {
              this.to = this.cursor.from, this.endSide = this.cursor.startSide;
              break
            } {
              let xx = this.cursor.value;
              if (xx.point) {
                if (!(Ex && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = xx, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = xx.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(Hx), this.cursor.next()
            }
          }
        }
        if (Hx) {
          this.openStart = 0;
          for (let Ex = Hx.length - 1; Ex >= 0 && Hx[Ex] < xx; Ex--) this.openStart++
        }
      }
      activeForPoint(xx) {
        if (!this.active.length) return this.active;
        let Ex = [];
        for (let Hx = this.active.length - 1; Hx >= 0 && !(this.activeRank[Hx] < this.pointRank); Hx--)(this.activeTo[Hx] > xx || this.activeTo[Hx] == xx && this.active[Hx].endSide >= this.point.endSide) && Ex.push(this.active[Hx]);
        return Ex.reverse()
      }
      openEnd(xx) {
        let Ex = 0;
        for (let Hx = this.activeTo.length - 1; Hx >= 0 && this.activeTo[Hx] > xx; Hx--) Ex++;
        return Ex
      }
    }

    function iE(xx, Ex, Hx, Kx, rx, vx) {
      xx.goto(Ex), Hx.goto(Kx);
      let Bx = Kx + rx,
        ox = Kx,
        fx = Kx - Ex,
        cx = !!vx.boundChange;
      for (let Tx = !1;;) {
        let Ex = xx.to + fx - Hx.to,
          Kx = Ex || xx.endSide - Hx.endSide,
          rx = Kx < 0 ? xx.to + fx : Hx.to,
          px = Math.min(rx, Bx);
        if (xx.point || Hx.point ? (xx.point && Hx.point && lE(xx.point, Hx.point) && zE(xx.activeForPoint(xx.to), Hx.activeForPoint(Hx.to)) || vx.comparePoint(ox, px, xx.point, Hx.point), Tx = !1) : (Tx && vx.boundChange(ox), px > ox && !zE(xx.active, Hx.active) && vx.compareRange(ox, px, xx.active, Hx.active), cx && px < Bx && (Ex || xx.openEnd(rx) != Hx.openEnd(rx)) && (Tx = !0)), rx > Bx) break;
        ox = rx, Kx <= 0 && xx.next(), Kx >= 0 && Hx.next()
      }
    }

    function zE(xx, Ex) {
      if (xx.length != Ex.length) return !1;
      for (let Hx = 0; Hx < xx.length; Hx++)
        if (xx[Hx] != Ex[Hx] && !lE(xx[Hx], Ex[Hx])) return !1;
      return !0
    }

    function NE(xx, Ex) {
      for (let Hx = Ex, Kx = xx.length - 1; Hx < Kx; Hx++) xx[Hx] = xx[Hx + 1];
      xx.pop()
    }

    function CE(xx, Ex, Hx) {
      for (let Kx = xx.length - 1; Kx >= Ex; Kx--) xx[Kx + 1] = xx[Kx];
      xx[Ex] = Hx
    }

    function sE(xx, Ex) {
      let Hx = -1,
        Kx = 1e9;
      for (let rx = 0; rx < Ex.length; rx++)(Ex[rx] - Kx || xx[rx].endSide - xx[Hx].endSide) < 0 && (Hx = rx, Kx = Ex[rx]);
      return Hx
    }

    function xH(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xx.length,
        Kx = 0;
      for (let rx = 0; rx < Hx && rx < xx.length;) 9 == xx.charCodeAt(rx) ? (Kx += Ex - Kx % Ex, rx++) : (Kx++, rx = bx(xx, rx));
      return Kx
    }

    function EH(xx, Ex, Hx, Kx) {
      for (let rx = 0, vx = 0;;) {
        if (vx >= Ex) return rx;
        if (rx == xx.length) break;
        vx += 9 == xx.charCodeAt(rx) ? Hx - vx % Hx : 1, rx = bx(xx, rx)
      }
      return !0 === Kx ? -1 : xx.length
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);