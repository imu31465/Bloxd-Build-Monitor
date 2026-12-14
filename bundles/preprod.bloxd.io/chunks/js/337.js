export const id = 337;
export const ids = [337];
export const modules = {
  53370: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => Aw,
      d: () => ET,
      ChangeSet: () => iT,
      f: () => ew,
      g: () => aT,
      k: () => Kw,
      l: () => vT,
      p: () => LT,
      r: () => yw,
      y: () => pw,
      u: () => nw,
      z: () => Pw,
      B: () => uw,
      E: () => QT,
      I: () => FT,
      L: () => fw,
      M: () => lT,
      O: () => gT,
      R: () => jw,
      T: () => wN,
      W: () => UT,
      X: () => NN,
      Y: () => bT
    });
    let dT = [],
      yT = [];

    function rT(TT) {
      if (TT < 768) return !1;
      for (let wT = 0, NT = dT.length;;) {
        let rT = wT + NT >> 1;
        if (TT < dT[rT]) NT = rT;
        else {
          if (!(TT >= yT[rT])) return !0;
          wT = rT + 1
        }
        if (wT == NT) return !1
      }
    }

    function xT(TT) {
      return TT >= 127462 && TT <= 127487
    }(() => {
      let TT = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((TT => TT ? parseInt(TT, 36) : 1));
      for (let wT = 0, NT = 0; wT < TT.length; wT++)(wT % 2 ? yT : dT).push(NT += TT[wT])
    })();
    const YT = 8205;

    function GT(TT, wT) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? oT : VT)(TT, wT, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function oT(TT, wT, NT) {
      if (wT == TT.length) return wT;
      wT && mT(TT.charCodeAt(wT)) && WT(TT.charCodeAt(wT - 1)) && wT--;
      let dT = hT(TT, wT);
      for (wT += BT(dT); wT < TT.length;) {
        let yT = hT(TT, wT);
        if (dT == YT || yT == YT || NT && rT(yT)) wT += BT(yT), dT = yT;
        else {
          if (!xT(yT)) break;
          {
            let NT = 0,
              dT = wT - 2;
            for (; dT >= 0 && xT(hT(TT, dT));) NT++, dT -= 2;
            if (NT % 2 == 0) break;
            wT += 2
          }
        }
      }
      return wT
    }

    function VT(TT, wT, NT) {
      for (; wT > 0;) {
        let dT = oT(TT, wT - 2, NT);
        if (dT < wT) return dT;
        wT--
      }
      return 0
    }

    function hT(TT, wT) {
      let NT = TT.charCodeAt(wT);
      if (!WT(NT) || wT + 1 == TT.length) return NT;
      let dT = TT.charCodeAt(wT + 1);
      return mT(dT) ? dT - 56320 + (NT - 55296 << 10) + 65536 : NT
    }

    function mT(TT) {
      return TT >= 56320 && TT < 57344
    }

    function WT(TT) {
      return TT >= 55296 && TT < 56320
    }

    function BT(TT) {
      return TT < 65536 ? 1 : 2
    }
    class FT {
      lineAt(TT) {
        if (TT < 0 || TT > this.length) throw new RangeError(`Invalid position ${TT} in document of length ${this.length}`);
        return this.lineInner(TT, !1, 1, 0)
      }
      line(TT) {
        if (TT < 1 || TT > this.lines) throw new RangeError(`Invalid line number ${TT} in ${this.lines}-line document`);
        return this.lineInner(TT, !0, 1, 0)
      }
      replace(TT, wT, NT) {
        [TT, wT] = XT(this, TT, wT);
        let dT = [];
        return this.decompose(0, TT, dT, 2), NT.length && NT.decompose(0, NT.length, dT, 3), this.decompose(wT, this.length, dT, 1), ST.from(dT, this.length - (wT - TT) + NT.length)
      }
      append(TT) {
        return this.replace(this.length, this.length, TT)
      }
      slice(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [TT, wT] = XT(this, TT, wT);
        let NT = [];
        return this.decompose(TT, wT, NT, 0), ST.from(NT, wT - TT)
      }
      eq(TT) {
        if (TT == this) return !0;
        if (TT.length != this.length || TT.lines != this.lines) return !1;
        let wT = this.scanIdentical(TT, 1),
          NT = this.length - this.scanIdentical(TT, -1),
          dT = new MT(this),
          yT = new MT(TT);
        for (let rT = wT, xT = wT;;) {
          if (dT.next(rT), yT.next(rT), rT = 0, dT.lineBreak != yT.lineBreak || dT.done != yT.done || dT.value != yT.value) return !1;
          if (xT += dT.value.length, dT.done || xT >= NT) return !0
        }
      }
      iter() {
        return new MT(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new uT(this, TT, wT)
      }
      iterLines(TT, wT) {
        let NT;
        if (null == TT) NT = this.iter();
        else {
          null == wT && (wT = this.lines + 1);
          let dT = this.line(TT).from;
          NT = this.iterRange(dT, Math.max(dT, wT == this.lines + 1 ? this.length : wT <= 1 ? 0 : this.line(wT - 1).to))
        }
        return new fT(NT)
      }
      toString() {
        return this.sliceString(0)
      }
      toJSON() {
        let TT = [];
        return this.flatten(TT), TT
      }
      constructor() {}
      static of (TT) {
        if (0 == TT.length) throw new RangeError("A document must have at least one line");
        return 1 != TT.length || TT[0] ? TT.length <= 32 ? new RT(TT) : ST.from(RT.split(TT, [])) : FT.empty
      }
    }
    class RT extends FT {
      constructor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(TT) {
          let wT = -1;
          for (let NT of TT) wT += NT.length + 1;
          return wT
        }(TT);
        super(), this.text = TT, this.length = wT
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(TT, wT, NT, dT) {
        for (let yT = 0;; yT++) {
          let rT = this.text[yT],
            xT = dT + rT.length;
          if ((wT ? NT : xT) >= TT) return new kT(dT, xT, NT, rT);
          dT = xT + 1, NT++
        }
      }
      decompose(TT, wT, NT, dT) {
        let yT = TT <= 0 && wT >= this.length ? this : new RT(DT(this.text, TT, wT), Math.min(wT, this.length) - Math.max(0, TT));
        if (1 & dT) {
          let TT = NT.pop(),
            wT = AT(yT.text, TT.text.slice(), 0, yT.length);
          if (wT.length <= 32) NT.push(new RT(wT, TT.length + yT.length));
          else {
            let TT = wT.length >> 1;
            NT.push(new RT(wT.slice(0, TT)), new RT(wT.slice(TT)))
          }
        } else NT.push(yT)
      }
      replace(TT, wT, NT) {
        if (!(NT instanceof RT)) return super.replace(TT, wT, NT);
        [TT, wT] = XT(this, TT, wT);
        let dT = AT(this.text, AT(NT.text, DT(this.text, 0, TT)), wT),
          yT = this.length + NT.length - (wT - TT);
        return dT.length <= 32 ? new RT(dT, yT) : ST.from(RT.split(dT, []), yT)
      }
      sliceString(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [TT, wT] = XT(this, TT, wT);
        let dT = "";
        for (let yT = 0, rT = 0; yT <= wT && rT < this.text.length; rT++) {
          let xT = this.text[rT],
            YT = yT + xT.length;
          yT > TT && rT && (dT += NT), TT < YT && wT > yT && (dT += xT.slice(Math.max(0, TT - yT), wT - yT)), yT = YT + 1
        }
        return dT
      }
      flatten(TT) {
        for (let wT of this.text) TT.push(wT)
      }
      scanIdentical() {
        return 0
      }
      static split(TT, wT) {
        let NT = [],
          dT = -1;
        for (let yT of TT) NT.push(yT), dT += yT.length + 1, 32 == NT.length && (wT.push(new RT(NT, dT)), NT = [], dT = -1);
        return dT > -1 && wT.push(new RT(NT, dT)), wT
      }
    }
    class ST extends FT {
      constructor(TT, wT) {
        super(), this.children = TT, this.length = wT, this.lines = 0;
        for (let NT of TT) this.lines += NT.lines
      }
      lineInner(TT, wT, NT, dT) {
        for (let yT = 0;; yT++) {
          let rT = this.children[yT],
            xT = dT + rT.length,
            YT = NT + rT.lines - 1;
          if ((wT ? YT : xT) >= TT) return rT.lineInner(TT, wT, NT, dT);
          dT = xT + 1, NT = YT + 1
        }
      }
      decompose(TT, wT, NT, dT) {
        for (let yT = 0, rT = 0; rT <= wT && yT < this.children.length; yT++) {
          let xT = this.children[yT],
            YT = rT + xT.length;
          if (TT <= YT && wT >= rT) {
            let yT = dT & ((rT <= TT ? 1 : 0) | (YT >= wT ? 2 : 0));
            rT >= TT && YT <= wT && !yT ? NT.push(xT) : xT.decompose(TT - rT, wT - rT, NT, yT)
          }
          rT = YT + 1
        }
      }
      replace(TT, wT, NT) {
        if ([TT, wT] = XT(this, TT, wT), NT.lines < this.lines)
          for (let dT = 0, yT = 0; dT < this.children.length; dT++) {
            let rT = this.children[dT],
              xT = yT + rT.length;
            if (TT >= yT && wT <= xT) {
              let YT = rT.replace(TT - yT, wT - yT, NT),
                GT = this.lines - rT.lines + YT.lines;
              if (YT.lines < GT >> 4 && YT.lines > GT >> 6) {
                let yT = this.children.slice();
                return yT[dT] = YT, new ST(yT, this.length - (wT - TT) + NT.length)
              }
              return super.replace(yT, xT, YT)
            }
            yT = xT + 1
          }
        return super.replace(TT, wT, NT)
      }
      sliceString(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [TT, wT] = XT(this, TT, wT);
        let dT = "";
        for (let yT = 0, rT = 0; yT < this.children.length && rT <= wT; yT++) {
          let xT = this.children[yT],
            YT = rT + xT.length;
          rT > TT && yT && (dT += NT), TT < YT && wT > rT && (dT += xT.sliceString(TT - rT, wT - rT, NT)), rT = YT + 1
        }
        return dT
      }
      flatten(TT) {
        for (let wT of this.children) wT.flatten(TT)
      }
      scanIdentical(TT, wT) {
        if (!(TT instanceof ST)) return 0;
        let NT = 0,
          [dT, yT, rT, xT] = wT > 0 ? [0, 0, this.children.length, TT.children.length] : [this.children.length - 1, TT.children.length - 1, -1, -1];
        for (;; dT += wT, yT += wT) {
          if (dT == rT || yT == xT) return NT;
          let YT = this.children[dT],
            GT = TT.children[yT];
          if (YT != GT) return NT + YT.scanIdentical(GT, wT);
          NT += YT.length + 1
        }
      }
      static from(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TT.reduce(((TT, wT) => TT + wT.length + 1), -1),
          NT = 0;
        for (let mT of TT) NT += mT.lines;
        if (NT < 32) {
          let NT = [];
          for (let wT of TT) wT.flatten(NT);
          return new RT(NT, wT)
        }
        let dT = Math.max(32, NT >> 5),
          yT = dT << 1,
          rT = dT >> 1,
          xT = [],
          YT = 0,
          GT = -1,
          oT = [];

        function VT(TT) {
          let wT;
          if (TT.lines > yT && TT instanceof ST)
            for (let NT of TT.children) VT(NT);
          else TT.lines > rT && (YT > rT || !YT) ? (hT(), xT.push(TT)) : TT instanceof RT && YT && (wT = oT[oT.length - 1]) instanceof RT && TT.lines + wT.lines <= 32 ? (YT += TT.lines, GT += TT.length + 1, oT[oT.length - 1] = new RT(wT.text.concat(TT.text), wT.length + 1 + TT.length)) : (YT + TT.lines > dT && hT(), YT += TT.lines, GT += TT.length + 1, oT.push(TT))
        }

        function hT() {
          0 != YT && (xT.push(1 == oT.length ? oT[0] : ST.from(oT, GT)), GT = -1, YT = oT.length = 0)
        }
        for (let mT of TT) VT(mT);
        return hT(), 1 == xT.length ? xT[0] : new ST(xT, wT)
      }
    }

    function AT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let yT = 0, rT = 0, xT = !0; rT < TT.length && yT <= dT; rT++) {
        let YT = TT[rT],
          GT = yT + YT.length;
        GT >= NT && (GT > dT && (YT = YT.slice(0, dT - yT)), yT < NT && (YT = YT.slice(NT - yT)), xT ? (wT[wT.length - 1] += YT, xT = !1) : wT.push(YT)), yT = GT + 1
      }
      return wT
    }

    function DT(TT, wT, NT) {
      return AT(TT, [""], wT, NT)
    }
    FT.empty = new RT([""], 0);
    class MT {
      constructor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = wT, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [TT], this.offsets = [wT > 0 ? 1 : (TT instanceof RT ? TT.text.length : TT.children.length) << 1]
      }
      nextInner(TT, wT) {
        for (this.done = this.lineBreak = !1;;) {
          let NT = this.nodes.length - 1,
            dT = this.nodes[NT],
            yT = this.offsets[NT],
            rT = yT >> 1,
            xT = dT instanceof RT ? dT.text.length : dT.children.length;
          if (rT == (wT > 0 ? xT : 0)) {
            if (0 == NT) return this.done = !0, this.value = "", this;
            wT > 0 && this.offsets[NT - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & yT) == (wT > 0 ? 0 : 1)) {
            if (this.offsets[NT] += wT, 0 == TT) return this.lineBreak = !0, this.value = "\n", this;
            TT--
          } else if (dT instanceof RT) {
            let yT = dT.text[rT + (wT < 0 ? -1 : 0)];
            if (this.offsets[NT] += wT, yT.length > Math.max(0, TT)) return this.value = 0 == TT ? yT : wT > 0 ? yT.slice(TT) : yT.slice(0, yT.length - TT), this;
            TT -= yT.length
          } else {
            let yT = dT.children[rT + (wT < 0 ? -1 : 0)];
            TT > yT.length ? (TT -= yT.length, this.offsets[NT] += wT) : (wT < 0 && this.offsets[NT]--, this.nodes.push(yT), this.offsets.push(wT > 0 ? 1 : (yT instanceof RT ? yT.text.length : yT.children.length) << 1))
          }
        }
      }
      next() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return TT < 0 && (this.nextInner(-TT, -this.dir), TT = this.value.length), this.nextInner(TT, this.dir)
      }
    }
    class uT {
      constructor(TT, wT, NT) {
        this.value = "", this.done = !1, this.cursor = new MT(TT, wT > NT ? -1 : 1), this.pos = wT > NT ? TT.length : 0, this.from = Math.min(wT, NT), this.to = Math.max(wT, NT)
      }
      nextInner(TT, wT) {
        if (wT < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        TT += Math.max(0, wT < 0 ? this.pos - this.to : this.from - this.pos);
        let NT = wT < 0 ? this.pos - this.from : this.to - this.pos;
        TT > NT && (TT = NT), NT -= TT;
        let {
          value: dT
        } = this.cursor.next(TT);
        return this.pos += (dT.length + TT) * wT, this.value = dT.length <= NT ? dT : wT < 0 ? dT.slice(dT.length - NT) : dT.slice(0, NT), this.done = !this.value, this
      }
      next() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return TT < 0 ? TT = Math.max(TT, this.from - this.pos) : TT > 0 && (TT = Math.min(TT, this.to - this.pos)), this.nextInner(TT, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class fT {
      constructor(TT) {
        this.inner = TT, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: wT,
            lineBreak: NT,
            value: dT
          } = this.inner.next(TT);
        return wT && this.afterBreak ? (this.value = "", this.afterBreak = !1) : wT ? (this.done = !0, this.value = "") : NT ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = dT, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (FT.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, MT.prototype[Symbol.iterator] = uT.prototype[Symbol.iterator] = fT.prototype[Symbol.iterator] = function() {
      return this
    });
    class kT {
      constructor(TT, wT, NT, dT) {
        this.from = TT, this.to = wT, this.number = NT, this.text = dT
      }
      get length() {
        return this.to - this.from
      }
    }

    function XT(TT, wT, NT) {
      return [wT = Math.max(0, Math.min(TT.length, wT)), Math.max(wT, Math.min(TT.length, NT))]
    }

    function UT(TT, wT) {
      return GT(TT, wT, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function lT(TT, wT) {
      let NT = TT.charCodeAt(wT);
      if (!((dT = NT) >= 55296 && dT < 56320) || wT + 1 == TT.length) return NT;
      var dT;
      let yT = TT.charCodeAt(wT + 1);
      return function(TT) {
        return TT >= 56320 && TT < 57344
      }(yT) ? yT - 56320 + (NT - 55296 << 10) + 65536 : NT
    }

    function bT(TT) {
      return TT <= 65535 ? String.fromCharCode(TT) : (TT -= 65536, String.fromCharCode(55296 + (TT >> 10), 56320 + (1023 & TT)))
    }

    function gT(TT) {
      return TT < 65536 ? 1 : 2
    }
    const eT = /\r\n?|\n/;
    var LT = function(TT) {
      return TT[TT.Simple = 0] = "Simple", TT[TT.TrackDel = 1] = "TrackDel", TT[TT.TrackBefore = 2] = "TrackBefore", TT[TT.TrackAfter = 3] = "TrackAfter", TT
    }(LT || (LT = {}));
    class ET {
      constructor(TT) {
        this.sections = TT
      }
      get length() {
        let TT = 0;
        for (let wT = 0; wT < this.sections.length; wT += 2) TT += this.sections[wT];
        return TT
      }
      get newLength() {
        let TT = 0;
        for (let wT = 0; wT < this.sections.length; wT += 2) {
          let NT = this.sections[wT + 1];
          TT += NT < 0 ? this.sections[wT] : NT
        }
        return TT
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(TT) {
        for (let wT = 0, NT = 0, dT = 0; wT < this.sections.length;) {
          let yT = this.sections[wT++],
            rT = this.sections[wT++];
          rT < 0 ? (TT(NT, dT, yT), dT += yT) : dT += rT, NT += yT
        }
      }
      iterChangedRanges(TT) {
        jT(this, TT, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let TT = [];
        for (let wT = 0; wT < this.sections.length;) {
          let NT = this.sections[wT++],
            dT = this.sections[wT++];
          dT < 0 ? TT.push(NT, dT) : TT.push(dT, NT)
        }
        return new ET(TT)
      }
      composeDesc(TT) {
        return this.empty ? TT : TT.empty ? this : qT(this, TT)
      }
      mapDesc(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return TT.empty ? this : PT(this, TT, wT)
      }
      mapPos(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : LT.Simple,
          dT = 0,
          yT = 0;
        for (let rT = 0; rT < this.sections.length;) {
          let xT = this.sections[rT++],
            YT = this.sections[rT++],
            GT = dT + xT;
          if (YT < 0) {
            if (GT > TT) return yT + (TT - dT);
            yT += xT
          } else {
            if (NT != LT.Simple && GT >= TT && (NT == LT.TrackDel && dT < TT && GT > TT || NT == LT.TrackBefore && dT < TT || NT == LT.TrackAfter && GT > TT)) return null;
            if (GT > TT || GT == TT && wT < 0 && !xT) return TT == dT || wT < 0 ? yT : yT + YT;
            yT += YT
          }
          dT = GT
        }
        if (TT > dT) throw new RangeError(`Position ${TT} is out of range for changeset of length ${dT}`);
        return yT
      }
      touchesRange(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TT;
        for (let NT = 0, dT = 0; NT < this.sections.length && dT <= wT;) {
          let yT = dT + this.sections[NT++];
          if (this.sections[NT++] >= 0 && dT <= wT && yT >= TT) return !(dT < TT && yT > wT) || "cover";
          dT = yT
        }
        return !1
      }
      toString() {
        let TT = "";
        for (let wT = 0; wT < this.sections.length;) {
          let NT = this.sections[wT++],
            dT = this.sections[wT++];
          TT += (TT ? " " : "") + NT + (dT >= 0 ? ":" + dT : "")
        }
        return TT
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(TT) {
        if (!Array.isArray(TT) || TT.length % 2 || TT.some((TT => "number" != typeof TT))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new ET(TT)
      }
      static create(TT) {
        return new ET(TT)
      }
    }
    class iT extends ET {
      constructor(TT, wT) {
        super(TT), this.inserted = wT
      }
      apply(TT) {
        if (this.length != TT.length) throw new RangeError("Applying change set to a document with the wrong length");
        return jT(this, ((wT, NT, dT, yT, rT) => TT = TT.replace(dT, dT + (NT - wT), rT)), !1), TT
      }
      mapDesc(TT) {
        return PT(this, TT, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(TT) {
        let wT = this.sections.slice(),
          NT = [];
        for (let dT = 0, yT = 0; dT < wT.length; dT += 2) {
          let rT = wT[dT],
            xT = wT[dT + 1];
          if (xT >= 0) {
            wT[dT] = xT, wT[dT + 1] = rT;
            let YT = dT >> 1;
            for (; NT.length < YT;) NT.push(FT.empty);
            NT.push(rT ? TT.slice(yT, yT + rT) : FT.empty)
          }
          yT += rT
        }
        return new iT(wT, NT)
      }
      compose(TT) {
        return this.empty ? TT : TT.empty ? this : qT(this, TT, !0)
      }
      map(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return TT.empty ? this : PT(this, TT, wT, !0)
      }
      iterChanges(TT) {
        jT(this, TT, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return ET.create(this.sections)
      }
      filter(TT) {
        let wT = [],
          NT = [],
          dT = [],
          yT = new zT(this);
        TT: for (let rT = 0, xT = 0;;) {
          let YT = rT == TT.length ? 1e9 : TT[rT++];
          for (; xT < YT || xT == YT && 0 == yT.len;) {
            if (yT.done) break TT;
            let TT = Math.min(yT.len, YT - xT);
            cT(dT, TT, -1);
            let rT = -1 == yT.ins ? -1 : 0 == yT.off ? yT.ins : 0;
            cT(wT, TT, rT), rT > 0 && KT(NT, wT, yT.text), yT.forward(TT), xT += TT
          }
          let GT = TT[rT++];
          for (; xT < GT;) {
            if (yT.done) break TT;
            let TT = Math.min(yT.len, GT - xT);
            cT(wT, TT, -1), cT(dT, TT, -1 == yT.ins ? -1 : 0 == yT.off ? yT.ins : 0), yT.forward(TT), xT += TT
          }
        }
        return {
          changes: new iT(wT, NT),
          filtered: ET.create(dT)
        }
      }
      toJSON() {
        let TT = [];
        for (let wT = 0; wT < this.sections.length; wT += 2) {
          let NT = this.sections[wT],
            dT = this.sections[wT + 1];
          dT < 0 ? TT.push(NT) : 0 == dT ? TT.push([NT]) : TT.push([NT].concat(this.inserted[wT >> 1].toJSON()))
        }
        return TT
      }
      static of (TT, wT, NT) {
        let dT = [],
          yT = [],
          rT = 0,
          xT = null;

        function YT() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !dT.length) return;
          rT < wT && cT(dT, wT - rT, -1);
          let TT = new iT(dT, yT);
          xT = xT ? xT.compose(TT.map(xT)) : TT, dT = [], yT = [], rT = 0
        }
        return function TT(GT) {
          if (Array.isArray(GT))
            for (let wT of GT) TT(wT);
          else if (GT instanceof iT) {
            if (GT.length != wT) throw new RangeError(`Mismatched change set length (got ${GT.length}, expected ${wT})`);
            YT(), xT = xT ? xT.compose(GT.map(xT)) : GT
          } else {
            let {
              from: TT,
              to: xT = TT,
              insert: oT
            } = GT;
            if (TT > xT || TT < 0 || xT > wT) throw new RangeError(`Invalid change range ${TT} to ${xT} (in doc of length ${wT})`);
            let VT = oT ? "string" == typeof oT ? FT.of(oT.split(NT || eT)) : oT : FT.empty,
              hT = VT.length;
            if (TT == xT && 0 == hT) return;
            TT < rT && YT(), TT > rT && cT(dT, TT - rT, -1), cT(dT, xT - TT, hT), KT(yT, dT, VT), rT = xT
          }
        }(TT), YT(!xT), xT
      }
      static empty(TT) {
        return new iT(TT ? [TT, -1] : [], [])
      }
      static fromJSON(TT) {
        if (!Array.isArray(TT)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let wT = [],
          NT = [];
        for (let dT = 0; dT < TT.length; dT++) {
          let yT = TT[dT];
          if ("number" == typeof yT) wT.push(yT, -1);
          else {
            if (!Array.isArray(yT) || "number" != typeof yT[0] || yT.some(((TT, wT) => wT && "string" != typeof TT))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == yT.length) wT.push(yT[0], 0);
            else {
              for (; NT.length < dT;) NT.push(FT.empty);
              NT[dT] = FT.of(yT.slice(1)), wT.push(yT[0], NT[dT].length)
            }
          }
        }
        return new iT(wT, NT)
      }
      static createSet(TT, wT) {
        return new iT(TT, wT)
      }
    }

    function cT(TT, wT, NT) {
      let dT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == wT && NT <= 0) return;
      let yT = TT.length - 2;
      yT >= 0 && NT <= 0 && NT == TT[yT + 1] ? TT[yT] += wT : yT >= 0 && 0 == wT && 0 == TT[yT] ? TT[yT + 1] += NT : dT ? (TT[yT] += wT, TT[yT + 1] += NT) : TT.push(wT, NT)
    }

    function KT(TT, wT, NT) {
      if (0 == NT.length) return;
      let dT = wT.length - 2 >> 1;
      if (dT < TT.length) TT[TT.length - 1] = TT[TT.length - 1].append(NT);
      else {
        for (; TT.length < dT;) TT.push(FT.empty);
        TT.push(NT)
      }
    }

    function jT(TT, wT, NT) {
      let dT = TT.inserted;
      for (let yT = 0, rT = 0, xT = 0; xT < TT.sections.length;) {
        let YT = TT.sections[xT++],
          GT = TT.sections[xT++];
        if (GT < 0) yT += YT, rT += YT;
        else {
          let oT = yT,
            VT = rT,
            hT = FT.empty;
          for (; oT += YT, VT += GT, GT && dT && (hT = hT.append(dT[xT - 2 >> 1])), !(NT || xT == TT.sections.length || TT.sections[xT + 1] < 0);) YT = TT.sections[xT++], GT = TT.sections[xT++];
          wT(yT, oT, rT, VT, hT), yT = oT, rT = VT
        }
      }
    }

    function PT(TT, wT, NT) {
      let dT = [],
        yT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        rT = new zT(TT),
        xT = new zT(wT),
        YT = 0;
      for (let GT = -1;;) {
        if (++YT > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (rT.done && xT.len || xT.done && rT.len) throw new Error("Mismatched change set lengths");
        if (-1 == rT.ins && -1 == xT.ins) {
          let TT = Math.min(rT.len, xT.len);
          cT(dT, TT, -1), rT.forward(TT), xT.forward(TT)
        } else if (xT.ins >= 0 && (rT.ins < 0 || GT == rT.i || 0 == rT.off && (xT.len < rT.len || xT.len == rT.len && !NT))) {
          let TT = xT.len;
          for (cT(dT, xT.ins, -1); TT;) {
            if (++YT > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let wT = Math.min(rT.len, TT);
            rT.ins >= 0 && GT < rT.i && rT.len <= wT && (cT(dT, 0, rT.ins), yT && KT(yT, dT, rT.text), GT = rT.i), rT.forward(wT), TT -= wT
          }
          xT.next()
        } else {
          if (!(rT.ins >= 0)) {
            if (rT.done && xT.done) return yT ? iT.createSet(dT, yT) : ET.create(dT);
            throw new Error("Mismatched change set lengths")
          } {
            let TT = 0,
              wT = rT.len;
            for (; wT;) {
              if (++YT > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == xT.ins) {
                let NT = Math.min(wT, xT.len);
                TT += NT, wT -= NT, xT.forward(NT)
              } else {
                if (!(0 == xT.ins && xT.len < wT)) break;
                wT -= xT.len, xT.next()
              }
            }
            cT(dT, TT, GT < rT.i ? rT.ins : 0), yT && GT < rT.i && KT(yT, dT, rT.text), GT = rT.i, rT.forward(rT.len - wT)
          }
        }
      }
    }

    function qT(TT, wT) {
      let NT = [],
        dT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        yT = new zT(TT),
        rT = new zT(wT),
        xT = 0;
      for (let YT = !1;;) {
        if (++xT > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (yT.done && rT.done) return dT ? iT.createSet(NT, dT) : ET.create(NT);
        if (0 == yT.ins) cT(NT, yT.len, 0, YT), yT.next();
        else if (0 != rT.len || rT.done) {
          if (yT.done || rT.done) throw new Error("Mismatched change set lengths");
          {
            let TT = Math.min(yT.len2, rT.len),
              wT = NT.length;
            if (-1 == yT.ins) {
              let wT = -1 == rT.ins ? -1 : rT.off ? 0 : rT.ins;
              cT(NT, TT, wT, YT), dT && wT && KT(dT, NT, rT.text)
            } else - 1 == rT.ins ? (cT(NT, yT.off ? 0 : yT.len, TT, YT), dT && KT(dT, NT, yT.textBit(TT))) : (cT(NT, yT.off ? 0 : yT.len, rT.off ? 0 : rT.ins, YT), dT && !rT.off && KT(dT, NT, rT.text));
            YT = (yT.ins > TT || rT.ins >= 0 && rT.len > TT) && (YT || NT.length > wT), yT.forward2(TT), rT.forward(TT)
          }
        } else cT(NT, 0, rT.ins, YT), dT && KT(dT, NT, rT.text), rT.next()
      }
    }
    class zT {
      constructor(TT) {
        this.set = TT, this.i = 0, this.next()
      }
      next() {
        let {
          sections: TT
        } = this.set;
        this.i < TT.length ? (this.len = TT[this.i++], this.ins = TT[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
      }
      get done() {
        return -2 == this.ins
      }
      get len2() {
        return this.ins < 0 ? this.len : this.ins
      }
      get text() {
        let {
          inserted: TT
        } = this.set, wT = this.i - 2 >> 1;
        return wT >= TT.length ? FT.empty : TT[wT]
      }
      textBit(TT) {
        let {
          inserted: wT
        } = this.set, NT = this.i - 2 >> 1;
        return NT >= wT.length && !TT ? FT.empty : wT[NT].slice(this.off, null == TT ? void 0 : this.off + TT)
      }
      forward(TT) {
        TT == this.len ? this.next() : (this.len -= TT, this.off += TT)
      }
      forward2(TT) {
        -1 == this.ins ? this.forward(TT) : TT == this.ins ? this.next() : (this.ins -= TT, this.off += TT)
      }
    }
    class sT {
      constructor(TT, wT, NT) {
        this.from = TT, this.to = wT, this.flags = NT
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
        let TT = 7 & this.flags;
        return 7 == TT ? null : TT
      }
      get goalColumn() {
        let TT = this.flags >> 6;
        return 16777215 == TT ? void 0 : TT
      }
      map(TT) {
        let wT, NT, dT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? wT = NT = TT.mapPos(this.from, dT) : (wT = TT.mapPos(this.from, 1), NT = TT.mapPos(this.to, -1)), wT == this.from && NT == this.to ? this : new sT(wT, NT, this.flags)
      }
      extend(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TT,
          NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (TT <= this.anchor && wT >= this.anchor) return aT.range(TT, wT, void 0, void 0, NT);
        let dT = Math.abs(TT - this.anchor) > Math.abs(wT - this.anchor) ? TT : wT;
        return aT.range(this.anchor, dT, void 0, void 0, NT)
      }
      eq(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == TT.anchor && this.head == TT.head && this.goalColumn == TT.goalColumn && (!wT || !this.empty || this.assoc == TT.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(TT) {
        if (!TT || "number" != typeof TT.anchor || "number" != typeof TT.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return aT.range(TT.anchor, TT.head)
      }
      static create(TT, wT, NT) {
        return new sT(TT, wT, NT)
      }
    }
    class aT {
      constructor(TT, wT) {
        this.Am = TT, this.mainIndex = wT
      }
      map(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return TT.empty ? this : aT.create(this.Am.map((NT => NT.map(TT, wT))), this.mainIndex)
      }
      eq(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.Am.length != TT.Am.length || this.mainIndex != TT.mainIndex) return !1;
        for (let NT = 0; NT < this.Am.length; NT++)
          if (!this.Am[NT].eq(TT.Am[NT], wT)) return !1;
        return !0
      }
      get main() {
        return this.Am[this.mainIndex]
      }
      asSingle() {
        return 1 == this.Am.length ? this : new aT([this.main], 0)
      }
      addRange(TT) {
        let wT = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return aT.create([TT].concat(this.Am), wT ? 0 : this.mainIndex + 1)
      }
      replaceRange(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          NT = this.Am.slice();
        return NT[wT] = TT, aT.create(NT, this.mainIndex)
      }
      toJSON() {
        return {
          Am: this.Am.map((TT => TT.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(TT) {
        if (!TT || !Array.isArray(TT.Am) || "number" != typeof TT.main || TT.main >= TT.Am.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new aT(TT.Am.map((TT => sT.fromJSON(TT))), TT.main)
      }
      static single(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TT;
        return new aT([aT.range(TT, wT)], 0)
      }
      static create(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == TT.length) throw new RangeError("A selection needs at least one range");
        for (let NT = 0, dT = 0; dT < TT.length; dT++) {
          let yT = TT[dT];
          if (yT.empty ? yT.from <= NT : yT.from < NT) return aT.normalized(TT.slice(), wT);
          NT = yT.to
        }
        return new aT(TT, wT)
      }
      static cursor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          NT = arguments.length > 2 ? arguments[2] : void 0,
          dT = arguments.length > 3 ? arguments[3] : void 0;
        return sT.create(TT, TT, (0 == wT ? 0 : wT < 0 ? 8 : 16) | (null == NT ? 7 : Math.min(6, NT)) | (null !== dT && void 0 !== dT ? dT : 16777215) << 6)
      }
      static range(TT, wT, NT, dT, yT) {
        let rT = (null !== NT && void 0 !== NT ? NT : 16777215) << 6 | (null == dT ? 7 : Math.min(6, dT));
        return yT || TT == wT || (yT = wT < TT ? 1 : -1), wT < TT ? sT.create(wT, TT, 48 | rT) : sT.create(TT, wT, (yT ? yT < 0 ? 8 : 16 : 0) | rT)
      }
      static normalized(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          NT = TT[wT];
        TT.sort(((TT, wT) => TT.from - wT.from)), wT = TT.indexOf(NT);
        for (let dT = 1; dT < TT.length; dT++) {
          let NT = TT[dT],
            yT = TT[dT - 1];
          if (NT.empty ? NT.from <= yT.to : NT.from < yT.to) {
            let rT = yT.from,
              xT = Math.max(NT.to, yT.to);
            dT <= wT && wT--, TT.splice(--dT, 2, NT.anchor > NT.head ? aT.range(xT, rT) : aT.range(rT, xT))
          }
        }
        return new aT(TT, wT)
      }
    }

    function pT(TT, wT) {
      for (let NT of TT.Am)
        if (NT.to > wT) throw new RangeError("Selection points outside of document")
    }
    let nT = 0;
    class vT {
      constructor(TT, wT, NT, dT, yT) {
        this.combine = TT, this.compareInput = wT, this.compare = NT, this.isStatic = dT, this.id = nT++, this.default = TT([]), this.extensions = "function" == typeof yT ? yT(this) : yT
      }
      get reader() {
        return this
      }
      static define() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new vT(TT.combine || (TT => TT), TT.compareInput || ((TT, wT) => TT === wT), TT.compare || (TT.combine ? (TT, wT) => TT === wT : JT), !!TT.static, TT.enables)
      }
      of(TT) {
        return new OT([], this, 0, TT)
      }
      compute(TT, wT) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new OT(TT, this, 1, wT)
      }
      computeN(TT, wT) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new OT(TT, this, 2, wT)
      }
      from(TT, wT) {
        return wT || (wT = TT => TT), this.compute([TT], (NT => wT(NT.field(TT))))
      }
    }

    function JT(TT, wT) {
      return TT == wT || TT.length == wT.length && TT.every(((TT, NT) => TT === wT[NT]))
    }
    class OT {
      constructor(TT, wT, NT, dT) {
        this.dependencies = TT, this.facet = wT, this.type = NT, this.value = dT, this.id = nT++
      }
      dynamicSlot(TT) {
        var wT;
        let NT = this.value,
          dT = this.facet.compareInput,
          yT = this.id,
          rT = TT[yT] >> 1,
          xT = 2 == this.type,
          YT = !1,
          GT = !1,
          oT = [];
        for (let VT of this.dependencies) "doc" == VT ? YT = !0 : "selection" == VT ? GT = !0 : 0 == (1 & (null !== (wT = TT[VT.id]) && void 0 !== wT ? wT : 1)) && oT.push(TT[VT.id]);
        return {
          create: TT => (TT.values[rT] = NT(TT), 1),
          update(TT, wT) {
            if (YT && wT.docChanged || GT && (wT.docChanged || wT.selection) || ZT(TT, oT)) {
              let wT = NT(TT);
              if (xT ? !CT(wT, TT.values[rT], dT) : !dT(wT, TT.values[rT])) return TT.values[rT] = wT, 1
            }
            return 0
          },
          reconfigure: (TT, wT) => {
            let YT, GT = wT.config.address[yT];
            if (null != GT) {
              let yT = Vw(wT, GT);
              if (this.dependencies.every((NT => NT instanceof vT ? wT.facet(NT) === TT.facet(NT) : !(NT instanceof QT) || wT.field(NT, !1) == TT.field(NT, !1))) || (xT ? CT(YT = NT(TT), yT, dT) : dT(YT = NT(TT), yT))) return TT.values[rT] = yT, 0
            } else YT = NT(TT);
            return TT.values[rT] = YT, 1
          }
        }
      }
    }

    function CT(TT, wT, NT) {
      if (TT.length != wT.length) return !1;
      for (let dT = 0; dT < TT.length; dT++)
        if (!NT(TT[dT], wT[dT])) return !1;
      return !0
    }

    function ZT(TT, wT) {
      let NT = !1;
      for (let dT of wT) 1 & ow(TT, dT) && (NT = !0);
      return NT
    }

    function IT(TT, wT, NT) {
      let dT = NT.map((wT => TT[wT.id])),
        yT = NT.map((TT => TT.type)),
        rT = dT.filter((TT => !(1 & TT))),
        xT = TT[wT.id] >> 1;

      function YT(TT) {
        let NT = [];
        for (let wT = 0; wT < dT.length; wT++) {
          let rT = Vw(TT, dT[wT]);
          if (2 == yT[wT])
            for (let TT of rT) NT.push(TT);
          else NT.push(rT)
        }
        return wT.combine(NT)
      }
      return {
        create(TT) {
          for (let wT of dT) ow(TT, wT);
          return TT.values[xT] = YT(TT), 1
        },
        update(TT, NT) {
          if (!ZT(TT, rT)) return 0;
          let dT = YT(TT);
          return wT.compare(dT, TT.values[xT]) ? 0 : (TT.values[xT] = dT, 1)
        },
        reconfigure(TT, yT) {
          let rT = ZT(TT, dT),
            GT = yT.config.facets[wT.id],
            oT = yT.facet(wT);
          if (GT && !rT && JT(NT, GT)) return TT.values[xT] = oT, 0;
          let VT = YT(TT);
          return wT.compare(VT, oT) ? (TT.values[xT] = oT, 0) : (TT.values[xT] = VT, 1)
        }
      }
    }
    const tT = vT.define({
      static: !0
    });
    class QT {
      constructor(TT, wT, NT, dT, yT) {
        this.id = TT, this.createF = wT, this.updateF = NT, this.compareF = dT, this.spec = yT, this.provides = void 0
      }
      static define(TT) {
        let wT = new QT(nT++, TT.create, TT.update, TT.compare || ((TT, wT) => TT === wT), TT);
        return TT.provide && (wT.provides = TT.provide(wT)), wT
      }
      create(TT) {
        let wT = TT.facet(tT).find((TT => TT.field == this));
        return ((null === wT || void 0 === wT ? void 0 : wT.create) || this.createF)(TT)
      }
      slot(TT) {
        let wT = TT[this.id] >> 1;
        return {
          create: TT => (TT.values[wT] = this.create(TT), 1),
          update: (TT, NT) => {
            let dT = TT.values[wT],
              yT = this.updateF(dT, NT);
            return this.compareF(dT, yT) ? 0 : (TT.values[wT] = yT, 1)
          },
          reconfigure: (TT, NT) => {
            let dT, yT = TT.facet(tT),
              rT = NT.facet(tT);
            return (dT = yT.find((TT => TT.field == this))) && dT != rT.find((TT => TT.field == this)) ? (TT.values[wT] = dT.create(TT), 1) : null != NT.config.address[this.id] ? (TT.values[wT] = NT.field(this), 0) : (TT.values[wT] = this.create(TT), 1)
          }
        }
      }
      init(TT) {
        return [this, tT.of({
          field: this,
          create: TT
        })]
      }
      get extension() {
        return this
      }
    }
    const HT = 4,
      Tw = 3,
      ww = 2,
      Nw = 1;

    function dw(TT) {
      return wT => new rw(wT, TT)
    }
    const yw = {
      highest: dw(0),
      high: dw(Nw),
      default: dw(ww),
      low: dw(Tw),
      lowest: dw(HT)
    };
    class rw {
      constructor(TT, wT) {
        this.inner = TT, this.prec = wT
      }
    }
    class xw {
      of(TT) {
        return new Yw(this, TT)
      }
      reconfigure(TT) {
        return xw.reconfigure.of({
          compartment: this,
          extension: TT
        })
      }
      get(TT) {
        return TT.config.compartments.get(this)
      }
    }
    class Yw {
      constructor(TT, wT) {
        this.compartment = TT, this.inner = wT
      }
    }
    class Gw {
      constructor(TT, wT, NT, dT, yT, rT) {
        for (this.base = TT, this.compartments = wT, this.dynamicSlots = NT, this.address = dT, this.staticValues = yT, this.facets = rT, this.statusTemplate = []; this.statusTemplate.length < NT.length;) this.statusTemplate.push(0)
      }
      staticFacet(TT) {
        let wT = this.address[TT.id];
        return null == wT ? TT.default : this.staticValues[wT >> 1]
      }
      static resolve(TT, wT, NT) {
        let dT = [],
          yT = Object.create(null),
          rT = new Map;
        for (let hT of function(TT, wT, NT) {
            let dT = [
                [],
                [],
                [],
                [],
                []
              ],
              yT = new Map;

            function rT(TT, xT) {
              let YT = yT.get(TT);
              if (null != YT) {
                if (YT <= xT) return;
                let wT = dT[YT].indexOf(TT);
                wT > -1 && dT[YT].splice(wT, 1), TT instanceof Yw && NT.delete(TT.compartment)
              }
              if (yT.set(TT, xT), Array.isArray(TT))
                for (let wT of TT) rT(wT, xT);
              else if (TT instanceof Yw) {
                if (NT.has(TT.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let dT = wT.get(TT.compartment) || TT.inner;
                NT.set(TT.compartment, dT), rT(dT, xT)
              } else if (TT instanceof rw) rT(TT.inner, TT.prec);
              else if (TT instanceof QT) dT[xT].push(TT), TT.provides && rT(TT.provides, xT);
              else if (TT instanceof OT) dT[xT].push(TT), TT.facet.extensions && rT(TT.facet.extensions, ww);
              else {
                let wT = TT.extension;
                if (!wT) throw new Error(`Unrecognized extension value in extension set (${TT}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                rT(wT, xT)
              }
            }
            return rT(TT, ww), dT.reduce(((TT, wT) => TT.concat(wT)))
          }(TT, wT, rT)) hT instanceof QT ? dT.push(hT) : (yT[hT.facet.id] || (yT[hT.facet.id] = [])).push(hT);
        let xT = Object.create(null),
          YT = [],
          GT = [];
        for (let hT of dT) xT[hT.id] = GT.length << 1, GT.push((TT => hT.slot(TT)));
        let oT = null === NT || void 0 === NT ? void 0 : NT.config.facets;
        for (let hT in yT) {
          let TT = yT[hT],
            wT = TT[0].facet,
            dT = oT && oT[hT] || [];
          if (TT.every((TT => 0 == TT.type)))
            if (xT[wT.id] = YT.length << 1 | 1, JT(dT, TT)) YT.push(NT.facet(wT));
            else {
              let dT = wT.combine(TT.map((TT => TT.value)));
              YT.push(NT && wT.compare(dT, NT.facet(wT)) ? NT.facet(wT) : dT)
            }
          else {
            for (let wT of TT) 0 == wT.type ? (xT[wT.id] = YT.length << 1 | 1, YT.push(wT.value)) : (xT[wT.id] = GT.length << 1, GT.push((TT => wT.dynamicSlot(TT))));
            xT[wT.id] = GT.length << 1, GT.push((NT => IT(NT, wT, TT)))
          }
        }
        let VT = GT.map((TT => TT(xT)));
        return new Gw(TT, rT, VT, xT, YT, yT)
      }
    }

    function ow(TT, wT) {
      if (1 & wT) return 2;
      let NT = wT >> 1,
        dT = TT.status[NT];
      if (4 == dT) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & dT) return dT;
      TT.status[NT] = 4;
      let yT = TT.computeSlot(TT, TT.config.dynamicSlots[NT]);
      return TT.status[NT] = 2 | yT
    }

    function Vw(TT, wT) {
      return 1 & wT ? TT.config.staticValues[wT >> 1] : TT.values[wT >> 1]
    }
    const hw = vT.define(),
      mw = vT.define({
        combine: TT => TT.some((TT => TT)),
        static: !0
      }),
      Ww = vT.define({
        combine: TT => TT.length ? TT[0] : void 0,
        static: !0
      }),
      Bw = vT.define(),
      Fw = vT.define(),
      Rw = vT.define(),
      Sw = vT.define({
        combine: TT => !!TT.length && TT[0]
      });
    class Aw {
      constructor(TT, wT) {
        this.type = TT, this.value = wT
      }
      static define() {
        return new Dw
      }
    }
    class Dw {
      of(TT) {
        return new Aw(this, TT)
      }
    }
    class Mw {
      constructor(TT) {
        this.map = TT
      }
      of(TT) {
        return new uw(this, TT)
      }
    }
    class uw {
      constructor(TT, wT) {
        this.type = TT, this.value = wT
      }
      map(TT) {
        let wT = this.type.map(this.value, TT);
        return void 0 === wT ? void 0 : wT == this.value ? this : new uw(this.type, wT)
      }
      is(TT) {
        return this.type == TT
      }
      static define() {
        return new Mw((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (TT => TT))
      }
      static mapEffects(TT, wT) {
        if (!TT.length) return TT;
        let NT = [];
        for (let dT of TT) {
          let TT = dT.map(wT);
          TT && NT.push(TT)
        }
        return NT
      }
    }
    uw.reconfigure = uw.define(), uw.appendConfig = uw.define();
    class fw {
      constructor(TT, wT, NT, dT, yT, rT) {
        this.startState = TT, this.changes = wT, this.selection = NT, this.effects = dT, this.annotations = yT, this.scrollIntoView = rT, this._doc = null, this._state = null, NT && pT(NT, wT.newLength), yT.some((TT => TT.type == fw.time)) || (this.annotations = yT.concat(fw.time.of(Date.now())))
      }
      static create(TT, wT, NT, dT, yT, rT) {
        return new fw(TT, wT, NT, dT, yT, rT)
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
      annotation(TT) {
        for (let wT of this.annotations)
          if (wT.type == TT) return wT.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(TT) {
        let wT = this.annotation(fw.userEvent);
        return !(!wT || !(wT == TT || wT.length > TT.length && wT.slice(0, TT.length) == TT && "." == wT[TT.length]))
      }
    }

    function kw(TT, wT) {
      let NT = [];
      for (let dT = 0, yT = 0;;) {
        let rT, xT;
        if (dT < TT.length && (yT == wT.length || wT[yT] >= TT[dT])) rT = TT[dT++], xT = TT[dT++];
        else {
          if (!(yT < wT.length)) return NT;
          rT = wT[yT++], xT = wT[yT++]
        }!NT.length || NT[NT.length - 1] < rT ? NT.push(rT, xT) : NT[NT.length - 1] < xT && (NT[NT.length - 1] = xT)
      }
    }

    function Xw(TT, wT, NT) {
      var dT;
      let yT, rT, xT;
      return NT ? (yT = wT.changes, rT = iT.empty(wT.changes.length), xT = TT.changes.compose(wT.changes)) : (yT = wT.changes.map(TT.changes), rT = TT.changes.mapDesc(wT.changes, !0), xT = TT.changes.compose(yT)), {
        changes: xT,
        selection: wT.selection ? wT.selection.map(rT) : null === (dT = TT.selection) || void 0 === dT ? void 0 : dT.map(yT),
        effects: uw.mapEffects(TT.effects, yT).concat(uw.mapEffects(wT.effects, rT)),
        annotations: TT.annotations.length ? TT.annotations.concat(wT.annotations) : wT.annotations,
        scrollIntoView: TT.scrollIntoView || wT.scrollIntoView
      }
    }

    function Uw(TT, wT, NT) {
      let dT = wT.selection,
        yT = gw(wT.annotations);
      return wT.userEvent && (yT = yT.concat(fw.userEvent.of(wT.userEvent))), {
        changes: wT.changes instanceof iT ? wT.changes : iT.of(wT.changes || [], NT, TT.facet(Ww)),
        selection: dT && (dT instanceof aT ? dT : aT.single(dT.anchor, dT.head)),
        effects: gw(wT.effects),
        annotations: yT,
        scrollIntoView: !!wT.scrollIntoView
      }
    }

    function lw(TT, wT, NT) {
      let dT = Uw(TT, wT.length ? wT[0] : {}, TT.doc.length);
      wT.length && !1 === wT[0].filter && (NT = !1);
      for (let rT = 1; rT < wT.length; rT++) {
        !1 === wT[rT].filter && (NT = !1);
        let yT = !!wT[rT].sequential;
        dT = Xw(dT, Uw(TT, wT[rT], yT ? dT.changes.newLength : TT.doc.length), yT)
      }
      let yT = fw.create(TT, dT.changes, dT.selection, dT.effects, dT.annotations, dT.scrollIntoView);
      return function(TT) {
        let wT = TT.startState,
          NT = wT.facet(Rw),
          dT = TT;
        for (let yT = NT.length - 1; yT >= 0; yT--) {
          let rT = NT[yT](TT);
          rT && Object.keys(rT).length && (dT = Xw(dT, Uw(wT, rT, TT.changes.newLength), !0))
        }
        return dT == TT ? TT : fw.create(wT, TT.changes, TT.selection, dT.effects, dT.annotations, dT.scrollIntoView)
      }(NT ? function(TT) {
        let wT = TT.startState,
          NT = !0;
        for (let yT of wT.facet(Bw)) {
          let wT = yT(TT);
          if (!1 === wT) {
            NT = !1;
            break
          }
          Array.isArray(wT) && (NT = !0 === NT ? wT : kw(NT, wT))
        }
        if (!0 !== NT) {
          let dT, yT;
          if (!1 === NT) yT = TT.changes.invertedDesc, dT = iT.empty(wT.doc.length);
          else {
            let wT = TT.changes.filter(NT);
            dT = wT.changes, yT = wT.filtered.mapDesc(wT.changes).invertedDesc
          }
          TT = fw.create(wT, dT, TT.selection && TT.selection.map(yT), uw.mapEffects(TT.effects, yT), TT.annotations, TT.scrollIntoView)
        }
        let dT = wT.facet(Fw);
        for (let yT = dT.length - 1; yT >= 0; yT--) {
          let NT = dT[yT](TT);
          TT = NT instanceof fw ? NT : Array.isArray(NT) && 1 == NT.length && NT[0] instanceof fw ? NT[0] : lw(wT, gw(NT), !1)
        }
        return TT
      }(yT) : yT)
    }
    fw.time = Aw.define(), fw.userEvent = Aw.define(), fw.addToHistory = Aw.define(), fw.remote = Aw.define();
    const bw = [];

    function gw(TT) {
      return null == TT ? bw : Array.isArray(TT) ? TT : [TT]
    }
    var ew = function(TT) {
      return TT[TT.Word = 0] = "Word", TT[TT.Space = 1] = "Space", TT[TT.Other = 2] = "Other", TT
    }(ew || (ew = {}));
    const Lw = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let Ew;
    try {
      Ew = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (dN) {}

    function iw(TT) {
      return wT => {
        if (!/\S/.test(wT)) return ew.Space;
        if (function(TT) {
            if (Ew) return Ew.test(TT);
            for (let wT = 0; wT < TT.length; wT++) {
              let NT = TT[wT];
              if (/\w/.test(NT) || NT > "\x80" && (NT.toUpperCase() != NT.toLowerCase() || Lw.test(NT))) return !0
            }
            return !1
          }(wT)) return ew.Word;
        for (let NT = 0; NT < TT.length; NT++)
          if (wT.indexOf(TT[NT]) > -1) return ew.Word;
        return ew.Other
      }
    }
    class Kw {
      constructor(TT, wT, NT, dT, yT, rT) {
        this.config = TT, this.doc = wT, this.selection = NT, this.values = dT, this.status = TT.statusTemplate.slice(), this.computeSlot = yT, rT && (rT._state = this);
        for (let xT = 0; xT < this.config.dynamicSlots.length; xT++) ow(this, xT << 1);
        this.computeSlot = null
      }
      field(TT) {
        let wT = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          NT = this.config.address[TT.id];
        if (null != NT) return ow(this, NT), Vw(this, NT);
        if (wT) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
        return lw(this, wT, !0)
      }
      applyTransaction(TT) {
        let wT, NT = this.config,
          {
            base: dT,
            compartments: yT
          } = NT;
        for (let xT of TT.effects) xT.is(xw.reconfigure) ? (NT && (yT = new Map, NT.compartments.forEach(((TT, wT) => yT.set(wT, TT))), NT = null), yT.set(xT.value.compartment, xT.value.extension)) : xT.is(uw.reconfigure) ? (NT = null, dT = xT.value) : xT.is(uw.appendConfig) && (NT = null, dT = gw(dT).concat(xT.value));
        if (NT) wT = TT.startState.values.slice();
        else {
          NT = Gw.resolve(dT, yT, this), wT = new Kw(NT, this.doc, this.selection, NT.dynamicSlots.map((() => null)), ((TT, wT) => wT.reconfigure(TT, this)), null).values
        }
        let rT = TT.startState.facet(mw) ? TT.newSelection : TT.newSelection.asSingle();
        new Kw(NT, TT.newDoc, rT, wT, ((wT, NT) => NT.update(wT, TT)), TT)
      }
      replaceSelection(TT) {
        return "string" == typeof TT && (TT = this.toText(TT)), this.changeByRange((wT => ({
          changes: {
            from: wT.from,
            to: wT.to,
            insert: TT
          },
          range: aT.cursor(wT.from + TT.length)
        })))
      }
      changeByRange(TT) {
        let wT = this.selection,
          NT = TT(wT.Am[0]),
          dT = this.changes(NT.changes),
          yT = [NT.range],
          rT = gw(NT.effects);
        for (let xT = 1; xT < wT.Am.length; xT++) {
          let NT = TT(wT.Am[xT]),
            YT = this.changes(NT.changes),
            GT = YT.map(dT);
          for (let TT = 0; TT < xT; TT++) yT[TT] = yT[TT].map(GT);
          let oT = dT.mapDesc(YT, !0);
          yT.push(NT.range.map(oT)), dT = dT.compose(GT), rT = uw.mapEffects(rT, GT).concat(uw.mapEffects(gw(NT.effects), oT))
        }
        return {
          changes: dT,
          selection: aT.create(yT, wT.mainIndex),
          effects: rT
        }
      }
      changes() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return TT instanceof iT ? TT : iT.of(TT, this.doc.length, this.facet(Kw.lineSeparator))
      }
      toText(TT) {
        return FT.of(TT.split(this.facet(Kw.lineSeparator) || eT))
      }
      sliceDoc() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(TT, wT, this.lineBreak)
      }
      facet(TT) {
        let wT = this.config.address[TT.id];
        return null == wT ? TT.default : (ow(this, wT), Vw(this, wT))
      }
      toJSON(TT) {
        let wT = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (TT)
          for (let NT in TT) {
            let dT = TT[NT];
            dT instanceof QT && null != this.config.address[dT.id] && (wT[NT] = dT.spec.toJSON(this.field(TT[NT]), this))
          }
        return wT
      }
      static fromJSON(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          NT = arguments.length > 2 ? arguments[2] : void 0;
        if (!TT || "string" != typeof TT.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let dT = [];
        if (NT)
          for (let yT in NT)
            if (Object.prototype.hasOwnProperty.call(TT, yT)) {
              let wT = NT[yT],
                rT = TT[yT];
              dT.push(wT.init((TT => wT.spec.fromJSON(rT, TT))))
            } return Kw.create({
          doc: TT.doc,
          selection: aT.fromJSON(TT.selection),
          extensions: wT.extensions ? dT.concat([wT.extensions]) : dT
        })
      }
      static create() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          wT = Gw.resolve(TT.extensions || [], new Map),
          NT = TT.doc instanceof FT ? TT.doc : FT.of((TT.doc || "").split(wT.staticFacet(Kw.lineSeparator) || eT)),
          dT = TT.selection ? TT.selection instanceof aT ? TT.selection : aT.single(TT.selection.anchor, TT.selection.head) : aT.single(0);
        return pT(dT, NT.length), wT.staticFacet(mw) || (dT = dT.asSingle()), new Kw(wT, NT, dT, wT.dynamicSlots.map((() => null)), ((TT, wT) => wT.create(TT)), null)
      }
      get tabSize() {
        return this.facet(Kw.tabSize)
      }
      get lineBreak() {
        return this.facet(Kw.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(Sw)
      }
      phrase(TT) {
        for (var wT = arguments.length, NT = new Array(wT > 1 ? wT - 1 : 0), dT = 1; dT < wT; dT++) NT[dT - 1] = arguments[dT];
        for (let yT of this.facet(Kw.phrases))
          if (Object.prototype.hasOwnProperty.call(yT, TT)) {
            TT = yT[TT];
            break
          } return NT.length && (TT = TT.replace(/\$(\$|\d*)/g, ((TT, wT) => {
          if ("$" == wT) return "$";
          let dT = +(wT || 1);
          return !dT || dT > NT.length ? TT : NT[dT - 1]
        }))), TT
      }
      languageDataAt(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          dT = [];
        for (let yT of this.facet(hw))
          for (let rT of yT(this, wT, NT)) Object.prototype.hasOwnProperty.call(rT, TT) && dT.push(rT[TT]);
        return dT
      }
      charCategorizer(TT) {
        let wT = this.languageDataAt("wordChars", TT);
        return iw(wT.length ? wT[0] : "")
      }
      wordAt(TT) {
        let {
          text: wT,
          from: NT,
          length: dT
        } = this.doc.lineAt(TT), yT = this.charCategorizer(TT), rT = TT - NT, xT = TT - NT;
        for (; rT > 0;) {
          let TT = UT(wT, rT, !1);
          if (yT(wT.slice(TT, rT)) != ew.Word) break;
          rT = TT
        }
        for (; xT < dT;) {
          let TT = UT(wT, xT);
          if (yT(wT.slice(xT, TT)) != ew.Word) break;
          xT = TT
        }
        return rT == xT ? null : aT.range(rT + NT, xT + NT)
      }
    }

    function jw(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        dT = {};
      for (let yT of TT)
        for (let TT of Object.keys(yT)) {
          let wT = yT[TT],
            rT = dT[TT];
          if (void 0 === rT) dT[TT] = wT;
          else if (rT === wT || void 0 === wT);
          else {
            if (!Object.hasOwnProperty.call(NT, TT)) throw new Error("Config merge conflict for field " + TT);
            dT[TT] = NT[TT](rT, wT)
          }
        }
      for (let yT in wT) void 0 === dT[yT] && (dT[yT] = wT[yT]);
      return dT
    }
    Kw.allowMultipleSelections = mw, Kw.tabSize = vT.define({
      combine: TT => TT.length ? TT[0] : 4
    }), Kw.lineSeparator = Ww, Kw.readOnly = Sw, Kw.phrases = vT.define({
      compare(TT, wT) {
        let NT = Object.keys(TT),
          dT = Object.keys(wT);
        return NT.length == dT.length && NT.every((NT => TT[NT] == wT[NT]))
      }
    }), Kw.languageData = hw, Kw.changeFilter = Bw, Kw.transactionFilter = Fw, Kw.transactionExtender = Rw, xw.reconfigure = uw.define();
    class Pw {
      eq(TT) {
        return this == TT
      }
      range(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TT;
        return zw.create(TT, wT, this)
      }
    }

    function qw(TT, wT) {
      return TT == wT || TT.constructor == wT.constructor && TT.eq(wT)
    }
    Pw.prototype.startSide = Pw.prototype.endSide = 0, Pw.prototype.point = !1, Pw.prototype.mapMode = LT.TrackDel;
    class zw {
      constructor(TT, wT, NT) {
        this.from = TT, this.to = wT, this.value = NT
      }
      static create(TT, wT, NT) {
        return new zw(TT, wT, NT)
      }
    }

    function sw(TT, wT) {
      return TT.from - wT.from || TT.value.startSide - wT.value.startSide
    }
    class aw {
      constructor(TT, wT, NT, dT) {
        this.from = TT, this.to = wT, this.value = NT, this.YdT = dT
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(TT, wT, NT) {
        let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          yT = NT ? this.to : this.from;
        for (let rT = dT, xT = yT.length;;) {
          if (rT == xT) return rT;
          let dT = rT + xT >> 1,
            YT = yT[dT] - TT || (NT ? this.value[dT].endSide : this.value[dT].startSide) - wT;
          if (dT == rT) return YT >= 0 ? rT : xT;
          YT >= 0 ? xT = dT : rT = dT + 1
        }
      }
      between(TT, wT, NT, dT) {
        for (let yT = this.findIndex(wT, -1e9, !0), rT = this.findIndex(NT, 1e9, !1, yT); yT < rT; yT++)
          if (!1 === dT(this.from[yT] + TT, this.to[yT] + TT, this.value[yT])) return !1
      }
      map(TT, wT) {
        let NT = [],
          dT = [],
          yT = [],
          rT = -1,
          xT = -1;
        for (let YT = 0; YT < this.value.length; YT++) {
          let GT, oT, VT = this.value[YT],
            hT = this.from[YT] + TT,
            mT = this.to[YT] + TT;
          if (hT == mT) {
            let TT = wT.mapPos(hT, VT.startSide, VT.mapMode);
            if (null == TT) continue;
            if (GT = oT = TT, VT.startSide != VT.endSide && (oT = wT.mapPos(hT, VT.endSide), oT < GT)) continue
          } else if (GT = wT.mapPos(hT, VT.startSide), oT = wT.mapPos(mT, VT.endSide), GT > oT || GT == oT && VT.startSide > 0 && VT.endSide <= 0) continue;
          (oT - GT || VT.endSide - VT.startSide) < 0 || (rT < 0 && (rT = GT), VT.point && (xT = Math.max(xT, oT - GT)), NT.push(VT), dT.push(GT - rT), yT.push(oT - rT))
        }
        return {
          mapped: NT.length ? new aw(dT, yT, NT, xT) : null,
          pos: rT
        }
      }
    }
    class pw {
      constructor(TT, wT, NT, dT) {
        this.chunkPos = TT, this.chunk = wT, this.nextLayer = NT, this.YdT = dT
      }
      static create(TT, wT, NT, dT) {
        return new pw(TT, wT, NT, dT)
      }
      get length() {
        let TT = this.chunk.length - 1;
        return TT < 0 ? 0 : Math.max(this.chunkEnd(TT), this.nextLayer.length)
      }
      get size() {
        if (this.isEmpty) return 0;
        let TT = this.nextLayer.size;
        for (let wT of this.chunk) TT += wT.value.length;
        return TT
      }
      chunkEnd(TT) {
        return this.chunkPos[TT] + this.chunk[TT].length
      }
      update(TT) {
        let {
          add: wT = [],
          sort: NT = !1,
          filterFrom: dT = 0,
          filterTo: yT = this.length
        } = TT, rT = TT.filter;
        if (0 == wT.length && !rT) return this;
        if (NT && (wT = wT.slice().sort(sw)), this.isEmpty) return wT.length ? pw.of(wT) : this;
        let xT = new Jw(this, null, -1).goto(0),
          YT = 0,
          GT = [],
          oT = new nw;
        for (; xT.value || YT < wT.length;)
          if (YT < wT.length && (xT.from - wT[YT].from || xT.startSide - wT[YT].value.startSide) >= 0) {
            let TT = wT[YT++];
            oT.addInner(TT.from, TT.to, TT.value) || GT.push(TT)
          } else 1 == xT.rangeIndex && xT.chunkIndex < this.chunk.length && (YT == wT.length || this.chunkEnd(xT.chunkIndex) < wT[YT].from) && (!rT || dT > this.chunkEnd(xT.chunkIndex) || yT < this.chunkPos[xT.chunkIndex]) && oT.addChunk(this.chunkPos[xT.chunkIndex], this.chunk[xT.chunkIndex]) ? xT.nextChunk() : ((!rT || dT > xT.to || yT < xT.from || rT(xT.from, xT.to, xT.value)) && (oT.addInner(xT.from, xT.to, xT.value) || GT.push(zw.create(xT.from, xT.to, xT.value))), xT.next());
        return oT.finishInner(this.nextLayer.isEmpty && !GT.length ? pw.empty : this.nextLayer.update({
          add: GT,
          filter: rT,
          filterFrom: dT,
          filterTo: yT
        }))
      }
      map(TT) {
        if (TT.empty || this.isEmpty) return this;
        let wT = [],
          NT = [],
          dT = -1;
        for (let rT = 0; rT < this.chunk.length; rT++) {
          let yT = this.chunkPos[rT],
            xT = this.chunk[rT],
            YT = TT.touchesRange(yT, yT + xT.length);
          if (!1 === YT) dT = Math.max(dT, xT.YdT), wT.push(xT), NT.push(TT.mapPos(yT));
          else if (!0 === YT) {
            let {
              mapped: rT,
              pos: YT
            } = xT.map(yT, TT);
            rT && (dT = Math.max(dT, rT.YdT), wT.push(rT), NT.push(YT))
          }
        }
        let yT = this.nextLayer.map(TT);
        return 0 == wT.length ? yT : new pw(NT, wT, yT || pw.empty, dT)
      }
      between(TT, wT, NT) {
        if (!this.isEmpty) {
          for (let dT = 0; dT < this.chunk.length; dT++) {
            let yT = this.chunkPos[dT],
              rT = this.chunk[dT];
            if (wT >= yT && TT <= yT + rT.length && !1 === rT.between(yT, TT - yT, wT - yT, NT)) return
          }
          this.nextLayer.between(TT, wT, NT)
        }
      }
      iter() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return Ow.from([this]).goto(TT)
      }
      get isEmpty() {
        return this.nextLayer == this
      }
      static iter(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Ow.from(TT).goto(wT)
      }
      static compare(TT, wT, NT, dT) {
        let yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          rT = TT.filter((TT => TT.YdT > 0 || !TT.isEmpty && TT.YdT >= yT)),
          xT = wT.filter((TT => TT.YdT > 0 || !TT.isEmpty && TT.YdT >= yT)),
          YT = vw(rT, xT, NT),
          GT = new Zw(rT, YT, yT),
          oT = new Zw(xT, YT, yT);
        NT.iterGaps(((TT, wT, NT) => Iw(GT, TT, oT, wT, NT, dT))), NT.empty && 0 == NT.length && Iw(GT, 0, oT, 0, 0, dT)
      }
      static eq(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          dT = arguments.length > 3 ? arguments[3] : void 0;
        null == dT && (dT = 999999999);
        let yT = TT.filter((TT => !TT.isEmpty && wT.indexOf(TT) < 0)),
          rT = wT.filter((wT => !wT.isEmpty && TT.indexOf(wT) < 0));
        if (yT.length != rT.length) return !1;
        if (!yT.length) return !0;
        let xT = vw(yT, rT),
          YT = new Zw(yT, xT, 0).goto(NT),
          GT = new Zw(rT, xT, 0).goto(NT);
        for (;;) {
          if (YT.to != GT.to || !tw(YT.active, GT.active) || YT.point && (!GT.point || !qw(YT.point, GT.point))) return !1;
          if (YT.to > dT) return !0;
          YT.next(), GT.next()
        }
      }
      static spans(TT, wT, NT, dT) {
        let yT = new Zw(TT, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(wT),
          rT = wT,
          xT = yT.openStart;
        for (;;) {
          let TT = Math.min(yT.to, NT);
          if (yT.point) {
            let NT = yT.activeForPoint(yT.to),
              YT = yT.pointFrom < wT ? NT.length + 1 : yT.point.startSide < 0 ? NT.length : Math.min(NT.length, xT);
            dT.point(rT, TT, yT.point, NT, YT, yT.pointRank), xT = Math.min(yT.openEnd(TT), NT.length)
          } else TT > rT && (dT.span(rT, TT, yT.active, xT), xT = yT.openEnd(TT));
          if (yT.to > NT) return xT + (yT.point && yT.to > NT ? 1 : 0);
          rT = yT.to, yT.next()
        }
      }
      static of (TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          NT = new nw;
        for (let dT of TT instanceof zw ? [TT] : wT ? function(TT) {
            if (TT.length > 1)
              for (let wT = TT[0], NT = 1; NT < TT.length; NT++) {
                let dT = TT[NT];
                if (sw(wT, dT) > 0) return TT.slice().sort(sw);
                wT = dT
              }
            return TT
          }(TT) : TT) NT.add(dT.from, dT.to, dT.value);
        return NT.finish()
      }
      static join(TT) {
        if (!TT.length) return pw.empty;
        let wT = TT[TT.length - 1];
        for (let NT = TT.length - 2; NT >= 0; NT--)
          for (let dT = TT[NT]; dT != pw.empty; dT = dT.nextLayer) wT = new pw(dT.chunkPos, dT.chunk, wT, Math.max(dT.YdT, wT.YdT));
        return wT
      }
    }
    pw.empty = new pw([], [], null, -1), pw.empty.nextLayer = pw.empty;
    class nw {
      finishChunk(TT) {
        this.chunks.push(new aw(this.from, this.to, this.value, this.YdT)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.YdT), this.YdT = -1, TT && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.YdT = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(TT, wT, NT) {
        this.addInner(TT, wT, NT) || (this.nextLayer || (this.nextLayer = new nw)).add(TT, wT, NT)
      }
      addInner(TT, wT, NT) {
        let dT = TT - this.lastTo || NT.startSide - this.last.endSide;
        if (dT <= 0 && (TT - this.lastFrom || NT.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(dT < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = TT), this.from.push(TT - this.chunkStart), this.to.push(wT - this.chunkStart), this.last = NT, this.lastFrom = TT, this.lastTo = wT, this.value.push(NT), NT.point && (this.YdT = Math.max(this.YdT, wT - TT)), !0)
      }
      addChunk(TT, wT) {
        if ((TT - this.lastTo || wT.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, wT.YdT), this.chunks.push(wT), this.chunkPos.push(TT);
        let NT = wT.value.length - 1;
        return this.last = wT.value[NT], this.lastFrom = wT.from[NT] + TT, this.lastTo = wT.to[NT] + TT, !0
      }
      finish() {
        return this.finishInner(pw.empty)
      }
      finishInner(TT) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return TT;
        let wT = pw.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(TT) : TT, this.setMaxPoint);
        return this.from = null, wT
      }
    }

    function vw(TT, wT, NT) {
      let dT = new Map;
      for (let rT of TT)
        for (let TT = 0; TT < rT.chunk.length; TT++) rT.chunk[TT].YdT <= 0 && dT.set(rT.chunk[TT], rT.chunkPos[TT]);
      let yT = new Set;
      for (let rT of wT)
        for (let TT = 0; TT < rT.chunk.length; TT++) {
          let wT = dT.get(rT.chunk[TT]);
          null == wT || (NT ? NT.mapPos(wT) : wT) != rT.chunkPos[TT] || (null === NT || void 0 === NT ? void 0 : NT.touchesRange(wT, wT + rT.chunk[TT].length)) || yT.add(rT.chunk[TT])
        }
      return yT
    }
    class Jw {
      constructor(TT, wT, NT) {
        let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = TT, this.skip = wT, this.GdT = NT, this.rank = dT
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(TT, wT, !1), this
      }
      gotoInner(TT, wT, NT) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let wT = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(wT) || this.layer.chunkEnd(this.chunkIndex) < TT || wT.YdT < this.GdT)) break;
          this.chunkIndex++, NT = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let dT = this.layer.chunk[this.chunkIndex].findIndex(TT - this.layer.chunkPos[this.chunkIndex], wT, !0);
          (!NT || this.rangeIndex < dT) && this.setRangeIndex(dT)
        }
        this.next()
      }
      forward(TT, wT) {
        (this.to - TT || this.endSide - wT) < 0 && this.gotoInner(TT, wT, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let TT = this.layer.chunkPos[this.chunkIndex],
              wT = this.layer.chunk[this.chunkIndex],
              NT = TT + wT.from[this.rangeIndex];
            if (this.from = NT, this.to = TT + wT.to[this.rangeIndex], this.value = wT.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.GdT < 0 || this.value.point && this.to - this.from >= this.GdT) break
          }
        }
      }
      setRangeIndex(TT) {
        if (TT == this.layer.chunk[this.chunkIndex].value.length) {
          if (this.chunkIndex++, this.skip)
            for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
          this.rangeIndex = 0
        } else this.rangeIndex = TT
      }
      nextChunk() {
        this.chunkIndex++, this.rangeIndex = 0, this.next()
      }
      compare(TT) {
        return this.from - TT.from || this.startSide - TT.startSide || this.rank - TT.rank || this.to - TT.to || this.endSide - TT.endSide
      }
    }
    class Ow {
      constructor(TT) {
        this.heap = TT
      }
      static from(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          dT = [];
        for (let yT = 0; yT < TT.length; yT++)
          for (let rT = TT[yT]; !rT.isEmpty; rT = rT.nextLayer) rT.YdT >= NT && dT.push(new Jw(rT, wT, NT, yT));
        return 1 == dT.length ? dT[0] : new Ow(dT)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let NT of this.heap) NT.goto(TT, wT);
        for (let NT = this.heap.length >> 1; NT >= 0; NT--) Cw(this.heap, NT);
        return this.next(), this
      }
      forward(TT, wT) {
        for (let NT of this.heap) NT.forward(TT, wT);
        for (let NT = this.heap.length >> 1; NT >= 0; NT--) Cw(this.heap, NT);
        (this.to - TT || this.value.endSide - wT) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let TT = this.heap[0];
          this.from = TT.from, this.to = TT.to, this.value = TT.value, this.rank = TT.rank, TT.value && TT.next(), Cw(this.heap, 0)
        }
      }
    }

    function Cw(TT, wT) {
      for (let NT = TT[wT];;) {
        let dT = 1 + (wT << 1);
        if (dT >= TT.length) break;
        let yT = TT[dT];
        if (dT + 1 < TT.length && yT.compare(TT[dT + 1]) >= 0 && (yT = TT[dT + 1], dT++), NT.compare(yT) < 0) break;
        TT[dT] = NT, TT[wT] = yT, wT = dT
      }
    }
    class Zw {
      constructor(TT, wT, NT) {
        this.GdT = NT, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = Ow.from(TT, wT, NT)
      }
      goto(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(TT, wT), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = TT, this.endSide = wT, this.openStart = -1, this.next(), this
      }
      forward(TT, wT) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - TT || this.active[this.minActive].endSide - wT) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(TT, wT)
      }
      removeActive(TT) {
        Qw(this.active, TT), Qw(this.activeTo, TT), Qw(this.activeRank, TT), this.minActive = TN(this.active, this.activeTo)
      }
      addActive(TT) {
        let wT = 0,
          {
            value: NT,
            to: dT,
            rank: yT
          } = this.cursor;
        for (; wT < this.activeRank.length && (yT - this.activeRank[wT] || dT - this.activeTo[wT]) > 0;) wT++;
        Hw(this.active, wT, NT), Hw(this.activeTo, wT, dT), Hw(this.activeRank, wT, yT), TT && Hw(TT, wT, this.cursor.from), this.minActive = TN(this.active, this.activeTo)
      }
      next() {
        let TT = this.to,
          wT = this.point;
        this.point = null;
        let NT = this.openStart < 0 ? [] : null;
        for (;;) {
          let dT = this.minActive;
          if (dT > -1 && (this.activeTo[dT] - this.cursor.from || this.active[dT].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[dT] > TT) {
              this.to = this.activeTo[dT], this.endSide = this.active[dT].endSide;
              break
            }
            this.removeActive(dT), NT && Qw(NT, dT)
          } else {
            if (!this.cursor.value) {
              this.to = this.endSide = 1e9;
              break
            }
            if (this.cursor.from > TT) {
              this.to = this.cursor.from, this.endSide = this.cursor.startSide;
              break
            } {
              let TT = this.cursor.value;
              if (TT.point) {
                if (!(wT && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = TT, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = TT.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(NT), this.cursor.next()
            }
          }
        }
        if (NT) {
          this.openStart = 0;
          for (let wT = NT.length - 1; wT >= 0 && NT[wT] < TT; wT--) this.openStart++
        }
      }
      activeForPoint(TT) {
        if (!this.active.length) return this.active;
        let wT = [];
        for (let NT = this.active.length - 1; NT >= 0 && !(this.activeRank[NT] < this.pointRank); NT--)(this.activeTo[NT] > TT || this.activeTo[NT] == TT && this.active[NT].endSide >= this.point.endSide) && wT.push(this.active[NT]);
        return wT.reverse()
      }
      openEnd(TT) {
        let wT = 0;
        for (let NT = this.activeTo.length - 1; NT >= 0 && this.activeTo[NT] > TT; NT--) wT++;
        return wT
      }
    }

    function Iw(TT, wT, NT, dT, yT, rT) {
      TT.goto(wT), NT.goto(dT);
      let xT = dT + yT,
        YT = dT,
        GT = dT - wT,
        oT = !!rT.boundChange;
      for (let VT = !1;;) {
        let wT = TT.to + GT - NT.to,
          dT = wT || TT.endSide - NT.endSide,
          yT = dT < 0 ? TT.to + GT : NT.to,
          hT = Math.min(yT, xT);
        if (TT.point || NT.point ? (TT.point && NT.point && qw(TT.point, NT.point) && tw(TT.activeForPoint(TT.to), NT.activeForPoint(NT.to)) || rT.comparePoint(YT, hT, TT.point, NT.point), VT = !1) : (VT && rT.boundChange(YT), hT > YT && !tw(TT.active, NT.active) && rT.compareRange(YT, hT, TT.active, NT.active), oT && hT < xT && (wT || TT.openEnd(yT) != NT.openEnd(yT)) && (VT = !0)), yT > xT) break;
        YT = yT, dT <= 0 && TT.next(), dT >= 0 && NT.next()
      }
    }

    function tw(TT, wT) {
      if (TT.length != wT.length) return !1;
      for (let NT = 0; NT < TT.length; NT++)
        if (TT[NT] != wT[NT] && !qw(TT[NT], wT[NT])) return !1;
      return !0
    }

    function Qw(TT, wT) {
      for (let NT = wT, dT = TT.length - 1; NT < dT; NT++) TT[NT] = TT[NT + 1];
      TT.pop()
    }

    function Hw(TT, wT, NT) {
      for (let dT = TT.length - 1; dT >= wT; dT--) TT[dT + 1] = TT[dT];
      TT[wT] = NT
    }

    function TN(TT, wT) {
      let NT = -1,
        dT = 1e9;
      for (let yT = 0; yT < wT.length; yT++)(wT[yT] - dT || TT[yT].endSide - TT[NT].endSide) < 0 && (NT = yT, dT = wT[yT]);
      return NT
    }

    function wN(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TT.length,
        dT = 0;
      for (let yT = 0; yT < NT && yT < TT.length;) 9 == TT.charCodeAt(yT) ? (dT += wT - dT % wT, yT++) : (dT++, yT = UT(TT, yT));
      return dT
    }

    function NN(TT, wT, NT, dT) {
      for (let yT = 0, rT = 0;;) {
        if (rT >= wT) return yT;
        if (yT == TT.length) break;
        rT += 9 == TT.charCodeAt(yT) ? NT - rT % NT : 1, yT = UT(TT, yT)
      }
      return !0 === dT ? -1 : TT.length
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);