export const id = 647;
export const ids = [647];
export const modules = {
  55946: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => Sc,
      d: () => qF,
      ChangeSet: () => PF,
      h: () => xc,
      j: () => UF,
      m: () => Tc,
      n: () => nF,
      p: () => aF,
      q: () => sc,
      w: () => Uc,
      t: () => hc,
      y: () => Xc,
      C: () => Rc,
      D: () => WF,
      H: () => zF,
      L: () => pc,
      O: () => DF,
      R: () => CF,
      S: () => dc,
      W: () => FI,
      Y: () => eF,
      _: () => cI,
      ab: () => LF
    });
    let KF = [],
      sF = [];

    function AF(FF) {
      if (FF < 768) return !1;
      for (let cF = 0, IF = KF.length;;) {
        let AF = cF + IF >> 1;
        if (FF < KF[AF]) IF = AF;
        else {
          if (!(FF >= sF[AF])) return !0;
          cF = AF + 1
        }
        if (cF == IF) return !1
      }
    }

    function uF(FF) {
      return FF >= 127462 && FF <= 127487
    }(() => {
      let FF = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((FF => FF ? parseInt(FF, 36) : 1));
      for (let cF = 0, IF = 0; cF < FF.length; cF++)(cF % 2 ? sF : KF).push(IF += FF[cF])
    })();
    const iF = 8205;

    function bF(FF, cF) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? oF : rF)(FF, cF, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function oF(FF, cF, IF) {
      if (cF == FF.length) return cF;
      cF && kF(FF.charCodeAt(cF)) && QF(FF.charCodeAt(cF - 1)) && cF--;
      let KF = GF(FF, cF);
      for (cF += YF(KF); cF < FF.length;) {
        let sF = GF(FF, cF);
        if (KF == iF || sF == iF || IF && AF(sF)) cF += YF(sF), KF = sF;
        else {
          if (!uF(sF)) break;
          {
            let IF = 0,
              KF = cF - 2;
            for (; KF >= 0 && uF(GF(FF, KF));) IF++, KF -= 2;
            if (IF % 2 == 0) break;
            cF += 2
          }
        }
      }
      return cF
    }

    function rF(FF, cF, IF) {
      for (; cF > 0;) {
        let KF = oF(FF, cF - 2, IF);
        if (KF < cF) return KF;
        cF--
      }
      return 0
    }

    function GF(FF, cF) {
      let IF = FF.charCodeAt(cF);
      if (!QF(IF) || cF + 1 == FF.length) return IF;
      let KF = FF.charCodeAt(cF + 1);
      return kF(KF) ? KF - 56320 + (IF - 55296 << 10) + 65536 : IF
    }

    function kF(FF) {
      return FF >= 56320 && FF < 57344
    }

    function QF(FF) {
      return FF >= 55296 && FF < 56320
    }

    function YF(FF) {
      return FF < 65536 ? 1 : 2
    }
    class zF {
      lineAt(FF) {
        if (FF < 0 || FF > this.length) throw new RangeError(`Invalid position ${FF} in document of length ${this.length}`);
        return this.lineInner(FF, !1, 1, 0)
      }
      line(FF) {
        if (FF < 1 || FF > this.lines) throw new RangeError(`Invalid line number ${FF} in ${this.lines}-line document`);
        return this.lineInner(FF, !0, 1, 0)
      }
      replace(FF, cF, IF) {
        [FF, cF] = MF(this, FF, cF);
        let KF = [];
        return this.decompose(0, FF, KF, 2), IF.length && IF.decompose(0, IF.length, KF, 3), this.decompose(cF, this.length, KF, 1), JF.from(KF, this.length - (cF - FF) + IF.length)
      }
      append(FF) {
        return this.replace(this.length, this.length, FF)
      }
      slice(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [FF, cF] = MF(this, FF, cF);
        let IF = [];
        return this.decompose(FF, cF, IF, 0), JF.from(IF, cF - FF)
      }
      eq(FF) {
        if (FF == this) return !0;
        if (FF.length != this.length || FF.lines != this.lines) return !1;
        let cF = this.scanIdentical(FF, 1),
          IF = this.length - this.scanIdentical(FF, -1),
          KF = new tF(this),
          sF = new tF(FF);
        for (let AF = cF, uF = cF;;) {
          if (KF.next(AF), sF.next(AF), AF = 0, KF.lineBreak != sF.lineBreak || KF.done != sF.done || KF.value != sF.value) return !1;
          if (uF += KF.value.length, KF.done || uF >= IF) return !0
        }
      }
      iter() {
        return new tF(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new RF(this, FF, cF)
      }
      iterLines(FF, cF) {
        let IF;
        if (null == FF) IF = this.iter();
        else {
          null == cF && (cF = this.lines + 1);
          let KF = this.line(FF).from;
          IF = this.iterRange(KF, Math.max(KF, cF == this.lines + 1 ? this.length : cF <= 1 ? 0 : this.line(cF - 1).to))
        }
        return new pF(IF)
      }
      toString() {
        return this.sliceString(0)
      }
      toJSON() {
        let FF = [];
        return this.flatten(FF), FF
      }
      constructor() {}
      static of (FF) {
        if (0 == FF.length) throw new RangeError("A document must have at least one line");
        return 1 != FF.length || FF[0] ? FF.length <= 32 ? new BF(FF) : JF.from(BF.split(FF, [])) : zF.empty
      }
    }
    class BF extends zF {
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(FF) {
          let cF = -1;
          for (let IF of FF) cF += IF.length + 1;
          return cF
        }(FF);
        super(), this.text = FF, this.length = cF
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(FF, cF, IF, KF) {
        for (let sF = 0;; sF++) {
          let AF = this.text[sF],
            uF = KF + AF.length;
          if ((cF ? IF : uF) >= FF) return new fF(KF, uF, IF, AF);
          KF = uF + 1, IF++
        }
      }
      decompose(FF, cF, IF, KF) {
        let sF = FF <= 0 && cF >= this.length ? this : new BF(VF(this.text, FF, cF), Math.min(cF, this.length) - Math.max(0, FF));
        if (1 & KF) {
          let FF = IF.pop(),
            cF = SF(sF.text, FF.text.slice(), 0, sF.length);
          if (cF.length <= 32) IF.push(new BF(cF, FF.length + sF.length));
          else {
            let FF = cF.length >> 1;
            IF.push(new BF(cF.slice(0, FF)), new BF(cF.slice(FF)))
          }
        } else IF.push(sF)
      }
      replace(FF, cF, IF) {
        if (!(IF instanceof BF)) return super.replace(FF, cF, IF);
        [FF, cF] = MF(this, FF, cF);
        let KF = SF(this.text, SF(IF.text, VF(this.text, 0, FF)), cF),
          sF = this.length + IF.length - (cF - FF);
        return KF.length <= 32 ? new BF(KF, sF) : JF.from(BF.split(KF, []), sF)
      }
      sliceString(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [FF, cF] = MF(this, FF, cF);
        let KF = "";
        for (let sF = 0, AF = 0; sF <= cF && AF < this.text.length; AF++) {
          let uF = this.text[AF],
            iF = sF + uF.length;
          sF > FF && AF && (KF += IF), FF < iF && cF > sF && (KF += uF.slice(Math.max(0, FF - sF), cF - sF)), sF = iF + 1
        }
        return KF
      }
      flatten(FF) {
        for (let cF of this.text) FF.push(cF)
      }
      scanIdentical() {
        return 0
      }
      static split(FF, cF) {
        let IF = [],
          KF = -1;
        for (let sF of FF) IF.push(sF), KF += sF.length + 1, 32 == IF.length && (cF.push(new BF(IF, KF)), IF = [], KF = -1);
        return KF > -1 && cF.push(new BF(IF, KF)), cF
      }
    }
    class JF extends zF {
      constructor(FF, cF) {
        super(), this.children = FF, this.length = cF, this.lines = 0;
        for (let IF of FF) this.lines += IF.lines
      }
      lineInner(FF, cF, IF, KF) {
        for (let sF = 0;; sF++) {
          let AF = this.children[sF],
            uF = KF + AF.length,
            iF = IF + AF.lines - 1;
          if ((cF ? iF : uF) >= FF) return AF.lineInner(FF, cF, IF, KF);
          KF = uF + 1, IF = iF + 1
        }
      }
      decompose(FF, cF, IF, KF) {
        for (let sF = 0, AF = 0; AF <= cF && sF < this.children.length; sF++) {
          let uF = this.children[sF],
            iF = AF + uF.length;
          if (FF <= iF && cF >= AF) {
            let sF = KF & ((AF <= FF ? 1 : 0) | (iF >= cF ? 2 : 0));
            AF >= FF && iF <= cF && !sF ? IF.push(uF) : uF.decompose(FF - AF, cF - AF, IF, sF)
          }
          AF = iF + 1
        }
      }
      replace(FF, cF, IF) {
        if ([FF, cF] = MF(this, FF, cF), IF.lines < this.lines)
          for (let KF = 0, sF = 0; KF < this.children.length; KF++) {
            let AF = this.children[KF],
              uF = sF + AF.length;
            if (FF >= sF && cF <= uF) {
              let iF = AF.replace(FF - sF, cF - sF, IF),
                bF = this.lines - AF.lines + iF.lines;
              if (iF.lines < bF >> 4 && iF.lines > bF >> 6) {
                let sF = this.children.slice();
                return sF[KF] = iF, new JF(sF, this.length - (cF - FF) + IF.length)
              }
              return super.replace(sF, uF, iF)
            }
            sF = uF + 1
          }
        return super.replace(FF, cF, IF)
      }
      sliceString(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [FF, cF] = MF(this, FF, cF);
        let KF = "";
        for (let sF = 0, AF = 0; sF < this.children.length && AF <= cF; sF++) {
          let uF = this.children[sF],
            iF = AF + uF.length;
          AF > FF && sF && (KF += IF), FF < iF && cF > AF && (KF += uF.sliceString(FF - AF, cF - AF, IF)), AF = iF + 1
        }
        return KF
      }
      flatten(FF) {
        for (let cF of this.children) cF.flatten(FF)
      }
      scanIdentical(FF, cF) {
        if (!(FF instanceof JF)) return 0;
        let IF = 0,
          [KF, sF, AF, uF] = cF > 0 ? [0, 0, this.children.length, FF.children.length] : [this.children.length - 1, FF.children.length - 1, -1, -1];
        for (;; KF += cF, sF += cF) {
          if (KF == AF || sF == uF) return IF;
          let iF = this.children[KF],
            bF = FF.children[sF];
          if (iF != bF) return IF + iF.scanIdentical(bF, cF);
          IF += iF.length + 1
        }
      }
      static from(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF.reduce(((FF, cF) => FF + cF.length + 1), -1),
          IF = 0;
        for (let kF of FF) IF += kF.lines;
        if (IF < 32) {
          let IF = [];
          for (let cF of FF) cF.flatten(IF);
          return new BF(IF, cF)
        }
        let KF = Math.max(32, IF >> 5),
          sF = KF << 1,
          AF = KF >> 1,
          uF = [],
          iF = 0,
          bF = -1,
          oF = [];

        function rF(FF) {
          let cF;
          if (FF.lines > sF && FF instanceof JF)
            for (let IF of FF.children) rF(IF);
          else FF.lines > AF && (iF > AF || !iF) ? (GF(), uF.push(FF)) : FF instanceof BF && iF && (cF = oF[oF.length - 1]) instanceof BF && FF.lines + cF.lines <= 32 ? (iF += FF.lines, bF += FF.length + 1, oF[oF.length - 1] = new BF(cF.text.concat(FF.text), cF.length + 1 + FF.length)) : (iF + FF.lines > KF && GF(), iF += FF.lines, bF += FF.length + 1, oF.push(FF))
        }

        function GF() {
          0 != iF && (uF.push(1 == oF.length ? oF[0] : JF.from(oF, bF)), bF = -1, iF = oF.length = 0)
        }
        for (let kF of FF) rF(kF);
        return GF(), 1 == uF.length ? uF[0] : new JF(uF, cF)
      }
    }

    function SF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let sF = 0, AF = 0, uF = !0; AF < FF.length && sF <= KF; AF++) {
        let iF = FF[AF],
          bF = sF + iF.length;
        bF >= IF && (bF > KF && (iF = iF.slice(0, KF - sF)), sF < IF && (iF = iF.slice(IF - sF)), uF ? (cF[cF.length - 1] += iF, uF = !1) : cF.push(iF)), sF = bF + 1
      }
      return cF
    }

    function VF(FF, cF, IF) {
      return SF(FF, [""], cF, IF)
    }
    zF.empty = new BF([""], 0);
    class tF {
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = cF, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [FF], this.offsets = [cF > 0 ? 1 : (FF instanceof BF ? FF.text.length : FF.children.length) << 1]
      }
      nextInner(FF, cF) {
        for (this.done = this.lineBreak = !1;;) {
          let IF = this.nodes.length - 1,
            KF = this.nodes[IF],
            sF = this.offsets[IF],
            AF = sF >> 1,
            uF = KF instanceof BF ? KF.text.length : KF.children.length;
          if (AF == (cF > 0 ? uF : 0)) {
            if (0 == IF) return this.done = !0, this.value = "", this;
            cF > 0 && this.offsets[IF - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & sF) == (cF > 0 ? 0 : 1)) {
            if (this.offsets[IF] += cF, 0 == FF) return this.lineBreak = !0, this.value = "\n", this;
            FF--
          } else if (KF instanceof BF) {
            let sF = KF.text[AF + (cF < 0 ? -1 : 0)];
            if (this.offsets[IF] += cF, sF.length > Math.max(0, FF)) return this.value = 0 == FF ? sF : cF > 0 ? sF.slice(FF) : sF.slice(0, sF.length - FF), this;
            FF -= sF.length
          } else {
            let sF = KF.children[AF + (cF < 0 ? -1 : 0)];
            FF > sF.length ? (FF -= sF.length, this.offsets[IF] += cF) : (cF < 0 && this.offsets[IF]--, this.nodes.push(sF), this.offsets.push(cF > 0 ? 1 : (sF instanceof BF ? sF.text.length : sF.children.length) << 1))
          }
        }
      }
      next() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return FF < 0 && (this.nextInner(-FF, -this.dir), FF = this.value.length), this.nextInner(FF, this.dir)
      }
    }
    class RF {
      constructor(FF, cF, IF) {
        this.value = "", this.done = !1, this.cursor = new tF(FF, cF > IF ? -1 : 1), this.pos = cF > IF ? FF.length : 0, this.from = Math.min(cF, IF), this.to = Math.max(cF, IF)
      }
      nextInner(FF, cF) {
        if (cF < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        FF += Math.max(0, cF < 0 ? this.pos - this.to : this.from - this.pos);
        let IF = cF < 0 ? this.pos - this.from : this.to - this.pos;
        FF > IF && (FF = IF), IF -= FF;
        let {
          value: KF
        } = this.cursor.next(FF);
        return this.pos += (KF.length + FF) * cF, this.value = KF.length <= IF ? KF : cF < 0 ? KF.slice(KF.length - IF) : KF.slice(0, IF), this.done = !this.value, this
      }
      next() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return FF < 0 ? FF = Math.max(FF, this.from - this.pos) : FF > 0 && (FF = Math.min(FF, this.to - this.pos)), this.nextInner(FF, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class pF {
      constructor(FF) {
        this.inner = FF, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: cF,
            lineBreak: IF,
            value: KF
          } = this.inner.next(FF);
        return cF && this.afterBreak ? (this.value = "", this.afterBreak = !1) : cF ? (this.done = !0, this.value = "") : IF ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = KF, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (zF.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, tF.prototype[Symbol.iterator] = RF.prototype[Symbol.iterator] = pF.prototype[Symbol.iterator] = function() {
      return this
    });
    class fF {
      constructor(FF, cF, IF, KF) {
        this.from = FF, this.to = cF, this.number = IF, this.text = KF
      }
      get length() {
        return this.to - this.from
      }
    }

    function MF(FF, cF, IF) {
      return [cF = Math.max(0, Math.min(FF.length, cF)), Math.max(cF, Math.min(FF.length, IF))]
    }

    function eF(FF, cF) {
      return bF(FF, cF, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function DF(FF, cF) {
      let IF = FF.charCodeAt(cF);
      if (!((KF = IF) >= 55296 && KF < 56320) || cF + 1 == FF.length) return IF;
      var KF;
      let sF = FF.charCodeAt(cF + 1);
      return function(FF) {
        return FF >= 56320 && FF < 57344
      }(sF) ? sF - 56320 + (IF - 55296 << 10) + 65536 : IF
    }

    function LF(FF) {
      return FF <= 65535 ? String.fromCharCode(FF) : (FF -= 65536, String.fromCharCode(55296 + (FF >> 10), 56320 + (1023 & FF)))
    }

    function CF(FF) {
      return FF < 65536 ? 1 : 2
    }
    const xF = /\r\n?|\n/;
    var aF = function(FF) {
      return FF[FF.Simple = 0] = "Simple", FF[FF.TrackDel = 1] = "TrackDel", FF[FF.TrackBefore = 2] = "TrackBefore", FF[FF.TrackAfter = 3] = "TrackAfter", FF
    }(aF || (aF = {}));
    class qF {
      constructor(FF) {
        this.sections = FF
      }
      get length() {
        let FF = 0;
        for (let cF = 0; cF < this.sections.length; cF += 2) FF += this.sections[cF];
        return FF
      }
      get newLength() {
        let FF = 0;
        for (let cF = 0; cF < this.sections.length; cF += 2) {
          let IF = this.sections[cF + 1];
          FF += IF < 0 ? this.sections[cF] : IF
        }
        return FF
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(FF) {
        for (let cF = 0, IF = 0, KF = 0; cF < this.sections.length;) {
          let sF = this.sections[cF++],
            AF = this.sections[cF++];
          AF < 0 ? (FF(IF, KF, sF), KF += sF) : KF += AF, IF += sF
        }
      }
      iterChangedRanges(FF) {
        XF(this, FF, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let FF = [];
        for (let cF = 0; cF < this.sections.length;) {
          let IF = this.sections[cF++],
            KF = this.sections[cF++];
          KF < 0 ? FF.push(IF, KF) : FF.push(KF, IF)
        }
        return new qF(FF)
      }
      composeDesc(FF) {
        return this.empty ? FF : FF.empty ? this : lF(this, FF)
      }
      mapDesc(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return FF.empty ? this : yF(this, FF, cF)
      }
      mapPos(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aF.Simple,
          KF = 0,
          sF = 0;
        for (let AF = 0; AF < this.sections.length;) {
          let uF = this.sections[AF++],
            iF = this.sections[AF++],
            bF = KF + uF;
          if (iF < 0) {
            if (bF > FF) return sF + (FF - KF);
            sF += uF
          } else {
            if (IF != aF.Simple && bF >= FF && (IF == aF.TrackDel && KF < FF && bF > FF || IF == aF.TrackBefore && KF < FF || IF == aF.TrackAfter && bF > FF)) return null;
            if (bF > FF || bF == FF && cF < 0 && !uF) return FF == KF || cF < 0 ? sF : sF + iF;
            sF += iF
          }
          KF = bF
        }
        if (FF > KF) throw new RangeError(`Position ${FF} is out of range for changeset of length ${KF}`);
        return sF
      }
      touchesRange(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF;
        for (let IF = 0, KF = 0; IF < this.sections.length && KF <= cF;) {
          let sF = KF + this.sections[IF++];
          if (this.sections[IF++] >= 0 && KF <= cF && sF >= FF) return !(KF < FF && sF > cF) || "cover";
          KF = sF
        }
        return !1
      }
      toString() {
        let FF = "";
        for (let cF = 0; cF < this.sections.length;) {
          let IF = this.sections[cF++],
            KF = this.sections[cF++];
          FF += (FF ? " " : "") + IF + (KF >= 0 ? ":" + KF : "")
        }
        return FF
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(FF) {
        if (!Array.isArray(FF) || FF.length % 2 || FF.some((FF => "number" != typeof FF))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new qF(FF)
      }
      static create(FF) {
        return new qF(FF)
      }
    }
    class PF extends qF {
      constructor(FF, cF) {
        super(FF), this.inserted = cF
      }
      apply(FF) {
        if (this.length != FF.length) throw new RangeError("Applying change set to a document with the wrong length");
        return XF(this, ((cF, IF, KF, sF, AF) => FF = FF.replace(KF, KF + (IF - cF), AF)), !1), FF
      }
      mapDesc(FF) {
        return yF(this, FF, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(FF) {
        let cF = this.sections.slice(),
          IF = [];
        for (let KF = 0, sF = 0; KF < cF.length; KF += 2) {
          let AF = cF[KF],
            uF = cF[KF + 1];
          if (uF >= 0) {
            cF[KF] = uF, cF[KF + 1] = AF;
            let iF = KF >> 1;
            for (; IF.length < iF;) IF.push(zF.empty);
            IF.push(AF ? FF.slice(sF, sF + AF) : zF.empty)
          }
          sF += AF
        }
        return new PF(cF, IF)
      }
      compose(FF) {
        return this.empty ? FF : FF.empty ? this : lF(this, FF, !0)
      }
      map(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return FF.empty ? this : yF(this, FF, cF, !0)
      }
      iterChanges(FF) {
        XF(this, FF, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return qF.create(this.sections)
      }
      filter(FF) {
        let cF = [],
          IF = [],
          KF = [],
          sF = new HF(this);
        FF: for (let AF = 0, uF = 0;;) {
          let iF = AF == FF.length ? 1e9 : FF[AF++];
          for (; uF < iF || uF == iF && 0 == sF.len;) {
            if (sF.done) break FF;
            let FF = Math.min(sF.len, iF - uF);
            TF(KF, FF, -1);
            let AF = -1 == sF.ins ? -1 : 0 == sF.off ? sF.ins : 0;
            TF(cF, FF, AF), AF > 0 && dF(IF, cF, sF.text), sF.forward(FF), uF += FF
          }
          let bF = FF[AF++];
          for (; uF < bF;) {
            if (sF.done) break FF;
            let FF = Math.min(sF.len, bF - uF);
            TF(cF, FF, -1), TF(KF, FF, -1 == sF.ins ? -1 : 0 == sF.off ? sF.ins : 0), sF.forward(FF), uF += FF
          }
        }
        return {
          changes: new PF(cF, IF),
          filtered: qF.create(KF)
        }
      }
      toJSON() {
        let FF = [];
        for (let cF = 0; cF < this.sections.length; cF += 2) {
          let IF = this.sections[cF],
            KF = this.sections[cF + 1];
          KF < 0 ? FF.push(IF) : 0 == KF ? FF.push([IF]) : FF.push([IF].concat(this.inserted[cF >> 1].toJSON()))
        }
        return FF
      }
      static of (FF, cF, IF) {
        let KF = [],
          sF = [],
          AF = 0,
          uF = null;

        function iF() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !KF.length) return;
          AF < cF && TF(KF, cF - AF, -1);
          let FF = new PF(KF, sF);
          uF = uF ? uF.compose(FF.map(uF)) : FF, KF = [], sF = [], AF = 0
        }
        return function FF(bF) {
          if (Array.isArray(bF))
            for (let cF of bF) FF(cF);
          else if (bF instanceof PF) {
            if (bF.length != cF) throw new RangeError(`Mismatched change set length (got ${bF.length}, expected ${cF})`);
            iF(), uF = uF ? uF.compose(bF.map(uF)) : bF
          } else {
            let {
              from: FF,
              to: uF = FF,
              insert: oF
            } = bF;
            if (FF > uF || FF < 0 || uF > cF) throw new RangeError(`Invalid change range ${FF} to ${uF} (in doc of length ${cF})`);
            let rF = oF ? "string" == typeof oF ? zF.of(oF.split(IF || xF)) : oF : zF.empty,
              GF = rF.length;
            if (FF == uF && 0 == GF) return;
            FF < AF && iF(), FF > AF && TF(KF, FF - AF, -1), TF(KF, uF - FF, GF), dF(sF, KF, rF), AF = uF
          }
        }(FF), iF(!uF), uF
      }
      static empty(FF) {
        return new PF(FF ? [FF, -1] : [], [])
      }
      static fromJSON(FF) {
        if (!Array.isArray(FF)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let cF = [],
          IF = [];
        for (let KF = 0; KF < FF.length; KF++) {
          let sF = FF[KF];
          if ("number" == typeof sF) cF.push(sF, -1);
          else {
            if (!Array.isArray(sF) || "number" != typeof sF[0] || sF.some(((FF, cF) => cF && "string" != typeof FF))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == sF.length) cF.push(sF[0], 0);
            else {
              for (; IF.length < KF;) IF.push(zF.empty);
              IF[KF] = zF.of(sF.slice(1)), cF.push(sF[0], IF[KF].length)
            }
          }
        }
        return new PF(cF, IF)
      }
      static createSet(FF, cF) {
        return new PF(FF, cF)
      }
    }

    function TF(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == cF && IF <= 0) return;
      let sF = FF.length - 2;
      sF >= 0 && IF <= 0 && IF == FF[sF + 1] ? FF[sF] += cF : sF >= 0 && 0 == cF && 0 == FF[sF] ? FF[sF + 1] += IF : KF ? (FF[sF] += cF, FF[sF + 1] += IF) : FF.push(cF, IF)
    }

    function dF(FF, cF, IF) {
      if (0 == IF.length) return;
      let KF = cF.length - 2 >> 1;
      if (KF < FF.length) FF[FF.length - 1] = FF[FF.length - 1].append(IF);
      else {
        for (; FF.length < KF;) FF.push(zF.empty);
        FF.push(IF)
      }
    }

    function XF(FF, cF, IF) {
      let KF = FF.inserted;
      for (let sF = 0, AF = 0, uF = 0; uF < FF.sections.length;) {
        let iF = FF.sections[uF++],
          bF = FF.sections[uF++];
        if (bF < 0) sF += iF, AF += iF;
        else {
          let oF = sF,
            rF = AF,
            GF = zF.empty;
          for (; oF += iF, rF += bF, bF && KF && (GF = GF.append(KF[uF - 2 >> 1])), !(IF || uF == FF.sections.length || FF.sections[uF + 1] < 0);) iF = FF.sections[uF++], bF = FF.sections[uF++];
          cF(sF, oF, AF, rF, GF), sF = oF, AF = rF
        }
      }
    }

    function yF(FF, cF, IF) {
      let KF = [],
        sF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        AF = new HF(FF),
        uF = new HF(cF),
        iF = 0;
      for (let bF = -1;;) {
        if (++iF > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (AF.done && uF.len || uF.done && AF.len) throw new Error("Mismatched change set lengths");
        if (-1 == AF.ins && -1 == uF.ins) {
          let FF = Math.min(AF.len, uF.len);
          TF(KF, FF, -1), AF.forward(FF), uF.forward(FF)
        } else if (uF.ins >= 0 && (AF.ins < 0 || bF == AF.i || 0 == AF.off && (uF.len < AF.len || uF.len == AF.len && !IF))) {
          let FF = uF.len;
          for (TF(KF, uF.ins, -1); FF;) {
            if (++iF > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let cF = Math.min(AF.len, FF);
            AF.ins >= 0 && bF < AF.i && AF.len <= cF && (TF(KF, 0, AF.ins), sF && dF(sF, KF, AF.text), bF = AF.i), AF.forward(cF), FF -= cF
          }
          uF.next()
        } else {
          if (!(AF.ins >= 0)) {
            if (AF.done && uF.done) return sF ? PF.createSet(KF, sF) : qF.create(KF);
            throw new Error("Mismatched change set lengths")
          } {
            let FF = 0,
              cF = AF.len;
            for (; cF;) {
              if (++iF > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == uF.ins) {
                let IF = Math.min(cF, uF.len);
                FF += IF, cF -= IF, uF.forward(IF)
              } else {
                if (!(0 == uF.ins && uF.len < cF)) break;
                cF -= uF.len, uF.next()
              }
            }
            TF(KF, FF, bF < AF.i ? AF.ins : 0), sF && bF < AF.i && dF(sF, KF, AF.text), bF = AF.i, AF.forward(AF.len - cF)
          }
        }
      }
    }

    function lF(FF, cF) {
      let IF = [],
        KF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        sF = new HF(FF),
        AF = new HF(cF),
        uF = 0;
      for (let iF = !1;;) {
        if (++uF > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (sF.done && AF.done) return KF ? PF.createSet(IF, KF) : qF.create(IF);
        if (0 == sF.ins) TF(IF, sF.len, 0, iF), sF.next();
        else if (0 != AF.len || AF.done) {
          if (sF.done || AF.done) throw new Error("Mismatched change set lengths");
          {
            let FF = Math.min(sF.len2, AF.len),
              cF = IF.length;
            if (-1 == sF.ins) {
              let cF = -1 == AF.ins ? -1 : AF.off ? 0 : AF.ins;
              TF(IF, FF, cF, iF), KF && cF && dF(KF, IF, AF.text)
            } else - 1 == AF.ins ? (TF(IF, sF.off ? 0 : sF.len, FF, iF), KF && dF(KF, IF, sF.textBit(FF))) : (TF(IF, sF.off ? 0 : sF.len, AF.off ? 0 : AF.ins, iF), KF && !AF.off && dF(KF, IF, AF.text));
            iF = (sF.ins > FF || AF.ins >= 0 && AF.len > FF) && (iF || IF.length > cF), sF.forward2(FF), AF.forward(FF)
          }
        } else TF(IF, 0, AF.ins, iF), KF && dF(KF, IF, AF.text), AF.next()
      }
    }
    class HF {
      constructor(FF) {
        this.set = FF, this.i = 0, this.next()
      }
      next() {
        let {
          sections: FF
        } = this.set;
        this.i < FF.length ? (this.len = FF[this.i++], this.ins = FF[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
      }
      get done() {
        return -2 == this.ins
      }
      get len2() {
        return this.ins < 0 ? this.len : this.ins
      }
      get text() {
        let {
          inserted: FF
        } = this.set, cF = this.i - 2 >> 1;
        return cF >= FF.length ? zF.empty : FF[cF]
      }
      textBit(FF) {
        let {
          inserted: cF
        } = this.set, IF = this.i - 2 >> 1;
        return IF >= cF.length && !FF ? zF.empty : cF[IF].slice(this.off, null == FF ? void 0 : this.off + FF)
      }
      forward(FF) {
        FF == this.len ? this.next() : (this.len -= FF, this.off += FF)
      }
      forward2(FF) {
        -1 == this.ins ? this.forward(FF) : FF == this.ins ? this.next() : (this.ins -= FF, this.off += FF)
      }
    }
    class OF {
      constructor(FF, cF, IF) {
        this.from = FF, this.to = cF, this.flags = IF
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
        let FF = 7 & this.flags;
        return 7 == FF ? null : FF
      }
      get goalColumn() {
        let FF = this.flags >> 6;
        return 16777215 == FF ? void 0 : FF
      }
      map(FF) {
        let cF, IF, KF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? cF = IF = FF.mapPos(this.from, KF) : (cF = FF.mapPos(this.from, 1), IF = FF.mapPos(this.to, -1)), cF == this.from && IF == this.to ? this : new OF(cF, IF, this.flags)
      }
      extend(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF,
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (FF <= this.anchor && cF >= this.anchor) return UF.range(FF, cF, void 0, void 0, IF);
        let KF = Math.abs(FF - this.anchor) > Math.abs(cF - this.anchor) ? FF : cF;
        return UF.range(this.anchor, KF, void 0, void 0, IF)
      }
      eq(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == FF.anchor && this.head == FF.head && this.goalColumn == FF.goalColumn && (!cF || !this.empty || this.assoc == FF.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(FF) {
        if (!FF || "number" != typeof FF.anchor || "number" != typeof FF.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return UF.range(FF.anchor, FF.head)
      }
      static create(FF, cF, IF) {
        return new OF(FF, cF, IF)
      }
    }
    class UF {
      constructor(FF, cF) {
        this.xB = FF, this.mainIndex = cF
      }
      map(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return FF.empty ? this : UF.create(this.xB.map((IF => IF.map(FF, cF))), this.mainIndex)
      }
      eq(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.xB.length != FF.xB.length || this.mainIndex != FF.mainIndex) return !1;
        for (let IF = 0; IF < this.xB.length; IF++)
          if (!this.xB[IF].eq(FF.xB[IF], cF)) return !1;
        return !0
      }
      get main() {
        return this.xB[this.mainIndex]
      }
      asSingle() {
        return 1 == this.xB.length ? this : new UF([this.main], 0)
      }
      addRange(FF) {
        let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return UF.create([FF].concat(this.xB), cF ? 0 : this.mainIndex + 1)
      }
      replaceRange(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          IF = this.xB.slice();
        return IF[cF] = FF, UF.create(IF, this.mainIndex)
      }
      toJSON() {
        return {
          xB: this.xB.map((FF => FF.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(FF) {
        if (!FF || !Array.isArray(FF.xB) || "number" != typeof FF.main || FF.main >= FF.xB.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new UF(FF.xB.map((FF => OF.fromJSON(FF))), FF.main)
      }
      static single(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF;
        return new UF([UF.range(FF, cF)], 0)
      }
      static create(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == FF.length) throw new RangeError("A selection needs at least one range");
        for (let IF = 0, KF = 0; KF < FF.length; KF++) {
          let sF = FF[KF];
          if (sF.empty ? sF.from <= IF : sF.from < IF) return UF.normalized(FF.slice(), cF);
          IF = sF.to
        }
        return new UF(FF, cF)
      }
      static cursor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          IF = arguments.length > 2 ? arguments[2] : void 0,
          KF = arguments.length > 3 ? arguments[3] : void 0;
        return OF.create(FF, FF, (0 == cF ? 0 : cF < 0 ? 8 : 16) | (null == IF ? 7 : Math.min(6, IF)) | (null !== KF && void 0 !== KF ? KF : 16777215) << 6)
      }
      static range(FF, cF, IF, KF, sF) {
        let AF = (null !== IF && void 0 !== IF ? IF : 16777215) << 6 | (null == KF ? 7 : Math.min(6, KF));
        return sF || FF == cF || (sF = cF < FF ? 1 : -1), cF < FF ? OF.create(cF, FF, 48 | AF) : OF.create(FF, cF, (sF ? sF < 0 ? 8 : 16 : 0) | AF)
      }
      static normalized(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          IF = FF[cF];
        FF.sort(((FF, cF) => FF.from - cF.from)), cF = FF.indexOf(IF);
        for (let KF = 1; KF < FF.length; KF++) {
          let IF = FF[KF],
            sF = FF[KF - 1];
          if (IF.empty ? IF.from <= sF.to : IF.from < sF.to) {
            let AF = sF.from,
              uF = Math.max(IF.to, sF.to);
            KF <= cF && cF--, FF.splice(--KF, 2, IF.anchor > IF.head ? UF.range(uF, AF) : UF.range(AF, uF))
          }
        }
        return new UF(FF, cF)
      }
    }

    function hF(FF, cF) {
      for (let IF of FF.xB)
        if (IF.to > cF) throw new RangeError("Selection points outside of document")
    }
    let mF = 0;
    class nF {
      constructor(FF, cF, IF, KF, sF) {
        this.combine = FF, this.compareInput = cF, this.compare = IF, this.isStatic = KF, this.id = mF++, this.default = FF([]), this.extensions = "function" == typeof sF ? sF(this) : sF
      }
      get reader() {
        return this
      }
      static define() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new nF(FF.combine || (FF => FF), FF.compareInput || ((FF, cF) => FF === cF), FF.compare || (FF.combine ? (FF, cF) => FF === cF : ZF), !!FF.static, FF.enables)
      }
      of(FF) {
        return new jF([], this, 0, FF)
      }
      compute(FF, cF) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new jF(FF, this, 1, cF)
      }
      computeN(FF, cF) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new jF(FF, this, 2, cF)
      }
      from(FF, cF) {
        return cF || (cF = FF => FF), this.compute([FF], (IF => cF(IF.field(FF))))
      }
    }

    function ZF(FF, cF) {
      return FF == cF || FF.length == cF.length && FF.every(((FF, IF) => FF === cF[IF]))
    }
    class jF {
      constructor(FF, cF, IF, KF) {
        this.dependencies = FF, this.facet = cF, this.type = IF, this.value = KF, this.id = mF++
      }
      dynamicSlot(FF) {
        var cF;
        let IF = this.value,
          KF = this.facet.compareInput,
          sF = this.id,
          AF = FF[sF] >> 1,
          uF = 2 == this.type,
          iF = !1,
          bF = !1,
          oF = [];
        for (let rF of this.dependencies) "doc" == rF ? iF = !0 : "selection" == rF ? bF = !0 : 0 == (1 & (null !== (cF = FF[rF.id]) && void 0 !== cF ? cF : 1)) && oF.push(FF[rF.id]);
        return {
          create: FF => (FF.values[AF] = IF(FF), 1),
          update(FF, cF) {
            if (iF && cF.docChanged || bF && (cF.docChanged || cF.selection) || wF(FF, oF)) {
              let cF = IF(FF);
              if (uF ? !NF(cF, FF.values[AF], KF) : !KF(cF, FF.values[AF])) return FF.values[AF] = cF, 1
            }
            return 0
          },
          reconfigure: (FF, cF) => {
            let iF, bF = cF.config.address[sF];
            if (null != bF) {
              let sF = rc(cF, bF);
              if (this.dependencies.every((IF => IF instanceof nF ? cF.facet(IF) === FF.facet(IF) : !(IF instanceof WF) || cF.field(IF, !1) == FF.field(IF, !1))) || (uF ? NF(iF = IF(FF), sF, KF) : KF(iF = IF(FF), sF))) return FF.values[AF] = sF, 0
            } else iF = IF(FF);
            return FF.values[AF] = iF, 1
          }
        }
      }
    }

    function NF(FF, cF, IF) {
      if (FF.length != cF.length) return !1;
      for (let KF = 0; KF < FF.length; KF++)
        if (!IF(FF[KF], cF[KF])) return !1;
      return !0
    }

    function wF(FF, cF) {
      let IF = !1;
      for (let KF of cF) 1 & oc(FF, KF) && (IF = !0);
      return IF
    }

    function EF(FF, cF, IF) {
      let KF = IF.map((cF => FF[cF.id])),
        sF = IF.map((FF => FF.type)),
        AF = KF.filter((FF => !(1 & FF))),
        uF = FF[cF.id] >> 1;

      function iF(FF) {
        let IF = [];
        for (let cF = 0; cF < KF.length; cF++) {
          let AF = rc(FF, KF[cF]);
          if (2 == sF[cF])
            for (let FF of AF) IF.push(FF);
          else IF.push(AF)
        }
        return cF.combine(IF)
      }
      return {
        create(FF) {
          for (let cF of KF) oc(FF, cF);
          return FF.values[uF] = iF(FF), 1
        },
        update(FF, IF) {
          if (!wF(FF, AF)) return 0;
          let KF = iF(FF);
          return cF.compare(KF, FF.values[uF]) ? 0 : (FF.values[uF] = KF, 1)
        },
        reconfigure(FF, sF) {
          let AF = wF(FF, KF),
            bF = sF.config.facets[cF.id],
            oF = sF.facet(cF);
          if (bF && !AF && ZF(IF, bF)) return FF.values[uF] = oF, 0;
          let rF = iF(FF);
          return cF.compare(rF, oF) ? (FF.values[uF] = oF, 0) : (FF.values[uF] = rF, 1)
        }
      }
    }
    const gF = nF.define({
      static: !0
    });
    class WF {
      constructor(FF, cF, IF, KF, sF) {
        this.id = FF, this.createF = cF, this.updateF = IF, this.compareF = KF, this.spec = sF, this.provides = void 0
      }
      static define(FF) {
        let cF = new WF(mF++, FF.create, FF.update, FF.compare || ((FF, cF) => FF === cF), FF);
        return FF.provide && (cF.provides = FF.provide(cF)), cF
      }
      create(FF) {
        let cF = FF.facet(gF).find((FF => FF.field == this));
        return ((null === cF || void 0 === cF ? void 0 : cF.create) || this.createF)(FF)
      }
      slot(FF) {
        let cF = FF[this.id] >> 1;
        return {
          create: FF => (FF.values[cF] = this.create(FF), 1),
          update: (FF, IF) => {
            let KF = FF.values[cF],
              sF = this.updateF(KF, IF);
            return this.compareF(KF, sF) ? 0 : (FF.values[cF] = sF, 1)
          },
          reconfigure: (FF, IF) => {
            let KF, sF = FF.facet(gF),
              AF = IF.facet(gF);
            return (KF = sF.find((FF => FF.field == this))) && KF != AF.find((FF => FF.field == this)) ? (FF.values[cF] = KF.create(FF), 1) : null != IF.config.address[this.id] ? (FF.values[cF] = IF.field(this), 0) : (FF.values[cF] = this.create(FF), 1)
          }
        }
      }
      init(FF) {
        return [this, gF.of({
          field: this,
          create: FF
        })]
      }
      get extension() {
        return this
      }
    }
    const vF = 4,
      Fc = 3,
      cc = 2,
      Ic = 1;

    function Kc(FF) {
      return cF => new Ac(cF, FF)
    }
    const sc = {
      highest: Kc(0),
      high: Kc(Ic),
      default: Kc(cc),
      low: Kc(Fc),
      lowest: Kc(vF)
    };
    class Ac {
      constructor(FF, cF) {
        this.inner = FF, this.prec = cF
      }
    }
    class uc {
      of(FF) {
        return new ic(this, FF)
      }
      reconfigure(FF) {
        return uc.reconfigure.of({
          compartment: this,
          extension: FF
        })
      }
      get(FF) {
        return FF.config.compartments.get(this)
      }
    }
    class ic {
      constructor(FF, cF) {
        this.compartment = FF, this.inner = cF
      }
    }
    class bc {
      constructor(FF, cF, IF, KF, sF, AF) {
        for (this.base = FF, this.compartments = cF, this.dynamicSlots = IF, this.address = KF, this.staticValues = sF, this.facets = AF, this.statusTemplate = []; this.statusTemplate.length < IF.length;) this.statusTemplate.push(0)
      }
      staticFacet(FF) {
        let cF = this.address[FF.id];
        return null == cF ? FF.default : this.staticValues[cF >> 1]
      }
      static resolve(FF, cF, IF) {
        let KF = [],
          sF = Object.create(null),
          AF = new Map;
        for (let GF of function(FF, cF, IF) {
            let KF = [
                [],
                [],
                [],
                [],
                []
              ],
              sF = new Map;

            function AF(FF, uF) {
              let iF = sF.get(FF);
              if (null != iF) {
                if (iF <= uF) return;
                let cF = KF[iF].indexOf(FF);
                cF > -1 && KF[iF].splice(cF, 1), FF instanceof ic && IF.delete(FF.compartment)
              }
              if (sF.set(FF, uF), Array.isArray(FF))
                for (let cF of FF) AF(cF, uF);
              else if (FF instanceof ic) {
                if (IF.has(FF.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let KF = cF.get(FF.compartment) || FF.inner;
                IF.set(FF.compartment, KF), AF(KF, uF)
              } else if (FF instanceof Ac) AF(FF.inner, FF.prec);
              else if (FF instanceof WF) KF[uF].push(FF), FF.provides && AF(FF.provides, uF);
              else if (FF instanceof jF) KF[uF].push(FF), FF.facet.extensions && AF(FF.facet.extensions, cc);
              else {
                let cF = FF.extension;
                if (!cF) throw new Error(`Unrecognized extension value in extension set (${FF}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                AF(cF, uF)
              }
            }
            return AF(FF, cc), KF.reduce(((FF, cF) => FF.concat(cF)))
          }(FF, cF, AF)) GF instanceof WF ? KF.push(GF) : (sF[GF.facet.id] || (sF[GF.facet.id] = [])).push(GF);
        let uF = Object.create(null),
          iF = [],
          bF = [];
        for (let GF of KF) uF[GF.id] = bF.length << 1, bF.push((FF => GF.slot(FF)));
        let oF = null === IF || void 0 === IF ? void 0 : IF.config.facets;
        for (let GF in sF) {
          let FF = sF[GF],
            cF = FF[0].facet,
            KF = oF && oF[GF] || [];
          if (FF.every((FF => 0 == FF.type)))
            if (uF[cF.id] = iF.length << 1 | 1, ZF(KF, FF)) iF.push(IF.facet(cF));
            else {
              let KF = cF.combine(FF.map((FF => FF.value)));
              iF.push(IF && cF.compare(KF, IF.facet(cF)) ? IF.facet(cF) : KF)
            }
          else {
            for (let cF of FF) 0 == cF.type ? (uF[cF.id] = iF.length << 1 | 1, iF.push(cF.value)) : (uF[cF.id] = bF.length << 1, bF.push((FF => cF.dynamicSlot(FF))));
            uF[cF.id] = bF.length << 1, bF.push((IF => EF(IF, cF, FF)))
          }
        }
        let rF = bF.map((FF => FF(uF)));
        return new bc(FF, AF, rF, uF, iF, sF)
      }
    }

    function oc(FF, cF) {
      if (1 & cF) return 2;
      let IF = cF >> 1,
        KF = FF.status[IF];
      if (4 == KF) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & KF) return KF;
      FF.status[IF] = 4;
      let sF = FF.computeSlot(FF, FF.config.dynamicSlots[IF]);
      return FF.status[IF] = 2 | sF
    }

    function rc(FF, cF) {
      return 1 & cF ? FF.config.staticValues[cF >> 1] : FF.values[cF >> 1]
    }
    const Gc = nF.define(),
      kc = nF.define({
        combine: FF => FF.some((FF => FF)),
        static: !0
      }),
      Qc = nF.define({
        combine: FF => FF.length ? FF[0] : void 0,
        static: !0
      }),
      Yc = nF.define(),
      zc = nF.define(),
      Bc = nF.define(),
      Jc = nF.define({
        combine: FF => !!FF.length && FF[0]
      });
    class Sc {
      constructor(FF, cF) {
        this.type = FF, this.value = cF
      }
      static define() {
        return new Vc
      }
    }
    class Vc {
      of(FF) {
        return new Sc(this, FF)
      }
    }
    class tc {
      constructor(FF) {
        this.map = FF
      }
      of(FF) {
        return new Rc(this, FF)
      }
    }
    class Rc {
      constructor(FF, cF) {
        this.type = FF, this.value = cF
      }
      map(FF) {
        let cF = this.type.map(this.value, FF);
        return void 0 === cF ? void 0 : cF == this.value ? this : new Rc(this.type, cF)
      }
      is(FF) {
        return this.type == FF
      }
      static define() {
        return new tc((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (FF => FF))
      }
      static mapEffects(FF, cF) {
        if (!FF.length) return FF;
        let IF = [];
        for (let KF of FF) {
          let FF = KF.map(cF);
          FF && IF.push(FF)
        }
        return IF
      }
    }
    Rc.reconfigure = Rc.define(), Rc.appendConfig = Rc.define();
    class pc {
      constructor(FF, cF, IF, KF, sF, AF) {
        this.startState = FF, this.changes = cF, this.selection = IF, this.effects = KF, this.annotations = sF, this.scrollIntoView = AF, this._doc = null, this._state = null, IF && hF(IF, cF.newLength), sF.some((FF => FF.type == pc.time)) || (this.annotations = sF.concat(pc.time.of(Date.now())))
      }
      static create(FF, cF, IF, KF, sF, AF) {
        return new pc(FF, cF, IF, KF, sF, AF)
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
      annotation(FF) {
        for (let cF of this.annotations)
          if (cF.type == FF) return cF.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(FF) {
        let cF = this.annotation(pc.userEvent);
        return !(!cF || !(cF == FF || cF.length > FF.length && cF.slice(0, FF.length) == FF && "." == cF[FF.length]))
      }
    }

    function fc(FF, cF) {
      let IF = [];
      for (let KF = 0, sF = 0;;) {
        let AF, uF;
        if (KF < FF.length && (sF == cF.length || cF[sF] >= FF[KF])) AF = FF[KF++], uF = FF[KF++];
        else {
          if (!(sF < cF.length)) return IF;
          AF = cF[sF++], uF = cF[sF++]
        }!IF.length || IF[IF.length - 1] < AF ? IF.push(AF, uF) : IF[IF.length - 1] < uF && (IF[IF.length - 1] = uF)
      }
    }

    function Mc(FF, cF, IF) {
      var KF;
      let sF, AF, uF;
      return IF ? (sF = cF.changes, AF = PF.empty(cF.changes.length), uF = FF.changes.compose(cF.changes)) : (sF = cF.changes.map(FF.changes), AF = FF.changes.mapDesc(cF.changes, !0), uF = FF.changes.compose(sF)), {
        changes: uF,
        selection: cF.selection ? cF.selection.map(AF) : null === (KF = FF.selection) || void 0 === KF ? void 0 : KF.map(sF),
        effects: Rc.mapEffects(FF.effects, sF).concat(Rc.mapEffects(cF.effects, AF)),
        annotations: FF.annotations.length ? FF.annotations.concat(cF.annotations) : cF.annotations,
        scrollIntoView: FF.scrollIntoView || cF.scrollIntoView
      }
    }

    function ec(FF, cF, IF) {
      let KF = cF.selection,
        sF = Cc(cF.annotations);
      return cF.userEvent && (sF = sF.concat(pc.userEvent.of(cF.userEvent))), {
        changes: cF.changes instanceof PF ? cF.changes : PF.of(cF.changes || [], IF, FF.facet(Qc)),
        selection: KF && (KF instanceof UF ? KF : UF.single(KF.anchor, KF.head)),
        effects: Cc(cF.effects),
        annotations: sF,
        scrollIntoView: !!cF.scrollIntoView
      }
    }

    function Dc(FF, cF, IF) {
      let KF = ec(FF, cF.length ? cF[0] : {}, FF.doc.length);
      cF.length && !1 === cF[0].filter && (IF = !1);
      for (let AF = 1; AF < cF.length; AF++) {
        !1 === cF[AF].filter && (IF = !1);
        let sF = !!cF[AF].sequential;
        KF = Mc(KF, ec(FF, cF[AF], sF ? KF.changes.newLength : FF.doc.length), sF)
      }
      let sF = pc.create(FF, KF.changes, KF.selection, KF.effects, KF.annotations, KF.scrollIntoView);
      return function(FF) {
        let cF = FF.startState,
          IF = cF.facet(Bc),
          KF = FF;
        for (let sF = IF.length - 1; sF >= 0; sF--) {
          let AF = IF[sF](FF);
          AF && Object.keys(AF).length && (KF = Mc(KF, ec(cF, AF, FF.changes.newLength), !0))
        }
        return KF == FF ? FF : pc.create(cF, FF.changes, FF.selection, KF.effects, KF.annotations, KF.scrollIntoView)
      }(IF ? function(FF) {
        let cF = FF.startState,
          IF = !0;
        for (let sF of cF.facet(Yc)) {
          let cF = sF(FF);
          if (!1 === cF) {
            IF = !1;
            break
          }
          Array.isArray(cF) && (IF = !0 === IF ? cF : fc(IF, cF))
        }
        if (!0 !== IF) {
          let KF, sF;
          if (!1 === IF) sF = FF.changes.invertedDesc, KF = PF.empty(cF.doc.length);
          else {
            let cF = FF.changes.filter(IF);
            KF = cF.changes, sF = cF.filtered.mapDesc(cF.changes).invertedDesc
          }
          FF = pc.create(cF, KF, FF.selection && FF.selection.map(sF), Rc.mapEffects(FF.effects, sF), FF.annotations, FF.scrollIntoView)
        }
        let KF = cF.facet(zc);
        for (let sF = KF.length - 1; sF >= 0; sF--) {
          let IF = KF[sF](FF);
          FF = IF instanceof pc ? IF : Array.isArray(IF) && 1 == IF.length && IF[0] instanceof pc ? IF[0] : Dc(cF, Cc(IF), !1)
        }
        return FF
      }(sF) : sF)
    }
    pc.time = Sc.define(), pc.userEvent = Sc.define(), pc.addToHistory = Sc.define(), pc.remote = Sc.define();
    const Lc = [];

    function Cc(FF) {
      return null == FF ? Lc : Array.isArray(FF) ? FF : [FF]
    }
    var xc = function(FF) {
      return FF[FF.Word = 0] = "Word", FF[FF.Space = 1] = "Space", FF[FF.Other = 2] = "Other", FF
    }(xc || (xc = {}));
    const ac = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let qc;
    try {
      qc = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (II) {}

    function Pc(FF) {
      return cF => {
        if (!/\S/.test(cF)) return xc.Space;
        if (function(FF) {
            if (qc) return qc.test(FF);
            for (let cF = 0; cF < FF.length; cF++) {
              let IF = FF[cF];
              if (/\w/.test(IF) || IF > "\x80" && (IF.toUpperCase() != IF.toLowerCase() || ac.test(IF))) return !0
            }
            return !1
          }(cF)) return xc.Word;
        for (let IF = 0; IF < FF.length; IF++)
          if (cF.indexOf(FF[IF]) > -1) return xc.Word;
        return xc.Other
      }
    }
    class Tc {
      constructor(FF, cF, IF, KF, sF, AF) {
        this.config = FF, this.doc = cF, this.selection = IF, this.values = KF, this.status = FF.statusTemplate.slice(), this.computeSlot = sF, AF && (AF._state = this);
        for (let uF = 0; uF < this.config.dynamicSlots.length; uF++) oc(this, uF << 1);
        this.computeSlot = null
      }
      field(FF) {
        let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          IF = this.config.address[FF.id];
        if (null != IF) return oc(this, IF), rc(this, IF);
        if (cF) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
        return Dc(this, cF, !0)
      }
      applyTransaction(FF) {
        let cF, IF = this.config,
          {
            base: KF,
            compartments: sF
          } = IF;
        for (let uF of FF.effects) uF.is(uc.reconfigure) ? (IF && (sF = new Map, IF.compartments.forEach(((FF, cF) => sF.set(cF, FF))), IF = null), sF.set(uF.value.compartment, uF.value.extension)) : uF.is(Rc.reconfigure) ? (IF = null, KF = uF.value) : uF.is(Rc.appendConfig) && (IF = null, KF = Cc(KF).concat(uF.value));
        if (IF) cF = FF.startState.values.slice();
        else {
          IF = bc.resolve(KF, sF, this), cF = new Tc(IF, this.doc, this.selection, IF.dynamicSlots.map((() => null)), ((FF, cF) => cF.reconfigure(FF, this)), null).values
        }
        let AF = FF.startState.facet(kc) ? FF.newSelection : FF.newSelection.asSingle();
        new Tc(IF, FF.newDoc, AF, cF, ((cF, IF) => IF.update(cF, FF)), FF)
      }
      replaceSelection(FF) {
        return "string" == typeof FF && (FF = this.toText(FF)), this.changeByRange((cF => ({
          changes: {
            from: cF.from,
            to: cF.to,
            insert: FF
          },
          range: UF.cursor(cF.from + FF.length)
        })))
      }
      changeByRange(FF) {
        let cF = this.selection,
          IF = FF(cF.xB[0]),
          KF = this.changes(IF.changes),
          sF = [IF.range],
          AF = Cc(IF.effects);
        for (let uF = 1; uF < cF.xB.length; uF++) {
          let IF = FF(cF.xB[uF]),
            iF = this.changes(IF.changes),
            bF = iF.map(KF);
          for (let FF = 0; FF < uF; FF++) sF[FF] = sF[FF].map(bF);
          let oF = KF.mapDesc(iF, !0);
          sF.push(IF.range.map(oF)), KF = KF.compose(bF), AF = Rc.mapEffects(AF, bF).concat(Rc.mapEffects(Cc(IF.effects), oF))
        }
        return {
          changes: KF,
          selection: UF.create(sF, cF.mainIndex),
          effects: AF
        }
      }
      changes() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return FF instanceof PF ? FF : PF.of(FF, this.doc.length, this.facet(Tc.lineSeparator))
      }
      toText(FF) {
        return zF.of(FF.split(this.facet(Tc.lineSeparator) || xF))
      }
      sliceDoc() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(FF, cF, this.lineBreak)
      }
      facet(FF) {
        let cF = this.config.address[FF.id];
        return null == cF ? FF.default : (oc(this, cF), rc(this, cF))
      }
      toJSON(FF) {
        let cF = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (FF)
          for (let IF in FF) {
            let KF = FF[IF];
            KF instanceof WF && null != this.config.address[KF.id] && (cF[IF] = KF.spec.toJSON(this.field(FF[IF]), this))
          }
        return cF
      }
      static fromJSON(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          IF = arguments.length > 2 ? arguments[2] : void 0;
        if (!FF || "string" != typeof FF.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let KF = [];
        if (IF)
          for (let sF in IF)
            if (Object.prototype.hasOwnProperty.call(FF, sF)) {
              let cF = IF[sF],
                AF = FF[sF];
              KF.push(cF.init((FF => cF.spec.fromJSON(AF, FF))))
            } return Tc.create({
          doc: FF.doc,
          selection: UF.fromJSON(FF.selection),
          extensions: cF.extensions ? KF.concat([cF.extensions]) : KF
        })
      }
      static create() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          cF = bc.resolve(FF.extensions || [], new Map),
          IF = FF.doc instanceof zF ? FF.doc : zF.of((FF.doc || "").split(cF.staticFacet(Tc.lineSeparator) || xF)),
          KF = FF.selection ? FF.selection instanceof UF ? FF.selection : UF.single(FF.selection.anchor, FF.selection.head) : UF.single(0);
        return hF(KF, IF.length), cF.staticFacet(kc) || (KF = KF.asSingle()), new Tc(cF, IF, KF, cF.dynamicSlots.map((() => null)), ((FF, cF) => cF.create(FF)), null)
      }
      get tabSize() {
        return this.facet(Tc.tabSize)
      }
      get lineBreak() {
        return this.facet(Tc.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(Jc)
      }
      phrase(FF) {
        for (var cF = arguments.length, IF = new Array(cF > 1 ? cF - 1 : 0), KF = 1; KF < cF; KF++) IF[KF - 1] = arguments[KF];
        for (let sF of this.facet(Tc.phrases))
          if (Object.prototype.hasOwnProperty.call(sF, FF)) {
            FF = sF[FF];
            break
          } return IF.length && (FF = FF.replace(/\$(\$|\d*)/g, ((FF, cF) => {
          if ("$" == cF) return "$";
          let KF = +(cF || 1);
          return !KF || KF > IF.length ? FF : IF[KF - 1]
        }))), FF
      }
      languageDataAt(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          KF = [];
        for (let sF of this.facet(Gc))
          for (let AF of sF(this, cF, IF)) Object.prototype.hasOwnProperty.call(AF, FF) && KF.push(AF[FF]);
        return KF
      }
      charCategorizer(FF) {
        let cF = this.languageDataAt("wordChars", FF);
        return Pc(cF.length ? cF[0] : "")
      }
      wordAt(FF) {
        let {
          text: cF,
          from: IF,
          length: KF
        } = this.doc.lineAt(FF), sF = this.charCategorizer(FF), AF = FF - IF, uF = FF - IF;
        for (; AF > 0;) {
          let FF = eF(cF, AF, !1);
          if (sF(cF.slice(FF, AF)) != xc.Word) break;
          AF = FF
        }
        for (; uF < KF;) {
          let FF = eF(cF, uF);
          if (sF(cF.slice(uF, FF)) != xc.Word) break;
          uF = FF
        }
        return AF == uF ? null : UF.range(AF + IF, uF + IF)
      }
    }

    function dc(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        KF = {};
      for (let sF of FF)
        for (let FF of Object.keys(sF)) {
          let cF = sF[FF],
            AF = KF[FF];
          if (void 0 === AF) KF[FF] = cF;
          else if (AF === cF || void 0 === cF);
          else {
            if (!Object.hasOwnProperty.call(IF, FF)) throw new Error("Config merge conflict for field " + FF);
            KF[FF] = IF[FF](AF, cF)
          }
        }
      for (let sF in cF) void 0 === KF[sF] && (KF[sF] = cF[sF]);
      return KF
    }
    Tc.allowMultipleSelections = kc, Tc.tabSize = nF.define({
      combine: FF => FF.length ? FF[0] : 4
    }), Tc.lineSeparator = Qc, Tc.readOnly = Jc, Tc.phrases = nF.define({
      compare(FF, cF) {
        let IF = Object.keys(FF),
          KF = Object.keys(cF);
        return IF.length == KF.length && IF.every((IF => FF[IF] == cF[IF]))
      }
    }), Tc.languageData = Gc, Tc.changeFilter = Yc, Tc.transactionFilter = zc, Tc.transactionExtender = Bc, uc.reconfigure = Rc.define();
    class Xc {
      eq(FF) {
        return this == FF
      }
      range(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF;
        return lc.create(FF, cF, this)
      }
    }

    function yc(FF, cF) {
      return FF == cF || FF.constructor == cF.constructor && FF.eq(cF)
    }
    Xc.prototype.startSide = Xc.prototype.endSide = 0, Xc.prototype.point = !1, Xc.prototype.mapMode = aF.TrackDel;
    class lc {
      constructor(FF, cF, IF) {
        this.from = FF, this.to = cF, this.value = IF
      }
      static create(FF, cF, IF) {
        return new lc(FF, cF, IF)
      }
    }

    function Hc(FF, cF) {
      return FF.from - cF.from || FF.value.startSide - cF.value.startSide
    }
    class Oc {
      constructor(FF, cF, IF, KF) {
        this.from = FF, this.to = cF, this.value = IF, this.uoF = KF
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          sF = IF ? this.to : this.from;
        for (let AF = KF, uF = sF.length;;) {
          if (AF == uF) return AF;
          let KF = AF + uF >> 1,
            iF = sF[KF] - FF || (IF ? this.value[KF].endSide : this.value[KF].startSide) - cF;
          if (KF == AF) return iF >= 0 ? AF : uF;
          iF >= 0 ? uF = KF : AF = KF + 1
        }
      }
      between(FF, cF, IF, KF) {
        for (let sF = this.findIndex(cF, -1e9, !0), AF = this.findIndex(IF, 1e9, !1, sF); sF < AF; sF++)
          if (!1 === KF(this.from[sF] + FF, this.to[sF] + FF, this.value[sF])) return !1
      }
      map(FF, cF) {
        let IF = [],
          KF = [],
          sF = [],
          AF = -1,
          uF = -1;
        for (let iF = 0; iF < this.value.length; iF++) {
          let bF, oF, rF = this.value[iF],
            GF = this.from[iF] + FF,
            kF = this.to[iF] + FF;
          if (GF == kF) {
            let FF = cF.mapPos(GF, rF.startSide, rF.mapMode);
            if (null == FF) continue;
            if (bF = oF = FF, rF.startSide != rF.endSide && (oF = cF.mapPos(GF, rF.endSide), oF < bF)) continue
          } else if (bF = cF.mapPos(GF, rF.startSide), oF = cF.mapPos(kF, rF.endSide), bF > oF || bF == oF && rF.startSide > 0 && rF.endSide <= 0) continue;
          (oF - bF || rF.endSide - rF.startSide) < 0 || (AF < 0 && (AF = bF), rF.point && (uF = Math.max(uF, oF - bF)), IF.push(rF), KF.push(bF - AF), sF.push(oF - AF))
        }
        return {
          mapped: IF.length ? new Oc(KF, sF, IF, uF) : null,
          pos: AF
        }
      }
    }
    class Uc {
      constructor(FF, cF, IF, KF) {
        this.chunkPos = FF, this.chunk = cF, this.nextLayer = IF, this.uoF = KF
      }
      static create(FF, cF, IF, KF) {
        return new Uc(FF, cF, IF, KF)
      }
      get length() {
        let FF = this.chunk.length - 1;
        return FF < 0 ? 0 : Math.max(this.chunkEnd(FF), this.nextLayer.length)
      }
      get size() {
        if (this.dG) return 0;
        let FF = this.nextLayer.size;
        for (let cF of this.chunk) FF += cF.value.length;
        return FF
      }
      chunkEnd(FF) {
        return this.chunkPos[FF] + this.chunk[FF].length
      }
      update(FF) {
        let {
          add: cF = [],
          sort: IF = !1,
          filterFrom: KF = 0,
          filterTo: sF = this.length
        } = FF, AF = FF.filter;
        if (0 == cF.length && !AF) return this;
        if (IF && (cF = cF.slice().sort(Hc)), this.dG) return cF.length ? Uc.of(cF) : this;
        let uF = new nc(this, null, -1).goto(0),
          iF = 0,
          bF = [],
          oF = new hc;
        for (; uF.value || iF < cF.length;)
          if (iF < cF.length && (uF.from - cF[iF].from || uF.startSide - cF[iF].value.startSide) >= 0) {
            let FF = cF[iF++];
            oF.addInner(FF.from, FF.to, FF.value) || bF.push(FF)
          } else 1 == uF.rangeIndex && uF.chunkIndex < this.chunk.length && (iF == cF.length || this.chunkEnd(uF.chunkIndex) < cF[iF].from) && (!AF || KF > this.chunkEnd(uF.chunkIndex) || sF < this.chunkPos[uF.chunkIndex]) && oF.addChunk(this.chunkPos[uF.chunkIndex], this.chunk[uF.chunkIndex]) ? uF.nextChunk() : ((!AF || KF > uF.to || sF < uF.from || AF(uF.from, uF.to, uF.value)) && (oF.addInner(uF.from, uF.to, uF.value) || bF.push(lc.create(uF.from, uF.to, uF.value))), uF.next());
        return oF.finishInner(this.nextLayer.dG && !bF.length ? Uc.empty : this.nextLayer.update({
          add: bF,
          filter: AF,
          filterFrom: KF,
          filterTo: sF
        }))
      }
      map(FF) {
        if (FF.empty || this.dG) return this;
        let cF = [],
          IF = [],
          KF = -1;
        for (let AF = 0; AF < this.chunk.length; AF++) {
          let sF = this.chunkPos[AF],
            uF = this.chunk[AF],
            iF = FF.touchesRange(sF, sF + uF.length);
          if (!1 === iF) KF = Math.max(KF, uF.uoF), cF.push(uF), IF.push(FF.mapPos(sF));
          else if (!0 === iF) {
            let {
              mapped: AF,
              pos: iF
            } = uF.map(sF, FF);
            AF && (KF = Math.max(KF, AF.uoF), cF.push(AF), IF.push(iF))
          }
        }
        let sF = this.nextLayer.map(FF);
        return 0 == cF.length ? sF : new Uc(IF, cF, sF || Uc.empty, KF)
      }
      between(FF, cF, IF) {
        if (!this.dG) {
          for (let KF = 0; KF < this.chunk.length; KF++) {
            let sF = this.chunkPos[KF],
              AF = this.chunk[KF];
            if (cF >= sF && FF <= sF + AF.length && !1 === AF.between(sF, FF - sF, cF - sF, IF)) return
          }
          this.nextLayer.between(FF, cF, IF)
        }
      }
      iter() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return Zc.from([this]).goto(FF)
      }
      get dG() {
        return this.nextLayer == this
      }
      static iter(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Zc.from(FF).goto(cF)
      }
      static compare(FF, cF, IF, KF) {
        let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          AF = FF.filter((FF => FF.uoF > 0 || !FF.dG && FF.uoF >= sF)),
          uF = cF.filter((FF => FF.uoF > 0 || !FF.dG && FF.uoF >= sF)),
          iF = mc(AF, uF, IF),
          bF = new Nc(AF, iF, sF),
          oF = new Nc(uF, iF, sF);
        IF.iterGaps(((FF, cF, IF) => wc(bF, FF, oF, cF, IF, KF))), IF.empty && 0 == IF.length && wc(bF, 0, oF, 0, 0, KF)
      }
      static eq(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          KF = arguments.length > 3 ? arguments[3] : void 0;
        null == KF && (KF = 999999999);
        let sF = FF.filter((FF => !FF.dG && cF.indexOf(FF) < 0)),
          AF = cF.filter((cF => !cF.dG && FF.indexOf(cF) < 0));
        if (sF.length != AF.length) return !1;
        if (!sF.length) return !0;
        let uF = mc(sF, AF),
          iF = new Nc(sF, uF, 0).goto(IF),
          bF = new Nc(AF, uF, 0).goto(IF);
        for (;;) {
          if (iF.to != bF.to || !Ec(iF.active, bF.active) || iF.point && (!bF.point || !yc(iF.point, bF.point))) return !1;
          if (iF.to > KF) return !0;
          iF.next(), bF.next()
        }
      }
      static spans(FF, cF, IF, KF) {
        let sF = new Nc(FF, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(cF),
          AF = cF,
          uF = sF.openStart;
        for (;;) {
          let FF = Math.min(sF.to, IF);
          if (sF.point) {
            let IF = sF.activeForPoint(sF.to),
              iF = sF.pointFrom < cF ? IF.length + 1 : sF.point.startSide < 0 ? IF.length : Math.min(IF.length, uF);
            KF.point(AF, FF, sF.point, IF, iF, sF.pointRank), uF = Math.min(sF.openEnd(FF), IF.length)
          } else FF > AF && (KF.span(AF, FF, sF.active, uF), uF = sF.openEnd(FF));
          if (sF.to > IF) return uF + (sF.point && sF.to > IF ? 1 : 0);
          AF = sF.to, sF.next()
        }
      }
      static of (FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          IF = new hc;
        for (let KF of FF instanceof lc ? [FF] : cF ? function(FF) {
            if (FF.length > 1)
              for (let cF = FF[0], IF = 1; IF < FF.length; IF++) {
                let KF = FF[IF];
                if (Hc(cF, KF) > 0) return FF.slice().sort(Hc);
                cF = KF
              }
            return FF
          }(FF) : FF) IF.add(KF.from, KF.to, KF.value);
        return IF.finish()
      }
      static join(FF) {
        if (!FF.length) return Uc.empty;
        let cF = FF[FF.length - 1];
        for (let IF = FF.length - 2; IF >= 0; IF--)
          for (let KF = FF[IF]; KF != Uc.empty; KF = KF.nextLayer) cF = new Uc(KF.chunkPos, KF.chunk, cF, Math.max(KF.uoF, cF.uoF));
        return cF
      }
    }
    Uc.empty = new Uc([], [], null, -1), Uc.empty.nextLayer = Uc.empty;
    class hc {
      finishChunk(FF) {
        this.chunks.push(new Oc(this.from, this.to, this.value, this.uoF)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.uoF), this.uoF = -1, FF && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.uoF = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(FF, cF, IF) {
        this.addInner(FF, cF, IF) || (this.nextLayer || (this.nextLayer = new hc)).add(FF, cF, IF)
      }
      addInner(FF, cF, IF) {
        let KF = FF - this.lastTo || IF.startSide - this.last.endSide;
        if (KF <= 0 && (FF - this.lastFrom || IF.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(KF < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = FF), this.from.push(FF - this.chunkStart), this.to.push(cF - this.chunkStart), this.last = IF, this.lastFrom = FF, this.lastTo = cF, this.value.push(IF), IF.point && (this.uoF = Math.max(this.uoF, cF - FF)), !0)
      }
      addChunk(FF, cF) {
        if ((FF - this.lastTo || cF.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, cF.uoF), this.chunks.push(cF), this.chunkPos.push(FF);
        let IF = cF.value.length - 1;
        return this.last = cF.value[IF], this.lastFrom = cF.from[IF] + FF, this.lastTo = cF.to[IF] + FF, !0
      }
      finish() {
        return this.finishInner(Uc.empty)
      }
      finishInner(FF) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return FF;
        let cF = Uc.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(FF) : FF, this.setMaxPoint);
        return this.from = null, cF
      }
    }

    function mc(FF, cF, IF) {
      let KF = new Map;
      for (let AF of FF)
        for (let FF = 0; FF < AF.chunk.length; FF++) AF.chunk[FF].uoF <= 0 && KF.set(AF.chunk[FF], AF.chunkPos[FF]);
      let sF = new Set;
      for (let AF of cF)
        for (let FF = 0; FF < AF.chunk.length; FF++) {
          let cF = KF.get(AF.chunk[FF]);
          null == cF || (IF ? IF.mapPos(cF) : cF) != AF.chunkPos[FF] || (null === IF || void 0 === IF ? void 0 : IF.touchesRange(cF, cF + AF.chunk[FF].length)) || sF.add(AF.chunk[FF])
        }
      return sF
    }
    class nc {
      constructor(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = FF, this.skip = cF, this.ioF = IF, this.rank = KF
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(FF, cF, !1), this
      }
      gotoInner(FF, cF, IF) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let cF = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(cF) || this.layer.chunkEnd(this.chunkIndex) < FF || cF.uoF < this.ioF)) break;
          this.chunkIndex++, IF = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let KF = this.layer.chunk[this.chunkIndex].findIndex(FF - this.layer.chunkPos[this.chunkIndex], cF, !0);
          (!IF || this.rangeIndex < KF) && this.setRangeIndex(KF)
        }
        this.next()
      }
      forward(FF, cF) {
        (this.to - FF || this.endSide - cF) < 0 && this.gotoInner(FF, cF, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let FF = this.layer.chunkPos[this.chunkIndex],
              cF = this.layer.chunk[this.chunkIndex],
              IF = FF + cF.from[this.rangeIndex];
            if (this.from = IF, this.to = FF + cF.to[this.rangeIndex], this.value = cF.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.ioF < 0 || this.value.point && this.to - this.from >= this.ioF) break
          }
        }
      }
      setRangeIndex(FF) {
        if (FF == this.layer.chunk[this.chunkIndex].value.length) {
          if (this.chunkIndex++, this.skip)
            for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
          this.rangeIndex = 0
        } else this.rangeIndex = FF
      }
      nextChunk() {
        this.chunkIndex++, this.rangeIndex = 0, this.next()
      }
      compare(FF) {
        return this.from - FF.from || this.startSide - FF.startSide || this.rank - FF.rank || this.to - FF.to || this.endSide - FF.endSide
      }
    }
    class Zc {
      constructor(FF) {
        this.heap = FF
      }
      static from(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          KF = [];
        for (let sF = 0; sF < FF.length; sF++)
          for (let AF = FF[sF]; !AF.dG; AF = AF.nextLayer) AF.uoF >= IF && KF.push(new nc(AF, cF, IF, sF));
        return 1 == KF.length ? KF[0] : new Zc(KF)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let IF of this.heap) IF.goto(FF, cF);
        for (let IF = this.heap.length >> 1; IF >= 0; IF--) jc(this.heap, IF);
        return this.next(), this
      }
      forward(FF, cF) {
        for (let IF of this.heap) IF.forward(FF, cF);
        for (let IF = this.heap.length >> 1; IF >= 0; IF--) jc(this.heap, IF);
        (this.to - FF || this.value.endSide - cF) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let FF = this.heap[0];
          this.from = FF.from, this.to = FF.to, this.value = FF.value, this.rank = FF.rank, FF.value && FF.next(), jc(this.heap, 0)
        }
      }
    }

    function jc(FF, cF) {
      for (let IF = FF[cF];;) {
        let KF = 1 + (cF << 1);
        if (KF >= FF.length) break;
        let sF = FF[KF];
        if (KF + 1 < FF.length && sF.compare(FF[KF + 1]) >= 0 && (sF = FF[KF + 1], KF++), IF.compare(sF) < 0) break;
        FF[KF] = IF, FF[cF] = sF, cF = KF
      }
    }
    class Nc {
      constructor(FF, cF, IF) {
        this.ioF = IF, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = Zc.from(FF, cF, IF)
      }
      goto(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(FF, cF), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = FF, this.endSide = cF, this.openStart = -1, this.next(), this
      }
      forward(FF, cF) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - FF || this.active[this.minActive].endSide - cF) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(FF, cF)
      }
      removeActive(FF) {
        gc(this.active, FF), gc(this.activeTo, FF), gc(this.activeRank, FF), this.minActive = vc(this.active, this.activeTo)
      }
      addActive(FF) {
        let cF = 0,
          {
            value: IF,
            to: KF,
            rank: sF
          } = this.cursor;
        for (; cF < this.activeRank.length && (sF - this.activeRank[cF] || KF - this.activeTo[cF]) > 0;) cF++;
        Wc(this.active, cF, IF), Wc(this.activeTo, cF, KF), Wc(this.activeRank, cF, sF), FF && Wc(FF, cF, this.cursor.from), this.minActive = vc(this.active, this.activeTo)
      }
      next() {
        let FF = this.to,
          cF = this.point;
        this.point = null;
        let IF = this.openStart < 0 ? [] : null;
        for (;;) {
          let KF = this.minActive;
          if (KF > -1 && (this.activeTo[KF] - this.cursor.from || this.active[KF].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[KF] > FF) {
              this.to = this.activeTo[KF], this.endSide = this.active[KF].endSide;
              break
            }
            this.removeActive(KF), IF && gc(IF, KF)
          } else {
            if (!this.cursor.value) {
              this.to = this.endSide = 1e9;
              break
            }
            if (this.cursor.from > FF) {
              this.to = this.cursor.from, this.endSide = this.cursor.startSide;
              break
            } {
              let FF = this.cursor.value;
              if (FF.point) {
                if (!(cF && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = FF, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = FF.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(IF), this.cursor.next()
            }
          }
        }
        if (IF) {
          this.openStart = 0;
          for (let cF = IF.length - 1; cF >= 0 && IF[cF] < FF; cF--) this.openStart++
        }
      }
      activeForPoint(FF) {
        if (!this.active.length) return this.active;
        let cF = [];
        for (let IF = this.active.length - 1; IF >= 0 && !(this.activeRank[IF] < this.pointRank); IF--)(this.activeTo[IF] > FF || this.activeTo[IF] == FF && this.active[IF].endSide >= this.point.endSide) && cF.push(this.active[IF]);
        return cF.reverse()
      }
      openEnd(FF) {
        let cF = 0;
        for (let IF = this.activeTo.length - 1; IF >= 0 && this.activeTo[IF] > FF; IF--) cF++;
        return cF
      }
    }

    function wc(FF, cF, IF, KF, sF, AF) {
      FF.goto(cF), IF.goto(KF);
      let uF = KF + sF,
        iF = KF,
        bF = KF - cF,
        oF = !!AF.boundChange;
      for (let rF = !1;;) {
        let cF = FF.to + bF - IF.to,
          KF = cF || FF.endSide - IF.endSide,
          sF = KF < 0 ? FF.to + bF : IF.to,
          GF = Math.min(sF, uF);
        if (FF.point || IF.point ? (FF.point && IF.point && yc(FF.point, IF.point) && Ec(FF.activeForPoint(FF.to), IF.activeForPoint(IF.to)) || AF.comparePoint(iF, GF, FF.point, IF.point), rF = !1) : (rF && AF.boundChange(iF), GF > iF && !Ec(FF.active, IF.active) && AF.compareRange(iF, GF, FF.active, IF.active), oF && GF < uF && (cF || FF.openEnd(sF) != IF.openEnd(sF)) && (rF = !0)), sF > uF) break;
        iF = sF, KF <= 0 && FF.next(), KF >= 0 && IF.next()
      }
    }

    function Ec(FF, cF) {
      if (FF.length != cF.length) return !1;
      for (let IF = 0; IF < FF.length; IF++)
        if (FF[IF] != cF[IF] && !yc(FF[IF], cF[IF])) return !1;
      return !0
    }

    function gc(FF, cF) {
      for (let IF = cF, KF = FF.length - 1; IF < KF; IF++) FF[IF] = FF[IF + 1];
      FF.pop()
    }

    function Wc(FF, cF, IF) {
      for (let KF = FF.length - 1; KF >= cF; KF--) FF[KF + 1] = FF[KF];
      FF[cF] = IF
    }

    function vc(FF, cF) {
      let IF = -1,
        KF = 1e9;
      for (let sF = 0; sF < cF.length; sF++)(cF[sF] - KF || FF[sF].endSide - FF[IF].endSide) < 0 && (IF = sF, KF = cF[sF]);
      return IF
    }

    function FI(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FF.length,
        KF = 0;
      for (let sF = 0; sF < IF && sF < FF.length;) 9 == FF.charCodeAt(sF) ? (KF += cF - KF % cF, sF++) : (KF++, sF = eF(FF, sF));
      return KF
    }

    function cI(FF, cF, IF, KF) {
      for (let sF = 0, AF = 0;;) {
        if (AF >= cF) return sF;
        if (sF == FF.length) break;
        AF += 9 == FF.charCodeAt(sF) ? IF - AF % IF : 1, sF = eF(FF, sF)
      }
      return !0 === KF ? -1 : FF.length
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);