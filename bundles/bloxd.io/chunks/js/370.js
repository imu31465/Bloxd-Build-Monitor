export const id = 370;
export const ids = [370];
export const modules = {
  55060: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => XP,
      i: () => ve,
      ChangeSet: () => pe,
      m: () => DP,
      q: () => ge,
      u: () => AP,
      y: () => Be,
      B: () => Je,
      D: () => qP,
      H: () => gP,
      E: () => GP,
      I: () => UP,
      L: () => FP,
      M: () => ae,
      Q: () => he,
      S: () => SP,
      W: () => ze,
      Y: () => ke,
      ab: () => nP,
      db: () => eN,
      fb: () => Ke,
      jb: () => PN,
      kb: () => We
    });
    let Me = [],
      qe = [];

    function ye(ee) {
      if (ee < 768) return !1;
      for (let Pe = 0, Ne = Me.length;;) {
        let ye = Pe + Ne >> 1;
        if (ee < Me[ye]) Ne = ye;
        else {
          if (!(ee >= qe[ye])) return !0;
          Pe = ye + 1
        }
        if (Pe == Ne) return !1
      }
    }

    function Ye(ee) {
      return ee >= 127462 && ee <= 127487
    }(() => {
      let ee = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((ee => ee ? parseInt(ee, 36) : 1));
      for (let Pe = 0, Ne = 0; Pe < ee.length; Pe++)(Pe % 2 ? qe : Me).push(Ne += ee[Pe])
    })();
    const te = 8205;

    function le(ee, Pe) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? se : Qe)(ee, Pe, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function se(ee, Pe, Ne) {
      if (Pe == ee.length) return Pe;
      Pe && Re(ee.charCodeAt(Pe)) && Le(ee.charCodeAt(Pe - 1)) && Pe--;
      let Me = xe(ee, Pe);
      for (Pe += me(Me); Pe < ee.length;) {
        let qe = xe(ee, Pe);
        if (Me == te || qe == te || Ne && ye(qe)) Pe += me(qe), Me = qe;
        else {
          if (!Ye(qe)) break;
          {
            let Ne = 0,
              Me = Pe - 2;
            for (; Me >= 0 && Ye(xe(ee, Me));) Ne++, Me -= 2;
            if (Ne % 2 == 0) break;
            Pe += 2
          }
        }
      }
      return Pe
    }

    function Qe(ee, Pe, Ne) {
      for (; Pe > 0;) {
        let Me = se(ee, Pe - 2, Ne);
        if (Me < Pe) return Me;
        Pe--
      }
      return 0
    }

    function xe(ee, Pe) {
      let Ne = ee.charCodeAt(Pe);
      if (!Le(Ne) || Pe + 1 == ee.length) return Ne;
      let Me = ee.charCodeAt(Pe + 1);
      return Re(Me) ? Me - 56320 + (Ne - 55296 << 10) + 65536 : Ne
    }

    function Re(ee) {
      return ee >= 56320 && ee < 57344
    }

    function Le(ee) {
      return ee >= 55296 && ee < 56320
    }

    function me(ee) {
      return ee < 65536 ? 1 : 2
    }
    class he {
      lineAt(ee) {
        if (ee < 0 || ee > this.length) throw new RangeError(`Invalid position ${ee} in document of length ${this.length}`);
        return this.lineInner(ee, !1, 1, 0)
      }
      line(ee) {
        if (ee < 1 || ee > this.lines) throw new RangeError(`Invalid line number ${ee} in ${this.lines}-line document`);
        return this.lineInner(ee, !0, 1, 0)
      }
      replace(ee, Pe, Ne) {
        [ee, Pe] = je(this, ee, Pe);
        let Me = [];
        return this.decompose(0, ee, Me, 2), Ne.length && Ne.decompose(0, Ne.length, Me, 3), this.decompose(Pe, this.length, Me, 1), He.from(Me, this.length - (Pe - ee) + Ne.length)
      }
      append(ee) {
        return this.replace(this.length, this.length, ee)
      }
      slice(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [ee, Pe] = je(this, ee, Pe);
        let Ne = [];
        return this.decompose(ee, Pe, Ne, 0), He.from(Ne, Pe - ee)
      }
      eq(ee) {
        if (ee == this) return !0;
        if (ee.length != this.length || ee.lines != this.lines) return !1;
        let Pe = this.scanIdentical(ee, 1),
          Ne = this.length - this.scanIdentical(ee, -1),
          Me = new Ve(this),
          qe = new Ve(ee);
        for (let ye = Pe, Ye = Pe;;) {
          if (Me.next(ye), qe.next(ye), ye = 0, Me.lineBreak != qe.lineBreak || Me.done != qe.done || Me.value != qe.value) return !1;
          if (Ye += Me.value.length, Me.done || Ye >= Ne) return !0
        }
      }
      iter() {
        return new Ve(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new Fe(this, ee, Pe)
      }
      iterLines(ee, Pe) {
        let Ne;
        if (null == ee) Ne = this.iter();
        else {
          null == Pe && (Pe = this.lines + 1);
          let Me = this.line(ee).from;
          Ne = this.iterRange(Me, Math.max(Me, Pe == this.lines + 1 ? this.length : Pe <= 1 ? 0 : this.line(Pe - 1).to))
        }
        return new Se(Ne)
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
        return 1 != ee.length || ee[0] ? ee.length <= 32 ? new ue(ee) : He.from(ue.split(ee, [])) : he.empty
      }
    }
    class ue extends he {
      constructor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(ee) {
          let Pe = -1;
          for (let Ne of ee) Pe += Ne.length + 1;
          return Pe
        }(ee);
        super(), this.text = ee, this.length = Pe
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(ee, Pe, Ne, Me) {
        for (let qe = 0;; qe++) {
          let ye = this.text[qe],
            Ye = Me + ye.length;
          if ((Pe ? Ne : Ye) >= ee) return new Ze(Me, Ye, Ne, ye);
          Me = Ye + 1, Ne++
        }
      }
      decompose(ee, Pe, Ne, Me) {
        let qe = ee <= 0 && Pe >= this.length ? this : new ue(de(this.text, ee, Pe), Math.min(Pe, this.length) - Math.max(0, ee));
        if (1 & Me) {
          let ee = Ne.pop(),
            Pe = Xe(qe.text, ee.text.slice(), 0, qe.length);
          if (Pe.length <= 32) Ne.push(new ue(Pe, ee.length + qe.length));
          else {
            let ee = Pe.length >> 1;
            Ne.push(new ue(Pe.slice(0, ee)), new ue(Pe.slice(ee)))
          }
        } else Ne.push(qe)
      }
      replace(ee, Pe, Ne) {
        if (!(Ne instanceof ue)) return super.replace(ee, Pe, Ne);
        [ee, Pe] = je(this, ee, Pe);
        let Me = Xe(this.text, Xe(Ne.text, de(this.text, 0, ee)), Pe),
          qe = this.length + Ne.length - (Pe - ee);
        return Me.length <= 32 ? new ue(Me, qe) : He.from(ue.split(Me, []), qe)
      }
      sliceString(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [ee, Pe] = je(this, ee, Pe);
        let Me = "";
        for (let qe = 0, ye = 0; qe <= Pe && ye < this.text.length; ye++) {
          let Ye = this.text[ye],
            te = qe + Ye.length;
          qe > ee && ye && (Me += Ne), ee < te && Pe > qe && (Me += Ye.slice(Math.max(0, ee - qe), Pe - qe)), qe = te + 1
        }
        return Me
      }
      flatten(ee) {
        for (let Pe of this.text) ee.push(Pe)
      }
      scanIdentical() {
        return 0
      }
      static split(ee, Pe) {
        let Ne = [],
          Me = -1;
        for (let qe of ee) Ne.push(qe), Me += qe.length + 1, 32 == Ne.length && (Pe.push(new ue(Ne, Me)), Ne = [], Me = -1);
        return Me > -1 && Pe.push(new ue(Ne, Me)), Pe
      }
    }
    class He extends he {
      constructor(ee, Pe) {
        super(), this.children = ee, this.length = Pe, this.lines = 0;
        for (let Ne of ee) this.lines += Ne.lines
      }
      lineInner(ee, Pe, Ne, Me) {
        for (let qe = 0;; qe++) {
          let ye = this.children[qe],
            Ye = Me + ye.length,
            te = Ne + ye.lines - 1;
          if ((Pe ? te : Ye) >= ee) return ye.lineInner(ee, Pe, Ne, Me);
          Me = Ye + 1, Ne = te + 1
        }
      }
      decompose(ee, Pe, Ne, Me) {
        for (let qe = 0, ye = 0; ye <= Pe && qe < this.children.length; qe++) {
          let Ye = this.children[qe],
            te = ye + Ye.length;
          if (ee <= te && Pe >= ye) {
            let qe = Me & ((ye <= ee ? 1 : 0) | (te >= Pe ? 2 : 0));
            ye >= ee && te <= Pe && !qe ? Ne.push(Ye) : Ye.decompose(ee - ye, Pe - ye, Ne, qe)
          }
          ye = te + 1
        }
      }
      replace(ee, Pe, Ne) {
        if ([ee, Pe] = je(this, ee, Pe), Ne.lines < this.lines)
          for (let Me = 0, qe = 0; Me < this.children.length; Me++) {
            let ye = this.children[Me],
              Ye = qe + ye.length;
            if (ee >= qe && Pe <= Ye) {
              let te = ye.replace(ee - qe, Pe - qe, Ne),
                le = this.lines - ye.lines + te.lines;
              if (te.lines < le >> 4 && te.lines > le >> 6) {
                let qe = this.children.slice();
                return qe[Me] = te, new He(qe, this.length - (Pe - ee) + Ne.length)
              }
              return super.replace(qe, Ye, te)
            }
            qe = Ye + 1
          }
        return super.replace(ee, Pe, Ne)
      }
      sliceString(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [ee, Pe] = je(this, ee, Pe);
        let Me = "";
        for (let qe = 0, ye = 0; qe < this.children.length && ye <= Pe; qe++) {
          let Ye = this.children[qe],
            te = ye + Ye.length;
          ye > ee && qe && (Me += Ne), ee < te && Pe > ye && (Me += Ye.sliceString(ee - ye, Pe - ye, Ne)), ye = te + 1
        }
        return Me
      }
      flatten(ee) {
        for (let Pe of this.children) Pe.flatten(ee)
      }
      scanIdentical(ee, Pe) {
        if (!(ee instanceof He)) return 0;
        let Ne = 0,
          [Me, qe, ye, Ye] = Pe > 0 ? [0, 0, this.children.length, ee.children.length] : [this.children.length - 1, ee.children.length - 1, -1, -1];
        for (;; Me += Pe, qe += Pe) {
          if (Me == ye || qe == Ye) return Ne;
          let te = this.children[Me],
            le = ee.children[qe];
          if (te != le) return Ne + te.scanIdentical(le, Pe);
          Ne += te.length + 1
        }
      }
      static from(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee.reduce(((ee, Pe) => ee + Pe.length + 1), -1),
          Ne = 0;
        for (let Re of ee) Ne += Re.lines;
        if (Ne < 32) {
          let Ne = [];
          for (let Pe of ee) Pe.flatten(Ne);
          return new ue(Ne, Pe)
        }
        let Me = Math.max(32, Ne >> 5),
          qe = Me << 1,
          ye = Me >> 1,
          Ye = [],
          te = 0,
          le = -1,
          se = [];

        function Qe(ee) {
          let Pe;
          if (ee.lines > qe && ee instanceof He)
            for (let Ne of ee.children) Qe(Ne);
          else ee.lines > ye && (te > ye || !te) ? (xe(), Ye.push(ee)) : ee instanceof ue && te && (Pe = se[se.length - 1]) instanceof ue && ee.lines + Pe.lines <= 32 ? (te += ee.lines, le += ee.length + 1, se[se.length - 1] = new ue(Pe.text.concat(ee.text), Pe.length + 1 + ee.length)) : (te + ee.lines > Me && xe(), te += ee.lines, le += ee.length + 1, se.push(ee))
        }

        function xe() {
          0 != te && (Ye.push(1 == se.length ? se[0] : He.from(se, le)), le = -1, te = se.length = 0)
        }
        for (let Re of ee) Qe(Re);
        return xe(), 1 == Ye.length ? Ye[0] : new He(Ye, Pe)
      }
    }

    function Xe(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let qe = 0, ye = 0, Ye = !0; ye < ee.length && qe <= Me; ye++) {
        let te = ee[ye],
          le = qe + te.length;
        le >= Ne && (le > Me && (te = te.slice(0, Me - qe)), qe < Ne && (te = te.slice(Ne - qe)), Ye ? (Pe[Pe.length - 1] += te, Ye = !1) : Pe.push(te)), qe = le + 1
      }
      return Pe
    }

    function de(ee, Pe, Ne) {
      return Xe(ee, [""], Pe, Ne)
    }
    he.empty = new ue([""], 0);
    class Ve {
      constructor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = Pe, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [ee], this.offsets = [Pe > 0 ? 1 : (ee instanceof ue ? ee.text.length : ee.children.length) << 1]
      }
      nextInner(ee, Pe) {
        for (this.done = this.lineBreak = !1;;) {
          let Ne = this.nodes.length - 1,
            Me = this.nodes[Ne],
            qe = this.offsets[Ne],
            ye = qe >> 1,
            Ye = Me instanceof ue ? Me.text.length : Me.children.length;
          if (ye == (Pe > 0 ? Ye : 0)) {
            if (0 == Ne) return this.done = !0, this.value = "", this;
            Pe > 0 && this.offsets[Ne - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & qe) == (Pe > 0 ? 0 : 1)) {
            if (this.offsets[Ne] += Pe, 0 == ee) return this.lineBreak = !0, this.value = "\n", this;
            ee--
          } else if (Me instanceof ue) {
            let qe = Me.text[ye + (Pe < 0 ? -1 : 0)];
            if (this.offsets[Ne] += Pe, qe.length > Math.max(0, ee)) return this.value = 0 == ee ? qe : Pe > 0 ? qe.slice(ee) : qe.slice(0, qe.length - ee), this;
            ee -= qe.length
          } else {
            let qe = Me.children[ye + (Pe < 0 ? -1 : 0)];
            ee > qe.length ? (ee -= qe.length, this.offsets[Ne] += Pe) : (Pe < 0 && this.offsets[Ne]--, this.nodes.push(qe), this.offsets.push(Pe > 0 ? 1 : (qe instanceof ue ? qe.text.length : qe.children.length) << 1))
          }
        }
      }
      next() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return ee < 0 && (this.nextInner(-ee, -this.dir), ee = this.value.length), this.nextInner(ee, this.dir)
      }
    }
    class Fe {
      constructor(ee, Pe, Ne) {
        this.value = "", this.done = !1, this.cursor = new Ve(ee, Pe > Ne ? -1 : 1), this.pos = Pe > Ne ? ee.length : 0, this.from = Math.min(Pe, Ne), this.to = Math.max(Pe, Ne)
      }
      nextInner(ee, Pe) {
        if (Pe < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        ee += Math.max(0, Pe < 0 ? this.pos - this.to : this.from - this.pos);
        let Ne = Pe < 0 ? this.pos - this.from : this.to - this.pos;
        ee > Ne && (ee = Ne), Ne -= ee;
        let {
          value: Me
        } = this.cursor.next(ee);
        return this.pos += (Me.length + ee) * Pe, this.value = Me.length <= Ne ? Me : Pe < 0 ? Me.slice(Me.length - Ne) : Me.slice(0, Ne), this.done = !this.value, this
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
            done: Pe,
            lineBreak: Ne,
            value: Me
          } = this.inner.next(ee);
        return Pe && this.afterBreak ? (this.value = "", this.afterBreak = !1) : Pe ? (this.done = !0, this.value = "") : Ne ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = Me, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (he.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, Ve.prototype[Symbol.iterator] = Fe.prototype[Symbol.iterator] = Se.prototype[Symbol.iterator] = function() {
      return this
    });
    class Ze {
      constructor(ee, Pe, Ne, Me) {
        this.from = ee, this.to = Pe, this.number = Ne, this.text = Me
      }
      get length() {
        return this.to - this.from
      }
    }

    function je(ee, Pe, Ne) {
      return [Pe = Math.max(0, Math.min(ee.length, Pe)), Math.max(Pe, Math.min(ee.length, Ne))]
    }

    function Ke(ee, Pe) {
      return le(ee, Pe, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function ze(ee, Pe) {
      let Ne = ee.charCodeAt(Pe);
      if (!((Me = Ne) >= 55296 && Me < 56320) || Pe + 1 == ee.length) return Ne;
      var Me;
      let qe = ee.charCodeAt(Pe + 1);
      return function(ee) {
        return ee >= 56320 && ee < 57344
      }(qe) ? qe - 56320 + (Ne - 55296 << 10) + 65536 : Ne
    }

    function We(ee) {
      return ee <= 65535 ? String.fromCharCode(ee) : (ee -= 65536, String.fromCharCode(55296 + (ee >> 10), 56320 + (1023 & ee)))
    }

    function ke(ee) {
      return ee < 65536 ? 1 : 2
    }
    const De = /\r\n?|\n/;
    var Je = function(ee) {
      return ee[ee.Simple = 0] = "Simple", ee[ee.TrackDel = 1] = "TrackDel", ee[ee.TrackBefore = 2] = "TrackBefore", ee[ee.TrackAfter = 3] = "TrackAfter", ee
    }(Je || (Je = {}));
    class ve {
      constructor(ee) {
        this.sections = ee
      }
      get length() {
        let ee = 0;
        for (let Pe = 0; Pe < this.sections.length; Pe += 2) ee += this.sections[Pe];
        return ee
      }
      get newLength() {
        let ee = 0;
        for (let Pe = 0; Pe < this.sections.length; Pe += 2) {
          let Ne = this.sections[Pe + 1];
          ee += Ne < 0 ? this.sections[Pe] : Ne
        }
        return ee
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(ee) {
        for (let Pe = 0, Ne = 0, Me = 0; Pe < this.sections.length;) {
          let qe = this.sections[Pe++],
            ye = this.sections[Pe++];
          ye < 0 ? (ee(Ne, Me, qe), Me += qe) : Me += ye, Ne += qe
        }
      }
      iterChangedRanges(ee) {
        Ue(this, ee, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let ee = [];
        for (let Pe = 0; Pe < this.sections.length;) {
          let Ne = this.sections[Pe++],
            Me = this.sections[Pe++];
          Me < 0 ? ee.push(Ne, Me) : ee.push(Me, Ne)
        }
        return new ve(ee)
      }
      composeDesc(ee) {
        return this.empty ? ee : ee.empty ? this : Ee(this, ee)
      }
      mapDesc(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return ee.empty ? this : we(this, ee, Pe)
      }
      mapPos(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Je.Simple,
          Me = 0,
          qe = 0;
        for (let ye = 0; ye < this.sections.length;) {
          let Ye = this.sections[ye++],
            te = this.sections[ye++],
            le = Me + Ye;
          if (te < 0) {
            if (le > ee) return qe + (ee - Me);
            qe += Ye
          } else {
            if (Ne != Je.Simple && le >= ee && (Ne == Je.TrackDel && Me < ee && le > ee || Ne == Je.TrackBefore && Me < ee || Ne == Je.TrackAfter && le > ee)) return null;
            if (le > ee || le == ee && Pe < 0 && !Ye) return ee == Me || Pe < 0 ? qe : qe + te;
            qe += te
          }
          Me = le
        }
        if (ee > Me) throw new RangeError(`Position ${ee} is out of range for changeset of length ${Me}`);
        return qe
      }
      touchesRange(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee;
        for (let Ne = 0, Me = 0; Ne < this.sections.length && Me <= Pe;) {
          let qe = Me + this.sections[Ne++];
          if (this.sections[Ne++] >= 0 && Me <= Pe && qe >= ee) return !(Me < ee && qe > Pe) || "cover";
          Me = qe
        }
        return !1
      }
      toString() {
        let ee = "";
        for (let Pe = 0; Pe < this.sections.length;) {
          let Ne = this.sections[Pe++],
            Me = this.sections[Pe++];
          ee += (ee ? " " : "") + Ne + (Me >= 0 ? ":" + Me : "")
        }
        return ee
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(ee) {
        if (!Array.isArray(ee) || ee.length % 2 || ee.some((ee => "number" != typeof ee))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new ve(ee)
      }
      static create(ee) {
        return new ve(ee)
      }
    }
    class pe extends ve {
      constructor(ee, Pe) {
        super(ee), this.inserted = Pe
      }
      apply(ee) {
        if (this.length != ee.length) throw new RangeError("Applying change set to a document with the wrong length");
        return Ue(this, ((Pe, Ne, Me, qe, ye) => ee = ee.replace(Me, Me + (Ne - Pe), ye)), !1), ee
      }
      mapDesc(ee) {
        return we(this, ee, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(ee) {
        let Pe = this.sections.slice(),
          Ne = [];
        for (let Me = 0, qe = 0; Me < Pe.length; Me += 2) {
          let ye = Pe[Me],
            Ye = Pe[Me + 1];
          if (Ye >= 0) {
            Pe[Me] = Ye, Pe[Me + 1] = ye;
            let te = Me >> 1;
            for (; Ne.length < te;) Ne.push(he.empty);
            Ne.push(ye ? ee.slice(qe, qe + ye) : he.empty)
          }
          qe += ye
        }
        return new pe(Pe, Ne)
      }
      compose(ee) {
        return this.empty ? ee : ee.empty ? this : Ee(this, ee, !0)
      }
      map(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return ee.empty ? this : we(this, ee, Pe, !0)
      }
      iterChanges(ee) {
        Ue(this, ee, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return ve.create(this.sections)
      }
      filter(ee) {
        let Pe = [],
          Ne = [],
          Me = [],
          qe = new Te(this);
        ee: for (let ye = 0, Ye = 0;;) {
          let te = ye == ee.length ? 1e9 : ee[ye++];
          for (; Ye < te || Ye == te && 0 == qe.len;) {
            if (qe.done) break ee;
            let ee = Math.min(qe.len, te - Ye);
            Ae(Me, ee, -1);
            let ye = -1 == qe.ins ? -1 : 0 == qe.off ? qe.ins : 0;
            Ae(Pe, ee, ye), ye > 0 && ne(Ne, Pe, qe.text), qe.forward(ee), Ye += ee
          }
          let le = ee[ye++];
          for (; Ye < le;) {
            if (qe.done) break ee;
            let ee = Math.min(qe.len, le - Ye);
            Ae(Pe, ee, -1), Ae(Me, ee, -1 == qe.ins ? -1 : 0 == qe.off ? qe.ins : 0), qe.forward(ee), Ye += ee
          }
        }
        return {
          changes: new pe(Pe, Ne),
          filtered: ve.create(Me)
        }
      }
      toJSON() {
        let ee = [];
        for (let Pe = 0; Pe < this.sections.length; Pe += 2) {
          let Ne = this.sections[Pe],
            Me = this.sections[Pe + 1];
          Me < 0 ? ee.push(Ne) : 0 == Me ? ee.push([Ne]) : ee.push([Ne].concat(this.inserted[Pe >> 1].toJSON()))
        }
        return ee
      }
      static of (ee, Pe, Ne) {
        let Me = [],
          qe = [],
          ye = 0,
          Ye = null;

        function te() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !Me.length) return;
          ye < Pe && Ae(Me, Pe - ye, -1);
          let ee = new pe(Me, qe);
          Ye = Ye ? Ye.compose(ee.map(Ye)) : ee, Me = [], qe = [], ye = 0
        }
        return function ee(le) {
          if (Array.isArray(le))
            for (let Pe of le) ee(Pe);
          else if (le instanceof pe) {
            if (le.length != Pe) throw new RangeError(`Mismatched change set length (got ${le.length}, expected ${Pe})`);
            te(), Ye = Ye ? Ye.compose(le.map(Ye)) : le
          } else {
            let {
              from: ee,
              to: Ye = ee,
              insert: se
            } = le;
            if (ee > Ye || ee < 0 || Ye > Pe) throw new RangeError(`Invalid change range ${ee} to ${Ye} (in doc of length ${Pe})`);
            let Qe = se ? "string" == typeof se ? he.of(se.split(Ne || De)) : se : he.empty,
              xe = Qe.length;
            if (ee == Ye && 0 == xe) return;
            ee < ye && te(), ee > ye && Ae(Me, ee - ye, -1), Ae(Me, Ye - ee, xe), ne(qe, Me, Qe), ye = Ye
          }
        }(ee), te(!Ye), Ye
      }
      static empty(ee) {
        return new pe(ee ? [ee, -1] : [], [])
      }
      static fromJSON(ee) {
        if (!Array.isArray(ee)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let Pe = [],
          Ne = [];
        for (let Me = 0; Me < ee.length; Me++) {
          let qe = ee[Me];
          if ("number" == typeof qe) Pe.push(qe, -1);
          else {
            if (!Array.isArray(qe) || "number" != typeof qe[0] || qe.some(((ee, Pe) => Pe && "string" != typeof ee))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == qe.length) Pe.push(qe[0], 0);
            else {
              for (; Ne.length < Me;) Ne.push(he.empty);
              Ne[Me] = he.of(qe.slice(1)), Pe.push(qe[0], Ne[Me].length)
            }
          }
        }
        return new pe(Pe, Ne)
      }
      static createSet(ee, Pe) {
        return new pe(ee, Pe)
      }
    }

    function Ae(ee, Pe, Ne) {
      let Me = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == Pe && Ne <= 0) return;
      let qe = ee.length - 2;
      qe >= 0 && Ne <= 0 && Ne == ee[qe + 1] ? ee[qe] += Pe : qe >= 0 && 0 == Pe && 0 == ee[qe] ? ee[qe + 1] += Ne : Me ? (ee[qe] += Pe, ee[qe + 1] += Ne) : ee.push(Pe, Ne)
    }

    function ne(ee, Pe, Ne) {
      if (0 == Ne.length) return;
      let Me = Pe.length - 2 >> 1;
      if (Me < ee.length) ee[ee.length - 1] = ee[ee.length - 1].append(Ne);
      else {
        for (; ee.length < Me;) ee.push(he.empty);
        ee.push(Ne)
      }
    }

    function Ue(ee, Pe, Ne) {
      let Me = ee.inserted;
      for (let qe = 0, ye = 0, Ye = 0; Ye < ee.sections.length;) {
        let te = ee.sections[Ye++],
          le = ee.sections[Ye++];
        if (le < 0) qe += te, ye += te;
        else {
          let se = qe,
            Qe = ye,
            xe = he.empty;
          for (; se += te, Qe += le, le && Me && (xe = xe.append(Me[Ye - 2 >> 1])), !(Ne || Ye == ee.sections.length || ee.sections[Ye + 1] < 0);) te = ee.sections[Ye++], le = ee.sections[Ye++];
          Pe(qe, se, ye, Qe, xe), qe = se, ye = Qe
        }
      }
    }

    function we(ee, Pe, Ne) {
      let Me = [],
        qe = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        ye = new Te(ee),
        Ye = new Te(Pe),
        te = 0;
      for (let le = -1;;) {
        if (++te > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (ye.done && Ye.len || Ye.done && ye.len) throw new Error("Mismatched change set lengths");
        if (-1 == ye.ins && -1 == Ye.ins) {
          let ee = Math.min(ye.len, Ye.len);
          Ae(Me, ee, -1), ye.forward(ee), Ye.forward(ee)
        } else if (Ye.ins >= 0 && (ye.ins < 0 || le == ye.i || 0 == ye.off && (Ye.len < ye.len || Ye.len == ye.len && !Ne))) {
          let ee = Ye.len;
          for (Ae(Me, Ye.ins, -1); ee;) {
            if (++te > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let Pe = Math.min(ye.len, ee);
            ye.ins >= 0 && le < ye.i && ye.len <= Pe && (Ae(Me, 0, ye.ins), qe && ne(qe, Me, ye.text), le = ye.i), ye.forward(Pe), ee -= Pe
          }
          Ye.next()
        } else {
          if (!(ye.ins >= 0)) {
            if (ye.done && Ye.done) return qe ? pe.createSet(Me, qe) : ve.create(Me);
            throw new Error("Mismatched change set lengths")
          } {
            let ee = 0,
              Pe = ye.len;
            for (; Pe;) {
              if (++te > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == Ye.ins) {
                let Ne = Math.min(Pe, Ye.len);
                ee += Ne, Pe -= Ne, Ye.forward(Ne)
              } else {
                if (!(0 == Ye.ins && Ye.len < Pe)) break;
                Pe -= Ye.len, Ye.next()
              }
            }
            Ae(Me, ee, le < ye.i ? ye.ins : 0), qe && le < ye.i && ne(qe, Me, ye.text), le = ye.i, ye.forward(ye.len - Pe)
          }
        }
      }
    }

    function Ee(ee, Pe) {
      let Ne = [],
        Me = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        qe = new Te(ee),
        ye = new Te(Pe),
        Ye = 0;
      for (let te = !1;;) {
        if (++Ye > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (qe.done && ye.done) return Me ? pe.createSet(Ne, Me) : ve.create(Ne);
        if (0 == qe.ins) Ae(Ne, qe.len, 0, te), qe.next();
        else if (0 != ye.len || ye.done) {
          if (qe.done || ye.done) throw new Error("Mismatched change set lengths");
          {
            let ee = Math.min(qe.len2, ye.len),
              Pe = Ne.length;
            if (-1 == qe.ins) {
              let Pe = -1 == ye.ins ? -1 : ye.off ? 0 : ye.ins;
              Ae(Ne, ee, Pe, te), Me && Pe && ne(Me, Ne, ye.text)
            } else - 1 == ye.ins ? (Ae(Ne, qe.off ? 0 : qe.len, ee, te), Me && ne(Me, Ne, qe.textBit(ee))) : (Ae(Ne, qe.off ? 0 : qe.len, ye.off ? 0 : ye.ins, te), Me && !ye.off && ne(Me, Ne, ye.text));
            te = (qe.ins > ee || ye.ins >= 0 && ye.len > ee) && (te || Ne.length > Pe), qe.forward2(ee), ye.forward(ee)
          }
        } else Ae(Ne, 0, ye.ins, te), Me && ne(Me, Ne, ye.text), ye.next()
      }
    }
    class Te {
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
        } = this.set, Pe = this.i - 2 >> 1;
        return Pe >= ee.length ? he.empty : ee[Pe]
      }
      textBit(ee) {
        let {
          inserted: Pe
        } = this.set, Ne = this.i - 2 >> 1;
        return Ne >= Pe.length && !ee ? he.empty : Pe[Ne].slice(this.off, null == ee ? void 0 : this.off + ee)
      }
      forward(ee) {
        ee == this.len ? this.next() : (this.len -= ee, this.off += ee)
      }
      forward2(ee) {
        -1 == this.ins ? this.forward(ee) : ee == this.ins ? this.next() : (this.ins -= ee, this.off += ee)
      }
    }
    class oe {
      constructor(ee, Pe, Ne) {
        this.from = ee, this.to = Pe, this.flags = Ne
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
        let Pe, Ne, Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? Pe = Ne = ee.mapPos(this.from, Me) : (Pe = ee.mapPos(this.from, 1), Ne = ee.mapPos(this.to, -1)), Pe == this.from && Ne == this.to ? this : new oe(Pe, Ne, this.flags)
      }
      extend(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee,
          Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (ee <= this.anchor && Pe >= this.anchor) return ge.range(ee, Pe, void 0, void 0, Ne);
        let Me = Math.abs(ee - this.anchor) > Math.abs(Pe - this.anchor) ? ee : Pe;
        return ge.range(this.anchor, Me, void 0, void 0, Ne)
      }
      eq(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == ee.anchor && this.head == ee.head && this.goalColumn == ee.goalColumn && (!Pe || !this.empty || this.assoc == ee.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(ee) {
        if (!ee || "number" != typeof ee.anchor || "number" != typeof ee.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return ge.range(ee.anchor, ee.head)
      }
      static create(ee, Pe, Ne) {
        return new oe(ee, Pe, Ne)
      }
    }
    class ge {
      constructor(ee, Pe) {
        this.FR = ee, this.mainIndex = Pe
      }
      map(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return ee.empty ? this : ge.create(this.FR.map((Ne => Ne.map(ee, Pe))), this.mainIndex)
      }
      eq(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.FR.length != ee.FR.length || this.mainIndex != ee.mainIndex) return !1;
        for (let Ne = 0; Ne < this.FR.length; Ne++)
          if (!this.FR[Ne].eq(ee.FR[Ne], Pe)) return !1;
        return !0
      }
      get main() {
        return this.FR[this.mainIndex]
      }
      asSingle() {
        return 1 == this.FR.length ? this : new ge([this.main], 0)
      }
      addRange(ee) {
        let Pe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return ge.create([ee].concat(this.FR), Pe ? 0 : this.mainIndex + 1)
      }
      replaceRange(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          Ne = this.FR.slice();
        return Ne[Pe] = ee, ge.create(Ne, this.mainIndex)
      }
      toJSON() {
        return {
          FR: this.FR.map((ee => ee.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(ee) {
        if (!ee || !Array.isArray(ee.FR) || "number" != typeof ee.main || ee.main >= ee.FR.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new ge(ee.FR.map((ee => oe.fromJSON(ee))), ee.main)
      }
      static single(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee;
        return new ge([ge.range(ee, Pe)], 0)
      }
      static create(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == ee.length) throw new RangeError("A selection needs at least one range");
        for (let Ne = 0, Me = 0; Me < ee.length; Me++) {
          let qe = ee[Me];
          if (qe.empty ? qe.from <= Ne : qe.from < Ne) return ge.normalized(ee.slice(), Pe);
          Ne = qe.to
        }
        return new ge(ee, Pe)
      }
      static cursor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ne = arguments.length > 2 ? arguments[2] : void 0,
          Me = arguments.length > 3 ? arguments[3] : void 0;
        return oe.create(ee, ee, (0 == Pe ? 0 : Pe < 0 ? 8 : 16) | (null == Ne ? 7 : Math.min(6, Ne)) | (null !== Me && void 0 !== Me ? Me : 16777215) << 6)
      }
      static range(ee, Pe, Ne, Me, qe) {
        let ye = (null !== Ne && void 0 !== Ne ? Ne : 16777215) << 6 | (null == Me ? 7 : Math.min(6, Me));
        return qe || ee == Pe || (qe = Pe < ee ? 1 : -1), Pe < ee ? oe.create(Pe, ee, 48 | ye) : oe.create(ee, Pe, (qe ? qe < 0 ? 8 : 16 : 0) | ye)
      }
      static normalized(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ne = ee[Pe];
        ee.sort(((ee, Pe) => ee.from - Pe.from)), Pe = ee.indexOf(Ne);
        for (let Me = 1; Me < ee.length; Me++) {
          let Ne = ee[Me],
            qe = ee[Me - 1];
          if (Ne.empty ? Ne.from <= qe.to : Ne.from < qe.to) {
            let ye = qe.from,
              Ye = Math.max(Ne.to, qe.to);
            Me <= Pe && Pe--, ee.splice(--Me, 2, Ne.anchor > Ne.head ? ge.range(Ye, ye) : ge.range(ye, Ye))
          }
        }
        return new ge(ee, Pe)
      }
    }

    function Ge(ee, Pe) {
      for (let Ne of ee.FR)
        if (Ne.to > Pe) throw new RangeError("Selection points outside of document")
    }
    let re = 0;
    class Be {
      constructor(ee, Pe, Ne, Me, qe) {
        this.combine = ee, this.compareInput = Pe, this.compare = Ne, this.isStatic = Me, this.id = re++, this.default = ee([]), this.extensions = "function" == typeof qe ? qe(this) : qe
      }
      get reader() {
        return this
      }
      static define() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new Be(ee.combine || (ee => ee), ee.compareInput || ((ee, Pe) => ee === Pe), ee.compare || (ee.combine ? (ee, Pe) => ee === Pe : Ce), !!ee.static, ee.enables)
      }
      of(ee) {
        return new fe([], this, 0, ee)
      }
      compute(ee, Pe) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new fe(ee, this, 1, Pe)
      }
      computeN(ee, Pe) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new fe(ee, this, 2, Pe)
      }
      from(ee, Pe) {
        return Pe || (Pe = ee => ee), this.compute([ee], (Ne => Pe(Ne.field(ee))))
      }
    }

    function Ce(ee, Pe) {
      return ee == Pe || ee.length == Pe.length && ee.every(((ee, Ne) => ee === Pe[Ne]))
    }
    class fe {
      constructor(ee, Pe, Ne, Me) {
        this.dependencies = ee, this.facet = Pe, this.type = Ne, this.value = Me, this.id = re++
      }
      dynamicSlot(ee) {
        var Pe;
        let Ne = this.value,
          Me = this.facet.compareInput,
          qe = this.id,
          ye = ee[qe] >> 1,
          Ye = 2 == this.type,
          te = !1,
          le = !1,
          se = [];
        for (let Qe of this.dependencies) "doc" == Qe ? te = !0 : "selection" == Qe ? le = !0 : 0 == (1 & (null !== (Pe = ee[Qe.id]) && void 0 !== Pe ? Pe : 1)) && se.push(ee[Qe.id]);
        return {
          create: ee => (ee.values[ye] = Ne(ee), 1),
          update(ee, Pe) {
            if (te && Pe.docChanged || le && (Pe.docChanged || Pe.selection) || ie(ee, se)) {
              let Pe = Ne(ee);
              if (Ye ? !Ie(Pe, ee.values[ye], Me) : !Me(Pe, ee.values[ye])) return ee.values[ye] = Pe, 1
            }
            return 0
          },
          reconfigure: (ee, Pe) => {
            let te, le = Pe.config.address[qe];
            if (null != le) {
              let qe = QP(Pe, le);
              if (this.dependencies.every((Ne => Ne instanceof Be ? Pe.facet(Ne) === ee.facet(Ne) : !(Ne instanceof ae) || Pe.field(Ne, !1) == ee.field(Ne, !1))) || (Ye ? Ie(te = Ne(ee), qe, Me) : Me(te = Ne(ee), qe))) return ee.values[ye] = qe, 0
            } else te = Ne(ee);
            return ee.values[ye] = te, 1
          }
        }
      }
    }

    function Ie(ee, Pe, Ne) {
      if (ee.length != Pe.length) return !1;
      for (let Me = 0; Me < ee.length; Me++)
        if (!Ne(ee[Me], Pe[Me])) return !1;
      return !0
    }

    function ie(ee, Pe) {
      let Ne = !1;
      for (let Me of Pe) 1 & sP(ee, Me) && (Ne = !0);
      return Ne
    }

    function Oe(ee, Pe, Ne) {
      let Me = Ne.map((Pe => ee[Pe.id])),
        qe = Ne.map((ee => ee.type)),
        ye = Me.filter((ee => !(1 & ee))),
        Ye = ee[Pe.id] >> 1;

      function te(ee) {
        let Ne = [];
        for (let Pe = 0; Pe < Me.length; Pe++) {
          let ye = QP(ee, Me[Pe]);
          if (2 == qe[Pe])
            for (let ee of ye) Ne.push(ee);
          else Ne.push(ye)
        }
        return Pe.combine(Ne)
      }
      return {
        create(ee) {
          for (let Pe of Me) sP(ee, Pe);
          return ee.values[Ye] = te(ee), 1
        },
        update(ee, Ne) {
          if (!ie(ee, ye)) return 0;
          let Me = te(ee);
          return Pe.compare(Me, ee.values[Ye]) ? 0 : (ee.values[Ye] = Me, 1)
        },
        reconfigure(ee, qe) {
          let ye = ie(ee, Me),
            le = qe.config.facets[Pe.id],
            se = qe.facet(Pe);
          if (le && !ye && Ce(Ne, le)) return ee.values[Ye] = se, 0;
          let Qe = te(ee);
          return Pe.compare(Qe, se) ? (ee.values[Ye] = se, 0) : (ee.values[Ye] = Qe, 1)
        }
      }
    }
    const ce = Be.define({
      static: !0
    });
    class ae {
      constructor(ee, Pe, Ne, Me, qe) {
        this.id = ee, this.createF = Pe, this.updateF = Ne, this.compareF = Me, this.spec = qe, this.provides = void 0
      }
      static define(ee) {
        let Pe = new ae(re++, ee.create, ee.update, ee.compare || ((ee, Pe) => ee === Pe), ee);
        return ee.provide && (Pe.provides = ee.provide(Pe)), Pe
      }
      create(ee) {
        let Pe = ee.facet(ce).find((ee => ee.field == this));
        return ((null === Pe || void 0 === Pe ? void 0 : Pe.create) || this.createF)(ee)
      }
      slot(ee) {
        let Pe = ee[this.id] >> 1;
        return {
          create: ee => (ee.values[Pe] = this.create(ee), 1),
          update: (ee, Ne) => {
            let Me = ee.values[Pe],
              qe = this.updateF(Me, Ne);
            return this.compareF(Me, qe) ? 0 : (ee.values[Pe] = qe, 1)
          },
          reconfigure: (ee, Ne) => {
            let Me, qe = ee.facet(ce),
              ye = Ne.facet(ce);
            return (Me = qe.find((ee => ee.field == this))) && Me != ye.find((ee => ee.field == this)) ? (ee.values[Pe] = Me.create(ee), 1) : null != Ne.config.address[this.id] ? (ee.values[Pe] = Ne.field(this), 0) : (ee.values[Pe] = this.create(ee), 1)
          }
        }
      }
      init(ee) {
        return [this, ce.of({
          field: this,
          create: ee
        })]
      }
      get extension() {
        return this
      }
    }
    const be = 4,
      eP = 3,
      PP = 2,
      NP = 1;

    function MP(ee) {
      return Pe => new yP(Pe, ee)
    }
    const qP = {
      highest: MP(0),
      high: MP(NP),
      default: MP(PP),
      low: MP(eP),
      lowest: MP(be)
    };
    class yP {
      constructor(ee, Pe) {
        this.inner = ee, this.prec = Pe
      }
    }
    class YP {
      of(ee) {
        return new tP(this, ee)
      }
      reconfigure(ee) {
        return YP.reconfigure.of({
          compartment: this,
          extension: ee
        })
      }
      get(ee) {
        return ee.config.compartments.get(this)
      }
    }
    class tP {
      constructor(ee, Pe) {
        this.compartment = ee, this.inner = Pe
      }
    }
    class lP {
      constructor(ee, Pe, Ne, Me, qe, ye) {
        for (this.base = ee, this.compartments = Pe, this.dynamicSlots = Ne, this.address = Me, this.staticValues = qe, this.facets = ye, this.statusTemplate = []; this.statusTemplate.length < Ne.length;) this.statusTemplate.push(0)
      }
      staticFacet(ee) {
        let Pe = this.address[ee.id];
        return null == Pe ? ee.default : this.staticValues[Pe >> 1]
      }
      static resolve(ee, Pe, Ne) {
        let Me = [],
          qe = Object.create(null),
          ye = new Map;
        for (let xe of function(ee, Pe, Ne) {
            let Me = [
                [],
                [],
                [],
                [],
                []
              ],
              qe = new Map;

            function ye(ee, Ye) {
              let te = qe.get(ee);
              if (null != te) {
                if (te <= Ye) return;
                let Pe = Me[te].indexOf(ee);
                Pe > -1 && Me[te].splice(Pe, 1), ee instanceof tP && Ne.delete(ee.compartment)
              }
              if (qe.set(ee, Ye), Array.isArray(ee))
                for (let Pe of ee) ye(Pe, Ye);
              else if (ee instanceof tP) {
                if (Ne.has(ee.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let Me = Pe.get(ee.compartment) || ee.inner;
                Ne.set(ee.compartment, Me), ye(Me, Ye)
              } else if (ee instanceof yP) ye(ee.inner, ee.prec);
              else if (ee instanceof ae) Me[Ye].push(ee), ee.provides && ye(ee.provides, Ye);
              else if (ee instanceof fe) Me[Ye].push(ee), ee.facet.extensions && ye(ee.facet.extensions, PP);
              else {
                let Pe = ee.extension;
                if (!Pe) throw new Error(`Unrecognized extension value in extension set (${ee}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                ye(Pe, Ye)
              }
            }
            return ye(ee, PP), Me.reduce(((ee, Pe) => ee.concat(Pe)))
          }(ee, Pe, ye)) xe instanceof ae ? Me.push(xe) : (qe[xe.facet.id] || (qe[xe.facet.id] = [])).push(xe);
        let Ye = Object.create(null),
          te = [],
          le = [];
        for (let xe of Me) Ye[xe.id] = le.length << 1, le.push((ee => xe.slot(ee)));
        let se = null === Ne || void 0 === Ne ? void 0 : Ne.config.facets;
        for (let xe in qe) {
          let ee = qe[xe],
            Pe = ee[0].facet,
            Me = se && se[xe] || [];
          if (ee.every((ee => 0 == ee.type)))
            if (Ye[Pe.id] = te.length << 1 | 1, Ce(Me, ee)) te.push(Ne.facet(Pe));
            else {
              let Me = Pe.combine(ee.map((ee => ee.value)));
              te.push(Ne && Pe.compare(Me, Ne.facet(Pe)) ? Ne.facet(Pe) : Me)
            }
          else {
            for (let Pe of ee) 0 == Pe.type ? (Ye[Pe.id] = te.length << 1 | 1, te.push(Pe.value)) : (Ye[Pe.id] = le.length << 1, le.push((ee => Pe.dynamicSlot(ee))));
            Ye[Pe.id] = le.length << 1, le.push((Ne => Oe(Ne, Pe, ee)))
          }
        }
        let Qe = le.map((ee => ee(Ye)));
        return new lP(ee, ye, Qe, Ye, te, qe)
      }
    }

    function sP(ee, Pe) {
      if (1 & Pe) return 2;
      let Ne = Pe >> 1,
        Me = ee.status[Ne];
      if (4 == Me) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & Me) return Me;
      ee.status[Ne] = 4;
      let qe = ee.computeSlot(ee, ee.config.dynamicSlots[Ne]);
      return ee.status[Ne] = 2 | qe
    }

    function QP(ee, Pe) {
      return 1 & Pe ? ee.config.staticValues[Pe >> 1] : ee.values[Pe >> 1]
    }
    const xP = Be.define(),
      RP = Be.define({
        combine: ee => ee.some((ee => ee)),
        static: !0
      }),
      LP = Be.define({
        combine: ee => ee.length ? ee[0] : void 0,
        static: !0
      }),
      mP = Be.define(),
      hP = Be.define(),
      uP = Be.define(),
      HP = Be.define({
        combine: ee => !!ee.length && ee[0]
      });
    class XP {
      constructor(ee, Pe) {
        this.type = ee, this.value = Pe
      }
      static define() {
        return new dP
      }
    }
    class dP {
      of(ee) {
        return new XP(this, ee)
      }
    }
    class VP {
      constructor(ee) {
        this.map = ee
      }
      of(ee) {
        return new FP(this, ee)
      }
    }
    class FP {
      constructor(ee, Pe) {
        this.type = ee, this.value = Pe
      }
      map(ee) {
        let Pe = this.type.map(this.value, ee);
        return void 0 === Pe ? void 0 : Pe == this.value ? this : new FP(this.type, Pe)
      }
      is(ee) {
        return this.type == ee
      }
      static define() {
        return new VP((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (ee => ee))
      }
      static mapEffects(ee, Pe) {
        if (!ee.length) return ee;
        let Ne = [];
        for (let Me of ee) {
          let ee = Me.map(Pe);
          ee && Ne.push(ee)
        }
        return Ne
      }
    }
    FP.reconfigure = FP.define(), FP.appendConfig = FP.define();
    class SP {
      constructor(ee, Pe, Ne, Me, qe, ye) {
        this.startState = ee, this.changes = Pe, this.selection = Ne, this.effects = Me, this.annotations = qe, this.scrollIntoView = ye, this._doc = null, this._state = null, Ne && Ge(Ne, Pe.newLength), qe.some((ee => ee.type == SP.time)) || (this.annotations = qe.concat(SP.time.of(Date.now())))
      }
      static create(ee, Pe, Ne, Me, qe, ye) {
        return new SP(ee, Pe, Ne, Me, qe, ye)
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
        for (let Pe of this.annotations)
          if (Pe.type == ee) return Pe.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(ee) {
        let Pe = this.annotation(SP.userEvent);
        return !(!Pe || !(Pe == ee || Pe.length > ee.length && Pe.slice(0, ee.length) == ee && "." == Pe[ee.length]))
      }
    }

    function ZP(ee, Pe) {
      let Ne = [];
      for (let Me = 0, qe = 0;;) {
        let ye, Ye;
        if (Me < ee.length && (qe == Pe.length || Pe[qe] >= ee[Me])) ye = ee[Me++], Ye = ee[Me++];
        else {
          if (!(qe < Pe.length)) return Ne;
          ye = Pe[qe++], Ye = Pe[qe++]
        }!Ne.length || Ne[Ne.length - 1] < ye ? Ne.push(ye, Ye) : Ne[Ne.length - 1] < Ye && (Ne[Ne.length - 1] = Ye)
      }
    }

    function jP(ee, Pe, Ne) {
      var Me;
      let qe, ye, Ye;
      return Ne ? (qe = Pe.changes, ye = pe.empty(Pe.changes.length), Ye = ee.changes.compose(Pe.changes)) : (qe = Pe.changes.map(ee.changes), ye = ee.changes.mapDesc(Pe.changes, !0), Ye = ee.changes.compose(qe)), {
        changes: Ye,
        selection: Pe.selection ? Pe.selection.map(ye) : null === (Me = ee.selection) || void 0 === Me ? void 0 : Me.map(qe),
        effects: FP.mapEffects(ee.effects, qe).concat(FP.mapEffects(Pe.effects, ye)),
        annotations: ee.annotations.length ? ee.annotations.concat(Pe.annotations) : Pe.annotations,
        scrollIntoView: ee.scrollIntoView || Pe.scrollIntoView
      }
    }

    function KP(ee, Pe, Ne) {
      let Me = Pe.selection,
        qe = kP(Pe.annotations);
      return Pe.userEvent && (qe = qe.concat(SP.userEvent.of(Pe.userEvent))), {
        changes: Pe.changes instanceof pe ? Pe.changes : pe.of(Pe.changes || [], Ne, ee.facet(LP)),
        selection: Me && (Me instanceof ge ? Me : ge.single(Me.anchor, Me.head)),
        effects: kP(Pe.effects),
        annotations: qe,
        scrollIntoView: !!Pe.scrollIntoView
      }
    }

    function zP(ee, Pe, Ne) {
      let Me = KP(ee, Pe.length ? Pe[0] : {}, ee.doc.length);
      Pe.length && !1 === Pe[0].filter && (Ne = !1);
      for (let ye = 1; ye < Pe.length; ye++) {
        !1 === Pe[ye].filter && (Ne = !1);
        let qe = !!Pe[ye].sequential;
        Me = jP(Me, KP(ee, Pe[ye], qe ? Me.changes.newLength : ee.doc.length), qe)
      }
      let qe = SP.create(ee, Me.changes, Me.selection, Me.effects, Me.annotations, Me.scrollIntoView);
      return function(ee) {
        let Pe = ee.startState,
          Ne = Pe.facet(uP),
          Me = ee;
        for (let qe = Ne.length - 1; qe >= 0; qe--) {
          let ye = Ne[qe](ee);
          ye && Object.keys(ye).length && (Me = jP(Me, KP(Pe, ye, ee.changes.newLength), !0))
        }
        return Me == ee ? ee : SP.create(Pe, ee.changes, ee.selection, Me.effects, Me.annotations, Me.scrollIntoView)
      }(Ne ? function(ee) {
        let Pe = ee.startState,
          Ne = !0;
        for (let qe of Pe.facet(mP)) {
          let Pe = qe(ee);
          if (!1 === Pe) {
            Ne = !1;
            break
          }
          Array.isArray(Pe) && (Ne = !0 === Ne ? Pe : ZP(Ne, Pe))
        }
        if (!0 !== Ne) {
          let Me, qe;
          if (!1 === Ne) qe = ee.changes.invertedDesc, Me = pe.empty(Pe.doc.length);
          else {
            let Pe = ee.changes.filter(Ne);
            Me = Pe.changes, qe = Pe.filtered.mapDesc(Pe.changes).invertedDesc
          }
          ee = SP.create(Pe, Me, ee.selection && ee.selection.map(qe), FP.mapEffects(ee.effects, qe), ee.annotations, ee.scrollIntoView)
        }
        let Me = Pe.facet(hP);
        for (let qe = Me.length - 1; qe >= 0; qe--) {
          let Ne = Me[qe](ee);
          ee = Ne instanceof SP ? Ne : Array.isArray(Ne) && 1 == Ne.length && Ne[0] instanceof SP ? Ne[0] : zP(Pe, kP(Ne), !1)
        }
        return ee
      }(qe) : qe)
    }
    SP.time = XP.define(), SP.userEvent = XP.define(), SP.addToHistory = XP.define(), SP.remote = XP.define();
    const WP = [];

    function kP(ee) {
      return null == ee ? WP : Array.isArray(ee) ? ee : [ee]
    }
    var DP = function(ee) {
      return ee[ee.Word = 0] = "Word", ee[ee.Space = 1] = "Space", ee[ee.Other = 2] = "Other", ee
    }(DP || (DP = {}));
    const JP = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let vP;
    try {
      vP = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (NN) {}

    function pP(ee) {
      return Pe => {
        if (!/\S/.test(Pe)) return DP.Space;
        if (function(ee) {
            if (vP) return vP.test(ee);
            for (let Pe = 0; Pe < ee.length; Pe++) {
              let Ne = ee[Pe];
              if (/\w/.test(Ne) || Ne > "\x80" && (Ne.toUpperCase() != Ne.toLowerCase() || JP.test(Ne))) return !0
            }
            return !1
          }(Pe)) return DP.Word;
        for (let Ne = 0; Ne < ee.length; Ne++)
          if (Pe.indexOf(ee[Ne]) > -1) return DP.Word;
        return DP.Other
      }
    }
    class AP {
      constructor(ee, Pe, Ne, Me, qe, ye) {
        this.config = ee, this.doc = Pe, this.selection = Ne, this.values = Me, this.status = ee.statusTemplate.slice(), this.computeSlot = qe, ye && (ye._state = this);
        for (let Ye = 0; Ye < this.config.dynamicSlots.length; Ye++) sP(this, Ye << 1);
        this.computeSlot = null
      }
      field(ee) {
        let Pe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Ne = this.config.address[ee.id];
        if (null != Ne) return sP(this, Ne), QP(this, Ne);
        if (Pe) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
        return zP(this, Pe, !0)
      }
      applyTransaction(ee) {
        let Pe, Ne = this.config,
          {
            base: Me,
            compartments: qe
          } = Ne;
        for (let Ye of ee.effects) Ye.is(YP.reconfigure) ? (Ne && (qe = new Map, Ne.compartments.forEach(((ee, Pe) => qe.set(Pe, ee))), Ne = null), qe.set(Ye.value.compartment, Ye.value.extension)) : Ye.is(FP.reconfigure) ? (Ne = null, Me = Ye.value) : Ye.is(FP.appendConfig) && (Ne = null, Me = kP(Me).concat(Ye.value));
        if (Ne) Pe = ee.startState.values.slice();
        else {
          Ne = lP.resolve(Me, qe, this), Pe = new AP(Ne, this.doc, this.selection, Ne.dynamicSlots.map((() => null)), ((ee, Pe) => Pe.reconfigure(ee, this)), null).values
        }
        let ye = ee.startState.facet(RP) ? ee.newSelection : ee.newSelection.asSingle();
        new AP(Ne, ee.newDoc, ye, Pe, ((Pe, Ne) => Ne.update(Pe, ee)), ee)
      }
      replaceSelection(ee) {
        return "string" == typeof ee && (ee = this.toText(ee)), this.changeByRange((Pe => ({
          changes: {
            from: Pe.from,
            to: Pe.to,
            insert: ee
          },
          range: ge.cursor(Pe.from + ee.length)
        })))
      }
      changeByRange(ee) {
        let Pe = this.selection,
          Ne = ee(Pe.FR[0]),
          Me = this.changes(Ne.changes),
          qe = [Ne.range],
          ye = kP(Ne.effects);
        for (let Ye = 1; Ye < Pe.FR.length; Ye++) {
          let Ne = ee(Pe.FR[Ye]),
            te = this.changes(Ne.changes),
            le = te.map(Me);
          for (let ee = 0; ee < Ye; ee++) qe[ee] = qe[ee].map(le);
          let se = Me.mapDesc(te, !0);
          qe.push(Ne.range.map(se)), Me = Me.compose(le), ye = FP.mapEffects(ye, le).concat(FP.mapEffects(kP(Ne.effects), se))
        }
        return {
          changes: Me,
          selection: ge.create(qe, Pe.mainIndex),
          effects: ye
        }
      }
      changes() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return ee instanceof pe ? ee : pe.of(ee, this.doc.length, this.facet(AP.lineSeparator))
      }
      toText(ee) {
        return he.of(ee.split(this.facet(AP.lineSeparator) || De))
      }
      sliceDoc() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(ee, Pe, this.lineBreak)
      }
      facet(ee) {
        let Pe = this.config.address[ee.id];
        return null == Pe ? ee.default : (sP(this, Pe), QP(this, Pe))
      }
      toJSON(ee) {
        let Pe = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (ee)
          for (let Ne in ee) {
            let Me = ee[Ne];
            Me instanceof ae && null != this.config.address[Me.id] && (Pe[Ne] = Me.spec.toJSON(this.field(ee[Ne]), this))
          }
        return Pe
      }
      static fromJSON(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Ne = arguments.length > 2 ? arguments[2] : void 0;
        if (!ee || "string" != typeof ee.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let Me = [];
        if (Ne)
          for (let qe in Ne)
            if (Object.prototype.hasOwnProperty.call(ee, qe)) {
              let Pe = Ne[qe],
                ye = ee[qe];
              Me.push(Pe.init((ee => Pe.spec.fromJSON(ye, ee))))
            } return AP.create({
          doc: ee.doc,
          selection: ge.fromJSON(ee.selection),
          extensions: Pe.extensions ? Me.concat([Pe.extensions]) : Me
        })
      }
      static create() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          Pe = lP.resolve(ee.extensions || [], new Map),
          Ne = ee.doc instanceof he ? ee.doc : he.of((ee.doc || "").split(Pe.staticFacet(AP.lineSeparator) || De)),
          Me = ee.selection ? ee.selection instanceof ge ? ee.selection : ge.single(ee.selection.anchor, ee.selection.head) : ge.single(0);
        return Ge(Me, Ne.length), Pe.staticFacet(RP) || (Me = Me.asSingle()), new AP(Pe, Ne, Me, Pe.dynamicSlots.map((() => null)), ((ee, Pe) => Pe.create(ee)), null)
      }
      get tabSize() {
        return this.facet(AP.tabSize)
      }
      get lineBreak() {
        return this.facet(AP.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(HP)
      }
      phrase(ee) {
        for (var Pe = arguments.length, Ne = new Array(Pe > 1 ? Pe - 1 : 0), Me = 1; Me < Pe; Me++) Ne[Me - 1] = arguments[Me];
        for (let qe of this.facet(AP.phrases))
          if (Object.prototype.hasOwnProperty.call(qe, ee)) {
            ee = qe[ee];
            break
          } return Ne.length && (ee = ee.replace(/\$(\$|\d*)/g, ((ee, Pe) => {
          if ("$" == Pe) return "$";
          let Me = +(Pe || 1);
          return !Me || Me > Ne.length ? ee : Ne[Me - 1]
        }))), ee
      }
      languageDataAt(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          Me = [];
        for (let qe of this.facet(xP))
          for (let ye of qe(this, Pe, Ne)) Object.prototype.hasOwnProperty.call(ye, ee) && Me.push(ye[ee]);
        return Me
      }
      charCategorizer(ee) {
        let Pe = this.languageDataAt("wordChars", ee);
        return pP(Pe.length ? Pe[0] : "")
      }
      wordAt(ee) {
        let {
          text: Pe,
          from: Ne,
          length: Me
        } = this.doc.lineAt(ee), qe = this.charCategorizer(ee), ye = ee - Ne, Ye = ee - Ne;
        for (; ye > 0;) {
          let ee = Ke(Pe, ye, !1);
          if (qe(Pe.slice(ee, ye)) != DP.Word) break;
          ye = ee
        }
        for (; Ye < Me;) {
          let ee = Ke(Pe, Ye);
          if (qe(Pe.slice(Ye, ee)) != DP.Word) break;
          Ye = ee
        }
        return ye == Ye ? null : ge.range(ye + Ne, Ye + Ne)
      }
    }

    function nP(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        Me = {};
      for (let qe of ee)
        for (let ee of Object.keys(qe)) {
          let Pe = qe[ee],
            ye = Me[ee];
          if (void 0 === ye) Me[ee] = Pe;
          else if (ye === Pe || void 0 === Pe);
          else {
            if (!Object.hasOwnProperty.call(Ne, ee)) throw new Error("Config merge conflict for field " + ee);
            Me[ee] = Ne[ee](ye, Pe)
          }
        }
      for (let qe in Pe) void 0 === Me[qe] && (Me[qe] = Pe[qe]);
      return Me
    }
    AP.allowMultipleSelections = RP, AP.tabSize = Be.define({
      combine: ee => ee.length ? ee[0] : 4
    }), AP.lineSeparator = LP, AP.readOnly = HP, AP.phrases = Be.define({
      compare(ee, Pe) {
        let Ne = Object.keys(ee),
          Me = Object.keys(Pe);
        return Ne.length == Me.length && Ne.every((Ne => ee[Ne] == Pe[Ne]))
      }
    }), AP.languageData = xP, AP.changeFilter = mP, AP.transactionFilter = hP, AP.transactionExtender = uP, YP.reconfigure = FP.define();
    class UP {
      eq(ee) {
        return this == ee
      }
      range(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee;
        return EP.create(ee, Pe, this)
      }
    }

    function wP(ee, Pe) {
      return ee == Pe || ee.constructor == Pe.constructor && ee.eq(Pe)
    }
    UP.prototype.startSide = UP.prototype.endSide = 0, UP.prototype.point = !1, UP.prototype.mapMode = Je.TrackDel;
    class EP {
      constructor(ee, Pe, Ne) {
        this.from = ee, this.to = Pe, this.value = Ne
      }
      static create(ee, Pe, Ne) {
        return new EP(ee, Pe, Ne)
      }
    }

    function TP(ee, Pe) {
      return ee.from - Pe.from || ee.value.startSide - Pe.value.startSide
    }
    class oP {
      constructor(ee, Pe, Ne, Me) {
        this.from = ee, this.to = Pe, this.value = Ne, this.ENe = Me
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(ee, Pe, Ne) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          qe = Ne ? this.to : this.from;
        for (let ye = Me, Ye = qe.length;;) {
          if (ye == Ye) return ye;
          let Me = ye + Ye >> 1,
            te = qe[Me] - ee || (Ne ? this.value[Me].endSide : this.value[Me].startSide) - Pe;
          if (Me == ye) return te >= 0 ? ye : Ye;
          te >= 0 ? Ye = Me : ye = Me + 1
        }
      }
      between(ee, Pe, Ne, Me) {
        for (let qe = this.findIndex(Pe, -1e9, !0), ye = this.findIndex(Ne, 1e9, !1, qe); qe < ye; qe++)
          if (!1 === Me(this.from[qe] + ee, this.to[qe] + ee, this.value[qe])) return !1
      }
      map(ee, Pe) {
        let Ne = [],
          Me = [],
          qe = [],
          ye = -1,
          Ye = -1;
        for (let te = 0; te < this.value.length; te++) {
          let le, se, Qe = this.value[te],
            xe = this.from[te] + ee,
            Re = this.to[te] + ee;
          if (xe == Re) {
            let ee = Pe.mapPos(xe, Qe.startSide, Qe.mapMode);
            if (null == ee) continue;
            if (le = se = ee, Qe.startSide != Qe.endSide && (se = Pe.mapPos(xe, Qe.endSide), se < le)) continue
          } else if (le = Pe.mapPos(xe, Qe.startSide), se = Pe.mapPos(Re, Qe.endSide), le > se || le == se && Qe.startSide > 0 && Qe.endSide <= 0) continue;
          (se - le || Qe.endSide - Qe.startSide) < 0 || (ye < 0 && (ye = le), Qe.point && (Ye = Math.max(Ye, se - le)), Ne.push(Qe), Me.push(le - ye), qe.push(se - ye))
        }
        return {
          mapped: Ne.length ? new oP(Me, qe, Ne, Ye) : null,
          pos: ye
        }
      }
    }
    class gP {
      constructor(ee, Pe, Ne, Me) {
        this.chunkPos = ee, this.chunk = Pe, this.nextLayer = Ne, this.ENe = Me
      }
      static create(ee, Pe, Ne, Me) {
        return new gP(ee, Pe, Ne, Me)
      }
      get length() {
        let ee = this.chunk.length - 1;
        return ee < 0 ? 0 : Math.max(this.chunkEnd(ee), this.nextLayer.length)
      }
      get size() {
        if (this.isEmpty) return 0;
        let ee = this.nextLayer.size;
        for (let Pe of this.chunk) ee += Pe.value.length;
        return ee
      }
      chunkEnd(ee) {
        return this.chunkPos[ee] + this.chunk[ee].length
      }
      update(ee) {
        let {
          add: Pe = [],
          sort: Ne = !1,
          filterFrom: Me = 0,
          filterTo: qe = this.length
        } = ee, ye = ee.filter;
        if (0 == Pe.length && !ye) return this;
        if (Ne && (Pe = Pe.slice().sort(TP)), this.isEmpty) return Pe.length ? gP.of(Pe) : this;
        let Ye = new BP(this, null, -1).goto(0),
          te = 0,
          le = [],
          se = new GP;
        for (; Ye.value || te < Pe.length;)
          if (te < Pe.length && (Ye.from - Pe[te].from || Ye.startSide - Pe[te].value.startSide) >= 0) {
            let ee = Pe[te++];
            se.addInner(ee.from, ee.to, ee.value) || le.push(ee)
          } else 1 == Ye.rangeIndex && Ye.chunkIndex < this.chunk.length && (te == Pe.length || this.chunkEnd(Ye.chunkIndex) < Pe[te].from) && (!ye || Me > this.chunkEnd(Ye.chunkIndex) || qe < this.chunkPos[Ye.chunkIndex]) && se.addChunk(this.chunkPos[Ye.chunkIndex], this.chunk[Ye.chunkIndex]) ? Ye.nextChunk() : ((!ye || Me > Ye.to || qe < Ye.from || ye(Ye.from, Ye.to, Ye.value)) && (se.addInner(Ye.from, Ye.to, Ye.value) || le.push(EP.create(Ye.from, Ye.to, Ye.value))), Ye.next());
        return se.finishInner(this.nextLayer.isEmpty && !le.length ? gP.empty : this.nextLayer.update({
          add: le,
          filter: ye,
          filterFrom: Me,
          filterTo: qe
        }))
      }
      map(ee) {
        if (ee.empty || this.isEmpty) return this;
        let Pe = [],
          Ne = [],
          Me = -1;
        for (let ye = 0; ye < this.chunk.length; ye++) {
          let qe = this.chunkPos[ye],
            Ye = this.chunk[ye],
            te = ee.touchesRange(qe, qe + Ye.length);
          if (!1 === te) Me = Math.max(Me, Ye.ENe), Pe.push(Ye), Ne.push(ee.mapPos(qe));
          else if (!0 === te) {
            let {
              mapped: ye,
              pos: te
            } = Ye.map(qe, ee);
            ye && (Me = Math.max(Me, ye.ENe), Pe.push(ye), Ne.push(te))
          }
        }
        let qe = this.nextLayer.map(ee);
        return 0 == Pe.length ? qe : new gP(Ne, Pe, qe || gP.empty, Me)
      }
      between(ee, Pe, Ne) {
        if (!this.isEmpty) {
          for (let Me = 0; Me < this.chunk.length; Me++) {
            let qe = this.chunkPos[Me],
              ye = this.chunk[Me];
            if (Pe >= qe && ee <= qe + ye.length && !1 === ye.between(qe, ee - qe, Pe - qe, Ne)) return
          }
          this.nextLayer.between(ee, Pe, Ne)
        }
      }
      iter() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return CP.from([this]).goto(ee)
      }
      get isEmpty() {
        return this.nextLayer == this
      }
      static iter(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return CP.from(ee).goto(Pe)
      }
      static compare(ee, Pe, Ne, Me) {
        let qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          ye = ee.filter((ee => ee.ENe > 0 || !ee.isEmpty && ee.ENe >= qe)),
          Ye = Pe.filter((ee => ee.ENe > 0 || !ee.isEmpty && ee.ENe >= qe)),
          te = rP(ye, Ye, Ne),
          le = new IP(ye, te, qe),
          se = new IP(Ye, te, qe);
        Ne.iterGaps(((ee, Pe, Ne) => iP(le, ee, se, Pe, Ne, Me))), Ne.empty && 0 == Ne.length && iP(le, 0, se, 0, 0, Me)
      }
      static eq(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Me = arguments.length > 3 ? arguments[3] : void 0;
        null == Me && (Me = 999999999);
        let qe = ee.filter((ee => !ee.isEmpty && Pe.indexOf(ee) < 0)),
          ye = Pe.filter((Pe => !Pe.isEmpty && ee.indexOf(Pe) < 0));
        if (qe.length != ye.length) return !1;
        if (!qe.length) return !0;
        let Ye = rP(qe, ye),
          te = new IP(qe, Ye, 0).goto(Ne),
          le = new IP(ye, Ye, 0).goto(Ne);
        for (;;) {
          if (te.to != le.to || !OP(te.active, le.active) || te.point && (!le.point || !wP(te.point, le.point))) return !1;
          if (te.to > Me) return !0;
          te.next(), le.next()
        }
      }
      static spans(ee, Pe, Ne, Me) {
        let qe = new IP(ee, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(Pe),
          ye = Pe,
          Ye = qe.openStart;
        for (;;) {
          let ee = Math.min(qe.to, Ne);
          if (qe.point) {
            let Ne = qe.activeForPoint(qe.to),
              te = qe.pointFrom < Pe ? Ne.length + 1 : qe.point.startSide < 0 ? Ne.length : Math.min(Ne.length, Ye);
            Me.point(ye, ee, qe.point, Ne, te, qe.pointRank), Ye = Math.min(qe.openEnd(ee), Ne.length)
          } else ee > ye && (Me.span(ye, ee, qe.active, Ye), Ye = qe.openEnd(ee));
          if (qe.to > Ne) return Ye + (qe.point && qe.to > Ne ? 1 : 0);
          ye = qe.to, qe.next()
        }
      }
      static of (ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ne = new GP;
        for (let Me of ee instanceof EP ? [ee] : Pe ? function(ee) {
            if (ee.length > 1)
              for (let Pe = ee[0], Ne = 1; Ne < ee.length; Ne++) {
                let Me = ee[Ne];
                if (TP(Pe, Me) > 0) return ee.slice().sort(TP);
                Pe = Me
              }
            return ee
          }(ee) : ee) Ne.add(Me.from, Me.to, Me.value);
        return Ne.finish()
      }
      static join(ee) {
        if (!ee.length) return gP.empty;
        let Pe = ee[ee.length - 1];
        for (let Ne = ee.length - 2; Ne >= 0; Ne--)
          for (let Me = ee[Ne]; Me != gP.empty; Me = Me.nextLayer) Pe = new gP(Me.chunkPos, Me.chunk, Pe, Math.max(Me.ENe, Pe.ENe));
        return Pe
      }
    }
    gP.empty = new gP([], [], null, -1), gP.empty.nextLayer = gP.empty;
    class GP {
      finishChunk(ee) {
        this.chunks.push(new oP(this.from, this.to, this.value, this.ENe)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.ENe), this.ENe = -1, ee && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.ENe = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(ee, Pe, Ne) {
        this.addInner(ee, Pe, Ne) || (this.nextLayer || (this.nextLayer = new GP)).add(ee, Pe, Ne)
      }
      addInner(ee, Pe, Ne) {
        let Me = ee - this.lastTo || Ne.startSide - this.last.endSide;
        if (Me <= 0 && (ee - this.lastFrom || Ne.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(Me < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = ee), this.from.push(ee - this.chunkStart), this.to.push(Pe - this.chunkStart), this.last = Ne, this.lastFrom = ee, this.lastTo = Pe, this.value.push(Ne), Ne.point && (this.ENe = Math.max(this.ENe, Pe - ee)), !0)
      }
      addChunk(ee, Pe) {
        if ((ee - this.lastTo || Pe.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, Pe.ENe), this.chunks.push(Pe), this.chunkPos.push(ee);
        let Ne = Pe.value.length - 1;
        return this.last = Pe.value[Ne], this.lastFrom = Pe.from[Ne] + ee, this.lastTo = Pe.to[Ne] + ee, !0
      }
      finish() {
        return this.finishInner(gP.empty)
      }
      finishInner(ee) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return ee;
        let Pe = gP.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(ee) : ee, this.setMaxPoint);
        return this.from = null, Pe
      }
    }

    function rP(ee, Pe, Ne) {
      let Me = new Map;
      for (let ye of ee)
        for (let ee = 0; ee < ye.chunk.length; ee++) ye.chunk[ee].ENe <= 0 && Me.set(ye.chunk[ee], ye.chunkPos[ee]);
      let qe = new Set;
      for (let ye of Pe)
        for (let ee = 0; ee < ye.chunk.length; ee++) {
          let Pe = Me.get(ye.chunk[ee]);
          null == Pe || (Ne ? Ne.mapPos(Pe) : Pe) != ye.chunkPos[ee] || (null === Ne || void 0 === Ne ? void 0 : Ne.touchesRange(Pe, Pe + ye.chunk[ee].length)) || qe.add(ye.chunk[ee])
        }
      return qe
    }
    class BP {
      constructor(ee, Pe, Ne) {
        let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = ee, this.skip = Pe, this.TNe = Ne, this.rank = Me
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(ee, Pe, !1), this
      }
      gotoInner(ee, Pe, Ne) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let Pe = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(Pe) || this.layer.chunkEnd(this.chunkIndex) < ee || Pe.ENe < this.TNe)) break;
          this.chunkIndex++, Ne = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let Me = this.layer.chunk[this.chunkIndex].findIndex(ee - this.layer.chunkPos[this.chunkIndex], Pe, !0);
          (!Ne || this.rangeIndex < Me) && this.setRangeIndex(Me)
        }
        this.next()
      }
      forward(ee, Pe) {
        (this.to - ee || this.endSide - Pe) < 0 && this.gotoInner(ee, Pe, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let ee = this.layer.chunkPos[this.chunkIndex],
              Pe = this.layer.chunk[this.chunkIndex],
              Ne = ee + Pe.from[this.rangeIndex];
            if (this.from = Ne, this.to = ee + Pe.to[this.rangeIndex], this.value = Pe.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.TNe < 0 || this.value.point && this.to - this.from >= this.TNe) break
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
    class CP {
      constructor(ee) {
        this.heap = ee
      }
      static from(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          Me = [];
        for (let qe = 0; qe < ee.length; qe++)
          for (let ye = ee[qe]; !ye.isEmpty; ye = ye.nextLayer) ye.ENe >= Ne && Me.push(new BP(ye, Pe, Ne, qe));
        return 1 == Me.length ? Me[0] : new CP(Me)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let Ne of this.heap) Ne.goto(ee, Pe);
        for (let Ne = this.heap.length >> 1; Ne >= 0; Ne--) fP(this.heap, Ne);
        return this.next(), this
      }
      forward(ee, Pe) {
        for (let Ne of this.heap) Ne.forward(ee, Pe);
        for (let Ne = this.heap.length >> 1; Ne >= 0; Ne--) fP(this.heap, Ne);
        (this.to - ee || this.value.endSide - Pe) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let ee = this.heap[0];
          this.from = ee.from, this.to = ee.to, this.value = ee.value, this.rank = ee.rank, ee.value && ee.next(), fP(this.heap, 0)
        }
      }
    }

    function fP(ee, Pe) {
      for (let Ne = ee[Pe];;) {
        let Me = 1 + (Pe << 1);
        if (Me >= ee.length) break;
        let qe = ee[Me];
        if (Me + 1 < ee.length && qe.compare(ee[Me + 1]) >= 0 && (qe = ee[Me + 1], Me++), Ne.compare(qe) < 0) break;
        ee[Me] = Ne, ee[Pe] = qe, Pe = Me
      }
    }
    class IP {
      constructor(ee, Pe, Ne) {
        this.TNe = Ne, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = CP.from(ee, Pe, Ne)
      }
      goto(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(ee, Pe), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = ee, this.endSide = Pe, this.openStart = -1, this.next(), this
      }
      forward(ee, Pe) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - ee || this.active[this.minActive].endSide - Pe) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(ee, Pe)
      }
      removeActive(ee) {
        cP(this.active, ee), cP(this.activeTo, ee), cP(this.activeRank, ee), this.minActive = bP(this.active, this.activeTo)
      }
      addActive(ee) {
        let Pe = 0,
          {
            value: Ne,
            to: Me,
            rank: qe
          } = this.cursor;
        for (; Pe < this.activeRank.length && (qe - this.activeRank[Pe] || Me - this.activeTo[Pe]) > 0;) Pe++;
        aP(this.active, Pe, Ne), aP(this.activeTo, Pe, Me), aP(this.activeRank, Pe, qe), ee && aP(ee, Pe, this.cursor.from), this.minActive = bP(this.active, this.activeTo)
      }
      next() {
        let ee = this.to,
          Pe = this.point;
        this.point = null;
        let Ne = this.openStart < 0 ? [] : null;
        for (;;) {
          let Me = this.minActive;
          if (Me > -1 && (this.activeTo[Me] - this.cursor.from || this.active[Me].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[Me] > ee) {
              this.to = this.activeTo[Me], this.endSide = this.active[Me].endSide;
              break
            }
            this.removeActive(Me), Ne && cP(Ne, Me)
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
                if (!(Pe && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = ee, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = ee.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(Ne), this.cursor.next()
            }
          }
        }
        if (Ne) {
          this.openStart = 0;
          for (let Pe = Ne.length - 1; Pe >= 0 && Ne[Pe] < ee; Pe--) this.openStart++
        }
      }
      activeForPoint(ee) {
        if (!this.active.length) return this.active;
        let Pe = [];
        for (let Ne = this.active.length - 1; Ne >= 0 && !(this.activeRank[Ne] < this.pointRank); Ne--)(this.activeTo[Ne] > ee || this.activeTo[Ne] == ee && this.active[Ne].endSide >= this.point.endSide) && Pe.push(this.active[Ne]);
        return Pe.reverse()
      }
      openEnd(ee) {
        let Pe = 0;
        for (let Ne = this.activeTo.length - 1; Ne >= 0 && this.activeTo[Ne] > ee; Ne--) Pe++;
        return Pe
      }
    }

    function iP(ee, Pe, Ne, Me, qe, ye) {
      ee.goto(Pe), Ne.goto(Me);
      let Ye = Me + qe,
        te = Me,
        le = Me - Pe,
        se = !!ye.boundChange;
      for (let Qe = !1;;) {
        let Pe = ee.to + le - Ne.to,
          Me = Pe || ee.endSide - Ne.endSide,
          qe = Me < 0 ? ee.to + le : Ne.to,
          xe = Math.min(qe, Ye);
        if (ee.point || Ne.point ? (ee.point && Ne.point && wP(ee.point, Ne.point) && OP(ee.activeForPoint(ee.to), Ne.activeForPoint(Ne.to)) || ye.comparePoint(te, xe, ee.point, Ne.point), Qe = !1) : (Qe && ye.boundChange(te), xe > te && !OP(ee.active, Ne.active) && ye.compareRange(te, xe, ee.active, Ne.active), se && xe < Ye && (Pe || ee.openEnd(qe) != Ne.openEnd(qe)) && (Qe = !0)), qe > Ye) break;
        te = qe, Me <= 0 && ee.next(), Me >= 0 && Ne.next()
      }
    }

    function OP(ee, Pe) {
      if (ee.length != Pe.length) return !1;
      for (let Ne = 0; Ne < ee.length; Ne++)
        if (ee[Ne] != Pe[Ne] && !wP(ee[Ne], Pe[Ne])) return !1;
      return !0
    }

    function cP(ee, Pe) {
      for (let Ne = Pe, Me = ee.length - 1; Ne < Me; Ne++) ee[Ne] = ee[Ne + 1];
      ee.pop()
    }

    function aP(ee, Pe, Ne) {
      for (let Me = ee.length - 1; Me >= Pe; Me--) ee[Me + 1] = ee[Me];
      ee[Pe] = Ne
    }

    function bP(ee, Pe) {
      let Ne = -1,
        Me = 1e9;
      for (let qe = 0; qe < Pe.length; qe++)(Pe[qe] - Me || ee[qe].endSide - ee[Ne].endSide) < 0 && (Ne = qe, Me = Pe[qe]);
      return Ne
    }

    function eN(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ee.length,
        Me = 0;
      for (let qe = 0; qe < Ne && qe < ee.length;) 9 == ee.charCodeAt(qe) ? (Me += Pe - Me % Pe, qe++) : (Me++, qe = Ke(ee, qe));
      return Me
    }

    function PN(ee, Pe, Ne, Me) {
      for (let qe = 0, ye = 0;;) {
        if (ye >= Pe) return qe;
        if (qe == ee.length) break;
        ye += 9 == ee.charCodeAt(qe) ? Ne - ye % Ne : 1, qe = Ke(ee, qe)
      }
      return !0 === Me ? -1 : ee.length
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);