export const id = 368;
export const ids = [368];
export const modules = {
  55481: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => pD,
      e: () => YO,
      ChangeSet: () => WO,
      g: () => yD,
      i: () => cO,
      k: () => fD,
      l: () => mO,
      m: () => iO,
      n: () => SD,
      u: () => cD,
      r: () => JD,
      v: () => lD,
      y: () => ZD,
      A: () => GO,
      B: () => PO,
      C: () => KD,
      G: () => RO,
      K: () => eO,
      M: () => ND,
      Q: () => OM,
      U: () => AO,
      X: () => DM,
      Z: () => jO
    });
    let TO = [],
      SO = [];

    function HO(OO) {
      if (OO < 768) return !1;
      for (let DO = 0, MO = TO.length;;) {
        let HO = DO + MO >> 1;
        if (OO < TO[HO]) MO = HO;
        else {
          if (!(OO >= SO[HO])) return !0;
          DO = HO + 1
        }
        if (DO == MO) return !1
      }
    }

    function IO(OO) {
      return OO >= 127462 && OO <= 127487
    }(() => {
      let OO = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((OO => OO ? parseInt(OO, 36) : 1));
      for (let DO = 0, MO = 0; DO < OO.length; DO++)(DO % 2 ? SO : TO).push(MO += OO[DO])
    })();
    const uO = 8205;

    function kO(OO, DO) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? aO : QO)(OO, DO, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function aO(OO, DO, MO) {
      if (DO == OO.length) return DO;
      DO && gO(OO.charCodeAt(DO)) && zO(OO.charCodeAt(DO - 1)) && DO--;
      let TO = LO(OO, DO);
      for (DO += EO(TO); DO < OO.length;) {
        let SO = LO(OO, DO);
        if (TO == uO || SO == uO || MO && HO(SO)) DO += EO(SO), TO = SO;
        else {
          if (!IO(SO)) break;
          {
            let MO = 0,
              TO = DO - 2;
            for (; TO >= 0 && IO(LO(OO, TO));) MO++, TO -= 2;
            if (MO % 2 == 0) break;
            DO += 2
          }
        }
      }
      return DO
    }

    function QO(OO, DO, MO) {
      for (; DO > 0;) {
        let TO = aO(OO, DO - 2, MO);
        if (TO < DO) return TO;
        DO--
      }
      return 0
    }

    function LO(OO, DO) {
      let MO = OO.charCodeAt(DO);
      if (!zO(MO) || DO + 1 == OO.length) return MO;
      let TO = OO.charCodeAt(DO + 1);
      return gO(TO) ? TO - 56320 + (MO - 55296 << 10) + 65536 : MO
    }

    function gO(OO) {
      return OO >= 56320 && OO < 57344
    }

    function zO(OO) {
      return OO >= 55296 && OO < 56320
    }

    function EO(OO) {
      return OO < 65536 ? 1 : 2
    }
    class PO {
      lineAt(OO) {
        if (OO < 0 || OO > this.length) throw new RangeError(`Invalid position ${OO} in document of length ${this.length}`);
        return this.lineInner(OO, !1, 1, 0)
      }
      line(OO) {
        if (OO < 1 || OO > this.lines) throw new RangeError(`Invalid line number ${OO} in ${this.lines}-line document`);
        return this.lineInner(OO, !0, 1, 0)
      }
      replace(OO, DO, MO) {
        [OO, DO] = sO(this, OO, DO);
        let TO = [];
        return this.decompose(0, OO, TO, 2), MO.length && MO.decompose(0, MO.length, TO, 3), this.decompose(DO, this.length, TO, 1), XO.from(TO, this.length - (DO - OO) + MO.length)
      }
      append(OO) {
        return this.replace(this.length, this.length, OO)
      }
      slice(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [OO, DO] = sO(this, OO, DO);
        let MO = [];
        return this.decompose(OO, DO, MO, 0), XO.from(MO, DO - OO)
      }
      eq(OO) {
        if (OO == this) return !0;
        if (OO.length != this.length || OO.lines != this.lines) return !1;
        let DO = this.scanIdentical(OO, 1),
          MO = this.length - this.scanIdentical(OO, -1),
          TO = new CO(this),
          SO = new CO(OO);
        for (let HO = DO, IO = DO;;) {
          if (TO.next(HO), SO.next(HO), HO = 0, TO.lineBreak != SO.lineBreak || TO.done != SO.done || TO.value != SO.value) return !1;
          if (IO += TO.value.length, TO.done || IO >= MO) return !0
        }
      }
      iter() {
        return new CO(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new ZO(this, OO, DO)
      }
      iterLines(OO, DO) {
        let MO;
        if (null == OO) MO = this.iter();
        else {
          null == DO && (DO = this.lines + 1);
          let TO = this.line(OO).from;
          MO = this.iterRange(TO, Math.max(TO, DO == this.lines + 1 ? this.length : DO <= 1 ? 0 : this.line(DO - 1).to))
        }
        return new KO(MO)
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
        return 1 != OO.length || OO[0] ? OO.length <= 32 ? new xO(OO) : XO.from(xO.split(OO, [])) : PO.empty
      }
    }
    class xO extends PO {
      constructor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(OO) {
          let DO = -1;
          for (let MO of OO) DO += MO.length + 1;
          return DO
        }(OO);
        super(), this.text = OO, this.length = DO
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(OO, DO, MO, TO) {
        for (let SO = 0;; SO++) {
          let HO = this.text[SO],
            IO = TO + HO.length;
          if ((DO ? MO : IO) >= OO) return new UO(TO, IO, MO, HO);
          TO = IO + 1, MO++
        }
      }
      decompose(OO, DO, MO, TO) {
        let SO = OO <= 0 && DO >= this.length ? this : new xO(wO(this.text, OO, DO), Math.min(DO, this.length) - Math.max(0, OO));
        if (1 & TO) {
          let OO = MO.pop(),
            DO = pO(SO.text, OO.text.slice(), 0, SO.length);
          if (DO.length <= 32) MO.push(new xO(DO, OO.length + SO.length));
          else {
            let OO = DO.length >> 1;
            MO.push(new xO(DO.slice(0, OO)), new xO(DO.slice(OO)))
          }
        } else MO.push(SO)
      }
      replace(OO, DO, MO) {
        if (!(MO instanceof xO)) return super.replace(OO, DO, MO);
        [OO, DO] = sO(this, OO, DO);
        let TO = pO(this.text, pO(MO.text, wO(this.text, 0, OO)), DO),
          SO = this.length + MO.length - (DO - OO);
        return TO.length <= 32 ? new xO(TO, SO) : XO.from(xO.split(TO, []), SO)
      }
      sliceString(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [OO, DO] = sO(this, OO, DO);
        let TO = "";
        for (let SO = 0, HO = 0; SO <= DO && HO < this.text.length; HO++) {
          let IO = this.text[HO],
            uO = SO + IO.length;
          SO > OO && HO && (TO += MO), OO < uO && DO > SO && (TO += IO.slice(Math.max(0, OO - SO), DO - SO)), SO = uO + 1
        }
        return TO
      }
      flatten(OO) {
        for (let DO of this.text) OO.push(DO)
      }
      scanIdentical() {
        return 0
      }
      static split(OO, DO) {
        let MO = [],
          TO = -1;
        for (let SO of OO) MO.push(SO), TO += SO.length + 1, 32 == MO.length && (DO.push(new xO(MO, TO)), MO = [], TO = -1);
        return TO > -1 && DO.push(new xO(MO, TO)), DO
      }
    }
    class XO extends PO {
      constructor(OO, DO) {
        super(), this.children = OO, this.length = DO, this.lines = 0;
        for (let MO of OO) this.lines += MO.lines
      }
      lineInner(OO, DO, MO, TO) {
        for (let SO = 0;; SO++) {
          let HO = this.children[SO],
            IO = TO + HO.length,
            uO = MO + HO.lines - 1;
          if ((DO ? uO : IO) >= OO) return HO.lineInner(OO, DO, MO, TO);
          TO = IO + 1, MO = uO + 1
        }
      }
      decompose(OO, DO, MO, TO) {
        for (let SO = 0, HO = 0; HO <= DO && SO < this.children.length; SO++) {
          let IO = this.children[SO],
            uO = HO + IO.length;
          if (OO <= uO && DO >= HO) {
            let SO = TO & ((HO <= OO ? 1 : 0) | (uO >= DO ? 2 : 0));
            HO >= OO && uO <= DO && !SO ? MO.push(IO) : IO.decompose(OO - HO, DO - HO, MO, SO)
          }
          HO = uO + 1
        }
      }
      replace(OO, DO, MO) {
        if ([OO, DO] = sO(this, OO, DO), MO.lines < this.lines)
          for (let TO = 0, SO = 0; TO < this.children.length; TO++) {
            let HO = this.children[TO],
              IO = SO + HO.length;
            if (OO >= SO && DO <= IO) {
              let uO = HO.replace(OO - SO, DO - SO, MO),
                kO = this.lines - HO.lines + uO.lines;
              if (uO.lines < kO >> 4 && uO.lines > kO >> 6) {
                let SO = this.children.slice();
                return SO[TO] = uO, new XO(SO, this.length - (DO - OO) + MO.length)
              }
              return super.replace(SO, IO, uO)
            }
            SO = IO + 1
          }
        return super.replace(OO, DO, MO)
      }
      sliceString(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [OO, DO] = sO(this, OO, DO);
        let TO = "";
        for (let SO = 0, HO = 0; SO < this.children.length && HO <= DO; SO++) {
          let IO = this.children[SO],
            uO = HO + IO.length;
          HO > OO && SO && (TO += MO), OO < uO && DO > HO && (TO += IO.sliceString(OO - HO, DO - HO, MO)), HO = uO + 1
        }
        return TO
      }
      flatten(OO) {
        for (let DO of this.children) DO.flatten(OO)
      }
      scanIdentical(OO, DO) {
        if (!(OO instanceof XO)) return 0;
        let MO = 0,
          [TO, SO, HO, IO] = DO > 0 ? [0, 0, this.children.length, OO.children.length] : [this.children.length - 1, OO.children.length - 1, -1, -1];
        for (;; TO += DO, SO += DO) {
          if (TO == HO || SO == IO) return MO;
          let uO = this.children[TO],
            kO = OO.children[SO];
          if (uO != kO) return MO + uO.scanIdentical(kO, DO);
          MO += uO.length + 1
        }
      }
      static from(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO.reduce(((OO, DO) => OO + DO.length + 1), -1),
          MO = 0;
        for (let gO of OO) MO += gO.lines;
        if (MO < 32) {
          let MO = [];
          for (let DO of OO) DO.flatten(MO);
          return new xO(MO, DO)
        }
        let TO = Math.max(32, MO >> 5),
          SO = TO << 1,
          HO = TO >> 1,
          IO = [],
          uO = 0,
          kO = -1,
          aO = [];

        function QO(OO) {
          let DO;
          if (OO.lines > SO && OO instanceof XO)
            for (let MO of OO.children) QO(MO);
          else OO.lines > HO && (uO > HO || !uO) ? (LO(), IO.push(OO)) : OO instanceof xO && uO && (DO = aO[aO.length - 1]) instanceof xO && OO.lines + DO.lines <= 32 ? (uO += OO.lines, kO += OO.length + 1, aO[aO.length - 1] = new xO(DO.text.concat(OO.text), DO.length + 1 + OO.length)) : (uO + OO.lines > TO && LO(), uO += OO.lines, kO += OO.length + 1, aO.push(OO))
        }

        function LO() {
          0 != uO && (IO.push(1 == aO.length ? aO[0] : XO.from(aO, kO)), kO = -1, uO = aO.length = 0)
        }
        for (let gO of OO) QO(gO);
        return LO(), 1 == IO.length ? IO[0] : new XO(IO, DO)
      }
    }

    function pO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let SO = 0, HO = 0, IO = !0; HO < OO.length && SO <= TO; HO++) {
        let uO = OO[HO],
          kO = SO + uO.length;
        kO >= MO && (kO > TO && (uO = uO.slice(0, TO - SO)), SO < MO && (uO = uO.slice(MO - SO)), IO ? (DO[DO.length - 1] += uO, IO = !1) : DO.push(uO)), SO = kO + 1
      }
      return DO
    }

    function wO(OO, DO, MO) {
      return pO(OO, [""], DO, MO)
    }
    PO.empty = new xO([""], 0);
    class CO {
      constructor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = DO, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [OO], this.offsets = [DO > 0 ? 1 : (OO instanceof xO ? OO.text.length : OO.children.length) << 1]
      }
      nextInner(OO, DO) {
        for (this.done = this.lineBreak = !1;;) {
          let MO = this.nodes.length - 1,
            TO = this.nodes[MO],
            SO = this.offsets[MO],
            HO = SO >> 1,
            IO = TO instanceof xO ? TO.text.length : TO.children.length;
          if (HO == (DO > 0 ? IO : 0)) {
            if (0 == MO) return this.done = !0, this.value = "", this;
            DO > 0 && this.offsets[MO - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & SO) == (DO > 0 ? 0 : 1)) {
            if (this.offsets[MO] += DO, 0 == OO) return this.lineBreak = !0, this.value = "\n", this;
            OO--
          } else if (TO instanceof xO) {
            let SO = TO.text[HO + (DO < 0 ? -1 : 0)];
            if (this.offsets[MO] += DO, SO.length > Math.max(0, OO)) return this.value = 0 == OO ? SO : DO > 0 ? SO.slice(OO) : SO.slice(0, SO.length - OO), this;
            OO -= SO.length
          } else {
            let SO = TO.children[HO + (DO < 0 ? -1 : 0)];
            OO > SO.length ? (OO -= SO.length, this.offsets[MO] += DO) : (DO < 0 && this.offsets[MO]--, this.nodes.push(SO), this.offsets.push(DO > 0 ? 1 : (SO instanceof xO ? SO.text.length : SO.children.length) << 1))
          }
        }
      }
      next() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return OO < 0 && (this.nextInner(-OO, -this.dir), OO = this.value.length), this.nextInner(OO, this.dir)
      }
    }
    class ZO {
      constructor(OO, DO, MO) {
        this.value = "", this.done = !1, this.cursor = new CO(OO, DO > MO ? -1 : 1), this.pos = DO > MO ? OO.length : 0, this.from = Math.min(DO, MO), this.to = Math.max(DO, MO)
      }
      nextInner(OO, DO) {
        if (DO < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        OO += Math.max(0, DO < 0 ? this.pos - this.to : this.from - this.pos);
        let MO = DO < 0 ? this.pos - this.from : this.to - this.pos;
        OO > MO && (OO = MO), MO -= OO;
        let {
          value: TO
        } = this.cursor.next(OO);
        return this.pos += (TO.length + OO) * DO, this.value = TO.length <= MO ? TO : DO < 0 ? TO.slice(TO.length - MO) : TO.slice(0, MO), this.done = !this.value, this
      }
      next() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return OO < 0 ? OO = Math.max(OO, this.from - this.pos) : OO > 0 && (OO = Math.min(OO, this.to - this.pos)), this.nextInner(OO, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class KO {
      constructor(OO) {
        this.inner = OO, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: DO,
            lineBreak: MO,
            value: TO
          } = this.inner.next(OO);
        return DO && this.afterBreak ? (this.value = "", this.afterBreak = !1) : DO ? (this.done = !0, this.value = "") : MO ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = TO, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (PO.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, CO.prototype[Symbol.iterator] = ZO.prototype[Symbol.iterator] = KO.prototype[Symbol.iterator] = function() {
      return this
    });
    class UO {
      constructor(OO, DO, MO, TO) {
        this.from = OO, this.to = DO, this.number = MO, this.text = TO
      }
      get length() {
        return this.to - this.from
      }
    }

    function sO(OO, DO, MO) {
      return [DO = Math.max(0, Math.min(OO.length, DO)), Math.max(DO, Math.min(OO.length, MO))]
    }

    function AO(OO, DO) {
      return kO(OO, DO, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function RO(OO, DO) {
      let MO = OO.charCodeAt(DO);
      if (!((TO = MO) >= 55296 && TO < 56320) || DO + 1 == OO.length) return MO;
      var TO;
      let SO = OO.charCodeAt(DO + 1);
      return function(OO) {
        return OO >= 56320 && OO < 57344
      }(SO) ? SO - 56320 + (MO - 55296 << 10) + 65536 : MO
    }

    function jO(OO) {
      return OO <= 65535 ? String.fromCharCode(OO) : (OO -= 65536, String.fromCharCode(55296 + (OO >> 10), 56320 + (1023 & OO)))
    }

    function eO(OO) {
      return OO < 65536 ? 1 : 2
    }
    const yO = /\r\n?|\n/;
    var iO = function(OO) {
      return OO[OO.Simple = 0] = "Simple", OO[OO.TrackDel = 1] = "TrackDel", OO[OO.TrackBefore = 2] = "TrackBefore", OO[OO.TrackAfter = 3] = "TrackAfter", OO
    }(iO || (iO = {}));
    class YO {
      constructor(OO) {
        this.sections = OO
      }
      get length() {
        let OO = 0;
        for (let DO = 0; DO < this.sections.length; DO += 2) OO += this.sections[DO];
        return OO
      }
      get newLength() {
        let OO = 0;
        for (let DO = 0; DO < this.sections.length; DO += 2) {
          let MO = this.sections[DO + 1];
          OO += MO < 0 ? this.sections[DO] : MO
        }
        return OO
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(OO) {
        for (let DO = 0, MO = 0, TO = 0; DO < this.sections.length;) {
          let SO = this.sections[DO++],
            HO = this.sections[DO++];
          HO < 0 ? (OO(MO, TO, SO), TO += SO) : TO += HO, MO += SO
        }
      }
      iterChangedRanges(OO) {
        lO(this, OO, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let OO = [];
        for (let DO = 0; DO < this.sections.length;) {
          let MO = this.sections[DO++],
            TO = this.sections[DO++];
          TO < 0 ? OO.push(MO, TO) : OO.push(TO, MO)
        }
        return new YO(OO)
      }
      composeDesc(OO) {
        return this.empty ? OO : OO.empty ? this : qO(this, OO)
      }
      mapDesc(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return OO.empty ? this : dO(this, OO, DO)
      }
      mapPos(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : iO.Simple,
          TO = 0,
          SO = 0;
        for (let HO = 0; HO < this.sections.length;) {
          let IO = this.sections[HO++],
            uO = this.sections[HO++],
            kO = TO + IO;
          if (uO < 0) {
            if (kO > OO) return SO + (OO - TO);
            SO += IO
          } else {
            if (MO != iO.Simple && kO >= OO && (MO == iO.TrackDel && TO < OO && kO > OO || MO == iO.TrackBefore && TO < OO || MO == iO.TrackAfter && kO > OO)) return null;
            if (kO > OO || kO == OO && DO < 0 && !IO) return OO == TO || DO < 0 ? SO : SO + uO;
            SO += uO
          }
          TO = kO
        }
        if (OO > TO) throw new RangeError(`Position ${OO} is out of range for changeset of length ${TO}`);
        return SO
      }
      touchesRange(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO;
        for (let MO = 0, TO = 0; MO < this.sections.length && TO <= DO;) {
          let SO = TO + this.sections[MO++];
          if (this.sections[MO++] >= 0 && TO <= DO && SO >= OO) return !(TO < OO && SO > DO) || "cover";
          TO = SO
        }
        return !1
      }
      toString() {
        let OO = "";
        for (let DO = 0; DO < this.sections.length;) {
          let MO = this.sections[DO++],
            TO = this.sections[DO++];
          OO += (OO ? " " : "") + MO + (TO >= 0 ? ":" + TO : "")
        }
        return OO
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(OO) {
        if (!Array.isArray(OO) || OO.length % 2 || OO.some((OO => "number" != typeof OO))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new YO(OO)
      }
      static create(OO) {
        return new YO(OO)
      }
    }
    class WO extends YO {
      constructor(OO, DO) {
        super(OO), this.inserted = DO
      }
      apply(OO) {
        if (this.length != OO.length) throw new RangeError("Applying change set to a document with the wrong length");
        return lO(this, ((DO, MO, TO, SO, HO) => OO = OO.replace(TO, TO + (MO - DO), HO)), !1), OO
      }
      mapDesc(OO) {
        return dO(this, OO, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(OO) {
        let DO = this.sections.slice(),
          MO = [];
        for (let TO = 0, SO = 0; TO < DO.length; TO += 2) {
          let HO = DO[TO],
            IO = DO[TO + 1];
          if (IO >= 0) {
            DO[TO] = IO, DO[TO + 1] = HO;
            let uO = TO >> 1;
            for (; MO.length < uO;) MO.push(PO.empty);
            MO.push(HO ? OO.slice(SO, SO + HO) : PO.empty)
          }
          SO += HO
        }
        return new WO(DO, MO)
      }
      compose(OO) {
        return this.empty ? OO : OO.empty ? this : qO(this, OO, !0)
      }
      map(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return OO.empty ? this : dO(this, OO, DO, !0)
      }
      iterChanges(OO) {
        lO(this, OO, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return YO.create(this.sections)
      }
      filter(OO) {
        let DO = [],
          MO = [],
          TO = [],
          SO = new hO(this);
        OO: for (let HO = 0, IO = 0;;) {
          let uO = HO == OO.length ? 1e9 : OO[HO++];
          for (; IO < uO || IO == uO && 0 == SO.len;) {
            if (SO.done) break OO;
            let OO = Math.min(SO.len, uO - IO);
            fO(TO, OO, -1);
            let HO = -1 == SO.ins ? -1 : 0 == SO.off ? SO.ins : 0;
            fO(DO, OO, HO), HO > 0 && NO(MO, DO, SO.text), SO.forward(OO), IO += OO
          }
          let kO = OO[HO++];
          for (; IO < kO;) {
            if (SO.done) break OO;
            let OO = Math.min(SO.len, kO - IO);
            fO(DO, OO, -1), fO(TO, OO, -1 == SO.ins ? -1 : 0 == SO.off ? SO.ins : 0), SO.forward(OO), IO += OO
          }
        }
        return {
          changes: new WO(DO, MO),
          filtered: YO.create(TO)
        }
      }
      toJSON() {
        let OO = [];
        for (let DO = 0; DO < this.sections.length; DO += 2) {
          let MO = this.sections[DO],
            TO = this.sections[DO + 1];
          TO < 0 ? OO.push(MO) : 0 == TO ? OO.push([MO]) : OO.push([MO].concat(this.inserted[DO >> 1].toJSON()))
        }
        return OO
      }
      static of (OO, DO, MO) {
        let TO = [],
          SO = [],
          HO = 0,
          IO = null;

        function uO() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !TO.length) return;
          HO < DO && fO(TO, DO - HO, -1);
          let OO = new WO(TO, SO);
          IO = IO ? IO.compose(OO.map(IO)) : OO, TO = [], SO = [], HO = 0
        }
        return function OO(kO) {
          if (Array.isArray(kO))
            for (let DO of kO) OO(DO);
          else if (kO instanceof WO) {
            if (kO.length != DO) throw new RangeError(`Mismatched change set length (got ${kO.length}, expected ${DO})`);
            uO(), IO = IO ? IO.compose(kO.map(IO)) : kO
          } else {
            let {
              from: OO,
              to: IO = OO,
              insert: aO
            } = kO;
            if (OO > IO || OO < 0 || IO > DO) throw new RangeError(`Invalid change range ${OO} to ${IO} (in doc of length ${DO})`);
            let QO = aO ? "string" == typeof aO ? PO.of(aO.split(MO || yO)) : aO : PO.empty,
              LO = QO.length;
            if (OO == IO && 0 == LO) return;
            OO < HO && uO(), OO > HO && fO(TO, OO - HO, -1), fO(TO, IO - OO, LO), NO(SO, TO, QO), HO = IO
          }
        }(OO), uO(!IO), IO
      }
      static empty(OO) {
        return new WO(OO ? [OO, -1] : [], [])
      }
      static fromJSON(OO) {
        if (!Array.isArray(OO)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let DO = [],
          MO = [];
        for (let TO = 0; TO < OO.length; TO++) {
          let SO = OO[TO];
          if ("number" == typeof SO) DO.push(SO, -1);
          else {
            if (!Array.isArray(SO) || "number" != typeof SO[0] || SO.some(((OO, DO) => DO && "string" != typeof OO))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == SO.length) DO.push(SO[0], 0);
            else {
              for (; MO.length < TO;) MO.push(PO.empty);
              MO[TO] = PO.of(SO.slice(1)), DO.push(SO[0], MO[TO].length)
            }
          }
        }
        return new WO(DO, MO)
      }
      static createSet(OO, DO) {
        return new WO(OO, DO)
      }
    }

    function fO(OO, DO, MO) {
      let TO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == DO && MO <= 0) return;
      let SO = OO.length - 2;
      SO >= 0 && MO <= 0 && MO == OO[SO + 1] ? OO[SO] += DO : SO >= 0 && 0 == DO && 0 == OO[SO] ? OO[SO + 1] += MO : TO ? (OO[SO] += DO, OO[SO + 1] += MO) : OO.push(DO, MO)
    }

    function NO(OO, DO, MO) {
      if (0 == MO.length) return;
      let TO = DO.length - 2 >> 1;
      if (TO < OO.length) OO[OO.length - 1] = OO[OO.length - 1].append(MO);
      else {
        for (; OO.length < TO;) OO.push(PO.empty);
        OO.push(MO)
      }
    }

    function lO(OO, DO, MO) {
      let TO = OO.inserted;
      for (let SO = 0, HO = 0, IO = 0; IO < OO.sections.length;) {
        let uO = OO.sections[IO++],
          kO = OO.sections[IO++];
        if (kO < 0) SO += uO, HO += uO;
        else {
          let aO = SO,
            QO = HO,
            LO = PO.empty;
          for (; aO += uO, QO += kO, kO && TO && (LO = LO.append(TO[IO - 2 >> 1])), !(MO || IO == OO.sections.length || OO.sections[IO + 1] < 0);) uO = OO.sections[IO++], kO = OO.sections[IO++];
          DO(SO, aO, HO, QO, LO), SO = aO, HO = QO
        }
      }
    }

    function dO(OO, DO, MO) {
      let TO = [],
        SO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        HO = new hO(OO),
        IO = new hO(DO),
        uO = 0;
      for (let kO = -1;;) {
        if (++uO > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (HO.done && IO.len || IO.done && HO.len) throw new Error("Mismatched change set lengths");
        if (-1 == HO.ins && -1 == IO.ins) {
          let OO = Math.min(HO.len, IO.len);
          fO(TO, OO, -1), HO.forward(OO), IO.forward(OO)
        } else if (IO.ins >= 0 && (HO.ins < 0 || kO == HO.i || 0 == HO.off && (IO.len < HO.len || IO.len == HO.len && !MO))) {
          let OO = IO.len;
          for (fO(TO, IO.ins, -1); OO;) {
            if (++uO > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let DO = Math.min(HO.len, OO);
            HO.ins >= 0 && kO < HO.i && HO.len <= DO && (fO(TO, 0, HO.ins), SO && NO(SO, TO, HO.text), kO = HO.i), HO.forward(DO), OO -= DO
          }
          IO.next()
        } else {
          if (!(HO.ins >= 0)) {
            if (HO.done && IO.done) return SO ? WO.createSet(TO, SO) : YO.create(TO);
            throw new Error("Mismatched change set lengths")
          } {
            let OO = 0,
              DO = HO.len;
            for (; DO;) {
              if (++uO > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == IO.ins) {
                let MO = Math.min(DO, IO.len);
                OO += MO, DO -= MO, IO.forward(MO)
              } else {
                if (!(0 == IO.ins && IO.len < DO)) break;
                DO -= IO.len, IO.next()
              }
            }
            fO(TO, OO, kO < HO.i ? HO.ins : 0), SO && kO < HO.i && NO(SO, TO, HO.text), kO = HO.i, HO.forward(HO.len - DO)
          }
        }
      }
    }

    function qO(OO, DO) {
      let MO = [],
        TO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        SO = new hO(OO),
        HO = new hO(DO),
        IO = 0;
      for (let uO = !1;;) {
        if (++IO > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (SO.done && HO.done) return TO ? WO.createSet(MO, TO) : YO.create(MO);
        if (0 == SO.ins) fO(MO, SO.len, 0, uO), SO.next();
        else if (0 != HO.len || HO.done) {
          if (SO.done || HO.done) throw new Error("Mismatched change set lengths");
          {
            let OO = Math.min(SO.len2, HO.len),
              DO = MO.length;
            if (-1 == SO.ins) {
              let DO = -1 == HO.ins ? -1 : HO.off ? 0 : HO.ins;
              fO(MO, OO, DO, uO), TO && DO && NO(TO, MO, HO.text)
            } else - 1 == HO.ins ? (fO(MO, SO.off ? 0 : SO.len, OO, uO), TO && NO(TO, MO, SO.textBit(OO))) : (fO(MO, SO.off ? 0 : SO.len, HO.off ? 0 : HO.ins, uO), TO && !HO.off && NO(TO, MO, HO.text));
            uO = (SO.ins > OO || HO.ins >= 0 && HO.len > OO) && (uO || MO.length > DO), SO.forward2(OO), HO.forward(OO)
          }
        } else fO(MO, 0, HO.ins, uO), TO && NO(TO, MO, HO.text), HO.next()
      }
    }
    class hO {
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
        } = this.set, DO = this.i - 2 >> 1;
        return DO >= OO.length ? PO.empty : OO[DO]
      }
      textBit(OO) {
        let {
          inserted: DO
        } = this.set, MO = this.i - 2 >> 1;
        return MO >= DO.length && !OO ? PO.empty : DO[MO].slice(this.off, null == OO ? void 0 : this.off + OO)
      }
      forward(OO) {
        OO == this.len ? this.next() : (this.len -= OO, this.off += OO)
      }
      forward2(OO) {
        -1 == this.ins ? this.forward(OO) : OO == this.ins ? this.next() : (this.ins -= OO, this.off += OO)
      }
    }
    class rO {
      constructor(OO, DO, MO) {
        this.from = OO, this.to = DO, this.flags = MO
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
        let DO, MO, TO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? DO = MO = OO.mapPos(this.from, TO) : (DO = OO.mapPos(this.from, 1), MO = OO.mapPos(this.to, -1)), DO == this.from && MO == this.to ? this : new rO(DO, MO, this.flags)
      }
      extend(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO,
          MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (OO <= this.anchor && DO >= this.anchor) return cO.range(OO, DO, void 0, void 0, MO);
        let TO = Math.abs(OO - this.anchor) > Math.abs(DO - this.anchor) ? OO : DO;
        return cO.range(this.anchor, TO, void 0, void 0, MO)
      }
      eq(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == OO.anchor && this.head == OO.head && this.goalColumn == OO.goalColumn && (!DO || !this.empty || this.assoc == OO.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(OO) {
        if (!OO || "number" != typeof OO.anchor || "number" != typeof OO.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return cO.range(OO.anchor, OO.head)
      }
      static create(OO, DO, MO) {
        return new rO(OO, DO, MO)
      }
    }
    class cO {
      constructor(OO, DO) {
        this.nL = OO, this.mainIndex = DO
      }
      map(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return OO.empty ? this : cO.create(this.nL.map((MO => MO.map(OO, DO))), this.mainIndex)
      }
      eq(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.nL.length != OO.nL.length || this.mainIndex != OO.mainIndex) return !1;
        for (let MO = 0; MO < this.nL.length; MO++)
          if (!this.nL[MO].eq(OO.nL[MO], DO)) return !1;
        return !0
      }
      get main() {
        return this.nL[this.mainIndex]
      }
      asSingle() {
        return 1 == this.nL.length ? this : new cO([this.main], 0)
      }
      addRange(OO) {
        let DO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return cO.create([OO].concat(this.nL), DO ? 0 : this.mainIndex + 1)
      }
      replaceRange(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          MO = this.nL.slice();
        return MO[DO] = OO, cO.create(MO, this.mainIndex)
      }
      toJSON() {
        return {
          nL: this.nL.map((OO => OO.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(OO) {
        if (!OO || !Array.isArray(OO.nL) || "number" != typeof OO.main || OO.main >= OO.nL.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new cO(OO.nL.map((OO => rO.fromJSON(OO))), OO.main)
      }
      static single(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO;
        return new cO([cO.range(OO, DO)], 0)
      }
      static create(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == OO.length) throw new RangeError("A selection needs at least one range");
        for (let MO = 0, TO = 0; TO < OO.length; TO++) {
          let SO = OO[TO];
          if (SO.empty ? SO.from <= MO : SO.from < MO) return cO.normalized(OO.slice(), DO);
          MO = SO.to
        }
        return new cO(OO, DO)
      }
      static cursor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          MO = arguments.length > 2 ? arguments[2] : void 0,
          TO = arguments.length > 3 ? arguments[3] : void 0;
        return rO.create(OO, OO, (0 == DO ? 0 : DO < 0 ? 8 : 16) | (null == MO ? 7 : Math.min(6, MO)) | (null !== TO && void 0 !== TO ? TO : 16777215) << 6)
      }
      static range(OO, DO, MO, TO, SO) {
        let HO = (null !== MO && void 0 !== MO ? MO : 16777215) << 6 | (null == TO ? 7 : Math.min(6, TO));
        return SO || OO == DO || (SO = DO < OO ? 1 : -1), DO < OO ? rO.create(DO, OO, 48 | HO) : rO.create(OO, DO, (SO ? SO < 0 ? 8 : 16 : 0) | HO)
      }
      static normalized(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          MO = OO[DO];
        OO.sort(((OO, DO) => OO.from - DO.from)), DO = OO.indexOf(MO);
        for (let TO = 1; TO < OO.length; TO++) {
          let MO = OO[TO],
            SO = OO[TO - 1];
          if (MO.empty ? MO.from <= SO.to : MO.from < SO.to) {
            let HO = SO.from,
              IO = Math.max(MO.to, SO.to);
            TO <= DO && DO--, OO.splice(--TO, 2, MO.anchor > MO.head ? cO.range(IO, HO) : cO.range(HO, IO))
          }
        }
        return new cO(OO, DO)
      }
    }

    function JO(OO, DO) {
      for (let MO of OO.nL)
        if (MO.to > DO) throw new RangeError("Selection points outside of document")
    }
    let BO = 0;
    class mO {
      constructor(OO, DO, MO, TO, SO) {
        this.combine = OO, this.compareInput = DO, this.compare = MO, this.isStatic = TO, this.id = BO++, this.default = OO([]), this.extensions = "function" == typeof SO ? SO(this) : SO
      }
      get reader() {
        return this
      }
      static define() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new mO(OO.combine || (OO => OO), OO.compareInput || ((OO, DO) => OO === DO), OO.compare || (OO.combine ? (OO, DO) => OO === DO : FO), !!OO.static, OO.enables)
      }
      of(OO) {
        return new tO([], this, 0, OO)
      }
      compute(OO, DO) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new tO(OO, this, 1, DO)
      }
      computeN(OO, DO) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new tO(OO, this, 2, DO)
      }
      from(OO, DO) {
        return DO || (DO = OO => OO), this.compute([OO], (MO => DO(MO.field(OO))))
      }
    }

    function FO(OO, DO) {
      return OO == DO || OO.length == DO.length && OO.every(((OO, MO) => OO === DO[MO]))
    }
    class tO {
      constructor(OO, DO, MO, TO) {
        this.dependencies = OO, this.facet = DO, this.type = MO, this.value = TO, this.id = BO++
      }
      dynamicSlot(OO) {
        var DO;
        let MO = this.value,
          TO = this.facet.compareInput,
          SO = this.id,
          HO = OO[SO] >> 1,
          IO = 2 == this.type,
          uO = !1,
          kO = !1,
          aO = [];
        for (let QO of this.dependencies) "doc" == QO ? uO = !0 : "selection" == QO ? kO = !0 : 0 == (1 & (null !== (DO = OO[QO.id]) && void 0 !== DO ? DO : 1)) && aO.push(OO[QO.id]);
        return {
          create: OO => (OO.values[HO] = MO(OO), 1),
          update(OO, DO) {
            if (uO && DO.docChanged || kO && (DO.docChanged || DO.selection) || vO(OO, aO)) {
              let DO = MO(OO);
              if (IO ? !oO(DO, OO.values[HO], TO) : !TO(DO, OO.values[HO])) return OO.values[HO] = DO, 1
            }
            return 0
          },
          reconfigure: (OO, DO) => {
            let uO, kO = DO.config.address[SO];
            if (null != kO) {
              let SO = QD(DO, kO);
              if (this.dependencies.every((MO => MO instanceof mO ? DO.facet(MO) === OO.facet(MO) : !(MO instanceof GO) || DO.field(MO, !1) == OO.field(MO, !1))) || (IO ? oO(uO = MO(OO), SO, TO) : TO(uO = MO(OO), SO))) return OO.values[HO] = SO, 0
            } else uO = MO(OO);
            return OO.values[HO] = uO, 1
          }
        }
      }
    }

    function oO(OO, DO, MO) {
      if (OO.length != DO.length) return !1;
      for (let TO = 0; TO < OO.length; TO++)
        if (!MO(OO[TO], DO[TO])) return !1;
      return !0
    }

    function vO(OO, DO) {
      let MO = !1;
      for (let TO of DO) 1 & aD(OO, TO) && (MO = !0);
      return MO
    }

    function VO(OO, DO, MO) {
      let TO = MO.map((DO => OO[DO.id])),
        SO = MO.map((OO => OO.type)),
        HO = TO.filter((OO => !(1 & OO))),
        IO = OO[DO.id] >> 1;

      function uO(OO) {
        let MO = [];
        for (let DO = 0; DO < TO.length; DO++) {
          let HO = QD(OO, TO[DO]);
          if (2 == SO[DO])
            for (let OO of HO) MO.push(OO);
          else MO.push(HO)
        }
        return DO.combine(MO)
      }
      return {
        create(OO) {
          for (let DO of TO) aD(OO, DO);
          return OO.values[IO] = uO(OO), 1
        },
        update(OO, MO) {
          if (!vO(OO, HO)) return 0;
          let TO = uO(OO);
          return DO.compare(TO, OO.values[IO]) ? 0 : (OO.values[IO] = TO, 1)
        },
        reconfigure(OO, SO) {
          let HO = vO(OO, TO),
            kO = SO.config.facets[DO.id],
            aO = SO.facet(DO);
          if (kO && !HO && FO(MO, kO)) return OO.values[IO] = aO, 0;
          let QO = uO(OO);
          return DO.compare(QO, aO) ? (OO.values[IO] = aO, 0) : (OO.values[IO] = QO, 1)
        }
      }
    }
    const bO = mO.define({
      static: !0
    });
    class GO {
      constructor(OO, DO, MO, TO, SO) {
        this.id = OO, this.createF = DO, this.updateF = MO, this.compareF = TO, this.spec = SO, this.provides = void 0
      }
      static define(OO) {
        let DO = new GO(BO++, OO.create, OO.update, OO.compare || ((OO, DO) => OO === DO), OO);
        return OO.provide && (DO.provides = OO.provide(DO)), DO
      }
      create(OO) {
        let DO = OO.facet(bO).find((OO => OO.field == this));
        return ((null === DO || void 0 === DO ? void 0 : DO.create) || this.createF)(OO)
      }
      slot(OO) {
        let DO = OO[this.id] >> 1;
        return {
          create: OO => (OO.values[DO] = this.create(OO), 1),
          update: (OO, MO) => {
            let TO = OO.values[DO],
              SO = this.updateF(TO, MO);
            return this.compareF(TO, SO) ? 0 : (OO.values[DO] = SO, 1)
          },
          reconfigure: (OO, MO) => {
            let TO, SO = OO.facet(bO),
              HO = MO.facet(bO);
            return (TO = SO.find((OO => OO.field == this))) && TO != HO.find((OO => OO.field == this)) ? (OO.values[DO] = TO.create(OO), 1) : null != MO.config.address[this.id] ? (OO.values[DO] = MO.field(this), 0) : (OO.values[DO] = this.create(OO), 1)
          }
        }
      }
      init(OO) {
        return [this, bO.of({
          field: this,
          create: OO
        })]
      }
      get extension() {
        return this
      }
    }
    const nO = 4,
      OD = 3,
      DD = 2,
      MD = 1;

    function TD(OO) {
      return DO => new HD(DO, OO)
    }
    const SD = {
      highest: TD(0),
      high: TD(MD),
      default: TD(DD),
      low: TD(OD),
      lowest: TD(nO)
    };
    class HD {
      constructor(OO, DO) {
        this.inner = OO, this.prec = DO
      }
    }
    class ID {
      of(OO) {
        return new uD(this, OO)
      }
      reconfigure(OO) {
        return ID.reconfigure.of({
          compartment: this,
          extension: OO
        })
      }
      get(OO) {
        return OO.config.compartments.get(this)
      }
    }
    class uD {
      constructor(OO, DO) {
        this.compartment = OO, this.inner = DO
      }
    }
    class kD {
      constructor(OO, DO, MO, TO, SO, HO) {
        for (this.base = OO, this.compartments = DO, this.dynamicSlots = MO, this.address = TO, this.staticValues = SO, this.facets = HO, this.statusTemplate = []; this.statusTemplate.length < MO.length;) this.statusTemplate.push(0)
      }
      staticFacet(OO) {
        let DO = this.address[OO.id];
        return null == DO ? OO.default : this.staticValues[DO >> 1]
      }
      static resolve(OO, DO, MO) {
        let TO = [],
          SO = Object.create(null),
          HO = new Map;
        for (let LO of function(OO, DO, MO) {
            let TO = [
                [],
                [],
                [],
                [],
                []
              ],
              SO = new Map;

            function HO(OO, IO) {
              let uO = SO.get(OO);
              if (null != uO) {
                if (uO <= IO) return;
                let DO = TO[uO].indexOf(OO);
                DO > -1 && TO[uO].splice(DO, 1), OO instanceof uD && MO.delete(OO.compartment)
              }
              if (SO.set(OO, IO), Array.isArray(OO))
                for (let DO of OO) HO(DO, IO);
              else if (OO instanceof uD) {
                if (MO.has(OO.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let TO = DO.get(OO.compartment) || OO.inner;
                MO.set(OO.compartment, TO), HO(TO, IO)
              } else if (OO instanceof HD) HO(OO.inner, OO.prec);
              else if (OO instanceof GO) TO[IO].push(OO), OO.provides && HO(OO.provides, IO);
              else if (OO instanceof tO) TO[IO].push(OO), OO.facet.extensions && HO(OO.facet.extensions, DD);
              else {
                let DO = OO.extension;
                if (!DO) throw new Error(`Unrecognized extension value in extension set (${OO}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                HO(DO, IO)
              }
            }
            return HO(OO, DD), TO.reduce(((OO, DO) => OO.concat(DO)))
          }(OO, DO, HO)) LO instanceof GO ? TO.push(LO) : (SO[LO.facet.id] || (SO[LO.facet.id] = [])).push(LO);
        let IO = Object.create(null),
          uO = [],
          kO = [];
        for (let LO of TO) IO[LO.id] = kO.length << 1, kO.push((OO => LO.slot(OO)));
        let aO = null === MO || void 0 === MO ? void 0 : MO.config.facets;
        for (let LO in SO) {
          let OO = SO[LO],
            DO = OO[0].facet,
            TO = aO && aO[LO] || [];
          if (OO.every((OO => 0 == OO.type)))
            if (IO[DO.id] = uO.length << 1 | 1, FO(TO, OO)) uO.push(MO.facet(DO));
            else {
              let TO = DO.combine(OO.map((OO => OO.value)));
              uO.push(MO && DO.compare(TO, MO.facet(DO)) ? MO.facet(DO) : TO)
            }
          else {
            for (let DO of OO) 0 == DO.type ? (IO[DO.id] = uO.length << 1 | 1, uO.push(DO.value)) : (IO[DO.id] = kO.length << 1, kO.push((OO => DO.dynamicSlot(OO))));
            IO[DO.id] = kO.length << 1, kO.push((MO => VO(MO, DO, OO)))
          }
        }
        let QO = kO.map((OO => OO(IO)));
        return new kD(OO, HO, QO, IO, uO, SO)
      }
    }

    function aD(OO, DO) {
      if (1 & DO) return 2;
      let MO = DO >> 1,
        TO = OO.status[MO];
      if (4 == TO) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & TO) return TO;
      OO.status[MO] = 4;
      let SO = OO.computeSlot(OO, OO.config.dynamicSlots[MO]);
      return OO.status[MO] = 2 | SO
    }

    function QD(OO, DO) {
      return 1 & DO ? OO.config.staticValues[DO >> 1] : OO.values[DO >> 1]
    }
    const LD = mO.define(),
      gD = mO.define({
        combine: OO => OO.some((OO => OO)),
        static: !0
      }),
      zD = mO.define({
        combine: OO => OO.length ? OO[0] : void 0,
        static: !0
      }),
      ED = mO.define(),
      PD = mO.define(),
      xD = mO.define(),
      XD = mO.define({
        combine: OO => !!OO.length && OO[0]
      });
    class pD {
      constructor(OO, DO) {
        this.type = OO, this.value = DO
      }
      static define() {
        return new wD
      }
    }
    class wD {
      of(OO) {
        return new pD(this, OO)
      }
    }
    class CD {
      constructor(OO) {
        this.map = OO
      }
      of(OO) {
        return new ZD(this, OO)
      }
    }
    class ZD {
      constructor(OO, DO) {
        this.type = OO, this.value = DO
      }
      map(OO) {
        let DO = this.type.map(this.value, OO);
        return void 0 === DO ? void 0 : DO == this.value ? this : new ZD(this.type, DO)
      }
      is(OO) {
        return this.type == OO
      }
      static define() {
        return new CD((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (OO => OO))
      }
      static mapEffects(OO, DO) {
        if (!OO.length) return OO;
        let MO = [];
        for (let TO of OO) {
          let OO = TO.map(DO);
          OO && MO.push(OO)
        }
        return MO
      }
    }
    ZD.reconfigure = ZD.define(), ZD.appendConfig = ZD.define();
    class KD {
      constructor(OO, DO, MO, TO, SO, HO) {
        this.startState = OO, this.changes = DO, this.selection = MO, this.effects = TO, this.annotations = SO, this.scrollIntoView = HO, this._doc = null, this._state = null, MO && JO(MO, DO.newLength), SO.some((OO => OO.type == KD.time)) || (this.annotations = SO.concat(KD.time.of(Date.now())))
      }
      static create(OO, DO, MO, TO, SO, HO) {
        return new KD(OO, DO, MO, TO, SO, HO)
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
        for (let DO of this.annotations)
          if (DO.type == OO) return DO.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(OO) {
        let DO = this.annotation(KD.userEvent);
        return !(!DO || !(DO == OO || DO.length > OO.length && DO.slice(0, OO.length) == OO && "." == DO[OO.length]))
      }
    }

    function UD(OO, DO) {
      let MO = [];
      for (let TO = 0, SO = 0;;) {
        let HO, IO;
        if (TO < OO.length && (SO == DO.length || DO[SO] >= OO[TO])) HO = OO[TO++], IO = OO[TO++];
        else {
          if (!(SO < DO.length)) return MO;
          HO = DO[SO++], IO = DO[SO++]
        }!MO.length || MO[MO.length - 1] < HO ? MO.push(HO, IO) : MO[MO.length - 1] < IO && (MO[MO.length - 1] = IO)
      }
    }

    function sD(OO, DO, MO) {
      var TO;
      let SO, HO, IO;
      return MO ? (SO = DO.changes, HO = WO.empty(DO.changes.length), IO = OO.changes.compose(DO.changes)) : (SO = DO.changes.map(OO.changes), HO = OO.changes.mapDesc(DO.changes, !0), IO = OO.changes.compose(SO)), {
        changes: IO,
        selection: DO.selection ? DO.selection.map(HO) : null === (TO = OO.selection) || void 0 === TO ? void 0 : TO.map(SO),
        effects: ZD.mapEffects(OO.effects, SO).concat(ZD.mapEffects(DO.effects, HO)),
        annotations: OO.annotations.length ? OO.annotations.concat(DO.annotations) : DO.annotations,
        scrollIntoView: OO.scrollIntoView || DO.scrollIntoView
      }
    }

    function AD(OO, DO, MO) {
      let TO = DO.selection,
        SO = eD(DO.annotations);
      return DO.userEvent && (SO = SO.concat(KD.userEvent.of(DO.userEvent))), {
        changes: DO.changes instanceof WO ? DO.changes : WO.of(DO.changes || [], MO, OO.facet(zD)),
        selection: TO && (TO instanceof cO ? TO : cO.single(TO.anchor, TO.head)),
        effects: eD(DO.effects),
        annotations: SO,
        scrollIntoView: !!DO.scrollIntoView
      }
    }

    function RD(OO, DO, MO) {
      let TO = AD(OO, DO.length ? DO[0] : {}, OO.doc.length);
      DO.length && !1 === DO[0].filter && (MO = !1);
      for (let HO = 1; HO < DO.length; HO++) {
        !1 === DO[HO].filter && (MO = !1);
        let SO = !!DO[HO].sequential;
        TO = sD(TO, AD(OO, DO[HO], SO ? TO.changes.newLength : OO.doc.length), SO)
      }
      let SO = KD.create(OO, TO.changes, TO.selection, TO.effects, TO.annotations, TO.scrollIntoView);
      return function(OO) {
        let DO = OO.startState,
          MO = DO.facet(xD),
          TO = OO;
        for (let SO = MO.length - 1; SO >= 0; SO--) {
          let HO = MO[SO](OO);
          HO && Object.keys(HO).length && (TO = sD(TO, AD(DO, HO, OO.changes.newLength), !0))
        }
        return TO == OO ? OO : KD.create(DO, OO.changes, OO.selection, TO.effects, TO.annotations, TO.scrollIntoView)
      }(MO ? function(OO) {
        let DO = OO.startState,
          MO = !0;
        for (let SO of DO.facet(ED)) {
          let DO = SO(OO);
          if (!1 === DO) {
            MO = !1;
            break
          }
          Array.isArray(DO) && (MO = !0 === MO ? DO : UD(MO, DO))
        }
        if (!0 !== MO) {
          let TO, SO;
          if (!1 === MO) SO = OO.changes.invertedDesc, TO = WO.empty(DO.doc.length);
          else {
            let DO = OO.changes.filter(MO);
            TO = DO.changes, SO = DO.filtered.mapDesc(DO.changes).invertedDesc
          }
          OO = KD.create(DO, TO, OO.selection && OO.selection.map(SO), ZD.mapEffects(OO.effects, SO), OO.annotations, OO.scrollIntoView)
        }
        let TO = DO.facet(PD);
        for (let SO = TO.length - 1; SO >= 0; SO--) {
          let MO = TO[SO](OO);
          OO = MO instanceof KD ? MO : Array.isArray(MO) && 1 == MO.length && MO[0] instanceof KD ? MO[0] : RD(DO, eD(MO), !1)
        }
        return OO
      }(SO) : SO)
    }
    KD.time = pD.define(), KD.userEvent = pD.define(), KD.addToHistory = pD.define(), KD.remote = pD.define();
    const jD = [];

    function eD(OO) {
      return null == OO ? jD : Array.isArray(OO) ? OO : [OO]
    }
    var yD = function(OO) {
      return OO[OO.Word = 0] = "Word", OO[OO.Space = 1] = "Space", OO[OO.Other = 2] = "Other", OO
    }(yD || (yD = {}));
    const iD = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let YD;
    try {
      YD = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (MM) {}

    function WD(OO) {
      return DO => {
        if (!/\S/.test(DO)) return yD.Space;
        if (function(OO) {
            if (YD) return YD.test(OO);
            for (let DO = 0; DO < OO.length; DO++) {
              let MO = OO[DO];
              if (/\w/.test(MO) || MO > "\x80" && (MO.toUpperCase() != MO.toLowerCase() || iD.test(MO))) return !0
            }
            return !1
          }(DO)) return yD.Word;
        for (let MO = 0; MO < OO.length; MO++)
          if (DO.indexOf(OO[MO]) > -1) return yD.Word;
        return yD.Other
      }
    }
    class fD {
      constructor(OO, DO, MO, TO, SO, HO) {
        this.config = OO, this.doc = DO, this.selection = MO, this.values = TO, this.status = OO.statusTemplate.slice(), this.computeSlot = SO, HO && (HO._state = this);
        for (let IO = 0; IO < this.config.dynamicSlots.length; IO++) aD(this, IO << 1);
        this.computeSlot = null
      }
      field(OO) {
        let DO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          MO = this.config.address[OO.id];
        if (null != MO) return aD(this, MO), QD(this, MO);
        if (DO) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var OO = arguments.length, DO = new Array(OO), MO = 0; MO < OO; MO++) DO[MO] = arguments[MO];
        return RD(this, DO, !0)
      }
      applyTransaction(OO) {
        let DO, MO = this.config,
          {
            base: TO,
            compartments: SO
          } = MO;
        for (let IO of OO.effects) IO.is(ID.reconfigure) ? (MO && (SO = new Map, MO.compartments.forEach(((OO, DO) => SO.set(DO, OO))), MO = null), SO.set(IO.value.compartment, IO.value.extension)) : IO.is(ZD.reconfigure) ? (MO = null, TO = IO.value) : IO.is(ZD.appendConfig) && (MO = null, TO = eD(TO).concat(IO.value));
        if (MO) DO = OO.startState.values.slice();
        else {
          MO = kD.resolve(TO, SO, this), DO = new fD(MO, this.doc, this.selection, MO.dynamicSlots.map((() => null)), ((OO, DO) => DO.reconfigure(OO, this)), null).values
        }
        let HO = OO.startState.facet(gD) ? OO.newSelection : OO.newSelection.asSingle();
        new fD(MO, OO.newDoc, HO, DO, ((DO, MO) => MO.update(DO, OO)), OO)
      }
      replaceSelection(OO) {
        return "string" == typeof OO && (OO = this.toText(OO)), this.changeByRange((DO => ({
          changes: {
            from: DO.from,
            to: DO.to,
            insert: OO
          },
          range: cO.cursor(DO.from + OO.length)
        })))
      }
      changeByRange(OO) {
        let DO = this.selection,
          MO = OO(DO.nL[0]),
          TO = this.changes(MO.changes),
          SO = [MO.range],
          HO = eD(MO.effects);
        for (let IO = 1; IO < DO.nL.length; IO++) {
          let MO = OO(DO.nL[IO]),
            uO = this.changes(MO.changes),
            kO = uO.map(TO);
          for (let OO = 0; OO < IO; OO++) SO[OO] = SO[OO].map(kO);
          let aO = TO.mapDesc(uO, !0);
          SO.push(MO.range.map(aO)), TO = TO.compose(kO), HO = ZD.mapEffects(HO, kO).concat(ZD.mapEffects(eD(MO.effects), aO))
        }
        return {
          changes: TO,
          selection: cO.create(SO, DO.mainIndex),
          effects: HO
        }
      }
      changes() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return OO instanceof WO ? OO : WO.of(OO, this.doc.length, this.facet(fD.lineSeparator))
      }
      toText(OO) {
        return PO.of(OO.split(this.facet(fD.lineSeparator) || yO))
      }
      sliceDoc() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(OO, DO, this.lineBreak)
      }
      facet(OO) {
        let DO = this.config.address[OO.id];
        return null == DO ? OO.default : (aD(this, DO), QD(this, DO))
      }
      toJSON(OO) {
        let DO = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (OO)
          for (let MO in OO) {
            let TO = OO[MO];
            TO instanceof GO && null != this.config.address[TO.id] && (DO[MO] = TO.spec.toJSON(this.field(OO[MO]), this))
          }
        return DO
      }
      static fromJSON(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          MO = arguments.length > 2 ? arguments[2] : void 0;
        if (!OO || "string" != typeof OO.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let TO = [];
        if (MO)
          for (let SO in MO)
            if (Object.prototype.hasOwnProperty.call(OO, SO)) {
              let DO = MO[SO],
                HO = OO[SO];
              TO.push(DO.init((OO => DO.spec.fromJSON(HO, OO))))
            } return fD.create({
          doc: OO.doc,
          selection: cO.fromJSON(OO.selection),
          extensions: DO.extensions ? TO.concat([DO.extensions]) : TO
        })
      }
      static create() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          DO = kD.resolve(OO.extensions || [], new Map),
          MO = OO.doc instanceof PO ? OO.doc : PO.of((OO.doc || "").split(DO.staticFacet(fD.lineSeparator) || yO)),
          TO = OO.selection ? OO.selection instanceof cO ? OO.selection : cO.single(OO.selection.anchor, OO.selection.head) : cO.single(0);
        return JO(TO, MO.length), DO.staticFacet(gD) || (TO = TO.asSingle()), new fD(DO, MO, TO, DO.dynamicSlots.map((() => null)), ((OO, DO) => DO.create(OO)), null)
      }
      get tabSize() {
        return this.facet(fD.tabSize)
      }
      get lineBreak() {
        return this.facet(fD.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(XD)
      }
      phrase(OO) {
        for (var DO = arguments.length, MO = new Array(DO > 1 ? DO - 1 : 0), TO = 1; TO < DO; TO++) MO[TO - 1] = arguments[TO];
        for (let SO of this.facet(fD.phrases))
          if (Object.prototype.hasOwnProperty.call(SO, OO)) {
            OO = SO[OO];
            break
          } return MO.length && (OO = OO.replace(/\$(\$|\d*)/g, ((OO, DO) => {
          if ("$" == DO) return "$";
          let TO = +(DO || 1);
          return !TO || TO > MO.length ? OO : MO[TO - 1]
        }))), OO
      }
      languageDataAt(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          TO = [];
        for (let SO of this.facet(LD))
          for (let HO of SO(this, DO, MO)) Object.prototype.hasOwnProperty.call(HO, OO) && TO.push(HO[OO]);
        return TO
      }
      charCategorizer(OO) {
        let DO = this.languageDataAt("wordChars", OO);
        return WD(DO.length ? DO[0] : "")
      }
      wordAt(OO) {
        let {
          text: DO,
          from: MO,
          length: TO
        } = this.doc.lineAt(OO), SO = this.charCategorizer(OO), HO = OO - MO, IO = OO - MO;
        for (; HO > 0;) {
          let OO = AO(DO, HO, !1);
          if (SO(DO.slice(OO, HO)) != yD.Word) break;
          HO = OO
        }
        for (; IO < TO;) {
          let OO = AO(DO, IO);
          if (SO(DO.slice(IO, OO)) != yD.Word) break;
          IO = OO
        }
        return HO == IO ? null : cO.range(HO + MO, IO + MO)
      }
    }

    function ND(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        TO = {};
      for (let SO of OO)
        for (let OO of Object.keys(SO)) {
          let DO = SO[OO],
            HO = TO[OO];
          if (void 0 === HO) TO[OO] = DO;
          else if (HO === DO || void 0 === DO);
          else {
            if (!Object.hasOwnProperty.call(MO, OO)) throw new Error("Config merge conflict for field " + OO);
            TO[OO] = MO[OO](HO, DO)
          }
        }
      for (let SO in DO) void 0 === TO[SO] && (TO[SO] = DO[SO]);
      return TO
    }
    fD.allowMultipleSelections = gD, fD.tabSize = mO.define({
      combine: OO => OO.length ? OO[0] : 4
    }), fD.lineSeparator = zD, fD.readOnly = XD, fD.phrases = mO.define({
      compare(OO, DO) {
        let MO = Object.keys(OO),
          TO = Object.keys(DO);
        return MO.length == TO.length && MO.every((MO => OO[MO] == DO[MO]))
      }
    }), fD.languageData = LD, fD.changeFilter = ED, fD.transactionFilter = PD, fD.transactionExtender = xD, ID.reconfigure = ZD.define();
    class lD {
      eq(OO) {
        return this == OO
      }
      range(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO;
        return qD.create(OO, DO, this)
      }
    }

    function dD(OO, DO) {
      return OO == DO || OO.constructor == DO.constructor && OO.eq(DO)
    }
    lD.prototype.startSide = lD.prototype.endSide = 0, lD.prototype.point = !1, lD.prototype.mapMode = iO.TrackDel;
    class qD {
      constructor(OO, DO, MO) {
        this.from = OO, this.to = DO, this.value = MO
      }
      static create(OO, DO, MO) {
        return new qD(OO, DO, MO)
      }
    }

    function hD(OO, DO) {
      return OO.from - DO.from || OO.value.startSide - DO.value.startSide
    }
    class rD {
      constructor(OO, DO, MO, TO) {
        this.from = OO, this.to = DO, this.value = MO, this.LMO = TO
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(OO, DO, MO) {
        let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          SO = MO ? this.to : this.from;
        for (let HO = TO, IO = SO.length;;) {
          if (HO == IO) return HO;
          let TO = HO + IO >> 1,
            uO = SO[TO] - OO || (MO ? this.value[TO].endSide : this.value[TO].startSide) - DO;
          if (TO == HO) return uO >= 0 ? HO : IO;
          uO >= 0 ? IO = TO : HO = TO + 1
        }
      }
      between(OO, DO, MO, TO) {
        for (let SO = this.findIndex(DO, -1e9, !0), HO = this.findIndex(MO, 1e9, !1, SO); SO < HO; SO++)
          if (!1 === TO(this.from[SO] + OO, this.to[SO] + OO, this.value[SO])) return !1
      }
      map(OO, DO) {
        let MO = [],
          TO = [],
          SO = [],
          HO = -1,
          IO = -1;
        for (let uO = 0; uO < this.value.length; uO++) {
          let kO, aO, QO = this.value[uO],
            LO = this.from[uO] + OO,
            gO = this.to[uO] + OO;
          if (LO == gO) {
            let OO = DO.mapPos(LO, QO.startSide, QO.mapMode);
            if (null == OO) continue;
            if (kO = aO = OO, QO.startSide != QO.endSide && (aO = DO.mapPos(LO, QO.endSide), aO < kO)) continue
          } else if (kO = DO.mapPos(LO, QO.startSide), aO = DO.mapPos(gO, QO.endSide), kO > aO || kO == aO && QO.startSide > 0 && QO.endSide <= 0) continue;
          (aO - kO || QO.endSide - QO.startSide) < 0 || (HO < 0 && (HO = kO), QO.point && (IO = Math.max(IO, aO - kO)), MO.push(QO), TO.push(kO - HO), SO.push(aO - HO))
        }
        return {
          mapped: MO.length ? new rD(TO, SO, MO, IO) : null,
          pos: HO
        }
      }
    }
    class cD {
      constructor(OO, DO, MO, TO) {
        this.chunkPos = OO, this.chunk = DO, this.nextLayer = MO, this.LMO = TO
      }
      static create(OO, DO, MO, TO) {
        return new cD(OO, DO, MO, TO)
      }
      get length() {
        let OO = this.chunk.length - 1;
        return OO < 0 ? 0 : Math.max(this.chunkEnd(OO), this.nextLayer.length)
      }
      get size() {
        if (this.isEmpty) return 0;
        let OO = this.nextLayer.size;
        for (let DO of this.chunk) OO += DO.value.length;
        return OO
      }
      chunkEnd(OO) {
        return this.chunkPos[OO] + this.chunk[OO].length
      }
      update(OO) {
        let {
          add: DO = [],
          sort: MO = !1,
          filterFrom: TO = 0,
          filterTo: SO = this.length
        } = OO, HO = OO.filter;
        if (0 == DO.length && !HO) return this;
        if (MO && (DO = DO.slice().sort(hD)), this.isEmpty) return DO.length ? cD.of(DO) : this;
        let IO = new mD(this, null, -1).goto(0),
          uO = 0,
          kO = [],
          aO = new JD;
        for (; IO.value || uO < DO.length;)
          if (uO < DO.length && (IO.from - DO[uO].from || IO.startSide - DO[uO].value.startSide) >= 0) {
            let OO = DO[uO++];
            aO.addInner(OO.from, OO.to, OO.value) || kO.push(OO)
          } else 1 == IO.rangeIndex && IO.chunkIndex < this.chunk.length && (uO == DO.length || this.chunkEnd(IO.chunkIndex) < DO[uO].from) && (!HO || TO > this.chunkEnd(IO.chunkIndex) || SO < this.chunkPos[IO.chunkIndex]) && aO.addChunk(this.chunkPos[IO.chunkIndex], this.chunk[IO.chunkIndex]) ? IO.nextChunk() : ((!HO || TO > IO.to || SO < IO.from || HO(IO.from, IO.to, IO.value)) && (aO.addInner(IO.from, IO.to, IO.value) || kO.push(qD.create(IO.from, IO.to, IO.value))), IO.next());
        return aO.finishInner(this.nextLayer.isEmpty && !kO.length ? cD.empty : this.nextLayer.update({
          add: kO,
          filter: HO,
          filterFrom: TO,
          filterTo: SO
        }))
      }
      map(OO) {
        if (OO.empty || this.isEmpty) return this;
        let DO = [],
          MO = [],
          TO = -1;
        for (let HO = 0; HO < this.chunk.length; HO++) {
          let SO = this.chunkPos[HO],
            IO = this.chunk[HO],
            uO = OO.touchesRange(SO, SO + IO.length);
          if (!1 === uO) TO = Math.max(TO, IO.LMO), DO.push(IO), MO.push(OO.mapPos(SO));
          else if (!0 === uO) {
            let {
              mapped: HO,
              pos: uO
            } = IO.map(SO, OO);
            HO && (TO = Math.max(TO, HO.LMO), DO.push(HO), MO.push(uO))
          }
        }
        let SO = this.nextLayer.map(OO);
        return 0 == DO.length ? SO : new cD(MO, DO, SO || cD.empty, TO)
      }
      between(OO, DO, MO) {
        if (!this.isEmpty) {
          for (let TO = 0; TO < this.chunk.length; TO++) {
            let SO = this.chunkPos[TO],
              HO = this.chunk[TO];
            if (DO >= SO && OO <= SO + HO.length && !1 === HO.between(SO, OO - SO, DO - SO, MO)) return
          }
          this.nextLayer.between(OO, DO, MO)
        }
      }
      iter() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return FD.from([this]).goto(OO)
      }
      get isEmpty() {
        return this.nextLayer == this
      }
      static iter(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return FD.from(OO).goto(DO)
      }
      static compare(OO, DO, MO, TO) {
        let SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          HO = OO.filter((OO => OO.LMO > 0 || !OO.isEmpty && OO.LMO >= SO)),
          IO = DO.filter((OO => OO.LMO > 0 || !OO.isEmpty && OO.LMO >= SO)),
          uO = BD(HO, IO, MO),
          kO = new oD(HO, uO, SO),
          aO = new oD(IO, uO, SO);
        MO.iterGaps(((OO, DO, MO) => vD(kO, OO, aO, DO, MO, TO))), MO.empty && 0 == MO.length && vD(kO, 0, aO, 0, 0, TO)
      }
      static eq(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          TO = arguments.length > 3 ? arguments[3] : void 0;
        null == TO && (TO = 999999999);
        let SO = OO.filter((OO => !OO.isEmpty && DO.indexOf(OO) < 0)),
          HO = DO.filter((DO => !DO.isEmpty && OO.indexOf(DO) < 0));
        if (SO.length != HO.length) return !1;
        if (!SO.length) return !0;
        let IO = BD(SO, HO),
          uO = new oD(SO, IO, 0).goto(MO),
          kO = new oD(HO, IO, 0).goto(MO);
        for (;;) {
          if (uO.to != kO.to || !VD(uO.active, kO.active) || uO.point && (!kO.point || !dD(uO.point, kO.point))) return !1;
          if (uO.to > TO) return !0;
          uO.next(), kO.next()
        }
      }
      static spans(OO, DO, MO, TO) {
        let SO = new oD(OO, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(DO),
          HO = DO,
          IO = SO.openStart;
        for (;;) {
          let OO = Math.min(SO.to, MO);
          if (SO.point) {
            let MO = SO.activeForPoint(SO.to),
              uO = SO.pointFrom < DO ? MO.length + 1 : SO.point.startSide < 0 ? MO.length : Math.min(MO.length, IO);
            TO.point(HO, OO, SO.point, MO, uO, SO.pointRank), IO = Math.min(SO.openEnd(OO), MO.length)
          } else OO > HO && (TO.span(HO, OO, SO.active, IO), IO = SO.openEnd(OO));
          if (SO.to > MO) return IO + (SO.point && SO.to > MO ? 1 : 0);
          HO = SO.to, SO.next()
        }
      }
      static of (OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          MO = new JD;
        for (let TO of OO instanceof qD ? [OO] : DO ? function(OO) {
            if (OO.length > 1)
              for (let DO = OO[0], MO = 1; MO < OO.length; MO++) {
                let TO = OO[MO];
                if (hD(DO, TO) > 0) return OO.slice().sort(hD);
                DO = TO
              }
            return OO
          }(OO) : OO) MO.add(TO.from, TO.to, TO.value);
        return MO.finish()
      }
      static join(OO) {
        if (!OO.length) return cD.empty;
        let DO = OO[OO.length - 1];
        for (let MO = OO.length - 2; MO >= 0; MO--)
          for (let TO = OO[MO]; TO != cD.empty; TO = TO.nextLayer) DO = new cD(TO.chunkPos, TO.chunk, DO, Math.max(TO.LMO, DO.LMO));
        return DO
      }
    }
    cD.empty = new cD([], [], null, -1), cD.empty.nextLayer = cD.empty;
    class JD {
      finishChunk(OO) {
        this.chunks.push(new rD(this.from, this.to, this.value, this.LMO)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.LMO), this.LMO = -1, OO && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.LMO = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(OO, DO, MO) {
        this.addInner(OO, DO, MO) || (this.nextLayer || (this.nextLayer = new JD)).add(OO, DO, MO)
      }
      addInner(OO, DO, MO) {
        let TO = OO - this.lastTo || MO.startSide - this.last.endSide;
        if (TO <= 0 && (OO - this.lastFrom || MO.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(TO < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = OO), this.from.push(OO - this.chunkStart), this.to.push(DO - this.chunkStart), this.last = MO, this.lastFrom = OO, this.lastTo = DO, this.value.push(MO), MO.point && (this.LMO = Math.max(this.LMO, DO - OO)), !0)
      }
      addChunk(OO, DO) {
        if ((OO - this.lastTo || DO.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, DO.LMO), this.chunks.push(DO), this.chunkPos.push(OO);
        let MO = DO.value.length - 1;
        return this.last = DO.value[MO], this.lastFrom = DO.from[MO] + OO, this.lastTo = DO.to[MO] + OO, !0
      }
      finish() {
        return this.finishInner(cD.empty)
      }
      finishInner(OO) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return OO;
        let DO = cD.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(OO) : OO, this.setMaxPoint);
        return this.from = null, DO
      }
    }

    function BD(OO, DO, MO) {
      let TO = new Map;
      for (let HO of OO)
        for (let OO = 0; OO < HO.chunk.length; OO++) HO.chunk[OO].LMO <= 0 && TO.set(HO.chunk[OO], HO.chunkPos[OO]);
      let SO = new Set;
      for (let HO of DO)
        for (let OO = 0; OO < HO.chunk.length; OO++) {
          let DO = TO.get(HO.chunk[OO]);
          null == DO || (MO ? MO.mapPos(DO) : DO) != HO.chunkPos[OO] || (null === MO || void 0 === MO ? void 0 : MO.touchesRange(DO, DO + HO.chunk[OO].length)) || SO.add(HO.chunk[OO])
        }
      return SO
    }
    class mD {
      constructor(OO, DO, MO) {
        let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = OO, this.skip = DO, this.gMO = MO, this.rank = TO
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(OO, DO, !1), this
      }
      gotoInner(OO, DO, MO) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let DO = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(DO) || this.layer.chunkEnd(this.chunkIndex) < OO || DO.LMO < this.gMO)) break;
          this.chunkIndex++, MO = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let TO = this.layer.chunk[this.chunkIndex].findIndex(OO - this.layer.chunkPos[this.chunkIndex], DO, !0);
          (!MO || this.rangeIndex < TO) && this.setRangeIndex(TO)
        }
        this.next()
      }
      forward(OO, DO) {
        (this.to - OO || this.endSide - DO) < 0 && this.gotoInner(OO, DO, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let OO = this.layer.chunkPos[this.chunkIndex],
              DO = this.layer.chunk[this.chunkIndex],
              MO = OO + DO.from[this.rangeIndex];
            if (this.from = MO, this.to = OO + DO.to[this.rangeIndex], this.value = DO.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.gMO < 0 || this.value.point && this.to - this.from >= this.gMO) break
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
    class FD {
      constructor(OO) {
        this.heap = OO
      }
      static from(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          TO = [];
        for (let SO = 0; SO < OO.length; SO++)
          for (let HO = OO[SO]; !HO.isEmpty; HO = HO.nextLayer) HO.LMO >= MO && TO.push(new mD(HO, DO, MO, SO));
        return 1 == TO.length ? TO[0] : new FD(TO)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let MO of this.heap) MO.goto(OO, DO);
        for (let MO = this.heap.length >> 1; MO >= 0; MO--) tD(this.heap, MO);
        return this.next(), this
      }
      forward(OO, DO) {
        for (let MO of this.heap) MO.forward(OO, DO);
        for (let MO = this.heap.length >> 1; MO >= 0; MO--) tD(this.heap, MO);
        (this.to - OO || this.value.endSide - DO) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let OO = this.heap[0];
          this.from = OO.from, this.to = OO.to, this.value = OO.value, this.rank = OO.rank, OO.value && OO.next(), tD(this.heap, 0)
        }
      }
    }

    function tD(OO, DO) {
      for (let MO = OO[DO];;) {
        let TO = 1 + (DO << 1);
        if (TO >= OO.length) break;
        let SO = OO[TO];
        if (TO + 1 < OO.length && SO.compare(OO[TO + 1]) >= 0 && (SO = OO[TO + 1], TO++), MO.compare(SO) < 0) break;
        OO[TO] = MO, OO[DO] = SO, DO = TO
      }
    }
    class oD {
      constructor(OO, DO, MO) {
        this.gMO = MO, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = FD.from(OO, DO, MO)
      }
      goto(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(OO, DO), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = OO, this.endSide = DO, this.openStart = -1, this.next(), this
      }
      forward(OO, DO) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - OO || this.active[this.minActive].endSide - DO) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(OO, DO)
      }
      removeActive(OO) {
        bD(this.active, OO), bD(this.activeTo, OO), bD(this.activeRank, OO), this.minActive = nD(this.active, this.activeTo)
      }
      addActive(OO) {
        let DO = 0,
          {
            value: MO,
            to: TO,
            rank: SO
          } = this.cursor;
        for (; DO < this.activeRank.length && (SO - this.activeRank[DO] || TO - this.activeTo[DO]) > 0;) DO++;
        GD(this.active, DO, MO), GD(this.activeTo, DO, TO), GD(this.activeRank, DO, SO), OO && GD(OO, DO, this.cursor.from), this.minActive = nD(this.active, this.activeTo)
      }
      next() {
        let OO = this.to,
          DO = this.point;
        this.point = null;
        let MO = this.openStart < 0 ? [] : null;
        for (;;) {
          let TO = this.minActive;
          if (TO > -1 && (this.activeTo[TO] - this.cursor.from || this.active[TO].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[TO] > OO) {
              this.to = this.activeTo[TO], this.endSide = this.active[TO].endSide;
              break
            }
            this.removeActive(TO), MO && bD(MO, TO)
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
                if (!(DO && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = OO, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = OO.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(MO), this.cursor.next()
            }
          }
        }
        if (MO) {
          this.openStart = 0;
          for (let DO = MO.length - 1; DO >= 0 && MO[DO] < OO; DO--) this.openStart++
        }
      }
      activeForPoint(OO) {
        if (!this.active.length) return this.active;
        let DO = [];
        for (let MO = this.active.length - 1; MO >= 0 && !(this.activeRank[MO] < this.pointRank); MO--)(this.activeTo[MO] > OO || this.activeTo[MO] == OO && this.active[MO].endSide >= this.point.endSide) && DO.push(this.active[MO]);
        return DO.reverse()
      }
      openEnd(OO) {
        let DO = 0;
        for (let MO = this.activeTo.length - 1; MO >= 0 && this.activeTo[MO] > OO; MO--) DO++;
        return DO
      }
    }

    function vD(OO, DO, MO, TO, SO, HO) {
      OO.goto(DO), MO.goto(TO);
      let IO = TO + SO,
        uO = TO,
        kO = TO - DO,
        aO = !!HO.boundChange;
      for (let QO = !1;;) {
        let DO = OO.to + kO - MO.to,
          TO = DO || OO.endSide - MO.endSide,
          SO = TO < 0 ? OO.to + kO : MO.to,
          LO = Math.min(SO, IO);
        if (OO.point || MO.point ? (OO.point && MO.point && dD(OO.point, MO.point) && VD(OO.activeForPoint(OO.to), MO.activeForPoint(MO.to)) || HO.comparePoint(uO, LO, OO.point, MO.point), QO = !1) : (QO && HO.boundChange(uO), LO > uO && !VD(OO.active, MO.active) && HO.compareRange(uO, LO, OO.active, MO.active), aO && LO < IO && (DO || OO.openEnd(SO) != MO.openEnd(SO)) && (QO = !0)), SO > IO) break;
        uO = SO, TO <= 0 && OO.next(), TO >= 0 && MO.next()
      }
    }

    function VD(OO, DO) {
      if (OO.length != DO.length) return !1;
      for (let MO = 0; MO < OO.length; MO++)
        if (OO[MO] != DO[MO] && !dD(OO[MO], DO[MO])) return !1;
      return !0
    }

    function bD(OO, DO) {
      for (let MO = DO, TO = OO.length - 1; MO < TO; MO++) OO[MO] = OO[MO + 1];
      OO.pop()
    }

    function GD(OO, DO, MO) {
      for (let TO = OO.length - 1; TO >= DO; TO--) OO[TO + 1] = OO[TO];
      OO[DO] = MO
    }

    function nD(OO, DO) {
      let MO = -1,
        TO = 1e9;
      for (let SO = 0; SO < DO.length; SO++)(DO[SO] - TO || OO[SO].endSide - OO[MO].endSide) < 0 && (MO = SO, TO = DO[SO]);
      return MO
    }

    function OM(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : OO.length,
        TO = 0;
      for (let SO = 0; SO < MO && SO < OO.length;) 9 == OO.charCodeAt(SO) ? (TO += DO - TO % DO, SO++) : (TO++, SO = AO(OO, SO));
      return TO
    }

    function DM(OO, DO, MO, TO) {
      for (let SO = 0, HO = 0;;) {
        if (HO >= DO) return SO;
        if (SO == OO.length) break;
        HO += 9 == OO.charCodeAt(SO) ? MO - HO % MO : 1, SO = AO(OO, SO)
      }
      return !0 === TO ? -1 : OO.length
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);