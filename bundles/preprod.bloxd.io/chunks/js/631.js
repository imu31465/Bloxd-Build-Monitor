export const id = 631;
export const ids = [631];
export const modules = {
  55116: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => eX,
      d: () => aV,
      ChangeSet: () => iV,
      e: () => WX,
      i: () => hV,
      m: () => zX,
      q: () => JV,
      r: () => dV,
      v: () => pX,
      C: () => hX,
      z: () => qX,
      G: () => vX,
      I: () => UX,
      M: () => HV,
      Q: () => TV,
      R: () => CX,
      V: () => FV,
      W: () => rV,
      Z: () => uX,
      bb: () => VP,
      cb: () => OV,
      gb: () => XP,
      kb: () => KV
    });
    let tV = [],
      pV = [];

    function fV(VV) {
      if (VV < 768) return !1;
      for (let XV = 0, PV = tV.length;;) {
        let fV = XV + PV >> 1;
        if (VV < tV[fV]) PV = fV;
        else {
          if (!(VV >= pV[fV])) return !0;
          XV = fV + 1
        }
        if (XV == PV) return !1
      }
    }

    function IV(VV) {
      return VV >= 127462 && VV <= 127487
    }(() => {
      let VV = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((VV => VV ? parseInt(VV, 36) : 1));
      for (let XV = 0, PV = 0; XV < VV.length; XV++)(XV % 2 ? pV : tV).push(PV += VV[XV])
    })();
    const SV = 8205;

    function gV(VV, XV) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? jV : ZV)(VV, XV, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function jV(VV, XV, PV) {
      if (XV == VV.length) return XV;
      XV && bV(VV.charCodeAt(XV)) && kV(VV.charCodeAt(XV - 1)) && XV--;
      let tV = cV(VV, XV);
      for (XV += LV(tV); XV < VV.length;) {
        let pV = cV(VV, XV);
        if (tV == SV || pV == SV || PV && fV(pV)) XV += LV(pV), tV = pV;
        else {
          if (!IV(pV)) break;
          {
            let PV = 0,
              tV = XV - 2;
            for (; tV >= 0 && IV(cV(VV, tV));) PV++, tV -= 2;
            if (PV % 2 == 0) break;
            XV += 2
          }
        }
      }
      return XV
    }

    function ZV(VV, XV, PV) {
      for (; XV > 0;) {
        let tV = jV(VV, XV - 2, PV);
        if (tV < XV) return tV;
        XV--
      }
      return 0
    }

    function cV(VV, XV) {
      let PV = VV.charCodeAt(XV);
      if (!kV(PV) || XV + 1 == VV.length) return PV;
      let tV = VV.charCodeAt(XV + 1);
      return bV(tV) ? tV - 56320 + (PV - 55296 << 10) + 65536 : PV
    }

    function bV(VV) {
      return VV >= 56320 && VV < 57344
    }

    function kV(VV) {
      return VV >= 55296 && VV < 56320
    }

    function LV(VV) {
      return VV < 65536 ? 1 : 2
    }
    class TV {
      lineAt(VV) {
        if (VV < 0 || VV > this.length) throw new RangeError(`Invalid position ${VV} in document of length ${this.length}`);
        return this.lineInner(VV, !1, 1, 0)
      }
      line(VV) {
        if (VV < 1 || VV > this.lines) throw new RangeError(`Invalid line number ${VV} in ${this.lines}-line document`);
        return this.lineInner(VV, !0, 1, 0)
      }
      replace(VV, XV, PV) {
        [VV, XV] = EV(this, VV, XV);
        let tV = [];
        return this.decompose(0, VV, tV, 2), PV.length && PV.decompose(0, PV.length, tV, 3), this.decompose(XV, this.length, tV, 1), nV.from(tV, this.length - (XV - VV) + PV.length)
      }
      append(VV) {
        return this.replace(this.length, this.length, VV)
      }
      slice(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [VV, XV] = EV(this, VV, XV);
        let PV = [];
        return this.decompose(VV, XV, PV, 0), nV.from(PV, XV - VV)
      }
      eq(VV) {
        if (VV == this) return !0;
        if (VV.length != this.length || VV.lines != this.lines) return !1;
        let XV = this.scanIdentical(VV, 1),
          PV = this.length - this.scanIdentical(VV, -1),
          tV = new YV(this),
          pV = new YV(VV);
        for (let fV = XV, IV = XV;;) {
          if (tV.next(fV), pV.next(fV), fV = 0, tV.lineBreak != pV.lineBreak || tV.done != pV.done || tV.value != pV.value) return !1;
          if (IV += tV.value.length, tV.done || IV >= PV) return !0
        }
      }
      iter() {
        return new YV(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new UV(this, VV, XV)
      }
      iterLines(VV, XV) {
        let PV;
        if (null == VV) PV = this.iter();
        else {
          null == XV && (XV = this.lines + 1);
          let tV = this.line(VV).from;
          PV = this.iterRange(tV, Math.max(tV, XV == this.lines + 1 ? this.length : XV <= 1 ? 0 : this.line(XV - 1).to))
        }
        return new CV(PV)
      }
      toString() {
        return this.sliceString(0)
      }
      toJSON() {
        let VV = [];
        return this.flatten(VV), VV
      }
      constructor() {}
      static of (VV) {
        if (0 == VV.length) throw new RangeError("A document must have at least one line");
        return 1 != VV.length || VV[0] ? VV.length <= 32 ? new wV(VV) : nV.from(wV.split(VV, [])) : TV.empty
      }
    }
    class wV extends TV {
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(VV) {
          let XV = -1;
          for (let PV of VV) XV += PV.length + 1;
          return XV
        }(VV);
        super(), this.text = VV, this.length = XV
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(VV, XV, PV, tV) {
        for (let pV = 0;; pV++) {
          let fV = this.text[pV],
            IV = tV + fV.length;
          if ((XV ? PV : IV) >= VV) return new lV(tV, IV, PV, fV);
          tV = IV + 1, PV++
        }
      }
      decompose(VV, XV, PV, tV) {
        let pV = VV <= 0 && XV >= this.length ? this : new wV(sV(this.text, VV, XV), Math.min(XV, this.length) - Math.max(0, VV));
        if (1 & tV) {
          let VV = PV.pop(),
            XV = eV(pV.text, VV.text.slice(), 0, pV.length);
          if (XV.length <= 32) PV.push(new wV(XV, VV.length + pV.length));
          else {
            let VV = XV.length >> 1;
            PV.push(new wV(XV.slice(0, VV)), new wV(XV.slice(VV)))
          }
        } else PV.push(pV)
      }
      replace(VV, XV, PV) {
        if (!(PV instanceof wV)) return super.replace(VV, XV, PV);
        [VV, XV] = EV(this, VV, XV);
        let tV = eV(this.text, eV(PV.text, sV(this.text, 0, VV)), XV),
          pV = this.length + PV.length - (XV - VV);
        return tV.length <= 32 ? new wV(tV, pV) : nV.from(wV.split(tV, []), pV)
      }
      sliceString(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [VV, XV] = EV(this, VV, XV);
        let tV = "";
        for (let pV = 0, fV = 0; pV <= XV && fV < this.text.length; fV++) {
          let IV = this.text[fV],
            SV = pV + IV.length;
          pV > VV && fV && (tV += PV), VV < SV && XV > pV && (tV += IV.slice(Math.max(0, VV - pV), XV - pV)), pV = SV + 1
        }
        return tV
      }
      flatten(VV) {
        for (let XV of this.text) VV.push(XV)
      }
      scanIdentical() {
        return 0
      }
      static split(VV, XV) {
        let PV = [],
          tV = -1;
        for (let pV of VV) PV.push(pV), tV += pV.length + 1, 32 == PV.length && (XV.push(new wV(PV, tV)), PV = [], tV = -1);
        return tV > -1 && XV.push(new wV(PV, tV)), XV
      }
    }
    class nV extends TV {
      constructor(VV, XV) {
        super(), this.children = VV, this.length = XV, this.lines = 0;
        for (let PV of VV) this.lines += PV.lines
      }
      lineInner(VV, XV, PV, tV) {
        for (let pV = 0;; pV++) {
          let fV = this.children[pV],
            IV = tV + fV.length,
            SV = PV + fV.lines - 1;
          if ((XV ? SV : IV) >= VV) return fV.lineInner(VV, XV, PV, tV);
          tV = IV + 1, PV = SV + 1
        }
      }
      decompose(VV, XV, PV, tV) {
        for (let pV = 0, fV = 0; fV <= XV && pV < this.children.length; pV++) {
          let IV = this.children[pV],
            SV = fV + IV.length;
          if (VV <= SV && XV >= fV) {
            let pV = tV & ((fV <= VV ? 1 : 0) | (SV >= XV ? 2 : 0));
            fV >= VV && SV <= XV && !pV ? PV.push(IV) : IV.decompose(VV - fV, XV - fV, PV, pV)
          }
          fV = SV + 1
        }
      }
      replace(VV, XV, PV) {
        if ([VV, XV] = EV(this, VV, XV), PV.lines < this.lines)
          for (let tV = 0, pV = 0; tV < this.children.length; tV++) {
            let fV = this.children[tV],
              IV = pV + fV.length;
            if (VV >= pV && XV <= IV) {
              let SV = fV.replace(VV - pV, XV - pV, PV),
                gV = this.lines - fV.lines + SV.lines;
              if (SV.lines < gV >> 4 && SV.lines > gV >> 6) {
                let pV = this.children.slice();
                return pV[tV] = SV, new nV(pV, this.length - (XV - VV) + PV.length)
              }
              return super.replace(pV, IV, SV)
            }
            pV = IV + 1
          }
        return super.replace(VV, XV, PV)
      }
      sliceString(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [VV, XV] = EV(this, VV, XV);
        let tV = "";
        for (let pV = 0, fV = 0; pV < this.children.length && fV <= XV; pV++) {
          let IV = this.children[pV],
            SV = fV + IV.length;
          fV > VV && pV && (tV += PV), VV < SV && XV > fV && (tV += IV.sliceString(VV - fV, XV - fV, PV)), fV = SV + 1
        }
        return tV
      }
      flatten(VV) {
        for (let XV of this.children) XV.flatten(VV)
      }
      scanIdentical(VV, XV) {
        if (!(VV instanceof nV)) return 0;
        let PV = 0,
          [tV, pV, fV, IV] = XV > 0 ? [0, 0, this.children.length, VV.children.length] : [this.children.length - 1, VV.children.length - 1, -1, -1];
        for (;; tV += XV, pV += XV) {
          if (tV == fV || pV == IV) return PV;
          let SV = this.children[tV],
            gV = VV.children[pV];
          if (SV != gV) return PV + SV.scanIdentical(gV, XV);
          PV += SV.length + 1
        }
      }
      static from(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV.reduce(((VV, XV) => VV + XV.length + 1), -1),
          PV = 0;
        for (let bV of VV) PV += bV.lines;
        if (PV < 32) {
          let PV = [];
          for (let XV of VV) XV.flatten(PV);
          return new wV(PV, XV)
        }
        let tV = Math.max(32, PV >> 5),
          pV = tV << 1,
          fV = tV >> 1,
          IV = [],
          SV = 0,
          gV = -1,
          jV = [];

        function ZV(VV) {
          let XV;
          if (VV.lines > pV && VV instanceof nV)
            for (let PV of VV.children) ZV(PV);
          else VV.lines > fV && (SV > fV || !SV) ? (cV(), IV.push(VV)) : VV instanceof wV && SV && (XV = jV[jV.length - 1]) instanceof wV && VV.lines + XV.lines <= 32 ? (SV += VV.lines, gV += VV.length + 1, jV[jV.length - 1] = new wV(XV.text.concat(VV.text), XV.length + 1 + VV.length)) : (SV + VV.lines > tV && cV(), SV += VV.lines, gV += VV.length + 1, jV.push(VV))
        }

        function cV() {
          0 != SV && (IV.push(1 == jV.length ? jV[0] : nV.from(jV, gV)), gV = -1, SV = jV.length = 0)
        }
        for (let bV of VV) ZV(bV);
        return cV(), 1 == IV.length ? IV[0] : new nV(IV, XV)
      }
    }

    function eV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let pV = 0, fV = 0, IV = !0; fV < VV.length && pV <= tV; fV++) {
        let SV = VV[fV],
          gV = pV + SV.length;
        gV >= PV && (gV > tV && (SV = SV.slice(0, tV - pV)), pV < PV && (SV = SV.slice(PV - pV)), IV ? (XV[XV.length - 1] += SV, IV = !1) : XV.push(SV)), pV = gV + 1
      }
      return XV
    }

    function sV(VV, XV, PV) {
      return eV(VV, [""], XV, PV)
    }
    TV.empty = new wV([""], 0);
    class YV {
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = XV, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [VV], this.offsets = [XV > 0 ? 1 : (VV instanceof wV ? VV.text.length : VV.children.length) << 1]
      }
      nextInner(VV, XV) {
        for (this.done = this.lineBreak = !1;;) {
          let PV = this.nodes.length - 1,
            tV = this.nodes[PV],
            pV = this.offsets[PV],
            fV = pV >> 1,
            IV = tV instanceof wV ? tV.text.length : tV.children.length;
          if (fV == (XV > 0 ? IV : 0)) {
            if (0 == PV) return this.done = !0, this.value = "", this;
            XV > 0 && this.offsets[PV - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & pV) == (XV > 0 ? 0 : 1)) {
            if (this.offsets[PV] += XV, 0 == VV) return this.lineBreak = !0, this.value = "\n", this;
            VV--
          } else if (tV instanceof wV) {
            let pV = tV.text[fV + (XV < 0 ? -1 : 0)];
            if (this.offsets[PV] += XV, pV.length > Math.max(0, VV)) return this.value = 0 == VV ? pV : XV > 0 ? pV.slice(VV) : pV.slice(0, pV.length - VV), this;
            VV -= pV.length
          } else {
            let pV = tV.children[fV + (XV < 0 ? -1 : 0)];
            VV > pV.length ? (VV -= pV.length, this.offsets[PV] += XV) : (XV < 0 && this.offsets[PV]--, this.nodes.push(pV), this.offsets.push(XV > 0 ? 1 : (pV instanceof wV ? pV.text.length : pV.children.length) << 1))
          }
        }
      }
      next() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return VV < 0 && (this.nextInner(-VV, -this.dir), VV = this.value.length), this.nextInner(VV, this.dir)
      }
    }
    class UV {
      constructor(VV, XV, PV) {
        this.value = "", this.done = !1, this.cursor = new YV(VV, XV > PV ? -1 : 1), this.pos = XV > PV ? VV.length : 0, this.from = Math.min(XV, PV), this.to = Math.max(XV, PV)
      }
      nextInner(VV, XV) {
        if (XV < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        VV += Math.max(0, XV < 0 ? this.pos - this.to : this.from - this.pos);
        let PV = XV < 0 ? this.pos - this.from : this.to - this.pos;
        VV > PV && (VV = PV), PV -= VV;
        let {
          value: tV
        } = this.cursor.next(VV);
        return this.pos += (tV.length + VV) * XV, this.value = tV.length <= PV ? tV : XV < 0 ? tV.slice(tV.length - PV) : tV.slice(0, PV), this.done = !this.value, this
      }
      next() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return VV < 0 ? VV = Math.max(VV, this.from - this.pos) : VV > 0 && (VV = Math.min(VV, this.to - this.pos)), this.nextInner(VV, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class CV {
      constructor(VV) {
        this.inner = VV, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: XV,
            lineBreak: PV,
            value: tV
          } = this.inner.next(VV);
        return XV && this.afterBreak ? (this.value = "", this.afterBreak = !1) : XV ? (this.done = !0, this.value = "") : PV ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = tV, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (TV.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, YV.prototype[Symbol.iterator] = UV.prototype[Symbol.iterator] = CV.prototype[Symbol.iterator] = function() {
      return this
    });
    class lV {
      constructor(VV, XV, PV, tV) {
        this.from = VV, this.to = XV, this.number = PV, this.text = tV
      }
      get length() {
        return this.to - this.from
      }
    }

    function EV(VV, XV, PV) {
      return [XV = Math.max(0, Math.min(VV.length, XV)), Math.max(XV, Math.min(VV.length, PV))]
    }

    function OV(VV, XV) {
      return gV(VV, XV, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function FV(VV, XV) {
      let PV = VV.charCodeAt(XV);
      if (!((tV = PV) >= 55296 && tV < 56320) || XV + 1 == VV.length) return PV;
      var tV;
      let pV = VV.charCodeAt(XV + 1);
      return function(VV) {
        return VV >= 56320 && VV < 57344
      }(pV) ? pV - 56320 + (PV - 55296 << 10) + 65536 : PV
    }

    function KV(VV) {
      return VV <= 65535 ? String.fromCharCode(VV) : (VV -= 65536, String.fromCharCode(55296 + (VV >> 10), 56320 + (1023 & VV)))
    }

    function rV(VV) {
      return VV < 65536 ? 1 : 2
    }
    const WV = /\r\n?|\n/;
    var dV = function(VV) {
      return VV[VV.Simple = 0] = "Simple", VV[VV.TrackDel = 1] = "TrackDel", VV[VV.TrackBefore = 2] = "TrackBefore", VV[VV.TrackAfter = 3] = "TrackAfter", VV
    }(dV || (dV = {}));
    class aV {
      constructor(VV) {
        this.sections = VV
      }
      get length() {
        let VV = 0;
        for (let XV = 0; XV < this.sections.length; XV += 2) VV += this.sections[XV];
        return VV
      }
      get newLength() {
        let VV = 0;
        for (let XV = 0; XV < this.sections.length; XV += 2) {
          let PV = this.sections[XV + 1];
          VV += PV < 0 ? this.sections[XV] : PV
        }
        return VV
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(VV) {
        for (let XV = 0, PV = 0, tV = 0; XV < this.sections.length;) {
          let pV = this.sections[XV++],
            fV = this.sections[XV++];
          fV < 0 ? (VV(PV, tV, pV), tV += pV) : tV += fV, PV += pV
        }
      }
      iterChangedRanges(VV) {
        vV(this, VV, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let VV = [];
        for (let XV = 0; XV < this.sections.length;) {
          let PV = this.sections[XV++],
            tV = this.sections[XV++];
          tV < 0 ? VV.push(PV, tV) : VV.push(tV, PV)
        }
        return new aV(VV)
      }
      composeDesc(VV) {
        return this.empty ? VV : VV.empty ? this : BV(this, VV)
      }
      mapDesc(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return VV.empty ? this : DV(this, VV, XV)
      }
      mapPos(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dV.Simple,
          tV = 0,
          pV = 0;
        for (let fV = 0; fV < this.sections.length;) {
          let IV = this.sections[fV++],
            SV = this.sections[fV++],
            gV = tV + IV;
          if (SV < 0) {
            if (gV > VV) return pV + (VV - tV);
            pV += IV
          } else {
            if (PV != dV.Simple && gV >= VV && (PV == dV.TrackDel && tV < VV && gV > VV || PV == dV.TrackBefore && tV < VV || PV == dV.TrackAfter && gV > VV)) return null;
            if (gV > VV || gV == VV && XV < 0 && !IV) return VV == tV || XV < 0 ? pV : pV + SV;
            pV += SV
          }
          tV = gV
        }
        if (VV > tV) throw new RangeError(`Position ${VV} is out of range for changeset of length ${tV}`);
        return pV
      }
      touchesRange(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV;
        for (let PV = 0, tV = 0; PV < this.sections.length && tV <= XV;) {
          let pV = tV + this.sections[PV++];
          if (this.sections[PV++] >= 0 && tV <= XV && pV >= VV) return !(tV < VV && pV > XV) || "cover";
          tV = pV
        }
        return !1
      }
      toString() {
        let VV = "";
        for (let XV = 0; XV < this.sections.length;) {
          let PV = this.sections[XV++],
            tV = this.sections[XV++];
          VV += (VV ? " " : "") + PV + (tV >= 0 ? ":" + tV : "")
        }
        return VV
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(VV) {
        if (!Array.isArray(VV) || VV.length % 2 || VV.some((VV => "number" != typeof VV))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new aV(VV)
      }
      static create(VV) {
        return new aV(VV)
      }
    }
    class iV extends aV {
      constructor(VV, XV) {
        super(VV), this.inserted = XV
      }
      apply(VV) {
        if (this.length != VV.length) throw new RangeError("Applying change set to a document with the wrong length");
        return vV(this, ((XV, PV, tV, pV, fV) => VV = VV.replace(tV, tV + (PV - XV), fV)), !1), VV
      }
      mapDesc(VV) {
        return DV(this, VV, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(VV) {
        let XV = this.sections.slice(),
          PV = [];
        for (let tV = 0, pV = 0; tV < XV.length; tV += 2) {
          let fV = XV[tV],
            IV = XV[tV + 1];
          if (IV >= 0) {
            XV[tV] = IV, XV[tV + 1] = fV;
            let SV = tV >> 1;
            for (; PV.length < SV;) PV.push(TV.empty);
            PV.push(fV ? VV.slice(pV, pV + fV) : TV.empty)
          }
          pV += fV
        }
        return new iV(XV, PV)
      }
      compose(VV) {
        return this.empty ? VV : VV.empty ? this : BV(this, VV, !0)
      }
      map(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return VV.empty ? this : DV(this, VV, XV, !0)
      }
      iterChanges(VV) {
        vV(this, VV, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return aV.create(this.sections)
      }
      filter(VV) {
        let XV = [],
          PV = [],
          tV = [],
          pV = new QV(this);
        VV: for (let fV = 0, IV = 0;;) {
          let SV = fV == VV.length ? 1e9 : VV[fV++];
          for (; IV < SV || IV == SV && 0 == pV.len;) {
            if (pV.done) break VV;
            let VV = Math.min(pV.len, SV - IV);
            zV(tV, VV, -1);
            let fV = -1 == pV.ins ? -1 : 0 == pV.off ? pV.ins : 0;
            zV(XV, VV, fV), fV > 0 && uV(PV, XV, pV.text), pV.forward(VV), IV += VV
          }
          let gV = VV[fV++];
          for (; IV < gV;) {
            if (pV.done) break VV;
            let VV = Math.min(pV.len, gV - IV);
            zV(XV, VV, -1), zV(tV, VV, -1 == pV.ins ? -1 : 0 == pV.off ? pV.ins : 0), pV.forward(VV), IV += VV
          }
        }
        return {
          changes: new iV(XV, PV),
          filtered: aV.create(tV)
        }
      }
      toJSON() {
        let VV = [];
        for (let XV = 0; XV < this.sections.length; XV += 2) {
          let PV = this.sections[XV],
            tV = this.sections[XV + 1];
          tV < 0 ? VV.push(PV) : 0 == tV ? VV.push([PV]) : VV.push([PV].concat(this.inserted[XV >> 1].toJSON()))
        }
        return VV
      }
      static of (VV, XV, PV) {
        let tV = [],
          pV = [],
          fV = 0,
          IV = null;

        function SV() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !tV.length) return;
          fV < XV && zV(tV, XV - fV, -1);
          let VV = new iV(tV, pV);
          IV = IV ? IV.compose(VV.map(IV)) : VV, tV = [], pV = [], fV = 0
        }
        return function VV(gV) {
          if (Array.isArray(gV))
            for (let XV of gV) VV(XV);
          else if (gV instanceof iV) {
            if (gV.length != XV) throw new RangeError(`Mismatched change set length (got ${gV.length}, expected ${XV})`);
            SV(), IV = IV ? IV.compose(gV.map(IV)) : gV
          } else {
            let {
              from: VV,
              to: IV = VV,
              insert: jV
            } = gV;
            if (VV > IV || VV < 0 || IV > XV) throw new RangeError(`Invalid change range ${VV} to ${IV} (in doc of length ${XV})`);
            let ZV = jV ? "string" == typeof jV ? TV.of(jV.split(PV || WV)) : jV : TV.empty,
              cV = ZV.length;
            if (VV == IV && 0 == cV) return;
            VV < fV && SV(), VV > fV && zV(tV, VV - fV, -1), zV(tV, IV - VV, cV), uV(pV, tV, ZV), fV = IV
          }
        }(VV), SV(!IV), IV
      }
      static empty(VV) {
        return new iV(VV ? [VV, -1] : [], [])
      }
      static fromJSON(VV) {
        if (!Array.isArray(VV)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let XV = [],
          PV = [];
        for (let tV = 0; tV < VV.length; tV++) {
          let pV = VV[tV];
          if ("number" == typeof pV) XV.push(pV, -1);
          else {
            if (!Array.isArray(pV) || "number" != typeof pV[0] || pV.some(((VV, XV) => XV && "string" != typeof VV))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == pV.length) XV.push(pV[0], 0);
            else {
              for (; PV.length < tV;) PV.push(TV.empty);
              PV[tV] = TV.of(pV.slice(1)), XV.push(pV[0], PV[tV].length)
            }
          }
        }
        return new iV(XV, PV)
      }
      static createSet(VV, XV) {
        return new iV(VV, XV)
      }
    }

    function zV(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == XV && PV <= 0) return;
      let pV = VV.length - 2;
      pV >= 0 && PV <= 0 && PV == VV[pV + 1] ? VV[pV] += XV : pV >= 0 && 0 == XV && 0 == VV[pV] ? VV[pV + 1] += PV : tV ? (VV[pV] += XV, VV[pV + 1] += PV) : VV.push(XV, PV)
    }

    function uV(VV, XV, PV) {
      if (0 == PV.length) return;
      let tV = XV.length - 2 >> 1;
      if (tV < VV.length) VV[VV.length - 1] = VV[VV.length - 1].append(PV);
      else {
        for (; VV.length < tV;) VV.push(TV.empty);
        VV.push(PV)
      }
    }

    function vV(VV, XV, PV) {
      let tV = VV.inserted;
      for (let pV = 0, fV = 0, IV = 0; IV < VV.sections.length;) {
        let SV = VV.sections[IV++],
          gV = VV.sections[IV++];
        if (gV < 0) pV += SV, fV += SV;
        else {
          let jV = pV,
            ZV = fV,
            cV = TV.empty;
          for (; jV += SV, ZV += gV, gV && tV && (cV = cV.append(tV[IV - 2 >> 1])), !(PV || IV == VV.sections.length || VV.sections[IV + 1] < 0);) SV = VV.sections[IV++], gV = VV.sections[IV++];
          XV(pV, jV, fV, ZV, cV), pV = jV, fV = ZV
        }
      }
    }

    function DV(VV, XV, PV) {
      let tV = [],
        pV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        fV = new QV(VV),
        IV = new QV(XV),
        SV = 0;
      for (let gV = -1;;) {
        if (++SV > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (fV.done && IV.len || IV.done && fV.len) throw new Error("Mismatched change set lengths");
        if (-1 == fV.ins && -1 == IV.ins) {
          let VV = Math.min(fV.len, IV.len);
          zV(tV, VV, -1), fV.forward(VV), IV.forward(VV)
        } else if (IV.ins >= 0 && (fV.ins < 0 || gV == fV.i || 0 == fV.off && (IV.len < fV.len || IV.len == fV.len && !PV))) {
          let VV = IV.len;
          for (zV(tV, IV.ins, -1); VV;) {
            if (++SV > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let XV = Math.min(fV.len, VV);
            fV.ins >= 0 && gV < fV.i && fV.len <= XV && (zV(tV, 0, fV.ins), pV && uV(pV, tV, fV.text), gV = fV.i), fV.forward(XV), VV -= XV
          }
          IV.next()
        } else {
          if (!(fV.ins >= 0)) {
            if (fV.done && IV.done) return pV ? iV.createSet(tV, pV) : aV.create(tV);
            throw new Error("Mismatched change set lengths")
          } {
            let VV = 0,
              XV = fV.len;
            for (; XV;) {
              if (++SV > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == IV.ins) {
                let PV = Math.min(XV, IV.len);
                VV += PV, XV -= PV, IV.forward(PV)
              } else {
                if (!(0 == IV.ins && IV.len < XV)) break;
                XV -= IV.len, IV.next()
              }
            }
            zV(tV, VV, gV < fV.i ? fV.ins : 0), pV && gV < fV.i && uV(pV, tV, fV.text), gV = fV.i, fV.forward(fV.len - XV)
          }
        }
      }
    }

    function BV(VV, XV) {
      let PV = [],
        tV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        pV = new QV(VV),
        fV = new QV(XV),
        IV = 0;
      for (let SV = !1;;) {
        if (++IV > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (pV.done && fV.done) return tV ? iV.createSet(PV, tV) : aV.create(PV);
        if (0 == pV.ins) zV(PV, pV.len, 0, SV), pV.next();
        else if (0 != fV.len || fV.done) {
          if (pV.done || fV.done) throw new Error("Mismatched change set lengths");
          {
            let VV = Math.min(pV.len2, fV.len),
              XV = PV.length;
            if (-1 == pV.ins) {
              let XV = -1 == fV.ins ? -1 : fV.off ? 0 : fV.ins;
              zV(PV, VV, XV, SV), tV && XV && uV(tV, PV, fV.text)
            } else - 1 == fV.ins ? (zV(PV, pV.off ? 0 : pV.len, VV, SV), tV && uV(tV, PV, pV.textBit(VV))) : (zV(PV, pV.off ? 0 : pV.len, fV.off ? 0 : fV.ins, SV), tV && !fV.off && uV(tV, PV, fV.text));
            SV = (pV.ins > VV || fV.ins >= 0 && fV.len > VV) && (SV || PV.length > XV), pV.forward2(VV), fV.forward(VV)
          }
        } else zV(PV, 0, fV.ins, SV), tV && uV(tV, PV, fV.text), fV.next()
      }
    }
    class QV {
      constructor(VV) {
        this.set = VV, this.i = 0, this.next()
      }
      next() {
        let {
          sections: VV
        } = this.set;
        this.i < VV.length ? (this.len = VV[this.i++], this.ins = VV[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
      }
      get done() {
        return -2 == this.ins
      }
      get len2() {
        return this.ins < 0 ? this.len : this.ins
      }
      get text() {
        let {
          inserted: VV
        } = this.set, XV = this.i - 2 >> 1;
        return XV >= VV.length ? TV.empty : VV[XV]
      }
      textBit(VV) {
        let {
          inserted: XV
        } = this.set, PV = this.i - 2 >> 1;
        return PV >= XV.length && !VV ? TV.empty : XV[PV].slice(this.off, null == VV ? void 0 : this.off + VV)
      }
      forward(VV) {
        VV == this.len ? this.next() : (this.len -= VV, this.off += VV)
      }
      forward2(VV) {
        -1 == this.ins ? this.forward(VV) : VV == this.ins ? this.next() : (this.ins -= VV, this.off += VV)
      }
    }
    class oV {
      constructor(VV, XV, PV) {
        this.from = VV, this.to = XV, this.flags = PV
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
        let VV = 7 & this.flags;
        return 7 == VV ? null : VV
      }
      get goalColumn() {
        let VV = this.flags >> 6;
        return 16777215 == VV ? void 0 : VV
      }
      map(VV) {
        let XV, PV, tV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? XV = PV = VV.mapPos(this.from, tV) : (XV = VV.mapPos(this.from, 1), PV = VV.mapPos(this.to, -1)), XV == this.from && PV == this.to ? this : new oV(XV, PV, this.flags)
      }
      extend(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV,
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (VV <= this.anchor && XV >= this.anchor) return hV.range(VV, XV, void 0, void 0, PV);
        let tV = Math.abs(VV - this.anchor) > Math.abs(XV - this.anchor) ? VV : XV;
        return hV.range(this.anchor, tV, void 0, void 0, PV)
      }
      eq(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == VV.anchor && this.head == VV.head && this.goalColumn == VV.goalColumn && (!XV || !this.empty || this.assoc == VV.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(VV) {
        if (!VV || "number" != typeof VV.anchor || "number" != typeof VV.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return hV.range(VV.anchor, VV.head)
      }
      static create(VV, XV, PV) {
        return new oV(VV, XV, PV)
      }
    }
    class hV {
      constructor(VV, XV) {
        this.Lw = VV, this.mainIndex = XV
      }
      map(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return VV.empty ? this : hV.create(this.Lw.map((PV => PV.map(VV, XV))), this.mainIndex)
      }
      eq(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.Lw.length != VV.Lw.length || this.mainIndex != VV.mainIndex) return !1;
        for (let PV = 0; PV < this.Lw.length; PV++)
          if (!this.Lw[PV].eq(VV.Lw[PV], XV)) return !1;
        return !0
      }
      get main() {
        return this.Lw[this.mainIndex]
      }
      asSingle() {
        return 1 == this.Lw.length ? this : new hV([this.main], 0)
      }
      addRange(VV) {
        let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return hV.create([VV].concat(this.Lw), XV ? 0 : this.mainIndex + 1)
      }
      replaceRange(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          PV = this.Lw.slice();
        return PV[XV] = VV, hV.create(PV, this.mainIndex)
      }
      toJSON() {
        return {
          Lw: this.Lw.map((VV => VV.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(VV) {
        if (!VV || !Array.isArray(VV.Lw) || "number" != typeof VV.main || VV.main >= VV.Lw.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new hV(VV.Lw.map((VV => oV.fromJSON(VV))), VV.main)
      }
      static single(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV;
        return new hV([hV.range(VV, XV)], 0)
      }
      static create(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == VV.length) throw new RangeError("A selection needs at least one range");
        for (let PV = 0, tV = 0; tV < VV.length; tV++) {
          let pV = VV[tV];
          if (pV.empty ? pV.from <= PV : pV.from < PV) return hV.normalized(VV.slice(), XV);
          PV = pV.to
        }
        return new hV(VV, XV)
      }
      static cursor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          PV = arguments.length > 2 ? arguments[2] : void 0,
          tV = arguments.length > 3 ? arguments[3] : void 0;
        return oV.create(VV, VV, (0 == XV ? 0 : XV < 0 ? 8 : 16) | (null == PV ? 7 : Math.min(6, PV)) | (null !== tV && void 0 !== tV ? tV : 16777215) << 6)
      }
      static range(VV, XV, PV, tV, pV) {
        let fV = (null !== PV && void 0 !== PV ? PV : 16777215) << 6 | (null == tV ? 7 : Math.min(6, tV));
        return pV || VV == XV || (pV = XV < VV ? 1 : -1), XV < VV ? oV.create(XV, VV, 48 | fV) : oV.create(VV, XV, (pV ? pV < 0 ? 8 : 16 : 0) | fV)
      }
      static normalized(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          PV = VV[XV];
        VV.sort(((VV, XV) => VV.from - XV.from)), XV = VV.indexOf(PV);
        for (let tV = 1; tV < VV.length; tV++) {
          let PV = VV[tV],
            pV = VV[tV - 1];
          if (PV.empty ? PV.from <= pV.to : PV.from < pV.to) {
            let fV = pV.from,
              IV = Math.max(PV.to, pV.to);
            tV <= XV && XV--, VV.splice(--tV, 2, PV.anchor > PV.head ? hV.range(IV, fV) : hV.range(fV, IV))
          }
        }
        return new hV(VV, XV)
      }
    }

    function qV(VV, XV) {
      for (let PV of VV.Lw)
        if (PV.to > XV) throw new RangeError("Selection points outside of document")
    }
    let GV = 0;
    class JV {
      constructor(VV, XV, PV, tV, pV) {
        this.combine = VV, this.compareInput = XV, this.compare = PV, this.isStatic = tV, this.id = GV++, this.default = VV([]), this.extensions = "function" == typeof pV ? pV(this) : pV
      }
      get reader() {
        return this
      }
      static define() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new JV(VV.combine || (VV => VV), VV.compareInput || ((VV, XV) => VV === XV), VV.compare || (VV.combine ? (VV, XV) => VV === XV : NV), !!VV.static, VV.enables)
      }
      of(VV) {
        return new RV([], this, 0, VV)
      }
      compute(VV, XV) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new RV(VV, this, 1, XV)
      }
      computeN(VV, XV) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new RV(VV, this, 2, XV)
      }
      from(VV, XV) {
        return XV || (XV = VV => VV), this.compute([VV], (PV => XV(PV.field(VV))))
      }
    }

    function NV(VV, XV) {
      return VV == XV || VV.length == XV.length && VV.every(((VV, PV) => VV === XV[PV]))
    }
    class RV {
      constructor(VV, XV, PV, tV) {
        this.dependencies = VV, this.facet = XV, this.type = PV, this.value = tV, this.id = GV++
      }
      dynamicSlot(VV) {
        var XV;
        let PV = this.value,
          tV = this.facet.compareInput,
          pV = this.id,
          fV = VV[pV] >> 1,
          IV = 2 == this.type,
          SV = !1,
          gV = !1,
          jV = [];
        for (let ZV of this.dependencies) "doc" == ZV ? SV = !0 : "selection" == ZV ? gV = !0 : 0 == (1 & (null !== (XV = VV[ZV.id]) && void 0 !== XV ? XV : 1)) && jV.push(VV[ZV.id]);
        return {
          create: VV => (VV.values[fV] = PV(VV), 1),
          update(VV, XV) {
            if (SV && XV.docChanged || gV && (XV.docChanged || XV.selection) || AV(VV, jV)) {
              let XV = PV(VV);
              if (IV ? !MV(XV, VV.values[fV], tV) : !tV(XV, VV.values[fV])) return VV.values[fV] = XV, 1
            }
            return 0
          },
          reconfigure: (VV, XV) => {
            let SV, gV = XV.config.address[pV];
            if (null != gV) {
              let pV = ZX(XV, gV);
              if (this.dependencies.every((PV => PV instanceof JV ? XV.facet(PV) === VV.facet(PV) : !(PV instanceof HV) || XV.field(PV, !1) == VV.field(PV, !1))) || (IV ? MV(SV = PV(VV), pV, tV) : tV(SV = PV(VV), pV))) return VV.values[fV] = pV, 0
            } else SV = PV(VV);
            return VV.values[fV] = SV, 1
          }
        }
      }
    }

    function MV(VV, XV, PV) {
      if (VV.length != XV.length) return !1;
      for (let tV = 0; tV < VV.length; tV++)
        if (!PV(VV[tV], XV[tV])) return !1;
      return !0
    }

    function AV(VV, XV) {
      let PV = !1;
      for (let tV of XV) 1 & jX(VV, tV) && (PV = !0);
      return PV
    }

    function yV(VV, XV, PV) {
      let tV = PV.map((XV => VV[XV.id])),
        pV = PV.map((VV => VV.type)),
        fV = tV.filter((VV => !(1 & VV))),
        IV = VV[XV.id] >> 1;

      function SV(VV) {
        let PV = [];
        for (let XV = 0; XV < tV.length; XV++) {
          let fV = ZX(VV, tV[XV]);
          if (2 == pV[XV])
            for (let VV of fV) PV.push(VV);
          else PV.push(fV)
        }
        return XV.combine(PV)
      }
      return {
        create(VV) {
          for (let XV of tV) jX(VV, XV);
          return VV.values[IV] = SV(VV), 1
        },
        update(VV, PV) {
          if (!AV(VV, fV)) return 0;
          let tV = SV(VV);
          return XV.compare(tV, VV.values[IV]) ? 0 : (VV.values[IV] = tV, 1)
        },
        reconfigure(VV, pV) {
          let fV = AV(VV, tV),
            gV = pV.config.facets[XV.id],
            jV = pV.facet(XV);
          if (gV && !fV && NV(PV, gV)) return VV.values[IV] = jV, 0;
          let ZV = SV(VV);
          return XV.compare(ZV, jV) ? (VV.values[IV] = jV, 0) : (VV.values[IV] = ZV, 1)
        }
      }
    }
    const xV = JV.define({
      static: !0
    });
    class HV {
      constructor(VV, XV, PV, tV, pV) {
        this.id = VV, this.createF = XV, this.updateF = PV, this.compareF = tV, this.spec = pV, this.provides = void 0
      }
      static define(VV) {
        let XV = new HV(GV++, VV.create, VV.update, VV.compare || ((VV, XV) => VV === XV), VV);
        return VV.provide && (XV.provides = VV.provide(XV)), XV
      }
      create(VV) {
        let XV = VV.facet(xV).find((VV => VV.field == this));
        return ((null === XV || void 0 === XV ? void 0 : XV.create) || this.createF)(VV)
      }
      slot(VV) {
        let XV = VV[this.id] >> 1;
        return {
          create: VV => (VV.values[XV] = this.create(VV), 1),
          update: (VV, PV) => {
            let tV = VV.values[XV],
              pV = this.updateF(tV, PV);
            return this.compareF(tV, pV) ? 0 : (VV.values[XV] = pV, 1)
          },
          reconfigure: (VV, PV) => {
            let tV, pV = VV.facet(xV),
              fV = PV.facet(xV);
            return (tV = pV.find((VV => VV.field == this))) && tV != fV.find((VV => VV.field == this)) ? (VV.values[XV] = tV.create(VV), 1) : null != PV.config.address[this.id] ? (VV.values[XV] = PV.field(this), 0) : (VV.values[XV] = this.create(VV), 1)
          }
        }
      }
      init(VV) {
        return [this, xV.of({
          field: this,
          create: VV
        })]
      }
      get extension() {
        return this
      }
    }
    const mV = 4,
      VX = 3,
      XX = 2,
      PX = 1;

    function tX(VV) {
      return XV => new fX(XV, VV)
    }
    const pX = {
      highest: tX(0),
      high: tX(PX),
      default: tX(XX),
      low: tX(VX),
      lowest: tX(mV)
    };
    class fX {
      constructor(VV, XV) {
        this.inner = VV, this.prec = XV
      }
    }
    class IX {
      of(VV) {
        return new SX(this, VV)
      }
      reconfigure(VV) {
        return IX.reconfigure.of({
          compartment: this,
          extension: VV
        })
      }
      get(VV) {
        return VV.config.compartments.get(this)
      }
    }
    class SX {
      constructor(VV, XV) {
        this.compartment = VV, this.inner = XV
      }
    }
    class gX {
      constructor(VV, XV, PV, tV, pV, fV) {
        for (this.base = VV, this.compartments = XV, this.dynamicSlots = PV, this.address = tV, this.staticValues = pV, this.facets = fV, this.statusTemplate = []; this.statusTemplate.length < PV.length;) this.statusTemplate.push(0)
      }
      staticFacet(VV) {
        let XV = this.address[VV.id];
        return null == XV ? VV.default : this.staticValues[XV >> 1]
      }
      static resolve(VV, XV, PV) {
        let tV = [],
          pV = Object.create(null),
          fV = new Map;
        for (let cV of function(VV, XV, PV) {
            let tV = [
                [],
                [],
                [],
                [],
                []
              ],
              pV = new Map;

            function fV(VV, IV) {
              let SV = pV.get(VV);
              if (null != SV) {
                if (SV <= IV) return;
                let XV = tV[SV].indexOf(VV);
                XV > -1 && tV[SV].splice(XV, 1), VV instanceof SX && PV.delete(VV.compartment)
              }
              if (pV.set(VV, IV), Array.isArray(VV))
                for (let XV of VV) fV(XV, IV);
              else if (VV instanceof SX) {
                if (PV.has(VV.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let tV = XV.get(VV.compartment) || VV.inner;
                PV.set(VV.compartment, tV), fV(tV, IV)
              } else if (VV instanceof fX) fV(VV.inner, VV.prec);
              else if (VV instanceof HV) tV[IV].push(VV), VV.provides && fV(VV.provides, IV);
              else if (VV instanceof RV) tV[IV].push(VV), VV.facet.extensions && fV(VV.facet.extensions, XX);
              else {
                let XV = VV.extension;
                if (!XV) throw new Error(`Unrecognized extension value in extension set (${VV}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                fV(XV, IV)
              }
            }
            return fV(VV, XX), tV.reduce(((VV, XV) => VV.concat(XV)))
          }(VV, XV, fV)) cV instanceof HV ? tV.push(cV) : (pV[cV.facet.id] || (pV[cV.facet.id] = [])).push(cV);
        let IV = Object.create(null),
          SV = [],
          gV = [];
        for (let cV of tV) IV[cV.id] = gV.length << 1, gV.push((VV => cV.slot(VV)));
        let jV = null === PV || void 0 === PV ? void 0 : PV.config.facets;
        for (let cV in pV) {
          let VV = pV[cV],
            XV = VV[0].facet,
            tV = jV && jV[cV] || [];
          if (VV.every((VV => 0 == VV.type)))
            if (IV[XV.id] = SV.length << 1 | 1, NV(tV, VV)) SV.push(PV.facet(XV));
            else {
              let tV = XV.combine(VV.map((VV => VV.value)));
              SV.push(PV && XV.compare(tV, PV.facet(XV)) ? PV.facet(XV) : tV)
            }
          else {
            for (let XV of VV) 0 == XV.type ? (IV[XV.id] = SV.length << 1 | 1, SV.push(XV.value)) : (IV[XV.id] = gV.length << 1, gV.push((VV => XV.dynamicSlot(VV))));
            IV[XV.id] = gV.length << 1, gV.push((PV => yV(PV, XV, VV)))
          }
        }
        let ZV = gV.map((VV => VV(IV)));
        return new gX(VV, fV, ZV, IV, SV, pV)
      }
    }

    function jX(VV, XV) {
      if (1 & XV) return 2;
      let PV = XV >> 1,
        tV = VV.status[PV];
      if (4 == tV) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & tV) return tV;
      VV.status[PV] = 4;
      let pV = VV.computeSlot(VV, VV.config.dynamicSlots[PV]);
      return VV.status[PV] = 2 | pV
    }

    function ZX(VV, XV) {
      return 1 & XV ? VV.config.staticValues[XV >> 1] : VV.values[XV >> 1]
    }
    const cX = JV.define(),
      bX = JV.define({
        combine: VV => VV.some((VV => VV)),
        static: !0
      }),
      kX = JV.define({
        combine: VV => VV.length ? VV[0] : void 0,
        static: !0
      }),
      LX = JV.define(),
      TX = JV.define(),
      wX = JV.define(),
      nX = JV.define({
        combine: VV => !!VV.length && VV[0]
      });
    class eX {
      constructor(VV, XV) {
        this.type = VV, this.value = XV
      }
      static define() {
        return new sX
      }
    }
    class sX {
      of(VV) {
        return new eX(this, VV)
      }
    }
    class YX {
      constructor(VV) {
        this.map = VV
      }
      of(VV) {
        return new UX(this, VV)
      }
    }
    class UX {
      constructor(VV, XV) {
        this.type = VV, this.value = XV
      }
      map(VV) {
        let XV = this.type.map(this.value, VV);
        return void 0 === XV ? void 0 : XV == this.value ? this : new UX(this.type, XV)
      }
      is(VV) {
        return this.type == VV
      }
      static define() {
        return new YX((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (VV => VV))
      }
      static mapEffects(VV, XV) {
        if (!VV.length) return VV;
        let PV = [];
        for (let tV of VV) {
          let VV = tV.map(XV);
          VV && PV.push(VV)
        }
        return PV
      }
    }
    UX.reconfigure = UX.define(), UX.appendConfig = UX.define();
    class CX {
      constructor(VV, XV, PV, tV, pV, fV) {
        this.startState = VV, this.changes = XV, this.selection = PV, this.effects = tV, this.annotations = pV, this.scrollIntoView = fV, this._doc = null, this._state = null, PV && qV(PV, XV.newLength), pV.some((VV => VV.type == CX.time)) || (this.annotations = pV.concat(CX.time.of(Date.now())))
      }
      static create(VV, XV, PV, tV, pV, fV) {
        return new CX(VV, XV, PV, tV, pV, fV)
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
      annotation(VV) {
        for (let XV of this.annotations)
          if (XV.type == VV) return XV.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(VV) {
        let XV = this.annotation(CX.userEvent);
        return !(!XV || !(XV == VV || XV.length > VV.length && XV.slice(0, VV.length) == VV && "." == XV[VV.length]))
      }
    }

    function lX(VV, XV) {
      let PV = [];
      for (let tV = 0, pV = 0;;) {
        let fV, IV;
        if (tV < VV.length && (pV == XV.length || XV[pV] >= VV[tV])) fV = VV[tV++], IV = VV[tV++];
        else {
          if (!(pV < XV.length)) return PV;
          fV = XV[pV++], IV = XV[pV++]
        }!PV.length || PV[PV.length - 1] < fV ? PV.push(fV, IV) : PV[PV.length - 1] < IV && (PV[PV.length - 1] = IV)
      }
    }

    function EX(VV, XV, PV) {
      var tV;
      let pV, fV, IV;
      return PV ? (pV = XV.changes, fV = iV.empty(XV.changes.length), IV = VV.changes.compose(XV.changes)) : (pV = XV.changes.map(VV.changes), fV = VV.changes.mapDesc(XV.changes, !0), IV = VV.changes.compose(pV)), {
        changes: IV,
        selection: XV.selection ? XV.selection.map(fV) : null === (tV = VV.selection) || void 0 === tV ? void 0 : tV.map(pV),
        effects: UX.mapEffects(VV.effects, pV).concat(UX.mapEffects(XV.effects, fV)),
        annotations: VV.annotations.length ? VV.annotations.concat(XV.annotations) : XV.annotations,
        scrollIntoView: VV.scrollIntoView || XV.scrollIntoView
      }
    }

    function OX(VV, XV, PV) {
      let tV = XV.selection,
        pV = rX(XV.annotations);
      return XV.userEvent && (pV = pV.concat(CX.userEvent.of(XV.userEvent))), {
        changes: XV.changes instanceof iV ? XV.changes : iV.of(XV.changes || [], PV, VV.facet(kX)),
        selection: tV && (tV instanceof hV ? tV : hV.single(tV.anchor, tV.head)),
        effects: rX(XV.effects),
        annotations: pV,
        scrollIntoView: !!XV.scrollIntoView
      }
    }

    function FX(VV, XV, PV) {
      let tV = OX(VV, XV.length ? XV[0] : {}, VV.doc.length);
      XV.length && !1 === XV[0].filter && (PV = !1);
      for (let fV = 1; fV < XV.length; fV++) {
        !1 === XV[fV].filter && (PV = !1);
        let pV = !!XV[fV].sequential;
        tV = EX(tV, OX(VV, XV[fV], pV ? tV.changes.newLength : VV.doc.length), pV)
      }
      let pV = CX.create(VV, tV.changes, tV.selection, tV.effects, tV.annotations, tV.scrollIntoView);
      return function(VV) {
        let XV = VV.startState,
          PV = XV.facet(wX),
          tV = VV;
        for (let pV = PV.length - 1; pV >= 0; pV--) {
          let fV = PV[pV](VV);
          fV && Object.keys(fV).length && (tV = EX(tV, OX(XV, fV, VV.changes.newLength), !0))
        }
        return tV == VV ? VV : CX.create(XV, VV.changes, VV.selection, tV.effects, tV.annotations, tV.scrollIntoView)
      }(PV ? function(VV) {
        let XV = VV.startState,
          PV = !0;
        for (let pV of XV.facet(LX)) {
          let XV = pV(VV);
          if (!1 === XV) {
            PV = !1;
            break
          }
          Array.isArray(XV) && (PV = !0 === PV ? XV : lX(PV, XV))
        }
        if (!0 !== PV) {
          let tV, pV;
          if (!1 === PV) pV = VV.changes.invertedDesc, tV = iV.empty(XV.doc.length);
          else {
            let XV = VV.changes.filter(PV);
            tV = XV.changes, pV = XV.filtered.mapDesc(XV.changes).invertedDesc
          }
          VV = CX.create(XV, tV, VV.selection && VV.selection.map(pV), UX.mapEffects(VV.effects, pV), VV.annotations, VV.scrollIntoView)
        }
        let tV = XV.facet(TX);
        for (let pV = tV.length - 1; pV >= 0; pV--) {
          let PV = tV[pV](VV);
          VV = PV instanceof CX ? PV : Array.isArray(PV) && 1 == PV.length && PV[0] instanceof CX ? PV[0] : FX(XV, rX(PV), !1)
        }
        return VV
      }(pV) : pV)
    }
    CX.time = eX.define(), CX.userEvent = eX.define(), CX.addToHistory = eX.define(), CX.remote = eX.define();
    const KX = [];

    function rX(VV) {
      return null == VV ? KX : Array.isArray(VV) ? VV : [VV]
    }
    var WX = function(VV) {
      return VV[VV.Word = 0] = "Word", VV[VV.Space = 1] = "Space", VV[VV.Other = 2] = "Other", VV
    }(WX || (WX = {}));
    const dX = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let aX;
    try {
      aX = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (PP) {}

    function iX(VV) {
      return XV => {
        if (!/\S/.test(XV)) return WX.Space;
        if (function(VV) {
            if (aX) return aX.test(VV);
            for (let XV = 0; XV < VV.length; XV++) {
              let PV = VV[XV];
              if (/\w/.test(PV) || PV > "\x80" && (PV.toUpperCase() != PV.toLowerCase() || dX.test(PV))) return !0
            }
            return !1
          }(XV)) return WX.Word;
        for (let PV = 0; PV < VV.length; PV++)
          if (XV.indexOf(VV[PV]) > -1) return WX.Word;
        return WX.Other
      }
    }
    class zX {
      constructor(VV, XV, PV, tV, pV, fV) {
        this.config = VV, this.doc = XV, this.selection = PV, this.values = tV, this.status = VV.statusTemplate.slice(), this.computeSlot = pV, fV && (fV._state = this);
        for (let IV = 0; IV < this.config.dynamicSlots.length; IV++) jX(this, IV << 1);
        this.computeSlot = null
      }
      field(VV) {
        let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          PV = this.config.address[VV.id];
        if (null != PV) return jX(this, PV), ZX(this, PV);
        if (XV) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
        return FX(this, XV, !0)
      }
      applyTransaction(VV) {
        let XV, PV = this.config,
          {
            base: tV,
            compartments: pV
          } = PV;
        for (let IV of VV.effects) IV.is(IX.reconfigure) ? (PV && (pV = new Map, PV.compartments.forEach(((VV, XV) => pV.set(XV, VV))), PV = null), pV.set(IV.value.compartment, IV.value.extension)) : IV.is(UX.reconfigure) ? (PV = null, tV = IV.value) : IV.is(UX.appendConfig) && (PV = null, tV = rX(tV).concat(IV.value));
        if (PV) XV = VV.startState.values.slice();
        else {
          PV = gX.resolve(tV, pV, this), XV = new zX(PV, this.doc, this.selection, PV.dynamicSlots.map((() => null)), ((VV, XV) => XV.reconfigure(VV, this)), null).values
        }
        let fV = VV.startState.facet(bX) ? VV.newSelection : VV.newSelection.asSingle();
        new zX(PV, VV.newDoc, fV, XV, ((XV, PV) => PV.update(XV, VV)), VV)
      }
      replaceSelection(VV) {
        return "string" == typeof VV && (VV = this.toText(VV)), this.changeByRange((XV => ({
          changes: {
            from: XV.from,
            to: XV.to,
            insert: VV
          },
          range: hV.cursor(XV.from + VV.length)
        })))
      }
      changeByRange(VV) {
        let XV = this.selection,
          PV = VV(XV.Lw[0]),
          tV = this.changes(PV.changes),
          pV = [PV.range],
          fV = rX(PV.effects);
        for (let IV = 1; IV < XV.Lw.length; IV++) {
          let PV = VV(XV.Lw[IV]),
            SV = this.changes(PV.changes),
            gV = SV.map(tV);
          for (let VV = 0; VV < IV; VV++) pV[VV] = pV[VV].map(gV);
          let jV = tV.mapDesc(SV, !0);
          pV.push(PV.range.map(jV)), tV = tV.compose(gV), fV = UX.mapEffects(fV, gV).concat(UX.mapEffects(rX(PV.effects), jV))
        }
        return {
          changes: tV,
          selection: hV.create(pV, XV.mainIndex),
          effects: fV
        }
      }
      changes() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return VV instanceof iV ? VV : iV.of(VV, this.doc.length, this.facet(zX.lineSeparator))
      }
      toText(VV) {
        return TV.of(VV.split(this.facet(zX.lineSeparator) || WV))
      }
      sliceDoc() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(VV, XV, this.lineBreak)
      }
      facet(VV) {
        let XV = this.config.address[VV.id];
        return null == XV ? VV.default : (jX(this, XV), ZX(this, XV))
      }
      toJSON(VV) {
        let XV = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (VV)
          for (let PV in VV) {
            let tV = VV[PV];
            tV instanceof HV && null != this.config.address[tV.id] && (XV[PV] = tV.spec.toJSON(this.field(VV[PV]), this))
          }
        return XV
      }
      static fromJSON(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          PV = arguments.length > 2 ? arguments[2] : void 0;
        if (!VV || "string" != typeof VV.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let tV = [];
        if (PV)
          for (let pV in PV)
            if (Object.prototype.hasOwnProperty.call(VV, pV)) {
              let XV = PV[pV],
                fV = VV[pV];
              tV.push(XV.init((VV => XV.spec.fromJSON(fV, VV))))
            } return zX.create({
          doc: VV.doc,
          selection: hV.fromJSON(VV.selection),
          extensions: XV.extensions ? tV.concat([XV.extensions]) : tV
        })
      }
      static create() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          XV = gX.resolve(VV.extensions || [], new Map),
          PV = VV.doc instanceof TV ? VV.doc : TV.of((VV.doc || "").split(XV.staticFacet(zX.lineSeparator) || WV)),
          tV = VV.selection ? VV.selection instanceof hV ? VV.selection : hV.single(VV.selection.anchor, VV.selection.head) : hV.single(0);
        return qV(tV, PV.length), XV.staticFacet(bX) || (tV = tV.asSingle()), new zX(XV, PV, tV, XV.dynamicSlots.map((() => null)), ((VV, XV) => XV.create(VV)), null)
      }
      get tabSize() {
        return this.facet(zX.tabSize)
      }
      get lineBreak() {
        return this.facet(zX.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(nX)
      }
      phrase(VV) {
        for (var XV = arguments.length, PV = new Array(XV > 1 ? XV - 1 : 0), tV = 1; tV < XV; tV++) PV[tV - 1] = arguments[tV];
        for (let pV of this.facet(zX.phrases))
          if (Object.prototype.hasOwnProperty.call(pV, VV)) {
            VV = pV[VV];
            break
          } return PV.length && (VV = VV.replace(/\$(\$|\d*)/g, ((VV, XV) => {
          if ("$" == XV) return "$";
          let tV = +(XV || 1);
          return !tV || tV > PV.length ? VV : PV[tV - 1]
        }))), VV
      }
      languageDataAt(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          tV = [];
        for (let pV of this.facet(cX))
          for (let fV of pV(this, XV, PV)) Object.prototype.hasOwnProperty.call(fV, VV) && tV.push(fV[VV]);
        return tV
      }
      charCategorizer(VV) {
        let XV = this.languageDataAt("wordChars", VV);
        return iX(XV.length ? XV[0] : "")
      }
      wordAt(VV) {
        let {
          text: XV,
          from: PV,
          length: tV
        } = this.doc.lineAt(VV), pV = this.charCategorizer(VV), fV = VV - PV, IV = VV - PV;
        for (; fV > 0;) {
          let VV = OV(XV, fV, !1);
          if (pV(XV.slice(VV, fV)) != WX.Word) break;
          fV = VV
        }
        for (; IV < tV;) {
          let VV = OV(XV, IV);
          if (pV(XV.slice(IV, VV)) != WX.Word) break;
          IV = VV
        }
        return fV == IV ? null : hV.range(fV + PV, IV + PV)
      }
    }

    function uX(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tV = {};
      for (let pV of VV)
        for (let VV of Object.keys(pV)) {
          let XV = pV[VV],
            fV = tV[VV];
          if (void 0 === fV) tV[VV] = XV;
          else if (fV === XV || void 0 === XV);
          else {
            if (!Object.hasOwnProperty.call(PV, VV)) throw new Error("Config merge conflict for field " + VV);
            tV[VV] = PV[VV](fV, XV)
          }
        }
      for (let pV in XV) void 0 === tV[pV] && (tV[pV] = XV[pV]);
      return tV
    }
    zX.allowMultipleSelections = bX, zX.tabSize = JV.define({
      combine: VV => VV.length ? VV[0] : 4
    }), zX.lineSeparator = kX, zX.readOnly = nX, zX.phrases = JV.define({
      compare(VV, XV) {
        let PV = Object.keys(VV),
          tV = Object.keys(XV);
        return PV.length == tV.length && PV.every((PV => VV[PV] == XV[PV]))
      }
    }), zX.languageData = cX, zX.changeFilter = LX, zX.transactionFilter = TX, zX.transactionExtender = wX, IX.reconfigure = UX.define();
    class vX {
      eq(VV) {
        return this == VV
      }
      range(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV;
        return BX.create(VV, XV, this)
      }
    }

    function DX(VV, XV) {
      return VV == XV || VV.constructor == XV.constructor && VV.eq(XV)
    }
    vX.prototype.startSide = vX.prototype.endSide = 0, vX.prototype.point = !1, vX.prototype.mapMode = dV.TrackDel;
    class BX {
      constructor(VV, XV, PV) {
        this.from = VV, this.to = XV, this.value = PV
      }
      static create(VV, XV, PV) {
        return new BX(VV, XV, PV)
      }
    }

    function QX(VV, XV) {
      return VV.from - XV.from || VV.value.startSide - XV.value.startSide
    }
    class oX {
      constructor(VV, XV, PV, tV) {
        this.from = VV, this.to = XV, this.value = PV, this.ggV = tV
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          pV = PV ? this.to : this.from;
        for (let fV = tV, IV = pV.length;;) {
          if (fV == IV) return fV;
          let tV = fV + IV >> 1,
            SV = pV[tV] - VV || (PV ? this.value[tV].endSide : this.value[tV].startSide) - XV;
          if (tV == fV) return SV >= 0 ? fV : IV;
          SV >= 0 ? IV = tV : fV = tV + 1
        }
      }
      between(VV, XV, PV, tV) {
        for (let pV = this.findIndex(XV, -1e9, !0), fV = this.findIndex(PV, 1e9, !1, pV); pV < fV; pV++)
          if (!1 === tV(this.from[pV] + VV, this.to[pV] + VV, this.value[pV])) return !1
      }
      map(VV, XV) {
        let PV = [],
          tV = [],
          pV = [],
          fV = -1,
          IV = -1;
        for (let SV = 0; SV < this.value.length; SV++) {
          let gV, jV, ZV = this.value[SV],
            cV = this.from[SV] + VV,
            bV = this.to[SV] + VV;
          if (cV == bV) {
            let VV = XV.mapPos(cV, ZV.startSide, ZV.mapMode);
            if (null == VV) continue;
            if (gV = jV = VV, ZV.startSide != ZV.endSide && (jV = XV.mapPos(cV, ZV.endSide), jV < gV)) continue
          } else if (gV = XV.mapPos(cV, ZV.startSide), jV = XV.mapPos(bV, ZV.endSide), gV > jV || gV == jV && ZV.startSide > 0 && ZV.endSide <= 0) continue;
          (jV - gV || ZV.endSide - ZV.startSide) < 0 || (fV < 0 && (fV = gV), ZV.point && (IV = Math.max(IV, jV - gV)), PV.push(ZV), tV.push(gV - fV), pV.push(jV - fV))
        }
        return {
          mapped: PV.length ? new oX(tV, pV, PV, IV) : null,
          pos: fV
        }
      }
    }
    class hX {
      constructor(VV, XV, PV, tV) {
        this.chunkPos = VV, this.chunk = XV, this.nextLayer = PV, this.ggV = tV
      }
      static create(VV, XV, PV, tV) {
        return new hX(VV, XV, PV, tV)
      }
      get length() {
        let VV = this.chunk.length - 1;
        return VV < 0 ? 0 : Math.max(this.chunkEnd(VV), this.nextLayer.length)
      }
      get size() {
        if (this.Yc) return 0;
        let VV = this.nextLayer.size;
        for (let XV of this.chunk) VV += XV.value.length;
        return VV
      }
      chunkEnd(VV) {
        return this.chunkPos[VV] + this.chunk[VV].length
      }
      update(VV) {
        let {
          add: XV = [],
          sort: PV = !1,
          filterFrom: tV = 0,
          filterTo: pV = this.length
        } = VV, fV = VV.filter;
        if (0 == XV.length && !fV) return this;
        if (PV && (XV = XV.slice().sort(QX)), this.Yc) return XV.length ? hX.of(XV) : this;
        let IV = new JX(this, null, -1).goto(0),
          SV = 0,
          gV = [],
          jV = new qX;
        for (; IV.value || SV < XV.length;)
          if (SV < XV.length && (IV.from - XV[SV].from || IV.startSide - XV[SV].value.startSide) >= 0) {
            let VV = XV[SV++];
            jV.addInner(VV.from, VV.to, VV.value) || gV.push(VV)
          } else 1 == IV.rangeIndex && IV.chunkIndex < this.chunk.length && (SV == XV.length || this.chunkEnd(IV.chunkIndex) < XV[SV].from) && (!fV || tV > this.chunkEnd(IV.chunkIndex) || pV < this.chunkPos[IV.chunkIndex]) && jV.addChunk(this.chunkPos[IV.chunkIndex], this.chunk[IV.chunkIndex]) ? IV.nextChunk() : ((!fV || tV > IV.to || pV < IV.from || fV(IV.from, IV.to, IV.value)) && (jV.addInner(IV.from, IV.to, IV.value) || gV.push(BX.create(IV.from, IV.to, IV.value))), IV.next());
        return jV.finishInner(this.nextLayer.Yc && !gV.length ? hX.empty : this.nextLayer.update({
          add: gV,
          filter: fV,
          filterFrom: tV,
          filterTo: pV
        }))
      }
      map(VV) {
        if (VV.empty || this.Yc) return this;
        let XV = [],
          PV = [],
          tV = -1;
        for (let fV = 0; fV < this.chunk.length; fV++) {
          let pV = this.chunkPos[fV],
            IV = this.chunk[fV],
            SV = VV.touchesRange(pV, pV + IV.length);
          if (!1 === SV) tV = Math.max(tV, IV.ggV), XV.push(IV), PV.push(VV.mapPos(pV));
          else if (!0 === SV) {
            let {
              mapped: fV,
              pos: SV
            } = IV.map(pV, VV);
            fV && (tV = Math.max(tV, fV.ggV), XV.push(fV), PV.push(SV))
          }
        }
        let pV = this.nextLayer.map(VV);
        return 0 == XV.length ? pV : new hX(PV, XV, pV || hX.empty, tV)
      }
      between(VV, XV, PV) {
        if (!this.Yc) {
          for (let tV = 0; tV < this.chunk.length; tV++) {
            let pV = this.chunkPos[tV],
              fV = this.chunk[tV];
            if (XV >= pV && VV <= pV + fV.length && !1 === fV.between(pV, VV - pV, XV - pV, PV)) return
          }
          this.nextLayer.between(VV, XV, PV)
        }
      }
      iter() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return NX.from([this]).goto(VV)
      }
      get Yc() {
        return this.nextLayer == this
      }
      static iter(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return NX.from(VV).goto(XV)
      }
      static compare(VV, XV, PV, tV) {
        let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          fV = VV.filter((VV => VV.ggV > 0 || !VV.Yc && VV.ggV >= pV)),
          IV = XV.filter((VV => VV.ggV > 0 || !VV.Yc && VV.ggV >= pV)),
          SV = GX(fV, IV, PV),
          gV = new MX(fV, SV, pV),
          jV = new MX(IV, SV, pV);
        PV.iterGaps(((VV, XV, PV) => AX(gV, VV, jV, XV, PV, tV))), PV.empty && 0 == PV.length && AX(gV, 0, jV, 0, 0, tV)
      }
      static eq(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tV = arguments.length > 3 ? arguments[3] : void 0;
        null == tV && (tV = 999999999);
        let pV = VV.filter((VV => !VV.Yc && XV.indexOf(VV) < 0)),
          fV = XV.filter((XV => !XV.Yc && VV.indexOf(XV) < 0));
        if (pV.length != fV.length) return !1;
        if (!pV.length) return !0;
        let IV = GX(pV, fV),
          SV = new MX(pV, IV, 0).goto(PV),
          gV = new MX(fV, IV, 0).goto(PV);
        for (;;) {
          if (SV.to != gV.to || !yX(SV.active, gV.active) || SV.point && (!gV.point || !DX(SV.point, gV.point))) return !1;
          if (SV.to > tV) return !0;
          SV.next(), gV.next()
        }
      }
      static spans(VV, XV, PV, tV) {
        let pV = new MX(VV, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(XV),
          fV = XV,
          IV = pV.openStart;
        for (;;) {
          let VV = Math.min(pV.to, PV);
          if (pV.point) {
            let PV = pV.activeForPoint(pV.to),
              SV = pV.pointFrom < XV ? PV.length + 1 : pV.point.startSide < 0 ? PV.length : Math.min(PV.length, IV);
            tV.point(fV, VV, pV.point, PV, SV, pV.pointRank), IV = Math.min(pV.openEnd(VV), PV.length)
          } else VV > fV && (tV.span(fV, VV, pV.active, IV), IV = pV.openEnd(VV));
          if (pV.to > PV) return IV + (pV.point && pV.to > PV ? 1 : 0);
          fV = pV.to, pV.next()
        }
      }
      static of (VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          PV = new qX;
        for (let tV of VV instanceof BX ? [VV] : XV ? function(VV) {
            if (VV.length > 1)
              for (let XV = VV[0], PV = 1; PV < VV.length; PV++) {
                let tV = VV[PV];
                if (QX(XV, tV) > 0) return VV.slice().sort(QX);
                XV = tV
              }
            return VV
          }(VV) : VV) PV.add(tV.from, tV.to, tV.value);
        return PV.finish()
      }
      static join(VV) {
        if (!VV.length) return hX.empty;
        let XV = VV[VV.length - 1];
        for (let PV = VV.length - 2; PV >= 0; PV--)
          for (let tV = VV[PV]; tV != hX.empty; tV = tV.nextLayer) XV = new hX(tV.chunkPos, tV.chunk, XV, Math.max(tV.ggV, XV.ggV));
        return XV
      }
    }
    hX.empty = new hX([], [], null, -1), hX.empty.nextLayer = hX.empty;
    class qX {
      finishChunk(VV) {
        this.chunks.push(new oX(this.from, this.to, this.value, this.ggV)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.ggV), this.ggV = -1, VV && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.ggV = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(VV, XV, PV) {
        this.addInner(VV, XV, PV) || (this.nextLayer || (this.nextLayer = new qX)).add(VV, XV, PV)
      }
      addInner(VV, XV, PV) {
        let tV = VV - this.lastTo || PV.startSide - this.last.endSide;
        if (tV <= 0 && (VV - this.lastFrom || PV.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(tV < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = VV), this.from.push(VV - this.chunkStart), this.to.push(XV - this.chunkStart), this.last = PV, this.lastFrom = VV, this.lastTo = XV, this.value.push(PV), PV.point && (this.ggV = Math.max(this.ggV, XV - VV)), !0)
      }
      addChunk(VV, XV) {
        if ((VV - this.lastTo || XV.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, XV.ggV), this.chunks.push(XV), this.chunkPos.push(VV);
        let PV = XV.value.length - 1;
        return this.last = XV.value[PV], this.lastFrom = XV.from[PV] + VV, this.lastTo = XV.to[PV] + VV, !0
      }
      finish() {
        return this.finishInner(hX.empty)
      }
      finishInner(VV) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return VV;
        let XV = hX.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(VV) : VV, this.setMaxPoint);
        return this.from = null, XV
      }
    }

    function GX(VV, XV, PV) {
      let tV = new Map;
      for (let fV of VV)
        for (let VV = 0; VV < fV.chunk.length; VV++) fV.chunk[VV].ggV <= 0 && tV.set(fV.chunk[VV], fV.chunkPos[VV]);
      let pV = new Set;
      for (let fV of XV)
        for (let VV = 0; VV < fV.chunk.length; VV++) {
          let XV = tV.get(fV.chunk[VV]);
          null == XV || (PV ? PV.mapPos(XV) : XV) != fV.chunkPos[VV] || (null === PV || void 0 === PV ? void 0 : PV.touchesRange(XV, XV + fV.chunk[VV].length)) || pV.add(fV.chunk[VV])
        }
      return pV
    }
    class JX {
      constructor(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = VV, this.skip = XV, this.jgV = PV, this.rank = tV
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(VV, XV, !1), this
      }
      gotoInner(VV, XV, PV) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let XV = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(XV) || this.layer.chunkEnd(this.chunkIndex) < VV || XV.ggV < this.jgV)) break;
          this.chunkIndex++, PV = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let tV = this.layer.chunk[this.chunkIndex].findIndex(VV - this.layer.chunkPos[this.chunkIndex], XV, !0);
          (!PV || this.rangeIndex < tV) && this.setRangeIndex(tV)
        }
        this.next()
      }
      forward(VV, XV) {
        (this.to - VV || this.endSide - XV) < 0 && this.gotoInner(VV, XV, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let VV = this.layer.chunkPos[this.chunkIndex],
              XV = this.layer.chunk[this.chunkIndex],
              PV = VV + XV.from[this.rangeIndex];
            if (this.from = PV, this.to = VV + XV.to[this.rangeIndex], this.value = XV.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.jgV < 0 || this.value.point && this.to - this.from >= this.jgV) break
          }
        }
      }
      setRangeIndex(VV) {
        if (VV == this.layer.chunk[this.chunkIndex].value.length) {
          if (this.chunkIndex++, this.skip)
            for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
          this.rangeIndex = 0
        } else this.rangeIndex = VV
      }
      nextChunk() {
        this.chunkIndex++, this.rangeIndex = 0, this.next()
      }
      compare(VV) {
        return this.from - VV.from || this.startSide - VV.startSide || this.rank - VV.rank || this.to - VV.to || this.endSide - VV.endSide
      }
    }
    class NX {
      constructor(VV) {
        this.heap = VV
      }
      static from(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          tV = [];
        for (let pV = 0; pV < VV.length; pV++)
          for (let fV = VV[pV]; !fV.Yc; fV = fV.nextLayer) fV.ggV >= PV && tV.push(new JX(fV, XV, PV, pV));
        return 1 == tV.length ? tV[0] : new NX(tV)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let PV of this.heap) PV.goto(VV, XV);
        for (let PV = this.heap.length >> 1; PV >= 0; PV--) RX(this.heap, PV);
        return this.next(), this
      }
      forward(VV, XV) {
        for (let PV of this.heap) PV.forward(VV, XV);
        for (let PV = this.heap.length >> 1; PV >= 0; PV--) RX(this.heap, PV);
        (this.to - VV || this.value.endSide - XV) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let VV = this.heap[0];
          this.from = VV.from, this.to = VV.to, this.value = VV.value, this.rank = VV.rank, VV.value && VV.next(), RX(this.heap, 0)
        }
      }
    }

    function RX(VV, XV) {
      for (let PV = VV[XV];;) {
        let tV = 1 + (XV << 1);
        if (tV >= VV.length) break;
        let pV = VV[tV];
        if (tV + 1 < VV.length && pV.compare(VV[tV + 1]) >= 0 && (pV = VV[tV + 1], tV++), PV.compare(pV) < 0) break;
        VV[tV] = PV, VV[XV] = pV, XV = tV
      }
    }
    class MX {
      constructor(VV, XV, PV) {
        this.jgV = PV, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = NX.from(VV, XV, PV)
      }
      goto(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(VV, XV), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = VV, this.endSide = XV, this.openStart = -1, this.next(), this
      }
      forward(VV, XV) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - VV || this.active[this.minActive].endSide - XV) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(VV, XV)
      }
      removeActive(VV) {
        xX(this.active, VV), xX(this.activeTo, VV), xX(this.activeRank, VV), this.minActive = mX(this.active, this.activeTo)
      }
      addActive(VV) {
        let XV = 0,
          {
            value: PV,
            to: tV,
            rank: pV
          } = this.cursor;
        for (; XV < this.activeRank.length && (pV - this.activeRank[XV] || tV - this.activeTo[XV]) > 0;) XV++;
        HX(this.active, XV, PV), HX(this.activeTo, XV, tV), HX(this.activeRank, XV, pV), VV && HX(VV, XV, this.cursor.from), this.minActive = mX(this.active, this.activeTo)
      }
      next() {
        let VV = this.to,
          XV = this.point;
        this.point = null;
        let PV = this.openStart < 0 ? [] : null;
        for (;;) {
          let tV = this.minActive;
          if (tV > -1 && (this.activeTo[tV] - this.cursor.from || this.active[tV].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[tV] > VV) {
              this.to = this.activeTo[tV], this.endSide = this.active[tV].endSide;
              break
            }
            this.removeActive(tV), PV && xX(PV, tV)
          } else {
            if (!this.cursor.value) {
              this.to = this.endSide = 1e9;
              break
            }
            if (this.cursor.from > VV) {
              this.to = this.cursor.from, this.endSide = this.cursor.startSide;
              break
            } {
              let VV = this.cursor.value;
              if (VV.point) {
                if (!(XV && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = VV, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = VV.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(PV), this.cursor.next()
            }
          }
        }
        if (PV) {
          this.openStart = 0;
          for (let XV = PV.length - 1; XV >= 0 && PV[XV] < VV; XV--) this.openStart++
        }
      }
      activeForPoint(VV) {
        if (!this.active.length) return this.active;
        let XV = [];
        for (let PV = this.active.length - 1; PV >= 0 && !(this.activeRank[PV] < this.pointRank); PV--)(this.activeTo[PV] > VV || this.activeTo[PV] == VV && this.active[PV].endSide >= this.point.endSide) && XV.push(this.active[PV]);
        return XV.reverse()
      }
      openEnd(VV) {
        let XV = 0;
        for (let PV = this.activeTo.length - 1; PV >= 0 && this.activeTo[PV] > VV; PV--) XV++;
        return XV
      }
    }

    function AX(VV, XV, PV, tV, pV, fV) {
      VV.goto(XV), PV.goto(tV);
      let IV = tV + pV,
        SV = tV,
        gV = tV - XV,
        jV = !!fV.boundChange;
      for (let ZV = !1;;) {
        let XV = VV.to + gV - PV.to,
          tV = XV || VV.endSide - PV.endSide,
          pV = tV < 0 ? VV.to + gV : PV.to,
          cV = Math.min(pV, IV);
        if (VV.point || PV.point ? (VV.point && PV.point && DX(VV.point, PV.point) && yX(VV.activeForPoint(VV.to), PV.activeForPoint(PV.to)) || fV.comparePoint(SV, cV, VV.point, PV.point), ZV = !1) : (ZV && fV.boundChange(SV), cV > SV && !yX(VV.active, PV.active) && fV.compareRange(SV, cV, VV.active, PV.active), jV && cV < IV && (XV || VV.openEnd(pV) != PV.openEnd(pV)) && (ZV = !0)), pV > IV) break;
        SV = pV, tV <= 0 && VV.next(), tV >= 0 && PV.next()
      }
    }

    function yX(VV, XV) {
      if (VV.length != XV.length) return !1;
      for (let PV = 0; PV < VV.length; PV++)
        if (VV[PV] != XV[PV] && !DX(VV[PV], XV[PV])) return !1;
      return !0
    }

    function xX(VV, XV) {
      for (let PV = XV, tV = VV.length - 1; PV < tV; PV++) VV[PV] = VV[PV + 1];
      VV.pop()
    }

    function HX(VV, XV, PV) {
      for (let tV = VV.length - 1; tV >= XV; tV--) VV[tV + 1] = VV[tV];
      VV[XV] = PV
    }

    function mX(VV, XV) {
      let PV = -1,
        tV = 1e9;
      for (let pV = 0; pV < XV.length; pV++)(XV[pV] - tV || VV[pV].endSide - VV[PV].endSide) < 0 && (PV = pV, tV = XV[pV]);
      return PV
    }

    function VP(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : VV.length,
        tV = 0;
      for (let pV = 0; pV < PV && pV < VV.length;) 9 == VV.charCodeAt(pV) ? (tV += XV - tV % XV, pV++) : (tV++, pV = OV(VV, pV));
      return tV
    }

    function XP(VV, XV, PV, tV) {
      for (let pV = 0, fV = 0;;) {
        if (fV >= XV) return pV;
        if (pV == VV.length) break;
        fV += 9 == VV.charCodeAt(pV) ? PV - fV % PV : 1, pV = OV(VV, pV)
      }
      return !0 === tV ? -1 : VV.length
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);