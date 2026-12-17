export const id = 351;
export const ids = [351];
export const modules = {
  44155: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => TU,
      f: () => KU,
      g: () => pU
    });
    var nU = eU(44159),
      FU = eU(7964),
      OU = eU(44166);

    function pU(UU) {
      return UU.payloadKind === FU.Bc.Msgpack ? (0, nU.c)(UU.payload) : void 0
    }

    function KU(UU, jU) {
      if (jU.payloadKind === FU.Bc.Bytes || jU.payloadKind === FU.Bc.MsgpackBin) return (0, OU.c)(UU, jU.payload)
    }

    function TU(UU) {
      return null !== UU && "object" === typeof UU
    }
  },
  44174: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => uU,
      f: () => AU,
      h: () => lU,
      k: () => qU,
      m: () => aU
    });
    var nU = eU(7964),
      FU = eU(41925);
    const OU = new Map,
      pU = new Set,
      KU = new Set;
    let TU = 0,
      wU = 0;

    function qU(UU, jU) {
      let eU = OU.get(UU);
      return eU || (eU = new Set, OU.set(UU, eU)), eU.add(jU), () => {
        eU.delete(jU)
      }
    }

    function uU() {
      return 0 !== TU
    }

    function AU(UU) {
      return pU.add(UU), () => {
        pU.delete(UU)
      }
    }

    function lU(UU) {
      return KU.add(UU), () => {
        KU.delete(UU)
      }
    }
    const JU = "A raw message listener threw";

    function WU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pU;
      for (const nU of jU) try {
        nU()
      } catch (eU) {
        UU ? (0, FU.k)(eU, JU) : console.error(JU, eU)
      }
    }
    const aU = {
      fire: function(UU) {
        if ("connection" === UU.type) {
          const jU = UU.phase === nU.H.Activated && UU.conn !== TU && UU.conn > wU,
            eU = (UU.phase === nU.H.Left || UU.phase === nU.H.Closed) && UU.conn === TU;
          return void(jU || eU ? (TU = jU ? UU.conn : 0, WU(!0)) : UU.phase === nU.H.Resumed && 0 !== TU && UU.conn > wU && (TU = UU.conn, WU(!0, KU)))
        }
        const jU = OU.get(UU.DK);
        if (jU && UU.conn === TU && 0 !== TU)
          for (const nU of jU) try {
            nU(UU)
          } catch (eU) {
            (0, FU.k)(eU, JU)
          }
      },
      close: function(UU) {
        wU = Math.max(wU, UU, TU), 0 !== TU && (TU = 0, WU(!1))
      }
    }
  },
  44159: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => FU,
      g: () => qU
    });
    const nU = new TextDecoder;

    function FU(UU) {
      const jU = new OU(UU),
        eU = jU.value();
      if (jU.at !== UU.length) throw new Error(`msgpack: ${UU.length-jU.at} bytes after the value`);
      return eU
    }
    class OU {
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
        const jU = this.at;
        if (jU + UU > this.bytes.length) throw new Error(`msgpack: ${UU} bytes past the end at ${jU}`);
        return this.at = jU + UU, jU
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
        const jU = this.take(8);
        return UU ? this.view.getBigInt64(jU, !1) : this.view.getBigUint64(jU, !1)
      }
      str(UU) {
        const jU = this.take(UU),
          eU = this.bytes;
        if (UU < 16) {
          let FU = "";
          for (let OU = jU; OU < jU + UU; OU++) {
            const pU = eU[OU];
            if (pU >= 128) return nU.decode(eU.subarray(jU, jU + UU));
            FU += String.fromCharCode(pU)
          }
          return FU
        }
        return nU.decode(eU.subarray(jU, jU + UU))
      }
      bin(UU) {
        const jU = this.take(UU);
        return this.bytes.subarray(jU, jU + UU)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(UU) {
        this.enter();
        const jU = [];
        for (let eU = 0; eU < UU; eU++) jU.push(this.value());
        return this.depth--, jU
      }
      map(UU) {
        this.enter();
        const jU = {};
        for (let eU = 0; eU < UU; eU++) {
          const UU = this.value(),
            eU = this.value();
          jU["__proto__" === UU ? "__proto_" : String(UU)] = eU
        }
        return this.depth--, jU
      }
      ext(UU) {
        const jU = this.view.getInt8(this.take(1)),
          eU = this.take(UU);
        if (0 !== jU) {
          if (-1 === jU) {
            if (1 === UU) return new Date(NaN);
            if (4 === UU) return new Date(1e3 * this.view.getUint32(eU, !1));
            if (8 === UU) {
              const UU = this.view.getUint32(eU, !1),
                jU = UU >>> 2,
                nU = 4294967296 * (3 & UU) + this.view.getUint32(eU + 4, !1);
              return new Date(1e3 * nU + jU / 1e6)
            }
            if (12 === UU) {
              const UU = this.view.getUint32(eU, !1),
                jU = 4294967296 * this.view.getInt32(eU + 4, !1) + this.view.getUint32(eU + 8, !1);
              return new Date(1e3 * jU + UU / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${jU} of ${UU} bytes`)
        }
      }
    }
    const pU = new TextEncoder,
      KU = -(2n ** 63n),
      TU = 2n ** 63n - 1n,
      wU = 2n ** 64n - 1n;

    function qU(UU) {
      const jU = new uU;
      return jU.value(UU, 0), jU.bytes()
    }
    class uU {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(UU, jU) {
        if (jU > 512) throw new Error("msgpack: nested too deep");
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
              for (const eU of UU) this.value(eU, jU + 1)
            } else {
              var eU, nU;
              if (Object.getPrototypeOf(UU) !== Object.prototype && null !== Object.getPrototypeOf(UU)) throw new Error(`msgpack: can't encode a ${null!==(eU=null===(nU=UU.constructor)||void 0===nU?void 0:nU.name)&&void 0!==eU?eU:"object"}`);
              {
                const eU = Object.keys(UU);
                this.head(eU.length, 222, 128, 222, 223);
                for (const nU of eU) this.string(nU), this.value(UU[nU], jU + 1)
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
        const jU = UU >= KU && UU <= TU;
        if (!jU && (UU < 0n || UU > wU)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(jU ? 211 : 207), this.room(8), jU ? this.view.setBigInt64(this.at, UU, !1) : this.view.setBigUint64(this.at, UU, !1), this.at += 8
      }
      string(UU) {
        const jU = pU.encode(UU);
        this.head(jU.length, 217, 160, 218, 219), this.room(jU.length), this.buf.set(jU, this.at), this.at += jU.length
      }
      head(UU, jU, eU, nU, FU) {
        eU >= 0 && UU < (160 === eU ? 32 : 16) ? this.u8(eU | UU) : jU !== nU && UU < 256 ? (this.u8(jU), this.u8(UU)) : UU < 65536 ? (this.u8(nU), this.u16(UU)) : (this.u8(FU), this.u32(UU))
      }
      room(UU) {
        if (this.at + UU <= this.buf.length) return;
        let jU = 2 * this.buf.length;
        for (; jU < this.at + UU;) jU *= 2;
        const eU = new Uint8Array(jU);
        eU.set(this.buf.subarray(0, this.at)), this.buf = eU, this.view = new DataView(eU.buffer)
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
  44166: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => pU
    });
    var nU = eU(44153);
    const FU = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class OU {
      constructor(UU) {
        this.buf = UU, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let UU = this.u8(),
          jU = 127 & UU,
          eU = 128;
        for (; 128 & UU;) {
          if (eU > 2 ** 63) throw new RangeError("avro: varint too long");
          UU = this.u8(), jU += (127 & UU) * eU, eU *= 128
        }
        return jU % 2 === 1 ? -(jU + 1) / 2 : jU / 2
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
          jU = this.take(UU),
          eU = jU + UU;
        if (UU <= 32) {
          let UU = "";
          for (let nU = jU; nU < eU; nU++) {
            const OU = this.buf[nU];
            if (OU >= 128) return FU.decode(this.buf.subarray(jU, eU));
            UU += String.fromCharCode(OU)
          }
          return UU
        }
        return FU.decode(this.buf.subarray(jU, eU))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(UU) {
        const jU = this.take(UU);
        return this.buf.slice(jU, jU + UU)
      }
      index(UU) {
        const jU = this.long();
        if (!(jU >= 0 && jU < UU)) throw new RangeError(`avro: index ${jU} of ${UU}`);
        return jU
      }
      fu(UU) {
        const jU = [];
        for (let eU = this.long(); 0 !== eU; eU = this.long()) {
          eU = this.block(eU);
          for (let nU = 0; nU < eU; nU++) jU.push(UU(this))
        }
        return jU
      }
      map(UU) {
        const jU = {};
        for (let eU = this.long(); 0 !== eU; eU = this.long()) {
          eU = this.block(eU);
          for (let nU = 0; nU < eU; nU++) {
            jU[this.str()] = UU(this)
          }
        }
        return jU
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(UU) {
        let jU = UU;
        if (jU < 0 && (jU = -jU, this.long()), jU > this.buf.length - this.at) throw new RangeError(`avro: block of ${jU} items in ${this.buf.length-this.at} bytes`);
        return jU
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
        const jU = this.at;
        if (UU > this.buf.length - jU) throw new RangeError("avro: truncated");
        return this.at = jU + UU, jU
      }
    }

    function pU(UU, jU) {
      const eU = new OU(jU),
        FU = (0, nU.db)(UU, eU);
      return eU.end(), FU
    }
  },
  44153: (UU, jU, eU) => {
    eU.d(jU, {
      $: () => tU,
      A: () => FU,
      C: () => KU,
      G: () => lU,
      I: () => cU,
      J: () => SU,
      L: () => RU,
      P: () => qU,
      T: () => uU,
      V: () => NU,
      Y: () => JU,
      ab: () => WU,
      b: () => DU,
      cb: () => TU,
      db: () => oU,
      f: () => aU,
      h: () => zU,
      l: () => fU,
      m: () => LU,
      o: () => nU,
      q: () => OU,
      s: () => HU,
      v: () => AU,
      w: () => wU,
      y: () => pU,
      z: () => XU
    });
    const nU = 2,
      FU = 12,
      OU = 27,
      pU = 40,
      KU = 52,
      TU = 59,
      wU = 63,
      qU = 83,
      uU = 84,
      AU = 89,
      lU = 91,
      JU = 93,
      WU = 94,
      aU = 95,
      zU = 97,
      fU = 101,
      tU = 102,
      HU = 73,
      DU = 16,
      RU = 86,
      LU = 60,
      SU = 17,
      cU = 56,
      NU = 100,
      XU = 81;

    function oU(UU, jU) {
      switch (UU) {
        case nU:
          return function(UU) {
            return {
              Cj: MU(UU),
              sj: UU.float(),
              bj: UU.long()
            }
          }(jU);
        case FU:
          return function(UU) {
            return {
              jU: YU(UU),
              eU: YU(UU)
            }
          }(jU);
        case OU:
          return function(UU) {
            return {
              uj: UU.bool(),
              Aj: YU(UU)
            }
          }(jU);
        case pU:
          return jU.str();
        case KU:
          return function(UU) {
            return {
              id: UU.long(),
              Mj: pj(UU)
            }
          }(jU);
        case TU:
          return function(UU) {
            return {
              Lj: YU(UU),
              Sj: Tj(UU)
            }
          }(jU);
        case wU:
          return jU.str();
        case qU:
        case uU:
          return jU.long();
        case AU:
          return function(UU) {
            return {
              YO: UU.long(),
              IO: UU.bool(),
              GO: UU.float()
            }
          }(jU);
        case lU:
          return jU.long();
        case JU:
          return function(UU) {
            return {
              nU: UU.bool(),
              FU: uj(UU)
            }
          }(jU);
        case WU:
          return function(UU) {
            return {
              id: UU.str(),
              position: qj(UU),
              Op: Aj(UU),
              style: iU(UU),
              Kp: UU.bool()
            }
          }(jU);
        case aU:
          return function(UU) {
            return {
              id: YU(UU)
            }
          }(jU);
        case zU:
          return function(UU) {
            return {
              Zn: UU.long(),
              rn: UU.str(),
              Yn: Fj(UU),
              Gn: Fj(UU),
              hn: YU(UU),
              Vn: YU(UU),
              yn: YU(UU),
              gn: YU(UU),
              Qn: YU(UU),
              Cn: Fj(UU),
              mn: Fj(UU),
              kn: YU(UU),
              sn: YU(UU),
              bn: YU(UU)
            }
          }(jU);
        case fU:
          return jU.str();
        case tU:
          return jU.long();
        case HU:
          return function(UU) {
            return {
              lj: UU.long(),
              Jj: UU.str(),
              Wj: UU.float()
            }
          }(jU);
        case DU:
          return function(UU) {
            return {
              Xe: UU.bool(),
              oe: YU(UU),
              Ee: UU.str(),
              Be: Jj(UU),
              Ze: Jj(UU),
              Ye: UU.bool(),
              Ie: UU.long(),
              Ge: Wj(UU)
            }
          }(jU);
        case RU:
          return function(UU) {
            return {
              UU: YU(UU)
            }
          }(jU);
        case LU:
          return function(UU) {
            return {
              zU: UU.str(),
              fU: UU.str(),
              tU: aj(UU),
              HU: UU.str(),
              DU: PU(UU),
              RU: UU.float()
            }
          }(jU);
        case SU:
          return function(UU) {
            return {
              zU: UU.str(),
              fU: UU.str(),
              tU: aj(UU)
            }
          }(jU);
        case cU:
          return function(UU) {
            return UU.fu(zj)
          }(jU);
        case NU:
          return function(UU) {
            return {
              bO: tj(UU),
              dO: CU(UU)
            }
          }(jU);
        case XU:
          return function(UU) {
            return {
              zF: UU.bool(),
              fF: YU(UU),
              tF: Dj(UU),
              DF: hj(UU),
              KO: UU.bool()
            }
          }(jU);
        default:
          throw new Error(`no reader for to-client message ${UU}`)
      }
    }

    function EU(UU) {
      return {
        entityName: UU.str()
      }
    }

    function BU(UU) {
      const jU = UU.index(4);
      return 0 === jU ? UU.str() : 1 === jU ? UU.long() : 2 === jU ? UU.bool() : EU(UU)
    }

    function ZU(UU) {
      return 0 === UU.index(2) ? null : function(UU) {
        return UU.map(BU)
      }(UU)
    }

    function rU(UU) {
      return {
        translationKey: UU.str(),
        params: ZU(UU)
      }
    }

    function YU(UU) {
      return 0 === UU.index(2) ? null : UU.str()
    }

    function IU(UU) {
      return 0 === UU.index(2) ? null : function(UU) {
        return {
          color: YU(UU),
          colour: YU(UU),
          fontSize: YU(UU)
        }
      }(UU)
    }

    function GU(UU) {
      return {
        icon: UU.str(),
        style: IU(UU)
      }
    }

    function hU(UU) {
      const jU = UU.index(3);
      return 0 === jU ? {
        string: UU.str()
      } : 1 === jU ? {
        styledEntityName: EU(UU)
      } : {
        styledTranslatedText: rU(UU)
      }
    }

    function VU(UU) {
      const jU = UU.index(3);
      return 0 === jU ? null : 1 === jU ? UU.str() : UU.long()
    }

    function yU(UU) {
      return 0 === UU.index(2) ? null : UU.float()
    }

    function iU(UU) {
      return 0 === UU.index(2) ? null : function(UU) {
        return {
          color: YU(UU),
          colour: YU(UU),
          fontWeight: VU(UU),
          fontStyle: YU(UU),
          fontSize: YU(UU),
          opacity: yU(UU)
        }
      }(UU)
    }

    function gU(UU) {
      return {
        str: hU(UU),
        style: iU(UU),
        clickableUrl: YU(UU)
      }
    }

    function QU(UU) {
      return UU.str()
    }

    function CU(UU) {
      return UU.fu(QU)
    }

    function mU(UU) {
      return 0 === UU.index(2) ? null : CU(UU)
    }

    function kU(UU) {
      return {
        type: UU.str(),
        progress: UU.float(),
        width: YU(UU),
        height: YU(UU),
        colours: mU(UU),
        backgroundColour: YU(UU)
      }
    }

    function sU(UU) {
      return {
        type: UU.str(),
        action: UU.str(),
        style: iU(UU)
      }
    }

    function bU(UU) {
      const jU = UU.index(7);
      return 0 === jU ? {
        string: UU.str()
      } : 1 === jU ? {
        entityName: EU(UU)
      } : 2 === jU ? {
        translatedText: rU(UU)
      } : 3 === jU ? {
        styledIcon: GU(UU)
      } : 4 === jU ? {
        mj: gU(UU)
      } : 5 === jU ? {
        styledProgressBar: kU(UU)
      } : {
        styledKeyBinding: sU(UU)
      }
    }

    function MU(UU) {
      return UU.fu(bU)
    }
    const xU = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function vU(UU) {
      return xU[UU.index(5)]
    }

    function PU(UU) {
      return 0 === UU.index(2) ? null : UU.double()
    }

    function dU(UU) {
      return 0 === UU.index(2) ? null : function(UU) {
        return {
          dj: PU(UU),
          Ue: UU.double(),
          je: UU.double(),
          ee: UU.bool(),
          description: MU(UU),
          ne: UU.str(),
          scale: PU(UU),
          rotation: PU(UU)
        }
      }(UU)
    }

    function Uj(UU) {
      return 0 === UU.index(2) ? null : UU.bool()
    }

    function jj(UU) {
      return 0 === UU.index(2) ? null : function(UU) {
        return {
          Oe: UU.double(),
          icon: UU.str(),
          label: MU(UU),
          pe: UU.bool(),
          scale: PU(UU),
          rotation: PU(UU),
          Ke: Uj(UU)
        }
      }(UU)
    }

    function ej(UU) {
      return 0 === UU.index(2) ? null : function(UU) {
        return {
          dj: PU(UU),
          qe: UU.double(),
          ue: UU.double(),
          Ae: UU.double(),
          gravity: UU.double(),
          Je: UU.double(),
          ae: UU.double(),
          ze: UU.double(),
          ee: UU.bool(),
          description: MU(UU),
          icon: YU(UU)
        }
      }(UU)
    }

    function nj(UU) {
      return 0 === UU.index(2) ? null : function(UU) {
        return {
          speed: UU.double(),
          te: UU.double(),
          label: MU(UU),
          icon: YU(UU),
          scale: PU(UU),
          rotation: PU(UU)
        }
      }(UU)
    }

    function Fj(UU) {
      return 0 === UU.index(2) ? null : UU.long()
    }

    function Oj(UU) {
      return 0 === UU.index(2) ? null : function(UU) {
        return {
          De: UU.long(),
          Re: UU.double(),
          Le: UU.double(),
          Se: Fj(UU),
          label: MU(UU),
          icon: YU(UU)
        }
      }(UU)
    }

    function pj(UU) {
      return {
        type: vU(UU),
        progressBar: dU(UU),
        timedClick: jj(UU),
        gravityBar: ej(UU),
        precisionBar: nj(UU),
        rhythmClick: Oj(UU)
      }
    }
    const Kj = ["playerGone", "rateLimited"];

    function Tj(UU) {
      return 0 === UU.index(2) ? null : function(UU) {
        return Kj[UU.index(2)]
      }(UU)
    }

    function wj(UU) {
      return UU.float()
    }

    function qj(UU) {
      return UU.fu(wj)
    }

    function uj(UU) {
      return 0 === UU.index(2) ? null : qj(UU)
    }

    function Aj(UU) {
      return 0 === UU.index(2) ? null : MU(UU)
    }

    function lj(UU) {
      return UU.long()
    }

    function Jj(UU) {
      return 0 === UU.index(2) ? null : function(UU) {
        return UU.fu(lj)
      }(UU)
    }

    function Wj(UU) {
      return 0 === UU.index(2) ? null : function(UU) {
        return {
          Ve: UU.str(),
          ye: UU.long()
        }
      }(UU)
    }

    function aj(UU) {
      const jU = UU.index(3);
      return 0 === jU ? null : 1 === jU ? UU.str() : rU(UU)
    }

    function zj(UU) {
      return {
        Bj: UU.str(),
        Zj: UU.str(),
        rj: UU.str()
      }
    }

    function fj(UU) {
      return {
        MO: UU.str(),
        xO: YU(UU),
        vO: YU(UU),
        PO: CU(UU)
      }
    }

    function tj(UU) {
      return UU.fu(fj)
    }

    function Hj(UU) {
      return {
        HF: UU.str(),
        x: UU.long(),
        y: UU.long(),
        z: UU.long()
      }
    }

    function Dj(UU) {
      return UU.fu(Hj)
    }

    function Rj(UU) {
      return 0 === UU.index(2) ? null : function(UU) {
        return {
          QF: UU.float(),
          CF: UU.long(),
          mF: UU.long()
        }
      }(UU)
    }

    function Lj(UU) {
      return {
        blockName: UU.str(),
        YF: UU.bool(),
        IF: UU.bool(),
        GF: UU.bool(),
        hF: UU.float(),
        VF: UU.float(),
        yF: UU.long(),
        iF: Rj(UU)
      }
    }

    function Sj(UU) {
      return 0 === UU.index(2) ? null : function(UU) {
        return UU.fu(Lj)
      }(UU)
    }

    function cj(UU) {
      return {
        BF: UU.str(),
        ZF: Sj(UU)
      }
    }

    function Nj(UU) {
      return {
        blockName: UU.str(),
        frequency: UU.float()
      }
    }

    function Xj(UU) {
      return UU.fu(Nj)
    }

    function oj(UU) {
      return {
        bF: UU.str(),
        MF: UU.str(),
        frequency: UU.float(),
        xF: Xj(UU)
      }
    }

    function Ej(UU) {
      return UU.fu(oj)
    }

    function Bj(UU) {
      return {
        blockName: UU.str(),
        radius: UU.long(),
        UO: UU.long(),
        SF: UU.long(),
        cF: UU.long(),
        jO: UU.float()
      }
    }

    function Zj(UU) {
      return UU.fu(Bj)
    }

    function rj(UU) {
      return {
        SF: UU.long(),
        cF: UU.long(),
        NF: UU.long(),
        XF: UU.bool(),
        oF: cj(UU),
        kF: Ej(UU),
        PF: Zj(UU)
      }
    }

    function Yj(UU) {
      return UU.fu(rj)
    }

    function Ij(UU) {
      return 0 === UU.index(2) ? null : function(UU) {
        return {
          name: UU.str(),
          OO: YU(UU)
        }
      }(UU)
    }

    function Gj(UU) {
      return 0 === UU.index(2) ? null : function(UU) {
        return {
          terrain: Ij(UU),
          pO: Zj(UU)
        }
      }(UU)
    }

    function hj(UU) {
      return 0 === UU.index(2) ? null : function(UU) {
        return {
          layers: Yj(UU),
          eO: Gj(UU)
        }
      }(UU)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);