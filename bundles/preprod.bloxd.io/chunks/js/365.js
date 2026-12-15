export const id = 365;
export const ids = [365];
export const modules = {
  55429: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => BJ,
      g: () => iD,
      ChangeSet: () => mD,
      i: () => bJ,
      j: () => HD,
      l: () => KJ,
      o: () => vD,
      r: () => TD,
      s: () => sJ,
      w: () => HJ,
      u: () => oJ,
      z: () => YJ,
      C: () => fJ,
      G: () => WD,
      I: () => hD,
      J: () => nJ,
      M: () => CD,
      O: () => VD,
      P: () => EJ,
      S: () => DF,
      T: () => cD,
      W: () => JF,
      _: () => ZD
    });
    let kD = [],
      sD = [];

    function UD(DD) {
      if (DD < 768) return !1;
      for (let JD = 0, FD = kD.length;;) {
        let UD = JD + FD >> 1;
        if (DD < kD[UD]) FD = UD;
        else {
          if (!(DD >= sD[UD])) return !0;
          JD = UD + 1
        }
        if (JD == FD) return !1
      }
    }

    function xD(DD) {
      return DD >= 127462 && DD <= 127487
    }(() => {
      let DD = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((DD => DD ? parseInt(DD, 36) : 1));
      for (let JD = 0, FD = 0; JD < DD.length; JD++)(JD % 2 ? sD : kD).push(FD += DD[JD])
    })();
    const dD = 8205;

    function uD(DD, JD) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? pD : zD)(DD, JD, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function pD(DD, JD, FD) {
      if (JD == DD.length) return JD;
      JD && tD(DD.charCodeAt(JD)) && eD(DD.charCodeAt(JD - 1)) && JD--;
      let kD = jD(DD, JD);
      for (JD += yD(kD); JD < DD.length;) {
        let sD = jD(DD, JD);
        if (kD == dD || sD == dD || FD && UD(sD)) JD += yD(sD), kD = sD;
        else {
          if (!xD(sD)) break;
          {
            let FD = 0,
              kD = JD - 2;
            for (; kD >= 0 && xD(jD(DD, kD));) FD++, kD -= 2;
            if (FD % 2 == 0) break;
            JD += 2
          }
        }
      }
      return JD
    }

    function zD(DD, JD, FD) {
      for (; JD > 0;) {
        let kD = pD(DD, JD - 2, FD);
        if (kD < JD) return kD;
        JD--
      }
      return 0
    }

    function jD(DD, JD) {
      let FD = DD.charCodeAt(JD);
      if (!eD(FD) || JD + 1 == DD.length) return FD;
      let kD = DD.charCodeAt(JD + 1);
      return tD(kD) ? kD - 56320 + (FD - 55296 << 10) + 65536 : FD
    }

    function tD(DD) {
      return DD >= 56320 && DD < 57344
    }

    function eD(DD) {
      return DD >= 55296 && DD < 56320
    }

    function yD(DD) {
      return DD < 65536 ? 1 : 2
    }
    class hD {
      lineAt(DD) {
        if (DD < 0 || DD > this.length) throw new RangeError(`Invalid position ${DD} in document of length ${this.length}`);
        return this.lineInner(DD, !1, 1, 0)
      }
      line(DD) {
        if (DD < 1 || DD > this.lines) throw new RangeError(`Invalid line number ${DD} in ${this.lines}-line document`);
        return this.lineInner(DD, !0, 1, 0)
      }
      replace(DD, JD, FD) {
        [DD, JD] = ID(this, DD, JD);
        let kD = [];
        return this.decompose(0, DD, kD, 2), FD.length && FD.decompose(0, FD.length, kD, 3), this.decompose(JD, this.length, kD, 1), GD.from(kD, this.length - (JD - DD) + FD.length)
      }
      append(DD) {
        return this.replace(this.length, this.length, DD)
      }
      slice(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [DD, JD] = ID(this, DD, JD);
        let FD = [];
        return this.decompose(DD, JD, FD, 0), GD.from(FD, JD - DD)
      }
      eq(DD) {
        if (DD == this) return !0;
        if (DD.length != this.length || DD.lines != this.lines) return !1;
        let JD = this.scanIdentical(DD, 1),
          FD = this.length - this.scanIdentical(DD, -1),
          kD = new SD(this),
          sD = new SD(DD);
        for (let UD = JD, xD = JD;;) {
          if (kD.next(UD), sD.next(UD), UD = 0, kD.lineBreak != sD.lineBreak || kD.done != sD.done || kD.value != sD.value) return !1;
          if (xD += kD.value.length, kD.done || xD >= FD) return !0
        }
      }
      iter() {
        return new SD(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new fD(this, DD, JD)
      }
      iterLines(DD, JD) {
        let FD;
        if (null == DD) FD = this.iter();
        else {
          null == JD && (JD = this.lines + 1);
          let kD = this.line(DD).from;
          FD = this.iterRange(kD, Math.max(kD, JD == this.lines + 1 ? this.length : JD <= 1 ? 0 : this.line(JD - 1).to))
        }
        return new nD(FD)
      }
      toString() {
        return this.sliceString(0)
      }
      toJSON() {
        let DD = [];
        return this.flatten(DD), DD
      }
      constructor() {}
      static of (DD) {
        if (0 == DD.length) throw new RangeError("A document must have at least one line");
        return 1 != DD.length || DD[0] ? DD.length <= 32 ? new rD(DD) : GD.from(rD.split(DD, [])) : hD.empty
      }
    }
    class rD extends hD {
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(DD) {
          let JD = -1;
          for (let FD of DD) JD += FD.length + 1;
          return JD
        }(DD);
        super(), this.text = DD, this.length = JD
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(DD, JD, FD, kD) {
        for (let sD = 0;; sD++) {
          let UD = this.text[sD],
            xD = kD + UD.length;
          if ((JD ? FD : xD) >= DD) return new qD(kD, xD, FD, UD);
          kD = xD + 1, FD++
        }
      }
      decompose(DD, JD, FD, kD) {
        let sD = DD <= 0 && JD >= this.length ? this : new rD(LD(this.text, DD, JD), Math.min(JD, this.length) - Math.max(0, DD));
        if (1 & kD) {
          let DD = FD.pop(),
            JD = BD(sD.text, DD.text.slice(), 0, sD.length);
          if (JD.length <= 32) FD.push(new rD(JD, DD.length + sD.length));
          else {
            let DD = JD.length >> 1;
            FD.push(new rD(JD.slice(0, DD)), new rD(JD.slice(DD)))
          }
        } else FD.push(sD)
      }
      replace(DD, JD, FD) {
        if (!(FD instanceof rD)) return super.replace(DD, JD, FD);
        [DD, JD] = ID(this, DD, JD);
        let kD = BD(this.text, BD(FD.text, LD(this.text, 0, DD)), JD),
          sD = this.length + FD.length - (JD - DD);
        return kD.length <= 32 ? new rD(kD, sD) : GD.from(rD.split(kD, []), sD)
      }
      sliceString(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [DD, JD] = ID(this, DD, JD);
        let kD = "";
        for (let sD = 0, UD = 0; sD <= JD && UD < this.text.length; UD++) {
          let xD = this.text[UD],
            dD = sD + xD.length;
          sD > DD && UD && (kD += FD), DD < dD && JD > sD && (kD += xD.slice(Math.max(0, DD - sD), JD - sD)), sD = dD + 1
        }
        return kD
      }
      flatten(DD) {
        for (let JD of this.text) DD.push(JD)
      }
      scanIdentical() {
        return 0
      }
      static split(DD, JD) {
        let FD = [],
          kD = -1;
        for (let sD of DD) FD.push(sD), kD += sD.length + 1, 32 == FD.length && (JD.push(new rD(FD, kD)), FD = [], kD = -1);
        return kD > -1 && JD.push(new rD(FD, kD)), JD
      }
    }
    class GD extends hD {
      constructor(DD, JD) {
        super(), this.children = DD, this.length = JD, this.lines = 0;
        for (let FD of DD) this.lines += FD.lines
      }
      lineInner(DD, JD, FD, kD) {
        for (let sD = 0;; sD++) {
          let UD = this.children[sD],
            xD = kD + UD.length,
            dD = FD + UD.lines - 1;
          if ((JD ? dD : xD) >= DD) return UD.lineInner(DD, JD, FD, kD);
          kD = xD + 1, FD = dD + 1
        }
      }
      decompose(DD, JD, FD, kD) {
        for (let sD = 0, UD = 0; UD <= JD && sD < this.children.length; sD++) {
          let xD = this.children[sD],
            dD = UD + xD.length;
          if (DD <= dD && JD >= UD) {
            let sD = kD & ((UD <= DD ? 1 : 0) | (dD >= JD ? 2 : 0));
            UD >= DD && dD <= JD && !sD ? FD.push(xD) : xD.decompose(DD - UD, JD - UD, FD, sD)
          }
          UD = dD + 1
        }
      }
      replace(DD, JD, FD) {
        if ([DD, JD] = ID(this, DD, JD), FD.lines < this.lines)
          for (let kD = 0, sD = 0; kD < this.children.length; kD++) {
            let UD = this.children[kD],
              xD = sD + UD.length;
            if (DD >= sD && JD <= xD) {
              let dD = UD.replace(DD - sD, JD - sD, FD),
                uD = this.lines - UD.lines + dD.lines;
              if (dD.lines < uD >> 4 && dD.lines > uD >> 6) {
                let sD = this.children.slice();
                return sD[kD] = dD, new GD(sD, this.length - (JD - DD) + FD.length)
              }
              return super.replace(sD, xD, dD)
            }
            sD = xD + 1
          }
        return super.replace(DD, JD, FD)
      }
      sliceString(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [DD, JD] = ID(this, DD, JD);
        let kD = "";
        for (let sD = 0, UD = 0; sD < this.children.length && UD <= JD; sD++) {
          let xD = this.children[sD],
            dD = UD + xD.length;
          UD > DD && sD && (kD += FD), DD < dD && JD > UD && (kD += xD.sliceString(DD - UD, JD - UD, FD)), UD = dD + 1
        }
        return kD
      }
      flatten(DD) {
        for (let JD of this.children) JD.flatten(DD)
      }
      scanIdentical(DD, JD) {
        if (!(DD instanceof GD)) return 0;
        let FD = 0,
          [kD, sD, UD, xD] = JD > 0 ? [0, 0, this.children.length, DD.children.length] : [this.children.length - 1, DD.children.length - 1, -1, -1];
        for (;; kD += JD, sD += JD) {
          if (kD == UD || sD == xD) return FD;
          let dD = this.children[kD],
            uD = DD.children[sD];
          if (dD != uD) return FD + dD.scanIdentical(uD, JD);
          FD += dD.length + 1
        }
      }
      static from(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD.reduce(((DD, JD) => DD + JD.length + 1), -1),
          FD = 0;
        for (let tD of DD) FD += tD.lines;
        if (FD < 32) {
          let FD = [];
          for (let JD of DD) JD.flatten(FD);
          return new rD(FD, JD)
        }
        let kD = Math.max(32, FD >> 5),
          sD = kD << 1,
          UD = kD >> 1,
          xD = [],
          dD = 0,
          uD = -1,
          pD = [];

        function zD(DD) {
          let JD;
          if (DD.lines > sD && DD instanceof GD)
            for (let FD of DD.children) zD(FD);
          else DD.lines > UD && (dD > UD || !dD) ? (jD(), xD.push(DD)) : DD instanceof rD && dD && (JD = pD[pD.length - 1]) instanceof rD && DD.lines + JD.lines <= 32 ? (dD += DD.lines, uD += DD.length + 1, pD[pD.length - 1] = new rD(JD.text.concat(DD.text), JD.length + 1 + DD.length)) : (dD + DD.lines > kD && jD(), dD += DD.lines, uD += DD.length + 1, pD.push(DD))
        }

        function jD() {
          0 != dD && (xD.push(1 == pD.length ? pD[0] : GD.from(pD, uD)), uD = -1, dD = pD.length = 0)
        }
        for (let tD of DD) zD(tD);
        return jD(), 1 == xD.length ? xD[0] : new GD(xD, JD)
      }
    }

    function BD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let sD = 0, UD = 0, xD = !0; UD < DD.length && sD <= kD; UD++) {
        let dD = DD[UD],
          uD = sD + dD.length;
        uD >= FD && (uD > kD && (dD = dD.slice(0, kD - sD)), sD < FD && (dD = dD.slice(FD - sD)), xD ? (JD[JD.length - 1] += dD, xD = !1) : JD.push(dD)), sD = uD + 1
      }
      return JD
    }

    function LD(DD, JD, FD) {
      return BD(DD, [""], JD, FD)
    }
    hD.empty = new rD([""], 0);
    class SD {
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = JD, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [DD], this.offsets = [JD > 0 ? 1 : (DD instanceof rD ? DD.text.length : DD.children.length) << 1]
      }
      nextInner(DD, JD) {
        for (this.done = this.lineBreak = !1;;) {
          let FD = this.nodes.length - 1,
            kD = this.nodes[FD],
            sD = this.offsets[FD],
            UD = sD >> 1,
            xD = kD instanceof rD ? kD.text.length : kD.children.length;
          if (UD == (JD > 0 ? xD : 0)) {
            if (0 == FD) return this.done = !0, this.value = "", this;
            JD > 0 && this.offsets[FD - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & sD) == (JD > 0 ? 0 : 1)) {
            if (this.offsets[FD] += JD, 0 == DD) return this.lineBreak = !0, this.value = "\n", this;
            DD--
          } else if (kD instanceof rD) {
            let sD = kD.text[UD + (JD < 0 ? -1 : 0)];
            if (this.offsets[FD] += JD, sD.length > Math.max(0, DD)) return this.value = 0 == DD ? sD : JD > 0 ? sD.slice(DD) : sD.slice(0, sD.length - DD), this;
            DD -= sD.length
          } else {
            let sD = kD.children[UD + (JD < 0 ? -1 : 0)];
            DD > sD.length ? (DD -= sD.length, this.offsets[FD] += JD) : (JD < 0 && this.offsets[FD]--, this.nodes.push(sD), this.offsets.push(JD > 0 ? 1 : (sD instanceof rD ? sD.text.length : sD.children.length) << 1))
          }
        }
      }
      next() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return DD < 0 && (this.nextInner(-DD, -this.dir), DD = this.value.length), this.nextInner(DD, this.dir)
      }
    }
    class fD {
      constructor(DD, JD, FD) {
        this.value = "", this.done = !1, this.cursor = new SD(DD, JD > FD ? -1 : 1), this.pos = JD > FD ? DD.length : 0, this.from = Math.min(JD, FD), this.to = Math.max(JD, FD)
      }
      nextInner(DD, JD) {
        if (JD < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        DD += Math.max(0, JD < 0 ? this.pos - this.to : this.from - this.pos);
        let FD = JD < 0 ? this.pos - this.from : this.to - this.pos;
        DD > FD && (DD = FD), FD -= DD;
        let {
          value: kD
        } = this.cursor.next(DD);
        return this.pos += (kD.length + DD) * JD, this.value = kD.length <= FD ? kD : JD < 0 ? kD.slice(kD.length - FD) : kD.slice(0, FD), this.done = !this.value, this
      }
      next() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return DD < 0 ? DD = Math.max(DD, this.from - this.pos) : DD > 0 && (DD = Math.min(DD, this.to - this.pos)), this.nextInner(DD, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class nD {
      constructor(DD) {
        this.inner = DD, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: JD,
            lineBreak: FD,
            value: kD
          } = this.inner.next(DD);
        return JD && this.afterBreak ? (this.value = "", this.afterBreak = !1) : JD ? (this.done = !0, this.value = "") : FD ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = kD, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (hD.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, SD.prototype[Symbol.iterator] = fD.prototype[Symbol.iterator] = nD.prototype[Symbol.iterator] = function() {
      return this
    });
    class qD {
      constructor(DD, JD, FD, kD) {
        this.from = DD, this.to = JD, this.number = FD, this.text = kD
      }
      get length() {
        return this.to - this.from
      }
    }

    function ID(DD, JD, FD) {
      return [JD = Math.max(0, Math.min(DD.length, JD)), Math.max(JD, Math.min(DD.length, FD))]
    }

    function cD(DD, JD) {
      return uD(DD, JD, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function CD(DD, JD) {
      let FD = DD.charCodeAt(JD);
      if (!((kD = FD) >= 55296 && kD < 56320) || JD + 1 == DD.length) return FD;
      var kD;
      let sD = DD.charCodeAt(JD + 1);
      return function(DD) {
        return DD >= 56320 && DD < 57344
      }(sD) ? sD - 56320 + (FD - 55296 << 10) + 65536 : FD
    }

    function ZD(DD) {
      return DD <= 65535 ? String.fromCharCode(DD) : (DD -= 65536, String.fromCharCode(55296 + (DD >> 10), 56320 + (1023 & DD)))
    }

    function VD(DD) {
      return DD < 65536 ? 1 : 2
    }
    const bD = /\r\n?|\n/;
    var TD = function(DD) {
      return DD[DD.Simple = 0] = "Simple", DD[DD.TrackDel = 1] = "TrackDel", DD[DD.TrackBefore = 2] = "TrackBefore", DD[DD.TrackAfter = 3] = "TrackAfter", DD
    }(TD || (TD = {}));
    class iD {
      constructor(DD) {
        this.sections = DD
      }
      get length() {
        let DD = 0;
        for (let JD = 0; JD < this.sections.length; JD += 2) DD += this.sections[JD];
        return DD
      }
      get newLength() {
        let DD = 0;
        for (let JD = 0; JD < this.sections.length; JD += 2) {
          let FD = this.sections[JD + 1];
          DD += FD < 0 ? this.sections[JD] : FD
        }
        return DD
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(DD) {
        for (let JD = 0, FD = 0, kD = 0; JD < this.sections.length;) {
          let sD = this.sections[JD++],
            UD = this.sections[JD++];
          UD < 0 ? (DD(FD, kD, sD), kD += sD) : kD += UD, FD += sD
        }
      }
      iterChangedRanges(DD) {
        YD(this, DD, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let DD = [];
        for (let JD = 0; JD < this.sections.length;) {
          let FD = this.sections[JD++],
            kD = this.sections[JD++];
          kD < 0 ? DD.push(FD, kD) : DD.push(kD, FD)
        }
        return new iD(DD)
      }
      composeDesc(DD) {
        return this.empty ? DD : DD.empty ? this : ND(this, DD)
      }
      mapDesc(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return DD.empty ? this : MD(this, DD, JD)
      }
      mapPos(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TD.Simple,
          kD = 0,
          sD = 0;
        for (let UD = 0; UD < this.sections.length;) {
          let xD = this.sections[UD++],
            dD = this.sections[UD++],
            uD = kD + xD;
          if (dD < 0) {
            if (uD > DD) return sD + (DD - kD);
            sD += xD
          } else {
            if (FD != TD.Simple && uD >= DD && (FD == TD.TrackDel && kD < DD && uD > DD || FD == TD.TrackBefore && kD < DD || FD == TD.TrackAfter && uD > DD)) return null;
            if (uD > DD || uD == DD && JD < 0 && !xD) return DD == kD || JD < 0 ? sD : sD + dD;
            sD += dD
          }
          kD = uD
        }
        if (DD > kD) throw new RangeError(`Position ${DD} is out of range for changeset of length ${kD}`);
        return sD
      }
      touchesRange(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD;
        for (let FD = 0, kD = 0; FD < this.sections.length && kD <= JD;) {
          let sD = kD + this.sections[FD++];
          if (this.sections[FD++] >= 0 && kD <= JD && sD >= DD) return !(kD < DD && sD > JD) || "cover";
          kD = sD
        }
        return !1
      }
      toString() {
        let DD = "";
        for (let JD = 0; JD < this.sections.length;) {
          let FD = this.sections[JD++],
            kD = this.sections[JD++];
          DD += (DD ? " " : "") + FD + (kD >= 0 ? ":" + kD : "")
        }
        return DD
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(DD) {
        if (!Array.isArray(DD) || DD.length % 2 || DD.some((DD => "number" != typeof DD))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new iD(DD)
      }
      static create(DD) {
        return new iD(DD)
      }
    }
    class mD extends iD {
      constructor(DD, JD) {
        super(DD), this.inserted = JD
      }
      apply(DD) {
        if (this.length != DD.length) throw new RangeError("Applying change set to a document with the wrong length");
        return YD(this, ((JD, FD, kD, sD, UD) => DD = DD.replace(kD, kD + (FD - JD), UD)), !1), DD
      }
      mapDesc(DD) {
        return MD(this, DD, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(DD) {
        let JD = this.sections.slice(),
          FD = [];
        for (let kD = 0, sD = 0; kD < JD.length; kD += 2) {
          let UD = JD[kD],
            xD = JD[kD + 1];
          if (xD >= 0) {
            JD[kD] = xD, JD[kD + 1] = UD;
            let dD = kD >> 1;
            for (; FD.length < dD;) FD.push(hD.empty);
            FD.push(UD ? DD.slice(sD, sD + UD) : hD.empty)
          }
          sD += UD
        }
        return new mD(JD, FD)
      }
      compose(DD) {
        return this.empty ? DD : DD.empty ? this : ND(this, DD, !0)
      }
      map(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return DD.empty ? this : MD(this, DD, JD, !0)
      }
      iterChanges(DD) {
        YD(this, DD, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return iD.create(this.sections)
      }
      filter(DD) {
        let JD = [],
          FD = [],
          kD = [],
          sD = new aD(this);
        DD: for (let UD = 0, xD = 0;;) {
          let dD = UD == DD.length ? 1e9 : DD[UD++];
          for (; xD < dD || xD == dD && 0 == sD.len;) {
            if (sD.done) break DD;
            let DD = Math.min(sD.len, dD - xD);
            KD(kD, DD, -1);
            let UD = -1 == sD.ins ? -1 : 0 == sD.off ? sD.ins : 0;
            KD(JD, DD, UD), UD > 0 && ED(FD, JD, sD.text), sD.forward(DD), xD += DD
          }
          let uD = DD[UD++];
          for (; xD < uD;) {
            if (sD.done) break DD;
            let DD = Math.min(sD.len, uD - xD);
            KD(JD, DD, -1), KD(kD, DD, -1 == sD.ins ? -1 : 0 == sD.off ? sD.ins : 0), sD.forward(DD), xD += DD
          }
        }
        return {
          changes: new mD(JD, FD),
          filtered: iD.create(kD)
        }
      }
      toJSON() {
        let DD = [];
        for (let JD = 0; JD < this.sections.length; JD += 2) {
          let FD = this.sections[JD],
            kD = this.sections[JD + 1];
          kD < 0 ? DD.push(FD) : 0 == kD ? DD.push([FD]) : DD.push([FD].concat(this.inserted[JD >> 1].toJSON()))
        }
        return DD
      }
      static of (DD, JD, FD) {
        let kD = [],
          sD = [],
          UD = 0,
          xD = null;

        function dD() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !kD.length) return;
          UD < JD && KD(kD, JD - UD, -1);
          let DD = new mD(kD, sD);
          xD = xD ? xD.compose(DD.map(xD)) : DD, kD = [], sD = [], UD = 0
        }
        return function DD(uD) {
          if (Array.isArray(uD))
            for (let JD of uD) DD(JD);
          else if (uD instanceof mD) {
            if (uD.length != JD) throw new RangeError(`Mismatched change set length (got ${uD.length}, expected ${JD})`);
            dD(), xD = xD ? xD.compose(uD.map(xD)) : uD
          } else {
            let {
              from: DD,
              to: xD = DD,
              insert: pD
            } = uD;
            if (DD > xD || DD < 0 || xD > JD) throw new RangeError(`Invalid change range ${DD} to ${xD} (in doc of length ${JD})`);
            let zD = pD ? "string" == typeof pD ? hD.of(pD.split(FD || bD)) : pD : hD.empty,
              jD = zD.length;
            if (DD == xD && 0 == jD) return;
            DD < UD && dD(), DD > UD && KD(kD, DD - UD, -1), KD(kD, xD - DD, jD), ED(sD, kD, zD), UD = xD
          }
        }(DD), dD(!xD), xD
      }
      static empty(DD) {
        return new mD(DD ? [DD, -1] : [], [])
      }
      static fromJSON(DD) {
        if (!Array.isArray(DD)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let JD = [],
          FD = [];
        for (let kD = 0; kD < DD.length; kD++) {
          let sD = DD[kD];
          if ("number" == typeof sD) JD.push(sD, -1);
          else {
            if (!Array.isArray(sD) || "number" != typeof sD[0] || sD.some(((DD, JD) => JD && "string" != typeof DD))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == sD.length) JD.push(sD[0], 0);
            else {
              for (; FD.length < kD;) FD.push(hD.empty);
              FD[kD] = hD.of(sD.slice(1)), JD.push(sD[0], FD[kD].length)
            }
          }
        }
        return new mD(JD, FD)
      }
      static createSet(DD, JD) {
        return new mD(DD, JD)
      }
    }

    function KD(DD, JD, FD) {
      let kD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == JD && FD <= 0) return;
      let sD = DD.length - 2;
      sD >= 0 && FD <= 0 && FD == DD[sD + 1] ? DD[sD] += JD : sD >= 0 && 0 == JD && 0 == DD[sD] ? DD[sD + 1] += FD : kD ? (DD[sD] += JD, DD[sD + 1] += FD) : DD.push(JD, FD)
    }

    function ED(DD, JD, FD) {
      if (0 == FD.length) return;
      let kD = JD.length - 2 >> 1;
      if (kD < DD.length) DD[DD.length - 1] = DD[DD.length - 1].append(FD);
      else {
        for (; DD.length < kD;) DD.push(hD.empty);
        DD.push(FD)
      }
    }

    function YD(DD, JD, FD) {
      let kD = DD.inserted;
      for (let sD = 0, UD = 0, xD = 0; xD < DD.sections.length;) {
        let dD = DD.sections[xD++],
          uD = DD.sections[xD++];
        if (uD < 0) sD += dD, UD += dD;
        else {
          let pD = sD,
            zD = UD,
            jD = hD.empty;
          for (; pD += dD, zD += uD, uD && kD && (jD = jD.append(kD[xD - 2 >> 1])), !(FD || xD == DD.sections.length || DD.sections[xD + 1] < 0);) dD = DD.sections[xD++], uD = DD.sections[xD++];
          JD(sD, pD, UD, zD, jD), sD = pD, UD = zD
        }
      }
    }

    function MD(DD, JD, FD) {
      let kD = [],
        sD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        UD = new aD(DD),
        xD = new aD(JD),
        dD = 0;
      for (let uD = -1;;) {
        if (++dD > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (UD.done && xD.len || xD.done && UD.len) throw new Error("Mismatched change set lengths");
        if (-1 == UD.ins && -1 == xD.ins) {
          let DD = Math.min(UD.len, xD.len);
          KD(kD, DD, -1), UD.forward(DD), xD.forward(DD)
        } else if (xD.ins >= 0 && (UD.ins < 0 || uD == UD.i || 0 == UD.off && (xD.len < UD.len || xD.len == UD.len && !FD))) {
          let DD = xD.len;
          for (KD(kD, xD.ins, -1); DD;) {
            if (++dD > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let JD = Math.min(UD.len, DD);
            UD.ins >= 0 && uD < UD.i && UD.len <= JD && (KD(kD, 0, UD.ins), sD && ED(sD, kD, UD.text), uD = UD.i), UD.forward(JD), DD -= JD
          }
          xD.next()
        } else {
          if (!(UD.ins >= 0)) {
            if (UD.done && xD.done) return sD ? mD.createSet(kD, sD) : iD.create(kD);
            throw new Error("Mismatched change set lengths")
          } {
            let DD = 0,
              JD = UD.len;
            for (; JD;) {
              if (++dD > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == xD.ins) {
                let FD = Math.min(JD, xD.len);
                DD += FD, JD -= FD, xD.forward(FD)
              } else {
                if (!(0 == xD.ins && xD.len < JD)) break;
                JD -= xD.len, xD.next()
              }
            }
            KD(kD, DD, uD < UD.i ? UD.ins : 0), sD && uD < UD.i && ED(sD, kD, UD.text), uD = UD.i, UD.forward(UD.len - JD)
          }
        }
      }
    }

    function ND(DD, JD) {
      let FD = [],
        kD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        sD = new aD(DD),
        UD = new aD(JD),
        xD = 0;
      for (let dD = !1;;) {
        if (++xD > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (sD.done && UD.done) return kD ? mD.createSet(FD, kD) : iD.create(FD);
        if (0 == sD.ins) KD(FD, sD.len, 0, dD), sD.next();
        else if (0 != UD.len || UD.done) {
          if (sD.done || UD.done) throw new Error("Mismatched change set lengths");
          {
            let DD = Math.min(sD.len2, UD.len),
              JD = FD.length;
            if (-1 == sD.ins) {
              let JD = -1 == UD.ins ? -1 : UD.off ? 0 : UD.ins;
              KD(FD, DD, JD, dD), kD && JD && ED(kD, FD, UD.text)
            } else - 1 == UD.ins ? (KD(FD, sD.off ? 0 : sD.len, DD, dD), kD && ED(kD, FD, sD.textBit(DD))) : (KD(FD, sD.off ? 0 : sD.len, UD.off ? 0 : UD.ins, dD), kD && !UD.off && ED(kD, FD, UD.text));
            dD = (sD.ins > DD || UD.ins >= 0 && UD.len > DD) && (dD || FD.length > JD), sD.forward2(DD), UD.forward(DD)
          }
        } else KD(FD, 0, UD.ins, dD), kD && ED(kD, FD, UD.text), UD.next()
      }
    }
    class aD {
      constructor(DD) {
        this.set = DD, this.i = 0, this.next()
      }
      next() {
        let {
          sections: DD
        } = this.set;
        this.i < DD.length ? (this.len = DD[this.i++], this.ins = DD[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
      }
      get done() {
        return -2 == this.ins
      }
      get len2() {
        return this.ins < 0 ? this.len : this.ins
      }
      get text() {
        let {
          inserted: DD
        } = this.set, JD = this.i - 2 >> 1;
        return JD >= DD.length ? hD.empty : DD[JD]
      }
      textBit(DD) {
        let {
          inserted: JD
        } = this.set, FD = this.i - 2 >> 1;
        return FD >= JD.length && !DD ? hD.empty : JD[FD].slice(this.off, null == DD ? void 0 : this.off + DD)
      }
      forward(DD) {
        DD == this.len ? this.next() : (this.len -= DD, this.off += DD)
      }
      forward2(DD) {
        -1 == this.ins ? this.forward(DD) : DD == this.ins ? this.next() : (this.ins -= DD, this.off += DD)
      }
    }
    class RD {
      constructor(DD, JD, FD) {
        this.from = DD, this.to = JD, this.flags = FD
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
        let DD = 7 & this.flags;
        return 7 == DD ? null : DD
      }
      get goalColumn() {
        let DD = this.flags >> 6;
        return 16777215 == DD ? void 0 : DD
      }
      map(DD) {
        let JD, FD, kD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? JD = FD = DD.mapPos(this.from, kD) : (JD = DD.mapPos(this.from, 1), FD = DD.mapPos(this.to, -1)), JD == this.from && FD == this.to ? this : new RD(JD, FD, this.flags)
      }
      extend(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD,
          FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (DD <= this.anchor && JD >= this.anchor) return HD.range(DD, JD, void 0, void 0, FD);
        let kD = Math.abs(DD - this.anchor) > Math.abs(JD - this.anchor) ? DD : JD;
        return HD.range(this.anchor, kD, void 0, void 0, FD)
      }
      eq(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == DD.anchor && this.head == DD.head && this.goalColumn == DD.goalColumn && (!JD || !this.empty || this.assoc == DD.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(DD) {
        if (!DD || "number" != typeof DD.anchor || "number" != typeof DD.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return HD.range(DD.anchor, DD.head)
      }
      static create(DD, JD, FD) {
        return new RD(DD, JD, FD)
      }
    }
    class HD {
      constructor(DD, JD) {
        this.xt = DD, this.mainIndex = JD
      }
      map(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return DD.empty ? this : HD.create(this.xt.map((FD => FD.map(DD, JD))), this.mainIndex)
      }
      eq(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.xt.length != DD.xt.length || this.mainIndex != DD.mainIndex) return !1;
        for (let FD = 0; FD < this.xt.length; FD++)
          if (!this.xt[FD].eq(DD.xt[FD], JD)) return !1;
        return !0
      }
      get main() {
        return this.xt[this.mainIndex]
      }
      asSingle() {
        return 1 == this.xt.length ? this : new HD([this.main], 0)
      }
      addRange(DD) {
        let JD = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return HD.create([DD].concat(this.xt), JD ? 0 : this.mainIndex + 1)
      }
      replaceRange(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          FD = this.xt.slice();
        return FD[JD] = DD, HD.create(FD, this.mainIndex)
      }
      toJSON() {
        return {
          xt: this.xt.map((DD => DD.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(DD) {
        if (!DD || !Array.isArray(DD.xt) || "number" != typeof DD.main || DD.main >= DD.xt.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new HD(DD.xt.map((DD => RD.fromJSON(DD))), DD.main)
      }
      static single(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD;
        return new HD([HD.range(DD, JD)], 0)
      }
      static create(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == DD.length) throw new RangeError("A selection needs at least one range");
        for (let FD = 0, kD = 0; kD < DD.length; kD++) {
          let sD = DD[kD];
          if (sD.empty ? sD.from <= FD : sD.from < FD) return HD.normalized(DD.slice(), JD);
          FD = sD.to
        }
        return new HD(DD, JD)
      }
      static cursor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FD = arguments.length > 2 ? arguments[2] : void 0,
          kD = arguments.length > 3 ? arguments[3] : void 0;
        return RD.create(DD, DD, (0 == JD ? 0 : JD < 0 ? 8 : 16) | (null == FD ? 7 : Math.min(6, FD)) | (null !== kD && void 0 !== kD ? kD : 16777215) << 6)
      }
      static range(DD, JD, FD, kD, sD) {
        let UD = (null !== FD && void 0 !== FD ? FD : 16777215) << 6 | (null == kD ? 7 : Math.min(6, kD));
        return sD || DD == JD || (sD = JD < DD ? 1 : -1), JD < DD ? RD.create(JD, DD, 48 | UD) : RD.create(DD, JD, (sD ? sD < 0 ? 8 : 16 : 0) | UD)
      }
      static normalized(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FD = DD[JD];
        DD.sort(((DD, JD) => DD.from - JD.from)), JD = DD.indexOf(FD);
        for (let kD = 1; kD < DD.length; kD++) {
          let FD = DD[kD],
            sD = DD[kD - 1];
          if (FD.empty ? FD.from <= sD.to : FD.from < sD.to) {
            let UD = sD.from,
              xD = Math.max(FD.to, sD.to);
            kD <= JD && JD--, DD.splice(--kD, 2, FD.anchor > FD.head ? HD.range(xD, UD) : HD.range(UD, xD))
          }
        }
        return new HD(DD, JD)
      }
    }

    function oD(DD, JD) {
      for (let FD of DD.xt)
        if (FD.to > JD) throw new RangeError("Selection points outside of document")
    }
    let gD = 0;
    class vD {
      constructor(DD, JD, FD, kD, sD) {
        this.combine = DD, this.compareInput = JD, this.compare = FD, this.isStatic = kD, this.id = gD++, this.default = DD([]), this.extensions = "function" == typeof sD ? sD(this) : sD
      }
      get reader() {
        return this
      }
      static define() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new vD(DD.combine || (DD => DD), DD.compareInput || ((DD, JD) => DD === JD), DD.compare || (DD.combine ? (DD, JD) => DD === JD : PD), !!DD.static, DD.enables)
      }
      of(DD) {
        return new lD([], this, 0, DD)
      }
      compute(DD, JD) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new lD(DD, this, 1, JD)
      }
      computeN(DD, JD) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new lD(DD, this, 2, JD)
      }
      from(DD, JD) {
        return JD || (JD = DD => DD), this.compute([DD], (FD => JD(FD.field(DD))))
      }
    }

    function PD(DD, JD) {
      return DD == JD || DD.length == JD.length && DD.every(((DD, FD) => DD === JD[FD]))
    }
    class lD {
      constructor(DD, JD, FD, kD) {
        this.dependencies = DD, this.facet = JD, this.type = FD, this.value = kD, this.id = gD++
      }
      dynamicSlot(DD) {
        var JD;
        let FD = this.value,
          kD = this.facet.compareInput,
          sD = this.id,
          UD = DD[sD] >> 1,
          xD = 2 == this.type,
          dD = !1,
          uD = !1,
          pD = [];
        for (let zD of this.dependencies) "doc" == zD ? dD = !0 : "selection" == zD ? uD = !0 : 0 == (1 & (null !== (JD = DD[zD.id]) && void 0 !== JD ? JD : 1)) && pD.push(DD[zD.id]);
        return {
          create: DD => (DD.values[UD] = FD(DD), 1),
          update(DD, JD) {
            if (dD && JD.docChanged || uD && (JD.docChanged || JD.selection) || QD(DD, pD)) {
              let JD = FD(DD);
              if (xD ? !OD(JD, DD.values[UD], kD) : !kD(JD, DD.values[UD])) return DD.values[UD] = JD, 1
            }
            return 0
          },
          reconfigure: (DD, JD) => {
            let dD, uD = JD.config.address[sD];
            if (null != uD) {
              let sD = zJ(JD, uD);
              if (this.dependencies.every((FD => FD instanceof vD ? JD.facet(FD) === DD.facet(FD) : !(FD instanceof WD) || JD.field(FD, !1) == DD.field(FD, !1))) || (xD ? OD(dD = FD(DD), sD, kD) : kD(dD = FD(DD), sD))) return DD.values[UD] = sD, 0
            } else dD = FD(DD);
            return DD.values[UD] = dD, 1
          }
        }
      }
    }

    function OD(DD, JD, FD) {
      if (DD.length != JD.length) return !1;
      for (let kD = 0; kD < DD.length; kD++)
        if (!FD(DD[kD], JD[kD])) return !1;
      return !0
    }

    function QD(DD, JD) {
      let FD = !1;
      for (let kD of JD) 1 & pJ(DD, kD) && (FD = !0);
      return FD
    }

    function XD(DD, JD, FD) {
      let kD = FD.map((JD => DD[JD.id])),
        sD = FD.map((DD => DD.type)),
        UD = kD.filter((DD => !(1 & DD))),
        xD = DD[JD.id] >> 1;

      function dD(DD) {
        let FD = [];
        for (let JD = 0; JD < kD.length; JD++) {
          let UD = zJ(DD, kD[JD]);
          if (2 == sD[JD])
            for (let DD of UD) FD.push(DD);
          else FD.push(UD)
        }
        return JD.combine(FD)
      }
      return {
        create(DD) {
          for (let JD of kD) pJ(DD, JD);
          return DD.values[xD] = dD(DD), 1
        },
        update(DD, FD) {
          if (!QD(DD, UD)) return 0;
          let kD = dD(DD);
          return JD.compare(kD, DD.values[xD]) ? 0 : (DD.values[xD] = kD, 1)
        },
        reconfigure(DD, sD) {
          let UD = QD(DD, kD),
            uD = sD.config.facets[JD.id],
            pD = sD.facet(JD);
          if (uD && !UD && PD(FD, uD)) return DD.values[xD] = pD, 0;
          let zD = dD(DD);
          return JD.compare(zD, pD) ? (DD.values[xD] = pD, 0) : (DD.values[xD] = zD, 1)
        }
      }
    }
    const wD = vD.define({
      static: !0
    });
    class WD {
      constructor(DD, JD, FD, kD, sD) {
        this.id = DD, this.createF = JD, this.updateF = FD, this.compareF = kD, this.spec = sD, this.provides = void 0
      }
      static define(DD) {
        let JD = new WD(gD++, DD.create, DD.update, DD.compare || ((DD, JD) => DD === JD), DD);
        return DD.provide && (JD.provides = DD.provide(JD)), JD
      }
      create(DD) {
        let JD = DD.facet(wD).find((DD => DD.field == this));
        return ((null === JD || void 0 === JD ? void 0 : JD.create) || this.createF)(DD)
      }
      slot(DD) {
        let JD = DD[this.id] >> 1;
        return {
          create: DD => (DD.values[JD] = this.create(DD), 1),
          update: (DD, FD) => {
            let kD = DD.values[JD],
              sD = this.updateF(kD, FD);
            return this.compareF(kD, sD) ? 0 : (DD.values[JD] = sD, 1)
          },
          reconfigure: (DD, FD) => {
            let kD, sD = DD.facet(wD),
              UD = FD.facet(wD);
            return (kD = sD.find((DD => DD.field == this))) && kD != UD.find((DD => DD.field == this)) ? (DD.values[JD] = kD.create(DD), 1) : null != FD.config.address[this.id] ? (DD.values[JD] = FD.field(this), 0) : (DD.values[JD] = this.create(DD), 1)
          }
        }
      }
      init(DD) {
        return [this, wD.of({
          field: this,
          create: DD
        })]
      }
      get extension() {
        return this
      }
    }
    const AD = 4,
      DJ = 3,
      JJ = 2,
      FJ = 1;

    function kJ(DD) {
      return JD => new UJ(JD, DD)
    }
    const sJ = {
      highest: kJ(0),
      high: kJ(FJ),
      default: kJ(JJ),
      low: kJ(DJ),
      lowest: kJ(AD)
    };
    class UJ {
      constructor(DD, JD) {
        this.inner = DD, this.prec = JD
      }
    }
    class xJ {
      of(DD) {
        return new dJ(this, DD)
      }
      reconfigure(DD) {
        return xJ.reconfigure.of({
          compartment: this,
          extension: DD
        })
      }
      get(DD) {
        return DD.config.compartments.get(this)
      }
    }
    class dJ {
      constructor(DD, JD) {
        this.compartment = DD, this.inner = JD
      }
    }
    class uJ {
      constructor(DD, JD, FD, kD, sD, UD) {
        for (this.base = DD, this.compartments = JD, this.dynamicSlots = FD, this.address = kD, this.staticValues = sD, this.facets = UD, this.statusTemplate = []; this.statusTemplate.length < FD.length;) this.statusTemplate.push(0)
      }
      staticFacet(DD) {
        let JD = this.address[DD.id];
        return null == JD ? DD.default : this.staticValues[JD >> 1]
      }
      static resolve(DD, JD, FD) {
        let kD = [],
          sD = Object.create(null),
          UD = new Map;
        for (let jD of function(DD, JD, FD) {
            let kD = [
                [],
                [],
                [],
                [],
                []
              ],
              sD = new Map;

            function UD(DD, xD) {
              let dD = sD.get(DD);
              if (null != dD) {
                if (dD <= xD) return;
                let JD = kD[dD].indexOf(DD);
                JD > -1 && kD[dD].splice(JD, 1), DD instanceof dJ && FD.delete(DD.compartment)
              }
              if (sD.set(DD, xD), Array.isArray(DD))
                for (let JD of DD) UD(JD, xD);
              else if (DD instanceof dJ) {
                if (FD.has(DD.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let kD = JD.get(DD.compartment) || DD.inner;
                FD.set(DD.compartment, kD), UD(kD, xD)
              } else if (DD instanceof UJ) UD(DD.inner, DD.prec);
              else if (DD instanceof WD) kD[xD].push(DD), DD.provides && UD(DD.provides, xD);
              else if (DD instanceof lD) kD[xD].push(DD), DD.facet.extensions && UD(DD.facet.extensions, JJ);
              else {
                let JD = DD.extension;
                if (!JD) throw new Error(`Unrecognized extension value in extension set (${DD}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                UD(JD, xD)
              }
            }
            return UD(DD, JJ), kD.reduce(((DD, JD) => DD.concat(JD)))
          }(DD, JD, UD)) jD instanceof WD ? kD.push(jD) : (sD[jD.facet.id] || (sD[jD.facet.id] = [])).push(jD);
        let xD = Object.create(null),
          dD = [],
          uD = [];
        for (let jD of kD) xD[jD.id] = uD.length << 1, uD.push((DD => jD.slot(DD)));
        let pD = null === FD || void 0 === FD ? void 0 : FD.config.facets;
        for (let jD in sD) {
          let DD = sD[jD],
            JD = DD[0].facet,
            kD = pD && pD[jD] || [];
          if (DD.every((DD => 0 == DD.type)))
            if (xD[JD.id] = dD.length << 1 | 1, PD(kD, DD)) dD.push(FD.facet(JD));
            else {
              let kD = JD.combine(DD.map((DD => DD.value)));
              dD.push(FD && JD.compare(kD, FD.facet(JD)) ? FD.facet(JD) : kD)
            }
          else {
            for (let JD of DD) 0 == JD.type ? (xD[JD.id] = dD.length << 1 | 1, dD.push(JD.value)) : (xD[JD.id] = uD.length << 1, uD.push((DD => JD.dynamicSlot(DD))));
            xD[JD.id] = uD.length << 1, uD.push((FD => XD(FD, JD, DD)))
          }
        }
        let zD = uD.map((DD => DD(xD)));
        return new uJ(DD, UD, zD, xD, dD, sD)
      }
    }

    function pJ(DD, JD) {
      if (1 & JD) return 2;
      let FD = JD >> 1,
        kD = DD.status[FD];
      if (4 == kD) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & kD) return kD;
      DD.status[FD] = 4;
      let sD = DD.computeSlot(DD, DD.config.dynamicSlots[FD]);
      return DD.status[FD] = 2 | sD
    }

    function zJ(DD, JD) {
      return 1 & JD ? DD.config.staticValues[JD >> 1] : DD.values[JD >> 1]
    }
    const jJ = vD.define(),
      tJ = vD.define({
        combine: DD => DD.some((DD => DD)),
        static: !0
      }),
      eJ = vD.define({
        combine: DD => DD.length ? DD[0] : void 0,
        static: !0
      }),
      yJ = vD.define(),
      hJ = vD.define(),
      rJ = vD.define(),
      GJ = vD.define({
        combine: DD => !!DD.length && DD[0]
      });
    class BJ {
      constructor(DD, JD) {
        this.type = DD, this.value = JD
      }
      static define() {
        return new LJ
      }
    }
    class LJ {
      of(DD) {
        return new BJ(this, DD)
      }
    }
    class SJ {
      constructor(DD) {
        this.map = DD
      }
      of(DD) {
        return new fJ(this, DD)
      }
    }
    class fJ {
      constructor(DD, JD) {
        this.type = DD, this.value = JD
      }
      map(DD) {
        let JD = this.type.map(this.value, DD);
        return void 0 === JD ? void 0 : JD == this.value ? this : new fJ(this.type, JD)
      }
      is(DD) {
        return this.type == DD
      }
      static define() {
        return new SJ((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (DD => DD))
      }
      static mapEffects(DD, JD) {
        if (!DD.length) return DD;
        let FD = [];
        for (let kD of DD) {
          let DD = kD.map(JD);
          DD && FD.push(DD)
        }
        return FD
      }
    }
    fJ.reconfigure = fJ.define(), fJ.appendConfig = fJ.define();
    class nJ {
      constructor(DD, JD, FD, kD, sD, UD) {
        this.startState = DD, this.changes = JD, this.selection = FD, this.effects = kD, this.annotations = sD, this.scrollIntoView = UD, this._doc = null, this._state = null, FD && oD(FD, JD.newLength), sD.some((DD => DD.type == nJ.time)) || (this.annotations = sD.concat(nJ.time.of(Date.now())))
      }
      static create(DD, JD, FD, kD, sD, UD) {
        return new nJ(DD, JD, FD, kD, sD, UD)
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
      annotation(DD) {
        for (let JD of this.annotations)
          if (JD.type == DD) return JD.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(DD) {
        let JD = this.annotation(nJ.userEvent);
        return !(!JD || !(JD == DD || JD.length > DD.length && JD.slice(0, DD.length) == DD && "." == JD[DD.length]))
      }
    }

    function qJ(DD, JD) {
      let FD = [];
      for (let kD = 0, sD = 0;;) {
        let UD, xD;
        if (kD < DD.length && (sD == JD.length || JD[sD] >= DD[kD])) UD = DD[kD++], xD = DD[kD++];
        else {
          if (!(sD < JD.length)) return FD;
          UD = JD[sD++], xD = JD[sD++]
        }!FD.length || FD[FD.length - 1] < UD ? FD.push(UD, xD) : FD[FD.length - 1] < xD && (FD[FD.length - 1] = xD)
      }
    }

    function IJ(DD, JD, FD) {
      var kD;
      let sD, UD, xD;
      return FD ? (sD = JD.changes, UD = mD.empty(JD.changes.length), xD = DD.changes.compose(JD.changes)) : (sD = JD.changes.map(DD.changes), UD = DD.changes.mapDesc(JD.changes, !0), xD = DD.changes.compose(sD)), {
        changes: xD,
        selection: JD.selection ? JD.selection.map(UD) : null === (kD = DD.selection) || void 0 === kD ? void 0 : kD.map(sD),
        effects: fJ.mapEffects(DD.effects, sD).concat(fJ.mapEffects(JD.effects, UD)),
        annotations: DD.annotations.length ? DD.annotations.concat(JD.annotations) : JD.annotations,
        scrollIntoView: DD.scrollIntoView || JD.scrollIntoView
      }
    }

    function cJ(DD, JD, FD) {
      let kD = JD.selection,
        sD = VJ(JD.annotations);
      return JD.userEvent && (sD = sD.concat(nJ.userEvent.of(JD.userEvent))), {
        changes: JD.changes instanceof mD ? JD.changes : mD.of(JD.changes || [], FD, DD.facet(eJ)),
        selection: kD && (kD instanceof HD ? kD : HD.single(kD.anchor, kD.head)),
        effects: VJ(JD.effects),
        annotations: sD,
        scrollIntoView: !!JD.scrollIntoView
      }
    }

    function CJ(DD, JD, FD) {
      let kD = cJ(DD, JD.length ? JD[0] : {}, DD.doc.length);
      JD.length && !1 === JD[0].filter && (FD = !1);
      for (let UD = 1; UD < JD.length; UD++) {
        !1 === JD[UD].filter && (FD = !1);
        let sD = !!JD[UD].sequential;
        kD = IJ(kD, cJ(DD, JD[UD], sD ? kD.changes.newLength : DD.doc.length), sD)
      }
      let sD = nJ.create(DD, kD.changes, kD.selection, kD.effects, kD.annotations, kD.scrollIntoView);
      return function(DD) {
        let JD = DD.startState,
          FD = JD.facet(rJ),
          kD = DD;
        for (let sD = FD.length - 1; sD >= 0; sD--) {
          let UD = FD[sD](DD);
          UD && Object.keys(UD).length && (kD = IJ(kD, cJ(JD, UD, DD.changes.newLength), !0))
        }
        return kD == DD ? DD : nJ.create(JD, DD.changes, DD.selection, kD.effects, kD.annotations, kD.scrollIntoView)
      }(FD ? function(DD) {
        let JD = DD.startState,
          FD = !0;
        for (let sD of JD.facet(yJ)) {
          let JD = sD(DD);
          if (!1 === JD) {
            FD = !1;
            break
          }
          Array.isArray(JD) && (FD = !0 === FD ? JD : qJ(FD, JD))
        }
        if (!0 !== FD) {
          let kD, sD;
          if (!1 === FD) sD = DD.changes.invertedDesc, kD = mD.empty(JD.doc.length);
          else {
            let JD = DD.changes.filter(FD);
            kD = JD.changes, sD = JD.filtered.mapDesc(JD.changes).invertedDesc
          }
          DD = nJ.create(JD, kD, DD.selection && DD.selection.map(sD), fJ.mapEffects(DD.effects, sD), DD.annotations, DD.scrollIntoView)
        }
        let kD = JD.facet(hJ);
        for (let sD = kD.length - 1; sD >= 0; sD--) {
          let FD = kD[sD](DD);
          DD = FD instanceof nJ ? FD : Array.isArray(FD) && 1 == FD.length && FD[0] instanceof nJ ? FD[0] : CJ(JD, VJ(FD), !1)
        }
        return DD
      }(sD) : sD)
    }
    nJ.time = BJ.define(), nJ.userEvent = BJ.define(), nJ.addToHistory = BJ.define(), nJ.remote = BJ.define();
    const ZJ = [];

    function VJ(DD) {
      return null == DD ? ZJ : Array.isArray(DD) ? DD : [DD]
    }
    var bJ = function(DD) {
      return DD[DD.Word = 0] = "Word", DD[DD.Space = 1] = "Space", DD[DD.Other = 2] = "Other", DD
    }(bJ || (bJ = {}));
    const TJ = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let iJ;
    try {
      iJ = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (FF) {}

    function mJ(DD) {
      return JD => {
        if (!/\S/.test(JD)) return bJ.Space;
        if (function(DD) {
            if (iJ) return iJ.test(DD);
            for (let JD = 0; JD < DD.length; JD++) {
              let FD = DD[JD];
              if (/\w/.test(FD) || FD > "\x80" && (FD.toUpperCase() != FD.toLowerCase() || TJ.test(FD))) return !0
            }
            return !1
          }(JD)) return bJ.Word;
        for (let FD = 0; FD < DD.length; FD++)
          if (JD.indexOf(DD[FD]) > -1) return bJ.Word;
        return bJ.Other
      }
    }
    class KJ {
      constructor(DD, JD, FD, kD, sD, UD) {
        this.config = DD, this.doc = JD, this.selection = FD, this.values = kD, this.status = DD.statusTemplate.slice(), this.computeSlot = sD, UD && (UD._state = this);
        for (let xD = 0; xD < this.config.dynamicSlots.length; xD++) pJ(this, xD << 1);
        this.computeSlot = null
      }
      field(DD) {
        let JD = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          FD = this.config.address[DD.id];
        if (null != FD) return pJ(this, FD), zJ(this, FD);
        if (JD) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
        return CJ(this, JD, !0)
      }
      applyTransaction(DD) {
        let JD, FD = this.config,
          {
            base: kD,
            compartments: sD
          } = FD;
        for (let xD of DD.effects) xD.is(xJ.reconfigure) ? (FD && (sD = new Map, FD.compartments.forEach(((DD, JD) => sD.set(JD, DD))), FD = null), sD.set(xD.value.compartment, xD.value.extension)) : xD.is(fJ.reconfigure) ? (FD = null, kD = xD.value) : xD.is(fJ.appendConfig) && (FD = null, kD = VJ(kD).concat(xD.value));
        if (FD) JD = DD.startState.values.slice();
        else {
          FD = uJ.resolve(kD, sD, this), JD = new KJ(FD, this.doc, this.selection, FD.dynamicSlots.map((() => null)), ((DD, JD) => JD.reconfigure(DD, this)), null).values
        }
        let UD = DD.startState.facet(tJ) ? DD.newSelection : DD.newSelection.asSingle();
        new KJ(FD, DD.newDoc, UD, JD, ((JD, FD) => FD.update(JD, DD)), DD)
      }
      replaceSelection(DD) {
        return "string" == typeof DD && (DD = this.toText(DD)), this.changeByRange((JD => ({
          changes: {
            from: JD.from,
            to: JD.to,
            insert: DD
          },
          range: HD.cursor(JD.from + DD.length)
        })))
      }
      changeByRange(DD) {
        let JD = this.selection,
          FD = DD(JD.xt[0]),
          kD = this.changes(FD.changes),
          sD = [FD.range],
          UD = VJ(FD.effects);
        for (let xD = 1; xD < JD.xt.length; xD++) {
          let FD = DD(JD.xt[xD]),
            dD = this.changes(FD.changes),
            uD = dD.map(kD);
          for (let DD = 0; DD < xD; DD++) sD[DD] = sD[DD].map(uD);
          let pD = kD.mapDesc(dD, !0);
          sD.push(FD.range.map(pD)), kD = kD.compose(uD), UD = fJ.mapEffects(UD, uD).concat(fJ.mapEffects(VJ(FD.effects), pD))
        }
        return {
          changes: kD,
          selection: HD.create(sD, JD.mainIndex),
          effects: UD
        }
      }
      changes() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return DD instanceof mD ? DD : mD.of(DD, this.doc.length, this.facet(KJ.lineSeparator))
      }
      toText(DD) {
        return hD.of(DD.split(this.facet(KJ.lineSeparator) || bD))
      }
      sliceDoc() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(DD, JD, this.lineBreak)
      }
      facet(DD) {
        let JD = this.config.address[DD.id];
        return null == JD ? DD.default : (pJ(this, JD), zJ(this, JD))
      }
      toJSON(DD) {
        let JD = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (DD)
          for (let FD in DD) {
            let kD = DD[FD];
            kD instanceof WD && null != this.config.address[kD.id] && (JD[FD] = kD.spec.toJSON(this.field(DD[FD]), this))
          }
        return JD
      }
      static fromJSON(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          FD = arguments.length > 2 ? arguments[2] : void 0;
        if (!DD || "string" != typeof DD.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let kD = [];
        if (FD)
          for (let sD in FD)
            if (Object.prototype.hasOwnProperty.call(DD, sD)) {
              let JD = FD[sD],
                UD = DD[sD];
              kD.push(JD.init((DD => JD.spec.fromJSON(UD, DD))))
            } return KJ.create({
          doc: DD.doc,
          selection: HD.fromJSON(DD.selection),
          extensions: JD.extensions ? kD.concat([JD.extensions]) : kD
        })
      }
      static create() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          JD = uJ.resolve(DD.extensions || [], new Map),
          FD = DD.doc instanceof hD ? DD.doc : hD.of((DD.doc || "").split(JD.staticFacet(KJ.lineSeparator) || bD)),
          kD = DD.selection ? DD.selection instanceof HD ? DD.selection : HD.single(DD.selection.anchor, DD.selection.head) : HD.single(0);
        return oD(kD, FD.length), JD.staticFacet(tJ) || (kD = kD.asSingle()), new KJ(JD, FD, kD, JD.dynamicSlots.map((() => null)), ((DD, JD) => JD.create(DD)), null)
      }
      get tabSize() {
        return this.facet(KJ.tabSize)
      }
      get lineBreak() {
        return this.facet(KJ.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(GJ)
      }
      phrase(DD) {
        for (var JD = arguments.length, FD = new Array(JD > 1 ? JD - 1 : 0), kD = 1; kD < JD; kD++) FD[kD - 1] = arguments[kD];
        for (let sD of this.facet(KJ.phrases))
          if (Object.prototype.hasOwnProperty.call(sD, DD)) {
            DD = sD[DD];
            break
          } return FD.length && (DD = DD.replace(/\$(\$|\d*)/g, ((DD, JD) => {
          if ("$" == JD) return "$";
          let kD = +(JD || 1);
          return !kD || kD > FD.length ? DD : FD[kD - 1]
        }))), DD
      }
      languageDataAt(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          kD = [];
        for (let sD of this.facet(jJ))
          for (let UD of sD(this, JD, FD)) Object.prototype.hasOwnProperty.call(UD, DD) && kD.push(UD[DD]);
        return kD
      }
      charCategorizer(DD) {
        let JD = this.languageDataAt("wordChars", DD);
        return mJ(JD.length ? JD[0] : "")
      }
      wordAt(DD) {
        let {
          text: JD,
          from: FD,
          length: kD
        } = this.doc.lineAt(DD), sD = this.charCategorizer(DD), UD = DD - FD, xD = DD - FD;
        for (; UD > 0;) {
          let DD = cD(JD, UD, !1);
          if (sD(JD.slice(DD, UD)) != bJ.Word) break;
          UD = DD
        }
        for (; xD < kD;) {
          let DD = cD(JD, xD);
          if (sD(JD.slice(xD, DD)) != bJ.Word) break;
          xD = DD
        }
        return UD == xD ? null : HD.range(UD + FD, xD + FD)
      }
    }

    function EJ(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        kD = {};
      for (let sD of DD)
        for (let DD of Object.keys(sD)) {
          let JD = sD[DD],
            UD = kD[DD];
          if (void 0 === UD) kD[DD] = JD;
          else if (UD === JD || void 0 === JD);
          else {
            if (!Object.hasOwnProperty.call(FD, DD)) throw new Error("Config merge conflict for field " + DD);
            kD[DD] = FD[DD](UD, JD)
          }
        }
      for (let sD in JD) void 0 === kD[sD] && (kD[sD] = JD[sD]);
      return kD
    }
    KJ.allowMultipleSelections = tJ, KJ.tabSize = vD.define({
      combine: DD => DD.length ? DD[0] : 4
    }), KJ.lineSeparator = eJ, KJ.readOnly = GJ, KJ.phrases = vD.define({
      compare(DD, JD) {
        let FD = Object.keys(DD),
          kD = Object.keys(JD);
        return FD.length == kD.length && FD.every((FD => DD[FD] == JD[FD]))
      }
    }), KJ.languageData = jJ, KJ.changeFilter = yJ, KJ.transactionFilter = hJ, KJ.transactionExtender = rJ, xJ.reconfigure = fJ.define();
    class YJ {
      eq(DD) {
        return this == DD
      }
      range(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD;
        return NJ.create(DD, JD, this)
      }
    }

    function MJ(DD, JD) {
      return DD == JD || DD.constructor == JD.constructor && DD.eq(JD)
    }
    YJ.prototype.startSide = YJ.prototype.endSide = 0, YJ.prototype.point = !1, YJ.prototype.mapMode = TD.TrackDel;
    class NJ {
      constructor(DD, JD, FD) {
        this.from = DD, this.to = JD, this.value = FD
      }
      static create(DD, JD, FD) {
        return new NJ(DD, JD, FD)
      }
    }

    function aJ(DD, JD) {
      return DD.from - JD.from || DD.value.startSide - JD.value.startSide
    }
    class RJ {
      constructor(DD, JD, FD, kD) {
        this.from = DD, this.to = JD, this.value = FD, this.rFD = kD
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(DD, JD, FD) {
        let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          sD = FD ? this.to : this.from;
        for (let UD = kD, xD = sD.length;;) {
          if (UD == xD) return UD;
          let kD = UD + xD >> 1,
            dD = sD[kD] - DD || (FD ? this.value[kD].endSide : this.value[kD].startSide) - JD;
          if (kD == UD) return dD >= 0 ? UD : xD;
          dD >= 0 ? xD = kD : UD = kD + 1
        }
      }
      between(DD, JD, FD, kD) {
        for (let sD = this.findIndex(JD, -1e9, !0), UD = this.findIndex(FD, 1e9, !1, sD); sD < UD; sD++)
          if (!1 === kD(this.from[sD] + DD, this.to[sD] + DD, this.value[sD])) return !1
      }
      map(DD, JD) {
        let FD = [],
          kD = [],
          sD = [],
          UD = -1,
          xD = -1;
        for (let dD = 0; dD < this.value.length; dD++) {
          let uD, pD, zD = this.value[dD],
            jD = this.from[dD] + DD,
            tD = this.to[dD] + DD;
          if (jD == tD) {
            let DD = JD.mapPos(jD, zD.startSide, zD.mapMode);
            if (null == DD) continue;
            if (uD = pD = DD, zD.startSide != zD.endSide && (pD = JD.mapPos(jD, zD.endSide), pD < uD)) continue
          } else if (uD = JD.mapPos(jD, zD.startSide), pD = JD.mapPos(tD, zD.endSide), uD > pD || uD == pD && zD.startSide > 0 && zD.endSide <= 0) continue;
          (pD - uD || zD.endSide - zD.startSide) < 0 || (UD < 0 && (UD = uD), zD.point && (xD = Math.max(xD, pD - uD)), FD.push(zD), kD.push(uD - UD), sD.push(pD - UD))
        }
        return {
          mapped: FD.length ? new RJ(kD, sD, FD, xD) : null,
          pos: UD
        }
      }
    }
    class HJ {
      constructor(DD, JD, FD, kD) {
        this.chunkPos = DD, this.chunk = JD, this.nextLayer = FD, this.rFD = kD
      }
      static create(DD, JD, FD, kD) {
        return new HJ(DD, JD, FD, kD)
      }
      get length() {
        let DD = this.chunk.length - 1;
        return DD < 0 ? 0 : Math.max(this.chunkEnd(DD), this.nextLayer.length)
      }
      get size() {
        if (this.isEmpty) return 0;
        let DD = this.nextLayer.size;
        for (let JD of this.chunk) DD += JD.value.length;
        return DD
      }
      chunkEnd(DD) {
        return this.chunkPos[DD] + this.chunk[DD].length
      }
      update(DD) {
        let {
          add: JD = [],
          sort: FD = !1,
          filterFrom: kD = 0,
          filterTo: sD = this.length
        } = DD, UD = DD.filter;
        if (0 == JD.length && !UD) return this;
        if (FD && (JD = JD.slice().sort(aJ)), this.isEmpty) return JD.length ? HJ.of(JD) : this;
        let xD = new vJ(this, null, -1).goto(0),
          dD = 0,
          uD = [],
          pD = new oJ;
        for (; xD.value || dD < JD.length;)
          if (dD < JD.length && (xD.from - JD[dD].from || xD.startSide - JD[dD].value.startSide) >= 0) {
            let DD = JD[dD++];
            pD.addInner(DD.from, DD.to, DD.value) || uD.push(DD)
          } else 1 == xD.rangeIndex && xD.chunkIndex < this.chunk.length && (dD == JD.length || this.chunkEnd(xD.chunkIndex) < JD[dD].from) && (!UD || kD > this.chunkEnd(xD.chunkIndex) || sD < this.chunkPos[xD.chunkIndex]) && pD.addChunk(this.chunkPos[xD.chunkIndex], this.chunk[xD.chunkIndex]) ? xD.nextChunk() : ((!UD || kD > xD.to || sD < xD.from || UD(xD.from, xD.to, xD.value)) && (pD.addInner(xD.from, xD.to, xD.value) || uD.push(NJ.create(xD.from, xD.to, xD.value))), xD.next());
        return pD.finishInner(this.nextLayer.isEmpty && !uD.length ? HJ.empty : this.nextLayer.update({
          add: uD,
          filter: UD,
          filterFrom: kD,
          filterTo: sD
        }))
      }
      map(DD) {
        if (DD.empty || this.isEmpty) return this;
        let JD = [],
          FD = [],
          kD = -1;
        for (let UD = 0; UD < this.chunk.length; UD++) {
          let sD = this.chunkPos[UD],
            xD = this.chunk[UD],
            dD = DD.touchesRange(sD, sD + xD.length);
          if (!1 === dD) kD = Math.max(kD, xD.rFD), JD.push(xD), FD.push(DD.mapPos(sD));
          else if (!0 === dD) {
            let {
              mapped: UD,
              pos: dD
            } = xD.map(sD, DD);
            UD && (kD = Math.max(kD, UD.rFD), JD.push(UD), FD.push(dD))
          }
        }
        let sD = this.nextLayer.map(DD);
        return 0 == JD.length ? sD : new HJ(FD, JD, sD || HJ.empty, kD)
      }
      between(DD, JD, FD) {
        if (!this.isEmpty) {
          for (let kD = 0; kD < this.chunk.length; kD++) {
            let sD = this.chunkPos[kD],
              UD = this.chunk[kD];
            if (JD >= sD && DD <= sD + UD.length && !1 === UD.between(sD, DD - sD, JD - sD, FD)) return
          }
          this.nextLayer.between(DD, JD, FD)
        }
      }
      iter() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return PJ.from([this]).goto(DD)
      }
      get isEmpty() {
        return this.nextLayer == this
      }
      static iter(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return PJ.from(DD).goto(JD)
      }
      static compare(DD, JD, FD, kD) {
        let sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          UD = DD.filter((DD => DD.rFD > 0 || !DD.isEmpty && DD.rFD >= sD)),
          xD = JD.filter((DD => DD.rFD > 0 || !DD.isEmpty && DD.rFD >= sD)),
          dD = gJ(UD, xD, FD),
          uD = new OJ(UD, dD, sD),
          pD = new OJ(xD, dD, sD);
        FD.iterGaps(((DD, JD, FD) => QJ(uD, DD, pD, JD, FD, kD))), FD.empty && 0 == FD.length && QJ(uD, 0, pD, 0, 0, kD)
      }
      static eq(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          kD = arguments.length > 3 ? arguments[3] : void 0;
        null == kD && (kD = 999999999);
        let sD = DD.filter((DD => !DD.isEmpty && JD.indexOf(DD) < 0)),
          UD = JD.filter((JD => !JD.isEmpty && DD.indexOf(JD) < 0));
        if (sD.length != UD.length) return !1;
        if (!sD.length) return !0;
        let xD = gJ(sD, UD),
          dD = new OJ(sD, xD, 0).goto(FD),
          uD = new OJ(UD, xD, 0).goto(FD);
        for (;;) {
          if (dD.to != uD.to || !XJ(dD.active, uD.active) || dD.point && (!uD.point || !MJ(dD.point, uD.point))) return !1;
          if (dD.to > kD) return !0;
          dD.next(), uD.next()
        }
      }
      static spans(DD, JD, FD, kD) {
        let sD = new OJ(DD, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(JD),
          UD = JD,
          xD = sD.openStart;
        for (;;) {
          let DD = Math.min(sD.to, FD);
          if (sD.point) {
            let FD = sD.activeForPoint(sD.to),
              dD = sD.pointFrom < JD ? FD.length + 1 : sD.point.startSide < 0 ? FD.length : Math.min(FD.length, xD);
            kD.point(UD, DD, sD.point, FD, dD, sD.pointRank), xD = Math.min(sD.openEnd(DD), FD.length)
          } else DD > UD && (kD.span(UD, DD, sD.active, xD), xD = sD.openEnd(DD));
          if (sD.to > FD) return xD + (sD.point && sD.to > FD ? 1 : 0);
          UD = sD.to, sD.next()
        }
      }
      static of (DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FD = new oJ;
        for (let kD of DD instanceof NJ ? [DD] : JD ? function(DD) {
            if (DD.length > 1)
              for (let JD = DD[0], FD = 1; FD < DD.length; FD++) {
                let kD = DD[FD];
                if (aJ(JD, kD) > 0) return DD.slice().sort(aJ);
                JD = kD
              }
            return DD
          }(DD) : DD) FD.add(kD.from, kD.to, kD.value);
        return FD.finish()
      }
      static join(DD) {
        if (!DD.length) return HJ.empty;
        let JD = DD[DD.length - 1];
        for (let FD = DD.length - 2; FD >= 0; FD--)
          for (let kD = DD[FD]; kD != HJ.empty; kD = kD.nextLayer) JD = new HJ(kD.chunkPos, kD.chunk, JD, Math.max(kD.rFD, JD.rFD));
        return JD
      }
    }
    HJ.empty = new HJ([], [], null, -1), HJ.empty.nextLayer = HJ.empty;
    class oJ {
      finishChunk(DD) {
        this.chunks.push(new RJ(this.from, this.to, this.value, this.rFD)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.rFD), this.rFD = -1, DD && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.rFD = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(DD, JD, FD) {
        this.addInner(DD, JD, FD) || (this.nextLayer || (this.nextLayer = new oJ)).add(DD, JD, FD)
      }
      addInner(DD, JD, FD) {
        let kD = DD - this.lastTo || FD.startSide - this.last.endSide;
        if (kD <= 0 && (DD - this.lastFrom || FD.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(kD < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = DD), this.from.push(DD - this.chunkStart), this.to.push(JD - this.chunkStart), this.last = FD, this.lastFrom = DD, this.lastTo = JD, this.value.push(FD), FD.point && (this.rFD = Math.max(this.rFD, JD - DD)), !0)
      }
      addChunk(DD, JD) {
        if ((DD - this.lastTo || JD.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, JD.rFD), this.chunks.push(JD), this.chunkPos.push(DD);
        let FD = JD.value.length - 1;
        return this.last = JD.value[FD], this.lastFrom = JD.from[FD] + DD, this.lastTo = JD.to[FD] + DD, !0
      }
      finish() {
        return this.finishInner(HJ.empty)
      }
      finishInner(DD) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return DD;
        let JD = HJ.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(DD) : DD, this.setMaxPoint);
        return this.from = null, JD
      }
    }

    function gJ(DD, JD, FD) {
      let kD = new Map;
      for (let UD of DD)
        for (let DD = 0; DD < UD.chunk.length; DD++) UD.chunk[DD].rFD <= 0 && kD.set(UD.chunk[DD], UD.chunkPos[DD]);
      let sD = new Set;
      for (let UD of JD)
        for (let DD = 0; DD < UD.chunk.length; DD++) {
          let JD = kD.get(UD.chunk[DD]);
          null == JD || (FD ? FD.mapPos(JD) : JD) != UD.chunkPos[DD] || (null === FD || void 0 === FD ? void 0 : FD.touchesRange(JD, JD + UD.chunk[DD].length)) || sD.add(UD.chunk[DD])
        }
      return sD
    }
    class vJ {
      constructor(DD, JD, FD) {
        let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = DD, this.skip = JD, this.GFD = FD, this.rank = kD
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(DD, JD, !1), this
      }
      gotoInner(DD, JD, FD) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let JD = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(JD) || this.layer.chunkEnd(this.chunkIndex) < DD || JD.rFD < this.GFD)) break;
          this.chunkIndex++, FD = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let kD = this.layer.chunk[this.chunkIndex].findIndex(DD - this.layer.chunkPos[this.chunkIndex], JD, !0);
          (!FD || this.rangeIndex < kD) && this.setRangeIndex(kD)
        }
        this.next()
      }
      forward(DD, JD) {
        (this.to - DD || this.endSide - JD) < 0 && this.gotoInner(DD, JD, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let DD = this.layer.chunkPos[this.chunkIndex],
              JD = this.layer.chunk[this.chunkIndex],
              FD = DD + JD.from[this.rangeIndex];
            if (this.from = FD, this.to = DD + JD.to[this.rangeIndex], this.value = JD.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.GFD < 0 || this.value.point && this.to - this.from >= this.GFD) break
          }
        }
      }
      setRangeIndex(DD) {
        if (DD == this.layer.chunk[this.chunkIndex].value.length) {
          if (this.chunkIndex++, this.skip)
            for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
          this.rangeIndex = 0
        } else this.rangeIndex = DD
      }
      nextChunk() {
        this.chunkIndex++, this.rangeIndex = 0, this.next()
      }
      compare(DD) {
        return this.from - DD.from || this.startSide - DD.startSide || this.rank - DD.rank || this.to - DD.to || this.endSide - DD.endSide
      }
    }
    class PJ {
      constructor(DD) {
        this.heap = DD
      }
      static from(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          kD = [];
        for (let sD = 0; sD < DD.length; sD++)
          for (let UD = DD[sD]; !UD.isEmpty; UD = UD.nextLayer) UD.rFD >= FD && kD.push(new vJ(UD, JD, FD, sD));
        return 1 == kD.length ? kD[0] : new PJ(kD)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let FD of this.heap) FD.goto(DD, JD);
        for (let FD = this.heap.length >> 1; FD >= 0; FD--) lJ(this.heap, FD);
        return this.next(), this
      }
      forward(DD, JD) {
        for (let FD of this.heap) FD.forward(DD, JD);
        for (let FD = this.heap.length >> 1; FD >= 0; FD--) lJ(this.heap, FD);
        (this.to - DD || this.value.endSide - JD) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let DD = this.heap[0];
          this.from = DD.from, this.to = DD.to, this.value = DD.value, this.rank = DD.rank, DD.value && DD.next(), lJ(this.heap, 0)
        }
      }
    }

    function lJ(DD, JD) {
      for (let FD = DD[JD];;) {
        let kD = 1 + (JD << 1);
        if (kD >= DD.length) break;
        let sD = DD[kD];
        if (kD + 1 < DD.length && sD.compare(DD[kD + 1]) >= 0 && (sD = DD[kD + 1], kD++), FD.compare(sD) < 0) break;
        DD[kD] = FD, DD[JD] = sD, JD = kD
      }
    }
    class OJ {
      constructor(DD, JD, FD) {
        this.GFD = FD, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = PJ.from(DD, JD, FD)
      }
      goto(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(DD, JD), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = DD, this.endSide = JD, this.openStart = -1, this.next(), this
      }
      forward(DD, JD) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - DD || this.active[this.minActive].endSide - JD) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(DD, JD)
      }
      removeActive(DD) {
        wJ(this.active, DD), wJ(this.activeTo, DD), wJ(this.activeRank, DD), this.minActive = AJ(this.active, this.activeTo)
      }
      addActive(DD) {
        let JD = 0,
          {
            value: FD,
            to: kD,
            rank: sD
          } = this.cursor;
        for (; JD < this.activeRank.length && (sD - this.activeRank[JD] || kD - this.activeTo[JD]) > 0;) JD++;
        WJ(this.active, JD, FD), WJ(this.activeTo, JD, kD), WJ(this.activeRank, JD, sD), DD && WJ(DD, JD, this.cursor.from), this.minActive = AJ(this.active, this.activeTo)
      }
      next() {
        let DD = this.to,
          JD = this.point;
        this.point = null;
        let FD = this.openStart < 0 ? [] : null;
        for (;;) {
          let kD = this.minActive;
          if (kD > -1 && (this.activeTo[kD] - this.cursor.from || this.active[kD].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[kD] > DD) {
              this.to = this.activeTo[kD], this.endSide = this.active[kD].endSide;
              break
            }
            this.removeActive(kD), FD && wJ(FD, kD)
          } else {
            if (!this.cursor.value) {
              this.to = this.endSide = 1e9;
              break
            }
            if (this.cursor.from > DD) {
              this.to = this.cursor.from, this.endSide = this.cursor.startSide;
              break
            } {
              let DD = this.cursor.value;
              if (DD.point) {
                if (!(JD && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = DD, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = DD.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(FD), this.cursor.next()
            }
          }
        }
        if (FD) {
          this.openStart = 0;
          for (let JD = FD.length - 1; JD >= 0 && FD[JD] < DD; JD--) this.openStart++
        }
      }
      activeForPoint(DD) {
        if (!this.active.length) return this.active;
        let JD = [];
        for (let FD = this.active.length - 1; FD >= 0 && !(this.activeRank[FD] < this.pointRank); FD--)(this.activeTo[FD] > DD || this.activeTo[FD] == DD && this.active[FD].endSide >= this.point.endSide) && JD.push(this.active[FD]);
        return JD.reverse()
      }
      openEnd(DD) {
        let JD = 0;
        for (let FD = this.activeTo.length - 1; FD >= 0 && this.activeTo[FD] > DD; FD--) JD++;
        return JD
      }
    }

    function QJ(DD, JD, FD, kD, sD, UD) {
      DD.goto(JD), FD.goto(kD);
      let xD = kD + sD,
        dD = kD,
        uD = kD - JD,
        pD = !!UD.boundChange;
      for (let zD = !1;;) {
        let JD = DD.to + uD - FD.to,
          kD = JD || DD.endSide - FD.endSide,
          sD = kD < 0 ? DD.to + uD : FD.to,
          jD = Math.min(sD, xD);
        if (DD.point || FD.point ? (DD.point && FD.point && MJ(DD.point, FD.point) && XJ(DD.activeForPoint(DD.to), FD.activeForPoint(FD.to)) || UD.comparePoint(dD, jD, DD.point, FD.point), zD = !1) : (zD && UD.boundChange(dD), jD > dD && !XJ(DD.active, FD.active) && UD.compareRange(dD, jD, DD.active, FD.active), pD && jD < xD && (JD || DD.openEnd(sD) != FD.openEnd(sD)) && (zD = !0)), sD > xD) break;
        dD = sD, kD <= 0 && DD.next(), kD >= 0 && FD.next()
      }
    }

    function XJ(DD, JD) {
      if (DD.length != JD.length) return !1;
      for (let FD = 0; FD < DD.length; FD++)
        if (DD[FD] != JD[FD] && !MJ(DD[FD], JD[FD])) return !1;
      return !0
    }

    function wJ(DD, JD) {
      for (let FD = JD, kD = DD.length - 1; FD < kD; FD++) DD[FD] = DD[FD + 1];
      DD.pop()
    }

    function WJ(DD, JD, FD) {
      for (let kD = DD.length - 1; kD >= JD; kD--) DD[kD + 1] = DD[kD];
      DD[JD] = FD
    }

    function AJ(DD, JD) {
      let FD = -1,
        kD = 1e9;
      for (let sD = 0; sD < JD.length; sD++)(JD[sD] - kD || DD[sD].endSide - DD[FD].endSide) < 0 && (FD = sD, kD = JD[sD]);
      return FD
    }

    function DF(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : DD.length,
        kD = 0;
      for (let sD = 0; sD < FD && sD < DD.length;) 9 == DD.charCodeAt(sD) ? (kD += JD - kD % JD, sD++) : (kD++, sD = cD(DD, sD));
      return kD
    }

    function JF(DD, JD, FD, kD) {
      for (let sD = 0, UD = 0;;) {
        if (UD >= JD) return sD;
        if (sD == DD.length) break;
        UD += 9 == DD.charCodeAt(sD) ? FD - UD % FD : 1, sD = cD(DD, sD)
      }
      return !0 === kD ? -1 : DD.length
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);