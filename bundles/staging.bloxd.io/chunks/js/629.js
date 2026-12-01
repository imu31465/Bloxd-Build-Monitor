export const id = 629;
export const ids = [629];
export const modules = {
  54619: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => vL,
      g: () => ir,
      ChangeSet: () => nr,
      k: () => YL,
      m: () => Ar,
      n: () => DL,
      r: () => Xr,
      s: () => Fr,
      u: () => sL,
      x: () => AL,
      w: () => dL,
      B: () => JL,
      F: () => jL,
      I: () => zr,
      K: () => ar,
      L: () => gL,
      P: () => ur,
      R: () => Er,
      V: () => TL,
      W: () => rt,
      Z: () => fr,
      ab: () => Lt,
      bb: () => Hr
    });
    let pr = [],
      sr = [];

    function Kr(rr) {
      if (rr < 768) return !1;
      for (let Lr = 0, tr = pr.length;;) {
        let Kr = Lr + tr >> 1;
        if (rr < pr[Kr]) tr = Kr;
        else {
          if (!(rr >= sr[Kr])) return !0;
          Lr = Kr + 1
        }
        if (Lr == tr) return !1
      }
    }

    function Cr(rr) {
      return rr >= 127462 && rr <= 127487
    }(() => {
      let rr = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((rr => rr ? parseInt(rr, 36) : 1));
      for (let Lr = 0, tr = 0; Lr < rr.length; Lr++)(Lr % 2 ? sr : pr).push(tr += rr[Lr])
    })();
    const br = 8205;

    function kr(rr, Lr) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Sr : Rr)(rr, Lr, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function Sr(rr, Lr, tr) {
      if (Lr == rr.length) return Lr;
      Lr && yr(rr.charCodeAt(Lr)) && qr(rr.charCodeAt(Lr - 1)) && Lr--;
      let pr = Nr(rr, Lr);
      for (Lr += Br(pr); Lr < rr.length;) {
        let sr = Nr(rr, Lr);
        if (pr == br || sr == br || tr && Kr(sr)) Lr += Br(sr), pr = sr;
        else {
          if (!Cr(sr)) break;
          {
            let tr = 0,
              pr = Lr - 2;
            for (; pr >= 0 && Cr(Nr(rr, pr));) tr++, pr -= 2;
            if (tr % 2 == 0) break;
            Lr += 2
          }
        }
      }
      return Lr
    }

    function Rr(rr, Lr, tr) {
      for (; Lr > 0;) {
        let pr = Sr(rr, Lr - 2, tr);
        if (pr < Lr) return pr;
        Lr--
      }
      return 0
    }

    function Nr(rr, Lr) {
      let tr = rr.charCodeAt(Lr);
      if (!qr(tr) || Lr + 1 == rr.length) return tr;
      let pr = rr.charCodeAt(Lr + 1);
      return yr(pr) ? pr - 56320 + (tr - 55296 << 10) + 65536 : tr
    }

    function yr(rr) {
      return rr >= 56320 && rr < 57344
    }

    function qr(rr) {
      return rr >= 55296 && rr < 56320
    }

    function Br(rr) {
      return rr < 65536 ? 1 : 2
    }
    class ar {
      lineAt(rr) {
        if (rr < 0 || rr > this.length) throw new RangeError(`Invalid position ${rr} in document of length ${this.length}`);
        return this.lineInner(rr, !1, 1, 0)
      }
      line(rr) {
        if (rr < 1 || rr > this.lines) throw new RangeError(`Invalid line number ${rr} in ${this.lines}-line document`);
        return this.lineInner(rr, !0, 1, 0)
      }
      replace(rr, Lr, tr) {
        [rr, Lr] = lr(this, rr, Lr);
        let pr = [];
        return this.decompose(0, rr, pr, 2), tr.length && tr.decompose(0, tr.length, pr, 3), this.decompose(Lr, this.length, pr, 1), Zr.from(pr, this.length - (Lr - rr) + tr.length)
      }
      append(rr) {
        return this.replace(this.length, this.length, rr)
      }
      slice(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [rr, Lr] = lr(this, rr, Lr);
        let tr = [];
        return this.decompose(rr, Lr, tr, 0), Zr.from(tr, Lr - rr)
      }
      eq(rr) {
        if (rr == this) return !0;
        if (rr.length != this.length || rr.lines != this.lines) return !1;
        let Lr = this.scanIdentical(rr, 1),
          tr = this.length - this.scanIdentical(rr, -1),
          pr = new xr(this),
          sr = new xr(rr);
        for (let Kr = Lr, Cr = Lr;;) {
          if (pr.next(Kr), sr.next(Kr), Kr = 0, pr.lineBreak != sr.lineBreak || pr.done != sr.done || pr.value != sr.value) return !1;
          if (Cr += pr.value.length, pr.done || Cr >= tr) return !0
        }
      }
      iter() {
        return new xr(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new jr(this, rr, Lr)
      }
      iterLines(rr, Lr) {
        let tr;
        if (null == rr) tr = this.iter();
        else {
          null == Lr && (Lr = this.lines + 1);
          let pr = this.line(rr).from;
          tr = this.iterRange(pr, Math.max(pr, Lr == this.lines + 1 ? this.length : Lr <= 1 ? 0 : this.line(Lr - 1).to))
        }
        return new gr(tr)
      }
      toString() {
        return this.sliceString(0)
      }
      toJSON() {
        let rr = [];
        return this.flatten(rr), rr
      }
      constructor() {}
      static of (rr) {
        if (0 == rr.length) throw new RangeError("A document must have at least one line");
        return 1 != rr.length || rr[0] ? rr.length <= 32 ? new er(rr) : Zr.from(er.split(rr, [])) : ar.empty
      }
    }
    class er extends ar {
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(rr) {
          let Lr = -1;
          for (let tr of rr) Lr += tr.length + 1;
          return Lr
        }(rr);
        super(), this.text = rr, this.length = Lr
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(rr, Lr, tr, pr) {
        for (let sr = 0;; sr++) {
          let Kr = this.text[sr],
            Cr = pr + Kr.length;
          if ((Lr ? tr : Cr) >= rr) return new cr(pr, Cr, tr, Kr);
          pr = Cr + 1, tr++
        }
      }
      decompose(rr, Lr, tr, pr) {
        let sr = rr <= 0 && Lr >= this.length ? this : new er(wr(this.text, rr, Lr), Math.min(Lr, this.length) - Math.max(0, rr));
        if (1 & pr) {
          let rr = tr.pop(),
            Lr = vr(sr.text, rr.text.slice(), 0, sr.length);
          if (Lr.length <= 32) tr.push(new er(Lr, rr.length + sr.length));
          else {
            let rr = Lr.length >> 1;
            tr.push(new er(Lr.slice(0, rr)), new er(Lr.slice(rr)))
          }
        } else tr.push(sr)
      }
      replace(rr, Lr, tr) {
        if (!(tr instanceof er)) return super.replace(rr, Lr, tr);
        [rr, Lr] = lr(this, rr, Lr);
        let pr = vr(this.text, vr(tr.text, wr(this.text, 0, rr)), Lr),
          sr = this.length + tr.length - (Lr - rr);
        return pr.length <= 32 ? new er(pr, sr) : Zr.from(er.split(pr, []), sr)
      }
      sliceString(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [rr, Lr] = lr(this, rr, Lr);
        let pr = "";
        for (let sr = 0, Kr = 0; sr <= Lr && Kr < this.text.length; Kr++) {
          let Cr = this.text[Kr],
            br = sr + Cr.length;
          sr > rr && Kr && (pr += tr), rr < br && Lr > sr && (pr += Cr.slice(Math.max(0, rr - sr), Lr - sr)), sr = br + 1
        }
        return pr
      }
      flatten(rr) {
        for (let Lr of this.text) rr.push(Lr)
      }
      scanIdentical() {
        return 0
      }
      static split(rr, Lr) {
        let tr = [],
          pr = -1;
        for (let sr of rr) tr.push(sr), pr += sr.length + 1, 32 == tr.length && (Lr.push(new er(tr, pr)), tr = [], pr = -1);
        return pr > -1 && Lr.push(new er(tr, pr)), Lr
      }
    }
    class Zr extends ar {
      constructor(rr, Lr) {
        super(), this.children = rr, this.length = Lr, this.lines = 0;
        for (let tr of rr) this.lines += tr.lines
      }
      lineInner(rr, Lr, tr, pr) {
        for (let sr = 0;; sr++) {
          let Kr = this.children[sr],
            Cr = pr + Kr.length,
            br = tr + Kr.lines - 1;
          if ((Lr ? br : Cr) >= rr) return Kr.lineInner(rr, Lr, tr, pr);
          pr = Cr + 1, tr = br + 1
        }
      }
      decompose(rr, Lr, tr, pr) {
        for (let sr = 0, Kr = 0; Kr <= Lr && sr < this.children.length; sr++) {
          let Cr = this.children[sr],
            br = Kr + Cr.length;
          if (rr <= br && Lr >= Kr) {
            let sr = pr & ((Kr <= rr ? 1 : 0) | (br >= Lr ? 2 : 0));
            Kr >= rr && br <= Lr && !sr ? tr.push(Cr) : Cr.decompose(rr - Kr, Lr - Kr, tr, sr)
          }
          Kr = br + 1
        }
      }
      replace(rr, Lr, tr) {
        if ([rr, Lr] = lr(this, rr, Lr), tr.lines < this.lines)
          for (let pr = 0, sr = 0; pr < this.children.length; pr++) {
            let Kr = this.children[pr],
              Cr = sr + Kr.length;
            if (rr >= sr && Lr <= Cr) {
              let br = Kr.replace(rr - sr, Lr - sr, tr),
                kr = this.lines - Kr.lines + br.lines;
              if (br.lines < kr >> 4 && br.lines > kr >> 6) {
                let sr = this.children.slice();
                return sr[pr] = br, new Zr(sr, this.length - (Lr - rr) + tr.length)
              }
              return super.replace(sr, Cr, br)
            }
            sr = Cr + 1
          }
        return super.replace(rr, Lr, tr)
      }
      sliceString(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [rr, Lr] = lr(this, rr, Lr);
        let pr = "";
        for (let sr = 0, Kr = 0; sr < this.children.length && Kr <= Lr; sr++) {
          let Cr = this.children[sr],
            br = Kr + Cr.length;
          Kr > rr && sr && (pr += tr), rr < br && Lr > Kr && (pr += Cr.sliceString(rr - Kr, Lr - Kr, tr)), Kr = br + 1
        }
        return pr
      }
      flatten(rr) {
        for (let Lr of this.children) Lr.flatten(rr)
      }
      scanIdentical(rr, Lr) {
        if (!(rr instanceof Zr)) return 0;
        let tr = 0,
          [pr, sr, Kr, Cr] = Lr > 0 ? [0, 0, this.children.length, rr.children.length] : [this.children.length - 1, rr.children.length - 1, -1, -1];
        for (;; pr += Lr, sr += Lr) {
          if (pr == Kr || sr == Cr) return tr;
          let br = this.children[pr],
            kr = rr.children[sr];
          if (br != kr) return tr + br.scanIdentical(kr, Lr);
          tr += br.length + 1
        }
      }
      static from(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr.reduce(((rr, Lr) => rr + Lr.length + 1), -1),
          tr = 0;
        for (let yr of rr) tr += yr.lines;
        if (tr < 32) {
          let tr = [];
          for (let Lr of rr) Lr.flatten(tr);
          return new er(tr, Lr)
        }
        let pr = Math.max(32, tr >> 5),
          sr = pr << 1,
          Kr = pr >> 1,
          Cr = [],
          br = 0,
          kr = -1,
          Sr = [];

        function Rr(rr) {
          let Lr;
          if (rr.lines > sr && rr instanceof Zr)
            for (let tr of rr.children) Rr(tr);
          else rr.lines > Kr && (br > Kr || !br) ? (Nr(), Cr.push(rr)) : rr instanceof er && br && (Lr = Sr[Sr.length - 1]) instanceof er && rr.lines + Lr.lines <= 32 ? (br += rr.lines, kr += rr.length + 1, Sr[Sr.length - 1] = new er(Lr.text.concat(rr.text), Lr.length + 1 + rr.length)) : (br + rr.lines > pr && Nr(), br += rr.lines, kr += rr.length + 1, Sr.push(rr))
        }

        function Nr() {
          0 != br && (Cr.push(1 == Sr.length ? Sr[0] : Zr.from(Sr, kr)), kr = -1, br = Sr.length = 0)
        }
        for (let yr of rr) Rr(yr);
        return Nr(), 1 == Cr.length ? Cr[0] : new Zr(Cr, Lr)
      }
    }

    function vr(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let sr = 0, Kr = 0, Cr = !0; Kr < rr.length && sr <= pr; Kr++) {
        let br = rr[Kr],
          kr = sr + br.length;
        kr >= tr && (kr > pr && (br = br.slice(0, pr - sr)), sr < tr && (br = br.slice(tr - sr)), Cr ? (Lr[Lr.length - 1] += br, Cr = !1) : Lr.push(br)), sr = kr + 1
      }
      return Lr
    }

    function wr(rr, Lr, tr) {
      return vr(rr, [""], Lr, tr)
    }
    ar.empty = new er([""], 0);
    class xr {
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = Lr, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [rr], this.offsets = [Lr > 0 ? 1 : (rr instanceof er ? rr.text.length : rr.children.length) << 1]
      }
      nextInner(rr, Lr) {
        for (this.done = this.lineBreak = !1;;) {
          let tr = this.nodes.length - 1,
            pr = this.nodes[tr],
            sr = this.offsets[tr],
            Kr = sr >> 1,
            Cr = pr instanceof er ? pr.text.length : pr.children.length;
          if (Kr == (Lr > 0 ? Cr : 0)) {
            if (0 == tr) return this.done = !0, this.value = "", this;
            Lr > 0 && this.offsets[tr - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & sr) == (Lr > 0 ? 0 : 1)) {
            if (this.offsets[tr] += Lr, 0 == rr) return this.lineBreak = !0, this.value = "\n", this;
            rr--
          } else if (pr instanceof er) {
            let sr = pr.text[Kr + (Lr < 0 ? -1 : 0)];
            if (this.offsets[tr] += Lr, sr.length > Math.max(0, rr)) return this.value = 0 == rr ? sr : Lr > 0 ? sr.slice(rr) : sr.slice(0, sr.length - rr), this;
            rr -= sr.length
          } else {
            let sr = pr.children[Kr + (Lr < 0 ? -1 : 0)];
            rr > sr.length ? (rr -= sr.length, this.offsets[tr] += Lr) : (Lr < 0 && this.offsets[tr]--, this.nodes.push(sr), this.offsets.push(Lr > 0 ? 1 : (sr instanceof er ? sr.text.length : sr.children.length) << 1))
          }
        }
      }
      next() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return rr < 0 && (this.nextInner(-rr, -this.dir), rr = this.value.length), this.nextInner(rr, this.dir)
      }
    }
    class jr {
      constructor(rr, Lr, tr) {
        this.value = "", this.done = !1, this.cursor = new xr(rr, Lr > tr ? -1 : 1), this.pos = Lr > tr ? rr.length : 0, this.from = Math.min(Lr, tr), this.to = Math.max(Lr, tr)
      }
      nextInner(rr, Lr) {
        if (Lr < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        rr += Math.max(0, Lr < 0 ? this.pos - this.to : this.from - this.pos);
        let tr = Lr < 0 ? this.pos - this.from : this.to - this.pos;
        rr > tr && (rr = tr), tr -= rr;
        let {
          value: pr
        } = this.cursor.next(rr);
        return this.pos += (pr.length + rr) * Lr, this.value = pr.length <= tr ? pr : Lr < 0 ? pr.slice(pr.length - tr) : pr.slice(0, tr), this.done = !this.value, this
      }
      next() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return rr < 0 ? rr = Math.max(rr, this.from - this.pos) : rr > 0 && (rr = Math.min(rr, this.to - this.pos)), this.nextInner(rr, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class gr {
      constructor(rr) {
        this.inner = rr, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: Lr,
            lineBreak: tr,
            value: pr
          } = this.inner.next(rr);
        return Lr && this.afterBreak ? (this.value = "", this.afterBreak = !1) : Lr ? (this.done = !0, this.value = "") : tr ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = pr, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (ar.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, xr.prototype[Symbol.iterator] = jr.prototype[Symbol.iterator] = gr.prototype[Symbol.iterator] = function() {
      return this
    });
    class cr {
      constructor(rr, Lr, tr, pr) {
        this.from = rr, this.to = Lr, this.number = tr, this.text = pr
      }
      get length() {
        return this.to - this.from
      }
    }

    function lr(rr, Lr, tr) {
      return [Lr = Math.max(0, Math.min(rr.length, Lr)), Math.max(Lr, Math.min(rr.length, tr))]
    }

    function fr(rr, Lr) {
      return kr(rr, Lr, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function ur(rr, Lr) {
      let tr = rr.charCodeAt(Lr);
      if (!((pr = tr) >= 55296 && pr < 56320) || Lr + 1 == rr.length) return tr;
      var pr;
      let sr = rr.charCodeAt(Lr + 1);
      return function(rr) {
        return rr >= 56320 && rr < 57344
      }(sr) ? sr - 56320 + (tr - 55296 << 10) + 65536 : tr
    }

    function Hr(rr) {
      return rr <= 65535 ? String.fromCharCode(rr) : (rr -= 65536, String.fromCharCode(55296 + (rr >> 10), 56320 + (1023 & rr)))
    }

    function Er(rr) {
      return rr < 65536 ? 1 : 2
    }
    const Yr = /\r\n?|\n/;
    var Fr = function(rr) {
      return rr[rr.Simple = 0] = "Simple", rr[rr.TrackDel = 1] = "TrackDel", rr[rr.TrackBefore = 2] = "TrackBefore", rr[rr.TrackAfter = 3] = "TrackAfter", rr
    }(Fr || (Fr = {}));
    class ir {
      constructor(rr) {
        this.sections = rr
      }
      get length() {
        let rr = 0;
        for (let Lr = 0; Lr < this.sections.length; Lr += 2) rr += this.sections[Lr];
        return rr
      }
      get newLength() {
        let rr = 0;
        for (let Lr = 0; Lr < this.sections.length; Lr += 2) {
          let tr = this.sections[Lr + 1];
          rr += tr < 0 ? this.sections[Lr] : tr
        }
        return rr
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(rr) {
        for (let Lr = 0, tr = 0, pr = 0; Lr < this.sections.length;) {
          let sr = this.sections[Lr++],
            Kr = this.sections[Lr++];
          Kr < 0 ? (rr(tr, pr, sr), pr += sr) : pr += Kr, tr += sr
        }
      }
      iterChangedRanges(rr) {
        Jr(this, rr, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let rr = [];
        for (let Lr = 0; Lr < this.sections.length;) {
          let tr = this.sections[Lr++],
            pr = this.sections[Lr++];
          pr < 0 ? rr.push(tr, pr) : rr.push(pr, tr)
        }
        return new ir(rr)
      }
      composeDesc(rr) {
        return this.empty ? rr : rr.empty ? this : Pr(this, rr)
      }
      mapDesc(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return rr.empty ? this : Wr(this, rr, Lr)
      }
      mapPos(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Fr.Simple,
          pr = 0,
          sr = 0;
        for (let Kr = 0; Kr < this.sections.length;) {
          let Cr = this.sections[Kr++],
            br = this.sections[Kr++],
            kr = pr + Cr;
          if (br < 0) {
            if (kr > rr) return sr + (rr - pr);
            sr += Cr
          } else {
            if (tr != Fr.Simple && kr >= rr && (tr == Fr.TrackDel && pr < rr && kr > rr || tr == Fr.TrackBefore && pr < rr || tr == Fr.TrackAfter && kr > rr)) return null;
            if (kr > rr || kr == rr && Lr < 0 && !Cr) return rr == pr || Lr < 0 ? sr : sr + br;
            sr += br
          }
          pr = kr
        }
        if (rr > pr) throw new RangeError(`Position ${rr} is out of range for changeset of length ${pr}`);
        return sr
      }
      touchesRange(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr;
        for (let tr = 0, pr = 0; tr < this.sections.length && pr <= Lr;) {
          let sr = pr + this.sections[tr++];
          if (this.sections[tr++] >= 0 && pr <= Lr && sr >= rr) return !(pr < rr && sr > Lr) || "cover";
          pr = sr
        }
        return !1
      }
      toString() {
        let rr = "";
        for (let Lr = 0; Lr < this.sections.length;) {
          let tr = this.sections[Lr++],
            pr = this.sections[Lr++];
          rr += (rr ? " " : "") + tr + (pr >= 0 ? ":" + pr : "")
        }
        return rr
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(rr) {
        if (!Array.isArray(rr) || rr.length % 2 || rr.some((rr => "number" != typeof rr))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new ir(rr)
      }
      static create(rr) {
        return new ir(rr)
      }
    }
    class nr extends ir {
      constructor(rr, Lr) {
        super(rr), this.inserted = Lr
      }
      apply(rr) {
        if (this.length != rr.length) throw new RangeError("Applying change set to a document with the wrong length");
        return Jr(this, ((Lr, tr, pr, sr, Kr) => rr = rr.replace(pr, pr + (tr - Lr), Kr)), !1), rr
      }
      mapDesc(rr) {
        return Wr(this, rr, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(rr) {
        let Lr = this.sections.slice(),
          tr = [];
        for (let pr = 0, sr = 0; pr < Lr.length; pr += 2) {
          let Kr = Lr[pr],
            Cr = Lr[pr + 1];
          if (Cr >= 0) {
            Lr[pr] = Cr, Lr[pr + 1] = Kr;
            let br = pr >> 1;
            for (; tr.length < br;) tr.push(ar.empty);
            tr.push(Kr ? rr.slice(sr, sr + Kr) : ar.empty)
          }
          sr += Kr
        }
        return new nr(Lr, tr)
      }
      compose(rr) {
        return this.empty ? rr : rr.empty ? this : Pr(this, rr, !0)
      }
      map(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return rr.empty ? this : Wr(this, rr, Lr, !0)
      }
      iterChanges(rr) {
        Jr(this, rr, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return ir.create(this.sections)
      }
      filter(rr) {
        let Lr = [],
          tr = [],
          pr = [],
          sr = new or(this);
        rr: for (let Kr = 0, Cr = 0;;) {
          let br = Kr == rr.length ? 1e9 : rr[Kr++];
          for (; Cr < br || Cr == br && 0 == sr.len;) {
            if (sr.done) break rr;
            let rr = Math.min(sr.len, br - Cr);
            Dr(pr, rr, -1);
            let Kr = -1 == sr.ins ? -1 : 0 == sr.off ? sr.ins : 0;
            Dr(Lr, rr, Kr), Kr > 0 && Tr(tr, Lr, sr.text), sr.forward(rr), Cr += rr
          }
          let kr = rr[Kr++];
          for (; Cr < kr;) {
            if (sr.done) break rr;
            let rr = Math.min(sr.len, kr - Cr);
            Dr(Lr, rr, -1), Dr(pr, rr, -1 == sr.ins ? -1 : 0 == sr.off ? sr.ins : 0), sr.forward(rr), Cr += rr
          }
        }
        return {
          changes: new nr(Lr, tr),
          filtered: ir.create(pr)
        }
      }
      toJSON() {
        let rr = [];
        for (let Lr = 0; Lr < this.sections.length; Lr += 2) {
          let tr = this.sections[Lr],
            pr = this.sections[Lr + 1];
          pr < 0 ? rr.push(tr) : 0 == pr ? rr.push([tr]) : rr.push([tr].concat(this.inserted[Lr >> 1].toJSON()))
        }
        return rr
      }
      static of (rr, Lr, tr) {
        let pr = [],
          sr = [],
          Kr = 0,
          Cr = null;

        function br() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !pr.length) return;
          Kr < Lr && Dr(pr, Lr - Kr, -1);
          let rr = new nr(pr, sr);
          Cr = Cr ? Cr.compose(rr.map(Cr)) : rr, pr = [], sr = [], Kr = 0
        }
        return function rr(kr) {
          if (Array.isArray(kr))
            for (let Lr of kr) rr(Lr);
          else if (kr instanceof nr) {
            if (kr.length != Lr) throw new RangeError(`Mismatched change set length (got ${kr.length}, expected ${Lr})`);
            br(), Cr = Cr ? Cr.compose(kr.map(Cr)) : kr
          } else {
            let {
              from: rr,
              to: Cr = rr,
              insert: Sr
            } = kr;
            if (rr > Cr || rr < 0 || Cr > Lr) throw new RangeError(`Invalid change range ${rr} to ${Cr} (in doc of length ${Lr})`);
            let Rr = Sr ? "string" == typeof Sr ? ar.of(Sr.split(tr || Yr)) : Sr : ar.empty,
              Nr = Rr.length;
            if (rr == Cr && 0 == Nr) return;
            rr < Kr && br(), rr > Kr && Dr(pr, rr - Kr, -1), Dr(pr, Cr - rr, Nr), Tr(sr, pr, Rr), Kr = Cr
          }
        }(rr), br(!Cr), Cr
      }
      static empty(rr) {
        return new nr(rr ? [rr, -1] : [], [])
      }
      static fromJSON(rr) {
        if (!Array.isArray(rr)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let Lr = [],
          tr = [];
        for (let pr = 0; pr < rr.length; pr++) {
          let sr = rr[pr];
          if ("number" == typeof sr) Lr.push(sr, -1);
          else {
            if (!Array.isArray(sr) || "number" != typeof sr[0] || sr.some(((rr, Lr) => Lr && "string" != typeof rr))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == sr.length) Lr.push(sr[0], 0);
            else {
              for (; tr.length < pr;) tr.push(ar.empty);
              tr[pr] = ar.of(sr.slice(1)), Lr.push(sr[0], tr[pr].length)
            }
          }
        }
        return new nr(Lr, tr)
      }
      static createSet(rr, Lr) {
        return new nr(rr, Lr)
      }
    }

    function Dr(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == Lr && tr <= 0) return;
      let sr = rr.length - 2;
      sr >= 0 && tr <= 0 && tr == rr[sr + 1] ? rr[sr] += Lr : sr >= 0 && 0 == Lr && 0 == rr[sr] ? rr[sr + 1] += tr : pr ? (rr[sr] += Lr, rr[sr + 1] += tr) : rr.push(Lr, tr)
    }

    function Tr(rr, Lr, tr) {
      if (0 == tr.length) return;
      let pr = Lr.length - 2 >> 1;
      if (pr < rr.length) rr[rr.length - 1] = rr[rr.length - 1].append(tr);
      else {
        for (; rr.length < pr;) rr.push(ar.empty);
        rr.push(tr)
      }
    }

    function Jr(rr, Lr, tr) {
      let pr = rr.inserted;
      for (let sr = 0, Kr = 0, Cr = 0; Cr < rr.sections.length;) {
        let br = rr.sections[Cr++],
          kr = rr.sections[Cr++];
        if (kr < 0) sr += br, Kr += br;
        else {
          let Sr = sr,
            Rr = Kr,
            Nr = ar.empty;
          for (; Sr += br, Rr += kr, kr && pr && (Nr = Nr.append(pr[Cr - 2 >> 1])), !(tr || Cr == rr.sections.length || rr.sections[Cr + 1] < 0);) br = rr.sections[Cr++], kr = rr.sections[Cr++];
          Lr(sr, Sr, Kr, Rr, Nr), sr = Sr, Kr = Rr
        }
      }
    }

    function Wr(rr, Lr, tr) {
      let pr = [],
        sr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        Kr = new or(rr),
        Cr = new or(Lr),
        br = 0;
      for (let kr = -1;;) {
        if (++br > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (Kr.done && Cr.len || Cr.done && Kr.len) throw new Error("Mismatched change set lengths");
        if (-1 == Kr.ins && -1 == Cr.ins) {
          let rr = Math.min(Kr.len, Cr.len);
          Dr(pr, rr, -1), Kr.forward(rr), Cr.forward(rr)
        } else if (Cr.ins >= 0 && (Kr.ins < 0 || kr == Kr.i || 0 == Kr.off && (Cr.len < Kr.len || Cr.len == Kr.len && !tr))) {
          let rr = Cr.len;
          for (Dr(pr, Cr.ins, -1); rr;) {
            if (++br > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let Lr = Math.min(Kr.len, rr);
            Kr.ins >= 0 && kr < Kr.i && Kr.len <= Lr && (Dr(pr, 0, Kr.ins), sr && Tr(sr, pr, Kr.text), kr = Kr.i), Kr.forward(Lr), rr -= Lr
          }
          Cr.next()
        } else {
          if (!(Kr.ins >= 0)) {
            if (Kr.done && Cr.done) return sr ? nr.createSet(pr, sr) : ir.create(pr);
            throw new Error("Mismatched change set lengths")
          } {
            let rr = 0,
              Lr = Kr.len;
            for (; Lr;) {
              if (++br > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == Cr.ins) {
                let tr = Math.min(Lr, Cr.len);
                rr += tr, Lr -= tr, Cr.forward(tr)
              } else {
                if (!(0 == Cr.ins && Cr.len < Lr)) break;
                Lr -= Cr.len, Cr.next()
              }
            }
            Dr(pr, rr, kr < Kr.i ? Kr.ins : 0), sr && kr < Kr.i && Tr(sr, pr, Kr.text), kr = Kr.i, Kr.forward(Kr.len - Lr)
          }
        }
      }
    }

    function Pr(rr, Lr) {
      let tr = [],
        pr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        sr = new or(rr),
        Kr = new or(Lr),
        Cr = 0;
      for (let br = !1;;) {
        if (++Cr > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (sr.done && Kr.done) return pr ? nr.createSet(tr, pr) : ir.create(tr);
        if (0 == sr.ins) Dr(tr, sr.len, 0, br), sr.next();
        else if (0 != Kr.len || Kr.done) {
          if (sr.done || Kr.done) throw new Error("Mismatched change set lengths");
          {
            let rr = Math.min(sr.len2, Kr.len),
              Lr = tr.length;
            if (-1 == sr.ins) {
              let Lr = -1 == Kr.ins ? -1 : Kr.off ? 0 : Kr.ins;
              Dr(tr, rr, Lr, br), pr && Lr && Tr(pr, tr, Kr.text)
            } else - 1 == Kr.ins ? (Dr(tr, sr.off ? 0 : sr.len, rr, br), pr && Tr(pr, tr, sr.textBit(rr))) : (Dr(tr, sr.off ? 0 : sr.len, Kr.off ? 0 : Kr.ins, br), pr && !Kr.off && Tr(pr, tr, Kr.text));
            br = (sr.ins > rr || Kr.ins >= 0 && Kr.len > rr) && (br || tr.length > Lr), sr.forward2(rr), Kr.forward(rr)
          }
        } else Dr(tr, 0, Kr.ins, br), pr && Tr(pr, tr, Kr.text), Kr.next()
      }
    }
    class or {
      constructor(rr) {
        this.set = rr, this.i = 0, this.next()
      }
      next() {
        let {
          sections: rr
        } = this.set;
        this.i < rr.length ? (this.len = rr[this.i++], this.ins = rr[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
      }
      get done() {
        return -2 == this.ins
      }
      get len2() {
        return this.ins < 0 ? this.len : this.ins
      }
      get text() {
        let {
          inserted: rr
        } = this.set, Lr = this.i - 2 >> 1;
        return Lr >= rr.length ? ar.empty : rr[Lr]
      }
      textBit(rr) {
        let {
          inserted: Lr
        } = this.set, tr = this.i - 2 >> 1;
        return tr >= Lr.length && !rr ? ar.empty : Lr[tr].slice(this.off, null == rr ? void 0 : this.off + rr)
      }
      forward(rr) {
        rr == this.len ? this.next() : (this.len -= rr, this.off += rr)
      }
      forward2(rr) {
        -1 == this.ins ? this.forward(rr) : rr == this.ins ? this.next() : (this.ins -= rr, this.off += rr)
      }
    }
    class Or {
      constructor(rr, Lr, tr) {
        this.from = rr, this.to = Lr, this.flags = tr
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
        let rr = 7 & this.flags;
        return 7 == rr ? null : rr
      }
      get goalColumn() {
        let rr = this.flags >> 6;
        return 16777215 == rr ? void 0 : rr
      }
      map(rr) {
        let Lr, tr, pr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? Lr = tr = rr.mapPos(this.from, pr) : (Lr = rr.mapPos(this.from, 1), tr = rr.mapPos(this.to, -1)), Lr == this.from && tr == this.to ? this : new Or(Lr, tr, this.flags)
      }
      extend(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr,
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (rr <= this.anchor && Lr >= this.anchor) return Ar.range(rr, Lr, void 0, void 0, tr);
        let pr = Math.abs(rr - this.anchor) > Math.abs(Lr - this.anchor) ? rr : Lr;
        return Ar.range(this.anchor, pr, void 0, void 0, tr)
      }
      eq(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == rr.anchor && this.head == rr.head && this.goalColumn == rr.goalColumn && (!Lr || !this.empty || this.assoc == rr.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(rr) {
        if (!rr || "number" != typeof rr.anchor || "number" != typeof rr.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return Ar.range(rr.anchor, rr.head)
      }
      static create(rr, Lr, tr) {
        return new Or(rr, Lr, tr)
      }
    }
    class Ar {
      constructor(rr, Lr) {
        this.Ye = rr, this.mainIndex = Lr
      }
      map(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return rr.empty ? this : Ar.create(this.Ye.map((tr => tr.map(rr, Lr))), this.mainIndex)
      }
      eq(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.Ye.length != rr.Ye.length || this.mainIndex != rr.mainIndex) return !1;
        for (let tr = 0; tr < this.Ye.length; tr++)
          if (!this.Ye[tr].eq(rr.Ye[tr], Lr)) return !1;
        return !0
      }
      get main() {
        return this.Ye[this.mainIndex]
      }
      asSingle() {
        return 1 == this.Ye.length ? this : new Ar([this.main], 0)
      }
      addRange(rr) {
        let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return Ar.create([rr].concat(this.Ye), Lr ? 0 : this.mainIndex + 1)
      }
      replaceRange(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          tr = this.Ye.slice();
        return tr[Lr] = rr, Ar.create(tr, this.mainIndex)
      }
      toJSON() {
        return {
          Ye: this.Ye.map((rr => rr.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(rr) {
        if (!rr || !Array.isArray(rr.Ye) || "number" != typeof rr.main || rr.main >= rr.Ye.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new Ar(rr.Ye.map((rr => Or.fromJSON(rr))), rr.main)
      }
      static single(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr;
        return new Ar([Ar.range(rr, Lr)], 0)
      }
      static create(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == rr.length) throw new RangeError("A selection needs at least one range");
        for (let tr = 0, pr = 0; pr < rr.length; pr++) {
          let sr = rr[pr];
          if (sr.empty ? sr.from <= tr : sr.from < tr) return Ar.normalized(rr.slice(), Lr);
          tr = sr.to
        }
        return new Ar(rr, Lr)
      }
      static cursor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          tr = arguments.length > 2 ? arguments[2] : void 0,
          pr = arguments.length > 3 ? arguments[3] : void 0;
        return Or.create(rr, rr, (0 == Lr ? 0 : Lr < 0 ? 8 : 16) | (null == tr ? 7 : Math.min(6, tr)) | (null !== pr && void 0 !== pr ? pr : 16777215) << 6)
      }
      static range(rr, Lr, tr, pr, sr) {
        let Kr = (null !== tr && void 0 !== tr ? tr : 16777215) << 6 | (null == pr ? 7 : Math.min(6, pr));
        return sr || rr == Lr || (sr = Lr < rr ? 1 : -1), Lr < rr ? Or.create(Lr, rr, 48 | Kr) : Or.create(rr, Lr, (sr ? sr < 0 ? 8 : 16 : 0) | Kr)
      }
      static normalized(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          tr = rr[Lr];
        rr.sort(((rr, Lr) => rr.from - Lr.from)), Lr = rr.indexOf(tr);
        for (let pr = 1; pr < rr.length; pr++) {
          let tr = rr[pr],
            sr = rr[pr - 1];
          if (tr.empty ? tr.from <= sr.to : tr.from < sr.to) {
            let Kr = sr.from,
              Cr = Math.max(tr.to, sr.to);
            pr <= Lr && Lr--, rr.splice(--pr, 2, tr.anchor > tr.head ? Ar.range(Cr, Kr) : Ar.range(Kr, Cr))
          }
        }
        return new Ar(rr, Lr)
      }
    }

    function dr(rr, Lr) {
      for (let tr of rr.Ye)
        if (tr.to > Lr) throw new RangeError("Selection points outside of document")
    }
    let Ir = 0;
    class Xr {
      constructor(rr, Lr, tr, pr, sr) {
        this.combine = rr, this.compareInput = Lr, this.compare = tr, this.isStatic = pr, this.id = Ir++, this.default = rr([]), this.extensions = "function" == typeof sr ? sr(this) : sr
      }
      get reader() {
        return this
      }
      static define() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new Xr(rr.combine || (rr => rr), rr.compareInput || ((rr, Lr) => rr === Lr), rr.compare || (rr.combine ? (rr, Lr) => rr === Lr : Mr), !!rr.static, rr.enables)
      }
      of(rr) {
        return new hr([], this, 0, rr)
      }
      compute(rr, Lr) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new hr(rr, this, 1, Lr)
      }
      computeN(rr, Lr) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new hr(rr, this, 2, Lr)
      }
      from(rr, Lr) {
        return Lr || (Lr = rr => rr), this.compute([rr], (tr => Lr(tr.field(rr))))
      }
    }

    function Mr(rr, Lr) {
      return rr == Lr || rr.length == Lr.length && rr.every(((rr, tr) => rr === Lr[tr]))
    }
    class hr {
      constructor(rr, Lr, tr, pr) {
        this.dependencies = rr, this.facet = Lr, this.type = tr, this.value = pr, this.id = Ir++
      }
      dynamicSlot(rr) {
        var Lr;
        let tr = this.value,
          pr = this.facet.compareInput,
          sr = this.id,
          Kr = rr[sr] >> 1,
          Cr = 2 == this.type,
          br = !1,
          kr = !1,
          Sr = [];
        for (let Rr of this.dependencies) "doc" == Rr ? br = !0 : "selection" == Rr ? kr = !0 : 0 == (1 & (null !== (Lr = rr[Rr.id]) && void 0 !== Lr ? Lr : 1)) && Sr.push(rr[Rr.id]);
        return {
          create: rr => (rr.values[Kr] = tr(rr), 1),
          update(rr, Lr) {
            if (br && Lr.docChanged || kr && (Lr.docChanged || Lr.selection) || Gr(rr, Sr)) {
              let Lr = tr(rr);
              if (Cr ? !mr(Lr, rr.values[Kr], pr) : !pr(Lr, rr.values[Kr])) return rr.values[Kr] = Lr, 1
            }
            return 0
          },
          reconfigure: (rr, Lr) => {
            let br, kr = Lr.config.address[sr];
            if (null != kr) {
              let sr = RL(Lr, kr);
              if (this.dependencies.every((tr => tr instanceof Xr ? Lr.facet(tr) === rr.facet(tr) : !(tr instanceof zr) || Lr.field(tr, !1) == rr.field(tr, !1))) || (Cr ? mr(br = tr(rr), sr, pr) : pr(br = tr(rr), sr))) return rr.values[Kr] = sr, 0
            } else br = tr(rr);
            return rr.values[Kr] = br, 1
          }
        }
      }
    }

    function mr(rr, Lr, tr) {
      if (rr.length != Lr.length) return !1;
      for (let pr = 0; pr < rr.length; pr++)
        if (!tr(rr[pr], Lr[pr])) return !1;
      return !0
    }

    function Gr(rr, Lr) {
      let tr = !1;
      for (let pr of Lr) 1 & SL(rr, pr) && (tr = !0);
      return tr
    }

    function Qr(rr, Lr, tr) {
      let pr = tr.map((Lr => rr[Lr.id])),
        sr = tr.map((rr => rr.type)),
        Kr = pr.filter((rr => !(1 & rr))),
        Cr = rr[Lr.id] >> 1;

      function br(rr) {
        let tr = [];
        for (let Lr = 0; Lr < pr.length; Lr++) {
          let Kr = RL(rr, pr[Lr]);
          if (2 == sr[Lr])
            for (let rr of Kr) tr.push(rr);
          else tr.push(Kr)
        }
        return Lr.combine(tr)
      }
      return {
        create(rr) {
          for (let Lr of pr) SL(rr, Lr);
          return rr.values[Cr] = br(rr), 1
        },
        update(rr, tr) {
          if (!Gr(rr, Kr)) return 0;
          let pr = br(rr);
          return Lr.compare(pr, rr.values[Cr]) ? 0 : (rr.values[Cr] = pr, 1)
        },
        reconfigure(rr, sr) {
          let Kr = Gr(rr, pr),
            kr = sr.config.facets[Lr.id],
            Sr = sr.facet(Lr);
          if (kr && !Kr && Mr(tr, kr)) return rr.values[Cr] = Sr, 0;
          let Rr = br(rr);
          return Lr.compare(Rr, Sr) ? (rr.values[Cr] = Sr, 0) : (rr.values[Cr] = Rr, 1)
        }
      }
    }
    const Vr = Xr.define({
      static: !0
    });
    class zr {
      constructor(rr, Lr, tr, pr, sr) {
        this.id = rr, this.createF = Lr, this.updateF = tr, this.compareF = pr, this.spec = sr, this.provides = void 0
      }
      static define(rr) {
        let Lr = new zr(Ir++, rr.create, rr.update, rr.compare || ((rr, Lr) => rr === Lr), rr);
        return rr.provide && (Lr.provides = rr.provide(Lr)), Lr
      }
      create(rr) {
        let Lr = rr.facet(Vr).find((rr => rr.field == this));
        return ((null === Lr || void 0 === Lr ? void 0 : Lr.create) || this.createF)(rr)
      }
      slot(rr) {
        let Lr = rr[this.id] >> 1;
        return {
          create: rr => (rr.values[Lr] = this.create(rr), 1),
          update: (rr, tr) => {
            let pr = rr.values[Lr],
              sr = this.updateF(pr, tr);
            return this.compareF(pr, sr) ? 0 : (rr.values[Lr] = sr, 1)
          },
          reconfigure: (rr, tr) => {
            let pr, sr = rr.facet(Vr),
              Kr = tr.facet(Vr);
            return (pr = sr.find((rr => rr.field == this))) && pr != Kr.find((rr => rr.field == this)) ? (rr.values[Lr] = pr.create(rr), 1) : null != tr.config.address[this.id] ? (rr.values[Lr] = tr.field(this), 0) : (rr.values[Lr] = this.create(rr), 1)
          }
        }
      }
      init(rr) {
        return [this, Vr.of({
          field: this,
          create: rr
        })]
      }
      get extension() {
        return this
      }
    }
    const Ur = 4,
      rL = 3,
      LL = 2,
      tL = 1;

    function pL(rr) {
      return Lr => new KL(Lr, rr)
    }
    const sL = {
      highest: pL(0),
      high: pL(tL),
      default: pL(LL),
      low: pL(rL),
      lowest: pL(Ur)
    };
    class KL {
      constructor(rr, Lr) {
        this.inner = rr, this.prec = Lr
      }
    }
    class CL {
      of(rr) {
        return new bL(this, rr)
      }
      reconfigure(rr) {
        return CL.reconfigure.of({
          compartment: this,
          extension: rr
        })
      }
      get(rr) {
        return rr.config.compartments.get(this)
      }
    }
    class bL {
      constructor(rr, Lr) {
        this.compartment = rr, this.inner = Lr
      }
    }
    class kL {
      constructor(rr, Lr, tr, pr, sr, Kr) {
        for (this.base = rr, this.compartments = Lr, this.dynamicSlots = tr, this.address = pr, this.staticValues = sr, this.facets = Kr, this.statusTemplate = []; this.statusTemplate.length < tr.length;) this.statusTemplate.push(0)
      }
      staticFacet(rr) {
        let Lr = this.address[rr.id];
        return null == Lr ? rr.default : this.staticValues[Lr >> 1]
      }
      static resolve(rr, Lr, tr) {
        let pr = [],
          sr = Object.create(null),
          Kr = new Map;
        for (let Nr of function(rr, Lr, tr) {
            let pr = [
                [],
                [],
                [],
                [],
                []
              ],
              sr = new Map;

            function Kr(rr, Cr) {
              let br = sr.get(rr);
              if (null != br) {
                if (br <= Cr) return;
                let Lr = pr[br].indexOf(rr);
                Lr > -1 && pr[br].splice(Lr, 1), rr instanceof bL && tr.delete(rr.compartment)
              }
              if (sr.set(rr, Cr), Array.isArray(rr))
                for (let Lr of rr) Kr(Lr, Cr);
              else if (rr instanceof bL) {
                if (tr.has(rr.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let pr = Lr.get(rr.compartment) || rr.inner;
                tr.set(rr.compartment, pr), Kr(pr, Cr)
              } else if (rr instanceof KL) Kr(rr.inner, rr.prec);
              else if (rr instanceof zr) pr[Cr].push(rr), rr.provides && Kr(rr.provides, Cr);
              else if (rr instanceof hr) pr[Cr].push(rr), rr.facet.extensions && Kr(rr.facet.extensions, LL);
              else {
                let Lr = rr.extension;
                if (!Lr) throw new Error(`Unrecognized extension value in extension set (${rr}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                Kr(Lr, Cr)
              }
            }
            return Kr(rr, LL), pr.reduce(((rr, Lr) => rr.concat(Lr)))
          }(rr, Lr, Kr)) Nr instanceof zr ? pr.push(Nr) : (sr[Nr.facet.id] || (sr[Nr.facet.id] = [])).push(Nr);
        let Cr = Object.create(null),
          br = [],
          kr = [];
        for (let Nr of pr) Cr[Nr.id] = kr.length << 1, kr.push((rr => Nr.slot(rr)));
        let Sr = null === tr || void 0 === tr ? void 0 : tr.config.facets;
        for (let Nr in sr) {
          let rr = sr[Nr],
            Lr = rr[0].facet,
            pr = Sr && Sr[Nr] || [];
          if (rr.every((rr => 0 == rr.type)))
            if (Cr[Lr.id] = br.length << 1 | 1, Mr(pr, rr)) br.push(tr.facet(Lr));
            else {
              let pr = Lr.combine(rr.map((rr => rr.value)));
              br.push(tr && Lr.compare(pr, tr.facet(Lr)) ? tr.facet(Lr) : pr)
            }
          else {
            for (let Lr of rr) 0 == Lr.type ? (Cr[Lr.id] = br.length << 1 | 1, br.push(Lr.value)) : (Cr[Lr.id] = kr.length << 1, kr.push((rr => Lr.dynamicSlot(rr))));
            Cr[Lr.id] = kr.length << 1, kr.push((tr => Qr(tr, Lr, rr)))
          }
        }
        let Rr = kr.map((rr => rr(Cr)));
        return new kL(rr, Kr, Rr, Cr, br, sr)
      }
    }

    function SL(rr, Lr) {
      if (1 & Lr) return 2;
      let tr = Lr >> 1,
        pr = rr.status[tr];
      if (4 == pr) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & pr) return pr;
      rr.status[tr] = 4;
      let sr = rr.computeSlot(rr, rr.config.dynamicSlots[tr]);
      return rr.status[tr] = 2 | sr
    }

    function RL(rr, Lr) {
      return 1 & Lr ? rr.config.staticValues[Lr >> 1] : rr.values[Lr >> 1]
    }
    const NL = Xr.define(),
      yL = Xr.define({
        combine: rr => rr.some((rr => rr)),
        static: !0
      }),
      qL = Xr.define({
        combine: rr => rr.length ? rr[0] : void 0,
        static: !0
      }),
      BL = Xr.define(),
      aL = Xr.define(),
      eL = Xr.define(),
      ZL = Xr.define({
        combine: rr => !!rr.length && rr[0]
      });
    class vL {
      constructor(rr, Lr) {
        this.type = rr, this.value = Lr
      }
      static define() {
        return new wL
      }
    }
    class wL {
      of(rr) {
        return new vL(this, rr)
      }
    }
    class xL {
      constructor(rr) {
        this.map = rr
      }
      of(rr) {
        return new jL(this, rr)
      }
    }
    class jL {
      constructor(rr, Lr) {
        this.type = rr, this.value = Lr
      }
      map(rr) {
        let Lr = this.type.map(this.value, rr);
        return void 0 === Lr ? void 0 : Lr == this.value ? this : new jL(this.type, Lr)
      }
      is(rr) {
        return this.type == rr
      }
      static define() {
        return new xL((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (rr => rr))
      }
      static mapEffects(rr, Lr) {
        if (!rr.length) return rr;
        let tr = [];
        for (let pr of rr) {
          let rr = pr.map(Lr);
          rr && tr.push(rr)
        }
        return tr
      }
    }
    jL.reconfigure = jL.define(), jL.appendConfig = jL.define();
    class gL {
      constructor(rr, Lr, tr, pr, sr, Kr) {
        this.startState = rr, this.changes = Lr, this.selection = tr, this.effects = pr, this.annotations = sr, this.scrollIntoView = Kr, this._doc = null, this._state = null, tr && dr(tr, Lr.newLength), sr.some((rr => rr.type == gL.time)) || (this.annotations = sr.concat(gL.time.of(Date.now())))
      }
      static create(rr, Lr, tr, pr, sr, Kr) {
        return new gL(rr, Lr, tr, pr, sr, Kr)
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
      annotation(rr) {
        for (let Lr of this.annotations)
          if (Lr.type == rr) return Lr.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(rr) {
        let Lr = this.annotation(gL.userEvent);
        return !(!Lr || !(Lr == rr || Lr.length > rr.length && Lr.slice(0, rr.length) == rr && "." == Lr[rr.length]))
      }
    }

    function cL(rr, Lr) {
      let tr = [];
      for (let pr = 0, sr = 0;;) {
        let Kr, Cr;
        if (pr < rr.length && (sr == Lr.length || Lr[sr] >= rr[pr])) Kr = rr[pr++], Cr = rr[pr++];
        else {
          if (!(sr < Lr.length)) return tr;
          Kr = Lr[sr++], Cr = Lr[sr++]
        }!tr.length || tr[tr.length - 1] < Kr ? tr.push(Kr, Cr) : tr[tr.length - 1] < Cr && (tr[tr.length - 1] = Cr)
      }
    }

    function lL(rr, Lr, tr) {
      var pr;
      let sr, Kr, Cr;
      return tr ? (sr = Lr.changes, Kr = nr.empty(Lr.changes.length), Cr = rr.changes.compose(Lr.changes)) : (sr = Lr.changes.map(rr.changes), Kr = rr.changes.mapDesc(Lr.changes, !0), Cr = rr.changes.compose(sr)), {
        changes: Cr,
        selection: Lr.selection ? Lr.selection.map(Kr) : null === (pr = rr.selection) || void 0 === pr ? void 0 : pr.map(sr),
        effects: jL.mapEffects(rr.effects, sr).concat(jL.mapEffects(Lr.effects, Kr)),
        annotations: rr.annotations.length ? rr.annotations.concat(Lr.annotations) : Lr.annotations,
        scrollIntoView: rr.scrollIntoView || Lr.scrollIntoView
      }
    }

    function fL(rr, Lr, tr) {
      let pr = Lr.selection,
        sr = EL(Lr.annotations);
      return Lr.userEvent && (sr = sr.concat(gL.userEvent.of(Lr.userEvent))), {
        changes: Lr.changes instanceof nr ? Lr.changes : nr.of(Lr.changes || [], tr, rr.facet(qL)),
        selection: pr && (pr instanceof Ar ? pr : Ar.single(pr.anchor, pr.head)),
        effects: EL(Lr.effects),
        annotations: sr,
        scrollIntoView: !!Lr.scrollIntoView
      }
    }

    function uL(rr, Lr, tr) {
      let pr = fL(rr, Lr.length ? Lr[0] : {}, rr.doc.length);
      Lr.length && !1 === Lr[0].filter && (tr = !1);
      for (let Kr = 1; Kr < Lr.length; Kr++) {
        !1 === Lr[Kr].filter && (tr = !1);
        let sr = !!Lr[Kr].sequential;
        pr = lL(pr, fL(rr, Lr[Kr], sr ? pr.changes.newLength : rr.doc.length), sr)
      }
      let sr = gL.create(rr, pr.changes, pr.selection, pr.effects, pr.annotations, pr.scrollIntoView);
      return function(rr) {
        let Lr = rr.startState,
          tr = Lr.facet(eL),
          pr = rr;
        for (let sr = tr.length - 1; sr >= 0; sr--) {
          let Kr = tr[sr](rr);
          Kr && Object.keys(Kr).length && (pr = lL(pr, fL(Lr, Kr, rr.changes.newLength), !0))
        }
        return pr == rr ? rr : gL.create(Lr, rr.changes, rr.selection, pr.effects, pr.annotations, pr.scrollIntoView)
      }(tr ? function(rr) {
        let Lr = rr.startState,
          tr = !0;
        for (let sr of Lr.facet(BL)) {
          let Lr = sr(rr);
          if (!1 === Lr) {
            tr = !1;
            break
          }
          Array.isArray(Lr) && (tr = !0 === tr ? Lr : cL(tr, Lr))
        }
        if (!0 !== tr) {
          let pr, sr;
          if (!1 === tr) sr = rr.changes.invertedDesc, pr = nr.empty(Lr.doc.length);
          else {
            let Lr = rr.changes.filter(tr);
            pr = Lr.changes, sr = Lr.filtered.mapDesc(Lr.changes).invertedDesc
          }
          rr = gL.create(Lr, pr, rr.selection && rr.selection.map(sr), jL.mapEffects(rr.effects, sr), rr.annotations, rr.scrollIntoView)
        }
        let pr = Lr.facet(aL);
        for (let sr = pr.length - 1; sr >= 0; sr--) {
          let tr = pr[sr](rr);
          rr = tr instanceof gL ? tr : Array.isArray(tr) && 1 == tr.length && tr[0] instanceof gL ? tr[0] : uL(Lr, EL(tr), !1)
        }
        return rr
      }(sr) : sr)
    }
    gL.time = vL.define(), gL.userEvent = vL.define(), gL.addToHistory = vL.define(), gL.remote = vL.define();
    const HL = [];

    function EL(rr) {
      return null == rr ? HL : Array.isArray(rr) ? rr : [rr]
    }
    var YL = function(rr) {
      return rr[rr.Word = 0] = "Word", rr[rr.Space = 1] = "Space", rr[rr.Other = 2] = "Other", rr
    }(YL || (YL = {}));
    const FL = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let iL;
    try {
      iL = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (tt) {}

    function nL(rr) {
      return Lr => {
        if (!/\S/.test(Lr)) return YL.Space;
        if (function(rr) {
            if (iL) return iL.test(rr);
            for (let Lr = 0; Lr < rr.length; Lr++) {
              let tr = rr[Lr];
              if (/\w/.test(tr) || tr > "\x80" && (tr.toUpperCase() != tr.toLowerCase() || FL.test(tr))) return !0
            }
            return !1
          }(Lr)) return YL.Word;
        for (let tr = 0; tr < rr.length; tr++)
          if (Lr.indexOf(rr[tr]) > -1) return YL.Word;
        return YL.Other
      }
    }
    class DL {
      constructor(rr, Lr, tr, pr, sr, Kr) {
        this.config = rr, this.doc = Lr, this.selection = tr, this.values = pr, this.status = rr.statusTemplate.slice(), this.computeSlot = sr, Kr && (Kr._state = this);
        for (let Cr = 0; Cr < this.config.dynamicSlots.length; Cr++) SL(this, Cr << 1);
        this.computeSlot = null
      }
      field(rr) {
        let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          tr = this.config.address[rr.id];
        if (null != tr) return SL(this, tr), RL(this, tr);
        if (Lr) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
        return uL(this, Lr, !0)
      }
      applyTransaction(rr) {
        let Lr, tr = this.config,
          {
            base: pr,
            compartments: sr
          } = tr;
        for (let Cr of rr.effects) Cr.is(CL.reconfigure) ? (tr && (sr = new Map, tr.compartments.forEach(((rr, Lr) => sr.set(Lr, rr))), tr = null), sr.set(Cr.value.compartment, Cr.value.extension)) : Cr.is(jL.reconfigure) ? (tr = null, pr = Cr.value) : Cr.is(jL.appendConfig) && (tr = null, pr = EL(pr).concat(Cr.value));
        if (tr) Lr = rr.startState.values.slice();
        else {
          tr = kL.resolve(pr, sr, this), Lr = new DL(tr, this.doc, this.selection, tr.dynamicSlots.map((() => null)), ((rr, Lr) => Lr.reconfigure(rr, this)), null).values
        }
        let Kr = rr.startState.facet(yL) ? rr.newSelection : rr.newSelection.asSingle();
        new DL(tr, rr.newDoc, Kr, Lr, ((Lr, tr) => tr.update(Lr, rr)), rr)
      }
      replaceSelection(rr) {
        return "string" == typeof rr && (rr = this.toText(rr)), this.changeByRange((Lr => ({
          changes: {
            from: Lr.from,
            to: Lr.to,
            insert: rr
          },
          range: Ar.cursor(Lr.from + rr.length)
        })))
      }
      changeByRange(rr) {
        let Lr = this.selection,
          tr = rr(Lr.Ye[0]),
          pr = this.changes(tr.changes),
          sr = [tr.range],
          Kr = EL(tr.effects);
        for (let Cr = 1; Cr < Lr.Ye.length; Cr++) {
          let tr = rr(Lr.Ye[Cr]),
            br = this.changes(tr.changes),
            kr = br.map(pr);
          for (let rr = 0; rr < Cr; rr++) sr[rr] = sr[rr].map(kr);
          let Sr = pr.mapDesc(br, !0);
          sr.push(tr.range.map(Sr)), pr = pr.compose(kr), Kr = jL.mapEffects(Kr, kr).concat(jL.mapEffects(EL(tr.effects), Sr))
        }
        return {
          changes: pr,
          selection: Ar.create(sr, Lr.mainIndex),
          effects: Kr
        }
      }
      changes() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return rr instanceof nr ? rr : nr.of(rr, this.doc.length, this.facet(DL.lineSeparator))
      }
      toText(rr) {
        return ar.of(rr.split(this.facet(DL.lineSeparator) || Yr))
      }
      sliceDoc() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(rr, Lr, this.lineBreak)
      }
      facet(rr) {
        let Lr = this.config.address[rr.id];
        return null == Lr ? rr.default : (SL(this, Lr), RL(this, Lr))
      }
      toJSON(rr) {
        let Lr = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (rr)
          for (let tr in rr) {
            let pr = rr[tr];
            pr instanceof zr && null != this.config.address[pr.id] && (Lr[tr] = pr.spec.toJSON(this.field(rr[tr]), this))
          }
        return Lr
      }
      static fromJSON(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          tr = arguments.length > 2 ? arguments[2] : void 0;
        if (!rr || "string" != typeof rr.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let pr = [];
        if (tr)
          for (let sr in tr)
            if (Object.prototype.hasOwnProperty.call(rr, sr)) {
              let Lr = tr[sr],
                Kr = rr[sr];
              pr.push(Lr.init((rr => Lr.spec.fromJSON(Kr, rr))))
            } return DL.create({
          doc: rr.doc,
          selection: Ar.fromJSON(rr.selection),
          extensions: Lr.extensions ? pr.concat([Lr.extensions]) : pr
        })
      }
      static create() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          Lr = kL.resolve(rr.extensions || [], new Map),
          tr = rr.doc instanceof ar ? rr.doc : ar.of((rr.doc || "").split(Lr.staticFacet(DL.lineSeparator) || Yr)),
          pr = rr.selection ? rr.selection instanceof Ar ? rr.selection : Ar.single(rr.selection.anchor, rr.selection.head) : Ar.single(0);
        return dr(pr, tr.length), Lr.staticFacet(yL) || (pr = pr.asSingle()), new DL(Lr, tr, pr, Lr.dynamicSlots.map((() => null)), ((rr, Lr) => Lr.create(rr)), null)
      }
      get tabSize() {
        return this.facet(DL.tabSize)
      }
      get lineBreak() {
        return this.facet(DL.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(ZL)
      }
      phrase(rr) {
        for (var Lr = arguments.length, tr = new Array(Lr > 1 ? Lr - 1 : 0), pr = 1; pr < Lr; pr++) tr[pr - 1] = arguments[pr];
        for (let sr of this.facet(DL.phrases))
          if (Object.prototype.hasOwnProperty.call(sr, rr)) {
            rr = sr[rr];
            break
          } return tr.length && (rr = rr.replace(/\$(\$|\d*)/g, ((rr, Lr) => {
          if ("$" == Lr) return "$";
          let pr = +(Lr || 1);
          return !pr || pr > tr.length ? rr : tr[pr - 1]
        }))), rr
      }
      languageDataAt(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          pr = [];
        for (let sr of this.facet(NL))
          for (let Kr of sr(this, Lr, tr)) Object.prototype.hasOwnProperty.call(Kr, rr) && pr.push(Kr[rr]);
        return pr
      }
      charCategorizer(rr) {
        let Lr = this.languageDataAt("wordChars", rr);
        return nL(Lr.length ? Lr[0] : "")
      }
      wordAt(rr) {
        let {
          text: Lr,
          from: tr,
          length: pr
        } = this.doc.lineAt(rr), sr = this.charCategorizer(rr), Kr = rr - tr, Cr = rr - tr;
        for (; Kr > 0;) {
          let rr = fr(Lr, Kr, !1);
          if (sr(Lr.slice(rr, Kr)) != YL.Word) break;
          Kr = rr
        }
        for (; Cr < pr;) {
          let rr = fr(Lr, Cr);
          if (sr(Lr.slice(Cr, rr)) != YL.Word) break;
          Cr = rr
        }
        return Kr == Cr ? null : Ar.range(Kr + tr, Cr + tr)
      }
    }

    function TL(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        pr = {};
      for (let sr of rr)
        for (let rr of Object.keys(sr)) {
          let Lr = sr[rr],
            Kr = pr[rr];
          if (void 0 === Kr) pr[rr] = Lr;
          else if (Kr === Lr || void 0 === Lr);
          else {
            if (!Object.hasOwnProperty.call(tr, rr)) throw new Error("Config merge conflict for field " + rr);
            pr[rr] = tr[rr](Kr, Lr)
          }
        }
      for (let sr in Lr) void 0 === pr[sr] && (pr[sr] = Lr[sr]);
      return pr
    }
    DL.allowMultipleSelections = yL, DL.tabSize = Xr.define({
      combine: rr => rr.length ? rr[0] : 4
    }), DL.lineSeparator = qL, DL.readOnly = ZL, DL.phrases = Xr.define({
      compare(rr, Lr) {
        let tr = Object.keys(rr),
          pr = Object.keys(Lr);
        return tr.length == pr.length && tr.every((tr => rr[tr] == Lr[tr]))
      }
    }), DL.languageData = NL, DL.changeFilter = BL, DL.transactionFilter = aL, DL.transactionExtender = eL, CL.reconfigure = jL.define();
    class JL {
      eq(rr) {
        return this == rr
      }
      range(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr;
        return PL.create(rr, Lr, this)
      }
    }

    function WL(rr, Lr) {
      return rr == Lr || rr.constructor == Lr.constructor && rr.eq(Lr)
    }
    JL.prototype.startSide = JL.prototype.endSide = 0, JL.prototype.point = !1, JL.prototype.mapMode = Fr.TrackDel;
    class PL {
      constructor(rr, Lr, tr) {
        this.from = rr, this.to = Lr, this.value = tr
      }
      static create(rr, Lr, tr) {
        return new PL(rr, Lr, tr)
      }
    }

    function oL(rr, Lr) {
      return rr.from - Lr.from || rr.value.startSide - Lr.value.startSide
    }
    class OL {
      constructor(rr, Lr, tr, pr) {
        this.from = rr, this.to = Lr, this.value = tr, this.Okr = pr
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          sr = tr ? this.to : this.from;
        for (let Kr = pr, Cr = sr.length;;) {
          if (Kr == Cr) return Kr;
          let pr = Kr + Cr >> 1,
            br = sr[pr] - rr || (tr ? this.value[pr].endSide : this.value[pr].startSide) - Lr;
          if (pr == Kr) return br >= 0 ? Kr : Cr;
          br >= 0 ? Cr = pr : Kr = pr + 1
        }
      }
      between(rr, Lr, tr, pr) {
        for (let sr = this.findIndex(Lr, -1e9, !0), Kr = this.findIndex(tr, 1e9, !1, sr); sr < Kr; sr++)
          if (!1 === pr(this.from[sr] + rr, this.to[sr] + rr, this.value[sr])) return !1
      }
      map(rr, Lr) {
        let tr = [],
          pr = [],
          sr = [],
          Kr = -1,
          Cr = -1;
        for (let br = 0; br < this.value.length; br++) {
          let kr, Sr, Rr = this.value[br],
            Nr = this.from[br] + rr,
            yr = this.to[br] + rr;
          if (Nr == yr) {
            let rr = Lr.mapPos(Nr, Rr.startSide, Rr.mapMode);
            if (null == rr) continue;
            if (kr = Sr = rr, Rr.startSide != Rr.endSide && (Sr = Lr.mapPos(Nr, Rr.endSide), Sr < kr)) continue
          } else if (kr = Lr.mapPos(Nr, Rr.startSide), Sr = Lr.mapPos(yr, Rr.endSide), kr > Sr || kr == Sr && Rr.startSide > 0 && Rr.endSide <= 0) continue;
          (Sr - kr || Rr.endSide - Rr.startSide) < 0 || (Kr < 0 && (Kr = kr), Rr.point && (Cr = Math.max(Cr, Sr - kr)), tr.push(Rr), pr.push(kr - Kr), sr.push(Sr - Kr))
        }
        return {
          mapped: tr.length ? new OL(pr, sr, tr, Cr) : null,
          pos: Kr
        }
      }
    }
    class AL {
      constructor(rr, Lr, tr, pr) {
        this.chunkPos = rr, this.chunk = Lr, this.nextLayer = tr, this.Okr = pr
      }
      static create(rr, Lr, tr, pr) {
        return new AL(rr, Lr, tr, pr)
      }
      get length() {
        let rr = this.chunk.length - 1;
        return rr < 0 ? 0 : Math.max(this.chunkEnd(rr), this.nextLayer.length)
      }
      get size() {
        if (this.iN) return 0;
        let rr = this.nextLayer.size;
        for (let Lr of this.chunk) rr += Lr.value.length;
        return rr
      }
      chunkEnd(rr) {
        return this.chunkPos[rr] + this.chunk[rr].length
      }
      update(rr) {
        let {
          add: Lr = [],
          sort: tr = !1,
          filterFrom: pr = 0,
          filterTo: sr = this.length
        } = rr, Kr = rr.filter;
        if (0 == Lr.length && !Kr) return this;
        if (tr && (Lr = Lr.slice().sort(oL)), this.iN) return Lr.length ? AL.of(Lr) : this;
        let Cr = new XL(this, null, -1).goto(0),
          br = 0,
          kr = [],
          Sr = new dL;
        for (; Cr.value || br < Lr.length;)
          if (br < Lr.length && (Cr.from - Lr[br].from || Cr.startSide - Lr[br].value.startSide) >= 0) {
            let rr = Lr[br++];
            Sr.addInner(rr.from, rr.to, rr.value) || kr.push(rr)
          } else 1 == Cr.rangeIndex && Cr.chunkIndex < this.chunk.length && (br == Lr.length || this.chunkEnd(Cr.chunkIndex) < Lr[br].from) && (!Kr || pr > this.chunkEnd(Cr.chunkIndex) || sr < this.chunkPos[Cr.chunkIndex]) && Sr.addChunk(this.chunkPos[Cr.chunkIndex], this.chunk[Cr.chunkIndex]) ? Cr.nextChunk() : ((!Kr || pr > Cr.to || sr < Cr.from || Kr(Cr.from, Cr.to, Cr.value)) && (Sr.addInner(Cr.from, Cr.to, Cr.value) || kr.push(PL.create(Cr.from, Cr.to, Cr.value))), Cr.next());
        return Sr.finishInner(this.nextLayer.iN && !kr.length ? AL.empty : this.nextLayer.update({
          add: kr,
          filter: Kr,
          filterFrom: pr,
          filterTo: sr
        }))
      }
      map(rr) {
        if (rr.empty || this.iN) return this;
        let Lr = [],
          tr = [],
          pr = -1;
        for (let Kr = 0; Kr < this.chunk.length; Kr++) {
          let sr = this.chunkPos[Kr],
            Cr = this.chunk[Kr],
            br = rr.touchesRange(sr, sr + Cr.length);
          if (!1 === br) pr = Math.max(pr, Cr.Okr), Lr.push(Cr), tr.push(rr.mapPos(sr));
          else if (!0 === br) {
            let {
              mapped: Kr,
              pos: br
            } = Cr.map(sr, rr);
            Kr && (pr = Math.max(pr, Kr.Okr), Lr.push(Kr), tr.push(br))
          }
        }
        let sr = this.nextLayer.map(rr);
        return 0 == Lr.length ? sr : new AL(tr, Lr, sr || AL.empty, pr)
      }
      between(rr, Lr, tr) {
        if (!this.iN) {
          for (let pr = 0; pr < this.chunk.length; pr++) {
            let sr = this.chunkPos[pr],
              Kr = this.chunk[pr];
            if (Lr >= sr && rr <= sr + Kr.length && !1 === Kr.between(sr, rr - sr, Lr - sr, tr)) return
          }
          this.nextLayer.between(rr, Lr, tr)
        }
      }
      iter() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return ML.from([this]).goto(rr)
      }
      get iN() {
        return this.nextLayer == this
      }
      static iter(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ML.from(rr).goto(Lr)
      }
      static compare(rr, Lr, tr, pr) {
        let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          Kr = rr.filter((rr => rr.Okr > 0 || !rr.iN && rr.Okr >= sr)),
          Cr = Lr.filter((rr => rr.Okr > 0 || !rr.iN && rr.Okr >= sr)),
          br = IL(Kr, Cr, tr),
          kr = new mL(Kr, br, sr),
          Sr = new mL(Cr, br, sr);
        tr.iterGaps(((rr, Lr, tr) => GL(kr, rr, Sr, Lr, tr, pr))), tr.empty && 0 == tr.length && GL(kr, 0, Sr, 0, 0, pr)
      }
      static eq(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          pr = arguments.length > 3 ? arguments[3] : void 0;
        null == pr && (pr = 999999999);
        let sr = rr.filter((rr => !rr.iN && Lr.indexOf(rr) < 0)),
          Kr = Lr.filter((Lr => !Lr.iN && rr.indexOf(Lr) < 0));
        if (sr.length != Kr.length) return !1;
        if (!sr.length) return !0;
        let Cr = IL(sr, Kr),
          br = new mL(sr, Cr, 0).goto(tr),
          kr = new mL(Kr, Cr, 0).goto(tr);
        for (;;) {
          if (br.to != kr.to || !QL(br.active, kr.active) || br.point && (!kr.point || !WL(br.point, kr.point))) return !1;
          if (br.to > pr) return !0;
          br.next(), kr.next()
        }
      }
      static spans(rr, Lr, tr, pr) {
        let sr = new mL(rr, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(Lr),
          Kr = Lr,
          Cr = sr.openStart;
        for (;;) {
          let rr = Math.min(sr.to, tr);
          if (sr.point) {
            let tr = sr.activeForPoint(sr.to),
              br = sr.pointFrom < Lr ? tr.length + 1 : sr.point.startSide < 0 ? tr.length : Math.min(tr.length, Cr);
            pr.point(Kr, rr, sr.point, tr, br, sr.pointRank), Cr = Math.min(sr.openEnd(rr), tr.length)
          } else rr > Kr && (pr.span(Kr, rr, sr.active, Cr), Cr = sr.openEnd(rr));
          if (sr.to > tr) return Cr + (sr.point && sr.to > tr ? 1 : 0);
          Kr = sr.to, sr.next()
        }
      }
      static of (rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          tr = new dL;
        for (let pr of rr instanceof PL ? [rr] : Lr ? function(rr) {
            if (rr.length > 1)
              for (let Lr = rr[0], tr = 1; tr < rr.length; tr++) {
                let pr = rr[tr];
                if (oL(Lr, pr) > 0) return rr.slice().sort(oL);
                Lr = pr
              }
            return rr
          }(rr) : rr) tr.add(pr.from, pr.to, pr.value);
        return tr.finish()
      }
      static join(rr) {
        if (!rr.length) return AL.empty;
        let Lr = rr[rr.length - 1];
        for (let tr = rr.length - 2; tr >= 0; tr--)
          for (let pr = rr[tr]; pr != AL.empty; pr = pr.nextLayer) Lr = new AL(pr.chunkPos, pr.chunk, Lr, Math.max(pr.Okr, Lr.Okr));
        return Lr
      }
    }
    AL.empty = new AL([], [], null, -1), AL.empty.nextLayer = AL.empty;
    class dL {
      finishChunk(rr) {
        this.chunks.push(new OL(this.from, this.to, this.value, this.Okr)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.Okr), this.Okr = -1, rr && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.Okr = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(rr, Lr, tr) {
        this.addInner(rr, Lr, tr) || (this.nextLayer || (this.nextLayer = new dL)).add(rr, Lr, tr)
      }
      addInner(rr, Lr, tr) {
        let pr = rr - this.lastTo || tr.startSide - this.last.endSide;
        if (pr <= 0 && (rr - this.lastFrom || tr.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(pr < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = rr), this.from.push(rr - this.chunkStart), this.to.push(Lr - this.chunkStart), this.last = tr, this.lastFrom = rr, this.lastTo = Lr, this.value.push(tr), tr.point && (this.Okr = Math.max(this.Okr, Lr - rr)), !0)
      }
      addChunk(rr, Lr) {
        if ((rr - this.lastTo || Lr.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, Lr.Okr), this.chunks.push(Lr), this.chunkPos.push(rr);
        let tr = Lr.value.length - 1;
        return this.last = Lr.value[tr], this.lastFrom = Lr.from[tr] + rr, this.lastTo = Lr.to[tr] + rr, !0
      }
      finish() {
        return this.finishInner(AL.empty)
      }
      finishInner(rr) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return rr;
        let Lr = AL.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(rr) : rr, this.setMaxPoint);
        return this.from = null, Lr
      }
    }

    function IL(rr, Lr, tr) {
      let pr = new Map;
      for (let Kr of rr)
        for (let rr = 0; rr < Kr.chunk.length; rr++) Kr.chunk[rr].Okr <= 0 && pr.set(Kr.chunk[rr], Kr.chunkPos[rr]);
      let sr = new Set;
      for (let Kr of Lr)
        for (let rr = 0; rr < Kr.chunk.length; rr++) {
          let Lr = pr.get(Kr.chunk[rr]);
          null == Lr || (tr ? tr.mapPos(Lr) : Lr) != Kr.chunkPos[rr] || (null === tr || void 0 === tr ? void 0 : tr.touchesRange(Lr, Lr + Kr.chunk[rr].length)) || sr.add(Kr.chunk[rr])
        }
      return sr
    }
    class XL {
      constructor(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = rr, this.skip = Lr, this.Akr = tr, this.rank = pr
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(rr, Lr, !1), this
      }
      gotoInner(rr, Lr, tr) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let Lr = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(Lr) || this.layer.chunkEnd(this.chunkIndex) < rr || Lr.Okr < this.Akr)) break;
          this.chunkIndex++, tr = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let pr = this.layer.chunk[this.chunkIndex].findIndex(rr - this.layer.chunkPos[this.chunkIndex], Lr, !0);
          (!tr || this.rangeIndex < pr) && this.setRangeIndex(pr)
        }
        this.next()
      }
      forward(rr, Lr) {
        (this.to - rr || this.endSide - Lr) < 0 && this.gotoInner(rr, Lr, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let rr = this.layer.chunkPos[this.chunkIndex],
              Lr = this.layer.chunk[this.chunkIndex],
              tr = rr + Lr.from[this.rangeIndex];
            if (this.from = tr, this.to = rr + Lr.to[this.rangeIndex], this.value = Lr.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.Akr < 0 || this.value.point && this.to - this.from >= this.Akr) break
          }
        }
      }
      setRangeIndex(rr) {
        if (rr == this.layer.chunk[this.chunkIndex].value.length) {
          if (this.chunkIndex++, this.skip)
            for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
          this.rangeIndex = 0
        } else this.rangeIndex = rr
      }
      nextChunk() {
        this.chunkIndex++, this.rangeIndex = 0, this.next()
      }
      compare(rr) {
        return this.from - rr.from || this.startSide - rr.startSide || this.rank - rr.rank || this.to - rr.to || this.endSide - rr.endSide
      }
    }
    class ML {
      constructor(rr) {
        this.heap = rr
      }
      static from(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          pr = [];
        for (let sr = 0; sr < rr.length; sr++)
          for (let Kr = rr[sr]; !Kr.iN; Kr = Kr.nextLayer) Kr.Okr >= tr && pr.push(new XL(Kr, Lr, tr, sr));
        return 1 == pr.length ? pr[0] : new ML(pr)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let tr of this.heap) tr.goto(rr, Lr);
        for (let tr = this.heap.length >> 1; tr >= 0; tr--) hL(this.heap, tr);
        return this.next(), this
      }
      forward(rr, Lr) {
        for (let tr of this.heap) tr.forward(rr, Lr);
        for (let tr = this.heap.length >> 1; tr >= 0; tr--) hL(this.heap, tr);
        (this.to - rr || this.value.endSide - Lr) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let rr = this.heap[0];
          this.from = rr.from, this.to = rr.to, this.value = rr.value, this.rank = rr.rank, rr.value && rr.next(), hL(this.heap, 0)
        }
      }
    }

    function hL(rr, Lr) {
      for (let tr = rr[Lr];;) {
        let pr = 1 + (Lr << 1);
        if (pr >= rr.length) break;
        let sr = rr[pr];
        if (pr + 1 < rr.length && sr.compare(rr[pr + 1]) >= 0 && (sr = rr[pr + 1], pr++), tr.compare(sr) < 0) break;
        rr[pr] = tr, rr[Lr] = sr, Lr = pr
      }
    }
    class mL {
      constructor(rr, Lr, tr) {
        this.Akr = tr, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = ML.from(rr, Lr, tr)
      }
      goto(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(rr, Lr), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = rr, this.endSide = Lr, this.openStart = -1, this.next(), this
      }
      forward(rr, Lr) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - rr || this.active[this.minActive].endSide - Lr) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(rr, Lr)
      }
      removeActive(rr) {
        VL(this.active, rr), VL(this.activeTo, rr), VL(this.activeRank, rr), this.minActive = UL(this.active, this.activeTo)
      }
      addActive(rr) {
        let Lr = 0,
          {
            value: tr,
            to: pr,
            rank: sr
          } = this.cursor;
        for (; Lr < this.activeRank.length && (sr - this.activeRank[Lr] || pr - this.activeTo[Lr]) > 0;) Lr++;
        zL(this.active, Lr, tr), zL(this.activeTo, Lr, pr), zL(this.activeRank, Lr, sr), rr && zL(rr, Lr, this.cursor.from), this.minActive = UL(this.active, this.activeTo)
      }
      next() {
        let rr = this.to,
          Lr = this.point;
        this.point = null;
        let tr = this.openStart < 0 ? [] : null;
        for (;;) {
          let pr = this.minActive;
          if (pr > -1 && (this.activeTo[pr] - this.cursor.from || this.active[pr].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[pr] > rr) {
              this.to = this.activeTo[pr], this.endSide = this.active[pr].endSide;
              break
            }
            this.removeActive(pr), tr && VL(tr, pr)
          } else {
            if (!this.cursor.value) {
              this.to = this.endSide = 1e9;
              break
            }
            if (this.cursor.from > rr) {
              this.to = this.cursor.from, this.endSide = this.cursor.startSide;
              break
            } {
              let rr = this.cursor.value;
              if (rr.point) {
                if (!(Lr && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = rr, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = rr.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(tr), this.cursor.next()
            }
          }
        }
        if (tr) {
          this.openStart = 0;
          for (let Lr = tr.length - 1; Lr >= 0 && tr[Lr] < rr; Lr--) this.openStart++
        }
      }
      activeForPoint(rr) {
        if (!this.active.length) return this.active;
        let Lr = [];
        for (let tr = this.active.length - 1; tr >= 0 && !(this.activeRank[tr] < this.pointRank); tr--)(this.activeTo[tr] > rr || this.activeTo[tr] == rr && this.active[tr].endSide >= this.point.endSide) && Lr.push(this.active[tr]);
        return Lr.reverse()
      }
      openEnd(rr) {
        let Lr = 0;
        for (let tr = this.activeTo.length - 1; tr >= 0 && this.activeTo[tr] > rr; tr--) Lr++;
        return Lr
      }
    }

    function GL(rr, Lr, tr, pr, sr, Kr) {
      rr.goto(Lr), tr.goto(pr);
      let Cr = pr + sr,
        br = pr,
        kr = pr - Lr,
        Sr = !!Kr.boundChange;
      for (let Rr = !1;;) {
        let Lr = rr.to + kr - tr.to,
          pr = Lr || rr.endSide - tr.endSide,
          sr = pr < 0 ? rr.to + kr : tr.to,
          Nr = Math.min(sr, Cr);
        if (rr.point || tr.point ? (rr.point && tr.point && WL(rr.point, tr.point) && QL(rr.activeForPoint(rr.to), tr.activeForPoint(tr.to)) || Kr.comparePoint(br, Nr, rr.point, tr.point), Rr = !1) : (Rr && Kr.boundChange(br), Nr > br && !QL(rr.active, tr.active) && Kr.compareRange(br, Nr, rr.active, tr.active), Sr && Nr < Cr && (Lr || rr.openEnd(sr) != tr.openEnd(sr)) && (Rr = !0)), sr > Cr) break;
        br = sr, pr <= 0 && rr.next(), pr >= 0 && tr.next()
      }
    }

    function QL(rr, Lr) {
      if (rr.length != Lr.length) return !1;
      for (let tr = 0; tr < rr.length; tr++)
        if (rr[tr] != Lr[tr] && !WL(rr[tr], Lr[tr])) return !1;
      return !0
    }

    function VL(rr, Lr) {
      for (let tr = Lr, pr = rr.length - 1; tr < pr; tr++) rr[tr] = rr[tr + 1];
      rr.pop()
    }

    function zL(rr, Lr, tr) {
      for (let pr = rr.length - 1; pr >= Lr; pr--) rr[pr + 1] = rr[pr];
      rr[Lr] = tr
    }

    function UL(rr, Lr) {
      let tr = -1,
        pr = 1e9;
      for (let sr = 0; sr < Lr.length; sr++)(Lr[sr] - pr || rr[sr].endSide - rr[tr].endSide) < 0 && (tr = sr, pr = Lr[sr]);
      return tr
    }

    function rt(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rr.length,
        pr = 0;
      for (let sr = 0; sr < tr && sr < rr.length;) 9 == rr.charCodeAt(sr) ? (pr += Lr - pr % Lr, sr++) : (pr++, sr = fr(rr, sr));
      return pr
    }

    function Lt(rr, Lr, tr, pr) {
      for (let sr = 0, Kr = 0;;) {
        if (Kr >= Lr) return sr;
        if (sr == rr.length) break;
        Kr += 9 == rr.charCodeAt(sr) ? tr - Kr % tr : 1, sr = fr(rr, sr)
      }
      return !0 === pr ? -1 : rr.length
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);