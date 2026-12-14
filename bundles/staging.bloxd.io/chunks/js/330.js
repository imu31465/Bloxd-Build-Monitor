export const id = 330;
export const ids = [330];
export const modules = {
  43175: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => VY,
      d: () => BY,
      f: () => qY
    });
    var lY = bY(43179),
      HY = bY(7455),
      vY = bY(43182);

    function qY(YY) {
      return YY.payloadKind === HY.mc.Msgpack ? (0, lY.b)(YY.payload) : void 0
    }

    function BY(YY, QY) {
      if (QY.payloadKind === HY.mc.Bytes || QY.payloadKind === HY.mc.MsgpackBin) return (0, vY.e)(YY, QY.payload)
    }

    function VY(YY) {
      return null !== YY && "object" === typeof YY
    }
  },
  43187: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => ZY,
      f: () => fY,
      i: () => CY,
      k: () => pY,
      n: () => xY
    });
    var lY = bY(7455),
      HY = bY(41092);
    const vY = new Map,
      qY = new Set,
      BY = new Set;
    let VY = 0,
      yY = 0;

    function pY(YY, QY) {
      let bY = vY.get(YY);
      return bY || (bY = new Set, vY.set(YY, bY)), bY.add(QY), () => {
        bY.delete(QY)
      }
    }

    function ZY() {
      return 0 !== VY
    }

    function fY(YY) {
      return qY.add(YY), () => {
        qY.delete(YY)
      }
    }

    function CY(YY) {
      return BY.add(YY), () => {
        BY.delete(YY)
      }
    }
    const oY = "A raw message listener threw";

    function FY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qY;
      for (const lY of QY) try {
        lY()
      } catch (bY) {
        YY ? (0, HY.m)(bY, oY) : console.error(oY, bY)
      }
    }
    const xY = {
      fire: function(YY) {
        if ("connection" === YY.type) {
          const QY = YY.phase === lY.D.Activated && YY.conn !== VY && YY.conn > yY,
            bY = (YY.phase === lY.D.Left || YY.phase === lY.D.Closed) && YY.conn === VY;
          return void(QY || bY ? (VY = QY ? YY.conn : 0, FY(!0)) : YY.phase === lY.D.Resumed && 0 !== VY && YY.conn > yY && (VY = YY.conn, FY(!0, BY)))
        }
        const QY = vY.get(YY.vB);
        if (QY && YY.conn === VY && 0 !== VY)
          for (const lY of QY) try {
            lY(YY)
          } catch (bY) {
            (0, HY.m)(bY, oY)
          }
      },
      close: function(YY) {
        yY = Math.max(yY, YY, VY), 0 !== VY && (VY = 0, FY(!1))
      }
    }
  },
  43179: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => HY,
      d: () => pY
    });
    const lY = new TextDecoder;

    function HY(YY) {
      const QY = new vY(YY),
        bY = QY.value();
      if (QY.at !== YY.length) throw new Error(`msgpack: ${YY.length-QY.at} bytes after the value`);
      return bY
    }
    class vY {
      constructor(YY) {
        this.bytes = YY, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(YY.buffer, YY.byteOffset, YY.byteLength)
      }
      value() {
        const YY = this.u8();
        if (YY <= 127) return YY;
        if (YY >= 224) return YY - 256;
        if (YY >= 128 && YY <= 143) return this.map(15 & YY);
        if (YY >= 144 && YY <= 159) return this.array(15 & YY);
        if (YY >= 160 && YY <= 191) return this.str(31 & YY);
        switch (YY) {
          case 192:
            return null;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            return this.bin(this.u8());
          case 197:
            return this.bin(this.u16());
          case 198:
            return this.bin(this.u32());
          case 199:
            return this.ext(this.u8());
          case 200:
            return this.ext(this.u16());
          case 201:
            return this.ext(this.u32());
          case 202:
            return this.view.getFloat32(this.take(4), !1);
          case 203:
            return this.view.getFloat64(this.take(8), !1);
          case 204:
            return this.u8();
          case 205:
            return this.u16();
          case 206:
            return this.u32();
          case 207:
            return this.int64(!1);
          case 208:
            return this.view.getInt8(this.take(1));
          case 209:
            return this.view.getInt16(this.take(2), !1);
          case 210:
            return this.view.getInt32(this.take(4), !1);
          case 211:
            return this.int64(!0);
          case 212:
            return this.ext(1);
          case 213:
            return this.ext(2);
          case 214:
            return this.ext(4);
          case 215:
            return this.ext(8);
          case 216:
            return this.ext(16);
          case 217:
            return this.str(this.u8());
          case 218:
            return this.str(this.u16());
          case 219:
            return this.str(this.u32());
          case 220:
            return this.array(this.u16());
          case 221:
            return this.array(this.u32());
          case 222:
            return this.map(this.u16());
          case 223:
            return this.map(this.u32());
          default:
            throw new Error(`msgpack: unknown byte 0x${YY.toString(16)} at ${this.at-1}`)
        }
      }
      take(YY) {
        const QY = this.at;
        if (QY + YY > this.bytes.length) throw new Error(`msgpack: ${YY} bytes past the end at ${QY}`);
        return this.at = QY + YY, QY
      }
      u8() {
        return this.view.getUint8(this.take(1))
      }
      u16() {
        return this.view.getUint16(this.take(2), !1)
      }
      u32() {
        return this.view.getUint32(this.take(4), !1)
      }
      int64(YY) {
        const QY = this.take(8);
        return YY ? this.view.getBigInt64(QY, !1) : this.view.getBigUint64(QY, !1)
      }
      str(YY) {
        const QY = this.take(YY),
          bY = this.bytes;
        if (YY < 16) {
          let HY = "";
          for (let vY = QY; vY < QY + YY; vY++) {
            const qY = bY[vY];
            if (qY >= 128) return lY.decode(bY.subarray(QY, QY + YY));
            HY += String.fromCharCode(qY)
          }
          return HY
        }
        return lY.decode(bY.subarray(QY, QY + YY))
      }
      bin(YY) {
        const QY = this.take(YY);
        return this.bytes.subarray(QY, QY + YY)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(YY) {
        this.enter();
        const QY = [];
        for (let bY = 0; bY < YY; bY++) QY.push(this.value());
        return this.depth--, QY
      }
      map(YY) {
        this.enter();
        const QY = {};
        for (let bY = 0; bY < YY; bY++) {
          const YY = this.value(),
            bY = this.value();
          QY["__proto__" === YY ? "__proto_" : String(YY)] = bY
        }
        return this.depth--, QY
      }
      ext(YY) {
        const QY = this.view.getInt8(this.take(1)),
          bY = this.take(YY);
        if (0 !== QY) {
          if (-1 === QY) {
            if (1 === YY) return new Date(NaN);
            if (4 === YY) return new Date(1e3 * this.view.getUint32(bY, !1));
            if (8 === YY) {
              const YY = this.view.getUint32(bY, !1),
                QY = YY >>> 2,
                lY = 4294967296 * (3 & YY) + this.view.getUint32(bY + 4, !1);
              return new Date(1e3 * lY + QY / 1e6)
            }
            if (12 === YY) {
              const YY = this.view.getUint32(bY, !1),
                QY = 4294967296 * this.view.getInt32(bY + 4, !1) + this.view.getUint32(bY + 8, !1);
              return new Date(1e3 * QY + YY / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${QY} of ${YY} bytes`)
        }
      }
    }
    const qY = new TextEncoder,
      BY = -(2n ** 63n),
      VY = 2n ** 63n - 1n,
      yY = 2n ** 64n - 1n;

    function pY(YY) {
      const QY = new ZY;
      return QY.value(YY, 0), QY.bytes()
    }
    class ZY {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(YY, QY) {
        if (QY > 512) throw new Error("msgpack: nested too deep");
        switch (typeof YY) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(YY ? 195 : 194);
          case "number":
            return void this.number(YY);
          case "bigint":
            return void this.bigint(YY);
          case "string":
            return void this.string(YY);
          case "object":
            if (null === YY) this.u8(192);
            else if (YY instanceof Uint8Array) this.head(YY.length, 196, -1, 197, 198), this.room(YY.length), this.buf.set(YY, this.at), this.at += YY.length;
            else if (Array.isArray(YY)) {
              this.head(YY.length, 220, 144, 220, 221);
              for (const bY of YY) this.value(bY, QY + 1)
            } else {
              var bY, lY;
              if (Object.getPrototypeOf(YY) !== Object.prototype && null !== Object.getPrototypeOf(YY)) throw new Error(`msgpack: can't encode a ${null!==(bY=null===(lY=YY.constructor)||void 0===lY?void 0:lY.name)&&void 0!==bY?bY:"object"}`);
              {
                const bY = Object.keys(YY);
                this.head(bY.length, 222, 128, 222, 223);
                for (const lY of bY) this.string(lY), this.value(YY[lY], QY + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof YY)
        }
      }
      number(YY) {
        Number.isInteger(YY) && YY >= -2147483648 && YY <= 4294967295 ? YY >= 0 ? YY < 128 ? this.u8(YY) : YY < 256 ? (this.u8(204), this.u8(YY)) : YY < 65536 ? (this.u8(205), this.u16(YY)) : (this.u8(206), this.u32(YY)) : YY >= -32 ? this.u8(YY + 256) : YY >= -128 ? (this.u8(208), this.u8(YY + 256)) : YY >= -32768 ? (this.u8(209), this.u16(YY + 65536)) : (this.u8(210), this.u32(YY >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, YY, !1), this.at += 8)
      }
      bigint(YY) {
        const QY = YY >= BY && YY <= VY;
        if (!QY && (YY < 0n || YY > yY)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(QY ? 211 : 207), this.room(8), QY ? this.view.setBigInt64(this.at, YY, !1) : this.view.setBigUint64(this.at, YY, !1), this.at += 8
      }
      string(YY) {
        const QY = qY.encode(YY);
        this.head(QY.length, 217, 160, 218, 219), this.room(QY.length), this.buf.set(QY, this.at), this.at += QY.length
      }
      head(YY, QY, bY, lY, HY) {
        bY >= 0 && YY < (160 === bY ? 32 : 16) ? this.u8(bY | YY) : QY !== lY && YY < 256 ? (this.u8(QY), this.u8(YY)) : YY < 65536 ? (this.u8(lY), this.u16(YY)) : (this.u8(HY), this.u32(YY))
      }
      room(YY) {
        if (this.at + YY <= this.buf.length) return;
        let QY = 2 * this.buf.length;
        for (; QY < this.at + YY;) QY *= 2;
        const bY = new Uint8Array(QY);
        bY.set(this.buf.subarray(0, this.at)), this.buf = bY, this.view = new DataView(bY.buffer)
      }
      u8(YY) {
        this.room(1), this.buf[this.at++] = YY
      }
      u16(YY) {
        this.room(2), this.view.setUint16(this.at, YY, !1), this.at += 2
      }
      u32(YY) {
        this.room(4), this.view.setUint32(this.at, YY, !1), this.at += 4
      }
    }
  },
  43182: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY
    });
    var lY = bY(43171);
    const HY = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class vY {
      constructor(YY) {
        this.buf = YY, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let YY = this.u8(),
          QY = 127 & YY,
          bY = 128;
        for (; 128 & YY;) {
          if (bY > 2 ** 63) throw new RangeError("avro: varint too long");
          YY = this.u8(), QY += (127 & YY) * bY, bY *= 128
        }
        return QY % 2 === 1 ? -(QY + 1) / 2 : QY / 2
      }
      float() {
        const YY = this.take(4);
        return this.floats().getFloat32(YY, !0)
      }
      double() {
        const YY = this.take(8);
        return this.floats().getFloat64(YY, !0)
      }
      str() {
        const YY = this.size(),
          QY = this.take(YY),
          bY = QY + YY;
        if (YY <= 32) {
          let YY = "";
          for (let lY = QY; lY < bY; lY++) {
            const vY = this.buf[lY];
            if (vY >= 128) return HY.decode(this.buf.subarray(QY, bY));
            YY += String.fromCharCode(vY)
          }
          return YY
        }
        return HY.decode(this.buf.subarray(QY, bY))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(YY) {
        const QY = this.take(YY);
        return this.buf.slice(QY, QY + YY)
      }
      index(YY) {
        const QY = this.long();
        if (!(QY >= 0 && QY < YY)) throw new RangeError(`avro: index ${QY} of ${YY}`);
        return QY
      }
      bZ(YY) {
        const QY = [];
        for (let bY = this.long(); 0 !== bY; bY = this.long()) {
          bY = this.block(bY);
          for (let lY = 0; lY < bY; lY++) QY.push(YY(this))
        }
        return QY
      }
      map(YY) {
        const QY = {};
        for (let bY = this.long(); 0 !== bY; bY = this.long()) {
          bY = this.block(bY);
          for (let lY = 0; lY < bY; lY++) {
            QY[this.str()] = YY(this)
          }
        }
        return QY
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(YY) {
        let QY = YY;
        if (QY < 0 && (QY = -QY, this.long()), QY > this.buf.length - this.at) throw new RangeError(`avro: block of ${QY} items in ${this.buf.length-this.at} bytes`);
        return QY
      }
      floats() {
        return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
      }
      size() {
        const YY = this.long();
        if (YY < 0) throw new RangeError(`avro: length ${YY}`);
        return YY
      }
      u8() {
        const YY = this.buf[this.at];
        if (void 0 === YY) throw new RangeError("avro: truncated");
        return this.at++, YY
      }
      take(YY) {
        const QY = this.at;
        if (YY > this.buf.length - QY) throw new RangeError("avro: truncated");
        return this.at = QY + YY, QY
      }
    }

    function qY(YY, QY) {
      const bY = new vY(QY),
        HY = (0, lY.hb)(YY, bY);
      return bY.end(), HY
    }
  },
  43171: (YY, QY, bY) => {
    bY.d(QY, {
      $: () => oY,
      C: () => qY,
      E: () => cY,
      G: () => HY,
      J: () => BY,
      K: () => CY,
      L: () => rY,
      O: () => PY,
      R: () => LY,
      U: () => pY,
      W: () => ZY,
      Z: () => jY,
      bb: () => DY,
      cb: () => FY,
      d: () => AY,
      eb: () => VY,
      h: () => xY,
      hb: () => hY,
      l: () => KY,
      m: () => eY,
      n: () => mY,
      o: () => lY,
      p: () => vY,
      t: () => GY,
      x: () => fY,
      z: () => yY
    });
    const lY = 2,
      HY = 12,
      vY = 27,
      qY = 40,
      BY = 52,
      VY = 59,
      yY = 63,
      pY = 83,
      ZY = 84,
      fY = 89,
      CY = 91,
      oY = 93,
      FY = 94,
      xY = 95,
      KY = 97,
      eY = 101,
      DY = 102,
      GY = 73,
      AY = 16,
      LY = 86,
      mY = 60,
      PY = 17,
      rY = 56,
      jY = 100,
      cY = 81;

    function hY(YY, QY) {
      switch (YY) {
        case lY:
          return function(YY) {
            return {
              wY: TY(YY),
              dY: YY.float(),
              gY: YY.long()
            }
          }(QY);
        case HY:
          return function(YY) {
            return {
              vY: iY(YY),
              qY: iY(YY)
            }
          }(QY);
        case vY:
          return function(YY) {
            return {
              nH: YY.bool(),
              aH: iY(YY)
            }
          }(QY);
        case qY:
          return QY.str();
        case BY:
          return function(YY) {
            return {
              id: YY.long(),
              mb: qQ(YY)
            }
          }(QY);
        case VY:
          return function(YY) {
            return {
              wQ: iY(YY),
              dQ: VQ(YY)
            }
          }(QY);
        case yY:
          return QY.str();
        case pY:
        case ZY:
          return QY.long();
        case fY:
          return function(YY) {
            return {
              lQ: YY.long(),
              vQ: YY.bool(),
              qQ: YY.float()
            }
          }(QY);
        case CY:
          return QY.long();
        case oY:
          return function(YY) {
            return {
              UY: YY.bool(),
              NY: ZQ(YY)
            }
          }(QY);
        case FY:
          return function(YY) {
            return {
              id: YY.str(),
              position: pQ(YY),
              yY: fQ(YY),
              style: UY(YY),
              CY: YY.bool()
            }
          }(QY);
        case xY:
          return function(YY) {
            return {
              id: iY(YY)
            }
          }(QY);
        case KY:
          return function(YY) {
            return {
              Vv: YY.long(),
              yv: YY.str(),
              pv: HQ(YY),
              Zv: HQ(YY),
              fv: iY(YY),
              Cv: iY(YY),
              ov: iY(YY),
              Fv: iY(YY),
              xv: iY(YY),
              Kv: HQ(YY),
              ev: HQ(YY),
              Dv: iY(YY),
              Gv: iY(YY),
              Av: iY(YY)
            }
          }(QY);
        case eY:
          return QY.str();
        case DY:
          return QY.long();
        case GY:
          return function(YY) {
            return {
              FH: YY.long(),
              xH: YY.str(),
              KH: YY.float()
            }
          }(QY);
        case AY:
          return function(YY) {
            return {
              pb: YY.bool(),
              Zb: iY(YY),
              fb: YY.str(),
              Cb: oQ(YY),
              ob: oQ(YY),
              Fb: YY.bool(),
              xb: YY.long(),
              Kb: FQ(YY)
            }
          }(QY);
        case LY:
          return function(YY) {
            return {
              Bv: iY(YY)
            }
          }(QY);
        case mY:
          return function(YY) {
            return {
              kH: YY.str(),
              Yv: YY.str(),
              Qv: xQ(YY),
              Lv: YY.str(),
              mv: JY(YY),
              Pv: YY.float()
            }
          }(QY);
        case PY:
          return function(YY) {
            return {
              kH: YY.str(),
              Yv: YY.str(),
              Qv: xQ(YY)
            }
          }(QY);
        case rY:
          return function(YY) {
            return YY.bZ(KQ)
          }(QY);
        case jY:
          return function(YY) {
            return {
              eY: DQ(YY),
              mY: sY(YY)
            }
          }(QY);
        case cY:
          return function(YY) {
            return {
              Cl: YY.bool(),
              ol: iY(YY),
              Fl: AQ(YY),
              Kl: WQ(YY)
            }
          }(QY);
        default:
          throw new Error(`no reader for to-client message ${YY}`)
      }
    }

    function wY(YY) {
      return {
        entityName: YY.str()
      }
    }

    function dY(YY) {
      const QY = YY.index(4);
      return 0 === QY ? YY.str() : 1 === QY ? YY.long() : 2 === QY ? YY.bool() : wY(YY)
    }

    function gY(YY) {
      return 0 === YY.index(2) ? null : function(YY) {
        return YY.map(dY)
      }(YY)
    }

    function zY(YY) {
      return {
        translationKey: YY.str(),
        params: gY(YY)
      }
    }

    function iY(YY) {
      return 0 === YY.index(2) ? null : YY.str()
    }

    function uY(YY) {
      return 0 === YY.index(2) ? null : function(YY) {
        return {
          color: iY(YY),
          colour: iY(YY),
          fontSize: iY(YY)
        }
      }(YY)
    }

    function OY(YY) {
      return {
        icon: YY.str(),
        style: uY(YY)
      }
    }

    function WY(YY) {
      const QY = YY.index(3);
      return 0 === QY ? {
        string: YY.str()
      } : 1 === QY ? {
        styledEntityName: wY(YY)
      } : {
        styledTranslatedText: zY(YY)
      }
    }

    function tY(YY) {
      const QY = YY.index(3);
      return 0 === QY ? null : 1 === QY ? YY.str() : YY.long()
    }

    function EY(YY) {
      return 0 === YY.index(2) ? null : YY.float()
    }

    function UY(YY) {
      return 0 === YY.index(2) ? null : function(YY) {
        return {
          color: iY(YY),
          colour: iY(YY),
          fontWeight: tY(YY),
          fontStyle: iY(YY),
          fontSize: iY(YY),
          opacity: EY(YY)
        }
      }(YY)
    }

    function NY(YY) {
      return {
        str: WY(YY),
        style: UY(YY),
        clickableUrl: iY(YY)
      }
    }

    function IY(YY) {
      return YY.str()
    }

    function sY(YY) {
      return YY.bZ(IY)
    }

    function nY(YY) {
      return 0 === YY.index(2) ? null : sY(YY)
    }

    function MY(YY) {
      return {
        type: YY.str(),
        progress: YY.float(),
        width: iY(YY),
        height: iY(YY),
        colours: nY(YY),
        backgroundColour: iY(YY)
      }
    }

    function aY(YY) {
      return {
        type: YY.str(),
        action: YY.str(),
        style: UY(YY)
      }
    }

    function XY(YY) {
      const QY = YY.index(7);
      return 0 === QY ? {
        string: YY.str()
      } : 1 === QY ? {
        entityName: wY(YY)
      } : 2 === QY ? {
        translatedText: zY(YY)
      } : 3 === QY ? {
        styledIcon: OY(YY)
      } : 4 === QY ? {
        pY: NY(YY)
      } : 5 === QY ? {
        styledProgressBar: MY(YY)
      } : {
        styledKeyBinding: aY(YY)
      }
    }

    function TY(YY) {
      return YY.bZ(XY)
    }
    const RY = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function SY(YY) {
      return RY[YY.index(5)]
    }

    function JY(YY) {
      return 0 === YY.index(2) ? null : YY.double()
    }

    function kY(YY) {
      return 0 === YY.index(2) ? null : function(YY) {
        return {
          cb: JY(YY),
          hb: YY.double(),
          wb: YY.double(),
          gb: YY.bool(),
          description: TY(YY),
          zb: YY.str(),
          scale: JY(YY),
          rotation: JY(YY)
        }
      }(YY)
    }

    function YQ(YY) {
      return 0 === YY.index(2) ? null : YY.bool()
    }

    function QQ(YY) {
      return 0 === YY.index(2) ? null : function(YY) {
        return {
          ub: YY.double(),
          icon: YY.str(),
          label: TY(YY),
          Ob: YY.bool(),
          scale: JY(YY),
          rotation: JY(YY),
          Wb: YQ(YY)
        }
      }(YY)
    }

    function bQ(YY) {
      return 0 === YY.index(2) ? null : function(YY) {
        return {
          cb: JY(YY),
          Eb: YY.double(),
          Ub: YY.double(),
          Nb: YY.double(),
          gravity: YY.double(),
          Ib: YY.double(),
          sb: YY.double(),
          nb: YY.double(),
          gb: YY.bool(),
          description: TY(YY),
          icon: iY(YY)
        }
      }(YY)
    }

    function lQ(YY) {
      return 0 === YY.index(2) ? null : function(YY) {
        return {
          speed: YY.double(),
          ab: YY.double(),
          label: TY(YY),
          icon: iY(YY),
          scale: JY(YY),
          rotation: JY(YY)
        }
      }(YY)
    }

    function HQ(YY) {
      return 0 === YY.index(2) ? null : YY.long()
    }

    function vQ(YY) {
      return 0 === YY.index(2) ? null : function(YY) {
        return {
          Tb: YY.long(),
          Rb: YY.double(),
          Sb: YY.double(),
          Jb: HQ(YY),
          label: TY(YY),
          icon: iY(YY)
        }
      }(YY)
    }

    function qQ(YY) {
      return {
        type: SY(YY),
        progressBar: kY(YY),
        timedClick: QQ(YY),
        gravityBar: bQ(YY),
        precisionBar: lQ(YY),
        rhythmClick: vQ(YY)
      }
    }
    const BQ = ["playerGone", "rateLimited"];

    function VQ(YY) {
      return 0 === YY.index(2) ? null : function(YY) {
        return BQ[YY.index(2)]
      }(YY)
    }

    function yQ(YY) {
      return YY.float()
    }

    function pQ(YY) {
      return YY.bZ(yQ)
    }

    function ZQ(YY) {
      return 0 === YY.index(2) ? null : pQ(YY)
    }

    function fQ(YY) {
      return 0 === YY.index(2) ? null : TY(YY)
    }

    function CQ(YY) {
      return YY.long()
    }

    function oQ(YY) {
      return 0 === YY.index(2) ? null : function(YY) {
        return YY.bZ(CQ)
      }(YY)
    }

    function FQ(YY) {
      return 0 === YY.index(2) ? null : function(YY) {
        return {
          XY: YY.str(),
          YQ: YY.long()
        }
      }(YY)
    }

    function xQ(YY) {
      const QY = YY.index(3);
      return 0 === QY ? null : 1 === QY ? YY.str() : zY(YY)
    }

    function KQ(YY) {
      return {
        kb: YY.str(),
        Yl: YY.str(),
        Ql: YY.str()
      }
    }

    function eQ(YY) {
      return {
        DY: YY.str(),
        GY: iY(YY),
        AY: iY(YY),
        LY: sY(YY)
      }
    }

    function DQ(YY) {
      return YY.bZ(eQ)
    }

    function GQ(YY) {
      return {
        xl: YY.str(),
        x: YY.long(),
        y: YY.long(),
        z: YY.long()
      }
    }

    function AQ(YY) {
      return YY.bZ(GQ)
    }

    function LQ(YY) {
      return 0 === YY.index(2) ? null : function(YY) {
        return {
          tl: YY.float(),
          El: YY.long(),
          Ul: YY.long()
        }
      }(YY)
    }

    function mQ(YY) {
      return {
        blockName: YY.str(),
        wl: YY.bool(),
        dl: YY.bool(),
        gl: YY.bool(),
        zl: YY.float(),
        il: YY.float(),
        ul: YY.long(),
        Ol: LQ(YY)
      }
    }

    function PQ(YY) {
      return 0 === YY.index(2) ? null : function(YY) {
        return YY.bZ(mQ)
      }(YY)
    }

    function rQ(YY) {
      return {
        jl: YY.str(),
        cl: PQ(YY)
      }
    }

    function jQ(YY) {
      return {
        blockName: YY.str(),
        frequency: YY.float()
      }
    }

    function cQ(YY) {
      return YY.bZ(jQ)
    }

    function hQ(YY) {
      return {
        sl: YY.str(),
        nl: YY.str(),
        frequency: YY.float(),
        Ml: cQ(YY)
      }
    }

    function wQ(YY) {
      return YY.bZ(hQ)
    }

    function dQ(YY) {
      return {
        blockName: YY.str(),
        radius: YY.long(),
        Rl: YY.long(),
        Gl: YY.long(),
        Al: YY.long(),
        Sl: YY.float()
      }
    }

    function gQ(YY) {
      return YY.bZ(dQ)
    }

    function zQ(YY) {
      return {
        Gl: YY.long(),
        Al: YY.long(),
        Ll: YY.long(),
        ml: YY.bool(),
        Pl: rQ(YY),
        Nl: wQ(YY),
        Xl: gQ(YY)
      }
    }

    function iQ(YY) {
      return YY.bZ(zQ)
    }

    function uQ(YY) {
      return 0 === YY.index(2) ? null : function(YY) {
        return {
          name: YY.str(),
          QH: iY(YY)
        }
      }(YY)
    }

    function OQ(YY) {
      return 0 === YY.index(2) ? null : function(YY) {
        return {
          terrain: uQ(YY),
          bH: gQ(YY)
        }
      }(YY)
    }

    function WQ(YY) {
      return 0 === YY.index(2) ? null : function(YY) {
        return {
          layers: iQ(YY),
          Jl: OQ(YY)
        }
      }(YY)
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);