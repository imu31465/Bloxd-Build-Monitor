export const id = 618;
export const ids = [618];
export const modules = {
  54147: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => NQ,
      g: () => us,
      ChangeSet: () => Is,
      j: () => JQ,
      l: () => zs,
      n: () => pQ,
      p: () => bs,
      r: () => rs,
      v: () => KQ,
      A: () => zQ,
      y: () => YQ,
      C: () => qQ,
      F: () => jQ,
      G: () => sQ,
      I: () => As,
      L: () => CQ,
      O: () => Zs,
      S: () => ds,
      W: () => xQ,
      Z: () => ff,
      _: () => hs,
      $: () => Tf,
      db: () => Ls
    });
    let Ts = [],
      ws = [];

    function Ds(ss) {
      if (ss < 768) return !1;
      for (let Qs = 0, fs = Ts.length;;) {
        let Ds = Qs + fs >> 1;
        if (ss < Ts[Ds]) fs = Ds;
        else {
          if (!(ss >= ws[Ds])) return !0;
          Qs = Ds + 1
        }
        if (Qs == fs) return !1
      }
    }

    function Ks(ss) {
      return ss >= 127462 && ss <= 127487
    }(() => {
      let ss = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((ss => ss ? parseInt(ss, 36) : 1));
      for (let Qs = 0, fs = 0; Qs < ss.length; Qs++)(Qs % 2 ? ws : Ts).push(fs += ss[Qs])
    })();
    const ls = 8205;

    function Fs(ss, Qs) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? vs : Us)(ss, Qs, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function vs(ss, Qs, fs) {
      if (Qs == ss.length) return Qs;
      Qs && as(ss.charCodeAt(Qs)) && Bs(ss.charCodeAt(Qs - 1)) && Qs--;
      let Ts = Hs(ss, Qs);
      for (Qs += Os(Ts); Qs < ss.length;) {
        let ws = Hs(ss, Qs);
        if (Ts == ls || ws == ls || fs && Ds(ws)) Qs += Os(ws), Ts = ws;
        else {
          if (!Ks(ws)) break;
          {
            let fs = 0,
              Ts = Qs - 2;
            for (; Ts >= 0 && Ks(Hs(ss, Ts));) fs++, Ts -= 2;
            if (fs % 2 == 0) break;
            Qs += 2
          }
        }
      }
      return Qs
    }

    function Us(ss, Qs, fs) {
      for (; Qs > 0;) {
        let Ts = vs(ss, Qs - 2, fs);
        if (Ts < Qs) return Ts;
        Qs--
      }
      return 0
    }

    function Hs(ss, Qs) {
      let fs = ss.charCodeAt(Qs);
      if (!Bs(fs) || Qs + 1 == ss.length) return fs;
      let Ts = ss.charCodeAt(Qs + 1);
      return as(Ts) ? Ts - 56320 + (fs - 55296 << 10) + 65536 : fs
    }

    function as(ss) {
      return ss >= 56320 && ss < 57344
    }

    function Bs(ss) {
      return ss >= 55296 && ss < 56320
    }

    function Os(ss) {
      return ss < 65536 ? 1 : 2
    }
    class As {
      lineAt(ss) {
        if (ss < 0 || ss > this.length) throw new RangeError(`Invalid position ${ss} in document of length ${this.length}`);
        return this.lineInner(ss, !1, 1, 0)
      }
      line(ss) {
        if (ss < 1 || ss > this.lines) throw new RangeError(`Invalid line number ${ss} in ${this.lines}-line document`);
        return this.lineInner(ss, !0, 1, 0)
      }
      replace(ss, Qs, fs) {
        [ss, Qs] = ks(this, ss, Qs);
        let Ts = [];
        return this.decompose(0, ss, Ts, 2), fs.length && fs.decompose(0, fs.length, Ts, 3), this.decompose(Qs, this.length, Ts, 1), ys.from(Ts, this.length - (Qs - ss) + fs.length)
      }
      append(ss) {
        return this.replace(this.length, this.length, ss)
      }
      slice(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [ss, Qs] = ks(this, ss, Qs);
        let fs = [];
        return this.decompose(ss, Qs, fs, 0), ys.from(fs, Qs - ss)
      }
      eq(ss) {
        if (ss == this) return !0;
        if (ss.length != this.length || ss.lines != this.lines) return !1;
        let Qs = this.scanIdentical(ss, 1),
          fs = this.length - this.scanIdentical(ss, -1),
          Ts = new Ns(this),
          ws = new Ns(ss);
        for (let Ds = Qs, Ks = Qs;;) {
          if (Ts.next(Ds), ws.next(Ds), Ds = 0, Ts.lineBreak != ws.lineBreak || Ts.done != ws.done || Ts.value != ws.value) return !1;
          if (Ks += Ts.value.length, Ts.done || Ks >= fs) return !0
        }
      }
      iter() {
        return new Ns(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new cs(this, ss, Qs)
      }
      iterLines(ss, Qs) {
        let fs;
        if (null == ss) fs = this.iter();
        else {
          null == Qs && (Qs = this.lines + 1);
          let Ts = this.line(ss).from;
          fs = this.iterRange(Ts, Math.max(Ts, Qs == this.lines + 1 ? this.length : Qs <= 1 ? 0 : this.line(Qs - 1).to))
        }
        return new Gs(fs)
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
        return 1 != ss.length || ss[0] ? ss.length <= 32 ? new Ms(ss) : ys.from(Ms.split(ss, [])) : As.empty
      }
    }
    class Ms extends As {
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(ss) {
          let Qs = -1;
          for (let fs of ss) Qs += fs.length + 1;
          return Qs
        }(ss);
        super(), this.text = ss, this.length = Qs
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(ss, Qs, fs, Ts) {
        for (let ws = 0;; ws++) {
          let Ds = this.text[ws],
            Ks = Ts + Ds.length;
          if ((Qs ? fs : Ks) >= ss) return new Cs(Ts, Ks, fs, Ds);
          Ts = Ks + 1, fs++
        }
      }
      decompose(ss, Qs, fs, Ts) {
        let ws = ss <= 0 && Qs >= this.length ? this : new Ms(ns(this.text, ss, Qs), Math.min(Qs, this.length) - Math.max(0, ss));
        if (1 & Ts) {
          let ss = fs.pop(),
            Qs = es(ws.text, ss.text.slice(), 0, ws.length);
          if (Qs.length <= 32) fs.push(new Ms(Qs, ss.length + ws.length));
          else {
            let ss = Qs.length >> 1;
            fs.push(new Ms(Qs.slice(0, ss)), new Ms(Qs.slice(ss)))
          }
        } else fs.push(ws)
      }
      replace(ss, Qs, fs) {
        if (!(fs instanceof Ms)) return super.replace(ss, Qs, fs);
        [ss, Qs] = ks(this, ss, Qs);
        let Ts = es(this.text, es(fs.text, ns(this.text, 0, ss)), Qs),
          ws = this.length + fs.length - (Qs - ss);
        return Ts.length <= 32 ? new Ms(Ts, ws) : ys.from(Ms.split(Ts, []), ws)
      }
      sliceString(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [ss, Qs] = ks(this, ss, Qs);
        let Ts = "";
        for (let ws = 0, Ds = 0; ws <= Qs && Ds < this.text.length; Ds++) {
          let Ks = this.text[Ds],
            ls = ws + Ks.length;
          ws > ss && Ds && (Ts += fs), ss < ls && Qs > ws && (Ts += Ks.slice(Math.max(0, ss - ws), Qs - ws)), ws = ls + 1
        }
        return Ts
      }
      flatten(ss) {
        for (let Qs of this.text) ss.push(Qs)
      }
      scanIdentical() {
        return 0
      }
      static split(ss, Qs) {
        let fs = [],
          Ts = -1;
        for (let ws of ss) fs.push(ws), Ts += ws.length + 1, 32 == fs.length && (Qs.push(new Ms(fs, Ts)), fs = [], Ts = -1);
        return Ts > -1 && Qs.push(new Ms(fs, Ts)), Qs
      }
    }
    class ys extends As {
      constructor(ss, Qs) {
        super(), this.children = ss, this.length = Qs, this.lines = 0;
        for (let fs of ss) this.lines += fs.lines
      }
      lineInner(ss, Qs, fs, Ts) {
        for (let ws = 0;; ws++) {
          let Ds = this.children[ws],
            Ks = Ts + Ds.length,
            ls = fs + Ds.lines - 1;
          if ((Qs ? ls : Ks) >= ss) return Ds.lineInner(ss, Qs, fs, Ts);
          Ts = Ks + 1, fs = ls + 1
        }
      }
      decompose(ss, Qs, fs, Ts) {
        for (let ws = 0, Ds = 0; Ds <= Qs && ws < this.children.length; ws++) {
          let Ks = this.children[ws],
            ls = Ds + Ks.length;
          if (ss <= ls && Qs >= Ds) {
            let ws = Ts & ((Ds <= ss ? 1 : 0) | (ls >= Qs ? 2 : 0));
            Ds >= ss && ls <= Qs && !ws ? fs.push(Ks) : Ks.decompose(ss - Ds, Qs - Ds, fs, ws)
          }
          Ds = ls + 1
        }
      }
      replace(ss, Qs, fs) {
        if ([ss, Qs] = ks(this, ss, Qs), fs.lines < this.lines)
          for (let Ts = 0, ws = 0; Ts < this.children.length; Ts++) {
            let Ds = this.children[Ts],
              Ks = ws + Ds.length;
            if (ss >= ws && Qs <= Ks) {
              let ls = Ds.replace(ss - ws, Qs - ws, fs),
                Fs = this.lines - Ds.lines + ls.lines;
              if (ls.lines < Fs >> 4 && ls.lines > Fs >> 6) {
                let ws = this.children.slice();
                return ws[Ts] = ls, new ys(ws, this.length - (Qs - ss) + fs.length)
              }
              return super.replace(ws, Ks, ls)
            }
            ws = Ks + 1
          }
        return super.replace(ss, Qs, fs)
      }
      sliceString(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [ss, Qs] = ks(this, ss, Qs);
        let Ts = "";
        for (let ws = 0, Ds = 0; ws < this.children.length && Ds <= Qs; ws++) {
          let Ks = this.children[ws],
            ls = Ds + Ks.length;
          Ds > ss && ws && (Ts += fs), ss < ls && Qs > Ds && (Ts += Ks.sliceString(ss - Ds, Qs - Ds, fs)), Ds = ls + 1
        }
        return Ts
      }
      flatten(ss) {
        for (let Qs of this.children) Qs.flatten(ss)
      }
      scanIdentical(ss, Qs) {
        if (!(ss instanceof ys)) return 0;
        let fs = 0,
          [Ts, ws, Ds, Ks] = Qs > 0 ? [0, 0, this.children.length, ss.children.length] : [this.children.length - 1, ss.children.length - 1, -1, -1];
        for (;; Ts += Qs, ws += Qs) {
          if (Ts == Ds || ws == Ks) return fs;
          let ls = this.children[Ts],
            Fs = ss.children[ws];
          if (ls != Fs) return fs + ls.scanIdentical(Fs, Qs);
          fs += ls.length + 1
        }
      }
      static from(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss.reduce(((ss, Qs) => ss + Qs.length + 1), -1),
          fs = 0;
        for (let as of ss) fs += as.lines;
        if (fs < 32) {
          let fs = [];
          for (let Qs of ss) Qs.flatten(fs);
          return new Ms(fs, Qs)
        }
        let Ts = Math.max(32, fs >> 5),
          ws = Ts << 1,
          Ds = Ts >> 1,
          Ks = [],
          ls = 0,
          Fs = -1,
          vs = [];

        function Us(ss) {
          let Qs;
          if (ss.lines > ws && ss instanceof ys)
            for (let fs of ss.children) Us(fs);
          else ss.lines > Ds && (ls > Ds || !ls) ? (Hs(), Ks.push(ss)) : ss instanceof Ms && ls && (Qs = vs[vs.length - 1]) instanceof Ms && ss.lines + Qs.lines <= 32 ? (ls += ss.lines, Fs += ss.length + 1, vs[vs.length - 1] = new Ms(Qs.text.concat(ss.text), Qs.length + 1 + ss.length)) : (ls + ss.lines > Ts && Hs(), ls += ss.lines, Fs += ss.length + 1, vs.push(ss))
        }

        function Hs() {
          0 != ls && (Ks.push(1 == vs.length ? vs[0] : ys.from(vs, Fs)), Fs = -1, ls = vs.length = 0)
        }
        for (let as of ss) Us(as);
        return Hs(), 1 == Ks.length ? Ks[0] : new ys(Ks, Qs)
      }
    }

    function es(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let ws = 0, Ds = 0, Ks = !0; Ds < ss.length && ws <= Ts; Ds++) {
        let ls = ss[Ds],
          Fs = ws + ls.length;
        Fs >= fs && (Fs > Ts && (ls = ls.slice(0, Ts - ws)), ws < fs && (ls = ls.slice(fs - ws)), Ks ? (Qs[Qs.length - 1] += ls, Ks = !1) : Qs.push(ls)), ws = Fs + 1
      }
      return Qs
    }

    function ns(ss, Qs, fs) {
      return es(ss, [""], Qs, fs)
    }
    As.empty = new Ms([""], 0);
    class Ns {
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = Qs, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [ss], this.offsets = [Qs > 0 ? 1 : (ss instanceof Ms ? ss.text.length : ss.children.length) << 1]
      }
      nextInner(ss, Qs) {
        for (this.done = this.lineBreak = !1;;) {
          let fs = this.nodes.length - 1,
            Ts = this.nodes[fs],
            ws = this.offsets[fs],
            Ds = ws >> 1,
            Ks = Ts instanceof Ms ? Ts.text.length : Ts.children.length;
          if (Ds == (Qs > 0 ? Ks : 0)) {
            if (0 == fs) return this.done = !0, this.value = "", this;
            Qs > 0 && this.offsets[fs - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & ws) == (Qs > 0 ? 0 : 1)) {
            if (this.offsets[fs] += Qs, 0 == ss) return this.lineBreak = !0, this.value = "\n", this;
            ss--
          } else if (Ts instanceof Ms) {
            let ws = Ts.text[Ds + (Qs < 0 ? -1 : 0)];
            if (this.offsets[fs] += Qs, ws.length > Math.max(0, ss)) return this.value = 0 == ss ? ws : Qs > 0 ? ws.slice(ss) : ws.slice(0, ws.length - ss), this;
            ss -= ws.length
          } else {
            let ws = Ts.children[Ds + (Qs < 0 ? -1 : 0)];
            ss > ws.length ? (ss -= ws.length, this.offsets[fs] += Qs) : (Qs < 0 && this.offsets[fs]--, this.nodes.push(ws), this.offsets.push(Qs > 0 ? 1 : (ws instanceof Ms ? ws.text.length : ws.children.length) << 1))
          }
        }
      }
      next() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return ss < 0 && (this.nextInner(-ss, -this.dir), ss = this.value.length), this.nextInner(ss, this.dir)
      }
    }
    class cs {
      constructor(ss, Qs, fs) {
        this.value = "", this.done = !1, this.cursor = new Ns(ss, Qs > fs ? -1 : 1), this.pos = Qs > fs ? ss.length : 0, this.from = Math.min(Qs, fs), this.to = Math.max(Qs, fs)
      }
      nextInner(ss, Qs) {
        if (Qs < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        ss += Math.max(0, Qs < 0 ? this.pos - this.to : this.from - this.pos);
        let fs = Qs < 0 ? this.pos - this.from : this.to - this.pos;
        ss > fs && (ss = fs), fs -= ss;
        let {
          value: Ts
        } = this.cursor.next(ss);
        return this.pos += (Ts.length + ss) * Qs, this.value = Ts.length <= fs ? Ts : Qs < 0 ? Ts.slice(Ts.length - fs) : Ts.slice(0, fs), this.done = !this.value, this
      }
      next() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return ss < 0 ? ss = Math.max(ss, this.from - this.pos) : ss > 0 && (ss = Math.min(ss, this.to - this.pos)), this.nextInner(ss, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class Gs {
      constructor(ss) {
        this.inner = ss, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: Qs,
            lineBreak: fs,
            value: Ts
          } = this.inner.next(ss);
        return Qs && this.afterBreak ? (this.value = "", this.afterBreak = !1) : Qs ? (this.done = !0, this.value = "") : fs ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = Ts, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (As.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, Ns.prototype[Symbol.iterator] = cs.prototype[Symbol.iterator] = Gs.prototype[Symbol.iterator] = function() {
      return this
    });
    class Cs {
      constructor(ss, Qs, fs, Ts) {
        this.from = ss, this.to = Qs, this.number = fs, this.text = Ts
      }
      get length() {
        return this.to - this.from
      }
    }

    function ks(ss, Qs, fs) {
      return [Qs = Math.max(0, Math.min(ss.length, Qs)), Math.max(Qs, Math.min(ss.length, fs))]
    }

    function hs(ss, Qs) {
      return Fs(ss, Qs, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function Zs(ss, Qs) {
      let fs = ss.charCodeAt(Qs);
      if (!((Ts = fs) >= 55296 && Ts < 56320) || Qs + 1 == ss.length) return fs;
      var Ts;
      let ws = ss.charCodeAt(Qs + 1);
      return function(ss) {
        return ss >= 56320 && ss < 57344
      }(ws) ? ws - 56320 + (fs - 55296 << 10) + 65536 : fs
    }

    function Ls(ss) {
      return ss <= 65535 ? String.fromCharCode(ss) : (ss -= 65536, String.fromCharCode(55296 + (ss >> 10), 56320 + (1023 & ss)))
    }

    function ds(ss) {
      return ss < 65536 ? 1 : 2
    }
    const ts = /\r\n?|\n/;
    var rs = function(ss) {
      return ss[ss.Simple = 0] = "Simple", ss[ss.TrackDel = 1] = "TrackDel", ss[ss.TrackBefore = 2] = "TrackBefore", ss[ss.TrackAfter = 3] = "TrackAfter", ss
    }(rs || (rs = {}));
    class us {
      constructor(ss) {
        this.sections = ss
      }
      get length() {
        let ss = 0;
        for (let Qs = 0; Qs < this.sections.length; Qs += 2) ss += this.sections[Qs];
        return ss
      }
      get newLength() {
        let ss = 0;
        for (let Qs = 0; Qs < this.sections.length; Qs += 2) {
          let fs = this.sections[Qs + 1];
          ss += fs < 0 ? this.sections[Qs] : fs
        }
        return ss
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(ss) {
        for (let Qs = 0, fs = 0, Ts = 0; Qs < this.sections.length;) {
          let ws = this.sections[Qs++],
            Ds = this.sections[Qs++];
          Ds < 0 ? (ss(fs, Ts, ws), Ts += ws) : Ts += Ds, fs += ws
        }
      }
      iterChangedRanges(ss) {
        qs(this, ss, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let ss = [];
        for (let Qs = 0; Qs < this.sections.length;) {
          let fs = this.sections[Qs++],
            Ts = this.sections[Qs++];
          Ts < 0 ? ss.push(fs, Ts) : ss.push(Ts, fs)
        }
        return new us(ss)
      }
      composeDesc(ss) {
        return this.empty ? ss : ss.empty ? this : is(this, ss)
      }
      mapDesc(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return ss.empty ? this : ms(this, ss, Qs)
      }
      mapPos(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rs.Simple,
          Ts = 0,
          ws = 0;
        for (let Ds = 0; Ds < this.sections.length;) {
          let Ks = this.sections[Ds++],
            ls = this.sections[Ds++],
            Fs = Ts + Ks;
          if (ls < 0) {
            if (Fs > ss) return ws + (ss - Ts);
            ws += Ks
          } else {
            if (fs != rs.Simple && Fs >= ss && (fs == rs.TrackDel && Ts < ss && Fs > ss || fs == rs.TrackBefore && Ts < ss || fs == rs.TrackAfter && Fs > ss)) return null;
            if (Fs > ss || Fs == ss && Qs < 0 && !Ks) return ss == Ts || Qs < 0 ? ws : ws + ls;
            ws += ls
          }
          Ts = Fs
        }
        if (ss > Ts) throw new RangeError(`Position ${ss} is out of range for changeset of length ${Ts}`);
        return ws
      }
      touchesRange(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
        for (let fs = 0, Ts = 0; fs < this.sections.length && Ts <= Qs;) {
          let ws = Ts + this.sections[fs++];
          if (this.sections[fs++] >= 0 && Ts <= Qs && ws >= ss) return !(Ts < ss && ws > Qs) || "cover";
          Ts = ws
        }
        return !1
      }
      toString() {
        let ss = "";
        for (let Qs = 0; Qs < this.sections.length;) {
          let fs = this.sections[Qs++],
            Ts = this.sections[Qs++];
          ss += (ss ? " " : "") + fs + (Ts >= 0 ? ":" + Ts : "")
        }
        return ss
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(ss) {
        if (!Array.isArray(ss) || ss.length % 2 || ss.some((ss => "number" != typeof ss))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new us(ss)
      }
      static create(ss) {
        return new us(ss)
      }
    }
    class Is extends us {
      constructor(ss, Qs) {
        super(ss), this.inserted = Qs
      }
      apply(ss) {
        if (this.length != ss.length) throw new RangeError("Applying change set to a document with the wrong length");
        return qs(this, ((Qs, fs, Ts, ws, Ds) => ss = ss.replace(Ts, Ts + (fs - Qs), Ds)), !1), ss
      }
      mapDesc(ss) {
        return ms(this, ss, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(ss) {
        let Qs = this.sections.slice(),
          fs = [];
        for (let Ts = 0, ws = 0; Ts < Qs.length; Ts += 2) {
          let Ds = Qs[Ts],
            Ks = Qs[Ts + 1];
          if (Ks >= 0) {
            Qs[Ts] = Ks, Qs[Ts + 1] = Ds;
            let ls = Ts >> 1;
            for (; fs.length < ls;) fs.push(As.empty);
            fs.push(Ds ? ss.slice(ws, ws + Ds) : As.empty)
          }
          ws += Ds
        }
        return new Is(Qs, fs)
      }
      compose(ss) {
        return this.empty ? ss : ss.empty ? this : is(this, ss, !0)
      }
      map(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return ss.empty ? this : ms(this, ss, Qs, !0)
      }
      iterChanges(ss) {
        qs(this, ss, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return us.create(this.sections)
      }
      filter(ss) {
        let Qs = [],
          fs = [],
          Ts = [],
          ws = new Vs(this);
        ss: for (let Ds = 0, Ks = 0;;) {
          let ls = Ds == ss.length ? 1e9 : ss[Ds++];
          for (; Ks < ls || Ks == ls && 0 == ws.len;) {
            if (ws.done) break ss;
            let ss = Math.min(ws.len, ls - Ks);
            ps(Ts, ss, -1);
            let Ds = -1 == ws.ins ? -1 : 0 == ws.off ? ws.ins : 0;
            ps(Qs, ss, Ds), Ds > 0 && xs(fs, Qs, ws.text), ws.forward(ss), Ks += ss
          }
          let Fs = ss[Ds++];
          for (; Ks < Fs;) {
            if (ws.done) break ss;
            let ss = Math.min(ws.len, Fs - Ks);
            ps(Qs, ss, -1), ps(Ts, ss, -1 == ws.ins ? -1 : 0 == ws.off ? ws.ins : 0), ws.forward(ss), Ks += ss
          }
        }
        return {
          changes: new Is(Qs, fs),
          filtered: us.create(Ts)
        }
      }
      toJSON() {
        let ss = [];
        for (let Qs = 0; Qs < this.sections.length; Qs += 2) {
          let fs = this.sections[Qs],
            Ts = this.sections[Qs + 1];
          Ts < 0 ? ss.push(fs) : 0 == Ts ? ss.push([fs]) : ss.push([fs].concat(this.inserted[Qs >> 1].toJSON()))
        }
        return ss
      }
      static of (ss, Qs, fs) {
        let Ts = [],
          ws = [],
          Ds = 0,
          Ks = null;

        function ls() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !Ts.length) return;
          Ds < Qs && ps(Ts, Qs - Ds, -1);
          let ss = new Is(Ts, ws);
          Ks = Ks ? Ks.compose(ss.map(Ks)) : ss, Ts = [], ws = [], Ds = 0
        }
        return function ss(Fs) {
          if (Array.isArray(Fs))
            for (let Qs of Fs) ss(Qs);
          else if (Fs instanceof Is) {
            if (Fs.length != Qs) throw new RangeError(`Mismatched change set length (got ${Fs.length}, expected ${Qs})`);
            ls(), Ks = Ks ? Ks.compose(Fs.map(Ks)) : Fs
          } else {
            let {
              from: ss,
              to: Ks = ss,
              insert: vs
            } = Fs;
            if (ss > Ks || ss < 0 || Ks > Qs) throw new RangeError(`Invalid change range ${ss} to ${Ks} (in doc of length ${Qs})`);
            let Us = vs ? "string" == typeof vs ? As.of(vs.split(fs || ts)) : vs : As.empty,
              Hs = Us.length;
            if (ss == Ks && 0 == Hs) return;
            ss < Ds && ls(), ss > Ds && ps(Ts, ss - Ds, -1), ps(Ts, Ks - ss, Hs), xs(ws, Ts, Us), Ds = Ks
          }
        }(ss), ls(!Ks), Ks
      }
      static empty(ss) {
        return new Is(ss ? [ss, -1] : [], [])
      }
      static fromJSON(ss) {
        if (!Array.isArray(ss)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let Qs = [],
          fs = [];
        for (let Ts = 0; Ts < ss.length; Ts++) {
          let ws = ss[Ts];
          if ("number" == typeof ws) Qs.push(ws, -1);
          else {
            if (!Array.isArray(ws) || "number" != typeof ws[0] || ws.some(((ss, Qs) => Qs && "string" != typeof ss))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == ws.length) Qs.push(ws[0], 0);
            else {
              for (; fs.length < Ts;) fs.push(As.empty);
              fs[Ts] = As.of(ws.slice(1)), Qs.push(ws[0], fs[Ts].length)
            }
          }
        }
        return new Is(Qs, fs)
      }
      static createSet(ss, Qs) {
        return new Is(ss, Qs)
      }
    }

    function ps(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == Qs && fs <= 0) return;
      let ws = ss.length - 2;
      ws >= 0 && fs <= 0 && fs == ss[ws + 1] ? ss[ws] += Qs : ws >= 0 && 0 == Qs && 0 == ss[ws] ? ss[ws + 1] += fs : Ts ? (ss[ws] += Qs, ss[ws + 1] += fs) : ss.push(Qs, fs)
    }

    function xs(ss, Qs, fs) {
      if (0 == fs.length) return;
      let Ts = Qs.length - 2 >> 1;
      if (Ts < ss.length) ss[ss.length - 1] = ss[ss.length - 1].append(fs);
      else {
        for (; ss.length < Ts;) ss.push(As.empty);
        ss.push(fs)
      }
    }

    function qs(ss, Qs, fs) {
      let Ts = ss.inserted;
      for (let ws = 0, Ds = 0, Ks = 0; Ks < ss.sections.length;) {
        let ls = ss.sections[Ks++],
          Fs = ss.sections[Ks++];
        if (Fs < 0) ws += ls, Ds += ls;
        else {
          let vs = ws,
            Us = Ds,
            Hs = As.empty;
          for (; vs += ls, Us += Fs, Fs && Ts && (Hs = Hs.append(Ts[Ks - 2 >> 1])), !(fs || Ks == ss.sections.length || ss.sections[Ks + 1] < 0);) ls = ss.sections[Ks++], Fs = ss.sections[Ks++];
          Qs(ws, vs, Ds, Us, Hs), ws = vs, Ds = Us
        }
      }
    }

    function ms(ss, Qs, fs) {
      let Ts = [],
        ws = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        Ds = new Vs(ss),
        Ks = new Vs(Qs),
        ls = 0;
      for (let Fs = -1;;) {
        if (++ls > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (Ds.done && Ks.len || Ks.done && Ds.len) throw new Error("Mismatched change set lengths");
        if (-1 == Ds.ins && -1 == Ks.ins) {
          let ss = Math.min(Ds.len, Ks.len);
          ps(Ts, ss, -1), Ds.forward(ss), Ks.forward(ss)
        } else if (Ks.ins >= 0 && (Ds.ins < 0 || Fs == Ds.i || 0 == Ds.off && (Ks.len < Ds.len || Ks.len == Ds.len && !fs))) {
          let ss = Ks.len;
          for (ps(Ts, Ks.ins, -1); ss;) {
            if (++ls > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let Qs = Math.min(Ds.len, ss);
            Ds.ins >= 0 && Fs < Ds.i && Ds.len <= Qs && (ps(Ts, 0, Ds.ins), ws && xs(ws, Ts, Ds.text), Fs = Ds.i), Ds.forward(Qs), ss -= Qs
          }
          Ks.next()
        } else {
          if (!(Ds.ins >= 0)) {
            if (Ds.done && Ks.done) return ws ? Is.createSet(Ts, ws) : us.create(Ts);
            throw new Error("Mismatched change set lengths")
          } {
            let ss = 0,
              Qs = Ds.len;
            for (; Qs;) {
              if (++ls > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == Ks.ins) {
                let fs = Math.min(Qs, Ks.len);
                ss += fs, Qs -= fs, Ks.forward(fs)
              } else {
                if (!(0 == Ks.ins && Ks.len < Qs)) break;
                Qs -= Ks.len, Ks.next()
              }
            }
            ps(Ts, ss, Fs < Ds.i ? Ds.ins : 0), ws && Fs < Ds.i && xs(ws, Ts, Ds.text), Fs = Ds.i, Ds.forward(Ds.len - Qs)
          }
        }
      }
    }

    function is(ss, Qs) {
      let fs = [],
        Ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        ws = new Vs(ss),
        Ds = new Vs(Qs),
        Ks = 0;
      for (let ls = !1;;) {
        if (++Ks > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (ws.done && Ds.done) return Ts ? Is.createSet(fs, Ts) : us.create(fs);
        if (0 == ws.ins) ps(fs, ws.len, 0, ls), ws.next();
        else if (0 != Ds.len || Ds.done) {
          if (ws.done || Ds.done) throw new Error("Mismatched change set lengths");
          {
            let ss = Math.min(ws.len2, Ds.len),
              Qs = fs.length;
            if (-1 == ws.ins) {
              let Qs = -1 == Ds.ins ? -1 : Ds.off ? 0 : Ds.ins;
              ps(fs, ss, Qs, ls), Ts && Qs && xs(Ts, fs, Ds.text)
            } else - 1 == Ds.ins ? (ps(fs, ws.off ? 0 : ws.len, ss, ls), Ts && xs(Ts, fs, ws.textBit(ss))) : (ps(fs, ws.off ? 0 : ws.len, Ds.off ? 0 : Ds.ins, ls), Ts && !Ds.off && xs(Ts, fs, Ds.text));
            ls = (ws.ins > ss || Ds.ins >= 0 && Ds.len > ss) && (ls || fs.length > Qs), ws.forward2(ss), Ds.forward(ss)
          }
        } else ps(fs, 0, Ds.ins, ls), Ts && xs(Ts, fs, Ds.text), Ds.next()
      }
    }
    class Vs {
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
        } = this.set, Qs = this.i - 2 >> 1;
        return Qs >= ss.length ? As.empty : ss[Qs]
      }
      textBit(ss) {
        let {
          inserted: Qs
        } = this.set, fs = this.i - 2 >> 1;
        return fs >= Qs.length && !ss ? As.empty : Qs[fs].slice(this.off, null == ss ? void 0 : this.off + ss)
      }
      forward(ss) {
        ss == this.len ? this.next() : (this.len -= ss, this.off += ss)
      }
      forward2(ss) {
        -1 == this.ins ? this.forward(ss) : ss == this.ins ? this.next() : (this.ins -= ss, this.off += ss)
      }
    }
    class Es {
      constructor(ss, Qs, fs) {
        this.from = ss, this.to = Qs, this.flags = fs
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
        let Qs, fs, Ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? Qs = fs = ss.mapPos(this.from, Ts) : (Qs = ss.mapPos(this.from, 1), fs = ss.mapPos(this.to, -1)), Qs == this.from && fs == this.to ? this : new Es(Qs, fs, this.flags)
      }
      extend(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss,
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (ss <= this.anchor && Qs >= this.anchor) return zs.range(ss, Qs, void 0, void 0, fs);
        let Ts = Math.abs(ss - this.anchor) > Math.abs(Qs - this.anchor) ? ss : Qs;
        return zs.range(this.anchor, Ts, void 0, void 0, fs)
      }
      eq(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == ss.anchor && this.head == ss.head && this.goalColumn == ss.goalColumn && (!Qs || !this.empty || this.assoc == ss.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(ss) {
        if (!ss || "number" != typeof ss.anchor || "number" != typeof ss.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return zs.range(ss.anchor, ss.head)
      }
      static create(ss, Qs, fs) {
        return new Es(ss, Qs, fs)
      }
    }
    class zs {
      constructor(ss, Qs) {
        this.DM = ss, this.mainIndex = Qs
      }
      map(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return ss.empty ? this : zs.create(this.DM.map((fs => fs.map(ss, Qs))), this.mainIndex)
      }
      eq(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.DM.length != ss.DM.length || this.mainIndex != ss.mainIndex) return !1;
        for (let fs = 0; fs < this.DM.length; fs++)
          if (!this.DM[fs].eq(ss.DM[fs], Qs)) return !1;
        return !0
      }
      get main() {
        return this.DM[this.mainIndex]
      }
      asSingle() {
        return 1 == this.DM.length ? this : new zs([this.main], 0)
      }
      addRange(ss) {
        let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return zs.create([ss].concat(this.DM), Qs ? 0 : this.mainIndex + 1)
      }
      replaceRange(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          fs = this.DM.slice();
        return fs[Qs] = ss, zs.create(fs, this.mainIndex)
      }
      toJSON() {
        return {
          DM: this.DM.map((ss => ss.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(ss) {
        if (!ss || !Array.isArray(ss.DM) || "number" != typeof ss.main || ss.main >= ss.DM.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new zs(ss.DM.map((ss => Es.fromJSON(ss))), ss.main)
      }
      static single(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
        return new zs([zs.range(ss, Qs)], 0)
      }
      static create(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == ss.length) throw new RangeError("A selection needs at least one range");
        for (let fs = 0, Ts = 0; Ts < ss.length; Ts++) {
          let ws = ss[Ts];
          if (ws.empty ? ws.from <= fs : ws.from < fs) return zs.normalized(ss.slice(), Qs);
          fs = ws.to
        }
        return new zs(ss, Qs)
      }
      static cursor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          fs = arguments.length > 2 ? arguments[2] : void 0,
          Ts = arguments.length > 3 ? arguments[3] : void 0;
        return Es.create(ss, ss, (0 == Qs ? 0 : Qs < 0 ? 8 : 16) | (null == fs ? 7 : Math.min(6, fs)) | (null !== Ts && void 0 !== Ts ? Ts : 16777215) << 6)
      }
      static range(ss, Qs, fs, Ts, ws) {
        let Ds = (null !== fs && void 0 !== fs ? fs : 16777215) << 6 | (null == Ts ? 7 : Math.min(6, Ts));
        return ws || ss == Qs || (ws = Qs < ss ? 1 : -1), Qs < ss ? Es.create(Qs, ss, 48 | Ds) : Es.create(ss, Qs, (ws ? ws < 0 ? 8 : 16 : 0) | Ds)
      }
      static normalized(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          fs = ss[Qs];
        ss.sort(((ss, Qs) => ss.from - Qs.from)), Qs = ss.indexOf(fs);
        for (let Ts = 1; Ts < ss.length; Ts++) {
          let fs = ss[Ts],
            ws = ss[Ts - 1];
          if (fs.empty ? fs.from <= ws.to : fs.from < ws.to) {
            let Ds = ws.from,
              Ks = Math.max(fs.to, ws.to);
            Ts <= Qs && Qs--, ss.splice(--Ts, 2, fs.anchor > fs.head ? zs.range(Ks, Ds) : zs.range(Ds, Ks))
          }
        }
        return new zs(ss, Qs)
      }
    }

    function Ys(ss, Qs) {
      for (let fs of ss.DM)
        if (fs.to > Qs) throw new RangeError("Selection points outside of document")
    }
    let gs = 0;
    class bs {
      constructor(ss, Qs, fs, Ts, ws) {
        this.combine = ss, this.compareInput = Qs, this.compare = fs, this.isStatic = Ts, this.id = gs++, this.default = ss([]), this.extensions = "function" == typeof ws ? ws(this) : ws
      }
      get reader() {
        return this
      }
      static define() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new bs(ss.combine || (ss => ss), ss.compareInput || ((ss, Qs) => ss === Qs), ss.compare || (ss.combine ? (ss, Qs) => ss === Qs : Ws), !!ss.static, ss.enables)
      }
      of(ss) {
        return new Xs([], this, 0, ss)
      }
      compute(ss, Qs) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new Xs(ss, this, 1, Qs)
      }
      computeN(ss, Qs) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new Xs(ss, this, 2, Qs)
      }
      from(ss, Qs) {
        return Qs || (Qs = ss => ss), this.compute([ss], (fs => Qs(fs.field(ss))))
      }
    }

    function Ws(ss, Qs) {
      return ss == Qs || ss.length == Qs.length && ss.every(((ss, fs) => ss === Qs[fs]))
    }
    class Xs {
      constructor(ss, Qs, fs, Ts) {
        this.dependencies = ss, this.facet = Qs, this.type = fs, this.value = Ts, this.id = gs++
      }
      dynamicSlot(ss) {
        var Qs;
        let fs = this.value,
          Ts = this.facet.compareInput,
          ws = this.id,
          Ds = ss[ws] >> 1,
          Ks = 2 == this.type,
          ls = !1,
          Fs = !1,
          vs = [];
        for (let Us of this.dependencies) "doc" == Us ? ls = !0 : "selection" == Us ? Fs = !0 : 0 == (1 & (null !== (Qs = ss[Us.id]) && void 0 !== Qs ? Qs : 1)) && vs.push(ss[Us.id]);
        return {
          create: ss => (ss.values[Ds] = fs(ss), 1),
          update(ss, Qs) {
            if (ls && Qs.docChanged || Fs && (Qs.docChanged || Qs.selection) || Ps(ss, vs)) {
              let Qs = fs(ss);
              if (Ks ? !Rs(Qs, ss.values[Ds], Ts) : !Ts(Qs, ss.values[Ds])) return ss.values[Ds] = Qs, 1
            }
            return 0
          },
          reconfigure: (ss, Qs) => {
            let ls, Fs = Qs.config.address[ws];
            if (null != Fs) {
              let ws = aQ(Qs, Fs);
              if (this.dependencies.every((fs => fs instanceof bs ? Qs.facet(fs) === ss.facet(fs) : !(fs instanceof sQ) || Qs.field(fs, !1) == ss.field(fs, !1))) || (Ks ? Rs(ls = fs(ss), ws, Ts) : Ts(ls = fs(ss), ws))) return ss.values[Ds] = ws, 0
            } else ls = fs(ss);
            return ss.values[Ds] = ls, 1
          }
        }
      }
    }

    function Rs(ss, Qs, fs) {
      if (ss.length != Qs.length) return !1;
      for (let Ts = 0; Ts < ss.length; Ts++)
        if (!fs(ss[Ts], Qs[Ts])) return !1;
      return !0
    }

    function Ps(ss, Qs) {
      let fs = !1;
      for (let Ts of Qs) 1 & HQ(ss, Ts) && (fs = !0);
      return fs
    }

    function os(ss, Qs, fs) {
      let Ts = fs.map((Qs => ss[Qs.id])),
        ws = fs.map((ss => ss.type)),
        Ds = Ts.filter((ss => !(1 & ss))),
        Ks = ss[Qs.id] >> 1;

      function ls(ss) {
        let fs = [];
        for (let Qs = 0; Qs < Ts.length; Qs++) {
          let Ds = aQ(ss, Ts[Qs]);
          if (2 == ws[Qs])
            for (let ss of Ds) fs.push(ss);
          else fs.push(Ds)
        }
        return Qs.combine(fs)
      }
      return {
        create(ss) {
          for (let Qs of Ts) HQ(ss, Qs);
          return ss.values[Ks] = ls(ss), 1
        },
        update(ss, fs) {
          if (!Ps(ss, Ds)) return 0;
          let Ts = ls(ss);
          return Qs.compare(Ts, ss.values[Ks]) ? 0 : (ss.values[Ks] = Ts, 1)
        },
        reconfigure(ss, ws) {
          let Ds = Ps(ss, Ts),
            Fs = ws.config.facets[Qs.id],
            vs = ws.facet(Qs);
          if (Fs && !Ds && Ws(fs, Fs)) return ss.values[Ks] = vs, 0;
          let Us = ls(ss);
          return Qs.compare(Us, vs) ? (ss.values[Ks] = vs, 0) : (ss.values[Ks] = Us, 1)
        }
      }
    }
    const Ss = bs.define({
      static: !0
    });
    class sQ {
      constructor(ss, Qs, fs, Ts, ws) {
        this.id = ss, this.createF = Qs, this.updateF = fs, this.compareF = Ts, this.spec = ws, this.provides = void 0
      }
      static define(ss) {
        let Qs = new sQ(gs++, ss.create, ss.update, ss.compare || ((ss, Qs) => ss === Qs), ss);
        return ss.provide && (Qs.provides = ss.provide(Qs)), Qs
      }
      create(ss) {
        let Qs = ss.facet(Ss).find((ss => ss.field == this));
        return ((null === Qs || void 0 === Qs ? void 0 : Qs.create) || this.createF)(ss)
      }
      slot(ss) {
        let Qs = ss[this.id] >> 1;
        return {
          create: ss => (ss.values[Qs] = this.create(ss), 1),
          update: (ss, fs) => {
            let Ts = ss.values[Qs],
              ws = this.updateF(Ts, fs);
            return this.compareF(Ts, ws) ? 0 : (ss.values[Qs] = ws, 1)
          },
          reconfigure: (ss, fs) => {
            let Ts, ws = ss.facet(Ss),
              Ds = fs.facet(Ss);
            return (Ts = ws.find((ss => ss.field == this))) && Ts != Ds.find((ss => ss.field == this)) ? (ss.values[Qs] = Ts.create(ss), 1) : null != fs.config.address[this.id] ? (ss.values[Qs] = fs.field(this), 0) : (ss.values[Qs] = this.create(ss), 1)
          }
        }
      }
      init(ss) {
        return [this, Ss.of({
          field: this,
          create: ss
        })]
      }
      get extension() {
        return this
      }
    }
    const QQ = 4,
      fQ = 3,
      TQ = 2,
      wQ = 1;

    function DQ(ss) {
      return Qs => new lQ(Qs, ss)
    }
    const KQ = {
      highest: DQ(0),
      high: DQ(wQ),
      default: DQ(TQ),
      low: DQ(fQ),
      lowest: DQ(QQ)
    };
    class lQ {
      constructor(ss, Qs) {
        this.inner = ss, this.prec = Qs
      }
    }
    class FQ {
      of(ss) {
        return new vQ(this, ss)
      }
      reconfigure(ss) {
        return FQ.reconfigure.of({
          compartment: this,
          extension: ss
        })
      }
      get(ss) {
        return ss.config.compartments.get(this)
      }
    }
    class vQ {
      constructor(ss, Qs) {
        this.compartment = ss, this.inner = Qs
      }
    }
    class UQ {
      constructor(ss, Qs, fs, Ts, ws, Ds) {
        for (this.base = ss, this.compartments = Qs, this.dynamicSlots = fs, this.address = Ts, this.staticValues = ws, this.facets = Ds, this.statusTemplate = []; this.statusTemplate.length < fs.length;) this.statusTemplate.push(0)
      }
      staticFacet(ss) {
        let Qs = this.address[ss.id];
        return null == Qs ? ss.default : this.staticValues[Qs >> 1]
      }
      static resolve(ss, Qs, fs) {
        let Ts = [],
          ws = Object.create(null),
          Ds = new Map;
        for (let Hs of function(ss, Qs, fs) {
            let Ts = [
                [],
                [],
                [],
                [],
                []
              ],
              ws = new Map;

            function Ds(ss, Ks) {
              let ls = ws.get(ss);
              if (null != ls) {
                if (ls <= Ks) return;
                let Qs = Ts[ls].indexOf(ss);
                Qs > -1 && Ts[ls].splice(Qs, 1), ss instanceof vQ && fs.delete(ss.compartment)
              }
              if (ws.set(ss, Ks), Array.isArray(ss))
                for (let Qs of ss) Ds(Qs, Ks);
              else if (ss instanceof vQ) {
                if (fs.has(ss.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let Ts = Qs.get(ss.compartment) || ss.inner;
                fs.set(ss.compartment, Ts), Ds(Ts, Ks)
              } else if (ss instanceof lQ) Ds(ss.inner, ss.prec);
              else if (ss instanceof sQ) Ts[Ks].push(ss), ss.provides && Ds(ss.provides, Ks);
              else if (ss instanceof Xs) Ts[Ks].push(ss), ss.facet.extensions && Ds(ss.facet.extensions, TQ);
              else {
                let Qs = ss.extension;
                if (!Qs) throw new Error(`Unrecognized extension value in extension set (${ss}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                Ds(Qs, Ks)
              }
            }
            return Ds(ss, TQ), Ts.reduce(((ss, Qs) => ss.concat(Qs)))
          }(ss, Qs, Ds)) Hs instanceof sQ ? Ts.push(Hs) : (ws[Hs.facet.id] || (ws[Hs.facet.id] = [])).push(Hs);
        let Ks = Object.create(null),
          ls = [],
          Fs = [];
        for (let Hs of Ts) Ks[Hs.id] = Fs.length << 1, Fs.push((ss => Hs.slot(ss)));
        let vs = null === fs || void 0 === fs ? void 0 : fs.config.facets;
        for (let Hs in ws) {
          let ss = ws[Hs],
            Qs = ss[0].facet,
            Ts = vs && vs[Hs] || [];
          if (ss.every((ss => 0 == ss.type)))
            if (Ks[Qs.id] = ls.length << 1 | 1, Ws(Ts, ss)) ls.push(fs.facet(Qs));
            else {
              let Ts = Qs.combine(ss.map((ss => ss.value)));
              ls.push(fs && Qs.compare(Ts, fs.facet(Qs)) ? fs.facet(Qs) : Ts)
            }
          else {
            for (let Qs of ss) 0 == Qs.type ? (Ks[Qs.id] = ls.length << 1 | 1, ls.push(Qs.value)) : (Ks[Qs.id] = Fs.length << 1, Fs.push((ss => Qs.dynamicSlot(ss))));
            Ks[Qs.id] = Fs.length << 1, Fs.push((fs => os(fs, Qs, ss)))
          }
        }
        let Us = Fs.map((ss => ss(Ks)));
        return new UQ(ss, Ds, Us, Ks, ls, ws)
      }
    }

    function HQ(ss, Qs) {
      if (1 & Qs) return 2;
      let fs = Qs >> 1,
        Ts = ss.status[fs];
      if (4 == Ts) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & Ts) return Ts;
      ss.status[fs] = 4;
      let ws = ss.computeSlot(ss, ss.config.dynamicSlots[fs]);
      return ss.status[fs] = 2 | ws
    }

    function aQ(ss, Qs) {
      return 1 & Qs ? ss.config.staticValues[Qs >> 1] : ss.values[Qs >> 1]
    }
    const BQ = bs.define(),
      OQ = bs.define({
        combine: ss => ss.some((ss => ss)),
        static: !0
      }),
      AQ = bs.define({
        combine: ss => ss.length ? ss[0] : void 0,
        static: !0
      }),
      MQ = bs.define(),
      yQ = bs.define(),
      eQ = bs.define(),
      nQ = bs.define({
        combine: ss => !!ss.length && ss[0]
      });
    class NQ {
      constructor(ss, Qs) {
        this.type = ss, this.value = Qs
      }
      static define() {
        return new cQ
      }
    }
    class cQ {
      of(ss) {
        return new NQ(this, ss)
      }
    }
    class GQ {
      constructor(ss) {
        this.map = ss
      }
      of(ss) {
        return new jQ(this, ss)
      }
    }
    class jQ {
      constructor(ss, Qs) {
        this.type = ss, this.value = Qs
      }
      map(ss) {
        let Qs = this.type.map(this.value, ss);
        return void 0 === Qs ? void 0 : Qs == this.value ? this : new jQ(this.type, Qs)
      }
      is(ss) {
        return this.type == ss
      }
      static define() {
        return new GQ((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (ss => ss))
      }
      static mapEffects(ss, Qs) {
        if (!ss.length) return ss;
        let fs = [];
        for (let Ts of ss) {
          let ss = Ts.map(Qs);
          ss && fs.push(ss)
        }
        return fs
      }
    }
    jQ.reconfigure = jQ.define(), jQ.appendConfig = jQ.define();
    class CQ {
      constructor(ss, Qs, fs, Ts, ws, Ds) {
        this.startState = ss, this.changes = Qs, this.selection = fs, this.effects = Ts, this.annotations = ws, this.scrollIntoView = Ds, this._doc = null, this._state = null, fs && Ys(fs, Qs.newLength), ws.some((ss => ss.type == CQ.time)) || (this.annotations = ws.concat(CQ.time.of(Date.now())))
      }
      static create(ss, Qs, fs, Ts, ws, Ds) {
        return new CQ(ss, Qs, fs, Ts, ws, Ds)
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
        for (let Qs of this.annotations)
          if (Qs.type == ss) return Qs.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(ss) {
        let Qs = this.annotation(CQ.userEvent);
        return !(!Qs || !(Qs == ss || Qs.length > ss.length && Qs.slice(0, ss.length) == ss && "." == Qs[ss.length]))
      }
    }

    function kQ(ss, Qs) {
      let fs = [];
      for (let Ts = 0, ws = 0;;) {
        let Ds, Ks;
        if (Ts < ss.length && (ws == Qs.length || Qs[ws] >= ss[Ts])) Ds = ss[Ts++], Ks = ss[Ts++];
        else {
          if (!(ws < Qs.length)) return fs;
          Ds = Qs[ws++], Ks = Qs[ws++]
        }!fs.length || fs[fs.length - 1] < Ds ? fs.push(Ds, Ks) : fs[fs.length - 1] < Ks && (fs[fs.length - 1] = Ks)
      }
    }

    function hQ(ss, Qs, fs) {
      var Ts;
      let ws, Ds, Ks;
      return fs ? (ws = Qs.changes, Ds = Is.empty(Qs.changes.length), Ks = ss.changes.compose(Qs.changes)) : (ws = Qs.changes.map(ss.changes), Ds = ss.changes.mapDesc(Qs.changes, !0), Ks = ss.changes.compose(ws)), {
        changes: Ks,
        selection: Qs.selection ? Qs.selection.map(Ds) : null === (Ts = ss.selection) || void 0 === Ts ? void 0 : Ts.map(ws),
        effects: jQ.mapEffects(ss.effects, ws).concat(jQ.mapEffects(Qs.effects, Ds)),
        annotations: ss.annotations.length ? ss.annotations.concat(Qs.annotations) : Qs.annotations,
        scrollIntoView: ss.scrollIntoView || Qs.scrollIntoView
      }
    }

    function ZQ(ss, Qs, fs) {
      let Ts = Qs.selection,
        ws = tQ(Qs.annotations);
      return Qs.userEvent && (ws = ws.concat(CQ.userEvent.of(Qs.userEvent))), {
        changes: Qs.changes instanceof Is ? Qs.changes : Is.of(Qs.changes || [], fs, ss.facet(AQ)),
        selection: Ts && (Ts instanceof zs ? Ts : zs.single(Ts.anchor, Ts.head)),
        effects: tQ(Qs.effects),
        annotations: ws,
        scrollIntoView: !!Qs.scrollIntoView
      }
    }

    function LQ(ss, Qs, fs) {
      let Ts = ZQ(ss, Qs.length ? Qs[0] : {}, ss.doc.length);
      Qs.length && !1 === Qs[0].filter && (fs = !1);
      for (let Ds = 1; Ds < Qs.length; Ds++) {
        !1 === Qs[Ds].filter && (fs = !1);
        let ws = !!Qs[Ds].sequential;
        Ts = hQ(Ts, ZQ(ss, Qs[Ds], ws ? Ts.changes.newLength : ss.doc.length), ws)
      }
      let ws = CQ.create(ss, Ts.changes, Ts.selection, Ts.effects, Ts.annotations, Ts.scrollIntoView);
      return function(ss) {
        let Qs = ss.startState,
          fs = Qs.facet(eQ),
          Ts = ss;
        for (let ws = fs.length - 1; ws >= 0; ws--) {
          let Ds = fs[ws](ss);
          Ds && Object.keys(Ds).length && (Ts = hQ(Ts, ZQ(Qs, Ds, ss.changes.newLength), !0))
        }
        return Ts == ss ? ss : CQ.create(Qs, ss.changes, ss.selection, Ts.effects, Ts.annotations, Ts.scrollIntoView)
      }(fs ? function(ss) {
        let Qs = ss.startState,
          fs = !0;
        for (let ws of Qs.facet(MQ)) {
          let Qs = ws(ss);
          if (!1 === Qs) {
            fs = !1;
            break
          }
          Array.isArray(Qs) && (fs = !0 === fs ? Qs : kQ(fs, Qs))
        }
        if (!0 !== fs) {
          let Ts, ws;
          if (!1 === fs) ws = ss.changes.invertedDesc, Ts = Is.empty(Qs.doc.length);
          else {
            let Qs = ss.changes.filter(fs);
            Ts = Qs.changes, ws = Qs.filtered.mapDesc(Qs.changes).invertedDesc
          }
          ss = CQ.create(Qs, Ts, ss.selection && ss.selection.map(ws), jQ.mapEffects(ss.effects, ws), ss.annotations, ss.scrollIntoView)
        }
        let Ts = Qs.facet(yQ);
        for (let ws = Ts.length - 1; ws >= 0; ws--) {
          let fs = Ts[ws](ss);
          ss = fs instanceof CQ ? fs : Array.isArray(fs) && 1 == fs.length && fs[0] instanceof CQ ? fs[0] : LQ(Qs, tQ(fs), !1)
        }
        return ss
      }(ws) : ws)
    }
    CQ.time = NQ.define(), CQ.userEvent = NQ.define(), CQ.addToHistory = NQ.define(), CQ.remote = NQ.define();
    const dQ = [];

    function tQ(ss) {
      return null == ss ? dQ : Array.isArray(ss) ? ss : [ss]
    }
    var JQ = function(ss) {
      return ss[ss.Word = 0] = "Word", ss[ss.Space = 1] = "Space", ss[ss.Other = 2] = "Other", ss
    }(JQ || (JQ = {}));
    const rQ = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let uQ;
    try {
      uQ = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (wf) {}

    function IQ(ss) {
      return Qs => {
        if (!/\S/.test(Qs)) return JQ.Space;
        if (function(ss) {
            if (uQ) return uQ.test(ss);
            for (let Qs = 0; Qs < ss.length; Qs++) {
              let fs = ss[Qs];
              if (/\w/.test(fs) || fs > "\x80" && (fs.toUpperCase() != fs.toLowerCase() || rQ.test(fs))) return !0
            }
            return !1
          }(Qs)) return JQ.Word;
        for (let fs = 0; fs < ss.length; fs++)
          if (Qs.indexOf(ss[fs]) > -1) return JQ.Word;
        return JQ.Other
      }
    }
    class pQ {
      constructor(ss, Qs, fs, Ts, ws, Ds) {
        this.config = ss, this.doc = Qs, this.selection = fs, this.values = Ts, this.status = ss.statusTemplate.slice(), this.computeSlot = ws, Ds && (Ds._state = this);
        for (let Ks = 0; Ks < this.config.dynamicSlots.length; Ks++) HQ(this, Ks << 1);
        this.computeSlot = null
      }
      field(ss) {
        let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          fs = this.config.address[ss.id];
        if (null != fs) return HQ(this, fs), aQ(this, fs);
        if (Qs) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
        return LQ(this, Qs, !0)
      }
      applyTransaction(ss) {
        let Qs, fs = this.config,
          {
            base: Ts,
            compartments: ws
          } = fs;
        for (let Ks of ss.effects) Ks.is(FQ.reconfigure) ? (fs && (ws = new Map, fs.compartments.forEach(((ss, Qs) => ws.set(Qs, ss))), fs = null), ws.set(Ks.value.compartment, Ks.value.extension)) : Ks.is(jQ.reconfigure) ? (fs = null, Ts = Ks.value) : Ks.is(jQ.appendConfig) && (fs = null, Ts = tQ(Ts).concat(Ks.value));
        if (fs) Qs = ss.startState.values.slice();
        else {
          fs = UQ.resolve(Ts, ws, this), Qs = new pQ(fs, this.doc, this.selection, fs.dynamicSlots.map((() => null)), ((ss, Qs) => Qs.reconfigure(ss, this)), null).values
        }
        let Ds = ss.startState.facet(OQ) ? ss.newSelection : ss.newSelection.asSingle();
        new pQ(fs, ss.newDoc, Ds, Qs, ((Qs, fs) => fs.update(Qs, ss)), ss)
      }
      replaceSelection(ss) {
        return "string" == typeof ss && (ss = this.toText(ss)), this.changeByRange((Qs => ({
          changes: {
            from: Qs.from,
            to: Qs.to,
            insert: ss
          },
          range: zs.cursor(Qs.from + ss.length)
        })))
      }
      changeByRange(ss) {
        let Qs = this.selection,
          fs = ss(Qs.DM[0]),
          Ts = this.changes(fs.changes),
          ws = [fs.range],
          Ds = tQ(fs.effects);
        for (let Ks = 1; Ks < Qs.DM.length; Ks++) {
          let fs = ss(Qs.DM[Ks]),
            ls = this.changes(fs.changes),
            Fs = ls.map(Ts);
          for (let ss = 0; ss < Ks; ss++) ws[ss] = ws[ss].map(Fs);
          let vs = Ts.mapDesc(ls, !0);
          ws.push(fs.range.map(vs)), Ts = Ts.compose(Fs), Ds = jQ.mapEffects(Ds, Fs).concat(jQ.mapEffects(tQ(fs.effects), vs))
        }
        return {
          changes: Ts,
          selection: zs.create(ws, Qs.mainIndex),
          effects: Ds
        }
      }
      changes() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return ss instanceof Is ? ss : Is.of(ss, this.doc.length, this.facet(pQ.lineSeparator))
      }
      toText(ss) {
        return As.of(ss.split(this.facet(pQ.lineSeparator) || ts))
      }
      sliceDoc() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(ss, Qs, this.lineBreak)
      }
      facet(ss) {
        let Qs = this.config.address[ss.id];
        return null == Qs ? ss.default : (HQ(this, Qs), aQ(this, Qs))
      }
      toJSON(ss) {
        let Qs = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (ss)
          for (let fs in ss) {
            let Ts = ss[fs];
            Ts instanceof sQ && null != this.config.address[Ts.id] && (Qs[fs] = Ts.spec.toJSON(this.field(ss[fs]), this))
          }
        return Qs
      }
      static fromJSON(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          fs = arguments.length > 2 ? arguments[2] : void 0;
        if (!ss || "string" != typeof ss.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let Ts = [];
        if (fs)
          for (let ws in fs)
            if (Object.prototype.hasOwnProperty.call(ss, ws)) {
              let Qs = fs[ws],
                Ds = ss[ws];
              Ts.push(Qs.init((ss => Qs.spec.fromJSON(Ds, ss))))
            } return pQ.create({
          doc: ss.doc,
          selection: zs.fromJSON(ss.selection),
          extensions: Qs.extensions ? Ts.concat([Qs.extensions]) : Ts
        })
      }
      static create() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          Qs = UQ.resolve(ss.extensions || [], new Map),
          fs = ss.doc instanceof As ? ss.doc : As.of((ss.doc || "").split(Qs.staticFacet(pQ.lineSeparator) || ts)),
          Ts = ss.selection ? ss.selection instanceof zs ? ss.selection : zs.single(ss.selection.anchor, ss.selection.head) : zs.single(0);
        return Ys(Ts, fs.length), Qs.staticFacet(OQ) || (Ts = Ts.asSingle()), new pQ(Qs, fs, Ts, Qs.dynamicSlots.map((() => null)), ((ss, Qs) => Qs.create(ss)), null)
      }
      get tabSize() {
        return this.facet(pQ.tabSize)
      }
      get lineBreak() {
        return this.facet(pQ.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(nQ)
      }
      phrase(ss) {
        for (var Qs = arguments.length, fs = new Array(Qs > 1 ? Qs - 1 : 0), Ts = 1; Ts < Qs; Ts++) fs[Ts - 1] = arguments[Ts];
        for (let ws of this.facet(pQ.phrases))
          if (Object.prototype.hasOwnProperty.call(ws, ss)) {
            ss = ws[ss];
            break
          } return fs.length && (ss = ss.replace(/\$(\$|\d*)/g, ((ss, Qs) => {
          if ("$" == Qs) return "$";
          let Ts = +(Qs || 1);
          return !Ts || Ts > fs.length ? ss : fs[Ts - 1]
        }))), ss
      }
      languageDataAt(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          Ts = [];
        for (let ws of this.facet(BQ))
          for (let Ds of ws(this, Qs, fs)) Object.prototype.hasOwnProperty.call(Ds, ss) && Ts.push(Ds[ss]);
        return Ts
      }
      charCategorizer(ss) {
        let Qs = this.languageDataAt("wordChars", ss);
        return IQ(Qs.length ? Qs[0] : "")
      }
      wordAt(ss) {
        let {
          text: Qs,
          from: fs,
          length: Ts
        } = this.doc.lineAt(ss), ws = this.charCategorizer(ss), Ds = ss - fs, Ks = ss - fs;
        for (; Ds > 0;) {
          let ss = hs(Qs, Ds, !1);
          if (ws(Qs.slice(ss, Ds)) != JQ.Word) break;
          Ds = ss
        }
        for (; Ks < Ts;) {
          let ss = hs(Qs, Ks);
          if (ws(Qs.slice(Ks, ss)) != JQ.Word) break;
          Ks = ss
        }
        return Ds == Ks ? null : zs.range(Ds + fs, Ks + fs)
      }
    }

    function xQ(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        Ts = {};
      for (let ws of ss)
        for (let ss of Object.keys(ws)) {
          let Qs = ws[ss],
            Ds = Ts[ss];
          if (void 0 === Ds) Ts[ss] = Qs;
          else if (Ds === Qs || void 0 === Qs);
          else {
            if (!Object.hasOwnProperty.call(fs, ss)) throw new Error("Config merge conflict for field " + ss);
            Ts[ss] = fs[ss](Ds, Qs)
          }
        }
      for (let ws in Qs) void 0 === Ts[ws] && (Ts[ws] = Qs[ws]);
      return Ts
    }
    pQ.allowMultipleSelections = OQ, pQ.tabSize = bs.define({
      combine: ss => ss.length ? ss[0] : 4
    }), pQ.lineSeparator = AQ, pQ.readOnly = nQ, pQ.phrases = bs.define({
      compare(ss, Qs) {
        let fs = Object.keys(ss),
          Ts = Object.keys(Qs);
        return fs.length == Ts.length && fs.every((fs => ss[fs] == Qs[fs]))
      }
    }), pQ.languageData = BQ, pQ.changeFilter = MQ, pQ.transactionFilter = yQ, pQ.transactionExtender = eQ, FQ.reconfigure = jQ.define();
    class qQ {
      eq(ss) {
        return this == ss
      }
      range(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
        return iQ.create(ss, Qs, this)
      }
    }

    function mQ(ss, Qs) {
      return ss == Qs || ss.constructor == Qs.constructor && ss.eq(Qs)
    }
    qQ.prototype.startSide = qQ.prototype.endSide = 0, qQ.prototype.point = !1, qQ.prototype.mapMode = rs.TrackDel;
    class iQ {
      constructor(ss, Qs, fs) {
        this.from = ss, this.to = Qs, this.value = fs
      }
      static create(ss, Qs, fs) {
        return new iQ(ss, Qs, fs)
      }
    }

    function VQ(ss, Qs) {
      return ss.from - Qs.from || ss.value.startSide - Qs.value.startSide
    }
    class EQ {
      constructor(ss, Qs, fs, Ts) {
        this.from = ss, this.to = Qs, this.value = fs, this.TFs = Ts
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          ws = fs ? this.to : this.from;
        for (let Ds = Ts, Ks = ws.length;;) {
          if (Ds == Ks) return Ds;
          let Ts = Ds + Ks >> 1,
            ls = ws[Ts] - ss || (fs ? this.value[Ts].endSide : this.value[Ts].startSide) - Qs;
          if (Ts == Ds) return ls >= 0 ? Ds : Ks;
          ls >= 0 ? Ks = Ts : Ds = Ts + 1
        }
      }
      between(ss, Qs, fs, Ts) {
        for (let ws = this.findIndex(Qs, -1e9, !0), Ds = this.findIndex(fs, 1e9, !1, ws); ws < Ds; ws++)
          if (!1 === Ts(this.from[ws] + ss, this.to[ws] + ss, this.value[ws])) return !1
      }
      map(ss, Qs) {
        let fs = [],
          Ts = [],
          ws = [],
          Ds = -1,
          Ks = -1;
        for (let ls = 0; ls < this.value.length; ls++) {
          let Fs, vs, Us = this.value[ls],
            Hs = this.from[ls] + ss,
            as = this.to[ls] + ss;
          if (Hs == as) {
            let ss = Qs.mapPos(Hs, Us.startSide, Us.mapMode);
            if (null == ss) continue;
            if (Fs = vs = ss, Us.startSide != Us.endSide && (vs = Qs.mapPos(Hs, Us.endSide), vs < Fs)) continue
          } else if (Fs = Qs.mapPos(Hs, Us.startSide), vs = Qs.mapPos(as, Us.endSide), Fs > vs || Fs == vs && Us.startSide > 0 && Us.endSide <= 0) continue;
          (vs - Fs || Us.endSide - Us.startSide) < 0 || (Ds < 0 && (Ds = Fs), Us.point && (Ks = Math.max(Ks, vs - Fs)), fs.push(Us), Ts.push(Fs - Ds), ws.push(vs - Ds))
        }
        return {
          mapped: fs.length ? new EQ(Ts, ws, fs, Ks) : null,
          pos: Ds
        }
      }
    }
    class zQ {
      constructor(ss, Qs, fs, Ts) {
        this.chunkPos = ss, this.chunk = Qs, this.nextLayer = fs, this.TFs = Ts
      }
      static create(ss, Qs, fs, Ts) {
        return new zQ(ss, Qs, fs, Ts)
      }
      get length() {
        let ss = this.chunk.length - 1;
        return ss < 0 ? 0 : Math.max(this.chunkEnd(ss), this.nextLayer.length)
      }
      get size() {
        if (this.yH) return 0;
        let ss = this.nextLayer.size;
        for (let Qs of this.chunk) ss += Qs.value.length;
        return ss
      }
      chunkEnd(ss) {
        return this.chunkPos[ss] + this.chunk[ss].length
      }
      update(ss) {
        let {
          add: Qs = [],
          sort: fs = !1,
          filterFrom: Ts = 0,
          filterTo: ws = this.length
        } = ss, Ds = ss.filter;
        if (0 == Qs.length && !Ds) return this;
        if (fs && (Qs = Qs.slice().sort(VQ)), this.yH) return Qs.length ? zQ.of(Qs) : this;
        let Ks = new bQ(this, null, -1).goto(0),
          ls = 0,
          Fs = [],
          vs = new YQ;
        for (; Ks.value || ls < Qs.length;)
          if (ls < Qs.length && (Ks.from - Qs[ls].from || Ks.startSide - Qs[ls].value.startSide) >= 0) {
            let ss = Qs[ls++];
            vs.addInner(ss.from, ss.to, ss.value) || Fs.push(ss)
          } else 1 == Ks.rangeIndex && Ks.chunkIndex < this.chunk.length && (ls == Qs.length || this.chunkEnd(Ks.chunkIndex) < Qs[ls].from) && (!Ds || Ts > this.chunkEnd(Ks.chunkIndex) || ws < this.chunkPos[Ks.chunkIndex]) && vs.addChunk(this.chunkPos[Ks.chunkIndex], this.chunk[Ks.chunkIndex]) ? Ks.nextChunk() : ((!Ds || Ts > Ks.to || ws < Ks.from || Ds(Ks.from, Ks.to, Ks.value)) && (vs.addInner(Ks.from, Ks.to, Ks.value) || Fs.push(iQ.create(Ks.from, Ks.to, Ks.value))), Ks.next());
        return vs.finishInner(this.nextLayer.yH && !Fs.length ? zQ.empty : this.nextLayer.update({
          add: Fs,
          filter: Ds,
          filterFrom: Ts,
          filterTo: ws
        }))
      }
      map(ss) {
        if (ss.empty || this.yH) return this;
        let Qs = [],
          fs = [],
          Ts = -1;
        for (let Ds = 0; Ds < this.chunk.length; Ds++) {
          let ws = this.chunkPos[Ds],
            Ks = this.chunk[Ds],
            ls = ss.touchesRange(ws, ws + Ks.length);
          if (!1 === ls) Ts = Math.max(Ts, Ks.TFs), Qs.push(Ks), fs.push(ss.mapPos(ws));
          else if (!0 === ls) {
            let {
              mapped: Ds,
              pos: ls
            } = Ks.map(ws, ss);
            Ds && (Ts = Math.max(Ts, Ds.TFs), Qs.push(Ds), fs.push(ls))
          }
        }
        let ws = this.nextLayer.map(ss);
        return 0 == Qs.length ? ws : new zQ(fs, Qs, ws || zQ.empty, Ts)
      }
      between(ss, Qs, fs) {
        if (!this.yH) {
          for (let Ts = 0; Ts < this.chunk.length; Ts++) {
            let ws = this.chunkPos[Ts],
              Ds = this.chunk[Ts];
            if (Qs >= ws && ss <= ws + Ds.length && !1 === Ds.between(ws, ss - ws, Qs - ws, fs)) return
          }
          this.nextLayer.between(ss, Qs, fs)
        }
      }
      iter() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return WQ.from([this]).goto(ss)
      }
      get yH() {
        return this.nextLayer == this
      }
      static iter(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return WQ.from(ss).goto(Qs)
      }
      static compare(ss, Qs, fs, Ts) {
        let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          Ds = ss.filter((ss => ss.TFs > 0 || !ss.yH && ss.TFs >= ws)),
          Ks = Qs.filter((ss => ss.TFs > 0 || !ss.yH && ss.TFs >= ws)),
          ls = gQ(Ds, Ks, fs),
          Fs = new RQ(Ds, ls, ws),
          vs = new RQ(Ks, ls, ws);
        fs.iterGaps(((ss, Qs, fs) => PQ(Fs, ss, vs, Qs, fs, Ts))), fs.empty && 0 == fs.length && PQ(Fs, 0, vs, 0, 0, Ts)
      }
      static eq(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Ts = arguments.length > 3 ? arguments[3] : void 0;
        null == Ts && (Ts = 999999999);
        let ws = ss.filter((ss => !ss.yH && Qs.indexOf(ss) < 0)),
          Ds = Qs.filter((Qs => !Qs.yH && ss.indexOf(Qs) < 0));
        if (ws.length != Ds.length) return !1;
        if (!ws.length) return !0;
        let Ks = gQ(ws, Ds),
          ls = new RQ(ws, Ks, 0).goto(fs),
          Fs = new RQ(Ds, Ks, 0).goto(fs);
        for (;;) {
          if (ls.to != Fs.to || !oQ(ls.active, Fs.active) || ls.point && (!Fs.point || !mQ(ls.point, Fs.point))) return !1;
          if (ls.to > Ts) return !0;
          ls.next(), Fs.next()
        }
      }
      static spans(ss, Qs, fs, Ts) {
        let ws = new RQ(ss, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(Qs),
          Ds = Qs,
          Ks = ws.openStart;
        for (;;) {
          let ss = Math.min(ws.to, fs);
          if (ws.point) {
            let fs = ws.activeForPoint(ws.to),
              ls = ws.pointFrom < Qs ? fs.length + 1 : ws.point.startSide < 0 ? fs.length : Math.min(fs.length, Ks);
            Ts.point(Ds, ss, ws.point, fs, ls, ws.pointRank), Ks = Math.min(ws.openEnd(ss), fs.length)
          } else ss > Ds && (Ts.span(Ds, ss, ws.active, Ks), Ks = ws.openEnd(ss));
          if (ws.to > fs) return Ks + (ws.point && ws.to > fs ? 1 : 0);
          Ds = ws.to, ws.next()
        }
      }
      static of (ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          fs = new YQ;
        for (let Ts of ss instanceof iQ ? [ss] : Qs ? function(ss) {
            if (ss.length > 1)
              for (let Qs = ss[0], fs = 1; fs < ss.length; fs++) {
                let Ts = ss[fs];
                if (VQ(Qs, Ts) > 0) return ss.slice().sort(VQ);
                Qs = Ts
              }
            return ss
          }(ss) : ss) fs.add(Ts.from, Ts.to, Ts.value);
        return fs.finish()
      }
      static join(ss) {
        if (!ss.length) return zQ.empty;
        let Qs = ss[ss.length - 1];
        for (let fs = ss.length - 2; fs >= 0; fs--)
          for (let Ts = ss[fs]; Ts != zQ.empty; Ts = Ts.nextLayer) Qs = new zQ(Ts.chunkPos, Ts.chunk, Qs, Math.max(Ts.TFs, Qs.TFs));
        return Qs
      }
    }
    zQ.empty = new zQ([], [], null, -1), zQ.empty.nextLayer = zQ.empty;
    class YQ {
      finishChunk(ss) {
        this.chunks.push(new EQ(this.from, this.to, this.value, this.TFs)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.TFs), this.TFs = -1, ss && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.TFs = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(ss, Qs, fs) {
        this.addInner(ss, Qs, fs) || (this.nextLayer || (this.nextLayer = new YQ)).add(ss, Qs, fs)
      }
      addInner(ss, Qs, fs) {
        let Ts = ss - this.lastTo || fs.startSide - this.last.endSide;
        if (Ts <= 0 && (ss - this.lastFrom || fs.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(Ts < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = ss), this.from.push(ss - this.chunkStart), this.to.push(Qs - this.chunkStart), this.last = fs, this.lastFrom = ss, this.lastTo = Qs, this.value.push(fs), fs.point && (this.TFs = Math.max(this.TFs, Qs - ss)), !0)
      }
      addChunk(ss, Qs) {
        if ((ss - this.lastTo || Qs.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, Qs.TFs), this.chunks.push(Qs), this.chunkPos.push(ss);
        let fs = Qs.value.length - 1;
        return this.last = Qs.value[fs], this.lastFrom = Qs.from[fs] + ss, this.lastTo = Qs.to[fs] + ss, !0
      }
      finish() {
        return this.finishInner(zQ.empty)
      }
      finishInner(ss) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return ss;
        let Qs = zQ.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(ss) : ss, this.setMaxPoint);
        return this.from = null, Qs
      }
    }

    function gQ(ss, Qs, fs) {
      let Ts = new Map;
      for (let Ds of ss)
        for (let ss = 0; ss < Ds.chunk.length; ss++) Ds.chunk[ss].TFs <= 0 && Ts.set(Ds.chunk[ss], Ds.chunkPos[ss]);
      let ws = new Set;
      for (let Ds of Qs)
        for (let ss = 0; ss < Ds.chunk.length; ss++) {
          let Qs = Ts.get(Ds.chunk[ss]);
          null == Qs || (fs ? fs.mapPos(Qs) : Qs) != Ds.chunkPos[ss] || (null === fs || void 0 === fs ? void 0 : fs.touchesRange(Qs, Qs + Ds.chunk[ss].length)) || ws.add(Ds.chunk[ss])
        }
      return ws
    }
    class bQ {
      constructor(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = ss, this.skip = Qs, this.wFs = fs, this.rank = Ts
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(ss, Qs, !1), this
      }
      gotoInner(ss, Qs, fs) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let Qs = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(Qs) || this.layer.chunkEnd(this.chunkIndex) < ss || Qs.TFs < this.wFs)) break;
          this.chunkIndex++, fs = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let Ts = this.layer.chunk[this.chunkIndex].findIndex(ss - this.layer.chunkPos[this.chunkIndex], Qs, !0);
          (!fs || this.rangeIndex < Ts) && this.setRangeIndex(Ts)
        }
        this.next()
      }
      forward(ss, Qs) {
        (this.to - ss || this.endSide - Qs) < 0 && this.gotoInner(ss, Qs, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let ss = this.layer.chunkPos[this.chunkIndex],
              Qs = this.layer.chunk[this.chunkIndex],
              fs = ss + Qs.from[this.rangeIndex];
            if (this.from = fs, this.to = ss + Qs.to[this.rangeIndex], this.value = Qs.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.wFs < 0 || this.value.point && this.to - this.from >= this.wFs) break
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
    class WQ {
      constructor(ss) {
        this.heap = ss
      }
      static from(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          Ts = [];
        for (let ws = 0; ws < ss.length; ws++)
          for (let Ds = ss[ws]; !Ds.yH; Ds = Ds.nextLayer) Ds.TFs >= fs && Ts.push(new bQ(Ds, Qs, fs, ws));
        return 1 == Ts.length ? Ts[0] : new WQ(Ts)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let fs of this.heap) fs.goto(ss, Qs);
        for (let fs = this.heap.length >> 1; fs >= 0; fs--) XQ(this.heap, fs);
        return this.next(), this
      }
      forward(ss, Qs) {
        for (let fs of this.heap) fs.forward(ss, Qs);
        for (let fs = this.heap.length >> 1; fs >= 0; fs--) XQ(this.heap, fs);
        (this.to - ss || this.value.endSide - Qs) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let ss = this.heap[0];
          this.from = ss.from, this.to = ss.to, this.value = ss.value, this.rank = ss.rank, ss.value && ss.next(), XQ(this.heap, 0)
        }
      }
    }

    function XQ(ss, Qs) {
      for (let fs = ss[Qs];;) {
        let Ts = 1 + (Qs << 1);
        if (Ts >= ss.length) break;
        let ws = ss[Ts];
        if (Ts + 1 < ss.length && ws.compare(ss[Ts + 1]) >= 0 && (ws = ss[Ts + 1], Ts++), fs.compare(ws) < 0) break;
        ss[Ts] = fs, ss[Qs] = ws, Qs = Ts
      }
    }
    class RQ {
      constructor(ss, Qs, fs) {
        this.wFs = fs, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = WQ.from(ss, Qs, fs)
      }
      goto(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(ss, Qs), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = ss, this.endSide = Qs, this.openStart = -1, this.next(), this
      }
      forward(ss, Qs) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - ss || this.active[this.minActive].endSide - Qs) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(ss, Qs)
      }
      removeActive(ss) {
        SQ(this.active, ss), SQ(this.activeTo, ss), SQ(this.activeRank, ss), this.minActive = Qf(this.active, this.activeTo)
      }
      addActive(ss) {
        let Qs = 0,
          {
            value: fs,
            to: Ts,
            rank: ws
          } = this.cursor;
        for (; Qs < this.activeRank.length && (ws - this.activeRank[Qs] || Ts - this.activeTo[Qs]) > 0;) Qs++;
        sf(this.active, Qs, fs), sf(this.activeTo, Qs, Ts), sf(this.activeRank, Qs, ws), ss && sf(ss, Qs, this.cursor.from), this.minActive = Qf(this.active, this.activeTo)
      }
      next() {
        let ss = this.to,
          Qs = this.point;
        this.point = null;
        let fs = this.openStart < 0 ? [] : null;
        for (;;) {
          let Ts = this.minActive;
          if (Ts > -1 && (this.activeTo[Ts] - this.cursor.from || this.active[Ts].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[Ts] > ss) {
              this.to = this.activeTo[Ts], this.endSide = this.active[Ts].endSide;
              break
            }
            this.removeActive(Ts), fs && SQ(fs, Ts)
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
                if (!(Qs && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = ss, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = ss.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(fs), this.cursor.next()
            }
          }
        }
        if (fs) {
          this.openStart = 0;
          for (let Qs = fs.length - 1; Qs >= 0 && fs[Qs] < ss; Qs--) this.openStart++
        }
      }
      activeForPoint(ss) {
        if (!this.active.length) return this.active;
        let Qs = [];
        for (let fs = this.active.length - 1; fs >= 0 && !(this.activeRank[fs] < this.pointRank); fs--)(this.activeTo[fs] > ss || this.activeTo[fs] == ss && this.active[fs].endSide >= this.point.endSide) && Qs.push(this.active[fs]);
        return Qs.reverse()
      }
      openEnd(ss) {
        let Qs = 0;
        for (let fs = this.activeTo.length - 1; fs >= 0 && this.activeTo[fs] > ss; fs--) Qs++;
        return Qs
      }
    }

    function PQ(ss, Qs, fs, Ts, ws, Ds) {
      ss.goto(Qs), fs.goto(Ts);
      let Ks = Ts + ws,
        ls = Ts,
        Fs = Ts - Qs,
        vs = !!Ds.boundChange;
      for (let Us = !1;;) {
        let Qs = ss.to + Fs - fs.to,
          Ts = Qs || ss.endSide - fs.endSide,
          ws = Ts < 0 ? ss.to + Fs : fs.to,
          Hs = Math.min(ws, Ks);
        if (ss.point || fs.point ? (ss.point && fs.point && mQ(ss.point, fs.point) && oQ(ss.activeForPoint(ss.to), fs.activeForPoint(fs.to)) || Ds.comparePoint(ls, Hs, ss.point, fs.point), Us = !1) : (Us && Ds.boundChange(ls), Hs > ls && !oQ(ss.active, fs.active) && Ds.compareRange(ls, Hs, ss.active, fs.active), vs && Hs < Ks && (Qs || ss.openEnd(ws) != fs.openEnd(ws)) && (Us = !0)), ws > Ks) break;
        ls = ws, Ts <= 0 && ss.next(), Ts >= 0 && fs.next()
      }
    }

    function oQ(ss, Qs) {
      if (ss.length != Qs.length) return !1;
      for (let fs = 0; fs < ss.length; fs++)
        if (ss[fs] != Qs[fs] && !mQ(ss[fs], Qs[fs])) return !1;
      return !0
    }

    function SQ(ss, Qs) {
      for (let fs = Qs, Ts = ss.length - 1; fs < Ts; fs++) ss[fs] = ss[fs + 1];
      ss.pop()
    }

    function sf(ss, Qs, fs) {
      for (let Ts = ss.length - 1; Ts >= Qs; Ts--) ss[Ts + 1] = ss[Ts];
      ss[Qs] = fs
    }

    function Qf(ss, Qs) {
      let fs = -1,
        Ts = 1e9;
      for (let ws = 0; ws < Qs.length; ws++)(Qs[ws] - Ts || ss[ws].endSide - ss[fs].endSide) < 0 && (fs = ws, Ts = Qs[ws]);
      return fs
    }

    function ff(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ss.length,
        Ts = 0;
      for (let ws = 0; ws < fs && ws < ss.length;) 9 == ss.charCodeAt(ws) ? (Ts += Qs - Ts % Qs, ws++) : (Ts++, ws = hs(ss, ws));
      return Ts
    }

    function Tf(ss, Qs, fs, Ts) {
      for (let ws = 0, Ds = 0;;) {
        if (Ds >= Qs) return ws;
        if (ws == ss.length) break;
        Ds += 9 == ss.charCodeAt(ws) ? fs - Ds % fs : 1, ws = hs(ss, ws)
      }
      return !0 === Ts ? -1 : ss.length
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);