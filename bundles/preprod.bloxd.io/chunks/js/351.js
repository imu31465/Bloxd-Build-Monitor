export const id = 351;
export const ids = [351];
export const modules = {
  54601: (pp, op, gp) => {
    gp.d(op, {
      e: () => vo,
      i: () => Mp,
      ChangeSet: () => np,
      k: () => no,
      n: () => Hp,
      q: () => co,
      t: () => Qp,
      x: () => kp,
      z: () => zo,
      G: () => xo,
      C: () => Qo,
      K: () => wo,
      O: () => Fo,
      S: () => Np,
      V: () => Cp,
      W: () => Ao,
      _: () => yp,
      cb: () => Jp,
      gb: () => Go,
      ib: () => Zg,
      lb: () => Ap,
      ob: () => Tg,
      sb: () => sp
    });
    let Zp = [],
      Tp = [];

    function zp(pp) {
      if (pp < 768) return !1;
      for (let op = 0, gp = Zp.length;;) {
        let zp = op + gp >> 1;
        if (pp < Zp[zp]) gp = zp;
        else {
          if (!(pp >= Tp[zp])) return !0;
          op = zp + 1
        }
        if (op == gp) return !1
      }
    }

    function Op(pp) {
      return pp >= 127462 && pp <= 127487
    }(() => {
      let pp = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((pp => pp ? parseInt(pp, 36) : 1));
      for (let op = 0, gp = 0; op < pp.length; op++)(op % 2 ? Tp : Zp).push(gp += pp[op])
    })();
    const Dp = 8205;

    function ap(pp, op) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Bp : Ip)(pp, op, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function Bp(pp, op, gp) {
      if (op == pp.length) return op;
      op && bp(pp.charCodeAt(op)) && jp(pp.charCodeAt(op - 1)) && op--;
      let Zp = lp(pp, op);
      for (op += qp(Zp); op < pp.length;) {
        let Tp = lp(pp, op);
        if (Zp == Dp || Tp == Dp || gp && zp(Tp)) op += qp(Tp), Zp = Tp;
        else {
          if (!Op(Tp)) break;
          {
            let gp = 0,
              Zp = op - 2;
            for (; Zp >= 0 && Op(lp(pp, Zp));) gp++, Zp -= 2;
            if (gp % 2 == 0) break;
            op += 2
          }
        }
      }
      return op
    }

    function Ip(pp, op, gp) {
      for (; op > 0;) {
        let Zp = Bp(pp, op - 2, gp);
        if (Zp < op) return Zp;
        op--
      }
      return 0
    }

    function lp(pp, op) {
      let gp = pp.charCodeAt(op);
      if (!jp(gp) || op + 1 == pp.length) return gp;
      let Zp = pp.charCodeAt(op + 1);
      return bp(Zp) ? Zp - 56320 + (gp - 55296 << 10) + 65536 : gp
    }

    function bp(pp) {
      return pp >= 56320 && pp < 57344
    }

    function jp(pp) {
      return pp >= 55296 && pp < 56320
    }

    function qp(pp) {
      return pp < 65536 ? 1 : 2
    }
    class Cp {
      lineAt(pp) {
        if (pp < 0 || pp > this.length) throw new RangeError(`Invalid position ${pp} in document of length ${this.length}`);
        return this.lineInner(pp, !1, 1, 0)
      }
      line(pp) {
        if (pp < 1 || pp > this.lines) throw new RangeError(`Invalid line number ${pp} in ${this.lines}-line document`);
        return this.lineInner(pp, !0, 1, 0)
      }
      replace(pp, op, gp) {
        [pp, op] = Fp(this, pp, op);
        let Zp = [];
        return this.decompose(0, pp, Zp, 2), gp.length && gp.decompose(0, gp.length, Zp, 3), this.decompose(op, this.length, Zp, 1), Up.from(Zp, this.length - (op - pp) + gp.length)
      }
      append(pp) {
        return this.replace(this.length, this.length, pp)
      }
      slice(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [pp, op] = Fp(this, pp, op);
        let gp = [];
        return this.decompose(pp, op, gp, 0), Up.from(gp, op - pp)
      }
      eq(pp) {
        if (pp == this) return !0;
        if (pp.length != this.length || pp.lines != this.lines) return !1;
        let op = this.scanIdentical(pp, 1),
          gp = this.length - this.scanIdentical(pp, -1),
          Zp = new Vp(this),
          Tp = new Vp(pp);
        for (let zp = op, Op = op;;) {
          if (Zp.next(zp), Tp.next(zp), zp = 0, Zp.lineBreak != Tp.lineBreak || Zp.done != Tp.done || Zp.value != Tp.value) return !1;
          if (Op += Zp.value.length, Zp.done || Op >= gp) return !0
        }
      }
      iter() {
        return new Vp(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new vp(this, pp, op)
      }
      iterLines(pp, op) {
        let gp;
        if (null == pp) gp = this.iter();
        else {
          null == op && (op = this.lines + 1);
          let Zp = this.line(pp).from;
          gp = this.iterRange(Zp, Math.max(Zp, op == this.lines + 1 ? this.length : op <= 1 ? 0 : this.line(op - 1).to))
        }
        return new Sp(gp)
      }
      toString() {
        return this.sliceString(0)
      }
      toJSON() {
        let pp = [];
        return this.flatten(pp), pp
      }
      constructor() {}
      static of (pp) {
        if (0 == pp.length) throw new RangeError("A document must have at least one line");
        return 1 != pp.length || pp[0] ? pp.length <= 32 ? new ip(pp) : Up.from(ip.split(pp, [])) : Cp.empty
      }
    }
    class ip extends Cp {
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(pp) {
          let op = -1;
          for (let gp of pp) op += gp.length + 1;
          return op
        }(pp);
        super(), this.text = pp, this.length = op
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(pp, op, gp, Zp) {
        for (let Tp = 0;; Tp++) {
          let zp = this.text[Tp],
            Op = Zp + zp.length;
          if ((op ? gp : Op) >= pp) return new Rp(Zp, Op, gp, zp);
          Zp = Op + 1, gp++
        }
      }
      decompose(pp, op, gp, Zp) {
        let Tp = pp <= 0 && op >= this.length ? this : new ip(dp(this.text, pp, op), Math.min(op, this.length) - Math.max(0, pp));
        if (1 & Zp) {
          let pp = gp.pop(),
            op = rp(Tp.text, pp.text.slice(), 0, Tp.length);
          if (op.length <= 32) gp.push(new ip(op, pp.length + Tp.length));
          else {
            let pp = op.length >> 1;
            gp.push(new ip(op.slice(0, pp)), new ip(op.slice(pp)))
          }
        } else gp.push(Tp)
      }
      replace(pp, op, gp) {
        if (!(gp instanceof ip)) return super.replace(pp, op, gp);
        [pp, op] = Fp(this, pp, op);
        let Zp = rp(this.text, rp(gp.text, dp(this.text, 0, pp)), op),
          Tp = this.length + gp.length - (op - pp);
        return Zp.length <= 32 ? new ip(Zp, Tp) : Up.from(ip.split(Zp, []), Tp)
      }
      sliceString(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [pp, op] = Fp(this, pp, op);
        let Zp = "";
        for (let Tp = 0, zp = 0; Tp <= op && zp < this.text.length; zp++) {
          let Op = this.text[zp],
            Dp = Tp + Op.length;
          Tp > pp && zp && (Zp += gp), pp < Dp && op > Tp && (Zp += Op.slice(Math.max(0, pp - Tp), op - Tp)), Tp = Dp + 1
        }
        return Zp
      }
      flatten(pp) {
        for (let op of this.text) pp.push(op)
      }
      scanIdentical() {
        return 0
      }
      static split(pp, op) {
        let gp = [],
          Zp = -1;
        for (let Tp of pp) gp.push(Tp), Zp += Tp.length + 1, 32 == gp.length && (op.push(new ip(gp, Zp)), gp = [], Zp = -1);
        return Zp > -1 && op.push(new ip(gp, Zp)), op
      }
    }
    class Up extends Cp {
      constructor(pp, op) {
        super(), this.children = pp, this.length = op, this.lines = 0;
        for (let gp of pp) this.lines += gp.lines
      }
      lineInner(pp, op, gp, Zp) {
        for (let Tp = 0;; Tp++) {
          let zp = this.children[Tp],
            Op = Zp + zp.length,
            Dp = gp + zp.lines - 1;
          if ((op ? Dp : Op) >= pp) return zp.lineInner(pp, op, gp, Zp);
          Zp = Op + 1, gp = Dp + 1
        }
      }
      decompose(pp, op, gp, Zp) {
        for (let Tp = 0, zp = 0; zp <= op && Tp < this.children.length; Tp++) {
          let Op = this.children[Tp],
            Dp = zp + Op.length;
          if (pp <= Dp && op >= zp) {
            let Tp = Zp & ((zp <= pp ? 1 : 0) | (Dp >= op ? 2 : 0));
            zp >= pp && Dp <= op && !Tp ? gp.push(Op) : Op.decompose(pp - zp, op - zp, gp, Tp)
          }
          zp = Dp + 1
        }
      }
      replace(pp, op, gp) {
        if ([pp, op] = Fp(this, pp, op), gp.lines < this.lines)
          for (let Zp = 0, Tp = 0; Zp < this.children.length; Zp++) {
            let zp = this.children[Zp],
              Op = Tp + zp.length;
            if (pp >= Tp && op <= Op) {
              let Dp = zp.replace(pp - Tp, op - Tp, gp),
                ap = this.lines - zp.lines + Dp.lines;
              if (Dp.lines < ap >> 4 && Dp.lines > ap >> 6) {
                let Tp = this.children.slice();
                return Tp[Zp] = Dp, new Up(Tp, this.length - (op - pp) + gp.length)
              }
              return super.replace(Tp, Op, Dp)
            }
            Tp = Op + 1
          }
        return super.replace(pp, op, gp)
      }
      sliceString(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [pp, op] = Fp(this, pp, op);
        let Zp = "";
        for (let Tp = 0, zp = 0; Tp < this.children.length && zp <= op; Tp++) {
          let Op = this.children[Tp],
            Dp = zp + Op.length;
          zp > pp && Tp && (Zp += gp), pp < Dp && op > zp && (Zp += Op.sliceString(pp - zp, op - zp, gp)), zp = Dp + 1
        }
        return Zp
      }
      flatten(pp) {
        for (let op of this.children) op.flatten(pp)
      }
      scanIdentical(pp, op) {
        if (!(pp instanceof Up)) return 0;
        let gp = 0,
          [Zp, Tp, zp, Op] = op > 0 ? [0, 0, this.children.length, pp.children.length] : [this.children.length - 1, pp.children.length - 1, -1, -1];
        for (;; Zp += op, Tp += op) {
          if (Zp == zp || Tp == Op) return gp;
          let Dp = this.children[Zp],
            ap = pp.children[Tp];
          if (Dp != ap) return gp + Dp.scanIdentical(ap, op);
          gp += Dp.length + 1
        }
      }
      static from(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pp.reduce(((pp, op) => pp + op.length + 1), -1),
          gp = 0;
        for (let bp of pp) gp += bp.lines;
        if (gp < 32) {
          let gp = [];
          for (let op of pp) op.flatten(gp);
          return new ip(gp, op)
        }
        let Zp = Math.max(32, gp >> 5),
          Tp = Zp << 1,
          zp = Zp >> 1,
          Op = [],
          Dp = 0,
          ap = -1,
          Bp = [];

        function Ip(pp) {
          let op;
          if (pp.lines > Tp && pp instanceof Up)
            for (let gp of pp.children) Ip(gp);
          else pp.lines > zp && (Dp > zp || !Dp) ? (lp(), Op.push(pp)) : pp instanceof ip && Dp && (op = Bp[Bp.length - 1]) instanceof ip && pp.lines + op.lines <= 32 ? (Dp += pp.lines, ap += pp.length + 1, Bp[Bp.length - 1] = new ip(op.text.concat(pp.text), op.length + 1 + pp.length)) : (Dp + pp.lines > Zp && lp(), Dp += pp.lines, ap += pp.length + 1, Bp.push(pp))
        }

        function lp() {
          0 != Dp && (Op.push(1 == Bp.length ? Bp[0] : Up.from(Bp, ap)), ap = -1, Dp = Bp.length = 0)
        }
        for (let bp of pp) Ip(bp);
        return lp(), 1 == Op.length ? Op[0] : new Up(Op, op)
      }
    }

    function rp(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let Tp = 0, zp = 0, Op = !0; zp < pp.length && Tp <= Zp; zp++) {
        let Dp = pp[zp],
          ap = Tp + Dp.length;
        ap >= gp && (ap > Zp && (Dp = Dp.slice(0, Zp - Tp)), Tp < gp && (Dp = Dp.slice(gp - Tp)), Op ? (op[op.length - 1] += Dp, Op = !1) : op.push(Dp)), Tp = ap + 1
      }
      return op
    }

    function dp(pp, op, gp) {
      return rp(pp, [""], op, gp)
    }
    Cp.empty = new ip([""], 0);
    class Vp {
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = op, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [pp], this.offsets = [op > 0 ? 1 : (pp instanceof ip ? pp.text.length : pp.children.length) << 1]
      }
      nextInner(pp, op) {
        for (this.done = this.lineBreak = !1;;) {
          let gp = this.nodes.length - 1,
            Zp = this.nodes[gp],
            Tp = this.offsets[gp],
            zp = Tp >> 1,
            Op = Zp instanceof ip ? Zp.text.length : Zp.children.length;
          if (zp == (op > 0 ? Op : 0)) {
            if (0 == gp) return this.done = !0, this.value = "", this;
            op > 0 && this.offsets[gp - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & Tp) == (op > 0 ? 0 : 1)) {
            if (this.offsets[gp] += op, 0 == pp) return this.lineBreak = !0, this.value = "\n", this;
            pp--
          } else if (Zp instanceof ip) {
            let Tp = Zp.text[zp + (op < 0 ? -1 : 0)];
            if (this.offsets[gp] += op, Tp.length > Math.max(0, pp)) return this.value = 0 == pp ? Tp : op > 0 ? Tp.slice(pp) : Tp.slice(0, Tp.length - pp), this;
            pp -= Tp.length
          } else {
            let Tp = Zp.children[zp + (op < 0 ? -1 : 0)];
            pp > Tp.length ? (pp -= Tp.length, this.offsets[gp] += op) : (op < 0 && this.offsets[gp]--, this.nodes.push(Tp), this.offsets.push(op > 0 ? 1 : (Tp instanceof ip ? Tp.text.length : Tp.children.length) << 1))
          }
        }
      }
      next() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return pp < 0 && (this.nextInner(-pp, -this.dir), pp = this.value.length), this.nextInner(pp, this.dir)
      }
    }
    class vp {
      constructor(pp, op, gp) {
        this.value = "", this.done = !1, this.cursor = new Vp(pp, op > gp ? -1 : 1), this.pos = op > gp ? pp.length : 0, this.from = Math.min(op, gp), this.to = Math.max(op, gp)
      }
      nextInner(pp, op) {
        if (op < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        pp += Math.max(0, op < 0 ? this.pos - this.to : this.from - this.pos);
        let gp = op < 0 ? this.pos - this.from : this.to - this.pos;
        pp > gp && (pp = gp), gp -= pp;
        let {
          value: Zp
        } = this.cursor.next(pp);
        return this.pos += (Zp.length + pp) * op, this.value = Zp.length <= gp ? Zp : op < 0 ? Zp.slice(Zp.length - gp) : Zp.slice(0, gp), this.done = !this.value, this
      }
      next() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return pp < 0 ? pp = Math.max(pp, this.from - this.pos) : pp > 0 && (pp = Math.min(pp, this.to - this.pos)), this.nextInner(pp, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class Sp {
      constructor(pp) {
        this.inner = pp, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: op,
            lineBreak: gp,
            value: Zp
          } = this.inner.next(pp);
        return op && this.afterBreak ? (this.value = "", this.afterBreak = !1) : op ? (this.done = !0, this.value = "") : gp ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = Zp, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (Cp.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, Vp.prototype[Symbol.iterator] = vp.prototype[Symbol.iterator] = Sp.prototype[Symbol.iterator] = function() {
      return this
    });
    class Rp {
      constructor(pp, op, gp, Zp) {
        this.from = pp, this.to = op, this.number = gp, this.text = Zp
      }
      get length() {
        return this.to - this.from
      }
    }

    function Fp(pp, op, gp) {
      return [op = Math.max(0, Math.min(pp.length, op)), Math.max(op, Math.min(pp.length, gp))]
    }

    function Ap(pp, op) {
      return ap(pp, op, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function yp(pp, op) {
      let gp = pp.charCodeAt(op);
      if (!((Zp = gp) >= 55296 && Zp < 56320) || op + 1 == pp.length) return gp;
      var Zp;
      let Tp = pp.charCodeAt(op + 1);
      return function(pp) {
        return pp >= 56320 && pp < 57344
      }(Tp) ? Tp - 56320 + (gp - 55296 << 10) + 65536 : gp
    }

    function sp(pp) {
      return pp <= 65535 ? String.fromCharCode(pp) : (pp -= 65536, String.fromCharCode(55296 + (pp >> 10), 56320 + (1023 & pp)))
    }

    function Jp(pp) {
      return pp < 65536 ? 1 : 2
    }
    const Lp = /\r\n?|\n/;
    var kp = function(pp) {
      return pp[pp.Simple = 0] = "Simple", pp[pp.TrackDel = 1] = "TrackDel", pp[pp.TrackBefore = 2] = "TrackBefore", pp[pp.TrackAfter = 3] = "TrackAfter", pp
    }(kp || (kp = {}));
    class Mp {
      constructor(pp) {
        this.sections = pp
      }
      get length() {
        let pp = 0;
        for (let op = 0; op < this.sections.length; op += 2) pp += this.sections[op];
        return pp
      }
      get newLength() {
        let pp = 0;
        for (let op = 0; op < this.sections.length; op += 2) {
          let gp = this.sections[op + 1];
          pp += gp < 0 ? this.sections[op] : gp
        }
        return pp
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(pp) {
        for (let op = 0, gp = 0, Zp = 0; op < this.sections.length;) {
          let Tp = this.sections[op++],
            zp = this.sections[op++];
          zp < 0 ? (pp(gp, Zp, Tp), Zp += Tp) : Zp += zp, gp += Tp
        }
      }
      iterChangedRanges(pp) {
        Wp(this, pp, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let pp = [];
        for (let op = 0; op < this.sections.length;) {
          let gp = this.sections[op++],
            Zp = this.sections[op++];
          Zp < 0 ? pp.push(gp, Zp) : pp.push(Zp, gp)
        }
        return new Mp(pp)
      }
      composeDesc(pp) {
        return this.empty ? pp : pp.empty ? this : Gp(this, pp)
      }
      mapDesc(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return pp.empty ? this : cp(this, pp, op)
      }
      mapPos(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kp.Simple,
          Zp = 0,
          Tp = 0;
        for (let zp = 0; zp < this.sections.length;) {
          let Op = this.sections[zp++],
            Dp = this.sections[zp++],
            ap = Zp + Op;
          if (Dp < 0) {
            if (ap > pp) return Tp + (pp - Zp);
            Tp += Op
          } else {
            if (gp != kp.Simple && ap >= pp && (gp == kp.TrackDel && Zp < pp && ap > pp || gp == kp.TrackBefore && Zp < pp || gp == kp.TrackAfter && ap > pp)) return null;
            if (ap > pp || ap == pp && op < 0 && !Op) return pp == Zp || op < 0 ? Tp : Tp + Dp;
            Tp += Dp
          }
          Zp = ap
        }
        if (pp > Zp) throw new RangeError(`Position ${pp} is out of range for changeset of length ${Zp}`);
        return Tp
      }
      touchesRange(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pp;
        for (let gp = 0, Zp = 0; gp < this.sections.length && Zp <= op;) {
          let Tp = Zp + this.sections[gp++];
          if (this.sections[gp++] >= 0 && Zp <= op && Tp >= pp) return !(Zp < pp && Tp > op) || "cover";
          Zp = Tp
        }
        return !1
      }
      toString() {
        let pp = "";
        for (let op = 0; op < this.sections.length;) {
          let gp = this.sections[op++],
            Zp = this.sections[op++];
          pp += (pp ? " " : "") + gp + (Zp >= 0 ? ":" + Zp : "")
        }
        return pp
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(pp) {
        if (!Array.isArray(pp) || pp.length % 2 || pp.some((pp => "number" != typeof pp))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new Mp(pp)
      }
      static create(pp) {
        return new Mp(pp)
      }
    }
    class np extends Mp {
      constructor(pp, op) {
        super(pp), this.inserted = op
      }
      apply(pp) {
        if (this.length != pp.length) throw new RangeError("Applying change set to a document with the wrong length");
        return Wp(this, ((op, gp, Zp, Tp, zp) => pp = pp.replace(Zp, Zp + (gp - op), zp)), !1), pp
      }
      mapDesc(pp) {
        return cp(this, pp, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(pp) {
        let op = this.sections.slice(),
          gp = [];
        for (let Zp = 0, Tp = 0; Zp < op.length; Zp += 2) {
          let zp = op[Zp],
            Op = op[Zp + 1];
          if (Op >= 0) {
            op[Zp] = Op, op[Zp + 1] = zp;
            let Dp = Zp >> 1;
            for (; gp.length < Dp;) gp.push(Cp.empty);
            gp.push(zp ? pp.slice(Tp, Tp + zp) : Cp.empty)
          }
          Tp += zp
        }
        return new np(op, gp)
      }
      compose(pp) {
        return this.empty ? pp : pp.empty ? this : Gp(this, pp, !0)
      }
      map(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return pp.empty ? this : cp(this, pp, op, !0)
      }
      iterChanges(pp) {
        Wp(this, pp, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return Mp.create(this.sections)
      }
      filter(pp) {
        let op = [],
          gp = [],
          Zp = [],
          Tp = new wp(this);
        pp: for (let zp = 0, Op = 0;;) {
          let Dp = zp == pp.length ? 1e9 : pp[zp++];
          for (; Op < Dp || Op == Dp && 0 == Tp.len;) {
            if (Tp.done) break pp;
            let pp = Math.min(Tp.len, Dp - Op);
            Xp(Zp, pp, -1);
            let zp = -1 == Tp.ins ? -1 : 0 == Tp.off ? Tp.ins : 0;
            Xp(op, pp, zp), zp > 0 && mp(gp, op, Tp.text), Tp.forward(pp), Op += pp
          }
          let ap = pp[zp++];
          for (; Op < ap;) {
            if (Tp.done) break pp;
            let pp = Math.min(Tp.len, ap - Op);
            Xp(op, pp, -1), Xp(Zp, pp, -1 == Tp.ins ? -1 : 0 == Tp.off ? Tp.ins : 0), Tp.forward(pp), Op += pp
          }
        }
        return {
          changes: new np(op, gp),
          filtered: Mp.create(Zp)
        }
      }
      toJSON() {
        let pp = [];
        for (let op = 0; op < this.sections.length; op += 2) {
          let gp = this.sections[op],
            Zp = this.sections[op + 1];
          Zp < 0 ? pp.push(gp) : 0 == Zp ? pp.push([gp]) : pp.push([gp].concat(this.inserted[op >> 1].toJSON()))
        }
        return pp
      }
      static of (pp, op, gp) {
        let Zp = [],
          Tp = [],
          zp = 0,
          Op = null;

        function Dp() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !Zp.length) return;
          zp < op && Xp(Zp, op - zp, -1);
          let pp = new np(Zp, Tp);
          Op = Op ? Op.compose(pp.map(Op)) : pp, Zp = [], Tp = [], zp = 0
        }
        return function pp(ap) {
          if (Array.isArray(ap))
            for (let op of ap) pp(op);
          else if (ap instanceof np) {
            if (ap.length != op) throw new RangeError(`Mismatched change set length (got ${ap.length}, expected ${op})`);
            Dp(), Op = Op ? Op.compose(ap.map(Op)) : ap
          } else {
            let {
              from: pp,
              to: Op = pp,
              insert: Bp
            } = ap;
            if (pp > Op || pp < 0 || Op > op) throw new RangeError(`Invalid change range ${pp} to ${Op} (in doc of length ${op})`);
            let Ip = Bp ? "string" == typeof Bp ? Cp.of(Bp.split(gp || Lp)) : Bp : Cp.empty,
              lp = Ip.length;
            if (pp == Op && 0 == lp) return;
            pp < zp && Dp(), pp > zp && Xp(Zp, pp - zp, -1), Xp(Zp, Op - pp, lp), mp(Tp, Zp, Ip), zp = Op
          }
        }(pp), Dp(!Op), Op
      }
      static empty(pp) {
        return new np(pp ? [pp, -1] : [], [])
      }
      static fromJSON(pp) {
        if (!Array.isArray(pp)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let op = [],
          gp = [];
        for (let Zp = 0; Zp < pp.length; Zp++) {
          let Tp = pp[Zp];
          if ("number" == typeof Tp) op.push(Tp, -1);
          else {
            if (!Array.isArray(Tp) || "number" != typeof Tp[0] || Tp.some(((pp, op) => op && "string" != typeof pp))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == Tp.length) op.push(Tp[0], 0);
            else {
              for (; gp.length < Zp;) gp.push(Cp.empty);
              gp[Zp] = Cp.of(Tp.slice(1)), op.push(Tp[0], gp[Zp].length)
            }
          }
        }
        return new np(op, gp)
      }
      static createSet(pp, op) {
        return new np(pp, op)
      }
    }

    function Xp(pp, op, gp) {
      let Zp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == op && gp <= 0) return;
      let Tp = pp.length - 2;
      Tp >= 0 && gp <= 0 && gp == pp[Tp + 1] ? pp[Tp] += op : Tp >= 0 && 0 == op && 0 == pp[Tp] ? pp[Tp + 1] += gp : Zp ? (pp[Tp] += op, pp[Tp + 1] += gp) : pp.push(op, gp)
    }

    function mp(pp, op, gp) {
      if (0 == gp.length) return;
      let Zp = op.length - 2 >> 1;
      if (Zp < pp.length) pp[pp.length - 1] = pp[pp.length - 1].append(gp);
      else {
        for (; pp.length < Zp;) pp.push(Cp.empty);
        pp.push(gp)
      }
    }

    function Wp(pp, op, gp) {
      let Zp = pp.inserted;
      for (let Tp = 0, zp = 0, Op = 0; Op < pp.sections.length;) {
        let Dp = pp.sections[Op++],
          ap = pp.sections[Op++];
        if (ap < 0) Tp += Dp, zp += Dp;
        else {
          let Bp = Tp,
            Ip = zp,
            lp = Cp.empty;
          for (; Bp += Dp, Ip += ap, ap && Zp && (lp = lp.append(Zp[Op - 2 >> 1])), !(gp || Op == pp.sections.length || pp.sections[Op + 1] < 0);) Dp = pp.sections[Op++], ap = pp.sections[Op++];
          op(Tp, Bp, zp, Ip, lp), Tp = Bp, zp = Ip
        }
      }
    }

    function cp(pp, op, gp) {
      let Zp = [],
        Tp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        zp = new wp(pp),
        Op = new wp(op),
        Dp = 0;
      for (let ap = -1;;) {
        if (++Dp > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (zp.done && Op.len || Op.done && zp.len) throw new Error("Mismatched change set lengths");
        if (-1 == zp.ins && -1 == Op.ins) {
          let pp = Math.min(zp.len, Op.len);
          Xp(Zp, pp, -1), zp.forward(pp), Op.forward(pp)
        } else if (Op.ins >= 0 && (zp.ins < 0 || ap == zp.i || 0 == zp.off && (Op.len < zp.len || Op.len == zp.len && !gp))) {
          let pp = Op.len;
          for (Xp(Zp, Op.ins, -1); pp;) {
            if (++Dp > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let op = Math.min(zp.len, pp);
            zp.ins >= 0 && ap < zp.i && zp.len <= op && (Xp(Zp, 0, zp.ins), Tp && mp(Tp, Zp, zp.text), ap = zp.i), zp.forward(op), pp -= op
          }
          Op.next()
        } else {
          if (!(zp.ins >= 0)) {
            if (zp.done && Op.done) return Tp ? np.createSet(Zp, Tp) : Mp.create(Zp);
            throw new Error("Mismatched change set lengths")
          } {
            let pp = 0,
              op = zp.len;
            for (; op;) {
              if (++Dp > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == Op.ins) {
                let gp = Math.min(op, Op.len);
                pp += gp, op -= gp, Op.forward(gp)
              } else {
                if (!(0 == Op.ins && Op.len < op)) break;
                op -= Op.len, Op.next()
              }
            }
            Xp(Zp, pp, ap < zp.i ? zp.ins : 0), Tp && ap < zp.i && mp(Tp, Zp, zp.text), ap = zp.i, zp.forward(zp.len - op)
          }
        }
      }
    }

    function Gp(pp, op) {
      let gp = [],
        Zp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        Tp = new wp(pp),
        zp = new wp(op),
        Op = 0;
      for (let Dp = !1;;) {
        if (++Op > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (Tp.done && zp.done) return Zp ? np.createSet(gp, Zp) : Mp.create(gp);
        if (0 == Tp.ins) Xp(gp, Tp.len, 0, Dp), Tp.next();
        else if (0 != zp.len || zp.done) {
          if (Tp.done || zp.done) throw new Error("Mismatched change set lengths");
          {
            let pp = Math.min(Tp.len2, zp.len),
              op = gp.length;
            if (-1 == Tp.ins) {
              let op = -1 == zp.ins ? -1 : zp.off ? 0 : zp.ins;
              Xp(gp, pp, op, Dp), Zp && op && mp(Zp, gp, zp.text)
            } else - 1 == zp.ins ? (Xp(gp, Tp.off ? 0 : Tp.len, pp, Dp), Zp && mp(Zp, gp, Tp.textBit(pp))) : (Xp(gp, Tp.off ? 0 : Tp.len, zp.off ? 0 : zp.ins, Dp), Zp && !zp.off && mp(Zp, gp, zp.text));
            Dp = (Tp.ins > pp || zp.ins >= 0 && zp.len > pp) && (Dp || gp.length > op), Tp.forward2(pp), zp.forward(pp)
          }
        } else Xp(gp, 0, zp.ins, Dp), Zp && mp(Zp, gp, zp.text), zp.next()
      }
    }
    class wp {
      constructor(pp) {
        this.set = pp, this.i = 0, this.next()
      }
      next() {
        let {
          sections: pp
        } = this.set;
        this.i < pp.length ? (this.len = pp[this.i++], this.ins = pp[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
      }
      get done() {
        return -2 == this.ins
      }
      get len2() {
        return this.ins < 0 ? this.len : this.ins
      }
      get text() {
        let {
          inserted: pp
        } = this.set, op = this.i - 2 >> 1;
        return op >= pp.length ? Cp.empty : pp[op]
      }
      textBit(pp) {
        let {
          inserted: op
        } = this.set, gp = this.i - 2 >> 1;
        return gp >= op.length && !pp ? Cp.empty : op[gp].slice(this.off, null == pp ? void 0 : this.off + pp)
      }
      forward(pp) {
        pp == this.len ? this.next() : (this.len -= pp, this.off += pp)
      }
      forward2(pp) {
        -1 == this.ins ? this.forward(pp) : pp == this.ins ? this.next() : (this.ins -= pp, this.off += pp)
      }
    }
    class Pp {
      constructor(pp, op, gp) {
        this.from = pp, this.to = op, this.flags = gp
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
        let pp = 7 & this.flags;
        return 7 == pp ? null : pp
      }
      get goalColumn() {
        let pp = this.flags >> 6;
        return 16777215 == pp ? void 0 : pp
      }
      map(pp) {
        let op, gp, Zp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? op = gp = pp.mapPos(this.from, Zp) : (op = pp.mapPos(this.from, 1), gp = pp.mapPos(this.to, -1)), op == this.from && gp == this.to ? this : new Pp(op, gp, this.flags)
      }
      extend(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pp,
          gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (pp <= this.anchor && op >= this.anchor) return Hp.range(pp, op, void 0, void 0, gp);
        let Zp = Math.abs(pp - this.anchor) > Math.abs(op - this.anchor) ? pp : op;
        return Hp.range(this.anchor, Zp, void 0, void 0, gp)
      }
      eq(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == pp.anchor && this.head == pp.head && this.goalColumn == pp.goalColumn && (!op || !this.empty || this.assoc == pp.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(pp) {
        if (!pp || "number" != typeof pp.anchor || "number" != typeof pp.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return Hp.range(pp.anchor, pp.head)
      }
      static create(pp, op, gp) {
        return new Pp(pp, op, gp)
      }
    }
    class Hp {
      constructor(pp, op) {
        this.tl = pp, this.mainIndex = op
      }
      map(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return pp.empty ? this : Hp.create(this.tl.map((gp => gp.map(pp, op))), this.mainIndex)
      }
      eq(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.tl.length != pp.tl.length || this.mainIndex != pp.mainIndex) return !1;
        for (let gp = 0; gp < this.tl.length; gp++)
          if (!this.tl[gp].eq(pp.tl[gp], op)) return !1;
        return !0
      }
      get main() {
        return this.tl[this.mainIndex]
      }
      asSingle() {
        return 1 == this.tl.length ? this : new Hp([this.main], 0)
      }
      addRange(pp) {
        let op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return Hp.create([pp].concat(this.tl), op ? 0 : this.mainIndex + 1)
      }
      replaceRange(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          gp = this.tl.slice();
        return gp[op] = pp, Hp.create(gp, this.mainIndex)
      }
      toJSON() {
        return {
          tl: this.tl.map((pp => pp.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(pp) {
        if (!pp || !Array.isArray(pp.tl) || "number" != typeof pp.main || pp.main >= pp.tl.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new Hp(pp.tl.map((pp => Pp.fromJSON(pp))), pp.main)
      }
      static single(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pp;
        return new Hp([Hp.range(pp, op)], 0)
      }
      static create(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == pp.length) throw new RangeError("A selection needs at least one range");
        for (let gp = 0, Zp = 0; Zp < pp.length; Zp++) {
          let Tp = pp[Zp];
          if (Tp.empty ? Tp.from <= gp : Tp.from < gp) return Hp.normalized(pp.slice(), op);
          gp = Tp.to
        }
        return new Hp(pp, op)
      }
      static cursor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gp = arguments.length > 2 ? arguments[2] : void 0,
          Zp = arguments.length > 3 ? arguments[3] : void 0;
        return Pp.create(pp, pp, (0 == op ? 0 : op < 0 ? 8 : 16) | (null == gp ? 7 : Math.min(6, gp)) | (null !== Zp && void 0 !== Zp ? Zp : 16777215) << 6)
      }
      static range(pp, op, gp, Zp, Tp) {
        let zp = (null !== gp && void 0 !== gp ? gp : 16777215) << 6 | (null == Zp ? 7 : Math.min(6, Zp));
        return Tp || pp == op || (Tp = op < pp ? 1 : -1), op < pp ? Pp.create(op, pp, 48 | zp) : Pp.create(pp, op, (Tp ? Tp < 0 ? 8 : 16 : 0) | zp)
      }
      static normalized(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gp = pp[op];
        pp.sort(((pp, op) => pp.from - op.from)), op = pp.indexOf(gp);
        for (let Zp = 1; Zp < pp.length; Zp++) {
          let gp = pp[Zp],
            Tp = pp[Zp - 1];
          if (gp.empty ? gp.from <= Tp.to : gp.from < Tp.to) {
            let zp = Tp.from,
              Op = Math.max(gp.to, Tp.to);
            Zp <= op && op--, pp.splice(--Zp, 2, gp.anchor > gp.head ? Hp.range(Op, zp) : Hp.range(zp, Op))
          }
        }
        return new Hp(pp, op)
      }
    }

    function Yp(pp, op) {
      for (let gp of pp.tl)
        if (gp.to > op) throw new RangeError("Selection points outside of document")
    }
    let xp = 0;
    class Qp {
      constructor(pp, op, gp, Zp, Tp) {
        this.combine = pp, this.compareInput = op, this.compare = gp, this.isStatic = Zp, this.id = xp++, this.default = pp([]), this.extensions = "function" == typeof Tp ? Tp(this) : Tp
      }
      get reader() {
        return this
      }
      static define() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new Qp(pp.combine || (pp => pp), pp.compareInput || ((pp, op) => pp === op), pp.compare || (pp.combine ? (pp, op) => pp === op : Ep), !!pp.static, pp.enables)
      }
      of(pp) {
        return new hp([], this, 0, pp)
      }
      compute(pp, op) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new hp(pp, this, 1, op)
      }
      computeN(pp, op) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new hp(pp, this, 2, op)
      }
      from(pp, op) {
        return op || (op = pp => pp), this.compute([pp], (gp => op(gp.field(pp))))
      }
    }

    function Ep(pp, op) {
      return pp == op || pp.length == op.length && pp.every(((pp, gp) => pp === op[gp]))
    }
    class hp {
      constructor(pp, op, gp, Zp) {
        this.dependencies = pp, this.facet = op, this.type = gp, this.value = Zp, this.id = xp++
      }
      dynamicSlot(pp) {
        var op;
        let gp = this.value,
          Zp = this.facet.compareInput,
          Tp = this.id,
          zp = pp[Tp] >> 1,
          Op = 2 == this.type,
          Dp = !1,
          ap = !1,
          Bp = [];
        for (let Ip of this.dependencies) "doc" == Ip ? Dp = !0 : "selection" == Ip ? ap = !0 : 0 == (1 & (null !== (op = pp[Ip.id]) && void 0 !== op ? op : 1)) && Bp.push(pp[Ip.id]);
        return {
          create: pp => (pp.values[zp] = gp(pp), 1),
          update(pp, op) {
            if (Dp && op.docChanged || ap && (op.docChanged || op.selection) || ep(pp, Bp)) {
              let op = gp(pp);
              if (Op ? !tp(op, pp.values[zp], Zp) : !Zp(op, pp.values[zp])) return pp.values[zp] = op, 1
            }
            return 0
          },
          reconfigure: (pp, op) => {
            let Dp, ap = op.config.address[Tp];
            if (null != ap) {
              let Tp = bo(op, ap);
              if (this.dependencies.every((gp => gp instanceof Qp ? op.facet(gp) === pp.facet(gp) : !(gp instanceof Np) || op.field(gp, !1) == pp.field(gp, !1))) || (Op ? tp(Dp = gp(pp), Tp, Zp) : Zp(Dp = gp(pp), Tp))) return pp.values[zp] = Tp, 0
            } else Dp = gp(pp);
            return pp.values[zp] = Dp, 1
          }
        }
      }
    }

    function tp(pp, op, gp) {
      if (pp.length != op.length) return !1;
      for (let Zp = 0; Zp < pp.length; Zp++)
        if (!gp(pp[Zp], op[Zp])) return !1;
      return !0
    }

    function ep(pp, op) {
      let gp = !1;
      for (let Zp of op) 1 & Io(pp, Zp) && (gp = !0);
      return gp
    }

    function fp(pp, op, gp) {
      let Zp = gp.map((op => pp[op.id])),
        Tp = gp.map((pp => pp.type)),
        zp = Zp.filter((pp => !(1 & pp))),
        Op = pp[op.id] >> 1;

      function Dp(pp) {
        let gp = [];
        for (let op = 0; op < Zp.length; op++) {
          let zp = bo(pp, Zp[op]);
          if (2 == Tp[op])
            for (let pp of zp) gp.push(pp);
          else gp.push(zp)
        }
        return op.combine(gp)
      }
      return {
        create(pp) {
          for (let op of Zp) Io(pp, op);
          return pp.values[Op] = Dp(pp), 1
        },
        update(pp, gp) {
          if (!ep(pp, zp)) return 0;
          let Zp = Dp(pp);
          return op.compare(Zp, pp.values[Op]) ? 0 : (pp.values[Op] = Zp, 1)
        },
        reconfigure(pp, Tp) {
          let zp = ep(pp, Zp),
            ap = Tp.config.facets[op.id],
            Bp = Tp.facet(op);
          if (ap && !zp && Ep(gp, ap)) return pp.values[Op] = Bp, 0;
          let Ip = Dp(pp);
          return op.compare(Ip, Bp) ? (pp.values[Op] = Bp, 0) : (pp.values[Op] = Ip, 1)
        }
      }
    }
    const Kp = Qp.define({
      static: !0
    });
    class Np {
      constructor(pp, op, gp, Zp, Tp) {
        this.id = pp, this.createF = op, this.updateF = gp, this.compareF = Zp, this.spec = Tp, this.provides = void 0
      }
      static define(pp) {
        let op = new Np(xp++, pp.create, pp.update, pp.compare || ((pp, op) => pp === op), pp);
        return pp.provide && (op.provides = pp.provide(op)), op
      }
      create(pp) {
        let op = pp.facet(Kp).find((pp => pp.field == this));
        return ((null === op || void 0 === op ? void 0 : op.create) || this.createF)(pp)
      }
      slot(pp) {
        let op = pp[this.id] >> 1;
        return {
          create: pp => (pp.values[op] = this.create(pp), 1),
          update: (pp, gp) => {
            let Zp = pp.values[op],
              Tp = this.updateF(Zp, gp);
            return this.compareF(Zp, Tp) ? 0 : (pp.values[op] = Tp, 1)
          },
          reconfigure: (pp, gp) => {
            let Zp, Tp = pp.facet(Kp),
              zp = gp.facet(Kp);
            return (Zp = Tp.find((pp => pp.field == this))) && Zp != zp.find((pp => pp.field == this)) ? (pp.values[op] = Zp.create(pp), 1) : null != gp.config.address[this.id] ? (pp.values[op] = gp.field(this), 0) : (pp.values[op] = this.create(pp), 1)
          }
        }
      }
      init(pp) {
        return [this, Kp.of({
          field: this,
          create: pp
        })]
      }
      get extension() {
        return this
      }
    }
    const po = 4,
      oo = 3,
      go = 2,
      Zo = 1;

    function To(pp) {
      return op => new Oo(op, pp)
    }
    const zo = {
      highest: To(0),
      high: To(Zo),
      default: To(go),
      low: To(oo),
      lowest: To(po)
    };
    class Oo {
      constructor(pp, op) {
        this.inner = pp, this.prec = op
      }
    }
    class Do {
      of(pp) {
        return new ao(this, pp)
      }
      reconfigure(pp) {
        return Do.reconfigure.of({
          compartment: this,
          extension: pp
        })
      }
      get(pp) {
        return pp.config.compartments.get(this)
      }
    }
    class ao {
      constructor(pp, op) {
        this.compartment = pp, this.inner = op
      }
    }
    class Bo {
      constructor(pp, op, gp, Zp, Tp, zp) {
        for (this.base = pp, this.compartments = op, this.dynamicSlots = gp, this.address = Zp, this.staticValues = Tp, this.facets = zp, this.statusTemplate = []; this.statusTemplate.length < gp.length;) this.statusTemplate.push(0)
      }
      staticFacet(pp) {
        let op = this.address[pp.id];
        return null == op ? pp.default : this.staticValues[op >> 1]
      }
      static resolve(pp, op, gp) {
        let Zp = [],
          Tp = Object.create(null),
          zp = new Map;
        for (let lp of function(pp, op, gp) {
            let Zp = [
                [],
                [],
                [],
                [],
                []
              ],
              Tp = new Map;

            function zp(pp, Op) {
              let Dp = Tp.get(pp);
              if (null != Dp) {
                if (Dp <= Op) return;
                let op = Zp[Dp].indexOf(pp);
                op > -1 && Zp[Dp].splice(op, 1), pp instanceof ao && gp.delete(pp.compartment)
              }
              if (Tp.set(pp, Op), Array.isArray(pp))
                for (let op of pp) zp(op, Op);
              else if (pp instanceof ao) {
                if (gp.has(pp.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let Zp = op.get(pp.compartment) || pp.inner;
                gp.set(pp.compartment, Zp), zp(Zp, Op)
              } else if (pp instanceof Oo) zp(pp.inner, pp.prec);
              else if (pp instanceof Np) Zp[Op].push(pp), pp.provides && zp(pp.provides, Op);
              else if (pp instanceof hp) Zp[Op].push(pp), pp.facet.extensions && zp(pp.facet.extensions, go);
              else {
                let op = pp.extension;
                if (!op) throw new Error(`Unrecognized extension value in extension set (${pp}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                zp(op, Op)
              }
            }
            return zp(pp, go), Zp.reduce(((pp, op) => pp.concat(op)))
          }(pp, op, zp)) lp instanceof Np ? Zp.push(lp) : (Tp[lp.facet.id] || (Tp[lp.facet.id] = [])).push(lp);
        let Op = Object.create(null),
          Dp = [],
          ap = [];
        for (let lp of Zp) Op[lp.id] = ap.length << 1, ap.push((pp => lp.slot(pp)));
        let Bp = null === gp || void 0 === gp ? void 0 : gp.config.facets;
        for (let lp in Tp) {
          let pp = Tp[lp],
            op = pp[0].facet,
            Zp = Bp && Bp[lp] || [];
          if (pp.every((pp => 0 == pp.type)))
            if (Op[op.id] = Dp.length << 1 | 1, Ep(Zp, pp)) Dp.push(gp.facet(op));
            else {
              let Zp = op.combine(pp.map((pp => pp.value)));
              Dp.push(gp && op.compare(Zp, gp.facet(op)) ? gp.facet(op) : Zp)
            }
          else {
            for (let op of pp) 0 == op.type ? (Op[op.id] = Dp.length << 1 | 1, Dp.push(op.value)) : (Op[op.id] = ap.length << 1, ap.push((pp => op.dynamicSlot(pp))));
            Op[op.id] = ap.length << 1, ap.push((gp => fp(gp, op, pp)))
          }
        }
        let Ip = ap.map((pp => pp(Op)));
        return new Bo(pp, zp, Ip, Op, Dp, Tp)
      }
    }

    function Io(pp, op) {
      if (1 & op) return 2;
      let gp = op >> 1,
        Zp = pp.status[gp];
      if (4 == Zp) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & Zp) return Zp;
      pp.status[gp] = 4;
      let Tp = pp.computeSlot(pp, pp.config.dynamicSlots[gp]);
      return pp.status[gp] = 2 | Tp
    }

    function bo(pp, op) {
      return 1 & op ? pp.config.staticValues[op >> 1] : pp.values[op >> 1]
    }
    const jo = Qp.define(),
      qo = Qp.define({
        combine: pp => pp.some((pp => pp)),
        static: !0
      }),
      Co = Qp.define({
        combine: pp => pp.length ? pp[0] : void 0,
        static: !0
      }),
      io = Qp.define(),
      Uo = Qp.define(),
      ro = Qp.define(),
      Vo = Qp.define({
        combine: pp => !!pp.length && pp[0]
      });
    class vo {
      constructor(pp, op) {
        this.type = pp, this.value = op
      }
      static define() {
        return new So
      }
    }
    class So {
      of(pp) {
        return new vo(this, pp)
      }
    }
    class Ro {
      constructor(pp) {
        this.map = pp
      }
      of(pp) {
        return new Fo(this, pp)
      }
    }
    class Fo {
      constructor(pp, op) {
        this.type = pp, this.value = op
      }
      map(pp) {
        let op = this.type.map(this.value, pp);
        return void 0 === op ? void 0 : op == this.value ? this : new Fo(this.type, op)
      }
      is(pp) {
        return this.type == pp
      }
      static define() {
        return new Ro((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (pp => pp))
      }
      static mapEffects(pp, op) {
        if (!pp.length) return pp;
        let gp = [];
        for (let Zp of pp) {
          let pp = Zp.map(op);
          pp && gp.push(pp)
        }
        return gp
      }
    }
    Fo.reconfigure = Fo.define(), Fo.appendConfig = Fo.define();
    class Ao {
      constructor(pp, op, gp, Zp, Tp, zp) {
        this.startState = pp, this.changes = op, this.selection = gp, this.effects = Zp, this.annotations = Tp, this.scrollIntoView = zp, this._doc = null, this._state = null, gp && Yp(gp, op.newLength), Tp.some((pp => pp.type == Ao.time)) || (this.annotations = Tp.concat(Ao.time.of(Date.now())))
      }
      static create(pp, op, gp, Zp, Tp, zp) {
        return new Ao(pp, op, gp, Zp, Tp, zp)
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
      annotation(pp) {
        for (let op of this.annotations)
          if (op.type == pp) return op.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(pp) {
        let op = this.annotation(Ao.userEvent);
        return !(!op || !(op == pp || op.length > pp.length && op.slice(0, pp.length) == pp && "." == op[pp.length]))
      }
    }

    function yo(pp, op) {
      let gp = [];
      for (let Zp = 0, Tp = 0;;) {
        let zp, Op;
        if (Zp < pp.length && (Tp == op.length || op[Tp] >= pp[Zp])) zp = pp[Zp++], Op = pp[Zp++];
        else {
          if (!(Tp < op.length)) return gp;
          zp = op[Tp++], Op = op[Tp++]
        }!gp.length || gp[gp.length - 1] < zp ? gp.push(zp, Op) : gp[gp.length - 1] < Op && (gp[gp.length - 1] = Op)
      }
    }

    function so(pp, op, gp) {
      var Zp;
      let Tp, zp, Op;
      return gp ? (Tp = op.changes, zp = np.empty(op.changes.length), Op = pp.changes.compose(op.changes)) : (Tp = op.changes.map(pp.changes), zp = pp.changes.mapDesc(op.changes, !0), Op = pp.changes.compose(Tp)), {
        changes: Op,
        selection: op.selection ? op.selection.map(zp) : null === (Zp = pp.selection) || void 0 === Zp ? void 0 : Zp.map(Tp),
        effects: Fo.mapEffects(pp.effects, Tp).concat(Fo.mapEffects(op.effects, zp)),
        annotations: pp.annotations.length ? pp.annotations.concat(op.annotations) : op.annotations,
        scrollIntoView: pp.scrollIntoView || op.scrollIntoView
      }
    }

    function Jo(pp, op, gp) {
      let Zp = op.selection,
        Tp = Mo(op.annotations);
      return op.userEvent && (Tp = Tp.concat(Ao.userEvent.of(op.userEvent))), {
        changes: op.changes instanceof np ? op.changes : np.of(op.changes || [], gp, pp.facet(Co)),
        selection: Zp && (Zp instanceof Hp ? Zp : Hp.single(Zp.anchor, Zp.head)),
        effects: Mo(op.effects),
        annotations: Tp,
        scrollIntoView: !!op.scrollIntoView
      }
    }

    function Lo(pp, op, gp) {
      let Zp = Jo(pp, op.length ? op[0] : {}, pp.doc.length);
      op.length && !1 === op[0].filter && (gp = !1);
      for (let zp = 1; zp < op.length; zp++) {
        !1 === op[zp].filter && (gp = !1);
        let Tp = !!op[zp].sequential;
        Zp = so(Zp, Jo(pp, op[zp], Tp ? Zp.changes.newLength : pp.doc.length), Tp)
      }
      let Tp = Ao.create(pp, Zp.changes, Zp.selection, Zp.effects, Zp.annotations, Zp.scrollIntoView);
      return function(pp) {
        let op = pp.startState,
          gp = op.facet(ro),
          Zp = pp;
        for (let Tp = gp.length - 1; Tp >= 0; Tp--) {
          let zp = gp[Tp](pp);
          zp && Object.keys(zp).length && (Zp = so(Zp, Jo(op, zp, pp.changes.newLength), !0))
        }
        return Zp == pp ? pp : Ao.create(op, pp.changes, pp.selection, Zp.effects, Zp.annotations, Zp.scrollIntoView)
      }(gp ? function(pp) {
        let op = pp.startState,
          gp = !0;
        for (let Tp of op.facet(io)) {
          let op = Tp(pp);
          if (!1 === op) {
            gp = !1;
            break
          }
          Array.isArray(op) && (gp = !0 === gp ? op : yo(gp, op))
        }
        if (!0 !== gp) {
          let Zp, Tp;
          if (!1 === gp) Tp = pp.changes.invertedDesc, Zp = np.empty(op.doc.length);
          else {
            let op = pp.changes.filter(gp);
            Zp = op.changes, Tp = op.filtered.mapDesc(op.changes).invertedDesc
          }
          pp = Ao.create(op, Zp, pp.selection && pp.selection.map(Tp), Fo.mapEffects(pp.effects, Tp), pp.annotations, pp.scrollIntoView)
        }
        let Zp = op.facet(Uo);
        for (let Tp = Zp.length - 1; Tp >= 0; Tp--) {
          let gp = Zp[Tp](pp);
          pp = gp instanceof Ao ? gp : Array.isArray(gp) && 1 == gp.length && gp[0] instanceof Ao ? gp[0] : Lo(op, Mo(gp), !1)
        }
        return pp
      }(Tp) : Tp)
    }
    Ao.time = vo.define(), Ao.userEvent = vo.define(), Ao.addToHistory = vo.define(), Ao.remote = vo.define();
    const ko = [];

    function Mo(pp) {
      return null == pp ? ko : Array.isArray(pp) ? pp : [pp]
    }
    var no = function(pp) {
      return pp[pp.Word = 0] = "Word", pp[pp.Space = 1] = "Space", pp[pp.Other = 2] = "Other", pp
    }(no || (no = {}));
    const Xo = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let mo;
    try {
      mo = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (zg) {}

    function Wo(pp) {
      return op => {
        if (!/\S/.test(op)) return no.Space;
        if (function(pp) {
            if (mo) return mo.test(pp);
            for (let op = 0; op < pp.length; op++) {
              let gp = pp[op];
              if (/\w/.test(gp) || gp > "\x80" && (gp.toUpperCase() != gp.toLowerCase() || Xo.test(gp))) return !0
            }
            return !1
          }(op)) return no.Word;
        for (let gp = 0; gp < pp.length; gp++)
          if (op.indexOf(pp[gp]) > -1) return no.Word;
        return no.Other
      }
    }
    class co {
      constructor(pp, op, gp, Zp, Tp, zp) {
        this.config = pp, this.doc = op, this.selection = gp, this.values = Zp, this.status = pp.statusTemplate.slice(), this.computeSlot = Tp, zp && (zp._state = this);
        for (let Op = 0; Op < this.config.dynamicSlots.length; Op++) Io(this, Op << 1);
        this.computeSlot = null
      }
      field(pp) {
        let op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          gp = this.config.address[pp.id];
        if (null != gp) return Io(this, gp), bo(this, gp);
        if (op) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
        return Lo(this, op, !0)
      }
      applyTransaction(pp) {
        let op, gp = this.config,
          {
            base: Zp,
            compartments: Tp
          } = gp;
        for (let Op of pp.effects) Op.is(Do.reconfigure) ? (gp && (Tp = new Map, gp.compartments.forEach(((pp, op) => Tp.set(op, pp))), gp = null), Tp.set(Op.value.compartment, Op.value.extension)) : Op.is(Fo.reconfigure) ? (gp = null, Zp = Op.value) : Op.is(Fo.appendConfig) && (gp = null, Zp = Mo(Zp).concat(Op.value));
        if (gp) op = pp.startState.values.slice();
        else {
          gp = Bo.resolve(Zp, Tp, this), op = new co(gp, this.doc, this.selection, gp.dynamicSlots.map((() => null)), ((pp, op) => op.reconfigure(pp, this)), null).values
        }
        let zp = pp.startState.facet(qo) ? pp.newSelection : pp.newSelection.asSingle();
        new co(gp, pp.newDoc, zp, op, ((op, gp) => gp.update(op, pp)), pp)
      }
      replaceSelection(pp) {
        return "string" == typeof pp && (pp = this.toText(pp)), this.changeByRange((op => ({
          changes: {
            from: op.from,
            to: op.to,
            insert: pp
          },
          range: Hp.cursor(op.from + pp.length)
        })))
      }
      changeByRange(pp) {
        let op = this.selection,
          gp = pp(op.tl[0]),
          Zp = this.changes(gp.changes),
          Tp = [gp.range],
          zp = Mo(gp.effects);
        for (let Op = 1; Op < op.tl.length; Op++) {
          let gp = pp(op.tl[Op]),
            Dp = this.changes(gp.changes),
            ap = Dp.map(Zp);
          for (let pp = 0; pp < Op; pp++) Tp[pp] = Tp[pp].map(ap);
          let Bp = Zp.mapDesc(Dp, !0);
          Tp.push(gp.range.map(Bp)), Zp = Zp.compose(ap), zp = Fo.mapEffects(zp, ap).concat(Fo.mapEffects(Mo(gp.effects), Bp))
        }
        return {
          changes: Zp,
          selection: Hp.create(Tp, op.mainIndex),
          effects: zp
        }
      }
      changes() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return pp instanceof np ? pp : np.of(pp, this.doc.length, this.facet(co.lineSeparator))
      }
      toText(pp) {
        return Cp.of(pp.split(this.facet(co.lineSeparator) || Lp))
      }
      sliceDoc() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(pp, op, this.lineBreak)
      }
      facet(pp) {
        let op = this.config.address[pp.id];
        return null == op ? pp.default : (Io(this, op), bo(this, op))
      }
      toJSON(pp) {
        let op = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (pp)
          for (let gp in pp) {
            let Zp = pp[gp];
            Zp instanceof Np && null != this.config.address[Zp.id] && (op[gp] = Zp.spec.toJSON(this.field(pp[gp]), this))
          }
        return op
      }
      static fromJSON(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          gp = arguments.length > 2 ? arguments[2] : void 0;
        if (!pp || "string" != typeof pp.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let Zp = [];
        if (gp)
          for (let Tp in gp)
            if (Object.prototype.hasOwnProperty.call(pp, Tp)) {
              let op = gp[Tp],
                zp = pp[Tp];
              Zp.push(op.init((pp => op.spec.fromJSON(zp, pp))))
            } return co.create({
          doc: pp.doc,
          selection: Hp.fromJSON(pp.selection),
          extensions: op.extensions ? Zp.concat([op.extensions]) : Zp
        })
      }
      static create() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          op = Bo.resolve(pp.extensions || [], new Map),
          gp = pp.doc instanceof Cp ? pp.doc : Cp.of((pp.doc || "").split(op.staticFacet(co.lineSeparator) || Lp)),
          Zp = pp.selection ? pp.selection instanceof Hp ? pp.selection : Hp.single(pp.selection.anchor, pp.selection.head) : Hp.single(0);
        return Yp(Zp, gp.length), op.staticFacet(qo) || (Zp = Zp.asSingle()), new co(op, gp, Zp, op.dynamicSlots.map((() => null)), ((pp, op) => op.create(pp)), null)
      }
      get tabSize() {
        return this.facet(co.tabSize)
      }
      get lineBreak() {
        return this.facet(co.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(Vo)
      }
      phrase(pp) {
        for (var op = arguments.length, gp = new Array(op > 1 ? op - 1 : 0), Zp = 1; Zp < op; Zp++) gp[Zp - 1] = arguments[Zp];
        for (let Tp of this.facet(co.phrases))
          if (Object.prototype.hasOwnProperty.call(Tp, pp)) {
            pp = Tp[pp];
            break
          } return gp.length && (pp = pp.replace(/\$(\$|\d*)/g, ((pp, op) => {
          if ("$" == op) return "$";
          let Zp = +(op || 1);
          return !Zp || Zp > gp.length ? pp : gp[Zp - 1]
        }))), pp
      }
      languageDataAt(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          Zp = [];
        for (let Tp of this.facet(jo))
          for (let zp of Tp(this, op, gp)) Object.prototype.hasOwnProperty.call(zp, pp) && Zp.push(zp[pp]);
        return Zp
      }
      charCategorizer(pp) {
        let op = this.languageDataAt("wordChars", pp);
        return Wo(op.length ? op[0] : "")
      }
      wordAt(pp) {
        let {
          text: op,
          from: gp,
          length: Zp
        } = this.doc.lineAt(pp), Tp = this.charCategorizer(pp), zp = pp - gp, Op = pp - gp;
        for (; zp > 0;) {
          let pp = Ap(op, zp, !1);
          if (Tp(op.slice(pp, zp)) != no.Word) break;
          zp = pp
        }
        for (; Op < Zp;) {
          let pp = Ap(op, Op);
          if (Tp(op.slice(Op, pp)) != no.Word) break;
          Op = pp
        }
        return zp == Op ? null : Hp.range(zp + gp, Op + gp)
      }
    }

    function Go(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        Zp = {};
      for (let Tp of pp)
        for (let pp of Object.keys(Tp)) {
          let op = Tp[pp],
            zp = Zp[pp];
          if (void 0 === zp) Zp[pp] = op;
          else if (zp === op || void 0 === op);
          else {
            if (!Object.hasOwnProperty.call(gp, pp)) throw new Error("Config merge conflict for field " + pp);
            Zp[pp] = gp[pp](zp, op)
          }
        }
      for (let Tp in op) void 0 === Zp[Tp] && (Zp[Tp] = op[Tp]);
      return Zp
    }
    co.allowMultipleSelections = qo, co.tabSize = Qp.define({
      combine: pp => pp.length ? pp[0] : 4
    }), co.lineSeparator = Co, co.readOnly = Vo, co.phrases = Qp.define({
      compare(pp, op) {
        let gp = Object.keys(pp),
          Zp = Object.keys(op);
        return gp.length == Zp.length && gp.every((gp => pp[gp] == op[gp]))
      }
    }), co.languageData = jo, co.changeFilter = io, co.transactionFilter = Uo, co.transactionExtender = ro, Do.reconfigure = Fo.define();
    class wo {
      eq(pp) {
        return this == pp
      }
      range(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pp;
        return Ho.create(pp, op, this)
      }
    }

    function Po(pp, op) {
      return pp == op || pp.constructor == op.constructor && pp.eq(op)
    }
    wo.prototype.startSide = wo.prototype.endSide = 0, wo.prototype.point = !1, wo.prototype.mapMode = kp.TrackDel;
    class Ho {
      constructor(pp, op, gp) {
        this.from = pp, this.to = op, this.value = gp
      }
      static create(pp, op, gp) {
        return new Ho(pp, op, gp)
      }
    }

    function uo(pp, op) {
      return pp.from - op.from || pp.value.startSide - op.value.startSide
    }
    class Yo {
      constructor(pp, op, gp, Zp) {
        this.from = pp, this.to = op, this.value = gp, this.agp = Zp
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(pp, op, gp) {
        let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Tp = gp ? this.to : this.from;
        for (let zp = Zp, Op = Tp.length;;) {
          if (zp == Op) return zp;
          let Zp = zp + Op >> 1,
            Dp = Tp[Zp] - pp || (gp ? this.value[Zp].endSide : this.value[Zp].startSide) - op;
          if (Zp == zp) return Dp >= 0 ? zp : Op;
          Dp >= 0 ? Op = Zp : zp = Zp + 1
        }
      }
      between(pp, op, gp, Zp) {
        for (let Tp = this.findIndex(op, -1e9, !0), zp = this.findIndex(gp, 1e9, !1, Tp); Tp < zp; Tp++)
          if (!1 === Zp(this.from[Tp] + pp, this.to[Tp] + pp, this.value[Tp])) return !1
      }
      map(pp, op) {
        let gp = [],
          Zp = [],
          Tp = [],
          zp = -1,
          Op = -1;
        for (let Dp = 0; Dp < this.value.length; Dp++) {
          let ap, Bp, Ip = this.value[Dp],
            lp = this.from[Dp] + pp,
            bp = this.to[Dp] + pp;
          if (lp == bp) {
            let pp = op.mapPos(lp, Ip.startSide, Ip.mapMode);
            if (null == pp) continue;
            if (ap = Bp = pp, Ip.startSide != Ip.endSide && (Bp = op.mapPos(lp, Ip.endSide), Bp < ap)) continue
          } else if (ap = op.mapPos(lp, Ip.startSide), Bp = op.mapPos(bp, Ip.endSide), ap > Bp || ap == Bp && Ip.startSide > 0 && Ip.endSide <= 0) continue;
          (Bp - ap || Ip.endSide - Ip.startSide) < 0 || (zp < 0 && (zp = ap), Ip.point && (Op = Math.max(Op, Bp - ap)), gp.push(Ip), Zp.push(ap - zp), Tp.push(Bp - zp))
        }
        return {
          mapped: gp.length ? new Yo(Zp, Tp, gp, Op) : null,
          pos: zp
        }
      }
    }
    class xo {
      constructor(pp, op, gp, Zp) {
        this.chunkPos = pp, this.chunk = op, this.nextLayer = gp, this.agp = Zp
      }
      static create(pp, op, gp, Zp) {
        return new xo(pp, op, gp, Zp)
      }
      get length() {
        let pp = this.chunk.length - 1;
        return pp < 0 ? 0 : Math.max(this.chunkEnd(pp), this.nextLayer.length)
      }
      get size() {
        if (this.isEmpty) return 0;
        let pp = this.nextLayer.size;
        for (let op of this.chunk) pp += op.value.length;
        return pp
      }
      chunkEnd(pp) {
        return this.chunkPos[pp] + this.chunk[pp].length
      }
      update(pp) {
        let {
          add: op = [],
          sort: gp = !1,
          filterFrom: Zp = 0,
          filterTo: Tp = this.length
        } = pp, zp = pp.filter;
        if (0 == op.length && !zp) return this;
        if (gp && (op = op.slice().sort(uo)), this.isEmpty) return op.length ? xo.of(op) : this;
        let Op = new ho(this, null, -1).goto(0),
          Dp = 0,
          ap = [],
          Bp = new Qo;
        for (; Op.value || Dp < op.length;)
          if (Dp < op.length && (Op.from - op[Dp].from || Op.startSide - op[Dp].value.startSide) >= 0) {
            let pp = op[Dp++];
            Bp.addInner(pp.from, pp.to, pp.value) || ap.push(pp)
          } else 1 == Op.rangeIndex && Op.chunkIndex < this.chunk.length && (Dp == op.length || this.chunkEnd(Op.chunkIndex) < op[Dp].from) && (!zp || Zp > this.chunkEnd(Op.chunkIndex) || Tp < this.chunkPos[Op.chunkIndex]) && Bp.addChunk(this.chunkPos[Op.chunkIndex], this.chunk[Op.chunkIndex]) ? Op.nextChunk() : ((!zp || Zp > Op.to || Tp < Op.from || zp(Op.from, Op.to, Op.value)) && (Bp.addInner(Op.from, Op.to, Op.value) || ap.push(Ho.create(Op.from, Op.to, Op.value))), Op.next());
        return Bp.finishInner(this.nextLayer.isEmpty && !ap.length ? xo.empty : this.nextLayer.update({
          add: ap,
          filter: zp,
          filterFrom: Zp,
          filterTo: Tp
        }))
      }
      map(pp) {
        if (pp.empty || this.isEmpty) return this;
        let op = [],
          gp = [],
          Zp = -1;
        for (let zp = 0; zp < this.chunk.length; zp++) {
          let Tp = this.chunkPos[zp],
            Op = this.chunk[zp],
            Dp = pp.touchesRange(Tp, Tp + Op.length);
          if (!1 === Dp) Zp = Math.max(Zp, Op.agp), op.push(Op), gp.push(pp.mapPos(Tp));
          else if (!0 === Dp) {
            let {
              mapped: zp,
              pos: Dp
            } = Op.map(Tp, pp);
            zp && (Zp = Math.max(Zp, zp.agp), op.push(zp), gp.push(Dp))
          }
        }
        let Tp = this.nextLayer.map(pp);
        return 0 == op.length ? Tp : new xo(gp, op, Tp || xo.empty, Zp)
      }
      between(pp, op, gp) {
        if (!this.isEmpty) {
          for (let Zp = 0; Zp < this.chunk.length; Zp++) {
            let Tp = this.chunkPos[Zp],
              zp = this.chunk[Zp];
            if (op >= Tp && pp <= Tp + zp.length && !1 === zp.between(Tp, pp - Tp, op - Tp, gp)) return
          }
          this.nextLayer.between(pp, op, gp)
        }
      }
      iter() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return to.from([this]).goto(pp)
      }
      get isEmpty() {
        return this.nextLayer == this
      }
      static iter(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return to.from(pp).goto(op)
      }
      static compare(pp, op, gp, Zp) {
        let Tp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          zp = pp.filter((pp => pp.agp > 0 || !pp.isEmpty && pp.agp >= Tp)),
          Op = op.filter((pp => pp.agp > 0 || !pp.isEmpty && pp.agp >= Tp)),
          Dp = Eo(zp, Op, gp),
          ap = new fo(zp, Dp, Tp),
          Bp = new fo(Op, Dp, Tp);
        gp.iterGaps(((pp, op, gp) => Ko(ap, pp, Bp, op, gp, Zp))), gp.empty && 0 == gp.length && Ko(ap, 0, Bp, 0, 0, Zp)
      }
      static eq(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Zp = arguments.length > 3 ? arguments[3] : void 0;
        null == Zp && (Zp = 999999999);
        let Tp = pp.filter((pp => !pp.isEmpty && op.indexOf(pp) < 0)),
          zp = op.filter((op => !op.isEmpty && pp.indexOf(op) < 0));
        if (Tp.length != zp.length) return !1;
        if (!Tp.length) return !0;
        let Op = Eo(Tp, zp),
          Dp = new fo(Tp, Op, 0).goto(gp),
          ap = new fo(zp, Op, 0).goto(gp);
        for (;;) {
          if (Dp.to != ap.to || !No(Dp.active, ap.active) || Dp.point && (!ap.point || !Po(Dp.point, ap.point))) return !1;
          if (Dp.to > Zp) return !0;
          Dp.next(), ap.next()
        }
      }
      static spans(pp, op, gp, Zp) {
        let Tp = new fo(pp, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(op),
          zp = op,
          Op = Tp.openStart;
        for (;;) {
          let pp = Math.min(Tp.to, gp);
          if (Tp.point) {
            let gp = Tp.activeForPoint(Tp.to),
              Dp = Tp.pointFrom < op ? gp.length + 1 : Tp.point.startSide < 0 ? gp.length : Math.min(gp.length, Op);
            Zp.point(zp, pp, Tp.point, gp, Dp, Tp.pointRank), Op = Math.min(Tp.openEnd(pp), gp.length)
          } else pp > zp && (Zp.span(zp, pp, Tp.active, Op), Op = Tp.openEnd(pp));
          if (Tp.to > gp) return Op + (Tp.point && Tp.to > gp ? 1 : 0);
          zp = Tp.to, Tp.next()
        }
      }
      static of (pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gp = new Qo;
        for (let Zp of pp instanceof Ho ? [pp] : op ? function(pp) {
            if (pp.length > 1)
              for (let op = pp[0], gp = 1; gp < pp.length; gp++) {
                let Zp = pp[gp];
                if (uo(op, Zp) > 0) return pp.slice().sort(uo);
                op = Zp
              }
            return pp
          }(pp) : pp) gp.add(Zp.from, Zp.to, Zp.value);
        return gp.finish()
      }
      static join(pp) {
        if (!pp.length) return xo.empty;
        let op = pp[pp.length - 1];
        for (let gp = pp.length - 2; gp >= 0; gp--)
          for (let Zp = pp[gp]; Zp != xo.empty; Zp = Zp.nextLayer) op = new xo(Zp.chunkPos, Zp.chunk, op, Math.max(Zp.agp, op.agp));
        return op
      }
    }
    xo.empty = new xo([], [], null, -1), xo.empty.nextLayer = xo.empty;
    class Qo {
      finishChunk(pp) {
        this.chunks.push(new Yo(this.from, this.to, this.value, this.agp)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.agp), this.agp = -1, pp && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.agp = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(pp, op, gp) {
        this.addInner(pp, op, gp) || (this.nextLayer || (this.nextLayer = new Qo)).add(pp, op, gp)
      }
      addInner(pp, op, gp) {
        let Zp = pp - this.lastTo || gp.startSide - this.last.endSide;
        if (Zp <= 0 && (pp - this.lastFrom || gp.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(Zp < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = pp), this.from.push(pp - this.chunkStart), this.to.push(op - this.chunkStart), this.last = gp, this.lastFrom = pp, this.lastTo = op, this.value.push(gp), gp.point && (this.agp = Math.max(this.agp, op - pp)), !0)
      }
      addChunk(pp, op) {
        if ((pp - this.lastTo || op.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, op.agp), this.chunks.push(op), this.chunkPos.push(pp);
        let gp = op.value.length - 1;
        return this.last = op.value[gp], this.lastFrom = op.from[gp] + pp, this.lastTo = op.to[gp] + pp, !0
      }
      finish() {
        return this.finishInner(xo.empty)
      }
      finishInner(pp) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return pp;
        let op = xo.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(pp) : pp, this.setMaxPoint);
        return this.from = null, op
      }
    }

    function Eo(pp, op, gp) {
      let Zp = new Map;
      for (let zp of pp)
        for (let pp = 0; pp < zp.chunk.length; pp++) zp.chunk[pp].agp <= 0 && Zp.set(zp.chunk[pp], zp.chunkPos[pp]);
      let Tp = new Set;
      for (let zp of op)
        for (let pp = 0; pp < zp.chunk.length; pp++) {
          let op = Zp.get(zp.chunk[pp]);
          null == op || (gp ? gp.mapPos(op) : op) != zp.chunkPos[pp] || (null === gp || void 0 === gp ? void 0 : gp.touchesRange(op, op + zp.chunk[pp].length)) || Tp.add(zp.chunk[pp])
        }
      return Tp
    }
    class ho {
      constructor(pp, op, gp) {
        let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = pp, this.skip = op, this.Bgp = gp, this.rank = Zp
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(pp, op, !1), this
      }
      gotoInner(pp, op, gp) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let op = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(op) || this.layer.chunkEnd(this.chunkIndex) < pp || op.agp < this.Bgp)) break;
          this.chunkIndex++, gp = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let Zp = this.layer.chunk[this.chunkIndex].findIndex(pp - this.layer.chunkPos[this.chunkIndex], op, !0);
          (!gp || this.rangeIndex < Zp) && this.setRangeIndex(Zp)
        }
        this.next()
      }
      forward(pp, op) {
        (this.to - pp || this.endSide - op) < 0 && this.gotoInner(pp, op, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let pp = this.layer.chunkPos[this.chunkIndex],
              op = this.layer.chunk[this.chunkIndex],
              gp = pp + op.from[this.rangeIndex];
            if (this.from = gp, this.to = pp + op.to[this.rangeIndex], this.value = op.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.Bgp < 0 || this.value.point && this.to - this.from >= this.Bgp) break
          }
        }
      }
      setRangeIndex(pp) {
        if (pp == this.layer.chunk[this.chunkIndex].value.length) {
          if (this.chunkIndex++, this.skip)
            for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
          this.rangeIndex = 0
        } else this.rangeIndex = pp
      }
      nextChunk() {
        this.chunkIndex++, this.rangeIndex = 0, this.next()
      }
      compare(pp) {
        return this.from - pp.from || this.startSide - pp.startSide || this.rank - pp.rank || this.to - pp.to || this.endSide - pp.endSide
      }
    }
    class to {
      constructor(pp) {
        this.heap = pp
      }
      static from(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          Zp = [];
        for (let Tp = 0; Tp < pp.length; Tp++)
          for (let zp = pp[Tp]; !zp.isEmpty; zp = zp.nextLayer) zp.agp >= gp && Zp.push(new ho(zp, op, gp, Tp));
        return 1 == Zp.length ? Zp[0] : new to(Zp)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let gp of this.heap) gp.goto(pp, op);
        for (let gp = this.heap.length >> 1; gp >= 0; gp--) eo(this.heap, gp);
        return this.next(), this
      }
      forward(pp, op) {
        for (let gp of this.heap) gp.forward(pp, op);
        for (let gp = this.heap.length >> 1; gp >= 0; gp--) eo(this.heap, gp);
        (this.to - pp || this.value.endSide - op) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let pp = this.heap[0];
          this.from = pp.from, this.to = pp.to, this.value = pp.value, this.rank = pp.rank, pp.value && pp.next(), eo(this.heap, 0)
        }
      }
    }

    function eo(pp, op) {
      for (let gp = pp[op];;) {
        let Zp = 1 + (op << 1);
        if (Zp >= pp.length) break;
        let Tp = pp[Zp];
        if (Zp + 1 < pp.length && Tp.compare(pp[Zp + 1]) >= 0 && (Tp = pp[Zp + 1], Zp++), gp.compare(Tp) < 0) break;
        pp[Zp] = gp, pp[op] = Tp, op = Zp
      }
    }
    class fo {
      constructor(pp, op, gp) {
        this.Bgp = gp, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = to.from(pp, op, gp)
      }
      goto(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(pp, op), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = pp, this.endSide = op, this.openStart = -1, this.next(), this
      }
      forward(pp, op) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - pp || this.active[this.minActive].endSide - op) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(pp, op)
      }
      removeActive(pp) {
        pg(this.active, pp), pg(this.activeTo, pp), pg(this.activeRank, pp), this.minActive = gg(this.active, this.activeTo)
      }
      addActive(pp) {
        let op = 0,
          {
            value: gp,
            to: Zp,
            rank: Tp
          } = this.cursor;
        for (; op < this.activeRank.length && (Tp - this.activeRank[op] || Zp - this.activeTo[op]) > 0;) op++;
        og(this.active, op, gp), og(this.activeTo, op, Zp), og(this.activeRank, op, Tp), pp && og(pp, op, this.cursor.from), this.minActive = gg(this.active, this.activeTo)
      }
      next() {
        let pp = this.to,
          op = this.point;
        this.point = null;
        let gp = this.openStart < 0 ? [] : null;
        for (;;) {
          let Zp = this.minActive;
          if (Zp > -1 && (this.activeTo[Zp] - this.cursor.from || this.active[Zp].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[Zp] > pp) {
              this.to = this.activeTo[Zp], this.endSide = this.active[Zp].endSide;
              break
            }
            this.removeActive(Zp), gp && pg(gp, Zp)
          } else {
            if (!this.cursor.value) {
              this.to = this.endSide = 1e9;
              break
            }
            if (this.cursor.from > pp) {
              this.to = this.cursor.from, this.endSide = this.cursor.startSide;
              break
            } {
              let pp = this.cursor.value;
              if (pp.point) {
                if (!(op && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = pp, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = pp.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(gp), this.cursor.next()
            }
          }
        }
        if (gp) {
          this.openStart = 0;
          for (let op = gp.length - 1; op >= 0 && gp[op] < pp; op--) this.openStart++
        }
      }
      activeForPoint(pp) {
        if (!this.active.length) return this.active;
        let op = [];
        for (let gp = this.active.length - 1; gp >= 0 && !(this.activeRank[gp] < this.pointRank); gp--)(this.activeTo[gp] > pp || this.activeTo[gp] == pp && this.active[gp].endSide >= this.point.endSide) && op.push(this.active[gp]);
        return op.reverse()
      }
      openEnd(pp) {
        let op = 0;
        for (let gp = this.activeTo.length - 1; gp >= 0 && this.activeTo[gp] > pp; gp--) op++;
        return op
      }
    }

    function Ko(pp, op, gp, Zp, Tp, zp) {
      pp.goto(op), gp.goto(Zp);
      let Op = Zp + Tp,
        Dp = Zp,
        ap = Zp - op,
        Bp = !!zp.boundChange;
      for (let Ip = !1;;) {
        let op = pp.to + ap - gp.to,
          Zp = op || pp.endSide - gp.endSide,
          Tp = Zp < 0 ? pp.to + ap : gp.to,
          lp = Math.min(Tp, Op);
        if (pp.point || gp.point ? (pp.point && gp.point && Po(pp.point, gp.point) && No(pp.activeForPoint(pp.to), gp.activeForPoint(gp.to)) || zp.comparePoint(Dp, lp, pp.point, gp.point), Ip = !1) : (Ip && zp.boundChange(Dp), lp > Dp && !No(pp.active, gp.active) && zp.compareRange(Dp, lp, pp.active, gp.active), Bp && lp < Op && (op || pp.openEnd(Tp) != gp.openEnd(Tp)) && (Ip = !0)), Tp > Op) break;
        Dp = Tp, Zp <= 0 && pp.next(), Zp >= 0 && gp.next()
      }
    }

    function No(pp, op) {
      if (pp.length != op.length) return !1;
      for (let gp = 0; gp < pp.length; gp++)
        if (pp[gp] != op[gp] && !Po(pp[gp], op[gp])) return !1;
      return !0
    }

    function pg(pp, op) {
      for (let gp = op, Zp = pp.length - 1; gp < Zp; gp++) pp[gp] = pp[gp + 1];
      pp.pop()
    }

    function og(pp, op, gp) {
      for (let Zp = pp.length - 1; Zp >= op; Zp--) pp[Zp + 1] = pp[Zp];
      pp[op] = gp
    }

    function gg(pp, op) {
      let gp = -1,
        Zp = 1e9;
      for (let Tp = 0; Tp < op.length; Tp++)(op[Tp] - Zp || pp[Tp].endSide - pp[gp].endSide) < 0 && (gp = Tp, Zp = op[Tp]);
      return gp
    }

    function Zg(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pp.length,
        Zp = 0;
      for (let Tp = 0; Tp < gp && Tp < pp.length;) 9 == pp.charCodeAt(Tp) ? (Zp += op - Zp % op, Tp++) : (Zp++, Tp = Ap(pp, Tp));
      return Zp
    }

    function Tg(pp, op, gp, Zp) {
      for (let Tp = 0, zp = 0;;) {
        if (zp >= op) return Tp;
        if (Tp == pp.length) break;
        zp += 9 == pp.charCodeAt(Tp) ? gp - zp % gp : 1, Tp = Ap(pp, Tp)
      }
      return !0 === Zp ? -1 : pp.length
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);