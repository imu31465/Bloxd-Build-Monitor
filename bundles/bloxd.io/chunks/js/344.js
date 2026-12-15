export const id = 344;
export const ids = [344];
export const modules = {
  43855: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => uD,
      d: () => dD,
      e: () => xD
    });
    var kD = FD(43861),
      sD = FD(7543),
      UD = FD(43868);

    function xD(DD) {
      return DD.payloadKind === sD.xc.Msgpack ? (0, kD.e)(DD.payload) : void 0
    }

    function dD(DD, JD) {
      if (JD.payloadKind === sD.xc.Bytes || JD.payloadKind === sD.xc.MsgpackBin) return (0, UD.c)(DD, JD.payload)
    }

    function uD(DD) {
      return null !== DD && "object" === typeof DD
    }
  },
  43873: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => jD,
      f: () => tD,
      i: () => eD,
      l: () => zD,
      p: () => rD
    });
    var kD = FD(7543),
      sD = FD(41507);
    const UD = new Map,
      xD = new Set,
      dD = new Set;
    let uD = 0,
      pD = 0;

    function zD(DD, JD) {
      let FD = UD.get(DD);
      return FD || (FD = new Set, UD.set(DD, FD)), FD.add(JD), () => {
        FD.delete(JD)
      }
    }

    function jD() {
      return 0 !== uD
    }

    function tD(DD) {
      return xD.add(DD), () => {
        xD.delete(DD)
      }
    }

    function eD(DD) {
      return dD.add(DD), () => {
        dD.delete(DD)
      }
    }
    const yD = "A raw message listener threw";

    function hD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xD;
      for (const kD of JD) try {
        kD()
      } catch (FD) {
        DD ? (0, sD.n)(FD, yD) : console.error(yD, FD)
      }
    }
    const rD = {
      fire: function(DD) {
        if ("connection" === DD.type) {
          const JD = DD.phase === kD.F.Activated && DD.conn !== uD && DD.conn > pD,
            FD = (DD.phase === kD.F.Left || DD.phase === kD.F.Closed) && DD.conn === uD;
          return void(JD || FD ? (uD = JD ? DD.conn : 0, hD(!0)) : DD.phase === kD.F.Resumed && 0 !== uD && DD.conn > pD && (uD = DD.conn, hD(!0, dD)))
        }
        const JD = UD.get(DD.au);
        if (JD && DD.conn === uD && 0 !== uD)
          for (const kD of JD) try {
            kD(DD)
          } catch (FD) {
            (0, sD.n)(FD, yD)
          }
      },
      close: function(DD) {
        pD = Math.max(pD, DD, uD), 0 !== uD && (uD = 0, hD(!1))
      }
    }
  },
  43861: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => sD,
      f: () => zD
    });
    const kD = new TextDecoder;

    function sD(DD) {
      const JD = new UD(DD),
        FD = JD.value();
      if (JD.at !== DD.length) throw new Error(`msgpack: ${DD.length-JD.at} bytes after the value`);
      return FD
    }
    class UD {
      constructor(DD) {
        this.bytes = DD, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(DD.buffer, DD.byteOffset, DD.byteLength)
      }
      value() {
        const DD = this.u8();
        if (DD <= 127) return DD;
        if (DD >= 224) return DD - 256;
        if (DD >= 128 && DD <= 143) return this.map(15 & DD);
        if (DD >= 144 && DD <= 159) return this.array(15 & DD);
        if (DD >= 160 && DD <= 191) return this.str(31 & DD);
        switch (DD) {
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
            throw new Error(`msgpack: unknown byte 0x${DD.toString(16)} at ${this.at-1}`)
        }
      }
      take(DD) {
        const JD = this.at;
        if (JD + DD > this.bytes.length) throw new Error(`msgpack: ${DD} bytes past the end at ${JD}`);
        return this.at = JD + DD, JD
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
      int64(DD) {
        const JD = this.take(8);
        return DD ? this.view.getBigInt64(JD, !1) : this.view.getBigUint64(JD, !1)
      }
      str(DD) {
        const JD = this.take(DD),
          FD = this.bytes;
        if (DD < 16) {
          let sD = "";
          for (let UD = JD; UD < JD + DD; UD++) {
            const xD = FD[UD];
            if (xD >= 128) return kD.decode(FD.subarray(JD, JD + DD));
            sD += String.fromCharCode(xD)
          }
          return sD
        }
        return kD.decode(FD.subarray(JD, JD + DD))
      }
      bin(DD) {
        const JD = this.take(DD);
        return this.bytes.subarray(JD, JD + DD)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(DD) {
        this.enter();
        const JD = [];
        for (let FD = 0; FD < DD; FD++) JD.push(this.value());
        return this.depth--, JD
      }
      map(DD) {
        this.enter();
        const JD = {};
        for (let FD = 0; FD < DD; FD++) {
          const DD = this.value(),
            FD = this.value();
          JD["__proto__" === DD ? "__proto_" : String(DD)] = FD
        }
        return this.depth--, JD
      }
      ext(DD) {
        const JD = this.view.getInt8(this.take(1)),
          FD = this.take(DD);
        if (0 !== JD) {
          if (-1 === JD) {
            if (1 === DD) return new Date(NaN);
            if (4 === DD) return new Date(1e3 * this.view.getUint32(FD, !1));
            if (8 === DD) {
              const DD = this.view.getUint32(FD, !1),
                JD = DD >>> 2,
                kD = 4294967296 * (3 & DD) + this.view.getUint32(FD + 4, !1);
              return new Date(1e3 * kD + JD / 1e6)
            }
            if (12 === DD) {
              const DD = this.view.getUint32(FD, !1),
                JD = 4294967296 * this.view.getInt32(FD + 4, !1) + this.view.getUint32(FD + 8, !1);
              return new Date(1e3 * JD + DD / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${JD} of ${DD} bytes`)
        }
      }
    }
    const xD = new TextEncoder,
      dD = -(2n ** 63n),
      uD = 2n ** 63n - 1n,
      pD = 2n ** 64n - 1n;

    function zD(DD) {
      const JD = new jD;
      return JD.value(DD, 0), JD.bytes()
    }
    class jD {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(DD, JD) {
        if (JD > 512) throw new Error("msgpack: nested too deep");
        switch (typeof DD) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(DD ? 195 : 194);
          case "number":
            return void this.number(DD);
          case "bigint":
            return void this.bigint(DD);
          case "string":
            return void this.string(DD);
          case "object":
            if (null === DD) this.u8(192);
            else if (DD instanceof Uint8Array) this.head(DD.length, 196, -1, 197, 198), this.room(DD.length), this.buf.set(DD, this.at), this.at += DD.length;
            else if (Array.isArray(DD)) {
              this.head(DD.length, 220, 144, 220, 221);
              for (const FD of DD) this.value(FD, JD + 1)
            } else {
              var FD, kD;
              if (Object.getPrototypeOf(DD) !== Object.prototype && null !== Object.getPrototypeOf(DD)) throw new Error(`msgpack: can't encode a ${null!==(FD=null===(kD=DD.constructor)||void 0===kD?void 0:kD.name)&&void 0!==FD?FD:"object"}`);
              {
                const FD = Object.keys(DD);
                this.head(FD.length, 222, 128, 222, 223);
                for (const kD of FD) this.string(kD), this.value(DD[kD], JD + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof DD)
        }
      }
      number(DD) {
        Number.isInteger(DD) && DD >= -2147483648 && DD <= 4294967295 ? DD >= 0 ? DD < 128 ? this.u8(DD) : DD < 256 ? (this.u8(204), this.u8(DD)) : DD < 65536 ? (this.u8(205), this.u16(DD)) : (this.u8(206), this.u32(DD)) : DD >= -32 ? this.u8(DD + 256) : DD >= -128 ? (this.u8(208), this.u8(DD + 256)) : DD >= -32768 ? (this.u8(209), this.u16(DD + 65536)) : (this.u8(210), this.u32(DD >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, DD, !1), this.at += 8)
      }
      bigint(DD) {
        const JD = DD >= dD && DD <= uD;
        if (!JD && (DD < 0n || DD > pD)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(JD ? 211 : 207), this.room(8), JD ? this.view.setBigInt64(this.at, DD, !1) : this.view.setBigUint64(this.at, DD, !1), this.at += 8
      }
      string(DD) {
        const JD = xD.encode(DD);
        this.head(JD.length, 217, 160, 218, 219), this.room(JD.length), this.buf.set(JD, this.at), this.at += JD.length
      }
      head(DD, JD, FD, kD, sD) {
        FD >= 0 && DD < (160 === FD ? 32 : 16) ? this.u8(FD | DD) : JD !== kD && DD < 256 ? (this.u8(JD), this.u8(DD)) : DD < 65536 ? (this.u8(kD), this.u16(DD)) : (this.u8(sD), this.u32(DD))
      }
      room(DD) {
        if (this.at + DD <= this.buf.length) return;
        let JD = 2 * this.buf.length;
        for (; JD < this.at + DD;) JD *= 2;
        const FD = new Uint8Array(JD);
        FD.set(this.buf.subarray(0, this.at)), this.buf = FD, this.view = new DataView(FD.buffer)
      }
      u8(DD) {
        this.room(1), this.buf[this.at++] = DD
      }
      u16(DD) {
        this.room(2), this.view.setUint16(this.at, DD, !1), this.at += 2
      }
      u32(DD) {
        this.room(4), this.view.setUint32(this.at, DD, !1), this.at += 4
      }
    }
  },
  43868: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD
    });
    var kD = FD(43852);
    const sD = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class UD {
      constructor(DD) {
        this.buf = DD, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let DD = this.u8(),
          JD = 127 & DD,
          FD = 128;
        for (; 128 & DD;) {
          if (FD > 2 ** 63) throw new RangeError("avro: varint too long");
          DD = this.u8(), JD += (127 & DD) * FD, FD *= 128
        }
        return JD % 2 === 1 ? -(JD + 1) / 2 : JD / 2
      }
      float() {
        const DD = this.take(4);
        return this.floats().getFloat32(DD, !0)
      }
      double() {
        const DD = this.take(8);
        return this.floats().getFloat64(DD, !0)
      }
      str() {
        const DD = this.size(),
          JD = this.take(DD),
          FD = JD + DD;
        if (DD <= 32) {
          let DD = "";
          for (let kD = JD; kD < FD; kD++) {
            const UD = this.buf[kD];
            if (UD >= 128) return sD.decode(this.buf.subarray(JD, FD));
            DD += String.fromCharCode(UD)
          }
          return DD
        }
        return sD.decode(this.buf.subarray(JD, FD))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(DD) {
        const JD = this.take(DD);
        return this.buf.slice(JD, JD + DD)
      }
      index(DD) {
        const JD = this.long();
        if (!(JD >= 0 && JD < DD)) throw new RangeError(`avro: index ${JD} of ${DD}`);
        return JD
      }
      rj(DD) {
        const JD = [];
        for (let FD = this.long(); 0 !== FD; FD = this.long()) {
          FD = this.block(FD);
          for (let kD = 0; kD < FD; kD++) JD.push(DD(this))
        }
        return JD
      }
      map(DD) {
        const JD = {};
        for (let FD = this.long(); 0 !== FD; FD = this.long()) {
          FD = this.block(FD);
          for (let kD = 0; kD < FD; kD++) {
            JD[this.str()] = DD(this)
          }
        }
        return JD
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(DD) {
        let JD = DD;
        if (JD < 0 && (JD = -JD, this.long()), JD > this.buf.length - this.at) throw new RangeError(`avro: block of ${JD} items in ${this.buf.length-this.at} bytes`);
        return JD
      }
      floats() {
        return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
      }
      size() {
        const DD = this.long();
        if (DD < 0) throw new RangeError(`avro: length ${DD}`);
        return DD
      }
      u8() {
        const DD = this.buf[this.at];
        if (void 0 === DD) throw new RangeError("avro: truncated");
        return this.at++, DD
      }
      take(DD) {
        const JD = this.at;
        if (DD > this.buf.length - JD) throw new RangeError("avro: truncated");
        return this.at = JD + DD, JD
      }
    }

    function xD(DD, JD) {
      const FD = new UD(JD),
        sD = (0, kD.ob)(DD, FD);
      return FD.end(), sD
    }
  },
  43852: (DD, JD, FD) => {
    FD.d(JD, {
      D: () => xD,
      G: () => ZD,
      I: () => sD,
      K: () => dD,
      O: () => eD,
      Q: () => cD,
      R: () => ID,
      V: () => nD,
      Z: () => zD,
      ab: () => jD,
      bb: () => CD,
      e: () => fD,
      f: () => rD,
      fb: () => yD,
      h: () => GD,
      ib: () => LD,
      j: () => BD,
      jb: () => hD,
      k: () => qD,
      kb: () => uD,
      m: () => kD,
      ob: () => VD,
      p: () => UD,
      t: () => SD,
      x: () => tD,
      z: () => pD
    });
    const kD = 2,
      sD = 12,
      UD = 27,
      xD = 40,
      dD = 52,
      uD = 59,
      pD = 63,
      zD = 83,
      jD = 84,
      tD = 89,
      eD = 91,
      yD = 93,
      hD = 94,
      rD = 95,
      GD = 97,
      BD = 101,
      LD = 102,
      SD = 73,
      fD = 16,
      nD = 86,
      qD = 60,
      ID = 17,
      cD = 56,
      CD = 100,
      ZD = 81;

    function VD(DD, JD) {
      switch (DD) {
        case kD:
          return function(DD) {
            return {
              Pk: QD(DD),
              lk: DD.float(),
              Ok: DD.long()
            }
          }(JD);
        case sD:
          return function(DD) {
            return {
              qF: KD(DD),
              IF: KD(DD)
            }
          }(JD);
        case UD:
          return function(DD) {
            return {
              pF: DD.bool(),
              zF: KD(DD)
            }
          }(JD);
        case xD:
          return JD.str();
        case dD:
          return function(DD) {
            return {
              id: DD.long(),
              dU: xJ(DD)
            }
          }(JD);
        case uD:
          return function(DD) {
            return {
              QJ: KD(DD),
              XJ: uJ(DD)
            }
          }(JD);
        case pD:
          return JD.str();
        case zD:
        case jD:
          return JD.long();
        case tD:
          return function(DD) {
            return {
              Fx: DD.long(),
              kx: DD.bool(),
              Ux: DD.float()
            }
          }(JD);
        case eD:
          return JD.long();
        case yD:
          return function(DD) {
            return {
              cF: DD.bool(),
              CF: jJ(DD)
            }
          }(JD);
        case hD:
          return function(DD) {
            return {
              id: DD.str(),
              position: zJ(DD),
              nD: tJ(DD),
              style: RD(DD),
              ZD: DD.bool()
            }
          }(JD);
        case rD:
          return function(DD) {
            return {
              id: KD(DD)
            }
          }(JD);
        case GD:
          return function(DD) {
            return {
              Ps: DD.long(),
              ls: DD.str(),
              Os: sJ(DD),
              Qs: sJ(DD),
              Xs: KD(DD),
              ws: KD(DD),
              Ws: KD(DD),
              DU: KD(DD),
              JU: KD(DD),
              FU: sJ(DD),
              kU: sJ(DD),
              sU: KD(DD),
              UU: KD(DD),
              xU: KD(DD)
            }
          }(JD);
        case BD:
          return JD.str();
        case LD:
          return JD.long();
        case SD:
          return function(DD) {
            return {
              sD: DD.long(),
              UD: DD.str(),
              xD: DD.float()
            }
          }(JD);
        case fD:
          return function(DD) {
            return {
              Ts: DD.bool(),
              Ks: KD(DD),
              Es: DD.str(),
              Ys: yJ(DD),
              Ms: yJ(DD),
              Ns: DD.bool(),
              Rs: DD.long(),
              Hs: hJ(DD)
            }
          }(JD);
        case nD:
          return function(DD) {
            return {
              rF: KD(DD)
            }
          }(JD);
        case qD:
          return function(DD) {
            return {
              kk: DD.str(),
              sk: DD.str(),
              Uk: rJ(DD),
              xk: DD.str(),
              dk: WD(DD),
              uk: DD.float()
            }
          }(JD);
        case ID:
          return function(DD) {
            return {
              kk: DD.str(),
              sk: DD.str(),
              Uk: rJ(DD)
            }
          }(JD);
        case cD:
          return function(DD) {
            return DD.rj(GJ)
          }(JD);
        case CD:
          return function(DD) {
            return {
              kF: LJ(DD),
              uF: gD(DD)
            }
          }(JD);
        case ZD:
          return function(DD) {
            return {
              ED: DD.bool(),
              YD: KD(DD),
              MD: fJ(DD),
              aD: MJ(DD),
              cJ: DD.bool()
            }
          }(JD);
        default:
          throw new Error(`no reader for to-client message ${DD}`)
      }
    }

    function bD(DD) {
      return {
        entityName: DD.str()
      }
    }

    function TD(DD) {
      const JD = DD.index(4);
      return 0 === JD ? DD.str() : 1 === JD ? DD.long() : 2 === JD ? DD.bool() : bD(DD)
    }

    function iD(DD) {
      return 0 === DD.index(2) ? null : function(DD) {
        return DD.map(TD)
      }(DD)
    }

    function mD(DD) {
      return {
        translationKey: DD.str(),
        params: iD(DD)
      }
    }

    function KD(DD) {
      return 0 === DD.index(2) ? null : DD.str()
    }

    function ED(DD) {
      return 0 === DD.index(2) ? null : function(DD) {
        return {
          color: KD(DD),
          colour: KD(DD),
          fontSize: KD(DD)
        }
      }(DD)
    }

    function YD(DD) {
      return {
        icon: DD.str(),
        style: ED(DD)
      }
    }

    function MD(DD) {
      const JD = DD.index(3);
      return 0 === JD ? {
        string: DD.str()
      } : 1 === JD ? {
        styledEntityName: bD(DD)
      } : {
        styledTranslatedText: mD(DD)
      }
    }

    function ND(DD) {
      const JD = DD.index(3);
      return 0 === JD ? null : 1 === JD ? DD.str() : DD.long()
    }

    function aD(DD) {
      return 0 === DD.index(2) ? null : DD.float()
    }

    function RD(DD) {
      return 0 === DD.index(2) ? null : function(DD) {
        return {
          color: KD(DD),
          colour: KD(DD),
          fontWeight: ND(DD),
          fontStyle: KD(DD),
          fontSize: KD(DD),
          opacity: aD(DD)
        }
      }(DD)
    }

    function HD(DD) {
      return {
        str: MD(DD),
        style: RD(DD),
        clickableUrl: KD(DD)
      }
    }

    function oD(DD) {
      return DD.str()
    }

    function gD(DD) {
      return DD.rj(oD)
    }

    function vD(DD) {
      return 0 === DD.index(2) ? null : gD(DD)
    }

    function PD(DD) {
      return {
        type: DD.str(),
        progress: DD.float(),
        width: KD(DD),
        height: KD(DD),
        colours: vD(DD),
        backgroundColour: KD(DD)
      }
    }

    function lD(DD) {
      return {
        type: DD.str(),
        action: DD.str(),
        style: RD(DD)
      }
    }

    function OD(DD) {
      const JD = DD.index(7);
      return 0 === JD ? {
        string: DD.str()
      } : 1 === JD ? {
        entityName: bD(DD)
      } : 2 === JD ? {
        translatedText: mD(DD)
      } : 3 === JD ? {
        styledIcon: YD(DD)
      } : 4 === JD ? {
        qD: HD(DD)
      } : 5 === JD ? {
        styledProgressBar: PD(DD)
      } : {
        styledKeyBinding: lD(DD)
      }
    }

    function QD(DD) {
      return DD.rj(OD)
    }
    const XD = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function wD(DD) {
      return XD[DD.index(5)]
    }

    function WD(DD) {
      return 0 === DD.index(2) ? null : DD.double()
    }

    function AD(DD) {
      return 0 === DD.index(2) ? null : function(DD) {
        return {
          jU: WD(DD),
          tU: DD.double(),
          eU: DD.double(),
          yU: DD.bool(),
          description: QD(DD),
          hU: DD.str(),
          scale: WD(DD),
          rotation: WD(DD)
        }
      }(DD)
    }

    function DJ(DD) {
      return 0 === DD.index(2) ? null : DD.bool()
    }

    function JJ(DD) {
      return 0 === DD.index(2) ? null : function(DD) {
        return {
          GU: DD.double(),
          icon: DD.str(),
          label: QD(DD),
          BU: DD.bool(),
          scale: WD(DD),
          rotation: WD(DD),
          LU: DJ(DD)
        }
      }(DD)
    }

    function FJ(DD) {
      return 0 === DD.index(2) ? null : function(DD) {
        return {
          jU: WD(DD),
          fU: DD.double(),
          nU: DD.double(),
          qU: DD.double(),
          gravity: DD.double(),
          IU: DD.double(),
          cU: DD.double(),
          CU: DD.double(),
          yU: DD.bool(),
          description: QD(DD),
          icon: KD(DD)
        }
      }(DD)
    }

    function kJ(DD) {
      return 0 === DD.index(2) ? null : function(DD) {
        return {
          speed: DD.double(),
          VU: DD.double(),
          label: QD(DD),
          icon: KD(DD),
          scale: WD(DD),
          rotation: WD(DD)
        }
      }(DD)
    }

    function sJ(DD) {
      return 0 === DD.index(2) ? null : DD.long()
    }

    function UJ(DD) {
      return 0 === DD.index(2) ? null : function(DD) {
        return {
          TU: DD.long(),
          iU: DD.double(),
          mU: DD.double(),
          KU: sJ(DD),
          label: QD(DD),
          icon: KD(DD)
        }
      }(DD)
    }

    function xJ(DD) {
      return {
        type: wD(DD),
        progressBar: AD(DD),
        timedClick: JJ(DD),
        gravityBar: FJ(DD),
        precisionBar: kJ(DD),
        rhythmClick: UJ(DD)
      }
    }
    const dJ = ["playerGone", "rateLimited"];

    function uJ(DD) {
      return 0 === DD.index(2) ? null : function(DD) {
        return dJ[DD.index(2)]
      }(DD)
    }

    function pJ(DD) {
      return DD.float()
    }

    function zJ(DD) {
      return DD.rj(pJ)
    }

    function jJ(DD) {
      return 0 === DD.index(2) ? null : zJ(DD)
    }

    function tJ(DD) {
      return 0 === DD.index(2) ? null : QD(DD)
    }

    function eJ(DD) {
      return DD.long()
    }

    function yJ(DD) {
      return 0 === DD.index(2) ? null : function(DD) {
        return DD.rj(eJ)
      }(DD)
    }

    function hJ(DD) {
      return 0 === DD.index(2) ? null : function(DD) {
        return {
          gs: DD.str(),
          vs: DD.long()
        }
      }(DD)
    }

    function rJ(DD) {
      const JD = DD.index(3);
      return 0 === JD ? null : 1 === JD ? DD.str() : mD(DD)
    }

    function GJ(DD) {
      return {
        GD: DD.str(),
        BD: DD.str(),
        LD: DD.str()
      }
    }

    function BJ(DD) {
      return {
        sF: DD.str(),
        UF: KD(DD),
        xF: KD(DD),
        dF: gD(DD)
      }
    }

    function LJ(DD) {
      return DD.rj(BJ)
    }

    function SJ(DD) {
      return {
        ND: DD.str(),
        x: DD.long(),
        y: DD.long(),
        z: DD.long()
      }
    }

    function fJ(DD) {
      return DD.rj(SJ)
    }

    function nJ(DD) {
      return 0 === DD.index(2) ? null : function(DD) {
        return {
          dJ: DD.float(),
          uJ: DD.long(),
          pJ: DD.long()
        }
      }(DD)
    }

    function qJ(DD) {
      return {
        blockName: DD.str(),
        AD: DD.bool(),
        DJ: DD.bool(),
        JJ: DD.bool(),
        FJ: DD.float(),
        kJ: DD.float(),
        sJ: DD.long(),
        UJ: nJ(DD)
      }
    }

    function IJ(DD) {
      return 0 === DD.index(2) ? null : function(DD) {
        return DD.rj(qJ)
      }(DD)
    }

    function cJ(DD) {
      return {
        XD: DD.str(),
        wD: IJ(DD)
      }
    }

    function CJ(DD) {
      return {
        blockName: DD.str(),
        frequency: DD.float()
      }
    }

    function ZJ(DD) {
      return DD.rj(CJ)
    }

    function VJ(DD) {
      return {
        tJ: DD.str(),
        eJ: DD.str(),
        frequency: DD.float(),
        yJ: ZJ(DD)
      }
    }

    function bJ(DD) {
      return DD.rj(VJ)
    }

    function TJ(DD) {
      return {
        blockName: DD.str(),
        radius: DD.long(),
        BJ: DD.long(),
        gD: DD.long(),
        vD: DD.long(),
        LJ: DD.float()
      }
    }

    function iJ(DD) {
      return DD.rj(TJ)
    }

    function mJ(DD) {
      return {
        gD: DD.long(),
        vD: DD.long(),
        PD: DD.long(),
        lD: DD.bool(),
        OD: cJ(DD),
        zJ: bJ(DD),
        rJ: iJ(DD)
      }
    }

    function KJ(DD) {
      return DD.rj(mJ)
    }

    function EJ(DD) {
      return 0 === DD.index(2) ? null : function(DD) {
        return {
          name: DD.str(),
          qJ: KD(DD)
        }
      }(DD)
    }

    function YJ(DD) {
      return 0 === DD.index(2) ? null : function(DD) {
        return {
          terrain: EJ(DD),
          IJ: iJ(DD)
        }
      }(DD)
    }

    function MJ(DD) {
      return 0 === DD.index(2) ? null : function(DD) {
        return {
          layers: KJ(DD),
          SJ: YJ(DD)
        }
      }(DD)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);