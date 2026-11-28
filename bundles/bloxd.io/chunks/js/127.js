export const id = 127;
export const ids = [127];
export const modules = {
  42598: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => xJ,
      g: () => PJ,
      i: () => WJ
    });
    var eJ = cJ(42606),
      sJ = cJ(5680),
      nJ = cJ(42614);

    function WJ(JJ) {
      return JJ.payloadKind === sJ.mc.Msgpack ? (0, eJ.e)(JJ.payload) : void 0
    }

    function PJ(JJ, ZJ) {
      if (ZJ.payloadKind === sJ.mc.Bytes || ZJ.payloadKind === sJ.mc.MsgpackBin) return (0, nJ.c)(JJ, ZJ.payload)
    }

    function xJ(JJ) {
      return null !== JJ && "object" === typeof JJ
    }
  },
  42617: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => hJ,
      f: () => SJ,
      j: () => RJ,
      l: () => iJ,
      o: () => gJ
    });
    var eJ = cJ(5680),
      sJ = cJ(42624);
    const nJ = new Map,
      WJ = new Set,
      PJ = new Set;
    let xJ = 0,
      FJ = 0;

    function iJ(JJ, ZJ) {
      let cJ = nJ.get(JJ);
      return cJ || (cJ = new Set, nJ.set(JJ, cJ)), cJ.add(ZJ), () => {
        cJ.delete(ZJ)
      }
    }

    function hJ() {
      return 0 !== xJ
    }

    function SJ(JJ) {
      return WJ.add(JJ), () => {
        WJ.delete(JJ)
      }
    }

    function RJ(JJ) {
      return PJ.add(JJ), () => {
        PJ.delete(JJ)
      }
    }
    const CJ = "A raw message listener threw";

    function tJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WJ;
      for (const eJ of ZJ) try {
        eJ()
      } catch (cJ) {
        JJ ? (0, sJ.j)(cJ, CJ) : console.error(CJ, cJ)
      }
    }
    const gJ = {
      fire: function(JJ) {
        if ("connection" === JJ.type) {
          const ZJ = JJ.phase === eJ.y.Activated && JJ.conn !== xJ && JJ.conn > FJ,
            cJ = (JJ.phase === eJ.y.Left || JJ.phase === eJ.y.Closed) && JJ.conn === xJ;
          return void(ZJ || cJ ? (xJ = ZJ ? JJ.conn : 0, tJ(!0)) : JJ.phase === eJ.y.Resumed && 0 !== xJ && JJ.conn > FJ && (xJ = JJ.conn, tJ(!0, PJ)))
        }
        const ZJ = nJ.get(JJ.HW);
        if (ZJ && JJ.conn === xJ && 0 !== xJ)
          for (const eJ of ZJ) try {
            eJ(JJ)
          } catch (cJ) {
            (0, sJ.j)(cJ, CJ)
          }
      },
      close: function(JJ) {
        FJ = Math.max(FJ, JJ, xJ), 0 !== xJ && (xJ = 0, tJ(!1))
      }
    }
  },
  42593: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => FJ,
      e: () => xJ,
      h: () => PJ
    });
    var eJ = cJ(1297),
      sJ = cJ(42561);
    const nJ = new TextDecoder,
      WJ = new TextEncoder;

    function PJ(JJ, ZJ) {
      const cJ = JJ.queries.entityName(ZJ);
      if (cJ === sJ.ed) return;
      const WJ = JJ.memoryData(JJ.scratch(), 4 + cJ, 4, "entity_name's answer");
      if (!WJ) return;
      const PJ = WJ.getUint32(0, !0),
        xJ = nJ.decode(new Uint8Array(WJ.buffer, WJ.byteOffset + 4, cJ));
      return (0, eJ.e)(xJ, !1, PJ === sJ.de ? null : PJ)
    }

    function xJ(JJ, ZJ, cJ) {
      const eJ = WJ.encode(cJ);
      if (eJ.length > sJ.Tb) return !1;
      const nJ = JJ.memoryView(Uint8Array, JJ.scratch(), eJ.length, "has_effect's name");
      return !!nJ && (nJ.set(eJ), 1 === JJ.queries.hasEffect(ZJ, eJ.length))
    }

    function FJ(JJ, ZJ, cJ, eJ) {
      const WJ = JJ.queries.blockData(ZJ, cJ, eJ);
      if (WJ === sJ.ed) return;
      const PJ = JJ.memoryView(Uint8Array, JJ.scratch(), WJ, "block_data's answer");
      return PJ ? JSON.parse(nJ.decode(PJ)) : void 0
    }
  },
  42606: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => sJ,
      i: () => iJ
    });
    const eJ = new TextDecoder;

    function sJ(JJ) {
      const ZJ = new nJ(JJ),
        cJ = ZJ.value();
      if (ZJ.at !== JJ.length) throw new Error(`msgpack: ${JJ.length-ZJ.at} bytes after the value`);
      return cJ
    }
    class nJ {
      constructor(JJ) {
        this.bytes = JJ, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(JJ.buffer, JJ.byteOffset, JJ.byteLength)
      }
      value() {
        const JJ = this.u8();
        if (JJ <= 127) return JJ;
        if (JJ >= 224) return JJ - 256;
        if (JJ >= 128 && JJ <= 143) return this.map(15 & JJ);
        if (JJ >= 144 && JJ <= 159) return this.array(15 & JJ);
        if (JJ >= 160 && JJ <= 191) return this.str(31 & JJ);
        switch (JJ) {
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
            throw new Error(`msgpack: unknown byte 0x${JJ.toString(16)} at ${this.at-1}`)
        }
      }
      take(JJ) {
        const ZJ = this.at;
        if (ZJ + JJ > this.bytes.length) throw new Error(`msgpack: ${JJ} bytes past the end at ${ZJ}`);
        return this.at = ZJ + JJ, ZJ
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
      int64(JJ) {
        const ZJ = this.take(8);
        return JJ ? this.view.getBigInt64(ZJ, !1) : this.view.getBigUint64(ZJ, !1)
      }
      str(JJ) {
        const ZJ = this.take(JJ),
          cJ = this.bytes;
        if (JJ < 16) {
          let sJ = "";
          for (let nJ = ZJ; nJ < ZJ + JJ; nJ++) {
            const WJ = cJ[nJ];
            if (WJ >= 128) return eJ.decode(cJ.subarray(ZJ, ZJ + JJ));
            sJ += String.fromCharCode(WJ)
          }
          return sJ
        }
        return eJ.decode(cJ.subarray(ZJ, ZJ + JJ))
      }
      bin(JJ) {
        const ZJ = this.take(JJ);
        return this.bytes.subarray(ZJ, ZJ + JJ)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(JJ) {
        this.enter();
        const ZJ = [];
        for (let cJ = 0; cJ < JJ; cJ++) ZJ.push(this.value());
        return this.depth--, ZJ
      }
      map(JJ) {
        this.enter();
        const ZJ = {};
        for (let cJ = 0; cJ < JJ; cJ++) {
          const JJ = this.value(),
            cJ = this.value();
          ZJ["__proto__" === JJ ? "__proto_" : String(JJ)] = cJ
        }
        return this.depth--, ZJ
      }
      ext(JJ) {
        const ZJ = this.view.getInt8(this.take(1)),
          cJ = this.take(JJ);
        if (0 !== ZJ) {
          if (-1 === ZJ) {
            if (1 === JJ) return new Date(NaN);
            if (4 === JJ) return new Date(1e3 * this.view.getUint32(cJ, !1));
            if (8 === JJ) {
              const JJ = this.view.getUint32(cJ, !1),
                ZJ = JJ >>> 2,
                eJ = 4294967296 * (3 & JJ) + this.view.getUint32(cJ + 4, !1);
              return new Date(1e3 * eJ + ZJ / 1e6)
            }
            if (12 === JJ) {
              const JJ = this.view.getUint32(cJ, !1),
                ZJ = 4294967296 * this.view.getInt32(cJ + 4, !1) + this.view.getUint32(cJ + 8, !1);
              return new Date(1e3 * ZJ + JJ / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${ZJ} of ${JJ} bytes`)
        }
      }
    }
    const WJ = new TextEncoder,
      PJ = -(2n ** 63n),
      xJ = 2n ** 63n - 1n,
      FJ = 2n ** 64n - 1n;

    function iJ(JJ) {
      const ZJ = new hJ;
      return ZJ.value(JJ, 0), ZJ.bytes()
    }
    class hJ {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(JJ, ZJ) {
        if (ZJ > 512) throw new Error("msgpack: nested too deep");
        switch (typeof JJ) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(JJ ? 195 : 194);
          case "number":
            return void this.number(JJ);
          case "bigint":
            return void this.bigint(JJ);
          case "string":
            return void this.string(JJ);
          case "object":
            if (null === JJ) this.u8(192);
            else if (JJ instanceof Uint8Array) this.head(JJ.length, 196, -1, 197, 198), this.room(JJ.length), this.buf.set(JJ, this.at), this.at += JJ.length;
            else if (Array.isArray(JJ)) {
              this.head(JJ.length, 220, 144, 220, 221);
              for (const cJ of JJ) this.value(cJ, ZJ + 1)
            } else {
              var cJ, eJ;
              if (Object.getPrototypeOf(JJ) !== Object.prototype && null !== Object.getPrototypeOf(JJ)) throw new Error(`msgpack: can't encode a ${null!==(cJ=null===(eJ=JJ.constructor)||void 0===eJ?void 0:eJ.name)&&void 0!==cJ?cJ:"object"}`);
              {
                const cJ = Object.keys(JJ);
                this.head(cJ.length, 222, 128, 222, 223);
                for (const eJ of cJ) this.string(eJ), this.value(JJ[eJ], ZJ + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof JJ)
        }
      }
      number(JJ) {
        Number.isInteger(JJ) && JJ >= -2147483648 && JJ <= 4294967295 ? JJ >= 0 ? JJ < 128 ? this.u8(JJ) : JJ < 256 ? (this.u8(204), this.u8(JJ)) : JJ < 65536 ? (this.u8(205), this.u16(JJ)) : (this.u8(206), this.u32(JJ)) : JJ >= -32 ? this.u8(JJ + 256) : JJ >= -128 ? (this.u8(208), this.u8(JJ + 256)) : JJ >= -32768 ? (this.u8(209), this.u16(JJ + 65536)) : (this.u8(210), this.u32(JJ >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, JJ, !1), this.at += 8)
      }
      bigint(JJ) {
        const ZJ = JJ >= PJ && JJ <= xJ;
        if (!ZJ && (JJ < 0n || JJ > FJ)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(ZJ ? 211 : 207), this.room(8), ZJ ? this.view.setBigInt64(this.at, JJ, !1) : this.view.setBigUint64(this.at, JJ, !1), this.at += 8
      }
      string(JJ) {
        const ZJ = WJ.encode(JJ);
        this.head(ZJ.length, 217, 160, 218, 219), this.room(ZJ.length), this.buf.set(ZJ, this.at), this.at += ZJ.length
      }
      head(JJ, ZJ, cJ, eJ, sJ) {
        cJ >= 0 && JJ < (160 === cJ ? 32 : 16) ? this.u8(cJ | JJ) : ZJ !== eJ && JJ < 256 ? (this.u8(ZJ), this.u8(JJ)) : JJ < 65536 ? (this.u8(eJ), this.u16(JJ)) : (this.u8(sJ), this.u32(JJ))
      }
      room(JJ) {
        if (this.at + JJ <= this.buf.length) return;
        let ZJ = 2 * this.buf.length;
        for (; ZJ < this.at + JJ;) ZJ *= 2;
        const cJ = new Uint8Array(ZJ);
        cJ.set(this.buf.subarray(0, this.at)), this.buf = cJ, this.view = new DataView(cJ.buffer)
      }
      u8(JJ) {
        this.room(1), this.buf[this.at++] = JJ
      }
      u16(JJ) {
        this.room(2), this.view.setUint16(this.at, JJ, !1), this.at += 2
      }
      u32(JJ) {
        this.room(4), this.view.setUint32(this.at, JJ, !1), this.at += 4
      }
    }
  },
  42614: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => WJ
    });
    var eJ = cJ(42596);
    const sJ = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class nJ {
      constructor(JJ) {
        this.buf = JJ, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let JJ = this.u8(),
          ZJ = 127 & JJ,
          cJ = 128;
        for (; 128 & JJ;) {
          if (cJ > 2 ** 63) throw new RangeError("avro: varint too long");
          JJ = this.u8(), ZJ += (127 & JJ) * cJ, cJ *= 128
        }
        return ZJ % 2 === 1 ? -(ZJ + 1) / 2 : ZJ / 2
      }
      float() {
        const JJ = this.take(4);
        return this.floats().getFloat32(JJ, !0)
      }
      double() {
        const JJ = this.take(8);
        return this.floats().getFloat64(JJ, !0)
      }
      str() {
        const JJ = this.size(),
          ZJ = this.take(JJ),
          cJ = ZJ + JJ;
        if (JJ <= 32) {
          let JJ = "";
          for (let eJ = ZJ; eJ < cJ; eJ++) {
            const nJ = this.buf[eJ];
            if (nJ >= 128) return sJ.decode(this.buf.subarray(ZJ, cJ));
            JJ += String.fromCharCode(nJ)
          }
          return JJ
        }
        return sJ.decode(this.buf.subarray(ZJ, cJ))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(JJ) {
        const ZJ = this.take(JJ);
        return this.buf.slice(ZJ, ZJ + JJ)
      }
      index(JJ) {
        const ZJ = this.long();
        if (!(ZJ >= 0 && ZJ < JJ)) throw new RangeError(`avro: index ${ZJ} of ${JJ}`);
        return ZJ
      }
      Ah(JJ) {
        const ZJ = [];
        for (let cJ = this.long(); 0 !== cJ; cJ = this.long()) {
          cJ = this.block(cJ);
          for (let eJ = 0; eJ < cJ; eJ++) ZJ.push(JJ(this))
        }
        return ZJ
      }
      map(JJ) {
        const ZJ = {};
        for (let cJ = this.long(); 0 !== cJ; cJ = this.long()) {
          cJ = this.block(cJ);
          for (let eJ = 0; eJ < cJ; eJ++) {
            ZJ[this.str()] = JJ(this)
          }
        }
        return ZJ
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(JJ) {
        let ZJ = JJ;
        if (ZJ < 0 && (ZJ = -ZJ, this.long()), ZJ > this.buf.length - this.at) throw new RangeError(`avro: block of ${ZJ} items in ${this.buf.length-this.at} bytes`);
        return ZJ
      }
      floats() {
        return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
      }
      size() {
        const JJ = this.long();
        if (JJ < 0) throw new RangeError(`avro: length ${JJ}`);
        return JJ
      }
      u8() {
        const JJ = this.buf[this.at];
        if (void 0 === JJ) throw new RangeError("avro: truncated");
        return this.at++, JJ
      }
      take(JJ) {
        const ZJ = this.at;
        if (JJ > this.buf.length - ZJ) throw new RangeError("avro: truncated");
        return this.at = ZJ + JJ, ZJ
      }
    }

    function WJ(JJ, ZJ) {
      const cJ = new nJ(ZJ),
        sJ = (0, eJ.mb)(JJ, cJ);
      return cJ.end(), sJ
    }
  },
  42596: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      A: () => SJ,
      E: () => FJ,
      G: () => WJ,
      I: () => aJ,
      K: () => sJ,
      L: () => PJ,
      M: () => RJ,
      N: () => EJ,
      R: () => bJ,
      U: () => LJ,
      X: () => iJ,
      _: () => hJ,
      ab: () => HJ,
      e: () => wJ,
      eb: () => CJ,
      g: () => gJ,
      hb: () => jJ,
      k: () => pJ,
      kb: () => tJ,
      lb: () => xJ,
      mb: () => vJ,
      n: () => qJ,
      q: () => AJ,
      r: () => eJ,
      v: () => nJ,
      z: () => IJ
    });
    const eJ = 2,
      sJ = 12,
      nJ = 27,
      WJ = 40,
      PJ = 52,
      xJ = 59,
      FJ = 63,
      iJ = 83,
      hJ = 84,
      SJ = 89,
      RJ = 91,
      CJ = 93,
      tJ = 94,
      gJ = 95,
      pJ = 97,
      qJ = 101,
      jJ = 102,
      IJ = 73,
      wJ = 16,
      LJ = 86,
      AJ = 60,
      bJ = 17,
      EJ = 56,
      HJ = 100,
      aJ = 81;

    function vJ(JJ, ZJ) {
      switch (JJ) {
        case eJ:
          return function(JJ) {
            return {
              PW: fJ(JJ),
              xW: JJ.float(),
              FW: JJ.long()
            }
          }(ZJ);
        case sJ:
          return function(JJ) {
            return {
              jn: kJ(JJ),
              wn: kJ(JJ)
            }
          }(ZJ);
        case nJ:
          return function(JJ) {
            return {
              HZ: JJ.bool(),
              aZ: kJ(JJ)
            }
          }(ZJ);
        case WJ:
          return ZJ.str();
        case PJ:
          return function(JJ) {
            return {
              id: JJ.long(),
              zn: WZ(JJ)
            }
          }(ZJ);
        case xJ:
          return function(JJ) {
            return {
              AZ: kJ(JJ),
              bZ: xZ(JJ)
            }
          }(ZJ);
        case FJ:
          return ZJ.str();
        case iJ:
        case hJ:
          return ZJ.long();
        case SJ:
          return function(JJ) {
            return {
              En: JJ.long(),
              Hn: JJ.bool(),
              vn: JJ.float()
            }
          }(ZJ);
        case RJ:
          return ZJ.long();
        case CJ:
          return function(JJ) {
            return {
              vZ: JJ.bool(),
              zZ: hZ(JJ)
            }
          }(ZJ);
        case tJ:
          return function(JJ) {
            return {
              id: JJ.str(),
              position: iZ(JJ),
              lZ: SZ(JJ),
              style: KJ(JJ),
              BZ: JJ.bool()
            }
          }(ZJ);
        case gJ:
          return function(JJ) {
            return {
              id: kJ(JJ)
            }
          }(ZJ);
        case pJ:
          return function(JJ) {
            return {
              vc: JJ.long(),
              zc: JJ.str(),
              Qc: sZ(JJ),
              Vc: sZ(JJ),
              Gc: kJ(JJ),
              kc: kJ(JJ),
              dc: kJ(JJ),
              Mc: kJ(JJ),
              Yc: kJ(JJ),
              uc: sZ(JJ),
              Oc: sZ(JJ),
              Kc: kJ(JJ),
              lc: kJ(JJ),
              Nc: kJ(JJ)
            }
          }(ZJ);
        case qJ:
          return ZJ.str();
        case jJ:
          return ZJ.long();
        case IJ:
          return function(JJ) {
            return {
              Hs: JJ.long(),
              vs: JJ.str(),
              zs: JJ.float()
            }
          }(ZJ);
        case wJ:
          return function(JJ) {
            return {
              rs: JJ.bool(),
              Xs: kJ(JJ),
              Us: JJ.str(),
              Ts: CZ(JJ),
              os: CZ(JJ),
              Jn: JJ.bool(),
              Zn: JJ.long(),
              cn: tZ(JJ)
            }
          }(ZJ);
        case LJ:
          return function(JJ) {
            return {
              ZZ: kJ(JJ)
            }
          }(ZJ);
        case AJ:
          return function(JJ) {
            return {
              RW: JJ.str(),
              tW: JJ.str(),
              gW: gZ(JJ),
              pW: JJ.str(),
              qW: TJ(JJ),
              jW: JJ.float()
            }
          }(ZJ);
        case bJ:
          return function(JJ) {
            return {
              RW: JJ.str(),
              tW: JJ.str(),
              gW: gZ(JJ)
            }
          }(ZJ);
        case EJ:
          return function(JJ) {
            return JJ.Ah(pZ)
          }(ZJ);
        case HJ:
          return function(JJ) {
            return {
              Qs: jZ(JJ),
              Ms: yJ(JJ)
            }
          }(ZJ);
        case aJ:
          return function(JJ) {
            return {
              ee: JJ.bool(),
              se: kJ(JJ),
              ne: wZ(JJ),
              xe: YZ(JJ)
            }
          }(ZJ);
        default:
          throw new Error(`no reader for to-client message ${JJ}`)
      }
    }

    function zJ(JJ) {
      return {
        entityName: JJ.str()
      }
    }

    function QJ(JJ) {
      const ZJ = JJ.index(4);
      return 0 === ZJ ? JJ.str() : 1 === ZJ ? JJ.long() : 2 === ZJ ? JJ.bool() : zJ(JJ)
    }

    function VJ(JJ) {
      return 0 === JJ.index(2) ? null : function(JJ) {
        return JJ.map(QJ)
      }(JJ)
    }

    function GJ(JJ) {
      return {
        translationKey: JJ.str(),
        params: VJ(JJ)
      }
    }

    function kJ(JJ) {
      return 0 === JJ.index(2) ? null : JJ.str()
    }

    function dJ(JJ) {
      return 0 === JJ.index(2) ? null : function(JJ) {
        return {
          color: kJ(JJ),
          colour: kJ(JJ),
          fontSize: kJ(JJ)
        }
      }(JJ)
    }

    function MJ(JJ) {
      return {
        icon: JJ.str(),
        style: dJ(JJ)
      }
    }

    function YJ(JJ) {
      const ZJ = JJ.index(3);
      return 0 === ZJ ? {
        string: JJ.str()
      } : 1 === ZJ ? {
        styledEntityName: zJ(JJ)
      } : {
        styledTranslatedText: GJ(JJ)
      }
    }

    function uJ(JJ) {
      const ZJ = JJ.index(3);
      return 0 === ZJ ? null : 1 === ZJ ? JJ.str() : JJ.long()
    }

    function OJ(JJ) {
      return 0 === JJ.index(2) ? null : JJ.float()
    }

    function KJ(JJ) {
      return 0 === JJ.index(2) ? null : function(JJ) {
        return {
          color: kJ(JJ),
          colour: kJ(JJ),
          fontWeight: uJ(JJ),
          fontStyle: kJ(JJ),
          fontSize: kJ(JJ),
          opacity: OJ(JJ)
        }
      }(JJ)
    }

    function lJ(JJ) {
      return {
        str: YJ(JJ),
        style: KJ(JJ),
        clickableUrl: kJ(JJ)
      }
    }

    function NJ(JJ) {
      return JJ.str()
    }

    function yJ(JJ) {
      return JJ.Ah(NJ)
    }

    function DJ(JJ) {
      return 0 === JJ.index(2) ? null : yJ(JJ)
    }

    function BJ(JJ) {
      return {
        type: JJ.str(),
        progress: JJ.float(),
        width: kJ(JJ),
        height: kJ(JJ),
        colours: DJ(JJ),
        backgroundColour: kJ(JJ)
      }
    }

    function rJ(JJ) {
      return {
        type: JJ.str(),
        action: JJ.str(),
        style: KJ(JJ)
      }
    }

    function mJ(JJ) {
      const ZJ = JJ.index(7);
      return 0 === ZJ ? {
        string: JJ.str()
      } : 1 === ZJ ? {
        entityName: zJ(JJ)
      } : 2 === ZJ ? {
        translatedText: GJ(JJ)
      } : 3 === ZJ ? {
        styledIcon: MJ(JJ)
      } : 4 === ZJ ? {
        NZ: lJ(JJ)
      } : 5 === ZJ ? {
        styledProgressBar: BJ(JJ)
      } : {
        styledKeyBinding: rJ(JJ)
      }
    }

    function fJ(JJ) {
      return JJ.Ah(mJ)
    }
    const XJ = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function UJ(JJ) {
      return XJ[JJ.index(5)]
    }

    function TJ(JJ) {
      return 0 === JJ.index(2) ? null : JJ.double()
    }

    function oJ(JJ) {
      return 0 === JJ.index(2) ? null : function(JJ) {
        return {
          kn: TJ(JJ),
          dn: JJ.double(),
          Mn: JJ.double(),
          Yn: JJ.bool(),
          description: fJ(JJ),
          un: JJ.str(),
          scale: TJ(JJ),
          rotation: TJ(JJ)
        }
      }(JJ)
    }

    function JZ(JJ) {
      return 0 === JJ.index(2) ? null : JJ.bool()
    }

    function ZZ(JJ) {
      return 0 === JJ.index(2) ? null : function(JJ) {
        return {
          Nn: JJ.double(),
          icon: JJ.str(),
          label: fJ(JJ),
          yn: JJ.bool(),
          scale: TJ(JJ),
          rotation: TJ(JJ),
          Dn: JZ(JJ)
        }
      }(JJ)
    }

    function cZ(JJ) {
      return 0 === JJ.index(2) ? null : function(JJ) {
        return {
          kn: TJ(JJ),
          rn: JJ.double(),
          mn: JJ.double(),
          fn: JJ.double(),
          gravity: JJ.double(),
          Xn: JJ.double(),
          Un: JJ.double(),
          Tn: JJ.double(),
          Yn: JJ.bool(),
          description: fJ(JJ),
          icon: kJ(JJ)
        }
      }(JJ)
    }

    function eZ(JJ) {
      return 0 === JJ.index(2) ? null : function(JJ) {
        return {
          speed: JJ.double(),
          ZW: JJ.double(),
          label: fJ(JJ),
          icon: kJ(JJ),
          scale: TJ(JJ),
          rotation: TJ(JJ)
        }
      }(JJ)
    }

    function sZ(JJ) {
      return 0 === JJ.index(2) ? null : JJ.long()
    }

    function nZ(JJ) {
      return 0 === JJ.index(2) ? null : function(JJ) {
        return {
          eW: JJ.long(),
          sW: JJ.double(),
          nW: JJ.double(),
          WW: sZ(JJ),
          label: fJ(JJ),
          icon: kJ(JJ)
        }
      }(JJ)
    }

    function WZ(JJ) {
      return {
        type: UJ(JJ),
        progressBar: oJ(JJ),
        timedClick: ZZ(JJ),
        gravityBar: cZ(JJ),
        precisionBar: eZ(JJ),
        rhythmClick: nZ(JJ)
      }
    }
    const PZ = ["playerGone", "rateLimited"];

    function xZ(JJ) {
      return 0 === JJ.index(2) ? null : function(JJ) {
        return PZ[JJ.index(2)]
      }(JJ)
    }

    function FZ(JJ) {
      return JJ.float()
    }

    function iZ(JJ) {
      return JJ.Ah(FZ)
    }

    function hZ(JJ) {
      return 0 === JJ.index(2) ? null : iZ(JJ)
    }

    function SZ(JJ) {
      return 0 === JJ.index(2) ? null : fJ(JJ)
    }

    function RZ(JJ) {
      return JJ.long()
    }

    function CZ(JJ) {
      return 0 === JJ.index(2) ? null : function(JJ) {
        return JJ.Ah(RZ)
      }(JJ)
    }

    function tZ(JJ) {
      return 0 === JJ.index(2) ? null : function(JJ) {
        return {
          TZ: JJ.str(),
          Wc: JJ.long()
        }
      }(JJ)
    }

    function gZ(JJ) {
      const ZJ = JJ.index(3);
      return 0 === ZJ ? null : 1 === ZJ ? JJ.str() : GJ(JJ)
    }

    function pZ(JJ) {
      return {
        Ps: JJ.str(),
        xs: JJ.str(),
        Fs: JJ.str()
      }
    }

    function qZ(JJ) {
      return {
        Vs: JJ.str(),
        Gs: kJ(JJ),
        ks: kJ(JJ),
        ds: yJ(JJ)
      }
    }

    function jZ(JJ) {
      return JJ.Ah(qZ)
    }

    function IZ(JJ) {
      return {
        Pe: JJ.str(),
        x: JJ.long(),
        y: JJ.long(),
        z: JJ.long()
      }
    }

    function wZ(JJ) {
      return JJ.Ah(IZ)
    }

    function LZ(JJ) {
      return 0 === JJ.index(2) ? null : function(JJ) {
        return {
          Ve: JJ.float(),
          Ge: JJ.long(),
          ke: JJ.long()
        }
      }(JJ)
    }

    function AZ(JJ) {
      return {
        blockName: JJ.str(),
        Ie: JJ.bool(),
        Le: JJ.bool(),
        Ae: JJ.bool(),
        Ee: JJ.float(),
        He: JJ.float(),
        ae: JJ.long(),
        ze: LZ(JJ)
      }
    }

    function bZ(JJ) {
      return 0 === JJ.index(2) ? null : function(JJ) {
        return JJ.Ah(AZ)
      }(JJ)
    }

    function EZ(JJ) {
      return {
        pe: JJ.str(),
        qe: bZ(JJ)
      }
    }

    function HZ(JJ) {
      return {
        blockName: JJ.str(),
        frequency: JJ.float()
      }
    }

    function aZ(JJ) {
      return JJ.Ah(HZ)
    }

    function vZ(JJ) {
      return {
        Ye: JJ.str(),
        ue: JJ.str(),
        frequency: JJ.float(),
        Oe: aZ(JJ)
      }
    }

    function zZ(JJ) {
      return JJ.Ah(vZ)
    }

    function QZ(JJ) {
      return {
        blockName: JJ.str(),
        radius: JJ.long(),
        De: JJ.long(),
        he: JJ.long(),
        Se: JJ.long(),
        Be: JJ.float()
      }
    }

    function VZ(JJ) {
      return JJ.Ah(QZ)
    }

    function GZ(JJ) {
      return {
        he: JJ.long(),
        Se: JJ.long(),
        Re: JJ.long(),
        Ce: JJ.bool(),
        te: EZ(JJ),
        de: zZ(JJ),
        Ne: VZ(JJ)
      }
    }

    function kZ(JJ) {
      return JJ.Ah(GZ)
    }

    function dZ(JJ) {
      return 0 === JJ.index(2) ? null : function(JJ) {
        return {
          name: JJ.str(),
          Te: kJ(JJ)
        }
      }(JJ)
    }

    function MZ(JJ) {
      return 0 === JJ.index(2) ? null : function(JJ) {
        return {
          terrain: dZ(JJ),
          oe: VZ(JJ)
        }
      }(JJ)
    }

    function YZ(JJ) {
      return 0 === JJ.index(2) ? null : function(JJ) {
        return {
          layers: kZ(JJ),
          fe: MZ(JJ)
        }
      }(JJ)
    }
  },
  42579: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      D: () => zJ,
      G: () => IJ,
      H: () => wJ,
      J: () => gJ,
      L: () => HJ,
      N: () => VJ,
      O: () => CJ,
      Q: () => kJ,
      S: () => qJ,
      U: () => pJ,
      V: () => jJ,
      X: () => LJ,
      b: () => sJ,
      e: () => GJ,
      f: () => QJ,
      i: () => RJ,
      k: () => tJ,
      m: () => vJ,
      n: () => bJ,
      r: () => aJ,
      v: () => EJ,
      z: () => AJ
    });
    var eJ = cJ(3002);
    const sJ = {
      Chat: 49,
      UiRequestResponded: 91,
      CodeCollab: 89,
      SetCustomLobbyBlock: 60,
      UpdateBook: 56,
      UpdateBoard: 33,
      UpdateMyCosmetic: 45,
      PlayEmote: 90,
      ReqDiscordReportKey: 9,
      UserReport: 11,
      LobbyReport: 12,
      CustomGameReport: 13,
      IgnoreUser: 34,
      ShopMenuChanged: 26,
      GeneralCookieSet: 72,
      CompleteTask: 69,
      OpenIronChest: 80,
      ChangeIronChestPasskey: 81,
      StopSleeping: 78,
      AnalyticsUpdate: 3,
      UiRequestResp: 15,
      QteResponse: 16,
      ItemBought: 25,
      LeaderboardRequest: 40,
      UpdateNameTag: 53,
      LobbyManage: 96
    };

    function nJ(JJ, ZJ) {
      return !ArrayBuffer.isView(JJ) || JJ instanceof DataView ? Array.isArray(JJ) ? JJ.map((JJ => ZJ(JJ))) : JJ : Array.from(JJ, (JJ => ZJ(JJ)))
    }

    function WJ(JJ) {
      if ("string" !== typeof JJ) return JJ;
      for (let ZJ = 0; ZJ < JJ.length; ZJ++) {
        const cJ = JJ.charCodeAt(ZJ);
        if (cJ >= 55296 && cJ <= 57343) return xJ.decode(PJ.encode(JJ))
      }
      return JJ
    }
    const PJ = new TextEncoder,
      xJ = new TextDecoder;

    function FJ(JJ) {
      return JJ
    }
    let iJ;

    function hJ(JJ) {
      return null === JJ || "object" !== typeof JJ ? JJ : [WJ(JJ.policy), WJ(JJ.wP)]
    }

    function SJ(JJ) {
      return null === JJ || "object" !== typeof JJ ? JJ : [nJ(JJ.Ts, FJ), nJ(JJ.Cx, FJ)]
    }

    function RJ(JJ) {
      return null === (ZJ = JJ) || "object" !== typeof ZJ ? ZJ : [WJ(ZJ.HW), WJ(ZJ.aW)];
      var ZJ
    }

    function CJ(JJ) {
      return null === (ZJ = JJ) || "object" !== typeof ZJ ? ZJ : [ZJ.id, ZJ.Ei];
      var ZJ
    }

    function tJ(JJ) {
      return null === (ZJ = JJ) || "object" !== typeof ZJ ? ZJ : [ZJ.vc, WJ(ZJ.zc), ZJ.Qc, WJ(ZJ.kc), ZJ.uc, ZJ.Oc, ZJ.AW, WJ(ZJ.bW), WJ(ZJ.EW)];
      var ZJ
    }

    function gJ(JJ) {
      return null === (ZJ = JJ) || "object" !== typeof ZJ ? ZJ : [nJ(ZJ.jP, FJ), ZJ.IP];
      var ZJ
    }

    function pJ(JJ) {
      return null === (ZJ = JJ) || "object" !== typeof ZJ ? ZJ : [nJ(ZJ.di, (JJ => WJ(JJ))), WJ(ZJ.Mi), ZJ.Yi];
      var ZJ
    }

    function qJ(JJ) {
      return null === (ZJ = JJ) || "object" !== typeof ZJ ? ZJ : [nJ(ZJ.jx, FJ), WJ(ZJ.Ix), WJ(ZJ.wx), ZJ.Lx];
      var ZJ
    }

    function jJ(JJ) {
      return null === (ZJ = JJ) || "object" !== typeof ZJ ? ZJ : [WJ(ZJ.xs), WJ(ZJ.Fs)];
      var ZJ
    }

    function IJ(JJ) {
      return null === (ZJ = JJ) || "object" !== typeof ZJ ? ZJ : [WJ(ZJ.LP)];
      var ZJ
    }

    function wJ(JJ) {
      return WJ(JJ)
    }

    function LJ(JJ) {
      return null === (ZJ = JJ) || "object" !== typeof ZJ ? ZJ : [WJ(ZJ.oi), WJ(ZJ.Jh), WJ(ZJ.policy), WJ(ZJ.wP), nJ(ZJ.Zh, (JJ => WJ(JJ)))];
      var ZJ
    }

    function AJ(JJ) {
      return hJ(JJ)
    }

    function bJ(JJ) {
      return hJ(JJ)
    }

    function EJ(JJ) {
      return null === (ZJ = JJ) || "object" !== typeof ZJ ? ZJ : [WJ(ZJ.Li)];
      var ZJ
    }

    function HJ(JJ) {
      return JJ
    }

    function aJ(JJ) {
      return null === (ZJ = JJ) || "object" !== typeof ZJ ? ZJ : [WJ(ZJ.Gi), WJ(ZJ.ki)];
      var ZJ
    }

    function vJ(JJ) {
      return WJ(JJ)
    }

    function zJ(JJ) {
      return SJ(JJ)
    }

    function QJ(JJ) {
      return SJ(JJ)
    }

    function VJ(JJ) {
      return null === (ZJ = JJ) || "object" !== typeof ZJ ? ZJ : [WJ(ZJ.Ci)];
      var ZJ
    }

    function GJ(JJ) {
      return (iJ ??= (0, eJ.d)().map((JJ => JJ.name)), iJ).map((ZJ => {
        return "string" === typeof(cJ = JJ[ZJ]) ? WJ(cJ) : nJ(cJ, FJ);
        var cJ
      }))
    }

    function kJ(JJ) {
      return null === (ZJ = JJ) || "object" !== typeof ZJ ? ZJ : [ZJ.GW, ZJ.kW, ZJ.dW];
      var ZJ
    }
  },
  5932: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => sJ,
      h: () => nJ
    });
    var eJ = cJ(5875);
    const sJ = "Air",
      nJ = Object.freeze(new eJ.f(sJ, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  40875: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => nJ,
      h: () => PJ
    });
    var eJ = cJ(378),
      sJ = cJ(5261);
    const nJ = new Set(sJ.p),
      WJ = new Map;

    function PJ(JJ, ZJ) {
      let cJ = WJ.get(ZJ);
      void 0 === cJ && (cJ = new Map, WJ.set(ZJ, cJ));
      let sJ = cJ.get(JJ);
      return void 0 === sJ && (sJ = `${JJ}${(0,eJ.D)(ZJ)}`, cJ.set(JJ, sJ)), sJ
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);