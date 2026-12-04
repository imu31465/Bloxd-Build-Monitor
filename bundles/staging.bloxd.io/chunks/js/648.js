export const id = 648;
export const ids = [648];
export const modules = {
  56060: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Oj,
      g: () => Ts,
      ChangeSet: () => ys,
      i: () => vj,
      j: () => ms,
      n: () => Zj,
      r: () => ks,
      s: () => Us,
      w: () => Bj,
      A: () => mj,
      x: () => Ij,
      B: () => Aj,
      F: () => gj,
      G: () => sj,
      H: () => Vs,
      J: () => ej,
      K: () => Ws,
      M: () => Hs,
      Q: () => Cj,
      U: () => dd,
      W: () => bs,
      _: () => xd,
      $: () => cs
    });
    let fs = [],
      Bs = [];

    function Gs(ss) {
      if (ss < 768) return !1;
      for (let ds = 0, xs = fs.length;;) {
        let Gs = ds + xs >> 1;
        if (ss < fs[Gs]) xs = Gs;
        else {
          if (!(ss >= Bs[Gs])) return !0;
          ds = Gs + 1
        }
        if (ds == xs) return !1
      }
    }

    function Ys(ss) {
      return ss >= 127462 && ss <= 127487
    }(() => {
      let ss = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((ss => ss ? parseInt(ss, 36) : 1));
      for (let ds = 0, xs = 0; ds < ss.length; ds++)(ds % 2 ? Bs : fs).push(xs += ss[ds])
    })();
    const Xs = 8205;

    function rs(ss, ds) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Es : qs)(ss, ds, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function Es(ss, ds, xs) {
      if (ds == ss.length) return ds;
      ds && Ks(ss.charCodeAt(ds)) && ws(ss.charCodeAt(ds - 1)) && ds--;
      let fs = Ns(ss, ds);
      for (ds += Ls(fs); ds < ss.length;) {
        let Bs = Ns(ss, ds);
        if (fs == Xs || Bs == Xs || xs && Gs(Bs)) ds += Ls(Bs), fs = Bs;
        else {
          if (!Ys(Bs)) break;
          {
            let xs = 0,
              fs = ds - 2;
            for (; fs >= 0 && Ys(Ns(ss, fs));) xs++, fs -= 2;
            if (xs % 2 == 0) break;
            ds += 2
          }
        }
      }
      return ds
    }

    function qs(ss, ds, xs) {
      for (; ds > 0;) {
        let fs = Es(ss, ds - 2, xs);
        if (fs < ds) return fs;
        ds--
      }
      return 0
    }

    function Ns(ss, ds) {
      let xs = ss.charCodeAt(ds);
      if (!ws(xs) || ds + 1 == ss.length) return xs;
      let fs = ss.charCodeAt(ds + 1);
      return Ks(fs) ? fs - 56320 + (xs - 55296 << 10) + 65536 : xs
    }

    function Ks(ss) {
      return ss >= 56320 && ss < 57344
    }

    function ws(ss) {
      return ss >= 55296 && ss < 56320
    }

    function Ls(ss) {
      return ss < 65536 ? 1 : 2
    }
    class Vs {
      lineAt(ss) {
        if (ss < 0 || ss > this.length) throw new RangeError(`Invalid position ${ss} in document of length ${this.length}`);
        return this.lineInner(ss, !1, 1, 0)
      }
      line(ss) {
        if (ss < 1 || ss > this.lines) throw new RangeError(`Invalid line number ${ss} in ${this.lines}-line document`);
        return this.lineInner(ss, !0, 1, 0)
      }
      replace(ss, ds, xs) {
        [ss, ds] = Ss(this, ss, ds);
        let fs = [];
        return this.decompose(0, ss, fs, 2), xs.length && xs.decompose(0, xs.length, fs, 3), this.decompose(ds, this.length, fs, 1), is.from(fs, this.length - (ds - ss) + xs.length)
      }
      append(ss) {
        return this.replace(this.length, this.length, ss)
      }
      slice(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [ss, ds] = Ss(this, ss, ds);
        let xs = [];
        return this.decompose(ss, ds, xs, 0), is.from(xs, ds - ss)
      }
      eq(ss) {
        if (ss == this) return !0;
        if (ss.length != this.length || ss.lines != this.lines) return !1;
        let ds = this.scanIdentical(ss, 1),
          xs = this.length - this.scanIdentical(ss, -1),
          fs = new us(this),
          Bs = new us(ss);
        for (let Gs = ds, Ys = ds;;) {
          if (fs.next(Gs), Bs.next(Gs), Gs = 0, fs.lineBreak != Bs.lineBreak || fs.done != Bs.done || fs.value != Bs.value) return !1;
          if (Ys += fs.value.length, fs.done || Ys >= xs) return !0
        }
      }
      iter() {
        return new us(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new gs(this, ss, ds)
      }
      iterLines(ss, ds) {
        let xs;
        if (null == ss) xs = this.iter();
        else {
          null == ds && (ds = this.lines + 1);
          let fs = this.line(ss).from;
          xs = this.iterRange(fs, Math.max(fs, ds == this.lines + 1 ? this.length : ds <= 1 ? 0 : this.line(ds - 1).to))
        }
        return new es(xs)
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
        return 1 != ss.length || ss[0] ? ss.length <= 32 ? new Fs(ss) : is.from(Fs.split(ss, [])) : Vs.empty
      }
    }
    class Fs extends Vs {
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(ss) {
          let ds = -1;
          for (let xs of ss) ds += xs.length + 1;
          return ds
        }(ss);
        super(), this.text = ss, this.length = ds
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(ss, ds, xs, fs) {
        for (let Bs = 0;; Bs++) {
          let Gs = this.text[Bs],
            Ys = fs + Gs.length;
          if ((ds ? xs : Ys) >= ss) return new Rs(fs, Ys, xs, Gs);
          fs = Ys + 1, xs++
        }
      }
      decompose(ss, ds, xs, fs) {
        let Bs = ss <= 0 && ds >= this.length ? this : new Fs(ps(this.text, ss, ds), Math.min(ds, this.length) - Math.max(0, ss));
        if (1 & fs) {
          let ss = xs.pop(),
            ds = Os(Bs.text, ss.text.slice(), 0, Bs.length);
          if (ds.length <= 32) xs.push(new Fs(ds, ss.length + Bs.length));
          else {
            let ss = ds.length >> 1;
            xs.push(new Fs(ds.slice(0, ss)), new Fs(ds.slice(ss)))
          }
        } else xs.push(Bs)
      }
      replace(ss, ds, xs) {
        if (!(xs instanceof Fs)) return super.replace(ss, ds, xs);
        [ss, ds] = Ss(this, ss, ds);
        let fs = Os(this.text, Os(xs.text, ps(this.text, 0, ss)), ds),
          Bs = this.length + xs.length - (ds - ss);
        return fs.length <= 32 ? new Fs(fs, Bs) : is.from(Fs.split(fs, []), Bs)
      }
      sliceString(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [ss, ds] = Ss(this, ss, ds);
        let fs = "";
        for (let Bs = 0, Gs = 0; Bs <= ds && Gs < this.text.length; Gs++) {
          let Ys = this.text[Gs],
            Xs = Bs + Ys.length;
          Bs > ss && Gs && (fs += xs), ss < Xs && ds > Bs && (fs += Ys.slice(Math.max(0, ss - Bs), ds - Bs)), Bs = Xs + 1
        }
        return fs
      }
      flatten(ss) {
        for (let ds of this.text) ss.push(ds)
      }
      scanIdentical() {
        return 0
      }
      static split(ss, ds) {
        let xs = [],
          fs = -1;
        for (let Bs of ss) xs.push(Bs), fs += Bs.length + 1, 32 == xs.length && (ds.push(new Fs(xs, fs)), xs = [], fs = -1);
        return fs > -1 && ds.push(new Fs(xs, fs)), ds
      }
    }
    class is extends Vs {
      constructor(ss, ds) {
        super(), this.children = ss, this.length = ds, this.lines = 0;
        for (let xs of ss) this.lines += xs.lines
      }
      lineInner(ss, ds, xs, fs) {
        for (let Bs = 0;; Bs++) {
          let Gs = this.children[Bs],
            Ys = fs + Gs.length,
            Xs = xs + Gs.lines - 1;
          if ((ds ? Xs : Ys) >= ss) return Gs.lineInner(ss, ds, xs, fs);
          fs = Ys + 1, xs = Xs + 1
        }
      }
      decompose(ss, ds, xs, fs) {
        for (let Bs = 0, Gs = 0; Gs <= ds && Bs < this.children.length; Bs++) {
          let Ys = this.children[Bs],
            Xs = Gs + Ys.length;
          if (ss <= Xs && ds >= Gs) {
            let Bs = fs & ((Gs <= ss ? 1 : 0) | (Xs >= ds ? 2 : 0));
            Gs >= ss && Xs <= ds && !Bs ? xs.push(Ys) : Ys.decompose(ss - Gs, ds - Gs, xs, Bs)
          }
          Gs = Xs + 1
        }
      }
      replace(ss, ds, xs) {
        if ([ss, ds] = Ss(this, ss, ds), xs.lines < this.lines)
          for (let fs = 0, Bs = 0; fs < this.children.length; fs++) {
            let Gs = this.children[fs],
              Ys = Bs + Gs.length;
            if (ss >= Bs && ds <= Ys) {
              let Xs = Gs.replace(ss - Bs, ds - Bs, xs),
                rs = this.lines - Gs.lines + Xs.lines;
              if (Xs.lines < rs >> 4 && Xs.lines > rs >> 6) {
                let Bs = this.children.slice();
                return Bs[fs] = Xs, new is(Bs, this.length - (ds - ss) + xs.length)
              }
              return super.replace(Bs, Ys, Xs)
            }
            Bs = Ys + 1
          }
        return super.replace(ss, ds, xs)
      }
      sliceString(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [ss, ds] = Ss(this, ss, ds);
        let fs = "";
        for (let Bs = 0, Gs = 0; Bs < this.children.length && Gs <= ds; Bs++) {
          let Ys = this.children[Bs],
            Xs = Gs + Ys.length;
          Gs > ss && Bs && (fs += xs), ss < Xs && ds > Gs && (fs += Ys.sliceString(ss - Gs, ds - Gs, xs)), Gs = Xs + 1
        }
        return fs
      }
      flatten(ss) {
        for (let ds of this.children) ds.flatten(ss)
      }
      scanIdentical(ss, ds) {
        if (!(ss instanceof is)) return 0;
        let xs = 0,
          [fs, Bs, Gs, Ys] = ds > 0 ? [0, 0, this.children.length, ss.children.length] : [this.children.length - 1, ss.children.length - 1, -1, -1];
        for (;; fs += ds, Bs += ds) {
          if (fs == Gs || Bs == Ys) return xs;
          let Xs = this.children[fs],
            rs = ss.children[Bs];
          if (Xs != rs) return xs + Xs.scanIdentical(rs, ds);
          xs += Xs.length + 1
        }
      }
      static from(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss.reduce(((ss, ds) => ss + ds.length + 1), -1),
          xs = 0;
        for (let Ks of ss) xs += Ks.lines;
        if (xs < 32) {
          let xs = [];
          for (let ds of ss) ds.flatten(xs);
          return new Fs(xs, ds)
        }
        let fs = Math.max(32, xs >> 5),
          Bs = fs << 1,
          Gs = fs >> 1,
          Ys = [],
          Xs = 0,
          rs = -1,
          Es = [];

        function qs(ss) {
          let ds;
          if (ss.lines > Bs && ss instanceof is)
            for (let xs of ss.children) qs(xs);
          else ss.lines > Gs && (Xs > Gs || !Xs) ? (Ns(), Ys.push(ss)) : ss instanceof Fs && Xs && (ds = Es[Es.length - 1]) instanceof Fs && ss.lines + ds.lines <= 32 ? (Xs += ss.lines, rs += ss.length + 1, Es[Es.length - 1] = new Fs(ds.text.concat(ss.text), ds.length + 1 + ss.length)) : (Xs + ss.lines > fs && Ns(), Xs += ss.lines, rs += ss.length + 1, Es.push(ss))
        }

        function Ns() {
          0 != Xs && (Ys.push(1 == Es.length ? Es[0] : is.from(Es, rs)), rs = -1, Xs = Es.length = 0)
        }
        for (let Ks of ss) qs(Ks);
        return Ns(), 1 == Ys.length ? Ys[0] : new is(Ys, ds)
      }
    }

    function Os(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let Bs = 0, Gs = 0, Ys = !0; Gs < ss.length && Bs <= fs; Gs++) {
        let Xs = ss[Gs],
          rs = Bs + Xs.length;
        rs >= xs && (rs > fs && (Xs = Xs.slice(0, fs - Bs)), Bs < xs && (Xs = Xs.slice(xs - Bs)), Ys ? (ds[ds.length - 1] += Xs, Ys = !1) : ds.push(Xs)), Bs = rs + 1
      }
      return ds
    }

    function ps(ss, ds, xs) {
      return Os(ss, [""], ds, xs)
    }
    Vs.empty = new Fs([""], 0);
    class us {
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = ds, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [ss], this.offsets = [ds > 0 ? 1 : (ss instanceof Fs ? ss.text.length : ss.children.length) << 1]
      }
      nextInner(ss, ds) {
        for (this.done = this.lineBreak = !1;;) {
          let xs = this.nodes.length - 1,
            fs = this.nodes[xs],
            Bs = this.offsets[xs],
            Gs = Bs >> 1,
            Ys = fs instanceof Fs ? fs.text.length : fs.children.length;
          if (Gs == (ds > 0 ? Ys : 0)) {
            if (0 == xs) return this.done = !0, this.value = "", this;
            ds > 0 && this.offsets[xs - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & Bs) == (ds > 0 ? 0 : 1)) {
            if (this.offsets[xs] += ds, 0 == ss) return this.lineBreak = !0, this.value = "\n", this;
            ss--
          } else if (fs instanceof Fs) {
            let Bs = fs.text[Gs + (ds < 0 ? -1 : 0)];
            if (this.offsets[xs] += ds, Bs.length > Math.max(0, ss)) return this.value = 0 == ss ? Bs : ds > 0 ? Bs.slice(ss) : Bs.slice(0, Bs.length - ss), this;
            ss -= Bs.length
          } else {
            let Bs = fs.children[Gs + (ds < 0 ? -1 : 0)];
            ss > Bs.length ? (ss -= Bs.length, this.offsets[xs] += ds) : (ds < 0 && this.offsets[xs]--, this.nodes.push(Bs), this.offsets.push(ds > 0 ? 1 : (Bs instanceof Fs ? Bs.text.length : Bs.children.length) << 1))
          }
        }
      }
      next() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return ss < 0 && (this.nextInner(-ss, -this.dir), ss = this.value.length), this.nextInner(ss, this.dir)
      }
    }
    class gs {
      constructor(ss, ds, xs) {
        this.value = "", this.done = !1, this.cursor = new us(ss, ds > xs ? -1 : 1), this.pos = ds > xs ? ss.length : 0, this.from = Math.min(ds, xs), this.to = Math.max(ds, xs)
      }
      nextInner(ss, ds) {
        if (ds < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        ss += Math.max(0, ds < 0 ? this.pos - this.to : this.from - this.pos);
        let xs = ds < 0 ? this.pos - this.from : this.to - this.pos;
        ss > xs && (ss = xs), xs -= ss;
        let {
          value: fs
        } = this.cursor.next(ss);
        return this.pos += (fs.length + ss) * ds, this.value = fs.length <= xs ? fs : ds < 0 ? fs.slice(fs.length - xs) : fs.slice(0, xs), this.done = !this.value, this
      }
      next() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return ss < 0 ? ss = Math.max(ss, this.from - this.pos) : ss > 0 && (ss = Math.min(ss, this.to - this.pos)), this.nextInner(ss, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class es {
      constructor(ss) {
        this.inner = ss, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: ds,
            lineBreak: xs,
            value: fs
          } = this.inner.next(ss);
        return ds && this.afterBreak ? (this.value = "", this.afterBreak = !1) : ds ? (this.done = !0, this.value = "") : xs ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = fs, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (Vs.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, us.prototype[Symbol.iterator] = gs.prototype[Symbol.iterator] = es.prototype[Symbol.iterator] = function() {
      return this
    });
    class Rs {
      constructor(ss, ds, xs, fs) {
        this.from = ss, this.to = ds, this.number = xs, this.text = fs
      }
      get length() {
        return this.to - this.from
      }
    }

    function Ss(ss, ds, xs) {
      return [ds = Math.max(0, Math.min(ss.length, ds)), Math.max(ds, Math.min(ss.length, xs))]
    }

    function bs(ss, ds) {
      return rs(ss, ds, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function Ws(ss, ds) {
      let xs = ss.charCodeAt(ds);
      if (!((fs = xs) >= 55296 && fs < 56320) || ds + 1 == ss.length) return xs;
      var fs;
      let Bs = ss.charCodeAt(ds + 1);
      return function(ss) {
        return ss >= 56320 && ss < 57344
      }(Bs) ? Bs - 56320 + (xs - 55296 << 10) + 65536 : xs
    }

    function cs(ss) {
      return ss <= 65535 ? String.fromCharCode(ss) : (ss -= 65536, String.fromCharCode(55296 + (ss >> 10), 56320 + (1023 & ss)))
    }

    function Hs(ss) {
      return ss < 65536 ? 1 : 2
    }
    const vs = /\r\n?|\n/;
    var Us = function(ss) {
      return ss[ss.Simple = 0] = "Simple", ss[ss.TrackDel = 1] = "TrackDel", ss[ss.TrackBefore = 2] = "TrackBefore", ss[ss.TrackAfter = 3] = "TrackAfter", ss
    }(Us || (Us = {}));
    class Ts {
      constructor(ss) {
        this.sections = ss
      }
      get length() {
        let ss = 0;
        for (let ds = 0; ds < this.sections.length; ds += 2) ss += this.sections[ds];
        return ss
      }
      get newLength() {
        let ss = 0;
        for (let ds = 0; ds < this.sections.length; ds += 2) {
          let xs = this.sections[ds + 1];
          ss += xs < 0 ? this.sections[ds] : xs
        }
        return ss
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(ss) {
        for (let ds = 0, xs = 0, fs = 0; ds < this.sections.length;) {
          let Bs = this.sections[ds++],
            Gs = this.sections[ds++];
          Gs < 0 ? (ss(xs, fs, Bs), fs += Bs) : fs += Gs, xs += Bs
        }
      }
      iterChangedRanges(ss) {
        As(this, ss, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let ss = [];
        for (let ds = 0; ds < this.sections.length;) {
          let xs = this.sections[ds++],
            fs = this.sections[ds++];
          fs < 0 ? ss.push(xs, fs) : ss.push(fs, xs)
        }
        return new Ts(ss)
      }
      composeDesc(ss) {
        return this.empty ? ss : ss.empty ? this : as(this, ss)
      }
      mapDesc(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return ss.empty ? this : zs(this, ss, ds)
      }
      mapPos(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Us.Simple,
          fs = 0,
          Bs = 0;
        for (let Gs = 0; Gs < this.sections.length;) {
          let Ys = this.sections[Gs++],
            Xs = this.sections[Gs++],
            rs = fs + Ys;
          if (Xs < 0) {
            if (rs > ss) return Bs + (ss - fs);
            Bs += Ys
          } else {
            if (xs != Us.Simple && rs >= ss && (xs == Us.TrackDel && fs < ss && rs > ss || xs == Us.TrackBefore && fs < ss || xs == Us.TrackAfter && rs > ss)) return null;
            if (rs > ss || rs == ss && ds < 0 && !Ys) return ss == fs || ds < 0 ? Bs : Bs + Xs;
            Bs += Xs
          }
          fs = rs
        }
        if (ss > fs) throw new RangeError(`Position ${ss} is out of range for changeset of length ${fs}`);
        return Bs
      }
      touchesRange(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
        for (let xs = 0, fs = 0; xs < this.sections.length && fs <= ds;) {
          let Bs = fs + this.sections[xs++];
          if (this.sections[xs++] >= 0 && fs <= ds && Bs >= ss) return !(fs < ss && Bs > ds) || "cover";
          fs = Bs
        }
        return !1
      }
      toString() {
        let ss = "";
        for (let ds = 0; ds < this.sections.length;) {
          let xs = this.sections[ds++],
            fs = this.sections[ds++];
          ss += (ss ? " " : "") + xs + (fs >= 0 ? ":" + fs : "")
        }
        return ss
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(ss) {
        if (!Array.isArray(ss) || ss.length % 2 || ss.some((ss => "number" != typeof ss))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new Ts(ss)
      }
      static create(ss) {
        return new Ts(ss)
      }
    }
    class ys extends Ts {
      constructor(ss, ds) {
        super(ss), this.inserted = ds
      }
      apply(ss) {
        if (this.length != ss.length) throw new RangeError("Applying change set to a document with the wrong length");
        return As(this, ((ds, xs, fs, Bs, Gs) => ss = ss.replace(fs, fs + (xs - ds), Gs)), !1), ss
      }
      mapDesc(ss) {
        return zs(this, ss, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(ss) {
        let ds = this.sections.slice(),
          xs = [];
        for (let fs = 0, Bs = 0; fs < ds.length; fs += 2) {
          let Gs = ds[fs],
            Ys = ds[fs + 1];
          if (Ys >= 0) {
            ds[fs] = Ys, ds[fs + 1] = Gs;
            let Xs = fs >> 1;
            for (; xs.length < Xs;) xs.push(Vs.empty);
            xs.push(Gs ? ss.slice(Bs, Bs + Gs) : Vs.empty)
          }
          Bs += Gs
        }
        return new ys(ds, xs)
      }
      compose(ss) {
        return this.empty ? ss : ss.empty ? this : as(this, ss, !0)
      }
      map(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return ss.empty ? this : zs(this, ss, ds, !0)
      }
      iterChanges(ss) {
        As(this, ss, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return Ts.create(this.sections)
      }
      filter(ss) {
        let ds = [],
          xs = [],
          fs = [],
          Bs = new ls(this);
        ss: for (let Gs = 0, Ys = 0;;) {
          let Xs = Gs == ss.length ? 1e9 : ss[Gs++];
          for (; Ys < Xs || Ys == Xs && 0 == Bs.len;) {
            if (Bs.done) break ss;
            let ss = Math.min(Bs.len, Xs - Ys);
            Zs(fs, ss, -1);
            let Gs = -1 == Bs.ins ? -1 : 0 == Bs.off ? Bs.ins : 0;
            Zs(ds, ss, Gs), Gs > 0 && Cs(xs, ds, Bs.text), Bs.forward(ss), Ys += ss
          }
          let rs = ss[Gs++];
          for (; Ys < rs;) {
            if (Bs.done) break ss;
            let ss = Math.min(Bs.len, rs - Ys);
            Zs(ds, ss, -1), Zs(fs, ss, -1 == Bs.ins ? -1 : 0 == Bs.off ? Bs.ins : 0), Bs.forward(ss), Ys += ss
          }
        }
        return {
          changes: new ys(ds, xs),
          filtered: Ts.create(fs)
        }
      }
      toJSON() {
        let ss = [];
        for (let ds = 0; ds < this.sections.length; ds += 2) {
          let xs = this.sections[ds],
            fs = this.sections[ds + 1];
          fs < 0 ? ss.push(xs) : 0 == fs ? ss.push([xs]) : ss.push([xs].concat(this.inserted[ds >> 1].toJSON()))
        }
        return ss
      }
      static of (ss, ds, xs) {
        let fs = [],
          Bs = [],
          Gs = 0,
          Ys = null;

        function Xs() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !fs.length) return;
          Gs < ds && Zs(fs, ds - Gs, -1);
          let ss = new ys(fs, Bs);
          Ys = Ys ? Ys.compose(ss.map(Ys)) : ss, fs = [], Bs = [], Gs = 0
        }
        return function ss(rs) {
          if (Array.isArray(rs))
            for (let ds of rs) ss(ds);
          else if (rs instanceof ys) {
            if (rs.length != ds) throw new RangeError(`Mismatched change set length (got ${rs.length}, expected ${ds})`);
            Xs(), Ys = Ys ? Ys.compose(rs.map(Ys)) : rs
          } else {
            let {
              from: ss,
              to: Ys = ss,
              insert: Es
            } = rs;
            if (ss > Ys || ss < 0 || Ys > ds) throw new RangeError(`Invalid change range ${ss} to ${Ys} (in doc of length ${ds})`);
            let qs = Es ? "string" == typeof Es ? Vs.of(Es.split(xs || vs)) : Es : Vs.empty,
              Ns = qs.length;
            if (ss == Ys && 0 == Ns) return;
            ss < Gs && Xs(), ss > Gs && Zs(fs, ss - Gs, -1), Zs(fs, Ys - ss, Ns), Cs(Bs, fs, qs), Gs = Ys
          }
        }(ss), Xs(!Ys), Ys
      }
      static empty(ss) {
        return new ys(ss ? [ss, -1] : [], [])
      }
      static fromJSON(ss) {
        if (!Array.isArray(ss)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let ds = [],
          xs = [];
        for (let fs = 0; fs < ss.length; fs++) {
          let Bs = ss[fs];
          if ("number" == typeof Bs) ds.push(Bs, -1);
          else {
            if (!Array.isArray(Bs) || "number" != typeof Bs[0] || Bs.some(((ss, ds) => ds && "string" != typeof ss))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == Bs.length) ds.push(Bs[0], 0);
            else {
              for (; xs.length < fs;) xs.push(Vs.empty);
              xs[fs] = Vs.of(Bs.slice(1)), ds.push(Bs[0], xs[fs].length)
            }
          }
        }
        return new ys(ds, xs)
      }
      static createSet(ss, ds) {
        return new ys(ss, ds)
      }
    }

    function Zs(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == ds && xs <= 0) return;
      let Bs = ss.length - 2;
      Bs >= 0 && xs <= 0 && xs == ss[Bs + 1] ? ss[Bs] += ds : Bs >= 0 && 0 == ds && 0 == ss[Bs] ? ss[Bs + 1] += xs : fs ? (ss[Bs] += ds, ss[Bs + 1] += xs) : ss.push(ds, xs)
    }

    function Cs(ss, ds, xs) {
      if (0 == xs.length) return;
      let fs = ds.length - 2 >> 1;
      if (fs < ss.length) ss[ss.length - 1] = ss[ss.length - 1].append(xs);
      else {
        for (; ss.length < fs;) ss.push(Vs.empty);
        ss.push(xs)
      }
    }

    function As(ss, ds, xs) {
      let fs = ss.inserted;
      for (let Bs = 0, Gs = 0, Ys = 0; Ys < ss.sections.length;) {
        let Xs = ss.sections[Ys++],
          rs = ss.sections[Ys++];
        if (rs < 0) Bs += Xs, Gs += Xs;
        else {
          let Es = Bs,
            qs = Gs,
            Ns = Vs.empty;
          for (; Es += Xs, qs += rs, rs && fs && (Ns = Ns.append(fs[Ys - 2 >> 1])), !(xs || Ys == ss.sections.length || ss.sections[Ys + 1] < 0);) Xs = ss.sections[Ys++], rs = ss.sections[Ys++];
          ds(Bs, Es, Gs, qs, Ns), Bs = Es, Gs = qs
        }
      }
    }

    function zs(ss, ds, xs) {
      let fs = [],
        Bs = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        Gs = new ls(ss),
        Ys = new ls(ds),
        Xs = 0;
      for (let rs = -1;;) {
        if (++Xs > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (Gs.done && Ys.len || Ys.done && Gs.len) throw new Error("Mismatched change set lengths");
        if (-1 == Gs.ins && -1 == Ys.ins) {
          let ss = Math.min(Gs.len, Ys.len);
          Zs(fs, ss, -1), Gs.forward(ss), Ys.forward(ss)
        } else if (Ys.ins >= 0 && (Gs.ins < 0 || rs == Gs.i || 0 == Gs.off && (Ys.len < Gs.len || Ys.len == Gs.len && !xs))) {
          let ss = Ys.len;
          for (Zs(fs, Ys.ins, -1); ss;) {
            if (++Xs > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let ds = Math.min(Gs.len, ss);
            Gs.ins >= 0 && rs < Gs.i && Gs.len <= ds && (Zs(fs, 0, Gs.ins), Bs && Cs(Bs, fs, Gs.text), rs = Gs.i), Gs.forward(ds), ss -= ds
          }
          Ys.next()
        } else {
          if (!(Gs.ins >= 0)) {
            if (Gs.done && Ys.done) return Bs ? ys.createSet(fs, Bs) : Ts.create(fs);
            throw new Error("Mismatched change set lengths")
          } {
            let ss = 0,
              ds = Gs.len;
            for (; ds;) {
              if (++Xs > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == Ys.ins) {
                let xs = Math.min(ds, Ys.len);
                ss += xs, ds -= xs, Ys.forward(xs)
              } else {
                if (!(0 == Ys.ins && Ys.len < ds)) break;
                ds -= Ys.len, Ys.next()
              }
            }
            Zs(fs, ss, rs < Gs.i ? Gs.ins : 0), Bs && rs < Gs.i && Cs(Bs, fs, Gs.text), rs = Gs.i, Gs.forward(Gs.len - ds)
          }
        }
      }
    }

    function as(ss, ds) {
      let xs = [],
        fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        Bs = new ls(ss),
        Gs = new ls(ds),
        Ys = 0;
      for (let Xs = !1;;) {
        if (++Ys > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (Bs.done && Gs.done) return fs ? ys.createSet(xs, fs) : Ts.create(xs);
        if (0 == Bs.ins) Zs(xs, Bs.len, 0, Xs), Bs.next();
        else if (0 != Gs.len || Gs.done) {
          if (Bs.done || Gs.done) throw new Error("Mismatched change set lengths");
          {
            let ss = Math.min(Bs.len2, Gs.len),
              ds = xs.length;
            if (-1 == Bs.ins) {
              let ds = -1 == Gs.ins ? -1 : Gs.off ? 0 : Gs.ins;
              Zs(xs, ss, ds, Xs), fs && ds && Cs(fs, xs, Gs.text)
            } else - 1 == Gs.ins ? (Zs(xs, Bs.off ? 0 : Bs.len, ss, Xs), fs && Cs(fs, xs, Bs.textBit(ss))) : (Zs(xs, Bs.off ? 0 : Bs.len, Gs.off ? 0 : Gs.ins, Xs), fs && !Gs.off && Cs(fs, xs, Gs.text));
            Xs = (Bs.ins > ss || Gs.ins >= 0 && Gs.len > ss) && (Xs || xs.length > ds), Bs.forward2(ss), Gs.forward(ss)
          }
        } else Zs(xs, 0, Gs.ins, Xs), fs && Cs(fs, xs, Gs.text), Gs.next()
      }
    }
    class ls {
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
        } = this.set, ds = this.i - 2 >> 1;
        return ds >= ss.length ? Vs.empty : ss[ds]
      }
      textBit(ss) {
        let {
          inserted: ds
        } = this.set, xs = this.i - 2 >> 1;
        return xs >= ds.length && !ss ? Vs.empty : ds[xs].slice(this.off, null == ss ? void 0 : this.off + ss)
      }
      forward(ss) {
        ss == this.len ? this.next() : (this.len -= ss, this.off += ss)
      }
      forward2(ss) {
        -1 == this.ins ? this.forward(ss) : ss == this.ins ? this.next() : (this.ins -= ss, this.off += ss)
      }
    }
    class os {
      constructor(ss, ds, xs) {
        this.from = ss, this.to = ds, this.flags = xs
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
        let ds, xs, fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? ds = xs = ss.mapPos(this.from, fs) : (ds = ss.mapPos(this.from, 1), xs = ss.mapPos(this.to, -1)), ds == this.from && xs == this.to ? this : new os(ds, xs, this.flags)
      }
      extend(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss,
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (ss <= this.anchor && ds >= this.anchor) return ms.range(ss, ds, void 0, void 0, xs);
        let fs = Math.abs(ss - this.anchor) > Math.abs(ds - this.anchor) ? ss : ds;
        return ms.range(this.anchor, fs, void 0, void 0, xs)
      }
      eq(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == ss.anchor && this.head == ss.head && this.goalColumn == ss.goalColumn && (!ds || !this.empty || this.assoc == ss.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(ss) {
        if (!ss || "number" != typeof ss.anchor || "number" != typeof ss.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return ms.range(ss.anchor, ss.head)
      }
      static create(ss, ds, xs) {
        return new os(ss, ds, xs)
      }
    }
    class ms {
      constructor(ss, ds) {
        this.pL = ss, this.mainIndex = ds
      }
      map(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return ss.empty ? this : ms.create(this.pL.map((xs => xs.map(ss, ds))), this.mainIndex)
      }
      eq(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.pL.length != ss.pL.length || this.mainIndex != ss.mainIndex) return !1;
        for (let xs = 0; xs < this.pL.length; xs++)
          if (!this.pL[xs].eq(ss.pL[xs], ds)) return !1;
        return !0
      }
      get main() {
        return this.pL[this.mainIndex]
      }
      asSingle() {
        return 1 == this.pL.length ? this : new ms([this.main], 0)
      }
      addRange(ss) {
        let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return ms.create([ss].concat(this.pL), ds ? 0 : this.mainIndex + 1)
      }
      replaceRange(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          xs = this.pL.slice();
        return xs[ds] = ss, ms.create(xs, this.mainIndex)
      }
      toJSON() {
        return {
          pL: this.pL.map((ss => ss.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(ss) {
        if (!ss || !Array.isArray(ss.pL) || "number" != typeof ss.main || ss.main >= ss.pL.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new ms(ss.pL.map((ss => os.fromJSON(ss))), ss.main)
      }
      static single(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
        return new ms([ms.range(ss, ds)], 0)
      }
      static create(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == ss.length) throw new RangeError("A selection needs at least one range");
        for (let xs = 0, fs = 0; fs < ss.length; fs++) {
          let Bs = ss[fs];
          if (Bs.empty ? Bs.from <= xs : Bs.from < xs) return ms.normalized(ss.slice(), ds);
          xs = Bs.to
        }
        return new ms(ss, ds)
      }
      static cursor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          xs = arguments.length > 2 ? arguments[2] : void 0,
          fs = arguments.length > 3 ? arguments[3] : void 0;
        return os.create(ss, ss, (0 == ds ? 0 : ds < 0 ? 8 : 16) | (null == xs ? 7 : Math.min(6, xs)) | (null !== fs && void 0 !== fs ? fs : 16777215) << 6)
      }
      static range(ss, ds, xs, fs, Bs) {
        let Gs = (null !== xs && void 0 !== xs ? xs : 16777215) << 6 | (null == fs ? 7 : Math.min(6, fs));
        return Bs || ss == ds || (Bs = ds < ss ? 1 : -1), ds < ss ? os.create(ds, ss, 48 | Gs) : os.create(ss, ds, (Bs ? Bs < 0 ? 8 : 16 : 0) | Gs)
      }
      static normalized(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          xs = ss[ds];
        ss.sort(((ss, ds) => ss.from - ds.from)), ds = ss.indexOf(xs);
        for (let fs = 1; fs < ss.length; fs++) {
          let xs = ss[fs],
            Bs = ss[fs - 1];
          if (xs.empty ? xs.from <= Bs.to : xs.from < Bs.to) {
            let Gs = Bs.from,
              Ys = Math.max(xs.to, Bs.to);
            fs <= ds && ds--, ss.splice(--fs, 2, xs.anchor > xs.head ? ms.range(Ys, Gs) : ms.range(Gs, Ys))
          }
        }
        return new ms(ss, ds)
      }
    }

    function Is(ss, ds) {
      for (let xs of ss.pL)
        if (xs.to > ds) throw new RangeError("Selection points outside of document")
    }
    let Qs = 0;
    class ks {
      constructor(ss, ds, xs, fs, Bs) {
        this.combine = ss, this.compareInput = ds, this.compare = xs, this.isStatic = fs, this.id = Qs++, this.default = ss([]), this.extensions = "function" == typeof Bs ? Bs(this) : Bs
      }
      get reader() {
        return this
      }
      static define() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new ks(ss.combine || (ss => ss), ss.compareInput || ((ss, ds) => ss === ds), ss.compare || (ss.combine ? (ss, ds) => ss === ds : Ps), !!ss.static, ss.enables)
      }
      of(ss) {
        return new ns([], this, 0, ss)
      }
      compute(ss, ds) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new ns(ss, this, 1, ds)
      }
      computeN(ss, ds) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new ns(ss, this, 2, ds)
      }
      from(ss, ds) {
        return ds || (ds = ss => ss), this.compute([ss], (xs => ds(xs.field(ss))))
      }
    }

    function Ps(ss, ds) {
      return ss == ds || ss.length == ds.length && ss.every(((ss, xs) => ss === ds[xs]))
    }
    class ns {
      constructor(ss, ds, xs, fs) {
        this.dependencies = ss, this.facet = ds, this.type = xs, this.value = fs, this.id = Qs++
      }
      dynamicSlot(ss) {
        var ds;
        let xs = this.value,
          fs = this.facet.compareInput,
          Bs = this.id,
          Gs = ss[Bs] >> 1,
          Ys = 2 == this.type,
          Xs = !1,
          rs = !1,
          Es = [];
        for (let qs of this.dependencies) "doc" == qs ? Xs = !0 : "selection" == qs ? rs = !0 : 0 == (1 & (null !== (ds = ss[qs.id]) && void 0 !== ds ? ds : 1)) && Es.push(ss[qs.id]);
        return {
          create: ss => (ss.values[Gs] = xs(ss), 1),
          update(ss, ds) {
            if (Xs && ds.docChanged || rs && (ds.docChanged || ds.selection) || ts(ss, Es)) {
              let ds = xs(ss);
              if (Ys ? !Ms(ds, ss.values[Gs], fs) : !fs(ds, ss.values[Gs])) return ss.values[Gs] = ds, 1
            }
            return 0
          },
          reconfigure: (ss, ds) => {
            let Xs, rs = ds.config.address[Bs];
            if (null != rs) {
              let Bs = qj(ds, rs);
              if (this.dependencies.every((xs => xs instanceof ks ? ds.facet(xs) === ss.facet(xs) : !(xs instanceof sj) || ds.field(xs, !1) == ss.field(xs, !1))) || (Ys ? Ms(Xs = xs(ss), Bs, fs) : fs(Xs = xs(ss), Bs))) return ss.values[Gs] = Bs, 0
            } else Xs = xs(ss);
            return ss.values[Gs] = Xs, 1
          }
        }
      }
    }

    function Ms(ss, ds, xs) {
      if (ss.length != ds.length) return !1;
      for (let fs = 0; fs < ss.length; fs++)
        if (!xs(ss[fs], ds[fs])) return !1;
      return !0
    }

    function ts(ss, ds) {
      let xs = !1;
      for (let fs of ds) 1 & Ej(ss, fs) && (xs = !0);
      return xs
    }

    function hs(ss, ds, xs) {
      let fs = xs.map((ds => ss[ds.id])),
        Bs = xs.map((ss => ss.type)),
        Gs = fs.filter((ss => !(1 & ss))),
        Ys = ss[ds.id] >> 1;

      function Xs(ss) {
        let xs = [];
        for (let ds = 0; ds < fs.length; ds++) {
          let Gs = qj(ss, fs[ds]);
          if (2 == Bs[ds])
            for (let ss of Gs) xs.push(ss);
          else xs.push(Gs)
        }
        return ds.combine(xs)
      }
      return {
        create(ss) {
          for (let ds of fs) Ej(ss, ds);
          return ss.values[Ys] = Xs(ss), 1
        },
        update(ss, xs) {
          if (!ts(ss, Gs)) return 0;
          let fs = Xs(ss);
          return ds.compare(fs, ss.values[Ys]) ? 0 : (ss.values[Ys] = fs, 1)
        },
        reconfigure(ss, Bs) {
          let Gs = ts(ss, fs),
            rs = Bs.config.facets[ds.id],
            Es = Bs.facet(ds);
          if (rs && !Gs && Ps(xs, rs)) return ss.values[Ys] = Es, 0;
          let qs = Xs(ss);
          return ds.compare(qs, Es) ? (ss.values[Ys] = Es, 0) : (ss.values[Ys] = qs, 1)
        }
      }
    }
    const Ds = ks.define({
      static: !0
    });
    class sj {
      constructor(ss, ds, xs, fs, Bs) {
        this.id = ss, this.createF = ds, this.updateF = xs, this.compareF = fs, this.spec = Bs, this.provides = void 0
      }
      static define(ss) {
        let ds = new sj(Qs++, ss.create, ss.update, ss.compare || ((ss, ds) => ss === ds), ss);
        return ss.provide && (ds.provides = ss.provide(ds)), ds
      }
      create(ss) {
        let ds = ss.facet(Ds).find((ss => ss.field == this));
        return ((null === ds || void 0 === ds ? void 0 : ds.create) || this.createF)(ss)
      }
      slot(ss) {
        let ds = ss[this.id] >> 1;
        return {
          create: ss => (ss.values[ds] = this.create(ss), 1),
          update: (ss, xs) => {
            let fs = ss.values[ds],
              Bs = this.updateF(fs, xs);
            return this.compareF(fs, Bs) ? 0 : (ss.values[ds] = Bs, 1)
          },
          reconfigure: (ss, xs) => {
            let fs, Bs = ss.facet(Ds),
              Gs = xs.facet(Ds);
            return (fs = Bs.find((ss => ss.field == this))) && fs != Gs.find((ss => ss.field == this)) ? (ss.values[ds] = fs.create(ss), 1) : null != xs.config.address[this.id] ? (ss.values[ds] = xs.field(this), 0) : (ss.values[ds] = this.create(ss), 1)
          }
        }
      }
      init(ss) {
        return [this, Ds.of({
          field: this,
          create: ss
        })]
      }
      get extension() {
        return this
      }
    }
    const jj = 4,
      dj = 3,
      xj = 2,
      fj = 1;

    function Jj(ss) {
      return ds => new Gj(ds, ss)
    }
    const Bj = {
      highest: Jj(0),
      high: Jj(fj),
      default: Jj(xj),
      low: Jj(dj),
      lowest: Jj(jj)
    };
    class Gj {
      constructor(ss, ds) {
        this.inner = ss, this.prec = ds
      }
    }
    class Yj {
      of(ss) {
        return new Xj(this, ss)
      }
      reconfigure(ss) {
        return Yj.reconfigure.of({
          compartment: this,
          extension: ss
        })
      }
      get(ss) {
        return ss.config.compartments.get(this)
      }
    }
    class Xj {
      constructor(ss, ds) {
        this.compartment = ss, this.inner = ds
      }
    }
    class rj {
      constructor(ss, ds, xs, fs, Bs, Gs) {
        for (this.base = ss, this.compartments = ds, this.dynamicSlots = xs, this.address = fs, this.staticValues = Bs, this.facets = Gs, this.statusTemplate = []; this.statusTemplate.length < xs.length;) this.statusTemplate.push(0)
      }
      staticFacet(ss) {
        let ds = this.address[ss.id];
        return null == ds ? ss.default : this.staticValues[ds >> 1]
      }
      static resolve(ss, ds, xs) {
        let fs = [],
          Bs = Object.create(null),
          Gs = new Map;
        for (let Ns of function(ss, ds, xs) {
            let fs = [
                [],
                [],
                [],
                [],
                []
              ],
              Bs = new Map;

            function Gs(ss, Ys) {
              let Xs = Bs.get(ss);
              if (null != Xs) {
                if (Xs <= Ys) return;
                let ds = fs[Xs].indexOf(ss);
                ds > -1 && fs[Xs].splice(ds, 1), ss instanceof Xj && xs.delete(ss.compartment)
              }
              if (Bs.set(ss, Ys), Array.isArray(ss))
                for (let ds of ss) Gs(ds, Ys);
              else if (ss instanceof Xj) {
                if (xs.has(ss.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let fs = ds.get(ss.compartment) || ss.inner;
                xs.set(ss.compartment, fs), Gs(fs, Ys)
              } else if (ss instanceof Gj) Gs(ss.inner, ss.prec);
              else if (ss instanceof sj) fs[Ys].push(ss), ss.provides && Gs(ss.provides, Ys);
              else if (ss instanceof ns) fs[Ys].push(ss), ss.facet.extensions && Gs(ss.facet.extensions, xj);
              else {
                let ds = ss.extension;
                if (!ds) throw new Error(`Unrecognized extension value in extension set (${ss}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                Gs(ds, Ys)
              }
            }
            return Gs(ss, xj), fs.reduce(((ss, ds) => ss.concat(ds)))
          }(ss, ds, Gs)) Ns instanceof sj ? fs.push(Ns) : (Bs[Ns.facet.id] || (Bs[Ns.facet.id] = [])).push(Ns);
        let Ys = Object.create(null),
          Xs = [],
          rs = [];
        for (let Ns of fs) Ys[Ns.id] = rs.length << 1, rs.push((ss => Ns.slot(ss)));
        let Es = null === xs || void 0 === xs ? void 0 : xs.config.facets;
        for (let Ns in Bs) {
          let ss = Bs[Ns],
            ds = ss[0].facet,
            fs = Es && Es[Ns] || [];
          if (ss.every((ss => 0 == ss.type)))
            if (Ys[ds.id] = Xs.length << 1 | 1, Ps(fs, ss)) Xs.push(xs.facet(ds));
            else {
              let fs = ds.combine(ss.map((ss => ss.value)));
              Xs.push(xs && ds.compare(fs, xs.facet(ds)) ? xs.facet(ds) : fs)
            }
          else {
            for (let ds of ss) 0 == ds.type ? (Ys[ds.id] = Xs.length << 1 | 1, Xs.push(ds.value)) : (Ys[ds.id] = rs.length << 1, rs.push((ss => ds.dynamicSlot(ss))));
            Ys[ds.id] = rs.length << 1, rs.push((xs => hs(xs, ds, ss)))
          }
        }
        let qs = rs.map((ss => ss(Ys)));
        return new rj(ss, Gs, qs, Ys, Xs, Bs)
      }
    }

    function Ej(ss, ds) {
      if (1 & ds) return 2;
      let xs = ds >> 1,
        fs = ss.status[xs];
      if (4 == fs) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & fs) return fs;
      ss.status[xs] = 4;
      let Bs = ss.computeSlot(ss, ss.config.dynamicSlots[xs]);
      return ss.status[xs] = 2 | Bs
    }

    function qj(ss, ds) {
      return 1 & ds ? ss.config.staticValues[ds >> 1] : ss.values[ds >> 1]
    }
    const Nj = ks.define(),
      Kj = ks.define({
        combine: ss => ss.some((ss => ss)),
        static: !0
      }),
      wj = ks.define({
        combine: ss => ss.length ? ss[0] : void 0,
        static: !0
      }),
      Lj = ks.define(),
      Vj = ks.define(),
      Fj = ks.define(),
      ij = ks.define({
        combine: ss => !!ss.length && ss[0]
      });
    class Oj {
      constructor(ss, ds) {
        this.type = ss, this.value = ds
      }
      static define() {
        return new pj
      }
    }
    class pj {
      of(ss) {
        return new Oj(this, ss)
      }
    }
    class uj {
      constructor(ss) {
        this.map = ss
      }
      of(ss) {
        return new gj(this, ss)
      }
    }
    class gj {
      constructor(ss, ds) {
        this.type = ss, this.value = ds
      }
      map(ss) {
        let ds = this.type.map(this.value, ss);
        return void 0 === ds ? void 0 : ds == this.value ? this : new gj(this.type, ds)
      }
      is(ss) {
        return this.type == ss
      }
      static define() {
        return new uj((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (ss => ss))
      }
      static mapEffects(ss, ds) {
        if (!ss.length) return ss;
        let xs = [];
        for (let fs of ss) {
          let ss = fs.map(ds);
          ss && xs.push(ss)
        }
        return xs
      }
    }
    gj.reconfigure = gj.define(), gj.appendConfig = gj.define();
    class ej {
      constructor(ss, ds, xs, fs, Bs, Gs) {
        this.startState = ss, this.changes = ds, this.selection = xs, this.effects = fs, this.annotations = Bs, this.scrollIntoView = Gs, this._doc = null, this._state = null, xs && Is(xs, ds.newLength), Bs.some((ss => ss.type == ej.time)) || (this.annotations = Bs.concat(ej.time.of(Date.now())))
      }
      static create(ss, ds, xs, fs, Bs, Gs) {
        return new ej(ss, ds, xs, fs, Bs, Gs)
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
        for (let ds of this.annotations)
          if (ds.type == ss) return ds.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(ss) {
        let ds = this.annotation(ej.userEvent);
        return !(!ds || !(ds == ss || ds.length > ss.length && ds.slice(0, ss.length) == ss && "." == ds[ss.length]))
      }
    }

    function Rj(ss, ds) {
      let xs = [];
      for (let fs = 0, Bs = 0;;) {
        let Gs, Ys;
        if (fs < ss.length && (Bs == ds.length || ds[Bs] >= ss[fs])) Gs = ss[fs++], Ys = ss[fs++];
        else {
          if (!(Bs < ds.length)) return xs;
          Gs = ds[Bs++], Ys = ds[Bs++]
        }!xs.length || xs[xs.length - 1] < Gs ? xs.push(Gs, Ys) : xs[xs.length - 1] < Ys && (xs[xs.length - 1] = Ys)
      }
    }

    function Sj(ss, ds, xs) {
      var fs;
      let Bs, Gs, Ys;
      return xs ? (Bs = ds.changes, Gs = ys.empty(ds.changes.length), Ys = ss.changes.compose(ds.changes)) : (Bs = ds.changes.map(ss.changes), Gs = ss.changes.mapDesc(ds.changes, !0), Ys = ss.changes.compose(Bs)), {
        changes: Ys,
        selection: ds.selection ? ds.selection.map(Gs) : null === (fs = ss.selection) || void 0 === fs ? void 0 : fs.map(Bs),
        effects: gj.mapEffects(ss.effects, Bs).concat(gj.mapEffects(ds.effects, Gs)),
        annotations: ss.annotations.length ? ss.annotations.concat(ds.annotations) : ds.annotations,
        scrollIntoView: ss.scrollIntoView || ds.scrollIntoView
      }
    }

    function bj(ss, ds, xs) {
      let fs = ds.selection,
        Bs = Hj(ds.annotations);
      return ds.userEvent && (Bs = Bs.concat(ej.userEvent.of(ds.userEvent))), {
        changes: ds.changes instanceof ys ? ds.changes : ys.of(ds.changes || [], xs, ss.facet(wj)),
        selection: fs && (fs instanceof ms ? fs : ms.single(fs.anchor, fs.head)),
        effects: Hj(ds.effects),
        annotations: Bs,
        scrollIntoView: !!ds.scrollIntoView
      }
    }

    function Wj(ss, ds, xs) {
      let fs = bj(ss, ds.length ? ds[0] : {}, ss.doc.length);
      ds.length && !1 === ds[0].filter && (xs = !1);
      for (let Gs = 1; Gs < ds.length; Gs++) {
        !1 === ds[Gs].filter && (xs = !1);
        let Bs = !!ds[Gs].sequential;
        fs = Sj(fs, bj(ss, ds[Gs], Bs ? fs.changes.newLength : ss.doc.length), Bs)
      }
      let Bs = ej.create(ss, fs.changes, fs.selection, fs.effects, fs.annotations, fs.scrollIntoView);
      return function(ss) {
        let ds = ss.startState,
          xs = ds.facet(Fj),
          fs = ss;
        for (let Bs = xs.length - 1; Bs >= 0; Bs--) {
          let Gs = xs[Bs](ss);
          Gs && Object.keys(Gs).length && (fs = Sj(fs, bj(ds, Gs, ss.changes.newLength), !0))
        }
        return fs == ss ? ss : ej.create(ds, ss.changes, ss.selection, fs.effects, fs.annotations, fs.scrollIntoView)
      }(xs ? function(ss) {
        let ds = ss.startState,
          xs = !0;
        for (let Bs of ds.facet(Lj)) {
          let ds = Bs(ss);
          if (!1 === ds) {
            xs = !1;
            break
          }
          Array.isArray(ds) && (xs = !0 === xs ? ds : Rj(xs, ds))
        }
        if (!0 !== xs) {
          let fs, Bs;
          if (!1 === xs) Bs = ss.changes.invertedDesc, fs = ys.empty(ds.doc.length);
          else {
            let ds = ss.changes.filter(xs);
            fs = ds.changes, Bs = ds.filtered.mapDesc(ds.changes).invertedDesc
          }
          ss = ej.create(ds, fs, ss.selection && ss.selection.map(Bs), gj.mapEffects(ss.effects, Bs), ss.annotations, ss.scrollIntoView)
        }
        let fs = ds.facet(Vj);
        for (let Bs = fs.length - 1; Bs >= 0; Bs--) {
          let xs = fs[Bs](ss);
          ss = xs instanceof ej ? xs : Array.isArray(xs) && 1 == xs.length && xs[0] instanceof ej ? xs[0] : Wj(ds, Hj(xs), !1)
        }
        return ss
      }(Bs) : Bs)
    }
    ej.time = Oj.define(), ej.userEvent = Oj.define(), ej.addToHistory = Oj.define(), ej.remote = Oj.define();
    const cj = [];

    function Hj(ss) {
      return null == ss ? cj : Array.isArray(ss) ? ss : [ss]
    }
    var vj = function(ss) {
      return ss[ss.Word = 0] = "Word", ss[ss.Space = 1] = "Space", ss[ss.Other = 2] = "Other", ss
    }(vj || (vj = {}));
    const Uj = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let Tj;
    try {
      Tj = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (fd) {}

    function yj(ss) {
      return ds => {
        if (!/\S/.test(ds)) return vj.Space;
        if (function(ss) {
            if (Tj) return Tj.test(ss);
            for (let ds = 0; ds < ss.length; ds++) {
              let xs = ss[ds];
              if (/\w/.test(xs) || xs > "\x80" && (xs.toUpperCase() != xs.toLowerCase() || Uj.test(xs))) return !0
            }
            return !1
          }(ds)) return vj.Word;
        for (let xs = 0; xs < ss.length; xs++)
          if (ds.indexOf(ss[xs]) > -1) return vj.Word;
        return vj.Other
      }
    }
    class Zj {
      constructor(ss, ds, xs, fs, Bs, Gs) {
        this.config = ss, this.doc = ds, this.selection = xs, this.values = fs, this.status = ss.statusTemplate.slice(), this.computeSlot = Bs, Gs && (Gs._state = this);
        for (let Ys = 0; Ys < this.config.dynamicSlots.length; Ys++) Ej(this, Ys << 1);
        this.computeSlot = null
      }
      field(ss) {
        let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          xs = this.config.address[ss.id];
        if (null != xs) return Ej(this, xs), qj(this, xs);
        if (ds) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
        return Wj(this, ds, !0)
      }
      applyTransaction(ss) {
        let ds, xs = this.config,
          {
            base: fs,
            compartments: Bs
          } = xs;
        for (let Ys of ss.effects) Ys.is(Yj.reconfigure) ? (xs && (Bs = new Map, xs.compartments.forEach(((ss, ds) => Bs.set(ds, ss))), xs = null), Bs.set(Ys.value.compartment, Ys.value.extension)) : Ys.is(gj.reconfigure) ? (xs = null, fs = Ys.value) : Ys.is(gj.appendConfig) && (xs = null, fs = Hj(fs).concat(Ys.value));
        if (xs) ds = ss.startState.values.slice();
        else {
          xs = rj.resolve(fs, Bs, this), ds = new Zj(xs, this.doc, this.selection, xs.dynamicSlots.map((() => null)), ((ss, ds) => ds.reconfigure(ss, this)), null).values
        }
        let Gs = ss.startState.facet(Kj) ? ss.newSelection : ss.newSelection.asSingle();
        new Zj(xs, ss.newDoc, Gs, ds, ((ds, xs) => xs.update(ds, ss)), ss)
      }
      replaceSelection(ss) {
        return "string" == typeof ss && (ss = this.toText(ss)), this.changeByRange((ds => ({
          changes: {
            from: ds.from,
            to: ds.to,
            insert: ss
          },
          range: ms.cursor(ds.from + ss.length)
        })))
      }
      changeByRange(ss) {
        let ds = this.selection,
          xs = ss(ds.pL[0]),
          fs = this.changes(xs.changes),
          Bs = [xs.range],
          Gs = Hj(xs.effects);
        for (let Ys = 1; Ys < ds.pL.length; Ys++) {
          let xs = ss(ds.pL[Ys]),
            Xs = this.changes(xs.changes),
            rs = Xs.map(fs);
          for (let ss = 0; ss < Ys; ss++) Bs[ss] = Bs[ss].map(rs);
          let Es = fs.mapDesc(Xs, !0);
          Bs.push(xs.range.map(Es)), fs = fs.compose(rs), Gs = gj.mapEffects(Gs, rs).concat(gj.mapEffects(Hj(xs.effects), Es))
        }
        return {
          changes: fs,
          selection: ms.create(Bs, ds.mainIndex),
          effects: Gs
        }
      }
      changes() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return ss instanceof ys ? ss : ys.of(ss, this.doc.length, this.facet(Zj.lineSeparator))
      }
      toText(ss) {
        return Vs.of(ss.split(this.facet(Zj.lineSeparator) || vs))
      }
      sliceDoc() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(ss, ds, this.lineBreak)
      }
      facet(ss) {
        let ds = this.config.address[ss.id];
        return null == ds ? ss.default : (Ej(this, ds), qj(this, ds))
      }
      toJSON(ss) {
        let ds = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (ss)
          for (let xs in ss) {
            let fs = ss[xs];
            fs instanceof sj && null != this.config.address[fs.id] && (ds[xs] = fs.spec.toJSON(this.field(ss[xs]), this))
          }
        return ds
      }
      static fromJSON(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          xs = arguments.length > 2 ? arguments[2] : void 0;
        if (!ss || "string" != typeof ss.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let fs = [];
        if (xs)
          for (let Bs in xs)
            if (Object.prototype.hasOwnProperty.call(ss, Bs)) {
              let ds = xs[Bs],
                Gs = ss[Bs];
              fs.push(ds.init((ss => ds.spec.fromJSON(Gs, ss))))
            } return Zj.create({
          doc: ss.doc,
          selection: ms.fromJSON(ss.selection),
          extensions: ds.extensions ? fs.concat([ds.extensions]) : fs
        })
      }
      static create() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          ds = rj.resolve(ss.extensions || [], new Map),
          xs = ss.doc instanceof Vs ? ss.doc : Vs.of((ss.doc || "").split(ds.staticFacet(Zj.lineSeparator) || vs)),
          fs = ss.selection ? ss.selection instanceof ms ? ss.selection : ms.single(ss.selection.anchor, ss.selection.head) : ms.single(0);
        return Is(fs, xs.length), ds.staticFacet(Kj) || (fs = fs.asSingle()), new Zj(ds, xs, fs, ds.dynamicSlots.map((() => null)), ((ss, ds) => ds.create(ss)), null)
      }
      get tabSize() {
        return this.facet(Zj.tabSize)
      }
      get lineBreak() {
        return this.facet(Zj.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(ij)
      }
      phrase(ss) {
        for (var ds = arguments.length, xs = new Array(ds > 1 ? ds - 1 : 0), fs = 1; fs < ds; fs++) xs[fs - 1] = arguments[fs];
        for (let Bs of this.facet(Zj.phrases))
          if (Object.prototype.hasOwnProperty.call(Bs, ss)) {
            ss = Bs[ss];
            break
          } return xs.length && (ss = ss.replace(/\$(\$|\d*)/g, ((ss, ds) => {
          if ("$" == ds) return "$";
          let fs = +(ds || 1);
          return !fs || fs > xs.length ? ss : xs[fs - 1]
        }))), ss
      }
      languageDataAt(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          fs = [];
        for (let Bs of this.facet(Nj))
          for (let Gs of Bs(this, ds, xs)) Object.prototype.hasOwnProperty.call(Gs, ss) && fs.push(Gs[ss]);
        return fs
      }
      charCategorizer(ss) {
        let ds = this.languageDataAt("wordChars", ss);
        return yj(ds.length ? ds[0] : "")
      }
      wordAt(ss) {
        let {
          text: ds,
          from: xs,
          length: fs
        } = this.doc.lineAt(ss), Bs = this.charCategorizer(ss), Gs = ss - xs, Ys = ss - xs;
        for (; Gs > 0;) {
          let ss = bs(ds, Gs, !1);
          if (Bs(ds.slice(ss, Gs)) != vj.Word) break;
          Gs = ss
        }
        for (; Ys < fs;) {
          let ss = bs(ds, Ys);
          if (Bs(ds.slice(Ys, ss)) != vj.Word) break;
          Ys = ss
        }
        return Gs == Ys ? null : ms.range(Gs + xs, Ys + xs)
      }
    }

    function Cj(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        fs = {};
      for (let Bs of ss)
        for (let ss of Object.keys(Bs)) {
          let ds = Bs[ss],
            Gs = fs[ss];
          if (void 0 === Gs) fs[ss] = ds;
          else if (Gs === ds || void 0 === ds);
          else {
            if (!Object.hasOwnProperty.call(xs, ss)) throw new Error("Config merge conflict for field " + ss);
            fs[ss] = xs[ss](Gs, ds)
          }
        }
      for (let Bs in ds) void 0 === fs[Bs] && (fs[Bs] = ds[Bs]);
      return fs
    }
    Zj.allowMultipleSelections = Kj, Zj.tabSize = ks.define({
      combine: ss => ss.length ? ss[0] : 4
    }), Zj.lineSeparator = wj, Zj.readOnly = ij, Zj.phrases = ks.define({
      compare(ss, ds) {
        let xs = Object.keys(ss),
          fs = Object.keys(ds);
        return xs.length == fs.length && xs.every((xs => ss[xs] == ds[xs]))
      }
    }), Zj.languageData = Nj, Zj.changeFilter = Lj, Zj.transactionFilter = Vj, Zj.transactionExtender = Fj, Yj.reconfigure = gj.define();
    class Aj {
      eq(ss) {
        return this == ss
      }
      range(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
        return aj.create(ss, ds, this)
      }
    }

    function zj(ss, ds) {
      return ss == ds || ss.constructor == ds.constructor && ss.eq(ds)
    }
    Aj.prototype.startSide = Aj.prototype.endSide = 0, Aj.prototype.point = !1, Aj.prototype.mapMode = Us.TrackDel;
    class aj {
      constructor(ss, ds, xs) {
        this.from = ss, this.to = ds, this.value = xs
      }
      static create(ss, ds, xs) {
        return new aj(ss, ds, xs)
      }
    }

    function lj(ss, ds) {
      return ss.from - ds.from || ss.value.startSide - ds.value.startSide
    }
    class oj {
      constructor(ss, ds, xs, fs) {
        this.from = ss, this.to = ds, this.value = xs, this.wrs = fs
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Bs = xs ? this.to : this.from;
        for (let Gs = fs, Ys = Bs.length;;) {
          if (Gs == Ys) return Gs;
          let fs = Gs + Ys >> 1,
            Xs = Bs[fs] - ss || (xs ? this.value[fs].endSide : this.value[fs].startSide) - ds;
          if (fs == Gs) return Xs >= 0 ? Gs : Ys;
          Xs >= 0 ? Ys = fs : Gs = fs + 1
        }
      }
      between(ss, ds, xs, fs) {
        for (let Bs = this.findIndex(ds, -1e9, !0), Gs = this.findIndex(xs, 1e9, !1, Bs); Bs < Gs; Bs++)
          if (!1 === fs(this.from[Bs] + ss, this.to[Bs] + ss, this.value[Bs])) return !1
      }
      map(ss, ds) {
        let xs = [],
          fs = [],
          Bs = [],
          Gs = -1,
          Ys = -1;
        for (let Xs = 0; Xs < this.value.length; Xs++) {
          let rs, Es, qs = this.value[Xs],
            Ns = this.from[Xs] + ss,
            Ks = this.to[Xs] + ss;
          if (Ns == Ks) {
            let ss = ds.mapPos(Ns, qs.startSide, qs.mapMode);
            if (null == ss) continue;
            if (rs = Es = ss, qs.startSide != qs.endSide && (Es = ds.mapPos(Ns, qs.endSide), Es < rs)) continue
          } else if (rs = ds.mapPos(Ns, qs.startSide), Es = ds.mapPos(Ks, qs.endSide), rs > Es || rs == Es && qs.startSide > 0 && qs.endSide <= 0) continue;
          (Es - rs || qs.endSide - qs.startSide) < 0 || (Gs < 0 && (Gs = rs), qs.point && (Ys = Math.max(Ys, Es - rs)), xs.push(qs), fs.push(rs - Gs), Bs.push(Es - Gs))
        }
        return {
          mapped: xs.length ? new oj(fs, Bs, xs, Ys) : null,
          pos: Gs
        }
      }
    }
    class mj {
      constructor(ss, ds, xs, fs) {
        this.chunkPos = ss, this.chunk = ds, this.nextLayer = xs, this.wrs = fs
      }
      static create(ss, ds, xs, fs) {
        return new mj(ss, ds, xs, fs)
      }
      get length() {
        let ss = this.chunk.length - 1;
        return ss < 0 ? 0 : Math.max(this.chunkEnd(ss), this.nextLayer.length)
      }
      get size() {
        if (this.cE) return 0;
        let ss = this.nextLayer.size;
        for (let ds of this.chunk) ss += ds.value.length;
        return ss
      }
      chunkEnd(ss) {
        return this.chunkPos[ss] + this.chunk[ss].length
      }
      update(ss) {
        let {
          add: ds = [],
          sort: xs = !1,
          filterFrom: fs = 0,
          filterTo: Bs = this.length
        } = ss, Gs = ss.filter;
        if (0 == ds.length && !Gs) return this;
        if (xs && (ds = ds.slice().sort(lj)), this.cE) return ds.length ? mj.of(ds) : this;
        let Ys = new kj(this, null, -1).goto(0),
          Xs = 0,
          rs = [],
          Es = new Ij;
        for (; Ys.value || Xs < ds.length;)
          if (Xs < ds.length && (Ys.from - ds[Xs].from || Ys.startSide - ds[Xs].value.startSide) >= 0) {
            let ss = ds[Xs++];
            Es.addInner(ss.from, ss.to, ss.value) || rs.push(ss)
          } else 1 == Ys.rangeIndex && Ys.chunkIndex < this.chunk.length && (Xs == ds.length || this.chunkEnd(Ys.chunkIndex) < ds[Xs].from) && (!Gs || fs > this.chunkEnd(Ys.chunkIndex) || Bs < this.chunkPos[Ys.chunkIndex]) && Es.addChunk(this.chunkPos[Ys.chunkIndex], this.chunk[Ys.chunkIndex]) ? Ys.nextChunk() : ((!Gs || fs > Ys.to || Bs < Ys.from || Gs(Ys.from, Ys.to, Ys.value)) && (Es.addInner(Ys.from, Ys.to, Ys.value) || rs.push(aj.create(Ys.from, Ys.to, Ys.value))), Ys.next());
        return Es.finishInner(this.nextLayer.cE && !rs.length ? mj.empty : this.nextLayer.update({
          add: rs,
          filter: Gs,
          filterFrom: fs,
          filterTo: Bs
        }))
      }
      map(ss) {
        if (ss.empty || this.cE) return this;
        let ds = [],
          xs = [],
          fs = -1;
        for (let Gs = 0; Gs < this.chunk.length; Gs++) {
          let Bs = this.chunkPos[Gs],
            Ys = this.chunk[Gs],
            Xs = ss.touchesRange(Bs, Bs + Ys.length);
          if (!1 === Xs) fs = Math.max(fs, Ys.wrs), ds.push(Ys), xs.push(ss.mapPos(Bs));
          else if (!0 === Xs) {
            let {
              mapped: Gs,
              pos: Xs
            } = Ys.map(Bs, ss);
            Gs && (fs = Math.max(fs, Gs.wrs), ds.push(Gs), xs.push(Xs))
          }
        }
        let Bs = this.nextLayer.map(ss);
        return 0 == ds.length ? Bs : new mj(xs, ds, Bs || mj.empty, fs)
      }
      between(ss, ds, xs) {
        if (!this.cE) {
          for (let fs = 0; fs < this.chunk.length; fs++) {
            let Bs = this.chunkPos[fs],
              Gs = this.chunk[fs];
            if (ds >= Bs && ss <= Bs + Gs.length && !1 === Gs.between(Bs, ss - Bs, ds - Bs, xs)) return
          }
          this.nextLayer.between(ss, ds, xs)
        }
      }
      iter() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return Pj.from([this]).goto(ss)
      }
      get cE() {
        return this.nextLayer == this
      }
      static iter(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Pj.from(ss).goto(ds)
      }
      static compare(ss, ds, xs, fs) {
        let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          Gs = ss.filter((ss => ss.wrs > 0 || !ss.cE && ss.wrs >= Bs)),
          Ys = ds.filter((ss => ss.wrs > 0 || !ss.cE && ss.wrs >= Bs)),
          Xs = Qj(Gs, Ys, xs),
          rs = new Mj(Gs, Xs, Bs),
          Es = new Mj(Ys, Xs, Bs);
        xs.iterGaps(((ss, ds, xs) => tj(rs, ss, Es, ds, xs, fs))), xs.empty && 0 == xs.length && tj(rs, 0, Es, 0, 0, fs)
      }
      static eq(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          fs = arguments.length > 3 ? arguments[3] : void 0;
        null == fs && (fs = 999999999);
        let Bs = ss.filter((ss => !ss.cE && ds.indexOf(ss) < 0)),
          Gs = ds.filter((ds => !ds.cE && ss.indexOf(ds) < 0));
        if (Bs.length != Gs.length) return !1;
        if (!Bs.length) return !0;
        let Ys = Qj(Bs, Gs),
          Xs = new Mj(Bs, Ys, 0).goto(xs),
          rs = new Mj(Gs, Ys, 0).goto(xs);
        for (;;) {
          if (Xs.to != rs.to || !hj(Xs.active, rs.active) || Xs.point && (!rs.point || !zj(Xs.point, rs.point))) return !1;
          if (Xs.to > fs) return !0;
          Xs.next(), rs.next()
        }
      }
      static spans(ss, ds, xs, fs) {
        let Bs = new Mj(ss, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(ds),
          Gs = ds,
          Ys = Bs.openStart;
        for (;;) {
          let ss = Math.min(Bs.to, xs);
          if (Bs.point) {
            let xs = Bs.activeForPoint(Bs.to),
              Xs = Bs.pointFrom < ds ? xs.length + 1 : Bs.point.startSide < 0 ? xs.length : Math.min(xs.length, Ys);
            fs.point(Gs, ss, Bs.point, xs, Xs, Bs.pointRank), Ys = Math.min(Bs.openEnd(ss), xs.length)
          } else ss > Gs && (fs.span(Gs, ss, Bs.active, Ys), Ys = Bs.openEnd(ss));
          if (Bs.to > xs) return Ys + (Bs.point && Bs.to > xs ? 1 : 0);
          Gs = Bs.to, Bs.next()
        }
      }
      static of (ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          xs = new Ij;
        for (let fs of ss instanceof aj ? [ss] : ds ? function(ss) {
            if (ss.length > 1)
              for (let ds = ss[0], xs = 1; xs < ss.length; xs++) {
                let fs = ss[xs];
                if (lj(ds, fs) > 0) return ss.slice().sort(lj);
                ds = fs
              }
            return ss
          }(ss) : ss) xs.add(fs.from, fs.to, fs.value);
        return xs.finish()
      }
      static join(ss) {
        if (!ss.length) return mj.empty;
        let ds = ss[ss.length - 1];
        for (let xs = ss.length - 2; xs >= 0; xs--)
          for (let fs = ss[xs]; fs != mj.empty; fs = fs.nextLayer) ds = new mj(fs.chunkPos, fs.chunk, ds, Math.max(fs.wrs, ds.wrs));
        return ds
      }
    }
    mj.empty = new mj([], [], null, -1), mj.empty.nextLayer = mj.empty;
    class Ij {
      finishChunk(ss) {
        this.chunks.push(new oj(this.from, this.to, this.value, this.wrs)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.wrs), this.wrs = -1, ss && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.wrs = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(ss, ds, xs) {
        this.addInner(ss, ds, xs) || (this.nextLayer || (this.nextLayer = new Ij)).add(ss, ds, xs)
      }
      addInner(ss, ds, xs) {
        let fs = ss - this.lastTo || xs.startSide - this.last.endSide;
        if (fs <= 0 && (ss - this.lastFrom || xs.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(fs < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = ss), this.from.push(ss - this.chunkStart), this.to.push(ds - this.chunkStart), this.last = xs, this.lastFrom = ss, this.lastTo = ds, this.value.push(xs), xs.point && (this.wrs = Math.max(this.wrs, ds - ss)), !0)
      }
      addChunk(ss, ds) {
        if ((ss - this.lastTo || ds.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, ds.wrs), this.chunks.push(ds), this.chunkPos.push(ss);
        let xs = ds.value.length - 1;
        return this.last = ds.value[xs], this.lastFrom = ds.from[xs] + ss, this.lastTo = ds.to[xs] + ss, !0
      }
      finish() {
        return this.finishInner(mj.empty)
      }
      finishInner(ss) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return ss;
        let ds = mj.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(ss) : ss, this.setMaxPoint);
        return this.from = null, ds
      }
    }

    function Qj(ss, ds, xs) {
      let fs = new Map;
      for (let Gs of ss)
        for (let ss = 0; ss < Gs.chunk.length; ss++) Gs.chunk[ss].wrs <= 0 && fs.set(Gs.chunk[ss], Gs.chunkPos[ss]);
      let Bs = new Set;
      for (let Gs of ds)
        for (let ss = 0; ss < Gs.chunk.length; ss++) {
          let ds = fs.get(Gs.chunk[ss]);
          null == ds || (xs ? xs.mapPos(ds) : ds) != Gs.chunkPos[ss] || (null === xs || void 0 === xs ? void 0 : xs.touchesRange(ds, ds + Gs.chunk[ss].length)) || Bs.add(Gs.chunk[ss])
        }
      return Bs
    }
    class kj {
      constructor(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = ss, this.skip = ds, this.Lrs = xs, this.rank = fs
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(ss, ds, !1), this
      }
      gotoInner(ss, ds, xs) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let ds = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(ds) || this.layer.chunkEnd(this.chunkIndex) < ss || ds.wrs < this.Lrs)) break;
          this.chunkIndex++, xs = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let fs = this.layer.chunk[this.chunkIndex].findIndex(ss - this.layer.chunkPos[this.chunkIndex], ds, !0);
          (!xs || this.rangeIndex < fs) && this.setRangeIndex(fs)
        }
        this.next()
      }
      forward(ss, ds) {
        (this.to - ss || this.endSide - ds) < 0 && this.gotoInner(ss, ds, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let ss = this.layer.chunkPos[this.chunkIndex],
              ds = this.layer.chunk[this.chunkIndex],
              xs = ss + ds.from[this.rangeIndex];
            if (this.from = xs, this.to = ss + ds.to[this.rangeIndex], this.value = ds.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.Lrs < 0 || this.value.point && this.to - this.from >= this.Lrs) break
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
    class Pj {
      constructor(ss) {
        this.heap = ss
      }
      static from(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          fs = [];
        for (let Bs = 0; Bs < ss.length; Bs++)
          for (let Gs = ss[Bs]; !Gs.cE; Gs = Gs.nextLayer) Gs.wrs >= xs && fs.push(new kj(Gs, ds, xs, Bs));
        return 1 == fs.length ? fs[0] : new Pj(fs)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let xs of this.heap) xs.goto(ss, ds);
        for (let xs = this.heap.length >> 1; xs >= 0; xs--) nj(this.heap, xs);
        return this.next(), this
      }
      forward(ss, ds) {
        for (let xs of this.heap) xs.forward(ss, ds);
        for (let xs = this.heap.length >> 1; xs >= 0; xs--) nj(this.heap, xs);
        (this.to - ss || this.value.endSide - ds) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let ss = this.heap[0];
          this.from = ss.from, this.to = ss.to, this.value = ss.value, this.rank = ss.rank, ss.value && ss.next(), nj(this.heap, 0)
        }
      }
    }

    function nj(ss, ds) {
      for (let xs = ss[ds];;) {
        let fs = 1 + (ds << 1);
        if (fs >= ss.length) break;
        let Bs = ss[fs];
        if (fs + 1 < ss.length && Bs.compare(ss[fs + 1]) >= 0 && (Bs = ss[fs + 1], fs++), xs.compare(Bs) < 0) break;
        ss[fs] = xs, ss[ds] = Bs, ds = fs
      }
    }
    class Mj {
      constructor(ss, ds, xs) {
        this.Lrs = xs, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = Pj.from(ss, ds, xs)
      }
      goto(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(ss, ds), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = ss, this.endSide = ds, this.openStart = -1, this.next(), this
      }
      forward(ss, ds) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - ss || this.active[this.minActive].endSide - ds) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(ss, ds)
      }
      removeActive(ss) {
        Dj(this.active, ss), Dj(this.activeTo, ss), Dj(this.activeRank, ss), this.minActive = jd(this.active, this.activeTo)
      }
      addActive(ss) {
        let ds = 0,
          {
            value: xs,
            to: fs,
            rank: Bs
          } = this.cursor;
        for (; ds < this.activeRank.length && (Bs - this.activeRank[ds] || fs - this.activeTo[ds]) > 0;) ds++;
        sd(this.active, ds, xs), sd(this.activeTo, ds, fs), sd(this.activeRank, ds, Bs), ss && sd(ss, ds, this.cursor.from), this.minActive = jd(this.active, this.activeTo)
      }
      next() {
        let ss = this.to,
          ds = this.point;
        this.point = null;
        let xs = this.openStart < 0 ? [] : null;
        for (;;) {
          let fs = this.minActive;
          if (fs > -1 && (this.activeTo[fs] - this.cursor.from || this.active[fs].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[fs] > ss) {
              this.to = this.activeTo[fs], this.endSide = this.active[fs].endSide;
              break
            }
            this.removeActive(fs), xs && Dj(xs, fs)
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
                if (!(ds && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = ss, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = ss.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(xs), this.cursor.next()
            }
          }
        }
        if (xs) {
          this.openStart = 0;
          for (let ds = xs.length - 1; ds >= 0 && xs[ds] < ss; ds--) this.openStart++
        }
      }
      activeForPoint(ss) {
        if (!this.active.length) return this.active;
        let ds = [];
        for (let xs = this.active.length - 1; xs >= 0 && !(this.activeRank[xs] < this.pointRank); xs--)(this.activeTo[xs] > ss || this.activeTo[xs] == ss && this.active[xs].endSide >= this.point.endSide) && ds.push(this.active[xs]);
        return ds.reverse()
      }
      openEnd(ss) {
        let ds = 0;
        for (let xs = this.activeTo.length - 1; xs >= 0 && this.activeTo[xs] > ss; xs--) ds++;
        return ds
      }
    }

    function tj(ss, ds, xs, fs, Bs, Gs) {
      ss.goto(ds), xs.goto(fs);
      let Ys = fs + Bs,
        Xs = fs,
        rs = fs - ds,
        Es = !!Gs.boundChange;
      for (let qs = !1;;) {
        let ds = ss.to + rs - xs.to,
          fs = ds || ss.endSide - xs.endSide,
          Bs = fs < 0 ? ss.to + rs : xs.to,
          Ns = Math.min(Bs, Ys);
        if (ss.point || xs.point ? (ss.point && xs.point && zj(ss.point, xs.point) && hj(ss.activeForPoint(ss.to), xs.activeForPoint(xs.to)) || Gs.comparePoint(Xs, Ns, ss.point, xs.point), qs = !1) : (qs && Gs.boundChange(Xs), Ns > Xs && !hj(ss.active, xs.active) && Gs.compareRange(Xs, Ns, ss.active, xs.active), Es && Ns < Ys && (ds || ss.openEnd(Bs) != xs.openEnd(Bs)) && (qs = !0)), Bs > Ys) break;
        Xs = Bs, fs <= 0 && ss.next(), fs >= 0 && xs.next()
      }
    }

    function hj(ss, ds) {
      if (ss.length != ds.length) return !1;
      for (let xs = 0; xs < ss.length; xs++)
        if (ss[xs] != ds[xs] && !zj(ss[xs], ds[xs])) return !1;
      return !0
    }

    function Dj(ss, ds) {
      for (let xs = ds, fs = ss.length - 1; xs < fs; xs++) ss[xs] = ss[xs + 1];
      ss.pop()
    }

    function sd(ss, ds, xs) {
      for (let fs = ss.length - 1; fs >= ds; fs--) ss[fs + 1] = ss[fs];
      ss[ds] = xs
    }

    function jd(ss, ds) {
      let xs = -1,
        fs = 1e9;
      for (let Bs = 0; Bs < ds.length; Bs++)(ds[Bs] - fs || ss[Bs].endSide - ss[xs].endSide) < 0 && (xs = Bs, fs = ds[Bs]);
      return xs
    }

    function dd(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ss.length,
        fs = 0;
      for (let Bs = 0; Bs < xs && Bs < ss.length;) 9 == ss.charCodeAt(Bs) ? (fs += ds - fs % ds, Bs++) : (fs++, Bs = bs(ss, Bs));
      return fs
    }

    function xd(ss, ds, xs, fs) {
      for (let Bs = 0, Gs = 0;;) {
        if (Gs >= ds) return Bs;
        if (Bs == ss.length) break;
        Gs += 9 == ss.charCodeAt(Bs) ? xs - Gs % xs : 1, Bs = bs(ss, Bs)
      }
      return !0 === fs ? -1 : ss.length
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);