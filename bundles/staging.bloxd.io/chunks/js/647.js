export const id = 647;
export const ids = [647];
export const modules = {
  56034: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => AC,
      f: () => bs,
      ChangeSet: () => cs,
      g: () => bC,
      j: () => is,
      m: () => LC,
      q: () => Qs,
      s: () => Bs,
      v: () => PC,
      y: () => ZC,
      w: () => QC,
      z: () => UC,
      C: () => nC,
      D: () => sC,
      H: () => Hs,
      J: () => vC,
      L: () => Vs,
      P: () => as,
      T: () => gC,
      V: () => tt,
      X: () => ls,
      $: () => kt,
      db: () => Gs
    });
    let ks = [],
      os = [];

    function Es(ss) {
      if (ss < 768) return !1;
      for (let Cs = 0, ts = ks.length;;) {
        let Es = Cs + ts >> 1;
        if (ss < ks[Es]) ts = Es;
        else {
          if (!(ss >= os[Es])) return !0;
          Cs = Es + 1
        }
        if (Cs == ts) return !1
      }
    }

    function Ps(ss) {
      return ss >= 127462 && ss <= 127487
    }(() => {
      let ss = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((ss => ss ? parseInt(ss, 36) : 1));
      for (let Cs = 0, ts = 0; Cs < ss.length; Cs++)(Cs % 2 ? os : ks).push(ts += ss[Cs])
    })();
    const Os = 8205;

    function zs(ss, Cs) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? hs : ps)(ss, Cs, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function hs(ss, Cs, ts) {
      if (Cs == ss.length) return Cs;
      Cs && Ds(ss.charCodeAt(Cs)) && qs(ss.charCodeAt(Cs - 1)) && Cs--;
      let ks = xs(ss, Cs);
      for (Cs += fs(ks); Cs < ss.length;) {
        let os = xs(ss, Cs);
        if (ks == Os || os == Os || ts && Es(os)) Cs += fs(os), ks = os;
        else {
          if (!Ps(os)) break;
          {
            let ts = 0,
              ks = Cs - 2;
            for (; ks >= 0 && Ps(xs(ss, ks));) ts++, ks -= 2;
            if (ts % 2 == 0) break;
            Cs += 2
          }
        }
      }
      return Cs
    }

    function ps(ss, Cs, ts) {
      for (; Cs > 0;) {
        let ks = hs(ss, Cs - 2, ts);
        if (ks < Cs) return ks;
        Cs--
      }
      return 0
    }

    function xs(ss, Cs) {
      let ts = ss.charCodeAt(Cs);
      if (!qs(ts) || Cs + 1 == ss.length) return ts;
      let ks = ss.charCodeAt(Cs + 1);
      return Ds(ks) ? ks - 56320 + (ts - 55296 << 10) + 65536 : ts
    }

    function Ds(ss) {
      return ss >= 56320 && ss < 57344
    }

    function qs(ss) {
      return ss >= 55296 && ss < 56320
    }

    function fs(ss) {
      return ss < 65536 ? 1 : 2
    }
    class Hs {
      lineAt(ss) {
        if (ss < 0 || ss > this.length) throw new RangeError(`Invalid position ${ss} in document of length ${this.length}`);
        return this.lineInner(ss, !1, 1, 0)
      }
      line(ss) {
        if (ss < 1 || ss > this.lines) throw new RangeError(`Invalid line number ${ss} in ${this.lines}-line document`);
        return this.lineInner(ss, !0, 1, 0)
      }
      replace(ss, Cs, ts) {
        [ss, Cs] = vs(this, ss, Cs);
        let ks = [];
        return this.decompose(0, ss, ks, 2), ts.length && ts.decompose(0, ts.length, ks, 3), this.decompose(Cs, this.length, ks, 1), Ms.from(ks, this.length - (Cs - ss) + ts.length)
      }
      append(ss) {
        return this.replace(this.length, this.length, ss)
      }
      slice(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [ss, Cs] = vs(this, ss, Cs);
        let ts = [];
        return this.decompose(ss, Cs, ts, 0), Ms.from(ts, Cs - ss)
      }
      eq(ss) {
        if (ss == this) return !0;
        if (ss.length != this.length || ss.lines != this.lines) return !1;
        let Cs = this.scanIdentical(ss, 1),
          ts = this.length - this.scanIdentical(ss, -1),
          ks = new As(this),
          os = new As(ss);
        for (let Es = Cs, Ps = Cs;;) {
          if (ks.next(Es), os.next(Es), Es = 0, ks.lineBreak != os.lineBreak || ks.done != os.done || ks.value != os.value) return !1;
          if (Ps += ks.value.length, ks.done || Ps >= ts) return !0
        }
      }
      iter() {
        return new As(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new Ss(this, ss, Cs)
      }
      iterLines(ss, Cs) {
        let ts;
        if (null == ss) ts = this.iter();
        else {
          null == Cs && (Cs = this.lines + 1);
          let ks = this.line(ss).from;
          ts = this.iterRange(ks, Math.max(ks, Cs == this.lines + 1 ? this.length : Cs <= 1 ? 0 : this.line(Cs - 1).to))
        }
        return new us(ts)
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
        return 1 != ss.length || ss[0] ? ss.length <= 32 ? new Ts(ss) : Ms.from(Ts.split(ss, [])) : Hs.empty
      }
    }
    class Ts extends Hs {
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(ss) {
          let Cs = -1;
          for (let ts of ss) Cs += ts.length + 1;
          return Cs
        }(ss);
        super(), this.text = ss, this.length = Cs
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(ss, Cs, ts, ks) {
        for (let os = 0;; os++) {
          let Es = this.text[os],
            Ps = ks + Es.length;
          if ((Cs ? ts : Ps) >= ss) return new ns(ks, Ps, ts, Es);
          ks = Ps + 1, ts++
        }
      }
      decompose(ss, Cs, ts, ks) {
        let os = ss <= 0 && Cs >= this.length ? this : new Ts(Xs(this.text, ss, Cs), Math.min(Cs, this.length) - Math.max(0, ss));
        if (1 & ks) {
          let ss = ts.pop(),
            Cs = ws(os.text, ss.text.slice(), 0, os.length);
          if (Cs.length <= 32) ts.push(new Ts(Cs, ss.length + os.length));
          else {
            let ss = Cs.length >> 1;
            ts.push(new Ts(Cs.slice(0, ss)), new Ts(Cs.slice(ss)))
          }
        } else ts.push(os)
      }
      replace(ss, Cs, ts) {
        if (!(ts instanceof Ts)) return super.replace(ss, Cs, ts);
        [ss, Cs] = vs(this, ss, Cs);
        let ks = ws(this.text, ws(ts.text, Xs(this.text, 0, ss)), Cs),
          os = this.length + ts.length - (Cs - ss);
        return ks.length <= 32 ? new Ts(ks, os) : Ms.from(Ts.split(ks, []), os)
      }
      sliceString(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [ss, Cs] = vs(this, ss, Cs);
        let ks = "";
        for (let os = 0, Es = 0; os <= Cs && Es < this.text.length; Es++) {
          let Ps = this.text[Es],
            Os = os + Ps.length;
          os > ss && Es && (ks += ts), ss < Os && Cs > os && (ks += Ps.slice(Math.max(0, ss - os), Cs - os)), os = Os + 1
        }
        return ks
      }
      flatten(ss) {
        for (let Cs of this.text) ss.push(Cs)
      }
      scanIdentical() {
        return 0
      }
      static split(ss, Cs) {
        let ts = [],
          ks = -1;
        for (let os of ss) ts.push(os), ks += os.length + 1, 32 == ts.length && (Cs.push(new Ts(ts, ks)), ts = [], ks = -1);
        return ks > -1 && Cs.push(new Ts(ts, ks)), Cs
      }
    }
    class Ms extends Hs {
      constructor(ss, Cs) {
        super(), this.children = ss, this.length = Cs, this.lines = 0;
        for (let ts of ss) this.lines += ts.lines
      }
      lineInner(ss, Cs, ts, ks) {
        for (let os = 0;; os++) {
          let Es = this.children[os],
            Ps = ks + Es.length,
            Os = ts + Es.lines - 1;
          if ((Cs ? Os : Ps) >= ss) return Es.lineInner(ss, Cs, ts, ks);
          ks = Ps + 1, ts = Os + 1
        }
      }
      decompose(ss, Cs, ts, ks) {
        for (let os = 0, Es = 0; Es <= Cs && os < this.children.length; os++) {
          let Ps = this.children[os],
            Os = Es + Ps.length;
          if (ss <= Os && Cs >= Es) {
            let os = ks & ((Es <= ss ? 1 : 0) | (Os >= Cs ? 2 : 0));
            Es >= ss && Os <= Cs && !os ? ts.push(Ps) : Ps.decompose(ss - Es, Cs - Es, ts, os)
          }
          Es = Os + 1
        }
      }
      replace(ss, Cs, ts) {
        if ([ss, Cs] = vs(this, ss, Cs), ts.lines < this.lines)
          for (let ks = 0, os = 0; ks < this.children.length; ks++) {
            let Es = this.children[ks],
              Ps = os + Es.length;
            if (ss >= os && Cs <= Ps) {
              let Os = Es.replace(ss - os, Cs - os, ts),
                zs = this.lines - Es.lines + Os.lines;
              if (Os.lines < zs >> 4 && Os.lines > zs >> 6) {
                let os = this.children.slice();
                return os[ks] = Os, new Ms(os, this.length - (Cs - ss) + ts.length)
              }
              return super.replace(os, Ps, Os)
            }
            os = Ps + 1
          }
        return super.replace(ss, Cs, ts)
      }
      sliceString(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [ss, Cs] = vs(this, ss, Cs);
        let ks = "";
        for (let os = 0, Es = 0; os < this.children.length && Es <= Cs; os++) {
          let Ps = this.children[os],
            Os = Es + Ps.length;
          Es > ss && os && (ks += ts), ss < Os && Cs > Es && (ks += Ps.sliceString(ss - Es, Cs - Es, ts)), Es = Os + 1
        }
        return ks
      }
      flatten(ss) {
        for (let Cs of this.children) Cs.flatten(ss)
      }
      scanIdentical(ss, Cs) {
        if (!(ss instanceof Ms)) return 0;
        let ts = 0,
          [ks, os, Es, Ps] = Cs > 0 ? [0, 0, this.children.length, ss.children.length] : [this.children.length - 1, ss.children.length - 1, -1, -1];
        for (;; ks += Cs, os += Cs) {
          if (ks == Es || os == Ps) return ts;
          let Os = this.children[ks],
            zs = ss.children[os];
          if (Os != zs) return ts + Os.scanIdentical(zs, Cs);
          ts += Os.length + 1
        }
      }
      static from(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss.reduce(((ss, Cs) => ss + Cs.length + 1), -1),
          ts = 0;
        for (let Ds of ss) ts += Ds.lines;
        if (ts < 32) {
          let ts = [];
          for (let Cs of ss) Cs.flatten(ts);
          return new Ts(ts, Cs)
        }
        let ks = Math.max(32, ts >> 5),
          os = ks << 1,
          Es = ks >> 1,
          Ps = [],
          Os = 0,
          zs = -1,
          hs = [];

        function ps(ss) {
          let Cs;
          if (ss.lines > os && ss instanceof Ms)
            for (let ts of ss.children) ps(ts);
          else ss.lines > Es && (Os > Es || !Os) ? (xs(), Ps.push(ss)) : ss instanceof Ts && Os && (Cs = hs[hs.length - 1]) instanceof Ts && ss.lines + Cs.lines <= 32 ? (Os += ss.lines, zs += ss.length + 1, hs[hs.length - 1] = new Ts(Cs.text.concat(ss.text), Cs.length + 1 + ss.length)) : (Os + ss.lines > ks && xs(), Os += ss.lines, zs += ss.length + 1, hs.push(ss))
        }

        function xs() {
          0 != Os && (Ps.push(1 == hs.length ? hs[0] : Ms.from(hs, zs)), zs = -1, Os = hs.length = 0)
        }
        for (let Ds of ss) ps(Ds);
        return xs(), 1 == Ps.length ? Ps[0] : new Ms(Ps, Cs)
      }
    }

    function ws(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let os = 0, Es = 0, Ps = !0; Es < ss.length && os <= ks; Es++) {
        let Os = ss[Es],
          zs = os + Os.length;
        zs >= ts && (zs > ks && (Os = Os.slice(0, ks - os)), os < ts && (Os = Os.slice(ts - os)), Ps ? (Cs[Cs.length - 1] += Os, Ps = !1) : Cs.push(Os)), os = zs + 1
      }
      return Cs
    }

    function Xs(ss, Cs, ts) {
      return ws(ss, [""], Cs, ts)
    }
    Hs.empty = new Ts([""], 0);
    class As {
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = Cs, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [ss], this.offsets = [Cs > 0 ? 1 : (ss instanceof Ts ? ss.text.length : ss.children.length) << 1]
      }
      nextInner(ss, Cs) {
        for (this.done = this.lineBreak = !1;;) {
          let ts = this.nodes.length - 1,
            ks = this.nodes[ts],
            os = this.offsets[ts],
            Es = os >> 1,
            Ps = ks instanceof Ts ? ks.text.length : ks.children.length;
          if (Es == (Cs > 0 ? Ps : 0)) {
            if (0 == ts) return this.done = !0, this.value = "", this;
            Cs > 0 && this.offsets[ts - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & os) == (Cs > 0 ? 0 : 1)) {
            if (this.offsets[ts] += Cs, 0 == ss) return this.lineBreak = !0, this.value = "\n", this;
            ss--
          } else if (ks instanceof Ts) {
            let os = ks.text[Es + (Cs < 0 ? -1 : 0)];
            if (this.offsets[ts] += Cs, os.length > Math.max(0, ss)) return this.value = 0 == ss ? os : Cs > 0 ? os.slice(ss) : os.slice(0, os.length - ss), this;
            ss -= os.length
          } else {
            let os = ks.children[Es + (Cs < 0 ? -1 : 0)];
            ss > os.length ? (ss -= os.length, this.offsets[ts] += Cs) : (Cs < 0 && this.offsets[ts]--, this.nodes.push(os), this.offsets.push(Cs > 0 ? 1 : (os instanceof Ts ? os.text.length : os.children.length) << 1))
          }
        }
      }
      next() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return ss < 0 && (this.nextInner(-ss, -this.dir), ss = this.value.length), this.nextInner(ss, this.dir)
      }
    }
    class Ss {
      constructor(ss, Cs, ts) {
        this.value = "", this.done = !1, this.cursor = new As(ss, Cs > ts ? -1 : 1), this.pos = Cs > ts ? ss.length : 0, this.from = Math.min(Cs, ts), this.to = Math.max(Cs, ts)
      }
      nextInner(ss, Cs) {
        if (Cs < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        ss += Math.max(0, Cs < 0 ? this.pos - this.to : this.from - this.pos);
        let ts = Cs < 0 ? this.pos - this.from : this.to - this.pos;
        ss > ts && (ss = ts), ts -= ss;
        let {
          value: ks
        } = this.cursor.next(ss);
        return this.pos += (ks.length + ss) * Cs, this.value = ks.length <= ts ? ks : Cs < 0 ? ks.slice(ks.length - ts) : ks.slice(0, ts), this.done = !this.value, this
      }
      next() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return ss < 0 ? ss = Math.max(ss, this.from - this.pos) : ss > 0 && (ss = Math.min(ss, this.to - this.pos)), this.nextInner(ss, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class us {
      constructor(ss) {
        this.inner = ss, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: Cs,
            lineBreak: ts,
            value: ks
          } = this.inner.next(ss);
        return Cs && this.afterBreak ? (this.value = "", this.afterBreak = !1) : Cs ? (this.done = !0, this.value = "") : ts ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = ks, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (Hs.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, As.prototype[Symbol.iterator] = Ss.prototype[Symbol.iterator] = us.prototype[Symbol.iterator] = function() {
      return this
    });
    class ns {
      constructor(ss, Cs, ts, ks) {
        this.from = ss, this.to = Cs, this.number = ts, this.text = ks
      }
      get length() {
        return this.to - this.from
      }
    }

    function vs(ss, Cs, ts) {
      return [Cs = Math.max(0, Math.min(ss.length, Cs)), Math.max(Cs, Math.min(ss.length, ts))]
    }

    function ls(ss, Cs) {
      return zs(ss, Cs, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function Vs(ss, Cs) {
      let ts = ss.charCodeAt(Cs);
      if (!((ks = ts) >= 55296 && ks < 56320) || Cs + 1 == ss.length) return ts;
      var ks;
      let os = ss.charCodeAt(Cs + 1);
      return function(ss) {
        return ss >= 56320 && ss < 57344
      }(os) ? os - 56320 + (ts - 55296 << 10) + 65536 : ts
    }

    function Gs(ss) {
      return ss <= 65535 ? String.fromCharCode(ss) : (ss -= 65536, String.fromCharCode(55296 + (ss >> 10), 56320 + (1023 & ss)))
    }

    function as(ss) {
      return ss < 65536 ? 1 : 2
    }
    const Fs = /\r\n?|\n/;
    var Bs = function(ss) {
      return ss[ss.Simple = 0] = "Simple", ss[ss.TrackDel = 1] = "TrackDel", ss[ss.TrackBefore = 2] = "TrackBefore", ss[ss.TrackAfter = 3] = "TrackAfter", ss
    }(Bs || (Bs = {}));
    class bs {
      constructor(ss) {
        this.sections = ss
      }
      get length() {
        let ss = 0;
        for (let Cs = 0; Cs < this.sections.length; Cs += 2) ss += this.sections[Cs];
        return ss
      }
      get newLength() {
        let ss = 0;
        for (let Cs = 0; Cs < this.sections.length; Cs += 2) {
          let ts = this.sections[Cs + 1];
          ss += ts < 0 ? this.sections[Cs] : ts
        }
        return ss
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(ss) {
        for (let Cs = 0, ts = 0, ks = 0; Cs < this.sections.length;) {
          let os = this.sections[Cs++],
            Es = this.sections[Cs++];
          Es < 0 ? (ss(ts, ks, os), ks += os) : ks += Es, ts += os
        }
      }
      iterChangedRanges(ss) {
        Ls(this, ss, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let ss = [];
        for (let Cs = 0; Cs < this.sections.length;) {
          let ts = this.sections[Cs++],
            ks = this.sections[Cs++];
          ks < 0 ? ss.push(ts, ks) : ss.push(ks, ts)
        }
        return new bs(ss)
      }
      composeDesc(ss) {
        return this.empty ? ss : ss.empty ? this : Us(this, ss)
      }
      mapDesc(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return ss.empty ? this : gs(this, ss, Cs)
      }
      mapPos(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Bs.Simple,
          ks = 0,
          os = 0;
        for (let Es = 0; Es < this.sections.length;) {
          let Ps = this.sections[Es++],
            Os = this.sections[Es++],
            zs = ks + Ps;
          if (Os < 0) {
            if (zs > ss) return os + (ss - ks);
            os += Ps
          } else {
            if (ts != Bs.Simple && zs >= ss && (ts == Bs.TrackDel && ks < ss && zs > ss || ts == Bs.TrackBefore && ks < ss || ts == Bs.TrackAfter && zs > ss)) return null;
            if (zs > ss || zs == ss && Cs < 0 && !Ps) return ss == ks || Cs < 0 ? os : os + Os;
            os += Os
          }
          ks = zs
        }
        if (ss > ks) throw new RangeError(`Position ${ss} is out of range for changeset of length ${ks}`);
        return os
      }
      touchesRange(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
        for (let ts = 0, ks = 0; ts < this.sections.length && ks <= Cs;) {
          let os = ks + this.sections[ts++];
          if (this.sections[ts++] >= 0 && ks <= Cs && os >= ss) return !(ks < ss && os > Cs) || "cover";
          ks = os
        }
        return !1
      }
      toString() {
        let ss = "";
        for (let Cs = 0; Cs < this.sections.length;) {
          let ts = this.sections[Cs++],
            ks = this.sections[Cs++];
          ss += (ss ? " " : "") + ts + (ks >= 0 ? ":" + ks : "")
        }
        return ss
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(ss) {
        if (!Array.isArray(ss) || ss.length % 2 || ss.some((ss => "number" != typeof ss))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new bs(ss)
      }
      static create(ss) {
        return new bs(ss)
      }
    }
    class cs extends bs {
      constructor(ss, Cs) {
        super(ss), this.inserted = Cs
      }
      apply(ss) {
        if (this.length != ss.length) throw new RangeError("Applying change set to a document with the wrong length");
        return Ls(this, ((Cs, ts, ks, os, Es) => ss = ss.replace(ks, ks + (ts - Cs), Es)), !1), ss
      }
      mapDesc(ss) {
        return gs(this, ss, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(ss) {
        let Cs = this.sections.slice(),
          ts = [];
        for (let ks = 0, os = 0; ks < Cs.length; ks += 2) {
          let Es = Cs[ks],
            Ps = Cs[ks + 1];
          if (Ps >= 0) {
            Cs[ks] = Ps, Cs[ks + 1] = Es;
            let Os = ks >> 1;
            for (; ts.length < Os;) ts.push(Hs.empty);
            ts.push(Es ? ss.slice(os, os + Es) : Hs.empty)
          }
          os += Es
        }
        return new cs(Cs, ts)
      }
      compose(ss) {
        return this.empty ? ss : ss.empty ? this : Us(this, ss, !0)
      }
      map(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return ss.empty ? this : gs(this, ss, Cs, !0)
      }
      iterChanges(ss) {
        Ls(this, ss, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return bs.create(this.sections)
      }
      filter(ss) {
        let Cs = [],
          ts = [],
          ks = [],
          os = new ys(this);
        ss: for (let Es = 0, Ps = 0;;) {
          let Os = Es == ss.length ? 1e9 : ss[Es++];
          for (; Ps < Os || Ps == Os && 0 == os.len;) {
            if (os.done) break ss;
            let ss = Math.min(os.len, Os - Ps);
            Ks(ks, ss, -1);
            let Es = -1 == os.ins ? -1 : 0 == os.off ? os.ins : 0;
            Ks(Cs, ss, Es), Es > 0 && Rs(ts, Cs, os.text), os.forward(ss), Ps += ss
          }
          let zs = ss[Es++];
          for (; Ps < zs;) {
            if (os.done) break ss;
            let ss = Math.min(os.len, zs - Ps);
            Ks(Cs, ss, -1), Ks(ks, ss, -1 == os.ins ? -1 : 0 == os.off ? os.ins : 0), os.forward(ss), Ps += ss
          }
        }
        return {
          changes: new cs(Cs, ts),
          filtered: bs.create(ks)
        }
      }
      toJSON() {
        let ss = [];
        for (let Cs = 0; Cs < this.sections.length; Cs += 2) {
          let ts = this.sections[Cs],
            ks = this.sections[Cs + 1];
          ks < 0 ? ss.push(ts) : 0 == ks ? ss.push([ts]) : ss.push([ts].concat(this.inserted[Cs >> 1].toJSON()))
        }
        return ss
      }
      static of (ss, Cs, ts) {
        let ks = [],
          os = [],
          Es = 0,
          Ps = null;

        function Os() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !ks.length) return;
          Es < Cs && Ks(ks, Cs - Es, -1);
          let ss = new cs(ks, os);
          Ps = Ps ? Ps.compose(ss.map(Ps)) : ss, ks = [], os = [], Es = 0
        }
        return function ss(zs) {
          if (Array.isArray(zs))
            for (let Cs of zs) ss(Cs);
          else if (zs instanceof cs) {
            if (zs.length != Cs) throw new RangeError(`Mismatched change set length (got ${zs.length}, expected ${Cs})`);
            Os(), Ps = Ps ? Ps.compose(zs.map(Ps)) : zs
          } else {
            let {
              from: ss,
              to: Ps = ss,
              insert: hs
            } = zs;
            if (ss > Ps || ss < 0 || Ps > Cs) throw new RangeError(`Invalid change range ${ss} to ${Ps} (in doc of length ${Cs})`);
            let ps = hs ? "string" == typeof hs ? Hs.of(hs.split(ts || Fs)) : hs : Hs.empty,
              xs = ps.length;
            if (ss == Ps && 0 == xs) return;
            ss < Es && Os(), ss > Es && Ks(ks, ss - Es, -1), Ks(ks, Ps - ss, xs), Rs(os, ks, ps), Es = Ps
          }
        }(ss), Os(!Ps), Ps
      }
      static empty(ss) {
        return new cs(ss ? [ss, -1] : [], [])
      }
      static fromJSON(ss) {
        if (!Array.isArray(ss)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let Cs = [],
          ts = [];
        for (let ks = 0; ks < ss.length; ks++) {
          let os = ss[ks];
          if ("number" == typeof os) Cs.push(os, -1);
          else {
            if (!Array.isArray(os) || "number" != typeof os[0] || os.some(((ss, Cs) => Cs && "string" != typeof ss))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == os.length) Cs.push(os[0], 0);
            else {
              for (; ts.length < ks;) ts.push(Hs.empty);
              ts[ks] = Hs.of(os.slice(1)), Cs.push(os[0], ts[ks].length)
            }
          }
        }
        return new cs(Cs, ts)
      }
      static createSet(ss, Cs) {
        return new cs(ss, Cs)
      }
    }

    function Ks(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == Cs && ts <= 0) return;
      let os = ss.length - 2;
      os >= 0 && ts <= 0 && ts == ss[os + 1] ? ss[os] += Cs : os >= 0 && 0 == Cs && 0 == ss[os] ? ss[os + 1] += ts : ks ? (ss[os] += Cs, ss[os + 1] += ts) : ss.push(Cs, ts)
    }

    function Rs(ss, Cs, ts) {
      if (0 == ts.length) return;
      let ks = Cs.length - 2 >> 1;
      if (ks < ss.length) ss[ss.length - 1] = ss[ss.length - 1].append(ts);
      else {
        for (; ss.length < ks;) ss.push(Hs.empty);
        ss.push(ts)
      }
    }

    function Ls(ss, Cs, ts) {
      let ks = ss.inserted;
      for (let os = 0, Es = 0, Ps = 0; Ps < ss.sections.length;) {
        let Os = ss.sections[Ps++],
          zs = ss.sections[Ps++];
        if (zs < 0) os += Os, Es += Os;
        else {
          let hs = os,
            ps = Es,
            xs = Hs.empty;
          for (; hs += Os, ps += zs, zs && ks && (xs = xs.append(ks[Ps - 2 >> 1])), !(ts || Ps == ss.sections.length || ss.sections[Ps + 1] < 0);) Os = ss.sections[Ps++], zs = ss.sections[Ps++];
          Cs(os, hs, Es, ps, xs), os = hs, Es = ps
        }
      }
    }

    function gs(ss, Cs, ts) {
      let ks = [],
        os = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        Es = new ys(ss),
        Ps = new ys(Cs),
        Os = 0;
      for (let zs = -1;;) {
        if (++Os > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (Es.done && Ps.len || Ps.done && Es.len) throw new Error("Mismatched change set lengths");
        if (-1 == Es.ins && -1 == Ps.ins) {
          let ss = Math.min(Es.len, Ps.len);
          Ks(ks, ss, -1), Es.forward(ss), Ps.forward(ss)
        } else if (Ps.ins >= 0 && (Es.ins < 0 || zs == Es.i || 0 == Es.off && (Ps.len < Es.len || Ps.len == Es.len && !ts))) {
          let ss = Ps.len;
          for (Ks(ks, Ps.ins, -1); ss;) {
            if (++Os > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let Cs = Math.min(Es.len, ss);
            Es.ins >= 0 && zs < Es.i && Es.len <= Cs && (Ks(ks, 0, Es.ins), os && Rs(os, ks, Es.text), zs = Es.i), Es.forward(Cs), ss -= Cs
          }
          Ps.next()
        } else {
          if (!(Es.ins >= 0)) {
            if (Es.done && Ps.done) return os ? cs.createSet(ks, os) : bs.create(ks);
            throw new Error("Mismatched change set lengths")
          } {
            let ss = 0,
              Cs = Es.len;
            for (; Cs;) {
              if (++Os > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == Ps.ins) {
                let ts = Math.min(Cs, Ps.len);
                ss += ts, Cs -= ts, Ps.forward(ts)
              } else {
                if (!(0 == Ps.ins && Ps.len < Cs)) break;
                Cs -= Ps.len, Ps.next()
              }
            }
            Ks(ks, ss, zs < Es.i ? Es.ins : 0), os && zs < Es.i && Rs(os, ks, Es.text), zs = Es.i, Es.forward(Es.len - Cs)
          }
        }
      }
    }

    function Us(ss, Cs) {
      let ts = [],
        ks = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        os = new ys(ss),
        Es = new ys(Cs),
        Ps = 0;
      for (let Os = !1;;) {
        if (++Ps > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (os.done && Es.done) return ks ? cs.createSet(ts, ks) : bs.create(ts);
        if (0 == os.ins) Ks(ts, os.len, 0, Os), os.next();
        else if (0 != Es.len || Es.done) {
          if (os.done || Es.done) throw new Error("Mismatched change set lengths");
          {
            let ss = Math.min(os.len2, Es.len),
              Cs = ts.length;
            if (-1 == os.ins) {
              let Cs = -1 == Es.ins ? -1 : Es.off ? 0 : Es.ins;
              Ks(ts, ss, Cs, Os), ks && Cs && Rs(ks, ts, Es.text)
            } else - 1 == Es.ins ? (Ks(ts, os.off ? 0 : os.len, ss, Os), ks && Rs(ks, ts, os.textBit(ss))) : (Ks(ts, os.off ? 0 : os.len, Es.off ? 0 : Es.ins, Os), ks && !Es.off && Rs(ks, ts, Es.text));
            Os = (os.ins > ss || Es.ins >= 0 && Es.len > ss) && (Os || ts.length > Cs), os.forward2(ss), Es.forward(ss)
          }
        } else Ks(ts, 0, Es.ins, Os), ks && Rs(ks, ts, Es.text), Es.next()
      }
    }
    class ys {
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
        } = this.set, Cs = this.i - 2 >> 1;
        return Cs >= ss.length ? Hs.empty : ss[Cs]
      }
      textBit(ss) {
        let {
          inserted: Cs
        } = this.set, ts = this.i - 2 >> 1;
        return ts >= Cs.length && !ss ? Hs.empty : Cs[ts].slice(this.off, null == ss ? void 0 : this.off + ss)
      }
      forward(ss) {
        ss == this.len ? this.next() : (this.len -= ss, this.off += ss)
      }
      forward2(ss) {
        -1 == this.ins ? this.forward(ss) : ss == this.ins ? this.next() : (this.ins -= ss, this.off += ss)
      }
    }
    class Ws {
      constructor(ss, Cs, ts) {
        this.from = ss, this.to = Cs, this.flags = ts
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
        let Cs, ts, ks = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? Cs = ts = ss.mapPos(this.from, ks) : (Cs = ss.mapPos(this.from, 1), ts = ss.mapPos(this.to, -1)), Cs == this.from && ts == this.to ? this : new Ws(Cs, ts, this.flags)
      }
      extend(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss,
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (ss <= this.anchor && Cs >= this.anchor) return is.range(ss, Cs, void 0, void 0, ts);
        let ks = Math.abs(ss - this.anchor) > Math.abs(Cs - this.anchor) ? ss : Cs;
        return is.range(this.anchor, ks, void 0, void 0, ts)
      }
      eq(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == ss.anchor && this.head == ss.head && this.goalColumn == ss.goalColumn && (!Cs || !this.empty || this.assoc == ss.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(ss) {
        if (!ss || "number" != typeof ss.anchor || "number" != typeof ss.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return is.range(ss.anchor, ss.head)
      }
      static create(ss, Cs, ts) {
        return new Ws(ss, Cs, ts)
      }
    }
    class is {
      constructor(ss, Cs) {
        this.LT = ss, this.mainIndex = Cs
      }
      map(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return ss.empty ? this : is.create(this.LT.map((ts => ts.map(ss, Cs))), this.mainIndex)
      }
      eq(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.LT.length != ss.LT.length || this.mainIndex != ss.mainIndex) return !1;
        for (let ts = 0; ts < this.LT.length; ts++)
          if (!this.LT[ts].eq(ss.LT[ts], Cs)) return !1;
        return !0
      }
      get main() {
        return this.LT[this.mainIndex]
      }
      asSingle() {
        return 1 == this.LT.length ? this : new is([this.main], 0)
      }
      addRange(ss) {
        let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return is.create([ss].concat(this.LT), Cs ? 0 : this.mainIndex + 1)
      }
      replaceRange(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          ts = this.LT.slice();
        return ts[Cs] = ss, is.create(ts, this.mainIndex)
      }
      toJSON() {
        return {
          LT: this.LT.map((ss => ss.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(ss) {
        if (!ss || !Array.isArray(ss.LT) || "number" != typeof ss.main || ss.main >= ss.LT.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new is(ss.LT.map((ss => Ws.fromJSON(ss))), ss.main)
      }
      static single(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
        return new is([is.range(ss, Cs)], 0)
      }
      static create(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == ss.length) throw new RangeError("A selection needs at least one range");
        for (let ts = 0, ks = 0; ks < ss.length; ks++) {
          let os = ss[ks];
          if (os.empty ? os.from <= ts : os.from < ts) return is.normalized(ss.slice(), Cs);
          ts = os.to
        }
        return new is(ss, Cs)
      }
      static cursor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ts = arguments.length > 2 ? arguments[2] : void 0,
          ks = arguments.length > 3 ? arguments[3] : void 0;
        return Ws.create(ss, ss, (0 == Cs ? 0 : Cs < 0 ? 8 : 16) | (null == ts ? 7 : Math.min(6, ts)) | (null !== ks && void 0 !== ks ? ks : 16777215) << 6)
      }
      static range(ss, Cs, ts, ks, os) {
        let Es = (null !== ts && void 0 !== ts ? ts : 16777215) << 6 | (null == ks ? 7 : Math.min(6, ks));
        return os || ss == Cs || (os = Cs < ss ? 1 : -1), Cs < ss ? Ws.create(Cs, ss, 48 | Es) : Ws.create(ss, Cs, (os ? os < 0 ? 8 : 16 : 0) | Es)
      }
      static normalized(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ts = ss[Cs];
        ss.sort(((ss, Cs) => ss.from - Cs.from)), Cs = ss.indexOf(ts);
        for (let ks = 1; ks < ss.length; ks++) {
          let ts = ss[ks],
            os = ss[ks - 1];
          if (ts.empty ? ts.from <= os.to : ts.from < os.to) {
            let Es = os.from,
              Ps = Math.max(ts.to, os.to);
            ks <= Cs && Cs--, ss.splice(--ks, 2, ts.anchor > ts.head ? is.range(Ps, Es) : is.range(Es, Ps))
          }
        }
        return new is(ss, Cs)
      }
    }

    function rs(ss, Cs) {
      for (let ts of ss.LT)
        if (ts.to > Cs) throw new RangeError("Selection points outside of document")
    }
    let Zs = 0;
    class Qs {
      constructor(ss, Cs, ts, ks, os) {
        this.combine = ss, this.compareInput = Cs, this.compare = ts, this.isStatic = ks, this.id = Zs++, this.default = ss([]), this.extensions = "function" == typeof os ? os(this) : os
      }
      get reader() {
        return this
      }
      static define() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new Qs(ss.combine || (ss => ss), ss.compareInput || ((ss, Cs) => ss === Cs), ss.compare || (ss.combine ? (ss, Cs) => ss === Cs : Is), !!ss.static, ss.enables)
      }
      of(ss) {
        return new Ys([], this, 0, ss)
      }
      compute(ss, Cs) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new Ys(ss, this, 1, Cs)
      }
      computeN(ss, Cs) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new Ys(ss, this, 2, Cs)
      }
      from(ss, Cs) {
        return Cs || (Cs = ss => ss), this.compute([ss], (ts => Cs(ts.field(ss))))
      }
    }

    function Is(ss, Cs) {
      return ss == Cs || ss.length == Cs.length && ss.every(((ss, ts) => ss === Cs[ts]))
    }
    class Ys {
      constructor(ss, Cs, ts, ks) {
        this.dependencies = ss, this.facet = Cs, this.type = ts, this.value = ks, this.id = Zs++
      }
      dynamicSlot(ss) {
        var Cs;
        let ts = this.value,
          ks = this.facet.compareInput,
          os = this.id,
          Es = ss[os] >> 1,
          Ps = 2 == this.type,
          Os = !1,
          zs = !1,
          hs = [];
        for (let ps of this.dependencies) "doc" == ps ? Os = !0 : "selection" == ps ? zs = !0 : 0 == (1 & (null !== (Cs = ss[ps.id]) && void 0 !== Cs ? Cs : 1)) && hs.push(ss[ps.id]);
        return {
          create: ss => (ss.values[Es] = ts(ss), 1),
          update(ss, Cs) {
            if (Os && Cs.docChanged || zs && (Cs.docChanged || Cs.selection) || es(ss, hs)) {
              let Cs = ts(ss);
              if (Ps ? !ds(Cs, ss.values[Es], ks) : !ks(Cs, ss.values[Es])) return ss.values[Es] = Cs, 1
            }
            return 0
          },
          reconfigure: (ss, Cs) => {
            let Os, zs = Cs.config.address[os];
            if (null != zs) {
              let os = DC(Cs, zs);
              if (this.dependencies.every((ts => ts instanceof Qs ? Cs.facet(ts) === ss.facet(ts) : !(ts instanceof sC) || Cs.field(ts, !1) == ss.field(ts, !1))) || (Ps ? ds(Os = ts(ss), os, ks) : ks(Os = ts(ss), os))) return ss.values[Es] = os, 0
            } else Os = ts(ss);
            return ss.values[Es] = Os, 1
          }
        }
      }
    }

    function ds(ss, Cs, ts) {
      if (ss.length != Cs.length) return !1;
      for (let ks = 0; ks < ss.length; ks++)
        if (!ts(ss[ks], Cs[ks])) return !1;
      return !0
    }

    function es(ss, Cs) {
      let ts = !1;
      for (let ks of Cs) 1 & xC(ss, ks) && (ts = !0);
      return ts
    }

    function Ns(ss, Cs, ts) {
      let ks = ts.map((Cs => ss[Cs.id])),
        os = ts.map((ss => ss.type)),
        Es = ks.filter((ss => !(1 & ss))),
        Ps = ss[Cs.id] >> 1;

      function Os(ss) {
        let ts = [];
        for (let Cs = 0; Cs < ks.length; Cs++) {
          let Es = DC(ss, ks[Cs]);
          if (2 == os[Cs])
            for (let ss of Es) ts.push(ss);
          else ts.push(Es)
        }
        return Cs.combine(ts)
      }
      return {
        create(ss) {
          for (let Cs of ks) xC(ss, Cs);
          return ss.values[Ps] = Os(ss), 1
        },
        update(ss, ts) {
          if (!es(ss, Es)) return 0;
          let ks = Os(ss);
          return Cs.compare(ks, ss.values[Ps]) ? 0 : (ss.values[Ps] = ks, 1)
        },
        reconfigure(ss, os) {
          let Es = es(ss, ks),
            zs = os.config.facets[Cs.id],
            hs = os.facet(Cs);
          if (zs && !Es && Is(ts, zs)) return ss.values[Ps] = hs, 0;
          let ps = Os(ss);
          return Cs.compare(ps, hs) ? (ss.values[Ps] = hs, 0) : (ss.values[Ps] = ps, 1)
        }
      }
    }
    const ms = Qs.define({
      static: !0
    });
    class sC {
      constructor(ss, Cs, ts, ks, os) {
        this.id = ss, this.createF = Cs, this.updateF = ts, this.compareF = ks, this.spec = os, this.provides = void 0
      }
      static define(ss) {
        let Cs = new sC(Zs++, ss.create, ss.update, ss.compare || ((ss, Cs) => ss === Cs), ss);
        return ss.provide && (Cs.provides = ss.provide(Cs)), Cs
      }
      create(ss) {
        let Cs = ss.facet(ms).find((ss => ss.field == this));
        return ((null === Cs || void 0 === Cs ? void 0 : Cs.create) || this.createF)(ss)
      }
      slot(ss) {
        let Cs = ss[this.id] >> 1;
        return {
          create: ss => (ss.values[Cs] = this.create(ss), 1),
          update: (ss, ts) => {
            let ks = ss.values[Cs],
              os = this.updateF(ks, ts);
            return this.compareF(ks, os) ? 0 : (ss.values[Cs] = os, 1)
          },
          reconfigure: (ss, ts) => {
            let ks, os = ss.facet(ms),
              Es = ts.facet(ms);
            return (ks = os.find((ss => ss.field == this))) && ks != Es.find((ss => ss.field == this)) ? (ss.values[Cs] = ks.create(ss), 1) : null != ts.config.address[this.id] ? (ss.values[Cs] = ts.field(this), 0) : (ss.values[Cs] = this.create(ss), 1)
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
    const CC = 4,
      tC = 3,
      kC = 2,
      oC = 1;

    function EC(ss) {
      return Cs => new OC(Cs, ss)
    }
    const PC = {
      highest: EC(0),
      high: EC(oC),
      default: EC(kC),
      low: EC(tC),
      lowest: EC(CC)
    };
    class OC {
      constructor(ss, Cs) {
        this.inner = ss, this.prec = Cs
      }
    }
    class zC {
      of(ss) {
        return new hC(this, ss)
      }
      reconfigure(ss) {
        return zC.reconfigure.of({
          compartment: this,
          extension: ss
        })
      }
      get(ss) {
        return ss.config.compartments.get(this)
      }
    }
    class hC {
      constructor(ss, Cs) {
        this.compartment = ss, this.inner = Cs
      }
    }
    class pC {
      constructor(ss, Cs, ts, ks, os, Es) {
        for (this.base = ss, this.compartments = Cs, this.dynamicSlots = ts, this.address = ks, this.staticValues = os, this.facets = Es, this.statusTemplate = []; this.statusTemplate.length < ts.length;) this.statusTemplate.push(0)
      }
      staticFacet(ss) {
        let Cs = this.address[ss.id];
        return null == Cs ? ss.default : this.staticValues[Cs >> 1]
      }
      static resolve(ss, Cs, ts) {
        let ks = [],
          os = Object.create(null),
          Es = new Map;
        for (let xs of function(ss, Cs, ts) {
            let ks = [
                [],
                [],
                [],
                [],
                []
              ],
              os = new Map;

            function Es(ss, Ps) {
              let Os = os.get(ss);
              if (null != Os) {
                if (Os <= Ps) return;
                let Cs = ks[Os].indexOf(ss);
                Cs > -1 && ks[Os].splice(Cs, 1), ss instanceof hC && ts.delete(ss.compartment)
              }
              if (os.set(ss, Ps), Array.isArray(ss))
                for (let Cs of ss) Es(Cs, Ps);
              else if (ss instanceof hC) {
                if (ts.has(ss.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let ks = Cs.get(ss.compartment) || ss.inner;
                ts.set(ss.compartment, ks), Es(ks, Ps)
              } else if (ss instanceof OC) Es(ss.inner, ss.prec);
              else if (ss instanceof sC) ks[Ps].push(ss), ss.provides && Es(ss.provides, Ps);
              else if (ss instanceof Ys) ks[Ps].push(ss), ss.facet.extensions && Es(ss.facet.extensions, kC);
              else {
                let Cs = ss.extension;
                if (!Cs) throw new Error(`Unrecognized extension value in extension set (${ss}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                Es(Cs, Ps)
              }
            }
            return Es(ss, kC), ks.reduce(((ss, Cs) => ss.concat(Cs)))
          }(ss, Cs, Es)) xs instanceof sC ? ks.push(xs) : (os[xs.facet.id] || (os[xs.facet.id] = [])).push(xs);
        let Ps = Object.create(null),
          Os = [],
          zs = [];
        for (let xs of ks) Ps[xs.id] = zs.length << 1, zs.push((ss => xs.slot(ss)));
        let hs = null === ts || void 0 === ts ? void 0 : ts.config.facets;
        for (let xs in os) {
          let ss = os[xs],
            Cs = ss[0].facet,
            ks = hs && hs[xs] || [];
          if (ss.every((ss => 0 == ss.type)))
            if (Ps[Cs.id] = Os.length << 1 | 1, Is(ks, ss)) Os.push(ts.facet(Cs));
            else {
              let ks = Cs.combine(ss.map((ss => ss.value)));
              Os.push(ts && Cs.compare(ks, ts.facet(Cs)) ? ts.facet(Cs) : ks)
            }
          else {
            for (let Cs of ss) 0 == Cs.type ? (Ps[Cs.id] = Os.length << 1 | 1, Os.push(Cs.value)) : (Ps[Cs.id] = zs.length << 1, zs.push((ss => Cs.dynamicSlot(ss))));
            Ps[Cs.id] = zs.length << 1, zs.push((ts => Ns(ts, Cs, ss)))
          }
        }
        let ps = zs.map((ss => ss(Ps)));
        return new pC(ss, Es, ps, Ps, Os, os)
      }
    }

    function xC(ss, Cs) {
      if (1 & Cs) return 2;
      let ts = Cs >> 1,
        ks = ss.status[ts];
      if (4 == ks) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & ks) return ks;
      ss.status[ts] = 4;
      let os = ss.computeSlot(ss, ss.config.dynamicSlots[ts]);
      return ss.status[ts] = 2 | os
    }

    function DC(ss, Cs) {
      return 1 & Cs ? ss.config.staticValues[Cs >> 1] : ss.values[Cs >> 1]
    }
    const qC = Qs.define(),
      fC = Qs.define({
        combine: ss => ss.some((ss => ss)),
        static: !0
      }),
      HC = Qs.define({
        combine: ss => ss.length ? ss[0] : void 0,
        static: !0
      }),
      TC = Qs.define(),
      MC = Qs.define(),
      wC = Qs.define(),
      XC = Qs.define({
        combine: ss => !!ss.length && ss[0]
      });
    class AC {
      constructor(ss, Cs) {
        this.type = ss, this.value = Cs
      }
      static define() {
        return new SC
      }
    }
    class SC {
      of(ss) {
        return new AC(this, ss)
      }
    }
    class uC {
      constructor(ss) {
        this.map = ss
      }
      of(ss) {
        return new nC(this, ss)
      }
    }
    class nC {
      constructor(ss, Cs) {
        this.type = ss, this.value = Cs
      }
      map(ss) {
        let Cs = this.type.map(this.value, ss);
        return void 0 === Cs ? void 0 : Cs == this.value ? this : new nC(this.type, Cs)
      }
      is(ss) {
        return this.type == ss
      }
      static define() {
        return new uC((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (ss => ss))
      }
      static mapEffects(ss, Cs) {
        if (!ss.length) return ss;
        let ts = [];
        for (let ks of ss) {
          let ss = ks.map(Cs);
          ss && ts.push(ss)
        }
        return ts
      }
    }
    nC.reconfigure = nC.define(), nC.appendConfig = nC.define();
    class vC {
      constructor(ss, Cs, ts, ks, os, Es) {
        this.startState = ss, this.changes = Cs, this.selection = ts, this.effects = ks, this.annotations = os, this.scrollIntoView = Es, this._doc = null, this._state = null, ts && rs(ts, Cs.newLength), os.some((ss => ss.type == vC.time)) || (this.annotations = os.concat(vC.time.of(Date.now())))
      }
      static create(ss, Cs, ts, ks, os, Es) {
        return new vC(ss, Cs, ts, ks, os, Es)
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
        for (let Cs of this.annotations)
          if (Cs.type == ss) return Cs.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(ss) {
        let Cs = this.annotation(vC.userEvent);
        return !(!Cs || !(Cs == ss || Cs.length > ss.length && Cs.slice(0, ss.length) == ss && "." == Cs[ss.length]))
      }
    }

    function lC(ss, Cs) {
      let ts = [];
      for (let ks = 0, os = 0;;) {
        let Es, Ps;
        if (ks < ss.length && (os == Cs.length || Cs[os] >= ss[ks])) Es = ss[ks++], Ps = ss[ks++];
        else {
          if (!(os < Cs.length)) return ts;
          Es = Cs[os++], Ps = Cs[os++]
        }!ts.length || ts[ts.length - 1] < Es ? ts.push(Es, Ps) : ts[ts.length - 1] < Ps && (ts[ts.length - 1] = Ps)
      }
    }

    function VC(ss, Cs, ts) {
      var ks;
      let os, Es, Ps;
      return ts ? (os = Cs.changes, Es = cs.empty(Cs.changes.length), Ps = ss.changes.compose(Cs.changes)) : (os = Cs.changes.map(ss.changes), Es = ss.changes.mapDesc(Cs.changes, !0), Ps = ss.changes.compose(os)), {
        changes: Ps,
        selection: Cs.selection ? Cs.selection.map(Es) : null === (ks = ss.selection) || void 0 === ks ? void 0 : ks.map(os),
        effects: nC.mapEffects(ss.effects, os).concat(nC.mapEffects(Cs.effects, Es)),
        annotations: ss.annotations.length ? ss.annotations.concat(Cs.annotations) : Cs.annotations,
        scrollIntoView: ss.scrollIntoView || Cs.scrollIntoView
      }
    }

    function GC(ss, Cs, ts) {
      let ks = Cs.selection,
        os = BC(Cs.annotations);
      return Cs.userEvent && (os = os.concat(vC.userEvent.of(Cs.userEvent))), {
        changes: Cs.changes instanceof cs ? Cs.changes : cs.of(Cs.changes || [], ts, ss.facet(HC)),
        selection: ks && (ks instanceof is ? ks : is.single(ks.anchor, ks.head)),
        effects: BC(Cs.effects),
        annotations: os,
        scrollIntoView: !!Cs.scrollIntoView
      }
    }

    function aC(ss, Cs, ts) {
      let ks = GC(ss, Cs.length ? Cs[0] : {}, ss.doc.length);
      Cs.length && !1 === Cs[0].filter && (ts = !1);
      for (let Es = 1; Es < Cs.length; Es++) {
        !1 === Cs[Es].filter && (ts = !1);
        let os = !!Cs[Es].sequential;
        ks = VC(ks, GC(ss, Cs[Es], os ? ks.changes.newLength : ss.doc.length), os)
      }
      let os = vC.create(ss, ks.changes, ks.selection, ks.effects, ks.annotations, ks.scrollIntoView);
      return function(ss) {
        let Cs = ss.startState,
          ts = Cs.facet(wC),
          ks = ss;
        for (let os = ts.length - 1; os >= 0; os--) {
          let Es = ts[os](ss);
          Es && Object.keys(Es).length && (ks = VC(ks, GC(Cs, Es, ss.changes.newLength), !0))
        }
        return ks == ss ? ss : vC.create(Cs, ss.changes, ss.selection, ks.effects, ks.annotations, ks.scrollIntoView)
      }(ts ? function(ss) {
        let Cs = ss.startState,
          ts = !0;
        for (let os of Cs.facet(TC)) {
          let Cs = os(ss);
          if (!1 === Cs) {
            ts = !1;
            break
          }
          Array.isArray(Cs) && (ts = !0 === ts ? Cs : lC(ts, Cs))
        }
        if (!0 !== ts) {
          let ks, os;
          if (!1 === ts) os = ss.changes.invertedDesc, ks = cs.empty(Cs.doc.length);
          else {
            let Cs = ss.changes.filter(ts);
            ks = Cs.changes, os = Cs.filtered.mapDesc(Cs.changes).invertedDesc
          }
          ss = vC.create(Cs, ks, ss.selection && ss.selection.map(os), nC.mapEffects(ss.effects, os), ss.annotations, ss.scrollIntoView)
        }
        let ks = Cs.facet(MC);
        for (let os = ks.length - 1; os >= 0; os--) {
          let ts = ks[os](ss);
          ss = ts instanceof vC ? ts : Array.isArray(ts) && 1 == ts.length && ts[0] instanceof vC ? ts[0] : aC(Cs, BC(ts), !1)
        }
        return ss
      }(os) : os)
    }
    vC.time = AC.define(), vC.userEvent = AC.define(), vC.addToHistory = AC.define(), vC.remote = AC.define();
    const FC = [];

    function BC(ss) {
      return null == ss ? FC : Array.isArray(ss) ? ss : [ss]
    }
    var bC = function(ss) {
      return ss[ss.Word = 0] = "Word", ss[ss.Space = 1] = "Space", ss[ss.Other = 2] = "Other", ss
    }(bC || (bC = {}));
    const cC = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let KC;
    try {
      KC = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (ot) {}

    function RC(ss) {
      return Cs => {
        if (!/\S/.test(Cs)) return bC.Space;
        if (function(ss) {
            if (KC) return KC.test(ss);
            for (let Cs = 0; Cs < ss.length; Cs++) {
              let ts = ss[Cs];
              if (/\w/.test(ts) || ts > "\x80" && (ts.toUpperCase() != ts.toLowerCase() || cC.test(ts))) return !0
            }
            return !1
          }(Cs)) return bC.Word;
        for (let ts = 0; ts < ss.length; ts++)
          if (Cs.indexOf(ss[ts]) > -1) return bC.Word;
        return bC.Other
      }
    }
    class LC {
      constructor(ss, Cs, ts, ks, os, Es) {
        this.config = ss, this.doc = Cs, this.selection = ts, this.values = ks, this.status = ss.statusTemplate.slice(), this.computeSlot = os, Es && (Es._state = this);
        for (let Ps = 0; Ps < this.config.dynamicSlots.length; Ps++) xC(this, Ps << 1);
        this.computeSlot = null
      }
      field(ss) {
        let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          ts = this.config.address[ss.id];
        if (null != ts) return xC(this, ts), DC(this, ts);
        if (Cs) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
        return aC(this, Cs, !0)
      }
      applyTransaction(ss) {
        let Cs, ts = this.config,
          {
            base: ks,
            compartments: os
          } = ts;
        for (let Ps of ss.effects) Ps.is(zC.reconfigure) ? (ts && (os = new Map, ts.compartments.forEach(((ss, Cs) => os.set(Cs, ss))), ts = null), os.set(Ps.value.compartment, Ps.value.extension)) : Ps.is(nC.reconfigure) ? (ts = null, ks = Ps.value) : Ps.is(nC.appendConfig) && (ts = null, ks = BC(ks).concat(Ps.value));
        if (ts) Cs = ss.startState.values.slice();
        else {
          ts = pC.resolve(ks, os, this), Cs = new LC(ts, this.doc, this.selection, ts.dynamicSlots.map((() => null)), ((ss, Cs) => Cs.reconfigure(ss, this)), null).values
        }
        let Es = ss.startState.facet(fC) ? ss.newSelection : ss.newSelection.asSingle();
        new LC(ts, ss.newDoc, Es, Cs, ((Cs, ts) => ts.update(Cs, ss)), ss)
      }
      replaceSelection(ss) {
        return "string" == typeof ss && (ss = this.toText(ss)), this.changeByRange((Cs => ({
          changes: {
            from: Cs.from,
            to: Cs.to,
            insert: ss
          },
          range: is.cursor(Cs.from + ss.length)
        })))
      }
      changeByRange(ss) {
        let Cs = this.selection,
          ts = ss(Cs.LT[0]),
          ks = this.changes(ts.changes),
          os = [ts.range],
          Es = BC(ts.effects);
        for (let Ps = 1; Ps < Cs.LT.length; Ps++) {
          let ts = ss(Cs.LT[Ps]),
            Os = this.changes(ts.changes),
            zs = Os.map(ks);
          for (let ss = 0; ss < Ps; ss++) os[ss] = os[ss].map(zs);
          let hs = ks.mapDesc(Os, !0);
          os.push(ts.range.map(hs)), ks = ks.compose(zs), Es = nC.mapEffects(Es, zs).concat(nC.mapEffects(BC(ts.effects), hs))
        }
        return {
          changes: ks,
          selection: is.create(os, Cs.mainIndex),
          effects: Es
        }
      }
      changes() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return ss instanceof cs ? ss : cs.of(ss, this.doc.length, this.facet(LC.lineSeparator))
      }
      toText(ss) {
        return Hs.of(ss.split(this.facet(LC.lineSeparator) || Fs))
      }
      sliceDoc() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(ss, Cs, this.lineBreak)
      }
      facet(ss) {
        let Cs = this.config.address[ss.id];
        return null == Cs ? ss.default : (xC(this, Cs), DC(this, Cs))
      }
      toJSON(ss) {
        let Cs = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (ss)
          for (let ts in ss) {
            let ks = ss[ts];
            ks instanceof sC && null != this.config.address[ks.id] && (Cs[ts] = ks.spec.toJSON(this.field(ss[ts]), this))
          }
        return Cs
      }
      static fromJSON(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          ts = arguments.length > 2 ? arguments[2] : void 0;
        if (!ss || "string" != typeof ss.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let ks = [];
        if (ts)
          for (let os in ts)
            if (Object.prototype.hasOwnProperty.call(ss, os)) {
              let Cs = ts[os],
                Es = ss[os];
              ks.push(Cs.init((ss => Cs.spec.fromJSON(Es, ss))))
            } return LC.create({
          doc: ss.doc,
          selection: is.fromJSON(ss.selection),
          extensions: Cs.extensions ? ks.concat([Cs.extensions]) : ks
        })
      }
      static create() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          Cs = pC.resolve(ss.extensions || [], new Map),
          ts = ss.doc instanceof Hs ? ss.doc : Hs.of((ss.doc || "").split(Cs.staticFacet(LC.lineSeparator) || Fs)),
          ks = ss.selection ? ss.selection instanceof is ? ss.selection : is.single(ss.selection.anchor, ss.selection.head) : is.single(0);
        return rs(ks, ts.length), Cs.staticFacet(fC) || (ks = ks.asSingle()), new LC(Cs, ts, ks, Cs.dynamicSlots.map((() => null)), ((ss, Cs) => Cs.create(ss)), null)
      }
      get tabSize() {
        return this.facet(LC.tabSize)
      }
      get lineBreak() {
        return this.facet(LC.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(XC)
      }
      phrase(ss) {
        for (var Cs = arguments.length, ts = new Array(Cs > 1 ? Cs - 1 : 0), ks = 1; ks < Cs; ks++) ts[ks - 1] = arguments[ks];
        for (let os of this.facet(LC.phrases))
          if (Object.prototype.hasOwnProperty.call(os, ss)) {
            ss = os[ss];
            break
          } return ts.length && (ss = ss.replace(/\$(\$|\d*)/g, ((ss, Cs) => {
          if ("$" == Cs) return "$";
          let ks = +(Cs || 1);
          return !ks || ks > ts.length ? ss : ts[ks - 1]
        }))), ss
      }
      languageDataAt(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          ks = [];
        for (let os of this.facet(qC))
          for (let Es of os(this, Cs, ts)) Object.prototype.hasOwnProperty.call(Es, ss) && ks.push(Es[ss]);
        return ks
      }
      charCategorizer(ss) {
        let Cs = this.languageDataAt("wordChars", ss);
        return RC(Cs.length ? Cs[0] : "")
      }
      wordAt(ss) {
        let {
          text: Cs,
          from: ts,
          length: ks
        } = this.doc.lineAt(ss), os = this.charCategorizer(ss), Es = ss - ts, Ps = ss - ts;
        for (; Es > 0;) {
          let ss = ls(Cs, Es, !1);
          if (os(Cs.slice(ss, Es)) != bC.Word) break;
          Es = ss
        }
        for (; Ps < ks;) {
          let ss = ls(Cs, Ps);
          if (os(Cs.slice(Ps, ss)) != bC.Word) break;
          Ps = ss
        }
        return Es == Ps ? null : is.range(Es + ts, Ps + ts)
      }
    }

    function gC(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        ks = {};
      for (let os of ss)
        for (let ss of Object.keys(os)) {
          let Cs = os[ss],
            Es = ks[ss];
          if (void 0 === Es) ks[ss] = Cs;
          else if (Es === Cs || void 0 === Cs);
          else {
            if (!Object.hasOwnProperty.call(ts, ss)) throw new Error("Config merge conflict for field " + ss);
            ks[ss] = ts[ss](Es, Cs)
          }
        }
      for (let os in Cs) void 0 === ks[os] && (ks[os] = Cs[os]);
      return ks
    }
    LC.allowMultipleSelections = fC, LC.tabSize = Qs.define({
      combine: ss => ss.length ? ss[0] : 4
    }), LC.lineSeparator = HC, LC.readOnly = XC, LC.phrases = Qs.define({
      compare(ss, Cs) {
        let ts = Object.keys(ss),
          ks = Object.keys(Cs);
        return ts.length == ks.length && ts.every((ts => ss[ts] == Cs[ts]))
      }
    }), LC.languageData = qC, LC.changeFilter = TC, LC.transactionFilter = MC, LC.transactionExtender = wC, zC.reconfigure = nC.define();
    class UC {
      eq(ss) {
        return this == ss
      }
      range(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
        return WC.create(ss, Cs, this)
      }
    }

    function yC(ss, Cs) {
      return ss == Cs || ss.constructor == Cs.constructor && ss.eq(Cs)
    }
    UC.prototype.startSide = UC.prototype.endSide = 0, UC.prototype.point = !1, UC.prototype.mapMode = Bs.TrackDel;
    class WC {
      constructor(ss, Cs, ts) {
        this.from = ss, this.to = Cs, this.value = ts
      }
      static create(ss, Cs, ts) {
        return new WC(ss, Cs, ts)
      }
    }

    function iC(ss, Cs) {
      return ss.from - Cs.from || ss.value.startSide - Cs.value.startSide
    }
    class rC {
      constructor(ss, Cs, ts, ks) {
        this.from = ss, this.to = Cs, this.value = ts, this.Eps = ks
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          os = ts ? this.to : this.from;
        for (let Es = ks, Ps = os.length;;) {
          if (Es == Ps) return Es;
          let ks = Es + Ps >> 1,
            Os = os[ks] - ss || (ts ? this.value[ks].endSide : this.value[ks].startSide) - Cs;
          if (ks == Es) return Os >= 0 ? Es : Ps;
          Os >= 0 ? Ps = ks : Es = ks + 1
        }
      }
      between(ss, Cs, ts, ks) {
        for (let os = this.findIndex(Cs, -1e9, !0), Es = this.findIndex(ts, 1e9, !1, os); os < Es; os++)
          if (!1 === ks(this.from[os] + ss, this.to[os] + ss, this.value[os])) return !1
      }
      map(ss, Cs) {
        let ts = [],
          ks = [],
          os = [],
          Es = -1,
          Ps = -1;
        for (let Os = 0; Os < this.value.length; Os++) {
          let zs, hs, ps = this.value[Os],
            xs = this.from[Os] + ss,
            Ds = this.to[Os] + ss;
          if (xs == Ds) {
            let ss = Cs.mapPos(xs, ps.startSide, ps.mapMode);
            if (null == ss) continue;
            if (zs = hs = ss, ps.startSide != ps.endSide && (hs = Cs.mapPos(xs, ps.endSide), hs < zs)) continue
          } else if (zs = Cs.mapPos(xs, ps.startSide), hs = Cs.mapPos(Ds, ps.endSide), zs > hs || zs == hs && ps.startSide > 0 && ps.endSide <= 0) continue;
          (hs - zs || ps.endSide - ps.startSide) < 0 || (Es < 0 && (Es = zs), ps.point && (Ps = Math.max(Ps, hs - zs)), ts.push(ps), ks.push(zs - Es), os.push(hs - Es))
        }
        return {
          mapped: ts.length ? new rC(ks, os, ts, Ps) : null,
          pos: Es
        }
      }
    }
    class ZC {
      constructor(ss, Cs, ts, ks) {
        this.chunkPos = ss, this.chunk = Cs, this.nextLayer = ts, this.Eps = ks
      }
      static create(ss, Cs, ts, ks) {
        return new ZC(ss, Cs, ts, ks)
      }
      get length() {
        let ss = this.chunk.length - 1;
        return ss < 0 ? 0 : Math.max(this.chunkEnd(ss), this.nextLayer.length)
      }
      get size() {
        if (this.Ix) return 0;
        let ss = this.nextLayer.size;
        for (let Cs of this.chunk) ss += Cs.value.length;
        return ss
      }
      chunkEnd(ss) {
        return this.chunkPos[ss] + this.chunk[ss].length
      }
      update(ss) {
        let {
          add: Cs = [],
          sort: ts = !1,
          filterFrom: ks = 0,
          filterTo: os = this.length
        } = ss, Es = ss.filter;
        if (0 == Cs.length && !Es) return this;
        if (ts && (Cs = Cs.slice().sort(iC)), this.Ix) return Cs.length ? ZC.of(Cs) : this;
        let Ps = new IC(this, null, -1).goto(0),
          Os = 0,
          zs = [],
          hs = new QC;
        for (; Ps.value || Os < Cs.length;)
          if (Os < Cs.length && (Ps.from - Cs[Os].from || Ps.startSide - Cs[Os].value.startSide) >= 0) {
            let ss = Cs[Os++];
            hs.addInner(ss.from, ss.to, ss.value) || zs.push(ss)
          } else 1 == Ps.rangeIndex && Ps.chunkIndex < this.chunk.length && (Os == Cs.length || this.chunkEnd(Ps.chunkIndex) < Cs[Os].from) && (!Es || ks > this.chunkEnd(Ps.chunkIndex) || os < this.chunkPos[Ps.chunkIndex]) && hs.addChunk(this.chunkPos[Ps.chunkIndex], this.chunk[Ps.chunkIndex]) ? Ps.nextChunk() : ((!Es || ks > Ps.to || os < Ps.from || Es(Ps.from, Ps.to, Ps.value)) && (hs.addInner(Ps.from, Ps.to, Ps.value) || zs.push(WC.create(Ps.from, Ps.to, Ps.value))), Ps.next());
        return hs.finishInner(this.nextLayer.Ix && !zs.length ? ZC.empty : this.nextLayer.update({
          add: zs,
          filter: Es,
          filterFrom: ks,
          filterTo: os
        }))
      }
      map(ss) {
        if (ss.empty || this.Ix) return this;
        let Cs = [],
          ts = [],
          ks = -1;
        for (let Es = 0; Es < this.chunk.length; Es++) {
          let os = this.chunkPos[Es],
            Ps = this.chunk[Es],
            Os = ss.touchesRange(os, os + Ps.length);
          if (!1 === Os) ks = Math.max(ks, Ps.Eps), Cs.push(Ps), ts.push(ss.mapPos(os));
          else if (!0 === Os) {
            let {
              mapped: Es,
              pos: Os
            } = Ps.map(os, ss);
            Es && (ks = Math.max(ks, Es.Eps), Cs.push(Es), ts.push(Os))
          }
        }
        let os = this.nextLayer.map(ss);
        return 0 == Cs.length ? os : new ZC(ts, Cs, os || ZC.empty, ks)
      }
      between(ss, Cs, ts) {
        if (!this.Ix) {
          for (let ks = 0; ks < this.chunk.length; ks++) {
            let os = this.chunkPos[ks],
              Es = this.chunk[ks];
            if (Cs >= os && ss <= os + Es.length && !1 === Es.between(os, ss - os, Cs - os, ts)) return
          }
          this.nextLayer.between(ss, Cs, ts)
        }
      }
      iter() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return YC.from([this]).goto(ss)
      }
      get Ix() {
        return this.nextLayer == this
      }
      static iter(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return YC.from(ss).goto(Cs)
      }
      static compare(ss, Cs, ts, ks) {
        let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          Es = ss.filter((ss => ss.Eps > 0 || !ss.Ix && ss.Eps >= os)),
          Ps = Cs.filter((ss => ss.Eps > 0 || !ss.Ix && ss.Eps >= os)),
          Os = JC(Es, Ps, ts),
          zs = new eC(Es, Os, os),
          hs = new eC(Ps, Os, os);
        ts.iterGaps(((ss, Cs, ts) => NC(zs, ss, hs, Cs, ts, ks))), ts.empty && 0 == ts.length && NC(zs, 0, hs, 0, 0, ks)
      }
      static eq(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          ks = arguments.length > 3 ? arguments[3] : void 0;
        null == ks && (ks = 999999999);
        let os = ss.filter((ss => !ss.Ix && Cs.indexOf(ss) < 0)),
          Es = Cs.filter((Cs => !Cs.Ix && ss.indexOf(Cs) < 0));
        if (os.length != Es.length) return !1;
        if (!os.length) return !0;
        let Ps = JC(os, Es),
          Os = new eC(os, Ps, 0).goto(ts),
          zs = new eC(Es, Ps, 0).goto(ts);
        for (;;) {
          if (Os.to != zs.to || !mC(Os.active, zs.active) || Os.point && (!zs.point || !yC(Os.point, zs.point))) return !1;
          if (Os.to > ks) return !0;
          Os.next(), zs.next()
        }
      }
      static spans(ss, Cs, ts, ks) {
        let os = new eC(ss, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(Cs),
          Es = Cs,
          Ps = os.openStart;
        for (;;) {
          let ss = Math.min(os.to, ts);
          if (os.point) {
            let ts = os.activeForPoint(os.to),
              Os = os.pointFrom < Cs ? ts.length + 1 : os.point.startSide < 0 ? ts.length : Math.min(ts.length, Ps);
            ks.point(Es, ss, os.point, ts, Os, os.pointRank), Ps = Math.min(os.openEnd(ss), ts.length)
          } else ss > Es && (ks.span(Es, ss, os.active, Ps), Ps = os.openEnd(ss));
          if (os.to > ts) return Ps + (os.point && os.to > ts ? 1 : 0);
          Es = os.to, os.next()
        }
      }
      static of (ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ts = new QC;
        for (let ks of ss instanceof WC ? [ss] : Cs ? function(ss) {
            if (ss.length > 1)
              for (let Cs = ss[0], ts = 1; ts < ss.length; ts++) {
                let ks = ss[ts];
                if (iC(Cs, ks) > 0) return ss.slice().sort(iC);
                Cs = ks
              }
            return ss
          }(ss) : ss) ts.add(ks.from, ks.to, ks.value);
        return ts.finish()
      }
      static join(ss) {
        if (!ss.length) return ZC.empty;
        let Cs = ss[ss.length - 1];
        for (let ts = ss.length - 2; ts >= 0; ts--)
          for (let ks = ss[ts]; ks != ZC.empty; ks = ks.nextLayer) Cs = new ZC(ks.chunkPos, ks.chunk, Cs, Math.max(ks.Eps, Cs.Eps));
        return Cs
      }
    }
    ZC.empty = new ZC([], [], null, -1), ZC.empty.nextLayer = ZC.empty;
    class QC {
      finishChunk(ss) {
        this.chunks.push(new rC(this.from, this.to, this.value, this.Eps)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.Eps), this.Eps = -1, ss && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.Eps = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(ss, Cs, ts) {
        this.addInner(ss, Cs, ts) || (this.nextLayer || (this.nextLayer = new QC)).add(ss, Cs, ts)
      }
      addInner(ss, Cs, ts) {
        let ks = ss - this.lastTo || ts.startSide - this.last.endSide;
        if (ks <= 0 && (ss - this.lastFrom || ts.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(ks < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = ss), this.from.push(ss - this.chunkStart), this.to.push(Cs - this.chunkStart), this.last = ts, this.lastFrom = ss, this.lastTo = Cs, this.value.push(ts), ts.point && (this.Eps = Math.max(this.Eps, Cs - ss)), !0)
      }
      addChunk(ss, Cs) {
        if ((ss - this.lastTo || Cs.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, Cs.Eps), this.chunks.push(Cs), this.chunkPos.push(ss);
        let ts = Cs.value.length - 1;
        return this.last = Cs.value[ts], this.lastFrom = Cs.from[ts] + ss, this.lastTo = Cs.to[ts] + ss, !0
      }
      finish() {
        return this.finishInner(ZC.empty)
      }
      finishInner(ss) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return ss;
        let Cs = ZC.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(ss) : ss, this.setMaxPoint);
        return this.from = null, Cs
      }
    }

    function JC(ss, Cs, ts) {
      let ks = new Map;
      for (let Es of ss)
        for (let ss = 0; ss < Es.chunk.length; ss++) Es.chunk[ss].Eps <= 0 && ks.set(Es.chunk[ss], Es.chunkPos[ss]);
      let os = new Set;
      for (let Es of Cs)
        for (let ss = 0; ss < Es.chunk.length; ss++) {
          let Cs = ks.get(Es.chunk[ss]);
          null == Cs || (ts ? ts.mapPos(Cs) : Cs) != Es.chunkPos[ss] || (null === ts || void 0 === ts ? void 0 : ts.touchesRange(Cs, Cs + Es.chunk[ss].length)) || os.add(Es.chunk[ss])
        }
      return os
    }
    class IC {
      constructor(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = ss, this.skip = Cs, this.Pps = ts, this.rank = ks
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(ss, Cs, !1), this
      }
      gotoInner(ss, Cs, ts) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let Cs = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(Cs) || this.layer.chunkEnd(this.chunkIndex) < ss || Cs.Eps < this.Pps)) break;
          this.chunkIndex++, ts = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let ks = this.layer.chunk[this.chunkIndex].findIndex(ss - this.layer.chunkPos[this.chunkIndex], Cs, !0);
          (!ts || this.rangeIndex < ks) && this.setRangeIndex(ks)
        }
        this.next()
      }
      forward(ss, Cs) {
        (this.to - ss || this.endSide - Cs) < 0 && this.gotoInner(ss, Cs, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let ss = this.layer.chunkPos[this.chunkIndex],
              Cs = this.layer.chunk[this.chunkIndex],
              ts = ss + Cs.from[this.rangeIndex];
            if (this.from = ts, this.to = ss + Cs.to[this.rangeIndex], this.value = Cs.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.Pps < 0 || this.value.point && this.to - this.from >= this.Pps) break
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
    class YC {
      constructor(ss) {
        this.heap = ss
      }
      static from(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          ks = [];
        for (let os = 0; os < ss.length; os++)
          for (let Es = ss[os]; !Es.Ix; Es = Es.nextLayer) Es.Eps >= ts && ks.push(new IC(Es, Cs, ts, os));
        return 1 == ks.length ? ks[0] : new YC(ks)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let ts of this.heap) ts.goto(ss, Cs);
        for (let ts = this.heap.length >> 1; ts >= 0; ts--) dC(this.heap, ts);
        return this.next(), this
      }
      forward(ss, Cs) {
        for (let ts of this.heap) ts.forward(ss, Cs);
        for (let ts = this.heap.length >> 1; ts >= 0; ts--) dC(this.heap, ts);
        (this.to - ss || this.value.endSide - Cs) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let ss = this.heap[0];
          this.from = ss.from, this.to = ss.to, this.value = ss.value, this.rank = ss.rank, ss.value && ss.next(), dC(this.heap, 0)
        }
      }
    }

    function dC(ss, Cs) {
      for (let ts = ss[Cs];;) {
        let ks = 1 + (Cs << 1);
        if (ks >= ss.length) break;
        let os = ss[ks];
        if (ks + 1 < ss.length && os.compare(ss[ks + 1]) >= 0 && (os = ss[ks + 1], ks++), ts.compare(os) < 0) break;
        ss[ks] = ts, ss[Cs] = os, Cs = ks
      }
    }
    class eC {
      constructor(ss, Cs, ts) {
        this.Pps = ts, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = YC.from(ss, Cs, ts)
      }
      goto(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(ss, Cs), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = ss, this.endSide = Cs, this.openStart = -1, this.next(), this
      }
      forward(ss, Cs) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - ss || this.active[this.minActive].endSide - Cs) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(ss, Cs)
      }
      removeActive(ss) {
        jC(this.active, ss), jC(this.activeTo, ss), jC(this.activeRank, ss), this.minActive = Ct(this.active, this.activeTo)
      }
      addActive(ss) {
        let Cs = 0,
          {
            value: ts,
            to: ks,
            rank: os
          } = this.cursor;
        for (; Cs < this.activeRank.length && (os - this.activeRank[Cs] || ks - this.activeTo[Cs]) > 0;) Cs++;
        st(this.active, Cs, ts), st(this.activeTo, Cs, ks), st(this.activeRank, Cs, os), ss && st(ss, Cs, this.cursor.from), this.minActive = Ct(this.active, this.activeTo)
      }
      next() {
        let ss = this.to,
          Cs = this.point;
        this.point = null;
        let ts = this.openStart < 0 ? [] : null;
        for (;;) {
          let ks = this.minActive;
          if (ks > -1 && (this.activeTo[ks] - this.cursor.from || this.active[ks].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[ks] > ss) {
              this.to = this.activeTo[ks], this.endSide = this.active[ks].endSide;
              break
            }
            this.removeActive(ks), ts && jC(ts, ks)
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
                if (!(Cs && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = ss, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = ss.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(ts), this.cursor.next()
            }
          }
        }
        if (ts) {
          this.openStart = 0;
          for (let Cs = ts.length - 1; Cs >= 0 && ts[Cs] < ss; Cs--) this.openStart++
        }
      }
      activeForPoint(ss) {
        if (!this.active.length) return this.active;
        let Cs = [];
        for (let ts = this.active.length - 1; ts >= 0 && !(this.activeRank[ts] < this.pointRank); ts--)(this.activeTo[ts] > ss || this.activeTo[ts] == ss && this.active[ts].endSide >= this.point.endSide) && Cs.push(this.active[ts]);
        return Cs.reverse()
      }
      openEnd(ss) {
        let Cs = 0;
        for (let ts = this.activeTo.length - 1; ts >= 0 && this.activeTo[ts] > ss; ts--) Cs++;
        return Cs
      }
    }

    function NC(ss, Cs, ts, ks, os, Es) {
      ss.goto(Cs), ts.goto(ks);
      let Ps = ks + os,
        Os = ks,
        zs = ks - Cs,
        hs = !!Es.boundChange;
      for (let ps = !1;;) {
        let Cs = ss.to + zs - ts.to,
          ks = Cs || ss.endSide - ts.endSide,
          os = ks < 0 ? ss.to + zs : ts.to,
          xs = Math.min(os, Ps);
        if (ss.point || ts.point ? (ss.point && ts.point && yC(ss.point, ts.point) && mC(ss.activeForPoint(ss.to), ts.activeForPoint(ts.to)) || Es.comparePoint(Os, xs, ss.point, ts.point), ps = !1) : (ps && Es.boundChange(Os), xs > Os && !mC(ss.active, ts.active) && Es.compareRange(Os, xs, ss.active, ts.active), hs && xs < Ps && (Cs || ss.openEnd(os) != ts.openEnd(os)) && (ps = !0)), os > Ps) break;
        Os = os, ks <= 0 && ss.next(), ks >= 0 && ts.next()
      }
    }

    function mC(ss, Cs) {
      if (ss.length != Cs.length) return !1;
      for (let ts = 0; ts < ss.length; ts++)
        if (ss[ts] != Cs[ts] && !yC(ss[ts], Cs[ts])) return !1;
      return !0
    }

    function jC(ss, Cs) {
      for (let ts = Cs, ks = ss.length - 1; ts < ks; ts++) ss[ts] = ss[ts + 1];
      ss.pop()
    }

    function st(ss, Cs, ts) {
      for (let ks = ss.length - 1; ks >= Cs; ks--) ss[ks + 1] = ss[ks];
      ss[Cs] = ts
    }

    function Ct(ss, Cs) {
      let ts = -1,
        ks = 1e9;
      for (let os = 0; os < Cs.length; os++)(Cs[os] - ks || ss[os].endSide - ss[ts].endSide) < 0 && (ts = os, ks = Cs[os]);
      return ts
    }

    function tt(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ss.length,
        ks = 0;
      for (let os = 0; os < ts && os < ss.length;) 9 == ss.charCodeAt(os) ? (ks += Cs - ks % Cs, os++) : (ks++, os = ls(ss, os));
      return ks
    }

    function kt(ss, Cs, ts, ks) {
      for (let os = 0, Es = 0;;) {
        if (Es >= Cs) return os;
        if (os == ss.length) break;
        Es += 9 == ss.charCodeAt(os) ? ts - Es % ts : 1, os = ls(ss, os)
      }
      return !0 === ks ? -1 : ss.length
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);