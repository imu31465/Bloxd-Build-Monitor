export const id = 655;
export const ids = [655];
export const modules = {
  56777: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => aL,
      d: () => ob,
      ChangeSet: () => jb,
      h: () => pL,
      l: () => qb,
      o: () => IL,
      r: () => yb,
      s: () => Mb,
      t: () => VL,
      y: () => qL,
      u: () => uL,
      C: () => OL,
      G: () => sL,
      K: () => Rb,
      N: () => Tb,
      O: () => xL,
      S: () => Jb,
      W: () => Kb,
      _: () => EL,
      cb: () => bQ,
      fb: () => gb,
      hb: () => LQ,
      kb: () => eb
    });
    let Yb = [],
      Vb = [];

    function Hb(bb) {
      if (bb < 768) return !1;
      for (let Lb = 0, Qb = Yb.length;;) {
        let Hb = Lb + Qb >> 1;
        if (bb < Yb[Hb]) Qb = Hb;
        else {
          if (!(bb >= Vb[Hb])) return !0;
          Lb = Hb + 1
        }
        if (Lb == Qb) return !1
      }
    }

    function Sb(bb) {
      return bb >= 127462 && bb <= 127487
    }(() => {
      let bb = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((bb => bb ? parseInt(bb, 36) : 1));
      for (let Lb = 0, Qb = 0; Lb < bb.length; Lb++)(Lb % 2 ? Vb : Yb).push(Qb += bb[Lb])
    })();
    const rb = 8205;

    function fb(bb, Lb) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? mb : Ab)(bb, Lb, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function mb(bb, Lb, Qb) {
      if (Lb == bb.length) return Lb;
      Lb && wb(bb.charCodeAt(Lb)) && Xb(bb.charCodeAt(Lb - 1)) && Lb--;
      let Yb = Fb(bb, Lb);
      for (Lb += Gb(Yb); Lb < bb.length;) {
        let Vb = Fb(bb, Lb);
        if (Yb == rb || Vb == rb || Qb && Hb(Vb)) Lb += Gb(Vb), Yb = Vb;
        else {
          if (!Sb(Vb)) break;
          {
            let Qb = 0,
              Yb = Lb - 2;
            for (; Yb >= 0 && Sb(Fb(bb, Yb));) Qb++, Yb -= 2;
            if (Qb % 2 == 0) break;
            Lb += 2
          }
        }
      }
      return Lb
    }

    function Ab(bb, Lb, Qb) {
      for (; Lb > 0;) {
        let Yb = mb(bb, Lb - 2, Qb);
        if (Yb < Lb) return Yb;
        Lb--
      }
      return 0
    }

    function Fb(bb, Lb) {
      let Qb = bb.charCodeAt(Lb);
      if (!Xb(Qb) || Lb + 1 == bb.length) return Qb;
      let Yb = bb.charCodeAt(Lb + 1);
      return wb(Yb) ? Yb - 56320 + (Qb - 55296 << 10) + 65536 : Qb
    }

    function wb(bb) {
      return bb >= 56320 && bb < 57344
    }

    function Xb(bb) {
      return bb >= 55296 && bb < 56320
    }

    function Gb(bb) {
      return bb < 65536 ? 1 : 2
    }
    class Tb {
      lineAt(bb) {
        if (bb < 0 || bb > this.length) throw new RangeError(`Invalid position ${bb} in document of length ${this.length}`);
        return this.lineInner(bb, !1, 1, 0)
      }
      line(bb) {
        if (bb < 1 || bb > this.lines) throw new RangeError(`Invalid line number ${bb} in ${this.lines}-line document`);
        return this.lineInner(bb, !0, 1, 0)
      }
      replace(bb, Lb, Qb) {
        [bb, Lb] = Pb(this, bb, Lb);
        let Yb = [];
        return this.decompose(0, bb, Yb, 2), Qb.length && Qb.decompose(0, Qb.length, Yb, 3), this.decompose(Lb, this.length, Yb, 1), ib.from(Yb, this.length - (Lb - bb) + Qb.length)
      }
      append(bb) {
        return this.replace(this.length, this.length, bb)
      }
      slice(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [bb, Lb] = Pb(this, bb, Lb);
        let Qb = [];
        return this.decompose(bb, Lb, Qb, 0), ib.from(Qb, Lb - bb)
      }
      eq(bb) {
        if (bb == this) return !0;
        if (bb.length != this.length || bb.lines != this.lines) return !1;
        let Lb = this.scanIdentical(bb, 1),
          Qb = this.length - this.scanIdentical(bb, -1),
          Yb = new Nb(this),
          Vb = new Nb(bb);
        for (let Hb = Lb, Sb = Lb;;) {
          if (Yb.next(Hb), Vb.next(Hb), Hb = 0, Yb.lineBreak != Vb.lineBreak || Yb.done != Vb.done || Yb.value != Vb.value) return !1;
          if (Sb += Yb.value.length, Yb.done || Sb >= Qb) return !0
        }
      }
      iter() {
        return new Nb(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new sb(this, bb, Lb)
      }
      iterLines(bb, Lb) {
        let Qb;
        if (null == bb) Qb = this.iter();
        else {
          null == Lb && (Lb = this.lines + 1);
          let Yb = this.line(bb).from;
          Qb = this.iterRange(Yb, Math.max(Yb, Lb == this.lines + 1 ? this.length : Lb <= 1 ? 0 : this.line(Lb - 1).to))
        }
        return new xb(Qb)
      }
      toString() {
        return this.sliceString(0)
      }
      toJSON() {
        let bb = [];
        return this.flatten(bb), bb
      }
      constructor() {}
      static of (bb) {
        if (0 == bb.length) throw new RangeError("A document must have at least one line");
        return 1 != bb.length || bb[0] ? bb.length <= 32 ? new kb(bb) : ib.from(kb.split(bb, [])) : Tb.empty
      }
    }
    class kb extends Tb {
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(bb) {
          let Lb = -1;
          for (let Qb of bb) Lb += Qb.length + 1;
          return Lb
        }(bb);
        super(), this.text = bb, this.length = Lb
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(bb, Lb, Qb, Yb) {
        for (let Vb = 0;; Vb++) {
          let Hb = this.text[Vb],
            Sb = Yb + Hb.length;
          if ((Lb ? Qb : Sb) >= bb) return new zb(Yb, Sb, Qb, Hb);
          Yb = Sb + 1, Qb++
        }
      }
      decompose(bb, Lb, Qb, Yb) {
        let Vb = bb <= 0 && Lb >= this.length ? this : new kb(lb(this.text, bb, Lb), Math.min(Lb, this.length) - Math.max(0, bb));
        if (1 & Yb) {
          let bb = Qb.pop(),
            Lb = ab(Vb.text, bb.text.slice(), 0, Vb.length);
          if (Lb.length <= 32) Qb.push(new kb(Lb, bb.length + Vb.length));
          else {
            let bb = Lb.length >> 1;
            Qb.push(new kb(Lb.slice(0, bb)), new kb(Lb.slice(bb)))
          }
        } else Qb.push(Vb)
      }
      replace(bb, Lb, Qb) {
        if (!(Qb instanceof kb)) return super.replace(bb, Lb, Qb);
        [bb, Lb] = Pb(this, bb, Lb);
        let Yb = ab(this.text, ab(Qb.text, lb(this.text, 0, bb)), Lb),
          Vb = this.length + Qb.length - (Lb - bb);
        return Yb.length <= 32 ? new kb(Yb, Vb) : ib.from(kb.split(Yb, []), Vb)
      }
      sliceString(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [bb, Lb] = Pb(this, bb, Lb);
        let Yb = "";
        for (let Vb = 0, Hb = 0; Vb <= Lb && Hb < this.text.length; Hb++) {
          let Sb = this.text[Hb],
            rb = Vb + Sb.length;
          Vb > bb && Hb && (Yb += Qb), bb < rb && Lb > Vb && (Yb += Sb.slice(Math.max(0, bb - Vb), Lb - Vb)), Vb = rb + 1
        }
        return Yb
      }
      flatten(bb) {
        for (let Lb of this.text) bb.push(Lb)
      }
      scanIdentical() {
        return 0
      }
      static split(bb, Lb) {
        let Qb = [],
          Yb = -1;
        for (let Vb of bb) Qb.push(Vb), Yb += Vb.length + 1, 32 == Qb.length && (Lb.push(new kb(Qb, Yb)), Qb = [], Yb = -1);
        return Yb > -1 && Lb.push(new kb(Qb, Yb)), Lb
      }
    }
    class ib extends Tb {
      constructor(bb, Lb) {
        super(), this.children = bb, this.length = Lb, this.lines = 0;
        for (let Qb of bb) this.lines += Qb.lines
      }
      lineInner(bb, Lb, Qb, Yb) {
        for (let Vb = 0;; Vb++) {
          let Hb = this.children[Vb],
            Sb = Yb + Hb.length,
            rb = Qb + Hb.lines - 1;
          if ((Lb ? rb : Sb) >= bb) return Hb.lineInner(bb, Lb, Qb, Yb);
          Yb = Sb + 1, Qb = rb + 1
        }
      }
      decompose(bb, Lb, Qb, Yb) {
        for (let Vb = 0, Hb = 0; Hb <= Lb && Vb < this.children.length; Vb++) {
          let Sb = this.children[Vb],
            rb = Hb + Sb.length;
          if (bb <= rb && Lb >= Hb) {
            let Vb = Yb & ((Hb <= bb ? 1 : 0) | (rb >= Lb ? 2 : 0));
            Hb >= bb && rb <= Lb && !Vb ? Qb.push(Sb) : Sb.decompose(bb - Hb, Lb - Hb, Qb, Vb)
          }
          Hb = rb + 1
        }
      }
      replace(bb, Lb, Qb) {
        if ([bb, Lb] = Pb(this, bb, Lb), Qb.lines < this.lines)
          for (let Yb = 0, Vb = 0; Yb < this.children.length; Yb++) {
            let Hb = this.children[Yb],
              Sb = Vb + Hb.length;
            if (bb >= Vb && Lb <= Sb) {
              let rb = Hb.replace(bb - Vb, Lb - Vb, Qb),
                fb = this.lines - Hb.lines + rb.lines;
              if (rb.lines < fb >> 4 && rb.lines > fb >> 6) {
                let Vb = this.children.slice();
                return Vb[Yb] = rb, new ib(Vb, this.length - (Lb - bb) + Qb.length)
              }
              return super.replace(Vb, Sb, rb)
            }
            Vb = Sb + 1
          }
        return super.replace(bb, Lb, Qb)
      }
      sliceString(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [bb, Lb] = Pb(this, bb, Lb);
        let Yb = "";
        for (let Vb = 0, Hb = 0; Vb < this.children.length && Hb <= Lb; Vb++) {
          let Sb = this.children[Vb],
            rb = Hb + Sb.length;
          Hb > bb && Vb && (Yb += Qb), bb < rb && Lb > Hb && (Yb += Sb.sliceString(bb - Hb, Lb - Hb, Qb)), Hb = rb + 1
        }
        return Yb
      }
      flatten(bb) {
        for (let Lb of this.children) Lb.flatten(bb)
      }
      scanIdentical(bb, Lb) {
        if (!(bb instanceof ib)) return 0;
        let Qb = 0,
          [Yb, Vb, Hb, Sb] = Lb > 0 ? [0, 0, this.children.length, bb.children.length] : [this.children.length - 1, bb.children.length - 1, -1, -1];
        for (;; Yb += Lb, Vb += Lb) {
          if (Yb == Hb || Vb == Sb) return Qb;
          let rb = this.children[Yb],
            fb = bb.children[Vb];
          if (rb != fb) return Qb + rb.scanIdentical(fb, Lb);
          Qb += rb.length + 1
        }
      }
      static from(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bb.reduce(((bb, Lb) => bb + Lb.length + 1), -1),
          Qb = 0;
        for (let wb of bb) Qb += wb.lines;
        if (Qb < 32) {
          let Qb = [];
          for (let Lb of bb) Lb.flatten(Qb);
          return new kb(Qb, Lb)
        }
        let Yb = Math.max(32, Qb >> 5),
          Vb = Yb << 1,
          Hb = Yb >> 1,
          Sb = [],
          rb = 0,
          fb = -1,
          mb = [];

        function Ab(bb) {
          let Lb;
          if (bb.lines > Vb && bb instanceof ib)
            for (let Qb of bb.children) Ab(Qb);
          else bb.lines > Hb && (rb > Hb || !rb) ? (Fb(), Sb.push(bb)) : bb instanceof kb && rb && (Lb = mb[mb.length - 1]) instanceof kb && bb.lines + Lb.lines <= 32 ? (rb += bb.lines, fb += bb.length + 1, mb[mb.length - 1] = new kb(Lb.text.concat(bb.text), Lb.length + 1 + bb.length)) : (rb + bb.lines > Yb && Fb(), rb += bb.lines, fb += bb.length + 1, mb.push(bb))
        }

        function Fb() {
          0 != rb && (Sb.push(1 == mb.length ? mb[0] : ib.from(mb, fb)), fb = -1, rb = mb.length = 0)
        }
        for (let wb of bb) Ab(wb);
        return Fb(), 1 == Sb.length ? Sb[0] : new ib(Sb, Lb)
      }
    }

    function ab(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let Vb = 0, Hb = 0, Sb = !0; Hb < bb.length && Vb <= Yb; Hb++) {
        let rb = bb[Hb],
          fb = Vb + rb.length;
        fb >= Qb && (fb > Yb && (rb = rb.slice(0, Yb - Vb)), Vb < Qb && (rb = rb.slice(Qb - Vb)), Sb ? (Lb[Lb.length - 1] += rb, Sb = !1) : Lb.push(rb)), Vb = fb + 1
      }
      return Lb
    }

    function lb(bb, Lb, Qb) {
      return ab(bb, [""], Lb, Qb)
    }
    Tb.empty = new kb([""], 0);
    class Nb {
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = Lb, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [bb], this.offsets = [Lb > 0 ? 1 : (bb instanceof kb ? bb.text.length : bb.children.length) << 1]
      }
      nextInner(bb, Lb) {
        for (this.done = this.lineBreak = !1;;) {
          let Qb = this.nodes.length - 1,
            Yb = this.nodes[Qb],
            Vb = this.offsets[Qb],
            Hb = Vb >> 1,
            Sb = Yb instanceof kb ? Yb.text.length : Yb.children.length;
          if (Hb == (Lb > 0 ? Sb : 0)) {
            if (0 == Qb) return this.done = !0, this.value = "", this;
            Lb > 0 && this.offsets[Qb - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & Vb) == (Lb > 0 ? 0 : 1)) {
            if (this.offsets[Qb] += Lb, 0 == bb) return this.lineBreak = !0, this.value = "\n", this;
            bb--
          } else if (Yb instanceof kb) {
            let Vb = Yb.text[Hb + (Lb < 0 ? -1 : 0)];
            if (this.offsets[Qb] += Lb, Vb.length > Math.max(0, bb)) return this.value = 0 == bb ? Vb : Lb > 0 ? Vb.slice(bb) : Vb.slice(0, Vb.length - bb), this;
            bb -= Vb.length
          } else {
            let Vb = Yb.children[Hb + (Lb < 0 ? -1 : 0)];
            bb > Vb.length ? (bb -= Vb.length, this.offsets[Qb] += Lb) : (Lb < 0 && this.offsets[Qb]--, this.nodes.push(Vb), this.offsets.push(Lb > 0 ? 1 : (Vb instanceof kb ? Vb.text.length : Vb.children.length) << 1))
          }
        }
      }
      next() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return bb < 0 && (this.nextInner(-bb, -this.dir), bb = this.value.length), this.nextInner(bb, this.dir)
      }
    }
    class sb {
      constructor(bb, Lb, Qb) {
        this.value = "", this.done = !1, this.cursor = new Nb(bb, Lb > Qb ? -1 : 1), this.pos = Lb > Qb ? bb.length : 0, this.from = Math.min(Lb, Qb), this.to = Math.max(Lb, Qb)
      }
      nextInner(bb, Lb) {
        if (Lb < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        bb += Math.max(0, Lb < 0 ? this.pos - this.to : this.from - this.pos);
        let Qb = Lb < 0 ? this.pos - this.from : this.to - this.pos;
        bb > Qb && (bb = Qb), Qb -= bb;
        let {
          value: Yb
        } = this.cursor.next(bb);
        return this.pos += (Yb.length + bb) * Lb, this.value = Yb.length <= Qb ? Yb : Lb < 0 ? Yb.slice(Yb.length - Qb) : Yb.slice(0, Qb), this.done = !this.value, this
      }
      next() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return bb < 0 ? bb = Math.max(bb, this.from - this.pos) : bb > 0 && (bb = Math.min(bb, this.to - this.pos)), this.nextInner(bb, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class xb {
      constructor(bb) {
        this.inner = bb, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: Lb,
            lineBreak: Qb,
            value: Yb
          } = this.inner.next(bb);
        return Lb && this.afterBreak ? (this.value = "", this.afterBreak = !1) : Lb ? (this.done = !0, this.value = "") : Qb ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = Yb, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (Tb.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, Nb.prototype[Symbol.iterator] = sb.prototype[Symbol.iterator] = xb.prototype[Symbol.iterator] = function() {
      return this
    });
    class zb {
      constructor(bb, Lb, Qb, Yb) {
        this.from = bb, this.to = Lb, this.number = Qb, this.text = Yb
      }
      get length() {
        return this.to - this.from
      }
    }

    function Pb(bb, Lb, Qb) {
      return [Lb = Math.max(0, Math.min(bb.length, Lb)), Math.max(Lb, Math.min(bb.length, Qb))]
    }

    function gb(bb, Lb) {
      return fb(bb, Lb, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function Jb(bb, Lb) {
      let Qb = bb.charCodeAt(Lb);
      if (!((Yb = Qb) >= 55296 && Yb < 56320) || Lb + 1 == bb.length) return Qb;
      var Yb;
      let Vb = bb.charCodeAt(Lb + 1);
      return function(bb) {
        return bb >= 56320 && bb < 57344
      }(Vb) ? Vb - 56320 + (Qb - 55296 << 10) + 65536 : Qb
    }

    function eb(bb) {
      return bb <= 65535 ? String.fromCharCode(bb) : (bb -= 65536, String.fromCharCode(55296 + (bb >> 10), 56320 + (1023 & bb)))
    }

    function Kb(bb) {
      return bb < 65536 ? 1 : 2
    }
    const pb = /\r\n?|\n/;
    var Mb = function(bb) {
      return bb[bb.Simple = 0] = "Simple", bb[bb.TrackDel = 1] = "TrackDel", bb[bb.TrackBefore = 2] = "TrackBefore", bb[bb.TrackAfter = 3] = "TrackAfter", bb
    }(Mb || (Mb = {}));
    class ob {
      constructor(bb) {
        this.sections = bb
      }
      get length() {
        let bb = 0;
        for (let Lb = 0; Lb < this.sections.length; Lb += 2) bb += this.sections[Lb];
        return bb
      }
      get newLength() {
        let bb = 0;
        for (let Lb = 0; Lb < this.sections.length; Lb += 2) {
          let Qb = this.sections[Lb + 1];
          bb += Qb < 0 ? this.sections[Lb] : Qb
        }
        return bb
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(bb) {
        for (let Lb = 0, Qb = 0, Yb = 0; Lb < this.sections.length;) {
          let Vb = this.sections[Lb++],
            Hb = this.sections[Lb++];
          Hb < 0 ? (bb(Qb, Yb, Vb), Yb += Vb) : Yb += Hb, Qb += Vb
        }
      }
      iterChangedRanges(bb) {
        Ob(this, bb, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let bb = [];
        for (let Lb = 0; Lb < this.sections.length;) {
          let Qb = this.sections[Lb++],
            Yb = this.sections[Lb++];
          Yb < 0 ? bb.push(Qb, Yb) : bb.push(Yb, Qb)
        }
        return new ob(bb)
      }
      composeDesc(bb) {
        return this.empty ? bb : bb.empty ? this : hb(this, bb)
      }
      mapDesc(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return bb.empty ? this : Bb(this, bb, Lb)
      }
      mapPos(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Mb.Simple,
          Yb = 0,
          Vb = 0;
        for (let Hb = 0; Hb < this.sections.length;) {
          let Sb = this.sections[Hb++],
            rb = this.sections[Hb++],
            fb = Yb + Sb;
          if (rb < 0) {
            if (fb > bb) return Vb + (bb - Yb);
            Vb += Sb
          } else {
            if (Qb != Mb.Simple && fb >= bb && (Qb == Mb.TrackDel && Yb < bb && fb > bb || Qb == Mb.TrackBefore && Yb < bb || Qb == Mb.TrackAfter && fb > bb)) return null;
            if (fb > bb || fb == bb && Lb < 0 && !Sb) return bb == Yb || Lb < 0 ? Vb : Vb + rb;
            Vb += rb
          }
          Yb = fb
        }
        if (bb > Yb) throw new RangeError(`Position ${bb} is out of range for changeset of length ${Yb}`);
        return Vb
      }
      touchesRange(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bb;
        for (let Qb = 0, Yb = 0; Qb < this.sections.length && Yb <= Lb;) {
          let Vb = Yb + this.sections[Qb++];
          if (this.sections[Qb++] >= 0 && Yb <= Lb && Vb >= bb) return !(Yb < bb && Vb > Lb) || "cover";
          Yb = Vb
        }
        return !1
      }
      toString() {
        let bb = "";
        for (let Lb = 0; Lb < this.sections.length;) {
          let Qb = this.sections[Lb++],
            Yb = this.sections[Lb++];
          bb += (bb ? " " : "") + Qb + (Yb >= 0 ? ":" + Yb : "")
        }
        return bb
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(bb) {
        if (!Array.isArray(bb) || bb.length % 2 || bb.some((bb => "number" != typeof bb))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new ob(bb)
      }
      static create(bb) {
        return new ob(bb)
      }
    }
    class jb extends ob {
      constructor(bb, Lb) {
        super(bb), this.inserted = Lb
      }
      apply(bb) {
        if (this.length != bb.length) throw new RangeError("Applying change set to a document with the wrong length");
        return Ob(this, ((Lb, Qb, Yb, Vb, Hb) => bb = bb.replace(Yb, Yb + (Qb - Lb), Hb)), !1), bb
      }
      mapDesc(bb) {
        return Bb(this, bb, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(bb) {
        let Lb = this.sections.slice(),
          Qb = [];
        for (let Yb = 0, Vb = 0; Yb < Lb.length; Yb += 2) {
          let Hb = Lb[Yb],
            Sb = Lb[Yb + 1];
          if (Sb >= 0) {
            Lb[Yb] = Sb, Lb[Yb + 1] = Hb;
            let rb = Yb >> 1;
            for (; Qb.length < rb;) Qb.push(Tb.empty);
            Qb.push(Hb ? bb.slice(Vb, Vb + Hb) : Tb.empty)
          }
          Vb += Hb
        }
        return new jb(Lb, Qb)
      }
      compose(bb) {
        return this.empty ? bb : bb.empty ? this : hb(this, bb, !0)
      }
      map(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return bb.empty ? this : Bb(this, bb, Lb, !0)
      }
      iterChanges(bb) {
        Ob(this, bb, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return ob.create(this.sections)
      }
      filter(bb) {
        let Lb = [],
          Qb = [],
          Yb = [],
          Vb = new tb(this);
        bb: for (let Hb = 0, Sb = 0;;) {
          let rb = Hb == bb.length ? 1e9 : bb[Hb++];
          for (; Sb < rb || Sb == rb && 0 == Vb.len;) {
            if (Vb.done) break bb;
            let bb = Math.min(Vb.len, rb - Sb);
            Ib(Yb, bb, -1);
            let Hb = -1 == Vb.ins ? -1 : 0 == Vb.off ? Vb.ins : 0;
            Ib(Lb, bb, Hb), Hb > 0 && Eb(Qb, Lb, Vb.text), Vb.forward(bb), Sb += bb
          }
          let fb = bb[Hb++];
          for (; Sb < fb;) {
            if (Vb.done) break bb;
            let bb = Math.min(Vb.len, fb - Sb);
            Ib(Lb, bb, -1), Ib(Yb, bb, -1 == Vb.ins ? -1 : 0 == Vb.off ? Vb.ins : 0), Vb.forward(bb), Sb += bb
          }
        }
        return {
          changes: new jb(Lb, Qb),
          filtered: ob.create(Yb)
        }
      }
      toJSON() {
        let bb = [];
        for (let Lb = 0; Lb < this.sections.length; Lb += 2) {
          let Qb = this.sections[Lb],
            Yb = this.sections[Lb + 1];
          Yb < 0 ? bb.push(Qb) : 0 == Yb ? bb.push([Qb]) : bb.push([Qb].concat(this.inserted[Lb >> 1].toJSON()))
        }
        return bb
      }
      static of (bb, Lb, Qb) {
        let Yb = [],
          Vb = [],
          Hb = 0,
          Sb = null;

        function rb() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !Yb.length) return;
          Hb < Lb && Ib(Yb, Lb - Hb, -1);
          let bb = new jb(Yb, Vb);
          Sb = Sb ? Sb.compose(bb.map(Sb)) : bb, Yb = [], Vb = [], Hb = 0
        }
        return function bb(fb) {
          if (Array.isArray(fb))
            for (let Lb of fb) bb(Lb);
          else if (fb instanceof jb) {
            if (fb.length != Lb) throw new RangeError(`Mismatched change set length (got ${fb.length}, expected ${Lb})`);
            rb(), Sb = Sb ? Sb.compose(fb.map(Sb)) : fb
          } else {
            let {
              from: bb,
              to: Sb = bb,
              insert: mb
            } = fb;
            if (bb > Sb || bb < 0 || Sb > Lb) throw new RangeError(`Invalid change range ${bb} to ${Sb} (in doc of length ${Lb})`);
            let Ab = mb ? "string" == typeof mb ? Tb.of(mb.split(Qb || pb)) : mb : Tb.empty,
              Fb = Ab.length;
            if (bb == Sb && 0 == Fb) return;
            bb < Hb && rb(), bb > Hb && Ib(Yb, bb - Hb, -1), Ib(Yb, Sb - bb, Fb), Eb(Vb, Yb, Ab), Hb = Sb
          }
        }(bb), rb(!Sb), Sb
      }
      static empty(bb) {
        return new jb(bb ? [bb, -1] : [], [])
      }
      static fromJSON(bb) {
        if (!Array.isArray(bb)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let Lb = [],
          Qb = [];
        for (let Yb = 0; Yb < bb.length; Yb++) {
          let Vb = bb[Yb];
          if ("number" == typeof Vb) Lb.push(Vb, -1);
          else {
            if (!Array.isArray(Vb) || "number" != typeof Vb[0] || Vb.some(((bb, Lb) => Lb && "string" != typeof bb))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == Vb.length) Lb.push(Vb[0], 0);
            else {
              for (; Qb.length < Yb;) Qb.push(Tb.empty);
              Qb[Yb] = Tb.of(Vb.slice(1)), Lb.push(Vb[0], Qb[Yb].length)
            }
          }
        }
        return new jb(Lb, Qb)
      }
      static createSet(bb, Lb) {
        return new jb(bb, Lb)
      }
    }

    function Ib(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == Lb && Qb <= 0) return;
      let Vb = bb.length - 2;
      Vb >= 0 && Qb <= 0 && Qb == bb[Vb + 1] ? bb[Vb] += Lb : Vb >= 0 && 0 == Lb && 0 == bb[Vb] ? bb[Vb + 1] += Qb : Yb ? (bb[Vb] += Lb, bb[Vb + 1] += Qb) : bb.push(Lb, Qb)
    }

    function Eb(bb, Lb, Qb) {
      if (0 == Qb.length) return;
      let Yb = Lb.length - 2 >> 1;
      if (Yb < bb.length) bb[bb.length - 1] = bb[bb.length - 1].append(Qb);
      else {
        for (; bb.length < Yb;) bb.push(Tb.empty);
        bb.push(Qb)
      }
    }

    function Ob(bb, Lb, Qb) {
      let Yb = bb.inserted;
      for (let Vb = 0, Hb = 0, Sb = 0; Sb < bb.sections.length;) {
        let rb = bb.sections[Sb++],
          fb = bb.sections[Sb++];
        if (fb < 0) Vb += rb, Hb += rb;
        else {
          let mb = Vb,
            Ab = Hb,
            Fb = Tb.empty;
          for (; mb += rb, Ab += fb, fb && Yb && (Fb = Fb.append(Yb[Sb - 2 >> 1])), !(Qb || Sb == bb.sections.length || bb.sections[Sb + 1] < 0);) rb = bb.sections[Sb++], fb = bb.sections[Sb++];
          Lb(Vb, mb, Hb, Ab, Fb), Vb = mb, Hb = Ab
        }
      }
    }

    function Bb(bb, Lb, Qb) {
      let Yb = [],
        Vb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        Hb = new tb(bb),
        Sb = new tb(Lb),
        rb = 0;
      for (let fb = -1;;) {
        if (++rb > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (Hb.done && Sb.len || Sb.done && Hb.len) throw new Error("Mismatched change set lengths");
        if (-1 == Hb.ins && -1 == Sb.ins) {
          let bb = Math.min(Hb.len, Sb.len);
          Ib(Yb, bb, -1), Hb.forward(bb), Sb.forward(bb)
        } else if (Sb.ins >= 0 && (Hb.ins < 0 || fb == Hb.i || 0 == Hb.off && (Sb.len < Hb.len || Sb.len == Hb.len && !Qb))) {
          let bb = Sb.len;
          for (Ib(Yb, Sb.ins, -1); bb;) {
            if (++rb > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let Lb = Math.min(Hb.len, bb);
            Hb.ins >= 0 && fb < Hb.i && Hb.len <= Lb && (Ib(Yb, 0, Hb.ins), Vb && Eb(Vb, Yb, Hb.text), fb = Hb.i), Hb.forward(Lb), bb -= Lb
          }
          Sb.next()
        } else {
          if (!(Hb.ins >= 0)) {
            if (Hb.done && Sb.done) return Vb ? jb.createSet(Yb, Vb) : ob.create(Yb);
            throw new Error("Mismatched change set lengths")
          } {
            let bb = 0,
              Lb = Hb.len;
            for (; Lb;) {
              if (++rb > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == Sb.ins) {
                let Qb = Math.min(Lb, Sb.len);
                bb += Qb, Lb -= Qb, Sb.forward(Qb)
              } else {
                if (!(0 == Sb.ins && Sb.len < Lb)) break;
                Lb -= Sb.len, Sb.next()
              }
            }
            Ib(Yb, bb, fb < Hb.i ? Hb.ins : 0), Vb && fb < Hb.i && Eb(Vb, Yb, Hb.text), fb = Hb.i, Hb.forward(Hb.len - Lb)
          }
        }
      }
    }

    function hb(bb, Lb) {
      let Qb = [],
        Yb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        Vb = new tb(bb),
        Hb = new tb(Lb),
        Sb = 0;
      for (let rb = !1;;) {
        if (++Sb > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (Vb.done && Hb.done) return Yb ? jb.createSet(Qb, Yb) : ob.create(Qb);
        if (0 == Vb.ins) Ib(Qb, Vb.len, 0, rb), Vb.next();
        else if (0 != Hb.len || Hb.done) {
          if (Vb.done || Hb.done) throw new Error("Mismatched change set lengths");
          {
            let bb = Math.min(Vb.len2, Hb.len),
              Lb = Qb.length;
            if (-1 == Vb.ins) {
              let Lb = -1 == Hb.ins ? -1 : Hb.off ? 0 : Hb.ins;
              Ib(Qb, bb, Lb, rb), Yb && Lb && Eb(Yb, Qb, Hb.text)
            } else - 1 == Hb.ins ? (Ib(Qb, Vb.off ? 0 : Vb.len, bb, rb), Yb && Eb(Yb, Qb, Vb.textBit(bb))) : (Ib(Qb, Vb.off ? 0 : Vb.len, Hb.off ? 0 : Hb.ins, rb), Yb && !Hb.off && Eb(Yb, Qb, Hb.text));
            rb = (Vb.ins > bb || Hb.ins >= 0 && Hb.len > bb) && (rb || Qb.length > Lb), Vb.forward2(bb), Hb.forward(bb)
          }
        } else Ib(Qb, 0, Hb.ins, rb), Yb && Eb(Yb, Qb, Hb.text), Hb.next()
      }
    }
    class tb {
      constructor(bb) {
        this.set = bb, this.i = 0, this.next()
      }
      next() {
        let {
          sections: bb
        } = this.set;
        this.i < bb.length ? (this.len = bb[this.i++], this.ins = bb[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
      }
      get done() {
        return -2 == this.ins
      }
      get len2() {
        return this.ins < 0 ? this.len : this.ins
      }
      get text() {
        let {
          inserted: bb
        } = this.set, Lb = this.i - 2 >> 1;
        return Lb >= bb.length ? Tb.empty : bb[Lb]
      }
      textBit(bb) {
        let {
          inserted: Lb
        } = this.set, Qb = this.i - 2 >> 1;
        return Qb >= Lb.length && !bb ? Tb.empty : Lb[Qb].slice(this.off, null == bb ? void 0 : this.off + bb)
      }
      forward(bb) {
        bb == this.len ? this.next() : (this.len -= bb, this.off += bb)
      }
      forward2(bb) {
        -1 == this.ins ? this.forward(bb) : bb == this.ins ? this.next() : (this.ins -= bb, this.off += bb)
      }
    }
    class Cb {
      constructor(bb, Lb, Qb) {
        this.from = bb, this.to = Lb, this.flags = Qb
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
        let bb = 7 & this.flags;
        return 7 == bb ? null : bb
      }
      get goalColumn() {
        let bb = this.flags >> 6;
        return 16777215 == bb ? void 0 : bb
      }
      map(bb) {
        let Lb, Qb, Yb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? Lb = Qb = bb.mapPos(this.from, Yb) : (Lb = bb.mapPos(this.from, 1), Qb = bb.mapPos(this.to, -1)), Lb == this.from && Qb == this.to ? this : new Cb(Lb, Qb, this.flags)
      }
      extend(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bb,
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (bb <= this.anchor && Lb >= this.anchor) return qb.range(bb, Lb, void 0, void 0, Qb);
        let Yb = Math.abs(bb - this.anchor) > Math.abs(Lb - this.anchor) ? bb : Lb;
        return qb.range(this.anchor, Yb, void 0, void 0, Qb)
      }
      eq(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == bb.anchor && this.head == bb.head && this.goalColumn == bb.goalColumn && (!Lb || !this.empty || this.assoc == bb.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(bb) {
        if (!bb || "number" != typeof bb.anchor || "number" != typeof bb.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return qb.range(bb.anchor, bb.head)
      }
      static create(bb, Lb, Qb) {
        return new Cb(bb, Lb, Qb)
      }
    }
    class qb {
      constructor(bb, Lb) {
        this.mk = bb, this.mainIndex = Lb
      }
      map(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return bb.empty ? this : qb.create(this.mk.map((Qb => Qb.map(bb, Lb))), this.mainIndex)
      }
      eq(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.mk.length != bb.mk.length || this.mainIndex != bb.mainIndex) return !1;
        for (let Qb = 0; Qb < this.mk.length; Qb++)
          if (!this.mk[Qb].eq(bb.mk[Qb], Lb)) return !1;
        return !0
      }
      get main() {
        return this.mk[this.mainIndex]
      }
      asSingle() {
        return 1 == this.mk.length ? this : new qb([this.main], 0)
      }
      addRange(bb) {
        let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return qb.create([bb].concat(this.mk), Lb ? 0 : this.mainIndex + 1)
      }
      replaceRange(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          Qb = this.mk.slice();
        return Qb[Lb] = bb, qb.create(Qb, this.mainIndex)
      }
      toJSON() {
        return {
          mk: this.mk.map((bb => bb.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(bb) {
        if (!bb || !Array.isArray(bb.mk) || "number" != typeof bb.main || bb.main >= bb.mk.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new qb(bb.mk.map((bb => Cb.fromJSON(bb))), bb.main)
      }
      static single(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bb;
        return new qb([qb.range(bb, Lb)], 0)
      }
      static create(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == bb.length) throw new RangeError("A selection needs at least one range");
        for (let Qb = 0, Yb = 0; Yb < bb.length; Yb++) {
          let Vb = bb[Yb];
          if (Vb.empty ? Vb.from <= Qb : Vb.from < Qb) return qb.normalized(bb.slice(), Lb);
          Qb = Vb.to
        }
        return new qb(bb, Lb)
      }
      static cursor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Qb = arguments.length > 2 ? arguments[2] : void 0,
          Yb = arguments.length > 3 ? arguments[3] : void 0;
        return Cb.create(bb, bb, (0 == Lb ? 0 : Lb < 0 ? 8 : 16) | (null == Qb ? 7 : Math.min(6, Qb)) | (null !== Yb && void 0 !== Yb ? Yb : 16777215) << 6)
      }
      static range(bb, Lb, Qb, Yb, Vb) {
        let Hb = (null !== Qb && void 0 !== Qb ? Qb : 16777215) << 6 | (null == Yb ? 7 : Math.min(6, Yb));
        return Vb || bb == Lb || (Vb = Lb < bb ? 1 : -1), Lb < bb ? Cb.create(Lb, bb, 48 | Hb) : Cb.create(bb, Lb, (Vb ? Vb < 0 ? 8 : 16 : 0) | Hb)
      }
      static normalized(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Qb = bb[Lb];
        bb.sort(((bb, Lb) => bb.from - Lb.from)), Lb = bb.indexOf(Qb);
        for (let Yb = 1; Yb < bb.length; Yb++) {
          let Qb = bb[Yb],
            Vb = bb[Yb - 1];
          if (Qb.empty ? Qb.from <= Vb.to : Qb.from < Vb.to) {
            let Hb = Vb.from,
              Sb = Math.max(Qb.to, Vb.to);
            Yb <= Lb && Lb--, bb.splice(--Yb, 2, Qb.anchor > Qb.head ? qb.range(Sb, Hb) : qb.range(Hb, Sb))
          }
        }
        return new qb(bb, Lb)
      }
    }

    function ub(bb, Lb) {
      for (let Qb of bb.mk)
        if (Qb.to > Lb) throw new RangeError("Selection points outside of document")
    }
    let cb = 0;
    class yb {
      constructor(bb, Lb, Qb, Yb, Vb) {
        this.combine = bb, this.compareInput = Lb, this.compare = Qb, this.isStatic = Yb, this.id = cb++, this.default = bb([]), this.extensions = "function" == typeof Vb ? Vb(this) : Vb
      }
      get reader() {
        return this
      }
      static define() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new yb(bb.combine || (bb => bb), bb.compareInput || ((bb, Lb) => bb === Lb), bb.compare || (bb.combine ? (bb, Lb) => bb === Lb : Wb), !!bb.static, bb.enables)
      }
      of(bb) {
        return new Db([], this, 0, bb)
      }
      compute(bb, Lb) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new Db(bb, this, 1, Lb)
      }
      computeN(bb, Lb) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new Db(bb, this, 2, Lb)
      }
      from(bb, Lb) {
        return Lb || (Lb = bb => bb), this.compute([bb], (Qb => Lb(Qb.field(bb))))
      }
    }

    function Wb(bb, Lb) {
      return bb == Lb || bb.length == Lb.length && bb.every(((bb, Qb) => bb === Lb[Qb]))
    }
    class Db {
      constructor(bb, Lb, Qb, Yb) {
        this.dependencies = bb, this.facet = Lb, this.type = Qb, this.value = Yb, this.id = cb++
      }
      dynamicSlot(bb) {
        var Lb;
        let Qb = this.value,
          Yb = this.facet.compareInput,
          Vb = this.id,
          Hb = bb[Vb] >> 1,
          Sb = 2 == this.type,
          rb = !1,
          fb = !1,
          mb = [];
        for (let Ab of this.dependencies) "doc" == Ab ? rb = !0 : "selection" == Ab ? fb = !0 : 0 == (1 & (null !== (Lb = bb[Ab.id]) && void 0 !== Lb ? Lb : 1)) && mb.push(bb[Ab.id]);
        return {
          create: bb => (bb.values[Hb] = Qb(bb), 1),
          update(bb, Lb) {
            if (rb && Lb.docChanged || fb && (Lb.docChanged || Lb.selection) || Zb(bb, mb)) {
              let Lb = Qb(bb);
              if (Sb ? !Ub(Lb, bb.values[Hb], Yb) : !Yb(Lb, bb.values[Hb])) return bb.values[Hb] = Lb, 1
            }
            return 0
          },
          reconfigure: (bb, Lb) => {
            let rb, fb = Lb.config.address[Vb];
            if (null != fb) {
              let Vb = AL(Lb, fb);
              if (this.dependencies.every((Qb => Qb instanceof yb ? Lb.facet(Qb) === bb.facet(Qb) : !(Qb instanceof Rb) || Lb.field(Qb, !1) == bb.field(Qb, !1))) || (Sb ? Ub(rb = Qb(bb), Vb, Yb) : Yb(rb = Qb(bb), Vb))) return bb.values[Hb] = Vb, 0
            } else rb = Qb(bb);
            return bb.values[Hb] = rb, 1
          }
        }
      }
    }

    function Ub(bb, Lb, Qb) {
      if (bb.length != Lb.length) return !1;
      for (let Yb = 0; Yb < bb.length; Yb++)
        if (!Qb(bb[Yb], Lb[Yb])) return !1;
      return !0
    }

    function Zb(bb, Lb) {
      let Qb = !1;
      for (let Yb of Lb) 1 & mL(bb, Yb) && (Qb = !0);
      return Qb
    }

    function nb(bb, Lb, Qb) {
      let Yb = Qb.map((Lb => bb[Lb.id])),
        Vb = Qb.map((bb => bb.type)),
        Hb = Yb.filter((bb => !(1 & bb))),
        Sb = bb[Lb.id] >> 1;

      function rb(bb) {
        let Qb = [];
        for (let Lb = 0; Lb < Yb.length; Lb++) {
          let Hb = AL(bb, Yb[Lb]);
          if (2 == Vb[Lb])
            for (let bb of Hb) Qb.push(bb);
          else Qb.push(Hb)
        }
        return Lb.combine(Qb)
      }
      return {
        create(bb) {
          for (let Lb of Yb) mL(bb, Lb);
          return bb.values[Sb] = rb(bb), 1
        },
        update(bb, Qb) {
          if (!Zb(bb, Hb)) return 0;
          let Yb = rb(bb);
          return Lb.compare(Yb, bb.values[Sb]) ? 0 : (bb.values[Sb] = Yb, 1)
        },
        reconfigure(bb, Vb) {
          let Hb = Zb(bb, Yb),
            fb = Vb.config.facets[Lb.id],
            mb = Vb.facet(Lb);
          if (fb && !Hb && Wb(Qb, fb)) return bb.values[Sb] = mb, 0;
          let Ab = rb(bb);
          return Lb.compare(Ab, mb) ? (bb.values[Sb] = mb, 0) : (bb.values[Sb] = Ab, 1)
        }
      }
    }
    const vb = yb.define({
      static: !0
    });
    class Rb {
      constructor(bb, Lb, Qb, Yb, Vb) {
        this.id = bb, this.createF = Lb, this.updateF = Qb, this.compareF = Yb, this.spec = Vb, this.provides = void 0
      }
      static define(bb) {
        let Lb = new Rb(cb++, bb.create, bb.update, bb.compare || ((bb, Lb) => bb === Lb), bb);
        return bb.provide && (Lb.provides = bb.provide(Lb)), Lb
      }
      create(bb) {
        let Lb = bb.facet(vb).find((bb => bb.field == this));
        return ((null === Lb || void 0 === Lb ? void 0 : Lb.create) || this.createF)(bb)
      }
      slot(bb) {
        let Lb = bb[this.id] >> 1;
        return {
          create: bb => (bb.values[Lb] = this.create(bb), 1),
          update: (bb, Qb) => {
            let Yb = bb.values[Lb],
              Vb = this.updateF(Yb, Qb);
            return this.compareF(Yb, Vb) ? 0 : (bb.values[Lb] = Vb, 1)
          },
          reconfigure: (bb, Qb) => {
            let Yb, Vb = bb.facet(vb),
              Hb = Qb.facet(vb);
            return (Yb = Vb.find((bb => bb.field == this))) && Yb != Hb.find((bb => bb.field == this)) ? (bb.values[Lb] = Yb.create(bb), 1) : null != Qb.config.address[this.id] ? (bb.values[Lb] = Qb.field(this), 0) : (bb.values[Lb] = this.create(bb), 1)
          }
        }
      }
      init(bb) {
        return [this, vb.of({
          field: this,
          create: bb
        })]
      }
      get extension() {
        return this
      }
    }
    const db = 4,
      bL = 3,
      LL = 2,
      QL = 1;

    function YL(bb) {
      return Lb => new HL(Lb, bb)
    }
    const VL = {
      highest: YL(0),
      high: YL(QL),
      default: YL(LL),
      low: YL(bL),
      lowest: YL(db)
    };
    class HL {
      constructor(bb, Lb) {
        this.inner = bb, this.prec = Lb
      }
    }
    class SL {
      of(bb) {
        return new rL(this, bb)
      }
      reconfigure(bb) {
        return SL.reconfigure.of({
          compartment: this,
          extension: bb
        })
      }
      get(bb) {
        return bb.config.compartments.get(this)
      }
    }
    class rL {
      constructor(bb, Lb) {
        this.compartment = bb, this.inner = Lb
      }
    }
    class fL {
      constructor(bb, Lb, Qb, Yb, Vb, Hb) {
        for (this.base = bb, this.compartments = Lb, this.dynamicSlots = Qb, this.address = Yb, this.staticValues = Vb, this.facets = Hb, this.statusTemplate = []; this.statusTemplate.length < Qb.length;) this.statusTemplate.push(0)
      }
      staticFacet(bb) {
        let Lb = this.address[bb.id];
        return null == Lb ? bb.default : this.staticValues[Lb >> 1]
      }
      static resolve(bb, Lb, Qb) {
        let Yb = [],
          Vb = Object.create(null),
          Hb = new Map;
        for (let Fb of function(bb, Lb, Qb) {
            let Yb = [
                [],
                [],
                [],
                [],
                []
              ],
              Vb = new Map;

            function Hb(bb, Sb) {
              let rb = Vb.get(bb);
              if (null != rb) {
                if (rb <= Sb) return;
                let Lb = Yb[rb].indexOf(bb);
                Lb > -1 && Yb[rb].splice(Lb, 1), bb instanceof rL && Qb.delete(bb.compartment)
              }
              if (Vb.set(bb, Sb), Array.isArray(bb))
                for (let Lb of bb) Hb(Lb, Sb);
              else if (bb instanceof rL) {
                if (Qb.has(bb.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let Yb = Lb.get(bb.compartment) || bb.inner;
                Qb.set(bb.compartment, Yb), Hb(Yb, Sb)
              } else if (bb instanceof HL) Hb(bb.inner, bb.prec);
              else if (bb instanceof Rb) Yb[Sb].push(bb), bb.provides && Hb(bb.provides, Sb);
              else if (bb instanceof Db) Yb[Sb].push(bb), bb.facet.extensions && Hb(bb.facet.extensions, LL);
              else {
                let Lb = bb.extension;
                if (!Lb) throw new Error(`Unrecognized extension value in extension set (${bb}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                Hb(Lb, Sb)
              }
            }
            return Hb(bb, LL), Yb.reduce(((bb, Lb) => bb.concat(Lb)))
          }(bb, Lb, Hb)) Fb instanceof Rb ? Yb.push(Fb) : (Vb[Fb.facet.id] || (Vb[Fb.facet.id] = [])).push(Fb);
        let Sb = Object.create(null),
          rb = [],
          fb = [];
        for (let Fb of Yb) Sb[Fb.id] = fb.length << 1, fb.push((bb => Fb.slot(bb)));
        let mb = null === Qb || void 0 === Qb ? void 0 : Qb.config.facets;
        for (let Fb in Vb) {
          let bb = Vb[Fb],
            Lb = bb[0].facet,
            Yb = mb && mb[Fb] || [];
          if (bb.every((bb => 0 == bb.type)))
            if (Sb[Lb.id] = rb.length << 1 | 1, Wb(Yb, bb)) rb.push(Qb.facet(Lb));
            else {
              let Yb = Lb.combine(bb.map((bb => bb.value)));
              rb.push(Qb && Lb.compare(Yb, Qb.facet(Lb)) ? Qb.facet(Lb) : Yb)
            }
          else {
            for (let Lb of bb) 0 == Lb.type ? (Sb[Lb.id] = rb.length << 1 | 1, rb.push(Lb.value)) : (Sb[Lb.id] = fb.length << 1, fb.push((bb => Lb.dynamicSlot(bb))));
            Sb[Lb.id] = fb.length << 1, fb.push((Qb => nb(Qb, Lb, bb)))
          }
        }
        let Ab = fb.map((bb => bb(Sb)));
        return new fL(bb, Hb, Ab, Sb, rb, Vb)
      }
    }

    function mL(bb, Lb) {
      if (1 & Lb) return 2;
      let Qb = Lb >> 1,
        Yb = bb.status[Qb];
      if (4 == Yb) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & Yb) return Yb;
      bb.status[Qb] = 4;
      let Vb = bb.computeSlot(bb, bb.config.dynamicSlots[Qb]);
      return bb.status[Qb] = 2 | Vb
    }

    function AL(bb, Lb) {
      return 1 & Lb ? bb.config.staticValues[Lb >> 1] : bb.values[Lb >> 1]
    }
    const FL = yb.define(),
      wL = yb.define({
        combine: bb => bb.some((bb => bb)),
        static: !0
      }),
      XL = yb.define({
        combine: bb => bb.length ? bb[0] : void 0,
        static: !0
      }),
      GL = yb.define(),
      TL = yb.define(),
      kL = yb.define(),
      iL = yb.define({
        combine: bb => !!bb.length && bb[0]
      });
    class aL {
      constructor(bb, Lb) {
        this.type = bb, this.value = Lb
      }
      static define() {
        return new lL
      }
    }
    class lL {
      of(bb) {
        return new aL(this, bb)
      }
    }
    class NL {
      constructor(bb) {
        this.map = bb
      }
      of(bb) {
        return new sL(this, bb)
      }
    }
    class sL {
      constructor(bb, Lb) {
        this.type = bb, this.value = Lb
      }
      map(bb) {
        let Lb = this.type.map(this.value, bb);
        return void 0 === Lb ? void 0 : Lb == this.value ? this : new sL(this.type, Lb)
      }
      is(bb) {
        return this.type == bb
      }
      static define() {
        return new NL((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (bb => bb))
      }
      static mapEffects(bb, Lb) {
        if (!bb.length) return bb;
        let Qb = [];
        for (let Yb of bb) {
          let bb = Yb.map(Lb);
          bb && Qb.push(bb)
        }
        return Qb
      }
    }
    sL.reconfigure = sL.define(), sL.appendConfig = sL.define();
    class xL {
      constructor(bb, Lb, Qb, Yb, Vb, Hb) {
        this.startState = bb, this.changes = Lb, this.selection = Qb, this.effects = Yb, this.annotations = Vb, this.scrollIntoView = Hb, this._doc = null, this._state = null, Qb && ub(Qb, Lb.newLength), Vb.some((bb => bb.type == xL.time)) || (this.annotations = Vb.concat(xL.time.of(Date.now())))
      }
      static create(bb, Lb, Qb, Yb, Vb, Hb) {
        return new xL(bb, Lb, Qb, Yb, Vb, Hb)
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
      annotation(bb) {
        for (let Lb of this.annotations)
          if (Lb.type == bb) return Lb.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(bb) {
        let Lb = this.annotation(xL.userEvent);
        return !(!Lb || !(Lb == bb || Lb.length > bb.length && Lb.slice(0, bb.length) == bb && "." == Lb[bb.length]))
      }
    }

    function zL(bb, Lb) {
      let Qb = [];
      for (let Yb = 0, Vb = 0;;) {
        let Hb, Sb;
        if (Yb < bb.length && (Vb == Lb.length || Lb[Vb] >= bb[Yb])) Hb = bb[Yb++], Sb = bb[Yb++];
        else {
          if (!(Vb < Lb.length)) return Qb;
          Hb = Lb[Vb++], Sb = Lb[Vb++]
        }!Qb.length || Qb[Qb.length - 1] < Hb ? Qb.push(Hb, Sb) : Qb[Qb.length - 1] < Sb && (Qb[Qb.length - 1] = Sb)
      }
    }

    function PL(bb, Lb, Qb) {
      var Yb;
      let Vb, Hb, Sb;
      return Qb ? (Vb = Lb.changes, Hb = jb.empty(Lb.changes.length), Sb = bb.changes.compose(Lb.changes)) : (Vb = Lb.changes.map(bb.changes), Hb = bb.changes.mapDesc(Lb.changes, !0), Sb = bb.changes.compose(Vb)), {
        changes: Sb,
        selection: Lb.selection ? Lb.selection.map(Hb) : null === (Yb = bb.selection) || void 0 === Yb ? void 0 : Yb.map(Vb),
        effects: sL.mapEffects(bb.effects, Vb).concat(sL.mapEffects(Lb.effects, Hb)),
        annotations: bb.annotations.length ? bb.annotations.concat(Lb.annotations) : Lb.annotations,
        scrollIntoView: bb.scrollIntoView || Lb.scrollIntoView
      }
    }

    function gL(bb, Lb, Qb) {
      let Yb = Lb.selection,
        Vb = KL(Lb.annotations);
      return Lb.userEvent && (Vb = Vb.concat(xL.userEvent.of(Lb.userEvent))), {
        changes: Lb.changes instanceof jb ? Lb.changes : jb.of(Lb.changes || [], Qb, bb.facet(XL)),
        selection: Yb && (Yb instanceof qb ? Yb : qb.single(Yb.anchor, Yb.head)),
        effects: KL(Lb.effects),
        annotations: Vb,
        scrollIntoView: !!Lb.scrollIntoView
      }
    }

    function JL(bb, Lb, Qb) {
      let Yb = gL(bb, Lb.length ? Lb[0] : {}, bb.doc.length);
      Lb.length && !1 === Lb[0].filter && (Qb = !1);
      for (let Hb = 1; Hb < Lb.length; Hb++) {
        !1 === Lb[Hb].filter && (Qb = !1);
        let Vb = !!Lb[Hb].sequential;
        Yb = PL(Yb, gL(bb, Lb[Hb], Vb ? Yb.changes.newLength : bb.doc.length), Vb)
      }
      let Vb = xL.create(bb, Yb.changes, Yb.selection, Yb.effects, Yb.annotations, Yb.scrollIntoView);
      return function(bb) {
        let Lb = bb.startState,
          Qb = Lb.facet(kL),
          Yb = bb;
        for (let Vb = Qb.length - 1; Vb >= 0; Vb--) {
          let Hb = Qb[Vb](bb);
          Hb && Object.keys(Hb).length && (Yb = PL(Yb, gL(Lb, Hb, bb.changes.newLength), !0))
        }
        return Yb == bb ? bb : xL.create(Lb, bb.changes, bb.selection, Yb.effects, Yb.annotations, Yb.scrollIntoView)
      }(Qb ? function(bb) {
        let Lb = bb.startState,
          Qb = !0;
        for (let Vb of Lb.facet(GL)) {
          let Lb = Vb(bb);
          if (!1 === Lb) {
            Qb = !1;
            break
          }
          Array.isArray(Lb) && (Qb = !0 === Qb ? Lb : zL(Qb, Lb))
        }
        if (!0 !== Qb) {
          let Yb, Vb;
          if (!1 === Qb) Vb = bb.changes.invertedDesc, Yb = jb.empty(Lb.doc.length);
          else {
            let Lb = bb.changes.filter(Qb);
            Yb = Lb.changes, Vb = Lb.filtered.mapDesc(Lb.changes).invertedDesc
          }
          bb = xL.create(Lb, Yb, bb.selection && bb.selection.map(Vb), sL.mapEffects(bb.effects, Vb), bb.annotations, bb.scrollIntoView)
        }
        let Yb = Lb.facet(TL);
        for (let Vb = Yb.length - 1; Vb >= 0; Vb--) {
          let Qb = Yb[Vb](bb);
          bb = Qb instanceof xL ? Qb : Array.isArray(Qb) && 1 == Qb.length && Qb[0] instanceof xL ? Qb[0] : JL(Lb, KL(Qb), !1)
        }
        return bb
      }(Vb) : Vb)
    }
    xL.time = aL.define(), xL.userEvent = aL.define(), xL.addToHistory = aL.define(), xL.remote = aL.define();
    const eL = [];

    function KL(bb) {
      return null == bb ? eL : Array.isArray(bb) ? bb : [bb]
    }
    var pL = function(bb) {
      return bb[bb.Word = 0] = "Word", bb[bb.Space = 1] = "Space", bb[bb.Other = 2] = "Other", bb
    }(pL || (pL = {}));
    const ML = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let oL;
    try {
      oL = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (QQ) {}

    function jL(bb) {
      return Lb => {
        if (!/\S/.test(Lb)) return pL.Space;
        if (function(bb) {
            if (oL) return oL.test(bb);
            for (let Lb = 0; Lb < bb.length; Lb++) {
              let Qb = bb[Lb];
              if (/\w/.test(Qb) || Qb > "\x80" && (Qb.toUpperCase() != Qb.toLowerCase() || ML.test(Qb))) return !0
            }
            return !1
          }(Lb)) return pL.Word;
        for (let Qb = 0; Qb < bb.length; Qb++)
          if (Lb.indexOf(bb[Qb]) > -1) return pL.Word;
        return pL.Other
      }
    }
    class IL {
      constructor(bb, Lb, Qb, Yb, Vb, Hb) {
        this.config = bb, this.doc = Lb, this.selection = Qb, this.values = Yb, this.status = bb.statusTemplate.slice(), this.computeSlot = Vb, Hb && (Hb._state = this);
        for (let Sb = 0; Sb < this.config.dynamicSlots.length; Sb++) mL(this, Sb << 1);
        this.computeSlot = null
      }
      field(bb) {
        let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Qb = this.config.address[bb.id];
        if (null != Qb) return mL(this, Qb), AL(this, Qb);
        if (Lb) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
        return JL(this, Lb, !0)
      }
      applyTransaction(bb) {
        let Lb, Qb = this.config,
          {
            base: Yb,
            compartments: Vb
          } = Qb;
        for (let Sb of bb.effects) Sb.is(SL.reconfigure) ? (Qb && (Vb = new Map, Qb.compartments.forEach(((bb, Lb) => Vb.set(Lb, bb))), Qb = null), Vb.set(Sb.value.compartment, Sb.value.extension)) : Sb.is(sL.reconfigure) ? (Qb = null, Yb = Sb.value) : Sb.is(sL.appendConfig) && (Qb = null, Yb = KL(Yb).concat(Sb.value));
        if (Qb) Lb = bb.startState.values.slice();
        else {
          Qb = fL.resolve(Yb, Vb, this), Lb = new IL(Qb, this.doc, this.selection, Qb.dynamicSlots.map((() => null)), ((bb, Lb) => Lb.reconfigure(bb, this)), null).values
        }
        let Hb = bb.startState.facet(wL) ? bb.newSelection : bb.newSelection.asSingle();
        new IL(Qb, bb.newDoc, Hb, Lb, ((Lb, Qb) => Qb.update(Lb, bb)), bb)
      }
      replaceSelection(bb) {
        return "string" == typeof bb && (bb = this.toText(bb)), this.changeByRange((Lb => ({
          changes: {
            from: Lb.from,
            to: Lb.to,
            insert: bb
          },
          range: qb.cursor(Lb.from + bb.length)
        })))
      }
      changeByRange(bb) {
        let Lb = this.selection,
          Qb = bb(Lb.mk[0]),
          Yb = this.changes(Qb.changes),
          Vb = [Qb.range],
          Hb = KL(Qb.effects);
        for (let Sb = 1; Sb < Lb.mk.length; Sb++) {
          let Qb = bb(Lb.mk[Sb]),
            rb = this.changes(Qb.changes),
            fb = rb.map(Yb);
          for (let bb = 0; bb < Sb; bb++) Vb[bb] = Vb[bb].map(fb);
          let mb = Yb.mapDesc(rb, !0);
          Vb.push(Qb.range.map(mb)), Yb = Yb.compose(fb), Hb = sL.mapEffects(Hb, fb).concat(sL.mapEffects(KL(Qb.effects), mb))
        }
        return {
          changes: Yb,
          selection: qb.create(Vb, Lb.mainIndex),
          effects: Hb
        }
      }
      changes() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return bb instanceof jb ? bb : jb.of(bb, this.doc.length, this.facet(IL.lineSeparator))
      }
      toText(bb) {
        return Tb.of(bb.split(this.facet(IL.lineSeparator) || pb))
      }
      sliceDoc() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(bb, Lb, this.lineBreak)
      }
      facet(bb) {
        let Lb = this.config.address[bb.id];
        return null == Lb ? bb.default : (mL(this, Lb), AL(this, Lb))
      }
      toJSON(bb) {
        let Lb = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (bb)
          for (let Qb in bb) {
            let Yb = bb[Qb];
            Yb instanceof Rb && null != this.config.address[Yb.id] && (Lb[Qb] = Yb.spec.toJSON(this.field(bb[Qb]), this))
          }
        return Lb
      }
      static fromJSON(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Qb = arguments.length > 2 ? arguments[2] : void 0;
        if (!bb || "string" != typeof bb.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let Yb = [];
        if (Qb)
          for (let Vb in Qb)
            if (Object.prototype.hasOwnProperty.call(bb, Vb)) {
              let Lb = Qb[Vb],
                Hb = bb[Vb];
              Yb.push(Lb.init((bb => Lb.spec.fromJSON(Hb, bb))))
            } return IL.create({
          doc: bb.doc,
          selection: qb.fromJSON(bb.selection),
          extensions: Lb.extensions ? Yb.concat([Lb.extensions]) : Yb
        })
      }
      static create() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          Lb = fL.resolve(bb.extensions || [], new Map),
          Qb = bb.doc instanceof Tb ? bb.doc : Tb.of((bb.doc || "").split(Lb.staticFacet(IL.lineSeparator) || pb)),
          Yb = bb.selection ? bb.selection instanceof qb ? bb.selection : qb.single(bb.selection.anchor, bb.selection.head) : qb.single(0);
        return ub(Yb, Qb.length), Lb.staticFacet(wL) || (Yb = Yb.asSingle()), new IL(Lb, Qb, Yb, Lb.dynamicSlots.map((() => null)), ((bb, Lb) => Lb.create(bb)), null)
      }
      get tabSize() {
        return this.facet(IL.tabSize)
      }
      get lineBreak() {
        return this.facet(IL.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(iL)
      }
      phrase(bb) {
        for (var Lb = arguments.length, Qb = new Array(Lb > 1 ? Lb - 1 : 0), Yb = 1; Yb < Lb; Yb++) Qb[Yb - 1] = arguments[Yb];
        for (let Vb of this.facet(IL.phrases))
          if (Object.prototype.hasOwnProperty.call(Vb, bb)) {
            bb = Vb[bb];
            break
          } return Qb.length && (bb = bb.replace(/\$(\$|\d*)/g, ((bb, Lb) => {
          if ("$" == Lb) return "$";
          let Yb = +(Lb || 1);
          return !Yb || Yb > Qb.length ? bb : Qb[Yb - 1]
        }))), bb
      }
      languageDataAt(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          Yb = [];
        for (let Vb of this.facet(FL))
          for (let Hb of Vb(this, Lb, Qb)) Object.prototype.hasOwnProperty.call(Hb, bb) && Yb.push(Hb[bb]);
        return Yb
      }
      charCategorizer(bb) {
        let Lb = this.languageDataAt("wordChars", bb);
        return jL(Lb.length ? Lb[0] : "")
      }
      wordAt(bb) {
        let {
          text: Lb,
          from: Qb,
          length: Yb
        } = this.doc.lineAt(bb), Vb = this.charCategorizer(bb), Hb = bb - Qb, Sb = bb - Qb;
        for (; Hb > 0;) {
          let bb = gb(Lb, Hb, !1);
          if (Vb(Lb.slice(bb, Hb)) != pL.Word) break;
          Hb = bb
        }
        for (; Sb < Yb;) {
          let bb = gb(Lb, Sb);
          if (Vb(Lb.slice(Sb, bb)) != pL.Word) break;
          Sb = bb
        }
        return Hb == Sb ? null : qb.range(Hb + Qb, Sb + Qb)
      }
    }

    function EL(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        Yb = {};
      for (let Vb of bb)
        for (let bb of Object.keys(Vb)) {
          let Lb = Vb[bb],
            Hb = Yb[bb];
          if (void 0 === Hb) Yb[bb] = Lb;
          else if (Hb === Lb || void 0 === Lb);
          else {
            if (!Object.hasOwnProperty.call(Qb, bb)) throw new Error("Config merge conflict for field " + bb);
            Yb[bb] = Qb[bb](Hb, Lb)
          }
        }
      for (let Vb in Lb) void 0 === Yb[Vb] && (Yb[Vb] = Lb[Vb]);
      return Yb
    }
    IL.allowMultipleSelections = wL, IL.tabSize = yb.define({
      combine: bb => bb.length ? bb[0] : 4
    }), IL.lineSeparator = XL, IL.readOnly = iL, IL.phrases = yb.define({
      compare(bb, Lb) {
        let Qb = Object.keys(bb),
          Yb = Object.keys(Lb);
        return Qb.length == Yb.length && Qb.every((Qb => bb[Qb] == Lb[Qb]))
      }
    }), IL.languageData = FL, IL.changeFilter = GL, IL.transactionFilter = TL, IL.transactionExtender = kL, SL.reconfigure = sL.define();
    class OL {
      eq(bb) {
        return this == bb
      }
      range(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bb;
        return hL.create(bb, Lb, this)
      }
    }

    function BL(bb, Lb) {
      return bb == Lb || bb.constructor == Lb.constructor && bb.eq(Lb)
    }
    OL.prototype.startSide = OL.prototype.endSide = 0, OL.prototype.point = !1, OL.prototype.mapMode = Mb.TrackDel;
    class hL {
      constructor(bb, Lb, Qb) {
        this.from = bb, this.to = Lb, this.value = Qb
      }
      static create(bb, Lb, Qb) {
        return new hL(bb, Lb, Qb)
      }
    }

    function tL(bb, Lb) {
      return bb.from - Lb.from || bb.value.startSide - Lb.value.startSide
    }
    class CL {
      constructor(bb, Lb, Qb, Yb) {
        this.from = bb, this.to = Lb, this.value = Qb, this.sAb = Yb
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Vb = Qb ? this.to : this.from;
        for (let Hb = Yb, Sb = Vb.length;;) {
          if (Hb == Sb) return Hb;
          let Yb = Hb + Sb >> 1,
            rb = Vb[Yb] - bb || (Qb ? this.value[Yb].endSide : this.value[Yb].startSide) - Lb;
          if (Yb == Hb) return rb >= 0 ? Hb : Sb;
          rb >= 0 ? Sb = Yb : Hb = Yb + 1
        }
      }
      between(bb, Lb, Qb, Yb) {
        for (let Vb = this.findIndex(Lb, -1e9, !0), Hb = this.findIndex(Qb, 1e9, !1, Vb); Vb < Hb; Vb++)
          if (!1 === Yb(this.from[Vb] + bb, this.to[Vb] + bb, this.value[Vb])) return !1
      }
      map(bb, Lb) {
        let Qb = [],
          Yb = [],
          Vb = [],
          Hb = -1,
          Sb = -1;
        for (let rb = 0; rb < this.value.length; rb++) {
          let fb, mb, Ab = this.value[rb],
            Fb = this.from[rb] + bb,
            wb = this.to[rb] + bb;
          if (Fb == wb) {
            let bb = Lb.mapPos(Fb, Ab.startSide, Ab.mapMode);
            if (null == bb) continue;
            if (fb = mb = bb, Ab.startSide != Ab.endSide && (mb = Lb.mapPos(Fb, Ab.endSide), mb < fb)) continue
          } else if (fb = Lb.mapPos(Fb, Ab.startSide), mb = Lb.mapPos(wb, Ab.endSide), fb > mb || fb == mb && Ab.startSide > 0 && Ab.endSide <= 0) continue;
          (mb - fb || Ab.endSide - Ab.startSide) < 0 || (Hb < 0 && (Hb = fb), Ab.point && (Sb = Math.max(Sb, mb - fb)), Qb.push(Ab), Yb.push(fb - Hb), Vb.push(mb - Hb))
        }
        return {
          mapped: Qb.length ? new CL(Yb, Vb, Qb, Sb) : null,
          pos: Hb
        }
      }
    }
    class qL {
      constructor(bb, Lb, Qb, Yb) {
        this.chunkPos = bb, this.chunk = Lb, this.nextLayer = Qb, this.sAb = Yb
      }
      static create(bb, Lb, Qb, Yb) {
        return new qL(bb, Lb, Qb, Yb)
      }
      get length() {
        let bb = this.chunk.length - 1;
        return bb < 0 ? 0 : Math.max(this.chunkEnd(bb), this.nextLayer.length)
      }
      get size() {
        if (this.sF) return 0;
        let bb = this.nextLayer.size;
        for (let Lb of this.chunk) bb += Lb.value.length;
        return bb
      }
      chunkEnd(bb) {
        return this.chunkPos[bb] + this.chunk[bb].length
      }
      update(bb) {
        let {
          add: Lb = [],
          sort: Qb = !1,
          filterFrom: Yb = 0,
          filterTo: Vb = this.length
        } = bb, Hb = bb.filter;
        if (0 == Lb.length && !Hb) return this;
        if (Qb && (Lb = Lb.slice().sort(tL)), this.sF) return Lb.length ? qL.of(Lb) : this;
        let Sb = new yL(this, null, -1).goto(0),
          rb = 0,
          fb = [],
          mb = new uL;
        for (; Sb.value || rb < Lb.length;)
          if (rb < Lb.length && (Sb.from - Lb[rb].from || Sb.startSide - Lb[rb].value.startSide) >= 0) {
            let bb = Lb[rb++];
            mb.addInner(bb.from, bb.to, bb.value) || fb.push(bb)
          } else 1 == Sb.rangeIndex && Sb.chunkIndex < this.chunk.length && (rb == Lb.length || this.chunkEnd(Sb.chunkIndex) < Lb[rb].from) && (!Hb || Yb > this.chunkEnd(Sb.chunkIndex) || Vb < this.chunkPos[Sb.chunkIndex]) && mb.addChunk(this.chunkPos[Sb.chunkIndex], this.chunk[Sb.chunkIndex]) ? Sb.nextChunk() : ((!Hb || Yb > Sb.to || Vb < Sb.from || Hb(Sb.from, Sb.to, Sb.value)) && (mb.addInner(Sb.from, Sb.to, Sb.value) || fb.push(hL.create(Sb.from, Sb.to, Sb.value))), Sb.next());
        return mb.finishInner(this.nextLayer.sF && !fb.length ? qL.empty : this.nextLayer.update({
          add: fb,
          filter: Hb,
          filterFrom: Yb,
          filterTo: Vb
        }))
      }
      map(bb) {
        if (bb.empty || this.sF) return this;
        let Lb = [],
          Qb = [],
          Yb = -1;
        for (let Hb = 0; Hb < this.chunk.length; Hb++) {
          let Vb = this.chunkPos[Hb],
            Sb = this.chunk[Hb],
            rb = bb.touchesRange(Vb, Vb + Sb.length);
          if (!1 === rb) Yb = Math.max(Yb, Sb.sAb), Lb.push(Sb), Qb.push(bb.mapPos(Vb));
          else if (!0 === rb) {
            let {
              mapped: Hb,
              pos: rb
            } = Sb.map(Vb, bb);
            Hb && (Yb = Math.max(Yb, Hb.sAb), Lb.push(Hb), Qb.push(rb))
          }
        }
        let Vb = this.nextLayer.map(bb);
        return 0 == Lb.length ? Vb : new qL(Qb, Lb, Vb || qL.empty, Yb)
      }
      between(bb, Lb, Qb) {
        if (!this.sF) {
          for (let Yb = 0; Yb < this.chunk.length; Yb++) {
            let Vb = this.chunkPos[Yb],
              Hb = this.chunk[Yb];
            if (Lb >= Vb && bb <= Vb + Hb.length && !1 === Hb.between(Vb, bb - Vb, Lb - Vb, Qb)) return
          }
          this.nextLayer.between(bb, Lb, Qb)
        }
      }
      iter() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return WL.from([this]).goto(bb)
      }
      get sF() {
        return this.nextLayer == this
      }
      static iter(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return WL.from(bb).goto(Lb)
      }
      static compare(bb, Lb, Qb, Yb) {
        let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          Hb = bb.filter((bb => bb.sAb > 0 || !bb.sF && bb.sAb >= Vb)),
          Sb = Lb.filter((bb => bb.sAb > 0 || !bb.sF && bb.sAb >= Vb)),
          rb = cL(Hb, Sb, Qb),
          fb = new UL(Hb, rb, Vb),
          mb = new UL(Sb, rb, Vb);
        Qb.iterGaps(((bb, Lb, Qb) => ZL(fb, bb, mb, Lb, Qb, Yb))), Qb.empty && 0 == Qb.length && ZL(fb, 0, mb, 0, 0, Yb)
      }
      static eq(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Yb = arguments.length > 3 ? arguments[3] : void 0;
        null == Yb && (Yb = 999999999);
        let Vb = bb.filter((bb => !bb.sF && Lb.indexOf(bb) < 0)),
          Hb = Lb.filter((Lb => !Lb.sF && bb.indexOf(Lb) < 0));
        if (Vb.length != Hb.length) return !1;
        if (!Vb.length) return !0;
        let Sb = cL(Vb, Hb),
          rb = new UL(Vb, Sb, 0).goto(Qb),
          fb = new UL(Hb, Sb, 0).goto(Qb);
        for (;;) {
          if (rb.to != fb.to || !nL(rb.active, fb.active) || rb.point && (!fb.point || !BL(rb.point, fb.point))) return !1;
          if (rb.to > Yb) return !0;
          rb.next(), fb.next()
        }
      }
      static spans(bb, Lb, Qb, Yb) {
        let Vb = new UL(bb, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(Lb),
          Hb = Lb,
          Sb = Vb.openStart;
        for (;;) {
          let bb = Math.min(Vb.to, Qb);
          if (Vb.point) {
            let Qb = Vb.activeForPoint(Vb.to),
              rb = Vb.pointFrom < Lb ? Qb.length + 1 : Vb.point.startSide < 0 ? Qb.length : Math.min(Qb.length, Sb);
            Yb.point(Hb, bb, Vb.point, Qb, rb, Vb.pointRank), Sb = Math.min(Vb.openEnd(bb), Qb.length)
          } else bb > Hb && (Yb.span(Hb, bb, Vb.active, Sb), Sb = Vb.openEnd(bb));
          if (Vb.to > Qb) return Sb + (Vb.point && Vb.to > Qb ? 1 : 0);
          Hb = Vb.to, Vb.next()
        }
      }
      static of (bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Qb = new uL;
        for (let Yb of bb instanceof hL ? [bb] : Lb ? function(bb) {
            if (bb.length > 1)
              for (let Lb = bb[0], Qb = 1; Qb < bb.length; Qb++) {
                let Yb = bb[Qb];
                if (tL(Lb, Yb) > 0) return bb.slice().sort(tL);
                Lb = Yb
              }
            return bb
          }(bb) : bb) Qb.add(Yb.from, Yb.to, Yb.value);
        return Qb.finish()
      }
      static join(bb) {
        if (!bb.length) return qL.empty;
        let Lb = bb[bb.length - 1];
        for (let Qb = bb.length - 2; Qb >= 0; Qb--)
          for (let Yb = bb[Qb]; Yb != qL.empty; Yb = Yb.nextLayer) Lb = new qL(Yb.chunkPos, Yb.chunk, Lb, Math.max(Yb.sAb, Lb.sAb));
        return Lb
      }
    }
    qL.empty = new qL([], [], null, -1), qL.empty.nextLayer = qL.empty;
    class uL {
      finishChunk(bb) {
        this.chunks.push(new CL(this.from, this.to, this.value, this.sAb)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.sAb), this.sAb = -1, bb && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.sAb = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(bb, Lb, Qb) {
        this.addInner(bb, Lb, Qb) || (this.nextLayer || (this.nextLayer = new uL)).add(bb, Lb, Qb)
      }
      addInner(bb, Lb, Qb) {
        let Yb = bb - this.lastTo || Qb.startSide - this.last.endSide;
        if (Yb <= 0 && (bb - this.lastFrom || Qb.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(Yb < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = bb), this.from.push(bb - this.chunkStart), this.to.push(Lb - this.chunkStart), this.last = Qb, this.lastFrom = bb, this.lastTo = Lb, this.value.push(Qb), Qb.point && (this.sAb = Math.max(this.sAb, Lb - bb)), !0)
      }
      addChunk(bb, Lb) {
        if ((bb - this.lastTo || Lb.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, Lb.sAb), this.chunks.push(Lb), this.chunkPos.push(bb);
        let Qb = Lb.value.length - 1;
        return this.last = Lb.value[Qb], this.lastFrom = Lb.from[Qb] + bb, this.lastTo = Lb.to[Qb] + bb, !0
      }
      finish() {
        return this.finishInner(qL.empty)
      }
      finishInner(bb) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return bb;
        let Lb = qL.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(bb) : bb, this.setMaxPoint);
        return this.from = null, Lb
      }
    }

    function cL(bb, Lb, Qb) {
      let Yb = new Map;
      for (let Hb of bb)
        for (let bb = 0; bb < Hb.chunk.length; bb++) Hb.chunk[bb].sAb <= 0 && Yb.set(Hb.chunk[bb], Hb.chunkPos[bb]);
      let Vb = new Set;
      for (let Hb of Lb)
        for (let bb = 0; bb < Hb.chunk.length; bb++) {
          let Lb = Yb.get(Hb.chunk[bb]);
          null == Lb || (Qb ? Qb.mapPos(Lb) : Lb) != Hb.chunkPos[bb] || (null === Qb || void 0 === Qb ? void 0 : Qb.touchesRange(Lb, Lb + Hb.chunk[bb].length)) || Vb.add(Hb.chunk[bb])
        }
      return Vb
    }
    class yL {
      constructor(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = bb, this.skip = Lb, this.xAb = Qb, this.rank = Yb
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(bb, Lb, !1), this
      }
      gotoInner(bb, Lb, Qb) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let Lb = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(Lb) || this.layer.chunkEnd(this.chunkIndex) < bb || Lb.sAb < this.xAb)) break;
          this.chunkIndex++, Qb = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let Yb = this.layer.chunk[this.chunkIndex].findIndex(bb - this.layer.chunkPos[this.chunkIndex], Lb, !0);
          (!Qb || this.rangeIndex < Yb) && this.setRangeIndex(Yb)
        }
        this.next()
      }
      forward(bb, Lb) {
        (this.to - bb || this.endSide - Lb) < 0 && this.gotoInner(bb, Lb, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let bb = this.layer.chunkPos[this.chunkIndex],
              Lb = this.layer.chunk[this.chunkIndex],
              Qb = bb + Lb.from[this.rangeIndex];
            if (this.from = Qb, this.to = bb + Lb.to[this.rangeIndex], this.value = Lb.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.xAb < 0 || this.value.point && this.to - this.from >= this.xAb) break
          }
        }
      }
      setRangeIndex(bb) {
        if (bb == this.layer.chunk[this.chunkIndex].value.length) {
          if (this.chunkIndex++, this.skip)
            for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
          this.rangeIndex = 0
        } else this.rangeIndex = bb
      }
      nextChunk() {
        this.chunkIndex++, this.rangeIndex = 0, this.next()
      }
      compare(bb) {
        return this.from - bb.from || this.startSide - bb.startSide || this.rank - bb.rank || this.to - bb.to || this.endSide - bb.endSide
      }
    }
    class WL {
      constructor(bb) {
        this.heap = bb
      }
      static from(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          Yb = [];
        for (let Vb = 0; Vb < bb.length; Vb++)
          for (let Hb = bb[Vb]; !Hb.sF; Hb = Hb.nextLayer) Hb.sAb >= Qb && Yb.push(new yL(Hb, Lb, Qb, Vb));
        return 1 == Yb.length ? Yb[0] : new WL(Yb)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let Qb of this.heap) Qb.goto(bb, Lb);
        for (let Qb = this.heap.length >> 1; Qb >= 0; Qb--) DL(this.heap, Qb);
        return this.next(), this
      }
      forward(bb, Lb) {
        for (let Qb of this.heap) Qb.forward(bb, Lb);
        for (let Qb = this.heap.length >> 1; Qb >= 0; Qb--) DL(this.heap, Qb);
        (this.to - bb || this.value.endSide - Lb) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let bb = this.heap[0];
          this.from = bb.from, this.to = bb.to, this.value = bb.value, this.rank = bb.rank, bb.value && bb.next(), DL(this.heap, 0)
        }
      }
    }

    function DL(bb, Lb) {
      for (let Qb = bb[Lb];;) {
        let Yb = 1 + (Lb << 1);
        if (Yb >= bb.length) break;
        let Vb = bb[Yb];
        if (Yb + 1 < bb.length && Vb.compare(bb[Yb + 1]) >= 0 && (Vb = bb[Yb + 1], Yb++), Qb.compare(Vb) < 0) break;
        bb[Yb] = Qb, bb[Lb] = Vb, Lb = Yb
      }
    }
    class UL {
      constructor(bb, Lb, Qb) {
        this.xAb = Qb, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = WL.from(bb, Lb, Qb)
      }
      goto(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(bb, Lb), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = bb, this.endSide = Lb, this.openStart = -1, this.next(), this
      }
      forward(bb, Lb) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - bb || this.active[this.minActive].endSide - Lb) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(bb, Lb)
      }
      removeActive(bb) {
        vL(this.active, bb), vL(this.activeTo, bb), vL(this.activeRank, bb), this.minActive = dL(this.active, this.activeTo)
      }
      addActive(bb) {
        let Lb = 0,
          {
            value: Qb,
            to: Yb,
            rank: Vb
          } = this.cursor;
        for (; Lb < this.activeRank.length && (Vb - this.activeRank[Lb] || Yb - this.activeTo[Lb]) > 0;) Lb++;
        RL(this.active, Lb, Qb), RL(this.activeTo, Lb, Yb), RL(this.activeRank, Lb, Vb), bb && RL(bb, Lb, this.cursor.from), this.minActive = dL(this.active, this.activeTo)
      }
      next() {
        let bb = this.to,
          Lb = this.point;
        this.point = null;
        let Qb = this.openStart < 0 ? [] : null;
        for (;;) {
          let Yb = this.minActive;
          if (Yb > -1 && (this.activeTo[Yb] - this.cursor.from || this.active[Yb].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[Yb] > bb) {
              this.to = this.activeTo[Yb], this.endSide = this.active[Yb].endSide;
              break
            }
            this.removeActive(Yb), Qb && vL(Qb, Yb)
          } else {
            if (!this.cursor.value) {
              this.to = this.endSide = 1e9;
              break
            }
            if (this.cursor.from > bb) {
              this.to = this.cursor.from, this.endSide = this.cursor.startSide;
              break
            } {
              let bb = this.cursor.value;
              if (bb.point) {
                if (!(Lb && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = bb, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = bb.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(Qb), this.cursor.next()
            }
          }
        }
        if (Qb) {
          this.openStart = 0;
          for (let Lb = Qb.length - 1; Lb >= 0 && Qb[Lb] < bb; Lb--) this.openStart++
        }
      }
      activeForPoint(bb) {
        if (!this.active.length) return this.active;
        let Lb = [];
        for (let Qb = this.active.length - 1; Qb >= 0 && !(this.activeRank[Qb] < this.pointRank); Qb--)(this.activeTo[Qb] > bb || this.activeTo[Qb] == bb && this.active[Qb].endSide >= this.point.endSide) && Lb.push(this.active[Qb]);
        return Lb.reverse()
      }
      openEnd(bb) {
        let Lb = 0;
        for (let Qb = this.activeTo.length - 1; Qb >= 0 && this.activeTo[Qb] > bb; Qb--) Lb++;
        return Lb
      }
    }

    function ZL(bb, Lb, Qb, Yb, Vb, Hb) {
      bb.goto(Lb), Qb.goto(Yb);
      let Sb = Yb + Vb,
        rb = Yb,
        fb = Yb - Lb,
        mb = !!Hb.boundChange;
      for (let Ab = !1;;) {
        let Lb = bb.to + fb - Qb.to,
          Yb = Lb || bb.endSide - Qb.endSide,
          Vb = Yb < 0 ? bb.to + fb : Qb.to,
          Fb = Math.min(Vb, Sb);
        if (bb.point || Qb.point ? (bb.point && Qb.point && BL(bb.point, Qb.point) && nL(bb.activeForPoint(bb.to), Qb.activeForPoint(Qb.to)) || Hb.comparePoint(rb, Fb, bb.point, Qb.point), Ab = !1) : (Ab && Hb.boundChange(rb), Fb > rb && !nL(bb.active, Qb.active) && Hb.compareRange(rb, Fb, bb.active, Qb.active), mb && Fb < Sb && (Lb || bb.openEnd(Vb) != Qb.openEnd(Vb)) && (Ab = !0)), Vb > Sb) break;
        rb = Vb, Yb <= 0 && bb.next(), Yb >= 0 && Qb.next()
      }
    }

    function nL(bb, Lb) {
      if (bb.length != Lb.length) return !1;
      for (let Qb = 0; Qb < bb.length; Qb++)
        if (bb[Qb] != Lb[Qb] && !BL(bb[Qb], Lb[Qb])) return !1;
      return !0
    }

    function vL(bb, Lb) {
      for (let Qb = Lb, Yb = bb.length - 1; Qb < Yb; Qb++) bb[Qb] = bb[Qb + 1];
      bb.pop()
    }

    function RL(bb, Lb, Qb) {
      for (let Yb = bb.length - 1; Yb >= Lb; Yb--) bb[Yb + 1] = bb[Yb];
      bb[Lb] = Qb
    }

    function dL(bb, Lb) {
      let Qb = -1,
        Yb = 1e9;
      for (let Vb = 0; Vb < Lb.length; Vb++)(Lb[Vb] - Yb || bb[Vb].endSide - bb[Qb].endSide) < 0 && (Qb = Vb, Yb = Lb[Vb]);
      return Qb
    }

    function bQ(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bb.length,
        Yb = 0;
      for (let Vb = 0; Vb < Qb && Vb < bb.length;) 9 == bb.charCodeAt(Vb) ? (Yb += Lb - Yb % Lb, Vb++) : (Yb++, Vb = gb(bb, Vb));
      return Yb
    }

    function LQ(bb, Lb, Qb, Yb) {
      for (let Vb = 0, Hb = 0;;) {
        if (Hb >= Lb) return Vb;
        if (Vb == bb.length) break;
        Hb += 9 == bb.charCodeAt(Vb) ? Qb - Hb % Qb : 1, Vb = gb(bb, Vb)
      }
      return !0 === Yb ? -1 : bb.length
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);