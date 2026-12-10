export const id = 323;
export const ids = [323];
export const modules = {
  53258: (ff, tf, If) => {
    If.d(tf, {
      c: () => rt,
      e: () => Vf,
      ChangeSet: () => jf,
      i: () => Vt,
      k: () => Gf,
      l: () => yt,
      p: () => Mf,
      q: () => Sf,
      r: () => nt,
      y: () => xt,
      u: () => it,
      C: () => ht,
      F: () => kt,
      G: () => ft,
      J: () => of,
      N: () => Kt,
      P: () => Bf,
      Q: () => Yf,
      R: () => mt,
      V: () => bI,
      Y: () => lf,
      $: () => eI,
      bb: () => Qf
    });
    let bf = [],
      ef = [];

    function Lf(ff) {
      if (ff < 768) return !1;
      for (let tf = 0, If = bf.length;;) {
        let Lf = tf + If >> 1;
        if (ff < bf[Lf]) If = Lf;
        else {
          if (!(ff >= ef[Lf])) return !0;
          tf = Lf + 1
        }
        if (tf == If) return !1
      }
    }

    function nf(ff) {
      return ff >= 127462 && ff <= 127487
    }(() => {
      let ff = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((ff => ff ? parseInt(ff, 36) : 1));
      for (let tf = 0, If = 0; tf < ff.length; tf++)(tf % 2 ? ef : bf).push(If += ff[tf])
    })();
    const Ef = 8205;

    function af(ff, tf) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? df : sf)(ff, tf, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function df(ff, tf, If) {
      if (tf == ff.length) return tf;
      tf && zf(ff.charCodeAt(tf)) && uf(ff.charCodeAt(tf - 1)) && tf--;
      let bf = Df(ff, tf);
      for (tf += Xf(bf); tf < ff.length;) {
        let ef = Df(ff, tf);
        if (bf == Ef || ef == Ef || If && Lf(ef)) tf += Xf(ef), bf = ef;
        else {
          if (!nf(ef)) break;
          {
            let If = 0,
              bf = tf - 2;
            for (; bf >= 0 && nf(Df(ff, bf));) If++, bf -= 2;
            if (If % 2 == 0) break;
            tf += 2
          }
        }
      }
      return tf
    }

    function sf(ff, tf, If) {
      for (; tf > 0;) {
        let bf = df(ff, tf - 2, If);
        if (bf < tf) return bf;
        tf--
      }
      return 0
    }

    function Df(ff, tf) {
      let If = ff.charCodeAt(tf);
      if (!uf(If) || tf + 1 == ff.length) return If;
      let bf = ff.charCodeAt(tf + 1);
      return zf(bf) ? bf - 56320 + (If - 55296 << 10) + 65536 : If
    }

    function zf(ff) {
      return ff >= 56320 && ff < 57344
    }

    function uf(ff) {
      return ff >= 55296 && ff < 56320
    }

    function Xf(ff) {
      return ff < 65536 ? 1 : 2
    }
    class of {
      lineAt(ff) {
        if (ff < 0 || ff > this.length) throw new RangeError(`Invalid position ${ff} in document of length ${this.length}`);
        return this.lineInner(ff, !1, 1, 0)
      }
      line(ff) {
        if (ff < 1 || ff > this.lines) throw new RangeError(`Invalid line number ${ff} in ${this.lines}-line document`);
        return this.lineInner(ff, !0, 1, 0)
      }
      replace(ff, tf, If) {
        [ff, tf] = Kf(this, ff, tf);
        let bf = [];
        return this.decompose(0, ff, bf, 2), If.length && If.decompose(0, If.length, bf, 3), this.decompose(tf, this.length, bf, 1), wf.from(bf, this.length - (tf - ff) + If.length)
      }
      append(ff) {
        return this.replace(this.length, this.length, ff)
      }
      slice(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [ff, tf] = Kf(this, ff, tf);
        let If = [];
        return this.decompose(ff, tf, If, 0), wf.from(If, tf - ff)
      }
      eq(ff) {
        if (ff == this) return !0;
        if (ff.length != this.length || ff.lines != this.lines) return !1;
        let tf = this.scanIdentical(ff, 1),
          If = this.length - this.scanIdentical(ff, -1),
          bf = new rf(this),
          ef = new rf(ff);
        for (let Lf = tf, nf = tf;;) {
          if (bf.next(Lf), ef.next(Lf), Lf = 0, bf.lineBreak != ef.lineBreak || bf.done != ef.done || bf.value != ef.value) return !1;
          if (nf += bf.value.length, bf.done || nf >= If) return !0
        }
      }
      iter() {
        return new rf(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new Tf(this, ff, tf)
      }
      iterLines(ff, tf) {
        let If;
        if (null == ff) If = this.iter();
        else {
          null == tf && (tf = this.lines + 1);
          let bf = this.line(ff).from;
          If = this.iterRange(bf, Math.max(bf, tf == this.lines + 1 ? this.length : tf <= 1 ? 0 : this.line(tf - 1).to))
        }
        return new Of(If)
      }
      toString() {
        return this.sliceString(0)
      }
      toJSON() {
        let ff = [];
        return this.flatten(ff), ff
      }
      constructor() {}
      static of (ff) {
        if (0 == ff.length) throw new RangeError("A document must have at least one line");
        return 1 != ff.length || ff[0] ? ff.length <= 32 ? new Cf(ff) : wf.from(Cf.split(ff, [])) : of.empty
      }
    }
    class Cf extends of {
      constructor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(ff) {
          let tf = -1;
          for (let If of ff) tf += If.length + 1;
          return tf
        }(ff);
        super(), this.text = ff, this.length = tf
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(ff, tf, If, bf) {
        for (let ef = 0;; ef++) {
          let Lf = this.text[ef],
            nf = bf + Lf.length;
          if ((tf ? If : nf) >= ff) return new kf(bf, nf, If, Lf);
          bf = nf + 1, If++
        }
      }
      decompose(ff, tf, If, bf) {
        let ef = ff <= 0 && tf >= this.length ? this : new Cf(Jf(this.text, ff, tf), Math.min(tf, this.length) - Math.max(0, ff));
        if (1 & bf) {
          let ff = If.pop(),
            tf = Uf(ef.text, ff.text.slice(), 0, ef.length);
          if (tf.length <= 32) If.push(new Cf(tf, ff.length + ef.length));
          else {
            let ff = tf.length >> 1;
            If.push(new Cf(tf.slice(0, ff)), new Cf(tf.slice(ff)))
          }
        } else If.push(ef)
      }
      replace(ff, tf, If) {
        if (!(If instanceof Cf)) return super.replace(ff, tf, If);
        [ff, tf] = Kf(this, ff, tf);
        let bf = Uf(this.text, Uf(If.text, Jf(this.text, 0, ff)), tf),
          ef = this.length + If.length - (tf - ff);
        return bf.length <= 32 ? new Cf(bf, ef) : wf.from(Cf.split(bf, []), ef)
      }
      sliceString(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [ff, tf] = Kf(this, ff, tf);
        let bf = "";
        for (let ef = 0, Lf = 0; ef <= tf && Lf < this.text.length; Lf++) {
          let nf = this.text[Lf],
            Ef = ef + nf.length;
          ef > ff && Lf && (bf += If), ff < Ef && tf > ef && (bf += nf.slice(Math.max(0, ff - ef), tf - ef)), ef = Ef + 1
        }
        return bf
      }
      flatten(ff) {
        for (let tf of this.text) ff.push(tf)
      }
      scanIdentical() {
        return 0
      }
      static split(ff, tf) {
        let If = [],
          bf = -1;
        for (let ef of ff) If.push(ef), bf += ef.length + 1, 32 == If.length && (tf.push(new Cf(If, bf)), If = [], bf = -1);
        return bf > -1 && tf.push(new Cf(If, bf)), tf
      }
    }
    class wf extends of {
      constructor(ff, tf) {
        super(), this.children = ff, this.length = tf, this.lines = 0;
        for (let If of ff) this.lines += If.lines
      }
      lineInner(ff, tf, If, bf) {
        for (let ef = 0;; ef++) {
          let Lf = this.children[ef],
            nf = bf + Lf.length,
            Ef = If + Lf.lines - 1;
          if ((tf ? Ef : nf) >= ff) return Lf.lineInner(ff, tf, If, bf);
          bf = nf + 1, If = Ef + 1
        }
      }
      decompose(ff, tf, If, bf) {
        for (let ef = 0, Lf = 0; Lf <= tf && ef < this.children.length; ef++) {
          let nf = this.children[ef],
            Ef = Lf + nf.length;
          if (ff <= Ef && tf >= Lf) {
            let ef = bf & ((Lf <= ff ? 1 : 0) | (Ef >= tf ? 2 : 0));
            Lf >= ff && Ef <= tf && !ef ? If.push(nf) : nf.decompose(ff - Lf, tf - Lf, If, ef)
          }
          Lf = Ef + 1
        }
      }
      replace(ff, tf, If) {
        if ([ff, tf] = Kf(this, ff, tf), If.lines < this.lines)
          for (let bf = 0, ef = 0; bf < this.children.length; bf++) {
            let Lf = this.children[bf],
              nf = ef + Lf.length;
            if (ff >= ef && tf <= nf) {
              let Ef = Lf.replace(ff - ef, tf - ef, If),
                af = this.lines - Lf.lines + Ef.lines;
              if (Ef.lines < af >> 4 && Ef.lines > af >> 6) {
                let ef = this.children.slice();
                return ef[bf] = Ef, new wf(ef, this.length - (tf - ff) + If.length)
              }
              return super.replace(ef, nf, Ef)
            }
            ef = nf + 1
          }
        return super.replace(ff, tf, If)
      }
      sliceString(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [ff, tf] = Kf(this, ff, tf);
        let bf = "";
        for (let ef = 0, Lf = 0; ef < this.children.length && Lf <= tf; ef++) {
          let nf = this.children[ef],
            Ef = Lf + nf.length;
          Lf > ff && ef && (bf += If), ff < Ef && tf > Lf && (bf += nf.sliceString(ff - Lf, tf - Lf, If)), Lf = Ef + 1
        }
        return bf
      }
      flatten(ff) {
        for (let tf of this.children) tf.flatten(ff)
      }
      scanIdentical(ff, tf) {
        if (!(ff instanceof wf)) return 0;
        let If = 0,
          [bf, ef, Lf, nf] = tf > 0 ? [0, 0, this.children.length, ff.children.length] : [this.children.length - 1, ff.children.length - 1, -1, -1];
        for (;; bf += tf, ef += tf) {
          if (bf == Lf || ef == nf) return If;
          let Ef = this.children[bf],
            af = ff.children[ef];
          if (Ef != af) return If + Ef.scanIdentical(af, tf);
          If += Ef.length + 1
        }
      }
      static from(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ff.reduce(((ff, tf) => ff + tf.length + 1), -1),
          If = 0;
        for (let zf of ff) If += zf.lines;
        if (If < 32) {
          let If = [];
          for (let tf of ff) tf.flatten(If);
          return new Cf(If, tf)
        }
        let bf = Math.max(32, If >> 5),
          ef = bf << 1,
          Lf = bf >> 1,
          nf = [],
          Ef = 0,
          af = -1,
          df = [];

        function sf(ff) {
          let tf;
          if (ff.lines > ef && ff instanceof wf)
            for (let If of ff.children) sf(If);
          else ff.lines > Lf && (Ef > Lf || !Ef) ? (Df(), nf.push(ff)) : ff instanceof Cf && Ef && (tf = df[df.length - 1]) instanceof Cf && ff.lines + tf.lines <= 32 ? (Ef += ff.lines, af += ff.length + 1, df[df.length - 1] = new Cf(tf.text.concat(ff.text), tf.length + 1 + ff.length)) : (Ef + ff.lines > bf && Df(), Ef += ff.lines, af += ff.length + 1, df.push(ff))
        }

        function Df() {
          0 != Ef && (nf.push(1 == df.length ? df[0] : wf.from(df, af)), af = -1, Ef = df.length = 0)
        }
        for (let zf of ff) sf(zf);
        return Df(), 1 == nf.length ? nf[0] : new wf(nf, tf)
      }
    }

    function Uf(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let ef = 0, Lf = 0, nf = !0; Lf < ff.length && ef <= bf; Lf++) {
        let Ef = ff[Lf],
          af = ef + Ef.length;
        af >= If && (af > bf && (Ef = Ef.slice(0, bf - ef)), ef < If && (Ef = Ef.slice(If - ef)), nf ? (tf[tf.length - 1] += Ef, nf = !1) : tf.push(Ef)), ef = af + 1
      }
      return tf
    }

    function Jf(ff, tf, If) {
      return Uf(ff, [""], tf, If)
    }
    of.empty = new Cf([""], 0);
    class rf {
      constructor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = tf, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [ff], this.offsets = [tf > 0 ? 1 : (ff instanceof Cf ? ff.text.length : ff.children.length) << 1]
      }
      nextInner(ff, tf) {
        for (this.done = this.lineBreak = !1;;) {
          let If = this.nodes.length - 1,
            bf = this.nodes[If],
            ef = this.offsets[If],
            Lf = ef >> 1,
            nf = bf instanceof Cf ? bf.text.length : bf.children.length;
          if (Lf == (tf > 0 ? nf : 0)) {
            if (0 == If) return this.done = !0, this.value = "", this;
            tf > 0 && this.offsets[If - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & ef) == (tf > 0 ? 0 : 1)) {
            if (this.offsets[If] += tf, 0 == ff) return this.lineBreak = !0, this.value = "\n", this;
            ff--
          } else if (bf instanceof Cf) {
            let ef = bf.text[Lf + (tf < 0 ? -1 : 0)];
            if (this.offsets[If] += tf, ef.length > Math.max(0, ff)) return this.value = 0 == ff ? ef : tf > 0 ? ef.slice(ff) : ef.slice(0, ef.length - ff), this;
            ff -= ef.length
          } else {
            let ef = bf.children[Lf + (tf < 0 ? -1 : 0)];
            ff > ef.length ? (ff -= ef.length, this.offsets[If] += tf) : (tf < 0 && this.offsets[If]--, this.nodes.push(ef), this.offsets.push(tf > 0 ? 1 : (ef instanceof Cf ? ef.text.length : ef.children.length) << 1))
          }
        }
      }
      next() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return ff < 0 && (this.nextInner(-ff, -this.dir), ff = this.value.length), this.nextInner(ff, this.dir)
      }
    }
    class Tf {
      constructor(ff, tf, If) {
        this.value = "", this.done = !1, this.cursor = new rf(ff, tf > If ? -1 : 1), this.pos = tf > If ? ff.length : 0, this.from = Math.min(tf, If), this.to = Math.max(tf, If)
      }
      nextInner(ff, tf) {
        if (tf < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        ff += Math.max(0, tf < 0 ? this.pos - this.to : this.from - this.pos);
        let If = tf < 0 ? this.pos - this.from : this.to - this.pos;
        ff > If && (ff = If), If -= ff;
        let {
          value: bf
        } = this.cursor.next(ff);
        return this.pos += (bf.length + ff) * tf, this.value = bf.length <= If ? bf : tf < 0 ? bf.slice(bf.length - If) : bf.slice(0, If), this.done = !this.value, this
      }
      next() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return ff < 0 ? ff = Math.max(ff, this.from - this.pos) : ff > 0 && (ff = Math.min(ff, this.to - this.pos)), this.nextInner(ff, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class Of {
      constructor(ff) {
        this.inner = ff, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: tf,
            lineBreak: If,
            value: bf
          } = this.inner.next(ff);
        return tf && this.afterBreak ? (this.value = "", this.afterBreak = !1) : tf ? (this.done = !0, this.value = "") : If ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = bf, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (of.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, rf.prototype[Symbol.iterator] = Tf.prototype[Symbol.iterator] = Of.prototype[Symbol.iterator] = function() {
      return this
    });
    class kf {
      constructor(ff, tf, If, bf) {
        this.from = ff, this.to = tf, this.number = If, this.text = bf
      }
      get length() {
        return this.to - this.from
      }
    }

    function Kf(ff, tf, If) {
      return [tf = Math.max(0, Math.min(ff.length, tf)), Math.max(tf, Math.min(ff.length, If))]
    }

    function lf(ff, tf) {
      return af(ff, tf, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function Bf(ff, tf) {
      let If = ff.charCodeAt(tf);
      if (!((bf = If) >= 55296 && bf < 56320) || tf + 1 == ff.length) return If;
      var bf;
      let ef = ff.charCodeAt(tf + 1);
      return function(ff) {
        return ff >= 56320 && ff < 57344
      }(ef) ? ef - 56320 + (If - 55296 << 10) + 65536 : If
    }

    function Qf(ff) {
      return ff <= 65535 ? String.fromCharCode(ff) : (ff -= 65536, String.fromCharCode(55296 + (ff >> 10), 56320 + (1023 & ff)))
    }

    function Yf(ff) {
      return ff < 65536 ? 1 : 2
    }
    const Af = /\r\n?|\n/;
    var Sf = function(ff) {
      return ff[ff.Simple = 0] = "Simple", ff[ff.TrackDel = 1] = "TrackDel", ff[ff.TrackBefore = 2] = "TrackBefore", ff[ff.TrackAfter = 3] = "TrackAfter", ff
    }(Sf || (Sf = {}));
    class Vf {
      constructor(ff) {
        this.sections = ff
      }
      get length() {
        let ff = 0;
        for (let tf = 0; tf < this.sections.length; tf += 2) ff += this.sections[tf];
        return ff
      }
      get newLength() {
        let ff = 0;
        for (let tf = 0; tf < this.sections.length; tf += 2) {
          let If = this.sections[tf + 1];
          ff += If < 0 ? this.sections[tf] : If
        }
        return ff
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(ff) {
        for (let tf = 0, If = 0, bf = 0; tf < this.sections.length;) {
          let ef = this.sections[tf++],
            Lf = this.sections[tf++];
          Lf < 0 ? (ff(If, bf, ef), bf += ef) : bf += Lf, If += ef
        }
      }
      iterChangedRanges(ff) {
        yf(this, ff, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let ff = [];
        for (let tf = 0; tf < this.sections.length;) {
          let If = this.sections[tf++],
            bf = this.sections[tf++];
          bf < 0 ? ff.push(If, bf) : ff.push(bf, If)
        }
        return new Vf(ff)
      }
      composeDesc(ff) {
        return this.empty ? ff : ff.empty ? this : hf(this, ff)
      }
      mapDesc(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return ff.empty ? this : mf(this, ff, tf)
      }
      mapPos(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Sf.Simple,
          bf = 0,
          ef = 0;
        for (let Lf = 0; Lf < this.sections.length;) {
          let nf = this.sections[Lf++],
            Ef = this.sections[Lf++],
            af = bf + nf;
          if (Ef < 0) {
            if (af > ff) return ef + (ff - bf);
            ef += nf
          } else {
            if (If != Sf.Simple && af >= ff && (If == Sf.TrackDel && bf < ff && af > ff || If == Sf.TrackBefore && bf < ff || If == Sf.TrackAfter && af > ff)) return null;
            if (af > ff || af == ff && tf < 0 && !nf) return ff == bf || tf < 0 ? ef : ef + Ef;
            ef += Ef
          }
          bf = af
        }
        if (ff > bf) throw new RangeError(`Position ${ff} is out of range for changeset of length ${bf}`);
        return ef
      }
      touchesRange(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ff;
        for (let If = 0, bf = 0; If < this.sections.length && bf <= tf;) {
          let ef = bf + this.sections[If++];
          if (this.sections[If++] >= 0 && bf <= tf && ef >= ff) return !(bf < ff && ef > tf) || "cover";
          bf = ef
        }
        return !1
      }
      toString() {
        let ff = "";
        for (let tf = 0; tf < this.sections.length;) {
          let If = this.sections[tf++],
            bf = this.sections[tf++];
          ff += (ff ? " " : "") + If + (bf >= 0 ? ":" + bf : "")
        }
        return ff
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(ff) {
        if (!Array.isArray(ff) || ff.length % 2 || ff.some((ff => "number" != typeof ff))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new Vf(ff)
      }
      static create(ff) {
        return new Vf(ff)
      }
    }
    class jf extends Vf {
      constructor(ff, tf) {
        super(ff), this.inserted = tf
      }
      apply(ff) {
        if (this.length != ff.length) throw new RangeError("Applying change set to a document with the wrong length");
        return yf(this, ((tf, If, bf, ef, Lf) => ff = ff.replace(bf, bf + (If - tf), Lf)), !1), ff
      }
      mapDesc(ff) {
        return mf(this, ff, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(ff) {
        let tf = this.sections.slice(),
          If = [];
        for (let bf = 0, ef = 0; bf < tf.length; bf += 2) {
          let Lf = tf[bf],
            nf = tf[bf + 1];
          if (nf >= 0) {
            tf[bf] = nf, tf[bf + 1] = Lf;
            let Ef = bf >> 1;
            for (; If.length < Ef;) If.push(of.empty);
            If.push(Lf ? ff.slice(ef, ef + Lf) : of.empty)
          }
          ef += Lf
        }
        return new jf(tf, If)
      }
      compose(ff) {
        return this.empty ? ff : ff.empty ? this : hf(this, ff, !0)
      }
      map(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return ff.empty ? this : mf(this, ff, tf, !0)
      }
      iterChanges(ff) {
        yf(this, ff, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return Vf.create(this.sections)
      }
      filter(ff) {
        let tf = [],
          If = [],
          bf = [],
          ef = new vf(this);
        ff: for (let Lf = 0, nf = 0;;) {
          let Ef = Lf == ff.length ? 1e9 : ff[Lf++];
          for (; nf < Ef || nf == Ef && 0 == ef.len;) {
            if (ef.done) break ff;
            let ff = Math.min(ef.len, Ef - nf);
            Rf(bf, ff, -1);
            let Lf = -1 == ef.ins ? -1 : 0 == ef.off ? ef.ins : 0;
            Rf(tf, ff, Lf), Lf > 0 && Pf(If, tf, ef.text), ef.forward(ff), nf += ff
          }
          let af = ff[Lf++];
          for (; nf < af;) {
            if (ef.done) break ff;
            let ff = Math.min(ef.len, af - nf);
            Rf(tf, ff, -1), Rf(bf, ff, -1 == ef.ins ? -1 : 0 == ef.off ? ef.ins : 0), ef.forward(ff), nf += ff
          }
        }
        return {
          changes: new jf(tf, If),
          filtered: Vf.create(bf)
        }
      }
      toJSON() {
        let ff = [];
        for (let tf = 0; tf < this.sections.length; tf += 2) {
          let If = this.sections[tf],
            bf = this.sections[tf + 1];
          bf < 0 ? ff.push(If) : 0 == bf ? ff.push([If]) : ff.push([If].concat(this.inserted[tf >> 1].toJSON()))
        }
        return ff
      }
      static of (ff, tf, If) {
        let bf = [],
          ef = [],
          Lf = 0,
          nf = null;

        function Ef() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !bf.length) return;
          Lf < tf && Rf(bf, tf - Lf, -1);
          let ff = new jf(bf, ef);
          nf = nf ? nf.compose(ff.map(nf)) : ff, bf = [], ef = [], Lf = 0
        }
        return function ff(af) {
          if (Array.isArray(af))
            for (let tf of af) ff(tf);
          else if (af instanceof jf) {
            if (af.length != tf) throw new RangeError(`Mismatched change set length (got ${af.length}, expected ${tf})`);
            Ef(), nf = nf ? nf.compose(af.map(nf)) : af
          } else {
            let {
              from: ff,
              to: nf = ff,
              insert: df
            } = af;
            if (ff > nf || ff < 0 || nf > tf) throw new RangeError(`Invalid change range ${ff} to ${nf} (in doc of length ${tf})`);
            let sf = df ? "string" == typeof df ? of.of(df.split(If || Af)) : df : of.empty,
              Df = sf.length;
            if (ff == nf && 0 == Df) return;
            ff < Lf && Ef(), ff > Lf && Rf(bf, ff - Lf, -1), Rf(bf, nf - ff, Df), Pf(ef, bf, sf), Lf = nf
          }
        }(ff), Ef(!nf), nf
      }
      static empty(ff) {
        return new jf(ff ? [ff, -1] : [], [])
      }
      static fromJSON(ff) {
        if (!Array.isArray(ff)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let tf = [],
          If = [];
        for (let bf = 0; bf < ff.length; bf++) {
          let ef = ff[bf];
          if ("number" == typeof ef) tf.push(ef, -1);
          else {
            if (!Array.isArray(ef) || "number" != typeof ef[0] || ef.some(((ff, tf) => tf && "string" != typeof ff))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == ef.length) tf.push(ef[0], 0);
            else {
              for (; If.length < bf;) If.push(of.empty);
              If[bf] = of.of(ef.slice(1)), tf.push(ef[0], If[bf].length)
            }
          }
        }
        return new jf(tf, If)
      }
      static createSet(ff, tf) {
        return new jf(ff, tf)
      }
    }

    function Rf(ff, tf, If) {
      let bf = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == tf && If <= 0) return;
      let ef = ff.length - 2;
      ef >= 0 && If <= 0 && If == ff[ef + 1] ? ff[ef] += tf : ef >= 0 && 0 == tf && 0 == ff[ef] ? ff[ef + 1] += If : bf ? (ff[ef] += tf, ff[ef + 1] += If) : ff.push(tf, If)
    }

    function Pf(ff, tf, If) {
      if (0 == If.length) return;
      let bf = tf.length - 2 >> 1;
      if (bf < ff.length) ff[ff.length - 1] = ff[ff.length - 1].append(If);
      else {
        for (; ff.length < bf;) ff.push(of.empty);
        ff.push(If)
      }
    }

    function yf(ff, tf, If) {
      let bf = ff.inserted;
      for (let ef = 0, Lf = 0, nf = 0; nf < ff.sections.length;) {
        let Ef = ff.sections[nf++],
          af = ff.sections[nf++];
        if (af < 0) ef += Ef, Lf += Ef;
        else {
          let df = ef,
            sf = Lf,
            Df = of.empty;
          for (; df += Ef, sf += af, af && bf && (Df = Df.append(bf[nf - 2 >> 1])), !(If || nf == ff.sections.length || ff.sections[nf + 1] < 0);) Ef = ff.sections[nf++], af = ff.sections[nf++];
          tf(ef, df, Lf, sf, Df), ef = df, Lf = sf
        }
      }
    }

    function mf(ff, tf, If) {
      let bf = [],
        ef = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        Lf = new vf(ff),
        nf = new vf(tf),
        Ef = 0;
      for (let af = -1;;) {
        if (++Ef > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (Lf.done && nf.len || nf.done && Lf.len) throw new Error("Mismatched change set lengths");
        if (-1 == Lf.ins && -1 == nf.ins) {
          let ff = Math.min(Lf.len, nf.len);
          Rf(bf, ff, -1), Lf.forward(ff), nf.forward(ff)
        } else if (nf.ins >= 0 && (Lf.ins < 0 || af == Lf.i || 0 == Lf.off && (nf.len < Lf.len || nf.len == Lf.len && !If))) {
          let ff = nf.len;
          for (Rf(bf, nf.ins, -1); ff;) {
            if (++Ef > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let tf = Math.min(Lf.len, ff);
            Lf.ins >= 0 && af < Lf.i && Lf.len <= tf && (Rf(bf, 0, Lf.ins), ef && Pf(ef, bf, Lf.text), af = Lf.i), Lf.forward(tf), ff -= tf
          }
          nf.next()
        } else {
          if (!(Lf.ins >= 0)) {
            if (Lf.done && nf.done) return ef ? jf.createSet(bf, ef) : Vf.create(bf);
            throw new Error("Mismatched change set lengths")
          } {
            let ff = 0,
              tf = Lf.len;
            for (; tf;) {
              if (++Ef > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == nf.ins) {
                let If = Math.min(tf, nf.len);
                ff += If, tf -= If, nf.forward(If)
              } else {
                if (!(0 == nf.ins && nf.len < tf)) break;
                tf -= nf.len, nf.next()
              }
            }
            Rf(bf, ff, af < Lf.i ? Lf.ins : 0), ef && af < Lf.i && Pf(ef, bf, Lf.text), af = Lf.i, Lf.forward(Lf.len - tf)
          }
        }
      }
    }

    function hf(ff, tf) {
      let If = [],
        bf = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        ef = new vf(ff),
        Lf = new vf(tf),
        nf = 0;
      for (let Ef = !1;;) {
        if (++nf > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (ef.done && Lf.done) return bf ? jf.createSet(If, bf) : Vf.create(If);
        if (0 == ef.ins) Rf(If, ef.len, 0, Ef), ef.next();
        else if (0 != Lf.len || Lf.done) {
          if (ef.done || Lf.done) throw new Error("Mismatched change set lengths");
          {
            let ff = Math.min(ef.len2, Lf.len),
              tf = If.length;
            if (-1 == ef.ins) {
              let tf = -1 == Lf.ins ? -1 : Lf.off ? 0 : Lf.ins;
              Rf(If, ff, tf, Ef), bf && tf && Pf(bf, If, Lf.text)
            } else - 1 == Lf.ins ? (Rf(If, ef.off ? 0 : ef.len, ff, Ef), bf && Pf(bf, If, ef.textBit(ff))) : (Rf(If, ef.off ? 0 : ef.len, Lf.off ? 0 : Lf.ins, Ef), bf && !Lf.off && Pf(bf, If, Lf.text));
            Ef = (ef.ins > ff || Lf.ins >= 0 && Lf.len > ff) && (Ef || If.length > tf), ef.forward2(ff), Lf.forward(ff)
          }
        } else Rf(If, 0, Lf.ins, Ef), bf && Pf(bf, If, Lf.text), Lf.next()
      }
    }
    class vf {
      constructor(ff) {
        this.set = ff, this.i = 0, this.next()
      }
      next() {
        let {
          sections: ff
        } = this.set;
        this.i < ff.length ? (this.len = ff[this.i++], this.ins = ff[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
      }
      get done() {
        return -2 == this.ins
      }
      get len2() {
        return this.ins < 0 ? this.len : this.ins
      }
      get text() {
        let {
          inserted: ff
        } = this.set, tf = this.i - 2 >> 1;
        return tf >= ff.length ? of.empty : ff[tf]
      }
      textBit(ff) {
        let {
          inserted: tf
        } = this.set, If = this.i - 2 >> 1;
        return If >= tf.length && !ff ? of.empty : tf[If].slice(this.off, null == ff ? void 0 : this.off + ff)
      }
      forward(ff) {
        ff == this.len ? this.next() : (this.len -= ff, this.off += ff)
      }
      forward2(ff) {
        -1 == this.ins ? this.forward(ff) : ff == this.ins ? this.next() : (this.ins -= ff, this.off += ff)
      }
    }
    class Nf {
      constructor(ff, tf, If) {
        this.from = ff, this.to = tf, this.flags = If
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
        let ff = 7 & this.flags;
        return 7 == ff ? null : ff
      }
      get goalColumn() {
        let ff = this.flags >> 6;
        return 16777215 == ff ? void 0 : ff
      }
      map(ff) {
        let tf, If, bf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? tf = If = ff.mapPos(this.from, bf) : (tf = ff.mapPos(this.from, 1), If = ff.mapPos(this.to, -1)), tf == this.from && If == this.to ? this : new Nf(tf, If, this.flags)
      }
      extend(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ff,
          If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (ff <= this.anchor && tf >= this.anchor) return Gf.range(ff, tf, void 0, void 0, If);
        let bf = Math.abs(ff - this.anchor) > Math.abs(tf - this.anchor) ? ff : tf;
        return Gf.range(this.anchor, bf, void 0, void 0, If)
      }
      eq(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == ff.anchor && this.head == ff.head && this.goalColumn == ff.goalColumn && (!tf || !this.empty || this.assoc == ff.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(ff) {
        if (!ff || "number" != typeof ff.anchor || "number" != typeof ff.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return Gf.range(ff.anchor, ff.head)
      }
      static create(ff, tf, If) {
        return new Nf(ff, tf, If)
      }
    }
    class Gf {
      constructor(ff, tf) {
        this.zD = ff, this.mainIndex = tf
      }
      map(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return ff.empty ? this : Gf.create(this.zD.map((If => If.map(ff, tf))), this.mainIndex)
      }
      eq(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.zD.length != ff.zD.length || this.mainIndex != ff.mainIndex) return !1;
        for (let If = 0; If < this.zD.length; If++)
          if (!this.zD[If].eq(ff.zD[If], tf)) return !1;
        return !0
      }
      get main() {
        return this.zD[this.mainIndex]
      }
      asSingle() {
        return 1 == this.zD.length ? this : new Gf([this.main], 0)
      }
      addRange(ff) {
        let tf = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return Gf.create([ff].concat(this.zD), tf ? 0 : this.mainIndex + 1)
      }
      replaceRange(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          If = this.zD.slice();
        return If[tf] = ff, Gf.create(If, this.mainIndex)
      }
      toJSON() {
        return {
          zD: this.zD.map((ff => ff.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(ff) {
        if (!ff || !Array.isArray(ff.zD) || "number" != typeof ff.main || ff.main >= ff.zD.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new Gf(ff.zD.map((ff => Nf.fromJSON(ff))), ff.main)
      }
      static single(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ff;
        return new Gf([Gf.range(ff, tf)], 0)
      }
      static create(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == ff.length) throw new RangeError("A selection needs at least one range");
        for (let If = 0, bf = 0; bf < ff.length; bf++) {
          let ef = ff[bf];
          if (ef.empty ? ef.from <= If : ef.from < If) return Gf.normalized(ff.slice(), tf);
          If = ef.to
        }
        return new Gf(ff, tf)
      }
      static cursor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          If = arguments.length > 2 ? arguments[2] : void 0,
          bf = arguments.length > 3 ? arguments[3] : void 0;
        return Nf.create(ff, ff, (0 == tf ? 0 : tf < 0 ? 8 : 16) | (null == If ? 7 : Math.min(6, If)) | (null !== bf && void 0 !== bf ? bf : 16777215) << 6)
      }
      static range(ff, tf, If, bf, ef) {
        let Lf = (null !== If && void 0 !== If ? If : 16777215) << 6 | (null == bf ? 7 : Math.min(6, bf));
        return ef || ff == tf || (ef = tf < ff ? 1 : -1), tf < ff ? Nf.create(tf, ff, 48 | Lf) : Nf.create(ff, tf, (ef ? ef < 0 ? 8 : 16 : 0) | Lf)
      }
      static normalized(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          If = ff[tf];
        ff.sort(((ff, tf) => ff.from - tf.from)), tf = ff.indexOf(If);
        for (let bf = 1; bf < ff.length; bf++) {
          let If = ff[bf],
            ef = ff[bf - 1];
          if (If.empty ? If.from <= ef.to : If.from < ef.to) {
            let Lf = ef.from,
              nf = Math.max(If.to, ef.to);
            bf <= tf && tf--, ff.splice(--bf, 2, If.anchor > If.head ? Gf.range(nf, Lf) : Gf.range(Lf, nf))
          }
        }
        return new Gf(ff, tf)
      }
    }

    function Zf(ff, tf) {
      for (let If of ff.zD)
        if (If.to > tf) throw new RangeError("Selection points outside of document")
    }
    let xf = 0;
    class Mf {
      constructor(ff, tf, If, bf, ef) {
        this.combine = ff, this.compareInput = tf, this.compare = If, this.isStatic = bf, this.id = xf++, this.default = ff([]), this.extensions = "function" == typeof ef ? ef(this) : ef
      }
      get reader() {
        return this
      }
      static define() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new Mf(ff.combine || (ff => ff), ff.compareInput || ((ff, tf) => ff === tf), ff.compare || (ff.combine ? (ff, tf) => ff === tf : Wf), !!ff.static, ff.enables)
      }
      of(ff) {
        return new qf([], this, 0, ff)
      }
      compute(ff, tf) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new qf(ff, this, 1, tf)
      }
      computeN(ff, tf) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new qf(ff, this, 2, tf)
      }
      from(ff, tf) {
        return tf || (tf = ff => ff), this.compute([ff], (If => tf(If.field(ff))))
      }
    }

    function Wf(ff, tf) {
      return ff == tf || ff.length == tf.length && ff.every(((ff, If) => ff === tf[If]))
    }
    class qf {
      constructor(ff, tf, If, bf) {
        this.dependencies = ff, this.facet = tf, this.type = If, this.value = bf, this.id = xf++
      }
      dynamicSlot(ff) {
        var tf;
        let If = this.value,
          bf = this.facet.compareInput,
          ef = this.id,
          Lf = ff[ef] >> 1,
          nf = 2 == this.type,
          Ef = !1,
          af = !1,
          df = [];
        for (let sf of this.dependencies) "doc" == sf ? Ef = !0 : "selection" == sf ? af = !0 : 0 == (1 & (null !== (tf = ff[sf.id]) && void 0 !== tf ? tf : 1)) && df.push(ff[sf.id]);
        return {
          create: ff => (ff.values[Lf] = If(ff), 1),
          update(ff, tf) {
            if (Ef && tf.docChanged || af && (tf.docChanged || tf.selection) || pf(ff, df)) {
              let tf = If(ff);
              if (nf ? !gf(tf, ff.values[Lf], bf) : !bf(tf, ff.values[Lf])) return ff.values[Lf] = tf, 1
            }
            return 0
          },
          reconfigure: (ff, tf) => {
            let Ef, af = tf.config.address[ef];
            if (null != af) {
              let ef = zt(tf, af);
              if (this.dependencies.every((If => If instanceof Mf ? tf.facet(If) === ff.facet(If) : !(If instanceof ft) || tf.field(If, !1) == ff.field(If, !1))) || (nf ? gf(Ef = If(ff), ef, bf) : bf(Ef = If(ff), ef))) return ff.values[Lf] = ef, 0
            } else Ef = If(ff);
            return ff.values[Lf] = Ef, 1
          }
        }
      }
    }

    function gf(ff, tf, If) {
      if (ff.length != tf.length) return !1;
      for (let bf = 0; bf < ff.length; bf++)
        if (!If(ff[bf], tf[bf])) return !1;
      return !0
    }

    function pf(ff, tf) {
      let If = !1;
      for (let bf of tf) 1 & Dt(ff, bf) && (If = !0);
      return If
    }

    function Ff(ff, tf, If) {
      let bf = If.map((tf => ff[tf.id])),
        ef = If.map((ff => ff.type)),
        Lf = bf.filter((ff => !(1 & ff))),
        nf = ff[tf.id] >> 1;

      function Ef(ff) {
        let If = [];
        for (let tf = 0; tf < bf.length; tf++) {
          let Lf = zt(ff, bf[tf]);
          if (2 == ef[tf])
            for (let ff of Lf) If.push(ff);
          else If.push(Lf)
        }
        return tf.combine(If)
      }
      return {
        create(ff) {
          for (let tf of bf) Dt(ff, tf);
          return ff.values[nf] = Ef(ff), 1
        },
        update(ff, If) {
          if (!pf(ff, Lf)) return 0;
          let bf = Ef(ff);
          return tf.compare(bf, ff.values[nf]) ? 0 : (ff.values[nf] = bf, 1)
        },
        reconfigure(ff, ef) {
          let Lf = pf(ff, bf),
            af = ef.config.facets[tf.id],
            df = ef.facet(tf);
          if (af && !Lf && Wf(If, af)) return ff.values[nf] = df, 0;
          let sf = Ef(ff);
          return tf.compare(sf, df) ? (ff.values[nf] = df, 0) : (ff.values[nf] = sf, 1)
        }
      }
    }
    const Hf = Mf.define({
      static: !0
    });
    class ft {
      constructor(ff, tf, If, bf, ef) {
        this.id = ff, this.createF = tf, this.updateF = If, this.compareF = bf, this.spec = ef, this.provides = void 0
      }
      static define(ff) {
        let tf = new ft(xf++, ff.create, ff.update, ff.compare || ((ff, tf) => ff === tf), ff);
        return ff.provide && (tf.provides = ff.provide(tf)), tf
      }
      create(ff) {
        let tf = ff.facet(Hf).find((ff => ff.field == this));
        return ((null === tf || void 0 === tf ? void 0 : tf.create) || this.createF)(ff)
      }
      slot(ff) {
        let tf = ff[this.id] >> 1;
        return {
          create: ff => (ff.values[tf] = this.create(ff), 1),
          update: (ff, If) => {
            let bf = ff.values[tf],
              ef = this.updateF(bf, If);
            return this.compareF(bf, ef) ? 0 : (ff.values[tf] = ef, 1)
          },
          reconfigure: (ff, If) => {
            let bf, ef = ff.facet(Hf),
              Lf = If.facet(Hf);
            return (bf = ef.find((ff => ff.field == this))) && bf != Lf.find((ff => ff.field == this)) ? (ff.values[tf] = bf.create(ff), 1) : null != If.config.address[this.id] ? (ff.values[tf] = If.field(this), 0) : (ff.values[tf] = this.create(ff), 1)
          }
        }
      }
      init(ff) {
        return [this, Hf.of({
          field: this,
          create: ff
        })]
      }
      get extension() {
        return this
      }
    }
    const tt = 4,
      It = 3,
      bt = 2,
      et = 1;

    function Lt(ff) {
      return tf => new Et(tf, ff)
    }
    const nt = {
      highest: Lt(0),
      high: Lt(et),
      default: Lt(bt),
      low: Lt(It),
      lowest: Lt(tt)
    };
    class Et {
      constructor(ff, tf) {
        this.inner = ff, this.prec = tf
      }
    }
    class dt {
      of(ff) {
        return new ct(this, ff)
      }
      reconfigure(ff) {
        return dt.reconfigure.of({
          compartment: this,
          extension: ff
        })
      }
      get(ff) {
        return ff.config.compartments.get(this)
      }
    }
    class ct {
      constructor(ff, tf) {
        this.compartment = ff, this.inner = tf
      }
    }
    class st {
      constructor(ff, tf, If, bf, ef, Lf) {
        for (this.base = ff, this.compartments = tf, this.dynamicSlots = If, this.address = bf, this.staticValues = ef, this.facets = Lf, this.statusTemplate = []; this.statusTemplate.length < If.length;) this.statusTemplate.push(0)
      }
      staticFacet(ff) {
        let tf = this.address[ff.id];
        return null == tf ? ff.default : this.staticValues[tf >> 1]
      }
      static resolve(ff, tf, If) {
        let bf = [],
          ef = Object.create(null),
          Lf = new Map;
        for (let Df of function(ff, tf, If) {
            let bf = [
                [],
                [],
                [],
                [],
                []
              ],
              ef = new Map;

            function Lf(ff, nf) {
              let Ef = ef.get(ff);
              if (null != Ef) {
                if (Ef <= nf) return;
                let tf = bf[Ef].indexOf(ff);
                tf > -1 && bf[Ef].splice(tf, 1), ff instanceof ct && If.delete(ff.compartment)
              }
              if (ef.set(ff, nf), Array.isArray(ff))
                for (let tf of ff) Lf(tf, nf);
              else if (ff instanceof ct) {
                if (If.has(ff.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let bf = tf.get(ff.compartment) || ff.inner;
                If.set(ff.compartment, bf), Lf(bf, nf)
              } else if (ff instanceof Et) Lf(ff.inner, ff.prec);
              else if (ff instanceof ft) bf[nf].push(ff), ff.provides && Lf(ff.provides, nf);
              else if (ff instanceof qf) bf[nf].push(ff), ff.facet.extensions && Lf(ff.facet.extensions, bt);
              else {
                let tf = ff.extension;
                if (!tf) throw new Error(`Unrecognized extension value in extension set (${ff}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                Lf(tf, nf)
              }
            }
            return Lf(ff, bt), bf.reduce(((ff, tf) => ff.concat(tf)))
          }(ff, tf, Lf)) Df instanceof ft ? bf.push(Df) : (ef[Df.facet.id] || (ef[Df.facet.id] = [])).push(Df);
        let nf = Object.create(null),
          Ef = [],
          af = [];
        for (let Df of bf) nf[Df.id] = af.length << 1, af.push((ff => Df.slot(ff)));
        let df = null === If || void 0 === If ? void 0 : If.config.facets;
        for (let Df in ef) {
          let ff = ef[Df],
            tf = ff[0].facet,
            bf = df && df[Df] || [];
          if (ff.every((ff => 0 == ff.type)))
            if (nf[tf.id] = Ef.length << 1 | 1, Wf(bf, ff)) Ef.push(If.facet(tf));
            else {
              let bf = tf.combine(ff.map((ff => ff.value)));
              Ef.push(If && tf.compare(bf, If.facet(tf)) ? If.facet(tf) : bf)
            }
          else {
            for (let tf of ff) 0 == tf.type ? (nf[tf.id] = Ef.length << 1 | 1, Ef.push(tf.value)) : (nf[tf.id] = af.length << 1, af.push((ff => tf.dynamicSlot(ff))));
            nf[tf.id] = af.length << 1, af.push((If => Ff(If, tf, ff)))
          }
        }
        let sf = af.map((ff => ff(nf)));
        return new st(ff, Lf, sf, nf, Ef, ef)
      }
    }

    function Dt(ff, tf) {
      if (1 & tf) return 2;
      let If = tf >> 1,
        bf = ff.status[If];
      if (4 == bf) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & bf) return bf;
      ff.status[If] = 4;
      let ef = ff.computeSlot(ff, ff.config.dynamicSlots[If]);
      return ff.status[If] = 2 | ef
    }

    function zt(ff, tf) {
      return 1 & tf ? ff.config.staticValues[tf >> 1] : ff.values[tf >> 1]
    }
    const ut = Mf.define(),
      Xt = Mf.define({
        combine: ff => ff.some((ff => ff)),
        static: !0
      }),
      ot = Mf.define({
        combine: ff => ff.length ? ff[0] : void 0,
        static: !0
      }),
      Ct = Mf.define(),
      wt = Mf.define(),
      Ut = Mf.define(),
      Jt = Mf.define({
        combine: ff => !!ff.length && ff[0]
      });
    class rt {
      constructor(ff, tf) {
        this.type = ff, this.value = tf
      }
      static define() {
        return new Tt
      }
    }
    class Tt {
      of(ff) {
        return new rt(this, ff)
      }
    }
    class Ot {
      constructor(ff) {
        this.map = ff
      }
      of(ff) {
        return new kt(this, ff)
      }
    }
    class kt {
      constructor(ff, tf) {
        this.type = ff, this.value = tf
      }
      map(ff) {
        let tf = this.type.map(this.value, ff);
        return void 0 === tf ? void 0 : tf == this.value ? this : new kt(this.type, tf)
      }
      is(ff) {
        return this.type == ff
      }
      static define() {
        return new Ot((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (ff => ff))
      }
      static mapEffects(ff, tf) {
        if (!ff.length) return ff;
        let If = [];
        for (let bf of ff) {
          let ff = bf.map(tf);
          ff && If.push(ff)
        }
        return If
      }
    }
    kt.reconfigure = kt.define(), kt.appendConfig = kt.define();
    class Kt {
      constructor(ff, tf, If, bf, ef, Lf) {
        this.startState = ff, this.changes = tf, this.selection = If, this.effects = bf, this.annotations = ef, this.scrollIntoView = Lf, this._doc = null, this._state = null, If && Zf(If, tf.newLength), ef.some((ff => ff.type == Kt.time)) || (this.annotations = ef.concat(Kt.time.of(Date.now())))
      }
      static create(ff, tf, If, bf, ef, Lf) {
        return new Kt(ff, tf, If, bf, ef, Lf)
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
      annotation(ff) {
        for (let tf of this.annotations)
          if (tf.type == ff) return tf.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(ff) {
        let tf = this.annotation(Kt.userEvent);
        return !(!tf || !(tf == ff || tf.length > ff.length && tf.slice(0, ff.length) == ff && "." == tf[ff.length]))
      }
    }

    function lt(ff, tf) {
      let If = [];
      for (let bf = 0, ef = 0;;) {
        let Lf, nf;
        if (bf < ff.length && (ef == tf.length || tf[ef] >= ff[bf])) Lf = ff[bf++], nf = ff[bf++];
        else {
          if (!(ef < tf.length)) return If;
          Lf = tf[ef++], nf = tf[ef++]
        }!If.length || If[If.length - 1] < Lf ? If.push(Lf, nf) : If[If.length - 1] < nf && (If[If.length - 1] = nf)
      }
    }

    function Bt(ff, tf, If) {
      var bf;
      let ef, Lf, nf;
      return If ? (ef = tf.changes, Lf = jf.empty(tf.changes.length), nf = ff.changes.compose(tf.changes)) : (ef = tf.changes.map(ff.changes), Lf = ff.changes.mapDesc(tf.changes, !0), nf = ff.changes.compose(ef)), {
        changes: nf,
        selection: tf.selection ? tf.selection.map(Lf) : null === (bf = ff.selection) || void 0 === bf ? void 0 : bf.map(ef),
        effects: kt.mapEffects(ff.effects, ef).concat(kt.mapEffects(tf.effects, Lf)),
        annotations: ff.annotations.length ? ff.annotations.concat(tf.annotations) : tf.annotations,
        scrollIntoView: ff.scrollIntoView || tf.scrollIntoView
      }
    }

    function Qt(ff, tf, If) {
      let bf = tf.selection,
        ef = St(tf.annotations);
      return tf.userEvent && (ef = ef.concat(Kt.userEvent.of(tf.userEvent))), {
        changes: tf.changes instanceof jf ? tf.changes : jf.of(tf.changes || [], If, ff.facet(ot)),
        selection: bf && (bf instanceof Gf ? bf : Gf.single(bf.anchor, bf.head)),
        effects: St(tf.effects),
        annotations: ef,
        scrollIntoView: !!tf.scrollIntoView
      }
    }

    function Yt(ff, tf, If) {
      let bf = Qt(ff, tf.length ? tf[0] : {}, ff.doc.length);
      tf.length && !1 === tf[0].filter && (If = !1);
      for (let Lf = 1; Lf < tf.length; Lf++) {
        !1 === tf[Lf].filter && (If = !1);
        let ef = !!tf[Lf].sequential;
        bf = Bt(bf, Qt(ff, tf[Lf], ef ? bf.changes.newLength : ff.doc.length), ef)
      }
      let ef = Kt.create(ff, bf.changes, bf.selection, bf.effects, bf.annotations, bf.scrollIntoView);
      return function(ff) {
        let tf = ff.startState,
          If = tf.facet(Ut),
          bf = ff;
        for (let ef = If.length - 1; ef >= 0; ef--) {
          let Lf = If[ef](ff);
          Lf && Object.keys(Lf).length && (bf = Bt(bf, Qt(tf, Lf, ff.changes.newLength), !0))
        }
        return bf == ff ? ff : Kt.create(tf, ff.changes, ff.selection, bf.effects, bf.annotations, bf.scrollIntoView)
      }(If ? function(ff) {
        let tf = ff.startState,
          If = !0;
        for (let ef of tf.facet(Ct)) {
          let tf = ef(ff);
          if (!1 === tf) {
            If = !1;
            break
          }
          Array.isArray(tf) && (If = !0 === If ? tf : lt(If, tf))
        }
        if (!0 !== If) {
          let bf, ef;
          if (!1 === If) ef = ff.changes.invertedDesc, bf = jf.empty(tf.doc.length);
          else {
            let tf = ff.changes.filter(If);
            bf = tf.changes, ef = tf.filtered.mapDesc(tf.changes).invertedDesc
          }
          ff = Kt.create(tf, bf, ff.selection && ff.selection.map(ef), kt.mapEffects(ff.effects, ef), ff.annotations, ff.scrollIntoView)
        }
        let bf = tf.facet(wt);
        for (let ef = bf.length - 1; ef >= 0; ef--) {
          let If = bf[ef](ff);
          ff = If instanceof Kt ? If : Array.isArray(If) && 1 == If.length && If[0] instanceof Kt ? If[0] : Yt(tf, St(If), !1)
        }
        return ff
      }(ef) : ef)
    }
    Kt.time = rt.define(), Kt.userEvent = rt.define(), Kt.addToHistory = rt.define(), Kt.remote = rt.define();
    const At = [];

    function St(ff) {
      return null == ff ? At : Array.isArray(ff) ? ff : [ff]
    }
    var Vt = function(ff) {
      return ff[ff.Word = 0] = "Word", ff[ff.Space = 1] = "Space", ff[ff.Other = 2] = "Other", ff
    }(Vt || (Vt = {}));
    const jt = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let Rt;
    try {
      Rt = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (LI) {}

    function Pt(ff) {
      return tf => {
        if (!/\S/.test(tf)) return Vt.Space;
        if (function(ff) {
            if (Rt) return Rt.test(ff);
            for (let tf = 0; tf < ff.length; tf++) {
              let If = ff[tf];
              if (/\w/.test(If) || If > "\x80" && (If.toUpperCase() != If.toLowerCase() || jt.test(If))) return !0
            }
            return !1
          }(tf)) return Vt.Word;
        for (let If = 0; If < ff.length; If++)
          if (tf.indexOf(ff[If]) > -1) return Vt.Word;
        return Vt.Other
      }
    }
    class yt {
      constructor(ff, tf, If, bf, ef, Lf) {
        this.config = ff, this.doc = tf, this.selection = If, this.values = bf, this.status = ff.statusTemplate.slice(), this.computeSlot = ef, Lf && (Lf._state = this);
        for (let nf = 0; nf < this.config.dynamicSlots.length; nf++) Dt(this, nf << 1);
        this.computeSlot = null
      }
      field(ff) {
        let tf = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          If = this.config.address[ff.id];
        if (null != If) return Dt(this, If), zt(this, If);
        if (tf) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
        return Yt(this, tf, !0)
      }
      applyTransaction(ff) {
        let tf, If = this.config,
          {
            base: bf,
            compartments: ef
          } = If;
        for (let nf of ff.effects) nf.is(dt.reconfigure) ? (If && (ef = new Map, If.compartments.forEach(((ff, tf) => ef.set(tf, ff))), If = null), ef.set(nf.value.compartment, nf.value.extension)) : nf.is(kt.reconfigure) ? (If = null, bf = nf.value) : nf.is(kt.appendConfig) && (If = null, bf = St(bf).concat(nf.value));
        if (If) tf = ff.startState.values.slice();
        else {
          If = st.resolve(bf, ef, this), tf = new yt(If, this.doc, this.selection, If.dynamicSlots.map((() => null)), ((ff, tf) => tf.reconfigure(ff, this)), null).values
        }
        let Lf = ff.startState.facet(Xt) ? ff.newSelection : ff.newSelection.asSingle();
        new yt(If, ff.newDoc, Lf, tf, ((tf, If) => If.update(tf, ff)), ff)
      }
      replaceSelection(ff) {
        return "string" == typeof ff && (ff = this.toText(ff)), this.changeByRange((tf => ({
          changes: {
            from: tf.from,
            to: tf.to,
            insert: ff
          },
          range: Gf.cursor(tf.from + ff.length)
        })))
      }
      changeByRange(ff) {
        let tf = this.selection,
          If = ff(tf.zD[0]),
          bf = this.changes(If.changes),
          ef = [If.range],
          Lf = St(If.effects);
        for (let nf = 1; nf < tf.zD.length; nf++) {
          let If = ff(tf.zD[nf]),
            Ef = this.changes(If.changes),
            af = Ef.map(bf);
          for (let ff = 0; ff < nf; ff++) ef[ff] = ef[ff].map(af);
          let df = bf.mapDesc(Ef, !0);
          ef.push(If.range.map(df)), bf = bf.compose(af), Lf = kt.mapEffects(Lf, af).concat(kt.mapEffects(St(If.effects), df))
        }
        return {
          changes: bf,
          selection: Gf.create(ef, tf.mainIndex),
          effects: Lf
        }
      }
      changes() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return ff instanceof jf ? ff : jf.of(ff, this.doc.length, this.facet(yt.lineSeparator))
      }
      toText(ff) {
        return of.of(ff.split(this.facet(yt.lineSeparator) || Af))
      }
      sliceDoc() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(ff, tf, this.lineBreak)
      }
      facet(ff) {
        let tf = this.config.address[ff.id];
        return null == tf ? ff.default : (Dt(this, tf), zt(this, tf))
      }
      toJSON(ff) {
        let tf = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (ff)
          for (let If in ff) {
            let bf = ff[If];
            bf instanceof ft && null != this.config.address[bf.id] && (tf[If] = bf.spec.toJSON(this.field(ff[If]), this))
          }
        return tf
      }
      static fromJSON(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          If = arguments.length > 2 ? arguments[2] : void 0;
        if (!ff || "string" != typeof ff.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let bf = [];
        if (If)
          for (let ef in If)
            if (Object.prototype.hasOwnProperty.call(ff, ef)) {
              let tf = If[ef],
                Lf = ff[ef];
              bf.push(tf.init((ff => tf.spec.fromJSON(Lf, ff))))
            } return yt.create({
          doc: ff.doc,
          selection: Gf.fromJSON(ff.selection),
          extensions: tf.extensions ? bf.concat([tf.extensions]) : bf
        })
      }
      static create() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          tf = st.resolve(ff.extensions || [], new Map),
          If = ff.doc instanceof of ? ff.doc : of.of((ff.doc || "").split(tf.staticFacet(yt.lineSeparator) || Af)),
          bf = ff.selection ? ff.selection instanceof Gf ? ff.selection : Gf.single(ff.selection.anchor, ff.selection.head) : Gf.single(0);
        return Zf(bf, If.length), tf.staticFacet(Xt) || (bf = bf.asSingle()), new yt(tf, If, bf, tf.dynamicSlots.map((() => null)), ((ff, tf) => tf.create(ff)), null)
      }
      get tabSize() {
        return this.facet(yt.tabSize)
      }
      get lineBreak() {
        return this.facet(yt.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(Jt)
      }
      phrase(ff) {
        for (var tf = arguments.length, If = new Array(tf > 1 ? tf - 1 : 0), bf = 1; bf < tf; bf++) If[bf - 1] = arguments[bf];
        for (let ef of this.facet(yt.phrases))
          if (Object.prototype.hasOwnProperty.call(ef, ff)) {
            ff = ef[ff];
            break
          } return If.length && (ff = ff.replace(/\$(\$|\d*)/g, ((ff, tf) => {
          if ("$" == tf) return "$";
          let bf = +(tf || 1);
          return !bf || bf > If.length ? ff : If[bf - 1]
        }))), ff
      }
      languageDataAt(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          bf = [];
        for (let ef of this.facet(ut))
          for (let Lf of ef(this, tf, If)) Object.prototype.hasOwnProperty.call(Lf, ff) && bf.push(Lf[ff]);
        return bf
      }
      charCategorizer(ff) {
        let tf = this.languageDataAt("wordChars", ff);
        return Pt(tf.length ? tf[0] : "")
      }
      wordAt(ff) {
        let {
          text: tf,
          from: If,
          length: bf
        } = this.doc.lineAt(ff), ef = this.charCategorizer(ff), Lf = ff - If, nf = ff - If;
        for (; Lf > 0;) {
          let ff = lf(tf, Lf, !1);
          if (ef(tf.slice(ff, Lf)) != Vt.Word) break;
          Lf = ff
        }
        for (; nf < bf;) {
          let ff = lf(tf, nf);
          if (ef(tf.slice(nf, ff)) != Vt.Word) break;
          nf = ff
        }
        return Lf == nf ? null : Gf.range(Lf + If, nf + If)
      }
    }

    function mt(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        bf = {};
      for (let ef of ff)
        for (let ff of Object.keys(ef)) {
          let tf = ef[ff],
            Lf = bf[ff];
          if (void 0 === Lf) bf[ff] = tf;
          else if (Lf === tf || void 0 === tf);
          else {
            if (!Object.hasOwnProperty.call(If, ff)) throw new Error("Config merge conflict for field " + ff);
            bf[ff] = If[ff](Lf, tf)
          }
        }
      for (let ef in tf) void 0 === bf[ef] && (bf[ef] = tf[ef]);
      return bf
    }
    yt.allowMultipleSelections = Xt, yt.tabSize = Mf.define({
      combine: ff => ff.length ? ff[0] : 4
    }), yt.lineSeparator = ot, yt.readOnly = Jt, yt.phrases = Mf.define({
      compare(ff, tf) {
        let If = Object.keys(ff),
          bf = Object.keys(tf);
        return If.length == bf.length && If.every((If => ff[If] == tf[If]))
      }
    }), yt.languageData = ut, yt.changeFilter = Ct, yt.transactionFilter = wt, yt.transactionExtender = Ut, dt.reconfigure = kt.define();
    class ht {
      eq(ff) {
        return this == ff
      }
      range(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ff;
        return Nt.create(ff, tf, this)
      }
    }

    function vt(ff, tf) {
      return ff == tf || ff.constructor == tf.constructor && ff.eq(tf)
    }
    ht.prototype.startSide = ht.prototype.endSide = 0, ht.prototype.point = !1, ht.prototype.mapMode = Sf.TrackDel;
    class Nt {
      constructor(ff, tf, If) {
        this.from = ff, this.to = tf, this.value = If
      }
      static create(ff, tf, If) {
        return new Nt(ff, tf, If)
      }
    }

    function Gt(ff, tf) {
      return ff.from - tf.from || ff.value.startSide - tf.value.startSide
    }
    class Zt {
      constructor(ff, tf, If, bf) {
        this.from = ff, this.to = tf, this.value = If, this.Vtf = bf
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(ff, tf, If) {
        let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          ef = If ? this.to : this.from;
        for (let Lf = bf, nf = ef.length;;) {
          if (Lf == nf) return Lf;
          let bf = Lf + nf >> 1,
            Ef = ef[bf] - ff || (If ? this.value[bf].endSide : this.value[bf].startSide) - tf;
          if (bf == Lf) return Ef >= 0 ? Lf : nf;
          Ef >= 0 ? nf = bf : Lf = bf + 1
        }
      }
      between(ff, tf, If, bf) {
        for (let ef = this.findIndex(tf, -1e9, !0), Lf = this.findIndex(If, 1e9, !1, ef); ef < Lf; ef++)
          if (!1 === bf(this.from[ef] + ff, this.to[ef] + ff, this.value[ef])) return !1
      }
      map(ff, tf) {
        let If = [],
          bf = [],
          ef = [],
          Lf = -1,
          nf = -1;
        for (let Ef = 0; Ef < this.value.length; Ef++) {
          let af, df, sf = this.value[Ef],
            Df = this.from[Ef] + ff,
            zf = this.to[Ef] + ff;
          if (Df == zf) {
            let ff = tf.mapPos(Df, sf.startSide, sf.mapMode);
            if (null == ff) continue;
            if (af = df = ff, sf.startSide != sf.endSide && (df = tf.mapPos(Df, sf.endSide), df < af)) continue
          } else if (af = tf.mapPos(Df, sf.startSide), df = tf.mapPos(zf, sf.endSide), af > df || af == df && sf.startSide > 0 && sf.endSide <= 0) continue;
          (df - af || sf.endSide - sf.startSide) < 0 || (Lf < 0 && (Lf = af), sf.point && (nf = Math.max(nf, df - af)), If.push(sf), bf.push(af - Lf), ef.push(df - Lf))
        }
        return {
          mapped: If.length ? new Zt(bf, ef, If, nf) : null,
          pos: Lf
        }
      }
    }
    class xt {
      constructor(ff, tf, If, bf) {
        this.chunkPos = ff, this.chunk = tf, this.nextLayer = If, this.Vtf = bf
      }
      static create(ff, tf, If, bf) {
        return new xt(ff, tf, If, bf)
      }
      get length() {
        let ff = this.chunk.length - 1;
        return ff < 0 ? 0 : Math.max(this.chunkEnd(ff), this.nextLayer.length)
      }
      get size() {
        if (this.Ms) return 0;
        let ff = this.nextLayer.size;
        for (let tf of this.chunk) ff += tf.value.length;
        return ff
      }
      chunkEnd(ff) {
        return this.chunkPos[ff] + this.chunk[ff].length
      }
      update(ff) {
        let {
          add: tf = [],
          sort: If = !1,
          filterFrom: bf = 0,
          filterTo: ef = this.length
        } = ff, Lf = ff.filter;
        if (0 == tf.length && !Lf) return this;
        if (If && (tf = tf.slice().sort(Gt)), this.Ms) return tf.length ? xt.of(tf) : this;
        let nf = new Wt(this, null, -1).goto(0),
          Ef = 0,
          af = [],
          df = new it;
        for (; nf.value || Ef < tf.length;)
          if (Ef < tf.length && (nf.from - tf[Ef].from || nf.startSide - tf[Ef].value.startSide) >= 0) {
            let ff = tf[Ef++];
            df.addInner(ff.from, ff.to, ff.value) || af.push(ff)
          } else 1 == nf.rangeIndex && nf.chunkIndex < this.chunk.length && (Ef == tf.length || this.chunkEnd(nf.chunkIndex) < tf[Ef].from) && (!Lf || bf > this.chunkEnd(nf.chunkIndex) || ef < this.chunkPos[nf.chunkIndex]) && df.addChunk(this.chunkPos[nf.chunkIndex], this.chunk[nf.chunkIndex]) ? nf.nextChunk() : ((!Lf || bf > nf.to || ef < nf.from || Lf(nf.from, nf.to, nf.value)) && (df.addInner(nf.from, nf.to, nf.value) || af.push(Nt.create(nf.from, nf.to, nf.value))), nf.next());
        return df.finishInner(this.nextLayer.Ms && !af.length ? xt.empty : this.nextLayer.update({
          add: af,
          filter: Lf,
          filterFrom: bf,
          filterTo: ef
        }))
      }
      map(ff) {
        if (ff.empty || this.Ms) return this;
        let tf = [],
          If = [],
          bf = -1;
        for (let Lf = 0; Lf < this.chunk.length; Lf++) {
          let ef = this.chunkPos[Lf],
            nf = this.chunk[Lf],
            Ef = ff.touchesRange(ef, ef + nf.length);
          if (!1 === Ef) bf = Math.max(bf, nf.Vtf), tf.push(nf), If.push(ff.mapPos(ef));
          else if (!0 === Ef) {
            let {
              mapped: Lf,
              pos: Ef
            } = nf.map(ef, ff);
            Lf && (bf = Math.max(bf, Lf.Vtf), tf.push(Lf), If.push(Ef))
          }
        }
        let ef = this.nextLayer.map(ff);
        return 0 == tf.length ? ef : new xt(If, tf, ef || xt.empty, bf)
      }
      between(ff, tf, If) {
        if (!this.Ms) {
          for (let bf = 0; bf < this.chunk.length; bf++) {
            let ef = this.chunkPos[bf],
              Lf = this.chunk[bf];
            if (tf >= ef && ff <= ef + Lf.length && !1 === Lf.between(ef, ff - ef, tf - ef, If)) return
          }
          this.nextLayer.between(ff, tf, If)
        }
      }
      iter() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return qt.from([this]).goto(ff)
      }
      get Ms() {
        return this.nextLayer == this
      }
      static iter(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return qt.from(ff).goto(tf)
      }
      static compare(ff, tf, If, bf) {
        let ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          Lf = ff.filter((ff => ff.Vtf > 0 || !ff.Ms && ff.Vtf >= ef)),
          nf = tf.filter((ff => ff.Vtf > 0 || !ff.Ms && ff.Vtf >= ef)),
          Ef = Mt(Lf, nf, If),
          af = new pt(Lf, Ef, ef),
          df = new pt(nf, Ef, ef);
        If.iterGaps(((ff, tf, If) => Ft(af, ff, df, tf, If, bf))), If.empty && 0 == If.length && Ft(af, 0, df, 0, 0, bf)
      }
      static eq(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          bf = arguments.length > 3 ? arguments[3] : void 0;
        null == bf && (bf = 999999999);
        let ef = ff.filter((ff => !ff.Ms && tf.indexOf(ff) < 0)),
          Lf = tf.filter((tf => !tf.Ms && ff.indexOf(tf) < 0));
        if (ef.length != Lf.length) return !1;
        if (!ef.length) return !0;
        let nf = Mt(ef, Lf),
          Ef = new pt(ef, nf, 0).goto(If),
          af = new pt(Lf, nf, 0).goto(If);
        for (;;) {
          if (Ef.to != af.to || !Ht(Ef.active, af.active) || Ef.point && (!af.point || !vt(Ef.point, af.point))) return !1;
          if (Ef.to > bf) return !0;
          Ef.next(), af.next()
        }
      }
      static spans(ff, tf, If, bf) {
        let ef = new pt(ff, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(tf),
          Lf = tf,
          nf = ef.openStart;
        for (;;) {
          let ff = Math.min(ef.to, If);
          if (ef.point) {
            let If = ef.activeForPoint(ef.to),
              Ef = ef.pointFrom < tf ? If.length + 1 : ef.point.startSide < 0 ? If.length : Math.min(If.length, nf);
            bf.point(Lf, ff, ef.point, If, Ef, ef.pointRank), nf = Math.min(ef.openEnd(ff), If.length)
          } else ff > Lf && (bf.span(Lf, ff, ef.active, nf), nf = ef.openEnd(ff));
          if (ef.to > If) return nf + (ef.point && ef.to > If ? 1 : 0);
          Lf = ef.to, ef.next()
        }
      }
      static of (ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          If = new it;
        for (let bf of ff instanceof Nt ? [ff] : tf ? function(ff) {
            if (ff.length > 1)
              for (let tf = ff[0], If = 1; If < ff.length; If++) {
                let bf = ff[If];
                if (Gt(tf, bf) > 0) return ff.slice().sort(Gt);
                tf = bf
              }
            return ff
          }(ff) : ff) If.add(bf.from, bf.to, bf.value);
        return If.finish()
      }
      static join(ff) {
        if (!ff.length) return xt.empty;
        let tf = ff[ff.length - 1];
        for (let If = ff.length - 2; If >= 0; If--)
          for (let bf = ff[If]; bf != xt.empty; bf = bf.nextLayer) tf = new xt(bf.chunkPos, bf.chunk, tf, Math.max(bf.Vtf, tf.Vtf));
        return tf
      }
    }
    xt.empty = new xt([], [], null, -1), xt.empty.nextLayer = xt.empty;
    class it {
      finishChunk(ff) {
        this.chunks.push(new Zt(this.from, this.to, this.value, this.Vtf)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.Vtf), this.Vtf = -1, ff && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.Vtf = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(ff, tf, If) {
        this.addInner(ff, tf, If) || (this.nextLayer || (this.nextLayer = new it)).add(ff, tf, If)
      }
      addInner(ff, tf, If) {
        let bf = ff - this.lastTo || If.startSide - this.last.endSide;
        if (bf <= 0 && (ff - this.lastFrom || If.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(bf < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = ff), this.from.push(ff - this.chunkStart), this.to.push(tf - this.chunkStart), this.last = If, this.lastFrom = ff, this.lastTo = tf, this.value.push(If), If.point && (this.Vtf = Math.max(this.Vtf, tf - ff)), !0)
      }
      addChunk(ff, tf) {
        if ((ff - this.lastTo || tf.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, tf.Vtf), this.chunks.push(tf), this.chunkPos.push(ff);
        let If = tf.value.length - 1;
        return this.last = tf.value[If], this.lastFrom = tf.from[If] + ff, this.lastTo = tf.to[If] + ff, !0
      }
      finish() {
        return this.finishInner(xt.empty)
      }
      finishInner(ff) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return ff;
        let tf = xt.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(ff) : ff, this.setMaxPoint);
        return this.from = null, tf
      }
    }

    function Mt(ff, tf, If) {
      let bf = new Map;
      for (let Lf of ff)
        for (let ff = 0; ff < Lf.chunk.length; ff++) Lf.chunk[ff].Vtf <= 0 && bf.set(Lf.chunk[ff], Lf.chunkPos[ff]);
      let ef = new Set;
      for (let Lf of tf)
        for (let ff = 0; ff < Lf.chunk.length; ff++) {
          let tf = bf.get(Lf.chunk[ff]);
          null == tf || (If ? If.mapPos(tf) : tf) != Lf.chunkPos[ff] || (null === If || void 0 === If ? void 0 : If.touchesRange(tf, tf + Lf.chunk[ff].length)) || ef.add(Lf.chunk[ff])
        }
      return ef
    }
    class Wt {
      constructor(ff, tf, If) {
        let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = ff, this.skip = tf, this.jtf = If, this.rank = bf
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(ff, tf, !1), this
      }
      gotoInner(ff, tf, If) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let tf = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(tf) || this.layer.chunkEnd(this.chunkIndex) < ff || tf.Vtf < this.jtf)) break;
          this.chunkIndex++, If = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let bf = this.layer.chunk[this.chunkIndex].findIndex(ff - this.layer.chunkPos[this.chunkIndex], tf, !0);
          (!If || this.rangeIndex < bf) && this.setRangeIndex(bf)
        }
        this.next()
      }
      forward(ff, tf) {
        (this.to - ff || this.endSide - tf) < 0 && this.gotoInner(ff, tf, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let ff = this.layer.chunkPos[this.chunkIndex],
              tf = this.layer.chunk[this.chunkIndex],
              If = ff + tf.from[this.rangeIndex];
            if (this.from = If, this.to = ff + tf.to[this.rangeIndex], this.value = tf.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.jtf < 0 || this.value.point && this.to - this.from >= this.jtf) break
          }
        }
      }
      setRangeIndex(ff) {
        if (ff == this.layer.chunk[this.chunkIndex].value.length) {
          if (this.chunkIndex++, this.skip)
            for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
          this.rangeIndex = 0
        } else this.rangeIndex = ff
      }
      nextChunk() {
        this.chunkIndex++, this.rangeIndex = 0, this.next()
      }
      compare(ff) {
        return this.from - ff.from || this.startSide - ff.startSide || this.rank - ff.rank || this.to - ff.to || this.endSide - ff.endSide
      }
    }
    class qt {
      constructor(ff) {
        this.heap = ff
      }
      static from(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          bf = [];
        for (let ef = 0; ef < ff.length; ef++)
          for (let Lf = ff[ef]; !Lf.Ms; Lf = Lf.nextLayer) Lf.Vtf >= If && bf.push(new Wt(Lf, tf, If, ef));
        return 1 == bf.length ? bf[0] : new qt(bf)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let If of this.heap) If.goto(ff, tf);
        for (let If = this.heap.length >> 1; If >= 0; If--) gt(this.heap, If);
        return this.next(), this
      }
      forward(ff, tf) {
        for (let If of this.heap) If.forward(ff, tf);
        for (let If = this.heap.length >> 1; If >= 0; If--) gt(this.heap, If);
        (this.to - ff || this.value.endSide - tf) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let ff = this.heap[0];
          this.from = ff.from, this.to = ff.to, this.value = ff.value, this.rank = ff.rank, ff.value && ff.next(), gt(this.heap, 0)
        }
      }
    }

    function gt(ff, tf) {
      for (let If = ff[tf];;) {
        let bf = 1 + (tf << 1);
        if (bf >= ff.length) break;
        let ef = ff[bf];
        if (bf + 1 < ff.length && ef.compare(ff[bf + 1]) >= 0 && (ef = ff[bf + 1], bf++), If.compare(ef) < 0) break;
        ff[bf] = If, ff[tf] = ef, tf = bf
      }
    }
    class pt {
      constructor(ff, tf, If) {
        this.jtf = If, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = qt.from(ff, tf, If)
      }
      goto(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(ff, tf), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = ff, this.endSide = tf, this.openStart = -1, this.next(), this
      }
      forward(ff, tf) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - ff || this.active[this.minActive].endSide - tf) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(ff, tf)
      }
      removeActive(ff) {
        fI(this.active, ff), fI(this.activeTo, ff), fI(this.activeRank, ff), this.minActive = II(this.active, this.activeTo)
      }
      addActive(ff) {
        let tf = 0,
          {
            value: If,
            to: bf,
            rank: ef
          } = this.cursor;
        for (; tf < this.activeRank.length && (ef - this.activeRank[tf] || bf - this.activeTo[tf]) > 0;) tf++;
        tI(this.active, tf, If), tI(this.activeTo, tf, bf), tI(this.activeRank, tf, ef), ff && tI(ff, tf, this.cursor.from), this.minActive = II(this.active, this.activeTo)
      }
      next() {
        let ff = this.to,
          tf = this.point;
        this.point = null;
        let If = this.openStart < 0 ? [] : null;
        for (;;) {
          let bf = this.minActive;
          if (bf > -1 && (this.activeTo[bf] - this.cursor.from || this.active[bf].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[bf] > ff) {
              this.to = this.activeTo[bf], this.endSide = this.active[bf].endSide;
              break
            }
            this.removeActive(bf), If && fI(If, bf)
          } else {
            if (!this.cursor.value) {
              this.to = this.endSide = 1e9;
              break
            }
            if (this.cursor.from > ff) {
              this.to = this.cursor.from, this.endSide = this.cursor.startSide;
              break
            } {
              let ff = this.cursor.value;
              if (ff.point) {
                if (!(tf && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = ff, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = ff.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(If), this.cursor.next()
            }
          }
        }
        if (If) {
          this.openStart = 0;
          for (let tf = If.length - 1; tf >= 0 && If[tf] < ff; tf--) this.openStart++
        }
      }
      activeForPoint(ff) {
        if (!this.active.length) return this.active;
        let tf = [];
        for (let If = this.active.length - 1; If >= 0 && !(this.activeRank[If] < this.pointRank); If--)(this.activeTo[If] > ff || this.activeTo[If] == ff && this.active[If].endSide >= this.point.endSide) && tf.push(this.active[If]);
        return tf.reverse()
      }
      openEnd(ff) {
        let tf = 0;
        for (let If = this.activeTo.length - 1; If >= 0 && this.activeTo[If] > ff; If--) tf++;
        return tf
      }
    }

    function Ft(ff, tf, If, bf, ef, Lf) {
      ff.goto(tf), If.goto(bf);
      let nf = bf + ef,
        Ef = bf,
        af = bf - tf,
        df = !!Lf.boundChange;
      for (let sf = !1;;) {
        let tf = ff.to + af - If.to,
          bf = tf || ff.endSide - If.endSide,
          ef = bf < 0 ? ff.to + af : If.to,
          Df = Math.min(ef, nf);
        if (ff.point || If.point ? (ff.point && If.point && vt(ff.point, If.point) && Ht(ff.activeForPoint(ff.to), If.activeForPoint(If.to)) || Lf.comparePoint(Ef, Df, ff.point, If.point), sf = !1) : (sf && Lf.boundChange(Ef), Df > Ef && !Ht(ff.active, If.active) && Lf.compareRange(Ef, Df, ff.active, If.active), df && Df < nf && (tf || ff.openEnd(ef) != If.openEnd(ef)) && (sf = !0)), ef > nf) break;
        Ef = ef, bf <= 0 && ff.next(), bf >= 0 && If.next()
      }
    }

    function Ht(ff, tf) {
      if (ff.length != tf.length) return !1;
      for (let If = 0; If < ff.length; If++)
        if (ff[If] != tf[If] && !vt(ff[If], tf[If])) return !1;
      return !0
    }

    function fI(ff, tf) {
      for (let If = tf, bf = ff.length - 1; If < bf; If++) ff[If] = ff[If + 1];
      ff.pop()
    }

    function tI(ff, tf, If) {
      for (let bf = ff.length - 1; bf >= tf; bf--) ff[bf + 1] = ff[bf];
      ff[tf] = If
    }

    function II(ff, tf) {
      let If = -1,
        bf = 1e9;
      for (let ef = 0; ef < tf.length; ef++)(tf[ef] - bf || ff[ef].endSide - ff[If].endSide) < 0 && (If = ef, bf = tf[ef]);
      return If
    }

    function bI(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ff.length,
        bf = 0;
      for (let ef = 0; ef < If && ef < ff.length;) 9 == ff.charCodeAt(ef) ? (bf += tf - bf % tf, ef++) : (bf++, ef = lf(ff, ef));
      return bf
    }

    function eI(ff, tf, If, bf) {
      for (let ef = 0, Lf = 0;;) {
        if (Lf >= tf) return ef;
        if (ef == ff.length) break;
        Lf += 9 == ff.charCodeAt(ef) ? If - Lf % If : 1, ef = lf(ff, ef)
      }
      return !0 === bf ? -1 : ff.length
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);