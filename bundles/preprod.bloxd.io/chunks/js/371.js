export const id = 371;
export const ids = [371];
export const modules = {
  56141: (II, JI, iI) => {
    iI.d(JI, {
      e: () => HJ,
      h: () => bI,
      ChangeSet: () => WI,
      i: () => AJ,
      k: () => TI,
      l: () => GJ,
      n: () => OI,
      o: () => VI,
      r: () => rJ,
      v: () => TJ,
      u: () => dJ,
      w: () => oJ,
      x: () => ZJ,
      z: () => zI,
      B: () => DI,
      D: () => KJ,
      G: () => CI,
      H: () => NI,
      L: () => jJ,
      M: () => Ii,
      Q: () => nI,
      S: () => Ji,
      V: () => FI
    });
    let pI = [],
      rI = [];

    function mI(II) {
      if (II < 768) return !1;
      for (let JI = 0, iI = pI.length;;) {
        let mI = JI + iI >> 1;
        if (II < pI[mI]) iI = mI;
        else {
          if (!(II >= rI[mI])) return !0;
          JI = mI + 1
        }
        if (JI == iI) return !1
      }
    }

    function EI(II) {
      return II >= 127462 && II <= 127487
    }(() => {
      let II = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((II => II ? parseInt(II, 36) : 1));
      for (let JI = 0, iI = 0; JI < II.length; JI++)(JI % 2 ? rI : pI).push(iI += II[JI])
    })();
    const gI = 8205;

    function wI(II, JI) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? MI : uI)(II, JI, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function MI(II, JI, iI) {
      if (JI == II.length) return JI;
      JI && kI(II.charCodeAt(JI)) && eI(II.charCodeAt(JI - 1)) && JI--;
      let pI = xI(II, JI);
      for (JI += PI(pI); JI < II.length;) {
        let rI = xI(II, JI);
        if (pI == gI || rI == gI || iI && mI(rI)) JI += PI(rI), pI = rI;
        else {
          if (!EI(rI)) break;
          {
            let iI = 0,
              pI = JI - 2;
            for (; pI >= 0 && EI(xI(II, pI));) iI++, pI -= 2;
            if (iI % 2 == 0) break;
            JI += 2
          }
        }
      }
      return JI
    }

    function uI(II, JI, iI) {
      for (; JI > 0;) {
        let pI = MI(II, JI - 2, iI);
        if (pI < JI) return pI;
        JI--
      }
      return 0
    }

    function xI(II, JI) {
      let iI = II.charCodeAt(JI);
      if (!eI(iI) || JI + 1 == II.length) return iI;
      let pI = II.charCodeAt(JI + 1);
      return kI(pI) ? pI - 56320 + (iI - 55296 << 10) + 65536 : iI
    }

    function kI(II) {
      return II >= 56320 && II < 57344
    }

    function eI(II) {
      return II >= 55296 && II < 56320
    }

    function PI(II) {
      return II < 65536 ? 1 : 2
    }
    class DI {
      lineAt(II) {
        if (II < 0 || II > this.length) throw new RangeError(`Invalid position ${II} in document of length ${this.length}`);
        return this.lineInner(II, !1, 1, 0)
      }
      line(II) {
        if (II < 1 || II > this.lines) throw new RangeError(`Invalid line number ${II} in ${this.lines}-line document`);
        return this.lineInner(II, !0, 1, 0)
      }
      replace(II, JI, iI) {
        [II, JI] = cI(this, II, JI);
        let pI = [];
        return this.decompose(0, II, pI, 2), iI.length && iI.decompose(0, iI.length, pI, 3), this.decompose(JI, this.length, pI, 1), XI.from(pI, this.length - (JI - II) + iI.length)
      }
      append(II) {
        return this.replace(this.length, this.length, II)
      }
      slice(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [II, JI] = cI(this, II, JI);
        let iI = [];
        return this.decompose(II, JI, iI, 0), XI.from(iI, JI - II)
      }
      eq(II) {
        if (II == this) return !0;
        if (II.length != this.length || II.lines != this.lines) return !1;
        let JI = this.scanIdentical(II, 1),
          iI = this.length - this.scanIdentical(II, -1),
          pI = new hI(this),
          rI = new hI(II);
        for (let mI = JI, EI = JI;;) {
          if (pI.next(mI), rI.next(mI), mI = 0, pI.lineBreak != rI.lineBreak || pI.done != rI.done || pI.value != rI.value) return !1;
          if (EI += pI.value.length, pI.done || EI >= iI) return !0
        }
      }
      iter() {
        return new hI(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new ZI(this, II, JI)
      }
      iterLines(II, JI) {
        let iI;
        if (null == II) iI = this.iter();
        else {
          null == JI && (JI = this.lines + 1);
          let pI = this.line(II).from;
          iI = this.iterRange(pI, Math.max(pI, JI == this.lines + 1 ? this.length : JI <= 1 ? 0 : this.line(JI - 1).to))
        }
        return new KI(iI)
      }
      toString() {
        return this.sliceString(0)
      }
      toJSON() {
        let II = [];
        return this.flatten(II), II
      }
      constructor() {}
      static of (II) {
        if (0 == II.length) throw new RangeError("A document must have at least one line");
        return 1 != II.length || II[0] ? II.length <= 32 ? new LI(II) : XI.from(LI.split(II, [])) : DI.empty
      }
    }
    class LI extends DI {
      constructor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(II) {
          let JI = -1;
          for (let iI of II) JI += iI.length + 1;
          return JI
        }(II);
        super(), this.text = II, this.length = JI
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(II, JI, iI, pI) {
        for (let rI = 0;; rI++) {
          let mI = this.text[rI],
            EI = pI + mI.length;
          if ((JI ? iI : EI) >= II) return new yI(pI, EI, iI, mI);
          pI = EI + 1, iI++
        }
      }
      decompose(II, JI, iI, pI) {
        let rI = II <= 0 && JI >= this.length ? this : new LI(qI(this.text, II, JI), Math.min(JI, this.length) - Math.max(0, II));
        if (1 & pI) {
          let II = iI.pop(),
            JI = HI(rI.text, II.text.slice(), 0, rI.length);
          if (JI.length <= 32) iI.push(new LI(JI, II.length + rI.length));
          else {
            let II = JI.length >> 1;
            iI.push(new LI(JI.slice(0, II)), new LI(JI.slice(II)))
          }
        } else iI.push(rI)
      }
      replace(II, JI, iI) {
        if (!(iI instanceof LI)) return super.replace(II, JI, iI);
        [II, JI] = cI(this, II, JI);
        let pI = HI(this.text, HI(iI.text, qI(this.text, 0, II)), JI),
          rI = this.length + iI.length - (JI - II);
        return pI.length <= 32 ? new LI(pI, rI) : XI.from(LI.split(pI, []), rI)
      }
      sliceString(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [II, JI] = cI(this, II, JI);
        let pI = "";
        for (let rI = 0, mI = 0; rI <= JI && mI < this.text.length; mI++) {
          let EI = this.text[mI],
            gI = rI + EI.length;
          rI > II && mI && (pI += iI), II < gI && JI > rI && (pI += EI.slice(Math.max(0, II - rI), JI - rI)), rI = gI + 1
        }
        return pI
      }
      flatten(II) {
        for (let JI of this.text) II.push(JI)
      }
      scanIdentical() {
        return 0
      }
      static split(II, JI) {
        let iI = [],
          pI = -1;
        for (let rI of II) iI.push(rI), pI += rI.length + 1, 32 == iI.length && (JI.push(new LI(iI, pI)), iI = [], pI = -1);
        return pI > -1 && JI.push(new LI(iI, pI)), JI
      }
    }
    class XI extends DI {
      constructor(II, JI) {
        super(), this.children = II, this.length = JI, this.lines = 0;
        for (let iI of II) this.lines += iI.lines
      }
      lineInner(II, JI, iI, pI) {
        for (let rI = 0;; rI++) {
          let mI = this.children[rI],
            EI = pI + mI.length,
            gI = iI + mI.lines - 1;
          if ((JI ? gI : EI) >= II) return mI.lineInner(II, JI, iI, pI);
          pI = EI + 1, iI = gI + 1
        }
      }
      decompose(II, JI, iI, pI) {
        for (let rI = 0, mI = 0; mI <= JI && rI < this.children.length; rI++) {
          let EI = this.children[rI],
            gI = mI + EI.length;
          if (II <= gI && JI >= mI) {
            let rI = pI & ((mI <= II ? 1 : 0) | (gI >= JI ? 2 : 0));
            mI >= II && gI <= JI && !rI ? iI.push(EI) : EI.decompose(II - mI, JI - mI, iI, rI)
          }
          mI = gI + 1
        }
      }
      replace(II, JI, iI) {
        if ([II, JI] = cI(this, II, JI), iI.lines < this.lines)
          for (let pI = 0, rI = 0; pI < this.children.length; pI++) {
            let mI = this.children[pI],
              EI = rI + mI.length;
            if (II >= rI && JI <= EI) {
              let gI = mI.replace(II - rI, JI - rI, iI),
                wI = this.lines - mI.lines + gI.lines;
              if (gI.lines < wI >> 4 && gI.lines > wI >> 6) {
                let rI = this.children.slice();
                return rI[pI] = gI, new XI(rI, this.length - (JI - II) + iI.length)
              }
              return super.replace(rI, EI, gI)
            }
            rI = EI + 1
          }
        return super.replace(II, JI, iI)
      }
      sliceString(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [II, JI] = cI(this, II, JI);
        let pI = "";
        for (let rI = 0, mI = 0; rI < this.children.length && mI <= JI; rI++) {
          let EI = this.children[rI],
            gI = mI + EI.length;
          mI > II && rI && (pI += iI), II < gI && JI > mI && (pI += EI.sliceString(II - mI, JI - mI, iI)), mI = gI + 1
        }
        return pI
      }
      flatten(II) {
        for (let JI of this.children) JI.flatten(II)
      }
      scanIdentical(II, JI) {
        if (!(II instanceof XI)) return 0;
        let iI = 0,
          [pI, rI, mI, EI] = JI > 0 ? [0, 0, this.children.length, II.children.length] : [this.children.length - 1, II.children.length - 1, -1, -1];
        for (;; pI += JI, rI += JI) {
          if (pI == mI || rI == EI) return iI;
          let gI = this.children[pI],
            wI = II.children[rI];
          if (gI != wI) return iI + gI.scanIdentical(wI, JI);
          iI += gI.length + 1
        }
      }
      static from(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II.reduce(((II, JI) => II + JI.length + 1), -1),
          iI = 0;
        for (let kI of II) iI += kI.lines;
        if (iI < 32) {
          let iI = [];
          for (let JI of II) JI.flatten(iI);
          return new LI(iI, JI)
        }
        let pI = Math.max(32, iI >> 5),
          rI = pI << 1,
          mI = pI >> 1,
          EI = [],
          gI = 0,
          wI = -1,
          MI = [];

        function uI(II) {
          let JI;
          if (II.lines > rI && II instanceof XI)
            for (let iI of II.children) uI(iI);
          else II.lines > mI && (gI > mI || !gI) ? (xI(), EI.push(II)) : II instanceof LI && gI && (JI = MI[MI.length - 1]) instanceof LI && II.lines + JI.lines <= 32 ? (gI += II.lines, wI += II.length + 1, MI[MI.length - 1] = new LI(JI.text.concat(II.text), JI.length + 1 + II.length)) : (gI + II.lines > pI && xI(), gI += II.lines, wI += II.length + 1, MI.push(II))
        }

        function xI() {
          0 != gI && (EI.push(1 == MI.length ? MI[0] : XI.from(MI, wI)), wI = -1, gI = MI.length = 0)
        }
        for (let kI of II) uI(kI);
        return xI(), 1 == EI.length ? EI[0] : new XI(EI, JI)
      }
    }

    function HI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let rI = 0, mI = 0, EI = !0; mI < II.length && rI <= pI; mI++) {
        let gI = II[mI],
          wI = rI + gI.length;
        wI >= iI && (wI > pI && (gI = gI.slice(0, pI - rI)), rI < iI && (gI = gI.slice(iI - rI)), EI ? (JI[JI.length - 1] += gI, EI = !1) : JI.push(gI)), rI = wI + 1
      }
      return JI
    }

    function qI(II, JI, iI) {
      return HI(II, [""], JI, iI)
    }
    DI.empty = new LI([""], 0);
    class hI {
      constructor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = JI, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [II], this.offsets = [JI > 0 ? 1 : (II instanceof LI ? II.text.length : II.children.length) << 1]
      }
      nextInner(II, JI) {
        for (this.done = this.lineBreak = !1;;) {
          let iI = this.nodes.length - 1,
            pI = this.nodes[iI],
            rI = this.offsets[iI],
            mI = rI >> 1,
            EI = pI instanceof LI ? pI.text.length : pI.children.length;
          if (mI == (JI > 0 ? EI : 0)) {
            if (0 == iI) return this.done = !0, this.value = "", this;
            JI > 0 && this.offsets[iI - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & rI) == (JI > 0 ? 0 : 1)) {
            if (this.offsets[iI] += JI, 0 == II) return this.lineBreak = !0, this.value = "\n", this;
            II--
          } else if (pI instanceof LI) {
            let rI = pI.text[mI + (JI < 0 ? -1 : 0)];
            if (this.offsets[iI] += JI, rI.length > Math.max(0, II)) return this.value = 0 == II ? rI : JI > 0 ? rI.slice(II) : rI.slice(0, rI.length - II), this;
            II -= rI.length
          } else {
            let rI = pI.children[mI + (JI < 0 ? -1 : 0)];
            II > rI.length ? (II -= rI.length, this.offsets[iI] += JI) : (JI < 0 && this.offsets[iI]--, this.nodes.push(rI), this.offsets.push(JI > 0 ? 1 : (rI instanceof LI ? rI.text.length : rI.children.length) << 1))
          }
        }
      }
      next() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return II < 0 && (this.nextInner(-II, -this.dir), II = this.value.length), this.nextInner(II, this.dir)
      }
    }
    class ZI {
      constructor(II, JI, iI) {
        this.value = "", this.done = !1, this.cursor = new hI(II, JI > iI ? -1 : 1), this.pos = JI > iI ? II.length : 0, this.from = Math.min(JI, iI), this.to = Math.max(JI, iI)
      }
      nextInner(II, JI) {
        if (JI < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        II += Math.max(0, JI < 0 ? this.pos - this.to : this.from - this.pos);
        let iI = JI < 0 ? this.pos - this.from : this.to - this.pos;
        II > iI && (II = iI), iI -= II;
        let {
          value: pI
        } = this.cursor.next(II);
        return this.pos += (pI.length + II) * JI, this.value = pI.length <= iI ? pI : JI < 0 ? pI.slice(pI.length - iI) : pI.slice(0, iI), this.done = !this.value, this
      }
      next() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return II < 0 ? II = Math.max(II, this.from - this.pos) : II > 0 && (II = Math.min(II, this.to - this.pos)), this.nextInner(II, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class KI {
      constructor(II) {
        this.inner = II, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: JI,
            lineBreak: iI,
            value: pI
          } = this.inner.next(II);
        return JI && this.afterBreak ? (this.value = "", this.afterBreak = !1) : JI ? (this.done = !0, this.value = "") : iI ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = pI, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (DI.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, hI.prototype[Symbol.iterator] = ZI.prototype[Symbol.iterator] = KI.prototype[Symbol.iterator] = function() {
      return this
    });
    class yI {
      constructor(II, JI, iI, pI) {
        this.from = II, this.to = JI, this.number = iI, this.text = pI
      }
      get length() {
        return this.to - this.from
      }
    }

    function cI(II, JI, iI) {
      return [JI = Math.max(0, Math.min(II.length, JI)), Math.max(JI, Math.min(II.length, iI))]
    }

    function nI(II, JI) {
      return wI(II, JI, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function CI(II, JI) {
      let iI = II.charCodeAt(JI);
      if (!((pI = iI) >= 55296 && pI < 56320) || JI + 1 == II.length) return iI;
      var pI;
      let rI = II.charCodeAt(JI + 1);
      return function(II) {
        return II >= 56320 && II < 57344
      }(rI) ? rI - 56320 + (iI - 55296 << 10) + 65536 : iI
    }

    function FI(II) {
      return II <= 65535 ? String.fromCharCode(II) : (II -= 65536, String.fromCharCode(55296 + (II >> 10), 56320 + (1023 & II)))
    }

    function NI(II) {
      return II < 65536 ? 1 : 2
    }
    const AI = /\r\n?|\n/;
    var VI = function(II) {
      return II[II.Simple = 0] = "Simple", II[II.TrackDel = 1] = "TrackDel", II[II.TrackBefore = 2] = "TrackBefore", II[II.TrackAfter = 3] = "TrackAfter", II
    }(VI || (VI = {}));
    class bI {
      constructor(II) {
        this.sections = II
      }
      get length() {
        let II = 0;
        for (let JI = 0; JI < this.sections.length; JI += 2) II += this.sections[JI];
        return II
      }
      get newLength() {
        let II = 0;
        for (let JI = 0; JI < this.sections.length; JI += 2) {
          let iI = this.sections[JI + 1];
          II += iI < 0 ? this.sections[JI] : iI
        }
        return II
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(II) {
        for (let JI = 0, iI = 0, pI = 0; JI < this.sections.length;) {
          let rI = this.sections[JI++],
            mI = this.sections[JI++];
          mI < 0 ? (II(iI, pI, rI), pI += rI) : pI += mI, iI += rI
        }
      }
      iterChangedRanges(II) {
        oI(this, II, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let II = [];
        for (let JI = 0; JI < this.sections.length;) {
          let iI = this.sections[JI++],
            pI = this.sections[JI++];
          pI < 0 ? II.push(iI, pI) : II.push(pI, iI)
        }
        return new bI(II)
      }
      composeDesc(II) {
        return this.empty ? II : II.empty ? this : sI(this, II)
      }
      mapDesc(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return II.empty ? this : fI(this, II, JI)
      }
      mapPos(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : VI.Simple,
          pI = 0,
          rI = 0;
        for (let mI = 0; mI < this.sections.length;) {
          let EI = this.sections[mI++],
            gI = this.sections[mI++],
            wI = pI + EI;
          if (gI < 0) {
            if (wI > II) return rI + (II - pI);
            rI += EI
          } else {
            if (iI != VI.Simple && wI >= II && (iI == VI.TrackDel && pI < II && wI > II || iI == VI.TrackBefore && pI < II || iI == VI.TrackAfter && wI > II)) return null;
            if (wI > II || wI == II && JI < 0 && !EI) return II == pI || JI < 0 ? rI : rI + gI;
            rI += gI
          }
          pI = wI
        }
        if (II > pI) throw new RangeError(`Position ${II} is out of range for changeset of length ${pI}`);
        return rI
      }
      touchesRange(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II;
        for (let iI = 0, pI = 0; iI < this.sections.length && pI <= JI;) {
          let rI = pI + this.sections[iI++];
          if (this.sections[iI++] >= 0 && pI <= JI && rI >= II) return !(pI < II && rI > JI) || "cover";
          pI = rI
        }
        return !1
      }
      toString() {
        let II = "";
        for (let JI = 0; JI < this.sections.length;) {
          let iI = this.sections[JI++],
            pI = this.sections[JI++];
          II += (II ? " " : "") + iI + (pI >= 0 ? ":" + pI : "")
        }
        return II
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(II) {
        if (!Array.isArray(II) || II.length % 2 || II.some((II => "number" != typeof II))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new bI(II)
      }
      static create(II) {
        return new bI(II)
      }
    }
    class WI extends bI {
      constructor(II, JI) {
        super(II), this.inserted = JI
      }
      apply(II) {
        if (this.length != II.length) throw new RangeError("Applying change set to a document with the wrong length");
        return oI(this, ((JI, iI, pI, rI, mI) => II = II.replace(pI, pI + (iI - JI), mI)), !1), II
      }
      mapDesc(II) {
        return fI(this, II, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(II) {
        let JI = this.sections.slice(),
          iI = [];
        for (let pI = 0, rI = 0; pI < JI.length; pI += 2) {
          let mI = JI[pI],
            EI = JI[pI + 1];
          if (EI >= 0) {
            JI[pI] = EI, JI[pI + 1] = mI;
            let gI = pI >> 1;
            for (; iI.length < gI;) iI.push(DI.empty);
            iI.push(mI ? II.slice(rI, rI + mI) : DI.empty)
          }
          rI += mI
        }
        return new WI(JI, iI)
      }
      compose(II) {
        return this.empty ? II : II.empty ? this : sI(this, II, !0)
      }
      map(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return II.empty ? this : fI(this, II, JI, !0)
      }
      iterChanges(II) {
        oI(this, II, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return bI.create(this.sections)
      }
      filter(II) {
        let JI = [],
          iI = [],
          pI = [],
          rI = new tI(this);
        II: for (let mI = 0, EI = 0;;) {
          let gI = mI == II.length ? 1e9 : II[mI++];
          for (; EI < gI || EI == gI && 0 == rI.len;) {
            if (rI.done) break II;
            let II = Math.min(rI.len, gI - EI);
            GI(pI, II, -1);
            let mI = -1 == rI.ins ? -1 : 0 == rI.off ? rI.ins : 0;
            GI(JI, II, mI), mI > 0 && jI(iI, JI, rI.text), rI.forward(II), EI += II
          }
          let wI = II[mI++];
          for (; EI < wI;) {
            if (rI.done) break II;
            let II = Math.min(rI.len, wI - EI);
            GI(JI, II, -1), GI(pI, II, -1 == rI.ins ? -1 : 0 == rI.off ? rI.ins : 0), rI.forward(II), EI += II
          }
        }
        return {
          changes: new WI(JI, iI),
          filtered: bI.create(pI)
        }
      }
      toJSON() {
        let II = [];
        for (let JI = 0; JI < this.sections.length; JI += 2) {
          let iI = this.sections[JI],
            pI = this.sections[JI + 1];
          pI < 0 ? II.push(iI) : 0 == pI ? II.push([iI]) : II.push([iI].concat(this.inserted[JI >> 1].toJSON()))
        }
        return II
      }
      static of (II, JI, iI) {
        let pI = [],
          rI = [],
          mI = 0,
          EI = null;

        function gI() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !pI.length) return;
          mI < JI && GI(pI, JI - mI, -1);
          let II = new WI(pI, rI);
          EI = EI ? EI.compose(II.map(EI)) : II, pI = [], rI = [], mI = 0
        }
        return function II(wI) {
          if (Array.isArray(wI))
            for (let JI of wI) II(JI);
          else if (wI instanceof WI) {
            if (wI.length != JI) throw new RangeError(`Mismatched change set length (got ${wI.length}, expected ${JI})`);
            gI(), EI = EI ? EI.compose(wI.map(EI)) : wI
          } else {
            let {
              from: II,
              to: EI = II,
              insert: MI
            } = wI;
            if (II > EI || II < 0 || EI > JI) throw new RangeError(`Invalid change range ${II} to ${EI} (in doc of length ${JI})`);
            let uI = MI ? "string" == typeof MI ? DI.of(MI.split(iI || AI)) : MI : DI.empty,
              xI = uI.length;
            if (II == EI && 0 == xI) return;
            II < mI && gI(), II > mI && GI(pI, II - mI, -1), GI(pI, EI - II, xI), jI(rI, pI, uI), mI = EI
          }
        }(II), gI(!EI), EI
      }
      static empty(II) {
        return new WI(II ? [II, -1] : [], [])
      }
      static fromJSON(II) {
        if (!Array.isArray(II)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let JI = [],
          iI = [];
        for (let pI = 0; pI < II.length; pI++) {
          let rI = II[pI];
          if ("number" == typeof rI) JI.push(rI, -1);
          else {
            if (!Array.isArray(rI) || "number" != typeof rI[0] || rI.some(((II, JI) => JI && "string" != typeof II))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == rI.length) JI.push(rI[0], 0);
            else {
              for (; iI.length < pI;) iI.push(DI.empty);
              iI[pI] = DI.of(rI.slice(1)), JI.push(rI[0], iI[pI].length)
            }
          }
        }
        return new WI(JI, iI)
      }
      static createSet(II, JI) {
        return new WI(II, JI)
      }
    }

    function GI(II, JI, iI) {
      let pI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == JI && iI <= 0) return;
      let rI = II.length - 2;
      rI >= 0 && iI <= 0 && iI == II[rI + 1] ? II[rI] += JI : rI >= 0 && 0 == JI && 0 == II[rI] ? II[rI + 1] += iI : pI ? (II[rI] += JI, II[rI + 1] += iI) : II.push(JI, iI)
    }

    function jI(II, JI, iI) {
      if (0 == iI.length) return;
      let pI = JI.length - 2 >> 1;
      if (pI < II.length) II[II.length - 1] = II[II.length - 1].append(iI);
      else {
        for (; II.length < pI;) II.push(DI.empty);
        II.push(iI)
      }
    }

    function oI(II, JI, iI) {
      let pI = II.inserted;
      for (let rI = 0, mI = 0, EI = 0; EI < II.sections.length;) {
        let gI = II.sections[EI++],
          wI = II.sections[EI++];
        if (wI < 0) rI += gI, mI += gI;
        else {
          let MI = rI,
            uI = mI,
            xI = DI.empty;
          for (; MI += gI, uI += wI, wI && pI && (xI = xI.append(pI[EI - 2 >> 1])), !(iI || EI == II.sections.length || II.sections[EI + 1] < 0);) gI = II.sections[EI++], wI = II.sections[EI++];
          JI(rI, MI, mI, uI, xI), rI = MI, mI = uI
        }
      }
    }

    function fI(II, JI, iI) {
      let pI = [],
        rI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        mI = new tI(II),
        EI = new tI(JI),
        gI = 0;
      for (let wI = -1;;) {
        if (++gI > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (mI.done && EI.len || EI.done && mI.len) throw new Error("Mismatched change set lengths");
        if (-1 == mI.ins && -1 == EI.ins) {
          let II = Math.min(mI.len, EI.len);
          GI(pI, II, -1), mI.forward(II), EI.forward(II)
        } else if (EI.ins >= 0 && (mI.ins < 0 || wI == mI.i || 0 == mI.off && (EI.len < mI.len || EI.len == mI.len && !iI))) {
          let II = EI.len;
          for (GI(pI, EI.ins, -1); II;) {
            if (++gI > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let JI = Math.min(mI.len, II);
            mI.ins >= 0 && wI < mI.i && mI.len <= JI && (GI(pI, 0, mI.ins), rI && jI(rI, pI, mI.text), wI = mI.i), mI.forward(JI), II -= JI
          }
          EI.next()
        } else {
          if (!(mI.ins >= 0)) {
            if (mI.done && EI.done) return rI ? WI.createSet(pI, rI) : bI.create(pI);
            throw new Error("Mismatched change set lengths")
          } {
            let II = 0,
              JI = mI.len;
            for (; JI;) {
              if (++gI > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == EI.ins) {
                let iI = Math.min(JI, EI.len);
                II += iI, JI -= iI, EI.forward(iI)
              } else {
                if (!(0 == EI.ins && EI.len < JI)) break;
                JI -= EI.len, EI.next()
              }
            }
            GI(pI, II, wI < mI.i ? mI.ins : 0), rI && wI < mI.i && jI(rI, pI, mI.text), wI = mI.i, mI.forward(mI.len - JI)
          }
        }
      }
    }

    function sI(II, JI) {
      let iI = [],
        pI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        rI = new tI(II),
        mI = new tI(JI),
        EI = 0;
      for (let gI = !1;;) {
        if (++EI > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (rI.done && mI.done) return pI ? WI.createSet(iI, pI) : bI.create(iI);
        if (0 == rI.ins) GI(iI, rI.len, 0, gI), rI.next();
        else if (0 != mI.len || mI.done) {
          if (rI.done || mI.done) throw new Error("Mismatched change set lengths");
          {
            let II = Math.min(rI.len2, mI.len),
              JI = iI.length;
            if (-1 == rI.ins) {
              let JI = -1 == mI.ins ? -1 : mI.off ? 0 : mI.ins;
              GI(iI, II, JI, gI), pI && JI && jI(pI, iI, mI.text)
            } else - 1 == mI.ins ? (GI(iI, rI.off ? 0 : rI.len, II, gI), pI && jI(pI, iI, rI.textBit(II))) : (GI(iI, rI.off ? 0 : rI.len, mI.off ? 0 : mI.ins, gI), pI && !mI.off && jI(pI, iI, mI.text));
            gI = (rI.ins > II || mI.ins >= 0 && mI.len > II) && (gI || iI.length > JI), rI.forward2(II), mI.forward(II)
          }
        } else GI(iI, 0, mI.ins, gI), pI && jI(pI, iI, mI.text), mI.next()
      }
    }
    class tI {
      constructor(II) {
        this.set = II, this.i = 0, this.next()
      }
      next() {
        let {
          sections: II
        } = this.set;
        this.i < II.length ? (this.len = II[this.i++], this.ins = II[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
      }
      get done() {
        return -2 == this.ins
      }
      get len2() {
        return this.ins < 0 ? this.len : this.ins
      }
      get text() {
        let {
          inserted: II
        } = this.set, JI = this.i - 2 >> 1;
        return JI >= II.length ? DI.empty : II[JI]
      }
      textBit(II) {
        let {
          inserted: JI
        } = this.set, iI = this.i - 2 >> 1;
        return iI >= JI.length && !II ? DI.empty : JI[iI].slice(this.off, null == II ? void 0 : this.off + II)
      }
      forward(II) {
        II == this.len ? this.next() : (this.len -= II, this.off += II)
      }
      forward2(II) {
        -1 == this.ins ? this.forward(II) : II == this.ins ? this.next() : (this.ins -= II, this.off += II)
      }
    }
    class SI {
      constructor(II, JI, iI) {
        this.from = II, this.to = JI, this.flags = iI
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
        let II = 7 & this.flags;
        return 7 == II ? null : II
      }
      get goalColumn() {
        let II = this.flags >> 6;
        return 16777215 == II ? void 0 : II
      }
      map(II) {
        let JI, iI, pI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? JI = iI = II.mapPos(this.from, pI) : (JI = II.mapPos(this.from, 1), iI = II.mapPos(this.to, -1)), JI == this.from && iI == this.to ? this : new SI(JI, iI, this.flags)
      }
      extend(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II,
          iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (II <= this.anchor && JI >= this.anchor) return TI.range(II, JI, void 0, void 0, iI);
        let pI = Math.abs(II - this.anchor) > Math.abs(JI - this.anchor) ? II : JI;
        return TI.range(this.anchor, pI, void 0, void 0, iI)
      }
      eq(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == II.anchor && this.head == II.head && this.goalColumn == II.goalColumn && (!JI || !this.empty || this.assoc == II.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(II) {
        if (!II || "number" != typeof II.anchor || "number" != typeof II.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return TI.range(II.anchor, II.head)
      }
      static create(II, JI, iI) {
        return new SI(II, JI, iI)
      }
    }
    class TI {
      constructor(II, JI) {
        this.Lk = II, this.mainIndex = JI
      }
      map(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return II.empty ? this : TI.create(this.Lk.map((iI => iI.map(II, JI))), this.mainIndex)
      }
      eq(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.Lk.length != II.Lk.length || this.mainIndex != II.mainIndex) return !1;
        for (let iI = 0; iI < this.Lk.length; iI++)
          if (!this.Lk[iI].eq(II.Lk[iI], JI)) return !1;
        return !0
      }
      get main() {
        return this.Lk[this.mainIndex]
      }
      asSingle() {
        return 1 == this.Lk.length ? this : new TI([this.main], 0)
      }
      addRange(II) {
        let JI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return TI.create([II].concat(this.Lk), JI ? 0 : this.mainIndex + 1)
      }
      replaceRange(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          iI = this.Lk.slice();
        return iI[JI] = II, TI.create(iI, this.mainIndex)
      }
      toJSON() {
        return {
          Lk: this.Lk.map((II => II.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(II) {
        if (!II || !Array.isArray(II.Lk) || "number" != typeof II.main || II.main >= II.Lk.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new TI(II.Lk.map((II => SI.fromJSON(II))), II.main)
      }
      static single(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II;
        return new TI([TI.range(II, JI)], 0)
      }
      static create(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == II.length) throw new RangeError("A selection needs at least one range");
        for (let iI = 0, pI = 0; pI < II.length; pI++) {
          let rI = II[pI];
          if (rI.empty ? rI.from <= iI : rI.from < iI) return TI.normalized(II.slice(), JI);
          iI = rI.to
        }
        return new TI(II, JI)
      }
      static cursor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          iI = arguments.length > 2 ? arguments[2] : void 0,
          pI = arguments.length > 3 ? arguments[3] : void 0;
        return SI.create(II, II, (0 == JI ? 0 : JI < 0 ? 8 : 16) | (null == iI ? 7 : Math.min(6, iI)) | (null !== pI && void 0 !== pI ? pI : 16777215) << 6)
      }
      static range(II, JI, iI, pI, rI) {
        let mI = (null !== iI && void 0 !== iI ? iI : 16777215) << 6 | (null == pI ? 7 : Math.min(6, pI));
        return rI || II == JI || (rI = JI < II ? 1 : -1), JI < II ? SI.create(JI, II, 48 | mI) : SI.create(II, JI, (rI ? rI < 0 ? 8 : 16 : 0) | mI)
      }
      static normalized(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          iI = II[JI];
        II.sort(((II, JI) => II.from - JI.from)), JI = II.indexOf(iI);
        for (let pI = 1; pI < II.length; pI++) {
          let iI = II[pI],
            rI = II[pI - 1];
          if (iI.empty ? iI.from <= rI.to : iI.from < rI.to) {
            let mI = rI.from,
              EI = Math.max(iI.to, rI.to);
            pI <= JI && JI--, II.splice(--pI, 2, iI.anchor > iI.head ? TI.range(EI, mI) : TI.range(mI, EI))
          }
        }
        return new TI(II, JI)
      }
    }

    function dI(II, JI) {
      for (let iI of II.Lk)
        if (iI.to > JI) throw new RangeError("Selection points outside of document")
    }
    let aI = 0;
    class OI {
      constructor(II, JI, iI, pI, rI) {
        this.combine = II, this.compareInput = JI, this.compare = iI, this.isStatic = pI, this.id = aI++, this.default = II([]), this.extensions = "function" == typeof rI ? rI(this) : rI
      }
      get reader() {
        return this
      }
      static define() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new OI(II.combine || (II => II), II.compareInput || ((II, JI) => II === JI), II.compare || (II.combine ? (II, JI) => II === JI : YI), !!II.static, II.enables)
      }
      of(II) {
        return new RI([], this, 0, II)
      }
      compute(II, JI) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new RI(II, this, 1, JI)
      }
      computeN(II, JI) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new RI(II, this, 2, JI)
      }
      from(II, JI) {
        return JI || (JI = II => II), this.compute([II], (iI => JI(iI.field(II))))
      }
    }

    function YI(II, JI) {
      return II == JI || II.length == JI.length && II.every(((II, iI) => II === JI[iI]))
    }
    class RI {
      constructor(II, JI, iI, pI) {
        this.dependencies = II, this.facet = JI, this.type = iI, this.value = pI, this.id = aI++
      }
      dynamicSlot(II) {
        var JI;
        let iI = this.value,
          pI = this.facet.compareInput,
          rI = this.id,
          mI = II[rI] >> 1,
          EI = 2 == this.type,
          gI = !1,
          wI = !1,
          MI = [];
        for (let uI of this.dependencies) "doc" == uI ? gI = !0 : "selection" == uI ? wI = !0 : 0 == (1 & (null !== (JI = II[uI.id]) && void 0 !== JI ? JI : 1)) && MI.push(II[uI.id]);
        return {
          create: II => (II.values[mI] = iI(II), 1),
          update(II, JI) {
            if (gI && JI.docChanged || wI && (JI.docChanged || JI.selection) || UI(II, MI)) {
              let JI = iI(II);
              if (EI ? !QI(JI, II.values[mI], pI) : !pI(JI, II.values[mI])) return II.values[mI] = JI, 1
            }
            return 0
          },
          reconfigure: (II, JI) => {
            let gI, wI = JI.config.address[rI];
            if (null != wI) {
              let rI = uJ(JI, wI);
              if (this.dependencies.every((iI => iI instanceof OI ? JI.facet(iI) === II.facet(iI) : !(iI instanceof zI) || JI.field(iI, !1) == II.field(iI, !1))) || (EI ? QI(gI = iI(II), rI, pI) : pI(gI = iI(II), rI))) return II.values[mI] = rI, 0
            } else gI = iI(II);
            return II.values[mI] = gI, 1
          }
        }
      }
    }

    function QI(II, JI, iI) {
      if (II.length != JI.length) return !1;
      for (let pI = 0; pI < II.length; pI++)
        if (!iI(II[pI], JI[pI])) return !1;
      return !0
    }

    function UI(II, JI) {
      let iI = !1;
      for (let pI of JI) 1 & MJ(II, pI) && (iI = !0);
      return iI
    }

    function lI(II, JI, iI) {
      let pI = iI.map((JI => II[JI.id])),
        rI = iI.map((II => II.type)),
        mI = pI.filter((II => !(1 & II))),
        EI = II[JI.id] >> 1;

      function gI(II) {
        let iI = [];
        for (let JI = 0; JI < pI.length; JI++) {
          let mI = uJ(II, pI[JI]);
          if (2 == rI[JI])
            for (let II of mI) iI.push(II);
          else iI.push(mI)
        }
        return JI.combine(iI)
      }
      return {
        create(II) {
          for (let JI of pI) MJ(II, JI);
          return II.values[EI] = gI(II), 1
        },
        update(II, iI) {
          if (!UI(II, mI)) return 0;
          let pI = gI(II);
          return JI.compare(pI, II.values[EI]) ? 0 : (II.values[EI] = pI, 1)
        },
        reconfigure(II, rI) {
          let mI = UI(II, pI),
            wI = rI.config.facets[JI.id],
            MI = rI.facet(JI);
          if (wI && !mI && YI(iI, wI)) return II.values[EI] = MI, 0;
          let uI = gI(II);
          return JI.compare(uI, MI) ? (II.values[EI] = MI, 0) : (II.values[EI] = uI, 1)
        }
      }
    }
    const vI = OI.define({
      static: !0
    });
    class zI {
      constructor(II, JI, iI, pI, rI) {
        this.id = II, this.createF = JI, this.updateF = iI, this.compareF = pI, this.spec = rI, this.provides = void 0
      }
      static define(II) {
        let JI = new zI(aI++, II.create, II.update, II.compare || ((II, JI) => II === JI), II);
        return II.provide && (JI.provides = II.provide(JI)), JI
      }
      create(II) {
        let JI = II.facet(vI).find((II => II.field == this));
        return ((null === JI || void 0 === JI ? void 0 : JI.create) || this.createF)(II)
      }
      slot(II) {
        let JI = II[this.id] >> 1;
        return {
          create: II => (II.values[JI] = this.create(II), 1),
          update: (II, iI) => {
            let pI = II.values[JI],
              rI = this.updateF(pI, iI);
            return this.compareF(pI, rI) ? 0 : (II.values[JI] = rI, 1)
          },
          reconfigure: (II, iI) => {
            let pI, rI = II.facet(vI),
              mI = iI.facet(vI);
            return (pI = rI.find((II => II.field == this))) && pI != mI.find((II => II.field == this)) ? (II.values[JI] = pI.create(II), 1) : null != iI.config.address[this.id] ? (II.values[JI] = iI.field(this), 0) : (II.values[JI] = this.create(II), 1)
          }
        }
      }
      init(II) {
        return [this, vI.of({
          field: this,
          create: II
        })]
      }
      get extension() {
        return this
      }
    }
    const BI = 4,
      IJ = 3,
      JJ = 2,
      iJ = 1;

    function pJ(II) {
      return JI => new mJ(JI, II)
    }
    const rJ = {
      highest: pJ(0),
      high: pJ(iJ),
      default: pJ(JJ),
      low: pJ(IJ),
      lowest: pJ(BI)
    };
    class mJ {
      constructor(II, JI) {
        this.inner = II, this.prec = JI
      }
    }
    class EJ {
      of(II) {
        return new gJ(this, II)
      }
      reconfigure(II) {
        return EJ.reconfigure.of({
          compartment: this,
          extension: II
        })
      }
      get(II) {
        return II.config.compartments.get(this)
      }
    }
    class gJ {
      constructor(II, JI) {
        this.compartment = II, this.inner = JI
      }
    }
    class wJ {
      constructor(II, JI, iI, pI, rI, mI) {
        for (this.base = II, this.compartments = JI, this.dynamicSlots = iI, this.address = pI, this.staticValues = rI, this.facets = mI, this.statusTemplate = []; this.statusTemplate.length < iI.length;) this.statusTemplate.push(0)
      }
      staticFacet(II) {
        let JI = this.address[II.id];
        return null == JI ? II.default : this.staticValues[JI >> 1]
      }
      static resolve(II, JI, iI) {
        let pI = [],
          rI = Object.create(null),
          mI = new Map;
        for (let xI of function(II, JI, iI) {
            let pI = [
                [],
                [],
                [],
                [],
                []
              ],
              rI = new Map;

            function mI(II, EI) {
              let gI = rI.get(II);
              if (null != gI) {
                if (gI <= EI) return;
                let JI = pI[gI].indexOf(II);
                JI > -1 && pI[gI].splice(JI, 1), II instanceof gJ && iI.delete(II.compartment)
              }
              if (rI.set(II, EI), Array.isArray(II))
                for (let JI of II) mI(JI, EI);
              else if (II instanceof gJ) {
                if (iI.has(II.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let pI = JI.get(II.compartment) || II.inner;
                iI.set(II.compartment, pI), mI(pI, EI)
              } else if (II instanceof mJ) mI(II.inner, II.prec);
              else if (II instanceof zI) pI[EI].push(II), II.provides && mI(II.provides, EI);
              else if (II instanceof RI) pI[EI].push(II), II.facet.extensions && mI(II.facet.extensions, JJ);
              else {
                let JI = II.extension;
                if (!JI) throw new Error(`Unrecognized extension value in extension set (${II}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                mI(JI, EI)
              }
            }
            return mI(II, JJ), pI.reduce(((II, JI) => II.concat(JI)))
          }(II, JI, mI)) xI instanceof zI ? pI.push(xI) : (rI[xI.facet.id] || (rI[xI.facet.id] = [])).push(xI);
        let EI = Object.create(null),
          gI = [],
          wI = [];
        for (let xI of pI) EI[xI.id] = wI.length << 1, wI.push((II => xI.slot(II)));
        let MI = null === iI || void 0 === iI ? void 0 : iI.config.facets;
        for (let xI in rI) {
          let II = rI[xI],
            JI = II[0].facet,
            pI = MI && MI[xI] || [];
          if (II.every((II => 0 == II.type)))
            if (EI[JI.id] = gI.length << 1 | 1, YI(pI, II)) gI.push(iI.facet(JI));
            else {
              let pI = JI.combine(II.map((II => II.value)));
              gI.push(iI && JI.compare(pI, iI.facet(JI)) ? iI.facet(JI) : pI)
            }
          else {
            for (let JI of II) 0 == JI.type ? (EI[JI.id] = gI.length << 1 | 1, gI.push(JI.value)) : (EI[JI.id] = wI.length << 1, wI.push((II => JI.dynamicSlot(II))));
            EI[JI.id] = wI.length << 1, wI.push((iI => lI(iI, JI, II)))
          }
        }
        let uI = wI.map((II => II(EI)));
        return new wJ(II, mI, uI, EI, gI, rI)
      }
    }

    function MJ(II, JI) {
      if (1 & JI) return 2;
      let iI = JI >> 1,
        pI = II.status[iI];
      if (4 == pI) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & pI) return pI;
      II.status[iI] = 4;
      let rI = II.computeSlot(II, II.config.dynamicSlots[iI]);
      return II.status[iI] = 2 | rI
    }

    function uJ(II, JI) {
      return 1 & JI ? II.config.staticValues[JI >> 1] : II.values[JI >> 1]
    }
    const xJ = OI.define(),
      kJ = OI.define({
        combine: II => II.some((II => II)),
        static: !0
      }),
      eJ = OI.define({
        combine: II => II.length ? II[0] : void 0,
        static: !0
      }),
      PJ = OI.define(),
      DJ = OI.define(),
      LJ = OI.define(),
      XJ = OI.define({
        combine: II => !!II.length && II[0]
      });
    class HJ {
      constructor(II, JI) {
        this.type = II, this.value = JI
      }
      static define() {
        return new qJ
      }
    }
    class qJ {
      of(II) {
        return new HJ(this, II)
      }
    }
    class hJ {
      constructor(II) {
        this.map = II
      }
      of(II) {
        return new ZJ(this, II)
      }
    }
    class ZJ {
      constructor(II, JI) {
        this.type = II, this.value = JI
      }
      map(II) {
        let JI = this.type.map(this.value, II);
        return void 0 === JI ? void 0 : JI == this.value ? this : new ZJ(this.type, JI)
      }
      is(II) {
        return this.type == II
      }
      static define() {
        return new hJ((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (II => II))
      }
      static mapEffects(II, JI) {
        if (!II.length) return II;
        let iI = [];
        for (let pI of II) {
          let II = pI.map(JI);
          II && iI.push(II)
        }
        return iI
      }
    }
    ZJ.reconfigure = ZJ.define(), ZJ.appendConfig = ZJ.define();
    class KJ {
      constructor(II, JI, iI, pI, rI, mI) {
        this.startState = II, this.changes = JI, this.selection = iI, this.effects = pI, this.annotations = rI, this.scrollIntoView = mI, this._doc = null, this._state = null, iI && dI(iI, JI.newLength), rI.some((II => II.type == KJ.time)) || (this.annotations = rI.concat(KJ.time.of(Date.now())))
      }
      static create(II, JI, iI, pI, rI, mI) {
        return new KJ(II, JI, iI, pI, rI, mI)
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
      annotation(II) {
        for (let JI of this.annotations)
          if (JI.type == II) return JI.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(II) {
        let JI = this.annotation(KJ.userEvent);
        return !(!JI || !(JI == II || JI.length > II.length && JI.slice(0, II.length) == II && "." == JI[II.length]))
      }
    }

    function yJ(II, JI) {
      let iI = [];
      for (let pI = 0, rI = 0;;) {
        let mI, EI;
        if (pI < II.length && (rI == JI.length || JI[rI] >= II[pI])) mI = II[pI++], EI = II[pI++];
        else {
          if (!(rI < JI.length)) return iI;
          mI = JI[rI++], EI = JI[rI++]
        }!iI.length || iI[iI.length - 1] < mI ? iI.push(mI, EI) : iI[iI.length - 1] < EI && (iI[iI.length - 1] = EI)
      }
    }

    function cJ(II, JI, iI) {
      var pI;
      let rI, mI, EI;
      return iI ? (rI = JI.changes, mI = WI.empty(JI.changes.length), EI = II.changes.compose(JI.changes)) : (rI = JI.changes.map(II.changes), mI = II.changes.mapDesc(JI.changes, !0), EI = II.changes.compose(rI)), {
        changes: EI,
        selection: JI.selection ? JI.selection.map(mI) : null === (pI = II.selection) || void 0 === pI ? void 0 : pI.map(rI),
        effects: ZJ.mapEffects(II.effects, rI).concat(ZJ.mapEffects(JI.effects, mI)),
        annotations: II.annotations.length ? II.annotations.concat(JI.annotations) : JI.annotations,
        scrollIntoView: II.scrollIntoView || JI.scrollIntoView
      }
    }

    function nJ(II, JI, iI) {
      let pI = JI.selection,
        rI = NJ(JI.annotations);
      return JI.userEvent && (rI = rI.concat(KJ.userEvent.of(JI.userEvent))), {
        changes: JI.changes instanceof WI ? JI.changes : WI.of(JI.changes || [], iI, II.facet(eJ)),
        selection: pI && (pI instanceof TI ? pI : TI.single(pI.anchor, pI.head)),
        effects: NJ(JI.effects),
        annotations: rI,
        scrollIntoView: !!JI.scrollIntoView
      }
    }

    function CJ(II, JI, iI) {
      let pI = nJ(II, JI.length ? JI[0] : {}, II.doc.length);
      JI.length && !1 === JI[0].filter && (iI = !1);
      for (let mI = 1; mI < JI.length; mI++) {
        !1 === JI[mI].filter && (iI = !1);
        let rI = !!JI[mI].sequential;
        pI = cJ(pI, nJ(II, JI[mI], rI ? pI.changes.newLength : II.doc.length), rI)
      }
      let rI = KJ.create(II, pI.changes, pI.selection, pI.effects, pI.annotations, pI.scrollIntoView);
      return function(II) {
        let JI = II.startState,
          iI = JI.facet(LJ),
          pI = II;
        for (let rI = iI.length - 1; rI >= 0; rI--) {
          let mI = iI[rI](II);
          mI && Object.keys(mI).length && (pI = cJ(pI, nJ(JI, mI, II.changes.newLength), !0))
        }
        return pI == II ? II : KJ.create(JI, II.changes, II.selection, pI.effects, pI.annotations, pI.scrollIntoView)
      }(iI ? function(II) {
        let JI = II.startState,
          iI = !0;
        for (let rI of JI.facet(PJ)) {
          let JI = rI(II);
          if (!1 === JI) {
            iI = !1;
            break
          }
          Array.isArray(JI) && (iI = !0 === iI ? JI : yJ(iI, JI))
        }
        if (!0 !== iI) {
          let pI, rI;
          if (!1 === iI) rI = II.changes.invertedDesc, pI = WI.empty(JI.doc.length);
          else {
            let JI = II.changes.filter(iI);
            pI = JI.changes, rI = JI.filtered.mapDesc(JI.changes).invertedDesc
          }
          II = KJ.create(JI, pI, II.selection && II.selection.map(rI), ZJ.mapEffects(II.effects, rI), II.annotations, II.scrollIntoView)
        }
        let pI = JI.facet(DJ);
        for (let rI = pI.length - 1; rI >= 0; rI--) {
          let iI = pI[rI](II);
          II = iI instanceof KJ ? iI : Array.isArray(iI) && 1 == iI.length && iI[0] instanceof KJ ? iI[0] : CJ(JI, NJ(iI), !1)
        }
        return II
      }(rI) : rI)
    }
    KJ.time = HJ.define(), KJ.userEvent = HJ.define(), KJ.addToHistory = HJ.define(), KJ.remote = HJ.define();
    const FJ = [];

    function NJ(II) {
      return null == II ? FJ : Array.isArray(II) ? II : [II]
    }
    var AJ = function(II) {
      return II[II.Word = 0] = "Word", II[II.Space = 1] = "Space", II[II.Other = 2] = "Other", II
    }(AJ || (AJ = {}));
    const VJ = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let bJ;
    try {
      bJ = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (ii) {}

    function WJ(II) {
      return JI => {
        if (!/\S/.test(JI)) return AJ.Space;
        if (function(II) {
            if (bJ) return bJ.test(II);
            for (let JI = 0; JI < II.length; JI++) {
              let iI = II[JI];
              if (/\w/.test(iI) || iI > "\x80" && (iI.toUpperCase() != iI.toLowerCase() || VJ.test(iI))) return !0
            }
            return !1
          }(JI)) return AJ.Word;
        for (let iI = 0; iI < II.length; iI++)
          if (JI.indexOf(II[iI]) > -1) return AJ.Word;
        return AJ.Other
      }
    }
    class GJ {
      constructor(II, JI, iI, pI, rI, mI) {
        this.config = II, this.doc = JI, this.selection = iI, this.values = pI, this.status = II.statusTemplate.slice(), this.computeSlot = rI, mI && (mI._state = this);
        for (let EI = 0; EI < this.config.dynamicSlots.length; EI++) MJ(this, EI << 1);
        this.computeSlot = null
      }
      field(II) {
        let JI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          iI = this.config.address[II.id];
        if (null != iI) return MJ(this, iI), uJ(this, iI);
        if (JI) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
        return CJ(this, JI, !0)
      }
      applyTransaction(II) {
        let JI, iI = this.config,
          {
            base: pI,
            compartments: rI
          } = iI;
        for (let EI of II.effects) EI.is(EJ.reconfigure) ? (iI && (rI = new Map, iI.compartments.forEach(((II, JI) => rI.set(JI, II))), iI = null), rI.set(EI.value.compartment, EI.value.extension)) : EI.is(ZJ.reconfigure) ? (iI = null, pI = EI.value) : EI.is(ZJ.appendConfig) && (iI = null, pI = NJ(pI).concat(EI.value));
        if (iI) JI = II.startState.values.slice();
        else {
          iI = wJ.resolve(pI, rI, this), JI = new GJ(iI, this.doc, this.selection, iI.dynamicSlots.map((() => null)), ((II, JI) => JI.reconfigure(II, this)), null).values
        }
        let mI = II.startState.facet(kJ) ? II.newSelection : II.newSelection.asSingle();
        new GJ(iI, II.newDoc, mI, JI, ((JI, iI) => iI.update(JI, II)), II)
      }
      replaceSelection(II) {
        return "string" == typeof II && (II = this.toText(II)), this.changeByRange((JI => ({
          changes: {
            from: JI.from,
            to: JI.to,
            insert: II
          },
          range: TI.cursor(JI.from + II.length)
        })))
      }
      changeByRange(II) {
        let JI = this.selection,
          iI = II(JI.Lk[0]),
          pI = this.changes(iI.changes),
          rI = [iI.range],
          mI = NJ(iI.effects);
        for (let EI = 1; EI < JI.Lk.length; EI++) {
          let iI = II(JI.Lk[EI]),
            gI = this.changes(iI.changes),
            wI = gI.map(pI);
          for (let II = 0; II < EI; II++) rI[II] = rI[II].map(wI);
          let MI = pI.mapDesc(gI, !0);
          rI.push(iI.range.map(MI)), pI = pI.compose(wI), mI = ZJ.mapEffects(mI, wI).concat(ZJ.mapEffects(NJ(iI.effects), MI))
        }
        return {
          changes: pI,
          selection: TI.create(rI, JI.mainIndex),
          effects: mI
        }
      }
      changes() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return II instanceof WI ? II : WI.of(II, this.doc.length, this.facet(GJ.lineSeparator))
      }
      toText(II) {
        return DI.of(II.split(this.facet(GJ.lineSeparator) || AI))
      }
      sliceDoc() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(II, JI, this.lineBreak)
      }
      facet(II) {
        let JI = this.config.address[II.id];
        return null == JI ? II.default : (MJ(this, JI), uJ(this, JI))
      }
      toJSON(II) {
        let JI = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (II)
          for (let iI in II) {
            let pI = II[iI];
            pI instanceof zI && null != this.config.address[pI.id] && (JI[iI] = pI.spec.toJSON(this.field(II[iI]), this))
          }
        return JI
      }
      static fromJSON(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          iI = arguments.length > 2 ? arguments[2] : void 0;
        if (!II || "string" != typeof II.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let pI = [];
        if (iI)
          for (let rI in iI)
            if (Object.prototype.hasOwnProperty.call(II, rI)) {
              let JI = iI[rI],
                mI = II[rI];
              pI.push(JI.init((II => JI.spec.fromJSON(mI, II))))
            } return GJ.create({
          doc: II.doc,
          selection: TI.fromJSON(II.selection),
          extensions: JI.extensions ? pI.concat([JI.extensions]) : pI
        })
      }
      static create() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          JI = wJ.resolve(II.extensions || [], new Map),
          iI = II.doc instanceof DI ? II.doc : DI.of((II.doc || "").split(JI.staticFacet(GJ.lineSeparator) || AI)),
          pI = II.selection ? II.selection instanceof TI ? II.selection : TI.single(II.selection.anchor, II.selection.head) : TI.single(0);
        return dI(pI, iI.length), JI.staticFacet(kJ) || (pI = pI.asSingle()), new GJ(JI, iI, pI, JI.dynamicSlots.map((() => null)), ((II, JI) => JI.create(II)), null)
      }
      get tabSize() {
        return this.facet(GJ.tabSize)
      }
      get lineBreak() {
        return this.facet(GJ.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(XJ)
      }
      phrase(II) {
        for (var JI = arguments.length, iI = new Array(JI > 1 ? JI - 1 : 0), pI = 1; pI < JI; pI++) iI[pI - 1] = arguments[pI];
        for (let rI of this.facet(GJ.phrases))
          if (Object.prototype.hasOwnProperty.call(rI, II)) {
            II = rI[II];
            break
          } return iI.length && (II = II.replace(/\$(\$|\d*)/g, ((II, JI) => {
          if ("$" == JI) return "$";
          let pI = +(JI || 1);
          return !pI || pI > iI.length ? II : iI[pI - 1]
        }))), II
      }
      languageDataAt(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          pI = [];
        for (let rI of this.facet(xJ))
          for (let mI of rI(this, JI, iI)) Object.prototype.hasOwnProperty.call(mI, II) && pI.push(mI[II]);
        return pI
      }
      charCategorizer(II) {
        let JI = this.languageDataAt("wordChars", II);
        return WJ(JI.length ? JI[0] : "")
      }
      wordAt(II) {
        let {
          text: JI,
          from: iI,
          length: pI
        } = this.doc.lineAt(II), rI = this.charCategorizer(II), mI = II - iI, EI = II - iI;
        for (; mI > 0;) {
          let II = nI(JI, mI, !1);
          if (rI(JI.slice(II, mI)) != AJ.Word) break;
          mI = II
        }
        for (; EI < pI;) {
          let II = nI(JI, EI);
          if (rI(JI.slice(EI, II)) != AJ.Word) break;
          EI = II
        }
        return mI == EI ? null : TI.range(mI + iI, EI + iI)
      }
    }

    function jJ(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        pI = {};
      for (let rI of II)
        for (let II of Object.keys(rI)) {
          let JI = rI[II],
            mI = pI[II];
          if (void 0 === mI) pI[II] = JI;
          else if (mI === JI || void 0 === JI);
          else {
            if (!Object.hasOwnProperty.call(iI, II)) throw new Error("Config merge conflict for field " + II);
            pI[II] = iI[II](mI, JI)
          }
        }
      for (let rI in JI) void 0 === pI[rI] && (pI[rI] = JI[rI]);
      return pI
    }
    GJ.allowMultipleSelections = kJ, GJ.tabSize = OI.define({
      combine: II => II.length ? II[0] : 4
    }), GJ.lineSeparator = eJ, GJ.readOnly = XJ, GJ.phrases = OI.define({
      compare(II, JI) {
        let iI = Object.keys(II),
          pI = Object.keys(JI);
        return iI.length == pI.length && iI.every((iI => II[iI] == JI[iI]))
      }
    }), GJ.languageData = xJ, GJ.changeFilter = PJ, GJ.transactionFilter = DJ, GJ.transactionExtender = LJ, EJ.reconfigure = ZJ.define();
    class oJ {
      eq(II) {
        return this == II
      }
      range(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II;
        return sJ.create(II, JI, this)
      }
    }

    function fJ(II, JI) {
      return II == JI || II.constructor == JI.constructor && II.eq(JI)
    }
    oJ.prototype.startSide = oJ.prototype.endSide = 0, oJ.prototype.point = !1, oJ.prototype.mapMode = VI.TrackDel;
    class sJ {
      constructor(II, JI, iI) {
        this.from = II, this.to = JI, this.value = iI
      }
      static create(II, JI, iI) {
        return new sJ(II, JI, iI)
      }
    }

    function tJ(II, JI) {
      return II.from - JI.from || II.value.startSide - JI.value.startSide
    }
    class SJ {
      constructor(II, JI, iI, pI) {
        this.from = II, this.to = JI, this.value = iI, this.AiI = pI
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(II, JI, iI) {
        let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          rI = iI ? this.to : this.from;
        for (let mI = pI, EI = rI.length;;) {
          if (mI == EI) return mI;
          let pI = mI + EI >> 1,
            gI = rI[pI] - II || (iI ? this.value[pI].endSide : this.value[pI].startSide) - JI;
          if (pI == mI) return gI >= 0 ? mI : EI;
          gI >= 0 ? EI = pI : mI = pI + 1
        }
      }
      between(II, JI, iI, pI) {
        for (let rI = this.findIndex(JI, -1e9, !0), mI = this.findIndex(iI, 1e9, !1, rI); rI < mI; rI++)
          if (!1 === pI(this.from[rI] + II, this.to[rI] + II, this.value[rI])) return !1
      }
      map(II, JI) {
        let iI = [],
          pI = [],
          rI = [],
          mI = -1,
          EI = -1;
        for (let gI = 0; gI < this.value.length; gI++) {
          let wI, MI, uI = this.value[gI],
            xI = this.from[gI] + II,
            kI = this.to[gI] + II;
          if (xI == kI) {
            let II = JI.mapPos(xI, uI.startSide, uI.mapMode);
            if (null == II) continue;
            if (wI = MI = II, uI.startSide != uI.endSide && (MI = JI.mapPos(xI, uI.endSide), MI < wI)) continue
          } else if (wI = JI.mapPos(xI, uI.startSide), MI = JI.mapPos(kI, uI.endSide), wI > MI || wI == MI && uI.startSide > 0 && uI.endSide <= 0) continue;
          (MI - wI || uI.endSide - uI.startSide) < 0 || (mI < 0 && (mI = wI), uI.point && (EI = Math.max(EI, MI - wI)), iI.push(uI), pI.push(wI - mI), rI.push(MI - mI))
        }
        return {
          mapped: iI.length ? new SJ(pI, rI, iI, EI) : null,
          pos: mI
        }
      }
    }
    class TJ {
      constructor(II, JI, iI, pI) {
        this.chunkPos = II, this.chunk = JI, this.nextLayer = iI, this.AiI = pI
      }
      static create(II, JI, iI, pI) {
        return new TJ(II, JI, iI, pI)
      }
      get length() {
        let II = this.chunk.length - 1;
        return II < 0 ? 0 : Math.max(this.chunkEnd(II), this.nextLayer.length)
      }
      get size() {
        if (this.isEmpty) return 0;
        let II = this.nextLayer.size;
        for (let JI of this.chunk) II += JI.value.length;
        return II
      }
      chunkEnd(II) {
        return this.chunkPos[II] + this.chunk[II].length
      }
      update(II) {
        let {
          add: JI = [],
          sort: iI = !1,
          filterFrom: pI = 0,
          filterTo: rI = this.length
        } = II, mI = II.filter;
        if (0 == JI.length && !mI) return this;
        if (iI && (JI = JI.slice().sort(tJ)), this.isEmpty) return JI.length ? TJ.of(JI) : this;
        let EI = new OJ(this, null, -1).goto(0),
          gI = 0,
          wI = [],
          MI = new dJ;
        for (; EI.value || gI < JI.length;)
          if (gI < JI.length && (EI.from - JI[gI].from || EI.startSide - JI[gI].value.startSide) >= 0) {
            let II = JI[gI++];
            MI.addInner(II.from, II.to, II.value) || wI.push(II)
          } else 1 == EI.rangeIndex && EI.chunkIndex < this.chunk.length && (gI == JI.length || this.chunkEnd(EI.chunkIndex) < JI[gI].from) && (!mI || pI > this.chunkEnd(EI.chunkIndex) || rI < this.chunkPos[EI.chunkIndex]) && MI.addChunk(this.chunkPos[EI.chunkIndex], this.chunk[EI.chunkIndex]) ? EI.nextChunk() : ((!mI || pI > EI.to || rI < EI.from || mI(EI.from, EI.to, EI.value)) && (MI.addInner(EI.from, EI.to, EI.value) || wI.push(sJ.create(EI.from, EI.to, EI.value))), EI.next());
        return MI.finishInner(this.nextLayer.isEmpty && !wI.length ? TJ.empty : this.nextLayer.update({
          add: wI,
          filter: mI,
          filterFrom: pI,
          filterTo: rI
        }))
      }
      map(II) {
        if (II.empty || this.isEmpty) return this;
        let JI = [],
          iI = [],
          pI = -1;
        for (let mI = 0; mI < this.chunk.length; mI++) {
          let rI = this.chunkPos[mI],
            EI = this.chunk[mI],
            gI = II.touchesRange(rI, rI + EI.length);
          if (!1 === gI) pI = Math.max(pI, EI.AiI), JI.push(EI), iI.push(II.mapPos(rI));
          else if (!0 === gI) {
            let {
              mapped: mI,
              pos: gI
            } = EI.map(rI, II);
            mI && (pI = Math.max(pI, mI.AiI), JI.push(mI), iI.push(gI))
          }
        }
        let rI = this.nextLayer.map(II);
        return 0 == JI.length ? rI : new TJ(iI, JI, rI || TJ.empty, pI)
      }
      between(II, JI, iI) {
        if (!this.isEmpty) {
          for (let pI = 0; pI < this.chunk.length; pI++) {
            let rI = this.chunkPos[pI],
              mI = this.chunk[pI];
            if (JI >= rI && II <= rI + mI.length && !1 === mI.between(rI, II - rI, JI - rI, iI)) return
          }
          this.nextLayer.between(II, JI, iI)
        }
      }
      iter() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return YJ.from([this]).goto(II)
      }
      get isEmpty() {
        return this.nextLayer == this
      }
      static iter(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return YJ.from(II).goto(JI)
      }
      static compare(II, JI, iI, pI) {
        let rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          mI = II.filter((II => II.AiI > 0 || !II.isEmpty && II.AiI >= rI)),
          EI = JI.filter((II => II.AiI > 0 || !II.isEmpty && II.AiI >= rI)),
          gI = aJ(mI, EI, iI),
          wI = new QJ(mI, gI, rI),
          MI = new QJ(EI, gI, rI);
        iI.iterGaps(((II, JI, iI) => UJ(wI, II, MI, JI, iI, pI))), iI.empty && 0 == iI.length && UJ(wI, 0, MI, 0, 0, pI)
      }
      static eq(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          pI = arguments.length > 3 ? arguments[3] : void 0;
        null == pI && (pI = 999999999);
        let rI = II.filter((II => !II.isEmpty && JI.indexOf(II) < 0)),
          mI = JI.filter((JI => !JI.isEmpty && II.indexOf(JI) < 0));
        if (rI.length != mI.length) return !1;
        if (!rI.length) return !0;
        let EI = aJ(rI, mI),
          gI = new QJ(rI, EI, 0).goto(iI),
          wI = new QJ(mI, EI, 0).goto(iI);
        for (;;) {
          if (gI.to != wI.to || !lJ(gI.active, wI.active) || gI.point && (!wI.point || !fJ(gI.point, wI.point))) return !1;
          if (gI.to > pI) return !0;
          gI.next(), wI.next()
        }
      }
      static spans(II, JI, iI, pI) {
        let rI = new QJ(II, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(JI),
          mI = JI,
          EI = rI.openStart;
        for (;;) {
          let II = Math.min(rI.to, iI);
          if (rI.point) {
            let iI = rI.activeForPoint(rI.to),
              gI = rI.pointFrom < JI ? iI.length + 1 : rI.point.startSide < 0 ? iI.length : Math.min(iI.length, EI);
            pI.point(mI, II, rI.point, iI, gI, rI.pointRank), EI = Math.min(rI.openEnd(II), iI.length)
          } else II > mI && (pI.span(mI, II, rI.active, EI), EI = rI.openEnd(II));
          if (rI.to > iI) return EI + (rI.point && rI.to > iI ? 1 : 0);
          mI = rI.to, rI.next()
        }
      }
      static of (II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          iI = new dJ;
        for (let pI of II instanceof sJ ? [II] : JI ? function(II) {
            if (II.length > 1)
              for (let JI = II[0], iI = 1; iI < II.length; iI++) {
                let pI = II[iI];
                if (tJ(JI, pI) > 0) return II.slice().sort(tJ);
                JI = pI
              }
            return II
          }(II) : II) iI.add(pI.from, pI.to, pI.value);
        return iI.finish()
      }
      static join(II) {
        if (!II.length) return TJ.empty;
        let JI = II[II.length - 1];
        for (let iI = II.length - 2; iI >= 0; iI--)
          for (let pI = II[iI]; pI != TJ.empty; pI = pI.nextLayer) JI = new TJ(pI.chunkPos, pI.chunk, JI, Math.max(pI.AiI, JI.AiI));
        return JI
      }
    }
    TJ.empty = new TJ([], [], null, -1), TJ.empty.nextLayer = TJ.empty;
    class dJ {
      finishChunk(II) {
        this.chunks.push(new SJ(this.from, this.to, this.value, this.AiI)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.AiI), this.AiI = -1, II && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.AiI = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(II, JI, iI) {
        this.addInner(II, JI, iI) || (this.nextLayer || (this.nextLayer = new dJ)).add(II, JI, iI)
      }
      addInner(II, JI, iI) {
        let pI = II - this.lastTo || iI.startSide - this.last.endSide;
        if (pI <= 0 && (II - this.lastFrom || iI.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(pI < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = II), this.from.push(II - this.chunkStart), this.to.push(JI - this.chunkStart), this.last = iI, this.lastFrom = II, this.lastTo = JI, this.value.push(iI), iI.point && (this.AiI = Math.max(this.AiI, JI - II)), !0)
      }
      addChunk(II, JI) {
        if ((II - this.lastTo || JI.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, JI.AiI), this.chunks.push(JI), this.chunkPos.push(II);
        let iI = JI.value.length - 1;
        return this.last = JI.value[iI], this.lastFrom = JI.from[iI] + II, this.lastTo = JI.to[iI] + II, !0
      }
      finish() {
        return this.finishInner(TJ.empty)
      }
      finishInner(II) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return II;
        let JI = TJ.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(II) : II, this.setMaxPoint);
        return this.from = null, JI
      }
    }

    function aJ(II, JI, iI) {
      let pI = new Map;
      for (let mI of II)
        for (let II = 0; II < mI.chunk.length; II++) mI.chunk[II].AiI <= 0 && pI.set(mI.chunk[II], mI.chunkPos[II]);
      let rI = new Set;
      for (let mI of JI)
        for (let II = 0; II < mI.chunk.length; II++) {
          let JI = pI.get(mI.chunk[II]);
          null == JI || (iI ? iI.mapPos(JI) : JI) != mI.chunkPos[II] || (null === iI || void 0 === iI ? void 0 : iI.touchesRange(JI, JI + mI.chunk[II].length)) || rI.add(mI.chunk[II])
        }
      return rI
    }
    class OJ {
      constructor(II, JI, iI) {
        let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = II, this.skip = JI, this.ViI = iI, this.rank = pI
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(II, JI, !1), this
      }
      gotoInner(II, JI, iI) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let JI = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(JI) || this.layer.chunkEnd(this.chunkIndex) < II || JI.AiI < this.ViI)) break;
          this.chunkIndex++, iI = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let pI = this.layer.chunk[this.chunkIndex].findIndex(II - this.layer.chunkPos[this.chunkIndex], JI, !0);
          (!iI || this.rangeIndex < pI) && this.setRangeIndex(pI)
        }
        this.next()
      }
      forward(II, JI) {
        (this.to - II || this.endSide - JI) < 0 && this.gotoInner(II, JI, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let II = this.layer.chunkPos[this.chunkIndex],
              JI = this.layer.chunk[this.chunkIndex],
              iI = II + JI.from[this.rangeIndex];
            if (this.from = iI, this.to = II + JI.to[this.rangeIndex], this.value = JI.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.ViI < 0 || this.value.point && this.to - this.from >= this.ViI) break
          }
        }
      }
      setRangeIndex(II) {
        if (II == this.layer.chunk[this.chunkIndex].value.length) {
          if (this.chunkIndex++, this.skip)
            for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
          this.rangeIndex = 0
        } else this.rangeIndex = II
      }
      nextChunk() {
        this.chunkIndex++, this.rangeIndex = 0, this.next()
      }
      compare(II) {
        return this.from - II.from || this.startSide - II.startSide || this.rank - II.rank || this.to - II.to || this.endSide - II.endSide
      }
    }
    class YJ {
      constructor(II) {
        this.heap = II
      }
      static from(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          pI = [];
        for (let rI = 0; rI < II.length; rI++)
          for (let mI = II[rI]; !mI.isEmpty; mI = mI.nextLayer) mI.AiI >= iI && pI.push(new OJ(mI, JI, iI, rI));
        return 1 == pI.length ? pI[0] : new YJ(pI)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let iI of this.heap) iI.goto(II, JI);
        for (let iI = this.heap.length >> 1; iI >= 0; iI--) RJ(this.heap, iI);
        return this.next(), this
      }
      forward(II, JI) {
        for (let iI of this.heap) iI.forward(II, JI);
        for (let iI = this.heap.length >> 1; iI >= 0; iI--) RJ(this.heap, iI);
        (this.to - II || this.value.endSide - JI) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let II = this.heap[0];
          this.from = II.from, this.to = II.to, this.value = II.value, this.rank = II.rank, II.value && II.next(), RJ(this.heap, 0)
        }
      }
    }

    function RJ(II, JI) {
      for (let iI = II[JI];;) {
        let pI = 1 + (JI << 1);
        if (pI >= II.length) break;
        let rI = II[pI];
        if (pI + 1 < II.length && rI.compare(II[pI + 1]) >= 0 && (rI = II[pI + 1], pI++), iI.compare(rI) < 0) break;
        II[pI] = iI, II[JI] = rI, JI = pI
      }
    }
    class QJ {
      constructor(II, JI, iI) {
        this.ViI = iI, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = YJ.from(II, JI, iI)
      }
      goto(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(II, JI), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = II, this.endSide = JI, this.openStart = -1, this.next(), this
      }
      forward(II, JI) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - II || this.active[this.minActive].endSide - JI) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(II, JI)
      }
      removeActive(II) {
        vJ(this.active, II), vJ(this.activeTo, II), vJ(this.activeRank, II), this.minActive = BJ(this.active, this.activeTo)
      }
      addActive(II) {
        let JI = 0,
          {
            value: iI,
            to: pI,
            rank: rI
          } = this.cursor;
        for (; JI < this.activeRank.length && (rI - this.activeRank[JI] || pI - this.activeTo[JI]) > 0;) JI++;
        zJ(this.active, JI, iI), zJ(this.activeTo, JI, pI), zJ(this.activeRank, JI, rI), II && zJ(II, JI, this.cursor.from), this.minActive = BJ(this.active, this.activeTo)
      }
      next() {
        let II = this.to,
          JI = this.point;
        this.point = null;
        let iI = this.openStart < 0 ? [] : null;
        for (;;) {
          let pI = this.minActive;
          if (pI > -1 && (this.activeTo[pI] - this.cursor.from || this.active[pI].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[pI] > II) {
              this.to = this.activeTo[pI], this.endSide = this.active[pI].endSide;
              break
            }
            this.removeActive(pI), iI && vJ(iI, pI)
          } else {
            if (!this.cursor.value) {
              this.to = this.endSide = 1e9;
              break
            }
            if (this.cursor.from > II) {
              this.to = this.cursor.from, this.endSide = this.cursor.startSide;
              break
            } {
              let II = this.cursor.value;
              if (II.point) {
                if (!(JI && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = II, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = II.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(iI), this.cursor.next()
            }
          }
        }
        if (iI) {
          this.openStart = 0;
          for (let JI = iI.length - 1; JI >= 0 && iI[JI] < II; JI--) this.openStart++
        }
      }
      activeForPoint(II) {
        if (!this.active.length) return this.active;
        let JI = [];
        for (let iI = this.active.length - 1; iI >= 0 && !(this.activeRank[iI] < this.pointRank); iI--)(this.activeTo[iI] > II || this.activeTo[iI] == II && this.active[iI].endSide >= this.point.endSide) && JI.push(this.active[iI]);
        return JI.reverse()
      }
      openEnd(II) {
        let JI = 0;
        for (let iI = this.activeTo.length - 1; iI >= 0 && this.activeTo[iI] > II; iI--) JI++;
        return JI
      }
    }

    function UJ(II, JI, iI, pI, rI, mI) {
      II.goto(JI), iI.goto(pI);
      let EI = pI + rI,
        gI = pI,
        wI = pI - JI,
        MI = !!mI.boundChange;
      for (let uI = !1;;) {
        let JI = II.to + wI - iI.to,
          pI = JI || II.endSide - iI.endSide,
          rI = pI < 0 ? II.to + wI : iI.to,
          xI = Math.min(rI, EI);
        if (II.point || iI.point ? (II.point && iI.point && fJ(II.point, iI.point) && lJ(II.activeForPoint(II.to), iI.activeForPoint(iI.to)) || mI.comparePoint(gI, xI, II.point, iI.point), uI = !1) : (uI && mI.boundChange(gI), xI > gI && !lJ(II.active, iI.active) && mI.compareRange(gI, xI, II.active, iI.active), MI && xI < EI && (JI || II.openEnd(rI) != iI.openEnd(rI)) && (uI = !0)), rI > EI) break;
        gI = rI, pI <= 0 && II.next(), pI >= 0 && iI.next()
      }
    }

    function lJ(II, JI) {
      if (II.length != JI.length) return !1;
      for (let iI = 0; iI < II.length; iI++)
        if (II[iI] != JI[iI] && !fJ(II[iI], JI[iI])) return !1;
      return !0
    }

    function vJ(II, JI) {
      for (let iI = JI, pI = II.length - 1; iI < pI; iI++) II[iI] = II[iI + 1];
      II.pop()
    }

    function zJ(II, JI, iI) {
      for (let pI = II.length - 1; pI >= JI; pI--) II[pI + 1] = II[pI];
      II[JI] = iI
    }

    function BJ(II, JI) {
      let iI = -1,
        pI = 1e9;
      for (let rI = 0; rI < JI.length; rI++)(JI[rI] - pI || II[rI].endSide - II[iI].endSide) < 0 && (iI = rI, pI = JI[rI]);
      return iI
    }

    function Ii(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : II.length,
        pI = 0;
      for (let rI = 0; rI < iI && rI < II.length;) 9 == II.charCodeAt(rI) ? (pI += JI - pI % JI, rI++) : (pI++, rI = nI(II, rI));
      return pI
    }

    function Ji(II, JI, iI, pI) {
      for (let rI = 0, mI = 0;;) {
        if (mI >= JI) return rI;
        if (rI == II.length) break;
        mI += 9 == II.charCodeAt(rI) ? iI - mI % iI : 1, rI = nI(II, rI)
      }
      return !0 === pI ? -1 : II.length
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);