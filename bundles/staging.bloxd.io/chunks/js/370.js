export const id = 370;
export const ids = [370];
export const modules = {
  55297: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => IR,
      f: () => Zk,
      ChangeSet: () => tk,
      j: () => HR,
      n: () => Vk,
      p: () => XR,
      s: () => Pk,
      u: () => Hk,
      v: () => QR,
      A: () => VR,
      y: () => sR,
      B: () => JR,
      F: () => SR,
      H: () => Mk,
      K: () => Lk,
      N: () => qR,
      O: () => ak,
      R: () => zk,
      T: () => xR,
      V: () => Rj,
      X: () => Kk,
      _: () => jj,
      cb: () => pk
    });
    let rk = [],
      Yk = [];

    function Qk(kk) {
      if (kk < 768) return !1;
      for (let Rk = 0, jk = rk.length;;) {
        let Qk = Rk + jk >> 1;
        if (kk < rk[Qk]) jk = Qk;
        else {
          if (!(kk >= Yk[Qk])) return !0;
          Rk = Qk + 1
        }
        if (Rk == jk) return !1
      }
    }

    function wk(kk) {
      return kk >= 127462 && kk <= 127487
    }(() => {
      let kk = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((kk => kk ? parseInt(kk, 36) : 1));
      for (let Rk = 0, jk = 0; Rk < kk.length; Rk++)(Rk % 2 ? Yk : rk).push(jk += kk[Rk])
    })();
    const Tk = 8205;

    function ck(kk, Rk) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? yk : Uk)(kk, Rk, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function yk(kk, Rk, jk) {
      if (Rk == kk.length) return Rk;
      Rk && Ck(kk.charCodeAt(Rk)) && Ek(kk.charCodeAt(Rk - 1)) && Rk--;
      let rk = Ak(kk, Rk);
      for (Rk += Gk(rk); Rk < kk.length;) {
        let Yk = Ak(kk, Rk);
        if (rk == Tk || Yk == Tk || jk && Qk(Yk)) Rk += Gk(Yk), rk = Yk;
        else {
          if (!wk(Yk)) break;
          {
            let jk = 0,
              rk = Rk - 2;
            for (; rk >= 0 && wk(Ak(kk, rk));) jk++, rk -= 2;
            if (jk % 2 == 0) break;
            Rk += 2
          }
        }
      }
      return Rk
    }

    function Uk(kk, Rk, jk) {
      for (; Rk > 0;) {
        let rk = yk(kk, Rk - 2, jk);
        if (rk < Rk) return rk;
        Rk--
      }
      return 0
    }

    function Ak(kk, Rk) {
      let jk = kk.charCodeAt(Rk);
      if (!Ek(jk) || Rk + 1 == kk.length) return jk;
      let rk = kk.charCodeAt(Rk + 1);
      return Ck(rk) ? rk - 56320 + (jk - 55296 << 10) + 65536 : jk
    }

    function Ck(kk) {
      return kk >= 56320 && kk < 57344
    }

    function Ek(kk) {
      return kk >= 55296 && kk < 56320
    }

    function Gk(kk) {
      return kk < 65536 ? 1 : 2
    }
    class Lk {
      lineAt(kk) {
        if (kk < 0 || kk > this.length) throw new RangeError(`Invalid position ${kk} in document of length ${this.length}`);
        return this.lineInner(kk, !1, 1, 0)
      }
      line(kk) {
        if (kk < 1 || kk > this.lines) throw new RangeError(`Invalid line number ${kk} in ${this.lines}-line document`);
        return this.lineInner(kk, !0, 1, 0)
      }
      replace(kk, Rk, jk) {
        [kk, Rk] = nk(this, kk, Rk);
        let rk = [];
        return this.decompose(0, kk, rk, 2), jk.length && jk.decompose(0, jk.length, rk, 3), this.decompose(Rk, this.length, rk, 1), bk.from(rk, this.length - (Rk - kk) + jk.length)
      }
      append(kk) {
        return this.replace(this.length, this.length, kk)
      }
      slice(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [kk, Rk] = nk(this, kk, Rk);
        let jk = [];
        return this.decompose(kk, Rk, jk, 0), bk.from(jk, Rk - kk)
      }
      eq(kk) {
        if (kk == this) return !0;
        if (kk.length != this.length || kk.lines != this.lines) return !1;
        let Rk = this.scanIdentical(kk, 1),
          jk = this.length - this.scanIdentical(kk, -1),
          rk = new dk(this),
          Yk = new dk(kk);
        for (let Qk = Rk, wk = Rk;;) {
          if (rk.next(Qk), Yk.next(Qk), Qk = 0, rk.lineBreak != Yk.lineBreak || rk.done != Yk.done || rk.value != Yk.value) return !1;
          if (wk += rk.value.length, rk.done || wk >= jk) return !0
        }
      }
      iter() {
        return new dk(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new lk(this, kk, Rk)
      }
      iterLines(kk, Rk) {
        let jk;
        if (null == kk) jk = this.iter();
        else {
          null == Rk && (Rk = this.lines + 1);
          let rk = this.line(kk).from;
          jk = this.iterRange(rk, Math.max(rk, Rk == this.lines + 1 ? this.length : Rk <= 1 ? 0 : this.line(Rk - 1).to))
        }
        return new Sk(jk)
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
        return 1 != kk.length || kk[0] ? kk.length <= 32 ? new Dk(kk) : bk.from(Dk.split(kk, [])) : Lk.empty
      }
    }
    class Dk extends Lk {
      constructor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(kk) {
          let Rk = -1;
          for (let jk of kk) Rk += jk.length + 1;
          return Rk
        }(kk);
        super(), this.text = kk, this.length = Rk
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(kk, Rk, jk, rk) {
        for (let Yk = 0;; Yk++) {
          let Qk = this.text[Yk],
            wk = rk + Qk.length;
          if ((Rk ? jk : wk) >= kk) return new qk(rk, wk, jk, Qk);
          rk = wk + 1, jk++
        }
      }
      decompose(kk, Rk, jk, rk) {
        let Yk = kk <= 0 && Rk >= this.length ? this : new Dk(Ik(this.text, kk, Rk), Math.min(Rk, this.length) - Math.max(0, kk));
        if (1 & rk) {
          let kk = jk.pop(),
            Rk = Bk(Yk.text, kk.text.slice(), 0, Yk.length);
          if (Rk.length <= 32) jk.push(new Dk(Rk, kk.length + Yk.length));
          else {
            let kk = Rk.length >> 1;
            jk.push(new Dk(Rk.slice(0, kk)), new Dk(Rk.slice(kk)))
          }
        } else jk.push(Yk)
      }
      replace(kk, Rk, jk) {
        if (!(jk instanceof Dk)) return super.replace(kk, Rk, jk);
        [kk, Rk] = nk(this, kk, Rk);
        let rk = Bk(this.text, Bk(jk.text, Ik(this.text, 0, kk)), Rk),
          Yk = this.length + jk.length - (Rk - kk);
        return rk.length <= 32 ? new Dk(rk, Yk) : bk.from(Dk.split(rk, []), Yk)
      }
      sliceString(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [kk, Rk] = nk(this, kk, Rk);
        let rk = "";
        for (let Yk = 0, Qk = 0; Yk <= Rk && Qk < this.text.length; Qk++) {
          let wk = this.text[Qk],
            Tk = Yk + wk.length;
          Yk > kk && Qk && (rk += jk), kk < Tk && Rk > Yk && (rk += wk.slice(Math.max(0, kk - Yk), Rk - Yk)), Yk = Tk + 1
        }
        return rk
      }
      flatten(kk) {
        for (let Rk of this.text) kk.push(Rk)
      }
      scanIdentical() {
        return 0
      }
      static split(kk, Rk) {
        let jk = [],
          rk = -1;
        for (let Yk of kk) jk.push(Yk), rk += Yk.length + 1, 32 == jk.length && (Rk.push(new Dk(jk, rk)), jk = [], rk = -1);
        return rk > -1 && Rk.push(new Dk(jk, rk)), Rk
      }
    }
    class bk extends Lk {
      constructor(kk, Rk) {
        super(), this.children = kk, this.length = Rk, this.lines = 0;
        for (let jk of kk) this.lines += jk.lines
      }
      lineInner(kk, Rk, jk, rk) {
        for (let Yk = 0;; Yk++) {
          let Qk = this.children[Yk],
            wk = rk + Qk.length,
            Tk = jk + Qk.lines - 1;
          if ((Rk ? Tk : wk) >= kk) return Qk.lineInner(kk, Rk, jk, rk);
          rk = wk + 1, jk = Tk + 1
        }
      }
      decompose(kk, Rk, jk, rk) {
        for (let Yk = 0, Qk = 0; Qk <= Rk && Yk < this.children.length; Yk++) {
          let wk = this.children[Yk],
            Tk = Qk + wk.length;
          if (kk <= Tk && Rk >= Qk) {
            let Yk = rk & ((Qk <= kk ? 1 : 0) | (Tk >= Rk ? 2 : 0));
            Qk >= kk && Tk <= Rk && !Yk ? jk.push(wk) : wk.decompose(kk - Qk, Rk - Qk, jk, Yk)
          }
          Qk = Tk + 1
        }
      }
      replace(kk, Rk, jk) {
        if ([kk, Rk] = nk(this, kk, Rk), jk.lines < this.lines)
          for (let rk = 0, Yk = 0; rk < this.children.length; rk++) {
            let Qk = this.children[rk],
              wk = Yk + Qk.length;
            if (kk >= Yk && Rk <= wk) {
              let Tk = Qk.replace(kk - Yk, Rk - Yk, jk),
                ck = this.lines - Qk.lines + Tk.lines;
              if (Tk.lines < ck >> 4 && Tk.lines > ck >> 6) {
                let Yk = this.children.slice();
                return Yk[rk] = Tk, new bk(Yk, this.length - (Rk - kk) + jk.length)
              }
              return super.replace(Yk, wk, Tk)
            }
            Yk = wk + 1
          }
        return super.replace(kk, Rk, jk)
      }
      sliceString(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [kk, Rk] = nk(this, kk, Rk);
        let rk = "";
        for (let Yk = 0, Qk = 0; Yk < this.children.length && Qk <= Rk; Yk++) {
          let wk = this.children[Yk],
            Tk = Qk + wk.length;
          Qk > kk && Yk && (rk += jk), kk < Tk && Rk > Qk && (rk += wk.sliceString(kk - Qk, Rk - Qk, jk)), Qk = Tk + 1
        }
        return rk
      }
      flatten(kk) {
        for (let Rk of this.children) Rk.flatten(kk)
      }
      scanIdentical(kk, Rk) {
        if (!(kk instanceof bk)) return 0;
        let jk = 0,
          [rk, Yk, Qk, wk] = Rk > 0 ? [0, 0, this.children.length, kk.children.length] : [this.children.length - 1, kk.children.length - 1, -1, -1];
        for (;; rk += Rk, Yk += Rk) {
          if (rk == Qk || Yk == wk) return jk;
          let Tk = this.children[rk],
            ck = kk.children[Yk];
          if (Tk != ck) return jk + Tk.scanIdentical(ck, Rk);
          jk += Tk.length + 1
        }
      }
      static from(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk.reduce(((kk, Rk) => kk + Rk.length + 1), -1),
          jk = 0;
        for (let Ck of kk) jk += Ck.lines;
        if (jk < 32) {
          let jk = [];
          for (let Rk of kk) Rk.flatten(jk);
          return new Dk(jk, Rk)
        }
        let rk = Math.max(32, jk >> 5),
          Yk = rk << 1,
          Qk = rk >> 1,
          wk = [],
          Tk = 0,
          ck = -1,
          yk = [];

        function Uk(kk) {
          let Rk;
          if (kk.lines > Yk && kk instanceof bk)
            for (let jk of kk.children) Uk(jk);
          else kk.lines > Qk && (Tk > Qk || !Tk) ? (Ak(), wk.push(kk)) : kk instanceof Dk && Tk && (Rk = yk[yk.length - 1]) instanceof Dk && kk.lines + Rk.lines <= 32 ? (Tk += kk.lines, ck += kk.length + 1, yk[yk.length - 1] = new Dk(Rk.text.concat(kk.text), Rk.length + 1 + kk.length)) : (Tk + kk.lines > rk && Ak(), Tk += kk.lines, ck += kk.length + 1, yk.push(kk))
        }

        function Ak() {
          0 != Tk && (wk.push(1 == yk.length ? yk[0] : bk.from(yk, ck)), ck = -1, Tk = yk.length = 0)
        }
        for (let Ck of kk) Uk(Ck);
        return Ak(), 1 == wk.length ? wk[0] : new bk(wk, Rk)
      }
    }

    function Bk(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let Yk = 0, Qk = 0, wk = !0; Qk < kk.length && Yk <= rk; Qk++) {
        let Tk = kk[Qk],
          ck = Yk + Tk.length;
        ck >= jk && (ck > rk && (Tk = Tk.slice(0, rk - Yk)), Yk < jk && (Tk = Tk.slice(jk - Yk)), wk ? (Rk[Rk.length - 1] += Tk, wk = !1) : Rk.push(Tk)), Yk = ck + 1
      }
      return Rk
    }

    function Ik(kk, Rk, jk) {
      return Bk(kk, [""], Rk, jk)
    }
    Lk.empty = new Dk([""], 0);
    class dk {
      constructor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = Rk, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [kk], this.offsets = [Rk > 0 ? 1 : (kk instanceof Dk ? kk.text.length : kk.children.length) << 1]
      }
      nextInner(kk, Rk) {
        for (this.done = this.lineBreak = !1;;) {
          let jk = this.nodes.length - 1,
            rk = this.nodes[jk],
            Yk = this.offsets[jk],
            Qk = Yk >> 1,
            wk = rk instanceof Dk ? rk.text.length : rk.children.length;
          if (Qk == (Rk > 0 ? wk : 0)) {
            if (0 == jk) return this.done = !0, this.value = "", this;
            Rk > 0 && this.offsets[jk - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & Yk) == (Rk > 0 ? 0 : 1)) {
            if (this.offsets[jk] += Rk, 0 == kk) return this.lineBreak = !0, this.value = "\n", this;
            kk--
          } else if (rk instanceof Dk) {
            let Yk = rk.text[Qk + (Rk < 0 ? -1 : 0)];
            if (this.offsets[jk] += Rk, Yk.length > Math.max(0, kk)) return this.value = 0 == kk ? Yk : Rk > 0 ? Yk.slice(kk) : Yk.slice(0, Yk.length - kk), this;
            kk -= Yk.length
          } else {
            let Yk = rk.children[Qk + (Rk < 0 ? -1 : 0)];
            kk > Yk.length ? (kk -= Yk.length, this.offsets[jk] += Rk) : (Rk < 0 && this.offsets[jk]--, this.nodes.push(Yk), this.offsets.push(Rk > 0 ? 1 : (Yk instanceof Dk ? Yk.text.length : Yk.children.length) << 1))
          }
        }
      }
      next() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return kk < 0 && (this.nextInner(-kk, -this.dir), kk = this.value.length), this.nextInner(kk, this.dir)
      }
    }
    class lk {
      constructor(kk, Rk, jk) {
        this.value = "", this.done = !1, this.cursor = new dk(kk, Rk > jk ? -1 : 1), this.pos = Rk > jk ? kk.length : 0, this.from = Math.min(Rk, jk), this.to = Math.max(Rk, jk)
      }
      nextInner(kk, Rk) {
        if (Rk < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        kk += Math.max(0, Rk < 0 ? this.pos - this.to : this.from - this.pos);
        let jk = Rk < 0 ? this.pos - this.from : this.to - this.pos;
        kk > jk && (kk = jk), jk -= kk;
        let {
          value: rk
        } = this.cursor.next(kk);
        return this.pos += (rk.length + kk) * Rk, this.value = rk.length <= jk ? rk : Rk < 0 ? rk.slice(rk.length - jk) : rk.slice(0, jk), this.done = !this.value, this
      }
      next() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return kk < 0 ? kk = Math.max(kk, this.from - this.pos) : kk > 0 && (kk = Math.min(kk, this.to - this.pos)), this.nextInner(kk, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class Sk {
      constructor(kk) {
        this.inner = kk, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: Rk,
            lineBreak: jk,
            value: rk
          } = this.inner.next(kk);
        return Rk && this.afterBreak ? (this.value = "", this.afterBreak = !1) : Rk ? (this.done = !0, this.value = "") : jk ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = rk, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (Lk.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, dk.prototype[Symbol.iterator] = lk.prototype[Symbol.iterator] = Sk.prototype[Symbol.iterator] = function() {
      return this
    });
    class qk {
      constructor(kk, Rk, jk, rk) {
        this.from = kk, this.to = Rk, this.number = jk, this.text = rk
      }
      get length() {
        return this.to - this.from
      }
    }

    function nk(kk, Rk, jk) {
      return [Rk = Math.max(0, Math.min(kk.length, Rk)), Math.max(Rk, Math.min(kk.length, jk))]
    }

    function Kk(kk, Rk) {
      return ck(kk, Rk, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function ak(kk, Rk) {
      let jk = kk.charCodeAt(Rk);
      if (!((rk = jk) >= 55296 && rk < 56320) || Rk + 1 == kk.length) return jk;
      var rk;
      let Yk = kk.charCodeAt(Rk + 1);
      return function(kk) {
        return kk >= 56320 && kk < 57344
      }(Yk) ? Yk - 56320 + (jk - 55296 << 10) + 65536 : jk
    }

    function pk(kk) {
      return kk <= 65535 ? String.fromCharCode(kk) : (kk -= 65536, String.fromCharCode(55296 + (kk >> 10), 56320 + (1023 & kk)))
    }

    function zk(kk) {
      return kk < 65536 ? 1 : 2
    }
    const Fk = /\r\n?|\n/;
    var Hk = function(kk) {
      return kk[kk.Simple = 0] = "Simple", kk[kk.TrackDel = 1] = "TrackDel", kk[kk.TrackBefore = 2] = "TrackBefore", kk[kk.TrackAfter = 3] = "TrackAfter", kk
    }(Hk || (Hk = {}));
    class Zk {
      constructor(kk) {
        this.sections = kk
      }
      get length() {
        let kk = 0;
        for (let Rk = 0; Rk < this.sections.length; Rk += 2) kk += this.sections[Rk];
        return kk
      }
      get newLength() {
        let kk = 0;
        for (let Rk = 0; Rk < this.sections.length; Rk += 2) {
          let jk = this.sections[Rk + 1];
          kk += jk < 0 ? this.sections[Rk] : jk
        }
        return kk
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(kk) {
        for (let Rk = 0, jk = 0, rk = 0; Rk < this.sections.length;) {
          let Yk = this.sections[Rk++],
            Qk = this.sections[Rk++];
          Qk < 0 ? (kk(jk, rk, Yk), rk += Yk) : rk += Qk, jk += Yk
        }
      }
      iterChangedRanges(kk) {
        Jk(this, kk, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let kk = [];
        for (let Rk = 0; Rk < this.sections.length;) {
          let jk = this.sections[Rk++],
            rk = this.sections[Rk++];
          rk < 0 ? kk.push(jk, rk) : kk.push(rk, jk)
        }
        return new Zk(kk)
      }
      composeDesc(kk) {
        return this.empty ? kk : kk.empty ? this : vk(this, kk)
      }
      mapDesc(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return kk.empty ? this : Nk(this, kk, Rk)
      }
      mapPos(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Hk.Simple,
          rk = 0,
          Yk = 0;
        for (let Qk = 0; Qk < this.sections.length;) {
          let wk = this.sections[Qk++],
            Tk = this.sections[Qk++],
            ck = rk + wk;
          if (Tk < 0) {
            if (ck > kk) return Yk + (kk - rk);
            Yk += wk
          } else {
            if (jk != Hk.Simple && ck >= kk && (jk == Hk.TrackDel && rk < kk && ck > kk || jk == Hk.TrackBefore && rk < kk || jk == Hk.TrackAfter && ck > kk)) return null;
            if (ck > kk || ck == kk && Rk < 0 && !wk) return kk == rk || Rk < 0 ? Yk : Yk + Tk;
            Yk += Tk
          }
          rk = ck
        }
        if (kk > rk) throw new RangeError(`Position ${kk} is out of range for changeset of length ${rk}`);
        return Yk
      }
      touchesRange(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk;
        for (let jk = 0, rk = 0; jk < this.sections.length && rk <= Rk;) {
          let Yk = rk + this.sections[jk++];
          if (this.sections[jk++] >= 0 && rk <= Rk && Yk >= kk) return !(rk < kk && Yk > Rk) || "cover";
          rk = Yk
        }
        return !1
      }
      toString() {
        let kk = "";
        for (let Rk = 0; Rk < this.sections.length;) {
          let jk = this.sections[Rk++],
            rk = this.sections[Rk++];
          kk += (kk ? " " : "") + jk + (rk >= 0 ? ":" + rk : "")
        }
        return kk
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(kk) {
        if (!Array.isArray(kk) || kk.length % 2 || kk.some((kk => "number" != typeof kk))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new Zk(kk)
      }
      static create(kk) {
        return new Zk(kk)
      }
    }
    class tk extends Zk {
      constructor(kk, Rk) {
        super(kk), this.inserted = Rk
      }
      apply(kk) {
        if (this.length != kk.length) throw new RangeError("Applying change set to a document with the wrong length");
        return Jk(this, ((Rk, jk, rk, Yk, Qk) => kk = kk.replace(rk, rk + (jk - Rk), Qk)), !1), kk
      }
      mapDesc(kk) {
        return Nk(this, kk, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(kk) {
        let Rk = this.sections.slice(),
          jk = [];
        for (let rk = 0, Yk = 0; rk < Rk.length; rk += 2) {
          let Qk = Rk[rk],
            wk = Rk[rk + 1];
          if (wk >= 0) {
            Rk[rk] = wk, Rk[rk + 1] = Qk;
            let Tk = rk >> 1;
            for (; jk.length < Tk;) jk.push(Lk.empty);
            jk.push(Qk ? kk.slice(Yk, Yk + Qk) : Lk.empty)
          }
          Yk += Qk
        }
        return new tk(Rk, jk)
      }
      compose(kk) {
        return this.empty ? kk : kk.empty ? this : vk(this, kk, !0)
      }
      map(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return kk.empty ? this : Nk(this, kk, Rk, !0)
      }
      iterChanges(kk) {
        Jk(this, kk, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return Zk.create(this.sections)
      }
      filter(kk) {
        let Rk = [],
          jk = [],
          rk = [],
          Yk = new fk(this);
        kk: for (let Qk = 0, wk = 0;;) {
          let Tk = Qk == kk.length ? 1e9 : kk[Qk++];
          for (; wk < Tk || wk == Tk && 0 == Yk.len;) {
            if (Yk.done) break kk;
            let kk = Math.min(Yk.len, Tk - wk);
            Xk(rk, kk, -1);
            let Qk = -1 == Yk.ins ? -1 : 0 == Yk.off ? Yk.ins : 0;
            Xk(Rk, kk, Qk), Qk > 0 && xk(jk, Rk, Yk.text), Yk.forward(kk), wk += kk
          }
          let ck = kk[Qk++];
          for (; wk < ck;) {
            if (Yk.done) break kk;
            let kk = Math.min(Yk.len, ck - wk);
            Xk(Rk, kk, -1), Xk(rk, kk, -1 == Yk.ins ? -1 : 0 == Yk.off ? Yk.ins : 0), Yk.forward(kk), wk += kk
          }
        }
        return {
          changes: new tk(Rk, jk),
          filtered: Zk.create(rk)
        }
      }
      toJSON() {
        let kk = [];
        for (let Rk = 0; Rk < this.sections.length; Rk += 2) {
          let jk = this.sections[Rk],
            rk = this.sections[Rk + 1];
          rk < 0 ? kk.push(jk) : 0 == rk ? kk.push([jk]) : kk.push([jk].concat(this.inserted[Rk >> 1].toJSON()))
        }
        return kk
      }
      static of (kk, Rk, jk) {
        let rk = [],
          Yk = [],
          Qk = 0,
          wk = null;

        function Tk() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !rk.length) return;
          Qk < Rk && Xk(rk, Rk - Qk, -1);
          let kk = new tk(rk, Yk);
          wk = wk ? wk.compose(kk.map(wk)) : kk, rk = [], Yk = [], Qk = 0
        }
        return function kk(ck) {
          if (Array.isArray(ck))
            for (let Rk of ck) kk(Rk);
          else if (ck instanceof tk) {
            if (ck.length != Rk) throw new RangeError(`Mismatched change set length (got ${ck.length}, expected ${Rk})`);
            Tk(), wk = wk ? wk.compose(ck.map(wk)) : ck
          } else {
            let {
              from: kk,
              to: wk = kk,
              insert: yk
            } = ck;
            if (kk > wk || kk < 0 || wk > Rk) throw new RangeError(`Invalid change range ${kk} to ${wk} (in doc of length ${Rk})`);
            let Uk = yk ? "string" == typeof yk ? Lk.of(yk.split(jk || Fk)) : yk : Lk.empty,
              Ak = Uk.length;
            if (kk == wk && 0 == Ak) return;
            kk < Qk && Tk(), kk > Qk && Xk(rk, kk - Qk, -1), Xk(rk, wk - kk, Ak), xk(Yk, rk, Uk), Qk = wk
          }
        }(kk), Tk(!wk), wk
      }
      static empty(kk) {
        return new tk(kk ? [kk, -1] : [], [])
      }
      static fromJSON(kk) {
        if (!Array.isArray(kk)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let Rk = [],
          jk = [];
        for (let rk = 0; rk < kk.length; rk++) {
          let Yk = kk[rk];
          if ("number" == typeof Yk) Rk.push(Yk, -1);
          else {
            if (!Array.isArray(Yk) || "number" != typeof Yk[0] || Yk.some(((kk, Rk) => Rk && "string" != typeof kk))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == Yk.length) Rk.push(Yk[0], 0);
            else {
              for (; jk.length < rk;) jk.push(Lk.empty);
              jk[rk] = Lk.of(Yk.slice(1)), Rk.push(Yk[0], jk[rk].length)
            }
          }
        }
        return new tk(Rk, jk)
      }
      static createSet(kk, Rk) {
        return new tk(kk, Rk)
      }
    }

    function Xk(kk, Rk, jk) {
      let rk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == Rk && jk <= 0) return;
      let Yk = kk.length - 2;
      Yk >= 0 && jk <= 0 && jk == kk[Yk + 1] ? kk[Yk] += Rk : Yk >= 0 && 0 == Rk && 0 == kk[Yk] ? kk[Yk + 1] += jk : rk ? (kk[Yk] += Rk, kk[Yk + 1] += jk) : kk.push(Rk, jk)
    }

    function xk(kk, Rk, jk) {
      if (0 == jk.length) return;
      let rk = Rk.length - 2 >> 1;
      if (rk < kk.length) kk[kk.length - 1] = kk[kk.length - 1].append(jk);
      else {
        for (; kk.length < rk;) kk.push(Lk.empty);
        kk.push(jk)
      }
    }

    function Jk(kk, Rk, jk) {
      let rk = kk.inserted;
      for (let Yk = 0, Qk = 0, wk = 0; wk < kk.sections.length;) {
        let Tk = kk.sections[wk++],
          ck = kk.sections[wk++];
        if (ck < 0) Yk += Tk, Qk += Tk;
        else {
          let yk = Yk,
            Uk = Qk,
            Ak = Lk.empty;
          for (; yk += Tk, Uk += ck, ck && rk && (Ak = Ak.append(rk[wk - 2 >> 1])), !(jk || wk == kk.sections.length || kk.sections[wk + 1] < 0);) Tk = kk.sections[wk++], ck = kk.sections[wk++];
          Rk(Yk, yk, Qk, Uk, Ak), Yk = yk, Qk = Uk
        }
      }
    }

    function Nk(kk, Rk, jk) {
      let rk = [],
        Yk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        Qk = new fk(kk),
        wk = new fk(Rk),
        Tk = 0;
      for (let ck = -1;;) {
        if (++Tk > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (Qk.done && wk.len || wk.done && Qk.len) throw new Error("Mismatched change set lengths");
        if (-1 == Qk.ins && -1 == wk.ins) {
          let kk = Math.min(Qk.len, wk.len);
          Xk(rk, kk, -1), Qk.forward(kk), wk.forward(kk)
        } else if (wk.ins >= 0 && (Qk.ins < 0 || ck == Qk.i || 0 == Qk.off && (wk.len < Qk.len || wk.len == Qk.len && !jk))) {
          let kk = wk.len;
          for (Xk(rk, wk.ins, -1); kk;) {
            if (++Tk > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let Rk = Math.min(Qk.len, kk);
            Qk.ins >= 0 && ck < Qk.i && Qk.len <= Rk && (Xk(rk, 0, Qk.ins), Yk && xk(Yk, rk, Qk.text), ck = Qk.i), Qk.forward(Rk), kk -= Rk
          }
          wk.next()
        } else {
          if (!(Qk.ins >= 0)) {
            if (Qk.done && wk.done) return Yk ? tk.createSet(rk, Yk) : Zk.create(rk);
            throw new Error("Mismatched change set lengths")
          } {
            let kk = 0,
              Rk = Qk.len;
            for (; Rk;) {
              if (++Tk > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == wk.ins) {
                let jk = Math.min(Rk, wk.len);
                kk += jk, Rk -= jk, wk.forward(jk)
              } else {
                if (!(0 == wk.ins && wk.len < Rk)) break;
                Rk -= wk.len, wk.next()
              }
            }
            Xk(rk, kk, ck < Qk.i ? Qk.ins : 0), Yk && ck < Qk.i && xk(Yk, rk, Qk.text), ck = Qk.i, Qk.forward(Qk.len - Rk)
          }
        }
      }
    }

    function vk(kk, Rk) {
      let jk = [],
        rk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        Yk = new fk(kk),
        Qk = new fk(Rk),
        wk = 0;
      for (let Tk = !1;;) {
        if (++wk > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (Yk.done && Qk.done) return rk ? tk.createSet(jk, rk) : Zk.create(jk);
        if (0 == Yk.ins) Xk(jk, Yk.len, 0, Tk), Yk.next();
        else if (0 != Qk.len || Qk.done) {
          if (Yk.done || Qk.done) throw new Error("Mismatched change set lengths");
          {
            let kk = Math.min(Yk.len2, Qk.len),
              Rk = jk.length;
            if (-1 == Yk.ins) {
              let Rk = -1 == Qk.ins ? -1 : Qk.off ? 0 : Qk.ins;
              Xk(jk, kk, Rk, Tk), rk && Rk && xk(rk, jk, Qk.text)
            } else - 1 == Qk.ins ? (Xk(jk, Yk.off ? 0 : Yk.len, kk, Tk), rk && xk(rk, jk, Yk.textBit(kk))) : (Xk(jk, Yk.off ? 0 : Yk.len, Qk.off ? 0 : Qk.ins, Tk), rk && !Qk.off && xk(rk, jk, Qk.text));
            Tk = (Yk.ins > kk || Qk.ins >= 0 && Qk.len > kk) && (Tk || jk.length > Rk), Yk.forward2(kk), Qk.forward(kk)
          }
        } else Xk(jk, 0, Qk.ins, Tk), rk && xk(rk, jk, Qk.text), Qk.next()
      }
    }
    class fk {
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
        } = this.set, Rk = this.i - 2 >> 1;
        return Rk >= kk.length ? Lk.empty : kk[Rk]
      }
      textBit(kk) {
        let {
          inserted: Rk
        } = this.set, jk = this.i - 2 >> 1;
        return jk >= Rk.length && !kk ? Lk.empty : Rk[jk].slice(this.off, null == kk ? void 0 : this.off + kk)
      }
      forward(kk) {
        kk == this.len ? this.next() : (this.len -= kk, this.off += kk)
      }
      forward2(kk) {
        -1 == this.ins ? this.forward(kk) : kk == this.ins ? this.next() : (this.ins -= kk, this.off += kk)
      }
    }
    class ik {
      constructor(kk, Rk, jk) {
        this.from = kk, this.to = Rk, this.flags = jk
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
        let Rk, jk, rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? Rk = jk = kk.mapPos(this.from, rk) : (Rk = kk.mapPos(this.from, 1), jk = kk.mapPos(this.to, -1)), Rk == this.from && jk == this.to ? this : new ik(Rk, jk, this.flags)
      }
      extend(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk,
          jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (kk <= this.anchor && Rk >= this.anchor) return Vk.range(kk, Rk, void 0, void 0, jk);
        let rk = Math.abs(kk - this.anchor) > Math.abs(Rk - this.anchor) ? kk : Rk;
        return Vk.range(this.anchor, rk, void 0, void 0, jk)
      }
      eq(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == kk.anchor && this.head == kk.head && this.goalColumn == kk.goalColumn && (!Rk || !this.empty || this.assoc == kk.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(kk) {
        if (!kk || "number" != typeof kk.anchor || "number" != typeof kk.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return Vk.range(kk.anchor, kk.head)
      }
      static create(kk, Rk, jk) {
        return new ik(kk, Rk, jk)
      }
    }
    class Vk {
      constructor(kk, Rk) {
        this.AC = kk, this.mainIndex = Rk
      }
      map(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return kk.empty ? this : Vk.create(this.AC.map((jk => jk.map(kk, Rk))), this.mainIndex)
      }
      eq(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.AC.length != kk.AC.length || this.mainIndex != kk.mainIndex) return !1;
        for (let jk = 0; jk < this.AC.length; jk++)
          if (!this.AC[jk].eq(kk.AC[jk], Rk)) return !1;
        return !0
      }
      get main() {
        return this.AC[this.mainIndex]
      }
      asSingle() {
        return 1 == this.AC.length ? this : new Vk([this.main], 0)
      }
      addRange(kk) {
        let Rk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return Vk.create([kk].concat(this.AC), Rk ? 0 : this.mainIndex + 1)
      }
      replaceRange(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          jk = this.AC.slice();
        return jk[Rk] = kk, Vk.create(jk, this.mainIndex)
      }
      toJSON() {
        return {
          AC: this.AC.map((kk => kk.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(kk) {
        if (!kk || !Array.isArray(kk.AC) || "number" != typeof kk.main || kk.main >= kk.AC.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new Vk(kk.AC.map((kk => ik.fromJSON(kk))), kk.main)
      }
      static single(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk;
        return new Vk([Vk.range(kk, Rk)], 0)
      }
      static create(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == kk.length) throw new RangeError("A selection needs at least one range");
        for (let jk = 0, rk = 0; rk < kk.length; rk++) {
          let Yk = kk[rk];
          if (Yk.empty ? Yk.from <= jk : Yk.from < jk) return Vk.normalized(kk.slice(), Rk);
          jk = Yk.to
        }
        return new Vk(kk, Rk)
      }
      static cursor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          jk = arguments.length > 2 ? arguments[2] : void 0,
          rk = arguments.length > 3 ? arguments[3] : void 0;
        return ik.create(kk, kk, (0 == Rk ? 0 : Rk < 0 ? 8 : 16) | (null == jk ? 7 : Math.min(6, jk)) | (null !== rk && void 0 !== rk ? rk : 16777215) << 6)
      }
      static range(kk, Rk, jk, rk, Yk) {
        let Qk = (null !== jk && void 0 !== jk ? jk : 16777215) << 6 | (null == rk ? 7 : Math.min(6, rk));
        return Yk || kk == Rk || (Yk = Rk < kk ? 1 : -1), Rk < kk ? ik.create(Rk, kk, 48 | Qk) : ik.create(kk, Rk, (Yk ? Yk < 0 ? 8 : 16 : 0) | Qk)
      }
      static normalized(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          jk = kk[Rk];
        kk.sort(((kk, Rk) => kk.from - Rk.from)), Rk = kk.indexOf(jk);
        for (let rk = 1; rk < kk.length; rk++) {
          let jk = kk[rk],
            Yk = kk[rk - 1];
          if (jk.empty ? jk.from <= Yk.to : jk.from < Yk.to) {
            let Qk = Yk.from,
              wk = Math.max(jk.to, Yk.to);
            rk <= Rk && Rk--, kk.splice(--rk, 2, jk.anchor > jk.head ? Vk.range(wk, Qk) : Vk.range(Qk, wk))
          }
        }
        return new Vk(kk, Rk)
      }
    }

    function sk(kk, Rk) {
      for (let jk of kk.AC)
        if (jk.to > Rk) throw new RangeError("Selection points outside of document")
    }
    let uk = 0;
    class Pk {
      constructor(kk, Rk, jk, rk, Yk) {
        this.combine = kk, this.compareInput = Rk, this.compare = jk, this.isStatic = rk, this.id = uk++, this.default = kk([]), this.extensions = "function" == typeof Yk ? Yk(this) : Yk
      }
      get reader() {
        return this
      }
      static define() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new Pk(kk.combine || (kk => kk), kk.compareInput || ((kk, Rk) => kk === Rk), kk.compare || (kk.combine ? (kk, Rk) => kk === Rk : mk), !!kk.static, kk.enables)
      }
      of(kk) {
        return new hk([], this, 0, kk)
      }
      compute(kk, Rk) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new hk(kk, this, 1, Rk)
      }
      computeN(kk, Rk) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new hk(kk, this, 2, Rk)
      }
      from(kk, Rk) {
        return Rk || (Rk = kk => kk), this.compute([kk], (jk => Rk(jk.field(kk))))
      }
    }

    function mk(kk, Rk) {
      return kk == Rk || kk.length == Rk.length && kk.every(((kk, jk) => kk === Rk[jk]))
    }
    class hk {
      constructor(kk, Rk, jk, rk) {
        this.dependencies = kk, this.facet = Rk, this.type = jk, this.value = rk, this.id = uk++
      }
      dynamicSlot(kk) {
        var Rk;
        let jk = this.value,
          rk = this.facet.compareInput,
          Yk = this.id,
          Qk = kk[Yk] >> 1,
          wk = 2 == this.type,
          Tk = !1,
          ck = !1,
          yk = [];
        for (let Uk of this.dependencies) "doc" == Uk ? Tk = !0 : "selection" == Uk ? ck = !0 : 0 == (1 & (null !== (Rk = kk[Uk.id]) && void 0 !== Rk ? Rk : 1)) && yk.push(kk[Uk.id]);
        return {
          create: kk => (kk.values[Qk] = jk(kk), 1),
          update(kk, Rk) {
            if (Tk && Rk.docChanged || ck && (Rk.docChanged || Rk.selection) || ek(kk, yk)) {
              let Rk = jk(kk);
              if (wk ? !gk(Rk, kk.values[Qk], rk) : !rk(Rk, kk.values[Qk])) return kk.values[Qk] = Rk, 1
            }
            return 0
          },
          reconfigure: (kk, Rk) => {
            let Tk, ck = Rk.config.address[Yk];
            if (null != ck) {
              let Yk = AR(Rk, ck);
              if (this.dependencies.every((jk => jk instanceof Pk ? Rk.facet(jk) === kk.facet(jk) : !(jk instanceof Mk) || Rk.field(jk, !1) == kk.field(jk, !1))) || (wk ? gk(Tk = jk(kk), Yk, rk) : rk(Tk = jk(kk), Yk))) return kk.values[Qk] = Yk, 0
            } else Tk = jk(kk);
            return kk.values[Qk] = Tk, 1
          }
        }
      }
    }

    function gk(kk, Rk, jk) {
      if (kk.length != Rk.length) return !1;
      for (let rk = 0; rk < kk.length; rk++)
        if (!jk(kk[rk], Rk[rk])) return !1;
      return !0
    }

    function ek(kk, Rk) {
      let jk = !1;
      for (let rk of Rk) 1 & UR(kk, rk) && (jk = !0);
      return jk
    }

    function Wk(kk, Rk, jk) {
      let rk = jk.map((Rk => kk[Rk.id])),
        Yk = jk.map((kk => kk.type)),
        Qk = rk.filter((kk => !(1 & kk))),
        wk = kk[Rk.id] >> 1;

      function Tk(kk) {
        let jk = [];
        for (let Rk = 0; Rk < rk.length; Rk++) {
          let Qk = AR(kk, rk[Rk]);
          if (2 == Yk[Rk])
            for (let kk of Qk) jk.push(kk);
          else jk.push(Qk)
        }
        return Rk.combine(jk)
      }
      return {
        create(kk) {
          for (let Rk of rk) UR(kk, Rk);
          return kk.values[wk] = Tk(kk), 1
        },
        update(kk, jk) {
          if (!ek(kk, Qk)) return 0;
          let rk = Tk(kk);
          return Rk.compare(rk, kk.values[wk]) ? 0 : (kk.values[wk] = rk, 1)
        },
        reconfigure(kk, Yk) {
          let Qk = ek(kk, rk),
            ck = Yk.config.facets[Rk.id],
            yk = Yk.facet(Rk);
          if (ck && !Qk && mk(jk, ck)) return kk.values[wk] = yk, 0;
          let Uk = Tk(kk);
          return Rk.compare(Uk, yk) ? (kk.values[wk] = yk, 0) : (kk.values[wk] = Uk, 1)
        }
      }
    }
    const Ok = Pk.define({
      static: !0
    });
    class Mk {
      constructor(kk, Rk, jk, rk, Yk) {
        this.id = kk, this.createF = Rk, this.updateF = jk, this.compareF = rk, this.spec = Yk, this.provides = void 0
      }
      static define(kk) {
        let Rk = new Mk(uk++, kk.create, kk.update, kk.compare || ((kk, Rk) => kk === Rk), kk);
        return kk.provide && (Rk.provides = kk.provide(Rk)), Rk
      }
      create(kk) {
        let Rk = kk.facet(Ok).find((kk => kk.field == this));
        return ((null === Rk || void 0 === Rk ? void 0 : Rk.create) || this.createF)(kk)
      }
      slot(kk) {
        let Rk = kk[this.id] >> 1;
        return {
          create: kk => (kk.values[Rk] = this.create(kk), 1),
          update: (kk, jk) => {
            let rk = kk.values[Rk],
              Yk = this.updateF(rk, jk);
            return this.compareF(rk, Yk) ? 0 : (kk.values[Rk] = Yk, 1)
          },
          reconfigure: (kk, jk) => {
            let rk, Yk = kk.facet(Ok),
              Qk = jk.facet(Ok);
            return (rk = Yk.find((kk => kk.field == this))) && rk != Qk.find((kk => kk.field == this)) ? (kk.values[Rk] = rk.create(kk), 1) : null != jk.config.address[this.id] ? (kk.values[Rk] = jk.field(this), 0) : (kk.values[Rk] = this.create(kk), 1)
          }
        }
      }
      init(kk) {
        return [this, Ok.of({
          field: this,
          create: kk
        })]
      }
      get extension() {
        return this
      }
    }
    const kR = 4,
      RR = 3,
      jR = 2,
      rR = 1;

    function YR(kk) {
      return Rk => new wR(Rk, kk)
    }
    const QR = {
      highest: YR(0),
      high: YR(rR),
      default: YR(jR),
      low: YR(RR),
      lowest: YR(kR)
    };
    class wR {
      constructor(kk, Rk) {
        this.inner = kk, this.prec = Rk
      }
    }
    class TR {
      of(kk) {
        return new cR(this, kk)
      }
      reconfigure(kk) {
        return TR.reconfigure.of({
          compartment: this,
          extension: kk
        })
      }
      get(kk) {
        return kk.config.compartments.get(this)
      }
    }
    class cR {
      constructor(kk, Rk) {
        this.compartment = kk, this.inner = Rk
      }
    }
    class yR {
      constructor(kk, Rk, jk, rk, Yk, Qk) {
        for (this.base = kk, this.compartments = Rk, this.dynamicSlots = jk, this.address = rk, this.staticValues = Yk, this.facets = Qk, this.statusTemplate = []; this.statusTemplate.length < jk.length;) this.statusTemplate.push(0)
      }
      staticFacet(kk) {
        let Rk = this.address[kk.id];
        return null == Rk ? kk.default : this.staticValues[Rk >> 1]
      }
      static resolve(kk, Rk, jk) {
        let rk = [],
          Yk = Object.create(null),
          Qk = new Map;
        for (let Ak of function(kk, Rk, jk) {
            let rk = [
                [],
                [],
                [],
                [],
                []
              ],
              Yk = new Map;

            function Qk(kk, wk) {
              let Tk = Yk.get(kk);
              if (null != Tk) {
                if (Tk <= wk) return;
                let Rk = rk[Tk].indexOf(kk);
                Rk > -1 && rk[Tk].splice(Rk, 1), kk instanceof cR && jk.delete(kk.compartment)
              }
              if (Yk.set(kk, wk), Array.isArray(kk))
                for (let Rk of kk) Qk(Rk, wk);
              else if (kk instanceof cR) {
                if (jk.has(kk.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let rk = Rk.get(kk.compartment) || kk.inner;
                jk.set(kk.compartment, rk), Qk(rk, wk)
              } else if (kk instanceof wR) Qk(kk.inner, kk.prec);
              else if (kk instanceof Mk) rk[wk].push(kk), kk.provides && Qk(kk.provides, wk);
              else if (kk instanceof hk) rk[wk].push(kk), kk.facet.extensions && Qk(kk.facet.extensions, jR);
              else {
                let Rk = kk.extension;
                if (!Rk) throw new Error(`Unrecognized extension value in extension set (${kk}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                Qk(Rk, wk)
              }
            }
            return Qk(kk, jR), rk.reduce(((kk, Rk) => kk.concat(Rk)))
          }(kk, Rk, Qk)) Ak instanceof Mk ? rk.push(Ak) : (Yk[Ak.facet.id] || (Yk[Ak.facet.id] = [])).push(Ak);
        let wk = Object.create(null),
          Tk = [],
          ck = [];
        for (let Ak of rk) wk[Ak.id] = ck.length << 1, ck.push((kk => Ak.slot(kk)));
        let yk = null === jk || void 0 === jk ? void 0 : jk.config.facets;
        for (let Ak in Yk) {
          let kk = Yk[Ak],
            Rk = kk[0].facet,
            rk = yk && yk[Ak] || [];
          if (kk.every((kk => 0 == kk.type)))
            if (wk[Rk.id] = Tk.length << 1 | 1, mk(rk, kk)) Tk.push(jk.facet(Rk));
            else {
              let rk = Rk.combine(kk.map((kk => kk.value)));
              Tk.push(jk && Rk.compare(rk, jk.facet(Rk)) ? jk.facet(Rk) : rk)
            }
          else {
            for (let Rk of kk) 0 == Rk.type ? (wk[Rk.id] = Tk.length << 1 | 1, Tk.push(Rk.value)) : (wk[Rk.id] = ck.length << 1, ck.push((kk => Rk.dynamicSlot(kk))));
            wk[Rk.id] = ck.length << 1, ck.push((jk => Wk(jk, Rk, kk)))
          }
        }
        let Uk = ck.map((kk => kk(wk)));
        return new yR(kk, Qk, Uk, wk, Tk, Yk)
      }
    }

    function UR(kk, Rk) {
      if (1 & Rk) return 2;
      let jk = Rk >> 1,
        rk = kk.status[jk];
      if (4 == rk) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & rk) return rk;
      kk.status[jk] = 4;
      let Yk = kk.computeSlot(kk, kk.config.dynamicSlots[jk]);
      return kk.status[jk] = 2 | Yk
    }

    function AR(kk, Rk) {
      return 1 & Rk ? kk.config.staticValues[Rk >> 1] : kk.values[Rk >> 1]
    }
    const CR = Pk.define(),
      ER = Pk.define({
        combine: kk => kk.some((kk => kk)),
        static: !0
      }),
      GR = Pk.define({
        combine: kk => kk.length ? kk[0] : void 0,
        static: !0
      }),
      LR = Pk.define(),
      DR = Pk.define(),
      bR = Pk.define(),
      BR = Pk.define({
        combine: kk => !!kk.length && kk[0]
      });
    class IR {
      constructor(kk, Rk) {
        this.type = kk, this.value = Rk
      }
      static define() {
        return new dR
      }
    }
    class dR {
      of(kk) {
        return new IR(this, kk)
      }
    }
    class lR {
      constructor(kk) {
        this.map = kk
      }
      of(kk) {
        return new SR(this, kk)
      }
    }
    class SR {
      constructor(kk, Rk) {
        this.type = kk, this.value = Rk
      }
      map(kk) {
        let Rk = this.type.map(this.value, kk);
        return void 0 === Rk ? void 0 : Rk == this.value ? this : new SR(this.type, Rk)
      }
      is(kk) {
        return this.type == kk
      }
      static define() {
        return new lR((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (kk => kk))
      }
      static mapEffects(kk, Rk) {
        if (!kk.length) return kk;
        let jk = [];
        for (let rk of kk) {
          let kk = rk.map(Rk);
          kk && jk.push(kk)
        }
        return jk
      }
    }
    SR.reconfigure = SR.define(), SR.appendConfig = SR.define();
    class qR {
      constructor(kk, Rk, jk, rk, Yk, Qk) {
        this.startState = kk, this.changes = Rk, this.selection = jk, this.effects = rk, this.annotations = Yk, this.scrollIntoView = Qk, this._doc = null, this._state = null, jk && sk(jk, Rk.newLength), Yk.some((kk => kk.type == qR.time)) || (this.annotations = Yk.concat(qR.time.of(Date.now())))
      }
      static create(kk, Rk, jk, rk, Yk, Qk) {
        return new qR(kk, Rk, jk, rk, Yk, Qk)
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
        for (let Rk of this.annotations)
          if (Rk.type == kk) return Rk.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(kk) {
        let Rk = this.annotation(qR.userEvent);
        return !(!Rk || !(Rk == kk || Rk.length > kk.length && Rk.slice(0, kk.length) == kk && "." == Rk[kk.length]))
      }
    }

    function nR(kk, Rk) {
      let jk = [];
      for (let rk = 0, Yk = 0;;) {
        let Qk, wk;
        if (rk < kk.length && (Yk == Rk.length || Rk[Yk] >= kk[rk])) Qk = kk[rk++], wk = kk[rk++];
        else {
          if (!(Yk < Rk.length)) return jk;
          Qk = Rk[Yk++], wk = Rk[Yk++]
        }!jk.length || jk[jk.length - 1] < Qk ? jk.push(Qk, wk) : jk[jk.length - 1] < wk && (jk[jk.length - 1] = wk)
      }
    }

    function KR(kk, Rk, jk) {
      var rk;
      let Yk, Qk, wk;
      return jk ? (Yk = Rk.changes, Qk = tk.empty(Rk.changes.length), wk = kk.changes.compose(Rk.changes)) : (Yk = Rk.changes.map(kk.changes), Qk = kk.changes.mapDesc(Rk.changes, !0), wk = kk.changes.compose(Yk)), {
        changes: wk,
        selection: Rk.selection ? Rk.selection.map(Qk) : null === (rk = kk.selection) || void 0 === rk ? void 0 : rk.map(Yk),
        effects: SR.mapEffects(kk.effects, Yk).concat(SR.mapEffects(Rk.effects, Qk)),
        annotations: kk.annotations.length ? kk.annotations.concat(Rk.annotations) : Rk.annotations,
        scrollIntoView: kk.scrollIntoView || Rk.scrollIntoView
      }
    }

    function aR(kk, Rk, jk) {
      let rk = Rk.selection,
        Yk = FR(Rk.annotations);
      return Rk.userEvent && (Yk = Yk.concat(qR.userEvent.of(Rk.userEvent))), {
        changes: Rk.changes instanceof tk ? Rk.changes : tk.of(Rk.changes || [], jk, kk.facet(GR)),
        selection: rk && (rk instanceof Vk ? rk : Vk.single(rk.anchor, rk.head)),
        effects: FR(Rk.effects),
        annotations: Yk,
        scrollIntoView: !!Rk.scrollIntoView
      }
    }

    function pR(kk, Rk, jk) {
      let rk = aR(kk, Rk.length ? Rk[0] : {}, kk.doc.length);
      Rk.length && !1 === Rk[0].filter && (jk = !1);
      for (let Qk = 1; Qk < Rk.length; Qk++) {
        !1 === Rk[Qk].filter && (jk = !1);
        let Yk = !!Rk[Qk].sequential;
        rk = KR(rk, aR(kk, Rk[Qk], Yk ? rk.changes.newLength : kk.doc.length), Yk)
      }
      let Yk = qR.create(kk, rk.changes, rk.selection, rk.effects, rk.annotations, rk.scrollIntoView);
      return function(kk) {
        let Rk = kk.startState,
          jk = Rk.facet(bR),
          rk = kk;
        for (let Yk = jk.length - 1; Yk >= 0; Yk--) {
          let Qk = jk[Yk](kk);
          Qk && Object.keys(Qk).length && (rk = KR(rk, aR(Rk, Qk, kk.changes.newLength), !0))
        }
        return rk == kk ? kk : qR.create(Rk, kk.changes, kk.selection, rk.effects, rk.annotations, rk.scrollIntoView)
      }(jk ? function(kk) {
        let Rk = kk.startState,
          jk = !0;
        for (let Yk of Rk.facet(LR)) {
          let Rk = Yk(kk);
          if (!1 === Rk) {
            jk = !1;
            break
          }
          Array.isArray(Rk) && (jk = !0 === jk ? Rk : nR(jk, Rk))
        }
        if (!0 !== jk) {
          let rk, Yk;
          if (!1 === jk) Yk = kk.changes.invertedDesc, rk = tk.empty(Rk.doc.length);
          else {
            let Rk = kk.changes.filter(jk);
            rk = Rk.changes, Yk = Rk.filtered.mapDesc(Rk.changes).invertedDesc
          }
          kk = qR.create(Rk, rk, kk.selection && kk.selection.map(Yk), SR.mapEffects(kk.effects, Yk), kk.annotations, kk.scrollIntoView)
        }
        let rk = Rk.facet(DR);
        for (let Yk = rk.length - 1; Yk >= 0; Yk--) {
          let jk = rk[Yk](kk);
          kk = jk instanceof qR ? jk : Array.isArray(jk) && 1 == jk.length && jk[0] instanceof qR ? jk[0] : pR(Rk, FR(jk), !1)
        }
        return kk
      }(Yk) : Yk)
    }
    qR.time = IR.define(), qR.userEvent = IR.define(), qR.addToHistory = IR.define(), qR.remote = IR.define();
    const zR = [];

    function FR(kk) {
      return null == kk ? zR : Array.isArray(kk) ? kk : [kk]
    }
    var HR = function(kk) {
      return kk[kk.Word = 0] = "Word", kk[kk.Space = 1] = "Space", kk[kk.Other = 2] = "Other", kk
    }(HR || (HR = {}));
    const ZR = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let oR;
    try {
      oR = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (rj) {}

    function tR(kk) {
      return Rk => {
        if (!/\S/.test(Rk)) return HR.Space;
        if (function(kk) {
            if (oR) return oR.test(kk);
            for (let Rk = 0; Rk < kk.length; Rk++) {
              let jk = kk[Rk];
              if (/\w/.test(jk) || jk > "\x80" && (jk.toUpperCase() != jk.toLowerCase() || ZR.test(jk))) return !0
            }
            return !1
          }(Rk)) return HR.Word;
        for (let jk = 0; jk < kk.length; jk++)
          if (Rk.indexOf(kk[jk]) > -1) return HR.Word;
        return HR.Other
      }
    }
    class XR {
      constructor(kk, Rk, jk, rk, Yk, Qk) {
        this.config = kk, this.doc = Rk, this.selection = jk, this.values = rk, this.status = kk.statusTemplate.slice(), this.computeSlot = Yk, Qk && (Qk._state = this);
        for (let wk = 0; wk < this.config.dynamicSlots.length; wk++) UR(this, wk << 1);
        this.computeSlot = null
      }
      field(kk) {
        let Rk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          jk = this.config.address[kk.id];
        if (null != jk) return UR(this, jk), AR(this, jk);
        if (Rk) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var kk = arguments.length, Rk = new Array(kk), jk = 0; jk < kk; jk++) Rk[jk] = arguments[jk];
        return pR(this, Rk, !0)
      }
      applyTransaction(kk) {
        let Rk, jk = this.config,
          {
            base: rk,
            compartments: Yk
          } = jk;
        for (let wk of kk.effects) wk.is(TR.reconfigure) ? (jk && (Yk = new Map, jk.compartments.forEach(((kk, Rk) => Yk.set(Rk, kk))), jk = null), Yk.set(wk.value.compartment, wk.value.extension)) : wk.is(SR.reconfigure) ? (jk = null, rk = wk.value) : wk.is(SR.appendConfig) && (jk = null, rk = FR(rk).concat(wk.value));
        if (jk) Rk = kk.startState.values.slice();
        else {
          jk = yR.resolve(rk, Yk, this), Rk = new XR(jk, this.doc, this.selection, jk.dynamicSlots.map((() => null)), ((kk, Rk) => Rk.reconfigure(kk, this)), null).values
        }
        let Qk = kk.startState.facet(ER) ? kk.newSelection : kk.newSelection.asSingle();
        new XR(jk, kk.newDoc, Qk, Rk, ((Rk, jk) => jk.update(Rk, kk)), kk)
      }
      replaceSelection(kk) {
        return "string" == typeof kk && (kk = this.toText(kk)), this.changeByRange((Rk => ({
          changes: {
            from: Rk.from,
            to: Rk.to,
            insert: kk
          },
          range: Vk.cursor(Rk.from + kk.length)
        })))
      }
      changeByRange(kk) {
        let Rk = this.selection,
          jk = kk(Rk.AC[0]),
          rk = this.changes(jk.changes),
          Yk = [jk.range],
          Qk = FR(jk.effects);
        for (let wk = 1; wk < Rk.AC.length; wk++) {
          let jk = kk(Rk.AC[wk]),
            Tk = this.changes(jk.changes),
            ck = Tk.map(rk);
          for (let kk = 0; kk < wk; kk++) Yk[kk] = Yk[kk].map(ck);
          let yk = rk.mapDesc(Tk, !0);
          Yk.push(jk.range.map(yk)), rk = rk.compose(ck), Qk = SR.mapEffects(Qk, ck).concat(SR.mapEffects(FR(jk.effects), yk))
        }
        return {
          changes: rk,
          selection: Vk.create(Yk, Rk.mainIndex),
          effects: Qk
        }
      }
      changes() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return kk instanceof tk ? kk : tk.of(kk, this.doc.length, this.facet(XR.lineSeparator))
      }
      toText(kk) {
        return Lk.of(kk.split(this.facet(XR.lineSeparator) || Fk))
      }
      sliceDoc() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(kk, Rk, this.lineBreak)
      }
      facet(kk) {
        let Rk = this.config.address[kk.id];
        return null == Rk ? kk.default : (UR(this, Rk), AR(this, Rk))
      }
      toJSON(kk) {
        let Rk = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (kk)
          for (let jk in kk) {
            let rk = kk[jk];
            rk instanceof Mk && null != this.config.address[rk.id] && (Rk[jk] = rk.spec.toJSON(this.field(kk[jk]), this))
          }
        return Rk
      }
      static fromJSON(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          jk = arguments.length > 2 ? arguments[2] : void 0;
        if (!kk || "string" != typeof kk.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let rk = [];
        if (jk)
          for (let Yk in jk)
            if (Object.prototype.hasOwnProperty.call(kk, Yk)) {
              let Rk = jk[Yk],
                Qk = kk[Yk];
              rk.push(Rk.init((kk => Rk.spec.fromJSON(Qk, kk))))
            } return XR.create({
          doc: kk.doc,
          selection: Vk.fromJSON(kk.selection),
          extensions: Rk.extensions ? rk.concat([Rk.extensions]) : rk
        })
      }
      static create() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          Rk = yR.resolve(kk.extensions || [], new Map),
          jk = kk.doc instanceof Lk ? kk.doc : Lk.of((kk.doc || "").split(Rk.staticFacet(XR.lineSeparator) || Fk)),
          rk = kk.selection ? kk.selection instanceof Vk ? kk.selection : Vk.single(kk.selection.anchor, kk.selection.head) : Vk.single(0);
        return sk(rk, jk.length), Rk.staticFacet(ER) || (rk = rk.asSingle()), new XR(Rk, jk, rk, Rk.dynamicSlots.map((() => null)), ((kk, Rk) => Rk.create(kk)), null)
      }
      get tabSize() {
        return this.facet(XR.tabSize)
      }
      get lineBreak() {
        return this.facet(XR.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(BR)
      }
      phrase(kk) {
        for (var Rk = arguments.length, jk = new Array(Rk > 1 ? Rk - 1 : 0), rk = 1; rk < Rk; rk++) jk[rk - 1] = arguments[rk];
        for (let Yk of this.facet(XR.phrases))
          if (Object.prototype.hasOwnProperty.call(Yk, kk)) {
            kk = Yk[kk];
            break
          } return jk.length && (kk = kk.replace(/\$(\$|\d*)/g, ((kk, Rk) => {
          if ("$" == Rk) return "$";
          let rk = +(Rk || 1);
          return !rk || rk > jk.length ? kk : jk[rk - 1]
        }))), kk
      }
      languageDataAt(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          rk = [];
        for (let Yk of this.facet(CR))
          for (let Qk of Yk(this, Rk, jk)) Object.prototype.hasOwnProperty.call(Qk, kk) && rk.push(Qk[kk]);
        return rk
      }
      charCategorizer(kk) {
        let Rk = this.languageDataAt("wordChars", kk);
        return tR(Rk.length ? Rk[0] : "")
      }
      wordAt(kk) {
        let {
          text: Rk,
          from: jk,
          length: rk
        } = this.doc.lineAt(kk), Yk = this.charCategorizer(kk), Qk = kk - jk, wk = kk - jk;
        for (; Qk > 0;) {
          let kk = Kk(Rk, Qk, !1);
          if (Yk(Rk.slice(kk, Qk)) != HR.Word) break;
          Qk = kk
        }
        for (; wk < rk;) {
          let kk = Kk(Rk, wk);
          if (Yk(Rk.slice(wk, kk)) != HR.Word) break;
          wk = kk
        }
        return Qk == wk ? null : Vk.range(Qk + jk, wk + jk)
      }
    }

    function xR(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        rk = {};
      for (let Yk of kk)
        for (let kk of Object.keys(Yk)) {
          let Rk = Yk[kk],
            Qk = rk[kk];
          if (void 0 === Qk) rk[kk] = Rk;
          else if (Qk === Rk || void 0 === Rk);
          else {
            if (!Object.hasOwnProperty.call(jk, kk)) throw new Error("Config merge conflict for field " + kk);
            rk[kk] = jk[kk](Qk, Rk)
          }
        }
      for (let Yk in Rk) void 0 === rk[Yk] && (rk[Yk] = Rk[Yk]);
      return rk
    }
    XR.allowMultipleSelections = ER, XR.tabSize = Pk.define({
      combine: kk => kk.length ? kk[0] : 4
    }), XR.lineSeparator = GR, XR.readOnly = BR, XR.phrases = Pk.define({
      compare(kk, Rk) {
        let jk = Object.keys(kk),
          rk = Object.keys(Rk);
        return jk.length == rk.length && jk.every((jk => kk[jk] == Rk[jk]))
      }
    }), XR.languageData = CR, XR.changeFilter = LR, XR.transactionFilter = DR, XR.transactionExtender = bR, TR.reconfigure = SR.define();
    class JR {
      eq(kk) {
        return this == kk
      }
      range(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk;
        return vR.create(kk, Rk, this)
      }
    }

    function NR(kk, Rk) {
      return kk == Rk || kk.constructor == Rk.constructor && kk.eq(Rk)
    }
    JR.prototype.startSide = JR.prototype.endSide = 0, JR.prototype.point = !1, JR.prototype.mapMode = Hk.TrackDel;
    class vR {
      constructor(kk, Rk, jk) {
        this.from = kk, this.to = Rk, this.value = jk
      }
      static create(kk, Rk, jk) {
        return new vR(kk, Rk, jk)
      }
    }

    function fR(kk, Rk) {
      return kk.from - Rk.from || kk.value.startSide - Rk.value.startSide
    }
    class iR {
      constructor(kk, Rk, jk, rk) {
        this.from = kk, this.to = Rk, this.value = jk, this.Mjk = rk
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(kk, Rk, jk) {
        let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Yk = jk ? this.to : this.from;
        for (let Qk = rk, wk = Yk.length;;) {
          if (Qk == wk) return Qk;
          let rk = Qk + wk >> 1,
            Tk = Yk[rk] - kk || (jk ? this.value[rk].endSide : this.value[rk].startSide) - Rk;
          if (rk == Qk) return Tk >= 0 ? Qk : wk;
          Tk >= 0 ? wk = rk : Qk = rk + 1
        }
      }
      between(kk, Rk, jk, rk) {
        for (let Yk = this.findIndex(Rk, -1e9, !0), Qk = this.findIndex(jk, 1e9, !1, Yk); Yk < Qk; Yk++)
          if (!1 === rk(this.from[Yk] + kk, this.to[Yk] + kk, this.value[Yk])) return !1
      }
      map(kk, Rk) {
        let jk = [],
          rk = [],
          Yk = [],
          Qk = -1,
          wk = -1;
        for (let Tk = 0; Tk < this.value.length; Tk++) {
          let ck, yk, Uk = this.value[Tk],
            Ak = this.from[Tk] + kk,
            Ck = this.to[Tk] + kk;
          if (Ak == Ck) {
            let kk = Rk.mapPos(Ak, Uk.startSide, Uk.mapMode);
            if (null == kk) continue;
            if (ck = yk = kk, Uk.startSide != Uk.endSide && (yk = Rk.mapPos(Ak, Uk.endSide), yk < ck)) continue
          } else if (ck = Rk.mapPos(Ak, Uk.startSide), yk = Rk.mapPos(Ck, Uk.endSide), ck > yk || ck == yk && Uk.startSide > 0 && Uk.endSide <= 0) continue;
          (yk - ck || Uk.endSide - Uk.startSide) < 0 || (Qk < 0 && (Qk = ck), Uk.point && (wk = Math.max(wk, yk - ck)), jk.push(Uk), rk.push(ck - Qk), Yk.push(yk - Qk))
        }
        return {
          mapped: jk.length ? new iR(rk, Yk, jk, wk) : null,
          pos: Qk
        }
      }
    }
    class VR {
      constructor(kk, Rk, jk, rk) {
        this.chunkPos = kk, this.chunk = Rk, this.nextLayer = jk, this.Mjk = rk
      }
      static create(kk, Rk, jk, rk) {
        return new VR(kk, Rk, jk, rk)
      }
      get length() {
        let kk = this.chunk.length - 1;
        return kk < 0 ? 0 : Math.max(this.chunkEnd(kk), this.nextLayer.length)
      }
      get size() {
        if (this.isEmpty) return 0;
        let kk = this.nextLayer.size;
        for (let Rk of this.chunk) kk += Rk.value.length;
        return kk
      }
      chunkEnd(kk) {
        return this.chunkPos[kk] + this.chunk[kk].length
      }
      update(kk) {
        let {
          add: Rk = [],
          sort: jk = !1,
          filterFrom: rk = 0,
          filterTo: Yk = this.length
        } = kk, Qk = kk.filter;
        if (0 == Rk.length && !Qk) return this;
        if (jk && (Rk = Rk.slice().sort(fR)), this.isEmpty) return Rk.length ? VR.of(Rk) : this;
        let wk = new PR(this, null, -1).goto(0),
          Tk = 0,
          ck = [],
          yk = new sR;
        for (; wk.value || Tk < Rk.length;)
          if (Tk < Rk.length && (wk.from - Rk[Tk].from || wk.startSide - Rk[Tk].value.startSide) >= 0) {
            let kk = Rk[Tk++];
            yk.addInner(kk.from, kk.to, kk.value) || ck.push(kk)
          } else 1 == wk.rangeIndex && wk.chunkIndex < this.chunk.length && (Tk == Rk.length || this.chunkEnd(wk.chunkIndex) < Rk[Tk].from) && (!Qk || rk > this.chunkEnd(wk.chunkIndex) || Yk < this.chunkPos[wk.chunkIndex]) && yk.addChunk(this.chunkPos[wk.chunkIndex], this.chunk[wk.chunkIndex]) ? wk.nextChunk() : ((!Qk || rk > wk.to || Yk < wk.from || Qk(wk.from, wk.to, wk.value)) && (yk.addInner(wk.from, wk.to, wk.value) || ck.push(vR.create(wk.from, wk.to, wk.value))), wk.next());
        return yk.finishInner(this.nextLayer.isEmpty && !ck.length ? VR.empty : this.nextLayer.update({
          add: ck,
          filter: Qk,
          filterFrom: rk,
          filterTo: Yk
        }))
      }
      map(kk) {
        if (kk.empty || this.isEmpty) return this;
        let Rk = [],
          jk = [],
          rk = -1;
        for (let Qk = 0; Qk < this.chunk.length; Qk++) {
          let Yk = this.chunkPos[Qk],
            wk = this.chunk[Qk],
            Tk = kk.touchesRange(Yk, Yk + wk.length);
          if (!1 === Tk) rk = Math.max(rk, wk.Mjk), Rk.push(wk), jk.push(kk.mapPos(Yk));
          else if (!0 === Tk) {
            let {
              mapped: Qk,
              pos: Tk
            } = wk.map(Yk, kk);
            Qk && (rk = Math.max(rk, Qk.Mjk), Rk.push(Qk), jk.push(Tk))
          }
        }
        let Yk = this.nextLayer.map(kk);
        return 0 == Rk.length ? Yk : new VR(jk, Rk, Yk || VR.empty, rk)
      }
      between(kk, Rk, jk) {
        if (!this.isEmpty) {
          for (let rk = 0; rk < this.chunk.length; rk++) {
            let Yk = this.chunkPos[rk],
              Qk = this.chunk[rk];
            if (Rk >= Yk && kk <= Yk + Qk.length && !1 === Qk.between(Yk, kk - Yk, Rk - Yk, jk)) return
          }
          this.nextLayer.between(kk, Rk, jk)
        }
      }
      iter() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return mR.from([this]).goto(kk)
      }
      get isEmpty() {
        return this.nextLayer == this
      }
      static iter(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return mR.from(kk).goto(Rk)
      }
      static compare(kk, Rk, jk, rk) {
        let Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          Qk = kk.filter((kk => kk.Mjk > 0 || !kk.isEmpty && kk.Mjk >= Yk)),
          wk = Rk.filter((kk => kk.Mjk > 0 || !kk.isEmpty && kk.Mjk >= Yk)),
          Tk = uR(Qk, wk, jk),
          ck = new gR(Qk, Tk, Yk),
          yk = new gR(wk, Tk, Yk);
        jk.iterGaps(((kk, Rk, jk) => eR(ck, kk, yk, Rk, jk, rk))), jk.empty && 0 == jk.length && eR(ck, 0, yk, 0, 0, rk)
      }
      static eq(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          rk = arguments.length > 3 ? arguments[3] : void 0;
        null == rk && (rk = 999999999);
        let Yk = kk.filter((kk => !kk.isEmpty && Rk.indexOf(kk) < 0)),
          Qk = Rk.filter((Rk => !Rk.isEmpty && kk.indexOf(Rk) < 0));
        if (Yk.length != Qk.length) return !1;
        if (!Yk.length) return !0;
        let wk = uR(Yk, Qk),
          Tk = new gR(Yk, wk, 0).goto(jk),
          ck = new gR(Qk, wk, 0).goto(jk);
        for (;;) {
          if (Tk.to != ck.to || !WR(Tk.active, ck.active) || Tk.point && (!ck.point || !NR(Tk.point, ck.point))) return !1;
          if (Tk.to > rk) return !0;
          Tk.next(), ck.next()
        }
      }
      static spans(kk, Rk, jk, rk) {
        let Yk = new gR(kk, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(Rk),
          Qk = Rk,
          wk = Yk.openStart;
        for (;;) {
          let kk = Math.min(Yk.to, jk);
          if (Yk.point) {
            let jk = Yk.activeForPoint(Yk.to),
              Tk = Yk.pointFrom < Rk ? jk.length + 1 : Yk.point.startSide < 0 ? jk.length : Math.min(jk.length, wk);
            rk.point(Qk, kk, Yk.point, jk, Tk, Yk.pointRank), wk = Math.min(Yk.openEnd(kk), jk.length)
          } else kk > Qk && (rk.span(Qk, kk, Yk.active, wk), wk = Yk.openEnd(kk));
          if (Yk.to > jk) return wk + (Yk.point && Yk.to > jk ? 1 : 0);
          Qk = Yk.to, Yk.next()
        }
      }
      static of (kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          jk = new sR;
        for (let rk of kk instanceof vR ? [kk] : Rk ? function(kk) {
            if (kk.length > 1)
              for (let Rk = kk[0], jk = 1; jk < kk.length; jk++) {
                let rk = kk[jk];
                if (fR(Rk, rk) > 0) return kk.slice().sort(fR);
                Rk = rk
              }
            return kk
          }(kk) : kk) jk.add(rk.from, rk.to, rk.value);
        return jk.finish()
      }
      static join(kk) {
        if (!kk.length) return VR.empty;
        let Rk = kk[kk.length - 1];
        for (let jk = kk.length - 2; jk >= 0; jk--)
          for (let rk = kk[jk]; rk != VR.empty; rk = rk.nextLayer) Rk = new VR(rk.chunkPos, rk.chunk, Rk, Math.max(rk.Mjk, Rk.Mjk));
        return Rk
      }
    }
    VR.empty = new VR([], [], null, -1), VR.empty.nextLayer = VR.empty;
    class sR {
      finishChunk(kk) {
        this.chunks.push(new iR(this.from, this.to, this.value, this.Mjk)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.Mjk), this.Mjk = -1, kk && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.Mjk = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(kk, Rk, jk) {
        this.addInner(kk, Rk, jk) || (this.nextLayer || (this.nextLayer = new sR)).add(kk, Rk, jk)
      }
      addInner(kk, Rk, jk) {
        let rk = kk - this.lastTo || jk.startSide - this.last.endSide;
        if (rk <= 0 && (kk - this.lastFrom || jk.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(rk < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = kk), this.from.push(kk - this.chunkStart), this.to.push(Rk - this.chunkStart), this.last = jk, this.lastFrom = kk, this.lastTo = Rk, this.value.push(jk), jk.point && (this.Mjk = Math.max(this.Mjk, Rk - kk)), !0)
      }
      addChunk(kk, Rk) {
        if ((kk - this.lastTo || Rk.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, Rk.Mjk), this.chunks.push(Rk), this.chunkPos.push(kk);
        let jk = Rk.value.length - 1;
        return this.last = Rk.value[jk], this.lastFrom = Rk.from[jk] + kk, this.lastTo = Rk.to[jk] + kk, !0
      }
      finish() {
        return this.finishInner(VR.empty)
      }
      finishInner(kk) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return kk;
        let Rk = VR.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(kk) : kk, this.setMaxPoint);
        return this.from = null, Rk
      }
    }

    function uR(kk, Rk, jk) {
      let rk = new Map;
      for (let Qk of kk)
        for (let kk = 0; kk < Qk.chunk.length; kk++) Qk.chunk[kk].Mjk <= 0 && rk.set(Qk.chunk[kk], Qk.chunkPos[kk]);
      let Yk = new Set;
      for (let Qk of Rk)
        for (let kk = 0; kk < Qk.chunk.length; kk++) {
          let Rk = rk.get(Qk.chunk[kk]);
          null == Rk || (jk ? jk.mapPos(Rk) : Rk) != Qk.chunkPos[kk] || (null === jk || void 0 === jk ? void 0 : jk.touchesRange(Rk, Rk + Qk.chunk[kk].length)) || Yk.add(Qk.chunk[kk])
        }
      return Yk
    }
    class PR {
      constructor(kk, Rk, jk) {
        let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = kk, this.skip = Rk, this.krk = jk, this.rank = rk
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(kk, Rk, !1), this
      }
      gotoInner(kk, Rk, jk) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let Rk = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(Rk) || this.layer.chunkEnd(this.chunkIndex) < kk || Rk.Mjk < this.krk)) break;
          this.chunkIndex++, jk = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let rk = this.layer.chunk[this.chunkIndex].findIndex(kk - this.layer.chunkPos[this.chunkIndex], Rk, !0);
          (!jk || this.rangeIndex < rk) && this.setRangeIndex(rk)
        }
        this.next()
      }
      forward(kk, Rk) {
        (this.to - kk || this.endSide - Rk) < 0 && this.gotoInner(kk, Rk, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let kk = this.layer.chunkPos[this.chunkIndex],
              Rk = this.layer.chunk[this.chunkIndex],
              jk = kk + Rk.from[this.rangeIndex];
            if (this.from = jk, this.to = kk + Rk.to[this.rangeIndex], this.value = Rk.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.krk < 0 || this.value.point && this.to - this.from >= this.krk) break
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
    class mR {
      constructor(kk) {
        this.heap = kk
      }
      static from(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          rk = [];
        for (let Yk = 0; Yk < kk.length; Yk++)
          for (let Qk = kk[Yk]; !Qk.isEmpty; Qk = Qk.nextLayer) Qk.Mjk >= jk && rk.push(new PR(Qk, Rk, jk, Yk));
        return 1 == rk.length ? rk[0] : new mR(rk)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let jk of this.heap) jk.goto(kk, Rk);
        for (let jk = this.heap.length >> 1; jk >= 0; jk--) hR(this.heap, jk);
        return this.next(), this
      }
      forward(kk, Rk) {
        for (let jk of this.heap) jk.forward(kk, Rk);
        for (let jk = this.heap.length >> 1; jk >= 0; jk--) hR(this.heap, jk);
        (this.to - kk || this.value.endSide - Rk) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let kk = this.heap[0];
          this.from = kk.from, this.to = kk.to, this.value = kk.value, this.rank = kk.rank, kk.value && kk.next(), hR(this.heap, 0)
        }
      }
    }

    function hR(kk, Rk) {
      for (let jk = kk[Rk];;) {
        let rk = 1 + (Rk << 1);
        if (rk >= kk.length) break;
        let Yk = kk[rk];
        if (rk + 1 < kk.length && Yk.compare(kk[rk + 1]) >= 0 && (Yk = kk[rk + 1], rk++), jk.compare(Yk) < 0) break;
        kk[rk] = jk, kk[Rk] = Yk, Rk = rk
      }
    }
    class gR {
      constructor(kk, Rk, jk) {
        this.krk = jk, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = mR.from(kk, Rk, jk)
      }
      goto(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(kk, Rk), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = kk, this.endSide = Rk, this.openStart = -1, this.next(), this
      }
      forward(kk, Rk) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - kk || this.active[this.minActive].endSide - Rk) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(kk, Rk)
      }
      removeActive(kk) {
        OR(this.active, kk), OR(this.activeTo, kk), OR(this.activeRank, kk), this.minActive = kj(this.active, this.activeTo)
      }
      addActive(kk) {
        let Rk = 0,
          {
            value: jk,
            to: rk,
            rank: Yk
          } = this.cursor;
        for (; Rk < this.activeRank.length && (Yk - this.activeRank[Rk] || rk - this.activeTo[Rk]) > 0;) Rk++;
        MR(this.active, Rk, jk), MR(this.activeTo, Rk, rk), MR(this.activeRank, Rk, Yk), kk && MR(kk, Rk, this.cursor.from), this.minActive = kj(this.active, this.activeTo)
      }
      next() {
        let kk = this.to,
          Rk = this.point;
        this.point = null;
        let jk = this.openStart < 0 ? [] : null;
        for (;;) {
          let rk = this.minActive;
          if (rk > -1 && (this.activeTo[rk] - this.cursor.from || this.active[rk].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[rk] > kk) {
              this.to = this.activeTo[rk], this.endSide = this.active[rk].endSide;
              break
            }
            this.removeActive(rk), jk && OR(jk, rk)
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
                if (!(Rk && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = kk, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = kk.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(jk), this.cursor.next()
            }
          }
        }
        if (jk) {
          this.openStart = 0;
          for (let Rk = jk.length - 1; Rk >= 0 && jk[Rk] < kk; Rk--) this.openStart++
        }
      }
      activeForPoint(kk) {
        if (!this.active.length) return this.active;
        let Rk = [];
        for (let jk = this.active.length - 1; jk >= 0 && !(this.activeRank[jk] < this.pointRank); jk--)(this.activeTo[jk] > kk || this.activeTo[jk] == kk && this.active[jk].endSide >= this.point.endSide) && Rk.push(this.active[jk]);
        return Rk.reverse()
      }
      openEnd(kk) {
        let Rk = 0;
        for (let jk = this.activeTo.length - 1; jk >= 0 && this.activeTo[jk] > kk; jk--) Rk++;
        return Rk
      }
    }

    function eR(kk, Rk, jk, rk, Yk, Qk) {
      kk.goto(Rk), jk.goto(rk);
      let wk = rk + Yk,
        Tk = rk,
        ck = rk - Rk,
        yk = !!Qk.boundChange;
      for (let Uk = !1;;) {
        let Rk = kk.to + ck - jk.to,
          rk = Rk || kk.endSide - jk.endSide,
          Yk = rk < 0 ? kk.to + ck : jk.to,
          Ak = Math.min(Yk, wk);
        if (kk.point || jk.point ? (kk.point && jk.point && NR(kk.point, jk.point) && WR(kk.activeForPoint(kk.to), jk.activeForPoint(jk.to)) || Qk.comparePoint(Tk, Ak, kk.point, jk.point), Uk = !1) : (Uk && Qk.boundChange(Tk), Ak > Tk && !WR(kk.active, jk.active) && Qk.compareRange(Tk, Ak, kk.active, jk.active), yk && Ak < wk && (Rk || kk.openEnd(Yk) != jk.openEnd(Yk)) && (Uk = !0)), Yk > wk) break;
        Tk = Yk, rk <= 0 && kk.next(), rk >= 0 && jk.next()
      }
    }

    function WR(kk, Rk) {
      if (kk.length != Rk.length) return !1;
      for (let jk = 0; jk < kk.length; jk++)
        if (kk[jk] != Rk[jk] && !NR(kk[jk], Rk[jk])) return !1;
      return !0
    }

    function OR(kk, Rk) {
      for (let jk = Rk, rk = kk.length - 1; jk < rk; jk++) kk[jk] = kk[jk + 1];
      kk.pop()
    }

    function MR(kk, Rk, jk) {
      for (let rk = kk.length - 1; rk >= Rk; rk--) kk[rk + 1] = kk[rk];
      kk[Rk] = jk
    }

    function kj(kk, Rk) {
      let jk = -1,
        rk = 1e9;
      for (let Yk = 0; Yk < Rk.length; Yk++)(Rk[Yk] - rk || kk[Yk].endSide - kk[jk].endSide) < 0 && (jk = Yk, rk = Rk[Yk]);
      return jk
    }

    function Rj(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kk.length,
        rk = 0;
      for (let Yk = 0; Yk < jk && Yk < kk.length;) 9 == kk.charCodeAt(Yk) ? (rk += Rk - rk % Rk, Yk++) : (rk++, Yk = Kk(kk, Yk));
      return rk
    }

    function jj(kk, Rk, jk, rk) {
      for (let Yk = 0, Qk = 0;;) {
        if (Qk >= Rk) return Yk;
        if (Yk == kk.length) break;
        Qk += 9 == kk.charCodeAt(Yk) ? jk - Qk % jk : 1, Yk = Kk(kk, Yk)
      }
      return !0 === rk ? -1 : kk.length
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);