export const id = 657;
export const ids = [657];
export const modules = {
  57227: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => LJ,
      d: () => rP,
      ChangeSet: () => XP,
      e: () => mJ,
      g: () => dP,
      k: () => oJ,
      n: () => QP,
      o: () => OP,
      s: () => fJ,
      z: () => dJ,
      w: () => KJ,
      A: () => cJ,
      D: () => nJ,
      H: () => EP,
      J: () => zP,
      L: () => DJ,
      P: () => YP,
      R: () => WP,
      U: () => NJ,
      X: () => PR,
      Y: () => aP,
      _: () => JR,
      cb: () => iP
    });
    let AP = [],
      fP = [];

    function sP(PP) {
      if (PP < 768) return !1;
      for (let JP = 0, RP = AP.length;;) {
        let sP = JP + RP >> 1;
        if (PP < AP[sP]) RP = sP;
        else {
          if (!(PP >= fP[sP])) return !0;
          JP = sP + 1
        }
        if (JP == RP) return !1
      }
    }

    function SP(PP) {
      return PP >= 127462 && PP <= 127487
    }(() => {
      let PP = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((PP => PP ? parseInt(PP, 36) : 1));
      for (let JP = 0, RP = 0; JP < PP.length; JP++)(JP % 2 ? fP : AP).push(RP += PP[JP])
    })();
    const GP = 8205;

    function lP(PP, JP) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? wP : IP)(PP, JP, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function wP(PP, JP, RP) {
      if (JP == PP.length) return JP;
      JP && jP(PP.charCodeAt(JP)) && vP(PP.charCodeAt(JP - 1)) && JP--;
      let AP = gP(PP, JP);
      for (JP += yP(AP); JP < PP.length;) {
        let fP = gP(PP, JP);
        if (AP == GP || fP == GP || RP && sP(fP)) JP += yP(fP), AP = fP;
        else {
          if (!SP(fP)) break;
          {
            let RP = 0,
              AP = JP - 2;
            for (; AP >= 0 && SP(gP(PP, AP));) RP++, AP -= 2;
            if (RP % 2 == 0) break;
            JP += 2
          }
        }
      }
      return JP
    }

    function IP(PP, JP, RP) {
      for (; JP > 0;) {
        let AP = wP(PP, JP - 2, RP);
        if (AP < JP) return AP;
        JP--
      }
      return 0
    }

    function gP(PP, JP) {
      let RP = PP.charCodeAt(JP);
      if (!vP(RP) || JP + 1 == PP.length) return RP;
      let AP = PP.charCodeAt(JP + 1);
      return jP(AP) ? AP - 56320 + (RP - 55296 << 10) + 65536 : RP
    }

    function jP(PP) {
      return PP >= 56320 && PP < 57344
    }

    function vP(PP) {
      return PP >= 55296 && PP < 56320
    }

    function yP(PP) {
      return PP < 65536 ? 1 : 2
    }
    class zP {
      lineAt(PP) {
        if (PP < 0 || PP > this.length) throw new RangeError(`Invalid position ${PP} in document of length ${this.length}`);
        return this.lineInner(PP, !1, 1, 0)
      }
      line(PP) {
        if (PP < 1 || PP > this.lines) throw new RangeError(`Invalid line number ${PP} in ${this.lines}-line document`);
        return this.lineInner(PP, !0, 1, 0)
      }
      replace(PP, JP, RP) {
        [PP, JP] = hP(this, PP, JP);
        let AP = [];
        return this.decompose(0, PP, AP, 2), RP.length && RP.decompose(0, RP.length, AP, 3), this.decompose(JP, this.length, AP, 1), xP.from(AP, this.length - (JP - PP) + RP.length)
      }
      append(PP) {
        return this.replace(this.length, this.length, PP)
      }
      slice(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [PP, JP] = hP(this, PP, JP);
        let RP = [];
        return this.decompose(PP, JP, RP, 0), xP.from(RP, JP - PP)
      }
      eq(PP) {
        if (PP == this) return !0;
        if (PP.length != this.length || PP.lines != this.lines) return !1;
        let JP = this.scanIdentical(PP, 1),
          RP = this.length - this.scanIdentical(PP, -1),
          AP = new ZP(this),
          fP = new ZP(PP);
        for (let sP = JP, SP = JP;;) {
          if (AP.next(sP), fP.next(sP), sP = 0, AP.lineBreak != fP.lineBreak || AP.done != fP.done || AP.value != fP.value) return !1;
          if (SP += AP.value.length, AP.done || SP >= RP) return !0
        }
      }
      iter() {
        return new ZP(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new nP(this, PP, JP)
      }
      iterLines(PP, JP) {
        let RP;
        if (null == PP) RP = this.iter();
        else {
          null == JP && (JP = this.lines + 1);
          let AP = this.line(PP).from;
          RP = this.iterRange(AP, Math.max(AP, JP == this.lines + 1 ? this.length : JP <= 1 ? 0 : this.line(JP - 1).to))
        }
        return new DP(RP)
      }
      toString() {
        return this.sliceString(0)
      }
      toJSON() {
        let PP = [];
        return this.flatten(PP), PP
      }
      constructor() {}
      static of (PP) {
        if (0 == PP.length) throw new RangeError("A document must have at least one line");
        return 1 != PP.length || PP[0] ? PP.length <= 32 ? new pP(PP) : xP.from(pP.split(PP, [])) : zP.empty
      }
    }
    class pP extends zP {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(PP) {
          let JP = -1;
          for (let RP of PP) JP += RP.length + 1;
          return JP
        }(PP);
        super(), this.text = PP, this.length = JP
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(PP, JP, RP, AP) {
        for (let fP = 0;; fP++) {
          let sP = this.text[fP],
            SP = AP + sP.length;
          if ((JP ? RP : SP) >= PP) return new TP(AP, SP, RP, sP);
          AP = SP + 1, RP++
        }
      }
      decompose(PP, JP, RP, AP) {
        let fP = PP <= 0 && JP >= this.length ? this : new pP(HP(this.text, PP, JP), Math.min(JP, this.length) - Math.max(0, PP));
        if (1 & AP) {
          let PP = RP.pop(),
            JP = LP(fP.text, PP.text.slice(), 0, fP.length);
          if (JP.length <= 32) RP.push(new pP(JP, PP.length + fP.length));
          else {
            let PP = JP.length >> 1;
            RP.push(new pP(JP.slice(0, PP)), new pP(JP.slice(PP)))
          }
        } else RP.push(fP)
      }
      replace(PP, JP, RP) {
        if (!(RP instanceof pP)) return super.replace(PP, JP, RP);
        [PP, JP] = hP(this, PP, JP);
        let AP = LP(this.text, LP(RP.text, HP(this.text, 0, PP)), JP),
          fP = this.length + RP.length - (JP - PP);
        return AP.length <= 32 ? new pP(AP, fP) : xP.from(pP.split(AP, []), fP)
      }
      sliceString(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [PP, JP] = hP(this, PP, JP);
        let AP = "";
        for (let fP = 0, sP = 0; fP <= JP && sP < this.text.length; sP++) {
          let SP = this.text[sP],
            GP = fP + SP.length;
          fP > PP && sP && (AP += RP), PP < GP && JP > fP && (AP += SP.slice(Math.max(0, PP - fP), JP - fP)), fP = GP + 1
        }
        return AP
      }
      flatten(PP) {
        for (let JP of this.text) PP.push(JP)
      }
      scanIdentical() {
        return 0
      }
      static split(PP, JP) {
        let RP = [],
          AP = -1;
        for (let fP of PP) RP.push(fP), AP += fP.length + 1, 32 == RP.length && (JP.push(new pP(RP, AP)), RP = [], AP = -1);
        return AP > -1 && JP.push(new pP(RP, AP)), JP
      }
    }
    class xP extends zP {
      constructor(PP, JP) {
        super(), this.children = PP, this.length = JP, this.lines = 0;
        for (let RP of PP) this.lines += RP.lines
      }
      lineInner(PP, JP, RP, AP) {
        for (let fP = 0;; fP++) {
          let sP = this.children[fP],
            SP = AP + sP.length,
            GP = RP + sP.lines - 1;
          if ((JP ? GP : SP) >= PP) return sP.lineInner(PP, JP, RP, AP);
          AP = SP + 1, RP = GP + 1
        }
      }
      decompose(PP, JP, RP, AP) {
        for (let fP = 0, sP = 0; sP <= JP && fP < this.children.length; fP++) {
          let SP = this.children[fP],
            GP = sP + SP.length;
          if (PP <= GP && JP >= sP) {
            let fP = AP & ((sP <= PP ? 1 : 0) | (GP >= JP ? 2 : 0));
            sP >= PP && GP <= JP && !fP ? RP.push(SP) : SP.decompose(PP - sP, JP - sP, RP, fP)
          }
          sP = GP + 1
        }
      }
      replace(PP, JP, RP) {
        if ([PP, JP] = hP(this, PP, JP), RP.lines < this.lines)
          for (let AP = 0, fP = 0; AP < this.children.length; AP++) {
            let sP = this.children[AP],
              SP = fP + sP.length;
            if (PP >= fP && JP <= SP) {
              let GP = sP.replace(PP - fP, JP - fP, RP),
                lP = this.lines - sP.lines + GP.lines;
              if (GP.lines < lP >> 4 && GP.lines > lP >> 6) {
                let fP = this.children.slice();
                return fP[AP] = GP, new xP(fP, this.length - (JP - PP) + RP.length)
              }
              return super.replace(fP, SP, GP)
            }
            fP = SP + 1
          }
        return super.replace(PP, JP, RP)
      }
      sliceString(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [PP, JP] = hP(this, PP, JP);
        let AP = "";
        for (let fP = 0, sP = 0; fP < this.children.length && sP <= JP; fP++) {
          let SP = this.children[fP],
            GP = sP + SP.length;
          sP > PP && fP && (AP += RP), PP < GP && JP > sP && (AP += SP.sliceString(PP - sP, JP - sP, RP)), sP = GP + 1
        }
        return AP
      }
      flatten(PP) {
        for (let JP of this.children) JP.flatten(PP)
      }
      scanIdentical(PP, JP) {
        if (!(PP instanceof xP)) return 0;
        let RP = 0,
          [AP, fP, sP, SP] = JP > 0 ? [0, 0, this.children.length, PP.children.length] : [this.children.length - 1, PP.children.length - 1, -1, -1];
        for (;; AP += JP, fP += JP) {
          if (AP == sP || fP == SP) return RP;
          let GP = this.children[AP],
            lP = PP.children[fP];
          if (GP != lP) return RP + GP.scanIdentical(lP, JP);
          RP += GP.length + 1
        }
      }
      static from(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PP.reduce(((PP, JP) => PP + JP.length + 1), -1),
          RP = 0;
        for (let jP of PP) RP += jP.lines;
        if (RP < 32) {
          let RP = [];
          for (let JP of PP) JP.flatten(RP);
          return new pP(RP, JP)
        }
        let AP = Math.max(32, RP >> 5),
          fP = AP << 1,
          sP = AP >> 1,
          SP = [],
          GP = 0,
          lP = -1,
          wP = [];

        function IP(PP) {
          let JP;
          if (PP.lines > fP && PP instanceof xP)
            for (let RP of PP.children) IP(RP);
          else PP.lines > sP && (GP > sP || !GP) ? (gP(), SP.push(PP)) : PP instanceof pP && GP && (JP = wP[wP.length - 1]) instanceof pP && PP.lines + JP.lines <= 32 ? (GP += PP.lines, lP += PP.length + 1, wP[wP.length - 1] = new pP(JP.text.concat(PP.text), JP.length + 1 + PP.length)) : (GP + PP.lines > AP && gP(), GP += PP.lines, lP += PP.length + 1, wP.push(PP))
        }

        function gP() {
          0 != GP && (SP.push(1 == wP.length ? wP[0] : xP.from(wP, lP)), lP = -1, GP = wP.length = 0)
        }
        for (let jP of PP) IP(jP);
        return gP(), 1 == SP.length ? SP[0] : new xP(SP, JP)
      }
    }

    function LP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let fP = 0, sP = 0, SP = !0; sP < PP.length && fP <= AP; sP++) {
        let GP = PP[sP],
          lP = fP + GP.length;
        lP >= RP && (lP > AP && (GP = GP.slice(0, AP - fP)), fP < RP && (GP = GP.slice(RP - fP)), SP ? (JP[JP.length - 1] += GP, SP = !1) : JP.push(GP)), fP = lP + 1
      }
      return JP
    }

    function HP(PP, JP, RP) {
      return LP(PP, [""], JP, RP)
    }
    zP.empty = new pP([""], 0);
    class ZP {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = JP, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [PP], this.offsets = [JP > 0 ? 1 : (PP instanceof pP ? PP.text.length : PP.children.length) << 1]
      }
      nextInner(PP, JP) {
        for (this.done = this.lineBreak = !1;;) {
          let RP = this.nodes.length - 1,
            AP = this.nodes[RP],
            fP = this.offsets[RP],
            sP = fP >> 1,
            SP = AP instanceof pP ? AP.text.length : AP.children.length;
          if (sP == (JP > 0 ? SP : 0)) {
            if (0 == RP) return this.done = !0, this.value = "", this;
            JP > 0 && this.offsets[RP - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & fP) == (JP > 0 ? 0 : 1)) {
            if (this.offsets[RP] += JP, 0 == PP) return this.lineBreak = !0, this.value = "\n", this;
            PP--
          } else if (AP instanceof pP) {
            let fP = AP.text[sP + (JP < 0 ? -1 : 0)];
            if (this.offsets[RP] += JP, fP.length > Math.max(0, PP)) return this.value = 0 == PP ? fP : JP > 0 ? fP.slice(PP) : fP.slice(0, fP.length - PP), this;
            PP -= fP.length
          } else {
            let fP = AP.children[sP + (JP < 0 ? -1 : 0)];
            PP > fP.length ? (PP -= fP.length, this.offsets[RP] += JP) : (JP < 0 && this.offsets[RP]--, this.nodes.push(fP), this.offsets.push(JP > 0 ? 1 : (fP instanceof pP ? fP.text.length : fP.children.length) << 1))
          }
        }
      }
      next() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return PP < 0 && (this.nextInner(-PP, -this.dir), PP = this.value.length), this.nextInner(PP, this.dir)
      }
    }
    class nP {
      constructor(PP, JP, RP) {
        this.value = "", this.done = !1, this.cursor = new ZP(PP, JP > RP ? -1 : 1), this.pos = JP > RP ? PP.length : 0, this.from = Math.min(JP, RP), this.to = Math.max(JP, RP)
      }
      nextInner(PP, JP) {
        if (JP < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        PP += Math.max(0, JP < 0 ? this.pos - this.to : this.from - this.pos);
        let RP = JP < 0 ? this.pos - this.from : this.to - this.pos;
        PP > RP && (PP = RP), RP -= PP;
        let {
          value: AP
        } = this.cursor.next(PP);
        return this.pos += (AP.length + PP) * JP, this.value = AP.length <= RP ? AP : JP < 0 ? AP.slice(AP.length - RP) : AP.slice(0, RP), this.done = !this.value, this
      }
      next() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return PP < 0 ? PP = Math.max(PP, this.from - this.pos) : PP > 0 && (PP = Math.min(PP, this.to - this.pos)), this.nextInner(PP, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class DP {
      constructor(PP) {
        this.inner = PP, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: JP,
            lineBreak: RP,
            value: AP
          } = this.inner.next(PP);
        return JP && this.afterBreak ? (this.value = "", this.afterBreak = !1) : JP ? (this.done = !0, this.value = "") : RP ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = AP, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (zP.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, ZP.prototype[Symbol.iterator] = nP.prototype[Symbol.iterator] = DP.prototype[Symbol.iterator] = function() {
      return this
    });
    class TP {
      constructor(PP, JP, RP, AP) {
        this.from = PP, this.to = JP, this.number = RP, this.text = AP
      }
      get length() {
        return this.to - this.from
      }
    }

    function hP(PP, JP, RP) {
      return [JP = Math.max(0, Math.min(PP.length, JP)), Math.max(JP, Math.min(PP.length, RP))]
    }

    function aP(PP, JP) {
      return lP(PP, JP, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function YP(PP, JP) {
      let RP = PP.charCodeAt(JP);
      if (!((AP = RP) >= 55296 && AP < 56320) || JP + 1 == PP.length) return RP;
      var AP;
      let fP = PP.charCodeAt(JP + 1);
      return function(PP) {
        return PP >= 56320 && PP < 57344
      }(fP) ? fP - 56320 + (RP - 55296 << 10) + 65536 : RP
    }

    function iP(PP) {
      return PP <= 65535 ? String.fromCharCode(PP) : (PP -= 65536, String.fromCharCode(55296 + (PP >> 10), 56320 + (1023 & PP)))
    }

    function WP(PP) {
      return PP < 65536 ? 1 : 2
    }
    const mP = /\r\n?|\n/;
    var OP = function(PP) {
      return PP[PP.Simple = 0] = "Simple", PP[PP.TrackDel = 1] = "TrackDel", PP[PP.TrackBefore = 2] = "TrackBefore", PP[PP.TrackAfter = 3] = "TrackAfter", PP
    }(OP || (OP = {}));
    class rP {
      constructor(PP) {
        this.sections = PP
      }
      get length() {
        let PP = 0;
        for (let JP = 0; JP < this.sections.length; JP += 2) PP += this.sections[JP];
        return PP
      }
      get newLength() {
        let PP = 0;
        for (let JP = 0; JP < this.sections.length; JP += 2) {
          let RP = this.sections[JP + 1];
          PP += RP < 0 ? this.sections[JP] : RP
        }
        return PP
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(PP) {
        for (let JP = 0, RP = 0, AP = 0; JP < this.sections.length;) {
          let fP = this.sections[JP++],
            sP = this.sections[JP++];
          sP < 0 ? (PP(RP, AP, fP), AP += fP) : AP += sP, RP += fP
        }
      }
      iterChangedRanges(PP) {
        cP(this, PP, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let PP = [];
        for (let JP = 0; JP < this.sections.length;) {
          let RP = this.sections[JP++],
            AP = this.sections[JP++];
          AP < 0 ? PP.push(RP, AP) : PP.push(AP, RP)
        }
        return new rP(PP)
      }
      composeDesc(PP) {
        return this.empty ? PP : PP.empty ? this : kP(this, PP)
      }
      mapDesc(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return PP.empty ? this : FP(this, PP, JP)
      }
      mapPos(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : OP.Simple,
          AP = 0,
          fP = 0;
        for (let sP = 0; sP < this.sections.length;) {
          let SP = this.sections[sP++],
            GP = this.sections[sP++],
            lP = AP + SP;
          if (GP < 0) {
            if (lP > PP) return fP + (PP - AP);
            fP += SP
          } else {
            if (RP != OP.Simple && lP >= PP && (RP == OP.TrackDel && AP < PP && lP > PP || RP == OP.TrackBefore && AP < PP || RP == OP.TrackAfter && lP > PP)) return null;
            if (lP > PP || lP == PP && JP < 0 && !SP) return PP == AP || JP < 0 ? fP : fP + GP;
            fP += GP
          }
          AP = lP
        }
        if (PP > AP) throw new RangeError(`Position ${PP} is out of range for changeset of length ${AP}`);
        return fP
      }
      touchesRange(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PP;
        for (let RP = 0, AP = 0; RP < this.sections.length && AP <= JP;) {
          let fP = AP + this.sections[RP++];
          if (this.sections[RP++] >= 0 && AP <= JP && fP >= PP) return !(AP < PP && fP > JP) || "cover";
          AP = fP
        }
        return !1
      }
      toString() {
        let PP = "";
        for (let JP = 0; JP < this.sections.length;) {
          let RP = this.sections[JP++],
            AP = this.sections[JP++];
          PP += (PP ? " " : "") + RP + (AP >= 0 ? ":" + AP : "")
        }
        return PP
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(PP) {
        if (!Array.isArray(PP) || PP.length % 2 || PP.some((PP => "number" != typeof PP))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new rP(PP)
      }
      static create(PP) {
        return new rP(PP)
      }
    }
    class XP extends rP {
      constructor(PP, JP) {
        super(PP), this.inserted = JP
      }
      apply(PP) {
        if (this.length != PP.length) throw new RangeError("Applying change set to a document with the wrong length");
        return cP(this, ((JP, RP, AP, fP, sP) => PP = PP.replace(AP, AP + (RP - JP), sP)), !1), PP
      }
      mapDesc(PP) {
        return FP(this, PP, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(PP) {
        let JP = this.sections.slice(),
          RP = [];
        for (let AP = 0, fP = 0; AP < JP.length; AP += 2) {
          let sP = JP[AP],
            SP = JP[AP + 1];
          if (SP >= 0) {
            JP[AP] = SP, JP[AP + 1] = sP;
            let GP = AP >> 1;
            for (; RP.length < GP;) RP.push(zP.empty);
            RP.push(sP ? PP.slice(fP, fP + sP) : zP.empty)
          }
          fP += sP
        }
        return new XP(JP, RP)
      }
      compose(PP) {
        return this.empty ? PP : PP.empty ? this : kP(this, PP, !0)
      }
      map(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return PP.empty ? this : FP(this, PP, JP, !0)
      }
      iterChanges(PP) {
        cP(this, PP, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return rP.create(this.sections)
      }
      filter(PP) {
        let JP = [],
          RP = [],
          AP = [],
          fP = new qP(this);
        PP: for (let sP = 0, SP = 0;;) {
          let GP = sP == PP.length ? 1e9 : PP[sP++];
          for (; SP < GP || SP == GP && 0 == fP.len;) {
            if (fP.done) break PP;
            let PP = Math.min(fP.len, GP - SP);
            oP(AP, PP, -1);
            let sP = -1 == fP.ins ? -1 : 0 == fP.off ? fP.ins : 0;
            oP(JP, PP, sP), sP > 0 && NP(RP, JP, fP.text), fP.forward(PP), SP += PP
          }
          let lP = PP[sP++];
          for (; SP < lP;) {
            if (fP.done) break PP;
            let PP = Math.min(fP.len, lP - SP);
            oP(JP, PP, -1), oP(AP, PP, -1 == fP.ins ? -1 : 0 == fP.off ? fP.ins : 0), fP.forward(PP), SP += PP
          }
        }
        return {
          changes: new XP(JP, RP),
          filtered: rP.create(AP)
        }
      }
      toJSON() {
        let PP = [];
        for (let JP = 0; JP < this.sections.length; JP += 2) {
          let RP = this.sections[JP],
            AP = this.sections[JP + 1];
          AP < 0 ? PP.push(RP) : 0 == AP ? PP.push([RP]) : PP.push([RP].concat(this.inserted[JP >> 1].toJSON()))
        }
        return PP
      }
      static of (PP, JP, RP) {
        let AP = [],
          fP = [],
          sP = 0,
          SP = null;

        function GP() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !AP.length) return;
          sP < JP && oP(AP, JP - sP, -1);
          let PP = new XP(AP, fP);
          SP = SP ? SP.compose(PP.map(SP)) : PP, AP = [], fP = [], sP = 0
        }
        return function PP(lP) {
          if (Array.isArray(lP))
            for (let JP of lP) PP(JP);
          else if (lP instanceof XP) {
            if (lP.length != JP) throw new RangeError(`Mismatched change set length (got ${lP.length}, expected ${JP})`);
            GP(), SP = SP ? SP.compose(lP.map(SP)) : lP
          } else {
            let {
              from: PP,
              to: SP = PP,
              insert: wP
            } = lP;
            if (PP > SP || PP < 0 || SP > JP) throw new RangeError(`Invalid change range ${PP} to ${SP} (in doc of length ${JP})`);
            let IP = wP ? "string" == typeof wP ? zP.of(wP.split(RP || mP)) : wP : zP.empty,
              gP = IP.length;
            if (PP == SP && 0 == gP) return;
            PP < sP && GP(), PP > sP && oP(AP, PP - sP, -1), oP(AP, SP - PP, gP), NP(fP, AP, IP), sP = SP
          }
        }(PP), GP(!SP), SP
      }
      static empty(PP) {
        return new XP(PP ? [PP, -1] : [], [])
      }
      static fromJSON(PP) {
        if (!Array.isArray(PP)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let JP = [],
          RP = [];
        for (let AP = 0; AP < PP.length; AP++) {
          let fP = PP[AP];
          if ("number" == typeof fP) JP.push(fP, -1);
          else {
            if (!Array.isArray(fP) || "number" != typeof fP[0] || fP.some(((PP, JP) => JP && "string" != typeof PP))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == fP.length) JP.push(fP[0], 0);
            else {
              for (; RP.length < AP;) RP.push(zP.empty);
              RP[AP] = zP.of(fP.slice(1)), JP.push(fP[0], RP[AP].length)
            }
          }
        }
        return new XP(JP, RP)
      }
      static createSet(PP, JP) {
        return new XP(PP, JP)
      }
    }

    function oP(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == JP && RP <= 0) return;
      let fP = PP.length - 2;
      fP >= 0 && RP <= 0 && RP == PP[fP + 1] ? PP[fP] += JP : fP >= 0 && 0 == JP && 0 == PP[fP] ? PP[fP + 1] += RP : AP ? (PP[fP] += JP, PP[fP + 1] += RP) : PP.push(JP, RP)
    }

    function NP(PP, JP, RP) {
      if (0 == RP.length) return;
      let AP = JP.length - 2 >> 1;
      if (AP < PP.length) PP[PP.length - 1] = PP[PP.length - 1].append(RP);
      else {
        for (; PP.length < AP;) PP.push(zP.empty);
        PP.push(RP)
      }
    }

    function cP(PP, JP, RP) {
      let AP = PP.inserted;
      for (let fP = 0, sP = 0, SP = 0; SP < PP.sections.length;) {
        let GP = PP.sections[SP++],
          lP = PP.sections[SP++];
        if (lP < 0) fP += GP, sP += GP;
        else {
          let wP = fP,
            IP = sP,
            gP = zP.empty;
          for (; wP += GP, IP += lP, lP && AP && (gP = gP.append(AP[SP - 2 >> 1])), !(RP || SP == PP.sections.length || PP.sections[SP + 1] < 0);) GP = PP.sections[SP++], lP = PP.sections[SP++];
          JP(fP, wP, sP, IP, gP), fP = wP, sP = IP
        }
      }
    }

    function FP(PP, JP, RP) {
      let AP = [],
        fP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        sP = new qP(PP),
        SP = new qP(JP),
        GP = 0;
      for (let lP = -1;;) {
        if (++GP > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (sP.done && SP.len || SP.done && sP.len) throw new Error("Mismatched change set lengths");
        if (-1 == sP.ins && -1 == SP.ins) {
          let PP = Math.min(sP.len, SP.len);
          oP(AP, PP, -1), sP.forward(PP), SP.forward(PP)
        } else if (SP.ins >= 0 && (sP.ins < 0 || lP == sP.i || 0 == sP.off && (SP.len < sP.len || SP.len == sP.len && !RP))) {
          let PP = SP.len;
          for (oP(AP, SP.ins, -1); PP;) {
            if (++GP > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let JP = Math.min(sP.len, PP);
            sP.ins >= 0 && lP < sP.i && sP.len <= JP && (oP(AP, 0, sP.ins), fP && NP(fP, AP, sP.text), lP = sP.i), sP.forward(JP), PP -= JP
          }
          SP.next()
        } else {
          if (!(sP.ins >= 0)) {
            if (sP.done && SP.done) return fP ? XP.createSet(AP, fP) : rP.create(AP);
            throw new Error("Mismatched change set lengths")
          } {
            let PP = 0,
              JP = sP.len;
            for (; JP;) {
              if (++GP > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == SP.ins) {
                let RP = Math.min(JP, SP.len);
                PP += RP, JP -= RP, SP.forward(RP)
              } else {
                if (!(0 == SP.ins && SP.len < JP)) break;
                JP -= SP.len, SP.next()
              }
            }
            oP(AP, PP, lP < sP.i ? sP.ins : 0), fP && lP < sP.i && NP(fP, AP, sP.text), lP = sP.i, sP.forward(sP.len - JP)
          }
        }
      }
    }

    function kP(PP, JP) {
      let RP = [],
        AP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        fP = new qP(PP),
        sP = new qP(JP),
        SP = 0;
      for (let GP = !1;;) {
        if (++SP > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (fP.done && sP.done) return AP ? XP.createSet(RP, AP) : rP.create(RP);
        if (0 == fP.ins) oP(RP, fP.len, 0, GP), fP.next();
        else if (0 != sP.len || sP.done) {
          if (fP.done || sP.done) throw new Error("Mismatched change set lengths");
          {
            let PP = Math.min(fP.len2, sP.len),
              JP = RP.length;
            if (-1 == fP.ins) {
              let JP = -1 == sP.ins ? -1 : sP.off ? 0 : sP.ins;
              oP(RP, PP, JP, GP), AP && JP && NP(AP, RP, sP.text)
            } else - 1 == sP.ins ? (oP(RP, fP.off ? 0 : fP.len, PP, GP), AP && NP(AP, RP, fP.textBit(PP))) : (oP(RP, fP.off ? 0 : fP.len, sP.off ? 0 : sP.ins, GP), AP && !sP.off && NP(AP, RP, sP.text));
            GP = (fP.ins > PP || sP.ins >= 0 && sP.len > PP) && (GP || RP.length > JP), fP.forward2(PP), sP.forward(PP)
          }
        } else oP(RP, 0, sP.ins, GP), AP && NP(AP, RP, sP.text), sP.next()
      }
    }
    class qP {
      constructor(PP) {
        this.set = PP, this.i = 0, this.next()
      }
      next() {
        let {
          sections: PP
        } = this.set;
        this.i < PP.length ? (this.len = PP[this.i++], this.ins = PP[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
      }
      get done() {
        return -2 == this.ins
      }
      get len2() {
        return this.ins < 0 ? this.len : this.ins
      }
      get text() {
        let {
          inserted: PP
        } = this.set, JP = this.i - 2 >> 1;
        return JP >= PP.length ? zP.empty : PP[JP]
      }
      textBit(PP) {
        let {
          inserted: JP
        } = this.set, RP = this.i - 2 >> 1;
        return RP >= JP.length && !PP ? zP.empty : JP[RP].slice(this.off, null == PP ? void 0 : this.off + PP)
      }
      forward(PP) {
        PP == this.len ? this.next() : (this.len -= PP, this.off += PP)
      }
      forward2(PP) {
        -1 == this.ins ? this.forward(PP) : PP == this.ins ? this.next() : (this.ins -= PP, this.off += PP)
      }
    }
    class eP {
      constructor(PP, JP, RP) {
        this.from = PP, this.to = JP, this.flags = RP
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
        let PP = 7 & this.flags;
        return 7 == PP ? null : PP
      }
      get goalColumn() {
        let PP = this.flags >> 6;
        return 16777215 == PP ? void 0 : PP
      }
      map(PP) {
        let JP, RP, AP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? JP = RP = PP.mapPos(this.from, AP) : (JP = PP.mapPos(this.from, 1), RP = PP.mapPos(this.to, -1)), JP == this.from && RP == this.to ? this : new eP(JP, RP, this.flags)
      }
      extend(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PP,
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (PP <= this.anchor && JP >= this.anchor) return dP.range(PP, JP, void 0, void 0, RP);
        let AP = Math.abs(PP - this.anchor) > Math.abs(JP - this.anchor) ? PP : JP;
        return dP.range(this.anchor, AP, void 0, void 0, RP)
      }
      eq(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == PP.anchor && this.head == PP.head && this.goalColumn == PP.goalColumn && (!JP || !this.empty || this.assoc == PP.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(PP) {
        if (!PP || "number" != typeof PP.anchor || "number" != typeof PP.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return dP.range(PP.anchor, PP.head)
      }
      static create(PP, JP, RP) {
        return new eP(PP, JP, RP)
      }
    }
    class dP {
      constructor(PP, JP) {
        this.Dp = PP, this.mainIndex = JP
      }
      map(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return PP.empty ? this : dP.create(this.Dp.map((RP => RP.map(PP, JP))), this.mainIndex)
      }
      eq(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.Dp.length != PP.Dp.length || this.mainIndex != PP.mainIndex) return !1;
        for (let RP = 0; RP < this.Dp.length; RP++)
          if (!this.Dp[RP].eq(PP.Dp[RP], JP)) return !1;
        return !0
      }
      get main() {
        return this.Dp[this.mainIndex]
      }
      asSingle() {
        return 1 == this.Dp.length ? this : new dP([this.main], 0)
      }
      addRange(PP) {
        let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return dP.create([PP].concat(this.Dp), JP ? 0 : this.mainIndex + 1)
      }
      replaceRange(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          RP = this.Dp.slice();
        return RP[JP] = PP, dP.create(RP, this.mainIndex)
      }
      toJSON() {
        return {
          Dp: this.Dp.map((PP => PP.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(PP) {
        if (!PP || !Array.isArray(PP.Dp) || "number" != typeof PP.main || PP.main >= PP.Dp.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new dP(PP.Dp.map((PP => eP.fromJSON(PP))), PP.main)
      }
      static single(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PP;
        return new dP([dP.range(PP, JP)], 0)
      }
      static create(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == PP.length) throw new RangeError("A selection needs at least one range");
        for (let RP = 0, AP = 0; AP < PP.length; AP++) {
          let fP = PP[AP];
          if (fP.empty ? fP.from <= RP : fP.from < RP) return dP.normalized(PP.slice(), JP);
          RP = fP.to
        }
        return new dP(PP, JP)
      }
      static cursor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          RP = arguments.length > 2 ? arguments[2] : void 0,
          AP = arguments.length > 3 ? arguments[3] : void 0;
        return eP.create(PP, PP, (0 == JP ? 0 : JP < 0 ? 8 : 16) | (null == RP ? 7 : Math.min(6, RP)) | (null !== AP && void 0 !== AP ? AP : 16777215) << 6)
      }
      static range(PP, JP, RP, AP, fP) {
        let sP = (null !== RP && void 0 !== RP ? RP : 16777215) << 6 | (null == AP ? 7 : Math.min(6, AP));
        return fP || PP == JP || (fP = JP < PP ? 1 : -1), JP < PP ? eP.create(JP, PP, 48 | sP) : eP.create(PP, JP, (fP ? fP < 0 ? 8 : 16 : 0) | sP)
      }
      static normalized(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          RP = PP[JP];
        PP.sort(((PP, JP) => PP.from - JP.from)), JP = PP.indexOf(RP);
        for (let AP = 1; AP < PP.length; AP++) {
          let RP = PP[AP],
            fP = PP[AP - 1];
          if (RP.empty ? RP.from <= fP.to : RP.from < fP.to) {
            let sP = fP.from,
              SP = Math.max(RP.to, fP.to);
            AP <= JP && JP--, PP.splice(--AP, 2, RP.anchor > RP.head ? dP.range(SP, sP) : dP.range(sP, SP))
          }
        }
        return new dP(PP, JP)
      }
    }

    function KP(PP, JP) {
      for (let RP of PP.Dp)
        if (RP.to > JP) throw new RangeError("Selection points outside of document")
    }
    let BP = 0;
    class QP {
      constructor(PP, JP, RP, AP, fP) {
        this.combine = PP, this.compareInput = JP, this.compare = RP, this.isStatic = AP, this.id = BP++, this.default = PP([]), this.extensions = "function" == typeof fP ? fP(this) : fP
      }
      get reader() {
        return this
      }
      static define() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new QP(PP.combine || (PP => PP), PP.compareInput || ((PP, JP) => PP === JP), PP.compare || (PP.combine ? (PP, JP) => PP === JP : CP), !!PP.static, PP.enables)
      }
      of(PP) {
        return new MP([], this, 0, PP)
      }
      compute(PP, JP) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new MP(PP, this, 1, JP)
      }
      computeN(PP, JP) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new MP(PP, this, 2, JP)
      }
      from(PP, JP) {
        return JP || (JP = PP => PP), this.compute([PP], (RP => JP(RP.field(PP))))
      }
    }

    function CP(PP, JP) {
      return PP == JP || PP.length == JP.length && PP.every(((PP, RP) => PP === JP[RP]))
    }
    class MP {
      constructor(PP, JP, RP, AP) {
        this.dependencies = PP, this.facet = JP, this.type = RP, this.value = AP, this.id = BP++
      }
      dynamicSlot(PP) {
        var JP;
        let RP = this.value,
          AP = this.facet.compareInput,
          fP = this.id,
          sP = PP[fP] >> 1,
          SP = 2 == this.type,
          GP = !1,
          lP = !1,
          wP = [];
        for (let IP of this.dependencies) "doc" == IP ? GP = !0 : "selection" == IP ? lP = !0 : 0 == (1 & (null !== (JP = PP[IP.id]) && void 0 !== JP ? JP : 1)) && wP.push(PP[IP.id]);
        return {
          create: PP => (PP.values[sP] = RP(PP), 1),
          update(PP, JP) {
            if (GP && JP.docChanged || lP && (JP.docChanged || JP.selection) || tP(PP, wP)) {
              let JP = RP(PP);
              if (SP ? !UP(JP, PP.values[sP], AP) : !AP(JP, PP.values[sP])) return PP.values[sP] = JP, 1
            }
            return 0
          },
          reconfigure: (PP, JP) => {
            let GP, lP = JP.config.address[fP];
            if (null != lP) {
              let fP = IJ(JP, lP);
              if (this.dependencies.every((RP => RP instanceof QP ? JP.facet(RP) === PP.facet(RP) : !(RP instanceof EP) || JP.field(RP, !1) == PP.field(RP, !1))) || (SP ? UP(GP = RP(PP), fP, AP) : AP(GP = RP(PP), fP))) return PP.values[sP] = fP, 0
            } else GP = RP(PP);
            return PP.values[sP] = GP, 1
          }
        }
      }
    }

    function UP(PP, JP, RP) {
      if (PP.length != JP.length) return !1;
      for (let AP = 0; AP < PP.length; AP++)
        if (!RP(PP[AP], JP[AP])) return !1;
      return !0
    }

    function tP(PP, JP) {
      let RP = !1;
      for (let AP of JP) 1 & wJ(PP, AP) && (RP = !0);
      return RP
    }

    function bP(PP, JP, RP) {
      let AP = RP.map((JP => PP[JP.id])),
        fP = RP.map((PP => PP.type)),
        sP = AP.filter((PP => !(1 & PP))),
        SP = PP[JP.id] >> 1;

      function GP(PP) {
        let RP = [];
        for (let JP = 0; JP < AP.length; JP++) {
          let sP = IJ(PP, AP[JP]);
          if (2 == fP[JP])
            for (let PP of sP) RP.push(PP);
          else RP.push(sP)
        }
        return JP.combine(RP)
      }
      return {
        create(PP) {
          for (let JP of AP) wJ(PP, JP);
          return PP.values[SP] = GP(PP), 1
        },
        update(PP, RP) {
          if (!tP(PP, sP)) return 0;
          let AP = GP(PP);
          return JP.compare(AP, PP.values[SP]) ? 0 : (PP.values[SP] = AP, 1)
        },
        reconfigure(PP, fP) {
          let sP = tP(PP, AP),
            lP = fP.config.facets[JP.id],
            wP = fP.facet(JP);
          if (lP && !sP && CP(RP, lP)) return PP.values[SP] = wP, 0;
          let IP = GP(PP);
          return JP.compare(IP, wP) ? (PP.values[SP] = wP, 0) : (PP.values[SP] = IP, 1)
        }
      }
    }
    const VP = QP.define({
      static: !0
    });
    class EP {
      constructor(PP, JP, RP, AP, fP) {
        this.id = PP, this.createF = JP, this.updateF = RP, this.compareF = AP, this.spec = fP, this.provides = void 0
      }
      static define(PP) {
        let JP = new EP(BP++, PP.create, PP.update, PP.compare || ((PP, JP) => PP === JP), PP);
        return PP.provide && (JP.provides = PP.provide(JP)), JP
      }
      create(PP) {
        let JP = PP.facet(VP).find((PP => PP.field == this));
        return ((null === JP || void 0 === JP ? void 0 : JP.create) || this.createF)(PP)
      }
      slot(PP) {
        let JP = PP[this.id] >> 1;
        return {
          create: PP => (PP.values[JP] = this.create(PP), 1),
          update: (PP, RP) => {
            let AP = PP.values[JP],
              fP = this.updateF(AP, RP);
            return this.compareF(AP, fP) ? 0 : (PP.values[JP] = fP, 1)
          },
          reconfigure: (PP, RP) => {
            let AP, fP = PP.facet(VP),
              sP = RP.facet(VP);
            return (AP = fP.find((PP => PP.field == this))) && AP != sP.find((PP => PP.field == this)) ? (PP.values[JP] = AP.create(PP), 1) : null != RP.config.address[this.id] ? (PP.values[JP] = RP.field(this), 0) : (PP.values[JP] = this.create(PP), 1)
          }
        }
      }
      init(PP) {
        return [this, VP.of({
          field: this,
          create: PP
        })]
      }
      get extension() {
        return this
      }
    }
    const uP = 4,
      PJ = 3,
      JJ = 2,
      RJ = 1;

    function AJ(PP) {
      return JP => new sJ(JP, PP)
    }
    const fJ = {
      highest: AJ(0),
      high: AJ(RJ),
      default: AJ(JJ),
      low: AJ(PJ),
      lowest: AJ(uP)
    };
    class sJ {
      constructor(PP, JP) {
        this.inner = PP, this.prec = JP
      }
    }
    class SJ {
      of(PP) {
        return new GJ(this, PP)
      }
      reconfigure(PP) {
        return SJ.reconfigure.of({
          compartment: this,
          extension: PP
        })
      }
      get(PP) {
        return PP.config.compartments.get(this)
      }
    }
    class GJ {
      constructor(PP, JP) {
        this.compartment = PP, this.inner = JP
      }
    }
    class lJ {
      constructor(PP, JP, RP, AP, fP, sP) {
        for (this.base = PP, this.compartments = JP, this.dynamicSlots = RP, this.address = AP, this.staticValues = fP, this.facets = sP, this.statusTemplate = []; this.statusTemplate.length < RP.length;) this.statusTemplate.push(0)
      }
      staticFacet(PP) {
        let JP = this.address[PP.id];
        return null == JP ? PP.default : this.staticValues[JP >> 1]
      }
      static resolve(PP, JP, RP) {
        let AP = [],
          fP = Object.create(null),
          sP = new Map;
        for (let gP of function(PP, JP, RP) {
            let AP = [
                [],
                [],
                [],
                [],
                []
              ],
              fP = new Map;

            function sP(PP, SP) {
              let GP = fP.get(PP);
              if (null != GP) {
                if (GP <= SP) return;
                let JP = AP[GP].indexOf(PP);
                JP > -1 && AP[GP].splice(JP, 1), PP instanceof GJ && RP.delete(PP.compartment)
              }
              if (fP.set(PP, SP), Array.isArray(PP))
                for (let JP of PP) sP(JP, SP);
              else if (PP instanceof GJ) {
                if (RP.has(PP.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let AP = JP.get(PP.compartment) || PP.inner;
                RP.set(PP.compartment, AP), sP(AP, SP)
              } else if (PP instanceof sJ) sP(PP.inner, PP.prec);
              else if (PP instanceof EP) AP[SP].push(PP), PP.provides && sP(PP.provides, SP);
              else if (PP instanceof MP) AP[SP].push(PP), PP.facet.extensions && sP(PP.facet.extensions, JJ);
              else {
                let JP = PP.extension;
                if (!JP) throw new Error(`Unrecognized extension value in extension set (${PP}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                sP(JP, SP)
              }
            }
            return sP(PP, JJ), AP.reduce(((PP, JP) => PP.concat(JP)))
          }(PP, JP, sP)) gP instanceof EP ? AP.push(gP) : (fP[gP.facet.id] || (fP[gP.facet.id] = [])).push(gP);
        let SP = Object.create(null),
          GP = [],
          lP = [];
        for (let gP of AP) SP[gP.id] = lP.length << 1, lP.push((PP => gP.slot(PP)));
        let wP = null === RP || void 0 === RP ? void 0 : RP.config.facets;
        for (let gP in fP) {
          let PP = fP[gP],
            JP = PP[0].facet,
            AP = wP && wP[gP] || [];
          if (PP.every((PP => 0 == PP.type)))
            if (SP[JP.id] = GP.length << 1 | 1, CP(AP, PP)) GP.push(RP.facet(JP));
            else {
              let AP = JP.combine(PP.map((PP => PP.value)));
              GP.push(RP && JP.compare(AP, RP.facet(JP)) ? RP.facet(JP) : AP)
            }
          else {
            for (let JP of PP) 0 == JP.type ? (SP[JP.id] = GP.length << 1 | 1, GP.push(JP.value)) : (SP[JP.id] = lP.length << 1, lP.push((PP => JP.dynamicSlot(PP))));
            SP[JP.id] = lP.length << 1, lP.push((RP => bP(RP, JP, PP)))
          }
        }
        let IP = lP.map((PP => PP(SP)));
        return new lJ(PP, sP, IP, SP, GP, fP)
      }
    }

    function wJ(PP, JP) {
      if (1 & JP) return 2;
      let RP = JP >> 1,
        AP = PP.status[RP];
      if (4 == AP) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & AP) return AP;
      PP.status[RP] = 4;
      let fP = PP.computeSlot(PP, PP.config.dynamicSlots[RP]);
      return PP.status[RP] = 2 | fP
    }

    function IJ(PP, JP) {
      return 1 & JP ? PP.config.staticValues[JP >> 1] : PP.values[JP >> 1]
    }
    const gJ = QP.define(),
      jJ = QP.define({
        combine: PP => PP.some((PP => PP)),
        static: !0
      }),
      vJ = QP.define({
        combine: PP => PP.length ? PP[0] : void 0,
        static: !0
      }),
      yJ = QP.define(),
      zJ = QP.define(),
      pJ = QP.define(),
      xJ = QP.define({
        combine: PP => !!PP.length && PP[0]
      });
    class LJ {
      constructor(PP, JP) {
        this.type = PP, this.value = JP
      }
      static define() {
        return new HJ
      }
    }
    class HJ {
      of(PP) {
        return new LJ(this, PP)
      }
    }
    class ZJ {
      constructor(PP) {
        this.map = PP
      }
      of(PP) {
        return new nJ(this, PP)
      }
    }
    class nJ {
      constructor(PP, JP) {
        this.type = PP, this.value = JP
      }
      map(PP) {
        let JP = this.type.map(this.value, PP);
        return void 0 === JP ? void 0 : JP == this.value ? this : new nJ(this.type, JP)
      }
      is(PP) {
        return this.type == PP
      }
      static define() {
        return new ZJ((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (PP => PP))
      }
      static mapEffects(PP, JP) {
        if (!PP.length) return PP;
        let RP = [];
        for (let AP of PP) {
          let PP = AP.map(JP);
          PP && RP.push(PP)
        }
        return RP
      }
    }
    nJ.reconfigure = nJ.define(), nJ.appendConfig = nJ.define();
    class DJ {
      constructor(PP, JP, RP, AP, fP, sP) {
        this.startState = PP, this.changes = JP, this.selection = RP, this.effects = AP, this.annotations = fP, this.scrollIntoView = sP, this._doc = null, this._state = null, RP && KP(RP, JP.newLength), fP.some((PP => PP.type == DJ.time)) || (this.annotations = fP.concat(DJ.time.of(Date.now())))
      }
      static create(PP, JP, RP, AP, fP, sP) {
        return new DJ(PP, JP, RP, AP, fP, sP)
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
      annotation(PP) {
        for (let JP of this.annotations)
          if (JP.type == PP) return JP.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(PP) {
        let JP = this.annotation(DJ.userEvent);
        return !(!JP || !(JP == PP || JP.length > PP.length && JP.slice(0, PP.length) == PP && "." == JP[PP.length]))
      }
    }

    function TJ(PP, JP) {
      let RP = [];
      for (let AP = 0, fP = 0;;) {
        let sP, SP;
        if (AP < PP.length && (fP == JP.length || JP[fP] >= PP[AP])) sP = PP[AP++], SP = PP[AP++];
        else {
          if (!(fP < JP.length)) return RP;
          sP = JP[fP++], SP = JP[fP++]
        }!RP.length || RP[RP.length - 1] < sP ? RP.push(sP, SP) : RP[RP.length - 1] < SP && (RP[RP.length - 1] = SP)
      }
    }

    function hJ(PP, JP, RP) {
      var AP;
      let fP, sP, SP;
      return RP ? (fP = JP.changes, sP = XP.empty(JP.changes.length), SP = PP.changes.compose(JP.changes)) : (fP = JP.changes.map(PP.changes), sP = PP.changes.mapDesc(JP.changes, !0), SP = PP.changes.compose(fP)), {
        changes: SP,
        selection: JP.selection ? JP.selection.map(sP) : null === (AP = PP.selection) || void 0 === AP ? void 0 : AP.map(fP),
        effects: nJ.mapEffects(PP.effects, fP).concat(nJ.mapEffects(JP.effects, sP)),
        annotations: PP.annotations.length ? PP.annotations.concat(JP.annotations) : JP.annotations,
        scrollIntoView: PP.scrollIntoView || JP.scrollIntoView
      }
    }

    function aJ(PP, JP, RP) {
      let AP = JP.selection,
        fP = WJ(JP.annotations);
      return JP.userEvent && (fP = fP.concat(DJ.userEvent.of(JP.userEvent))), {
        changes: JP.changes instanceof XP ? JP.changes : XP.of(JP.changes || [], RP, PP.facet(vJ)),
        selection: AP && (AP instanceof dP ? AP : dP.single(AP.anchor, AP.head)),
        effects: WJ(JP.effects),
        annotations: fP,
        scrollIntoView: !!JP.scrollIntoView
      }
    }

    function YJ(PP, JP, RP) {
      let AP = aJ(PP, JP.length ? JP[0] : {}, PP.doc.length);
      JP.length && !1 === JP[0].filter && (RP = !1);
      for (let sP = 1; sP < JP.length; sP++) {
        !1 === JP[sP].filter && (RP = !1);
        let fP = !!JP[sP].sequential;
        AP = hJ(AP, aJ(PP, JP[sP], fP ? AP.changes.newLength : PP.doc.length), fP)
      }
      let fP = DJ.create(PP, AP.changes, AP.selection, AP.effects, AP.annotations, AP.scrollIntoView);
      return function(PP) {
        let JP = PP.startState,
          RP = JP.facet(pJ),
          AP = PP;
        for (let fP = RP.length - 1; fP >= 0; fP--) {
          let sP = RP[fP](PP);
          sP && Object.keys(sP).length && (AP = hJ(AP, aJ(JP, sP, PP.changes.newLength), !0))
        }
        return AP == PP ? PP : DJ.create(JP, PP.changes, PP.selection, AP.effects, AP.annotations, AP.scrollIntoView)
      }(RP ? function(PP) {
        let JP = PP.startState,
          RP = !0;
        for (let fP of JP.facet(yJ)) {
          let JP = fP(PP);
          if (!1 === JP) {
            RP = !1;
            break
          }
          Array.isArray(JP) && (RP = !0 === RP ? JP : TJ(RP, JP))
        }
        if (!0 !== RP) {
          let AP, fP;
          if (!1 === RP) fP = PP.changes.invertedDesc, AP = XP.empty(JP.doc.length);
          else {
            let JP = PP.changes.filter(RP);
            AP = JP.changes, fP = JP.filtered.mapDesc(JP.changes).invertedDesc
          }
          PP = DJ.create(JP, AP, PP.selection && PP.selection.map(fP), nJ.mapEffects(PP.effects, fP), PP.annotations, PP.scrollIntoView)
        }
        let AP = JP.facet(zJ);
        for (let fP = AP.length - 1; fP >= 0; fP--) {
          let RP = AP[fP](PP);
          PP = RP instanceof DJ ? RP : Array.isArray(RP) && 1 == RP.length && RP[0] instanceof DJ ? RP[0] : YJ(JP, WJ(RP), !1)
        }
        return PP
      }(fP) : fP)
    }
    DJ.time = LJ.define(), DJ.userEvent = LJ.define(), DJ.addToHistory = LJ.define(), DJ.remote = LJ.define();
    const iJ = [];

    function WJ(PP) {
      return null == PP ? iJ : Array.isArray(PP) ? PP : [PP]
    }
    var mJ = function(PP) {
      return PP[PP.Word = 0] = "Word", PP[PP.Space = 1] = "Space", PP[PP.Other = 2] = "Other", PP
    }(mJ || (mJ = {}));
    const OJ = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let rJ;
    try {
      rJ = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (RR) {}

    function XJ(PP) {
      return JP => {
        if (!/\S/.test(JP)) return mJ.Space;
        if (function(PP) {
            if (rJ) return rJ.test(PP);
            for (let JP = 0; JP < PP.length; JP++) {
              let RP = PP[JP];
              if (/\w/.test(RP) || RP > "\x80" && (RP.toUpperCase() != RP.toLowerCase() || OJ.test(RP))) return !0
            }
            return !1
          }(JP)) return mJ.Word;
        for (let RP = 0; RP < PP.length; RP++)
          if (JP.indexOf(PP[RP]) > -1) return mJ.Word;
        return mJ.Other
      }
    }
    class oJ {
      constructor(PP, JP, RP, AP, fP, sP) {
        this.config = PP, this.doc = JP, this.selection = RP, this.values = AP, this.status = PP.statusTemplate.slice(), this.computeSlot = fP, sP && (sP._state = this);
        for (let SP = 0; SP < this.config.dynamicSlots.length; SP++) wJ(this, SP << 1);
        this.computeSlot = null
      }
      field(PP) {
        let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          RP = this.config.address[PP.id];
        if (null != RP) return wJ(this, RP), IJ(this, RP);
        if (JP) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
        return YJ(this, JP, !0)
      }
      applyTransaction(PP) {
        let JP, RP = this.config,
          {
            base: AP,
            compartments: fP
          } = RP;
        for (let SP of PP.effects) SP.is(SJ.reconfigure) ? (RP && (fP = new Map, RP.compartments.forEach(((PP, JP) => fP.set(JP, PP))), RP = null), fP.set(SP.value.compartment, SP.value.extension)) : SP.is(nJ.reconfigure) ? (RP = null, AP = SP.value) : SP.is(nJ.appendConfig) && (RP = null, AP = WJ(AP).concat(SP.value));
        if (RP) JP = PP.startState.values.slice();
        else {
          RP = lJ.resolve(AP, fP, this), JP = new oJ(RP, this.doc, this.selection, RP.dynamicSlots.map((() => null)), ((PP, JP) => JP.reconfigure(PP, this)), null).values
        }
        let sP = PP.startState.facet(jJ) ? PP.newSelection : PP.newSelection.asSingle();
        new oJ(RP, PP.newDoc, sP, JP, ((JP, RP) => RP.update(JP, PP)), PP)
      }
      replaceSelection(PP) {
        return "string" == typeof PP && (PP = this.toText(PP)), this.changeByRange((JP => ({
          changes: {
            from: JP.from,
            to: JP.to,
            insert: PP
          },
          range: dP.cursor(JP.from + PP.length)
        })))
      }
      changeByRange(PP) {
        let JP = this.selection,
          RP = PP(JP.Dp[0]),
          AP = this.changes(RP.changes),
          fP = [RP.range],
          sP = WJ(RP.effects);
        for (let SP = 1; SP < JP.Dp.length; SP++) {
          let RP = PP(JP.Dp[SP]),
            GP = this.changes(RP.changes),
            lP = GP.map(AP);
          for (let PP = 0; PP < SP; PP++) fP[PP] = fP[PP].map(lP);
          let wP = AP.mapDesc(GP, !0);
          fP.push(RP.range.map(wP)), AP = AP.compose(lP), sP = nJ.mapEffects(sP, lP).concat(nJ.mapEffects(WJ(RP.effects), wP))
        }
        return {
          changes: AP,
          selection: dP.create(fP, JP.mainIndex),
          effects: sP
        }
      }
      changes() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return PP instanceof XP ? PP : XP.of(PP, this.doc.length, this.facet(oJ.lineSeparator))
      }
      toText(PP) {
        return zP.of(PP.split(this.facet(oJ.lineSeparator) || mP))
      }
      sliceDoc() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(PP, JP, this.lineBreak)
      }
      facet(PP) {
        let JP = this.config.address[PP.id];
        return null == JP ? PP.default : (wJ(this, JP), IJ(this, JP))
      }
      toJSON(PP) {
        let JP = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (PP)
          for (let RP in PP) {
            let AP = PP[RP];
            AP instanceof EP && null != this.config.address[AP.id] && (JP[RP] = AP.spec.toJSON(this.field(PP[RP]), this))
          }
        return JP
      }
      static fromJSON(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          RP = arguments.length > 2 ? arguments[2] : void 0;
        if (!PP || "string" != typeof PP.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let AP = [];
        if (RP)
          for (let fP in RP)
            if (Object.prototype.hasOwnProperty.call(PP, fP)) {
              let JP = RP[fP],
                sP = PP[fP];
              AP.push(JP.init((PP => JP.spec.fromJSON(sP, PP))))
            } return oJ.create({
          doc: PP.doc,
          selection: dP.fromJSON(PP.selection),
          extensions: JP.extensions ? AP.concat([JP.extensions]) : AP
        })
      }
      static create() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          JP = lJ.resolve(PP.extensions || [], new Map),
          RP = PP.doc instanceof zP ? PP.doc : zP.of((PP.doc || "").split(JP.staticFacet(oJ.lineSeparator) || mP)),
          AP = PP.selection ? PP.selection instanceof dP ? PP.selection : dP.single(PP.selection.anchor, PP.selection.head) : dP.single(0);
        return KP(AP, RP.length), JP.staticFacet(jJ) || (AP = AP.asSingle()), new oJ(JP, RP, AP, JP.dynamicSlots.map((() => null)), ((PP, JP) => JP.create(PP)), null)
      }
      get tabSize() {
        return this.facet(oJ.tabSize)
      }
      get lineBreak() {
        return this.facet(oJ.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(xJ)
      }
      phrase(PP) {
        for (var JP = arguments.length, RP = new Array(JP > 1 ? JP - 1 : 0), AP = 1; AP < JP; AP++) RP[AP - 1] = arguments[AP];
        for (let fP of this.facet(oJ.phrases))
          if (Object.prototype.hasOwnProperty.call(fP, PP)) {
            PP = fP[PP];
            break
          } return RP.length && (PP = PP.replace(/\$(\$|\d*)/g, ((PP, JP) => {
          if ("$" == JP) return "$";
          let AP = +(JP || 1);
          return !AP || AP > RP.length ? PP : RP[AP - 1]
        }))), PP
      }
      languageDataAt(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          AP = [];
        for (let fP of this.facet(gJ))
          for (let sP of fP(this, JP, RP)) Object.prototype.hasOwnProperty.call(sP, PP) && AP.push(sP[PP]);
        return AP
      }
      charCategorizer(PP) {
        let JP = this.languageDataAt("wordChars", PP);
        return XJ(JP.length ? JP[0] : "")
      }
      wordAt(PP) {
        let {
          text: JP,
          from: RP,
          length: AP
        } = this.doc.lineAt(PP), fP = this.charCategorizer(PP), sP = PP - RP, SP = PP - RP;
        for (; sP > 0;) {
          let PP = aP(JP, sP, !1);
          if (fP(JP.slice(PP, sP)) != mJ.Word) break;
          sP = PP
        }
        for (; SP < AP;) {
          let PP = aP(JP, SP);
          if (fP(JP.slice(SP, PP)) != mJ.Word) break;
          SP = PP
        }
        return sP == SP ? null : dP.range(sP + RP, SP + RP)
      }
    }

    function NJ(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        AP = {};
      for (let fP of PP)
        for (let PP of Object.keys(fP)) {
          let JP = fP[PP],
            sP = AP[PP];
          if (void 0 === sP) AP[PP] = JP;
          else if (sP === JP || void 0 === JP);
          else {
            if (!Object.hasOwnProperty.call(RP, PP)) throw new Error("Config merge conflict for field " + PP);
            AP[PP] = RP[PP](sP, JP)
          }
        }
      for (let fP in JP) void 0 === AP[fP] && (AP[fP] = JP[fP]);
      return AP
    }
    oJ.allowMultipleSelections = jJ, oJ.tabSize = QP.define({
      combine: PP => PP.length ? PP[0] : 4
    }), oJ.lineSeparator = vJ, oJ.readOnly = xJ, oJ.phrases = QP.define({
      compare(PP, JP) {
        let RP = Object.keys(PP),
          AP = Object.keys(JP);
        return RP.length == AP.length && RP.every((RP => PP[RP] == JP[RP]))
      }
    }), oJ.languageData = gJ, oJ.changeFilter = yJ, oJ.transactionFilter = zJ, oJ.transactionExtender = pJ, SJ.reconfigure = nJ.define();
    class cJ {
      eq(PP) {
        return this == PP
      }
      range(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PP;
        return kJ.create(PP, JP, this)
      }
    }

    function FJ(PP, JP) {
      return PP == JP || PP.constructor == JP.constructor && PP.eq(JP)
    }
    cJ.prototype.startSide = cJ.prototype.endSide = 0, cJ.prototype.point = !1, cJ.prototype.mapMode = OP.TrackDel;
    class kJ {
      constructor(PP, JP, RP) {
        this.from = PP, this.to = JP, this.value = RP
      }
      static create(PP, JP, RP) {
        return new kJ(PP, JP, RP)
      }
    }

    function qJ(PP, JP) {
      return PP.from - JP.from || PP.value.startSide - JP.value.startSide
    }
    class eJ {
      constructor(PP, JP, RP, AP) {
        this.from = PP, this.to = JP, this.value = RP, this.JIP = AP
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          fP = RP ? this.to : this.from;
        for (let sP = AP, SP = fP.length;;) {
          if (sP == SP) return sP;
          let AP = sP + SP >> 1,
            GP = fP[AP] - PP || (RP ? this.value[AP].endSide : this.value[AP].startSide) - JP;
          if (AP == sP) return GP >= 0 ? sP : SP;
          GP >= 0 ? SP = AP : sP = AP + 1
        }
      }
      between(PP, JP, RP, AP) {
        for (let fP = this.findIndex(JP, -1e9, !0), sP = this.findIndex(RP, 1e9, !1, fP); fP < sP; fP++)
          if (!1 === AP(this.from[fP] + PP, this.to[fP] + PP, this.value[fP])) return !1
      }
      map(PP, JP) {
        let RP = [],
          AP = [],
          fP = [],
          sP = -1,
          SP = -1;
        for (let GP = 0; GP < this.value.length; GP++) {
          let lP, wP, IP = this.value[GP],
            gP = this.from[GP] + PP,
            jP = this.to[GP] + PP;
          if (gP == jP) {
            let PP = JP.mapPos(gP, IP.startSide, IP.mapMode);
            if (null == PP) continue;
            if (lP = wP = PP, IP.startSide != IP.endSide && (wP = JP.mapPos(gP, IP.endSide), wP < lP)) continue
          } else if (lP = JP.mapPos(gP, IP.startSide), wP = JP.mapPos(jP, IP.endSide), lP > wP || lP == wP && IP.startSide > 0 && IP.endSide <= 0) continue;
          (wP - lP || IP.endSide - IP.startSide) < 0 || (sP < 0 && (sP = lP), IP.point && (SP = Math.max(SP, wP - lP)), RP.push(IP), AP.push(lP - sP), fP.push(wP - sP))
        }
        return {
          mapped: RP.length ? new eJ(AP, fP, RP, SP) : null,
          pos: sP
        }
      }
    }
    class dJ {
      constructor(PP, JP, RP, AP) {
        this.chunkPos = PP, this.chunk = JP, this.nextLayer = RP, this.JIP = AP
      }
      static create(PP, JP, RP, AP) {
        return new dJ(PP, JP, RP, AP)
      }
      get length() {
        let PP = this.chunk.length - 1;
        return PP < 0 ? 0 : Math.max(this.chunkEnd(PP), this.nextLayer.length)
      }
      get size() {
        if (this.ig) return 0;
        let PP = this.nextLayer.size;
        for (let JP of this.chunk) PP += JP.value.length;
        return PP
      }
      chunkEnd(PP) {
        return this.chunkPos[PP] + this.chunk[PP].length
      }
      update(PP) {
        let {
          add: JP = [],
          sort: RP = !1,
          filterFrom: AP = 0,
          filterTo: fP = this.length
        } = PP, sP = PP.filter;
        if (0 == JP.length && !sP) return this;
        if (RP && (JP = JP.slice().sort(qJ)), this.ig) return JP.length ? dJ.of(JP) : this;
        let SP = new QJ(this, null, -1).goto(0),
          GP = 0,
          lP = [],
          wP = new KJ;
        for (; SP.value || GP < JP.length;)
          if (GP < JP.length && (SP.from - JP[GP].from || SP.startSide - JP[GP].value.startSide) >= 0) {
            let PP = JP[GP++];
            wP.addInner(PP.from, PP.to, PP.value) || lP.push(PP)
          } else 1 == SP.rangeIndex && SP.chunkIndex < this.chunk.length && (GP == JP.length || this.chunkEnd(SP.chunkIndex) < JP[GP].from) && (!sP || AP > this.chunkEnd(SP.chunkIndex) || fP < this.chunkPos[SP.chunkIndex]) && wP.addChunk(this.chunkPos[SP.chunkIndex], this.chunk[SP.chunkIndex]) ? SP.nextChunk() : ((!sP || AP > SP.to || fP < SP.from || sP(SP.from, SP.to, SP.value)) && (wP.addInner(SP.from, SP.to, SP.value) || lP.push(kJ.create(SP.from, SP.to, SP.value))), SP.next());
        return wP.finishInner(this.nextLayer.ig && !lP.length ? dJ.empty : this.nextLayer.update({
          add: lP,
          filter: sP,
          filterFrom: AP,
          filterTo: fP
        }))
      }
      map(PP) {
        if (PP.empty || this.ig) return this;
        let JP = [],
          RP = [],
          AP = -1;
        for (let sP = 0; sP < this.chunk.length; sP++) {
          let fP = this.chunkPos[sP],
            SP = this.chunk[sP],
            GP = PP.touchesRange(fP, fP + SP.length);
          if (!1 === GP) AP = Math.max(AP, SP.JIP), JP.push(SP), RP.push(PP.mapPos(fP));
          else if (!0 === GP) {
            let {
              mapped: sP,
              pos: GP
            } = SP.map(fP, PP);
            sP && (AP = Math.max(AP, sP.JIP), JP.push(sP), RP.push(GP))
          }
        }
        let fP = this.nextLayer.map(PP);
        return 0 == JP.length ? fP : new dJ(RP, JP, fP || dJ.empty, AP)
      }
      between(PP, JP, RP) {
        if (!this.ig) {
          for (let AP = 0; AP < this.chunk.length; AP++) {
            let fP = this.chunkPos[AP],
              sP = this.chunk[AP];
            if (JP >= fP && PP <= fP + sP.length && !1 === sP.between(fP, PP - fP, JP - fP, RP)) return
          }
          this.nextLayer.between(PP, JP, RP)
        }
      }
      iter() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return CJ.from([this]).goto(PP)
      }
      get ig() {
        return this.nextLayer == this
      }
      static iter(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return CJ.from(PP).goto(JP)
      }
      static compare(PP, JP, RP, AP) {
        let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          sP = PP.filter((PP => PP.JIP > 0 || !PP.ig && PP.JIP >= fP)),
          SP = JP.filter((PP => PP.JIP > 0 || !PP.ig && PP.JIP >= fP)),
          GP = BJ(sP, SP, RP),
          lP = new UJ(sP, GP, fP),
          wP = new UJ(SP, GP, fP);
        RP.iterGaps(((PP, JP, RP) => tJ(lP, PP, wP, JP, RP, AP))), RP.empty && 0 == RP.length && tJ(lP, 0, wP, 0, 0, AP)
      }
      static eq(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          AP = arguments.length > 3 ? arguments[3] : void 0;
        null == AP && (AP = 999999999);
        let fP = PP.filter((PP => !PP.ig && JP.indexOf(PP) < 0)),
          sP = JP.filter((JP => !JP.ig && PP.indexOf(JP) < 0));
        if (fP.length != sP.length) return !1;
        if (!fP.length) return !0;
        let SP = BJ(fP, sP),
          GP = new UJ(fP, SP, 0).goto(RP),
          lP = new UJ(sP, SP, 0).goto(RP);
        for (;;) {
          if (GP.to != lP.to || !bJ(GP.active, lP.active) || GP.point && (!lP.point || !FJ(GP.point, lP.point))) return !1;
          if (GP.to > AP) return !0;
          GP.next(), lP.next()
        }
      }
      static spans(PP, JP, RP, AP) {
        let fP = new UJ(PP, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(JP),
          sP = JP,
          SP = fP.openStart;
        for (;;) {
          let PP = Math.min(fP.to, RP);
          if (fP.point) {
            let RP = fP.activeForPoint(fP.to),
              GP = fP.pointFrom < JP ? RP.length + 1 : fP.point.startSide < 0 ? RP.length : Math.min(RP.length, SP);
            AP.point(sP, PP, fP.point, RP, GP, fP.pointRank), SP = Math.min(fP.openEnd(PP), RP.length)
          } else PP > sP && (AP.span(sP, PP, fP.active, SP), SP = fP.openEnd(PP));
          if (fP.to > RP) return SP + (fP.point && fP.to > RP ? 1 : 0);
          sP = fP.to, fP.next()
        }
      }
      static of (PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          RP = new KJ;
        for (let AP of PP instanceof kJ ? [PP] : JP ? function(PP) {
            if (PP.length > 1)
              for (let JP = PP[0], RP = 1; RP < PP.length; RP++) {
                let AP = PP[RP];
                if (qJ(JP, AP) > 0) return PP.slice().sort(qJ);
                JP = AP
              }
            return PP
          }(PP) : PP) RP.add(AP.from, AP.to, AP.value);
        return RP.finish()
      }
      static join(PP) {
        if (!PP.length) return dJ.empty;
        let JP = PP[PP.length - 1];
        for (let RP = PP.length - 2; RP >= 0; RP--)
          for (let AP = PP[RP]; AP != dJ.empty; AP = AP.nextLayer) JP = new dJ(AP.chunkPos, AP.chunk, JP, Math.max(AP.JIP, JP.JIP));
        return JP
      }
    }
    dJ.empty = new dJ([], [], null, -1), dJ.empty.nextLayer = dJ.empty;
    class KJ {
      finishChunk(PP) {
        this.chunks.push(new eJ(this.from, this.to, this.value, this.JIP)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.JIP), this.JIP = -1, PP && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.JIP = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(PP, JP, RP) {
        this.addInner(PP, JP, RP) || (this.nextLayer || (this.nextLayer = new KJ)).add(PP, JP, RP)
      }
      addInner(PP, JP, RP) {
        let AP = PP - this.lastTo || RP.startSide - this.last.endSide;
        if (AP <= 0 && (PP - this.lastFrom || RP.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(AP < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = PP), this.from.push(PP - this.chunkStart), this.to.push(JP - this.chunkStart), this.last = RP, this.lastFrom = PP, this.lastTo = JP, this.value.push(RP), RP.point && (this.JIP = Math.max(this.JIP, JP - PP)), !0)
      }
      addChunk(PP, JP) {
        if ((PP - this.lastTo || JP.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, JP.JIP), this.chunks.push(JP), this.chunkPos.push(PP);
        let RP = JP.value.length - 1;
        return this.last = JP.value[RP], this.lastFrom = JP.from[RP] + PP, this.lastTo = JP.to[RP] + PP, !0
      }
      finish() {
        return this.finishInner(dJ.empty)
      }
      finishInner(PP) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return PP;
        let JP = dJ.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(PP) : PP, this.setMaxPoint);
        return this.from = null, JP
      }
    }

    function BJ(PP, JP, RP) {
      let AP = new Map;
      for (let sP of PP)
        for (let PP = 0; PP < sP.chunk.length; PP++) sP.chunk[PP].JIP <= 0 && AP.set(sP.chunk[PP], sP.chunkPos[PP]);
      let fP = new Set;
      for (let sP of JP)
        for (let PP = 0; PP < sP.chunk.length; PP++) {
          let JP = AP.get(sP.chunk[PP]);
          null == JP || (RP ? RP.mapPos(JP) : JP) != sP.chunkPos[PP] || (null === RP || void 0 === RP ? void 0 : RP.touchesRange(JP, JP + sP.chunk[PP].length)) || fP.add(sP.chunk[PP])
        }
      return fP
    }
    class QJ {
      constructor(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = PP, this.skip = JP, this.RIP = RP, this.rank = AP
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(PP, JP, !1), this
      }
      gotoInner(PP, JP, RP) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let JP = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(JP) || this.layer.chunkEnd(this.chunkIndex) < PP || JP.JIP < this.RIP)) break;
          this.chunkIndex++, RP = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let AP = this.layer.chunk[this.chunkIndex].findIndex(PP - this.layer.chunkPos[this.chunkIndex], JP, !0);
          (!RP || this.rangeIndex < AP) && this.setRangeIndex(AP)
        }
        this.next()
      }
      forward(PP, JP) {
        (this.to - PP || this.endSide - JP) < 0 && this.gotoInner(PP, JP, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let PP = this.layer.chunkPos[this.chunkIndex],
              JP = this.layer.chunk[this.chunkIndex],
              RP = PP + JP.from[this.rangeIndex];
            if (this.from = RP, this.to = PP + JP.to[this.rangeIndex], this.value = JP.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.RIP < 0 || this.value.point && this.to - this.from >= this.RIP) break
          }
        }
      }
      setRangeIndex(PP) {
        if (PP == this.layer.chunk[this.chunkIndex].value.length) {
          if (this.chunkIndex++, this.skip)
            for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
          this.rangeIndex = 0
        } else this.rangeIndex = PP
      }
      nextChunk() {
        this.chunkIndex++, this.rangeIndex = 0, this.next()
      }
      compare(PP) {
        return this.from - PP.from || this.startSide - PP.startSide || this.rank - PP.rank || this.to - PP.to || this.endSide - PP.endSide
      }
    }
    class CJ {
      constructor(PP) {
        this.heap = PP
      }
      static from(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          AP = [];
        for (let fP = 0; fP < PP.length; fP++)
          for (let sP = PP[fP]; !sP.ig; sP = sP.nextLayer) sP.JIP >= RP && AP.push(new QJ(sP, JP, RP, fP));
        return 1 == AP.length ? AP[0] : new CJ(AP)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let RP of this.heap) RP.goto(PP, JP);
        for (let RP = this.heap.length >> 1; RP >= 0; RP--) MJ(this.heap, RP);
        return this.next(), this
      }
      forward(PP, JP) {
        for (let RP of this.heap) RP.forward(PP, JP);
        for (let RP = this.heap.length >> 1; RP >= 0; RP--) MJ(this.heap, RP);
        (this.to - PP || this.value.endSide - JP) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let PP = this.heap[0];
          this.from = PP.from, this.to = PP.to, this.value = PP.value, this.rank = PP.rank, PP.value && PP.next(), MJ(this.heap, 0)
        }
      }
    }

    function MJ(PP, JP) {
      for (let RP = PP[JP];;) {
        let AP = 1 + (JP << 1);
        if (AP >= PP.length) break;
        let fP = PP[AP];
        if (AP + 1 < PP.length && fP.compare(PP[AP + 1]) >= 0 && (fP = PP[AP + 1], AP++), RP.compare(fP) < 0) break;
        PP[AP] = RP, PP[JP] = fP, JP = AP
      }
    }
    class UJ {
      constructor(PP, JP, RP) {
        this.RIP = RP, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = CJ.from(PP, JP, RP)
      }
      goto(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(PP, JP), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = PP, this.endSide = JP, this.openStart = -1, this.next(), this
      }
      forward(PP, JP) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - PP || this.active[this.minActive].endSide - JP) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(PP, JP)
      }
      removeActive(PP) {
        VJ(this.active, PP), VJ(this.activeTo, PP), VJ(this.activeRank, PP), this.minActive = uJ(this.active, this.activeTo)
      }
      addActive(PP) {
        let JP = 0,
          {
            value: RP,
            to: AP,
            rank: fP
          } = this.cursor;
        for (; JP < this.activeRank.length && (fP - this.activeRank[JP] || AP - this.activeTo[JP]) > 0;) JP++;
        EJ(this.active, JP, RP), EJ(this.activeTo, JP, AP), EJ(this.activeRank, JP, fP), PP && EJ(PP, JP, this.cursor.from), this.minActive = uJ(this.active, this.activeTo)
      }
      next() {
        let PP = this.to,
          JP = this.point;
        this.point = null;
        let RP = this.openStart < 0 ? [] : null;
        for (;;) {
          let AP = this.minActive;
          if (AP > -1 && (this.activeTo[AP] - this.cursor.from || this.active[AP].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[AP] > PP) {
              this.to = this.activeTo[AP], this.endSide = this.active[AP].endSide;
              break
            }
            this.removeActive(AP), RP && VJ(RP, AP)
          } else {
            if (!this.cursor.value) {
              this.to = this.endSide = 1e9;
              break
            }
            if (this.cursor.from > PP) {
              this.to = this.cursor.from, this.endSide = this.cursor.startSide;
              break
            } {
              let PP = this.cursor.value;
              if (PP.point) {
                if (!(JP && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = PP, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = PP.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(RP), this.cursor.next()
            }
          }
        }
        if (RP) {
          this.openStart = 0;
          for (let JP = RP.length - 1; JP >= 0 && RP[JP] < PP; JP--) this.openStart++
        }
      }
      activeForPoint(PP) {
        if (!this.active.length) return this.active;
        let JP = [];
        for (let RP = this.active.length - 1; RP >= 0 && !(this.activeRank[RP] < this.pointRank); RP--)(this.activeTo[RP] > PP || this.activeTo[RP] == PP && this.active[RP].endSide >= this.point.endSide) && JP.push(this.active[RP]);
        return JP.reverse()
      }
      openEnd(PP) {
        let JP = 0;
        for (let RP = this.activeTo.length - 1; RP >= 0 && this.activeTo[RP] > PP; RP--) JP++;
        return JP
      }
    }

    function tJ(PP, JP, RP, AP, fP, sP) {
      PP.goto(JP), RP.goto(AP);
      let SP = AP + fP,
        GP = AP,
        lP = AP - JP,
        wP = !!sP.boundChange;
      for (let IP = !1;;) {
        let JP = PP.to + lP - RP.to,
          AP = JP || PP.endSide - RP.endSide,
          fP = AP < 0 ? PP.to + lP : RP.to,
          gP = Math.min(fP, SP);
        if (PP.point || RP.point ? (PP.point && RP.point && FJ(PP.point, RP.point) && bJ(PP.activeForPoint(PP.to), RP.activeForPoint(RP.to)) || sP.comparePoint(GP, gP, PP.point, RP.point), IP = !1) : (IP && sP.boundChange(GP), gP > GP && !bJ(PP.active, RP.active) && sP.compareRange(GP, gP, PP.active, RP.active), wP && gP < SP && (JP || PP.openEnd(fP) != RP.openEnd(fP)) && (IP = !0)), fP > SP) break;
        GP = fP, AP <= 0 && PP.next(), AP >= 0 && RP.next()
      }
    }

    function bJ(PP, JP) {
      if (PP.length != JP.length) return !1;
      for (let RP = 0; RP < PP.length; RP++)
        if (PP[RP] != JP[RP] && !FJ(PP[RP], JP[RP])) return !1;
      return !0
    }

    function VJ(PP, JP) {
      for (let RP = JP, AP = PP.length - 1; RP < AP; RP++) PP[RP] = PP[RP + 1];
      PP.pop()
    }

    function EJ(PP, JP, RP) {
      for (let AP = PP.length - 1; AP >= JP; AP--) PP[AP + 1] = PP[AP];
      PP[JP] = RP
    }

    function uJ(PP, JP) {
      let RP = -1,
        AP = 1e9;
      for (let fP = 0; fP < JP.length; fP++)(JP[fP] - AP || PP[fP].endSide - PP[RP].endSide) < 0 && (RP = fP, AP = JP[fP]);
      return RP
    }

    function PR(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : PP.length,
        AP = 0;
      for (let fP = 0; fP < RP && fP < PP.length;) 9 == PP.charCodeAt(fP) ? (AP += JP - AP % JP, fP++) : (AP++, fP = aP(PP, fP));
      return AP
    }

    function JR(PP, JP, RP, AP) {
      for (let fP = 0, sP = 0;;) {
        if (sP >= JP) return fP;
        if (fP == PP.length) break;
        sP += 9 == PP.charCodeAt(fP) ? RP - sP % RP : 1, fP = aP(PP, fP)
      }
      return !0 === AP ? -1 : PP.length
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);