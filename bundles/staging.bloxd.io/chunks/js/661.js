export const id = 661;
export const ids = [661];
export const modules = {
  57415: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => Rn,
      g: () => yN,
      ChangeSet: () => CN,
      k: () => yn,
      o: () => UN,
      p: () => pn,
      r: () => xN,
      u: () => oN,
      y: () => On,
      G: () => xn,
      C: () => an,
      J: () => In,
      L: () => gn,
      O: () => qN,
      Q: () => jN,
      S: () => Jn,
      W: () => bN,
      Z: () => sN,
      bb: () => vn,
      cb: () => te,
      fb: () => ZN,
      gb: () => Oe,
      ib: () => GN
    });
    let tN = [],
      ON = [];

    function VN(NN) {
      if (NN < 768) return !1;
      for (let nN = 0, eN = tN.length;;) {
        let VN = nN + eN >> 1;
        if (NN < tN[VN]) eN = VN;
        else {
          if (!(NN >= ON[VN])) return !0;
          nN = VN + 1
        }
        if (nN == eN) return !1
      }
    }

    function uN(NN) {
      return NN >= 127462 && NN <= 127487
    }(() => {
      let NN = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((NN => NN ? parseInt(NN, 36) : 1));
      for (let nN = 0, eN = 0; nN < NN.length; nN++)(nN % 2 ? ON : tN).push(eN += NN[nN])
    })();
    const KN = 8205;

    function HN(NN, nN) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? FN : fN)(NN, nN, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function FN(NN, nN, eN) {
      if (nN == NN.length) return nN;
      nN && dN(NN.charCodeAt(nN)) && LN(NN.charCodeAt(nN - 1)) && nN--;
      let tN = rN(NN, nN);
      for (nN += BN(tN); nN < NN.length;) {
        let ON = rN(NN, nN);
        if (tN == KN || ON == KN || eN && VN(ON)) nN += BN(ON), tN = ON;
        else {
          if (!uN(ON)) break;
          {
            let eN = 0,
              tN = nN - 2;
            for (; tN >= 0 && uN(rN(NN, tN));) eN++, tN -= 2;
            if (eN % 2 == 0) break;
            nN += 2
          }
        }
      }
      return nN
    }

    function fN(NN, nN, eN) {
      for (; nN > 0;) {
        let tN = FN(NN, nN - 2, eN);
        if (tN < nN) return tN;
        nN--
      }
      return 0
    }

    function rN(NN, nN) {
      let eN = NN.charCodeAt(nN);
      if (!LN(eN) || nN + 1 == NN.length) return eN;
      let tN = NN.charCodeAt(nN + 1);
      return dN(tN) ? tN - 56320 + (eN - 55296 << 10) + 65536 : eN
    }

    function dN(NN) {
      return NN >= 56320 && NN < 57344
    }

    function LN(NN) {
      return NN >= 55296 && NN < 56320
    }

    function BN(NN) {
      return NN < 65536 ? 1 : 2
    }
    class jN {
      lineAt(NN) {
        if (NN < 0 || NN > this.length) throw new RangeError(`Invalid position ${NN} in document of length ${this.length}`);
        return this.lineInner(NN, !1, 1, 0)
      }
      line(NN) {
        if (NN < 1 || NN > this.lines) throw new RangeError(`Invalid line number ${NN} in ${this.lines}-line document`);
        return this.lineInner(NN, !0, 1, 0)
      }
      replace(NN, nN, eN) {
        [NN, nN] = wN(this, NN, nN);
        let tN = [];
        return this.decompose(0, NN, tN, 2), eN.length && eN.decompose(0, eN.length, tN, 3), this.decompose(nN, this.length, tN, 1), hN.from(tN, this.length - (nN - NN) + eN.length)
      }
      append(NN) {
        return this.replace(this.length, this.length, NN)
      }
      slice(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [NN, nN] = wN(this, NN, nN);
        let eN = [];
        return this.decompose(NN, nN, eN, 0), hN.from(eN, nN - NN)
      }
      eq(NN) {
        if (NN == this) return !0;
        if (NN.length != this.length || NN.lines != this.lines) return !1;
        let nN = this.scanIdentical(NN, 1),
          eN = this.length - this.scanIdentical(NN, -1),
          tN = new YN(this),
          ON = new YN(NN);
        for (let VN = nN, uN = nN;;) {
          if (tN.next(VN), ON.next(VN), VN = 0, tN.lineBreak != ON.lineBreak || tN.done != ON.done || tN.value != ON.value) return !1;
          if (uN += tN.value.length, tN.done || uN >= eN) return !0
        }
      }
      iter() {
        return new YN(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new gN(this, NN, nN)
      }
      iterLines(NN, nN) {
        let eN;
        if (null == NN) eN = this.iter();
        else {
          null == nN && (nN = this.lines + 1);
          let tN = this.line(NN).from;
          eN = this.iterRange(tN, Math.max(tN, nN == this.lines + 1 ? this.length : nN <= 1 ? 0 : this.line(nN - 1).to))
        }
        return new JN(eN)
      }
      toString() {
        return this.sliceString(0)
      }
      toJSON() {
        let NN = [];
        return this.flatten(NN), NN
      }
      constructor() {}
      static of (NN) {
        if (0 == NN.length) throw new RangeError("A document must have at least one line");
        return 1 != NN.length || NN[0] ? NN.length <= 32 ? new TN(NN) : hN.from(TN.split(NN, [])) : jN.empty
      }
    }
    class TN extends jN {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(NN) {
          let nN = -1;
          for (let eN of NN) nN += eN.length + 1;
          return nN
        }(NN);
        super(), this.text = NN, this.length = nN
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(NN, nN, eN, tN) {
        for (let ON = 0;; ON++) {
          let VN = this.text[ON],
            uN = tN + VN.length;
          if ((nN ? eN : uN) >= NN) return new iN(tN, uN, eN, VN);
          tN = uN + 1, eN++
        }
      }
      decompose(NN, nN, eN, tN) {
        let ON = NN <= 0 && nN >= this.length ? this : new TN(XN(this.text, NN, nN), Math.min(nN, this.length) - Math.max(0, NN));
        if (1 & tN) {
          let NN = eN.pop(),
            nN = RN(ON.text, NN.text.slice(), 0, ON.length);
          if (nN.length <= 32) eN.push(new TN(nN, NN.length + ON.length));
          else {
            let NN = nN.length >> 1;
            eN.push(new TN(nN.slice(0, NN)), new TN(nN.slice(NN)))
          }
        } else eN.push(ON)
      }
      replace(NN, nN, eN) {
        if (!(eN instanceof TN)) return super.replace(NN, nN, eN);
        [NN, nN] = wN(this, NN, nN);
        let tN = RN(this.text, RN(eN.text, XN(this.text, 0, NN)), nN),
          ON = this.length + eN.length - (nN - NN);
        return tN.length <= 32 ? new TN(tN, ON) : hN.from(TN.split(tN, []), ON)
      }
      sliceString(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [NN, nN] = wN(this, NN, nN);
        let tN = "";
        for (let ON = 0, VN = 0; ON <= nN && VN < this.text.length; VN++) {
          let uN = this.text[VN],
            KN = ON + uN.length;
          ON > NN && VN && (tN += eN), NN < KN && nN > ON && (tN += uN.slice(Math.max(0, NN - ON), nN - ON)), ON = KN + 1
        }
        return tN
      }
      flatten(NN) {
        for (let nN of this.text) NN.push(nN)
      }
      scanIdentical() {
        return 0
      }
      static split(NN, nN) {
        let eN = [],
          tN = -1;
        for (let ON of NN) eN.push(ON), tN += ON.length + 1, 32 == eN.length && (nN.push(new TN(eN, tN)), eN = [], tN = -1);
        return tN > -1 && nN.push(new TN(eN, tN)), nN
      }
    }
    class hN extends jN {
      constructor(NN, nN) {
        super(), this.children = NN, this.length = nN, this.lines = 0;
        for (let eN of NN) this.lines += eN.lines
      }
      lineInner(NN, nN, eN, tN) {
        for (let ON = 0;; ON++) {
          let VN = this.children[ON],
            uN = tN + VN.length,
            KN = eN + VN.lines - 1;
          if ((nN ? KN : uN) >= NN) return VN.lineInner(NN, nN, eN, tN);
          tN = uN + 1, eN = KN + 1
        }
      }
      decompose(NN, nN, eN, tN) {
        for (let ON = 0, VN = 0; VN <= nN && ON < this.children.length; ON++) {
          let uN = this.children[ON],
            KN = VN + uN.length;
          if (NN <= KN && nN >= VN) {
            let ON = tN & ((VN <= NN ? 1 : 0) | (KN >= nN ? 2 : 0));
            VN >= NN && KN <= nN && !ON ? eN.push(uN) : uN.decompose(NN - VN, nN - VN, eN, ON)
          }
          VN = KN + 1
        }
      }
      replace(NN, nN, eN) {
        if ([NN, nN] = wN(this, NN, nN), eN.lines < this.lines)
          for (let tN = 0, ON = 0; tN < this.children.length; tN++) {
            let VN = this.children[tN],
              uN = ON + VN.length;
            if (NN >= ON && nN <= uN) {
              let KN = VN.replace(NN - ON, nN - ON, eN),
                HN = this.lines - VN.lines + KN.lines;
              if (KN.lines < HN >> 4 && KN.lines > HN >> 6) {
                let ON = this.children.slice();
                return ON[tN] = KN, new hN(ON, this.length - (nN - NN) + eN.length)
              }
              return super.replace(ON, uN, KN)
            }
            ON = uN + 1
          }
        return super.replace(NN, nN, eN)
      }
      sliceString(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [NN, nN] = wN(this, NN, nN);
        let tN = "";
        for (let ON = 0, VN = 0; ON < this.children.length && VN <= nN; ON++) {
          let uN = this.children[ON],
            KN = VN + uN.length;
          VN > NN && ON && (tN += eN), NN < KN && nN > VN && (tN += uN.sliceString(NN - VN, nN - VN, eN)), VN = KN + 1
        }
        return tN
      }
      flatten(NN) {
        for (let nN of this.children) nN.flatten(NN)
      }
      scanIdentical(NN, nN) {
        if (!(NN instanceof hN)) return 0;
        let eN = 0,
          [tN, ON, VN, uN] = nN > 0 ? [0, 0, this.children.length, NN.children.length] : [this.children.length - 1, NN.children.length - 1, -1, -1];
        for (;; tN += nN, ON += nN) {
          if (tN == VN || ON == uN) return eN;
          let KN = this.children[tN],
            HN = NN.children[ON];
          if (KN != HN) return eN + KN.scanIdentical(HN, nN);
          eN += KN.length + 1
        }
      }
      static from(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NN.reduce(((NN, nN) => NN + nN.length + 1), -1),
          eN = 0;
        for (let dN of NN) eN += dN.lines;
        if (eN < 32) {
          let eN = [];
          for (let nN of NN) nN.flatten(eN);
          return new TN(eN, nN)
        }
        let tN = Math.max(32, eN >> 5),
          ON = tN << 1,
          VN = tN >> 1,
          uN = [],
          KN = 0,
          HN = -1,
          FN = [];

        function fN(NN) {
          let nN;
          if (NN.lines > ON && NN instanceof hN)
            for (let eN of NN.children) fN(eN);
          else NN.lines > VN && (KN > VN || !KN) ? (rN(), uN.push(NN)) : NN instanceof TN && KN && (nN = FN[FN.length - 1]) instanceof TN && NN.lines + nN.lines <= 32 ? (KN += NN.lines, HN += NN.length + 1, FN[FN.length - 1] = new TN(nN.text.concat(NN.text), nN.length + 1 + NN.length)) : (KN + NN.lines > tN && rN(), KN += NN.lines, HN += NN.length + 1, FN.push(NN))
        }

        function rN() {
          0 != KN && (uN.push(1 == FN.length ? FN[0] : hN.from(FN, HN)), HN = -1, KN = FN.length = 0)
        }
        for (let dN of NN) fN(dN);
        return rN(), 1 == uN.length ? uN[0] : new hN(uN, nN)
      }
    }

    function RN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let ON = 0, VN = 0, uN = !0; VN < NN.length && ON <= tN; VN++) {
        let KN = NN[VN],
          HN = ON + KN.length;
        HN >= eN && (HN > tN && (KN = KN.slice(0, tN - ON)), ON < eN && (KN = KN.slice(eN - ON)), uN ? (nN[nN.length - 1] += KN, uN = !1) : nN.push(KN)), ON = HN + 1
      }
      return nN
    }

    function XN(NN, nN, eN) {
      return RN(NN, [""], nN, eN)
    }
    jN.empty = new TN([""], 0);
    class YN {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = nN, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [NN], this.offsets = [nN > 0 ? 1 : (NN instanceof TN ? NN.text.length : NN.children.length) << 1]
      }
      nextInner(NN, nN) {
        for (this.done = this.lineBreak = !1;;) {
          let eN = this.nodes.length - 1,
            tN = this.nodes[eN],
            ON = this.offsets[eN],
            VN = ON >> 1,
            uN = tN instanceof TN ? tN.text.length : tN.children.length;
          if (VN == (nN > 0 ? uN : 0)) {
            if (0 == eN) return this.done = !0, this.value = "", this;
            nN > 0 && this.offsets[eN - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & ON) == (nN > 0 ? 0 : 1)) {
            if (this.offsets[eN] += nN, 0 == NN) return this.lineBreak = !0, this.value = "\n", this;
            NN--
          } else if (tN instanceof TN) {
            let ON = tN.text[VN + (nN < 0 ? -1 : 0)];
            if (this.offsets[eN] += nN, ON.length > Math.max(0, NN)) return this.value = 0 == NN ? ON : nN > 0 ? ON.slice(NN) : ON.slice(0, ON.length - NN), this;
            NN -= ON.length
          } else {
            let ON = tN.children[VN + (nN < 0 ? -1 : 0)];
            NN > ON.length ? (NN -= ON.length, this.offsets[eN] += nN) : (nN < 0 && this.offsets[eN]--, this.nodes.push(ON), this.offsets.push(nN > 0 ? 1 : (ON instanceof TN ? ON.text.length : ON.children.length) << 1))
          }
        }
      }
      next() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return NN < 0 && (this.nextInner(-NN, -this.dir), NN = this.value.length), this.nextInner(NN, this.dir)
      }
    }
    class gN {
      constructor(NN, nN, eN) {
        this.value = "", this.done = !1, this.cursor = new YN(NN, nN > eN ? -1 : 1), this.pos = nN > eN ? NN.length : 0, this.from = Math.min(nN, eN), this.to = Math.max(nN, eN)
      }
      nextInner(NN, nN) {
        if (nN < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        NN += Math.max(0, nN < 0 ? this.pos - this.to : this.from - this.pos);
        let eN = nN < 0 ? this.pos - this.from : this.to - this.pos;
        NN > eN && (NN = eN), eN -= NN;
        let {
          value: tN
        } = this.cursor.next(NN);
        return this.pos += (tN.length + NN) * nN, this.value = tN.length <= eN ? tN : nN < 0 ? tN.slice(tN.length - eN) : tN.slice(0, eN), this.done = !this.value, this
      }
      next() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return NN < 0 ? NN = Math.max(NN, this.from - this.pos) : NN > 0 && (NN = Math.min(NN, this.to - this.pos)), this.nextInner(NN, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class JN {
      constructor(NN) {
        this.inner = NN, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: nN,
            lineBreak: eN,
            value: tN
          } = this.inner.next(NN);
        return nN && this.afterBreak ? (this.value = "", this.afterBreak = !1) : nN ? (this.done = !0, this.value = "") : eN ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = tN, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (jN.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, YN.prototype[Symbol.iterator] = gN.prototype[Symbol.iterator] = JN.prototype[Symbol.iterator] = function() {
      return this
    });
    class iN {
      constructor(NN, nN, eN, tN) {
        this.from = NN, this.to = nN, this.number = eN, this.text = tN
      }
      get length() {
        return this.to - this.from
      }
    }

    function wN(NN, nN, eN) {
      return [nN = Math.max(0, Math.min(NN.length, nN)), Math.max(nN, Math.min(NN.length, eN))]
    }

    function ZN(NN, nN) {
      return HN(NN, nN, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function bN(NN, nN) {
      let eN = NN.charCodeAt(nN);
      if (!((tN = eN) >= 55296 && tN < 56320) || nN + 1 == NN.length) return eN;
      var tN;
      let ON = NN.charCodeAt(nN + 1);
      return function(NN) {
        return NN >= 56320 && NN < 57344
      }(ON) ? ON - 56320 + (eN - 55296 << 10) + 65536 : eN
    }

    function GN(NN) {
      return NN <= 65535 ? String.fromCharCode(NN) : (NN -= 65536, String.fromCharCode(55296 + (NN >> 10), 56320 + (1023 & NN)))
    }

    function sN(NN) {
      return NN < 65536 ? 1 : 2
    }
    const cN = /\r\n?|\n/;
    var oN = function(NN) {
      return NN[NN.Simple = 0] = "Simple", NN[NN.TrackDel = 1] = "TrackDel", NN[NN.TrackBefore = 2] = "TrackBefore", NN[NN.TrackAfter = 3] = "TrackAfter", NN
    }(oN || (oN = {}));
    class yN {
      constructor(NN) {
        this.sections = NN
      }
      get length() {
        let NN = 0;
        for (let nN = 0; nN < this.sections.length; nN += 2) NN += this.sections[nN];
        return NN
      }
      get newLength() {
        let NN = 0;
        for (let nN = 0; nN < this.sections.length; nN += 2) {
          let eN = this.sections[nN + 1];
          NN += eN < 0 ? this.sections[nN] : eN
        }
        return NN
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(NN) {
        for (let nN = 0, eN = 0, tN = 0; nN < this.sections.length;) {
          let ON = this.sections[nN++],
            VN = this.sections[nN++];
          VN < 0 ? (NN(eN, tN, ON), tN += ON) : tN += VN, eN += ON
        }
      }
      iterChangedRanges(NN) {
        pN(this, NN, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let NN = [];
        for (let nN = 0; nN < this.sections.length;) {
          let eN = this.sections[nN++],
            tN = this.sections[nN++];
          tN < 0 ? NN.push(eN, tN) : NN.push(tN, eN)
        }
        return new yN(NN)
      }
      composeDesc(NN) {
        return this.empty ? NN : NN.empty ? this : IN(this, NN)
      }
      mapDesc(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return NN.empty ? this : vN(this, NN, nN)
      }
      mapPos(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oN.Simple,
          tN = 0,
          ON = 0;
        for (let VN = 0; VN < this.sections.length;) {
          let uN = this.sections[VN++],
            KN = this.sections[VN++],
            HN = tN + uN;
          if (KN < 0) {
            if (HN > NN) return ON + (NN - tN);
            ON += uN
          } else {
            if (eN != oN.Simple && HN >= NN && (eN == oN.TrackDel && tN < NN && HN > NN || eN == oN.TrackBefore && tN < NN || eN == oN.TrackAfter && HN > NN)) return null;
            if (HN > NN || HN == NN && nN < 0 && !uN) return NN == tN || nN < 0 ? ON : ON + KN;
            ON += KN
          }
          tN = HN
        }
        if (NN > tN) throw new RangeError(`Position ${NN} is out of range for changeset of length ${tN}`);
        return ON
      }
      touchesRange(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NN;
        for (let eN = 0, tN = 0; eN < this.sections.length && tN <= nN;) {
          let ON = tN + this.sections[eN++];
          if (this.sections[eN++] >= 0 && tN <= nN && ON >= NN) return !(tN < NN && ON > nN) || "cover";
          tN = ON
        }
        return !1
      }
      toString() {
        let NN = "";
        for (let nN = 0; nN < this.sections.length;) {
          let eN = this.sections[nN++],
            tN = this.sections[nN++];
          NN += (NN ? " " : "") + eN + (tN >= 0 ? ":" + tN : "")
        }
        return NN
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(NN) {
        if (!Array.isArray(NN) || NN.length % 2 || NN.some((NN => "number" != typeof NN))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new yN(NN)
      }
      static create(NN) {
        return new yN(NN)
      }
    }
    class CN extends yN {
      constructor(NN, nN) {
        super(NN), this.inserted = nN
      }
      apply(NN) {
        if (this.length != NN.length) throw new RangeError("Applying change set to a document with the wrong length");
        return pN(this, ((nN, eN, tN, ON, VN) => NN = NN.replace(tN, tN + (eN - nN), VN)), !1), NN
      }
      mapDesc(NN) {
        return vN(this, NN, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(NN) {
        let nN = this.sections.slice(),
          eN = [];
        for (let tN = 0, ON = 0; tN < nN.length; tN += 2) {
          let VN = nN[tN],
            uN = nN[tN + 1];
          if (uN >= 0) {
            nN[tN] = uN, nN[tN + 1] = VN;
            let KN = tN >> 1;
            for (; eN.length < KN;) eN.push(jN.empty);
            eN.push(VN ? NN.slice(ON, ON + VN) : jN.empty)
          }
          ON += VN
        }
        return new CN(nN, eN)
      }
      compose(NN) {
        return this.empty ? NN : NN.empty ? this : IN(this, NN, !0)
      }
      map(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return NN.empty ? this : vN(this, NN, nN, !0)
      }
      iterChanges(NN) {
        pN(this, NN, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return yN.create(this.sections)
      }
      filter(NN) {
        let nN = [],
          eN = [],
          tN = [],
          ON = new SN(this);
        NN: for (let VN = 0, uN = 0;;) {
          let KN = VN == NN.length ? 1e9 : NN[VN++];
          for (; uN < KN || uN == KN && 0 == ON.len;) {
            if (ON.done) break NN;
            let NN = Math.min(ON.len, KN - uN);
            MN(tN, NN, -1);
            let VN = -1 == ON.ins ? -1 : 0 == ON.off ? ON.ins : 0;
            MN(nN, NN, VN), VN > 0 && DN(eN, nN, ON.text), ON.forward(NN), uN += NN
          }
          let HN = NN[VN++];
          for (; uN < HN;) {
            if (ON.done) break NN;
            let NN = Math.min(ON.len, HN - uN);
            MN(nN, NN, -1), MN(tN, NN, -1 == ON.ins ? -1 : 0 == ON.off ? ON.ins : 0), ON.forward(NN), uN += NN
          }
        }
        return {
          changes: new CN(nN, eN),
          filtered: yN.create(tN)
        }
      }
      toJSON() {
        let NN = [];
        for (let nN = 0; nN < this.sections.length; nN += 2) {
          let eN = this.sections[nN],
            tN = this.sections[nN + 1];
          tN < 0 ? NN.push(eN) : 0 == tN ? NN.push([eN]) : NN.push([eN].concat(this.inserted[nN >> 1].toJSON()))
        }
        return NN
      }
      static of (NN, nN, eN) {
        let tN = [],
          ON = [],
          VN = 0,
          uN = null;

        function KN() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !tN.length) return;
          VN < nN && MN(tN, nN - VN, -1);
          let NN = new CN(tN, ON);
          uN = uN ? uN.compose(NN.map(uN)) : NN, tN = [], ON = [], VN = 0
        }
        return function NN(HN) {
          if (Array.isArray(HN))
            for (let nN of HN) NN(nN);
          else if (HN instanceof CN) {
            if (HN.length != nN) throw new RangeError(`Mismatched change set length (got ${HN.length}, expected ${nN})`);
            KN(), uN = uN ? uN.compose(HN.map(uN)) : HN
          } else {
            let {
              from: NN,
              to: uN = NN,
              insert: FN
            } = HN;
            if (NN > uN || NN < 0 || uN > nN) throw new RangeError(`Invalid change range ${NN} to ${uN} (in doc of length ${nN})`);
            let fN = FN ? "string" == typeof FN ? jN.of(FN.split(eN || cN)) : FN : jN.empty,
              rN = fN.length;
            if (NN == uN && 0 == rN) return;
            NN < VN && KN(), NN > VN && MN(tN, NN - VN, -1), MN(tN, uN - NN, rN), DN(ON, tN, fN), VN = uN
          }
        }(NN), KN(!uN), uN
      }
      static empty(NN) {
        return new CN(NN ? [NN, -1] : [], [])
      }
      static fromJSON(NN) {
        if (!Array.isArray(NN)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let nN = [],
          eN = [];
        for (let tN = 0; tN < NN.length; tN++) {
          let ON = NN[tN];
          if ("number" == typeof ON) nN.push(ON, -1);
          else {
            if (!Array.isArray(ON) || "number" != typeof ON[0] || ON.some(((NN, nN) => nN && "string" != typeof NN))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == ON.length) nN.push(ON[0], 0);
            else {
              for (; eN.length < tN;) eN.push(jN.empty);
              eN[tN] = jN.of(ON.slice(1)), nN.push(ON[0], eN[tN].length)
            }
          }
        }
        return new CN(nN, eN)
      }
      static createSet(NN, nN) {
        return new CN(NN, nN)
      }
    }

    function MN(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == nN && eN <= 0) return;
      let ON = NN.length - 2;
      ON >= 0 && eN <= 0 && eN == NN[ON + 1] ? NN[ON] += nN : ON >= 0 && 0 == nN && 0 == NN[ON] ? NN[ON + 1] += eN : tN ? (NN[ON] += nN, NN[ON + 1] += eN) : NN.push(nN, eN)
    }

    function DN(NN, nN, eN) {
      if (0 == eN.length) return;
      let tN = nN.length - 2 >> 1;
      if (tN < NN.length) NN[NN.length - 1] = NN[NN.length - 1].append(eN);
      else {
        for (; NN.length < tN;) NN.push(jN.empty);
        NN.push(eN)
      }
    }

    function pN(NN, nN, eN) {
      let tN = NN.inserted;
      for (let ON = 0, VN = 0, uN = 0; uN < NN.sections.length;) {
        let KN = NN.sections[uN++],
          HN = NN.sections[uN++];
        if (HN < 0) ON += KN, VN += KN;
        else {
          let FN = ON,
            fN = VN,
            rN = jN.empty;
          for (; FN += KN, fN += HN, HN && tN && (rN = rN.append(tN[uN - 2 >> 1])), !(eN || uN == NN.sections.length || NN.sections[uN + 1] < 0);) KN = NN.sections[uN++], HN = NN.sections[uN++];
          nN(ON, FN, VN, fN, rN), ON = FN, VN = fN
        }
      }
    }

    function vN(NN, nN, eN) {
      let tN = [],
        ON = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        VN = new SN(NN),
        uN = new SN(nN),
        KN = 0;
      for (let HN = -1;;) {
        if (++KN > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (VN.done && uN.len || uN.done && VN.len) throw new Error("Mismatched change set lengths");
        if (-1 == VN.ins && -1 == uN.ins) {
          let NN = Math.min(VN.len, uN.len);
          MN(tN, NN, -1), VN.forward(NN), uN.forward(NN)
        } else if (uN.ins >= 0 && (VN.ins < 0 || HN == VN.i || 0 == VN.off && (uN.len < VN.len || uN.len == VN.len && !eN))) {
          let NN = uN.len;
          for (MN(tN, uN.ins, -1); NN;) {
            if (++KN > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let nN = Math.min(VN.len, NN);
            VN.ins >= 0 && HN < VN.i && VN.len <= nN && (MN(tN, 0, VN.ins), ON && DN(ON, tN, VN.text), HN = VN.i), VN.forward(nN), NN -= nN
          }
          uN.next()
        } else {
          if (!(VN.ins >= 0)) {
            if (VN.done && uN.done) return ON ? CN.createSet(tN, ON) : yN.create(tN);
            throw new Error("Mismatched change set lengths")
          } {
            let NN = 0,
              nN = VN.len;
            for (; nN;) {
              if (++KN > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == uN.ins) {
                let eN = Math.min(nN, uN.len);
                NN += eN, nN -= eN, uN.forward(eN)
              } else {
                if (!(0 == uN.ins && uN.len < nN)) break;
                nN -= uN.len, uN.next()
              }
            }
            MN(tN, NN, HN < VN.i ? VN.ins : 0), ON && HN < VN.i && DN(ON, tN, VN.text), HN = VN.i, VN.forward(VN.len - nN)
          }
        }
      }
    }

    function IN(NN, nN) {
      let eN = [],
        tN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        ON = new SN(NN),
        VN = new SN(nN),
        uN = 0;
      for (let KN = !1;;) {
        if (++uN > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (ON.done && VN.done) return tN ? CN.createSet(eN, tN) : yN.create(eN);
        if (0 == ON.ins) MN(eN, ON.len, 0, KN), ON.next();
        else if (0 != VN.len || VN.done) {
          if (ON.done || VN.done) throw new Error("Mismatched change set lengths");
          {
            let NN = Math.min(ON.len2, VN.len),
              nN = eN.length;
            if (-1 == ON.ins) {
              let nN = -1 == VN.ins ? -1 : VN.off ? 0 : VN.ins;
              MN(eN, NN, nN, KN), tN && nN && DN(tN, eN, VN.text)
            } else - 1 == VN.ins ? (MN(eN, ON.off ? 0 : ON.len, NN, KN), tN && DN(tN, eN, ON.textBit(NN))) : (MN(eN, ON.off ? 0 : ON.len, VN.off ? 0 : VN.ins, KN), tN && !VN.off && DN(tN, eN, VN.text));
            KN = (ON.ins > NN || VN.ins >= 0 && VN.len > NN) && (KN || eN.length > nN), ON.forward2(NN), VN.forward(NN)
          }
        } else MN(eN, 0, VN.ins, KN), tN && DN(tN, eN, VN.text), VN.next()
      }
    }
    class SN {
      constructor(NN) {
        this.set = NN, this.i = 0, this.next()
      }
      next() {
        let {
          sections: NN
        } = this.set;
        this.i < NN.length ? (this.len = NN[this.i++], this.ins = NN[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
      }
      get done() {
        return -2 == this.ins
      }
      get len2() {
        return this.ins < 0 ? this.len : this.ins
      }
      get text() {
        let {
          inserted: NN
        } = this.set, nN = this.i - 2 >> 1;
        return nN >= NN.length ? jN.empty : NN[nN]
      }
      textBit(NN) {
        let {
          inserted: nN
        } = this.set, eN = this.i - 2 >> 1;
        return eN >= nN.length && !NN ? jN.empty : nN[eN].slice(this.off, null == NN ? void 0 : this.off + NN)
      }
      forward(NN) {
        NN == this.len ? this.next() : (this.len -= NN, this.off += NN)
      }
      forward2(NN) {
        -1 == this.ins ? this.forward(NN) : NN == this.ins ? this.next() : (this.ins -= NN, this.off += NN)
      }
    }
    class kN {
      constructor(NN, nN, eN) {
        this.from = NN, this.to = nN, this.flags = eN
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
        let NN = 7 & this.flags;
        return 7 == NN ? null : NN
      }
      get goalColumn() {
        let NN = this.flags >> 6;
        return 16777215 == NN ? void 0 : NN
      }
      map(NN) {
        let nN, eN, tN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? nN = eN = NN.mapPos(this.from, tN) : (nN = NN.mapPos(this.from, 1), eN = NN.mapPos(this.to, -1)), nN == this.from && eN == this.to ? this : new kN(nN, eN, this.flags)
      }
      extend(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NN,
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (NN <= this.anchor && nN >= this.anchor) return UN.range(NN, nN, void 0, void 0, eN);
        let tN = Math.abs(NN - this.anchor) > Math.abs(nN - this.anchor) ? NN : nN;
        return UN.range(this.anchor, tN, void 0, void 0, eN)
      }
      eq(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == NN.anchor && this.head == NN.head && this.goalColumn == NN.goalColumn && (!nN || !this.empty || this.assoc == NN.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(NN) {
        if (!NN || "number" != typeof NN.anchor || "number" != typeof NN.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return UN.range(NN.anchor, NN.head)
      }
      static create(NN, nN, eN) {
        return new kN(NN, nN, eN)
      }
    }
    class UN {
      constructor(NN, nN) {
        this.bT = NN, this.mainIndex = nN
      }
      map(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return NN.empty ? this : UN.create(this.bT.map((eN => eN.map(NN, nN))), this.mainIndex)
      }
      eq(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.bT.length != NN.bT.length || this.mainIndex != NN.mainIndex) return !1;
        for (let eN = 0; eN < this.bT.length; eN++)
          if (!this.bT[eN].eq(NN.bT[eN], nN)) return !1;
        return !0
      }
      get main() {
        return this.bT[this.mainIndex]
      }
      asSingle() {
        return 1 == this.bT.length ? this : new UN([this.main], 0)
      }
      addRange(NN) {
        let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return UN.create([NN].concat(this.bT), nN ? 0 : this.mainIndex + 1)
      }
      replaceRange(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          eN = this.bT.slice();
        return eN[nN] = NN, UN.create(eN, this.mainIndex)
      }
      toJSON() {
        return {
          bT: this.bT.map((NN => NN.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(NN) {
        if (!NN || !Array.isArray(NN.bT) || "number" != typeof NN.main || NN.main >= NN.bT.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new UN(NN.bT.map((NN => kN.fromJSON(NN))), NN.main)
      }
      static single(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NN;
        return new UN([UN.range(NN, nN)], 0)
      }
      static create(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == NN.length) throw new RangeError("A selection needs at least one range");
        for (let eN = 0, tN = 0; tN < NN.length; tN++) {
          let ON = NN[tN];
          if (ON.empty ? ON.from <= eN : ON.from < eN) return UN.normalized(NN.slice(), nN);
          eN = ON.to
        }
        return new UN(NN, nN)
      }
      static cursor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eN = arguments.length > 2 ? arguments[2] : void 0,
          tN = arguments.length > 3 ? arguments[3] : void 0;
        return kN.create(NN, NN, (0 == nN ? 0 : nN < 0 ? 8 : 16) | (null == eN ? 7 : Math.min(6, eN)) | (null !== tN && void 0 !== tN ? tN : 16777215) << 6)
      }
      static range(NN, nN, eN, tN, ON) {
        let VN = (null !== eN && void 0 !== eN ? eN : 16777215) << 6 | (null == tN ? 7 : Math.min(6, tN));
        return ON || NN == nN || (ON = nN < NN ? 1 : -1), nN < NN ? kN.create(nN, NN, 48 | VN) : kN.create(NN, nN, (ON ? ON < 0 ? 8 : 16 : 0) | VN)
      }
      static normalized(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eN = NN[nN];
        NN.sort(((NN, nN) => NN.from - nN.from)), nN = NN.indexOf(eN);
        for (let tN = 1; tN < NN.length; tN++) {
          let eN = NN[tN],
            ON = NN[tN - 1];
          if (eN.empty ? eN.from <= ON.to : eN.from < ON.to) {
            let VN = ON.from,
              uN = Math.max(eN.to, ON.to);
            tN <= nN && nN--, NN.splice(--tN, 2, eN.anchor > eN.head ? UN.range(uN, VN) : UN.range(VN, uN))
          }
        }
        return new UN(NN, nN)
      }
    }

    function QN(NN, nN) {
      for (let eN of NN.bT)
        if (eN.to > nN) throw new RangeError("Selection points outside of document")
    }
    let lN = 0;
    class xN {
      constructor(NN, nN, eN, tN, ON) {
        this.combine = NN, this.compareInput = nN, this.compare = eN, this.isStatic = tN, this.id = lN++, this.default = NN([]), this.extensions = "function" == typeof ON ? ON(this) : ON
      }
      get reader() {
        return this
      }
      static define() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new xN(NN.combine || (NN => NN), NN.compareInput || ((NN, nN) => NN === nN), NN.compare || (NN.combine ? (NN, nN) => NN === nN : aN), !!NN.static, NN.enables)
      }
      of(NN) {
        return new PN([], this, 0, NN)
      }
      compute(NN, nN) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new PN(NN, this, 1, nN)
      }
      computeN(NN, nN) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new PN(NN, this, 2, nN)
      }
      from(NN, nN) {
        return nN || (nN = NN => NN), this.compute([NN], (eN => nN(eN.field(NN))))
      }
    }

    function aN(NN, nN) {
      return NN == nN || NN.length == nN.length && NN.every(((NN, eN) => NN === nN[eN]))
    }
    class PN {
      constructor(NN, nN, eN, tN) {
        this.dependencies = NN, this.facet = nN, this.type = eN, this.value = tN, this.id = lN++
      }
      dynamicSlot(NN) {
        var nN;
        let eN = this.value,
          tN = this.facet.compareInput,
          ON = this.id,
          VN = NN[ON] >> 1,
          uN = 2 == this.type,
          KN = !1,
          HN = !1,
          FN = [];
        for (let fN of this.dependencies) "doc" == fN ? KN = !0 : "selection" == fN ? HN = !0 : 0 == (1 & (null !== (nN = NN[fN.id]) && void 0 !== nN ? nN : 1)) && FN.push(NN[fN.id]);
        return {
          create: NN => (NN.values[VN] = eN(NN), 1),
          update(NN, nN) {
            if (KN && nN.docChanged || HN && (nN.docChanged || nN.selection) || mN(NN, FN)) {
              let nN = eN(NN);
              if (uN ? !EN(nN, NN.values[VN], tN) : !tN(nN, NN.values[VN])) return NN.values[VN] = nN, 1
            }
            return 0
          },
          reconfigure: (NN, nN) => {
            let KN, HN = nN.config.address[ON];
            if (null != HN) {
              let ON = fn(nN, HN);
              if (this.dependencies.every((eN => eN instanceof xN ? nN.facet(eN) === NN.facet(eN) : !(eN instanceof qN) || nN.field(eN, !1) == NN.field(eN, !1))) || (uN ? EN(KN = eN(NN), ON, tN) : tN(KN = eN(NN), ON))) return NN.values[VN] = ON, 0
            } else KN = eN(NN);
            return NN.values[VN] = KN, 1
          }
        }
      }
    }

    function EN(NN, nN, eN) {
      if (NN.length != nN.length) return !1;
      for (let tN = 0; tN < NN.length; tN++)
        if (!eN(NN[tN], nN[tN])) return !1;
      return !0
    }

    function mN(NN, nN) {
      let eN = !1;
      for (let tN of nN) 1 & Fn(NN, tN) && (eN = !0);
      return eN
    }

    function WN(NN, nN, eN) {
      let tN = eN.map((nN => NN[nN.id])),
        ON = eN.map((NN => NN.type)),
        VN = tN.filter((NN => !(1 & NN))),
        uN = NN[nN.id] >> 1;

      function KN(NN) {
        let eN = [];
        for (let nN = 0; nN < tN.length; nN++) {
          let VN = fn(NN, tN[nN]);
          if (2 == ON[nN])
            for (let NN of VN) eN.push(NN);
          else eN.push(VN)
        }
        return nN.combine(eN)
      }
      return {
        create(NN) {
          for (let nN of tN) Fn(NN, nN);
          return NN.values[uN] = KN(NN), 1
        },
        update(NN, eN) {
          if (!mN(NN, VN)) return 0;
          let tN = KN(NN);
          return nN.compare(tN, NN.values[uN]) ? 0 : (NN.values[uN] = tN, 1)
        },
        reconfigure(NN, ON) {
          let VN = mN(NN, tN),
            HN = ON.config.facets[nN.id],
            FN = ON.facet(nN);
          if (HN && !VN && aN(eN, HN)) return NN.values[uN] = FN, 0;
          let fN = KN(NN);
          return nN.compare(fN, FN) ? (NN.values[uN] = FN, 0) : (NN.values[uN] = fN, 1)
        }
      }
    }
    const zN = xN.define({
      static: !0
    });
    class qN {
      constructor(NN, nN, eN, tN, ON) {
        this.id = NN, this.createF = nN, this.updateF = eN, this.compareF = tN, this.spec = ON, this.provides = void 0
      }
      static define(NN) {
        let nN = new qN(lN++, NN.create, NN.update, NN.compare || ((NN, nN) => NN === nN), NN);
        return NN.provide && (nN.provides = NN.provide(nN)), nN
      }
      create(NN) {
        let nN = NN.facet(zN).find((NN => NN.field == this));
        return ((null === nN || void 0 === nN ? void 0 : nN.create) || this.createF)(NN)
      }
      slot(NN) {
        let nN = NN[this.id] >> 1;
        return {
          create: NN => (NN.values[nN] = this.create(NN), 1),
          update: (NN, eN) => {
            let tN = NN.values[nN],
              ON = this.updateF(tN, eN);
            return this.compareF(tN, ON) ? 0 : (NN.values[nN] = ON, 1)
          },
          reconfigure: (NN, eN) => {
            let tN, ON = NN.facet(zN),
              VN = eN.facet(zN);
            return (tN = ON.find((NN => NN.field == this))) && tN != VN.find((NN => NN.field == this)) ? (NN.values[nN] = tN.create(NN), 1) : null != eN.config.address[this.id] ? (NN.values[nN] = eN.field(this), 0) : (NN.values[nN] = this.create(NN), 1)
          }
        }
      }
      init(NN) {
        return [this, zN.of({
          field: this,
          create: NN
        })]
      }
      get extension() {
        return this
      }
    }
    const AN = 4,
      Nn = 3,
      nn = 2,
      en = 1;

    function tn(NN) {
      return nN => new Vn(nN, NN)
    }
    const On = {
      highest: tn(0),
      high: tn(en),
      default: tn(nn),
      low: tn(Nn),
      lowest: tn(AN)
    };
    class Vn {
      constructor(NN, nN) {
        this.inner = NN, this.prec = nN
      }
    }
    class un {
      of(NN) {
        return new Kn(this, NN)
      }
      reconfigure(NN) {
        return un.reconfigure.of({
          compartment: this,
          extension: NN
        })
      }
      get(NN) {
        return NN.config.compartments.get(this)
      }
    }
    class Kn {
      constructor(NN, nN) {
        this.compartment = NN, this.inner = nN
      }
    }
    class Hn {
      constructor(NN, nN, eN, tN, ON, VN) {
        for (this.base = NN, this.compartments = nN, this.dynamicSlots = eN, this.address = tN, this.staticValues = ON, this.facets = VN, this.statusTemplate = []; this.statusTemplate.length < eN.length;) this.statusTemplate.push(0)
      }
      staticFacet(NN) {
        let nN = this.address[NN.id];
        return null == nN ? NN.default : this.staticValues[nN >> 1]
      }
      static resolve(NN, nN, eN) {
        let tN = [],
          ON = Object.create(null),
          VN = new Map;
        for (let rN of function(NN, nN, eN) {
            let tN = [
                [],
                [],
                [],
                [],
                []
              ],
              ON = new Map;

            function VN(NN, uN) {
              let KN = ON.get(NN);
              if (null != KN) {
                if (KN <= uN) return;
                let nN = tN[KN].indexOf(NN);
                nN > -1 && tN[KN].splice(nN, 1), NN instanceof Kn && eN.delete(NN.compartment)
              }
              if (ON.set(NN, uN), Array.isArray(NN))
                for (let nN of NN) VN(nN, uN);
              else if (NN instanceof Kn) {
                if (eN.has(NN.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let tN = nN.get(NN.compartment) || NN.inner;
                eN.set(NN.compartment, tN), VN(tN, uN)
              } else if (NN instanceof Vn) VN(NN.inner, NN.prec);
              else if (NN instanceof qN) tN[uN].push(NN), NN.provides && VN(NN.provides, uN);
              else if (NN instanceof PN) tN[uN].push(NN), NN.facet.extensions && VN(NN.facet.extensions, nn);
              else {
                let nN = NN.extension;
                if (!nN) throw new Error(`Unrecognized extension value in extension set (${NN}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                VN(nN, uN)
              }
            }
            return VN(NN, nn), tN.reduce(((NN, nN) => NN.concat(nN)))
          }(NN, nN, VN)) rN instanceof qN ? tN.push(rN) : (ON[rN.facet.id] || (ON[rN.facet.id] = [])).push(rN);
        let uN = Object.create(null),
          KN = [],
          HN = [];
        for (let rN of tN) uN[rN.id] = HN.length << 1, HN.push((NN => rN.slot(NN)));
        let FN = null === eN || void 0 === eN ? void 0 : eN.config.facets;
        for (let rN in ON) {
          let NN = ON[rN],
            nN = NN[0].facet,
            tN = FN && FN[rN] || [];
          if (NN.every((NN => 0 == NN.type)))
            if (uN[nN.id] = KN.length << 1 | 1, aN(tN, NN)) KN.push(eN.facet(nN));
            else {
              let tN = nN.combine(NN.map((NN => NN.value)));
              KN.push(eN && nN.compare(tN, eN.facet(nN)) ? eN.facet(nN) : tN)
            }
          else {
            for (let nN of NN) 0 == nN.type ? (uN[nN.id] = KN.length << 1 | 1, KN.push(nN.value)) : (uN[nN.id] = HN.length << 1, HN.push((NN => nN.dynamicSlot(NN))));
            uN[nN.id] = HN.length << 1, HN.push((eN => WN(eN, nN, NN)))
          }
        }
        let fN = HN.map((NN => NN(uN)));
        return new Hn(NN, VN, fN, uN, KN, ON)
      }
    }

    function Fn(NN, nN) {
      if (1 & nN) return 2;
      let eN = nN >> 1,
        tN = NN.status[eN];
      if (4 == tN) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & tN) return tN;
      NN.status[eN] = 4;
      let ON = NN.computeSlot(NN, NN.config.dynamicSlots[eN]);
      return NN.status[eN] = 2 | ON
    }

    function fn(NN, nN) {
      return 1 & nN ? NN.config.staticValues[nN >> 1] : NN.values[nN >> 1]
    }
    const rn = xN.define(),
      dn = xN.define({
        combine: NN => NN.some((NN => NN)),
        static: !0
      }),
      Ln = xN.define({
        combine: NN => NN.length ? NN[0] : void 0,
        static: !0
      }),
      Bn = xN.define(),
      jn = xN.define(),
      Tn = xN.define(),
      hn = xN.define({
        combine: NN => !!NN.length && NN[0]
      });
    class Rn {
      constructor(NN, nN) {
        this.type = NN, this.value = nN
      }
      static define() {
        return new Xn
      }
    }
    class Xn {
      of(NN) {
        return new Rn(this, NN)
      }
    }
    class Yn {
      constructor(NN) {
        this.map = NN
      }
      of(NN) {
        return new gn(this, NN)
      }
    }
    class gn {
      constructor(NN, nN) {
        this.type = NN, this.value = nN
      }
      map(NN) {
        let nN = this.type.map(this.value, NN);
        return void 0 === nN ? void 0 : nN == this.value ? this : new gn(this.type, nN)
      }
      is(NN) {
        return this.type == NN
      }
      static define() {
        return new Yn((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (NN => NN))
      }
      static mapEffects(NN, nN) {
        if (!NN.length) return NN;
        let eN = [];
        for (let tN of NN) {
          let NN = tN.map(nN);
          NN && eN.push(NN)
        }
        return eN
      }
    }
    gn.reconfigure = gn.define(), gn.appendConfig = gn.define();
    class Jn {
      constructor(NN, nN, eN, tN, ON, VN) {
        this.startState = NN, this.changes = nN, this.selection = eN, this.effects = tN, this.annotations = ON, this.scrollIntoView = VN, this._doc = null, this._state = null, eN && QN(eN, nN.newLength), ON.some((NN => NN.type == Jn.time)) || (this.annotations = ON.concat(Jn.time.of(Date.now())))
      }
      static create(NN, nN, eN, tN, ON, VN) {
        return new Jn(NN, nN, eN, tN, ON, VN)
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
      annotation(NN) {
        for (let nN of this.annotations)
          if (nN.type == NN) return nN.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(NN) {
        let nN = this.annotation(Jn.userEvent);
        return !(!nN || !(nN == NN || nN.length > NN.length && nN.slice(0, NN.length) == NN && "." == nN[NN.length]))
      }
    }

    function wn(NN, nN) {
      let eN = [];
      for (let tN = 0, ON = 0;;) {
        let VN, uN;
        if (tN < NN.length && (ON == nN.length || nN[ON] >= NN[tN])) VN = NN[tN++], uN = NN[tN++];
        else {
          if (!(ON < nN.length)) return eN;
          VN = nN[ON++], uN = nN[ON++]
        }!eN.length || eN[eN.length - 1] < VN ? eN.push(VN, uN) : eN[eN.length - 1] < uN && (eN[eN.length - 1] = uN)
      }
    }

    function Zn(NN, nN, eN) {
      var tN;
      let ON, VN, uN;
      return eN ? (ON = nN.changes, VN = CN.empty(nN.changes.length), uN = NN.changes.compose(nN.changes)) : (ON = nN.changes.map(NN.changes), VN = NN.changes.mapDesc(nN.changes, !0), uN = NN.changes.compose(ON)), {
        changes: uN,
        selection: nN.selection ? nN.selection.map(VN) : null === (tN = NN.selection) || void 0 === tN ? void 0 : tN.map(ON),
        effects: gn.mapEffects(NN.effects, ON).concat(gn.mapEffects(nN.effects, VN)),
        annotations: NN.annotations.length ? NN.annotations.concat(nN.annotations) : nN.annotations,
        scrollIntoView: NN.scrollIntoView || nN.scrollIntoView
      }
    }

    function bn(NN, nN, eN) {
      let tN = nN.selection,
        ON = cn(nN.annotations);
      return nN.userEvent && (ON = ON.concat(Jn.userEvent.of(nN.userEvent))), {
        changes: nN.changes instanceof CN ? nN.changes : CN.of(nN.changes || [], eN, NN.facet(Ln)),
        selection: tN && (tN instanceof UN ? tN : UN.single(tN.anchor, tN.head)),
        effects: cn(nN.effects),
        annotations: ON,
        scrollIntoView: !!nN.scrollIntoView
      }
    }

    function Gn(NN, nN, eN) {
      let tN = bn(NN, nN.length ? nN[0] : {}, NN.doc.length);
      nN.length && !1 === nN[0].filter && (eN = !1);
      for (let VN = 1; VN < nN.length; VN++) {
        !1 === nN[VN].filter && (eN = !1);
        let ON = !!nN[VN].sequential;
        tN = Zn(tN, bn(NN, nN[VN], ON ? tN.changes.newLength : NN.doc.length), ON)
      }
      let ON = Jn.create(NN, tN.changes, tN.selection, tN.effects, tN.annotations, tN.scrollIntoView);
      return function(NN) {
        let nN = NN.startState,
          eN = nN.facet(Tn),
          tN = NN;
        for (let ON = eN.length - 1; ON >= 0; ON--) {
          let VN = eN[ON](NN);
          VN && Object.keys(VN).length && (tN = Zn(tN, bn(nN, VN, NN.changes.newLength), !0))
        }
        return tN == NN ? NN : Jn.create(nN, NN.changes, NN.selection, tN.effects, tN.annotations, tN.scrollIntoView)
      }(eN ? function(NN) {
        let nN = NN.startState,
          eN = !0;
        for (let ON of nN.facet(Bn)) {
          let nN = ON(NN);
          if (!1 === nN) {
            eN = !1;
            break
          }
          Array.isArray(nN) && (eN = !0 === eN ? nN : wn(eN, nN))
        }
        if (!0 !== eN) {
          let tN, ON;
          if (!1 === eN) ON = NN.changes.invertedDesc, tN = CN.empty(nN.doc.length);
          else {
            let nN = NN.changes.filter(eN);
            tN = nN.changes, ON = nN.filtered.mapDesc(nN.changes).invertedDesc
          }
          NN = Jn.create(nN, tN, NN.selection && NN.selection.map(ON), gn.mapEffects(NN.effects, ON), NN.annotations, NN.scrollIntoView)
        }
        let tN = nN.facet(jn);
        for (let ON = tN.length - 1; ON >= 0; ON--) {
          let eN = tN[ON](NN);
          NN = eN instanceof Jn ? eN : Array.isArray(eN) && 1 == eN.length && eN[0] instanceof Jn ? eN[0] : Gn(nN, cn(eN), !1)
        }
        return NN
      }(ON) : ON)
    }
    Jn.time = Rn.define(), Jn.userEvent = Rn.define(), Jn.addToHistory = Rn.define(), Jn.remote = Rn.define();
    const sn = [];

    function cn(NN) {
      return null == NN ? sn : Array.isArray(NN) ? NN : [NN]
    }
    var yn = function(NN) {
      return NN[NN.Word = 0] = "Word", NN[NN.Space = 1] = "Space", NN[NN.Other = 2] = "Other", NN
    }(yn || (yn = {}));
    const Cn = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let Mn;
    try {
      Mn = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (Ve) {}

    function Dn(NN) {
      return nN => {
        if (!/\S/.test(nN)) return yn.Space;
        if (function(NN) {
            if (Mn) return Mn.test(NN);
            for (let nN = 0; nN < NN.length; nN++) {
              let eN = NN[nN];
              if (/\w/.test(eN) || eN > "\x80" && (eN.toUpperCase() != eN.toLowerCase() || Cn.test(eN))) return !0
            }
            return !1
          }(nN)) return yn.Word;
        for (let eN = 0; eN < NN.length; eN++)
          if (nN.indexOf(NN[eN]) > -1) return yn.Word;
        return yn.Other
      }
    }
    class pn {
      constructor(NN, nN, eN, tN, ON, VN) {
        this.config = NN, this.doc = nN, this.selection = eN, this.values = tN, this.status = NN.statusTemplate.slice(), this.computeSlot = ON, VN && (VN._state = this);
        for (let uN = 0; uN < this.config.dynamicSlots.length; uN++) Fn(this, uN << 1);
        this.computeSlot = null
      }
      field(NN) {
        let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          eN = this.config.address[NN.id];
        if (null != eN) return Fn(this, eN), fn(this, eN);
        if (nN) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
        return Gn(this, nN, !0)
      }
      applyTransaction(NN) {
        let nN, eN = this.config,
          {
            base: tN,
            compartments: ON
          } = eN;
        for (let uN of NN.effects) uN.is(un.reconfigure) ? (eN && (ON = new Map, eN.compartments.forEach(((NN, nN) => ON.set(nN, NN))), eN = null), ON.set(uN.value.compartment, uN.value.extension)) : uN.is(gn.reconfigure) ? (eN = null, tN = uN.value) : uN.is(gn.appendConfig) && (eN = null, tN = cn(tN).concat(uN.value));
        if (eN) nN = NN.startState.values.slice();
        else {
          eN = Hn.resolve(tN, ON, this), nN = new pn(eN, this.doc, this.selection, eN.dynamicSlots.map((() => null)), ((NN, nN) => nN.reconfigure(NN, this)), null).values
        }
        let VN = NN.startState.facet(dn) ? NN.newSelection : NN.newSelection.asSingle();
        new pn(eN, NN.newDoc, VN, nN, ((nN, eN) => eN.update(nN, NN)), NN)
      }
      replaceSelection(NN) {
        return "string" == typeof NN && (NN = this.toText(NN)), this.changeByRange((nN => ({
          changes: {
            from: nN.from,
            to: nN.to,
            insert: NN
          },
          range: UN.cursor(nN.from + NN.length)
        })))
      }
      changeByRange(NN) {
        let nN = this.selection,
          eN = NN(nN.bT[0]),
          tN = this.changes(eN.changes),
          ON = [eN.range],
          VN = cn(eN.effects);
        for (let uN = 1; uN < nN.bT.length; uN++) {
          let eN = NN(nN.bT[uN]),
            KN = this.changes(eN.changes),
            HN = KN.map(tN);
          for (let NN = 0; NN < uN; NN++) ON[NN] = ON[NN].map(HN);
          let FN = tN.mapDesc(KN, !0);
          ON.push(eN.range.map(FN)), tN = tN.compose(HN), VN = gn.mapEffects(VN, HN).concat(gn.mapEffects(cn(eN.effects), FN))
        }
        return {
          changes: tN,
          selection: UN.create(ON, nN.mainIndex),
          effects: VN
        }
      }
      changes() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return NN instanceof CN ? NN : CN.of(NN, this.doc.length, this.facet(pn.lineSeparator))
      }
      toText(NN) {
        return jN.of(NN.split(this.facet(pn.lineSeparator) || cN))
      }
      sliceDoc() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(NN, nN, this.lineBreak)
      }
      facet(NN) {
        let nN = this.config.address[NN.id];
        return null == nN ? NN.default : (Fn(this, nN), fn(this, nN))
      }
      toJSON(NN) {
        let nN = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (NN)
          for (let eN in NN) {
            let tN = NN[eN];
            tN instanceof qN && null != this.config.address[tN.id] && (nN[eN] = tN.spec.toJSON(this.field(NN[eN]), this))
          }
        return nN
      }
      static fromJSON(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          eN = arguments.length > 2 ? arguments[2] : void 0;
        if (!NN || "string" != typeof NN.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let tN = [];
        if (eN)
          for (let ON in eN)
            if (Object.prototype.hasOwnProperty.call(NN, ON)) {
              let nN = eN[ON],
                VN = NN[ON];
              tN.push(nN.init((NN => nN.spec.fromJSON(VN, NN))))
            } return pn.create({
          doc: NN.doc,
          selection: UN.fromJSON(NN.selection),
          extensions: nN.extensions ? tN.concat([nN.extensions]) : tN
        })
      }
      static create() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          nN = Hn.resolve(NN.extensions || [], new Map),
          eN = NN.doc instanceof jN ? NN.doc : jN.of((NN.doc || "").split(nN.staticFacet(pn.lineSeparator) || cN)),
          tN = NN.selection ? NN.selection instanceof UN ? NN.selection : UN.single(NN.selection.anchor, NN.selection.head) : UN.single(0);
        return QN(tN, eN.length), nN.staticFacet(dn) || (tN = tN.asSingle()), new pn(nN, eN, tN, nN.dynamicSlots.map((() => null)), ((NN, nN) => nN.create(NN)), null)
      }
      get tabSize() {
        return this.facet(pn.tabSize)
      }
      get lineBreak() {
        return this.facet(pn.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(hn)
      }
      phrase(NN) {
        for (var nN = arguments.length, eN = new Array(nN > 1 ? nN - 1 : 0), tN = 1; tN < nN; tN++) eN[tN - 1] = arguments[tN];
        for (let ON of this.facet(pn.phrases))
          if (Object.prototype.hasOwnProperty.call(ON, NN)) {
            NN = ON[NN];
            break
          } return eN.length && (NN = NN.replace(/\$(\$|\d*)/g, ((NN, nN) => {
          if ("$" == nN) return "$";
          let tN = +(nN || 1);
          return !tN || tN > eN.length ? NN : eN[tN - 1]
        }))), NN
      }
      languageDataAt(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          tN = [];
        for (let ON of this.facet(rn))
          for (let VN of ON(this, nN, eN)) Object.prototype.hasOwnProperty.call(VN, NN) && tN.push(VN[NN]);
        return tN
      }
      charCategorizer(NN) {
        let nN = this.languageDataAt("wordChars", NN);
        return Dn(nN.length ? nN[0] : "")
      }
      wordAt(NN) {
        let {
          text: nN,
          from: eN,
          length: tN
        } = this.doc.lineAt(NN), ON = this.charCategorizer(NN), VN = NN - eN, uN = NN - eN;
        for (; VN > 0;) {
          let NN = ZN(nN, VN, !1);
          if (ON(nN.slice(NN, VN)) != yn.Word) break;
          VN = NN
        }
        for (; uN < tN;) {
          let NN = ZN(nN, uN);
          if (ON(nN.slice(uN, NN)) != yn.Word) break;
          uN = NN
        }
        return VN == uN ? null : UN.range(VN + eN, uN + eN)
      }
    }

    function vn(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tN = {};
      for (let ON of NN)
        for (let NN of Object.keys(ON)) {
          let nN = ON[NN],
            VN = tN[NN];
          if (void 0 === VN) tN[NN] = nN;
          else if (VN === nN || void 0 === nN);
          else {
            if (!Object.hasOwnProperty.call(eN, NN)) throw new Error("Config merge conflict for field " + NN);
            tN[NN] = eN[NN](VN, nN)
          }
        }
      for (let ON in nN) void 0 === tN[ON] && (tN[ON] = nN[ON]);
      return tN
    }
    pn.allowMultipleSelections = dn, pn.tabSize = xN.define({
      combine: NN => NN.length ? NN[0] : 4
    }), pn.lineSeparator = Ln, pn.readOnly = hn, pn.phrases = xN.define({
      compare(NN, nN) {
        let eN = Object.keys(NN),
          tN = Object.keys(nN);
        return eN.length == tN.length && eN.every((eN => NN[eN] == nN[eN]))
      }
    }), pn.languageData = rn, pn.changeFilter = Bn, pn.transactionFilter = jn, pn.transactionExtender = Tn, un.reconfigure = gn.define();
    class In {
      eq(NN) {
        return this == NN
      }
      range(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NN;
        return kn.create(NN, nN, this)
      }
    }

    function Sn(NN, nN) {
      return NN == nN || NN.constructor == nN.constructor && NN.eq(nN)
    }
    In.prototype.startSide = In.prototype.endSide = 0, In.prototype.point = !1, In.prototype.mapMode = oN.TrackDel;
    class kn {
      constructor(NN, nN, eN) {
        this.from = NN, this.to = nN, this.value = eN
      }
      static create(NN, nN, eN) {
        return new kn(NN, nN, eN)
      }
    }

    function Un(NN, nN) {
      return NN.from - nN.from || NN.value.startSide - nN.value.startSide
    }
    class Qn {
      constructor(NN, nN, eN, tN) {
        this.from = NN, this.to = nN, this.value = eN, this.wFN = tN
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          ON = eN ? this.to : this.from;
        for (let VN = tN, uN = ON.length;;) {
          if (VN == uN) return VN;
          let tN = VN + uN >> 1,
            KN = ON[tN] - NN || (eN ? this.value[tN].endSide : this.value[tN].startSide) - nN;
          if (tN == VN) return KN >= 0 ? VN : uN;
          KN >= 0 ? uN = tN : VN = tN + 1
        }
      }
      between(NN, nN, eN, tN) {
        for (let ON = this.findIndex(nN, -1e9, !0), VN = this.findIndex(eN, 1e9, !1, ON); ON < VN; ON++)
          if (!1 === tN(this.from[ON] + NN, this.to[ON] + NN, this.value[ON])) return !1
      }
      map(NN, nN) {
        let eN = [],
          tN = [],
          ON = [],
          VN = -1,
          uN = -1;
        for (let KN = 0; KN < this.value.length; KN++) {
          let HN, FN, fN = this.value[KN],
            rN = this.from[KN] + NN,
            dN = this.to[KN] + NN;
          if (rN == dN) {
            let NN = nN.mapPos(rN, fN.startSide, fN.mapMode);
            if (null == NN) continue;
            if (HN = FN = NN, fN.startSide != fN.endSide && (FN = nN.mapPos(rN, fN.endSide), FN < HN)) continue
          } else if (HN = nN.mapPos(rN, fN.startSide), FN = nN.mapPos(dN, fN.endSide), HN > FN || HN == FN && fN.startSide > 0 && fN.endSide <= 0) continue;
          (FN - HN || fN.endSide - fN.startSide) < 0 || (VN < 0 && (VN = HN), fN.point && (uN = Math.max(uN, FN - HN)), eN.push(fN), tN.push(HN - VN), ON.push(FN - VN))
        }
        return {
          mapped: eN.length ? new Qn(tN, ON, eN, uN) : null,
          pos: VN
        }
      }
    }
    class xn {
      constructor(NN, nN, eN, tN) {
        this.chunkPos = NN, this.chunk = nN, this.nextLayer = eN, this.wFN = tN
      }
      static create(NN, nN, eN, tN) {
        return new xn(NN, nN, eN, tN)
      }
      get length() {
        let NN = this.chunk.length - 1;
        return NN < 0 ? 0 : Math.max(this.chunkEnd(NN), this.nextLayer.length)
      }
      get size() {
        if (this.yr) return 0;
        let NN = this.nextLayer.size;
        for (let nN of this.chunk) NN += nN.value.length;
        return NN
      }
      chunkEnd(NN) {
        return this.chunkPos[NN] + this.chunk[NN].length
      }
      update(NN) {
        let {
          add: nN = [],
          sort: eN = !1,
          filterFrom: tN = 0,
          filterTo: ON = this.length
        } = NN, VN = NN.filter;
        if (0 == nN.length && !VN) return this;
        if (eN && (nN = nN.slice().sort(Un)), this.yr) return nN.length ? xn.of(nN) : this;
        let uN = new En(this, null, -1).goto(0),
          KN = 0,
          HN = [],
          FN = new an;
        for (; uN.value || KN < nN.length;)
          if (KN < nN.length && (uN.from - nN[KN].from || uN.startSide - nN[KN].value.startSide) >= 0) {
            let NN = nN[KN++];
            FN.addInner(NN.from, NN.to, NN.value) || HN.push(NN)
          } else 1 == uN.rangeIndex && uN.chunkIndex < this.chunk.length && (KN == nN.length || this.chunkEnd(uN.chunkIndex) < nN[KN].from) && (!VN || tN > this.chunkEnd(uN.chunkIndex) || ON < this.chunkPos[uN.chunkIndex]) && FN.addChunk(this.chunkPos[uN.chunkIndex], this.chunk[uN.chunkIndex]) ? uN.nextChunk() : ((!VN || tN > uN.to || ON < uN.from || VN(uN.from, uN.to, uN.value)) && (FN.addInner(uN.from, uN.to, uN.value) || HN.push(kn.create(uN.from, uN.to, uN.value))), uN.next());
        return FN.finishInner(this.nextLayer.yr && !HN.length ? xn.empty : this.nextLayer.update({
          add: HN,
          filter: VN,
          filterFrom: tN,
          filterTo: ON
        }))
      }
      map(NN) {
        if (NN.empty || this.yr) return this;
        let nN = [],
          eN = [],
          tN = -1;
        for (let VN = 0; VN < this.chunk.length; VN++) {
          let ON = this.chunkPos[VN],
            uN = this.chunk[VN],
            KN = NN.touchesRange(ON, ON + uN.length);
          if (!1 === KN) tN = Math.max(tN, uN.wFN), nN.push(uN), eN.push(NN.mapPos(ON));
          else if (!0 === KN) {
            let {
              mapped: VN,
              pos: KN
            } = uN.map(ON, NN);
            VN && (tN = Math.max(tN, VN.wFN), nN.push(VN), eN.push(KN))
          }
        }
        let ON = this.nextLayer.map(NN);
        return 0 == nN.length ? ON : new xn(eN, nN, ON || xn.empty, tN)
      }
      between(NN, nN, eN) {
        if (!this.yr) {
          for (let tN = 0; tN < this.chunk.length; tN++) {
            let ON = this.chunkPos[tN],
              VN = this.chunk[tN];
            if (nN >= ON && NN <= ON + VN.length && !1 === VN.between(ON, NN - ON, nN - ON, eN)) return
          }
          this.nextLayer.between(NN, nN, eN)
        }
      }
      iter() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return mn.from([this]).goto(NN)
      }
      get yr() {
        return this.nextLayer == this
      }
      static iter(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return mn.from(NN).goto(nN)
      }
      static compare(NN, nN, eN, tN) {
        let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          VN = NN.filter((NN => NN.wFN > 0 || !NN.yr && NN.wFN >= ON)),
          uN = nN.filter((NN => NN.wFN > 0 || !NN.yr && NN.wFN >= ON)),
          KN = Pn(VN, uN, eN),
          HN = new zn(VN, KN, ON),
          FN = new zn(uN, KN, ON);
        eN.iterGaps(((NN, nN, eN) => qn(HN, NN, FN, nN, eN, tN))), eN.empty && 0 == eN.length && qn(HN, 0, FN, 0, 0, tN)
      }
      static eq(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tN = arguments.length > 3 ? arguments[3] : void 0;
        null == tN && (tN = 999999999);
        let ON = NN.filter((NN => !NN.yr && nN.indexOf(NN) < 0)),
          VN = nN.filter((nN => !nN.yr && NN.indexOf(nN) < 0));
        if (ON.length != VN.length) return !1;
        if (!ON.length) return !0;
        let uN = Pn(ON, VN),
          KN = new zn(ON, uN, 0).goto(eN),
          HN = new zn(VN, uN, 0).goto(eN);
        for (;;) {
          if (KN.to != HN.to || !An(KN.active, HN.active) || KN.point && (!HN.point || !Sn(KN.point, HN.point))) return !1;
          if (KN.to > tN) return !0;
          KN.next(), HN.next()
        }
      }
      static spans(NN, nN, eN, tN) {
        let ON = new zn(NN, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(nN),
          VN = nN,
          uN = ON.openStart;
        for (;;) {
          let NN = Math.min(ON.to, eN);
          if (ON.point) {
            let eN = ON.activeForPoint(ON.to),
              KN = ON.pointFrom < nN ? eN.length + 1 : ON.point.startSide < 0 ? eN.length : Math.min(eN.length, uN);
            tN.point(VN, NN, ON.point, eN, KN, ON.pointRank), uN = Math.min(ON.openEnd(NN), eN.length)
          } else NN > VN && (tN.span(VN, NN, ON.active, uN), uN = ON.openEnd(NN));
          if (ON.to > eN) return uN + (ON.point && ON.to > eN ? 1 : 0);
          VN = ON.to, ON.next()
        }
      }
      static of (NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eN = new an;
        for (let tN of NN instanceof kn ? [NN] : nN ? function(NN) {
            if (NN.length > 1)
              for (let nN = NN[0], eN = 1; eN < NN.length; eN++) {
                let tN = NN[eN];
                if (Un(nN, tN) > 0) return NN.slice().sort(Un);
                nN = tN
              }
            return NN
          }(NN) : NN) eN.add(tN.from, tN.to, tN.value);
        return eN.finish()
      }
      static join(NN) {
        if (!NN.length) return xn.empty;
        let nN = NN[NN.length - 1];
        for (let eN = NN.length - 2; eN >= 0; eN--)
          for (let tN = NN[eN]; tN != xn.empty; tN = tN.nextLayer) nN = new xn(tN.chunkPos, tN.chunk, nN, Math.max(tN.wFN, nN.wFN));
        return nN
      }
    }
    xn.empty = new xn([], [], null, -1), xn.empty.nextLayer = xn.empty;
    class an {
      finishChunk(NN) {
        this.chunks.push(new Qn(this.from, this.to, this.value, this.wFN)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.wFN), this.wFN = -1, NN && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.wFN = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(NN, nN, eN) {
        this.addInner(NN, nN, eN) || (this.nextLayer || (this.nextLayer = new an)).add(NN, nN, eN)
      }
      addInner(NN, nN, eN) {
        let tN = NN - this.lastTo || eN.startSide - this.last.endSide;
        if (tN <= 0 && (NN - this.lastFrom || eN.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(tN < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = NN), this.from.push(NN - this.chunkStart), this.to.push(nN - this.chunkStart), this.last = eN, this.lastFrom = NN, this.lastTo = nN, this.value.push(eN), eN.point && (this.wFN = Math.max(this.wFN, nN - NN)), !0)
      }
      addChunk(NN, nN) {
        if ((NN - this.lastTo || nN.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, nN.wFN), this.chunks.push(nN), this.chunkPos.push(NN);
        let eN = nN.value.length - 1;
        return this.last = nN.value[eN], this.lastFrom = nN.from[eN] + NN, this.lastTo = nN.to[eN] + NN, !0
      }
      finish() {
        return this.finishInner(xn.empty)
      }
      finishInner(NN) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return NN;
        let nN = xn.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(NN) : NN, this.setMaxPoint);
        return this.from = null, nN
      }
    }

    function Pn(NN, nN, eN) {
      let tN = new Map;
      for (let VN of NN)
        for (let NN = 0; NN < VN.chunk.length; NN++) VN.chunk[NN].wFN <= 0 && tN.set(VN.chunk[NN], VN.chunkPos[NN]);
      let ON = new Set;
      for (let VN of nN)
        for (let NN = 0; NN < VN.chunk.length; NN++) {
          let nN = tN.get(VN.chunk[NN]);
          null == nN || (eN ? eN.mapPos(nN) : nN) != VN.chunkPos[NN] || (null === eN || void 0 === eN ? void 0 : eN.touchesRange(nN, nN + VN.chunk[NN].length)) || ON.add(VN.chunk[NN])
        }
      return ON
    }
    class En {
      constructor(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = NN, this.skip = nN, this.ZFN = eN, this.rank = tN
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(NN, nN, !1), this
      }
      gotoInner(NN, nN, eN) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let nN = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(nN) || this.layer.chunkEnd(this.chunkIndex) < NN || nN.wFN < this.ZFN)) break;
          this.chunkIndex++, eN = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let tN = this.layer.chunk[this.chunkIndex].findIndex(NN - this.layer.chunkPos[this.chunkIndex], nN, !0);
          (!eN || this.rangeIndex < tN) && this.setRangeIndex(tN)
        }
        this.next()
      }
      forward(NN, nN) {
        (this.to - NN || this.endSide - nN) < 0 && this.gotoInner(NN, nN, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let NN = this.layer.chunkPos[this.chunkIndex],
              nN = this.layer.chunk[this.chunkIndex],
              eN = NN + nN.from[this.rangeIndex];
            if (this.from = eN, this.to = NN + nN.to[this.rangeIndex], this.value = nN.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.ZFN < 0 || this.value.point && this.to - this.from >= this.ZFN) break
          }
        }
      }
      setRangeIndex(NN) {
        if (NN == this.layer.chunk[this.chunkIndex].value.length) {
          if (this.chunkIndex++, this.skip)
            for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
          this.rangeIndex = 0
        } else this.rangeIndex = NN
      }
      nextChunk() {
        this.chunkIndex++, this.rangeIndex = 0, this.next()
      }
      compare(NN) {
        return this.from - NN.from || this.startSide - NN.startSide || this.rank - NN.rank || this.to - NN.to || this.endSide - NN.endSide
      }
    }
    class mn {
      constructor(NN) {
        this.heap = NN
      }
      static from(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          tN = [];
        for (let ON = 0; ON < NN.length; ON++)
          for (let VN = NN[ON]; !VN.yr; VN = VN.nextLayer) VN.wFN >= eN && tN.push(new En(VN, nN, eN, ON));
        return 1 == tN.length ? tN[0] : new mn(tN)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let eN of this.heap) eN.goto(NN, nN);
        for (let eN = this.heap.length >> 1; eN >= 0; eN--) Wn(this.heap, eN);
        return this.next(), this
      }
      forward(NN, nN) {
        for (let eN of this.heap) eN.forward(NN, nN);
        for (let eN = this.heap.length >> 1; eN >= 0; eN--) Wn(this.heap, eN);
        (this.to - NN || this.value.endSide - nN) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let NN = this.heap[0];
          this.from = NN.from, this.to = NN.to, this.value = NN.value, this.rank = NN.rank, NN.value && NN.next(), Wn(this.heap, 0)
        }
      }
    }

    function Wn(NN, nN) {
      for (let eN = NN[nN];;) {
        let tN = 1 + (nN << 1);
        if (tN >= NN.length) break;
        let ON = NN[tN];
        if (tN + 1 < NN.length && ON.compare(NN[tN + 1]) >= 0 && (ON = NN[tN + 1], tN++), eN.compare(ON) < 0) break;
        NN[tN] = eN, NN[nN] = ON, nN = tN
      }
    }
    class zn {
      constructor(NN, nN, eN) {
        this.ZFN = eN, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = mn.from(NN, nN, eN)
      }
      goto(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(NN, nN), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = NN, this.endSide = nN, this.openStart = -1, this.next(), this
      }
      forward(NN, nN) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - NN || this.active[this.minActive].endSide - nN) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(NN, nN)
      }
      removeActive(NN) {
        Ne(this.active, NN), Ne(this.activeTo, NN), Ne(this.activeRank, NN), this.minActive = ee(this.active, this.activeTo)
      }
      addActive(NN) {
        let nN = 0,
          {
            value: eN,
            to: tN,
            rank: ON
          } = this.cursor;
        for (; nN < this.activeRank.length && (ON - this.activeRank[nN] || tN - this.activeTo[nN]) > 0;) nN++;
        ne(this.active, nN, eN), ne(this.activeTo, nN, tN), ne(this.activeRank, nN, ON), NN && ne(NN, nN, this.cursor.from), this.minActive = ee(this.active, this.activeTo)
      }
      next() {
        let NN = this.to,
          nN = this.point;
        this.point = null;
        let eN = this.openStart < 0 ? [] : null;
        for (;;) {
          let tN = this.minActive;
          if (tN > -1 && (this.activeTo[tN] - this.cursor.from || this.active[tN].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[tN] > NN) {
              this.to = this.activeTo[tN], this.endSide = this.active[tN].endSide;
              break
            }
            this.removeActive(tN), eN && Ne(eN, tN)
          } else {
            if (!this.cursor.value) {
              this.to = this.endSide = 1e9;
              break
            }
            if (this.cursor.from > NN) {
              this.to = this.cursor.from, this.endSide = this.cursor.startSide;
              break
            } {
              let NN = this.cursor.value;
              if (NN.point) {
                if (!(nN && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = NN, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = NN.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(eN), this.cursor.next()
            }
          }
        }
        if (eN) {
          this.openStart = 0;
          for (let nN = eN.length - 1; nN >= 0 && eN[nN] < NN; nN--) this.openStart++
        }
      }
      activeForPoint(NN) {
        if (!this.active.length) return this.active;
        let nN = [];
        for (let eN = this.active.length - 1; eN >= 0 && !(this.activeRank[eN] < this.pointRank); eN--)(this.activeTo[eN] > NN || this.activeTo[eN] == NN && this.active[eN].endSide >= this.point.endSide) && nN.push(this.active[eN]);
        return nN.reverse()
      }
      openEnd(NN) {
        let nN = 0;
        for (let eN = this.activeTo.length - 1; eN >= 0 && this.activeTo[eN] > NN; eN--) nN++;
        return nN
      }
    }

    function qn(NN, nN, eN, tN, ON, VN) {
      NN.goto(nN), eN.goto(tN);
      let uN = tN + ON,
        KN = tN,
        HN = tN - nN,
        FN = !!VN.boundChange;
      for (let fN = !1;;) {
        let nN = NN.to + HN - eN.to,
          tN = nN || NN.endSide - eN.endSide,
          ON = tN < 0 ? NN.to + HN : eN.to,
          rN = Math.min(ON, uN);
        if (NN.point || eN.point ? (NN.point && eN.point && Sn(NN.point, eN.point) && An(NN.activeForPoint(NN.to), eN.activeForPoint(eN.to)) || VN.comparePoint(KN, rN, NN.point, eN.point), fN = !1) : (fN && VN.boundChange(KN), rN > KN && !An(NN.active, eN.active) && VN.compareRange(KN, rN, NN.active, eN.active), FN && rN < uN && (nN || NN.openEnd(ON) != eN.openEnd(ON)) && (fN = !0)), ON > uN) break;
        KN = ON, tN <= 0 && NN.next(), tN >= 0 && eN.next()
      }
    }

    function An(NN, nN) {
      if (NN.length != nN.length) return !1;
      for (let eN = 0; eN < NN.length; eN++)
        if (NN[eN] != nN[eN] && !Sn(NN[eN], nN[eN])) return !1;
      return !0
    }

    function Ne(NN, nN) {
      for (let eN = nN, tN = NN.length - 1; eN < tN; eN++) NN[eN] = NN[eN + 1];
      NN.pop()
    }

    function ne(NN, nN, eN) {
      for (let tN = NN.length - 1; tN >= nN; tN--) NN[tN + 1] = NN[tN];
      NN[nN] = eN
    }

    function ee(NN, nN) {
      let eN = -1,
        tN = 1e9;
      for (let ON = 0; ON < nN.length; ON++)(nN[ON] - tN || NN[ON].endSide - NN[eN].endSide) < 0 && (eN = ON, tN = nN[ON]);
      return eN
    }

    function te(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : NN.length,
        tN = 0;
      for (let ON = 0; ON < eN && ON < NN.length;) 9 == NN.charCodeAt(ON) ? (tN += nN - tN % nN, ON++) : (tN++, ON = ZN(NN, ON));
      return tN
    }

    function Oe(NN, nN, eN, tN) {
      for (let ON = 0, VN = 0;;) {
        if (VN >= nN) return ON;
        if (ON == NN.length) break;
        VN += 9 == NN.charCodeAt(ON) ? eN - VN % eN : 1, ON = ZN(NN, ON)
      }
      return !0 === tN ? -1 : NN.length
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);