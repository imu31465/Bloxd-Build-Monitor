export const id = 648;
export const ids = [648];
export const modules = {
  56245: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => qu,
      e: () => SU,
      ChangeSet: () => ZU,
      h: () => zu,
      l: () => XU,
      p: () => ju,
      q: () => lU,
      u: () => JU,
      x: () => au,
      E: () => Xu,
      B: () => Ru,
      F: () => ru,
      J: () => iu,
      M: () => VU,
      Q: () => LU,
      T: () => su,
      U: () => EU,
      V: () => cU,
      Y: () => Qu,
      Z: () => UF,
      bb: () => hU,
      db: () => uF,
      eb: () => yU
    });
    let tU = [],
      aU = [];

    function gU(UU) {
      if (UU < 768) return !1;
      for (let uU = 0, FU = tU.length;;) {
        let gU = uU + FU >> 1;
        if (UU < tU[gU]) FU = gU;
        else {
          if (!(UU >= aU[gU])) return !0;
          uU = gU + 1
        }
        if (uU == FU) return !1
      }
    }

    function pU(UU) {
      return UU >= 127462 && UU <= 127487
    }(() => {
      let UU = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((UU => UU ? parseInt(UU, 36) : 1));
      for (let uU = 0, FU = 0; uU < UU.length; uU++)(uU % 2 ? aU : tU).push(FU += UU[uU])
    })();
    const nU = 8205;

    function NU(UU, uU) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? dU : AU)(UU, uU, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function dU(UU, uU, FU) {
      if (uU == UU.length) return uU;
      uU && WU(UU.charCodeAt(uU)) && KU(UU.charCodeAt(uU - 1)) && uU--;
      let tU = oU(UU, uU);
      for (uU += xU(tU); uU < UU.length;) {
        let aU = oU(UU, uU);
        if (tU == nU || aU == nU || FU && gU(aU)) uU += xU(aU), tU = aU;
        else {
          if (!pU(aU)) break;
          {
            let FU = 0,
              tU = uU - 2;
            for (; tU >= 0 && pU(oU(UU, tU));) FU++, tU -= 2;
            if (FU % 2 == 0) break;
            uU += 2
          }
        }
      }
      return uU
    }

    function AU(UU, uU, FU) {
      for (; uU > 0;) {
        let tU = dU(UU, uU - 2, FU);
        if (tU < uU) return tU;
        uU--
      }
      return 0
    }

    function oU(UU, uU) {
      let FU = UU.charCodeAt(uU);
      if (!KU(FU) || uU + 1 == UU.length) return FU;
      let tU = UU.charCodeAt(uU + 1);
      return WU(tU) ? tU - 56320 + (FU - 55296 << 10) + 65536 : FU
    }

    function WU(UU) {
      return UU >= 56320 && UU < 57344
    }

    function KU(UU) {
      return UU >= 55296 && UU < 56320
    }

    function xU(UU) {
      return UU < 65536 ? 1 : 2
    }
    class LU {
      lineAt(UU) {
        if (UU < 0 || UU > this.length) throw new RangeError(`Invalid position ${UU} in document of length ${this.length}`);
        return this.lineInner(UU, !1, 1, 0)
      }
      line(UU) {
        if (UU < 1 || UU > this.lines) throw new RangeError(`Invalid line number ${UU} in ${this.lines}-line document`);
        return this.lineInner(UU, !0, 1, 0)
      }
      replace(UU, uU, FU) {
        [UU, uU] = PU(this, UU, uU);
        let tU = [];
        return this.decompose(0, UU, tU, 2), FU.length && FU.decompose(0, FU.length, tU, 3), this.decompose(uU, this.length, tU, 1), bU.from(tU, this.length - (uU - UU) + FU.length)
      }
      append(UU) {
        return this.replace(this.length, this.length, UU)
      }
      slice(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [UU, uU] = PU(this, UU, uU);
        let FU = [];
        return this.decompose(UU, uU, FU, 0), bU.from(FU, uU - UU)
      }
      eq(UU) {
        if (UU == this) return !0;
        if (UU.length != this.length || UU.lines != this.lines) return !1;
        let uU = this.scanIdentical(UU, 1),
          FU = this.length - this.scanIdentical(UU, -1),
          tU = new vU(this),
          aU = new vU(UU);
        for (let gU = uU, pU = uU;;) {
          if (tU.next(gU), aU.next(gU), gU = 0, tU.lineBreak != aU.lineBreak || tU.done != aU.done || tU.value != aU.value) return !1;
          if (pU += tU.value.length, tU.done || pU >= FU) return !0
        }
      }
      iter() {
        return new vU(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new iU(this, UU, uU)
      }
      iterLines(UU, uU) {
        let FU;
        if (null == UU) FU = this.iter();
        else {
          null == uU && (uU = this.lines + 1);
          let tU = this.line(UU).from;
          FU = this.iterRange(tU, Math.max(tU, uU == this.lines + 1 ? this.length : uU <= 1 ? 0 : this.line(uU - 1).to))
        }
        return new sU(FU)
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
        return 1 != UU.length || UU[0] ? UU.length <= 32 ? new eU(UU) : bU.from(eU.split(UU, [])) : LU.empty
      }
    }
    class eU extends LU {
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(UU) {
          let uU = -1;
          for (let FU of UU) uU += FU.length + 1;
          return uU
        }(UU);
        super(), this.text = UU, this.length = uU
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(UU, uU, FU, tU) {
        for (let aU = 0;; aU++) {
          let gU = this.text[aU],
            pU = tU + gU.length;
          if ((uU ? FU : pU) >= UU) return new GU(tU, pU, FU, gU);
          tU = pU + 1, FU++
        }
      }
      decompose(UU, uU, FU, tU) {
        let aU = UU <= 0 && uU >= this.length ? this : new eU(CU(this.text, UU, uU), Math.min(uU, this.length) - Math.max(0, UU));
        if (1 & tU) {
          let UU = FU.pop(),
            uU = qU(aU.text, UU.text.slice(), 0, aU.length);
          if (uU.length <= 32) FU.push(new eU(uU, UU.length + aU.length));
          else {
            let UU = uU.length >> 1;
            FU.push(new eU(uU.slice(0, UU)), new eU(uU.slice(UU)))
          }
        } else FU.push(aU)
      }
      replace(UU, uU, FU) {
        if (!(FU instanceof eU)) return super.replace(UU, uU, FU);
        [UU, uU] = PU(this, UU, uU);
        let tU = qU(this.text, qU(FU.text, CU(this.text, 0, UU)), uU),
          aU = this.length + FU.length - (uU - UU);
        return tU.length <= 32 ? new eU(tU, aU) : bU.from(eU.split(tU, []), aU)
      }
      sliceString(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [UU, uU] = PU(this, UU, uU);
        let tU = "";
        for (let aU = 0, gU = 0; aU <= uU && gU < this.text.length; gU++) {
          let pU = this.text[gU],
            nU = aU + pU.length;
          aU > UU && gU && (tU += FU), UU < nU && uU > aU && (tU += pU.slice(Math.max(0, UU - aU), uU - aU)), aU = nU + 1
        }
        return tU
      }
      flatten(UU) {
        for (let uU of this.text) UU.push(uU)
      }
      scanIdentical() {
        return 0
      }
      static split(UU, uU) {
        let FU = [],
          tU = -1;
        for (let aU of UU) FU.push(aU), tU += aU.length + 1, 32 == FU.length && (uU.push(new eU(FU, tU)), FU = [], tU = -1);
        return tU > -1 && uU.push(new eU(FU, tU)), uU
      }
    }
    class bU extends LU {
      constructor(UU, uU) {
        super(), this.children = UU, this.length = uU, this.lines = 0;
        for (let FU of UU) this.lines += FU.lines
      }
      lineInner(UU, uU, FU, tU) {
        for (let aU = 0;; aU++) {
          let gU = this.children[aU],
            pU = tU + gU.length,
            nU = FU + gU.lines - 1;
          if ((uU ? nU : pU) >= UU) return gU.lineInner(UU, uU, FU, tU);
          tU = pU + 1, FU = nU + 1
        }
      }
      decompose(UU, uU, FU, tU) {
        for (let aU = 0, gU = 0; gU <= uU && aU < this.children.length; aU++) {
          let pU = this.children[aU],
            nU = gU + pU.length;
          if (UU <= nU && uU >= gU) {
            let aU = tU & ((gU <= UU ? 1 : 0) | (nU >= uU ? 2 : 0));
            gU >= UU && nU <= uU && !aU ? FU.push(pU) : pU.decompose(UU - gU, uU - gU, FU, aU)
          }
          gU = nU + 1
        }
      }
      replace(UU, uU, FU) {
        if ([UU, uU] = PU(this, UU, uU), FU.lines < this.lines)
          for (let tU = 0, aU = 0; tU < this.children.length; tU++) {
            let gU = this.children[tU],
              pU = aU + gU.length;
            if (UU >= aU && uU <= pU) {
              let nU = gU.replace(UU - aU, uU - aU, FU),
                NU = this.lines - gU.lines + nU.lines;
              if (nU.lines < NU >> 4 && nU.lines > NU >> 6) {
                let aU = this.children.slice();
                return aU[tU] = nU, new bU(aU, this.length - (uU - UU) + FU.length)
              }
              return super.replace(aU, pU, nU)
            }
            aU = pU + 1
          }
        return super.replace(UU, uU, FU)
      }
      sliceString(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [UU, uU] = PU(this, UU, uU);
        let tU = "";
        for (let aU = 0, gU = 0; aU < this.children.length && gU <= uU; aU++) {
          let pU = this.children[aU],
            nU = gU + pU.length;
          gU > UU && aU && (tU += FU), UU < nU && uU > gU && (tU += pU.sliceString(UU - gU, uU - gU, FU)), gU = nU + 1
        }
        return tU
      }
      flatten(UU) {
        for (let uU of this.children) uU.flatten(UU)
      }
      scanIdentical(UU, uU) {
        if (!(UU instanceof bU)) return 0;
        let FU = 0,
          [tU, aU, gU, pU] = uU > 0 ? [0, 0, this.children.length, UU.children.length] : [this.children.length - 1, UU.children.length - 1, -1, -1];
        for (;; tU += uU, aU += uU) {
          if (tU == gU || aU == pU) return FU;
          let nU = this.children[tU],
            NU = UU.children[aU];
          if (nU != NU) return FU + nU.scanIdentical(NU, uU);
          FU += nU.length + 1
        }
      }
      static from(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU.reduce(((UU, uU) => UU + uU.length + 1), -1),
          FU = 0;
        for (let WU of UU) FU += WU.lines;
        if (FU < 32) {
          let FU = [];
          for (let uU of UU) uU.flatten(FU);
          return new eU(FU, uU)
        }
        let tU = Math.max(32, FU >> 5),
          aU = tU << 1,
          gU = tU >> 1,
          pU = [],
          nU = 0,
          NU = -1,
          dU = [];

        function AU(UU) {
          let uU;
          if (UU.lines > aU && UU instanceof bU)
            for (let FU of UU.children) AU(FU);
          else UU.lines > gU && (nU > gU || !nU) ? (oU(), pU.push(UU)) : UU instanceof eU && nU && (uU = dU[dU.length - 1]) instanceof eU && UU.lines + uU.lines <= 32 ? (nU += UU.lines, NU += UU.length + 1, dU[dU.length - 1] = new eU(uU.text.concat(UU.text), uU.length + 1 + UU.length)) : (nU + UU.lines > tU && oU(), nU += UU.lines, NU += UU.length + 1, dU.push(UU))
        }

        function oU() {
          0 != nU && (pU.push(1 == dU.length ? dU[0] : bU.from(dU, NU)), NU = -1, nU = dU.length = 0)
        }
        for (let WU of UU) AU(WU);
        return oU(), 1 == pU.length ? pU[0] : new bU(pU, uU)
      }
    }

    function qU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let aU = 0, gU = 0, pU = !0; gU < UU.length && aU <= tU; gU++) {
        let nU = UU[gU],
          NU = aU + nU.length;
        NU >= FU && (NU > tU && (nU = nU.slice(0, tU - aU)), aU < FU && (nU = nU.slice(FU - aU)), pU ? (uU[uU.length - 1] += nU, pU = !1) : uU.push(nU)), aU = NU + 1
      }
      return uU
    }

    function CU(UU, uU, FU) {
      return qU(UU, [""], uU, FU)
    }
    LU.empty = new eU([""], 0);
    class vU {
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = uU, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [UU], this.offsets = [uU > 0 ? 1 : (UU instanceof eU ? UU.text.length : UU.children.length) << 1]
      }
      nextInner(UU, uU) {
        for (this.done = this.lineBreak = !1;;) {
          let FU = this.nodes.length - 1,
            tU = this.nodes[FU],
            aU = this.offsets[FU],
            gU = aU >> 1,
            pU = tU instanceof eU ? tU.text.length : tU.children.length;
          if (gU == (uU > 0 ? pU : 0)) {
            if (0 == FU) return this.done = !0, this.value = "", this;
            uU > 0 && this.offsets[FU - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & aU) == (uU > 0 ? 0 : 1)) {
            if (this.offsets[FU] += uU, 0 == UU) return this.lineBreak = !0, this.value = "\n", this;
            UU--
          } else if (tU instanceof eU) {
            let aU = tU.text[gU + (uU < 0 ? -1 : 0)];
            if (this.offsets[FU] += uU, aU.length > Math.max(0, UU)) return this.value = 0 == UU ? aU : uU > 0 ? aU.slice(UU) : aU.slice(0, aU.length - UU), this;
            UU -= aU.length
          } else {
            let aU = tU.children[gU + (uU < 0 ? -1 : 0)];
            UU > aU.length ? (UU -= aU.length, this.offsets[FU] += uU) : (uU < 0 && this.offsets[FU]--, this.nodes.push(aU), this.offsets.push(uU > 0 ? 1 : (aU instanceof eU ? aU.text.length : aU.children.length) << 1))
          }
        }
      }
      next() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return UU < 0 && (this.nextInner(-UU, -this.dir), UU = this.value.length), this.nextInner(UU, this.dir)
      }
    }
    class iU {
      constructor(UU, uU, FU) {
        this.value = "", this.done = !1, this.cursor = new vU(UU, uU > FU ? -1 : 1), this.pos = uU > FU ? UU.length : 0, this.from = Math.min(uU, FU), this.to = Math.max(uU, FU)
      }
      nextInner(UU, uU) {
        if (uU < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        UU += Math.max(0, uU < 0 ? this.pos - this.to : this.from - this.pos);
        let FU = uU < 0 ? this.pos - this.from : this.to - this.pos;
        UU > FU && (UU = FU), FU -= UU;
        let {
          value: tU
        } = this.cursor.next(UU);
        return this.pos += (tU.length + UU) * uU, this.value = tU.length <= FU ? tU : uU < 0 ? tU.slice(tU.length - FU) : tU.slice(0, FU), this.done = !this.value, this
      }
      next() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return UU < 0 ? UU = Math.max(UU, this.from - this.pos) : UU > 0 && (UU = Math.min(UU, this.to - this.pos)), this.nextInner(UU, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class sU {
      constructor(UU) {
        this.inner = UU, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: uU,
            lineBreak: FU,
            value: tU
          } = this.inner.next(UU);
        return uU && this.afterBreak ? (this.value = "", this.afterBreak = !1) : uU ? (this.done = !0, this.value = "") : FU ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = tU, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (LU.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, vU.prototype[Symbol.iterator] = iU.prototype[Symbol.iterator] = sU.prototype[Symbol.iterator] = function() {
      return this
    });
    class GU {
      constructor(UU, uU, FU, tU) {
        this.from = UU, this.to = uU, this.number = FU, this.text = tU
      }
      get length() {
        return this.to - this.from
      }
    }

    function PU(UU, uU, FU) {
      return [uU = Math.max(0, Math.min(UU.length, uU)), Math.max(uU, Math.min(UU.length, FU))]
    }

    function hU(UU, uU) {
      return NU(UU, uU, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function EU(UU, uU) {
      let FU = UU.charCodeAt(uU);
      if (!((tU = FU) >= 55296 && tU < 56320) || uU + 1 == UU.length) return FU;
      var tU;
      let aU = UU.charCodeAt(uU + 1);
      return function(UU) {
        return UU >= 56320 && UU < 57344
      }(aU) ? aU - 56320 + (FU - 55296 << 10) + 65536 : FU
    }

    function yU(UU) {
      return UU <= 65535 ? String.fromCharCode(UU) : (UU -= 65536, String.fromCharCode(55296 + (UU >> 10), 56320 + (1023 & UU)))
    }

    function cU(UU) {
      return UU < 65536 ? 1 : 2
    }
    const zU = /\r\n?|\n/;
    var JU = function(UU) {
      return UU[UU.Simple = 0] = "Simple", UU[UU.TrackDel = 1] = "TrackDel", UU[UU.TrackBefore = 2] = "TrackBefore", UU[UU.TrackAfter = 3] = "TrackAfter", UU
    }(JU || (JU = {}));
    class SU {
      constructor(UU) {
        this.sections = UU
      }
      get length() {
        let UU = 0;
        for (let uU = 0; uU < this.sections.length; uU += 2) UU += this.sections[uU];
        return UU
      }
      get newLength() {
        let UU = 0;
        for (let uU = 0; uU < this.sections.length; uU += 2) {
          let FU = this.sections[uU + 1];
          UU += FU < 0 ? this.sections[uU] : FU
        }
        return UU
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(UU) {
        for (let uU = 0, FU = 0, tU = 0; uU < this.sections.length;) {
          let aU = this.sections[uU++],
            gU = this.sections[uU++];
          gU < 0 ? (UU(FU, tU, aU), tU += aU) : tU += gU, FU += aU
        }
      }
      iterChangedRanges(UU) {
        rU(this, UU, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let UU = [];
        for (let uU = 0; uU < this.sections.length;) {
          let FU = this.sections[uU++],
            tU = this.sections[uU++];
          tU < 0 ? UU.push(FU, tU) : UU.push(tU, FU)
        }
        return new SU(UU)
      }
      composeDesc(UU) {
        return this.empty ? UU : UU.empty ? this : kU(this, UU)
      }
      mapDesc(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return UU.empty ? this : IU(this, UU, uU)
      }
      mapPos(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : JU.Simple,
          tU = 0,
          aU = 0;
        for (let gU = 0; gU < this.sections.length;) {
          let pU = this.sections[gU++],
            nU = this.sections[gU++],
            NU = tU + pU;
          if (nU < 0) {
            if (NU > UU) return aU + (UU - tU);
            aU += pU
          } else {
            if (FU != JU.Simple && NU >= UU && (FU == JU.TrackDel && tU < UU && NU > UU || FU == JU.TrackBefore && tU < UU || FU == JU.TrackAfter && NU > UU)) return null;
            if (NU > UU || NU == UU && uU < 0 && !pU) return UU == tU || uU < 0 ? aU : aU + nU;
            aU += nU
          }
          tU = NU
        }
        if (UU > tU) throw new RangeError(`Position ${UU} is out of range for changeset of length ${tU}`);
        return aU
      }
      touchesRange(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU;
        for (let FU = 0, tU = 0; FU < this.sections.length && tU <= uU;) {
          let aU = tU + this.sections[FU++];
          if (this.sections[FU++] >= 0 && tU <= uU && aU >= UU) return !(tU < UU && aU > uU) || "cover";
          tU = aU
        }
        return !1
      }
      toString() {
        let UU = "";
        for (let uU = 0; uU < this.sections.length;) {
          let FU = this.sections[uU++],
            tU = this.sections[uU++];
          UU += (UU ? " " : "") + FU + (tU >= 0 ? ":" + tU : "")
        }
        return UU
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(UU) {
        if (!Array.isArray(UU) || UU.length % 2 || UU.some((UU => "number" != typeof UU))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new SU(UU)
      }
      static create(UU) {
        return new SU(UU)
      }
    }
    class ZU extends SU {
      constructor(UU, uU) {
        super(UU), this.inserted = uU
      }
      apply(UU) {
        if (this.length != UU.length) throw new RangeError("Applying change set to a document with the wrong length");
        return rU(this, ((uU, FU, tU, aU, gU) => UU = UU.replace(tU, tU + (FU - uU), gU)), !1), UU
      }
      mapDesc(UU) {
        return IU(this, UU, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(UU) {
        let uU = this.sections.slice(),
          FU = [];
        for (let tU = 0, aU = 0; tU < uU.length; tU += 2) {
          let gU = uU[tU],
            pU = uU[tU + 1];
          if (pU >= 0) {
            uU[tU] = pU, uU[tU + 1] = gU;
            let nU = tU >> 1;
            for (; FU.length < nU;) FU.push(LU.empty);
            FU.push(gU ? UU.slice(aU, aU + gU) : LU.empty)
          }
          aU += gU
        }
        return new ZU(uU, FU)
      }
      compose(UU) {
        return this.empty ? UU : UU.empty ? this : kU(this, UU, !0)
      }
      map(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return UU.empty ? this : IU(this, UU, uU, !0)
      }
      iterChanges(UU) {
        rU(this, UU, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return SU.create(this.sections)
      }
      filter(UU) {
        let uU = [],
          FU = [],
          tU = [],
          aU = new BU(this);
        UU: for (let gU = 0, pU = 0;;) {
          let nU = gU == UU.length ? 1e9 : UU[gU++];
          for (; pU < nU || pU == nU && 0 == aU.len;) {
            if (aU.done) break UU;
            let UU = Math.min(aU.len, nU - pU);
            jU(tU, UU, -1);
            let gU = -1 == aU.ins ? -1 : 0 == aU.off ? aU.ins : 0;
            jU(uU, UU, gU), gU > 0 && QU(FU, uU, aU.text), aU.forward(UU), pU += UU
          }
          let NU = UU[gU++];
          for (; pU < NU;) {
            if (aU.done) break UU;
            let UU = Math.min(aU.len, NU - pU);
            jU(uU, UU, -1), jU(tU, UU, -1 == aU.ins ? -1 : 0 == aU.off ? aU.ins : 0), aU.forward(UU), pU += UU
          }
        }
        return {
          changes: new ZU(uU, FU),
          filtered: SU.create(tU)
        }
      }
      toJSON() {
        let UU = [];
        for (let uU = 0; uU < this.sections.length; uU += 2) {
          let FU = this.sections[uU],
            tU = this.sections[uU + 1];
          tU < 0 ? UU.push(FU) : 0 == tU ? UU.push([FU]) : UU.push([FU].concat(this.inserted[uU >> 1].toJSON()))
        }
        return UU
      }
      static of (UU, uU, FU) {
        let tU = [],
          aU = [],
          gU = 0,
          pU = null;

        function nU() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !tU.length) return;
          gU < uU && jU(tU, uU - gU, -1);
          let UU = new ZU(tU, aU);
          pU = pU ? pU.compose(UU.map(pU)) : UU, tU = [], aU = [], gU = 0
        }
        return function UU(NU) {
          if (Array.isArray(NU))
            for (let uU of NU) UU(uU);
          else if (NU instanceof ZU) {
            if (NU.length != uU) throw new RangeError(`Mismatched change set length (got ${NU.length}, expected ${uU})`);
            nU(), pU = pU ? pU.compose(NU.map(pU)) : NU
          } else {
            let {
              from: UU,
              to: pU = UU,
              insert: dU
            } = NU;
            if (UU > pU || UU < 0 || pU > uU) throw new RangeError(`Invalid change range ${UU} to ${pU} (in doc of length ${uU})`);
            let AU = dU ? "string" == typeof dU ? LU.of(dU.split(FU || zU)) : dU : LU.empty,
              oU = AU.length;
            if (UU == pU && 0 == oU) return;
            UU < gU && nU(), UU > gU && jU(tU, UU - gU, -1), jU(tU, pU - UU, oU), QU(aU, tU, AU), gU = pU
          }
        }(UU), nU(!pU), pU
      }
      static empty(UU) {
        return new ZU(UU ? [UU, -1] : [], [])
      }
      static fromJSON(UU) {
        if (!Array.isArray(UU)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let uU = [],
          FU = [];
        for (let tU = 0; tU < UU.length; tU++) {
          let aU = UU[tU];
          if ("number" == typeof aU) uU.push(aU, -1);
          else {
            if (!Array.isArray(aU) || "number" != typeof aU[0] || aU.some(((UU, uU) => uU && "string" != typeof UU))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == aU.length) uU.push(aU[0], 0);
            else {
              for (; FU.length < tU;) FU.push(LU.empty);
              FU[tU] = LU.of(aU.slice(1)), uU.push(aU[0], FU[tU].length)
            }
          }
        }
        return new ZU(uU, FU)
      }
      static createSet(UU, uU) {
        return new ZU(UU, uU)
      }
    }

    function jU(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == uU && FU <= 0) return;
      let aU = UU.length - 2;
      aU >= 0 && FU <= 0 && FU == UU[aU + 1] ? UU[aU] += uU : aU >= 0 && 0 == uU && 0 == UU[aU] ? UU[aU + 1] += FU : tU ? (UU[aU] += uU, UU[aU + 1] += FU) : UU.push(uU, FU)
    }

    function QU(UU, uU, FU) {
      if (0 == FU.length) return;
      let tU = uU.length - 2 >> 1;
      if (tU < UU.length) UU[UU.length - 1] = UU[UU.length - 1].append(FU);
      else {
        for (; UU.length < tU;) UU.push(LU.empty);
        UU.push(FU)
      }
    }

    function rU(UU, uU, FU) {
      let tU = UU.inserted;
      for (let aU = 0, gU = 0, pU = 0; pU < UU.sections.length;) {
        let nU = UU.sections[pU++],
          NU = UU.sections[pU++];
        if (NU < 0) aU += nU, gU += nU;
        else {
          let dU = aU,
            AU = gU,
            oU = LU.empty;
          for (; dU += nU, AU += NU, NU && tU && (oU = oU.append(tU[pU - 2 >> 1])), !(FU || pU == UU.sections.length || UU.sections[pU + 1] < 0);) nU = UU.sections[pU++], NU = UU.sections[pU++];
          uU(aU, dU, gU, AU, oU), aU = dU, gU = AU
        }
      }
    }

    function IU(UU, uU, FU) {
      let tU = [],
        aU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        gU = new BU(UU),
        pU = new BU(uU),
        nU = 0;
      for (let NU = -1;;) {
        if (++nU > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (gU.done && pU.len || pU.done && gU.len) throw new Error("Mismatched change set lengths");
        if (-1 == gU.ins && -1 == pU.ins) {
          let UU = Math.min(gU.len, pU.len);
          jU(tU, UU, -1), gU.forward(UU), pU.forward(UU)
        } else if (pU.ins >= 0 && (gU.ins < 0 || NU == gU.i || 0 == gU.off && (pU.len < gU.len || pU.len == gU.len && !FU))) {
          let UU = pU.len;
          for (jU(tU, pU.ins, -1); UU;) {
            if (++nU > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let uU = Math.min(gU.len, UU);
            gU.ins >= 0 && NU < gU.i && gU.len <= uU && (jU(tU, 0, gU.ins), aU && QU(aU, tU, gU.text), NU = gU.i), gU.forward(uU), UU -= uU
          }
          pU.next()
        } else {
          if (!(gU.ins >= 0)) {
            if (gU.done && pU.done) return aU ? ZU.createSet(tU, aU) : SU.create(tU);
            throw new Error("Mismatched change set lengths")
          } {
            let UU = 0,
              uU = gU.len;
            for (; uU;) {
              if (++nU > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == pU.ins) {
                let FU = Math.min(uU, pU.len);
                UU += FU, uU -= FU, pU.forward(FU)
              } else {
                if (!(0 == pU.ins && pU.len < uU)) break;
                uU -= pU.len, pU.next()
              }
            }
            jU(tU, UU, NU < gU.i ? gU.ins : 0), aU && NU < gU.i && QU(aU, tU, gU.text), NU = gU.i, gU.forward(gU.len - uU)
          }
        }
      }
    }

    function kU(UU, uU) {
      let FU = [],
        tU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        aU = new BU(UU),
        gU = new BU(uU),
        pU = 0;
      for (let nU = !1;;) {
        if (++pU > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (aU.done && gU.done) return tU ? ZU.createSet(FU, tU) : SU.create(FU);
        if (0 == aU.ins) jU(FU, aU.len, 0, nU), aU.next();
        else if (0 != gU.len || gU.done) {
          if (aU.done || gU.done) throw new Error("Mismatched change set lengths");
          {
            let UU = Math.min(aU.len2, gU.len),
              uU = FU.length;
            if (-1 == aU.ins) {
              let uU = -1 == gU.ins ? -1 : gU.off ? 0 : gU.ins;
              jU(FU, UU, uU, nU), tU && uU && QU(tU, FU, gU.text)
            } else - 1 == gU.ins ? (jU(FU, aU.off ? 0 : aU.len, UU, nU), tU && QU(tU, FU, aU.textBit(UU))) : (jU(FU, aU.off ? 0 : aU.len, gU.off ? 0 : gU.ins, nU), tU && !gU.off && QU(tU, FU, gU.text));
            nU = (aU.ins > UU || gU.ins >= 0 && gU.len > UU) && (nU || FU.length > uU), aU.forward2(UU), gU.forward(UU)
          }
        } else jU(FU, 0, gU.ins, nU), tU && QU(tU, FU, gU.text), gU.next()
      }
    }
    class BU {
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
        } = this.set, uU = this.i - 2 >> 1;
        return uU >= UU.length ? LU.empty : UU[uU]
      }
      textBit(UU) {
        let {
          inserted: uU
        } = this.set, FU = this.i - 2 >> 1;
        return FU >= uU.length && !UU ? LU.empty : uU[FU].slice(this.off, null == UU ? void 0 : this.off + UU)
      }
      forward(UU) {
        UU == this.len ? this.next() : (this.len -= UU, this.off += UU)
      }
      forward2(UU) {
        -1 == this.ins ? this.forward(UU) : UU == this.ins ? this.next() : (this.ins -= UU, this.off += UU)
      }
    }
    class MU {
      constructor(UU, uU, FU) {
        this.from = UU, this.to = uU, this.flags = FU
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
        let uU, FU, tU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? uU = FU = UU.mapPos(this.from, tU) : (uU = UU.mapPos(this.from, 1), FU = UU.mapPos(this.to, -1)), uU == this.from && FU == this.to ? this : new MU(uU, FU, this.flags)
      }
      extend(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU,
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (UU <= this.anchor && uU >= this.anchor) return XU.range(UU, uU, void 0, void 0, FU);
        let tU = Math.abs(UU - this.anchor) > Math.abs(uU - this.anchor) ? UU : uU;
        return XU.range(this.anchor, tU, void 0, void 0, FU)
      }
      eq(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == UU.anchor && this.head == UU.head && this.goalColumn == UU.goalColumn && (!uU || !this.empty || this.assoc == UU.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(UU) {
        if (!UU || "number" != typeof UU.anchor || "number" != typeof UU.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return XU.range(UU.anchor, UU.head)
      }
      static create(UU, uU, FU) {
        return new MU(UU, uU, FU)
      }
    }
    class XU {
      constructor(UU, uU) {
        this.Ie = UU, this.mainIndex = uU
      }
      map(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return UU.empty ? this : XU.create(this.Ie.map((FU => FU.map(UU, uU))), this.mainIndex)
      }
      eq(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.Ie.length != UU.Ie.length || this.mainIndex != UU.mainIndex) return !1;
        for (let FU = 0; FU < this.Ie.length; FU++)
          if (!this.Ie[FU].eq(UU.Ie[FU], uU)) return !1;
        return !0
      }
      get main() {
        return this.Ie[this.mainIndex]
      }
      asSingle() {
        return 1 == this.Ie.length ? this : new XU([this.main], 0)
      }
      addRange(UU) {
        let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return XU.create([UU].concat(this.Ie), uU ? 0 : this.mainIndex + 1)
      }
      replaceRange(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          FU = this.Ie.slice();
        return FU[uU] = UU, XU.create(FU, this.mainIndex)
      }
      toJSON() {
        return {
          Ie: this.Ie.map((UU => UU.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(UU) {
        if (!UU || !Array.isArray(UU.Ie) || "number" != typeof UU.main || UU.main >= UU.Ie.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new XU(UU.Ie.map((UU => MU.fromJSON(UU))), UU.main)
      }
      static single(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU;
        return new XU([XU.range(UU, uU)], 0)
      }
      static create(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == UU.length) throw new RangeError("A selection needs at least one range");
        for (let FU = 0, tU = 0; tU < UU.length; tU++) {
          let aU = UU[tU];
          if (aU.empty ? aU.from <= FU : aU.from < FU) return XU.normalized(UU.slice(), uU);
          FU = aU.to
        }
        return new XU(UU, uU)
      }
      static cursor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FU = arguments.length > 2 ? arguments[2] : void 0,
          tU = arguments.length > 3 ? arguments[3] : void 0;
        return MU.create(UU, UU, (0 == uU ? 0 : uU < 0 ? 8 : 16) | (null == FU ? 7 : Math.min(6, FU)) | (null !== tU && void 0 !== tU ? tU : 16777215) << 6)
      }
      static range(UU, uU, FU, tU, aU) {
        let gU = (null !== FU && void 0 !== FU ? FU : 16777215) << 6 | (null == tU ? 7 : Math.min(6, tU));
        return aU || UU == uU || (aU = uU < UU ? 1 : -1), uU < UU ? MU.create(uU, UU, 48 | gU) : MU.create(UU, uU, (aU ? aU < 0 ? 8 : 16 : 0) | gU)
      }
      static normalized(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FU = UU[uU];
        UU.sort(((UU, uU) => UU.from - uU.from)), uU = UU.indexOf(FU);
        for (let tU = 1; tU < UU.length; tU++) {
          let FU = UU[tU],
            aU = UU[tU - 1];
          if (FU.empty ? FU.from <= aU.to : FU.from < aU.to) {
            let gU = aU.from,
              pU = Math.max(FU.to, aU.to);
            tU <= uU && uU--, UU.splice(--tU, 2, FU.anchor > FU.head ? XU.range(pU, gU) : XU.range(gU, pU))
          }
        }
        return new XU(UU, uU)
      }
    }

    function RU(UU, uU) {
      for (let FU of UU.Ie)
        if (FU.to > uU) throw new RangeError("Selection points outside of document")
    }
    let fU = 0;
    class lU {
      constructor(UU, uU, FU, tU, aU) {
        this.combine = UU, this.compareInput = uU, this.compare = FU, this.isStatic = tU, this.id = fU++, this.default = UU([]), this.extensions = "function" == typeof aU ? aU(this) : aU
      }
      get reader() {
        return this
      }
      static define() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new lU(UU.combine || (UU => UU), UU.compareInput || ((UU, uU) => UU === uU), UU.compare || (UU.combine ? (UU, uU) => UU === uU : OU), !!UU.static, UU.enables)
      }
      of(UU) {
        return new TU([], this, 0, UU)
      }
      compute(UU, uU) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new TU(UU, this, 1, uU)
      }
      computeN(UU, uU) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new TU(UU, this, 2, uU)
      }
      from(UU, uU) {
        return uU || (uU = UU => UU), this.compute([UU], (FU => uU(FU.field(UU))))
      }
    }

    function OU(UU, uU) {
      return UU == uU || UU.length == uU.length && UU.every(((UU, FU) => UU === uU[FU]))
    }
    class TU {
      constructor(UU, uU, FU, tU) {
        this.dependencies = UU, this.facet = uU, this.type = FU, this.value = tU, this.id = fU++
      }
      dynamicSlot(UU) {
        var uU;
        let FU = this.value,
          tU = this.facet.compareInput,
          aU = this.id,
          gU = UU[aU] >> 1,
          pU = 2 == this.type,
          nU = !1,
          NU = !1,
          dU = [];
        for (let AU of this.dependencies) "doc" == AU ? nU = !0 : "selection" == AU ? NU = !0 : 0 == (1 & (null !== (uU = UU[AU.id]) && void 0 !== uU ? uU : 1)) && dU.push(UU[AU.id]);
        return {
          create: UU => (UU.values[gU] = FU(UU), 1),
          update(UU, uU) {
            if (nU && uU.docChanged || NU && (uU.docChanged || uU.selection) || mU(UU, dU)) {
              let uU = FU(UU);
              if (pU ? !HU(uU, UU.values[gU], tU) : !tU(uU, UU.values[gU])) return UU.values[gU] = uU, 1
            }
            return 0
          },
          reconfigure: (UU, uU) => {
            let nU, NU = uU.config.address[aU];
            if (null != NU) {
              let aU = Au(uU, NU);
              if (this.dependencies.every((FU => FU instanceof lU ? uU.facet(FU) === UU.facet(FU) : !(FU instanceof VU) || uU.field(FU, !1) == UU.field(FU, !1))) || (pU ? HU(nU = FU(UU), aU, tU) : tU(nU = FU(UU), aU))) return UU.values[gU] = aU, 0
            } else nU = FU(UU);
            return UU.values[gU] = nU, 1
          }
        }
      }
    }

    function HU(UU, uU, FU) {
      if (UU.length != uU.length) return !1;
      for (let tU = 0; tU < UU.length; tU++)
        if (!FU(UU[tU], uU[tU])) return !1;
      return !0
    }

    function mU(UU, uU) {
      let FU = !1;
      for (let tU of uU) 1 & du(UU, tU) && (FU = !0);
      return FU
    }

    function wU(UU, uU, FU) {
      let tU = FU.map((uU => UU[uU.id])),
        aU = FU.map((UU => UU.type)),
        gU = tU.filter((UU => !(1 & UU))),
        pU = UU[uU.id] >> 1;

      function nU(UU) {
        let FU = [];
        for (let uU = 0; uU < tU.length; uU++) {
          let gU = Au(UU, tU[uU]);
          if (2 == aU[uU])
            for (let UU of gU) FU.push(UU);
          else FU.push(gU)
        }
        return uU.combine(FU)
      }
      return {
        create(UU) {
          for (let uU of tU) du(UU, uU);
          return UU.values[pU] = nU(UU), 1
        },
        update(UU, FU) {
          if (!mU(UU, gU)) return 0;
          let tU = nU(UU);
          return uU.compare(tU, UU.values[pU]) ? 0 : (UU.values[pU] = tU, 1)
        },
        reconfigure(UU, aU) {
          let gU = mU(UU, tU),
            NU = aU.config.facets[uU.id],
            dU = aU.facet(uU);
          if (NU && !gU && OU(FU, NU)) return UU.values[pU] = dU, 0;
          let AU = nU(UU);
          return uU.compare(AU, dU) ? (UU.values[pU] = dU, 0) : (UU.values[pU] = AU, 1)
        }
      }
    }
    const YU = lU.define({
      static: !0
    });
    class VU {
      constructor(UU, uU, FU, tU, aU) {
        this.id = UU, this.createF = uU, this.updateF = FU, this.compareF = tU, this.spec = aU, this.provides = void 0
      }
      static define(UU) {
        let uU = new VU(fU++, UU.create, UU.update, UU.compare || ((UU, uU) => UU === uU), UU);
        return UU.provide && (uU.provides = UU.provide(uU)), uU
      }
      create(UU) {
        let uU = UU.facet(YU).find((UU => UU.field == this));
        return ((null === uU || void 0 === uU ? void 0 : uU.create) || this.createF)(UU)
      }
      slot(UU) {
        let uU = UU[this.id] >> 1;
        return {
          create: UU => (UU.values[uU] = this.create(UU), 1),
          update: (UU, FU) => {
            let tU = UU.values[uU],
              aU = this.updateF(tU, FU);
            return this.compareF(tU, aU) ? 0 : (UU.values[uU] = aU, 1)
          },
          reconfigure: (UU, FU) => {
            let tU, aU = UU.facet(YU),
              gU = FU.facet(YU);
            return (tU = aU.find((UU => UU.field == this))) && tU != gU.find((UU => UU.field == this)) ? (UU.values[uU] = tU.create(UU), 1) : null != FU.config.address[this.id] ? (UU.values[uU] = FU.field(this), 0) : (UU.values[uU] = this.create(UU), 1)
          }
        }
      }
      init(UU) {
        return [this, YU.of({
          field: this,
          create: UU
        })]
      }
      get extension() {
        return this
      }
    }
    const DU = 4,
      Uu = 3,
      uu = 2,
      Fu = 1;

    function tu(UU) {
      return uU => new gu(uU, UU)
    }
    const au = {
      highest: tu(0),
      high: tu(Fu),
      default: tu(uu),
      low: tu(Uu),
      lowest: tu(DU)
    };
    class gu {
      constructor(UU, uU) {
        this.inner = UU, this.prec = uU
      }
    }
    class pu {
      of(UU) {
        return new nu(this, UU)
      }
      reconfigure(UU) {
        return pu.reconfigure.of({
          compartment: this,
          extension: UU
        })
      }
      get(UU) {
        return UU.config.compartments.get(this)
      }
    }
    class nu {
      constructor(UU, uU) {
        this.compartment = UU, this.inner = uU
      }
    }
    class Nu {
      constructor(UU, uU, FU, tU, aU, gU) {
        for (this.base = UU, this.compartments = uU, this.dynamicSlots = FU, this.address = tU, this.staticValues = aU, this.facets = gU, this.statusTemplate = []; this.statusTemplate.length < FU.length;) this.statusTemplate.push(0)
      }
      staticFacet(UU) {
        let uU = this.address[UU.id];
        return null == uU ? UU.default : this.staticValues[uU >> 1]
      }
      static resolve(UU, uU, FU) {
        let tU = [],
          aU = Object.create(null),
          gU = new Map;
        for (let oU of function(UU, uU, FU) {
            let tU = [
                [],
                [],
                [],
                [],
                []
              ],
              aU = new Map;

            function gU(UU, pU) {
              let nU = aU.get(UU);
              if (null != nU) {
                if (nU <= pU) return;
                let uU = tU[nU].indexOf(UU);
                uU > -1 && tU[nU].splice(uU, 1), UU instanceof nu && FU.delete(UU.compartment)
              }
              if (aU.set(UU, pU), Array.isArray(UU))
                for (let uU of UU) gU(uU, pU);
              else if (UU instanceof nu) {
                if (FU.has(UU.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let tU = uU.get(UU.compartment) || UU.inner;
                FU.set(UU.compartment, tU), gU(tU, pU)
              } else if (UU instanceof gu) gU(UU.inner, UU.prec);
              else if (UU instanceof VU) tU[pU].push(UU), UU.provides && gU(UU.provides, pU);
              else if (UU instanceof TU) tU[pU].push(UU), UU.facet.extensions && gU(UU.facet.extensions, uu);
              else {
                let uU = UU.extension;
                if (!uU) throw new Error(`Unrecognized extension value in extension set (${UU}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                gU(uU, pU)
              }
            }
            return gU(UU, uu), tU.reduce(((UU, uU) => UU.concat(uU)))
          }(UU, uU, gU)) oU instanceof VU ? tU.push(oU) : (aU[oU.facet.id] || (aU[oU.facet.id] = [])).push(oU);
        let pU = Object.create(null),
          nU = [],
          NU = [];
        for (let oU of tU) pU[oU.id] = NU.length << 1, NU.push((UU => oU.slot(UU)));
        let dU = null === FU || void 0 === FU ? void 0 : FU.config.facets;
        for (let oU in aU) {
          let UU = aU[oU],
            uU = UU[0].facet,
            tU = dU && dU[oU] || [];
          if (UU.every((UU => 0 == UU.type)))
            if (pU[uU.id] = nU.length << 1 | 1, OU(tU, UU)) nU.push(FU.facet(uU));
            else {
              let tU = uU.combine(UU.map((UU => UU.value)));
              nU.push(FU && uU.compare(tU, FU.facet(uU)) ? FU.facet(uU) : tU)
            }
          else {
            for (let uU of UU) 0 == uU.type ? (pU[uU.id] = nU.length << 1 | 1, nU.push(uU.value)) : (pU[uU.id] = NU.length << 1, NU.push((UU => uU.dynamicSlot(UU))));
            pU[uU.id] = NU.length << 1, NU.push((FU => wU(FU, uU, UU)))
          }
        }
        let AU = NU.map((UU => UU(pU)));
        return new Nu(UU, gU, AU, pU, nU, aU)
      }
    }

    function du(UU, uU) {
      if (1 & uU) return 2;
      let FU = uU >> 1,
        tU = UU.status[FU];
      if (4 == tU) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & tU) return tU;
      UU.status[FU] = 4;
      let aU = UU.computeSlot(UU, UU.config.dynamicSlots[FU]);
      return UU.status[FU] = 2 | aU
    }

    function Au(UU, uU) {
      return 1 & uU ? UU.config.staticValues[uU >> 1] : UU.values[uU >> 1]
    }
    const ou = lU.define(),
      Wu = lU.define({
        combine: UU => UU.some((UU => UU)),
        static: !0
      }),
      Ku = lU.define({
        combine: UU => UU.length ? UU[0] : void 0,
        static: !0
      }),
      xu = lU.define(),
      Lu = lU.define(),
      eu = lU.define(),
      bu = lU.define({
        combine: UU => !!UU.length && UU[0]
      });
    class qu {
      constructor(UU, uU) {
        this.type = UU, this.value = uU
      }
      static define() {
        return new Cu
      }
    }
    class Cu {
      of(UU) {
        return new qu(this, UU)
      }
    }
    class vu {
      constructor(UU) {
        this.map = UU
      }
      of(UU) {
        return new iu(this, UU)
      }
    }
    class iu {
      constructor(UU, uU) {
        this.type = UU, this.value = uU
      }
      map(UU) {
        let uU = this.type.map(this.value, UU);
        return void 0 === uU ? void 0 : uU == this.value ? this : new iu(this.type, uU)
      }
      is(UU) {
        return this.type == UU
      }
      static define() {
        return new vu((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (UU => UU))
      }
      static mapEffects(UU, uU) {
        if (!UU.length) return UU;
        let FU = [];
        for (let tU of UU) {
          let UU = tU.map(uU);
          UU && FU.push(UU)
        }
        return FU
      }
    }
    iu.reconfigure = iu.define(), iu.appendConfig = iu.define();
    class su {
      constructor(UU, uU, FU, tU, aU, gU) {
        this.startState = UU, this.changes = uU, this.selection = FU, this.effects = tU, this.annotations = aU, this.scrollIntoView = gU, this._doc = null, this._state = null, FU && RU(FU, uU.newLength), aU.some((UU => UU.type == su.time)) || (this.annotations = aU.concat(su.time.of(Date.now())))
      }
      static create(UU, uU, FU, tU, aU, gU) {
        return new su(UU, uU, FU, tU, aU, gU)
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
        for (let uU of this.annotations)
          if (uU.type == UU) return uU.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(UU) {
        let uU = this.annotation(su.userEvent);
        return !(!uU || !(uU == UU || uU.length > UU.length && uU.slice(0, UU.length) == UU && "." == uU[UU.length]))
      }
    }

    function Gu(UU, uU) {
      let FU = [];
      for (let tU = 0, aU = 0;;) {
        let gU, pU;
        if (tU < UU.length && (aU == uU.length || uU[aU] >= UU[tU])) gU = UU[tU++], pU = UU[tU++];
        else {
          if (!(aU < uU.length)) return FU;
          gU = uU[aU++], pU = uU[aU++]
        }!FU.length || FU[FU.length - 1] < gU ? FU.push(gU, pU) : FU[FU.length - 1] < pU && (FU[FU.length - 1] = pU)
      }
    }

    function Pu(UU, uU, FU) {
      var tU;
      let aU, gU, pU;
      return FU ? (aU = uU.changes, gU = ZU.empty(uU.changes.length), pU = UU.changes.compose(uU.changes)) : (aU = uU.changes.map(UU.changes), gU = UU.changes.mapDesc(uU.changes, !0), pU = UU.changes.compose(aU)), {
        changes: pU,
        selection: uU.selection ? uU.selection.map(gU) : null === (tU = UU.selection) || void 0 === tU ? void 0 : tU.map(aU),
        effects: iu.mapEffects(UU.effects, aU).concat(iu.mapEffects(uU.effects, gU)),
        annotations: UU.annotations.length ? UU.annotations.concat(uU.annotations) : uU.annotations,
        scrollIntoView: UU.scrollIntoView || uU.scrollIntoView
      }
    }

    function hu(UU, uU, FU) {
      let tU = uU.selection,
        aU = cu(uU.annotations);
      return uU.userEvent && (aU = aU.concat(su.userEvent.of(uU.userEvent))), {
        changes: uU.changes instanceof ZU ? uU.changes : ZU.of(uU.changes || [], FU, UU.facet(Ku)),
        selection: tU && (tU instanceof XU ? tU : XU.single(tU.anchor, tU.head)),
        effects: cu(uU.effects),
        annotations: aU,
        scrollIntoView: !!uU.scrollIntoView
      }
    }

    function Eu(UU, uU, FU) {
      let tU = hu(UU, uU.length ? uU[0] : {}, UU.doc.length);
      uU.length && !1 === uU[0].filter && (FU = !1);
      for (let gU = 1; gU < uU.length; gU++) {
        !1 === uU[gU].filter && (FU = !1);
        let aU = !!uU[gU].sequential;
        tU = Pu(tU, hu(UU, uU[gU], aU ? tU.changes.newLength : UU.doc.length), aU)
      }
      let aU = su.create(UU, tU.changes, tU.selection, tU.effects, tU.annotations, tU.scrollIntoView);
      return function(UU) {
        let uU = UU.startState,
          FU = uU.facet(eu),
          tU = UU;
        for (let aU = FU.length - 1; aU >= 0; aU--) {
          let gU = FU[aU](UU);
          gU && Object.keys(gU).length && (tU = Pu(tU, hu(uU, gU, UU.changes.newLength), !0))
        }
        return tU == UU ? UU : su.create(uU, UU.changes, UU.selection, tU.effects, tU.annotations, tU.scrollIntoView)
      }(FU ? function(UU) {
        let uU = UU.startState,
          FU = !0;
        for (let aU of uU.facet(xu)) {
          let uU = aU(UU);
          if (!1 === uU) {
            FU = !1;
            break
          }
          Array.isArray(uU) && (FU = !0 === FU ? uU : Gu(FU, uU))
        }
        if (!0 !== FU) {
          let tU, aU;
          if (!1 === FU) aU = UU.changes.invertedDesc, tU = ZU.empty(uU.doc.length);
          else {
            let uU = UU.changes.filter(FU);
            tU = uU.changes, aU = uU.filtered.mapDesc(uU.changes).invertedDesc
          }
          UU = su.create(uU, tU, UU.selection && UU.selection.map(aU), iu.mapEffects(UU.effects, aU), UU.annotations, UU.scrollIntoView)
        }
        let tU = uU.facet(Lu);
        for (let aU = tU.length - 1; aU >= 0; aU--) {
          let FU = tU[aU](UU);
          UU = FU instanceof su ? FU : Array.isArray(FU) && 1 == FU.length && FU[0] instanceof su ? FU[0] : Eu(uU, cu(FU), !1)
        }
        return UU
      }(aU) : aU)
    }
    su.time = qu.define(), su.userEvent = qu.define(), su.addToHistory = qu.define(), su.remote = qu.define();
    const yu = [];

    function cu(UU) {
      return null == UU ? yu : Array.isArray(UU) ? UU : [UU]
    }
    var zu = function(UU) {
      return UU[UU.Word = 0] = "Word", UU[UU.Space = 1] = "Space", UU[UU.Other = 2] = "Other", UU
    }(zu || (zu = {}));
    const Ju = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let Su;
    try {
      Su = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (FF) {}

    function Zu(UU) {
      return uU => {
        if (!/\S/.test(uU)) return zu.Space;
        if (function(UU) {
            if (Su) return Su.test(UU);
            for (let uU = 0; uU < UU.length; uU++) {
              let FU = UU[uU];
              if (/\w/.test(FU) || FU > "\x80" && (FU.toUpperCase() != FU.toLowerCase() || Ju.test(FU))) return !0
            }
            return !1
          }(uU)) return zu.Word;
        for (let FU = 0; FU < UU.length; FU++)
          if (uU.indexOf(UU[FU]) > -1) return zu.Word;
        return zu.Other
      }
    }
    class ju {
      constructor(UU, uU, FU, tU, aU, gU) {
        this.config = UU, this.doc = uU, this.selection = FU, this.values = tU, this.status = UU.statusTemplate.slice(), this.computeSlot = aU, gU && (gU._state = this);
        for (let pU = 0; pU < this.config.dynamicSlots.length; pU++) du(this, pU << 1);
        this.computeSlot = null
      }
      field(UU) {
        let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          FU = this.config.address[UU.id];
        if (null != FU) return du(this, FU), Au(this, FU);
        if (uU) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
        return Eu(this, uU, !0)
      }
      applyTransaction(UU) {
        let uU, FU = this.config,
          {
            base: tU,
            compartments: aU
          } = FU;
        for (let pU of UU.effects) pU.is(pu.reconfigure) ? (FU && (aU = new Map, FU.compartments.forEach(((UU, uU) => aU.set(uU, UU))), FU = null), aU.set(pU.value.compartment, pU.value.extension)) : pU.is(iu.reconfigure) ? (FU = null, tU = pU.value) : pU.is(iu.appendConfig) && (FU = null, tU = cu(tU).concat(pU.value));
        if (FU) uU = UU.startState.values.slice();
        else {
          FU = Nu.resolve(tU, aU, this), uU = new ju(FU, this.doc, this.selection, FU.dynamicSlots.map((() => null)), ((UU, uU) => uU.reconfigure(UU, this)), null).values
        }
        let gU = UU.startState.facet(Wu) ? UU.newSelection : UU.newSelection.asSingle();
        new ju(FU, UU.newDoc, gU, uU, ((uU, FU) => FU.update(uU, UU)), UU)
      }
      replaceSelection(UU) {
        return "string" == typeof UU && (UU = this.toText(UU)), this.changeByRange((uU => ({
          changes: {
            from: uU.from,
            to: uU.to,
            insert: UU
          },
          range: XU.cursor(uU.from + UU.length)
        })))
      }
      changeByRange(UU) {
        let uU = this.selection,
          FU = UU(uU.Ie[0]),
          tU = this.changes(FU.changes),
          aU = [FU.range],
          gU = cu(FU.effects);
        for (let pU = 1; pU < uU.Ie.length; pU++) {
          let FU = UU(uU.Ie[pU]),
            nU = this.changes(FU.changes),
            NU = nU.map(tU);
          for (let UU = 0; UU < pU; UU++) aU[UU] = aU[UU].map(NU);
          let dU = tU.mapDesc(nU, !0);
          aU.push(FU.range.map(dU)), tU = tU.compose(NU), gU = iu.mapEffects(gU, NU).concat(iu.mapEffects(cu(FU.effects), dU))
        }
        return {
          changes: tU,
          selection: XU.create(aU, uU.mainIndex),
          effects: gU
        }
      }
      changes() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return UU instanceof ZU ? UU : ZU.of(UU, this.doc.length, this.facet(ju.lineSeparator))
      }
      toText(UU) {
        return LU.of(UU.split(this.facet(ju.lineSeparator) || zU))
      }
      sliceDoc() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(UU, uU, this.lineBreak)
      }
      facet(UU) {
        let uU = this.config.address[UU.id];
        return null == uU ? UU.default : (du(this, uU), Au(this, uU))
      }
      toJSON(UU) {
        let uU = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (UU)
          for (let FU in UU) {
            let tU = UU[FU];
            tU instanceof VU && null != this.config.address[tU.id] && (uU[FU] = tU.spec.toJSON(this.field(UU[FU]), this))
          }
        return uU
      }
      static fromJSON(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          FU = arguments.length > 2 ? arguments[2] : void 0;
        if (!UU || "string" != typeof UU.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let tU = [];
        if (FU)
          for (let aU in FU)
            if (Object.prototype.hasOwnProperty.call(UU, aU)) {
              let uU = FU[aU],
                gU = UU[aU];
              tU.push(uU.init((UU => uU.spec.fromJSON(gU, UU))))
            } return ju.create({
          doc: UU.doc,
          selection: XU.fromJSON(UU.selection),
          extensions: uU.extensions ? tU.concat([uU.extensions]) : tU
        })
      }
      static create() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          uU = Nu.resolve(UU.extensions || [], new Map),
          FU = UU.doc instanceof LU ? UU.doc : LU.of((UU.doc || "").split(uU.staticFacet(ju.lineSeparator) || zU)),
          tU = UU.selection ? UU.selection instanceof XU ? UU.selection : XU.single(UU.selection.anchor, UU.selection.head) : XU.single(0);
        return RU(tU, FU.length), uU.staticFacet(Wu) || (tU = tU.asSingle()), new ju(uU, FU, tU, uU.dynamicSlots.map((() => null)), ((UU, uU) => uU.create(UU)), null)
      }
      get tabSize() {
        return this.facet(ju.tabSize)
      }
      get lineBreak() {
        return this.facet(ju.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(bu)
      }
      phrase(UU) {
        for (var uU = arguments.length, FU = new Array(uU > 1 ? uU - 1 : 0), tU = 1; tU < uU; tU++) FU[tU - 1] = arguments[tU];
        for (let aU of this.facet(ju.phrases))
          if (Object.prototype.hasOwnProperty.call(aU, UU)) {
            UU = aU[UU];
            break
          } return FU.length && (UU = UU.replace(/\$(\$|\d*)/g, ((UU, uU) => {
          if ("$" == uU) return "$";
          let tU = +(uU || 1);
          return !tU || tU > FU.length ? UU : FU[tU - 1]
        }))), UU
      }
      languageDataAt(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          tU = [];
        for (let aU of this.facet(ou))
          for (let gU of aU(this, uU, FU)) Object.prototype.hasOwnProperty.call(gU, UU) && tU.push(gU[UU]);
        return tU
      }
      charCategorizer(UU) {
        let uU = this.languageDataAt("wordChars", UU);
        return Zu(uU.length ? uU[0] : "")
      }
      wordAt(UU) {
        let {
          text: uU,
          from: FU,
          length: tU
        } = this.doc.lineAt(UU), aU = this.charCategorizer(UU), gU = UU - FU, pU = UU - FU;
        for (; gU > 0;) {
          let UU = hU(uU, gU, !1);
          if (aU(uU.slice(UU, gU)) != zu.Word) break;
          gU = UU
        }
        for (; pU < tU;) {
          let UU = hU(uU, pU);
          if (aU(uU.slice(pU, UU)) != zu.Word) break;
          pU = UU
        }
        return gU == pU ? null : XU.range(gU + FU, pU + FU)
      }
    }

    function Qu(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tU = {};
      for (let aU of UU)
        for (let UU of Object.keys(aU)) {
          let uU = aU[UU],
            gU = tU[UU];
          if (void 0 === gU) tU[UU] = uU;
          else if (gU === uU || void 0 === uU);
          else {
            if (!Object.hasOwnProperty.call(FU, UU)) throw new Error("Config merge conflict for field " + UU);
            tU[UU] = FU[UU](gU, uU)
          }
        }
      for (let aU in uU) void 0 === tU[aU] && (tU[aU] = uU[aU]);
      return tU
    }
    ju.allowMultipleSelections = Wu, ju.tabSize = lU.define({
      combine: UU => UU.length ? UU[0] : 4
    }), ju.lineSeparator = Ku, ju.readOnly = bu, ju.phrases = lU.define({
      compare(UU, uU) {
        let FU = Object.keys(UU),
          tU = Object.keys(uU);
        return FU.length == tU.length && FU.every((FU => UU[FU] == uU[FU]))
      }
    }), ju.languageData = ou, ju.changeFilter = xu, ju.transactionFilter = Lu, ju.transactionExtender = eu, pu.reconfigure = iu.define();
    class ru {
      eq(UU) {
        return this == UU
      }
      range(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU;
        return ku.create(UU, uU, this)
      }
    }

    function Iu(UU, uU) {
      return UU == uU || UU.constructor == uU.constructor && UU.eq(uU)
    }
    ru.prototype.startSide = ru.prototype.endSide = 0, ru.prototype.point = !1, ru.prototype.mapMode = JU.TrackDel;
    class ku {
      constructor(UU, uU, FU) {
        this.from = UU, this.to = uU, this.value = FU
      }
      static create(UU, uU, FU) {
        return new ku(UU, uU, FU)
      }
    }

    function Bu(UU, uU) {
      return UU.from - uU.from || UU.value.startSide - uU.value.startSide
    }
    class Mu {
      constructor(UU, uU, FU, tU) {
        this.from = UU, this.to = uU, this.value = FU, this.wNU = tU
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          aU = FU ? this.to : this.from;
        for (let gU = tU, pU = aU.length;;) {
          if (gU == pU) return gU;
          let tU = gU + pU >> 1,
            nU = aU[tU] - UU || (FU ? this.value[tU].endSide : this.value[tU].startSide) - uU;
          if (tU == gU) return nU >= 0 ? gU : pU;
          nU >= 0 ? pU = tU : gU = tU + 1
        }
      }
      between(UU, uU, FU, tU) {
        for (let aU = this.findIndex(uU, -1e9, !0), gU = this.findIndex(FU, 1e9, !1, aU); aU < gU; aU++)
          if (!1 === tU(this.from[aU] + UU, this.to[aU] + UU, this.value[aU])) return !1
      }
      map(UU, uU) {
        let FU = [],
          tU = [],
          aU = [],
          gU = -1,
          pU = -1;
        for (let nU = 0; nU < this.value.length; nU++) {
          let NU, dU, AU = this.value[nU],
            oU = this.from[nU] + UU,
            WU = this.to[nU] + UU;
          if (oU == WU) {
            let UU = uU.mapPos(oU, AU.startSide, AU.mapMode);
            if (null == UU) continue;
            if (NU = dU = UU, AU.startSide != AU.endSide && (dU = uU.mapPos(oU, AU.endSide), dU < NU)) continue
          } else if (NU = uU.mapPos(oU, AU.startSide), dU = uU.mapPos(WU, AU.endSide), NU > dU || NU == dU && AU.startSide > 0 && AU.endSide <= 0) continue;
          (dU - NU || AU.endSide - AU.startSide) < 0 || (gU < 0 && (gU = NU), AU.point && (pU = Math.max(pU, dU - NU)), FU.push(AU), tU.push(NU - gU), aU.push(dU - gU))
        }
        return {
          mapped: FU.length ? new Mu(tU, aU, FU, pU) : null,
          pos: gU
        }
      }
    }
    class Xu {
      constructor(UU, uU, FU, tU) {
        this.chunkPos = UU, this.chunk = uU, this.nextLayer = FU, this.wNU = tU
      }
      static create(UU, uU, FU, tU) {
        return new Xu(UU, uU, FU, tU)
      }
      get length() {
        let UU = this.chunk.length - 1;
        return UU < 0 ? 0 : Math.max(this.chunkEnd(UU), this.nextLayer.length)
      }
      get size() {
        if (this.zo) return 0;
        let UU = this.nextLayer.size;
        for (let uU of this.chunk) UU += uU.value.length;
        return UU
      }
      chunkEnd(UU) {
        return this.chunkPos[UU] + this.chunk[UU].length
      }
      update(UU) {
        let {
          add: uU = [],
          sort: FU = !1,
          filterFrom: tU = 0,
          filterTo: aU = this.length
        } = UU, gU = UU.filter;
        if (0 == uU.length && !gU) return this;
        if (FU && (uU = uU.slice().sort(Bu)), this.zo) return uU.length ? Xu.of(uU) : this;
        let pU = new lu(this, null, -1).goto(0),
          nU = 0,
          NU = [],
          dU = new Ru;
        for (; pU.value || nU < uU.length;)
          if (nU < uU.length && (pU.from - uU[nU].from || pU.startSide - uU[nU].value.startSide) >= 0) {
            let UU = uU[nU++];
            dU.addInner(UU.from, UU.to, UU.value) || NU.push(UU)
          } else 1 == pU.rangeIndex && pU.chunkIndex < this.chunk.length && (nU == uU.length || this.chunkEnd(pU.chunkIndex) < uU[nU].from) && (!gU || tU > this.chunkEnd(pU.chunkIndex) || aU < this.chunkPos[pU.chunkIndex]) && dU.addChunk(this.chunkPos[pU.chunkIndex], this.chunk[pU.chunkIndex]) ? pU.nextChunk() : ((!gU || tU > pU.to || aU < pU.from || gU(pU.from, pU.to, pU.value)) && (dU.addInner(pU.from, pU.to, pU.value) || NU.push(ku.create(pU.from, pU.to, pU.value))), pU.next());
        return dU.finishInner(this.nextLayer.zo && !NU.length ? Xu.empty : this.nextLayer.update({
          add: NU,
          filter: gU,
          filterFrom: tU,
          filterTo: aU
        }))
      }
      map(UU) {
        if (UU.empty || this.zo) return this;
        let uU = [],
          FU = [],
          tU = -1;
        for (let gU = 0; gU < this.chunk.length; gU++) {
          let aU = this.chunkPos[gU],
            pU = this.chunk[gU],
            nU = UU.touchesRange(aU, aU + pU.length);
          if (!1 === nU) tU = Math.max(tU, pU.wNU), uU.push(pU), FU.push(UU.mapPos(aU));
          else if (!0 === nU) {
            let {
              mapped: gU,
              pos: nU
            } = pU.map(aU, UU);
            gU && (tU = Math.max(tU, gU.wNU), uU.push(gU), FU.push(nU))
          }
        }
        let aU = this.nextLayer.map(UU);
        return 0 == uU.length ? aU : new Xu(FU, uU, aU || Xu.empty, tU)
      }
      between(UU, uU, FU) {
        if (!this.zo) {
          for (let tU = 0; tU < this.chunk.length; tU++) {
            let aU = this.chunkPos[tU],
              gU = this.chunk[tU];
            if (uU >= aU && UU <= aU + gU.length && !1 === gU.between(aU, UU - aU, uU - aU, FU)) return
          }
          this.nextLayer.between(UU, uU, FU)
        }
      }
      iter() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return Ou.from([this]).goto(UU)
      }
      get zo() {
        return this.nextLayer == this
      }
      static iter(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Ou.from(UU).goto(uU)
      }
      static compare(UU, uU, FU, tU) {
        let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          gU = UU.filter((UU => UU.wNU > 0 || !UU.zo && UU.wNU >= aU)),
          pU = uU.filter((UU => UU.wNU > 0 || !UU.zo && UU.wNU >= aU)),
          nU = fu(gU, pU, FU),
          NU = new Hu(gU, nU, aU),
          dU = new Hu(pU, nU, aU);
        FU.iterGaps(((UU, uU, FU) => mu(NU, UU, dU, uU, FU, tU))), FU.empty && 0 == FU.length && mu(NU, 0, dU, 0, 0, tU)
      }
      static eq(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tU = arguments.length > 3 ? arguments[3] : void 0;
        null == tU && (tU = 999999999);
        let aU = UU.filter((UU => !UU.zo && uU.indexOf(UU) < 0)),
          gU = uU.filter((uU => !uU.zo && UU.indexOf(uU) < 0));
        if (aU.length != gU.length) return !1;
        if (!aU.length) return !0;
        let pU = fu(aU, gU),
          nU = new Hu(aU, pU, 0).goto(FU),
          NU = new Hu(gU, pU, 0).goto(FU);
        for (;;) {
          if (nU.to != NU.to || !wu(nU.active, NU.active) || nU.point && (!NU.point || !Iu(nU.point, NU.point))) return !1;
          if (nU.to > tU) return !0;
          nU.next(), NU.next()
        }
      }
      static spans(UU, uU, FU, tU) {
        let aU = new Hu(UU, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(uU),
          gU = uU,
          pU = aU.openStart;
        for (;;) {
          let UU = Math.min(aU.to, FU);
          if (aU.point) {
            let FU = aU.activeForPoint(aU.to),
              nU = aU.pointFrom < uU ? FU.length + 1 : aU.point.startSide < 0 ? FU.length : Math.min(FU.length, pU);
            tU.point(gU, UU, aU.point, FU, nU, aU.pointRank), pU = Math.min(aU.openEnd(UU), FU.length)
          } else UU > gU && (tU.span(gU, UU, aU.active, pU), pU = aU.openEnd(UU));
          if (aU.to > FU) return pU + (aU.point && aU.to > FU ? 1 : 0);
          gU = aU.to, aU.next()
        }
      }
      static of (UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FU = new Ru;
        for (let tU of UU instanceof ku ? [UU] : uU ? function(UU) {
            if (UU.length > 1)
              for (let uU = UU[0], FU = 1; FU < UU.length; FU++) {
                let tU = UU[FU];
                if (Bu(uU, tU) > 0) return UU.slice().sort(Bu);
                uU = tU
              }
            return UU
          }(UU) : UU) FU.add(tU.from, tU.to, tU.value);
        return FU.finish()
      }
      static join(UU) {
        if (!UU.length) return Xu.empty;
        let uU = UU[UU.length - 1];
        for (let FU = UU.length - 2; FU >= 0; FU--)
          for (let tU = UU[FU]; tU != Xu.empty; tU = tU.nextLayer) uU = new Xu(tU.chunkPos, tU.chunk, uU, Math.max(tU.wNU, uU.wNU));
        return uU
      }
    }
    Xu.empty = new Xu([], [], null, -1), Xu.empty.nextLayer = Xu.empty;
    class Ru {
      finishChunk(UU) {
        this.chunks.push(new Mu(this.from, this.to, this.value, this.wNU)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.wNU), this.wNU = -1, UU && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.wNU = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(UU, uU, FU) {
        this.addInner(UU, uU, FU) || (this.nextLayer || (this.nextLayer = new Ru)).add(UU, uU, FU)
      }
      addInner(UU, uU, FU) {
        let tU = UU - this.lastTo || FU.startSide - this.last.endSide;
        if (tU <= 0 && (UU - this.lastFrom || FU.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(tU < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = UU), this.from.push(UU - this.chunkStart), this.to.push(uU - this.chunkStart), this.last = FU, this.lastFrom = UU, this.lastTo = uU, this.value.push(FU), FU.point && (this.wNU = Math.max(this.wNU, uU - UU)), !0)
      }
      addChunk(UU, uU) {
        if ((UU - this.lastTo || uU.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, uU.wNU), this.chunks.push(uU), this.chunkPos.push(UU);
        let FU = uU.value.length - 1;
        return this.last = uU.value[FU], this.lastFrom = uU.from[FU] + UU, this.lastTo = uU.to[FU] + UU, !0
      }
      finish() {
        return this.finishInner(Xu.empty)
      }
      finishInner(UU) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return UU;
        let uU = Xu.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(UU) : UU, this.setMaxPoint);
        return this.from = null, uU
      }
    }

    function fu(UU, uU, FU) {
      let tU = new Map;
      for (let gU of UU)
        for (let UU = 0; UU < gU.chunk.length; UU++) gU.chunk[UU].wNU <= 0 && tU.set(gU.chunk[UU], gU.chunkPos[UU]);
      let aU = new Set;
      for (let gU of uU)
        for (let UU = 0; UU < gU.chunk.length; UU++) {
          let uU = tU.get(gU.chunk[UU]);
          null == uU || (FU ? FU.mapPos(uU) : uU) != gU.chunkPos[UU] || (null === FU || void 0 === FU ? void 0 : FU.touchesRange(uU, uU + gU.chunk[UU].length)) || aU.add(gU.chunk[UU])
        }
      return aU
    }
    class lu {
      constructor(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = UU, this.skip = uU, this.YNU = FU, this.rank = tU
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(UU, uU, !1), this
      }
      gotoInner(UU, uU, FU) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let uU = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(uU) || this.layer.chunkEnd(this.chunkIndex) < UU || uU.wNU < this.YNU)) break;
          this.chunkIndex++, FU = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let tU = this.layer.chunk[this.chunkIndex].findIndex(UU - this.layer.chunkPos[this.chunkIndex], uU, !0);
          (!FU || this.rangeIndex < tU) && this.setRangeIndex(tU)
        }
        this.next()
      }
      forward(UU, uU) {
        (this.to - UU || this.endSide - uU) < 0 && this.gotoInner(UU, uU, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let UU = this.layer.chunkPos[this.chunkIndex],
              uU = this.layer.chunk[this.chunkIndex],
              FU = UU + uU.from[this.rangeIndex];
            if (this.from = FU, this.to = UU + uU.to[this.rangeIndex], this.value = uU.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.YNU < 0 || this.value.point && this.to - this.from >= this.YNU) break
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
    class Ou {
      constructor(UU) {
        this.heap = UU
      }
      static from(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          tU = [];
        for (let aU = 0; aU < UU.length; aU++)
          for (let gU = UU[aU]; !gU.zo; gU = gU.nextLayer) gU.wNU >= FU && tU.push(new lu(gU, uU, FU, aU));
        return 1 == tU.length ? tU[0] : new Ou(tU)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let FU of this.heap) FU.goto(UU, uU);
        for (let FU = this.heap.length >> 1; FU >= 0; FU--) Tu(this.heap, FU);
        return this.next(), this
      }
      forward(UU, uU) {
        for (let FU of this.heap) FU.forward(UU, uU);
        for (let FU = this.heap.length >> 1; FU >= 0; FU--) Tu(this.heap, FU);
        (this.to - UU || this.value.endSide - uU) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let UU = this.heap[0];
          this.from = UU.from, this.to = UU.to, this.value = UU.value, this.rank = UU.rank, UU.value && UU.next(), Tu(this.heap, 0)
        }
      }
    }

    function Tu(UU, uU) {
      for (let FU = UU[uU];;) {
        let tU = 1 + (uU << 1);
        if (tU >= UU.length) break;
        let aU = UU[tU];
        if (tU + 1 < UU.length && aU.compare(UU[tU + 1]) >= 0 && (aU = UU[tU + 1], tU++), FU.compare(aU) < 0) break;
        UU[tU] = FU, UU[uU] = aU, uU = tU
      }
    }
    class Hu {
      constructor(UU, uU, FU) {
        this.YNU = FU, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = Ou.from(UU, uU, FU)
      }
      goto(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(UU, uU), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = UU, this.endSide = uU, this.openStart = -1, this.next(), this
      }
      forward(UU, uU) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - UU || this.active[this.minActive].endSide - uU) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(UU, uU)
      }
      removeActive(UU) {
        Yu(this.active, UU), Yu(this.activeTo, UU), Yu(this.activeRank, UU), this.minActive = Du(this.active, this.activeTo)
      }
      addActive(UU) {
        let uU = 0,
          {
            value: FU,
            to: tU,
            rank: aU
          } = this.cursor;
        for (; uU < this.activeRank.length && (aU - this.activeRank[uU] || tU - this.activeTo[uU]) > 0;) uU++;
        Vu(this.active, uU, FU), Vu(this.activeTo, uU, tU), Vu(this.activeRank, uU, aU), UU && Vu(UU, uU, this.cursor.from), this.minActive = Du(this.active, this.activeTo)
      }
      next() {
        let UU = this.to,
          uU = this.point;
        this.point = null;
        let FU = this.openStart < 0 ? [] : null;
        for (;;) {
          let tU = this.minActive;
          if (tU > -1 && (this.activeTo[tU] - this.cursor.from || this.active[tU].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[tU] > UU) {
              this.to = this.activeTo[tU], this.endSide = this.active[tU].endSide;
              break
            }
            this.removeActive(tU), FU && Yu(FU, tU)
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
                if (!(uU && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = UU, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = UU.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(FU), this.cursor.next()
            }
          }
        }
        if (FU) {
          this.openStart = 0;
          for (let uU = FU.length - 1; uU >= 0 && FU[uU] < UU; uU--) this.openStart++
        }
      }
      activeForPoint(UU) {
        if (!this.active.length) return this.active;
        let uU = [];
        for (let FU = this.active.length - 1; FU >= 0 && !(this.activeRank[FU] < this.pointRank); FU--)(this.activeTo[FU] > UU || this.activeTo[FU] == UU && this.active[FU].endSide >= this.point.endSide) && uU.push(this.active[FU]);
        return uU.reverse()
      }
      openEnd(UU) {
        let uU = 0;
        for (let FU = this.activeTo.length - 1; FU >= 0 && this.activeTo[FU] > UU; FU--) uU++;
        return uU
      }
    }

    function mu(UU, uU, FU, tU, aU, gU) {
      UU.goto(uU), FU.goto(tU);
      let pU = tU + aU,
        nU = tU,
        NU = tU - uU,
        dU = !!gU.boundChange;
      for (let AU = !1;;) {
        let uU = UU.to + NU - FU.to,
          tU = uU || UU.endSide - FU.endSide,
          aU = tU < 0 ? UU.to + NU : FU.to,
          oU = Math.min(aU, pU);
        if (UU.point || FU.point ? (UU.point && FU.point && Iu(UU.point, FU.point) && wu(UU.activeForPoint(UU.to), FU.activeForPoint(FU.to)) || gU.comparePoint(nU, oU, UU.point, FU.point), AU = !1) : (AU && gU.boundChange(nU), oU > nU && !wu(UU.active, FU.active) && gU.compareRange(nU, oU, UU.active, FU.active), dU && oU < pU && (uU || UU.openEnd(aU) != FU.openEnd(aU)) && (AU = !0)), aU > pU) break;
        nU = aU, tU <= 0 && UU.next(), tU >= 0 && FU.next()
      }
    }

    function wu(UU, uU) {
      if (UU.length != uU.length) return !1;
      for (let FU = 0; FU < UU.length; FU++)
        if (UU[FU] != uU[FU] && !Iu(UU[FU], uU[FU])) return !1;
      return !0
    }

    function Yu(UU, uU) {
      for (let FU = uU, tU = UU.length - 1; FU < tU; FU++) UU[FU] = UU[FU + 1];
      UU.pop()
    }

    function Vu(UU, uU, FU) {
      for (let tU = UU.length - 1; tU >= uU; tU--) UU[tU + 1] = UU[tU];
      UU[uU] = FU
    }

    function Du(UU, uU) {
      let FU = -1,
        tU = 1e9;
      for (let aU = 0; aU < uU.length; aU++)(uU[aU] - tU || UU[aU].endSide - UU[FU].endSide) < 0 && (FU = aU, tU = uU[aU]);
      return FU
    }

    function UF(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : UU.length,
        tU = 0;
      for (let aU = 0; aU < FU && aU < UU.length;) 9 == UU.charCodeAt(aU) ? (tU += uU - tU % uU, aU++) : (tU++, aU = hU(UU, aU));
      return tU
    }

    function uF(UU, uU, FU, tU) {
      for (let aU = 0, gU = 0;;) {
        if (gU >= uU) return aU;
        if (aU == UU.length) break;
        gU += 9 == UU.charCodeAt(aU) ? FU - gU % FU : 1, aU = hU(UU, aU)
      }
      return !0 === tU ? -1 : UU.length
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);