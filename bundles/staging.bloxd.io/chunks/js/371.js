export const id = 371;
export const ids = [371];
export const modules = {
  55385: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => nP,
      f: () => zw,
      ChangeSet: () => Yw,
      i: () => BP,
      j: () => yw,
      n: () => iP,
      p: () => Tw,
      t: () => Bw,
      u: () => uP,
      A: () => RP,
      y: () => OP,
      E: () => xP,
      H: () => AP,
      K: () => bw,
      N: () => Ew,
      Q: () => lP,
      R: () => qw,
      T: () => mw,
      X: () => kP,
      Y: () => PU,
      Z: () => Hw,
      bb: () => UU,
      eb: () => Mw
    });
    let Fw = [],
      Dw = [];

    function uw(ww) {
      if (ww < 768) return !1;
      for (let Pw = 0, Uw = Fw.length;;) {
        let uw = Pw + Uw >> 1;
        if (ww < Fw[uw]) Uw = uw;
        else {
          if (!(ww >= Dw[uw])) return !0;
          Pw = uw + 1
        }
        if (Pw == Uw) return !1
      }
    }

    function jw(ww) {
      return ww >= 127462 && ww <= 127487
    }(() => {
      let ww = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((ww => ww ? parseInt(ww, 36) : 1));
      for (let Pw = 0, Uw = 0; Pw < ww.length; Pw++)(Pw % 2 ? Dw : Fw).push(Uw += ww[Pw])
    })();
    const pw = 8205;

    function ow(ww, Pw) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Lw : Kw)(ww, Pw, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function Lw(ww, Pw, Uw) {
      if (Pw == ww.length) return Pw;
      Pw && ew(ww.charCodeAt(Pw)) && Qw(ww.charCodeAt(Pw - 1)) && Pw--;
      let Fw = tw(ww, Pw);
      for (Pw += hw(Fw); Pw < ww.length;) {
        let Dw = tw(ww, Pw);
        if (Fw == pw || Dw == pw || Uw && uw(Dw)) Pw += hw(Dw), Fw = Dw;
        else {
          if (!jw(Dw)) break;
          {
            let Uw = 0,
              Fw = Pw - 2;
            for (; Fw >= 0 && jw(tw(ww, Fw));) Uw++, Fw -= 2;
            if (Uw % 2 == 0) break;
            Pw += 2
          }
        }
      }
      return Pw
    }

    function Kw(ww, Pw, Uw) {
      for (; Pw > 0;) {
        let Fw = Lw(ww, Pw - 2, Uw);
        if (Fw < Pw) return Fw;
        Pw--
      }
      return 0
    }

    function tw(ww, Pw) {
      let Uw = ww.charCodeAt(Pw);
      if (!Qw(Uw) || Pw + 1 == ww.length) return Uw;
      let Fw = ww.charCodeAt(Pw + 1);
      return ew(Fw) ? Fw - 56320 + (Uw - 55296 << 10) + 65536 : Uw
    }

    function ew(ww) {
      return ww >= 56320 && ww < 57344
    }

    function Qw(ww) {
      return ww >= 55296 && ww < 56320
    }

    function hw(ww) {
      return ww < 65536 ? 1 : 2
    }
    class Ew {
      lineAt(ww) {
        if (ww < 0 || ww > this.length) throw new RangeError(`Invalid position ${ww} in document of length ${this.length}`);
        return this.lineInner(ww, !1, 1, 0)
      }
      line(ww) {
        if (ww < 1 || ww > this.lines) throw new RangeError(`Invalid line number ${ww} in ${this.lines}-line document`);
        return this.lineInner(ww, !0, 1, 0)
      }
      replace(ww, Pw, Uw) {
        [ww, Pw] = dw(this, ww, Pw);
        let Fw = [];
        return this.decompose(0, ww, Fw, 2), Uw.length && Uw.decompose(0, Uw.length, Fw, 3), this.decompose(Pw, this.length, Fw, 1), gw.from(Fw, this.length - (Pw - ww) + Uw.length)
      }
      append(ww) {
        return this.replace(this.length, this.length, ww)
      }
      slice(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [ww, Pw] = dw(this, ww, Pw);
        let Uw = [];
        return this.decompose(ww, Pw, Uw, 0), gw.from(Uw, Pw - ww)
      }
      eq(ww) {
        if (ww == this) return !0;
        if (ww.length != this.length || ww.lines != this.lines) return !1;
        let Pw = this.scanIdentical(ww, 1),
          Uw = this.length - this.scanIdentical(ww, -1),
          Fw = new sw(this),
          Dw = new sw(ww);
        for (let uw = Pw, jw = Pw;;) {
          if (Fw.next(uw), Dw.next(uw), uw = 0, Fw.lineBreak != Dw.lineBreak || Fw.done != Dw.done || Fw.value != Dw.value) return !1;
          if (jw += Fw.value.length, Fw.done || jw >= Uw) return !0
        }
      }
      iter() {
        return new sw(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new aw(this, ww, Pw)
      }
      iterLines(ww, Pw) {
        let Uw;
        if (null == ww) Uw = this.iter();
        else {
          null == Pw && (Pw = this.lines + 1);
          let Fw = this.line(ww).from;
          Uw = this.iterRange(Fw, Math.max(Fw, Pw == this.lines + 1 ? this.length : Pw <= 1 ? 0 : this.line(Pw - 1).to))
        }
        return new Aw(Uw)
      }
      toString() {
        return this.sliceString(0)
      }
      toJSON() {
        let ww = [];
        return this.flatten(ww), ww
      }
      constructor() {}
      static of (ww) {
        if (0 == ww.length) throw new RangeError("A document must have at least one line");
        return 1 != ww.length || ww[0] ? ww.length <= 32 ? new Zw(ww) : gw.from(Zw.split(ww, [])) : Ew.empty
      }
    }
    class Zw extends Ew {
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(ww) {
          let Pw = -1;
          for (let Uw of ww) Pw += Uw.length + 1;
          return Pw
        }(ww);
        super(), this.text = ww, this.length = Pw
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(ww, Pw, Uw, Fw) {
        for (let Dw = 0;; Dw++) {
          let uw = this.text[Dw],
            jw = Fw + uw.length;
          if ((Pw ? Uw : jw) >= ww) return new lw(Fw, jw, Uw, uw);
          Fw = jw + 1, Uw++
        }
      }
      decompose(ww, Pw, Uw, Fw) {
        let Dw = ww <= 0 && Pw >= this.length ? this : new Zw(nw(this.text, ww, Pw), Math.min(Pw, this.length) - Math.max(0, ww));
        if (1 & Fw) {
          let ww = Uw.pop(),
            Pw = Ww(Dw.text, ww.text.slice(), 0, Dw.length);
          if (Pw.length <= 32) Uw.push(new Zw(Pw, ww.length + Dw.length));
          else {
            let ww = Pw.length >> 1;
            Uw.push(new Zw(Pw.slice(0, ww)), new Zw(Pw.slice(ww)))
          }
        } else Uw.push(Dw)
      }
      replace(ww, Pw, Uw) {
        if (!(Uw instanceof Zw)) return super.replace(ww, Pw, Uw);
        [ww, Pw] = dw(this, ww, Pw);
        let Fw = Ww(this.text, Ww(Uw.text, nw(this.text, 0, ww)), Pw),
          Dw = this.length + Uw.length - (Pw - ww);
        return Fw.length <= 32 ? new Zw(Fw, Dw) : gw.from(Zw.split(Fw, []), Dw)
      }
      sliceString(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [ww, Pw] = dw(this, ww, Pw);
        let Fw = "";
        for (let Dw = 0, uw = 0; Dw <= Pw && uw < this.text.length; uw++) {
          let jw = this.text[uw],
            pw = Dw + jw.length;
          Dw > ww && uw && (Fw += Uw), ww < pw && Pw > Dw && (Fw += jw.slice(Math.max(0, ww - Dw), Pw - Dw)), Dw = pw + 1
        }
        return Fw
      }
      flatten(ww) {
        for (let Pw of this.text) ww.push(Pw)
      }
      scanIdentical() {
        return 0
      }
      static split(ww, Pw) {
        let Uw = [],
          Fw = -1;
        for (let Dw of ww) Uw.push(Dw), Fw += Dw.length + 1, 32 == Uw.length && (Pw.push(new Zw(Uw, Fw)), Uw = [], Fw = -1);
        return Fw > -1 && Pw.push(new Zw(Uw, Fw)), Pw
      }
    }
    class gw extends Ew {
      constructor(ww, Pw) {
        super(), this.children = ww, this.length = Pw, this.lines = 0;
        for (let Uw of ww) this.lines += Uw.lines
      }
      lineInner(ww, Pw, Uw, Fw) {
        for (let Dw = 0;; Dw++) {
          let uw = this.children[Dw],
            jw = Fw + uw.length,
            pw = Uw + uw.lines - 1;
          if ((Pw ? pw : jw) >= ww) return uw.lineInner(ww, Pw, Uw, Fw);
          Fw = jw + 1, Uw = pw + 1
        }
      }
      decompose(ww, Pw, Uw, Fw) {
        for (let Dw = 0, uw = 0; uw <= Pw && Dw < this.children.length; Dw++) {
          let jw = this.children[Dw],
            pw = uw + jw.length;
          if (ww <= pw && Pw >= uw) {
            let Dw = Fw & ((uw <= ww ? 1 : 0) | (pw >= Pw ? 2 : 0));
            uw >= ww && pw <= Pw && !Dw ? Uw.push(jw) : jw.decompose(ww - uw, Pw - uw, Uw, Dw)
          }
          uw = pw + 1
        }
      }
      replace(ww, Pw, Uw) {
        if ([ww, Pw] = dw(this, ww, Pw), Uw.lines < this.lines)
          for (let Fw = 0, Dw = 0; Fw < this.children.length; Fw++) {
            let uw = this.children[Fw],
              jw = Dw + uw.length;
            if (ww >= Dw && Pw <= jw) {
              let pw = uw.replace(ww - Dw, Pw - Dw, Uw),
                ow = this.lines - uw.lines + pw.lines;
              if (pw.lines < ow >> 4 && pw.lines > ow >> 6) {
                let Dw = this.children.slice();
                return Dw[Fw] = pw, new gw(Dw, this.length - (Pw - ww) + Uw.length)
              }
              return super.replace(Dw, jw, pw)
            }
            Dw = jw + 1
          }
        return super.replace(ww, Pw, Uw)
      }
      sliceString(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [ww, Pw] = dw(this, ww, Pw);
        let Fw = "";
        for (let Dw = 0, uw = 0; Dw < this.children.length && uw <= Pw; Dw++) {
          let jw = this.children[Dw],
            pw = uw + jw.length;
          uw > ww && Dw && (Fw += Uw), ww < pw && Pw > uw && (Fw += jw.sliceString(ww - uw, Pw - uw, Uw)), uw = pw + 1
        }
        return Fw
      }
      flatten(ww) {
        for (let Pw of this.children) Pw.flatten(ww)
      }
      scanIdentical(ww, Pw) {
        if (!(ww instanceof gw)) return 0;
        let Uw = 0,
          [Fw, Dw, uw, jw] = Pw > 0 ? [0, 0, this.children.length, ww.children.length] : [this.children.length - 1, ww.children.length - 1, -1, -1];
        for (;; Fw += Pw, Dw += Pw) {
          if (Fw == uw || Dw == jw) return Uw;
          let pw = this.children[Fw],
            ow = ww.children[Dw];
          if (pw != ow) return Uw + pw.scanIdentical(ow, Pw);
          Uw += pw.length + 1
        }
      }
      static from(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww.reduce(((ww, Pw) => ww + Pw.length + 1), -1),
          Uw = 0;
        for (let ew of ww) Uw += ew.lines;
        if (Uw < 32) {
          let Uw = [];
          for (let Pw of ww) Pw.flatten(Uw);
          return new Zw(Uw, Pw)
        }
        let Fw = Math.max(32, Uw >> 5),
          Dw = Fw << 1,
          uw = Fw >> 1,
          jw = [],
          pw = 0,
          ow = -1,
          Lw = [];

        function Kw(ww) {
          let Pw;
          if (ww.lines > Dw && ww instanceof gw)
            for (let Uw of ww.children) Kw(Uw);
          else ww.lines > uw && (pw > uw || !pw) ? (tw(), jw.push(ww)) : ww instanceof Zw && pw && (Pw = Lw[Lw.length - 1]) instanceof Zw && ww.lines + Pw.lines <= 32 ? (pw += ww.lines, ow += ww.length + 1, Lw[Lw.length - 1] = new Zw(Pw.text.concat(ww.text), Pw.length + 1 + ww.length)) : (pw + ww.lines > Fw && tw(), pw += ww.lines, ow += ww.length + 1, Lw.push(ww))
        }

        function tw() {
          0 != pw && (jw.push(1 == Lw.length ? Lw[0] : gw.from(Lw, ow)), ow = -1, pw = Lw.length = 0)
        }
        for (let ew of ww) Kw(ew);
        return tw(), 1 == jw.length ? jw[0] : new gw(jw, Pw)
      }
    }

    function Ww(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let Dw = 0, uw = 0, jw = !0; uw < ww.length && Dw <= Fw; uw++) {
        let pw = ww[uw],
          ow = Dw + pw.length;
        ow >= Uw && (ow > Fw && (pw = pw.slice(0, Fw - Dw)), Dw < Uw && (pw = pw.slice(Uw - Dw)), jw ? (Pw[Pw.length - 1] += pw, jw = !1) : Pw.push(pw)), Dw = ow + 1
      }
      return Pw
    }

    function nw(ww, Pw, Uw) {
      return Ww(ww, [""], Pw, Uw)
    }
    Ew.empty = new Zw([""], 0);
    class sw {
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = Pw, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [ww], this.offsets = [Pw > 0 ? 1 : (ww instanceof Zw ? ww.text.length : ww.children.length) << 1]
      }
      nextInner(ww, Pw) {
        for (this.done = this.lineBreak = !1;;) {
          let Uw = this.nodes.length - 1,
            Fw = this.nodes[Uw],
            Dw = this.offsets[Uw],
            uw = Dw >> 1,
            jw = Fw instanceof Zw ? Fw.text.length : Fw.children.length;
          if (uw == (Pw > 0 ? jw : 0)) {
            if (0 == Uw) return this.done = !0, this.value = "", this;
            Pw > 0 && this.offsets[Uw - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & Dw) == (Pw > 0 ? 0 : 1)) {
            if (this.offsets[Uw] += Pw, 0 == ww) return this.lineBreak = !0, this.value = "\n", this;
            ww--
          } else if (Fw instanceof Zw) {
            let Dw = Fw.text[uw + (Pw < 0 ? -1 : 0)];
            if (this.offsets[Uw] += Pw, Dw.length > Math.max(0, ww)) return this.value = 0 == ww ? Dw : Pw > 0 ? Dw.slice(ww) : Dw.slice(0, Dw.length - ww), this;
            ww -= Dw.length
          } else {
            let Dw = Fw.children[uw + (Pw < 0 ? -1 : 0)];
            ww > Dw.length ? (ww -= Dw.length, this.offsets[Uw] += Pw) : (Pw < 0 && this.offsets[Uw]--, this.nodes.push(Dw), this.offsets.push(Pw > 0 ? 1 : (Dw instanceof Zw ? Dw.text.length : Dw.children.length) << 1))
          }
        }
      }
      next() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return ww < 0 && (this.nextInner(-ww, -this.dir), ww = this.value.length), this.nextInner(ww, this.dir)
      }
    }
    class aw {
      constructor(ww, Pw, Uw) {
        this.value = "", this.done = !1, this.cursor = new sw(ww, Pw > Uw ? -1 : 1), this.pos = Pw > Uw ? ww.length : 0, this.from = Math.min(Pw, Uw), this.to = Math.max(Pw, Uw)
      }
      nextInner(ww, Pw) {
        if (Pw < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        ww += Math.max(0, Pw < 0 ? this.pos - this.to : this.from - this.pos);
        let Uw = Pw < 0 ? this.pos - this.from : this.to - this.pos;
        ww > Uw && (ww = Uw), Uw -= ww;
        let {
          value: Fw
        } = this.cursor.next(ww);
        return this.pos += (Fw.length + ww) * Pw, this.value = Fw.length <= Uw ? Fw : Pw < 0 ? Fw.slice(Fw.length - Uw) : Fw.slice(0, Uw), this.done = !this.value, this
      }
      next() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return ww < 0 ? ww = Math.max(ww, this.from - this.pos) : ww > 0 && (ww = Math.min(ww, this.to - this.pos)), this.nextInner(ww, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class Aw {
      constructor(ww) {
        this.inner = ww, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: Pw,
            lineBreak: Uw,
            value: Fw
          } = this.inner.next(ww);
        return Pw && this.afterBreak ? (this.value = "", this.afterBreak = !1) : Pw ? (this.done = !0, this.value = "") : Uw ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = Fw, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (Ew.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, sw.prototype[Symbol.iterator] = aw.prototype[Symbol.iterator] = Aw.prototype[Symbol.iterator] = function() {
      return this
    });
    class lw {
      constructor(ww, Pw, Uw, Fw) {
        this.from = ww, this.to = Pw, this.number = Uw, this.text = Fw
      }
      get length() {
        return this.to - this.from
      }
    }

    function dw(ww, Pw, Uw) {
      return [Pw = Math.max(0, Math.min(ww.length, Pw)), Math.max(Pw, Math.min(ww.length, Uw))]
    }

    function Hw(ww, Pw) {
      return ow(ww, Pw, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function qw(ww, Pw) {
      let Uw = ww.charCodeAt(Pw);
      if (!((Fw = Uw) >= 55296 && Fw < 56320) || Pw + 1 == ww.length) return Uw;
      var Fw;
      let Dw = ww.charCodeAt(Pw + 1);
      return function(ww) {
        return ww >= 56320 && ww < 57344
      }(Dw) ? Dw - 56320 + (Uw - 55296 << 10) + 65536 : Uw
    }

    function Mw(ww) {
      return ww <= 65535 ? String.fromCharCode(ww) : (ww -= 65536, String.fromCharCode(55296 + (ww >> 10), 56320 + (1023 & ww)))
    }

    function mw(ww) {
      return ww < 65536 ? 1 : 2
    }
    const fw = /\r\n?|\n/;
    var Bw = function(ww) {
      return ww[ww.Simple = 0] = "Simple", ww[ww.TrackDel = 1] = "TrackDel", ww[ww.TrackBefore = 2] = "TrackBefore", ww[ww.TrackAfter = 3] = "TrackAfter", ww
    }(Bw || (Bw = {}));
    class zw {
      constructor(ww) {
        this.sections = ww
      }
      get length() {
        let ww = 0;
        for (let Pw = 0; Pw < this.sections.length; Pw += 2) ww += this.sections[Pw];
        return ww
      }
      get newLength() {
        let ww = 0;
        for (let Pw = 0; Pw < this.sections.length; Pw += 2) {
          let Uw = this.sections[Pw + 1];
          ww += Uw < 0 ? this.sections[Pw] : Uw
        }
        return ww
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(ww) {
        for (let Pw = 0, Uw = 0, Fw = 0; Pw < this.sections.length;) {
          let Dw = this.sections[Pw++],
            uw = this.sections[Pw++];
          uw < 0 ? (ww(Uw, Fw, Dw), Fw += Dw) : Fw += uw, Uw += Dw
        }
      }
      iterChangedRanges(ww) {
        kw(this, ww, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let ww = [];
        for (let Pw = 0; Pw < this.sections.length;) {
          let Uw = this.sections[Pw++],
            Fw = this.sections[Pw++];
          Fw < 0 ? ww.push(Uw, Fw) : ww.push(Fw, Uw)
        }
        return new zw(ww)
      }
      composeDesc(ww) {
        return this.empty ? ww : ww.empty ? this : Gw(this, ww)
      }
      mapDesc(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return ww.empty ? this : xw(this, ww, Pw)
      }
      mapPos(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Bw.Simple,
          Fw = 0,
          Dw = 0;
        for (let uw = 0; uw < this.sections.length;) {
          let jw = this.sections[uw++],
            pw = this.sections[uw++],
            ow = Fw + jw;
          if (pw < 0) {
            if (ow > ww) return Dw + (ww - Fw);
            Dw += jw
          } else {
            if (Uw != Bw.Simple && ow >= ww && (Uw == Bw.TrackDel && Fw < ww && ow > ww || Uw == Bw.TrackBefore && Fw < ww || Uw == Bw.TrackAfter && ow > ww)) return null;
            if (ow > ww || ow == ww && Pw < 0 && !jw) return ww == Fw || Pw < 0 ? Dw : Dw + pw;
            Dw += pw
          }
          Fw = ow
        }
        if (ww > Fw) throw new RangeError(`Position ${ww} is out of range for changeset of length ${Fw}`);
        return Dw
      }
      touchesRange(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww;
        for (let Uw = 0, Fw = 0; Uw < this.sections.length && Fw <= Pw;) {
          let Dw = Fw + this.sections[Uw++];
          if (this.sections[Uw++] >= 0 && Fw <= Pw && Dw >= ww) return !(Fw < ww && Dw > Pw) || "cover";
          Fw = Dw
        }
        return !1
      }
      toString() {
        let ww = "";
        for (let Pw = 0; Pw < this.sections.length;) {
          let Uw = this.sections[Pw++],
            Fw = this.sections[Pw++];
          ww += (ww ? " " : "") + Uw + (Fw >= 0 ? ":" + Fw : "")
        }
        return ww
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(ww) {
        if (!Array.isArray(ww) || ww.length % 2 || ww.some((ww => "number" != typeof ww))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new zw(ww)
      }
      static create(ww) {
        return new zw(ww)
      }
    }
    class Yw extends zw {
      constructor(ww, Pw) {
        super(ww), this.inserted = Pw
      }
      apply(ww) {
        if (this.length != ww.length) throw new RangeError("Applying change set to a document with the wrong length");
        return kw(this, ((Pw, Uw, Fw, Dw, uw) => ww = ww.replace(Fw, Fw + (Uw - Pw), uw)), !1), ww
      }
      mapDesc(ww) {
        return xw(this, ww, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(ww) {
        let Pw = this.sections.slice(),
          Uw = [];
        for (let Fw = 0, Dw = 0; Fw < Pw.length; Fw += 2) {
          let uw = Pw[Fw],
            jw = Pw[Fw + 1];
          if (jw >= 0) {
            Pw[Fw] = jw, Pw[Fw + 1] = uw;
            let pw = Fw >> 1;
            for (; Uw.length < pw;) Uw.push(Ew.empty);
            Uw.push(uw ? ww.slice(Dw, Dw + uw) : Ew.empty)
          }
          Dw += uw
        }
        return new Yw(Pw, Uw)
      }
      compose(ww) {
        return this.empty ? ww : ww.empty ? this : Gw(this, ww, !0)
      }
      map(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return ww.empty ? this : xw(this, ww, Pw, !0)
      }
      iterChanges(ww) {
        kw(this, ww, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return zw.create(this.sections)
      }
      filter(ww) {
        let Pw = [],
          Uw = [],
          Fw = [],
          Dw = new vw(this);
        ww: for (let uw = 0, jw = 0;;) {
          let pw = uw == ww.length ? 1e9 : ww[uw++];
          for (; jw < pw || jw == pw && 0 == Dw.len;) {
            if (Dw.done) break ww;
            let ww = Math.min(Dw.len, pw - jw);
            Sw(Fw, ww, -1);
            let uw = -1 == Dw.ins ? -1 : 0 == Dw.off ? Dw.ins : 0;
            Sw(Pw, ww, uw), uw > 0 && iw(Uw, Pw, Dw.text), Dw.forward(ww), jw += ww
          }
          let ow = ww[uw++];
          for (; jw < ow;) {
            if (Dw.done) break ww;
            let ww = Math.min(Dw.len, ow - jw);
            Sw(Pw, ww, -1), Sw(Fw, ww, -1 == Dw.ins ? -1 : 0 == Dw.off ? Dw.ins : 0), Dw.forward(ww), jw += ww
          }
        }
        return {
          changes: new Yw(Pw, Uw),
          filtered: zw.create(Fw)
        }
      }
      toJSON() {
        let ww = [];
        for (let Pw = 0; Pw < this.sections.length; Pw += 2) {
          let Uw = this.sections[Pw],
            Fw = this.sections[Pw + 1];
          Fw < 0 ? ww.push(Uw) : 0 == Fw ? ww.push([Uw]) : ww.push([Uw].concat(this.inserted[Pw >> 1].toJSON()))
        }
        return ww
      }
      static of (ww, Pw, Uw) {
        let Fw = [],
          Dw = [],
          uw = 0,
          jw = null;

        function pw() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !Fw.length) return;
          uw < Pw && Sw(Fw, Pw - uw, -1);
          let ww = new Yw(Fw, Dw);
          jw = jw ? jw.compose(ww.map(jw)) : ww, Fw = [], Dw = [], uw = 0
        }
        return function ww(ow) {
          if (Array.isArray(ow))
            for (let Pw of ow) ww(Pw);
          else if (ow instanceof Yw) {
            if (ow.length != Pw) throw new RangeError(`Mismatched change set length (got ${ow.length}, expected ${Pw})`);
            pw(), jw = jw ? jw.compose(ow.map(jw)) : ow
          } else {
            let {
              from: ww,
              to: jw = ww,
              insert: Lw
            } = ow;
            if (ww > jw || ww < 0 || jw > Pw) throw new RangeError(`Invalid change range ${ww} to ${jw} (in doc of length ${Pw})`);
            let Kw = Lw ? "string" == typeof Lw ? Ew.of(Lw.split(Uw || fw)) : Lw : Ew.empty,
              tw = Kw.length;
            if (ww == jw && 0 == tw) return;
            ww < uw && pw(), ww > uw && Sw(Fw, ww - uw, -1), Sw(Fw, jw - ww, tw), iw(Dw, Fw, Kw), uw = jw
          }
        }(ww), pw(!jw), jw
      }
      static empty(ww) {
        return new Yw(ww ? [ww, -1] : [], [])
      }
      static fromJSON(ww) {
        if (!Array.isArray(ww)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let Pw = [],
          Uw = [];
        for (let Fw = 0; Fw < ww.length; Fw++) {
          let Dw = ww[Fw];
          if ("number" == typeof Dw) Pw.push(Dw, -1);
          else {
            if (!Array.isArray(Dw) || "number" != typeof Dw[0] || Dw.some(((ww, Pw) => Pw && "string" != typeof ww))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == Dw.length) Pw.push(Dw[0], 0);
            else {
              for (; Uw.length < Fw;) Uw.push(Ew.empty);
              Uw[Fw] = Ew.of(Dw.slice(1)), Pw.push(Dw[0], Uw[Fw].length)
            }
          }
        }
        return new Yw(Pw, Uw)
      }
      static createSet(ww, Pw) {
        return new Yw(ww, Pw)
      }
    }

    function Sw(ww, Pw, Uw) {
      let Fw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == Pw && Uw <= 0) return;
      let Dw = ww.length - 2;
      Dw >= 0 && Uw <= 0 && Uw == ww[Dw + 1] ? ww[Dw] += Pw : Dw >= 0 && 0 == Pw && 0 == ww[Dw] ? ww[Dw + 1] += Uw : Fw ? (ww[Dw] += Pw, ww[Dw + 1] += Uw) : ww.push(Pw, Uw)
    }

    function iw(ww, Pw, Uw) {
      if (0 == Uw.length) return;
      let Fw = Pw.length - 2 >> 1;
      if (Fw < ww.length) ww[ww.length - 1] = ww[ww.length - 1].append(Uw);
      else {
        for (; ww.length < Fw;) ww.push(Ew.empty);
        ww.push(Uw)
      }
    }

    function kw(ww, Pw, Uw) {
      let Fw = ww.inserted;
      for (let Dw = 0, uw = 0, jw = 0; jw < ww.sections.length;) {
        let pw = ww.sections[jw++],
          ow = ww.sections[jw++];
        if (ow < 0) Dw += pw, uw += pw;
        else {
          let Lw = Dw,
            Kw = uw,
            tw = Ew.empty;
          for (; Lw += pw, Kw += ow, ow && Fw && (tw = tw.append(Fw[jw - 2 >> 1])), !(Uw || jw == ww.sections.length || ww.sections[jw + 1] < 0);) pw = ww.sections[jw++], ow = ww.sections[jw++];
          Pw(Dw, Lw, uw, Kw, tw), Dw = Lw, uw = Kw
        }
      }
    }

    function xw(ww, Pw, Uw) {
      let Fw = [],
        Dw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        uw = new vw(ww),
        jw = new vw(Pw),
        pw = 0;
      for (let ow = -1;;) {
        if (++pw > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (uw.done && jw.len || jw.done && uw.len) throw new Error("Mismatched change set lengths");
        if (-1 == uw.ins && -1 == jw.ins) {
          let ww = Math.min(uw.len, jw.len);
          Sw(Fw, ww, -1), uw.forward(ww), jw.forward(ww)
        } else if (jw.ins >= 0 && (uw.ins < 0 || ow == uw.i || 0 == uw.off && (jw.len < uw.len || jw.len == uw.len && !Uw))) {
          let ww = jw.len;
          for (Sw(Fw, jw.ins, -1); ww;) {
            if (++pw > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let Pw = Math.min(uw.len, ww);
            uw.ins >= 0 && ow < uw.i && uw.len <= Pw && (Sw(Fw, 0, uw.ins), Dw && iw(Dw, Fw, uw.text), ow = uw.i), uw.forward(Pw), ww -= Pw
          }
          jw.next()
        } else {
          if (!(uw.ins >= 0)) {
            if (uw.done && jw.done) return Dw ? Yw.createSet(Fw, Dw) : zw.create(Fw);
            throw new Error("Mismatched change set lengths")
          } {
            let ww = 0,
              Pw = uw.len;
            for (; Pw;) {
              if (++pw > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == jw.ins) {
                let Uw = Math.min(Pw, jw.len);
                ww += Uw, Pw -= Uw, jw.forward(Uw)
              } else {
                if (!(0 == jw.ins && jw.len < Pw)) break;
                Pw -= jw.len, jw.next()
              }
            }
            Sw(Fw, ww, ow < uw.i ? uw.ins : 0), Dw && ow < uw.i && iw(Dw, Fw, uw.text), ow = uw.i, uw.forward(uw.len - Pw)
          }
        }
      }
    }

    function Gw(ww, Pw) {
      let Uw = [],
        Fw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        Dw = new vw(ww),
        uw = new vw(Pw),
        jw = 0;
      for (let pw = !1;;) {
        if (++jw > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (Dw.done && uw.done) return Fw ? Yw.createSet(Uw, Fw) : zw.create(Uw);
        if (0 == Dw.ins) Sw(Uw, Dw.len, 0, pw), Dw.next();
        else if (0 != uw.len || uw.done) {
          if (Dw.done || uw.done) throw new Error("Mismatched change set lengths");
          {
            let ww = Math.min(Dw.len2, uw.len),
              Pw = Uw.length;
            if (-1 == Dw.ins) {
              let Pw = -1 == uw.ins ? -1 : uw.off ? 0 : uw.ins;
              Sw(Uw, ww, Pw, pw), Fw && Pw && iw(Fw, Uw, uw.text)
            } else - 1 == uw.ins ? (Sw(Uw, Dw.off ? 0 : Dw.len, ww, pw), Fw && iw(Fw, Uw, Dw.textBit(ww))) : (Sw(Uw, Dw.off ? 0 : Dw.len, uw.off ? 0 : uw.ins, pw), Fw && !uw.off && iw(Fw, Uw, uw.text));
            pw = (Dw.ins > ww || uw.ins >= 0 && uw.len > ww) && (pw || Uw.length > Pw), Dw.forward2(ww), uw.forward(ww)
          }
        } else Sw(Uw, 0, uw.ins, pw), Fw && iw(Fw, Uw, uw.text), uw.next()
      }
    }
    class vw {
      constructor(ww) {
        this.set = ww, this.i = 0, this.next()
      }
      next() {
        let {
          sections: ww
        } = this.set;
        this.i < ww.length ? (this.len = ww[this.i++], this.ins = ww[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
      }
      get done() {
        return -2 == this.ins
      }
      get len2() {
        return this.ins < 0 ? this.len : this.ins
      }
      get text() {
        let {
          inserted: ww
        } = this.set, Pw = this.i - 2 >> 1;
        return Pw >= ww.length ? Ew.empty : ww[Pw]
      }
      textBit(ww) {
        let {
          inserted: Pw
        } = this.set, Uw = this.i - 2 >> 1;
        return Uw >= Pw.length && !ww ? Ew.empty : Pw[Uw].slice(this.off, null == ww ? void 0 : this.off + ww)
      }
      forward(ww) {
        ww == this.len ? this.next() : (this.len -= ww, this.off += ww)
      }
      forward2(ww) {
        -1 == this.ins ? this.forward(ww) : ww == this.ins ? this.next() : (this.ins -= ww, this.off += ww)
      }
    }
    class Cw {
      constructor(ww, Pw, Uw) {
        this.from = ww, this.to = Pw, this.flags = Uw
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
        let ww = 7 & this.flags;
        return 7 == ww ? null : ww
      }
      get goalColumn() {
        let ww = this.flags >> 6;
        return 16777215 == ww ? void 0 : ww
      }
      map(ww) {
        let Pw, Uw, Fw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? Pw = Uw = ww.mapPos(this.from, Fw) : (Pw = ww.mapPos(this.from, 1), Uw = ww.mapPos(this.to, -1)), Pw == this.from && Uw == this.to ? this : new Cw(Pw, Uw, this.flags)
      }
      extend(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww,
          Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (ww <= this.anchor && Pw >= this.anchor) return yw.range(ww, Pw, void 0, void 0, Uw);
        let Fw = Math.abs(ww - this.anchor) > Math.abs(Pw - this.anchor) ? ww : Pw;
        return yw.range(this.anchor, Fw, void 0, void 0, Uw)
      }
      eq(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == ww.anchor && this.head == ww.head && this.goalColumn == ww.goalColumn && (!Pw || !this.empty || this.assoc == ww.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(ww) {
        if (!ww || "number" != typeof ww.anchor || "number" != typeof ww.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return yw.range(ww.anchor, ww.head)
      }
      static create(ww, Pw, Uw) {
        return new Cw(ww, Pw, Uw)
      }
    }
    class yw {
      constructor(ww, Pw) {
        this.Le = ww, this.mainIndex = Pw
      }
      map(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return ww.empty ? this : yw.create(this.Le.map((Uw => Uw.map(ww, Pw))), this.mainIndex)
      }
      eq(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.Le.length != ww.Le.length || this.mainIndex != ww.mainIndex) return !1;
        for (let Uw = 0; Uw < this.Le.length; Uw++)
          if (!this.Le[Uw].eq(ww.Le[Uw], Pw)) return !1;
        return !0
      }
      get main() {
        return this.Le[this.mainIndex]
      }
      asSingle() {
        return 1 == this.Le.length ? this : new yw([this.main], 0)
      }
      addRange(ww) {
        let Pw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return yw.create([ww].concat(this.Le), Pw ? 0 : this.mainIndex + 1)
      }
      replaceRange(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          Uw = this.Le.slice();
        return Uw[Pw] = ww, yw.create(Uw, this.mainIndex)
      }
      toJSON() {
        return {
          Le: this.Le.map((ww => ww.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(ww) {
        if (!ww || !Array.isArray(ww.Le) || "number" != typeof ww.main || ww.main >= ww.Le.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new yw(ww.Le.map((ww => Cw.fromJSON(ww))), ww.main)
      }
      static single(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww;
        return new yw([yw.range(ww, Pw)], 0)
      }
      static create(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == ww.length) throw new RangeError("A selection needs at least one range");
        for (let Uw = 0, Fw = 0; Fw < ww.length; Fw++) {
          let Dw = ww[Fw];
          if (Dw.empty ? Dw.from <= Uw : Dw.from < Uw) return yw.normalized(ww.slice(), Pw);
          Uw = Dw.to
        }
        return new yw(ww, Pw)
      }
      static cursor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Uw = arguments.length > 2 ? arguments[2] : void 0,
          Fw = arguments.length > 3 ? arguments[3] : void 0;
        return Cw.create(ww, ww, (0 == Pw ? 0 : Pw < 0 ? 8 : 16) | (null == Uw ? 7 : Math.min(6, Uw)) | (null !== Fw && void 0 !== Fw ? Fw : 16777215) << 6)
      }
      static range(ww, Pw, Uw, Fw, Dw) {
        let uw = (null !== Uw && void 0 !== Uw ? Uw : 16777215) << 6 | (null == Fw ? 7 : Math.min(6, Fw));
        return Dw || ww == Pw || (Dw = Pw < ww ? 1 : -1), Pw < ww ? Cw.create(Pw, ww, 48 | uw) : Cw.create(ww, Pw, (Dw ? Dw < 0 ? 8 : 16 : 0) | uw)
      }
      static normalized(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Uw = ww[Pw];
        ww.sort(((ww, Pw) => ww.from - Pw.from)), Pw = ww.indexOf(Uw);
        for (let Fw = 1; Fw < ww.length; Fw++) {
          let Uw = ww[Fw],
            Dw = ww[Fw - 1];
          if (Uw.empty ? Uw.from <= Dw.to : Uw.from < Dw.to) {
            let uw = Dw.from,
              jw = Math.max(Uw.to, Dw.to);
            Fw <= Pw && Pw--, ww.splice(--Fw, 2, Uw.anchor > Uw.head ? yw.range(jw, uw) : yw.range(uw, jw))
          }
        }
        return new yw(ww, Pw)
      }
    }

    function Rw(ww, Pw) {
      for (let Uw of ww.Le)
        if (Uw.to > Pw) throw new RangeError("Selection points outside of document")
    }
    let Ow = 0;
    class Tw {
      constructor(ww, Pw, Uw, Fw, Dw) {
        this.combine = ww, this.compareInput = Pw, this.compare = Uw, this.isStatic = Fw, this.id = Ow++, this.default = ww([]), this.extensions = "function" == typeof Dw ? Dw(this) : Dw
      }
      get reader() {
        return this
      }
      static define() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new Tw(ww.combine || (ww => ww), ww.compareInput || ((ww, Pw) => ww === Pw), ww.compare || (ww.combine ? (ww, Pw) => ww === Pw : Jw), !!ww.static, ww.enables)
      }
      of(ww) {
        return new Vw([], this, 0, ww)
      }
      compute(ww, Pw) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new Vw(ww, this, 1, Pw)
      }
      computeN(ww, Pw) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new Vw(ww, this, 2, Pw)
      }
      from(ww, Pw) {
        return Pw || (Pw = ww => ww), this.compute([ww], (Uw => Pw(Uw.field(ww))))
      }
    }

    function Jw(ww, Pw) {
      return ww == Pw || ww.length == Pw.length && ww.every(((ww, Uw) => ww === Pw[Uw]))
    }
    class Vw {
      constructor(ww, Pw, Uw, Fw) {
        this.dependencies = ww, this.facet = Pw, this.type = Uw, this.value = Fw, this.id = Ow++
      }
      dynamicSlot(ww) {
        var Pw;
        let Uw = this.value,
          Fw = this.facet.compareInput,
          Dw = this.id,
          uw = ww[Dw] >> 1,
          jw = 2 == this.type,
          pw = !1,
          ow = !1,
          Lw = [];
        for (let Kw of this.dependencies) "doc" == Kw ? pw = !0 : "selection" == Kw ? ow = !0 : 0 == (1 & (null !== (Pw = ww[Kw.id]) && void 0 !== Pw ? Pw : 1)) && Lw.push(ww[Kw.id]);
        return {
          create: ww => (ww.values[uw] = Uw(ww), 1),
          update(ww, Pw) {
            if (pw && Pw.docChanged || ow && (Pw.docChanged || Pw.selection) || Iw(ww, Lw)) {
              let Pw = Uw(ww);
              if (jw ? !rw(Pw, ww.values[uw], Fw) : !Fw(Pw, ww.values[uw])) return ww.values[uw] = Pw, 1
            }
            return 0
          },
          reconfigure: (ww, Pw) => {
            let pw, ow = Pw.config.address[Dw];
            if (null != ow) {
              let Dw = tP(Pw, ow);
              if (this.dependencies.every((Uw => Uw instanceof Tw ? Pw.facet(Uw) === ww.facet(Uw) : !(Uw instanceof bw) || Pw.field(Uw, !1) == ww.field(Uw, !1))) || (jw ? rw(pw = Uw(ww), Dw, Fw) : Fw(pw = Uw(ww), Dw))) return ww.values[uw] = Dw, 0
            } else pw = Uw(ww);
            return ww.values[uw] = pw, 1
          }
        }
      }
    }

    function rw(ww, Pw, Uw) {
      if (ww.length != Pw.length) return !1;
      for (let Fw = 0; Fw < ww.length; Fw++)
        if (!Uw(ww[Fw], Pw[Fw])) return !1;
      return !0
    }

    function Iw(ww, Pw) {
      let Uw = !1;
      for (let Fw of Pw) 1 & KP(ww, Fw) && (Uw = !0);
      return Uw
    }

    function Xw(ww, Pw, Uw) {
      let Fw = Uw.map((Pw => ww[Pw.id])),
        Dw = Uw.map((ww => ww.type)),
        uw = Fw.filter((ww => !(1 & ww))),
        jw = ww[Pw.id] >> 1;

      function pw(ww) {
        let Uw = [];
        for (let Pw = 0; Pw < Fw.length; Pw++) {
          let uw = tP(ww, Fw[Pw]);
          if (2 == Dw[Pw])
            for (let ww of uw) Uw.push(ww);
          else Uw.push(uw)
        }
        return Pw.combine(Uw)
      }
      return {
        create(ww) {
          for (let Pw of Fw) KP(ww, Pw);
          return ww.values[jw] = pw(ww), 1
        },
        update(ww, Uw) {
          if (!Iw(ww, uw)) return 0;
          let Fw = pw(ww);
          return Pw.compare(Fw, ww.values[jw]) ? 0 : (ww.values[jw] = Fw, 1)
        },
        reconfigure(ww, Dw) {
          let uw = Iw(ww, Fw),
            ow = Dw.config.facets[Pw.id],
            Lw = Dw.facet(Pw);
          if (ow && !uw && Jw(Uw, ow)) return ww.values[jw] = Lw, 0;
          let Kw = pw(ww);
          return Pw.compare(Kw, Lw) ? (ww.values[jw] = Lw, 0) : (ww.values[jw] = Kw, 1)
        }
      }
    }
    const Nw = Tw.define({
      static: !0
    });
    class bw {
      constructor(ww, Pw, Uw, Fw, Dw) {
        this.id = ww, this.createF = Pw, this.updateF = Uw, this.compareF = Fw, this.spec = Dw, this.provides = void 0
      }
      static define(ww) {
        let Pw = new bw(Ow++, ww.create, ww.update, ww.compare || ((ww, Pw) => ww === Pw), ww);
        return ww.provide && (Pw.provides = ww.provide(Pw)), Pw
      }
      create(ww) {
        let Pw = ww.facet(Nw).find((ww => ww.field == this));
        return ((null === Pw || void 0 === Pw ? void 0 : Pw.create) || this.createF)(ww)
      }
      slot(ww) {
        let Pw = ww[this.id] >> 1;
        return {
          create: ww => (ww.values[Pw] = this.create(ww), 1),
          update: (ww, Uw) => {
            let Fw = ww.values[Pw],
              Dw = this.updateF(Fw, Uw);
            return this.compareF(Fw, Dw) ? 0 : (ww.values[Pw] = Dw, 1)
          },
          reconfigure: (ww, Uw) => {
            let Fw, Dw = ww.facet(Nw),
              uw = Uw.facet(Nw);
            return (Fw = Dw.find((ww => ww.field == this))) && Fw != uw.find((ww => ww.field == this)) ? (ww.values[Pw] = Fw.create(ww), 1) : null != Uw.config.address[this.id] ? (ww.values[Pw] = Uw.field(this), 0) : (ww.values[Pw] = this.create(ww), 1)
          }
        }
      }
      init(ww) {
        return [this, Nw.of({
          field: this,
          create: ww
        })]
      }
      get extension() {
        return this
      }
    }
    const wP = 4,
      PP = 3,
      UP = 2,
      FP = 1;

    function DP(ww) {
      return Pw => new jP(Pw, ww)
    }
    const uP = {
      highest: DP(0),
      high: DP(FP),
      default: DP(UP),
      low: DP(PP),
      lowest: DP(wP)
    };
    class jP {
      constructor(ww, Pw) {
        this.inner = ww, this.prec = Pw
      }
    }
    class pP {
      of(ww) {
        return new oP(this, ww)
      }
      reconfigure(ww) {
        return pP.reconfigure.of({
          compartment: this,
          extension: ww
        })
      }
      get(ww) {
        return ww.config.compartments.get(this)
      }
    }
    class oP {
      constructor(ww, Pw) {
        this.compartment = ww, this.inner = Pw
      }
    }
    class LP {
      constructor(ww, Pw, Uw, Fw, Dw, uw) {
        for (this.base = ww, this.compartments = Pw, this.dynamicSlots = Uw, this.address = Fw, this.staticValues = Dw, this.facets = uw, this.statusTemplate = []; this.statusTemplate.length < Uw.length;) this.statusTemplate.push(0)
      }
      staticFacet(ww) {
        let Pw = this.address[ww.id];
        return null == Pw ? ww.default : this.staticValues[Pw >> 1]
      }
      static resolve(ww, Pw, Uw) {
        let Fw = [],
          Dw = Object.create(null),
          uw = new Map;
        for (let tw of function(ww, Pw, Uw) {
            let Fw = [
                [],
                [],
                [],
                [],
                []
              ],
              Dw = new Map;

            function uw(ww, jw) {
              let pw = Dw.get(ww);
              if (null != pw) {
                if (pw <= jw) return;
                let Pw = Fw[pw].indexOf(ww);
                Pw > -1 && Fw[pw].splice(Pw, 1), ww instanceof oP && Uw.delete(ww.compartment)
              }
              if (Dw.set(ww, jw), Array.isArray(ww))
                for (let Pw of ww) uw(Pw, jw);
              else if (ww instanceof oP) {
                if (Uw.has(ww.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let Fw = Pw.get(ww.compartment) || ww.inner;
                Uw.set(ww.compartment, Fw), uw(Fw, jw)
              } else if (ww instanceof jP) uw(ww.inner, ww.prec);
              else if (ww instanceof bw) Fw[jw].push(ww), ww.provides && uw(ww.provides, jw);
              else if (ww instanceof Vw) Fw[jw].push(ww), ww.facet.extensions && uw(ww.facet.extensions, UP);
              else {
                let Pw = ww.extension;
                if (!Pw) throw new Error(`Unrecognized extension value in extension set (${ww}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                uw(Pw, jw)
              }
            }
            return uw(ww, UP), Fw.reduce(((ww, Pw) => ww.concat(Pw)))
          }(ww, Pw, uw)) tw instanceof bw ? Fw.push(tw) : (Dw[tw.facet.id] || (Dw[tw.facet.id] = [])).push(tw);
        let jw = Object.create(null),
          pw = [],
          ow = [];
        for (let tw of Fw) jw[tw.id] = ow.length << 1, ow.push((ww => tw.slot(ww)));
        let Lw = null === Uw || void 0 === Uw ? void 0 : Uw.config.facets;
        for (let tw in Dw) {
          let ww = Dw[tw],
            Pw = ww[0].facet,
            Fw = Lw && Lw[tw] || [];
          if (ww.every((ww => 0 == ww.type)))
            if (jw[Pw.id] = pw.length << 1 | 1, Jw(Fw, ww)) pw.push(Uw.facet(Pw));
            else {
              let Fw = Pw.combine(ww.map((ww => ww.value)));
              pw.push(Uw && Pw.compare(Fw, Uw.facet(Pw)) ? Uw.facet(Pw) : Fw)
            }
          else {
            for (let Pw of ww) 0 == Pw.type ? (jw[Pw.id] = pw.length << 1 | 1, pw.push(Pw.value)) : (jw[Pw.id] = ow.length << 1, ow.push((ww => Pw.dynamicSlot(ww))));
            jw[Pw.id] = ow.length << 1, ow.push((Uw => Xw(Uw, Pw, ww)))
          }
        }
        let Kw = ow.map((ww => ww(jw)));
        return new LP(ww, uw, Kw, jw, pw, Dw)
      }
    }

    function KP(ww, Pw) {
      if (1 & Pw) return 2;
      let Uw = Pw >> 1,
        Fw = ww.status[Uw];
      if (4 == Fw) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & Fw) return Fw;
      ww.status[Uw] = 4;
      let Dw = ww.computeSlot(ww, ww.config.dynamicSlots[Uw]);
      return ww.status[Uw] = 2 | Dw
    }

    function tP(ww, Pw) {
      return 1 & Pw ? ww.config.staticValues[Pw >> 1] : ww.values[Pw >> 1]
    }
    const eP = Tw.define(),
      QP = Tw.define({
        combine: ww => ww.some((ww => ww)),
        static: !0
      }),
      hP = Tw.define({
        combine: ww => ww.length ? ww[0] : void 0,
        static: !0
      }),
      EP = Tw.define(),
      ZP = Tw.define(),
      gP = Tw.define(),
      WP = Tw.define({
        combine: ww => !!ww.length && ww[0]
      });
    class nP {
      constructor(ww, Pw) {
        this.type = ww, this.value = Pw
      }
      static define() {
        return new sP
      }
    }
    class sP {
      of(ww) {
        return new nP(this, ww)
      }
    }
    class aP {
      constructor(ww) {
        this.map = ww
      }
      of(ww) {
        return new AP(this, ww)
      }
    }
    class AP {
      constructor(ww, Pw) {
        this.type = ww, this.value = Pw
      }
      map(ww) {
        let Pw = this.type.map(this.value, ww);
        return void 0 === Pw ? void 0 : Pw == this.value ? this : new AP(this.type, Pw)
      }
      is(ww) {
        return this.type == ww
      }
      static define() {
        return new aP((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (ww => ww))
      }
      static mapEffects(ww, Pw) {
        if (!ww.length) return ww;
        let Uw = [];
        for (let Fw of ww) {
          let ww = Fw.map(Pw);
          ww && Uw.push(ww)
        }
        return Uw
      }
    }
    AP.reconfigure = AP.define(), AP.appendConfig = AP.define();
    class lP {
      constructor(ww, Pw, Uw, Fw, Dw, uw) {
        this.startState = ww, this.changes = Pw, this.selection = Uw, this.effects = Fw, this.annotations = Dw, this.scrollIntoView = uw, this._doc = null, this._state = null, Uw && Rw(Uw, Pw.newLength), Dw.some((ww => ww.type == lP.time)) || (this.annotations = Dw.concat(lP.time.of(Date.now())))
      }
      static create(ww, Pw, Uw, Fw, Dw, uw) {
        return new lP(ww, Pw, Uw, Fw, Dw, uw)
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
      annotation(ww) {
        for (let Pw of this.annotations)
          if (Pw.type == ww) return Pw.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(ww) {
        let Pw = this.annotation(lP.userEvent);
        return !(!Pw || !(Pw == ww || Pw.length > ww.length && Pw.slice(0, ww.length) == ww && "." == Pw[ww.length]))
      }
    }

    function dP(ww, Pw) {
      let Uw = [];
      for (let Fw = 0, Dw = 0;;) {
        let uw, jw;
        if (Fw < ww.length && (Dw == Pw.length || Pw[Dw] >= ww[Fw])) uw = ww[Fw++], jw = ww[Fw++];
        else {
          if (!(Dw < Pw.length)) return Uw;
          uw = Pw[Dw++], jw = Pw[Dw++]
        }!Uw.length || Uw[Uw.length - 1] < uw ? Uw.push(uw, jw) : Uw[Uw.length - 1] < jw && (Uw[Uw.length - 1] = jw)
      }
    }

    function HP(ww, Pw, Uw) {
      var Fw;
      let Dw, uw, jw;
      return Uw ? (Dw = Pw.changes, uw = Yw.empty(Pw.changes.length), jw = ww.changes.compose(Pw.changes)) : (Dw = Pw.changes.map(ww.changes), uw = ww.changes.mapDesc(Pw.changes, !0), jw = ww.changes.compose(Dw)), {
        changes: jw,
        selection: Pw.selection ? Pw.selection.map(uw) : null === (Fw = ww.selection) || void 0 === Fw ? void 0 : Fw.map(Dw),
        effects: AP.mapEffects(ww.effects, Dw).concat(AP.mapEffects(Pw.effects, uw)),
        annotations: ww.annotations.length ? ww.annotations.concat(Pw.annotations) : Pw.annotations,
        scrollIntoView: ww.scrollIntoView || Pw.scrollIntoView
      }
    }

    function qP(ww, Pw, Uw) {
      let Fw = Pw.selection,
        Dw = fP(Pw.annotations);
      return Pw.userEvent && (Dw = Dw.concat(lP.userEvent.of(Pw.userEvent))), {
        changes: Pw.changes instanceof Yw ? Pw.changes : Yw.of(Pw.changes || [], Uw, ww.facet(hP)),
        selection: Fw && (Fw instanceof yw ? Fw : yw.single(Fw.anchor, Fw.head)),
        effects: fP(Pw.effects),
        annotations: Dw,
        scrollIntoView: !!Pw.scrollIntoView
      }
    }

    function MP(ww, Pw, Uw) {
      let Fw = qP(ww, Pw.length ? Pw[0] : {}, ww.doc.length);
      Pw.length && !1 === Pw[0].filter && (Uw = !1);
      for (let uw = 1; uw < Pw.length; uw++) {
        !1 === Pw[uw].filter && (Uw = !1);
        let Dw = !!Pw[uw].sequential;
        Fw = HP(Fw, qP(ww, Pw[uw], Dw ? Fw.changes.newLength : ww.doc.length), Dw)
      }
      let Dw = lP.create(ww, Fw.changes, Fw.selection, Fw.effects, Fw.annotations, Fw.scrollIntoView);
      return function(ww) {
        let Pw = ww.startState,
          Uw = Pw.facet(gP),
          Fw = ww;
        for (let Dw = Uw.length - 1; Dw >= 0; Dw--) {
          let uw = Uw[Dw](ww);
          uw && Object.keys(uw).length && (Fw = HP(Fw, qP(Pw, uw, ww.changes.newLength), !0))
        }
        return Fw == ww ? ww : lP.create(Pw, ww.changes, ww.selection, Fw.effects, Fw.annotations, Fw.scrollIntoView)
      }(Uw ? function(ww) {
        let Pw = ww.startState,
          Uw = !0;
        for (let Dw of Pw.facet(EP)) {
          let Pw = Dw(ww);
          if (!1 === Pw) {
            Uw = !1;
            break
          }
          Array.isArray(Pw) && (Uw = !0 === Uw ? Pw : dP(Uw, Pw))
        }
        if (!0 !== Uw) {
          let Fw, Dw;
          if (!1 === Uw) Dw = ww.changes.invertedDesc, Fw = Yw.empty(Pw.doc.length);
          else {
            let Pw = ww.changes.filter(Uw);
            Fw = Pw.changes, Dw = Pw.filtered.mapDesc(Pw.changes).invertedDesc
          }
          ww = lP.create(Pw, Fw, ww.selection && ww.selection.map(Dw), AP.mapEffects(ww.effects, Dw), ww.annotations, ww.scrollIntoView)
        }
        let Fw = Pw.facet(ZP);
        for (let Dw = Fw.length - 1; Dw >= 0; Dw--) {
          let Uw = Fw[Dw](ww);
          ww = Uw instanceof lP ? Uw : Array.isArray(Uw) && 1 == Uw.length && Uw[0] instanceof lP ? Uw[0] : MP(Pw, fP(Uw), !1)
        }
        return ww
      }(Dw) : Dw)
    }
    lP.time = nP.define(), lP.userEvent = nP.define(), lP.addToHistory = nP.define(), lP.remote = nP.define();
    const mP = [];

    function fP(ww) {
      return null == ww ? mP : Array.isArray(ww) ? ww : [ww]
    }
    var BP = function(ww) {
      return ww[ww.Word = 0] = "Word", ww[ww.Space = 1] = "Space", ww[ww.Other = 2] = "Other", ww
    }(BP || (BP = {}));
    const zP = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let YP;
    try {
      YP = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (FU) {}

    function SP(ww) {
      return Pw => {
        if (!/\S/.test(Pw)) return BP.Space;
        if (function(ww) {
            if (YP) return YP.test(ww);
            for (let Pw = 0; Pw < ww.length; Pw++) {
              let Uw = ww[Pw];
              if (/\w/.test(Uw) || Uw > "\x80" && (Uw.toUpperCase() != Uw.toLowerCase() || zP.test(Uw))) return !0
            }
            return !1
          }(Pw)) return BP.Word;
        for (let Uw = 0; Uw < ww.length; Uw++)
          if (Pw.indexOf(ww[Uw]) > -1) return BP.Word;
        return BP.Other
      }
    }
    class iP {
      constructor(ww, Pw, Uw, Fw, Dw, uw) {
        this.config = ww, this.doc = Pw, this.selection = Uw, this.values = Fw, this.status = ww.statusTemplate.slice(), this.computeSlot = Dw, uw && (uw._state = this);
        for (let jw = 0; jw < this.config.dynamicSlots.length; jw++) KP(this, jw << 1);
        this.computeSlot = null
      }
      field(ww) {
        let Pw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Uw = this.config.address[ww.id];
        if (null != Uw) return KP(this, Uw), tP(this, Uw);
        if (Pw) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var ww = arguments.length, Pw = new Array(ww), Uw = 0; Uw < ww; Uw++) Pw[Uw] = arguments[Uw];
        return MP(this, Pw, !0)
      }
      applyTransaction(ww) {
        let Pw, Uw = this.config,
          {
            base: Fw,
            compartments: Dw
          } = Uw;
        for (let jw of ww.effects) jw.is(pP.reconfigure) ? (Uw && (Dw = new Map, Uw.compartments.forEach(((ww, Pw) => Dw.set(Pw, ww))), Uw = null), Dw.set(jw.value.compartment, jw.value.extension)) : jw.is(AP.reconfigure) ? (Uw = null, Fw = jw.value) : jw.is(AP.appendConfig) && (Uw = null, Fw = fP(Fw).concat(jw.value));
        if (Uw) Pw = ww.startState.values.slice();
        else {
          Uw = LP.resolve(Fw, Dw, this), Pw = new iP(Uw, this.doc, this.selection, Uw.dynamicSlots.map((() => null)), ((ww, Pw) => Pw.reconfigure(ww, this)), null).values
        }
        let uw = ww.startState.facet(QP) ? ww.newSelection : ww.newSelection.asSingle();
        new iP(Uw, ww.newDoc, uw, Pw, ((Pw, Uw) => Uw.update(Pw, ww)), ww)
      }
      replaceSelection(ww) {
        return "string" == typeof ww && (ww = this.toText(ww)), this.changeByRange((Pw => ({
          changes: {
            from: Pw.from,
            to: Pw.to,
            insert: ww
          },
          range: yw.cursor(Pw.from + ww.length)
        })))
      }
      changeByRange(ww) {
        let Pw = this.selection,
          Uw = ww(Pw.Le[0]),
          Fw = this.changes(Uw.changes),
          Dw = [Uw.range],
          uw = fP(Uw.effects);
        for (let jw = 1; jw < Pw.Le.length; jw++) {
          let Uw = ww(Pw.Le[jw]),
            pw = this.changes(Uw.changes),
            ow = pw.map(Fw);
          for (let ww = 0; ww < jw; ww++) Dw[ww] = Dw[ww].map(ow);
          let Lw = Fw.mapDesc(pw, !0);
          Dw.push(Uw.range.map(Lw)), Fw = Fw.compose(ow), uw = AP.mapEffects(uw, ow).concat(AP.mapEffects(fP(Uw.effects), Lw))
        }
        return {
          changes: Fw,
          selection: yw.create(Dw, Pw.mainIndex),
          effects: uw
        }
      }
      changes() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return ww instanceof Yw ? ww : Yw.of(ww, this.doc.length, this.facet(iP.lineSeparator))
      }
      toText(ww) {
        return Ew.of(ww.split(this.facet(iP.lineSeparator) || fw))
      }
      sliceDoc() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(ww, Pw, this.lineBreak)
      }
      facet(ww) {
        let Pw = this.config.address[ww.id];
        return null == Pw ? ww.default : (KP(this, Pw), tP(this, Pw))
      }
      toJSON(ww) {
        let Pw = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (ww)
          for (let Uw in ww) {
            let Fw = ww[Uw];
            Fw instanceof bw && null != this.config.address[Fw.id] && (Pw[Uw] = Fw.spec.toJSON(this.field(ww[Uw]), this))
          }
        return Pw
      }
      static fromJSON(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Uw = arguments.length > 2 ? arguments[2] : void 0;
        if (!ww || "string" != typeof ww.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let Fw = [];
        if (Uw)
          for (let Dw in Uw)
            if (Object.prototype.hasOwnProperty.call(ww, Dw)) {
              let Pw = Uw[Dw],
                uw = ww[Dw];
              Fw.push(Pw.init((ww => Pw.spec.fromJSON(uw, ww))))
            } return iP.create({
          doc: ww.doc,
          selection: yw.fromJSON(ww.selection),
          extensions: Pw.extensions ? Fw.concat([Pw.extensions]) : Fw
        })
      }
      static create() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          Pw = LP.resolve(ww.extensions || [], new Map),
          Uw = ww.doc instanceof Ew ? ww.doc : Ew.of((ww.doc || "").split(Pw.staticFacet(iP.lineSeparator) || fw)),
          Fw = ww.selection ? ww.selection instanceof yw ? ww.selection : yw.single(ww.selection.anchor, ww.selection.head) : yw.single(0);
        return Rw(Fw, Uw.length), Pw.staticFacet(QP) || (Fw = Fw.asSingle()), new iP(Pw, Uw, Fw, Pw.dynamicSlots.map((() => null)), ((ww, Pw) => Pw.create(ww)), null)
      }
      get tabSize() {
        return this.facet(iP.tabSize)
      }
      get lineBreak() {
        return this.facet(iP.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(WP)
      }
      phrase(ww) {
        for (var Pw = arguments.length, Uw = new Array(Pw > 1 ? Pw - 1 : 0), Fw = 1; Fw < Pw; Fw++) Uw[Fw - 1] = arguments[Fw];
        for (let Dw of this.facet(iP.phrases))
          if (Object.prototype.hasOwnProperty.call(Dw, ww)) {
            ww = Dw[ww];
            break
          } return Uw.length && (ww = ww.replace(/\$(\$|\d*)/g, ((ww, Pw) => {
          if ("$" == Pw) return "$";
          let Fw = +(Pw || 1);
          return !Fw || Fw > Uw.length ? ww : Uw[Fw - 1]
        }))), ww
      }
      languageDataAt(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          Fw = [];
        for (let Dw of this.facet(eP))
          for (let uw of Dw(this, Pw, Uw)) Object.prototype.hasOwnProperty.call(uw, ww) && Fw.push(uw[ww]);
        return Fw
      }
      charCategorizer(ww) {
        let Pw = this.languageDataAt("wordChars", ww);
        return SP(Pw.length ? Pw[0] : "")
      }
      wordAt(ww) {
        let {
          text: Pw,
          from: Uw,
          length: Fw
        } = this.doc.lineAt(ww), Dw = this.charCategorizer(ww), uw = ww - Uw, jw = ww - Uw;
        for (; uw > 0;) {
          let ww = Hw(Pw, uw, !1);
          if (Dw(Pw.slice(ww, uw)) != BP.Word) break;
          uw = ww
        }
        for (; jw < Fw;) {
          let ww = Hw(Pw, jw);
          if (Dw(Pw.slice(jw, ww)) != BP.Word) break;
          jw = ww
        }
        return uw == jw ? null : yw.range(uw + Uw, jw + Uw)
      }
    }

    function kP(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        Fw = {};
      for (let Dw of ww)
        for (let ww of Object.keys(Dw)) {
          let Pw = Dw[ww],
            uw = Fw[ww];
          if (void 0 === uw) Fw[ww] = Pw;
          else if (uw === Pw || void 0 === Pw);
          else {
            if (!Object.hasOwnProperty.call(Uw, ww)) throw new Error("Config merge conflict for field " + ww);
            Fw[ww] = Uw[ww](uw, Pw)
          }
        }
      for (let Dw in Pw) void 0 === Fw[Dw] && (Fw[Dw] = Pw[Dw]);
      return Fw
    }
    iP.allowMultipleSelections = QP, iP.tabSize = Tw.define({
      combine: ww => ww.length ? ww[0] : 4
    }), iP.lineSeparator = hP, iP.readOnly = WP, iP.phrases = Tw.define({
      compare(ww, Pw) {
        let Uw = Object.keys(ww),
          Fw = Object.keys(Pw);
        return Uw.length == Fw.length && Uw.every((Uw => ww[Uw] == Pw[Uw]))
      }
    }), iP.languageData = eP, iP.changeFilter = EP, iP.transactionFilter = ZP, iP.transactionExtender = gP, pP.reconfigure = AP.define();
    class xP {
      eq(ww) {
        return this == ww
      }
      range(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww;
        return vP.create(ww, Pw, this)
      }
    }

    function GP(ww, Pw) {
      return ww == Pw || ww.constructor == Pw.constructor && ww.eq(Pw)
    }
    xP.prototype.startSide = xP.prototype.endSide = 0, xP.prototype.point = !1, xP.prototype.mapMode = Bw.TrackDel;
    class vP {
      constructor(ww, Pw, Uw) {
        this.from = ww, this.to = Pw, this.value = Uw
      }
      static create(ww, Pw, Uw) {
        return new vP(ww, Pw, Uw)
      }
    }

    function CP(ww, Pw) {
      return ww.from - Pw.from || ww.value.startSide - Pw.value.startSide
    }
    class yP {
      constructor(ww, Pw, Uw, Fw) {
        this.from = ww, this.to = Pw, this.value = Uw, this.aUw = Fw
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(ww, Pw, Uw) {
        let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Dw = Uw ? this.to : this.from;
        for (let uw = Fw, jw = Dw.length;;) {
          if (uw == jw) return uw;
          let Fw = uw + jw >> 1,
            pw = Dw[Fw] - ww || (Uw ? this.value[Fw].endSide : this.value[Fw].startSide) - Pw;
          if (Fw == uw) return pw >= 0 ? uw : jw;
          pw >= 0 ? jw = Fw : uw = Fw + 1
        }
      }
      between(ww, Pw, Uw, Fw) {
        for (let Dw = this.findIndex(Pw, -1e9, !0), uw = this.findIndex(Uw, 1e9, !1, Dw); Dw < uw; Dw++)
          if (!1 === Fw(this.from[Dw] + ww, this.to[Dw] + ww, this.value[Dw])) return !1
      }
      map(ww, Pw) {
        let Uw = [],
          Fw = [],
          Dw = [],
          uw = -1,
          jw = -1;
        for (let pw = 0; pw < this.value.length; pw++) {
          let ow, Lw, Kw = this.value[pw],
            tw = this.from[pw] + ww,
            ew = this.to[pw] + ww;
          if (tw == ew) {
            let ww = Pw.mapPos(tw, Kw.startSide, Kw.mapMode);
            if (null == ww) continue;
            if (ow = Lw = ww, Kw.startSide != Kw.endSide && (Lw = Pw.mapPos(tw, Kw.endSide), Lw < ow)) continue
          } else if (ow = Pw.mapPos(tw, Kw.startSide), Lw = Pw.mapPos(ew, Kw.endSide), ow > Lw || ow == Lw && Kw.startSide > 0 && Kw.endSide <= 0) continue;
          (Lw - ow || Kw.endSide - Kw.startSide) < 0 || (uw < 0 && (uw = ow), Kw.point && (jw = Math.max(jw, Lw - ow)), Uw.push(Kw), Fw.push(ow - uw), Dw.push(Lw - uw))
        }
        return {
          mapped: Uw.length ? new yP(Fw, Dw, Uw, jw) : null,
          pos: uw
        }
      }
    }
    class RP {
      constructor(ww, Pw, Uw, Fw) {
        this.chunkPos = ww, this.chunk = Pw, this.nextLayer = Uw, this.aUw = Fw
      }
      static create(ww, Pw, Uw, Fw) {
        return new RP(ww, Pw, Uw, Fw)
      }
      get length() {
        let ww = this.chunk.length - 1;
        return ww < 0 ? 0 : Math.max(this.chunkEnd(ww), this.nextLayer.length)
      }
      get size() {
        if (this.isEmpty) return 0;
        let ww = this.nextLayer.size;
        for (let Pw of this.chunk) ww += Pw.value.length;
        return ww
      }
      chunkEnd(ww) {
        return this.chunkPos[ww] + this.chunk[ww].length
      }
      update(ww) {
        let {
          add: Pw = [],
          sort: Uw = !1,
          filterFrom: Fw = 0,
          filterTo: Dw = this.length
        } = ww, uw = ww.filter;
        if (0 == Pw.length && !uw) return this;
        if (Uw && (Pw = Pw.slice().sort(CP)), this.isEmpty) return Pw.length ? RP.of(Pw) : this;
        let jw = new TP(this, null, -1).goto(0),
          pw = 0,
          ow = [],
          Lw = new OP;
        for (; jw.value || pw < Pw.length;)
          if (pw < Pw.length && (jw.from - Pw[pw].from || jw.startSide - Pw[pw].value.startSide) >= 0) {
            let ww = Pw[pw++];
            Lw.addInner(ww.from, ww.to, ww.value) || ow.push(ww)
          } else 1 == jw.rangeIndex && jw.chunkIndex < this.chunk.length && (pw == Pw.length || this.chunkEnd(jw.chunkIndex) < Pw[pw].from) && (!uw || Fw > this.chunkEnd(jw.chunkIndex) || Dw < this.chunkPos[jw.chunkIndex]) && Lw.addChunk(this.chunkPos[jw.chunkIndex], this.chunk[jw.chunkIndex]) ? jw.nextChunk() : ((!uw || Fw > jw.to || Dw < jw.from || uw(jw.from, jw.to, jw.value)) && (Lw.addInner(jw.from, jw.to, jw.value) || ow.push(vP.create(jw.from, jw.to, jw.value))), jw.next());
        return Lw.finishInner(this.nextLayer.isEmpty && !ow.length ? RP.empty : this.nextLayer.update({
          add: ow,
          filter: uw,
          filterFrom: Fw,
          filterTo: Dw
        }))
      }
      map(ww) {
        if (ww.empty || this.isEmpty) return this;
        let Pw = [],
          Uw = [],
          Fw = -1;
        for (let uw = 0; uw < this.chunk.length; uw++) {
          let Dw = this.chunkPos[uw],
            jw = this.chunk[uw],
            pw = ww.touchesRange(Dw, Dw + jw.length);
          if (!1 === pw) Fw = Math.max(Fw, jw.aUw), Pw.push(jw), Uw.push(ww.mapPos(Dw));
          else if (!0 === pw) {
            let {
              mapped: uw,
              pos: pw
            } = jw.map(Dw, ww);
            uw && (Fw = Math.max(Fw, uw.aUw), Pw.push(uw), Uw.push(pw))
          }
        }
        let Dw = this.nextLayer.map(ww);
        return 0 == Pw.length ? Dw : new RP(Uw, Pw, Dw || RP.empty, Fw)
      }
      between(ww, Pw, Uw) {
        if (!this.isEmpty) {
          for (let Fw = 0; Fw < this.chunk.length; Fw++) {
            let Dw = this.chunkPos[Fw],
              uw = this.chunk[Fw];
            if (Pw >= Dw && ww <= Dw + uw.length && !1 === uw.between(Dw, ww - Dw, Pw - Dw, Uw)) return
          }
          this.nextLayer.between(ww, Pw, Uw)
        }
      }
      iter() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return JP.from([this]).goto(ww)
      }
      get isEmpty() {
        return this.nextLayer == this
      }
      static iter(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return JP.from(ww).goto(Pw)
      }
      static compare(ww, Pw, Uw, Fw) {
        let Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          uw = ww.filter((ww => ww.aUw > 0 || !ww.isEmpty && ww.aUw >= Dw)),
          jw = Pw.filter((ww => ww.aUw > 0 || !ww.isEmpty && ww.aUw >= Dw)),
          pw = cP(uw, jw, Uw),
          ow = new rP(uw, pw, Dw),
          Lw = new rP(jw, pw, Dw);
        Uw.iterGaps(((ww, Pw, Uw) => IP(ow, ww, Lw, Pw, Uw, Fw))), Uw.empty && 0 == Uw.length && IP(ow, 0, Lw, 0, 0, Fw)
      }
      static eq(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Fw = arguments.length > 3 ? arguments[3] : void 0;
        null == Fw && (Fw = 999999999);
        let Dw = ww.filter((ww => !ww.isEmpty && Pw.indexOf(ww) < 0)),
          uw = Pw.filter((Pw => !Pw.isEmpty && ww.indexOf(Pw) < 0));
        if (Dw.length != uw.length) return !1;
        if (!Dw.length) return !0;
        let jw = cP(Dw, uw),
          pw = new rP(Dw, jw, 0).goto(Uw),
          ow = new rP(uw, jw, 0).goto(Uw);
        for (;;) {
          if (pw.to != ow.to || !XP(pw.active, ow.active) || pw.point && (!ow.point || !GP(pw.point, ow.point))) return !1;
          if (pw.to > Fw) return !0;
          pw.next(), ow.next()
        }
      }
      static spans(ww, Pw, Uw, Fw) {
        let Dw = new rP(ww, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(Pw),
          uw = Pw,
          jw = Dw.openStart;
        for (;;) {
          let ww = Math.min(Dw.to, Uw);
          if (Dw.point) {
            let Uw = Dw.activeForPoint(Dw.to),
              pw = Dw.pointFrom < Pw ? Uw.length + 1 : Dw.point.startSide < 0 ? Uw.length : Math.min(Uw.length, jw);
            Fw.point(uw, ww, Dw.point, Uw, pw, Dw.pointRank), jw = Math.min(Dw.openEnd(ww), Uw.length)
          } else ww > uw && (Fw.span(uw, ww, Dw.active, jw), jw = Dw.openEnd(ww));
          if (Dw.to > Uw) return jw + (Dw.point && Dw.to > Uw ? 1 : 0);
          uw = Dw.to, Dw.next()
        }
      }
      static of (ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Uw = new OP;
        for (let Fw of ww instanceof vP ? [ww] : Pw ? function(ww) {
            if (ww.length > 1)
              for (let Pw = ww[0], Uw = 1; Uw < ww.length; Uw++) {
                let Fw = ww[Uw];
                if (CP(Pw, Fw) > 0) return ww.slice().sort(CP);
                Pw = Fw
              }
            return ww
          }(ww) : ww) Uw.add(Fw.from, Fw.to, Fw.value);
        return Uw.finish()
      }
      static join(ww) {
        if (!ww.length) return RP.empty;
        let Pw = ww[ww.length - 1];
        for (let Uw = ww.length - 2; Uw >= 0; Uw--)
          for (let Fw = ww[Uw]; Fw != RP.empty; Fw = Fw.nextLayer) Pw = new RP(Fw.chunkPos, Fw.chunk, Pw, Math.max(Fw.aUw, Pw.aUw));
        return Pw
      }
    }
    RP.empty = new RP([], [], null, -1), RP.empty.nextLayer = RP.empty;
    class OP {
      finishChunk(ww) {
        this.chunks.push(new yP(this.from, this.to, this.value, this.aUw)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.aUw), this.aUw = -1, ww && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.aUw = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(ww, Pw, Uw) {
        this.addInner(ww, Pw, Uw) || (this.nextLayer || (this.nextLayer = new OP)).add(ww, Pw, Uw)
      }
      addInner(ww, Pw, Uw) {
        let Fw = ww - this.lastTo || Uw.startSide - this.last.endSide;
        if (Fw <= 0 && (ww - this.lastFrom || Uw.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(Fw < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = ww), this.from.push(ww - this.chunkStart), this.to.push(Pw - this.chunkStart), this.last = Uw, this.lastFrom = ww, this.lastTo = Pw, this.value.push(Uw), Uw.point && (this.aUw = Math.max(this.aUw, Pw - ww)), !0)
      }
      addChunk(ww, Pw) {
        if ((ww - this.lastTo || Pw.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, Pw.aUw), this.chunks.push(Pw), this.chunkPos.push(ww);
        let Uw = Pw.value.length - 1;
        return this.last = Pw.value[Uw], this.lastFrom = Pw.from[Uw] + ww, this.lastTo = Pw.to[Uw] + ww, !0
      }
      finish() {
        return this.finishInner(RP.empty)
      }
      finishInner(ww) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return ww;
        let Pw = RP.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(ww) : ww, this.setMaxPoint);
        return this.from = null, Pw
      }
    }

    function cP(ww, Pw, Uw) {
      let Fw = new Map;
      for (let uw of ww)
        for (let ww = 0; ww < uw.chunk.length; ww++) uw.chunk[ww].aUw <= 0 && Fw.set(uw.chunk[ww], uw.chunkPos[ww]);
      let Dw = new Set;
      for (let uw of Pw)
        for (let ww = 0; ww < uw.chunk.length; ww++) {
          let Pw = Fw.get(uw.chunk[ww]);
          null == Pw || (Uw ? Uw.mapPos(Pw) : Pw) != uw.chunkPos[ww] || (null === Uw || void 0 === Uw ? void 0 : Uw.touchesRange(Pw, Pw + uw.chunk[ww].length)) || Dw.add(uw.chunk[ww])
        }
      return Dw
    }
    class TP {
      constructor(ww, Pw, Uw) {
        let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = ww, this.skip = Pw, this.AUw = Uw, this.rank = Fw
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(ww, Pw, !1), this
      }
      gotoInner(ww, Pw, Uw) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let Pw = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(Pw) || this.layer.chunkEnd(this.chunkIndex) < ww || Pw.aUw < this.AUw)) break;
          this.chunkIndex++, Uw = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let Fw = this.layer.chunk[this.chunkIndex].findIndex(ww - this.layer.chunkPos[this.chunkIndex], Pw, !0);
          (!Uw || this.rangeIndex < Fw) && this.setRangeIndex(Fw)
        }
        this.next()
      }
      forward(ww, Pw) {
        (this.to - ww || this.endSide - Pw) < 0 && this.gotoInner(ww, Pw, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let ww = this.layer.chunkPos[this.chunkIndex],
              Pw = this.layer.chunk[this.chunkIndex],
              Uw = ww + Pw.from[this.rangeIndex];
            if (this.from = Uw, this.to = ww + Pw.to[this.rangeIndex], this.value = Pw.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.AUw < 0 || this.value.point && this.to - this.from >= this.AUw) break
          }
        }
      }
      setRangeIndex(ww) {
        if (ww == this.layer.chunk[this.chunkIndex].value.length) {
          if (this.chunkIndex++, this.skip)
            for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
          this.rangeIndex = 0
        } else this.rangeIndex = ww
      }
      nextChunk() {
        this.chunkIndex++, this.rangeIndex = 0, this.next()
      }
      compare(ww) {
        return this.from - ww.from || this.startSide - ww.startSide || this.rank - ww.rank || this.to - ww.to || this.endSide - ww.endSide
      }
    }
    class JP {
      constructor(ww) {
        this.heap = ww
      }
      static from(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          Fw = [];
        for (let Dw = 0; Dw < ww.length; Dw++)
          for (let uw = ww[Dw]; !uw.isEmpty; uw = uw.nextLayer) uw.aUw >= Uw && Fw.push(new TP(uw, Pw, Uw, Dw));
        return 1 == Fw.length ? Fw[0] : new JP(Fw)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let Uw of this.heap) Uw.goto(ww, Pw);
        for (let Uw = this.heap.length >> 1; Uw >= 0; Uw--) VP(this.heap, Uw);
        return this.next(), this
      }
      forward(ww, Pw) {
        for (let Uw of this.heap) Uw.forward(ww, Pw);
        for (let Uw = this.heap.length >> 1; Uw >= 0; Uw--) VP(this.heap, Uw);
        (this.to - ww || this.value.endSide - Pw) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let ww = this.heap[0];
          this.from = ww.from, this.to = ww.to, this.value = ww.value, this.rank = ww.rank, ww.value && ww.next(), VP(this.heap, 0)
        }
      }
    }

    function VP(ww, Pw) {
      for (let Uw = ww[Pw];;) {
        let Fw = 1 + (Pw << 1);
        if (Fw >= ww.length) break;
        let Dw = ww[Fw];
        if (Fw + 1 < ww.length && Dw.compare(ww[Fw + 1]) >= 0 && (Dw = ww[Fw + 1], Fw++), Uw.compare(Dw) < 0) break;
        ww[Fw] = Uw, ww[Pw] = Dw, Pw = Fw
      }
    }
    class rP {
      constructor(ww, Pw, Uw) {
        this.AUw = Uw, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = JP.from(ww, Pw, Uw)
      }
      goto(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(ww, Pw), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = ww, this.endSide = Pw, this.openStart = -1, this.next(), this
      }
      forward(ww, Pw) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - ww || this.active[this.minActive].endSide - Pw) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(ww, Pw)
      }
      removeActive(ww) {
        NP(this.active, ww), NP(this.activeTo, ww), NP(this.activeRank, ww), this.minActive = wU(this.active, this.activeTo)
      }
      addActive(ww) {
        let Pw = 0,
          {
            value: Uw,
            to: Fw,
            rank: Dw
          } = this.cursor;
        for (; Pw < this.activeRank.length && (Dw - this.activeRank[Pw] || Fw - this.activeTo[Pw]) > 0;) Pw++;
        bP(this.active, Pw, Uw), bP(this.activeTo, Pw, Fw), bP(this.activeRank, Pw, Dw), ww && bP(ww, Pw, this.cursor.from), this.minActive = wU(this.active, this.activeTo)
      }
      next() {
        let ww = this.to,
          Pw = this.point;
        this.point = null;
        let Uw = this.openStart < 0 ? [] : null;
        for (;;) {
          let Fw = this.minActive;
          if (Fw > -1 && (this.activeTo[Fw] - this.cursor.from || this.active[Fw].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[Fw] > ww) {
              this.to = this.activeTo[Fw], this.endSide = this.active[Fw].endSide;
              break
            }
            this.removeActive(Fw), Uw && NP(Uw, Fw)
          } else {
            if (!this.cursor.value) {
              this.to = this.endSide = 1e9;
              break
            }
            if (this.cursor.from > ww) {
              this.to = this.cursor.from, this.endSide = this.cursor.startSide;
              break
            } {
              let ww = this.cursor.value;
              if (ww.point) {
                if (!(Pw && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = ww, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = ww.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(Uw), this.cursor.next()
            }
          }
        }
        if (Uw) {
          this.openStart = 0;
          for (let Pw = Uw.length - 1; Pw >= 0 && Uw[Pw] < ww; Pw--) this.openStart++
        }
      }
      activeForPoint(ww) {
        if (!this.active.length) return this.active;
        let Pw = [];
        for (let Uw = this.active.length - 1; Uw >= 0 && !(this.activeRank[Uw] < this.pointRank); Uw--)(this.activeTo[Uw] > ww || this.activeTo[Uw] == ww && this.active[Uw].endSide >= this.point.endSide) && Pw.push(this.active[Uw]);
        return Pw.reverse()
      }
      openEnd(ww) {
        let Pw = 0;
        for (let Uw = this.activeTo.length - 1; Uw >= 0 && this.activeTo[Uw] > ww; Uw--) Pw++;
        return Pw
      }
    }

    function IP(ww, Pw, Uw, Fw, Dw, uw) {
      ww.goto(Pw), Uw.goto(Fw);
      let jw = Fw + Dw,
        pw = Fw,
        ow = Fw - Pw,
        Lw = !!uw.boundChange;
      for (let Kw = !1;;) {
        let Pw = ww.to + ow - Uw.to,
          Fw = Pw || ww.endSide - Uw.endSide,
          Dw = Fw < 0 ? ww.to + ow : Uw.to,
          tw = Math.min(Dw, jw);
        if (ww.point || Uw.point ? (ww.point && Uw.point && GP(ww.point, Uw.point) && XP(ww.activeForPoint(ww.to), Uw.activeForPoint(Uw.to)) || uw.comparePoint(pw, tw, ww.point, Uw.point), Kw = !1) : (Kw && uw.boundChange(pw), tw > pw && !XP(ww.active, Uw.active) && uw.compareRange(pw, tw, ww.active, Uw.active), Lw && tw < jw && (Pw || ww.openEnd(Dw) != Uw.openEnd(Dw)) && (Kw = !0)), Dw > jw) break;
        pw = Dw, Fw <= 0 && ww.next(), Fw >= 0 && Uw.next()
      }
    }

    function XP(ww, Pw) {
      if (ww.length != Pw.length) return !1;
      for (let Uw = 0; Uw < ww.length; Uw++)
        if (ww[Uw] != Pw[Uw] && !GP(ww[Uw], Pw[Uw])) return !1;
      return !0
    }

    function NP(ww, Pw) {
      for (let Uw = Pw, Fw = ww.length - 1; Uw < Fw; Uw++) ww[Uw] = ww[Uw + 1];
      ww.pop()
    }

    function bP(ww, Pw, Uw) {
      for (let Fw = ww.length - 1; Fw >= Pw; Fw--) ww[Fw + 1] = ww[Fw];
      ww[Pw] = Uw
    }

    function wU(ww, Pw) {
      let Uw = -1,
        Fw = 1e9;
      for (let Dw = 0; Dw < Pw.length; Dw++)(Pw[Dw] - Fw || ww[Dw].endSide - ww[Uw].endSide) < 0 && (Uw = Dw, Fw = Pw[Dw]);
      return Uw
    }

    function PU(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ww.length,
        Fw = 0;
      for (let Dw = 0; Dw < Uw && Dw < ww.length;) 9 == ww.charCodeAt(Dw) ? (Fw += Pw - Fw % Pw, Dw++) : (Fw++, Dw = Hw(ww, Dw));
      return Fw
    }

    function UU(ww, Pw, Uw, Fw) {
      for (let Dw = 0, uw = 0;;) {
        if (uw >= Pw) return Dw;
        if (Dw == ww.length) break;
        uw += 9 == ww.charCodeAt(Dw) ? Uw - uw % Uw : 1, Dw = Hw(ww, Dw)
      }
      return !0 === Fw ? -1 : ww.length
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);