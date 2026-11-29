export const id = 614;
export const ids = [614];
export const modules = {
  53734: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => QR,
      g: () => UX,
      ChangeSet: () => FX,
      k: () => VR,
      o: () => lX,
      q: () => xR,
      u: () => IX,
      w: () => MX,
      x: () => aR,
      D: () => lR,
      A: () => YR,
      H: () => kR,
      I: () => jR,
      L: () => tX,
      N: () => NX,
      P: () => SR,
      R: () => JX,
      S: () => BX,
      W: () => yR,
      Y: () => XC,
      ab: () => ZX,
      cb: () => RC,
      db: () => pX
    });
    let fX = [],
      aX = [];

    function nX(XX) {
      if (XX < 768) return !1;
      for (let RX = 0, CX = fX.length;;) {
        let nX = RX + CX >> 1;
        if (XX < fX[nX]) CX = nX;
        else {
          if (!(XX >= aX[nX])) return !0;
          RX = nX + 1
        }
        if (RX == CX) return !1
      }
    }

    function AX(XX) {
      return XX >= 127462 && XX <= 127487
    }(() => {
      let XX = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((XX => XX ? parseInt(XX, 36) : 1));
      for (let RX = 0, CX = 0; RX < XX.length; RX++)(RX % 2 ? aX : fX).push(CX += XX[RX])
    })();
    const oX = 8205;

    function iX(XX, RX) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? LX : cX)(XX, RX, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function LX(XX, RX, CX) {
      if (RX == XX.length) return RX;
      RX && hX(XX.charCodeAt(RX)) && PX(XX.charCodeAt(RX - 1)) && RX--;
      let fX = dX(XX, RX);
      for (RX += GX(fX); RX < XX.length;) {
        let aX = dX(XX, RX);
        if (fX == oX || aX == oX || CX && nX(aX)) RX += GX(aX), fX = aX;
        else {
          if (!AX(aX)) break;
          {
            let CX = 0,
              fX = RX - 2;
            for (; fX >= 0 && AX(dX(XX, fX));) CX++, fX -= 2;
            if (CX % 2 == 0) break;
            RX += 2
          }
        }
      }
      return RX
    }

    function cX(XX, RX, CX) {
      for (; RX > 0;) {
        let fX = LX(XX, RX - 2, CX);
        if (fX < RX) return fX;
        RX--
      }
      return 0
    }

    function dX(XX, RX) {
      let CX = XX.charCodeAt(RX);
      if (!PX(CX) || RX + 1 == XX.length) return CX;
      let fX = XX.charCodeAt(RX + 1);
      return hX(fX) ? fX - 56320 + (CX - 55296 << 10) + 65536 : CX
    }

    function hX(XX) {
      return XX >= 56320 && XX < 57344
    }

    function PX(XX) {
      return XX >= 55296 && XX < 56320
    }

    function GX(XX) {
      return XX < 65536 ? 1 : 2
    }
    class NX {
      lineAt(XX) {
        if (XX < 0 || XX > this.length) throw new RangeError(`Invalid position ${XX} in document of length ${this.length}`);
        return this.lineInner(XX, !1, 1, 0)
      }
      line(XX) {
        if (XX < 1 || XX > this.lines) throw new RangeError(`Invalid line number ${XX} in ${this.lines}-line document`);
        return this.lineInner(XX, !0, 1, 0)
      }
      replace(XX, RX, CX) {
        [XX, RX] = WX(this, XX, RX);
        let fX = [];
        return this.decompose(0, XX, fX, 2), CX.length && CX.decompose(0, CX.length, fX, 3), this.decompose(RX, this.length, fX, 1), bX.from(fX, this.length - (RX - XX) + CX.length)
      }
      append(XX) {
        return this.replace(this.length, this.length, XX)
      }
      slice(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [XX, RX] = WX(this, XX, RX);
        let CX = [];
        return this.decompose(XX, RX, CX, 0), bX.from(CX, RX - XX)
      }
      eq(XX) {
        if (XX == this) return !0;
        if (XX.length != this.length || XX.lines != this.lines) return !1;
        let RX = this.scanIdentical(XX, 1),
          CX = this.length - this.scanIdentical(XX, -1),
          fX = new uX(this),
          aX = new uX(XX);
        for (let nX = RX, AX = RX;;) {
          if (fX.next(nX), aX.next(nX), nX = 0, fX.lineBreak != aX.lineBreak || fX.done != aX.done || fX.value != aX.value) return !1;
          if (AX += fX.value.length, fX.done || AX >= CX) return !0
        }
      }
      iter() {
        return new uX(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new jX(this, XX, RX)
      }
      iterLines(XX, RX) {
        let CX;
        if (null == XX) CX = this.iter();
        else {
          null == RX && (RX = this.lines + 1);
          let fX = this.line(XX).from;
          CX = this.iterRange(fX, Math.max(fX, RX == this.lines + 1 ? this.length : RX <= 1 ? 0 : this.line(RX - 1).to))
        }
        return new SX(CX)
      }
      toString() {
        return this.sliceString(0)
      }
      toJSON() {
        let XX = [];
        return this.flatten(XX), XX
      }
      constructor() {}
      static of (XX) {
        if (0 == XX.length) throw new RangeError("A document must have at least one line");
        return 1 != XX.length || XX[0] ? XX.length <= 32 ? new eX(XX) : bX.from(eX.split(XX, [])) : NX.empty
      }
    }
    class eX extends NX {
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(XX) {
          let RX = -1;
          for (let CX of XX) RX += CX.length + 1;
          return RX
        }(XX);
        super(), this.text = XX, this.length = RX
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(XX, RX, CX, fX) {
        for (let aX = 0;; aX++) {
          let nX = this.text[aX],
            AX = fX + nX.length;
          if ((RX ? CX : AX) >= XX) return new zX(fX, AX, CX, nX);
          fX = AX + 1, CX++
        }
      }
      decompose(XX, RX, CX, fX) {
        let aX = XX <= 0 && RX >= this.length ? this : new eX(TX(this.text, XX, RX), Math.min(RX, this.length) - Math.max(0, XX));
        if (1 & fX) {
          let XX = CX.pop(),
            RX = QX(aX.text, XX.text.slice(), 0, aX.length);
          if (RX.length <= 32) CX.push(new eX(RX, XX.length + aX.length));
          else {
            let XX = RX.length >> 1;
            CX.push(new eX(RX.slice(0, XX)), new eX(RX.slice(XX)))
          }
        } else CX.push(aX)
      }
      replace(XX, RX, CX) {
        if (!(CX instanceof eX)) return super.replace(XX, RX, CX);
        [XX, RX] = WX(this, XX, RX);
        let fX = QX(this.text, QX(CX.text, TX(this.text, 0, XX)), RX),
          aX = this.length + CX.length - (RX - XX);
        return fX.length <= 32 ? new eX(fX, aX) : bX.from(eX.split(fX, []), aX)
      }
      sliceString(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [XX, RX] = WX(this, XX, RX);
        let fX = "";
        for (let aX = 0, nX = 0; aX <= RX && nX < this.text.length; nX++) {
          let AX = this.text[nX],
            oX = aX + AX.length;
          aX > XX && nX && (fX += CX), XX < oX && RX > aX && (fX += AX.slice(Math.max(0, XX - aX), RX - aX)), aX = oX + 1
        }
        return fX
      }
      flatten(XX) {
        for (let RX of this.text) XX.push(RX)
      }
      scanIdentical() {
        return 0
      }
      static split(XX, RX) {
        let CX = [],
          fX = -1;
        for (let aX of XX) CX.push(aX), fX += aX.length + 1, 32 == CX.length && (RX.push(new eX(CX, fX)), CX = [], fX = -1);
        return fX > -1 && RX.push(new eX(CX, fX)), RX
      }
    }
    class bX extends NX {
      constructor(XX, RX) {
        super(), this.children = XX, this.length = RX, this.lines = 0;
        for (let CX of XX) this.lines += CX.lines
      }
      lineInner(XX, RX, CX, fX) {
        for (let aX = 0;; aX++) {
          let nX = this.children[aX],
            AX = fX + nX.length,
            oX = CX + nX.lines - 1;
          if ((RX ? oX : AX) >= XX) return nX.lineInner(XX, RX, CX, fX);
          fX = AX + 1, CX = oX + 1
        }
      }
      decompose(XX, RX, CX, fX) {
        for (let aX = 0, nX = 0; nX <= RX && aX < this.children.length; aX++) {
          let AX = this.children[aX],
            oX = nX + AX.length;
          if (XX <= oX && RX >= nX) {
            let aX = fX & ((nX <= XX ? 1 : 0) | (oX >= RX ? 2 : 0));
            nX >= XX && oX <= RX && !aX ? CX.push(AX) : AX.decompose(XX - nX, RX - nX, CX, aX)
          }
          nX = oX + 1
        }
      }
      replace(XX, RX, CX) {
        if ([XX, RX] = WX(this, XX, RX), CX.lines < this.lines)
          for (let fX = 0, aX = 0; fX < this.children.length; fX++) {
            let nX = this.children[fX],
              AX = aX + nX.length;
            if (XX >= aX && RX <= AX) {
              let oX = nX.replace(XX - aX, RX - aX, CX),
                iX = this.lines - nX.lines + oX.lines;
              if (oX.lines < iX >> 4 && oX.lines > iX >> 6) {
                let aX = this.children.slice();
                return aX[fX] = oX, new bX(aX, this.length - (RX - XX) + CX.length)
              }
              return super.replace(aX, AX, oX)
            }
            aX = AX + 1
          }
        return super.replace(XX, RX, CX)
      }
      sliceString(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [XX, RX] = WX(this, XX, RX);
        let fX = "";
        for (let aX = 0, nX = 0; aX < this.children.length && nX <= RX; aX++) {
          let AX = this.children[aX],
            oX = nX + AX.length;
          nX > XX && aX && (fX += CX), XX < oX && RX > nX && (fX += AX.sliceString(XX - nX, RX - nX, CX)), nX = oX + 1
        }
        return fX
      }
      flatten(XX) {
        for (let RX of this.children) RX.flatten(XX)
      }
      scanIdentical(XX, RX) {
        if (!(XX instanceof bX)) return 0;
        let CX = 0,
          [fX, aX, nX, AX] = RX > 0 ? [0, 0, this.children.length, XX.children.length] : [this.children.length - 1, XX.children.length - 1, -1, -1];
        for (;; fX += RX, aX += RX) {
          if (fX == nX || aX == AX) return CX;
          let oX = this.children[fX],
            iX = XX.children[aX];
          if (oX != iX) return CX + oX.scanIdentical(iX, RX);
          CX += oX.length + 1
        }
      }
      static from(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XX.reduce(((XX, RX) => XX + RX.length + 1), -1),
          CX = 0;
        for (let hX of XX) CX += hX.lines;
        if (CX < 32) {
          let CX = [];
          for (let RX of XX) RX.flatten(CX);
          return new eX(CX, RX)
        }
        let fX = Math.max(32, CX >> 5),
          aX = fX << 1,
          nX = fX >> 1,
          AX = [],
          oX = 0,
          iX = -1,
          LX = [];

        function cX(XX) {
          let RX;
          if (XX.lines > aX && XX instanceof bX)
            for (let CX of XX.children) cX(CX);
          else XX.lines > nX && (oX > nX || !oX) ? (dX(), AX.push(XX)) : XX instanceof eX && oX && (RX = LX[LX.length - 1]) instanceof eX && XX.lines + RX.lines <= 32 ? (oX += XX.lines, iX += XX.length + 1, LX[LX.length - 1] = new eX(RX.text.concat(XX.text), RX.length + 1 + XX.length)) : (oX + XX.lines > fX && dX(), oX += XX.lines, iX += XX.length + 1, LX.push(XX))
        }

        function dX() {
          0 != oX && (AX.push(1 == LX.length ? LX[0] : bX.from(LX, iX)), iX = -1, oX = LX.length = 0)
        }
        for (let hX of XX) cX(hX);
        return dX(), 1 == AX.length ? AX[0] : new bX(AX, RX)
      }
    }

    function QX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let aX = 0, nX = 0, AX = !0; nX < XX.length && aX <= fX; nX++) {
        let oX = XX[nX],
          iX = aX + oX.length;
        iX >= CX && (iX > fX && (oX = oX.slice(0, fX - aX)), aX < CX && (oX = oX.slice(CX - aX)), AX ? (RX[RX.length - 1] += oX, AX = !1) : RX.push(oX)), aX = iX + 1
      }
      return RX
    }

    function TX(XX, RX, CX) {
      return QX(XX, [""], RX, CX)
    }
    NX.empty = new eX([""], 0);
    class uX {
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = RX, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [XX], this.offsets = [RX > 0 ? 1 : (XX instanceof eX ? XX.text.length : XX.children.length) << 1]
      }
      nextInner(XX, RX) {
        for (this.done = this.lineBreak = !1;;) {
          let CX = this.nodes.length - 1,
            fX = this.nodes[CX],
            aX = this.offsets[CX],
            nX = aX >> 1,
            AX = fX instanceof eX ? fX.text.length : fX.children.length;
          if (nX == (RX > 0 ? AX : 0)) {
            if (0 == CX) return this.done = !0, this.value = "", this;
            RX > 0 && this.offsets[CX - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & aX) == (RX > 0 ? 0 : 1)) {
            if (this.offsets[CX] += RX, 0 == XX) return this.lineBreak = !0, this.value = "\n", this;
            XX--
          } else if (fX instanceof eX) {
            let aX = fX.text[nX + (RX < 0 ? -1 : 0)];
            if (this.offsets[CX] += RX, aX.length > Math.max(0, XX)) return this.value = 0 == XX ? aX : RX > 0 ? aX.slice(XX) : aX.slice(0, aX.length - XX), this;
            XX -= aX.length
          } else {
            let aX = fX.children[nX + (RX < 0 ? -1 : 0)];
            XX > aX.length ? (XX -= aX.length, this.offsets[CX] += RX) : (RX < 0 && this.offsets[CX]--, this.nodes.push(aX), this.offsets.push(RX > 0 ? 1 : (aX instanceof eX ? aX.text.length : aX.children.length) << 1))
          }
        }
      }
      next() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return XX < 0 && (this.nextInner(-XX, -this.dir), XX = this.value.length), this.nextInner(XX, this.dir)
      }
    }
    class jX {
      constructor(XX, RX, CX) {
        this.value = "", this.done = !1, this.cursor = new uX(XX, RX > CX ? -1 : 1), this.pos = RX > CX ? XX.length : 0, this.from = Math.min(RX, CX), this.to = Math.max(RX, CX)
      }
      nextInner(XX, RX) {
        if (RX < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        XX += Math.max(0, RX < 0 ? this.pos - this.to : this.from - this.pos);
        let CX = RX < 0 ? this.pos - this.from : this.to - this.pos;
        XX > CX && (XX = CX), CX -= XX;
        let {
          value: fX
        } = this.cursor.next(XX);
        return this.pos += (fX.length + XX) * RX, this.value = fX.length <= CX ? fX : RX < 0 ? fX.slice(fX.length - CX) : fX.slice(0, CX), this.done = !this.value, this
      }
      next() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return XX < 0 ? XX = Math.max(XX, this.from - this.pos) : XX > 0 && (XX = Math.min(XX, this.to - this.pos)), this.nextInner(XX, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class SX {
      constructor(XX) {
        this.inner = XX, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: RX,
            lineBreak: CX,
            value: fX
          } = this.inner.next(XX);
        return RX && this.afterBreak ? (this.value = "", this.afterBreak = !1) : RX ? (this.done = !0, this.value = "") : CX ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = fX, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (NX.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, uX.prototype[Symbol.iterator] = jX.prototype[Symbol.iterator] = SX.prototype[Symbol.iterator] = function() {
      return this
    });
    class zX {
      constructor(XX, RX, CX, fX) {
        this.from = XX, this.to = RX, this.number = CX, this.text = fX
      }
      get length() {
        return this.to - this.from
      }
    }

    function WX(XX, RX, CX) {
      return [RX = Math.max(0, Math.min(XX.length, RX)), Math.max(RX, Math.min(XX.length, CX))]
    }

    function ZX(XX, RX) {
      return iX(XX, RX, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function JX(XX, RX) {
      let CX = XX.charCodeAt(RX);
      if (!((fX = CX) >= 55296 && fX < 56320) || RX + 1 == XX.length) return CX;
      var fX;
      let aX = XX.charCodeAt(RX + 1);
      return function(XX) {
        return XX >= 56320 && XX < 57344
      }(aX) ? aX - 56320 + (CX - 55296 << 10) + 65536 : CX
    }

    function pX(XX) {
      return XX <= 65535 ? String.fromCharCode(XX) : (XX -= 65536, String.fromCharCode(55296 + (XX >> 10), 56320 + (1023 & XX)))
    }

    function BX(XX) {
      return XX < 65536 ? 1 : 2
    }
    const VX = /\r\n?|\n/;
    var MX = function(XX) {
      return XX[XX.Simple = 0] = "Simple", XX[XX.TrackDel = 1] = "TrackDel", XX[XX.TrackBefore = 2] = "TrackBefore", XX[XX.TrackAfter = 3] = "TrackAfter", XX
    }(MX || (MX = {}));
    class UX {
      constructor(XX) {
        this.sections = XX
      }
      get length() {
        let XX = 0;
        for (let RX = 0; RX < this.sections.length; RX += 2) XX += this.sections[RX];
        return XX
      }
      get newLength() {
        let XX = 0;
        for (let RX = 0; RX < this.sections.length; RX += 2) {
          let CX = this.sections[RX + 1];
          XX += CX < 0 ? this.sections[RX] : CX
        }
        return XX
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(XX) {
        for (let RX = 0, CX = 0, fX = 0; RX < this.sections.length;) {
          let aX = this.sections[RX++],
            nX = this.sections[RX++];
          nX < 0 ? (XX(CX, fX, aX), fX += aX) : fX += nX, CX += aX
        }
      }
      iterChangedRanges(XX) {
        kX(this, XX, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let XX = [];
        for (let RX = 0; RX < this.sections.length;) {
          let CX = this.sections[RX++],
            fX = this.sections[RX++];
          fX < 0 ? XX.push(CX, fX) : XX.push(fX, CX)
        }
        return new UX(XX)
      }
      composeDesc(XX) {
        return this.empty ? XX : XX.empty ? this : vX(this, XX)
      }
      mapDesc(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return XX.empty ? this : mX(this, XX, RX)
      }
      mapPos(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : MX.Simple,
          fX = 0,
          aX = 0;
        for (let nX = 0; nX < this.sections.length;) {
          let AX = this.sections[nX++],
            oX = this.sections[nX++],
            iX = fX + AX;
          if (oX < 0) {
            if (iX > XX) return aX + (XX - fX);
            aX += AX
          } else {
            if (CX != MX.Simple && iX >= XX && (CX == MX.TrackDel && fX < XX && iX > XX || CX == MX.TrackBefore && fX < XX || CX == MX.TrackAfter && iX > XX)) return null;
            if (iX > XX || iX == XX && RX < 0 && !AX) return XX == fX || RX < 0 ? aX : aX + oX;
            aX += oX
          }
          fX = iX
        }
        if (XX > fX) throw new RangeError(`Position ${XX} is out of range for changeset of length ${fX}`);
        return aX
      }
      touchesRange(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XX;
        for (let CX = 0, fX = 0; CX < this.sections.length && fX <= RX;) {
          let aX = fX + this.sections[CX++];
          if (this.sections[CX++] >= 0 && fX <= RX && aX >= XX) return !(fX < XX && aX > RX) || "cover";
          fX = aX
        }
        return !1
      }
      toString() {
        let XX = "";
        for (let RX = 0; RX < this.sections.length;) {
          let CX = this.sections[RX++],
            fX = this.sections[RX++];
          XX += (XX ? " " : "") + CX + (fX >= 0 ? ":" + fX : "")
        }
        return XX
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(XX) {
        if (!Array.isArray(XX) || XX.length % 2 || XX.some((XX => "number" != typeof XX))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new UX(XX)
      }
      static create(XX) {
        return new UX(XX)
      }
    }
    class FX extends UX {
      constructor(XX, RX) {
        super(XX), this.inserted = RX
      }
      apply(XX) {
        if (this.length != XX.length) throw new RangeError("Applying change set to a document with the wrong length");
        return kX(this, ((RX, CX, fX, aX, nX) => XX = XX.replace(fX, fX + (CX - RX), nX)), !1), XX
      }
      mapDesc(XX) {
        return mX(this, XX, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(XX) {
        let RX = this.sections.slice(),
          CX = [];
        for (let fX = 0, aX = 0; fX < RX.length; fX += 2) {
          let nX = RX[fX],
            AX = RX[fX + 1];
          if (AX >= 0) {
            RX[fX] = AX, RX[fX + 1] = nX;
            let oX = fX >> 1;
            for (; CX.length < oX;) CX.push(NX.empty);
            CX.push(nX ? XX.slice(aX, aX + nX) : NX.empty)
          }
          aX += nX
        }
        return new FX(RX, CX)
      }
      compose(XX) {
        return this.empty ? XX : XX.empty ? this : vX(this, XX, !0)
      }
      map(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return XX.empty ? this : mX(this, XX, RX, !0)
      }
      iterChanges(XX) {
        kX(this, XX, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return UX.create(this.sections)
      }
      filter(XX) {
        let RX = [],
          CX = [],
          fX = [],
          aX = new KX(this);
        XX: for (let nX = 0, AX = 0;;) {
          let oX = nX == XX.length ? 1e9 : XX[nX++];
          for (; AX < oX || AX == oX && 0 == aX.len;) {
            if (aX.done) break XX;
            let XX = Math.min(aX.len, oX - AX);
            xX(fX, XX, -1);
            let nX = -1 == aX.ins ? -1 : 0 == aX.off ? aX.ins : 0;
            xX(RX, XX, nX), nX > 0 && yX(CX, RX, aX.text), aX.forward(XX), AX += XX
          }
          let iX = XX[nX++];
          for (; AX < iX;) {
            if (aX.done) break XX;
            let XX = Math.min(aX.len, iX - AX);
            xX(RX, XX, -1), xX(fX, XX, -1 == aX.ins ? -1 : 0 == aX.off ? aX.ins : 0), aX.forward(XX), AX += XX
          }
        }
        return {
          changes: new FX(RX, CX),
          filtered: UX.create(fX)
        }
      }
      toJSON() {
        let XX = [];
        for (let RX = 0; RX < this.sections.length; RX += 2) {
          let CX = this.sections[RX],
            fX = this.sections[RX + 1];
          fX < 0 ? XX.push(CX) : 0 == fX ? XX.push([CX]) : XX.push([CX].concat(this.inserted[RX >> 1].toJSON()))
        }
        return XX
      }
      static of (XX, RX, CX) {
        let fX = [],
          aX = [],
          nX = 0,
          AX = null;

        function oX() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !fX.length) return;
          nX < RX && xX(fX, RX - nX, -1);
          let XX = new FX(fX, aX);
          AX = AX ? AX.compose(XX.map(AX)) : XX, fX = [], aX = [], nX = 0
        }
        return function XX(iX) {
          if (Array.isArray(iX))
            for (let RX of iX) XX(RX);
          else if (iX instanceof FX) {
            if (iX.length != RX) throw new RangeError(`Mismatched change set length (got ${iX.length}, expected ${RX})`);
            oX(), AX = AX ? AX.compose(iX.map(AX)) : iX
          } else {
            let {
              from: XX,
              to: AX = XX,
              insert: LX
            } = iX;
            if (XX > AX || XX < 0 || AX > RX) throw new RangeError(`Invalid change range ${XX} to ${AX} (in doc of length ${RX})`);
            let cX = LX ? "string" == typeof LX ? NX.of(LX.split(CX || VX)) : LX : NX.empty,
              dX = cX.length;
            if (XX == AX && 0 == dX) return;
            XX < nX && oX(), XX > nX && xX(fX, XX - nX, -1), xX(fX, AX - XX, dX), yX(aX, fX, cX), nX = AX
          }
        }(XX), oX(!AX), AX
      }
      static empty(XX) {
        return new FX(XX ? [XX, -1] : [], [])
      }
      static fromJSON(XX) {
        if (!Array.isArray(XX)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let RX = [],
          CX = [];
        for (let fX = 0; fX < XX.length; fX++) {
          let aX = XX[fX];
          if ("number" == typeof aX) RX.push(aX, -1);
          else {
            if (!Array.isArray(aX) || "number" != typeof aX[0] || aX.some(((XX, RX) => RX && "string" != typeof XX))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == aX.length) RX.push(aX[0], 0);
            else {
              for (; CX.length < fX;) CX.push(NX.empty);
              CX[fX] = NX.of(aX.slice(1)), RX.push(aX[0], CX[fX].length)
            }
          }
        }
        return new FX(RX, CX)
      }
      static createSet(XX, RX) {
        return new FX(XX, RX)
      }
    }

    function xX(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == RX && CX <= 0) return;
      let aX = XX.length - 2;
      aX >= 0 && CX <= 0 && CX == XX[aX + 1] ? XX[aX] += RX : aX >= 0 && 0 == RX && 0 == XX[aX] ? XX[aX + 1] += CX : fX ? (XX[aX] += RX, XX[aX + 1] += CX) : XX.push(RX, CX)
    }

    function yX(XX, RX, CX) {
      if (0 == CX.length) return;
      let fX = RX.length - 2 >> 1;
      if (fX < XX.length) XX[XX.length - 1] = XX[XX.length - 1].append(CX);
      else {
        for (; XX.length < fX;) XX.push(NX.empty);
        XX.push(CX)
      }
    }

    function kX(XX, RX, CX) {
      let fX = XX.inserted;
      for (let aX = 0, nX = 0, AX = 0; AX < XX.sections.length;) {
        let oX = XX.sections[AX++],
          iX = XX.sections[AX++];
        if (iX < 0) aX += oX, nX += oX;
        else {
          let LX = aX,
            cX = nX,
            dX = NX.empty;
          for (; LX += oX, cX += iX, iX && fX && (dX = dX.append(fX[AX - 2 >> 1])), !(CX || AX == XX.sections.length || XX.sections[AX + 1] < 0);) oX = XX.sections[AX++], iX = XX.sections[AX++];
          RX(aX, LX, nX, cX, dX), aX = LX, nX = cX
        }
      }
    }

    function mX(XX, RX, CX) {
      let fX = [],
        aX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        nX = new KX(XX),
        AX = new KX(RX),
        oX = 0;
      for (let iX = -1;;) {
        if (++oX > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (nX.done && AX.len || AX.done && nX.len) throw new Error("Mismatched change set lengths");
        if (-1 == nX.ins && -1 == AX.ins) {
          let XX = Math.min(nX.len, AX.len);
          xX(fX, XX, -1), nX.forward(XX), AX.forward(XX)
        } else if (AX.ins >= 0 && (nX.ins < 0 || iX == nX.i || 0 == nX.off && (AX.len < nX.len || AX.len == nX.len && !CX))) {
          let XX = AX.len;
          for (xX(fX, AX.ins, -1); XX;) {
            if (++oX > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let RX = Math.min(nX.len, XX);
            nX.ins >= 0 && iX < nX.i && nX.len <= RX && (xX(fX, 0, nX.ins), aX && yX(aX, fX, nX.text), iX = nX.i), nX.forward(RX), XX -= RX
          }
          AX.next()
        } else {
          if (!(nX.ins >= 0)) {
            if (nX.done && AX.done) return aX ? FX.createSet(fX, aX) : UX.create(fX);
            throw new Error("Mismatched change set lengths")
          } {
            let XX = 0,
              RX = nX.len;
            for (; RX;) {
              if (++oX > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == AX.ins) {
                let CX = Math.min(RX, AX.len);
                XX += CX, RX -= CX, AX.forward(CX)
              } else {
                if (!(0 == AX.ins && AX.len < RX)) break;
                RX -= AX.len, AX.next()
              }
            }
            xX(fX, XX, iX < nX.i ? nX.ins : 0), aX && iX < nX.i && yX(aX, fX, nX.text), iX = nX.i, nX.forward(nX.len - RX)
          }
        }
      }
    }

    function vX(XX, RX) {
      let CX = [],
        fX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        aX = new KX(XX),
        nX = new KX(RX),
        AX = 0;
      for (let oX = !1;;) {
        if (++AX > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (aX.done && nX.done) return fX ? FX.createSet(CX, fX) : UX.create(CX);
        if (0 == aX.ins) xX(CX, aX.len, 0, oX), aX.next();
        else if (0 != nX.len || nX.done) {
          if (aX.done || nX.done) throw new Error("Mismatched change set lengths");
          {
            let XX = Math.min(aX.len2, nX.len),
              RX = CX.length;
            if (-1 == aX.ins) {
              let RX = -1 == nX.ins ? -1 : nX.off ? 0 : nX.ins;
              xX(CX, XX, RX, oX), fX && RX && yX(fX, CX, nX.text)
            } else - 1 == nX.ins ? (xX(CX, aX.off ? 0 : aX.len, XX, oX), fX && yX(fX, CX, aX.textBit(XX))) : (xX(CX, aX.off ? 0 : aX.len, nX.off ? 0 : nX.ins, oX), fX && !nX.off && yX(fX, CX, nX.text));
            oX = (aX.ins > XX || nX.ins >= 0 && nX.len > XX) && (oX || CX.length > RX), aX.forward2(XX), nX.forward(XX)
          }
        } else xX(CX, 0, nX.ins, oX), fX && yX(fX, CX, nX.text), nX.next()
      }
    }
    class KX {
      constructor(XX) {
        this.set = XX, this.i = 0, this.next()
      }
      next() {
        let {
          sections: XX
        } = this.set;
        this.i < XX.length ? (this.len = XX[this.i++], this.ins = XX[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
      }
      get done() {
        return -2 == this.ins
      }
      get len2() {
        return this.ins < 0 ? this.len : this.ins
      }
      get text() {
        let {
          inserted: XX
        } = this.set, RX = this.i - 2 >> 1;
        return RX >= XX.length ? NX.empty : XX[RX]
      }
      textBit(XX) {
        let {
          inserted: RX
        } = this.set, CX = this.i - 2 >> 1;
        return CX >= RX.length && !XX ? NX.empty : RX[CX].slice(this.off, null == XX ? void 0 : this.off + XX)
      }
      forward(XX) {
        XX == this.len ? this.next() : (this.len -= XX, this.off += XX)
      }
      forward2(XX) {
        -1 == this.ins ? this.forward(XX) : XX == this.ins ? this.next() : (this.ins -= XX, this.off += XX)
      }
    }
    class qX {
      constructor(XX, RX, CX) {
        this.from = XX, this.to = RX, this.flags = CX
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
        let XX = 7 & this.flags;
        return 7 == XX ? null : XX
      }
      get goalColumn() {
        let XX = this.flags >> 6;
        return 16777215 == XX ? void 0 : XX
      }
      map(XX) {
        let RX, CX, fX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? RX = CX = XX.mapPos(this.from, fX) : (RX = XX.mapPos(this.from, 1), CX = XX.mapPos(this.to, -1)), RX == this.from && CX == this.to ? this : new qX(RX, CX, this.flags)
      }
      extend(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XX,
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (XX <= this.anchor && RX >= this.anchor) return lX.range(XX, RX, void 0, void 0, CX);
        let fX = Math.abs(XX - this.anchor) > Math.abs(RX - this.anchor) ? XX : RX;
        return lX.range(this.anchor, fX, void 0, void 0, CX)
      }
      eq(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == XX.anchor && this.head == XX.head && this.goalColumn == XX.goalColumn && (!RX || !this.empty || this.assoc == XX.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(XX) {
        if (!XX || "number" != typeof XX.anchor || "number" != typeof XX.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return lX.range(XX.anchor, XX.head)
      }
      static create(XX, RX, CX) {
        return new qX(XX, RX, CX)
      }
    }
    class lX {
      constructor(XX, RX) {
        this.Je = XX, this.mainIndex = RX
      }
      map(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return XX.empty ? this : lX.create(this.Je.map((CX => CX.map(XX, RX))), this.mainIndex)
      }
      eq(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.Je.length != XX.Je.length || this.mainIndex != XX.mainIndex) return !1;
        for (let CX = 0; CX < this.Je.length; CX++)
          if (!this.Je[CX].eq(XX.Je[CX], RX)) return !1;
        return !0
      }
      get main() {
        return this.Je[this.mainIndex]
      }
      asSingle() {
        return 1 == this.Je.length ? this : new lX([this.main], 0)
      }
      addRange(XX) {
        let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return lX.create([XX].concat(this.Je), RX ? 0 : this.mainIndex + 1)
      }
      replaceRange(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          CX = this.Je.slice();
        return CX[RX] = XX, lX.create(CX, this.mainIndex)
      }
      toJSON() {
        return {
          Je: this.Je.map((XX => XX.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(XX) {
        if (!XX || !Array.isArray(XX.Je) || "number" != typeof XX.main || XX.main >= XX.Je.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new lX(XX.Je.map((XX => qX.fromJSON(XX))), XX.main)
      }
      static single(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XX;
        return new lX([lX.range(XX, RX)], 0)
      }
      static create(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == XX.length) throw new RangeError("A selection needs at least one range");
        for (let CX = 0, fX = 0; fX < XX.length; fX++) {
          let aX = XX[fX];
          if (aX.empty ? aX.from <= CX : aX.from < CX) return lX.normalized(XX.slice(), RX);
          CX = aX.to
        }
        return new lX(XX, RX)
      }
      static cursor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          CX = arguments.length > 2 ? arguments[2] : void 0,
          fX = arguments.length > 3 ? arguments[3] : void 0;
        return qX.create(XX, XX, (0 == RX ? 0 : RX < 0 ? 8 : 16) | (null == CX ? 7 : Math.min(6, CX)) | (null !== fX && void 0 !== fX ? fX : 16777215) << 6)
      }
      static range(XX, RX, CX, fX, aX) {
        let nX = (null !== CX && void 0 !== CX ? CX : 16777215) << 6 | (null == fX ? 7 : Math.min(6, fX));
        return aX || XX == RX || (aX = RX < XX ? 1 : -1), RX < XX ? qX.create(RX, XX, 48 | nX) : qX.create(XX, RX, (aX ? aX < 0 ? 8 : 16 : 0) | nX)
      }
      static normalized(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          CX = XX[RX];
        XX.sort(((XX, RX) => XX.from - RX.from)), RX = XX.indexOf(CX);
        for (let fX = 1; fX < XX.length; fX++) {
          let CX = XX[fX],
            aX = XX[fX - 1];
          if (CX.empty ? CX.from <= aX.to : CX.from < aX.to) {
            let nX = aX.from,
              AX = Math.max(CX.to, aX.to);
            fX <= RX && RX--, XX.splice(--fX, 2, CX.anchor > CX.head ? lX.range(AX, nX) : lX.range(nX, AX))
          }
        }
        return new lX(XX, RX)
      }
    }

    function YX(XX, RX) {
      for (let CX of XX.Je)
        if (CX.to > RX) throw new RangeError("Selection points outside of document")
    }
    let DX = 0;
    class IX {
      constructor(XX, RX, CX, fX, aX) {
        this.combine = XX, this.compareInput = RX, this.compare = CX, this.isStatic = fX, this.id = DX++, this.default = XX([]), this.extensions = "function" == typeof aX ? aX(this) : aX
      }
      get reader() {
        return this
      }
      static define() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new IX(XX.combine || (XX => XX), XX.compareInput || ((XX, RX) => XX === RX), XX.compare || (XX.combine ? (XX, RX) => XX === RX : wX), !!XX.static, XX.enables)
      }
      of(XX) {
        return new HX([], this, 0, XX)
      }
      compute(XX, RX) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new HX(XX, this, 1, RX)
      }
      computeN(XX, RX) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new HX(XX, this, 2, RX)
      }
      from(XX, RX) {
        return RX || (RX = XX => XX), this.compute([XX], (CX => RX(CX.field(XX))))
      }
    }

    function wX(XX, RX) {
      return XX == RX || XX.length == RX.length && XX.every(((XX, CX) => XX === RX[CX]))
    }
    class HX {
      constructor(XX, RX, CX, fX) {
        this.dependencies = XX, this.facet = RX, this.type = CX, this.value = fX, this.id = DX++
      }
      dynamicSlot(XX) {
        var RX;
        let CX = this.value,
          fX = this.facet.compareInput,
          aX = this.id,
          nX = XX[aX] >> 1,
          AX = 2 == this.type,
          oX = !1,
          iX = !1,
          LX = [];
        for (let cX of this.dependencies) "doc" == cX ? oX = !0 : "selection" == cX ? iX = !0 : 0 == (1 & (null !== (RX = XX[cX.id]) && void 0 !== RX ? RX : 1)) && LX.push(XX[cX.id]);
        return {
          create: XX => (XX.values[nX] = CX(XX), 1),
          update(XX, RX) {
            if (oX && RX.docChanged || iX && (RX.docChanged || RX.selection) || OX(XX, LX)) {
              let RX = CX(XX);
              if (AX ? !sX(RX, XX.values[nX], fX) : !fX(RX, XX.values[nX])) return XX.values[nX] = RX, 1
            }
            return 0
          },
          reconfigure: (XX, RX) => {
            let oX, iX = RX.config.address[aX];
            if (null != iX) {
              let aX = cR(RX, iX);
              if (this.dependencies.every((CX => CX instanceof IX ? RX.facet(CX) === XX.facet(CX) : !(CX instanceof tX) || RX.field(CX, !1) == XX.field(CX, !1))) || (AX ? sX(oX = CX(XX), aX, fX) : fX(oX = CX(XX), aX))) return XX.values[nX] = aX, 0
            } else oX = CX(XX);
            return XX.values[nX] = oX, 1
          }
        }
      }
    }

    function sX(XX, RX, CX) {
      if (XX.length != RX.length) return !1;
      for (let fX = 0; fX < XX.length; fX++)
        if (!CX(XX[fX], RX[fX])) return !1;
      return !0
    }

    function OX(XX, RX) {
      let CX = !1;
      for (let fX of RX) 1 & LR(XX, fX) && (CX = !0);
      return CX
    }

    function gX(XX, RX, CX) {
      let fX = CX.map((RX => XX[RX.id])),
        aX = CX.map((XX => XX.type)),
        nX = fX.filter((XX => !(1 & XX))),
        AX = XX[RX.id] >> 1;

      function oX(XX) {
        let CX = [];
        for (let RX = 0; RX < fX.length; RX++) {
          let nX = cR(XX, fX[RX]);
          if (2 == aX[RX])
            for (let XX of nX) CX.push(XX);
          else CX.push(nX)
        }
        return RX.combine(CX)
      }
      return {
        create(XX) {
          for (let RX of fX) LR(XX, RX);
          return XX.values[AX] = oX(XX), 1
        },
        update(XX, CX) {
          if (!OX(XX, nX)) return 0;
          let fX = oX(XX);
          return RX.compare(fX, XX.values[AX]) ? 0 : (XX.values[AX] = fX, 1)
        },
        reconfigure(XX, aX) {
          let nX = OX(XX, fX),
            iX = aX.config.facets[RX.id],
            LX = aX.facet(RX);
          if (iX && !nX && wX(CX, iX)) return XX.values[AX] = LX, 0;
          let cX = oX(XX);
          return RX.compare(cX, LX) ? (XX.values[AX] = LX, 0) : (XX.values[AX] = cX, 1)
        }
      }
    }
    const EX = IX.define({
      static: !0
    });
    class tX {
      constructor(XX, RX, CX, fX, aX) {
        this.id = XX, this.createF = RX, this.updateF = CX, this.compareF = fX, this.spec = aX, this.provides = void 0
      }
      static define(XX) {
        let RX = new tX(DX++, XX.create, XX.update, XX.compare || ((XX, RX) => XX === RX), XX);
        return XX.provide && (RX.provides = XX.provide(RX)), RX
      }
      create(XX) {
        let RX = XX.facet(EX).find((XX => XX.field == this));
        return ((null === RX || void 0 === RX ? void 0 : RX.create) || this.createF)(XX)
      }
      slot(XX) {
        let RX = XX[this.id] >> 1;
        return {
          create: XX => (XX.values[RX] = this.create(XX), 1),
          update: (XX, CX) => {
            let fX = XX.values[RX],
              aX = this.updateF(fX, CX);
            return this.compareF(fX, aX) ? 0 : (XX.values[RX] = aX, 1)
          },
          reconfigure: (XX, CX) => {
            let fX, aX = XX.facet(EX),
              nX = CX.facet(EX);
            return (fX = aX.find((XX => XX.field == this))) && fX != nX.find((XX => XX.field == this)) ? (XX.values[RX] = fX.create(XX), 1) : null != CX.config.address[this.id] ? (XX.values[RX] = CX.field(this), 0) : (XX.values[RX] = this.create(XX), 1)
          }
        }
      }
      init(XX) {
        return [this, EX.of({
          field: this,
          create: XX
        })]
      }
      get extension() {
        return this
      }
    }
    const rX = 4,
      XR = 3,
      RR = 2,
      CR = 1;

    function fR(XX) {
      return RX => new nR(RX, XX)
    }
    const aR = {
      highest: fR(0),
      high: fR(CR),
      default: fR(RR),
      low: fR(XR),
      lowest: fR(rX)
    };
    class nR {
      constructor(XX, RX) {
        this.inner = XX, this.prec = RX
      }
    }
    class AR {
      of(XX) {
        return new oR(this, XX)
      }
      reconfigure(XX) {
        return AR.reconfigure.of({
          compartment: this,
          extension: XX
        })
      }
      get(XX) {
        return XX.config.compartments.get(this)
      }
    }
    class oR {
      constructor(XX, RX) {
        this.compartment = XX, this.inner = RX
      }
    }
    class iR {
      constructor(XX, RX, CX, fX, aX, nX) {
        for (this.base = XX, this.compartments = RX, this.dynamicSlots = CX, this.address = fX, this.staticValues = aX, this.facets = nX, this.statusTemplate = []; this.statusTemplate.length < CX.length;) this.statusTemplate.push(0)
      }
      staticFacet(XX) {
        let RX = this.address[XX.id];
        return null == RX ? XX.default : this.staticValues[RX >> 1]
      }
      static resolve(XX, RX, CX) {
        let fX = [],
          aX = Object.create(null),
          nX = new Map;
        for (let dX of function(XX, RX, CX) {
            let fX = [
                [],
                [],
                [],
                [],
                []
              ],
              aX = new Map;

            function nX(XX, AX) {
              let oX = aX.get(XX);
              if (null != oX) {
                if (oX <= AX) return;
                let RX = fX[oX].indexOf(XX);
                RX > -1 && fX[oX].splice(RX, 1), XX instanceof oR && CX.delete(XX.compartment)
              }
              if (aX.set(XX, AX), Array.isArray(XX))
                for (let RX of XX) nX(RX, AX);
              else if (XX instanceof oR) {
                if (CX.has(XX.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let fX = RX.get(XX.compartment) || XX.inner;
                CX.set(XX.compartment, fX), nX(fX, AX)
              } else if (XX instanceof nR) nX(XX.inner, XX.prec);
              else if (XX instanceof tX) fX[AX].push(XX), XX.provides && nX(XX.provides, AX);
              else if (XX instanceof HX) fX[AX].push(XX), XX.facet.extensions && nX(XX.facet.extensions, RR);
              else {
                let RX = XX.extension;
                if (!RX) throw new Error(`Unrecognized extension value in extension set (${XX}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                nX(RX, AX)
              }
            }
            return nX(XX, RR), fX.reduce(((XX, RX) => XX.concat(RX)))
          }(XX, RX, nX)) dX instanceof tX ? fX.push(dX) : (aX[dX.facet.id] || (aX[dX.facet.id] = [])).push(dX);
        let AX = Object.create(null),
          oX = [],
          iX = [];
        for (let dX of fX) AX[dX.id] = iX.length << 1, iX.push((XX => dX.slot(XX)));
        let LX = null === CX || void 0 === CX ? void 0 : CX.config.facets;
        for (let dX in aX) {
          let XX = aX[dX],
            RX = XX[0].facet,
            fX = LX && LX[dX] || [];
          if (XX.every((XX => 0 == XX.type)))
            if (AX[RX.id] = oX.length << 1 | 1, wX(fX, XX)) oX.push(CX.facet(RX));
            else {
              let fX = RX.combine(XX.map((XX => XX.value)));
              oX.push(CX && RX.compare(fX, CX.facet(RX)) ? CX.facet(RX) : fX)
            }
          else {
            for (let RX of XX) 0 == RX.type ? (AX[RX.id] = oX.length << 1 | 1, oX.push(RX.value)) : (AX[RX.id] = iX.length << 1, iX.push((XX => RX.dynamicSlot(XX))));
            AX[RX.id] = iX.length << 1, iX.push((CX => gX(CX, RX, XX)))
          }
        }
        let cX = iX.map((XX => XX(AX)));
        return new iR(XX, nX, cX, AX, oX, aX)
      }
    }

    function LR(XX, RX) {
      if (1 & RX) return 2;
      let CX = RX >> 1,
        fX = XX.status[CX];
      if (4 == fX) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & fX) return fX;
      XX.status[CX] = 4;
      let aX = XX.computeSlot(XX, XX.config.dynamicSlots[CX]);
      return XX.status[CX] = 2 | aX
    }

    function cR(XX, RX) {
      return 1 & RX ? XX.config.staticValues[RX >> 1] : XX.values[RX >> 1]
    }
    const dR = IX.define(),
      hR = IX.define({
        combine: XX => XX.some((XX => XX)),
        static: !0
      }),
      PR = IX.define({
        combine: XX => XX.length ? XX[0] : void 0,
        static: !0
      }),
      GR = IX.define(),
      NR = IX.define(),
      eR = IX.define(),
      bR = IX.define({
        combine: XX => !!XX.length && XX[0]
      });
    class QR {
      constructor(XX, RX) {
        this.type = XX, this.value = RX
      }
      static define() {
        return new TR
      }
    }
    class TR {
      of(XX) {
        return new QR(this, XX)
      }
    }
    class uR {
      constructor(XX) {
        this.map = XX
      }
      of(XX) {
        return new jR(this, XX)
      }
    }
    class jR {
      constructor(XX, RX) {
        this.type = XX, this.value = RX
      }
      map(XX) {
        let RX = this.type.map(this.value, XX);
        return void 0 === RX ? void 0 : RX == this.value ? this : new jR(this.type, RX)
      }
      is(XX) {
        return this.type == XX
      }
      static define() {
        return new uR((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (XX => XX))
      }
      static mapEffects(XX, RX) {
        if (!XX.length) return XX;
        let CX = [];
        for (let fX of XX) {
          let XX = fX.map(RX);
          XX && CX.push(XX)
        }
        return CX
      }
    }
    jR.reconfigure = jR.define(), jR.appendConfig = jR.define();
    class SR {
      constructor(XX, RX, CX, fX, aX, nX) {
        this.startState = XX, this.changes = RX, this.selection = CX, this.effects = fX, this.annotations = aX, this.scrollIntoView = nX, this._doc = null, this._state = null, CX && YX(CX, RX.newLength), aX.some((XX => XX.type == SR.time)) || (this.annotations = aX.concat(SR.time.of(Date.now())))
      }
      static create(XX, RX, CX, fX, aX, nX) {
        return new SR(XX, RX, CX, fX, aX, nX)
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
      annotation(XX) {
        for (let RX of this.annotations)
          if (RX.type == XX) return RX.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(XX) {
        let RX = this.annotation(SR.userEvent);
        return !(!RX || !(RX == XX || RX.length > XX.length && RX.slice(0, XX.length) == XX && "." == RX[XX.length]))
      }
    }

    function zR(XX, RX) {
      let CX = [];
      for (let fX = 0, aX = 0;;) {
        let nX, AX;
        if (fX < XX.length && (aX == RX.length || RX[aX] >= XX[fX])) nX = XX[fX++], AX = XX[fX++];
        else {
          if (!(aX < RX.length)) return CX;
          nX = RX[aX++], AX = RX[aX++]
        }!CX.length || CX[CX.length - 1] < nX ? CX.push(nX, AX) : CX[CX.length - 1] < AX && (CX[CX.length - 1] = AX)
      }
    }

    function WR(XX, RX, CX) {
      var fX;
      let aX, nX, AX;
      return CX ? (aX = RX.changes, nX = FX.empty(RX.changes.length), AX = XX.changes.compose(RX.changes)) : (aX = RX.changes.map(XX.changes), nX = XX.changes.mapDesc(RX.changes, !0), AX = XX.changes.compose(aX)), {
        changes: AX,
        selection: RX.selection ? RX.selection.map(nX) : null === (fX = XX.selection) || void 0 === fX ? void 0 : fX.map(aX),
        effects: jR.mapEffects(XX.effects, aX).concat(jR.mapEffects(RX.effects, nX)),
        annotations: XX.annotations.length ? XX.annotations.concat(RX.annotations) : RX.annotations,
        scrollIntoView: XX.scrollIntoView || RX.scrollIntoView
      }
    }

    function ZR(XX, RX, CX) {
      let fX = RX.selection,
        aX = BR(RX.annotations);
      return RX.userEvent && (aX = aX.concat(SR.userEvent.of(RX.userEvent))), {
        changes: RX.changes instanceof FX ? RX.changes : FX.of(RX.changes || [], CX, XX.facet(PR)),
        selection: fX && (fX instanceof lX ? fX : lX.single(fX.anchor, fX.head)),
        effects: BR(RX.effects),
        annotations: aX,
        scrollIntoView: !!RX.scrollIntoView
      }
    }

    function JR(XX, RX, CX) {
      let fX = ZR(XX, RX.length ? RX[0] : {}, XX.doc.length);
      RX.length && !1 === RX[0].filter && (CX = !1);
      for (let nX = 1; nX < RX.length; nX++) {
        !1 === RX[nX].filter && (CX = !1);
        let aX = !!RX[nX].sequential;
        fX = WR(fX, ZR(XX, RX[nX], aX ? fX.changes.newLength : XX.doc.length), aX)
      }
      let aX = SR.create(XX, fX.changes, fX.selection, fX.effects, fX.annotations, fX.scrollIntoView);
      return function(XX) {
        let RX = XX.startState,
          CX = RX.facet(eR),
          fX = XX;
        for (let aX = CX.length - 1; aX >= 0; aX--) {
          let nX = CX[aX](XX);
          nX && Object.keys(nX).length && (fX = WR(fX, ZR(RX, nX, XX.changes.newLength), !0))
        }
        return fX == XX ? XX : SR.create(RX, XX.changes, XX.selection, fX.effects, fX.annotations, fX.scrollIntoView)
      }(CX ? function(XX) {
        let RX = XX.startState,
          CX = !0;
        for (let aX of RX.facet(GR)) {
          let RX = aX(XX);
          if (!1 === RX) {
            CX = !1;
            break
          }
          Array.isArray(RX) && (CX = !0 === CX ? RX : zR(CX, RX))
        }
        if (!0 !== CX) {
          let fX, aX;
          if (!1 === CX) aX = XX.changes.invertedDesc, fX = FX.empty(RX.doc.length);
          else {
            let RX = XX.changes.filter(CX);
            fX = RX.changes, aX = RX.filtered.mapDesc(RX.changes).invertedDesc
          }
          XX = SR.create(RX, fX, XX.selection && XX.selection.map(aX), jR.mapEffects(XX.effects, aX), XX.annotations, XX.scrollIntoView)
        }
        let fX = RX.facet(NR);
        for (let aX = fX.length - 1; aX >= 0; aX--) {
          let CX = fX[aX](XX);
          XX = CX instanceof SR ? CX : Array.isArray(CX) && 1 == CX.length && CX[0] instanceof SR ? CX[0] : JR(RX, BR(CX), !1)
        }
        return XX
      }(aX) : aX)
    }
    SR.time = QR.define(), SR.userEvent = QR.define(), SR.addToHistory = QR.define(), SR.remote = QR.define();
    const pR = [];

    function BR(XX) {
      return null == XX ? pR : Array.isArray(XX) ? XX : [XX]
    }
    var VR = function(XX) {
      return XX[XX.Word = 0] = "Word", XX[XX.Space = 1] = "Space", XX[XX.Other = 2] = "Other", XX
    }(VR || (VR = {}));
    const MR = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let UR;
    try {
      UR = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (CC) {}

    function FR(XX) {
      return RX => {
        if (!/\S/.test(RX)) return VR.Space;
        if (function(XX) {
            if (UR) return UR.test(XX);
            for (let RX = 0; RX < XX.length; RX++) {
              let CX = XX[RX];
              if (/\w/.test(CX) || CX > "\x80" && (CX.toUpperCase() != CX.toLowerCase() || MR.test(CX))) return !0
            }
            return !1
          }(RX)) return VR.Word;
        for (let CX = 0; CX < XX.length; CX++)
          if (RX.indexOf(XX[CX]) > -1) return VR.Word;
        return VR.Other
      }
    }
    class xR {
      constructor(XX, RX, CX, fX, aX, nX) {
        this.config = XX, this.doc = RX, this.selection = CX, this.values = fX, this.status = XX.statusTemplate.slice(), this.computeSlot = aX, nX && (nX._state = this);
        for (let AX = 0; AX < this.config.dynamicSlots.length; AX++) LR(this, AX << 1);
        this.computeSlot = null
      }
      field(XX) {
        let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          CX = this.config.address[XX.id];
        if (null != CX) return LR(this, CX), cR(this, CX);
        if (RX) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
        return JR(this, RX, !0)
      }
      applyTransaction(XX) {
        let RX, CX = this.config,
          {
            base: fX,
            compartments: aX
          } = CX;
        for (let AX of XX.effects) AX.is(AR.reconfigure) ? (CX && (aX = new Map, CX.compartments.forEach(((XX, RX) => aX.set(RX, XX))), CX = null), aX.set(AX.value.compartment, AX.value.extension)) : AX.is(jR.reconfigure) ? (CX = null, fX = AX.value) : AX.is(jR.appendConfig) && (CX = null, fX = BR(fX).concat(AX.value));
        if (CX) RX = XX.startState.values.slice();
        else {
          CX = iR.resolve(fX, aX, this), RX = new xR(CX, this.doc, this.selection, CX.dynamicSlots.map((() => null)), ((XX, RX) => RX.reconfigure(XX, this)), null).values
        }
        let nX = XX.startState.facet(hR) ? XX.newSelection : XX.newSelection.asSingle();
        new xR(CX, XX.newDoc, nX, RX, ((RX, CX) => CX.update(RX, XX)), XX)
      }
      replaceSelection(XX) {
        return "string" == typeof XX && (XX = this.toText(XX)), this.changeByRange((RX => ({
          changes: {
            from: RX.from,
            to: RX.to,
            insert: XX
          },
          range: lX.cursor(RX.from + XX.length)
        })))
      }
      changeByRange(XX) {
        let RX = this.selection,
          CX = XX(RX.Je[0]),
          fX = this.changes(CX.changes),
          aX = [CX.range],
          nX = BR(CX.effects);
        for (let AX = 1; AX < RX.Je.length; AX++) {
          let CX = XX(RX.Je[AX]),
            oX = this.changes(CX.changes),
            iX = oX.map(fX);
          for (let XX = 0; XX < AX; XX++) aX[XX] = aX[XX].map(iX);
          let LX = fX.mapDesc(oX, !0);
          aX.push(CX.range.map(LX)), fX = fX.compose(iX), nX = jR.mapEffects(nX, iX).concat(jR.mapEffects(BR(CX.effects), LX))
        }
        return {
          changes: fX,
          selection: lX.create(aX, RX.mainIndex),
          effects: nX
        }
      }
      changes() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return XX instanceof FX ? XX : FX.of(XX, this.doc.length, this.facet(xR.lineSeparator))
      }
      toText(XX) {
        return NX.of(XX.split(this.facet(xR.lineSeparator) || VX))
      }
      sliceDoc() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(XX, RX, this.lineBreak)
      }
      facet(XX) {
        let RX = this.config.address[XX.id];
        return null == RX ? XX.default : (LR(this, RX), cR(this, RX))
      }
      toJSON(XX) {
        let RX = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (XX)
          for (let CX in XX) {
            let fX = XX[CX];
            fX instanceof tX && null != this.config.address[fX.id] && (RX[CX] = fX.spec.toJSON(this.field(XX[CX]), this))
          }
        return RX
      }
      static fromJSON(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          CX = arguments.length > 2 ? arguments[2] : void 0;
        if (!XX || "string" != typeof XX.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let fX = [];
        if (CX)
          for (let aX in CX)
            if (Object.prototype.hasOwnProperty.call(XX, aX)) {
              let RX = CX[aX],
                nX = XX[aX];
              fX.push(RX.init((XX => RX.spec.fromJSON(nX, XX))))
            } return xR.create({
          doc: XX.doc,
          selection: lX.fromJSON(XX.selection),
          extensions: RX.extensions ? fX.concat([RX.extensions]) : fX
        })
      }
      static create() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          RX = iR.resolve(XX.extensions || [], new Map),
          CX = XX.doc instanceof NX ? XX.doc : NX.of((XX.doc || "").split(RX.staticFacet(xR.lineSeparator) || VX)),
          fX = XX.selection ? XX.selection instanceof lX ? XX.selection : lX.single(XX.selection.anchor, XX.selection.head) : lX.single(0);
        return YX(fX, CX.length), RX.staticFacet(hR) || (fX = fX.asSingle()), new xR(RX, CX, fX, RX.dynamicSlots.map((() => null)), ((XX, RX) => RX.create(XX)), null)
      }
      get tabSize() {
        return this.facet(xR.tabSize)
      }
      get lineBreak() {
        return this.facet(xR.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(bR)
      }
      phrase(XX) {
        for (var RX = arguments.length, CX = new Array(RX > 1 ? RX - 1 : 0), fX = 1; fX < RX; fX++) CX[fX - 1] = arguments[fX];
        for (let aX of this.facet(xR.phrases))
          if (Object.prototype.hasOwnProperty.call(aX, XX)) {
            XX = aX[XX];
            break
          } return CX.length && (XX = XX.replace(/\$(\$|\d*)/g, ((XX, RX) => {
          if ("$" == RX) return "$";
          let fX = +(RX || 1);
          return !fX || fX > CX.length ? XX : CX[fX - 1]
        }))), XX
      }
      languageDataAt(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          fX = [];
        for (let aX of this.facet(dR))
          for (let nX of aX(this, RX, CX)) Object.prototype.hasOwnProperty.call(nX, XX) && fX.push(nX[XX]);
        return fX
      }
      charCategorizer(XX) {
        let RX = this.languageDataAt("wordChars", XX);
        return FR(RX.length ? RX[0] : "")
      }
      wordAt(XX) {
        let {
          text: RX,
          from: CX,
          length: fX
        } = this.doc.lineAt(XX), aX = this.charCategorizer(XX), nX = XX - CX, AX = XX - CX;
        for (; nX > 0;) {
          let XX = ZX(RX, nX, !1);
          if (aX(RX.slice(XX, nX)) != VR.Word) break;
          nX = XX
        }
        for (; AX < fX;) {
          let XX = ZX(RX, AX);
          if (aX(RX.slice(AX, XX)) != VR.Word) break;
          AX = XX
        }
        return nX == AX ? null : lX.range(nX + CX, AX + CX)
      }
    }

    function yR(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        fX = {};
      for (let aX of XX)
        for (let XX of Object.keys(aX)) {
          let RX = aX[XX],
            nX = fX[XX];
          if (void 0 === nX) fX[XX] = RX;
          else if (nX === RX || void 0 === RX);
          else {
            if (!Object.hasOwnProperty.call(CX, XX)) throw new Error("Config merge conflict for field " + XX);
            fX[XX] = CX[XX](nX, RX)
          }
        }
      for (let aX in RX) void 0 === fX[aX] && (fX[aX] = RX[aX]);
      return fX
    }
    xR.allowMultipleSelections = hR, xR.tabSize = IX.define({
      combine: XX => XX.length ? XX[0] : 4
    }), xR.lineSeparator = PR, xR.readOnly = bR, xR.phrases = IX.define({
      compare(XX, RX) {
        let CX = Object.keys(XX),
          fX = Object.keys(RX);
        return CX.length == fX.length && CX.every((CX => XX[CX] == RX[CX]))
      }
    }), xR.languageData = dR, xR.changeFilter = GR, xR.transactionFilter = NR, xR.transactionExtender = eR, AR.reconfigure = jR.define();
    class kR {
      eq(XX) {
        return this == XX
      }
      range(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XX;
        return vR.create(XX, RX, this)
      }
    }

    function mR(XX, RX) {
      return XX == RX || XX.constructor == RX.constructor && XX.eq(RX)
    }
    kR.prototype.startSide = kR.prototype.endSide = 0, kR.prototype.point = !1, kR.prototype.mapMode = MX.TrackDel;
    class vR {
      constructor(XX, RX, CX) {
        this.from = XX, this.to = RX, this.value = CX
      }
      static create(XX, RX, CX) {
        return new vR(XX, RX, CX)
      }
    }

    function KR(XX, RX) {
      return XX.from - RX.from || XX.value.startSide - RX.value.startSide
    }
    class qR {
      constructor(XX, RX, CX, fX) {
        this.from = XX, this.to = RX, this.value = CX, this.aaX = fX
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          aX = CX ? this.to : this.from;
        for (let nX = fX, AX = aX.length;;) {
          if (nX == AX) return nX;
          let fX = nX + AX >> 1,
            oX = aX[fX] - XX || (CX ? this.value[fX].endSide : this.value[fX].startSide) - RX;
          if (fX == nX) return oX >= 0 ? nX : AX;
          oX >= 0 ? AX = fX : nX = fX + 1
        }
      }
      between(XX, RX, CX, fX) {
        for (let aX = this.findIndex(RX, -1e9, !0), nX = this.findIndex(CX, 1e9, !1, aX); aX < nX; aX++)
          if (!1 === fX(this.from[aX] + XX, this.to[aX] + XX, this.value[aX])) return !1
      }
      map(XX, RX) {
        let CX = [],
          fX = [],
          aX = [],
          nX = -1,
          AX = -1;
        for (let oX = 0; oX < this.value.length; oX++) {
          let iX, LX, cX = this.value[oX],
            dX = this.from[oX] + XX,
            hX = this.to[oX] + XX;
          if (dX == hX) {
            let XX = RX.mapPos(dX, cX.startSide, cX.mapMode);
            if (null == XX) continue;
            if (iX = LX = XX, cX.startSide != cX.endSide && (LX = RX.mapPos(dX, cX.endSide), LX < iX)) continue
          } else if (iX = RX.mapPos(dX, cX.startSide), LX = RX.mapPos(hX, cX.endSide), iX > LX || iX == LX && cX.startSide > 0 && cX.endSide <= 0) continue;
          (LX - iX || cX.endSide - cX.startSide) < 0 || (nX < 0 && (nX = iX), cX.point && (AX = Math.max(AX, LX - iX)), CX.push(cX), fX.push(iX - nX), aX.push(LX - nX))
        }
        return {
          mapped: CX.length ? new qR(fX, aX, CX, AX) : null,
          pos: nX
        }
      }
    }
    class lR {
      constructor(XX, RX, CX, fX) {
        this.chunkPos = XX, this.chunk = RX, this.nextLayer = CX, this.aaX = fX
      }
      static create(XX, RX, CX, fX) {
        return new lR(XX, RX, CX, fX)
      }
      get length() {
        let XX = this.chunk.length - 1;
        return XX < 0 ? 0 : Math.max(this.chunkEnd(XX), this.nextLayer.length)
      }
      get size() {
        if (this.yd) return 0;
        let XX = this.nextLayer.size;
        for (let RX of this.chunk) XX += RX.value.length;
        return XX
      }
      chunkEnd(XX) {
        return this.chunkPos[XX] + this.chunk[XX].length
      }
      update(XX) {
        let {
          add: RX = [],
          sort: CX = !1,
          filterFrom: fX = 0,
          filterTo: aX = this.length
        } = XX, nX = XX.filter;
        if (0 == RX.length && !nX) return this;
        if (CX && (RX = RX.slice().sort(KR)), this.yd) return RX.length ? lR.of(RX) : this;
        let AX = new IR(this, null, -1).goto(0),
          oX = 0,
          iX = [],
          LX = new YR;
        for (; AX.value || oX < RX.length;)
          if (oX < RX.length && (AX.from - RX[oX].from || AX.startSide - RX[oX].value.startSide) >= 0) {
            let XX = RX[oX++];
            LX.addInner(XX.from, XX.to, XX.value) || iX.push(XX)
          } else 1 == AX.rangeIndex && AX.chunkIndex < this.chunk.length && (oX == RX.length || this.chunkEnd(AX.chunkIndex) < RX[oX].from) && (!nX || fX > this.chunkEnd(AX.chunkIndex) || aX < this.chunkPos[AX.chunkIndex]) && LX.addChunk(this.chunkPos[AX.chunkIndex], this.chunk[AX.chunkIndex]) ? AX.nextChunk() : ((!nX || fX > AX.to || aX < AX.from || nX(AX.from, AX.to, AX.value)) && (LX.addInner(AX.from, AX.to, AX.value) || iX.push(vR.create(AX.from, AX.to, AX.value))), AX.next());
        return LX.finishInner(this.nextLayer.yd && !iX.length ? lR.empty : this.nextLayer.update({
          add: iX,
          filter: nX,
          filterFrom: fX,
          filterTo: aX
        }))
      }
      map(XX) {
        if (XX.empty || this.yd) return this;
        let RX = [],
          CX = [],
          fX = -1;
        for (let nX = 0; nX < this.chunk.length; nX++) {
          let aX = this.chunkPos[nX],
            AX = this.chunk[nX],
            oX = XX.touchesRange(aX, aX + AX.length);
          if (!1 === oX) fX = Math.max(fX, AX.aaX), RX.push(AX), CX.push(XX.mapPos(aX));
          else if (!0 === oX) {
            let {
              mapped: nX,
              pos: oX
            } = AX.map(aX, XX);
            nX && (fX = Math.max(fX, nX.aaX), RX.push(nX), CX.push(oX))
          }
        }
        let aX = this.nextLayer.map(XX);
        return 0 == RX.length ? aX : new lR(CX, RX, aX || lR.empty, fX)
      }
      between(XX, RX, CX) {
        if (!this.yd) {
          for (let fX = 0; fX < this.chunk.length; fX++) {
            let aX = this.chunkPos[fX],
              nX = this.chunk[fX];
            if (RX >= aX && XX <= aX + nX.length && !1 === nX.between(aX, XX - aX, RX - aX, CX)) return
          }
          this.nextLayer.between(XX, RX, CX)
        }
      }
      iter() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return wR.from([this]).goto(XX)
      }
      get yd() {
        return this.nextLayer == this
      }
      static iter(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return wR.from(XX).goto(RX)
      }
      static compare(XX, RX, CX, fX) {
        let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          nX = XX.filter((XX => XX.aaX > 0 || !XX.yd && XX.aaX >= aX)),
          AX = RX.filter((XX => XX.aaX > 0 || !XX.yd && XX.aaX >= aX)),
          oX = DR(nX, AX, CX),
          iX = new sR(nX, oX, aX),
          LX = new sR(AX, oX, aX);
        CX.iterGaps(((XX, RX, CX) => OR(iX, XX, LX, RX, CX, fX))), CX.empty && 0 == CX.length && OR(iX, 0, LX, 0, 0, fX)
      }
      static eq(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          fX = arguments.length > 3 ? arguments[3] : void 0;
        null == fX && (fX = 999999999);
        let aX = XX.filter((XX => !XX.yd && RX.indexOf(XX) < 0)),
          nX = RX.filter((RX => !RX.yd && XX.indexOf(RX) < 0));
        if (aX.length != nX.length) return !1;
        if (!aX.length) return !0;
        let AX = DR(aX, nX),
          oX = new sR(aX, AX, 0).goto(CX),
          iX = new sR(nX, AX, 0).goto(CX);
        for (;;) {
          if (oX.to != iX.to || !gR(oX.active, iX.active) || oX.point && (!iX.point || !mR(oX.point, iX.point))) return !1;
          if (oX.to > fX) return !0;
          oX.next(), iX.next()
        }
      }
      static spans(XX, RX, CX, fX) {
        let aX = new sR(XX, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(RX),
          nX = RX,
          AX = aX.openStart;
        for (;;) {
          let XX = Math.min(aX.to, CX);
          if (aX.point) {
            let CX = aX.activeForPoint(aX.to),
              oX = aX.pointFrom < RX ? CX.length + 1 : aX.point.startSide < 0 ? CX.length : Math.min(CX.length, AX);
            fX.point(nX, XX, aX.point, CX, oX, aX.pointRank), AX = Math.min(aX.openEnd(XX), CX.length)
          } else XX > nX && (fX.span(nX, XX, aX.active, AX), AX = aX.openEnd(XX));
          if (aX.to > CX) return AX + (aX.point && aX.to > CX ? 1 : 0);
          nX = aX.to, aX.next()
        }
      }
      static of (XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          CX = new YR;
        for (let fX of XX instanceof vR ? [XX] : RX ? function(XX) {
            if (XX.length > 1)
              for (let RX = XX[0], CX = 1; CX < XX.length; CX++) {
                let fX = XX[CX];
                if (KR(RX, fX) > 0) return XX.slice().sort(KR);
                RX = fX
              }
            return XX
          }(XX) : XX) CX.add(fX.from, fX.to, fX.value);
        return CX.finish()
      }
      static join(XX) {
        if (!XX.length) return lR.empty;
        let RX = XX[XX.length - 1];
        for (let CX = XX.length - 2; CX >= 0; CX--)
          for (let fX = XX[CX]; fX != lR.empty; fX = fX.nextLayer) RX = new lR(fX.chunkPos, fX.chunk, RX, Math.max(fX.aaX, RX.aaX));
        return RX
      }
    }
    lR.empty = new lR([], [], null, -1), lR.empty.nextLayer = lR.empty;
    class YR {
      finishChunk(XX) {
        this.chunks.push(new qR(this.from, this.to, this.value, this.aaX)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.aaX), this.aaX = -1, XX && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.aaX = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(XX, RX, CX) {
        this.addInner(XX, RX, CX) || (this.nextLayer || (this.nextLayer = new YR)).add(XX, RX, CX)
      }
      addInner(XX, RX, CX) {
        let fX = XX - this.lastTo || CX.startSide - this.last.endSide;
        if (fX <= 0 && (XX - this.lastFrom || CX.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(fX < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = XX), this.from.push(XX - this.chunkStart), this.to.push(RX - this.chunkStart), this.last = CX, this.lastFrom = XX, this.lastTo = RX, this.value.push(CX), CX.point && (this.aaX = Math.max(this.aaX, RX - XX)), !0)
      }
      addChunk(XX, RX) {
        if ((XX - this.lastTo || RX.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, RX.aaX), this.chunks.push(RX), this.chunkPos.push(XX);
        let CX = RX.value.length - 1;
        return this.last = RX.value[CX], this.lastFrom = RX.from[CX] + XX, this.lastTo = RX.to[CX] + XX, !0
      }
      finish() {
        return this.finishInner(lR.empty)
      }
      finishInner(XX) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return XX;
        let RX = lR.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(XX) : XX, this.setMaxPoint);
        return this.from = null, RX
      }
    }

    function DR(XX, RX, CX) {
      let fX = new Map;
      for (let nX of XX)
        for (let XX = 0; XX < nX.chunk.length; XX++) nX.chunk[XX].aaX <= 0 && fX.set(nX.chunk[XX], nX.chunkPos[XX]);
      let aX = new Set;
      for (let nX of RX)
        for (let XX = 0; XX < nX.chunk.length; XX++) {
          let RX = fX.get(nX.chunk[XX]);
          null == RX || (CX ? CX.mapPos(RX) : RX) != nX.chunkPos[XX] || (null === CX || void 0 === CX ? void 0 : CX.touchesRange(RX, RX + nX.chunk[XX].length)) || aX.add(nX.chunk[XX])
        }
      return aX
    }
    class IR {
      constructor(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = XX, this.skip = RX, this.naX = CX, this.rank = fX
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(XX, RX, !1), this
      }
      gotoInner(XX, RX, CX) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let RX = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(RX) || this.layer.chunkEnd(this.chunkIndex) < XX || RX.aaX < this.naX)) break;
          this.chunkIndex++, CX = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let fX = this.layer.chunk[this.chunkIndex].findIndex(XX - this.layer.chunkPos[this.chunkIndex], RX, !0);
          (!CX || this.rangeIndex < fX) && this.setRangeIndex(fX)
        }
        this.next()
      }
      forward(XX, RX) {
        (this.to - XX || this.endSide - RX) < 0 && this.gotoInner(XX, RX, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let XX = this.layer.chunkPos[this.chunkIndex],
              RX = this.layer.chunk[this.chunkIndex],
              CX = XX + RX.from[this.rangeIndex];
            if (this.from = CX, this.to = XX + RX.to[this.rangeIndex], this.value = RX.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.naX < 0 || this.value.point && this.to - this.from >= this.naX) break
          }
        }
      }
      setRangeIndex(XX) {
        if (XX == this.layer.chunk[this.chunkIndex].value.length) {
          if (this.chunkIndex++, this.skip)
            for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
          this.rangeIndex = 0
        } else this.rangeIndex = XX
      }
      nextChunk() {
        this.chunkIndex++, this.rangeIndex = 0, this.next()
      }
      compare(XX) {
        return this.from - XX.from || this.startSide - XX.startSide || this.rank - XX.rank || this.to - XX.to || this.endSide - XX.endSide
      }
    }
    class wR {
      constructor(XX) {
        this.heap = XX
      }
      static from(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          fX = [];
        for (let aX = 0; aX < XX.length; aX++)
          for (let nX = XX[aX]; !nX.yd; nX = nX.nextLayer) nX.aaX >= CX && fX.push(new IR(nX, RX, CX, aX));
        return 1 == fX.length ? fX[0] : new wR(fX)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let CX of this.heap) CX.goto(XX, RX);
        for (let CX = this.heap.length >> 1; CX >= 0; CX--) HR(this.heap, CX);
        return this.next(), this
      }
      forward(XX, RX) {
        for (let CX of this.heap) CX.forward(XX, RX);
        for (let CX = this.heap.length >> 1; CX >= 0; CX--) HR(this.heap, CX);
        (this.to - XX || this.value.endSide - RX) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let XX = this.heap[0];
          this.from = XX.from, this.to = XX.to, this.value = XX.value, this.rank = XX.rank, XX.value && XX.next(), HR(this.heap, 0)
        }
      }
    }

    function HR(XX, RX) {
      for (let CX = XX[RX];;) {
        let fX = 1 + (RX << 1);
        if (fX >= XX.length) break;
        let aX = XX[fX];
        if (fX + 1 < XX.length && aX.compare(XX[fX + 1]) >= 0 && (aX = XX[fX + 1], fX++), CX.compare(aX) < 0) break;
        XX[fX] = CX, XX[RX] = aX, RX = fX
      }
    }
    class sR {
      constructor(XX, RX, CX) {
        this.naX = CX, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = wR.from(XX, RX, CX)
      }
      goto(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(XX, RX), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = XX, this.endSide = RX, this.openStart = -1, this.next(), this
      }
      forward(XX, RX) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - XX || this.active[this.minActive].endSide - RX) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(XX, RX)
      }
      removeActive(XX) {
        ER(this.active, XX), ER(this.activeTo, XX), ER(this.activeRank, XX), this.minActive = rR(this.active, this.activeTo)
      }
      addActive(XX) {
        let RX = 0,
          {
            value: CX,
            to: fX,
            rank: aX
          } = this.cursor;
        for (; RX < this.activeRank.length && (aX - this.activeRank[RX] || fX - this.activeTo[RX]) > 0;) RX++;
        tR(this.active, RX, CX), tR(this.activeTo, RX, fX), tR(this.activeRank, RX, aX), XX && tR(XX, RX, this.cursor.from), this.minActive = rR(this.active, this.activeTo)
      }
      next() {
        let XX = this.to,
          RX = this.point;
        this.point = null;
        let CX = this.openStart < 0 ? [] : null;
        for (;;) {
          let fX = this.minActive;
          if (fX > -1 && (this.activeTo[fX] - this.cursor.from || this.active[fX].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[fX] > XX) {
              this.to = this.activeTo[fX], this.endSide = this.active[fX].endSide;
              break
            }
            this.removeActive(fX), CX && ER(CX, fX)
          } else {
            if (!this.cursor.value) {
              this.to = this.endSide = 1e9;
              break
            }
            if (this.cursor.from > XX) {
              this.to = this.cursor.from, this.endSide = this.cursor.startSide;
              break
            } {
              let XX = this.cursor.value;
              if (XX.point) {
                if (!(RX && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = XX, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = XX.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(CX), this.cursor.next()
            }
          }
        }
        if (CX) {
          this.openStart = 0;
          for (let RX = CX.length - 1; RX >= 0 && CX[RX] < XX; RX--) this.openStart++
        }
      }
      activeForPoint(XX) {
        if (!this.active.length) return this.active;
        let RX = [];
        for (let CX = this.active.length - 1; CX >= 0 && !(this.activeRank[CX] < this.pointRank); CX--)(this.activeTo[CX] > XX || this.activeTo[CX] == XX && this.active[CX].endSide >= this.point.endSide) && RX.push(this.active[CX]);
        return RX.reverse()
      }
      openEnd(XX) {
        let RX = 0;
        for (let CX = this.activeTo.length - 1; CX >= 0 && this.activeTo[CX] > XX; CX--) RX++;
        return RX
      }
    }

    function OR(XX, RX, CX, fX, aX, nX) {
      XX.goto(RX), CX.goto(fX);
      let AX = fX + aX,
        oX = fX,
        iX = fX - RX,
        LX = !!nX.boundChange;
      for (let cX = !1;;) {
        let RX = XX.to + iX - CX.to,
          fX = RX || XX.endSide - CX.endSide,
          aX = fX < 0 ? XX.to + iX : CX.to,
          dX = Math.min(aX, AX);
        if (XX.point || CX.point ? (XX.point && CX.point && mR(XX.point, CX.point) && gR(XX.activeForPoint(XX.to), CX.activeForPoint(CX.to)) || nX.comparePoint(oX, dX, XX.point, CX.point), cX = !1) : (cX && nX.boundChange(oX), dX > oX && !gR(XX.active, CX.active) && nX.compareRange(oX, dX, XX.active, CX.active), LX && dX < AX && (RX || XX.openEnd(aX) != CX.openEnd(aX)) && (cX = !0)), aX > AX) break;
        oX = aX, fX <= 0 && XX.next(), fX >= 0 && CX.next()
      }
    }

    function gR(XX, RX) {
      if (XX.length != RX.length) return !1;
      for (let CX = 0; CX < XX.length; CX++)
        if (XX[CX] != RX[CX] && !mR(XX[CX], RX[CX])) return !1;
      return !0
    }

    function ER(XX, RX) {
      for (let CX = RX, fX = XX.length - 1; CX < fX; CX++) XX[CX] = XX[CX + 1];
      XX.pop()
    }

    function tR(XX, RX, CX) {
      for (let fX = XX.length - 1; fX >= RX; fX--) XX[fX + 1] = XX[fX];
      XX[RX] = CX
    }

    function rR(XX, RX) {
      let CX = -1,
        fX = 1e9;
      for (let aX = 0; aX < RX.length; aX++)(RX[aX] - fX || XX[aX].endSide - XX[CX].endSide) < 0 && (CX = aX, fX = RX[aX]);
      return CX
    }

    function XC(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : XX.length,
        fX = 0;
      for (let aX = 0; aX < CX && aX < XX.length;) 9 == XX.charCodeAt(aX) ? (fX += RX - fX % RX, aX++) : (fX++, aX = ZX(XX, aX));
      return fX
    }

    function RC(XX, RX, CX, fX) {
      for (let aX = 0, nX = 0;;) {
        if (nX >= RX) return aX;
        if (aX == XX.length) break;
        nX += 9 == XX.charCodeAt(aX) ? CX - nX % CX : 1, aX = ZX(XX, aX)
      }
      return !0 === fX ? -1 : XX.length
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);