export const id = 661;
export const ids = [661];
export const modules = {
  57041: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Cw,
      e: () => Hs,
      ChangeSet: () => Ts,
      g: () => Bw,
      k: () => ps,
      n: () => Sw,
      q: () => as,
      r: () => Bs,
      t: () => Jw,
      z: () => vw,
      v: () => Yw,
      A: () => Rw,
      C: () => rw,
      G: () => sw,
      H: () => ks,
      L: () => Dw,
      P: () => zs,
      T: () => Is,
      W: () => tw,
      Z: () => uG,
      ab: () => Fs,
      bb: () => nG,
      db: () => Os
    });
    let us = [],
      ns = [];

    function cs(ss) {
      if (ss < 768) return !1;
      for (let ws = 0, Gs = us.length;;) {
        let cs = ws + Gs >> 1;
        if (ss < us[cs]) Gs = cs;
        else {
          if (!(ss >= ns[cs])) return !0;
          ws = cs + 1
        }
        if (ws == Gs) return !1
      }
    }

    function Es(ss) {
      return ss >= 127462 && ss <= 127487
    }(() => {
      let ss = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((ss => ss ? parseInt(ss, 36) : 1));
      for (let ws = 0, Gs = 0; ws < ss.length; ws++)(ws % 2 ? ns : us).push(Gs += ss[ws])
    })();
    const Ks = 8205;

    function bs(ss, ws) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? os : Zs)(ss, ws, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function os(ss, ws, Gs) {
      if (ws == ss.length) return ws;
      ws && Ps(ss.charCodeAt(ws)) && xs(ss.charCodeAt(ws - 1)) && ws--;
      let us = Us(ss, ws);
      for (ws += qs(us); ws < ss.length;) {
        let ns = Us(ss, ws);
        if (us == Ks || ns == Ks || Gs && cs(ns)) ws += qs(ns), us = ns;
        else {
          if (!Es(ns)) break;
          {
            let Gs = 0,
              us = ws - 2;
            for (; us >= 0 && Es(Us(ss, us));) Gs++, us -= 2;
            if (Gs % 2 == 0) break;
            ws += 2
          }
        }
      }
      return ws
    }

    function Zs(ss, ws, Gs) {
      for (; ws > 0;) {
        let us = os(ss, ws - 2, Gs);
        if (us < ws) return us;
        ws--
      }
      return 0
    }

    function Us(ss, ws) {
      let Gs = ss.charCodeAt(ws);
      if (!xs(Gs) || ws + 1 == ss.length) return Gs;
      let us = ss.charCodeAt(ws + 1);
      return Ps(us) ? us - 56320 + (Gs - 55296 << 10) + 65536 : Gs
    }

    function Ps(ss) {
      return ss >= 56320 && ss < 57344
    }

    function xs(ss) {
      return ss >= 55296 && ss < 56320
    }

    function qs(ss) {
      return ss < 65536 ? 1 : 2
    }
    class ks {
      lineAt(ss) {
        if (ss < 0 || ss > this.length) throw new RangeError(`Invalid position ${ss} in document of length ${this.length}`);
        return this.lineInner(ss, !1, 1, 0)
      }
      line(ss) {
        if (ss < 1 || ss > this.lines) throw new RangeError(`Invalid line number ${ss} in ${this.lines}-line document`);
        return this.lineInner(ss, !0, 1, 0)
      }
      replace(ss, ws, Gs) {
        [ss, ws] = ys(this, ss, ws);
        let us = [];
        return this.decompose(0, ss, us, 2), Gs.length && Gs.decompose(0, Gs.length, us, 3), this.decompose(ws, this.length, us, 1), Ms.from(us, this.length - (ws - ss) + Gs.length)
      }
      append(ss) {
        return this.replace(this.length, this.length, ss)
      }
      slice(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [ss, ws] = ys(this, ss, ws);
        let Gs = [];
        return this.decompose(ss, ws, Gs, 0), Ms.from(Gs, ws - ss)
      }
      eq(ss) {
        if (ss == this) return !0;
        if (ss.length != this.length || ss.lines != this.lines) return !1;
        let ws = this.scanIdentical(ss, 1),
          Gs = this.length - this.scanIdentical(ss, -1),
          us = new ms(this),
          ns = new ms(ss);
        for (let cs = ws, Es = ws;;) {
          if (us.next(cs), ns.next(cs), cs = 0, us.lineBreak != ns.lineBreak || us.done != ns.done || us.value != ns.value) return !1;
          if (Es += us.value.length, us.done || Es >= Gs) return !0
        }
      }
      iter() {
        return new ms(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new gs(this, ss, ws)
      }
      iterLines(ss, ws) {
        let Gs;
        if (null == ss) Gs = this.iter();
        else {
          null == ws && (ws = this.lines + 1);
          let us = this.line(ss).from;
          Gs = this.iterRange(us, Math.max(us, ws == this.lines + 1 ? this.length : ws <= 1 ? 0 : this.line(ws - 1).to))
        }
        return new rs(Gs)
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
        return 1 != ss.length || ss[0] ? ss.length <= 32 ? new Qs(ss) : Ms.from(Qs.split(ss, [])) : ks.empty
      }
    }
    class Qs extends ks {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(ss) {
          let ws = -1;
          for (let Gs of ss) ws += Gs.length + 1;
          return ws
        }(ss);
        super(), this.text = ss, this.length = ws
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(ss, ws, Gs, us) {
        for (let ns = 0;; ns++) {
          let cs = this.text[ns],
            Es = us + cs.length;
          if ((ws ? Gs : Es) >= ss) return new Ds(us, Es, Gs, cs);
          us = Es + 1, Gs++
        }
      }
      decompose(ss, ws, Gs, us) {
        let ns = ss <= 0 && ws >= this.length ? this : new Qs(Cs(this.text, ss, ws), Math.min(ws, this.length) - Math.max(0, ss));
        if (1 & us) {
          let ss = Gs.pop(),
            ws = ls(ns.text, ss.text.slice(), 0, ns.length);
          if (ws.length <= 32) Gs.push(new Qs(ws, ss.length + ns.length));
          else {
            let ss = ws.length >> 1;
            Gs.push(new Qs(ws.slice(0, ss)), new Qs(ws.slice(ss)))
          }
        } else Gs.push(ns)
      }
      replace(ss, ws, Gs) {
        if (!(Gs instanceof Qs)) return super.replace(ss, ws, Gs);
        [ss, ws] = ys(this, ss, ws);
        let us = ls(this.text, ls(Gs.text, Cs(this.text, 0, ss)), ws),
          ns = this.length + Gs.length - (ws - ss);
        return us.length <= 32 ? new Qs(us, ns) : Ms.from(Qs.split(us, []), ns)
      }
      sliceString(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [ss, ws] = ys(this, ss, ws);
        let us = "";
        for (let ns = 0, cs = 0; ns <= ws && cs < this.text.length; cs++) {
          let Es = this.text[cs],
            Ks = ns + Es.length;
          ns > ss && cs && (us += Gs), ss < Ks && ws > ns && (us += Es.slice(Math.max(0, ss - ns), ws - ns)), ns = Ks + 1
        }
        return us
      }
      flatten(ss) {
        for (let ws of this.text) ss.push(ws)
      }
      scanIdentical() {
        return 0
      }
      static split(ss, ws) {
        let Gs = [],
          us = -1;
        for (let ns of ss) Gs.push(ns), us += ns.length + 1, 32 == Gs.length && (ws.push(new Qs(Gs, us)), Gs = [], us = -1);
        return us > -1 && ws.push(new Qs(Gs, us)), ws
      }
    }
    class Ms extends ks {
      constructor(ss, ws) {
        super(), this.children = ss, this.length = ws, this.lines = 0;
        for (let Gs of ss) this.lines += Gs.lines
      }
      lineInner(ss, ws, Gs, us) {
        for (let ns = 0;; ns++) {
          let cs = this.children[ns],
            Es = us + cs.length,
            Ks = Gs + cs.lines - 1;
          if ((ws ? Ks : Es) >= ss) return cs.lineInner(ss, ws, Gs, us);
          us = Es + 1, Gs = Ks + 1
        }
      }
      decompose(ss, ws, Gs, us) {
        for (let ns = 0, cs = 0; cs <= ws && ns < this.children.length; ns++) {
          let Es = this.children[ns],
            Ks = cs + Es.length;
          if (ss <= Ks && ws >= cs) {
            let ns = us & ((cs <= ss ? 1 : 0) | (Ks >= ws ? 2 : 0));
            cs >= ss && Ks <= ws && !ns ? Gs.push(Es) : Es.decompose(ss - cs, ws - cs, Gs, ns)
          }
          cs = Ks + 1
        }
      }
      replace(ss, ws, Gs) {
        if ([ss, ws] = ys(this, ss, ws), Gs.lines < this.lines)
          for (let us = 0, ns = 0; us < this.children.length; us++) {
            let cs = this.children[us],
              Es = ns + cs.length;
            if (ss >= ns && ws <= Es) {
              let Ks = cs.replace(ss - ns, ws - ns, Gs),
                bs = this.lines - cs.lines + Ks.lines;
              if (Ks.lines < bs >> 4 && Ks.lines > bs >> 6) {
                let ns = this.children.slice();
                return ns[us] = Ks, new Ms(ns, this.length - (ws - ss) + Gs.length)
              }
              return super.replace(ns, Es, Ks)
            }
            ns = Es + 1
          }
        return super.replace(ss, ws, Gs)
      }
      sliceString(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [ss, ws] = ys(this, ss, ws);
        let us = "";
        for (let ns = 0, cs = 0; ns < this.children.length && cs <= ws; ns++) {
          let Es = this.children[ns],
            Ks = cs + Es.length;
          cs > ss && ns && (us += Gs), ss < Ks && ws > cs && (us += Es.sliceString(ss - cs, ws - cs, Gs)), cs = Ks + 1
        }
        return us
      }
      flatten(ss) {
        for (let ws of this.children) ws.flatten(ss)
      }
      scanIdentical(ss, ws) {
        if (!(ss instanceof Ms)) return 0;
        let Gs = 0,
          [us, ns, cs, Es] = ws > 0 ? [0, 0, this.children.length, ss.children.length] : [this.children.length - 1, ss.children.length - 1, -1, -1];
        for (;; us += ws, ns += ws) {
          if (us == cs || ns == Es) return Gs;
          let Ks = this.children[us],
            bs = ss.children[ns];
          if (Ks != bs) return Gs + Ks.scanIdentical(bs, ws);
          Gs += Ks.length + 1
        }
      }
      static from(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss.reduce(((ss, ws) => ss + ws.length + 1), -1),
          Gs = 0;
        for (let Ps of ss) Gs += Ps.lines;
        if (Gs < 32) {
          let Gs = [];
          for (let ws of ss) ws.flatten(Gs);
          return new Qs(Gs, ws)
        }
        let us = Math.max(32, Gs >> 5),
          ns = us << 1,
          cs = us >> 1,
          Es = [],
          Ks = 0,
          bs = -1,
          os = [];

        function Zs(ss) {
          let ws;
          if (ss.lines > ns && ss instanceof Ms)
            for (let Gs of ss.children) Zs(Gs);
          else ss.lines > cs && (Ks > cs || !Ks) ? (Us(), Es.push(ss)) : ss instanceof Qs && Ks && (ws = os[os.length - 1]) instanceof Qs && ss.lines + ws.lines <= 32 ? (Ks += ss.lines, bs += ss.length + 1, os[os.length - 1] = new Qs(ws.text.concat(ss.text), ws.length + 1 + ss.length)) : (Ks + ss.lines > us && Us(), Ks += ss.lines, bs += ss.length + 1, os.push(ss))
        }

        function Us() {
          0 != Ks && (Es.push(1 == os.length ? os[0] : Ms.from(os, bs)), bs = -1, Ks = os.length = 0)
        }
        for (let Ps of ss) Zs(Ps);
        return Us(), 1 == Es.length ? Es[0] : new Ms(Es, ws)
      }
    }

    function ls(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let ns = 0, cs = 0, Es = !0; cs < ss.length && ns <= us; cs++) {
        let Ks = ss[cs],
          bs = ns + Ks.length;
        bs >= Gs && (bs > us && (Ks = Ks.slice(0, us - ns)), ns < Gs && (Ks = Ks.slice(Gs - ns)), Es ? (ws[ws.length - 1] += Ks, Es = !1) : ws.push(Ks)), ns = bs + 1
      }
      return ws
    }

    function Cs(ss, ws, Gs) {
      return ls(ss, [""], ws, Gs)
    }
    ks.empty = new Qs([""], 0);
    class ms {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = ws, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [ss], this.offsets = [ws > 0 ? 1 : (ss instanceof Qs ? ss.text.length : ss.children.length) << 1]
      }
      nextInner(ss, ws) {
        for (this.done = this.lineBreak = !1;;) {
          let Gs = this.nodes.length - 1,
            us = this.nodes[Gs],
            ns = this.offsets[Gs],
            cs = ns >> 1,
            Es = us instanceof Qs ? us.text.length : us.children.length;
          if (cs == (ws > 0 ? Es : 0)) {
            if (0 == Gs) return this.done = !0, this.value = "", this;
            ws > 0 && this.offsets[Gs - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & ns) == (ws > 0 ? 0 : 1)) {
            if (this.offsets[Gs] += ws, 0 == ss) return this.lineBreak = !0, this.value = "\n", this;
            ss--
          } else if (us instanceof Qs) {
            let ns = us.text[cs + (ws < 0 ? -1 : 0)];
            if (this.offsets[Gs] += ws, ns.length > Math.max(0, ss)) return this.value = 0 == ss ? ns : ws > 0 ? ns.slice(ss) : ns.slice(0, ns.length - ss), this;
            ss -= ns.length
          } else {
            let ns = us.children[cs + (ws < 0 ? -1 : 0)];
            ss > ns.length ? (ss -= ns.length, this.offsets[Gs] += ws) : (ws < 0 && this.offsets[Gs]--, this.nodes.push(ns), this.offsets.push(ws > 0 ? 1 : (ns instanceof Qs ? ns.text.length : ns.children.length) << 1))
          }
        }
      }
      next() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return ss < 0 && (this.nextInner(-ss, -this.dir), ss = this.value.length), this.nextInner(ss, this.dir)
      }
    }
    class gs {
      constructor(ss, ws, Gs) {
        this.value = "", this.done = !1, this.cursor = new ms(ss, ws > Gs ? -1 : 1), this.pos = ws > Gs ? ss.length : 0, this.from = Math.min(ws, Gs), this.to = Math.max(ws, Gs)
      }
      nextInner(ss, ws) {
        if (ws < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        ss += Math.max(0, ws < 0 ? this.pos - this.to : this.from - this.pos);
        let Gs = ws < 0 ? this.pos - this.from : this.to - this.pos;
        ss > Gs && (ss = Gs), Gs -= ss;
        let {
          value: us
        } = this.cursor.next(ss);
        return this.pos += (us.length + ss) * ws, this.value = us.length <= Gs ? us : ws < 0 ? us.slice(us.length - Gs) : us.slice(0, Gs), this.done = !this.value, this
      }
      next() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return ss < 0 ? ss = Math.max(ss, this.from - this.pos) : ss > 0 && (ss = Math.min(ss, this.to - this.pos)), this.nextInner(ss, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class rs {
      constructor(ss) {
        this.inner = ss, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: ws,
            lineBreak: Gs,
            value: us
          } = this.inner.next(ss);
        return ws && this.afterBreak ? (this.value = "", this.afterBreak = !1) : ws ? (this.done = !0, this.value = "") : Gs ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = us, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (ks.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, ms.prototype[Symbol.iterator] = gs.prototype[Symbol.iterator] = rs.prototype[Symbol.iterator] = function() {
      return this
    });
    class Ds {
      constructor(ss, ws, Gs, us) {
        this.from = ss, this.to = ws, this.number = Gs, this.text = us
      }
      get length() {
        return this.to - this.from
      }
    }

    function ys(ss, ws, Gs) {
      return [ws = Math.max(0, Math.min(ss.length, ws)), Math.max(ws, Math.min(ss.length, Gs))]
    }

    function Fs(ss, ws) {
      return bs(ss, ws, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function zs(ss, ws) {
      let Gs = ss.charCodeAt(ws);
      if (!((us = Gs) >= 55296 && us < 56320) || ws + 1 == ss.length) return Gs;
      var us;
      let ns = ss.charCodeAt(ws + 1);
      return function(ss) {
        return ss >= 56320 && ss < 57344
      }(ns) ? ns - 56320 + (Gs - 55296 << 10) + 65536 : Gs
    }

    function Os(ss) {
      return ss <= 65535 ? String.fromCharCode(ss) : (ss -= 65536, String.fromCharCode(55296 + (ss >> 10), 56320 + (1023 & ss)))
    }

    function Is(ss) {
      return ss < 65536 ? 1 : 2
    }
    const es = /\r\n?|\n/;
    var Bs = function(ss) {
      return ss[ss.Simple = 0] = "Simple", ss[ss.TrackDel = 1] = "TrackDel", ss[ss.TrackBefore = 2] = "TrackBefore", ss[ss.TrackAfter = 3] = "TrackAfter", ss
    }(Bs || (Bs = {}));
    class Hs {
      constructor(ss) {
        this.sections = ss
      }
      get length() {
        let ss = 0;
        for (let ws = 0; ws < this.sections.length; ws += 2) ss += this.sections[ws];
        return ss
      }
      get newLength() {
        let ss = 0;
        for (let ws = 0; ws < this.sections.length; ws += 2) {
          let Gs = this.sections[ws + 1];
          ss += Gs < 0 ? this.sections[ws] : Gs
        }
        return ss
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(ss) {
        for (let ws = 0, Gs = 0, us = 0; ws < this.sections.length;) {
          let ns = this.sections[ws++],
            cs = this.sections[ws++];
          cs < 0 ? (ss(Gs, us, ns), us += ns) : us += cs, Gs += ns
        }
      }
      iterChangedRanges(ss) {
        ts(this, ss, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let ss = [];
        for (let ws = 0; ws < this.sections.length;) {
          let Gs = this.sections[ws++],
            us = this.sections[ws++];
          us < 0 ? ss.push(Gs, us) : ss.push(us, Gs)
        }
        return new Hs(ss)
      }
      composeDesc(ss) {
        return this.empty ? ss : ss.empty ? this : Ws(this, ss)
      }
      mapDesc(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return ss.empty ? this : Rs(this, ss, ws)
      }
      mapPos(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Bs.Simple,
          us = 0,
          ns = 0;
        for (let cs = 0; cs < this.sections.length;) {
          let Es = this.sections[cs++],
            Ks = this.sections[cs++],
            bs = us + Es;
          if (Ks < 0) {
            if (bs > ss) return ns + (ss - us);
            ns += Es
          } else {
            if (Gs != Bs.Simple && bs >= ss && (Gs == Bs.TrackDel && us < ss && bs > ss || Gs == Bs.TrackBefore && us < ss || Gs == Bs.TrackAfter && bs > ss)) return null;
            if (bs > ss || bs == ss && ws < 0 && !Es) return ss == us || ws < 0 ? ns : ns + Ks;
            ns += Ks
          }
          us = bs
        }
        if (ss > us) throw new RangeError(`Position ${ss} is out of range for changeset of length ${us}`);
        return ns
      }
      touchesRange(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
        for (let Gs = 0, us = 0; Gs < this.sections.length && us <= ws;) {
          let ns = us + this.sections[Gs++];
          if (this.sections[Gs++] >= 0 && us <= ws && ns >= ss) return !(us < ss && ns > ws) || "cover";
          us = ns
        }
        return !1
      }
      toString() {
        let ss = "";
        for (let ws = 0; ws < this.sections.length;) {
          let Gs = this.sections[ws++],
            us = this.sections[ws++];
          ss += (ss ? " " : "") + Gs + (us >= 0 ? ":" + us : "")
        }
        return ss
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(ss) {
        if (!Array.isArray(ss) || ss.length % 2 || ss.some((ss => "number" != typeof ss))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new Hs(ss)
      }
      static create(ss) {
        return new Hs(ss)
      }
    }
    class Ts extends Hs {
      constructor(ss, ws) {
        super(ss), this.inserted = ws
      }
      apply(ss) {
        if (this.length != ss.length) throw new RangeError("Applying change set to a document with the wrong length");
        return ts(this, ((ws, Gs, us, ns, cs) => ss = ss.replace(us, us + (Gs - ws), cs)), !1), ss
      }
      mapDesc(ss) {
        return Rs(this, ss, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(ss) {
        let ws = this.sections.slice(),
          Gs = [];
        for (let us = 0, ns = 0; us < ws.length; us += 2) {
          let cs = ws[us],
            Es = ws[us + 1];
          if (Es >= 0) {
            ws[us] = Es, ws[us + 1] = cs;
            let Ks = us >> 1;
            for (; Gs.length < Ks;) Gs.push(ks.empty);
            Gs.push(cs ? ss.slice(ns, ns + cs) : ks.empty)
          }
          ns += cs
        }
        return new Ts(ws, Gs)
      }
      compose(ss) {
        return this.empty ? ss : ss.empty ? this : Ws(this, ss, !0)
      }
      map(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return ss.empty ? this : Rs(this, ss, ws, !0)
      }
      iterChanges(ss) {
        ts(this, ss, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return Hs.create(this.sections)
      }
      filter(ss) {
        let ws = [],
          Gs = [],
          us = [],
          ns = new Vs(this);
        ss: for (let cs = 0, Es = 0;;) {
          let Ks = cs == ss.length ? 1e9 : ss[cs++];
          for (; Es < Ks || Es == Ks && 0 == ns.len;) {
            if (ns.done) break ss;
            let ss = Math.min(ns.len, Ks - Es);
            hs(us, ss, -1);
            let cs = -1 == ns.ins ? -1 : 0 == ns.off ? ns.ins : 0;
            hs(ws, ss, cs), cs > 0 && Ss(Gs, ws, ns.text), ns.forward(ss), Es += ss
          }
          let bs = ss[cs++];
          for (; Es < bs;) {
            if (ns.done) break ss;
            let ss = Math.min(ns.len, bs - Es);
            hs(ws, ss, -1), hs(us, ss, -1 == ns.ins ? -1 : 0 == ns.off ? ns.ins : 0), ns.forward(ss), Es += ss
          }
        }
        return {
          changes: new Ts(ws, Gs),
          filtered: Hs.create(us)
        }
      }
      toJSON() {
        let ss = [];
        for (let ws = 0; ws < this.sections.length; ws += 2) {
          let Gs = this.sections[ws],
            us = this.sections[ws + 1];
          us < 0 ? ss.push(Gs) : 0 == us ? ss.push([Gs]) : ss.push([Gs].concat(this.inserted[ws >> 1].toJSON()))
        }
        return ss
      }
      static of (ss, ws, Gs) {
        let us = [],
          ns = [],
          cs = 0,
          Es = null;

        function Ks() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !us.length) return;
          cs < ws && hs(us, ws - cs, -1);
          let ss = new Ts(us, ns);
          Es = Es ? Es.compose(ss.map(Es)) : ss, us = [], ns = [], cs = 0
        }
        return function ss(bs) {
          if (Array.isArray(bs))
            for (let ws of bs) ss(ws);
          else if (bs instanceof Ts) {
            if (bs.length != ws) throw new RangeError(`Mismatched change set length (got ${bs.length}, expected ${ws})`);
            Ks(), Es = Es ? Es.compose(bs.map(Es)) : bs
          } else {
            let {
              from: ss,
              to: Es = ss,
              insert: os
            } = bs;
            if (ss > Es || ss < 0 || Es > ws) throw new RangeError(`Invalid change range ${ss} to ${Es} (in doc of length ${ws})`);
            let Zs = os ? "string" == typeof os ? ks.of(os.split(Gs || es)) : os : ks.empty,
              Us = Zs.length;
            if (ss == Es && 0 == Us) return;
            ss < cs && Ks(), ss > cs && hs(us, ss - cs, -1), hs(us, Es - ss, Us), Ss(ns, us, Zs), cs = Es
          }
        }(ss), Ks(!Es), Es
      }
      static empty(ss) {
        return new Ts(ss ? [ss, -1] : [], [])
      }
      static fromJSON(ss) {
        if (!Array.isArray(ss)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let ws = [],
          Gs = [];
        for (let us = 0; us < ss.length; us++) {
          let ns = ss[us];
          if ("number" == typeof ns) ws.push(ns, -1);
          else {
            if (!Array.isArray(ns) || "number" != typeof ns[0] || ns.some(((ss, ws) => ws && "string" != typeof ss))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == ns.length) ws.push(ns[0], 0);
            else {
              for (; Gs.length < us;) Gs.push(ks.empty);
              Gs[us] = ks.of(ns.slice(1)), ws.push(ns[0], Gs[us].length)
            }
          }
        }
        return new Ts(ws, Gs)
      }
      static createSet(ss, ws) {
        return new Ts(ss, ws)
      }
    }

    function hs(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == ws && Gs <= 0) return;
      let ns = ss.length - 2;
      ns >= 0 && Gs <= 0 && Gs == ss[ns + 1] ? ss[ns] += ws : ns >= 0 && 0 == ws && 0 == ss[ns] ? ss[ns + 1] += Gs : us ? (ss[ns] += ws, ss[ns + 1] += Gs) : ss.push(ws, Gs)
    }

    function Ss(ss, ws, Gs) {
      if (0 == Gs.length) return;
      let us = ws.length - 2 >> 1;
      if (us < ss.length) ss[ss.length - 1] = ss[ss.length - 1].append(Gs);
      else {
        for (; ss.length < us;) ss.push(ks.empty);
        ss.push(Gs)
      }
    }

    function ts(ss, ws, Gs) {
      let us = ss.inserted;
      for (let ns = 0, cs = 0, Es = 0; Es < ss.sections.length;) {
        let Ks = ss.sections[Es++],
          bs = ss.sections[Es++];
        if (bs < 0) ns += Ks, cs += Ks;
        else {
          let os = ns,
            Zs = cs,
            Us = ks.empty;
          for (; os += Ks, Zs += bs, bs && us && (Us = Us.append(us[Es - 2 >> 1])), !(Gs || Es == ss.sections.length || ss.sections[Es + 1] < 0);) Ks = ss.sections[Es++], bs = ss.sections[Es++];
          ws(ns, os, cs, Zs, Us), ns = os, cs = Zs
        }
      }
    }

    function Rs(ss, ws, Gs) {
      let us = [],
        ns = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        cs = new Vs(ss),
        Es = new Vs(ws),
        Ks = 0;
      for (let bs = -1;;) {
        if (++Ks > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (cs.done && Es.len || Es.done && cs.len) throw new Error("Mismatched change set lengths");
        if (-1 == cs.ins && -1 == Es.ins) {
          let ss = Math.min(cs.len, Es.len);
          hs(us, ss, -1), cs.forward(ss), Es.forward(ss)
        } else if (Es.ins >= 0 && (cs.ins < 0 || bs == cs.i || 0 == cs.off && (Es.len < cs.len || Es.len == cs.len && !Gs))) {
          let ss = Es.len;
          for (hs(us, Es.ins, -1); ss;) {
            if (++Ks > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let ws = Math.min(cs.len, ss);
            cs.ins >= 0 && bs < cs.i && cs.len <= ws && (hs(us, 0, cs.ins), ns && Ss(ns, us, cs.text), bs = cs.i), cs.forward(ws), ss -= ws
          }
          Es.next()
        } else {
          if (!(cs.ins >= 0)) {
            if (cs.done && Es.done) return ns ? Ts.createSet(us, ns) : Hs.create(us);
            throw new Error("Mismatched change set lengths")
          } {
            let ss = 0,
              ws = cs.len;
            for (; ws;) {
              if (++Ks > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == Es.ins) {
                let Gs = Math.min(ws, Es.len);
                ss += Gs, ws -= Gs, Es.forward(Gs)
              } else {
                if (!(0 == Es.ins && Es.len < ws)) break;
                ws -= Es.len, Es.next()
              }
            }
            hs(us, ss, bs < cs.i ? cs.ins : 0), ns && bs < cs.i && Ss(ns, us, cs.text), bs = cs.i, cs.forward(cs.len - ws)
          }
        }
      }
    }

    function Ws(ss, ws) {
      let Gs = [],
        us = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        ns = new Vs(ss),
        cs = new Vs(ws),
        Es = 0;
      for (let Ks = !1;;) {
        if (++Es > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (ns.done && cs.done) return us ? Ts.createSet(Gs, us) : Hs.create(Gs);
        if (0 == ns.ins) hs(Gs, ns.len, 0, Ks), ns.next();
        else if (0 != cs.len || cs.done) {
          if (ns.done || cs.done) throw new Error("Mismatched change set lengths");
          {
            let ss = Math.min(ns.len2, cs.len),
              ws = Gs.length;
            if (-1 == ns.ins) {
              let ws = -1 == cs.ins ? -1 : cs.off ? 0 : cs.ins;
              hs(Gs, ss, ws, Ks), us && ws && Ss(us, Gs, cs.text)
            } else - 1 == cs.ins ? (hs(Gs, ns.off ? 0 : ns.len, ss, Ks), us && Ss(us, Gs, ns.textBit(ss))) : (hs(Gs, ns.off ? 0 : ns.len, cs.off ? 0 : cs.ins, Ks), us && !cs.off && Ss(us, Gs, cs.text));
            Ks = (ns.ins > ss || cs.ins >= 0 && cs.len > ss) && (Ks || Gs.length > ws), ns.forward2(ss), cs.forward(ss)
          }
        } else hs(Gs, 0, cs.ins, Ks), us && Ss(us, Gs, cs.text), cs.next()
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
        } = this.set, ws = this.i - 2 >> 1;
        return ws >= ss.length ? ks.empty : ss[ws]
      }
      textBit(ss) {
        let {
          inserted: ws
        } = this.set, Gs = this.i - 2 >> 1;
        return Gs >= ws.length && !ss ? ks.empty : ws[Gs].slice(this.off, null == ss ? void 0 : this.off + ss)
      }
      forward(ss) {
        ss == this.len ? this.next() : (this.len -= ss, this.off += ss)
      }
      forward2(ss) {
        -1 == this.ins ? this.forward(ss) : ss == this.ins ? this.next() : (this.ins -= ss, this.off += ss)
      }
    }
    class Ls {
      constructor(ss, ws, Gs) {
        this.from = ss, this.to = ws, this.flags = Gs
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
        let ws, Gs, us = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? ws = Gs = ss.mapPos(this.from, us) : (ws = ss.mapPos(this.from, 1), Gs = ss.mapPos(this.to, -1)), ws == this.from && Gs == this.to ? this : new Ls(ws, Gs, this.flags)
      }
      extend(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss,
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (ss <= this.anchor && ws >= this.anchor) return ps.range(ss, ws, void 0, void 0, Gs);
        let us = Math.abs(ss - this.anchor) > Math.abs(ws - this.anchor) ? ss : ws;
        return ps.range(this.anchor, us, void 0, void 0, Gs)
      }
      eq(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == ss.anchor && this.head == ss.head && this.goalColumn == ss.goalColumn && (!ws || !this.empty || this.assoc == ss.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(ss) {
        if (!ss || "number" != typeof ss.anchor || "number" != typeof ss.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return ps.range(ss.anchor, ss.head)
      }
      static create(ss, ws, Gs) {
        return new Ls(ss, ws, Gs)
      }
    }
    class ps {
      constructor(ss, ws) {
        this.Sq = ss, this.mainIndex = ws
      }
      map(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return ss.empty ? this : ps.create(this.Sq.map((Gs => Gs.map(ss, ws))), this.mainIndex)
      }
      eq(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.Sq.length != ss.Sq.length || this.mainIndex != ss.mainIndex) return !1;
        for (let Gs = 0; Gs < this.Sq.length; Gs++)
          if (!this.Sq[Gs].eq(ss.Sq[Gs], ws)) return !1;
        return !0
      }
      get main() {
        return this.Sq[this.mainIndex]
      }
      asSingle() {
        return 1 == this.Sq.length ? this : new ps([this.main], 0)
      }
      addRange(ss) {
        let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return ps.create([ss].concat(this.Sq), ws ? 0 : this.mainIndex + 1)
      }
      replaceRange(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          Gs = this.Sq.slice();
        return Gs[ws] = ss, ps.create(Gs, this.mainIndex)
      }
      toJSON() {
        return {
          Sq: this.Sq.map((ss => ss.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(ss) {
        if (!ss || !Array.isArray(ss.Sq) || "number" != typeof ss.main || ss.main >= ss.Sq.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new ps(ss.Sq.map((ss => Ls.fromJSON(ss))), ss.main)
      }
      static single(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
        return new ps([ps.range(ss, ws)], 0)
      }
      static create(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == ss.length) throw new RangeError("A selection needs at least one range");
        for (let Gs = 0, us = 0; us < ss.length; us++) {
          let ns = ss[us];
          if (ns.empty ? ns.from <= Gs : ns.from < Gs) return ps.normalized(ss.slice(), ws);
          Gs = ns.to
        }
        return new ps(ss, ws)
      }
      static cursor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Gs = arguments.length > 2 ? arguments[2] : void 0,
          us = arguments.length > 3 ? arguments[3] : void 0;
        return Ls.create(ss, ss, (0 == ws ? 0 : ws < 0 ? 8 : 16) | (null == Gs ? 7 : Math.min(6, Gs)) | (null !== us && void 0 !== us ? us : 16777215) << 6)
      }
      static range(ss, ws, Gs, us, ns) {
        let cs = (null !== Gs && void 0 !== Gs ? Gs : 16777215) << 6 | (null == us ? 7 : Math.min(6, us));
        return ns || ss == ws || (ns = ws < ss ? 1 : -1), ws < ss ? Ls.create(ws, ss, 48 | cs) : Ls.create(ss, ws, (ns ? ns < 0 ? 8 : 16 : 0) | cs)
      }
      static normalized(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Gs = ss[ws];
        ss.sort(((ss, ws) => ss.from - ws.from)), ws = ss.indexOf(Gs);
        for (let us = 1; us < ss.length; us++) {
          let Gs = ss[us],
            ns = ss[us - 1];
          if (Gs.empty ? Gs.from <= ns.to : Gs.from < ns.to) {
            let cs = ns.from,
              Es = Math.max(Gs.to, ns.to);
            us <= ws && ws--, ss.splice(--us, 2, Gs.anchor > Gs.head ? ps.range(Es, cs) : ps.range(cs, Es))
          }
        }
        return new ps(ss, ws)
      }
    }

    function vs(ss, ws) {
      for (let Gs of ss.Sq)
        if (Gs.to > ws) throw new RangeError("Selection points outside of document")
    }
    let Ys = 0;
    class as {
      constructor(ss, ws, Gs, us, ns) {
        this.combine = ss, this.compareInput = ws, this.compare = Gs, this.isStatic = us, this.id = Ys++, this.default = ss([]), this.extensions = "function" == typeof ns ? ns(this) : ns
      }
      get reader() {
        return this
      }
      static define() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new as(ss.combine || (ss => ss), ss.compareInput || ((ss, ws) => ss === ws), ss.compare || (ss.combine ? (ss, ws) => ss === ws : fs), !!ss.static, ss.enables)
      }
      of(ss) {
        return new Ns([], this, 0, ss)
      }
      compute(ss, ws) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new Ns(ss, this, 1, ws)
      }
      computeN(ss, ws) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new Ns(ss, this, 2, ws)
      }
      from(ss, ws) {
        return ws || (ws = ss => ss), this.compute([ss], (Gs => ws(Gs.field(ss))))
      }
    }

    function fs(ss, ws) {
      return ss == ws || ss.length == ws.length && ss.every(((ss, Gs) => ss === ws[Gs]))
    }
    class Ns {
      constructor(ss, ws, Gs, us) {
        this.dependencies = ss, this.facet = ws, this.type = Gs, this.value = us, this.id = Ys++
      }
      dynamicSlot(ss) {
        var ws;
        let Gs = this.value,
          us = this.facet.compareInput,
          ns = this.id,
          cs = ss[ns] >> 1,
          Es = 2 == this.type,
          Ks = !1,
          bs = !1,
          os = [];
        for (let Zs of this.dependencies) "doc" == Zs ? Ks = !0 : "selection" == Zs ? bs = !0 : 0 == (1 & (null !== (ws = ss[Zs.id]) && void 0 !== ws ? ws : 1)) && os.push(ss[Zs.id]);
        return {
          create: ss => (ss.values[cs] = Gs(ss), 1),
          update(ss, ws) {
            if (Ks && ws.docChanged || bs && (ws.docChanged || ws.selection) || As(ss, os)) {
              let ws = Gs(ss);
              if (Es ? !Xs(ws, ss.values[cs], us) : !us(ws, ss.values[cs])) return ss.values[cs] = ws, 1
            }
            return 0
          },
          reconfigure: (ss, ws) => {
            let Ks, bs = ws.config.address[ns];
            if (null != bs) {
              let ns = Uw(ws, bs);
              if (this.dependencies.every((Gs => Gs instanceof as ? ws.facet(Gs) === ss.facet(Gs) : !(Gs instanceof sw) || ws.field(Gs, !1) == ss.field(Gs, !1))) || (Es ? Xs(Ks = Gs(ss), ns, us) : us(Ks = Gs(ss), ns))) return ss.values[cs] = ns, 0
            } else Ks = Gs(ss);
            return ss.values[cs] = Ks, 1
          }
        }
      }
    }

    function Xs(ss, ws, Gs) {
      if (ss.length != ws.length) return !1;
      for (let us = 0; us < ss.length; us++)
        if (!Gs(ss[us], ws[us])) return !1;
      return !0
    }

    function As(ss, ws) {
      let Gs = !1;
      for (let us of ws) 1 & Zw(ss, us) && (Gs = !0);
      return Gs
    }

    function ds(ss, ws, Gs) {
      let us = Gs.map((ws => ss[ws.id])),
        ns = Gs.map((ss => ss.type)),
        cs = us.filter((ss => !(1 & ss))),
        Es = ss[ws.id] >> 1;

      function Ks(ss) {
        let Gs = [];
        for (let ws = 0; ws < us.length; ws++) {
          let cs = Uw(ss, us[ws]);
          if (2 == ns[ws])
            for (let ss of cs) Gs.push(ss);
          else Gs.push(cs)
        }
        return ws.combine(Gs)
      }
      return {
        create(ss) {
          for (let ws of us) Zw(ss, ws);
          return ss.values[Es] = Ks(ss), 1
        },
        update(ss, Gs) {
          if (!As(ss, cs)) return 0;
          let us = Ks(ss);
          return ws.compare(us, ss.values[Es]) ? 0 : (ss.values[Es] = us, 1)
        },
        reconfigure(ss, ns) {
          let cs = As(ss, us),
            bs = ns.config.facets[ws.id],
            os = ns.facet(ws);
          if (bs && !cs && fs(Gs, bs)) return ss.values[Es] = os, 0;
          let Zs = Ks(ss);
          return ws.compare(Zs, os) ? (ss.values[Es] = os, 0) : (ss.values[Es] = Zs, 1)
        }
      }
    }
    const is = as.define({
      static: !0
    });
    class sw {
      constructor(ss, ws, Gs, us, ns) {
        this.id = ss, this.createF = ws, this.updateF = Gs, this.compareF = us, this.spec = ns, this.provides = void 0
      }
      static define(ss) {
        let ws = new sw(Ys++, ss.create, ss.update, ss.compare || ((ss, ws) => ss === ws), ss);
        return ss.provide && (ws.provides = ss.provide(ws)), ws
      }
      create(ss) {
        let ws = ss.facet(is).find((ss => ss.field == this));
        return ((null === ws || void 0 === ws ? void 0 : ws.create) || this.createF)(ss)
      }
      slot(ss) {
        let ws = ss[this.id] >> 1;
        return {
          create: ss => (ss.values[ws] = this.create(ss), 1),
          update: (ss, Gs) => {
            let us = ss.values[ws],
              ns = this.updateF(us, Gs);
            return this.compareF(us, ns) ? 0 : (ss.values[ws] = ns, 1)
          },
          reconfigure: (ss, Gs) => {
            let us, ns = ss.facet(is),
              cs = Gs.facet(is);
            return (us = ns.find((ss => ss.field == this))) && us != cs.find((ss => ss.field == this)) ? (ss.values[ws] = us.create(ss), 1) : null != Gs.config.address[this.id] ? (ss.values[ws] = Gs.field(this), 0) : (ss.values[ws] = this.create(ss), 1)
          }
        }
      }
      init(ss) {
        return [this, is.of({
          field: this,
          create: ss
        })]
      }
      get extension() {
        return this
      }
    }
    const ww = 4,
      Gw = 3,
      uw = 2,
      nw = 1;

    function Ew(ss) {
      return ws => new Kw(ws, ss)
    }
    const Jw = {
      highest: Ew(0),
      high: Ew(nw),
      default: Ew(uw),
      low: Ew(Gw),
      lowest: Ew(ww)
    };
    class Kw {
      constructor(ss, ws) {
        this.inner = ss, this.prec = ws
      }
    }
    class jw {
      of(ss) {
        return new bw(this, ss)
      }
      reconfigure(ss) {
        return jw.reconfigure.of({
          compartment: this,
          extension: ss
        })
      }
      get(ss) {
        return ss.config.compartments.get(this)
      }
    }
    class bw {
      constructor(ss, ws) {
        this.compartment = ss, this.inner = ws
      }
    }
    class ow {
      constructor(ss, ws, Gs, us, ns, cs) {
        for (this.base = ss, this.compartments = ws, this.dynamicSlots = Gs, this.address = us, this.staticValues = ns, this.facets = cs, this.statusTemplate = []; this.statusTemplate.length < Gs.length;) this.statusTemplate.push(0)
      }
      staticFacet(ss) {
        let ws = this.address[ss.id];
        return null == ws ? ss.default : this.staticValues[ws >> 1]
      }
      static resolve(ss, ws, Gs) {
        let us = [],
          ns = Object.create(null),
          cs = new Map;
        for (let Us of function(ss, ws, Gs) {
            let us = [
                [],
                [],
                [],
                [],
                []
              ],
              ns = new Map;

            function cs(ss, Es) {
              let Ks = ns.get(ss);
              if (null != Ks) {
                if (Ks <= Es) return;
                let ws = us[Ks].indexOf(ss);
                ws > -1 && us[Ks].splice(ws, 1), ss instanceof bw && Gs.delete(ss.compartment)
              }
              if (ns.set(ss, Es), Array.isArray(ss))
                for (let ws of ss) cs(ws, Es);
              else if (ss instanceof bw) {
                if (Gs.has(ss.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let us = ws.get(ss.compartment) || ss.inner;
                Gs.set(ss.compartment, us), cs(us, Es)
              } else if (ss instanceof Kw) cs(ss.inner, ss.prec);
              else if (ss instanceof sw) us[Es].push(ss), ss.provides && cs(ss.provides, Es);
              else if (ss instanceof Ns) us[Es].push(ss), ss.facet.extensions && cs(ss.facet.extensions, uw);
              else {
                let ws = ss.extension;
                if (!ws) throw new Error(`Unrecognized extension value in extension set (${ss}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                cs(ws, Es)
              }
            }
            return cs(ss, uw), us.reduce(((ss, ws) => ss.concat(ws)))
          }(ss, ws, cs)) Us instanceof sw ? us.push(Us) : (ns[Us.facet.id] || (ns[Us.facet.id] = [])).push(Us);
        let Es = Object.create(null),
          Ks = [],
          bs = [];
        for (let Us of us) Es[Us.id] = bs.length << 1, bs.push((ss => Us.slot(ss)));
        let os = null === Gs || void 0 === Gs ? void 0 : Gs.config.facets;
        for (let Us in ns) {
          let ss = ns[Us],
            ws = ss[0].facet,
            us = os && os[Us] || [];
          if (ss.every((ss => 0 == ss.type)))
            if (Es[ws.id] = Ks.length << 1 | 1, fs(us, ss)) Ks.push(Gs.facet(ws));
            else {
              let us = ws.combine(ss.map((ss => ss.value)));
              Ks.push(Gs && ws.compare(us, Gs.facet(ws)) ? Gs.facet(ws) : us)
            }
          else {
            for (let ws of ss) 0 == ws.type ? (Es[ws.id] = Ks.length << 1 | 1, Ks.push(ws.value)) : (Es[ws.id] = bs.length << 1, bs.push((ss => ws.dynamicSlot(ss))));
            Es[ws.id] = bs.length << 1, bs.push((Gs => ds(Gs, ws, ss)))
          }
        }
        let Zs = bs.map((ss => ss(Es)));
        return new ow(ss, cs, Zs, Es, Ks, ns)
      }
    }

    function Zw(ss, ws) {
      if (1 & ws) return 2;
      let Gs = ws >> 1,
        us = ss.status[Gs];
      if (4 == us) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & us) return us;
      ss.status[Gs] = 4;
      let ns = ss.computeSlot(ss, ss.config.dynamicSlots[Gs]);
      return ss.status[Gs] = 2 | ns
    }

    function Uw(ss, ws) {
      return 1 & ws ? ss.config.staticValues[ws >> 1] : ss.values[ws >> 1]
    }
    const Pw = as.define(),
      xw = as.define({
        combine: ss => ss.some((ss => ss)),
        static: !0
      }),
      qw = as.define({
        combine: ss => ss.length ? ss[0] : void 0,
        static: !0
      }),
      kw = as.define(),
      Qw = as.define(),
      Mw = as.define(),
      lw = as.define({
        combine: ss => !!ss.length && ss[0]
      });
    class Cw {
      constructor(ss, ws) {
        this.type = ss, this.value = ws
      }
      static define() {
        return new mw
      }
    }
    class mw {
      of(ss) {
        return new Cw(this, ss)
      }
    }
    class gw {
      constructor(ss) {
        this.map = ss
      }
      of(ss) {
        return new rw(this, ss)
      }
    }
    class rw {
      constructor(ss, ws) {
        this.type = ss, this.value = ws
      }
      map(ss) {
        let ws = this.type.map(this.value, ss);
        return void 0 === ws ? void 0 : ws == this.value ? this : new rw(this.type, ws)
      }
      is(ss) {
        return this.type == ss
      }
      static define() {
        return new gw((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (ss => ss))
      }
      static mapEffects(ss, ws) {
        if (!ss.length) return ss;
        let Gs = [];
        for (let us of ss) {
          let ss = us.map(ws);
          ss && Gs.push(ss)
        }
        return Gs
      }
    }
    rw.reconfigure = rw.define(), rw.appendConfig = rw.define();
    class Dw {
      constructor(ss, ws, Gs, us, ns, cs) {
        this.startState = ss, this.changes = ws, this.selection = Gs, this.effects = us, this.annotations = ns, this.scrollIntoView = cs, this._doc = null, this._state = null, Gs && vs(Gs, ws.newLength), ns.some((ss => ss.type == Dw.time)) || (this.annotations = ns.concat(Dw.time.of(Date.now())))
      }
      static create(ss, ws, Gs, us, ns, cs) {
        return new Dw(ss, ws, Gs, us, ns, cs)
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
        for (let ws of this.annotations)
          if (ws.type == ss) return ws.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(ss) {
        let ws = this.annotation(Dw.userEvent);
        return !(!ws || !(ws == ss || ws.length > ss.length && ws.slice(0, ss.length) == ss && "." == ws[ss.length]))
      }
    }

    function yw(ss, ws) {
      let Gs = [];
      for (let us = 0, ns = 0;;) {
        let cs, Es;
        if (us < ss.length && (ns == ws.length || ws[ns] >= ss[us])) cs = ss[us++], Es = ss[us++];
        else {
          if (!(ns < ws.length)) return Gs;
          cs = ws[ns++], Es = ws[ns++]
        }!Gs.length || Gs[Gs.length - 1] < cs ? Gs.push(cs, Es) : Gs[Gs.length - 1] < Es && (Gs[Gs.length - 1] = Es)
      }
    }

    function Fw(ss, ws, Gs) {
      var us;
      let ns, cs, Es;
      return Gs ? (ns = ws.changes, cs = Ts.empty(ws.changes.length), Es = ss.changes.compose(ws.changes)) : (ns = ws.changes.map(ss.changes), cs = ss.changes.mapDesc(ws.changes, !0), Es = ss.changes.compose(ns)), {
        changes: Es,
        selection: ws.selection ? ws.selection.map(cs) : null === (us = ss.selection) || void 0 === us ? void 0 : us.map(ns),
        effects: rw.mapEffects(ss.effects, ns).concat(rw.mapEffects(ws.effects, cs)),
        annotations: ss.annotations.length ? ss.annotations.concat(ws.annotations) : ws.annotations,
        scrollIntoView: ss.scrollIntoView || ws.scrollIntoView
      }
    }

    function zw(ss, ws, Gs) {
      let us = ws.selection,
        ns = ew(ws.annotations);
      return ws.userEvent && (ns = ns.concat(Dw.userEvent.of(ws.userEvent))), {
        changes: ws.changes instanceof Ts ? ws.changes : Ts.of(ws.changes || [], Gs, ss.facet(qw)),
        selection: us && (us instanceof ps ? us : ps.single(us.anchor, us.head)),
        effects: ew(ws.effects),
        annotations: ns,
        scrollIntoView: !!ws.scrollIntoView
      }
    }

    function Ow(ss, ws, Gs) {
      let us = zw(ss, ws.length ? ws[0] : {}, ss.doc.length);
      ws.length && !1 === ws[0].filter && (Gs = !1);
      for (let cs = 1; cs < ws.length; cs++) {
        !1 === ws[cs].filter && (Gs = !1);
        let ns = !!ws[cs].sequential;
        us = Fw(us, zw(ss, ws[cs], ns ? us.changes.newLength : ss.doc.length), ns)
      }
      let ns = Dw.create(ss, us.changes, us.selection, us.effects, us.annotations, us.scrollIntoView);
      return function(ss) {
        let ws = ss.startState,
          Gs = ws.facet(Mw),
          us = ss;
        for (let ns = Gs.length - 1; ns >= 0; ns--) {
          let cs = Gs[ns](ss);
          cs && Object.keys(cs).length && (us = Fw(us, zw(ws, cs, ss.changes.newLength), !0))
        }
        return us == ss ? ss : Dw.create(ws, ss.changes, ss.selection, us.effects, us.annotations, us.scrollIntoView)
      }(Gs ? function(ss) {
        let ws = ss.startState,
          Gs = !0;
        for (let ns of ws.facet(kw)) {
          let ws = ns(ss);
          if (!1 === ws) {
            Gs = !1;
            break
          }
          Array.isArray(ws) && (Gs = !0 === Gs ? ws : yw(Gs, ws))
        }
        if (!0 !== Gs) {
          let us, ns;
          if (!1 === Gs) ns = ss.changes.invertedDesc, us = Ts.empty(ws.doc.length);
          else {
            let ws = ss.changes.filter(Gs);
            us = ws.changes, ns = ws.filtered.mapDesc(ws.changes).invertedDesc
          }
          ss = Dw.create(ws, us, ss.selection && ss.selection.map(ns), rw.mapEffects(ss.effects, ns), ss.annotations, ss.scrollIntoView)
        }
        let us = ws.facet(Qw);
        for (let ns = us.length - 1; ns >= 0; ns--) {
          let Gs = us[ns](ss);
          ss = Gs instanceof Dw ? Gs : Array.isArray(Gs) && 1 == Gs.length && Gs[0] instanceof Dw ? Gs[0] : Ow(ws, ew(Gs), !1)
        }
        return ss
      }(ns) : ns)
    }
    Dw.time = Cw.define(), Dw.userEvent = Cw.define(), Dw.addToHistory = Cw.define(), Dw.remote = Cw.define();
    const Iw = [];

    function ew(ss) {
      return null == ss ? Iw : Array.isArray(ss) ? ss : [ss]
    }
    var Bw = function(ss) {
      return ss[ss.Word = 0] = "Word", ss[ss.Space = 1] = "Space", ss[ss.Other = 2] = "Other", ss
    }(Bw || (Bw = {}));
    const Hw = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let Tw;
    try {
      Tw = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (cG) {}

    function hw(ss) {
      return ws => {
        if (!/\S/.test(ws)) return Bw.Space;
        if (function(ss) {
            if (Tw) return Tw.test(ss);
            for (let ws = 0; ws < ss.length; ws++) {
              let Gs = ss[ws];
              if (/\w/.test(Gs) || Gs > "\x80" && (Gs.toUpperCase() != Gs.toLowerCase() || Hw.test(Gs))) return !0
            }
            return !1
          }(ws)) return Bw.Word;
        for (let Gs = 0; Gs < ss.length; Gs++)
          if (ws.indexOf(ss[Gs]) > -1) return Bw.Word;
        return Bw.Other
      }
    }
    class Sw {
      constructor(ss, ws, Gs, us, ns, cs) {
        this.config = ss, this.doc = ws, this.selection = Gs, this.values = us, this.status = ss.statusTemplate.slice(), this.computeSlot = ns, cs && (cs._state = this);
        for (let Es = 0; Es < this.config.dynamicSlots.length; Es++) Zw(this, Es << 1);
        this.computeSlot = null
      }
      field(ss) {
        let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Gs = this.config.address[ss.id];
        if (null != Gs) return Zw(this, Gs), Uw(this, Gs);
        if (ws) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
        return Ow(this, ws, !0)
      }
      applyTransaction(ss) {
        let ws, Gs = this.config,
          {
            base: us,
            compartments: ns
          } = Gs;
        for (let Es of ss.effects) Es.is(jw.reconfigure) ? (Gs && (ns = new Map, Gs.compartments.forEach(((ss, ws) => ns.set(ws, ss))), Gs = null), ns.set(Es.value.compartment, Es.value.extension)) : Es.is(rw.reconfigure) ? (Gs = null, us = Es.value) : Es.is(rw.appendConfig) && (Gs = null, us = ew(us).concat(Es.value));
        if (Gs) ws = ss.startState.values.slice();
        else {
          Gs = ow.resolve(us, ns, this), ws = new Sw(Gs, this.doc, this.selection, Gs.dynamicSlots.map((() => null)), ((ss, ws) => ws.reconfigure(ss, this)), null).values
        }
        let cs = ss.startState.facet(xw) ? ss.newSelection : ss.newSelection.asSingle();
        new Sw(Gs, ss.newDoc, cs, ws, ((ws, Gs) => Gs.update(ws, ss)), ss)
      }
      replaceSelection(ss) {
        return "string" == typeof ss && (ss = this.toText(ss)), this.changeByRange((ws => ({
          changes: {
            from: ws.from,
            to: ws.to,
            insert: ss
          },
          range: ps.cursor(ws.from + ss.length)
        })))
      }
      changeByRange(ss) {
        let ws = this.selection,
          Gs = ss(ws.Sq[0]),
          us = this.changes(Gs.changes),
          ns = [Gs.range],
          cs = ew(Gs.effects);
        for (let Es = 1; Es < ws.Sq.length; Es++) {
          let Gs = ss(ws.Sq[Es]),
            Ks = this.changes(Gs.changes),
            bs = Ks.map(us);
          for (let ss = 0; ss < Es; ss++) ns[ss] = ns[ss].map(bs);
          let os = us.mapDesc(Ks, !0);
          ns.push(Gs.range.map(os)), us = us.compose(bs), cs = rw.mapEffects(cs, bs).concat(rw.mapEffects(ew(Gs.effects), os))
        }
        return {
          changes: us,
          selection: ps.create(ns, ws.mainIndex),
          effects: cs
        }
      }
      changes() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return ss instanceof Ts ? ss : Ts.of(ss, this.doc.length, this.facet(Sw.lineSeparator))
      }
      toText(ss) {
        return ks.of(ss.split(this.facet(Sw.lineSeparator) || es))
      }
      sliceDoc() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(ss, ws, this.lineBreak)
      }
      facet(ss) {
        let ws = this.config.address[ss.id];
        return null == ws ? ss.default : (Zw(this, ws), Uw(this, ws))
      }
      toJSON(ss) {
        let ws = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (ss)
          for (let Gs in ss) {
            let us = ss[Gs];
            us instanceof sw && null != this.config.address[us.id] && (ws[Gs] = us.spec.toJSON(this.field(ss[Gs]), this))
          }
        return ws
      }
      static fromJSON(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Gs = arguments.length > 2 ? arguments[2] : void 0;
        if (!ss || "string" != typeof ss.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let us = [];
        if (Gs)
          for (let ns in Gs)
            if (Object.prototype.hasOwnProperty.call(ss, ns)) {
              let ws = Gs[ns],
                cs = ss[ns];
              us.push(ws.init((ss => ws.spec.fromJSON(cs, ss))))
            } return Sw.create({
          doc: ss.doc,
          selection: ps.fromJSON(ss.selection),
          extensions: ws.extensions ? us.concat([ws.extensions]) : us
        })
      }
      static create() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          ws = ow.resolve(ss.extensions || [], new Map),
          Gs = ss.doc instanceof ks ? ss.doc : ks.of((ss.doc || "").split(ws.staticFacet(Sw.lineSeparator) || es)),
          us = ss.selection ? ss.selection instanceof ps ? ss.selection : ps.single(ss.selection.anchor, ss.selection.head) : ps.single(0);
        return vs(us, Gs.length), ws.staticFacet(xw) || (us = us.asSingle()), new Sw(ws, Gs, us, ws.dynamicSlots.map((() => null)), ((ss, ws) => ws.create(ss)), null)
      }
      get tabSize() {
        return this.facet(Sw.tabSize)
      }
      get lineBreak() {
        return this.facet(Sw.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(lw)
      }
      phrase(ss) {
        for (var ws = arguments.length, Gs = new Array(ws > 1 ? ws - 1 : 0), us = 1; us < ws; us++) Gs[us - 1] = arguments[us];
        for (let ns of this.facet(Sw.phrases))
          if (Object.prototype.hasOwnProperty.call(ns, ss)) {
            ss = ns[ss];
            break
          } return Gs.length && (ss = ss.replace(/\$(\$|\d*)/g, ((ss, ws) => {
          if ("$" == ws) return "$";
          let us = +(ws || 1);
          return !us || us > Gs.length ? ss : Gs[us - 1]
        }))), ss
      }
      languageDataAt(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          us = [];
        for (let ns of this.facet(Pw))
          for (let cs of ns(this, ws, Gs)) Object.prototype.hasOwnProperty.call(cs, ss) && us.push(cs[ss]);
        return us
      }
      charCategorizer(ss) {
        let ws = this.languageDataAt("wordChars", ss);
        return hw(ws.length ? ws[0] : "")
      }
      wordAt(ss) {
        let {
          text: ws,
          from: Gs,
          length: us
        } = this.doc.lineAt(ss), ns = this.charCategorizer(ss), cs = ss - Gs, Es = ss - Gs;
        for (; cs > 0;) {
          let ss = Fs(ws, cs, !1);
          if (ns(ws.slice(ss, cs)) != Bw.Word) break;
          cs = ss
        }
        for (; Es < us;) {
          let ss = Fs(ws, Es);
          if (ns(ws.slice(Es, ss)) != Bw.Word) break;
          Es = ss
        }
        return cs == Es ? null : ps.range(cs + Gs, Es + Gs)
      }
    }

    function tw(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        us = {};
      for (let ns of ss)
        for (let ss of Object.keys(ns)) {
          let ws = ns[ss],
            cs = us[ss];
          if (void 0 === cs) us[ss] = ws;
          else if (cs === ws || void 0 === ws);
          else {
            if (!Object.hasOwnProperty.call(Gs, ss)) throw new Error("Config merge conflict for field " + ss);
            us[ss] = Gs[ss](cs, ws)
          }
        }
      for (let ns in ws) void 0 === us[ns] && (us[ns] = ws[ns]);
      return us
    }
    Sw.allowMultipleSelections = xw, Sw.tabSize = as.define({
      combine: ss => ss.length ? ss[0] : 4
    }), Sw.lineSeparator = qw, Sw.readOnly = lw, Sw.phrases = as.define({
      compare(ss, ws) {
        let Gs = Object.keys(ss),
          us = Object.keys(ws);
        return Gs.length == us.length && Gs.every((Gs => ss[Gs] == ws[Gs]))
      }
    }), Sw.languageData = Pw, Sw.changeFilter = kw, Sw.transactionFilter = Qw, Sw.transactionExtender = Mw, jw.reconfigure = rw.define();
    class Rw {
      eq(ss) {
        return this == ss
      }
      range(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss;
        return Vw.create(ss, ws, this)
      }
    }

    function Ww(ss, ws) {
      return ss == ws || ss.constructor == ws.constructor && ss.eq(ws)
    }
    Rw.prototype.startSide = Rw.prototype.endSide = 0, Rw.prototype.point = !1, Rw.prototype.mapMode = Bs.TrackDel;
    class Vw {
      constructor(ss, ws, Gs) {
        this.from = ss, this.to = ws, this.value = Gs
      }
      static create(ss, ws, Gs) {
        return new Vw(ss, ws, Gs)
      }
    }

    function Lw(ss, ws) {
      return ss.from - ws.from || ss.value.startSide - ws.value.startSide
    }
    class pw {
      constructor(ss, ws, Gs, us) {
        this.from = ss, this.to = ws, this.value = Gs, this.Ebs = us
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          ns = Gs ? this.to : this.from;
        for (let cs = us, Es = ns.length;;) {
          if (cs == Es) return cs;
          let us = cs + Es >> 1,
            Ks = ns[us] - ss || (Gs ? this.value[us].endSide : this.value[us].startSide) - ws;
          if (us == cs) return Ks >= 0 ? cs : Es;
          Ks >= 0 ? Es = us : cs = us + 1
        }
      }
      between(ss, ws, Gs, us) {
        for (let ns = this.findIndex(ws, -1e9, !0), cs = this.findIndex(Gs, 1e9, !1, ns); ns < cs; ns++)
          if (!1 === us(this.from[ns] + ss, this.to[ns] + ss, this.value[ns])) return !1
      }
      map(ss, ws) {
        let Gs = [],
          us = [],
          ns = [],
          cs = -1,
          Es = -1;
        for (let Ks = 0; Ks < this.value.length; Ks++) {
          let bs, os, Zs = this.value[Ks],
            Us = this.from[Ks] + ss,
            Ps = this.to[Ks] + ss;
          if (Us == Ps) {
            let ss = ws.mapPos(Us, Zs.startSide, Zs.mapMode);
            if (null == ss) continue;
            if (bs = os = ss, Zs.startSide != Zs.endSide && (os = ws.mapPos(Us, Zs.endSide), os < bs)) continue
          } else if (bs = ws.mapPos(Us, Zs.startSide), os = ws.mapPos(Ps, Zs.endSide), bs > os || bs == os && Zs.startSide > 0 && Zs.endSide <= 0) continue;
          (os - bs || Zs.endSide - Zs.startSide) < 0 || (cs < 0 && (cs = bs), Zs.point && (Es = Math.max(Es, os - bs)), Gs.push(Zs), us.push(bs - cs), ns.push(os - cs))
        }
        return {
          mapped: Gs.length ? new pw(us, ns, Gs, Es) : null,
          pos: cs
        }
      }
    }
    class vw {
      constructor(ss, ws, Gs, us) {
        this.chunkPos = ss, this.chunk = ws, this.nextLayer = Gs, this.Ebs = us
      }
      static create(ss, ws, Gs, us) {
        return new vw(ss, ws, Gs, us)
      }
      get length() {
        let ss = this.chunk.length - 1;
        return ss < 0 ? 0 : Math.max(this.chunkEnd(ss), this.nextLayer.length)
      }
      get size() {
        if (this.eo) return 0;
        let ss = this.nextLayer.size;
        for (let ws of this.chunk) ss += ws.value.length;
        return ss
      }
      chunkEnd(ss) {
        return this.chunkPos[ss] + this.chunk[ss].length
      }
      update(ss) {
        let {
          add: ws = [],
          sort: Gs = !1,
          filterFrom: us = 0,
          filterTo: ns = this.length
        } = ss, cs = ss.filter;
        if (0 == ws.length && !cs) return this;
        if (Gs && (ws = ws.slice().sort(Lw)), this.eo) return ws.length ? vw.of(ws) : this;
        let Es = new fw(this, null, -1).goto(0),
          Ks = 0,
          bs = [],
          os = new Yw;
        for (; Es.value || Ks < ws.length;)
          if (Ks < ws.length && (Es.from - ws[Ks].from || Es.startSide - ws[Ks].value.startSide) >= 0) {
            let ss = ws[Ks++];
            os.addInner(ss.from, ss.to, ss.value) || bs.push(ss)
          } else 1 == Es.rangeIndex && Es.chunkIndex < this.chunk.length && (Ks == ws.length || this.chunkEnd(Es.chunkIndex) < ws[Ks].from) && (!cs || us > this.chunkEnd(Es.chunkIndex) || ns < this.chunkPos[Es.chunkIndex]) && os.addChunk(this.chunkPos[Es.chunkIndex], this.chunk[Es.chunkIndex]) ? Es.nextChunk() : ((!cs || us > Es.to || ns < Es.from || cs(Es.from, Es.to, Es.value)) && (os.addInner(Es.from, Es.to, Es.value) || bs.push(Vw.create(Es.from, Es.to, Es.value))), Es.next());
        return os.finishInner(this.nextLayer.eo && !bs.length ? vw.empty : this.nextLayer.update({
          add: bs,
          filter: cs,
          filterFrom: us,
          filterTo: ns
        }))
      }
      map(ss) {
        if (ss.empty || this.eo) return this;
        let ws = [],
          Gs = [],
          us = -1;
        for (let cs = 0; cs < this.chunk.length; cs++) {
          let ns = this.chunkPos[cs],
            Es = this.chunk[cs],
            Ks = ss.touchesRange(ns, ns + Es.length);
          if (!1 === Ks) us = Math.max(us, Es.Ebs), ws.push(Es), Gs.push(ss.mapPos(ns));
          else if (!0 === Ks) {
            let {
              mapped: cs,
              pos: Ks
            } = Es.map(ns, ss);
            cs && (us = Math.max(us, cs.Ebs), ws.push(cs), Gs.push(Ks))
          }
        }
        let ns = this.nextLayer.map(ss);
        return 0 == ws.length ? ns : new vw(Gs, ws, ns || vw.empty, us)
      }
      between(ss, ws, Gs) {
        if (!this.eo) {
          for (let us = 0; us < this.chunk.length; us++) {
            let ns = this.chunkPos[us],
              cs = this.chunk[us];
            if (ws >= ns && ss <= ns + cs.length && !1 === cs.between(ns, ss - ns, ws - ns, Gs)) return
          }
          this.nextLayer.between(ss, ws, Gs)
        }
      }
      iter() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return Nw.from([this]).goto(ss)
      }
      get eo() {
        return this.nextLayer == this
      }
      static iter(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Nw.from(ss).goto(ws)
      }
      static compare(ss, ws, Gs, us) {
        let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          cs = ss.filter((ss => ss.Ebs > 0 || !ss.eo && ss.Ebs >= ns)),
          Es = ws.filter((ss => ss.Ebs > 0 || !ss.eo && ss.Ebs >= ns)),
          Ks = aw(cs, Es, Gs),
          bs = new Aw(cs, Ks, ns),
          os = new Aw(Es, Ks, ns);
        Gs.iterGaps(((ss, ws, Gs) => dw(bs, ss, os, ws, Gs, us))), Gs.empty && 0 == Gs.length && dw(bs, 0, os, 0, 0, us)
      }
      static eq(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          us = arguments.length > 3 ? arguments[3] : void 0;
        null == us && (us = 999999999);
        let ns = ss.filter((ss => !ss.eo && ws.indexOf(ss) < 0)),
          cs = ws.filter((ws => !ws.eo && ss.indexOf(ws) < 0));
        if (ns.length != cs.length) return !1;
        if (!ns.length) return !0;
        let Es = aw(ns, cs),
          Ks = new Aw(ns, Es, 0).goto(Gs),
          bs = new Aw(cs, Es, 0).goto(Gs);
        for (;;) {
          if (Ks.to != bs.to || !iw(Ks.active, bs.active) || Ks.point && (!bs.point || !Ww(Ks.point, bs.point))) return !1;
          if (Ks.to > us) return !0;
          Ks.next(), bs.next()
        }
      }
      static spans(ss, ws, Gs, us) {
        let ns = new Aw(ss, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(ws),
          cs = ws,
          Es = ns.openStart;
        for (;;) {
          let ss = Math.min(ns.to, Gs);
          if (ns.point) {
            let Gs = ns.activeForPoint(ns.to),
              Ks = ns.pointFrom < ws ? Gs.length + 1 : ns.point.startSide < 0 ? Gs.length : Math.min(Gs.length, Es);
            us.point(cs, ss, ns.point, Gs, Ks, ns.pointRank), Es = Math.min(ns.openEnd(ss), Gs.length)
          } else ss > cs && (us.span(cs, ss, ns.active, Es), Es = ns.openEnd(ss));
          if (ns.to > Gs) return Es + (ns.point && ns.to > Gs ? 1 : 0);
          cs = ns.to, ns.next()
        }
      }
      static of (ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Gs = new Yw;
        for (let us of ss instanceof Vw ? [ss] : ws ? function(ss) {
            if (ss.length > 1)
              for (let ws = ss[0], Gs = 1; Gs < ss.length; Gs++) {
                let us = ss[Gs];
                if (Lw(ws, us) > 0) return ss.slice().sort(Lw);
                ws = us
              }
            return ss
          }(ss) : ss) Gs.add(us.from, us.to, us.value);
        return Gs.finish()
      }
      static join(ss) {
        if (!ss.length) return vw.empty;
        let ws = ss[ss.length - 1];
        for (let Gs = ss.length - 2; Gs >= 0; Gs--)
          for (let us = ss[Gs]; us != vw.empty; us = us.nextLayer) ws = new vw(us.chunkPos, us.chunk, ws, Math.max(us.Ebs, ws.Ebs));
        return ws
      }
    }
    vw.empty = new vw([], [], null, -1), vw.empty.nextLayer = vw.empty;
    class Yw {
      finishChunk(ss) {
        this.chunks.push(new pw(this.from, this.to, this.value, this.Ebs)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.Ebs), this.Ebs = -1, ss && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.Ebs = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(ss, ws, Gs) {
        this.addInner(ss, ws, Gs) || (this.nextLayer || (this.nextLayer = new Yw)).add(ss, ws, Gs)
      }
      addInner(ss, ws, Gs) {
        let us = ss - this.lastTo || Gs.startSide - this.last.endSide;
        if (us <= 0 && (ss - this.lastFrom || Gs.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(us < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = ss), this.from.push(ss - this.chunkStart), this.to.push(ws - this.chunkStart), this.last = Gs, this.lastFrom = ss, this.lastTo = ws, this.value.push(Gs), Gs.point && (this.Ebs = Math.max(this.Ebs, ws - ss)), !0)
      }
      addChunk(ss, ws) {
        if ((ss - this.lastTo || ws.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, ws.Ebs), this.chunks.push(ws), this.chunkPos.push(ss);
        let Gs = ws.value.length - 1;
        return this.last = ws.value[Gs], this.lastFrom = ws.from[Gs] + ss, this.lastTo = ws.to[Gs] + ss, !0
      }
      finish() {
        return this.finishInner(vw.empty)
      }
      finishInner(ss) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return ss;
        let ws = vw.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(ss) : ss, this.setMaxPoint);
        return this.from = null, ws
      }
    }

    function aw(ss, ws, Gs) {
      let us = new Map;
      for (let cs of ss)
        for (let ss = 0; ss < cs.chunk.length; ss++) cs.chunk[ss].Ebs <= 0 && us.set(cs.chunk[ss], cs.chunkPos[ss]);
      let ns = new Set;
      for (let cs of ws)
        for (let ss = 0; ss < cs.chunk.length; ss++) {
          let ws = us.get(cs.chunk[ss]);
          null == ws || (Gs ? Gs.mapPos(ws) : ws) != cs.chunkPos[ss] || (null === Gs || void 0 === Gs ? void 0 : Gs.touchesRange(ws, ws + cs.chunk[ss].length)) || ns.add(cs.chunk[ss])
        }
      return ns
    }
    class fw {
      constructor(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = ss, this.skip = ws, this.Jbs = Gs, this.rank = us
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(ss, ws, !1), this
      }
      gotoInner(ss, ws, Gs) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let ws = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(ws) || this.layer.chunkEnd(this.chunkIndex) < ss || ws.Ebs < this.Jbs)) break;
          this.chunkIndex++, Gs = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let us = this.layer.chunk[this.chunkIndex].findIndex(ss - this.layer.chunkPos[this.chunkIndex], ws, !0);
          (!Gs || this.rangeIndex < us) && this.setRangeIndex(us)
        }
        this.next()
      }
      forward(ss, ws) {
        (this.to - ss || this.endSide - ws) < 0 && this.gotoInner(ss, ws, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let ss = this.layer.chunkPos[this.chunkIndex],
              ws = this.layer.chunk[this.chunkIndex],
              Gs = ss + ws.from[this.rangeIndex];
            if (this.from = Gs, this.to = ss + ws.to[this.rangeIndex], this.value = ws.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.Jbs < 0 || this.value.point && this.to - this.from >= this.Jbs) break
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
    class Nw {
      constructor(ss) {
        this.heap = ss
      }
      static from(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          us = [];
        for (let ns = 0; ns < ss.length; ns++)
          for (let cs = ss[ns]; !cs.eo; cs = cs.nextLayer) cs.Ebs >= Gs && us.push(new fw(cs, ws, Gs, ns));
        return 1 == us.length ? us[0] : new Nw(us)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let Gs of this.heap) Gs.goto(ss, ws);
        for (let Gs = this.heap.length >> 1; Gs >= 0; Gs--) Xw(this.heap, Gs);
        return this.next(), this
      }
      forward(ss, ws) {
        for (let Gs of this.heap) Gs.forward(ss, ws);
        for (let Gs = this.heap.length >> 1; Gs >= 0; Gs--) Xw(this.heap, Gs);
        (this.to - ss || this.value.endSide - ws) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let ss = this.heap[0];
          this.from = ss.from, this.to = ss.to, this.value = ss.value, this.rank = ss.rank, ss.value && ss.next(), Xw(this.heap, 0)
        }
      }
    }

    function Xw(ss, ws) {
      for (let Gs = ss[ws];;) {
        let us = 1 + (ws << 1);
        if (us >= ss.length) break;
        let ns = ss[us];
        if (us + 1 < ss.length && ns.compare(ss[us + 1]) >= 0 && (ns = ss[us + 1], us++), Gs.compare(ns) < 0) break;
        ss[us] = Gs, ss[ws] = ns, ws = us
      }
    }
    class Aw {
      constructor(ss, ws, Gs) {
        this.Jbs = Gs, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = Nw.from(ss, ws, Gs)
      }
      goto(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(ss, ws), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = ss, this.endSide = ws, this.openStart = -1, this.next(), this
      }
      forward(ss, ws) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - ss || this.active[this.minActive].endSide - ws) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(ss, ws)
      }
      removeActive(ss) {
        sG(this.active, ss), sG(this.activeTo, ss), sG(this.activeRank, ss), this.minActive = GG(this.active, this.activeTo)
      }
      addActive(ss) {
        let ws = 0,
          {
            value: Gs,
            to: us,
            rank: ns
          } = this.cursor;
        for (; ws < this.activeRank.length && (ns - this.activeRank[ws] || us - this.activeTo[ws]) > 0;) ws++;
        wG(this.active, ws, Gs), wG(this.activeTo, ws, us), wG(this.activeRank, ws, ns), ss && wG(ss, ws, this.cursor.from), this.minActive = GG(this.active, this.activeTo)
      }
      next() {
        let ss = this.to,
          ws = this.point;
        this.point = null;
        let Gs = this.openStart < 0 ? [] : null;
        for (;;) {
          let us = this.minActive;
          if (us > -1 && (this.activeTo[us] - this.cursor.from || this.active[us].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[us] > ss) {
              this.to = this.activeTo[us], this.endSide = this.active[us].endSide;
              break
            }
            this.removeActive(us), Gs && sG(Gs, us)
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
                if (!(ws && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = ss, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = ss.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(Gs), this.cursor.next()
            }
          }
        }
        if (Gs) {
          this.openStart = 0;
          for (let ws = Gs.length - 1; ws >= 0 && Gs[ws] < ss; ws--) this.openStart++
        }
      }
      activeForPoint(ss) {
        if (!this.active.length) return this.active;
        let ws = [];
        for (let Gs = this.active.length - 1; Gs >= 0 && !(this.activeRank[Gs] < this.pointRank); Gs--)(this.activeTo[Gs] > ss || this.activeTo[Gs] == ss && this.active[Gs].endSide >= this.point.endSide) && ws.push(this.active[Gs]);
        return ws.reverse()
      }
      openEnd(ss) {
        let ws = 0;
        for (let Gs = this.activeTo.length - 1; Gs >= 0 && this.activeTo[Gs] > ss; Gs--) ws++;
        return ws
      }
    }

    function dw(ss, ws, Gs, us, ns, cs) {
      ss.goto(ws), Gs.goto(us);
      let Es = us + ns,
        Ks = us,
        bs = us - ws,
        os = !!cs.boundChange;
      for (let Zs = !1;;) {
        let ws = ss.to + bs - Gs.to,
          us = ws || ss.endSide - Gs.endSide,
          ns = us < 0 ? ss.to + bs : Gs.to,
          Us = Math.min(ns, Es);
        if (ss.point || Gs.point ? (ss.point && Gs.point && Ww(ss.point, Gs.point) && iw(ss.activeForPoint(ss.to), Gs.activeForPoint(Gs.to)) || cs.comparePoint(Ks, Us, ss.point, Gs.point), Zs = !1) : (Zs && cs.boundChange(Ks), Us > Ks && !iw(ss.active, Gs.active) && cs.compareRange(Ks, Us, ss.active, Gs.active), os && Us < Es && (ws || ss.openEnd(ns) != Gs.openEnd(ns)) && (Zs = !0)), ns > Es) break;
        Ks = ns, us <= 0 && ss.next(), us >= 0 && Gs.next()
      }
    }

    function iw(ss, ws) {
      if (ss.length != ws.length) return !1;
      for (let Gs = 0; Gs < ss.length; Gs++)
        if (ss[Gs] != ws[Gs] && !Ww(ss[Gs], ws[Gs])) return !1;
      return !0
    }

    function sG(ss, ws) {
      for (let Gs = ws, us = ss.length - 1; Gs < us; Gs++) ss[Gs] = ss[Gs + 1];
      ss.pop()
    }

    function wG(ss, ws, Gs) {
      for (let us = ss.length - 1; us >= ws; us--) ss[us + 1] = ss[us];
      ss[ws] = Gs
    }

    function GG(ss, ws) {
      let Gs = -1,
        us = 1e9;
      for (let ns = 0; ns < ws.length; ns++)(ws[ns] - us || ss[ns].endSide - ss[Gs].endSide) < 0 && (Gs = ns, us = ws[ns]);
      return Gs
    }

    function uG(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ss.length,
        us = 0;
      for (let ns = 0; ns < Gs && ns < ss.length;) 9 == ss.charCodeAt(ns) ? (us += ws - us % ws, ns++) : (us++, ns = Fs(ss, ns));
      return us
    }

    function nG(ss, ws, Gs, us) {
      for (let ns = 0, cs = 0;;) {
        if (cs >= ws) return ns;
        if (ns == ss.length) break;
        cs += 9 == ss.charCodeAt(ns) ? Gs - cs % Gs : 1, ns = Fs(ss, ns)
      }
      return !0 === us ? -1 : ss.length
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);