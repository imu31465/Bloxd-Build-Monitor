export const id = 351;
export const ids = [351];
export const modules = {
  54799: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => eQ,
      g: () => gY,
      ChangeSet: () => zY,
      h: () => wQ,
      k: () => NY,
      o: () => iQ,
      r: () => nY,
      t: () => dY,
      v: () => HQ,
      z: () => NQ,
      y: () => IQ,
      B: () => OQ,
      F: () => AQ,
      G: () => JY,
      H: () => FY,
      L: () => LQ,
      O: () => jY,
      Q: () => hY,
      T: () => uQ,
      W: () => Yb,
      X: () => rY,
      Z: () => Qb,
      $: () => cY
    });
    let lY = [],
      HY = [];

    function vY(YY) {
      if (YY < 768) return !1;
      for (let QY = 0, bY = lY.length;;) {
        let vY = QY + bY >> 1;
        if (YY < lY[vY]) bY = vY;
        else {
          if (!(YY >= HY[vY])) return !0;
          QY = vY + 1
        }
        if (QY == bY) return !1
      }
    }

    function qY(YY) {
      return YY >= 127462 && YY <= 127487
    }(() => {
      let YY = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map((YY => YY ? parseInt(YY, 36) : 1));
      for (let QY = 0, bY = 0; QY < YY.length; QY++)(QY % 2 ? HY : lY).push(bY += YY[QY])
    })();
    const BY = 8205;

    function VY(YY, QY) {
      return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? yY : pY)(YY, QY, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function yY(YY, QY, bY) {
      if (QY == YY.length) return QY;
      QY && fY(YY.charCodeAt(QY)) && CY(YY.charCodeAt(QY - 1)) && QY--;
      let lY = ZY(YY, QY);
      for (QY += oY(lY); QY < YY.length;) {
        let HY = ZY(YY, QY);
        if (lY == BY || HY == BY || bY && vY(HY)) QY += oY(HY), lY = HY;
        else {
          if (!qY(HY)) break;
          {
            let bY = 0,
              lY = QY - 2;
            for (; lY >= 0 && qY(ZY(YY, lY));) bY++, lY -= 2;
            if (bY % 2 == 0) break;
            QY += 2
          }
        }
      }
      return QY
    }

    function pY(YY, QY, bY) {
      for (; QY > 0;) {
        let lY = yY(YY, QY - 2, bY);
        if (lY < QY) return lY;
        QY--
      }
      return 0
    }

    function ZY(YY, QY) {
      let bY = YY.charCodeAt(QY);
      if (!CY(bY) || QY + 1 == YY.length) return bY;
      let lY = YY.charCodeAt(QY + 1);
      return fY(lY) ? lY - 56320 + (bY - 55296 << 10) + 65536 : bY
    }

    function fY(YY) {
      return YY >= 56320 && YY < 57344
    }

    function CY(YY) {
      return YY >= 55296 && YY < 56320
    }

    function oY(YY) {
      return YY < 65536 ? 1 : 2
    }
    class FY {
      lineAt(YY) {
        if (YY < 0 || YY > this.length) throw new RangeError(`Invalid position ${YY} in document of length ${this.length}`);
        return this.lineInner(YY, !1, 1, 0)
      }
      line(YY) {
        if (YY < 1 || YY > this.lines) throw new RangeError(`Invalid line number ${YY} in ${this.lines}-line document`);
        return this.lineInner(YY, !0, 1, 0)
      }
      replace(YY, QY, bY) {
        [YY, QY] = PY(this, YY, QY);
        let lY = [];
        return this.decompose(0, YY, lY, 2), bY.length && bY.decompose(0, bY.length, lY, 3), this.decompose(QY, this.length, lY, 1), KY.from(lY, this.length - (QY - YY) + bY.length)
      }
      append(YY) {
        return this.replace(this.length, this.length, YY)
      }
      slice(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        [YY, QY] = PY(this, YY, QY);
        let bY = [];
        return this.decompose(YY, QY, bY, 0), KY.from(bY, QY - YY)
      }
      eq(YY) {
        if (YY == this) return !0;
        if (YY.length != this.length || YY.lines != this.lines) return !1;
        let QY = this.scanIdentical(YY, 1),
          bY = this.length - this.scanIdentical(YY, -1),
          lY = new GY(this),
          HY = new GY(YY);
        for (let vY = QY, qY = QY;;) {
          if (lY.next(vY), HY.next(vY), vY = 0, lY.lineBreak != HY.lineBreak || lY.done != HY.done || lY.value != HY.value) return !1;
          if (qY += lY.value.length, lY.done || qY >= bY) return !0
        }
      }
      iter() {
        return new GY(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
      }
      iterRange(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
        return new AY(this, YY, QY)
      }
      iterLines(YY, QY) {
        let bY;
        if (null == YY) bY = this.iter();
        else {
          null == QY && (QY = this.lines + 1);
          let lY = this.line(YY).from;
          bY = this.iterRange(lY, Math.max(lY, QY == this.lines + 1 ? this.length : QY <= 1 ? 0 : this.line(QY - 1).to))
        }
        return new LY(bY)
      }
      toString() {
        return this.sliceString(0)
      }
      toJSON() {
        let YY = [];
        return this.flatten(YY), YY
      }
      constructor() {}
      static of (YY) {
        if (0 == YY.length) throw new RangeError("A document must have at least one line");
        return 1 != YY.length || YY[0] ? YY.length <= 32 ? new xY(YY) : KY.from(xY.split(YY, [])) : FY.empty
      }
    }
    class xY extends FY {
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(YY) {
          let QY = -1;
          for (let bY of YY) QY += bY.length + 1;
          return QY
        }(YY);
        super(), this.text = YY, this.length = QY
      }
      get lines() {
        return this.text.length
      }
      get children() {
        return null
      }
      lineInner(YY, QY, bY, lY) {
        for (let HY = 0;; HY++) {
          let vY = this.text[HY],
            qY = lY + vY.length;
          if ((QY ? bY : qY) >= YY) return new mY(lY, qY, bY, vY);
          lY = qY + 1, bY++
        }
      }
      decompose(YY, QY, bY, lY) {
        let HY = YY <= 0 && QY >= this.length ? this : new xY(DY(this.text, YY, QY), Math.min(QY, this.length) - Math.max(0, YY));
        if (1 & lY) {
          let YY = bY.pop(),
            QY = eY(HY.text, YY.text.slice(), 0, HY.length);
          if (QY.length <= 32) bY.push(new xY(QY, YY.length + HY.length));
          else {
            let YY = QY.length >> 1;
            bY.push(new xY(QY.slice(0, YY)), new xY(QY.slice(YY)))
          }
        } else bY.push(HY)
      }
      replace(YY, QY, bY) {
        if (!(bY instanceof xY)) return super.replace(YY, QY, bY);
        [YY, QY] = PY(this, YY, QY);
        let lY = eY(this.text, eY(bY.text, DY(this.text, 0, YY)), QY),
          HY = this.length + bY.length - (QY - YY);
        return lY.length <= 32 ? new xY(lY, HY) : KY.from(xY.split(lY, []), HY)
      }
      sliceString(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [YY, QY] = PY(this, YY, QY);
        let lY = "";
        for (let HY = 0, vY = 0; HY <= QY && vY < this.text.length; vY++) {
          let qY = this.text[vY],
            BY = HY + qY.length;
          HY > YY && vY && (lY += bY), YY < BY && QY > HY && (lY += qY.slice(Math.max(0, YY - HY), QY - HY)), HY = BY + 1
        }
        return lY
      }
      flatten(YY) {
        for (let QY of this.text) YY.push(QY)
      }
      scanIdentical() {
        return 0
      }
      static split(YY, QY) {
        let bY = [],
          lY = -1;
        for (let HY of YY) bY.push(HY), lY += HY.length + 1, 32 == bY.length && (QY.push(new xY(bY, lY)), bY = [], lY = -1);
        return lY > -1 && QY.push(new xY(bY, lY)), QY
      }
    }
    class KY extends FY {
      constructor(YY, QY) {
        super(), this.children = YY, this.length = QY, this.lines = 0;
        for (let bY of YY) this.lines += bY.lines
      }
      lineInner(YY, QY, bY, lY) {
        for (let HY = 0;; HY++) {
          let vY = this.children[HY],
            qY = lY + vY.length,
            BY = bY + vY.lines - 1;
          if ((QY ? BY : qY) >= YY) return vY.lineInner(YY, QY, bY, lY);
          lY = qY + 1, bY = BY + 1
        }
      }
      decompose(YY, QY, bY, lY) {
        for (let HY = 0, vY = 0; vY <= QY && HY < this.children.length; HY++) {
          let qY = this.children[HY],
            BY = vY + qY.length;
          if (YY <= BY && QY >= vY) {
            let HY = lY & ((vY <= YY ? 1 : 0) | (BY >= QY ? 2 : 0));
            vY >= YY && BY <= QY && !HY ? bY.push(qY) : qY.decompose(YY - vY, QY - vY, bY, HY)
          }
          vY = BY + 1
        }
      }
      replace(YY, QY, bY) {
        if ([YY, QY] = PY(this, YY, QY), bY.lines < this.lines)
          for (let lY = 0, HY = 0; lY < this.children.length; lY++) {
            let vY = this.children[lY],
              qY = HY + vY.length;
            if (YY >= HY && QY <= qY) {
              let BY = vY.replace(YY - HY, QY - HY, bY),
                VY = this.lines - vY.lines + BY.lines;
              if (BY.lines < VY >> 4 && BY.lines > VY >> 6) {
                let HY = this.children.slice();
                return HY[lY] = BY, new KY(HY, this.length - (QY - YY) + bY.length)
              }
              return super.replace(HY, qY, BY)
            }
            HY = qY + 1
          }
        return super.replace(YY, QY, bY)
      }
      sliceString(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
          bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
        [YY, QY] = PY(this, YY, QY);
        let lY = "";
        for (let HY = 0, vY = 0; HY < this.children.length && vY <= QY; HY++) {
          let qY = this.children[HY],
            BY = vY + qY.length;
          vY > YY && HY && (lY += bY), YY < BY && QY > vY && (lY += qY.sliceString(YY - vY, QY - vY, bY)), vY = BY + 1
        }
        return lY
      }
      flatten(YY) {
        for (let QY of this.children) QY.flatten(YY)
      }
      scanIdentical(YY, QY) {
        if (!(YY instanceof KY)) return 0;
        let bY = 0,
          [lY, HY, vY, qY] = QY > 0 ? [0, 0, this.children.length, YY.children.length] : [this.children.length - 1, YY.children.length - 1, -1, -1];
        for (;; lY += QY, HY += QY) {
          if (lY == vY || HY == qY) return bY;
          let BY = this.children[lY],
            VY = YY.children[HY];
          if (BY != VY) return bY + BY.scanIdentical(VY, QY);
          bY += BY.length + 1
        }
      }
      static from(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YY.reduce(((YY, QY) => YY + QY.length + 1), -1),
          bY = 0;
        for (let fY of YY) bY += fY.lines;
        if (bY < 32) {
          let bY = [];
          for (let QY of YY) QY.flatten(bY);
          return new xY(bY, QY)
        }
        let lY = Math.max(32, bY >> 5),
          HY = lY << 1,
          vY = lY >> 1,
          qY = [],
          BY = 0,
          VY = -1,
          yY = [];

        function pY(YY) {
          let QY;
          if (YY.lines > HY && YY instanceof KY)
            for (let bY of YY.children) pY(bY);
          else YY.lines > vY && (BY > vY || !BY) ? (ZY(), qY.push(YY)) : YY instanceof xY && BY && (QY = yY[yY.length - 1]) instanceof xY && YY.lines + QY.lines <= 32 ? (BY += YY.lines, VY += YY.length + 1, yY[yY.length - 1] = new xY(QY.text.concat(YY.text), QY.length + 1 + YY.length)) : (BY + YY.lines > lY && ZY(), BY += YY.lines, VY += YY.length + 1, yY.push(YY))
        }

        function ZY() {
          0 != BY && (qY.push(1 == yY.length ? yY[0] : KY.from(yY, VY)), VY = -1, BY = yY.length = 0)
        }
        for (let fY of YY) pY(fY);
        return ZY(), 1 == qY.length ? qY[0] : new KY(qY, QY)
      }
    }

    function eY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
      for (let HY = 0, vY = 0, qY = !0; vY < YY.length && HY <= lY; vY++) {
        let BY = YY[vY],
          VY = HY + BY.length;
        VY >= bY && (VY > lY && (BY = BY.slice(0, lY - HY)), HY < bY && (BY = BY.slice(bY - HY)), qY ? (QY[QY.length - 1] += BY, qY = !1) : QY.push(BY)), HY = VY + 1
      }
      return QY
    }

    function DY(YY, QY, bY) {
      return eY(YY, [""], QY, bY)
    }
    FY.empty = new xY([""], 0);
    class GY {
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.dir = QY, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [YY], this.offsets = [QY > 0 ? 1 : (YY instanceof xY ? YY.text.length : YY.children.length) << 1]
      }
      nextInner(YY, QY) {
        for (this.done = this.lineBreak = !1;;) {
          let bY = this.nodes.length - 1,
            lY = this.nodes[bY],
            HY = this.offsets[bY],
            vY = HY >> 1,
            qY = lY instanceof xY ? lY.text.length : lY.children.length;
          if (vY == (QY > 0 ? qY : 0)) {
            if (0 == bY) return this.done = !0, this.value = "", this;
            QY > 0 && this.offsets[bY - 1]++, this.nodes.pop(), this.offsets.pop()
          } else if ((1 & HY) == (QY > 0 ? 0 : 1)) {
            if (this.offsets[bY] += QY, 0 == YY) return this.lineBreak = !0, this.value = "\n", this;
            YY--
          } else if (lY instanceof xY) {
            let HY = lY.text[vY + (QY < 0 ? -1 : 0)];
            if (this.offsets[bY] += QY, HY.length > Math.max(0, YY)) return this.value = 0 == YY ? HY : QY > 0 ? HY.slice(YY) : HY.slice(0, HY.length - YY), this;
            YY -= HY.length
          } else {
            let HY = lY.children[vY + (QY < 0 ? -1 : 0)];
            YY > HY.length ? (YY -= HY.length, this.offsets[bY] += QY) : (QY < 0 && this.offsets[bY]--, this.nodes.push(HY), this.offsets.push(QY > 0 ? 1 : (HY instanceof xY ? HY.text.length : HY.children.length) << 1))
          }
        }
      }
      next() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return YY < 0 && (this.nextInner(-YY, -this.dir), YY = this.value.length), this.nextInner(YY, this.dir)
      }
    }
    class AY {
      constructor(YY, QY, bY) {
        this.value = "", this.done = !1, this.cursor = new GY(YY, QY > bY ? -1 : 1), this.pos = QY > bY ? YY.length : 0, this.from = Math.min(QY, bY), this.to = Math.max(QY, bY)
      }
      nextInner(YY, QY) {
        if (QY < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
        YY += Math.max(0, QY < 0 ? this.pos - this.to : this.from - this.pos);
        let bY = QY < 0 ? this.pos - this.from : this.to - this.pos;
        YY > bY && (YY = bY), bY -= YY;
        let {
          value: lY
        } = this.cursor.next(YY);
        return this.pos += (lY.length + YY) * QY, this.value = lY.length <= bY ? lY : QY < 0 ? lY.slice(lY.length - bY) : lY.slice(0, bY), this.done = !this.value, this
      }
      next() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return YY < 0 ? YY = Math.max(YY, this.from - this.pos) : YY > 0 && (YY = Math.min(YY, this.to - this.pos)), this.nextInner(YY, this.cursor.dir)
      }
      get lineBreak() {
        return this.cursor.lineBreak && "" != this.value
      }
    }
    class LY {
      constructor(YY) {
        this.inner = YY, this.afterBreak = !0, this.value = "", this.done = !1
      }
      next() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          {
            done: QY,
            lineBreak: bY,
            value: lY
          } = this.inner.next(YY);
        return QY && this.afterBreak ? (this.value = "", this.afterBreak = !1) : QY ? (this.done = !0, this.value = "") : bY ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = lY, this.afterBreak = !1), this
      }
      get lineBreak() {
        return !1
      }
    }
    "undefined" != typeof Symbol && (FY.prototype[Symbol.iterator] = function() {
      return this.iter()
    }, GY.prototype[Symbol.iterator] = AY.prototype[Symbol.iterator] = LY.prototype[Symbol.iterator] = function() {
      return this
    });
    class mY {
      constructor(YY, QY, bY, lY) {
        this.from = YY, this.to = QY, this.number = bY, this.text = lY
      }
      get length() {
        return this.to - this.from
      }
    }

    function PY(YY, QY, bY) {
      return [QY = Math.max(0, Math.min(YY.length, QY)), Math.max(QY, Math.min(YY.length, bY))]
    }

    function rY(YY, QY) {
      return VY(YY, QY, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
    }

    function jY(YY, QY) {
      let bY = YY.charCodeAt(QY);
      if (!((lY = bY) >= 55296 && lY < 56320) || QY + 1 == YY.length) return bY;
      var lY;
      let HY = YY.charCodeAt(QY + 1);
      return function(YY) {
        return YY >= 56320 && YY < 57344
      }(HY) ? HY - 56320 + (bY - 55296 << 10) + 65536 : bY
    }

    function cY(YY) {
      return YY <= 65535 ? String.fromCharCode(YY) : (YY -= 65536, String.fromCharCode(55296 + (YY >> 10), 56320 + (1023 & YY)))
    }

    function hY(YY) {
      return YY < 65536 ? 1 : 2
    }
    const wY = /\r\n?|\n/;
    var dY = function(YY) {
      return YY[YY.Simple = 0] = "Simple", YY[YY.TrackDel = 1] = "TrackDel", YY[YY.TrackBefore = 2] = "TrackBefore", YY[YY.TrackAfter = 3] = "TrackAfter", YY
    }(dY || (dY = {}));
    class gY {
      constructor(YY) {
        this.sections = YY
      }
      get length() {
        let YY = 0;
        for (let QY = 0; QY < this.sections.length; QY += 2) YY += this.sections[QY];
        return YY
      }
      get newLength() {
        let YY = 0;
        for (let QY = 0; QY < this.sections.length; QY += 2) {
          let bY = this.sections[QY + 1];
          YY += bY < 0 ? this.sections[QY] : bY
        }
        return YY
      }
      get empty() {
        return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
      }
      iterGaps(YY) {
        for (let QY = 0, bY = 0, lY = 0; QY < this.sections.length;) {
          let HY = this.sections[QY++],
            vY = this.sections[QY++];
          vY < 0 ? (YY(bY, lY, HY), lY += HY) : lY += vY, bY += HY
        }
      }
      iterChangedRanges(YY) {
        OY(this, YY, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get invertedDesc() {
        let YY = [];
        for (let QY = 0; QY < this.sections.length;) {
          let bY = this.sections[QY++],
            lY = this.sections[QY++];
          lY < 0 ? YY.push(bY, lY) : YY.push(lY, bY)
        }
        return new gY(YY)
      }
      composeDesc(YY) {
        return this.empty ? YY : YY.empty ? this : tY(this, YY)
      }
      mapDesc(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return YY.empty ? this : WY(this, YY, QY)
      }
      mapPos(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dY.Simple,
          lY = 0,
          HY = 0;
        for (let vY = 0; vY < this.sections.length;) {
          let qY = this.sections[vY++],
            BY = this.sections[vY++],
            VY = lY + qY;
          if (BY < 0) {
            if (VY > YY) return HY + (YY - lY);
            HY += qY
          } else {
            if (bY != dY.Simple && VY >= YY && (bY == dY.TrackDel && lY < YY && VY > YY || bY == dY.TrackBefore && lY < YY || bY == dY.TrackAfter && VY > YY)) return null;
            if (VY > YY || VY == YY && QY < 0 && !qY) return YY == lY || QY < 0 ? HY : HY + BY;
            HY += BY
          }
          lY = VY
        }
        if (YY > lY) throw new RangeError(`Position ${YY} is out of range for changeset of length ${lY}`);
        return HY
      }
      touchesRange(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YY;
        for (let bY = 0, lY = 0; bY < this.sections.length && lY <= QY;) {
          let HY = lY + this.sections[bY++];
          if (this.sections[bY++] >= 0 && lY <= QY && HY >= YY) return !(lY < YY && HY > QY) || "cover";
          lY = HY
        }
        return !1
      }
      toString() {
        let YY = "";
        for (let QY = 0; QY < this.sections.length;) {
          let bY = this.sections[QY++],
            lY = this.sections[QY++];
          YY += (YY ? " " : "") + bY + (lY >= 0 ? ":" + lY : "")
        }
        return YY
      }
      toJSON() {
        return this.sections
      }
      static fromJSON(YY) {
        if (!Array.isArray(YY) || YY.length % 2 || YY.some((YY => "number" != typeof YY))) throw new RangeError("Invalid JSON representation of ChangeDesc");
        return new gY(YY)
      }
      static create(YY) {
        return new gY(YY)
      }
    }
    class zY extends gY {
      constructor(YY, QY) {
        super(YY), this.inserted = QY
      }
      apply(YY) {
        if (this.length != YY.length) throw new RangeError("Applying change set to a document with the wrong length");
        return OY(this, ((QY, bY, lY, HY, vY) => YY = YY.replace(lY, lY + (bY - QY), vY)), !1), YY
      }
      mapDesc(YY) {
        return WY(this, YY, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
      }
      invert(YY) {
        let QY = this.sections.slice(),
          bY = [];
        for (let lY = 0, HY = 0; lY < QY.length; lY += 2) {
          let vY = QY[lY],
            qY = QY[lY + 1];
          if (qY >= 0) {
            QY[lY] = qY, QY[lY + 1] = vY;
            let BY = lY >> 1;
            for (; bY.length < BY;) bY.push(FY.empty);
            bY.push(vY ? YY.slice(HY, HY + vY) : FY.empty)
          }
          HY += vY
        }
        return new zY(QY, bY)
      }
      compose(YY) {
        return this.empty ? YY : YY.empty ? this : tY(this, YY, !0)
      }
      map(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return YY.empty ? this : WY(this, YY, QY, !0)
      }
      iterChanges(YY) {
        OY(this, YY, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
      }
      get desc() {
        return gY.create(this.sections)
      }
      filter(YY) {
        let QY = [],
          bY = [],
          lY = [],
          HY = new EY(this);
        YY: for (let vY = 0, qY = 0;;) {
          let BY = vY == YY.length ? 1e9 : YY[vY++];
          for (; qY < BY || qY == BY && 0 == HY.len;) {
            if (HY.done) break YY;
            let YY = Math.min(HY.len, BY - qY);
            iY(lY, YY, -1);
            let vY = -1 == HY.ins ? -1 : 0 == HY.off ? HY.ins : 0;
            iY(QY, YY, vY), vY > 0 && uY(bY, QY, HY.text), HY.forward(YY), qY += YY
          }
          let VY = YY[vY++];
          for (; qY < VY;) {
            if (HY.done) break YY;
            let YY = Math.min(HY.len, VY - qY);
            iY(QY, YY, -1), iY(lY, YY, -1 == HY.ins ? -1 : 0 == HY.off ? HY.ins : 0), HY.forward(YY), qY += YY
          }
        }
        return {
          changes: new zY(QY, bY),
          filtered: gY.create(lY)
        }
      }
      toJSON() {
        let YY = [];
        for (let QY = 0; QY < this.sections.length; QY += 2) {
          let bY = this.sections[QY],
            lY = this.sections[QY + 1];
          lY < 0 ? YY.push(bY) : 0 == lY ? YY.push([bY]) : YY.push([bY].concat(this.inserted[QY >> 1].toJSON()))
        }
        return YY
      }
      static of (YY, QY, bY) {
        let lY = [],
          HY = [],
          vY = 0,
          qY = null;

        function BY() {
          if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !lY.length) return;
          vY < QY && iY(lY, QY - vY, -1);
          let YY = new zY(lY, HY);
          qY = qY ? qY.compose(YY.map(qY)) : YY, lY = [], HY = [], vY = 0
        }
        return function YY(VY) {
          if (Array.isArray(VY))
            for (let QY of VY) YY(QY);
          else if (VY instanceof zY) {
            if (VY.length != QY) throw new RangeError(`Mismatched change set length (got ${VY.length}, expected ${QY})`);
            BY(), qY = qY ? qY.compose(VY.map(qY)) : VY
          } else {
            let {
              from: YY,
              to: qY = YY,
              insert: yY
            } = VY;
            if (YY > qY || YY < 0 || qY > QY) throw new RangeError(`Invalid change range ${YY} to ${qY} (in doc of length ${QY})`);
            let pY = yY ? "string" == typeof yY ? FY.of(yY.split(bY || wY)) : yY : FY.empty,
              ZY = pY.length;
            if (YY == qY && 0 == ZY) return;
            YY < vY && BY(), YY > vY && iY(lY, YY - vY, -1), iY(lY, qY - YY, ZY), uY(HY, lY, pY), vY = qY
          }
        }(YY), BY(!qY), qY
      }
      static empty(YY) {
        return new zY(YY ? [YY, -1] : [], [])
      }
      static fromJSON(YY) {
        if (!Array.isArray(YY)) throw new RangeError("Invalid JSON representation of ChangeSet");
        let QY = [],
          bY = [];
        for (let lY = 0; lY < YY.length; lY++) {
          let HY = YY[lY];
          if ("number" == typeof HY) QY.push(HY, -1);
          else {
            if (!Array.isArray(HY) || "number" != typeof HY[0] || HY.some(((YY, QY) => QY && "string" != typeof YY))) throw new RangeError("Invalid JSON representation of ChangeSet");
            if (1 == HY.length) QY.push(HY[0], 0);
            else {
              for (; bY.length < lY;) bY.push(FY.empty);
              bY[lY] = FY.of(HY.slice(1)), QY.push(HY[0], bY[lY].length)
            }
          }
        }
        return new zY(QY, bY)
      }
      static createSet(YY, QY) {
        return new zY(YY, QY)
      }
    }

    function iY(YY, QY, bY) {
      let lY = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (0 == QY && bY <= 0) return;
      let HY = YY.length - 2;
      HY >= 0 && bY <= 0 && bY == YY[HY + 1] ? YY[HY] += QY : HY >= 0 && 0 == QY && 0 == YY[HY] ? YY[HY + 1] += bY : lY ? (YY[HY] += QY, YY[HY + 1] += bY) : YY.push(QY, bY)
    }

    function uY(YY, QY, bY) {
      if (0 == bY.length) return;
      let lY = QY.length - 2 >> 1;
      if (lY < YY.length) YY[YY.length - 1] = YY[YY.length - 1].append(bY);
      else {
        for (; YY.length < lY;) YY.push(FY.empty);
        YY.push(bY)
      }
    }

    function OY(YY, QY, bY) {
      let lY = YY.inserted;
      for (let HY = 0, vY = 0, qY = 0; qY < YY.sections.length;) {
        let BY = YY.sections[qY++],
          VY = YY.sections[qY++];
        if (VY < 0) HY += BY, vY += BY;
        else {
          let yY = HY,
            pY = vY,
            ZY = FY.empty;
          for (; yY += BY, pY += VY, VY && lY && (ZY = ZY.append(lY[qY - 2 >> 1])), !(bY || qY == YY.sections.length || YY.sections[qY + 1] < 0);) BY = YY.sections[qY++], VY = YY.sections[qY++];
          QY(HY, yY, vY, pY, ZY), HY = yY, vY = pY
        }
      }
    }

    function WY(YY, QY, bY) {
      let lY = [],
        HY = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
        vY = new EY(YY),
        qY = new EY(QY),
        BY = 0;
      for (let VY = -1;;) {
        if (++BY > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
        if (vY.done && qY.len || qY.done && vY.len) throw new Error("Mismatched change set lengths");
        if (-1 == vY.ins && -1 == qY.ins) {
          let YY = Math.min(vY.len, qY.len);
          iY(lY, YY, -1), vY.forward(YY), qY.forward(YY)
        } else if (qY.ins >= 0 && (vY.ins < 0 || VY == vY.i || 0 == vY.off && (qY.len < vY.len || qY.len == vY.len && !bY))) {
          let YY = qY.len;
          for (iY(lY, qY.ins, -1); YY;) {
            if (++BY > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
            let QY = Math.min(vY.len, YY);
            vY.ins >= 0 && VY < vY.i && vY.len <= QY && (iY(lY, 0, vY.ins), HY && uY(HY, lY, vY.text), VY = vY.i), vY.forward(QY), YY -= QY
          }
          qY.next()
        } else {
          if (!(vY.ins >= 0)) {
            if (vY.done && qY.done) return HY ? zY.createSet(lY, HY) : gY.create(lY);
            throw new Error("Mismatched change set lengths")
          } {
            let YY = 0,
              QY = vY.len;
            for (; QY;) {
              if (++BY > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
              if (-1 == qY.ins) {
                let bY = Math.min(QY, qY.len);
                YY += bY, QY -= bY, qY.forward(bY)
              } else {
                if (!(0 == qY.ins && qY.len < QY)) break;
                QY -= qY.len, qY.next()
              }
            }
            iY(lY, YY, VY < vY.i ? vY.ins : 0), HY && VY < vY.i && uY(HY, lY, vY.text), VY = vY.i, vY.forward(vY.len - QY)
          }
        }
      }
    }

    function tY(YY, QY) {
      let bY = [],
        lY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
        HY = new EY(YY),
        vY = new EY(QY),
        qY = 0;
      for (let BY = !1;;) {
        if (++qY > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
        if (HY.done && vY.done) return lY ? zY.createSet(bY, lY) : gY.create(bY);
        if (0 == HY.ins) iY(bY, HY.len, 0, BY), HY.next();
        else if (0 != vY.len || vY.done) {
          if (HY.done || vY.done) throw new Error("Mismatched change set lengths");
          {
            let YY = Math.min(HY.len2, vY.len),
              QY = bY.length;
            if (-1 == HY.ins) {
              let QY = -1 == vY.ins ? -1 : vY.off ? 0 : vY.ins;
              iY(bY, YY, QY, BY), lY && QY && uY(lY, bY, vY.text)
            } else - 1 == vY.ins ? (iY(bY, HY.off ? 0 : HY.len, YY, BY), lY && uY(lY, bY, HY.textBit(YY))) : (iY(bY, HY.off ? 0 : HY.len, vY.off ? 0 : vY.ins, BY), lY && !vY.off && uY(lY, bY, vY.text));
            BY = (HY.ins > YY || vY.ins >= 0 && vY.len > YY) && (BY || bY.length > QY), HY.forward2(YY), vY.forward(YY)
          }
        } else iY(bY, 0, vY.ins, BY), lY && uY(lY, bY, vY.text), vY.next()
      }
    }
    class EY {
      constructor(YY) {
        this.set = YY, this.i = 0, this.next()
      }
      next() {
        let {
          sections: YY
        } = this.set;
        this.i < YY.length ? (this.len = YY[this.i++], this.ins = YY[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
      }
      get done() {
        return -2 == this.ins
      }
      get len2() {
        return this.ins < 0 ? this.len : this.ins
      }
      get text() {
        let {
          inserted: YY
        } = this.set, QY = this.i - 2 >> 1;
        return QY >= YY.length ? FY.empty : YY[QY]
      }
      textBit(YY) {
        let {
          inserted: QY
        } = this.set, bY = this.i - 2 >> 1;
        return bY >= QY.length && !YY ? FY.empty : QY[bY].slice(this.off, null == YY ? void 0 : this.off + YY)
      }
      forward(YY) {
        YY == this.len ? this.next() : (this.len -= YY, this.off += YY)
      }
      forward2(YY) {
        -1 == this.ins ? this.forward(YY) : YY == this.ins ? this.next() : (this.ins -= YY, this.off += YY)
      }
    }
    class UY {
      constructor(YY, QY, bY) {
        this.from = YY, this.to = QY, this.flags = bY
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
        let YY = 7 & this.flags;
        return 7 == YY ? null : YY
      }
      get goalColumn() {
        let YY = this.flags >> 6;
        return 16777215 == YY ? void 0 : YY
      }
      map(YY) {
        let QY, bY, lY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return this.empty ? QY = bY = YY.mapPos(this.from, lY) : (QY = YY.mapPos(this.from, 1), bY = YY.mapPos(this.to, -1)), QY == this.from && bY == this.to ? this : new UY(QY, bY, this.flags)
      }
      extend(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YY,
          bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (YY <= this.anchor && QY >= this.anchor) return NY.range(YY, QY, void 0, void 0, bY);
        let lY = Math.abs(YY - this.anchor) > Math.abs(QY - this.anchor) ? YY : QY;
        return NY.range(this.anchor, lY, void 0, void 0, bY)
      }
      eq(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.anchor == YY.anchor && this.head == YY.head && this.goalColumn == YY.goalColumn && (!QY || !this.empty || this.assoc == YY.assoc)
      }
      toJSON() {
        return {
          anchor: this.anchor,
          head: this.head
        }
      }
      static fromJSON(YY) {
        if (!YY || "number" != typeof YY.anchor || "number" != typeof YY.head) throw new RangeError("Invalid JSON representation for SelectionRange");
        return NY.range(YY.anchor, YY.head)
      }
      static create(YY, QY, bY) {
        return new UY(YY, QY, bY)
      }
    }
    class NY {
      constructor(YY, QY) {
        this.TZ = YY, this.mainIndex = QY
      }
      map(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
        return YY.empty ? this : NY.create(this.TZ.map((bY => bY.map(YY, QY))), this.mainIndex)
      }
      eq(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this.TZ.length != YY.TZ.length || this.mainIndex != YY.mainIndex) return !1;
        for (let bY = 0; bY < this.TZ.length; bY++)
          if (!this.TZ[bY].eq(YY.TZ[bY], QY)) return !1;
        return !0
      }
      get main() {
        return this.TZ[this.mainIndex]
      }
      asSingle() {
        return 1 == this.TZ.length ? this : new NY([this.main], 0)
      }
      addRange(YY) {
        let QY = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return NY.create([YY].concat(this.TZ), QY ? 0 : this.mainIndex + 1)
      }
      replaceRange(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
          bY = this.TZ.slice();
        return bY[QY] = YY, NY.create(bY, this.mainIndex)
      }
      toJSON() {
        return {
          TZ: this.TZ.map((YY => YY.toJSON())),
          main: this.mainIndex
        }
      }
      static fromJSON(YY) {
        if (!YY || !Array.isArray(YY.TZ) || "number" != typeof YY.main || YY.main >= YY.TZ.length) throw new RangeError("Invalid JSON representation for EditorSelection");
        return new NY(YY.TZ.map((YY => UY.fromJSON(YY))), YY.main)
      }
      static single(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YY;
        return new NY([NY.range(YY, QY)], 0)
      }
      static create(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (0 == YY.length) throw new RangeError("A selection needs at least one range");
        for (let bY = 0, lY = 0; lY < YY.length; lY++) {
          let HY = YY[lY];
          if (HY.empty ? HY.from <= bY : HY.from < bY) return NY.normalized(YY.slice(), QY);
          bY = HY.to
        }
        return new NY(YY, QY)
      }
      static cursor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bY = arguments.length > 2 ? arguments[2] : void 0,
          lY = arguments.length > 3 ? arguments[3] : void 0;
        return UY.create(YY, YY, (0 == QY ? 0 : QY < 0 ? 8 : 16) | (null == bY ? 7 : Math.min(6, bY)) | (null !== lY && void 0 !== lY ? lY : 16777215) << 6)
      }
      static range(YY, QY, bY, lY, HY) {
        let vY = (null !== bY && void 0 !== bY ? bY : 16777215) << 6 | (null == lY ? 7 : Math.min(6, lY));
        return HY || YY == QY || (HY = QY < YY ? 1 : -1), QY < YY ? UY.create(QY, YY, 48 | vY) : UY.create(YY, QY, (HY ? HY < 0 ? 8 : 16 : 0) | vY)
      }
      static normalized(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bY = YY[QY];
        YY.sort(((YY, QY) => YY.from - QY.from)), QY = YY.indexOf(bY);
        for (let lY = 1; lY < YY.length; lY++) {
          let bY = YY[lY],
            HY = YY[lY - 1];
          if (bY.empty ? bY.from <= HY.to : bY.from < HY.to) {
            let vY = HY.from,
              qY = Math.max(bY.to, HY.to);
            lY <= QY && QY--, YY.splice(--lY, 2, bY.anchor > bY.head ? NY.range(qY, vY) : NY.range(vY, qY))
          }
        }
        return new NY(YY, QY)
      }
    }

    function IY(YY, QY) {
      for (let bY of YY.TZ)
        if (bY.to > QY) throw new RangeError("Selection points outside of document")
    }
    let sY = 0;
    class nY {
      constructor(YY, QY, bY, lY, HY) {
        this.combine = YY, this.compareInput = QY, this.compare = bY, this.isStatic = lY, this.id = sY++, this.default = YY([]), this.extensions = "function" == typeof HY ? HY(this) : HY
      }
      get reader() {
        return this
      }
      static define() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return new nY(YY.combine || (YY => YY), YY.compareInput || ((YY, QY) => YY === QY), YY.compare || (YY.combine ? (YY, QY) => YY === QY : MY), !!YY.static, YY.enables)
      }
      of(YY) {
        return new aY([], this, 0, YY)
      }
      compute(YY, QY) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new aY(YY, this, 1, QY)
      }
      computeN(YY, QY) {
        if (this.isStatic) throw new Error("Can't compute a static facet");
        return new aY(YY, this, 2, QY)
      }
      from(YY, QY) {
        return QY || (QY = YY => YY), this.compute([YY], (bY => QY(bY.field(YY))))
      }
    }

    function MY(YY, QY) {
      return YY == QY || YY.length == QY.length && YY.every(((YY, bY) => YY === QY[bY]))
    }
    class aY {
      constructor(YY, QY, bY, lY) {
        this.dependencies = YY, this.facet = QY, this.type = bY, this.value = lY, this.id = sY++
      }
      dynamicSlot(YY) {
        var QY;
        let bY = this.value,
          lY = this.facet.compareInput,
          HY = this.id,
          vY = YY[HY] >> 1,
          qY = 2 == this.type,
          BY = !1,
          VY = !1,
          yY = [];
        for (let pY of this.dependencies) "doc" == pY ? BY = !0 : "selection" == pY ? VY = !0 : 0 == (1 & (null !== (QY = YY[pY.id]) && void 0 !== QY ? QY : 1)) && yY.push(YY[pY.id]);
        return {
          create: YY => (YY.values[vY] = bY(YY), 1),
          update(YY, QY) {
            if (BY && QY.docChanged || VY && (QY.docChanged || QY.selection) || TY(YY, yY)) {
              let QY = bY(YY);
              if (qY ? !XY(QY, YY.values[vY], lY) : !lY(QY, YY.values[vY])) return YY.values[vY] = QY, 1
            }
            return 0
          },
          reconfigure: (YY, QY) => {
            let BY, VY = QY.config.address[HY];
            if (null != VY) {
              let HY = pQ(QY, VY);
              if (this.dependencies.every((bY => bY instanceof nY ? QY.facet(bY) === YY.facet(bY) : !(bY instanceof JY) || QY.field(bY, !1) == YY.field(bY, !1))) || (qY ? XY(BY = bY(YY), HY, lY) : lY(BY = bY(YY), HY))) return YY.values[vY] = HY, 0
            } else BY = bY(YY);
            return YY.values[vY] = BY, 1
          }
        }
      }
    }

    function XY(YY, QY, bY) {
      if (YY.length != QY.length) return !1;
      for (let lY = 0; lY < YY.length; lY++)
        if (!bY(YY[lY], QY[lY])) return !1;
      return !0
    }

    function TY(YY, QY) {
      let bY = !1;
      for (let lY of QY) 1 & yQ(YY, lY) && (bY = !0);
      return bY
    }

    function RY(YY, QY, bY) {
      let lY = bY.map((QY => YY[QY.id])),
        HY = bY.map((YY => YY.type)),
        vY = lY.filter((YY => !(1 & YY))),
        qY = YY[QY.id] >> 1;

      function BY(YY) {
        let bY = [];
        for (let QY = 0; QY < lY.length; QY++) {
          let vY = pQ(YY, lY[QY]);
          if (2 == HY[QY])
            for (let YY of vY) bY.push(YY);
          else bY.push(vY)
        }
        return QY.combine(bY)
      }
      return {
        create(YY) {
          for (let QY of lY) yQ(YY, QY);
          return YY.values[qY] = BY(YY), 1
        },
        update(YY, bY) {
          if (!TY(YY, vY)) return 0;
          let lY = BY(YY);
          return QY.compare(lY, YY.values[qY]) ? 0 : (YY.values[qY] = lY, 1)
        },
        reconfigure(YY, HY) {
          let vY = TY(YY, lY),
            VY = HY.config.facets[QY.id],
            yY = HY.facet(QY);
          if (VY && !vY && MY(bY, VY)) return YY.values[qY] = yY, 0;
          let pY = BY(YY);
          return QY.compare(pY, yY) ? (YY.values[qY] = yY, 0) : (YY.values[qY] = pY, 1)
        }
      }
    }
    const SY = nY.define({
      static: !0
    });
    class JY {
      constructor(YY, QY, bY, lY, HY) {
        this.id = YY, this.createF = QY, this.updateF = bY, this.compareF = lY, this.spec = HY, this.provides = void 0
      }
      static define(YY) {
        let QY = new JY(sY++, YY.create, YY.update, YY.compare || ((YY, QY) => YY === QY), YY);
        return YY.provide && (QY.provides = YY.provide(QY)), QY
      }
      create(YY) {
        let QY = YY.facet(SY).find((YY => YY.field == this));
        return ((null === QY || void 0 === QY ? void 0 : QY.create) || this.createF)(YY)
      }
      slot(YY) {
        let QY = YY[this.id] >> 1;
        return {
          create: YY => (YY.values[QY] = this.create(YY), 1),
          update: (YY, bY) => {
            let lY = YY.values[QY],
              HY = this.updateF(lY, bY);
            return this.compareF(lY, HY) ? 0 : (YY.values[QY] = HY, 1)
          },
          reconfigure: (YY, bY) => {
            let lY, HY = YY.facet(SY),
              vY = bY.facet(SY);
            return (lY = HY.find((YY => YY.field == this))) && lY != vY.find((YY => YY.field == this)) ? (YY.values[QY] = lY.create(YY), 1) : null != bY.config.address[this.id] ? (YY.values[QY] = bY.field(this), 0) : (YY.values[QY] = this.create(YY), 1)
          }
        }
      }
      init(YY) {
        return [this, SY.of({
          field: this,
          create: YY
        })]
      }
      get extension() {
        return this
      }
    }
    const kY = 4,
      YQ = 3,
      QQ = 2,
      bQ = 1;

    function lQ(YY) {
      return QY => new vQ(QY, YY)
    }
    const HQ = {
      highest: lQ(0),
      high: lQ(bQ),
      default: lQ(QQ),
      low: lQ(YQ),
      lowest: lQ(kY)
    };
    class vQ {
      constructor(YY, QY) {
        this.inner = YY, this.prec = QY
      }
    }
    class qQ {
      of(YY) {
        return new BQ(this, YY)
      }
      reconfigure(YY) {
        return qQ.reconfigure.of({
          compartment: this,
          extension: YY
        })
      }
      get(YY) {
        return YY.config.compartments.get(this)
      }
    }
    class BQ {
      constructor(YY, QY) {
        this.compartment = YY, this.inner = QY
      }
    }
    class VQ {
      constructor(YY, QY, bY, lY, HY, vY) {
        for (this.base = YY, this.compartments = QY, this.dynamicSlots = bY, this.address = lY, this.staticValues = HY, this.facets = vY, this.statusTemplate = []; this.statusTemplate.length < bY.length;) this.statusTemplate.push(0)
      }
      staticFacet(YY) {
        let QY = this.address[YY.id];
        return null == QY ? YY.default : this.staticValues[QY >> 1]
      }
      static resolve(YY, QY, bY) {
        let lY = [],
          HY = Object.create(null),
          vY = new Map;
        for (let ZY of function(YY, QY, bY) {
            let lY = [
                [],
                [],
                [],
                [],
                []
              ],
              HY = new Map;

            function vY(YY, qY) {
              let BY = HY.get(YY);
              if (null != BY) {
                if (BY <= qY) return;
                let QY = lY[BY].indexOf(YY);
                QY > -1 && lY[BY].splice(QY, 1), YY instanceof BQ && bY.delete(YY.compartment)
              }
              if (HY.set(YY, qY), Array.isArray(YY))
                for (let QY of YY) vY(QY, qY);
              else if (YY instanceof BQ) {
                if (bY.has(YY.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
                let lY = QY.get(YY.compartment) || YY.inner;
                bY.set(YY.compartment, lY), vY(lY, qY)
              } else if (YY instanceof vQ) vY(YY.inner, YY.prec);
              else if (YY instanceof JY) lY[qY].push(YY), YY.provides && vY(YY.provides, qY);
              else if (YY instanceof aY) lY[qY].push(YY), YY.facet.extensions && vY(YY.facet.extensions, QQ);
              else {
                let QY = YY.extension;
                if (!QY) throw new Error(`Unrecognized extension value in extension set (${YY}). This sometimes happens because multiple instances of @codemirror/state are loaded, breaking instanceof checks.`);
                vY(QY, qY)
              }
            }
            return vY(YY, QQ), lY.reduce(((YY, QY) => YY.concat(QY)))
          }(YY, QY, vY)) ZY instanceof JY ? lY.push(ZY) : (HY[ZY.facet.id] || (HY[ZY.facet.id] = [])).push(ZY);
        let qY = Object.create(null),
          BY = [],
          VY = [];
        for (let ZY of lY) qY[ZY.id] = VY.length << 1, VY.push((YY => ZY.slot(YY)));
        let yY = null === bY || void 0 === bY ? void 0 : bY.config.facets;
        for (let ZY in HY) {
          let YY = HY[ZY],
            QY = YY[0].facet,
            lY = yY && yY[ZY] || [];
          if (YY.every((YY => 0 == YY.type)))
            if (qY[QY.id] = BY.length << 1 | 1, MY(lY, YY)) BY.push(bY.facet(QY));
            else {
              let lY = QY.combine(YY.map((YY => YY.value)));
              BY.push(bY && QY.compare(lY, bY.facet(QY)) ? bY.facet(QY) : lY)
            }
          else {
            for (let QY of YY) 0 == QY.type ? (qY[QY.id] = BY.length << 1 | 1, BY.push(QY.value)) : (qY[QY.id] = VY.length << 1, VY.push((YY => QY.dynamicSlot(YY))));
            qY[QY.id] = VY.length << 1, VY.push((bY => RY(bY, QY, YY)))
          }
        }
        let pY = VY.map((YY => YY(qY)));
        return new VQ(YY, vY, pY, qY, BY, HY)
      }
    }

    function yQ(YY, QY) {
      if (1 & QY) return 2;
      let bY = QY >> 1,
        lY = YY.status[bY];
      if (4 == lY) throw new Error("Cyclic dependency between fields and/or facets");
      if (2 & lY) return lY;
      YY.status[bY] = 4;
      let HY = YY.computeSlot(YY, YY.config.dynamicSlots[bY]);
      return YY.status[bY] = 2 | HY
    }

    function pQ(YY, QY) {
      return 1 & QY ? YY.config.staticValues[QY >> 1] : YY.values[QY >> 1]
    }
    const ZQ = nY.define(),
      fQ = nY.define({
        combine: YY => YY.some((YY => YY)),
        static: !0
      }),
      CQ = nY.define({
        combine: YY => YY.length ? YY[0] : void 0,
        static: !0
      }),
      oQ = nY.define(),
      FQ = nY.define(),
      xQ = nY.define(),
      KQ = nY.define({
        combine: YY => !!YY.length && YY[0]
      });
    class eQ {
      constructor(YY, QY) {
        this.type = YY, this.value = QY
      }
      static define() {
        return new DQ
      }
    }
    class DQ {
      of(YY) {
        return new eQ(this, YY)
      }
    }
    class GQ {
      constructor(YY) {
        this.map = YY
      }
      of(YY) {
        return new AQ(this, YY)
      }
    }
    class AQ {
      constructor(YY, QY) {
        this.type = YY, this.value = QY
      }
      map(YY) {
        let QY = this.type.map(this.value, YY);
        return void 0 === QY ? void 0 : QY == this.value ? this : new AQ(this.type, QY)
      }
      is(YY) {
        return this.type == YY
      }
      static define() {
        return new GQ((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (YY => YY))
      }
      static mapEffects(YY, QY) {
        if (!YY.length) return YY;
        let bY = [];
        for (let lY of YY) {
          let YY = lY.map(QY);
          YY && bY.push(YY)
        }
        return bY
      }
    }
    AQ.reconfigure = AQ.define(), AQ.appendConfig = AQ.define();
    class LQ {
      constructor(YY, QY, bY, lY, HY, vY) {
        this.startState = YY, this.changes = QY, this.selection = bY, this.effects = lY, this.annotations = HY, this.scrollIntoView = vY, this._doc = null, this._state = null, bY && IY(bY, QY.newLength), HY.some((YY => YY.type == LQ.time)) || (this.annotations = HY.concat(LQ.time.of(Date.now())))
      }
      static create(YY, QY, bY, lY, HY, vY) {
        return new LQ(YY, QY, bY, lY, HY, vY)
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
      annotation(YY) {
        for (let QY of this.annotations)
          if (QY.type == YY) return QY.value
      }
      get docChanged() {
        return !this.changes.empty
      }
      get reconfigured() {
        return this.startState.config != this.state.config
      }
      isUserEvent(YY) {
        let QY = this.annotation(LQ.userEvent);
        return !(!QY || !(QY == YY || QY.length > YY.length && QY.slice(0, YY.length) == YY && "." == QY[YY.length]))
      }
    }

    function mQ(YY, QY) {
      let bY = [];
      for (let lY = 0, HY = 0;;) {
        let vY, qY;
        if (lY < YY.length && (HY == QY.length || QY[HY] >= YY[lY])) vY = YY[lY++], qY = YY[lY++];
        else {
          if (!(HY < QY.length)) return bY;
          vY = QY[HY++], qY = QY[HY++]
        }!bY.length || bY[bY.length - 1] < vY ? bY.push(vY, qY) : bY[bY.length - 1] < qY && (bY[bY.length - 1] = qY)
      }
    }

    function PQ(YY, QY, bY) {
      var lY;
      let HY, vY, qY;
      return bY ? (HY = QY.changes, vY = zY.empty(QY.changes.length), qY = YY.changes.compose(QY.changes)) : (HY = QY.changes.map(YY.changes), vY = YY.changes.mapDesc(QY.changes, !0), qY = YY.changes.compose(HY)), {
        changes: qY,
        selection: QY.selection ? QY.selection.map(vY) : null === (lY = YY.selection) || void 0 === lY ? void 0 : lY.map(HY),
        effects: AQ.mapEffects(YY.effects, HY).concat(AQ.mapEffects(QY.effects, vY)),
        annotations: YY.annotations.length ? YY.annotations.concat(QY.annotations) : QY.annotations,
        scrollIntoView: YY.scrollIntoView || QY.scrollIntoView
      }
    }

    function rQ(YY, QY, bY) {
      let lY = QY.selection,
        HY = hQ(QY.annotations);
      return QY.userEvent && (HY = HY.concat(LQ.userEvent.of(QY.userEvent))), {
        changes: QY.changes instanceof zY ? QY.changes : zY.of(QY.changes || [], bY, YY.facet(CQ)),
        selection: lY && (lY instanceof NY ? lY : NY.single(lY.anchor, lY.head)),
        effects: hQ(QY.effects),
        annotations: HY,
        scrollIntoView: !!QY.scrollIntoView
      }
    }

    function jQ(YY, QY, bY) {
      let lY = rQ(YY, QY.length ? QY[0] : {}, YY.doc.length);
      QY.length && !1 === QY[0].filter && (bY = !1);
      for (let vY = 1; vY < QY.length; vY++) {
        !1 === QY[vY].filter && (bY = !1);
        let HY = !!QY[vY].sequential;
        lY = PQ(lY, rQ(YY, QY[vY], HY ? lY.changes.newLength : YY.doc.length), HY)
      }
      let HY = LQ.create(YY, lY.changes, lY.selection, lY.effects, lY.annotations, lY.scrollIntoView);
      return function(YY) {
        let QY = YY.startState,
          bY = QY.facet(xQ),
          lY = YY;
        for (let HY = bY.length - 1; HY >= 0; HY--) {
          let vY = bY[HY](YY);
          vY && Object.keys(vY).length && (lY = PQ(lY, rQ(QY, vY, YY.changes.newLength), !0))
        }
        return lY == YY ? YY : LQ.create(QY, YY.changes, YY.selection, lY.effects, lY.annotations, lY.scrollIntoView)
      }(bY ? function(YY) {
        let QY = YY.startState,
          bY = !0;
        for (let HY of QY.facet(oQ)) {
          let QY = HY(YY);
          if (!1 === QY) {
            bY = !1;
            break
          }
          Array.isArray(QY) && (bY = !0 === bY ? QY : mQ(bY, QY))
        }
        if (!0 !== bY) {
          let lY, HY;
          if (!1 === bY) HY = YY.changes.invertedDesc, lY = zY.empty(QY.doc.length);
          else {
            let QY = YY.changes.filter(bY);
            lY = QY.changes, HY = QY.filtered.mapDesc(QY.changes).invertedDesc
          }
          YY = LQ.create(QY, lY, YY.selection && YY.selection.map(HY), AQ.mapEffects(YY.effects, HY), YY.annotations, YY.scrollIntoView)
        }
        let lY = QY.facet(FQ);
        for (let HY = lY.length - 1; HY >= 0; HY--) {
          let bY = lY[HY](YY);
          YY = bY instanceof LQ ? bY : Array.isArray(bY) && 1 == bY.length && bY[0] instanceof LQ ? bY[0] : jQ(QY, hQ(bY), !1)
        }
        return YY
      }(HY) : HY)
    }
    LQ.time = eQ.define(), LQ.userEvent = eQ.define(), LQ.addToHistory = eQ.define(), LQ.remote = eQ.define();
    const cQ = [];

    function hQ(YY) {
      return null == YY ? cQ : Array.isArray(YY) ? YY : [YY]
    }
    var wQ = function(YY) {
      return YY[YY.Word = 0] = "Word", YY[YY.Space = 1] = "Space", YY[YY.Other = 2] = "Other", YY
    }(wQ || (wQ = {}));
    const dQ = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
    let gQ;
    try {
      gQ = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
    } catch (bb) {}

    function zQ(YY) {
      return QY => {
        if (!/\S/.test(QY)) return wQ.Space;
        if (function(YY) {
            if (gQ) return gQ.test(YY);
            for (let QY = 0; QY < YY.length; QY++) {
              let bY = YY[QY];
              if (/\w/.test(bY) || bY > "\x80" && (bY.toUpperCase() != bY.toLowerCase() || dQ.test(bY))) return !0
            }
            return !1
          }(QY)) return wQ.Word;
        for (let bY = 0; bY < YY.length; bY++)
          if (QY.indexOf(YY[bY]) > -1) return wQ.Word;
        return wQ.Other
      }
    }
    class iQ {
      constructor(YY, QY, bY, lY, HY, vY) {
        this.config = YY, this.doc = QY, this.selection = bY, this.values = lY, this.status = YY.statusTemplate.slice(), this.computeSlot = HY, vY && (vY._state = this);
        for (let qY = 0; qY < this.config.dynamicSlots.length; qY++) yQ(this, qY << 1);
        this.computeSlot = null
      }
      field(YY) {
        let QY = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          bY = this.config.address[YY.id];
        if (null != bY) return yQ(this, bY), pQ(this, bY);
        if (QY) throw new RangeError("Field is not present in this state")
      }
      update() {
        for (var YY = arguments.length, QY = new Array(YY), bY = 0; bY < YY; bY++) QY[bY] = arguments[bY];
        return jQ(this, QY, !0)
      }
      applyTransaction(YY) {
        let QY, bY = this.config,
          {
            base: lY,
            compartments: HY
          } = bY;
        for (let qY of YY.effects) qY.is(qQ.reconfigure) ? (bY && (HY = new Map, bY.compartments.forEach(((YY, QY) => HY.set(QY, YY))), bY = null), HY.set(qY.value.compartment, qY.value.extension)) : qY.is(AQ.reconfigure) ? (bY = null, lY = qY.value) : qY.is(AQ.appendConfig) && (bY = null, lY = hQ(lY).concat(qY.value));
        if (bY) QY = YY.startState.values.slice();
        else {
          bY = VQ.resolve(lY, HY, this), QY = new iQ(bY, this.doc, this.selection, bY.dynamicSlots.map((() => null)), ((YY, QY) => QY.reconfigure(YY, this)), null).values
        }
        let vY = YY.startState.facet(fQ) ? YY.newSelection : YY.newSelection.asSingle();
        new iQ(bY, YY.newDoc, vY, QY, ((QY, bY) => bY.update(QY, YY)), YY)
      }
      replaceSelection(YY) {
        return "string" == typeof YY && (YY = this.toText(YY)), this.changeByRange((QY => ({
          changes: {
            from: QY.from,
            to: QY.to,
            insert: YY
          },
          range: NY.cursor(QY.from + YY.length)
        })))
      }
      changeByRange(YY) {
        let QY = this.selection,
          bY = YY(QY.TZ[0]),
          lY = this.changes(bY.changes),
          HY = [bY.range],
          vY = hQ(bY.effects);
        for (let qY = 1; qY < QY.TZ.length; qY++) {
          let bY = YY(QY.TZ[qY]),
            BY = this.changes(bY.changes),
            VY = BY.map(lY);
          for (let YY = 0; YY < qY; YY++) HY[YY] = HY[YY].map(VY);
          let yY = lY.mapDesc(BY, !0);
          HY.push(bY.range.map(yY)), lY = lY.compose(VY), vY = AQ.mapEffects(vY, VY).concat(AQ.mapEffects(hQ(bY.effects), yY))
        }
        return {
          changes: lY,
          selection: NY.create(HY, QY.mainIndex),
          effects: vY
        }
      }
      changes() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return YY instanceof zY ? YY : zY.of(YY, this.doc.length, this.facet(iQ.lineSeparator))
      }
      toText(YY) {
        return FY.of(YY.split(this.facet(iQ.lineSeparator) || wY))
      }
      sliceDoc() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
        return this.doc.sliceString(YY, QY, this.lineBreak)
      }
      facet(YY) {
        let QY = this.config.address[YY.id];
        return null == QY ? YY.default : (yQ(this, QY), pQ(this, QY))
      }
      toJSON(YY) {
        let QY = {
          doc: this.sliceDoc(),
          selection: this.selection.toJSON()
        };
        if (YY)
          for (let bY in YY) {
            let lY = YY[bY];
            lY instanceof JY && null != this.config.address[lY.id] && (QY[bY] = lY.spec.toJSON(this.field(YY[bY]), this))
          }
        return QY
      }
      static fromJSON(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          bY = arguments.length > 2 ? arguments[2] : void 0;
        if (!YY || "string" != typeof YY.doc) throw new RangeError("Invalid JSON representation for EditorState");
        let lY = [];
        if (bY)
          for (let HY in bY)
            if (Object.prototype.hasOwnProperty.call(YY, HY)) {
              let QY = bY[HY],
                vY = YY[HY];
              lY.push(QY.init((YY => QY.spec.fromJSON(vY, YY))))
            } return iQ.create({
          doc: YY.doc,
          selection: NY.fromJSON(YY.selection),
          extensions: QY.extensions ? lY.concat([QY.extensions]) : lY
        })
      }
      static create() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          QY = VQ.resolve(YY.extensions || [], new Map),
          bY = YY.doc instanceof FY ? YY.doc : FY.of((YY.doc || "").split(QY.staticFacet(iQ.lineSeparator) || wY)),
          lY = YY.selection ? YY.selection instanceof NY ? YY.selection : NY.single(YY.selection.anchor, YY.selection.head) : NY.single(0);
        return IY(lY, bY.length), QY.staticFacet(fQ) || (lY = lY.asSingle()), new iQ(QY, bY, lY, QY.dynamicSlots.map((() => null)), ((YY, QY) => QY.create(YY)), null)
      }
      get tabSize() {
        return this.facet(iQ.tabSize)
      }
      get lineBreak() {
        return this.facet(iQ.lineSeparator) || "\n"
      }
      get readOnly() {
        return this.facet(KQ)
      }
      phrase(YY) {
        for (var QY = arguments.length, bY = new Array(QY > 1 ? QY - 1 : 0), lY = 1; lY < QY; lY++) bY[lY - 1] = arguments[lY];
        for (let HY of this.facet(iQ.phrases))
          if (Object.prototype.hasOwnProperty.call(HY, YY)) {
            YY = HY[YY];
            break
          } return bY.length && (YY = YY.replace(/\$(\$|\d*)/g, ((YY, QY) => {
          if ("$" == QY) return "$";
          let lY = +(QY || 1);
          return !lY || lY > bY.length ? YY : bY[lY - 1]
        }))), YY
      }
      languageDataAt(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          lY = [];
        for (let HY of this.facet(ZQ))
          for (let vY of HY(this, QY, bY)) Object.prototype.hasOwnProperty.call(vY, YY) && lY.push(vY[YY]);
        return lY
      }
      charCategorizer(YY) {
        let QY = this.languageDataAt("wordChars", YY);
        return zQ(QY.length ? QY[0] : "")
      }
      wordAt(YY) {
        let {
          text: QY,
          from: bY,
          length: lY
        } = this.doc.lineAt(YY), HY = this.charCategorizer(YY), vY = YY - bY, qY = YY - bY;
        for (; vY > 0;) {
          let YY = rY(QY, vY, !1);
          if (HY(QY.slice(YY, vY)) != wQ.Word) break;
          vY = YY
        }
        for (; qY < lY;) {
          let YY = rY(QY, qY);
          if (HY(QY.slice(qY, YY)) != wQ.Word) break;
          qY = YY
        }
        return vY == qY ? null : NY.range(vY + bY, qY + bY)
      }
    }

    function uQ(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        lY = {};
      for (let HY of YY)
        for (let YY of Object.keys(HY)) {
          let QY = HY[YY],
            vY = lY[YY];
          if (void 0 === vY) lY[YY] = QY;
          else if (vY === QY || void 0 === QY);
          else {
            if (!Object.hasOwnProperty.call(bY, YY)) throw new Error("Config merge conflict for field " + YY);
            lY[YY] = bY[YY](vY, QY)
          }
        }
      for (let HY in QY) void 0 === lY[HY] && (lY[HY] = QY[HY]);
      return lY
    }
    iQ.allowMultipleSelections = fQ, iQ.tabSize = nY.define({
      combine: YY => YY.length ? YY[0] : 4
    }), iQ.lineSeparator = CQ, iQ.readOnly = KQ, iQ.phrases = nY.define({
      compare(YY, QY) {
        let bY = Object.keys(YY),
          lY = Object.keys(QY);
        return bY.length == lY.length && bY.every((bY => YY[bY] == QY[bY]))
      }
    }), iQ.languageData = ZQ, iQ.changeFilter = oQ, iQ.transactionFilter = FQ, iQ.transactionExtender = xQ, qQ.reconfigure = AQ.define();
    class OQ {
      eq(YY) {
        return this == YY
      }
      range(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YY;
        return tQ.create(YY, QY, this)
      }
    }

    function WQ(YY, QY) {
      return YY == QY || YY.constructor == QY.constructor && YY.eq(QY)
    }
    OQ.prototype.startSide = OQ.prototype.endSide = 0, OQ.prototype.point = !1, OQ.prototype.mapMode = dY.TrackDel;
    class tQ {
      constructor(YY, QY, bY) {
        this.from = YY, this.to = QY, this.value = bY
      }
      static create(YY, QY, bY) {
        return new tQ(YY, QY, bY)
      }
    }

    function EQ(YY, QY) {
      return YY.from - QY.from || YY.value.startSide - QY.value.startSide
    }
    class UQ {
      constructor(YY, QY, bY, lY) {
        this.from = YY, this.to = QY, this.value = bY, this.MbY = lY
      }
      get length() {
        return this.to[this.to.length - 1]
      }
      findIndex(YY, QY, bY) {
        let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          HY = bY ? this.to : this.from;
        for (let vY = lY, qY = HY.length;;) {
          if (vY == qY) return vY;
          let lY = vY + qY >> 1,
            BY = HY[lY] - YY || (bY ? this.value[lY].endSide : this.value[lY].startSide) - QY;
          if (lY == vY) return BY >= 0 ? vY : qY;
          BY >= 0 ? qY = lY : vY = lY + 1
        }
      }
      between(YY, QY, bY, lY) {
        for (let HY = this.findIndex(QY, -1e9, !0), vY = this.findIndex(bY, 1e9, !1, HY); HY < vY; HY++)
          if (!1 === lY(this.from[HY] + YY, this.to[HY] + YY, this.value[HY])) return !1
      }
      map(YY, QY) {
        let bY = [],
          lY = [],
          HY = [],
          vY = -1,
          qY = -1;
        for (let BY = 0; BY < this.value.length; BY++) {
          let VY, yY, pY = this.value[BY],
            ZY = this.from[BY] + YY,
            fY = this.to[BY] + YY;
          if (ZY == fY) {
            let YY = QY.mapPos(ZY, pY.startSide, pY.mapMode);
            if (null == YY) continue;
            if (VY = yY = YY, pY.startSide != pY.endSide && (yY = QY.mapPos(ZY, pY.endSide), yY < VY)) continue
          } else if (VY = QY.mapPos(ZY, pY.startSide), yY = QY.mapPos(fY, pY.endSide), VY > yY || VY == yY && pY.startSide > 0 && pY.endSide <= 0) continue;
          (yY - VY || pY.endSide - pY.startSide) < 0 || (vY < 0 && (vY = VY), pY.point && (qY = Math.max(qY, yY - VY)), bY.push(pY), lY.push(VY - vY), HY.push(yY - vY))
        }
        return {
          mapped: bY.length ? new UQ(lY, HY, bY, qY) : null,
          pos: vY
        }
      }
    }
    class NQ {
      constructor(YY, QY, bY, lY) {
        this.chunkPos = YY, this.chunk = QY, this.nextLayer = bY, this.MbY = lY
      }
      static create(YY, QY, bY, lY) {
        return new NQ(YY, QY, bY, lY)
      }
      get length() {
        let YY = this.chunk.length - 1;
        return YY < 0 ? 0 : Math.max(this.chunkEnd(YY), this.nextLayer.length)
      }
      get size() {
        if (this.isEmpty) return 0;
        let YY = this.nextLayer.size;
        for (let QY of this.chunk) YY += QY.value.length;
        return YY
      }
      chunkEnd(YY) {
        return this.chunkPos[YY] + this.chunk[YY].length
      }
      update(YY) {
        let {
          add: QY = [],
          sort: bY = !1,
          filterFrom: lY = 0,
          filterTo: HY = this.length
        } = YY, vY = YY.filter;
        if (0 == QY.length && !vY) return this;
        if (bY && (QY = QY.slice().sort(EQ)), this.isEmpty) return QY.length ? NQ.of(QY) : this;
        let qY = new nQ(this, null, -1).goto(0),
          BY = 0,
          VY = [],
          yY = new IQ;
        for (; qY.value || BY < QY.length;)
          if (BY < QY.length && (qY.from - QY[BY].from || qY.startSide - QY[BY].value.startSide) >= 0) {
            let YY = QY[BY++];
            yY.addInner(YY.from, YY.to, YY.value) || VY.push(YY)
          } else 1 == qY.rangeIndex && qY.chunkIndex < this.chunk.length && (BY == QY.length || this.chunkEnd(qY.chunkIndex) < QY[BY].from) && (!vY || lY > this.chunkEnd(qY.chunkIndex) || HY < this.chunkPos[qY.chunkIndex]) && yY.addChunk(this.chunkPos[qY.chunkIndex], this.chunk[qY.chunkIndex]) ? qY.nextChunk() : ((!vY || lY > qY.to || HY < qY.from || vY(qY.from, qY.to, qY.value)) && (yY.addInner(qY.from, qY.to, qY.value) || VY.push(tQ.create(qY.from, qY.to, qY.value))), qY.next());
        return yY.finishInner(this.nextLayer.isEmpty && !VY.length ? NQ.empty : this.nextLayer.update({
          add: VY,
          filter: vY,
          filterFrom: lY,
          filterTo: HY
        }))
      }
      map(YY) {
        if (YY.empty || this.isEmpty) return this;
        let QY = [],
          bY = [],
          lY = -1;
        for (let vY = 0; vY < this.chunk.length; vY++) {
          let HY = this.chunkPos[vY],
            qY = this.chunk[vY],
            BY = YY.touchesRange(HY, HY + qY.length);
          if (!1 === BY) lY = Math.max(lY, qY.MbY), QY.push(qY), bY.push(YY.mapPos(HY));
          else if (!0 === BY) {
            let {
              mapped: vY,
              pos: BY
            } = qY.map(HY, YY);
            vY && (lY = Math.max(lY, vY.MbY), QY.push(vY), bY.push(BY))
          }
        }
        let HY = this.nextLayer.map(YY);
        return 0 == QY.length ? HY : new NQ(bY, QY, HY || NQ.empty, lY)
      }
      between(YY, QY, bY) {
        if (!this.isEmpty) {
          for (let lY = 0; lY < this.chunk.length; lY++) {
            let HY = this.chunkPos[lY],
              vY = this.chunk[lY];
            if (QY >= HY && YY <= HY + vY.length && !1 === vY.between(HY, YY - HY, QY - HY, bY)) return
          }
          this.nextLayer.between(YY, QY, bY)
        }
      }
      iter() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return MQ.from([this]).goto(YY)
      }
      get isEmpty() {
        return this.nextLayer == this
      }
      static iter(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return MQ.from(YY).goto(QY)
      }
      static compare(YY, QY, bY, lY) {
        let HY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          vY = YY.filter((YY => YY.MbY > 0 || !YY.isEmpty && YY.MbY >= HY)),
          qY = QY.filter((YY => YY.MbY > 0 || !YY.isEmpty && YY.MbY >= HY)),
          BY = sQ(vY, qY, bY),
          VY = new XQ(vY, BY, HY),
          yY = new XQ(qY, BY, HY);
        bY.iterGaps(((YY, QY, bY) => TQ(VY, YY, yY, QY, bY, lY))), bY.empty && 0 == bY.length && TQ(VY, 0, yY, 0, 0, lY)
      }
      static eq(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          lY = arguments.length > 3 ? arguments[3] : void 0;
        null == lY && (lY = 999999999);
        let HY = YY.filter((YY => !YY.isEmpty && QY.indexOf(YY) < 0)),
          vY = QY.filter((QY => !QY.isEmpty && YY.indexOf(QY) < 0));
        if (HY.length != vY.length) return !1;
        if (!HY.length) return !0;
        let qY = sQ(HY, vY),
          BY = new XQ(HY, qY, 0).goto(bY),
          VY = new XQ(vY, qY, 0).goto(bY);
        for (;;) {
          if (BY.to != VY.to || !RQ(BY.active, VY.active) || BY.point && (!VY.point || !WQ(BY.point, VY.point))) return !1;
          if (BY.to > lY) return !0;
          BY.next(), VY.next()
        }
      }
      static spans(YY, QY, bY, lY) {
        let HY = new XQ(YY, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(QY),
          vY = QY,
          qY = HY.openStart;
        for (;;) {
          let YY = Math.min(HY.to, bY);
          if (HY.point) {
            let bY = HY.activeForPoint(HY.to),
              BY = HY.pointFrom < QY ? bY.length + 1 : HY.point.startSide < 0 ? bY.length : Math.min(bY.length, qY);
            lY.point(vY, YY, HY.point, bY, BY, HY.pointRank), qY = Math.min(HY.openEnd(YY), bY.length)
          } else YY > vY && (lY.span(vY, YY, HY.active, qY), qY = HY.openEnd(YY));
          if (HY.to > bY) return qY + (HY.point && HY.to > bY ? 1 : 0);
          vY = HY.to, HY.next()
        }
      }
      static of (YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bY = new IQ;
        for (let lY of YY instanceof tQ ? [YY] : QY ? function(YY) {
            if (YY.length > 1)
              for (let QY = YY[0], bY = 1; bY < YY.length; bY++) {
                let lY = YY[bY];
                if (EQ(QY, lY) > 0) return YY.slice().sort(EQ);
                QY = lY
              }
            return YY
          }(YY) : YY) bY.add(lY.from, lY.to, lY.value);
        return bY.finish()
      }
      static join(YY) {
        if (!YY.length) return NQ.empty;
        let QY = YY[YY.length - 1];
        for (let bY = YY.length - 2; bY >= 0; bY--)
          for (let lY = YY[bY]; lY != NQ.empty; lY = lY.nextLayer) QY = new NQ(lY.chunkPos, lY.chunk, QY, Math.max(lY.MbY, QY.MbY));
        return QY
      }
    }
    NQ.empty = new NQ([], [], null, -1), NQ.empty.nextLayer = NQ.empty;
    class IQ {
      finishChunk(YY) {
        this.chunks.push(new UQ(this.from, this.to, this.value, this.MbY)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.MbY), this.MbY = -1, YY && (this.from = [], this.to = [], this.value = [])
      }
      constructor() {
        this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.MbY = -1, this.setMaxPoint = -1, this.nextLayer = null
      }
      add(YY, QY, bY) {
        this.addInner(YY, QY, bY) || (this.nextLayer || (this.nextLayer = new IQ)).add(YY, QY, bY)
      }
      addInner(YY, QY, bY) {
        let lY = YY - this.lastTo || bY.startSide - this.last.endSide;
        if (lY <= 0 && (YY - this.lastFrom || bY.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
        return !(lY < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = YY), this.from.push(YY - this.chunkStart), this.to.push(QY - this.chunkStart), this.last = bY, this.lastFrom = YY, this.lastTo = QY, this.value.push(bY), bY.point && (this.MbY = Math.max(this.MbY, QY - YY)), !0)
      }
      addChunk(YY, QY) {
        if ((YY - this.lastTo || QY.value[0].startSide - this.last.endSide) < 0) return !1;
        this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, QY.MbY), this.chunks.push(QY), this.chunkPos.push(YY);
        let bY = QY.value.length - 1;
        return this.last = QY.value[bY], this.lastFrom = QY.from[bY] + YY, this.lastTo = QY.to[bY] + YY, !0
      }
      finish() {
        return this.finishInner(NQ.empty)
      }
      finishInner(YY) {
        if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return YY;
        let QY = NQ.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(YY) : YY, this.setMaxPoint);
        return this.from = null, QY
      }
    }

    function sQ(YY, QY, bY) {
      let lY = new Map;
      for (let vY of YY)
        for (let YY = 0; YY < vY.chunk.length; YY++) vY.chunk[YY].MbY <= 0 && lY.set(vY.chunk[YY], vY.chunkPos[YY]);
      let HY = new Set;
      for (let vY of QY)
        for (let YY = 0; YY < vY.chunk.length; YY++) {
          let QY = lY.get(vY.chunk[YY]);
          null == QY || (bY ? bY.mapPos(QY) : QY) != vY.chunkPos[YY] || (null === bY || void 0 === bY ? void 0 : bY.touchesRange(QY, QY + vY.chunk[YY].length)) || HY.add(vY.chunk[YY])
        }
      return HY
    }
    class nQ {
      constructor(YY, QY, bY) {
        let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.layer = YY, this.skip = QY, this.abY = bY, this.rank = lY
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      get endSide() {
        return this.value ? this.value.endSide : 0
      }
      goto(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(YY, QY, !1), this
      }
      gotoInner(YY, QY, bY) {
        for (; this.chunkIndex < this.layer.chunk.length;) {
          let QY = this.layer.chunk[this.chunkIndex];
          if (!(this.skip && this.skip.has(QY) || this.layer.chunkEnd(this.chunkIndex) < YY || QY.MbY < this.abY)) break;
          this.chunkIndex++, bY = !1
        }
        if (this.chunkIndex < this.layer.chunk.length) {
          let lY = this.layer.chunk[this.chunkIndex].findIndex(YY - this.layer.chunkPos[this.chunkIndex], QY, !0);
          (!bY || this.rangeIndex < lY) && this.setRangeIndex(lY)
        }
        this.next()
      }
      forward(YY, QY) {
        (this.to - YY || this.endSide - QY) < 0 && this.gotoInner(YY, QY, !0)
      }
      next() {
        for (;;) {
          if (this.chunkIndex == this.layer.chunk.length) {
            this.from = this.to = 1e9, this.value = null;
            break
          } {
            let YY = this.layer.chunkPos[this.chunkIndex],
              QY = this.layer.chunk[this.chunkIndex],
              bY = YY + QY.from[this.rangeIndex];
            if (this.from = bY, this.to = YY + QY.to[this.rangeIndex], this.value = QY.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.abY < 0 || this.value.point && this.to - this.from >= this.abY) break
          }
        }
      }
      setRangeIndex(YY) {
        if (YY == this.layer.chunk[this.chunkIndex].value.length) {
          if (this.chunkIndex++, this.skip)
            for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
          this.rangeIndex = 0
        } else this.rangeIndex = YY
      }
      nextChunk() {
        this.chunkIndex++, this.rangeIndex = 0, this.next()
      }
      compare(YY) {
        return this.from - YY.from || this.startSide - YY.startSide || this.rank - YY.rank || this.to - YY.to || this.endSide - YY.endSide
      }
    }
    class MQ {
      constructor(YY) {
        this.heap = YY
      }
      static from(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          lY = [];
        for (let HY = 0; HY < YY.length; HY++)
          for (let vY = YY[HY]; !vY.isEmpty; vY = vY.nextLayer) vY.MbY >= bY && lY.push(new nQ(vY, QY, bY, HY));
        return 1 == lY.length ? lY[0] : new MQ(lY)
      }
      get startSide() {
        return this.value ? this.value.startSide : 0
      }
      goto(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        for (let bY of this.heap) bY.goto(YY, QY);
        for (let bY = this.heap.length >> 1; bY >= 0; bY--) aQ(this.heap, bY);
        return this.next(), this
      }
      forward(YY, QY) {
        for (let bY of this.heap) bY.forward(YY, QY);
        for (let bY = this.heap.length >> 1; bY >= 0; bY--) aQ(this.heap, bY);
        (this.to - YY || this.value.endSide - QY) < 0 && this.next()
      }
      next() {
        if (0 == this.heap.length) this.from = this.to = 1e9, this.value = null, this.rank = -1;
        else {
          let YY = this.heap[0];
          this.from = YY.from, this.to = YY.to, this.value = YY.value, this.rank = YY.rank, YY.value && YY.next(), aQ(this.heap, 0)
        }
      }
    }

    function aQ(YY, QY) {
      for (let bY = YY[QY];;) {
        let lY = 1 + (QY << 1);
        if (lY >= YY.length) break;
        let HY = YY[lY];
        if (lY + 1 < YY.length && HY.compare(YY[lY + 1]) >= 0 && (HY = YY[lY + 1], lY++), bY.compare(HY) < 0) break;
        YY[lY] = bY, YY[QY] = HY, QY = lY
      }
    }
    class XQ {
      constructor(YY, QY, bY) {
        this.abY = bY, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = MQ.from(YY, QY, bY)
      }
      goto(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
        return this.cursor.goto(YY, QY), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = YY, this.endSide = QY, this.openStart = -1, this.next(), this
      }
      forward(YY, QY) {
        for (; this.minActive > -1 && (this.activeTo[this.minActive] - YY || this.active[this.minActive].endSide - QY) < 0;) this.removeActive(this.minActive);
        this.cursor.forward(YY, QY)
      }
      removeActive(YY) {
        SQ(this.active, YY), SQ(this.activeTo, YY), SQ(this.activeRank, YY), this.minActive = kQ(this.active, this.activeTo)
      }
      addActive(YY) {
        let QY = 0,
          {
            value: bY,
            to: lY,
            rank: HY
          } = this.cursor;
        for (; QY < this.activeRank.length && (HY - this.activeRank[QY] || lY - this.activeTo[QY]) > 0;) QY++;
        JQ(this.active, QY, bY), JQ(this.activeTo, QY, lY), JQ(this.activeRank, QY, HY), YY && JQ(YY, QY, this.cursor.from), this.minActive = kQ(this.active, this.activeTo)
      }
      next() {
        let YY = this.to,
          QY = this.point;
        this.point = null;
        let bY = this.openStart < 0 ? [] : null;
        for (;;) {
          let lY = this.minActive;
          if (lY > -1 && (this.activeTo[lY] - this.cursor.from || this.active[lY].endSide - this.cursor.startSide) < 0) {
            if (this.activeTo[lY] > YY) {
              this.to = this.activeTo[lY], this.endSide = this.active[lY].endSide;
              break
            }
            this.removeActive(lY), bY && SQ(bY, lY)
          } else {
            if (!this.cursor.value) {
              this.to = this.endSide = 1e9;
              break
            }
            if (this.cursor.from > YY) {
              this.to = this.cursor.from, this.endSide = this.cursor.startSide;
              break
            } {
              let YY = this.cursor.value;
              if (YY.point) {
                if (!(QY && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
                  this.point = YY, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = YY.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
                  break
                }
                this.cursor.next()
              } else this.addActive(bY), this.cursor.next()
            }
          }
        }
        if (bY) {
          this.openStart = 0;
          for (let QY = bY.length - 1; QY >= 0 && bY[QY] < YY; QY--) this.openStart++
        }
      }
      activeForPoint(YY) {
        if (!this.active.length) return this.active;
        let QY = [];
        for (let bY = this.active.length - 1; bY >= 0 && !(this.activeRank[bY] < this.pointRank); bY--)(this.activeTo[bY] > YY || this.activeTo[bY] == YY && this.active[bY].endSide >= this.point.endSide) && QY.push(this.active[bY]);
        return QY.reverse()
      }
      openEnd(YY) {
        let QY = 0;
        for (let bY = this.activeTo.length - 1; bY >= 0 && this.activeTo[bY] > YY; bY--) QY++;
        return QY
      }
    }

    function TQ(YY, QY, bY, lY, HY, vY) {
      YY.goto(QY), bY.goto(lY);
      let qY = lY + HY,
        BY = lY,
        VY = lY - QY,
        yY = !!vY.boundChange;
      for (let pY = !1;;) {
        let QY = YY.to + VY - bY.to,
          lY = QY || YY.endSide - bY.endSide,
          HY = lY < 0 ? YY.to + VY : bY.to,
          ZY = Math.min(HY, qY);
        if (YY.point || bY.point ? (YY.point && bY.point && WQ(YY.point, bY.point) && RQ(YY.activeForPoint(YY.to), bY.activeForPoint(bY.to)) || vY.comparePoint(BY, ZY, YY.point, bY.point), pY = !1) : (pY && vY.boundChange(BY), ZY > BY && !RQ(YY.active, bY.active) && vY.compareRange(BY, ZY, YY.active, bY.active), yY && ZY < qY && (QY || YY.openEnd(HY) != bY.openEnd(HY)) && (pY = !0)), HY > qY) break;
        BY = HY, lY <= 0 && YY.next(), lY >= 0 && bY.next()
      }
    }

    function RQ(YY, QY) {
      if (YY.length != QY.length) return !1;
      for (let bY = 0; bY < YY.length; bY++)
        if (YY[bY] != QY[bY] && !WQ(YY[bY], QY[bY])) return !1;
      return !0
    }

    function SQ(YY, QY) {
      for (let bY = QY, lY = YY.length - 1; bY < lY; bY++) YY[bY] = YY[bY + 1];
      YY.pop()
    }

    function JQ(YY, QY, bY) {
      for (let lY = YY.length - 1; lY >= QY; lY--) YY[lY + 1] = YY[lY];
      YY[QY] = bY
    }

    function kQ(YY, QY) {
      let bY = -1,
        lY = 1e9;
      for (let HY = 0; HY < QY.length; HY++)(QY[HY] - lY || YY[HY].endSide - YY[bY].endSide) < 0 && (bY = HY, lY = QY[HY]);
      return bY
    }

    function Yb(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : YY.length,
        lY = 0;
      for (let HY = 0; HY < bY && HY < YY.length;) 9 == YY.charCodeAt(HY) ? (lY += QY - lY % QY, HY++) : (lY++, HY = rY(YY, HY));
      return lY
    }

    function Qb(YY, QY, bY, lY) {
      for (let HY = 0, vY = 0;;) {
        if (vY >= QY) return HY;
        if (HY == YY.length) break;
        vY += 9 == YY.charCodeAt(HY) ? bY - vY % bY : 1, HY = rY(YY, HY)
      }
      return !0 === lY ? -1 : YY.length
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);