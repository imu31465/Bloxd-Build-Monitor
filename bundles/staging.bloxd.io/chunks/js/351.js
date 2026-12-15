export const id = 351;
export const ids = [351];
export const modules = {
  54431: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => Uy,
      g: () => sO,
      ChangeSet: () => oO,
      k: () => my,
      o: () => IO,
      q: () => iy,
      s: () => aO,
      u: () => jO,
      x: () => Ly,
      D: () => Iy,
      z: () => Yy,
      G: () => Ty,
      K: () => cy,
      M: () => SO,
      Q: () => wO,
      U: () => Fy,
      Y: () => vO,
      _: () => pO,
      ab: () => ly,
      bb: () => OE,
      db: () => ZO,
      gb: () => yE,
      hb: () => JO
    });
    let kO = [],
      LO = [];

    function zO(OO) {
      if (OO < 768) return !1;
      for (let yO = 0, EO = kO.length;;) {
        let zO = yO + EO >> 1;
        if (OO < kO[zO]) EO = zO;
        else {
          if (!(OO >= LO[zO])) return !0;
          yO = zO + 1
        }
        if (yO == EO) return !1
      }
    }

    function nO(OO) {
      return OO >= 127462 && OO <= 127487
    }(() => {
      let OO = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((OO => OO ? parseInt(OO, 36) : 1));
      for (let yO = 0, EO = 0; yO < OO.length; yO++)(yO % 2 ? LO : kO).push(EO += OO[yO])
    })();
    const dO = 8205;

    function BO(OO, yO) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? HO : QO)(OO, yO, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function HO(OO, yO, EO) {
      if (yO == OO.length) return yO;
      yO && VO(OO.charCodeAt(yO)) && tO(OO.charCodeAt(yO - 1)) && yO--;
      let kO = hO(OO, yO);
      for (yO += gO(kO); yO < OO.length;) {
        let LO = hO(OO, yO);
        if (kO == dO || LO == dO || EO && zO(LO)) yO += gO(LO), kO = LO;
        else {
          if (!nO(LO)) break;
          {
            let EO = 0,
              kO = yO - 2;
            for (; kO >= 0 && nO(hO(OO, kO));) EO++, kO -= 2;
            if (EO % 2 == 0) break;
            yO += 2
          }
        }
      }
      return yO
    }

    function QO(OO, yO, EO) {
      for (; yO > 0;) {
        let kO = HO(OO, yO - 2, EO);
        if (kO < yO) return kO;
        yO--
      }
      return 0
    }

    function hO(OO, yO) {
      let EO = OO.charCodeAt(yO);
      if (!tO(EO) || yO + 1 == OO.length) return EO;
      let kO = OO.charCodeAt(yO + 1);
      return VO(kO) ? kO - 56320 + (EO - 55296 << 10) + 65536 : EO
    }

    function VO(OO) {
      return OO >= 56320 && OO < 57344
    }

    function tO(OO) {
      return OO >= 55296 && OO < 56320
    }

    function gO(OO) {
      return OO < 65536 ? 1 : 2
    }
    class wO {
      lineAt(OO) {
        if (OO < 0 || OO > this.length) throw new RangeError(`Invalid position ${OO} in document of length ${this.length}`);
        return this.lineInner(OO, !1, 1, 0)
      }
      line(OO) {
        if (OO < 1 || OO > this.lines) throw new RangeError(`Invalid line number ${OO} in ${this.lines}-line document`);
        return this.lineInner(OO, !0, 1, 0)
      }
      replace(OO, yO, EO) {
        [OO, yO] = GO(this, OO, yO);
        let kO = [];
        return this.decompose(0, OO, kO, 2), EO.length && EO.decompose(0, EO.length, kO, 3), this.decompose(yO, this.length, kO, 1), DO.from(kO, this.length - (yO - OO) + EO.length)
      }
      append(OO) {
        return this.replace(this.length, this.length, OO)
      }
      slice(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [OO, yO] = GO(this, OO, yO);
        let EO = [];
        return this.decompose(OO, yO, EO, 0), DO.from(EO, yO - OO)
      }
      eq(OO) {
        if (OO == this) return !0;
        if (OO.length != this.length || OO.lines != this.lines) return !1;
        let yO = this.scanIdentical(OO, 1),
          EO = this.length - this.scanIdentical(OO, -1),
          kO = new KO(this),
          LO = new KO(OO);
        for (let zO = yO, nO = yO;;) {
          if (kO.next(zO), LO.next(zO), zO = 0, kO.lineBreak != LO.lineBreak || kO.done != LO.done || kO.value != LO.value) return !1;
          if (nO += kO.value.length, kO.done || nO >= EO) return !0
        }
      }
      iter() {
        return new KO(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new cO(this, OO, yO)
      }
      iterLines(OO, yO) {
        let EO;
        if (null == OO) EO = this.iter();
        else {
          null == yO && (yO = this.lines + 1);
          let kO = this.line(OO).from;
          EO = this.iterRange(kO, Math.max(kO, yO == this.lines + 1 ? this.length : yO <= 1 ? 0 : this.line(yO - 1).to))
        }
        return new FO(EO)
      }
      toString() {
        return this.sliceString(0)
      }
      toJSON() {
        let OO = [];
        return this.flatten(OO), OO
      }
      constructor() {}
      static of (OO) {
        if (0 == OO.length) throw new RangeError("A document must have at least one line");
        return 1 != OO.length || OO[0] ? OO.length <= 32 ? new bO(OO) : DO.from(bO.split(OO, [])) : wO.empty
      }
    }
    class bO extends wO {
      constructor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(OO) {
          let yO = -1;
          for (let EO of OO) yO += EO.length + 1;
          return yO
        }(OO);
        super(), this.text = OO, this.length = yO
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(OO, yO, EO, kO) {
        for (let LO = 0;; LO++) {
          let zO = this.text[LO],
            nO = kO + zO.length;
          if ((yO ? EO : nO) >= OO) return new fO(kO, nO, EO, zO);
          kO = nO + 1, EO++
        }
      }
      decompose(OO, yO, EO, kO) {
        let LO = OO <= 0 && yO >= this.length ? this : new bO(RO(this.text, OO, yO), Math.min(yO, this.length) - Math.max(0, OO));
        if (1 & kO) {
          let OO = EO.pop(),
            yO = UO(LO.text, OO.text.slice(), 0, LO.length);
          if (yO.length <= 32) EO.push(new bO(yO, OO.length + LO.length));
          else {
            let OO = yO.length >> 1;
            EO.push(new bO(yO.slice(0, OO)), new bO(yO.slice(OO)))
          }
        } else EO.push(LO)
      }
      replace(OO, yO, EO) {
        if (!(EO instanceof bO)) return super.replace(OO, yO, EO);
        [OO, yO] = GO(this, OO, yO);
        let kO = UO(this.text, UO(EO.text, RO(this.text, 0, OO)), yO),
          LO = this.length + EO.length - (yO - OO);
        return kO.length <= 32 ? new bO(kO, LO) : DO.from(bO.split(kO, []), LO)
      }
      sliceString(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [OO, yO] = GO(this, OO, yO);
        let kO = "";
        for (let LO = 0, zO = 0; LO <= yO && zO < this.text.length; zO++) {
          let nO = this.text[zO],
            dO = LO + nO.length;
          LO > OO && zO && (kO += EO), OO < dO && yO > LO && (kO += nO.slice(Math.max(0, OO - LO), yO - LO)), LO = dO + 1
        }
        return kO
      }
      flatten(OO) {
        for (let yO of this.text) OO.push(yO)
      }
      scanIdentical() {
        return 0
      }
      static split(OO, yO) {
        let EO = [],
          kO = -1;
        for (let LO of OO) EO.push(LO), kO += LO.length + 1, 32 == EO.length && (yO.push(new bO(EO, kO)), EO = [], kO = -1);
        return kO > -1 && yO.push(new bO(EO, kO)), yO
      }
    }
    class DO extends wO {
      constructor(OO, yO) {
        super(), this.children = OO, this.length = yO, this.lines = 0;
        for (let EO of OO) this.lines += EO.lines
      }
      lineInner(OO, yO, EO, kO) {
        for (let LO = 0;; LO++) {
          let zO = this.children[LO],
            nO = kO + zO.length,
            dO = EO + zO.lines - 1;
          if ((yO ? dO : nO) >= OO) return zO.lineInner(OO, yO, EO, kO);
          kO = nO + 1, EO = dO + 1
        }
      }
      decompose(OO, yO, EO, kO) {
        for (let LO = 0, zO = 0; zO <= yO && LO < this.children.length; LO++) {
          let nO = this.children[LO],
            dO = zO + nO.length;
          if (OO <= dO && yO >= zO) {
            let LO = kO & ((zO <= OO ? 1 : 0) | (dO >= yO ? 2 : 0));
            zO >= OO && dO <= yO && !LO ? EO.push(nO) : nO.decompose(OO - zO, yO - zO, EO, LO)
          }
          zO = dO + 1
        }
      }
      replace(OO, yO, EO) {
        if ([OO, yO] = GO(this, OO, yO), EO.lines < this.lines)
          for (let kO = 0, LO = 0; kO < this.children.length; kO++) {
            let zO = this.children[kO],
              nO = LO + zO.length;
            if (OO >= LO && yO <= nO) {
              let dO = zO.replace(OO - LO, yO - LO, EO),
                BO = this.lines - zO.lines + dO.lines;
              if (dO.lines < BO >> 4 && dO.lines > BO >> 6) {
                let LO = this.children.slice();
                return LO[kO] = dO, new DO(LO, this.length - (yO - OO) + EO.length)
              }
              return super.replace(LO, nO, dO)
            }
            LO = nO + 1
          }
        return super.replace(OO, yO, EO)
      }
      sliceString(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [OO, yO] = GO(this, OO, yO);
        let kO = "";
        for (let LO = 0, zO = 0; LO < this.children.length && zO <= yO; LO++) {
          let nO = this.children[LO],
            dO = zO + nO.length;
          zO > OO && LO && (kO += EO), OO < dO && yO > zO && (kO += nO.sliceString(OO - zO, yO - zO, EO)), zO = dO + 1
        }
        return kO
      }
      flatten(OO) {
        for (let yO of this.children) yO.flatten(OO)
      }
      scanIdentical(OO, yO) {
        if (!(OO instanceof DO)) return 0;
        let EO = 0,
          [kO, LO, zO, nO] = yO > 0 ? [0, 0, this.children.length, OO.children.length] : [this.children.length - 1, OO.children.length - 1, -1, -1];
        for (;; kO += yO, LO += yO) {
          if (kO == zO || LO == nO) return EO;
          let dO = this.children[kO],
            BO = OO.children[LO];
          if (dO != BO) return EO + dO.scanIdentical(BO, yO);
          EO += dO.length + 1
        }
      }
      static from(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO.reduce(((OO, yO) => OO + yO.length + 1), -1),
          EO = 0;
        for (let VO of OO) EO += VO.lines;
        if (EO < 32) {
          let EO = [];
          for (let yO of OO) yO.flatten(EO);
          return new bO(EO, yO)
        }
        let kO = Math.max(32, EO >> 5),
          LO = kO << 1,
          zO = kO >> 1,
          nO = [],
          dO = 0,
          BO = -1,
          HO = [];

        function QO(OO) {
          let yO;
          if (OO.lines > LO && OO instanceof DO)
            for (let EO of OO.children) QO(EO);
          else OO.lines > zO && (dO > zO || !dO) ? (hO(), nO.push(OO)) : OO instanceof bO && dO && (yO = HO[HO.length - 1]) instanceof bO && OO.lines + yO.lines <= 32 ? (dO += OO.lines, BO += OO.length + 1, HO[HO.length - 1] = new bO(yO.text.concat(OO.text), yO.length + 1 + OO.length)) : (dO + OO.lines > kO && hO(), dO += OO.lines, BO += OO.length + 1, HO.push(OO))
        }

        function hO() {
          0 != dO && (nO.push(1 == HO.length ? HO[0] : DO.from(HO, BO)), BO = -1, dO = HO.length = 0)
        }
        for (let VO of OO) QO(VO);
        return hO(), 1 == nO.length ? nO[0] : new DO(nO, yO)
      }
    }

    function UO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let LO = 0, zO = 0, nO = !0; zO < OO.length && LO <= kO; zO++) {
        let dO = OO[zO],
          BO = LO + dO.length;
        BO >= EO && (BO > kO && (dO = dO.slice(0, kO - LO)), LO < EO && (dO = dO.slice(EO - LO)), nO ? (yO[yO.length - 1] += dO, nO = !1) : yO.push(dO)), LO = BO + 1
      }
      return yO
    }

    function RO(OO, yO, EO) {
      return UO(OO, [""], yO, EO)
    }
    wO.empty = new bO([""], 0);
    class KO {
      constructor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = yO, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [OO], this.offsets = [yO > 0 ? 1 : (OO instanceof bO ? OO.text.length : OO.children.length) << 1]
      }
      nextInner(OO, yO) {
        for (this.done = this.lineBreak = !1;;) {
          let EO = this.nodes.length - 1,
            kO = this.nodes[EO],
            LO = this.offsets[EO],
            zO = LO >> 1,
            nO = kO instanceof bO ? kO.text.length : kO.children.length;
          if (zO == (yO > 0 ? nO : 0)) {
            if (0 == EO) return this.done = !0, this.value = "", this;
            yO > 0 && this.offsets[EO - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & LO) == (yO > 0 ? 0 : 1)) {
            if (this.offsets[EO] += yO, 0 == OO) return this.lineBreak = !0, this.value = "\n", this;
            OO--
          } else if (kO instanceof bO) {
            let LO = kO.text[zO + (yO < 0 ? -1 : 0)];
            if (this.offsets[EO] += yO, LO.length > Math.max(0, OO)) return this.value = 0 == OO ? LO : yO > 0 ? LO.slice(OO) : LO.slice(0, LO.length - OO), this;
            OO -= LO.length
          } else {
            let LO = kO.children[zO + (yO < 0 ? -1 : 0)];
            OO > LO.length ? (OO -= LO.length, this.offsets[EO] += yO) : (yO < 0 && this.offsets[EO]--, this.nodes.push(LO), this.offsets.push(yO > 0 ? 1 : (LO instanceof bO ? LO.text.length : LO.children.length) << 1))
          }
        }
      }
      next() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return OO < 0 && (this.nextInner(-OO, -this.dir), OO = this.value.length), this.nextInner(OO, this.dir)
      }
    }
    class cO {
      constructor(OO, yO, EO) {
        this.value = "", this.done = !1, this.cursor = new KO(OO, yO > EO ? -1 : 1), this.pos = yO > EO ? OO.length : 0, this.from = Math.min(yO, EO), this.to = Math.max(yO, EO)
      }
      nextInner(OO, yO) {
        if (yO < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        OO += Math.max(0, yO < 0 ? this.pos - this.to : this.from - this.pos);
        let EO = yO < 0 ? this.pos - this.from : this.to - this.pos;
        OO > EO && (OO = EO), EO -= OO;
        let {
          value: kO
        } = this.cursor.next(OO);
        return this.pos += (kO.length + OO) * yO, this.value = kO.length <= EO ? kO : yO < 0 ? kO.slice(kO.length - EO) : kO.slice(0, EO), this.done = !this.value, this
      }
      next() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return OO < 0 ? OO = Math.max(OO, this.from - this.pos) : OO > 0 && (OO = Math.min(OO, this.to - this.pos)), this.nextInner(OO, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class FO {
      constructor(OO) {
        this.inner = OO, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: yO,
            lineBreak: EO,
            value: kO
          } = this.inner.next(OO);
        return yO && this.afterBreak ? (this.value = "", this.afterBreak = !1) : yO ? (this.done = !0, this.value = "") : EO ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = kO, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (wO.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, KO.prototype[Symbol.iterator] = cO.prototype[Symbol.iterator] = FO.prototype[Symbol.iterator] = function() {
      return this
    });
    class fO {
      constructor(OO, yO, EO, kO) {
        this.from = OO, this.to = yO, this.number = EO, this.text = kO
      }
      get length() {
        return this.to - this.from
      }
    }

    function GO(OO, yO, EO) {
      return [yO = Math.max(0, Math.min(OO.length, yO)), Math.max(yO, Math.min(OO.length, EO))]
    }

    function ZO(OO, yO) {
      return BO(OO, yO, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function vO(OO, yO) {
      let EO = OO.charCodeAt(yO);
      if (!((kO = EO) >= 55296 && kO < 56320) || yO + 1 == OO.length) return EO;
      var kO;
      let LO = OO.charCodeAt(yO + 1);
      return function(OO) {
        return OO >= 56320 && OO < 57344
      }(LO) ? LO - 56320 + (EO - 55296 << 10) + 65536 : EO
    }

    function JO(OO) {
      return OO <= 65535 ? String.fromCharCode(OO) : (OO -= 65536, String.fromCharCode(55296 + (OO >> 10), 56320 + (1023 & OO)))
    }

    function pO(OO) {
      return OO < 65536 ? 1 : 2
    }
    const mO = /\r\n?|\n/;
    var jO = function(OO) {
      return OO[OO.Simple = 0] = "Simple", OO[OO.TrackDel = 1] = "TrackDel", OO[OO.TrackBefore = 2] = "TrackBefore", OO[OO.TrackAfter = 3] = "TrackAfter", OO
    }(jO || (jO = {}));
    class sO {
      constructor(OO) {
        this.sections = OO
      }
      get length() {
        let OO = 0;
        for (let yO = 0; yO < this.sections.length; yO += 2) OO += this.sections[yO];
        return OO
      }
      get newLength() {
        let OO = 0;
        for (let yO = 0; yO < this.sections.length; yO += 2) {
          let EO = this.sections[yO + 1];
          OO += EO < 0 ? this.sections[yO] : EO
        }
        return OO
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(OO) {
        for (let yO = 0, EO = 0, kO = 0; yO < this.sections.length;) {
          let LO = this.sections[yO++],
            zO = this.sections[yO++];
          zO < 0 ? (OO(EO, kO, LO), kO += LO) : kO += zO, EO += LO
        }
      }
      iterChangedRanges(OO) {
        TO(this, OO, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let OO = [];
        for (let yO = 0; yO < this.sections.length;) {
          let EO = this.sections[yO++],
            kO = this.sections[yO++];
          kO < 0 ? OO.push(EO, kO) : OO.push(kO, EO)
        }
        return new sO(OO)
      }
      composeDesc(OO) {
        return this.empty ? OO : OO.empty ? this : qO(this, OO)
      }
      mapDesc(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return OO.empty ? this : uO(this, OO, yO)
      }
      mapPos(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jO.Simple,
          kO = 0,
          LO = 0;
        for (let zO = 0; zO < this.sections.length;) {
          let nO = this.sections[zO++],
            dO = this.sections[zO++],
            BO = kO + nO;
          if (dO < 0) {
            if (BO > OO) return LO + (OO - kO);
            LO += nO
          } else {
            if (EO != jO.Simple && BO >= OO && (EO == jO.TrackDel && kO < OO && BO > OO || EO == jO.TrackBefore && kO < OO || EO == jO.TrackAfter && BO > OO)) return null;
            if (BO > OO || BO == OO && yO < 0 && !nO) return OO == kO || yO < 0 ? LO : LO + dO;
            LO += dO
          }
          kO = BO
        }
        if (OO > kO) throw new RangeError(`Position ${OO} is out of range for changeset of length ${kO}`);
        return LO
      }
      touchesRange(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO;
        for (let EO = 0, kO = 0; EO < this.sections.length && kO <= yO;) {
          let LO = kO + this.sections[EO++];
          if (this.sections[EO++] >= 0 && kO <= yO && LO >= OO) return !(kO < OO && LO > yO) || "cover";
          kO = LO
        }
        return !1
      }
      toString() {
        let OO = "";
        for (let yO = 0; yO < this.sections.length;) {
          let EO = this.sections[yO++],
            kO = this.sections[yO++];
          OO += (OO ? " " : "") + EO + (kO >= 0 ? ":" + kO : "")
        }
        return OO
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(OO) {
        if (!Array.isArray(OO) || OO.length % 2 || OO.some((OO => "number" != typeof OO))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new sO(OO)
      }
      static create(OO) {
        return new sO(OO)
      }
    }
    class oO extends sO {
      constructor(OO, yO) {
        super(OO), this.inserted = yO
      }
      apply(OO) {
        if (this.length != OO.length) throw new RangeError("Applying change set to a document with the wrong length");
        return TO(this, ((yO, EO, kO, LO, zO) => OO = OO.replace(kO, kO + (EO - yO), zO)), !1), OO
      }
      mapDesc(OO) {
        return uO(this, OO, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(OO) {
        let yO = this.sections.slice(),
          EO = [];
        for (let kO = 0, LO = 0; kO < yO.length; kO += 2) {
          let zO = yO[kO],
            nO = yO[kO + 1];
          if (nO >= 0) {
            yO[kO] = nO, yO[kO + 1] = zO;
            let dO = kO >> 1;
            for (; EO.length < dO;) EO.push(wO.empty);
            EO.push(zO ? OO.slice(LO, LO + zO) : wO.empty)
          }
          LO += zO
        }
        return new oO(yO, EO)
      }
      compose(OO) {
        return this.empty ? OO : OO.empty ? this : qO(this, OO, !0)
      }
      map(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return OO.empty ? this : uO(this, OO, yO, !0)
      }
      iterChanges(OO) {
        TO(this, OO, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return sO.create(this.sections)
      }
      filter(OO) {
        let yO = [],
          EO = [],
          kO = [],
          LO = new xO(this);
        OO: for (let zO = 0, nO = 0;;) {
          let dO = zO == OO.length ? 1e9 : OO[zO++];
          for (; nO < dO || nO == dO && 0 == LO.len;) {
            if (LO.done) break OO;
            let OO = Math.min(LO.len, dO - nO);
            iO(kO, OO, -1);
            let zO = -1 == LO.ins ? -1 : 0 == LO.off ? LO.ins : 0;
            iO(yO, OO, zO), zO > 0 && lO(EO, yO, LO.text), LO.forward(OO), nO += OO
          }
          let BO = OO[zO++];
          for (; nO < BO;) {
            if (LO.done) break OO;
            let OO = Math.min(LO.len, BO - nO);
            iO(yO, OO, -1), iO(kO, OO, -1 == LO.ins ? -1 : 0 == LO.off ? LO.ins : 0), LO.forward(OO), nO += OO
          }
        }
        return {
          changes: new oO(yO, EO),
          filtered: sO.create(kO)
        }
      }
      toJSON() {
        let OO = [];
        for (let yO = 0; yO < this.sections.length; yO += 2) {
          let EO = this.sections[yO],
            kO = this.sections[yO + 1];
          kO < 0 ? OO.push(EO) : 0 == kO ? OO.push([EO]) : OO.push([EO].concat(this.inserted[yO >> 1].toJSON()))
        }
        return OO
      }
      static of (OO, yO, EO) {
        let kO = [],
          LO = [],
          zO = 0,
          nO = null;

        function dO() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !kO.length) return;
          zO < yO && iO(kO, yO - zO, -1);
          let OO = new oO(kO, LO);
          nO = nO ? nO.compose(OO.map(nO)) : OO, kO = [], LO = [], zO = 0
        }
        return function OO(BO) {
          if (Array.isArray(BO))
            for (let yO of BO) OO(yO);
          else if (BO instanceof oO) {
            if (BO.length != yO) throw new RangeError(`Mismatched change set length (got ${BO.length}, expected ${yO})`);
            dO(), nO = nO ? nO.compose(BO.map(nO)) : BO
          } else {
            let {
              from: OO,
              to: nO = OO,
              insert: HO
            } = BO;
            if (OO > nO || OO < 0 || nO > yO) throw new RangeError(`Invalid change range ${OO} to ${nO} (in doc of length ${yO})`);
            let QO = HO ? "string" == typeof HO ? wO.of(HO.split(EO || mO)) : HO : wO.empty,
              hO = QO.length;
            if (OO == nO && 0 == hO) return;
            OO < zO && dO(), OO > zO && iO(kO, OO - zO, -1), iO(kO, nO - OO, hO), lO(LO, kO, QO), zO = nO
          }
        }(OO), dO(!nO), nO
      }
      static empty(OO) {
        return new oO(OO ? [OO, -1] : [], [])
      }
      static fromJSON(OO) {
        if (!Array.isArray(OO)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let yO = [],
          EO = [];
        for (let kO = 0; kO < OO.length; kO++) {
          let LO = OO[kO];
          if ("number" == typeof LO) yO.push(LO, -1);
          else {
            if (!Array.isArray(LO) || "number" != typeof LO[0] || LO.some(((OO, yO) => yO && "string" != typeof OO))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == LO.length) yO.push(LO[0], 0);
            else {
              for (; EO.length < kO;) EO.push(wO.empty);
              EO[kO] = wO.of(LO.slice(1)), yO.push(LO[0], EO[kO].length)
            }
          }
        }
        return new oO(yO, EO)
      }
      static createSet(OO, yO) {
        return new oO(OO, yO)
      }
    }

    function iO(OO, yO, EO) {
      let kO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == yO && EO <= 0) return;
      let LO = OO.length - 2;
      LO >= 0 && EO <= 0 && EO == OO[LO + 1] ? OO[LO] += yO : LO >= 0 && 0 == yO && 0 == OO[LO] ? OO[LO + 1] += EO : kO ? (OO[LO] += yO, OO[LO + 1] += EO) : OO.push(yO, EO)
    }

    function lO(OO, yO, EO) {
      if (0 == EO.length) return;
      let kO = yO.length - 2 >> 1;
      if (kO < OO.length) OO[OO.length - 1] = OO[OO.length - 1].append(EO);
      else {
        for (; OO.length < kO;) OO.push(wO.empty);
        OO.push(EO)
      }
    }

    function TO(OO, yO, EO) {
      let kO = OO.inserted;
      for (let LO = 0, zO = 0, nO = 0; nO < OO.sections.length;) {
        let dO = OO.sections[nO++],
          BO = OO.sections[nO++];
        if (BO < 0) LO += dO, zO += dO;
        else {
          let HO = LO,
            QO = zO,
            hO = wO.empty;
          for (; HO += dO, QO += BO, BO && kO && (hO = hO.append(kO[nO - 2 >> 1])), !(EO || nO == OO.sections.length || OO.sections[nO + 1] < 0);) dO = OO.sections[nO++], BO = OO.sections[nO++];
          yO(LO, HO, zO, QO, hO), LO = HO, zO = QO
        }
      }
    }

    function uO(OO, yO, EO) {
      let kO = [],
        LO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        zO = new xO(OO),
        nO = new xO(yO),
        dO = 0;
      for (let BO = -1;;) {
        if (++dO > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (zO.done && nO.len || nO.done && zO.len) throw new Error("Mismatched change set lengths");
        if (-1 == zO.ins && -1 == nO.ins) {
          let OO = Math.min(zO.len, nO.len);
          iO(kO, OO, -1), zO.forward(OO), nO.forward(OO)
        } else if (nO.ins >= 0 && (zO.ins < 0 || BO == zO.i || 0 == zO.off && (nO.len < zO.len || nO.len == zO.len && !EO))) {
          let OO = nO.len;
          for (iO(kO, nO.ins, -1); OO;) {
            if (++dO > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let yO = Math.min(zO.len, OO);
            zO.ins >= 0 && BO < zO.i && zO.len <= yO && (iO(kO, 0, zO.ins), LO && lO(LO, kO, zO.text), BO = zO.i), zO.forward(yO), OO -= yO
          }
          nO.next()
        } else {
          if (!(zO.ins >= 0)) {
            if (zO.done && nO.done) return LO ? oO.createSet(kO, LO) : sO.create(kO);
            throw new Error("Mismatched change set lengths")
          } {
            let OO = 0,
              yO = zO.len;
            for (; yO;) {
              if (++dO > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == nO.ins) {
                let EO = Math.min(yO, nO.len);
                OO += EO, yO -= EO, nO.forward(EO)
              } else {
                if (!(0 == nO.ins && nO.len < yO)) break;
                yO -= nO.len, nO.next()
              }
            }
            iO(kO, OO, BO < zO.i ? zO.ins : 0), LO && BO < zO.i && lO(LO, kO, zO.text), BO = zO.i, zO.forward(zO.len - yO)
          }
        }
      }
    }

    function qO(OO, yO) {
      let EO = [],
        kO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        LO = new xO(OO),
        zO = new xO(yO),
        nO = 0;
      for (let dO = !1;;) {
        if (++nO > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (LO.done && zO.done) return kO ? oO.createSet(EO, kO) : sO.create(EO);
        if (0 == LO.ins) iO(EO, LO.len, 0, dO), LO.next();
        else if (0 != zO.len || zO.done) {
          if (LO.done || zO.done) throw new Error("Mismatched change set lengths");
          {
            let OO = Math.min(LO.len2, zO.len),
              yO = EO.length;
            if (-1 == LO.ins) {
              let yO = -1 == zO.ins ? -1 : zO.off ? 0 : zO.ins;
              iO(EO, OO, yO, dO), kO && yO && lO(kO, EO, zO.text)
            } else - 1 == zO.ins ? (iO(EO, LO.off ? 0 : LO.len, OO, dO), kO && lO(kO, EO, LO.textBit(OO))) : (iO(EO, LO.off ? 0 : LO.len, zO.off ? 0 : zO.ins, dO), kO && !zO.off && lO(kO, EO, zO.text));
            dO = (LO.ins > OO || zO.ins >= 0 && zO.len > OO) && (dO || EO.length > yO), LO.forward2(OO), zO.forward(OO)
          }
        } else iO(EO, 0, zO.ins, dO), kO && lO(kO, EO, zO.text), zO.next()
      }
    }
    class xO {
      constructor(OO) {
        this.set = OO, this.i = 0, this.next()
      }
      next() {
        let {
          sections: OO
        } = this.set;
        this.i < OO.length ? (this.len = OO[this.i++], this.ins = OO[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
      }
      get done() {
        return -2 == this.ins
      }
      get len2() {
        return this.ins < 0 ? this.len : this.ins
      }
      get text() {
        let {
          inserted: OO
        } = this.set, yO = this.i - 2 >> 1;
        return yO >= OO.length ? wO.empty : OO[yO]
      }
      textBit(OO) {
        let {
          inserted: yO
        } = this.set, EO = this.i - 2 >> 1;
        return EO >= yO.length && !OO ? wO.empty : yO[EO].slice(this.off, null == OO ? void 0 : this.off + OO)
      }
      forward(OO) {
        OO == this.len ? this.next() : (this.len -= OO, this.off += OO)
      }
      forward2(OO) {
        -1 == this.ins ? this.forward(OO) : OO == this.ins ? this.next() : (this.ins -= OO, this.off += OO)
      }
    }
    class NO {
      constructor(OO, yO, EO) {
        this.from = OO, this.to = yO, this.flags = EO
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
        let OO = 7 & this.flags;
        return 7 == OO ? null : OO
      }
      get goalColumn() {
        let OO = this.flags >> 6;
        return 16777215 == OO ? void 0 : OO
      }
      map(OO) {
        let yO, EO, kO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? yO = EO = OO.mapPos(this.from, kO) : (yO = OO.mapPos(this.from, 1), EO = OO.mapPos(this.to, -1)), yO == this.from && EO == this.to ? this : new NO(yO, EO, this.flags)
      }
      extend(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO,
          EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (OO <= this.anchor && yO >= this.anchor) return IO.range(OO, yO, void 0, void 0, EO);
        let kO = Math.abs(OO - this.anchor) > Math.abs(yO - this.anchor) ? OO : yO;
        return IO.range(this.anchor, kO, void 0, void 0, EO)
      }
      eq(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == OO.anchor && this.head == OO.head && this.goalColumn == OO.goalColumn && (!yO || !this.empty || this.assoc == OO.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(OO) {
        if (!OO || "number" != typeof OO.anchor || "number" != typeof OO.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return IO.range(OO.anchor, OO.head)
      }
      static create(OO, yO, EO) {
        return new NO(OO, yO, EO)
      }
    }
    class IO {
      constructor(OO, yO) {
        this.zV = OO, this.mainIndex = yO
      }
      map(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return OO.empty ? this : IO.create(this.zV.map((EO => EO.map(OO, yO))), this.mainIndex)
      }
      eq(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.zV.length != OO.zV.length || this.mainIndex != OO.mainIndex) return !1;
        for (let EO = 0; EO < this.zV.length; EO++)
          if (!this.zV[EO].eq(OO.zV[EO], yO)) return !1;
        return !0
      }
      get main() {
        return this.zV[this.mainIndex]
      }
      asSingle() {
        return 1 == this.zV.length ? this : new IO([this.main], 0)
      }
      addRange(OO) {
        let yO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return IO.create([OO].concat(this.zV), yO ? 0 : this.mainIndex + 1)
      }
      replaceRange(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          EO = this.zV.slice();
        return EO[yO] = OO, IO.create(EO, this.mainIndex)
      }
      toJSON() {
        return {
          zV: this.zV.map((OO => OO.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(OO) {
        if (!OO || !Array.isArray(OO.zV) || "number" != typeof OO.main || OO.main >= OO.zV.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new IO(OO.zV.map((OO => NO.fromJSON(OO))), OO.main)
      }
      static single(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO;
        return new IO([IO.range(OO, yO)], 0)
      }
      static create(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == OO.length) throw new RangeError("A selection needs at least one range");
        for (let EO = 0, kO = 0; kO < OO.length; kO++) {
          let LO = OO[kO];
          if (LO.empty ? LO.from <= EO : LO.from < EO) return IO.normalized(OO.slice(), yO);
          EO = LO.to
        }
        return new IO(OO, yO)
      }
      static cursor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          EO = arguments.length > 2 ? arguments[2] : void 0,
          kO = arguments.length > 3 ? arguments[3] : void 0;
        return NO.create(OO, OO, (0 == yO ? 0 : yO < 0 ? 8 : 16) | (null == EO ? 7 : Math.min(6, EO)) | (null !== kO && void 0 !== kO ? kO : 16777215) << 6)
      }
      static range(OO, yO, EO, kO, LO) {
        let zO = (null !== EO && void 0 !== EO ? EO : 16777215) << 6 | (null == kO ? 7 : Math.min(6, kO));
        return LO || OO == yO || (LO = yO < OO ? 1 : -1), yO < OO ? NO.create(yO, OO, 48 | zO) : NO.create(OO, yO, (LO ? LO < 0 ? 8 : 16 : 0) | zO)
      }
      static normalized(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          EO = OO[yO];
        OO.sort(((OO, yO) => OO.from - yO.from)), yO = OO.indexOf(EO);
        for (let kO = 1; kO < OO.length; kO++) {
          let EO = OO[kO],
            LO = OO[kO - 1];
          if (EO.empty ? EO.from <= LO.to : EO.from < LO.to) {
            let zO = LO.from,
              nO = Math.max(EO.to, LO.to);
            kO <= yO && yO--, OO.splice(--kO, 2, EO.anchor > EO.head ? IO.range(nO, zO) : IO.range(zO, nO))
          }
        }
        return new IO(OO, yO)
      }
    }

    function YO(OO, yO) {
      for (let EO of OO.zV)
        if (EO.to > yO) throw new RangeError("Selection points outside of document")
    }
    let XO = 0;
    class aO {
      constructor(OO, yO, EO, kO, LO) {
        this.combine = OO, this.compareInput = yO, this.compare = EO, this.isStatic = kO, this.id = XO++, this.default = OO([]), this.extensions = "function" == typeof LO ? LO(this) : LO
      }
      get reader() {
        return this
      }
      static define() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new aO(OO.combine || (OO => OO), OO.compareInput || ((OO, yO) => OO === yO), OO.compare || (OO.combine ? (OO, yO) => OO === yO : CO), !!OO.static, OO.enables)
      }
      of(OO) {
        return new PO([], this, 0, OO)
      }
      compute(OO, yO) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new PO(OO, this, 1, yO)
      }
      computeN(OO, yO) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new PO(OO, this, 2, yO)
      }
      from(OO, yO) {
        return yO || (yO = OO => OO), this.compute([OO], (EO => yO(EO.field(OO))))
      }
    }

    function CO(OO, yO) {
      return OO == yO || OO.length == yO.length && OO.every(((OO, EO) => OO === yO[EO]))
    }
    class PO {
      constructor(OO, yO, EO, kO) {
        this.dependencies = OO, this.facet = yO, this.type = EO, this.value = kO, this.id = XO++
      }
      dynamicSlot(OO) {
        var yO;
        let EO = this.value,
          kO = this.facet.compareInput,
          LO = this.id,
          zO = OO[LO] >> 1,
          nO = 2 == this.type,
          dO = !1,
          BO = !1,
          HO = [];
        for (let QO of this.dependencies) "doc" == QO ? dO = !0 : "selection" == QO ? BO = !0 : 0 == (1 & (null !== (yO = OO[QO.id]) && void 0 !== yO ? yO : 1)) && HO.push(OO[QO.id]);
        return {
          create: OO => (OO.values[zO] = EO(OO), 1),
          update(OO, yO) {
            if (dO && yO.docChanged || BO && (yO.docChanged || yO.selection) || WO(OO, HO)) {
              let yO = EO(OO);
              if (nO ? !rO(yO, OO.values[zO], kO) : !kO(yO, OO.values[zO])) return OO.values[zO] = yO, 1
            }
            return 0
          },
          reconfigure: (OO, yO) => {
            let dO, BO = yO.config.address[LO];
            if (null != BO) {
              let LO = Qy(yO, BO);
              if (this.dependencies.every((EO => EO instanceof aO ? yO.facet(EO) === OO.facet(EO) : !(EO instanceof SO) || yO.field(EO, !1) == OO.field(EO, !1))) || (nO ? rO(dO = EO(OO), LO, kO) : kO(dO = EO(OO), LO))) return OO.values[zO] = LO, 0
            } else dO = EO(OO);
            return OO.values[zO] = dO, 1
          }
        }
      }
    }

    function rO(OO, yO, EO) {
      if (OO.length != yO.length) return !1;
      for (let kO = 0; kO < OO.length; kO++)
        if (!EO(OO[kO], yO[kO])) return !1;
      return !0
    }

    function WO(OO, yO) {
      let EO = !1;
      for (let kO of yO) 1 & Hy(OO, kO) && (EO = !0);
      return EO
    }

    function AO(OO, yO, EO) {
      let kO = EO.map((yO => OO[yO.id])),
        LO = EO.map((OO => OO.type)),
        zO = kO.filter((OO => !(1 & OO))),
        nO = OO[yO.id] >> 1;

      function dO(OO) {
        let EO = [];
        for (let yO = 0; yO < kO.length; yO++) {
          let zO = Qy(OO, kO[yO]);
          if (2 == LO[yO])
            for (let OO of zO) EO.push(OO);
          else EO.push(zO)
        }
        return yO.combine(EO)
      }
      return {
        create(OO) {
          for (let yO of kO) Hy(OO, yO);
          return OO.values[nO] = dO(OO), 1
        },
        update(OO, EO) {
          if (!WO(OO, zO)) return 0;
          let kO = dO(OO);
          return yO.compare(kO, OO.values[nO]) ? 0 : (OO.values[nO] = kO, 1)
        },
        reconfigure(OO, LO) {
          let zO = WO(OO, kO),
            BO = LO.config.facets[yO.id],
            HO = LO.facet(yO);
          if (BO && !zO && CO(EO, BO)) return OO.values[nO] = HO, 0;
          let QO = dO(OO);
          return yO.compare(QO, HO) ? (OO.values[nO] = HO, 0) : (OO.values[nO] = QO, 1)
        }
      }
    }
    const eO = aO.define({
      static: !0
    });
    class SO {
      constructor(OO, yO, EO, kO, LO) {
        this.id = OO, this.createF = yO, this.updateF = EO, this.compareF = kO, this.spec = LO, this.provides = void 0
      }
      static define(OO) {
        let yO = new SO(XO++, OO.create, OO.update, OO.compare || ((OO, yO) => OO === yO), OO);
        return OO.provide && (yO.provides = OO.provide(yO)), yO
      }
      create(OO) {
        let yO = OO.facet(eO).find((OO => OO.field == this));
        return ((null === yO || void 0 === yO ? void 0 : yO.create) || this.createF)(OO)
      }
      slot(OO) {
        let yO = OO[this.id] >> 1;
        return {
          create: OO => (OO.values[yO] = this.create(OO), 1),
          update: (OO, EO) => {
            let kO = OO.values[yO],
              LO = this.updateF(kO, EO);
            return this.compareF(kO, LO) ? 0 : (OO.values[yO] = LO, 1)
          },
          reconfigure: (OO, EO) => {
            let kO, LO = OO.facet(eO),
              zO = EO.facet(eO);
            return (kO = LO.find((OO => OO.field == this))) && kO != zO.find((OO => OO.field == this)) ? (OO.values[yO] = kO.create(OO), 1) : null != EO.config.address[this.id] ? (OO.values[yO] = EO.field(this), 0) : (OO.values[yO] = this.create(OO), 1)
          }
        }
      }
      init(OO) {
        return [this, eO.of({
          field: this,
          create: OO
        })]
      }
      get extension() {
        return this
      }
    }
    const MO = 4,
      Oy = 3,
      yy = 2,
      Ey = 1;

    function ky(OO) {
      return yO => new zy(yO, OO)
    }
    const Ly = {
      highest: ky(0),
      high: ky(Ey),
      default: ky(yy),
      low: ky(Oy),
      lowest: ky(MO)
    };
    class zy {
      constructor(OO, yO) {
        this.inner = OO, this.prec = yO
      }
    }
    class ny {
      of(OO) {
        return new dy(this, OO)
      }
      reconfigure(OO) {
        return ny.reconfigure.of({
          compartment: this,
          extension: OO
        })
      }
      get(OO) {
        return OO.config.compartments.get(this)
      }
    }
    class dy {
      constructor(OO, yO) {
        this.compartment = OO, this.inner = yO
      }
    }
    class By {
      constructor(OO, yO, EO, kO, LO, zO) {
        for (this.base = OO, this.compartments = yO, this.dynamicSlots = EO, this.address = kO, this.staticValues = LO, this.facets = zO, this.statusTemplate = []; this.statusTemplate.length < EO.length;) this.statusTemplate.push(0)
      }
      staticFacet(OO) {
        let yO = this.address[OO.id];
        return null == yO ? OO.default : this.staticValues[yO >> 1]
      }
      static resolve(OO, yO, EO) {
        let kO = [],
          LO = Object.create(null),
          zO = new Map;
        for (let hO of function(OO, yO, EO) {
            let kO = [
                [],
                [],
                [],
                [],
                []
              ],
              LO = new Map;

            function zO(OO, nO) {
              let dO = LO.get(OO);
              if (null != dO) {
                if (dO <= nO) return;
                let yO = kO[dO].indexOf(OO);
                yO > -1 && kO[dO].splice(yO, 1), OO instanceof dy && EO.delete(OO.compartment)
              }
              if (LO.set(OO, nO), Array.isArray(OO))
                for (let yO of OO) zO(yO, nO);
              else if (OO instanceof dy) {
                if (EO.has(OO.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let kO = yO.get(OO.compartment) || OO.inner;
                EO.set(OO.compartment, kO), zO(kO, nO)
              } else if (OO instanceof zy) zO(OO.inner, OO.prec);
              else if (OO instanceof SO) kO[nO].push(OO), OO.provides && zO(OO.provides, nO);
              else if (OO instanceof PO) kO[nO].push(OO), OO.facet.extensions && zO(OO.facet.extensions, yy);
              else {
                let yO = OO.extension;
                if (!yO) throw new Error(`Unrecognized extension value in extension set (${OO}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                zO(yO, nO)
              }
            }
            return zO(OO, yy), kO.reduce(((OO, yO) => OO.concat(yO)))
          }(OO, yO, zO)) hO instanceof SO ? kO.push(hO) : (LO[hO.facet.id] || (LO[hO.facet.id] = [])).push(hO);
        let nO = Object.create(null),
          dO = [],
          BO = [];
        for (let hO of kO) nO[hO.id] = BO.length << 1, BO.push((OO => hO.slot(OO)));
        let HO = null === EO || void 0 === EO ? void 0 : EO.config.facets;
        for (let hO in LO) {
          let OO = LO[hO],
            yO = OO[0].facet,
            kO = HO && HO[hO] || [];
          if (OO.every((OO => 0 == OO.type)))
            if (nO[yO.id] = dO.length << 1 | 1, CO(kO, OO)) dO.push(EO.facet(yO));
            else {
              let kO = yO.combine(OO.map((OO => OO.value)));
              dO.push(EO && yO.compare(kO, EO.facet(yO)) ? EO.facet(yO) : kO)
            }
          else {
            for (let yO of OO) 0 == yO.type ? (nO[yO.id] = dO.length << 1 | 1, dO.push(yO.value)) : (nO[yO.id] = BO.length << 1, BO.push((OO => yO.dynamicSlot(OO))));
            nO[yO.id] = BO.length << 1, BO.push((EO => AO(EO, yO, OO)))
          }
        }
        let QO = BO.map((OO => OO(nO)));
        return new By(OO, zO, QO, nO, dO, LO)
      }
    }

    function Hy(OO, yO) {
      if (1 & yO) return 2;
      let EO = yO >> 1,
        kO = OO.status[EO];
      if (4 == kO) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & kO) return kO;
      OO.status[EO] = 4;
      let LO = OO.computeSlot(OO, OO.config.dynamicSlots[EO]);
      return OO.status[EO] = 2 | LO
    }

    function Qy(OO, yO) {
      return 1 & yO ? OO.config.staticValues[yO >> 1] : OO.values[yO >> 1]
    }
    const hy = aO.define(),
      Vy = aO.define({
        combine: OO => OO.some((OO => OO)),
        static: !0
      }),
      ty = aO.define({
        combine: OO => OO.length ? OO[0] : void 0,
        static: !0
      }),
      gy = aO.define(),
      wy = aO.define(),
      by = aO.define(),
      Dy = aO.define({
        combine: OO => !!OO.length && OO[0]
      });
    class Uy {
      constructor(OO, yO) {
        this.type = OO, this.value = yO
      }
      static define() {
        return new Ry
      }
    }
    class Ry {
      of(OO) {
        return new Uy(this, OO)
      }
    }
    class Ky {
      constructor(OO) {
        this.map = OO
      }
      of(OO) {
        return new cy(this, OO)
      }
    }
    class cy {
      constructor(OO, yO) {
        this.type = OO, this.value = yO
      }
      map(OO) {
        let yO = this.type.map(this.value, OO);
        return void 0 === yO ? void 0 : yO == this.value ? this : new cy(this.type, yO)
      }
      is(OO) {
        return this.type == OO
      }
      static define() {
        return new Ky((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (OO => OO))
      }
      static mapEffects(OO, yO) {
        if (!OO.length) return OO;
        let EO = [];
        for (let kO of OO) {
          let OO = kO.map(yO);
          OO && EO.push(OO)
        }
        return EO
      }
    }
    cy.reconfigure = cy.define(), cy.appendConfig = cy.define();
    class Fy {
      constructor(OO, yO, EO, kO, LO, zO) {
        this.startState = OO, this.changes = yO, this.selection = EO, this.effects = kO, this.annotations = LO, this.scrollIntoView = zO, this._doc = null, this._state = null, EO && YO(EO, yO.newLength), LO.some((OO => OO.type == Fy.time)) || (this.annotations = LO.concat(Fy.time.of(Date.now())))
      }
      static create(OO, yO, EO, kO, LO, zO) {
        return new Fy(OO, yO, EO, kO, LO, zO)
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
      annotation(OO) {
        for (let yO of this.annotations)
          if (yO.type == OO) return yO.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(OO) {
        let yO = this.annotation(Fy.userEvent);
        return !(!yO || !(yO == OO || yO.length > OO.length && yO.slice(0, OO.length) == OO && "." == yO[OO.length]))
      }
    }

    function fy(OO, yO) {
      let EO = [];
      for (let kO = 0, LO = 0;;) {
        let zO, nO;
        if (kO < OO.length && (LO == yO.length || yO[LO] >= OO[kO])) zO = OO[kO++], nO = OO[kO++];
        else {
          if (!(LO < yO.length)) return EO;
          zO = yO[LO++], nO = yO[LO++]
        }!EO.length || EO[EO.length - 1] < zO ? EO.push(zO, nO) : EO[EO.length - 1] < nO && (EO[EO.length - 1] = nO)
      }
    }

    function Gy(OO, yO, EO) {
      var kO;
      let LO, zO, nO;
      return EO ? (LO = yO.changes, zO = oO.empty(yO.changes.length), nO = OO.changes.compose(yO.changes)) : (LO = yO.changes.map(OO.changes), zO = OO.changes.mapDesc(yO.changes, !0), nO = OO.changes.compose(LO)), {
        changes: nO,
        selection: yO.selection ? yO.selection.map(zO) : null === (kO = OO.selection) || void 0 === kO ? void 0 : kO.map(LO),
        effects: cy.mapEffects(OO.effects, LO).concat(cy.mapEffects(yO.effects, zO)),
        annotations: OO.annotations.length ? OO.annotations.concat(yO.annotations) : yO.annotations,
        scrollIntoView: OO.scrollIntoView || yO.scrollIntoView
      }
    }

    function Zy(OO, yO, EO) {
      let kO = yO.selection,
        LO = py(yO.annotations);
      return yO.userEvent && (LO = LO.concat(Fy.userEvent.of(yO.userEvent))), {
        changes: yO.changes instanceof oO ? yO.changes : oO.of(yO.changes || [], EO, OO.facet(ty)),
        selection: kO && (kO instanceof IO ? kO : IO.single(kO.anchor, kO.head)),
        effects: py(yO.effects),
        annotations: LO,
        scrollIntoView: !!yO.scrollIntoView
      }
    }

    function vy(OO, yO, EO) {
      let kO = Zy(OO, yO.length ? yO[0] : {}, OO.doc.length);
      yO.length && !1 === yO[0].filter && (EO = !1);
      for (let zO = 1; zO < yO.length; zO++) {
        !1 === yO[zO].filter && (EO = !1);
        let LO = !!yO[zO].sequential;
        kO = Gy(kO, Zy(OO, yO[zO], LO ? kO.changes.newLength : OO.doc.length), LO)
      }
      let LO = Fy.create(OO, kO.changes, kO.selection, kO.effects, kO.annotations, kO.scrollIntoView);
      return function(OO) {
        let yO = OO.startState,
          EO = yO.facet(by),
          kO = OO;
        for (let LO = EO.length - 1; LO >= 0; LO--) {
          let zO = EO[LO](OO);
          zO && Object.keys(zO).length && (kO = Gy(kO, Zy(yO, zO, OO.changes.newLength), !0))
        }
        return kO == OO ? OO : Fy.create(yO, OO.changes, OO.selection, kO.effects, kO.annotations, kO.scrollIntoView)
      }(EO ? function(OO) {
        let yO = OO.startState,
          EO = !0;
        for (let LO of yO.facet(gy)) {
          let yO = LO(OO);
          if (!1 === yO) {
            EO = !1;
            break
          }
          Array.isArray(yO) && (EO = !0 === EO ? yO : fy(EO, yO))
        }
        if (!0 !== EO) {
          let kO, LO;
          if (!1 === EO) LO = OO.changes.invertedDesc, kO = oO.empty(yO.doc.length);
          else {
            let yO = OO.changes.filter(EO);
            kO = yO.changes, LO = yO.filtered.mapDesc(yO.changes).invertedDesc
          }
          OO = Fy.create(yO, kO, OO.selection && OO.selection.map(LO), cy.mapEffects(OO.effects, LO), OO.annotations, OO.scrollIntoView)
        }
        let kO = yO.facet(wy);
        for (let LO = kO.length - 1; LO >= 0; LO--) {
          let EO = kO[LO](OO);
          OO = EO instanceof Fy ? EO : Array.isArray(EO) && 1 == EO.length && EO[0] instanceof Fy ? EO[0] : vy(yO, py(EO), !1)
        }
        return OO
      }(LO) : LO)
    }
    Fy.time = Uy.define(), Fy.userEvent = Uy.define(), Fy.addToHistory = Uy.define(), Fy.remote = Uy.define();
    const Jy = [];

    function py(OO) {
      return null == OO ? Jy : Array.isArray(OO) ? OO : [OO]
    }
    var my = function(OO) {
      return OO[OO.Word = 0] = "Word", OO[OO.Space = 1] = "Space", OO[OO.Other = 2] = "Other", OO
    }(my || (my = {}));
    const jy = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let sy;
    try {
      sy = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (EE) {}

    function oy(OO) {
      return yO => {
        if (!/\S/.test(yO)) return my.Space;
        if (function(OO) {
            if (sy) return sy.test(OO);
            for (let yO = 0; yO < OO.length; yO++) {
              let EO = OO[yO];
              if (/\w/.test(EO) || EO > "\x80" && (EO.toUpperCase() != EO.toLowerCase() || jy.test(EO))) return !0
            }
            return !1
          }(yO)) return my.Word;
        for (let EO = 0; EO < OO.length; EO++)
          if (yO.indexOf(OO[EO]) > -1) return my.Word;
        return my.Other
      }
    }
    class iy {
      constructor(OO, yO, EO, kO, LO, zO) {
        this.config = OO, this.doc = yO, this.selection = EO, this.values = kO, this.status = OO.statusTemplate.slice(), this.computeSlot = LO, zO && (zO._state = this);
        for (let nO = 0; nO < this.config.dynamicSlots.length; nO++) Hy(this, nO << 1);
        this.computeSlot = null
      }
      field(OO) {
        let yO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          EO = this.config.address[OO.id];
        if (null != EO) return Hy(this, EO), Qy(this, EO);
        if (yO) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var OO = arguments.length, yO = new Array(OO), EO = 0; EO < OO; EO++) yO[EO] = arguments[EO];
        return vy(this, yO, !0)
      }
      applyTransaction(OO) {
        let yO, EO = this.config,
          {
            base: kO,
            compartments: LO
          } = EO;
        for (let nO of OO.effects) nO.is(ny.reconfigure) ? (EO && (LO = new Map, EO.compartments.forEach(((OO, yO) => LO.set(yO, OO))), EO = null), LO.set(nO.value.compartment, nO.value.extension)) : nO.is(cy.reconfigure) ? (EO = null, kO = nO.value) : nO.is(cy.appendConfig) && (EO = null, kO = py(kO).concat(nO.value));
        if (EO) yO = OO.startState.values.slice();
        else {
          EO = By.resolve(kO, LO, this), yO = new iy(EO, this.doc, this.selection, EO.dynamicSlots.map((() => null)), ((OO, yO) => yO.reconfigure(OO, this)), null).values
        }
        let zO = OO.startState.facet(Vy) ? OO.newSelection : OO.newSelection.asSingle();
        new iy(EO, OO.newDoc, zO, yO, ((yO, EO) => EO.update(yO, OO)), OO)
      }
      replaceSelection(OO) {
        return "string" == typeof OO && (OO = this.toText(OO)), this.changeByRange((yO => ({
          changes: {
            from: yO.from,
            to: yO.to,
            insert: OO
          },
          range: IO.cursor(yO.from + OO.length)
        })))
      }
      changeByRange(OO) {
        let yO = this.selection,
          EO = OO(yO.zV[0]),
          kO = this.changes(EO.changes),
          LO = [EO.range],
          zO = py(EO.effects);
        for (let nO = 1; nO < yO.zV.length; nO++) {
          let EO = OO(yO.zV[nO]),
            dO = this.changes(EO.changes),
            BO = dO.map(kO);
          for (let OO = 0; OO < nO; OO++) LO[OO] = LO[OO].map(BO);
          let HO = kO.mapDesc(dO, !0);
          LO.push(EO.range.map(HO)), kO = kO.compose(BO), zO = cy.mapEffects(zO, BO).concat(cy.mapEffects(py(EO.effects), HO))
        }
        return {
          changes: kO,
          selection: IO.create(LO, yO.mainIndex),
          effects: zO
        }
      }
      changes() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return OO instanceof oO ? OO : oO.of(OO, this.doc.length, this.facet(iy.lineSeparator))
      }
      toText(OO) {
        return wO.of(OO.split(this.facet(iy.lineSeparator) || mO))
      }
      sliceDoc() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(OO, yO, this.lineBreak)
      }
      facet(OO) {
        let yO = this.config.address[OO.id];
        return null == yO ? OO.default : (Hy(this, yO), Qy(this, yO))
      }
      toJSON(OO) {
        let yO = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (OO)
          for (let EO in OO) {
            let kO = OO[EO];
            kO instanceof SO && null != this.config.address[kO.id] && (yO[EO] = kO.spec.toJSON(this.field(OO[EO]), this))
          }
        return yO
      }
      static fromJSON(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          EO = arguments.length > 2 ? arguments[2] : void 0;
        if (!OO || "string" != typeof OO.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let kO = [];
        if (EO)
          for (let LO in EO)
            if (Object.prototype.hasOwnProperty.call(OO, LO)) {
              let yO = EO[LO],
                zO = OO[LO];
              kO.push(yO.init((OO => yO.spec.fromJSON(zO, OO))))
            } return iy.create({
          doc: OO.doc,
          selection: IO.fromJSON(OO.selection),
          extensions: yO.extensions ? kO.concat([yO.extensions]) : kO
        })
      }
      static create() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          yO = By.resolve(OO.extensions || [], new Map),
          EO = OO.doc instanceof wO ? OO.doc : wO.of((OO.doc || "").split(yO.staticFacet(iy.lineSeparator) || mO)),
          kO = OO.selection ? OO.selection instanceof IO ? OO.selection : IO.single(OO.selection.anchor, OO.selection.head) : IO.single(0);
        return YO(kO, EO.length), yO.staticFacet(Vy) || (kO = kO.asSingle()), new iy(yO, EO, kO, yO.dynamicSlots.map((() => null)), ((OO, yO) => yO.create(OO)), null)
      }
      get tabSize() {
        return this.facet(iy.tabSize)
      }
      get lineBreak() {
        return this.facet(iy.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(Dy)
      }
      phrase(OO) {
        for (var yO = arguments.length, EO = new Array(yO > 1 ? yO - 1 : 0), kO = 1; kO < yO; kO++) EO[kO - 1] = arguments[kO];
        for (let LO of this.facet(iy.phrases))
          if (Object.prototype.hasOwnProperty.call(LO, OO)) {
            OO = LO[OO];
            break
          } return EO.length && (OO = OO.replace(/\$(\$|\d*)/g, ((OO, yO) => {
          if ("$" == yO) return "$";
          let kO = +(yO || 1);
          return !kO || kO > EO.length ? OO : EO[kO - 1]
        }))), OO
      }
      languageDataAt(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          kO = [];
        for (let LO of this.facet(hy))
          for (let zO of LO(this, yO, EO)) Object.prototype.hasOwnProperty.call(zO, OO) && kO.push(zO[OO]);
        return kO
      }
      charCategorizer(OO) {
        let yO = this.languageDataAt("wordChars", OO);
        return oy(yO.length ? yO[0] : "")
      }
      wordAt(OO) {
        let {
          text: yO,
          from: EO,
          length: kO
        } = this.doc.lineAt(OO), LO = this.charCategorizer(OO), zO = OO - EO, nO = OO - EO;
        for (; zO > 0;) {
          let OO = ZO(yO, zO, !1);
          if (LO(yO.slice(OO, zO)) != my.Word) break;
          zO = OO
        }
        for (; nO < kO;) {
          let OO = ZO(yO, nO);
          if (LO(yO.slice(nO, OO)) != my.Word) break;
          nO = OO
        }
        return zO == nO ? null : IO.range(zO + EO, nO + EO)
      }
    }

    function ly(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        kO = {};
      for (let LO of OO)
        for (let OO of Object.keys(LO)) {
          let yO = LO[OO],
            zO = kO[OO];
          if (void 0 === zO) kO[OO] = yO;
          else if (zO === yO || void 0 === yO);
          else {
            if (!Object.hasOwnProperty.call(EO, OO)) throw new Error("Config merge conflict for field " + OO);
            kO[OO] = EO[OO](zO, yO)
          }
        }
      for (let LO in yO) void 0 === kO[LO] && (kO[LO] = yO[LO]);
      return kO
    }
    iy.allowMultipleSelections = Vy, iy.tabSize = aO.define({
      combine: OO => OO.length ? OO[0] : 4
    }), iy.lineSeparator = ty, iy.readOnly = Dy, iy.phrases = aO.define({
      compare(OO, yO) {
        let EO = Object.keys(OO),
          kO = Object.keys(yO);
        return EO.length == kO.length && EO.every((EO => OO[EO] == yO[EO]))
      }
    }), iy.languageData = hy, iy.changeFilter = gy, iy.transactionFilter = wy, iy.transactionExtender = by, ny.reconfigure = cy.define();
    class Ty {
      eq(OO) {
        return this == OO
      }
      range(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO;
        return qy.create(OO, yO, this)
      }
    }

    function uy(OO, yO) {
      return OO == yO || OO.constructor == yO.constructor && OO.eq(yO)
    }
    Ty.prototype.startSide = Ty.prototype.endSide = 0, Ty.prototype.point = !1, Ty.prototype.mapMode = jO.TrackDel;
    class qy {
      constructor(OO, yO, EO) {
        this.from = OO, this.to = yO, this.value = EO
      }
      static create(OO, yO, EO) {
        return new qy(OO, yO, EO)
      }
    }

    function xy(OO, yO) {
      return OO.from - yO.from || OO.value.startSide - yO.value.startSide
    }
    class Ny {
      constructor(OO, yO, EO, kO) {
        this.from = OO, this.to = yO, this.value = EO, this.TEO = kO
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(OO, yO, EO) {
        let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          LO = EO ? this.to : this.from;
        for (let zO = kO, nO = LO.length;;) {
          if (zO == nO) return zO;
          let kO = zO + nO >> 1,
            dO = LO[kO] - OO || (EO ? this.value[kO].endSide : this.value[kO].startSide) - yO;
          if (kO == zO) return dO >= 0 ? zO : nO;
          dO >= 0 ? nO = kO : zO = kO + 1
        }
      }
      between(OO, yO, EO, kO) {
        for (let LO = this.findIndex(yO, -1e9, !0), zO = this.findIndex(EO, 1e9, !1, LO); LO < zO; LO++)
          if (!1 === kO(this.from[LO] + OO, this.to[LO] + OO, this.value[LO])) return !1
      }
      map(OO, yO) {
        let EO = [],
          kO = [],
          LO = [],
          zO = -1,
          nO = -1;
        for (let dO = 0; dO < this.value.length; dO++) {
          let BO, HO, QO = this.value[dO],
            hO = this.from[dO] + OO,
            VO = this.to[dO] + OO;
          if (hO == VO) {
            let OO = yO.mapPos(hO, QO.startSide, QO.mapMode);
            if (null == OO) continue;
            if (BO = HO = OO, QO.startSide != QO.endSide && (HO = yO.mapPos(hO, QO.endSide), HO < BO)) continue
          } else if (BO = yO.mapPos(hO, QO.startSide), HO = yO.mapPos(VO, QO.endSide), BO > HO || BO == HO && QO.startSide > 0 && QO.endSide <= 0) continue;
          (HO - BO || QO.endSide - QO.startSide) < 0 || (zO < 0 && (zO = BO), QO.point && (nO = Math.max(nO, HO - BO)), EO.push(QO), kO.push(BO - zO), LO.push(HO - zO))
        }
        return {
          mapped: EO.length ? new Ny(kO, LO, EO, nO) : null,
          pos: zO
        }
      }
    }
    class Iy {
      constructor(OO, yO, EO, kO) {
        this.chunkPos = OO, this.chunk = yO, this.nextLayer = EO, this.TEO = kO
      }
      static create(OO, yO, EO, kO) {
        return new Iy(OO, yO, EO, kO)
      }
      get length() {
        let OO = this.chunk.length - 1;
        return OO < 0 ? 0 : Math.max(this.chunkEnd(OO), this.nextLayer.length)
      }
      get size() {
        if (this.isEmpty) return 0;
        let OO = this.nextLayer.size;
        for (let yO of this.chunk) OO += yO.value.length;
        return OO
      }
      chunkEnd(OO) {
        return this.chunkPos[OO] + this.chunk[OO].length
      }
      update(OO) {
        let {
          add: yO = [],
          sort: EO = !1,
          filterFrom: kO = 0,
          filterTo: LO = this.length
        } = OO, zO = OO.filter;
        if (0 == yO.length && !zO) return this;
        if (EO && (yO = yO.slice().sort(xy)), this.isEmpty) return yO.length ? Iy.of(yO) : this;
        let nO = new ay(this, null, -1).goto(0),
          dO = 0,
          BO = [],
          HO = new Yy;
        for (; nO.value || dO < yO.length;)
          if (dO < yO.length && (nO.from - yO[dO].from || nO.startSide - yO[dO].value.startSide) >= 0) {
            let OO = yO[dO++];
            HO.addInner(OO.from, OO.to, OO.value) || BO.push(OO)
          } else 1 == nO.rangeIndex && nO.chunkIndex < this.chunk.length && (dO == yO.length || this.chunkEnd(nO.chunkIndex) < yO[dO].from) && (!zO || kO > this.chunkEnd(nO.chunkIndex) || LO < this.chunkPos[nO.chunkIndex]) && HO.addChunk(this.chunkPos[nO.chunkIndex], this.chunk[nO.chunkIndex]) ? nO.nextChunk() : ((!zO || kO > nO.to || LO < nO.from || zO(nO.from, nO.to, nO.value)) && (HO.addInner(nO.from, nO.to, nO.value) || BO.push(qy.create(nO.from, nO.to, nO.value))), nO.next());
        return HO.finishInner(this.nextLayer.isEmpty && !BO.length ? Iy.empty : this.nextLayer.update({
          add: BO,
          filter: zO,
          filterFrom: kO,
          filterTo: LO
        }))
      }
      map(OO) {
        if (OO.empty || this.isEmpty) return this;
        let yO = [],
          EO = [],
          kO = -1;
        for (let zO = 0; zO < this.chunk.length; zO++) {
          let LO = this.chunkPos[zO],
            nO = this.chunk[zO],
            dO = OO.touchesRange(LO, LO + nO.length);
          if (!1 === dO) kO = Math.max(kO, nO.TEO), yO.push(nO), EO.push(OO.mapPos(LO));
          else if (!0 === dO) {
            let {
              mapped: zO,
              pos: dO
            } = nO.map(LO, OO);
            zO && (kO = Math.max(kO, zO.TEO), yO.push(zO), EO.push(dO))
          }
        }
        let LO = this.nextLayer.map(OO);
        return 0 == yO.length ? LO : new Iy(EO, yO, LO || Iy.empty, kO)
      }
      between(OO, yO, EO) {
        if (!this.isEmpty) {
          for (let kO = 0; kO < this.chunk.length; kO++) {
            let LO = this.chunkPos[kO],
              zO = this.chunk[kO];
            if (yO >= LO && OO <= LO + zO.length && !1 === zO.between(LO, OO - LO, yO - LO, EO)) return
          }
          this.nextLayer.between(OO, yO, EO)
        }
      }
      iter() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return Cy.from([this]).goto(OO)
      }
      get isEmpty() {
        return this.nextLayer == this
      }
      static iter(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Cy.from(OO).goto(yO)
      }
      static compare(OO, yO, EO, kO) {
        let LO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          zO = OO.filter((OO => OO.TEO > 0 || !OO.isEmpty && OO.TEO >= LO)),
          nO = yO.filter((OO => OO.TEO > 0 || !OO.isEmpty && OO.TEO >= LO)),
          dO = Xy(zO, nO, EO),
          BO = new ry(zO, dO, LO),
          HO = new ry(nO, dO, LO);
        EO.iterGaps(((OO, yO, EO) => Wy(BO, OO, HO, yO, EO, kO))), EO.empty && 0 == EO.length && Wy(BO, 0, HO, 0, 0, kO)
      }
      static eq(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          kO = arguments.length > 3 ? arguments[3] : void 0;
        null == kO && (kO = 999999999);
        let LO = OO.filter((OO => !OO.isEmpty && yO.indexOf(OO) < 0)),
          zO = yO.filter((yO => !yO.isEmpty && OO.indexOf(yO) < 0));
        if (LO.length != zO.length) return !1;
        if (!LO.length) return !0;
        let nO = Xy(LO, zO),
          dO = new ry(LO, nO, 0).goto(EO),
          BO = new ry(zO, nO, 0).goto(EO);
        for (;;) {
          if (dO.to != BO.to || !Ay(dO.active, BO.active) || dO.point && (!BO.point || !uy(dO.point, BO.point))) return !1;
          if (dO.to > kO) return !0;
          dO.next(), BO.next()
        }
      }
      static spans(OO, yO, EO, kO) {
        let LO = new ry(OO, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(yO),
          zO = yO,
          nO = LO.openStart;
        for (;;) {
          let OO = Math.min(LO.to, EO);
          if (LO.point) {
            let EO = LO.activeForPoint(LO.to),
              dO = LO.pointFrom < yO ? EO.length + 1 : LO.point.startSide < 0 ? EO.length : Math.min(EO.length, nO);
            kO.point(zO, OO, LO.point, EO, dO, LO.pointRank), nO = Math.min(LO.openEnd(OO), EO.length)
          } else OO > zO && (kO.span(zO, OO, LO.active, nO), nO = LO.openEnd(OO));
          if (LO.to > EO) return nO + (LO.point && LO.to > EO ? 1 : 0);
          zO = LO.to, LO.next()
        }
      }
      static of (OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          EO = new Yy;
        for (let kO of OO instanceof qy ? [OO] : yO ? function(OO) {
            if (OO.length > 1)
              for (let yO = OO[0], EO = 1; EO < OO.length; EO++) {
                let kO = OO[EO];
                if (xy(yO, kO) > 0) return OO.slice().sort(xy);
                yO = kO
              }
            return OO
          }(OO) : OO) EO.add(kO.from, kO.to, kO.value);
        return EO.finish()
      }
      static join(OO) {
        if (!OO.length) return Iy.empty;
        let yO = OO[OO.length - 1];
        for (let EO = OO.length - 2; EO >= 0; EO--)
          for (let kO = OO[EO]; kO != Iy.empty; kO = kO.nextLayer) yO = new Iy(kO.chunkPos, kO.chunk, yO, Math.max(kO.TEO, yO.TEO));
        return yO
      }
    }
    Iy.empty = new Iy([], [], null, -1), Iy.empty.nextLayer = Iy.empty;
    class Yy {
      finishChunk(OO) {
        this.chunks.push(new Ny(this.from, this.to, this.value, this.TEO)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.TEO), this.TEO = -1, OO && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.TEO = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(OO, yO, EO) {
        this.addInner(OO, yO, EO) || (this.nextLayer || (this.nextLayer = new Yy)).add(OO, yO, EO)
      }
      addInner(OO, yO, EO) {
        let kO = OO - this.lastTo || EO.startSide - this.last.endSide;
        if (kO <= 0 && (OO - this.lastFrom || EO.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(kO < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = OO), this.from.push(OO - this.chunkStart), this.to.push(yO - this.chunkStart), this.last = EO, this.lastFrom = OO, this.lastTo = yO, this.value.push(EO), EO.point && (this.TEO = Math.max(this.TEO, yO - OO)), !0)
      }
      addChunk(OO, yO) {
        if ((OO - this.lastTo || yO.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, yO.TEO), this.chunks.push(yO), this.chunkPos.push(OO);
        let EO = yO.value.length - 1;
        return this.last = yO.value[EO], this.lastFrom = yO.from[EO] + OO, this.lastTo = yO.to[EO] + OO, !0
      }
      finish() {
        return this.finishInner(Iy.empty)
      }
      finishInner(OO) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return OO;
        let yO = Iy.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(OO) : OO, this.setMaxPoint);
        return this.from = null, yO
      }
    }

    function Xy(OO, yO, EO) {
      let kO = new Map;
      for (let zO of OO)
        for (let OO = 0; OO < zO.chunk.length; OO++) zO.chunk[OO].TEO <= 0 && kO.set(zO.chunk[OO], zO.chunkPos[OO]);
      let LO = new Set;
      for (let zO of yO)
        for (let OO = 0; OO < zO.chunk.length; OO++) {
          let yO = kO.get(zO.chunk[OO]);
          null == yO || (EO ? EO.mapPos(yO) : yO) != zO.chunkPos[OO] || (null === EO || void 0 === EO ? void 0 : EO.touchesRange(yO, yO + zO.chunk[OO].length)) || LO.add(zO.chunk[OO])
        }
      return LO
    }
    class ay {
      constructor(OO, yO, EO) {
        let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = OO, this.skip = yO, this.uEO = EO, this.rank = kO
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(OO, yO, !1), this
      }
      gotoInner(OO, yO, EO) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let yO = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(yO) || this.layer.chunkEnd(this.chunkIndex) < OO || yO.TEO < this.uEO)) break;
          this.chunkIndex++, EO = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let kO = this.layer.chunk[this.chunkIndex].findIndex(OO - this.layer.chunkPos[this.chunkIndex], yO, !0);
          (!EO || this.rangeIndex < kO) && this.setRangeIndex(kO)
        }
        this.next()
      }
      forward(OO, yO) {
        (this.to - OO || this.endSide - yO) < 0 && this.gotoInner(OO, yO, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let OO = this.layer.chunkPos[this.chunkIndex],
              yO = this.layer.chunk[this.chunkIndex],
              EO = OO + yO.from[this.rangeIndex];
            if (this.from = EO, this.to = OO + yO.to[this.rangeIndex], this.value = yO.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.uEO < 0 || this.value.point && this.to - this.from >= this.uEO) break
          }
        }
      }
      setRangeIndex(OO) {
        if (OO == this.layer.chunk[this.chunkIndex].value.length) {
          if (this.chunkIndex++, this.skip)
            for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
          this.rangeIndex = 0
        } else this.rangeIndex = OO
      }
      nextChunk() {
        this.chunkIndex++, this.rangeIndex = 0, this.next()
      }
      compare(OO) {
        return this.from - OO.from || this.startSide - OO.startSide || this.rank - OO.rank || this.to - OO.to || this.endSide - OO.endSide
      }
    }
    class Cy {
      constructor(OO) {
        this.heap = OO
      }
      static from(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          kO = [];
        for (let LO = 0; LO < OO.length; LO++)
          for (let zO = OO[LO]; !zO.isEmpty; zO = zO.nextLayer) zO.TEO >= EO && kO.push(new ay(zO, yO, EO, LO));
        return 1 == kO.length ? kO[0] : new Cy(kO)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let EO of this.heap) EO.goto(OO, yO);
        for (let EO = this.heap.length >> 1; EO >= 0; EO--) Py(this.heap, EO);
        return this.next(), this
      }
      forward(OO, yO) {
        for (let EO of this.heap) EO.forward(OO, yO);
        for (let EO = this.heap.length >> 1; EO >= 0; EO--) Py(this.heap, EO);
        (this.to - OO || this.value.endSide - yO) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let OO = this.heap[0];
          this.from = OO.from, this.to = OO.to, this.value = OO.value, this.rank = OO.rank, OO.value && OO.next(), Py(this.heap, 0)
        }
      }
    }

    function Py(OO, yO) {
      for (let EO = OO[yO];;) {
        let kO = 1 + (yO << 1);
        if (kO >= OO.length) break;
        let LO = OO[kO];
        if (kO + 1 < OO.length && LO.compare(OO[kO + 1]) >= 0 && (LO = OO[kO + 1], kO++), EO.compare(LO) < 0) break;
        OO[kO] = EO, OO[yO] = LO, yO = kO
      }
    }
    class ry {
      constructor(OO, yO, EO) {
        this.uEO = EO, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = Cy.from(OO, yO, EO)
      }
      goto(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(OO, yO), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = OO, this.endSide = yO, this.openStart = -1, this.next(), this
      }
      forward(OO, yO) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - OO || this.active[this.minActive].endSide - yO) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(OO, yO)
      }
      removeActive(OO) {
        ey(this.active, OO), ey(this.activeTo, OO), ey(this.activeRank, OO), this.minActive = My(this.active, this.activeTo)
      }
      addActive(OO) {
        let yO = 0,
          {
            value: EO,
            to: kO,
            rank: LO
          } = this.cursor;
        for (; yO < this.activeRank.length && (LO - this.activeRank[yO] || kO - this.activeTo[yO]) > 0;) yO++;
        Sy(this.active, yO, EO), Sy(this.activeTo, yO, kO), Sy(this.activeRank, yO, LO), OO && Sy(OO, yO, this.cursor.from), this.minActive = My(this.active, this.activeTo)
      }
      next() {
        let OO = this.to,
          yO = this.point;
        this.point = null;
        let EO = this.openStart < 0 ? [] : null;
        for (;;) {
          let kO = this.minActive;
          if (kO > -1 && (this.activeTo[kO] - this.cursor.from || this.active[kO].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[kO] > OO) {
              this.to = this.activeTo[kO], this.endSide = this.active[kO].endSide;
              break
            }
            this.removeActive(kO), EO && ey(EO, kO)
          } else {
            if (!this.cursor.value) {
              this.to = this.endSide = 1e9;
              break
            }
            if (this.cursor.from > OO) {
              this.to = this.cursor.from, this.endSide = this.cursor.startSide;
              break
            } {
              let OO = this.cursor.value;
              if (OO.point) {
                if (!(yO && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = OO, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = OO.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(EO), this.cursor.next()
            }
          }
        }
        if (EO) {
          this.openStart = 0;
          for (let yO = EO.length - 1; yO >= 0 && EO[yO] < OO; yO--) this.openStart++
        }
      }
      activeForPoint(OO) {
        if (!this.active.length) return this.active;
        let yO = [];
        for (let EO = this.active.length - 1; EO >= 0 && !(this.activeRank[EO] < this.pointRank); EO--)(this.activeTo[EO] > OO || this.activeTo[EO] == OO && this.active[EO].endSide >= this.point.endSide) && yO.push(this.active[EO]);
        return yO.reverse()
      }
      openEnd(OO) {
        let yO = 0;
        for (let EO = this.activeTo.length - 1; EO >= 0 && this.activeTo[EO] > OO; EO--) yO++;
        return yO
      }
    }

    function Wy(OO, yO, EO, kO, LO, zO) {
      OO.goto(yO), EO.goto(kO);
      let nO = kO + LO,
        dO = kO,
        BO = kO - yO,
        HO = !!zO.boundChange;
      for (let QO = !1;;) {
        let yO = OO.to + BO - EO.to,
          kO = yO || OO.endSide - EO.endSide,
          LO = kO < 0 ? OO.to + BO : EO.to,
          hO = Math.min(LO, nO);
        if (OO.point || EO.point ? (OO.point && EO.point && uy(OO.point, EO.point) && Ay(OO.activeForPoint(OO.to), EO.activeForPoint(EO.to)) || zO.comparePoint(dO, hO, OO.point, EO.point), QO = !1) : (QO && zO.boundChange(dO), hO > dO && !Ay(OO.active, EO.active) && zO.compareRange(dO, hO, OO.active, EO.active), HO && hO < nO && (yO || OO.openEnd(LO) != EO.openEnd(LO)) && (QO = !0)), LO > nO) break;
        dO = LO, kO <= 0 && OO.next(), kO >= 0 && EO.next()
      }
    }

    function Ay(OO, yO) {
      if (OO.length != yO.length) return !1;
      for (let EO = 0; EO < OO.length; EO++)
        if (OO[EO] != yO[EO] && !uy(OO[EO], yO[EO])) return !1;
      return !0
    }

    function ey(OO, yO) {
      for (let EO = yO, kO = OO.length - 1; EO < kO; EO++) OO[EO] = OO[EO + 1];
      OO.pop()
    }

    function Sy(OO, yO, EO) {
      for (let kO = OO.length - 1; kO >= yO; kO--) OO[kO + 1] = OO[kO];
      OO[yO] = EO
    }

    function My(OO, yO) {
      let EO = -1,
        kO = 1e9;
      for (let LO = 0; LO < yO.length; LO++)(yO[LO] - kO || OO[LO].endSide - OO[EO].endSide) < 0 && (EO = LO, kO = yO[LO]);
      return EO
    }

    function OE(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : OO.length,
        kO = 0;
      for (let LO = 0; LO < EO && LO < OO.length;) 9 == OO.charCodeAt(LO) ? (kO += yO - kO % yO, LO++) : (kO++, LO = ZO(OO, LO));
      return kO
    }

    function yE(OO, yO, EO, kO) {
      for (let LO = 0, zO = 0;;) {
        if (zO >= yO) return LO;
        if (LO == OO.length) break;
        zO += 9 == OO.charCodeAt(LO) ? EO - zO % EO : 1, LO = ZO(OO, LO)
      }
      return !0 === kO ? -1 : OO.length
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);