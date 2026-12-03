export const id = 648;
export const ids = [648];
export const modules = {
  56066: (II, RI, sI) => {
    sI.d(RI, {
      b: () => ER,
      c: () => ZI,
      ChangeSet: () => LI,
      d: () => jR,
      h: () => tI,
      j: () => CR,
      m: () => UI,
      p: () => nI,
      r: () => QR,
      v: () => tR,
      s: () => fR,
      x: () => iR,
      y: () => xR,
      A: () => yI,
      E: () => qI,
      I: () => SR,
      K: () => KI,
      O: () => dI,
      S: () => FR,
      W: () => Is,
      Z: () => vI,
      $: () => Rs,
      ab: () => rI
    });
    let WI = [],
      QI = [];

    function TI(II) {
      if (II < 768) return !1;
      for (let RI = 0, sI = WI.length;;) {
        let TI = RI + sI >> 1;
        if (II < WI[TI]) sI = TI;
        else {
          if (!(II >= QI[TI])) return !0;
          RI = TI + 1
        }
        if (RI == sI) return !1
      }
    }

    function eI(II) {
      return II >= 127462 && II <= 127487
    }(() => {
      let II = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((II => II ? parseInt(II, 36) : 1));
      for (let RI = 0, sI = 0; RI < II.length; RI++)(RI % 2 ? QI : WI).push(sI += II[RI])
    })();
    const gI = 8205;

    function MI(II, RI) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? OI : lI)(II, RI, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function OI(II, RI, sI) {
      if (RI == II.length) return RI;
      RI && cI(II.charCodeAt(RI)) && zI(II.charCodeAt(RI - 1)) && RI--;
      let WI = AI(II, RI);
      for (RI += JI(WI); RI < II.length;) {
        let QI = AI(II, RI);
        if (WI == gI || QI == gI || sI && TI(QI)) RI += JI(QI), WI = QI;
        else {
          if (!eI(QI)) break;
          {
            let sI = 0,
              WI = RI - 2;
            for (; WI >= 0 && eI(AI(II, WI));) sI++, WI -= 2;
            if (sI % 2 == 0) break;
            RI += 2
          }
        }
      }
      return RI
    }

    function lI(II, RI, sI) {
      for (; RI > 0;) {
        let WI = OI(II, RI - 2, sI);
        if (WI < RI) return WI;
        RI--
      }
      return 0
    }

    function AI(II, RI) {
      let sI = II.charCodeAt(RI);
      if (!zI(sI) || RI + 1 == II.length) return sI;
      let WI = II.charCodeAt(RI + 1);
      return cI(WI) ? WI - 56320 + (sI - 55296 << 10) + 65536 : sI
    }

    function cI(II) {
      return II >= 56320 && II < 57344
    }

    function zI(II) {
      return II >= 55296 && II < 56320
    }

    function JI(II) {
      return II < 65536 ? 1 : 2
    }
    class qI {
      lineAt(II) {
        if (II < 0 || II > this.length) throw new RangeError(`Invalid position ${II} in document of length ${this.length}`);
        return this.lineInner(II, !1, 1, 0)
      }
      line(II) {
        if (II < 1 || II > this.lines) throw new RangeError(`Invalid line number ${II} in ${this.lines}-line document`);
        return this.lineInner(II, !0, 1, 0)
      }
      replace(II, RI, sI) {
        [II, RI] = pI(this, II, RI);
        let WI = [];
        return this.decompose(0, II, WI, 2), sI.length && sI.decompose(0, sI.length, WI, 3), this.decompose(RI, this.length, WI, 1), wI.from(WI, this.length - (RI - II) + sI.length)
      }
      append(II) {
        return this.replace(this.length, this.length, II)
      }
      slice(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [II, RI] = pI(this, II, RI);
        let sI = [];
        return this.decompose(II, RI, sI, 0), wI.from(sI, RI - II)
      }
      eq(II) {
        if (II == this) return !0;
        if (II.length != this.length || II.lines != this.lines) return !1;
        let RI = this.scanIdentical(II, 1),
          sI = this.length - this.scanIdentical(II, -1),
          WI = new bI(this),
          QI = new bI(II);
        for (let TI = RI, eI = RI;;) {
          if (WI.next(TI), QI.next(TI), TI = 0, WI.lineBreak != QI.lineBreak || WI.done != QI.done || WI.value != QI.value) return !1;
          if (eI += WI.value.length, WI.done || eI >= sI) return !0
        }
      }
      iter() {
        return new bI(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new xI(this, II, RI)
      }
      iterLines(II, RI) {
        let sI;
        if (null == II) sI = this.iter();
        else {
          null == RI && (RI = this.lines + 1);
          let WI = this.line(II).from;
          sI = this.iterRange(WI, Math.max(WI, RI == this.lines + 1 ? this.length : RI <= 1 ? 0 : this.line(RI - 1).to))
        }
        return new SI(sI)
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
        return 1 != II.length || II[0] ? II.length <= 32 ? new XI(II) : wI.from(XI.split(II, [])) : qI.empty
      }
    }
    class XI extends qI {
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(II) {
          let RI = -1;
          for (let sI of II) RI += sI.length + 1;
          return RI
        }(II);
        super(), this.text = II, this.length = RI
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(II, RI, sI, WI) {
        for (let QI = 0;; QI++) {
          let TI = this.text[QI],
            eI = WI + TI.length;
          if ((RI ? sI : eI) >= II) return new HI(WI, eI, sI, TI);
          WI = eI + 1, sI++
        }
      }
      decompose(II, RI, sI, WI) {
        let QI = II <= 0 && RI >= this.length ? this : new XI(kI(this.text, II, RI), Math.min(RI, this.length) - Math.max(0, II));
        if (1 & WI) {
          let II = sI.pop(),
            RI = EI(QI.text, II.text.slice(), 0, QI.length);
          if (RI.length <= 32) sI.push(new XI(RI, II.length + QI.length));
          else {
            let II = RI.length >> 1;
            sI.push(new XI(RI.slice(0, II)), new XI(RI.slice(II)))
          }
        } else sI.push(QI)
      }
      replace(II, RI, sI) {
        if (!(sI instanceof XI)) return super.replace(II, RI, sI);
        [II, RI] = pI(this, II, RI);
        let WI = EI(this.text, EI(sI.text, kI(this.text, 0, II)), RI),
          QI = this.length + sI.length - (RI - II);
        return WI.length <= 32 ? new XI(WI, QI) : wI.from(XI.split(WI, []), QI)
      }
      sliceString(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [II, RI] = pI(this, II, RI);
        let WI = "";
        for (let QI = 0, TI = 0; QI <= RI && TI < this.text.length; TI++) {
          let eI = this.text[TI],
            gI = QI + eI.length;
          QI > II && TI && (WI += sI), II < gI && RI > QI && (WI += eI.slice(Math.max(0, II - QI), RI - QI)), QI = gI + 1
        }
        return WI
      }
      flatten(II) {
        for (let RI of this.text) II.push(RI)
      }
      scanIdentical() {
        return 0
      }
      static split(II, RI) {
        let sI = [],
          WI = -1;
        for (let QI of II) sI.push(QI), WI += QI.length + 1, 32 == sI.length && (RI.push(new XI(sI, WI)), sI = [], WI = -1);
        return WI > -1 && RI.push(new XI(sI, WI)), RI
      }
    }
    class wI extends qI {
      constructor(II, RI) {
        super(), this.children = II, this.length = RI, this.lines = 0;
        for (let sI of II) this.lines += sI.lines
      }
      lineInner(II, RI, sI, WI) {
        for (let QI = 0;; QI++) {
          let TI = this.children[QI],
            eI = WI + TI.length,
            gI = sI + TI.lines - 1;
          if ((RI ? gI : eI) >= II) return TI.lineInner(II, RI, sI, WI);
          WI = eI + 1, sI = gI + 1
        }
      }
      decompose(II, RI, sI, WI) {
        for (let QI = 0, TI = 0; TI <= RI && QI < this.children.length; QI++) {
          let eI = this.children[QI],
            gI = TI + eI.length;
          if (II <= gI && RI >= TI) {
            let QI = WI & ((TI <= II ? 1 : 0) | (gI >= RI ? 2 : 0));
            TI >= II && gI <= RI && !QI ? sI.push(eI) : eI.decompose(II - TI, RI - TI, sI, QI)
          }
          TI = gI + 1
        }
      }
      replace(II, RI, sI) {
        if ([II, RI] = pI(this, II, RI), sI.lines < this.lines)
          for (let WI = 0, QI = 0; WI < this.children.length; WI++) {
            let TI = this.children[WI],
              eI = QI + TI.length;
            if (II >= QI && RI <= eI) {
              let gI = TI.replace(II - QI, RI - QI, sI),
                MI = this.lines - TI.lines + gI.lines;
              if (gI.lines < MI >> 4 && gI.lines > MI >> 6) {
                let QI = this.children.slice();
                return QI[WI] = gI, new wI(QI, this.length - (RI - II) + sI.length)
              }
              return super.replace(QI, eI, gI)
            }
            QI = eI + 1
          }
        return super.replace(II, RI, sI)
      }
      sliceString(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [II, RI] = pI(this, II, RI);
        let WI = "";
        for (let QI = 0, TI = 0; QI < this.children.length && TI <= RI; QI++) {
          let eI = this.children[QI],
            gI = TI + eI.length;
          TI > II && QI && (WI += sI), II < gI && RI > TI && (WI += eI.sliceString(II - TI, RI - TI, sI)), TI = gI + 1
        }
        return WI
      }
      flatten(II) {
        for (let RI of this.children) RI.flatten(II)
      }
      scanIdentical(II, RI) {
        if (!(II instanceof wI)) return 0;
        let sI = 0,
          [WI, QI, TI, eI] = RI > 0 ? [0, 0, this.children.length, II.children.length] : [this.children.length - 1, II.children.length - 1, -1, -1];
        for (;; WI += RI, QI += RI) {
          if (WI == TI || QI == eI) return sI;
          let gI = this.children[WI],
            MI = II.children[QI];
          if (gI != MI) return sI + gI.scanIdentical(MI, RI);
          sI += gI.length + 1
        }
      }
      static from(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II.reduce(((II, RI) => II + RI.length + 1), -1),
          sI = 0;
        for (let cI of II) sI += cI.lines;
        if (sI < 32) {
          let sI = [];
          for (let RI of II) RI.flatten(sI);
          return new XI(sI, RI)
        }
        let WI = Math.max(32, sI >> 5),
          QI = WI << 1,
          TI = WI >> 1,
          eI = [],
          gI = 0,
          MI = -1,
          OI = [];

        function lI(II) {
          let RI;
          if (II.lines > QI && II instanceof wI)
            for (let sI of II.children) lI(sI);
          else II.lines > TI && (gI > TI || !gI) ? (AI(), eI.push(II)) : II instanceof XI && gI && (RI = OI[OI.length - 1]) instanceof XI && II.lines + RI.lines <= 32 ? (gI += II.lines, MI += II.length + 1, OI[OI.length - 1] = new XI(RI.text.concat(II.text), RI.length + 1 + II.length)) : (gI + II.lines > WI && AI(), gI += II.lines, MI += II.length + 1, OI.push(II))
        }

        function AI() {
          0 != gI && (eI.push(1 == OI.length ? OI[0] : wI.from(OI, MI)), MI = -1, gI = OI.length = 0)
        }
        for (let cI of II) lI(cI);
        return AI(), 1 == eI.length ? eI[0] : new wI(eI, RI)
      }
    }

    function EI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let QI = 0, TI = 0, eI = !0; TI < II.length && QI <= WI; TI++) {
        let gI = II[TI],
          MI = QI + gI.length;
        MI >= sI && (MI > WI && (gI = gI.slice(0, WI - QI)), QI < sI && (gI = gI.slice(sI - QI)), eI ? (RI[RI.length - 1] += gI, eI = !1) : RI.push(gI)), QI = MI + 1
      }
      return RI
    }

    function kI(II, RI, sI) {
      return EI(II, [""], RI, sI)
    }
    qI.empty = new XI([""], 0);
    class bI {
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = RI, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [II], this.offsets = [RI > 0 ? 1 : (II instanceof XI ? II.text.length : II.children.length) << 1]
      }
      nextInner(II, RI) {
        for (this.done = this.lineBreak = !1;;) {
          let sI = this.nodes.length - 1,
            WI = this.nodes[sI],
            QI = this.offsets[sI],
            TI = QI >> 1,
            eI = WI instanceof XI ? WI.text.length : WI.children.length;
          if (TI == (RI > 0 ? eI : 0)) {
            if (0 == sI) return this.done = !0, this.value = "", this;
            RI > 0 && this.offsets[sI - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & QI) == (RI > 0 ? 0 : 1)) {
            if (this.offsets[sI] += RI, 0 == II) return this.lineBreak = !0, this.value = "\n", this;
            II--
          } else if (WI instanceof XI) {
            let QI = WI.text[TI + (RI < 0 ? -1 : 0)];
            if (this.offsets[sI] += RI, QI.length > Math.max(0, II)) return this.value = 0 == II ? QI : RI > 0 ? QI.slice(II) : QI.slice(0, QI.length - II), this;
            II -= QI.length
          } else {
            let QI = WI.children[TI + (RI < 0 ? -1 : 0)];
            II > QI.length ? (II -= QI.length, this.offsets[sI] += RI) : (RI < 0 && this.offsets[sI]--, this.nodes.push(QI), this.offsets.push(RI > 0 ? 1 : (QI instanceof XI ? QI.text.length : QI.children.length) << 1))
          }
        }
      }
      next() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return II < 0 && (this.nextInner(-II, -this.dir), II = this.value.length), this.nextInner(II, this.dir)
      }
    }
    class xI {
      constructor(II, RI, sI) {
        this.value = "", this.done = !1, this.cursor = new bI(II, RI > sI ? -1 : 1), this.pos = RI > sI ? II.length : 0, this.from = Math.min(RI, sI), this.to = Math.max(RI, sI)
      }
      nextInner(II, RI) {
        if (RI < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        II += Math.max(0, RI < 0 ? this.pos - this.to : this.from - this.pos);
        let sI = RI < 0 ? this.pos - this.from : this.to - this.pos;
        II > sI && (II = sI), sI -= II;
        let {
          value: WI
        } = this.cursor.next(II);
        return this.pos += (WI.length + II) * RI, this.value = WI.length <= sI ? WI : RI < 0 ? WI.slice(WI.length - sI) : WI.slice(0, sI), this.done = !this.value, this
      }
      next() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return II < 0 ? II = Math.max(II, this.from - this.pos) : II > 0 && (II = Math.min(II, this.to - this.pos)), this.nextInner(II, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class SI {
      constructor(II) {
        this.inner = II, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: RI,
            lineBreak: sI,
            value: WI
          } = this.inner.next(II);
        return RI && this.afterBreak ? (this.value = "", this.afterBreak = !1) : RI ? (this.done = !0, this.value = "") : sI ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = WI, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (qI.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, bI.prototype[Symbol.iterator] = xI.prototype[Symbol.iterator] = SI.prototype[Symbol.iterator] = function() {
      return this
    });
    class HI {
      constructor(II, RI, sI, WI) {
        this.from = II, this.to = RI, this.number = sI, this.text = WI
      }
      get length() {
        return this.to - this.from
      }
    }

    function pI(II, RI, sI) {
      return [RI = Math.max(0, Math.min(II.length, RI)), Math.max(RI, Math.min(II.length, sI))]
    }

    function vI(II, RI) {
      return MI(II, RI, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function KI(II, RI) {
      let sI = II.charCodeAt(RI);
      if (!((WI = sI) >= 55296 && WI < 56320) || RI + 1 == II.length) return sI;
      var WI;
      let QI = II.charCodeAt(RI + 1);
      return function(II) {
        return II >= 56320 && II < 57344
      }(QI) ? QI - 56320 + (sI - 55296 << 10) + 65536 : sI
    }

    function rI(II) {
      return II <= 65535 ? String.fromCharCode(II) : (II -= 65536, String.fromCharCode(55296 + (II >> 10), 56320 + (1023 & II)))
    }

    function dI(II) {
      return II < 65536 ? 1 : 2
    }
    const jI = /\r\n?|\n/;
    var nI = function(II) {
      return II[II.Simple = 0] = "Simple", II[II.TrackDel = 1] = "TrackDel", II[II.TrackBefore = 2] = "TrackBefore", II[II.TrackAfter = 3] = "TrackAfter", II
    }(nI || (nI = {}));
    class ZI {
      constructor(II) {
        this.sections = II
      }
      get length() {
        let II = 0;
        for (let RI = 0; RI < this.sections.length; RI += 2) II += this.sections[RI];
        return II
      }
      get newLength() {
        let II = 0;
        for (let RI = 0; RI < this.sections.length; RI += 2) {
          let sI = this.sections[RI + 1];
          II += sI < 0 ? this.sections[RI] : sI
        }
        return II
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(II) {
        for (let RI = 0, sI = 0, WI = 0; RI < this.sections.length;) {
          let QI = this.sections[RI++],
            TI = this.sections[RI++];
          TI < 0 ? (II(sI, WI, QI), WI += QI) : WI += TI, sI += QI
        }
      }
      iterChangedRanges(II) {
        iI(this, II, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let II = [];
        for (let RI = 0; RI < this.sections.length;) {
          let sI = this.sections[RI++],
            WI = this.sections[RI++];
          WI < 0 ? II.push(sI, WI) : II.push(WI, sI)
        }
        return new ZI(II)
      }
      composeDesc(II) {
        return this.empty ? II : II.empty ? this : VI(this, II)
      }
      mapDesc(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return II.empty ? this : mI(this, II, RI)
      }
      mapPos(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nI.Simple,
          WI = 0,
          QI = 0;
        for (let TI = 0; TI < this.sections.length;) {
          let eI = this.sections[TI++],
            gI = this.sections[TI++],
            MI = WI + eI;
          if (gI < 0) {
            if (MI > II) return QI + (II - WI);
            QI += eI
          } else {
            if (sI != nI.Simple && MI >= II && (sI == nI.TrackDel && WI < II && MI > II || sI == nI.TrackBefore && WI < II || sI == nI.TrackAfter && MI > II)) return null;
            if (MI > II || MI == II && RI < 0 && !eI) return II == WI || RI < 0 ? QI : QI + gI;
            QI += gI
          }
          WI = MI
        }
        if (II > WI) throw new RangeError(`Position ${II} is out of range for changeset of length ${WI}`);
        return QI
      }
      touchesRange(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II;
        for (let sI = 0, WI = 0; sI < this.sections.length && WI <= RI;) {
          let QI = WI + this.sections[sI++];
          if (this.sections[sI++] >= 0 && WI <= RI && QI >= II) return !(WI < II && QI > RI) || "cover";
          WI = QI
        }
        return !1
      }
      toString() {
        let II = "";
        for (let RI = 0; RI < this.sections.length;) {
          let sI = this.sections[RI++],
            WI = this.sections[RI++];
          II += (II ? " " : "") + sI + (WI >= 0 ? ":" + WI : "")
        }
        return II
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(II) {
        if (!Array.isArray(II) || II.length % 2 || II.some((II => "number" != typeof II))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new ZI(II)
      }
      static create(II) {
        return new ZI(II)
      }
    }
    class LI extends ZI {
      constructor(II, RI) {
        super(II), this.inserted = RI
      }
      apply(II) {
        if (this.length != II.length) throw new RangeError("Applying change set to a document with the wrong length");
        return iI(this, ((RI, sI, WI, QI, TI) => II = II.replace(WI, WI + (sI - RI), TI)), !1), II
      }
      mapDesc(II) {
        return mI(this, II, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(II) {
        let RI = this.sections.slice(),
          sI = [];
        for (let WI = 0, QI = 0; WI < RI.length; WI += 2) {
          let TI = RI[WI],
            eI = RI[WI + 1];
          if (eI >= 0) {
            RI[WI] = eI, RI[WI + 1] = TI;
            let gI = WI >> 1;
            for (; sI.length < gI;) sI.push(qI.empty);
            sI.push(TI ? II.slice(QI, QI + TI) : qI.empty)
          }
          QI += TI
        }
        return new LI(RI, sI)
      }
      compose(II) {
        return this.empty ? II : II.empty ? this : VI(this, II, !0)
      }
      map(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return II.empty ? this : mI(this, II, RI, !0)
      }
      iterChanges(II) {
        iI(this, II, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return ZI.create(this.sections)
      }
      filter(II) {
        let RI = [],
          sI = [],
          WI = [],
          QI = new DI(this);
        II: for (let TI = 0, eI = 0;;) {
          let gI = TI == II.length ? 1e9 : II[TI++];
          for (; eI < gI || eI == gI && 0 == QI.len;) {
            if (QI.done) break II;
            let II = Math.min(QI.len, gI - eI);
            CI(WI, II, -1);
            let TI = -1 == QI.ins ? -1 : 0 == QI.off ? QI.ins : 0;
            CI(RI, II, TI), TI > 0 && FI(sI, RI, QI.text), QI.forward(II), eI += II
          }
          let MI = II[TI++];
          for (; eI < MI;) {
            if (QI.done) break II;
            let II = Math.min(QI.len, MI - eI);
            CI(RI, II, -1), CI(WI, II, -1 == QI.ins ? -1 : 0 == QI.off ? QI.ins : 0), QI.forward(II), eI += II
          }
        }
        return {
          changes: new LI(RI, sI),
          filtered: ZI.create(WI)
        }
      }
      toJSON() {
        let II = [];
        for (let RI = 0; RI < this.sections.length; RI += 2) {
          let sI = this.sections[RI],
            WI = this.sections[RI + 1];
          WI < 0 ? II.push(sI) : 0 == WI ? II.push([sI]) : II.push([sI].concat(this.inserted[RI >> 1].toJSON()))
        }
        return II
      }
      static of (II, RI, sI) {
        let WI = [],
          QI = [],
          TI = 0,
          eI = null;

        function gI() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !WI.length) return;
          TI < RI && CI(WI, RI - TI, -1);
          let II = new LI(WI, QI);
          eI = eI ? eI.compose(II.map(eI)) : II, WI = [], QI = [], TI = 0
        }
        return function II(MI) {
          if (Array.isArray(MI))
            for (let RI of MI) II(RI);
          else if (MI instanceof LI) {
            if (MI.length != RI) throw new RangeError(`Mismatched change set length (got ${MI.length}, expected ${RI})`);
            gI(), eI = eI ? eI.compose(MI.map(eI)) : MI
          } else {
            let {
              from: II,
              to: eI = II,
              insert: OI
            } = MI;
            if (II > eI || II < 0 || eI > RI) throw new RangeError(`Invalid change range ${II} to ${eI} (in doc of length ${RI})`);
            let lI = OI ? "string" == typeof OI ? qI.of(OI.split(sI || jI)) : OI : qI.empty,
              AI = lI.length;
            if (II == eI && 0 == AI) return;
            II < TI && gI(), II > TI && CI(WI, II - TI, -1), CI(WI, eI - II, AI), FI(QI, WI, lI), TI = eI
          }
        }(II), gI(!eI), eI
      }
      static empty(II) {
        return new LI(II ? [II, -1] : [], [])
      }
      static fromJSON(II) {
        if (!Array.isArray(II)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let RI = [],
          sI = [];
        for (let WI = 0; WI < II.length; WI++) {
          let QI = II[WI];
          if ("number" == typeof QI) RI.push(QI, -1);
          else {
            if (!Array.isArray(QI) || "number" != typeof QI[0] || QI.some(((II, RI) => RI && "string" != typeof II))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == QI.length) RI.push(QI[0], 0);
            else {
              for (; sI.length < WI;) sI.push(qI.empty);
              sI[WI] = qI.of(QI.slice(1)), RI.push(QI[0], sI[WI].length)
            }
          }
        }
        return new LI(RI, sI)
      }
      static createSet(II, RI) {
        return new LI(II, RI)
      }
    }

    function CI(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == RI && sI <= 0) return;
      let QI = II.length - 2;
      QI >= 0 && sI <= 0 && sI == II[QI + 1] ? II[QI] += RI : QI >= 0 && 0 == RI && 0 == II[QI] ? II[QI + 1] += sI : WI ? (II[QI] += RI, II[QI + 1] += sI) : II.push(RI, sI)
    }

    function FI(II, RI, sI) {
      if (0 == sI.length) return;
      let WI = RI.length - 2 >> 1;
      if (WI < II.length) II[II.length - 1] = II[II.length - 1].append(sI);
      else {
        for (; II.length < WI;) II.push(qI.empty);
        II.push(sI)
      }
    }

    function iI(II, RI, sI) {
      let WI = II.inserted;
      for (let QI = 0, TI = 0, eI = 0; eI < II.sections.length;) {
        let gI = II.sections[eI++],
          MI = II.sections[eI++];
        if (MI < 0) QI += gI, TI += gI;
        else {
          let OI = QI,
            lI = TI,
            AI = qI.empty;
          for (; OI += gI, lI += MI, MI && WI && (AI = AI.append(WI[eI - 2 >> 1])), !(sI || eI == II.sections.length || II.sections[eI + 1] < 0);) gI = II.sections[eI++], MI = II.sections[eI++];
          RI(QI, OI, TI, lI, AI), QI = OI, TI = lI
        }
      }
    }

    function mI(II, RI, sI) {
      let WI = [],
        QI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        TI = new DI(II),
        eI = new DI(RI),
        gI = 0;
      for (let MI = -1;;) {
        if (++gI > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (TI.done && eI.len || eI.done && TI.len) throw new Error("Mismatched change set lengths");
        if (-1 == TI.ins && -1 == eI.ins) {
          let II = Math.min(TI.len, eI.len);
          CI(WI, II, -1), TI.forward(II), eI.forward(II)
        } else if (eI.ins >= 0 && (TI.ins < 0 || MI == TI.i || 0 == TI.off && (eI.len < TI.len || eI.len == TI.len && !sI))) {
          let II = eI.len;
          for (CI(WI, eI.ins, -1); II;) {
            if (++gI > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let RI = Math.min(TI.len, II);
            TI.ins >= 0 && MI < TI.i && TI.len <= RI && (CI(WI, 0, TI.ins), QI && FI(QI, WI, TI.text), MI = TI.i), TI.forward(RI), II -= RI
          }
          eI.next()
        } else {
          if (!(TI.ins >= 0)) {
            if (TI.done && eI.done) return QI ? LI.createSet(WI, QI) : ZI.create(WI);
            throw new Error("Mismatched change set lengths")
          } {
            let II = 0,
              RI = TI.len;
            for (; RI;) {
              if (++gI > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == eI.ins) {
                let sI = Math.min(RI, eI.len);
                II += sI, RI -= sI, eI.forward(sI)
              } else {
                if (!(0 == eI.ins && eI.len < RI)) break;
                RI -= eI.len, eI.next()
              }
            }
            CI(WI, II, MI < TI.i ? TI.ins : 0), QI && MI < TI.i && FI(QI, WI, TI.text), MI = TI.i, TI.forward(TI.len - RI)
          }
        }
      }
    }

    function VI(II, RI) {
      let sI = [],
        WI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        QI = new DI(II),
        TI = new DI(RI),
        eI = 0;
      for (let gI = !1;;) {
        if (++eI > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (QI.done && TI.done) return WI ? LI.createSet(sI, WI) : ZI.create(sI);
        if (0 == QI.ins) CI(sI, QI.len, 0, gI), QI.next();
        else if (0 != TI.len || TI.done) {
          if (QI.done || TI.done) throw new Error("Mismatched change set lengths");
          {
            let II = Math.min(QI.len2, TI.len),
              RI = sI.length;
            if (-1 == QI.ins) {
              let RI = -1 == TI.ins ? -1 : TI.off ? 0 : TI.ins;
              CI(sI, II, RI, gI), WI && RI && FI(WI, sI, TI.text)
            } else - 1 == TI.ins ? (CI(sI, QI.off ? 0 : QI.len, II, gI), WI && FI(WI, sI, QI.textBit(II))) : (CI(sI, QI.off ? 0 : QI.len, TI.off ? 0 : TI.ins, gI), WI && !TI.off && FI(WI, sI, TI.text));
            gI = (QI.ins > II || TI.ins >= 0 && TI.len > II) && (gI || sI.length > RI), QI.forward2(II), TI.forward(II)
          }
        } else CI(sI, 0, TI.ins, gI), WI && FI(WI, sI, TI.text), TI.next()
      }
    }
    class DI {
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
        } = this.set, RI = this.i - 2 >> 1;
        return RI >= II.length ? qI.empty : II[RI]
      }
      textBit(II) {
        let {
          inserted: RI
        } = this.set, sI = this.i - 2 >> 1;
        return sI >= RI.length && !II ? qI.empty : RI[sI].slice(this.off, null == II ? void 0 : this.off + II)
      }
      forward(II) {
        II == this.len ? this.next() : (this.len -= II, this.off += II)
      }
      forward2(II) {
        -1 == this.ins ? this.forward(II) : II == this.ins ? this.next() : (this.ins -= II, this.off += II)
      }
    }
    class BI {
      constructor(II, RI, sI) {
        this.from = II, this.to = RI, this.flags = sI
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
        let RI, sI, WI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? RI = sI = II.mapPos(this.from, WI) : (RI = II.mapPos(this.from, 1), sI = II.mapPos(this.to, -1)), RI == this.from && sI == this.to ? this : new BI(RI, sI, this.flags)
      }
      extend(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II,
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (II <= this.anchor && RI >= this.anchor) return tI.range(II, RI, void 0, void 0, sI);
        let WI = Math.abs(II - this.anchor) > Math.abs(RI - this.anchor) ? II : RI;
        return tI.range(this.anchor, WI, void 0, void 0, sI)
      }
      eq(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == II.anchor && this.head == II.head && this.goalColumn == II.goalColumn && (!RI || !this.empty || this.assoc == II.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(II) {
        if (!II || "number" != typeof II.anchor || "number" != typeof II.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return tI.range(II.anchor, II.head)
      }
      static create(II, RI, sI) {
        return new BI(II, RI, sI)
      }
    }
    class tI {
      constructor(II, RI) {
        this.AX = II, this.mainIndex = RI
      }
      map(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return II.empty ? this : tI.create(this.AX.map((sI => sI.map(II, RI))), this.mainIndex)
      }
      eq(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.AX.length != II.AX.length || this.mainIndex != II.mainIndex) return !1;
        for (let sI = 0; sI < this.AX.length; sI++)
          if (!this.AX[sI].eq(II.AX[sI], RI)) return !1;
        return !0
      }
      get main() {
        return this.AX[this.mainIndex]
      }
      asSingle() {
        return 1 == this.AX.length ? this : new tI([this.main], 0)
      }
      addRange(II) {
        let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return tI.create([II].concat(this.AX), RI ? 0 : this.mainIndex + 1)
      }
      replaceRange(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          sI = this.AX.slice();
        return sI[RI] = II, tI.create(sI, this.mainIndex)
      }
      toJSON() {
        return {
          AX: this.AX.map((II => II.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(II) {
        if (!II || !Array.isArray(II.AX) || "number" != typeof II.main || II.main >= II.AX.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new tI(II.AX.map((II => BI.fromJSON(II))), II.main)
      }
      static single(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II;
        return new tI([tI.range(II, RI)], 0)
      }
      static create(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == II.length) throw new RangeError("A selection needs at least one range");
        for (let sI = 0, WI = 0; WI < II.length; WI++) {
          let QI = II[WI];
          if (QI.empty ? QI.from <= sI : QI.from < sI) return tI.normalized(II.slice(), RI);
          sI = QI.to
        }
        return new tI(II, RI)
      }
      static cursor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          sI = arguments.length > 2 ? arguments[2] : void 0,
          WI = arguments.length > 3 ? arguments[3] : void 0;
        return BI.create(II, II, (0 == RI ? 0 : RI < 0 ? 8 : 16) | (null == sI ? 7 : Math.min(6, sI)) | (null !== WI && void 0 !== WI ? WI : 16777215) << 6)
      }
      static range(II, RI, sI, WI, QI) {
        let TI = (null !== sI && void 0 !== sI ? sI : 16777215) << 6 | (null == WI ? 7 : Math.min(6, WI));
        return QI || II == RI || (QI = RI < II ? 1 : -1), RI < II ? BI.create(RI, II, 48 | TI) : BI.create(II, RI, (QI ? QI < 0 ? 8 : 16 : 0) | TI)
      }
      static normalized(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          sI = II[RI];
        II.sort(((II, RI) => II.from - RI.from)), RI = II.indexOf(sI);
        for (let WI = 1; WI < II.length; WI++) {
          let sI = II[WI],
            QI = II[WI - 1];
          if (sI.empty ? sI.from <= QI.to : sI.from < QI.to) {
            let TI = QI.from,
              eI = Math.max(sI.to, QI.to);
            WI <= RI && RI--, II.splice(--WI, 2, sI.anchor > sI.head ? tI.range(eI, TI) : tI.range(TI, eI))
          }
        }
        return new tI(II, RI)
      }
    }

    function fI(II, RI) {
      for (let sI of II.AX)
        if (sI.to > RI) throw new RangeError("Selection points outside of document")
    }
    let YI = 0;
    class UI {
      constructor(II, RI, sI, WI, QI) {
        this.combine = II, this.compareInput = RI, this.compare = sI, this.isStatic = WI, this.id = YI++, this.default = II([]), this.extensions = "function" == typeof QI ? QI(this) : QI
      }
      get reader() {
        return this
      }
      static define() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new UI(II.combine || (II => II), II.compareInput || ((II, RI) => II === RI), II.compare || (II.combine ? (II, RI) => II === RI : GI), !!II.static, II.enables)
      }
      of(II) {
        return new uI([], this, 0, II)
      }
      compute(II, RI) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new uI(II, this, 1, RI)
      }
      computeN(II, RI) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new uI(II, this, 2, RI)
      }
      from(II, RI) {
        return RI || (RI = II => II), this.compute([II], (sI => RI(sI.field(II))))
      }
    }

    function GI(II, RI) {
      return II == RI || II.length == RI.length && II.every(((II, sI) => II === RI[sI]))
    }
    class uI {
      constructor(II, RI, sI, WI) {
        this.dependencies = II, this.facet = RI, this.type = sI, this.value = WI, this.id = YI++
      }
      dynamicSlot(II) {
        var RI;
        let sI = this.value,
          WI = this.facet.compareInput,
          QI = this.id,
          TI = II[QI] >> 1,
          eI = 2 == this.type,
          gI = !1,
          MI = !1,
          OI = [];
        for (let lI of this.dependencies) "doc" == lI ? gI = !0 : "selection" == lI ? MI = !0 : 0 == (1 & (null !== (RI = II[lI.id]) && void 0 !== RI ? RI : 1)) && OI.push(II[lI.id]);
        return {
          create: II => (II.values[TI] = sI(II), 1),
          update(II, RI) {
            if (gI && RI.docChanged || MI && (RI.docChanged || RI.selection) || aI(II, OI)) {
              let RI = sI(II);
              if (eI ? !NI(RI, II.values[TI], WI) : !WI(RI, II.values[TI])) return II.values[TI] = RI, 1
            }
            return 0
          },
          reconfigure: (II, RI) => {
            let gI, MI = RI.config.address[QI];
            if (null != MI) {
              let QI = lR(RI, MI);
              if (this.dependencies.every((sI => sI instanceof UI ? RI.facet(sI) === II.facet(sI) : !(sI instanceof yI) || RI.field(sI, !1) == II.field(sI, !1))) || (eI ? NI(gI = sI(II), QI, WI) : WI(gI = sI(II), QI))) return II.values[TI] = QI, 0
            } else gI = sI(II);
            return II.values[TI] = gI, 1
          }
        }
      }
    }

    function NI(II, RI, sI) {
      if (II.length != RI.length) return !1;
      for (let WI = 0; WI < II.length; WI++)
        if (!sI(II[WI], RI[WI])) return !1;
      return !0
    }

    function aI(II, RI) {
      let sI = !1;
      for (let WI of RI) 1 & OR(II, WI) && (sI = !0);
      return sI
    }

    function oI(II, RI, sI) {
      let WI = sI.map((RI => II[RI.id])),
        QI = sI.map((II => II.type)),
        TI = WI.filter((II => !(1 & II))),
        eI = II[RI.id] >> 1;

      function gI(II) {
        let sI = [];
        for (let RI = 0; RI < WI.length; RI++) {
          let TI = lR(II, WI[RI]);
          if (2 == QI[RI])
            for (let II of TI) sI.push(II);
          else sI.push(TI)
        }
        return RI.combine(sI)
      }
      return {
        create(II) {
          for (let RI of WI) OR(II, RI);
          return II.values[eI] = gI(II), 1
        },
        update(II, sI) {
          if (!aI(II, TI)) return 0;
          let WI = gI(II);
          return RI.compare(WI, II.values[eI]) ? 0 : (II.values[eI] = WI, 1)
        },
        reconfigure(II, QI) {
          let TI = aI(II, WI),
            MI = QI.config.facets[RI.id],
            OI = QI.facet(RI);
          if (MI && !TI && GI(sI, MI)) return II.values[eI] = OI, 0;
          let lI = gI(II);
          return RI.compare(lI, OI) ? (II.values[eI] = OI, 0) : (II.values[eI] = lI, 1)
        }
      }
    }
    const PI = UI.define({
      static: !0
    });
    class yI {
      constructor(II, RI, sI, WI, QI) {
        this.id = II, this.createF = RI, this.updateF = sI, this.compareF = WI, this.spec = QI, this.provides = void 0
      }
      static define(II) {
        let RI = new yI(YI++, II.create, II.update, II.compare || ((II, RI) => II === RI), II);
        return II.provide && (RI.provides = II.provide(RI)), RI
      }
      create(II) {
        let RI = II.facet(PI).find((II => II.field == this));
        return ((null === RI || void 0 === RI ? void 0 : RI.create) || this.createF)(II)
      }
      slot(II) {
        let RI = II[this.id] >> 1;
        return {
          create: II => (II.values[RI] = this.create(II), 1),
          update: (II, sI) => {
            let WI = II.values[RI],
              QI = this.updateF(WI, sI);
            return this.compareF(WI, QI) ? 0 : (II.values[RI] = QI, 1)
          },
          reconfigure: (II, sI) => {
            let WI, QI = II.facet(PI),
              TI = sI.facet(PI);
            return (WI = QI.find((II => II.field == this))) && WI != TI.find((II => II.field == this)) ? (II.values[RI] = WI.create(II), 1) : null != sI.config.address[this.id] ? (II.values[RI] = sI.field(this), 0) : (II.values[RI] = this.create(II), 1)
          }
        }
      }
      init(II) {
        return [this, PI.of({
          field: this,
          create: II
        })]
      }
      get extension() {
        return this
      }
    }
    const hI = 4,
      IR = 3,
      RR = 2,
      sR = 1;

    function WR(II) {
      return RI => new TR(RI, II)
    }
    const QR = {
      highest: WR(0),
      high: WR(sR),
      default: WR(RR),
      low: WR(IR),
      lowest: WR(hI)
    };
    class TR {
      constructor(II, RI) {
        this.inner = II, this.prec = RI
      }
    }
    class eR {
      of(II) {
        return new gR(this, II)
      }
      reconfigure(II) {
        return eR.reconfigure.of({
          compartment: this,
          extension: II
        })
      }
      get(II) {
        return II.config.compartments.get(this)
      }
    }
    class gR {
      constructor(II, RI) {
        this.compartment = II, this.inner = RI
      }
    }
    class MR {
      constructor(II, RI, sI, WI, QI, TI) {
        for (this.base = II, this.compartments = RI, this.dynamicSlots = sI, this.address = WI, this.staticValues = QI, this.facets = TI, this.statusTemplate = []; this.statusTemplate.length < sI.length;) this.statusTemplate.push(0)
      }
      staticFacet(II) {
        let RI = this.address[II.id];
        return null == RI ? II.default : this.staticValues[RI >> 1]
      }
      static resolve(II, RI, sI) {
        let WI = [],
          QI = Object.create(null),
          TI = new Map;
        for (let AI of function(II, RI, sI) {
            let WI = [
                [],
                [],
                [],
                [],
                []
              ],
              QI = new Map;

            function TI(II, eI) {
              let gI = QI.get(II);
              if (null != gI) {
                if (gI <= eI) return;
                let RI = WI[gI].indexOf(II);
                RI > -1 && WI[gI].splice(RI, 1), II instanceof gR && sI.delete(II.compartment)
              }
              if (QI.set(II, eI), Array.isArray(II))
                for (let RI of II) TI(RI, eI);
              else if (II instanceof gR) {
                if (sI.has(II.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let WI = RI.get(II.compartment) || II.inner;
                sI.set(II.compartment, WI), TI(WI, eI)
              } else if (II instanceof TR) TI(II.inner, II.prec);
              else if (II instanceof yI) WI[eI].push(II), II.provides && TI(II.provides, eI);
              else if (II instanceof uI) WI[eI].push(II), II.facet.extensions && TI(II.facet.extensions, RR);
              else {
                let RI = II.extension;
                if (!RI) throw new Error(`Unrecognized extension value in extension set (${II}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                TI(RI, eI)
              }
            }
            return TI(II, RR), WI.reduce(((II, RI) => II.concat(RI)))
          }(II, RI, TI)) AI instanceof yI ? WI.push(AI) : (QI[AI.facet.id] || (QI[AI.facet.id] = [])).push(AI);
        let eI = Object.create(null),
          gI = [],
          MI = [];
        for (let AI of WI) eI[AI.id] = MI.length << 1, MI.push((II => AI.slot(II)));
        let OI = null === sI || void 0 === sI ? void 0 : sI.config.facets;
        for (let AI in QI) {
          let II = QI[AI],
            RI = II[0].facet,
            WI = OI && OI[AI] || [];
          if (II.every((II => 0 == II.type)))
            if (eI[RI.id] = gI.length << 1 | 1, GI(WI, II)) gI.push(sI.facet(RI));
            else {
              let WI = RI.combine(II.map((II => II.value)));
              gI.push(sI && RI.compare(WI, sI.facet(RI)) ? sI.facet(RI) : WI)
            }
          else {
            for (let RI of II) 0 == RI.type ? (eI[RI.id] = gI.length << 1 | 1, gI.push(RI.value)) : (eI[RI.id] = MI.length << 1, MI.push((II => RI.dynamicSlot(II))));
            eI[RI.id] = MI.length << 1, MI.push((sI => oI(sI, RI, II)))
          }
        }
        let lI = MI.map((II => II(eI)));
        return new MR(II, TI, lI, eI, gI, QI)
      }
    }

    function OR(II, RI) {
      if (1 & RI) return 2;
      let sI = RI >> 1,
        WI = II.status[sI];
      if (4 == WI) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & WI) return WI;
      II.status[sI] = 4;
      let QI = II.computeSlot(II, II.config.dynamicSlots[sI]);
      return II.status[sI] = 2 | QI
    }

    function lR(II, RI) {
      return 1 & RI ? II.config.staticValues[RI >> 1] : II.values[RI >> 1]
    }
    const AR = UI.define(),
      cR = UI.define({
        combine: II => II.some((II => II)),
        static: !0
      }),
      zR = UI.define({
        combine: II => II.length ? II[0] : void 0,
        static: !0
      }),
      JR = UI.define(),
      qR = UI.define(),
      XR = UI.define(),
      wR = UI.define({
        combine: II => !!II.length && II[0]
      });
    class ER {
      constructor(II, RI) {
        this.type = II, this.value = RI
      }
      static define() {
        return new kR
      }
    }
    class kR {
      of(II) {
        return new ER(this, II)
      }
    }
    class bR {
      constructor(II) {
        this.map = II
      }
      of(II) {
        return new xR(this, II)
      }
    }
    class xR {
      constructor(II, RI) {
        this.type = II, this.value = RI
      }
      map(II) {
        let RI = this.type.map(this.value, II);
        return void 0 === RI ? void 0 : RI == this.value ? this : new xR(this.type, RI)
      }
      is(II) {
        return this.type == II
      }
      static define() {
        return new bR((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (II => II))
      }
      static mapEffects(II, RI) {
        if (!II.length) return II;
        let sI = [];
        for (let WI of II) {
          let II = WI.map(RI);
          II && sI.push(II)
        }
        return sI
      }
    }
    xR.reconfigure = xR.define(), xR.appendConfig = xR.define();
    class SR {
      constructor(II, RI, sI, WI, QI, TI) {
        this.startState = II, this.changes = RI, this.selection = sI, this.effects = WI, this.annotations = QI, this.scrollIntoView = TI, this._doc = null, this._state = null, sI && fI(sI, RI.newLength), QI.some((II => II.type == SR.time)) || (this.annotations = QI.concat(SR.time.of(Date.now())))
      }
      static create(II, RI, sI, WI, QI, TI) {
        return new SR(II, RI, sI, WI, QI, TI)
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
        for (let RI of this.annotations)
          if (RI.type == II) return RI.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(II) {
        let RI = this.annotation(SR.userEvent);
        return !(!RI || !(RI == II || RI.length > II.length && RI.slice(0, II.length) == II && "." == RI[II.length]))
      }
    }

    function HR(II, RI) {
      let sI = [];
      for (let WI = 0, QI = 0;;) {
        let TI, eI;
        if (WI < II.length && (QI == RI.length || RI[QI] >= II[WI])) TI = II[WI++], eI = II[WI++];
        else {
          if (!(QI < RI.length)) return sI;
          TI = RI[QI++], eI = RI[QI++]
        }!sI.length || sI[sI.length - 1] < TI ? sI.push(TI, eI) : sI[sI.length - 1] < eI && (sI[sI.length - 1] = eI)
      }
    }

    function pR(II, RI, sI) {
      var WI;
      let QI, TI, eI;
      return sI ? (QI = RI.changes, TI = LI.empty(RI.changes.length), eI = II.changes.compose(RI.changes)) : (QI = RI.changes.map(II.changes), TI = II.changes.mapDesc(RI.changes, !0), eI = II.changes.compose(QI)), {
        changes: eI,
        selection: RI.selection ? RI.selection.map(TI) : null === (WI = II.selection) || void 0 === WI ? void 0 : WI.map(QI),
        effects: xR.mapEffects(II.effects, QI).concat(xR.mapEffects(RI.effects, TI)),
        annotations: II.annotations.length ? II.annotations.concat(RI.annotations) : RI.annotations,
        scrollIntoView: II.scrollIntoView || RI.scrollIntoView
      }
    }

    function vR(II, RI, sI) {
      let WI = RI.selection,
        QI = dR(RI.annotations);
      return RI.userEvent && (QI = QI.concat(SR.userEvent.of(RI.userEvent))), {
        changes: RI.changes instanceof LI ? RI.changes : LI.of(RI.changes || [], sI, II.facet(zR)),
        selection: WI && (WI instanceof tI ? WI : tI.single(WI.anchor, WI.head)),
        effects: dR(RI.effects),
        annotations: QI,
        scrollIntoView: !!RI.scrollIntoView
      }
    }

    function KR(II, RI, sI) {
      let WI = vR(II, RI.length ? RI[0] : {}, II.doc.length);
      RI.length && !1 === RI[0].filter && (sI = !1);
      for (let TI = 1; TI < RI.length; TI++) {
        !1 === RI[TI].filter && (sI = !1);
        let QI = !!RI[TI].sequential;
        WI = pR(WI, vR(II, RI[TI], QI ? WI.changes.newLength : II.doc.length), QI)
      }
      let QI = SR.create(II, WI.changes, WI.selection, WI.effects, WI.annotations, WI.scrollIntoView);
      return function(II) {
        let RI = II.startState,
          sI = RI.facet(XR),
          WI = II;
        for (let QI = sI.length - 1; QI >= 0; QI--) {
          let TI = sI[QI](II);
          TI && Object.keys(TI).length && (WI = pR(WI, vR(RI, TI, II.changes.newLength), !0))
        }
        return WI == II ? II : SR.create(RI, II.changes, II.selection, WI.effects, WI.annotations, WI.scrollIntoView)
      }(sI ? function(II) {
        let RI = II.startState,
          sI = !0;
        for (let QI of RI.facet(JR)) {
          let RI = QI(II);
          if (!1 === RI) {
            sI = !1;
            break
          }
          Array.isArray(RI) && (sI = !0 === sI ? RI : HR(sI, RI))
        }
        if (!0 !== sI) {
          let WI, QI;
          if (!1 === sI) QI = II.changes.invertedDesc, WI = LI.empty(RI.doc.length);
          else {
            let RI = II.changes.filter(sI);
            WI = RI.changes, QI = RI.filtered.mapDesc(RI.changes).invertedDesc
          }
          II = SR.create(RI, WI, II.selection && II.selection.map(QI), xR.mapEffects(II.effects, QI), II.annotations, II.scrollIntoView)
        }
        let WI = RI.facet(qR);
        for (let QI = WI.length - 1; QI >= 0; QI--) {
          let sI = WI[QI](II);
          II = sI instanceof SR ? sI : Array.isArray(sI) && 1 == sI.length && sI[0] instanceof SR ? sI[0] : KR(RI, dR(sI), !1)
        }
        return II
      }(QI) : QI)
    }
    SR.time = ER.define(), SR.userEvent = ER.define(), SR.addToHistory = ER.define(), SR.remote = ER.define();
    const rR = [];

    function dR(II) {
      return null == II ? rR : Array.isArray(II) ? II : [II]
    }
    var jR = function(II) {
      return II[II.Word = 0] = "Word", II[II.Space = 1] = "Space", II[II.Other = 2] = "Other", II
    }(jR || (jR = {}));
    const nR = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let ZR;
    try {
      ZR = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (ss) {}

    function LR(II) {
      return RI => {
        if (!/\S/.test(RI)) return jR.Space;
        if (function(II) {
            if (ZR) return ZR.test(II);
            for (let RI = 0; RI < II.length; RI++) {
              let sI = II[RI];
              if (/\w/.test(sI) || sI > "\x80" && (sI.toUpperCase() != sI.toLowerCase() || nR.test(sI))) return !0
            }
            return !1
          }(RI)) return jR.Word;
        for (let sI = 0; sI < II.length; sI++)
          if (RI.indexOf(II[sI]) > -1) return jR.Word;
        return jR.Other
      }
    }
    class CR {
      constructor(II, RI, sI, WI, QI, TI) {
        this.config = II, this.doc = RI, this.selection = sI, this.values = WI, this.status = II.statusTemplate.slice(), this.computeSlot = QI, TI && (TI._state = this);
        for (let eI = 0; eI < this.config.dynamicSlots.length; eI++) OR(this, eI << 1);
        this.computeSlot = null
      }
      field(II) {
        let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          sI = this.config.address[II.id];
        if (null != sI) return OR(this, sI), lR(this, sI);
        if (RI) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
        return KR(this, RI, !0)
      }
      applyTransaction(II) {
        let RI, sI = this.config,
          {
            base: WI,
            compartments: QI
          } = sI;
        for (let eI of II.effects) eI.is(eR.reconfigure) ? (sI && (QI = new Map, sI.compartments.forEach(((II, RI) => QI.set(RI, II))), sI = null), QI.set(eI.value.compartment, eI.value.extension)) : eI.is(xR.reconfigure) ? (sI = null, WI = eI.value) : eI.is(xR.appendConfig) && (sI = null, WI = dR(WI).concat(eI.value));
        if (sI) RI = II.startState.values.slice();
        else {
          sI = MR.resolve(WI, QI, this), RI = new CR(sI, this.doc, this.selection, sI.dynamicSlots.map((() => null)), ((II, RI) => RI.reconfigure(II, this)), null).values
        }
        let TI = II.startState.facet(cR) ? II.newSelection : II.newSelection.asSingle();
        new CR(sI, II.newDoc, TI, RI, ((RI, sI) => sI.update(RI, II)), II)
      }
      replaceSelection(II) {
        return "string" == typeof II && (II = this.toText(II)), this.changeByRange((RI => ({
          changes: {
            from: RI.from,
            to: RI.to,
            insert: II
          },
          range: tI.cursor(RI.from + II.length)
        })))
      }
      changeByRange(II) {
        let RI = this.selection,
          sI = II(RI.AX[0]),
          WI = this.changes(sI.changes),
          QI = [sI.range],
          TI = dR(sI.effects);
        for (let eI = 1; eI < RI.AX.length; eI++) {
          let sI = II(RI.AX[eI]),
            gI = this.changes(sI.changes),
            MI = gI.map(WI);
          for (let II = 0; II < eI; II++) QI[II] = QI[II].map(MI);
          let OI = WI.mapDesc(gI, !0);
          QI.push(sI.range.map(OI)), WI = WI.compose(MI), TI = xR.mapEffects(TI, MI).concat(xR.mapEffects(dR(sI.effects), OI))
        }
        return {
          changes: WI,
          selection: tI.create(QI, RI.mainIndex),
          effects: TI
        }
      }
      changes() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return II instanceof LI ? II : LI.of(II, this.doc.length, this.facet(CR.lineSeparator))
      }
      toText(II) {
        return qI.of(II.split(this.facet(CR.lineSeparator) || jI))
      }
      sliceDoc() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(II, RI, this.lineBreak)
      }
      facet(II) {
        let RI = this.config.address[II.id];
        return null == RI ? II.default : (OR(this, RI), lR(this, RI))
      }
      toJSON(II) {
        let RI = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (II)
          for (let sI in II) {
            let WI = II[sI];
            WI instanceof yI && null != this.config.address[WI.id] && (RI[sI] = WI.spec.toJSON(this.field(II[sI]), this))
          }
        return RI
      }
      static fromJSON(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          sI = arguments.length > 2 ? arguments[2] : void 0;
        if (!II || "string" != typeof II.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let WI = [];
        if (sI)
          for (let QI in sI)
            if (Object.prototype.hasOwnProperty.call(II, QI)) {
              let RI = sI[QI],
                TI = II[QI];
              WI.push(RI.init((II => RI.spec.fromJSON(TI, II))))
            } return CR.create({
          doc: II.doc,
          selection: tI.fromJSON(II.selection),
          extensions: RI.extensions ? WI.concat([RI.extensions]) : WI
        })
      }
      static create() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          RI = MR.resolve(II.extensions || [], new Map),
          sI = II.doc instanceof qI ? II.doc : qI.of((II.doc || "").split(RI.staticFacet(CR.lineSeparator) || jI)),
          WI = II.selection ? II.selection instanceof tI ? II.selection : tI.single(II.selection.anchor, II.selection.head) : tI.single(0);
        return fI(WI, sI.length), RI.staticFacet(cR) || (WI = WI.asSingle()), new CR(RI, sI, WI, RI.dynamicSlots.map((() => null)), ((II, RI) => RI.create(II)), null)
      }
      get tabSize() {
        return this.facet(CR.tabSize)
      }
      get lineBreak() {
        return this.facet(CR.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(wR)
      }
      phrase(II) {
        for (var RI = arguments.length, sI = new Array(RI > 1 ? RI - 1 : 0), WI = 1; WI < RI; WI++) sI[WI - 1] = arguments[WI];
        for (let QI of this.facet(CR.phrases))
          if (Object.prototype.hasOwnProperty.call(QI, II)) {
            II = QI[II];
            break
          } return sI.length && (II = II.replace(/\$(\$|\d*)/g, ((II, RI) => {
          if ("$" == RI) return "$";
          let WI = +(RI || 1);
          return !WI || WI > sI.length ? II : sI[WI - 1]
        }))), II
      }
      languageDataAt(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          WI = [];
        for (let QI of this.facet(AR))
          for (let TI of QI(this, RI, sI)) Object.prototype.hasOwnProperty.call(TI, II) && WI.push(TI[II]);
        return WI
      }
      charCategorizer(II) {
        let RI = this.languageDataAt("wordChars", II);
        return LR(RI.length ? RI[0] : "")
      }
      wordAt(II) {
        let {
          text: RI,
          from: sI,
          length: WI
        } = this.doc.lineAt(II), QI = this.charCategorizer(II), TI = II - sI, eI = II - sI;
        for (; TI > 0;) {
          let II = vI(RI, TI, !1);
          if (QI(RI.slice(II, TI)) != jR.Word) break;
          TI = II
        }
        for (; eI < WI;) {
          let II = vI(RI, eI);
          if (QI(RI.slice(eI, II)) != jR.Word) break;
          eI = II
        }
        return TI == eI ? null : tI.range(TI + sI, eI + sI)
      }
    }

    function FR(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        WI = {};
      for (let QI of II)
        for (let II of Object.keys(QI)) {
          let RI = QI[II],
            TI = WI[II];
          if (void 0 === TI) WI[II] = RI;
          else if (TI === RI || void 0 === RI);
          else {
            if (!Object.hasOwnProperty.call(sI, II)) throw new Error("Config merge conflict for field " + II);
            WI[II] = sI[II](TI, RI)
          }
        }
      for (let QI in RI) void 0 === WI[QI] && (WI[QI] = RI[QI]);
      return WI
    }
    CR.allowMultipleSelections = cR, CR.tabSize = UI.define({
      combine: II => II.length ? II[0] : 4
    }), CR.lineSeparator = zR, CR.readOnly = wR, CR.phrases = UI.define({
      compare(II, RI) {
        let sI = Object.keys(II),
          WI = Object.keys(RI);
        return sI.length == WI.length && sI.every((sI => II[sI] == RI[sI]))
      }
    }), CR.languageData = AR, CR.changeFilter = JR, CR.transactionFilter = qR, CR.transactionExtender = XR, eR.reconfigure = xR.define();
    class iR {
      eq(II) {
        return this == II
      }
      range(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II;
        return VR.create(II, RI, this)
      }
    }

    function mR(II, RI) {
      return II == RI || II.constructor == RI.constructor && II.eq(RI)
    }
    iR.prototype.startSide = iR.prototype.endSide = 0, iR.prototype.point = !1, iR.prototype.mapMode = nI.TrackDel;
    class VR {
      constructor(II, RI, sI) {
        this.from = II, this.to = RI, this.value = sI
      }
      static create(II, RI, sI) {
        return new VR(II, RI, sI)
      }
    }

    function DR(II, RI) {
      return II.from - RI.from || II.value.startSide - RI.value.startSide
    }
    class BR {
      constructor(II, RI, sI, WI) {
        this.from = II, this.to = RI, this.value = sI, this.NMI = WI
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          QI = sI ? this.to : this.from;
        for (let TI = WI, eI = QI.length;;) {
          if (TI == eI) return TI;
          let WI = TI + eI >> 1,
            gI = QI[WI] - II || (sI ? this.value[WI].endSide : this.value[WI].startSide) - RI;
          if (WI == TI) return gI >= 0 ? TI : eI;
          gI >= 0 ? eI = WI : TI = WI + 1
        }
      }
      between(II, RI, sI, WI) {
        for (let QI = this.findIndex(RI, -1e9, !0), TI = this.findIndex(sI, 1e9, !1, QI); QI < TI; QI++)
          if (!1 === WI(this.from[QI] + II, this.to[QI] + II, this.value[QI])) return !1
      }
      map(II, RI) {
        let sI = [],
          WI = [],
          QI = [],
          TI = -1,
          eI = -1;
        for (let gI = 0; gI < this.value.length; gI++) {
          let MI, OI, lI = this.value[gI],
            AI = this.from[gI] + II,
            cI = this.to[gI] + II;
          if (AI == cI) {
            let II = RI.mapPos(AI, lI.startSide, lI.mapMode);
            if (null == II) continue;
            if (MI = OI = II, lI.startSide != lI.endSide && (OI = RI.mapPos(AI, lI.endSide), OI < MI)) continue
          } else if (MI = RI.mapPos(AI, lI.startSide), OI = RI.mapPos(cI, lI.endSide), MI > OI || MI == OI && lI.startSide > 0 && lI.endSide <= 0) continue;
          (OI - MI || lI.endSide - lI.startSide) < 0 || (TI < 0 && (TI = MI), lI.point && (eI = Math.max(eI, OI - MI)), sI.push(lI), WI.push(MI - TI), QI.push(OI - TI))
        }
        return {
          mapped: sI.length ? new BR(WI, QI, sI, eI) : null,
          pos: TI
        }
      }
    }
    class tR {
      constructor(II, RI, sI, WI) {
        this.chunkPos = II, this.chunk = RI, this.nextLayer = sI, this.NMI = WI
      }
      static create(II, RI, sI, WI) {
        return new tR(II, RI, sI, WI)
      }
      get length() {
        let II = this.chunk.length - 1;
        return II < 0 ? 0 : Math.max(this.chunkEnd(II), this.nextLayer.length)
      }
      get size() {
        if (this.SA) return 0;
        let II = this.nextLayer.size;
        for (let RI of this.chunk) II += RI.value.length;
        return II
      }
      chunkEnd(II) {
        return this.chunkPos[II] + this.chunk[II].length
      }
      update(II) {
        let {
          add: RI = [],
          sort: sI = !1,
          filterFrom: WI = 0,
          filterTo: QI = this.length
        } = II, TI = II.filter;
        if (0 == RI.length && !TI) return this;
        if (sI && (RI = RI.slice().sort(DR)), this.SA) return RI.length ? tR.of(RI) : this;
        let eI = new UR(this, null, -1).goto(0),
          gI = 0,
          MI = [],
          OI = new fR;
        for (; eI.value || gI < RI.length;)
          if (gI < RI.length && (eI.from - RI[gI].from || eI.startSide - RI[gI].value.startSide) >= 0) {
            let II = RI[gI++];
            OI.addInner(II.from, II.to, II.value) || MI.push(II)
          } else 1 == eI.rangeIndex && eI.chunkIndex < this.chunk.length && (gI == RI.length || this.chunkEnd(eI.chunkIndex) < RI[gI].from) && (!TI || WI > this.chunkEnd(eI.chunkIndex) || QI < this.chunkPos[eI.chunkIndex]) && OI.addChunk(this.chunkPos[eI.chunkIndex], this.chunk[eI.chunkIndex]) ? eI.nextChunk() : ((!TI || WI > eI.to || QI < eI.from || TI(eI.from, eI.to, eI.value)) && (OI.addInner(eI.from, eI.to, eI.value) || MI.push(VR.create(eI.from, eI.to, eI.value))), eI.next());
        return OI.finishInner(this.nextLayer.SA && !MI.length ? tR.empty : this.nextLayer.update({
          add: MI,
          filter: TI,
          filterFrom: WI,
          filterTo: QI
        }))
      }
      map(II) {
        if (II.empty || this.SA) return this;
        let RI = [],
          sI = [],
          WI = -1;
        for (let TI = 0; TI < this.chunk.length; TI++) {
          let QI = this.chunkPos[TI],
            eI = this.chunk[TI],
            gI = II.touchesRange(QI, QI + eI.length);
          if (!1 === gI) WI = Math.max(WI, eI.NMI), RI.push(eI), sI.push(II.mapPos(QI));
          else if (!0 === gI) {
            let {
              mapped: TI,
              pos: gI
            } = eI.map(QI, II);
            TI && (WI = Math.max(WI, TI.NMI), RI.push(TI), sI.push(gI))
          }
        }
        let QI = this.nextLayer.map(II);
        return 0 == RI.length ? QI : new tR(sI, RI, QI || tR.empty, WI)
      }
      between(II, RI, sI) {
        if (!this.SA) {
          for (let WI = 0; WI < this.chunk.length; WI++) {
            let QI = this.chunkPos[WI],
              TI = this.chunk[WI];
            if (RI >= QI && II <= QI + TI.length && !1 === TI.between(QI, II - QI, RI - QI, sI)) return
          }
          this.nextLayer.between(II, RI, sI)
        }
      }
      iter() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return GR.from([this]).goto(II)
      }
      get SA() {
        return this.nextLayer == this
      }
      static iter(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return GR.from(II).goto(RI)
      }
      static compare(II, RI, sI, WI) {
        let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          TI = II.filter((II => II.NMI > 0 || !II.SA && II.NMI >= QI)),
          eI = RI.filter((II => II.NMI > 0 || !II.SA && II.NMI >= QI)),
          gI = YR(TI, eI, sI),
          MI = new NR(TI, gI, QI),
          OI = new NR(eI, gI, QI);
        sI.iterGaps(((II, RI, sI) => aR(MI, II, OI, RI, sI, WI))), sI.empty && 0 == sI.length && aR(MI, 0, OI, 0, 0, WI)
      }
      static eq(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          WI = arguments.length > 3 ? arguments[3] : void 0;
        null == WI && (WI = 999999999);
        let QI = II.filter((II => !II.SA && RI.indexOf(II) < 0)),
          TI = RI.filter((RI => !RI.SA && II.indexOf(RI) < 0));
        if (QI.length != TI.length) return !1;
        if (!QI.length) return !0;
        let eI = YR(QI, TI),
          gI = new NR(QI, eI, 0).goto(sI),
          MI = new NR(TI, eI, 0).goto(sI);
        for (;;) {
          if (gI.to != MI.to || !oR(gI.active, MI.active) || gI.point && (!MI.point || !mR(gI.point, MI.point))) return !1;
          if (gI.to > WI) return !0;
          gI.next(), MI.next()
        }
      }
      static spans(II, RI, sI, WI) {
        let QI = new NR(II, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(RI),
          TI = RI,
          eI = QI.openStart;
        for (;;) {
          let II = Math.min(QI.to, sI);
          if (QI.point) {
            let sI = QI.activeForPoint(QI.to),
              gI = QI.pointFrom < RI ? sI.length + 1 : QI.point.startSide < 0 ? sI.length : Math.min(sI.length, eI);
            WI.point(TI, II, QI.point, sI, gI, QI.pointRank), eI = Math.min(QI.openEnd(II), sI.length)
          } else II > TI && (WI.span(TI, II, QI.active, eI), eI = QI.openEnd(II));
          if (QI.to > sI) return eI + (QI.point && QI.to > sI ? 1 : 0);
          TI = QI.to, QI.next()
        }
      }
      static of (II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          sI = new fR;
        for (let WI of II instanceof VR ? [II] : RI ? function(II) {
            if (II.length > 1)
              for (let RI = II[0], sI = 1; sI < II.length; sI++) {
                let WI = II[sI];
                if (DR(RI, WI) > 0) return II.slice().sort(DR);
                RI = WI
              }
            return II
          }(II) : II) sI.add(WI.from, WI.to, WI.value);
        return sI.finish()
      }
      static join(II) {
        if (!II.length) return tR.empty;
        let RI = II[II.length - 1];
        for (let sI = II.length - 2; sI >= 0; sI--)
          for (let WI = II[sI]; WI != tR.empty; WI = WI.nextLayer) RI = new tR(WI.chunkPos, WI.chunk, RI, Math.max(WI.NMI, RI.NMI));
        return RI
      }
    }
    tR.empty = new tR([], [], null, -1), tR.empty.nextLayer = tR.empty;
    class fR {
      finishChunk(II) {
        this.chunks.push(new BR(this.from, this.to, this.value, this.NMI)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.NMI), this.NMI = -1, II && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.NMI = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(II, RI, sI) {
        this.addInner(II, RI, sI) || (this.nextLayer || (this.nextLayer = new fR)).add(II, RI, sI)
      }
      addInner(II, RI, sI) {
        let WI = II - this.lastTo || sI.startSide - this.last.endSide;
        if (WI <= 0 && (II - this.lastFrom || sI.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(WI < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = II), this.from.push(II - this.chunkStart), this.to.push(RI - this.chunkStart), this.last = sI, this.lastFrom = II, this.lastTo = RI, this.value.push(sI), sI.point && (this.NMI = Math.max(this.NMI, RI - II)), !0)
      }
      addChunk(II, RI) {
        if ((II - this.lastTo || RI.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, RI.NMI), this.chunks.push(RI), this.chunkPos.push(II);
        let sI = RI.value.length - 1;
        return this.last = RI.value[sI], this.lastFrom = RI.from[sI] + II, this.lastTo = RI.to[sI] + II, !0
      }
      finish() {
        return this.finishInner(tR.empty)
      }
      finishInner(II) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return II;
        let RI = tR.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(II) : II, this.setMaxPoint);
        return this.from = null, RI
      }
    }

    function YR(II, RI, sI) {
      let WI = new Map;
      for (let TI of II)
        for (let II = 0; II < TI.chunk.length; II++) TI.chunk[II].NMI <= 0 && WI.set(TI.chunk[II], TI.chunkPos[II]);
      let QI = new Set;
      for (let TI of RI)
        for (let II = 0; II < TI.chunk.length; II++) {
          let RI = WI.get(TI.chunk[II]);
          null == RI || (sI ? sI.mapPos(RI) : RI) != TI.chunkPos[II] || (null === sI || void 0 === sI ? void 0 : sI.touchesRange(RI, RI + TI.chunk[II].length)) || QI.add(TI.chunk[II])
        }
      return QI
    }
    class UR {
      constructor(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = II, this.skip = RI, this.aMI = sI, this.rank = WI
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(II, RI, !1), this
      }
      gotoInner(II, RI, sI) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let RI = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(RI) || this.layer.chunkEnd(this.chunkIndex) < II || RI.NMI < this.aMI)) break;
          this.chunkIndex++, sI = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let WI = this.layer.chunk[this.chunkIndex].findIndex(II - this.layer.chunkPos[this.chunkIndex], RI, !0);
          (!sI || this.rangeIndex < WI) && this.setRangeIndex(WI)
        }
        this.next()
      }
      forward(II, RI) {
        (this.to - II || this.endSide - RI) < 0 && this.gotoInner(II, RI, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let II = this.layer.chunkPos[this.chunkIndex],
              RI = this.layer.chunk[this.chunkIndex],
              sI = II + RI.from[this.rangeIndex];
            if (this.from = sI, this.to = II + RI.to[this.rangeIndex], this.value = RI.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.aMI < 0 || this.value.point && this.to - this.from >= this.aMI) break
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
    class GR {
      constructor(II) {
        this.heap = II
      }
      static from(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          WI = [];
        for (let QI = 0; QI < II.length; QI++)
          for (let TI = II[QI]; !TI.SA; TI = TI.nextLayer) TI.NMI >= sI && WI.push(new UR(TI, RI, sI, QI));
        return 1 == WI.length ? WI[0] : new GR(WI)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let sI of this.heap) sI.goto(II, RI);
        for (let sI = this.heap.length >> 1; sI >= 0; sI--) uR(this.heap, sI);
        return this.next(), this
      }
      forward(II, RI) {
        for (let sI of this.heap) sI.forward(II, RI);
        for (let sI = this.heap.length >> 1; sI >= 0; sI--) uR(this.heap, sI);
        (this.to - II || this.value.endSide - RI) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let II = this.heap[0];
          this.from = II.from, this.to = II.to, this.value = II.value, this.rank = II.rank, II.value && II.next(), uR(this.heap, 0)
        }
      }
    }

    function uR(II, RI) {
      for (let sI = II[RI];;) {
        let WI = 1 + (RI << 1);
        if (WI >= II.length) break;
        let QI = II[WI];
        if (WI + 1 < II.length && QI.compare(II[WI + 1]) >= 0 && (QI = II[WI + 1], WI++), sI.compare(QI) < 0) break;
        II[WI] = sI, II[RI] = QI, RI = WI
      }
    }
    class NR {
      constructor(II, RI, sI) {
        this.aMI = sI, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = GR.from(II, RI, sI)
      }
      goto(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(II, RI), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = II, this.endSide = RI, this.openStart = -1, this.next(), this
      }
      forward(II, RI) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - II || this.active[this.minActive].endSide - RI) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(II, RI)
      }
      removeActive(II) {
        PR(this.active, II), PR(this.activeTo, II), PR(this.activeRank, II), this.minActive = hR(this.active, this.activeTo)
      }
      addActive(II) {
        let RI = 0,
          {
            value: sI,
            to: WI,
            rank: QI
          } = this.cursor;
        for (; RI < this.activeRank.length && (QI - this.activeRank[RI] || WI - this.activeTo[RI]) > 0;) RI++;
        yR(this.active, RI, sI), yR(this.activeTo, RI, WI), yR(this.activeRank, RI, QI), II && yR(II, RI, this.cursor.from), this.minActive = hR(this.active, this.activeTo)
      }
      next() {
        let II = this.to,
          RI = this.point;
        this.point = null;
        let sI = this.openStart < 0 ? [] : null;
        for (;;) {
          let WI = this.minActive;
          if (WI > -1 && (this.activeTo[WI] - this.cursor.from || this.active[WI].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[WI] > II) {
              this.to = this.activeTo[WI], this.endSide = this.active[WI].endSide;
              break
            }
            this.removeActive(WI), sI && PR(sI, WI)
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
                if (!(RI && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = II, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = II.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(sI), this.cursor.next()
            }
          }
        }
        if (sI) {
          this.openStart = 0;
          for (let RI = sI.length - 1; RI >= 0 && sI[RI] < II; RI--) this.openStart++
        }
      }
      activeForPoint(II) {
        if (!this.active.length) return this.active;
        let RI = [];
        for (let sI = this.active.length - 1; sI >= 0 && !(this.activeRank[sI] < this.pointRank); sI--)(this.activeTo[sI] > II || this.activeTo[sI] == II && this.active[sI].endSide >= this.point.endSide) && RI.push(this.active[sI]);
        return RI.reverse()
      }
      openEnd(II) {
        let RI = 0;
        for (let sI = this.activeTo.length - 1; sI >= 0 && this.activeTo[sI] > II; sI--) RI++;
        return RI
      }
    }

    function aR(II, RI, sI, WI, QI, TI) {
      II.goto(RI), sI.goto(WI);
      let eI = WI + QI,
        gI = WI,
        MI = WI - RI,
        OI = !!TI.boundChange;
      for (let lI = !1;;) {
        let RI = II.to + MI - sI.to,
          WI = RI || II.endSide - sI.endSide,
          QI = WI < 0 ? II.to + MI : sI.to,
          AI = Math.min(QI, eI);
        if (II.point || sI.point ? (II.point && sI.point && mR(II.point, sI.point) && oR(II.activeForPoint(II.to), sI.activeForPoint(sI.to)) || TI.comparePoint(gI, AI, II.point, sI.point), lI = !1) : (lI && TI.boundChange(gI), AI > gI && !oR(II.active, sI.active) && TI.compareRange(gI, AI, II.active, sI.active), OI && AI < eI && (RI || II.openEnd(QI) != sI.openEnd(QI)) && (lI = !0)), QI > eI) break;
        gI = QI, WI <= 0 && II.next(), WI >= 0 && sI.next()
      }
    }

    function oR(II, RI) {
      if (II.length != RI.length) return !1;
      for (let sI = 0; sI < II.length; sI++)
        if (II[sI] != RI[sI] && !mR(II[sI], RI[sI])) return !1;
      return !0
    }

    function PR(II, RI) {
      for (let sI = RI, WI = II.length - 1; sI < WI; sI++) II[sI] = II[sI + 1];
      II.pop()
    }

    function yR(II, RI, sI) {
      for (let WI = II.length - 1; WI >= RI; WI--) II[WI + 1] = II[WI];
      II[RI] = sI
    }

    function hR(II, RI) {
      let sI = -1,
        WI = 1e9;
      for (let QI = 0; QI < RI.length; QI++)(RI[QI] - WI || II[QI].endSide - II[sI].endSide) < 0 && (sI = QI, WI = RI[QI]);
      return sI
    }

    function Is(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : II.length,
        WI = 0;
      for (let QI = 0; QI < sI && QI < II.length;) 9 == II.charCodeAt(QI) ? (WI += RI - WI % RI, QI++) : (WI++, QI = vI(II, QI));
      return WI
    }

    function Rs(II, RI, sI, WI) {
      for (let QI = 0, TI = 0;;) {
        if (TI >= RI) return QI;
        if (QI == II.length) break;
        TI += 9 == II.charCodeAt(QI) ? sI - TI % sI : 1, QI = vI(II, QI)
      }
      return !0 === WI ? -1 : II.length
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);