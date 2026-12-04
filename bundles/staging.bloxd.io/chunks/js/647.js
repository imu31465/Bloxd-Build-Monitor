export const id = 647;
export const ids = [647];
export const modules = {
  56083: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => GM,
      f: () => Is,
      ChangeSet: () => ks,
      i: () => nM,
      k: () => ys,
      o: () => LM,
      q: () => hs,
      u: () => ns,
      x: () => bM,
      F: () => CM,
      B: () => eM,
      J: () => lM,
      M: () => QM,
      P: () => sM,
      T: () => Os,
      X: () => WM,
      Z: () => Ss,
      $: () => Hs,
      bb: () => TM,
      eb: () => qq,
      ib: () => cs,
      lb: () => Pq,
      mb: () => ps
    });
    let Ps = [],
      as = [];

    function Ys(ss) {
      if (ss < 768) return !1;
      for (let Ms = 0, qs = Ps.length;;) {
        let Ys = Ms + qs >> 1;
        if (ss < Ps[Ys]) qs = Ys;
        else {
          if (!(ss >= as[Ys])) return !0;
          Ms = Ys + 1
        }
        if (Ms == qs) return !1
      }
    }

    function bs(ss) {
      return ss >= 127462 && ss <= 127487
    }(() => {
      let ss = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((ss => ss ? parseInt(ss, 36) : 1));
      for (let Ms = 0, qs = 0; Ms < ss.length; Ms++)(Ms % 2 ? as : Ps).push(qs += ss[Ms])
    })();
    const gs = 8205;

    function vs(ss, Ms) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Fs : zs)(ss, Ms, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function Fs(ss, Ms, qs) {
      if (Ms == ss.length) return Ms;
      Ms && ds(ss.charCodeAt(Ms)) && os(ss.charCodeAt(Ms - 1)) && Ms--;
      let Ps = Xs(ss, Ms);
      for (Ms += Bs(Ps); Ms < ss.length;) {
        let as = Xs(ss, Ms);
        if (Ps == gs || as == gs || qs && Ys(as)) Ms += Bs(as), Ps = as;
        else {
          if (!bs(as)) break;
          {
            let qs = 0,
              Ps = Ms - 2;
            for (; Ps >= 0 && bs(Xs(ss, Ps));) qs++, Ps -= 2;
            if (qs % 2 == 0) break;
            Ms += 2
          }
        }
      }
      return Ms
    }

    function zs(ss, Ms, qs) {
      for (; Ms > 0;) {
        let Ps = Fs(ss, Ms - 2, qs);
        if (Ps < Ms) return Ps;
        Ms--
      }
      return 0
    }

    function Xs(ss, Ms) {
      let qs = ss.charCodeAt(Ms);
      if (!os(qs) || Ms + 1 == ss.length) return qs;
      let Ps = ss.charCodeAt(Ms + 1);
      return ds(Ps) ? Ps - 56320 + (qs - 55296 << 10) + 65536 : qs
    }

    function ds(ss) {
      return ss >= 56320 && ss < 57344
    }

    function os(ss) {
      return ss >= 55296 && ss < 56320
    }

    function Bs(ss) {
      return ss < 65536 ? 1 : 2
    }
    class Os {
      lineAt(ss) {
        if (ss < 0 || ss > this.length) throw new RangeError(`Invalid position ${ss} in document of length ${this.length}`);
        return this.lineInner(ss, !1, 1, 0)
      }
      line(ss) {
        if (ss < 1 || ss > this.lines) throw new RangeError(`Invalid line number ${ss} in ${this.lines}-line document`);
        return this.lineInner(ss, !0, 1, 0)
      }
      replace(ss, Ms, qs) {
        [ss, Ms] = Es(this, ss, Ms);
        let Ps = [];
        return this.decompose(0, ss, Ps, 2), qs.length && qs.decompose(0, qs.length, Ps, 3), this.decompose(Ms, this.length, Ps, 1), Ds.from(Ps, this.length - (Ms - ss) + qs.length)
      }
      append(ss) {
        return this.replace(this.length, this.length, ss)
      }
      slice(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [ss, Ms] = Es(this, ss, Ms);
        let qs = [];
        return this.decompose(ss, Ms, qs, 0), Ds.from(qs, Ms - ss)
      }
      eq(ss) {
        if (ss == this) return !0;
        if (ss.length != this.length || ss.lines != this.lines) return !1;
        let Ms = this.scanIdentical(ss, 1),
          qs = this.length - this.scanIdentical(ss, -1),
          Ps = new Zs(this),
          as = new Zs(ss);
        for (let Ys = Ms, bs = Ms;;) {
          if (Ps.next(Ys), as.next(Ys), Ys = 0, Ps.lineBreak != as.lineBreak || Ps.done != as.done || Ps.value != as.value) return !1;
          if (bs += Ps.value.length, Ps.done || bs >= qs) return !0
        }
      }
      iter() {
        return new Zs(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new Us(this, ss, Ms)
      }
      iterLines(ss, Ms) {
        let qs;
        if (null == ss) qs = this.iter();
        else {
          null == Ms && (Ms = this.lines + 1);
          let Ps = this.line(ss).from;
          qs = this.iterRange(Ps, Math.max(Ps, Ms == this.lines + 1 ? this.length : Ms <= 1 ? 0 : this.line(Ms - 1).to))
        }
        return new Qs(qs)
      }
      toString() {
        return this.sliceString(0)
      }
      toJSON() {
        let ss = [];
        return this.flatten(ss), ss
      }
      constructor() {}
      static of (ss) {
        if (0 == ss.length) throw new RangeError("A document must have at least one line");
        return 1 != ss.length || ss[0] ? ss.length <= 32 ? new is(ss) : Ds.from(is.split(ss, [])) : Os.empty
      }
    }
    class is extends Os {
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(ss) {
          let Ms = -1;
          for (let qs of ss) Ms += qs.length + 1;
          return Ms
        }(ss);
        super(), this.text = ss, this.length = Ms
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(ss, Ms, qs, Ps) {
        for (let as = 0;; as++) {
          let Ys = this.text[as],
            bs = Ps + Ys.length;
          if ((Ms ? qs : bs) >= ss) return new Ws(Ps, bs, qs, Ys);
          Ps = bs + 1, qs++
        }
      }
      decompose(ss, Ms, qs, Ps) {
        let as = ss <= 0 && Ms >= this.length ? this : new is(Gs(this.text, ss, Ms), Math.min(Ms, this.length) - Math.max(0, ss));
        if (1 & Ps) {
          let ss = qs.pop(),
            Ms = ts(as.text, ss.text.slice(), 0, as.length);
          if (Ms.length <= 32) qs.push(new is(Ms, ss.length + as.length));
          else {
            let ss = Ms.length >> 1;
            qs.push(new is(Ms.slice(0, ss)), new is(Ms.slice(ss)))
          }
        } else qs.push(as)
      }
      replace(ss, Ms, qs) {
        if (!(qs instanceof is)) return super.replace(ss, Ms, qs);
        [ss, Ms] = Es(this, ss, Ms);
        let Ps = ts(this.text, ts(qs.text, Gs(this.text, 0, ss)), Ms),
          as = this.length + qs.length - (Ms - ss);
        return Ps.length <= 32 ? new is(Ps, as) : Ds.from(is.split(Ps, []), as)
      }
      sliceString(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [ss, Ms] = Es(this, ss, Ms);
        let Ps = "";
        for (let as = 0, Ys = 0; as <= Ms && Ys < this.text.length; Ys++) {
          let bs = this.text[Ys],
            gs = as + bs.length;
          as > ss && Ys && (Ps += qs), ss < gs && Ms > as && (Ps += bs.slice(Math.max(0, ss - as), Ms - as)), as = gs + 1
        }
        return Ps
      }
      flatten(ss) {
        for (let Ms of this.text) ss.push(Ms)
      }
      scanIdentical() {
        return 0
      }
      static split(ss, Ms) {
        let qs = [],
          Ps = -1;
        for (let as of ss) qs.push(as), Ps += as.length + 1, 32 == qs.length && (Ms.push(new is(qs, Ps)), qs = [], Ps = -1);
        return Ps > -1 && Ms.push(new is(qs, Ps)), Ms
      }
    }
    class Ds extends Os {
      constructor(ss, Ms) {
        super(), this.children = ss, this.length = Ms, this.lines = 0;
        for (let qs of ss) this.lines += qs.lines
      }
      lineInner(ss, Ms, qs, Ps) {
        for (let as = 0;; as++) {
          let Ys = this.children[as],
            bs = Ps + Ys.length,
            gs = qs + Ys.lines - 1;
          if ((Ms ? gs : bs) >= ss) return Ys.lineInner(ss, Ms, qs, Ps);
          Ps = bs + 1, qs = gs + 1
        }
      }
      decompose(ss, Ms, qs, Ps) {
        for (let as = 0, Ys = 0; Ys <= Ms && as < this.children.length; as++) {
          let bs = this.children[as],
            gs = Ys + bs.length;
          if (ss <= gs && Ms >= Ys) {
            let as = Ps & ((Ys <= ss ? 1 : 0) | (gs >= Ms ? 2 : 0));
            Ys >= ss && gs <= Ms && !as ? qs.push(bs) : bs.decompose(ss - Ys, Ms - Ys, qs, as)
          }
          Ys = gs + 1
        }
      }
      replace(ss, Ms, qs) {
        if ([ss, Ms] = Es(this, ss, Ms), qs.lines < this.lines)
          for (let Ps = 0, as = 0; Ps < this.children.length; Ps++) {
            let Ys = this.children[Ps],
              bs = as + Ys.length;
            if (ss >= as && Ms <= bs) {
              let gs = Ys.replace(ss - as, Ms - as, qs),
                vs = this.lines - Ys.lines + gs.lines;
              if (gs.lines < vs >> 4 && gs.lines > vs >> 6) {
                let as = this.children.slice();
                return as[Ps] = gs, new Ds(as, this.length - (Ms - ss) + qs.length)
              }
              return super.replace(as, bs, gs)
            }
            as = bs + 1
          }
        return super.replace(ss, Ms, qs)
      }
      sliceString(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [ss, Ms] = Es(this, ss, Ms);
        let Ps = "";
        for (let as = 0, Ys = 0; as < this.children.length && Ys <= Ms; as++) {
          let bs = this.children[as],
            gs = Ys + bs.length;
          Ys > ss && as && (Ps += qs), ss < gs && Ms > Ys && (Ps += bs.sliceString(ss - Ys, Ms - Ys, qs)), Ys = gs + 1
        }
        return Ps
      }
      flatten(ss) {
        for (let Ms of this.children) Ms.flatten(ss)
      }
      scanIdentical(ss, Ms) {
        if (!(ss instanceof Ds)) return 0;
        let qs = 0,
          [Ps, as, Ys, bs] = Ms > 0 ? [0, 0, this.children.length, ss.children.length] : [this.children.length - 1, ss.children.length - 1, -1, -1];
        for (;; Ps += Ms, as += Ms) {
          if (Ps == Ys || as == bs) return qs;
          let gs = this.children[Ps],
            vs = ss.children[as];
          if (gs != vs) return qs + gs.scanIdentical(vs, Ms);
          qs += gs.length + 1
        }
      }
      static from(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss.reduce(((ss, Ms) => ss + Ms.length + 1), -1),
          qs = 0;
        for (let ds of ss) qs += ds.lines;
        if (qs < 32) {
          let qs = [];
          for (let Ms of ss) Ms.flatten(qs);
          return new is(qs, Ms)
        }
        let Ps = Math.max(32, qs >> 5),
          as = Ps << 1,
          Ys = Ps >> 1,
          bs = [],
          gs = 0,
          vs = -1,
          Fs = [];

        function zs(ss) {
          let Ms;
          if (ss.lines > as && ss instanceof Ds)
            for (let qs of ss.children) zs(qs);
          else ss.lines > Ys && (gs > Ys || !gs) ? (Xs(), bs.push(ss)) : ss instanceof is && gs && (Ms = Fs[Fs.length - 1]) instanceof is && ss.lines + Ms.lines <= 32 ? (gs += ss.lines, vs += ss.length + 1, Fs[Fs.length - 1] = new is(Ms.text.concat(ss.text), Ms.length + 1 + ss.length)) : (gs + ss.lines > Ps && Xs(), gs += ss.lines, vs += ss.length + 1, Fs.push(ss))
        }

        function Xs() {
          0 != gs && (bs.push(1 == Fs.length ? Fs[0] : Ds.from(Fs, vs)), vs = -1, gs = Fs.length = 0)
        }
        for (let ds of ss) zs(ds);
        return Xs(), 1 == bs.length ? bs[0] : new Ds(bs, Ms)
      }
    }

    function ts(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let as = 0, Ys = 0, bs = !0; Ys < ss.length && as <= Ps; Ys++) {
        let gs = ss[Ys],
          vs = as + gs.length;
        vs >= qs && (vs > Ps && (gs = gs.slice(0, Ps - as)), as < qs && (gs = gs.slice(qs - as)), bs ? (Ms[Ms.length - 1] += gs, bs = !1) : Ms.push(gs)), as = vs + 1
      }
      return Ms
    }

    function Gs(ss, Ms, qs) {
      return ts(ss, [""], Ms, qs)
    }
    Os.empty = new is([""], 0);
    class Zs {
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = Ms, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [ss], this.offsets = [Ms > 0 ? 1 : (ss instanceof is ? ss.text.length : ss.children.length) << 1]
      }
      nextInner(ss, Ms) {
        for (this.done = this.lineBreak = !1;;) {
          let qs = this.nodes.length - 1,
            Ps = this.nodes[qs],
            as = this.offsets[qs],
            Ys = as >> 1,
            bs = Ps instanceof is ? Ps.text.length : Ps.children.length;
          if (Ys == (Ms > 0 ? bs : 0)) {
            if (0 == qs) return this.done = !0, this.value = "", this;
            Ms > 0 && this.offsets[qs - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & as) == (Ms > 0 ? 0 : 1)) {
            if (this.offsets[qs] += Ms, 0 == ss) return this.lineBreak = !0, this.value = "\n", this;
            ss--
          } else if (Ps instanceof is) {
            let as = Ps.text[Ys + (Ms < 0 ? -1 : 0)];
            if (this.offsets[qs] += Ms, as.length > Math.max(0, ss)) return this.value = 0 == ss ? as : Ms > 0 ? as.slice(ss) : as.slice(0, as.length - ss), this;
            ss -= as.length
          } else {
            let as = Ps.children[Ys + (Ms < 0 ? -1 : 0)];
            ss > as.length ? (ss -= as.length, this.offsets[qs] += Ms) : (Ms < 0 && this.offsets[qs]--, this.nodes.push(as), this.offsets.push(Ms > 0 ? 1 : (as instanceof is ? as.text.length : as.children.length) << 1))
          }
        }
      }
      next() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return ss < 0 && (this.nextInner(-ss, -this.dir), ss = this.value.length), this.nextInner(ss, this.dir)
      }
    }
    class Us {
      constructor(ss, Ms, qs) {
        this.value = "", this.done = !1, this.cursor = new Zs(ss, Ms > qs ? -1 : 1), this.pos = Ms > qs ? ss.length : 0, this.from = Math.min(Ms, qs), this.to = Math.max(Ms, qs)
      }
      nextInner(ss, Ms) {
        if (Ms < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        ss += Math.max(0, Ms < 0 ? this.pos - this.to : this.from - this.pos);
        let qs = Ms < 0 ? this.pos - this.from : this.to - this.pos;
        ss > qs && (ss = qs), qs -= ss;
        let {
          value: Ps
        } = this.cursor.next(ss);
        return this.pos += (Ps.length + ss) * Ms, this.value = Ps.length <= qs ? Ps : Ms < 0 ? Ps.slice(Ps.length - qs) : Ps.slice(0, qs), this.done = !this.value, this
      }
      next() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return ss < 0 ? ss = Math.max(ss, this.from - this.pos) : ss > 0 && (ss = Math.min(ss, this.to - this.pos)), this.nextInner(ss, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class Qs {
      constructor(ss) {
        this.inner = ss, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: Ms,
            lineBreak: qs,
            value: Ps
          } = this.inner.next(ss);
        return Ms && this.afterBreak ? (this.value = "", this.afterBreak = !1) : Ms ? (this.done = !0, this.value = "") : qs ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = Ps, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (Os.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, Zs.prototype[Symbol.iterator] = Us.prototype[Symbol.iterator] = Qs.prototype[Symbol.iterator] = function() {
      return this
    });
    class Ws {
      constructor(ss, Ms, qs, Ps) {
        this.from = ss, this.to = Ms, this.number = qs, this.text = Ps
      }
      get length() {
        return this.to - this.from
      }
    }

    function Es(ss, Ms, qs) {
      return [Ms = Math.max(0, Math.min(ss.length, Ms)), Math.max(Ms, Math.min(ss.length, qs))]
    }

    function cs(ss, Ms) {
      return vs(ss, Ms, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function Ss(ss, Ms) {
      let qs = ss.charCodeAt(Ms);
      if (!((Ps = qs) >= 55296 && Ps < 56320) || Ms + 1 == ss.length) return qs;
      var Ps;
      let as = ss.charCodeAt(Ms + 1);
      return function(ss) {
        return ss >= 56320 && ss < 57344
      }(as) ? as - 56320 + (qs - 55296 << 10) + 65536 : qs
    }

    function ps(ss) {
      return ss <= 65535 ? String.fromCharCode(ss) : (ss -= 65536, String.fromCharCode(55296 + (ss >> 10), 56320 + (1023 & ss)))
    }

    function Hs(ss) {
      return ss < 65536 ? 1 : 2
    }
    const Ks = /\r\n?|\n/;
    var ns = function(ss) {
      return ss[ss.Simple = 0] = "Simple", ss[ss.TrackDel = 1] = "TrackDel", ss[ss.TrackBefore = 2] = "TrackBefore", ss[ss.TrackAfter = 3] = "TrackAfter", ss
    }(ns || (ns = {}));
    class Is {
      constructor(ss) {
        this.sections = ss
      }
      get length() {
        let ss = 0;
        for (let Ms = 0; Ms < this.sections.length; Ms += 2) ss += this.sections[Ms];
        return ss
      }
      get newLength() {
        let ss = 0;
        for (let Ms = 0; Ms < this.sections.length; Ms += 2) {
          let qs = this.sections[Ms + 1];
          ss += qs < 0 ? this.sections[Ms] : qs
        }
        return ss
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(ss) {
        for (let Ms = 0, qs = 0, Ps = 0; Ms < this.sections.length;) {
          let as = this.sections[Ms++],
            Ys = this.sections[Ms++];
          Ys < 0 ? (ss(qs, Ps, as), Ps += as) : Ps += Ys, qs += as
        }
      }
      iterChangedRanges(ss) {
        Ts(this, ss, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let ss = [];
        for (let Ms = 0; Ms < this.sections.length;) {
          let qs = this.sections[Ms++],
            Ps = this.sections[Ms++];
          Ps < 0 ? ss.push(qs, Ps) : ss.push(Ps, qs)
        }
        return new Is(ss)
      }
      composeDesc(ss) {
        return this.empty ? ss : ss.empty ? this : As(this, ss)
      }
      mapDesc(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return ss.empty ? this : ls(this, ss, Ms)
      }
      mapPos(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ns.Simple,
          Ps = 0,
          as = 0;
        for (let Ys = 0; Ys < this.sections.length;) {
          let bs = this.sections[Ys++],
            gs = this.sections[Ys++],
            vs = Ps + bs;
          if (gs < 0) {
            if (vs > ss) return as + (ss - Ps);
            as += bs
          } else {
            if (qs != ns.Simple && vs >= ss && (qs == ns.TrackDel && Ps < ss && vs > ss || qs == ns.TrackBefore && Ps < ss || qs == ns.TrackAfter && vs > ss)) return null;
            if (vs > ss || vs == ss && Ms < 0 && !bs) return ss == Ps || Ms < 0 ? as : as + gs;
            as += gs
          }
          Ps = vs
        }
        if (ss > Ps) throw new RangeError(`Position ${ss} is out of range for changeset of length ${Ps}`);
        return as
      }
      touchesRange(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
        for (let qs = 0, Ps = 0; qs < this.sections.length && Ps <= Ms;) {
          let as = Ps + this.sections[qs++];
          if (this.sections[qs++] >= 0 && Ps <= Ms && as >= ss) return !(Ps < ss && as > Ms) || "cover";
          Ps = as
        }
        return !1
      }
      toString() {
        let ss = "";
        for (let Ms = 0; Ms < this.sections.length;) {
          let qs = this.sections[Ms++],
            Ps = this.sections[Ms++];
          ss += (ss ? " " : "") + qs + (Ps >= 0 ? ":" + Ps : "")
        }
        return ss
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(ss) {
        if (!Array.isArray(ss) || ss.length % 2 || ss.some((ss => "number" != typeof ss))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new Is(ss)
      }
      static create(ss) {
        return new Is(ss)
      }
    }
    class ks extends Is {
      constructor(ss, Ms) {
        super(ss), this.inserted = Ms
      }
      apply(ss) {
        if (this.length != ss.length) throw new RangeError("Applying change set to a document with the wrong length");
        return Ts(this, ((Ms, qs, Ps, as, Ys) => ss = ss.replace(Ps, Ps + (qs - Ms), Ys)), !1), ss
      }
      mapDesc(ss) {
        return ls(this, ss, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(ss) {
        let Ms = this.sections.slice(),
          qs = [];
        for (let Ps = 0, as = 0; Ps < Ms.length; Ps += 2) {
          let Ys = Ms[Ps],
            bs = Ms[Ps + 1];
          if (bs >= 0) {
            Ms[Ps] = bs, Ms[Ps + 1] = Ys;
            let gs = Ps >> 1;
            for (; qs.length < gs;) qs.push(Os.empty);
            qs.push(Ys ? ss.slice(as, as + Ys) : Os.empty)
          }
          as += Ys
        }
        return new ks(Ms, qs)
      }
      compose(ss) {
        return this.empty ? ss : ss.empty ? this : As(this, ss, !0)
      }
      map(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return ss.empty ? this : ls(this, ss, Ms, !0)
      }
      iterChanges(ss) {
        Ts(this, ss, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return Is.create(this.sections)
      }
      filter(ss) {
        let Ms = [],
          qs = [],
          Ps = [],
          as = new fs(this);
        ss: for (let Ys = 0, bs = 0;;) {
          let gs = Ys == ss.length ? 1e9 : ss[Ys++];
          for (; bs < gs || bs == gs && 0 == as.len;) {
            if (as.done) break ss;
            let ss = Math.min(as.len, gs - bs);
            xs(Ps, ss, -1);
            let Ys = -1 == as.ins ? -1 : 0 == as.off ? as.ins : 0;
            xs(Ms, ss, Ys), Ys > 0 && Ls(qs, Ms, as.text), as.forward(ss), bs += ss
          }
          let vs = ss[Ys++];
          for (; bs < vs;) {
            if (as.done) break ss;
            let ss = Math.min(as.len, vs - bs);
            xs(Ms, ss, -1), xs(Ps, ss, -1 == as.ins ? -1 : 0 == as.off ? as.ins : 0), as.forward(ss), bs += ss
          }
        }
        return {
          changes: new ks(Ms, qs),
          filtered: Is.create(Ps)
        }
      }
      toJSON() {
        let ss = [];
        for (let Ms = 0; Ms < this.sections.length; Ms += 2) {
          let qs = this.sections[Ms],
            Ps = this.sections[Ms + 1];
          Ps < 0 ? ss.push(qs) : 0 == Ps ? ss.push([qs]) : ss.push([qs].concat(this.inserted[Ms >> 1].toJSON()))
        }
        return ss
      }
      static of (ss, Ms, qs) {
        let Ps = [],
          as = [],
          Ys = 0,
          bs = null;

        function gs() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !Ps.length) return;
          Ys < Ms && xs(Ps, Ms - Ys, -1);
          let ss = new ks(Ps, as);
          bs = bs ? bs.compose(ss.map(bs)) : ss, Ps = [], as = [], Ys = 0
        }
        return function ss(vs) {
          if (Array.isArray(vs))
            for (let Ms of vs) ss(Ms);
          else if (vs instanceof ks) {
            if (vs.length != Ms) throw new RangeError(`Mismatched change set length (got ${vs.length}, expected ${Ms})`);
            gs(), bs = bs ? bs.compose(vs.map(bs)) : vs
          } else {
            let {
              from: ss,
              to: bs = ss,
              insert: Fs
            } = vs;
            if (ss > bs || ss < 0 || bs > Ms) throw new RangeError(`Invalid change range ${ss} to ${bs} (in doc of length ${Ms})`);
            let zs = Fs ? "string" == typeof Fs ? Os.of(Fs.split(qs || Ks)) : Fs : Os.empty,
              Xs = zs.length;
            if (ss == bs && 0 == Xs) return;
            ss < Ys && gs(), ss > Ys && xs(Ps, ss - Ys, -1), xs(Ps, bs - ss, Xs), Ls(as, Ps, zs), Ys = bs
          }
        }(ss), gs(!bs), bs
      }
      static empty(ss) {
        return new ks(ss ? [ss, -1] : [], [])
      }
      static fromJSON(ss) {
        if (!Array.isArray(ss)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let Ms = [],
          qs = [];
        for (let Ps = 0; Ps < ss.length; Ps++) {
          let as = ss[Ps];
          if ("number" == typeof as) Ms.push(as, -1);
          else {
            if (!Array.isArray(as) || "number" != typeof as[0] || as.some(((ss, Ms) => Ms && "string" != typeof ss))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == as.length) Ms.push(as[0], 0);
            else {
              for (; qs.length < Ps;) qs.push(Os.empty);
              qs[Ps] = Os.of(as.slice(1)), Ms.push(as[0], qs[Ps].length)
            }
          }
        }
        return new ks(Ms, qs)
      }
      static createSet(ss, Ms) {
        return new ks(ss, Ms)
      }
    }

    function xs(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == Ms && qs <= 0) return;
      let as = ss.length - 2;
      as >= 0 && qs <= 0 && qs == ss[as + 1] ? ss[as] += Ms : as >= 0 && 0 == Ms && 0 == ss[as] ? ss[as + 1] += qs : Ps ? (ss[as] += Ms, ss[as + 1] += qs) : ss.push(Ms, qs)
    }

    function Ls(ss, Ms, qs) {
      if (0 == qs.length) return;
      let Ps = Ms.length - 2 >> 1;
      if (Ps < ss.length) ss[ss.length - 1] = ss[ss.length - 1].append(qs);
      else {
        for (; ss.length < Ps;) ss.push(Os.empty);
        ss.push(qs)
      }
    }

    function Ts(ss, Ms, qs) {
      let Ps = ss.inserted;
      for (let as = 0, Ys = 0, bs = 0; bs < ss.sections.length;) {
        let gs = ss.sections[bs++],
          vs = ss.sections[bs++];
        if (vs < 0) as += gs, Ys += gs;
        else {
          let Fs = as,
            zs = Ys,
            Xs = Os.empty;
          for (; Fs += gs, zs += vs, vs && Ps && (Xs = Xs.append(Ps[bs - 2 >> 1])), !(qs || bs == ss.sections.length || ss.sections[bs + 1] < 0);) gs = ss.sections[bs++], vs = ss.sections[bs++];
          Ms(as, Fs, Ys, zs, Xs), as = Fs, Ys = zs
        }
      }
    }

    function ls(ss, Ms, qs) {
      let Ps = [],
        as = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        Ys = new fs(ss),
        bs = new fs(Ms),
        gs = 0;
      for (let vs = -1;;) {
        if (++gs > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (Ys.done && bs.len || bs.done && Ys.len) throw new Error("Mismatched change set lengths");
        if (-1 == Ys.ins && -1 == bs.ins) {
          let ss = Math.min(Ys.len, bs.len);
          xs(Ps, ss, -1), Ys.forward(ss), bs.forward(ss)
        } else if (bs.ins >= 0 && (Ys.ins < 0 || vs == Ys.i || 0 == Ys.off && (bs.len < Ys.len || bs.len == Ys.len && !qs))) {
          let ss = bs.len;
          for (xs(Ps, bs.ins, -1); ss;) {
            if (++gs > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let Ms = Math.min(Ys.len, ss);
            Ys.ins >= 0 && vs < Ys.i && Ys.len <= Ms && (xs(Ps, 0, Ys.ins), as && Ls(as, Ps, Ys.text), vs = Ys.i), Ys.forward(Ms), ss -= Ms
          }
          bs.next()
        } else {
          if (!(Ys.ins >= 0)) {
            if (Ys.done && bs.done) return as ? ks.createSet(Ps, as) : Is.create(Ps);
            throw new Error("Mismatched change set lengths")
          } {
            let ss = 0,
              Ms = Ys.len;
            for (; Ms;) {
              if (++gs > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == bs.ins) {
                let qs = Math.min(Ms, bs.len);
                ss += qs, Ms -= qs, bs.forward(qs)
              } else {
                if (!(0 == bs.ins && bs.len < Ms)) break;
                Ms -= bs.len, bs.next()
              }
            }
            xs(Ps, ss, vs < Ys.i ? Ys.ins : 0), as && vs < Ys.i && Ls(as, Ps, Ys.text), vs = Ys.i, Ys.forward(Ys.len - Ms)
          }
        }
      }
    }

    function As(ss, Ms) {
      let qs = [],
        Ps = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        as = new fs(ss),
        Ys = new fs(Ms),
        bs = 0;
      for (let gs = !1;;) {
        if (++bs > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (as.done && Ys.done) return Ps ? ks.createSet(qs, Ps) : Is.create(qs);
        if (0 == as.ins) xs(qs, as.len, 0, gs), as.next();
        else if (0 != Ys.len || Ys.done) {
          if (as.done || Ys.done) throw new Error("Mismatched change set lengths");
          {
            let ss = Math.min(as.len2, Ys.len),
              Ms = qs.length;
            if (-1 == as.ins) {
              let Ms = -1 == Ys.ins ? -1 : Ys.off ? 0 : Ys.ins;
              xs(qs, ss, Ms, gs), Ps && Ms && Ls(Ps, qs, Ys.text)
            } else - 1 == Ys.ins ? (xs(qs, as.off ? 0 : as.len, ss, gs), Ps && Ls(Ps, qs, as.textBit(ss))) : (xs(qs, as.off ? 0 : as.len, Ys.off ? 0 : Ys.ins, gs), Ps && !Ys.off && Ls(Ps, qs, Ys.text));
            gs = (as.ins > ss || Ys.ins >= 0 && Ys.len > ss) && (gs || qs.length > Ms), as.forward2(ss), Ys.forward(ss)
          }
        } else xs(qs, 0, Ys.ins, gs), Ps && Ls(Ps, qs, Ys.text), Ys.next()
      }
    }
    class fs {
      constructor(ss) {
        this.set = ss, this.i = 0, this.next()
      }
      next() {
        let {
          sections: ss
        } = this.set;
        this.i < ss.length ? (this.len = ss[this.i++], this.ins = ss[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
      }
      get done() {
        return -2 == this.ins
      }
      get len2() {
        return this.ins < 0 ? this.len : this.ins
      }
      get text() {
        let {
          inserted: ss
        } = this.set, Ms = this.i - 2 >> 1;
        return Ms >= ss.length ? Os.empty : ss[Ms]
      }
      textBit(ss) {
        let {
          inserted: Ms
        } = this.set, qs = this.i - 2 >> 1;
        return qs >= Ms.length && !ss ? Os.empty : Ms[qs].slice(this.off, null == ss ? void 0 : this.off + ss)
      }
      forward(ss) {
        ss == this.len ? this.next() : (this.len -= ss, this.off += ss)
      }
      forward2(ss) {
        -1 == this.ins ? this.forward(ss) : ss == this.ins ? this.next() : (this.ins -= ss, this.off += ss)
      }
    }
    class Rs {
      constructor(ss, Ms, qs) {
        this.from = ss, this.to = Ms, this.flags = qs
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
        let ss = 7 & this.flags;
        return 7 == ss ? null : ss
      }
      get goalColumn() {
        let ss = this.flags >> 6;
        return 16777215 == ss ? void 0 : ss
      }
      map(ss) {
        let Ms, qs, Ps = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? Ms = qs = ss.mapPos(this.from, Ps) : (Ms = ss.mapPos(this.from, 1), qs = ss.mapPos(this.to, -1)), Ms == this.from && qs == this.to ? this : new Rs(Ms, qs, this.flags)
      }
      extend(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss,
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (ss <= this.anchor && Ms >= this.anchor) return ys.range(ss, Ms, void 0, void 0, qs);
        let Ps = Math.abs(ss - this.anchor) > Math.abs(Ms - this.anchor) ? ss : Ms;
        return ys.range(this.anchor, Ps, void 0, void 0, qs)
      }
      eq(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == ss.anchor && this.head == ss.head && this.goalColumn == ss.goalColumn && (!Ms || !this.empty || this.assoc == ss.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(ss) {
        if (!ss || "number" != typeof ss.anchor || "number" != typeof ss.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return ys.range(ss.anchor, ss.head)
      }
      static create(ss, Ms, qs) {
        return new Rs(ss, Ms, qs)
      }
    }
    class ys {
      constructor(ss, Ms) {
        this.GJ = ss, this.mainIndex = Ms
      }
      map(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return ss.empty ? this : ys.create(this.GJ.map((qs => qs.map(ss, Ms))), this.mainIndex)
      }
      eq(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.GJ.length != ss.GJ.length || this.mainIndex != ss.mainIndex) return !1;
        for (let qs = 0; qs < this.GJ.length; qs++)
          if (!this.GJ[qs].eq(ss.GJ[qs], Ms)) return !1;
        return !0
      }
      get main() {
        return this.GJ[this.mainIndex]
      }
      asSingle() {
        return 1 == this.GJ.length ? this : new ys([this.main], 0)
      }
      addRange(ss) {
        let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return ys.create([ss].concat(this.GJ), Ms ? 0 : this.mainIndex + 1)
      }
      replaceRange(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          qs = this.GJ.slice();
        return qs[Ms] = ss, ys.create(qs, this.mainIndex)
      }
      toJSON() {
        return {
          GJ: this.GJ.map((ss => ss.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(ss) {
        if (!ss || !Array.isArray(ss.GJ) || "number" != typeof ss.main || ss.main >= ss.GJ.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new ys(ss.GJ.map((ss => Rs.fromJSON(ss))), ss.main)
      }
      static single(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
        return new ys([ys.range(ss, Ms)], 0)
      }
      static create(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == ss.length) throw new RangeError("A selection needs at least one range");
        for (let qs = 0, Ps = 0; Ps < ss.length; Ps++) {
          let as = ss[Ps];
          if (as.empty ? as.from <= qs : as.from < qs) return ys.normalized(ss.slice(), Ms);
          qs = as.to
        }
        return new ys(ss, Ms)
      }
      static cursor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          qs = arguments.length > 2 ? arguments[2] : void 0,
          Ps = arguments.length > 3 ? arguments[3] : void 0;
        return Rs.create(ss, ss, (0 == Ms ? 0 : Ms < 0 ? 8 : 16) | (null == qs ? 7 : Math.min(6, qs)) | (null !== Ps && void 0 !== Ps ? Ps : 16777215) << 6)
      }
      static range(ss, Ms, qs, Ps, as) {
        let Ys = (null !== qs && void 0 !== qs ? qs : 16777215) << 6 | (null == Ps ? 7 : Math.min(6, Ps));
        return as || ss == Ms || (as = Ms < ss ? 1 : -1), Ms < ss ? Rs.create(Ms, ss, 48 | Ys) : Rs.create(ss, Ms, (as ? as < 0 ? 8 : 16 : 0) | Ys)
      }
      static normalized(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          qs = ss[Ms];
        ss.sort(((ss, Ms) => ss.from - Ms.from)), Ms = ss.indexOf(qs);
        for (let Ps = 1; Ps < ss.length; Ps++) {
          let qs = ss[Ps],
            as = ss[Ps - 1];
          if (qs.empty ? qs.from <= as.to : qs.from < as.to) {
            let Ys = as.from,
              bs = Math.max(qs.to, as.to);
            Ps <= Ms && Ms--, ss.splice(--Ps, 2, qs.anchor > qs.head ? ys.range(bs, Ys) : ys.range(Ys, bs))
          }
        }
        return new ys(ss, Ms)
      }
    }

    function Cs(ss, Ms) {
      for (let qs of ss.GJ)
        if (qs.to > Ms) throw new RangeError("Selection points outside of document")
    }
    let es = 0;
    class hs {
      constructor(ss, Ms, qs, Ps, as) {
        this.combine = ss, this.compareInput = Ms, this.compare = qs, this.isStatic = Ps, this.id = es++, this.default = ss([]), this.extensions = "function" == typeof as ? as(this) : as
      }
      get reader() {
        return this
      }
      static define() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new hs(ss.combine || (ss => ss), ss.compareInput || ((ss, Ms) => ss === Ms), ss.compare || (ss.combine ? (ss, Ms) => ss === Ms : Ns), !!ss.static, ss.enables)
      }
      of(ss) {
        return new us([], this, 0, ss)
      }
      compute(ss, Ms) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new us(ss, this, 1, Ms)
      }
      computeN(ss, Ms) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new us(ss, this, 2, Ms)
      }
      from(ss, Ms) {
        return Ms || (Ms = ss => ss), this.compute([ss], (qs => Ms(qs.field(ss))))
      }
    }

    function Ns(ss, Ms) {
      return ss == Ms || ss.length == Ms.length && ss.every(((ss, qs) => ss === Ms[qs]))
    }
    class us {
      constructor(ss, Ms, qs, Ps) {
        this.dependencies = ss, this.facet = Ms, this.type = qs, this.value = Ps, this.id = es++
      }
      dynamicSlot(ss) {
        var Ms;
        let qs = this.value,
          Ps = this.facet.compareInput,
          as = this.id,
          Ys = ss[as] >> 1,
          bs = 2 == this.type,
          gs = !1,
          vs = !1,
          Fs = [];
        for (let zs of this.dependencies) "doc" == zs ? gs = !0 : "selection" == zs ? vs = !0 : 0 == (1 & (null !== (Ms = ss[zs.id]) && void 0 !== Ms ? Ms : 1)) && Fs.push(ss[zs.id]);
        return {
          create: ss => (ss.values[Ys] = qs(ss), 1),
          update(ss, Ms) {
            if (gs && Ms.docChanged || vs && (Ms.docChanged || Ms.selection) || ws(ss, Fs)) {
              let Ms = qs(ss);
              if (bs ? !Vs(Ms, ss.values[Ys], Ps) : !Ps(Ms, ss.values[Ys])) return ss.values[Ys] = Ms, 1
            }
            return 0
          },
          reconfigure: (ss, Ms) => {
            let gs, vs = Ms.config.address[as];
            if (null != vs) {
              let as = dM(Ms, vs);
              if (this.dependencies.every((qs => qs instanceof hs ? Ms.facet(qs) === ss.facet(qs) : !(qs instanceof sM) || Ms.field(qs, !1) == ss.field(qs, !1))) || (bs ? Vs(gs = qs(ss), as, Ps) : Ps(gs = qs(ss), as))) return ss.values[Ys] = as, 0
            } else gs = qs(ss);
            return ss.values[Ys] = gs, 1
          }
        }
      }
    }

    function Vs(ss, Ms, qs) {
      if (ss.length != Ms.length) return !1;
      for (let Ps = 0; Ps < ss.length; Ps++)
        if (!qs(ss[Ps], Ms[Ps])) return !1;
      return !0
    }

    function ws(ss, Ms) {
      let qs = !1;
      for (let Ps of Ms) 1 & XM(ss, Ps) && (qs = !0);
      return qs
    }

    function rs(ss, Ms, qs) {
      let Ps = qs.map((Ms => ss[Ms.id])),
        as = qs.map((ss => ss.type)),
        Ys = Ps.filter((ss => !(1 & ss))),
        bs = ss[Ms.id] >> 1;

      function gs(ss) {
        let qs = [];
        for (let Ms = 0; Ms < Ps.length; Ms++) {
          let Ys = dM(ss, Ps[Ms]);
          if (2 == as[Ms])
            for (let ss of Ys) qs.push(ss);
          else qs.push(Ys)
        }
        return Ms.combine(qs)
      }
      return {
        create(ss) {
          for (let Ms of Ps) XM(ss, Ms);
          return ss.values[bs] = gs(ss), 1
        },
        update(ss, qs) {
          if (!ws(ss, Ys)) return 0;
          let Ps = gs(ss);
          return Ms.compare(Ps, ss.values[bs]) ? 0 : (ss.values[bs] = Ps, 1)
        },
        reconfigure(ss, as) {
          let Ys = ws(ss, Ps),
            vs = as.config.facets[Ms.id],
            Fs = as.facet(Ms);
          if (vs && !Ys && Ns(qs, vs)) return ss.values[bs] = Fs, 0;
          let zs = gs(ss);
          return Ms.compare(zs, Fs) ? (ss.values[bs] = Fs, 0) : (ss.values[bs] = zs, 1)
        }
      }
    }
    const ms = hs.define({
      static: !0
    });
    class sM {
      constructor(ss, Ms, qs, Ps, as) {
        this.id = ss, this.createF = Ms, this.updateF = qs, this.compareF = Ps, this.spec = as, this.provides = void 0
      }
      static define(ss) {
        let Ms = new sM(es++, ss.create, ss.update, ss.compare || ((ss, Ms) => ss === Ms), ss);
        return ss.provide && (Ms.provides = ss.provide(Ms)), Ms
      }
      create(ss) {
        let Ms = ss.facet(ms).find((ss => ss.field == this));
        return ((null === Ms || void 0 === Ms ? void 0 : Ms.create) || this.createF)(ss)
      }
      slot(ss) {
        let Ms = ss[this.id] >> 1;
        return {
          create: ss => (ss.values[Ms] = this.create(ss), 1),
          update: (ss, qs) => {
            let Ps = ss.values[Ms],
              as = this.updateF(Ps, qs);
            return this.compareF(Ps, as) ? 0 : (ss.values[Ms] = as, 1)
          },
          reconfigure: (ss, qs) => {
            let Ps, as = ss.facet(ms),
              Ys = qs.facet(ms);
            return (Ps = as.find((ss => ss.field == this))) && Ps != Ys.find((ss => ss.field == this)) ? (ss.values[Ms] = Ps.create(ss), 1) : null != qs.config.address[this.id] ? (ss.values[Ms] = qs.field(this), 0) : (ss.values[Ms] = this.create(ss), 1)
          }
        }
      }
      init(ss) {
        return [this, ms.of({
          field: this,
          create: ss
        })]
      }
      get extension() {
        return this
      }
    }
    const MM = 4,
      qM = 3,
      PM = 2,
      aM = 1;

    function YM(ss) {
      return Ms => new gM(Ms, ss)
    }
    const bM = {
      highest: YM(0),
      high: YM(aM),
      default: YM(PM),
      low: YM(qM),
      lowest: YM(MM)
    };
    class gM {
      constructor(ss, Ms) {
        this.inner = ss, this.prec = Ms
      }
    }
    class vM {
      of(ss) {
        return new FM(this, ss)
      }
      reconfigure(ss) {
        return vM.reconfigure.of({
          compartment: this,
          extension: ss
        })
      }
      get(ss) {
        return ss.config.compartments.get(this)
      }
    }
    class FM {
      constructor(ss, Ms) {
        this.compartment = ss, this.inner = Ms
      }
    }
    class zM {
      constructor(ss, Ms, qs, Ps, as, Ys) {
        for (this.base = ss, this.compartments = Ms, this.dynamicSlots = qs, this.address = Ps, this.staticValues = as, this.facets = Ys, this.statusTemplate = []; this.statusTemplate.length < qs.length;) this.statusTemplate.push(0)
      }
      staticFacet(ss) {
        let Ms = this.address[ss.id];
        return null == Ms ? ss.default : this.staticValues[Ms >> 1]
      }
      static resolve(ss, Ms, qs) {
        let Ps = [],
          as = Object.create(null),
          Ys = new Map;
        for (let Xs of function(ss, Ms, qs) {
            let Ps = [
                [],
                [],
                [],
                [],
                []
              ],
              as = new Map;

            function Ys(ss, bs) {
              let gs = as.get(ss);
              if (null != gs) {
                if (gs <= bs) return;
                let Ms = Ps[gs].indexOf(ss);
                Ms > -1 && Ps[gs].splice(Ms, 1), ss instanceof FM && qs.delete(ss.compartment)
              }
              if (as.set(ss, bs), Array.isArray(ss))
                for (let Ms of ss) Ys(Ms, bs);
              else if (ss instanceof FM) {
                if (qs.has(ss.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let Ps = Ms.get(ss.compartment) || ss.inner;
                qs.set(ss.compartment, Ps), Ys(Ps, bs)
              } else if (ss instanceof gM) Ys(ss.inner, ss.prec);
              else if (ss instanceof sM) Ps[bs].push(ss), ss.provides && Ys(ss.provides, bs);
              else if (ss instanceof us) Ps[bs].push(ss), ss.facet.extensions && Ys(ss.facet.extensions, PM);
              else {
                let Ms = ss.extension;
                if (!Ms) throw new Error(`Unrecognized extension value in extension set (${ss}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                Ys(Ms, bs)
              }
            }
            return Ys(ss, PM), Ps.reduce(((ss, Ms) => ss.concat(Ms)))
          }(ss, Ms, Ys)) Xs instanceof sM ? Ps.push(Xs) : (as[Xs.facet.id] || (as[Xs.facet.id] = [])).push(Xs);
        let bs = Object.create(null),
          gs = [],
          vs = [];
        for (let Xs of Ps) bs[Xs.id] = vs.length << 1, vs.push((ss => Xs.slot(ss)));
        let Fs = null === qs || void 0 === qs ? void 0 : qs.config.facets;
        for (let Xs in as) {
          let ss = as[Xs],
            Ms = ss[0].facet,
            Ps = Fs && Fs[Xs] || [];
          if (ss.every((ss => 0 == ss.type)))
            if (bs[Ms.id] = gs.length << 1 | 1, Ns(Ps, ss)) gs.push(qs.facet(Ms));
            else {
              let Ps = Ms.combine(ss.map((ss => ss.value)));
              gs.push(qs && Ms.compare(Ps, qs.facet(Ms)) ? qs.facet(Ms) : Ps)
            }
          else {
            for (let Ms of ss) 0 == Ms.type ? (bs[Ms.id] = gs.length << 1 | 1, gs.push(Ms.value)) : (bs[Ms.id] = vs.length << 1, vs.push((ss => Ms.dynamicSlot(ss))));
            bs[Ms.id] = vs.length << 1, vs.push((qs => rs(qs, Ms, ss)))
          }
        }
        let zs = vs.map((ss => ss(bs)));
        return new zM(ss, Ys, zs, bs, gs, as)
      }
    }

    function XM(ss, Ms) {
      if (1 & Ms) return 2;
      let qs = Ms >> 1,
        Ps = ss.status[qs];
      if (4 == Ps) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & Ps) return Ps;
      ss.status[qs] = 4;
      let as = ss.computeSlot(ss, ss.config.dynamicSlots[qs]);
      return ss.status[qs] = 2 | as
    }

    function dM(ss, Ms) {
      return 1 & Ms ? ss.config.staticValues[Ms >> 1] : ss.values[Ms >> 1]
    }
    const oM = hs.define(),
      BM = hs.define({
        combine: ss => ss.some((ss => ss)),
        static: !0
      }),
      OM = hs.define({
        combine: ss => ss.length ? ss[0] : void 0,
        static: !0
      }),
      JM = hs.define(),
      iM = hs.define(),
      DM = hs.define(),
      tM = hs.define({
        combine: ss => !!ss.length && ss[0]
      });
    class GM {
      constructor(ss, Ms) {
        this.type = ss, this.value = Ms
      }
      static define() {
        return new ZM
      }
    }
    class ZM {
      of(ss) {
        return new GM(this, ss)
      }
    }
    class UM {
      constructor(ss) {
        this.map = ss
      }
      of(ss) {
        return new QM(this, ss)
      }
    }
    class QM {
      constructor(ss, Ms) {
        this.type = ss, this.value = Ms
      }
      map(ss) {
        let Ms = this.type.map(this.value, ss);
        return void 0 === Ms ? void 0 : Ms == this.value ? this : new QM(this.type, Ms)
      }
      is(ss) {
        return this.type == ss
      }
      static define() {
        return new UM((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (ss => ss))
      }
      static mapEffects(ss, Ms) {
        if (!ss.length) return ss;
        let qs = [];
        for (let Ps of ss) {
          let ss = Ps.map(Ms);
          ss && qs.push(ss)
        }
        return qs
      }
    }
    QM.reconfigure = QM.define(), QM.appendConfig = QM.define();
    class WM {
      constructor(ss, Ms, qs, Ps, as, Ys) {
        this.startState = ss, this.changes = Ms, this.selection = qs, this.effects = Ps, this.annotations = as, this.scrollIntoView = Ys, this._doc = null, this._state = null, qs && Cs(qs, Ms.newLength), as.some((ss => ss.type == WM.time)) || (this.annotations = as.concat(WM.time.of(Date.now())))
      }
      static create(ss, Ms, qs, Ps, as, Ys) {
        return new WM(ss, Ms, qs, Ps, as, Ys)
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
      annotation(ss) {
        for (let Ms of this.annotations)
          if (Ms.type == ss) return Ms.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(ss) {
        let Ms = this.annotation(WM.userEvent);
        return !(!Ms || !(Ms == ss || Ms.length > ss.length && Ms.slice(0, ss.length) == ss && "." == Ms[ss.length]))
      }
    }

    function EM(ss, Ms) {
      let qs = [];
      for (let Ps = 0, as = 0;;) {
        let Ys, bs;
        if (Ps < ss.length && (as == Ms.length || Ms[as] >= ss[Ps])) Ys = ss[Ps++], bs = ss[Ps++];
        else {
          if (!(as < Ms.length)) return qs;
          Ys = Ms[as++], bs = Ms[as++]
        }!qs.length || qs[qs.length - 1] < Ys ? qs.push(Ys, bs) : qs[qs.length - 1] < bs && (qs[qs.length - 1] = bs)
      }
    }

    function cM(ss, Ms, qs) {
      var Ps;
      let as, Ys, bs;
      return qs ? (as = Ms.changes, Ys = ks.empty(Ms.changes.length), bs = ss.changes.compose(Ms.changes)) : (as = Ms.changes.map(ss.changes), Ys = ss.changes.mapDesc(Ms.changes, !0), bs = ss.changes.compose(as)), {
        changes: bs,
        selection: Ms.selection ? Ms.selection.map(Ys) : null === (Ps = ss.selection) || void 0 === Ps ? void 0 : Ps.map(as),
        effects: QM.mapEffects(ss.effects, as).concat(QM.mapEffects(Ms.effects, Ys)),
        annotations: ss.annotations.length ? ss.annotations.concat(Ms.annotations) : Ms.annotations,
        scrollIntoView: ss.scrollIntoView || Ms.scrollIntoView
      }
    }

    function SM(ss, Ms, qs) {
      let Ps = Ms.selection,
        as = KM(Ms.annotations);
      return Ms.userEvent && (as = as.concat(WM.userEvent.of(Ms.userEvent))), {
        changes: Ms.changes instanceof ks ? Ms.changes : ks.of(Ms.changes || [], qs, ss.facet(OM)),
        selection: Ps && (Ps instanceof ys ? Ps : ys.single(Ps.anchor, Ps.head)),
        effects: KM(Ms.effects),
        annotations: as,
        scrollIntoView: !!Ms.scrollIntoView
      }
    }

    function pM(ss, Ms, qs) {
      let Ps = SM(ss, Ms.length ? Ms[0] : {}, ss.doc.length);
      Ms.length && !1 === Ms[0].filter && (qs = !1);
      for (let Ys = 1; Ys < Ms.length; Ys++) {
        !1 === Ms[Ys].filter && (qs = !1);
        let as = !!Ms[Ys].sequential;
        Ps = cM(Ps, SM(ss, Ms[Ys], as ? Ps.changes.newLength : ss.doc.length), as)
      }
      let as = WM.create(ss, Ps.changes, Ps.selection, Ps.effects, Ps.annotations, Ps.scrollIntoView);
      return function(ss) {
        let Ms = ss.startState,
          qs = Ms.facet(DM),
          Ps = ss;
        for (let as = qs.length - 1; as >= 0; as--) {
          let Ys = qs[as](ss);
          Ys && Object.keys(Ys).length && (Ps = cM(Ps, SM(Ms, Ys, ss.changes.newLength), !0))
        }
        return Ps == ss ? ss : WM.create(Ms, ss.changes, ss.selection, Ps.effects, Ps.annotations, Ps.scrollIntoView)
      }(qs ? function(ss) {
        let Ms = ss.startState,
          qs = !0;
        for (let as of Ms.facet(JM)) {
          let Ms = as(ss);
          if (!1 === Ms) {
            qs = !1;
            break
          }
          Array.isArray(Ms) && (qs = !0 === qs ? Ms : EM(qs, Ms))
        }
        if (!0 !== qs) {
          let Ps, as;
          if (!1 === qs) as = ss.changes.invertedDesc, Ps = ks.empty(Ms.doc.length);
          else {
            let Ms = ss.changes.filter(qs);
            Ps = Ms.changes, as = Ms.filtered.mapDesc(Ms.changes).invertedDesc
          }
          ss = WM.create(Ms, Ps, ss.selection && ss.selection.map(as), QM.mapEffects(ss.effects, as), ss.annotations, ss.scrollIntoView)
        }
        let Ps = Ms.facet(iM);
        for (let as = Ps.length - 1; as >= 0; as--) {
          let qs = Ps[as](ss);
          ss = qs instanceof WM ? qs : Array.isArray(qs) && 1 == qs.length && qs[0] instanceof WM ? qs[0] : pM(Ms, KM(qs), !1)
        }
        return ss
      }(as) : as)
    }
    WM.time = GM.define(), WM.userEvent = GM.define(), WM.addToHistory = GM.define(), WM.remote = GM.define();
    const HM = [];

    function KM(ss) {
      return null == ss ? HM : Array.isArray(ss) ? ss : [ss]
    }
    var nM = function(ss) {
      return ss[ss.Word = 0] = "Word", ss[ss.Space = 1] = "Space", ss[ss.Other = 2] = "Other", ss
    }(nM || (nM = {}));
    const IM = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let kM;
    try {
      kM = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (aq) {}

    function xM(ss) {
      return Ms => {
        if (!/\S/.test(Ms)) return nM.Space;
        if (function(ss) {
            if (kM) return kM.test(ss);
            for (let Ms = 0; Ms < ss.length; Ms++) {
              let qs = ss[Ms];
              if (/\w/.test(qs) || qs > "\x80" && (qs.toUpperCase() != qs.toLowerCase() || IM.test(qs))) return !0
            }
            return !1
          }(Ms)) return nM.Word;
        for (let qs = 0; qs < ss.length; qs++)
          if (Ms.indexOf(ss[qs]) > -1) return nM.Word;
        return nM.Other
      }
    }
    class LM {
      constructor(ss, Ms, qs, Ps, as, Ys) {
        this.config = ss, this.doc = Ms, this.selection = qs, this.values = Ps, this.status = ss.statusTemplate.slice(), this.computeSlot = as, Ys && (Ys._state = this);
        for (let bs = 0; bs < this.config.dynamicSlots.length; bs++) XM(this, bs << 1);
        this.computeSlot = null
      }
      field(ss) {
        let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          qs = this.config.address[ss.id];
        if (null != qs) return XM(this, qs), dM(this, qs);
        if (Ms) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
        return pM(this, Ms, !0)
      }
      applyTransaction(ss) {
        let Ms, qs = this.config,
          {
            base: Ps,
            compartments: as
          } = qs;
        for (let bs of ss.effects) bs.is(vM.reconfigure) ? (qs && (as = new Map, qs.compartments.forEach(((ss, Ms) => as.set(Ms, ss))), qs = null), as.set(bs.value.compartment, bs.value.extension)) : bs.is(QM.reconfigure) ? (qs = null, Ps = bs.value) : bs.is(QM.appendConfig) && (qs = null, Ps = KM(Ps).concat(bs.value));
        if (qs) Ms = ss.startState.values.slice();
        else {
          qs = zM.resolve(Ps, as, this), Ms = new LM(qs, this.doc, this.selection, qs.dynamicSlots.map((() => null)), ((ss, Ms) => Ms.reconfigure(ss, this)), null).values
        }
        let Ys = ss.startState.facet(BM) ? ss.newSelection : ss.newSelection.asSingle();
        new LM(qs, ss.newDoc, Ys, Ms, ((Ms, qs) => qs.update(Ms, ss)), ss)
      }
      replaceSelection(ss) {
        return "string" == typeof ss && (ss = this.toText(ss)), this.changeByRange((Ms => ({
          changes: {
            from: Ms.from,
            to: Ms.to,
            insert: ss
          },
          range: ys.cursor(Ms.from + ss.length)
        })))
      }
      changeByRange(ss) {
        let Ms = this.selection,
          qs = ss(Ms.GJ[0]),
          Ps = this.changes(qs.changes),
          as = [qs.range],
          Ys = KM(qs.effects);
        for (let bs = 1; bs < Ms.GJ.length; bs++) {
          let qs = ss(Ms.GJ[bs]),
            gs = this.changes(qs.changes),
            vs = gs.map(Ps);
          for (let ss = 0; ss < bs; ss++) as[ss] = as[ss].map(vs);
          let Fs = Ps.mapDesc(gs, !0);
          as.push(qs.range.map(Fs)), Ps = Ps.compose(vs), Ys = QM.mapEffects(Ys, vs).concat(QM.mapEffects(KM(qs.effects), Fs))
        }
        return {
          changes: Ps,
          selection: ys.create(as, Ms.mainIndex),
          effects: Ys
        }
      }
      changes() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return ss instanceof ks ? ss : ks.of(ss, this.doc.length, this.facet(LM.lineSeparator))
      }
      toText(ss) {
        return Os.of(ss.split(this.facet(LM.lineSeparator) || Ks))
      }
      sliceDoc() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(ss, Ms, this.lineBreak)
      }
      facet(ss) {
        let Ms = this.config.address[ss.id];
        return null == Ms ? ss.default : (XM(this, Ms), dM(this, Ms))
      }
      toJSON(ss) {
        let Ms = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (ss)
          for (let qs in ss) {
            let Ps = ss[qs];
            Ps instanceof sM && null != this.config.address[Ps.id] && (Ms[qs] = Ps.spec.toJSON(this.field(ss[qs]), this))
          }
        return Ms
      }
      static fromJSON(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          qs = arguments.length > 2 ? arguments[2] : void 0;
        if (!ss || "string" != typeof ss.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let Ps = [];
        if (qs)
          for (let as in qs)
            if (Object.prototype.hasOwnProperty.call(ss, as)) {
              let Ms = qs[as],
                Ys = ss[as];
              Ps.push(Ms.init((ss => Ms.spec.fromJSON(Ys, ss))))
            } return LM.create({
          doc: ss.doc,
          selection: ys.fromJSON(ss.selection),
          extensions: Ms.extensions ? Ps.concat([Ms.extensions]) : Ps
        })
      }
      static create() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          Ms = zM.resolve(ss.extensions || [], new Map),
          qs = ss.doc instanceof Os ? ss.doc : Os.of((ss.doc || "").split(Ms.staticFacet(LM.lineSeparator) || Ks)),
          Ps = ss.selection ? ss.selection instanceof ys ? ss.selection : ys.single(ss.selection.anchor, ss.selection.head) : ys.single(0);
        return Cs(Ps, qs.length), Ms.staticFacet(BM) || (Ps = Ps.asSingle()), new LM(Ms, qs, Ps, Ms.dynamicSlots.map((() => null)), ((ss, Ms) => Ms.create(ss)), null)
      }
      get tabSize() {
        return this.facet(LM.tabSize)
      }
      get lineBreak() {
        return this.facet(LM.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(tM)
      }
      phrase(ss) {
        for (var Ms = arguments.length, qs = new Array(Ms > 1 ? Ms - 1 : 0), Ps = 1; Ps < Ms; Ps++) qs[Ps - 1] = arguments[Ps];
        for (let as of this.facet(LM.phrases))
          if (Object.prototype.hasOwnProperty.call(as, ss)) {
            ss = as[ss];
            break
          } return qs.length && (ss = ss.replace(/\$(\$|\d*)/g, ((ss, Ms) => {
          if ("$" == Ms) return "$";
          let Ps = +(Ms || 1);
          return !Ps || Ps > qs.length ? ss : qs[Ps - 1]
        }))), ss
      }
      languageDataAt(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          Ps = [];
        for (let as of this.facet(oM))
          for (let Ys of as(this, Ms, qs)) Object.prototype.hasOwnProperty.call(Ys, ss) && Ps.push(Ys[ss]);
        return Ps
      }
      charCategorizer(ss) {
        let Ms = this.languageDataAt("wordChars", ss);
        return xM(Ms.length ? Ms[0] : "")
      }
      wordAt(ss) {
        let {
          text: Ms,
          from: qs,
          length: Ps
        } = this.doc.lineAt(ss), as = this.charCategorizer(ss), Ys = ss - qs, bs = ss - qs;
        for (; Ys > 0;) {
          let ss = cs(Ms, Ys, !1);
          if (as(Ms.slice(ss, Ys)) != nM.Word) break;
          Ys = ss
        }
        for (; bs < Ps;) {
          let ss = cs(Ms, bs);
          if (as(Ms.slice(bs, ss)) != nM.Word) break;
          bs = ss
        }
        return Ys == bs ? null : ys.range(Ys + qs, bs + qs)
      }
    }

    function TM(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        Ps = {};
      for (let as of ss)
        for (let ss of Object.keys(as)) {
          let Ms = as[ss],
            Ys = Ps[ss];
          if (void 0 === Ys) Ps[ss] = Ms;
          else if (Ys === Ms || void 0 === Ms);
          else {
            if (!Object.hasOwnProperty.call(qs, ss)) throw new Error("Config merge conflict for field " + ss);
            Ps[ss] = qs[ss](Ys, Ms)
          }
        }
      for (let as in Ms) void 0 === Ps[as] && (Ps[as] = Ms[as]);
      return Ps
    }
    LM.allowMultipleSelections = BM, LM.tabSize = hs.define({
      combine: ss => ss.length ? ss[0] : 4
    }), LM.lineSeparator = OM, LM.readOnly = tM, LM.phrases = hs.define({
      compare(ss, Ms) {
        let qs = Object.keys(ss),
          Ps = Object.keys(Ms);
        return qs.length == Ps.length && qs.every((qs => ss[qs] == Ms[qs]))
      }
    }), LM.languageData = oM, LM.changeFilter = JM, LM.transactionFilter = iM, LM.transactionExtender = DM, vM.reconfigure = QM.define();
    class lM {
      eq(ss) {
        return this == ss
      }
      range(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
        return fM.create(ss, Ms, this)
      }
    }

    function AM(ss, Ms) {
      return ss == Ms || ss.constructor == Ms.constructor && ss.eq(Ms)
    }
    lM.prototype.startSide = lM.prototype.endSide = 0, lM.prototype.point = !1, lM.prototype.mapMode = ns.TrackDel;
    class fM {
      constructor(ss, Ms, qs) {
        this.from = ss, this.to = Ms, this.value = qs
      }
      static create(ss, Ms, qs) {
        return new fM(ss, Ms, qs)
      }
    }

    function RM(ss, Ms) {
      return ss.from - Ms.from || ss.value.startSide - Ms.value.startSide
    }
    class yM {
      constructor(ss, Ms, qs, Ps) {
        this.from = ss, this.to = Ms, this.value = qs, this.RFs = Ps
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          as = qs ? this.to : this.from;
        for (let Ys = Ps, bs = as.length;;) {
          if (Ys == bs) return Ys;
          let Ps = Ys + bs >> 1,
            gs = as[Ps] - ss || (qs ? this.value[Ps].endSide : this.value[Ps].startSide) - Ms;
          if (Ps == Ys) return gs >= 0 ? Ys : bs;
          gs >= 0 ? bs = Ps : Ys = Ps + 1
        }
      }
      between(ss, Ms, qs, Ps) {
        for (let as = this.findIndex(Ms, -1e9, !0), Ys = this.findIndex(qs, 1e9, !1, as); as < Ys; as++)
          if (!1 === Ps(this.from[as] + ss, this.to[as] + ss, this.value[as])) return !1
      }
      map(ss, Ms) {
        let qs = [],
          Ps = [],
          as = [],
          Ys = -1,
          bs = -1;
        for (let gs = 0; gs < this.value.length; gs++) {
          let vs, Fs, zs = this.value[gs],
            Xs = this.from[gs] + ss,
            ds = this.to[gs] + ss;
          if (Xs == ds) {
            let ss = Ms.mapPos(Xs, zs.startSide, zs.mapMode);
            if (null == ss) continue;
            if (vs = Fs = ss, zs.startSide != zs.endSide && (Fs = Ms.mapPos(Xs, zs.endSide), Fs < vs)) continue
          } else if (vs = Ms.mapPos(Xs, zs.startSide), Fs = Ms.mapPos(ds, zs.endSide), vs > Fs || vs == Fs && zs.startSide > 0 && zs.endSide <= 0) continue;
          (Fs - vs || zs.endSide - zs.startSide) < 0 || (Ys < 0 && (Ys = vs), zs.point && (bs = Math.max(bs, Fs - vs)), qs.push(zs), Ps.push(vs - Ys), as.push(Fs - Ys))
        }
        return {
          mapped: qs.length ? new yM(Ps, as, qs, bs) : null,
          pos: Ys
        }
      }
    }
    class CM {
      constructor(ss, Ms, qs, Ps) {
        this.chunkPos = ss, this.chunk = Ms, this.nextLayer = qs, this.RFs = Ps
      }
      static create(ss, Ms, qs, Ps) {
        return new CM(ss, Ms, qs, Ps)
      }
      get length() {
        let ss = this.chunk.length - 1;
        return ss < 0 ? 0 : Math.max(this.chunkEnd(ss), this.nextLayer.length)
      }
      get size() {
        if (this.FX) return 0;
        let ss = this.nextLayer.size;
        for (let Ms of this.chunk) ss += Ms.value.length;
        return ss
      }
      chunkEnd(ss) {
        return this.chunkPos[ss] + this.chunk[ss].length
      }
      update(ss) {
        let {
          add: Ms = [],
          sort: qs = !1,
          filterFrom: Ps = 0,
          filterTo: as = this.length
        } = ss, Ys = ss.filter;
        if (0 == Ms.length && !Ys) return this;
        if (qs && (Ms = Ms.slice().sort(RM)), this.FX) return Ms.length ? CM.of(Ms) : this;
        let bs = new NM(this, null, -1).goto(0),
          gs = 0,
          vs = [],
          Fs = new eM;
        for (; bs.value || gs < Ms.length;)
          if (gs < Ms.length && (bs.from - Ms[gs].from || bs.startSide - Ms[gs].value.startSide) >= 0) {
            let ss = Ms[gs++];
            Fs.addInner(ss.from, ss.to, ss.value) || vs.push(ss)
          } else 1 == bs.rangeIndex && bs.chunkIndex < this.chunk.length && (gs == Ms.length || this.chunkEnd(bs.chunkIndex) < Ms[gs].from) && (!Ys || Ps > this.chunkEnd(bs.chunkIndex) || as < this.chunkPos[bs.chunkIndex]) && Fs.addChunk(this.chunkPos[bs.chunkIndex], this.chunk[bs.chunkIndex]) ? bs.nextChunk() : ((!Ys || Ps > bs.to || as < bs.from || Ys(bs.from, bs.to, bs.value)) && (Fs.addInner(bs.from, bs.to, bs.value) || vs.push(fM.create(bs.from, bs.to, bs.value))), bs.next());
        return Fs.finishInner(this.nextLayer.FX && !vs.length ? CM.empty : this.nextLayer.update({
          add: vs,
          filter: Ys,
          filterFrom: Ps,
          filterTo: as
        }))
      }
      map(ss) {
        if (ss.empty || this.FX) return this;
        let Ms = [],
          qs = [],
          Ps = -1;
        for (let Ys = 0; Ys < this.chunk.length; Ys++) {
          let as = this.chunkPos[Ys],
            bs = this.chunk[Ys],
            gs = ss.touchesRange(as, as + bs.length);
          if (!1 === gs) Ps = Math.max(Ps, bs.RFs), Ms.push(bs), qs.push(ss.mapPos(as));
          else if (!0 === gs) {
            let {
              mapped: Ys,
              pos: gs
            } = bs.map(as, ss);
            Ys && (Ps = Math.max(Ps, Ys.RFs), Ms.push(Ys), qs.push(gs))
          }
        }
        let as = this.nextLayer.map(ss);
        return 0 == Ms.length ? as : new CM(qs, Ms, as || CM.empty, Ps)
      }
      between(ss, Ms, qs) {
        if (!this.FX) {
          for (let Ps = 0; Ps < this.chunk.length; Ps++) {
            let as = this.chunkPos[Ps],
              Ys = this.chunk[Ps];
            if (Ms >= as && ss <= as + Ys.length && !1 === Ys.between(as, ss - as, Ms - as, qs)) return
          }
          this.nextLayer.between(ss, Ms, qs)
        }
      }
      iter() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return uM.from([this]).goto(ss)
      }
      get FX() {
        return this.nextLayer == this
      }
      static iter(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return uM.from(ss).goto(Ms)
      }
      static compare(ss, Ms, qs, Ps) {
        let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          Ys = ss.filter((ss => ss.RFs > 0 || !ss.FX && ss.RFs >= as)),
          bs = Ms.filter((ss => ss.RFs > 0 || !ss.FX && ss.RFs >= as)),
          gs = hM(Ys, bs, qs),
          vs = new wM(Ys, gs, as),
          Fs = new wM(bs, gs, as);
        qs.iterGaps(((ss, Ms, qs) => rM(vs, ss, Fs, Ms, qs, Ps))), qs.empty && 0 == qs.length && rM(vs, 0, Fs, 0, 0, Ps)
      }
      static eq(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Ps = arguments.length > 3 ? arguments[3] : void 0;
        null == Ps && (Ps = 999999999);
        let as = ss.filter((ss => !ss.FX && Ms.indexOf(ss) < 0)),
          Ys = Ms.filter((Ms => !Ms.FX && ss.indexOf(Ms) < 0));
        if (as.length != Ys.length) return !1;
        if (!as.length) return !0;
        let bs = hM(as, Ys),
          gs = new wM(as, bs, 0).goto(qs),
          vs = new wM(Ys, bs, 0).goto(qs);
        for (;;) {
          if (gs.to != vs.to || !jM(gs.active, vs.active) || gs.point && (!vs.point || !AM(gs.point, vs.point))) return !1;
          if (gs.to > Ps) return !0;
          gs.next(), vs.next()
        }
      }
      static spans(ss, Ms, qs, Ps) {
        let as = new wM(ss, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(Ms),
          Ys = Ms,
          bs = as.openStart;
        for (;;) {
          let ss = Math.min(as.to, qs);
          if (as.point) {
            let qs = as.activeForPoint(as.to),
              gs = as.pointFrom < Ms ? qs.length + 1 : as.point.startSide < 0 ? qs.length : Math.min(qs.length, bs);
            Ps.point(Ys, ss, as.point, qs, gs, as.pointRank), bs = Math.min(as.openEnd(ss), qs.length)
          } else ss > Ys && (Ps.span(Ys, ss, as.active, bs), bs = as.openEnd(ss));
          if (as.to > qs) return bs + (as.point && as.to > qs ? 1 : 0);
          Ys = as.to, as.next()
        }
      }
      static of (ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          qs = new eM;
        for (let Ps of ss instanceof fM ? [ss] : Ms ? function(ss) {
            if (ss.length > 1)
              for (let Ms = ss[0], qs = 1; qs < ss.length; qs++) {
                let Ps = ss[qs];
                if (RM(Ms, Ps) > 0) return ss.slice().sort(RM);
                Ms = Ps
              }
            return ss
          }(ss) : ss) qs.add(Ps.from, Ps.to, Ps.value);
        return qs.finish()
      }
      static join(ss) {
        if (!ss.length) return CM.empty;
        let Ms = ss[ss.length - 1];
        for (let qs = ss.length - 2; qs >= 0; qs--)
          for (let Ps = ss[qs]; Ps != CM.empty; Ps = Ps.nextLayer) Ms = new CM(Ps.chunkPos, Ps.chunk, Ms, Math.max(Ps.RFs, Ms.RFs));
        return Ms
      }
    }
    CM.empty = new CM([], [], null, -1), CM.empty.nextLayer = CM.empty;
    class eM {
      finishChunk(ss) {
        this.chunks.push(new yM(this.from, this.to, this.value, this.RFs)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.RFs), this.RFs = -1, ss && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.RFs = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(ss, Ms, qs) {
        this.addInner(ss, Ms, qs) || (this.nextLayer || (this.nextLayer = new eM)).add(ss, Ms, qs)
      }
      addInner(ss, Ms, qs) {
        let Ps = ss - this.lastTo || qs.startSide - this.last.endSide;
        if (Ps <= 0 && (ss - this.lastFrom || qs.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(Ps < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = ss), this.from.push(ss - this.chunkStart), this.to.push(Ms - this.chunkStart), this.last = qs, this.lastFrom = ss, this.lastTo = Ms, this.value.push(qs), qs.point && (this.RFs = Math.max(this.RFs, Ms - ss)), !0)
      }
      addChunk(ss, Ms) {
        if ((ss - this.lastTo || Ms.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, Ms.RFs), this.chunks.push(Ms), this.chunkPos.push(ss);
        let qs = Ms.value.length - 1;
        return this.last = Ms.value[qs], this.lastFrom = Ms.from[qs] + ss, this.lastTo = Ms.to[qs] + ss, !0
      }
      finish() {
        return this.finishInner(CM.empty)
      }
      finishInner(ss) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return ss;
        let Ms = CM.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(ss) : ss, this.setMaxPoint);
        return this.from = null, Ms
      }
    }

    function hM(ss, Ms, qs) {
      let Ps = new Map;
      for (let Ys of ss)
        for (let ss = 0; ss < Ys.chunk.length; ss++) Ys.chunk[ss].RFs <= 0 && Ps.set(Ys.chunk[ss], Ys.chunkPos[ss]);
      let as = new Set;
      for (let Ys of Ms)
        for (let ss = 0; ss < Ys.chunk.length; ss++) {
          let Ms = Ps.get(Ys.chunk[ss]);
          null == Ms || (qs ? qs.mapPos(Ms) : Ms) != Ys.chunkPos[ss] || (null === qs || void 0 === qs ? void 0 : qs.touchesRange(Ms, Ms + Ys.chunk[ss].length)) || as.add(Ys.chunk[ss])
        }
      return as
    }
    class NM {
      constructor(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = ss, this.skip = Ms, this.yFs = qs, this.rank = Ps
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(ss, Ms, !1), this
      }
      gotoInner(ss, Ms, qs) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let Ms = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(Ms) || this.layer.chunkEnd(this.chunkIndex) < ss || Ms.RFs < this.yFs)) break;
          this.chunkIndex++, qs = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let Ps = this.layer.chunk[this.chunkIndex].findIndex(ss - this.layer.chunkPos[this.chunkIndex], Ms, !0);
          (!qs || this.rangeIndex < Ps) && this.setRangeIndex(Ps)
        }
        this.next()
      }
      forward(ss, Ms) {
        (this.to - ss || this.endSide - Ms) < 0 && this.gotoInner(ss, Ms, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let ss = this.layer.chunkPos[this.chunkIndex],
              Ms = this.layer.chunk[this.chunkIndex],
              qs = ss + Ms.from[this.rangeIndex];
            if (this.from = qs, this.to = ss + Ms.to[this.rangeIndex], this.value = Ms.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.yFs < 0 || this.value.point && this.to - this.from >= this.yFs) break
          }
        }
      }
      setRangeIndex(ss) {
        if (ss == this.layer.chunk[this.chunkIndex].value.length) {
          if (this.chunkIndex++, this.skip)
            for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
          this.rangeIndex = 0
        } else this.rangeIndex = ss
      }
      nextChunk() {
        this.chunkIndex++, this.rangeIndex = 0, this.next()
      }
      compare(ss) {
        return this.from - ss.from || this.startSide - ss.startSide || this.rank - ss.rank || this.to - ss.to || this.endSide - ss.endSide
      }
    }
    class uM {
      constructor(ss) {
        this.heap = ss
      }
      static from(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          Ps = [];
        for (let as = 0; as < ss.length; as++)
          for (let Ys = ss[as]; !Ys.FX; Ys = Ys.nextLayer) Ys.RFs >= qs && Ps.push(new NM(Ys, Ms, qs, as));
        return 1 == Ps.length ? Ps[0] : new uM(Ps)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let qs of this.heap) qs.goto(ss, Ms);
        for (let qs = this.heap.length >> 1; qs >= 0; qs--) VM(this.heap, qs);
        return this.next(), this
      }
      forward(ss, Ms) {
        for (let qs of this.heap) qs.forward(ss, Ms);
        for (let qs = this.heap.length >> 1; qs >= 0; qs--) VM(this.heap, qs);
        (this.to - ss || this.value.endSide - Ms) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let ss = this.heap[0];
          this.from = ss.from, this.to = ss.to, this.value = ss.value, this.rank = ss.rank, ss.value && ss.next(), VM(this.heap, 0)
        }
      }
    }

    function VM(ss, Ms) {
      for (let qs = ss[Ms];;) {
        let Ps = 1 + (Ms << 1);
        if (Ps >= ss.length) break;
        let as = ss[Ps];
        if (Ps + 1 < ss.length && as.compare(ss[Ps + 1]) >= 0 && (as = ss[Ps + 1], Ps++), qs.compare(as) < 0) break;
        ss[Ps] = qs, ss[Ms] = as, Ms = Ps
      }
    }
    class wM {
      constructor(ss, Ms, qs) {
        this.yFs = qs, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = uM.from(ss, Ms, qs)
      }
      goto(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(ss, Ms), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = ss, this.endSide = Ms, this.openStart = -1, this.next(), this
      }
      forward(ss, Ms) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - ss || this.active[this.minActive].endSide - Ms) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(ss, Ms)
      }
      removeActive(ss) {
        mM(this.active, ss), mM(this.activeTo, ss), mM(this.activeRank, ss), this.minActive = Mq(this.active, this.activeTo)
      }
      addActive(ss) {
        let Ms = 0,
          {
            value: qs,
            to: Ps,
            rank: as
          } = this.cursor;
        for (; Ms < this.activeRank.length && (as - this.activeRank[Ms] || Ps - this.activeTo[Ms]) > 0;) Ms++;
        sq(this.active, Ms, qs), sq(this.activeTo, Ms, Ps), sq(this.activeRank, Ms, as), ss && sq(ss, Ms, this.cursor.from), this.minActive = Mq(this.active, this.activeTo)
      }
      next() {
        let ss = this.to,
          Ms = this.point;
        this.point = null;
        let qs = this.openStart < 0 ? [] : null;
        for (;;) {
          let Ps = this.minActive;
          if (Ps > -1 && (this.activeTo[Ps] - this.cursor.from || this.active[Ps].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[Ps] > ss) {
              this.to = this.activeTo[Ps], this.endSide = this.active[Ps].endSide;
              break
            }
            this.removeActive(Ps), qs && mM(qs, Ps)
          } else {
            if (!this.cursor.value) {
              this.to = this.endSide = 1e9;
              break
            }
            if (this.cursor.from > ss) {
              this.to = this.cursor.from, this.endSide = this.cursor.startSide;
              break
            } {
              let ss = this.cursor.value;
              if (ss.point) {
                if (!(Ms && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = ss, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = ss.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(qs), this.cursor.next()
            }
          }
        }
        if (qs) {
          this.openStart = 0;
          for (let Ms = qs.length - 1; Ms >= 0 && qs[Ms] < ss; Ms--) this.openStart++
        }
      }
      activeForPoint(ss) {
        if (!this.active.length) return this.active;
        let Ms = [];
        for (let qs = this.active.length - 1; qs >= 0 && !(this.activeRank[qs] < this.pointRank); qs--)(this.activeTo[qs] > ss || this.activeTo[qs] == ss && this.active[qs].endSide >= this.point.endSide) && Ms.push(this.active[qs]);
        return Ms.reverse()
      }
      openEnd(ss) {
        let Ms = 0;
        for (let qs = this.activeTo.length - 1; qs >= 0 && this.activeTo[qs] > ss; qs--) Ms++;
        return Ms
      }
    }

    function rM(ss, Ms, qs, Ps, as, Ys) {
      ss.goto(Ms), qs.goto(Ps);
      let bs = Ps + as,
        gs = Ps,
        vs = Ps - Ms,
        Fs = !!Ys.boundChange;
      for (let zs = !1;;) {
        let Ms = ss.to + vs - qs.to,
          Ps = Ms || ss.endSide - qs.endSide,
          as = Ps < 0 ? ss.to + vs : qs.to,
          Xs = Math.min(as, bs);
        if (ss.point || qs.point ? (ss.point && qs.point && AM(ss.point, qs.point) && jM(ss.activeForPoint(ss.to), qs.activeForPoint(qs.to)) || Ys.comparePoint(gs, Xs, ss.point, qs.point), zs = !1) : (zs && Ys.boundChange(gs), Xs > gs && !jM(ss.active, qs.active) && Ys.compareRange(gs, Xs, ss.active, qs.active), Fs && Xs < bs && (Ms || ss.openEnd(as) != qs.openEnd(as)) && (zs = !0)), as > bs) break;
        gs = as, Ps <= 0 && ss.next(), Ps >= 0 && qs.next()
      }
    }

    function jM(ss, Ms) {
      if (ss.length != Ms.length) return !1;
      for (let qs = 0; qs < ss.length; qs++)
        if (ss[qs] != Ms[qs] && !AM(ss[qs], Ms[qs])) return !1;
      return !0
    }

    function mM(ss, Ms) {
      for (let qs = Ms, Ps = ss.length - 1; qs < Ps; qs++) ss[qs] = ss[qs + 1];
      ss.pop()
    }

    function sq(ss, Ms, qs) {
      for (let Ps = ss.length - 1; Ps >= Ms; Ps--) ss[Ps + 1] = ss[Ps];
      ss[Ms] = qs
    }

    function Mq(ss, Ms) {
      let qs = -1,
        Ps = 1e9;
      for (let as = 0; as < Ms.length; as++)(Ms[as] - Ps || ss[as].endSide - ss[qs].endSide) < 0 && (qs = as, Ps = Ms[as]);
      return qs
    }

    function qq(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ss.length,
        Ps = 0;
      for (let as = 0; as < qs && as < ss.length;) 9 == ss.charCodeAt(as) ? (Ps += Ms - Ps % Ms, as++) : (Ps++, as = cs(ss, as));
      return Ps
    }

    function Pq(ss, Ms, qs, Ps) {
      for (let as = 0, Ys = 0;;) {
        if (Ys >= Ms) return as;
        if (as == ss.length) break;
        Ys += 9 == ss.charCodeAt(as) ? qs - Ys % qs : 1, as = cs(ss, as)
      }
      return !0 === Ps ? -1 : ss.length
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);