export const id = 655;
export const ids = [655];
export const modules = {
  56585: (xx, px, gx) => {
    gx.d(px, {
      e: () => vp,
      f: () => Xx,
      ChangeSet: () => yx,
      i: () => Bp,
      l: () => Vx,
      n: () => Dp,
      p: () => Sx,
      r: () => ex,
      v: () => Pp,
      y: () => Vp,
      w: () => Mp,
      A: () => Qp,
      D: () => qp,
      F: () => Rx,
      I: () => lx,
      L: () => hp,
      O: () => Tx,
      Q: () => Hx,
      U: () => Jp,
      X: () => pg,
      Y: () => Lx,
      _: () => gg,
      $: () => Cx
    });
    let Zx = [],
      Px = [];

    function Ux(xx) {
      if (xx < 768) return !1;
      for (let px = 0, gx = Zx.length;;) {
        let Ux = px + gx >> 1;
        if (xx < Zx[Ux]) gx = Ux;
        else {
          if (!(xx >= Px[Ux])) return !0;
          px = Ux + 1
        }
        if (px == gx) return !1
      }
    }

    function bx(xx) {
      return xx >= 127462 && xx <= 127487
    }(() => {
      let xx = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((xx => xx ? parseInt(xx, 36) : 1));
      for (let px = 0, gx = 0; px < xx.length; px++)(px % 2 ? Px : Zx).push(gx += xx[px])
    })();
    const Fx = 8205;

    function fx(xx, px) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? zx : kx)(xx, px, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function zx(xx, px, gx) {
      if (px == xx.length) return px;
      px && ax(xx.charCodeAt(px)) && wx(xx.charCodeAt(px - 1)) && px--;
      let Zx = sx(xx, px);
      for (px += Nx(Zx); px < xx.length;) {
        let Px = sx(xx, px);
        if (Zx == Fx || Px == Fx || gx && Ux(Px)) px += Nx(Px), Zx = Px;
        else {
          if (!bx(Px)) break;
          {
            let gx = 0,
              Zx = px - 2;
            for (; Zx >= 0 && bx(sx(xx, Zx));) gx++, Zx -= 2;
            if (gx % 2 == 0) break;
            px += 2
          }
        }
      }
      return px
    }

    function kx(xx, px, gx) {
      for (; px > 0;) {
        let Zx = zx(xx, px - 2, gx);
        if (Zx < px) return Zx;
        px--
      }
      return 0
    }

    function sx(xx, px) {
      let gx = xx.charCodeAt(px);
      if (!wx(gx) || px + 1 == xx.length) return gx;
      let Zx = xx.charCodeAt(px + 1);
      return ax(Zx) ? Zx - 56320 + (gx - 55296 << 10) + 65536 : gx
    }

    function ax(xx) {
      return xx >= 56320 && xx < 57344
    }

    function wx(xx) {
      return xx >= 55296 && xx < 56320
    }

    function Nx(xx) {
      return xx < 65536 ? 1 : 2
    }
    class lx {
      lineAt(xx) {
        if (xx < 0 || xx > this.length) throw new RangeError(`Invalid position ${xx} in document of length ${this.length}`);
        return this.lineInner(xx, !1, 1, 0)
      }
      line(xx) {
        if (xx < 1 || xx > this.lines) throw new RangeError(`Invalid line number ${xx} in ${this.lines}-line document`);
        return this.lineInner(xx, !0, 1, 0)
      }
      replace(xx, px, gx) {
        [xx, px] = ox(this, xx, px);
        let Zx = [];
        return this.decompose(0, xx, Zx, 2), gx.length && gx.decompose(0, gx.length, Zx, 3), this.decompose(px, this.length, Zx, 1), cx.from(Zx, this.length - (px - xx) + gx.length)
      }
      append(xx) {
        return this.replace(this.length, this.length, xx)
      }
      slice(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [xx, px] = ox(this, xx, px);
        let gx = [];
        return this.decompose(xx, px, gx, 0), cx.from(gx, px - xx)
      }
      eq(xx) {
        if (xx == this) return !0;
        if (xx.length != this.length || xx.lines != this.lines) return !1;
        let px = this.scanIdentical(xx, 1),
          gx = this.length - this.scanIdentical(xx, -1),
          Zx = new Yx(this),
          Px = new Yx(xx);
        for (let Ux = px, bx = px;;) {
          if (Zx.next(Ux), Px.next(Ux), Ux = 0, Zx.lineBreak != Px.lineBreak || Zx.done != Px.done || Zx.value != Px.value) return !1;
          if (bx += Zx.value.length, Zx.done || bx >= gx) return !0
        }
      }
      iter() {
        return new Yx(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new qx(this, xx, px)
      }
      iterLines(xx, px) {
        let gx;
        if (null == xx) gx = this.iter();
        else {
          null == px && (px = this.lines + 1);
          let Zx = this.line(xx).from;
          gx = this.iterRange(Zx, Math.max(Zx, px == this.lines + 1 ? this.length : px <= 1 ? 0 : this.line(px - 1).to))
        }
        return new hx(gx)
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
        return 1 != xx.length || xx[0] ? xx.length <= 32 ? new Ix(xx) : cx.from(Ix.split(xx, [])) : lx.empty
      }
    }
    class Ix extends lx {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(xx) {
          let px = -1;
          for (let gx of xx) px += gx.length + 1;
          return px
        }(xx);
        super(), this.text = xx, this.length = px
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(xx, px, gx, Zx) {
        for (let Px = 0;; Px++) {
          let Ux = this.text[Px],
            bx = Zx + Ux.length;
          if ((px ? gx : bx) >= xx) return new nx(Zx, bx, gx, Ux);
          Zx = bx + 1, gx++
        }
      }
      decompose(xx, px, gx, Zx) {
        let Px = xx <= 0 && px >= this.length ? this : new Ix(dx(this.text, xx, px), Math.min(px, this.length) - Math.max(0, xx));
        if (1 & Zx) {
          let xx = gx.pop(),
            px = vx(Px.text, xx.text.slice(), 0, Px.length);
          if (px.length <= 32) gx.push(new Ix(px, xx.length + Px.length));
          else {
            let xx = px.length >> 1;
            gx.push(new Ix(px.slice(0, xx)), new Ix(px.slice(xx)))
          }
        } else gx.push(Px)
      }
      replace(xx, px, gx) {
        if (!(gx instanceof Ix)) return super.replace(xx, px, gx);
        [xx, px] = ox(this, xx, px);
        let Zx = vx(this.text, vx(gx.text, dx(this.text, 0, xx)), px),
          Px = this.length + gx.length - (px - xx);
        return Zx.length <= 32 ? new Ix(Zx, Px) : cx.from(Ix.split(Zx, []), Px)
      }
      sliceString(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [xx, px] = ox(this, xx, px);
        let Zx = "";
        for (let Px = 0, Ux = 0; Px <= px && Ux < this.text.length; Ux++) {
          let bx = this.text[Ux],
            Fx = Px + bx.length;
          Px > xx && Ux && (Zx += gx), xx < Fx && px > Px && (Zx += bx.slice(Math.max(0, xx - Px), px - Px)), Px = Fx + 1
        }
        return Zx
      }
      flatten(xx) {
        for (let px of this.text) xx.push(px)
      }
      scanIdentical() {
        return 0
      }
      static split(xx, px) {
        let gx = [],
          Zx = -1;
        for (let Px of xx) gx.push(Px), Zx += Px.length + 1, 32 == gx.length && (px.push(new Ix(gx, Zx)), gx = [], Zx = -1);
        return Zx > -1 && px.push(new Ix(gx, Zx)), px
      }
    }
    class cx extends lx {
      constructor(xx, px) {
        super(), this.children = xx, this.length = px, this.lines = 0;
        for (let gx of xx) this.lines += gx.lines
      }
      lineInner(xx, px, gx, Zx) {
        for (let Px = 0;; Px++) {
          let Ux = this.children[Px],
            bx = Zx + Ux.length,
            Fx = gx + Ux.lines - 1;
          if ((px ? Fx : bx) >= xx) return Ux.lineInner(xx, px, gx, Zx);
          Zx = bx + 1, gx = Fx + 1
        }
      }
      decompose(xx, px, gx, Zx) {
        for (let Px = 0, Ux = 0; Ux <= px && Px < this.children.length; Px++) {
          let bx = this.children[Px],
            Fx = Ux + bx.length;
          if (xx <= Fx && px >= Ux) {
            let Px = Zx & ((Ux <= xx ? 1 : 0) | (Fx >= px ? 2 : 0));
            Ux >= xx && Fx <= px && !Px ? gx.push(bx) : bx.decompose(xx - Ux, px - Ux, gx, Px)
          }
          Ux = Fx + 1
        }
      }
      replace(xx, px, gx) {
        if ([xx, px] = ox(this, xx, px), gx.lines < this.lines)
          for (let Zx = 0, Px = 0; Zx < this.children.length; Zx++) {
            let Ux = this.children[Zx],
              bx = Px + Ux.length;
            if (xx >= Px && px <= bx) {
              let Fx = Ux.replace(xx - Px, px - Px, gx),
                fx = this.lines - Ux.lines + Fx.lines;
              if (Fx.lines < fx >> 4 && Fx.lines > fx >> 6) {
                let Px = this.children.slice();
                return Px[Zx] = Fx, new cx(Px, this.length - (px - xx) + gx.length)
              }
              return super.replace(Px, bx, Fx)
            }
            Px = bx + 1
          }
        return super.replace(xx, px, gx)
      }
      sliceString(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [xx, px] = ox(this, xx, px);
        let Zx = "";
        for (let Px = 0, Ux = 0; Px < this.children.length && Ux <= px; Px++) {
          let bx = this.children[Px],
            Fx = Ux + bx.length;
          Ux > xx && Px && (Zx += gx), xx < Fx && px > Ux && (Zx += bx.sliceString(xx - Ux, px - Ux, gx)), Ux = Fx + 1
        }
        return Zx
      }
      flatten(xx) {
        for (let px of this.children) px.flatten(xx)
      }
      scanIdentical(xx, px) {
        if (!(xx instanceof cx)) return 0;
        let gx = 0,
          [Zx, Px, Ux, bx] = px > 0 ? [0, 0, this.children.length, xx.children.length] : [this.children.length - 1, xx.children.length - 1, -1, -1];
        for (;; Zx += px, Px += px) {
          if (Zx == Ux || Px == bx) return gx;
          let Fx = this.children[Zx],
            fx = xx.children[Px];
          if (Fx != fx) return gx + Fx.scanIdentical(fx, px);
          gx += Fx.length + 1
        }
      }
      static from(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx.reduce(((xx, px) => xx + px.length + 1), -1),
          gx = 0;
        for (let ax of xx) gx += ax.lines;
        if (gx < 32) {
          let gx = [];
          for (let px of xx) px.flatten(gx);
          return new Ix(gx, px)
        }
        let Zx = Math.max(32, gx >> 5),
          Px = Zx << 1,
          Ux = Zx >> 1,
          bx = [],
          Fx = 0,
          fx = -1,
          zx = [];

        function kx(xx) {
          let px;
          if (xx.lines > Px && xx instanceof cx)
            for (let gx of xx.children) kx(gx);
          else xx.lines > Ux && (Fx > Ux || !Fx) ? (sx(), bx.push(xx)) : xx instanceof Ix && Fx && (px = zx[zx.length - 1]) instanceof Ix && xx.lines + px.lines <= 32 ? (Fx += xx.lines, fx += xx.length + 1, zx[zx.length - 1] = new Ix(px.text.concat(xx.text), px.length + 1 + xx.length)) : (Fx + xx.lines > Zx && sx(), Fx += xx.lines, fx += xx.length + 1, zx.push(xx))
        }

        function sx() {
          0 != Fx && (bx.push(1 == zx.length ? zx[0] : cx.from(zx, fx)), fx = -1, Fx = zx.length = 0)
        }
        for (let ax of xx) kx(ax);
        return sx(), 1 == bx.length ? bx[0] : new cx(bx, px)
      }
    }

    function vx(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let Px = 0, Ux = 0, bx = !0; Ux < xx.length && Px <= Zx; Ux++) {
        let Fx = xx[Ux],
          fx = Px + Fx.length;
        fx >= gx && (fx > Zx && (Fx = Fx.slice(0, Zx - Px)), Px < gx && (Fx = Fx.slice(gx - Px)), bx ? (px[px.length - 1] += Fx, bx = !1) : px.push(Fx)), Px = fx + 1
      }
      return px
    }

    function dx(xx, px, gx) {
      return vx(xx, [""], px, gx)
    }
    lx.empty = new Ix([""], 0);
    class Yx {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = px, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [xx], this.offsets = [px > 0 ? 1 : (xx instanceof Ix ? xx.text.length : xx.children.length) << 1]
      }
      nextInner(xx, px) {
        for (this.done = this.lineBreak = !1;;) {
          let gx = this.nodes.length - 1,
            Zx = this.nodes[gx],
            Px = this.offsets[gx],
            Ux = Px >> 1,
            bx = Zx instanceof Ix ? Zx.text.length : Zx.children.length;
          if (Ux == (px > 0 ? bx : 0)) {
            if (0 == gx) return this.done = !0, this.value = "", this;
            px > 0 && this.offsets[gx - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & Px) == (px > 0 ? 0 : 1)) {
            if (this.offsets[gx] += px, 0 == xx) return this.lineBreak = !0, this.value = "\n", this;
            xx--
          } else if (Zx instanceof Ix) {
            let Px = Zx.text[Ux + (px < 0 ? -1 : 0)];
            if (this.offsets[gx] += px, Px.length > Math.max(0, xx)) return this.value = 0 == xx ? Px : px > 0 ? Px.slice(xx) : Px.slice(0, Px.length - xx), this;
            xx -= Px.length
          } else {
            let Px = Zx.children[Ux + (px < 0 ? -1 : 0)];
            xx > Px.length ? (xx -= Px.length, this.offsets[gx] += px) : (px < 0 && this.offsets[gx]--, this.nodes.push(Px), this.offsets.push(px > 0 ? 1 : (Px instanceof Ix ? Px.text.length : Px.children.length) << 1))
          }
        }
      }
      next() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return xx < 0 && (this.nextInner(-xx, -this.dir), xx = this.value.length), this.nextInner(xx, this.dir)
      }
    }
    class qx {
      constructor(xx, px, gx) {
        this.value = "", this.done = !1, this.cursor = new Yx(xx, px > gx ? -1 : 1), this.pos = px > gx ? xx.length : 0, this.from = Math.min(px, gx), this.to = Math.max(px, gx)
      }
      nextInner(xx, px) {
        if (px < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        xx += Math.max(0, px < 0 ? this.pos - this.to : this.from - this.pos);
        let gx = px < 0 ? this.pos - this.from : this.to - this.pos;
        xx > gx && (xx = gx), gx -= xx;
        let {
          value: Zx
        } = this.cursor.next(xx);
        return this.pos += (Zx.length + xx) * px, this.value = Zx.length <= gx ? Zx : px < 0 ? Zx.slice(Zx.length - gx) : Zx.slice(0, gx), this.done = !this.value, this
      }
      next() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return xx < 0 ? xx = Math.max(xx, this.from - this.pos) : xx > 0 && (xx = Math.min(xx, this.to - this.pos)), this.nextInner(xx, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class hx {
      constructor(xx) {
        this.inner = xx, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: px,
            lineBreak: gx,
            value: Zx
          } = this.inner.next(xx);
        return px && this.afterBreak ? (this.value = "", this.afterBreak = !1) : px ? (this.done = !0, this.value = "") : gx ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = Zx, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (lx.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, Yx.prototype[Symbol.iterator] = qx.prototype[Symbol.iterator] = hx.prototype[Symbol.iterator] = function() {
      return this
    });
    class nx {
      constructor(xx, px, gx, Zx) {
        this.from = xx, this.to = px, this.number = gx, this.text = Zx
      }
      get length() {
        return this.to - this.from
      }
    }

    function ox(xx, px, gx) {
      return [px = Math.max(0, Math.min(xx.length, px)), Math.max(px, Math.min(xx.length, gx))]
    }

    function Lx(xx, px) {
      return fx(xx, px, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function Tx(xx, px) {
      let gx = xx.charCodeAt(px);
      if (!((Zx = gx) >= 55296 && Zx < 56320) || px + 1 == xx.length) return gx;
      var Zx;
      let Px = xx.charCodeAt(px + 1);
      return function(xx) {
        return xx >= 56320 && xx < 57344
      }(Px) ? Px - 56320 + (gx - 55296 << 10) + 65536 : gx
    }

    function Cx(xx) {
      return xx <= 65535 ? String.fromCharCode(xx) : (xx -= 65536, String.fromCharCode(55296 + (xx >> 10), 56320 + (1023 & xx)))
    }

    function Hx(xx) {
      return xx < 65536 ? 1 : 2
    }
    const Bx = /\r\n?|\n/;
    var ex = function(xx) {
      return xx[xx.Simple = 0] = "Simple", xx[xx.TrackDel = 1] = "TrackDel", xx[xx.TrackBefore = 2] = "TrackBefore", xx[xx.TrackAfter = 3] = "TrackAfter", xx
    }(ex || (ex = {}));
    class Xx {
      constructor(xx) {
        this.sections = xx
      }
      get length() {
        let xx = 0;
        for (let px = 0; px < this.sections.length; px += 2) xx += this.sections[px];
        return xx
      }
      get newLength() {
        let xx = 0;
        for (let px = 0; px < this.sections.length; px += 2) {
          let gx = this.sections[px + 1];
          xx += gx < 0 ? this.sections[px] : gx
        }
        return xx
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(xx) {
        for (let px = 0, gx = 0, Zx = 0; px < this.sections.length;) {
          let Px = this.sections[px++],
            Ux = this.sections[px++];
          Ux < 0 ? (xx(gx, Zx, Px), Zx += Px) : Zx += Ux, gx += Px
        }
      }
      iterChangedRanges(xx) {
        Qx(this, xx, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let xx = [];
        for (let px = 0; px < this.sections.length;) {
          let gx = this.sections[px++],
            Zx = this.sections[px++];
          Zx < 0 ? xx.push(gx, Zx) : xx.push(Zx, gx)
        }
        return new Xx(xx)
      }
      composeDesc(xx) {
        return this.empty ? xx : xx.empty ? this : Wx(this, xx)
      }
      mapDesc(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return xx.empty ? this : Kx(this, xx, px)
      }
      mapPos(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ex.Simple,
          Zx = 0,
          Px = 0;
        for (let Ux = 0; Ux < this.sections.length;) {
          let bx = this.sections[Ux++],
            Fx = this.sections[Ux++],
            fx = Zx + bx;
          if (Fx < 0) {
            if (fx > xx) return Px + (xx - Zx);
            Px += bx
          } else {
            if (gx != ex.Simple && fx >= xx && (gx == ex.TrackDel && Zx < xx && fx > xx || gx == ex.TrackBefore && Zx < xx || gx == ex.TrackAfter && fx > xx)) return null;
            if (fx > xx || fx == xx && px < 0 && !bx) return xx == Zx || px < 0 ? Px : Px + Fx;
            Px += Fx
          }
          Zx = fx
        }
        if (xx > Zx) throw new RangeError(`Position ${xx} is out of range for changeset of length ${Zx}`);
        return Px
      }
      touchesRange(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx;
        for (let gx = 0, Zx = 0; gx < this.sections.length && Zx <= px;) {
          let Px = Zx + this.sections[gx++];
          if (this.sections[gx++] >= 0 && Zx <= px && Px >= xx) return !(Zx < xx && Px > px) || "cover";
          Zx = Px
        }
        return !1
      }
      toString() {
        let xx = "";
        for (let px = 0; px < this.sections.length;) {
          let gx = this.sections[px++],
            Zx = this.sections[px++];
          xx += (xx ? " " : "") + gx + (Zx >= 0 ? ":" + Zx : "")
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
    class yx extends Xx {
      constructor(xx, px) {
        super(xx), this.inserted = px
      }
      apply(xx) {
        if (this.length != xx.length) throw new RangeError("Applying change set to a document with the wrong length");
        return Qx(this, ((px, gx, Zx, Px, Ux) => xx = xx.replace(Zx, Zx + (gx - px), Ux)), !1), xx
      }
      mapDesc(xx) {
        return Kx(this, xx, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(xx) {
        let px = this.sections.slice(),
          gx = [];
        for (let Zx = 0, Px = 0; Zx < px.length; Zx += 2) {
          let Ux = px[Zx],
            bx = px[Zx + 1];
          if (bx >= 0) {
            px[Zx] = bx, px[Zx + 1] = Ux;
            let Fx = Zx >> 1;
            for (; gx.length < Fx;) gx.push(lx.empty);
            gx.push(Ux ? xx.slice(Px, Px + Ux) : lx.empty)
          }
          Px += Ux
        }
        return new yx(px, gx)
      }
      compose(xx) {
        return this.empty ? xx : xx.empty ? this : Wx(this, xx, !0)
      }
      map(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return xx.empty ? this : Kx(this, xx, px, !0)
      }
      iterChanges(xx) {
        Qx(this, xx, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return Xx.create(this.sections)
      }
      filter(xx) {
        let px = [],
          gx = [],
          Zx = [],
          Px = new tx(this);
        xx: for (let Ux = 0, bx = 0;;) {
          let Fx = Ux == xx.length ? 1e9 : xx[Ux++];
          for (; bx < Fx || bx == Fx && 0 == Px.len;) {
            if (Px.done) break xx;
            let xx = Math.min(Px.len, Fx - bx);
            Dx(Zx, xx, -1);
            let Ux = -1 == Px.ins ? -1 : 0 == Px.off ? Px.ins : 0;
            Dx(px, xx, Ux), Ux > 0 && Jx(gx, px, Px.text), Px.forward(xx), bx += xx
          }
          let fx = xx[Ux++];
          for (; bx < fx;) {
            if (Px.done) break xx;
            let xx = Math.min(Px.len, fx - bx);
            Dx(px, xx, -1), Dx(Zx, xx, -1 == Px.ins ? -1 : 0 == Px.off ? Px.ins : 0), Px.forward(xx), bx += xx
          }
        }
        return {
          changes: new yx(px, gx),
          filtered: Xx.create(Zx)
        }
      }
      toJSON() {
        let xx = [];
        for (let px = 0; px < this.sections.length; px += 2) {
          let gx = this.sections[px],
            Zx = this.sections[px + 1];
          Zx < 0 ? xx.push(gx) : 0 == Zx ? xx.push([gx]) : xx.push([gx].concat(this.inserted[px >> 1].toJSON()))
        }
        return xx
      }
      static of (xx, px, gx) {
        let Zx = [],
          Px = [],
          Ux = 0,
          bx = null;

        function Fx() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !Zx.length) return;
          Ux < px && Dx(Zx, px - Ux, -1);
          let xx = new yx(Zx, Px);
          bx = bx ? bx.compose(xx.map(bx)) : xx, Zx = [], Px = [], Ux = 0
        }
        return function xx(fx) {
          if (Array.isArray(fx))
            for (let px of fx) xx(px);
          else if (fx instanceof yx) {
            if (fx.length != px) throw new RangeError(`Mismatched change set length (got ${fx.length}, expected ${px})`);
            Fx(), bx = bx ? bx.compose(fx.map(bx)) : fx
          } else {
            let {
              from: xx,
              to: bx = xx,
              insert: zx
            } = fx;
            if (xx > bx || xx < 0 || bx > px) throw new RangeError(`Invalid change range ${xx} to ${bx} (in doc of length ${px})`);
            let kx = zx ? "string" == typeof zx ? lx.of(zx.split(gx || Bx)) : zx : lx.empty,
              sx = kx.length;
            if (xx == bx && 0 == sx) return;
            xx < Ux && Fx(), xx > Ux && Dx(Zx, xx - Ux, -1), Dx(Zx, bx - xx, sx), Jx(Px, Zx, kx), Ux = bx
          }
        }(xx), Fx(!bx), bx
      }
      static empty(xx) {
        return new yx(xx ? [xx, -1] : [], [])
      }
      static fromJSON(xx) {
        if (!Array.isArray(xx)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let px = [],
          gx = [];
        for (let Zx = 0; Zx < xx.length; Zx++) {
          let Px = xx[Zx];
          if ("number" == typeof Px) px.push(Px, -1);
          else {
            if (!Array.isArray(Px) || "number" != typeof Px[0] || Px.some(((xx, px) => px && "string" != typeof xx))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == Px.length) px.push(Px[0], 0);
            else {
              for (; gx.length < Zx;) gx.push(lx.empty);
              gx[Zx] = lx.of(Px.slice(1)), px.push(Px[0], gx[Zx].length)
            }
          }
        }
        return new yx(px, gx)
      }
      static createSet(xx, px) {
        return new yx(xx, px)
      }
    }

    function Dx(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == px && gx <= 0) return;
      let Px = xx.length - 2;
      Px >= 0 && gx <= 0 && gx == xx[Px + 1] ? xx[Px] += px : Px >= 0 && 0 == px && 0 == xx[Px] ? xx[Px + 1] += gx : Zx ? (xx[Px] += px, xx[Px + 1] += gx) : xx.push(px, gx)
    }

    function Jx(xx, px, gx) {
      if (0 == gx.length) return;
      let Zx = px.length - 2 >> 1;
      if (Zx < xx.length) xx[xx.length - 1] = xx[xx.length - 1].append(gx);
      else {
        for (; xx.length < Zx;) xx.push(lx.empty);
        xx.push(gx)
      }
    }

    function Qx(xx, px, gx) {
      let Zx = xx.inserted;
      for (let Px = 0, Ux = 0, bx = 0; bx < xx.sections.length;) {
        let Fx = xx.sections[bx++],
          fx = xx.sections[bx++];
        if (fx < 0) Px += Fx, Ux += Fx;
        else {
          let zx = Px,
            kx = Ux,
            sx = lx.empty;
          for (; zx += Fx, kx += fx, fx && Zx && (sx = sx.append(Zx[bx - 2 >> 1])), !(gx || bx == xx.sections.length || xx.sections[bx + 1] < 0);) Fx = xx.sections[bx++], fx = xx.sections[bx++];
          px(Px, zx, Ux, kx, sx), Px = zx, Ux = kx
        }
      }
    }

    function Kx(xx, px, gx) {
      let Zx = [],
        Px = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        Ux = new tx(xx),
        bx = new tx(px),
        Fx = 0;
      for (let fx = -1;;) {
        if (++Fx > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (Ux.done && bx.len || bx.done && Ux.len) throw new Error("Mismatched change set lengths");
        if (-1 == Ux.ins && -1 == bx.ins) {
          let xx = Math.min(Ux.len, bx.len);
          Dx(Zx, xx, -1), Ux.forward(xx), bx.forward(xx)
        } else if (bx.ins >= 0 && (Ux.ins < 0 || fx == Ux.i || 0 == Ux.off && (bx.len < Ux.len || bx.len == Ux.len && !gx))) {
          let xx = bx.len;
          for (Dx(Zx, bx.ins, -1); xx;) {
            if (++Fx > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let px = Math.min(Ux.len, xx);
            Ux.ins >= 0 && fx < Ux.i && Ux.len <= px && (Dx(Zx, 0, Ux.ins), Px && Jx(Px, Zx, Ux.text), fx = Ux.i), Ux.forward(px), xx -= px
          }
          bx.next()
        } else {
          if (!(Ux.ins >= 0)) {
            if (Ux.done && bx.done) return Px ? yx.createSet(Zx, Px) : Xx.create(Zx);
            throw new Error("Mismatched change set lengths")
          } {
            let xx = 0,
              px = Ux.len;
            for (; px;) {
              if (++Fx > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == bx.ins) {
                let gx = Math.min(px, bx.len);
                xx += gx, px -= gx, bx.forward(gx)
              } else {
                if (!(0 == bx.ins && bx.len < px)) break;
                px -= bx.len, bx.next()
              }
            }
            Dx(Zx, xx, fx < Ux.i ? Ux.ins : 0), Px && fx < Ux.i && Jx(Px, Zx, Ux.text), fx = Ux.i, Ux.forward(Ux.len - px)
          }
        }
      }
    }

    function Wx(xx, px) {
      let gx = [],
        Zx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        Px = new tx(xx),
        Ux = new tx(px),
        bx = 0;
      for (let Fx = !1;;) {
        if (++bx > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (Px.done && Ux.done) return Zx ? yx.createSet(gx, Zx) : Xx.create(gx);
        if (0 == Px.ins) Dx(gx, Px.len, 0, Fx), Px.next();
        else if (0 != Ux.len || Ux.done) {
          if (Px.done || Ux.done) throw new Error("Mismatched change set lengths");
          {
            let xx = Math.min(Px.len2, Ux.len),
              px = gx.length;
            if (-1 == Px.ins) {
              let px = -1 == Ux.ins ? -1 : Ux.off ? 0 : Ux.ins;
              Dx(gx, xx, px, Fx), Zx && px && Jx(Zx, gx, Ux.text)
            } else - 1 == Ux.ins ? (Dx(gx, Px.off ? 0 : Px.len, xx, Fx), Zx && Jx(Zx, gx, Px.textBit(xx))) : (Dx(gx, Px.off ? 0 : Px.len, Ux.off ? 0 : Ux.ins, Fx), Zx && !Ux.off && Jx(Zx, gx, Ux.text));
            Fx = (Px.ins > xx || Ux.ins >= 0 && Ux.len > xx) && (Fx || gx.length > px), Px.forward2(xx), Ux.forward(xx)
          }
        } else Dx(gx, 0, Ux.ins, Fx), Zx && Jx(Zx, gx, Ux.text), Ux.next()
      }
    }
    class tx {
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
        } = this.set, px = this.i - 2 >> 1;
        return px >= xx.length ? lx.empty : xx[px]
      }
      textBit(xx) {
        let {
          inserted: px
        } = this.set, gx = this.i - 2 >> 1;
        return gx >= px.length && !xx ? lx.empty : px[gx].slice(this.off, null == xx ? void 0 : this.off + xx)
      }
      forward(xx) {
        xx == this.len ? this.next() : (this.len -= xx, this.off += xx)
      }
      forward2(xx) {
        -1 == this.ins ? this.forward(xx) : xx == this.ins ? this.next() : (this.ins -= xx, this.off += xx)
      }
    }
    class Ox {
      constructor(xx, px, gx) {
        this.from = xx, this.to = px, this.flags = gx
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
        let px, gx, Zx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? px = gx = xx.mapPos(this.from, Zx) : (px = xx.mapPos(this.from, 1), gx = xx.mapPos(this.to, -1)), px == this.from && gx == this.to ? this : new Ox(px, gx, this.flags)
      }
      extend(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx,
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (xx <= this.anchor && px >= this.anchor) return Vx.range(xx, px, void 0, void 0, gx);
        let Zx = Math.abs(xx - this.anchor) > Math.abs(px - this.anchor) ? xx : px;
        return Vx.range(this.anchor, Zx, void 0, void 0, gx)
      }
      eq(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == xx.anchor && this.head == xx.head && this.goalColumn == xx.goalColumn && (!px || !this.empty || this.assoc == xx.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(xx) {
        if (!xx || "number" != typeof xx.anchor || "number" != typeof xx.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return Vx.range(xx.anchor, xx.head)
      }
      static create(xx, px, gx) {
        return new Ox(xx, px, gx)
      }
    }
    class Vx {
      constructor(xx, px) {
        this.hI = xx, this.mainIndex = px
      }
      map(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return xx.empty ? this : Vx.create(this.hI.map((gx => gx.map(xx, px))), this.mainIndex)
      }
      eq(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.hI.length != xx.hI.length || this.mainIndex != xx.mainIndex) return !1;
        for (let gx = 0; gx < this.hI.length; gx++)
          if (!this.hI[gx].eq(xx.hI[gx], px)) return !1;
        return !0
      }
      get main() {
        return this.hI[this.mainIndex]
      }
      asSingle() {
        return 1 == this.hI.length ? this : new Vx([this.main], 0)
      }
      addRange(xx) {
        let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return Vx.create([xx].concat(this.hI), px ? 0 : this.mainIndex + 1)
      }
      replaceRange(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          gx = this.hI.slice();
        return gx[px] = xx, Vx.create(gx, this.mainIndex)
      }
      toJSON() {
        return {
          hI: this.hI.map((xx => xx.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(xx) {
        if (!xx || !Array.isArray(xx.hI) || "number" != typeof xx.main || xx.main >= xx.hI.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new Vx(xx.hI.map((xx => Ox.fromJSON(xx))), xx.main)
      }
      static single(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx;
        return new Vx([Vx.range(xx, px)], 0)
      }
      static create(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == xx.length) throw new RangeError("A selection needs at least one range");
        for (let gx = 0, Zx = 0; Zx < xx.length; Zx++) {
          let Px = xx[Zx];
          if (Px.empty ? Px.from <= gx : Px.from < gx) return Vx.normalized(xx.slice(), px);
          gx = Px.to
        }
        return new Vx(xx, px)
      }
      static cursor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gx = arguments.length > 2 ? arguments[2] : void 0,
          Zx = arguments.length > 3 ? arguments[3] : void 0;
        return Ox.create(xx, xx, (0 == px ? 0 : px < 0 ? 8 : 16) | (null == gx ? 7 : Math.min(6, gx)) | (null !== Zx && void 0 !== Zx ? Zx : 16777215) << 6)
      }
      static range(xx, px, gx, Zx, Px) {
        let Ux = (null !== gx && void 0 !== gx ? gx : 16777215) << 6 | (null == Zx ? 7 : Math.min(6, Zx));
        return Px || xx == px || (Px = px < xx ? 1 : -1), px < xx ? Ox.create(px, xx, 48 | Ux) : Ox.create(xx, px, (Px ? Px < 0 ? 8 : 16 : 0) | Ux)
      }
      static normalized(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gx = xx[px];
        xx.sort(((xx, px) => xx.from - px.from)), px = xx.indexOf(gx);
        for (let Zx = 1; Zx < xx.length; Zx++) {
          let gx = xx[Zx],
            Px = xx[Zx - 1];
          if (gx.empty ? gx.from <= Px.to : gx.from < Px.to) {
            let Ux = Px.from,
              bx = Math.max(gx.to, Px.to);
            Zx <= px && px--, xx.splice(--Zx, 2, gx.anchor > gx.head ? Vx.range(bx, Ux) : Vx.range(Ux, bx))
          }
        }
        return new Vx(xx, px)
      }
    }

    function Mx(xx, px) {
      for (let gx of xx.hI)
        if (gx.to > px) throw new RangeError("Selection points outside of document")
    }
    let Gx = 0;
    class Sx {
      constructor(xx, px, gx, Zx, Px) {
        this.combine = xx, this.compareInput = px, this.compare = gx, this.isStatic = Zx, this.id = Gx++, this.default = xx([]), this.extensions = "function" == typeof Px ? Px(this) : Px
      }
      get reader() {
        return this
      }
      static define() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new Sx(xx.combine || (xx => xx), xx.compareInput || ((xx, px) => xx === px), xx.compare || (xx.combine ? (xx, px) => xx === px : ux), !!xx.static, xx.enables)
      }
      of(xx) {
        return new ix([], this, 0, xx)
      }
      compute(xx, px) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new ix(xx, this, 1, px)
      }
      computeN(xx, px) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new ix(xx, this, 2, px)
      }
      from(xx, px) {
        return px || (px = xx => xx), this.compute([xx], (gx => px(gx.field(xx))))
      }
    }

    function ux(xx, px) {
      return xx == px || xx.length == px.length && xx.every(((xx, gx) => xx === px[gx]))
    }
    class ix {
      constructor(xx, px, gx, Zx) {
        this.dependencies = xx, this.facet = px, this.type = gx, this.value = Zx, this.id = Gx++
      }
      dynamicSlot(xx) {
        var px;
        let gx = this.value,
          Zx = this.facet.compareInput,
          Px = this.id,
          Ux = xx[Px] >> 1,
          bx = 2 == this.type,
          Fx = !1,
          fx = !1,
          zx = [];
        for (let kx of this.dependencies) "doc" == kx ? Fx = !0 : "selection" == kx ? fx = !0 : 0 == (1 & (null !== (px = xx[kx.id]) && void 0 !== px ? px : 1)) && zx.push(xx[kx.id]);
        return {
          create: xx => (xx.values[Ux] = gx(xx), 1),
          update(xx, px) {
            if (Fx && px.docChanged || fx && (px.docChanged || px.selection) || mx(xx, zx)) {
              let px = gx(xx);
              if (bx ? !rx(px, xx.values[Ux], Zx) : !Zx(px, xx.values[Ux])) return xx.values[Ux] = px, 1
            }
            return 0
          },
          reconfigure: (xx, px) => {
            let Fx, fx = px.config.address[Px];
            if (null != fx) {
              let Px = kp(px, fx);
              if (this.dependencies.every((gx => gx instanceof Sx ? px.facet(gx) === xx.facet(gx) : !(gx instanceof Rx) || px.field(gx, !1) == xx.field(gx, !1))) || (bx ? rx(Fx = gx(xx), Px, Zx) : Zx(Fx = gx(xx), Px))) return xx.values[Ux] = Px, 0
            } else Fx = gx(xx);
            return xx.values[Ux] = Fx, 1
          }
        }
      }
    }

    function rx(xx, px, gx) {
      if (xx.length != px.length) return !1;
      for (let Zx = 0; Zx < xx.length; Zx++)
        if (!gx(xx[Zx], px[Zx])) return !1;
      return !0
    }

    function mx(xx, px) {
      let gx = !1;
      for (let Zx of px) 1 & zp(xx, Zx) && (gx = !0);
      return gx
    }

    function Ex(xx, px, gx) {
      let Zx = gx.map((px => xx[px.id])),
        Px = gx.map((xx => xx.type)),
        Ux = Zx.filter((xx => !(1 & xx))),
        bx = xx[px.id] >> 1;

      function Fx(xx) {
        let gx = [];
        for (let px = 0; px < Zx.length; px++) {
          let Ux = kp(xx, Zx[px]);
          if (2 == Px[px])
            for (let xx of Ux) gx.push(xx);
          else gx.push(Ux)
        }
        return px.combine(gx)
      }
      return {
        create(xx) {
          for (let px of Zx) zp(xx, px);
          return xx.values[bx] = Fx(xx), 1
        },
        update(xx, gx) {
          if (!mx(xx, Ux)) return 0;
          let Zx = Fx(xx);
          return px.compare(Zx, xx.values[bx]) ? 0 : (xx.values[bx] = Zx, 1)
        },
        reconfigure(xx, Px) {
          let Ux = mx(xx, Zx),
            fx = Px.config.facets[px.id],
            zx = Px.facet(px);
          if (fx && !Ux && ux(gx, fx)) return xx.values[bx] = zx, 0;
          let kx = Fx(xx);
          return px.compare(kx, zx) ? (xx.values[bx] = zx, 0) : (xx.values[bx] = kx, 1)
        }
      }
    }
    const jx = Sx.define({
      static: !0
    });
    class Rx {
      constructor(xx, px, gx, Zx, Px) {
        this.id = xx, this.createF = px, this.updateF = gx, this.compareF = Zx, this.spec = Px, this.provides = void 0
      }
      static define(xx) {
        let px = new Rx(Gx++, xx.create, xx.update, xx.compare || ((xx, px) => xx === px), xx);
        return xx.provide && (px.provides = xx.provide(px)), px
      }
      create(xx) {
        let px = xx.facet(jx).find((xx => xx.field == this));
        return ((null === px || void 0 === px ? void 0 : px.create) || this.createF)(xx)
      }
      slot(xx) {
        let px = xx[this.id] >> 1;
        return {
          create: xx => (xx.values[px] = this.create(xx), 1),
          update: (xx, gx) => {
            let Zx = xx.values[px],
              Px = this.updateF(Zx, gx);
            return this.compareF(Zx, Px) ? 0 : (xx.values[px] = Px, 1)
          },
          reconfigure: (xx, gx) => {
            let Zx, Px = xx.facet(jx),
              Ux = gx.facet(jx);
            return (Zx = Px.find((xx => xx.field == this))) && Zx != Ux.find((xx => xx.field == this)) ? (xx.values[px] = Zx.create(xx), 1) : null != gx.config.address[this.id] ? (xx.values[px] = gx.field(this), 0) : (xx.values[px] = this.create(xx), 1)
          }
        }
      }
      init(xx) {
        return [this, jx.of({
          field: this,
          create: xx
        })]
      }
      get extension() {
        return this
      }
    }
    const Ax = 4,
      xp = 3,
      pp = 2,
      gp = 1;

    function Zp(xx) {
      return px => new Up(px, xx)
    }
    const Pp = {
      highest: Zp(0),
      high: Zp(gp),
      default: Zp(pp),
      low: Zp(xp),
      lowest: Zp(Ax)
    };
    class Up {
      constructor(xx, px) {
        this.inner = xx, this.prec = px
      }
    }
    class bp {
      of(xx) {
        return new Fp(this, xx)
      }
      reconfigure(xx) {
        return bp.reconfigure.of({
          compartment: this,
          extension: xx
        })
      }
      get(xx) {
        return xx.config.compartments.get(this)
      }
    }
    class Fp {
      constructor(xx, px) {
        this.compartment = xx, this.inner = px
      }
    }
    class fp {
      constructor(xx, px, gx, Zx, Px, Ux) {
        for (this.base = xx, this.compartments = px, this.dynamicSlots = gx, this.address = Zx, this.staticValues = Px, this.facets = Ux, this.statusTemplate = []; this.statusTemplate.length < gx.length;) this.statusTemplate.push(0)
      }
      staticFacet(xx) {
        let px = this.address[xx.id];
        return null == px ? xx.default : this.staticValues[px >> 1]
      }
      static resolve(xx, px, gx) {
        let Zx = [],
          Px = Object.create(null),
          Ux = new Map;
        for (let sx of function(xx, px, gx) {
            let Zx = [
                [],
                [],
                [],
                [],
                []
              ],
              Px = new Map;

            function Ux(xx, bx) {
              let Fx = Px.get(xx);
              if (null != Fx) {
                if (Fx <= bx) return;
                let px = Zx[Fx].indexOf(xx);
                px > -1 && Zx[Fx].splice(px, 1), xx instanceof Fp && gx.delete(xx.compartment)
              }
              if (Px.set(xx, bx), Array.isArray(xx))
                for (let px of xx) Ux(px, bx);
              else if (xx instanceof Fp) {
                if (gx.has(xx.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let Zx = px.get(xx.compartment) || xx.inner;
                gx.set(xx.compartment, Zx), Ux(Zx, bx)
              } else if (xx instanceof Up) Ux(xx.inner, xx.prec);
              else if (xx instanceof Rx) Zx[bx].push(xx), xx.provides && Ux(xx.provides, bx);
              else if (xx instanceof ix) Zx[bx].push(xx), xx.facet.extensions && Ux(xx.facet.extensions, pp);
              else {
                let px = xx.extension;
                if (!px) throw new Error(`Unrecognized extension value in extension set (${xx}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                Ux(px, bx)
              }
            }
            return Ux(xx, pp), Zx.reduce(((xx, px) => xx.concat(px)))
          }(xx, px, Ux)) sx instanceof Rx ? Zx.push(sx) : (Px[sx.facet.id] || (Px[sx.facet.id] = [])).push(sx);
        let bx = Object.create(null),
          Fx = [],
          fx = [];
        for (let sx of Zx) bx[sx.id] = fx.length << 1, fx.push((xx => sx.slot(xx)));
        let zx = null === gx || void 0 === gx ? void 0 : gx.config.facets;
        for (let sx in Px) {
          let xx = Px[sx],
            px = xx[0].facet,
            Zx = zx && zx[sx] || [];
          if (xx.every((xx => 0 == xx.type)))
            if (bx[px.id] = Fx.length << 1 | 1, ux(Zx, xx)) Fx.push(gx.facet(px));
            else {
              let Zx = px.combine(xx.map((xx => xx.value)));
              Fx.push(gx && px.compare(Zx, gx.facet(px)) ? gx.facet(px) : Zx)
            }
          else {
            for (let px of xx) 0 == px.type ? (bx[px.id] = Fx.length << 1 | 1, Fx.push(px.value)) : (bx[px.id] = fx.length << 1, fx.push((xx => px.dynamicSlot(xx))));
            bx[px.id] = fx.length << 1, fx.push((gx => Ex(gx, px, xx)))
          }
        }
        let kx = fx.map((xx => xx(bx)));
        return new fp(xx, Ux, kx, bx, Fx, Px)
      }
    }

    function zp(xx, px) {
      if (1 & px) return 2;
      let gx = px >> 1,
        Zx = xx.status[gx];
      if (4 == Zx) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & Zx) return Zx;
      xx.status[gx] = 4;
      let Px = xx.computeSlot(xx, xx.config.dynamicSlots[gx]);
      return xx.status[gx] = 2 | Px
    }

    function kp(xx, px) {
      return 1 & px ? xx.config.staticValues[px >> 1] : xx.values[px >> 1]
    }
    const sp = Sx.define(),
      ap = Sx.define({
        combine: xx => xx.some((xx => xx)),
        static: !0
      }),
      wp = Sx.define({
        combine: xx => xx.length ? xx[0] : void 0,
        static: !0
      }),
      Np = Sx.define(),
      lp = Sx.define(),
      Ip = Sx.define(),
      cp = Sx.define({
        combine: xx => !!xx.length && xx[0]
      });
    class vp {
      constructor(xx, px) {
        this.type = xx, this.value = px
      }
      static define() {
        return new dp
      }
    }
    class dp {
      of(xx) {
        return new vp(this, xx)
      }
    }
    class Yp {
      constructor(xx) {
        this.map = xx
      }
      of(xx) {
        return new qp(this, xx)
      }
    }
    class qp {
      constructor(xx, px) {
        this.type = xx, this.value = px
      }
      map(xx) {
        let px = this.type.map(this.value, xx);
        return void 0 === px ? void 0 : px == this.value ? this : new qp(this.type, px)
      }
      is(xx) {
        return this.type == xx
      }
      static define() {
        return new Yp((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (xx => xx))
      }
      static mapEffects(xx, px) {
        if (!xx.length) return xx;
        let gx = [];
        for (let Zx of xx) {
          let xx = Zx.map(px);
          xx && gx.push(xx)
        }
        return gx
      }
    }
    qp.reconfigure = qp.define(), qp.appendConfig = qp.define();
    class hp {
      constructor(xx, px, gx, Zx, Px, Ux) {
        this.startState = xx, this.changes = px, this.selection = gx, this.effects = Zx, this.annotations = Px, this.scrollIntoView = Ux, this._doc = null, this._state = null, gx && Mx(gx, px.newLength), Px.some((xx => xx.type == hp.time)) || (this.annotations = Px.concat(hp.time.of(Date.now())))
      }
      static create(xx, px, gx, Zx, Px, Ux) {
        return new hp(xx, px, gx, Zx, Px, Ux)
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
        for (let px of this.annotations)
          if (px.type == xx) return px.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(xx) {
        let px = this.annotation(hp.userEvent);
        return !(!px || !(px == xx || px.length > xx.length && px.slice(0, xx.length) == xx && "." == px[xx.length]))
      }
    }

    function np(xx, px) {
      let gx = [];
      for (let Zx = 0, Px = 0;;) {
        let Ux, bx;
        if (Zx < xx.length && (Px == px.length || px[Px] >= xx[Zx])) Ux = xx[Zx++], bx = xx[Zx++];
        else {
          if (!(Px < px.length)) return gx;
          Ux = px[Px++], bx = px[Px++]
        }!gx.length || gx[gx.length - 1] < Ux ? gx.push(Ux, bx) : gx[gx.length - 1] < bx && (gx[gx.length - 1] = bx)
      }
    }

    function op(xx, px, gx) {
      var Zx;
      let Px, Ux, bx;
      return gx ? (Px = px.changes, Ux = yx.empty(px.changes.length), bx = xx.changes.compose(px.changes)) : (Px = px.changes.map(xx.changes), Ux = xx.changes.mapDesc(px.changes, !0), bx = xx.changes.compose(Px)), {
        changes: bx,
        selection: px.selection ? px.selection.map(Ux) : null === (Zx = xx.selection) || void 0 === Zx ? void 0 : Zx.map(Px),
        effects: qp.mapEffects(xx.effects, Px).concat(qp.mapEffects(px.effects, Ux)),
        annotations: xx.annotations.length ? xx.annotations.concat(px.annotations) : px.annotations,
        scrollIntoView: xx.scrollIntoView || px.scrollIntoView
      }
    }

    function Lp(xx, px, gx) {
      let Zx = px.selection,
        Px = Hp(px.annotations);
      return px.userEvent && (Px = Px.concat(hp.userEvent.of(px.userEvent))), {
        changes: px.changes instanceof yx ? px.changes : yx.of(px.changes || [], gx, xx.facet(wp)),
        selection: Zx && (Zx instanceof Vx ? Zx : Vx.single(Zx.anchor, Zx.head)),
        effects: Hp(px.effects),
        annotations: Px,
        scrollIntoView: !!px.scrollIntoView
      }
    }

    function Tp(xx, px, gx) {
      let Zx = Lp(xx, px.length ? px[0] : {}, xx.doc.length);
      px.length && !1 === px[0].filter && (gx = !1);
      for (let Ux = 1; Ux < px.length; Ux++) {
        !1 === px[Ux].filter && (gx = !1);
        let Px = !!px[Ux].sequential;
        Zx = op(Zx, Lp(xx, px[Ux], Px ? Zx.changes.newLength : xx.doc.length), Px)
      }
      let Px = hp.create(xx, Zx.changes, Zx.selection, Zx.effects, Zx.annotations, Zx.scrollIntoView);
      return function(xx) {
        let px = xx.startState,
          gx = px.facet(Ip),
          Zx = xx;
        for (let Px = gx.length - 1; Px >= 0; Px--) {
          let Ux = gx[Px](xx);
          Ux && Object.keys(Ux).length && (Zx = op(Zx, Lp(px, Ux, xx.changes.newLength), !0))
        }
        return Zx == xx ? xx : hp.create(px, xx.changes, xx.selection, Zx.effects, Zx.annotations, Zx.scrollIntoView)
      }(gx ? function(xx) {
        let px = xx.startState,
          gx = !0;
        for (let Px of px.facet(Np)) {
          let px = Px(xx);
          if (!1 === px) {
            gx = !1;
            break
          }
          Array.isArray(px) && (gx = !0 === gx ? px : np(gx, px))
        }
        if (!0 !== gx) {
          let Zx, Px;
          if (!1 === gx) Px = xx.changes.invertedDesc, Zx = yx.empty(px.doc.length);
          else {
            let px = xx.changes.filter(gx);
            Zx = px.changes, Px = px.filtered.mapDesc(px.changes).invertedDesc
          }
          xx = hp.create(px, Zx, xx.selection && xx.selection.map(Px), qp.mapEffects(xx.effects, Px), xx.annotations, xx.scrollIntoView)
        }
        let Zx = px.facet(lp);
        for (let Px = Zx.length - 1; Px >= 0; Px--) {
          let gx = Zx[Px](xx);
          xx = gx instanceof hp ? gx : Array.isArray(gx) && 1 == gx.length && gx[0] instanceof hp ? gx[0] : Tp(px, Hp(gx), !1)
        }
        return xx
      }(Px) : Px)
    }
    hp.time = vp.define(), hp.userEvent = vp.define(), hp.addToHistory = vp.define(), hp.remote = vp.define();
    const Cp = [];

    function Hp(xx) {
      return null == xx ? Cp : Array.isArray(xx) ? xx : [xx]
    }
    var Bp = function(xx) {
      return xx[xx.Word = 0] = "Word", xx[xx.Space = 1] = "Space", xx[xx.Other = 2] = "Other", xx
    }(Bp || (Bp = {}));
    const ep = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let Xp;
    try {
      Xp = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (Zg) {}

    function yp(xx) {
      return px => {
        if (!/\S/.test(px)) return Bp.Space;
        if (function(xx) {
            if (Xp) return Xp.test(xx);
            for (let px = 0; px < xx.length; px++) {
              let gx = xx[px];
              if (/\w/.test(gx) || gx > "\x80" && (gx.toUpperCase() != gx.toLowerCase() || ep.test(gx))) return !0
            }
            return !1
          }(px)) return Bp.Word;
        for (let gx = 0; gx < xx.length; gx++)
          if (px.indexOf(xx[gx]) > -1) return Bp.Word;
        return Bp.Other
      }
    }
    class Dp {
      constructor(xx, px, gx, Zx, Px, Ux) {
        this.config = xx, this.doc = px, this.selection = gx, this.values = Zx, this.status = xx.statusTemplate.slice(), this.computeSlot = Px, Ux && (Ux._state = this);
        for (let bx = 0; bx < this.config.dynamicSlots.length; bx++) zp(this, bx << 1);
        this.computeSlot = null
      }
      field(xx) {
        let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          gx = this.config.address[xx.id];
        if (null != gx) return zp(this, gx), kp(this, gx);
        if (px) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
        return Tp(this, px, !0)
      }
      applyTransaction(xx) {
        let px, gx = this.config,
          {
            base: Zx,
            compartments: Px
          } = gx;
        for (let bx of xx.effects) bx.is(bp.reconfigure) ? (gx && (Px = new Map, gx.compartments.forEach(((xx, px) => Px.set(px, xx))), gx = null), Px.set(bx.value.compartment, bx.value.extension)) : bx.is(qp.reconfigure) ? (gx = null, Zx = bx.value) : bx.is(qp.appendConfig) && (gx = null, Zx = Hp(Zx).concat(bx.value));
        if (gx) px = xx.startState.values.slice();
        else {
          gx = fp.resolve(Zx, Px, this), px = new Dp(gx, this.doc, this.selection, gx.dynamicSlots.map((() => null)), ((xx, px) => px.reconfigure(xx, this)), null).values
        }
        let Ux = xx.startState.facet(ap) ? xx.newSelection : xx.newSelection.asSingle();
        new Dp(gx, xx.newDoc, Ux, px, ((px, gx) => gx.update(px, xx)), xx)
      }
      replaceSelection(xx) {
        return "string" == typeof xx && (xx = this.toText(xx)), this.changeByRange((px => ({
          changes: {
            from: px.from,
            to: px.to,
            insert: xx
          },
          range: Vx.cursor(px.from + xx.length)
        })))
      }
      changeByRange(xx) {
        let px = this.selection,
          gx = xx(px.hI[0]),
          Zx = this.changes(gx.changes),
          Px = [gx.range],
          Ux = Hp(gx.effects);
        for (let bx = 1; bx < px.hI.length; bx++) {
          let gx = xx(px.hI[bx]),
            Fx = this.changes(gx.changes),
            fx = Fx.map(Zx);
          for (let xx = 0; xx < bx; xx++) Px[xx] = Px[xx].map(fx);
          let zx = Zx.mapDesc(Fx, !0);
          Px.push(gx.range.map(zx)), Zx = Zx.compose(fx), Ux = qp.mapEffects(Ux, fx).concat(qp.mapEffects(Hp(gx.effects), zx))
        }
        return {
          changes: Zx,
          selection: Vx.create(Px, px.mainIndex),
          effects: Ux
        }
      }
      changes() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return xx instanceof yx ? xx : yx.of(xx, this.doc.length, this.facet(Dp.lineSeparator))
      }
      toText(xx) {
        return lx.of(xx.split(this.facet(Dp.lineSeparator) || Bx))
      }
      sliceDoc() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(xx, px, this.lineBreak)
      }
      facet(xx) {
        let px = this.config.address[xx.id];
        return null == px ? xx.default : (zp(this, px), kp(this, px))
      }
      toJSON(xx) {
        let px = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (xx)
          for (let gx in xx) {
            let Zx = xx[gx];
            Zx instanceof Rx && null != this.config.address[Zx.id] && (px[gx] = Zx.spec.toJSON(this.field(xx[gx]), this))
          }
        return px
      }
      static fromJSON(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          gx = arguments.length > 2 ? arguments[2] : void 0;
        if (!xx || "string" != typeof xx.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let Zx = [];
        if (gx)
          for (let Px in gx)
            if (Object.prototype.hasOwnProperty.call(xx, Px)) {
              let px = gx[Px],
                Ux = xx[Px];
              Zx.push(px.init((xx => px.spec.fromJSON(Ux, xx))))
            } return Dp.create({
          doc: xx.doc,
          selection: Vx.fromJSON(xx.selection),
          extensions: px.extensions ? Zx.concat([px.extensions]) : Zx
        })
      }
      static create() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          px = fp.resolve(xx.extensions || [], new Map),
          gx = xx.doc instanceof lx ? xx.doc : lx.of((xx.doc || "").split(px.staticFacet(Dp.lineSeparator) || Bx)),
          Zx = xx.selection ? xx.selection instanceof Vx ? xx.selection : Vx.single(xx.selection.anchor, xx.selection.head) : Vx.single(0);
        return Mx(Zx, gx.length), px.staticFacet(ap) || (Zx = Zx.asSingle()), new Dp(px, gx, Zx, px.dynamicSlots.map((() => null)), ((xx, px) => px.create(xx)), null)
      }
      get tabSize() {
        return this.facet(Dp.tabSize)
      }
      get lineBreak() {
        return this.facet(Dp.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(cp)
      }
      phrase(xx) {
        for (var px = arguments.length, gx = new Array(px > 1 ? px - 1 : 0), Zx = 1; Zx < px; Zx++) gx[Zx - 1] = arguments[Zx];
        for (let Px of this.facet(Dp.phrases))
          if (Object.prototype.hasOwnProperty.call(Px, xx)) {
            xx = Px[xx];
            break
          } return gx.length && (xx = xx.replace(/\$(\$|\d*)/g, ((xx, px) => {
          if ("$" == px) return "$";
          let Zx = +(px || 1);
          return !Zx || Zx > gx.length ? xx : gx[Zx - 1]
        }))), xx
      }
      languageDataAt(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          Zx = [];
        for (let Px of this.facet(sp))
          for (let Ux of Px(this, px, gx)) Object.prototype.hasOwnProperty.call(Ux, xx) && Zx.push(Ux[xx]);
        return Zx
      }
      charCategorizer(xx) {
        let px = this.languageDataAt("wordChars", xx);
        return yp(px.length ? px[0] : "")
      }
      wordAt(xx) {
        let {
          text: px,
          from: gx,
          length: Zx
        } = this.doc.lineAt(xx), Px = this.charCategorizer(xx), Ux = xx - gx, bx = xx - gx;
        for (; Ux > 0;) {
          let xx = Lx(px, Ux, !1);
          if (Px(px.slice(xx, Ux)) != Bp.Word) break;
          Ux = xx
        }
        for (; bx < Zx;) {
          let xx = Lx(px, bx);
          if (Px(px.slice(bx, xx)) != Bp.Word) break;
          bx = xx
        }
        return Ux == bx ? null : Vx.range(Ux + gx, bx + gx)
      }
    }

    function Jp(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        Zx = {};
      for (let Px of xx)
        for (let xx of Object.keys(Px)) {
          let px = Px[xx],
            Ux = Zx[xx];
          if (void 0 === Ux) Zx[xx] = px;
          else if (Ux === px || void 0 === px);
          else {
            if (!Object.hasOwnProperty.call(gx, xx)) throw new Error("Config merge conflict for field " + xx);
            Zx[xx] = gx[xx](Ux, px)
          }
        }
      for (let Px in px) void 0 === Zx[Px] && (Zx[Px] = px[Px]);
      return Zx
    }
    Dp.allowMultipleSelections = ap, Dp.tabSize = Sx.define({
      combine: xx => xx.length ? xx[0] : 4
    }), Dp.lineSeparator = wp, Dp.readOnly = cp, Dp.phrases = Sx.define({
      compare(xx, px) {
        let gx = Object.keys(xx),
          Zx = Object.keys(px);
        return gx.length == Zx.length && gx.every((gx => xx[gx] == px[gx]))
      }
    }), Dp.languageData = sp, Dp.changeFilter = Np, Dp.transactionFilter = lp, Dp.transactionExtender = Ip, bp.reconfigure = qp.define();
    class Qp {
      eq(xx) {
        return this == xx
      }
      range(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx;
        return Wp.create(xx, px, this)
      }
    }

    function Kp(xx, px) {
      return xx == px || xx.constructor == px.constructor && xx.eq(px)
    }
    Qp.prototype.startSide = Qp.prototype.endSide = 0, Qp.prototype.point = !1, Qp.prototype.mapMode = ex.TrackDel;
    class Wp {
      constructor(xx, px, gx) {
        this.from = xx, this.to = px, this.value = gx
      }
      static create(xx, px, gx) {
        return new Wp(xx, px, gx)
      }
    }

    function tp(xx, px) {
      return xx.from - px.from || xx.value.startSide - px.value.startSide
    }
    class Op {
      constructor(xx, px, gx, Zx) {
        this.from = xx, this.to = px, this.value = gx, this.xzx = Zx
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Px = gx ? this.to : this.from;
        for (let Ux = Zx, bx = Px.length;;) {
          if (Ux == bx) return Ux;
          let Zx = Ux + bx >> 1,
            Fx = Px[Zx] - xx || (gx ? this.value[Zx].endSide : this.value[Zx].startSide) - px;
          if (Zx == Ux) return Fx >= 0 ? Ux : bx;
          Fx >= 0 ? bx = Zx : Ux = Zx + 1
        }
      }
      between(xx, px, gx, Zx) {
        for (let Px = this.findIndex(px, -1e9, !0), Ux = this.findIndex(gx, 1e9, !1, Px); Px < Ux; Px++)
          if (!1 === Zx(this.from[Px] + xx, this.to[Px] + xx, this.value[Px])) return !1
      }
      map(xx, px) {
        let gx = [],
          Zx = [],
          Px = [],
          Ux = -1,
          bx = -1;
        for (let Fx = 0; Fx < this.value.length; Fx++) {
          let fx, zx, kx = this.value[Fx],
            sx = this.from[Fx] + xx,
            ax = this.to[Fx] + xx;
          if (sx == ax) {
            let xx = px.mapPos(sx, kx.startSide, kx.mapMode);
            if (null == xx) continue;
            if (fx = zx = xx, kx.startSide != kx.endSide && (zx = px.mapPos(sx, kx.endSide), zx < fx)) continue
          } else if (fx = px.mapPos(sx, kx.startSide), zx = px.mapPos(ax, kx.endSide), fx > zx || fx == zx && kx.startSide > 0 && kx.endSide <= 0) continue;
          (zx - fx || kx.endSide - kx.startSide) < 0 || (Ux < 0 && (Ux = fx), kx.point && (bx = Math.max(bx, zx - fx)), gx.push(kx), Zx.push(fx - Ux), Px.push(zx - Ux))
        }
        return {
          mapped: gx.length ? new Op(Zx, Px, gx, bx) : null,
          pos: Ux
        }
      }
    }
    class Vp {
      constructor(xx, px, gx, Zx) {
        this.chunkPos = xx, this.chunk = px, this.nextLayer = gx, this.xzx = Zx
      }
      static create(xx, px, gx, Zx) {
        return new Vp(xx, px, gx, Zx)
      }
      get length() {
        let xx = this.chunk.length - 1;
        return xx < 0 ? 0 : Math.max(this.chunkEnd(xx), this.nextLayer.length)
      }
      get size() {
        if (this.ds) return 0;
        let xx = this.nextLayer.size;
        for (let px of this.chunk) xx += px.value.length;
        return xx
      }
      chunkEnd(xx) {
        return this.chunkPos[xx] + this.chunk[xx].length
      }
      update(xx) {
        let {
          add: px = [],
          sort: gx = !1,
          filterFrom: Zx = 0,
          filterTo: Px = this.length
        } = xx, Ux = xx.filter;
        if (0 == px.length && !Ux) return this;
        if (gx && (px = px.slice().sort(tp)), this.ds) return px.length ? Vp.of(px) : this;
        let bx = new Sp(this, null, -1).goto(0),
          Fx = 0,
          fx = [],
          zx = new Mp;
        for (; bx.value || Fx < px.length;)
          if (Fx < px.length && (bx.from - px[Fx].from || bx.startSide - px[Fx].value.startSide) >= 0) {
            let xx = px[Fx++];
            zx.addInner(xx.from, xx.to, xx.value) || fx.push(xx)
          } else 1 == bx.rangeIndex && bx.chunkIndex < this.chunk.length && (Fx == px.length || this.chunkEnd(bx.chunkIndex) < px[Fx].from) && (!Ux || Zx > this.chunkEnd(bx.chunkIndex) || Px < this.chunkPos[bx.chunkIndex]) && zx.addChunk(this.chunkPos[bx.chunkIndex], this.chunk[bx.chunkIndex]) ? bx.nextChunk() : ((!Ux || Zx > bx.to || Px < bx.from || Ux(bx.from, bx.to, bx.value)) && (zx.addInner(bx.from, bx.to, bx.value) || fx.push(Wp.create(bx.from, bx.to, bx.value))), bx.next());
        return zx.finishInner(this.nextLayer.ds && !fx.length ? Vp.empty : this.nextLayer.update({
          add: fx,
          filter: Ux,
          filterFrom: Zx,
          filterTo: Px
        }))
      }
      map(xx) {
        if (xx.empty || this.ds) return this;
        let px = [],
          gx = [],
          Zx = -1;
        for (let Ux = 0; Ux < this.chunk.length; Ux++) {
          let Px = this.chunkPos[Ux],
            bx = this.chunk[Ux],
            Fx = xx.touchesRange(Px, Px + bx.length);
          if (!1 === Fx) Zx = Math.max(Zx, bx.xzx), px.push(bx), gx.push(xx.mapPos(Px));
          else if (!0 === Fx) {
            let {
              mapped: Ux,
              pos: Fx
            } = bx.map(Px, xx);
            Ux && (Zx = Math.max(Zx, Ux.xzx), px.push(Ux), gx.push(Fx))
          }
        }
        let Px = this.nextLayer.map(xx);
        return 0 == px.length ? Px : new Vp(gx, px, Px || Vp.empty, Zx)
      }
      between(xx, px, gx) {
        if (!this.ds) {
          for (let Zx = 0; Zx < this.chunk.length; Zx++) {
            let Px = this.chunkPos[Zx],
              Ux = this.chunk[Zx];
            if (px >= Px && xx <= Px + Ux.length && !1 === Ux.between(Px, xx - Px, px - Px, gx)) return
          }
          this.nextLayer.between(xx, px, gx)
        }
      }
      iter() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return ip.from([this]).goto(xx)
      }
      get ds() {
        return this.nextLayer == this
      }
      static iter(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ip.from(xx).goto(px)
      }
      static compare(xx, px, gx, Zx) {
        let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          Ux = xx.filter((xx => xx.xzx > 0 || !xx.ds && xx.xzx >= Px)),
          bx = px.filter((xx => xx.xzx > 0 || !xx.ds && xx.xzx >= Px)),
          Fx = Gp(Ux, bx, gx),
          fx = new mp(Ux, Fx, Px),
          zx = new mp(bx, Fx, Px);
        gx.iterGaps(((xx, px, gx) => Ep(fx, xx, zx, px, gx, Zx))), gx.empty && 0 == gx.length && Ep(fx, 0, zx, 0, 0, Zx)
      }
      static eq(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Zx = arguments.length > 3 ? arguments[3] : void 0;
        null == Zx && (Zx = 999999999);
        let Px = xx.filter((xx => !xx.ds && px.indexOf(xx) < 0)),
          Ux = px.filter((px => !px.ds && xx.indexOf(px) < 0));
        if (Px.length != Ux.length) return !1;
        if (!Px.length) return !0;
        let bx = Gp(Px, Ux),
          Fx = new mp(Px, bx, 0).goto(gx),
          fx = new mp(Ux, bx, 0).goto(gx);
        for (;;) {
          if (Fx.to != fx.to || !jp(Fx.active, fx.active) || Fx.point && (!fx.point || !Kp(Fx.point, fx.point))) return !1;
          if (Fx.to > Zx) return !0;
          Fx.next(), fx.next()
        }
      }
      static spans(xx, px, gx, Zx) {
        let Px = new mp(xx, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(px),
          Ux = px,
          bx = Px.openStart;
        for (;;) {
          let xx = Math.min(Px.to, gx);
          if (Px.point) {
            let gx = Px.activeForPoint(Px.to),
              Fx = Px.pointFrom < px ? gx.length + 1 : Px.point.startSide < 0 ? gx.length : Math.min(gx.length, bx);
            Zx.point(Ux, xx, Px.point, gx, Fx, Px.pointRank), bx = Math.min(Px.openEnd(xx), gx.length)
          } else xx > Ux && (Zx.span(Ux, xx, Px.active, bx), bx = Px.openEnd(xx));
          if (Px.to > gx) return bx + (Px.point && Px.to > gx ? 1 : 0);
          Ux = Px.to, Px.next()
        }
      }
      static of (xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gx = new Mp;
        for (let Zx of xx instanceof Wp ? [xx] : px ? function(xx) {
            if (xx.length > 1)
              for (let px = xx[0], gx = 1; gx < xx.length; gx++) {
                let Zx = xx[gx];
                if (tp(px, Zx) > 0) return xx.slice().sort(tp);
                px = Zx
              }
            return xx
          }(xx) : xx) gx.add(Zx.from, Zx.to, Zx.value);
        return gx.finish()
      }
      static join(xx) {
        if (!xx.length) return Vp.empty;
        let px = xx[xx.length - 1];
        for (let gx = xx.length - 2; gx >= 0; gx--)
          for (let Zx = xx[gx]; Zx != Vp.empty; Zx = Zx.nextLayer) px = new Vp(Zx.chunkPos, Zx.chunk, px, Math.max(Zx.xzx, px.xzx));
        return px
      }
    }
    Vp.empty = new Vp([], [], null, -1), Vp.empty.nextLayer = Vp.empty;
    class Mp {
      finishChunk(xx) {
        this.chunks.push(new Op(this.from, this.to, this.value, this.xzx)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.xzx), this.xzx = -1, xx && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.xzx = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(xx, px, gx) {
        this.addInner(xx, px, gx) || (this.nextLayer || (this.nextLayer = new Mp)).add(xx, px, gx)
      }
      addInner(xx, px, gx) {
        let Zx = xx - this.lastTo || gx.startSide - this.last.endSide;
        if (Zx <= 0 && (xx - this.lastFrom || gx.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(Zx < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = xx), this.from.push(xx - this.chunkStart), this.to.push(px - this.chunkStart), this.last = gx, this.lastFrom = xx, this.lastTo = px, this.value.push(gx), gx.point && (this.xzx = Math.max(this.xzx, px - xx)), !0)
      }
      addChunk(xx, px) {
        if ((xx - this.lastTo || px.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, px.xzx), this.chunks.push(px), this.chunkPos.push(xx);
        let gx = px.value.length - 1;
        return this.last = px.value[gx], this.lastFrom = px.from[gx] + xx, this.lastTo = px.to[gx] + xx, !0
      }
      finish() {
        return this.finishInner(Vp.empty)
      }
      finishInner(xx) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return xx;
        let px = Vp.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(xx) : xx, this.setMaxPoint);
        return this.from = null, px
      }
    }

    function Gp(xx, px, gx) {
      let Zx = new Map;
      for (let Ux of xx)
        for (let xx = 0; xx < Ux.chunk.length; xx++) Ux.chunk[xx].xzx <= 0 && Zx.set(Ux.chunk[xx], Ux.chunkPos[xx]);
      let Px = new Set;
      for (let Ux of px)
        for (let xx = 0; xx < Ux.chunk.length; xx++) {
          let px = Zx.get(Ux.chunk[xx]);
          null == px || (gx ? gx.mapPos(px) : px) != Ux.chunkPos[xx] || (null === gx || void 0 === gx ? void 0 : gx.touchesRange(px, px + Ux.chunk[xx].length)) || Px.add(Ux.chunk[xx])
        }
      return Px
    }
    class Sp {
      constructor(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = xx, this.skip = px, this.pzx = gx, this.rank = Zx
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(xx, px, !1), this
      }
      gotoInner(xx, px, gx) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let px = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(px) || this.layer.chunkEnd(this.chunkIndex) < xx || px.xzx < this.pzx)) break;
          this.chunkIndex++, gx = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let Zx = this.layer.chunk[this.chunkIndex].findIndex(xx - this.layer.chunkPos[this.chunkIndex], px, !0);
          (!gx || this.rangeIndex < Zx) && this.setRangeIndex(Zx)
        }
        this.next()
      }
      forward(xx, px) {
        (this.to - xx || this.endSide - px) < 0 && this.gotoInner(xx, px, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let xx = this.layer.chunkPos[this.chunkIndex],
              px = this.layer.chunk[this.chunkIndex],
              gx = xx + px.from[this.rangeIndex];
            if (this.from = gx, this.to = xx + px.to[this.rangeIndex], this.value = px.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.pzx < 0 || this.value.point && this.to - this.from >= this.pzx) break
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
    class ip {
      constructor(xx) {
        this.heap = xx
      }
      static from(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          Zx = [];
        for (let Px = 0; Px < xx.length; Px++)
          for (let Ux = xx[Px]; !Ux.ds; Ux = Ux.nextLayer) Ux.xzx >= gx && Zx.push(new Sp(Ux, px, gx, Px));
        return 1 == Zx.length ? Zx[0] : new ip(Zx)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let gx of this.heap) gx.goto(xx, px);
        for (let gx = this.heap.length >> 1; gx >= 0; gx--) rp(this.heap, gx);
        return this.next(), this
      }
      forward(xx, px) {
        for (let gx of this.heap) gx.forward(xx, px);
        for (let gx = this.heap.length >> 1; gx >= 0; gx--) rp(this.heap, gx);
        (this.to - xx || this.value.endSide - px) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let xx = this.heap[0];
          this.from = xx.from, this.to = xx.to, this.value = xx.value, this.rank = xx.rank, xx.value && xx.next(), rp(this.heap, 0)
        }
      }
    }

    function rp(xx, px) {
      for (let gx = xx[px];;) {
        let Zx = 1 + (px << 1);
        if (Zx >= xx.length) break;
        let Px = xx[Zx];
        if (Zx + 1 < xx.length && Px.compare(xx[Zx + 1]) >= 0 && (Px = xx[Zx + 1], Zx++), gx.compare(Px) < 0) break;
        xx[Zx] = gx, xx[px] = Px, px = Zx
      }
    }
    class mp {
      constructor(xx, px, gx) {
        this.pzx = gx, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = ip.from(xx, px, gx)
      }
      goto(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(xx, px), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = xx, this.endSide = px, this.openStart = -1, this.next(), this
      }
      forward(xx, px) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - xx || this.active[this.minActive].endSide - px) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(xx, px)
      }
      removeActive(xx) {
        Rp(this.active, xx), Rp(this.activeTo, xx), Rp(this.activeRank, xx), this.minActive = xg(this.active, this.activeTo)
      }
      addActive(xx) {
        let px = 0,
          {
            value: gx,
            to: Zx,
            rank: Px
          } = this.cursor;
        for (; px < this.activeRank.length && (Px - this.activeRank[px] || Zx - this.activeTo[px]) > 0;) px++;
        Ap(this.active, px, gx), Ap(this.activeTo, px, Zx), Ap(this.activeRank, px, Px), xx && Ap(xx, px, this.cursor.from), this.minActive = xg(this.active, this.activeTo)
      }
      next() {
        let xx = this.to,
          px = this.point;
        this.point = null;
        let gx = this.openStart < 0 ? [] : null;
        for (;;) {
          let Zx = this.minActive;
          if (Zx > -1 && (this.activeTo[Zx] - this.cursor.from || this.active[Zx].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[Zx] > xx) {
              this.to = this.activeTo[Zx], this.endSide = this.active[Zx].endSide;
              break
            }
            this.removeActive(Zx), gx && Rp(gx, Zx)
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
                if (!(px && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = xx, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = xx.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(gx), this.cursor.next()
            }
          }
        }
        if (gx) {
          this.openStart = 0;
          for (let px = gx.length - 1; px >= 0 && gx[px] < xx; px--) this.openStart++
        }
      }
      activeForPoint(xx) {
        if (!this.active.length) return this.active;
        let px = [];
        for (let gx = this.active.length - 1; gx >= 0 && !(this.activeRank[gx] < this.pointRank); gx--)(this.activeTo[gx] > xx || this.activeTo[gx] == xx && this.active[gx].endSide >= this.point.endSide) && px.push(this.active[gx]);
        return px.reverse()
      }
      openEnd(xx) {
        let px = 0;
        for (let gx = this.activeTo.length - 1; gx >= 0 && this.activeTo[gx] > xx; gx--) px++;
        return px
      }
    }

    function Ep(xx, px, gx, Zx, Px, Ux) {
      xx.goto(px), gx.goto(Zx);
      let bx = Zx + Px,
        Fx = Zx,
        fx = Zx - px,
        zx = !!Ux.boundChange;
      for (let kx = !1;;) {
        let px = xx.to + fx - gx.to,
          Zx = px || xx.endSide - gx.endSide,
          Px = Zx < 0 ? xx.to + fx : gx.to,
          sx = Math.min(Px, bx);
        if (xx.point || gx.point ? (xx.point && gx.point && Kp(xx.point, gx.point) && jp(xx.activeForPoint(xx.to), gx.activeForPoint(gx.to)) || Ux.comparePoint(Fx, sx, xx.point, gx.point), kx = !1) : (kx && Ux.boundChange(Fx), sx > Fx && !jp(xx.active, gx.active) && Ux.compareRange(Fx, sx, xx.active, gx.active), zx && sx < bx && (px || xx.openEnd(Px) != gx.openEnd(Px)) && (kx = !0)), Px > bx) break;
        Fx = Px, Zx <= 0 && xx.next(), Zx >= 0 && gx.next()
      }
    }

    function jp(xx, px) {
      if (xx.length != px.length) return !1;
      for (let gx = 0; gx < xx.length; gx++)
        if (xx[gx] != px[gx] && !Kp(xx[gx], px[gx])) return !1;
      return !0
    }

    function Rp(xx, px) {
      for (let gx = px, Zx = xx.length - 1; gx < Zx; gx++) xx[gx] = xx[gx + 1];
      xx.pop()
    }

    function Ap(xx, px, gx) {
      for (let Zx = xx.length - 1; Zx >= px; Zx--) xx[Zx + 1] = xx[Zx];
      xx[px] = gx
    }

    function xg(xx, px) {
      let gx = -1,
        Zx = 1e9;
      for (let Px = 0; Px < px.length; Px++)(px[Px] - Zx || xx[Px].endSide - xx[gx].endSide) < 0 && (gx = Px, Zx = px[Px]);
      return gx
    }

    function pg(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xx.length,
        Zx = 0;
      for (let Px = 0; Px < gx && Px < xx.length;) 9 == xx.charCodeAt(Px) ? (Zx += px - Zx % px, Px++) : (Zx++, Px = Lx(xx, Px));
      return Zx
    }

    function gg(xx, px, gx, Zx) {
      for (let Px = 0, Ux = 0;;) {
        if (Ux >= px) return Px;
        if (Px == xx.length) break;
        Ux += 9 == xx.charCodeAt(Px) ? gx - Ux % gx : 1, Px = Lx(xx, Px)
      }
      return !0 === Zx ? -1 : xx.length
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);