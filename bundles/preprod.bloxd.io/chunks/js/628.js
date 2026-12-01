export const id = 628;
export const ids = [628];
export const modules = {
  54709: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => Jj,
      e: () => LF,
      ChangeSet: () => xF,
      i: () => Mj,
      l: () => AF,
      p: () => fj,
      r: () => GF,
      s: () => TF,
      v: () => oj,
      y: () => Aj,
      w: () => Uj,
      A: () => Vj,
      D: () => hj,
      H: () => PF,
      J: () => sF,
      N: () => bj,
      P: () => QF,
      R: () => IF,
      S: () => aj,
      U: () => Fp,
      W: () => XF,
      Y: () => jp,
      $: () => mF
    });
    let HF = [],
      oF = [];

    function vF(FF) {
      if (FF < 768) return !1;
      for (let jF = 0, pF = HF.length;;) {
        let vF = jF + pF >> 1;
        if (FF < HF[vF]) pF = vF;
        else {
          if (!(FF >= oF[vF])) return !0;
          jF = vF + 1
        }
        if (jF == pF) return !1
      }
    }

    function WF(FF) {
      return FF >= 127462 && FF <= 127487
    }(() => {
      let FF = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((FF => FF ? parseInt(FF, 36) : 1));
      for (let jF = 0, pF = 0; jF < FF.length; jF++)(jF % 2 ? oF : HF).push(pF += FF[jF])
    })();
    const tF = 8205;

    function KF(FF, jF) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? zF : CF)(FF, jF, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function zF(FF, jF, pF) {
      if (jF == FF.length) return jF;
      jF && gF(FF.charCodeAt(jF)) && iF(FF.charCodeAt(jF - 1)) && jF--;
      let HF = qF(FF, jF);
      for (jF += lF(HF); jF < FF.length;) {
        let oF = qF(FF, jF);
        if (HF == tF || oF == tF || pF && vF(oF)) jF += lF(oF), HF = oF;
        else {
          if (!WF(oF)) break;
          {
            let pF = 0,
              HF = jF - 2;
            for (; HF >= 0 && WF(qF(FF, HF));) pF++, HF -= 2;
            if (pF % 2 == 0) break;
            jF += 2
          }
        }
      }
      return jF
    }

    function CF(FF, jF, pF) {
      for (; jF > 0;) {
        let HF = zF(FF, jF - 2, pF);
        if (HF < jF) return HF;
        jF--
      }
      return 0
    }

    function qF(FF, jF) {
      let pF = FF.charCodeAt(jF);
      if (!iF(pF) || jF + 1 == FF.length) return pF;
      let HF = FF.charCodeAt(jF + 1);
      return gF(HF) ? HF - 56320 + (pF - 55296 << 10) + 65536 : pF
    }

    function gF(FF) {
      return FF >= 56320 && FF < 57344
    }

    function iF(FF) {
      return FF >= 55296 && FF < 56320
    }

    function lF(FF) {
      return FF < 65536 ? 1 : 2
    }
    class sF {
      lineAt(FF) {
        if (FF < 0 || FF > this.length) throw new RangeError(`Invalid position ${FF} in document of length ${this.length}`);
        return this.lineInner(FF, !1, 1, 0)
      }
      line(FF) {
        if (FF < 1 || FF > this.lines) throw new RangeError(`Invalid line number ${FF} in ${this.lines}-line document`);
        return this.lineInner(FF, !0, 1, 0)
      }
      replace(FF, jF, pF) {
        [FF, jF] = YF(this, FF, jF);
        let HF = [];
        return this.decompose(0, FF, HF, 2), pF.length && pF.decompose(0, pF.length, HF, 3), this.decompose(jF, this.length, HF, 1), yF.from(HF, this.length - (jF - FF) + pF.length)
      }
      append(FF) {
        return this.replace(this.length, this.length, FF)
      }
      slice(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [FF, jF] = YF(this, FF, jF);
        let pF = [];
        return this.decompose(FF, jF, pF, 0), yF.from(pF, jF - FF)
      }
      eq(FF) {
        if (FF == this) return !0;
        if (FF.length != this.length || FF.lines != this.lines) return !1;
        let jF = this.scanIdentical(FF, 1),
          pF = this.length - this.scanIdentical(FF, -1),
          HF = new DF(this),
          oF = new DF(FF);
        for (let vF = jF, WF = jF;;) {
          if (HF.next(vF), oF.next(vF), vF = 0, HF.lineBreak != oF.lineBreak || HF.done != oF.done || HF.value != oF.value) return !1;
          if (WF += HF.value.length, HF.done || WF >= pF) return !0
        }
      }
      iter() {
        return new DF(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new hF(this, FF, jF)
      }
      iterLines(FF, jF) {
        let pF;
        if (null == FF) pF = this.iter();
        else {
          null == jF && (jF = this.lines + 1);
          let HF = this.line(FF).from;
          pF = this.iterRange(HF, Math.max(HF, jF == this.lines + 1 ? this.length : jF <= 1 ? 0 : this.line(jF - 1).to))
        }
        return new bF(pF)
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
        return 1 != FF.length || FF[0] ? FF.length <= 32 ? new ZF(FF) : yF.from(ZF.split(FF, [])) : sF.empty
      }
    }
    class ZF extends sF {
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(FF) {
          let jF = -1;
          for (let pF of FF) jF += pF.length + 1;
          return jF
        }(FF);
        super(), this.text = FF, this.length = jF
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(FF, jF, pF, HF) {
        for (let oF = 0;; oF++) {
          let vF = this.text[oF],
            WF = HF + vF.length;
          if ((jF ? pF : WF) >= FF) return new OF(HF, WF, pF, vF);
          HF = WF + 1, pF++
        }
      }
      decompose(FF, jF, pF, HF) {
        let oF = FF <= 0 && jF >= this.length ? this : new ZF(RF(this.text, FF, jF), Math.min(jF, this.length) - Math.max(0, FF));
        if (1 & HF) {
          let FF = pF.pop(),
            jF = JF(oF.text, FF.text.slice(), 0, oF.length);
          if (jF.length <= 32) pF.push(new ZF(jF, FF.length + oF.length));
          else {
            let FF = jF.length >> 1;
            pF.push(new ZF(jF.slice(0, FF)), new ZF(jF.slice(FF)))
          }
        } else pF.push(oF)
      }
      replace(FF, jF, pF) {
        if (!(pF instanceof ZF)) return super.replace(FF, jF, pF);
        [FF, jF] = YF(this, FF, jF);
        let HF = JF(this.text, JF(pF.text, RF(this.text, 0, FF)), jF),
          oF = this.length + pF.length - (jF - FF);
        return HF.length <= 32 ? new ZF(HF, oF) : yF.from(ZF.split(HF, []), oF)
      }
      sliceString(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [FF, jF] = YF(this, FF, jF);
        let HF = "";
        for (let oF = 0, vF = 0; oF <= jF && vF < this.text.length; vF++) {
          let WF = this.text[vF],
            tF = oF + WF.length;
          oF > FF && vF && (HF += pF), FF < tF && jF > oF && (HF += WF.slice(Math.max(0, FF - oF), jF - oF)), oF = tF + 1
        }
        return HF
      }
      flatten(FF) {
        for (let jF of this.text) FF.push(jF)
      }
      scanIdentical() {
        return 0
      }
      static split(FF, jF) {
        let pF = [],
          HF = -1;
        for (let oF of FF) pF.push(oF), HF += oF.length + 1, 32 == pF.length && (jF.push(new ZF(pF, HF)), pF = [], HF = -1);
        return HF > -1 && jF.push(new ZF(pF, HF)), jF
      }
    }
    class yF extends sF {
      constructor(FF, jF) {
        super(), this.children = FF, this.length = jF, this.lines = 0;
        for (let pF of FF) this.lines += pF.lines
      }
      lineInner(FF, jF, pF, HF) {
        for (let oF = 0;; oF++) {
          let vF = this.children[oF],
            WF = HF + vF.length,
            tF = pF + vF.lines - 1;
          if ((jF ? tF : WF) >= FF) return vF.lineInner(FF, jF, pF, HF);
          HF = WF + 1, pF = tF + 1
        }
      }
      decompose(FF, jF, pF, HF) {
        for (let oF = 0, vF = 0; vF <= jF && oF < this.children.length; oF++) {
          let WF = this.children[oF],
            tF = vF + WF.length;
          if (FF <= tF && jF >= vF) {
            let oF = HF & ((vF <= FF ? 1 : 0) | (tF >= jF ? 2 : 0));
            vF >= FF && tF <= jF && !oF ? pF.push(WF) : WF.decompose(FF - vF, jF - vF, pF, oF)
          }
          vF = tF + 1
        }
      }
      replace(FF, jF, pF) {
        if ([FF, jF] = YF(this, FF, jF), pF.lines < this.lines)
          for (let HF = 0, oF = 0; HF < this.children.length; HF++) {
            let vF = this.children[HF],
              WF = oF + vF.length;
            if (FF >= oF && jF <= WF) {
              let tF = vF.replace(FF - oF, jF - oF, pF),
                KF = this.lines - vF.lines + tF.lines;
              if (tF.lines < KF >> 4 && tF.lines > KF >> 6) {
                let oF = this.children.slice();
                return oF[HF] = tF, new yF(oF, this.length - (jF - FF) + pF.length)
              }
              return super.replace(oF, WF, tF)
            }
            oF = WF + 1
          }
        return super.replace(FF, jF, pF)
      }
      sliceString(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [FF, jF] = YF(this, FF, jF);
        let HF = "";
        for (let oF = 0, vF = 0; oF < this.children.length && vF <= jF; oF++) {
          let WF = this.children[oF],
            tF = vF + WF.length;
          vF > FF && oF && (HF += pF), FF < tF && jF > vF && (HF += WF.sliceString(FF - vF, jF - vF, pF)), vF = tF + 1
        }
        return HF
      }
      flatten(FF) {
        for (let jF of this.children) jF.flatten(FF)
      }
      scanIdentical(FF, jF) {
        if (!(FF instanceof yF)) return 0;
        let pF = 0,
          [HF, oF, vF, WF] = jF > 0 ? [0, 0, this.children.length, FF.children.length] : [this.children.length - 1, FF.children.length - 1, -1, -1];
        for (;; HF += jF, oF += jF) {
          if (HF == vF || oF == WF) return pF;
          let tF = this.children[HF],
            KF = FF.children[oF];
          if (tF != KF) return pF + tF.scanIdentical(KF, jF);
          pF += tF.length + 1
        }
      }
      static from(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF.reduce(((FF, jF) => FF + jF.length + 1), -1),
          pF = 0;
        for (let gF of FF) pF += gF.lines;
        if (pF < 32) {
          let pF = [];
          for (let jF of FF) jF.flatten(pF);
          return new ZF(pF, jF)
        }
        let HF = Math.max(32, pF >> 5),
          oF = HF << 1,
          vF = HF >> 1,
          WF = [],
          tF = 0,
          KF = -1,
          zF = [];

        function CF(FF) {
          let jF;
          if (FF.lines > oF && FF instanceof yF)
            for (let pF of FF.children) CF(pF);
          else FF.lines > vF && (tF > vF || !tF) ? (qF(), WF.push(FF)) : FF instanceof ZF && tF && (jF = zF[zF.length - 1]) instanceof ZF && FF.lines + jF.lines <= 32 ? (tF += FF.lines, KF += FF.length + 1, zF[zF.length - 1] = new ZF(jF.text.concat(FF.text), jF.length + 1 + FF.length)) : (tF + FF.lines > HF && qF(), tF += FF.lines, KF += FF.length + 1, zF.push(FF))
        }

        function qF() {
          0 != tF && (WF.push(1 == zF.length ? zF[0] : yF.from(zF, KF)), KF = -1, tF = zF.length = 0)
        }
        for (let gF of FF) CF(gF);
        return qF(), 1 == WF.length ? WF[0] : new yF(WF, jF)
      }
    }

    function JF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let oF = 0, vF = 0, WF = !0; vF < FF.length && oF <= HF; vF++) {
        let tF = FF[vF],
          KF = oF + tF.length;
        KF >= pF && (KF > HF && (tF = tF.slice(0, HF - oF)), oF < pF && (tF = tF.slice(pF - oF)), WF ? (jF[jF.length - 1] += tF, WF = !1) : jF.push(tF)), oF = KF + 1
      }
      return jF
    }

    function RF(FF, jF, pF) {
      return JF(FF, [""], jF, pF)
    }
    sF.empty = new ZF([""], 0);
    class DF {
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = jF, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [FF], this.offsets = [jF > 0 ? 1 : (FF instanceof ZF ? FF.text.length : FF.children.length) << 1]
      }
      nextInner(FF, jF) {
        for (this.done = this.lineBreak = !1;;) {
          let pF = this.nodes.length - 1,
            HF = this.nodes[pF],
            oF = this.offsets[pF],
            vF = oF >> 1,
            WF = HF instanceof ZF ? HF.text.length : HF.children.length;
          if (vF == (jF > 0 ? WF : 0)) {
            if (0 == pF) return this.done = !0, this.value = "", this;
            jF > 0 && this.offsets[pF - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & oF) == (jF > 0 ? 0 : 1)) {
            if (this.offsets[pF] += jF, 0 == FF) return this.lineBreak = !0, this.value = "\n", this;
            FF--
          } else if (HF instanceof ZF) {
            let oF = HF.text[vF + (jF < 0 ? -1 : 0)];
            if (this.offsets[pF] += jF, oF.length > Math.max(0, FF)) return this.value = 0 == FF ? oF : jF > 0 ? oF.slice(FF) : oF.slice(0, oF.length - FF), this;
            FF -= oF.length
          } else {
            let oF = HF.children[vF + (jF < 0 ? -1 : 0)];
            FF > oF.length ? (FF -= oF.length, this.offsets[pF] += jF) : (jF < 0 && this.offsets[pF]--, this.nodes.push(oF), this.offsets.push(jF > 0 ? 1 : (oF instanceof ZF ? oF.text.length : oF.children.length) << 1))
          }
        }
      }
      next() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return FF < 0 && (this.nextInner(-FF, -this.dir), FF = this.value.length), this.nextInner(FF, this.dir)
      }
    }
    class hF {
      constructor(FF, jF, pF) {
        this.value = "", this.done = !1, this.cursor = new DF(FF, jF > pF ? -1 : 1), this.pos = jF > pF ? FF.length : 0, this.from = Math.min(jF, pF), this.to = Math.max(jF, pF)
      }
      nextInner(FF, jF) {
        if (jF < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        FF += Math.max(0, jF < 0 ? this.pos - this.to : this.from - this.pos);
        let pF = jF < 0 ? this.pos - this.from : this.to - this.pos;
        FF > pF && (FF = pF), pF -= FF;
        let {
          value: HF
        } = this.cursor.next(FF);
        return this.pos += (HF.length + FF) * jF, this.value = HF.length <= pF ? HF : jF < 0 ? HF.slice(HF.length - pF) : HF.slice(0, pF), this.done = !this.value, this
      }
      next() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return FF < 0 ? FF = Math.max(FF, this.from - this.pos) : FF > 0 && (FF = Math.min(FF, this.to - this.pos)), this.nextInner(FF, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class bF {
      constructor(FF) {
        this.inner = FF, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: jF,
            lineBreak: pF,
            value: HF
          } = this.inner.next(FF);
        return jF && this.afterBreak ? (this.value = "", this.afterBreak = !1) : jF ? (this.done = !0, this.value = "") : pF ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = HF, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (sF.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, DF.prototype[Symbol.iterator] = hF.prototype[Symbol.iterator] = bF.prototype[Symbol.iterator] = function() {
      return this
    });
    class OF {
      constructor(FF, jF, pF, HF) {
        this.from = FF, this.to = jF, this.number = pF, this.text = HF
      }
      get length() {
        return this.to - this.from
      }
    }

    function YF(FF, jF, pF) {
      return [jF = Math.max(0, Math.min(FF.length, jF)), Math.max(jF, Math.min(FF.length, pF))]
    }

    function XF(FF, jF) {
      return KF(FF, jF, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function QF(FF, jF) {
      let pF = FF.charCodeAt(jF);
      if (!((HF = pF) >= 55296 && HF < 56320) || jF + 1 == FF.length) return pF;
      var HF;
      let oF = FF.charCodeAt(jF + 1);
      return function(FF) {
        return FF >= 56320 && FF < 57344
      }(oF) ? oF - 56320 + (pF - 55296 << 10) + 65536 : pF
    }

    function mF(FF) {
      return FF <= 65535 ? String.fromCharCode(FF) : (FF -= 65536, String.fromCharCode(55296 + (FF >> 10), 56320 + (1023 & FF)))
    }

    function IF(FF) {
      return FF < 65536 ? 1 : 2
    }
    const MF = /\r\n?|\n/;
    var TF = function(FF) {
      return FF[FF.Simple = 0] = "Simple", FF[FF.TrackDel = 1] = "TrackDel", FF[FF.TrackBefore = 2] = "TrackBefore", FF[FF.TrackAfter = 3] = "TrackAfter", FF
    }(TF || (TF = {}));
    class LF {
      constructor(FF) {
        this.sections = FF
      }
      get length() {
        let FF = 0;
        for (let jF = 0; jF < this.sections.length; jF += 2) FF += this.sections[jF];
        return FF
      }
      get newLength() {
        let FF = 0;
        for (let jF = 0; jF < this.sections.length; jF += 2) {
          let pF = this.sections[jF + 1];
          FF += pF < 0 ? this.sections[jF] : pF
        }
        return FF
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(FF) {
        for (let jF = 0, pF = 0, HF = 0; jF < this.sections.length;) {
          let oF = this.sections[jF++],
            vF = this.sections[jF++];
          vF < 0 ? (FF(pF, HF, oF), HF += oF) : HF += vF, pF += oF
        }
      }
      iterChangedRanges(FF) {
        VF(this, FF, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let FF = [];
        for (let jF = 0; jF < this.sections.length;) {
          let pF = this.sections[jF++],
            HF = this.sections[jF++];
          HF < 0 ? FF.push(pF, HF) : FF.push(HF, pF)
        }
        return new LF(FF)
      }
      composeDesc(FF) {
        return this.empty ? FF : FF.empty ? this : dF(this, FF)
      }
      mapDesc(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return FF.empty ? this : EF(this, FF, jF)
      }
      mapPos(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TF.Simple,
          HF = 0,
          oF = 0;
        for (let vF = 0; vF < this.sections.length;) {
          let WF = this.sections[vF++],
            tF = this.sections[vF++],
            KF = HF + WF;
          if (tF < 0) {
            if (KF > FF) return oF + (FF - HF);
            oF += WF
          } else {
            if (pF != TF.Simple && KF >= FF && (pF == TF.TrackDel && HF < FF && KF > FF || pF == TF.TrackBefore && HF < FF || pF == TF.TrackAfter && KF > FF)) return null;
            if (KF > FF || KF == FF && jF < 0 && !WF) return FF == HF || jF < 0 ? oF : oF + tF;
            oF += tF
          }
          HF = KF
        }
        if (FF > HF) throw new RangeError(`Position ${FF} is out of range for changeset of length ${HF}`);
        return oF
      }
      touchesRange(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF;
        for (let pF = 0, HF = 0; pF < this.sections.length && HF <= jF;) {
          let oF = HF + this.sections[pF++];
          if (this.sections[pF++] >= 0 && HF <= jF && oF >= FF) return !(HF < FF && oF > jF) || "cover";
          HF = oF
        }
        return !1
      }
      toString() {
        let FF = "";
        for (let jF = 0; jF < this.sections.length;) {
          let pF = this.sections[jF++],
            HF = this.sections[jF++];
          FF += (FF ? " " : "") + pF + (HF >= 0 ? ":" + HF : "")
        }
        return FF
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(FF) {
        if (!Array.isArray(FF) || FF.length % 2 || FF.some((FF => "number" != typeof FF))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new LF(FF)
      }
      static create(FF) {
        return new LF(FF)
      }
    }
    class xF extends LF {
      constructor(FF, jF) {
        super(FF), this.inserted = jF
      }
      apply(FF) {
        if (this.length != FF.length) throw new RangeError("Applying change set to a document with the wrong length");
        return VF(this, ((jF, pF, HF, oF, vF) => FF = FF.replace(HF, HF + (pF - jF), vF)), !1), FF
      }
      mapDesc(FF) {
        return EF(this, FF, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(FF) {
        let jF = this.sections.slice(),
          pF = [];
        for (let HF = 0, oF = 0; HF < jF.length; HF += 2) {
          let vF = jF[HF],
            WF = jF[HF + 1];
          if (WF >= 0) {
            jF[HF] = WF, jF[HF + 1] = vF;
            let tF = HF >> 1;
            for (; pF.length < tF;) pF.push(sF.empty);
            pF.push(vF ? FF.slice(oF, oF + vF) : sF.empty)
          }
          oF += vF
        }
        return new xF(jF, pF)
      }
      compose(FF) {
        return this.empty ? FF : FF.empty ? this : dF(this, FF, !0)
      }
      map(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return FF.empty ? this : EF(this, FF, jF, !0)
      }
      iterChanges(FF) {
        VF(this, FF, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return LF.create(this.sections)
      }
      filter(FF) {
        let jF = [],
          pF = [],
          HF = [],
          oF = new nF(this);
        FF: for (let vF = 0, WF = 0;;) {
          let tF = vF == FF.length ? 1e9 : FF[vF++];
          for (; WF < tF || WF == tF && 0 == oF.len;) {
            if (oF.done) break FF;
            let FF = Math.min(oF.len, tF - WF);
            fF(HF, FF, -1);
            let vF = -1 == oF.ins ? -1 : 0 == oF.off ? oF.ins : 0;
            fF(jF, FF, vF), vF > 0 && aF(pF, jF, oF.text), oF.forward(FF), WF += FF
          }
          let KF = FF[vF++];
          for (; WF < KF;) {
            if (oF.done) break FF;
            let FF = Math.min(oF.len, KF - WF);
            fF(jF, FF, -1), fF(HF, FF, -1 == oF.ins ? -1 : 0 == oF.off ? oF.ins : 0), oF.forward(FF), WF += FF
          }
        }
        return {
          changes: new xF(jF, pF),
          filtered: LF.create(HF)
        }
      }
      toJSON() {
        let FF = [];
        for (let jF = 0; jF < this.sections.length; jF += 2) {
          let pF = this.sections[jF],
            HF = this.sections[jF + 1];
          HF < 0 ? FF.push(pF) : 0 == HF ? FF.push([pF]) : FF.push([pF].concat(this.inserted[jF >> 1].toJSON()))
        }
        return FF
      }
      static of (FF, jF, pF) {
        let HF = [],
          oF = [],
          vF = 0,
          WF = null;

        function tF() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !HF.length) return;
          vF < jF && fF(HF, jF - vF, -1);
          let FF = new xF(HF, oF);
          WF = WF ? WF.compose(FF.map(WF)) : FF, HF = [], oF = [], vF = 0
        }
        return function FF(KF) {
          if (Array.isArray(KF))
            for (let jF of KF) FF(jF);
          else if (KF instanceof xF) {
            if (KF.length != jF) throw new RangeError(`Mismatched change set length (got ${KF.length}, expected ${jF})`);
            tF(), WF = WF ? WF.compose(KF.map(WF)) : KF
          } else {
            let {
              from: FF,
              to: WF = FF,
              insert: zF
            } = KF;
            if (FF > WF || FF < 0 || WF > jF) throw new RangeError(`Invalid change range ${FF} to ${WF} (in doc of length ${jF})`);
            let CF = zF ? "string" == typeof zF ? sF.of(zF.split(pF || MF)) : zF : sF.empty,
              qF = CF.length;
            if (FF == WF && 0 == qF) return;
            FF < vF && tF(), FF > vF && fF(HF, FF - vF, -1), fF(HF, WF - FF, qF), aF(oF, HF, CF), vF = WF
          }
        }(FF), tF(!WF), WF
      }
      static empty(FF) {
        return new xF(FF ? [FF, -1] : [], [])
      }
      static fromJSON(FF) {
        if (!Array.isArray(FF)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let jF = [],
          pF = [];
        for (let HF = 0; HF < FF.length; HF++) {
          let oF = FF[HF];
          if ("number" == typeof oF) jF.push(oF, -1);
          else {
            if (!Array.isArray(oF) || "number" != typeof oF[0] || oF.some(((FF, jF) => jF && "string" != typeof FF))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == oF.length) jF.push(oF[0], 0);
            else {
              for (; pF.length < HF;) pF.push(sF.empty);
              pF[HF] = sF.of(oF.slice(1)), jF.push(oF[0], pF[HF].length)
            }
          }
        }
        return new xF(jF, pF)
      }
      static createSet(FF, jF) {
        return new xF(FF, jF)
      }
    }

    function fF(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == jF && pF <= 0) return;
      let oF = FF.length - 2;
      oF >= 0 && pF <= 0 && pF == FF[oF + 1] ? FF[oF] += jF : oF >= 0 && 0 == jF && 0 == FF[oF] ? FF[oF + 1] += pF : HF ? (FF[oF] += jF, FF[oF + 1] += pF) : FF.push(jF, pF)
    }

    function aF(FF, jF, pF) {
      if (0 == pF.length) return;
      let HF = jF.length - 2 >> 1;
      if (HF < FF.length) FF[FF.length - 1] = FF[FF.length - 1].append(pF);
      else {
        for (; FF.length < HF;) FF.push(sF.empty);
        FF.push(pF)
      }
    }

    function VF(FF, jF, pF) {
      let HF = FF.inserted;
      for (let oF = 0, vF = 0, WF = 0; WF < FF.sections.length;) {
        let tF = FF.sections[WF++],
          KF = FF.sections[WF++];
        if (KF < 0) oF += tF, vF += tF;
        else {
          let zF = oF,
            CF = vF,
            qF = sF.empty;
          for (; zF += tF, CF += KF, KF && HF && (qF = qF.append(HF[WF - 2 >> 1])), !(pF || WF == FF.sections.length || FF.sections[WF + 1] < 0);) tF = FF.sections[WF++], KF = FF.sections[WF++];
          jF(oF, zF, vF, CF, qF), oF = zF, vF = CF
        }
      }
    }

    function EF(FF, jF, pF) {
      let HF = [],
        oF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        vF = new nF(FF),
        WF = new nF(jF),
        tF = 0;
      for (let KF = -1;;) {
        if (++tF > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (vF.done && WF.len || WF.done && vF.len) throw new Error("Mismatched change set lengths");
        if (-1 == vF.ins && -1 == WF.ins) {
          let FF = Math.min(vF.len, WF.len);
          fF(HF, FF, -1), vF.forward(FF), WF.forward(FF)
        } else if (WF.ins >= 0 && (vF.ins < 0 || KF == vF.i || 0 == vF.off && (WF.len < vF.len || WF.len == vF.len && !pF))) {
          let FF = WF.len;
          for (fF(HF, WF.ins, -1); FF;) {
            if (++tF > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let jF = Math.min(vF.len, FF);
            vF.ins >= 0 && KF < vF.i && vF.len <= jF && (fF(HF, 0, vF.ins), oF && aF(oF, HF, vF.text), KF = vF.i), vF.forward(jF), FF -= jF
          }
          WF.next()
        } else {
          if (!(vF.ins >= 0)) {
            if (vF.done && WF.done) return oF ? xF.createSet(HF, oF) : LF.create(HF);
            throw new Error("Mismatched change set lengths")
          } {
            let FF = 0,
              jF = vF.len;
            for (; jF;) {
              if (++tF > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == WF.ins) {
                let pF = Math.min(jF, WF.len);
                FF += pF, jF -= pF, WF.forward(pF)
              } else {
                if (!(0 == WF.ins && WF.len < jF)) break;
                jF -= WF.len, WF.next()
              }
            }
            fF(HF, FF, KF < vF.i ? vF.ins : 0), oF && KF < vF.i && aF(oF, HF, vF.text), KF = vF.i, vF.forward(vF.len - jF)
          }
        }
      }
    }

    function dF(FF, jF) {
      let pF = [],
        HF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        oF = new nF(FF),
        vF = new nF(jF),
        WF = 0;
      for (let tF = !1;;) {
        if (++WF > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (oF.done && vF.done) return HF ? xF.createSet(pF, HF) : LF.create(pF);
        if (0 == oF.ins) fF(pF, oF.len, 0, tF), oF.next();
        else if (0 != vF.len || vF.done) {
          if (oF.done || vF.done) throw new Error("Mismatched change set lengths");
          {
            let FF = Math.min(oF.len2, vF.len),
              jF = pF.length;
            if (-1 == oF.ins) {
              let jF = -1 == vF.ins ? -1 : vF.off ? 0 : vF.ins;
              fF(pF, FF, jF, tF), HF && jF && aF(HF, pF, vF.text)
            } else - 1 == vF.ins ? (fF(pF, oF.off ? 0 : oF.len, FF, tF), HF && aF(HF, pF, oF.textBit(FF))) : (fF(pF, oF.off ? 0 : oF.len, vF.off ? 0 : vF.ins, tF), HF && !vF.off && aF(HF, pF, vF.text));
            tF = (oF.ins > FF || vF.ins >= 0 && vF.len > FF) && (tF || pF.length > jF), oF.forward2(FF), vF.forward(FF)
          }
        } else fF(pF, 0, vF.ins, tF), HF && aF(HF, pF, vF.text), vF.next()
      }
    }
    class nF {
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
        } = this.set, jF = this.i - 2 >> 1;
        return jF >= FF.length ? sF.empty : FF[jF]
      }
      textBit(FF) {
        let {
          inserted: jF
        } = this.set, pF = this.i - 2 >> 1;
        return pF >= jF.length && !FF ? sF.empty : jF[pF].slice(this.off, null == FF ? void 0 : this.off + FF)
      }
      forward(FF) {
        FF == this.len ? this.next() : (this.len -= FF, this.off += FF)
      }
      forward2(FF) {
        -1 == this.ins ? this.forward(FF) : FF == this.ins ? this.next() : (this.ins -= FF, this.off += FF)
      }
    }
    class BF {
      constructor(FF, jF, pF) {
        this.from = FF, this.to = jF, this.flags = pF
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
        let jF, pF, HF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? jF = pF = FF.mapPos(this.from, HF) : (jF = FF.mapPos(this.from, 1), pF = FF.mapPos(this.to, -1)), jF == this.from && pF == this.to ? this : new BF(jF, pF, this.flags)
      }
      extend(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF,
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (FF <= this.anchor && jF >= this.anchor) return AF.range(FF, jF, void 0, void 0, pF);
        let HF = Math.abs(FF - this.anchor) > Math.abs(jF - this.anchor) ? FF : jF;
        return AF.range(this.anchor, HF, void 0, void 0, pF)
      }
      eq(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == FF.anchor && this.head == FF.head && this.goalColumn == FF.goalColumn && (!jF || !this.empty || this.assoc == FF.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(FF) {
        if (!FF || "number" != typeof FF.anchor || "number" != typeof FF.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return AF.range(FF.anchor, FF.head)
      }
      static create(FF, jF, pF) {
        return new BF(FF, jF, pF)
      }
    }
    class AF {
      constructor(FF, jF) {
        this.TZ = FF, this.mainIndex = jF
      }
      map(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return FF.empty ? this : AF.create(this.TZ.map((pF => pF.map(FF, jF))), this.mainIndex)
      }
      eq(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.TZ.length != FF.TZ.length || this.mainIndex != FF.mainIndex) return !1;
        for (let pF = 0; pF < this.TZ.length; pF++)
          if (!this.TZ[pF].eq(FF.TZ[pF], jF)) return !1;
        return !0
      }
      get main() {
        return this.TZ[this.mainIndex]
      }
      asSingle() {
        return 1 == this.TZ.length ? this : new AF([this.main], 0)
      }
      addRange(FF) {
        let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return AF.create([FF].concat(this.TZ), jF ? 0 : this.mainIndex + 1)
      }
      replaceRange(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          pF = this.TZ.slice();
        return pF[jF] = FF, AF.create(pF, this.mainIndex)
      }
      toJSON() {
        return {
          TZ: this.TZ.map((FF => FF.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(FF) {
        if (!FF || !Array.isArray(FF.TZ) || "number" != typeof FF.main || FF.main >= FF.TZ.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new AF(FF.TZ.map((FF => BF.fromJSON(FF))), FF.main)
      }
      static single(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF;
        return new AF([AF.range(FF, jF)], 0)
      }
      static create(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == FF.length) throw new RangeError("A selection needs at least one range");
        for (let pF = 0, HF = 0; HF < FF.length; HF++) {
          let oF = FF[HF];
          if (oF.empty ? oF.from <= pF : oF.from < pF) return AF.normalized(FF.slice(), jF);
          pF = oF.to
        }
        return new AF(FF, jF)
      }
      static cursor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          pF = arguments.length > 2 ? arguments[2] : void 0,
          HF = arguments.length > 3 ? arguments[3] : void 0;
        return BF.create(FF, FF, (0 == jF ? 0 : jF < 0 ? 8 : 16) | (null == pF ? 7 : Math.min(6, pF)) | (null !== HF && void 0 !== HF ? HF : 16777215) << 6)
      }
      static range(FF, jF, pF, HF, oF) {
        let vF = (null !== pF && void 0 !== pF ? pF : 16777215) << 6 | (null == HF ? 7 : Math.min(6, HF));
        return oF || FF == jF || (oF = jF < FF ? 1 : -1), jF < FF ? BF.create(jF, FF, 48 | vF) : BF.create(FF, jF, (oF ? oF < 0 ? 8 : 16 : 0) | vF)
      }
      static normalized(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          pF = FF[jF];
        FF.sort(((FF, jF) => FF.from - jF.from)), jF = FF.indexOf(pF);
        for (let HF = 1; HF < FF.length; HF++) {
          let pF = FF[HF],
            oF = FF[HF - 1];
          if (pF.empty ? pF.from <= oF.to : pF.from < oF.to) {
            let vF = oF.from,
              WF = Math.max(pF.to, oF.to);
            HF <= jF && jF--, FF.splice(--HF, 2, pF.anchor > pF.head ? AF.range(WF, vF) : AF.range(vF, WF))
          }
        }
        return new AF(FF, jF)
      }
    }

    function UF(FF, jF) {
      for (let pF of FF.TZ)
        if (pF.to > jF) throw new RangeError("Selection points outside of document")
    }
    let eF = 0;
    class GF {
      constructor(FF, jF, pF, HF, oF) {
        this.combine = FF, this.compareInput = jF, this.compare = pF, this.isStatic = HF, this.id = eF++, this.default = FF([]), this.extensions = "function" == typeof oF ? oF(this) : oF
      }
      get reader() {
        return this
      }
      static define() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new GF(FF.combine || (FF => FF), FF.compareInput || ((FF, jF) => FF === jF), FF.compare || (FF.combine ? (FF, jF) => FF === jF : SF), !!FF.static, FF.enables)
      }
      of(FF) {
        return new wF([], this, 0, FF)
      }
      compute(FF, jF) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new wF(FF, this, 1, jF)
      }
      computeN(FF, jF) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new wF(FF, this, 2, jF)
      }
      from(FF, jF) {
        return jF || (jF = FF => FF), this.compute([FF], (pF => jF(pF.field(FF))))
      }
    }

    function SF(FF, jF) {
      return FF == jF || FF.length == jF.length && FF.every(((FF, pF) => FF === jF[pF]))
    }
    class wF {
      constructor(FF, jF, pF, HF) {
        this.dependencies = FF, this.facet = jF, this.type = pF, this.value = HF, this.id = eF++
      }
      dynamicSlot(FF) {
        var jF;
        let pF = this.value,
          HF = this.facet.compareInput,
          oF = this.id,
          vF = FF[oF] >> 1,
          WF = 2 == this.type,
          tF = !1,
          KF = !1,
          zF = [];
        for (let CF of this.dependencies) "doc" == CF ? tF = !0 : "selection" == CF ? KF = !0 : 0 == (1 & (null !== (jF = FF[CF.id]) && void 0 !== jF ? jF : 1)) && zF.push(FF[CF.id]);
        return {
          create: FF => (FF.values[vF] = pF(FF), 1),
          update(FF, jF) {
            if (tF && jF.docChanged || KF && (jF.docChanged || jF.selection) || uF(FF, zF)) {
              let jF = pF(FF);
              if (WF ? !cF(jF, FF.values[vF], HF) : !HF(jF, FF.values[vF])) return FF.values[vF] = jF, 1
            }
            return 0
          },
          reconfigure: (FF, jF) => {
            let tF, KF = jF.config.address[oF];
            if (null != KF) {
              let oF = Cj(jF, KF);
              if (this.dependencies.every((pF => pF instanceof GF ? jF.facet(pF) === FF.facet(pF) : !(pF instanceof PF) || jF.field(pF, !1) == FF.field(pF, !1))) || (WF ? cF(tF = pF(FF), oF, HF) : HF(tF = pF(FF), oF))) return FF.values[vF] = oF, 0
            } else tF = pF(FF);
            return FF.values[vF] = tF, 1
          }
        }
      }
    }

    function cF(FF, jF, pF) {
      if (FF.length != jF.length) return !1;
      for (let HF = 0; HF < FF.length; HF++)
        if (!pF(FF[HF], jF[HF])) return !1;
      return !0
    }

    function uF(FF, jF) {
      let pF = !1;
      for (let HF of jF) 1 & zj(FF, HF) && (pF = !0);
      return pF
    }

    function rF(FF, jF, pF) {
      let HF = pF.map((jF => FF[jF.id])),
        oF = pF.map((FF => FF.type)),
        vF = HF.filter((FF => !(1 & FF))),
        WF = FF[jF.id] >> 1;

      function tF(FF) {
        let pF = [];
        for (let jF = 0; jF < HF.length; jF++) {
          let vF = Cj(FF, HF[jF]);
          if (2 == oF[jF])
            for (let FF of vF) pF.push(FF);
          else pF.push(vF)
        }
        return jF.combine(pF)
      }
      return {
        create(FF) {
          for (let jF of HF) zj(FF, jF);
          return FF.values[WF] = tF(FF), 1
        },
        update(FF, pF) {
          if (!uF(FF, vF)) return 0;
          let HF = tF(FF);
          return jF.compare(HF, FF.values[WF]) ? 0 : (FF.values[WF] = HF, 1)
        },
        reconfigure(FF, oF) {
          let vF = uF(FF, HF),
            KF = oF.config.facets[jF.id],
            zF = oF.facet(jF);
          if (KF && !vF && SF(pF, KF)) return FF.values[WF] = zF, 0;
          let CF = tF(FF);
          return jF.compare(CF, zF) ? (FF.values[WF] = zF, 0) : (FF.values[WF] = CF, 1)
        }
      }
    }
    const kF = GF.define({
      static: !0
    });
    class PF {
      constructor(FF, jF, pF, HF, oF) {
        this.id = FF, this.createF = jF, this.updateF = pF, this.compareF = HF, this.spec = oF, this.provides = void 0
      }
      static define(FF) {
        let jF = new PF(eF++, FF.create, FF.update, FF.compare || ((FF, jF) => FF === jF), FF);
        return FF.provide && (jF.provides = FF.provide(jF)), jF
      }
      create(FF) {
        let jF = FF.facet(kF).find((FF => FF.field == this));
        return ((null === jF || void 0 === jF ? void 0 : jF.create) || this.createF)(FF)
      }
      slot(FF) {
        let jF = FF[this.id] >> 1;
        return {
          create: FF => (FF.values[jF] = this.create(FF), 1),
          update: (FF, pF) => {
            let HF = FF.values[jF],
              oF = this.updateF(HF, pF);
            return this.compareF(HF, oF) ? 0 : (FF.values[jF] = oF, 1)
          },
          reconfigure: (FF, pF) => {
            let HF, oF = FF.facet(kF),
              vF = pF.facet(kF);
            return (HF = oF.find((FF => FF.field == this))) && HF != vF.find((FF => FF.field == this)) ? (FF.values[jF] = HF.create(FF), 1) : null != pF.config.address[this.id] ? (FF.values[jF] = pF.field(this), 0) : (FF.values[jF] = this.create(FF), 1)
          }
        }
      }
      init(FF) {
        return [this, kF.of({
          field: this,
          create: FF
        })]
      }
      get extension() {
        return this
      }
    }
    const NF = 4,
      Fj = 3,
      jj = 2,
      pj = 1;

    function Hj(FF) {
      return jF => new vj(jF, FF)
    }
    const oj = {
      highest: Hj(0),
      high: Hj(pj),
      default: Hj(jj),
      low: Hj(Fj),
      lowest: Hj(NF)
    };
    class vj {
      constructor(FF, jF) {
        this.inner = FF, this.prec = jF
      }
    }
    class Wj {
      of(FF) {
        return new tj(this, FF)
      }
      reconfigure(FF) {
        return Wj.reconfigure.of({
          compartment: this,
          extension: FF
        })
      }
      get(FF) {
        return FF.config.compartments.get(this)
      }
    }
    class tj {
      constructor(FF, jF) {
        this.compartment = FF, this.inner = jF
      }
    }
    class Kj {
      constructor(FF, jF, pF, HF, oF, vF) {
        for (this.base = FF, this.compartments = jF, this.dynamicSlots = pF, this.address = HF, this.staticValues = oF, this.facets = vF, this.statusTemplate = []; this.statusTemplate.length < pF.length;) this.statusTemplate.push(0)
      }
      staticFacet(FF) {
        let jF = this.address[FF.id];
        return null == jF ? FF.default : this.staticValues[jF >> 1]
      }
      static resolve(FF, jF, pF) {
        let HF = [],
          oF = Object.create(null),
          vF = new Map;
        for (let qF of function(FF, jF, pF) {
            let HF = [
                [],
                [],
                [],
                [],
                []
              ],
              oF = new Map;

            function vF(FF, WF) {
              let tF = oF.get(FF);
              if (null != tF) {
                if (tF <= WF) return;
                let jF = HF[tF].indexOf(FF);
                jF > -1 && HF[tF].splice(jF, 1), FF instanceof tj && pF.delete(FF.compartment)
              }
              if (oF.set(FF, WF), Array.isArray(FF))
                for (let jF of FF) vF(jF, WF);
              else if (FF instanceof tj) {
                if (pF.has(FF.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let HF = jF.get(FF.compartment) || FF.inner;
                pF.set(FF.compartment, HF), vF(HF, WF)
              } else if (FF instanceof vj) vF(FF.inner, FF.prec);
              else if (FF instanceof PF) HF[WF].push(FF), FF.provides && vF(FF.provides, WF);
              else if (FF instanceof wF) HF[WF].push(FF), FF.facet.extensions && vF(FF.facet.extensions, jj);
              else {
                let jF = FF.extension;
                if (!jF) throw new Error(`Unrecognized extension value in extension set (${FF}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                vF(jF, WF)
              }
            }
            return vF(FF, jj), HF.reduce(((FF, jF) => FF.concat(jF)))
          }(FF, jF, vF)) qF instanceof PF ? HF.push(qF) : (oF[qF.facet.id] || (oF[qF.facet.id] = [])).push(qF);
        let WF = Object.create(null),
          tF = [],
          KF = [];
        for (let qF of HF) WF[qF.id] = KF.length << 1, KF.push((FF => qF.slot(FF)));
        let zF = null === pF || void 0 === pF ? void 0 : pF.config.facets;
        for (let qF in oF) {
          let FF = oF[qF],
            jF = FF[0].facet,
            HF = zF && zF[qF] || [];
          if (FF.every((FF => 0 == FF.type)))
            if (WF[jF.id] = tF.length << 1 | 1, SF(HF, FF)) tF.push(pF.facet(jF));
            else {
              let HF = jF.combine(FF.map((FF => FF.value)));
              tF.push(pF && jF.compare(HF, pF.facet(jF)) ? pF.facet(jF) : HF)
            }
          else {
            for (let jF of FF) 0 == jF.type ? (WF[jF.id] = tF.length << 1 | 1, tF.push(jF.value)) : (WF[jF.id] = KF.length << 1, KF.push((FF => jF.dynamicSlot(FF))));
            WF[jF.id] = KF.length << 1, KF.push((pF => rF(pF, jF, FF)))
          }
        }
        let CF = KF.map((FF => FF(WF)));
        return new Kj(FF, vF, CF, WF, tF, oF)
      }
    }

    function zj(FF, jF) {
      if (1 & jF) return 2;
      let pF = jF >> 1,
        HF = FF.status[pF];
      if (4 == HF) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & HF) return HF;
      FF.status[pF] = 4;
      let oF = FF.computeSlot(FF, FF.config.dynamicSlots[pF]);
      return FF.status[pF] = 2 | oF
    }

    function Cj(FF, jF) {
      return 1 & jF ? FF.config.staticValues[jF >> 1] : FF.values[jF >> 1]
    }
    const qj = GF.define(),
      gj = GF.define({
        combine: FF => FF.some((FF => FF)),
        static: !0
      }),
      ij = GF.define({
        combine: FF => FF.length ? FF[0] : void 0,
        static: !0
      }),
      lj = GF.define(),
      sj = GF.define(),
      Zj = GF.define(),
      yj = GF.define({
        combine: FF => !!FF.length && FF[0]
      });
    class Jj {
      constructor(FF, jF) {
        this.type = FF, this.value = jF
      }
      static define() {
        return new Rj
      }
    }
    class Rj {
      of(FF) {
        return new Jj(this, FF)
      }
    }
    class Dj {
      constructor(FF) {
        this.map = FF
      }
      of(FF) {
        return new hj(this, FF)
      }
    }
    class hj {
      constructor(FF, jF) {
        this.type = FF, this.value = jF
      }
      map(FF) {
        let jF = this.type.map(this.value, FF);
        return void 0 === jF ? void 0 : jF == this.value ? this : new hj(this.type, jF)
      }
      is(FF) {
        return this.type == FF
      }
      static define() {
        return new Dj((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (FF => FF))
      }
      static mapEffects(FF, jF) {
        if (!FF.length) return FF;
        let pF = [];
        for (let HF of FF) {
          let FF = HF.map(jF);
          FF && pF.push(FF)
        }
        return pF
      }
    }
    hj.reconfigure = hj.define(), hj.appendConfig = hj.define();
    class bj {
      constructor(FF, jF, pF, HF, oF, vF) {
        this.startState = FF, this.changes = jF, this.selection = pF, this.effects = HF, this.annotations = oF, this.scrollIntoView = vF, this._doc = null, this._state = null, pF && UF(pF, jF.newLength), oF.some((FF => FF.type == bj.time)) || (this.annotations = oF.concat(bj.time.of(Date.now())))
      }
      static create(FF, jF, pF, HF, oF, vF) {
        return new bj(FF, jF, pF, HF, oF, vF)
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
        for (let jF of this.annotations)
          if (jF.type == FF) return jF.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(FF) {
        let jF = this.annotation(bj.userEvent);
        return !(!jF || !(jF == FF || jF.length > FF.length && jF.slice(0, FF.length) == FF && "." == jF[FF.length]))
      }
    }

    function Oj(FF, jF) {
      let pF = [];
      for (let HF = 0, oF = 0;;) {
        let vF, WF;
        if (HF < FF.length && (oF == jF.length || jF[oF] >= FF[HF])) vF = FF[HF++], WF = FF[HF++];
        else {
          if (!(oF < jF.length)) return pF;
          vF = jF[oF++], WF = jF[oF++]
        }!pF.length || pF[pF.length - 1] < vF ? pF.push(vF, WF) : pF[pF.length - 1] < WF && (pF[pF.length - 1] = WF)
      }
    }

    function Yj(FF, jF, pF) {
      var HF;
      let oF, vF, WF;
      return pF ? (oF = jF.changes, vF = xF.empty(jF.changes.length), WF = FF.changes.compose(jF.changes)) : (oF = jF.changes.map(FF.changes), vF = FF.changes.mapDesc(jF.changes, !0), WF = FF.changes.compose(oF)), {
        changes: WF,
        selection: jF.selection ? jF.selection.map(vF) : null === (HF = FF.selection) || void 0 === HF ? void 0 : HF.map(oF),
        effects: hj.mapEffects(FF.effects, oF).concat(hj.mapEffects(jF.effects, vF)),
        annotations: FF.annotations.length ? FF.annotations.concat(jF.annotations) : jF.annotations,
        scrollIntoView: FF.scrollIntoView || jF.scrollIntoView
      }
    }

    function Xj(FF, jF, pF) {
      let HF = jF.selection,
        oF = Ij(jF.annotations);
      return jF.userEvent && (oF = oF.concat(bj.userEvent.of(jF.userEvent))), {
        changes: jF.changes instanceof xF ? jF.changes : xF.of(jF.changes || [], pF, FF.facet(ij)),
        selection: HF && (HF instanceof AF ? HF : AF.single(HF.anchor, HF.head)),
        effects: Ij(jF.effects),
        annotations: oF,
        scrollIntoView: !!jF.scrollIntoView
      }
    }

    function Qj(FF, jF, pF) {
      let HF = Xj(FF, jF.length ? jF[0] : {}, FF.doc.length);
      jF.length && !1 === jF[0].filter && (pF = !1);
      for (let vF = 1; vF < jF.length; vF++) {
        !1 === jF[vF].filter && (pF = !1);
        let oF = !!jF[vF].sequential;
        HF = Yj(HF, Xj(FF, jF[vF], oF ? HF.changes.newLength : FF.doc.length), oF)
      }
      let oF = bj.create(FF, HF.changes, HF.selection, HF.effects, HF.annotations, HF.scrollIntoView);
      return function(FF) {
        let jF = FF.startState,
          pF = jF.facet(Zj),
          HF = FF;
        for (let oF = pF.length - 1; oF >= 0; oF--) {
          let vF = pF[oF](FF);
          vF && Object.keys(vF).length && (HF = Yj(HF, Xj(jF, vF, FF.changes.newLength), !0))
        }
        return HF == FF ? FF : bj.create(jF, FF.changes, FF.selection, HF.effects, HF.annotations, HF.scrollIntoView)
      }(pF ? function(FF) {
        let jF = FF.startState,
          pF = !0;
        for (let oF of jF.facet(lj)) {
          let jF = oF(FF);
          if (!1 === jF) {
            pF = !1;
            break
          }
          Array.isArray(jF) && (pF = !0 === pF ? jF : Oj(pF, jF))
        }
        if (!0 !== pF) {
          let HF, oF;
          if (!1 === pF) oF = FF.changes.invertedDesc, HF = xF.empty(jF.doc.length);
          else {
            let jF = FF.changes.filter(pF);
            HF = jF.changes, oF = jF.filtered.mapDesc(jF.changes).invertedDesc
          }
          FF = bj.create(jF, HF, FF.selection && FF.selection.map(oF), hj.mapEffects(FF.effects, oF), FF.annotations, FF.scrollIntoView)
        }
        let HF = jF.facet(sj);
        for (let oF = HF.length - 1; oF >= 0; oF--) {
          let pF = HF[oF](FF);
          FF = pF instanceof bj ? pF : Array.isArray(pF) && 1 == pF.length && pF[0] instanceof bj ? pF[0] : Qj(jF, Ij(pF), !1)
        }
        return FF
      }(oF) : oF)
    }
    bj.time = Jj.define(), bj.userEvent = Jj.define(), bj.addToHistory = Jj.define(), bj.remote = Jj.define();
    const mj = [];

    function Ij(FF) {
      return null == FF ? mj : Array.isArray(FF) ? FF : [FF]
    }
    var Mj = function(FF) {
      return FF[FF.Word = 0] = "Word", FF[FF.Space = 1] = "Space", FF[FF.Other = 2] = "Other", FF
    }(Mj || (Mj = {}));
    const Tj = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let Lj;
    try {
      Lj = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (pp) {}

    function xj(FF) {
      return jF => {
        if (!/\S/.test(jF)) return Mj.Space;
        if (function(FF) {
            if (Lj) return Lj.test(FF);
            for (let jF = 0; jF < FF.length; jF++) {
              let pF = FF[jF];
              if (/\w/.test(pF) || pF > "\x80" && (pF.toUpperCase() != pF.toLowerCase() || Tj.test(pF))) return !0
            }
            return !1
          }(jF)) return Mj.Word;
        for (let pF = 0; pF < FF.length; pF++)
          if (jF.indexOf(FF[pF]) > -1) return Mj.Word;
        return Mj.Other
      }
    }
    class fj {
      constructor(FF, jF, pF, HF, oF, vF) {
        this.config = FF, this.doc = jF, this.selection = pF, this.values = HF, this.status = FF.statusTemplate.slice(), this.computeSlot = oF, vF && (vF._state = this);
        for (let WF = 0; WF < this.config.dynamicSlots.length; WF++) zj(this, WF << 1);
        this.computeSlot = null
      }
      field(FF) {
        let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          pF = this.config.address[FF.id];
        if (null != pF) return zj(this, pF), Cj(this, pF);
        if (jF) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
        return Qj(this, jF, !0)
      }
      applyTransaction(FF) {
        let jF, pF = this.config,
          {
            base: HF,
            compartments: oF
          } = pF;
        for (let WF of FF.effects) WF.is(Wj.reconfigure) ? (pF && (oF = new Map, pF.compartments.forEach(((FF, jF) => oF.set(jF, FF))), pF = null), oF.set(WF.value.compartment, WF.value.extension)) : WF.is(hj.reconfigure) ? (pF = null, HF = WF.value) : WF.is(hj.appendConfig) && (pF = null, HF = Ij(HF).concat(WF.value));
        if (pF) jF = FF.startState.values.slice();
        else {
          pF = Kj.resolve(HF, oF, this), jF = new fj(pF, this.doc, this.selection, pF.dynamicSlots.map((() => null)), ((FF, jF) => jF.reconfigure(FF, this)), null).values
        }
        let vF = FF.startState.facet(gj) ? FF.newSelection : FF.newSelection.asSingle();
        new fj(pF, FF.newDoc, vF, jF, ((jF, pF) => pF.update(jF, FF)), FF)
      }
      replaceSelection(FF) {
        return "string" == typeof FF && (FF = this.toText(FF)), this.changeByRange((jF => ({
          changes: {
            from: jF.from,
            to: jF.to,
            insert: FF
          },
          range: AF.cursor(jF.from + FF.length)
        })))
      }
      changeByRange(FF) {
        let jF = this.selection,
          pF = FF(jF.TZ[0]),
          HF = this.changes(pF.changes),
          oF = [pF.range],
          vF = Ij(pF.effects);
        for (let WF = 1; WF < jF.TZ.length; WF++) {
          let pF = FF(jF.TZ[WF]),
            tF = this.changes(pF.changes),
            KF = tF.map(HF);
          for (let FF = 0; FF < WF; FF++) oF[FF] = oF[FF].map(KF);
          let zF = HF.mapDesc(tF, !0);
          oF.push(pF.range.map(zF)), HF = HF.compose(KF), vF = hj.mapEffects(vF, KF).concat(hj.mapEffects(Ij(pF.effects), zF))
        }
        return {
          changes: HF,
          selection: AF.create(oF, jF.mainIndex),
          effects: vF
        }
      }
      changes() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return FF instanceof xF ? FF : xF.of(FF, this.doc.length, this.facet(fj.lineSeparator))
      }
      toText(FF) {
        return sF.of(FF.split(this.facet(fj.lineSeparator) || MF))
      }
      sliceDoc() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(FF, jF, this.lineBreak)
      }
      facet(FF) {
        let jF = this.config.address[FF.id];
        return null == jF ? FF.default : (zj(this, jF), Cj(this, jF))
      }
      toJSON(FF) {
        let jF = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (FF)
          for (let pF in FF) {
            let HF = FF[pF];
            HF instanceof PF && null != this.config.address[HF.id] && (jF[pF] = HF.spec.toJSON(this.field(FF[pF]), this))
          }
        return jF
      }
      static fromJSON(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          pF = arguments.length > 2 ? arguments[2] : void 0;
        if (!FF || "string" != typeof FF.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let HF = [];
        if (pF)
          for (let oF in pF)
            if (Object.prototype.hasOwnProperty.call(FF, oF)) {
              let jF = pF[oF],
                vF = FF[oF];
              HF.push(jF.init((FF => jF.spec.fromJSON(vF, FF))))
            } return fj.create({
          doc: FF.doc,
          selection: AF.fromJSON(FF.selection),
          extensions: jF.extensions ? HF.concat([jF.extensions]) : HF
        })
      }
      static create() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          jF = Kj.resolve(FF.extensions || [], new Map),
          pF = FF.doc instanceof sF ? FF.doc : sF.of((FF.doc || "").split(jF.staticFacet(fj.lineSeparator) || MF)),
          HF = FF.selection ? FF.selection instanceof AF ? FF.selection : AF.single(FF.selection.anchor, FF.selection.head) : AF.single(0);
        return UF(HF, pF.length), jF.staticFacet(gj) || (HF = HF.asSingle()), new fj(jF, pF, HF, jF.dynamicSlots.map((() => null)), ((FF, jF) => jF.create(FF)), null)
      }
      get tabSize() {
        return this.facet(fj.tabSize)
      }
      get lineBreak() {
        return this.facet(fj.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(yj)
      }
      phrase(FF) {
        for (var jF = arguments.length, pF = new Array(jF > 1 ? jF - 1 : 0), HF = 1; HF < jF; HF++) pF[HF - 1] = arguments[HF];
        for (let oF of this.facet(fj.phrases))
          if (Object.prototype.hasOwnProperty.call(oF, FF)) {
            FF = oF[FF];
            break
          } return pF.length && (FF = FF.replace(/\$(\$|\d*)/g, ((FF, jF) => {
          if ("$" == jF) return "$";
          let HF = +(jF || 1);
          return !HF || HF > pF.length ? FF : pF[HF - 1]
        }))), FF
      }
      languageDataAt(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          HF = [];
        for (let oF of this.facet(qj))
          for (let vF of oF(this, jF, pF)) Object.prototype.hasOwnProperty.call(vF, FF) && HF.push(vF[FF]);
        return HF
      }
      charCategorizer(FF) {
        let jF = this.languageDataAt("wordChars", FF);
        return xj(jF.length ? jF[0] : "")
      }
      wordAt(FF) {
        let {
          text: jF,
          from: pF,
          length: HF
        } = this.doc.lineAt(FF), oF = this.charCategorizer(FF), vF = FF - pF, WF = FF - pF;
        for (; vF > 0;) {
          let FF = XF(jF, vF, !1);
          if (oF(jF.slice(FF, vF)) != Mj.Word) break;
          vF = FF
        }
        for (; WF < HF;) {
          let FF = XF(jF, WF);
          if (oF(jF.slice(WF, FF)) != Mj.Word) break;
          WF = FF
        }
        return vF == WF ? null : AF.range(vF + pF, WF + pF)
      }
    }

    function aj(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        HF = {};
      for (let oF of FF)
        for (let FF of Object.keys(oF)) {
          let jF = oF[FF],
            vF = HF[FF];
          if (void 0 === vF) HF[FF] = jF;
          else if (vF === jF || void 0 === jF);
          else {
            if (!Object.hasOwnProperty.call(pF, FF)) throw new Error("Config merge conflict for field " + FF);
            HF[FF] = pF[FF](vF, jF)
          }
        }
      for (let oF in jF) void 0 === HF[oF] && (HF[oF] = jF[oF]);
      return HF
    }
    fj.allowMultipleSelections = gj, fj.tabSize = GF.define({
      combine: FF => FF.length ? FF[0] : 4
    }), fj.lineSeparator = ij, fj.readOnly = yj, fj.phrases = GF.define({
      compare(FF, jF) {
        let pF = Object.keys(FF),
          HF = Object.keys(jF);
        return pF.length == HF.length && pF.every((pF => FF[pF] == jF[pF]))
      }
    }), fj.languageData = qj, fj.changeFilter = lj, fj.transactionFilter = sj, fj.transactionExtender = Zj, Wj.reconfigure = hj.define();
    class Vj {
      eq(FF) {
        return this == FF
      }
      range(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF;
        return dj.create(FF, jF, this)
      }
    }

    function Ej(FF, jF) {
      return FF == jF || FF.constructor == jF.constructor && FF.eq(jF)
    }
    Vj.prototype.startSide = Vj.prototype.endSide = 0, Vj.prototype.point = !1, Vj.prototype.mapMode = TF.TrackDel;
    class dj {
      constructor(FF, jF, pF) {
        this.from = FF, this.to = jF, this.value = pF
      }
      static create(FF, jF, pF) {
        return new dj(FF, jF, pF)
      }
    }

    function nj(FF, jF) {
      return FF.from - jF.from || FF.value.startSide - jF.value.startSide
    }
    class Bj {
      constructor(FF, jF, pF, HF) {
        this.from = FF, this.to = jF, this.value = pF, this.pKF = HF
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          oF = pF ? this.to : this.from;
        for (let vF = HF, WF = oF.length;;) {
          if (vF == WF) return vF;
          let HF = vF + WF >> 1,
            tF = oF[HF] - FF || (pF ? this.value[HF].endSide : this.value[HF].startSide) - jF;
          if (HF == vF) return tF >= 0 ? vF : WF;
          tF >= 0 ? WF = HF : vF = HF + 1
        }
      }
      between(FF, jF, pF, HF) {
        for (let oF = this.findIndex(jF, -1e9, !0), vF = this.findIndex(pF, 1e9, !1, oF); oF < vF; oF++)
          if (!1 === HF(this.from[oF] + FF, this.to[oF] + FF, this.value[oF])) return !1
      }
      map(FF, jF) {
        let pF = [],
          HF = [],
          oF = [],
          vF = -1,
          WF = -1;
        for (let tF = 0; tF < this.value.length; tF++) {
          let KF, zF, CF = this.value[tF],
            qF = this.from[tF] + FF,
            gF = this.to[tF] + FF;
          if (qF == gF) {
            let FF = jF.mapPos(qF, CF.startSide, CF.mapMode);
            if (null == FF) continue;
            if (KF = zF = FF, CF.startSide != CF.endSide && (zF = jF.mapPos(qF, CF.endSide), zF < KF)) continue
          } else if (KF = jF.mapPos(qF, CF.startSide), zF = jF.mapPos(gF, CF.endSide), KF > zF || KF == zF && CF.startSide > 0 && CF.endSide <= 0) continue;
          (zF - KF || CF.endSide - CF.startSide) < 0 || (vF < 0 && (vF = KF), CF.point && (WF = Math.max(WF, zF - KF)), pF.push(CF), HF.push(KF - vF), oF.push(zF - vF))
        }
        return {
          mapped: pF.length ? new Bj(HF, oF, pF, WF) : null,
          pos: vF
        }
      }
    }
    class Aj {
      constructor(FF, jF, pF, HF) {
        this.chunkPos = FF, this.chunk = jF, this.nextLayer = pF, this.pKF = HF
      }
      static create(FF, jF, pF, HF) {
        return new Aj(FF, jF, pF, HF)
      }
      get length() {
        let FF = this.chunk.length - 1;
        return FF < 0 ? 0 : Math.max(this.chunkEnd(FF), this.nextLayer.length)
      }
      get size() {
        if (this.hq) return 0;
        let FF = this.nextLayer.size;
        for (let jF of this.chunk) FF += jF.value.length;
        return FF
      }
      chunkEnd(FF) {
        return this.chunkPos[FF] + this.chunk[FF].length
      }
      update(FF) {
        let {
          add: jF = [],
          sort: pF = !1,
          filterFrom: HF = 0,
          filterTo: oF = this.length
        } = FF, vF = FF.filter;
        if (0 == jF.length && !vF) return this;
        if (pF && (jF = jF.slice().sort(nj)), this.hq) return jF.length ? Aj.of(jF) : this;
        let WF = new Gj(this, null, -1).goto(0),
          tF = 0,
          KF = [],
          zF = new Uj;
        for (; WF.value || tF < jF.length;)
          if (tF < jF.length && (WF.from - jF[tF].from || WF.startSide - jF[tF].value.startSide) >= 0) {
            let FF = jF[tF++];
            zF.addInner(FF.from, FF.to, FF.value) || KF.push(FF)
          } else 1 == WF.rangeIndex && WF.chunkIndex < this.chunk.length && (tF == jF.length || this.chunkEnd(WF.chunkIndex) < jF[tF].from) && (!vF || HF > this.chunkEnd(WF.chunkIndex) || oF < this.chunkPos[WF.chunkIndex]) && zF.addChunk(this.chunkPos[WF.chunkIndex], this.chunk[WF.chunkIndex]) ? WF.nextChunk() : ((!vF || HF > WF.to || oF < WF.from || vF(WF.from, WF.to, WF.value)) && (zF.addInner(WF.from, WF.to, WF.value) || KF.push(dj.create(WF.from, WF.to, WF.value))), WF.next());
        return zF.finishInner(this.nextLayer.hq && !KF.length ? Aj.empty : this.nextLayer.update({
          add: KF,
          filter: vF,
          filterFrom: HF,
          filterTo: oF
        }))
      }
      map(FF) {
        if (FF.empty || this.hq) return this;
        let jF = [],
          pF = [],
          HF = -1;
        for (let vF = 0; vF < this.chunk.length; vF++) {
          let oF = this.chunkPos[vF],
            WF = this.chunk[vF],
            tF = FF.touchesRange(oF, oF + WF.length);
          if (!1 === tF) HF = Math.max(HF, WF.pKF), jF.push(WF), pF.push(FF.mapPos(oF));
          else if (!0 === tF) {
            let {
              mapped: vF,
              pos: tF
            } = WF.map(oF, FF);
            vF && (HF = Math.max(HF, vF.pKF), jF.push(vF), pF.push(tF))
          }
        }
        let oF = this.nextLayer.map(FF);
        return 0 == jF.length ? oF : new Aj(pF, jF, oF || Aj.empty, HF)
      }
      between(FF, jF, pF) {
        if (!this.hq) {
          for (let HF = 0; HF < this.chunk.length; HF++) {
            let oF = this.chunkPos[HF],
              vF = this.chunk[HF];
            if (jF >= oF && FF <= oF + vF.length && !1 === vF.between(oF, FF - oF, jF - oF, pF)) return
          }
          this.nextLayer.between(FF, jF, pF)
        }
      }
      iter() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return Sj.from([this]).goto(FF)
      }
      get hq() {
        return this.nextLayer == this
      }
      static iter(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Sj.from(FF).goto(jF)
      }
      static compare(FF, jF, pF, HF) {
        let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          vF = FF.filter((FF => FF.pKF > 0 || !FF.hq && FF.pKF >= oF)),
          WF = jF.filter((FF => FF.pKF > 0 || !FF.hq && FF.pKF >= oF)),
          tF = ej(vF, WF, pF),
          KF = new cj(vF, tF, oF),
          zF = new cj(WF, tF, oF);
        pF.iterGaps(((FF, jF, pF) => uj(KF, FF, zF, jF, pF, HF))), pF.empty && 0 == pF.length && uj(KF, 0, zF, 0, 0, HF)
      }
      static eq(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          HF = arguments.length > 3 ? arguments[3] : void 0;
        null == HF && (HF = 999999999);
        let oF = FF.filter((FF => !FF.hq && jF.indexOf(FF) < 0)),
          vF = jF.filter((jF => !jF.hq && FF.indexOf(jF) < 0));
        if (oF.length != vF.length) return !1;
        if (!oF.length) return !0;
        let WF = ej(oF, vF),
          tF = new cj(oF, WF, 0).goto(pF),
          KF = new cj(vF, WF, 0).goto(pF);
        for (;;) {
          if (tF.to != KF.to || !rj(tF.active, KF.active) || tF.point && (!KF.point || !Ej(tF.point, KF.point))) return !1;
          if (tF.to > HF) return !0;
          tF.next(), KF.next()
        }
      }
      static spans(FF, jF, pF, HF) {
        let oF = new cj(FF, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(jF),
          vF = jF,
          WF = oF.openStart;
        for (;;) {
          let FF = Math.min(oF.to, pF);
          if (oF.point) {
            let pF = oF.activeForPoint(oF.to),
              tF = oF.pointFrom < jF ? pF.length + 1 : oF.point.startSide < 0 ? pF.length : Math.min(pF.length, WF);
            HF.point(vF, FF, oF.point, pF, tF, oF.pointRank), WF = Math.min(oF.openEnd(FF), pF.length)
          } else FF > vF && (HF.span(vF, FF, oF.active, WF), WF = oF.openEnd(FF));
          if (oF.to > pF) return WF + (oF.point && oF.to > pF ? 1 : 0);
          vF = oF.to, oF.next()
        }
      }
      static of (FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          pF = new Uj;
        for (let HF of FF instanceof dj ? [FF] : jF ? function(FF) {
            if (FF.length > 1)
              for (let jF = FF[0], pF = 1; pF < FF.length; pF++) {
                let HF = FF[pF];
                if (nj(jF, HF) > 0) return FF.slice().sort(nj);
                jF = HF
              }
            return FF
          }(FF) : FF) pF.add(HF.from, HF.to, HF.value);
        return pF.finish()
      }
      static join(FF) {
        if (!FF.length) return Aj.empty;
        let jF = FF[FF.length - 1];
        for (let pF = FF.length - 2; pF >= 0; pF--)
          for (let HF = FF[pF]; HF != Aj.empty; HF = HF.nextLayer) jF = new Aj(HF.chunkPos, HF.chunk, jF, Math.max(HF.pKF, jF.pKF));
        return jF
      }
    }
    Aj.empty = new Aj([], [], null, -1), Aj.empty.nextLayer = Aj.empty;
    class Uj {
      finishChunk(FF) {
        this.chunks.push(new Bj(this.from, this.to, this.value, this.pKF)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.pKF), this.pKF = -1, FF && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.pKF = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(FF, jF, pF) {
        this.addInner(FF, jF, pF) || (this.nextLayer || (this.nextLayer = new Uj)).add(FF, jF, pF)
      }
      addInner(FF, jF, pF) {
        let HF = FF - this.lastTo || pF.startSide - this.last.endSide;
        if (HF <= 0 && (FF - this.lastFrom || pF.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(HF < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = FF), this.from.push(FF - this.chunkStart), this.to.push(jF - this.chunkStart), this.last = pF, this.lastFrom = FF, this.lastTo = jF, this.value.push(pF), pF.point && (this.pKF = Math.max(this.pKF, jF - FF)), !0)
      }
      addChunk(FF, jF) {
        if ((FF - this.lastTo || jF.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, jF.pKF), this.chunks.push(jF), this.chunkPos.push(FF);
        let pF = jF.value.length - 1;
        return this.last = jF.value[pF], this.lastFrom = jF.from[pF] + FF, this.lastTo = jF.to[pF] + FF, !0
      }
      finish() {
        return this.finishInner(Aj.empty)
      }
      finishInner(FF) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return FF;
        let jF = Aj.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(FF) : FF, this.setMaxPoint);
        return this.from = null, jF
      }
    }

    function ej(FF, jF, pF) {
      let HF = new Map;
      for (let vF of FF)
        for (let FF = 0; FF < vF.chunk.length; FF++) vF.chunk[FF].pKF <= 0 && HF.set(vF.chunk[FF], vF.chunkPos[FF]);
      let oF = new Set;
      for (let vF of jF)
        for (let FF = 0; FF < vF.chunk.length; FF++) {
          let jF = HF.get(vF.chunk[FF]);
          null == jF || (pF ? pF.mapPos(jF) : jF) != vF.chunkPos[FF] || (null === pF || void 0 === pF ? void 0 : pF.touchesRange(jF, jF + vF.chunk[FF].length)) || oF.add(vF.chunk[FF])
        }
      return oF
    }
    class Gj {
      constructor(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = FF, this.skip = jF, this.HKF = pF, this.rank = HF
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(FF, jF, !1), this
      }
      gotoInner(FF, jF, pF) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let jF = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(jF) || this.layer.chunkEnd(this.chunkIndex) < FF || jF.pKF < this.HKF)) break;
          this.chunkIndex++, pF = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let HF = this.layer.chunk[this.chunkIndex].findIndex(FF - this.layer.chunkPos[this.chunkIndex], jF, !0);
          (!pF || this.rangeIndex < HF) && this.setRangeIndex(HF)
        }
        this.next()
      }
      forward(FF, jF) {
        (this.to - FF || this.endSide - jF) < 0 && this.gotoInner(FF, jF, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let FF = this.layer.chunkPos[this.chunkIndex],
              jF = this.layer.chunk[this.chunkIndex],
              pF = FF + jF.from[this.rangeIndex];
            if (this.from = pF, this.to = FF + jF.to[this.rangeIndex], this.value = jF.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.HKF < 0 || this.value.point && this.to - this.from >= this.HKF) break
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
    class Sj {
      constructor(FF) {
        this.heap = FF
      }
      static from(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          HF = [];
        for (let oF = 0; oF < FF.length; oF++)
          for (let vF = FF[oF]; !vF.hq; vF = vF.nextLayer) vF.pKF >= pF && HF.push(new Gj(vF, jF, pF, oF));
        return 1 == HF.length ? HF[0] : new Sj(HF)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let pF of this.heap) pF.goto(FF, jF);
        for (let pF = this.heap.length >> 1; pF >= 0; pF--) wj(this.heap, pF);
        return this.next(), this
      }
      forward(FF, jF) {
        for (let pF of this.heap) pF.forward(FF, jF);
        for (let pF = this.heap.length >> 1; pF >= 0; pF--) wj(this.heap, pF);
        (this.to - FF || this.value.endSide - jF) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let FF = this.heap[0];
          this.from = FF.from, this.to = FF.to, this.value = FF.value, this.rank = FF.rank, FF.value && FF.next(), wj(this.heap, 0)
        }
      }
    }

    function wj(FF, jF) {
      for (let pF = FF[jF];;) {
        let HF = 1 + (jF << 1);
        if (HF >= FF.length) break;
        let oF = FF[HF];
        if (HF + 1 < FF.length && oF.compare(FF[HF + 1]) >= 0 && (oF = FF[HF + 1], HF++), pF.compare(oF) < 0) break;
        FF[HF] = pF, FF[jF] = oF, jF = HF
      }
    }
    class cj {
      constructor(FF, jF, pF) {
        this.HKF = pF, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = Sj.from(FF, jF, pF)
      }
      goto(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(FF, jF), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = FF, this.endSide = jF, this.openStart = -1, this.next(), this
      }
      forward(FF, jF) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - FF || this.active[this.minActive].endSide - jF) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(FF, jF)
      }
      removeActive(FF) {
        kj(this.active, FF), kj(this.activeTo, FF), kj(this.activeRank, FF), this.minActive = Nj(this.active, this.activeTo)
      }
      addActive(FF) {
        let jF = 0,
          {
            value: pF,
            to: HF,
            rank: oF
          } = this.cursor;
        for (; jF < this.activeRank.length && (oF - this.activeRank[jF] || HF - this.activeTo[jF]) > 0;) jF++;
        Pj(this.active, jF, pF), Pj(this.activeTo, jF, HF), Pj(this.activeRank, jF, oF), FF && Pj(FF, jF, this.cursor.from), this.minActive = Nj(this.active, this.activeTo)
      }
      next() {
        let FF = this.to,
          jF = this.point;
        this.point = null;
        let pF = this.openStart < 0 ? [] : null;
        for (;;) {
          let HF = this.minActive;
          if (HF > -1 && (this.activeTo[HF] - this.cursor.from || this.active[HF].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[HF] > FF) {
              this.to = this.activeTo[HF], this.endSide = this.active[HF].endSide;
              break
            }
            this.removeActive(HF), pF && kj(pF, HF)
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
                if (!(jF && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = FF, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = FF.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(pF), this.cursor.next()
            }
          }
        }
        if (pF) {
          this.openStart = 0;
          for (let jF = pF.length - 1; jF >= 0 && pF[jF] < FF; jF--) this.openStart++
        }
      }
      activeForPoint(FF) {
        if (!this.active.length) return this.active;
        let jF = [];
        for (let pF = this.active.length - 1; pF >= 0 && !(this.activeRank[pF] < this.pointRank); pF--)(this.activeTo[pF] > FF || this.activeTo[pF] == FF && this.active[pF].endSide >= this.point.endSide) && jF.push(this.active[pF]);
        return jF.reverse()
      }
      openEnd(FF) {
        let jF = 0;
        for (let pF = this.activeTo.length - 1; pF >= 0 && this.activeTo[pF] > FF; pF--) jF++;
        return jF
      }
    }

    function uj(FF, jF, pF, HF, oF, vF) {
      FF.goto(jF), pF.goto(HF);
      let WF = HF + oF,
        tF = HF,
        KF = HF - jF,
        zF = !!vF.boundChange;
      for (let CF = !1;;) {
        let jF = FF.to + KF - pF.to,
          HF = jF || FF.endSide - pF.endSide,
          oF = HF < 0 ? FF.to + KF : pF.to,
          qF = Math.min(oF, WF);
        if (FF.point || pF.point ? (FF.point && pF.point && Ej(FF.point, pF.point) && rj(FF.activeForPoint(FF.to), pF.activeForPoint(pF.to)) || vF.comparePoint(tF, qF, FF.point, pF.point), CF = !1) : (CF && vF.boundChange(tF), qF > tF && !rj(FF.active, pF.active) && vF.compareRange(tF, qF, FF.active, pF.active), zF && qF < WF && (jF || FF.openEnd(oF) != pF.openEnd(oF)) && (CF = !0)), oF > WF) break;
        tF = oF, HF <= 0 && FF.next(), HF >= 0 && pF.next()
      }
    }

    function rj(FF, jF) {
      if (FF.length != jF.length) return !1;
      for (let pF = 0; pF < FF.length; pF++)
        if (FF[pF] != jF[pF] && !Ej(FF[pF], jF[pF])) return !1;
      return !0
    }

    function kj(FF, jF) {
      for (let pF = jF, HF = FF.length - 1; pF < HF; pF++) FF[pF] = FF[pF + 1];
      FF.pop()
    }

    function Pj(FF, jF, pF) {
      for (let HF = FF.length - 1; HF >= jF; HF--) FF[HF + 1] = FF[HF];
      FF[jF] = pF
    }

    function Nj(FF, jF) {
      let pF = -1,
        HF = 1e9;
      for (let oF = 0; oF < jF.length; oF++)(jF[oF] - HF || FF[oF].endSide - FF[pF].endSide) < 0 && (pF = oF, HF = jF[oF]);
      return pF
    }

    function Fp(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FF.length,
        HF = 0;
      for (let oF = 0; oF < pF && oF < FF.length;) 9 == FF.charCodeAt(oF) ? (HF += jF - HF % jF, oF++) : (HF++, oF = XF(FF, oF));
      return HF
    }

    function jp(FF, jF, pF, HF) {
      for (let oF = 0, vF = 0;;) {
        if (vF >= jF) return oF;
        if (oF == FF.length) break;
        vF += 9 == FF.charCodeAt(oF) ? pF - vF % pF : 1, oF = XF(FF, oF)
      }
      return !0 === HF ? -1 : FF.length
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);