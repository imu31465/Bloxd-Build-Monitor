export const id = 618;
export const ids = [618];
export const modules = {
  54696: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => fH,
      f: () => Qx,
      ChangeSet: () => mx,
      g: () => bH,
      h: () => Ux,
      k: () => sH,
      l: () => Vx,
      n: () => Mx,
      q: () => KH,
      t: () => UH,
      s: () => qH,
      v: () => lH,
      y: () => PH,
      z: () => yx,
      A: () => jx,
      D: () => zH,
      E: () => ux,
      H: () => Gx,
      I: () => nH,
      L: () => xO,
      O: () => Fx,
      P: () => HO,
      S: () => dx
    });
    let rx = [],
      Kx = [];

    function hx(xx) {
      if (xx < 768) return !1;
      for (let Hx = 0, Ox = rx.length;;) {
        let hx = Hx + Ox >> 1;
        if (xx < rx[hx]) Ox = hx;
        else {
          if (!(xx >= Kx[hx])) return !0;
          Hx = hx + 1
        }
        if (Hx == Ox) return !1
      }
    }

    function cx(xx) {
      return xx >= 127462 && xx <= 127487
    }(() => {
      let xx = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((xx => xx ? parseInt(xx, 36) : 1));
      for (let Hx = 0, Ox = 0; Hx < xx.length; Hx++)(Hx % 2 ? Kx : rx).push(Ox += xx[Hx])
    })();
    const Jx = 8205;

    function tx(xx, Hx) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Sx : Dx)(xx, Hx, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function Sx(xx, Hx, Ox) {
      if (Hx == xx.length) return Hx;
      Hx && ix(xx.charCodeAt(Hx)) && Xx(xx.charCodeAt(Hx - 1)) && Hx--;
      let rx = ox(xx, Hx);
      for (Hx += Ix(rx); Hx < xx.length;) {
        let Kx = ox(xx, Hx);
        if (rx == Jx || Kx == Jx || Ox && hx(Kx)) Hx += Ix(Kx), rx = Kx;
        else {
          if (!cx(Kx)) break;
          {
            let Ox = 0,
              rx = Hx - 2;
            for (; rx >= 0 && cx(ox(xx, rx));) Ox++, rx -= 2;
            if (Ox % 2 == 0) break;
            Hx += 2
          }
        }
      }
      return Hx
    }

    function Dx(xx, Hx, Ox) {
      for (; Hx > 0;) {
        let rx = Sx(xx, Hx - 2, Ox);
        if (rx < Hx) return rx;
        Hx--
      }
      return 0
    }

    function ox(xx, Hx) {
      let Ox = xx.charCodeAt(Hx);
      if (!Xx(Ox) || Hx + 1 == xx.length) return Ox;
      let rx = xx.charCodeAt(Hx + 1);
      return ix(rx) ? rx - 56320 + (Ox - 55296 << 10) + 65536 : Ox
    }

    function ix(xx) {
      return xx >= 56320 && xx < 57344
    }

    function Xx(xx) {
      return xx >= 55296 && xx < 56320
    }

    function Ix(xx) {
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
      replace(xx, Hx, Ox) {
        [xx, Hx] = Yx(this, xx, Hx);
        let rx = [];
        return this.decompose(0, xx, rx, 2), Ox.length && Ox.decompose(0, Ox.length, rx, 3), this.decompose(Hx, this.length, rx, 1), Ax.from(rx, this.length - (Hx - xx) + Ox.length)
      }
      append(xx) {
        return this.replace(this.length, this.length, xx)
      }
      slice(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [xx, Hx] = Yx(this, xx, Hx);
        let Ox = [];
        return this.decompose(xx, Hx, Ox, 0), Ax.from(Ox, Hx - xx)
      }
      eq(xx) {
        if (xx == this) return !0;
        if (xx.length != this.length || xx.lines != this.lines) return !1;
        let Hx = this.scanIdentical(xx, 1),
          Ox = this.length - this.scanIdentical(xx, -1),
          rx = new ax(this),
          Kx = new ax(xx);
        for (let hx = Hx, cx = Hx;;) {
          if (rx.next(hx), Kx.next(hx), hx = 0, rx.lineBreak != Kx.lineBreak || rx.done != Kx.done || rx.value != Kx.value) return !1;
          if (cx += rx.value.length, rx.done || cx >= Ox) return !0
        }
      }
      iter() {
        return new ax(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new Px(this, xx, Hx)
      }
      iterLines(xx, Hx) {
        let Ox;
        if (null == xx) Ox = this.iter();
        else {
          null == Hx && (Hx = this.lines + 1);
          let rx = this.line(xx).from;
          Ox = this.iterRange(rx, Math.max(rx, Hx == this.lines + 1 ? this.length : Hx <= 1 ? 0 : this.line(Hx - 1).to))
        }
        return new zx(Ox)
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
        return 1 != xx.length || xx[0] ? xx.length <= 32 ? new Nx(xx) : Ax.from(Nx.split(xx, [])) : jx.empty
      }
    }
    class Nx extends jx {
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(xx) {
          let Hx = -1;
          for (let Ox of xx) Hx += Ox.length + 1;
          return Hx
        }(xx);
        super(), this.text = xx, this.length = Hx
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(xx, Hx, Ox, rx) {
        for (let Kx = 0;; Kx++) {
          let hx = this.text[Kx],
            cx = rx + hx.length;
          if ((Hx ? Ox : cx) >= xx) return new Wx(rx, cx, Ox, hx);
          rx = cx + 1, Ox++
        }
      }
      decompose(xx, Hx, Ox, rx) {
        let Kx = xx <= 0 && Hx >= this.length ? this : new Nx(Tx(this.text, xx, Hx), Math.min(Hx, this.length) - Math.max(0, xx));
        if (1 & rx) {
          let xx = Ox.pop(),
            Hx = fx(Kx.text, xx.text.slice(), 0, Kx.length);
          if (Hx.length <= 32) Ox.push(new Nx(Hx, xx.length + Kx.length));
          else {
            let xx = Hx.length >> 1;
            Ox.push(new Nx(Hx.slice(0, xx)), new Nx(Hx.slice(xx)))
          }
        } else Ox.push(Kx)
      }
      replace(xx, Hx, Ox) {
        if (!(Ox instanceof Nx)) return super.replace(xx, Hx, Ox);
        [xx, Hx] = Yx(this, xx, Hx);
        let rx = fx(this.text, fx(Ox.text, Tx(this.text, 0, xx)), Hx),
          Kx = this.length + Ox.length - (Hx - xx);
        return rx.length <= 32 ? new Nx(rx, Kx) : Ax.from(Nx.split(rx, []), Kx)
      }
      sliceString(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [xx, Hx] = Yx(this, xx, Hx);
        let rx = "";
        for (let Kx = 0, hx = 0; Kx <= Hx && hx < this.text.length; hx++) {
          let cx = this.text[hx],
            Jx = Kx + cx.length;
          Kx > xx && hx && (rx += Ox), xx < Jx && Hx > Kx && (rx += cx.slice(Math.max(0, xx - Kx), Hx - Kx)), Kx = Jx + 1
        }
        return rx
      }
      flatten(xx) {
        for (let Hx of this.text) xx.push(Hx)
      }
      scanIdentical() {
        return 0
      }
      static split(xx, Hx) {
        let Ox = [],
          rx = -1;
        for (let Kx of xx) Ox.push(Kx), rx += Kx.length + 1, 32 == Ox.length && (Hx.push(new Nx(Ox, rx)), Ox = [], rx = -1);
        return rx > -1 && Hx.push(new Nx(Ox, rx)), Hx
      }
    }
    class Ax extends jx {
      constructor(xx, Hx) {
        super(), this.children = xx, this.length = Hx, this.lines = 0;
        for (let Ox of xx) this.lines += Ox.lines
      }
      lineInner(xx, Hx, Ox, rx) {
        for (let Kx = 0;; Kx++) {
          let hx = this.children[Kx],
            cx = rx + hx.length,
            Jx = Ox + hx.lines - 1;
          if ((Hx ? Jx : cx) >= xx) return hx.lineInner(xx, Hx, Ox, rx);
          rx = cx + 1, Ox = Jx + 1
        }
      }
      decompose(xx, Hx, Ox, rx) {
        for (let Kx = 0, hx = 0; hx <= Hx && Kx < this.children.length; Kx++) {
          let cx = this.children[Kx],
            Jx = hx + cx.length;
          if (xx <= Jx && Hx >= hx) {
            let Kx = rx & ((hx <= xx ? 1 : 0) | (Jx >= Hx ? 2 : 0));
            hx >= xx && Jx <= Hx && !Kx ? Ox.push(cx) : cx.decompose(xx - hx, Hx - hx, Ox, Kx)
          }
          hx = Jx + 1
        }
      }
      replace(xx, Hx, Ox) {
        if ([xx, Hx] = Yx(this, xx, Hx), Ox.lines < this.lines)
          for (let rx = 0, Kx = 0; rx < this.children.length; rx++) {
            let hx = this.children[rx],
              cx = Kx + hx.length;
            if (xx >= Kx && Hx <= cx) {
              let Jx = hx.replace(xx - Kx, Hx - Kx, Ox),
                tx = this.lines - hx.lines + Jx.lines;
              if (Jx.lines < tx >> 4 && Jx.lines > tx >> 6) {
                let Kx = this.children.slice();
                return Kx[rx] = Jx, new Ax(Kx, this.length - (Hx - xx) + Ox.length)
              }
              return super.replace(Kx, cx, Jx)
            }
            Kx = cx + 1
          }
        return super.replace(xx, Hx, Ox)
      }
      sliceString(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [xx, Hx] = Yx(this, xx, Hx);
        let rx = "";
        for (let Kx = 0, hx = 0; Kx < this.children.length && hx <= Hx; Kx++) {
          let cx = this.children[Kx],
            Jx = hx + cx.length;
          hx > xx && Kx && (rx += Ox), xx < Jx && Hx > hx && (rx += cx.sliceString(xx - hx, Hx - hx, Ox)), hx = Jx + 1
        }
        return rx
      }
      flatten(xx) {
        for (let Hx of this.children) Hx.flatten(xx)
      }
      scanIdentical(xx, Hx) {
        if (!(xx instanceof Ax)) return 0;
        let Ox = 0,
          [rx, Kx, hx, cx] = Hx > 0 ? [0, 0, this.children.length, xx.children.length] : [this.children.length - 1, xx.children.length - 1, -1, -1];
        for (;; rx += Hx, Kx += Hx) {
          if (rx == hx || Kx == cx) return Ox;
          let Jx = this.children[rx],
            tx = xx.children[Kx];
          if (Jx != tx) return Ox + Jx.scanIdentical(tx, Hx);
          Ox += Jx.length + 1
        }
      }
      static from(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx.reduce(((xx, Hx) => xx + Hx.length + 1), -1),
          Ox = 0;
        for (let ix of xx) Ox += ix.lines;
        if (Ox < 32) {
          let Ox = [];
          for (let Hx of xx) Hx.flatten(Ox);
          return new Nx(Ox, Hx)
        }
        let rx = Math.max(32, Ox >> 5),
          Kx = rx << 1,
          hx = rx >> 1,
          cx = [],
          Jx = 0,
          tx = -1,
          Sx = [];

        function Dx(xx) {
          let Hx;
          if (xx.lines > Kx && xx instanceof Ax)
            for (let Ox of xx.children) Dx(Ox);
          else xx.lines > hx && (Jx > hx || !Jx) ? (ox(), cx.push(xx)) : xx instanceof Nx && Jx && (Hx = Sx[Sx.length - 1]) instanceof Nx && xx.lines + Hx.lines <= 32 ? (Jx += xx.lines, tx += xx.length + 1, Sx[Sx.length - 1] = new Nx(Hx.text.concat(xx.text), Hx.length + 1 + xx.length)) : (Jx + xx.lines > rx && ox(), Jx += xx.lines, tx += xx.length + 1, Sx.push(xx))
        }

        function ox() {
          0 != Jx && (cx.push(1 == Sx.length ? Sx[0] : Ax.from(Sx, tx)), tx = -1, Jx = Sx.length = 0)
        }
        for (let ix of xx) Dx(ix);
        return ox(), 1 == cx.length ? cx[0] : new Ax(cx, Hx)
      }
    }

    function fx(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let Kx = 0, hx = 0, cx = !0; hx < xx.length && Kx <= rx; hx++) {
        let Jx = xx[hx],
          tx = Kx + Jx.length;
        tx >= Ox && (tx > rx && (Jx = Jx.slice(0, rx - Kx)), Kx < Ox && (Jx = Jx.slice(Ox - Kx)), cx ? (Hx[Hx.length - 1] += Jx, cx = !1) : Hx.push(Jx)), Kx = tx + 1
      }
      return Hx
    }

    function Tx(xx, Hx, Ox) {
      return fx(xx, [""], Hx, Ox)
    }
    jx.empty = new Nx([""], 0);
    class ax {
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = Hx, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [xx], this.offsets = [Hx > 0 ? 1 : (xx instanceof Nx ? xx.text.length : xx.children.length) << 1]
      }
      nextInner(xx, Hx) {
        for (this.done = this.lineBreak = !1;;) {
          let Ox = this.nodes.length - 1,
            rx = this.nodes[Ox],
            Kx = this.offsets[Ox],
            hx = Kx >> 1,
            cx = rx instanceof Nx ? rx.text.length : rx.children.length;
          if (hx == (Hx > 0 ? cx : 0)) {
            if (0 == Ox) return this.done = !0, this.value = "", this;
            Hx > 0 && this.offsets[Ox - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & Kx) == (Hx > 0 ? 0 : 1)) {
            if (this.offsets[Ox] += Hx, 0 == xx) return this.lineBreak = !0, this.value = "\n", this;
            xx--
          } else if (rx instanceof Nx) {
            let Kx = rx.text[hx + (Hx < 0 ? -1 : 0)];
            if (this.offsets[Ox] += Hx, Kx.length > Math.max(0, xx)) return this.value = 0 == xx ? Kx : Hx > 0 ? Kx.slice(xx) : Kx.slice(0, Kx.length - xx), this;
            xx -= Kx.length
          } else {
            let Kx = rx.children[hx + (Hx < 0 ? -1 : 0)];
            xx > Kx.length ? (xx -= Kx.length, this.offsets[Ox] += Hx) : (Hx < 0 && this.offsets[Ox]--, this.nodes.push(Kx), this.offsets.push(Hx > 0 ? 1 : (Kx instanceof Nx ? Kx.text.length : Kx.children.length) << 1))
          }
        }
      }
      next() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return xx < 0 && (this.nextInner(-xx, -this.dir), xx = this.value.length), this.nextInner(xx, this.dir)
      }
    }
    class Px {
      constructor(xx, Hx, Ox) {
        this.value = "", this.done = !1, this.cursor = new ax(xx, Hx > Ox ? -1 : 1), this.pos = Hx > Ox ? xx.length : 0, this.from = Math.min(Hx, Ox), this.to = Math.max(Hx, Ox)
      }
      nextInner(xx, Hx) {
        if (Hx < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        xx += Math.max(0, Hx < 0 ? this.pos - this.to : this.from - this.pos);
        let Ox = Hx < 0 ? this.pos - this.from : this.to - this.pos;
        xx > Ox && (xx = Ox), Ox -= xx;
        let {
          value: rx
        } = this.cursor.next(xx);
        return this.pos += (rx.length + xx) * Hx, this.value = rx.length <= Ox ? rx : Hx < 0 ? rx.slice(rx.length - Ox) : rx.slice(0, Ox), this.done = !this.value, this
      }
      next() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return xx < 0 ? xx = Math.max(xx, this.from - this.pos) : xx > 0 && (xx = Math.min(xx, this.to - this.pos)), this.nextInner(xx, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class zx {
      constructor(xx) {
        this.inner = xx, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: Hx,
            lineBreak: Ox,
            value: rx
          } = this.inner.next(xx);
        return Hx && this.afterBreak ? (this.value = "", this.afterBreak = !1) : Hx ? (this.done = !0, this.value = "") : Ox ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = rx, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (jx.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, ax.prototype[Symbol.iterator] = Px.prototype[Symbol.iterator] = zx.prototype[Symbol.iterator] = function() {
      return this
    });
    class Wx {
      constructor(xx, Hx, Ox, rx) {
        this.from = xx, this.to = Hx, this.number = Ox, this.text = rx
      }
      get length() {
        return this.to - this.from
      }
    }

    function Yx(xx, Hx, Ox) {
      return [Hx = Math.max(0, Math.min(xx.length, Hx)), Math.max(Hx, Math.min(xx.length, Ox))]
    }

    function Fx(xx, Hx) {
      return tx(xx, Hx, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function ux(xx, Hx) {
      let Ox = xx.charCodeAt(Hx);
      if (!((rx = Ox) >= 55296 && rx < 56320) || Hx + 1 == xx.length) return Ox;
      var rx;
      let Kx = xx.charCodeAt(Hx + 1);
      return function(xx) {
        return xx >= 56320 && xx < 57344
      }(Kx) ? Kx - 56320 + (Ox - 55296 << 10) + 65536 : Ox
    }

    function dx(xx) {
      return xx <= 65535 ? String.fromCharCode(xx) : (xx -= 65536, String.fromCharCode(55296 + (xx >> 10), 56320 + (1023 & xx)))
    }

    function Gx(xx) {
      return xx < 65536 ? 1 : 2
    }
    const bx = /\r\n?|\n/;
    var Mx = function(xx) {
      return xx[xx.Simple = 0] = "Simple", xx[xx.TrackDel = 1] = "TrackDel", xx[xx.TrackBefore = 2] = "TrackBefore", xx[xx.TrackAfter = 3] = "TrackAfter", xx
    }(Mx || (Mx = {}));
    class Qx {
      constructor(xx) {
        this.sections = xx
      }
      get length() {
        let xx = 0;
        for (let Hx = 0; Hx < this.sections.length; Hx += 2) xx += this.sections[Hx];
        return xx
      }
      get newLength() {
        let xx = 0;
        for (let Hx = 0; Hx < this.sections.length; Hx += 2) {
          let Ox = this.sections[Hx + 1];
          xx += Ox < 0 ? this.sections[Hx] : Ox
        }
        return xx
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(xx) {
        for (let Hx = 0, Ox = 0, rx = 0; Hx < this.sections.length;) {
          let Kx = this.sections[Hx++],
            hx = this.sections[Hx++];
          hx < 0 ? (xx(Ox, rx, Kx), rx += Kx) : rx += hx, Ox += Kx
        }
      }
      iterChangedRanges(xx) {
        lx(this, xx, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let xx = [];
        for (let Hx = 0; Hx < this.sections.length;) {
          let Ox = this.sections[Hx++],
            rx = this.sections[Hx++];
          rx < 0 ? xx.push(Ox, rx) : xx.push(rx, Ox)
        }
        return new Qx(xx)
      }
      composeDesc(xx) {
        return this.empty ? xx : xx.empty ? this : px(this, xx)
      }
      mapDesc(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return xx.empty ? this : ex(this, xx, Hx)
      }
      mapPos(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Mx.Simple,
          rx = 0,
          Kx = 0;
        for (let hx = 0; hx < this.sections.length;) {
          let cx = this.sections[hx++],
            Jx = this.sections[hx++],
            tx = rx + cx;
          if (Jx < 0) {
            if (tx > xx) return Kx + (xx - rx);
            Kx += cx
          } else {
            if (Ox != Mx.Simple && tx >= xx && (Ox == Mx.TrackDel && rx < xx && tx > xx || Ox == Mx.TrackBefore && rx < xx || Ox == Mx.TrackAfter && tx > xx)) return null;
            if (tx > xx || tx == xx && Hx < 0 && !cx) return xx == rx || Hx < 0 ? Kx : Kx + Jx;
            Kx += Jx
          }
          rx = tx
        }
        if (xx > rx) throw new RangeError(`Position ${xx} is out of range for changeset of length ${rx}`);
        return Kx
      }
      touchesRange(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx;
        for (let Ox = 0, rx = 0; Ox < this.sections.length && rx <= Hx;) {
          let Kx = rx + this.sections[Ox++];
          if (this.sections[Ox++] >= 0 && rx <= Hx && Kx >= xx) return !(rx < xx && Kx > Hx) || "cover";
          rx = Kx
        }
        return !1
      }
      toString() {
        let xx = "";
        for (let Hx = 0; Hx < this.sections.length;) {
          let Ox = this.sections[Hx++],
            rx = this.sections[Hx++];
          xx += (xx ? " " : "") + Ox + (rx >= 0 ? ":" + rx : "")
        }
        return xx
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(xx) {
        if (!Array.isArray(xx) || xx.length % 2 || xx.some((xx => "number" != typeof xx))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new Qx(xx)
      }
      static create(xx) {
        return new Qx(xx)
      }
    }
    class mx extends Qx {
      constructor(xx, Hx) {
        super(xx), this.inserted = Hx
      }
      apply(xx) {
        if (this.length != xx.length) throw new RangeError("Applying change set to a document with the wrong length");
        return lx(this, ((Hx, Ox, rx, Kx, hx) => xx = xx.replace(rx, rx + (Ox - Hx), hx)), !1), xx
      }
      mapDesc(xx) {
        return ex(this, xx, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(xx) {
        let Hx = this.sections.slice(),
          Ox = [];
        for (let rx = 0, Kx = 0; rx < Hx.length; rx += 2) {
          let hx = Hx[rx],
            cx = Hx[rx + 1];
          if (cx >= 0) {
            Hx[rx] = cx, Hx[rx + 1] = hx;
            let Jx = rx >> 1;
            for (; Ox.length < Jx;) Ox.push(jx.empty);
            Ox.push(hx ? xx.slice(Kx, Kx + hx) : jx.empty)
          }
          Kx += hx
        }
        return new mx(Hx, Ox)
      }
      compose(xx) {
        return this.empty ? xx : xx.empty ? this : px(this, xx, !0)
      }
      map(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return xx.empty ? this : ex(this, xx, Hx, !0)
      }
      iterChanges(xx) {
        lx(this, xx, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return Qx.create(this.sections)
      }
      filter(xx) {
        let Hx = [],
          Ox = [],
          rx = [],
          Kx = new Ex(this);
        xx: for (let hx = 0, cx = 0;;) {
          let Jx = hx == xx.length ? 1e9 : xx[hx++];
          for (; cx < Jx || cx == Jx && 0 == Kx.len;) {
            if (Kx.done) break xx;
            let xx = Math.min(Kx.len, Jx - cx);
            sx(rx, xx, -1);
            let hx = -1 == Kx.ins ? -1 : 0 == Kx.off ? Kx.ins : 0;
            sx(Hx, xx, hx), hx > 0 && nx(Ox, Hx, Kx.text), Kx.forward(xx), cx += xx
          }
          let tx = xx[hx++];
          for (; cx < tx;) {
            if (Kx.done) break xx;
            let xx = Math.min(Kx.len, tx - cx);
            sx(Hx, xx, -1), sx(rx, xx, -1 == Kx.ins ? -1 : 0 == Kx.off ? Kx.ins : 0), Kx.forward(xx), cx += xx
          }
        }
        return {
          changes: new mx(Hx, Ox),
          filtered: Qx.create(rx)
        }
      }
      toJSON() {
        let xx = [];
        for (let Hx = 0; Hx < this.sections.length; Hx += 2) {
          let Ox = this.sections[Hx],
            rx = this.sections[Hx + 1];
          rx < 0 ? xx.push(Ox) : 0 == rx ? xx.push([Ox]) : xx.push([Ox].concat(this.inserted[Hx >> 1].toJSON()))
        }
        return xx
      }
      static of (xx, Hx, Ox) {
        let rx = [],
          Kx = [],
          hx = 0,
          cx = null;

        function Jx() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !rx.length) return;
          hx < Hx && sx(rx, Hx - hx, -1);
          let xx = new mx(rx, Kx);
          cx = cx ? cx.compose(xx.map(cx)) : xx, rx = [], Kx = [], hx = 0
        }
        return function xx(tx) {
          if (Array.isArray(tx))
            for (let Hx of tx) xx(Hx);
          else if (tx instanceof mx) {
            if (tx.length != Hx) throw new RangeError(`Mismatched change set length (got ${tx.length}, expected ${Hx})`);
            Jx(), cx = cx ? cx.compose(tx.map(cx)) : tx
          } else {
            let {
              from: xx,
              to: cx = xx,
              insert: Sx
            } = tx;
            if (xx > cx || xx < 0 || cx > Hx) throw new RangeError(`Invalid change range ${xx} to ${cx} (in doc of length ${Hx})`);
            let Dx = Sx ? "string" == typeof Sx ? jx.of(Sx.split(Ox || bx)) : Sx : jx.empty,
              ox = Dx.length;
            if (xx == cx && 0 == ox) return;
            xx < hx && Jx(), xx > hx && sx(rx, xx - hx, -1), sx(rx, cx - xx, ox), nx(Kx, rx, Dx), hx = cx
          }
        }(xx), Jx(!cx), cx
      }
      static empty(xx) {
        return new mx(xx ? [xx, -1] : [], [])
      }
      static fromJSON(xx) {
        if (!Array.isArray(xx)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let Hx = [],
          Ox = [];
        for (let rx = 0; rx < xx.length; rx++) {
          let Kx = xx[rx];
          if ("number" == typeof Kx) Hx.push(Kx, -1);
          else {
            if (!Array.isArray(Kx) || "number" != typeof Kx[0] || Kx.some(((xx, Hx) => Hx && "string" != typeof xx))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == Kx.length) Hx.push(Kx[0], 0);
            else {
              for (; Ox.length < rx;) Ox.push(jx.empty);
              Ox[rx] = jx.of(Kx.slice(1)), Hx.push(Kx[0], Ox[rx].length)
            }
          }
        }
        return new mx(Hx, Ox)
      }
      static createSet(xx, Hx) {
        return new mx(xx, Hx)
      }
    }

    function sx(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == Hx && Ox <= 0) return;
      let Kx = xx.length - 2;
      Kx >= 0 && Ox <= 0 && Ox == xx[Kx + 1] ? xx[Kx] += Hx : Kx >= 0 && 0 == Hx && 0 == xx[Kx] ? xx[Kx + 1] += Ox : rx ? (xx[Kx] += Hx, xx[Kx + 1] += Ox) : xx.push(Hx, Ox)
    }

    function nx(xx, Hx, Ox) {
      if (0 == Ox.length) return;
      let rx = Hx.length - 2 >> 1;
      if (rx < xx.length) xx[xx.length - 1] = xx[xx.length - 1].append(Ox);
      else {
        for (; xx.length < rx;) xx.push(jx.empty);
        xx.push(Ox)
      }
    }

    function lx(xx, Hx, Ox) {
      let rx = xx.inserted;
      for (let Kx = 0, hx = 0, cx = 0; cx < xx.sections.length;) {
        let Jx = xx.sections[cx++],
          tx = xx.sections[cx++];
        if (tx < 0) Kx += Jx, hx += Jx;
        else {
          let Sx = Kx,
            Dx = hx,
            ox = jx.empty;
          for (; Sx += Jx, Dx += tx, tx && rx && (ox = ox.append(rx[cx - 2 >> 1])), !(Ox || cx == xx.sections.length || xx.sections[cx + 1] < 0);) Jx = xx.sections[cx++], tx = xx.sections[cx++];
          Hx(Kx, Sx, hx, Dx, ox), Kx = Sx, hx = Dx
        }
      }
    }

    function ex(xx, Hx, Ox) {
      let rx = [],
        Kx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        hx = new Ex(xx),
        cx = new Ex(Hx),
        Jx = 0;
      for (let tx = -1;;) {
        if (++Jx > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (hx.done && cx.len || cx.done && hx.len) throw new Error("Mismatched change set lengths");
        if (-1 == hx.ins && -1 == cx.ins) {
          let xx = Math.min(hx.len, cx.len);
          sx(rx, xx, -1), hx.forward(xx), cx.forward(xx)
        } else if (cx.ins >= 0 && (hx.ins < 0 || tx == hx.i || 0 == hx.off && (cx.len < hx.len || cx.len == hx.len && !Ox))) {
          let xx = cx.len;
          for (sx(rx, cx.ins, -1); xx;) {
            if (++Jx > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let Hx = Math.min(hx.len, xx);
            hx.ins >= 0 && tx < hx.i && hx.len <= Hx && (sx(rx, 0, hx.ins), Kx && nx(Kx, rx, hx.text), tx = hx.i), hx.forward(Hx), xx -= Hx
          }
          cx.next()
        } else {
          if (!(hx.ins >= 0)) {
            if (hx.done && cx.done) return Kx ? mx.createSet(rx, Kx) : Qx.create(rx);
            throw new Error("Mismatched change set lengths")
          } {
            let xx = 0,
              Hx = hx.len;
            for (; Hx;) {
              if (++Jx > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == cx.ins) {
                let Ox = Math.min(Hx, cx.len);
                xx += Ox, Hx -= Ox, cx.forward(Ox)
              } else {
                if (!(0 == cx.ins && cx.len < Hx)) break;
                Hx -= cx.len, cx.next()
              }
            }
            sx(rx, xx, tx < hx.i ? hx.ins : 0), Kx && tx < hx.i && nx(Kx, rx, hx.text), tx = hx.i, hx.forward(hx.len - Hx)
          }
        }
      }
    }

    function px(xx, Hx) {
      let Ox = [],
        rx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        Kx = new Ex(xx),
        hx = new Ex(Hx),
        cx = 0;
      for (let Jx = !1;;) {
        if (++cx > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (Kx.done && hx.done) return rx ? mx.createSet(Ox, rx) : Qx.create(Ox);
        if (0 == Kx.ins) sx(Ox, Kx.len, 0, Jx), Kx.next();
        else if (0 != hx.len || hx.done) {
          if (Kx.done || hx.done) throw new Error("Mismatched change set lengths");
          {
            let xx = Math.min(Kx.len2, hx.len),
              Hx = Ox.length;
            if (-1 == Kx.ins) {
              let Hx = -1 == hx.ins ? -1 : hx.off ? 0 : hx.ins;
              sx(Ox, xx, Hx, Jx), rx && Hx && nx(rx, Ox, hx.text)
            } else - 1 == hx.ins ? (sx(Ox, Kx.off ? 0 : Kx.len, xx, Jx), rx && nx(rx, Ox, Kx.textBit(xx))) : (sx(Ox, Kx.off ? 0 : Kx.len, hx.off ? 0 : hx.ins, Jx), rx && !hx.off && nx(rx, Ox, hx.text));
            Jx = (Kx.ins > xx || hx.ins >= 0 && hx.len > xx) && (Jx || Ox.length > Hx), Kx.forward2(xx), hx.forward(xx)
          }
        } else sx(Ox, 0, hx.ins, Jx), rx && nx(rx, Ox, hx.text), hx.next()
      }
    }
    class Ex {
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
        } = this.set, Hx = this.i - 2 >> 1;
        return Hx >= xx.length ? jx.empty : xx[Hx]
      }
      textBit(xx) {
        let {
          inserted: Hx
        } = this.set, Ox = this.i - 2 >> 1;
        return Ox >= Hx.length && !xx ? jx.empty : Hx[Ox].slice(this.off, null == xx ? void 0 : this.off + xx)
      }
      forward(xx) {
        xx == this.len ? this.next() : (this.len -= xx, this.off += xx)
      }
      forward2(xx) {
        -1 == this.ins ? this.forward(xx) : xx == this.ins ? this.next() : (this.ins -= xx, this.off += xx)
      }
    }
    class Rx {
      constructor(xx, Hx, Ox) {
        this.from = xx, this.to = Hx, this.flags = Ox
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
        let Hx, Ox, rx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? Hx = Ox = xx.mapPos(this.from, rx) : (Hx = xx.mapPos(this.from, 1), Ox = xx.mapPos(this.to, -1)), Hx == this.from && Ox == this.to ? this : new Rx(Hx, Ox, this.flags)
      }
      extend(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx,
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (xx <= this.anchor && Hx >= this.anchor) return Ux.range(xx, Hx, void 0, void 0, Ox);
        let rx = Math.abs(xx - this.anchor) > Math.abs(Hx - this.anchor) ? xx : Hx;
        return Ux.range(this.anchor, rx, void 0, void 0, Ox)
      }
      eq(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == xx.anchor && this.head == xx.head && this.goalColumn == xx.goalColumn && (!Hx || !this.empty || this.assoc == xx.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(xx) {
        if (!xx || "number" != typeof xx.anchor || "number" != typeof xx.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return Ux.range(xx.anchor, xx.head)
      }
      static create(xx, Hx, Ox) {
        return new Rx(xx, Hx, Ox)
      }
    }
    class Ux {
      constructor(xx, Hx) {
        this.bN = xx, this.mainIndex = Hx
      }
      map(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return xx.empty ? this : Ux.create(this.bN.map((Ox => Ox.map(xx, Hx))), this.mainIndex)
      }
      eq(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.bN.length != xx.bN.length || this.mainIndex != xx.mainIndex) return !1;
        for (let Ox = 0; Ox < this.bN.length; Ox++)
          if (!this.bN[Ox].eq(xx.bN[Ox], Hx)) return !1;
        return !0
      }
      get main() {
        return this.bN[this.mainIndex]
      }
      asSingle() {
        return 1 == this.bN.length ? this : new Ux([this.main], 0)
      }
      addRange(xx) {
        let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return Ux.create([xx].concat(this.bN), Hx ? 0 : this.mainIndex + 1)
      }
      replaceRange(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          Ox = this.bN.slice();
        return Ox[Hx] = xx, Ux.create(Ox, this.mainIndex)
      }
      toJSON() {
        return {
          bN: this.bN.map((xx => xx.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(xx) {
        if (!xx || !Array.isArray(xx.bN) || "number" != typeof xx.main || xx.main >= xx.bN.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new Ux(xx.bN.map((xx => Rx.fromJSON(xx))), xx.main)
      }
      static single(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx;
        return new Ux([Ux.range(xx, Hx)], 0)
      }
      static create(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == xx.length) throw new RangeError("A selection needs at least one range");
        for (let Ox = 0, rx = 0; rx < xx.length; rx++) {
          let Kx = xx[rx];
          if (Kx.empty ? Kx.from <= Ox : Kx.from < Ox) return Ux.normalized(xx.slice(), Hx);
          Ox = Kx.to
        }
        return new Ux(xx, Hx)
      }
      static cursor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ox = arguments.length > 2 ? arguments[2] : void 0,
          rx = arguments.length > 3 ? arguments[3] : void 0;
        return Rx.create(xx, xx, (0 == Hx ? 0 : Hx < 0 ? 8 : 16) | (null == Ox ? 7 : Math.min(6, Ox)) | (null !== rx && void 0 !== rx ? rx : 16777215) << 6)
      }
      static range(xx, Hx, Ox, rx, Kx) {
        let hx = (null !== Ox && void 0 !== Ox ? Ox : 16777215) << 6 | (null == rx ? 7 : Math.min(6, rx));
        return Kx || xx == Hx || (Kx = Hx < xx ? 1 : -1), Hx < xx ? Rx.create(Hx, xx, 48 | hx) : Rx.create(xx, Hx, (Kx ? Kx < 0 ? 8 : 16 : 0) | hx)
      }
      static normalized(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ox = xx[Hx];
        xx.sort(((xx, Hx) => xx.from - Hx.from)), Hx = xx.indexOf(Ox);
        for (let rx = 1; rx < xx.length; rx++) {
          let Ox = xx[rx],
            Kx = xx[rx - 1];
          if (Ox.empty ? Ox.from <= Kx.to : Ox.from < Kx.to) {
            let hx = Kx.from,
              cx = Math.max(Ox.to, Kx.to);
            rx <= Hx && Hx--, xx.splice(--rx, 2, Ox.anchor > Ox.head ? Ux.range(cx, hx) : Ux.range(hx, cx))
          }
        }
        return new Ux(xx, Hx)
      }
    }

    function qx(xx, Hx) {
      for (let Ox of xx.bN)
        if (Ox.to > Hx) throw new RangeError("Selection points outside of document")
    }
    let Lx = 0;
    class Vx {
      constructor(xx, Hx, Ox, rx, Kx) {
        this.combine = xx, this.compareInput = Hx, this.compare = Ox, this.isStatic = rx, this.id = Lx++, this.default = xx([]), this.extensions = "function" == typeof Kx ? Kx(this) : Kx
      }
      get reader() {
        return this
      }
      static define() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new Vx(xx.combine || (xx => xx), xx.compareInput || ((xx, Hx) => xx === Hx), xx.compare || (xx.combine ? (xx, Hx) => xx === Hx : wx), !!xx.static, xx.enables)
      }
      of(xx) {
        return new Bx([], this, 0, xx)
      }
      compute(xx, Hx) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new Bx(xx, this, 1, Hx)
      }
      computeN(xx, Hx) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new Bx(xx, this, 2, Hx)
      }
      from(xx, Hx) {
        return Hx || (Hx = xx => xx), this.compute([xx], (Ox => Hx(Ox.field(xx))))
      }
    }

    function wx(xx, Hx) {
      return xx == Hx || xx.length == Hx.length && xx.every(((xx, Ox) => xx === Hx[Ox]))
    }
    class Bx {
      constructor(xx, Hx, Ox, rx) {
        this.dependencies = xx, this.facet = Hx, this.type = Ox, this.value = rx, this.id = Lx++
      }
      dynamicSlot(xx) {
        var Hx;
        let Ox = this.value,
          rx = this.facet.compareInput,
          Kx = this.id,
          hx = xx[Kx] >> 1,
          cx = 2 == this.type,
          Jx = !1,
          tx = !1,
          Sx = [];
        for (let Dx of this.dependencies) "doc" == Dx ? Jx = !0 : "selection" == Dx ? tx = !0 : 0 == (1 & (null !== (Hx = xx[Dx.id]) && void 0 !== Hx ? Hx : 1)) && Sx.push(xx[Dx.id]);
        return {
          create: xx => (xx.values[hx] = Ox(xx), 1),
          update(xx, Hx) {
            if (Jx && Hx.docChanged || tx && (Hx.docChanged || Hx.selection) || gx(xx, Sx)) {
              let Hx = Ox(xx);
              if (cx ? !Zx(Hx, xx.values[hx], rx) : !rx(Hx, xx.values[hx])) return xx.values[hx] = Hx, 1
            }
            return 0
          },
          reconfigure: (xx, Hx) => {
            let Jx, tx = Hx.config.address[Kx];
            if (null != tx) {
              let Kx = DH(Hx, tx);
              if (this.dependencies.every((Ox => Ox instanceof Vx ? Hx.facet(Ox) === xx.facet(Ox) : !(Ox instanceof yx) || Hx.field(Ox, !1) == xx.field(Ox, !1))) || (cx ? Zx(Jx = Ox(xx), Kx, rx) : rx(Jx = Ox(xx), Kx))) return xx.values[hx] = Kx, 0
            } else Jx = Ox(xx);
            return xx.values[hx] = Jx, 1
          }
        }
      }
    }

    function Zx(xx, Hx, Ox) {
      if (xx.length != Hx.length) return !1;
      for (let rx = 0; rx < xx.length; rx++)
        if (!Ox(xx[rx], Hx[rx])) return !1;
      return !0
    }

    function gx(xx, Hx) {
      let Ox = !1;
      for (let rx of Hx) 1 & SH(xx, rx) && (Ox = !0);
      return Ox
    }

    function Cx(xx, Hx, Ox) {
      let rx = Ox.map((Hx => xx[Hx.id])),
        Kx = Ox.map((xx => xx.type)),
        hx = rx.filter((xx => !(1 & xx))),
        cx = xx[Hx.id] >> 1;

      function Jx(xx) {
        let Ox = [];
        for (let Hx = 0; Hx < rx.length; Hx++) {
          let hx = DH(xx, rx[Hx]);
          if (2 == Kx[Hx])
            for (let xx of hx) Ox.push(xx);
          else Ox.push(hx)
        }
        return Hx.combine(Ox)
      }
      return {
        create(xx) {
          for (let Hx of rx) SH(xx, Hx);
          return xx.values[cx] = Jx(xx), 1
        },
        update(xx, Ox) {
          if (!gx(xx, hx)) return 0;
          let rx = Jx(xx);
          return Hx.compare(rx, xx.values[cx]) ? 0 : (xx.values[cx] = rx, 1)
        },
        reconfigure(xx, Kx) {
          let hx = gx(xx, rx),
            tx = Kx.config.facets[Hx.id],
            Sx = Kx.facet(Hx);
          if (tx && !hx && wx(Ox, tx)) return xx.values[cx] = Sx, 0;
          let Dx = Jx(xx);
          return Hx.compare(Dx, Sx) ? (xx.values[cx] = Sx, 0) : (xx.values[cx] = Dx, 1)
        }
      }
    }
    const kx = Vx.define({
      static: !0
    });
    class yx {
      constructor(xx, Hx, Ox, rx, Kx) {
        this.id = xx, this.createF = Hx, this.updateF = Ox, this.compareF = rx, this.spec = Kx, this.provides = void 0
      }
      static define(xx) {
        let Hx = new yx(Lx++, xx.create, xx.update, xx.compare || ((xx, Hx) => xx === Hx), xx);
        return xx.provide && (Hx.provides = xx.provide(Hx)), Hx
      }
      create(xx) {
        let Hx = xx.facet(kx).find((xx => xx.field == this));
        return ((null === Hx || void 0 === Hx ? void 0 : Hx.create) || this.createF)(xx)
      }
      slot(xx) {
        let Hx = xx[this.id] >> 1;
        return {
          create: xx => (xx.values[Hx] = this.create(xx), 1),
          update: (xx, Ox) => {
            let rx = xx.values[Hx],
              Kx = this.updateF(rx, Ox);
            return this.compareF(rx, Kx) ? 0 : (xx.values[Hx] = Kx, 1)
          },
          reconfigure: (xx, Ox) => {
            let rx, Kx = xx.facet(kx),
              hx = Ox.facet(kx);
            return (rx = Kx.find((xx => xx.field == this))) && rx != hx.find((xx => xx.field == this)) ? (xx.values[Hx] = rx.create(xx), 1) : null != Ox.config.address[this.id] ? (xx.values[Hx] = Ox.field(this), 0) : (xx.values[Hx] = this.create(xx), 1)
          }
        }
      }
      init(xx) {
        return [this, kx.of({
          field: this,
          create: xx
        })]
      }
      get extension() {
        return this
      }
    }
    const vx = 4,
      xH = 3,
      HH = 2,
      OH = 1;

    function rH(xx) {
      return Hx => new hH(Hx, xx)
    }
    const KH = {
      highest: rH(0),
      high: rH(OH),
      default: rH(HH),
      low: rH(xH),
      lowest: rH(vx)
    };
    class hH {
      constructor(xx, Hx) {
        this.inner = xx, this.prec = Hx
      }
    }
    class cH {
      of(xx) {
        return new JH(this, xx)
      }
      reconfigure(xx) {
        return cH.reconfigure.of({
          compartment: this,
          extension: xx
        })
      }
      get(xx) {
        return xx.config.compartments.get(this)
      }
    }
    class JH {
      constructor(xx, Hx) {
        this.compartment = xx, this.inner = Hx
      }
    }
    class tH {
      constructor(xx, Hx, Ox, rx, Kx, hx) {
        for (this.base = xx, this.compartments = Hx, this.dynamicSlots = Ox, this.address = rx, this.staticValues = Kx, this.facets = hx, this.statusTemplate = []; this.statusTemplate.length < Ox.length;) this.statusTemplate.push(0)
      }
      staticFacet(xx) {
        let Hx = this.address[xx.id];
        return null == Hx ? xx.default : this.staticValues[Hx >> 1]
      }
      static resolve(xx, Hx, Ox) {
        let rx = [],
          Kx = Object.create(null),
          hx = new Map;
        for (let ox of function(xx, Hx, Ox) {
            let rx = [
                [],
                [],
                [],
                [],
                []
              ],
              Kx = new Map;

            function hx(xx, cx) {
              let Jx = Kx.get(xx);
              if (null != Jx) {
                if (Jx <= cx) return;
                let Hx = rx[Jx].indexOf(xx);
                Hx > -1 && rx[Jx].splice(Hx, 1), xx instanceof JH && Ox.delete(xx.compartment)
              }
              if (Kx.set(xx, cx), Array.isArray(xx))
                for (let Hx of xx) hx(Hx, cx);
              else if (xx instanceof JH) {
                if (Ox.has(xx.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let rx = Hx.get(xx.compartment) || xx.inner;
                Ox.set(xx.compartment, rx), hx(rx, cx)
              } else if (xx instanceof hH) hx(xx.inner, xx.prec);
              else if (xx instanceof yx) rx[cx].push(xx), xx.provides && hx(xx.provides, cx);
              else if (xx instanceof Bx) rx[cx].push(xx), xx.facet.extensions && hx(xx.facet.extensions, HH);
              else {
                let Hx = xx.extension;
                if (!Hx) throw new Error(`Unrecognized extension value in extension set (${xx}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                hx(Hx, cx)
              }
            }
            return hx(xx, HH), rx.reduce(((xx, Hx) => xx.concat(Hx)))
          }(xx, Hx, hx)) ox instanceof yx ? rx.push(ox) : (Kx[ox.facet.id] || (Kx[ox.facet.id] = [])).push(ox);
        let cx = Object.create(null),
          Jx = [],
          tx = [];
        for (let ox of rx) cx[ox.id] = tx.length << 1, tx.push((xx => ox.slot(xx)));
        let Sx = null === Ox || void 0 === Ox ? void 0 : Ox.config.facets;
        for (let ox in Kx) {
          let xx = Kx[ox],
            Hx = xx[0].facet,
            rx = Sx && Sx[ox] || [];
          if (xx.every((xx => 0 == xx.type)))
            if (cx[Hx.id] = Jx.length << 1 | 1, wx(rx, xx)) Jx.push(Ox.facet(Hx));
            else {
              let rx = Hx.combine(xx.map((xx => xx.value)));
              Jx.push(Ox && Hx.compare(rx, Ox.facet(Hx)) ? Ox.facet(Hx) : rx)
            }
          else {
            for (let Hx of xx) 0 == Hx.type ? (cx[Hx.id] = Jx.length << 1 | 1, Jx.push(Hx.value)) : (cx[Hx.id] = tx.length << 1, tx.push((xx => Hx.dynamicSlot(xx))));
            cx[Hx.id] = tx.length << 1, tx.push((Ox => Cx(Ox, Hx, xx)))
          }
        }
        let Dx = tx.map((xx => xx(cx)));
        return new tH(xx, hx, Dx, cx, Jx, Kx)
      }
    }

    function SH(xx, Hx) {
      if (1 & Hx) return 2;
      let Ox = Hx >> 1,
        rx = xx.status[Ox];
      if (4 == rx) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & rx) return rx;
      xx.status[Ox] = 4;
      let Kx = xx.computeSlot(xx, xx.config.dynamicSlots[Ox]);
      return xx.status[Ox] = 2 | Kx
    }

    function DH(xx, Hx) {
      return 1 & Hx ? xx.config.staticValues[Hx >> 1] : xx.values[Hx >> 1]
    }
    const oH = Vx.define(),
      iH = Vx.define({
        combine: xx => xx.some((xx => xx)),
        static: !0
      }),
      XH = Vx.define({
        combine: xx => xx.length ? xx[0] : void 0,
        static: !0
      }),
      IH = Vx.define(),
      jH = Vx.define(),
      NH = Vx.define(),
      AH = Vx.define({
        combine: xx => !!xx.length && xx[0]
      });
    class fH {
      constructor(xx, Hx) {
        this.type = xx, this.value = Hx
      }
      static define() {
        return new TH
      }
    }
    class TH {
      of(xx) {
        return new fH(this, xx)
      }
    }
    class aH {
      constructor(xx) {
        this.map = xx
      }
      of(xx) {
        return new PH(this, xx)
      }
    }
    class PH {
      constructor(xx, Hx) {
        this.type = xx, this.value = Hx
      }
      map(xx) {
        let Hx = this.type.map(this.value, xx);
        return void 0 === Hx ? void 0 : Hx == this.value ? this : new PH(this.type, Hx)
      }
      is(xx) {
        return this.type == xx
      }
      static define() {
        return new aH((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (xx => xx))
      }
      static mapEffects(xx, Hx) {
        if (!xx.length) return xx;
        let Ox = [];
        for (let rx of xx) {
          let xx = rx.map(Hx);
          xx && Ox.push(xx)
        }
        return Ox
      }
    }
    PH.reconfigure = PH.define(), PH.appendConfig = PH.define();
    class zH {
      constructor(xx, Hx, Ox, rx, Kx, hx) {
        this.startState = xx, this.changes = Hx, this.selection = Ox, this.effects = rx, this.annotations = Kx, this.scrollIntoView = hx, this._doc = null, this._state = null, Ox && qx(Ox, Hx.newLength), Kx.some((xx => xx.type == zH.time)) || (this.annotations = Kx.concat(zH.time.of(Date.now())))
      }
      static create(xx, Hx, Ox, rx, Kx, hx) {
        return new zH(xx, Hx, Ox, rx, Kx, hx)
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
        for (let Hx of this.annotations)
          if (Hx.type == xx) return Hx.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(xx) {
        let Hx = this.annotation(zH.userEvent);
        return !(!Hx || !(Hx == xx || Hx.length > xx.length && Hx.slice(0, xx.length) == xx && "." == Hx[xx.length]))
      }
    }

    function WH(xx, Hx) {
      let Ox = [];
      for (let rx = 0, Kx = 0;;) {
        let hx, cx;
        if (rx < xx.length && (Kx == Hx.length || Hx[Kx] >= xx[rx])) hx = xx[rx++], cx = xx[rx++];
        else {
          if (!(Kx < Hx.length)) return Ox;
          hx = Hx[Kx++], cx = Hx[Kx++]
        }!Ox.length || Ox[Ox.length - 1] < hx ? Ox.push(hx, cx) : Ox[Ox.length - 1] < cx && (Ox[Ox.length - 1] = cx)
      }
    }

    function YH(xx, Hx, Ox) {
      var rx;
      let Kx, hx, cx;
      return Ox ? (Kx = Hx.changes, hx = mx.empty(Hx.changes.length), cx = xx.changes.compose(Hx.changes)) : (Kx = Hx.changes.map(xx.changes), hx = xx.changes.mapDesc(Hx.changes, !0), cx = xx.changes.compose(Kx)), {
        changes: cx,
        selection: Hx.selection ? Hx.selection.map(hx) : null === (rx = xx.selection) || void 0 === rx ? void 0 : rx.map(Kx),
        effects: PH.mapEffects(xx.effects, Kx).concat(PH.mapEffects(Hx.effects, hx)),
        annotations: xx.annotations.length ? xx.annotations.concat(Hx.annotations) : Hx.annotations,
        scrollIntoView: xx.scrollIntoView || Hx.scrollIntoView
      }
    }

    function FH(xx, Hx, Ox) {
      let rx = Hx.selection,
        Kx = GH(Hx.annotations);
      return Hx.userEvent && (Kx = Kx.concat(zH.userEvent.of(Hx.userEvent))), {
        changes: Hx.changes instanceof mx ? Hx.changes : mx.of(Hx.changes || [], Ox, xx.facet(XH)),
        selection: rx && (rx instanceof Ux ? rx : Ux.single(rx.anchor, rx.head)),
        effects: GH(Hx.effects),
        annotations: Kx,
        scrollIntoView: !!Hx.scrollIntoView
      }
    }

    function uH(xx, Hx, Ox) {
      let rx = FH(xx, Hx.length ? Hx[0] : {}, xx.doc.length);
      Hx.length && !1 === Hx[0].filter && (Ox = !1);
      for (let hx = 1; hx < Hx.length; hx++) {
        !1 === Hx[hx].filter && (Ox = !1);
        let Kx = !!Hx[hx].sequential;
        rx = YH(rx, FH(xx, Hx[hx], Kx ? rx.changes.newLength : xx.doc.length), Kx)
      }
      let Kx = zH.create(xx, rx.changes, rx.selection, rx.effects, rx.annotations, rx.scrollIntoView);
      return function(xx) {
        let Hx = xx.startState,
          Ox = Hx.facet(NH),
          rx = xx;
        for (let Kx = Ox.length - 1; Kx >= 0; Kx--) {
          let hx = Ox[Kx](xx);
          hx && Object.keys(hx).length && (rx = YH(rx, FH(Hx, hx, xx.changes.newLength), !0))
        }
        return rx == xx ? xx : zH.create(Hx, xx.changes, xx.selection, rx.effects, rx.annotations, rx.scrollIntoView)
      }(Ox ? function(xx) {
        let Hx = xx.startState,
          Ox = !0;
        for (let Kx of Hx.facet(IH)) {
          let Hx = Kx(xx);
          if (!1 === Hx) {
            Ox = !1;
            break
          }
          Array.isArray(Hx) && (Ox = !0 === Ox ? Hx : WH(Ox, Hx))
        }
        if (!0 !== Ox) {
          let rx, Kx;
          if (!1 === Ox) Kx = xx.changes.invertedDesc, rx = mx.empty(Hx.doc.length);
          else {
            let Hx = xx.changes.filter(Ox);
            rx = Hx.changes, Kx = Hx.filtered.mapDesc(Hx.changes).invertedDesc
          }
          xx = zH.create(Hx, rx, xx.selection && xx.selection.map(Kx), PH.mapEffects(xx.effects, Kx), xx.annotations, xx.scrollIntoView)
        }
        let rx = Hx.facet(jH);
        for (let Kx = rx.length - 1; Kx >= 0; Kx--) {
          let Ox = rx[Kx](xx);
          xx = Ox instanceof zH ? Ox : Array.isArray(Ox) && 1 == Ox.length && Ox[0] instanceof zH ? Ox[0] : uH(Hx, GH(Ox), !1)
        }
        return xx
      }(Kx) : Kx)
    }
    zH.time = fH.define(), zH.userEvent = fH.define(), zH.addToHistory = fH.define(), zH.remote = fH.define();
    const dH = [];

    function GH(xx) {
      return null == xx ? dH : Array.isArray(xx) ? xx : [xx]
    }
    var bH = function(xx) {
      return xx[xx.Word = 0] = "Word", xx[xx.Space = 1] = "Space", xx[xx.Other = 2] = "Other", xx
    }(bH || (bH = {}));
    const MH = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let QH;
    try {
      QH = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (OO) {}

    function mH(xx) {
      return Hx => {
        if (!/\S/.test(Hx)) return bH.Space;
        if (function(xx) {
            if (QH) return QH.test(xx);
            for (let Hx = 0; Hx < xx.length; Hx++) {
              let Ox = xx[Hx];
              if (/\w/.test(Ox) || Ox > "\x80" && (Ox.toUpperCase() != Ox.toLowerCase() || MH.test(Ox))) return !0
            }
            return !1
          }(Hx)) return bH.Word;
        for (let Ox = 0; Ox < xx.length; Ox++)
          if (Hx.indexOf(xx[Ox]) > -1) return bH.Word;
        return bH.Other
      }
    }
    class sH {
      constructor(xx, Hx, Ox, rx, Kx, hx) {
        this.config = xx, this.doc = Hx, this.selection = Ox, this.values = rx, this.status = xx.statusTemplate.slice(), this.computeSlot = Kx, hx && (hx._state = this);
        for (let cx = 0; cx < this.config.dynamicSlots.length; cx++) SH(this, cx << 1);
        this.computeSlot = null
      }
      field(xx) {
        let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Ox = this.config.address[xx.id];
        if (null != Ox) return SH(this, Ox), DH(this, Ox);
        if (Hx) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
        return uH(this, Hx, !0)
      }
      applyTransaction(xx) {
        let Hx, Ox = this.config,
          {
            base: rx,
            compartments: Kx
          } = Ox;
        for (let cx of xx.effects) cx.is(cH.reconfigure) ? (Ox && (Kx = new Map, Ox.compartments.forEach(((xx, Hx) => Kx.set(Hx, xx))), Ox = null), Kx.set(cx.value.compartment, cx.value.extension)) : cx.is(PH.reconfigure) ? (Ox = null, rx = cx.value) : cx.is(PH.appendConfig) && (Ox = null, rx = GH(rx).concat(cx.value));
        if (Ox) Hx = xx.startState.values.slice();
        else {
          Ox = tH.resolve(rx, Kx, this), Hx = new sH(Ox, this.doc, this.selection, Ox.dynamicSlots.map((() => null)), ((xx, Hx) => Hx.reconfigure(xx, this)), null).values
        }
        let hx = xx.startState.facet(iH) ? xx.newSelection : xx.newSelection.asSingle();
        new sH(Ox, xx.newDoc, hx, Hx, ((Hx, Ox) => Ox.update(Hx, xx)), xx)
      }
      replaceSelection(xx) {
        return "string" == typeof xx && (xx = this.toText(xx)), this.changeByRange((Hx => ({
          changes: {
            from: Hx.from,
            to: Hx.to,
            insert: xx
          },
          range: Ux.cursor(Hx.from + xx.length)
        })))
      }
      changeByRange(xx) {
        let Hx = this.selection,
          Ox = xx(Hx.bN[0]),
          rx = this.changes(Ox.changes),
          Kx = [Ox.range],
          hx = GH(Ox.effects);
        for (let cx = 1; cx < Hx.bN.length; cx++) {
          let Ox = xx(Hx.bN[cx]),
            Jx = this.changes(Ox.changes),
            tx = Jx.map(rx);
          for (let xx = 0; xx < cx; xx++) Kx[xx] = Kx[xx].map(tx);
          let Sx = rx.mapDesc(Jx, !0);
          Kx.push(Ox.range.map(Sx)), rx = rx.compose(tx), hx = PH.mapEffects(hx, tx).concat(PH.mapEffects(GH(Ox.effects), Sx))
        }
        return {
          changes: rx,
          selection: Ux.create(Kx, Hx.mainIndex),
          effects: hx
        }
      }
      changes() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return xx instanceof mx ? xx : mx.of(xx, this.doc.length, this.facet(sH.lineSeparator))
      }
      toText(xx) {
        return jx.of(xx.split(this.facet(sH.lineSeparator) || bx))
      }
      sliceDoc() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(xx, Hx, this.lineBreak)
      }
      facet(xx) {
        let Hx = this.config.address[xx.id];
        return null == Hx ? xx.default : (SH(this, Hx), DH(this, Hx))
      }
      toJSON(xx) {
        let Hx = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (xx)
          for (let Ox in xx) {
            let rx = xx[Ox];
            rx instanceof yx && null != this.config.address[rx.id] && (Hx[Ox] = rx.spec.toJSON(this.field(xx[Ox]), this))
          }
        return Hx
      }
      static fromJSON(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Ox = arguments.length > 2 ? arguments[2] : void 0;
        if (!xx || "string" != typeof xx.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let rx = [];
        if (Ox)
          for (let Kx in Ox)
            if (Object.prototype.hasOwnProperty.call(xx, Kx)) {
              let Hx = Ox[Kx],
                hx = xx[Kx];
              rx.push(Hx.init((xx => Hx.spec.fromJSON(hx, xx))))
            } return sH.create({
          doc: xx.doc,
          selection: Ux.fromJSON(xx.selection),
          extensions: Hx.extensions ? rx.concat([Hx.extensions]) : rx
        })
      }
      static create() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          Hx = tH.resolve(xx.extensions || [], new Map),
          Ox = xx.doc instanceof jx ? xx.doc : jx.of((xx.doc || "").split(Hx.staticFacet(sH.lineSeparator) || bx)),
          rx = xx.selection ? xx.selection instanceof Ux ? xx.selection : Ux.single(xx.selection.anchor, xx.selection.head) : Ux.single(0);
        return qx(rx, Ox.length), Hx.staticFacet(iH) || (rx = rx.asSingle()), new sH(Hx, Ox, rx, Hx.dynamicSlots.map((() => null)), ((xx, Hx) => Hx.create(xx)), null)
      }
      get tabSize() {
        return this.facet(sH.tabSize)
      }
      get lineBreak() {
        return this.facet(sH.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(AH)
      }
      phrase(xx) {
        for (var Hx = arguments.length, Ox = new Array(Hx > 1 ? Hx - 1 : 0), rx = 1; rx < Hx; rx++) Ox[rx - 1] = arguments[rx];
        for (let Kx of this.facet(sH.phrases))
          if (Object.prototype.hasOwnProperty.call(Kx, xx)) {
            xx = Kx[xx];
            break
          } return Ox.length && (xx = xx.replace(/\$(\$|\d*)/g, ((xx, Hx) => {
          if ("$" == Hx) return "$";
          let rx = +(Hx || 1);
          return !rx || rx > Ox.length ? xx : Ox[rx - 1]
        }))), xx
      }
      languageDataAt(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          rx = [];
        for (let Kx of this.facet(oH))
          for (let hx of Kx(this, Hx, Ox)) Object.prototype.hasOwnProperty.call(hx, xx) && rx.push(hx[xx]);
        return rx
      }
      charCategorizer(xx) {
        let Hx = this.languageDataAt("wordChars", xx);
        return mH(Hx.length ? Hx[0] : "")
      }
      wordAt(xx) {
        let {
          text: Hx,
          from: Ox,
          length: rx
        } = this.doc.lineAt(xx), Kx = this.charCategorizer(xx), hx = xx - Ox, cx = xx - Ox;
        for (; hx > 0;) {
          let xx = Fx(Hx, hx, !1);
          if (Kx(Hx.slice(xx, hx)) != bH.Word) break;
          hx = xx
        }
        for (; cx < rx;) {
          let xx = Fx(Hx, cx);
          if (Kx(Hx.slice(cx, xx)) != bH.Word) break;
          cx = xx
        }
        return hx == cx ? null : Ux.range(hx + Ox, cx + Ox)
      }
    }

    function nH(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        rx = {};
      for (let Kx of xx)
        for (let xx of Object.keys(Kx)) {
          let Hx = Kx[xx],
            hx = rx[xx];
          if (void 0 === hx) rx[xx] = Hx;
          else if (hx === Hx || void 0 === Hx);
          else {
            if (!Object.hasOwnProperty.call(Ox, xx)) throw new Error("Config merge conflict for field " + xx);
            rx[xx] = Ox[xx](hx, Hx)
          }
        }
      for (let Kx in Hx) void 0 === rx[Kx] && (rx[Kx] = Hx[Kx]);
      return rx
    }
    sH.allowMultipleSelections = iH, sH.tabSize = Vx.define({
      combine: xx => xx.length ? xx[0] : 4
    }), sH.lineSeparator = XH, sH.readOnly = AH, sH.phrases = Vx.define({
      compare(xx, Hx) {
        let Ox = Object.keys(xx),
          rx = Object.keys(Hx);
        return Ox.length == rx.length && Ox.every((Ox => xx[Ox] == Hx[Ox]))
      }
    }), sH.languageData = oH, sH.changeFilter = IH, sH.transactionFilter = jH, sH.transactionExtender = NH, cH.reconfigure = PH.define();
    class lH {
      eq(xx) {
        return this == xx
      }
      range(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx;
        return pH.create(xx, Hx, this)
      }
    }

    function eH(xx, Hx) {
      return xx == Hx || xx.constructor == Hx.constructor && xx.eq(Hx)
    }
    lH.prototype.startSide = lH.prototype.endSide = 0, lH.prototype.point = !1, lH.prototype.mapMode = Mx.TrackDel;
    class pH {
      constructor(xx, Hx, Ox) {
        this.from = xx, this.to = Hx, this.value = Ox
      }
      static create(xx, Hx, Ox) {
        return new pH(xx, Hx, Ox)
      }
    }

    function EH(xx, Hx) {
      return xx.from - Hx.from || xx.value.startSide - Hx.value.startSide
    }
    class RH {
      constructor(xx, Hx, Ox, rx) {
        this.from = xx, this.to = Hx, this.value = Ox, this.VJx = rx
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Kx = Ox ? this.to : this.from;
        for (let hx = rx, cx = Kx.length;;) {
          if (hx == cx) return hx;
          let rx = hx + cx >> 1,
            Jx = Kx[rx] - xx || (Ox ? this.value[rx].endSide : this.value[rx].startSide) - Hx;
          if (rx == hx) return Jx >= 0 ? hx : cx;
          Jx >= 0 ? cx = rx : hx = rx + 1
        }
      }
      between(xx, Hx, Ox, rx) {
        for (let Kx = this.findIndex(Hx, -1e9, !0), hx = this.findIndex(Ox, 1e9, !1, Kx); Kx < hx; Kx++)
          if (!1 === rx(this.from[Kx] + xx, this.to[Kx] + xx, this.value[Kx])) return !1
      }
      map(xx, Hx) {
        let Ox = [],
          rx = [],
          Kx = [],
          hx = -1,
          cx = -1;
        for (let Jx = 0; Jx < this.value.length; Jx++) {
          let tx, Sx, Dx = this.value[Jx],
            ox = this.from[Jx] + xx,
            ix = this.to[Jx] + xx;
          if (ox == ix) {
            let xx = Hx.mapPos(ox, Dx.startSide, Dx.mapMode);
            if (null == xx) continue;
            if (tx = Sx = xx, Dx.startSide != Dx.endSide && (Sx = Hx.mapPos(ox, Dx.endSide), Sx < tx)) continue
          } else if (tx = Hx.mapPos(ox, Dx.startSide), Sx = Hx.mapPos(ix, Dx.endSide), tx > Sx || tx == Sx && Dx.startSide > 0 && Dx.endSide <= 0) continue;
          (Sx - tx || Dx.endSide - Dx.startSide) < 0 || (hx < 0 && (hx = tx), Dx.point && (cx = Math.max(cx, Sx - tx)), Ox.push(Dx), rx.push(tx - hx), Kx.push(Sx - hx))
        }
        return {
          mapped: Ox.length ? new RH(rx, Kx, Ox, cx) : null,
          pos: hx
        }
      }
    }
    class UH {
      constructor(xx, Hx, Ox, rx) {
        this.chunkPos = xx, this.chunk = Hx, this.nextLayer = Ox, this.VJx = rx
      }
      static create(xx, Hx, Ox, rx) {
        return new UH(xx, Hx, Ox, rx)
      }
      get length() {
        let xx = this.chunk.length - 1;
        return xx < 0 ? 0 : Math.max(this.chunkEnd(xx), this.nextLayer.length)
      }
      get size() {
        if (this.Vo) return 0;
        let xx = this.nextLayer.size;
        for (let Hx of this.chunk) xx += Hx.value.length;
        return xx
      }
      chunkEnd(xx) {
        return this.chunkPos[xx] + this.chunk[xx].length
      }
      update(xx) {
        let {
          add: Hx = [],
          sort: Ox = !1,
          filterFrom: rx = 0,
          filterTo: Kx = this.length
        } = xx, hx = xx.filter;
        if (0 == Hx.length && !hx) return this;
        if (Ox && (Hx = Hx.slice().sort(EH)), this.Vo) return Hx.length ? UH.of(Hx) : this;
        let cx = new VH(this, null, -1).goto(0),
          Jx = 0,
          tx = [],
          Sx = new qH;
        for (; cx.value || Jx < Hx.length;)
          if (Jx < Hx.length && (cx.from - Hx[Jx].from || cx.startSide - Hx[Jx].value.startSide) >= 0) {
            let xx = Hx[Jx++];
            Sx.addInner(xx.from, xx.to, xx.value) || tx.push(xx)
          } else 1 == cx.rangeIndex && cx.chunkIndex < this.chunk.length && (Jx == Hx.length || this.chunkEnd(cx.chunkIndex) < Hx[Jx].from) && (!hx || rx > this.chunkEnd(cx.chunkIndex) || Kx < this.chunkPos[cx.chunkIndex]) && Sx.addChunk(this.chunkPos[cx.chunkIndex], this.chunk[cx.chunkIndex]) ? cx.nextChunk() : ((!hx || rx > cx.to || Kx < cx.from || hx(cx.from, cx.to, cx.value)) && (Sx.addInner(cx.from, cx.to, cx.value) || tx.push(pH.create(cx.from, cx.to, cx.value))), cx.next());
        return Sx.finishInner(this.nextLayer.Vo && !tx.length ? UH.empty : this.nextLayer.update({
          add: tx,
          filter: hx,
          filterFrom: rx,
          filterTo: Kx
        }))
      }
      map(xx) {
        if (xx.empty || this.Vo) return this;
        let Hx = [],
          Ox = [],
          rx = -1;
        for (let hx = 0; hx < this.chunk.length; hx++) {
          let Kx = this.chunkPos[hx],
            cx = this.chunk[hx],
            Jx = xx.touchesRange(Kx, Kx + cx.length);
          if (!1 === Jx) rx = Math.max(rx, cx.VJx), Hx.push(cx), Ox.push(xx.mapPos(Kx));
          else if (!0 === Jx) {
            let {
              mapped: hx,
              pos: Jx
            } = cx.map(Kx, xx);
            hx && (rx = Math.max(rx, hx.VJx), Hx.push(hx), Ox.push(Jx))
          }
        }
        let Kx = this.nextLayer.map(xx);
        return 0 == Hx.length ? Kx : new UH(Ox, Hx, Kx || UH.empty, rx)
      }
      between(xx, Hx, Ox) {
        if (!this.Vo) {
          for (let rx = 0; rx < this.chunk.length; rx++) {
            let Kx = this.chunkPos[rx],
              hx = this.chunk[rx];
            if (Hx >= Kx && xx <= Kx + hx.length && !1 === hx.between(Kx, xx - Kx, Hx - Kx, Ox)) return
          }
          this.nextLayer.between(xx, Hx, Ox)
        }
      }
      iter() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return wH.from([this]).goto(xx)
      }
      get Vo() {
        return this.nextLayer == this
      }
      static iter(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return wH.from(xx).goto(Hx)
      }
      static compare(xx, Hx, Ox, rx) {
        let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          hx = xx.filter((xx => xx.VJx > 0 || !xx.Vo && xx.VJx >= Kx)),
          cx = Hx.filter((xx => xx.VJx > 0 || !xx.Vo && xx.VJx >= Kx)),
          Jx = LH(hx, cx, Ox),
          tx = new ZH(hx, Jx, Kx),
          Sx = new ZH(cx, Jx, Kx);
        Ox.iterGaps(((xx, Hx, Ox) => gH(tx, xx, Sx, Hx, Ox, rx))), Ox.empty && 0 == Ox.length && gH(tx, 0, Sx, 0, 0, rx)
      }
      static eq(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          rx = arguments.length > 3 ? arguments[3] : void 0;
        null == rx && (rx = 999999999);
        let Kx = xx.filter((xx => !xx.Vo && Hx.indexOf(xx) < 0)),
          hx = Hx.filter((Hx => !Hx.Vo && xx.indexOf(Hx) < 0));
        if (Kx.length != hx.length) return !1;
        if (!Kx.length) return !0;
        let cx = LH(Kx, hx),
          Jx = new ZH(Kx, cx, 0).goto(Ox),
          tx = new ZH(hx, cx, 0).goto(Ox);
        for (;;) {
          if (Jx.to != tx.to || !CH(Jx.active, tx.active) || Jx.point && (!tx.point || !eH(Jx.point, tx.point))) return !1;
          if (Jx.to > rx) return !0;
          Jx.next(), tx.next()
        }
      }
      static spans(xx, Hx, Ox, rx) {
        let Kx = new ZH(xx, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(Hx),
          hx = Hx,
          cx = Kx.openStart;
        for (;;) {
          let xx = Math.min(Kx.to, Ox);
          if (Kx.point) {
            let Ox = Kx.activeForPoint(Kx.to),
              Jx = Kx.pointFrom < Hx ? Ox.length + 1 : Kx.point.startSide < 0 ? Ox.length : Math.min(Ox.length, cx);
            rx.point(hx, xx, Kx.point, Ox, Jx, Kx.pointRank), cx = Math.min(Kx.openEnd(xx), Ox.length)
          } else xx > hx && (rx.span(hx, xx, Kx.active, cx), cx = Kx.openEnd(xx));
          if (Kx.to > Ox) return cx + (Kx.point && Kx.to > Ox ? 1 : 0);
          hx = Kx.to, Kx.next()
        }
      }
      static of (xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ox = new qH;
        for (let rx of xx instanceof pH ? [xx] : Hx ? function(xx) {
            if (xx.length > 1)
              for (let Hx = xx[0], Ox = 1; Ox < xx.length; Ox++) {
                let rx = xx[Ox];
                if (EH(Hx, rx) > 0) return xx.slice().sort(EH);
                Hx = rx
              }
            return xx
          }(xx) : xx) Ox.add(rx.from, rx.to, rx.value);
        return Ox.finish()
      }
      static join(xx) {
        if (!xx.length) return UH.empty;
        let Hx = xx[xx.length - 1];
        for (let Ox = xx.length - 2; Ox >= 0; Ox--)
          for (let rx = xx[Ox]; rx != UH.empty; rx = rx.nextLayer) Hx = new UH(rx.chunkPos, rx.chunk, Hx, Math.max(rx.VJx, Hx.VJx));
        return Hx
      }
    }
    UH.empty = new UH([], [], null, -1), UH.empty.nextLayer = UH.empty;
    class qH {
      finishChunk(xx) {
        this.chunks.push(new RH(this.from, this.to, this.value, this.VJx)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.VJx), this.VJx = -1, xx && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.VJx = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(xx, Hx, Ox) {
        this.addInner(xx, Hx, Ox) || (this.nextLayer || (this.nextLayer = new qH)).add(xx, Hx, Ox)
      }
      addInner(xx, Hx, Ox) {
        let rx = xx - this.lastTo || Ox.startSide - this.last.endSide;
        if (rx <= 0 && (xx - this.lastFrom || Ox.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(rx < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = xx), this.from.push(xx - this.chunkStart), this.to.push(Hx - this.chunkStart), this.last = Ox, this.lastFrom = xx, this.lastTo = Hx, this.value.push(Ox), Ox.point && (this.VJx = Math.max(this.VJx, Hx - xx)), !0)
      }
      addChunk(xx, Hx) {
        if ((xx - this.lastTo || Hx.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, Hx.VJx), this.chunks.push(Hx), this.chunkPos.push(xx);
        let Ox = Hx.value.length - 1;
        return this.last = Hx.value[Ox], this.lastFrom = Hx.from[Ox] + xx, this.lastTo = Hx.to[Ox] + xx, !0
      }
      finish() {
        return this.finishInner(UH.empty)
      }
      finishInner(xx) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return xx;
        let Hx = UH.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(xx) : xx, this.setMaxPoint);
        return this.from = null, Hx
      }
    }

    function LH(xx, Hx, Ox) {
      let rx = new Map;
      for (let hx of xx)
        for (let xx = 0; xx < hx.chunk.length; xx++) hx.chunk[xx].VJx <= 0 && rx.set(hx.chunk[xx], hx.chunkPos[xx]);
      let Kx = new Set;
      for (let hx of Hx)
        for (let xx = 0; xx < hx.chunk.length; xx++) {
          let Hx = rx.get(hx.chunk[xx]);
          null == Hx || (Ox ? Ox.mapPos(Hx) : Hx) != hx.chunkPos[xx] || (null === Ox || void 0 === Ox ? void 0 : Ox.touchesRange(Hx, Hx + hx.chunk[xx].length)) || Kx.add(hx.chunk[xx])
        }
      return Kx
    }
    class VH {
      constructor(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = xx, this.skip = Hx, this.wJx = Ox, this.rank = rx
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(xx, Hx, !1), this
      }
      gotoInner(xx, Hx, Ox) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let Hx = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(Hx) || this.layer.chunkEnd(this.chunkIndex) < xx || Hx.VJx < this.wJx)) break;
          this.chunkIndex++, Ox = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let rx = this.layer.chunk[this.chunkIndex].findIndex(xx - this.layer.chunkPos[this.chunkIndex], Hx, !0);
          (!Ox || this.rangeIndex < rx) && this.setRangeIndex(rx)
        }
        this.next()
      }
      forward(xx, Hx) {
        (this.to - xx || this.endSide - Hx) < 0 && this.gotoInner(xx, Hx, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let xx = this.layer.chunkPos[this.chunkIndex],
              Hx = this.layer.chunk[this.chunkIndex],
              Ox = xx + Hx.from[this.rangeIndex];
            if (this.from = Ox, this.to = xx + Hx.to[this.rangeIndex], this.value = Hx.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.wJx < 0 || this.value.point && this.to - this.from >= this.wJx) break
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
    class wH {
      constructor(xx) {
        this.heap = xx
      }
      static from(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          rx = [];
        for (let Kx = 0; Kx < xx.length; Kx++)
          for (let hx = xx[Kx]; !hx.Vo; hx = hx.nextLayer) hx.VJx >= Ox && rx.push(new VH(hx, Hx, Ox, Kx));
        return 1 == rx.length ? rx[0] : new wH(rx)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let Ox of this.heap) Ox.goto(xx, Hx);
        for (let Ox = this.heap.length >> 1; Ox >= 0; Ox--) BH(this.heap, Ox);
        return this.next(), this
      }
      forward(xx, Hx) {
        for (let Ox of this.heap) Ox.forward(xx, Hx);
        for (let Ox = this.heap.length >> 1; Ox >= 0; Ox--) BH(this.heap, Ox);
        (this.to - xx || this.value.endSide - Hx) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let xx = this.heap[0];
          this.from = xx.from, this.to = xx.to, this.value = xx.value, this.rank = xx.rank, xx.value && xx.next(), BH(this.heap, 0)
        }
      }
    }

    function BH(xx, Hx) {
      for (let Ox = xx[Hx];;) {
        let rx = 1 + (Hx << 1);
        if (rx >= xx.length) break;
        let Kx = xx[rx];
        if (rx + 1 < xx.length && Kx.compare(xx[rx + 1]) >= 0 && (Kx = xx[rx + 1], rx++), Ox.compare(Kx) < 0) break;
        xx[rx] = Ox, xx[Hx] = Kx, Hx = rx
      }
    }
    class ZH {
      constructor(xx, Hx, Ox) {
        this.wJx = Ox, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = wH.from(xx, Hx, Ox)
      }
      goto(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(xx, Hx), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = xx, this.endSide = Hx, this.openStart = -1, this.next(), this
      }
      forward(xx, Hx) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - xx || this.active[this.minActive].endSide - Hx) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(xx, Hx)
      }
      removeActive(xx) {
        kH(this.active, xx), kH(this.activeTo, xx), kH(this.activeRank, xx), this.minActive = vH(this.active, this.activeTo)
      }
      addActive(xx) {
        let Hx = 0,
          {
            value: Ox,
            to: rx,
            rank: Kx
          } = this.cursor;
        for (; Hx < this.activeRank.length && (Kx - this.activeRank[Hx] || rx - this.activeTo[Hx]) > 0;) Hx++;
        yH(this.active, Hx, Ox), yH(this.activeTo, Hx, rx), yH(this.activeRank, Hx, Kx), xx && yH(xx, Hx, this.cursor.from), this.minActive = vH(this.active, this.activeTo)
      }
      next() {
        let xx = this.to,
          Hx = this.point;
        this.point = null;
        let Ox = this.openStart < 0 ? [] : null;
        for (;;) {
          let rx = this.minActive;
          if (rx > -1 && (this.activeTo[rx] - this.cursor.from || this.active[rx].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[rx] > xx) {
              this.to = this.activeTo[rx], this.endSide = this.active[rx].endSide;
              break
            }
            this.removeActive(rx), Ox && kH(Ox, rx)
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
                if (!(Hx && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = xx, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = xx.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(Ox), this.cursor.next()
            }
          }
        }
        if (Ox) {
          this.openStart = 0;
          for (let Hx = Ox.length - 1; Hx >= 0 && Ox[Hx] < xx; Hx--) this.openStart++
        }
      }
      activeForPoint(xx) {
        if (!this.active.length) return this.active;
        let Hx = [];
        for (let Ox = this.active.length - 1; Ox >= 0 && !(this.activeRank[Ox] < this.pointRank); Ox--)(this.activeTo[Ox] > xx || this.activeTo[Ox] == xx && this.active[Ox].endSide >= this.point.endSide) && Hx.push(this.active[Ox]);
        return Hx.reverse()
      }
      openEnd(xx) {
        let Hx = 0;
        for (let Ox = this.activeTo.length - 1; Ox >= 0 && this.activeTo[Ox] > xx; Ox--) Hx++;
        return Hx
      }
    }

    function gH(xx, Hx, Ox, rx, Kx, hx) {
      xx.goto(Hx), Ox.goto(rx);
      let cx = rx + Kx,
        Jx = rx,
        tx = rx - Hx,
        Sx = !!hx.boundChange;
      for (let Dx = !1;;) {
        let Hx = xx.to + tx - Ox.to,
          rx = Hx || xx.endSide - Ox.endSide,
          Kx = rx < 0 ? xx.to + tx : Ox.to,
          ox = Math.min(Kx, cx);
        if (xx.point || Ox.point ? (xx.point && Ox.point && eH(xx.point, Ox.point) && CH(xx.activeForPoint(xx.to), Ox.activeForPoint(Ox.to)) || hx.comparePoint(Jx, ox, xx.point, Ox.point), Dx = !1) : (Dx && hx.boundChange(Jx), ox > Jx && !CH(xx.active, Ox.active) && hx.compareRange(Jx, ox, xx.active, Ox.active), Sx && ox < cx && (Hx || xx.openEnd(Kx) != Ox.openEnd(Kx)) && (Dx = !0)), Kx > cx) break;
        Jx = Kx, rx <= 0 && xx.next(), rx >= 0 && Ox.next()
      }
    }

    function CH(xx, Hx) {
      if (xx.length != Hx.length) return !1;
      for (let Ox = 0; Ox < xx.length; Ox++)
        if (xx[Ox] != Hx[Ox] && !eH(xx[Ox], Hx[Ox])) return !1;
      return !0
    }

    function kH(xx, Hx) {
      for (let Ox = Hx, rx = xx.length - 1; Ox < rx; Ox++) xx[Ox] = xx[Ox + 1];
      xx.pop()
    }

    function yH(xx, Hx, Ox) {
      for (let rx = xx.length - 1; rx >= Hx; rx--) xx[rx + 1] = xx[rx];
      xx[Hx] = Ox
    }

    function vH(xx, Hx) {
      let Ox = -1,
        rx = 1e9;
      for (let Kx = 0; Kx < Hx.length; Kx++)(Hx[Kx] - rx || xx[Kx].endSide - xx[Ox].endSide) < 0 && (Ox = Kx, rx = Hx[Kx]);
      return Ox
    }

    function xO(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xx.length,
        rx = 0;
      for (let Kx = 0; Kx < Ox && Kx < xx.length;) 9 == xx.charCodeAt(Kx) ? (rx += Hx - rx % Hx, Kx++) : (rx++, Kx = Fx(xx, Kx));
      return rx
    }

    function HO(xx, Hx, Ox, rx) {
      for (let Kx = 0, hx = 0;;) {
        if (hx >= Hx) return Kx;
        if (Kx == xx.length) break;
        hx += 9 == xx.charCodeAt(Kx) ? Ox - hx % Ox : 1, Kx = Fx(xx, Kx)
      }
      return !0 === rx ? -1 : xx.length
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);