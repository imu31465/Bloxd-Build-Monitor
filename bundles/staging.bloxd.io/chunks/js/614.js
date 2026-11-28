export const id = 614;
export const ids = [614];
export const modules = {
  53892: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => qZ,
      d: () => VJ,
      ChangeSet: () => GJ,
      f: () => zZ,
      i: () => lJ,
      j: () => kZ,
      l: () => DJ,
      p: () => QJ,
      q: () => sZ,
      x: () => lZ,
      u: () => NZ,
      y: () => MZ,
      C: () => wZ,
      E: () => TJ,
      H: () => tJ,
      J: () => LZ,
      M: () => HJ,
      O: () => vJ,
      R: () => dZ,
      V: () => Jc,
      Z: () => EJ,
      ab: () => Zc,
      db: () => aJ
    });
    let eJ = [],
      sJ = [];

    function nJ(JJ) {
      if (JJ < 768) return !1;
      for (let ZJ = 0, cJ = eJ.length;;) {
        let nJ = ZJ + cJ >> 1;
        if (JJ < eJ[nJ]) cJ = nJ;
        else {
          if (!(JJ >= sJ[nJ])) return !0;
          ZJ = nJ + 1
        }
        if (ZJ == cJ) return !1
      }
    }

    function WJ(JJ) {
      return JJ >= 127462 && JJ <= 127487
    }(() => {
      let JJ = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((JJ => JJ ? parseInt(JJ, 36) : 1));
      for (let ZJ = 0, cJ = 0; ZJ < JJ.length; ZJ++)(ZJ % 2 ? sJ : eJ).push(cJ += JJ[ZJ])
    })();
    const PJ = 8205;

    function xJ(JJ, ZJ) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? FJ : iJ)(JJ, ZJ, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function FJ(JJ, ZJ, cJ) {
      if (ZJ == JJ.length) return ZJ;
      ZJ && SJ(JJ.charCodeAt(ZJ)) && RJ(JJ.charCodeAt(ZJ - 1)) && ZJ--;
      let eJ = hJ(JJ, ZJ);
      for (ZJ += CJ(eJ); ZJ < JJ.length;) {
        let sJ = hJ(JJ, ZJ);
        if (eJ == PJ || sJ == PJ || cJ && nJ(sJ)) ZJ += CJ(sJ), eJ = sJ;
        else {
          if (!WJ(sJ)) break;
          {
            let cJ = 0,
              eJ = ZJ - 2;
            for (; eJ >= 0 && WJ(hJ(JJ, eJ));) cJ++, eJ -= 2;
            if (cJ % 2 == 0) break;
            ZJ += 2
          }
        }
      }
      return ZJ
    }

    function iJ(JJ, ZJ, cJ) {
      for (; ZJ > 0;) {
        let eJ = FJ(JJ, ZJ - 2, cJ);
        if (eJ < ZJ) return eJ;
        ZJ--
      }
      return 0
    }

    function hJ(JJ, ZJ) {
      let cJ = JJ.charCodeAt(ZJ);
      if (!RJ(cJ) || ZJ + 1 == JJ.length) return cJ;
      let eJ = JJ.charCodeAt(ZJ + 1);
      return SJ(eJ) ? eJ - 56320 + (cJ - 55296 << 10) + 65536 : cJ
    }

    function SJ(JJ) {
      return JJ >= 56320 && JJ < 57344
    }

    function RJ(JJ) {
      return JJ >= 55296 && JJ < 56320
    }

    function CJ(JJ) {
      return JJ < 65536 ? 1 : 2
    }
    class tJ {
      lineAt(JJ) {
        if (JJ < 0 || JJ > this.length) throw new RangeError(`Invalid position ${JJ} in document of length ${this.length}`);
        return this.lineInner(JJ, !1, 1, 0)
      }
      line(JJ) {
        if (JJ < 1 || JJ > this.lines) throw new RangeError(`Invalid line number ${JJ} in ${this.lines}-line document`);
        return this.lineInner(JJ, !0, 1, 0)
      }
      replace(JJ, ZJ, cJ) {
        [JJ, ZJ] = bJ(this, JJ, ZJ);
        let eJ = [];
        return this.decompose(0, JJ, eJ, 2), cJ.length && cJ.decompose(0, cJ.length, eJ, 3), this.decompose(ZJ, this.length, eJ, 1), pJ.from(eJ, this.length - (ZJ - JJ) + cJ.length)
      }
      append(JJ) {
        return this.replace(this.length, this.length, JJ)
      }
      slice(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [JJ, ZJ] = bJ(this, JJ, ZJ);
        let cJ = [];
        return this.decompose(JJ, ZJ, cJ, 0), pJ.from(cJ, ZJ - JJ)
      }
      eq(JJ) {
        if (JJ == this) return !0;
        if (JJ.length != this.length || JJ.lines != this.lines) return !1;
        let ZJ = this.scanIdentical(JJ, 1),
          cJ = this.length - this.scanIdentical(JJ, -1),
          eJ = new IJ(this),
          sJ = new IJ(JJ);
        for (let nJ = ZJ, WJ = ZJ;;) {
          if (eJ.next(nJ), sJ.next(nJ), nJ = 0, eJ.lineBreak != sJ.lineBreak || eJ.done != sJ.done || eJ.value != sJ.value) return !1;
          if (WJ += eJ.value.length, eJ.done || WJ >= cJ) return !0
        }
      }
      iter() {
        return new IJ(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new wJ(this, JJ, ZJ)
      }
      iterLines(JJ, ZJ) {
        let cJ;
        if (null == JJ) cJ = this.iter();
        else {
          null == ZJ && (ZJ = this.lines + 1);
          let eJ = this.line(JJ).from;
          cJ = this.iterRange(eJ, Math.max(eJ, ZJ == this.lines + 1 ? this.length : ZJ <= 1 ? 0 : this.line(ZJ - 1).to))
        }
        return new LJ(cJ)
      }
      toString() {
        return this.sliceString(0)
      }
      toJSON() {
        let JJ = [];
        return this.flatten(JJ), JJ
      }
      constructor() {}
      static of (JJ) {
        if (0 == JJ.length) throw new RangeError("A document must have at least one line");
        return 1 != JJ.length || JJ[0] ? JJ.length <= 32 ? new gJ(JJ) : pJ.from(gJ.split(JJ, [])) : tJ.empty
      }
    }
    class gJ extends tJ {
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(JJ) {
          let ZJ = -1;
          for (let cJ of JJ) ZJ += cJ.length + 1;
          return ZJ
        }(JJ);
        super(), this.text = JJ, this.length = ZJ
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(JJ, ZJ, cJ, eJ) {
        for (let sJ = 0;; sJ++) {
          let nJ = this.text[sJ],
            WJ = eJ + nJ.length;
          if ((ZJ ? cJ : WJ) >= JJ) return new AJ(eJ, WJ, cJ, nJ);
          eJ = WJ + 1, cJ++
        }
      }
      decompose(JJ, ZJ, cJ, eJ) {
        let sJ = JJ <= 0 && ZJ >= this.length ? this : new gJ(jJ(this.text, JJ, ZJ), Math.min(ZJ, this.length) - Math.max(0, JJ));
        if (1 & eJ) {
          let JJ = cJ.pop(),
            ZJ = qJ(sJ.text, JJ.text.slice(), 0, sJ.length);
          if (ZJ.length <= 32) cJ.push(new gJ(ZJ, JJ.length + sJ.length));
          else {
            let JJ = ZJ.length >> 1;
            cJ.push(new gJ(ZJ.slice(0, JJ)), new gJ(ZJ.slice(JJ)))
          }
        } else cJ.push(sJ)
      }
      replace(JJ, ZJ, cJ) {
        if (!(cJ instanceof gJ)) return super.replace(JJ, ZJ, cJ);
        [JJ, ZJ] = bJ(this, JJ, ZJ);
        let eJ = qJ(this.text, qJ(cJ.text, jJ(this.text, 0, JJ)), ZJ),
          sJ = this.length + cJ.length - (ZJ - JJ);
        return eJ.length <= 32 ? new gJ(eJ, sJ) : pJ.from(gJ.split(eJ, []), sJ)
      }
      sliceString(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [JJ, ZJ] = bJ(this, JJ, ZJ);
        let eJ = "";
        for (let sJ = 0, nJ = 0; sJ <= ZJ && nJ < this.text.length; nJ++) {
          let WJ = this.text[nJ],
            PJ = sJ + WJ.length;
          sJ > JJ && nJ && (eJ += cJ), JJ < PJ && ZJ > sJ && (eJ += WJ.slice(Math.max(0, JJ - sJ), ZJ - sJ)), sJ = PJ + 1
        }
        return eJ
      }
      flatten(JJ) {
        for (let ZJ of this.text) JJ.push(ZJ)
      }
      scanIdentical() {
        return 0
      }
      static split(JJ, ZJ) {
        let cJ = [],
          eJ = -1;
        for (let sJ of JJ) cJ.push(sJ), eJ += sJ.length + 1, 32 == cJ.length && (ZJ.push(new gJ(cJ, eJ)), cJ = [], eJ = -1);
        return eJ > -1 && ZJ.push(new gJ(cJ, eJ)), ZJ
      }
    }
    class pJ extends tJ {
      constructor(JJ, ZJ) {
        super(), this.children = JJ, this.length = ZJ, this.lines = 0;
        for (let cJ of JJ) this.lines += cJ.lines
      }
      lineInner(JJ, ZJ, cJ, eJ) {
        for (let sJ = 0;; sJ++) {
          let nJ = this.children[sJ],
            WJ = eJ + nJ.length,
            PJ = cJ + nJ.lines - 1;
          if ((ZJ ? PJ : WJ) >= JJ) return nJ.lineInner(JJ, ZJ, cJ, eJ);
          eJ = WJ + 1, cJ = PJ + 1
        }
      }
      decompose(JJ, ZJ, cJ, eJ) {
        for (let sJ = 0, nJ = 0; nJ <= ZJ && sJ < this.children.length; sJ++) {
          let WJ = this.children[sJ],
            PJ = nJ + WJ.length;
          if (JJ <= PJ && ZJ >= nJ) {
            let sJ = eJ & ((nJ <= JJ ? 1 : 0) | (PJ >= ZJ ? 2 : 0));
            nJ >= JJ && PJ <= ZJ && !sJ ? cJ.push(WJ) : WJ.decompose(JJ - nJ, ZJ - nJ, cJ, sJ)
          }
          nJ = PJ + 1
        }
      }
      replace(JJ, ZJ, cJ) {
        if ([JJ, ZJ] = bJ(this, JJ, ZJ), cJ.lines < this.lines)
          for (let eJ = 0, sJ = 0; eJ < this.children.length; eJ++) {
            let nJ = this.children[eJ],
              WJ = sJ + nJ.length;
            if (JJ >= sJ && ZJ <= WJ) {
              let PJ = nJ.replace(JJ - sJ, ZJ - sJ, cJ),
                xJ = this.lines - nJ.lines + PJ.lines;
              if (PJ.lines < xJ >> 4 && PJ.lines > xJ >> 6) {
                let sJ = this.children.slice();
                return sJ[eJ] = PJ, new pJ(sJ, this.length - (ZJ - JJ) + cJ.length)
              }
              return super.replace(sJ, WJ, PJ)
            }
            sJ = WJ + 1
          }
        return super.replace(JJ, ZJ, cJ)
      }
      sliceString(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [JJ, ZJ] = bJ(this, JJ, ZJ);
        let eJ = "";
        for (let sJ = 0, nJ = 0; sJ < this.children.length && nJ <= ZJ; sJ++) {
          let WJ = this.children[sJ],
            PJ = nJ + WJ.length;
          nJ > JJ && sJ && (eJ += cJ), JJ < PJ && ZJ > nJ && (eJ += WJ.sliceString(JJ - nJ, ZJ - nJ, cJ)), nJ = PJ + 1
        }
        return eJ
      }
      flatten(JJ) {
        for (let ZJ of this.children) ZJ.flatten(JJ)
      }
      scanIdentical(JJ, ZJ) {
        if (!(JJ instanceof pJ)) return 0;
        let cJ = 0,
          [eJ, sJ, nJ, WJ] = ZJ > 0 ? [0, 0, this.children.length, JJ.children.length] : [this.children.length - 1, JJ.children.length - 1, -1, -1];
        for (;; eJ += ZJ, sJ += ZJ) {
          if (eJ == nJ || sJ == WJ) return cJ;
          let PJ = this.children[eJ],
            xJ = JJ.children[sJ];
          if (PJ != xJ) return cJ + PJ.scanIdentical(xJ, ZJ);
          cJ += PJ.length + 1
        }
      }
      static from(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JJ.reduce(((JJ, ZJ) => JJ + ZJ.length + 1), -1),
          cJ = 0;
        for (let SJ of JJ) cJ += SJ.lines;
        if (cJ < 32) {
          let cJ = [];
          for (let ZJ of JJ) ZJ.flatten(cJ);
          return new gJ(cJ, ZJ)
        }
        let eJ = Math.max(32, cJ >> 5),
          sJ = eJ << 1,
          nJ = eJ >> 1,
          WJ = [],
          PJ = 0,
          xJ = -1,
          FJ = [];

        function iJ(JJ) {
          let ZJ;
          if (JJ.lines > sJ && JJ instanceof pJ)
            for (let cJ of JJ.children) iJ(cJ);
          else JJ.lines > nJ && (PJ > nJ || !PJ) ? (hJ(), WJ.push(JJ)) : JJ instanceof gJ && PJ && (ZJ = FJ[FJ.length - 1]) instanceof gJ && JJ.lines + ZJ.lines <= 32 ? (PJ += JJ.lines, xJ += JJ.length + 1, FJ[FJ.length - 1] = new gJ(ZJ.text.concat(JJ.text), ZJ.length + 1 + JJ.length)) : (PJ + JJ.lines > eJ && hJ(), PJ += JJ.lines, xJ += JJ.length + 1, FJ.push(JJ))
        }

        function hJ() {
          0 != PJ && (WJ.push(1 == FJ.length ? FJ[0] : pJ.from(FJ, xJ)), xJ = -1, PJ = FJ.length = 0)
        }
        for (let SJ of JJ) iJ(SJ);
        return hJ(), 1 == WJ.length ? WJ[0] : new pJ(WJ, ZJ)
      }
    }

    function qJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let sJ = 0, nJ = 0, WJ = !0; nJ < JJ.length && sJ <= eJ; nJ++) {
        let PJ = JJ[nJ],
          xJ = sJ + PJ.length;
        xJ >= cJ && (xJ > eJ && (PJ = PJ.slice(0, eJ - sJ)), sJ < cJ && (PJ = PJ.slice(cJ - sJ)), WJ ? (ZJ[ZJ.length - 1] += PJ, WJ = !1) : ZJ.push(PJ)), sJ = xJ + 1
      }
      return ZJ
    }

    function jJ(JJ, ZJ, cJ) {
      return qJ(JJ, [""], ZJ, cJ)
    }
    tJ.empty = new gJ([""], 0);
    class IJ {
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = ZJ, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [JJ], this.offsets = [ZJ > 0 ? 1 : (JJ instanceof gJ ? JJ.text.length : JJ.children.length) << 1]
      }
      nextInner(JJ, ZJ) {
        for (this.done = this.lineBreak = !1;;) {
          let cJ = this.nodes.length - 1,
            eJ = this.nodes[cJ],
            sJ = this.offsets[cJ],
            nJ = sJ >> 1,
            WJ = eJ instanceof gJ ? eJ.text.length : eJ.children.length;
          if (nJ == (ZJ > 0 ? WJ : 0)) {
            if (0 == cJ) return this.done = !0, this.value = "", this;
            ZJ > 0 && this.offsets[cJ - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & sJ) == (ZJ > 0 ? 0 : 1)) {
            if (this.offsets[cJ] += ZJ, 0 == JJ) return this.lineBreak = !0, this.value = "\n", this;
            JJ--
          } else if (eJ instanceof gJ) {
            let sJ = eJ.text[nJ + (ZJ < 0 ? -1 : 0)];
            if (this.offsets[cJ] += ZJ, sJ.length > Math.max(0, JJ)) return this.value = 0 == JJ ? sJ : ZJ > 0 ? sJ.slice(JJ) : sJ.slice(0, sJ.length - JJ), this;
            JJ -= sJ.length
          } else {
            let sJ = eJ.children[nJ + (ZJ < 0 ? -1 : 0)];
            JJ > sJ.length ? (JJ -= sJ.length, this.offsets[cJ] += ZJ) : (ZJ < 0 && this.offsets[cJ]--, this.nodes.push(sJ), this.offsets.push(ZJ > 0 ? 1 : (sJ instanceof gJ ? sJ.text.length : sJ.children.length) << 1))
          }
        }
      }
      next() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return JJ < 0 && (this.nextInner(-JJ, -this.dir), JJ = this.value.length), this.nextInner(JJ, this.dir)
      }
    }
    class wJ {
      constructor(JJ, ZJ, cJ) {
        this.value = "", this.done = !1, this.cursor = new IJ(JJ, ZJ > cJ ? -1 : 1), this.pos = ZJ > cJ ? JJ.length : 0, this.from = Math.min(ZJ, cJ), this.to = Math.max(ZJ, cJ)
      }
      nextInner(JJ, ZJ) {
        if (ZJ < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        JJ += Math.max(0, ZJ < 0 ? this.pos - this.to : this.from - this.pos);
        let cJ = ZJ < 0 ? this.pos - this.from : this.to - this.pos;
        JJ > cJ && (JJ = cJ), cJ -= JJ;
        let {
          value: eJ
        } = this.cursor.next(JJ);
        return this.pos += (eJ.length + JJ) * ZJ, this.value = eJ.length <= cJ ? eJ : ZJ < 0 ? eJ.slice(eJ.length - cJ) : eJ.slice(0, cJ), this.done = !this.value, this
      }
      next() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return JJ < 0 ? JJ = Math.max(JJ, this.from - this.pos) : JJ > 0 && (JJ = Math.min(JJ, this.to - this.pos)), this.nextInner(JJ, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class LJ {
      constructor(JJ) {
        this.inner = JJ, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: ZJ,
            lineBreak: cJ,
            value: eJ
          } = this.inner.next(JJ);
        return ZJ && this.afterBreak ? (this.value = "", this.afterBreak = !1) : ZJ ? (this.done = !0, this.value = "") : cJ ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = eJ, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (tJ.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, IJ.prototype[Symbol.iterator] = wJ.prototype[Symbol.iterator] = LJ.prototype[Symbol.iterator] = function() {
      return this
    });
    class AJ {
      constructor(JJ, ZJ, cJ, eJ) {
        this.from = JJ, this.to = ZJ, this.number = cJ, this.text = eJ
      }
      get length() {
        return this.to - this.from
      }
    }

    function bJ(JJ, ZJ, cJ) {
      return [ZJ = Math.max(0, Math.min(JJ.length, ZJ)), Math.max(ZJ, Math.min(JJ.length, cJ))]
    }

    function EJ(JJ, ZJ) {
      return xJ(JJ, ZJ, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function HJ(JJ, ZJ) {
      let cJ = JJ.charCodeAt(ZJ);
      if (!((eJ = cJ) >= 55296 && eJ < 56320) || ZJ + 1 == JJ.length) return cJ;
      var eJ;
      let sJ = JJ.charCodeAt(ZJ + 1);
      return function(JJ) {
        return JJ >= 56320 && JJ < 57344
      }(sJ) ? sJ - 56320 + (cJ - 55296 << 10) + 65536 : cJ
    }

    function aJ(JJ) {
      return JJ <= 65535 ? String.fromCharCode(JJ) : (JJ -= 65536, String.fromCharCode(55296 + (JJ >> 10), 56320 + (1023 & JJ)))
    }

    function vJ(JJ) {
      return JJ < 65536 ? 1 : 2
    }
    const zJ = /\r\n?|\n/;
    var QJ = function(JJ) {
      return JJ[JJ.Simple = 0] = "Simple", JJ[JJ.TrackDel = 1] = "TrackDel", JJ[JJ.TrackBefore = 2] = "TrackBefore", JJ[JJ.TrackAfter = 3] = "TrackAfter", JJ
    }(QJ || (QJ = {}));
    class VJ {
      constructor(JJ) {
        this.sections = JJ
      }
      get length() {
        let JJ = 0;
        for (let ZJ = 0; ZJ < this.sections.length; ZJ += 2) JJ += this.sections[ZJ];
        return JJ
      }
      get newLength() {
        let JJ = 0;
        for (let ZJ = 0; ZJ < this.sections.length; ZJ += 2) {
          let cJ = this.sections[ZJ + 1];
          JJ += cJ < 0 ? this.sections[ZJ] : cJ
        }
        return JJ
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(JJ) {
        for (let ZJ = 0, cJ = 0, eJ = 0; ZJ < this.sections.length;) {
          let sJ = this.sections[ZJ++],
            nJ = this.sections[ZJ++];
          nJ < 0 ? (JJ(cJ, eJ, sJ), eJ += sJ) : eJ += nJ, cJ += sJ
        }
      }
      iterChangedRanges(JJ) {
        MJ(this, JJ, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let JJ = [];
        for (let ZJ = 0; ZJ < this.sections.length;) {
          let cJ = this.sections[ZJ++],
            eJ = this.sections[ZJ++];
          eJ < 0 ? JJ.push(cJ, eJ) : JJ.push(eJ, cJ)
        }
        return new VJ(JJ)
      }
      composeDesc(JJ) {
        return this.empty ? JJ : JJ.empty ? this : uJ(this, JJ)
      }
      mapDesc(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return JJ.empty ? this : YJ(this, JJ, ZJ)
      }
      mapPos(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : QJ.Simple,
          eJ = 0,
          sJ = 0;
        for (let nJ = 0; nJ < this.sections.length;) {
          let WJ = this.sections[nJ++],
            PJ = this.sections[nJ++],
            xJ = eJ + WJ;
          if (PJ < 0) {
            if (xJ > JJ) return sJ + (JJ - eJ);
            sJ += WJ
          } else {
            if (cJ != QJ.Simple && xJ >= JJ && (cJ == QJ.TrackDel && eJ < JJ && xJ > JJ || cJ == QJ.TrackBefore && eJ < JJ || cJ == QJ.TrackAfter && xJ > JJ)) return null;
            if (xJ > JJ || xJ == JJ && ZJ < 0 && !WJ) return JJ == eJ || ZJ < 0 ? sJ : sJ + PJ;
            sJ += PJ
          }
          eJ = xJ
        }
        if (JJ > eJ) throw new RangeError(`Position ${JJ} is out of range for changeset of length ${eJ}`);
        return sJ
      }
      touchesRange(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JJ;
        for (let cJ = 0, eJ = 0; cJ < this.sections.length && eJ <= ZJ;) {
          let sJ = eJ + this.sections[cJ++];
          if (this.sections[cJ++] >= 0 && eJ <= ZJ && sJ >= JJ) return !(eJ < JJ && sJ > ZJ) || "cover";
          eJ = sJ
        }
        return !1
      }
      toString() {
        let JJ = "";
        for (let ZJ = 0; ZJ < this.sections.length;) {
          let cJ = this.sections[ZJ++],
            eJ = this.sections[ZJ++];
          JJ += (JJ ? " " : "") + cJ + (eJ >= 0 ? ":" + eJ : "")
        }
        return JJ
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(JJ) {
        if (!Array.isArray(JJ) || JJ.length % 2 || JJ.some((JJ => "number" != typeof JJ))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new VJ(JJ)
      }
      static create(JJ) {
        return new VJ(JJ)
      }
    }
    class GJ extends VJ {
      constructor(JJ, ZJ) {
        super(JJ), this.inserted = ZJ
      }
      apply(JJ) {
        if (this.length != JJ.length) throw new RangeError("Applying change set to a document with the wrong length");
        return MJ(this, ((ZJ, cJ, eJ, sJ, nJ) => JJ = JJ.replace(eJ, eJ + (cJ - ZJ), nJ)), !1), JJ
      }
      mapDesc(JJ) {
        return YJ(this, JJ, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(JJ) {
        let ZJ = this.sections.slice(),
          cJ = [];
        for (let eJ = 0, sJ = 0; eJ < ZJ.length; eJ += 2) {
          let nJ = ZJ[eJ],
            WJ = ZJ[eJ + 1];
          if (WJ >= 0) {
            ZJ[eJ] = WJ, ZJ[eJ + 1] = nJ;
            let PJ = eJ >> 1;
            for (; cJ.length < PJ;) cJ.push(tJ.empty);
            cJ.push(nJ ? JJ.slice(sJ, sJ + nJ) : tJ.empty)
          }
          sJ += nJ
        }
        return new GJ(ZJ, cJ)
      }
      compose(JJ) {
        return this.empty ? JJ : JJ.empty ? this : uJ(this, JJ, !0)
      }
      map(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return JJ.empty ? this : YJ(this, JJ, ZJ, !0)
      }
      iterChanges(JJ) {
        MJ(this, JJ, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return VJ.create(this.sections)
      }
      filter(JJ) {
        let ZJ = [],
          cJ = [],
          eJ = [],
          sJ = new OJ(this);
        JJ: for (let nJ = 0, WJ = 0;;) {
          let PJ = nJ == JJ.length ? 1e9 : JJ[nJ++];
          for (; WJ < PJ || WJ == PJ && 0 == sJ.len;) {
            if (sJ.done) break JJ;
            let JJ = Math.min(sJ.len, PJ - WJ);
            kJ(eJ, JJ, -1);
            let nJ = -1 == sJ.ins ? -1 : 0 == sJ.off ? sJ.ins : 0;
            kJ(ZJ, JJ, nJ), nJ > 0 && dJ(cJ, ZJ, sJ.text), sJ.forward(JJ), WJ += JJ
          }
          let xJ = JJ[nJ++];
          for (; WJ < xJ;) {
            if (sJ.done) break JJ;
            let JJ = Math.min(sJ.len, xJ - WJ);
            kJ(ZJ, JJ, -1), kJ(eJ, JJ, -1 == sJ.ins ? -1 : 0 == sJ.off ? sJ.ins : 0), sJ.forward(JJ), WJ += JJ
          }
        }
        return {
          changes: new GJ(ZJ, cJ),
          filtered: VJ.create(eJ)
        }
      }
      toJSON() {
        let JJ = [];
        for (let ZJ = 0; ZJ < this.sections.length; ZJ += 2) {
          let cJ = this.sections[ZJ],
            eJ = this.sections[ZJ + 1];
          eJ < 0 ? JJ.push(cJ) : 0 == eJ ? JJ.push([cJ]) : JJ.push([cJ].concat(this.inserted[ZJ >> 1].toJSON()))
        }
        return JJ
      }
      static of (JJ, ZJ, cJ) {
        let eJ = [],
          sJ = [],
          nJ = 0,
          WJ = null;

        function PJ() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !eJ.length) return;
          nJ < ZJ && kJ(eJ, ZJ - nJ, -1);
          let JJ = new GJ(eJ, sJ);
          WJ = WJ ? WJ.compose(JJ.map(WJ)) : JJ, eJ = [], sJ = [], nJ = 0
        }
        return function JJ(xJ) {
          if (Array.isArray(xJ))
            for (let ZJ of xJ) JJ(ZJ);
          else if (xJ instanceof GJ) {
            if (xJ.length != ZJ) throw new RangeError(`Mismatched change set length (got ${xJ.length}, expected ${ZJ})`);
            PJ(), WJ = WJ ? WJ.compose(xJ.map(WJ)) : xJ
          } else {
            let {
              from: JJ,
              to: WJ = JJ,
              insert: FJ
            } = xJ;
            if (JJ > WJ || JJ < 0 || WJ > ZJ) throw new RangeError(`Invalid change range ${JJ} to ${WJ} (in doc of length ${ZJ})`);
            let iJ = FJ ? "string" == typeof FJ ? tJ.of(FJ.split(cJ || zJ)) : FJ : tJ.empty,
              hJ = iJ.length;
            if (JJ == WJ && 0 == hJ) return;
            JJ < nJ && PJ(), JJ > nJ && kJ(eJ, JJ - nJ, -1), kJ(eJ, WJ - JJ, hJ), dJ(sJ, eJ, iJ), nJ = WJ
          }
        }(JJ), PJ(!WJ), WJ
      }
      static empty(JJ) {
        return new GJ(JJ ? [JJ, -1] : [], [])
      }
      static fromJSON(JJ) {
        if (!Array.isArray(JJ)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let ZJ = [],
          cJ = [];
        for (let eJ = 0; eJ < JJ.length; eJ++) {
          let sJ = JJ[eJ];
          if ("number" == typeof sJ) ZJ.push(sJ, -1);
          else {
            if (!Array.isArray(sJ) || "number" != typeof sJ[0] || sJ.some(((JJ, ZJ) => ZJ && "string" != typeof JJ))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == sJ.length) ZJ.push(sJ[0], 0);
            else {
              for (; cJ.length < eJ;) cJ.push(tJ.empty);
              cJ[eJ] = tJ.of(sJ.slice(1)), ZJ.push(sJ[0], cJ[eJ].length)
            }
          }
        }
        return new GJ(ZJ, cJ)
      }
      static createSet(JJ, ZJ) {
        return new GJ(JJ, ZJ)
      }
    }

    function kJ(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == ZJ && cJ <= 0) return;
      let sJ = JJ.length - 2;
      sJ >= 0 && cJ <= 0 && cJ == JJ[sJ + 1] ? JJ[sJ] += ZJ : sJ >= 0 && 0 == ZJ && 0 == JJ[sJ] ? JJ[sJ + 1] += cJ : eJ ? (JJ[sJ] += ZJ, JJ[sJ + 1] += cJ) : JJ.push(ZJ, cJ)
    }

    function dJ(JJ, ZJ, cJ) {
      if (0 == cJ.length) return;
      let eJ = ZJ.length - 2 >> 1;
      if (eJ < JJ.length) JJ[JJ.length - 1] = JJ[JJ.length - 1].append(cJ);
      else {
        for (; JJ.length < eJ;) JJ.push(tJ.empty);
        JJ.push(cJ)
      }
    }

    function MJ(JJ, ZJ, cJ) {
      let eJ = JJ.inserted;
      for (let sJ = 0, nJ = 0, WJ = 0; WJ < JJ.sections.length;) {
        let PJ = JJ.sections[WJ++],
          xJ = JJ.sections[WJ++];
        if (xJ < 0) sJ += PJ, nJ += PJ;
        else {
          let FJ = sJ,
            iJ = nJ,
            hJ = tJ.empty;
          for (; FJ += PJ, iJ += xJ, xJ && eJ && (hJ = hJ.append(eJ[WJ - 2 >> 1])), !(cJ || WJ == JJ.sections.length || JJ.sections[WJ + 1] < 0);) PJ = JJ.sections[WJ++], xJ = JJ.sections[WJ++];
          ZJ(sJ, FJ, nJ, iJ, hJ), sJ = FJ, nJ = iJ
        }
      }
    }

    function YJ(JJ, ZJ, cJ) {
      let eJ = [],
        sJ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        nJ = new OJ(JJ),
        WJ = new OJ(ZJ),
        PJ = 0;
      for (let xJ = -1;;) {
        if (++PJ > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (nJ.done && WJ.len || WJ.done && nJ.len) throw new Error("Mismatched change set lengths");
        if (-1 == nJ.ins && -1 == WJ.ins) {
          let JJ = Math.min(nJ.len, WJ.len);
          kJ(eJ, JJ, -1), nJ.forward(JJ), WJ.forward(JJ)
        } else if (WJ.ins >= 0 && (nJ.ins < 0 || xJ == nJ.i || 0 == nJ.off && (WJ.len < nJ.len || WJ.len == nJ.len && !cJ))) {
          let JJ = WJ.len;
          for (kJ(eJ, WJ.ins, -1); JJ;) {
            if (++PJ > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let ZJ = Math.min(nJ.len, JJ);
            nJ.ins >= 0 && xJ < nJ.i && nJ.len <= ZJ && (kJ(eJ, 0, nJ.ins), sJ && dJ(sJ, eJ, nJ.text), xJ = nJ.i), nJ.forward(ZJ), JJ -= ZJ
          }
          WJ.next()
        } else {
          if (!(nJ.ins >= 0)) {
            if (nJ.done && WJ.done) return sJ ? GJ.createSet(eJ, sJ) : VJ.create(eJ);
            throw new Error("Mismatched change set lengths")
          } {
            let JJ = 0,
              ZJ = nJ.len;
            for (; ZJ;) {
              if (++PJ > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == WJ.ins) {
                let cJ = Math.min(ZJ, WJ.len);
                JJ += cJ, ZJ -= cJ, WJ.forward(cJ)
              } else {
                if (!(0 == WJ.ins && WJ.len < ZJ)) break;
                ZJ -= WJ.len, WJ.next()
              }
            }
            kJ(eJ, JJ, xJ < nJ.i ? nJ.ins : 0), sJ && xJ < nJ.i && dJ(sJ, eJ, nJ.text), xJ = nJ.i, nJ.forward(nJ.len - ZJ)
          }
        }
      }
    }

    function uJ(JJ, ZJ) {
      let cJ = [],
        eJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        sJ = new OJ(JJ),
        nJ = new OJ(ZJ),
        WJ = 0;
      for (let PJ = !1;;) {
        if (++WJ > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (sJ.done && nJ.done) return eJ ? GJ.createSet(cJ, eJ) : VJ.create(cJ);
        if (0 == sJ.ins) kJ(cJ, sJ.len, 0, PJ), sJ.next();
        else if (0 != nJ.len || nJ.done) {
          if (sJ.done || nJ.done) throw new Error("Mismatched change set lengths");
          {
            let JJ = Math.min(sJ.len2, nJ.len),
              ZJ = cJ.length;
            if (-1 == sJ.ins) {
              let ZJ = -1 == nJ.ins ? -1 : nJ.off ? 0 : nJ.ins;
              kJ(cJ, JJ, ZJ, PJ), eJ && ZJ && dJ(eJ, cJ, nJ.text)
            } else - 1 == nJ.ins ? (kJ(cJ, sJ.off ? 0 : sJ.len, JJ, PJ), eJ && dJ(eJ, cJ, sJ.textBit(JJ))) : (kJ(cJ, sJ.off ? 0 : sJ.len, nJ.off ? 0 : nJ.ins, PJ), eJ && !nJ.off && dJ(eJ, cJ, nJ.text));
            PJ = (sJ.ins > JJ || nJ.ins >= 0 && nJ.len > JJ) && (PJ || cJ.length > ZJ), sJ.forward2(JJ), nJ.forward(JJ)
          }
        } else kJ(cJ, 0, nJ.ins, PJ), eJ && dJ(eJ, cJ, nJ.text), nJ.next()
      }
    }
    class OJ {
      constructor(JJ) {
        this.set = JJ, this.i = 0, this.next()
      }
      next() {
        let {
          sections: JJ
        } = this.set;
        this.i < JJ.length ? (this.len = JJ[this.i++], this.ins = JJ[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
      }
      get done() {
        return -2 == this.ins
      }
      get len2() {
        return this.ins < 0 ? this.len : this.ins
      }
      get text() {
        let {
          inserted: JJ
        } = this.set, ZJ = this.i - 2 >> 1;
        return ZJ >= JJ.length ? tJ.empty : JJ[ZJ]
      }
      textBit(JJ) {
        let {
          inserted: ZJ
        } = this.set, cJ = this.i - 2 >> 1;
        return cJ >= ZJ.length && !JJ ? tJ.empty : ZJ[cJ].slice(this.off, null == JJ ? void 0 : this.off + JJ)
      }
      forward(JJ) {
        JJ == this.len ? this.next() : (this.len -= JJ, this.off += JJ)
      }
      forward2(JJ) {
        -1 == this.ins ? this.forward(JJ) : JJ == this.ins ? this.next() : (this.ins -= JJ, this.off += JJ)
      }
    }
    class KJ {
      constructor(JJ, ZJ, cJ) {
        this.from = JJ, this.to = ZJ, this.flags = cJ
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
        let JJ = 7 & this.flags;
        return 7 == JJ ? null : JJ
      }
      get goalColumn() {
        let JJ = this.flags >> 6;
        return 16777215 == JJ ? void 0 : JJ
      }
      map(JJ) {
        let ZJ, cJ, eJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? ZJ = cJ = JJ.mapPos(this.from, eJ) : (ZJ = JJ.mapPos(this.from, 1), cJ = JJ.mapPos(this.to, -1)), ZJ == this.from && cJ == this.to ? this : new KJ(ZJ, cJ, this.flags)
      }
      extend(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JJ,
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (JJ <= this.anchor && ZJ >= this.anchor) return lJ.range(JJ, ZJ, void 0, void 0, cJ);
        let eJ = Math.abs(JJ - this.anchor) > Math.abs(ZJ - this.anchor) ? JJ : ZJ;
        return lJ.range(this.anchor, eJ, void 0, void 0, cJ)
      }
      eq(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == JJ.anchor && this.head == JJ.head && this.goalColumn == JJ.goalColumn && (!ZJ || !this.empty || this.assoc == JJ.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(JJ) {
        if (!JJ || "number" != typeof JJ.anchor || "number" != typeof JJ.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return lJ.range(JJ.anchor, JJ.head)
      }
      static create(JJ, ZJ, cJ) {
        return new KJ(JJ, ZJ, cJ)
      }
    }
    class lJ {
      constructor(JJ, ZJ) {
        this.Mg = JJ, this.mainIndex = ZJ
      }
      map(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return JJ.empty ? this : lJ.create(this.Mg.map((cJ => cJ.map(JJ, ZJ))), this.mainIndex)
      }
      eq(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.Mg.length != JJ.Mg.length || this.mainIndex != JJ.mainIndex) return !1;
        for (let cJ = 0; cJ < this.Mg.length; cJ++)
          if (!this.Mg[cJ].eq(JJ.Mg[cJ], ZJ)) return !1;
        return !0
      }
      get main() {
        return this.Mg[this.mainIndex]
      }
      asSingle() {
        return 1 == this.Mg.length ? this : new lJ([this.main], 0)
      }
      addRange(JJ) {
        let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return lJ.create([JJ].concat(this.Mg), ZJ ? 0 : this.mainIndex + 1)
      }
      replaceRange(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          cJ = this.Mg.slice();
        return cJ[ZJ] = JJ, lJ.create(cJ, this.mainIndex)
      }
      toJSON() {
        return {
          Mg: this.Mg.map((JJ => JJ.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(JJ) {
        if (!JJ || !Array.isArray(JJ.Mg) || "number" != typeof JJ.main || JJ.main >= JJ.Mg.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new lJ(JJ.Mg.map((JJ => KJ.fromJSON(JJ))), JJ.main)
      }
      static single(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JJ;
        return new lJ([lJ.range(JJ, ZJ)], 0)
      }
      static create(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == JJ.length) throw new RangeError("A selection needs at least one range");
        for (let cJ = 0, eJ = 0; eJ < JJ.length; eJ++) {
          let sJ = JJ[eJ];
          if (sJ.empty ? sJ.from <= cJ : sJ.from < cJ) return lJ.normalized(JJ.slice(), ZJ);
          cJ = sJ.to
        }
        return new lJ(JJ, ZJ)
      }
      static cursor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          cJ = arguments.length > 2 ? arguments[2] : void 0,
          eJ = arguments.length > 3 ? arguments[3] : void 0;
        return KJ.create(JJ, JJ, (0 == ZJ ? 0 : ZJ < 0 ? 8 : 16) | (null == cJ ? 7 : Math.min(6, cJ)) | (null !== eJ && void 0 !== eJ ? eJ : 16777215) << 6)
      }
      static range(JJ, ZJ, cJ, eJ, sJ) {
        let nJ = (null !== cJ && void 0 !== cJ ? cJ : 16777215) << 6 | (null == eJ ? 7 : Math.min(6, eJ));
        return sJ || JJ == ZJ || (sJ = ZJ < JJ ? 1 : -1), ZJ < JJ ? KJ.create(ZJ, JJ, 48 | nJ) : KJ.create(JJ, ZJ, (sJ ? sJ < 0 ? 8 : 16 : 0) | nJ)
      }
      static normalized(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          cJ = JJ[ZJ];
        JJ.sort(((JJ, ZJ) => JJ.from - ZJ.from)), ZJ = JJ.indexOf(cJ);
        for (let eJ = 1; eJ < JJ.length; eJ++) {
          let cJ = JJ[eJ],
            sJ = JJ[eJ - 1];
          if (cJ.empty ? cJ.from <= sJ.to : cJ.from < sJ.to) {
            let nJ = sJ.from,
              WJ = Math.max(cJ.to, sJ.to);
            eJ <= ZJ && ZJ--, JJ.splice(--eJ, 2, cJ.anchor > cJ.head ? lJ.range(WJ, nJ) : lJ.range(nJ, WJ))
          }
        }
        return new lJ(JJ, ZJ)
      }
    }

    function NJ(JJ, ZJ) {
      for (let cJ of JJ.Mg)
        if (cJ.to > ZJ) throw new RangeError("Selection points outside of document")
    }
    let yJ = 0;
    class DJ {
      constructor(JJ, ZJ, cJ, eJ, sJ) {
        this.combine = JJ, this.compareInput = ZJ, this.compare = cJ, this.isStatic = eJ, this.id = yJ++, this.default = JJ([]), this.extensions = "function" == typeof sJ ? sJ(this) : sJ
      }
      get reader() {
        return this
      }
      static define() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new DJ(JJ.combine || (JJ => JJ), JJ.compareInput || ((JJ, ZJ) => JJ === ZJ), JJ.compare || (JJ.combine ? (JJ, ZJ) => JJ === ZJ : BJ), !!JJ.static, JJ.enables)
      }
      of(JJ) {
        return new rJ([], this, 0, JJ)
      }
      compute(JJ, ZJ) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new rJ(JJ, this, 1, ZJ)
      }
      computeN(JJ, ZJ) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new rJ(JJ, this, 2, ZJ)
      }
      from(JJ, ZJ) {
        return ZJ || (ZJ = JJ => JJ), this.compute([JJ], (cJ => ZJ(cJ.field(JJ))))
      }
    }

    function BJ(JJ, ZJ) {
      return JJ == ZJ || JJ.length == ZJ.length && JJ.every(((JJ, cJ) => JJ === ZJ[cJ]))
    }
    class rJ {
      constructor(JJ, ZJ, cJ, eJ) {
        this.dependencies = JJ, this.facet = ZJ, this.type = cJ, this.value = eJ, this.id = yJ++
      }
      dynamicSlot(JJ) {
        var ZJ;
        let cJ = this.value,
          eJ = this.facet.compareInput,
          sJ = this.id,
          nJ = JJ[sJ] >> 1,
          WJ = 2 == this.type,
          PJ = !1,
          xJ = !1,
          FJ = [];
        for (let iJ of this.dependencies) "doc" == iJ ? PJ = !0 : "selection" == iJ ? xJ = !0 : 0 == (1 & (null !== (ZJ = JJ[iJ.id]) && void 0 !== ZJ ? ZJ : 1)) && FJ.push(JJ[iJ.id]);
        return {
          create: JJ => (JJ.values[nJ] = cJ(JJ), 1),
          update(JJ, ZJ) {
            if (PJ && ZJ.docChanged || xJ && (ZJ.docChanged || ZJ.selection) || fJ(JJ, FJ)) {
              let ZJ = cJ(JJ);
              if (WJ ? !mJ(ZJ, JJ.values[nJ], eJ) : !eJ(ZJ, JJ.values[nJ])) return JJ.values[nJ] = ZJ, 1
            }
            return 0
          },
          reconfigure: (JJ, ZJ) => {
            let PJ, xJ = ZJ.config.address[sJ];
            if (null != xJ) {
              let sJ = iZ(ZJ, xJ);
              if (this.dependencies.every((cJ => cJ instanceof DJ ? ZJ.facet(cJ) === JJ.facet(cJ) : !(cJ instanceof TJ) || ZJ.field(cJ, !1) == JJ.field(cJ, !1))) || (WJ ? mJ(PJ = cJ(JJ), sJ, eJ) : eJ(PJ = cJ(JJ), sJ))) return JJ.values[nJ] = sJ, 0
            } else PJ = cJ(JJ);
            return JJ.values[nJ] = PJ, 1
          }
        }
      }
    }

    function mJ(JJ, ZJ, cJ) {
      if (JJ.length != ZJ.length) return !1;
      for (let eJ = 0; eJ < JJ.length; eJ++)
        if (!cJ(JJ[eJ], ZJ[eJ])) return !1;
      return !0
    }

    function fJ(JJ, ZJ) {
      let cJ = !1;
      for (let eJ of ZJ) 1 & FZ(JJ, eJ) && (cJ = !0);
      return cJ
    }

    function XJ(JJ, ZJ, cJ) {
      let eJ = cJ.map((ZJ => JJ[ZJ.id])),
        sJ = cJ.map((JJ => JJ.type)),
        nJ = eJ.filter((JJ => !(1 & JJ))),
        WJ = JJ[ZJ.id] >> 1;

      function PJ(JJ) {
        let cJ = [];
        for (let ZJ = 0; ZJ < eJ.length; ZJ++) {
          let nJ = iZ(JJ, eJ[ZJ]);
          if (2 == sJ[ZJ])
            for (let JJ of nJ) cJ.push(JJ);
          else cJ.push(nJ)
        }
        return ZJ.combine(cJ)
      }
      return {
        create(JJ) {
          for (let ZJ of eJ) FZ(JJ, ZJ);
          return JJ.values[WJ] = PJ(JJ), 1
        },
        update(JJ, cJ) {
          if (!fJ(JJ, nJ)) return 0;
          let eJ = PJ(JJ);
          return ZJ.compare(eJ, JJ.values[WJ]) ? 0 : (JJ.values[WJ] = eJ, 1)
        },
        reconfigure(JJ, sJ) {
          let nJ = fJ(JJ, eJ),
            xJ = sJ.config.facets[ZJ.id],
            FJ = sJ.facet(ZJ);
          if (xJ && !nJ && BJ(cJ, xJ)) return JJ.values[WJ] = FJ, 0;
          let iJ = PJ(JJ);
          return ZJ.compare(iJ, FJ) ? (JJ.values[WJ] = FJ, 0) : (JJ.values[WJ] = iJ, 1)
        }
      }
    }
    const UJ = DJ.define({
      static: !0
    });
    class TJ {
      constructor(JJ, ZJ, cJ, eJ, sJ) {
        this.id = JJ, this.createF = ZJ, this.updateF = cJ, this.compareF = eJ, this.spec = sJ, this.provides = void 0
      }
      static define(JJ) {
        let ZJ = new TJ(yJ++, JJ.create, JJ.update, JJ.compare || ((JJ, ZJ) => JJ === ZJ), JJ);
        return JJ.provide && (ZJ.provides = JJ.provide(ZJ)), ZJ
      }
      create(JJ) {
        let ZJ = JJ.facet(UJ).find((JJ => JJ.field == this));
        return ((null === ZJ || void 0 === ZJ ? void 0 : ZJ.create) || this.createF)(JJ)
      }
      slot(JJ) {
        let ZJ = JJ[this.id] >> 1;
        return {
          create: JJ => (JJ.values[ZJ] = this.create(JJ), 1),
          update: (JJ, cJ) => {
            let eJ = JJ.values[ZJ],
              sJ = this.updateF(eJ, cJ);
            return this.compareF(eJ, sJ) ? 0 : (JJ.values[ZJ] = sJ, 1)
          },
          reconfigure: (JJ, cJ) => {
            let eJ, sJ = JJ.facet(UJ),
              nJ = cJ.facet(UJ);
            return (eJ = sJ.find((JJ => JJ.field == this))) && eJ != nJ.find((JJ => JJ.field == this)) ? (JJ.values[ZJ] = eJ.create(JJ), 1) : null != cJ.config.address[this.id] ? (JJ.values[ZJ] = cJ.field(this), 0) : (JJ.values[ZJ] = this.create(JJ), 1)
          }
        }
      }
      init(JJ) {
        return [this, UJ.of({
          field: this,
          create: JJ
        })]
      }
      get extension() {
        return this
      }
    }
    const oJ = 4,
      JZ = 3,
      ZZ = 2,
      cZ = 1;

    function eZ(JJ) {
      return ZJ => new nZ(ZJ, JJ)
    }
    const sZ = {
      highest: eZ(0),
      high: eZ(cZ),
      default: eZ(ZZ),
      low: eZ(JZ),
      lowest: eZ(oJ)
    };
    class nZ {
      constructor(JJ, ZJ) {
        this.inner = JJ, this.prec = ZJ
      }
    }
    class WZ {
      of(JJ) {
        return new PZ(this, JJ)
      }
      reconfigure(JJ) {
        return WZ.reconfigure.of({
          compartment: this,
          extension: JJ
        })
      }
      get(JJ) {
        return JJ.config.compartments.get(this)
      }
    }
    class PZ {
      constructor(JJ, ZJ) {
        this.compartment = JJ, this.inner = ZJ
      }
    }
    class xZ {
      constructor(JJ, ZJ, cJ, eJ, sJ, nJ) {
        for (this.base = JJ, this.compartments = ZJ, this.dynamicSlots = cJ, this.address = eJ, this.staticValues = sJ, this.facets = nJ, this.statusTemplate = []; this.statusTemplate.length < cJ.length;) this.statusTemplate.push(0)
      }
      staticFacet(JJ) {
        let ZJ = this.address[JJ.id];
        return null == ZJ ? JJ.default : this.staticValues[ZJ >> 1]
      }
      static resolve(JJ, ZJ, cJ) {
        let eJ = [],
          sJ = Object.create(null),
          nJ = new Map;
        for (let hJ of function(JJ, ZJ, cJ) {
            let eJ = [
                [],
                [],
                [],
                [],
                []
              ],
              sJ = new Map;

            function nJ(JJ, WJ) {
              let PJ = sJ.get(JJ);
              if (null != PJ) {
                if (PJ <= WJ) return;
                let ZJ = eJ[PJ].indexOf(JJ);
                ZJ > -1 && eJ[PJ].splice(ZJ, 1), JJ instanceof PZ && cJ.delete(JJ.compartment)
              }
              if (sJ.set(JJ, WJ), Array.isArray(JJ))
                for (let ZJ of JJ) nJ(ZJ, WJ);
              else if (JJ instanceof PZ) {
                if (cJ.has(JJ.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let eJ = ZJ.get(JJ.compartment) || JJ.inner;
                cJ.set(JJ.compartment, eJ), nJ(eJ, WJ)
              } else if (JJ instanceof nZ) nJ(JJ.inner, JJ.prec);
              else if (JJ instanceof TJ) eJ[WJ].push(JJ), JJ.provides && nJ(JJ.provides, WJ);
              else if (JJ instanceof rJ) eJ[WJ].push(JJ), JJ.facet.extensions && nJ(JJ.facet.extensions, ZZ);
              else {
                let ZJ = JJ.extension;
                if (!ZJ) throw new Error(`Unrecognized extension value in extension set (${JJ}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                nJ(ZJ, WJ)
              }
            }
            return nJ(JJ, ZZ), eJ.reduce(((JJ, ZJ) => JJ.concat(ZJ)))
          }(JJ, ZJ, nJ)) hJ instanceof TJ ? eJ.push(hJ) : (sJ[hJ.facet.id] || (sJ[hJ.facet.id] = [])).push(hJ);
        let WJ = Object.create(null),
          PJ = [],
          xJ = [];
        for (let hJ of eJ) WJ[hJ.id] = xJ.length << 1, xJ.push((JJ => hJ.slot(JJ)));
        let FJ = null === cJ || void 0 === cJ ? void 0 : cJ.config.facets;
        for (let hJ in sJ) {
          let JJ = sJ[hJ],
            ZJ = JJ[0].facet,
            eJ = FJ && FJ[hJ] || [];
          if (JJ.every((JJ => 0 == JJ.type)))
            if (WJ[ZJ.id] = PJ.length << 1 | 1, BJ(eJ, JJ)) PJ.push(cJ.facet(ZJ));
            else {
              let eJ = ZJ.combine(JJ.map((JJ => JJ.value)));
              PJ.push(cJ && ZJ.compare(eJ, cJ.facet(ZJ)) ? cJ.facet(ZJ) : eJ)
            }
          else {
            for (let ZJ of JJ) 0 == ZJ.type ? (WJ[ZJ.id] = PJ.length << 1 | 1, PJ.push(ZJ.value)) : (WJ[ZJ.id] = xJ.length << 1, xJ.push((JJ => ZJ.dynamicSlot(JJ))));
            WJ[ZJ.id] = xJ.length << 1, xJ.push((cJ => XJ(cJ, ZJ, JJ)))
          }
        }
        let iJ = xJ.map((JJ => JJ(WJ)));
        return new xZ(JJ, nJ, iJ, WJ, PJ, sJ)
      }
    }

    function FZ(JJ, ZJ) {
      if (1 & ZJ) return 2;
      let cJ = ZJ >> 1,
        eJ = JJ.status[cJ];
      if (4 == eJ) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & eJ) return eJ;
      JJ.status[cJ] = 4;
      let sJ = JJ.computeSlot(JJ, JJ.config.dynamicSlots[cJ]);
      return JJ.status[cJ] = 2 | sJ
    }

    function iZ(JJ, ZJ) {
      return 1 & ZJ ? JJ.config.staticValues[ZJ >> 1] : JJ.values[ZJ >> 1]
    }
    const hZ = DJ.define(),
      SZ = DJ.define({
        combine: JJ => JJ.some((JJ => JJ)),
        static: !0
      }),
      RZ = DJ.define({
        combine: JJ => JJ.length ? JJ[0] : void 0,
        static: !0
      }),
      CZ = DJ.define(),
      tZ = DJ.define(),
      gZ = DJ.define(),
      pZ = DJ.define({
        combine: JJ => !!JJ.length && JJ[0]
      });
    class qZ {
      constructor(JJ, ZJ) {
        this.type = JJ, this.value = ZJ
      }
      static define() {
        return new jZ
      }
    }
    class jZ {
      of(JJ) {
        return new qZ(this, JJ)
      }
    }
    class IZ {
      constructor(JJ) {
        this.map = JJ
      }
      of(JJ) {
        return new wZ(this, JJ)
      }
    }
    class wZ {
      constructor(JJ, ZJ) {
        this.type = JJ, this.value = ZJ
      }
      map(JJ) {
        let ZJ = this.type.map(this.value, JJ);
        return void 0 === ZJ ? void 0 : ZJ == this.value ? this : new wZ(this.type, ZJ)
      }
      is(JJ) {
        return this.type == JJ
      }
      static define() {
        return new IZ((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (JJ => JJ))
      }
      static mapEffects(JJ, ZJ) {
        if (!JJ.length) return JJ;
        let cJ = [];
        for (let eJ of JJ) {
          let JJ = eJ.map(ZJ);
          JJ && cJ.push(JJ)
        }
        return cJ
      }
    }
    wZ.reconfigure = wZ.define(), wZ.appendConfig = wZ.define();
    class LZ {
      constructor(JJ, ZJ, cJ, eJ, sJ, nJ) {
        this.startState = JJ, this.changes = ZJ, this.selection = cJ, this.effects = eJ, this.annotations = sJ, this.scrollIntoView = nJ, this._doc = null, this._state = null, cJ && NJ(cJ, ZJ.newLength), sJ.some((JJ => JJ.type == LZ.time)) || (this.annotations = sJ.concat(LZ.time.of(Date.now())))
      }
      static create(JJ, ZJ, cJ, eJ, sJ, nJ) {
        return new LZ(JJ, ZJ, cJ, eJ, sJ, nJ)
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
      annotation(JJ) {
        for (let ZJ of this.annotations)
          if (ZJ.type == JJ) return ZJ.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(JJ) {
        let ZJ = this.annotation(LZ.userEvent);
        return !(!ZJ || !(ZJ == JJ || ZJ.length > JJ.length && ZJ.slice(0, JJ.length) == JJ && "." == ZJ[JJ.length]))
      }
    }

    function AZ(JJ, ZJ) {
      let cJ = [];
      for (let eJ = 0, sJ = 0;;) {
        let nJ, WJ;
        if (eJ < JJ.length && (sJ == ZJ.length || ZJ[sJ] >= JJ[eJ])) nJ = JJ[eJ++], WJ = JJ[eJ++];
        else {
          if (!(sJ < ZJ.length)) return cJ;
          nJ = ZJ[sJ++], WJ = ZJ[sJ++]
        }!cJ.length || cJ[cJ.length - 1] < nJ ? cJ.push(nJ, WJ) : cJ[cJ.length - 1] < WJ && (cJ[cJ.length - 1] = WJ)
      }
    }

    function bZ(JJ, ZJ, cJ) {
      var eJ;
      let sJ, nJ, WJ;
      return cJ ? (sJ = ZJ.changes, nJ = GJ.empty(ZJ.changes.length), WJ = JJ.changes.compose(ZJ.changes)) : (sJ = ZJ.changes.map(JJ.changes), nJ = JJ.changes.mapDesc(ZJ.changes, !0), WJ = JJ.changes.compose(sJ)), {
        changes: WJ,
        selection: ZJ.selection ? ZJ.selection.map(nJ) : null === (eJ = JJ.selection) || void 0 === eJ ? void 0 : eJ.map(sJ),
        effects: wZ.mapEffects(JJ.effects, sJ).concat(wZ.mapEffects(ZJ.effects, nJ)),
        annotations: JJ.annotations.length ? JJ.annotations.concat(ZJ.annotations) : ZJ.annotations,
        scrollIntoView: JJ.scrollIntoView || ZJ.scrollIntoView
      }
    }

    function EZ(JJ, ZJ, cJ) {
      let eJ = ZJ.selection,
        sJ = vZ(ZJ.annotations);
      return ZJ.userEvent && (sJ = sJ.concat(LZ.userEvent.of(ZJ.userEvent))), {
        changes: ZJ.changes instanceof GJ ? ZJ.changes : GJ.of(ZJ.changes || [], cJ, JJ.facet(RZ)),
        selection: eJ && (eJ instanceof lJ ? eJ : lJ.single(eJ.anchor, eJ.head)),
        effects: vZ(ZJ.effects),
        annotations: sJ,
        scrollIntoView: !!ZJ.scrollIntoView
      }
    }

    function HZ(JJ, ZJ, cJ) {
      let eJ = EZ(JJ, ZJ.length ? ZJ[0] : {}, JJ.doc.length);
      ZJ.length && !1 === ZJ[0].filter && (cJ = !1);
      for (let nJ = 1; nJ < ZJ.length; nJ++) {
        !1 === ZJ[nJ].filter && (cJ = !1);
        let sJ = !!ZJ[nJ].sequential;
        eJ = bZ(eJ, EZ(JJ, ZJ[nJ], sJ ? eJ.changes.newLength : JJ.doc.length), sJ)
      }
      let sJ = LZ.create(JJ, eJ.changes, eJ.selection, eJ.effects, eJ.annotations, eJ.scrollIntoView);
      return function(JJ) {
        let ZJ = JJ.startState,
          cJ = ZJ.facet(gZ),
          eJ = JJ;
        for (let sJ = cJ.length - 1; sJ >= 0; sJ--) {
          let nJ = cJ[sJ](JJ);
          nJ && Object.keys(nJ).length && (eJ = bZ(eJ, EZ(ZJ, nJ, JJ.changes.newLength), !0))
        }
        return eJ == JJ ? JJ : LZ.create(ZJ, JJ.changes, JJ.selection, eJ.effects, eJ.annotations, eJ.scrollIntoView)
      }(cJ ? function(JJ) {
        let ZJ = JJ.startState,
          cJ = !0;
        for (let sJ of ZJ.facet(CZ)) {
          let ZJ = sJ(JJ);
          if (!1 === ZJ) {
            cJ = !1;
            break
          }
          Array.isArray(ZJ) && (cJ = !0 === cJ ? ZJ : AZ(cJ, ZJ))
        }
        if (!0 !== cJ) {
          let eJ, sJ;
          if (!1 === cJ) sJ = JJ.changes.invertedDesc, eJ = GJ.empty(ZJ.doc.length);
          else {
            let ZJ = JJ.changes.filter(cJ);
            eJ = ZJ.changes, sJ = ZJ.filtered.mapDesc(ZJ.changes).invertedDesc
          }
          JJ = LZ.create(ZJ, eJ, JJ.selection && JJ.selection.map(sJ), wZ.mapEffects(JJ.effects, sJ), JJ.annotations, JJ.scrollIntoView)
        }
        let eJ = ZJ.facet(tZ);
        for (let sJ = eJ.length - 1; sJ >= 0; sJ--) {
          let cJ = eJ[sJ](JJ);
          JJ = cJ instanceof LZ ? cJ : Array.isArray(cJ) && 1 == cJ.length && cJ[0] instanceof LZ ? cJ[0] : HZ(ZJ, vZ(cJ), !1)
        }
        return JJ
      }(sJ) : sJ)
    }
    LZ.time = qZ.define(), LZ.userEvent = qZ.define(), LZ.addToHistory = qZ.define(), LZ.remote = qZ.define();
    const aZ = [];

    function vZ(JJ) {
      return null == JJ ? aZ : Array.isArray(JJ) ? JJ : [JJ]
    }
    var zZ = function(JJ) {
      return JJ[JJ.Word = 0] = "Word", JJ[JJ.Space = 1] = "Space", JJ[JJ.Other = 2] = "Other", JJ
    }(zZ || (zZ = {}));
    const QZ = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let VZ;
    try {
      VZ = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (cc) {}

    function GZ(JJ) {
      return ZJ => {
        if (!/\S/.test(ZJ)) return zZ.Space;
        if (function(JJ) {
            if (VZ) return VZ.test(JJ);
            for (let ZJ = 0; ZJ < JJ.length; ZJ++) {
              let cJ = JJ[ZJ];
              if (/\w/.test(cJ) || cJ > "\x80" && (cJ.toUpperCase() != cJ.toLowerCase() || QZ.test(cJ))) return !0
            }
            return !1
          }(ZJ)) return zZ.Word;
        for (let cJ = 0; cJ < JJ.length; cJ++)
          if (ZJ.indexOf(JJ[cJ]) > -1) return zZ.Word;
        return zZ.Other
      }
    }
    class kZ {
      constructor(JJ, ZJ, cJ, eJ, sJ, nJ) {
        this.config = JJ, this.doc = ZJ, this.selection = cJ, this.values = eJ, this.status = JJ.statusTemplate.slice(), this.computeSlot = sJ, nJ && (nJ._state = this);
        for (let WJ = 0; WJ < this.config.dynamicSlots.length; WJ++) FZ(this, WJ << 1);
        this.computeSlot = null
      }
      field(JJ) {
        let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          cJ = this.config.address[JJ.id];
        if (null != cJ) return FZ(this, cJ), iZ(this, cJ);
        if (ZJ) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
        return HZ(this, ZJ, !0)
      }
      applyTransaction(JJ) {
        let ZJ, cJ = this.config,
          {
            base: eJ,
            compartments: sJ
          } = cJ;
        for (let WJ of JJ.effects) WJ.is(WZ.reconfigure) ? (cJ && (sJ = new Map, cJ.compartments.forEach(((JJ, ZJ) => sJ.set(ZJ, JJ))), cJ = null), sJ.set(WJ.value.compartment, WJ.value.extension)) : WJ.is(wZ.reconfigure) ? (cJ = null, eJ = WJ.value) : WJ.is(wZ.appendConfig) && (cJ = null, eJ = vZ(eJ).concat(WJ.value));
        if (cJ) ZJ = JJ.startState.values.slice();
        else {
          cJ = xZ.resolve(eJ, sJ, this), ZJ = new kZ(cJ, this.doc, this.selection, cJ.dynamicSlots.map((() => null)), ((JJ, ZJ) => ZJ.reconfigure(JJ, this)), null).values
        }
        let nJ = JJ.startState.facet(SZ) ? JJ.newSelection : JJ.newSelection.asSingle();
        new kZ(cJ, JJ.newDoc, nJ, ZJ, ((ZJ, cJ) => cJ.update(ZJ, JJ)), JJ)
      }
      replaceSelection(JJ) {
        return "string" == typeof JJ && (JJ = this.toText(JJ)), this.changeByRange((ZJ => ({
          changes: {
            from: ZJ.from,
            to: ZJ.to,
            insert: JJ
          },
          range: lJ.cursor(ZJ.from + JJ.length)
        })))
      }
      changeByRange(JJ) {
        let ZJ = this.selection,
          cJ = JJ(ZJ.Mg[0]),
          eJ = this.changes(cJ.changes),
          sJ = [cJ.range],
          nJ = vZ(cJ.effects);
        for (let WJ = 1; WJ < ZJ.Mg.length; WJ++) {
          let cJ = JJ(ZJ.Mg[WJ]),
            PJ = this.changes(cJ.changes),
            xJ = PJ.map(eJ);
          for (let JJ = 0; JJ < WJ; JJ++) sJ[JJ] = sJ[JJ].map(xJ);
          let FJ = eJ.mapDesc(PJ, !0);
          sJ.push(cJ.range.map(FJ)), eJ = eJ.compose(xJ), nJ = wZ.mapEffects(nJ, xJ).concat(wZ.mapEffects(vZ(cJ.effects), FJ))
        }
        return {
          changes: eJ,
          selection: lJ.create(sJ, ZJ.mainIndex),
          effects: nJ
        }
      }
      changes() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return JJ instanceof GJ ? JJ : GJ.of(JJ, this.doc.length, this.facet(kZ.lineSeparator))
      }
      toText(JJ) {
        return tJ.of(JJ.split(this.facet(kZ.lineSeparator) || zJ))
      }
      sliceDoc() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(JJ, ZJ, this.lineBreak)
      }
      facet(JJ) {
        let ZJ = this.config.address[JJ.id];
        return null == ZJ ? JJ.default : (FZ(this, ZJ), iZ(this, ZJ))
      }
      toJSON(JJ) {
        let ZJ = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (JJ)
          for (let cJ in JJ) {
            let eJ = JJ[cJ];
            eJ instanceof TJ && null != this.config.address[eJ.id] && (ZJ[cJ] = eJ.spec.toJSON(this.field(JJ[cJ]), this))
          }
        return ZJ
      }
      static fromJSON(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          cJ = arguments.length > 2 ? arguments[2] : void 0;
        if (!JJ || "string" != typeof JJ.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let eJ = [];
        if (cJ)
          for (let sJ in cJ)
            if (Object.prototype.hasOwnProperty.call(JJ, sJ)) {
              let ZJ = cJ[sJ],
                nJ = JJ[sJ];
              eJ.push(ZJ.init((JJ => ZJ.spec.fromJSON(nJ, JJ))))
            } return kZ.create({
          doc: JJ.doc,
          selection: lJ.fromJSON(JJ.selection),
          extensions: ZJ.extensions ? eJ.concat([ZJ.extensions]) : eJ
        })
      }
      static create() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          ZJ = xZ.resolve(JJ.extensions || [], new Map),
          cJ = JJ.doc instanceof tJ ? JJ.doc : tJ.of((JJ.doc || "").split(ZJ.staticFacet(kZ.lineSeparator) || zJ)),
          eJ = JJ.selection ? JJ.selection instanceof lJ ? JJ.selection : lJ.single(JJ.selection.anchor, JJ.selection.head) : lJ.single(0);
        return NJ(eJ, cJ.length), ZJ.staticFacet(SZ) || (eJ = eJ.asSingle()), new kZ(ZJ, cJ, eJ, ZJ.dynamicSlots.map((() => null)), ((JJ, ZJ) => ZJ.create(JJ)), null)
      }
      get tabSize() {
        return this.facet(kZ.tabSize)
      }
      get lineBreak() {
        return this.facet(kZ.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(pZ)
      }
      phrase(JJ) {
        for (var ZJ = arguments.length, cJ = new Array(ZJ > 1 ? ZJ - 1 : 0), eJ = 1; eJ < ZJ; eJ++) cJ[eJ - 1] = arguments[eJ];
        for (let sJ of this.facet(kZ.phrases))
          if (Object.prototype.hasOwnProperty.call(sJ, JJ)) {
            JJ = sJ[JJ];
            break
          } return cJ.length && (JJ = JJ.replace(/\$(\$|\d*)/g, ((JJ, ZJ) => {
          if ("$" == ZJ) return "$";
          let eJ = +(ZJ || 1);
          return !eJ || eJ > cJ.length ? JJ : cJ[eJ - 1]
        }))), JJ
      }
      languageDataAt(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          eJ = [];
        for (let sJ of this.facet(hZ))
          for (let nJ of sJ(this, ZJ, cJ)) Object.prototype.hasOwnProperty.call(nJ, JJ) && eJ.push(nJ[JJ]);
        return eJ
      }
      charCategorizer(JJ) {
        let ZJ = this.languageDataAt("wordChars", JJ);
        return GZ(ZJ.length ? ZJ[0] : "")
      }
      wordAt(JJ) {
        let {
          text: ZJ,
          from: cJ,
          length: eJ
        } = this.doc.lineAt(JJ), sJ = this.charCategorizer(JJ), nJ = JJ - cJ, WJ = JJ - cJ;
        for (; nJ > 0;) {
          let JJ = EJ(ZJ, nJ, !1);
          if (sJ(ZJ.slice(JJ, nJ)) != zZ.Word) break;
          nJ = JJ
        }
        for (; WJ < eJ;) {
          let JJ = EJ(ZJ, WJ);
          if (sJ(ZJ.slice(WJ, JJ)) != zZ.Word) break;
          WJ = JJ
        }
        return nJ == WJ ? null : lJ.range(nJ + cJ, WJ + cJ)
      }
    }

    function dZ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        eJ = {};
      for (let sJ of JJ)
        for (let JJ of Object.keys(sJ)) {
          let ZJ = sJ[JJ],
            nJ = eJ[JJ];
          if (void 0 === nJ) eJ[JJ] = ZJ;
          else if (nJ === ZJ || void 0 === ZJ);
          else {
            if (!Object.hasOwnProperty.call(cJ, JJ)) throw new Error("Config merge conflict for field " + JJ);
            eJ[JJ] = cJ[JJ](nJ, ZJ)
          }
        }
      for (let sJ in ZJ) void 0 === eJ[sJ] && (eJ[sJ] = ZJ[sJ]);
      return eJ
    }
    kZ.allowMultipleSelections = SZ, kZ.tabSize = DJ.define({
      combine: JJ => JJ.length ? JJ[0] : 4
    }), kZ.lineSeparator = RZ, kZ.readOnly = pZ, kZ.phrases = DJ.define({
      compare(JJ, ZJ) {
        let cJ = Object.keys(JJ),
          eJ = Object.keys(ZJ);
        return cJ.length == eJ.length && cJ.every((cJ => JJ[cJ] == ZJ[cJ]))
      }
    }), kZ.languageData = hZ, kZ.changeFilter = CZ, kZ.transactionFilter = tZ, kZ.transactionExtender = gZ, WZ.reconfigure = wZ.define();
    class MZ {
      eq(JJ) {
        return this == JJ
      }
      range(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JJ;
        return uZ.create(JJ, ZJ, this)
      }
    }

    function YZ(JJ, ZJ) {
      return JJ == ZJ || JJ.constructor == ZJ.constructor && JJ.eq(ZJ)
    }
    MZ.prototype.startSide = MZ.prototype.endSide = 0, MZ.prototype.point = !1, MZ.prototype.mapMode = QJ.TrackDel;
    class uZ {
      constructor(JJ, ZJ, cJ) {
        this.from = JJ, this.to = ZJ, this.value = cJ
      }
      static create(JJ, ZJ, cJ) {
        return new uZ(JJ, ZJ, cJ)
      }
    }

    function OZ(JJ, ZJ) {
      return JJ.from - ZJ.from || JJ.value.startSide - ZJ.value.startSide
    }
    class KZ {
      constructor(JJ, ZJ, cJ, eJ) {
        this.from = JJ, this.to = ZJ, this.value = cJ, this.psJ = eJ
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          sJ = cJ ? this.to : this.from;
        for (let nJ = eJ, WJ = sJ.length;;) {
          if (nJ == WJ) return nJ;
          let eJ = nJ + WJ >> 1,
            PJ = sJ[eJ] - JJ || (cJ ? this.value[eJ].endSide : this.value[eJ].startSide) - ZJ;
          if (eJ == nJ) return PJ >= 0 ? nJ : WJ;
          PJ >= 0 ? WJ = eJ : nJ = eJ + 1
        }
      }
      between(JJ, ZJ, cJ, eJ) {
        for (let sJ = this.findIndex(ZJ, -1e9, !0), nJ = this.findIndex(cJ, 1e9, !1, sJ); sJ < nJ; sJ++)
          if (!1 === eJ(this.from[sJ] + JJ, this.to[sJ] + JJ, this.value[sJ])) return !1
      }
      map(JJ, ZJ) {
        let cJ = [],
          eJ = [],
          sJ = [],
          nJ = -1,
          WJ = -1;
        for (let PJ = 0; PJ < this.value.length; PJ++) {
          let xJ, FJ, iJ = this.value[PJ],
            hJ = this.from[PJ] + JJ,
            SJ = this.to[PJ] + JJ;
          if (hJ == SJ) {
            let JJ = ZJ.mapPos(hJ, iJ.startSide, iJ.mapMode);
            if (null == JJ) continue;
            if (xJ = FJ = JJ, iJ.startSide != iJ.endSide && (FJ = ZJ.mapPos(hJ, iJ.endSide), FJ < xJ)) continue
          } else if (xJ = ZJ.mapPos(hJ, iJ.startSide), FJ = ZJ.mapPos(SJ, iJ.endSide), xJ > FJ || xJ == FJ && iJ.startSide > 0 && iJ.endSide <= 0) continue;
          (FJ - xJ || iJ.endSide - iJ.startSide) < 0 || (nJ < 0 && (nJ = xJ), iJ.point && (WJ = Math.max(WJ, FJ - xJ)), cJ.push(iJ), eJ.push(xJ - nJ), sJ.push(FJ - nJ))
        }
        return {
          mapped: cJ.length ? new KZ(eJ, sJ, cJ, WJ) : null,
          pos: nJ
        }
      }
    }
    class lZ {
      constructor(JJ, ZJ, cJ, eJ) {
        this.chunkPos = JJ, this.chunk = ZJ, this.nextLayer = cJ, this.psJ = eJ
      }
      static create(JJ, ZJ, cJ, eJ) {
        return new lZ(JJ, ZJ, cJ, eJ)
      }
      get length() {
        let JJ = this.chunk.length - 1;
        return JJ < 0 ? 0 : Math.max(this.chunkEnd(JJ), this.nextLayer.length)
      }
      get size() {
        if (this.Yh) return 0;
        let JJ = this.nextLayer.size;
        for (let ZJ of this.chunk) JJ += ZJ.value.length;
        return JJ
      }
      chunkEnd(JJ) {
        return this.chunkPos[JJ] + this.chunk[JJ].length
      }
      update(JJ) {
        let {
          add: ZJ = [],
          sort: cJ = !1,
          filterFrom: eJ = 0,
          filterTo: sJ = this.length
        } = JJ, nJ = JJ.filter;
        if (0 == ZJ.length && !nJ) return this;
        if (cJ && (ZJ = ZJ.slice().sort(OZ)), this.Yh) return ZJ.length ? lZ.of(ZJ) : this;
        let WJ = new DZ(this, null, -1).goto(0),
          PJ = 0,
          xJ = [],
          FJ = new NZ;
        for (; WJ.value || PJ < ZJ.length;)
          if (PJ < ZJ.length && (WJ.from - ZJ[PJ].from || WJ.startSide - ZJ[PJ].value.startSide) >= 0) {
            let JJ = ZJ[PJ++];
            FJ.addInner(JJ.from, JJ.to, JJ.value) || xJ.push(JJ)
          } else 1 == WJ.rangeIndex && WJ.chunkIndex < this.chunk.length && (PJ == ZJ.length || this.chunkEnd(WJ.chunkIndex) < ZJ[PJ].from) && (!nJ || eJ > this.chunkEnd(WJ.chunkIndex) || sJ < this.chunkPos[WJ.chunkIndex]) && FJ.addChunk(this.chunkPos[WJ.chunkIndex], this.chunk[WJ.chunkIndex]) ? WJ.nextChunk() : ((!nJ || eJ > WJ.to || sJ < WJ.from || nJ(WJ.from, WJ.to, WJ.value)) && (FJ.addInner(WJ.from, WJ.to, WJ.value) || xJ.push(uZ.create(WJ.from, WJ.to, WJ.value))), WJ.next());
        return FJ.finishInner(this.nextLayer.Yh && !xJ.length ? lZ.empty : this.nextLayer.update({
          add: xJ,
          filter: nJ,
          filterFrom: eJ,
          filterTo: sJ
        }))
      }
      map(JJ) {
        if (JJ.empty || this.Yh) return this;
        let ZJ = [],
          cJ = [],
          eJ = -1;
        for (let nJ = 0; nJ < this.chunk.length; nJ++) {
          let sJ = this.chunkPos[nJ],
            WJ = this.chunk[nJ],
            PJ = JJ.touchesRange(sJ, sJ + WJ.length);
          if (!1 === PJ) eJ = Math.max(eJ, WJ.psJ), ZJ.push(WJ), cJ.push(JJ.mapPos(sJ));
          else if (!0 === PJ) {
            let {
              mapped: nJ,
              pos: PJ
            } = WJ.map(sJ, JJ);
            nJ && (eJ = Math.max(eJ, nJ.psJ), ZJ.push(nJ), cJ.push(PJ))
          }
        }
        let sJ = this.nextLayer.map(JJ);
        return 0 == ZJ.length ? sJ : new lZ(cJ, ZJ, sJ || lZ.empty, eJ)
      }
      between(JJ, ZJ, cJ) {
        if (!this.Yh) {
          for (let eJ = 0; eJ < this.chunk.length; eJ++) {
            let sJ = this.chunkPos[eJ],
              nJ = this.chunk[eJ];
            if (ZJ >= sJ && JJ <= sJ + nJ.length && !1 === nJ.between(sJ, JJ - sJ, ZJ - sJ, cJ)) return
          }
          this.nextLayer.between(JJ, ZJ, cJ)
        }
      }
      iter() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return BZ.from([this]).goto(JJ)
      }
      get Yh() {
        return this.nextLayer == this
      }
      static iter(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return BZ.from(JJ).goto(ZJ)
      }
      static compare(JJ, ZJ, cJ, eJ) {
        let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          nJ = JJ.filter((JJ => JJ.psJ > 0 || !JJ.Yh && JJ.psJ >= sJ)),
          WJ = ZJ.filter((JJ => JJ.psJ > 0 || !JJ.Yh && JJ.psJ >= sJ)),
          PJ = yZ(nJ, WJ, cJ),
          xJ = new mZ(nJ, PJ, sJ),
          FJ = new mZ(WJ, PJ, sJ);
        cJ.iterGaps(((JJ, ZJ, cJ) => fZ(xJ, JJ, FJ, ZJ, cJ, eJ))), cJ.empty && 0 == cJ.length && fZ(xJ, 0, FJ, 0, 0, eJ)
      }
      static eq(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          eJ = arguments.length > 3 ? arguments[3] : void 0;
        null == eJ && (eJ = 999999999);
        let sJ = JJ.filter((JJ => !JJ.Yh && ZJ.indexOf(JJ) < 0)),
          nJ = ZJ.filter((ZJ => !ZJ.Yh && JJ.indexOf(ZJ) < 0));
        if (sJ.length != nJ.length) return !1;
        if (!sJ.length) return !0;
        let WJ = yZ(sJ, nJ),
          PJ = new mZ(sJ, WJ, 0).goto(cJ),
          xJ = new mZ(nJ, WJ, 0).goto(cJ);
        for (;;) {
          if (PJ.to != xJ.to || !XZ(PJ.active, xJ.active) || PJ.point && (!xJ.point || !YZ(PJ.point, xJ.point))) return !1;
          if (PJ.to > eJ) return !0;
          PJ.next(), xJ.next()
        }
      }
      static spans(JJ, ZJ, cJ, eJ) {
        let sJ = new mZ(JJ, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(ZJ),
          nJ = ZJ,
          WJ = sJ.openStart;
        for (;;) {
          let JJ = Math.min(sJ.to, cJ);
          if (sJ.point) {
            let cJ = sJ.activeForPoint(sJ.to),
              PJ = sJ.pointFrom < ZJ ? cJ.length + 1 : sJ.point.startSide < 0 ? cJ.length : Math.min(cJ.length, WJ);
            eJ.point(nJ, JJ, sJ.point, cJ, PJ, sJ.pointRank), WJ = Math.min(sJ.openEnd(JJ), cJ.length)
          } else JJ > nJ && (eJ.span(nJ, JJ, sJ.active, WJ), WJ = sJ.openEnd(JJ));
          if (sJ.to > cJ) return WJ + (sJ.point && sJ.to > cJ ? 1 : 0);
          nJ = sJ.to, sJ.next()
        }
      }
      static of (JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          cJ = new NZ;
        for (let eJ of JJ instanceof uZ ? [JJ] : ZJ ? function(JJ) {
            if (JJ.length > 1)
              for (let ZJ = JJ[0], cJ = 1; cJ < JJ.length; cJ++) {
                let eJ = JJ[cJ];
                if (OZ(ZJ, eJ) > 0) return JJ.slice().sort(OZ);
                ZJ = eJ
              }
            return JJ
          }(JJ) : JJ) cJ.add(eJ.from, eJ.to, eJ.value);
        return cJ.finish()
      }
      static join(JJ) {
        if (!JJ.length) return lZ.empty;
        let ZJ = JJ[JJ.length - 1];
        for (let cJ = JJ.length - 2; cJ >= 0; cJ--)
          for (let eJ = JJ[cJ]; eJ != lZ.empty; eJ = eJ.nextLayer) ZJ = new lZ(eJ.chunkPos, eJ.chunk, ZJ, Math.max(eJ.psJ, ZJ.psJ));
        return ZJ
      }
    }
    lZ.empty = new lZ([], [], null, -1), lZ.empty.nextLayer = lZ.empty;
    class NZ {
      finishChunk(JJ) {
        this.chunks.push(new KZ(this.from, this.to, this.value, this.psJ)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.psJ), this.psJ = -1, JJ && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.psJ = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(JJ, ZJ, cJ) {
        this.addInner(JJ, ZJ, cJ) || (this.nextLayer || (this.nextLayer = new NZ)).add(JJ, ZJ, cJ)
      }
      addInner(JJ, ZJ, cJ) {
        let eJ = JJ - this.lastTo || cJ.startSide - this.last.endSide;
        if (eJ <= 0 && (JJ - this.lastFrom || cJ.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(eJ < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = JJ), this.from.push(JJ - this.chunkStart), this.to.push(ZJ - this.chunkStart), this.last = cJ, this.lastFrom = JJ, this.lastTo = ZJ, this.value.push(cJ), cJ.point && (this.psJ = Math.max(this.psJ, ZJ - JJ)), !0)
      }
      addChunk(JJ, ZJ) {
        if ((JJ - this.lastTo || ZJ.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, ZJ.psJ), this.chunks.push(ZJ), this.chunkPos.push(JJ);
        let cJ = ZJ.value.length - 1;
        return this.last = ZJ.value[cJ], this.lastFrom = ZJ.from[cJ] + JJ, this.lastTo = ZJ.to[cJ] + JJ, !0
      }
      finish() {
        return this.finishInner(lZ.empty)
      }
      finishInner(JJ) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return JJ;
        let ZJ = lZ.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(JJ) : JJ, this.setMaxPoint);
        return this.from = null, ZJ
      }
    }

    function yZ(JJ, ZJ, cJ) {
      let eJ = new Map;
      for (let nJ of JJ)
        for (let JJ = 0; JJ < nJ.chunk.length; JJ++) nJ.chunk[JJ].psJ <= 0 && eJ.set(nJ.chunk[JJ], nJ.chunkPos[JJ]);
      let sJ = new Set;
      for (let nJ of ZJ)
        for (let JJ = 0; JJ < nJ.chunk.length; JJ++) {
          let ZJ = eJ.get(nJ.chunk[JJ]);
          null == ZJ || (cJ ? cJ.mapPos(ZJ) : ZJ) != nJ.chunkPos[JJ] || (null === cJ || void 0 === cJ ? void 0 : cJ.touchesRange(ZJ, ZJ + nJ.chunk[JJ].length)) || sJ.add(nJ.chunk[JJ])
        }
      return sJ
    }
    class DZ {
      constructor(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = JJ, this.skip = ZJ, this.qsJ = cJ, this.rank = eJ
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(JJ, ZJ, !1), this
      }
      gotoInner(JJ, ZJ, cJ) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let ZJ = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(ZJ) || this.layer.chunkEnd(this.chunkIndex) < JJ || ZJ.psJ < this.qsJ)) break;
          this.chunkIndex++, cJ = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let eJ = this.layer.chunk[this.chunkIndex].findIndex(JJ - this.layer.chunkPos[this.chunkIndex], ZJ, !0);
          (!cJ || this.rangeIndex < eJ) && this.setRangeIndex(eJ)
        }
        this.next()
      }
      forward(JJ, ZJ) {
        (this.to - JJ || this.endSide - ZJ) < 0 && this.gotoInner(JJ, ZJ, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let JJ = this.layer.chunkPos[this.chunkIndex],
              ZJ = this.layer.chunk[this.chunkIndex],
              cJ = JJ + ZJ.from[this.rangeIndex];
            if (this.from = cJ, this.to = JJ + ZJ.to[this.rangeIndex], this.value = ZJ.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.qsJ < 0 || this.value.point && this.to - this.from >= this.qsJ) break
          }
        }
      }
      setRangeIndex(JJ) {
        if (JJ == this.layer.chunk[this.chunkIndex].value.length) {
          if (this.chunkIndex++, this.skip)
            for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
          this.rangeIndex = 0
        } else this.rangeIndex = JJ
      }
      nextChunk() {
        this.chunkIndex++, this.rangeIndex = 0, this.next()
      }
      compare(JJ) {
        return this.from - JJ.from || this.startSide - JJ.startSide || this.rank - JJ.rank || this.to - JJ.to || this.endSide - JJ.endSide
      }
    }
    class BZ {
      constructor(JJ) {
        this.heap = JJ
      }
      static from(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          eJ = [];
        for (let sJ = 0; sJ < JJ.length; sJ++)
          for (let nJ = JJ[sJ]; !nJ.Yh; nJ = nJ.nextLayer) nJ.psJ >= cJ && eJ.push(new DZ(nJ, ZJ, cJ, sJ));
        return 1 == eJ.length ? eJ[0] : new BZ(eJ)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let cJ of this.heap) cJ.goto(JJ, ZJ);
        for (let cJ = this.heap.length >> 1; cJ >= 0; cJ--) rZ(this.heap, cJ);
        return this.next(), this
      }
      forward(JJ, ZJ) {
        for (let cJ of this.heap) cJ.forward(JJ, ZJ);
        for (let cJ = this.heap.length >> 1; cJ >= 0; cJ--) rZ(this.heap, cJ);
        (this.to - JJ || this.value.endSide - ZJ) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let JJ = this.heap[0];
          this.from = JJ.from, this.to = JJ.to, this.value = JJ.value, this.rank = JJ.rank, JJ.value && JJ.next(), rZ(this.heap, 0)
        }
      }
    }

    function rZ(JJ, ZJ) {
      for (let cJ = JJ[ZJ];;) {
        let eJ = 1 + (ZJ << 1);
        if (eJ >= JJ.length) break;
        let sJ = JJ[eJ];
        if (eJ + 1 < JJ.length && sJ.compare(JJ[eJ + 1]) >= 0 && (sJ = JJ[eJ + 1], eJ++), cJ.compare(sJ) < 0) break;
        JJ[eJ] = cJ, JJ[ZJ] = sJ, ZJ = eJ
      }
    }
    class mZ {
      constructor(JJ, ZJ, cJ) {
        this.qsJ = cJ, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = BZ.from(JJ, ZJ, cJ)
      }
      goto(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(JJ, ZJ), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = JJ, this.endSide = ZJ, this.openStart = -1, this.next(), this
      }
      forward(JJ, ZJ) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - JJ || this.active[this.minActive].endSide - ZJ) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(JJ, ZJ)
      }
      removeActive(JJ) {
        UZ(this.active, JJ), UZ(this.activeTo, JJ), UZ(this.activeRank, JJ), this.minActive = oZ(this.active, this.activeTo)
      }
      addActive(JJ) {
        let ZJ = 0,
          {
            value: cJ,
            to: eJ,
            rank: sJ
          } = this.cursor;
        for (; ZJ < this.activeRank.length && (sJ - this.activeRank[ZJ] || eJ - this.activeTo[ZJ]) > 0;) ZJ++;
        TZ(this.active, ZJ, cJ), TZ(this.activeTo, ZJ, eJ), TZ(this.activeRank, ZJ, sJ), JJ && TZ(JJ, ZJ, this.cursor.from), this.minActive = oZ(this.active, this.activeTo)
      }
      next() {
        let JJ = this.to,
          ZJ = this.point;
        this.point = null;
        let cJ = this.openStart < 0 ? [] : null;
        for (;;) {
          let eJ = this.minActive;
          if (eJ > -1 && (this.activeTo[eJ] - this.cursor.from || this.active[eJ].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[eJ] > JJ) {
              this.to = this.activeTo[eJ], this.endSide = this.active[eJ].endSide;
              break
            }
            this.removeActive(eJ), cJ && UZ(cJ, eJ)
          } else {
            if (!this.cursor.value) {
              this.to = this.endSide = 1e9;
              break
            }
            if (this.cursor.from > JJ) {
              this.to = this.cursor.from, this.endSide = this.cursor.startSide;
              break
            } {
              let JJ = this.cursor.value;
              if (JJ.point) {
                if (!(ZJ && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = JJ, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = JJ.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(cJ), this.cursor.next()
            }
          }
        }
        if (cJ) {
          this.openStart = 0;
          for (let ZJ = cJ.length - 1; ZJ >= 0 && cJ[ZJ] < JJ; ZJ--) this.openStart++
        }
      }
      activeForPoint(JJ) {
        if (!this.active.length) return this.active;
        let ZJ = [];
        for (let cJ = this.active.length - 1; cJ >= 0 && !(this.activeRank[cJ] < this.pointRank); cJ--)(this.activeTo[cJ] > JJ || this.activeTo[cJ] == JJ && this.active[cJ].endSide >= this.point.endSide) && ZJ.push(this.active[cJ]);
        return ZJ.reverse()
      }
      openEnd(JJ) {
        let ZJ = 0;
        for (let cJ = this.activeTo.length - 1; cJ >= 0 && this.activeTo[cJ] > JJ; cJ--) ZJ++;
        return ZJ
      }
    }

    function fZ(JJ, ZJ, cJ, eJ, sJ, nJ) {
      JJ.goto(ZJ), cJ.goto(eJ);
      let WJ = eJ + sJ,
        PJ = eJ,
        xJ = eJ - ZJ,
        FJ = !!nJ.boundChange;
      for (let iJ = !1;;) {
        let ZJ = JJ.to + xJ - cJ.to,
          eJ = ZJ || JJ.endSide - cJ.endSide,
          sJ = eJ < 0 ? JJ.to + xJ : cJ.to,
          hJ = Math.min(sJ, WJ);
        if (JJ.point || cJ.point ? (JJ.point && cJ.point && YZ(JJ.point, cJ.point) && XZ(JJ.activeForPoint(JJ.to), cJ.activeForPoint(cJ.to)) || nJ.comparePoint(PJ, hJ, JJ.point, cJ.point), iJ = !1) : (iJ && nJ.boundChange(PJ), hJ > PJ && !XZ(JJ.active, cJ.active) && nJ.compareRange(PJ, hJ, JJ.active, cJ.active), FJ && hJ < WJ && (ZJ || JJ.openEnd(sJ) != cJ.openEnd(sJ)) && (iJ = !0)), sJ > WJ) break;
        PJ = sJ, eJ <= 0 && JJ.next(), eJ >= 0 && cJ.next()
      }
    }

    function XZ(JJ, ZJ) {
      if (JJ.length != ZJ.length) return !1;
      for (let cJ = 0; cJ < JJ.length; cJ++)
        if (JJ[cJ] != ZJ[cJ] && !YZ(JJ[cJ], ZJ[cJ])) return !1;
      return !0
    }

    function UZ(JJ, ZJ) {
      for (let cJ = ZJ, eJ = JJ.length - 1; cJ < eJ; cJ++) JJ[cJ] = JJ[cJ + 1];
      JJ.pop()
    }

    function TZ(JJ, ZJ, cJ) {
      for (let eJ = JJ.length - 1; eJ >= ZJ; eJ--) JJ[eJ + 1] = JJ[eJ];
      JJ[ZJ] = cJ
    }

    function oZ(JJ, ZJ) {
      let cJ = -1,
        eJ = 1e9;
      for (let sJ = 0; sJ < ZJ.length; sJ++)(ZJ[sJ] - eJ || JJ[sJ].endSide - JJ[cJ].endSide) < 0 && (cJ = sJ, eJ = ZJ[sJ]);
      return cJ
    }

    function Jc(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : JJ.length,
        eJ = 0;
      for (let sJ = 0; sJ < cJ && sJ < JJ.length;) 9 == JJ.charCodeAt(sJ) ? (eJ += ZJ - eJ % ZJ, sJ++) : (eJ++, sJ = EJ(JJ, sJ));
      return eJ
    }

    function Zc(JJ, ZJ, cJ, eJ) {
      for (let sJ = 0, nJ = 0;;) {
        if (nJ >= ZJ) return sJ;
        if (sJ == JJ.length) break;
        nJ += 9 == JJ.charCodeAt(sJ) ? cJ - nJ % cJ : 1, sJ = EJ(JJ, sJ)
      }
      return !0 === eJ ? -1 : JJ.length
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);