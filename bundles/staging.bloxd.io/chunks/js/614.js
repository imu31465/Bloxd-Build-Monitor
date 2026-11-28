export const id = 614;
export const ids = [614];
export const modules = {
  53731: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => ij,
      c: () => st,
      ChangeSet: () => mt,
      d: () => Hj,
      e: () => ut,
      h: () => ej,
      j: () => Et,
      l: () => ct,
      n: () => Kj,
      t: () => uj,
      q: () => gj,
      x: () => Gj,
      B: () => lj,
      F: () => At,
      G: () => nt,
      I: () => Bj,
      J: () => Ot,
      N: () => Mt,
      P: () => Uj,
      R: () => jb,
      S: () => vt,
      U: () => bb,
      Y: () => St
    });
    let dt = [],
      qt = [];

    function Kt(tt) {
      if (tt < 768) return !1;
      for (let jt = 0, bt = dt.length;;) {
        let Kt = jt + bt >> 1;
        if (tt < dt[Kt]) bt = Kt;
        else {
          if (!(tt >= qt[Kt])) return !0;
          jt = Kt + 1
        }
        if (jt == bt) return !1
      }
    }

    function Wt(tt) {
      return tt >= 127462 && tt <= 127487
    }(() => {
      let tt = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((tt => tt ? parseInt(tt, 36) : 1));
      for (let jt = 0, bt = 0; jt < tt.length; jt++)(jt % 2 ? qt : dt).push(bt += tt[jt])
    })();
    const Dt = 8205;

    function Qt(tt, jt) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Ct : Jt)(tt, jt, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function Ct(tt, jt, bt) {
      if (jt == tt.length) return jt;
      jt && pt(tt.charCodeAt(jt)) && It(tt.charCodeAt(jt - 1)) && jt--;
      let dt = Vt(tt, jt);
      for (jt += Tt(dt); jt < tt.length;) {
        let qt = Vt(tt, jt);
        if (dt == Dt || qt == Dt || bt && Kt(qt)) jt += Tt(qt), dt = qt;
        else {
          if (!Wt(qt)) break;
          {
            let bt = 0,
              dt = jt - 2;
            for (; dt >= 0 && Wt(Vt(tt, dt));) bt++, dt -= 2;
            if (bt % 2 == 0) break;
            jt += 2
          }
        }
      }
      return jt
    }

    function Jt(tt, jt, bt) {
      for (; jt > 0;) {
        let dt = Ct(tt, jt - 2, bt);
        if (dt < jt) return dt;
        jt--
      }
      return 0
    }

    function Vt(tt, jt) {
      let bt = tt.charCodeAt(jt);
      if (!It(bt) || jt + 1 == tt.length) return bt;
      let dt = tt.charCodeAt(jt + 1);
      return pt(dt) ? dt - 56320 + (bt - 55296 << 10) + 65536 : bt
    }

    function pt(tt) {
      return tt >= 56320 && tt < 57344
    }

    function It(tt) {
      return tt >= 55296 && tt < 56320
    }

    function Tt(tt) {
      return tt < 65536 ? 1 : 2
    }
    class nt {
      lineAt(tt) {
        if (tt < 0 || tt > this.length) throw new RangeError(`Invalid position ${tt} in document of length ${this.length}`);
        return this.lineInner(tt, !1, 1, 0)
      }
      line(tt) {
        if (tt < 1 || tt > this.lines) throw new RangeError(`Invalid line number ${tt} in ${this.lines}-line document`);
        return this.lineInner(tt, !0, 1, 0)
      }
      replace(tt, jt, bt) {
        [tt, jt] = Nt(this, tt, jt);
        let dt = [];
        return this.decompose(0, tt, dt, 2), bt.length && bt.decompose(0, bt.length, dt, 3), this.decompose(jt, this.length, dt, 1), rt.from(dt, this.length - (jt - tt) + bt.length)
      }
      append(tt) {
        return this.replace(this.length, this.length, tt)
      }
      slice(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [tt, jt] = Nt(this, tt, jt);
        let bt = [];
        return this.decompose(tt, jt, bt, 0), rt.from(bt, jt - tt)
      }
      eq(tt) {
        if (tt == this) return !0;
        if (tt.length != this.length || tt.lines != this.lines) return !1;
        let jt = this.scanIdentical(tt, 1),
          bt = this.length - this.scanIdentical(tt, -1),
          dt = new zt(this),
          qt = new zt(tt);
        for (let Kt = jt, Wt = jt;;) {
          if (dt.next(Kt), qt.next(Kt), Kt = 0, dt.lineBreak != qt.lineBreak || dt.done != qt.done || dt.value != qt.value) return !1;
          if (Wt += dt.value.length, dt.done || Wt >= bt) return !0
        }
      }
      iter() {
        return new zt(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new lt(this, tt, jt)
      }
      iterLines(tt, jt) {
        let bt;
        if (null == tt) bt = this.iter();
        else {
          null == jt && (jt = this.lines + 1);
          let dt = this.line(tt).from;
          bt = this.iterRange(dt, Math.max(dt, jt == this.lines + 1 ? this.length : jt <= 1 ? 0 : this.line(jt - 1).to))
        }
        return new Bt(bt)
      }
      toString() {
        return this.sliceString(0)
      }
      toJSON() {
        let tt = [];
        return this.flatten(tt), tt
      }
      constructor() {}
      static of (tt) {
        if (0 == tt.length) throw new RangeError("A document must have at least one line");
        return 1 != tt.length || tt[0] ? tt.length <= 32 ? new ot(tt) : rt.from(ot.split(tt, [])) : nt.empty
      }
    }
    class ot extends nt {
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(tt) {
          let jt = -1;
          for (let bt of tt) jt += bt.length + 1;
          return jt
        }(tt);
        super(), this.text = tt, this.length = jt
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(tt, jt, bt, dt) {
        for (let qt = 0;; qt++) {
          let Kt = this.text[qt],
            Wt = dt + Kt.length;
          if ((jt ? bt : Wt) >= tt) return new Yt(dt, Wt, bt, Kt);
          dt = Wt + 1, bt++
        }
      }
      decompose(tt, jt, bt, dt) {
        let qt = tt <= 0 && jt >= this.length ? this : new ot(Rt(this.text, tt, jt), Math.min(jt, this.length) - Math.max(0, tt));
        if (1 & dt) {
          let tt = bt.pop(),
            jt = it(qt.text, tt.text.slice(), 0, qt.length);
          if (jt.length <= 32) bt.push(new ot(jt, tt.length + qt.length));
          else {
            let tt = jt.length >> 1;
            bt.push(new ot(jt.slice(0, tt)), new ot(jt.slice(tt)))
          }
        } else bt.push(qt)
      }
      replace(tt, jt, bt) {
        if (!(bt instanceof ot)) return super.replace(tt, jt, bt);
        [tt, jt] = Nt(this, tt, jt);
        let dt = it(this.text, it(bt.text, Rt(this.text, 0, tt)), jt),
          qt = this.length + bt.length - (jt - tt);
        return dt.length <= 32 ? new ot(dt, qt) : rt.from(ot.split(dt, []), qt)
      }
      sliceString(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [tt, jt] = Nt(this, tt, jt);
        let dt = "";
        for (let qt = 0, Kt = 0; qt <= jt && Kt < this.text.length; Kt++) {
          let Wt = this.text[Kt],
            Dt = qt + Wt.length;
          qt > tt && Kt && (dt += bt), tt < Dt && jt > qt && (dt += Wt.slice(Math.max(0, tt - qt), jt - qt)), qt = Dt + 1
        }
        return dt
      }
      flatten(tt) {
        for (let jt of this.text) tt.push(jt)
      }
      scanIdentical() {
        return 0
      }
      static split(tt, jt) {
        let bt = [],
          dt = -1;
        for (let qt of tt) bt.push(qt), dt += qt.length + 1, 32 == bt.length && (jt.push(new ot(bt, dt)), bt = [], dt = -1);
        return dt > -1 && jt.push(new ot(bt, dt)), jt
      }
    }
    class rt extends nt {
      constructor(tt, jt) {
        super(), this.children = tt, this.length = jt, this.lines = 0;
        for (let bt of tt) this.lines += bt.lines
      }
      lineInner(tt, jt, bt, dt) {
        for (let qt = 0;; qt++) {
          let Kt = this.children[qt],
            Wt = dt + Kt.length,
            Dt = bt + Kt.lines - 1;
          if ((jt ? Dt : Wt) >= tt) return Kt.lineInner(tt, jt, bt, dt);
          dt = Wt + 1, bt = Dt + 1
        }
      }
      decompose(tt, jt, bt, dt) {
        for (let qt = 0, Kt = 0; Kt <= jt && qt < this.children.length; qt++) {
          let Wt = this.children[qt],
            Dt = Kt + Wt.length;
          if (tt <= Dt && jt >= Kt) {
            let qt = dt & ((Kt <= tt ? 1 : 0) | (Dt >= jt ? 2 : 0));
            Kt >= tt && Dt <= jt && !qt ? bt.push(Wt) : Wt.decompose(tt - Kt, jt - Kt, bt, qt)
          }
          Kt = Dt + 1
        }
      }
      replace(tt, jt, bt) {
        if ([tt, jt] = Nt(this, tt, jt), bt.lines < this.lines)
          for (let dt = 0, qt = 0; dt < this.children.length; dt++) {
            let Kt = this.children[dt],
              Wt = qt + Kt.length;
            if (tt >= qt && jt <= Wt) {
              let Dt = Kt.replace(tt - qt, jt - qt, bt),
                Qt = this.lines - Kt.lines + Dt.lines;
              if (Dt.lines < Qt >> 4 && Dt.lines > Qt >> 6) {
                let qt = this.children.slice();
                return qt[dt] = Dt, new rt(qt, this.length - (jt - tt) + bt.length)
              }
              return super.replace(qt, Wt, Dt)
            }
            qt = Wt + 1
          }
        return super.replace(tt, jt, bt)
      }
      sliceString(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [tt, jt] = Nt(this, tt, jt);
        let dt = "";
        for (let qt = 0, Kt = 0; qt < this.children.length && Kt <= jt; qt++) {
          let Wt = this.children[qt],
            Dt = Kt + Wt.length;
          Kt > tt && qt && (dt += bt), tt < Dt && jt > Kt && (dt += Wt.sliceString(tt - Kt, jt - Kt, bt)), Kt = Dt + 1
        }
        return dt
      }
      flatten(tt) {
        for (let jt of this.children) jt.flatten(tt)
      }
      scanIdentical(tt, jt) {
        if (!(tt instanceof rt)) return 0;
        let bt = 0,
          [dt, qt, Kt, Wt] = jt > 0 ? [0, 0, this.children.length, tt.children.length] : [this.children.length - 1, tt.children.length - 1, -1, -1];
        for (;; dt += jt, qt += jt) {
          if (dt == Kt || qt == Wt) return bt;
          let Dt = this.children[dt],
            Qt = tt.children[qt];
          if (Dt != Qt) return bt + Dt.scanIdentical(Qt, jt);
          bt += Dt.length + 1
        }
      }
      static from(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt.reduce(((tt, jt) => tt + jt.length + 1), -1),
          bt = 0;
        for (let pt of tt) bt += pt.lines;
        if (bt < 32) {
          let bt = [];
          for (let jt of tt) jt.flatten(bt);
          return new ot(bt, jt)
        }
        let dt = Math.max(32, bt >> 5),
          qt = dt << 1,
          Kt = dt >> 1,
          Wt = [],
          Dt = 0,
          Qt = -1,
          Ct = [];

        function Jt(tt) {
          let jt;
          if (tt.lines > qt && tt instanceof rt)
            for (let bt of tt.children) Jt(bt);
          else tt.lines > Kt && (Dt > Kt || !Dt) ? (Vt(), Wt.push(tt)) : tt instanceof ot && Dt && (jt = Ct[Ct.length - 1]) instanceof ot && tt.lines + jt.lines <= 32 ? (Dt += tt.lines, Qt += tt.length + 1, Ct[Ct.length - 1] = new ot(jt.text.concat(tt.text), jt.length + 1 + tt.length)) : (Dt + tt.lines > dt && Vt(), Dt += tt.lines, Qt += tt.length + 1, Ct.push(tt))
        }

        function Vt() {
          0 != Dt && (Wt.push(1 == Ct.length ? Ct[0] : rt.from(Ct, Qt)), Qt = -1, Dt = Ct.length = 0)
        }
        for (let pt of tt) Jt(pt);
        return Vt(), 1 == Wt.length ? Wt[0] : new rt(Wt, jt)
      }
    }

    function it(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let qt = 0, Kt = 0, Wt = !0; Kt < tt.length && qt <= dt; Kt++) {
        let Dt = tt[Kt],
          Qt = qt + Dt.length;
        Qt >= bt && (Qt > dt && (Dt = Dt.slice(0, dt - qt)), qt < bt && (Dt = Dt.slice(bt - qt)), Wt ? (jt[jt.length - 1] += Dt, Wt = !1) : jt.push(Dt)), qt = Qt + 1
      }
      return jt
    }

    function Rt(tt, jt, bt) {
      return it(tt, [""], jt, bt)
    }
    nt.empty = new ot([""], 0);
    class zt {
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = jt, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [tt], this.offsets = [jt > 0 ? 1 : (tt instanceof ot ? tt.text.length : tt.children.length) << 1]
      }
      nextInner(tt, jt) {
        for (this.done = this.lineBreak = !1;;) {
          let bt = this.nodes.length - 1,
            dt = this.nodes[bt],
            qt = this.offsets[bt],
            Kt = qt >> 1,
            Wt = dt instanceof ot ? dt.text.length : dt.children.length;
          if (Kt == (jt > 0 ? Wt : 0)) {
            if (0 == bt) return this.done = !0, this.value = "", this;
            jt > 0 && this.offsets[bt - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & qt) == (jt > 0 ? 0 : 1)) {
            if (this.offsets[bt] += jt, 0 == tt) return this.lineBreak = !0, this.value = "\n", this;
            tt--
          } else if (dt instanceof ot) {
            let qt = dt.text[Kt + (jt < 0 ? -1 : 0)];
            if (this.offsets[bt] += jt, qt.length > Math.max(0, tt)) return this.value = 0 == tt ? qt : jt > 0 ? qt.slice(tt) : qt.slice(0, qt.length - tt), this;
            tt -= qt.length
          } else {
            let qt = dt.children[Kt + (jt < 0 ? -1 : 0)];
            tt > qt.length ? (tt -= qt.length, this.offsets[bt] += jt) : (jt < 0 && this.offsets[bt]--, this.nodes.push(qt), this.offsets.push(jt > 0 ? 1 : (qt instanceof ot ? qt.text.length : qt.children.length) << 1))
          }
        }
      }
      next() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return tt < 0 && (this.nextInner(-tt, -this.dir), tt = this.value.length), this.nextInner(tt, this.dir)
      }
    }
    class lt {
      constructor(tt, jt, bt) {
        this.value = "", this.done = !1, this.cursor = new zt(tt, jt > bt ? -1 : 1), this.pos = jt > bt ? tt.length : 0, this.from = Math.min(jt, bt), this.to = Math.max(jt, bt)
      }
      nextInner(tt, jt) {
        if (jt < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        tt += Math.max(0, jt < 0 ? this.pos - this.to : this.from - this.pos);
        let bt = jt < 0 ? this.pos - this.from : this.to - this.pos;
        tt > bt && (tt = bt), bt -= tt;
        let {
          value: dt
        } = this.cursor.next(tt);
        return this.pos += (dt.length + tt) * jt, this.value = dt.length <= bt ? dt : jt < 0 ? dt.slice(dt.length - bt) : dt.slice(0, bt), this.done = !this.value, this
      }
      next() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return tt < 0 ? tt = Math.max(tt, this.from - this.pos) : tt > 0 && (tt = Math.min(tt, this.to - this.pos)), this.nextInner(tt, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class Bt {
      constructor(tt) {
        this.inner = tt, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: jt,
            lineBreak: bt,
            value: dt
          } = this.inner.next(tt);
        return jt && this.afterBreak ? (this.value = "", this.afterBreak = !1) : jt ? (this.done = !0, this.value = "") : bt ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = dt, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (nt.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, zt.prototype[Symbol.iterator] = lt.prototype[Symbol.iterator] = Bt.prototype[Symbol.iterator] = function() {
      return this
    });
    class Yt {
      constructor(tt, jt, bt, dt) {
        this.from = tt, this.to = jt, this.number = bt, this.text = dt
      }
      get length() {
        return this.to - this.from
      }
    }

    function Nt(tt, jt, bt) {
      return [jt = Math.max(0, Math.min(tt.length, jt)), Math.max(jt, Math.min(tt.length, bt))]
    }

    function vt(tt, jt) {
      return Qt(tt, jt, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function Ot(tt, jt) {
      let bt = tt.charCodeAt(jt);
      if (!((dt = bt) >= 55296 && dt < 56320) || jt + 1 == tt.length) return bt;
      var dt;
      let qt = tt.charCodeAt(jt + 1);
      return function(tt) {
        return tt >= 56320 && tt < 57344
      }(qt) ? qt - 56320 + (bt - 55296 << 10) + 65536 : bt
    }

    function St(tt) {
      return tt <= 65535 ? String.fromCharCode(tt) : (tt -= 65536, String.fromCharCode(55296 + (tt >> 10), 56320 + (1023 & tt)))
    }

    function Mt(tt) {
      return tt < 65536 ? 1 : 2
    }
    const Ht = /\r\n?|\n/;
    var ct = function(tt) {
      return tt[tt.Simple = 0] = "Simple", tt[tt.TrackDel = 1] = "TrackDel", tt[tt.TrackBefore = 2] = "TrackBefore", tt[tt.TrackAfter = 3] = "TrackAfter", tt
    }(ct || (ct = {}));
    class st {
      constructor(tt) {
        this.sections = tt
      }
      get length() {
        let tt = 0;
        for (let jt = 0; jt < this.sections.length; jt += 2) tt += this.sections[jt];
        return tt
      }
      get newLength() {
        let tt = 0;
        for (let jt = 0; jt < this.sections.length; jt += 2) {
          let bt = this.sections[jt + 1];
          tt += bt < 0 ? this.sections[jt] : bt
        }
        return tt
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(tt) {
        for (let jt = 0, bt = 0, dt = 0; jt < this.sections.length;) {
          let qt = this.sections[jt++],
            Kt = this.sections[jt++];
          Kt < 0 ? (tt(bt, dt, qt), dt += qt) : dt += Kt, bt += qt
        }
      }
      iterChangedRanges(tt) {
        Gt(this, tt, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let tt = [];
        for (let jt = 0; jt < this.sections.length;) {
          let bt = this.sections[jt++],
            dt = this.sections[jt++];
          dt < 0 ? tt.push(bt, dt) : tt.push(dt, bt)
        }
        return new st(tt)
      }
      composeDesc(tt) {
        return this.empty ? tt : tt.empty ? this : ht(this, tt)
      }
      mapDesc(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return tt.empty ? this : xt(this, tt, jt)
      }
      mapPos(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ct.Simple,
          dt = 0,
          qt = 0;
        for (let Kt = 0; Kt < this.sections.length;) {
          let Wt = this.sections[Kt++],
            Dt = this.sections[Kt++],
            Qt = dt + Wt;
          if (Dt < 0) {
            if (Qt > tt) return qt + (tt - dt);
            qt += Wt
          } else {
            if (bt != ct.Simple && Qt >= tt && (bt == ct.TrackDel && dt < tt && Qt > tt || bt == ct.TrackBefore && dt < tt || bt == ct.TrackAfter && Qt > tt)) return null;
            if (Qt > tt || Qt == tt && jt < 0 && !Wt) return tt == dt || jt < 0 ? qt : qt + Dt;
            qt += Dt
          }
          dt = Qt
        }
        if (tt > dt) throw new RangeError(`Position ${tt} is out of range for changeset of length ${dt}`);
        return qt
      }
      touchesRange(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt;
        for (let bt = 0, dt = 0; bt < this.sections.length && dt <= jt;) {
          let qt = dt + this.sections[bt++];
          if (this.sections[bt++] >= 0 && dt <= jt && qt >= tt) return !(dt < tt && qt > jt) || "cover";
          dt = qt
        }
        return !1
      }
      toString() {
        let tt = "";
        for (let jt = 0; jt < this.sections.length;) {
          let bt = this.sections[jt++],
            dt = this.sections[jt++];
          tt += (tt ? " " : "") + bt + (dt >= 0 ? ":" + dt : "")
        }
        return tt
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(tt) {
        if (!Array.isArray(tt) || tt.length % 2 || tt.some((tt => "number" != typeof tt))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new st(tt)
      }
      static create(tt) {
        return new st(tt)
      }
    }
    class mt extends st {
      constructor(tt, jt) {
        super(tt), this.inserted = jt
      }
      apply(tt) {
        if (this.length != tt.length) throw new RangeError("Applying change set to a document with the wrong length");
        return Gt(this, ((jt, bt, dt, qt, Kt) => tt = tt.replace(dt, dt + (bt - jt), Kt)), !1), tt
      }
      mapDesc(tt) {
        return xt(this, tt, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(tt) {
        let jt = this.sections.slice(),
          bt = [];
        for (let dt = 0, qt = 0; dt < jt.length; dt += 2) {
          let Kt = jt[dt],
            Wt = jt[dt + 1];
          if (Wt >= 0) {
            jt[dt] = Wt, jt[dt + 1] = Kt;
            let Dt = dt >> 1;
            for (; bt.length < Dt;) bt.push(nt.empty);
            bt.push(Kt ? tt.slice(qt, qt + Kt) : nt.empty)
          }
          qt += Kt
        }
        return new mt(jt, bt)
      }
      compose(tt) {
        return this.empty ? tt : tt.empty ? this : ht(this, tt, !0)
      }
      map(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return tt.empty ? this : xt(this, tt, jt, !0)
      }
      iterChanges(tt) {
        Gt(this, tt, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return st.create(this.sections)
      }
      filter(tt) {
        let jt = [],
          bt = [],
          dt = [],
          qt = new Zt(this);
        tt: for (let Kt = 0, Wt = 0;;) {
          let Dt = Kt == tt.length ? 1e9 : tt[Kt++];
          for (; Wt < Dt || Wt == Dt && 0 == qt.len;) {
            if (qt.done) break tt;
            let tt = Math.min(qt.len, Dt - Wt);
            et(dt, tt, -1);
            let Kt = -1 == qt.ins ? -1 : 0 == qt.off ? qt.ins : 0;
            et(jt, tt, Kt), Kt > 0 && Ut(bt, jt, qt.text), qt.forward(tt), Wt += tt
          }
          let Qt = tt[Kt++];
          for (; Wt < Qt;) {
            if (qt.done) break tt;
            let tt = Math.min(qt.len, Qt - Wt);
            et(jt, tt, -1), et(dt, tt, -1 == qt.ins ? -1 : 0 == qt.off ? qt.ins : 0), qt.forward(tt), Wt += tt
          }
        }
        return {
          changes: new mt(jt, bt),
          filtered: st.create(dt)
        }
      }
      toJSON() {
        let tt = [];
        for (let jt = 0; jt < this.sections.length; jt += 2) {
          let bt = this.sections[jt],
            dt = this.sections[jt + 1];
          dt < 0 ? tt.push(bt) : 0 == dt ? tt.push([bt]) : tt.push([bt].concat(this.inserted[jt >> 1].toJSON()))
        }
        return tt
      }
      static of (tt, jt, bt) {
        let dt = [],
          qt = [],
          Kt = 0,
          Wt = null;

        function Dt() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !dt.length) return;
          Kt < jt && et(dt, jt - Kt, -1);
          let tt = new mt(dt, qt);
          Wt = Wt ? Wt.compose(tt.map(Wt)) : tt, dt = [], qt = [], Kt = 0
        }
        return function tt(Qt) {
          if (Array.isArray(Qt))
            for (let jt of Qt) tt(jt);
          else if (Qt instanceof mt) {
            if (Qt.length != jt) throw new RangeError(`Mismatched change set length (got ${Qt.length}, expected ${jt})`);
            Dt(), Wt = Wt ? Wt.compose(Qt.map(Wt)) : Qt
          } else {
            let {
              from: tt,
              to: Wt = tt,
              insert: Ct
            } = Qt;
            if (tt > Wt || tt < 0 || Wt > jt) throw new RangeError(`Invalid change range ${tt} to ${Wt} (in doc of length ${jt})`);
            let Jt = Ct ? "string" == typeof Ct ? nt.of(Ct.split(bt || Ht)) : Ct : nt.empty,
              Vt = Jt.length;
            if (tt == Wt && 0 == Vt) return;
            tt < Kt && Dt(), tt > Kt && et(dt, tt - Kt, -1), et(dt, Wt - tt, Vt), Ut(qt, dt, Jt), Kt = Wt
          }
        }(tt), Dt(!Wt), Wt
      }
      static empty(tt) {
        return new mt(tt ? [tt, -1] : [], [])
      }
      static fromJSON(tt) {
        if (!Array.isArray(tt)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let jt = [],
          bt = [];
        for (let dt = 0; dt < tt.length; dt++) {
          let qt = tt[dt];
          if ("number" == typeof qt) jt.push(qt, -1);
          else {
            if (!Array.isArray(qt) || "number" != typeof qt[0] || qt.some(((tt, jt) => jt && "string" != typeof tt))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == qt.length) jt.push(qt[0], 0);
            else {
              for (; bt.length < dt;) bt.push(nt.empty);
              bt[dt] = nt.of(qt.slice(1)), jt.push(qt[0], bt[dt].length)
            }
          }
        }
        return new mt(jt, bt)
      }
      static createSet(tt, jt) {
        return new mt(tt, jt)
      }
    }

    function et(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == jt && bt <= 0) return;
      let qt = tt.length - 2;
      qt >= 0 && bt <= 0 && bt == tt[qt + 1] ? tt[qt] += jt : qt >= 0 && 0 == jt && 0 == tt[qt] ? tt[qt + 1] += bt : dt ? (tt[qt] += jt, tt[qt + 1] += bt) : tt.push(jt, bt)
    }

    function Ut(tt, jt, bt) {
      if (0 == bt.length) return;
      let dt = jt.length - 2 >> 1;
      if (dt < tt.length) tt[tt.length - 1] = tt[tt.length - 1].append(bt);
      else {
        for (; tt.length < dt;) tt.push(nt.empty);
        tt.push(bt)
      }
    }

    function Gt(tt, jt, bt) {
      let dt = tt.inserted;
      for (let qt = 0, Kt = 0, Wt = 0; Wt < tt.sections.length;) {
        let Dt = tt.sections[Wt++],
          Qt = tt.sections[Wt++];
        if (Qt < 0) qt += Dt, Kt += Dt;
        else {
          let Ct = qt,
            Jt = Kt,
            Vt = nt.empty;
          for (; Ct += Dt, Jt += Qt, Qt && dt && (Vt = Vt.append(dt[Wt - 2 >> 1])), !(bt || Wt == tt.sections.length || tt.sections[Wt + 1] < 0);) Dt = tt.sections[Wt++], Qt = tt.sections[Wt++];
          jt(qt, Ct, Kt, Jt, Vt), qt = Ct, Kt = Jt
        }
      }
    }

    function xt(tt, jt, bt) {
      let dt = [],
        qt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        Kt = new Zt(tt),
        Wt = new Zt(jt),
        Dt = 0;
      for (let Qt = -1;;) {
        if (++Dt > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (Kt.done && Wt.len || Wt.done && Kt.len) throw new Error("Mismatched change set lengths");
        if (-1 == Kt.ins && -1 == Wt.ins) {
          let tt = Math.min(Kt.len, Wt.len);
          et(dt, tt, -1), Kt.forward(tt), Wt.forward(tt)
        } else if (Wt.ins >= 0 && (Kt.ins < 0 || Qt == Kt.i || 0 == Kt.off && (Wt.len < Kt.len || Wt.len == Kt.len && !bt))) {
          let tt = Wt.len;
          for (et(dt, Wt.ins, -1); tt;) {
            if (++Dt > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let jt = Math.min(Kt.len, tt);
            Kt.ins >= 0 && Qt < Kt.i && Kt.len <= jt && (et(dt, 0, Kt.ins), qt && Ut(qt, dt, Kt.text), Qt = Kt.i), Kt.forward(jt), tt -= jt
          }
          Wt.next()
        } else {
          if (!(Kt.ins >= 0)) {
            if (Kt.done && Wt.done) return qt ? mt.createSet(dt, qt) : st.create(dt);
            throw new Error("Mismatched change set lengths")
          } {
            let tt = 0,
              jt = Kt.len;
            for (; jt;) {
              if (++Dt > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == Wt.ins) {
                let bt = Math.min(jt, Wt.len);
                tt += bt, jt -= bt, Wt.forward(bt)
              } else {
                if (!(0 == Wt.ins && Wt.len < jt)) break;
                jt -= Wt.len, Wt.next()
              }
            }
            et(dt, tt, Qt < Kt.i ? Kt.ins : 0), qt && Qt < Kt.i && Ut(qt, dt, Kt.text), Qt = Kt.i, Kt.forward(Kt.len - jt)
          }
        }
      }
    }

    function ht(tt, jt) {
      let bt = [],
        dt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        qt = new Zt(tt),
        Kt = new Zt(jt),
        Wt = 0;
      for (let Dt = !1;;) {
        if (++Wt > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (qt.done && Kt.done) return dt ? mt.createSet(bt, dt) : st.create(bt);
        if (0 == qt.ins) et(bt, qt.len, 0, Dt), qt.next();
        else if (0 != Kt.len || Kt.done) {
          if (qt.done || Kt.done) throw new Error("Mismatched change set lengths");
          {
            let tt = Math.min(qt.len2, Kt.len),
              jt = bt.length;
            if (-1 == qt.ins) {
              let jt = -1 == Kt.ins ? -1 : Kt.off ? 0 : Kt.ins;
              et(bt, tt, jt, Dt), dt && jt && Ut(dt, bt, Kt.text)
            } else - 1 == Kt.ins ? (et(bt, qt.off ? 0 : qt.len, tt, Dt), dt && Ut(dt, bt, qt.textBit(tt))) : (et(bt, qt.off ? 0 : qt.len, Kt.off ? 0 : Kt.ins, Dt), dt && !Kt.off && Ut(dt, bt, Kt.text));
            Dt = (qt.ins > tt || Kt.ins >= 0 && Kt.len > tt) && (Dt || bt.length > jt), qt.forward2(tt), Kt.forward(tt)
          }
        } else et(bt, 0, Kt.ins, Dt), dt && Ut(dt, bt, Kt.text), Kt.next()
      }
    }
    class Zt {
      constructor(tt) {
        this.set = tt, this.i = 0, this.next()
      }
      next() {
        let {
          sections: tt
        } = this.set;
        this.i < tt.length ? (this.len = tt[this.i++], this.ins = tt[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
      }
      get done() {
        return -2 == this.ins
      }
      get len2() {
        return this.ins < 0 ? this.len : this.ins
      }
      get text() {
        let {
          inserted: tt
        } = this.set, jt = this.i - 2 >> 1;
        return jt >= tt.length ? nt.empty : tt[jt]
      }
      textBit(tt) {
        let {
          inserted: jt
        } = this.set, bt = this.i - 2 >> 1;
        return bt >= jt.length && !tt ? nt.empty : jt[bt].slice(this.off, null == tt ? void 0 : this.off + tt)
      }
      forward(tt) {
        tt == this.len ? this.next() : (this.len -= tt, this.off += tt)
      }
      forward2(tt) {
        -1 == this.ins ? this.forward(tt) : tt == this.ins ? this.next() : (this.ins -= tt, this.off += tt)
      }
    }
    class Pt {
      constructor(tt, jt, bt) {
        this.from = tt, this.to = jt, this.flags = bt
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
        let tt = 7 & this.flags;
        return 7 == tt ? null : tt
      }
      get goalColumn() {
        let tt = this.flags >> 6;
        return 16777215 == tt ? void 0 : tt
      }
      map(tt) {
        let jt, bt, dt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? jt = bt = tt.mapPos(this.from, dt) : (jt = tt.mapPos(this.from, 1), bt = tt.mapPos(this.to, -1)), jt == this.from && bt == this.to ? this : new Pt(jt, bt, this.flags)
      }
      extend(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt,
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (tt <= this.anchor && jt >= this.anchor) return ut.range(tt, jt, void 0, void 0, bt);
        let dt = Math.abs(tt - this.anchor) > Math.abs(jt - this.anchor) ? tt : jt;
        return ut.range(this.anchor, dt, void 0, void 0, bt)
      }
      eq(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == tt.anchor && this.head == tt.head && this.goalColumn == tt.goalColumn && (!jt || !this.empty || this.assoc == tt.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(tt) {
        if (!tt || "number" != typeof tt.anchor || "number" != typeof tt.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return ut.range(tt.anchor, tt.head)
      }
      static create(tt, jt, bt) {
        return new Pt(tt, jt, bt)
      }
    }
    class ut {
      constructor(tt, jt) {
        this.Dn = tt, this.mainIndex = jt
      }
      map(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return tt.empty ? this : ut.create(this.Dn.map((bt => bt.map(tt, jt))), this.mainIndex)
      }
      eq(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.Dn.length != tt.Dn.length || this.mainIndex != tt.mainIndex) return !1;
        for (let bt = 0; bt < this.Dn.length; bt++)
          if (!this.Dn[bt].eq(tt.Dn[bt], jt)) return !1;
        return !0
      }
      get main() {
        return this.Dn[this.mainIndex]
      }
      asSingle() {
        return 1 == this.Dn.length ? this : new ut([this.main], 0)
      }
      addRange(tt) {
        let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return ut.create([tt].concat(this.Dn), jt ? 0 : this.mainIndex + 1)
      }
      replaceRange(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          bt = this.Dn.slice();
        return bt[jt] = tt, ut.create(bt, this.mainIndex)
      }
      toJSON() {
        return {
          Dn: this.Dn.map((tt => tt.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(tt) {
        if (!tt || !Array.isArray(tt.Dn) || "number" != typeof tt.main || tt.main >= tt.Dn.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new ut(tt.Dn.map((tt => Pt.fromJSON(tt))), tt.main)
      }
      static single(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt;
        return new ut([ut.range(tt, jt)], 0)
      }
      static create(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == tt.length) throw new RangeError("A selection needs at least one range");
        for (let bt = 0, dt = 0; dt < tt.length; dt++) {
          let qt = tt[dt];
          if (qt.empty ? qt.from <= bt : qt.from < bt) return ut.normalized(tt.slice(), jt);
          bt = qt.to
        }
        return new ut(tt, jt)
      }
      static cursor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bt = arguments.length > 2 ? arguments[2] : void 0,
          dt = arguments.length > 3 ? arguments[3] : void 0;
        return Pt.create(tt, tt, (0 == jt ? 0 : jt < 0 ? 8 : 16) | (null == bt ? 7 : Math.min(6, bt)) | (null !== dt && void 0 !== dt ? dt : 16777215) << 6)
      }
      static range(tt, jt, bt, dt, qt) {
        let Kt = (null !== bt && void 0 !== bt ? bt : 16777215) << 6 | (null == dt ? 7 : Math.min(6, dt));
        return qt || tt == jt || (qt = jt < tt ? 1 : -1), jt < tt ? Pt.create(jt, tt, 48 | Kt) : Pt.create(tt, jt, (qt ? qt < 0 ? 8 : 16 : 0) | Kt)
      }
      static normalized(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bt = tt[jt];
        tt.sort(((tt, jt) => tt.from - jt.from)), jt = tt.indexOf(bt);
        for (let dt = 1; dt < tt.length; dt++) {
          let bt = tt[dt],
            qt = tt[dt - 1];
          if (bt.empty ? bt.from <= qt.to : bt.from < qt.to) {
            let Kt = qt.from,
              Wt = Math.max(bt.to, qt.to);
            dt <= jt && jt--, tt.splice(--dt, 2, bt.anchor > bt.head ? ut.range(Wt, Kt) : ut.range(Kt, Wt))
          }
        }
        return new ut(tt, jt)
      }
    }

    function gt(tt, jt) {
      for (let bt of tt.Dn)
        if (bt.to > jt) throw new RangeError("Selection points outside of document")
    }
    let Xt = 0;
    class Et {
      constructor(tt, jt, bt, dt, qt) {
        this.combine = tt, this.compareInput = jt, this.compare = bt, this.isStatic = dt, this.id = Xt++, this.default = tt([]), this.extensions = "function" == typeof qt ? qt(this) : qt
      }
      get reader() {
        return this
      }
      static define() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new Et(tt.combine || (tt => tt), tt.compareInput || ((tt, jt) => tt === jt), tt.compare || (tt.combine ? (tt, jt) => tt === jt : Ft), !!tt.static, tt.enables)
      }
      of(tt) {
        return new yt([], this, 0, tt)
      }
      compute(tt, jt) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new yt(tt, this, 1, jt)
      }
      computeN(tt, jt) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new yt(tt, this, 2, jt)
      }
      from(tt, jt) {
        return jt || (jt = tt => tt), this.compute([tt], (bt => jt(bt.field(tt))))
      }
    }

    function Ft(tt, jt) {
      return tt == jt || tt.length == jt.length && tt.every(((tt, bt) => tt === jt[bt]))
    }
    class yt {
      constructor(tt, jt, bt, dt) {
        this.dependencies = tt, this.facet = jt, this.type = bt, this.value = dt, this.id = Xt++
      }
      dynamicSlot(tt) {
        var jt;
        let bt = this.value,
          dt = this.facet.compareInput,
          qt = this.id,
          Kt = tt[qt] >> 1,
          Wt = 2 == this.type,
          Dt = !1,
          Qt = !1,
          Ct = [];
        for (let Jt of this.dependencies) "doc" == Jt ? Dt = !0 : "selection" == Jt ? Qt = !0 : 0 == (1 & (null !== (jt = tt[Jt.id]) && void 0 !== jt ? jt : 1)) && Ct.push(tt[Jt.id]);
        return {
          create: tt => (tt.values[Kt] = bt(tt), 1),
          update(tt, jt) {
            if (Dt && jt.docChanged || Qt && (jt.docChanged || jt.selection) || kt(tt, Ct)) {
              let jt = bt(tt);
              if (Wt ? !Lt(jt, tt.values[Kt], dt) : !dt(jt, tt.values[Kt])) return tt.values[Kt] = jt, 1
            }
            return 0
          },
          reconfigure: (tt, jt) => {
            let Dt, Qt = jt.config.address[qt];
            if (null != Qt) {
              let qt = Jj(jt, Qt);
              if (this.dependencies.every((bt => bt instanceof Et ? jt.facet(bt) === tt.facet(bt) : !(bt instanceof At) || jt.field(bt, !1) == tt.field(bt, !1))) || (Wt ? Lt(Dt = bt(tt), qt, dt) : dt(Dt = bt(tt), qt))) return tt.values[Kt] = qt, 0
            } else Dt = bt(tt);
            return tt.values[Kt] = Dt, 1
          }
        }
      }
    }

    function Lt(tt, jt, bt) {
      if (tt.length != jt.length) return !1;
      for (let dt = 0; dt < tt.length; dt++)
        if (!bt(tt[dt], jt[dt])) return !1;
      return !0
    }

    function kt(tt, jt) {
      let bt = !1;
      for (let dt of jt) 1 & Cj(tt, dt) && (bt = !0);
      return bt
    }

    function ft(tt, jt, bt) {
      let dt = bt.map((jt => tt[jt.id])),
        qt = bt.map((tt => tt.type)),
        Kt = dt.filter((tt => !(1 & tt))),
        Wt = tt[jt.id] >> 1;

      function Dt(tt) {
        let bt = [];
        for (let jt = 0; jt < dt.length; jt++) {
          let Kt = Jj(tt, dt[jt]);
          if (2 == qt[jt])
            for (let tt of Kt) bt.push(tt);
          else bt.push(Kt)
        }
        return jt.combine(bt)
      }
      return {
        create(tt) {
          for (let jt of dt) Cj(tt, jt);
          return tt.values[Wt] = Dt(tt), 1
        },
        update(tt, bt) {
          if (!kt(tt, Kt)) return 0;
          let dt = Dt(tt);
          return jt.compare(dt, tt.values[Wt]) ? 0 : (tt.values[Wt] = dt, 1)
        },
        reconfigure(tt, qt) {
          let Kt = kt(tt, dt),
            Qt = qt.config.facets[jt.id],
            Ct = qt.facet(jt);
          if (Qt && !Kt && Ft(bt, Qt)) return tt.values[Wt] = Ct, 0;
          let Jt = Dt(tt);
          return jt.compare(Jt, Ct) ? (tt.values[Wt] = Ct, 0) : (tt.values[Wt] = Jt, 1)
        }
      }
    }
    const wt = Et.define({
      static: !0
    });
    class At {
      constructor(tt, jt, bt, dt, qt) {
        this.id = tt, this.createF = jt, this.updateF = bt, this.compareF = dt, this.spec = qt, this.provides = void 0
      }
      static define(tt) {
        let jt = new At(Xt++, tt.create, tt.update, tt.compare || ((tt, jt) => tt === jt), tt);
        return tt.provide && (jt.provides = tt.provide(jt)), jt
      }
      create(tt) {
        let jt = tt.facet(wt).find((tt => tt.field == this));
        return ((null === jt || void 0 === jt ? void 0 : jt.create) || this.createF)(tt)
      }
      slot(tt) {
        let jt = tt[this.id] >> 1;
        return {
          create: tt => (tt.values[jt] = this.create(tt), 1),
          update: (tt, bt) => {
            let dt = tt.values[jt],
              qt = this.updateF(dt, bt);
            return this.compareF(dt, qt) ? 0 : (tt.values[jt] = qt, 1)
          },
          reconfigure: (tt, bt) => {
            let dt, qt = tt.facet(wt),
              Kt = bt.facet(wt);
            return (dt = qt.find((tt => tt.field == this))) && dt != Kt.find((tt => tt.field == this)) ? (tt.values[jt] = dt.create(tt), 1) : null != bt.config.address[this.id] ? (tt.values[jt] = bt.field(this), 0) : (tt.values[jt] = this.create(tt), 1)
          }
        }
      }
      init(tt) {
        return [this, wt.of({
          field: this,
          create: tt
        })]
      }
      get extension() {
        return this
      }
    }
    const tj = 4,
      jj = 3,
      bj = 2,
      dj = 1;

    function qj(tt) {
      return jt => new Wj(jt, tt)
    }
    const Kj = {
      highest: qj(0),
      high: qj(dj),
      default: qj(bj),
      low: qj(jj),
      lowest: qj(tj)
    };
    class Wj {
      constructor(tt, jt) {
        this.inner = tt, this.prec = jt
      }
    }
    class Dj {
      of(tt) {
        return new aj(this, tt)
      }
      reconfigure(tt) {
        return Dj.reconfigure.of({
          compartment: this,
          extension: tt
        })
      }
      get(tt) {
        return tt.config.compartments.get(this)
      }
    }
    class aj {
      constructor(tt, jt) {
        this.compartment = tt, this.inner = jt
      }
    }
    class Qj {
      constructor(tt, jt, bt, dt, qt, Kt) {
        for (this.base = tt, this.compartments = jt, this.dynamicSlots = bt, this.address = dt, this.staticValues = qt, this.facets = Kt, this.statusTemplate = []; this.statusTemplate.length < bt.length;) this.statusTemplate.push(0)
      }
      staticFacet(tt) {
        let jt = this.address[tt.id];
        return null == jt ? tt.default : this.staticValues[jt >> 1]
      }
      static resolve(tt, jt, bt) {
        let dt = [],
          qt = Object.create(null),
          Kt = new Map;
        for (let Vt of function(tt, jt, bt) {
            let dt = [
                [],
                [],
                [],
                [],
                []
              ],
              qt = new Map;

            function Kt(tt, Wt) {
              let Dt = qt.get(tt);
              if (null != Dt) {
                if (Dt <= Wt) return;
                let jt = dt[Dt].indexOf(tt);
                jt > -1 && dt[Dt].splice(jt, 1), tt instanceof aj && bt.delete(tt.compartment)
              }
              if (qt.set(tt, Wt), Array.isArray(tt))
                for (let jt of tt) Kt(jt, Wt);
              else if (tt instanceof aj) {
                if (bt.has(tt.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let dt = jt.get(tt.compartment) || tt.inner;
                bt.set(tt.compartment, dt), Kt(dt, Wt)
              } else if (tt instanceof Wj) Kt(tt.inner, tt.prec);
              else if (tt instanceof At) dt[Wt].push(tt), tt.provides && Kt(tt.provides, Wt);
              else if (tt instanceof yt) dt[Wt].push(tt), tt.facet.extensions && Kt(tt.facet.extensions, bj);
              else {
                let jt = tt.extension;
                if (!jt) throw new Error(`Unrecognized extension value in extension set (${tt}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                Kt(jt, Wt)
              }
            }
            return Kt(tt, bj), dt.reduce(((tt, jt) => tt.concat(jt)))
          }(tt, jt, Kt)) Vt instanceof At ? dt.push(Vt) : (qt[Vt.facet.id] || (qt[Vt.facet.id] = [])).push(Vt);
        let Wt = Object.create(null),
          Dt = [],
          Qt = [];
        for (let Vt of dt) Wt[Vt.id] = Qt.length << 1, Qt.push((tt => Vt.slot(tt)));
        let Ct = null === bt || void 0 === bt ? void 0 : bt.config.facets;
        for (let Vt in qt) {
          let tt = qt[Vt],
            jt = tt[0].facet,
            dt = Ct && Ct[Vt] || [];
          if (tt.every((tt => 0 == tt.type)))
            if (Wt[jt.id] = Dt.length << 1 | 1, Ft(dt, tt)) Dt.push(bt.facet(jt));
            else {
              let dt = jt.combine(tt.map((tt => tt.value)));
              Dt.push(bt && jt.compare(dt, bt.facet(jt)) ? bt.facet(jt) : dt)
            }
          else {
            for (let jt of tt) 0 == jt.type ? (Wt[jt.id] = Dt.length << 1 | 1, Dt.push(jt.value)) : (Wt[jt.id] = Qt.length << 1, Qt.push((tt => jt.dynamicSlot(tt))));
            Wt[jt.id] = Qt.length << 1, Qt.push((bt => ft(bt, jt, tt)))
          }
        }
        let Jt = Qt.map((tt => tt(Wt)));
        return new Qj(tt, Kt, Jt, Wt, Dt, qt)
      }
    }

    function Cj(tt, jt) {
      if (1 & jt) return 2;
      let bt = jt >> 1,
        dt = tt.status[bt];
      if (4 == dt) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & dt) return dt;
      tt.status[bt] = 4;
      let qt = tt.computeSlot(tt, tt.config.dynamicSlots[bt]);
      return tt.status[bt] = 2 | qt
    }

    function Jj(tt, jt) {
      return 1 & jt ? tt.config.staticValues[jt >> 1] : tt.values[jt >> 1]
    }
    const Vj = Et.define(),
      pj = Et.define({
        combine: tt => tt.some((tt => tt)),
        static: !0
      }),
      Ij = Et.define({
        combine: tt => tt.length ? tt[0] : void 0,
        static: !0
      }),
      Tj = Et.define(),
      nj = Et.define(),
      oj = Et.define(),
      rj = Et.define({
        combine: tt => !!tt.length && tt[0]
      });
    class ij {
      constructor(tt, jt) {
        this.type = tt, this.value = jt
      }
      static define() {
        return new Rj
      }
    }
    class Rj {
      of(tt) {
        return new ij(this, tt)
      }
    }
    class zj {
      constructor(tt) {
        this.map = tt
      }
      of(tt) {
        return new lj(this, tt)
      }
    }
    class lj {
      constructor(tt, jt) {
        this.type = tt, this.value = jt
      }
      map(tt) {
        let jt = this.type.map(this.value, tt);
        return void 0 === jt ? void 0 : jt == this.value ? this : new lj(this.type, jt)
      }
      is(tt) {
        return this.type == tt
      }
      static define() {
        return new zj((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (tt => tt))
      }
      static mapEffects(tt, jt) {
        if (!tt.length) return tt;
        let bt = [];
        for (let dt of tt) {
          let tt = dt.map(jt);
          tt && bt.push(tt)
        }
        return bt
      }
    }
    lj.reconfigure = lj.define(), lj.appendConfig = lj.define();
    class Bj {
      constructor(tt, jt, bt, dt, qt, Kt) {
        this.startState = tt, this.changes = jt, this.selection = bt, this.effects = dt, this.annotations = qt, this.scrollIntoView = Kt, this._doc = null, this._state = null, bt && gt(bt, jt.newLength), qt.some((tt => tt.type == Bj.time)) || (this.annotations = qt.concat(Bj.time.of(Date.now())))
      }
      static create(tt, jt, bt, dt, qt, Kt) {
        return new Bj(tt, jt, bt, dt, qt, Kt)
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
      annotation(tt) {
        for (let jt of this.annotations)
          if (jt.type == tt) return jt.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(tt) {
        let jt = this.annotation(Bj.userEvent);
        return !(!jt || !(jt == tt || jt.length > tt.length && jt.slice(0, tt.length) == tt && "." == jt[tt.length]))
      }
    }

    function Yj(tt, jt) {
      let bt = [];
      for (let dt = 0, qt = 0;;) {
        let Kt, Wt;
        if (dt < tt.length && (qt == jt.length || jt[qt] >= tt[dt])) Kt = tt[dt++], Wt = tt[dt++];
        else {
          if (!(qt < jt.length)) return bt;
          Kt = jt[qt++], Wt = jt[qt++]
        }!bt.length || bt[bt.length - 1] < Kt ? bt.push(Kt, Wt) : bt[bt.length - 1] < Wt && (bt[bt.length - 1] = Wt)
      }
    }

    function Nj(tt, jt, bt) {
      var dt;
      let qt, Kt, Wt;
      return bt ? (qt = jt.changes, Kt = mt.empty(jt.changes.length), Wt = tt.changes.compose(jt.changes)) : (qt = jt.changes.map(tt.changes), Kt = tt.changes.mapDesc(jt.changes, !0), Wt = tt.changes.compose(qt)), {
        changes: Wt,
        selection: jt.selection ? jt.selection.map(Kt) : null === (dt = tt.selection) || void 0 === dt ? void 0 : dt.map(qt),
        effects: lj.mapEffects(tt.effects, qt).concat(lj.mapEffects(jt.effects, Kt)),
        annotations: tt.annotations.length ? tt.annotations.concat(jt.annotations) : jt.annotations,
        scrollIntoView: tt.scrollIntoView || jt.scrollIntoView
      }
    }

    function vj(tt, jt, bt) {
      let dt = jt.selection,
        qt = Mj(jt.annotations);
      return jt.userEvent && (qt = qt.concat(Bj.userEvent.of(jt.userEvent))), {
        changes: jt.changes instanceof mt ? jt.changes : mt.of(jt.changes || [], bt, tt.facet(Ij)),
        selection: dt && (dt instanceof ut ? dt : ut.single(dt.anchor, dt.head)),
        effects: Mj(jt.effects),
        annotations: qt,
        scrollIntoView: !!jt.scrollIntoView
      }
    }

    function Oj(tt, jt, bt) {
      let dt = vj(tt, jt.length ? jt[0] : {}, tt.doc.length);
      jt.length && !1 === jt[0].filter && (bt = !1);
      for (let Kt = 1; Kt < jt.length; Kt++) {
        !1 === jt[Kt].filter && (bt = !1);
        let qt = !!jt[Kt].sequential;
        dt = Nj(dt, vj(tt, jt[Kt], qt ? dt.changes.newLength : tt.doc.length), qt)
      }
      let qt = Bj.create(tt, dt.changes, dt.selection, dt.effects, dt.annotations, dt.scrollIntoView);
      return function(tt) {
        let jt = tt.startState,
          bt = jt.facet(oj),
          dt = tt;
        for (let qt = bt.length - 1; qt >= 0; qt--) {
          let Kt = bt[qt](tt);
          Kt && Object.keys(Kt).length && (dt = Nj(dt, vj(jt, Kt, tt.changes.newLength), !0))
        }
        return dt == tt ? tt : Bj.create(jt, tt.changes, tt.selection, dt.effects, dt.annotations, dt.scrollIntoView)
      }(bt ? function(tt) {
        let jt = tt.startState,
          bt = !0;
        for (let qt of jt.facet(Tj)) {
          let jt = qt(tt);
          if (!1 === jt) {
            bt = !1;
            break
          }
          Array.isArray(jt) && (bt = !0 === bt ? jt : Yj(bt, jt))
        }
        if (!0 !== bt) {
          let dt, qt;
          if (!1 === bt) qt = tt.changes.invertedDesc, dt = mt.empty(jt.doc.length);
          else {
            let jt = tt.changes.filter(bt);
            dt = jt.changes, qt = jt.filtered.mapDesc(jt.changes).invertedDesc
          }
          tt = Bj.create(jt, dt, tt.selection && tt.selection.map(qt), lj.mapEffects(tt.effects, qt), tt.annotations, tt.scrollIntoView)
        }
        let dt = jt.facet(nj);
        for (let qt = dt.length - 1; qt >= 0; qt--) {
          let bt = dt[qt](tt);
          tt = bt instanceof Bj ? bt : Array.isArray(bt) && 1 == bt.length && bt[0] instanceof Bj ? bt[0] : Oj(jt, Mj(bt), !1)
        }
        return tt
      }(qt) : qt)
    }
    Bj.time = ij.define(), Bj.userEvent = ij.define(), Bj.addToHistory = ij.define(), Bj.remote = ij.define();
    const Sj = [];

    function Mj(tt) {
      return null == tt ? Sj : Array.isArray(tt) ? tt : [tt]
    }
    var Hj = function(tt) {
      return tt[tt.Word = 0] = "Word", tt[tt.Space = 1] = "Space", tt[tt.Other = 2] = "Other", tt
    }(Hj || (Hj = {}));
    const cj = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let sj;
    try {
      sj = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (db) {}

    function mj(tt) {
      return jt => {
        if (!/\S/.test(jt)) return Hj.Space;
        if (function(tt) {
            if (sj) return sj.test(tt);
            for (let jt = 0; jt < tt.length; jt++) {
              let bt = tt[jt];
              if (/\w/.test(bt) || bt > "\x80" && (bt.toUpperCase() != bt.toLowerCase() || cj.test(bt))) return !0
            }
            return !1
          }(jt)) return Hj.Word;
        for (let bt = 0; bt < tt.length; bt++)
          if (jt.indexOf(tt[bt]) > -1) return Hj.Word;
        return Hj.Other
      }
    }
    class ej {
      constructor(tt, jt, bt, dt, qt, Kt) {
        this.config = tt, this.doc = jt, this.selection = bt, this.values = dt, this.status = tt.statusTemplate.slice(), this.computeSlot = qt, Kt && (Kt._state = this);
        for (let Wt = 0; Wt < this.config.dynamicSlots.length; Wt++) Cj(this, Wt << 1);
        this.computeSlot = null
      }
      field(tt) {
        let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          bt = this.config.address[tt.id];
        if (null != bt) return Cj(this, bt), Jj(this, bt);
        if (jt) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
        return Oj(this, jt, !0)
      }
      applyTransaction(tt) {
        let jt, bt = this.config,
          {
            base: dt,
            compartments: qt
          } = bt;
        for (let Wt of tt.effects) Wt.is(Dj.reconfigure) ? (bt && (qt = new Map, bt.compartments.forEach(((tt, jt) => qt.set(jt, tt))), bt = null), qt.set(Wt.value.compartment, Wt.value.extension)) : Wt.is(lj.reconfigure) ? (bt = null, dt = Wt.value) : Wt.is(lj.appendConfig) && (bt = null, dt = Mj(dt).concat(Wt.value));
        if (bt) jt = tt.startState.values.slice();
        else {
          bt = Qj.resolve(dt, qt, this), jt = new ej(bt, this.doc, this.selection, bt.dynamicSlots.map((() => null)), ((tt, jt) => jt.reconfigure(tt, this)), null).values
        }
        let Kt = tt.startState.facet(pj) ? tt.newSelection : tt.newSelection.asSingle();
        new ej(bt, tt.newDoc, Kt, jt, ((jt, bt) => bt.update(jt, tt)), tt)
      }
      replaceSelection(tt) {
        return "string" == typeof tt && (tt = this.toText(tt)), this.changeByRange((jt => ({
          changes: {
            from: jt.from,
            to: jt.to,
            insert: tt
          },
          range: ut.cursor(jt.from + tt.length)
        })))
      }
      changeByRange(tt) {
        let jt = this.selection,
          bt = tt(jt.Dn[0]),
          dt = this.changes(bt.changes),
          qt = [bt.range],
          Kt = Mj(bt.effects);
        for (let Wt = 1; Wt < jt.Dn.length; Wt++) {
          let bt = tt(jt.Dn[Wt]),
            Dt = this.changes(bt.changes),
            Qt = Dt.map(dt);
          for (let tt = 0; tt < Wt; tt++) qt[tt] = qt[tt].map(Qt);
          let Ct = dt.mapDesc(Dt, !0);
          qt.push(bt.range.map(Ct)), dt = dt.compose(Qt), Kt = lj.mapEffects(Kt, Qt).concat(lj.mapEffects(Mj(bt.effects), Ct))
        }
        return {
          changes: dt,
          selection: ut.create(qt, jt.mainIndex),
          effects: Kt
        }
      }
      changes() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return tt instanceof mt ? tt : mt.of(tt, this.doc.length, this.facet(ej.lineSeparator))
      }
      toText(tt) {
        return nt.of(tt.split(this.facet(ej.lineSeparator) || Ht))
      }
      sliceDoc() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(tt, jt, this.lineBreak)
      }
      facet(tt) {
        let jt = this.config.address[tt.id];
        return null == jt ? tt.default : (Cj(this, jt), Jj(this, jt))
      }
      toJSON(tt) {
        let jt = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (tt)
          for (let bt in tt) {
            let dt = tt[bt];
            dt instanceof At && null != this.config.address[dt.id] && (jt[bt] = dt.spec.toJSON(this.field(tt[bt]), this))
          }
        return jt
      }
      static fromJSON(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          bt = arguments.length > 2 ? arguments[2] : void 0;
        if (!tt || "string" != typeof tt.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let dt = [];
        if (bt)
          for (let qt in bt)
            if (Object.prototype.hasOwnProperty.call(tt, qt)) {
              let jt = bt[qt],
                Kt = tt[qt];
              dt.push(jt.init((tt => jt.spec.fromJSON(Kt, tt))))
            } return ej.create({
          doc: tt.doc,
          selection: ut.fromJSON(tt.selection),
          extensions: jt.extensions ? dt.concat([jt.extensions]) : dt
        })
      }
      static create() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          jt = Qj.resolve(tt.extensions || [], new Map),
          bt = tt.doc instanceof nt ? tt.doc : nt.of((tt.doc || "").split(jt.staticFacet(ej.lineSeparator) || Ht)),
          dt = tt.selection ? tt.selection instanceof ut ? tt.selection : ut.single(tt.selection.anchor, tt.selection.head) : ut.single(0);
        return gt(dt, bt.length), jt.staticFacet(pj) || (dt = dt.asSingle()), new ej(jt, bt, dt, jt.dynamicSlots.map((() => null)), ((tt, jt) => jt.create(tt)), null)
      }
      get tabSize() {
        return this.facet(ej.tabSize)
      }
      get lineBreak() {
        return this.facet(ej.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(rj)
      }
      phrase(tt) {
        for (var jt = arguments.length, bt = new Array(jt > 1 ? jt - 1 : 0), dt = 1; dt < jt; dt++) bt[dt - 1] = arguments[dt];
        for (let qt of this.facet(ej.phrases))
          if (Object.prototype.hasOwnProperty.call(qt, tt)) {
            tt = qt[tt];
            break
          } return bt.length && (tt = tt.replace(/\$(\$|\d*)/g, ((tt, jt) => {
          if ("$" == jt) return "$";
          let dt = +(jt || 1);
          return !dt || dt > bt.length ? tt : bt[dt - 1]
        }))), tt
      }
      languageDataAt(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          dt = [];
        for (let qt of this.facet(Vj))
          for (let Kt of qt(this, jt, bt)) Object.prototype.hasOwnProperty.call(Kt, tt) && dt.push(Kt[tt]);
        return dt
      }
      charCategorizer(tt) {
        let jt = this.languageDataAt("wordChars", tt);
        return mj(jt.length ? jt[0] : "")
      }
      wordAt(tt) {
        let {
          text: jt,
          from: bt,
          length: dt
        } = this.doc.lineAt(tt), qt = this.charCategorizer(tt), Kt = tt - bt, Wt = tt - bt;
        for (; Kt > 0;) {
          let tt = vt(jt, Kt, !1);
          if (qt(jt.slice(tt, Kt)) != Hj.Word) break;
          Kt = tt
        }
        for (; Wt < dt;) {
          let tt = vt(jt, Wt);
          if (qt(jt.slice(Wt, tt)) != Hj.Word) break;
          Wt = tt
        }
        return Kt == Wt ? null : ut.range(Kt + bt, Wt + bt)
      }
    }

    function Uj(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        dt = {};
      for (let qt of tt)
        for (let tt of Object.keys(qt)) {
          let jt = qt[tt],
            Kt = dt[tt];
          if (void 0 === Kt) dt[tt] = jt;
          else if (Kt === jt || void 0 === jt);
          else {
            if (!Object.hasOwnProperty.call(bt, tt)) throw new Error("Config merge conflict for field " + tt);
            dt[tt] = bt[tt](Kt, jt)
          }
        }
      for (let qt in jt) void 0 === dt[qt] && (dt[qt] = jt[qt]);
      return dt
    }
    ej.allowMultipleSelections = pj, ej.tabSize = Et.define({
      combine: tt => tt.length ? tt[0] : 4
    }), ej.lineSeparator = Ij, ej.readOnly = rj, ej.phrases = Et.define({
      compare(tt, jt) {
        let bt = Object.keys(tt),
          dt = Object.keys(jt);
        return bt.length == dt.length && bt.every((bt => tt[bt] == jt[bt]))
      }
    }), ej.languageData = Vj, ej.changeFilter = Tj, ej.transactionFilter = nj, ej.transactionExtender = oj, Dj.reconfigure = lj.define();
    class Gj {
      eq(tt) {
        return this == tt
      }
      range(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt;
        return hj.create(tt, jt, this)
      }
    }

    function xj(tt, jt) {
      return tt == jt || tt.constructor == jt.constructor && tt.eq(jt)
    }
    Gj.prototype.startSide = Gj.prototype.endSide = 0, Gj.prototype.point = !1, Gj.prototype.mapMode = ct.TrackDel;
    class hj {
      constructor(tt, jt, bt) {
        this.from = tt, this.to = jt, this.value = bt
      }
      static create(tt, jt, bt) {
        return new hj(tt, jt, bt)
      }
    }

    function Zj(tt, jt) {
      return tt.from - jt.from || tt.value.startSide - jt.value.startSide
    }
    class Pj {
      constructor(tt, jt, bt, dt) {
        this.from = tt, this.to = jt, this.value = bt, this.zKt = dt
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          qt = bt ? this.to : this.from;
        for (let Kt = dt, Wt = qt.length;;) {
          if (Kt == Wt) return Kt;
          let dt = Kt + Wt >> 1,
            Dt = qt[dt] - tt || (bt ? this.value[dt].endSide : this.value[dt].startSide) - jt;
          if (dt == Kt) return Dt >= 0 ? Kt : Wt;
          Dt >= 0 ? Wt = dt : Kt = dt + 1
        }
      }
      between(tt, jt, bt, dt) {
        for (let qt = this.findIndex(jt, -1e9, !0), Kt = this.findIndex(bt, 1e9, !1, qt); qt < Kt; qt++)
          if (!1 === dt(this.from[qt] + tt, this.to[qt] + tt, this.value[qt])) return !1
      }
      map(tt, jt) {
        let bt = [],
          dt = [],
          qt = [],
          Kt = -1,
          Wt = -1;
        for (let Dt = 0; Dt < this.value.length; Dt++) {
          let Qt, Ct, Jt = this.value[Dt],
            Vt = this.from[Dt] + tt,
            pt = this.to[Dt] + tt;
          if (Vt == pt) {
            let tt = jt.mapPos(Vt, Jt.startSide, Jt.mapMode);
            if (null == tt) continue;
            if (Qt = Ct = tt, Jt.startSide != Jt.endSide && (Ct = jt.mapPos(Vt, Jt.endSide), Ct < Qt)) continue
          } else if (Qt = jt.mapPos(Vt, Jt.startSide), Ct = jt.mapPos(pt, Jt.endSide), Qt > Ct || Qt == Ct && Jt.startSide > 0 && Jt.endSide <= 0) continue;
          (Ct - Qt || Jt.endSide - Jt.startSide) < 0 || (Kt < 0 && (Kt = Qt), Jt.point && (Wt = Math.max(Wt, Ct - Qt)), bt.push(Jt), dt.push(Qt - Kt), qt.push(Ct - Kt))
        }
        return {
          mapped: bt.length ? new Pj(dt, qt, bt, Wt) : null,
          pos: Kt
        }
      }
    }
    class uj {
      constructor(tt, jt, bt, dt) {
        this.chunkPos = tt, this.chunk = jt, this.nextLayer = bt, this.zKt = dt
      }
      static create(tt, jt, bt, dt) {
        return new uj(tt, jt, bt, dt)
      }
      get length() {
        let tt = this.chunk.length - 1;
        return tt < 0 ? 0 : Math.max(this.chunkEnd(tt), this.nextLayer.length)
      }
      get size() {
        if (this.TJ) return 0;
        let tt = this.nextLayer.size;
        for (let jt of this.chunk) tt += jt.value.length;
        return tt
      }
      chunkEnd(tt) {
        return this.chunkPos[tt] + this.chunk[tt].length
      }
      update(tt) {
        let {
          add: jt = [],
          sort: bt = !1,
          filterFrom: dt = 0,
          filterTo: qt = this.length
        } = tt, Kt = tt.filter;
        if (0 == jt.length && !Kt) return this;
        if (bt && (jt = jt.slice().sort(Zj)), this.TJ) return jt.length ? uj.of(jt) : this;
        let Wt = new Ej(this, null, -1).goto(0),
          Dt = 0,
          Qt = [],
          Ct = new gj;
        for (; Wt.value || Dt < jt.length;)
          if (Dt < jt.length && (Wt.from - jt[Dt].from || Wt.startSide - jt[Dt].value.startSide) >= 0) {
            let tt = jt[Dt++];
            Ct.addInner(tt.from, tt.to, tt.value) || Qt.push(tt)
          } else 1 == Wt.rangeIndex && Wt.chunkIndex < this.chunk.length && (Dt == jt.length || this.chunkEnd(Wt.chunkIndex) < jt[Dt].from) && (!Kt || dt > this.chunkEnd(Wt.chunkIndex) || qt < this.chunkPos[Wt.chunkIndex]) && Ct.addChunk(this.chunkPos[Wt.chunkIndex], this.chunk[Wt.chunkIndex]) ? Wt.nextChunk() : ((!Kt || dt > Wt.to || qt < Wt.from || Kt(Wt.from, Wt.to, Wt.value)) && (Ct.addInner(Wt.from, Wt.to, Wt.value) || Qt.push(hj.create(Wt.from, Wt.to, Wt.value))), Wt.next());
        return Ct.finishInner(this.nextLayer.TJ && !Qt.length ? uj.empty : this.nextLayer.update({
          add: Qt,
          filter: Kt,
          filterFrom: dt,
          filterTo: qt
        }))
      }
      map(tt) {
        if (tt.empty || this.TJ) return this;
        let jt = [],
          bt = [],
          dt = -1;
        for (let Kt = 0; Kt < this.chunk.length; Kt++) {
          let qt = this.chunkPos[Kt],
            Wt = this.chunk[Kt],
            Dt = tt.touchesRange(qt, qt + Wt.length);
          if (!1 === Dt) dt = Math.max(dt, Wt.zKt), jt.push(Wt), bt.push(tt.mapPos(qt));
          else if (!0 === Dt) {
            let {
              mapped: Kt,
              pos: Dt
            } = Wt.map(qt, tt);
            Kt && (dt = Math.max(dt, Kt.zKt), jt.push(Kt), bt.push(Dt))
          }
        }
        let qt = this.nextLayer.map(tt);
        return 0 == jt.length ? qt : new uj(bt, jt, qt || uj.empty, dt)
      }
      between(tt, jt, bt) {
        if (!this.TJ) {
          for (let dt = 0; dt < this.chunk.length; dt++) {
            let qt = this.chunkPos[dt],
              Kt = this.chunk[dt];
            if (jt >= qt && tt <= qt + Kt.length && !1 === Kt.between(qt, tt - qt, jt - qt, bt)) return
          }
          this.nextLayer.between(tt, jt, bt)
        }
      }
      iter() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return Fj.from([this]).goto(tt)
      }
      get TJ() {
        return this.nextLayer == this
      }
      static iter(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Fj.from(tt).goto(jt)
      }
      static compare(tt, jt, bt, dt) {
        let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          Kt = tt.filter((tt => tt.zKt > 0 || !tt.TJ && tt.zKt >= qt)),
          Wt = jt.filter((tt => tt.zKt > 0 || !tt.TJ && tt.zKt >= qt)),
          Dt = Xj(Kt, Wt, bt),
          Qt = new Lj(Kt, Dt, qt),
          Ct = new Lj(Wt, Dt, qt);
        bt.iterGaps(((tt, jt, bt) => kj(Qt, tt, Ct, jt, bt, dt))), bt.empty && 0 == bt.length && kj(Qt, 0, Ct, 0, 0, dt)
      }
      static eq(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          dt = arguments.length > 3 ? arguments[3] : void 0;
        null == dt && (dt = 999999999);
        let qt = tt.filter((tt => !tt.TJ && jt.indexOf(tt) < 0)),
          Kt = jt.filter((jt => !jt.TJ && tt.indexOf(jt) < 0));
        if (qt.length != Kt.length) return !1;
        if (!qt.length) return !0;
        let Wt = Xj(qt, Kt),
          Dt = new Lj(qt, Wt, 0).goto(bt),
          Qt = new Lj(Kt, Wt, 0).goto(bt);
        for (;;) {
          if (Dt.to != Qt.to || !fj(Dt.active, Qt.active) || Dt.point && (!Qt.point || !xj(Dt.point, Qt.point))) return !1;
          if (Dt.to > dt) return !0;
          Dt.next(), Qt.next()
        }
      }
      static spans(tt, jt, bt, dt) {
        let qt = new Lj(tt, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(jt),
          Kt = jt,
          Wt = qt.openStart;
        for (;;) {
          let tt = Math.min(qt.to, bt);
          if (qt.point) {
            let bt = qt.activeForPoint(qt.to),
              Dt = qt.pointFrom < jt ? bt.length + 1 : qt.point.startSide < 0 ? bt.length : Math.min(bt.length, Wt);
            dt.point(Kt, tt, qt.point, bt, Dt, qt.pointRank), Wt = Math.min(qt.openEnd(tt), bt.length)
          } else tt > Kt && (dt.span(Kt, tt, qt.active, Wt), Wt = qt.openEnd(tt));
          if (qt.to > bt) return Wt + (qt.point && qt.to > bt ? 1 : 0);
          Kt = qt.to, qt.next()
        }
      }
      static of (tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bt = new gj;
        for (let dt of tt instanceof hj ? [tt] : jt ? function(tt) {
            if (tt.length > 1)
              for (let jt = tt[0], bt = 1; bt < tt.length; bt++) {
                let dt = tt[bt];
                if (Zj(jt, dt) > 0) return tt.slice().sort(Zj);
                jt = dt
              }
            return tt
          }(tt) : tt) bt.add(dt.from, dt.to, dt.value);
        return bt.finish()
      }
      static join(tt) {
        if (!tt.length) return uj.empty;
        let jt = tt[tt.length - 1];
        for (let bt = tt.length - 2; bt >= 0; bt--)
          for (let dt = tt[bt]; dt != uj.empty; dt = dt.nextLayer) jt = new uj(dt.chunkPos, dt.chunk, jt, Math.max(dt.zKt, jt.zKt));
        return jt
      }
    }
    uj.empty = new uj([], [], null, -1), uj.empty.nextLayer = uj.empty;
    class gj {
      finishChunk(tt) {
        this.chunks.push(new Pj(this.from, this.to, this.value, this.zKt)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.zKt), this.zKt = -1, tt && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.zKt = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(tt, jt, bt) {
        this.addInner(tt, jt, bt) || (this.nextLayer || (this.nextLayer = new gj)).add(tt, jt, bt)
      }
      addInner(tt, jt, bt) {
        let dt = tt - this.lastTo || bt.startSide - this.last.endSide;
        if (dt <= 0 && (tt - this.lastFrom || bt.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(dt < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = tt), this.from.push(tt - this.chunkStart), this.to.push(jt - this.chunkStart), this.last = bt, this.lastFrom = tt, this.lastTo = jt, this.value.push(bt), bt.point && (this.zKt = Math.max(this.zKt, jt - tt)), !0)
      }
      addChunk(tt, jt) {
        if ((tt - this.lastTo || jt.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, jt.zKt), this.chunks.push(jt), this.chunkPos.push(tt);
        let bt = jt.value.length - 1;
        return this.last = jt.value[bt], this.lastFrom = jt.from[bt] + tt, this.lastTo = jt.to[bt] + tt, !0
      }
      finish() {
        return this.finishInner(uj.empty)
      }
      finishInner(tt) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return tt;
        let jt = uj.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(tt) : tt, this.setMaxPoint);
        return this.from = null, jt
      }
    }

    function Xj(tt, jt, bt) {
      let dt = new Map;
      for (let Kt of tt)
        for (let tt = 0; tt < Kt.chunk.length; tt++) Kt.chunk[tt].zKt <= 0 && dt.set(Kt.chunk[tt], Kt.chunkPos[tt]);
      let qt = new Set;
      for (let Kt of jt)
        for (let tt = 0; tt < Kt.chunk.length; tt++) {
          let jt = dt.get(Kt.chunk[tt]);
          null == jt || (bt ? bt.mapPos(jt) : jt) != Kt.chunkPos[tt] || (null === bt || void 0 === bt ? void 0 : bt.touchesRange(jt, jt + Kt.chunk[tt].length)) || qt.add(Kt.chunk[tt])
        }
      return qt
    }
    class Ej {
      constructor(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = tt, this.skip = jt, this.BKt = bt, this.rank = dt
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(tt, jt, !1), this
      }
      gotoInner(tt, jt, bt) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let jt = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(jt) || this.layer.chunkEnd(this.chunkIndex) < tt || jt.zKt < this.BKt)) break;
          this.chunkIndex++, bt = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let dt = this.layer.chunk[this.chunkIndex].findIndex(tt - this.layer.chunkPos[this.chunkIndex], jt, !0);
          (!bt || this.rangeIndex < dt) && this.setRangeIndex(dt)
        }
        this.next()
      }
      forward(tt, jt) {
        (this.to - tt || this.endSide - jt) < 0 && this.gotoInner(tt, jt, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let tt = this.layer.chunkPos[this.chunkIndex],
              jt = this.layer.chunk[this.chunkIndex],
              bt = tt + jt.from[this.rangeIndex];
            if (this.from = bt, this.to = tt + jt.to[this.rangeIndex], this.value = jt.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.BKt < 0 || this.value.point && this.to - this.from >= this.BKt) break
          }
        }
      }
      setRangeIndex(tt) {
        if (tt == this.layer.chunk[this.chunkIndex].value.length) {
          if (this.chunkIndex++, this.skip)
            for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
          this.rangeIndex = 0
        } else this.rangeIndex = tt
      }
      nextChunk() {
        this.chunkIndex++, this.rangeIndex = 0, this.next()
      }
      compare(tt) {
        return this.from - tt.from || this.startSide - tt.startSide || this.rank - tt.rank || this.to - tt.to || this.endSide - tt.endSide
      }
    }
    class Fj {
      constructor(tt) {
        this.heap = tt
      }
      static from(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          dt = [];
        for (let qt = 0; qt < tt.length; qt++)
          for (let Kt = tt[qt]; !Kt.TJ; Kt = Kt.nextLayer) Kt.zKt >= bt && dt.push(new Ej(Kt, jt, bt, qt));
        return 1 == dt.length ? dt[0] : new Fj(dt)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let bt of this.heap) bt.goto(tt, jt);
        for (let bt = this.heap.length >> 1; bt >= 0; bt--) yj(this.heap, bt);
        return this.next(), this
      }
      forward(tt, jt) {
        for (let bt of this.heap) bt.forward(tt, jt);
        for (let bt = this.heap.length >> 1; bt >= 0; bt--) yj(this.heap, bt);
        (this.to - tt || this.value.endSide - jt) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let tt = this.heap[0];
          this.from = tt.from, this.to = tt.to, this.value = tt.value, this.rank = tt.rank, tt.value && tt.next(), yj(this.heap, 0)
        }
      }
    }

    function yj(tt, jt) {
      for (let bt = tt[jt];;) {
        let dt = 1 + (jt << 1);
        if (dt >= tt.length) break;
        let qt = tt[dt];
        if (dt + 1 < tt.length && qt.compare(tt[dt + 1]) >= 0 && (qt = tt[dt + 1], dt++), bt.compare(qt) < 0) break;
        tt[dt] = bt, tt[jt] = qt, jt = dt
      }
    }
    class Lj {
      constructor(tt, jt, bt) {
        this.BKt = bt, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = Fj.from(tt, jt, bt)
      }
      goto(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(tt, jt), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = tt, this.endSide = jt, this.openStart = -1, this.next(), this
      }
      forward(tt, jt) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - tt || this.active[this.minActive].endSide - jt) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(tt, jt)
      }
      removeActive(tt) {
        wj(this.active, tt), wj(this.activeTo, tt), wj(this.activeRank, tt), this.minActive = tb(this.active, this.activeTo)
      }
      addActive(tt) {
        let jt = 0,
          {
            value: bt,
            to: dt,
            rank: qt
          } = this.cursor;
        for (; jt < this.activeRank.length && (qt - this.activeRank[jt] || dt - this.activeTo[jt]) > 0;) jt++;
        Aj(this.active, jt, bt), Aj(this.activeTo, jt, dt), Aj(this.activeRank, jt, qt), tt && Aj(tt, jt, this.cursor.from), this.minActive = tb(this.active, this.activeTo)
      }
      next() {
        let tt = this.to,
          jt = this.point;
        this.point = null;
        let bt = this.openStart < 0 ? [] : null;
        for (;;) {
          let dt = this.minActive;
          if (dt > -1 && (this.activeTo[dt] - this.cursor.from || this.active[dt].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[dt] > tt) {
              this.to = this.activeTo[dt], this.endSide = this.active[dt].endSide;
              break
            }
            this.removeActive(dt), bt && wj(bt, dt)
          } else {
            if (!this.cursor.value) {
              this.to = this.endSide = 1e9;
              break
            }
            if (this.cursor.from > tt) {
              this.to = this.cursor.from, this.endSide = this.cursor.startSide;
              break
            } {
              let tt = this.cursor.value;
              if (tt.point) {
                if (!(jt && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = tt, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = tt.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(bt), this.cursor.next()
            }
          }
        }
        if (bt) {
          this.openStart = 0;
          for (let jt = bt.length - 1; jt >= 0 && bt[jt] < tt; jt--) this.openStart++
        }
      }
      activeForPoint(tt) {
        if (!this.active.length) return this.active;
        let jt = [];
        for (let bt = this.active.length - 1; bt >= 0 && !(this.activeRank[bt] < this.pointRank); bt--)(this.activeTo[bt] > tt || this.activeTo[bt] == tt && this.active[bt].endSide >= this.point.endSide) && jt.push(this.active[bt]);
        return jt.reverse()
      }
      openEnd(tt) {
        let jt = 0;
        for (let bt = this.activeTo.length - 1; bt >= 0 && this.activeTo[bt] > tt; bt--) jt++;
        return jt
      }
    }

    function kj(tt, jt, bt, dt, qt, Kt) {
      tt.goto(jt), bt.goto(dt);
      let Wt = dt + qt,
        Dt = dt,
        Qt = dt - jt,
        Ct = !!Kt.boundChange;
      for (let Jt = !1;;) {
        let jt = tt.to + Qt - bt.to,
          dt = jt || tt.endSide - bt.endSide,
          qt = dt < 0 ? tt.to + Qt : bt.to,
          Vt = Math.min(qt, Wt);
        if (tt.point || bt.point ? (tt.point && bt.point && xj(tt.point, bt.point) && fj(tt.activeForPoint(tt.to), bt.activeForPoint(bt.to)) || Kt.comparePoint(Dt, Vt, tt.point, bt.point), Jt = !1) : (Jt && Kt.boundChange(Dt), Vt > Dt && !fj(tt.active, bt.active) && Kt.compareRange(Dt, Vt, tt.active, bt.active), Ct && Vt < Wt && (jt || tt.openEnd(qt) != bt.openEnd(qt)) && (Jt = !0)), qt > Wt) break;
        Dt = qt, dt <= 0 && tt.next(), dt >= 0 && bt.next()
      }
    }

    function fj(tt, jt) {
      if (tt.length != jt.length) return !1;
      for (let bt = 0; bt < tt.length; bt++)
        if (tt[bt] != jt[bt] && !xj(tt[bt], jt[bt])) return !1;
      return !0
    }

    function wj(tt, jt) {
      for (let bt = jt, dt = tt.length - 1; bt < dt; bt++) tt[bt] = tt[bt + 1];
      tt.pop()
    }

    function Aj(tt, jt, bt) {
      for (let dt = tt.length - 1; dt >= jt; dt--) tt[dt + 1] = tt[dt];
      tt[jt] = bt
    }

    function tb(tt, jt) {
      let bt = -1,
        dt = 1e9;
      for (let qt = 0; qt < jt.length; qt++)(jt[qt] - dt || tt[qt].endSide - tt[bt].endSide) < 0 && (bt = qt, dt = jt[qt]);
      return bt
    }

    function jb(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tt.length,
        dt = 0;
      for (let qt = 0; qt < bt && qt < tt.length;) 9 == tt.charCodeAt(qt) ? (dt += jt - dt % jt, qt++) : (dt++, qt = vt(tt, qt));
      return dt
    }

    function bb(tt, jt, bt, dt) {
      for (let qt = 0, Kt = 0;;) {
        if (Kt >= jt) return qt;
        if (qt == tt.length) break;
        Kt += 9 == tt.charCodeAt(qt) ? bt - Kt % bt : 1, qt = vt(tt, qt)
      }
      return !0 === dt ? -1 : tt.length
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);