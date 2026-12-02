export const id = 222;
export const ids = [222];
export const modules = {
  43928: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => gV,
      f: () => SV,
      j: () => IV
    });
    var tV = PV(43931),
      pV = PV(6229),
      fV = PV(43940);

    function IV(VV) {
      return VV.payloadKind === pV.yc.Msgpack ? (0, tV.e)(VV.payload) : void 0
    }

    function SV(VV, XV) {
      if (XV.payloadKind === pV.yc.Bytes || XV.payloadKind === pV.yc.MsgpackBin) return (0, fV.b)(VV, XV.payload)
    }

    function gV(VV) {
      return null !== VV && "object" === typeof VV
    }
  },
  43942: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => cV,
      g: () => bV,
      h: () => kV,
      k: () => ZV,
      l: () => wV
    });
    var tV = PV(6229),
      pV = PV(39019);
    const fV = new Map,
      IV = new Set,
      SV = new Set;
    let gV = 0,
      jV = 0;

    function ZV(VV, XV) {
      let PV = fV.get(VV);
      return PV || (PV = new Set, fV.set(VV, PV)), PV.add(XV), () => {
        PV.delete(XV)
      }
    }

    function cV() {
      return 0 !== gV
    }

    function bV(VV) {
      return IV.add(VV), () => {
        IV.delete(VV)
      }
    }

    function kV(VV) {
      return SV.add(VV), () => {
        SV.delete(VV)
      }
    }
    const LV = "A raw message listener threw";

    function TV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : IV;
      for (const tV of XV) try {
        tV()
      } catch (PV) {
        VV ? (0, pV.m)(PV, LV) : console.error(LV, PV)
      }
    }
    const wV = {
      fire: function(VV) {
        if ("connection" === VV.type) {
          const XV = VV.phase === tV.H.Activated && VV.conn !== gV && VV.conn > jV,
            PV = (VV.phase === tV.H.Left || VV.phase === tV.H.Closed) && VV.conn === gV;
          return void(XV || PV ? (gV = XV ? VV.conn : 0, TV(!0)) : VV.phase === tV.H.Resumed && 0 !== gV && VV.conn > jV && (gV = VV.conn, TV(!0, SV)))
        }
        const XV = fV.get(VV.WI);
        if (XV && VV.conn === gV && 0 !== gV)
          for (const tV of XV) try {
            tV(VV)
          } catch (PV) {
            (0, pV.m)(PV, LV)
          }
      },
      close: function(VV) {
        jV = Math.max(jV, VV, gV), 0 !== gV && (gV = 0, TV(!1))
      }
    }
  },
  43918: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => jV,
      h: () => gV,
      k: () => SV
    });
    var tV = PV(1427),
      pV = PV(43896);
    const fV = new TextDecoder,
      IV = new TextEncoder;

    function SV(VV, XV) {
      const PV = VV.queries.entityName(XV);
      if (PV === pV.Ic) return;
      const IV = VV.memoryData(VV.scratch(), 4 + PV, 4, "entity_name's answer");
      if (!IV) return;
      const SV = IV.getUint32(0, !0),
        gV = fV.decode(new Uint8Array(IV.buffer, IV.byteOffset + 4, PV));
      return (0, tV.c)(gV, !1, SV === pV.Ud ? null : SV)
    }

    function gV(VV, XV, PV) {
      const tV = IV.encode(PV);
      if (tV.length > pV.Eb) return !1;
      const fV = VV.memoryView(Uint8Array, VV.scratch(), tV.length, "has_effect's name");
      return !!fV && (fV.set(tV), 1 === VV.queries.hasEffect(XV, tV.length))
    }

    function jV(VV, XV, PV, tV) {
      const IV = VV.queries.blockData(XV, PV, tV);
      if (IV === pV.Ic) return;
      const SV = VV.memoryView(Uint8Array, VV.scratch(), IV, "block_data's answer");
      return SV ? JSON.parse(fV.decode(SV)) : void 0
    }
  },
  43931: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => pV,
      f: () => ZV
    });
    const tV = new TextDecoder;

    function pV(VV) {
      const XV = new fV(VV),
        PV = XV.value();
      if (XV.at !== VV.length) throw new Error(`msgpack: ${VV.length-XV.at} bytes after the value`);
      return PV
    }
    class fV {
      constructor(VV) {
        this.bytes = VV, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(VV.buffer, VV.byteOffset, VV.byteLength)
      }
      value() {
        const VV = this.u8();
        if (VV <= 127) return VV;
        if (VV >= 224) return VV - 256;
        if (VV >= 128 && VV <= 143) return this.map(15 & VV);
        if (VV >= 144 && VV <= 159) return this.array(15 & VV);
        if (VV >= 160 && VV <= 191) return this.str(31 & VV);
        switch (VV) {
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
            throw new Error(`msgpack: unknown byte 0x${VV.toString(16)} at ${this.at-1}`)
        }
      }
      take(VV) {
        const XV = this.at;
        if (XV + VV > this.bytes.length) throw new Error(`msgpack: ${VV} bytes past the end at ${XV}`);
        return this.at = XV + VV, XV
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
      int64(VV) {
        const XV = this.take(8);
        return VV ? this.view.getBigInt64(XV, !1) : this.view.getBigUint64(XV, !1)
      }
      str(VV) {
        const XV = this.take(VV),
          PV = this.bytes;
        if (VV < 16) {
          let pV = "";
          for (let fV = XV; fV < XV + VV; fV++) {
            const IV = PV[fV];
            if (IV >= 128) return tV.decode(PV.subarray(XV, XV + VV));
            pV += String.fromCharCode(IV)
          }
          return pV
        }
        return tV.decode(PV.subarray(XV, XV + VV))
      }
      bin(VV) {
        const XV = this.take(VV);
        return this.bytes.subarray(XV, XV + VV)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(VV) {
        this.enter();
        const XV = [];
        for (let PV = 0; PV < VV; PV++) XV.push(this.value());
        return this.depth--, XV
      }
      map(VV) {
        this.enter();
        const XV = {};
        for (let PV = 0; PV < VV; PV++) {
          const VV = this.value(),
            PV = this.value();
          XV["__proto__" === VV ? "__proto_" : String(VV)] = PV
        }
        return this.depth--, XV
      }
      ext(VV) {
        const XV = this.view.getInt8(this.take(1)),
          PV = this.take(VV);
        if (0 !== XV) {
          if (-1 === XV) {
            if (1 === VV) return new Date(NaN);
            if (4 === VV) return new Date(1e3 * this.view.getUint32(PV, !1));
            if (8 === VV) {
              const VV = this.view.getUint32(PV, !1),
                XV = VV >>> 2,
                tV = 4294967296 * (3 & VV) + this.view.getUint32(PV + 4, !1);
              return new Date(1e3 * tV + XV / 1e6)
            }
            if (12 === VV) {
              const VV = this.view.getUint32(PV, !1),
                XV = 4294967296 * this.view.getInt32(PV + 4, !1) + this.view.getUint32(PV + 8, !1);
              return new Date(1e3 * XV + VV / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${XV} of ${VV} bytes`)
        }
      }
    }
    const IV = new TextEncoder,
      SV = -(2n ** 63n),
      gV = 2n ** 63n - 1n,
      jV = 2n ** 64n - 1n;

    function ZV(VV) {
      const XV = new cV;
      return XV.value(VV, 0), XV.bytes()
    }
    class cV {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(VV, XV) {
        if (XV > 512) throw new Error("msgpack: nested too deep");
        switch (typeof VV) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(VV ? 195 : 194);
          case "number":
            return void this.number(VV);
          case "bigint":
            return void this.bigint(VV);
          case "string":
            return void this.string(VV);
          case "object":
            if (null === VV) this.u8(192);
            else if (VV instanceof Uint8Array) this.head(VV.length, 196, -1, 197, 198), this.room(VV.length), this.buf.set(VV, this.at), this.at += VV.length;
            else if (Array.isArray(VV)) {
              this.head(VV.length, 220, 144, 220, 221);
              for (const PV of VV) this.value(PV, XV + 1)
            } else {
              var PV, tV;
              if (Object.getPrototypeOf(VV) !== Object.prototype && null !== Object.getPrototypeOf(VV)) throw new Error(`msgpack: can't encode a ${null!==(PV=null===(tV=VV.constructor)||void 0===tV?void 0:tV.name)&&void 0!==PV?PV:"object"}`);
              {
                const PV = Object.keys(VV);
                this.head(PV.length, 222, 128, 222, 223);
                for (const tV of PV) this.string(tV), this.value(VV[tV], XV + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof VV)
        }
      }
      number(VV) {
        Number.isInteger(VV) && VV >= -2147483648 && VV <= 4294967295 ? VV >= 0 ? VV < 128 ? this.u8(VV) : VV < 256 ? (this.u8(204), this.u8(VV)) : VV < 65536 ? (this.u8(205), this.u16(VV)) : (this.u8(206), this.u32(VV)) : VV >= -32 ? this.u8(VV + 256) : VV >= -128 ? (this.u8(208), this.u8(VV + 256)) : VV >= -32768 ? (this.u8(209), this.u16(VV + 65536)) : (this.u8(210), this.u32(VV >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, VV, !1), this.at += 8)
      }
      bigint(VV) {
        const XV = VV >= SV && VV <= gV;
        if (!XV && (VV < 0n || VV > jV)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(XV ? 211 : 207), this.room(8), XV ? this.view.setBigInt64(this.at, VV, !1) : this.view.setBigUint64(this.at, VV, !1), this.at += 8
      }
      string(VV) {
        const XV = IV.encode(VV);
        this.head(XV.length, 217, 160, 218, 219), this.room(XV.length), this.buf.set(XV, this.at), this.at += XV.length
      }
      head(VV, XV, PV, tV, pV) {
        PV >= 0 && VV < (160 === PV ? 32 : 16) ? this.u8(PV | VV) : XV !== tV && VV < 256 ? (this.u8(XV), this.u8(VV)) : VV < 65536 ? (this.u8(tV), this.u16(VV)) : (this.u8(pV), this.u32(VV))
      }
      room(VV) {
        if (this.at + VV <= this.buf.length) return;
        let XV = 2 * this.buf.length;
        for (; XV < this.at + VV;) XV *= 2;
        const PV = new Uint8Array(XV);
        PV.set(this.buf.subarray(0, this.at)), this.buf = PV, this.view = new DataView(PV.buffer)
      }
      u8(VV) {
        this.room(1), this.buf[this.at++] = VV
      }
      u16(VV) {
        this.room(2), this.view.setUint16(this.at, VV, !1), this.at += 2
      }
      u32(VV) {
        this.room(4), this.view.setUint32(this.at, VV, !1), this.at += 4
      }
    }
  },
  43940: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => IV
    });
    var tV = PV(43923);
    const pV = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class fV {
      constructor(VV) {
        this.buf = VV, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let VV = this.u8(),
          XV = 127 & VV,
          PV = 128;
        for (; 128 & VV;) {
          if (PV > 2 ** 63) throw new RangeError("avro: varint too long");
          VV = this.u8(), XV += (127 & VV) * PV, PV *= 128
        }
        return XV % 2 === 1 ? -(XV + 1) / 2 : XV / 2
      }
      float() {
        const VV = this.take(4);
        return this.floats().getFloat32(VV, !0)
      }
      double() {
        const VV = this.take(8);
        return this.floats().getFloat64(VV, !0)
      }
      str() {
        const VV = this.size(),
          XV = this.take(VV),
          PV = XV + VV;
        if (VV <= 32) {
          let VV = "";
          for (let tV = XV; tV < PV; tV++) {
            const fV = this.buf[tV];
            if (fV >= 128) return pV.decode(this.buf.subarray(XV, PV));
            VV += String.fromCharCode(fV)
          }
          return VV
        }
        return pV.decode(this.buf.subarray(XV, PV))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(VV) {
        const XV = this.take(VV);
        return this.buf.slice(XV, XV + VV)
      }
      index(VV) {
        const XV = this.long();
        if (!(XV >= 0 && XV < VV)) throw new RangeError(`avro: index ${XV} of ${VV}`);
        return XV
      }
      Ic(VV) {
        const XV = [];
        for (let PV = this.long(); 0 !== PV; PV = this.long()) {
          PV = this.block(PV);
          for (let tV = 0; tV < PV; tV++) XV.push(VV(this))
        }
        return XV
      }
      map(VV) {
        const XV = {};
        for (let PV = this.long(); 0 !== PV; PV = this.long()) {
          PV = this.block(PV);
          for (let tV = 0; tV < PV; tV++) {
            XV[this.str()] = VV(this)
          }
        }
        return XV
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(VV) {
        let XV = VV;
        if (XV < 0 && (XV = -XV, this.long()), XV > this.buf.length - this.at) throw new RangeError(`avro: block of ${XV} items in ${this.buf.length-this.at} bytes`);
        return XV
      }
      floats() {
        return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
      }
      size() {
        const VV = this.long();
        if (VV < 0) throw new RangeError(`avro: length ${VV}`);
        return VV
      }
      u8() {
        const VV = this.buf[this.at];
        if (void 0 === VV) throw new RangeError("avro: truncated");
        return this.at++, VV
      }
      take(VV) {
        const XV = this.at;
        if (VV > this.buf.length - XV) throw new RangeError("avro: truncated");
        return this.at = XV + VV, XV
      }
    }

    function IV(VV, XV) {
      const PV = new fV(XV),
        pV = (0, tV.hb)(VV, PV);
      return PV.end(), pV
    }
  },
  43923: (VV, XV, PV) => {
    PV.d(XV, {
      B: () => kV,
      F: () => OV,
      H: () => EV,
      J: () => CV,
      N: () => ZV,
      R: () => cV,
      U: () => FV,
      Y: () => LV,
      ab: () => sV,
      c: () => UV,
      d: () => wV,
      db: () => TV,
      e: () => nV,
      f: () => eV,
      fb: () => gV,
      g: () => lV,
      hb: () => rV,
      i: () => tV,
      j: () => fV,
      k: () => YV,
      m: () => bV,
      o: () => jV,
      q: () => IV,
      r: () => KV,
      u: () => pV,
      x: () => SV
    });
    const tV = 2,
      pV = 12,
      fV = 27,
      IV = 40,
      SV = 52,
      gV = 59,
      jV = 63,
      ZV = 83,
      cV = 84,
      bV = 89,
      kV = 91,
      LV = 93,
      TV = 94,
      wV = 95,
      nV = 97,
      eV = 101,
      sV = 102,
      YV = 73,
      UV = 16,
      CV = 86,
      lV = 60,
      EV = 17,
      OV = 56,
      FV = 100,
      KV = 81;

    function rV(VV, XV) {
      switch (VV) {
        case tV:
          return function(VV) {
            return {
              qV: AV(VV),
              NV: VV.float(),
              RV: VV.long()
            }
          }(XV);
        case pV:
          return function(VV) {
            return {
              xX: zV(VV),
              HX: zV(VV)
            }
          }(XV);
        case fV:
          return function(VV) {
            return {
              zV: VV.bool(),
              uV: zV(VV)
            }
          }(XV);
        case IV:
          return XV.str();
        case SV:
          return function(VV) {
            return {
              id: VV.long(),
              bt: IX(VV)
            }
          }(XV);
        case gV:
          return function(VV) {
            return {
              Kf: zV(VV),
              rf: gX(VV)
            }
          }(XV);
        case jV:
          return XV.str();
        case ZV:
        case cV:
          return XV.long();
        case bV:
          return function(VV) {
            return {
              WP: VV.long(),
              dP: VV.bool(),
              aP: VV.float()
            }
          }(XV);
        case kV:
          return XV.long();
        case LV:
          return function(VV) {
            return {
              HV: VV.bool(),
              mV: cX(VV)
            }
          }(XV);
        case TV:
          return function(VV) {
            return {
              id: VV.str(),
              position: ZX(VV),
              Hp: bX(VV),
              style: oV(VV),
              Vf: VV.bool()
            }
          }(XV);
        case wV:
          return function(VV) {
            return {
              id: zV(VV)
            }
          }(XV);
        case nV:
          return function(VV) {
            return {
              Xf: VV.long(),
              Pf: VV.str(),
              tf: pX(VV),
              pf: pX(VV),
              ff: zV(VV),
              Sf: zV(VV),
              gf: zV(VV),
              jf: zV(VV),
              Zf: zV(VV),
              bf: pX(VV),
              kf: pX(VV),
              Lf: zV(VV),
              Tf: zV(VV),
              wf: zV(VV)
            }
          }(XV);
        case eV:
          return XV.str();
        case sV:
          return XV.long();
        case YV:
          return function(VV) {
            return {
              PX: VV.long(),
              tX: VV.str(),
              pX: VV.float()
            }
          }(XV);
        case UV:
          return function(VV) {
            return {
              Gt: VV.bool(),
              Jt: zV(VV),
              Nt: VV.str(),
              Rt: LX(VV),
              Mt: LX(VV),
              yt: VV.bool(),
              xt: VV.long(),
              Ht: TX(VV)
            }
          }(XV);
        case CV:
          return function(VV) {
            return {
              nf: zV(VV)
            }
          }(XV);
        case lV:
          return function(VV) {
            return {
              ZV: VV.str(),
              cV: VV.str(),
              bV: wX(VV),
              kV: VV.str(),
              LV: HV(VV),
              TV: VV.float()
            }
          }(XV);
        case EV:
          return function(VV) {
            return {
              ZV: VV.str(),
              cV: VV.str(),
              bV: wX(VV)
            }
          }(XV);
        case OV:
          return function(VV) {
            return VV.Ic(nX)
          }(XV);
        case FV:
          return function(VV) {
            return {
              eV: sX(VV),
              EV: GV(VV)
            }
          }(XV);
        case KV:
          return function(VV) {
            return {
              SX: VV.bool(),
              gX: zV(VV),
              jX: UX(VV),
              cX: DX(VV)
            }
          }(XV);
        default:
          throw new Error(`no reader for to-client message ${VV}`)
      }
    }

    function WV(VV) {
      return {
        entityName: VV.str()
      }
    }

    function dV(VV) {
      const XV = VV.index(4);
      return 0 === XV ? VV.str() : 1 === XV ? VV.long() : 2 === XV ? VV.bool() : WV(VV)
    }

    function aV(VV) {
      return 0 === VV.index(2) ? null : function(VV) {
        return VV.map(dV)
      }(VV)
    }

    function iV(VV) {
      return {
        translationKey: VV.str(),
        params: aV(VV)
      }
    }

    function zV(VV) {
      return 0 === VV.index(2) ? null : VV.str()
    }

    function uV(VV) {
      return 0 === VV.index(2) ? null : function(VV) {
        return {
          color: zV(VV),
          colour: zV(VV),
          fontSize: zV(VV)
        }
      }(VV)
    }

    function vV(VV) {
      return {
        icon: VV.str(),
        style: uV(VV)
      }
    }

    function DV(VV) {
      const XV = VV.index(3);
      return 0 === XV ? {
        string: VV.str()
      } : 1 === XV ? {
        styledEntityName: WV(VV)
      } : {
        styledTranslatedText: iV(VV)
      }
    }

    function BV(VV) {
      const XV = VV.index(3);
      return 0 === XV ? null : 1 === XV ? VV.str() : VV.long()
    }

    function QV(VV) {
      return 0 === VV.index(2) ? null : VV.float()
    }

    function oV(VV) {
      return 0 === VV.index(2) ? null : function(VV) {
        return {
          color: zV(VV),
          colour: zV(VV),
          fontWeight: BV(VV),
          fontStyle: zV(VV),
          fontSize: zV(VV),
          opacity: QV(VV)
        }
      }(VV)
    }

    function hV(VV) {
      return {
        str: DV(VV),
        style: oV(VV),
        clickableUrl: zV(VV)
      }
    }

    function qV(VV) {
      return VV.str()
    }

    function GV(VV) {
      return VV.Ic(qV)
    }

    function JV(VV) {
      return 0 === VV.index(2) ? null : GV(VV)
    }

    function NV(VV) {
      return {
        type: VV.str(),
        progress: VV.float(),
        width: zV(VV),
        height: zV(VV),
        colours: JV(VV),
        backgroundColour: zV(VV)
      }
    }

    function RV(VV) {
      return {
        type: VV.str(),
        action: VV.str(),
        style: oV(VV)
      }
    }

    function MV(VV) {
      const XV = VV.index(7);
      return 0 === XV ? {
        string: VV.str()
      } : 1 === XV ? {
        entityName: WV(VV)
      } : 2 === XV ? {
        translatedText: iV(VV)
      } : 3 === XV ? {
        styledIcon: vV(VV)
      } : 4 === XV ? {
        GV: hV(VV)
      } : 5 === XV ? {
        styledProgressBar: NV(VV)
      } : {
        styledKeyBinding: RV(VV)
      }
    }

    function AV(VV) {
      return VV.Ic(MV)
    }
    const yV = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function xV(VV) {
      return yV[VV.index(5)]
    }

    function HV(VV) {
      return 0 === VV.index(2) ? null : VV.double()
    }

    function mV(VV) {
      return 0 === VV.index(2) ? null : function(VV) {
        return {
          wt: HV(VV),
          nt: VV.double(),
          et: VV.double(),
          st: VV.bool(),
          description: AV(VV),
          Yt: VV.str(),
          scale: HV(VV),
          rotation: HV(VV)
        }
      }(VV)
    }

    function VX(VV) {
      return 0 === VV.index(2) ? null : VV.bool()
    }

    function XX(VV) {
      return 0 === VV.index(2) ? null : function(VV) {
        return {
          Ct: VV.double(),
          icon: VV.str(),
          label: AV(VV),
          lt: VV.bool(),
          scale: HV(VV),
          rotation: HV(VV),
          Et: VX(VV)
        }
      }(VV)
    }

    function PX(VV) {
      return 0 === VV.index(2) ? null : function(VV) {
        return {
          wt: HV(VV),
          Ft: VV.double(),
          Kt: VV.double(),
          rt: VV.double(),
          gravity: VV.double(),
          Wt: VV.double(),
          dt: VV.double(),
          zt: VV.double(),
          st: VV.bool(),
          description: AV(VV),
          icon: zV(VV)
        }
      }(VV)
    }

    function tX(VV) {
      return 0 === VV.index(2) ? null : function(VV) {
        return {
          speed: VV.double(),
          vt: VV.double(),
          label: AV(VV),
          icon: zV(VV),
          scale: HV(VV),
          rotation: HV(VV)
        }
      }(VV)
    }

    function pX(VV) {
      return 0 === VV.index(2) ? null : VV.long()
    }

    function fX(VV) {
      return 0 === VV.index(2) ? null : function(VV) {
        return {
          Bt: VV.long(),
          Qt: VV.double(),
          ot: VV.double(),
          ht: pX(VV),
          label: AV(VV),
          icon: zV(VV)
        }
      }(VV)
    }

    function IX(VV) {
      return {
        type: xV(VV),
        progressBar: mV(VV),
        timedClick: XX(VV),
        gravityBar: PX(VV),
        precisionBar: tX(VV),
        rhythmClick: fX(VV)
      }
    }
    const SX = ["playerGone", "rateLimited"];

    function gX(VV) {
      return 0 === VV.index(2) ? null : function(VV) {
        return SX[VV.index(2)]
      }(VV)
    }

    function jX(VV) {
      return VV.float()
    }

    function ZX(VV) {
      return VV.Ic(jX)
    }

    function cX(VV) {
      return 0 === VV.index(2) ? null : ZX(VV)
    }

    function bX(VV) {
      return 0 === VV.index(2) ? null : AV(VV)
    }

    function kX(VV) {
      return VV.long()
    }

    function LX(VV) {
      return 0 === VV.index(2) ? null : function(VV) {
        return VV.Ic(kX)
      }(VV)
    }

    function TX(VV) {
      return 0 === VV.index(2) ? null : function(VV) {
        return {
          XP: VV.str(),
          SP: VV.long()
        }
      }(VV)
    }

    function wX(VV) {
      const XV = VV.index(3);
      return 0 === XV ? null : 1 === XV ? VV.str() : iV(VV)
    }

    function nX(VV) {
      return {
        df: VV.str(),
        af: VV.str(),
        zf: VV.str()
      }
    }

    function eX(VV) {
      return {
        sV: VV.str(),
        YV: zV(VV),
        CV: zV(VV),
        lV: GV(VV)
      }
    }

    function sX(VV) {
      return VV.Ic(eX)
    }

    function YX(VV) {
      return {
        ZX: VV.str(),
        x: VV.long(),
        y: VV.long(),
        z: VV.long()
      }
    }

    function UX(VV) {
      return VV.Ic(YX)
    }

    function CX(VV) {
      return 0 === VV.index(2) ? null : function(VV) {
        return {
          aX: VV.float(),
          iX: VV.long(),
          zX: VV.long()
        }
      }(VV)
    }

    function lX(VV) {
      return {
        blockName: VV.str(),
        lX: VV.bool(),
        EX: VV.bool(),
        OX: VV.bool(),
        FX: VV.float(),
        KX: VV.float(),
        rX: VV.long(),
        WX: CX(VV)
      }
    }

    function EX(VV) {
      return 0 === VV.index(2) ? null : function(VV) {
        return VV.Ic(lX)
      }(VV)
    }

    function OX(VV) {
      return {
        YX: VV.str(),
        UX: EX(VV)
      }
    }

    function FX(VV) {
      return {
        blockName: VV.str(),
        frequency: VV.float()
      }
    }

    function KX(VV) {
      return VV.Ic(FX)
    }

    function rX(VV) {
      return {
        DX: VV.str(),
        BX: VV.str(),
        frequency: VV.float(),
        QX: KX(VV)
      }
    }

    function WX(VV) {
      return VV.Ic(rX)
    }

    function dX(VV) {
      return {
        blockName: VV.str(),
        radius: VV.long(),
        GX: VV.long(),
        LX: VV.long(),
        TX: VV.long(),
        JX: VV.float()
      }
    }

    function aX(VV) {
      return VV.Ic(dX)
    }

    function iX(VV) {
      return {
        LX: VV.long(),
        TX: VV.long(),
        wX: VV.long(),
        nX: VV.bool(),
        eX: OX(VV),
        uX: WX(VV),
        hX: aX(VV)
      }
    }

    function zX(VV) {
      return VV.Ic(iX)
    }

    function uX(VV) {
      return 0 === VV.index(2) ? null : function(VV) {
        return {
          name: VV.str(),
          AX: zV(VV)
        }
      }(VV)
    }

    function vX(VV) {
      return 0 === VV.index(2) ? null : function(VV) {
        return {
          terrain: uX(VV),
          yX: aX(VV)
        }
      }(VV)
    }

    function DX(VV) {
      return 0 === VV.index(2) ? null : function(VV) {
        return {
          layers: zX(VV),
          NX: vX(VV)
        }
      }(VV)
    }
  },
  43906: (VV, XV, PV) => {
    PV.d(XV, {
      C: () => uV,
      D: () => KV,
      H: () => OV,
      L: () => lV,
      N: () => WV,
      R: () => YV,
      S: () => UV,
      T: () => wV,
      V: () => FV,
      Y: () => aV,
      ab: () => LV,
      e: () => pV,
      eb: () => vV,
      f: () => zV,
      ib: () => eV,
      j: () => iV,
      m: () => dV,
      mb: () => nV,
      o: () => kV,
      ob: () => sV,
      pb: () => CV,
      s: () => TV,
      v: () => rV,
      z: () => EV
    });
    var tV = PV(3302);
    const pV = {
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
      AchievementRequest: 97,
      GameCodeMessage: 98,
      UiRequestResp: 15,
      QteResponse: 16,
      ItemBought: 25,
      LeaderboardRequest: 40,
      UpdateNameTag: 53,
      LobbyManage: 96
    };

    function fV(VV, XV) {
      return !ArrayBuffer.isView(VV) || VV instanceof DataView ? Array.isArray(VV) ? VV.map((VV => XV(VV))) : VV : Array.from(VV, (VV => XV(VV)))
    }

    function IV(VV) {
      if ("string" !== typeof VV) return VV;
      for (let XV = 0; XV < VV.length; XV++) {
        const PV = VV.charCodeAt(XV);
        if (PV >= 55296 && PV <= 57343) return gV.decode(SV.encode(VV))
      }
      return VV
    }
    const SV = new TextEncoder,
      gV = new TextDecoder;

    function jV(VV) {
      return VV
    }
    let ZV;

    function cV(VV) {
      return null === VV || "object" !== typeof VV ? VV : [IV(VV.policy), IV(VV.gg)]
    }

    function bV(VV) {
      return null === VV || "object" !== typeof VV ? VV : [fV(VV.Rt, jV), fV(VV.fS, jV)]
    }

    function kV(VV) {
      return null === (XV = VV) || "object" !== typeof XV ? XV : [IV(XV.WI), IV(XV.dI)];
      var XV
    }

    function LV(VV) {
      return null === (XV = VV) || "object" !== typeof XV ? XV : [XV.id, XV.BZ];
      var XV
    }

    function TV(VV) {
      return null === (XV = VV) || "object" !== typeof XV ? XV : [XV.Xf, IV(XV.Pf), XV.tf, IV(XV.Sf), XV.bf, XV.kf, XV.FZ, IV(XV.KZ), IV(XV.rZ)];
      var XV
    }

    function wV(VV) {
      return null === (XV = VV) || "object" !== typeof XV ? XV : [fV(XV.KS, jV), XV.rS];
      var XV
    }

    function nV(VV) {
      return null === (XV = VV) || "object" !== typeof XV ? XV : [fV(XV.xI, (VV => IV(VV))), IV(XV.HI), XV.mI];
      var XV
    }

    function eV(VV) {
      return null === (XV = VV) || "object" !== typeof XV ? XV : [fV(XV.aI, jV), IV(XV.iI), IV(XV.zI), XV.uI];
      var XV
    }

    function sV(VV) {
      return null === (XV = VV) || "object" !== typeof XV ? XV : [IV(XV.af), IV(XV.zf)];
      var XV
    }

    function YV(VV) {
      return null === (XV = VV) || "object" !== typeof XV ? XV : [IV(XV.og)];
      var XV
    }

    function UV(VV) {
      return IV(VV)
    }

    function CV(VV) {
      return null === (XV = VV) || "object" !== typeof XV ? XV : [IV(XV.uZ), IV(XV.vZ), IV(XV.policy), IV(XV.gg), fV(XV.DZ, (VV => IV(VV)))];
      var XV
    }

    function lV(VV) {
      return cV(VV)
    }

    function EV(VV) {
      return cV(VV)
    }

    function OV(VV) {
      return null === (XV = VV) || "object" !== typeof XV ? XV : [IV(XV.hZ)];
      var XV
    }

    function FV(VV) {
      return VV
    }

    function KV(VV) {
      return null === (XV = VV) || "object" !== typeof XV ? XV : [IV(XV.QZ), IV(XV.oZ)];
      var XV
    }

    function rV(VV) {
      return IV(VV)
    }

    function WV(VV) {
      return bV(VV)
    }

    function dV(VV) {
      return bV(VV)
    }

    function aV(VV) {
      return null === (XV = VV) || "object" !== typeof XV ? XV : [IV(XV.aZ)];
      var XV
    }

    function iV(VV) {
      return (ZV ??= (0, tV.f)().map((VV => VV.name)), ZV).map((XV => {
        return "string" === typeof(PV = VV[XV]) ? IV(PV) : fV(PV, jV);
        var PV
      }))
    }

    function zV(VV) {
      return IV(VV)
    }

    function uV(VV) {
      return null === (XV = VV) || "object" !== typeof XV ? XV : [IV(XV.QI), IV(XV.oI)];
      var XV
    }

    function vV(VV) {
      return null === (XV = VV) || "object" !== typeof XV ? XV : [XV.nI, XV.eI, XV.sI];
      var XV
    }
  },
  11134: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => pV,
      d: () => fV
    });
    var tV = PV(11101);
    const pV = "Air",
      fV = Object.freeze(new tV.h(pV, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  42199: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV,
      e: () => SV
    });
    var tV = PV(411),
      pV = PV(5768);
    const fV = new Set(pV.o),
      IV = new Map;

    function SV(VV, XV) {
      let PV = IV.get(XV);
      void 0 === PV && (PV = new Map, IV.set(XV, PV));
      let pV = PV.get(VV);
      return void 0 === pV && (pV = `${VV}${(0,tV.B)(XV)}`, PV.set(VV, pV)), pV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);