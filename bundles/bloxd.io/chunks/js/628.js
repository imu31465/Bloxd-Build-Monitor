export const id = 628;
export const ids = [628];
export const modules = {
  54978: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => uM,
      g: () => Je,
      ChangeSet: () => Xe,
      j: () => oM,
      k: () => Ye,
      o: () => lM,
      q: () => He,
      r: () => we,
      v: () => fM,
      A: () => YM,
      y: () => TM,
      D: () => VM,
      G: () => rM,
      J: () => he,
      K: () => me,
      O: () => IM,
      P: () => ne,
      T: () => ae,
      V: () => GM,
      Z: () => eP,
      bb: () => ve,
      fb: () => MP,
      gb: () => Ae
    });
    let Be = [],
      fe = [];

    function Ee(ee) {
      if (ee < 768) return !1;
      for (let Me = 0, Pe = Be.length;;) {
        let Ee = Me + Pe >> 1;
        if (ee < Be[Ee]) Pe = Ee;
        else {
          if (!(ee >= fe[Ee])) return !0;
          Me = Ee + 1
        }
        if (Me == Pe) return !1
      }
    }

    function Ne(ee) {
      return ee >= 127462 && ee <= 127487
    }(() => {
      let ee = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((ee => ee ? parseInt(ee, 36) : 1));
      for (let Me = 0, Pe = 0; Me < ee.length; Me++)(Me % 2 ? fe : Be).push(Pe += ee[Me])
    })();
    const Qe = 8205;

    function Fe(ee, Me) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? ge : Ue)(ee, Me, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function ge(ee, Me, Pe) {
      if (Me == ee.length) return Me;
      Me && ke(ee.charCodeAt(Me)) && ie(ee.charCodeAt(Me - 1)) && Me--;
      let Be = Ke(ee, Me);
      for (Me += de(Be); Me < ee.length;) {
        let fe = Ke(ee, Me);
        if (Be == Qe || fe == Qe || Pe && Ee(fe)) Me += de(fe), Be = fe;
        else {
          if (!Ne(fe)) break;
          {
            let Pe = 0,
              Be = Me - 2;
            for (; Be >= 0 && Ne(Ke(ee, Be));) Pe++, Be -= 2;
            if (Pe % 2 == 0) break;
            Me += 2
          }
        }
      }
      return Me
    }

    function Ue(ee, Me, Pe) {
      for (; Me > 0;) {
        let Be = ge(ee, Me - 2, Pe);
        if (Be < Me) return Be;
        Me--
      }
      return 0
    }

    function Ke(ee, Me) {
      let Pe = ee.charCodeAt(Me);
      if (!ie(Pe) || Me + 1 == ee.length) return Pe;
      let Be = ee.charCodeAt(Me + 1);
      return ke(Be) ? Be - 56320 + (Pe - 55296 << 10) + 65536 : Pe
    }

    function ke(ee) {
      return ee >= 56320 && ee < 57344
    }

    function ie(ee) {
      return ee >= 55296 && ee < 56320
    }

    function de(ee) {
      return ee < 65536 ? 1 : 2
    }
    class me {
      lineAt(ee) {
        if (ee < 0 || ee > this.length) throw new RangeError(`Invalid position ${ee} in document of length ${this.length}`);
        return this.lineInner(ee, !1, 1, 0)
      }
      line(ee) {
        if (ee < 1 || ee > this.lines) throw new RangeError(`Invalid line number ${ee} in ${this.lines}-line document`);
        return this.lineInner(ee, !0, 1, 0)
      }
      replace(ee, Me, Pe) {
        [ee, Me] = be(this, ee, Me);
        let Be = [];
        return this.decompose(0, ee, Be, 2), Pe.length && Pe.decompose(0, Pe.length, Be, 3), this.decompose(Me, this.length, Be, 1), Re.from(Be, this.length - (Me - ee) + Pe.length)
      }
      append(ee) {
        return this.replace(this.length, this.length, ee)
      }
      slice(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [ee, Me] = be(this, ee, Me);
        let Pe = [];
        return this.decompose(ee, Me, Pe, 0), Re.from(Pe, Me - ee)
      }
      eq(ee) {
        if (ee == this) return !0;
        if (ee.length != this.length || ee.lines != this.lines) return !1;
        let Me = this.scanIdentical(ee, 1),
          Pe = this.length - this.scanIdentical(ee, -1),
          Be = new Se(this),
          fe = new Se(ee);
        for (let Ee = Me, Ne = Me;;) {
          if (Be.next(Ee), fe.next(Ee), Ee = 0, Be.lineBreak != fe.lineBreak || Be.done != fe.done || Be.value != fe.value) return !1;
          if (Ne += Be.value.length, Be.done || Ne >= Pe) return !0
        }
      }
      iter() {
        return new Se(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new re(this, ee, Me)
      }
      iterLines(ee, Me) {
        let Pe;
        if (null == ee) Pe = this.iter();
        else {
          null == Me && (Me = this.lines + 1);
          let Be = this.line(ee).from;
          Pe = this.iterRange(Be, Math.max(Be, Me == this.lines + 1 ? this.length : Me <= 1 ? 0 : this.line(Me - 1).to))
        }
        return new Ie(Pe)
      }
      toString() {
        return this.sliceString(0)
      }
      toJSON() {
        let ee = [];
        return this.flatten(ee), ee
      }
      constructor() {}
      static of (ee) {
        if (0 == ee.length) throw new RangeError("A document must have at least one line");
        return 1 != ee.length || ee[0] ? ee.length <= 32 ? new Oe(ee) : Re.from(Oe.split(ee, [])) : me.empty
      }
    }
    class Oe extends me {
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(ee) {
          let Me = -1;
          for (let Pe of ee) Me += Pe.length + 1;
          return Me
        }(ee);
        super(), this.text = ee, this.length = Me
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(ee, Me, Pe, Be) {
        for (let fe = 0;; fe++) {
          let Ee = this.text[fe],
            Ne = Be + Ee.length;
          if ((Me ? Pe : Ne) >= ee) return new De(Be, Ne, Pe, Ee);
          Be = Ne + 1, Pe++
        }
      }
      decompose(ee, Me, Pe, Be) {
        let fe = ee <= 0 && Me >= this.length ? this : new Oe(Ze(this.text, ee, Me), Math.min(Me, this.length) - Math.max(0, ee));
        if (1 & Be) {
          let ee = Pe.pop(),
            Me = ue(fe.text, ee.text.slice(), 0, fe.length);
          if (Me.length <= 32) Pe.push(new Oe(Me, ee.length + fe.length));
          else {
            let ee = Me.length >> 1;
            Pe.push(new Oe(Me.slice(0, ee)), new Oe(Me.slice(ee)))
          }
        } else Pe.push(fe)
      }
      replace(ee, Me, Pe) {
        if (!(Pe instanceof Oe)) return super.replace(ee, Me, Pe);
        [ee, Me] = be(this, ee, Me);
        let Be = ue(this.text, ue(Pe.text, Ze(this.text, 0, ee)), Me),
          fe = this.length + Pe.length - (Me - ee);
        return Be.length <= 32 ? new Oe(Be, fe) : Re.from(Oe.split(Be, []), fe)
      }
      sliceString(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [ee, Me] = be(this, ee, Me);
        let Be = "";
        for (let fe = 0, Ee = 0; fe <= Me && Ee < this.text.length; Ee++) {
          let Ne = this.text[Ee],
            Qe = fe + Ne.length;
          fe > ee && Ee && (Be += Pe), ee < Qe && Me > fe && (Be += Ne.slice(Math.max(0, ee - fe), Me - fe)), fe = Qe + 1
        }
        return Be
      }
      flatten(ee) {
        for (let Me of this.text) ee.push(Me)
      }
      scanIdentical() {
        return 0
      }
      static split(ee, Me) {
        let Pe = [],
          Be = -1;
        for (let fe of ee) Pe.push(fe), Be += fe.length + 1, 32 == Pe.length && (Me.push(new Oe(Pe, Be)), Pe = [], Be = -1);
        return Be > -1 && Me.push(new Oe(Pe, Be)), Me
      }
    }
    class Re extends me {
      constructor(ee, Me) {
        super(), this.children = ee, this.length = Me, this.lines = 0;
        for (let Pe of ee) this.lines += Pe.lines
      }
      lineInner(ee, Me, Pe, Be) {
        for (let fe = 0;; fe++) {
          let Ee = this.children[fe],
            Ne = Be + Ee.length,
            Qe = Pe + Ee.lines - 1;
          if ((Me ? Qe : Ne) >= ee) return Ee.lineInner(ee, Me, Pe, Be);
          Be = Ne + 1, Pe = Qe + 1
        }
      }
      decompose(ee, Me, Pe, Be) {
        for (let fe = 0, Ee = 0; Ee <= Me && fe < this.children.length; fe++) {
          let Ne = this.children[fe],
            Qe = Ee + Ne.length;
          if (ee <= Qe && Me >= Ee) {
            let fe = Be & ((Ee <= ee ? 1 : 0) | (Qe >= Me ? 2 : 0));
            Ee >= ee && Qe <= Me && !fe ? Pe.push(Ne) : Ne.decompose(ee - Ee, Me - Ee, Pe, fe)
          }
          Ee = Qe + 1
        }
      }
      replace(ee, Me, Pe) {
        if ([ee, Me] = be(this, ee, Me), Pe.lines < this.lines)
          for (let Be = 0, fe = 0; Be < this.children.length; Be++) {
            let Ee = this.children[Be],
              Ne = fe + Ee.length;
            if (ee >= fe && Me <= Ne) {
              let Qe = Ee.replace(ee - fe, Me - fe, Pe),
                Fe = this.lines - Ee.lines + Qe.lines;
              if (Qe.lines < Fe >> 4 && Qe.lines > Fe >> 6) {
                let fe = this.children.slice();
                return fe[Be] = Qe, new Re(fe, this.length - (Me - ee) + Pe.length)
              }
              return super.replace(fe, Ne, Qe)
            }
            fe = Ne + 1
          }
        return super.replace(ee, Me, Pe)
      }
      sliceString(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [ee, Me] = be(this, ee, Me);
        let Be = "";
        for (let fe = 0, Ee = 0; fe < this.children.length && Ee <= Me; fe++) {
          let Ne = this.children[fe],
            Qe = Ee + Ne.length;
          Ee > ee && fe && (Be += Pe), ee < Qe && Me > Ee && (Be += Ne.sliceString(ee - Ee, Me - Ee, Pe)), Ee = Qe + 1
        }
        return Be
      }
      flatten(ee) {
        for (let Me of this.children) Me.flatten(ee)
      }
      scanIdentical(ee, Me) {
        if (!(ee instanceof Re)) return 0;
        let Pe = 0,
          [Be, fe, Ee, Ne] = Me > 0 ? [0, 0, this.children.length, ee.children.length] : [this.children.length - 1, ee.children.length - 1, -1, -1];
        for (;; Be += Me, fe += Me) {
          if (Be == Ee || fe == Ne) return Pe;
          let Qe = this.children[Be],
            Fe = ee.children[fe];
          if (Qe != Fe) return Pe + Qe.scanIdentical(Fe, Me);
          Pe += Qe.length + 1
        }
      }
      static from(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee.reduce(((ee, Me) => ee + Me.length + 1), -1),
          Pe = 0;
        for (let ke of ee) Pe += ke.lines;
        if (Pe < 32) {
          let Pe = [];
          for (let Me of ee) Me.flatten(Pe);
          return new Oe(Pe, Me)
        }
        let Be = Math.max(32, Pe >> 5),
          fe = Be << 1,
          Ee = Be >> 1,
          Ne = [],
          Qe = 0,
          Fe = -1,
          ge = [];

        function Ue(ee) {
          let Me;
          if (ee.lines > fe && ee instanceof Re)
            for (let Pe of ee.children) Ue(Pe);
          else ee.lines > Ee && (Qe > Ee || !Qe) ? (Ke(), Ne.push(ee)) : ee instanceof Oe && Qe && (Me = ge[ge.length - 1]) instanceof Oe && ee.lines + Me.lines <= 32 ? (Qe += ee.lines, Fe += ee.length + 1, ge[ge.length - 1] = new Oe(Me.text.concat(ee.text), Me.length + 1 + ee.length)) : (Qe + ee.lines > Be && Ke(), Qe += ee.lines, Fe += ee.length + 1, ge.push(ee))
        }

        function Ke() {
          0 != Qe && (Ne.push(1 == ge.length ? ge[0] : Re.from(ge, Fe)), Fe = -1, Qe = ge.length = 0)
        }
        for (let ke of ee) Ue(ke);
        return Ke(), 1 == Ne.length ? Ne[0] : new Re(Ne, Me)
      }
    }

    function ue(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let fe = 0, Ee = 0, Ne = !0; Ee < ee.length && fe <= Be; Ee++) {
        let Qe = ee[Ee],
          Fe = fe + Qe.length;
        Fe >= Pe && (Fe > Be && (Qe = Qe.slice(0, Be - fe)), fe < Pe && (Qe = Qe.slice(Pe - fe)), Ne ? (Me[Me.length - 1] += Qe, Ne = !1) : Me.push(Qe)), fe = Fe + 1
      }
      return Me
    }

    function Ze(ee, Me, Pe) {
      return ue(ee, [""], Me, Pe)
    }
    me.empty = new Oe([""], 0);
    class Se {
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = Me, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [ee], this.offsets = [Me > 0 ? 1 : (ee instanceof Oe ? ee.text.length : ee.children.length) << 1]
      }
      nextInner(ee, Me) {
        for (this.done = this.lineBreak = !1;;) {
          let Pe = this.nodes.length - 1,
            Be = this.nodes[Pe],
            fe = this.offsets[Pe],
            Ee = fe >> 1,
            Ne = Be instanceof Oe ? Be.text.length : Be.children.length;
          if (Ee == (Me > 0 ? Ne : 0)) {
            if (0 == Pe) return this.done = !0, this.value = "", this;
            Me > 0 && this.offsets[Pe - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & fe) == (Me > 0 ? 0 : 1)) {
            if (this.offsets[Pe] += Me, 0 == ee) return this.lineBreak = !0, this.value = "\n", this;
            ee--
          } else if (Be instanceof Oe) {
            let fe = Be.text[Ee + (Me < 0 ? -1 : 0)];
            if (this.offsets[Pe] += Me, fe.length > Math.max(0, ee)) return this.value = 0 == ee ? fe : Me > 0 ? fe.slice(ee) : fe.slice(0, fe.length - ee), this;
            ee -= fe.length
          } else {
            let fe = Be.children[Ee + (Me < 0 ? -1 : 0)];
            ee > fe.length ? (ee -= fe.length, this.offsets[Pe] += Me) : (Me < 0 && this.offsets[Pe]--, this.nodes.push(fe), this.offsets.push(Me > 0 ? 1 : (fe instanceof Oe ? fe.text.length : fe.children.length) << 1))
          }
        }
      }
      next() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return ee < 0 && (this.nextInner(-ee, -this.dir), ee = this.value.length), this.nextInner(ee, this.dir)
      }
    }
    class re {
      constructor(ee, Me, Pe) {
        this.value = "", this.done = !1, this.cursor = new Se(ee, Me > Pe ? -1 : 1), this.pos = Me > Pe ? ee.length : 0, this.from = Math.min(Me, Pe), this.to = Math.max(Me, Pe)
      }
      nextInner(ee, Me) {
        if (Me < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        ee += Math.max(0, Me < 0 ? this.pos - this.to : this.from - this.pos);
        let Pe = Me < 0 ? this.pos - this.from : this.to - this.pos;
        ee > Pe && (ee = Pe), Pe -= ee;
        let {
          value: Be
        } = this.cursor.next(ee);
        return this.pos += (Be.length + ee) * Me, this.value = Be.length <= Pe ? Be : Me < 0 ? Be.slice(Be.length - Pe) : Be.slice(0, Pe), this.done = !this.value, this
      }
      next() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return ee < 0 ? ee = Math.max(ee, this.from - this.pos) : ee > 0 && (ee = Math.min(ee, this.to - this.pos)), this.nextInner(ee, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class Ie {
      constructor(ee) {
        this.inner = ee, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: Me,
            lineBreak: Pe,
            value: Be
          } = this.inner.next(ee);
        return Me && this.afterBreak ? (this.value = "", this.afterBreak = !1) : Me ? (this.done = !0, this.value = "") : Pe ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = Be, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (me.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, Se.prototype[Symbol.iterator] = re.prototype[Symbol.iterator] = Ie.prototype[Symbol.iterator] = function() {
      return this
    });
    class De {
      constructor(ee, Me, Pe, Be) {
        this.from = ee, this.to = Me, this.number = Pe, this.text = Be
      }
      get length() {
        return this.to - this.from
      }
    }

    function be(ee, Me, Pe) {
      return [Me = Math.max(0, Math.min(ee.length, Me)), Math.max(Me, Math.min(ee.length, Pe))]
    }

    function ve(ee, Me) {
      return Fe(ee, Me, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function ne(ee, Me) {
      let Pe = ee.charCodeAt(Me);
      if (!((Be = Pe) >= 55296 && Be < 56320) || Me + 1 == ee.length) return Pe;
      var Be;
      let fe = ee.charCodeAt(Me + 1);
      return function(ee) {
        return ee >= 56320 && ee < 57344
      }(fe) ? fe - 56320 + (Pe - 55296 << 10) + 65536 : Pe
    }

    function Ae(ee) {
      return ee <= 65535 ? String.fromCharCode(ee) : (ee -= 65536, String.fromCharCode(55296 + (ee >> 10), 56320 + (1023 & ee)))
    }

    function ae(ee) {
      return ee < 65536 ? 1 : 2
    }
    const oe = /\r\n?|\n/;
    var we = function(ee) {
      return ee[ee.Simple = 0] = "Simple", ee[ee.TrackDel = 1] = "TrackDel", ee[ee.TrackBefore = 2] = "TrackBefore", ee[ee.TrackAfter = 3] = "TrackAfter", ee
    }(we || (we = {}));
    class Je {
      constructor(ee) {
        this.sections = ee
      }
      get length() {
        let ee = 0;
        for (let Me = 0; Me < this.sections.length; Me += 2) ee += this.sections[Me];
        return ee
      }
      get newLength() {
        let ee = 0;
        for (let Me = 0; Me < this.sections.length; Me += 2) {
          let Pe = this.sections[Me + 1];
          ee += Pe < 0 ? this.sections[Me] : Pe
        }
        return ee
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(ee) {
        for (let Me = 0, Pe = 0, Be = 0; Me < this.sections.length;) {
          let fe = this.sections[Me++],
            Ee = this.sections[Me++];
          Ee < 0 ? (ee(Pe, Be, fe), Be += fe) : Be += Ee, Pe += fe
        }
      }
      iterChangedRanges(ee) {
        Ve(this, ee, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let ee = [];
        for (let Me = 0; Me < this.sections.length;) {
          let Pe = this.sections[Me++],
            Be = this.sections[Me++];
          Be < 0 ? ee.push(Pe, Be) : ee.push(Be, Pe)
        }
        return new Je(ee)
      }
      composeDesc(ee) {
        return this.empty ? ee : ee.empty ? this : Le(this, ee)
      }
      mapDesc(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return ee.empty ? this : ye(this, ee, Me)
      }
      mapPos(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : we.Simple,
          Be = 0,
          fe = 0;
        for (let Ee = 0; Ee < this.sections.length;) {
          let Ne = this.sections[Ee++],
            Qe = this.sections[Ee++],
            Fe = Be + Ne;
          if (Qe < 0) {
            if (Fe > ee) return fe + (ee - Be);
            fe += Ne
          } else {
            if (Pe != we.Simple && Fe >= ee && (Pe == we.TrackDel && Be < ee && Fe > ee || Pe == we.TrackBefore && Be < ee || Pe == we.TrackAfter && Fe > ee)) return null;
            if (Fe > ee || Fe == ee && Me < 0 && !Ne) return ee == Be || Me < 0 ? fe : fe + Qe;
            fe += Qe
          }
          Be = Fe
        }
        if (ee > Be) throw new RangeError(`Position ${ee} is out of range for changeset of length ${Be}`);
        return fe
      }
      touchesRange(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee;
        for (let Pe = 0, Be = 0; Pe < this.sections.length && Be <= Me;) {
          let fe = Be + this.sections[Pe++];
          if (this.sections[Pe++] >= 0 && Be <= Me && fe >= ee) return !(Be < ee && fe > Me) || "cover";
          Be = fe
        }
        return !1
      }
      toString() {
        let ee = "";
        for (let Me = 0; Me < this.sections.length;) {
          let Pe = this.sections[Me++],
            Be = this.sections[Me++];
          ee += (ee ? " " : "") + Pe + (Be >= 0 ? ":" + Be : "")
        }
        return ee
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(ee) {
        if (!Array.isArray(ee) || ee.length % 2 || ee.some((ee => "number" != typeof ee))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new Je(ee)
      }
      static create(ee) {
        return new Je(ee)
      }
    }
    class Xe extends Je {
      constructor(ee, Me) {
        super(ee), this.inserted = Me
      }
      apply(ee) {
        if (this.length != ee.length) throw new RangeError("Applying change set to a document with the wrong length");
        return Ve(this, ((Me, Pe, Be, fe, Ee) => ee = ee.replace(Be, Be + (Pe - Me), Ee)), !1), ee
      }
      mapDesc(ee) {
        return ye(this, ee, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(ee) {
        let Me = this.sections.slice(),
          Pe = [];
        for (let Be = 0, fe = 0; Be < Me.length; Be += 2) {
          let Ee = Me[Be],
            Ne = Me[Be + 1];
          if (Ne >= 0) {
            Me[Be] = Ne, Me[Be + 1] = Ee;
            let Qe = Be >> 1;
            for (; Pe.length < Qe;) Pe.push(me.empty);
            Pe.push(Ee ? ee.slice(fe, fe + Ee) : me.empty)
          }
          fe += Ee
        }
        return new Xe(Me, Pe)
      }
      compose(ee) {
        return this.empty ? ee : ee.empty ? this : Le(this, ee, !0)
      }
      map(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return ee.empty ? this : ye(this, ee, Me, !0)
      }
      iterChanges(ee) {
        Ve(this, ee, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return Je.create(this.sections)
      }
      filter(ee) {
        let Me = [],
          Pe = [],
          Be = [],
          fe = new Ce(this);
        ee: for (let Ee = 0, Ne = 0;;) {
          let Qe = Ee == ee.length ? 1e9 : ee[Ee++];
          for (; Ne < Qe || Ne == Qe && 0 == fe.len;) {
            if (fe.done) break ee;
            let ee = Math.min(fe.len, Qe - Ne);
            le(Be, ee, -1);
            let Ee = -1 == fe.ins ? -1 : 0 == fe.off ? fe.ins : 0;
            le(Me, ee, Ee), Ee > 0 && Ge(Pe, Me, fe.text), fe.forward(ee), Ne += ee
          }
          let Fe = ee[Ee++];
          for (; Ne < Fe;) {
            if (fe.done) break ee;
            let ee = Math.min(fe.len, Fe - Ne);
            le(Me, ee, -1), le(Be, ee, -1 == fe.ins ? -1 : 0 == fe.off ? fe.ins : 0), fe.forward(ee), Ne += ee
          }
        }
        return {
          changes: new Xe(Me, Pe),
          filtered: Je.create(Be)
        }
      }
      toJSON() {
        let ee = [];
        for (let Me = 0; Me < this.sections.length; Me += 2) {
          let Pe = this.sections[Me],
            Be = this.sections[Me + 1];
          Be < 0 ? ee.push(Pe) : 0 == Be ? ee.push([Pe]) : ee.push([Pe].concat(this.inserted[Me >> 1].toJSON()))
        }
        return ee
      }
      static of (ee, Me, Pe) {
        let Be = [],
          fe = [],
          Ee = 0,
          Ne = null;

        function Qe() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !Be.length) return;
          Ee < Me && le(Be, Me - Ee, -1);
          let ee = new Xe(Be, fe);
          Ne = Ne ? Ne.compose(ee.map(Ne)) : ee, Be = [], fe = [], Ee = 0
        }
        return function ee(Fe) {
          if (Array.isArray(Fe))
            for (let Me of Fe) ee(Me);
          else if (Fe instanceof Xe) {
            if (Fe.length != Me) throw new RangeError(`Mismatched change set length (got ${Fe.length}, expected ${Me})`);
            Qe(), Ne = Ne ? Ne.compose(Fe.map(Ne)) : Fe
          } else {
            let {
              from: ee,
              to: Ne = ee,
              insert: ge
            } = Fe;
            if (ee > Ne || ee < 0 || Ne > Me) throw new RangeError(`Invalid change range ${ee} to ${Ne} (in doc of length ${Me})`);
            let Ue = ge ? "string" == typeof ge ? me.of(ge.split(Pe || oe)) : ge : me.empty,
              Ke = Ue.length;
            if (ee == Ne && 0 == Ke) return;
            ee < Ee && Qe(), ee > Ee && le(Be, ee - Ee, -1), le(Be, Ne - ee, Ke), Ge(fe, Be, Ue), Ee = Ne
          }
        }(ee), Qe(!Ne), Ne
      }
      static empty(ee) {
        return new Xe(ee ? [ee, -1] : [], [])
      }
      static fromJSON(ee) {
        if (!Array.isArray(ee)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let Me = [],
          Pe = [];
        for (let Be = 0; Be < ee.length; Be++) {
          let fe = ee[Be];
          if ("number" == typeof fe) Me.push(fe, -1);
          else {
            if (!Array.isArray(fe) || "number" != typeof fe[0] || fe.some(((ee, Me) => Me && "string" != typeof ee))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == fe.length) Me.push(fe[0], 0);
            else {
              for (; Pe.length < Be;) Pe.push(me.empty);
              Pe[Be] = me.of(fe.slice(1)), Me.push(fe[0], Pe[Be].length)
            }
          }
        }
        return new Xe(Me, Pe)
      }
      static createSet(ee, Me) {
        return new Xe(ee, Me)
      }
    }

    function le(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == Me && Pe <= 0) return;
      let fe = ee.length - 2;
      fe >= 0 && Pe <= 0 && Pe == ee[fe + 1] ? ee[fe] += Me : fe >= 0 && 0 == Me && 0 == ee[fe] ? ee[fe + 1] += Pe : Be ? (ee[fe] += Me, ee[fe + 1] += Pe) : ee.push(Me, Pe)
    }

    function Ge(ee, Me, Pe) {
      if (0 == Pe.length) return;
      let Be = Me.length - 2 >> 1;
      if (Be < ee.length) ee[ee.length - 1] = ee[ee.length - 1].append(Pe);
      else {
        for (; ee.length < Be;) ee.push(me.empty);
        ee.push(Pe)
      }
    }

    function Ve(ee, Me, Pe) {
      let Be = ee.inserted;
      for (let fe = 0, Ee = 0, Ne = 0; Ne < ee.sections.length;) {
        let Qe = ee.sections[Ne++],
          Fe = ee.sections[Ne++];
        if (Fe < 0) fe += Qe, Ee += Qe;
        else {
          let ge = fe,
            Ue = Ee,
            Ke = me.empty;
          for (; ge += Qe, Ue += Fe, Fe && Be && (Ke = Ke.append(Be[Ne - 2 >> 1])), !(Pe || Ne == ee.sections.length || ee.sections[Ne + 1] < 0);) Qe = ee.sections[Ne++], Fe = ee.sections[Ne++];
          Me(fe, ge, Ee, Ue, Ke), fe = ge, Ee = Ue
        }
      }
    }

    function ye(ee, Me, Pe) {
      let Be = [],
        fe = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        Ee = new Ce(ee),
        Ne = new Ce(Me),
        Qe = 0;
      for (let Fe = -1;;) {
        if (++Qe > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (Ee.done && Ne.len || Ne.done && Ee.len) throw new Error("Mismatched change set lengths");
        if (-1 == Ee.ins && -1 == Ne.ins) {
          let ee = Math.min(Ee.len, Ne.len);
          le(Be, ee, -1), Ee.forward(ee), Ne.forward(ee)
        } else if (Ne.ins >= 0 && (Ee.ins < 0 || Fe == Ee.i || 0 == Ee.off && (Ne.len < Ee.len || Ne.len == Ee.len && !Pe))) {
          let ee = Ne.len;
          for (le(Be, Ne.ins, -1); ee;) {
            if (++Qe > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let Me = Math.min(Ee.len, ee);
            Ee.ins >= 0 && Fe < Ee.i && Ee.len <= Me && (le(Be, 0, Ee.ins), fe && Ge(fe, Be, Ee.text), Fe = Ee.i), Ee.forward(Me), ee -= Me
          }
          Ne.next()
        } else {
          if (!(Ee.ins >= 0)) {
            if (Ee.done && Ne.done) return fe ? Xe.createSet(Be, fe) : Je.create(Be);
            throw new Error("Mismatched change set lengths")
          } {
            let ee = 0,
              Me = Ee.len;
            for (; Me;) {
              if (++Qe > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == Ne.ins) {
                let Pe = Math.min(Me, Ne.len);
                ee += Pe, Me -= Pe, Ne.forward(Pe)
              } else {
                if (!(0 == Ne.ins && Ne.len < Me)) break;
                Me -= Ne.len, Ne.next()
              }
            }
            le(Be, ee, Fe < Ee.i ? Ee.ins : 0), fe && Fe < Ee.i && Ge(fe, Be, Ee.text), Fe = Ee.i, Ee.forward(Ee.len - Me)
          }
        }
      }
    }

    function Le(ee, Me) {
      let Pe = [],
        Be = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        fe = new Ce(ee),
        Ee = new Ce(Me),
        Ne = 0;
      for (let Qe = !1;;) {
        if (++Ne > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (fe.done && Ee.done) return Be ? Xe.createSet(Pe, Be) : Je.create(Pe);
        if (0 == fe.ins) le(Pe, fe.len, 0, Qe), fe.next();
        else if (0 != Ee.len || Ee.done) {
          if (fe.done || Ee.done) throw new Error("Mismatched change set lengths");
          {
            let ee = Math.min(fe.len2, Ee.len),
              Me = Pe.length;
            if (-1 == fe.ins) {
              let Me = -1 == Ee.ins ? -1 : Ee.off ? 0 : Ee.ins;
              le(Pe, ee, Me, Qe), Be && Me && Ge(Be, Pe, Ee.text)
            } else - 1 == Ee.ins ? (le(Pe, fe.off ? 0 : fe.len, ee, Qe), Be && Ge(Be, Pe, fe.textBit(ee))) : (le(Pe, fe.off ? 0 : fe.len, Ee.off ? 0 : Ee.ins, Qe), Be && !Ee.off && Ge(Be, Pe, Ee.text));
            Qe = (fe.ins > ee || Ee.ins >= 0 && Ee.len > ee) && (Qe || Pe.length > Me), fe.forward2(ee), Ee.forward(ee)
          }
        } else le(Pe, 0, Ee.ins, Qe), Be && Ge(Be, Pe, Ee.text), Ee.next()
      }
    }
    class Ce {
      constructor(ee) {
        this.set = ee, this.i = 0, this.next()
      }
      next() {
        let {
          sections: ee
        } = this.set;
        this.i < ee.length ? (this.len = ee[this.i++], this.ins = ee[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
      }
      get done() {
        return -2 == this.ins
      }
      get len2() {
        return this.ins < 0 ? this.len : this.ins
      }
      get text() {
        let {
          inserted: ee
        } = this.set, Me = this.i - 2 >> 1;
        return Me >= ee.length ? me.empty : ee[Me]
      }
      textBit(ee) {
        let {
          inserted: Me
        } = this.set, Pe = this.i - 2 >> 1;
        return Pe >= Me.length && !ee ? me.empty : Me[Pe].slice(this.off, null == ee ? void 0 : this.off + ee)
      }
      forward(ee) {
        ee == this.len ? this.next() : (this.len -= ee, this.off += ee)
      }
      forward2(ee) {
        -1 == this.ins ? this.forward(ee) : ee == this.ins ? this.next() : (this.ins -= ee, this.off += ee)
      }
    }
    class We {
      constructor(ee, Me, Pe) {
        this.from = ee, this.to = Me, this.flags = Pe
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
        let ee = 7 & this.flags;
        return 7 == ee ? null : ee
      }
      get goalColumn() {
        let ee = this.flags >> 6;
        return 16777215 == ee ? void 0 : ee
      }
      map(ee) {
        let Me, Pe, Be = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? Me = Pe = ee.mapPos(this.from, Be) : (Me = ee.mapPos(this.from, 1), Pe = ee.mapPos(this.to, -1)), Me == this.from && Pe == this.to ? this : new We(Me, Pe, this.flags)
      }
      extend(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee,
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (ee <= this.anchor && Me >= this.anchor) return Ye.range(ee, Me, void 0, void 0, Pe);
        let Be = Math.abs(ee - this.anchor) > Math.abs(Me - this.anchor) ? ee : Me;
        return Ye.range(this.anchor, Be, void 0, void 0, Pe)
      }
      eq(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == ee.anchor && this.head == ee.head && this.goalColumn == ee.goalColumn && (!Me || !this.empty || this.assoc == ee.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(ee) {
        if (!ee || "number" != typeof ee.anchor || "number" != typeof ee.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return Ye.range(ee.anchor, ee.head)
      }
      static create(ee, Me, Pe) {
        return new We(ee, Me, Pe)
      }
    }
    class Ye {
      constructor(ee, Me) {
        this.OO = ee, this.mainIndex = Me
      }
      map(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return ee.empty ? this : Ye.create(this.OO.map((Pe => Pe.map(ee, Me))), this.mainIndex)
      }
      eq(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.OO.length != ee.OO.length || this.mainIndex != ee.mainIndex) return !1;
        for (let Pe = 0; Pe < this.OO.length; Pe++)
          if (!this.OO[Pe].eq(ee.OO[Pe], Me)) return !1;
        return !0
      }
      get main() {
        return this.OO[this.mainIndex]
      }
      asSingle() {
        return 1 == this.OO.length ? this : new Ye([this.main], 0)
      }
      addRange(ee) {
        let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return Ye.create([ee].concat(this.OO), Me ? 0 : this.mainIndex + 1)
      }
      replaceRange(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          Pe = this.OO.slice();
        return Pe[Me] = ee, Ye.create(Pe, this.mainIndex)
      }
      toJSON() {
        return {
          OO: this.OO.map((ee => ee.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(ee) {
        if (!ee || !Array.isArray(ee.OO) || "number" != typeof ee.main || ee.main >= ee.OO.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new Ye(ee.OO.map((ee => We.fromJSON(ee))), ee.main)
      }
      static single(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee;
        return new Ye([Ye.range(ee, Me)], 0)
      }
      static create(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == ee.length) throw new RangeError("A selection needs at least one range");
        for (let Pe = 0, Be = 0; Be < ee.length; Be++) {
          let fe = ee[Be];
          if (fe.empty ? fe.from <= Pe : fe.from < Pe) return Ye.normalized(ee.slice(), Me);
          Pe = fe.to
        }
        return new Ye(ee, Me)
      }
      static cursor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Pe = arguments.length > 2 ? arguments[2] : void 0,
          Be = arguments.length > 3 ? arguments[3] : void 0;
        return We.create(ee, ee, (0 == Me ? 0 : Me < 0 ? 8 : 16) | (null == Pe ? 7 : Math.min(6, Pe)) | (null !== Be && void 0 !== Be ? Be : 16777215) << 6)
      }
      static range(ee, Me, Pe, Be, fe) {
        let Ee = (null !== Pe && void 0 !== Pe ? Pe : 16777215) << 6 | (null == Be ? 7 : Math.min(6, Be));
        return fe || ee == Me || (fe = Me < ee ? 1 : -1), Me < ee ? We.create(Me, ee, 48 | Ee) : We.create(ee, Me, (fe ? fe < 0 ? 8 : 16 : 0) | Ee)
      }
      static normalized(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Pe = ee[Me];
        ee.sort(((ee, Me) => ee.from - Me.from)), Me = ee.indexOf(Pe);
        for (let Be = 1; Be < ee.length; Be++) {
          let Pe = ee[Be],
            fe = ee[Be - 1];
          if (Pe.empty ? Pe.from <= fe.to : Pe.from < fe.to) {
            let Ee = fe.from,
              Ne = Math.max(Pe.to, fe.to);
            Be <= Me && Me--, ee.splice(--Be, 2, Pe.anchor > Pe.head ? Ye.range(Ne, Ee) : Ye.range(Ee, Ne))
          }
        }
        return new Ye(ee, Me)
      }
    }

    function Te(ee, Me) {
      for (let Pe of ee.OO)
        if (Pe.to > Me) throw new RangeError("Selection points outside of document")
    }
    let xe = 0;
    class He {
      constructor(ee, Me, Pe, Be, fe) {
        this.combine = ee, this.compareInput = Me, this.compare = Pe, this.isStatic = Be, this.id = xe++, this.default = ee([]), this.extensions = "function" == typeof fe ? fe(this) : fe
      }
      get reader() {
        return this
      }
      static define() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new He(ee.combine || (ee => ee), ee.compareInput || ((ee, Me) => ee === Me), ee.compare || (ee.combine ? (ee, Me) => ee === Me : qe), !!ee.static, ee.enables)
      }
      of(ee) {
        return new ze([], this, 0, ee)
      }
      compute(ee, Me) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new ze(ee, this, 1, Me)
      }
      computeN(ee, Me) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new ze(ee, this, 2, Me)
      }
      from(ee, Me) {
        return Me || (Me = ee => ee), this.compute([ee], (Pe => Me(Pe.field(ee))))
      }
    }

    function qe(ee, Me) {
      return ee == Me || ee.length == Me.length && ee.every(((ee, Pe) => ee === Me[Pe]))
    }
    class ze {
      constructor(ee, Me, Pe, Be) {
        this.dependencies = ee, this.facet = Me, this.type = Pe, this.value = Be, this.id = xe++
      }
      dynamicSlot(ee) {
        var Me;
        let Pe = this.value,
          Be = this.facet.compareInput,
          fe = this.id,
          Ee = ee[fe] >> 1,
          Ne = 2 == this.type,
          Qe = !1,
          Fe = !1,
          ge = [];
        for (let Ue of this.dependencies) "doc" == Ue ? Qe = !0 : "selection" == Ue ? Fe = !0 : 0 == (1 & (null !== (Me = ee[Ue.id]) && void 0 !== Me ? Me : 1)) && ge.push(ee[Ue.id]);
        return {
          create: ee => (ee.values[Ee] = Pe(ee), 1),
          update(ee, Me) {
            if (Qe && Me.docChanged || Fe && (Me.docChanged || Me.selection) || ce(ee, ge)) {
              let Me = Pe(ee);
              if (Ne ? !pe(Me, ee.values[Ee], Be) : !Be(Me, ee.values[Ee])) return ee.values[Ee] = Me, 1
            }
            return 0
          },
          reconfigure: (ee, Me) => {
            let Qe, Fe = Me.config.address[fe];
            if (null != Fe) {
              let fe = UM(Me, Fe);
              if (this.dependencies.every((Pe => Pe instanceof He ? Me.facet(Pe) === ee.facet(Pe) : !(Pe instanceof he) || Me.field(Pe, !1) == ee.field(Pe, !1))) || (Ne ? pe(Qe = Pe(ee), fe, Be) : Be(Qe = Pe(ee), fe))) return ee.values[Ee] = fe, 0
            } else Qe = Pe(ee);
            return ee.values[Ee] = Qe, 1
          }
        }
      }
    }

    function pe(ee, Me, Pe) {
      if (ee.length != Me.length) return !1;
      for (let Be = 0; Be < ee.length; Be++)
        if (!Pe(ee[Be], Me[Be])) return !1;
      return !0
    }

    function ce(ee, Me) {
      let Pe = !1;
      for (let Be of Me) 1 & gM(ee, Be) && (Pe = !0);
      return Pe
    }

    function je(ee, Me, Pe) {
      let Be = Pe.map((Me => ee[Me.id])),
        fe = Pe.map((ee => ee.type)),
        Ee = Be.filter((ee => !(1 & ee))),
        Ne = ee[Me.id] >> 1;

      function Qe(ee) {
        let Pe = [];
        for (let Me = 0; Me < Be.length; Me++) {
          let Ee = UM(ee, Be[Me]);
          if (2 == fe[Me])
            for (let ee of Ee) Pe.push(ee);
          else Pe.push(Ee)
        }
        return Me.combine(Pe)
      }
      return {
        create(ee) {
          for (let Me of Be) gM(ee, Me);
          return ee.values[Ne] = Qe(ee), 1
        },
        update(ee, Pe) {
          if (!ce(ee, Ee)) return 0;
          let Be = Qe(ee);
          return Me.compare(Be, ee.values[Ne]) ? 0 : (ee.values[Ne] = Be, 1)
        },
        reconfigure(ee, fe) {
          let Ee = ce(ee, Be),
            Fe = fe.config.facets[Me.id],
            ge = fe.facet(Me);
          if (Fe && !Ee && qe(Pe, Fe)) return ee.values[Ne] = ge, 0;
          let Ue = Qe(ee);
          return Me.compare(Ue, ge) ? (ee.values[Ne] = ge, 0) : (ee.values[Ne] = Ue, 1)
        }
      }
    }
    const se = He.define({
      static: !0
    });
    class he {
      constructor(ee, Me, Pe, Be, fe) {
        this.id = ee, this.createF = Me, this.updateF = Pe, this.compareF = Be, this.spec = fe, this.provides = void 0
      }
      static define(ee) {
        let Me = new he(xe++, ee.create, ee.update, ee.compare || ((ee, Me) => ee === Me), ee);
        return ee.provide && (Me.provides = ee.provide(Me)), Me
      }
      create(ee) {
        let Me = ee.facet(se).find((ee => ee.field == this));
        return ((null === Me || void 0 === Me ? void 0 : Me.create) || this.createF)(ee)
      }
      slot(ee) {
        let Me = ee[this.id] >> 1;
        return {
          create: ee => (ee.values[Me] = this.create(ee), 1),
          update: (ee, Pe) => {
            let Be = ee.values[Me],
              fe = this.updateF(Be, Pe);
            return this.compareF(Be, fe) ? 0 : (ee.values[Me] = fe, 1)
          },
          reconfigure: (ee, Pe) => {
            let Be, fe = ee.facet(se),
              Ee = Pe.facet(se);
            return (Be = fe.find((ee => ee.field == this))) && Be != Ee.find((ee => ee.field == this)) ? (ee.values[Me] = Be.create(ee), 1) : null != Pe.config.address[this.id] ? (ee.values[Me] = Pe.field(this), 0) : (ee.values[Me] = this.create(ee), 1)
          }
        }
      }
      init(ee) {
        return [this, se.of({
          field: this,
          create: ee
        })]
      }
      get extension() {
        return this
      }
    }
    const te = 4,
      eM = 3,
      MM = 2,
      PM = 1;

    function BM(ee) {
      return Me => new EM(Me, ee)
    }
    const fM = {
      highest: BM(0),
      high: BM(PM),
      default: BM(MM),
      low: BM(eM),
      lowest: BM(te)
    };
    class EM {
      constructor(ee, Me) {
        this.inner = ee, this.prec = Me
      }
    }
    class NM {
      of(ee) {
        return new QM(this, ee)
      }
      reconfigure(ee) {
        return NM.reconfigure.of({
          compartment: this,
          extension: ee
        })
      }
      get(ee) {
        return ee.config.compartments.get(this)
      }
    }
    class QM {
      constructor(ee, Me) {
        this.compartment = ee, this.inner = Me
      }
    }
    class FM {
      constructor(ee, Me, Pe, Be, fe, Ee) {
        for (this.base = ee, this.compartments = Me, this.dynamicSlots = Pe, this.address = Be, this.staticValues = fe, this.facets = Ee, this.statusTemplate = []; this.statusTemplate.length < Pe.length;) this.statusTemplate.push(0)
      }
      staticFacet(ee) {
        let Me = this.address[ee.id];
        return null == Me ? ee.default : this.staticValues[Me >> 1]
      }
      static resolve(ee, Me, Pe) {
        let Be = [],
          fe = Object.create(null),
          Ee = new Map;
        for (let Ke of function(ee, Me, Pe) {
            let Be = [
                [],
                [],
                [],
                [],
                []
              ],
              fe = new Map;

            function Ee(ee, Ne) {
              let Qe = fe.get(ee);
              if (null != Qe) {
                if (Qe <= Ne) return;
                let Me = Be[Qe].indexOf(ee);
                Me > -1 && Be[Qe].splice(Me, 1), ee instanceof QM && Pe.delete(ee.compartment)
              }
              if (fe.set(ee, Ne), Array.isArray(ee))
                for (let Me of ee) Ee(Me, Ne);
              else if (ee instanceof QM) {
                if (Pe.has(ee.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let Be = Me.get(ee.compartment) || ee.inner;
                Pe.set(ee.compartment, Be), Ee(Be, Ne)
              } else if (ee instanceof EM) Ee(ee.inner, ee.prec);
              else if (ee instanceof he) Be[Ne].push(ee), ee.provides && Ee(ee.provides, Ne);
              else if (ee instanceof ze) Be[Ne].push(ee), ee.facet.extensions && Ee(ee.facet.extensions, MM);
              else {
                let Me = ee.extension;
                if (!Me) throw new Error(`Unrecognized extension value in extension set (${ee}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                Ee(Me, Ne)
              }
            }
            return Ee(ee, MM), Be.reduce(((ee, Me) => ee.concat(Me)))
          }(ee, Me, Ee)) Ke instanceof he ? Be.push(Ke) : (fe[Ke.facet.id] || (fe[Ke.facet.id] = [])).push(Ke);
        let Ne = Object.create(null),
          Qe = [],
          Fe = [];
        for (let Ke of Be) Ne[Ke.id] = Fe.length << 1, Fe.push((ee => Ke.slot(ee)));
        let ge = null === Pe || void 0 === Pe ? void 0 : Pe.config.facets;
        for (let Ke in fe) {
          let ee = fe[Ke],
            Me = ee[0].facet,
            Be = ge && ge[Ke] || [];
          if (ee.every((ee => 0 == ee.type)))
            if (Ne[Me.id] = Qe.length << 1 | 1, qe(Be, ee)) Qe.push(Pe.facet(Me));
            else {
              let Be = Me.combine(ee.map((ee => ee.value)));
              Qe.push(Pe && Me.compare(Be, Pe.facet(Me)) ? Pe.facet(Me) : Be)
            }
          else {
            for (let Me of ee) 0 == Me.type ? (Ne[Me.id] = Qe.length << 1 | 1, Qe.push(Me.value)) : (Ne[Me.id] = Fe.length << 1, Fe.push((ee => Me.dynamicSlot(ee))));
            Ne[Me.id] = Fe.length << 1, Fe.push((Pe => je(Pe, Me, ee)))
          }
        }
        let Ue = Fe.map((ee => ee(Ne)));
        return new FM(ee, Ee, Ue, Ne, Qe, fe)
      }
    }

    function gM(ee, Me) {
      if (1 & Me) return 2;
      let Pe = Me >> 1,
        Be = ee.status[Pe];
      if (4 == Be) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & Be) return Be;
      ee.status[Pe] = 4;
      let fe = ee.computeSlot(ee, ee.config.dynamicSlots[Pe]);
      return ee.status[Pe] = 2 | fe
    }

    function UM(ee, Me) {
      return 1 & Me ? ee.config.staticValues[Me >> 1] : ee.values[Me >> 1]
    }
    const KM = He.define(),
      kM = He.define({
        combine: ee => ee.some((ee => ee)),
        static: !0
      }),
      iM = He.define({
        combine: ee => ee.length ? ee[0] : void 0,
        static: !0
      }),
      dM = He.define(),
      mM = He.define(),
      OM = He.define(),
      RM = He.define({
        combine: ee => !!ee.length && ee[0]
      });
    class uM {
      constructor(ee, Me) {
        this.type = ee, this.value = Me
      }
      static define() {
        return new ZM
      }
    }
    class ZM {
      of(ee) {
        return new uM(this, ee)
      }
    }
    class SM {
      constructor(ee) {
        this.map = ee
      }
      of(ee) {
        return new rM(this, ee)
      }
    }
    class rM {
      constructor(ee, Me) {
        this.type = ee, this.value = Me
      }
      map(ee) {
        let Me = this.type.map(this.value, ee);
        return void 0 === Me ? void 0 : Me == this.value ? this : new rM(this.type, Me)
      }
      is(ee) {
        return this.type == ee
      }
      static define() {
        return new SM((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (ee => ee))
      }
      static mapEffects(ee, Me) {
        if (!ee.length) return ee;
        let Pe = [];
        for (let Be of ee) {
          let ee = Be.map(Me);
          ee && Pe.push(ee)
        }
        return Pe
      }
    }
    rM.reconfigure = rM.define(), rM.appendConfig = rM.define();
    class IM {
      constructor(ee, Me, Pe, Be, fe, Ee) {
        this.startState = ee, this.changes = Me, this.selection = Pe, this.effects = Be, this.annotations = fe, this.scrollIntoView = Ee, this._doc = null, this._state = null, Pe && Te(Pe, Me.newLength), fe.some((ee => ee.type == IM.time)) || (this.annotations = fe.concat(IM.time.of(Date.now())))
      }
      static create(ee, Me, Pe, Be, fe, Ee) {
        return new IM(ee, Me, Pe, Be, fe, Ee)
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
      annotation(ee) {
        for (let Me of this.annotations)
          if (Me.type == ee) return Me.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(ee) {
        let Me = this.annotation(IM.userEvent);
        return !(!Me || !(Me == ee || Me.length > ee.length && Me.slice(0, ee.length) == ee && "." == Me[ee.length]))
      }
    }

    function DM(ee, Me) {
      let Pe = [];
      for (let Be = 0, fe = 0;;) {
        let Ee, Ne;
        if (Be < ee.length && (fe == Me.length || Me[fe] >= ee[Be])) Ee = ee[Be++], Ne = ee[Be++];
        else {
          if (!(fe < Me.length)) return Pe;
          Ee = Me[fe++], Ne = Me[fe++]
        }!Pe.length || Pe[Pe.length - 1] < Ee ? Pe.push(Ee, Ne) : Pe[Pe.length - 1] < Ne && (Pe[Pe.length - 1] = Ne)
      }
    }

    function bM(ee, Me, Pe) {
      var Be;
      let fe, Ee, Ne;
      return Pe ? (fe = Me.changes, Ee = Xe.empty(Me.changes.length), Ne = ee.changes.compose(Me.changes)) : (fe = Me.changes.map(ee.changes), Ee = ee.changes.mapDesc(Me.changes, !0), Ne = ee.changes.compose(fe)), {
        changes: Ne,
        selection: Me.selection ? Me.selection.map(Ee) : null === (Be = ee.selection) || void 0 === Be ? void 0 : Be.map(fe),
        effects: rM.mapEffects(ee.effects, fe).concat(rM.mapEffects(Me.effects, Ee)),
        annotations: ee.annotations.length ? ee.annotations.concat(Me.annotations) : Me.annotations,
        scrollIntoView: ee.scrollIntoView || Me.scrollIntoView
      }
    }

    function vM(ee, Me, Pe) {
      let Be = Me.selection,
        fe = aM(Me.annotations);
      return Me.userEvent && (fe = fe.concat(IM.userEvent.of(Me.userEvent))), {
        changes: Me.changes instanceof Xe ? Me.changes : Xe.of(Me.changes || [], Pe, ee.facet(iM)),
        selection: Be && (Be instanceof Ye ? Be : Ye.single(Be.anchor, Be.head)),
        effects: aM(Me.effects),
        annotations: fe,
        scrollIntoView: !!Me.scrollIntoView
      }
    }

    function nM(ee, Me, Pe) {
      let Be = vM(ee, Me.length ? Me[0] : {}, ee.doc.length);
      Me.length && !1 === Me[0].filter && (Pe = !1);
      for (let Ee = 1; Ee < Me.length; Ee++) {
        !1 === Me[Ee].filter && (Pe = !1);
        let fe = !!Me[Ee].sequential;
        Be = bM(Be, vM(ee, Me[Ee], fe ? Be.changes.newLength : ee.doc.length), fe)
      }
      let fe = IM.create(ee, Be.changes, Be.selection, Be.effects, Be.annotations, Be.scrollIntoView);
      return function(ee) {
        let Me = ee.startState,
          Pe = Me.facet(OM),
          Be = ee;
        for (let fe = Pe.length - 1; fe >= 0; fe--) {
          let Ee = Pe[fe](ee);
          Ee && Object.keys(Ee).length && (Be = bM(Be, vM(Me, Ee, ee.changes.newLength), !0))
        }
        return Be == ee ? ee : IM.create(Me, ee.changes, ee.selection, Be.effects, Be.annotations, Be.scrollIntoView)
      }(Pe ? function(ee) {
        let Me = ee.startState,
          Pe = !0;
        for (let fe of Me.facet(dM)) {
          let Me = fe(ee);
          if (!1 === Me) {
            Pe = !1;
            break
          }
          Array.isArray(Me) && (Pe = !0 === Pe ? Me : DM(Pe, Me))
        }
        if (!0 !== Pe) {
          let Be, fe;
          if (!1 === Pe) fe = ee.changes.invertedDesc, Be = Xe.empty(Me.doc.length);
          else {
            let Me = ee.changes.filter(Pe);
            Be = Me.changes, fe = Me.filtered.mapDesc(Me.changes).invertedDesc
          }
          ee = IM.create(Me, Be, ee.selection && ee.selection.map(fe), rM.mapEffects(ee.effects, fe), ee.annotations, ee.scrollIntoView)
        }
        let Be = Me.facet(mM);
        for (let fe = Be.length - 1; fe >= 0; fe--) {
          let Pe = Be[fe](ee);
          ee = Pe instanceof IM ? Pe : Array.isArray(Pe) && 1 == Pe.length && Pe[0] instanceof IM ? Pe[0] : nM(Me, aM(Pe), !1)
        }
        return ee
      }(fe) : fe)
    }
    IM.time = uM.define(), IM.userEvent = uM.define(), IM.addToHistory = uM.define(), IM.remote = uM.define();
    const AM = [];

    function aM(ee) {
      return null == ee ? AM : Array.isArray(ee) ? ee : [ee]
    }
    var oM = function(ee) {
      return ee[ee.Word = 0] = "Word", ee[ee.Space = 1] = "Space", ee[ee.Other = 2] = "Other", ee
    }(oM || (oM = {}));
    const wM = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let JM;
    try {
      JM = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (PP) {}

    function XM(ee) {
      return Me => {
        if (!/\S/.test(Me)) return oM.Space;
        if (function(ee) {
            if (JM) return JM.test(ee);
            for (let Me = 0; Me < ee.length; Me++) {
              let Pe = ee[Me];
              if (/\w/.test(Pe) || Pe > "\x80" && (Pe.toUpperCase() != Pe.toLowerCase() || wM.test(Pe))) return !0
            }
            return !1
          }(Me)) return oM.Word;
        for (let Pe = 0; Pe < ee.length; Pe++)
          if (Me.indexOf(ee[Pe]) > -1) return oM.Word;
        return oM.Other
      }
    }
    class lM {
      constructor(ee, Me, Pe, Be, fe, Ee) {
        this.config = ee, this.doc = Me, this.selection = Pe, this.values = Be, this.status = ee.statusTemplate.slice(), this.computeSlot = fe, Ee && (Ee._state = this);
        for (let Ne = 0; Ne < this.config.dynamicSlots.length; Ne++) gM(this, Ne << 1);
        this.computeSlot = null
      }
      field(ee) {
        let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Pe = this.config.address[ee.id];
        if (null != Pe) return gM(this, Pe), UM(this, Pe);
        if (Me) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
        return nM(this, Me, !0)
      }
      applyTransaction(ee) {
        let Me, Pe = this.config,
          {
            base: Be,
            compartments: fe
          } = Pe;
        for (let Ne of ee.effects) Ne.is(NM.reconfigure) ? (Pe && (fe = new Map, Pe.compartments.forEach(((ee, Me) => fe.set(Me, ee))), Pe = null), fe.set(Ne.value.compartment, Ne.value.extension)) : Ne.is(rM.reconfigure) ? (Pe = null, Be = Ne.value) : Ne.is(rM.appendConfig) && (Pe = null, Be = aM(Be).concat(Ne.value));
        if (Pe) Me = ee.startState.values.slice();
        else {
          Pe = FM.resolve(Be, fe, this), Me = new lM(Pe, this.doc, this.selection, Pe.dynamicSlots.map((() => null)), ((ee, Me) => Me.reconfigure(ee, this)), null).values
        }
        let Ee = ee.startState.facet(kM) ? ee.newSelection : ee.newSelection.asSingle();
        new lM(Pe, ee.newDoc, Ee, Me, ((Me, Pe) => Pe.update(Me, ee)), ee)
      }
      replaceSelection(ee) {
        return "string" == typeof ee && (ee = this.toText(ee)), this.changeByRange((Me => ({
          changes: {
            from: Me.from,
            to: Me.to,
            insert: ee
          },
          range: Ye.cursor(Me.from + ee.length)
        })))
      }
      changeByRange(ee) {
        let Me = this.selection,
          Pe = ee(Me.OO[0]),
          Be = this.changes(Pe.changes),
          fe = [Pe.range],
          Ee = aM(Pe.effects);
        for (let Ne = 1; Ne < Me.OO.length; Ne++) {
          let Pe = ee(Me.OO[Ne]),
            Qe = this.changes(Pe.changes),
            Fe = Qe.map(Be);
          for (let ee = 0; ee < Ne; ee++) fe[ee] = fe[ee].map(Fe);
          let ge = Be.mapDesc(Qe, !0);
          fe.push(Pe.range.map(ge)), Be = Be.compose(Fe), Ee = rM.mapEffects(Ee, Fe).concat(rM.mapEffects(aM(Pe.effects), ge))
        }
        return {
          changes: Be,
          selection: Ye.create(fe, Me.mainIndex),
          effects: Ee
        }
      }
      changes() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return ee instanceof Xe ? ee : Xe.of(ee, this.doc.length, this.facet(lM.lineSeparator))
      }
      toText(ee) {
        return me.of(ee.split(this.facet(lM.lineSeparator) || oe))
      }
      sliceDoc() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(ee, Me, this.lineBreak)
      }
      facet(ee) {
        let Me = this.config.address[ee.id];
        return null == Me ? ee.default : (gM(this, Me), UM(this, Me))
      }
      toJSON(ee) {
        let Me = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (ee)
          for (let Pe in ee) {
            let Be = ee[Pe];
            Be instanceof he && null != this.config.address[Be.id] && (Me[Pe] = Be.spec.toJSON(this.field(ee[Pe]), this))
          }
        return Me
      }
      static fromJSON(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        if (!ee || "string" != typeof ee.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let Be = [];
        if (Pe)
          for (let fe in Pe)
            if (Object.prototype.hasOwnProperty.call(ee, fe)) {
              let Me = Pe[fe],
                Ee = ee[fe];
              Be.push(Me.init((ee => Me.spec.fromJSON(Ee, ee))))
            } return lM.create({
          doc: ee.doc,
          selection: Ye.fromJSON(ee.selection),
          extensions: Me.extensions ? Be.concat([Me.extensions]) : Be
        })
      }
      static create() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          Me = FM.resolve(ee.extensions || [], new Map),
          Pe = ee.doc instanceof me ? ee.doc : me.of((ee.doc || "").split(Me.staticFacet(lM.lineSeparator) || oe)),
          Be = ee.selection ? ee.selection instanceof Ye ? ee.selection : Ye.single(ee.selection.anchor, ee.selection.head) : Ye.single(0);
        return Te(Be, Pe.length), Me.staticFacet(kM) || (Be = Be.asSingle()), new lM(Me, Pe, Be, Me.dynamicSlots.map((() => null)), ((ee, Me) => Me.create(ee)), null)
      }
      get tabSize() {
        return this.facet(lM.tabSize)
      }
      get lineBreak() {
        return this.facet(lM.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(RM)
      }
      phrase(ee) {
        for (var Me = arguments.length, Pe = new Array(Me > 1 ? Me - 1 : 0), Be = 1; Be < Me; Be++) Pe[Be - 1] = arguments[Be];
        for (let fe of this.facet(lM.phrases))
          if (Object.prototype.hasOwnProperty.call(fe, ee)) {
            ee = fe[ee];
            break
          } return Pe.length && (ee = ee.replace(/\$(\$|\d*)/g, ((ee, Me) => {
          if ("$" == Me) return "$";
          let Be = +(Me || 1);
          return !Be || Be > Pe.length ? ee : Pe[Be - 1]
        }))), ee
      }
      languageDataAt(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          Be = [];
        for (let fe of this.facet(KM))
          for (let Ee of fe(this, Me, Pe)) Object.prototype.hasOwnProperty.call(Ee, ee) && Be.push(Ee[ee]);
        return Be
      }
      charCategorizer(ee) {
        let Me = this.languageDataAt("wordChars", ee);
        return XM(Me.length ? Me[0] : "")
      }
      wordAt(ee) {
        let {
          text: Me,
          from: Pe,
          length: Be
        } = this.doc.lineAt(ee), fe = this.charCategorizer(ee), Ee = ee - Pe, Ne = ee - Pe;
        for (; Ee > 0;) {
          let ee = ve(Me, Ee, !1);
          if (fe(Me.slice(ee, Ee)) != oM.Word) break;
          Ee = ee
        }
        for (; Ne < Be;) {
          let ee = ve(Me, Ne);
          if (fe(Me.slice(Ne, ee)) != oM.Word) break;
          Ne = ee
        }
        return Ee == Ne ? null : Ye.range(Ee + Pe, Ne + Pe)
      }
    }

    function GM(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        Be = {};
      for (let fe of ee)
        for (let ee of Object.keys(fe)) {
          let Me = fe[ee],
            Ee = Be[ee];
          if (void 0 === Ee) Be[ee] = Me;
          else if (Ee === Me || void 0 === Me);
          else {
            if (!Object.hasOwnProperty.call(Pe, ee)) throw new Error("Config merge conflict for field " + ee);
            Be[ee] = Pe[ee](Ee, Me)
          }
        }
      for (let fe in Me) void 0 === Be[fe] && (Be[fe] = Me[fe]);
      return Be
    }
    lM.allowMultipleSelections = kM, lM.tabSize = He.define({
      combine: ee => ee.length ? ee[0] : 4
    }), lM.lineSeparator = iM, lM.readOnly = RM, lM.phrases = He.define({
      compare(ee, Me) {
        let Pe = Object.keys(ee),
          Be = Object.keys(Me);
        return Pe.length == Be.length && Pe.every((Pe => ee[Pe] == Me[Pe]))
      }
    }), lM.languageData = KM, lM.changeFilter = dM, lM.transactionFilter = mM, lM.transactionExtender = OM, NM.reconfigure = rM.define();
    class VM {
      eq(ee) {
        return this == ee
      }
      range(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee;
        return LM.create(ee, Me, this)
      }
    }

    function yM(ee, Me) {
      return ee == Me || ee.constructor == Me.constructor && ee.eq(Me)
    }
    VM.prototype.startSide = VM.prototype.endSide = 0, VM.prototype.point = !1, VM.prototype.mapMode = we.TrackDel;
    class LM {
      constructor(ee, Me, Pe) {
        this.from = ee, this.to = Me, this.value = Pe
      }
      static create(ee, Me, Pe) {
        return new LM(ee, Me, Pe)
      }
    }

    function CM(ee, Me) {
      return ee.from - Me.from || ee.value.startSide - Me.value.startSide
    }
    class WM {
      constructor(ee, Me, Pe, Be) {
        this.from = ee, this.to = Me, this.value = Pe, this.RFe = Be
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          fe = Pe ? this.to : this.from;
        for (let Ee = Be, Ne = fe.length;;) {
          if (Ee == Ne) return Ee;
          let Be = Ee + Ne >> 1,
            Qe = fe[Be] - ee || (Pe ? this.value[Be].endSide : this.value[Be].startSide) - Me;
          if (Be == Ee) return Qe >= 0 ? Ee : Ne;
          Qe >= 0 ? Ne = Be : Ee = Be + 1
        }
      }
      between(ee, Me, Pe, Be) {
        for (let fe = this.findIndex(Me, -1e9, !0), Ee = this.findIndex(Pe, 1e9, !1, fe); fe < Ee; fe++)
          if (!1 === Be(this.from[fe] + ee, this.to[fe] + ee, this.value[fe])) return !1
      }
      map(ee, Me) {
        let Pe = [],
          Be = [],
          fe = [],
          Ee = -1,
          Ne = -1;
        for (let Qe = 0; Qe < this.value.length; Qe++) {
          let Fe, ge, Ue = this.value[Qe],
            Ke = this.from[Qe] + ee,
            ke = this.to[Qe] + ee;
          if (Ke == ke) {
            let ee = Me.mapPos(Ke, Ue.startSide, Ue.mapMode);
            if (null == ee) continue;
            if (Fe = ge = ee, Ue.startSide != Ue.endSide && (ge = Me.mapPos(Ke, Ue.endSide), ge < Fe)) continue
          } else if (Fe = Me.mapPos(Ke, Ue.startSide), ge = Me.mapPos(ke, Ue.endSide), Fe > ge || Fe == ge && Ue.startSide > 0 && Ue.endSide <= 0) continue;
          (ge - Fe || Ue.endSide - Ue.startSide) < 0 || (Ee < 0 && (Ee = Fe), Ue.point && (Ne = Math.max(Ne, ge - Fe)), Pe.push(Ue), Be.push(Fe - Ee), fe.push(ge - Ee))
        }
        return {
          mapped: Pe.length ? new WM(Be, fe, Pe, Ne) : null,
          pos: Ee
        }
      }
    }
    class YM {
      constructor(ee, Me, Pe, Be) {
        this.chunkPos = ee, this.chunk = Me, this.nextLayer = Pe, this.RFe = Be
      }
      static create(ee, Me, Pe, Be) {
        return new YM(ee, Me, Pe, Be)
      }
      get length() {
        let ee = this.chunk.length - 1;
        return ee < 0 ? 0 : Math.max(this.chunkEnd(ee), this.nextLayer.length)
      }
      get size() {
        if (this.iK) return 0;
        let ee = this.nextLayer.size;
        for (let Me of this.chunk) ee += Me.value.length;
        return ee
      }
      chunkEnd(ee) {
        return this.chunkPos[ee] + this.chunk[ee].length
      }
      update(ee) {
        let {
          add: Me = [],
          sort: Pe = !1,
          filterFrom: Be = 0,
          filterTo: fe = this.length
        } = ee, Ee = ee.filter;
        if (0 == Me.length && !Ee) return this;
        if (Pe && (Me = Me.slice().sort(CM)), this.iK) return Me.length ? YM.of(Me) : this;
        let Ne = new HM(this, null, -1).goto(0),
          Qe = 0,
          Fe = [],
          ge = new TM;
        for (; Ne.value || Qe < Me.length;)
          if (Qe < Me.length && (Ne.from - Me[Qe].from || Ne.startSide - Me[Qe].value.startSide) >= 0) {
            let ee = Me[Qe++];
            ge.addInner(ee.from, ee.to, ee.value) || Fe.push(ee)
          } else 1 == Ne.rangeIndex && Ne.chunkIndex < this.chunk.length && (Qe == Me.length || this.chunkEnd(Ne.chunkIndex) < Me[Qe].from) && (!Ee || Be > this.chunkEnd(Ne.chunkIndex) || fe < this.chunkPos[Ne.chunkIndex]) && ge.addChunk(this.chunkPos[Ne.chunkIndex], this.chunk[Ne.chunkIndex]) ? Ne.nextChunk() : ((!Ee || Be > Ne.to || fe < Ne.from || Ee(Ne.from, Ne.to, Ne.value)) && (ge.addInner(Ne.from, Ne.to, Ne.value) || Fe.push(LM.create(Ne.from, Ne.to, Ne.value))), Ne.next());
        return ge.finishInner(this.nextLayer.iK && !Fe.length ? YM.empty : this.nextLayer.update({
          add: Fe,
          filter: Ee,
          filterFrom: Be,
          filterTo: fe
        }))
      }
      map(ee) {
        if (ee.empty || this.iK) return this;
        let Me = [],
          Pe = [],
          Be = -1;
        for (let Ee = 0; Ee < this.chunk.length; Ee++) {
          let fe = this.chunkPos[Ee],
            Ne = this.chunk[Ee],
            Qe = ee.touchesRange(fe, fe + Ne.length);
          if (!1 === Qe) Be = Math.max(Be, Ne.RFe), Me.push(Ne), Pe.push(ee.mapPos(fe));
          else if (!0 === Qe) {
            let {
              mapped: Ee,
              pos: Qe
            } = Ne.map(fe, ee);
            Ee && (Be = Math.max(Be, Ee.RFe), Me.push(Ee), Pe.push(Qe))
          }
        }
        let fe = this.nextLayer.map(ee);
        return 0 == Me.length ? fe : new YM(Pe, Me, fe || YM.empty, Be)
      }
      between(ee, Me, Pe) {
        if (!this.iK) {
          for (let Be = 0; Be < this.chunk.length; Be++) {
            let fe = this.chunkPos[Be],
              Ee = this.chunk[Be];
            if (Me >= fe && ee <= fe + Ee.length && !1 === Ee.between(fe, ee - fe, Me - fe, Pe)) return
          }
          this.nextLayer.between(ee, Me, Pe)
        }
      }
      iter() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return qM.from([this]).goto(ee)
      }
      get iK() {
        return this.nextLayer == this
      }
      static iter(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return qM.from(ee).goto(Me)
      }
      static compare(ee, Me, Pe, Be) {
        let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          Ee = ee.filter((ee => ee.RFe > 0 || !ee.iK && ee.RFe >= fe)),
          Ne = Me.filter((ee => ee.RFe > 0 || !ee.iK && ee.RFe >= fe)),
          Qe = xM(Ee, Ne, Pe),
          Fe = new pM(Ee, Qe, fe),
          ge = new pM(Ne, Qe, fe);
        Pe.iterGaps(((ee, Me, Pe) => cM(Fe, ee, ge, Me, Pe, Be))), Pe.empty && 0 == Pe.length && cM(Fe, 0, ge, 0, 0, Be)
      }
      static eq(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Be = arguments.length > 3 ? arguments[3] : void 0;
        null == Be && (Be = 999999999);
        let fe = ee.filter((ee => !ee.iK && Me.indexOf(ee) < 0)),
          Ee = Me.filter((Me => !Me.iK && ee.indexOf(Me) < 0));
        if (fe.length != Ee.length) return !1;
        if (!fe.length) return !0;
        let Ne = xM(fe, Ee),
          Qe = new pM(fe, Ne, 0).goto(Pe),
          Fe = new pM(Ee, Ne, 0).goto(Pe);
        for (;;) {
          if (Qe.to != Fe.to || !jM(Qe.active, Fe.active) || Qe.point && (!Fe.point || !yM(Qe.point, Fe.point))) return !1;
          if (Qe.to > Be) return !0;
          Qe.next(), Fe.next()
        }
      }
      static spans(ee, Me, Pe, Be) {
        let fe = new pM(ee, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(Me),
          Ee = Me,
          Ne = fe.openStart;
        for (;;) {
          let ee = Math.min(fe.to, Pe);
          if (fe.point) {
            let Pe = fe.activeForPoint(fe.to),
              Qe = fe.pointFrom < Me ? Pe.length + 1 : fe.point.startSide < 0 ? Pe.length : Math.min(Pe.length, Ne);
            Be.point(Ee, ee, fe.point, Pe, Qe, fe.pointRank), Ne = Math.min(fe.openEnd(ee), Pe.length)
          } else ee > Ee && (Be.span(Ee, ee, fe.active, Ne), Ne = fe.openEnd(ee));
          if (fe.to > Pe) return Ne + (fe.point && fe.to > Pe ? 1 : 0);
          Ee = fe.to, fe.next()
        }
      }
      static of (ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Pe = new TM;
        for (let Be of ee instanceof LM ? [ee] : Me ? function(ee) {
            if (ee.length > 1)
              for (let Me = ee[0], Pe = 1; Pe < ee.length; Pe++) {
                let Be = ee[Pe];
                if (CM(Me, Be) > 0) return ee.slice().sort(CM);
                Me = Be
              }
            return ee
          }(ee) : ee) Pe.add(Be.from, Be.to, Be.value);
        return Pe.finish()
      }
      static join(ee) {
        if (!ee.length) return YM.empty;
        let Me = ee[ee.length - 1];
        for (let Pe = ee.length - 2; Pe >= 0; Pe--)
          for (let Be = ee[Pe]; Be != YM.empty; Be = Be.nextLayer) Me = new YM(Be.chunkPos, Be.chunk, Me, Math.max(Be.RFe, Me.RFe));
        return Me
      }
    }
    YM.empty = new YM([], [], null, -1), YM.empty.nextLayer = YM.empty;
    class TM {
      finishChunk(ee) {
        this.chunks.push(new WM(this.from, this.to, this.value, this.RFe)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.RFe), this.RFe = -1, ee && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.RFe = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(ee, Me, Pe) {
        this.addInner(ee, Me, Pe) || (this.nextLayer || (this.nextLayer = new TM)).add(ee, Me, Pe)
      }
      addInner(ee, Me, Pe) {
        let Be = ee - this.lastTo || Pe.startSide - this.last.endSide;
        if (Be <= 0 && (ee - this.lastFrom || Pe.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(Be < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = ee), this.from.push(ee - this.chunkStart), this.to.push(Me - this.chunkStart), this.last = Pe, this.lastFrom = ee, this.lastTo = Me, this.value.push(Pe), Pe.point && (this.RFe = Math.max(this.RFe, Me - ee)), !0)
      }
      addChunk(ee, Me) {
        if ((ee - this.lastTo || Me.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, Me.RFe), this.chunks.push(Me), this.chunkPos.push(ee);
        let Pe = Me.value.length - 1;
        return this.last = Me.value[Pe], this.lastFrom = Me.from[Pe] + ee, this.lastTo = Me.to[Pe] + ee, !0
      }
      finish() {
        return this.finishInner(YM.empty)
      }
      finishInner(ee) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return ee;
        let Me = YM.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(ee) : ee, this.setMaxPoint);
        return this.from = null, Me
      }
    }

    function xM(ee, Me, Pe) {
      let Be = new Map;
      for (let Ee of ee)
        for (let ee = 0; ee < Ee.chunk.length; ee++) Ee.chunk[ee].RFe <= 0 && Be.set(Ee.chunk[ee], Ee.chunkPos[ee]);
      let fe = new Set;
      for (let Ee of Me)
        for (let ee = 0; ee < Ee.chunk.length; ee++) {
          let Me = Be.get(Ee.chunk[ee]);
          null == Me || (Pe ? Pe.mapPos(Me) : Me) != Ee.chunkPos[ee] || (null === Pe || void 0 === Pe ? void 0 : Pe.touchesRange(Me, Me + Ee.chunk[ee].length)) || fe.add(Ee.chunk[ee])
        }
      return fe
    }
    class HM {
      constructor(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = ee, this.skip = Me, this.uFe = Pe, this.rank = Be
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(ee, Me, !1), this
      }
      gotoInner(ee, Me, Pe) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let Me = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(Me) || this.layer.chunkEnd(this.chunkIndex) < ee || Me.RFe < this.uFe)) break;
          this.chunkIndex++, Pe = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let Be = this.layer.chunk[this.chunkIndex].findIndex(ee - this.layer.chunkPos[this.chunkIndex], Me, !0);
          (!Pe || this.rangeIndex < Be) && this.setRangeIndex(Be)
        }
        this.next()
      }
      forward(ee, Me) {
        (this.to - ee || this.endSide - Me) < 0 && this.gotoInner(ee, Me, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let ee = this.layer.chunkPos[this.chunkIndex],
              Me = this.layer.chunk[this.chunkIndex],
              Pe = ee + Me.from[this.rangeIndex];
            if (this.from = Pe, this.to = ee + Me.to[this.rangeIndex], this.value = Me.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.uFe < 0 || this.value.point && this.to - this.from >= this.uFe) break
          }
        }
      }
      setRangeIndex(ee) {
        if (ee == this.layer.chunk[this.chunkIndex].value.length) {
          if (this.chunkIndex++, this.skip)
            for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
          this.rangeIndex = 0
        } else this.rangeIndex = ee
      }
      nextChunk() {
        this.chunkIndex++, this.rangeIndex = 0, this.next()
      }
      compare(ee) {
        return this.from - ee.from || this.startSide - ee.startSide || this.rank - ee.rank || this.to - ee.to || this.endSide - ee.endSide
      }
    }
    class qM {
      constructor(ee) {
        this.heap = ee
      }
      static from(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          Be = [];
        for (let fe = 0; fe < ee.length; fe++)
          for (let Ee = ee[fe]; !Ee.iK; Ee = Ee.nextLayer) Ee.RFe >= Pe && Be.push(new HM(Ee, Me, Pe, fe));
        return 1 == Be.length ? Be[0] : new qM(Be)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let Pe of this.heap) Pe.goto(ee, Me);
        for (let Pe = this.heap.length >> 1; Pe >= 0; Pe--) zM(this.heap, Pe);
        return this.next(), this
      }
      forward(ee, Me) {
        for (let Pe of this.heap) Pe.forward(ee, Me);
        for (let Pe = this.heap.length >> 1; Pe >= 0; Pe--) zM(this.heap, Pe);
        (this.to - ee || this.value.endSide - Me) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let ee = this.heap[0];
          this.from = ee.from, this.to = ee.to, this.value = ee.value, this.rank = ee.rank, ee.value && ee.next(), zM(this.heap, 0)
        }
      }
    }

    function zM(ee, Me) {
      for (let Pe = ee[Me];;) {
        let Be = 1 + (Me << 1);
        if (Be >= ee.length) break;
        let fe = ee[Be];
        if (Be + 1 < ee.length && fe.compare(ee[Be + 1]) >= 0 && (fe = ee[Be + 1], Be++), Pe.compare(fe) < 0) break;
        ee[Be] = Pe, ee[Me] = fe, Me = Be
      }
    }
    class pM {
      constructor(ee, Me, Pe) {
        this.uFe = Pe, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = qM.from(ee, Me, Pe)
      }
      goto(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(ee, Me), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = ee, this.endSide = Me, this.openStart = -1, this.next(), this
      }
      forward(ee, Me) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - ee || this.active[this.minActive].endSide - Me) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(ee, Me)
      }
      removeActive(ee) {
        sM(this.active, ee), sM(this.activeTo, ee), sM(this.activeRank, ee), this.minActive = tM(this.active, this.activeTo)
      }
      addActive(ee) {
        let Me = 0,
          {
            value: Pe,
            to: Be,
            rank: fe
          } = this.cursor;
        for (; Me < this.activeRank.length && (fe - this.activeRank[Me] || Be - this.activeTo[Me]) > 0;) Me++;
        hM(this.active, Me, Pe), hM(this.activeTo, Me, Be), hM(this.activeRank, Me, fe), ee && hM(ee, Me, this.cursor.from), this.minActive = tM(this.active, this.activeTo)
      }
      next() {
        let ee = this.to,
          Me = this.point;
        this.point = null;
        let Pe = this.openStart < 0 ? [] : null;
        for (;;) {
          let Be = this.minActive;
          if (Be > -1 && (this.activeTo[Be] - this.cursor.from || this.active[Be].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[Be] > ee) {
              this.to = this.activeTo[Be], this.endSide = this.active[Be].endSide;
              break
            }
            this.removeActive(Be), Pe && sM(Pe, Be)
          } else {
            if (!this.cursor.value) {
              this.to = this.endSide = 1e9;
              break
            }
            if (this.cursor.from > ee) {
              this.to = this.cursor.from, this.endSide = this.cursor.startSide;
              break
            } {
              let ee = this.cursor.value;
              if (ee.point) {
                if (!(Me && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = ee, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = ee.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(Pe), this.cursor.next()
            }
          }
        }
        if (Pe) {
          this.openStart = 0;
          for (let Me = Pe.length - 1; Me >= 0 && Pe[Me] < ee; Me--) this.openStart++
        }
      }
      activeForPoint(ee) {
        if (!this.active.length) return this.active;
        let Me = [];
        for (let Pe = this.active.length - 1; Pe >= 0 && !(this.activeRank[Pe] < this.pointRank); Pe--)(this.activeTo[Pe] > ee || this.activeTo[Pe] == ee && this.active[Pe].endSide >= this.point.endSide) && Me.push(this.active[Pe]);
        return Me.reverse()
      }
      openEnd(ee) {
        let Me = 0;
        for (let Pe = this.activeTo.length - 1; Pe >= 0 && this.activeTo[Pe] > ee; Pe--) Me++;
        return Me
      }
    }

    function cM(ee, Me, Pe, Be, fe, Ee) {
      ee.goto(Me), Pe.goto(Be);
      let Ne = Be + fe,
        Qe = Be,
        Fe = Be - Me,
        ge = !!Ee.boundChange;
      for (let Ue = !1;;) {
        let Me = ee.to + Fe - Pe.to,
          Be = Me || ee.endSide - Pe.endSide,
          fe = Be < 0 ? ee.to + Fe : Pe.to,
          Ke = Math.min(fe, Ne);
        if (ee.point || Pe.point ? (ee.point && Pe.point && yM(ee.point, Pe.point) && jM(ee.activeForPoint(ee.to), Pe.activeForPoint(Pe.to)) || Ee.comparePoint(Qe, Ke, ee.point, Pe.point), Ue = !1) : (Ue && Ee.boundChange(Qe), Ke > Qe && !jM(ee.active, Pe.active) && Ee.compareRange(Qe, Ke, ee.active, Pe.active), ge && Ke < Ne && (Me || ee.openEnd(fe) != Pe.openEnd(fe)) && (Ue = !0)), fe > Ne) break;
        Qe = fe, Be <= 0 && ee.next(), Be >= 0 && Pe.next()
      }
    }

    function jM(ee, Me) {
      if (ee.length != Me.length) return !1;
      for (let Pe = 0; Pe < ee.length; Pe++)
        if (ee[Pe] != Me[Pe] && !yM(ee[Pe], Me[Pe])) return !1;
      return !0
    }

    function sM(ee, Me) {
      for (let Pe = Me, Be = ee.length - 1; Pe < Be; Pe++) ee[Pe] = ee[Pe + 1];
      ee.pop()
    }

    function hM(ee, Me, Pe) {
      for (let Be = ee.length - 1; Be >= Me; Be--) ee[Be + 1] = ee[Be];
      ee[Me] = Pe
    }

    function tM(ee, Me) {
      let Pe = -1,
        Be = 1e9;
      for (let fe = 0; fe < Me.length; fe++)(Me[fe] - Be || ee[fe].endSide - ee[Pe].endSide) < 0 && (Pe = fe, Be = Me[fe]);
      return Pe
    }

    function eP(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ee.length,
        Be = 0;
      for (let fe = 0; fe < Pe && fe < ee.length;) 9 == ee.charCodeAt(fe) ? (Be += Me - Be % Me, fe++) : (Be++, fe = ve(ee, fe));
      return Be
    }

    function MP(ee, Me, Pe, Be) {
      for (let fe = 0, Ee = 0;;) {
        if (Ee >= Me) return fe;
        if (fe == ee.length) break;
        Ee += 9 == ee.charCodeAt(fe) ? Pe - Ee % Pe : 1, fe = ve(ee, fe)
      }
      return !0 === Be ? -1 : ee.length
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);