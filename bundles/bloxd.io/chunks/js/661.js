export const id = 661;
export const ids = [661];
export const modules = {
  57322: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => op,
      h: () => dt,
      ChangeSet: () => Wt,
      k: () => sp,
      n: () => yt,
      q: () => gp,
      r: () => xt,
      u: () => st,
      y: () => Ap,
      B: () => wp,
      A: () => xp,
      D: () => np,
      H: () => Yp,
      K: () => Jt,
      O: () => ft,
      Q: () => Bp,
      R: () => Ct,
      U: () => lt,
      X: () => Fp,
      Y: () => hh,
      $: () => Mt,
      bb: () => Lh,
      cb: () => jt
    });
    let Lt = [],
      Rt = [];

    function At(tt) {
      if (tt < 768) return !1;
      for (let pt = 0, ht = Lt.length;;) {
        let At = pt + ht >> 1;
        if (tt < Lt[At]) ht = At;
        else {
          if (!(tt >= Rt[At])) return !0;
          pt = At + 1
        }
        if (pt == ht) return !1
      }
    }

    function bt(tt) {
      return tt >= 127462 && tt <= 127487
    }(() => {
      let tt = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((tt => tt ? parseInt(tt, 36) : 1));
      for (let pt = 0, ht = 0; pt < tt.length; pt++)(pt % 2 ? Rt : Lt).push(ht += tt[pt])
    })();
    const Ut = 8205;

    function Gt(tt, pt) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? et : kt)(tt, pt, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function et(tt, pt, ht) {
      if (pt == tt.length) return pt;
      pt && Tt(tt.charCodeAt(pt)) && Ot(tt.charCodeAt(pt - 1)) && pt--;
      let Lt = mt(tt, pt);
      for (pt += rt(Lt); pt < tt.length;) {
        let Rt = mt(tt, pt);
        if (Lt == Ut || Rt == Ut || ht && At(Rt)) pt += rt(Rt), Lt = Rt;
        else {
          if (!bt(Rt)) break;
          {
            let ht = 0,
              Lt = pt - 2;
            for (; Lt >= 0 && bt(mt(tt, Lt));) ht++, Lt -= 2;
            if (ht % 2 == 0) break;
            pt += 2
          }
        }
      }
      return pt
    }

    function kt(tt, pt, ht) {
      for (; pt > 0;) {
        let Lt = et(tt, pt - 2, ht);
        if (Lt < pt) return Lt;
        pt--
      }
      return 0
    }

    function mt(tt, pt) {
      let ht = tt.charCodeAt(pt);
      if (!Ot(ht) || pt + 1 == tt.length) return ht;
      let Lt = tt.charCodeAt(pt + 1);
      return Tt(Lt) ? Lt - 56320 + (ht - 55296 << 10) + 65536 : ht
    }

    function Tt(tt) {
      return tt >= 56320 && tt < 57344
    }

    function Ot(tt) {
      return tt >= 55296 && tt < 56320
    }

    function rt(tt) {
      return tt < 65536 ? 1 : 2
    }
    class ft {
      lineAt(tt) {
        if (tt < 0 || tt > this.length) throw new RangeError(`Invalid position ${tt} in document of length ${this.length}`);
        return this.lineInner(tt, !1, 1, 0)
      }
      line(tt) {
        if (tt < 1 || tt > this.lines) throw new RangeError(`Invalid line number ${tt} in ${this.lines}-line document`);
        return this.lineInner(tt, !0, 1, 0)
      }
      replace(tt, pt, ht) {
        [tt, pt] = Dt(this, tt, pt);
        let Lt = [];
        return this.decompose(0, tt, Lt, 2), ht.length && ht.decompose(0, ht.length, Lt, 3), this.decompose(pt, this.length, Lt, 1), it.from(Lt, this.length - (pt - tt) + ht.length)
      }
      append(tt) {
        return this.replace(this.length, this.length, tt)
      }
      slice(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [tt, pt] = Dt(this, tt, pt);
        let ht = [];
        return this.decompose(tt, pt, ht, 0), it.from(ht, pt - tt)
      }
      eq(tt) {
        if (tt == this) return !0;
        if (tt.length != this.length || tt.lines != this.lines) return !1;
        let pt = this.scanIdentical(tt, 1),
          ht = this.length - this.scanIdentical(tt, -1),
          Lt = new It(this),
          Rt = new It(tt);
        for (let At = pt, bt = pt;;) {
          if (Lt.next(At), Rt.next(At), At = 0, Lt.lineBreak != Rt.lineBreak || Lt.done != Rt.done || Lt.value != Rt.value) return !1;
          if (bt += Lt.value.length, Lt.done || bt >= ht) return !0
        }
      }
      iter() {
        return new It(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new Qt(this, tt, pt)
      }
      iterLines(tt, pt) {
        let ht;
        if (null == tt) ht = this.iter();
        else {
          null == pt && (pt = this.lines + 1);
          let Lt = this.line(tt).from;
          ht = this.iterRange(Lt, Math.max(Lt, pt == this.lines + 1 ? this.length : pt <= 1 ? 0 : this.line(pt - 1).to))
        }
        return new Yt(ht)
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
        return 1 != tt.length || tt[0] ? tt.length <= 32 ? new Kt(tt) : it.from(Kt.split(tt, [])) : ft.empty
      }
    }
    class Kt extends ft {
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(tt) {
          let pt = -1;
          for (let ht of tt) pt += ht.length + 1;
          return pt
        }(tt);
        super(), this.text = tt, this.length = pt
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(tt, pt, ht, Lt) {
        for (let Rt = 0;; Rt++) {
          let At = this.text[Rt],
            bt = Lt + At.length;
          if ((pt ? ht : bt) >= tt) return new Bt(Lt, bt, ht, At);
          Lt = bt + 1, ht++
        }
      }
      decompose(tt, pt, ht, Lt) {
        let Rt = tt <= 0 && pt >= this.length ? this : new Kt(ot(this.text, tt, pt), Math.min(pt, this.length) - Math.max(0, tt));
        if (1 & Lt) {
          let tt = ht.pop(),
            pt = qt(Rt.text, tt.text.slice(), 0, Rt.length);
          if (pt.length <= 32) ht.push(new Kt(pt, tt.length + Rt.length));
          else {
            let tt = pt.length >> 1;
            ht.push(new Kt(pt.slice(0, tt)), new Kt(pt.slice(tt)))
          }
        } else ht.push(Rt)
      }
      replace(tt, pt, ht) {
        if (!(ht instanceof Kt)) return super.replace(tt, pt, ht);
        [tt, pt] = Dt(this, tt, pt);
        let Lt = qt(this.text, qt(ht.text, ot(this.text, 0, tt)), pt),
          Rt = this.length + ht.length - (pt - tt);
        return Lt.length <= 32 ? new Kt(Lt, Rt) : it.from(Kt.split(Lt, []), Rt)
      }
      sliceString(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [tt, pt] = Dt(this, tt, pt);
        let Lt = "";
        for (let Rt = 0, At = 0; Rt <= pt && At < this.text.length; At++) {
          let bt = this.text[At],
            Ut = Rt + bt.length;
          Rt > tt && At && (Lt += ht), tt < Ut && pt > Rt && (Lt += bt.slice(Math.max(0, tt - Rt), pt - Rt)), Rt = Ut + 1
        }
        return Lt
      }
      flatten(tt) {
        for (let pt of this.text) tt.push(pt)
      }
      scanIdentical() {
        return 0
      }
      static split(tt, pt) {
        let ht = [],
          Lt = -1;
        for (let Rt of tt) ht.push(Rt), Lt += Rt.length + 1, 32 == ht.length && (pt.push(new Kt(ht, Lt)), ht = [], Lt = -1);
        return Lt > -1 && pt.push(new Kt(ht, Lt)), pt
      }
    }
    class it extends ft {
      constructor(tt, pt) {
        super(), this.children = tt, this.length = pt, this.lines = 0;
        for (let ht of tt) this.lines += ht.lines
      }
      lineInner(tt, pt, ht, Lt) {
        for (let Rt = 0;; Rt++) {
          let At = this.children[Rt],
            bt = Lt + At.length,
            Ut = ht + At.lines - 1;
          if ((pt ? Ut : bt) >= tt) return At.lineInner(tt, pt, ht, Lt);
          Lt = bt + 1, ht = Ut + 1
        }
      }
      decompose(tt, pt, ht, Lt) {
        for (let Rt = 0, At = 0; At <= pt && Rt < this.children.length; Rt++) {
          let bt = this.children[Rt],
            Ut = At + bt.length;
          if (tt <= Ut && pt >= At) {
            let Rt = Lt & ((At <= tt ? 1 : 0) | (Ut >= pt ? 2 : 0));
            At >= tt && Ut <= pt && !Rt ? ht.push(bt) : bt.decompose(tt - At, pt - At, ht, Rt)
          }
          At = Ut + 1
        }
      }
      replace(tt, pt, ht) {
        if ([tt, pt] = Dt(this, tt, pt), ht.lines < this.lines)
          for (let Lt = 0, Rt = 0; Lt < this.children.length; Lt++) {
            let At = this.children[Lt],
              bt = Rt + At.length;
            if (tt >= Rt && pt <= bt) {
              let Ut = At.replace(tt - Rt, pt - Rt, ht),
                Gt = this.lines - At.lines + Ut.lines;
              if (Ut.lines < Gt >> 4 && Ut.lines > Gt >> 6) {
                let Rt = this.children.slice();
                return Rt[Lt] = Ut, new it(Rt, this.length - (pt - tt) + ht.length)
              }
              return super.replace(Rt, bt, Ut)
            }
            Rt = bt + 1
          }
        return super.replace(tt, pt, ht)
      }
      sliceString(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [tt, pt] = Dt(this, tt, pt);
        let Lt = "";
        for (let Rt = 0, At = 0; Rt < this.children.length && At <= pt; Rt++) {
          let bt = this.children[Rt],
            Ut = At + bt.length;
          At > tt && Rt && (Lt += ht), tt < Ut && pt > At && (Lt += bt.sliceString(tt - At, pt - At, ht)), At = Ut + 1
        }
        return Lt
      }
      flatten(tt) {
        for (let pt of this.children) pt.flatten(tt)
      }
      scanIdentical(tt, pt) {
        if (!(tt instanceof it)) return 0;
        let ht = 0,
          [Lt, Rt, At, bt] = pt > 0 ? [0, 0, this.children.length, tt.children.length] : [this.children.length - 1, tt.children.length - 1, -1, -1];
        for (;; Lt += pt, Rt += pt) {
          if (Lt == At || Rt == bt) return ht;
          let Ut = this.children[Lt],
            Gt = tt.children[Rt];
          if (Ut != Gt) return ht + Ut.scanIdentical(Gt, pt);
          ht += Ut.length + 1
        }
      }
      static from(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt.reduce(((tt, pt) => tt + pt.length + 1), -1),
          ht = 0;
        for (let Tt of tt) ht += Tt.lines;
        if (ht < 32) {
          let ht = [];
          for (let pt of tt) pt.flatten(ht);
          return new Kt(ht, pt)
        }
        let Lt = Math.max(32, ht >> 5),
          Rt = Lt << 1,
          At = Lt >> 1,
          bt = [],
          Ut = 0,
          Gt = -1,
          et = [];

        function kt(tt) {
          let pt;
          if (tt.lines > Rt && tt instanceof it)
            for (let ht of tt.children) kt(ht);
          else tt.lines > At && (Ut > At || !Ut) ? (mt(), bt.push(tt)) : tt instanceof Kt && Ut && (pt = et[et.length - 1]) instanceof Kt && tt.lines + pt.lines <= 32 ? (Ut += tt.lines, Gt += tt.length + 1, et[et.length - 1] = new Kt(pt.text.concat(tt.text), pt.length + 1 + tt.length)) : (Ut + tt.lines > Lt && mt(), Ut += tt.lines, Gt += tt.length + 1, et.push(tt))
        }

        function mt() {
          0 != Ut && (bt.push(1 == et.length ? et[0] : it.from(et, Gt)), Gt = -1, Ut = et.length = 0)
        }
        for (let Tt of tt) kt(Tt);
        return mt(), 1 == bt.length ? bt[0] : new it(bt, pt)
      }
    }

    function qt(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let Rt = 0, At = 0, bt = !0; At < tt.length && Rt <= Lt; At++) {
        let Ut = tt[At],
          Gt = Rt + Ut.length;
        Gt >= ht && (Gt > Lt && (Ut = Ut.slice(0, Lt - Rt)), Rt < ht && (Ut = Ut.slice(ht - Rt)), bt ? (pt[pt.length - 1] += Ut, bt = !1) : pt.push(Ut)), Rt = Gt + 1
      }
      return pt
    }

    function ot(tt, pt, ht) {
      return qt(tt, [""], pt, ht)
    }
    ft.empty = new Kt([""], 0);
    class It {
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = pt, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [tt], this.offsets = [pt > 0 ? 1 : (tt instanceof Kt ? tt.text.length : tt.children.length) << 1]
      }
      nextInner(tt, pt) {
        for (this.done = this.lineBreak = !1;;) {
          let ht = this.nodes.length - 1,
            Lt = this.nodes[ht],
            Rt = this.offsets[ht],
            At = Rt >> 1,
            bt = Lt instanceof Kt ? Lt.text.length : Lt.children.length;
          if (At == (pt > 0 ? bt : 0)) {
            if (0 == ht) return this.done = !0, this.value = "", this;
            pt > 0 && this.offsets[ht - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & Rt) == (pt > 0 ? 0 : 1)) {
            if (this.offsets[ht] += pt, 0 == tt) return this.lineBreak = !0, this.value = "\n", this;
            tt--
          } else if (Lt instanceof Kt) {
            let Rt = Lt.text[At + (pt < 0 ? -1 : 0)];
            if (this.offsets[ht] += pt, Rt.length > Math.max(0, tt)) return this.value = 0 == tt ? Rt : pt > 0 ? Rt.slice(tt) : Rt.slice(0, Rt.length - tt), this;
            tt -= Rt.length
          } else {
            let Rt = Lt.children[At + (pt < 0 ? -1 : 0)];
            tt > Rt.length ? (tt -= Rt.length, this.offsets[ht] += pt) : (pt < 0 && this.offsets[ht]--, this.nodes.push(Rt), this.offsets.push(pt > 0 ? 1 : (Rt instanceof Kt ? Rt.text.length : Rt.children.length) << 1))
          }
        }
      }
      next() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return tt < 0 && (this.nextInner(-tt, -this.dir), tt = this.value.length), this.nextInner(tt, this.dir)
      }
    }
    class Qt {
      constructor(tt, pt, ht) {
        this.value = "", this.done = !1, this.cursor = new It(tt, pt > ht ? -1 : 1), this.pos = pt > ht ? tt.length : 0, this.from = Math.min(pt, ht), this.to = Math.max(pt, ht)
      }
      nextInner(tt, pt) {
        if (pt < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        tt += Math.max(0, pt < 0 ? this.pos - this.to : this.from - this.pos);
        let ht = pt < 0 ? this.pos - this.from : this.to - this.pos;
        tt > ht && (tt = ht), ht -= tt;
        let {
          value: Lt
        } = this.cursor.next(tt);
        return this.pos += (Lt.length + tt) * pt, this.value = Lt.length <= ht ? Lt : pt < 0 ? Lt.slice(Lt.length - ht) : Lt.slice(0, ht), this.done = !this.value, this
      }
      next() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return tt < 0 ? tt = Math.max(tt, this.from - this.pos) : tt > 0 && (tt = Math.min(tt, this.to - this.pos)), this.nextInner(tt, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class Yt {
      constructor(tt) {
        this.inner = tt, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: pt,
            lineBreak: ht,
            value: Lt
          } = this.inner.next(tt);
        return pt && this.afterBreak ? (this.value = "", this.afterBreak = !1) : pt ? (this.done = !0, this.value = "") : ht ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = Lt, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (ft.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, It.prototype[Symbol.iterator] = Qt.prototype[Symbol.iterator] = Yt.prototype[Symbol.iterator] = function() {
      return this
    });
    class Bt {
      constructor(tt, pt, ht, Lt) {
        this.from = tt, this.to = pt, this.number = ht, this.text = Lt
      }
      get length() {
        return this.to - this.from
      }
    }

    function Dt(tt, pt, ht) {
      return [pt = Math.max(0, Math.min(tt.length, pt)), Math.max(pt, Math.min(tt.length, ht))]
    }

    function Mt(tt, pt) {
      return Gt(tt, pt, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function Ct(tt, pt) {
      let ht = tt.charCodeAt(pt);
      if (!((Lt = ht) >= 55296 && Lt < 56320) || pt + 1 == tt.length) return ht;
      var Lt;
      let Rt = tt.charCodeAt(pt + 1);
      return function(tt) {
        return tt >= 56320 && tt < 57344
      }(Rt) ? Rt - 56320 + (ht - 55296 << 10) + 65536 : ht
    }

    function jt(tt) {
      return tt <= 65535 ? String.fromCharCode(tt) : (tt -= 65536, String.fromCharCode(55296 + (tt >> 10), 56320 + (1023 & tt)))
    }

    function lt(tt) {
      return tt < 65536 ? 1 : 2
    }
    const Xt = /\r\n?|\n/;
    var st = function(tt) {
      return tt[tt.Simple = 0] = "Simple", tt[tt.TrackDel = 1] = "TrackDel", tt[tt.TrackBefore = 2] = "TrackBefore", tt[tt.TrackAfter = 3] = "TrackAfter", tt
    }(st || (st = {}));
    class dt {
      constructor(tt) {
        this.sections = tt
      }
      get length() {
        let tt = 0;
        for (let pt = 0; pt < this.sections.length; pt += 2) tt += this.sections[pt];
        return tt
      }
      get newLength() {
        let tt = 0;
        for (let pt = 0; pt < this.sections.length; pt += 2) {
          let ht = this.sections[pt + 1];
          tt += ht < 0 ? this.sections[pt] : ht
        }
        return tt
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(tt) {
        for (let pt = 0, ht = 0, Lt = 0; pt < this.sections.length;) {
          let Rt = this.sections[pt++],
            At = this.sections[pt++];
          At < 0 ? (tt(ht, Lt, Rt), Lt += Rt) : Lt += At, ht += Rt
        }
      }
      iterChangedRanges(tt) {
        gt(this, tt, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let tt = [];
        for (let pt = 0; pt < this.sections.length;) {
          let ht = this.sections[pt++],
            Lt = this.sections[pt++];
          Lt < 0 ? tt.push(ht, Lt) : tt.push(Lt, ht)
        }
        return new dt(tt)
      }
      composeDesc(tt) {
        return this.empty ? tt : tt.empty ? this : nt(this, tt)
      }
      mapDesc(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return tt.empty ? this : Ft(this, tt, pt)
      }
      mapPos(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : st.Simple,
          Lt = 0,
          Rt = 0;
        for (let At = 0; At < this.sections.length;) {
          let bt = this.sections[At++],
            Ut = this.sections[At++],
            Gt = Lt + bt;
          if (Ut < 0) {
            if (Gt > tt) return Rt + (tt - Lt);
            Rt += bt
          } else {
            if (ht != st.Simple && Gt >= tt && (ht == st.TrackDel && Lt < tt && Gt > tt || ht == st.TrackBefore && Lt < tt || ht == st.TrackAfter && Gt > tt)) return null;
            if (Gt > tt || Gt == tt && pt < 0 && !bt) return tt == Lt || pt < 0 ? Rt : Rt + Ut;
            Rt += Ut
          }
          Lt = Gt
        }
        if (tt > Lt) throw new RangeError(`Position ${tt} is out of range for changeset of length ${Lt}`);
        return Rt
      }
      touchesRange(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt;
        for (let ht = 0, Lt = 0; ht < this.sections.length && Lt <= pt;) {
          let Rt = Lt + this.sections[ht++];
          if (this.sections[ht++] >= 0 && Lt <= pt && Rt >= tt) return !(Lt < tt && Rt > pt) || "cover";
          Lt = Rt
        }
        return !1
      }
      toString() {
        let tt = "";
        for (let pt = 0; pt < this.sections.length;) {
          let ht = this.sections[pt++],
            Lt = this.sections[pt++];
          tt += (tt ? " " : "") + ht + (Lt >= 0 ? ":" + Lt : "")
        }
        return tt
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(tt) {
        if (!Array.isArray(tt) || tt.length % 2 || tt.some((tt => "number" != typeof tt))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new dt(tt)
      }
      static create(tt) {
        return new dt(tt)
      }
    }
    class Wt extends dt {
      constructor(tt, pt) {
        super(tt), this.inserted = pt
      }
      apply(tt) {
        if (this.length != tt.length) throw new RangeError("Applying change set to a document with the wrong length");
        return gt(this, ((pt, ht, Lt, Rt, At) => tt = tt.replace(Lt, Lt + (ht - pt), At)), !1), tt
      }
      mapDesc(tt) {
        return Ft(this, tt, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(tt) {
        let pt = this.sections.slice(),
          ht = [];
        for (let Lt = 0, Rt = 0; Lt < pt.length; Lt += 2) {
          let At = pt[Lt],
            bt = pt[Lt + 1];
          if (bt >= 0) {
            pt[Lt] = bt, pt[Lt + 1] = At;
            let Ut = Lt >> 1;
            for (; ht.length < Ut;) ht.push(ft.empty);
            ht.push(At ? tt.slice(Rt, Rt + At) : ft.empty)
          }
          Rt += At
        }
        return new Wt(pt, ht)
      }
      compose(tt) {
        return this.empty ? tt : tt.empty ? this : nt(this, tt, !0)
      }
      map(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return tt.empty ? this : Ft(this, tt, pt, !0)
      }
      iterChanges(tt) {
        gt(this, tt, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return dt.create(this.sections)
      }
      filter(tt) {
        let pt = [],
          ht = [],
          Lt = [],
          Rt = new vt(this);
        tt: for (let At = 0, bt = 0;;) {
          let Ut = At == tt.length ? 1e9 : tt[At++];
          for (; bt < Ut || bt == Ut && 0 == Rt.len;) {
            if (Rt.done) break tt;
            let tt = Math.min(Rt.len, Ut - bt);
            ut(Lt, tt, -1);
            let At = -1 == Rt.ins ? -1 : 0 == Rt.off ? Rt.ins : 0;
            ut(pt, tt, At), At > 0 && Pt(ht, pt, Rt.text), Rt.forward(tt), bt += tt
          }
          let Gt = tt[At++];
          for (; bt < Gt;) {
            if (Rt.done) break tt;
            let tt = Math.min(Rt.len, Gt - bt);
            ut(pt, tt, -1), ut(Lt, tt, -1 == Rt.ins ? -1 : 0 == Rt.off ? Rt.ins : 0), Rt.forward(tt), bt += tt
          }
        }
        return {
          changes: new Wt(pt, ht),
          filtered: dt.create(Lt)
        }
      }
      toJSON() {
        let tt = [];
        for (let pt = 0; pt < this.sections.length; pt += 2) {
          let ht = this.sections[pt],
            Lt = this.sections[pt + 1];
          Lt < 0 ? tt.push(ht) : 0 == Lt ? tt.push([ht]) : tt.push([ht].concat(this.inserted[pt >> 1].toJSON()))
        }
        return tt
      }
      static of (tt, pt, ht) {
        let Lt = [],
          Rt = [],
          At = 0,
          bt = null;

        function Ut() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !Lt.length) return;
          At < pt && ut(Lt, pt - At, -1);
          let tt = new Wt(Lt, Rt);
          bt = bt ? bt.compose(tt.map(bt)) : tt, Lt = [], Rt = [], At = 0
        }
        return function tt(Gt) {
          if (Array.isArray(Gt))
            for (let pt of Gt) tt(pt);
          else if (Gt instanceof Wt) {
            if (Gt.length != pt) throw new RangeError(`Mismatched change set length (got ${Gt.length}, expected ${pt})`);
            Ut(), bt = bt ? bt.compose(Gt.map(bt)) : Gt
          } else {
            let {
              from: tt,
              to: bt = tt,
              insert: et
            } = Gt;
            if (tt > bt || tt < 0 || bt > pt) throw new RangeError(`Invalid change range ${tt} to ${bt} (in doc of length ${pt})`);
            let kt = et ? "string" == typeof et ? ft.of(et.split(ht || Xt)) : et : ft.empty,
              mt = kt.length;
            if (tt == bt && 0 == mt) return;
            tt < At && Ut(), tt > At && ut(Lt, tt - At, -1), ut(Lt, bt - tt, mt), Pt(Rt, Lt, kt), At = bt
          }
        }(tt), Ut(!bt), bt
      }
      static empty(tt) {
        return new Wt(tt ? [tt, -1] : [], [])
      }
      static fromJSON(tt) {
        if (!Array.isArray(tt)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let pt = [],
          ht = [];
        for (let Lt = 0; Lt < tt.length; Lt++) {
          let Rt = tt[Lt];
          if ("number" == typeof Rt) pt.push(Rt, -1);
          else {
            if (!Array.isArray(Rt) || "number" != typeof Rt[0] || Rt.some(((tt, pt) => pt && "string" != typeof tt))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == Rt.length) pt.push(Rt[0], 0);
            else {
              for (; ht.length < Lt;) ht.push(ft.empty);
              ht[Lt] = ft.of(Rt.slice(1)), pt.push(Rt[0], ht[Lt].length)
            }
          }
        }
        return new Wt(pt, ht)
      }
      static createSet(tt, pt) {
        return new Wt(tt, pt)
      }
    }

    function ut(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == pt && ht <= 0) return;
      let Rt = tt.length - 2;
      Rt >= 0 && ht <= 0 && ht == tt[Rt + 1] ? tt[Rt] += pt : Rt >= 0 && 0 == pt && 0 == tt[Rt] ? tt[Rt + 1] += ht : Lt ? (tt[Rt] += pt, tt[Rt + 1] += ht) : tt.push(pt, ht)
    }

    function Pt(tt, pt, ht) {
      if (0 == ht.length) return;
      let Lt = pt.length - 2 >> 1;
      if (Lt < tt.length) tt[tt.length - 1] = tt[tt.length - 1].append(ht);
      else {
        for (; tt.length < Lt;) tt.push(ft.empty);
        tt.push(ht)
      }
    }

    function gt(tt, pt, ht) {
      let Lt = tt.inserted;
      for (let Rt = 0, At = 0, bt = 0; bt < tt.sections.length;) {
        let Ut = tt.sections[bt++],
          Gt = tt.sections[bt++];
        if (Gt < 0) Rt += Ut, At += Ut;
        else {
          let et = Rt,
            kt = At,
            mt = ft.empty;
          for (; et += Ut, kt += Gt, Gt && Lt && (mt = mt.append(Lt[bt - 2 >> 1])), !(ht || bt == tt.sections.length || tt.sections[bt + 1] < 0);) Ut = tt.sections[bt++], Gt = tt.sections[bt++];
          pt(Rt, et, At, kt, mt), Rt = et, At = kt
        }
      }
    }

    function Ft(tt, pt, ht) {
      let Lt = [],
        Rt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        At = new vt(tt),
        bt = new vt(pt),
        Ut = 0;
      for (let Gt = -1;;) {
        if (++Ut > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (At.done && bt.len || bt.done && At.len) throw new Error("Mismatched change set lengths");
        if (-1 == At.ins && -1 == bt.ins) {
          let tt = Math.min(At.len, bt.len);
          ut(Lt, tt, -1), At.forward(tt), bt.forward(tt)
        } else if (bt.ins >= 0 && (At.ins < 0 || Gt == At.i || 0 == At.off && (bt.len < At.len || bt.len == At.len && !ht))) {
          let tt = bt.len;
          for (ut(Lt, bt.ins, -1); tt;) {
            if (++Ut > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let pt = Math.min(At.len, tt);
            At.ins >= 0 && Gt < At.i && At.len <= pt && (ut(Lt, 0, At.ins), Rt && Pt(Rt, Lt, At.text), Gt = At.i), At.forward(pt), tt -= pt
          }
          bt.next()
        } else {
          if (!(At.ins >= 0)) {
            if (At.done && bt.done) return Rt ? Wt.createSet(Lt, Rt) : dt.create(Lt);
            throw new Error("Mismatched change set lengths")
          } {
            let tt = 0,
              pt = At.len;
            for (; pt;) {
              if (++Ut > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == bt.ins) {
                let ht = Math.min(pt, bt.len);
                tt += ht, pt -= ht, bt.forward(ht)
              } else {
                if (!(0 == bt.ins && bt.len < pt)) break;
                pt -= bt.len, bt.next()
              }
            }
            ut(Lt, tt, Gt < At.i ? At.ins : 0), Rt && Gt < At.i && Pt(Rt, Lt, At.text), Gt = At.i, At.forward(At.len - pt)
          }
        }
      }
    }

    function nt(tt, pt) {
      let ht = [],
        Lt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        Rt = new vt(tt),
        At = new vt(pt),
        bt = 0;
      for (let Ut = !1;;) {
        if (++bt > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (Rt.done && At.done) return Lt ? Wt.createSet(ht, Lt) : dt.create(ht);
        if (0 == Rt.ins) ut(ht, Rt.len, 0, Ut), Rt.next();
        else if (0 != At.len || At.done) {
          if (Rt.done || At.done) throw new Error("Mismatched change set lengths");
          {
            let tt = Math.min(Rt.len2, At.len),
              pt = ht.length;
            if (-1 == Rt.ins) {
              let pt = -1 == At.ins ? -1 : At.off ? 0 : At.ins;
              ut(ht, tt, pt, Ut), Lt && pt && Pt(Lt, ht, At.text)
            } else - 1 == At.ins ? (ut(ht, Rt.off ? 0 : Rt.len, tt, Ut), Lt && Pt(Lt, ht, Rt.textBit(tt))) : (ut(ht, Rt.off ? 0 : Rt.len, At.off ? 0 : At.ins, Ut), Lt && !At.off && Pt(Lt, ht, At.text));
            Ut = (Rt.ins > tt || At.ins >= 0 && At.len > tt) && (Ut || ht.length > pt), Rt.forward2(tt), At.forward(tt)
          }
        } else ut(ht, 0, At.ins, Ut), Lt && Pt(Lt, ht, At.text), At.next()
      }
    }
    class vt {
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
        } = this.set, pt = this.i - 2 >> 1;
        return pt >= tt.length ? ft.empty : tt[pt]
      }
      textBit(tt) {
        let {
          inserted: pt
        } = this.set, ht = this.i - 2 >> 1;
        return ht >= pt.length && !tt ? ft.empty : pt[ht].slice(this.off, null == tt ? void 0 : this.off + tt)
      }
      forward(tt) {
        tt == this.len ? this.next() : (this.len -= tt, this.off += tt)
      }
      forward2(tt) {
        -1 == this.ins ? this.forward(tt) : tt == this.ins ? this.next() : (this.ins -= tt, this.off += tt)
      }
    }
    class Zt {
      constructor(tt, pt, ht) {
        this.from = tt, this.to = pt, this.flags = ht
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
        let pt, ht, Lt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? pt = ht = tt.mapPos(this.from, Lt) : (pt = tt.mapPos(this.from, 1), ht = tt.mapPos(this.to, -1)), pt == this.from && ht == this.to ? this : new Zt(pt, ht, this.flags)
      }
      extend(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt,
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (tt <= this.anchor && pt >= this.anchor) return yt.range(tt, pt, void 0, void 0, ht);
        let Lt = Math.abs(tt - this.anchor) > Math.abs(pt - this.anchor) ? tt : pt;
        return yt.range(this.anchor, Lt, void 0, void 0, ht)
      }
      eq(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == tt.anchor && this.head == tt.head && this.goalColumn == tt.goalColumn && (!pt || !this.empty || this.assoc == tt.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(tt) {
        if (!tt || "number" != typeof tt.anchor || "number" != typeof tt.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return yt.range(tt.anchor, tt.head)
      }
      static create(tt, pt, ht) {
        return new Zt(tt, pt, ht)
      }
    }
    class yt {
      constructor(tt, pt) {
        this.CK = tt, this.mainIndex = pt
      }
      map(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return tt.empty ? this : yt.create(this.CK.map((ht => ht.map(tt, pt))), this.mainIndex)
      }
      eq(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.CK.length != tt.CK.length || this.mainIndex != tt.mainIndex) return !1;
        for (let ht = 0; ht < this.CK.length; ht++)
          if (!this.CK[ht].eq(tt.CK[ht], pt)) return !1;
        return !0
      }
      get main() {
        return this.CK[this.mainIndex]
      }
      asSingle() {
        return 1 == this.CK.length ? this : new yt([this.main], 0)
      }
      addRange(tt) {
        let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return yt.create([tt].concat(this.CK), pt ? 0 : this.mainIndex + 1)
      }
      replaceRange(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          ht = this.CK.slice();
        return ht[pt] = tt, yt.create(ht, this.mainIndex)
      }
      toJSON() {
        return {
          CK: this.CK.map((tt => tt.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(tt) {
        if (!tt || !Array.isArray(tt.CK) || "number" != typeof tt.main || tt.main >= tt.CK.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new yt(tt.CK.map((tt => Zt.fromJSON(tt))), tt.main)
      }
      static single(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt;
        return new yt([yt.range(tt, pt)], 0)
      }
      static create(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == tt.length) throw new RangeError("A selection needs at least one range");
        for (let ht = 0, Lt = 0; Lt < tt.length; Lt++) {
          let Rt = tt[Lt];
          if (Rt.empty ? Rt.from <= ht : Rt.from < ht) return yt.normalized(tt.slice(), pt);
          ht = Rt.to
        }
        return new yt(tt, pt)
      }
      static cursor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ht = arguments.length > 2 ? arguments[2] : void 0,
          Lt = arguments.length > 3 ? arguments[3] : void 0;
        return Zt.create(tt, tt, (0 == pt ? 0 : pt < 0 ? 8 : 16) | (null == ht ? 7 : Math.min(6, ht)) | (null !== Lt && void 0 !== Lt ? Lt : 16777215) << 6)
      }
      static range(tt, pt, ht, Lt, Rt) {
        let At = (null !== ht && void 0 !== ht ? ht : 16777215) << 6 | (null == Lt ? 7 : Math.min(6, Lt));
        return Rt || tt == pt || (Rt = pt < tt ? 1 : -1), pt < tt ? Zt.create(pt, tt, 48 | At) : Zt.create(tt, pt, (Rt ? Rt < 0 ? 8 : 16 : 0) | At)
      }
      static normalized(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ht = tt[pt];
        tt.sort(((tt, pt) => tt.from - pt.from)), pt = tt.indexOf(ht);
        for (let Lt = 1; Lt < tt.length; Lt++) {
          let ht = tt[Lt],
            Rt = tt[Lt - 1];
          if (ht.empty ? ht.from <= Rt.to : ht.from < Rt.to) {
            let At = Rt.from,
              bt = Math.max(ht.to, Rt.to);
            Lt <= pt && pt--, tt.splice(--Lt, 2, ht.anchor > ht.head ? yt.range(bt, At) : yt.range(At, bt))
          }
        }
        return new yt(tt, pt)
      }
    }

    function Nt(tt, pt) {
      for (let ht of tt.CK)
        if (ht.to > pt) throw new RangeError("Selection points outside of document")
    }
    let wt = 0;
    class xt {
      constructor(tt, pt, ht, Lt, Rt) {
        this.combine = tt, this.compareInput = pt, this.compare = ht, this.isStatic = Lt, this.id = wt++, this.default = tt([]), this.extensions = "function" == typeof Rt ? Rt(this) : Rt
      }
      get reader() {
        return this
      }
      static define() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new xt(tt.combine || (tt => tt), tt.compareInput || ((tt, pt) => tt === pt), tt.compare || (tt.combine ? (tt, pt) => tt === pt : Ht), !!tt.static, tt.enables)
      }
      of(tt) {
        return new Vt([], this, 0, tt)
      }
      compute(tt, pt) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new Vt(tt, this, 1, pt)
      }
      computeN(tt, pt) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new Vt(tt, this, 2, pt)
      }
      from(tt, pt) {
        return pt || (pt = tt => tt), this.compute([tt], (ht => pt(ht.field(tt))))
      }
    }

    function Ht(tt, pt) {
      return tt == pt || tt.length == pt.length && tt.every(((tt, ht) => tt === pt[ht]))
    }
    class Vt {
      constructor(tt, pt, ht, Lt) {
        this.dependencies = tt, this.facet = pt, this.type = ht, this.value = Lt, this.id = wt++
      }
      dynamicSlot(tt) {
        var pt;
        let ht = this.value,
          Lt = this.facet.compareInput,
          Rt = this.id,
          At = tt[Rt] >> 1,
          bt = 2 == this.type,
          Ut = !1,
          Gt = !1,
          et = [];
        for (let kt of this.dependencies) "doc" == kt ? Ut = !0 : "selection" == kt ? Gt = !0 : 0 == (1 & (null !== (pt = tt[kt.id]) && void 0 !== pt ? pt : 1)) && et.push(tt[kt.id]);
        return {
          create: tt => (tt.values[At] = ht(tt), 1),
          update(tt, pt) {
            if (Ut && pt.docChanged || Gt && (pt.docChanged || pt.selection) || zt(tt, et)) {
              let pt = ht(tt);
              if (bt ? !ct(pt, tt.values[At], Lt) : !Lt(pt, tt.values[At])) return tt.values[At] = pt, 1
            }
            return 0
          },
          reconfigure: (tt, pt) => {
            let Ut, Gt = pt.config.address[Rt];
            if (null != Gt) {
              let Rt = mp(pt, Gt);
              if (this.dependencies.every((ht => ht instanceof xt ? pt.facet(ht) === tt.facet(ht) : !(ht instanceof Jt) || pt.field(ht, !1) == tt.field(ht, !1))) || (bt ? ct(Ut = ht(tt), Rt, Lt) : Lt(Ut = ht(tt), Rt))) return tt.values[At] = Rt, 0
            } else Ut = ht(tt);
            return tt.values[At] = Ut, 1
          }
        }
      }
    }

    function ct(tt, pt, ht) {
      if (tt.length != pt.length) return !1;
      for (let Lt = 0; Lt < tt.length; Lt++)
        if (!ht(tt[Lt], pt[Lt])) return !1;
      return !0
    }

    function zt(tt, pt) {
      let ht = !1;
      for (let Lt of pt) 1 & kp(tt, Lt) && (ht = !0);
      return ht
    }

    function Et(tt, pt, ht) {
      let Lt = ht.map((pt => tt[pt.id])),
        Rt = ht.map((tt => tt.type)),
        At = Lt.filter((tt => !(1 & tt))),
        bt = tt[pt.id] >> 1;

      function Ut(tt) {
        let ht = [];
        for (let pt = 0; pt < Lt.length; pt++) {
          let At = mp(tt, Lt[pt]);
          if (2 == Rt[pt])
            for (let tt of At) ht.push(tt);
          else ht.push(At)
        }
        return pt.combine(ht)
      }
      return {
        create(tt) {
          for (let pt of Lt) kp(tt, pt);
          return tt.values[bt] = Ut(tt), 1
        },
        update(tt, ht) {
          if (!zt(tt, At)) return 0;
          let Lt = Ut(tt);
          return pt.compare(Lt, tt.values[bt]) ? 0 : (tt.values[bt] = Lt, 1)
        },
        reconfigure(tt, Rt) {
          let At = zt(tt, Lt),
            Gt = Rt.config.facets[pt.id],
            et = Rt.facet(pt);
          if (Gt && !At && Ht(ht, Gt)) return tt.values[bt] = et, 0;
          let kt = Ut(tt);
          return pt.compare(kt, et) ? (tt.values[bt] = et, 0) : (tt.values[bt] = kt, 1)
        }
      }
    }
    const St = xt.define({
      static: !0
    });
    class Jt {
      constructor(tt, pt, ht, Lt, Rt) {
        this.id = tt, this.createF = pt, this.updateF = ht, this.compareF = Lt, this.spec = Rt, this.provides = void 0
      }
      static define(tt) {
        let pt = new Jt(wt++, tt.create, tt.update, tt.compare || ((tt, pt) => tt === pt), tt);
        return tt.provide && (pt.provides = tt.provide(pt)), pt
      }
      create(tt) {
        let pt = tt.facet(St).find((tt => tt.field == this));
        return ((null === pt || void 0 === pt ? void 0 : pt.create) || this.createF)(tt)
      }
      slot(tt) {
        let pt = tt[this.id] >> 1;
        return {
          create: tt => (tt.values[pt] = this.create(tt), 1),
          update: (tt, ht) => {
            let Lt = tt.values[pt],
              Rt = this.updateF(Lt, ht);
            return this.compareF(Lt, Rt) ? 0 : (tt.values[pt] = Rt, 1)
          },
          reconfigure: (tt, ht) => {
            let Lt, Rt = tt.facet(St),
              At = ht.facet(St);
            return (Lt = Rt.find((tt => tt.field == this))) && Lt != At.find((tt => tt.field == this)) ? (tt.values[pt] = Lt.create(tt), 1) : null != ht.config.address[this.id] ? (tt.values[pt] = ht.field(this), 0) : (tt.values[pt] = this.create(tt), 1)
          }
        }
      }
      init(tt) {
        return [this, St.of({
          field: this,
          create: tt
        })]
      }
      get extension() {
        return this
      }
    }
    const tp = 4,
      pp = 3,
      hp = 2,
      Lp = 1;

    function Rp(tt) {
      return pt => new bp(pt, tt)
    }
    const Ap = {
      highest: Rp(0),
      high: Rp(Lp),
      default: Rp(hp),
      low: Rp(pp),
      lowest: Rp(tp)
    };
    class bp {
      constructor(tt, pt) {
        this.inner = tt, this.prec = pt
      }
    }
    class Up {
      of(tt) {
        return new Gp(this, tt)
      }
      reconfigure(tt) {
        return Up.reconfigure.of({
          compartment: this,
          extension: tt
        })
      }
      get(tt) {
        return tt.config.compartments.get(this)
      }
    }
    class Gp {
      constructor(tt, pt) {
        this.compartment = tt, this.inner = pt
      }
    }
    class ep {
      constructor(tt, pt, ht, Lt, Rt, At) {
        for (this.base = tt, this.compartments = pt, this.dynamicSlots = ht, this.address = Lt, this.staticValues = Rt, this.facets = At, this.statusTemplate = []; this.statusTemplate.length < ht.length;) this.statusTemplate.push(0)
      }
      staticFacet(tt) {
        let pt = this.address[tt.id];
        return null == pt ? tt.default : this.staticValues[pt >> 1]
      }
      static resolve(tt, pt, ht) {
        let Lt = [],
          Rt = Object.create(null),
          At = new Map;
        for (let mt of function(tt, pt, ht) {
            let Lt = [
                [],
                [],
                [],
                [],
                []
              ],
              Rt = new Map;

            function At(tt, bt) {
              let Ut = Rt.get(tt);
              if (null != Ut) {
                if (Ut <= bt) return;
                let pt = Lt[Ut].indexOf(tt);
                pt > -1 && Lt[Ut].splice(pt, 1), tt instanceof Gp && ht.delete(tt.compartment)
              }
              if (Rt.set(tt, bt), Array.isArray(tt))
                for (let pt of tt) At(pt, bt);
              else if (tt instanceof Gp) {
                if (ht.has(tt.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let Lt = pt.get(tt.compartment) || tt.inner;
                ht.set(tt.compartment, Lt), At(Lt, bt)
              } else if (tt instanceof bp) At(tt.inner, tt.prec);
              else if (tt instanceof Jt) Lt[bt].push(tt), tt.provides && At(tt.provides, bt);
              else if (tt instanceof Vt) Lt[bt].push(tt), tt.facet.extensions && At(tt.facet.extensions, hp);
              else {
                let pt = tt.extension;
                if (!pt) throw new Error(`Unrecognized extension value in extension set (${tt}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                At(pt, bt)
              }
            }
            return At(tt, hp), Lt.reduce(((tt, pt) => tt.concat(pt)))
          }(tt, pt, At)) mt instanceof Jt ? Lt.push(mt) : (Rt[mt.facet.id] || (Rt[mt.facet.id] = [])).push(mt);
        let bt = Object.create(null),
          Ut = [],
          Gt = [];
        for (let mt of Lt) bt[mt.id] = Gt.length << 1, Gt.push((tt => mt.slot(tt)));
        let et = null === ht || void 0 === ht ? void 0 : ht.config.facets;
        for (let mt in Rt) {
          let tt = Rt[mt],
            pt = tt[0].facet,
            Lt = et && et[mt] || [];
          if (tt.every((tt => 0 == tt.type)))
            if (bt[pt.id] = Ut.length << 1 | 1, Ht(Lt, tt)) Ut.push(ht.facet(pt));
            else {
              let Lt = pt.combine(tt.map((tt => tt.value)));
              Ut.push(ht && pt.compare(Lt, ht.facet(pt)) ? ht.facet(pt) : Lt)
            }
          else {
            for (let pt of tt) 0 == pt.type ? (bt[pt.id] = Ut.length << 1 | 1, Ut.push(pt.value)) : (bt[pt.id] = Gt.length << 1, Gt.push((tt => pt.dynamicSlot(tt))));
            bt[pt.id] = Gt.length << 1, Gt.push((ht => Et(ht, pt, tt)))
          }
        }
        let kt = Gt.map((tt => tt(bt)));
        return new ep(tt, At, kt, bt, Ut, Rt)
      }
    }

    function kp(tt, pt) {
      if (1 & pt) return 2;
      let ht = pt >> 1,
        Lt = tt.status[ht];
      if (4 == Lt) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & Lt) return Lt;
      tt.status[ht] = 4;
      let Rt = tt.computeSlot(tt, tt.config.dynamicSlots[ht]);
      return tt.status[ht] = 2 | Rt
    }

    function mp(tt, pt) {
      return 1 & pt ? tt.config.staticValues[pt >> 1] : tt.values[pt >> 1]
    }
    const Tp = xt.define(),
      Op = xt.define({
        combine: tt => tt.some((tt => tt)),
        static: !0
      }),
      rp = xt.define({
        combine: tt => tt.length ? tt[0] : void 0,
        static: !0
      }),
      fp = xt.define(),
      Kp = xt.define(),
      ip = xt.define(),
      qp = xt.define({
        combine: tt => !!tt.length && tt[0]
      });
    class op {
      constructor(tt, pt) {
        this.type = tt, this.value = pt
      }
      static define() {
        return new Ip
      }
    }
    class Ip {
      of(tt) {
        return new op(this, tt)
      }
    }
    class Qp {
      constructor(tt) {
        this.map = tt
      }
      of(tt) {
        return new Yp(this, tt)
      }
    }
    class Yp {
      constructor(tt, pt) {
        this.type = tt, this.value = pt
      }
      map(tt) {
        let pt = this.type.map(this.value, tt);
        return void 0 === pt ? void 0 : pt == this.value ? this : new Yp(this.type, pt)
      }
      is(tt) {
        return this.type == tt
      }
      static define() {
        return new Qp((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (tt => tt))
      }
      static mapEffects(tt, pt) {
        if (!tt.length) return tt;
        let ht = [];
        for (let Lt of tt) {
          let tt = Lt.map(pt);
          tt && ht.push(tt)
        }
        return ht
      }
    }
    Yp.reconfigure = Yp.define(), Yp.appendConfig = Yp.define();
    class Bp {
      constructor(tt, pt, ht, Lt, Rt, At) {
        this.startState = tt, this.changes = pt, this.selection = ht, this.effects = Lt, this.annotations = Rt, this.scrollIntoView = At, this._doc = null, this._state = null, ht && Nt(ht, pt.newLength), Rt.some((tt => tt.type == Bp.time)) || (this.annotations = Rt.concat(Bp.time.of(Date.now())))
      }
      static create(tt, pt, ht, Lt, Rt, At) {
        return new Bp(tt, pt, ht, Lt, Rt, At)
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
        for (let pt of this.annotations)
          if (pt.type == tt) return pt.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(tt) {
        let pt = this.annotation(Bp.userEvent);
        return !(!pt || !(pt == tt || pt.length > tt.length && pt.slice(0, tt.length) == tt && "." == pt[tt.length]))
      }
    }

    function Dp(tt, pt) {
      let ht = [];
      for (let Lt = 0, Rt = 0;;) {
        let At, bt;
        if (Lt < tt.length && (Rt == pt.length || pt[Rt] >= tt[Lt])) At = tt[Lt++], bt = tt[Lt++];
        else {
          if (!(Rt < pt.length)) return ht;
          At = pt[Rt++], bt = pt[Rt++]
        }!ht.length || ht[ht.length - 1] < At ? ht.push(At, bt) : ht[ht.length - 1] < bt && (ht[ht.length - 1] = bt)
      }
    }

    function Mp(tt, pt, ht) {
      var Lt;
      let Rt, At, bt;
      return ht ? (Rt = pt.changes, At = Wt.empty(pt.changes.length), bt = tt.changes.compose(pt.changes)) : (Rt = pt.changes.map(tt.changes), At = tt.changes.mapDesc(pt.changes, !0), bt = tt.changes.compose(Rt)), {
        changes: bt,
        selection: pt.selection ? pt.selection.map(At) : null === (Lt = tt.selection) || void 0 === Lt ? void 0 : Lt.map(Rt),
        effects: Yp.mapEffects(tt.effects, Rt).concat(Yp.mapEffects(pt.effects, At)),
        annotations: tt.annotations.length ? tt.annotations.concat(pt.annotations) : pt.annotations,
        scrollIntoView: tt.scrollIntoView || pt.scrollIntoView
      }
    }

    function Cp(tt, pt, ht) {
      let Lt = pt.selection,
        Rt = Xp(pt.annotations);
      return pt.userEvent && (Rt = Rt.concat(Bp.userEvent.of(pt.userEvent))), {
        changes: pt.changes instanceof Wt ? pt.changes : Wt.of(pt.changes || [], ht, tt.facet(rp)),
        selection: Lt && (Lt instanceof yt ? Lt : yt.single(Lt.anchor, Lt.head)),
        effects: Xp(pt.effects),
        annotations: Rt,
        scrollIntoView: !!pt.scrollIntoView
      }
    }

    function jp(tt, pt, ht) {
      let Lt = Cp(tt, pt.length ? pt[0] : {}, tt.doc.length);
      pt.length && !1 === pt[0].filter && (ht = !1);
      for (let At = 1; At < pt.length; At++) {
        !1 === pt[At].filter && (ht = !1);
        let Rt = !!pt[At].sequential;
        Lt = Mp(Lt, Cp(tt, pt[At], Rt ? Lt.changes.newLength : tt.doc.length), Rt)
      }
      let Rt = Bp.create(tt, Lt.changes, Lt.selection, Lt.effects, Lt.annotations, Lt.scrollIntoView);
      return function(tt) {
        let pt = tt.startState,
          ht = pt.facet(ip),
          Lt = tt;
        for (let Rt = ht.length - 1; Rt >= 0; Rt--) {
          let At = ht[Rt](tt);
          At && Object.keys(At).length && (Lt = Mp(Lt, Cp(pt, At, tt.changes.newLength), !0))
        }
        return Lt == tt ? tt : Bp.create(pt, tt.changes, tt.selection, Lt.effects, Lt.annotations, Lt.scrollIntoView)
      }(ht ? function(tt) {
        let pt = tt.startState,
          ht = !0;
        for (let Rt of pt.facet(fp)) {
          let pt = Rt(tt);
          if (!1 === pt) {
            ht = !1;
            break
          }
          Array.isArray(pt) && (ht = !0 === ht ? pt : Dp(ht, pt))
        }
        if (!0 !== ht) {
          let Lt, Rt;
          if (!1 === ht) Rt = tt.changes.invertedDesc, Lt = Wt.empty(pt.doc.length);
          else {
            let pt = tt.changes.filter(ht);
            Lt = pt.changes, Rt = pt.filtered.mapDesc(pt.changes).invertedDesc
          }
          tt = Bp.create(pt, Lt, tt.selection && tt.selection.map(Rt), Yp.mapEffects(tt.effects, Rt), tt.annotations, tt.scrollIntoView)
        }
        let Lt = pt.facet(Kp);
        for (let Rt = Lt.length - 1; Rt >= 0; Rt--) {
          let ht = Lt[Rt](tt);
          tt = ht instanceof Bp ? ht : Array.isArray(ht) && 1 == ht.length && ht[0] instanceof Bp ? ht[0] : jp(pt, Xp(ht), !1)
        }
        return tt
      }(Rt) : Rt)
    }
    Bp.time = op.define(), Bp.userEvent = op.define(), Bp.addToHistory = op.define(), Bp.remote = op.define();
    const lp = [];

    function Xp(tt) {
      return null == tt ? lp : Array.isArray(tt) ? tt : [tt]
    }
    var sp = function(tt) {
      return tt[tt.Word = 0] = "Word", tt[tt.Space = 1] = "Space", tt[tt.Other = 2] = "Other", tt
    }(sp || (sp = {}));
    const dp = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let Wp;
    try {
      Wp = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (Rh) {}

    function Pp(tt) {
      return pt => {
        if (!/\S/.test(pt)) return sp.Space;
        if (function(tt) {
            if (Wp) return Wp.test(tt);
            for (let pt = 0; pt < tt.length; pt++) {
              let ht = tt[pt];
              if (/\w/.test(ht) || ht > "\x80" && (ht.toUpperCase() != ht.toLowerCase() || dp.test(ht))) return !0
            }
            return !1
          }(pt)) return sp.Word;
        for (let ht = 0; ht < tt.length; ht++)
          if (pt.indexOf(tt[ht]) > -1) return sp.Word;
        return sp.Other
      }
    }
    class gp {
      constructor(tt, pt, ht, Lt, Rt, At) {
        this.config = tt, this.doc = pt, this.selection = ht, this.values = Lt, this.status = tt.statusTemplate.slice(), this.computeSlot = Rt, At && (At._state = this);
        for (let bt = 0; bt < this.config.dynamicSlots.length; bt++) kp(this, bt << 1);
        this.computeSlot = null
      }
      field(tt) {
        let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          ht = this.config.address[tt.id];
        if (null != ht) return kp(this, ht), mp(this, ht);
        if (pt) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
        return jp(this, pt, !0)
      }
      applyTransaction(tt) {
        let pt, ht = this.config,
          {
            base: Lt,
            compartments: Rt
          } = ht;
        for (let bt of tt.effects) bt.is(Up.reconfigure) ? (ht && (Rt = new Map, ht.compartments.forEach(((tt, pt) => Rt.set(pt, tt))), ht = null), Rt.set(bt.value.compartment, bt.value.extension)) : bt.is(Yp.reconfigure) ? (ht = null, Lt = bt.value) : bt.is(Yp.appendConfig) && (ht = null, Lt = Xp(Lt).concat(bt.value));
        if (ht) pt = tt.startState.values.slice();
        else {
          ht = ep.resolve(Lt, Rt, this), pt = new gp(ht, this.doc, this.selection, ht.dynamicSlots.map((() => null)), ((tt, pt) => pt.reconfigure(tt, this)), null).values
        }
        let At = tt.startState.facet(Op) ? tt.newSelection : tt.newSelection.asSingle();
        new gp(ht, tt.newDoc, At, pt, ((pt, ht) => ht.update(pt, tt)), tt)
      }
      replaceSelection(tt) {
        return "string" == typeof tt && (tt = this.toText(tt)), this.changeByRange((pt => ({
          changes: {
            from: pt.from,
            to: pt.to,
            insert: tt
          },
          range: yt.cursor(pt.from + tt.length)
        })))
      }
      changeByRange(tt) {
        let pt = this.selection,
          ht = tt(pt.CK[0]),
          Lt = this.changes(ht.changes),
          Rt = [ht.range],
          At = Xp(ht.effects);
        for (let bt = 1; bt < pt.CK.length; bt++) {
          let ht = tt(pt.CK[bt]),
            Ut = this.changes(ht.changes),
            Gt = Ut.map(Lt);
          for (let tt = 0; tt < bt; tt++) Rt[tt] = Rt[tt].map(Gt);
          let et = Lt.mapDesc(Ut, !0);
          Rt.push(ht.range.map(et)), Lt = Lt.compose(Gt), At = Yp.mapEffects(At, Gt).concat(Yp.mapEffects(Xp(ht.effects), et))
        }
        return {
          changes: Lt,
          selection: yt.create(Rt, pt.mainIndex),
          effects: At
        }
      }
      changes() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return tt instanceof Wt ? tt : Wt.of(tt, this.doc.length, this.facet(gp.lineSeparator))
      }
      toText(tt) {
        return ft.of(tt.split(this.facet(gp.lineSeparator) || Xt))
      }
      sliceDoc() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(tt, pt, this.lineBreak)
      }
      facet(tt) {
        let pt = this.config.address[tt.id];
        return null == pt ? tt.default : (kp(this, pt), mp(this, pt))
      }
      toJSON(tt) {
        let pt = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (tt)
          for (let ht in tt) {
            let Lt = tt[ht];
            Lt instanceof Jt && null != this.config.address[Lt.id] && (pt[ht] = Lt.spec.toJSON(this.field(tt[ht]), this))
          }
        return pt
      }
      static fromJSON(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          ht = arguments.length > 2 ? arguments[2] : void 0;
        if (!tt || "string" != typeof tt.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let Lt = [];
        if (ht)
          for (let Rt in ht)
            if (Object.prototype.hasOwnProperty.call(tt, Rt)) {
              let pt = ht[Rt],
                At = tt[Rt];
              Lt.push(pt.init((tt => pt.spec.fromJSON(At, tt))))
            } return gp.create({
          doc: tt.doc,
          selection: yt.fromJSON(tt.selection),
          extensions: pt.extensions ? Lt.concat([pt.extensions]) : Lt
        })
      }
      static create() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          pt = ep.resolve(tt.extensions || [], new Map),
          ht = tt.doc instanceof ft ? tt.doc : ft.of((tt.doc || "").split(pt.staticFacet(gp.lineSeparator) || Xt)),
          Lt = tt.selection ? tt.selection instanceof yt ? tt.selection : yt.single(tt.selection.anchor, tt.selection.head) : yt.single(0);
        return Nt(Lt, ht.length), pt.staticFacet(Op) || (Lt = Lt.asSingle()), new gp(pt, ht, Lt, pt.dynamicSlots.map((() => null)), ((tt, pt) => pt.create(tt)), null)
      }
      get tabSize() {
        return this.facet(gp.tabSize)
      }
      get lineBreak() {
        return this.facet(gp.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(qp)
      }
      phrase(tt) {
        for (var pt = arguments.length, ht = new Array(pt > 1 ? pt - 1 : 0), Lt = 1; Lt < pt; Lt++) ht[Lt - 1] = arguments[Lt];
        for (let Rt of this.facet(gp.phrases))
          if (Object.prototype.hasOwnProperty.call(Rt, tt)) {
            tt = Rt[tt];
            break
          } return ht.length && (tt = tt.replace(/\$(\$|\d*)/g, ((tt, pt) => {
          if ("$" == pt) return "$";
          let Lt = +(pt || 1);
          return !Lt || Lt > ht.length ? tt : ht[Lt - 1]
        }))), tt
      }
      languageDataAt(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          Lt = [];
        for (let Rt of this.facet(Tp))
          for (let At of Rt(this, pt, ht)) Object.prototype.hasOwnProperty.call(At, tt) && Lt.push(At[tt]);
        return Lt
      }
      charCategorizer(tt) {
        let pt = this.languageDataAt("wordChars", tt);
        return Pp(pt.length ? pt[0] : "")
      }
      wordAt(tt) {
        let {
          text: pt,
          from: ht,
          length: Lt
        } = this.doc.lineAt(tt), Rt = this.charCategorizer(tt), At = tt - ht, bt = tt - ht;
        for (; At > 0;) {
          let tt = Mt(pt, At, !1);
          if (Rt(pt.slice(tt, At)) != sp.Word) break;
          At = tt
        }
        for (; bt < Lt;) {
          let tt = Mt(pt, bt);
          if (Rt(pt.slice(bt, tt)) != sp.Word) break;
          bt = tt
        }
        return At == bt ? null : yt.range(At + ht, bt + ht)
      }
    }

    function Fp(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        Lt = {};
      for (let Rt of tt)
        for (let tt of Object.keys(Rt)) {
          let pt = Rt[tt],
            At = Lt[tt];
          if (void 0 === At) Lt[tt] = pt;
          else if (At === pt || void 0 === pt);
          else {
            if (!Object.hasOwnProperty.call(ht, tt)) throw new Error("Config merge conflict for field " + tt);
            Lt[tt] = ht[tt](At, pt)
          }
        }
      for (let Rt in pt) void 0 === Lt[Rt] && (Lt[Rt] = pt[Rt]);
      return Lt
    }
    gp.allowMultipleSelections = Op, gp.tabSize = xt.define({
      combine: tt => tt.length ? tt[0] : 4
    }), gp.lineSeparator = rp, gp.readOnly = qp, gp.phrases = xt.define({
      compare(tt, pt) {
        let ht = Object.keys(tt),
          Lt = Object.keys(pt);
        return ht.length == Lt.length && ht.every((ht => tt[ht] == pt[ht]))
      }
    }), gp.languageData = Tp, gp.changeFilter = fp, gp.transactionFilter = Kp, gp.transactionExtender = ip, Up.reconfigure = Yp.define();
    class np {
      eq(tt) {
        return this == tt
      }
      range(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt;
        return Zp.create(tt, pt, this)
      }
    }

    function vp(tt, pt) {
      return tt == pt || tt.constructor == pt.constructor && tt.eq(pt)
    }
    np.prototype.startSide = np.prototype.endSide = 0, np.prototype.point = !1, np.prototype.mapMode = st.TrackDel;
    class Zp {
      constructor(tt, pt, ht) {
        this.from = tt, this.to = pt, this.value = ht
      }
      static create(tt, pt, ht) {
        return new Zp(tt, pt, ht)
      }
    }

    function yp(tt, pt) {
      return tt.from - pt.from || tt.value.startSide - pt.value.startSide
    }
    class Np {
      constructor(tt, pt, ht, Lt) {
        this.from = tt, this.to = pt, this.value = ht, this.bkt = Lt
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Rt = ht ? this.to : this.from;
        for (let At = Lt, bt = Rt.length;;) {
          if (At == bt) return At;
          let Lt = At + bt >> 1,
            Ut = Rt[Lt] - tt || (ht ? this.value[Lt].endSide : this.value[Lt].startSide) - pt;
          if (Lt == At) return Ut >= 0 ? At : bt;
          Ut >= 0 ? bt = Lt : At = Lt + 1
        }
      }
      between(tt, pt, ht, Lt) {
        for (let Rt = this.findIndex(pt, -1e9, !0), At = this.findIndex(ht, 1e9, !1, Rt); Rt < At; Rt++)
          if (!1 === Lt(this.from[Rt] + tt, this.to[Rt] + tt, this.value[Rt])) return !1
      }
      map(tt, pt) {
        let ht = [],
          Lt = [],
          Rt = [],
          At = -1,
          bt = -1;
        for (let Ut = 0; Ut < this.value.length; Ut++) {
          let Gt, et, kt = this.value[Ut],
            mt = this.from[Ut] + tt,
            Tt = this.to[Ut] + tt;
          if (mt == Tt) {
            let tt = pt.mapPos(mt, kt.startSide, kt.mapMode);
            if (null == tt) continue;
            if (Gt = et = tt, kt.startSide != kt.endSide && (et = pt.mapPos(mt, kt.endSide), et < Gt)) continue
          } else if (Gt = pt.mapPos(mt, kt.startSide), et = pt.mapPos(Tt, kt.endSide), Gt > et || Gt == et && kt.startSide > 0 && kt.endSide <= 0) continue;
          (et - Gt || kt.endSide - kt.startSide) < 0 || (At < 0 && (At = Gt), kt.point && (bt = Math.max(bt, et - Gt)), ht.push(kt), Lt.push(Gt - At), Rt.push(et - At))
        }
        return {
          mapped: ht.length ? new Np(Lt, Rt, ht, bt) : null,
          pos: At
        }
      }
    }
    class wp {
      constructor(tt, pt, ht, Lt) {
        this.chunkPos = tt, this.chunk = pt, this.nextLayer = ht, this.bkt = Lt
      }
      static create(tt, pt, ht, Lt) {
        return new wp(tt, pt, ht, Lt)
      }
      get length() {
        let tt = this.chunk.length - 1;
        return tt < 0 ? 0 : Math.max(this.chunkEnd(tt), this.nextLayer.length)
      }
      get size() {
        if (this.Cm) return 0;
        let tt = this.nextLayer.size;
        for (let pt of this.chunk) tt += pt.value.length;
        return tt
      }
      chunkEnd(tt) {
        return this.chunkPos[tt] + this.chunk[tt].length
      }
      update(tt) {
        let {
          add: pt = [],
          sort: ht = !1,
          filterFrom: Lt = 0,
          filterTo: Rt = this.length
        } = tt, At = tt.filter;
        if (0 == pt.length && !At) return this;
        if (ht && (pt = pt.slice().sort(yp)), this.Cm) return pt.length ? wp.of(pt) : this;
        let bt = new Vp(this, null, -1).goto(0),
          Ut = 0,
          Gt = [],
          et = new xp;
        for (; bt.value || Ut < pt.length;)
          if (Ut < pt.length && (bt.from - pt[Ut].from || bt.startSide - pt[Ut].value.startSide) >= 0) {
            let tt = pt[Ut++];
            et.addInner(tt.from, tt.to, tt.value) || Gt.push(tt)
          } else 1 == bt.rangeIndex && bt.chunkIndex < this.chunk.length && (Ut == pt.length || this.chunkEnd(bt.chunkIndex) < pt[Ut].from) && (!At || Lt > this.chunkEnd(bt.chunkIndex) || Rt < this.chunkPos[bt.chunkIndex]) && et.addChunk(this.chunkPos[bt.chunkIndex], this.chunk[bt.chunkIndex]) ? bt.nextChunk() : ((!At || Lt > bt.to || Rt < bt.from || At(bt.from, bt.to, bt.value)) && (et.addInner(bt.from, bt.to, bt.value) || Gt.push(Zp.create(bt.from, bt.to, bt.value))), bt.next());
        return et.finishInner(this.nextLayer.Cm && !Gt.length ? wp.empty : this.nextLayer.update({
          add: Gt,
          filter: At,
          filterFrom: Lt,
          filterTo: Rt
        }))
      }
      map(tt) {
        if (tt.empty || this.Cm) return this;
        let pt = [],
          ht = [],
          Lt = -1;
        for (let At = 0; At < this.chunk.length; At++) {
          let Rt = this.chunkPos[At],
            bt = this.chunk[At],
            Ut = tt.touchesRange(Rt, Rt + bt.length);
          if (!1 === Ut) Lt = Math.max(Lt, bt.bkt), pt.push(bt), ht.push(tt.mapPos(Rt));
          else if (!0 === Ut) {
            let {
              mapped: At,
              pos: Ut
            } = bt.map(Rt, tt);
            At && (Lt = Math.max(Lt, At.bkt), pt.push(At), ht.push(Ut))
          }
        }
        let Rt = this.nextLayer.map(tt);
        return 0 == pt.length ? Rt : new wp(ht, pt, Rt || wp.empty, Lt)
      }
      between(tt, pt, ht) {
        if (!this.Cm) {
          for (let Lt = 0; Lt < this.chunk.length; Lt++) {
            let Rt = this.chunkPos[Lt],
              At = this.chunk[Lt];
            if (pt >= Rt && tt <= Rt + At.length && !1 === At.between(Rt, tt - Rt, pt - Rt, ht)) return
          }
          this.nextLayer.between(tt, pt, ht)
        }
      }
      iter() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return cp.from([this]).goto(tt)
      }
      get Cm() {
        return this.nextLayer == this
      }
      static iter(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return cp.from(tt).goto(pt)
      }
      static compare(tt, pt, ht, Lt) {
        let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          At = tt.filter((tt => tt.bkt > 0 || !tt.Cm && tt.bkt >= Rt)),
          bt = pt.filter((tt => tt.bkt > 0 || !tt.Cm && tt.bkt >= Rt)),
          Ut = Hp(At, bt, ht),
          Gt = new ap(At, Ut, Rt),
          et = new ap(bt, Ut, Rt);
        ht.iterGaps(((tt, pt, ht) => Ep(Gt, tt, et, pt, ht, Lt))), ht.empty && 0 == ht.length && Ep(Gt, 0, et, 0, 0, Lt)
      }
      static eq(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Lt = arguments.length > 3 ? arguments[3] : void 0;
        null == Lt && (Lt = 999999999);
        let Rt = tt.filter((tt => !tt.Cm && pt.indexOf(tt) < 0)),
          At = pt.filter((pt => !pt.Cm && tt.indexOf(pt) < 0));
        if (Rt.length != At.length) return !1;
        if (!Rt.length) return !0;
        let bt = Hp(Rt, At),
          Ut = new ap(Rt, bt, 0).goto(ht),
          Gt = new ap(At, bt, 0).goto(ht);
        for (;;) {
          if (Ut.to != Gt.to || !Sp(Ut.active, Gt.active) || Ut.point && (!Gt.point || !vp(Ut.point, Gt.point))) return !1;
          if (Ut.to > Lt) return !0;
          Ut.next(), Gt.next()
        }
      }
      static spans(tt, pt, ht, Lt) {
        let Rt = new ap(tt, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(pt),
          At = pt,
          bt = Rt.openStart;
        for (;;) {
          let tt = Math.min(Rt.to, ht);
          if (Rt.point) {
            let ht = Rt.activeForPoint(Rt.to),
              Ut = Rt.pointFrom < pt ? ht.length + 1 : Rt.point.startSide < 0 ? ht.length : Math.min(ht.length, bt);
            Lt.point(At, tt, Rt.point, ht, Ut, Rt.pointRank), bt = Math.min(Rt.openEnd(tt), ht.length)
          } else tt > At && (Lt.span(At, tt, Rt.active, bt), bt = Rt.openEnd(tt));
          if (Rt.to > ht) return bt + (Rt.point && Rt.to > ht ? 1 : 0);
          At = Rt.to, Rt.next()
        }
      }
      static of (tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ht = new xp;
        for (let Lt of tt instanceof Zp ? [tt] : pt ? function(tt) {
            if (tt.length > 1)
              for (let pt = tt[0], ht = 1; ht < tt.length; ht++) {
                let Lt = tt[ht];
                if (yp(pt, Lt) > 0) return tt.slice().sort(yp);
                pt = Lt
              }
            return tt
          }(tt) : tt) ht.add(Lt.from, Lt.to, Lt.value);
        return ht.finish()
      }
      static join(tt) {
        if (!tt.length) return wp.empty;
        let pt = tt[tt.length - 1];
        for (let ht = tt.length - 2; ht >= 0; ht--)
          for (let Lt = tt[ht]; Lt != wp.empty; Lt = Lt.nextLayer) pt = new wp(Lt.chunkPos, Lt.chunk, pt, Math.max(Lt.bkt, pt.bkt));
        return pt
      }
    }
    wp.empty = new wp([], [], null, -1), wp.empty.nextLayer = wp.empty;
    class xp {
      finishChunk(tt) {
        this.chunks.push(new Np(this.from, this.to, this.value, this.bkt)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.bkt), this.bkt = -1, tt && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.bkt = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(tt, pt, ht) {
        this.addInner(tt, pt, ht) || (this.nextLayer || (this.nextLayer = new xp)).add(tt, pt, ht)
      }
      addInner(tt, pt, ht) {
        let Lt = tt - this.lastTo || ht.startSide - this.last.endSide;
        if (Lt <= 0 && (tt - this.lastFrom || ht.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(Lt < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = tt), this.from.push(tt - this.chunkStart), this.to.push(pt - this.chunkStart), this.last = ht, this.lastFrom = tt, this.lastTo = pt, this.value.push(ht), ht.point && (this.bkt = Math.max(this.bkt, pt - tt)), !0)
      }
      addChunk(tt, pt) {
        if ((tt - this.lastTo || pt.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, pt.bkt), this.chunks.push(pt), this.chunkPos.push(tt);
        let ht = pt.value.length - 1;
        return this.last = pt.value[ht], this.lastFrom = pt.from[ht] + tt, this.lastTo = pt.to[ht] + tt, !0
      }
      finish() {
        return this.finishInner(wp.empty)
      }
      finishInner(tt) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return tt;
        let pt = wp.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(tt) : tt, this.setMaxPoint);
        return this.from = null, pt
      }
    }

    function Hp(tt, pt, ht) {
      let Lt = new Map;
      for (let At of tt)
        for (let tt = 0; tt < At.chunk.length; tt++) At.chunk[tt].bkt <= 0 && Lt.set(At.chunk[tt], At.chunkPos[tt]);
      let Rt = new Set;
      for (let At of pt)
        for (let tt = 0; tt < At.chunk.length; tt++) {
          let pt = Lt.get(At.chunk[tt]);
          null == pt || (ht ? ht.mapPos(pt) : pt) != At.chunkPos[tt] || (null === ht || void 0 === ht ? void 0 : ht.touchesRange(pt, pt + At.chunk[tt].length)) || Rt.add(At.chunk[tt])
        }
      return Rt
    }
    class Vp {
      constructor(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = tt, this.skip = pt, this.Ukt = ht, this.rank = Lt
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(tt, pt, !1), this
      }
      gotoInner(tt, pt, ht) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let pt = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(pt) || this.layer.chunkEnd(this.chunkIndex) < tt || pt.bkt < this.Ukt)) break;
          this.chunkIndex++, ht = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let Lt = this.layer.chunk[this.chunkIndex].findIndex(tt - this.layer.chunkPos[this.chunkIndex], pt, !0);
          (!ht || this.rangeIndex < Lt) && this.setRangeIndex(Lt)
        }
        this.next()
      }
      forward(tt, pt) {
        (this.to - tt || this.endSide - pt) < 0 && this.gotoInner(tt, pt, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let tt = this.layer.chunkPos[this.chunkIndex],
              pt = this.layer.chunk[this.chunkIndex],
              ht = tt + pt.from[this.rangeIndex];
            if (this.from = ht, this.to = tt + pt.to[this.rangeIndex], this.value = pt.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.Ukt < 0 || this.value.point && this.to - this.from >= this.Ukt) break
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
    class cp {
      constructor(tt) {
        this.heap = tt
      }
      static from(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          Lt = [];
        for (let Rt = 0; Rt < tt.length; Rt++)
          for (let At = tt[Rt]; !At.Cm; At = At.nextLayer) At.bkt >= ht && Lt.push(new Vp(At, pt, ht, Rt));
        return 1 == Lt.length ? Lt[0] : new cp(Lt)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let ht of this.heap) ht.goto(tt, pt);
        for (let ht = this.heap.length >> 1; ht >= 0; ht--) zp(this.heap, ht);
        return this.next(), this
      }
      forward(tt, pt) {
        for (let ht of this.heap) ht.forward(tt, pt);
        for (let ht = this.heap.length >> 1; ht >= 0; ht--) zp(this.heap, ht);
        (this.to - tt || this.value.endSide - pt) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let tt = this.heap[0];
          this.from = tt.from, this.to = tt.to, this.value = tt.value, this.rank = tt.rank, tt.value && tt.next(), zp(this.heap, 0)
        }
      }
    }

    function zp(tt, pt) {
      for (let ht = tt[pt];;) {
        let Lt = 1 + (pt << 1);
        if (Lt >= tt.length) break;
        let Rt = tt[Lt];
        if (Lt + 1 < tt.length && Rt.compare(tt[Lt + 1]) >= 0 && (Rt = tt[Lt + 1], Lt++), ht.compare(Rt) < 0) break;
        tt[Lt] = ht, tt[pt] = Rt, pt = Lt
      }
    }
    class ap {
      constructor(tt, pt, ht) {
        this.Ukt = ht, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = cp.from(tt, pt, ht)
      }
      goto(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(tt, pt), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = tt, this.endSide = pt, this.openStart = -1, this.next(), this
      }
      forward(tt, pt) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - tt || this.active[this.minActive].endSide - pt) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(tt, pt)
      }
      removeActive(tt) {
        Jp(this.active, tt), Jp(this.activeTo, tt), Jp(this.activeRank, tt), this.minActive = ph(this.active, this.activeTo)
      }
      addActive(tt) {
        let pt = 0,
          {
            value: ht,
            to: Lt,
            rank: Rt
          } = this.cursor;
        for (; pt < this.activeRank.length && (Rt - this.activeRank[pt] || Lt - this.activeTo[pt]) > 0;) pt++;
        th(this.active, pt, ht), th(this.activeTo, pt, Lt), th(this.activeRank, pt, Rt), tt && th(tt, pt, this.cursor.from), this.minActive = ph(this.active, this.activeTo)
      }
      next() {
        let tt = this.to,
          pt = this.point;
        this.point = null;
        let ht = this.openStart < 0 ? [] : null;
        for (;;) {
          let Lt = this.minActive;
          if (Lt > -1 && (this.activeTo[Lt] - this.cursor.from || this.active[Lt].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[Lt] > tt) {
              this.to = this.activeTo[Lt], this.endSide = this.active[Lt].endSide;
              break
            }
            this.removeActive(Lt), ht && Jp(ht, Lt)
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
                if (!(pt && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = tt, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = tt.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(ht), this.cursor.next()
            }
          }
        }
        if (ht) {
          this.openStart = 0;
          for (let pt = ht.length - 1; pt >= 0 && ht[pt] < tt; pt--) this.openStart++
        }
      }
      activeForPoint(tt) {
        if (!this.active.length) return this.active;
        let pt = [];
        for (let ht = this.active.length - 1; ht >= 0 && !(this.activeRank[ht] < this.pointRank); ht--)(this.activeTo[ht] > tt || this.activeTo[ht] == tt && this.active[ht].endSide >= this.point.endSide) && pt.push(this.active[ht]);
        return pt.reverse()
      }
      openEnd(tt) {
        let pt = 0;
        for (let ht = this.activeTo.length - 1; ht >= 0 && this.activeTo[ht] > tt; ht--) pt++;
        return pt
      }
    }

    function Ep(tt, pt, ht, Lt, Rt, At) {
      tt.goto(pt), ht.goto(Lt);
      let bt = Lt + Rt,
        Ut = Lt,
        Gt = Lt - pt,
        et = !!At.boundChange;
      for (let kt = !1;;) {
        let pt = tt.to + Gt - ht.to,
          Lt = pt || tt.endSide - ht.endSide,
          Rt = Lt < 0 ? tt.to + Gt : ht.to,
          mt = Math.min(Rt, bt);
        if (tt.point || ht.point ? (tt.point && ht.point && vp(tt.point, ht.point) && Sp(tt.activeForPoint(tt.to), ht.activeForPoint(ht.to)) || At.comparePoint(Ut, mt, tt.point, ht.point), kt = !1) : (kt && At.boundChange(Ut), mt > Ut && !Sp(tt.active, ht.active) && At.compareRange(Ut, mt, tt.active, ht.active), et && mt < bt && (pt || tt.openEnd(Rt) != ht.openEnd(Rt)) && (kt = !0)), Rt > bt) break;
        Ut = Rt, Lt <= 0 && tt.next(), Lt >= 0 && ht.next()
      }
    }

    function Sp(tt, pt) {
      if (tt.length != pt.length) return !1;
      for (let ht = 0; ht < tt.length; ht++)
        if (tt[ht] != pt[ht] && !vp(tt[ht], pt[ht])) return !1;
      return !0
    }

    function Jp(tt, pt) {
      for (let ht = pt, Lt = tt.length - 1; ht < Lt; ht++) tt[ht] = tt[ht + 1];
      tt.pop()
    }

    function th(tt, pt, ht) {
      for (let Lt = tt.length - 1; Lt >= pt; Lt--) tt[Lt + 1] = tt[Lt];
      tt[pt] = ht
    }

    function ph(tt, pt) {
      let ht = -1,
        Lt = 1e9;
      for (let Rt = 0; Rt < pt.length; Rt++)(pt[Rt] - Lt || tt[Rt].endSide - tt[ht].endSide) < 0 && (ht = Rt, Lt = pt[Rt]);
      return ht
    }

    function hh(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tt.length,
        Lt = 0;
      for (let Rt = 0; Rt < ht && Rt < tt.length;) 9 == tt.charCodeAt(Rt) ? (Lt += pt - Lt % pt, Rt++) : (Lt++, Rt = Mt(tt, Rt));
      return Lt
    }

    function Lh(tt, pt, ht, Lt) {
      for (let Rt = 0, At = 0;;) {
        if (At >= pt) return Rt;
        if (Rt == tt.length) break;
        At += 9 == tt.charCodeAt(Rt) ? ht - At % ht : 1, Rt = Mt(tt, Rt)
      }
      return !0 === Lt ? -1 : tt.length
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);