export const id = 323;
export const ids = [323];
export const modules = {
  53231: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => DW,
      g: () => kr,
      ChangeSet: () => hr,
      j: () => wW,
      n: () => Mr,
      q: () => cW,
      r: () => Hr,
      v: () => Or,
      y: () => xW,
      E: () => MW,
      A: () => JW,
      F: () => GW,
      H: () => LW,
      I: () => Pr,
      M: () => Nr,
      P: () => lW,
      R: () => Cr,
      V: () => fr,
      X: () => bW,
      Z: () => ro,
      _: () => ar,
      bb: () => Wo,
      cb: () => Ar
    });
    let mr = [],
      xr = [];

    function Vr(rr) {
      if (rr < 768) return !1;
      for (let Wr = 0, or = mr.length;;) {
        let Vr = Wr + or >> 1;
        if (rr < mr[Vr]) or = Vr;
        else {
          if (!(rr >= xr[Vr])) return !0;
          Wr = Vr + 1
        }
        if (Wr == or) return !1
      }
    }

    function Zr(rr) {
      return rr >= 127462 && rr <= 127487
    }(() => {
      let rr = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((rr => rr ? parseInt(rr, 36) : 1));
      for (let Wr = 0, or = 0; Wr < rr.length; Wr++)(Wr % 2 ? xr : mr).push(or += rr[Wr])
    })();
    const dr = 8205;

    function Rr(rr, Wr) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? gr : Xr)(rr, Wr, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function gr(rr, Wr, or) {
      if (Wr == rr.length) return Wr;
      Wr && Sr(rr.charCodeAt(Wr)) && Er(rr.charCodeAt(Wr - 1)) && Wr--;
      let mr = nr(rr, Wr);
      for (Wr += Br(mr); Wr < rr.length;) {
        let xr = nr(rr, Wr);
        if (mr == dr || xr == dr || or && Vr(xr)) Wr += Br(xr), mr = xr;
        else {
          if (!Zr(xr)) break;
          {
            let or = 0,
              mr = Wr - 2;
            for (; mr >= 0 && Zr(nr(rr, mr));) or++, mr -= 2;
            if (or % 2 == 0) break;
            Wr += 2
          }
        }
      }
      return Wr
    }

    function Xr(rr, Wr, or) {
      for (; Wr > 0;) {
        let mr = gr(rr, Wr - 2, or);
        if (mr < Wr) return mr;
        Wr--
      }
      return 0
    }

    function nr(rr, Wr) {
      let or = rr.charCodeAt(Wr);
      if (!Er(or) || Wr + 1 == rr.length) return or;
      let mr = rr.charCodeAt(Wr + 1);
      return Sr(mr) ? mr - 56320 + (or - 55296 << 10) + 65536 : or
    }

    function Sr(rr) {
      return rr >= 56320 && rr < 57344
    }

    function Er(rr) {
      return rr >= 55296 && rr < 56320
    }

    function Br(rr) {
      return rr < 65536 ? 1 : 2
    }
    class Nr {
      lineAt(rr) {
        if (rr < 0 || rr > this.length) throw new RangeError(`Invalid position ${rr} in document of length ${this.length}`);
        return this.lineInner(rr, !1, 1, 0)
      }
      line(rr) {
        if (rr < 1 || rr > this.lines) throw new RangeError(`Invalid line number ${rr} in ${this.lines}-line document`);
        return this.lineInner(rr, !0, 1, 0)
      }
      replace(rr, Wr, or) {
        [rr, Wr] = Fr(this, rr, Wr);
        let mr = [];
        return this.decompose(0, rr, mr, 2), or.length && or.decompose(0, or.length, mr, 3), this.decompose(Wr, this.length, mr, 1), zr.from(mr, this.length - (Wr - rr) + or.length)
      }
      append(rr) {
        return this.replace(this.length, this.length, rr)
      }
      slice(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [rr, Wr] = Fr(this, rr, Wr);
        let or = [];
        return this.decompose(rr, Wr, or, 0), zr.from(or, Wr - rr)
      }
      eq(rr) {
        if (rr == this) return !0;
        if (rr.length != this.length || rr.lines != this.lines) return !1;
        let Wr = this.scanIdentical(rr, 1),
          or = this.length - this.scanIdentical(rr, -1),
          mr = new Kr(this),
          xr = new Kr(rr);
        for (let Vr = Wr, Zr = Wr;;) {
          if (mr.next(Vr), xr.next(Vr), Vr = 0, mr.lineBreak != xr.lineBreak || mr.done != xr.done || mr.value != xr.value) return !1;
          if (Zr += mr.value.length, mr.done || Zr >= or) return !0
        }
      }
      iter() {
        return new Kr(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new Lr(this, rr, Wr)
      }
      iterLines(rr, Wr) {
        let or;
        if (null == rr) or = this.iter();
        else {
          null == Wr && (Wr = this.lines + 1);
          let mr = this.line(rr).from;
          or = this.iterRange(mr, Math.max(mr, Wr == this.lines + 1 ? this.length : Wr <= 1 ? 0 : this.line(Wr - 1).to))
        }
        return new lr(or)
      }
      toString() {
        return this.sliceString(0)
      }
      toJSON() {
        let rr = [];
        return this.flatten(rr), rr
      }
      constructor() {}
      static of (rr) {
        if (0 == rr.length) throw new RangeError("A document must have at least one line");
        return 1 != rr.length || rr[0] ? rr.length <= 32 ? new Ur(rr) : zr.from(Ur.split(rr, [])) : Nr.empty
      }
    }
    class Ur extends Nr {
      constructor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(rr) {
          let Wr = -1;
          for (let or of rr) Wr += or.length + 1;
          return Wr
        }(rr);
        super(), this.text = rr, this.length = Wr
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(rr, Wr, or, mr) {
        for (let xr = 0;; xr++) {
          let Vr = this.text[xr],
            Zr = mr + Vr.length;
          if ((Wr ? or : Zr) >= rr) return new Qr(mr, Zr, or, Vr);
          mr = Zr + 1, or++
        }
      }
      decompose(rr, Wr, or, mr) {
        let xr = rr <= 0 && Wr >= this.length ? this : new Ur(pr(this.text, rr, Wr), Math.min(Wr, this.length) - Math.max(0, rr));
        if (1 & mr) {
          let rr = or.pop(),
            Wr = Dr(xr.text, rr.text.slice(), 0, xr.length);
          if (Wr.length <= 32) or.push(new Ur(Wr, rr.length + xr.length));
          else {
            let rr = Wr.length >> 1;
            or.push(new Ur(Wr.slice(0, rr)), new Ur(Wr.slice(rr)))
          }
        } else or.push(xr)
      }
      replace(rr, Wr, or) {
        if (!(or instanceof Ur)) return super.replace(rr, Wr, or);
        [rr, Wr] = Fr(this, rr, Wr);
        let mr = Dr(this.text, Dr(or.text, pr(this.text, 0, rr)), Wr),
          xr = this.length + or.length - (Wr - rr);
        return mr.length <= 32 ? new Ur(mr, xr) : zr.from(Ur.split(mr, []), xr)
      }
      sliceString(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [rr, Wr] = Fr(this, rr, Wr);
        let mr = "";
        for (let xr = 0, Vr = 0; xr <= Wr && Vr < this.text.length; Vr++) {
          let Zr = this.text[Vr],
            dr = xr + Zr.length;
          xr > rr && Vr && (mr += or), rr < dr && Wr > xr && (mr += Zr.slice(Math.max(0, rr - xr), Wr - xr)), xr = dr + 1
        }
        return mr
      }
      flatten(rr) {
        for (let Wr of this.text) rr.push(Wr)
      }
      scanIdentical() {
        return 0
      }
      static split(rr, Wr) {
        let or = [],
          mr = -1;
        for (let xr of rr) or.push(xr), mr += xr.length + 1, 32 == or.length && (Wr.push(new Ur(or, mr)), or = [], mr = -1);
        return mr > -1 && Wr.push(new Ur(or, mr)), Wr
      }
    }
    class zr extends Nr {
      constructor(rr, Wr) {
        super(), this.children = rr, this.length = Wr, this.lines = 0;
        for (let or of rr) this.lines += or.lines
      }
      lineInner(rr, Wr, or, mr) {
        for (let xr = 0;; xr++) {
          let Vr = this.children[xr],
            Zr = mr + Vr.length,
            dr = or + Vr.lines - 1;
          if ((Wr ? dr : Zr) >= rr) return Vr.lineInner(rr, Wr, or, mr);
          mr = Zr + 1, or = dr + 1
        }
      }
      decompose(rr, Wr, or, mr) {
        for (let xr = 0, Vr = 0; Vr <= Wr && xr < this.children.length; xr++) {
          let Zr = this.children[xr],
            dr = Vr + Zr.length;
          if (rr <= dr && Wr >= Vr) {
            let xr = mr & ((Vr <= rr ? 1 : 0) | (dr >= Wr ? 2 : 0));
            Vr >= rr && dr <= Wr && !xr ? or.push(Zr) : Zr.decompose(rr - Vr, Wr - Vr, or, xr)
          }
          Vr = dr + 1
        }
      }
      replace(rr, Wr, or) {
        if ([rr, Wr] = Fr(this, rr, Wr), or.lines < this.lines)
          for (let mr = 0, xr = 0; mr < this.children.length; mr++) {
            let Vr = this.children[mr],
              Zr = xr + Vr.length;
            if (rr >= xr && Wr <= Zr) {
              let dr = Vr.replace(rr - xr, Wr - xr, or),
                Rr = this.lines - Vr.lines + dr.lines;
              if (dr.lines < Rr >> 4 && dr.lines > Rr >> 6) {
                let xr = this.children.slice();
                return xr[mr] = dr, new zr(xr, this.length - (Wr - rr) + or.length)
              }
              return super.replace(xr, Zr, dr)
            }
            xr = Zr + 1
          }
        return super.replace(rr, Wr, or)
      }
      sliceString(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [rr, Wr] = Fr(this, rr, Wr);
        let mr = "";
        for (let xr = 0, Vr = 0; xr < this.children.length && Vr <= Wr; xr++) {
          let Zr = this.children[xr],
            dr = Vr + Zr.length;
          Vr > rr && xr && (mr += or), rr < dr && Wr > Vr && (mr += Zr.sliceString(rr - Vr, Wr - Vr, or)), Vr = dr + 1
        }
        return mr
      }
      flatten(rr) {
        for (let Wr of this.children) Wr.flatten(rr)
      }
      scanIdentical(rr, Wr) {
        if (!(rr instanceof zr)) return 0;
        let or = 0,
          [mr, xr, Vr, Zr] = Wr > 0 ? [0, 0, this.children.length, rr.children.length] : [this.children.length - 1, rr.children.length - 1, -1, -1];
        for (;; mr += Wr, xr += Wr) {
          if (mr == Vr || xr == Zr) return or;
          let dr = this.children[mr],
            Rr = rr.children[xr];
          if (dr != Rr) return or + dr.scanIdentical(Rr, Wr);
          or += dr.length + 1
        }
      }
      static from(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr.reduce(((rr, Wr) => rr + Wr.length + 1), -1),
          or = 0;
        for (let Sr of rr) or += Sr.lines;
        if (or < 32) {
          let or = [];
          for (let Wr of rr) Wr.flatten(or);
          return new Ur(or, Wr)
        }
        let mr = Math.max(32, or >> 5),
          xr = mr << 1,
          Vr = mr >> 1,
          Zr = [],
          dr = 0,
          Rr = -1,
          gr = [];

        function Xr(rr) {
          let Wr;
          if (rr.lines > xr && rr instanceof zr)
            for (let or of rr.children) Xr(or);
          else rr.lines > Vr && (dr > Vr || !dr) ? (nr(), Zr.push(rr)) : rr instanceof Ur && dr && (Wr = gr[gr.length - 1]) instanceof Ur && rr.lines + Wr.lines <= 32 ? (dr += rr.lines, Rr += rr.length + 1, gr[gr.length - 1] = new Ur(Wr.text.concat(rr.text), Wr.length + 1 + rr.length)) : (dr + rr.lines > mr && nr(), dr += rr.lines, Rr += rr.length + 1, gr.push(rr))
        }

        function nr() {
          0 != dr && (Zr.push(1 == gr.length ? gr[0] : zr.from(gr, Rr)), Rr = -1, dr = gr.length = 0)
        }
        for (let Sr of rr) Xr(Sr);
        return nr(), 1 == Zr.length ? Zr[0] : new zr(Zr, Wr)
      }
    }

    function Dr(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let xr = 0, Vr = 0, Zr = !0; Vr < rr.length && xr <= mr; Vr++) {
        let dr = rr[Vr],
          Rr = xr + dr.length;
        Rr >= or && (Rr > mr && (dr = dr.slice(0, mr - xr)), xr < or && (dr = dr.slice(or - xr)), Zr ? (Wr[Wr.length - 1] += dr, Zr = !1) : Wr.push(dr)), xr = Rr + 1
      }
      return Wr
    }

    function pr(rr, Wr, or) {
      return Dr(rr, [""], Wr, or)
    }
    Nr.empty = new Ur([""], 0);
    class Kr {
      constructor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = Wr, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [rr], this.offsets = [Wr > 0 ? 1 : (rr instanceof Ur ? rr.text.length : rr.children.length) << 1]
      }
      nextInner(rr, Wr) {
        for (this.done = this.lineBreak = !1;;) {
          let or = this.nodes.length - 1,
            mr = this.nodes[or],
            xr = this.offsets[or],
            Vr = xr >> 1,
            Zr = mr instanceof Ur ? mr.text.length : mr.children.length;
          if (Vr == (Wr > 0 ? Zr : 0)) {
            if (0 == or) return this.done = !0, this.value = "", this;
            Wr > 0 && this.offsets[or - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & xr) == (Wr > 0 ? 0 : 1)) {
            if (this.offsets[or] += Wr, 0 == rr) return this.lineBreak = !0, this.value = "\n", this;
            rr--
          } else if (mr instanceof Ur) {
            let xr = mr.text[Vr + (Wr < 0 ? -1 : 0)];
            if (this.offsets[or] += Wr, xr.length > Math.max(0, rr)) return this.value = 0 == rr ? xr : Wr > 0 ? xr.slice(rr) : xr.slice(0, xr.length - rr), this;
            rr -= xr.length
          } else {
            let xr = mr.children[Vr + (Wr < 0 ? -1 : 0)];
            rr > xr.length ? (rr -= xr.length, this.offsets[or] += Wr) : (Wr < 0 && this.offsets[or]--, this.nodes.push(xr), this.offsets.push(Wr > 0 ? 1 : (xr instanceof Ur ? xr.text.length : xr.children.length) << 1))
          }
        }
      }
      next() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return rr < 0 && (this.nextInner(-rr, -this.dir), rr = this.value.length), this.nextInner(rr, this.dir)
      }
    }
    class Lr {
      constructor(rr, Wr, or) {
        this.value = "", this.done = !1, this.cursor = new Kr(rr, Wr > or ? -1 : 1), this.pos = Wr > or ? rr.length : 0, this.from = Math.min(Wr, or), this.to = Math.max(Wr, or)
      }
      nextInner(rr, Wr) {
        if (Wr < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        rr += Math.max(0, Wr < 0 ? this.pos - this.to : this.from - this.pos);
        let or = Wr < 0 ? this.pos - this.from : this.to - this.pos;
        rr > or && (rr = or), or -= rr;
        let {
          value: mr
        } = this.cursor.next(rr);
        return this.pos += (mr.length + rr) * Wr, this.value = mr.length <= or ? mr : Wr < 0 ? mr.slice(mr.length - or) : mr.slice(0, or), this.done = !this.value, this
      }
      next() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return rr < 0 ? rr = Math.max(rr, this.from - this.pos) : rr > 0 && (rr = Math.min(rr, this.to - this.pos)), this.nextInner(rr, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class lr {
      constructor(rr) {
        this.inner = rr, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: Wr,
            lineBreak: or,
            value: mr
          } = this.inner.next(rr);
        return Wr && this.afterBreak ? (this.value = "", this.afterBreak = !1) : Wr ? (this.done = !0, this.value = "") : or ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = mr, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (Nr.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, Kr.prototype[Symbol.iterator] = Lr.prototype[Symbol.iterator] = lr.prototype[Symbol.iterator] = function() {
      return this
    });
    class Qr {
      constructor(rr, Wr, or, mr) {
        this.from = rr, this.to = Wr, this.number = or, this.text = mr
      }
      get length() {
        return this.to - this.from
      }
    }

    function Fr(rr, Wr, or) {
      return [Wr = Math.max(0, Math.min(rr.length, Wr)), Math.max(Wr, Math.min(rr.length, or))]
    }

    function ar(rr, Wr) {
      return Rr(rr, Wr, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function Cr(rr, Wr) {
      let or = rr.charCodeAt(Wr);
      if (!((mr = or) >= 55296 && mr < 56320) || Wr + 1 == rr.length) return or;
      var mr;
      let xr = rr.charCodeAt(Wr + 1);
      return function(rr) {
        return rr >= 56320 && rr < 57344
      }(xr) ? xr - 56320 + (or - 55296 << 10) + 65536 : or
    }

    function Ar(rr) {
      return rr <= 65535 ? String.fromCharCode(rr) : (rr -= 65536, String.fromCharCode(55296 + (rr >> 10), 56320 + (1023 & rr)))
    }

    function fr(rr) {
      return rr < 65536 ? 1 : 2
    }
    const wr = /\r\n?|\n/;
    var Or = function(rr) {
      return rr[rr.Simple = 0] = "Simple", rr[rr.TrackDel = 1] = "TrackDel", rr[rr.TrackBefore = 2] = "TrackBefore", rr[rr.TrackAfter = 3] = "TrackAfter", rr
    }(Or || (Or = {}));
    class kr {
      constructor(rr) {
        this.sections = rr
      }
      get length() {
        let rr = 0;
        for (let Wr = 0; Wr < this.sections.length; Wr += 2) rr += this.sections[Wr];
        return rr
      }
      get newLength() {
        let rr = 0;
        for (let Wr = 0; Wr < this.sections.length; Wr += 2) {
          let or = this.sections[Wr + 1];
          rr += or < 0 ? this.sections[Wr] : or
        }
        return rr
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(rr) {
        for (let Wr = 0, or = 0, mr = 0; Wr < this.sections.length;) {
          let xr = this.sections[Wr++],
            Vr = this.sections[Wr++];
          Vr < 0 ? (rr(or, mr, xr), mr += xr) : mr += Vr, or += xr
        }
      }
      iterChangedRanges(rr) {
        Gr(this, rr, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let rr = [];
        for (let Wr = 0; Wr < this.sections.length;) {
          let or = this.sections[Wr++],
            mr = this.sections[Wr++];
          mr < 0 ? rr.push(or, mr) : rr.push(mr, or)
        }
        return new kr(rr)
      }
      composeDesc(rr) {
        return this.empty ? rr : rr.empty ? this : er(this, rr)
      }
      mapDesc(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return rr.empty ? this : tr(this, rr, Wr)
      }
      mapPos(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Or.Simple,
          mr = 0,
          xr = 0;
        for (let Vr = 0; Vr < this.sections.length;) {
          let Zr = this.sections[Vr++],
            dr = this.sections[Vr++],
            Rr = mr + Zr;
          if (dr < 0) {
            if (Rr > rr) return xr + (rr - mr);
            xr += Zr
          } else {
            if (or != Or.Simple && Rr >= rr && (or == Or.TrackDel && mr < rr && Rr > rr || or == Or.TrackBefore && mr < rr || or == Or.TrackAfter && Rr > rr)) return null;
            if (Rr > rr || Rr == rr && Wr < 0 && !Zr) return rr == mr || Wr < 0 ? xr : xr + dr;
            xr += dr
          }
          mr = Rr
        }
        if (rr > mr) throw new RangeError(`Position ${rr} is out of range for changeset of length ${mr}`);
        return xr
      }
      touchesRange(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr;
        for (let or = 0, mr = 0; or < this.sections.length && mr <= Wr;) {
          let xr = mr + this.sections[or++];
          if (this.sections[or++] >= 0 && mr <= Wr && xr >= rr) return !(mr < rr && xr > Wr) || "cover";
          mr = xr
        }
        return !1
      }
      toString() {
        let rr = "";
        for (let Wr = 0; Wr < this.sections.length;) {
          let or = this.sections[Wr++],
            mr = this.sections[Wr++];
          rr += (rr ? " " : "") + or + (mr >= 0 ? ":" + mr : "")
        }
        return rr
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(rr) {
        if (!Array.isArray(rr) || rr.length % 2 || rr.some((rr => "number" != typeof rr))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new kr(rr)
      }
      static create(rr) {
        return new kr(rr)
      }
    }
    class hr extends kr {
      constructor(rr, Wr) {
        super(rr), this.inserted = Wr
      }
      apply(rr) {
        if (this.length != rr.length) throw new RangeError("Applying change set to a document with the wrong length");
        return Gr(this, ((Wr, or, mr, xr, Vr) => rr = rr.replace(mr, mr + (or - Wr), Vr)), !1), rr
      }
      mapDesc(rr) {
        return tr(this, rr, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(rr) {
        let Wr = this.sections.slice(),
          or = [];
        for (let mr = 0, xr = 0; mr < Wr.length; mr += 2) {
          let Vr = Wr[mr],
            Zr = Wr[mr + 1];
          if (Zr >= 0) {
            Wr[mr] = Zr, Wr[mr + 1] = Vr;
            let dr = mr >> 1;
            for (; or.length < dr;) or.push(Nr.empty);
            or.push(Vr ? rr.slice(xr, xr + Vr) : Nr.empty)
          }
          xr += Vr
        }
        return new hr(Wr, or)
      }
      compose(rr) {
        return this.empty ? rr : rr.empty ? this : er(this, rr, !0)
      }
      map(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return rr.empty ? this : tr(this, rr, Wr, !0)
      }
      iterChanges(rr) {
        Gr(this, rr, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return kr.create(this.sections)
      }
      filter(rr) {
        let Wr = [],
          or = [],
          mr = [],
          xr = new Ir(this);
        rr: for (let Vr = 0, Zr = 0;;) {
          let dr = Vr == rr.length ? 1e9 : rr[Vr++];
          for (; Zr < dr || Zr == dr && 0 == xr.len;) {
            if (xr.done) break rr;
            let rr = Math.min(xr.len, dr - Zr);
            cr(mr, rr, -1);
            let Vr = -1 == xr.ins ? -1 : 0 == xr.off ? xr.ins : 0;
            cr(Wr, rr, Vr), Vr > 0 && br(or, Wr, xr.text), xr.forward(rr), Zr += rr
          }
          let Rr = rr[Vr++];
          for (; Zr < Rr;) {
            if (xr.done) break rr;
            let rr = Math.min(xr.len, Rr - Zr);
            cr(Wr, rr, -1), cr(mr, rr, -1 == xr.ins ? -1 : 0 == xr.off ? xr.ins : 0), xr.forward(rr), Zr += rr
          }
        }
        return {
          changes: new hr(Wr, or),
          filtered: kr.create(mr)
        }
      }
      toJSON() {
        let rr = [];
        for (let Wr = 0; Wr < this.sections.length; Wr += 2) {
          let or = this.sections[Wr],
            mr = this.sections[Wr + 1];
          mr < 0 ? rr.push(or) : 0 == mr ? rr.push([or]) : rr.push([or].concat(this.inserted[Wr >> 1].toJSON()))
        }
        return rr
      }
      static of (rr, Wr, or) {
        let mr = [],
          xr = [],
          Vr = 0,
          Zr = null;

        function dr() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !mr.length) return;
          Vr < Wr && cr(mr, Wr - Vr, -1);
          let rr = new hr(mr, xr);
          Zr = Zr ? Zr.compose(rr.map(Zr)) : rr, mr = [], xr = [], Vr = 0
        }
        return function rr(Rr) {
          if (Array.isArray(Rr))
            for (let Wr of Rr) rr(Wr);
          else if (Rr instanceof hr) {
            if (Rr.length != Wr) throw new RangeError(`Mismatched change set length (got ${Rr.length}, expected ${Wr})`);
            dr(), Zr = Zr ? Zr.compose(Rr.map(Zr)) : Rr
          } else {
            let {
              from: rr,
              to: Zr = rr,
              insert: gr
            } = Rr;
            if (rr > Zr || rr < 0 || Zr > Wr) throw new RangeError(`Invalid change range ${rr} to ${Zr} (in doc of length ${Wr})`);
            let Xr = gr ? "string" == typeof gr ? Nr.of(gr.split(or || wr)) : gr : Nr.empty,
              nr = Xr.length;
            if (rr == Zr && 0 == nr) return;
            rr < Vr && dr(), rr > Vr && cr(mr, rr - Vr, -1), cr(mr, Zr - rr, nr), br(xr, mr, Xr), Vr = Zr
          }
        }(rr), dr(!Zr), Zr
      }
      static empty(rr) {
        return new hr(rr ? [rr, -1] : [], [])
      }
      static fromJSON(rr) {
        if (!Array.isArray(rr)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let Wr = [],
          or = [];
        for (let mr = 0; mr < rr.length; mr++) {
          let xr = rr[mr];
          if ("number" == typeof xr) Wr.push(xr, -1);
          else {
            if (!Array.isArray(xr) || "number" != typeof xr[0] || xr.some(((rr, Wr) => Wr && "string" != typeof rr))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == xr.length) Wr.push(xr[0], 0);
            else {
              for (; or.length < mr;) or.push(Nr.empty);
              or[mr] = Nr.of(xr.slice(1)), Wr.push(xr[0], or[mr].length)
            }
          }
        }
        return new hr(Wr, or)
      }
      static createSet(rr, Wr) {
        return new hr(rr, Wr)
      }
    }

    function cr(rr, Wr, or) {
      let mr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == Wr && or <= 0) return;
      let xr = rr.length - 2;
      xr >= 0 && or <= 0 && or == rr[xr + 1] ? rr[xr] += Wr : xr >= 0 && 0 == Wr && 0 == rr[xr] ? rr[xr + 1] += or : mr ? (rr[xr] += Wr, rr[xr + 1] += or) : rr.push(Wr, or)
    }

    function br(rr, Wr, or) {
      if (0 == or.length) return;
      let mr = Wr.length - 2 >> 1;
      if (mr < rr.length) rr[rr.length - 1] = rr[rr.length - 1].append(or);
      else {
        for (; rr.length < mr;) rr.push(Nr.empty);
        rr.push(or)
      }
    }

    function Gr(rr, Wr, or) {
      let mr = rr.inserted;
      for (let xr = 0, Vr = 0, Zr = 0; Zr < rr.sections.length;) {
        let dr = rr.sections[Zr++],
          Rr = rr.sections[Zr++];
        if (Rr < 0) xr += dr, Vr += dr;
        else {
          let gr = xr,
            Xr = Vr,
            nr = Nr.empty;
          for (; gr += dr, Xr += Rr, Rr && mr && (nr = nr.append(mr[Zr - 2 >> 1])), !(or || Zr == rr.sections.length || rr.sections[Zr + 1] < 0);) dr = rr.sections[Zr++], Rr = rr.sections[Zr++];
          Wr(xr, gr, Vr, Xr, nr), xr = gr, Vr = Xr
        }
      }
    }

    function tr(rr, Wr, or) {
      let mr = [],
        xr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        Vr = new Ir(rr),
        Zr = new Ir(Wr),
        dr = 0;
      for (let Rr = -1;;) {
        if (++dr > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (Vr.done && Zr.len || Zr.done && Vr.len) throw new Error("Mismatched change set lengths");
        if (-1 == Vr.ins && -1 == Zr.ins) {
          let rr = Math.min(Vr.len, Zr.len);
          cr(mr, rr, -1), Vr.forward(rr), Zr.forward(rr)
        } else if (Zr.ins >= 0 && (Vr.ins < 0 || Rr == Vr.i || 0 == Vr.off && (Zr.len < Vr.len || Zr.len == Vr.len && !or))) {
          let rr = Zr.len;
          for (cr(mr, Zr.ins, -1); rr;) {
            if (++dr > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let Wr = Math.min(Vr.len, rr);
            Vr.ins >= 0 && Rr < Vr.i && Vr.len <= Wr && (cr(mr, 0, Vr.ins), xr && br(xr, mr, Vr.text), Rr = Vr.i), Vr.forward(Wr), rr -= Wr
          }
          Zr.next()
        } else {
          if (!(Vr.ins >= 0)) {
            if (Vr.done && Zr.done) return xr ? hr.createSet(mr, xr) : kr.create(mr);
            throw new Error("Mismatched change set lengths")
          } {
            let rr = 0,
              Wr = Vr.len;
            for (; Wr;) {
              if (++dr > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == Zr.ins) {
                let or = Math.min(Wr, Zr.len);
                rr += or, Wr -= or, Zr.forward(or)
              } else {
                if (!(0 == Zr.ins && Zr.len < Wr)) break;
                Wr -= Zr.len, Zr.next()
              }
            }
            cr(mr, rr, Rr < Vr.i ? Vr.ins : 0), xr && Rr < Vr.i && br(xr, mr, Vr.text), Rr = Vr.i, Vr.forward(Vr.len - Wr)
          }
        }
      }
    }

    function er(rr, Wr) {
      let or = [],
        mr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        xr = new Ir(rr),
        Vr = new Ir(Wr),
        Zr = 0;
      for (let dr = !1;;) {
        if (++Zr > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (xr.done && Vr.done) return mr ? hr.createSet(or, mr) : kr.create(or);
        if (0 == xr.ins) cr(or, xr.len, 0, dr), xr.next();
        else if (0 != Vr.len || Vr.done) {
          if (xr.done || Vr.done) throw new Error("Mismatched change set lengths");
          {
            let rr = Math.min(xr.len2, Vr.len),
              Wr = or.length;
            if (-1 == xr.ins) {
              let Wr = -1 == Vr.ins ? -1 : Vr.off ? 0 : Vr.ins;
              cr(or, rr, Wr, dr), mr && Wr && br(mr, or, Vr.text)
            } else - 1 == Vr.ins ? (cr(or, xr.off ? 0 : xr.len, rr, dr), mr && br(mr, or, xr.textBit(rr))) : (cr(or, xr.off ? 0 : xr.len, Vr.off ? 0 : Vr.ins, dr), mr && !Vr.off && br(mr, or, Vr.text));
            dr = (xr.ins > rr || Vr.ins >= 0 && Vr.len > rr) && (dr || or.length > Wr), xr.forward2(rr), Vr.forward(rr)
          }
        } else cr(or, 0, Vr.ins, dr), mr && br(mr, or, Vr.text), Vr.next()
      }
    }
    class Ir {
      constructor(rr) {
        this.set = rr, this.i = 0, this.next()
      }
      next() {
        let {
          sections: rr
        } = this.set;
        this.i < rr.length ? (this.len = rr[this.i++], this.ins = rr[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
      }
      get done() {
        return -2 == this.ins
      }
      get len2() {
        return this.ins < 0 ? this.len : this.ins
      }
      get text() {
        let {
          inserted: rr
        } = this.set, Wr = this.i - 2 >> 1;
        return Wr >= rr.length ? Nr.empty : rr[Wr]
      }
      textBit(rr) {
        let {
          inserted: Wr
        } = this.set, or = this.i - 2 >> 1;
        return or >= Wr.length && !rr ? Nr.empty : Wr[or].slice(this.off, null == rr ? void 0 : this.off + rr)
      }
      forward(rr) {
        rr == this.len ? this.next() : (this.len -= rr, this.off += rr)
      }
      forward2(rr) {
        -1 == this.ins ? this.forward(rr) : rr == this.ins ? this.next() : (this.ins -= rr, this.off += rr)
      }
    }
    class vr {
      constructor(rr, Wr, or) {
        this.from = rr, this.to = Wr, this.flags = or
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
        let rr = 7 & this.flags;
        return 7 == rr ? null : rr
      }
      get goalColumn() {
        let rr = this.flags >> 6;
        return 16777215 == rr ? void 0 : rr
      }
      map(rr) {
        let Wr, or, mr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? Wr = or = rr.mapPos(this.from, mr) : (Wr = rr.mapPos(this.from, 1), or = rr.mapPos(this.to, -1)), Wr == this.from && or == this.to ? this : new vr(Wr, or, this.flags)
      }
      extend(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr,
          or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (rr <= this.anchor && Wr >= this.anchor) return Mr.range(rr, Wr, void 0, void 0, or);
        let mr = Math.abs(rr - this.anchor) > Math.abs(Wr - this.anchor) ? rr : Wr;
        return Mr.range(this.anchor, mr, void 0, void 0, or)
      }
      eq(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == rr.anchor && this.head == rr.head && this.goalColumn == rr.goalColumn && (!Wr || !this.empty || this.assoc == rr.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(rr) {
        if (!rr || "number" != typeof rr.anchor || "number" != typeof rr.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return Mr.range(rr.anchor, rr.head)
      }
      static create(rr, Wr, or) {
        return new vr(rr, Wr, or)
      }
    }
    class Mr {
      constructor(rr, Wr) {
        this.zS = rr, this.mainIndex = Wr
      }
      map(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return rr.empty ? this : Mr.create(this.zS.map((or => or.map(rr, Wr))), this.mainIndex)
      }
      eq(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.zS.length != rr.zS.length || this.mainIndex != rr.mainIndex) return !1;
        for (let or = 0; or < this.zS.length; or++)
          if (!this.zS[or].eq(rr.zS[or], Wr)) return !1;
        return !0
      }
      get main() {
        return this.zS[this.mainIndex]
      }
      asSingle() {
        return 1 == this.zS.length ? this : new Mr([this.main], 0)
      }
      addRange(rr) {
        let Wr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return Mr.create([rr].concat(this.zS), Wr ? 0 : this.mainIndex + 1)
      }
      replaceRange(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          or = this.zS.slice();
        return or[Wr] = rr, Mr.create(or, this.mainIndex)
      }
      toJSON() {
        return {
          zS: this.zS.map((rr => rr.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(rr) {
        if (!rr || !Array.isArray(rr.zS) || "number" != typeof rr.main || rr.main >= rr.zS.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new Mr(rr.zS.map((rr => vr.fromJSON(rr))), rr.main)
      }
      static single(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr;
        return new Mr([Mr.range(rr, Wr)], 0)
      }
      static create(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == rr.length) throw new RangeError("A selection needs at least one range");
        for (let or = 0, mr = 0; mr < rr.length; mr++) {
          let xr = rr[mr];
          if (xr.empty ? xr.from <= or : xr.from < or) return Mr.normalized(rr.slice(), Wr);
          or = xr.to
        }
        return new Mr(rr, Wr)
      }
      static cursor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          or = arguments.length > 2 ? arguments[2] : void 0,
          mr = arguments.length > 3 ? arguments[3] : void 0;
        return vr.create(rr, rr, (0 == Wr ? 0 : Wr < 0 ? 8 : 16) | (null == or ? 7 : Math.min(6, or)) | (null !== mr && void 0 !== mr ? mr : 16777215) << 6)
      }
      static range(rr, Wr, or, mr, xr) {
        let Vr = (null !== or && void 0 !== or ? or : 16777215) << 6 | (null == mr ? 7 : Math.min(6, mr));
        return xr || rr == Wr || (xr = Wr < rr ? 1 : -1), Wr < rr ? vr.create(Wr, rr, 48 | Vr) : vr.create(rr, Wr, (xr ? xr < 0 ? 8 : 16 : 0) | Vr)
      }
      static normalized(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          or = rr[Wr];
        rr.sort(((rr, Wr) => rr.from - Wr.from)), Wr = rr.indexOf(or);
        for (let mr = 1; mr < rr.length; mr++) {
          let or = rr[mr],
            xr = rr[mr - 1];
          if (or.empty ? or.from <= xr.to : or.from < xr.to) {
            let Vr = xr.from,
              Zr = Math.max(or.to, xr.to);
            mr <= Wr && Wr--, rr.splice(--mr, 2, or.anchor > or.head ? Mr.range(Zr, Vr) : Mr.range(Vr, Zr))
          }
        }
        return new Mr(rr, Wr)
      }
    }

    function Jr(rr, Wr) {
      for (let or of rr.zS)
        if (or.to > Wr) throw new RangeError("Selection points outside of document")
    }
    let qr = 0;
    class Hr {
      constructor(rr, Wr, or, mr, xr) {
        this.combine = rr, this.compareInput = Wr, this.compare = or, this.isStatic = mr, this.id = qr++, this.default = rr([]), this.extensions = "function" == typeof xr ? xr(this) : xr
      }
      get reader() {
        return this
      }
      static define() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new Hr(rr.combine || (rr => rr), rr.compareInput || ((rr, Wr) => rr === Wr), rr.compare || (rr.combine ? (rr, Wr) => rr === Wr : ur), !!rr.static, rr.enables)
      }
      of(rr) {
        return new Tr([], this, 0, rr)
      }
      compute(rr, Wr) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new Tr(rr, this, 1, Wr)
      }
      computeN(rr, Wr) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new Tr(rr, this, 2, Wr)
      }
      from(rr, Wr) {
        return Wr || (Wr = rr => rr), this.compute([rr], (or => Wr(or.field(rr))))
      }
    }

    function ur(rr, Wr) {
      return rr == Wr || rr.length == Wr.length && rr.every(((rr, or) => rr === Wr[or]))
    }
    class Tr {
      constructor(rr, Wr, or, mr) {
        this.dependencies = rr, this.facet = Wr, this.type = or, this.value = mr, this.id = qr++
      }
      dynamicSlot(rr) {
        var Wr;
        let or = this.value,
          mr = this.facet.compareInput,
          xr = this.id,
          Vr = rr[xr] >> 1,
          Zr = 2 == this.type,
          dr = !1,
          Rr = !1,
          gr = [];
        for (let Xr of this.dependencies) "doc" == Xr ? dr = !0 : "selection" == Xr ? Rr = !0 : 0 == (1 & (null !== (Wr = rr[Xr.id]) && void 0 !== Wr ? Wr : 1)) && gr.push(rr[Xr.id]);
        return {
          create: rr => (rr.values[Vr] = or(rr), 1),
          update(rr, Wr) {
            if (dr && Wr.docChanged || Rr && (Wr.docChanged || Wr.selection) || sr(rr, gr)) {
              let Wr = or(rr);
              if (Zr ? !Yr(Wr, rr.values[Vr], mr) : !mr(Wr, rr.values[Vr])) return rr.values[Vr] = Wr, 1
            }
            return 0
          },
          reconfigure: (rr, Wr) => {
            let dr, Rr = Wr.config.address[xr];
            if (null != Rr) {
              let xr = XW(Wr, Rr);
              if (this.dependencies.every((or => or instanceof Hr ? Wr.facet(or) === rr.facet(or) : !(or instanceof Pr) || Wr.field(or, !1) == rr.field(or, !1))) || (Zr ? Yr(dr = or(rr), xr, mr) : mr(dr = or(rr), xr))) return rr.values[Vr] = xr, 0
            } else dr = or(rr);
            return rr.values[Vr] = dr, 1
          }
        }
      }
    }

    function Yr(rr, Wr, or) {
      if (rr.length != Wr.length) return !1;
      for (let mr = 0; mr < rr.length; mr++)
        if (!or(rr[mr], Wr[mr])) return !1;
      return !0
    }

    function sr(rr, Wr) {
      let or = !1;
      for (let mr of Wr) 1 & gW(rr, mr) && (or = !0);
      return or
    }

    function yr(rr, Wr, or) {
      let mr = or.map((Wr => rr[Wr.id])),
        xr = or.map((rr => rr.type)),
        Vr = mr.filter((rr => !(1 & rr))),
        Zr = rr[Wr.id] >> 1;

      function dr(rr) {
        let or = [];
        for (let Wr = 0; Wr < mr.length; Wr++) {
          let Vr = XW(rr, mr[Wr]);
          if (2 == xr[Wr])
            for (let rr of Vr) or.push(rr);
          else or.push(Vr)
        }
        return Wr.combine(or)
      }
      return {
        create(rr) {
          for (let Wr of mr) gW(rr, Wr);
          return rr.values[Zr] = dr(rr), 1
        },
        update(rr, or) {
          if (!sr(rr, Vr)) return 0;
          let mr = dr(rr);
          return Wr.compare(mr, rr.values[Zr]) ? 0 : (rr.values[Zr] = mr, 1)
        },
        reconfigure(rr, xr) {
          let Vr = sr(rr, mr),
            Rr = xr.config.facets[Wr.id],
            gr = xr.facet(Wr);
          if (Rr && !Vr && ur(or, Rr)) return rr.values[Zr] = gr, 0;
          let Xr = dr(rr);
          return Wr.compare(Xr, gr) ? (rr.values[Zr] = gr, 0) : (rr.values[Zr] = Xr, 1)
        }
      }
    }
    const ir = Hr.define({
      static: !0
    });
    class Pr {
      constructor(rr, Wr, or, mr, xr) {
        this.id = rr, this.createF = Wr, this.updateF = or, this.compareF = mr, this.spec = xr, this.provides = void 0
      }
      static define(rr) {
        let Wr = new Pr(qr++, rr.create, rr.update, rr.compare || ((rr, Wr) => rr === Wr), rr);
        return rr.provide && (Wr.provides = rr.provide(Wr)), Wr
      }
      create(rr) {
        let Wr = rr.facet(ir).find((rr => rr.field == this));
        return ((null === Wr || void 0 === Wr ? void 0 : Wr.create) || this.createF)(rr)
      }
      slot(rr) {
        let Wr = rr[this.id] >> 1;
        return {
          create: rr => (rr.values[Wr] = this.create(rr), 1),
          update: (rr, or) => {
            let mr = rr.values[Wr],
              xr = this.updateF(mr, or);
            return this.compareF(mr, xr) ? 0 : (rr.values[Wr] = xr, 1)
          },
          reconfigure: (rr, or) => {
            let mr, xr = rr.facet(ir),
              Vr = or.facet(ir);
            return (mr = xr.find((rr => rr.field == this))) && mr != Vr.find((rr => rr.field == this)) ? (rr.values[Wr] = mr.create(rr), 1) : null != or.config.address[this.id] ? (rr.values[Wr] = or.field(this), 0) : (rr.values[Wr] = this.create(rr), 1)
          }
        }
      }
      init(rr) {
        return [this, ir.of({
          field: this,
          create: rr
        })]
      }
      get extension() {
        return this
      }
    }
    const jr = 4,
      rW = 3,
      WW = 2,
      oW = 1;

    function mW(rr) {
      return Wr => new VW(Wr, rr)
    }
    const xW = {
      highest: mW(0),
      high: mW(oW),
      default: mW(WW),
      low: mW(rW),
      lowest: mW(jr)
    };
    class VW {
      constructor(rr, Wr) {
        this.inner = rr, this.prec = Wr
      }
    }
    class ZW {
      of(rr) {
        return new dW(this, rr)
      }
      reconfigure(rr) {
        return ZW.reconfigure.of({
          compartment: this,
          extension: rr
        })
      }
      get(rr) {
        return rr.config.compartments.get(this)
      }
    }
    class dW {
      constructor(rr, Wr) {
        this.compartment = rr, this.inner = Wr
      }
    }
    class RW {
      constructor(rr, Wr, or, mr, xr, Vr) {
        for (this.base = rr, this.compartments = Wr, this.dynamicSlots = or, this.address = mr, this.staticValues = xr, this.facets = Vr, this.statusTemplate = []; this.statusTemplate.length < or.length;) this.statusTemplate.push(0)
      }
      staticFacet(rr) {
        let Wr = this.address[rr.id];
        return null == Wr ? rr.default : this.staticValues[Wr >> 1]
      }
      static resolve(rr, Wr, or) {
        let mr = [],
          xr = Object.create(null),
          Vr = new Map;
        for (let nr of function(rr, Wr, or) {
            let mr = [
                [],
                [],
                [],
                [],
                []
              ],
              xr = new Map;

            function Vr(rr, Zr) {
              let dr = xr.get(rr);
              if (null != dr) {
                if (dr <= Zr) return;
                let Wr = mr[dr].indexOf(rr);
                Wr > -1 && mr[dr].splice(Wr, 1), rr instanceof dW && or.delete(rr.compartment)
              }
              if (xr.set(rr, Zr), Array.isArray(rr))
                for (let Wr of rr) Vr(Wr, Zr);
              else if (rr instanceof dW) {
                if (or.has(rr.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let mr = Wr.get(rr.compartment) || rr.inner;
                or.set(rr.compartment, mr), Vr(mr, Zr)
              } else if (rr instanceof VW) Vr(rr.inner, rr.prec);
              else if (rr instanceof Pr) mr[Zr].push(rr), rr.provides && Vr(rr.provides, Zr);
              else if (rr instanceof Tr) mr[Zr].push(rr), rr.facet.extensions && Vr(rr.facet.extensions, WW);
              else {
                let Wr = rr.extension;
                if (!Wr) throw new Error(`Unrecognized extension value in extension set (${rr}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                Vr(Wr, Zr)
              }
            }
            return Vr(rr, WW), mr.reduce(((rr, Wr) => rr.concat(Wr)))
          }(rr, Wr, Vr)) nr instanceof Pr ? mr.push(nr) : (xr[nr.facet.id] || (xr[nr.facet.id] = [])).push(nr);
        let Zr = Object.create(null),
          dr = [],
          Rr = [];
        for (let nr of mr) Zr[nr.id] = Rr.length << 1, Rr.push((rr => nr.slot(rr)));
        let gr = null === or || void 0 === or ? void 0 : or.config.facets;
        for (let nr in xr) {
          let rr = xr[nr],
            Wr = rr[0].facet,
            mr = gr && gr[nr] || [];
          if (rr.every((rr => 0 == rr.type)))
            if (Zr[Wr.id] = dr.length << 1 | 1, ur(mr, rr)) dr.push(or.facet(Wr));
            else {
              let mr = Wr.combine(rr.map((rr => rr.value)));
              dr.push(or && Wr.compare(mr, or.facet(Wr)) ? or.facet(Wr) : mr)
            }
          else {
            for (let Wr of rr) 0 == Wr.type ? (Zr[Wr.id] = dr.length << 1 | 1, dr.push(Wr.value)) : (Zr[Wr.id] = Rr.length << 1, Rr.push((rr => Wr.dynamicSlot(rr))));
            Zr[Wr.id] = Rr.length << 1, Rr.push((or => yr(or, Wr, rr)))
          }
        }
        let Xr = Rr.map((rr => rr(Zr)));
        return new RW(rr, Vr, Xr, Zr, dr, xr)
      }
    }

    function gW(rr, Wr) {
      if (1 & Wr) return 2;
      let or = Wr >> 1,
        mr = rr.status[or];
      if (4 == mr) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & mr) return mr;
      rr.status[or] = 4;
      let xr = rr.computeSlot(rr, rr.config.dynamicSlots[or]);
      return rr.status[or] = 2 | xr
    }

    function XW(rr, Wr) {
      return 1 & Wr ? rr.config.staticValues[Wr >> 1] : rr.values[Wr >> 1]
    }
    const nW = Hr.define(),
      SW = Hr.define({
        combine: rr => rr.some((rr => rr)),
        static: !0
      }),
      EW = Hr.define({
        combine: rr => rr.length ? rr[0] : void 0,
        static: !0
      }),
      BW = Hr.define(),
      NW = Hr.define(),
      UW = Hr.define(),
      zW = Hr.define({
        combine: rr => !!rr.length && rr[0]
      });
    class DW {
      constructor(rr, Wr) {
        this.type = rr, this.value = Wr
      }
      static define() {
        return new pW
      }
    }
    class pW {
      of(rr) {
        return new DW(this, rr)
      }
    }
    class KW {
      constructor(rr) {
        this.map = rr
      }
      of(rr) {
        return new LW(this, rr)
      }
    }
    class LW {
      constructor(rr, Wr) {
        this.type = rr, this.value = Wr
      }
      map(rr) {
        let Wr = this.type.map(this.value, rr);
        return void 0 === Wr ? void 0 : Wr == this.value ? this : new LW(this.type, Wr)
      }
      is(rr) {
        return this.type == rr
      }
      static define() {
        return new KW((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (rr => rr))
      }
      static mapEffects(rr, Wr) {
        if (!rr.length) return rr;
        let or = [];
        for (let mr of rr) {
          let rr = mr.map(Wr);
          rr && or.push(rr)
        }
        return or
      }
    }
    LW.reconfigure = LW.define(), LW.appendConfig = LW.define();
    class lW {
      constructor(rr, Wr, or, mr, xr, Vr) {
        this.startState = rr, this.changes = Wr, this.selection = or, this.effects = mr, this.annotations = xr, this.scrollIntoView = Vr, this._doc = null, this._state = null, or && Jr(or, Wr.newLength), xr.some((rr => rr.type == lW.time)) || (this.annotations = xr.concat(lW.time.of(Date.now())))
      }
      static create(rr, Wr, or, mr, xr, Vr) {
        return new lW(rr, Wr, or, mr, xr, Vr)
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
      annotation(rr) {
        for (let Wr of this.annotations)
          if (Wr.type == rr) return Wr.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(rr) {
        let Wr = this.annotation(lW.userEvent);
        return !(!Wr || !(Wr == rr || Wr.length > rr.length && Wr.slice(0, rr.length) == rr && "." == Wr[rr.length]))
      }
    }

    function QW(rr, Wr) {
      let or = [];
      for (let mr = 0, xr = 0;;) {
        let Vr, Zr;
        if (mr < rr.length && (xr == Wr.length || Wr[xr] >= rr[mr])) Vr = rr[mr++], Zr = rr[mr++];
        else {
          if (!(xr < Wr.length)) return or;
          Vr = Wr[xr++], Zr = Wr[xr++]
        }!or.length || or[or.length - 1] < Vr ? or.push(Vr, Zr) : or[or.length - 1] < Zr && (or[or.length - 1] = Zr)
      }
    }

    function FW(rr, Wr, or) {
      var mr;
      let xr, Vr, Zr;
      return or ? (xr = Wr.changes, Vr = hr.empty(Wr.changes.length), Zr = rr.changes.compose(Wr.changes)) : (xr = Wr.changes.map(rr.changes), Vr = rr.changes.mapDesc(Wr.changes, !0), Zr = rr.changes.compose(xr)), {
        changes: Zr,
        selection: Wr.selection ? Wr.selection.map(Vr) : null === (mr = rr.selection) || void 0 === mr ? void 0 : mr.map(xr),
        effects: LW.mapEffects(rr.effects, xr).concat(LW.mapEffects(Wr.effects, Vr)),
        annotations: rr.annotations.length ? rr.annotations.concat(Wr.annotations) : Wr.annotations,
        scrollIntoView: rr.scrollIntoView || Wr.scrollIntoView
      }
    }

    function aW(rr, Wr, or) {
      let mr = Wr.selection,
        xr = fW(Wr.annotations);
      return Wr.userEvent && (xr = xr.concat(lW.userEvent.of(Wr.userEvent))), {
        changes: Wr.changes instanceof hr ? Wr.changes : hr.of(Wr.changes || [], or, rr.facet(EW)),
        selection: mr && (mr instanceof Mr ? mr : Mr.single(mr.anchor, mr.head)),
        effects: fW(Wr.effects),
        annotations: xr,
        scrollIntoView: !!Wr.scrollIntoView
      }
    }

    function CW(rr, Wr, or) {
      let mr = aW(rr, Wr.length ? Wr[0] : {}, rr.doc.length);
      Wr.length && !1 === Wr[0].filter && (or = !1);
      for (let Vr = 1; Vr < Wr.length; Vr++) {
        !1 === Wr[Vr].filter && (or = !1);
        let xr = !!Wr[Vr].sequential;
        mr = FW(mr, aW(rr, Wr[Vr], xr ? mr.changes.newLength : rr.doc.length), xr)
      }
      let xr = lW.create(rr, mr.changes, mr.selection, mr.effects, mr.annotations, mr.scrollIntoView);
      return function(rr) {
        let Wr = rr.startState,
          or = Wr.facet(UW),
          mr = rr;
        for (let xr = or.length - 1; xr >= 0; xr--) {
          let Vr = or[xr](rr);
          Vr && Object.keys(Vr).length && (mr = FW(mr, aW(Wr, Vr, rr.changes.newLength), !0))
        }
        return mr == rr ? rr : lW.create(Wr, rr.changes, rr.selection, mr.effects, mr.annotations, mr.scrollIntoView)
      }(or ? function(rr) {
        let Wr = rr.startState,
          or = !0;
        for (let xr of Wr.facet(BW)) {
          let Wr = xr(rr);
          if (!1 === Wr) {
            or = !1;
            break
          }
          Array.isArray(Wr) && (or = !0 === or ? Wr : QW(or, Wr))
        }
        if (!0 !== or) {
          let mr, xr;
          if (!1 === or) xr = rr.changes.invertedDesc, mr = hr.empty(Wr.doc.length);
          else {
            let Wr = rr.changes.filter(or);
            mr = Wr.changes, xr = Wr.filtered.mapDesc(Wr.changes).invertedDesc
          }
          rr = lW.create(Wr, mr, rr.selection && rr.selection.map(xr), LW.mapEffects(rr.effects, xr), rr.annotations, rr.scrollIntoView)
        }
        let mr = Wr.facet(NW);
        for (let xr = mr.length - 1; xr >= 0; xr--) {
          let or = mr[xr](rr);
          rr = or instanceof lW ? or : Array.isArray(or) && 1 == or.length && or[0] instanceof lW ? or[0] : CW(Wr, fW(or), !1)
        }
        return rr
      }(xr) : xr)
    }
    lW.time = DW.define(), lW.userEvent = DW.define(), lW.addToHistory = DW.define(), lW.remote = DW.define();
    const AW = [];

    function fW(rr) {
      return null == rr ? AW : Array.isArray(rr) ? rr : [rr]
    }
    var wW = function(rr) {
      return rr[rr.Word = 0] = "Word", rr[rr.Space = 1] = "Space", rr[rr.Other = 2] = "Other", rr
    }(wW || (wW = {}));
    const OW = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let kW;
    try {
      kW = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (oo) {}

    function hW(rr) {
      return Wr => {
        if (!/\S/.test(Wr)) return wW.Space;
        if (function(rr) {
            if (kW) return kW.test(rr);
            for (let Wr = 0; Wr < rr.length; Wr++) {
              let or = rr[Wr];
              if (/\w/.test(or) || or > "\x80" && (or.toUpperCase() != or.toLowerCase() || OW.test(or))) return !0
            }
            return !1
          }(Wr)) return wW.Word;
        for (let or = 0; or < rr.length; or++)
          if (Wr.indexOf(rr[or]) > -1) return wW.Word;
        return wW.Other
      }
    }
    class cW {
      constructor(rr, Wr, or, mr, xr, Vr) {
        this.config = rr, this.doc = Wr, this.selection = or, this.values = mr, this.status = rr.statusTemplate.slice(), this.computeSlot = xr, Vr && (Vr._state = this);
        for (let Zr = 0; Zr < this.config.dynamicSlots.length; Zr++) gW(this, Zr << 1);
        this.computeSlot = null
      }
      field(rr) {
        let Wr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          or = this.config.address[rr.id];
        if (null != or) return gW(this, or), XW(this, or);
        if (Wr) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
        return CW(this, Wr, !0)
      }
      applyTransaction(rr) {
        let Wr, or = this.config,
          {
            base: mr,
            compartments: xr
          } = or;
        for (let Zr of rr.effects) Zr.is(ZW.reconfigure) ? (or && (xr = new Map, or.compartments.forEach(((rr, Wr) => xr.set(Wr, rr))), or = null), xr.set(Zr.value.compartment, Zr.value.extension)) : Zr.is(LW.reconfigure) ? (or = null, mr = Zr.value) : Zr.is(LW.appendConfig) && (or = null, mr = fW(mr).concat(Zr.value));
        if (or) Wr = rr.startState.values.slice();
        else {
          or = RW.resolve(mr, xr, this), Wr = new cW(or, this.doc, this.selection, or.dynamicSlots.map((() => null)), ((rr, Wr) => Wr.reconfigure(rr, this)), null).values
        }
        let Vr = rr.startState.facet(SW) ? rr.newSelection : rr.newSelection.asSingle();
        new cW(or, rr.newDoc, Vr, Wr, ((Wr, or) => or.update(Wr, rr)), rr)
      }
      replaceSelection(rr) {
        return "string" == typeof rr && (rr = this.toText(rr)), this.changeByRange((Wr => ({
          changes: {
            from: Wr.from,
            to: Wr.to,
            insert: rr
          },
          range: Mr.cursor(Wr.from + rr.length)
        })))
      }
      changeByRange(rr) {
        let Wr = this.selection,
          or = rr(Wr.zS[0]),
          mr = this.changes(or.changes),
          xr = [or.range],
          Vr = fW(or.effects);
        for (let Zr = 1; Zr < Wr.zS.length; Zr++) {
          let or = rr(Wr.zS[Zr]),
            dr = this.changes(or.changes),
            Rr = dr.map(mr);
          for (let rr = 0; rr < Zr; rr++) xr[rr] = xr[rr].map(Rr);
          let gr = mr.mapDesc(dr, !0);
          xr.push(or.range.map(gr)), mr = mr.compose(Rr), Vr = LW.mapEffects(Vr, Rr).concat(LW.mapEffects(fW(or.effects), gr))
        }
        return {
          changes: mr,
          selection: Mr.create(xr, Wr.mainIndex),
          effects: Vr
        }
      }
      changes() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return rr instanceof hr ? rr : hr.of(rr, this.doc.length, this.facet(cW.lineSeparator))
      }
      toText(rr) {
        return Nr.of(rr.split(this.facet(cW.lineSeparator) || wr))
      }
      sliceDoc() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(rr, Wr, this.lineBreak)
      }
      facet(rr) {
        let Wr = this.config.address[rr.id];
        return null == Wr ? rr.default : (gW(this, Wr), XW(this, Wr))
      }
      toJSON(rr) {
        let Wr = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (rr)
          for (let or in rr) {
            let mr = rr[or];
            mr instanceof Pr && null != this.config.address[mr.id] && (Wr[or] = mr.spec.toJSON(this.field(rr[or]), this))
          }
        return Wr
      }
      static fromJSON(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          or = arguments.length > 2 ? arguments[2] : void 0;
        if (!rr || "string" != typeof rr.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let mr = [];
        if (or)
          for (let xr in or)
            if (Object.prototype.hasOwnProperty.call(rr, xr)) {
              let Wr = or[xr],
                Vr = rr[xr];
              mr.push(Wr.init((rr => Wr.spec.fromJSON(Vr, rr))))
            } return cW.create({
          doc: rr.doc,
          selection: Mr.fromJSON(rr.selection),
          extensions: Wr.extensions ? mr.concat([Wr.extensions]) : mr
        })
      }
      static create() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          Wr = RW.resolve(rr.extensions || [], new Map),
          or = rr.doc instanceof Nr ? rr.doc : Nr.of((rr.doc || "").split(Wr.staticFacet(cW.lineSeparator) || wr)),
          mr = rr.selection ? rr.selection instanceof Mr ? rr.selection : Mr.single(rr.selection.anchor, rr.selection.head) : Mr.single(0);
        return Jr(mr, or.length), Wr.staticFacet(SW) || (mr = mr.asSingle()), new cW(Wr, or, mr, Wr.dynamicSlots.map((() => null)), ((rr, Wr) => Wr.create(rr)), null)
      }
      get tabSize() {
        return this.facet(cW.tabSize)
      }
      get lineBreak() {
        return this.facet(cW.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(zW)
      }
      phrase(rr) {
        for (var Wr = arguments.length, or = new Array(Wr > 1 ? Wr - 1 : 0), mr = 1; mr < Wr; mr++) or[mr - 1] = arguments[mr];
        for (let xr of this.facet(cW.phrases))
          if (Object.prototype.hasOwnProperty.call(xr, rr)) {
            rr = xr[rr];
            break
          } return or.length && (rr = rr.replace(/\$(\$|\d*)/g, ((rr, Wr) => {
          if ("$" == Wr) return "$";
          let mr = +(Wr || 1);
          return !mr || mr > or.length ? rr : or[mr - 1]
        }))), rr
      }
      languageDataAt(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          mr = [];
        for (let xr of this.facet(nW))
          for (let Vr of xr(this, Wr, or)) Object.prototype.hasOwnProperty.call(Vr, rr) && mr.push(Vr[rr]);
        return mr
      }
      charCategorizer(rr) {
        let Wr = this.languageDataAt("wordChars", rr);
        return hW(Wr.length ? Wr[0] : "")
      }
      wordAt(rr) {
        let {
          text: Wr,
          from: or,
          length: mr
        } = this.doc.lineAt(rr), xr = this.charCategorizer(rr), Vr = rr - or, Zr = rr - or;
        for (; Vr > 0;) {
          let rr = ar(Wr, Vr, !1);
          if (xr(Wr.slice(rr, Vr)) != wW.Word) break;
          Vr = rr
        }
        for (; Zr < mr;) {
          let rr = ar(Wr, Zr);
          if (xr(Wr.slice(Zr, rr)) != wW.Word) break;
          Zr = rr
        }
        return Vr == Zr ? null : Mr.range(Vr + or, Zr + or)
      }
    }

    function bW(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        mr = {};
      for (let xr of rr)
        for (let rr of Object.keys(xr)) {
          let Wr = xr[rr],
            Vr = mr[rr];
          if (void 0 === Vr) mr[rr] = Wr;
          else if (Vr === Wr || void 0 === Wr);
          else {
            if (!Object.hasOwnProperty.call(or, rr)) throw new Error("Config merge conflict for field " + rr);
            mr[rr] = or[rr](Vr, Wr)
          }
        }
      for (let xr in Wr) void 0 === mr[xr] && (mr[xr] = Wr[xr]);
      return mr
    }
    cW.allowMultipleSelections = SW, cW.tabSize = Hr.define({
      combine: rr => rr.length ? rr[0] : 4
    }), cW.lineSeparator = EW, cW.readOnly = zW, cW.phrases = Hr.define({
      compare(rr, Wr) {
        let or = Object.keys(rr),
          mr = Object.keys(Wr);
        return or.length == mr.length && or.every((or => rr[or] == Wr[or]))
      }
    }), cW.languageData = nW, cW.changeFilter = BW, cW.transactionFilter = NW, cW.transactionExtender = UW, ZW.reconfigure = LW.define();
    class GW {
      eq(rr) {
        return this == rr
      }
      range(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr;
        return eW.create(rr, Wr, this)
      }
    }

    function tW(rr, Wr) {
      return rr == Wr || rr.constructor == Wr.constructor && rr.eq(Wr)
    }
    GW.prototype.startSide = GW.prototype.endSide = 0, GW.prototype.point = !1, GW.prototype.mapMode = Or.TrackDel;
    class eW {
      constructor(rr, Wr, or) {
        this.from = rr, this.to = Wr, this.value = or
      }
      static create(rr, Wr, or) {
        return new eW(rr, Wr, or)
      }
    }

    function IW(rr, Wr) {
      return rr.from - Wr.from || rr.value.startSide - Wr.value.startSide
    }
    class vW {
      constructor(rr, Wr, or, mr) {
        this.from = rr, this.to = Wr, this.value = or, this.Tor = mr
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(rr, Wr, or) {
        let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          xr = or ? this.to : this.from;
        for (let Vr = mr, Zr = xr.length;;) {
          if (Vr == Zr) return Vr;
          let mr = Vr + Zr >> 1,
            dr = xr[mr] - rr || (or ? this.value[mr].endSide : this.value[mr].startSide) - Wr;
          if (mr == Vr) return dr >= 0 ? Vr : Zr;
          dr >= 0 ? Zr = mr : Vr = mr + 1
        }
      }
      between(rr, Wr, or, mr) {
        for (let xr = this.findIndex(Wr, -1e9, !0), Vr = this.findIndex(or, 1e9, !1, xr); xr < Vr; xr++)
          if (!1 === mr(this.from[xr] + rr, this.to[xr] + rr, this.value[xr])) return !1
      }
      map(rr, Wr) {
        let or = [],
          mr = [],
          xr = [],
          Vr = -1,
          Zr = -1;
        for (let dr = 0; dr < this.value.length; dr++) {
          let Rr, gr, Xr = this.value[dr],
            nr = this.from[dr] + rr,
            Sr = this.to[dr] + rr;
          if (nr == Sr) {
            let rr = Wr.mapPos(nr, Xr.startSide, Xr.mapMode);
            if (null == rr) continue;
            if (Rr = gr = rr, Xr.startSide != Xr.endSide && (gr = Wr.mapPos(nr, Xr.endSide), gr < Rr)) continue
          } else if (Rr = Wr.mapPos(nr, Xr.startSide), gr = Wr.mapPos(Sr, Xr.endSide), Rr > gr || Rr == gr && Xr.startSide > 0 && Xr.endSide <= 0) continue;
          (gr - Rr || Xr.endSide - Xr.startSide) < 0 || (Vr < 0 && (Vr = Rr), Xr.point && (Zr = Math.max(Zr, gr - Rr)), or.push(Xr), mr.push(Rr - Vr), xr.push(gr - Vr))
        }
        return {
          mapped: or.length ? new vW(mr, xr, or, Zr) : null,
          pos: Vr
        }
      }
    }
    class MW {
      constructor(rr, Wr, or, mr) {
        this.chunkPos = rr, this.chunk = Wr, this.nextLayer = or, this.Tor = mr
      }
      static create(rr, Wr, or, mr) {
        return new MW(rr, Wr, or, mr)
      }
      get length() {
        let rr = this.chunk.length - 1;
        return rr < 0 ? 0 : Math.max(this.chunkEnd(rr), this.nextLayer.length)
      }
      get size() {
        if (this.Mn) return 0;
        let rr = this.nextLayer.size;
        for (let Wr of this.chunk) rr += Wr.value.length;
        return rr
      }
      chunkEnd(rr) {
        return this.chunkPos[rr] + this.chunk[rr].length
      }
      update(rr) {
        let {
          add: Wr = [],
          sort: or = !1,
          filterFrom: mr = 0,
          filterTo: xr = this.length
        } = rr, Vr = rr.filter;
        if (0 == Wr.length && !Vr) return this;
        if (or && (Wr = Wr.slice().sort(IW)), this.Mn) return Wr.length ? MW.of(Wr) : this;
        let Zr = new HW(this, null, -1).goto(0),
          dr = 0,
          Rr = [],
          gr = new JW;
        for (; Zr.value || dr < Wr.length;)
          if (dr < Wr.length && (Zr.from - Wr[dr].from || Zr.startSide - Wr[dr].value.startSide) >= 0) {
            let rr = Wr[dr++];
            gr.addInner(rr.from, rr.to, rr.value) || Rr.push(rr)
          } else 1 == Zr.rangeIndex && Zr.chunkIndex < this.chunk.length && (dr == Wr.length || this.chunkEnd(Zr.chunkIndex) < Wr[dr].from) && (!Vr || mr > this.chunkEnd(Zr.chunkIndex) || xr < this.chunkPos[Zr.chunkIndex]) && gr.addChunk(this.chunkPos[Zr.chunkIndex], this.chunk[Zr.chunkIndex]) ? Zr.nextChunk() : ((!Vr || mr > Zr.to || xr < Zr.from || Vr(Zr.from, Zr.to, Zr.value)) && (gr.addInner(Zr.from, Zr.to, Zr.value) || Rr.push(eW.create(Zr.from, Zr.to, Zr.value))), Zr.next());
        return gr.finishInner(this.nextLayer.Mn && !Rr.length ? MW.empty : this.nextLayer.update({
          add: Rr,
          filter: Vr,
          filterFrom: mr,
          filterTo: xr
        }))
      }
      map(rr) {
        if (rr.empty || this.Mn) return this;
        let Wr = [],
          or = [],
          mr = -1;
        for (let Vr = 0; Vr < this.chunk.length; Vr++) {
          let xr = this.chunkPos[Vr],
            Zr = this.chunk[Vr],
            dr = rr.touchesRange(xr, xr + Zr.length);
          if (!1 === dr) mr = Math.max(mr, Zr.Tor), Wr.push(Zr), or.push(rr.mapPos(xr));
          else if (!0 === dr) {
            let {
              mapped: Vr,
              pos: dr
            } = Zr.map(xr, rr);
            Vr && (mr = Math.max(mr, Vr.Tor), Wr.push(Vr), or.push(dr))
          }
        }
        let xr = this.nextLayer.map(rr);
        return 0 == Wr.length ? xr : new MW(or, Wr, xr || MW.empty, mr)
      }
      between(rr, Wr, or) {
        if (!this.Mn) {
          for (let mr = 0; mr < this.chunk.length; mr++) {
            let xr = this.chunkPos[mr],
              Vr = this.chunk[mr];
            if (Wr >= xr && rr <= xr + Vr.length && !1 === Vr.between(xr, rr - xr, Wr - xr, or)) return
          }
          this.nextLayer.between(rr, Wr, or)
        }
      }
      iter() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return uW.from([this]).goto(rr)
      }
      get Mn() {
        return this.nextLayer == this
      }
      static iter(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return uW.from(rr).goto(Wr)
      }
      static compare(rr, Wr, or, mr) {
        let xr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          Vr = rr.filter((rr => rr.Tor > 0 || !rr.Mn && rr.Tor >= xr)),
          Zr = Wr.filter((rr => rr.Tor > 0 || !rr.Mn && rr.Tor >= xr)),
          dr = qW(Vr, Zr, or),
          Rr = new YW(Vr, dr, xr),
          gr = new YW(Zr, dr, xr);
        or.iterGaps(((rr, Wr, or) => sW(Rr, rr, gr, Wr, or, mr))), or.empty && 0 == or.length && sW(Rr, 0, gr, 0, 0, mr)
      }
      static eq(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          mr = arguments.length > 3 ? arguments[3] : void 0;
        null == mr && (mr = 999999999);
        let xr = rr.filter((rr => !rr.Mn && Wr.indexOf(rr) < 0)),
          Vr = Wr.filter((Wr => !Wr.Mn && rr.indexOf(Wr) < 0));
        if (xr.length != Vr.length) return !1;
        if (!xr.length) return !0;
        let Zr = qW(xr, Vr),
          dr = new YW(xr, Zr, 0).goto(or),
          Rr = new YW(Vr, Zr, 0).goto(or);
        for (;;) {
          if (dr.to != Rr.to || !yW(dr.active, Rr.active) || dr.point && (!Rr.point || !tW(dr.point, Rr.point))) return !1;
          if (dr.to > mr) return !0;
          dr.next(), Rr.next()
        }
      }
      static spans(rr, Wr, or, mr) {
        let xr = new YW(rr, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(Wr),
          Vr = Wr,
          Zr = xr.openStart;
        for (;;) {
          let rr = Math.min(xr.to, or);
          if (xr.point) {
            let or = xr.activeForPoint(xr.to),
              dr = xr.pointFrom < Wr ? or.length + 1 : xr.point.startSide < 0 ? or.length : Math.min(or.length, Zr);
            mr.point(Vr, rr, xr.point, or, dr, xr.pointRank), Zr = Math.min(xr.openEnd(rr), or.length)
          } else rr > Vr && (mr.span(Vr, rr, xr.active, Zr), Zr = xr.openEnd(rr));
          if (xr.to > or) return Zr + (xr.point && xr.to > or ? 1 : 0);
          Vr = xr.to, xr.next()
        }
      }
      static of (rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          or = new JW;
        for (let mr of rr instanceof eW ? [rr] : Wr ? function(rr) {
            if (rr.length > 1)
              for (let Wr = rr[0], or = 1; or < rr.length; or++) {
                let mr = rr[or];
                if (IW(Wr, mr) > 0) return rr.slice().sort(IW);
                Wr = mr
              }
            return rr
          }(rr) : rr) or.add(mr.from, mr.to, mr.value);
        return or.finish()
      }
      static join(rr) {
        if (!rr.length) return MW.empty;
        let Wr = rr[rr.length - 1];
        for (let or = rr.length - 2; or >= 0; or--)
          for (let mr = rr[or]; mr != MW.empty; mr = mr.nextLayer) Wr = new MW(mr.chunkPos, mr.chunk, Wr, Math.max(mr.Tor, Wr.Tor));
        return Wr
      }
    }
    MW.empty = new MW([], [], null, -1), MW.empty.nextLayer = MW.empty;
    class JW {
      finishChunk(rr) {
        this.chunks.push(new vW(this.from, this.to, this.value, this.Tor)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.Tor), this.Tor = -1, rr && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.Tor = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(rr, Wr, or) {
        this.addInner(rr, Wr, or) || (this.nextLayer || (this.nextLayer = new JW)).add(rr, Wr, or)
      }
      addInner(rr, Wr, or) {
        let mr = rr - this.lastTo || or.startSide - this.last.endSide;
        if (mr <= 0 && (rr - this.lastFrom || or.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(mr < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = rr), this.from.push(rr - this.chunkStart), this.to.push(Wr - this.chunkStart), this.last = or, this.lastFrom = rr, this.lastTo = Wr, this.value.push(or), or.point && (this.Tor = Math.max(this.Tor, Wr - rr)), !0)
      }
      addChunk(rr, Wr) {
        if ((rr - this.lastTo || Wr.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, Wr.Tor), this.chunks.push(Wr), this.chunkPos.push(rr);
        let or = Wr.value.length - 1;
        return this.last = Wr.value[or], this.lastFrom = Wr.from[or] + rr, this.lastTo = Wr.to[or] + rr, !0
      }
      finish() {
        return this.finishInner(MW.empty)
      }
      finishInner(rr) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return rr;
        let Wr = MW.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(rr) : rr, this.setMaxPoint);
        return this.from = null, Wr
      }
    }

    function qW(rr, Wr, or) {
      let mr = new Map;
      for (let Vr of rr)
        for (let rr = 0; rr < Vr.chunk.length; rr++) Vr.chunk[rr].Tor <= 0 && mr.set(Vr.chunk[rr], Vr.chunkPos[rr]);
      let xr = new Set;
      for (let Vr of Wr)
        for (let rr = 0; rr < Vr.chunk.length; rr++) {
          let Wr = mr.get(Vr.chunk[rr]);
          null == Wr || (or ? or.mapPos(Wr) : Wr) != Vr.chunkPos[rr] || (null === or || void 0 === or ? void 0 : or.touchesRange(Wr, Wr + Vr.chunk[rr].length)) || xr.add(Vr.chunk[rr])
        }
      return xr
    }
    class HW {
      constructor(rr, Wr, or) {
        let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = rr, this.skip = Wr, this.Yor = or, this.rank = mr
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(rr, Wr, !1), this
      }
      gotoInner(rr, Wr, or) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let Wr = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(Wr) || this.layer.chunkEnd(this.chunkIndex) < rr || Wr.Tor < this.Yor)) break;
          this.chunkIndex++, or = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let mr = this.layer.chunk[this.chunkIndex].findIndex(rr - this.layer.chunkPos[this.chunkIndex], Wr, !0);
          (!or || this.rangeIndex < mr) && this.setRangeIndex(mr)
        }
        this.next()
      }
      forward(rr, Wr) {
        (this.to - rr || this.endSide - Wr) < 0 && this.gotoInner(rr, Wr, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let rr = this.layer.chunkPos[this.chunkIndex],
              Wr = this.layer.chunk[this.chunkIndex],
              or = rr + Wr.from[this.rangeIndex];
            if (this.from = or, this.to = rr + Wr.to[this.rangeIndex], this.value = Wr.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.Yor < 0 || this.value.point && this.to - this.from >= this.Yor) break
          }
        }
      }
      setRangeIndex(rr) {
        if (rr == this.layer.chunk[this.chunkIndex].value.length) {
          if (this.chunkIndex++, this.skip)
            for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
          this.rangeIndex = 0
        } else this.rangeIndex = rr
      }
      nextChunk() {
        this.chunkIndex++, this.rangeIndex = 0, this.next()
      }
      compare(rr) {
        return this.from - rr.from || this.startSide - rr.startSide || this.rank - rr.rank || this.to - rr.to || this.endSide - rr.endSide
      }
    }
    class uW {
      constructor(rr) {
        this.heap = rr
      }
      static from(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          mr = [];
        for (let xr = 0; xr < rr.length; xr++)
          for (let Vr = rr[xr]; !Vr.Mn; Vr = Vr.nextLayer) Vr.Tor >= or && mr.push(new HW(Vr, Wr, or, xr));
        return 1 == mr.length ? mr[0] : new uW(mr)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let or of this.heap) or.goto(rr, Wr);
        for (let or = this.heap.length >> 1; or >= 0; or--) TW(this.heap, or);
        return this.next(), this
      }
      forward(rr, Wr) {
        for (let or of this.heap) or.forward(rr, Wr);
        for (let or = this.heap.length >> 1; or >= 0; or--) TW(this.heap, or);
        (this.to - rr || this.value.endSide - Wr) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let rr = this.heap[0];
          this.from = rr.from, this.to = rr.to, this.value = rr.value, this.rank = rr.rank, rr.value && rr.next(), TW(this.heap, 0)
        }
      }
    }

    function TW(rr, Wr) {
      for (let or = rr[Wr];;) {
        let mr = 1 + (Wr << 1);
        if (mr >= rr.length) break;
        let xr = rr[mr];
        if (mr + 1 < rr.length && xr.compare(rr[mr + 1]) >= 0 && (xr = rr[mr + 1], mr++), or.compare(xr) < 0) break;
        rr[mr] = or, rr[Wr] = xr, Wr = mr
      }
    }
    class YW {
      constructor(rr, Wr, or) {
        this.Yor = or, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = uW.from(rr, Wr, or)
      }
      goto(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(rr, Wr), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = rr, this.endSide = Wr, this.openStart = -1, this.next(), this
      }
      forward(rr, Wr) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - rr || this.active[this.minActive].endSide - Wr) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(rr, Wr)
      }
      removeActive(rr) {
        iW(this.active, rr), iW(this.activeTo, rr), iW(this.activeRank, rr), this.minActive = jW(this.active, this.activeTo)
      }
      addActive(rr) {
        let Wr = 0,
          {
            value: or,
            to: mr,
            rank: xr
          } = this.cursor;
        for (; Wr < this.activeRank.length && (xr - this.activeRank[Wr] || mr - this.activeTo[Wr]) > 0;) Wr++;
        PW(this.active, Wr, or), PW(this.activeTo, Wr, mr), PW(this.activeRank, Wr, xr), rr && PW(rr, Wr, this.cursor.from), this.minActive = jW(this.active, this.activeTo)
      }
      next() {
        let rr = this.to,
          Wr = this.point;
        this.point = null;
        let or = this.openStart < 0 ? [] : null;
        for (;;) {
          let mr = this.minActive;
          if (mr > -1 && (this.activeTo[mr] - this.cursor.from || this.active[mr].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[mr] > rr) {
              this.to = this.activeTo[mr], this.endSide = this.active[mr].endSide;
              break
            }
            this.removeActive(mr), or && iW(or, mr)
          } else {
            if (!this.cursor.value) {
              this.to = this.endSide = 1e9;
              break
            }
            if (this.cursor.from > rr) {
              this.to = this.cursor.from, this.endSide = this.cursor.startSide;
              break
            } {
              let rr = this.cursor.value;
              if (rr.point) {
                if (!(Wr && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = rr, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = rr.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(or), this.cursor.next()
            }
          }
        }
        if (or) {
          this.openStart = 0;
          for (let Wr = or.length - 1; Wr >= 0 && or[Wr] < rr; Wr--) this.openStart++
        }
      }
      activeForPoint(rr) {
        if (!this.active.length) return this.active;
        let Wr = [];
        for (let or = this.active.length - 1; or >= 0 && !(this.activeRank[or] < this.pointRank); or--)(this.activeTo[or] > rr || this.activeTo[or] == rr && this.active[or].endSide >= this.point.endSide) && Wr.push(this.active[or]);
        return Wr.reverse()
      }
      openEnd(rr) {
        let Wr = 0;
        for (let or = this.activeTo.length - 1; or >= 0 && this.activeTo[or] > rr; or--) Wr++;
        return Wr
      }
    }

    function sW(rr, Wr, or, mr, xr, Vr) {
      rr.goto(Wr), or.goto(mr);
      let Zr = mr + xr,
        dr = mr,
        Rr = mr - Wr,
        gr = !!Vr.boundChange;
      for (let Xr = !1;;) {
        let Wr = rr.to + Rr - or.to,
          mr = Wr || rr.endSide - or.endSide,
          xr = mr < 0 ? rr.to + Rr : or.to,
          nr = Math.min(xr, Zr);
        if (rr.point || or.point ? (rr.point && or.point && tW(rr.point, or.point) && yW(rr.activeForPoint(rr.to), or.activeForPoint(or.to)) || Vr.comparePoint(dr, nr, rr.point, or.point), Xr = !1) : (Xr && Vr.boundChange(dr), nr > dr && !yW(rr.active, or.active) && Vr.compareRange(dr, nr, rr.active, or.active), gr && nr < Zr && (Wr || rr.openEnd(xr) != or.openEnd(xr)) && (Xr = !0)), xr > Zr) break;
        dr = xr, mr <= 0 && rr.next(), mr >= 0 && or.next()
      }
    }

    function yW(rr, Wr) {
      if (rr.length != Wr.length) return !1;
      for (let or = 0; or < rr.length; or++)
        if (rr[or] != Wr[or] && !tW(rr[or], Wr[or])) return !1;
      return !0
    }

    function iW(rr, Wr) {
      for (let or = Wr, mr = rr.length - 1; or < mr; or++) rr[or] = rr[or + 1];
      rr.pop()
    }

    function PW(rr, Wr, or) {
      for (let mr = rr.length - 1; mr >= Wr; mr--) rr[mr + 1] = rr[mr];
      rr[Wr] = or
    }

    function jW(rr, Wr) {
      let or = -1,
        mr = 1e9;
      for (let xr = 0; xr < Wr.length; xr++)(Wr[xr] - mr || rr[xr].endSide - rr[or].endSide) < 0 && (or = xr, mr = Wr[xr]);
      return or
    }

    function ro(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rr.length,
        mr = 0;
      for (let xr = 0; xr < or && xr < rr.length;) 9 == rr.charCodeAt(xr) ? (mr += Wr - mr % Wr, xr++) : (mr++, xr = ar(rr, xr));
      return mr
    }

    function Wo(rr, Wr, or, mr) {
      for (let xr = 0, Vr = 0;;) {
        if (Vr >= Wr) return xr;
        if (xr == rr.length) break;
        Vr += 9 == rr.charCodeAt(xr) ? or - Vr % or : 1, xr = ar(rr, xr)
      }
      return !0 === mr ? -1 : rr.length
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);