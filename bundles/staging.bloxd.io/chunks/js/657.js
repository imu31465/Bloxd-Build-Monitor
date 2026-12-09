export const id = 657;
export const ids = [657];
export const modules = {
  56957: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => mQ,
      i: () => Te,
      ChangeSet: () => Ue,
      j: () => zQ,
      m: () => se,
      q: () => qQ,
      u: () => ke,
      v: () => Le,
      y: () => MQ,
      D: () => sQ,
      B: () => bQ,
      G: () => WQ,
      K: () => vQ,
      L: () => Ze,
      M: () => fe,
      O: () => SQ,
      R: () => ge,
      V: () => Be,
      X: () => JQ,
      Z: () => ej,
      _: () => Fe,
      cb: () => Qj,
      db: () => te
    });
    let le = [],
      Me = [];

    function ae(ee) {
      if (ee < 768) return !1;
      for (let Qe = 0, je = le.length;;) {
        let ae = Qe + je >> 1;
        if (ee < le[ae]) je = ae;
        else {
          if (!(ee >= Me[ae])) return !0;
          Qe = ae + 1
        }
        if (Qe == je) return !1
      }
    }

    function Re(ee) {
      return ee >= 127462 && ee <= 127487
    }(() => {
      let ee = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((ee => ee ? parseInt(ee, 36) : 1));
      for (let Qe = 0, je = 0; Qe < ee.length; Qe++)(Qe % 2 ? Me : le).push(je += ee[Qe])
    })();
    const ne = 8205;

    function Ye(ee, Qe) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? re : oe)(ee, Qe, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function re(ee, Qe, je) {
      if (Qe == ee.length) return Qe;
      Qe && ie(ee.charCodeAt(Qe)) && Ae(ee.charCodeAt(Qe - 1)) && Qe--;
      let le = Ke(ee, Qe);
      for (Qe += we(le); Qe < ee.length;) {
        let Me = Ke(ee, Qe);
        if (le == ne || Me == ne || je && ae(Me)) Qe += we(Me), le = Me;
        else {
          if (!Re(Me)) break;
          {
            let je = 0,
              le = Qe - 2;
            for (; le >= 0 && Re(Ke(ee, le));) je++, le -= 2;
            if (je % 2 == 0) break;
            Qe += 2
          }
        }
      }
      return Qe
    }

    function oe(ee, Qe, je) {
      for (; Qe > 0;) {
        let le = re(ee, Qe - 2, je);
        if (le < Qe) return le;
        Qe--
      }
      return 0
    }

    function Ke(ee, Qe) {
      let je = ee.charCodeAt(Qe);
      if (!Ae(je) || Qe + 1 == ee.length) return je;
      let le = ee.charCodeAt(Qe + 1);
      return ie(le) ? le - 56320 + (je - 55296 << 10) + 65536 : je
    }

    function ie(ee) {
      return ee >= 56320 && ee < 57344
    }

    function Ae(ee) {
      return ee >= 55296 && ee < 56320
    }

    function we(ee) {
      return ee < 65536 ? 1 : 2
    }
    class fe {
      lineAt(ee) {
        if (ee < 0 || ee > this.length) throw new RangeError(`Invalid position ${ee} in document of length ${this.length}`);
        return this.lineInner(ee, !1, 1, 0)
      }
      line(ee) {
        if (ee < 1 || ee > this.lines) throw new RangeError(`Invalid line number ${ee} in ${this.lines}-line document`);
        return this.lineInner(ee, !0, 1, 0)
      }
      replace(ee, Qe, je) {
        [ee, Qe] = Ge(this, ee, Qe);
        let le = [];
        return this.decompose(0, ee, le, 2), je.length && je.decompose(0, je.length, le, 3), this.decompose(Qe, this.length, le, 1), Pe.from(le, this.length - (Qe - ee) + je.length)
      }
      append(ee) {
        return this.replace(this.length, this.length, ee)
      }
      slice(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [ee, Qe] = Ge(this, ee, Qe);
        let je = [];
        return this.decompose(ee, Qe, je, 0), Pe.from(je, Qe - ee)
      }
      eq(ee) {
        if (ee == this) return !0;
        if (ee.length != this.length || ee.lines != this.lines) return !1;
        let Qe = this.scanIdentical(ee, 1),
          je = this.length - this.scanIdentical(ee, -1),
          le = new ce(this),
          Me = new ce(ee);
        for (let ae = Qe, Re = Qe;;) {
          if (le.next(ae), Me.next(ae), ae = 0, le.lineBreak != Me.lineBreak || le.done != Me.done || le.value != Me.value) return !1;
          if (Re += le.value.length, le.done || Re >= je) return !0
        }
      }
      iter() {
        return new ce(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new ve(this, ee, Qe)
      }
      iterLines(ee, Qe) {
        let je;
        if (null == ee) je = this.iter();
        else {
          null == Qe && (Qe = this.lines + 1);
          let le = this.line(ee).from;
          je = this.iterRange(le, Math.max(le, Qe == this.lines + 1 ? this.length : Qe <= 1 ? 0 : this.line(Qe - 1).to))
        }
        return new Se(je)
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
        return 1 != ee.length || ee[0] ? ee.length <= 32 ? new Ne(ee) : Pe.from(Ne.split(ee, [])) : fe.empty
      }
    }
    class Ne extends fe {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(ee) {
          let Qe = -1;
          for (let je of ee) Qe += je.length + 1;
          return Qe
        }(ee);
        super(), this.text = ee, this.length = Qe
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(ee, Qe, je, le) {
        for (let Me = 0;; Me++) {
          let ae = this.text[Me],
            Re = le + ae.length;
          if ((Qe ? je : Re) >= ee) return new he(le, Re, je, ae);
          le = Re + 1, je++
        }
      }
      decompose(ee, Qe, je, le) {
        let Me = ee <= 0 && Qe >= this.length ? this : new Ne(pe(this.text, ee, Qe), Math.min(Qe, this.length) - Math.max(0, ee));
        if (1 & le) {
          let ee = je.pop(),
            Qe = me(Me.text, ee.text.slice(), 0, Me.length);
          if (Qe.length <= 32) je.push(new Ne(Qe, ee.length + Me.length));
          else {
            let ee = Qe.length >> 1;
            je.push(new Ne(Qe.slice(0, ee)), new Ne(Qe.slice(ee)))
          }
        } else je.push(Me)
      }
      replace(ee, Qe, je) {
        if (!(je instanceof Ne)) return super.replace(ee, Qe, je);
        [ee, Qe] = Ge(this, ee, Qe);
        let le = me(this.text, me(je.text, pe(this.text, 0, ee)), Qe),
          Me = this.length + je.length - (Qe - ee);
        return le.length <= 32 ? new Ne(le, Me) : Pe.from(Ne.split(le, []), Me)
      }
      sliceString(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [ee, Qe] = Ge(this, ee, Qe);
        let le = "";
        for (let Me = 0, ae = 0; Me <= Qe && ae < this.text.length; ae++) {
          let Re = this.text[ae],
            ne = Me + Re.length;
          Me > ee && ae && (le += je), ee < ne && Qe > Me && (le += Re.slice(Math.max(0, ee - Me), Qe - Me)), Me = ne + 1
        }
        return le
      }
      flatten(ee) {
        for (let Qe of this.text) ee.push(Qe)
      }
      scanIdentical() {
        return 0
      }
      static split(ee, Qe) {
        let je = [],
          le = -1;
        for (let Me of ee) je.push(Me), le += Me.length + 1, 32 == je.length && (Qe.push(new Ne(je, le)), je = [], le = -1);
        return le > -1 && Qe.push(new Ne(je, le)), Qe
      }
    }
    class Pe extends fe {
      constructor(ee, Qe) {
        super(), this.children = ee, this.length = Qe, this.lines = 0;
        for (let je of ee) this.lines += je.lines
      }
      lineInner(ee, Qe, je, le) {
        for (let Me = 0;; Me++) {
          let ae = this.children[Me],
            Re = le + ae.length,
            ne = je + ae.lines - 1;
          if ((Qe ? ne : Re) >= ee) return ae.lineInner(ee, Qe, je, le);
          le = Re + 1, je = ne + 1
        }
      }
      decompose(ee, Qe, je, le) {
        for (let Me = 0, ae = 0; ae <= Qe && Me < this.children.length; Me++) {
          let Re = this.children[Me],
            ne = ae + Re.length;
          if (ee <= ne && Qe >= ae) {
            let Me = le & ((ae <= ee ? 1 : 0) | (ne >= Qe ? 2 : 0));
            ae >= ee && ne <= Qe && !Me ? je.push(Re) : Re.decompose(ee - ae, Qe - ae, je, Me)
          }
          ae = ne + 1
        }
      }
      replace(ee, Qe, je) {
        if ([ee, Qe] = Ge(this, ee, Qe), je.lines < this.lines)
          for (let le = 0, Me = 0; le < this.children.length; le++) {
            let ae = this.children[le],
              Re = Me + ae.length;
            if (ee >= Me && Qe <= Re) {
              let ne = ae.replace(ee - Me, Qe - Me, je),
                Ye = this.lines - ae.lines + ne.lines;
              if (ne.lines < Ye >> 4 && ne.lines > Ye >> 6) {
                let Me = this.children.slice();
                return Me[le] = ne, new Pe(Me, this.length - (Qe - ee) + je.length)
              }
              return super.replace(Me, Re, ne)
            }
            Me = Re + 1
          }
        return super.replace(ee, Qe, je)
      }
      sliceString(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [ee, Qe] = Ge(this, ee, Qe);
        let le = "";
        for (let Me = 0, ae = 0; Me < this.children.length && ae <= Qe; Me++) {
          let Re = this.children[Me],
            ne = ae + Re.length;
          ae > ee && Me && (le += je), ee < ne && Qe > ae && (le += Re.sliceString(ee - ae, Qe - ae, je)), ae = ne + 1
        }
        return le
      }
      flatten(ee) {
        for (let Qe of this.children) Qe.flatten(ee)
      }
      scanIdentical(ee, Qe) {
        if (!(ee instanceof Pe)) return 0;
        let je = 0,
          [le, Me, ae, Re] = Qe > 0 ? [0, 0, this.children.length, ee.children.length] : [this.children.length - 1, ee.children.length - 1, -1, -1];
        for (;; le += Qe, Me += Qe) {
          if (le == ae || Me == Re) return je;
          let ne = this.children[le],
            Ye = ee.children[Me];
          if (ne != Ye) return je + ne.scanIdentical(Ye, Qe);
          je += ne.length + 1
        }
      }
      static from(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee.reduce(((ee, Qe) => ee + Qe.length + 1), -1),
          je = 0;
        for (let ie of ee) je += ie.lines;
        if (je < 32) {
          let je = [];
          for (let Qe of ee) Qe.flatten(je);
          return new Ne(je, Qe)
        }
        let le = Math.max(32, je >> 5),
          Me = le << 1,
          ae = le >> 1,
          Re = [],
          ne = 0,
          Ye = -1,
          re = [];

        function oe(ee) {
          let Qe;
          if (ee.lines > Me && ee instanceof Pe)
            for (let je of ee.children) oe(je);
          else ee.lines > ae && (ne > ae || !ne) ? (Ke(), Re.push(ee)) : ee instanceof Ne && ne && (Qe = re[re.length - 1]) instanceof Ne && ee.lines + Qe.lines <= 32 ? (ne += ee.lines, Ye += ee.length + 1, re[re.length - 1] = new Ne(Qe.text.concat(ee.text), Qe.length + 1 + ee.length)) : (ne + ee.lines > le && Ke(), ne += ee.lines, Ye += ee.length + 1, re.push(ee))
        }

        function Ke() {
          0 != ne && (Re.push(1 == re.length ? re[0] : Pe.from(re, Ye)), Ye = -1, ne = re.length = 0)
        }
        for (let ie of ee) oe(ie);
        return Ke(), 1 == Re.length ? Re[0] : new Pe(Re, Qe)
      }
    }

    function me(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let Me = 0, ae = 0, Re = !0; ae < ee.length && Me <= le; ae++) {
        let ne = ee[ae],
          Ye = Me + ne.length;
        Ye >= je && (Ye > le && (ne = ne.slice(0, le - Me)), Me < je && (ne = ne.slice(je - Me)), Re ? (Qe[Qe.length - 1] += ne, Re = !1) : Qe.push(ne)), Me = Ye + 1
      }
      return Qe
    }

    function pe(ee, Qe, je) {
      return me(ee, [""], Qe, je)
    }
    fe.empty = new Ne([""], 0);
    class ce {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = Qe, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [ee], this.offsets = [Qe > 0 ? 1 : (ee instanceof Ne ? ee.text.length : ee.children.length) << 1]
      }
      nextInner(ee, Qe) {
        for (this.done = this.lineBreak = !1;;) {
          let je = this.nodes.length - 1,
            le = this.nodes[je],
            Me = this.offsets[je],
            ae = Me >> 1,
            Re = le instanceof Ne ? le.text.length : le.children.length;
          if (ae == (Qe > 0 ? Re : 0)) {
            if (0 == je) return this.done = !0, this.value = "", this;
            Qe > 0 && this.offsets[je - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & Me) == (Qe > 0 ? 0 : 1)) {
            if (this.offsets[je] += Qe, 0 == ee) return this.lineBreak = !0, this.value = "\n", this;
            ee--
          } else if (le instanceof Ne) {
            let Me = le.text[ae + (Qe < 0 ? -1 : 0)];
            if (this.offsets[je] += Qe, Me.length > Math.max(0, ee)) return this.value = 0 == ee ? Me : Qe > 0 ? Me.slice(ee) : Me.slice(0, Me.length - ee), this;
            ee -= Me.length
          } else {
            let Me = le.children[ae + (Qe < 0 ? -1 : 0)];
            ee > Me.length ? (ee -= Me.length, this.offsets[je] += Qe) : (Qe < 0 && this.offsets[je]--, this.nodes.push(Me), this.offsets.push(Qe > 0 ? 1 : (Me instanceof Ne ? Me.text.length : Me.children.length) << 1))
          }
        }
      }
      next() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return ee < 0 && (this.nextInner(-ee, -this.dir), ee = this.value.length), this.nextInner(ee, this.dir)
      }
    }
    class ve {
      constructor(ee, Qe, je) {
        this.value = "", this.done = !1, this.cursor = new ce(ee, Qe > je ? -1 : 1), this.pos = Qe > je ? ee.length : 0, this.from = Math.min(Qe, je), this.to = Math.max(Qe, je)
      }
      nextInner(ee, Qe) {
        if (Qe < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        ee += Math.max(0, Qe < 0 ? this.pos - this.to : this.from - this.pos);
        let je = Qe < 0 ? this.pos - this.from : this.to - this.pos;
        ee > je && (ee = je), je -= ee;
        let {
          value: le
        } = this.cursor.next(ee);
        return this.pos += (le.length + ee) * Qe, this.value = le.length <= je ? le : Qe < 0 ? le.slice(le.length - je) : le.slice(0, je), this.done = !this.value, this
      }
      next() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return ee < 0 ? ee = Math.max(ee, this.from - this.pos) : ee > 0 && (ee = Math.min(ee, this.to - this.pos)), this.nextInner(ee, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class Se {
      constructor(ee) {
        this.inner = ee, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: Qe,
            lineBreak: je,
            value: le
          } = this.inner.next(ee);
        return Qe && this.afterBreak ? (this.value = "", this.afterBreak = !1) : Qe ? (this.done = !0, this.value = "") : je ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = le, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (fe.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, ce.prototype[Symbol.iterator] = ve.prototype[Symbol.iterator] = Se.prototype[Symbol.iterator] = function() {
      return this
    });
    class he {
      constructor(ee, Qe, je, le) {
        this.from = ee, this.to = Qe, this.number = je, this.text = le
      }
      get length() {
        return this.to - this.from
      }
    }

    function Ge(ee, Qe, je) {
      return [Qe = Math.max(0, Math.min(ee.length, Qe)), Math.max(Qe, Math.min(ee.length, je))]
    }

    function Fe(ee, Qe) {
      return Ye(ee, Qe, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function ge(ee, Qe) {
      let je = ee.charCodeAt(Qe);
      if (!((le = je) >= 55296 && le < 56320) || Qe + 1 == ee.length) return je;
      var le;
      let Me = ee.charCodeAt(Qe + 1);
      return function(ee) {
        return ee >= 56320 && ee < 57344
      }(Me) ? Me - 56320 + (je - 55296 << 10) + 65536 : je
    }

    function te(ee) {
      return ee <= 65535 ? String.fromCharCode(ee) : (ee -= 65536, String.fromCharCode(55296 + (ee >> 10), 56320 + (1023 & ee)))
    }

    function Be(ee) {
      return ee < 65536 ? 1 : 2
    }
    const ze = /\r\n?|\n/;
    var Le = function(ee) {
      return ee[ee.Simple = 0] = "Simple", ee[ee.TrackDel = 1] = "TrackDel", ee[ee.TrackBefore = 2] = "TrackBefore", ee[ee.TrackAfter = 3] = "TrackAfter", ee
    }(Le || (Le = {}));
    class Te {
      constructor(ee) {
        this.sections = ee
      }
      get length() {
        let ee = 0;
        for (let Qe = 0; Qe < this.sections.length; Qe += 2) ee += this.sections[Qe];
        return ee
      }
      get newLength() {
        let ee = 0;
        for (let Qe = 0; Qe < this.sections.length; Qe += 2) {
          let je = this.sections[Qe + 1];
          ee += je < 0 ? this.sections[Qe] : je
        }
        return ee
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(ee) {
        for (let Qe = 0, je = 0, le = 0; Qe < this.sections.length;) {
          let Me = this.sections[Qe++],
            ae = this.sections[Qe++];
          ae < 0 ? (ee(je, le, Me), le += Me) : le += ae, je += Me
        }
      }
      iterChangedRanges(ee) {
        We(this, ee, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let ee = [];
        for (let Qe = 0; Qe < this.sections.length;) {
          let je = this.sections[Qe++],
            le = this.sections[Qe++];
          le < 0 ? ee.push(je, le) : ee.push(le, je)
        }
        return new Te(ee)
      }
      composeDesc(ee) {
        return this.empty ? ee : ee.empty ? this : ye(this, ee)
      }
      mapDesc(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return ee.empty ? this : Ce(this, ee, Qe)
      }
      mapPos(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Le.Simple,
          le = 0,
          Me = 0;
        for (let ae = 0; ae < this.sections.length;) {
          let Re = this.sections[ae++],
            ne = this.sections[ae++],
            Ye = le + Re;
          if (ne < 0) {
            if (Ye > ee) return Me + (ee - le);
            Me += Re
          } else {
            if (je != Le.Simple && Ye >= ee && (je == Le.TrackDel && le < ee && Ye > ee || je == Le.TrackBefore && le < ee || je == Le.TrackAfter && Ye > ee)) return null;
            if (Ye > ee || Ye == ee && Qe < 0 && !Re) return ee == le || Qe < 0 ? Me : Me + ne;
            Me += ne
          }
          le = Ye
        }
        if (ee > le) throw new RangeError(`Position ${ee} is out of range for changeset of length ${le}`);
        return Me
      }
      touchesRange(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee;
        for (let je = 0, le = 0; je < this.sections.length && le <= Qe;) {
          let Me = le + this.sections[je++];
          if (this.sections[je++] >= 0 && le <= Qe && Me >= ee) return !(le < ee && Me > Qe) || "cover";
          le = Me
        }
        return !1
      }
      toString() {
        let ee = "";
        for (let Qe = 0; Qe < this.sections.length;) {
          let je = this.sections[Qe++],
            le = this.sections[Qe++];
          ee += (ee ? " " : "") + je + (le >= 0 ? ":" + le : "")
        }
        return ee
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(ee) {
        if (!Array.isArray(ee) || ee.length % 2 || ee.some((ee => "number" != typeof ee))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new Te(ee)
      }
      static create(ee) {
        return new Te(ee)
      }
    }
    class Ue extends Te {
      constructor(ee, Qe) {
        super(ee), this.inserted = Qe
      }
      apply(ee) {
        if (this.length != ee.length) throw new RangeError("Applying change set to a document with the wrong length");
        return We(this, ((Qe, je, le, Me, ae) => ee = ee.replace(le, le + (je - Qe), ae)), !1), ee
      }
      mapDesc(ee) {
        return Ce(this, ee, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(ee) {
        let Qe = this.sections.slice(),
          je = [];
        for (let le = 0, Me = 0; le < Qe.length; le += 2) {
          let ae = Qe[le],
            Re = Qe[le + 1];
          if (Re >= 0) {
            Qe[le] = Re, Qe[le + 1] = ae;
            let ne = le >> 1;
            for (; je.length < ne;) je.push(fe.empty);
            je.push(ae ? ee.slice(Me, Me + ae) : fe.empty)
          }
          Me += ae
        }
        return new Ue(Qe, je)
      }
      compose(ee) {
        return this.empty ? ee : ee.empty ? this : ye(this, ee, !0)
      }
      map(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return ee.empty ? this : Ce(this, ee, Qe, !0)
      }
      iterChanges(ee) {
        We(this, ee, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return Te.create(this.sections)
      }
      filter(ee) {
        let Qe = [],
          je = [],
          le = [],
          Me = new Ie(this);
        ee: for (let ae = 0, Re = 0;;) {
          let ne = ae == ee.length ? 1e9 : ee[ae++];
          for (; Re < ne || Re == ne && 0 == Me.len;) {
            if (Me.done) break ee;
            let ee = Math.min(Me.len, ne - Re);
            qe(le, ee, -1);
            let ae = -1 == Me.ins ? -1 : 0 == Me.off ? Me.ins : 0;
            qe(Qe, ee, ae), ae > 0 && Je(je, Qe, Me.text), Me.forward(ee), Re += ee
          }
          let Ye = ee[ae++];
          for (; Re < Ye;) {
            if (Me.done) break ee;
            let ee = Math.min(Me.len, Ye - Re);
            qe(Qe, ee, -1), qe(le, ee, -1 == Me.ins ? -1 : 0 == Me.off ? Me.ins : 0), Me.forward(ee), Re += ee
          }
        }
        return {
          changes: new Ue(Qe, je),
          filtered: Te.create(le)
        }
      }
      toJSON() {
        let ee = [];
        for (let Qe = 0; Qe < this.sections.length; Qe += 2) {
          let je = this.sections[Qe],
            le = this.sections[Qe + 1];
          le < 0 ? ee.push(je) : 0 == le ? ee.push([je]) : ee.push([je].concat(this.inserted[Qe >> 1].toJSON()))
        }
        return ee
      }
      static of (ee, Qe, je) {
        let le = [],
          Me = [],
          ae = 0,
          Re = null;

        function ne() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !le.length) return;
          ae < Qe && qe(le, Qe - ae, -1);
          let ee = new Ue(le, Me);
          Re = Re ? Re.compose(ee.map(Re)) : ee, le = [], Me = [], ae = 0
        }
        return function ee(Ye) {
          if (Array.isArray(Ye))
            for (let Qe of Ye) ee(Qe);
          else if (Ye instanceof Ue) {
            if (Ye.length != Qe) throw new RangeError(`Mismatched change set length (got ${Ye.length}, expected ${Qe})`);
            ne(), Re = Re ? Re.compose(Ye.map(Re)) : Ye
          } else {
            let {
              from: ee,
              to: Re = ee,
              insert: re
            } = Ye;
            if (ee > Re || ee < 0 || Re > Qe) throw new RangeError(`Invalid change range ${ee} to ${Re} (in doc of length ${Qe})`);
            let oe = re ? "string" == typeof re ? fe.of(re.split(je || ze)) : re : fe.empty,
              Ke = oe.length;
            if (ee == Re && 0 == Ke) return;
            ee < ae && ne(), ee > ae && qe(le, ee - ae, -1), qe(le, Re - ee, Ke), Je(Me, le, oe), ae = Re
          }
        }(ee), ne(!Re), Re
      }
      static empty(ee) {
        return new Ue(ee ? [ee, -1] : [], [])
      }
      static fromJSON(ee) {
        if (!Array.isArray(ee)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let Qe = [],
          je = [];
        for (let le = 0; le < ee.length; le++) {
          let Me = ee[le];
          if ("number" == typeof Me) Qe.push(Me, -1);
          else {
            if (!Array.isArray(Me) || "number" != typeof Me[0] || Me.some(((ee, Qe) => Qe && "string" != typeof ee))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == Me.length) Qe.push(Me[0], 0);
            else {
              for (; je.length < le;) je.push(fe.empty);
              je[le] = fe.of(Me.slice(1)), Qe.push(Me[0], je[le].length)
            }
          }
        }
        return new Ue(Qe, je)
      }
      static createSet(ee, Qe) {
        return new Ue(ee, Qe)
      }
    }

    function qe(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == Qe && je <= 0) return;
      let Me = ee.length - 2;
      Me >= 0 && je <= 0 && je == ee[Me + 1] ? ee[Me] += Qe : Me >= 0 && 0 == Qe && 0 == ee[Me] ? ee[Me + 1] += je : le ? (ee[Me] += Qe, ee[Me + 1] += je) : ee.push(Qe, je)
    }

    function Je(ee, Qe, je) {
      if (0 == je.length) return;
      let le = Qe.length - 2 >> 1;
      if (le < ee.length) ee[ee.length - 1] = ee[ee.length - 1].append(je);
      else {
        for (; ee.length < le;) ee.push(fe.empty);
        ee.push(je)
      }
    }

    function We(ee, Qe, je) {
      let le = ee.inserted;
      for (let Me = 0, ae = 0, Re = 0; Re < ee.sections.length;) {
        let ne = ee.sections[Re++],
          Ye = ee.sections[Re++];
        if (Ye < 0) Me += ne, ae += ne;
        else {
          let re = Me,
            oe = ae,
            Ke = fe.empty;
          for (; re += ne, oe += Ye, Ye && le && (Ke = Ke.append(le[Re - 2 >> 1])), !(je || Re == ee.sections.length || ee.sections[Re + 1] < 0);) ne = ee.sections[Re++], Ye = ee.sections[Re++];
          Qe(Me, re, ae, oe, Ke), Me = re, ae = oe
        }
      }
    }

    function Ce(ee, Qe, je) {
      let le = [],
        Me = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        ae = new Ie(ee),
        Re = new Ie(Qe),
        ne = 0;
      for (let Ye = -1;;) {
        if (++ne > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (ae.done && Re.len || Re.done && ae.len) throw new Error("Mismatched change set lengths");
        if (-1 == ae.ins && -1 == Re.ins) {
          let ee = Math.min(ae.len, Re.len);
          qe(le, ee, -1), ae.forward(ee), Re.forward(ee)
        } else if (Re.ins >= 0 && (ae.ins < 0 || Ye == ae.i || 0 == ae.off && (Re.len < ae.len || Re.len == ae.len && !je))) {
          let ee = Re.len;
          for (qe(le, Re.ins, -1); ee;) {
            if (++ne > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let Qe = Math.min(ae.len, ee);
            ae.ins >= 0 && Ye < ae.i && ae.len <= Qe && (qe(le, 0, ae.ins), Me && Je(Me, le, ae.text), Ye = ae.i), ae.forward(Qe), ee -= Qe
          }
          Re.next()
        } else {
          if (!(ae.ins >= 0)) {
            if (ae.done && Re.done) return Me ? Ue.createSet(le, Me) : Te.create(le);
            throw new Error("Mismatched change set lengths")
          } {
            let ee = 0,
              Qe = ae.len;
            for (; Qe;) {
              if (++ne > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == Re.ins) {
                let je = Math.min(Qe, Re.len);
                ee += je, Qe -= je, Re.forward(je)
              } else {
                if (!(0 == Re.ins && Re.len < Qe)) break;
                Qe -= Re.len, Re.next()
              }
            }
            qe(le, ee, Ye < ae.i ? ae.ins : 0), Me && Ye < ae.i && Je(Me, le, ae.text), Ye = ae.i, ae.forward(ae.len - Qe)
          }
        }
      }
    }

    function ye(ee, Qe) {
      let je = [],
        le = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        Me = new Ie(ee),
        ae = new Ie(Qe),
        Re = 0;
      for (let ne = !1;;) {
        if (++Re > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (Me.done && ae.done) return le ? Ue.createSet(je, le) : Te.create(je);
        if (0 == Me.ins) qe(je, Me.len, 0, ne), Me.next();
        else if (0 != ae.len || ae.done) {
          if (Me.done || ae.done) throw new Error("Mismatched change set lengths");
          {
            let ee = Math.min(Me.len2, ae.len),
              Qe = je.length;
            if (-1 == Me.ins) {
              let Qe = -1 == ae.ins ? -1 : ae.off ? 0 : ae.ins;
              qe(je, ee, Qe, ne), le && Qe && Je(le, je, ae.text)
            } else - 1 == ae.ins ? (qe(je, Me.off ? 0 : Me.len, ee, ne), le && Je(le, je, Me.textBit(ee))) : (qe(je, Me.off ? 0 : Me.len, ae.off ? 0 : ae.ins, ne), le && !ae.off && Je(le, je, ae.text));
            ne = (Me.ins > ee || ae.ins >= 0 && ae.len > ee) && (ne || je.length > Qe), Me.forward2(ee), ae.forward(ee)
          }
        } else qe(je, 0, ae.ins, ne), le && Je(le, je, ae.text), ae.next()
      }
    }
    class Ie {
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
        } = this.set, Qe = this.i - 2 >> 1;
        return Qe >= ee.length ? fe.empty : ee[Qe]
      }
      textBit(ee) {
        let {
          inserted: Qe
        } = this.set, je = this.i - 2 >> 1;
        return je >= Qe.length && !ee ? fe.empty : Qe[je].slice(this.off, null == ee ? void 0 : this.off + ee)
      }
      forward(ee) {
        ee == this.len ? this.next() : (this.len -= ee, this.off += ee)
      }
      forward2(ee) {
        -1 == this.ins ? this.forward(ee) : ee == this.ins ? this.next() : (this.ins -= ee, this.off += ee)
      }
    }
    class He {
      constructor(ee, Qe, je) {
        this.from = ee, this.to = Qe, this.flags = je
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
        let Qe, je, le = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? Qe = je = ee.mapPos(this.from, le) : (Qe = ee.mapPos(this.from, 1), je = ee.mapPos(this.to, -1)), Qe == this.from && je == this.to ? this : new He(Qe, je, this.flags)
      }
      extend(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee,
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (ee <= this.anchor && Qe >= this.anchor) return se.range(ee, Qe, void 0, void 0, je);
        let le = Math.abs(ee - this.anchor) > Math.abs(Qe - this.anchor) ? ee : Qe;
        return se.range(this.anchor, le, void 0, void 0, je)
      }
      eq(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == ee.anchor && this.head == ee.head && this.goalColumn == ee.goalColumn && (!Qe || !this.empty || this.assoc == ee.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(ee) {
        if (!ee || "number" != typeof ee.anchor || "number" != typeof ee.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return se.range(ee.anchor, ee.head)
      }
      static create(ee, Qe, je) {
        return new He(ee, Qe, je)
      }
    }
    class se {
      constructor(ee, Qe) {
        this.tN = ee, this.mainIndex = Qe
      }
      map(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return ee.empty ? this : se.create(this.tN.map((je => je.map(ee, Qe))), this.mainIndex)
      }
      eq(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.tN.length != ee.tN.length || this.mainIndex != ee.mainIndex) return !1;
        for (let je = 0; je < this.tN.length; je++)
          if (!this.tN[je].eq(ee.tN[je], Qe)) return !1;
        return !0
      }
      get main() {
        return this.tN[this.mainIndex]
      }
      asSingle() {
        return 1 == this.tN.length ? this : new se([this.main], 0)
      }
      addRange(ee) {
        let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return se.create([ee].concat(this.tN), Qe ? 0 : this.mainIndex + 1)
      }
      replaceRange(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          je = this.tN.slice();
        return je[Qe] = ee, se.create(je, this.mainIndex)
      }
      toJSON() {
        return {
          tN: this.tN.map((ee => ee.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(ee) {
        if (!ee || !Array.isArray(ee.tN) || "number" != typeof ee.main || ee.main >= ee.tN.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new se(ee.tN.map((ee => He.fromJSON(ee))), ee.main)
      }
      static single(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee;
        return new se([se.range(ee, Qe)], 0)
      }
      static create(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == ee.length) throw new RangeError("A selection needs at least one range");
        for (let je = 0, le = 0; le < ee.length; le++) {
          let Me = ee[le];
          if (Me.empty ? Me.from <= je : Me.from < je) return se.normalized(ee.slice(), Qe);
          je = Me.to
        }
        return new se(ee, Qe)
      }
      static cursor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          je = arguments.length > 2 ? arguments[2] : void 0,
          le = arguments.length > 3 ? arguments[3] : void 0;
        return He.create(ee, ee, (0 == Qe ? 0 : Qe < 0 ? 8 : 16) | (null == je ? 7 : Math.min(6, je)) | (null !== le && void 0 !== le ? le : 16777215) << 6)
      }
      static range(ee, Qe, je, le, Me) {
        let ae = (null !== je && void 0 !== je ? je : 16777215) << 6 | (null == le ? 7 : Math.min(6, le));
        return Me || ee == Qe || (Me = Qe < ee ? 1 : -1), Qe < ee ? He.create(Qe, ee, 48 | ae) : He.create(ee, Qe, (Me ? Me < 0 ? 8 : 16 : 0) | ae)
      }
      static normalized(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          je = ee[Qe];
        ee.sort(((ee, Qe) => ee.from - Qe.from)), Qe = ee.indexOf(je);
        for (let le = 1; le < ee.length; le++) {
          let je = ee[le],
            Me = ee[le - 1];
          if (je.empty ? je.from <= Me.to : je.from < Me.to) {
            let ae = Me.from,
              Re = Math.max(je.to, Me.to);
            le <= Qe && Qe--, ee.splice(--le, 2, je.anchor > je.head ? se.range(Re, ae) : se.range(ae, Re))
          }
        }
        return new se(ee, Qe)
      }
    }

    function be(ee, Qe) {
      for (let je of ee.tN)
        if (je.to > Qe) throw new RangeError("Selection points outside of document")
    }
    let de = 0;
    class ke {
      constructor(ee, Qe, je, le, Me) {
        this.combine = ee, this.compareInput = Qe, this.compare = je, this.isStatic = le, this.id = de++, this.default = ee([]), this.extensions = "function" == typeof Me ? Me(this) : Me
      }
      get reader() {
        return this
      }
      static define() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new ke(ee.combine || (ee => ee), ee.compareInput || ((ee, Qe) => ee === Qe), ee.compare || (ee.combine ? (ee, Qe) => ee === Qe : Oe), !!ee.static, ee.enables)
      }
      of(ee) {
        return new Xe([], this, 0, ee)
      }
      compute(ee, Qe) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new Xe(ee, this, 1, Qe)
      }
      computeN(ee, Qe) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new Xe(ee, this, 2, Qe)
      }
      from(ee, Qe) {
        return Qe || (Qe = ee => ee), this.compute([ee], (je => Qe(je.field(ee))))
      }
    }

    function Oe(ee, Qe) {
      return ee == Qe || ee.length == Qe.length && ee.every(((ee, je) => ee === Qe[je]))
    }
    class Xe {
      constructor(ee, Qe, je, le) {
        this.dependencies = ee, this.facet = Qe, this.type = je, this.value = le, this.id = de++
      }
      dynamicSlot(ee) {
        var Qe;
        let je = this.value,
          le = this.facet.compareInput,
          Me = this.id,
          ae = ee[Me] >> 1,
          Re = 2 == this.type,
          ne = !1,
          Ye = !1,
          re = [];
        for (let oe of this.dependencies) "doc" == oe ? ne = !0 : "selection" == oe ? Ye = !0 : 0 == (1 & (null !== (Qe = ee[oe.id]) && void 0 !== Qe ? Qe : 1)) && re.push(ee[oe.id]);
        return {
          create: ee => (ee.values[ae] = je(ee), 1),
          update(ee, Qe) {
            if (ne && Qe.docChanged || Ye && (Qe.docChanged || Qe.selection) || Ee(ee, re)) {
              let Qe = je(ee);
              if (Re ? !xe(Qe, ee.values[ae], le) : !le(Qe, ee.values[ae])) return ee.values[ae] = Qe, 1
            }
            return 0
          },
          reconfigure: (ee, Qe) => {
            let ne, Ye = Qe.config.address[Me];
            if (null != Ye) {
              let Me = oQ(Qe, Ye);
              if (this.dependencies.every((je => je instanceof ke ? Qe.facet(je) === ee.facet(je) : !(je instanceof Ze) || Qe.field(je, !1) == ee.field(je, !1))) || (Re ? xe(ne = je(ee), Me, le) : le(ne = je(ee), Me))) return ee.values[ae] = Me, 0
            } else ne = je(ee);
            return ee.values[ae] = ne, 1
          }
        }
      }
    }

    function xe(ee, Qe, je) {
      if (ee.length != Qe.length) return !1;
      for (let le = 0; le < ee.length; le++)
        if (!je(ee[le], Qe[le])) return !1;
      return !0
    }

    function Ee(ee, Qe) {
      let je = !1;
      for (let le of Qe) 1 & rQ(ee, le) && (je = !0);
      return je
    }

    function Ve(ee, Qe, je) {
      let le = je.map((Qe => ee[Qe.id])),
        Me = je.map((ee => ee.type)),
        ae = le.filter((ee => !(1 & ee))),
        Re = ee[Qe.id] >> 1;

      function ne(ee) {
        let je = [];
        for (let Qe = 0; Qe < le.length; Qe++) {
          let ae = oQ(ee, le[Qe]);
          if (2 == Me[Qe])
            for (let ee of ae) je.push(ee);
          else je.push(ae)
        }
        return Qe.combine(je)
      }
      return {
        create(ee) {
          for (let Qe of le) rQ(ee, Qe);
          return ee.values[Re] = ne(ee), 1
        },
        update(ee, je) {
          if (!Ee(ee, ae)) return 0;
          let le = ne(ee);
          return Qe.compare(le, ee.values[Re]) ? 0 : (ee.values[Re] = le, 1)
        },
        reconfigure(ee, Me) {
          let ae = Ee(ee, le),
            Ye = Me.config.facets[Qe.id],
            re = Me.facet(Qe);
          if (Ye && !ae && Oe(je, Ye)) return ee.values[Re] = re, 0;
          let oe = ne(ee);
          return Qe.compare(oe, re) ? (ee.values[Re] = re, 0) : (ee.values[Re] = oe, 1)
        }
      }
    }
    const ue = ke.define({
      static: !0
    });
    class Ze {
      constructor(ee, Qe, je, le, Me) {
        this.id = ee, this.createF = Qe, this.updateF = je, this.compareF = le, this.spec = Me, this.provides = void 0
      }
      static define(ee) {
        let Qe = new Ze(de++, ee.create, ee.update, ee.compare || ((ee, Qe) => ee === Qe), ee);
        return ee.provide && (Qe.provides = ee.provide(Qe)), Qe
      }
      create(ee) {
        let Qe = ee.facet(ue).find((ee => ee.field == this));
        return ((null === Qe || void 0 === Qe ? void 0 : Qe.create) || this.createF)(ee)
      }
      slot(ee) {
        let Qe = ee[this.id] >> 1;
        return {
          create: ee => (ee.values[Qe] = this.create(ee), 1),
          update: (ee, je) => {
            let le = ee.values[Qe],
              Me = this.updateF(le, je);
            return this.compareF(le, Me) ? 0 : (ee.values[Qe] = Me, 1)
          },
          reconfigure: (ee, je) => {
            let le, Me = ee.facet(ue),
              ae = je.facet(ue);
            return (le = Me.find((ee => ee.field == this))) && le != ae.find((ee => ee.field == this)) ? (ee.values[Qe] = le.create(ee), 1) : null != je.config.address[this.id] ? (ee.values[Qe] = je.field(this), 0) : (ee.values[Qe] = this.create(ee), 1)
          }
        }
      }
      init(ee) {
        return [this, ue.of({
          field: this,
          create: ee
        })]
      }
      get extension() {
        return this
      }
    }
    const De = 4,
      eQ = 3,
      QQ = 2,
      jQ = 1;

    function lQ(ee) {
      return Qe => new aQ(Qe, ee)
    }
    const MQ = {
      highest: lQ(0),
      high: lQ(jQ),
      default: lQ(QQ),
      low: lQ(eQ),
      lowest: lQ(De)
    };
    class aQ {
      constructor(ee, Qe) {
        this.inner = ee, this.prec = Qe
      }
    }
    class RQ {
      of(ee) {
        return new nQ(this, ee)
      }
      reconfigure(ee) {
        return RQ.reconfigure.of({
          compartment: this,
          extension: ee
        })
      }
      get(ee) {
        return ee.config.compartments.get(this)
      }
    }
    class nQ {
      constructor(ee, Qe) {
        this.compartment = ee, this.inner = Qe
      }
    }
    class YQ {
      constructor(ee, Qe, je, le, Me, ae) {
        for (this.base = ee, this.compartments = Qe, this.dynamicSlots = je, this.address = le, this.staticValues = Me, this.facets = ae, this.statusTemplate = []; this.statusTemplate.length < je.length;) this.statusTemplate.push(0)
      }
      staticFacet(ee) {
        let Qe = this.address[ee.id];
        return null == Qe ? ee.default : this.staticValues[Qe >> 1]
      }
      static resolve(ee, Qe, je) {
        let le = [],
          Me = Object.create(null),
          ae = new Map;
        for (let Ke of function(ee, Qe, je) {
            let le = [
                [],
                [],
                [],
                [],
                []
              ],
              Me = new Map;

            function ae(ee, Re) {
              let ne = Me.get(ee);
              if (null != ne) {
                if (ne <= Re) return;
                let Qe = le[ne].indexOf(ee);
                Qe > -1 && le[ne].splice(Qe, 1), ee instanceof nQ && je.delete(ee.compartment)
              }
              if (Me.set(ee, Re), Array.isArray(ee))
                for (let Qe of ee) ae(Qe, Re);
              else if (ee instanceof nQ) {
                if (je.has(ee.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let le = Qe.get(ee.compartment) || ee.inner;
                je.set(ee.compartment, le), ae(le, Re)
              } else if (ee instanceof aQ) ae(ee.inner, ee.prec);
              else if (ee instanceof Ze) le[Re].push(ee), ee.provides && ae(ee.provides, Re);
              else if (ee instanceof Xe) le[Re].push(ee), ee.facet.extensions && ae(ee.facet.extensions, QQ);
              else {
                let Qe = ee.extension;
                if (!Qe) throw new Error(`Unrecognized extension value in extension set (${ee}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                ae(Qe, Re)
              }
            }
            return ae(ee, QQ), le.reduce(((ee, Qe) => ee.concat(Qe)))
          }(ee, Qe, ae)) Ke instanceof Ze ? le.push(Ke) : (Me[Ke.facet.id] || (Me[Ke.facet.id] = [])).push(Ke);
        let Re = Object.create(null),
          ne = [],
          Ye = [];
        for (let Ke of le) Re[Ke.id] = Ye.length << 1, Ye.push((ee => Ke.slot(ee)));
        let re = null === je || void 0 === je ? void 0 : je.config.facets;
        for (let Ke in Me) {
          let ee = Me[Ke],
            Qe = ee[0].facet,
            le = re && re[Ke] || [];
          if (ee.every((ee => 0 == ee.type)))
            if (Re[Qe.id] = ne.length << 1 | 1, Oe(le, ee)) ne.push(je.facet(Qe));
            else {
              let le = Qe.combine(ee.map((ee => ee.value)));
              ne.push(je && Qe.compare(le, je.facet(Qe)) ? je.facet(Qe) : le)
            }
          else {
            for (let Qe of ee) 0 == Qe.type ? (Re[Qe.id] = ne.length << 1 | 1, ne.push(Qe.value)) : (Re[Qe.id] = Ye.length << 1, Ye.push((ee => Qe.dynamicSlot(ee))));
            Re[Qe.id] = Ye.length << 1, Ye.push((je => Ve(je, Qe, ee)))
          }
        }
        let oe = Ye.map((ee => ee(Re)));
        return new YQ(ee, ae, oe, Re, ne, Me)
      }
    }

    function rQ(ee, Qe) {
      if (1 & Qe) return 2;
      let je = Qe >> 1,
        le = ee.status[je];
      if (4 == le) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & le) return le;
      ee.status[je] = 4;
      let Me = ee.computeSlot(ee, ee.config.dynamicSlots[je]);
      return ee.status[je] = 2 | Me
    }

    function oQ(ee, Qe) {
      return 1 & Qe ? ee.config.staticValues[Qe >> 1] : ee.values[Qe >> 1]
    }
    const KQ = ke.define(),
      iQ = ke.define({
        combine: ee => ee.some((ee => ee)),
        static: !0
      }),
      AQ = ke.define({
        combine: ee => ee.length ? ee[0] : void 0,
        static: !0
      }),
      wQ = ke.define(),
      fQ = ke.define(),
      NQ = ke.define(),
      PQ = ke.define({
        combine: ee => !!ee.length && ee[0]
      });
    class mQ {
      constructor(ee, Qe) {
        this.type = ee, this.value = Qe
      }
      static define() {
        return new pQ
      }
    }
    class pQ {
      of(ee) {
        return new mQ(this, ee)
      }
    }
    class cQ {
      constructor(ee) {
        this.map = ee
      }
      of(ee) {
        return new vQ(this, ee)
      }
    }
    class vQ {
      constructor(ee, Qe) {
        this.type = ee, this.value = Qe
      }
      map(ee) {
        let Qe = this.type.map(this.value, ee);
        return void 0 === Qe ? void 0 : Qe == this.value ? this : new vQ(this.type, Qe)
      }
      is(ee) {
        return this.type == ee
      }
      static define() {
        return new cQ((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (ee => ee))
      }
      static mapEffects(ee, Qe) {
        if (!ee.length) return ee;
        let je = [];
        for (let le of ee) {
          let ee = le.map(Qe);
          ee && je.push(ee)
        }
        return je
      }
    }
    vQ.reconfigure = vQ.define(), vQ.appendConfig = vQ.define();
    class SQ {
      constructor(ee, Qe, je, le, Me, ae) {
        this.startState = ee, this.changes = Qe, this.selection = je, this.effects = le, this.annotations = Me, this.scrollIntoView = ae, this._doc = null, this._state = null, je && be(je, Qe.newLength), Me.some((ee => ee.type == SQ.time)) || (this.annotations = Me.concat(SQ.time.of(Date.now())))
      }
      static create(ee, Qe, je, le, Me, ae) {
        return new SQ(ee, Qe, je, le, Me, ae)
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
        for (let Qe of this.annotations)
          if (Qe.type == ee) return Qe.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(ee) {
        let Qe = this.annotation(SQ.userEvent);
        return !(!Qe || !(Qe == ee || Qe.length > ee.length && Qe.slice(0, ee.length) == ee && "." == Qe[ee.length]))
      }
    }

    function hQ(ee, Qe) {
      let je = [];
      for (let le = 0, Me = 0;;) {
        let ae, Re;
        if (le < ee.length && (Me == Qe.length || Qe[Me] >= ee[le])) ae = ee[le++], Re = ee[le++];
        else {
          if (!(Me < Qe.length)) return je;
          ae = Qe[Me++], Re = Qe[Me++]
        }!je.length || je[je.length - 1] < ae ? je.push(ae, Re) : je[je.length - 1] < Re && (je[je.length - 1] = Re)
      }
    }

    function GQ(ee, Qe, je) {
      var le;
      let Me, ae, Re;
      return je ? (Me = Qe.changes, ae = Ue.empty(Qe.changes.length), Re = ee.changes.compose(Qe.changes)) : (Me = Qe.changes.map(ee.changes), ae = ee.changes.mapDesc(Qe.changes, !0), Re = ee.changes.compose(Me)), {
        changes: Re,
        selection: Qe.selection ? Qe.selection.map(ae) : null === (le = ee.selection) || void 0 === le ? void 0 : le.map(Me),
        effects: vQ.mapEffects(ee.effects, Me).concat(vQ.mapEffects(Qe.effects, ae)),
        annotations: ee.annotations.length ? ee.annotations.concat(Qe.annotations) : Qe.annotations,
        scrollIntoView: ee.scrollIntoView || Qe.scrollIntoView
      }
    }

    function FQ(ee, Qe, je) {
      let le = Qe.selection,
        Me = BQ(Qe.annotations);
      return Qe.userEvent && (Me = Me.concat(SQ.userEvent.of(Qe.userEvent))), {
        changes: Qe.changes instanceof Ue ? Qe.changes : Ue.of(Qe.changes || [], je, ee.facet(AQ)),
        selection: le && (le instanceof se ? le : se.single(le.anchor, le.head)),
        effects: BQ(Qe.effects),
        annotations: Me,
        scrollIntoView: !!Qe.scrollIntoView
      }
    }

    function gQ(ee, Qe, je) {
      let le = FQ(ee, Qe.length ? Qe[0] : {}, ee.doc.length);
      Qe.length && !1 === Qe[0].filter && (je = !1);
      for (let ae = 1; ae < Qe.length; ae++) {
        !1 === Qe[ae].filter && (je = !1);
        let Me = !!Qe[ae].sequential;
        le = GQ(le, FQ(ee, Qe[ae], Me ? le.changes.newLength : ee.doc.length), Me)
      }
      let Me = SQ.create(ee, le.changes, le.selection, le.effects, le.annotations, le.scrollIntoView);
      return function(ee) {
        let Qe = ee.startState,
          je = Qe.facet(NQ),
          le = ee;
        for (let Me = je.length - 1; Me >= 0; Me--) {
          let ae = je[Me](ee);
          ae && Object.keys(ae).length && (le = GQ(le, FQ(Qe, ae, ee.changes.newLength), !0))
        }
        return le == ee ? ee : SQ.create(Qe, ee.changes, ee.selection, le.effects, le.annotations, le.scrollIntoView)
      }(je ? function(ee) {
        let Qe = ee.startState,
          je = !0;
        for (let Me of Qe.facet(wQ)) {
          let Qe = Me(ee);
          if (!1 === Qe) {
            je = !1;
            break
          }
          Array.isArray(Qe) && (je = !0 === je ? Qe : hQ(je, Qe))
        }
        if (!0 !== je) {
          let le, Me;
          if (!1 === je) Me = ee.changes.invertedDesc, le = Ue.empty(Qe.doc.length);
          else {
            let Qe = ee.changes.filter(je);
            le = Qe.changes, Me = Qe.filtered.mapDesc(Qe.changes).invertedDesc
          }
          ee = SQ.create(Qe, le, ee.selection && ee.selection.map(Me), vQ.mapEffects(ee.effects, Me), ee.annotations, ee.scrollIntoView)
        }
        let le = Qe.facet(fQ);
        for (let Me = le.length - 1; Me >= 0; Me--) {
          let je = le[Me](ee);
          ee = je instanceof SQ ? je : Array.isArray(je) && 1 == je.length && je[0] instanceof SQ ? je[0] : gQ(Qe, BQ(je), !1)
        }
        return ee
      }(Me) : Me)
    }
    SQ.time = mQ.define(), SQ.userEvent = mQ.define(), SQ.addToHistory = mQ.define(), SQ.remote = mQ.define();
    const tQ = [];

    function BQ(ee) {
      return null == ee ? tQ : Array.isArray(ee) ? ee : [ee]
    }
    var zQ = function(ee) {
      return ee[ee.Word = 0] = "Word", ee[ee.Space = 1] = "Space", ee[ee.Other = 2] = "Other", ee
    }(zQ || (zQ = {}));
    const LQ = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let TQ;
    try {
      TQ = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (jj) {}

    function UQ(ee) {
      return Qe => {
        if (!/\S/.test(Qe)) return zQ.Space;
        if (function(ee) {
            if (TQ) return TQ.test(ee);
            for (let Qe = 0; Qe < ee.length; Qe++) {
              let je = ee[Qe];
              if (/\w/.test(je) || je > "\x80" && (je.toUpperCase() != je.toLowerCase() || LQ.test(je))) return !0
            }
            return !1
          }(Qe)) return zQ.Word;
        for (let je = 0; je < ee.length; je++)
          if (Qe.indexOf(ee[je]) > -1) return zQ.Word;
        return zQ.Other
      }
    }
    class qQ {
      constructor(ee, Qe, je, le, Me, ae) {
        this.config = ee, this.doc = Qe, this.selection = je, this.values = le, this.status = ee.statusTemplate.slice(), this.computeSlot = Me, ae && (ae._state = this);
        for (let Re = 0; Re < this.config.dynamicSlots.length; Re++) rQ(this, Re << 1);
        this.computeSlot = null
      }
      field(ee) {
        let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          je = this.config.address[ee.id];
        if (null != je) return rQ(this, je), oQ(this, je);
        if (Qe) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
        return gQ(this, Qe, !0)
      }
      applyTransaction(ee) {
        let Qe, je = this.config,
          {
            base: le,
            compartments: Me
          } = je;
        for (let Re of ee.effects) Re.is(RQ.reconfigure) ? (je && (Me = new Map, je.compartments.forEach(((ee, Qe) => Me.set(Qe, ee))), je = null), Me.set(Re.value.compartment, Re.value.extension)) : Re.is(vQ.reconfigure) ? (je = null, le = Re.value) : Re.is(vQ.appendConfig) && (je = null, le = BQ(le).concat(Re.value));
        if (je) Qe = ee.startState.values.slice();
        else {
          je = YQ.resolve(le, Me, this), Qe = new qQ(je, this.doc, this.selection, je.dynamicSlots.map((() => null)), ((ee, Qe) => Qe.reconfigure(ee, this)), null).values
        }
        let ae = ee.startState.facet(iQ) ? ee.newSelection : ee.newSelection.asSingle();
        new qQ(je, ee.newDoc, ae, Qe, ((Qe, je) => je.update(Qe, ee)), ee)
      }
      replaceSelection(ee) {
        return "string" == typeof ee && (ee = this.toText(ee)), this.changeByRange((Qe => ({
          changes: {
            from: Qe.from,
            to: Qe.to,
            insert: ee
          },
          range: se.cursor(Qe.from + ee.length)
        })))
      }
      changeByRange(ee) {
        let Qe = this.selection,
          je = ee(Qe.tN[0]),
          le = this.changes(je.changes),
          Me = [je.range],
          ae = BQ(je.effects);
        for (let Re = 1; Re < Qe.tN.length; Re++) {
          let je = ee(Qe.tN[Re]),
            ne = this.changes(je.changes),
            Ye = ne.map(le);
          for (let ee = 0; ee < Re; ee++) Me[ee] = Me[ee].map(Ye);
          let re = le.mapDesc(ne, !0);
          Me.push(je.range.map(re)), le = le.compose(Ye), ae = vQ.mapEffects(ae, Ye).concat(vQ.mapEffects(BQ(je.effects), re))
        }
        return {
          changes: le,
          selection: se.create(Me, Qe.mainIndex),
          effects: ae
        }
      }
      changes() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return ee instanceof Ue ? ee : Ue.of(ee, this.doc.length, this.facet(qQ.lineSeparator))
      }
      toText(ee) {
        return fe.of(ee.split(this.facet(qQ.lineSeparator) || ze))
      }
      sliceDoc() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(ee, Qe, this.lineBreak)
      }
      facet(ee) {
        let Qe = this.config.address[ee.id];
        return null == Qe ? ee.default : (rQ(this, Qe), oQ(this, Qe))
      }
      toJSON(ee) {
        let Qe = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (ee)
          for (let je in ee) {
            let le = ee[je];
            le instanceof Ze && null != this.config.address[le.id] && (Qe[je] = le.spec.toJSON(this.field(ee[je]), this))
          }
        return Qe
      }
      static fromJSON(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          je = arguments.length > 2 ? arguments[2] : void 0;
        if (!ee || "string" != typeof ee.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let le = [];
        if (je)
          for (let Me in je)
            if (Object.prototype.hasOwnProperty.call(ee, Me)) {
              let Qe = je[Me],
                ae = ee[Me];
              le.push(Qe.init((ee => Qe.spec.fromJSON(ae, ee))))
            } return qQ.create({
          doc: ee.doc,
          selection: se.fromJSON(ee.selection),
          extensions: Qe.extensions ? le.concat([Qe.extensions]) : le
        })
      }
      static create() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          Qe = YQ.resolve(ee.extensions || [], new Map),
          je = ee.doc instanceof fe ? ee.doc : fe.of((ee.doc || "").split(Qe.staticFacet(qQ.lineSeparator) || ze)),
          le = ee.selection ? ee.selection instanceof se ? ee.selection : se.single(ee.selection.anchor, ee.selection.head) : se.single(0);
        return be(le, je.length), Qe.staticFacet(iQ) || (le = le.asSingle()), new qQ(Qe, je, le, Qe.dynamicSlots.map((() => null)), ((ee, Qe) => Qe.create(ee)), null)
      }
      get tabSize() {
        return this.facet(qQ.tabSize)
      }
      get lineBreak() {
        return this.facet(qQ.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(PQ)
      }
      phrase(ee) {
        for (var Qe = arguments.length, je = new Array(Qe > 1 ? Qe - 1 : 0), le = 1; le < Qe; le++) je[le - 1] = arguments[le];
        for (let Me of this.facet(qQ.phrases))
          if (Object.prototype.hasOwnProperty.call(Me, ee)) {
            ee = Me[ee];
            break
          } return je.length && (ee = ee.replace(/\$(\$|\d*)/g, ((ee, Qe) => {
          if ("$" == Qe) return "$";
          let le = +(Qe || 1);
          return !le || le > je.length ? ee : je[le - 1]
        }))), ee
      }
      languageDataAt(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          le = [];
        for (let Me of this.facet(KQ))
          for (let ae of Me(this, Qe, je)) Object.prototype.hasOwnProperty.call(ae, ee) && le.push(ae[ee]);
        return le
      }
      charCategorizer(ee) {
        let Qe = this.languageDataAt("wordChars", ee);
        return UQ(Qe.length ? Qe[0] : "")
      }
      wordAt(ee) {
        let {
          text: Qe,
          from: je,
          length: le
        } = this.doc.lineAt(ee), Me = this.charCategorizer(ee), ae = ee - je, Re = ee - je;
        for (; ae > 0;) {
          let ee = Fe(Qe, ae, !1);
          if (Me(Qe.slice(ee, ae)) != zQ.Word) break;
          ae = ee
        }
        for (; Re < le;) {
          let ee = Fe(Qe, Re);
          if (Me(Qe.slice(Re, ee)) != zQ.Word) break;
          Re = ee
        }
        return ae == Re ? null : se.range(ae + je, Re + je)
      }
    }

    function JQ(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        le = {};
      for (let Me of ee)
        for (let ee of Object.keys(Me)) {
          let Qe = Me[ee],
            ae = le[ee];
          if (void 0 === ae) le[ee] = Qe;
          else if (ae === Qe || void 0 === Qe);
          else {
            if (!Object.hasOwnProperty.call(je, ee)) throw new Error("Config merge conflict for field " + ee);
            le[ee] = je[ee](ae, Qe)
          }
        }
      for (let Me in Qe) void 0 === le[Me] && (le[Me] = Qe[Me]);
      return le
    }
    qQ.allowMultipleSelections = iQ, qQ.tabSize = ke.define({
      combine: ee => ee.length ? ee[0] : 4
    }), qQ.lineSeparator = AQ, qQ.readOnly = PQ, qQ.phrases = ke.define({
      compare(ee, Qe) {
        let je = Object.keys(ee),
          le = Object.keys(Qe);
        return je.length == le.length && je.every((je => ee[je] == Qe[je]))
      }
    }), qQ.languageData = KQ, qQ.changeFilter = wQ, qQ.transactionFilter = fQ, qQ.transactionExtender = NQ, RQ.reconfigure = vQ.define();
    class WQ {
      eq(ee) {
        return this == ee
      }
      range(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee;
        return yQ.create(ee, Qe, this)
      }
    }

    function CQ(ee, Qe) {
      return ee == Qe || ee.constructor == Qe.constructor && ee.eq(Qe)
    }
    WQ.prototype.startSide = WQ.prototype.endSide = 0, WQ.prototype.point = !1, WQ.prototype.mapMode = Le.TrackDel;
    class yQ {
      constructor(ee, Qe, je) {
        this.from = ee, this.to = Qe, this.value = je
      }
      static create(ee, Qe, je) {
        return new yQ(ee, Qe, je)
      }
    }

    function IQ(ee, Qe) {
      return ee.from - Qe.from || ee.value.startSide - Qe.value.startSide
    }
    class HQ {
      constructor(ee, Qe, je, le) {
        this.from = ee, this.to = Qe, this.value = je, this.Jre = le
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Me = je ? this.to : this.from;
        for (let ae = le, Re = Me.length;;) {
          if (ae == Re) return ae;
          let le = ae + Re >> 1,
            ne = Me[le] - ee || (je ? this.value[le].endSide : this.value[le].startSide) - Qe;
          if (le == ae) return ne >= 0 ? ae : Re;
          ne >= 0 ? Re = le : ae = le + 1
        }
      }
      between(ee, Qe, je, le) {
        for (let Me = this.findIndex(Qe, -1e9, !0), ae = this.findIndex(je, 1e9, !1, Me); Me < ae; Me++)
          if (!1 === le(this.from[Me] + ee, this.to[Me] + ee, this.value[Me])) return !1
      }
      map(ee, Qe) {
        let je = [],
          le = [],
          Me = [],
          ae = -1,
          Re = -1;
        for (let ne = 0; ne < this.value.length; ne++) {
          let Ye, re, oe = this.value[ne],
            Ke = this.from[ne] + ee,
            ie = this.to[ne] + ee;
          if (Ke == ie) {
            let ee = Qe.mapPos(Ke, oe.startSide, oe.mapMode);
            if (null == ee) continue;
            if (Ye = re = ee, oe.startSide != oe.endSide && (re = Qe.mapPos(Ke, oe.endSide), re < Ye)) continue
          } else if (Ye = Qe.mapPos(Ke, oe.startSide), re = Qe.mapPos(ie, oe.endSide), Ye > re || Ye == re && oe.startSide > 0 && oe.endSide <= 0) continue;
          (re - Ye || oe.endSide - oe.startSide) < 0 || (ae < 0 && (ae = Ye), oe.point && (Re = Math.max(Re, re - Ye)), je.push(oe), le.push(Ye - ae), Me.push(re - ae))
        }
        return {
          mapped: je.length ? new HQ(le, Me, je, Re) : null,
          pos: ae
        }
      }
    }
    class sQ {
      constructor(ee, Qe, je, le) {
        this.chunkPos = ee, this.chunk = Qe, this.nextLayer = je, this.Jre = le
      }
      static create(ee, Qe, je, le) {
        return new sQ(ee, Qe, je, le)
      }
      get length() {
        let ee = this.chunk.length - 1;
        return ee < 0 ? 0 : Math.max(this.chunkEnd(ee), this.nextLayer.length)
      }
      get size() {
        if (this.LK) return 0;
        let ee = this.nextLayer.size;
        for (let Qe of this.chunk) ee += Qe.value.length;
        return ee
      }
      chunkEnd(ee) {
        return this.chunkPos[ee] + this.chunk[ee].length
      }
      update(ee) {
        let {
          add: Qe = [],
          sort: je = !1,
          filterFrom: le = 0,
          filterTo: Me = this.length
        } = ee, ae = ee.filter;
        if (0 == Qe.length && !ae) return this;
        if (je && (Qe = Qe.slice().sort(IQ)), this.LK) return Qe.length ? sQ.of(Qe) : this;
        let Re = new kQ(this, null, -1).goto(0),
          ne = 0,
          Ye = [],
          re = new bQ;
        for (; Re.value || ne < Qe.length;)
          if (ne < Qe.length && (Re.from - Qe[ne].from || Re.startSide - Qe[ne].value.startSide) >= 0) {
            let ee = Qe[ne++];
            re.addInner(ee.from, ee.to, ee.value) || Ye.push(ee)
          } else 1 == Re.rangeIndex && Re.chunkIndex < this.chunk.length && (ne == Qe.length || this.chunkEnd(Re.chunkIndex) < Qe[ne].from) && (!ae || le > this.chunkEnd(Re.chunkIndex) || Me < this.chunkPos[Re.chunkIndex]) && re.addChunk(this.chunkPos[Re.chunkIndex], this.chunk[Re.chunkIndex]) ? Re.nextChunk() : ((!ae || le > Re.to || Me < Re.from || ae(Re.from, Re.to, Re.value)) && (re.addInner(Re.from, Re.to, Re.value) || Ye.push(yQ.create(Re.from, Re.to, Re.value))), Re.next());
        return re.finishInner(this.nextLayer.LK && !Ye.length ? sQ.empty : this.nextLayer.update({
          add: Ye,
          filter: ae,
          filterFrom: le,
          filterTo: Me
        }))
      }
      map(ee) {
        if (ee.empty || this.LK) return this;
        let Qe = [],
          je = [],
          le = -1;
        for (let ae = 0; ae < this.chunk.length; ae++) {
          let Me = this.chunkPos[ae],
            Re = this.chunk[ae],
            ne = ee.touchesRange(Me, Me + Re.length);
          if (!1 === ne) le = Math.max(le, Re.Jre), Qe.push(Re), je.push(ee.mapPos(Me));
          else if (!0 === ne) {
            let {
              mapped: ae,
              pos: ne
            } = Re.map(Me, ee);
            ae && (le = Math.max(le, ae.Jre), Qe.push(ae), je.push(ne))
          }
        }
        let Me = this.nextLayer.map(ee);
        return 0 == Qe.length ? Me : new sQ(je, Qe, Me || sQ.empty, le)
      }
      between(ee, Qe, je) {
        if (!this.LK) {
          for (let le = 0; le < this.chunk.length; le++) {
            let Me = this.chunkPos[le],
              ae = this.chunk[le];
            if (Qe >= Me && ee <= Me + ae.length && !1 === ae.between(Me, ee - Me, Qe - Me, je)) return
          }
          this.nextLayer.between(ee, Qe, je)
        }
      }
      iter() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return OQ.from([this]).goto(ee)
      }
      get LK() {
        return this.nextLayer == this
      }
      static iter(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return OQ.from(ee).goto(Qe)
      }
      static compare(ee, Qe, je, le) {
        let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          ae = ee.filter((ee => ee.Jre > 0 || !ee.LK && ee.Jre >= Me)),
          Re = Qe.filter((ee => ee.Jre > 0 || !ee.LK && ee.Jre >= Me)),
          ne = dQ(ae, Re, je),
          Ye = new xQ(ae, ne, Me),
          re = new xQ(Re, ne, Me);
        je.iterGaps(((ee, Qe, je) => EQ(Ye, ee, re, Qe, je, le))), je.empty && 0 == je.length && EQ(Ye, 0, re, 0, 0, le)
      }
      static eq(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          le = arguments.length > 3 ? arguments[3] : void 0;
        null == le && (le = 999999999);
        let Me = ee.filter((ee => !ee.LK && Qe.indexOf(ee) < 0)),
          ae = Qe.filter((Qe => !Qe.LK && ee.indexOf(Qe) < 0));
        if (Me.length != ae.length) return !1;
        if (!Me.length) return !0;
        let Re = dQ(Me, ae),
          ne = new xQ(Me, Re, 0).goto(je),
          Ye = new xQ(ae, Re, 0).goto(je);
        for (;;) {
          if (ne.to != Ye.to || !VQ(ne.active, Ye.active) || ne.point && (!Ye.point || !CQ(ne.point, Ye.point))) return !1;
          if (ne.to > le) return !0;
          ne.next(), Ye.next()
        }
      }
      static spans(ee, Qe, je, le) {
        let Me = new xQ(ee, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(Qe),
          ae = Qe,
          Re = Me.openStart;
        for (;;) {
          let ee = Math.min(Me.to, je);
          if (Me.point) {
            let je = Me.activeForPoint(Me.to),
              ne = Me.pointFrom < Qe ? je.length + 1 : Me.point.startSide < 0 ? je.length : Math.min(je.length, Re);
            le.point(ae, ee, Me.point, je, ne, Me.pointRank), Re = Math.min(Me.openEnd(ee), je.length)
          } else ee > ae && (le.span(ae, ee, Me.active, Re), Re = Me.openEnd(ee));
          if (Me.to > je) return Re + (Me.point && Me.to > je ? 1 : 0);
          ae = Me.to, Me.next()
        }
      }
      static of (ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          je = new bQ;
        for (let le of ee instanceof yQ ? [ee] : Qe ? function(ee) {
            if (ee.length > 1)
              for (let Qe = ee[0], je = 1; je < ee.length; je++) {
                let le = ee[je];
                if (IQ(Qe, le) > 0) return ee.slice().sort(IQ);
                Qe = le
              }
            return ee
          }(ee) : ee) je.add(le.from, le.to, le.value);
        return je.finish()
      }
      static join(ee) {
        if (!ee.length) return sQ.empty;
        let Qe = ee[ee.length - 1];
        for (let je = ee.length - 2; je >= 0; je--)
          for (let le = ee[je]; le != sQ.empty; le = le.nextLayer) Qe = new sQ(le.chunkPos, le.chunk, Qe, Math.max(le.Jre, Qe.Jre));
        return Qe
      }
    }
    sQ.empty = new sQ([], [], null, -1), sQ.empty.nextLayer = sQ.empty;
    class bQ {
      finishChunk(ee) {
        this.chunks.push(new HQ(this.from, this.to, this.value, this.Jre)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.Jre), this.Jre = -1, ee && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.Jre = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(ee, Qe, je) {
        this.addInner(ee, Qe, je) || (this.nextLayer || (this.nextLayer = new bQ)).add(ee, Qe, je)
      }
      addInner(ee, Qe, je) {
        let le = ee - this.lastTo || je.startSide - this.last.endSide;
        if (le <= 0 && (ee - this.lastFrom || je.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(le < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = ee), this.from.push(ee - this.chunkStart), this.to.push(Qe - this.chunkStart), this.last = je, this.lastFrom = ee, this.lastTo = Qe, this.value.push(je), je.point && (this.Jre = Math.max(this.Jre, Qe - ee)), !0)
      }
      addChunk(ee, Qe) {
        if ((ee - this.lastTo || Qe.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, Qe.Jre), this.chunks.push(Qe), this.chunkPos.push(ee);
        let je = Qe.value.length - 1;
        return this.last = Qe.value[je], this.lastFrom = Qe.from[je] + ee, this.lastTo = Qe.to[je] + ee, !0
      }
      finish() {
        return this.finishInner(sQ.empty)
      }
      finishInner(ee) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return ee;
        let Qe = sQ.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(ee) : ee, this.setMaxPoint);
        return this.from = null, Qe
      }
    }

    function dQ(ee, Qe, je) {
      let le = new Map;
      for (let ae of ee)
        for (let ee = 0; ee < ae.chunk.length; ee++) ae.chunk[ee].Jre <= 0 && le.set(ae.chunk[ee], ae.chunkPos[ee]);
      let Me = new Set;
      for (let ae of Qe)
        for (let ee = 0; ee < ae.chunk.length; ee++) {
          let Qe = le.get(ae.chunk[ee]);
          null == Qe || (je ? je.mapPos(Qe) : Qe) != ae.chunkPos[ee] || (null === je || void 0 === je ? void 0 : je.touchesRange(Qe, Qe + ae.chunk[ee].length)) || Me.add(ae.chunk[ee])
        }
      return Me
    }
    class kQ {
      constructor(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = ee, this.skip = Qe, this.yre = je, this.rank = le
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(ee, Qe, !1), this
      }
      gotoInner(ee, Qe, je) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let Qe = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(Qe) || this.layer.chunkEnd(this.chunkIndex) < ee || Qe.Jre < this.yre)) break;
          this.chunkIndex++, je = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let le = this.layer.chunk[this.chunkIndex].findIndex(ee - this.layer.chunkPos[this.chunkIndex], Qe, !0);
          (!je || this.rangeIndex < le) && this.setRangeIndex(le)
        }
        this.next()
      }
      forward(ee, Qe) {
        (this.to - ee || this.endSide - Qe) < 0 && this.gotoInner(ee, Qe, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let ee = this.layer.chunkPos[this.chunkIndex],
              Qe = this.layer.chunk[this.chunkIndex],
              je = ee + Qe.from[this.rangeIndex];
            if (this.from = je, this.to = ee + Qe.to[this.rangeIndex], this.value = Qe.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.yre < 0 || this.value.point && this.to - this.from >= this.yre) break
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
    class OQ {
      constructor(ee) {
        this.heap = ee
      }
      static from(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          le = [];
        for (let Me = 0; Me < ee.length; Me++)
          for (let ae = ee[Me]; !ae.LK; ae = ae.nextLayer) ae.Jre >= je && le.push(new kQ(ae, Qe, je, Me));
        return 1 == le.length ? le[0] : new OQ(le)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let je of this.heap) je.goto(ee, Qe);
        for (let je = this.heap.length >> 1; je >= 0; je--) XQ(this.heap, je);
        return this.next(), this
      }
      forward(ee, Qe) {
        for (let je of this.heap) je.forward(ee, Qe);
        for (let je = this.heap.length >> 1; je >= 0; je--) XQ(this.heap, je);
        (this.to - ee || this.value.endSide - Qe) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let ee = this.heap[0];
          this.from = ee.from, this.to = ee.to, this.value = ee.value, this.rank = ee.rank, ee.value && ee.next(), XQ(this.heap, 0)
        }
      }
    }

    function XQ(ee, Qe) {
      for (let je = ee[Qe];;) {
        let le = 1 + (Qe << 1);
        if (le >= ee.length) break;
        let Me = ee[le];
        if (le + 1 < ee.length && Me.compare(ee[le + 1]) >= 0 && (Me = ee[le + 1], le++), je.compare(Me) < 0) break;
        ee[le] = je, ee[Qe] = Me, Qe = le
      }
    }
    class xQ {
      constructor(ee, Qe, je) {
        this.yre = je, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = OQ.from(ee, Qe, je)
      }
      goto(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(ee, Qe), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = ee, this.endSide = Qe, this.openStart = -1, this.next(), this
      }
      forward(ee, Qe) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - ee || this.active[this.minActive].endSide - Qe) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(ee, Qe)
      }
      removeActive(ee) {
        uQ(this.active, ee), uQ(this.activeTo, ee), uQ(this.activeRank, ee), this.minActive = DQ(this.active, this.activeTo)
      }
      addActive(ee) {
        let Qe = 0,
          {
            value: je,
            to: le,
            rank: Me
          } = this.cursor;
        for (; Qe < this.activeRank.length && (Me - this.activeRank[Qe] || le - this.activeTo[Qe]) > 0;) Qe++;
        ZQ(this.active, Qe, je), ZQ(this.activeTo, Qe, le), ZQ(this.activeRank, Qe, Me), ee && ZQ(ee, Qe, this.cursor.from), this.minActive = DQ(this.active, this.activeTo)
      }
      next() {
        let ee = this.to,
          Qe = this.point;
        this.point = null;
        let je = this.openStart < 0 ? [] : null;
        for (;;) {
          let le = this.minActive;
          if (le > -1 && (this.activeTo[le] - this.cursor.from || this.active[le].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[le] > ee) {
              this.to = this.activeTo[le], this.endSide = this.active[le].endSide;
              break
            }
            this.removeActive(le), je && uQ(je, le)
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
                if (!(Qe && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = ee, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = ee.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(je), this.cursor.next()
            }
          }
        }
        if (je) {
          this.openStart = 0;
          for (let Qe = je.length - 1; Qe >= 0 && je[Qe] < ee; Qe--) this.openStart++
        }
      }
      activeForPoint(ee) {
        if (!this.active.length) return this.active;
        let Qe = [];
        for (let je = this.active.length - 1; je >= 0 && !(this.activeRank[je] < this.pointRank); je--)(this.activeTo[je] > ee || this.activeTo[je] == ee && this.active[je].endSide >= this.point.endSide) && Qe.push(this.active[je]);
        return Qe.reverse()
      }
      openEnd(ee) {
        let Qe = 0;
        for (let je = this.activeTo.length - 1; je >= 0 && this.activeTo[je] > ee; je--) Qe++;
        return Qe
      }
    }

    function EQ(ee, Qe, je, le, Me, ae) {
      ee.goto(Qe), je.goto(le);
      let Re = le + Me,
        ne = le,
        Ye = le - Qe,
        re = !!ae.boundChange;
      for (let oe = !1;;) {
        let Qe = ee.to + Ye - je.to,
          le = Qe || ee.endSide - je.endSide,
          Me = le < 0 ? ee.to + Ye : je.to,
          Ke = Math.min(Me, Re);
        if (ee.point || je.point ? (ee.point && je.point && CQ(ee.point, je.point) && VQ(ee.activeForPoint(ee.to), je.activeForPoint(je.to)) || ae.comparePoint(ne, Ke, ee.point, je.point), oe = !1) : (oe && ae.boundChange(ne), Ke > ne && !VQ(ee.active, je.active) && ae.compareRange(ne, Ke, ee.active, je.active), re && Ke < Re && (Qe || ee.openEnd(Me) != je.openEnd(Me)) && (oe = !0)), Me > Re) break;
        ne = Me, le <= 0 && ee.next(), le >= 0 && je.next()
      }
    }

    function VQ(ee, Qe) {
      if (ee.length != Qe.length) return !1;
      for (let je = 0; je < ee.length; je++)
        if (ee[je] != Qe[je] && !CQ(ee[je], Qe[je])) return !1;
      return !0
    }

    function uQ(ee, Qe) {
      for (let je = Qe, le = ee.length - 1; je < le; je++) ee[je] = ee[je + 1];
      ee.pop()
    }

    function ZQ(ee, Qe, je) {
      for (let le = ee.length - 1; le >= Qe; le--) ee[le + 1] = ee[le];
      ee[Qe] = je
    }

    function DQ(ee, Qe) {
      let je = -1,
        le = 1e9;
      for (let Me = 0; Me < Qe.length; Me++)(Qe[Me] - le || ee[Me].endSide - ee[je].endSide) < 0 && (je = Me, le = Qe[Me]);
      return je
    }

    function ej(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ee.length,
        le = 0;
      for (let Me = 0; Me < je && Me < ee.length;) 9 == ee.charCodeAt(Me) ? (le += Qe - le % Qe, Me++) : (le++, Me = Fe(ee, Me));
      return le
    }

    function Qj(ee, Qe, je, le) {
      for (let Me = 0, ae = 0;;) {
        if (ae >= Qe) return Me;
        if (Me == ee.length) break;
        ae += 9 == ee.charCodeAt(Me) ? je - ae % je : 1, Me = Fe(ee, Me)
      }
      return !0 === le ? -1 : ee.length
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);