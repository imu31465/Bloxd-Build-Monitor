export const id = 618;
export const ids = [618];
export const modules = {
  54195: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => XD,
      e: () => TC,
      ChangeSet: () => dC,
      i: () => ZD,
      j: () => OC,
      k: () => MD,
      n: () => WC,
      r: () => UC,
      u: () => aD,
      z: () => OD,
      w: () => VD,
      A: () => eD,
      D: () => xD,
      G: () => NC,
      J: () => rC,
      M: () => nD,
      N: () => SC,
      Q: () => sC,
      T: () => ID,
      U: () => Cl,
      V: () => jC,
      Z: () => Dl,
      ab: () => BC
    });
    let oC = [],
      aC = [];

    function PC(CC) {
      if (CC < 768) return !1;
      for (let DC = 0, lC = oC.length;;) {
        let PC = DC + lC >> 1;
        if (CC < oC[PC]) lC = PC;
        else {
          if (!(CC >= aC[PC])) return !0;
          DC = PC + 1
        }
        if (DC == lC) return !1
      }
    }

    function AC(CC) {
      return CC >= 127462 && CC <= 127487
    }(() => {
      let CC = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((CC => CC ? parseInt(CC, 36) : 1));
      for (let DC = 0, lC = 0; DC < CC.length; DC++)(DC % 2 ? aC : oC).push(lC += CC[DC])
    })();
    const KC = 8205;

    function LC(CC, DC) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? vC : bC)(CC, DC, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function vC(CC, DC, lC) {
      if (DC == CC.length) return DC;
      DC && hC(CC.charCodeAt(DC)) && kC(CC.charCodeAt(DC - 1)) && DC--;
      let oC = cC(CC, DC);
      for (DC += QC(oC); DC < CC.length;) {
        let aC = cC(CC, DC);
        if (oC == KC || aC == KC || lC && PC(aC)) DC += QC(aC), oC = aC;
        else {
          if (!AC(aC)) break;
          {
            let lC = 0,
              oC = DC - 2;
            for (; oC >= 0 && AC(cC(CC, oC));) lC++, oC -= 2;
            if (lC % 2 == 0) break;
            DC += 2
          }
        }
      }
      return DC
    }

    function bC(CC, DC, lC) {
      for (; DC > 0;) {
        let oC = vC(CC, DC - 2, lC);
        if (oC < DC) return oC;
        DC--
      }
      return 0
    }

    function cC(CC, DC) {
      let lC = CC.charCodeAt(DC);
      if (!kC(lC) || DC + 1 == CC.length) return lC;
      let oC = CC.charCodeAt(DC + 1);
      return hC(oC) ? oC - 56320 + (lC - 55296 << 10) + 65536 : lC
    }

    function hC(CC) {
      return CC >= 56320 && CC < 57344
    }

    function kC(CC) {
      return CC >= 55296 && CC < 56320
    }

    function QC(CC) {
      return CC < 65536 ? 1 : 2
    }
    class rC {
      lineAt(CC) {
        if (CC < 0 || CC > this.length) throw new RangeError(`Invalid position ${CC} in document of length ${this.length}`);
        return this.lineInner(CC, !1, 1, 0)
      }
      line(CC) {
        if (CC < 1 || CC > this.lines) throw new RangeError(`Invalid line number ${CC} in ${this.lines}-line document`);
        return this.lineInner(CC, !0, 1, 0)
      }
      replace(CC, DC, lC) {
        [CC, DC] = uC(this, CC, DC);
        let oC = [];
        return this.decompose(0, CC, oC, 2), lC.length && lC.decompose(0, lC.length, oC, 3), this.decompose(DC, this.length, oC, 1), iC.from(oC, this.length - (DC - CC) + lC.length)
      }
      append(CC) {
        return this.replace(this.length, this.length, CC)
      }
      slice(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [CC, DC] = uC(this, CC, DC);
        let lC = [];
        return this.decompose(CC, DC, lC, 0), iC.from(lC, DC - CC)
      }
      eq(CC) {
        if (CC == this) return !0;
        if (CC.length != this.length || CC.lines != this.lines) return !1;
        let DC = this.scanIdentical(CC, 1),
          lC = this.length - this.scanIdentical(CC, -1),
          oC = new EC(this),
          aC = new EC(CC);
        for (let PC = DC, AC = DC;;) {
          if (oC.next(PC), aC.next(PC), PC = 0, oC.lineBreak != aC.lineBreak || oC.done != aC.done || oC.value != aC.value) return !1;
          if (AC += oC.value.length, oC.done || AC >= lC) return !0
        }
      }
      iter() {
        return new EC(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new xC(this, CC, DC)
      }
      iterLines(CC, DC) {
        let lC;
        if (null == CC) lC = this.iter();
        else {
          null == DC && (DC = this.lines + 1);
          let oC = this.line(CC).from;
          lC = this.iterRange(oC, Math.max(oC, DC == this.lines + 1 ? this.length : DC <= 1 ? 0 : this.line(DC - 1).to))
        }
        return new nC(lC)
      }
      toString() {
        return this.sliceString(0)
      }
      toJSON() {
        let CC = [];
        return this.flatten(CC), CC
      }
      constructor() {}
      static of (CC) {
        if (0 == CC.length) throw new RangeError("A document must have at least one line");
        return 1 != CC.length || CC[0] ? CC.length <= 32 ? new yC(CC) : iC.from(yC.split(CC, [])) : rC.empty
      }
    }
    class yC extends rC {
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(CC) {
          let DC = -1;
          for (let lC of CC) DC += lC.length + 1;
          return DC
        }(CC);
        super(), this.text = CC, this.length = DC
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(CC, DC, lC, oC) {
        for (let aC = 0;; aC++) {
          let PC = this.text[aC],
            AC = oC + PC.length;
          if ((DC ? lC : AC) >= CC) return new wC(oC, AC, lC, PC);
          oC = AC + 1, lC++
        }
      }
      decompose(CC, DC, lC, oC) {
        let aC = CC <= 0 && DC >= this.length ? this : new yC(RC(this.text, CC, DC), Math.min(DC, this.length) - Math.max(0, CC));
        if (1 & oC) {
          let CC = lC.pop(),
            DC = XC(aC.text, CC.text.slice(), 0, aC.length);
          if (DC.length <= 32) lC.push(new yC(DC, CC.length + aC.length));
          else {
            let CC = DC.length >> 1;
            lC.push(new yC(DC.slice(0, CC)), new yC(DC.slice(CC)))
          }
        } else lC.push(aC)
      }
      replace(CC, DC, lC) {
        if (!(lC instanceof yC)) return super.replace(CC, DC, lC);
        [CC, DC] = uC(this, CC, DC);
        let oC = XC(this.text, XC(lC.text, RC(this.text, 0, CC)), DC),
          aC = this.length + lC.length - (DC - CC);
        return oC.length <= 32 ? new yC(oC, aC) : iC.from(yC.split(oC, []), aC)
      }
      sliceString(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [CC, DC] = uC(this, CC, DC);
        let oC = "";
        for (let aC = 0, PC = 0; aC <= DC && PC < this.text.length; PC++) {
          let AC = this.text[PC],
            KC = aC + AC.length;
          aC > CC && PC && (oC += lC), CC < KC && DC > aC && (oC += AC.slice(Math.max(0, CC - aC), DC - aC)), aC = KC + 1
        }
        return oC
      }
      flatten(CC) {
        for (let DC of this.text) CC.push(DC)
      }
      scanIdentical() {
        return 0
      }
      static split(CC, DC) {
        let lC = [],
          oC = -1;
        for (let aC of CC) lC.push(aC), oC += aC.length + 1, 32 == lC.length && (DC.push(new yC(lC, oC)), lC = [], oC = -1);
        return oC > -1 && DC.push(new yC(lC, oC)), DC
      }
    }
    class iC extends rC {
      constructor(CC, DC) {
        super(), this.children = CC, this.length = DC, this.lines = 0;
        for (let lC of CC) this.lines += lC.lines
      }
      lineInner(CC, DC, lC, oC) {
        for (let aC = 0;; aC++) {
          let PC = this.children[aC],
            AC = oC + PC.length,
            KC = lC + PC.lines - 1;
          if ((DC ? KC : AC) >= CC) return PC.lineInner(CC, DC, lC, oC);
          oC = AC + 1, lC = KC + 1
        }
      }
      decompose(CC, DC, lC, oC) {
        for (let aC = 0, PC = 0; PC <= DC && aC < this.children.length; aC++) {
          let AC = this.children[aC],
            KC = PC + AC.length;
          if (CC <= KC && DC >= PC) {
            let aC = oC & ((PC <= CC ? 1 : 0) | (KC >= DC ? 2 : 0));
            PC >= CC && KC <= DC && !aC ? lC.push(AC) : AC.decompose(CC - PC, DC - PC, lC, aC)
          }
          PC = KC + 1
        }
      }
      replace(CC, DC, lC) {
        if ([CC, DC] = uC(this, CC, DC), lC.lines < this.lines)
          for (let oC = 0, aC = 0; oC < this.children.length; oC++) {
            let PC = this.children[oC],
              AC = aC + PC.length;
            if (CC >= aC && DC <= AC) {
              let KC = PC.replace(CC - aC, DC - aC, lC),
                LC = this.lines - PC.lines + KC.lines;
              if (KC.lines < LC >> 4 && KC.lines > LC >> 6) {
                let aC = this.children.slice();
                return aC[oC] = KC, new iC(aC, this.length - (DC - CC) + lC.length)
              }
              return super.replace(aC, AC, KC)
            }
            aC = AC + 1
          }
        return super.replace(CC, DC, lC)
      }
      sliceString(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [CC, DC] = uC(this, CC, DC);
        let oC = "";
        for (let aC = 0, PC = 0; aC < this.children.length && PC <= DC; aC++) {
          let AC = this.children[aC],
            KC = PC + AC.length;
          PC > CC && aC && (oC += lC), CC < KC && DC > PC && (oC += AC.sliceString(CC - PC, DC - PC, lC)), PC = KC + 1
        }
        return oC
      }
      flatten(CC) {
        for (let DC of this.children) DC.flatten(CC)
      }
      scanIdentical(CC, DC) {
        if (!(CC instanceof iC)) return 0;
        let lC = 0,
          [oC, aC, PC, AC] = DC > 0 ? [0, 0, this.children.length, CC.children.length] : [this.children.length - 1, CC.children.length - 1, -1, -1];
        for (;; oC += DC, aC += DC) {
          if (oC == PC || aC == AC) return lC;
          let KC = this.children[oC],
            LC = CC.children[aC];
          if (KC != LC) return lC + KC.scanIdentical(LC, DC);
          lC += KC.length + 1
        }
      }
      static from(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC.reduce(((CC, DC) => CC + DC.length + 1), -1),
          lC = 0;
        for (let hC of CC) lC += hC.lines;
        if (lC < 32) {
          let lC = [];
          for (let DC of CC) DC.flatten(lC);
          return new yC(lC, DC)
        }
        let oC = Math.max(32, lC >> 5),
          aC = oC << 1,
          PC = oC >> 1,
          AC = [],
          KC = 0,
          LC = -1,
          vC = [];

        function bC(CC) {
          let DC;
          if (CC.lines > aC && CC instanceof iC)
            for (let lC of CC.children) bC(lC);
          else CC.lines > PC && (KC > PC || !KC) ? (cC(), AC.push(CC)) : CC instanceof yC && KC && (DC = vC[vC.length - 1]) instanceof yC && CC.lines + DC.lines <= 32 ? (KC += CC.lines, LC += CC.length + 1, vC[vC.length - 1] = new yC(DC.text.concat(CC.text), DC.length + 1 + CC.length)) : (KC + CC.lines > oC && cC(), KC += CC.lines, LC += CC.length + 1, vC.push(CC))
        }

        function cC() {
          0 != KC && (AC.push(1 == vC.length ? vC[0] : iC.from(vC, LC)), LC = -1, KC = vC.length = 0)
        }
        for (let hC of CC) bC(hC);
        return cC(), 1 == AC.length ? AC[0] : new iC(AC, DC)
      }
    }

    function XC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let aC = 0, PC = 0, AC = !0; PC < CC.length && aC <= oC; PC++) {
        let KC = CC[PC],
          LC = aC + KC.length;
        LC >= lC && (LC > oC && (KC = KC.slice(0, oC - aC)), aC < lC && (KC = KC.slice(lC - aC)), AC ? (DC[DC.length - 1] += KC, AC = !1) : DC.push(KC)), aC = LC + 1
      }
      return DC
    }

    function RC(CC, DC, lC) {
      return XC(CC, [""], DC, lC)
    }
    rC.empty = new yC([""], 0);
    class EC {
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = DC, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [CC], this.offsets = [DC > 0 ? 1 : (CC instanceof yC ? CC.text.length : CC.children.length) << 1]
      }
      nextInner(CC, DC) {
        for (this.done = this.lineBreak = !1;;) {
          let lC = this.nodes.length - 1,
            oC = this.nodes[lC],
            aC = this.offsets[lC],
            PC = aC >> 1,
            AC = oC instanceof yC ? oC.text.length : oC.children.length;
          if (PC == (DC > 0 ? AC : 0)) {
            if (0 == lC) return this.done = !0, this.value = "", this;
            DC > 0 && this.offsets[lC - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & aC) == (DC > 0 ? 0 : 1)) {
            if (this.offsets[lC] += DC, 0 == CC) return this.lineBreak = !0, this.value = "\n", this;
            CC--
          } else if (oC instanceof yC) {
            let aC = oC.text[PC + (DC < 0 ? -1 : 0)];
            if (this.offsets[lC] += DC, aC.length > Math.max(0, CC)) return this.value = 0 == CC ? aC : DC > 0 ? aC.slice(CC) : aC.slice(0, aC.length - CC), this;
            CC -= aC.length
          } else {
            let aC = oC.children[PC + (DC < 0 ? -1 : 0)];
            CC > aC.length ? (CC -= aC.length, this.offsets[lC] += DC) : (DC < 0 && this.offsets[lC]--, this.nodes.push(aC), this.offsets.push(DC > 0 ? 1 : (aC instanceof yC ? aC.text.length : aC.children.length) << 1))
          }
        }
      }
      next() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return CC < 0 && (this.nextInner(-CC, -this.dir), CC = this.value.length), this.nextInner(CC, this.dir)
      }
    }
    class xC {
      constructor(CC, DC, lC) {
        this.value = "", this.done = !1, this.cursor = new EC(CC, DC > lC ? -1 : 1), this.pos = DC > lC ? CC.length : 0, this.from = Math.min(DC, lC), this.to = Math.max(DC, lC)
      }
      nextInner(CC, DC) {
        if (DC < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        CC += Math.max(0, DC < 0 ? this.pos - this.to : this.from - this.pos);
        let lC = DC < 0 ? this.pos - this.from : this.to - this.pos;
        CC > lC && (CC = lC), lC -= CC;
        let {
          value: oC
        } = this.cursor.next(CC);
        return this.pos += (oC.length + CC) * DC, this.value = oC.length <= lC ? oC : DC < 0 ? oC.slice(oC.length - lC) : oC.slice(0, lC), this.done = !this.value, this
      }
      next() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return CC < 0 ? CC = Math.max(CC, this.from - this.pos) : CC > 0 && (CC = Math.min(CC, this.to - this.pos)), this.nextInner(CC, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class nC {
      constructor(CC) {
        this.inner = CC, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: DC,
            lineBreak: lC,
            value: oC
          } = this.inner.next(CC);
        return DC && this.afterBreak ? (this.value = "", this.afterBreak = !1) : DC ? (this.done = !0, this.value = "") : lC ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = oC, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (rC.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, EC.prototype[Symbol.iterator] = xC.prototype[Symbol.iterator] = nC.prototype[Symbol.iterator] = function() {
      return this
    });
    class wC {
      constructor(CC, DC, lC, oC) {
        this.from = CC, this.to = DC, this.number = lC, this.text = oC
      }
      get length() {
        return this.to - this.from
      }
    }

    function uC(CC, DC, lC) {
      return [DC = Math.max(0, Math.min(CC.length, DC)), Math.max(DC, Math.min(CC.length, lC))]
    }

    function jC(CC, DC) {
      return LC(CC, DC, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function SC(CC, DC) {
      let lC = CC.charCodeAt(DC);
      if (!((oC = lC) >= 55296 && oC < 56320) || DC + 1 == CC.length) return lC;
      var oC;
      let aC = CC.charCodeAt(DC + 1);
      return function(CC) {
        return CC >= 56320 && CC < 57344
      }(aC) ? aC - 56320 + (lC - 55296 << 10) + 65536 : lC
    }

    function BC(CC) {
      return CC <= 65535 ? String.fromCharCode(CC) : (CC -= 65536, String.fromCharCode(55296 + (CC >> 10), 56320 + (1023 & CC)))
    }

    function sC(CC) {
      return CC < 65536 ? 1 : 2
    }
    const ZC = /\r\n?|\n/;
    var UC = function(CC) {
      return CC[CC.Simple = 0] = "Simple", CC[CC.TrackDel = 1] = "TrackDel", CC[CC.TrackBefore = 2] = "TrackBefore", CC[CC.TrackAfter = 3] = "TrackAfter", CC
    }(UC || (UC = {}));
    class TC {
      constructor(CC) {
        this.sections = CC
      }
      get length() {
        let CC = 0;
        for (let DC = 0; DC < this.sections.length; DC += 2) CC += this.sections[DC];
        return CC
      }
      get newLength() {
        let CC = 0;
        for (let DC = 0; DC < this.sections.length; DC += 2) {
          let lC = this.sections[DC + 1];
          CC += lC < 0 ? this.sections[DC] : lC
        }
        return CC
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(CC) {
        for (let DC = 0, lC = 0, oC = 0; DC < this.sections.length;) {
          let aC = this.sections[DC++],
            PC = this.sections[DC++];
          PC < 0 ? (CC(lC, oC, aC), oC += aC) : oC += PC, lC += aC
        }
      }
      iterChangedRanges(CC) {
        eC(this, CC, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let CC = [];
        for (let DC = 0; DC < this.sections.length;) {
          let lC = this.sections[DC++],
            oC = this.sections[DC++];
          oC < 0 ? CC.push(lC, oC) : CC.push(oC, lC)
        }
        return new TC(CC)
      }
      composeDesc(CC) {
        return this.empty ? CC : CC.empty ? this : tC(this, CC)
      }
      mapDesc(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return CC.empty ? this : qC(this, CC, DC)
      }
      mapPos(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : UC.Simple,
          oC = 0,
          aC = 0;
        for (let PC = 0; PC < this.sections.length;) {
          let AC = this.sections[PC++],
            KC = this.sections[PC++],
            LC = oC + AC;
          if (KC < 0) {
            if (LC > CC) return aC + (CC - oC);
            aC += AC
          } else {
            if (lC != UC.Simple && LC >= CC && (lC == UC.TrackDel && oC < CC && LC > CC || lC == UC.TrackBefore && oC < CC || lC == UC.TrackAfter && LC > CC)) return null;
            if (LC > CC || LC == CC && DC < 0 && !AC) return CC == oC || DC < 0 ? aC : aC + KC;
            aC += KC
          }
          oC = LC
        }
        if (CC > oC) throw new RangeError(`Position ${CC} is out of range for changeset of length ${oC}`);
        return aC
      }
      touchesRange(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC;
        for (let lC = 0, oC = 0; lC < this.sections.length && oC <= DC;) {
          let aC = oC + this.sections[lC++];
          if (this.sections[lC++] >= 0 && oC <= DC && aC >= CC) return !(oC < CC && aC > DC) || "cover";
          oC = aC
        }
        return !1
      }
      toString() {
        let CC = "";
        for (let DC = 0; DC < this.sections.length;) {
          let lC = this.sections[DC++],
            oC = this.sections[DC++];
          CC += (CC ? " " : "") + lC + (oC >= 0 ? ":" + oC : "")
        }
        return CC
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(CC) {
        if (!Array.isArray(CC) || CC.length % 2 || CC.some((CC => "number" != typeof CC))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new TC(CC)
      }
      static create(CC) {
        return new TC(CC)
      }
    }
    class dC extends TC {
      constructor(CC, DC) {
        super(CC), this.inserted = DC
      }
      apply(CC) {
        if (this.length != CC.length) throw new RangeError("Applying change set to a document with the wrong length");
        return eC(this, ((DC, lC, oC, aC, PC) => CC = CC.replace(oC, oC + (lC - DC), PC)), !1), CC
      }
      mapDesc(CC) {
        return qC(this, CC, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(CC) {
        let DC = this.sections.slice(),
          lC = [];
        for (let oC = 0, aC = 0; oC < DC.length; oC += 2) {
          let PC = DC[oC],
            AC = DC[oC + 1];
          if (AC >= 0) {
            DC[oC] = AC, DC[oC + 1] = PC;
            let KC = oC >> 1;
            for (; lC.length < KC;) lC.push(rC.empty);
            lC.push(PC ? CC.slice(aC, aC + PC) : rC.empty)
          }
          aC += PC
        }
        return new dC(DC, lC)
      }
      compose(CC) {
        return this.empty ? CC : CC.empty ? this : tC(this, CC, !0)
      }
      map(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return CC.empty ? this : qC(this, CC, DC, !0)
      }
      iterChanges(CC) {
        eC(this, CC, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return TC.create(this.sections)
      }
      filter(CC) {
        let DC = [],
          lC = [],
          oC = [],
          aC = new FC(this);
        CC: for (let PC = 0, AC = 0;;) {
          let KC = PC == CC.length ? 1e9 : CC[PC++];
          for (; AC < KC || AC == KC && 0 == aC.len;) {
            if (aC.done) break CC;
            let CC = Math.min(aC.len, KC - AC);
            MC(oC, CC, -1);
            let PC = -1 == aC.ins ? -1 : 0 == aC.off ? aC.ins : 0;
            MC(DC, CC, PC), PC > 0 && IC(lC, DC, aC.text), aC.forward(CC), AC += CC
          }
          let LC = CC[PC++];
          for (; AC < LC;) {
            if (aC.done) break CC;
            let CC = Math.min(aC.len, LC - AC);
            MC(DC, CC, -1), MC(oC, CC, -1 == aC.ins ? -1 : 0 == aC.off ? aC.ins : 0), aC.forward(CC), AC += CC
          }
        }
        return {
          changes: new dC(DC, lC),
          filtered: TC.create(oC)
        }
      }
      toJSON() {
        let CC = [];
        for (let DC = 0; DC < this.sections.length; DC += 2) {
          let lC = this.sections[DC],
            oC = this.sections[DC + 1];
          oC < 0 ? CC.push(lC) : 0 == oC ? CC.push([lC]) : CC.push([lC].concat(this.inserted[DC >> 1].toJSON()))
        }
        return CC
      }
      static of (CC, DC, lC) {
        let oC = [],
          aC = [],
          PC = 0,
          AC = null;

        function KC() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !oC.length) return;
          PC < DC && MC(oC, DC - PC, -1);
          let CC = new dC(oC, aC);
          AC = AC ? AC.compose(CC.map(AC)) : CC, oC = [], aC = [], PC = 0
        }
        return function CC(LC) {
          if (Array.isArray(LC))
            for (let DC of LC) CC(DC);
          else if (LC instanceof dC) {
            if (LC.length != DC) throw new RangeError(`Mismatched change set length (got ${LC.length}, expected ${DC})`);
            KC(), AC = AC ? AC.compose(LC.map(AC)) : LC
          } else {
            let {
              from: CC,
              to: AC = CC,
              insert: vC
            } = LC;
            if (CC > AC || CC < 0 || AC > DC) throw new RangeError(`Invalid change range ${CC} to ${AC} (in doc of length ${DC})`);
            let bC = vC ? "string" == typeof vC ? rC.of(vC.split(lC || ZC)) : vC : rC.empty,
              cC = bC.length;
            if (CC == AC && 0 == cC) return;
            CC < PC && KC(), CC > PC && MC(oC, CC - PC, -1), MC(oC, AC - CC, cC), IC(aC, oC, bC), PC = AC
          }
        }(CC), KC(!AC), AC
      }
      static empty(CC) {
        return new dC(CC ? [CC, -1] : [], [])
      }
      static fromJSON(CC) {
        if (!Array.isArray(CC)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let DC = [],
          lC = [];
        for (let oC = 0; oC < CC.length; oC++) {
          let aC = CC[oC];
          if ("number" == typeof aC) DC.push(aC, -1);
          else {
            if (!Array.isArray(aC) || "number" != typeof aC[0] || aC.some(((CC, DC) => DC && "string" != typeof CC))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == aC.length) DC.push(aC[0], 0);
            else {
              for (; lC.length < oC;) lC.push(rC.empty);
              lC[oC] = rC.of(aC.slice(1)), DC.push(aC[0], lC[oC].length)
            }
          }
        }
        return new dC(DC, lC)
      }
      static createSet(CC, DC) {
        return new dC(CC, DC)
      }
    }

    function MC(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == DC && lC <= 0) return;
      let aC = CC.length - 2;
      aC >= 0 && lC <= 0 && lC == CC[aC + 1] ? CC[aC] += DC : aC >= 0 && 0 == DC && 0 == CC[aC] ? CC[aC + 1] += lC : oC ? (CC[aC] += DC, CC[aC + 1] += lC) : CC.push(DC, lC)
    }

    function IC(CC, DC, lC) {
      if (0 == lC.length) return;
      let oC = DC.length - 2 >> 1;
      if (oC < CC.length) CC[CC.length - 1] = CC[CC.length - 1].append(lC);
      else {
        for (; CC.length < oC;) CC.push(rC.empty);
        CC.push(lC)
      }
    }

    function eC(CC, DC, lC) {
      let oC = CC.inserted;
      for (let aC = 0, PC = 0, AC = 0; AC < CC.sections.length;) {
        let KC = CC.sections[AC++],
          LC = CC.sections[AC++];
        if (LC < 0) aC += KC, PC += KC;
        else {
          let vC = aC,
            bC = PC,
            cC = rC.empty;
          for (; vC += KC, bC += LC, LC && oC && (cC = cC.append(oC[AC - 2 >> 1])), !(lC || AC == CC.sections.length || CC.sections[AC + 1] < 0);) KC = CC.sections[AC++], LC = CC.sections[AC++];
          DC(aC, vC, PC, bC, cC), aC = vC, PC = bC
        }
      }
    }

    function qC(CC, DC, lC) {
      let oC = [],
        aC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        PC = new FC(CC),
        AC = new FC(DC),
        KC = 0;
      for (let LC = -1;;) {
        if (++KC > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (PC.done && AC.len || AC.done && PC.len) throw new Error("Mismatched change set lengths");
        if (-1 == PC.ins && -1 == AC.ins) {
          let CC = Math.min(PC.len, AC.len);
          MC(oC, CC, -1), PC.forward(CC), AC.forward(CC)
        } else if (AC.ins >= 0 && (PC.ins < 0 || LC == PC.i || 0 == PC.off && (AC.len < PC.len || AC.len == PC.len && !lC))) {
          let CC = AC.len;
          for (MC(oC, AC.ins, -1); CC;) {
            if (++KC > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let DC = Math.min(PC.len, CC);
            PC.ins >= 0 && LC < PC.i && PC.len <= DC && (MC(oC, 0, PC.ins), aC && IC(aC, oC, PC.text), LC = PC.i), PC.forward(DC), CC -= DC
          }
          AC.next()
        } else {
          if (!(PC.ins >= 0)) {
            if (PC.done && AC.done) return aC ? dC.createSet(oC, aC) : TC.create(oC);
            throw new Error("Mismatched change set lengths")
          } {
            let CC = 0,
              DC = PC.len;
            for (; DC;) {
              if (++KC > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == AC.ins) {
                let lC = Math.min(DC, AC.len);
                CC += lC, DC -= lC, AC.forward(lC)
              } else {
                if (!(0 == AC.ins && AC.len < DC)) break;
                DC -= AC.len, AC.next()
              }
            }
            MC(oC, CC, LC < PC.i ? PC.ins : 0), aC && LC < PC.i && IC(aC, oC, PC.text), LC = PC.i, PC.forward(PC.len - DC)
          }
        }
      }
    }

    function tC(CC, DC) {
      let lC = [],
        oC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        aC = new FC(CC),
        PC = new FC(DC),
        AC = 0;
      for (let KC = !1;;) {
        if (++AC > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (aC.done && PC.done) return oC ? dC.createSet(lC, oC) : TC.create(lC);
        if (0 == aC.ins) MC(lC, aC.len, 0, KC), aC.next();
        else if (0 != PC.len || PC.done) {
          if (aC.done || PC.done) throw new Error("Mismatched change set lengths");
          {
            let CC = Math.min(aC.len2, PC.len),
              DC = lC.length;
            if (-1 == aC.ins) {
              let DC = -1 == PC.ins ? -1 : PC.off ? 0 : PC.ins;
              MC(lC, CC, DC, KC), oC && DC && IC(oC, lC, PC.text)
            } else - 1 == PC.ins ? (MC(lC, aC.off ? 0 : aC.len, CC, KC), oC && IC(oC, lC, aC.textBit(CC))) : (MC(lC, aC.off ? 0 : aC.len, PC.off ? 0 : PC.ins, KC), oC && !PC.off && IC(oC, lC, PC.text));
            KC = (aC.ins > CC || PC.ins >= 0 && PC.len > CC) && (KC || lC.length > DC), aC.forward2(CC), PC.forward(CC)
          }
        } else MC(lC, 0, PC.ins, KC), oC && IC(oC, lC, PC.text), PC.next()
      }
    }
    class FC {
      constructor(CC) {
        this.set = CC, this.i = 0, this.next()
      }
      next() {
        let {
          sections: CC
        } = this.set;
        this.i < CC.length ? (this.len = CC[this.i++], this.ins = CC[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
      }
      get done() {
        return -2 == this.ins
      }
      get len2() {
        return this.ins < 0 ? this.len : this.ins
      }
      get text() {
        let {
          inserted: CC
        } = this.set, DC = this.i - 2 >> 1;
        return DC >= CC.length ? rC.empty : CC[DC]
      }
      textBit(CC) {
        let {
          inserted: DC
        } = this.set, lC = this.i - 2 >> 1;
        return lC >= DC.length && !CC ? rC.empty : DC[lC].slice(this.off, null == CC ? void 0 : this.off + CC)
      }
      forward(CC) {
        CC == this.len ? this.next() : (this.len -= CC, this.off += CC)
      }
      forward2(CC) {
        -1 == this.ins ? this.forward(CC) : CC == this.ins ? this.next() : (this.ins -= CC, this.off += CC)
      }
    }
    class JC {
      constructor(CC, DC, lC) {
        this.from = CC, this.to = DC, this.flags = lC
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
        let CC = 7 & this.flags;
        return 7 == CC ? null : CC
      }
      get goalColumn() {
        let CC = this.flags >> 6;
        return 16777215 == CC ? void 0 : CC
      }
      map(CC) {
        let DC, lC, oC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? DC = lC = CC.mapPos(this.from, oC) : (DC = CC.mapPos(this.from, 1), lC = CC.mapPos(this.to, -1)), DC == this.from && lC == this.to ? this : new JC(DC, lC, this.flags)
      }
      extend(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC,
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (CC <= this.anchor && DC >= this.anchor) return OC.range(CC, DC, void 0, void 0, lC);
        let oC = Math.abs(CC - this.anchor) > Math.abs(DC - this.anchor) ? CC : DC;
        return OC.range(this.anchor, oC, void 0, void 0, lC)
      }
      eq(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == CC.anchor && this.head == CC.head && this.goalColumn == CC.goalColumn && (!DC || !this.empty || this.assoc == CC.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(CC) {
        if (!CC || "number" != typeof CC.anchor || "number" != typeof CC.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return OC.range(CC.anchor, CC.head)
      }
      static create(CC, DC, lC) {
        return new JC(CC, DC, lC)
      }
    }
    class OC {
      constructor(CC, DC) {
        this.Ey = CC, this.mainIndex = DC
      }
      map(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return CC.empty ? this : OC.create(this.Ey.map((lC => lC.map(CC, DC))), this.mainIndex)
      }
      eq(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.Ey.length != CC.Ey.length || this.mainIndex != CC.mainIndex) return !1;
        for (let lC = 0; lC < this.Ey.length; lC++)
          if (!this.Ey[lC].eq(CC.Ey[lC], DC)) return !1;
        return !0
      }
      get main() {
        return this.Ey[this.mainIndex]
      }
      asSingle() {
        return 1 == this.Ey.length ? this : new OC([this.main], 0)
      }
      addRange(CC) {
        let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return OC.create([CC].concat(this.Ey), DC ? 0 : this.mainIndex + 1)
      }
      replaceRange(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          lC = this.Ey.slice();
        return lC[DC] = CC, OC.create(lC, this.mainIndex)
      }
      toJSON() {
        return {
          Ey: this.Ey.map((CC => CC.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(CC) {
        if (!CC || !Array.isArray(CC.Ey) || "number" != typeof CC.main || CC.main >= CC.Ey.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new OC(CC.Ey.map((CC => JC.fromJSON(CC))), CC.main)
      }
      static single(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC;
        return new OC([OC.range(CC, DC)], 0)
      }
      static create(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == CC.length) throw new RangeError("A selection needs at least one range");
        for (let lC = 0, oC = 0; oC < CC.length; oC++) {
          let aC = CC[oC];
          if (aC.empty ? aC.from <= lC : aC.from < lC) return OC.normalized(CC.slice(), DC);
          lC = aC.to
        }
        return new OC(CC, DC)
      }
      static cursor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          lC = arguments.length > 2 ? arguments[2] : void 0,
          oC = arguments.length > 3 ? arguments[3] : void 0;
        return JC.create(CC, CC, (0 == DC ? 0 : DC < 0 ? 8 : 16) | (null == lC ? 7 : Math.min(6, lC)) | (null !== oC && void 0 !== oC ? oC : 16777215) << 6)
      }
      static range(CC, DC, lC, oC, aC) {
        let PC = (null !== lC && void 0 !== lC ? lC : 16777215) << 6 | (null == oC ? 7 : Math.min(6, oC));
        return aC || CC == DC || (aC = DC < CC ? 1 : -1), DC < CC ? JC.create(DC, CC, 48 | PC) : JC.create(CC, DC, (aC ? aC < 0 ? 8 : 16 : 0) | PC)
      }
      static normalized(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          lC = CC[DC];
        CC.sort(((CC, DC) => CC.from - DC.from)), DC = CC.indexOf(lC);
        for (let oC = 1; oC < CC.length; oC++) {
          let lC = CC[oC],
            aC = CC[oC - 1];
          if (lC.empty ? lC.from <= aC.to : lC.from < aC.to) {
            let PC = aC.from,
              AC = Math.max(lC.to, aC.to);
            oC <= DC && DC--, CC.splice(--oC, 2, lC.anchor > lC.head ? OC.range(AC, PC) : OC.range(PC, AC))
          }
        }
        return new OC(CC, DC)
      }
    }

    function VC(CC, DC) {
      for (let lC of CC.Ey)
        if (lC.to > DC) throw new RangeError("Selection points outside of document")
    }
    let HC = 0;
    class WC {
      constructor(CC, DC, lC, oC, aC) {
        this.combine = CC, this.compareInput = DC, this.compare = lC, this.isStatic = oC, this.id = HC++, this.default = CC([]), this.extensions = "function" == typeof aC ? aC(this) : aC
      }
      get reader() {
        return this
      }
      static define() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new WC(CC.combine || (CC => CC), CC.compareInput || ((CC, DC) => CC === DC), CC.compare || (CC.combine ? (CC, DC) => CC === DC : mC), !!CC.static, CC.enables)
      }
      of(CC) {
        return new fC([], this, 0, CC)
      }
      compute(CC, DC) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new fC(CC, this, 1, DC)
      }
      computeN(CC, DC) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new fC(CC, this, 2, DC)
      }
      from(CC, DC) {
        return DC || (DC = CC => CC), this.compute([CC], (lC => DC(lC.field(CC))))
      }
    }

    function mC(CC, DC) {
      return CC == DC || CC.length == DC.length && CC.every(((CC, lC) => CC === DC[lC]))
    }
    class fC {
      constructor(CC, DC, lC, oC) {
        this.dependencies = CC, this.facet = DC, this.type = lC, this.value = oC, this.id = HC++
      }
      dynamicSlot(CC) {
        var DC;
        let lC = this.value,
          oC = this.facet.compareInput,
          aC = this.id,
          PC = CC[aC] >> 1,
          AC = 2 == this.type,
          KC = !1,
          LC = !1,
          vC = [];
        for (let bC of this.dependencies) "doc" == bC ? KC = !0 : "selection" == bC ? LC = !0 : 0 == (1 & (null !== (DC = CC[bC.id]) && void 0 !== DC ? DC : 1)) && vC.push(CC[bC.id]);
        return {
          create: CC => (CC.values[PC] = lC(CC), 1),
          update(CC, DC) {
            if (KC && DC.docChanged || LC && (DC.docChanged || DC.selection) || gC(CC, vC)) {
              let DC = lC(CC);
              if (AC ? !GC(DC, CC.values[PC], oC) : !oC(DC, CC.values[PC])) return CC.values[PC] = DC, 1
            }
            return 0
          },
          reconfigure: (CC, DC) => {
            let KC, LC = DC.config.address[aC];
            if (null != LC) {
              let aC = bD(DC, LC);
              if (this.dependencies.every((lC => lC instanceof WC ? DC.facet(lC) === CC.facet(lC) : !(lC instanceof NC) || DC.field(lC, !1) == CC.field(lC, !1))) || (AC ? GC(KC = lC(CC), aC, oC) : oC(KC = lC(CC), aC))) return CC.values[PC] = aC, 0
            } else KC = lC(CC);
            return CC.values[PC] = KC, 1
          }
        }
      }
    }

    function GC(CC, DC, lC) {
      if (CC.length != DC.length) return !1;
      for (let oC = 0; oC < CC.length; oC++)
        if (!lC(CC[oC], DC[oC])) return !1;
      return !0
    }

    function gC(CC, DC) {
      let lC = !1;
      for (let oC of DC) 1 & vD(CC, oC) && (lC = !0);
      return lC
    }

    function zC(CC, DC, lC) {
      let oC = lC.map((DC => CC[DC.id])),
        aC = lC.map((CC => CC.type)),
        PC = oC.filter((CC => !(1 & CC))),
        AC = CC[DC.id] >> 1;

      function KC(CC) {
        let lC = [];
        for (let DC = 0; DC < oC.length; DC++) {
          let PC = bD(CC, oC[DC]);
          if (2 == aC[DC])
            for (let CC of PC) lC.push(CC);
          else lC.push(PC)
        }
        return DC.combine(lC)
      }
      return {
        create(CC) {
          for (let DC of oC) vD(CC, DC);
          return CC.values[AC] = KC(CC), 1
        },
        update(CC, lC) {
          if (!gC(CC, PC)) return 0;
          let oC = KC(CC);
          return DC.compare(oC, CC.values[AC]) ? 0 : (CC.values[AC] = oC, 1)
        },
        reconfigure(CC, aC) {
          let PC = gC(CC, oC),
            LC = aC.config.facets[DC.id],
            vC = aC.facet(DC);
          if (LC && !PC && mC(lC, LC)) return CC.values[AC] = vC, 0;
          let bC = KC(CC);
          return DC.compare(bC, vC) ? (CC.values[AC] = vC, 0) : (CC.values[AC] = bC, 1)
        }
      }
    }
    const YC = WC.define({
      static: !0
    });
    class NC {
      constructor(CC, DC, lC, oC, aC) {
        this.id = CC, this.createF = DC, this.updateF = lC, this.compareF = oC, this.spec = aC, this.provides = void 0
      }
      static define(CC) {
        let DC = new NC(HC++, CC.create, CC.update, CC.compare || ((CC, DC) => CC === DC), CC);
        return CC.provide && (DC.provides = CC.provide(DC)), DC
      }
      create(CC) {
        let DC = CC.facet(YC).find((CC => CC.field == this));
        return ((null === DC || void 0 === DC ? void 0 : DC.create) || this.createF)(CC)
      }
      slot(CC) {
        let DC = CC[this.id] >> 1;
        return {
          create: CC => (CC.values[DC] = this.create(CC), 1),
          update: (CC, lC) => {
            let oC = CC.values[DC],
              aC = this.updateF(oC, lC);
            return this.compareF(oC, aC) ? 0 : (CC.values[DC] = aC, 1)
          },
          reconfigure: (CC, lC) => {
            let oC, aC = CC.facet(YC),
              PC = lC.facet(YC);
            return (oC = aC.find((CC => CC.field == this))) && oC != PC.find((CC => CC.field == this)) ? (CC.values[DC] = oC.create(CC), 1) : null != lC.config.address[this.id] ? (CC.values[DC] = lC.field(this), 0) : (CC.values[DC] = this.create(CC), 1)
          }
        }
      }
      init(CC) {
        return [this, YC.of({
          field: this,
          create: CC
        })]
      }
      get extension() {
        return this
      }
    }
    const pC = 4,
      CD = 3,
      DD = 2,
      lD = 1;

    function oD(CC) {
      return DC => new PD(DC, CC)
    }
    const aD = {
      highest: oD(0),
      high: oD(lD),
      default: oD(DD),
      low: oD(CD),
      lowest: oD(pC)
    };
    class PD {
      constructor(CC, DC) {
        this.inner = CC, this.prec = DC
      }
    }
    class AD {
      of(CC) {
        return new KD(this, CC)
      }
      reconfigure(CC) {
        return AD.reconfigure.of({
          compartment: this,
          extension: CC
        })
      }
      get(CC) {
        return CC.config.compartments.get(this)
      }
    }
    class KD {
      constructor(CC, DC) {
        this.compartment = CC, this.inner = DC
      }
    }
    class LD {
      constructor(CC, DC, lC, oC, aC, PC) {
        for (this.base = CC, this.compartments = DC, this.dynamicSlots = lC, this.address = oC, this.staticValues = aC, this.facets = PC, this.statusTemplate = []; this.statusTemplate.length < lC.length;) this.statusTemplate.push(0)
      }
      staticFacet(CC) {
        let DC = this.address[CC.id];
        return null == DC ? CC.default : this.staticValues[DC >> 1]
      }
      static resolve(CC, DC, lC) {
        let oC = [],
          aC = Object.create(null),
          PC = new Map;
        for (let cC of function(CC, DC, lC) {
            let oC = [
                [],
                [],
                [],
                [],
                []
              ],
              aC = new Map;

            function PC(CC, AC) {
              let KC = aC.get(CC);
              if (null != KC) {
                if (KC <= AC) return;
                let DC = oC[KC].indexOf(CC);
                DC > -1 && oC[KC].splice(DC, 1), CC instanceof KD && lC.delete(CC.compartment)
              }
              if (aC.set(CC, AC), Array.isArray(CC))
                for (let DC of CC) PC(DC, AC);
              else if (CC instanceof KD) {
                if (lC.has(CC.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let oC = DC.get(CC.compartment) || CC.inner;
                lC.set(CC.compartment, oC), PC(oC, AC)
              } else if (CC instanceof PD) PC(CC.inner, CC.prec);
              else if (CC instanceof NC) oC[AC].push(CC), CC.provides && PC(CC.provides, AC);
              else if (CC instanceof fC) oC[AC].push(CC), CC.facet.extensions && PC(CC.facet.extensions, DD);
              else {
                let DC = CC.extension;
                if (!DC) throw new Error(`Unrecognized extension value in extension set (${CC}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                PC(DC, AC)
              }
            }
            return PC(CC, DD), oC.reduce(((CC, DC) => CC.concat(DC)))
          }(CC, DC, PC)) cC instanceof NC ? oC.push(cC) : (aC[cC.facet.id] || (aC[cC.facet.id] = [])).push(cC);
        let AC = Object.create(null),
          KC = [],
          LC = [];
        for (let cC of oC) AC[cC.id] = LC.length << 1, LC.push((CC => cC.slot(CC)));
        let vC = null === lC || void 0 === lC ? void 0 : lC.config.facets;
        for (let cC in aC) {
          let CC = aC[cC],
            DC = CC[0].facet,
            oC = vC && vC[cC] || [];
          if (CC.every((CC => 0 == CC.type)))
            if (AC[DC.id] = KC.length << 1 | 1, mC(oC, CC)) KC.push(lC.facet(DC));
            else {
              let oC = DC.combine(CC.map((CC => CC.value)));
              KC.push(lC && DC.compare(oC, lC.facet(DC)) ? lC.facet(DC) : oC)
            }
          else {
            for (let DC of CC) 0 == DC.type ? (AC[DC.id] = KC.length << 1 | 1, KC.push(DC.value)) : (AC[DC.id] = LC.length << 1, LC.push((CC => DC.dynamicSlot(CC))));
            AC[DC.id] = LC.length << 1, LC.push((lC => zC(lC, DC, CC)))
          }
        }
        let bC = LC.map((CC => CC(AC)));
        return new LD(CC, PC, bC, AC, KC, aC)
      }
    }

    function vD(CC, DC) {
      if (1 & DC) return 2;
      let lC = DC >> 1,
        oC = CC.status[lC];
      if (4 == oC) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & oC) return oC;
      CC.status[lC] = 4;
      let aC = CC.computeSlot(CC, CC.config.dynamicSlots[lC]);
      return CC.status[lC] = 2 | aC
    }

    function bD(CC, DC) {
      return 1 & DC ? CC.config.staticValues[DC >> 1] : CC.values[DC >> 1]
    }
    const cD = WC.define(),
      hD = WC.define({
        combine: CC => CC.some((CC => CC)),
        static: !0
      }),
      kD = WC.define({
        combine: CC => CC.length ? CC[0] : void 0,
        static: !0
      }),
      QD = WC.define(),
      rD = WC.define(),
      yD = WC.define(),
      iD = WC.define({
        combine: CC => !!CC.length && CC[0]
      });
    class XD {
      constructor(CC, DC) {
        this.type = CC, this.value = DC
      }
      static define() {
        return new RD
      }
    }
    class RD {
      of(CC) {
        return new XD(this, CC)
      }
    }
    class ED {
      constructor(CC) {
        this.map = CC
      }
      of(CC) {
        return new xD(this, CC)
      }
    }
    class xD {
      constructor(CC, DC) {
        this.type = CC, this.value = DC
      }
      map(CC) {
        let DC = this.type.map(this.value, CC);
        return void 0 === DC ? void 0 : DC == this.value ? this : new xD(this.type, DC)
      }
      is(CC) {
        return this.type == CC
      }
      static define() {
        return new ED((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (CC => CC))
      }
      static mapEffects(CC, DC) {
        if (!CC.length) return CC;
        let lC = [];
        for (let oC of CC) {
          let CC = oC.map(DC);
          CC && lC.push(CC)
        }
        return lC
      }
    }
    xD.reconfigure = xD.define(), xD.appendConfig = xD.define();
    class nD {
      constructor(CC, DC, lC, oC, aC, PC) {
        this.startState = CC, this.changes = DC, this.selection = lC, this.effects = oC, this.annotations = aC, this.scrollIntoView = PC, this._doc = null, this._state = null, lC && VC(lC, DC.newLength), aC.some((CC => CC.type == nD.time)) || (this.annotations = aC.concat(nD.time.of(Date.now())))
      }
      static create(CC, DC, lC, oC, aC, PC) {
        return new nD(CC, DC, lC, oC, aC, PC)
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
      annotation(CC) {
        for (let DC of this.annotations)
          if (DC.type == CC) return DC.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(CC) {
        let DC = this.annotation(nD.userEvent);
        return !(!DC || !(DC == CC || DC.length > CC.length && DC.slice(0, CC.length) == CC && "." == DC[CC.length]))
      }
    }

    function wD(CC, DC) {
      let lC = [];
      for (let oC = 0, aC = 0;;) {
        let PC, AC;
        if (oC < CC.length && (aC == DC.length || DC[aC] >= CC[oC])) PC = CC[oC++], AC = CC[oC++];
        else {
          if (!(aC < DC.length)) return lC;
          PC = DC[aC++], AC = DC[aC++]
        }!lC.length || lC[lC.length - 1] < PC ? lC.push(PC, AC) : lC[lC.length - 1] < AC && (lC[lC.length - 1] = AC)
      }
    }

    function uD(CC, DC, lC) {
      var oC;
      let aC, PC, AC;
      return lC ? (aC = DC.changes, PC = dC.empty(DC.changes.length), AC = CC.changes.compose(DC.changes)) : (aC = DC.changes.map(CC.changes), PC = CC.changes.mapDesc(DC.changes, !0), AC = CC.changes.compose(aC)), {
        changes: AC,
        selection: DC.selection ? DC.selection.map(PC) : null === (oC = CC.selection) || void 0 === oC ? void 0 : oC.map(aC),
        effects: xD.mapEffects(CC.effects, aC).concat(xD.mapEffects(DC.effects, PC)),
        annotations: CC.annotations.length ? CC.annotations.concat(DC.annotations) : DC.annotations,
        scrollIntoView: CC.scrollIntoView || DC.scrollIntoView
      }
    }

    function jD(CC, DC, lC) {
      let oC = DC.selection,
        aC = sD(DC.annotations);
      return DC.userEvent && (aC = aC.concat(nD.userEvent.of(DC.userEvent))), {
        changes: DC.changes instanceof dC ? DC.changes : dC.of(DC.changes || [], lC, CC.facet(kD)),
        selection: oC && (oC instanceof OC ? oC : OC.single(oC.anchor, oC.head)),
        effects: sD(DC.effects),
        annotations: aC,
        scrollIntoView: !!DC.scrollIntoView
      }
    }

    function SD(CC, DC, lC) {
      let oC = jD(CC, DC.length ? DC[0] : {}, CC.doc.length);
      DC.length && !1 === DC[0].filter && (lC = !1);
      for (let PC = 1; PC < DC.length; PC++) {
        !1 === DC[PC].filter && (lC = !1);
        let aC = !!DC[PC].sequential;
        oC = uD(oC, jD(CC, DC[PC], aC ? oC.changes.newLength : CC.doc.length), aC)
      }
      let aC = nD.create(CC, oC.changes, oC.selection, oC.effects, oC.annotations, oC.scrollIntoView);
      return function(CC) {
        let DC = CC.startState,
          lC = DC.facet(yD),
          oC = CC;
        for (let aC = lC.length - 1; aC >= 0; aC--) {
          let PC = lC[aC](CC);
          PC && Object.keys(PC).length && (oC = uD(oC, jD(DC, PC, CC.changes.newLength), !0))
        }
        return oC == CC ? CC : nD.create(DC, CC.changes, CC.selection, oC.effects, oC.annotations, oC.scrollIntoView)
      }(lC ? function(CC) {
        let DC = CC.startState,
          lC = !0;
        for (let aC of DC.facet(QD)) {
          let DC = aC(CC);
          if (!1 === DC) {
            lC = !1;
            break
          }
          Array.isArray(DC) && (lC = !0 === lC ? DC : wD(lC, DC))
        }
        if (!0 !== lC) {
          let oC, aC;
          if (!1 === lC) aC = CC.changes.invertedDesc, oC = dC.empty(DC.doc.length);
          else {
            let DC = CC.changes.filter(lC);
            oC = DC.changes, aC = DC.filtered.mapDesc(DC.changes).invertedDesc
          }
          CC = nD.create(DC, oC, CC.selection && CC.selection.map(aC), xD.mapEffects(CC.effects, aC), CC.annotations, CC.scrollIntoView)
        }
        let oC = DC.facet(rD);
        for (let aC = oC.length - 1; aC >= 0; aC--) {
          let lC = oC[aC](CC);
          CC = lC instanceof nD ? lC : Array.isArray(lC) && 1 == lC.length && lC[0] instanceof nD ? lC[0] : SD(DC, sD(lC), !1)
        }
        return CC
      }(aC) : aC)
    }
    nD.time = XD.define(), nD.userEvent = XD.define(), nD.addToHistory = XD.define(), nD.remote = XD.define();
    const BD = [];

    function sD(CC) {
      return null == CC ? BD : Array.isArray(CC) ? CC : [CC]
    }
    var ZD = function(CC) {
      return CC[CC.Word = 0] = "Word", CC[CC.Space = 1] = "Space", CC[CC.Other = 2] = "Other", CC
    }(ZD || (ZD = {}));
    const UD = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let TD;
    try {
      TD = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (ll) {}

    function dD(CC) {
      return DC => {
        if (!/\S/.test(DC)) return ZD.Space;
        if (function(CC) {
            if (TD) return TD.test(CC);
            for (let DC = 0; DC < CC.length; DC++) {
              let lC = CC[DC];
              if (/\w/.test(lC) || lC > "\x80" && (lC.toUpperCase() != lC.toLowerCase() || UD.test(lC))) return !0
            }
            return !1
          }(DC)) return ZD.Word;
        for (let lC = 0; lC < CC.length; lC++)
          if (DC.indexOf(CC[lC]) > -1) return ZD.Word;
        return ZD.Other
      }
    }
    class MD {
      constructor(CC, DC, lC, oC, aC, PC) {
        this.config = CC, this.doc = DC, this.selection = lC, this.values = oC, this.status = CC.statusTemplate.slice(), this.computeSlot = aC, PC && (PC._state = this);
        for (let AC = 0; AC < this.config.dynamicSlots.length; AC++) vD(this, AC << 1);
        this.computeSlot = null
      }
      field(CC) {
        let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          lC = this.config.address[CC.id];
        if (null != lC) return vD(this, lC), bD(this, lC);
        if (DC) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
        return SD(this, DC, !0)
      }
      applyTransaction(CC) {
        let DC, lC = this.config,
          {
            base: oC,
            compartments: aC
          } = lC;
        for (let AC of CC.effects) AC.is(AD.reconfigure) ? (lC && (aC = new Map, lC.compartments.forEach(((CC, DC) => aC.set(DC, CC))), lC = null), aC.set(AC.value.compartment, AC.value.extension)) : AC.is(xD.reconfigure) ? (lC = null, oC = AC.value) : AC.is(xD.appendConfig) && (lC = null, oC = sD(oC).concat(AC.value));
        if (lC) DC = CC.startState.values.slice();
        else {
          lC = LD.resolve(oC, aC, this), DC = new MD(lC, this.doc, this.selection, lC.dynamicSlots.map((() => null)), ((CC, DC) => DC.reconfigure(CC, this)), null).values
        }
        let PC = CC.startState.facet(hD) ? CC.newSelection : CC.newSelection.asSingle();
        new MD(lC, CC.newDoc, PC, DC, ((DC, lC) => lC.update(DC, CC)), CC)
      }
      replaceSelection(CC) {
        return "string" == typeof CC && (CC = this.toText(CC)), this.changeByRange((DC => ({
          changes: {
            from: DC.from,
            to: DC.to,
            insert: CC
          },
          range: OC.cursor(DC.from + CC.length)
        })))
      }
      changeByRange(CC) {
        let DC = this.selection,
          lC = CC(DC.Ey[0]),
          oC = this.changes(lC.changes),
          aC = [lC.range],
          PC = sD(lC.effects);
        for (let AC = 1; AC < DC.Ey.length; AC++) {
          let lC = CC(DC.Ey[AC]),
            KC = this.changes(lC.changes),
            LC = KC.map(oC);
          for (let CC = 0; CC < AC; CC++) aC[CC] = aC[CC].map(LC);
          let vC = oC.mapDesc(KC, !0);
          aC.push(lC.range.map(vC)), oC = oC.compose(LC), PC = xD.mapEffects(PC, LC).concat(xD.mapEffects(sD(lC.effects), vC))
        }
        return {
          changes: oC,
          selection: OC.create(aC, DC.mainIndex),
          effects: PC
        }
      }
      changes() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return CC instanceof dC ? CC : dC.of(CC, this.doc.length, this.facet(MD.lineSeparator))
      }
      toText(CC) {
        return rC.of(CC.split(this.facet(MD.lineSeparator) || ZC))
      }
      sliceDoc() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(CC, DC, this.lineBreak)
      }
      facet(CC) {
        let DC = this.config.address[CC.id];
        return null == DC ? CC.default : (vD(this, DC), bD(this, DC))
      }
      toJSON(CC) {
        let DC = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (CC)
          for (let lC in CC) {
            let oC = CC[lC];
            oC instanceof NC && null != this.config.address[oC.id] && (DC[lC] = oC.spec.toJSON(this.field(CC[lC]), this))
          }
        return DC
      }
      static fromJSON(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          lC = arguments.length > 2 ? arguments[2] : void 0;
        if (!CC || "string" != typeof CC.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let oC = [];
        if (lC)
          for (let aC in lC)
            if (Object.prototype.hasOwnProperty.call(CC, aC)) {
              let DC = lC[aC],
                PC = CC[aC];
              oC.push(DC.init((CC => DC.spec.fromJSON(PC, CC))))
            } return MD.create({
          doc: CC.doc,
          selection: OC.fromJSON(CC.selection),
          extensions: DC.extensions ? oC.concat([DC.extensions]) : oC
        })
      }
      static create() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          DC = LD.resolve(CC.extensions || [], new Map),
          lC = CC.doc instanceof rC ? CC.doc : rC.of((CC.doc || "").split(DC.staticFacet(MD.lineSeparator) || ZC)),
          oC = CC.selection ? CC.selection instanceof OC ? CC.selection : OC.single(CC.selection.anchor, CC.selection.head) : OC.single(0);
        return VC(oC, lC.length), DC.staticFacet(hD) || (oC = oC.asSingle()), new MD(DC, lC, oC, DC.dynamicSlots.map((() => null)), ((CC, DC) => DC.create(CC)), null)
      }
      get tabSize() {
        return this.facet(MD.tabSize)
      }
      get lineBreak() {
        return this.facet(MD.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(iD)
      }
      phrase(CC) {
        for (var DC = arguments.length, lC = new Array(DC > 1 ? DC - 1 : 0), oC = 1; oC < DC; oC++) lC[oC - 1] = arguments[oC];
        for (let aC of this.facet(MD.phrases))
          if (Object.prototype.hasOwnProperty.call(aC, CC)) {
            CC = aC[CC];
            break
          } return lC.length && (CC = CC.replace(/\$(\$|\d*)/g, ((CC, DC) => {
          if ("$" == DC) return "$";
          let oC = +(DC || 1);
          return !oC || oC > lC.length ? CC : lC[oC - 1]
        }))), CC
      }
      languageDataAt(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          oC = [];
        for (let aC of this.facet(cD))
          for (let PC of aC(this, DC, lC)) Object.prototype.hasOwnProperty.call(PC, CC) && oC.push(PC[CC]);
        return oC
      }
      charCategorizer(CC) {
        let DC = this.languageDataAt("wordChars", CC);
        return dD(DC.length ? DC[0] : "")
      }
      wordAt(CC) {
        let {
          text: DC,
          from: lC,
          length: oC
        } = this.doc.lineAt(CC), aC = this.charCategorizer(CC), PC = CC - lC, AC = CC - lC;
        for (; PC > 0;) {
          let CC = jC(DC, PC, !1);
          if (aC(DC.slice(CC, PC)) != ZD.Word) break;
          PC = CC
        }
        for (; AC < oC;) {
          let CC = jC(DC, AC);
          if (aC(DC.slice(AC, CC)) != ZD.Word) break;
          AC = CC
        }
        return PC == AC ? null : OC.range(PC + lC, AC + lC)
      }
    }

    function ID(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        oC = {};
      for (let aC of CC)
        for (let CC of Object.keys(aC)) {
          let DC = aC[CC],
            PC = oC[CC];
          if (void 0 === PC) oC[CC] = DC;
          else if (PC === DC || void 0 === DC);
          else {
            if (!Object.hasOwnProperty.call(lC, CC)) throw new Error("Config merge conflict for field " + CC);
            oC[CC] = lC[CC](PC, DC)
          }
        }
      for (let aC in DC) void 0 === oC[aC] && (oC[aC] = DC[aC]);
      return oC
    }
    MD.allowMultipleSelections = hD, MD.tabSize = WC.define({
      combine: CC => CC.length ? CC[0] : 4
    }), MD.lineSeparator = kD, MD.readOnly = iD, MD.phrases = WC.define({
      compare(CC, DC) {
        let lC = Object.keys(CC),
          oC = Object.keys(DC);
        return lC.length == oC.length && lC.every((lC => CC[lC] == DC[lC]))
      }
    }), MD.languageData = cD, MD.changeFilter = QD, MD.transactionFilter = rD, MD.transactionExtender = yD, AD.reconfigure = xD.define();
    class eD {
      eq(CC) {
        return this == CC
      }
      range(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC;
        return tD.create(CC, DC, this)
      }
    }

    function qD(CC, DC) {
      return CC == DC || CC.constructor == DC.constructor && CC.eq(DC)
    }
    eD.prototype.startSide = eD.prototype.endSide = 0, eD.prototype.point = !1, eD.prototype.mapMode = UC.TrackDel;
    class tD {
      constructor(CC, DC, lC) {
        this.from = CC, this.to = DC, this.value = lC
      }
      static create(CC, DC, lC) {
        return new tD(CC, DC, lC)
      }
    }

    function FD(CC, DC) {
      return CC.from - DC.from || CC.value.startSide - DC.value.startSide
    }
    class JD {
      constructor(CC, DC, lC, oC) {
        this.from = CC, this.to = DC, this.value = lC, this.dKC = oC
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          aC = lC ? this.to : this.from;
        for (let PC = oC, AC = aC.length;;) {
          if (PC == AC) return PC;
          let oC = PC + AC >> 1,
            KC = aC[oC] - CC || (lC ? this.value[oC].endSide : this.value[oC].startSide) - DC;
          if (oC == PC) return KC >= 0 ? PC : AC;
          KC >= 0 ? AC = oC : PC = oC + 1
        }
      }
      between(CC, DC, lC, oC) {
        for (let aC = this.findIndex(DC, -1e9, !0), PC = this.findIndex(lC, 1e9, !1, aC); aC < PC; aC++)
          if (!1 === oC(this.from[aC] + CC, this.to[aC] + CC, this.value[aC])) return !1
      }
      map(CC, DC) {
        let lC = [],
          oC = [],
          aC = [],
          PC = -1,
          AC = -1;
        for (let KC = 0; KC < this.value.length; KC++) {
          let LC, vC, bC = this.value[KC],
            cC = this.from[KC] + CC,
            hC = this.to[KC] + CC;
          if (cC == hC) {
            let CC = DC.mapPos(cC, bC.startSide, bC.mapMode);
            if (null == CC) continue;
            if (LC = vC = CC, bC.startSide != bC.endSide && (vC = DC.mapPos(cC, bC.endSide), vC < LC)) continue
          } else if (LC = DC.mapPos(cC, bC.startSide), vC = DC.mapPos(hC, bC.endSide), LC > vC || LC == vC && bC.startSide > 0 && bC.endSide <= 0) continue;
          (vC - LC || bC.endSide - bC.startSide) < 0 || (PC < 0 && (PC = LC), bC.point && (AC = Math.max(AC, vC - LC)), lC.push(bC), oC.push(LC - PC), aC.push(vC - PC))
        }
        return {
          mapped: lC.length ? new JD(oC, aC, lC, AC) : null,
          pos: PC
        }
      }
    }
    class OD {
      constructor(CC, DC, lC, oC) {
        this.chunkPos = CC, this.chunk = DC, this.nextLayer = lC, this.dKC = oC
      }
      static create(CC, DC, lC, oC) {
        return new OD(CC, DC, lC, oC)
      }
      get length() {
        let CC = this.chunk.length - 1;
        return CC < 0 ? 0 : Math.max(this.chunkEnd(CC), this.nextLayer.length)
      }
      get size() {
        if (this.yc) return 0;
        let CC = this.nextLayer.size;
        for (let DC of this.chunk) CC += DC.value.length;
        return CC
      }
      chunkEnd(CC) {
        return this.chunkPos[CC] + this.chunk[CC].length
      }
      update(CC) {
        let {
          add: DC = [],
          sort: lC = !1,
          filterFrom: oC = 0,
          filterTo: aC = this.length
        } = CC, PC = CC.filter;
        if (0 == DC.length && !PC) return this;
        if (lC && (DC = DC.slice().sort(FD)), this.yc) return DC.length ? OD.of(DC) : this;
        let AC = new WD(this, null, -1).goto(0),
          KC = 0,
          LC = [],
          vC = new VD;
        for (; AC.value || KC < DC.length;)
          if (KC < DC.length && (AC.from - DC[KC].from || AC.startSide - DC[KC].value.startSide) >= 0) {
            let CC = DC[KC++];
            vC.addInner(CC.from, CC.to, CC.value) || LC.push(CC)
          } else 1 == AC.rangeIndex && AC.chunkIndex < this.chunk.length && (KC == DC.length || this.chunkEnd(AC.chunkIndex) < DC[KC].from) && (!PC || oC > this.chunkEnd(AC.chunkIndex) || aC < this.chunkPos[AC.chunkIndex]) && vC.addChunk(this.chunkPos[AC.chunkIndex], this.chunk[AC.chunkIndex]) ? AC.nextChunk() : ((!PC || oC > AC.to || aC < AC.from || PC(AC.from, AC.to, AC.value)) && (vC.addInner(AC.from, AC.to, AC.value) || LC.push(tD.create(AC.from, AC.to, AC.value))), AC.next());
        return vC.finishInner(this.nextLayer.yc && !LC.length ? OD.empty : this.nextLayer.update({
          add: LC,
          filter: PC,
          filterFrom: oC,
          filterTo: aC
        }))
      }
      map(CC) {
        if (CC.empty || this.yc) return this;
        let DC = [],
          lC = [],
          oC = -1;
        for (let PC = 0; PC < this.chunk.length; PC++) {
          let aC = this.chunkPos[PC],
            AC = this.chunk[PC],
            KC = CC.touchesRange(aC, aC + AC.length);
          if (!1 === KC) oC = Math.max(oC, AC.dKC), DC.push(AC), lC.push(CC.mapPos(aC));
          else if (!0 === KC) {
            let {
              mapped: PC,
              pos: KC
            } = AC.map(aC, CC);
            PC && (oC = Math.max(oC, PC.dKC), DC.push(PC), lC.push(KC))
          }
        }
        let aC = this.nextLayer.map(CC);
        return 0 == DC.length ? aC : new OD(lC, DC, aC || OD.empty, oC)
      }
      between(CC, DC, lC) {
        if (!this.yc) {
          for (let oC = 0; oC < this.chunk.length; oC++) {
            let aC = this.chunkPos[oC],
              PC = this.chunk[oC];
            if (DC >= aC && CC <= aC + PC.length && !1 === PC.between(aC, CC - aC, DC - aC, lC)) return
          }
          this.nextLayer.between(CC, DC, lC)
        }
      }
      iter() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return mD.from([this]).goto(CC)
      }
      get yc() {
        return this.nextLayer == this
      }
      static iter(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return mD.from(CC).goto(DC)
      }
      static compare(CC, DC, lC, oC) {
        let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          PC = CC.filter((CC => CC.dKC > 0 || !CC.yc && CC.dKC >= aC)),
          AC = DC.filter((CC => CC.dKC > 0 || !CC.yc && CC.dKC >= aC)),
          KC = HD(PC, AC, lC),
          LC = new GD(PC, KC, aC),
          vC = new GD(AC, KC, aC);
        lC.iterGaps(((CC, DC, lC) => gD(LC, CC, vC, DC, lC, oC))), lC.empty && 0 == lC.length && gD(LC, 0, vC, 0, 0, oC)
      }
      static eq(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          oC = arguments.length > 3 ? arguments[3] : void 0;
        null == oC && (oC = 999999999);
        let aC = CC.filter((CC => !CC.yc && DC.indexOf(CC) < 0)),
          PC = DC.filter((DC => !DC.yc && CC.indexOf(DC) < 0));
        if (aC.length != PC.length) return !1;
        if (!aC.length) return !0;
        let AC = HD(aC, PC),
          KC = new GD(aC, AC, 0).goto(lC),
          LC = new GD(PC, AC, 0).goto(lC);
        for (;;) {
          if (KC.to != LC.to || !zD(KC.active, LC.active) || KC.point && (!LC.point || !qD(KC.point, LC.point))) return !1;
          if (KC.to > oC) return !0;
          KC.next(), LC.next()
        }
      }
      static spans(CC, DC, lC, oC) {
        let aC = new GD(CC, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(DC),
          PC = DC,
          AC = aC.openStart;
        for (;;) {
          let CC = Math.min(aC.to, lC);
          if (aC.point) {
            let lC = aC.activeForPoint(aC.to),
              KC = aC.pointFrom < DC ? lC.length + 1 : aC.point.startSide < 0 ? lC.length : Math.min(lC.length, AC);
            oC.point(PC, CC, aC.point, lC, KC, aC.pointRank), AC = Math.min(aC.openEnd(CC), lC.length)
          } else CC > PC && (oC.span(PC, CC, aC.active, AC), AC = aC.openEnd(CC));
          if (aC.to > lC) return AC + (aC.point && aC.to > lC ? 1 : 0);
          PC = aC.to, aC.next()
        }
      }
      static of (CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          lC = new VD;
        for (let oC of CC instanceof tD ? [CC] : DC ? function(CC) {
            if (CC.length > 1)
              for (let DC = CC[0], lC = 1; lC < CC.length; lC++) {
                let oC = CC[lC];
                if (FD(DC, oC) > 0) return CC.slice().sort(FD);
                DC = oC
              }
            return CC
          }(CC) : CC) lC.add(oC.from, oC.to, oC.value);
        return lC.finish()
      }
      static join(CC) {
        if (!CC.length) return OD.empty;
        let DC = CC[CC.length - 1];
        for (let lC = CC.length - 2; lC >= 0; lC--)
          for (let oC = CC[lC]; oC != OD.empty; oC = oC.nextLayer) DC = new OD(oC.chunkPos, oC.chunk, DC, Math.max(oC.dKC, DC.dKC));
        return DC
      }
    }
    OD.empty = new OD([], [], null, -1), OD.empty.nextLayer = OD.empty;
    class VD {
      finishChunk(CC) {
        this.chunks.push(new JD(this.from, this.to, this.value, this.dKC)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.dKC), this.dKC = -1, CC && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.dKC = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(CC, DC, lC) {
        this.addInner(CC, DC, lC) || (this.nextLayer || (this.nextLayer = new VD)).add(CC, DC, lC)
      }
      addInner(CC, DC, lC) {
        let oC = CC - this.lastTo || lC.startSide - this.last.endSide;
        if (oC <= 0 && (CC - this.lastFrom || lC.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(oC < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = CC), this.from.push(CC - this.chunkStart), this.to.push(DC - this.chunkStart), this.last = lC, this.lastFrom = CC, this.lastTo = DC, this.value.push(lC), lC.point && (this.dKC = Math.max(this.dKC, DC - CC)), !0)
      }
      addChunk(CC, DC) {
        if ((CC - this.lastTo || DC.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, DC.dKC), this.chunks.push(DC), this.chunkPos.push(CC);
        let lC = DC.value.length - 1;
        return this.last = DC.value[lC], this.lastFrom = DC.from[lC] + CC, this.lastTo = DC.to[lC] + CC, !0
      }
      finish() {
        return this.finishInner(OD.empty)
      }
      finishInner(CC) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return CC;
        let DC = OD.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(CC) : CC, this.setMaxPoint);
        return this.from = null, DC
      }
    }

    function HD(CC, DC, lC) {
      let oC = new Map;
      for (let PC of CC)
        for (let CC = 0; CC < PC.chunk.length; CC++) PC.chunk[CC].dKC <= 0 && oC.set(PC.chunk[CC], PC.chunkPos[CC]);
      let aC = new Set;
      for (let PC of DC)
        for (let CC = 0; CC < PC.chunk.length; CC++) {
          let DC = oC.get(PC.chunk[CC]);
          null == DC || (lC ? lC.mapPos(DC) : DC) != PC.chunkPos[CC] || (null === lC || void 0 === lC ? void 0 : lC.touchesRange(DC, DC + PC.chunk[CC].length)) || aC.add(PC.chunk[CC])
        }
      return aC
    }
    class WD {
      constructor(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = CC, this.skip = DC, this.MKC = lC, this.rank = oC
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(CC, DC, !1), this
      }
      gotoInner(CC, DC, lC) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let DC = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(DC) || this.layer.chunkEnd(this.chunkIndex) < CC || DC.dKC < this.MKC)) break;
          this.chunkIndex++, lC = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let oC = this.layer.chunk[this.chunkIndex].findIndex(CC - this.layer.chunkPos[this.chunkIndex], DC, !0);
          (!lC || this.rangeIndex < oC) && this.setRangeIndex(oC)
        }
        this.next()
      }
      forward(CC, DC) {
        (this.to - CC || this.endSide - DC) < 0 && this.gotoInner(CC, DC, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let CC = this.layer.chunkPos[this.chunkIndex],
              DC = this.layer.chunk[this.chunkIndex],
              lC = CC + DC.from[this.rangeIndex];
            if (this.from = lC, this.to = CC + DC.to[this.rangeIndex], this.value = DC.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.MKC < 0 || this.value.point && this.to - this.from >= this.MKC) break
          }
        }
      }
      setRangeIndex(CC) {
        if (CC == this.layer.chunk[this.chunkIndex].value.length) {
          if (this.chunkIndex++, this.skip)
            for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
          this.rangeIndex = 0
        } else this.rangeIndex = CC
      }
      nextChunk() {
        this.chunkIndex++, this.rangeIndex = 0, this.next()
      }
      compare(CC) {
        return this.from - CC.from || this.startSide - CC.startSide || this.rank - CC.rank || this.to - CC.to || this.endSide - CC.endSide
      }
    }
    class mD {
      constructor(CC) {
        this.heap = CC
      }
      static from(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          oC = [];
        for (let aC = 0; aC < CC.length; aC++)
          for (let PC = CC[aC]; !PC.yc; PC = PC.nextLayer) PC.dKC >= lC && oC.push(new WD(PC, DC, lC, aC));
        return 1 == oC.length ? oC[0] : new mD(oC)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let lC of this.heap) lC.goto(CC, DC);
        for (let lC = this.heap.length >> 1; lC >= 0; lC--) fD(this.heap, lC);
        return this.next(), this
      }
      forward(CC, DC) {
        for (let lC of this.heap) lC.forward(CC, DC);
        for (let lC = this.heap.length >> 1; lC >= 0; lC--) fD(this.heap, lC);
        (this.to - CC || this.value.endSide - DC) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let CC = this.heap[0];
          this.from = CC.from, this.to = CC.to, this.value = CC.value, this.rank = CC.rank, CC.value && CC.next(), fD(this.heap, 0)
        }
      }
    }

    function fD(CC, DC) {
      for (let lC = CC[DC];;) {
        let oC = 1 + (DC << 1);
        if (oC >= CC.length) break;
        let aC = CC[oC];
        if (oC + 1 < CC.length && aC.compare(CC[oC + 1]) >= 0 && (aC = CC[oC + 1], oC++), lC.compare(aC) < 0) break;
        CC[oC] = lC, CC[DC] = aC, DC = oC
      }
    }
    class GD {
      constructor(CC, DC, lC) {
        this.MKC = lC, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = mD.from(CC, DC, lC)
      }
      goto(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(CC, DC), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = CC, this.endSide = DC, this.openStart = -1, this.next(), this
      }
      forward(CC, DC) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - CC || this.active[this.minActive].endSide - DC) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(CC, DC)
      }
      removeActive(CC) {
        YD(this.active, CC), YD(this.activeTo, CC), YD(this.activeRank, CC), this.minActive = pD(this.active, this.activeTo)
      }
      addActive(CC) {
        let DC = 0,
          {
            value: lC,
            to: oC,
            rank: aC
          } = this.cursor;
        for (; DC < this.activeRank.length && (aC - this.activeRank[DC] || oC - this.activeTo[DC]) > 0;) DC++;
        ND(this.active, DC, lC), ND(this.activeTo, DC, oC), ND(this.activeRank, DC, aC), CC && ND(CC, DC, this.cursor.from), this.minActive = pD(this.active, this.activeTo)
      }
      next() {
        let CC = this.to,
          DC = this.point;
        this.point = null;
        let lC = this.openStart < 0 ? [] : null;
        for (;;) {
          let oC = this.minActive;
          if (oC > -1 && (this.activeTo[oC] - this.cursor.from || this.active[oC].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[oC] > CC) {
              this.to = this.activeTo[oC], this.endSide = this.active[oC].endSide;
              break
            }
            this.removeActive(oC), lC && YD(lC, oC)
          } else {
            if (!this.cursor.value) {
              this.to = this.endSide = 1e9;
              break
            }
            if (this.cursor.from > CC) {
              this.to = this.cursor.from, this.endSide = this.cursor.startSide;
              break
            } {
              let CC = this.cursor.value;
              if (CC.point) {
                if (!(DC && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = CC, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = CC.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(lC), this.cursor.next()
            }
          }
        }
        if (lC) {
          this.openStart = 0;
          for (let DC = lC.length - 1; DC >= 0 && lC[DC] < CC; DC--) this.openStart++
        }
      }
      activeForPoint(CC) {
        if (!this.active.length) return this.active;
        let DC = [];
        for (let lC = this.active.length - 1; lC >= 0 && !(this.activeRank[lC] < this.pointRank); lC--)(this.activeTo[lC] > CC || this.activeTo[lC] == CC && this.active[lC].endSide >= this.point.endSide) && DC.push(this.active[lC]);
        return DC.reverse()
      }
      openEnd(CC) {
        let DC = 0;
        for (let lC = this.activeTo.length - 1; lC >= 0 && this.activeTo[lC] > CC; lC--) DC++;
        return DC
      }
    }

    function gD(CC, DC, lC, oC, aC, PC) {
      CC.goto(DC), lC.goto(oC);
      let AC = oC + aC,
        KC = oC,
        LC = oC - DC,
        vC = !!PC.boundChange;
      for (let bC = !1;;) {
        let DC = CC.to + LC - lC.to,
          oC = DC || CC.endSide - lC.endSide,
          aC = oC < 0 ? CC.to + LC : lC.to,
          cC = Math.min(aC, AC);
        if (CC.point || lC.point ? (CC.point && lC.point && qD(CC.point, lC.point) && zD(CC.activeForPoint(CC.to), lC.activeForPoint(lC.to)) || PC.comparePoint(KC, cC, CC.point, lC.point), bC = !1) : (bC && PC.boundChange(KC), cC > KC && !zD(CC.active, lC.active) && PC.compareRange(KC, cC, CC.active, lC.active), vC && cC < AC && (DC || CC.openEnd(aC) != lC.openEnd(aC)) && (bC = !0)), aC > AC) break;
        KC = aC, oC <= 0 && CC.next(), oC >= 0 && lC.next()
      }
    }

    function zD(CC, DC) {
      if (CC.length != DC.length) return !1;
      for (let lC = 0; lC < CC.length; lC++)
        if (CC[lC] != DC[lC] && !qD(CC[lC], DC[lC])) return !1;
      return !0
    }

    function YD(CC, DC) {
      for (let lC = DC, oC = CC.length - 1; lC < oC; lC++) CC[lC] = CC[lC + 1];
      CC.pop()
    }

    function ND(CC, DC, lC) {
      for (let oC = CC.length - 1; oC >= DC; oC--) CC[oC + 1] = CC[oC];
      CC[DC] = lC
    }

    function pD(CC, DC) {
      let lC = -1,
        oC = 1e9;
      for (let aC = 0; aC < DC.length; aC++)(DC[aC] - oC || CC[aC].endSide - CC[lC].endSide) < 0 && (lC = aC, oC = DC[aC]);
      return lC
    }

    function Cl(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : CC.length,
        oC = 0;
      for (let aC = 0; aC < lC && aC < CC.length;) 9 == CC.charCodeAt(aC) ? (oC += DC - oC % DC, aC++) : (oC++, aC = jC(CC, aC));
      return oC
    }

    function Dl(CC, DC, lC, oC) {
      for (let aC = 0, PC = 0;;) {
        if (PC >= DC) return aC;
        if (aC == CC.length) break;
        PC += 9 == CC.charCodeAt(aC) ? lC - PC % lC : 1, aC = jC(CC, aC)
      }
      return !0 === oC ? -1 : CC.length
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);