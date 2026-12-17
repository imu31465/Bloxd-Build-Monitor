export const id = 368;
export const ids = [368];
export const modules = {
  55755: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => fj,
      f: () => ZU,
      ChangeSet: () => rU,
      h: () => Ej,
      l: () => gU,
      n: () => Yj,
      q: () => mU,
      r: () => BU,
      v: () => Fj,
      y: () => gj,
      w: () => Qj,
      z: () => Gj,
      A: () => Dj,
      B: () => PU,
      F: () => WU,
      H: () => Rj,
      K: () => NU,
      M: () => oU,
      Q: () => Ij,
      S: () => Ue,
      V: () => cU,
      Y: () => je,
      ab: () => XU
    });
    let nU = [],
      FU = [];

    function OU(UU) {
      if (UU < 768) return !1;
      for (let jU = 0, eU = nU.length;;) {
        let OU = jU + eU >> 1;
        if (UU < nU[OU]) eU = OU;
        else {
          if (!(UU >= FU[OU])) return !0;
          jU = OU + 1
        }
        if (jU == eU) return !1
      }
    }

    function pU(UU) {
      return UU >= 127462 && UU <= 127487
    }(() => {
      let UU = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((UU => UU ? parseInt(UU, 36) : 1));
      for (let jU = 0, eU = 0; jU < UU.length; jU++)(jU % 2 ? FU : nU).push(eU += UU[jU])
    })();
    const KU = 8205;

    function TU(UU, jU) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? wU : qU)(UU, jU, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function wU(UU, jU, eU) {
      if (jU == UU.length) return jU;
      jU && AU(UU.charCodeAt(jU)) && lU(UU.charCodeAt(jU - 1)) && jU--;
      let nU = uU(UU, jU);
      for (jU += JU(nU); jU < UU.length;) {
        let FU = uU(UU, jU);
        if (nU == KU || FU == KU || eU && OU(FU)) jU += JU(FU), nU = FU;
        else {
          if (!pU(FU)) break;
          {
            let eU = 0,
              nU = jU - 2;
            for (; nU >= 0 && pU(uU(UU, nU));) eU++, nU -= 2;
            if (eU % 2 == 0) break;
            jU += 2
          }
        }
      }
      return jU
    }

    function qU(UU, jU, eU) {
      for (; jU > 0;) {
        let nU = wU(UU, jU - 2, eU);
        if (nU < jU) return nU;
        jU--
      }
      return 0
    }

    function uU(UU, jU) {
      let eU = UU.charCodeAt(jU);
      if (!lU(eU) || jU + 1 == UU.length) return eU;
      let nU = UU.charCodeAt(jU + 1);
      return AU(nU) ? nU - 56320 + (eU - 55296 << 10) + 65536 : eU
    }

    function AU(UU) {
      return UU >= 56320 && UU < 57344
    }

    function lU(UU) {
      return UU >= 55296 && UU < 56320
    }

    function JU(UU) {
      return UU < 65536 ? 1 : 2
    }
    class WU {
      lineAt(UU) {
        if (UU < 0 || UU > this.length) throw new RangeError(`Invalid position ${UU} in document of length ${this.length}`);
        return this.lineInner(UU, !1, 1, 0)
      }
      line(UU) {
        if (UU < 1 || UU > this.lines) throw new RangeError(`Invalid line number ${UU} in ${this.lines}-line document`);
        return this.lineInner(UU, !0, 1, 0)
      }
      replace(UU, jU, eU) {
        [UU, jU] = SU(this, UU, jU);
        let nU = [];
        return this.decompose(0, UU, nU, 2), eU.length && eU.decompose(0, eU.length, nU, 3), this.decompose(jU, this.length, nU, 1), zU.from(nU, this.length - (jU - UU) + eU.length)
      }
      append(UU) {
        return this.replace(this.length, this.length, UU)
      }
      slice(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [UU, jU] = SU(this, UU, jU);
        let eU = [];
        return this.decompose(UU, jU, eU, 0), zU.from(eU, jU - UU)
      }
      eq(UU) {
        if (UU == this) return !0;
        if (UU.length != this.length || UU.lines != this.lines) return !1;
        let jU = this.scanIdentical(UU, 1),
          eU = this.length - this.scanIdentical(UU, -1),
          nU = new HU(this),
          FU = new HU(UU);
        for (let OU = jU, pU = jU;;) {
          if (nU.next(OU), FU.next(OU), OU = 0, nU.lineBreak != FU.lineBreak || nU.done != FU.done || nU.value != FU.value) return !1;
          if (pU += nU.value.length, nU.done || pU >= eU) return !0
        }
      }
      iter() {
        return new HU(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new DU(this, UU, jU)
      }
      iterLines(UU, jU) {
        let eU;
        if (null == UU) eU = this.iter();
        else {
          null == jU && (jU = this.lines + 1);
          let nU = this.line(UU).from;
          eU = this.iterRange(nU, Math.max(nU, jU == this.lines + 1 ? this.length : jU <= 1 ? 0 : this.line(jU - 1).to))
        }
        return new RU(eU)
      }
      toString() {
        return this.sliceString(0)
      }
      toJSON() {
        let UU = [];
        return this.flatten(UU), UU
      }
      constructor() {}
      static of (UU) {
        if (0 == UU.length) throw new RangeError("A document must have at least one line");
        return 1 != UU.length || UU[0] ? UU.length <= 32 ? new aU(UU) : zU.from(aU.split(UU, [])) : WU.empty
      }
    }
    class aU extends WU {
      constructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(UU) {
          let jU = -1;
          for (let eU of UU) jU += eU.length + 1;
          return jU
        }(UU);
        super(), this.text = UU, this.length = jU
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(UU, jU, eU, nU) {
        for (let FU = 0;; FU++) {
          let OU = this.text[FU],
            pU = nU + OU.length;
          if ((jU ? eU : pU) >= UU) return new LU(nU, pU, eU, OU);
          nU = pU + 1, eU++
        }
      }
      decompose(UU, jU, eU, nU) {
        let FU = UU <= 0 && jU >= this.length ? this : new aU(tU(this.text, UU, jU), Math.min(jU, this.length) - Math.max(0, UU));
        if (1 & nU) {
          let UU = eU.pop(),
            jU = fU(FU.text, UU.text.slice(), 0, FU.length);
          if (jU.length <= 32) eU.push(new aU(jU, UU.length + FU.length));
          else {
            let UU = jU.length >> 1;
            eU.push(new aU(jU.slice(0, UU)), new aU(jU.slice(UU)))
          }
        } else eU.push(FU)
      }
      replace(UU, jU, eU) {
        if (!(eU instanceof aU)) return super.replace(UU, jU, eU);
        [UU, jU] = SU(this, UU, jU);
        let nU = fU(this.text, fU(eU.text, tU(this.text, 0, UU)), jU),
          FU = this.length + eU.length - (jU - UU);
        return nU.length <= 32 ? new aU(nU, FU) : zU.from(aU.split(nU, []), FU)
      }
      sliceString(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [UU, jU] = SU(this, UU, jU);
        let nU = "";
        for (let FU = 0, OU = 0; FU <= jU && OU < this.text.length; OU++) {
          let pU = this.text[OU],
            KU = FU + pU.length;
          FU > UU && OU && (nU += eU), UU < KU && jU > FU && (nU += pU.slice(Math.max(0, UU - FU), jU - FU)), FU = KU + 1
        }
        return nU
      }
      flatten(UU) {
        for (let jU of this.text) UU.push(jU)
      }
      scanIdentical() {
        return 0
      }
      static split(UU, jU) {
        let eU = [],
          nU = -1;
        for (let FU of UU) eU.push(FU), nU += FU.length + 1, 32 == eU.length && (jU.push(new aU(eU, nU)), eU = [], nU = -1);
        return nU > -1 && jU.push(new aU(eU, nU)), jU
      }
    }
    class zU extends WU {
      constructor(UU, jU) {
        super(), this.children = UU, this.length = jU, this.lines = 0;
        for (let eU of UU) this.lines += eU.lines
      }
      lineInner(UU, jU, eU, nU) {
        for (let FU = 0;; FU++) {
          let OU = this.children[FU],
            pU = nU + OU.length,
            KU = eU + OU.lines - 1;
          if ((jU ? KU : pU) >= UU) return OU.lineInner(UU, jU, eU, nU);
          nU = pU + 1, eU = KU + 1
        }
      }
      decompose(UU, jU, eU, nU) {
        for (let FU = 0, OU = 0; OU <= jU && FU < this.children.length; FU++) {
          let pU = this.children[FU],
            KU = OU + pU.length;
          if (UU <= KU && jU >= OU) {
            let FU = nU & ((OU <= UU ? 1 : 0) | (KU >= jU ? 2 : 0));
            OU >= UU && KU <= jU && !FU ? eU.push(pU) : pU.decompose(UU - OU, jU - OU, eU, FU)
          }
          OU = KU + 1
        }
      }
      replace(UU, jU, eU) {
        if ([UU, jU] = SU(this, UU, jU), eU.lines < this.lines)
          for (let nU = 0, FU = 0; nU < this.children.length; nU++) {
            let OU = this.children[nU],
              pU = FU + OU.length;
            if (UU >= FU && jU <= pU) {
              let KU = OU.replace(UU - FU, jU - FU, eU),
                TU = this.lines - OU.lines + KU.lines;
              if (KU.lines < TU >> 4 && KU.lines > TU >> 6) {
                let FU = this.children.slice();
                return FU[nU] = KU, new zU(FU, this.length - (jU - UU) + eU.length)
              }
              return super.replace(FU, pU, KU)
            }
            FU = pU + 1
          }
        return super.replace(UU, jU, eU)
      }
      sliceString(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [UU, jU] = SU(this, UU, jU);
        let nU = "";
        for (let FU = 0, OU = 0; FU < this.children.length && OU <= jU; FU++) {
          let pU = this.children[FU],
            KU = OU + pU.length;
          OU > UU && FU && (nU += eU), UU < KU && jU > OU && (nU += pU.sliceString(UU - OU, jU - OU, eU)), OU = KU + 1
        }
        return nU
      }
      flatten(UU) {
        for (let jU of this.children) jU.flatten(UU)
      }
      scanIdentical(UU, jU) {
        if (!(UU instanceof zU)) return 0;
        let eU = 0,
          [nU, FU, OU, pU] = jU > 0 ? [0, 0, this.children.length, UU.children.length] : [this.children.length - 1, UU.children.length - 1, -1, -1];
        for (;; nU += jU, FU += jU) {
          if (nU == OU || FU == pU) return eU;
          let KU = this.children[nU],
            TU = UU.children[FU];
          if (KU != TU) return eU + KU.scanIdentical(TU, jU);
          eU += KU.length + 1
        }
      }
      static from(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU.reduce(((UU, jU) => UU + jU.length + 1), -1),
          eU = 0;
        for (let AU of UU) eU += AU.lines;
        if (eU < 32) {
          let eU = [];
          for (let jU of UU) jU.flatten(eU);
          return new aU(eU, jU)
        }
        let nU = Math.max(32, eU >> 5),
          FU = nU << 1,
          OU = nU >> 1,
          pU = [],
          KU = 0,
          TU = -1,
          wU = [];

        function qU(UU) {
          let jU;
          if (UU.lines > FU && UU instanceof zU)
            for (let eU of UU.children) qU(eU);
          else UU.lines > OU && (KU > OU || !KU) ? (uU(), pU.push(UU)) : UU instanceof aU && KU && (jU = wU[wU.length - 1]) instanceof aU && UU.lines + jU.lines <= 32 ? (KU += UU.lines, TU += UU.length + 1, wU[wU.length - 1] = new aU(jU.text.concat(UU.text), jU.length + 1 + UU.length)) : (KU + UU.lines > nU && uU(), KU += UU.lines, TU += UU.length + 1, wU.push(UU))
        }

        function uU() {
          0 != KU && (pU.push(1 == wU.length ? wU[0] : zU.from(wU, TU)), TU = -1, KU = wU.length = 0)
        }
        for (let AU of UU) qU(AU);
        return uU(), 1 == pU.length ? pU[0] : new zU(pU, jU)
      }
    }

    function fU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let FU = 0, OU = 0, pU = !0; OU < UU.length && FU <= nU; OU++) {
        let KU = UU[OU],
          TU = FU + KU.length;
        TU >= eU && (TU > nU && (KU = KU.slice(0, nU - FU)), FU < eU && (KU = KU.slice(eU - FU)), pU ? (jU[jU.length - 1] += KU, pU = !1) : jU.push(KU)), FU = TU + 1
      }
      return jU
    }

    function tU(UU, jU, eU) {
      return fU(UU, [""], jU, eU)
    }
    WU.empty = new aU([""], 0);
    class HU {
      constructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = jU, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [UU], this.offsets = [jU > 0 ? 1 : (UU instanceof aU ? UU.text.length : UU.children.length) << 1]
      }
      nextInner(UU, jU) {
        for (this.done = this.lineBreak = !1;;) {
          let eU = this.nodes.length - 1,
            nU = this.nodes[eU],
            FU = this.offsets[eU],
            OU = FU >> 1,
            pU = nU instanceof aU ? nU.text.length : nU.children.length;
          if (OU == (jU > 0 ? pU : 0)) {
            if (0 == eU) return this.done = !0, this.value = "", this;
            jU > 0 && this.offsets[eU - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & FU) == (jU > 0 ? 0 : 1)) {
            if (this.offsets[eU] += jU, 0 == UU) return this.lineBreak = !0, this.value = "\n", this;
            UU--
          } else if (nU instanceof aU) {
            let FU = nU.text[OU + (jU < 0 ? -1 : 0)];
            if (this.offsets[eU] += jU, FU.length > Math.max(0, UU)) return this.value = 0 == UU ? FU : jU > 0 ? FU.slice(UU) : FU.slice(0, FU.length - UU), this;
            UU -= FU.length
          } else {
            let FU = nU.children[OU + (jU < 0 ? -1 : 0)];
            UU > FU.length ? (UU -= FU.length, this.offsets[eU] += jU) : (jU < 0 && this.offsets[eU]--, this.nodes.push(FU), this.offsets.push(jU > 0 ? 1 : (FU instanceof aU ? FU.text.length : FU.children.length) << 1))
          }
        }
      }
      next() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return UU < 0 && (this.nextInner(-UU, -this.dir), UU = this.value.length), this.nextInner(UU, this.dir)
      }
    }
    class DU {
      constructor(UU, jU, eU) {
        this.value = "", this.done = !1, this.cursor = new HU(UU, jU > eU ? -1 : 1), this.pos = jU > eU ? UU.length : 0, this.from = Math.min(jU, eU), this.to = Math.max(jU, eU)
      }
      nextInner(UU, jU) {
        if (jU < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        UU += Math.max(0, jU < 0 ? this.pos - this.to : this.from - this.pos);
        let eU = jU < 0 ? this.pos - this.from : this.to - this.pos;
        UU > eU && (UU = eU), eU -= UU;
        let {
          value: nU
        } = this.cursor.next(UU);
        return this.pos += (nU.length + UU) * jU, this.value = nU.length <= eU ? nU : jU < 0 ? nU.slice(nU.length - eU) : nU.slice(0, eU), this.done = !this.value, this
      }
      next() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return UU < 0 ? UU = Math.max(UU, this.from - this.pos) : UU > 0 && (UU = Math.min(UU, this.to - this.pos)), this.nextInner(UU, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class RU {
      constructor(UU) {
        this.inner = UU, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: jU,
            lineBreak: eU,
            value: nU
          } = this.inner.next(UU);
        return jU && this.afterBreak ? (this.value = "", this.afterBreak = !1) : jU ? (this.done = !0, this.value = "") : eU ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = nU, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (WU.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, HU.prototype[Symbol.iterator] = DU.prototype[Symbol.iterator] = RU.prototype[Symbol.iterator] = function() {
      return this
    });
    class LU {
      constructor(UU, jU, eU, nU) {
        this.from = UU, this.to = jU, this.number = eU, this.text = nU
      }
      get length() {
        return this.to - this.from
      }
    }

    function SU(UU, jU, eU) {
      return [jU = Math.max(0, Math.min(UU.length, jU)), Math.max(jU, Math.min(UU.length, eU))]
    }

    function cU(UU, jU) {
      return TU(UU, jU, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function NU(UU, jU) {
      let eU = UU.charCodeAt(jU);
      if (!((nU = eU) >= 55296 && nU < 56320) || jU + 1 == UU.length) return eU;
      var nU;
      let FU = UU.charCodeAt(jU + 1);
      return function(UU) {
        return UU >= 56320 && UU < 57344
      }(FU) ? FU - 56320 + (eU - 55296 << 10) + 65536 : eU
    }

    function XU(UU) {
      return UU <= 65535 ? String.fromCharCode(UU) : (UU -= 65536, String.fromCharCode(55296 + (UU >> 10), 56320 + (1023 & UU)))
    }

    function oU(UU) {
      return UU < 65536 ? 1 : 2
    }
    const EU = /\r\n?|\n/;
    var BU = function(UU) {
      return UU[UU.Simple = 0] = "Simple", UU[UU.TrackDel = 1] = "TrackDel", UU[UU.TrackBefore = 2] = "TrackBefore", UU[UU.TrackAfter = 3] = "TrackAfter", UU
    }(BU || (BU = {}));
    class ZU {
      constructor(UU) {
        this.sections = UU
      }
      get length() {
        let UU = 0;
        for (let jU = 0; jU < this.sections.length; jU += 2) UU += this.sections[jU];
        return UU
      }
      get newLength() {
        let UU = 0;
        for (let jU = 0; jU < this.sections.length; jU += 2) {
          let eU = this.sections[jU + 1];
          UU += eU < 0 ? this.sections[jU] : eU
        }
        return UU
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(UU) {
        for (let jU = 0, eU = 0, nU = 0; jU < this.sections.length;) {
          let FU = this.sections[jU++],
            OU = this.sections[jU++];
          OU < 0 ? (UU(eU, nU, FU), nU += FU) : nU += OU, eU += FU
        }
      }
      iterChangedRanges(UU) {
        GU(this, UU, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let UU = [];
        for (let jU = 0; jU < this.sections.length;) {
          let eU = this.sections[jU++],
            nU = this.sections[jU++];
          nU < 0 ? UU.push(eU, nU) : UU.push(nU, eU)
        }
        return new ZU(UU)
      }
      composeDesc(UU) {
        return this.empty ? UU : UU.empty ? this : VU(this, UU)
      }
      mapDesc(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return UU.empty ? this : hU(this, UU, jU)
      }
      mapPos(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : BU.Simple,
          nU = 0,
          FU = 0;
        for (let OU = 0; OU < this.sections.length;) {
          let pU = this.sections[OU++],
            KU = this.sections[OU++],
            TU = nU + pU;
          if (KU < 0) {
            if (TU > UU) return FU + (UU - nU);
            FU += pU
          } else {
            if (eU != BU.Simple && TU >= UU && (eU == BU.TrackDel && nU < UU && TU > UU || eU == BU.TrackBefore && nU < UU || eU == BU.TrackAfter && TU > UU)) return null;
            if (TU > UU || TU == UU && jU < 0 && !pU) return UU == nU || jU < 0 ? FU : FU + KU;
            FU += KU
          }
          nU = TU
        }
        if (UU > nU) throw new RangeError(`Position ${UU} is out of range for changeset of length ${nU}`);
        return FU
      }
      touchesRange(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU;
        for (let eU = 0, nU = 0; eU < this.sections.length && nU <= jU;) {
          let FU = nU + this.sections[eU++];
          if (this.sections[eU++] >= 0 && nU <= jU && FU >= UU) return !(nU < UU && FU > jU) || "cover";
          nU = FU
        }
        return !1
      }
      toString() {
        let UU = "";
        for (let jU = 0; jU < this.sections.length;) {
          let eU = this.sections[jU++],
            nU = this.sections[jU++];
          UU += (UU ? " " : "") + eU + (nU >= 0 ? ":" + nU : "")
        }
        return UU
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(UU) {
        if (!Array.isArray(UU) || UU.length % 2 || UU.some((UU => "number" != typeof UU))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new ZU(UU)
      }
      static create(UU) {
        return new ZU(UU)
      }
    }
    class rU extends ZU {
      constructor(UU, jU) {
        super(UU), this.inserted = jU
      }
      apply(UU) {
        if (this.length != UU.length) throw new RangeError("Applying change set to a document with the wrong length");
        return GU(this, ((jU, eU, nU, FU, OU) => UU = UU.replace(nU, nU + (eU - jU), OU)), !1), UU
      }
      mapDesc(UU) {
        return hU(this, UU, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(UU) {
        let jU = this.sections.slice(),
          eU = [];
        for (let nU = 0, FU = 0; nU < jU.length; nU += 2) {
          let OU = jU[nU],
            pU = jU[nU + 1];
          if (pU >= 0) {
            jU[nU] = pU, jU[nU + 1] = OU;
            let KU = nU >> 1;
            for (; eU.length < KU;) eU.push(WU.empty);
            eU.push(OU ? UU.slice(FU, FU + OU) : WU.empty)
          }
          FU += OU
        }
        return new rU(jU, eU)
      }
      compose(UU) {
        return this.empty ? UU : UU.empty ? this : VU(this, UU, !0)
      }
      map(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return UU.empty ? this : hU(this, UU, jU, !0)
      }
      iterChanges(UU) {
        GU(this, UU, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return ZU.create(this.sections)
      }
      filter(UU) {
        let jU = [],
          eU = [],
          nU = [],
          FU = new yU(this);
        UU: for (let OU = 0, pU = 0;;) {
          let KU = OU == UU.length ? 1e9 : UU[OU++];
          for (; pU < KU || pU == KU && 0 == FU.len;) {
            if (FU.done) break UU;
            let UU = Math.min(FU.len, KU - pU);
            YU(nU, UU, -1);
            let OU = -1 == FU.ins ? -1 : 0 == FU.off ? FU.ins : 0;
            YU(jU, UU, OU), OU > 0 && IU(eU, jU, FU.text), FU.forward(UU), pU += UU
          }
          let TU = UU[OU++];
          for (; pU < TU;) {
            if (FU.done) break UU;
            let UU = Math.min(FU.len, TU - pU);
            YU(jU, UU, -1), YU(nU, UU, -1 == FU.ins ? -1 : 0 == FU.off ? FU.ins : 0), FU.forward(UU), pU += UU
          }
        }
        return {
          changes: new rU(jU, eU),
          filtered: ZU.create(nU)
        }
      }
      toJSON() {
        let UU = [];
        for (let jU = 0; jU < this.sections.length; jU += 2) {
          let eU = this.sections[jU],
            nU = this.sections[jU + 1];
          nU < 0 ? UU.push(eU) : 0 == nU ? UU.push([eU]) : UU.push([eU].concat(this.inserted[jU >> 1].toJSON()))
        }
        return UU
      }
      static of (UU, jU, eU) {
        let nU = [],
          FU = [],
          OU = 0,
          pU = null;

        function KU() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !nU.length) return;
          OU < jU && YU(nU, jU - OU, -1);
          let UU = new rU(nU, FU);
          pU = pU ? pU.compose(UU.map(pU)) : UU, nU = [], FU = [], OU = 0
        }
        return function UU(TU) {
          if (Array.isArray(TU))
            for (let jU of TU) UU(jU);
          else if (TU instanceof rU) {
            if (TU.length != jU) throw new RangeError(`Mismatched change set length (got ${TU.length}, expected ${jU})`);
            KU(), pU = pU ? pU.compose(TU.map(pU)) : TU
          } else {
            let {
              from: UU,
              to: pU = UU,
              insert: wU
            } = TU;
            if (UU > pU || UU < 0 || pU > jU) throw new RangeError(`Invalid change range ${UU} to ${pU} (in doc of length ${jU})`);
            let qU = wU ? "string" == typeof wU ? WU.of(wU.split(eU || EU)) : wU : WU.empty,
              uU = qU.length;
            if (UU == pU && 0 == uU) return;
            UU < OU && KU(), UU > OU && YU(nU, UU - OU, -1), YU(nU, pU - UU, uU), IU(FU, nU, qU), OU = pU
          }
        }(UU), KU(!pU), pU
      }
      static empty(UU) {
        return new rU(UU ? [UU, -1] : [], [])
      }
      static fromJSON(UU) {
        if (!Array.isArray(UU)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let jU = [],
          eU = [];
        for (let nU = 0; nU < UU.length; nU++) {
          let FU = UU[nU];
          if ("number" == typeof FU) jU.push(FU, -1);
          else {
            if (!Array.isArray(FU) || "number" != typeof FU[0] || FU.some(((UU, jU) => jU && "string" != typeof UU))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == FU.length) jU.push(FU[0], 0);
            else {
              for (; eU.length < nU;) eU.push(WU.empty);
              eU[nU] = WU.of(FU.slice(1)), jU.push(FU[0], eU[nU].length)
            }
          }
        }
        return new rU(jU, eU)
      }
      static createSet(UU, jU) {
        return new rU(UU, jU)
      }
    }

    function YU(UU, jU, eU) {
      let nU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == jU && eU <= 0) return;
      let FU = UU.length - 2;
      FU >= 0 && eU <= 0 && eU == UU[FU + 1] ? UU[FU] += jU : FU >= 0 && 0 == jU && 0 == UU[FU] ? UU[FU + 1] += eU : nU ? (UU[FU] += jU, UU[FU + 1] += eU) : UU.push(jU, eU)
    }

    function IU(UU, jU, eU) {
      if (0 == eU.length) return;
      let nU = jU.length - 2 >> 1;
      if (nU < UU.length) UU[UU.length - 1] = UU[UU.length - 1].append(eU);
      else {
        for (; UU.length < nU;) UU.push(WU.empty);
        UU.push(eU)
      }
    }

    function GU(UU, jU, eU) {
      let nU = UU.inserted;
      for (let FU = 0, OU = 0, pU = 0; pU < UU.sections.length;) {
        let KU = UU.sections[pU++],
          TU = UU.sections[pU++];
        if (TU < 0) FU += KU, OU += KU;
        else {
          let wU = FU,
            qU = OU,
            uU = WU.empty;
          for (; wU += KU, qU += TU, TU && nU && (uU = uU.append(nU[pU - 2 >> 1])), !(eU || pU == UU.sections.length || UU.sections[pU + 1] < 0);) KU = UU.sections[pU++], TU = UU.sections[pU++];
          jU(FU, wU, OU, qU, uU), FU = wU, OU = qU
        }
      }
    }

    function hU(UU, jU, eU) {
      let nU = [],
        FU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        OU = new yU(UU),
        pU = new yU(jU),
        KU = 0;
      for (let TU = -1;;) {
        if (++KU > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (OU.done && pU.len || pU.done && OU.len) throw new Error("Mismatched change set lengths");
        if (-1 == OU.ins && -1 == pU.ins) {
          let UU = Math.min(OU.len, pU.len);
          YU(nU, UU, -1), OU.forward(UU), pU.forward(UU)
        } else if (pU.ins >= 0 && (OU.ins < 0 || TU == OU.i || 0 == OU.off && (pU.len < OU.len || pU.len == OU.len && !eU))) {
          let UU = pU.len;
          for (YU(nU, pU.ins, -1); UU;) {
            if (++KU > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let jU = Math.min(OU.len, UU);
            OU.ins >= 0 && TU < OU.i && OU.len <= jU && (YU(nU, 0, OU.ins), FU && IU(FU, nU, OU.text), TU = OU.i), OU.forward(jU), UU -= jU
          }
          pU.next()
        } else {
          if (!(OU.ins >= 0)) {
            if (OU.done && pU.done) return FU ? rU.createSet(nU, FU) : ZU.create(nU);
            throw new Error("Mismatched change set lengths")
          } {
            let UU = 0,
              jU = OU.len;
            for (; jU;) {
              if (++KU > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == pU.ins) {
                let eU = Math.min(jU, pU.len);
                UU += eU, jU -= eU, pU.forward(eU)
              } else {
                if (!(0 == pU.ins && pU.len < jU)) break;
                jU -= pU.len, pU.next()
              }
            }
            YU(nU, UU, TU < OU.i ? OU.ins : 0), FU && TU < OU.i && IU(FU, nU, OU.text), TU = OU.i, OU.forward(OU.len - jU)
          }
        }
      }
    }

    function VU(UU, jU) {
      let eU = [],
        nU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        FU = new yU(UU),
        OU = new yU(jU),
        pU = 0;
      for (let KU = !1;;) {
        if (++pU > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (FU.done && OU.done) return nU ? rU.createSet(eU, nU) : ZU.create(eU);
        if (0 == FU.ins) YU(eU, FU.len, 0, KU), FU.next();
        else if (0 != OU.len || OU.done) {
          if (FU.done || OU.done) throw new Error("Mismatched change set lengths");
          {
            let UU = Math.min(FU.len2, OU.len),
              jU = eU.length;
            if (-1 == FU.ins) {
              let jU = -1 == OU.ins ? -1 : OU.off ? 0 : OU.ins;
              YU(eU, UU, jU, KU), nU && jU && IU(nU, eU, OU.text)
            } else - 1 == OU.ins ? (YU(eU, FU.off ? 0 : FU.len, UU, KU), nU && IU(nU, eU, FU.textBit(UU))) : (YU(eU, FU.off ? 0 : FU.len, OU.off ? 0 : OU.ins, KU), nU && !OU.off && IU(nU, eU, OU.text));
            KU = (FU.ins > UU || OU.ins >= 0 && OU.len > UU) && (KU || eU.length > jU), FU.forward2(UU), OU.forward(UU)
          }
        } else YU(eU, 0, OU.ins, KU), nU && IU(nU, eU, OU.text), OU.next()
      }
    }
    class yU {
      constructor(UU) {
        this.set = UU, this.i = 0, this.next()
      }
      next() {
        let {
          sections: UU
        } = this.set;
        this.i < UU.length ? (this.len = UU[this.i++], this.ins = UU[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
      }
      get done() {
        return -2 == this.ins
      }
      get len2() {
        return this.ins < 0 ? this.len : this.ins
      }
      get text() {
        let {
          inserted: UU
        } = this.set, jU = this.i - 2 >> 1;
        return jU >= UU.length ? WU.empty : UU[jU]
      }
      textBit(UU) {
        let {
          inserted: jU
        } = this.set, eU = this.i - 2 >> 1;
        return eU >= jU.length && !UU ? WU.empty : jU[eU].slice(this.off, null == UU ? void 0 : this.off + UU)
      }
      forward(UU) {
        UU == this.len ? this.next() : (this.len -= UU, this.off += UU)
      }
      forward2(UU) {
        -1 == this.ins ? this.forward(UU) : UU == this.ins ? this.next() : (this.ins -= UU, this.off += UU)
      }
    }
    class iU {
      constructor(UU, jU, eU) {
        this.from = UU, this.to = jU, this.flags = eU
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
        let UU = 7 & this.flags;
        return 7 == UU ? null : UU
      }
      get goalColumn() {
        let UU = this.flags >> 6;
        return 16777215 == UU ? void 0 : UU
      }
      map(UU) {
        let jU, eU, nU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? jU = eU = UU.mapPos(this.from, nU) : (jU = UU.mapPos(this.from, 1), eU = UU.mapPos(this.to, -1)), jU == this.from && eU == this.to ? this : new iU(jU, eU, this.flags)
      }
      extend(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU,
          eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (UU <= this.anchor && jU >= this.anchor) return gU.range(UU, jU, void 0, void 0, eU);
        let nU = Math.abs(UU - this.anchor) > Math.abs(jU - this.anchor) ? UU : jU;
        return gU.range(this.anchor, nU, void 0, void 0, eU)
      }
      eq(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == UU.anchor && this.head == UU.head && this.goalColumn == UU.goalColumn && (!jU || !this.empty || this.assoc == UU.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(UU) {
        if (!UU || "number" != typeof UU.anchor || "number" != typeof UU.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return gU.range(UU.anchor, UU.head)
      }
      static create(UU, jU, eU) {
        return new iU(UU, jU, eU)
      }
    }
    class gU {
      constructor(UU, jU) {
        this.pA = UU, this.mainIndex = jU
      }
      map(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return UU.empty ? this : gU.create(this.pA.map((eU => eU.map(UU, jU))), this.mainIndex)
      }
      eq(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.pA.length != UU.pA.length || this.mainIndex != UU.mainIndex) return !1;
        for (let eU = 0; eU < this.pA.length; eU++)
          if (!this.pA[eU].eq(UU.pA[eU], jU)) return !1;
        return !0
      }
      get main() {
        return this.pA[this.mainIndex]
      }
      asSingle() {
        return 1 == this.pA.length ? this : new gU([this.main], 0)
      }
      addRange(UU) {
        let jU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return gU.create([UU].concat(this.pA), jU ? 0 : this.mainIndex + 1)
      }
      replaceRange(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          eU = this.pA.slice();
        return eU[jU] = UU, gU.create(eU, this.mainIndex)
      }
      toJSON() {
        return {
          pA: this.pA.map((UU => UU.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(UU) {
        if (!UU || !Array.isArray(UU.pA) || "number" != typeof UU.main || UU.main >= UU.pA.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new gU(UU.pA.map((UU => iU.fromJSON(UU))), UU.main)
      }
      static single(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU;
        return new gU([gU.range(UU, jU)], 0)
      }
      static create(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == UU.length) throw new RangeError("A selection needs at least one range");
        for (let eU = 0, nU = 0; nU < UU.length; nU++) {
          let FU = UU[nU];
          if (FU.empty ? FU.from <= eU : FU.from < eU) return gU.normalized(UU.slice(), jU);
          eU = FU.to
        }
        return new gU(UU, jU)
      }
      static cursor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eU = arguments.length > 2 ? arguments[2] : void 0,
          nU = arguments.length > 3 ? arguments[3] : void 0;
        return iU.create(UU, UU, (0 == jU ? 0 : jU < 0 ? 8 : 16) | (null == eU ? 7 : Math.min(6, eU)) | (null !== nU && void 0 !== nU ? nU : 16777215) << 6)
      }
      static range(UU, jU, eU, nU, FU) {
        let OU = (null !== eU && void 0 !== eU ? eU : 16777215) << 6 | (null == nU ? 7 : Math.min(6, nU));
        return FU || UU == jU || (FU = jU < UU ? 1 : -1), jU < UU ? iU.create(jU, UU, 48 | OU) : iU.create(UU, jU, (FU ? FU < 0 ? 8 : 16 : 0) | OU)
      }
      static normalized(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eU = UU[jU];
        UU.sort(((UU, jU) => UU.from - jU.from)), jU = UU.indexOf(eU);
        for (let nU = 1; nU < UU.length; nU++) {
          let eU = UU[nU],
            FU = UU[nU - 1];
          if (eU.empty ? eU.from <= FU.to : eU.from < FU.to) {
            let OU = FU.from,
              pU = Math.max(eU.to, FU.to);
            nU <= jU && jU--, UU.splice(--nU, 2, eU.anchor > eU.head ? gU.range(pU, OU) : gU.range(OU, pU))
          }
        }
        return new gU(UU, jU)
      }
    }

    function QU(UU, jU) {
      for (let eU of UU.pA)
        if (eU.to > jU) throw new RangeError("Selection points outside of document")
    }
    let CU = 0;
    class mU {
      constructor(UU, jU, eU, nU, FU) {
        this.combine = UU, this.compareInput = jU, this.compare = eU, this.isStatic = nU, this.id = CU++, this.default = UU([]), this.extensions = "function" == typeof FU ? FU(this) : FU
      }
      get reader() {
        return this
      }
      static define() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new mU(UU.combine || (UU => UU), UU.compareInput || ((UU, jU) => UU === jU), UU.compare || (UU.combine ? (UU, jU) => UU === jU : kU), !!UU.static, UU.enables)
      }
      of(UU) {
        return new sU([], this, 0, UU)
      }
      compute(UU, jU) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new sU(UU, this, 1, jU)
      }
      computeN(UU, jU) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new sU(UU, this, 2, jU)
      }
      from(UU, jU) {
        return jU || (jU = UU => UU), this.compute([UU], (eU => jU(eU.field(UU))))
      }
    }

    function kU(UU, jU) {
      return UU == jU || UU.length == jU.length && UU.every(((UU, eU) => UU === jU[eU]))
    }
    class sU {
      constructor(UU, jU, eU, nU) {
        this.dependencies = UU, this.facet = jU, this.type = eU, this.value = nU, this.id = CU++
      }
      dynamicSlot(UU) {
        var jU;
        let eU = this.value,
          nU = this.facet.compareInput,
          FU = this.id,
          OU = UU[FU] >> 1,
          pU = 2 == this.type,
          KU = !1,
          TU = !1,
          wU = [];
        for (let qU of this.dependencies) "doc" == qU ? KU = !0 : "selection" == qU ? TU = !0 : 0 == (1 & (null !== (jU = UU[qU.id]) && void 0 !== jU ? jU : 1)) && wU.push(UU[qU.id]);
        return {
          create: UU => (UU.values[OU] = eU(UU), 1),
          update(UU, jU) {
            if (KU && jU.docChanged || TU && (jU.docChanged || jU.selection) || MU(UU, wU)) {
              let jU = eU(UU);
              if (pU ? !bU(jU, UU.values[OU], nU) : !nU(jU, UU.values[OU])) return UU.values[OU] = jU, 1
            }
            return 0
          },
          reconfigure: (UU, jU) => {
            let KU, TU = jU.config.address[FU];
            if (null != TU) {
              let FU = qj(jU, TU);
              if (this.dependencies.every((eU => eU instanceof mU ? jU.facet(eU) === UU.facet(eU) : !(eU instanceof PU) || jU.field(eU, !1) == UU.field(eU, !1))) || (pU ? bU(KU = eU(UU), FU, nU) : nU(KU = eU(UU), FU))) return UU.values[OU] = FU, 0
            } else KU = eU(UU);
            return UU.values[OU] = KU, 1
          }
        }
      }
    }

    function bU(UU, jU, eU) {
      if (UU.length != jU.length) return !1;
      for (let nU = 0; nU < UU.length; nU++)
        if (!eU(UU[nU], jU[nU])) return !1;
      return !0
    }

    function MU(UU, jU) {
      let eU = !1;
      for (let nU of jU) 1 & wj(UU, nU) && (eU = !0);
      return eU
    }

    function xU(UU, jU, eU) {
      let nU = eU.map((jU => UU[jU.id])),
        FU = eU.map((UU => UU.type)),
        OU = nU.filter((UU => !(1 & UU))),
        pU = UU[jU.id] >> 1;

      function KU(UU) {
        let eU = [];
        for (let jU = 0; jU < nU.length; jU++) {
          let OU = qj(UU, nU[jU]);
          if (2 == FU[jU])
            for (let UU of OU) eU.push(UU);
          else eU.push(OU)
        }
        return jU.combine(eU)
      }
      return {
        create(UU) {
          for (let jU of nU) wj(UU, jU);
          return UU.values[pU] = KU(UU), 1
        },
        update(UU, eU) {
          if (!MU(UU, OU)) return 0;
          let nU = KU(UU);
          return jU.compare(nU, UU.values[pU]) ? 0 : (UU.values[pU] = nU, 1)
        },
        reconfigure(UU, FU) {
          let OU = MU(UU, nU),
            TU = FU.config.facets[jU.id],
            wU = FU.facet(jU);
          if (TU && !OU && kU(eU, TU)) return UU.values[pU] = wU, 0;
          let qU = KU(UU);
          return jU.compare(qU, wU) ? (UU.values[pU] = wU, 0) : (UU.values[pU] = qU, 1)
        }
      }
    }
    const vU = mU.define({
      static: !0
    });
    class PU {
      constructor(UU, jU, eU, nU, FU) {
        this.id = UU, this.createF = jU, this.updateF = eU, this.compareF = nU, this.spec = FU, this.provides = void 0
      }
      static define(UU) {
        let jU = new PU(CU++, UU.create, UU.update, UU.compare || ((UU, jU) => UU === jU), UU);
        return UU.provide && (jU.provides = UU.provide(jU)), jU
      }
      create(UU) {
        let jU = UU.facet(vU).find((UU => UU.field == this));
        return ((null === jU || void 0 === jU ? void 0 : jU.create) || this.createF)(UU)
      }
      slot(UU) {
        let jU = UU[this.id] >> 1;
        return {
          create: UU => (UU.values[jU] = this.create(UU), 1),
          update: (UU, eU) => {
            let nU = UU.values[jU],
              FU = this.updateF(nU, eU);
            return this.compareF(nU, FU) ? 0 : (UU.values[jU] = FU, 1)
          },
          reconfigure: (UU, eU) => {
            let nU, FU = UU.facet(vU),
              OU = eU.facet(vU);
            return (nU = FU.find((UU => UU.field == this))) && nU != OU.find((UU => UU.field == this)) ? (UU.values[jU] = nU.create(UU), 1) : null != eU.config.address[this.id] ? (UU.values[jU] = eU.field(this), 0) : (UU.values[jU] = this.create(UU), 1)
          }
        }
      }
      init(UU) {
        return [this, vU.of({
          field: this,
          create: UU
        })]
      }
      get extension() {
        return this
      }
    }
    const dU = 4,
      Uj = 3,
      jj = 2,
      ej = 1;

    function nj(UU) {
      return jU => new Oj(jU, UU)
    }
    const Fj = {
      highest: nj(0),
      high: nj(ej),
      default: nj(jj),
      low: nj(Uj),
      lowest: nj(dU)
    };
    class Oj {
      constructor(UU, jU) {
        this.inner = UU, this.prec = jU
      }
    }
    class pj {
      of(UU) {
        return new Kj(this, UU)
      }
      reconfigure(UU) {
        return pj.reconfigure.of({
          compartment: this,
          extension: UU
        })
      }
      get(UU) {
        return UU.config.compartments.get(this)
      }
    }
    class Kj {
      constructor(UU, jU) {
        this.compartment = UU, this.inner = jU
      }
    }
    class Tj {
      constructor(UU, jU, eU, nU, FU, OU) {
        for (this.base = UU, this.compartments = jU, this.dynamicSlots = eU, this.address = nU, this.staticValues = FU, this.facets = OU, this.statusTemplate = []; this.statusTemplate.length < eU.length;) this.statusTemplate.push(0)
      }
      staticFacet(UU) {
        let jU = this.address[UU.id];
        return null == jU ? UU.default : this.staticValues[jU >> 1]
      }
      static resolve(UU, jU, eU) {
        let nU = [],
          FU = Object.create(null),
          OU = new Map;
        for (let uU of function(UU, jU, eU) {
            let nU = [
                [],
                [],
                [],
                [],
                []
              ],
              FU = new Map;

            function OU(UU, pU) {
              let KU = FU.get(UU);
              if (null != KU) {
                if (KU <= pU) return;
                let jU = nU[KU].indexOf(UU);
                jU > -1 && nU[KU].splice(jU, 1), UU instanceof Kj && eU.delete(UU.compartment)
              }
              if (FU.set(UU, pU), Array.isArray(UU))
                for (let jU of UU) OU(jU, pU);
              else if (UU instanceof Kj) {
                if (eU.has(UU.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let nU = jU.get(UU.compartment) || UU.inner;
                eU.set(UU.compartment, nU), OU(nU, pU)
              } else if (UU instanceof Oj) OU(UU.inner, UU.prec);
              else if (UU instanceof PU) nU[pU].push(UU), UU.provides && OU(UU.provides, pU);
              else if (UU instanceof sU) nU[pU].push(UU), UU.facet.extensions && OU(UU.facet.extensions, jj);
              else {
                let jU = UU.extension;
                if (!jU) throw new Error(`Unrecognized extension value in extension set (${UU}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                OU(jU, pU)
              }
            }
            return OU(UU, jj), nU.reduce(((UU, jU) => UU.concat(jU)))
          }(UU, jU, OU)) uU instanceof PU ? nU.push(uU) : (FU[uU.facet.id] || (FU[uU.facet.id] = [])).push(uU);
        let pU = Object.create(null),
          KU = [],
          TU = [];
        for (let uU of nU) pU[uU.id] = TU.length << 1, TU.push((UU => uU.slot(UU)));
        let wU = null === eU || void 0 === eU ? void 0 : eU.config.facets;
        for (let uU in FU) {
          let UU = FU[uU],
            jU = UU[0].facet,
            nU = wU && wU[uU] || [];
          if (UU.every((UU => 0 == UU.type)))
            if (pU[jU.id] = KU.length << 1 | 1, kU(nU, UU)) KU.push(eU.facet(jU));
            else {
              let nU = jU.combine(UU.map((UU => UU.value)));
              KU.push(eU && jU.compare(nU, eU.facet(jU)) ? eU.facet(jU) : nU)
            }
          else {
            for (let jU of UU) 0 == jU.type ? (pU[jU.id] = KU.length << 1 | 1, KU.push(jU.value)) : (pU[jU.id] = TU.length << 1, TU.push((UU => jU.dynamicSlot(UU))));
            pU[jU.id] = TU.length << 1, TU.push((eU => xU(eU, jU, UU)))
          }
        }
        let qU = TU.map((UU => UU(pU)));
        return new Tj(UU, OU, qU, pU, KU, FU)
      }
    }

    function wj(UU, jU) {
      if (1 & jU) return 2;
      let eU = jU >> 1,
        nU = UU.status[eU];
      if (4 == nU) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & nU) return nU;
      UU.status[eU] = 4;
      let FU = UU.computeSlot(UU, UU.config.dynamicSlots[eU]);
      return UU.status[eU] = 2 | FU
    }

    function qj(UU, jU) {
      return 1 & jU ? UU.config.staticValues[jU >> 1] : UU.values[jU >> 1]
    }
    const uj = mU.define(),
      Aj = mU.define({
        combine: UU => UU.some((UU => UU)),
        static: !0
      }),
      lj = mU.define({
        combine: UU => UU.length ? UU[0] : void 0,
        static: !0
      }),
      Jj = mU.define(),
      Wj = mU.define(),
      aj = mU.define(),
      zj = mU.define({
        combine: UU => !!UU.length && UU[0]
      });
    class fj {
      constructor(UU, jU) {
        this.type = UU, this.value = jU
      }
      static define() {
        return new tj
      }
    }
    class tj {
      of(UU) {
        return new fj(this, UU)
      }
    }
    class Hj {
      constructor(UU) {
        this.map = UU
      }
      of(UU) {
        return new Dj(this, UU)
      }
    }
    class Dj {
      constructor(UU, jU) {
        this.type = UU, this.value = jU
      }
      map(UU) {
        let jU = this.type.map(this.value, UU);
        return void 0 === jU ? void 0 : jU == this.value ? this : new Dj(this.type, jU)
      }
      is(UU) {
        return this.type == UU
      }
      static define() {
        return new Hj((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (UU => UU))
      }
      static mapEffects(UU, jU) {
        if (!UU.length) return UU;
        let eU = [];
        for (let nU of UU) {
          let UU = nU.map(jU);
          UU && eU.push(UU)
        }
        return eU
      }
    }
    Dj.reconfigure = Dj.define(), Dj.appendConfig = Dj.define();
    class Rj {
      constructor(UU, jU, eU, nU, FU, OU) {
        this.startState = UU, this.changes = jU, this.selection = eU, this.effects = nU, this.annotations = FU, this.scrollIntoView = OU, this._doc = null, this._state = null, eU && QU(eU, jU.newLength), FU.some((UU => UU.type == Rj.time)) || (this.annotations = FU.concat(Rj.time.of(Date.now())))
      }
      static create(UU, jU, eU, nU, FU, OU) {
        return new Rj(UU, jU, eU, nU, FU, OU)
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
      annotation(UU) {
        for (let jU of this.annotations)
          if (jU.type == UU) return jU.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(UU) {
        let jU = this.annotation(Rj.userEvent);
        return !(!jU || !(jU == UU || jU.length > UU.length && jU.slice(0, UU.length) == UU && "." == jU[UU.length]))
      }
    }

    function Lj(UU, jU) {
      let eU = [];
      for (let nU = 0, FU = 0;;) {
        let OU, pU;
        if (nU < UU.length && (FU == jU.length || jU[FU] >= UU[nU])) OU = UU[nU++], pU = UU[nU++];
        else {
          if (!(FU < jU.length)) return eU;
          OU = jU[FU++], pU = jU[FU++]
        }!eU.length || eU[eU.length - 1] < OU ? eU.push(OU, pU) : eU[eU.length - 1] < pU && (eU[eU.length - 1] = pU)
      }
    }

    function Sj(UU, jU, eU) {
      var nU;
      let FU, OU, pU;
      return eU ? (FU = jU.changes, OU = rU.empty(jU.changes.length), pU = UU.changes.compose(jU.changes)) : (FU = jU.changes.map(UU.changes), OU = UU.changes.mapDesc(jU.changes, !0), pU = UU.changes.compose(FU)), {
        changes: pU,
        selection: jU.selection ? jU.selection.map(OU) : null === (nU = UU.selection) || void 0 === nU ? void 0 : nU.map(FU),
        effects: Dj.mapEffects(UU.effects, FU).concat(Dj.mapEffects(jU.effects, OU)),
        annotations: UU.annotations.length ? UU.annotations.concat(jU.annotations) : jU.annotations,
        scrollIntoView: UU.scrollIntoView || jU.scrollIntoView
      }
    }

    function cj(UU, jU, eU) {
      let nU = jU.selection,
        FU = oj(jU.annotations);
      return jU.userEvent && (FU = FU.concat(Rj.userEvent.of(jU.userEvent))), {
        changes: jU.changes instanceof rU ? jU.changes : rU.of(jU.changes || [], eU, UU.facet(lj)),
        selection: nU && (nU instanceof gU ? nU : gU.single(nU.anchor, nU.head)),
        effects: oj(jU.effects),
        annotations: FU,
        scrollIntoView: !!jU.scrollIntoView
      }
    }

    function Nj(UU, jU, eU) {
      let nU = cj(UU, jU.length ? jU[0] : {}, UU.doc.length);
      jU.length && !1 === jU[0].filter && (eU = !1);
      for (let OU = 1; OU < jU.length; OU++) {
        !1 === jU[OU].filter && (eU = !1);
        let FU = !!jU[OU].sequential;
        nU = Sj(nU, cj(UU, jU[OU], FU ? nU.changes.newLength : UU.doc.length), FU)
      }
      let FU = Rj.create(UU, nU.changes, nU.selection, nU.effects, nU.annotations, nU.scrollIntoView);
      return function(UU) {
        let jU = UU.startState,
          eU = jU.facet(aj),
          nU = UU;
        for (let FU = eU.length - 1; FU >= 0; FU--) {
          let OU = eU[FU](UU);
          OU && Object.keys(OU).length && (nU = Sj(nU, cj(jU, OU, UU.changes.newLength), !0))
        }
        return nU == UU ? UU : Rj.create(jU, UU.changes, UU.selection, nU.effects, nU.annotations, nU.scrollIntoView)
      }(eU ? function(UU) {
        let jU = UU.startState,
          eU = !0;
        for (let FU of jU.facet(Jj)) {
          let jU = FU(UU);
          if (!1 === jU) {
            eU = !1;
            break
          }
          Array.isArray(jU) && (eU = !0 === eU ? jU : Lj(eU, jU))
        }
        if (!0 !== eU) {
          let nU, FU;
          if (!1 === eU) FU = UU.changes.invertedDesc, nU = rU.empty(jU.doc.length);
          else {
            let jU = UU.changes.filter(eU);
            nU = jU.changes, FU = jU.filtered.mapDesc(jU.changes).invertedDesc
          }
          UU = Rj.create(jU, nU, UU.selection && UU.selection.map(FU), Dj.mapEffects(UU.effects, FU), UU.annotations, UU.scrollIntoView)
        }
        let nU = jU.facet(Wj);
        for (let FU = nU.length - 1; FU >= 0; FU--) {
          let eU = nU[FU](UU);
          UU = eU instanceof Rj ? eU : Array.isArray(eU) && 1 == eU.length && eU[0] instanceof Rj ? eU[0] : Nj(jU, oj(eU), !1)
        }
        return UU
      }(FU) : FU)
    }
    Rj.time = fj.define(), Rj.userEvent = fj.define(), Rj.addToHistory = fj.define(), Rj.remote = fj.define();
    const Xj = [];

    function oj(UU) {
      return null == UU ? Xj : Array.isArray(UU) ? UU : [UU]
    }
    var Ej = function(UU) {
      return UU[UU.Word = 0] = "Word", UU[UU.Space = 1] = "Space", UU[UU.Other = 2] = "Other", UU
    }(Ej || (Ej = {}));
    const Bj = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let Zj;
    try {
      Zj = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (ee) {}

    function rj(UU) {
      return jU => {
        if (!/\S/.test(jU)) return Ej.Space;
        if (function(UU) {
            if (Zj) return Zj.test(UU);
            for (let jU = 0; jU < UU.length; jU++) {
              let eU = UU[jU];
              if (/\w/.test(eU) || eU > "\x80" && (eU.toUpperCase() != eU.toLowerCase() || Bj.test(eU))) return !0
            }
            return !1
          }(jU)) return Ej.Word;
        for (let eU = 0; eU < UU.length; eU++)
          if (jU.indexOf(UU[eU]) > -1) return Ej.Word;
        return Ej.Other
      }
    }
    class Yj {
      constructor(UU, jU, eU, nU, FU, OU) {
        this.config = UU, this.doc = jU, this.selection = eU, this.values = nU, this.status = UU.statusTemplate.slice(), this.computeSlot = FU, OU && (OU._state = this);
        for (let pU = 0; pU < this.config.dynamicSlots.length; pU++) wj(this, pU << 1);
        this.computeSlot = null
      }
      field(UU) {
        let jU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          eU = this.config.address[UU.id];
        if (null != eU) return wj(this, eU), qj(this, eU);
        if (jU) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var UU = arguments.length, jU = new Array(UU), eU = 0; eU < UU; eU++) jU[eU] = arguments[eU];
        return Nj(this, jU, !0)
      }
      applyTransaction(UU) {
        let jU, eU = this.config,
          {
            base: nU,
            compartments: FU
          } = eU;
        for (let pU of UU.effects) pU.is(pj.reconfigure) ? (eU && (FU = new Map, eU.compartments.forEach(((UU, jU) => FU.set(jU, UU))), eU = null), FU.set(pU.value.compartment, pU.value.extension)) : pU.is(Dj.reconfigure) ? (eU = null, nU = pU.value) : pU.is(Dj.appendConfig) && (eU = null, nU = oj(nU).concat(pU.value));
        if (eU) jU = UU.startState.values.slice();
        else {
          eU = Tj.resolve(nU, FU, this), jU = new Yj(eU, this.doc, this.selection, eU.dynamicSlots.map((() => null)), ((UU, jU) => jU.reconfigure(UU, this)), null).values
        }
        let OU = UU.startState.facet(Aj) ? UU.newSelection : UU.newSelection.asSingle();
        new Yj(eU, UU.newDoc, OU, jU, ((jU, eU) => eU.update(jU, UU)), UU)
      }
      replaceSelection(UU) {
        return "string" == typeof UU && (UU = this.toText(UU)), this.changeByRange((jU => ({
          changes: {
            from: jU.from,
            to: jU.to,
            insert: UU
          },
          range: gU.cursor(jU.from + UU.length)
        })))
      }
      changeByRange(UU) {
        let jU = this.selection,
          eU = UU(jU.pA[0]),
          nU = this.changes(eU.changes),
          FU = [eU.range],
          OU = oj(eU.effects);
        for (let pU = 1; pU < jU.pA.length; pU++) {
          let eU = UU(jU.pA[pU]),
            KU = this.changes(eU.changes),
            TU = KU.map(nU);
          for (let UU = 0; UU < pU; UU++) FU[UU] = FU[UU].map(TU);
          let wU = nU.mapDesc(KU, !0);
          FU.push(eU.range.map(wU)), nU = nU.compose(TU), OU = Dj.mapEffects(OU, TU).concat(Dj.mapEffects(oj(eU.effects), wU))
        }
        return {
          changes: nU,
          selection: gU.create(FU, jU.mainIndex),
          effects: OU
        }
      }
      changes() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return UU instanceof rU ? UU : rU.of(UU, this.doc.length, this.facet(Yj.lineSeparator))
      }
      toText(UU) {
        return WU.of(UU.split(this.facet(Yj.lineSeparator) || EU))
      }
      sliceDoc() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(UU, jU, this.lineBreak)
      }
      facet(UU) {
        let jU = this.config.address[UU.id];
        return null == jU ? UU.default : (wj(this, jU), qj(this, jU))
      }
      toJSON(UU) {
        let jU = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (UU)
          for (let eU in UU) {
            let nU = UU[eU];
            nU instanceof PU && null != this.config.address[nU.id] && (jU[eU] = nU.spec.toJSON(this.field(UU[eU]), this))
          }
        return jU
      }
      static fromJSON(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          eU = arguments.length > 2 ? arguments[2] : void 0;
        if (!UU || "string" != typeof UU.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let nU = [];
        if (eU)
          for (let FU in eU)
            if (Object.prototype.hasOwnProperty.call(UU, FU)) {
              let jU = eU[FU],
                OU = UU[FU];
              nU.push(jU.init((UU => jU.spec.fromJSON(OU, UU))))
            } return Yj.create({
          doc: UU.doc,
          selection: gU.fromJSON(UU.selection),
          extensions: jU.extensions ? nU.concat([jU.extensions]) : nU
        })
      }
      static create() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          jU = Tj.resolve(UU.extensions || [], new Map),
          eU = UU.doc instanceof WU ? UU.doc : WU.of((UU.doc || "").split(jU.staticFacet(Yj.lineSeparator) || EU)),
          nU = UU.selection ? UU.selection instanceof gU ? UU.selection : gU.single(UU.selection.anchor, UU.selection.head) : gU.single(0);
        return QU(nU, eU.length), jU.staticFacet(Aj) || (nU = nU.asSingle()), new Yj(jU, eU, nU, jU.dynamicSlots.map((() => null)), ((UU, jU) => jU.create(UU)), null)
      }
      get tabSize() {
        return this.facet(Yj.tabSize)
      }
      get lineBreak() {
        return this.facet(Yj.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(zj)
      }
      phrase(UU) {
        for (var jU = arguments.length, eU = new Array(jU > 1 ? jU - 1 : 0), nU = 1; nU < jU; nU++) eU[nU - 1] = arguments[nU];
        for (let FU of this.facet(Yj.phrases))
          if (Object.prototype.hasOwnProperty.call(FU, UU)) {
            UU = FU[UU];
            break
          } return eU.length && (UU = UU.replace(/\$(\$|\d*)/g, ((UU, jU) => {
          if ("$" == jU) return "$";
          let nU = +(jU || 1);
          return !nU || nU > eU.length ? UU : eU[nU - 1]
        }))), UU
      }
      languageDataAt(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          nU = [];
        for (let FU of this.facet(uj))
          for (let OU of FU(this, jU, eU)) Object.prototype.hasOwnProperty.call(OU, UU) && nU.push(OU[UU]);
        return nU
      }
      charCategorizer(UU) {
        let jU = this.languageDataAt("wordChars", UU);
        return rj(jU.length ? jU[0] : "")
      }
      wordAt(UU) {
        let {
          text: jU,
          from: eU,
          length: nU
        } = this.doc.lineAt(UU), FU = this.charCategorizer(UU), OU = UU - eU, pU = UU - eU;
        for (; OU > 0;) {
          let UU = cU(jU, OU, !1);
          if (FU(jU.slice(UU, OU)) != Ej.Word) break;
          OU = UU
        }
        for (; pU < nU;) {
          let UU = cU(jU, pU);
          if (FU(jU.slice(pU, UU)) != Ej.Word) break;
          pU = UU
        }
        return OU == pU ? null : gU.range(OU + eU, pU + eU)
      }
    }

    function Ij(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        nU = {};
      for (let FU of UU)
        for (let UU of Object.keys(FU)) {
          let jU = FU[UU],
            OU = nU[UU];
          if (void 0 === OU) nU[UU] = jU;
          else if (OU === jU || void 0 === jU);
          else {
            if (!Object.hasOwnProperty.call(eU, UU)) throw new Error("Config merge conflict for field " + UU);
            nU[UU] = eU[UU](OU, jU)
          }
        }
      for (let FU in jU) void 0 === nU[FU] && (nU[FU] = jU[FU]);
      return nU
    }
    Yj.allowMultipleSelections = Aj, Yj.tabSize = mU.define({
      combine: UU => UU.length ? UU[0] : 4
    }), Yj.lineSeparator = lj, Yj.readOnly = zj, Yj.phrases = mU.define({
      compare(UU, jU) {
        let eU = Object.keys(UU),
          nU = Object.keys(jU);
        return eU.length == nU.length && eU.every((eU => UU[eU] == jU[eU]))
      }
    }), Yj.languageData = uj, Yj.changeFilter = Jj, Yj.transactionFilter = Wj, Yj.transactionExtender = aj, pj.reconfigure = Dj.define();
    class Gj {
      eq(UU) {
        return this == UU
      }
      range(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU;
        return Vj.create(UU, jU, this)
      }
    }

    function hj(UU, jU) {
      return UU == jU || UU.constructor == jU.constructor && UU.eq(jU)
    }
    Gj.prototype.startSide = Gj.prototype.endSide = 0, Gj.prototype.point = !1, Gj.prototype.mapMode = BU.TrackDel;
    class Vj {
      constructor(UU, jU, eU) {
        this.from = UU, this.to = jU, this.value = eU
      }
      static create(UU, jU, eU) {
        return new Vj(UU, jU, eU)
      }
    }

    function yj(UU, jU) {
      return UU.from - jU.from || UU.value.startSide - jU.value.startSide
    }
    class ij {
      constructor(UU, jU, eU, nU) {
        this.from = UU, this.to = jU, this.value = eU, this.ReU = nU
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(UU, jU, eU) {
        let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          FU = eU ? this.to : this.from;
        for (let OU = nU, pU = FU.length;;) {
          if (OU == pU) return OU;
          let nU = OU + pU >> 1,
            KU = FU[nU] - UU || (eU ? this.value[nU].endSide : this.value[nU].startSide) - jU;
          if (nU == OU) return KU >= 0 ? OU : pU;
          KU >= 0 ? pU = nU : OU = nU + 1
        }
      }
      between(UU, jU, eU, nU) {
        for (let FU = this.findIndex(jU, -1e9, !0), OU = this.findIndex(eU, 1e9, !1, FU); FU < OU; FU++)
          if (!1 === nU(this.from[FU] + UU, this.to[FU] + UU, this.value[FU])) return !1
      }
      map(UU, jU) {
        let eU = [],
          nU = [],
          FU = [],
          OU = -1,
          pU = -1;
        for (let KU = 0; KU < this.value.length; KU++) {
          let TU, wU, qU = this.value[KU],
            uU = this.from[KU] + UU,
            AU = this.to[KU] + UU;
          if (uU == AU) {
            let UU = jU.mapPos(uU, qU.startSide, qU.mapMode);
            if (null == UU) continue;
            if (TU = wU = UU, qU.startSide != qU.endSide && (wU = jU.mapPos(uU, qU.endSide), wU < TU)) continue
          } else if (TU = jU.mapPos(uU, qU.startSide), wU = jU.mapPos(AU, qU.endSide), TU > wU || TU == wU && qU.startSide > 0 && qU.endSide <= 0) continue;
          (wU - TU || qU.endSide - qU.startSide) < 0 || (OU < 0 && (OU = TU), qU.point && (pU = Math.max(pU, wU - TU)), eU.push(qU), nU.push(TU - OU), FU.push(wU - OU))
        }
        return {
          mapped: eU.length ? new ij(nU, FU, eU, pU) : null,
          pos: OU
        }
      }
    }
    class gj {
      constructor(UU, jU, eU, nU) {
        this.chunkPos = UU, this.chunk = jU, this.nextLayer = eU, this.ReU = nU
      }
      static create(UU, jU, eU, nU) {
        return new gj(UU, jU, eU, nU)
      }
      get length() {
        let UU = this.chunk.length - 1;
        return UU < 0 ? 0 : Math.max(this.chunkEnd(UU), this.nextLayer.length)
      }
      get size() {
        if (this.isEmpty) return 0;
        let UU = this.nextLayer.size;
        for (let jU of this.chunk) UU += jU.value.length;
        return UU
      }
      chunkEnd(UU) {
        return this.chunkPos[UU] + this.chunk[UU].length
      }
      update(UU) {
        let {
          add: jU = [],
          sort: eU = !1,
          filterFrom: nU = 0,
          filterTo: FU = this.length
        } = UU, OU = UU.filter;
        if (0 == jU.length && !OU) return this;
        if (eU && (jU = jU.slice().sort(yj)), this.isEmpty) return jU.length ? gj.of(jU) : this;
        let pU = new mj(this, null, -1).goto(0),
          KU = 0,
          TU = [],
          wU = new Qj;
        for (; pU.value || KU < jU.length;)
          if (KU < jU.length && (pU.from - jU[KU].from || pU.startSide - jU[KU].value.startSide) >= 0) {
            let UU = jU[KU++];
            wU.addInner(UU.from, UU.to, UU.value) || TU.push(UU)
          } else 1 == pU.rangeIndex && pU.chunkIndex < this.chunk.length && (KU == jU.length || this.chunkEnd(pU.chunkIndex) < jU[KU].from) && (!OU || nU > this.chunkEnd(pU.chunkIndex) || FU < this.chunkPos[pU.chunkIndex]) && wU.addChunk(this.chunkPos[pU.chunkIndex], this.chunk[pU.chunkIndex]) ? pU.nextChunk() : ((!OU || nU > pU.to || FU < pU.from || OU(pU.from, pU.to, pU.value)) && (wU.addInner(pU.from, pU.to, pU.value) || TU.push(Vj.create(pU.from, pU.to, pU.value))), pU.next());
        return wU.finishInner(this.nextLayer.isEmpty && !TU.length ? gj.empty : this.nextLayer.update({
          add: TU,
          filter: OU,
          filterFrom: nU,
          filterTo: FU
        }))
      }
      map(UU) {
        if (UU.empty || this.isEmpty) return this;
        let jU = [],
          eU = [],
          nU = -1;
        for (let OU = 0; OU < this.chunk.length; OU++) {
          let FU = this.chunkPos[OU],
            pU = this.chunk[OU],
            KU = UU.touchesRange(FU, FU + pU.length);
          if (!1 === KU) nU = Math.max(nU, pU.ReU), jU.push(pU), eU.push(UU.mapPos(FU));
          else if (!0 === KU) {
            let {
              mapped: OU,
              pos: KU
            } = pU.map(FU, UU);
            OU && (nU = Math.max(nU, OU.ReU), jU.push(OU), eU.push(KU))
          }
        }
        let FU = this.nextLayer.map(UU);
        return 0 == jU.length ? FU : new gj(eU, jU, FU || gj.empty, nU)
      }
      between(UU, jU, eU) {
        if (!this.isEmpty) {
          for (let nU = 0; nU < this.chunk.length; nU++) {
            let FU = this.chunkPos[nU],
              OU = this.chunk[nU];
            if (jU >= FU && UU <= FU + OU.length && !1 === OU.between(FU, UU - FU, jU - FU, eU)) return
          }
          this.nextLayer.between(UU, jU, eU)
        }
      }
      iter() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return kj.from([this]).goto(UU)
      }
      get isEmpty() {
        return this.nextLayer == this
      }
      static iter(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return kj.from(UU).goto(jU)
      }
      static compare(UU, jU, eU, nU) {
        let FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          OU = UU.filter((UU => UU.ReU > 0 || !UU.isEmpty && UU.ReU >= FU)),
          pU = jU.filter((UU => UU.ReU > 0 || !UU.isEmpty && UU.ReU >= FU)),
          KU = Cj(OU, pU, eU),
          TU = new bj(OU, KU, FU),
          wU = new bj(pU, KU, FU);
        eU.iterGaps(((UU, jU, eU) => Mj(TU, UU, wU, jU, eU, nU))), eU.empty && 0 == eU.length && Mj(TU, 0, wU, 0, 0, nU)
      }
      static eq(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          nU = arguments.length > 3 ? arguments[3] : void 0;
        null == nU && (nU = 999999999);
        let FU = UU.filter((UU => !UU.isEmpty && jU.indexOf(UU) < 0)),
          OU = jU.filter((jU => !jU.isEmpty && UU.indexOf(jU) < 0));
        if (FU.length != OU.length) return !1;
        if (!FU.length) return !0;
        let pU = Cj(FU, OU),
          KU = new bj(FU, pU, 0).goto(eU),
          TU = new bj(OU, pU, 0).goto(eU);
        for (;;) {
          if (KU.to != TU.to || !xj(KU.active, TU.active) || KU.point && (!TU.point || !hj(KU.point, TU.point))) return !1;
          if (KU.to > nU) return !0;
          KU.next(), TU.next()
        }
      }
      static spans(UU, jU, eU, nU) {
        let FU = new bj(UU, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(jU),
          OU = jU,
          pU = FU.openStart;
        for (;;) {
          let UU = Math.min(FU.to, eU);
          if (FU.point) {
            let eU = FU.activeForPoint(FU.to),
              KU = FU.pointFrom < jU ? eU.length + 1 : FU.point.startSide < 0 ? eU.length : Math.min(eU.length, pU);
            nU.point(OU, UU, FU.point, eU, KU, FU.pointRank), pU = Math.min(FU.openEnd(UU), eU.length)
          } else UU > OU && (nU.span(OU, UU, FU.active, pU), pU = FU.openEnd(UU));
          if (FU.to > eU) return pU + (FU.point && FU.to > eU ? 1 : 0);
          OU = FU.to, FU.next()
        }
      }
      static of (UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eU = new Qj;
        for (let nU of UU instanceof Vj ? [UU] : jU ? function(UU) {
            if (UU.length > 1)
              for (let jU = UU[0], eU = 1; eU < UU.length; eU++) {
                let nU = UU[eU];
                if (yj(jU, nU) > 0) return UU.slice().sort(yj);
                jU = nU
              }
            return UU
          }(UU) : UU) eU.add(nU.from, nU.to, nU.value);
        return eU.finish()
      }
      static join(UU) {
        if (!UU.length) return gj.empty;
        let jU = UU[UU.length - 1];
        for (let eU = UU.length - 2; eU >= 0; eU--)
          for (let nU = UU[eU]; nU != gj.empty; nU = nU.nextLayer) jU = new gj(nU.chunkPos, nU.chunk, jU, Math.max(nU.ReU, jU.ReU));
        return jU
      }
    }
    gj.empty = new gj([], [], null, -1), gj.empty.nextLayer = gj.empty;
    class Qj {
      finishChunk(UU) {
        this.chunks.push(new ij(this.from, this.to, this.value, this.ReU)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.ReU), this.ReU = -1, UU && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.ReU = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(UU, jU, eU) {
        this.addInner(UU, jU, eU) || (this.nextLayer || (this.nextLayer = new Qj)).add(UU, jU, eU)
      }
      addInner(UU, jU, eU) {
        let nU = UU - this.lastTo || eU.startSide - this.last.endSide;
        if (nU <= 0 && (UU - this.lastFrom || eU.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(nU < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = UU), this.from.push(UU - this.chunkStart), this.to.push(jU - this.chunkStart), this.last = eU, this.lastFrom = UU, this.lastTo = jU, this.value.push(eU), eU.point && (this.ReU = Math.max(this.ReU, jU - UU)), !0)
      }
      addChunk(UU, jU) {
        if ((UU - this.lastTo || jU.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, jU.ReU), this.chunks.push(jU), this.chunkPos.push(UU);
        let eU = jU.value.length - 1;
        return this.last = jU.value[eU], this.lastFrom = jU.from[eU] + UU, this.lastTo = jU.to[eU] + UU, !0
      }
      finish() {
        return this.finishInner(gj.empty)
      }
      finishInner(UU) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return UU;
        let jU = gj.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(UU) : UU, this.setMaxPoint);
        return this.from = null, jU
      }
    }

    function Cj(UU, jU, eU) {
      let nU = new Map;
      for (let OU of UU)
        for (let UU = 0; UU < OU.chunk.length; UU++) OU.chunk[UU].ReU <= 0 && nU.set(OU.chunk[UU], OU.chunkPos[UU]);
      let FU = new Set;
      for (let OU of jU)
        for (let UU = 0; UU < OU.chunk.length; UU++) {
          let jU = nU.get(OU.chunk[UU]);
          null == jU || (eU ? eU.mapPos(jU) : jU) != OU.chunkPos[UU] || (null === eU || void 0 === eU ? void 0 : eU.touchesRange(jU, jU + OU.chunk[UU].length)) || FU.add(OU.chunk[UU])
        }
      return FU
    }
    class mj {
      constructor(UU, jU, eU) {
        let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = UU, this.skip = jU, this.LeU = eU, this.rank = nU
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(UU, jU, !1), this
      }
      gotoInner(UU, jU, eU) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let jU = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(jU) || this.layer.chunkEnd(this.chunkIndex) < UU || jU.ReU < this.LeU)) break;
          this.chunkIndex++, eU = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let nU = this.layer.chunk[this.chunkIndex].findIndex(UU - this.layer.chunkPos[this.chunkIndex], jU, !0);
          (!eU || this.rangeIndex < nU) && this.setRangeIndex(nU)
        }
        this.next()
      }
      forward(UU, jU) {
        (this.to - UU || this.endSide - jU) < 0 && this.gotoInner(UU, jU, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let UU = this.layer.chunkPos[this.chunkIndex],
              jU = this.layer.chunk[this.chunkIndex],
              eU = UU + jU.from[this.rangeIndex];
            if (this.from = eU, this.to = UU + jU.to[this.rangeIndex], this.value = jU.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.LeU < 0 || this.value.point && this.to - this.from >= this.LeU) break
          }
        }
      }
      setRangeIndex(UU) {
        if (UU == this.layer.chunk[this.chunkIndex].value.length) {
          if (this.chunkIndex++, this.skip)
            for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
          this.rangeIndex = 0
        } else this.rangeIndex = UU
      }
      nextChunk() {
        this.chunkIndex++, this.rangeIndex = 0, this.next()
      }
      compare(UU) {
        return this.from - UU.from || this.startSide - UU.startSide || this.rank - UU.rank || this.to - UU.to || this.endSide - UU.endSide
      }
    }
    class kj {
      constructor(UU) {
        this.heap = UU
      }
      static from(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          nU = [];
        for (let FU = 0; FU < UU.length; FU++)
          for (let OU = UU[FU]; !OU.isEmpty; OU = OU.nextLayer) OU.ReU >= eU && nU.push(new mj(OU, jU, eU, FU));
        return 1 == nU.length ? nU[0] : new kj(nU)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let eU of this.heap) eU.goto(UU, jU);
        for (let eU = this.heap.length >> 1; eU >= 0; eU--) sj(this.heap, eU);
        return this.next(), this
      }
      forward(UU, jU) {
        for (let eU of this.heap) eU.forward(UU, jU);
        for (let eU = this.heap.length >> 1; eU >= 0; eU--) sj(this.heap, eU);
        (this.to - UU || this.value.endSide - jU) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let UU = this.heap[0];
          this.from = UU.from, this.to = UU.to, this.value = UU.value, this.rank = UU.rank, UU.value && UU.next(), sj(this.heap, 0)
        }
      }
    }

    function sj(UU, jU) {
      for (let eU = UU[jU];;) {
        let nU = 1 + (jU << 1);
        if (nU >= UU.length) break;
        let FU = UU[nU];
        if (nU + 1 < UU.length && FU.compare(UU[nU + 1]) >= 0 && (FU = UU[nU + 1], nU++), eU.compare(FU) < 0) break;
        UU[nU] = eU, UU[jU] = FU, jU = nU
      }
    }
    class bj {
      constructor(UU, jU, eU) {
        this.LeU = eU, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = kj.from(UU, jU, eU)
      }
      goto(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(UU, jU), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = UU, this.endSide = jU, this.openStart = -1, this.next(), this
      }
      forward(UU, jU) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - UU || this.active[this.minActive].endSide - jU) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(UU, jU)
      }
      removeActive(UU) {
        vj(this.active, UU), vj(this.activeTo, UU), vj(this.activeRank, UU), this.minActive = dj(this.active, this.activeTo)
      }
      addActive(UU) {
        let jU = 0,
          {
            value: eU,
            to: nU,
            rank: FU
          } = this.cursor;
        for (; jU < this.activeRank.length && (FU - this.activeRank[jU] || nU - this.activeTo[jU]) > 0;) jU++;
        Pj(this.active, jU, eU), Pj(this.activeTo, jU, nU), Pj(this.activeRank, jU, FU), UU && Pj(UU, jU, this.cursor.from), this.minActive = dj(this.active, this.activeTo)
      }
      next() {
        let UU = this.to,
          jU = this.point;
        this.point = null;
        let eU = this.openStart < 0 ? [] : null;
        for (;;) {
          let nU = this.minActive;
          if (nU > -1 && (this.activeTo[nU] - this.cursor.from || this.active[nU].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[nU] > UU) {
              this.to = this.activeTo[nU], this.endSide = this.active[nU].endSide;
              break
            }
            this.removeActive(nU), eU && vj(eU, nU)
          } else {
            if (!this.cursor.value) {
              this.to = this.endSide = 1e9;
              break
            }
            if (this.cursor.from > UU) {
              this.to = this.cursor.from, this.endSide = this.cursor.startSide;
              break
            } {
              let UU = this.cursor.value;
              if (UU.point) {
                if (!(jU && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = UU, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = UU.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(eU), this.cursor.next()
            }
          }
        }
        if (eU) {
          this.openStart = 0;
          for (let jU = eU.length - 1; jU >= 0 && eU[jU] < UU; jU--) this.openStart++
        }
      }
      activeForPoint(UU) {
        if (!this.active.length) return this.active;
        let jU = [];
        for (let eU = this.active.length - 1; eU >= 0 && !(this.activeRank[eU] < this.pointRank); eU--)(this.activeTo[eU] > UU || this.activeTo[eU] == UU && this.active[eU].endSide >= this.point.endSide) && jU.push(this.active[eU]);
        return jU.reverse()
      }
      openEnd(UU) {
        let jU = 0;
        for (let eU = this.activeTo.length - 1; eU >= 0 && this.activeTo[eU] > UU; eU--) jU++;
        return jU
      }
    }

    function Mj(UU, jU, eU, nU, FU, OU) {
      UU.goto(jU), eU.goto(nU);
      let pU = nU + FU,
        KU = nU,
        TU = nU - jU,
        wU = !!OU.boundChange;
      for (let qU = !1;;) {
        let jU = UU.to + TU - eU.to,
          nU = jU || UU.endSide - eU.endSide,
          FU = nU < 0 ? UU.to + TU : eU.to,
          uU = Math.min(FU, pU);
        if (UU.point || eU.point ? (UU.point && eU.point && hj(UU.point, eU.point) && xj(UU.activeForPoint(UU.to), eU.activeForPoint(eU.to)) || OU.comparePoint(KU, uU, UU.point, eU.point), qU = !1) : (qU && OU.boundChange(KU), uU > KU && !xj(UU.active, eU.active) && OU.compareRange(KU, uU, UU.active, eU.active), wU && uU < pU && (jU || UU.openEnd(FU) != eU.openEnd(FU)) && (qU = !0)), FU > pU) break;
        KU = FU, nU <= 0 && UU.next(), nU >= 0 && eU.next()
      }
    }

    function xj(UU, jU) {
      if (UU.length != jU.length) return !1;
      for (let eU = 0; eU < UU.length; eU++)
        if (UU[eU] != jU[eU] && !hj(UU[eU], jU[eU])) return !1;
      return !0
    }

    function vj(UU, jU) {
      for (let eU = jU, nU = UU.length - 1; eU < nU; eU++) UU[eU] = UU[eU + 1];
      UU.pop()
    }

    function Pj(UU, jU, eU) {
      for (let nU = UU.length - 1; nU >= jU; nU--) UU[nU + 1] = UU[nU];
      UU[jU] = eU
    }

    function dj(UU, jU) {
      let eU = -1,
        nU = 1e9;
      for (let FU = 0; FU < jU.length; FU++)(jU[FU] - nU || UU[FU].endSide - UU[eU].endSide) < 0 && (eU = FU, nU = jU[FU]);
      return eU
    }

    function Ue(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : UU.length,
        nU = 0;
      for (let FU = 0; FU < eU && FU < UU.length;) 9 == UU.charCodeAt(FU) ? (nU += jU - nU % jU, FU++) : (nU++, FU = cU(UU, FU));
      return nU
    }

    function je(UU, jU, eU, nU) {
      for (let FU = 0, OU = 0;;) {
        if (OU >= jU) return FU;
        if (FU == UU.length) break;
        OU += 9 == UU.charCodeAt(FU) ? eU - OU % eU : 1, FU = cU(UU, FU)
      }
      return !0 === nU ? -1 : UU.length
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);