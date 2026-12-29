export const id = 364;
export const ids = [364];
export const modules = {
  55367: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => ce,
      e: () => rk,
      ChangeSet: () => Mk,
      h: () => qe,
      j: () => Ik,
      n: () => je,
      o: () => Hk,
      s: () => bk,
      v: () => oe,
      z: () => Ie,
      w: () => te,
      B: () => ze,
      C: () => Ue,
      D: () => Fk,
      F: () => Jk,
      J: () => Re,
      N: () => fk,
      Q: () => ak,
      R: () => Le,
      S: () => eC,
      W: () => nk,
      X: () => CC,
      Y: () => Zk
    });
    let Xk = [],
      Sk = [];

    function Tk(kk) {
      if (kk < 768) return !1;
      for (let ek = 0, Ck = Xk.length;;) {
        let Tk = ek + Ck >> 1;
        if (kk < Xk[Tk]) Ck = Tk;
        else {
          if (!(kk >= Sk[Tk])) return !0;
          ek = Tk + 1
        }
        if (ek == Ck) return !1
      }
    }

    function wk(kk) {
      return kk >= 127462 && kk <= 127487
    }(() => {
      let kk = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((kk => kk ? parseInt(kk, 36) : 1));
      for (let ek = 0, Ck = 0; ek < kk.length; ek++)(ek % 2 ? Sk : Xk).push(Ck += kk[ek])
    })();
    const ik = 8205;

    function Gk(kk, ek) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Vk : Yk)(kk, ek, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function Vk(kk, ek, Ck) {
      if (ek == kk.length) return ek;
      ek && uk(kk.charCodeAt(ek)) && Kk(kk.charCodeAt(ek - 1)) && ek--;
      let Xk = dk(kk, ek);
      for (ek += Qk(Xk); ek < kk.length;) {
        let Sk = dk(kk, ek);
        if (Xk == ik || Sk == ik || Ck && Tk(Sk)) ek += Qk(Sk), Xk = Sk;
        else {
          if (!wk(Sk)) break;
          {
            let Ck = 0,
              Xk = ek - 2;
            for (; Xk >= 0 && wk(dk(kk, Xk));) Ck++, Xk -= 2;
            if (Ck % 2 == 0) break;
            ek += 2
          }
        }
      }
      return ek
    }

    function Yk(kk, ek, Ck) {
      for (; ek > 0;) {
        let Xk = Vk(kk, ek - 2, Ck);
        if (Xk < ek) return Xk;
        ek--
      }
      return 0
    }

    function dk(kk, ek) {
      let Ck = kk.charCodeAt(ek);
      if (!Kk(Ck) || ek + 1 == kk.length) return Ck;
      let Xk = kk.charCodeAt(ek + 1);
      return uk(Xk) ? Xk - 56320 + (Ck - 55296 << 10) + 65536 : Ck
    }

    function uk(kk) {
      return kk >= 56320 && kk < 57344
    }

    function Kk(kk) {
      return kk >= 55296 && kk < 56320
    }

    function Qk(kk) {
      return kk < 65536 ? 1 : 2
    }
    class Jk {
      lineAt(kk) {
        if (kk < 0 || kk > this.length) throw new RangeError(`Invalid position ${kk} in document of length ${this.length}`);
        return this.lineInner(kk, !1, 1, 0)
      }
      line(kk) {
        if (kk < 1 || kk > this.lines) throw new RangeError(`Invalid line number ${kk} in ${this.lines}-line document`);
        return this.lineInner(kk, !0, 1, 0)
      }
      replace(kk, ek, Ck) {
        [kk, ek] = pk(this, kk, ek);
        let Xk = [];
        return this.decompose(0, kk, Xk, 2), Ck.length && Ck.decompose(0, Ck.length, Xk, 3), this.decompose(ek, this.length, Xk, 1), xk.from(Xk, this.length - (ek - kk) + Ck.length)
      }
      append(kk) {
        return this.replace(this.length, this.length, kk)
      }
      slice(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [kk, ek] = pk(this, kk, ek);
        let Ck = [];
        return this.decompose(kk, ek, Ck, 0), xk.from(Ck, ek - kk)
      }
      eq(kk) {
        if (kk == this) return !0;
        if (kk.length != this.length || kk.lines != this.lines) return !1;
        let ek = this.scanIdentical(kk, 1),
          Ck = this.length - this.scanIdentical(kk, -1),
          Xk = new yk(this),
          Sk = new yk(kk);
        for (let Tk = ek, wk = ek;;) {
          if (Xk.next(Tk), Sk.next(Tk), Tk = 0, Xk.lineBreak != Sk.lineBreak || Xk.done != Sk.done || Xk.value != Sk.value) return !1;
          if (wk += Xk.value.length, Xk.done || wk >= Ck) return !0
        }
      }
      iter() {
        return new yk(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new Uk(this, kk, ek)
      }
      iterLines(kk, ek) {
        let Ck;
        if (null == kk) Ck = this.iter();
        else {
          null == ek && (ek = this.lines + 1);
          let Xk = this.line(kk).from;
          Ck = this.iterRange(Xk, Math.max(Xk, ek == this.lines + 1 ? this.length : ek <= 1 ? 0 : this.line(ek - 1).to))
        }
        return new Rk(Ck)
      }
      toString() {
        return this.sliceString(0)
      }
      toJSON() {
        let kk = [];
        return this.flatten(kk), kk
      }
      constructor() {}
      static of (kk) {
        if (0 == kk.length) throw new RangeError("A document must have at least one line");
        return 1 != kk.length || kk[0] ? kk.length <= 32 ? new Pk(kk) : xk.from(Pk.split(kk, [])) : Jk.empty
      }
    }
    class Pk extends Jk {
      constructor(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(kk) {
          let ek = -1;
          for (let Ck of kk) ek += Ck.length + 1;
          return ek
        }(kk);
        super(), this.text = kk, this.length = ek
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(kk, ek, Ck, Xk) {
        for (let Sk = 0;; Sk++) {
          let Tk = this.text[Sk],
            wk = Xk + Tk.length;
          if ((ek ? Ck : wk) >= kk) return new lk(Xk, wk, Ck, Tk);
          Xk = wk + 1, Ck++
        }
      }
      decompose(kk, ek, Ck, Xk) {
        let Sk = kk <= 0 && ek >= this.length ? this : new Pk(Ak(this.text, kk, ek), Math.min(ek, this.length) - Math.max(0, kk));
        if (1 & Xk) {
          let kk = Ck.pop(),
            ek = ck(Sk.text, kk.text.slice(), 0, Sk.length);
          if (ek.length <= 32) Ck.push(new Pk(ek, kk.length + Sk.length));
          else {
            let kk = ek.length >> 1;
            Ck.push(new Pk(ek.slice(0, kk)), new Pk(ek.slice(kk)))
          }
        } else Ck.push(Sk)
      }
      replace(kk, ek, Ck) {
        if (!(Ck instanceof Pk)) return super.replace(kk, ek, Ck);
        [kk, ek] = pk(this, kk, ek);
        let Xk = ck(this.text, ck(Ck.text, Ak(this.text, 0, kk)), ek),
          Sk = this.length + Ck.length - (ek - kk);
        return Xk.length <= 32 ? new Pk(Xk, Sk) : xk.from(Pk.split(Xk, []), Sk)
      }
      sliceString(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [kk, ek] = pk(this, kk, ek);
        let Xk = "";
        for (let Sk = 0, Tk = 0; Sk <= ek && Tk < this.text.length; Tk++) {
          let wk = this.text[Tk],
            ik = Sk + wk.length;
          Sk > kk && Tk && (Xk += Ck), kk < ik && ek > Sk && (Xk += wk.slice(Math.max(0, kk - Sk), ek - Sk)), Sk = ik + 1
        }
        return Xk
      }
      flatten(kk) {
        for (let ek of this.text) kk.push(ek)
      }
      scanIdentical() {
        return 0
      }
      static split(kk, ek) {
        let Ck = [],
          Xk = -1;
        for (let Sk of kk) Ck.push(Sk), Xk += Sk.length + 1, 32 == Ck.length && (ek.push(new Pk(Ck, Xk)), Ck = [], Xk = -1);
        return Xk > -1 && ek.push(new Pk(Ck, Xk)), ek
      }
    }
    class xk extends Jk {
      constructor(kk, ek) {
        super(), this.children = kk, this.length = ek, this.lines = 0;
        for (let Ck of kk) this.lines += Ck.lines
      }
      lineInner(kk, ek, Ck, Xk) {
        for (let Sk = 0;; Sk++) {
          let Tk = this.children[Sk],
            wk = Xk + Tk.length,
            ik = Ck + Tk.lines - 1;
          if ((ek ? ik : wk) >= kk) return Tk.lineInner(kk, ek, Ck, Xk);
          Xk = wk + 1, Ck = ik + 1
        }
      }
      decompose(kk, ek, Ck, Xk) {
        for (let Sk = 0, Tk = 0; Tk <= ek && Sk < this.children.length; Sk++) {
          let wk = this.children[Sk],
            ik = Tk + wk.length;
          if (kk <= ik && ek >= Tk) {
            let Sk = Xk & ((Tk <= kk ? 1 : 0) | (ik >= ek ? 2 : 0));
            Tk >= kk && ik <= ek && !Sk ? Ck.push(wk) : wk.decompose(kk - Tk, ek - Tk, Ck, Sk)
          }
          Tk = ik + 1
        }
      }
      replace(kk, ek, Ck) {
        if ([kk, ek] = pk(this, kk, ek), Ck.lines < this.lines)
          for (let Xk = 0, Sk = 0; Xk < this.children.length; Xk++) {
            let Tk = this.children[Xk],
              wk = Sk + Tk.length;
            if (kk >= Sk && ek <= wk) {
              let ik = Tk.replace(kk - Sk, ek - Sk, Ck),
                Gk = this.lines - Tk.lines + ik.lines;
              if (ik.lines < Gk >> 4 && ik.lines > Gk >> 6) {
                let Sk = this.children.slice();
                return Sk[Xk] = ik, new xk(Sk, this.length - (ek - kk) + Ck.length)
              }
              return super.replace(Sk, wk, ik)
            }
            Sk = wk + 1
          }
        return super.replace(kk, ek, Ck)
      }
      sliceString(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [kk, ek] = pk(this, kk, ek);
        let Xk = "";
        for (let Sk = 0, Tk = 0; Sk < this.children.length && Tk <= ek; Sk++) {
          let wk = this.children[Sk],
            ik = Tk + wk.length;
          Tk > kk && Sk && (Xk += Ck), kk < ik && ek > Tk && (Xk += wk.sliceString(kk - Tk, ek - Tk, Ck)), Tk = ik + 1
        }
        return Xk
      }
      flatten(kk) {
        for (let ek of this.children) ek.flatten(kk)
      }
      scanIdentical(kk, ek) {
        if (!(kk instanceof xk)) return 0;
        let Ck = 0,
          [Xk, Sk, Tk, wk] = ek > 0 ? [0, 0, this.children.length, kk.children.length] : [this.children.length - 1, kk.children.length - 1, -1, -1];
        for (;; Xk += ek, Sk += ek) {
          if (Xk == Tk || Sk == wk) return Ck;
          let ik = this.children[Xk],
            Gk = kk.children[Sk];
          if (ik != Gk) return Ck + ik.scanIdentical(Gk, ek);
          Ck += ik.length + 1
        }
      }
      static from(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk.reduce(((kk, ek) => kk + ek.length + 1), -1),
          Ck = 0;
        for (let uk of kk) Ck += uk.lines;
        if (Ck < 32) {
          let Ck = [];
          for (let ek of kk) ek.flatten(Ck);
          return new Pk(Ck, ek)
        }
        let Xk = Math.max(32, Ck >> 5),
          Sk = Xk << 1,
          Tk = Xk >> 1,
          wk = [],
          ik = 0,
          Gk = -1,
          Vk = [];

        function Yk(kk) {
          let ek;
          if (kk.lines > Sk && kk instanceof xk)
            for (let Ck of kk.children) Yk(Ck);
          else kk.lines > Tk && (ik > Tk || !ik) ? (dk(), wk.push(kk)) : kk instanceof Pk && ik && (ek = Vk[Vk.length - 1]) instanceof Pk && kk.lines + ek.lines <= 32 ? (ik += kk.lines, Gk += kk.length + 1, Vk[Vk.length - 1] = new Pk(ek.text.concat(kk.text), ek.length + 1 + kk.length)) : (ik + kk.lines > Xk && dk(), ik += kk.lines, Gk += kk.length + 1, Vk.push(kk))
        }

        function dk() {
          0 != ik && (wk.push(1 == Vk.length ? Vk[0] : xk.from(Vk, Gk)), Gk = -1, ik = Vk.length = 0)
        }
        for (let uk of kk) Yk(uk);
        return dk(), 1 == wk.length ? wk[0] : new xk(wk, ek)
      }
    }

    function ck(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let Sk = 0, Tk = 0, wk = !0; Tk < kk.length && Sk <= Xk; Tk++) {
        let ik = kk[Tk],
          Gk = Sk + ik.length;
        Gk >= Ck && (Gk > Xk && (ik = ik.slice(0, Xk - Sk)), Sk < Ck && (ik = ik.slice(Ck - Sk)), wk ? (ek[ek.length - 1] += ik, wk = !1) : ek.push(ik)), Sk = Gk + 1
      }
      return ek
    }

    function Ak(kk, ek, Ck) {
      return ck(kk, [""], ek, Ck)
    }
    Jk.empty = new Pk([""], 0);
    class yk {
      constructor(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = ek, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [kk], this.offsets = [ek > 0 ? 1 : (kk instanceof Pk ? kk.text.length : kk.children.length) << 1]
      }
      nextInner(kk, ek) {
        for (this.done = this.lineBreak = !1;;) {
          let Ck = this.nodes.length - 1,
            Xk = this.nodes[Ck],
            Sk = this.offsets[Ck],
            Tk = Sk >> 1,
            wk = Xk instanceof Pk ? Xk.text.length : Xk.children.length;
          if (Tk == (ek > 0 ? wk : 0)) {
            if (0 == Ck) return this.done = !0, this.value = "", this;
            ek > 0 && this.offsets[Ck - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & Sk) == (ek > 0 ? 0 : 1)) {
            if (this.offsets[Ck] += ek, 0 == kk) return this.lineBreak = !0, this.value = "\n", this;
            kk--
          } else if (Xk instanceof Pk) {
            let Sk = Xk.text[Tk + (ek < 0 ? -1 : 0)];
            if (this.offsets[Ck] += ek, Sk.length > Math.max(0, kk)) return this.value = 0 == kk ? Sk : ek > 0 ? Sk.slice(kk) : Sk.slice(0, Sk.length - kk), this;
            kk -= Sk.length
          } else {
            let Sk = Xk.children[Tk + (ek < 0 ? -1 : 0)];
            kk > Sk.length ? (kk -= Sk.length, this.offsets[Ck] += ek) : (ek < 0 && this.offsets[Ck]--, this.nodes.push(Sk), this.offsets.push(ek > 0 ? 1 : (Sk instanceof Pk ? Sk.text.length : Sk.children.length) << 1))
          }
        }
      }
      next() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return kk < 0 && (this.nextInner(-kk, -this.dir), kk = this.value.length), this.nextInner(kk, this.dir)
      }
    }
    class Uk {
      constructor(kk, ek, Ck) {
        this.value = "", this.done = !1, this.cursor = new yk(kk, ek > Ck ? -1 : 1), this.pos = ek > Ck ? kk.length : 0, this.from = Math.min(ek, Ck), this.to = Math.max(ek, Ck)
      }
      nextInner(kk, ek) {
        if (ek < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        kk += Math.max(0, ek < 0 ? this.pos - this.to : this.from - this.pos);
        let Ck = ek < 0 ? this.pos - this.from : this.to - this.pos;
        kk > Ck && (kk = Ck), Ck -= kk;
        let {
          value: Xk
        } = this.cursor.next(kk);
        return this.pos += (Xk.length + kk) * ek, this.value = Xk.length <= Ck ? Xk : ek < 0 ? Xk.slice(Xk.length - Ck) : Xk.slice(0, Ck), this.done = !this.value, this
      }
      next() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return kk < 0 ? kk = Math.max(kk, this.from - this.pos) : kk > 0 && (kk = Math.min(kk, this.to - this.pos)), this.nextInner(kk, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class Rk {
      constructor(kk) {
        this.inner = kk, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: ek,
            lineBreak: Ck,
            value: Xk
          } = this.inner.next(kk);
        return ek && this.afterBreak ? (this.value = "", this.afterBreak = !1) : ek ? (this.done = !0, this.value = "") : Ck ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = Xk, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (Jk.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, yk.prototype[Symbol.iterator] = Uk.prototype[Symbol.iterator] = Rk.prototype[Symbol.iterator] = function() {
      return this
    });
    class lk {
      constructor(kk, ek, Ck, Xk) {
        this.from = kk, this.to = ek, this.number = Ck, this.text = Xk
      }
      get length() {
        return this.to - this.from
      }
    }

    function pk(kk, ek, Ck) {
      return [ek = Math.max(0, Math.min(kk.length, ek)), Math.max(ek, Math.min(kk.length, Ck))]
    }

    function nk(kk, ek) {
      return Gk(kk, ek, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function fk(kk, ek) {
      let Ck = kk.charCodeAt(ek);
      if (!((Xk = Ck) >= 55296 && Xk < 56320) || ek + 1 == kk.length) return Ck;
      var Xk;
      let Sk = kk.charCodeAt(ek + 1);
      return function(kk) {
        return kk >= 56320 && kk < 57344
      }(Sk) ? Sk - 56320 + (Ck - 55296 << 10) + 65536 : Ck
    }

    function Zk(kk) {
      return kk <= 65535 ? String.fromCharCode(kk) : (kk -= 65536, String.fromCharCode(55296 + (kk >> 10), 56320 + (1023 & kk)))
    }

    function ak(kk) {
      return kk < 65536 ? 1 : 2
    }
    const qk = /\r\n?|\n/;
    var bk = function(kk) {
      return kk[kk.Simple = 0] = "Simple", kk[kk.TrackDel = 1] = "TrackDel", kk[kk.TrackBefore = 2] = "TrackBefore", kk[kk.TrackAfter = 3] = "TrackAfter", kk
    }(bk || (bk = {}));
    class rk {
      constructor(kk) {
        this.sections = kk
      }
      get length() {
        let kk = 0;
        for (let ek = 0; ek < this.sections.length; ek += 2) kk += this.sections[ek];
        return kk
      }
      get newLength() {
        let kk = 0;
        for (let ek = 0; ek < this.sections.length; ek += 2) {
          let Ck = this.sections[ek + 1];
          kk += Ck < 0 ? this.sections[ek] : Ck
        }
        return kk
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(kk) {
        for (let ek = 0, Ck = 0, Xk = 0; ek < this.sections.length;) {
          let Sk = this.sections[ek++],
            Tk = this.sections[ek++];
          Tk < 0 ? (kk(Ck, Xk, Sk), Xk += Sk) : Xk += Tk, Ck += Sk
        }
      }
      iterChangedRanges(kk) {
        zk(this, kk, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let kk = [];
        for (let ek = 0; ek < this.sections.length;) {
          let Ck = this.sections[ek++],
            Xk = this.sections[ek++];
          Xk < 0 ? kk.push(Ck, Xk) : kk.push(Xk, Ck)
        }
        return new rk(kk)
      }
      composeDesc(kk) {
        return this.empty ? kk : kk.empty ? this : Dk(this, kk)
      }
      mapDesc(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return kk.empty ? this : hk(this, kk, ek)
      }
      mapPos(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bk.Simple,
          Xk = 0,
          Sk = 0;
        for (let Tk = 0; Tk < this.sections.length;) {
          let wk = this.sections[Tk++],
            ik = this.sections[Tk++],
            Gk = Xk + wk;
          if (ik < 0) {
            if (Gk > kk) return Sk + (kk - Xk);
            Sk += wk
          } else {
            if (Ck != bk.Simple && Gk >= kk && (Ck == bk.TrackDel && Xk < kk && Gk > kk || Ck == bk.TrackBefore && Xk < kk || Ck == bk.TrackAfter && Gk > kk)) return null;
            if (Gk > kk || Gk == kk && ek < 0 && !wk) return kk == Xk || ek < 0 ? Sk : Sk + ik;
            Sk += ik
          }
          Xk = Gk
        }
        if (kk > Xk) throw new RangeError(`Position ${kk} is out of range for changeset of length ${Xk}`);
        return Sk
      }
      touchesRange(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk;
        for (let Ck = 0, Xk = 0; Ck < this.sections.length && Xk <= ek;) {
          let Sk = Xk + this.sections[Ck++];
          if (this.sections[Ck++] >= 0 && Xk <= ek && Sk >= kk) return !(Xk < kk && Sk > ek) || "cover";
          Xk = Sk
        }
        return !1
      }
      toString() {
        let kk = "";
        for (let ek = 0; ek < this.sections.length;) {
          let Ck = this.sections[ek++],
            Xk = this.sections[ek++];
          kk += (kk ? " " : "") + Ck + (Xk >= 0 ? ":" + Xk : "")
        }
        return kk
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(kk) {
        if (!Array.isArray(kk) || kk.length % 2 || kk.some((kk => "number" != typeof kk))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new rk(kk)
      }
      static create(kk) {
        return new rk(kk)
      }
    }
    class Mk extends rk {
      constructor(kk, ek) {
        super(kk), this.inserted = ek
      }
      apply(kk) {
        if (this.length != kk.length) throw new RangeError("Applying change set to a document with the wrong length");
        return zk(this, ((ek, Ck, Xk, Sk, Tk) => kk = kk.replace(Xk, Xk + (Ck - ek), Tk)), !1), kk
      }
      mapDesc(kk) {
        return hk(this, kk, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(kk) {
        let ek = this.sections.slice(),
          Ck = [];
        for (let Xk = 0, Sk = 0; Xk < ek.length; Xk += 2) {
          let Tk = ek[Xk],
            wk = ek[Xk + 1];
          if (wk >= 0) {
            ek[Xk] = wk, ek[Xk + 1] = Tk;
            let ik = Xk >> 1;
            for (; Ck.length < ik;) Ck.push(Jk.empty);
            Ck.push(Tk ? kk.slice(Sk, Sk + Tk) : Jk.empty)
          }
          Sk += Tk
        }
        return new Mk(ek, Ck)
      }
      compose(kk) {
        return this.empty ? kk : kk.empty ? this : Dk(this, kk, !0)
      }
      map(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return kk.empty ? this : hk(this, kk, ek, !0)
      }
      iterChanges(kk) {
        zk(this, kk, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return rk.create(this.sections)
      }
      filter(kk) {
        let ek = [],
          Ck = [],
          Xk = [],
          Sk = new Ek(this);
        kk: for (let Tk = 0, wk = 0;;) {
          let ik = Tk == kk.length ? 1e9 : kk[Tk++];
          for (; wk < ik || wk == ik && 0 == Sk.len;) {
            if (Sk.done) break kk;
            let kk = Math.min(Sk.len, ik - wk);
            jk(Xk, kk, -1);
            let Tk = -1 == Sk.ins ? -1 : 0 == Sk.off ? Sk.ins : 0;
            jk(ek, kk, Tk), Tk > 0 && Lk(Ck, ek, Sk.text), Sk.forward(kk), wk += kk
          }
          let Gk = kk[Tk++];
          for (; wk < Gk;) {
            if (Sk.done) break kk;
            let kk = Math.min(Sk.len, Gk - wk);
            jk(ek, kk, -1), jk(Xk, kk, -1 == Sk.ins ? -1 : 0 == Sk.off ? Sk.ins : 0), Sk.forward(kk), wk += kk
          }
        }
        return {
          changes: new Mk(ek, Ck),
          filtered: rk.create(Xk)
        }
      }
      toJSON() {
        let kk = [];
        for (let ek = 0; ek < this.sections.length; ek += 2) {
          let Ck = this.sections[ek],
            Xk = this.sections[ek + 1];
          Xk < 0 ? kk.push(Ck) : 0 == Xk ? kk.push([Ck]) : kk.push([Ck].concat(this.inserted[ek >> 1].toJSON()))
        }
        return kk
      }
      static of (kk, ek, Ck) {
        let Xk = [],
          Sk = [],
          Tk = 0,
          wk = null;

        function ik() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !Xk.length) return;
          Tk < ek && jk(Xk, ek - Tk, -1);
          let kk = new Mk(Xk, Sk);
          wk = wk ? wk.compose(kk.map(wk)) : kk, Xk = [], Sk = [], Tk = 0
        }
        return function kk(Gk) {
          if (Array.isArray(Gk))
            for (let ek of Gk) kk(ek);
          else if (Gk instanceof Mk) {
            if (Gk.length != ek) throw new RangeError(`Mismatched change set length (got ${Gk.length}, expected ${ek})`);
            ik(), wk = wk ? wk.compose(Gk.map(wk)) : Gk
          } else {
            let {
              from: kk,
              to: wk = kk,
              insert: Vk
            } = Gk;
            if (kk > wk || kk < 0 || wk > ek) throw new RangeError(`Invalid change range ${kk} to ${wk} (in doc of length ${ek})`);
            let Yk = Vk ? "string" == typeof Vk ? Jk.of(Vk.split(Ck || qk)) : Vk : Jk.empty,
              dk = Yk.length;
            if (kk == wk && 0 == dk) return;
            kk < Tk && ik(), kk > Tk && jk(Xk, kk - Tk, -1), jk(Xk, wk - kk, dk), Lk(Sk, Xk, Yk), Tk = wk
          }
        }(kk), ik(!wk), wk
      }
      static empty(kk) {
        return new Mk(kk ? [kk, -1] : [], [])
      }
      static fromJSON(kk) {
        if (!Array.isArray(kk)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let ek = [],
          Ck = [];
        for (let Xk = 0; Xk < kk.length; Xk++) {
          let Sk = kk[Xk];
          if ("number" == typeof Sk) ek.push(Sk, -1);
          else {
            if (!Array.isArray(Sk) || "number" != typeof Sk[0] || Sk.some(((kk, ek) => ek && "string" != typeof kk))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == Sk.length) ek.push(Sk[0], 0);
            else {
              for (; Ck.length < Xk;) Ck.push(Jk.empty);
              Ck[Xk] = Jk.of(Sk.slice(1)), ek.push(Sk[0], Ck[Xk].length)
            }
          }
        }
        return new Mk(ek, Ck)
      }
      static createSet(kk, ek) {
        return new Mk(kk, ek)
      }
    }

    function jk(kk, ek, Ck) {
      let Xk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == ek && Ck <= 0) return;
      let Sk = kk.length - 2;
      Sk >= 0 && Ck <= 0 && Ck == kk[Sk + 1] ? kk[Sk] += ek : Sk >= 0 && 0 == ek && 0 == kk[Sk] ? kk[Sk + 1] += Ck : Xk ? (kk[Sk] += ek, kk[Sk + 1] += Ck) : kk.push(ek, Ck)
    }

    function Lk(kk, ek, Ck) {
      if (0 == Ck.length) return;
      let Xk = ek.length - 2 >> 1;
      if (Xk < kk.length) kk[kk.length - 1] = kk[kk.length - 1].append(Ck);
      else {
        for (; kk.length < Xk;) kk.push(Jk.empty);
        kk.push(Ck)
      }
    }

    function zk(kk, ek, Ck) {
      let Xk = kk.inserted;
      for (let Sk = 0, Tk = 0, wk = 0; wk < kk.sections.length;) {
        let ik = kk.sections[wk++],
          Gk = kk.sections[wk++];
        if (Gk < 0) Sk += ik, Tk += ik;
        else {
          let Vk = Sk,
            Yk = Tk,
            dk = Jk.empty;
          for (; Vk += ik, Yk += Gk, Gk && Xk && (dk = dk.append(Xk[wk - 2 >> 1])), !(Ck || wk == kk.sections.length || kk.sections[wk + 1] < 0);) ik = kk.sections[wk++], Gk = kk.sections[wk++];
          ek(Sk, Vk, Tk, Yk, dk), Sk = Vk, Tk = Yk
        }
      }
    }

    function hk(kk, ek, Ck) {
      let Xk = [],
        Sk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        Tk = new Ek(kk),
        wk = new Ek(ek),
        ik = 0;
      for (let Gk = -1;;) {
        if (++ik > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (Tk.done && wk.len || wk.done && Tk.len) throw new Error("Mismatched change set lengths");
        if (-1 == Tk.ins && -1 == wk.ins) {
          let kk = Math.min(Tk.len, wk.len);
          jk(Xk, kk, -1), Tk.forward(kk), wk.forward(kk)
        } else if (wk.ins >= 0 && (Tk.ins < 0 || Gk == Tk.i || 0 == Tk.off && (wk.len < Tk.len || wk.len == Tk.len && !Ck))) {
          let kk = wk.len;
          for (jk(Xk, wk.ins, -1); kk;) {
            if (++ik > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let ek = Math.min(Tk.len, kk);
            Tk.ins >= 0 && Gk < Tk.i && Tk.len <= ek && (jk(Xk, 0, Tk.ins), Sk && Lk(Sk, Xk, Tk.text), Gk = Tk.i), Tk.forward(ek), kk -= ek
          }
          wk.next()
        } else {
          if (!(Tk.ins >= 0)) {
            if (Tk.done && wk.done) return Sk ? Mk.createSet(Xk, Sk) : rk.create(Xk);
            throw new Error("Mismatched change set lengths")
          } {
            let kk = 0,
              ek = Tk.len;
            for (; ek;) {
              if (++ik > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == wk.ins) {
                let Ck = Math.min(ek, wk.len);
                kk += Ck, ek -= Ck, wk.forward(Ck)
              } else {
                if (!(0 == wk.ins && wk.len < ek)) break;
                ek -= wk.len, wk.next()
              }
            }
            jk(Xk, kk, Gk < Tk.i ? Tk.ins : 0), Sk && Gk < Tk.i && Lk(Sk, Xk, Tk.text), Gk = Tk.i, Tk.forward(Tk.len - ek)
          }
        }
      }
    }

    function Dk(kk, ek) {
      let Ck = [],
        Xk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        Sk = new Ek(kk),
        Tk = new Ek(ek),
        wk = 0;
      for (let ik = !1;;) {
        if (++wk > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (Sk.done && Tk.done) return Xk ? Mk.createSet(Ck, Xk) : rk.create(Ck);
        if (0 == Sk.ins) jk(Ck, Sk.len, 0, ik), Sk.next();
        else if (0 != Tk.len || Tk.done) {
          if (Sk.done || Tk.done) throw new Error("Mismatched change set lengths");
          {
            let kk = Math.min(Sk.len2, Tk.len),
              ek = Ck.length;
            if (-1 == Sk.ins) {
              let ek = -1 == Tk.ins ? -1 : Tk.off ? 0 : Tk.ins;
              jk(Ck, kk, ek, ik), Xk && ek && Lk(Xk, Ck, Tk.text)
            } else - 1 == Tk.ins ? (jk(Ck, Sk.off ? 0 : Sk.len, kk, ik), Xk && Lk(Xk, Ck, Sk.textBit(kk))) : (jk(Ck, Sk.off ? 0 : Sk.len, Tk.off ? 0 : Tk.ins, ik), Xk && !Tk.off && Lk(Xk, Ck, Tk.text));
            ik = (Sk.ins > kk || Tk.ins >= 0 && Tk.len > kk) && (ik || Ck.length > ek), Sk.forward2(kk), Tk.forward(kk)
          }
        } else jk(Ck, 0, Tk.ins, ik), Xk && Lk(Xk, Ck, Tk.text), Tk.next()
      }
    }
    class Ek {
      constructor(kk) {
        this.set = kk, this.i = 0, this.next()
      }
      next() {
        let {
          sections: kk
        } = this.set;
        this.i < kk.length ? (this.len = kk[this.i++], this.ins = kk[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
      }
      get done() {
        return -2 == this.ins
      }
      get len2() {
        return this.ins < 0 ? this.len : this.ins
      }
      get text() {
        let {
          inserted: kk
        } = this.set, ek = this.i - 2 >> 1;
        return ek >= kk.length ? Jk.empty : kk[ek]
      }
      textBit(kk) {
        let {
          inserted: ek
        } = this.set, Ck = this.i - 2 >> 1;
        return Ck >= ek.length && !kk ? Jk.empty : ek[Ck].slice(this.off, null == kk ? void 0 : this.off + kk)
      }
      forward(kk) {
        kk == this.len ? this.next() : (this.len -= kk, this.off += kk)
      }
      forward2(kk) {
        -1 == this.ins ? this.forward(kk) : kk == this.ins ? this.next() : (this.ins -= kk, this.off += kk)
      }
    }
    class sk {
      constructor(kk, ek, Ck) {
        this.from = kk, this.to = ek, this.flags = Ck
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
        let kk = 7 & this.flags;
        return 7 == kk ? null : kk
      }
      get goalColumn() {
        let kk = this.flags >> 6;
        return 16777215 == kk ? void 0 : kk
      }
      map(kk) {
        let ek, Ck, Xk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? ek = Ck = kk.mapPos(this.from, Xk) : (ek = kk.mapPos(this.from, 1), Ck = kk.mapPos(this.to, -1)), ek == this.from && Ck == this.to ? this : new sk(ek, Ck, this.flags)
      }
      extend(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk,
          Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (kk <= this.anchor && ek >= this.anchor) return Ik.range(kk, ek, void 0, void 0, Ck);
        let Xk = Math.abs(kk - this.anchor) > Math.abs(ek - this.anchor) ? kk : ek;
        return Ik.range(this.anchor, Xk, void 0, void 0, Ck)
      }
      eq(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == kk.anchor && this.head == kk.head && this.goalColumn == kk.goalColumn && (!ek || !this.empty || this.assoc == kk.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(kk) {
        if (!kk || "number" != typeof kk.anchor || "number" != typeof kk.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return Ik.range(kk.anchor, kk.head)
      }
      static create(kk, ek, Ck) {
        return new sk(kk, ek, Ck)
      }
    }
    class Ik {
      constructor(kk, ek) {
        this.Ld = kk, this.mainIndex = ek
      }
      map(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return kk.empty ? this : Ik.create(this.Ld.map((Ck => Ck.map(kk, ek))), this.mainIndex)
      }
      eq(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.Ld.length != kk.Ld.length || this.mainIndex != kk.mainIndex) return !1;
        for (let Ck = 0; Ck < this.Ld.length; Ck++)
          if (!this.Ld[Ck].eq(kk.Ld[Ck], ek)) return !1;
        return !0
      }
      get main() {
        return this.Ld[this.mainIndex]
      }
      asSingle() {
        return 1 == this.Ld.length ? this : new Ik([this.main], 0)
      }
      addRange(kk) {
        let ek = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return Ik.create([kk].concat(this.Ld), ek ? 0 : this.mainIndex + 1)
      }
      replaceRange(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          Ck = this.Ld.slice();
        return Ck[ek] = kk, Ik.create(Ck, this.mainIndex)
      }
      toJSON() {
        return {
          Ld: this.Ld.map((kk => kk.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(kk) {
        if (!kk || !Array.isArray(kk.Ld) || "number" != typeof kk.main || kk.main >= kk.Ld.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new Ik(kk.Ld.map((kk => sk.fromJSON(kk))), kk.main)
      }
      static single(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk;
        return new Ik([Ik.range(kk, ek)], 0)
      }
      static create(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == kk.length) throw new RangeError("A selection needs at least one range");
        for (let Ck = 0, Xk = 0; Xk < kk.length; Xk++) {
          let Sk = kk[Xk];
          if (Sk.empty ? Sk.from <= Ck : Sk.from < Ck) return Ik.normalized(kk.slice(), ek);
          Ck = Sk.to
        }
        return new Ik(kk, ek)
      }
      static cursor(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ck = arguments.length > 2 ? arguments[2] : void 0,
          Xk = arguments.length > 3 ? arguments[3] : void 0;
        return sk.create(kk, kk, (0 == ek ? 0 : ek < 0 ? 8 : 16) | (null == Ck ? 7 : Math.min(6, Ck)) | (null !== Xk && void 0 !== Xk ? Xk : 16777215) << 6)
      }
      static range(kk, ek, Ck, Xk, Sk) {
        let Tk = (null !== Ck && void 0 !== Ck ? Ck : 16777215) << 6 | (null == Xk ? 7 : Math.min(6, Xk));
        return Sk || kk == ek || (Sk = ek < kk ? 1 : -1), ek < kk ? sk.create(ek, kk, 48 | Tk) : sk.create(kk, ek, (Sk ? Sk < 0 ? 8 : 16 : 0) | Tk)
      }
      static normalized(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ck = kk[ek];
        kk.sort(((kk, ek) => kk.from - ek.from)), ek = kk.indexOf(Ck);
        for (let Xk = 1; Xk < kk.length; Xk++) {
          let Ck = kk[Xk],
            Sk = kk[Xk - 1];
          if (Ck.empty ? Ck.from <= Sk.to : Ck.from < Sk.to) {
            let Tk = Sk.from,
              wk = Math.max(Ck.to, Sk.to);
            Xk <= ek && ek--, kk.splice(--Xk, 2, Ck.anchor > Ck.head ? Ik.range(wk, Tk) : Ik.range(Tk, wk))
          }
        }
        return new Ik(kk, ek)
      }
    }

    function tk(kk, ek) {
      for (let Ck of kk.Ld)
        if (Ck.to > ek) throw new RangeError("Selection points outside of document")
    }
    let Wk = 0;
    class Hk {
      constructor(kk, ek, Ck, Xk, Sk) {
        this.combine = kk, this.compareInput = ek, this.compare = Ck, this.isStatic = Xk, this.id = Wk++, this.default = kk([]), this.extensions = "function" == typeof Sk ? Sk(this) : Sk
      }
      get reader() {
        return this
      }
      static define() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new Hk(kk.combine || (kk => kk), kk.compareInput || ((kk, ek) => kk === ek), kk.compare || (kk.combine ? (kk, ek) => kk === ek : vk), !!kk.static, kk.enables)
      }
      of(kk) {
        return new mk([], this, 0, kk)
      }
      compute(kk, ek) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new mk(kk, this, 1, ek)
      }
      computeN(kk, ek) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new mk(kk, this, 2, ek)
      }
      from(kk, ek) {
        return ek || (ek = kk => kk), this.compute([kk], (Ck => ek(Ck.field(kk))))
      }
    }

    function vk(kk, ek) {
      return kk == ek || kk.length == ek.length && kk.every(((kk, Ck) => kk === ek[Ck]))
    }
    class mk {
      constructor(kk, ek, Ck, Xk) {
        this.dependencies = kk, this.facet = ek, this.type = Ck, this.value = Xk, this.id = Wk++
      }
      dynamicSlot(kk) {
        var ek;
        let Ck = this.value,
          Xk = this.facet.compareInput,
          Sk = this.id,
          Tk = kk[Sk] >> 1,
          wk = 2 == this.type,
          ik = !1,
          Gk = !1,
          Vk = [];
        for (let Yk of this.dependencies) "doc" == Yk ? ik = !0 : "selection" == Yk ? Gk = !0 : 0 == (1 & (null !== (ek = kk[Yk.id]) && void 0 !== ek ? ek : 1)) && Vk.push(kk[Yk.id]);
        return {
          create: kk => (kk.values[Tk] = Ck(kk), 1),
          update(kk, ek) {
            if (ik && ek.docChanged || Gk && (ek.docChanged || ek.selection) || gk(kk, Vk)) {
              let ek = Ck(kk);
              if (wk ? !Ok(ek, kk.values[Tk], Xk) : !Xk(ek, kk.values[Tk])) return kk.values[Tk] = ek, 1
            }
            return 0
          },
          reconfigure: (kk, ek) => {
            let ik, Gk = ek.config.address[Sk];
            if (null != Gk) {
              let Sk = Ye(ek, Gk);
              if (this.dependencies.every((Ck => Ck instanceof Hk ? ek.facet(Ck) === kk.facet(Ck) : !(Ck instanceof Fk) || ek.field(Ck, !1) == kk.field(Ck, !1))) || (wk ? Ok(ik = Ck(kk), Sk, Xk) : Xk(ik = Ck(kk), Sk))) return kk.values[Tk] = Sk, 0
            } else ik = Ck(kk);
            return kk.values[Tk] = ik, 1
          }
        }
      }
    }

    function Ok(kk, ek, Ck) {
      if (kk.length != ek.length) return !1;
      for (let Xk = 0; Xk < kk.length; Xk++)
        if (!Ck(kk[Xk], ek[Xk])) return !1;
      return !0
    }

    function gk(kk, ek) {
      let Ck = !1;
      for (let Xk of ek) 1 & Ve(kk, Xk) && (Ck = !0);
      return Ck
    }

    function Nk(kk, ek, Ck) {
      let Xk = Ck.map((ek => kk[ek.id])),
        Sk = Ck.map((kk => kk.type)),
        Tk = Xk.filter((kk => !(1 & kk))),
        wk = kk[ek.id] >> 1;

      function ik(kk) {
        let Ck = [];
        for (let ek = 0; ek < Xk.length; ek++) {
          let Tk = Ye(kk, Xk[ek]);
          if (2 == Sk[ek])
            for (let kk of Tk) Ck.push(kk);
          else Ck.push(Tk)
        }
        return ek.combine(Ck)
      }
      return {
        create(kk) {
          for (let ek of Xk) Ve(kk, ek);
          return kk.values[wk] = ik(kk), 1
        },
        update(kk, Ck) {
          if (!gk(kk, Tk)) return 0;
          let Xk = ik(kk);
          return ek.compare(Xk, kk.values[wk]) ? 0 : (kk.values[wk] = Xk, 1)
        },
        reconfigure(kk, Sk) {
          let Tk = gk(kk, Xk),
            Gk = Sk.config.facets[ek.id],
            Vk = Sk.facet(ek);
          if (Gk && !Tk && vk(Ck, Gk)) return kk.values[wk] = Vk, 0;
          let Yk = ik(kk);
          return ek.compare(Yk, Vk) ? (kk.values[wk] = Vk, 0) : (kk.values[wk] = Yk, 1)
        }
      }
    }
    const Bk = Hk.define({
      static: !0
    });
    class Fk {
      constructor(kk, ek, Ck, Xk, Sk) {
        this.id = kk, this.createF = ek, this.updateF = Ck, this.compareF = Xk, this.spec = Sk, this.provides = void 0
      }
      static define(kk) {
        let ek = new Fk(Wk++, kk.create, kk.update, kk.compare || ((kk, ek) => kk === ek), kk);
        return kk.provide && (ek.provides = kk.provide(ek)), ek
      }
      create(kk) {
        let ek = kk.facet(Bk).find((kk => kk.field == this));
        return ((null === ek || void 0 === ek ? void 0 : ek.create) || this.createF)(kk)
      }
      slot(kk) {
        let ek = kk[this.id] >> 1;
        return {
          create: kk => (kk.values[ek] = this.create(kk), 1),
          update: (kk, Ck) => {
            let Xk = kk.values[ek],
              Sk = this.updateF(Xk, Ck);
            return this.compareF(Xk, Sk) ? 0 : (kk.values[ek] = Sk, 1)
          },
          reconfigure: (kk, Ck) => {
            let Xk, Sk = kk.facet(Bk),
              Tk = Ck.facet(Bk);
            return (Xk = Sk.find((kk => kk.field == this))) && Xk != Tk.find((kk => kk.field == this)) ? (kk.values[ek] = Xk.create(kk), 1) : null != Ck.config.address[this.id] ? (kk.values[ek] = Ck.field(this), 0) : (kk.values[ek] = this.create(kk), 1)
          }
        }
      }
      init(kk) {
        return [this, Bk.of({
          field: this,
          create: kk
        })]
      }
      get extension() {
        return this
      }
    }
    const ke = 4,
      ee = 3,
      Ce = 2,
      Xe = 1;

    function Se(kk) {
      return ek => new Te(ek, kk)
    }
    const oe = {
      highest: Se(0),
      high: Se(Xe),
      default: Se(Ce),
      low: Se(ee),
      lowest: Se(ke)
    };
    class Te {
      constructor(kk, ek) {
        this.inner = kk, this.prec = ek
      }
    }
    class we {
      of(kk) {
        return new ie(this, kk)
      }
      reconfigure(kk) {
        return we.reconfigure.of({
          compartment: this,
          extension: kk
        })
      }
      get(kk) {
        return kk.config.compartments.get(this)
      }
    }
    class ie {
      constructor(kk, ek) {
        this.compartment = kk, this.inner = ek
      }
    }
    class Ge {
      constructor(kk, ek, Ck, Xk, Sk, Tk) {
        for (this.base = kk, this.compartments = ek, this.dynamicSlots = Ck, this.address = Xk, this.staticValues = Sk, this.facets = Tk, this.statusTemplate = []; this.statusTemplate.length < Ck.length;) this.statusTemplate.push(0)
      }
      staticFacet(kk) {
        let ek = this.address[kk.id];
        return null == ek ? kk.default : this.staticValues[ek >> 1]
      }
      static resolve(kk, ek, Ck) {
        let Xk = [],
          Sk = Object.create(null),
          Tk = new Map;
        for (let dk of function(kk, ek, Ck) {
            let Xk = [
                [],
                [],
                [],
                [],
                []
              ],
              Sk = new Map;

            function Tk(kk, wk) {
              let ik = Sk.get(kk);
              if (null != ik) {
                if (ik <= wk) return;
                let ek = Xk[ik].indexOf(kk);
                ek > -1 && Xk[ik].splice(ek, 1), kk instanceof ie && Ck.delete(kk.compartment)
              }
              if (Sk.set(kk, wk), Array.isArray(kk))
                for (let ek of kk) Tk(ek, wk);
              else if (kk instanceof ie) {
                if (Ck.has(kk.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let Xk = ek.get(kk.compartment) || kk.inner;
                Ck.set(kk.compartment, Xk), Tk(Xk, wk)
              } else if (kk instanceof Te) Tk(kk.inner, kk.prec);
              else if (kk instanceof Fk) Xk[wk].push(kk), kk.provides && Tk(kk.provides, wk);
              else if (kk instanceof mk) Xk[wk].push(kk), kk.facet.extensions && Tk(kk.facet.extensions, Ce);
              else {
                let ek = kk.extension;
                if (!ek) throw new Error(`Unrecognized extension value in extension set (${kk}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                Tk(ek, wk)
              }
            }
            return Tk(kk, Ce), Xk.reduce(((kk, ek) => kk.concat(ek)))
          }(kk, ek, Tk)) dk instanceof Fk ? Xk.push(dk) : (Sk[dk.facet.id] || (Sk[dk.facet.id] = [])).push(dk);
        let wk = Object.create(null),
          ik = [],
          Gk = [];
        for (let dk of Xk) wk[dk.id] = Gk.length << 1, Gk.push((kk => dk.slot(kk)));
        let Vk = null === Ck || void 0 === Ck ? void 0 : Ck.config.facets;
        for (let dk in Sk) {
          let kk = Sk[dk],
            ek = kk[0].facet,
            Xk = Vk && Vk[dk] || [];
          if (kk.every((kk => 0 == kk.type)))
            if (wk[ek.id] = ik.length << 1 | 1, vk(Xk, kk)) ik.push(Ck.facet(ek));
            else {
              let Xk = ek.combine(kk.map((kk => kk.value)));
              ik.push(Ck && ek.compare(Xk, Ck.facet(ek)) ? Ck.facet(ek) : Xk)
            }
          else {
            for (let ek of kk) 0 == ek.type ? (wk[ek.id] = ik.length << 1 | 1, ik.push(ek.value)) : (wk[ek.id] = Gk.length << 1, Gk.push((kk => ek.dynamicSlot(kk))));
            wk[ek.id] = Gk.length << 1, Gk.push((Ck => Nk(Ck, ek, kk)))
          }
        }
        let Yk = Gk.map((kk => kk(wk)));
        return new Ge(kk, Tk, Yk, wk, ik, Sk)
      }
    }

    function Ve(kk, ek) {
      if (1 & ek) return 2;
      let Ck = ek >> 1,
        Xk = kk.status[Ck];
      if (4 == Xk) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & Xk) return Xk;
      kk.status[Ck] = 4;
      let Sk = kk.computeSlot(kk, kk.config.dynamicSlots[Ck]);
      return kk.status[Ck] = 2 | Sk
    }

    function Ye(kk, ek) {
      return 1 & ek ? kk.config.staticValues[ek >> 1] : kk.values[ek >> 1]
    }
    const de = Hk.define(),
      ue = Hk.define({
        combine: kk => kk.some((kk => kk)),
        static: !0
      }),
      Ke = Hk.define({
        combine: kk => kk.length ? kk[0] : void 0,
        static: !0
      }),
      Qe = Hk.define(),
      Je = Hk.define(),
      Pe = Hk.define(),
      xe = Hk.define({
        combine: kk => !!kk.length && kk[0]
      });
    class ce {
      constructor(kk, ek) {
        this.type = kk, this.value = ek
      }
      static define() {
        return new Ae
      }
    }
    class Ae {
      of(kk) {
        return new ce(this, kk)
      }
    }
    class ye {
      constructor(kk) {
        this.map = kk
      }
      of(kk) {
        return new Ue(this, kk)
      }
    }
    class Ue {
      constructor(kk, ek) {
        this.type = kk, this.value = ek
      }
      map(kk) {
        let ek = this.type.map(this.value, kk);
        return void 0 === ek ? void 0 : ek == this.value ? this : new Ue(this.type, ek)
      }
      is(kk) {
        return this.type == kk
      }
      static define() {
        return new ye((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (kk => kk))
      }
      static mapEffects(kk, ek) {
        if (!kk.length) return kk;
        let Ck = [];
        for (let Xk of kk) {
          let kk = Xk.map(ek);
          kk && Ck.push(kk)
        }
        return Ck
      }
    }
    Ue.reconfigure = Ue.define(), Ue.appendConfig = Ue.define();
    class Re {
      constructor(kk, ek, Ck, Xk, Sk, Tk) {
        this.startState = kk, this.changes = ek, this.selection = Ck, this.effects = Xk, this.annotations = Sk, this.scrollIntoView = Tk, this._doc = null, this._state = null, Ck && tk(Ck, ek.newLength), Sk.some((kk => kk.type == Re.time)) || (this.annotations = Sk.concat(Re.time.of(Date.now())))
      }
      static create(kk, ek, Ck, Xk, Sk, Tk) {
        return new Re(kk, ek, Ck, Xk, Sk, Tk)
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
      annotation(kk) {
        for (let ek of this.annotations)
          if (ek.type == kk) return ek.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(kk) {
        let ek = this.annotation(Re.userEvent);
        return !(!ek || !(ek == kk || ek.length > kk.length && ek.slice(0, kk.length) == kk && "." == ek[kk.length]))
      }
    }

    function le(kk, ek) {
      let Ck = [];
      for (let Xk = 0, Sk = 0;;) {
        let Tk, wk;
        if (Xk < kk.length && (Sk == ek.length || ek[Sk] >= kk[Xk])) Tk = kk[Xk++], wk = kk[Xk++];
        else {
          if (!(Sk < ek.length)) return Ck;
          Tk = ek[Sk++], wk = ek[Sk++]
        }!Ck.length || Ck[Ck.length - 1] < Tk ? Ck.push(Tk, wk) : Ck[Ck.length - 1] < wk && (Ck[Ck.length - 1] = wk)
      }
    }

    function pe(kk, ek, Ck) {
      var Xk;
      let Sk, Tk, wk;
      return Ck ? (Sk = ek.changes, Tk = Mk.empty(ek.changes.length), wk = kk.changes.compose(ek.changes)) : (Sk = ek.changes.map(kk.changes), Tk = kk.changes.mapDesc(ek.changes, !0), wk = kk.changes.compose(Sk)), {
        changes: wk,
        selection: ek.selection ? ek.selection.map(Tk) : null === (Xk = kk.selection) || void 0 === Xk ? void 0 : Xk.map(Sk),
        effects: Ue.mapEffects(kk.effects, Sk).concat(Ue.mapEffects(ek.effects, Tk)),
        annotations: kk.annotations.length ? kk.annotations.concat(ek.annotations) : ek.annotations,
        scrollIntoView: kk.scrollIntoView || ek.scrollIntoView
      }
    }

    function ne(kk, ek, Ck) {
      let Xk = ek.selection,
        Sk = ae(ek.annotations);
      return ek.userEvent && (Sk = Sk.concat(Re.userEvent.of(ek.userEvent))), {
        changes: ek.changes instanceof Mk ? ek.changes : Mk.of(ek.changes || [], Ck, kk.facet(Ke)),
        selection: Xk && (Xk instanceof Ik ? Xk : Ik.single(Xk.anchor, Xk.head)),
        effects: ae(ek.effects),
        annotations: Sk,
        scrollIntoView: !!ek.scrollIntoView
      }
    }

    function fe(kk, ek, Ck) {
      let Xk = ne(kk, ek.length ? ek[0] : {}, kk.doc.length);
      ek.length && !1 === ek[0].filter && (Ck = !1);
      for (let Tk = 1; Tk < ek.length; Tk++) {
        !1 === ek[Tk].filter && (Ck = !1);
        let Sk = !!ek[Tk].sequential;
        Xk = pe(Xk, ne(kk, ek[Tk], Sk ? Xk.changes.newLength : kk.doc.length), Sk)
      }
      let Sk = Re.create(kk, Xk.changes, Xk.selection, Xk.effects, Xk.annotations, Xk.scrollIntoView);
      return function(kk) {
        let ek = kk.startState,
          Ck = ek.facet(Pe),
          Xk = kk;
        for (let Sk = Ck.length - 1; Sk >= 0; Sk--) {
          let Tk = Ck[Sk](kk);
          Tk && Object.keys(Tk).length && (Xk = pe(Xk, ne(ek, Tk, kk.changes.newLength), !0))
        }
        return Xk == kk ? kk : Re.create(ek, kk.changes, kk.selection, Xk.effects, Xk.annotations, Xk.scrollIntoView)
      }(Ck ? function(kk) {
        let ek = kk.startState,
          Ck = !0;
        for (let Sk of ek.facet(Qe)) {
          let ek = Sk(kk);
          if (!1 === ek) {
            Ck = !1;
            break
          }
          Array.isArray(ek) && (Ck = !0 === Ck ? ek : le(Ck, ek))
        }
        if (!0 !== Ck) {
          let Xk, Sk;
          if (!1 === Ck) Sk = kk.changes.invertedDesc, Xk = Mk.empty(ek.doc.length);
          else {
            let ek = kk.changes.filter(Ck);
            Xk = ek.changes, Sk = ek.filtered.mapDesc(ek.changes).invertedDesc
          }
          kk = Re.create(ek, Xk, kk.selection && kk.selection.map(Sk), Ue.mapEffects(kk.effects, Sk), kk.annotations, kk.scrollIntoView)
        }
        let Xk = ek.facet(Je);
        for (let Sk = Xk.length - 1; Sk >= 0; Sk--) {
          let Ck = Xk[Sk](kk);
          kk = Ck instanceof Re ? Ck : Array.isArray(Ck) && 1 == Ck.length && Ck[0] instanceof Re ? Ck[0] : fe(ek, ae(Ck), !1)
        }
        return kk
      }(Sk) : Sk)
    }
    Re.time = ce.define(), Re.userEvent = ce.define(), Re.addToHistory = ce.define(), Re.remote = ce.define();
    const Ze = [];

    function ae(kk) {
      return null == kk ? Ze : Array.isArray(kk) ? kk : [kk]
    }
    var qe = function(kk) {
      return kk[kk.Word = 0] = "Word", kk[kk.Space = 1] = "Space", kk[kk.Other = 2] = "Other", kk
    }(qe || (qe = {}));
    const be = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let re;
    try {
      re = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (XC) {}

    function Me(kk) {
      return ek => {
        if (!/\S/.test(ek)) return qe.Space;
        if (function(kk) {
            if (re) return re.test(kk);
            for (let ek = 0; ek < kk.length; ek++) {
              let Ck = kk[ek];
              if (/\w/.test(Ck) || Ck > "\x80" && (Ck.toUpperCase() != Ck.toLowerCase() || be.test(Ck))) return !0
            }
            return !1
          }(ek)) return qe.Word;
        for (let Ck = 0; Ck < kk.length; Ck++)
          if (ek.indexOf(kk[Ck]) > -1) return qe.Word;
        return qe.Other
      }
    }
    class je {
      constructor(kk, ek, Ck, Xk, Sk, Tk) {
        this.config = kk, this.doc = ek, this.selection = Ck, this.values = Xk, this.status = kk.statusTemplate.slice(), this.computeSlot = Sk, Tk && (Tk._state = this);
        for (let wk = 0; wk < this.config.dynamicSlots.length; wk++) Ve(this, wk << 1);
        this.computeSlot = null
      }
      field(kk) {
        let ek = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Ck = this.config.address[kk.id];
        if (null != Ck) return Ve(this, Ck), Ye(this, Ck);
        if (ek) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
        return fe(this, ek, !0)
      }
      applyTransaction(kk) {
        let ek, Ck = this.config,
          {
            base: Xk,
            compartments: Sk
          } = Ck;
        for (let wk of kk.effects) wk.is(we.reconfigure) ? (Ck && (Sk = new Map, Ck.compartments.forEach(((kk, ek) => Sk.set(ek, kk))), Ck = null), Sk.set(wk.value.compartment, wk.value.extension)) : wk.is(Ue.reconfigure) ? (Ck = null, Xk = wk.value) : wk.is(Ue.appendConfig) && (Ck = null, Xk = ae(Xk).concat(wk.value));
        if (Ck) ek = kk.startState.values.slice();
        else {
          Ck = Ge.resolve(Xk, Sk, this), ek = new je(Ck, this.doc, this.selection, Ck.dynamicSlots.map((() => null)), ((kk, ek) => ek.reconfigure(kk, this)), null).values
        }
        let Tk = kk.startState.facet(ue) ? kk.newSelection : kk.newSelection.asSingle();
        new je(Ck, kk.newDoc, Tk, ek, ((ek, Ck) => Ck.update(ek, kk)), kk)
      }
      replaceSelection(kk) {
        return "string" == typeof kk && (kk = this.toText(kk)), this.changeByRange((ek => ({
          changes: {
            from: ek.from,
            to: ek.to,
            insert: kk
          },
          range: Ik.cursor(ek.from + kk.length)
        })))
      }
      changeByRange(kk) {
        let ek = this.selection,
          Ck = kk(ek.Ld[0]),
          Xk = this.changes(Ck.changes),
          Sk = [Ck.range],
          Tk = ae(Ck.effects);
        for (let wk = 1; wk < ek.Ld.length; wk++) {
          let Ck = kk(ek.Ld[wk]),
            ik = this.changes(Ck.changes),
            Gk = ik.map(Xk);
          for (let kk = 0; kk < wk; kk++) Sk[kk] = Sk[kk].map(Gk);
          let Vk = Xk.mapDesc(ik, !0);
          Sk.push(Ck.range.map(Vk)), Xk = Xk.compose(Gk), Tk = Ue.mapEffects(Tk, Gk).concat(Ue.mapEffects(ae(Ck.effects), Vk))
        }
        return {
          changes: Xk,
          selection: Ik.create(Sk, ek.mainIndex),
          effects: Tk
        }
      }
      changes() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return kk instanceof Mk ? kk : Mk.of(kk, this.doc.length, this.facet(je.lineSeparator))
      }
      toText(kk) {
        return Jk.of(kk.split(this.facet(je.lineSeparator) || qk))
      }
      sliceDoc() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(kk, ek, this.lineBreak)
      }
      facet(kk) {
        let ek = this.config.address[kk.id];
        return null == ek ? kk.default : (Ve(this, ek), Ye(this, ek))
      }
      toJSON(kk) {
        let ek = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (kk)
          for (let Ck in kk) {
            let Xk = kk[Ck];
            Xk instanceof Fk && null != this.config.address[Xk.id] && (ek[Ck] = Xk.spec.toJSON(this.field(kk[Ck]), this))
          }
        return ek
      }
      static fromJSON(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Ck = arguments.length > 2 ? arguments[2] : void 0;
        if (!kk || "string" != typeof kk.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let Xk = [];
        if (Ck)
          for (let Sk in Ck)
            if (Object.prototype.hasOwnProperty.call(kk, Sk)) {
              let ek = Ck[Sk],
                Tk = kk[Sk];
              Xk.push(ek.init((kk => ek.spec.fromJSON(Tk, kk))))
            } return je.create({
          doc: kk.doc,
          selection: Ik.fromJSON(kk.selection),
          extensions: ek.extensions ? Xk.concat([ek.extensions]) : Xk
        })
      }
      static create() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          ek = Ge.resolve(kk.extensions || [], new Map),
          Ck = kk.doc instanceof Jk ? kk.doc : Jk.of((kk.doc || "").split(ek.staticFacet(je.lineSeparator) || qk)),
          Xk = kk.selection ? kk.selection instanceof Ik ? kk.selection : Ik.single(kk.selection.anchor, kk.selection.head) : Ik.single(0);
        return tk(Xk, Ck.length), ek.staticFacet(ue) || (Xk = Xk.asSingle()), new je(ek, Ck, Xk, ek.dynamicSlots.map((() => null)), ((kk, ek) => ek.create(kk)), null)
      }
      get tabSize() {
        return this.facet(je.tabSize)
      }
      get lineBreak() {
        return this.facet(je.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(xe)
      }
      phrase(kk) {
        for (var ek = arguments.length, Ck = new Array(ek > 1 ? ek - 1 : 0), Xk = 1; Xk < ek; Xk++) Ck[Xk - 1] = arguments[Xk];
        for (let Sk of this.facet(je.phrases))
          if (Object.prototype.hasOwnProperty.call(Sk, kk)) {
            kk = Sk[kk];
            break
          } return Ck.length && (kk = kk.replace(/\$(\$|\d*)/g, ((kk, ek) => {
          if ("$" == ek) return "$";
          let Xk = +(ek || 1);
          return !Xk || Xk > Ck.length ? kk : Ck[Xk - 1]
        }))), kk
      }
      languageDataAt(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          Xk = [];
        for (let Sk of this.facet(de))
          for (let Tk of Sk(this, ek, Ck)) Object.prototype.hasOwnProperty.call(Tk, kk) && Xk.push(Tk[kk]);
        return Xk
      }
      charCategorizer(kk) {
        let ek = this.languageDataAt("wordChars", kk);
        return Me(ek.length ? ek[0] : "")
      }
      wordAt(kk) {
        let {
          text: ek,
          from: Ck,
          length: Xk
        } = this.doc.lineAt(kk), Sk = this.charCategorizer(kk), Tk = kk - Ck, wk = kk - Ck;
        for (; Tk > 0;) {
          let kk = nk(ek, Tk, !1);
          if (Sk(ek.slice(kk, Tk)) != qe.Word) break;
          Tk = kk
        }
        for (; wk < Xk;) {
          let kk = nk(ek, wk);
          if (Sk(ek.slice(wk, kk)) != qe.Word) break;
          wk = kk
        }
        return Tk == wk ? null : Ik.range(Tk + Ck, wk + Ck)
      }
    }

    function Le(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        Xk = {};
      for (let Sk of kk)
        for (let kk of Object.keys(Sk)) {
          let ek = Sk[kk],
            Tk = Xk[kk];
          if (void 0 === Tk) Xk[kk] = ek;
          else if (Tk === ek || void 0 === ek);
          else {
            if (!Object.hasOwnProperty.call(Ck, kk)) throw new Error("Config merge conflict for field " + kk);
            Xk[kk] = Ck[kk](Tk, ek)
          }
        }
      for (let Sk in ek) void 0 === Xk[Sk] && (Xk[Sk] = ek[Sk]);
      return Xk
    }
    je.allowMultipleSelections = ue, je.tabSize = Hk.define({
      combine: kk => kk.length ? kk[0] : 4
    }), je.lineSeparator = Ke, je.readOnly = xe, je.phrases = Hk.define({
      compare(kk, ek) {
        let Ck = Object.keys(kk),
          Xk = Object.keys(ek);
        return Ck.length == Xk.length && Ck.every((Ck => kk[Ck] == ek[Ck]))
      }
    }), je.languageData = de, je.changeFilter = Qe, je.transactionFilter = Je, je.transactionExtender = Pe, we.reconfigure = Ue.define();
    class ze {
      eq(kk) {
        return this == kk
      }
      range(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk;
        return De.create(kk, ek, this)
      }
    }

    function he(kk, ek) {
      return kk == ek || kk.constructor == ek.constructor && kk.eq(ek)
    }
    ze.prototype.startSide = ze.prototype.endSide = 0, ze.prototype.point = !1, ze.prototype.mapMode = bk.TrackDel;
    class De {
      constructor(kk, ek, Ck) {
        this.from = kk, this.to = ek, this.value = Ck
      }
      static create(kk, ek, Ck) {
        return new De(kk, ek, Ck)
      }
    }

    function Ee(kk, ek) {
      return kk.from - ek.from || kk.value.startSide - ek.value.startSide
    }
    class se {
      constructor(kk, ek, Ck, Xk) {
        this.from = kk, this.to = ek, this.value = Ck, this.maxPoint = Xk
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(kk, ek, Ck) {
        let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Sk = Ck ? this.to : this.from;
        for (let Tk = Xk, wk = Sk.length;;) {
          if (Tk == wk) return Tk;
          let Xk = Tk + wk >> 1,
            ik = Sk[Xk] - kk || (Ck ? this.value[Xk].endSide : this.value[Xk].startSide) - ek;
          if (Xk == Tk) return ik >= 0 ? Tk : wk;
          ik >= 0 ? wk = Xk : Tk = Xk + 1
        }
      }
      between(kk, ek, Ck, Xk) {
        for (let Sk = this.findIndex(ek, -1e9, !0), Tk = this.findIndex(Ck, 1e9, !1, Sk); Sk < Tk; Sk++)
          if (!1 === Xk(this.from[Sk] + kk, this.to[Sk] + kk, this.value[Sk])) return !1
      }
      map(kk, ek) {
        let Ck = [],
          Xk = [],
          Sk = [],
          Tk = -1,
          wk = -1;
        for (let ik = 0; ik < this.value.length; ik++) {
          let Gk, Vk, Yk = this.value[ik],
            dk = this.from[ik] + kk,
            uk = this.to[ik] + kk;
          if (dk == uk) {
            let kk = ek.mapPos(dk, Yk.startSide, Yk.mapMode);
            if (null == kk) continue;
            if (Gk = Vk = kk, Yk.startSide != Yk.endSide && (Vk = ek.mapPos(dk, Yk.endSide), Vk < Gk)) continue
          } else if (Gk = ek.mapPos(dk, Yk.startSide), Vk = ek.mapPos(uk, Yk.endSide), Gk > Vk || Gk == Vk && Yk.startSide > 0 && Yk.endSide <= 0) continue;
          (Vk - Gk || Yk.endSide - Yk.startSide) < 0 || (Tk < 0 && (Tk = Gk), Yk.point && (wk = Math.max(wk, Vk - Gk)), Ck.push(Yk), Xk.push(Gk - Tk), Sk.push(Vk - Tk))
        }
        return {
          mapped: Ck.length ? new se(Xk, Sk, Ck, wk) : null,
          pos: Tk
        }
      }
    }
    class Ie {
      constructor(kk, ek, Ck, Xk) {
        this.chunkPos = kk, this.chunk = ek, this.nextLayer = Ck, this.maxPoint = Xk
      }
      static create(kk, ek, Ck, Xk) {
        return new Ie(kk, ek, Ck, Xk)
      }
      get length() {
        let kk = this.chunk.length - 1;
        return kk < 0 ? 0 : Math.max(this.chunkEnd(kk), this.nextLayer.length)
      }
      get size() {
        if (this.isEmpty) return 0;
        let kk = this.nextLayer.size;
        for (let ek of this.chunk) kk += ek.value.length;
        return kk
      }
      chunkEnd(kk) {
        return this.chunkPos[kk] + this.chunk[kk].length
      }
      update(kk) {
        let {
          add: ek = [],
          sort: Ck = !1,
          filterFrom: Xk = 0,
          filterTo: Sk = this.length
        } = kk, Tk = kk.filter;
        if (0 == ek.length && !Tk) return this;
        if (Ck && (ek = ek.slice().sort(Ee)), this.isEmpty) return ek.length ? Ie.of(ek) : this;
        let wk = new He(this, null, -1).goto(0),
          ik = 0,
          Gk = [],
          Vk = new te;
        for (; wk.value || ik < ek.length;)
          if (ik < ek.length && (wk.from - ek[ik].from || wk.startSide - ek[ik].value.startSide) >= 0) {
            let kk = ek[ik++];
            Vk.addInner(kk.from, kk.to, kk.value) || Gk.push(kk)
          } else 1 == wk.rangeIndex && wk.chunkIndex < this.chunk.length && (ik == ek.length || this.chunkEnd(wk.chunkIndex) < ek[ik].from) && (!Tk || Xk > this.chunkEnd(wk.chunkIndex) || Sk < this.chunkPos[wk.chunkIndex]) && Vk.addChunk(this.chunkPos[wk.chunkIndex], this.chunk[wk.chunkIndex]) ? wk.nextChunk() : ((!Tk || Xk > wk.to || Sk < wk.from || Tk(wk.from, wk.to, wk.value)) && (Vk.addInner(wk.from, wk.to, wk.value) || Gk.push(De.create(wk.from, wk.to, wk.value))), wk.next());
        return Vk.finishInner(this.nextLayer.isEmpty && !Gk.length ? Ie.empty : this.nextLayer.update({
          add: Gk,
          filter: Tk,
          filterFrom: Xk,
          filterTo: Sk
        }))
      }
      map(kk) {
        if (kk.empty || this.isEmpty) return this;
        let ek = [],
          Ck = [],
          Xk = -1;
        for (let Tk = 0; Tk < this.chunk.length; Tk++) {
          let Sk = this.chunkPos[Tk],
            wk = this.chunk[Tk],
            ik = kk.touchesRange(Sk, Sk + wk.length);
          if (!1 === ik) Xk = Math.max(Xk, wk.maxPoint), ek.push(wk), Ck.push(kk.mapPos(Sk));
          else if (!0 === ik) {
            let {
              mapped: Tk,
              pos: ik
            } = wk.map(Sk, kk);
            Tk && (Xk = Math.max(Xk, Tk.maxPoint), ek.push(Tk), Ck.push(ik))
          }
        }
        let Sk = this.nextLayer.map(kk);
        return 0 == ek.length ? Sk : new Ie(Ck, ek, Sk || Ie.empty, Xk)
      }
      between(kk, ek, Ck) {
        if (!this.isEmpty) {
          for (let Xk = 0; Xk < this.chunk.length; Xk++) {
            let Sk = this.chunkPos[Xk],
              Tk = this.chunk[Xk];
            if (ek >= Sk && kk <= Sk + Tk.length && !1 === Tk.between(Sk, kk - Sk, ek - Sk, Ck)) return
          }
          this.nextLayer.between(kk, ek, Ck)
        }
      }
      iter() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return ve.from([this]).goto(kk)
      }
      get isEmpty() {
        return this.nextLayer == this
      }
      static iter(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ve.from(kk).goto(ek)
      }
      static compare(kk, ek, Ck, Xk) {
        let Sk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          Tk = kk.filter((kk => kk.maxPoint > 0 || !kk.isEmpty && kk.maxPoint >= Sk)),
          wk = ek.filter((kk => kk.maxPoint > 0 || !kk.isEmpty && kk.maxPoint >= Sk)),
          ik = We(Tk, wk, Ck),
          Gk = new Oe(Tk, ik, Sk),
          Vk = new Oe(wk, ik, Sk);
        Ck.iterGaps(((kk, ek, Ck) => ge(Gk, kk, Vk, ek, Ck, Xk))), Ck.empty && 0 == Ck.length && ge(Gk, 0, Vk, 0, 0, Xk)
      }
      static eq(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Xk = arguments.length > 3 ? arguments[3] : void 0;
        null == Xk && (Xk = 999999999);
        let Sk = kk.filter((kk => !kk.isEmpty && ek.indexOf(kk) < 0)),
          Tk = ek.filter((ek => !ek.isEmpty && kk.indexOf(ek) < 0));
        if (Sk.length != Tk.length) return !1;
        if (!Sk.length) return !0;
        let wk = We(Sk, Tk),
          ik = new Oe(Sk, wk, 0).goto(Ck),
          Gk = new Oe(Tk, wk, 0).goto(Ck);
        for (;;) {
          if (ik.to != Gk.to || !Ne(ik.active, Gk.active) || ik.point && (!Gk.point || !he(ik.point, Gk.point))) return !1;
          if (ik.to > Xk) return !0;
          ik.next(), Gk.next()
        }
      }
      static spans(kk, ek, Ck, Xk) {
        let Sk = new Oe(kk, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(ek),
          Tk = ek,
          wk = Sk.openStart;
        for (;;) {
          let kk = Math.min(Sk.to, Ck);
          if (Sk.point) {
            let Ck = Sk.activeForPoint(Sk.to),
              ik = Sk.pointFrom < ek ? Ck.length + 1 : Sk.point.startSide < 0 ? Ck.length : Math.min(Ck.length, wk);
            Xk.point(Tk, kk, Sk.point, Ck, ik, Sk.pointRank), wk = Math.min(Sk.openEnd(kk), Ck.length)
          } else kk > Tk && (Xk.span(Tk, kk, Sk.active, wk), wk = Sk.openEnd(kk));
          if (Sk.to > Ck) return wk + (Sk.point && Sk.to > Ck ? 1 : 0);
          Tk = Sk.to, Sk.next()
        }
      }
      static of (kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ck = new te;
        for (let Xk of kk instanceof De ? [kk] : ek ? function(kk) {
            if (kk.length > 1)
              for (let ek = kk[0], Ck = 1; Ck < kk.length; Ck++) {
                let Xk = kk[Ck];
                if (Ee(ek, Xk) > 0) return kk.slice().sort(Ee);
                ek = Xk
              }
            return kk
          }(kk) : kk) Ck.add(Xk.from, Xk.to, Xk.value);
        return Ck.finish()
      }
      static join(kk) {
        if (!kk.length) return Ie.empty;
        let ek = kk[kk.length - 1];
        for (let Ck = kk.length - 2; Ck >= 0; Ck--)
          for (let Xk = kk[Ck]; Xk != Ie.empty; Xk = Xk.nextLayer) ek = new Ie(Xk.chunkPos, Xk.chunk, ek, Math.max(Xk.maxPoint, ek.maxPoint));
        return ek
      }
    }
    Ie.empty = new Ie([], [], null, -1), Ie.empty.nextLayer = Ie.empty;
    class te {
      finishChunk(kk) {
        this.chunks.push(new se(this.from, this.to, this.value, this.maxPoint)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.maxPoint), this.maxPoint = -1, kk && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.maxPoint = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(kk, ek, Ck) {
        this.addInner(kk, ek, Ck) || (this.nextLayer || (this.nextLayer = new te)).add(kk, ek, Ck)
      }
      addInner(kk, ek, Ck) {
        let Xk = kk - this.lastTo || Ck.startSide - this.last.endSide;
        if (Xk <= 0 && (kk - this.lastFrom || Ck.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(Xk < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = kk), this.from.push(kk - this.chunkStart), this.to.push(ek - this.chunkStart), this.last = Ck, this.lastFrom = kk, this.lastTo = ek, this.value.push(Ck), Ck.point && (this.maxPoint = Math.max(this.maxPoint, ek - kk)), !0)
      }
      addChunk(kk, ek) {
        if ((kk - this.lastTo || ek.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, ek.maxPoint), this.chunks.push(ek), this.chunkPos.push(kk);
        let Ck = ek.value.length - 1;
        return this.last = ek.value[Ck], this.lastFrom = ek.from[Ck] + kk, this.lastTo = ek.to[Ck] + kk, !0
      }
      finish() {
        return this.finishInner(Ie.empty)
      }
      finishInner(kk) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return kk;
        let ek = Ie.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(kk) : kk, this.setMaxPoint);
        return this.from = null, ek
      }
    }

    function We(kk, ek, Ck) {
      let Xk = new Map;
      for (let Tk of kk)
        for (let kk = 0; kk < Tk.chunk.length; kk++) Tk.chunk[kk].maxPoint <= 0 && Xk.set(Tk.chunk[kk], Tk.chunkPos[kk]);
      let Sk = new Set;
      for (let Tk of ek)
        for (let kk = 0; kk < Tk.chunk.length; kk++) {
          let ek = Xk.get(Tk.chunk[kk]);
          null == ek || (Ck ? Ck.mapPos(ek) : ek) != Tk.chunkPos[kk] || (null === Ck || void 0 === Ck ? void 0 : Ck.touchesRange(ek, ek + Tk.chunk[kk].length)) || Sk.add(Tk.chunk[kk])
        }
      return Sk
    }
    class He {
      constructor(kk, ek, Ck) {
        let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = kk, this.skip = ek, this.minPoint = Ck, this.rank = Xk
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(kk, ek, !1), this
      }
      gotoInner(kk, ek, Ck) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let ek = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(ek) || this.layer.chunkEnd(this.chunkIndex) < kk || ek.maxPoint < this.minPoint)) break;
          this.chunkIndex++, Ck = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let Xk = this.layer.chunk[this.chunkIndex].findIndex(kk - this.layer.chunkPos[this.chunkIndex], ek, !0);
          (!Ck || this.rangeIndex < Xk) && this.setRangeIndex(Xk)
        }
        this.next()
      }
      forward(kk, ek) {
        (this.to - kk || this.endSide - ek) < 0 && this.gotoInner(kk, ek, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let kk = this.layer.chunkPos[this.chunkIndex],
              ek = this.layer.chunk[this.chunkIndex],
              Ck = kk + ek.from[this.rangeIndex];
            if (this.from = Ck, this.to = kk + ek.to[this.rangeIndex], this.value = ek.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.minPoint < 0 || this.value.point && this.to - this.from >= this.minPoint) break
          }
        }
      }
      setRangeIndex(kk) {
        if (kk == this.layer.chunk[this.chunkIndex].value.length) {
          if (this.chunkIndex++, this.skip)
            for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
          this.rangeIndex = 0
        } else this.rangeIndex = kk
      }
      nextChunk() {
        this.chunkIndex++, this.rangeIndex = 0, this.next()
      }
      compare(kk) {
        return this.from - kk.from || this.startSide - kk.startSide || this.rank - kk.rank || this.to - kk.to || this.endSide - kk.endSide
      }
    }
    class ve {
      constructor(kk) {
        this.heap = kk
      }
      static from(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          Xk = [];
        for (let Sk = 0; Sk < kk.length; Sk++)
          for (let Tk = kk[Sk]; !Tk.isEmpty; Tk = Tk.nextLayer) Tk.maxPoint >= Ck && Xk.push(new He(Tk, ek, Ck, Sk));
        return 1 == Xk.length ? Xk[0] : new ve(Xk)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let Ck of this.heap) Ck.goto(kk, ek);
        for (let Ck = this.heap.length >> 1; Ck >= 0; Ck--) me(this.heap, Ck);
        return this.next(), this
      }
      forward(kk, ek) {
        for (let Ck of this.heap) Ck.forward(kk, ek);
        for (let Ck = this.heap.length >> 1; Ck >= 0; Ck--) me(this.heap, Ck);
        (this.to - kk || this.value.endSide - ek) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let kk = this.heap[0];
          this.from = kk.from, this.to = kk.to, this.value = kk.value, this.rank = kk.rank, kk.value && kk.next(), me(this.heap, 0)
        }
      }
    }

    function me(kk, ek) {
      for (let Ck = kk[ek];;) {
        let Xk = 1 + (ek << 1);
        if (Xk >= kk.length) break;
        let Sk = kk[Xk];
        if (Xk + 1 < kk.length && Sk.compare(kk[Xk + 1]) >= 0 && (Sk = kk[Xk + 1], Xk++), Ck.compare(Sk) < 0) break;
        kk[Xk] = Ck, kk[ek] = Sk, ek = Xk
      }
    }
    class Oe {
      constructor(kk, ek, Ck) {
        this.minPoint = Ck, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = ve.from(kk, ek, Ck)
      }
      goto(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(kk, ek), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = kk, this.endSide = ek, this.openStart = -1, this.next(), this
      }
      forward(kk, ek) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - kk || this.active[this.minActive].endSide - ek) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(kk, ek)
      }
      removeActive(kk) {
        Be(this.active, kk), Be(this.activeTo, kk), Be(this.activeRank, kk), this.minActive = kC(this.active, this.activeTo)
      }
      addActive(kk) {
        let ek = 0,
          {
            value: Ck,
            to: Xk,
            rank: Sk
          } = this.cursor;
        for (; ek < this.activeRank.length && (Sk - this.activeRank[ek] || Xk - this.activeTo[ek]) > 0;) ek++;
        Fe(this.active, ek, Ck), Fe(this.activeTo, ek, Xk), Fe(this.activeRank, ek, Sk), kk && Fe(kk, ek, this.cursor.from), this.minActive = kC(this.active, this.activeTo)
      }
      next() {
        let kk = this.to,
          ek = this.point;
        this.point = null;
        let Ck = this.openStart < 0 ? [] : null;
        for (;;) {
          let Xk = this.minActive;
          if (Xk > -1 && (this.activeTo[Xk] - this.cursor.from || this.active[Xk].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[Xk] > kk) {
              this.to = this.activeTo[Xk], this.endSide = this.active[Xk].endSide;
              break
            }
            this.removeActive(Xk), Ck && Be(Ck, Xk)
          } else {
            if (!this.cursor.value) {
              this.to = this.endSide = 1e9;
              break
            }
            if (this.cursor.from > kk) {
              this.to = this.cursor.from, this.endSide = this.cursor.startSide;
              break
            } {
              let kk = this.cursor.value;
              if (kk.point) {
                if (!(ek && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = kk, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = kk.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(Ck), this.cursor.next()
            }
          }
        }
        if (Ck) {
          this.openStart = 0;
          for (let ek = Ck.length - 1; ek >= 0 && Ck[ek] < kk; ek--) this.openStart++
        }
      }
      activeForPoint(kk) {
        if (!this.active.length) return this.active;
        let ek = [];
        for (let Ck = this.active.length - 1; Ck >= 0 && !(this.activeRank[Ck] < this.pointRank); Ck--)(this.activeTo[Ck] > kk || this.activeTo[Ck] == kk && this.active[Ck].endSide >= this.point.endSide) && ek.push(this.active[Ck]);
        return ek.reverse()
      }
      openEnd(kk) {
        let ek = 0;
        for (let Ck = this.activeTo.length - 1; Ck >= 0 && this.activeTo[Ck] > kk; Ck--) ek++;
        return ek
      }
    }

    function ge(kk, ek, Ck, Xk, Sk, Tk) {
      kk.goto(ek), Ck.goto(Xk);
      let wk = Xk + Sk,
        ik = Xk,
        Gk = Xk - ek,
        Vk = !!Tk.boundChange;
      for (let Yk = !1;;) {
        let ek = kk.to + Gk - Ck.to,
          Xk = ek || kk.endSide - Ck.endSide,
          Sk = Xk < 0 ? kk.to + Gk : Ck.to,
          dk = Math.min(Sk, wk);
        if (kk.point || Ck.point ? (kk.point && Ck.point && he(kk.point, Ck.point) && Ne(kk.activeForPoint(kk.to), Ck.activeForPoint(Ck.to)) || Tk.comparePoint(ik, dk, kk.point, Ck.point), Yk = !1) : (Yk && Tk.boundChange(ik), dk > ik && !Ne(kk.active, Ck.active) && Tk.compareRange(ik, dk, kk.active, Ck.active), Vk && dk < wk && (ek || kk.openEnd(Sk) != Ck.openEnd(Sk)) && (Yk = !0)), Sk > wk) break;
        ik = Sk, Xk <= 0 && kk.next(), Xk >= 0 && Ck.next()
      }
    }

    function Ne(kk, ek) {
      if (kk.length != ek.length) return !1;
      for (let Ck = 0; Ck < kk.length; Ck++)
        if (kk[Ck] != ek[Ck] && !he(kk[Ck], ek[Ck])) return !1;
      return !0
    }

    function Be(kk, ek) {
      for (let Ck = ek, Xk = kk.length - 1; Ck < Xk; Ck++) kk[Ck] = kk[Ck + 1];
      kk.pop()
    }

    function Fe(kk, ek, Ck) {
      for (let Xk = kk.length - 1; Xk >= ek; Xk--) kk[Xk + 1] = kk[Xk];
      kk[ek] = Ck
    }

    function kC(kk, ek) {
      let Ck = -1,
        Xk = 1e9;
      for (let Sk = 0; Sk < ek.length; Sk++)(ek[Sk] - Xk || kk[Sk].endSide - kk[Ck].endSide) < 0 && (Ck = Sk, Xk = ek[Sk]);
      return Ck
    }

    function eC(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kk.length,
        Xk = 0;
      for (let Sk = 0; Sk < Ck && Sk < kk.length;) 9 == kk.charCodeAt(Sk) ? (Xk += ek - Xk % ek, Sk++) : (Xk++, Sk = nk(kk, Sk));
      return Xk
    }

    function CC(kk, ek, Ck, Xk) {
      for (let Sk = 0, Tk = 0;;) {
        if (Tk >= ek) return Sk;
        if (Sk == kk.length) break;
        Tk += 9 == kk.charCodeAt(Sk) ? Ck - Tk % Ck : 1, Sk = nk(kk, Sk)
      }
      return !0 === Xk ? -1 : kk.length
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);