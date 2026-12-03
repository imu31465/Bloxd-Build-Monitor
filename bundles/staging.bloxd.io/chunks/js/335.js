export const id = 335;
export const ids = [335];
export const modules = {
  44411: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => NU,
      f: () => nU,
      j: () => pU
    });
    var tU = FU(44420),
      aU = FU(6432),
      gU = FU(44429);

    function pU(UU) {
      return UU.payloadKind === aU.mc.Msgpack ? (0, tU.d)(UU.payload) : void 0
    }

    function nU(UU, uU) {
      if (uU.payloadKind === aU.mc.Bytes || uU.payloadKind === aU.mc.MsgpackBin) return (0, gU.e)(UU, uU.payload)
    }

    function NU(UU) {
      return null !== UU && "object" === typeof UU
    }
  },
  44438: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => oU,
      h: () => WU,
      l: () => KU,
      m: () => AU,
      p: () => eU
    });
    var tU = FU(6432),
      aU = FU(39343);
    const gU = new Map,
      pU = new Set,
      nU = new Set;
    let NU = 0,
      dU = 0;

    function AU(UU, uU) {
      let FU = gU.get(UU);
      return FU || (FU = new Set, gU.set(UU, FU)), FU.add(uU), () => {
        FU.delete(uU)
      }
    }

    function oU() {
      return 0 !== NU
    }

    function WU(UU) {
      return pU.add(UU), () => {
        pU.delete(UU)
      }
    }

    function KU(UU) {
      return nU.add(UU), () => {
        nU.delete(UU)
      }
    }
    const xU = "A raw message listener threw";

    function LU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pU;
      for (const tU of uU) try {
        tU()
      } catch (FU) {
        UU ? (0, aU.m)(FU, xU) : console.error(xU, FU)
      }
    }
    const eU = {
      fire: function(UU) {
        if ("connection" === UU.type) {
          const uU = UU.phase === tU.F.Activated && UU.conn !== NU && UU.conn > dU,
            FU = (UU.phase === tU.F.Left || UU.phase === tU.F.Closed) && UU.conn === NU;
          return void(uU || FU ? (NU = uU ? UU.conn : 0, LU(!0)) : UU.phase === tU.F.Resumed && 0 !== NU && UU.conn > dU && (NU = UU.conn, LU(!0, nU)))
        }
        const uU = gU.get(UU.QN);
        if (uU && UU.conn === NU && 0 !== NU)
          for (const tU of uU) try {
            tU(UU)
          } catch (FU) {
            (0, aU.m)(FU, xU)
          }
      },
      close: function(UU) {
        dU = Math.max(dU, UU, NU), 0 !== NU && (NU = 0, LU(!1))
      }
    }
  },
  44420: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => aU,
      g: () => AU
    });
    const tU = new TextDecoder;

    function aU(UU) {
      const uU = new gU(UU),
        FU = uU.value();
      if (uU.at !== UU.length) throw new Error(`msgpack: ${UU.length-uU.at} bytes after the value`);
      return FU
    }
    class gU {
      constructor(UU) {
        this.bytes = UU, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(UU.buffer, UU.byteOffset, UU.byteLength)
      }
      value() {
        const UU = this.u8();
        if (UU <= 127) return UU;
        if (UU >= 224) return UU - 256;
        if (UU >= 128 && UU <= 143) return this.map(15 & UU);
        if (UU >= 144 && UU <= 159) return this.array(15 & UU);
        if (UU >= 160 && UU <= 191) return this.str(31 & UU);
        switch (UU) {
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
            throw new Error(`msgpack: unknown byte 0x${UU.toString(16)} at ${this.at-1}`)
        }
      }
      take(UU) {
        const uU = this.at;
        if (uU + UU > this.bytes.length) throw new Error(`msgpack: ${UU} bytes past the end at ${uU}`);
        return this.at = uU + UU, uU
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
      int64(UU) {
        const uU = this.take(8);
        return UU ? this.view.getBigInt64(uU, !1) : this.view.getBigUint64(uU, !1)
      }
      str(UU) {
        const uU = this.take(UU),
          FU = this.bytes;
        if (UU < 16) {
          let aU = "";
          for (let gU = uU; gU < uU + UU; gU++) {
            const pU = FU[gU];
            if (pU >= 128) return tU.decode(FU.subarray(uU, uU + UU));
            aU += String.fromCharCode(pU)
          }
          return aU
        }
        return tU.decode(FU.subarray(uU, uU + UU))
      }
      bin(UU) {
        const uU = this.take(UU);
        return this.bytes.subarray(uU, uU + UU)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(UU) {
        this.enter();
        const uU = [];
        for (let FU = 0; FU < UU; FU++) uU.push(this.value());
        return this.depth--, uU
      }
      map(UU) {
        this.enter();
        const uU = {};
        for (let FU = 0; FU < UU; FU++) {
          const UU = this.value(),
            FU = this.value();
          uU["__proto__" === UU ? "__proto_" : String(UU)] = FU
        }
        return this.depth--, uU
      }
      ext(UU) {
        const uU = this.view.getInt8(this.take(1)),
          FU = this.take(UU);
        if (0 !== uU) {
          if (-1 === uU) {
            if (1 === UU) return new Date(NaN);
            if (4 === UU) return new Date(1e3 * this.view.getUint32(FU, !1));
            if (8 === UU) {
              const UU = this.view.getUint32(FU, !1),
                uU = UU >>> 2,
                tU = 4294967296 * (3 & UU) + this.view.getUint32(FU + 4, !1);
              return new Date(1e3 * tU + uU / 1e6)
            }
            if (12 === UU) {
              const UU = this.view.getUint32(FU, !1),
                uU = 4294967296 * this.view.getInt32(FU + 4, !1) + this.view.getUint32(FU + 8, !1);
              return new Date(1e3 * uU + UU / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${uU} of ${UU} bytes`)
        }
      }
    }
    const pU = new TextEncoder,
      nU = -(2n ** 63n),
      NU = 2n ** 63n - 1n,
      dU = 2n ** 64n - 1n;

    function AU(UU) {
      const uU = new oU;
      return uU.value(UU, 0), uU.bytes()
    }
    class oU {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(UU, uU) {
        if (uU > 512) throw new Error("msgpack: nested too deep");
        switch (typeof UU) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(UU ? 195 : 194);
          case "number":
            return void this.number(UU);
          case "bigint":
            return void this.bigint(UU);
          case "string":
            return void this.string(UU);
          case "object":
            if (null === UU) this.u8(192);
            else if (UU instanceof Uint8Array) this.head(UU.length, 196, -1, 197, 198), this.room(UU.length), this.buf.set(UU, this.at), this.at += UU.length;
            else if (Array.isArray(UU)) {
              this.head(UU.length, 220, 144, 220, 221);
              for (const FU of UU) this.value(FU, uU + 1)
            } else {
              var FU, tU;
              if (Object.getPrototypeOf(UU) !== Object.prototype && null !== Object.getPrototypeOf(UU)) throw new Error(`msgpack: can't encode a ${null!==(FU=null===(tU=UU.constructor)||void 0===tU?void 0:tU.name)&&void 0!==FU?FU:"object"}`);
              {
                const FU = Object.keys(UU);
                this.head(FU.length, 222, 128, 222, 223);
                for (const tU of FU) this.string(tU), this.value(UU[tU], uU + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof UU)
        }
      }
      number(UU) {
        Number.isInteger(UU) && UU >= -2147483648 && UU <= 4294967295 ? UU >= 0 ? UU < 128 ? this.u8(UU) : UU < 256 ? (this.u8(204), this.u8(UU)) : UU < 65536 ? (this.u8(205), this.u16(UU)) : (this.u8(206), this.u32(UU)) : UU >= -32 ? this.u8(UU + 256) : UU >= -128 ? (this.u8(208), this.u8(UU + 256)) : UU >= -32768 ? (this.u8(209), this.u16(UU + 65536)) : (this.u8(210), this.u32(UU >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, UU, !1), this.at += 8)
      }
      bigint(UU) {
        const uU = UU >= nU && UU <= NU;
        if (!uU && (UU < 0n || UU > dU)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(uU ? 211 : 207), this.room(8), uU ? this.view.setBigInt64(this.at, UU, !1) : this.view.setBigUint64(this.at, UU, !1), this.at += 8
      }
      string(UU) {
        const uU = pU.encode(UU);
        this.head(uU.length, 217, 160, 218, 219), this.room(uU.length), this.buf.set(uU, this.at), this.at += uU.length
      }
      head(UU, uU, FU, tU, aU) {
        FU >= 0 && UU < (160 === FU ? 32 : 16) ? this.u8(FU | UU) : uU !== tU && UU < 256 ? (this.u8(uU), this.u8(UU)) : UU < 65536 ? (this.u8(tU), this.u16(UU)) : (this.u8(aU), this.u32(UU))
      }
      room(UU) {
        if (this.at + UU <= this.buf.length) return;
        let uU = 2 * this.buf.length;
        for (; uU < this.at + UU;) uU *= 2;
        const FU = new Uint8Array(uU);
        FU.set(this.buf.subarray(0, this.at)), this.buf = FU, this.view = new DataView(FU.buffer)
      }
      u8(UU) {
        this.room(1), this.buf[this.at++] = UU
      }
      u16(UU) {
        this.room(2), this.view.setUint16(this.at, UU, !1), this.at += 2
      }
      u32(UU) {
        this.room(4), this.view.setUint32(this.at, UU, !1), this.at += 4
      }
    }
  },
  44429: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => pU
    });
    var tU = FU(44406);
    const aU = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class gU {
      constructor(UU) {
        this.buf = UU, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let UU = this.u8(),
          uU = 127 & UU,
          FU = 128;
        for (; 128 & UU;) {
          if (FU > 2 ** 63) throw new RangeError("avro: varint too long");
          UU = this.u8(), uU += (127 & UU) * FU, FU *= 128
        }
        return uU % 2 === 1 ? -(uU + 1) / 2 : uU / 2
      }
      float() {
        const UU = this.take(4);
        return this.floats().getFloat32(UU, !0)
      }
      double() {
        const UU = this.take(8);
        return this.floats().getFloat64(UU, !0)
      }
      str() {
        const UU = this.size(),
          uU = this.take(UU),
          FU = uU + UU;
        if (UU <= 32) {
          let UU = "";
          for (let tU = uU; tU < FU; tU++) {
            const gU = this.buf[tU];
            if (gU >= 128) return aU.decode(this.buf.subarray(uU, FU));
            UU += String.fromCharCode(gU)
          }
          return UU
        }
        return aU.decode(this.buf.subarray(uU, FU))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(UU) {
        const uU = this.take(UU);
        return this.buf.slice(uU, uU + UU)
      }
      index(UU) {
        const uU = this.long();
        if (!(uU >= 0 && uU < UU)) throw new RangeError(`avro: index ${uU} of ${UU}`);
        return uU
      }
      xo(UU) {
        const uU = [];
        for (let FU = this.long(); 0 !== FU; FU = this.long()) {
          FU = this.block(FU);
          for (let tU = 0; tU < FU; tU++) uU.push(UU(this))
        }
        return uU
      }
      map(UU) {
        const uU = {};
        for (let FU = this.long(); 0 !== FU; FU = this.long()) {
          FU = this.block(FU);
          for (let tU = 0; tU < FU; tU++) {
            uU[this.str()] = UU(this)
          }
        }
        return uU
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(UU) {
        let uU = UU;
        if (uU < 0 && (uU = -uU, this.long()), uU > this.buf.length - this.at) throw new RangeError(`avro: block of ${uU} items in ${this.buf.length-this.at} bytes`);
        return uU
      }
      floats() {
        return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
      }
      size() {
        const UU = this.long();
        if (UU < 0) throw new RangeError(`avro: length ${UU}`);
        return UU
      }
      u8() {
        const UU = this.buf[this.at];
        if (void 0 === UU) throw new RangeError("avro: truncated");
        return this.at++, UU
      }
      take(UU) {
        const uU = this.at;
        if (UU > this.buf.length - uU) throw new RangeError("avro: truncated");
        return this.at = uU + UU, uU
      }
    }

    function pU(UU, uU) {
      const FU = new gU(uU),
        aU = (0, tU.cb)(UU, FU);
      return FU.end(), aU
    }
  },
  44406: (UU, uU, FU) => {
    FU.d(uU, {
      A: () => aU,
      B: () => nU,
      F: () => KU,
      G: () => hU,
      K: () => PU,
      M: () => sU,
      P: () => AU,
      Q: () => oU,
      R: () => EU,
      T: () => xU,
      V: () => CU,
      Y: () => LU,
      _: () => NU,
      cb: () => cU,
      d: () => iU,
      g: () => eU,
      h: () => bU,
      i: () => qU,
      l: () => GU,
      m: () => tU,
      q: () => gU,
      s: () => vU,
      t: () => WU,
      v: () => dU,
      w: () => pU,
      z: () => yU
    });
    const tU = 2,
      aU = 12,
      gU = 27,
      pU = 40,
      nU = 52,
      NU = 59,
      dU = 63,
      AU = 83,
      oU = 84,
      WU = 89,
      KU = 91,
      xU = 93,
      LU = 94,
      eU = 95,
      bU = 97,
      qU = 101,
      CU = 102,
      vU = 73,
      iU = 16,
      sU = 86,
      GU = 60,
      PU = 17,
      hU = 56,
      EU = 100,
      yU = 81;

    function cU(UU, uU) {
      switch (UU) {
        case tU:
          return function(UU) {
            return {
              ja: mU(UU),
              Qa: UU.float(),
              ra: UU.long()
            }
          }(uU);
        case aU:
          return function(UU) {
            return {
              Qu: jU(UU),
              ru: jU(UU)
            }
          }(uU);
        case gU:
          return function(UU) {
            return {
              Pt: UU.bool(),
              ht: jU(UU)
            }
          }(uU);
        case pU:
          return uU.str();
        case nU:
          return function(UU) {
            return {
              id: UU.long(),
              Ot: pu(UU)
            }
          }(uU);
        case NU:
          return function(UU) {
            return {
              Su: jU(UU),
              Zu: Nu(UU)
            }
          }(uU);
        case dU:
          return uU.str();
        case AU:
        case oU:
          return uU.long();
        case WU:
          return function(UU) {
            return {
              Et: UU.long(),
              yt: UU.bool(),
              ct: UU.float()
            }
          }(uU);
        case KU:
          return uU.long();
        case xU:
          return function(UU) {
            return {
              Hu: UU.bool(),
              uu: ou(UU)
            }
          }(uU);
        case LU:
          return function(UU) {
            return {
              id: UU.str(),
              position: Au(UU),
              Vg: Wu(UU),
              style: MU(UU),
              Up: UU.bool()
            }
          }(uU);
        case eU:
          return function(UU) {
            return {
              id: jU(UU)
            }
          }(uU);
        case bU:
          return function(UU) {
            return {
              ou: UU.long(),
              Wu: UU.str(),
              Ku: au(UU),
              xu: au(UU),
              Lu: jU(UU),
              eu: jU(UU),
              bu: jU(UU),
              qu: jU(UU),
              Cu: jU(UU),
              vu: au(UU),
              iu: au(UU),
              su: jU(UU),
              Gu: jU(UU),
              Pu: jU(UU)
            }
          }(uU);
        case qU:
          return uU.str();
        case CU:
          return uU.long();
        case vU:
          return function(UU) {
            return {
              mu: UU.long(),
              wu: UU.str(),
              Yu: UU.float()
            }
          }(uU);
        case iU:
          return function(UU) {
            return {
              bg: UU.bool(),
              qg: jU(UU),
              Cg: UU.str(),
              vg: xu(UU),
              ig: xu(UU),
              sg: UU.bool(),
              Gg: UU.long(),
              Pg: Lu(UU)
            }
          }(uU);
        case sU:
          return function(UU) {
            return {
              Au: jU(UU)
            }
          }(uU);
        case GU:
          return function(UU) {
            return {
              Xu: UU.str(),
              Ru: UU.str(),
              fu: eu(UU),
              lu: UU.str(),
              Ou: VU(UU),
              Tu: UU.float()
            }
          }(uU);
        case PU:
          return function(UU) {
            return {
              Xu: UU.str(),
              Ru: UU.str(),
              fu: eu(UU)
            }
          }(uU);
        case hU:
          return function(UU) {
            return UU.xo(bu)
          }(uU);
        case EU:
          return function(UU) {
            return {
              Lt: Cu(UU),
              st: fU(UU)
            }
          }(uU);
        case yU:
          return function(UU) {
            return {
              Vu: UU.bool(),
              Du: jU(UU),
              UF: iu(UU),
              FF: Iu(UU)
            }
          }(uU);
        default:
          throw new Error(`no reader for to-client message ${UU}`)
      }
    }

    function zU(UU) {
      return {
        entityName: UU.str()
      }
    }

    function JU(UU) {
      const uU = UU.index(4);
      return 0 === uU ? UU.str() : 1 === uU ? UU.long() : 2 === uU ? UU.bool() : zU(UU)
    }

    function SU(UU) {
      return 0 === UU.index(2) ? null : function(UU) {
        return UU.map(JU)
      }(UU)
    }

    function ZU(UU) {
      return {
        translationKey: UU.str(),
        params: SU(UU)
      }
    }

    function jU(UU) {
      return 0 === UU.index(2) ? null : UU.str()
    }

    function QU(UU) {
      return 0 === UU.index(2) ? null : function(UU) {
        return {
          color: jU(UU),
          colour: jU(UU),
          fontSize: jU(UU)
        }
      }(UU)
    }

    function rU(UU) {
      return {
        icon: UU.str(),
        style: QU(UU)
      }
    }

    function IU(UU) {
      const uU = UU.index(3);
      return 0 === uU ? {
        string: UU.str()
      } : 1 === uU ? {
        styledEntityName: zU(UU)
      } : {
        styledTranslatedText: ZU(UU)
      }
    }

    function kU(UU) {
      const uU = UU.index(3);
      return 0 === uU ? null : 1 === uU ? UU.str() : UU.long()
    }

    function BU(UU) {
      return 0 === UU.index(2) ? null : UU.float()
    }

    function MU(UU) {
      return 0 === UU.index(2) ? null : function(UU) {
        return {
          color: jU(UU),
          colour: jU(UU),
          fontWeight: kU(UU),
          fontStyle: jU(UU),
          fontSize: jU(UU),
          opacity: BU(UU)
        }
      }(UU)
    }

    function XU(UU) {
      return {
        str: IU(UU),
        style: MU(UU),
        clickableUrl: jU(UU)
      }
    }

    function RU(UU) {
      return UU.str()
    }

    function fU(UU) {
      return UU.xo(RU)
    }

    function lU(UU) {
      return 0 === UU.index(2) ? null : fU(UU)
    }

    function OU(UU) {
      return {
        type: UU.str(),
        progress: UU.float(),
        width: jU(UU),
        height: jU(UU),
        colours: lU(UU),
        backgroundColour: jU(UU)
      }
    }

    function TU(UU) {
      return {
        type: UU.str(),
        action: UU.str(),
        style: MU(UU)
      }
    }

    function HU(UU) {
      const uU = UU.index(7);
      return 0 === uU ? {
        string: UU.str()
      } : 1 === uU ? {
        entityName: zU(UU)
      } : 2 === uU ? {
        translatedText: ZU(UU)
      } : 3 === uU ? {
        styledIcon: rU(UU)
      } : 4 === uU ? {
        ua: XU(UU)
      } : 5 === uU ? {
        styledProgressBar: OU(UU)
      } : {
        styledKeyBinding: TU(UU)
      }
    }

    function mU(UU) {
      return UU.xo(HU)
    }
    const wU = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function YU(UU) {
      return wU[UU.index(5)]
    }

    function VU(UU) {
      return 0 === UU.index(2) ? null : UU.double()
    }

    function DU(UU) {
      return 0 === UU.index(2) ? null : function(UU) {
        return {
          Yt: VU(UU),
          Vt: UU.double(),
          Dt: UU.double(),
          Ua: UU.bool(),
          description: mU(UU),
          ta: UU.str(),
          scale: VU(UU),
          rotation: VU(UU)
        }
      }(UU)
    }

    function Uu(UU) {
      return 0 === UU.index(2) ? null : UU.bool()
    }

    function uu(UU) {
      return 0 === UU.index(2) ? null : function(UU) {
        return {
          ga: UU.double(),
          icon: UU.str(),
          label: mU(UU),
          pa: UU.bool(),
          scale: VU(UU),
          rotation: VU(UU),
          na: Uu(UU)
        }
      }(UU)
    }

    function Fu(UU) {
      return 0 === UU.index(2) ? null : function(UU) {
        return {
          Yt: VU(UU),
          da: UU.double(),
          Aa: UU.double(),
          oa: UU.double(),
          gravity: UU.double(),
          Wa: UU.double(),
          Ka: UU.double(),
          xa: UU.double(),
          Ua: UU.bool(),
          description: mU(UU),
          icon: jU(UU)
        }
      }(UU)
    }

    function tu(UU) {
      return 0 === UU.index(2) ? null : function(UU) {
        return {
          speed: UU.double(),
          ea: UU.double(),
          label: mU(UU),
          icon: jU(UU),
          scale: VU(UU),
          rotation: VU(UU)
        }
      }(UU)
    }

    function au(UU) {
      return 0 === UU.index(2) ? null : UU.long()
    }

    function gu(UU) {
      return 0 === UU.index(2) ? null : function(UU) {
        return {
          qa: UU.long(),
          Ca: UU.double(),
          va: UU.double(),
          ia: au(UU),
          label: mU(UU),
          icon: jU(UU)
        }
      }(UU)
    }

    function pu(UU) {
      return {
        type: YU(UU),
        progressBar: DU(UU),
        timedClick: uu(UU),
        gravityBar: Fu(UU),
        precisionBar: tu(UU),
        rhythmClick: gu(UU)
      }
    }
    const nu = ["playerGone", "rateLimited"];

    function Nu(UU) {
      return 0 === UU.index(2) ? null : function(UU) {
        return nu[UU.index(2)]
      }(UU)
    }

    function du(UU) {
      return UU.float()
    }

    function Au(UU) {
      return UU.xo(du)
    }

    function ou(UU) {
      return 0 === UU.index(2) ? null : Au(UU)
    }

    function Wu(UU) {
      return 0 === UU.index(2) ? null : mU(UU)
    }

    function Ku(UU) {
      return UU.long()
    }

    function xu(UU) {
      return 0 === UU.index(2) ? null : function(UU) {
        return UU.xo(Ku)
      }(UU)
    }

    function Lu(UU) {
      return 0 === UU.index(2) ? null : function(UU) {
        return {
          Eg: UU.str(),
          yg: UU.long()
        }
      }(UU)
    }

    function eu(UU) {
      const uU = UU.index(3);
      return 0 === uU ? null : 1 === uU ? UU.str() : ZU(UU)
    }

    function bu(UU) {
      return {
        PU: UU.str(),
        hU: UU.str(),
        EU: UU.str()
      }
    }

    function qu(UU) {
      return {
        et: UU.str(),
        bt: jU(UU),
        Ct: jU(UU),
        vt: fU(UU)
      }
    }

    function Cu(UU) {
      return UU.xo(qu)
    }

    function vu(UU) {
      return {
        uF: UU.str(),
        x: UU.long(),
        y: UU.long(),
        z: UU.long()
      }
    }

    function iu(UU) {
      return UU.xo(vu)
    }

    function su(UU) {
      return 0 === UU.index(2) ? null : function(UU) {
        return {
          sF: UU.float(),
          GF: UU.long(),
          PF: UU.long()
        }
      }(UU)
    }

    function Gu(UU) {
      return {
        blockName: UU.str(),
        xF: UU.bool(),
        LF: UU.bool(),
        eF: UU.bool(),
        bF: UU.float(),
        qF: UU.float(),
        CF: UU.long(),
        vF: su(UU)
      }
    }

    function Pu(UU) {
      return 0 === UU.index(2) ? null : function(UU) {
        return UU.xo(Gu)
      }(UU)
    }

    function hu(UU) {
      return {
        oF: UU.str(),
        WF: Pu(UU)
      }
    }

    function Eu(UU) {
      return {
        blockName: UU.str(),
        frequency: UU.float()
      }
    }

    function yu(UU) {
      return UU.xo(Eu)
    }

    function cu(UU) {
      return {
        yF: UU.str(),
        cF: UU.str(),
        frequency: UU.float(),
        zF: yu(UU)
      }
    }

    function zu(UU) {
      return UU.xo(cu)
    }

    function Ju(UU) {
      return {
        blockName: UU.str(),
        radius: UU.long(),
        jF: UU.long(),
        gF: UU.long(),
        pF: UU.long(),
        QF: UU.float()
      }
    }

    function Su(UU) {
      return UU.xo(Ju)
    }

    function Zu(UU) {
      return {
        gF: UU.long(),
        pF: UU.long(),
        nF: UU.long(),
        NF: UU.bool(),
        dF: hu(UU),
        hF: zu(UU),
        SF: Su(UU)
      }
    }

    function ju(UU) {
      return UU.xo(Zu)
    }

    function Qu(UU) {
      return 0 === UU.index(2) ? null : function(UU) {
        return {
          name: UU.str(),
          BF: jU(UU)
        }
      }(UU)
    }

    function ru(UU) {
      return 0 === UU.index(2) ? null : function(UU) {
        return {
          terrain: Qu(UU),
          MF: Su(UU)
        }
      }(UU)
    }

    function Iu(UU) {
      return 0 === UU.index(2) ? null : function(UU) {
        return {
          layers: ju(UU),
          rF: ru(UU)
        }
      }(UU)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);