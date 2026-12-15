export const id = 330;
export const ids = [330];
export const modules = {
  42824: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => BO,
      f: () => dO,
      i: () => nO
    });
    var kO = EO(42833),
      LO = EO(7266),
      zO = EO(42842);

    function nO(OO) {
      return OO.payloadKind === LO.sc.Msgpack ? (0, kO.b)(OO.payload) : void 0
    }

    function dO(OO, yO) {
      if (yO.payloadKind === LO.sc.Bytes || yO.payloadKind === LO.sc.MsgpackBin) return (0, zO.b)(OO, yO.payload)
    }

    function BO(OO) {
      return null !== OO && "object" === typeof OO
    }
  },
  42847: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => hO,
      g: () => VO,
      i: () => tO,
      j: () => QO,
      k: () => bO
    });
    var kO = EO(7266),
      LO = EO(40767);
    const zO = new Map,
      nO = new Set,
      dO = new Set;
    let BO = 0,
      HO = 0;

    function QO(OO, yO) {
      let EO = zO.get(OO);
      return EO || (EO = new Set, zO.set(OO, EO)), EO.add(yO), () => {
        EO.delete(yO)
      }
    }

    function hO() {
      return 0 !== BO
    }

    function VO(OO) {
      return nO.add(OO), () => {
        nO.delete(OO)
      }
    }

    function tO(OO) {
      return dO.add(OO), () => {
        dO.delete(OO)
      }
    }
    const gO = "A raw message listener threw";

    function wO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nO;
      for (const kO of yO) try {
        kO()
      } catch (EO) {
        OO ? (0, LO.m)(EO, gO) : console.error(gO, EO)
      }
    }
    const bO = {
      fire: function(OO) {
        if ("connection" === OO.type) {
          const yO = OO.phase === kO.C.Activated && OO.conn !== BO && OO.conn > HO,
            EO = (OO.phase === kO.C.Left || OO.phase === kO.C.Closed) && OO.conn === BO;
          return void(yO || EO ? (BO = yO ? OO.conn : 0, wO(!0)) : OO.phase === kO.C.Resumed && 0 !== BO && OO.conn > HO && (BO = OO.conn, wO(!0, dO)))
        }
        const yO = zO.get(OO.Rd);
        if (yO && OO.conn === BO && 0 !== BO)
          for (const kO of yO) try {
            kO(OO)
          } catch (EO) {
            (0, LO.m)(EO, gO)
          }
      },
      close: function(OO) {
        HO = Math.max(HO, OO, BO), 0 !== BO && (BO = 0, wO(!1))
      }
    }
  },
  42833: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => LO,
      e: () => QO
    });
    const kO = new TextDecoder;

    function LO(OO) {
      const yO = new zO(OO),
        EO = yO.value();
      if (yO.at !== OO.length) throw new Error(`msgpack: ${OO.length-yO.at} bytes after the value`);
      return EO
    }
    class zO {
      constructor(OO) {
        this.bytes = OO, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(OO.buffer, OO.byteOffset, OO.byteLength)
      }
      value() {
        const OO = this.u8();
        if (OO <= 127) return OO;
        if (OO >= 224) return OO - 256;
        if (OO >= 128 && OO <= 143) return this.map(15 & OO);
        if (OO >= 144 && OO <= 159) return this.array(15 & OO);
        if (OO >= 160 && OO <= 191) return this.str(31 & OO);
        switch (OO) {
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
            throw new Error(`msgpack: unknown byte 0x${OO.toString(16)} at ${this.at-1}`)
        }
      }
      take(OO) {
        const yO = this.at;
        if (yO + OO > this.bytes.length) throw new Error(`msgpack: ${OO} bytes past the end at ${yO}`);
        return this.at = yO + OO, yO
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
      int64(OO) {
        const yO = this.take(8);
        return OO ? this.view.getBigInt64(yO, !1) : this.view.getBigUint64(yO, !1)
      }
      str(OO) {
        const yO = this.take(OO),
          EO = this.bytes;
        if (OO < 16) {
          let LO = "";
          for (let zO = yO; zO < yO + OO; zO++) {
            const nO = EO[zO];
            if (nO >= 128) return kO.decode(EO.subarray(yO, yO + OO));
            LO += String.fromCharCode(nO)
          }
          return LO
        }
        return kO.decode(EO.subarray(yO, yO + OO))
      }
      bin(OO) {
        const yO = this.take(OO);
        return this.bytes.subarray(yO, yO + OO)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(OO) {
        this.enter();
        const yO = [];
        for (let EO = 0; EO < OO; EO++) yO.push(this.value());
        return this.depth--, yO
      }
      map(OO) {
        this.enter();
        const yO = {};
        for (let EO = 0; EO < OO; EO++) {
          const OO = this.value(),
            EO = this.value();
          yO["__proto__" === OO ? "__proto_" : String(OO)] = EO
        }
        return this.depth--, yO
      }
      ext(OO) {
        const yO = this.view.getInt8(this.take(1)),
          EO = this.take(OO);
        if (0 !== yO) {
          if (-1 === yO) {
            if (1 === OO) return new Date(NaN);
            if (4 === OO) return new Date(1e3 * this.view.getUint32(EO, !1));
            if (8 === OO) {
              const OO = this.view.getUint32(EO, !1),
                yO = OO >>> 2,
                kO = 4294967296 * (3 & OO) + this.view.getUint32(EO + 4, !1);
              return new Date(1e3 * kO + yO / 1e6)
            }
            if (12 === OO) {
              const OO = this.view.getUint32(EO, !1),
                yO = 4294967296 * this.view.getInt32(EO + 4, !1) + this.view.getUint32(EO + 8, !1);
              return new Date(1e3 * yO + OO / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${yO} of ${OO} bytes`)
        }
      }
    }
    const nO = new TextEncoder,
      dO = -(2n ** 63n),
      BO = 2n ** 63n - 1n,
      HO = 2n ** 64n - 1n;

    function QO(OO) {
      const yO = new hO;
      return yO.value(OO, 0), yO.bytes()
    }
    class hO {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(OO, yO) {
        if (yO > 512) throw new Error("msgpack: nested too deep");
        switch (typeof OO) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(OO ? 195 : 194);
          case "number":
            return void this.number(OO);
          case "bigint":
            return void this.bigint(OO);
          case "string":
            return void this.string(OO);
          case "object":
            if (null === OO) this.u8(192);
            else if (OO instanceof Uint8Array) this.head(OO.length, 196, -1, 197, 198), this.room(OO.length), this.buf.set(OO, this.at), this.at += OO.length;
            else if (Array.isArray(OO)) {
              this.head(OO.length, 220, 144, 220, 221);
              for (const EO of OO) this.value(EO, yO + 1)
            } else {
              var EO, kO;
              if (Object.getPrototypeOf(OO) !== Object.prototype && null !== Object.getPrototypeOf(OO)) throw new Error(`msgpack: can't encode a ${null!==(EO=null===(kO=OO.constructor)||void 0===kO?void 0:kO.name)&&void 0!==EO?EO:"object"}`);
              {
                const EO = Object.keys(OO);
                this.head(EO.length, 222, 128, 222, 223);
                for (const kO of EO) this.string(kO), this.value(OO[kO], yO + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof OO)
        }
      }
      number(OO) {
        Number.isInteger(OO) && OO >= -2147483648 && OO <= 4294967295 ? OO >= 0 ? OO < 128 ? this.u8(OO) : OO < 256 ? (this.u8(204), this.u8(OO)) : OO < 65536 ? (this.u8(205), this.u16(OO)) : (this.u8(206), this.u32(OO)) : OO >= -32 ? this.u8(OO + 256) : OO >= -128 ? (this.u8(208), this.u8(OO + 256)) : OO >= -32768 ? (this.u8(209), this.u16(OO + 65536)) : (this.u8(210), this.u32(OO >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, OO, !1), this.at += 8)
      }
      bigint(OO) {
        const yO = OO >= dO && OO <= BO;
        if (!yO && (OO < 0n || OO > HO)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(yO ? 211 : 207), this.room(8), yO ? this.view.setBigInt64(this.at, OO, !1) : this.view.setBigUint64(this.at, OO, !1), this.at += 8
      }
      string(OO) {
        const yO = nO.encode(OO);
        this.head(yO.length, 217, 160, 218, 219), this.room(yO.length), this.buf.set(yO, this.at), this.at += yO.length
      }
      head(OO, yO, EO, kO, LO) {
        EO >= 0 && OO < (160 === EO ? 32 : 16) ? this.u8(EO | OO) : yO !== kO && OO < 256 ? (this.u8(yO), this.u8(OO)) : OO < 65536 ? (this.u8(kO), this.u16(OO)) : (this.u8(LO), this.u32(OO))
      }
      room(OO) {
        if (this.at + OO <= this.buf.length) return;
        let yO = 2 * this.buf.length;
        for (; yO < this.at + OO;) yO *= 2;
        const EO = new Uint8Array(yO);
        EO.set(this.buf.subarray(0, this.at)), this.buf = EO, this.view = new DataView(EO.buffer)
      }
      u8(OO) {
        this.room(1), this.buf[this.at++] = OO
      }
      u16(OO) {
        this.room(2), this.view.setUint16(this.at, OO, !1), this.at += 2
      }
      u32(OO) {
        this.room(4), this.view.setUint32(this.at, OO, !1), this.at += 4
      }
    }
  },
  42842: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => nO
    });
    var kO = EO(42822);
    const LO = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class zO {
      constructor(OO) {
        this.buf = OO, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let OO = this.u8(),
          yO = 127 & OO,
          EO = 128;
        for (; 128 & OO;) {
          if (EO > 2 ** 63) throw new RangeError("avro: varint too long");
          OO = this.u8(), yO += (127 & OO) * EO, EO *= 128
        }
        return yO % 2 === 1 ? -(yO + 1) / 2 : yO / 2
      }
      float() {
        const OO = this.take(4);
        return this.floats().getFloat32(OO, !0)
      }
      double() {
        const OO = this.take(8);
        return this.floats().getFloat64(OO, !0)
      }
      str() {
        const OO = this.size(),
          yO = this.take(OO),
          EO = yO + OO;
        if (OO <= 32) {
          let OO = "";
          for (let kO = yO; kO < EO; kO++) {
            const zO = this.buf[kO];
            if (zO >= 128) return LO.decode(this.buf.subarray(yO, EO));
            OO += String.fromCharCode(zO)
          }
          return OO
        }
        return LO.decode(this.buf.subarray(yO, EO))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(OO) {
        const yO = this.take(OO);
        return this.buf.slice(yO, yO + OO)
      }
      index(OO) {
        const yO = this.long();
        if (!(yO >= 0 && yO < OO)) throw new RangeError(`avro: index ${yO} of ${OO}`);
        return yO
      }
      wh(OO) {
        const yO = [];
        for (let EO = this.long(); 0 !== EO; EO = this.long()) {
          EO = this.block(EO);
          for (let kO = 0; kO < EO; kO++) yO.push(OO(this))
        }
        return yO
      }
      map(OO) {
        const yO = {};
        for (let EO = this.long(); 0 !== EO; EO = this.long()) {
          EO = this.block(EO);
          for (let kO = 0; kO < EO; kO++) {
            yO[this.str()] = OO(this)
          }
        }
        return yO
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(OO) {
        let yO = OO;
        if (yO < 0 && (yO = -yO, this.long()), yO > this.buf.length - this.at) throw new RangeError(`avro: block of ${yO} items in ${this.buf.length-this.at} bytes`);
        return yO
      }
      floats() {
        return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
      }
      size() {
        const OO = this.long();
        if (OO < 0) throw new RangeError(`avro: length ${OO}`);
        return OO
      }
      u8() {
        const OO = this.buf[this.at];
        if (void 0 === OO) throw new RangeError("avro: truncated");
        return this.at++, OO
      }
      take(OO) {
        const yO = this.at;
        if (OO > this.buf.length - yO) throw new RangeError("avro: truncated");
        return this.at = yO + OO, yO
      }
    }

    function nO(OO, yO) {
      const EO = new zO(yO),
        LO = (0, kO.lb)(OO, EO);
      return EO.end(), LO
    }
  },
  42822: (OO, yO, EO) => {
    EO.d(yO, {
      $: () => vO,
      A: () => HO,
      C: () => nO,
      F: () => JO,
      J: () => LO,
      M: () => dO,
      P: () => tO,
      T: () => ZO,
      U: () => GO,
      Y: () => FO,
      Z: () => QO,
      _: () => hO,
      c: () => cO,
      cb: () => gO,
      d: () => bO,
      fb: () => RO,
      h: () => DO,
      hb: () => wO,
      i: () => UO,
      kb: () => BO,
      l: () => fO,
      lb: () => pO,
      p: () => kO,
      r: () => zO,
      u: () => KO,
      y: () => VO
    });
    const kO = 2,
      LO = 12,
      zO = 27,
      nO = 40,
      dO = 52,
      BO = 59,
      HO = 63,
      QO = 83,
      hO = 84,
      VO = 89,
      tO = 91,
      gO = 93,
      wO = 94,
      bO = 95,
      DO = 97,
      UO = 101,
      RO = 102,
      KO = 73,
      cO = 16,
      FO = 86,
      fO = 60,
      GO = 17,
      ZO = 56,
      vO = 100,
      JO = 81;

    function pO(OO, yO) {
      switch (OO) {
        case kO:
          return function(OO) {
            return {
              mO: WO(OO),
              jO: OO.float(),
              sO: OO.long()
            }
          }(yO);
        case LO:
          return function(OO) {
            return {
              zO: iO(OO),
              nO: iO(OO)
            }
          }(yO);
        case zO:
          return function(OO) {
            return {
              AL: OO.bool(),
              eL: iO(OO)
            }
          }(yO);
        case nO:
          return yO.str();
        case dO:
          return function(OO) {
            return {
              id: OO.long(),
              jE: ny(OO)
            }
          }(yO);
        case BO:
          return function(OO) {
            return {
              ly: iO(OO),
              Ty: By(OO)
            }
          }(yO);
        case HO:
          return yO.str();
        case QO:
        case hO:
          return yO.long();
        case VO:
          return function(OO) {
            return {
              zy: OO.long(),
              ny: OO.bool(),
              By: OO.float()
            }
          }(yO);
        case tO:
          return yO.long();
        case gO:
          return function(OO) {
            return {
              YO: OO.bool(),
              XO: hy(OO)
            }
          }(yO);
        case wO:
          return function(OO) {
            return {
              id: OO.str(),
              position: Qy(OO),
              HO: Vy(OO),
              style: NO(OO),
              tO: OO.bool()
            }
          }(yO);
        case bO:
          return function(OO) {
            return {
              id: iO(OO)
            }
          }(yO);
        case DO:
          return function(OO) {
            return {
              gz: OO.long(),
              wz: OO.str(),
              bz: Ly(OO),
              Dz: Ly(OO),
              Uz: iO(OO),
              Rz: iO(OO),
              Kz: iO(OO),
              cz: iO(OO),
              Fz: iO(OO),
              fz: Ly(OO),
              Gz: Ly(OO),
              Zz: iO(OO),
              vz: iO(OO),
              Jz: iO(OO)
            }
          }(yO);
        case UO:
          return yO.str();
        case RO:
          return yO.long();
        case KO:
          return function(OO) {
            return {
              cL: OO.long(),
              FL: OO.str(),
              fL: OO.float()
            }
          }(yO);
        case cO:
          return function(OO) {
            return {
              DE: OO.bool(),
              UE: iO(OO),
              RE: OO.str(),
              KE: gy(OO),
              cE: gy(OO),
              FE: OO.bool(),
              fE: OO.long(),
              GE: wy(OO)
            }
          }(yO);
        case FO:
          return function(OO) {
            return {
              tz: iO(OO)
            }
          }(yO);
        case fO:
          return function(OO) {
            return {
              Lz: OO.str(),
              zz: OO.str(),
              nz: by(OO),
              pz: OO.str(),
              mz: SO(OO),
              jz: OO.float()
            }
          }(yO);
        case GO:
          return function(OO) {
            return {
              Lz: OO.str(),
              zz: OO.str(),
              nz: by(OO)
            }
          }(yO);
        case ZO:
          return function(OO) {
            return OO.wh(Dy)
          }(yO);
        case vO:
          return function(OO) {
            return {
              UO: Ry(OO),
              fO: XO(OO)
            }
          }(yO);
        case JO:
          return function(OO) {
            return {
              Uk: OO.bool(),
              Rk: iO(OO),
              Kk: cy(OO),
              Fk: uy(OO)
            }
          }(yO);
        default:
          throw new Error(`no reader for to-client message ${OO}`)
      }
    }

    function mO(OO) {
      return {
        entityName: OO.str()
      }
    }

    function jO(OO) {
      const yO = OO.index(4);
      return 0 === yO ? OO.str() : 1 === yO ? OO.long() : 2 === yO ? OO.bool() : mO(OO)
    }

    function sO(OO) {
      return 0 === OO.index(2) ? null : function(OO) {
        return OO.map(jO)
      }(OO)
    }

    function oO(OO) {
      return {
        translationKey: OO.str(),
        params: sO(OO)
      }
    }

    function iO(OO) {
      return 0 === OO.index(2) ? null : OO.str()
    }

    function lO(OO) {
      return 0 === OO.index(2) ? null : function(OO) {
        return {
          color: iO(OO),
          colour: iO(OO),
          fontSize: iO(OO)
        }
      }(OO)
    }

    function TO(OO) {
      return {
        icon: OO.str(),
        style: lO(OO)
      }
    }

    function uO(OO) {
      const yO = OO.index(3);
      return 0 === yO ? {
        string: OO.str()
      } : 1 === yO ? {
        styledEntityName: mO(OO)
      } : {
        styledTranslatedText: oO(OO)
      }
    }

    function qO(OO) {
      const yO = OO.index(3);
      return 0 === yO ? null : 1 === yO ? OO.str() : OO.long()
    }

    function xO(OO) {
      return 0 === OO.index(2) ? null : OO.float()
    }

    function NO(OO) {
      return 0 === OO.index(2) ? null : function(OO) {
        return {
          color: iO(OO),
          colour: iO(OO),
          fontWeight: qO(OO),
          fontStyle: iO(OO),
          fontSize: iO(OO),
          opacity: xO(OO)
        }
      }(OO)
    }

    function IO(OO) {
      return {
        str: uO(OO),
        style: NO(OO),
        clickableUrl: iO(OO)
      }
    }

    function YO(OO) {
      return OO.str()
    }

    function XO(OO) {
      return OO.wh(YO)
    }

    function aO(OO) {
      return 0 === OO.index(2) ? null : XO(OO)
    }

    function CO(OO) {
      return {
        type: OO.str(),
        progress: OO.float(),
        width: iO(OO),
        height: iO(OO),
        colours: aO(OO),
        backgroundColour: iO(OO)
      }
    }

    function PO(OO) {
      return {
        type: OO.str(),
        action: OO.str(),
        style: NO(OO)
      }
    }

    function rO(OO) {
      const yO = OO.index(7);
      return 0 === yO ? {
        string: OO.str()
      } : 1 === yO ? {
        entityName: mO(OO)
      } : 2 === yO ? {
        translatedText: oO(OO)
      } : 3 === yO ? {
        styledIcon: TO(OO)
      } : 4 === yO ? {
        QO: IO(OO)
      } : 5 === yO ? {
        styledProgressBar: CO(OO)
      } : {
        styledKeyBinding: PO(OO)
      }
    }

    function WO(OO) {
      return OO.wh(rO)
    }
    const AO = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function eO(OO) {
      return AO[OO.index(5)]
    }

    function SO(OO) {
      return 0 === OO.index(2) ? null : OO.double()
    }

    function MO(OO) {
      return 0 === OO.index(2) ? null : function(OO) {
        return {
          lE: SO(OO),
          TE: OO.double(),
          uE: OO.double(),
          qE: OO.bool(),
          description: WO(OO),
          xE: OO.str(),
          scale: SO(OO),
          rotation: SO(OO)
        }
      }(OO)
    }

    function Oy(OO) {
      return 0 === OO.index(2) ? null : OO.bool()
    }

    function yy(OO) {
      return 0 === OO.index(2) ? null : function(OO) {
        return {
          IE: OO.double(),
          icon: OO.str(),
          label: WO(OO),
          YE: OO.bool(),
          scale: SO(OO),
          rotation: SO(OO),
          XE: Oy(OO)
        }
      }(OO)
    }

    function Ey(OO) {
      return 0 === OO.index(2) ? null : function(OO) {
        return {
          lE: SO(OO),
          CE: OO.double(),
          PE: OO.double(),
          rE: OO.double(),
          gravity: OO.double(),
          WE: OO.double(),
          AE: OO.double(),
          eE: OO.double(),
          qE: OO.bool(),
          description: WO(OO),
          icon: iO(OO)
        }
      }(OO)
    }

    function ky(OO) {
      return 0 === OO.index(2) ? null : function(OO) {
        return {
          speed: OO.double(),
          ME: OO.double(),
          label: WO(OO),
          icon: iO(OO),
          scale: SO(OO),
          rotation: SO(OO)
        }
      }(OO)
    }

    function Ly(OO) {
      return 0 === OO.index(2) ? null : OO.long()
    }

    function zy(OO) {
      return 0 === OO.index(2) ? null : function(OO) {
        return {
          yk: OO.long(),
          Ek: OO.double(),
          kk: OO.double(),
          Lk: Ly(OO),
          label: WO(OO),
          icon: iO(OO)
        }
      }(OO)
    }

    function ny(OO) {
      return {
        type: eO(OO),
        progressBar: MO(OO),
        timedClick: yy(OO),
        gravityBar: Ey(OO),
        precisionBar: ky(OO),
        rhythmClick: zy(OO)
      }
    }
    const dy = ["playerGone", "rateLimited"];

    function By(OO) {
      return 0 === OO.index(2) ? null : function(OO) {
        return dy[OO.index(2)]
      }(OO)
    }

    function Hy(OO) {
      return OO.float()
    }

    function Qy(OO) {
      return OO.wh(Hy)
    }

    function hy(OO) {
      return 0 === OO.index(2) ? null : Qy(OO)
    }

    function Vy(OO) {
      return 0 === OO.index(2) ? null : WO(OO)
    }

    function ty(OO) {
      return OO.long()
    }

    function gy(OO) {
      return 0 === OO.index(2) ? null : function(OO) {
        return OO.wh(ty)
      }(OO)
    }

    function wy(OO) {
      return 0 === OO.index(2) ? null : function(OO) {
        return {
          AO: OO.str(),
          Ey: OO.long()
        }
      }(OO)
    }

    function by(OO) {
      const yO = OO.index(3);
      return 0 === yO ? null : 1 === yO ? OO.str() : oO(OO)
    }

    function Dy(OO) {
      return {
        zk: OO.str(),
        nk: OO.str(),
        dk: OO.str()
      }
    }

    function Uy(OO) {
      return {
        RO: OO.str(),
        KO: iO(OO),
        cO: iO(OO),
        FO: XO(OO)
      }
    }

    function Ry(OO) {
      return OO.wh(Uy)
    }

    function Ky(OO) {
      return {
        ck: OO.str(),
        x: OO.long(),
        y: OO.long(),
        z: OO.long()
      }
    }

    function cy(OO) {
      return OO.wh(Ky)
    }

    function Fy(OO) {
      return 0 === OO.index(2) ? null : function(OO) {
        return {
          ak: OO.float(),
          Ck: OO.long(),
          Pk: OO.long()
        }
      }(OO)
    }

    function fy(OO) {
      return {
        blockName: OO.str(),
        Tk: OO.bool(),
        uk: OO.bool(),
        qk: OO.bool(),
        xk: OO.float(),
        Nk: OO.float(),
        Ik: OO.long(),
        Yk: Fy(OO)
      }
    }

    function Gy(OO) {
      return 0 === OO.index(2) ? null : function(OO) {
        return OO.wh(fy)
      }(OO)
    }

    function Zy(OO) {
      return {
        sk: OO.str(),
        ik: Gy(OO)
      }
    }

    function vy(OO) {
      return {
        blockName: OO.str(),
        frequency: OO.float()
      }
    }

    function Jy(OO) {
      return OO.wh(vy)
    }

    function py(OO) {
      return {
        Ak: OO.str(),
        ek: OO.str(),
        frequency: OO.float(),
        Sk: Jy(OO)
      }
    }

    function my(OO) {
      return OO.wh(py)
    }

    function jy(OO) {
      return {
        blockName: OO.str(),
        radius: OO.long(),
        EL: OO.long(),
        Zk: OO.long(),
        vk: OO.long(),
        kL: OO.float()
      }
    }

    function sy(OO) {
      return OO.wh(jy)
    }

    function oy(OO) {
      return {
        Zk: OO.long(),
        vk: OO.long(),
        Jk: OO.long(),
        pk: OO.bool(),
        mk: Zy(OO),
        rk: my(OO),
        OL: sy(OO)
      }
    }

    function iy(OO) {
      return OO.wh(oy)
    }

    function ly(OO) {
      return 0 === OO.index(2) ? null : function(OO) {
        return {
          name: OO.str(),
          dL: iO(OO)
        }
      }(OO)
    }

    function Ty(OO) {
      return 0 === OO.index(2) ? null : function(OO) {
        return {
          terrain: ly(OO),
          BL: sy(OO)
        }
      }(OO)
    }

    function uy(OO) {
      return 0 === OO.index(2) ? null : function(OO) {
        return {
          layers: iy(OO),
          LL: Ty(OO)
        }
      }(OO)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);