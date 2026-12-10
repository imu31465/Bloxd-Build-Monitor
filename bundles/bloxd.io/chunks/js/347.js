export const id = 347;
export const ids = [347];
export const modules = {
  45365: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => HN,
      e: () => KN,
      g: () => uN
    });
    var tN = eN(45371),
      ON = eN(7215),
      VN = eN(45378);

    function uN(NN) {
      return NN.payloadKind === ON.kc.Msgpack ? (0, tN.c)(NN.payload) : void 0
    }

    function KN(NN, nN) {
      if (nN.payloadKind === ON.kc.Bytes || nN.payloadKind === ON.kc.MsgpackBin) return (0, VN.b)(NN, nN.payload)
    }

    function HN(NN) {
      return null !== NN && "object" === typeof NN
    }
  },
  45381: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => rN,
      f: () => dN,
      h: () => LN,
      l: () => fN,
      p: () => TN
    });
    var tN = eN(7215),
      ON = eN(40038);
    const VN = new Map,
      uN = new Set,
      KN = new Set;
    let HN = 0,
      FN = 0;

    function fN(NN, nN) {
      let eN = VN.get(NN);
      return eN || (eN = new Set, VN.set(NN, eN)), eN.add(nN), () => {
        eN.delete(nN)
      }
    }

    function rN() {
      return 0 !== HN
    }

    function dN(NN) {
      return uN.add(NN), () => {
        uN.delete(NN)
      }
    }

    function LN(NN) {
      return KN.add(NN), () => {
        KN.delete(NN)
      }
    }
    const BN = "A raw message listener threw";

    function jN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uN;
      for (const tN of nN) try {
        tN()
      } catch (eN) {
        NN ? (0, ON.i)(eN, BN) : console.error(BN, eN)
      }
    }
    const TN = {
      fire: function(NN) {
        if ("connection" === NN.type) {
          const nN = NN.phase === tN.B.Activated && NN.conn !== HN && NN.conn > FN,
            eN = (NN.phase === tN.B.Left || NN.phase === tN.B.Closed) && NN.conn === HN;
          return void(nN || eN ? (HN = nN ? NN.conn : 0, jN(!0)) : NN.phase === tN.B.Resumed && 0 !== HN && NN.conn > FN && (HN = NN.conn, jN(!0, KN)))
        }
        const nN = VN.get(NN.tr);
        if (nN && NN.conn === HN && 0 !== HN)
          for (const tN of nN) try {
            tN(NN)
          } catch (eN) {
            (0, ON.i)(eN, BN)
          }
      },
      close: function(NN) {
        FN = Math.max(FN, NN, HN), 0 !== HN && (HN = 0, jN(!1))
      }
    }
  },
  45371: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => ON,
      e: () => fN
    });
    const tN = new TextDecoder;

    function ON(NN) {
      const nN = new VN(NN),
        eN = nN.value();
      if (nN.at !== NN.length) throw new Error(`msgpack: ${NN.length-nN.at} bytes after the value`);
      return eN
    }
    class VN {
      constructor(NN) {
        this.bytes = NN, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(NN.buffer, NN.byteOffset, NN.byteLength)
      }
      value() {
        const NN = this.u8();
        if (NN <= 127) return NN;
        if (NN >= 224) return NN - 256;
        if (NN >= 128 && NN <= 143) return this.map(15 & NN);
        if (NN >= 144 && NN <= 159) return this.array(15 & NN);
        if (NN >= 160 && NN <= 191) return this.str(31 & NN);
        switch (NN) {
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
            throw new Error(`msgpack: unknown byte 0x${NN.toString(16)} at ${this.at-1}`)
        }
      }
      take(NN) {
        const nN = this.at;
        if (nN + NN > this.bytes.length) throw new Error(`msgpack: ${NN} bytes past the end at ${nN}`);
        return this.at = nN + NN, nN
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
      int64(NN) {
        const nN = this.take(8);
        return NN ? this.view.getBigInt64(nN, !1) : this.view.getBigUint64(nN, !1)
      }
      str(NN) {
        const nN = this.take(NN),
          eN = this.bytes;
        if (NN < 16) {
          let ON = "";
          for (let VN = nN; VN < nN + NN; VN++) {
            const uN = eN[VN];
            if (uN >= 128) return tN.decode(eN.subarray(nN, nN + NN));
            ON += String.fromCharCode(uN)
          }
          return ON
        }
        return tN.decode(eN.subarray(nN, nN + NN))
      }
      bin(NN) {
        const nN = this.take(NN);
        return this.bytes.subarray(nN, nN + NN)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(NN) {
        this.enter();
        const nN = [];
        for (let eN = 0; eN < NN; eN++) nN.push(this.value());
        return this.depth--, nN
      }
      map(NN) {
        this.enter();
        const nN = {};
        for (let eN = 0; eN < NN; eN++) {
          const NN = this.value(),
            eN = this.value();
          nN["__proto__" === NN ? "__proto_" : String(NN)] = eN
        }
        return this.depth--, nN
      }
      ext(NN) {
        const nN = this.view.getInt8(this.take(1)),
          eN = this.take(NN);
        if (0 !== nN) {
          if (-1 === nN) {
            if (1 === NN) return new Date(NaN);
            if (4 === NN) return new Date(1e3 * this.view.getUint32(eN, !1));
            if (8 === NN) {
              const NN = this.view.getUint32(eN, !1),
                nN = NN >>> 2,
                tN = 4294967296 * (3 & NN) + this.view.getUint32(eN + 4, !1);
              return new Date(1e3 * tN + nN / 1e6)
            }
            if (12 === NN) {
              const NN = this.view.getUint32(eN, !1),
                nN = 4294967296 * this.view.getInt32(eN + 4, !1) + this.view.getUint32(eN + 8, !1);
              return new Date(1e3 * nN + NN / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${nN} of ${NN} bytes`)
        }
      }
    }
    const uN = new TextEncoder,
      KN = -(2n ** 63n),
      HN = 2n ** 63n - 1n,
      FN = 2n ** 64n - 1n;

    function fN(NN) {
      const nN = new rN;
      return nN.value(NN, 0), nN.bytes()
    }
    class rN {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(NN, nN) {
        if (nN > 512) throw new Error("msgpack: nested too deep");
        switch (typeof NN) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(NN ? 195 : 194);
          case "number":
            return void this.number(NN);
          case "bigint":
            return void this.bigint(NN);
          case "string":
            return void this.string(NN);
          case "object":
            if (null === NN) this.u8(192);
            else if (NN instanceof Uint8Array) this.head(NN.length, 196, -1, 197, 198), this.room(NN.length), this.buf.set(NN, this.at), this.at += NN.length;
            else if (Array.isArray(NN)) {
              this.head(NN.length, 220, 144, 220, 221);
              for (const eN of NN) this.value(eN, nN + 1)
            } else {
              var eN, tN;
              if (Object.getPrototypeOf(NN) !== Object.prototype && null !== Object.getPrototypeOf(NN)) throw new Error(`msgpack: can't encode a ${null!==(eN=null===(tN=NN.constructor)||void 0===tN?void 0:tN.name)&&void 0!==eN?eN:"object"}`);
              {
                const eN = Object.keys(NN);
                this.head(eN.length, 222, 128, 222, 223);
                for (const tN of eN) this.string(tN), this.value(NN[tN], nN + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof NN)
        }
      }
      number(NN) {
        Number.isInteger(NN) && NN >= -2147483648 && NN <= 4294967295 ? NN >= 0 ? NN < 128 ? this.u8(NN) : NN < 256 ? (this.u8(204), this.u8(NN)) : NN < 65536 ? (this.u8(205), this.u16(NN)) : (this.u8(206), this.u32(NN)) : NN >= -32 ? this.u8(NN + 256) : NN >= -128 ? (this.u8(208), this.u8(NN + 256)) : NN >= -32768 ? (this.u8(209), this.u16(NN + 65536)) : (this.u8(210), this.u32(NN >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, NN, !1), this.at += 8)
      }
      bigint(NN) {
        const nN = NN >= KN && NN <= HN;
        if (!nN && (NN < 0n || NN > FN)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(nN ? 211 : 207), this.room(8), nN ? this.view.setBigInt64(this.at, NN, !1) : this.view.setBigUint64(this.at, NN, !1), this.at += 8
      }
      string(NN) {
        const nN = uN.encode(NN);
        this.head(nN.length, 217, 160, 218, 219), this.room(nN.length), this.buf.set(nN, this.at), this.at += nN.length
      }
      head(NN, nN, eN, tN, ON) {
        eN >= 0 && NN < (160 === eN ? 32 : 16) ? this.u8(eN | NN) : nN !== tN && NN < 256 ? (this.u8(nN), this.u8(NN)) : NN < 65536 ? (this.u8(tN), this.u16(NN)) : (this.u8(ON), this.u32(NN))
      }
      room(NN) {
        if (this.at + NN <= this.buf.length) return;
        let nN = 2 * this.buf.length;
        for (; nN < this.at + NN;) nN *= 2;
        const eN = new Uint8Array(nN);
        eN.set(this.buf.subarray(0, this.at)), this.buf = eN, this.view = new DataView(eN.buffer)
      }
      u8(NN) {
        this.room(1), this.buf[this.at++] = NN
      }
      u16(NN) {
        this.room(2), this.view.setUint16(this.at, NN, !1), this.at += 2
      }
      u32(NN) {
        this.room(4), this.view.setUint32(this.at, NN, !1), this.at += 4
      }
    }
  },
  45378: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => uN
    });
    var tN = eN(45358);
    const ON = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class VN {
      constructor(NN) {
        this.buf = NN, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let NN = this.u8(),
          nN = 127 & NN,
          eN = 128;
        for (; 128 & NN;) {
          if (eN > 2 ** 63) throw new RangeError("avro: varint too long");
          NN = this.u8(), nN += (127 & NN) * eN, eN *= 128
        }
        return nN % 2 === 1 ? -(nN + 1) / 2 : nN / 2
      }
      float() {
        const NN = this.take(4);
        return this.floats().getFloat32(NN, !0)
      }
      double() {
        const NN = this.take(8);
        return this.floats().getFloat64(NN, !0)
      }
      str() {
        const NN = this.size(),
          nN = this.take(NN),
          eN = nN + NN;
        if (NN <= 32) {
          let NN = "";
          for (let tN = nN; tN < eN; tN++) {
            const VN = this.buf[tN];
            if (VN >= 128) return ON.decode(this.buf.subarray(nN, eN));
            NN += String.fromCharCode(VN)
          }
          return NN
        }
        return ON.decode(this.buf.subarray(nN, eN))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(NN) {
        const nN = this.take(NN);
        return this.buf.slice(nN, nN + NN)
      }
      index(NN) {
        const nN = this.long();
        if (!(nN >= 0 && nN < NN)) throw new RangeError(`avro: index ${nN} of ${NN}`);
        return nN
      }
      Rr(NN) {
        const nN = [];
        for (let eN = this.long(); 0 !== eN; eN = this.long()) {
          eN = this.block(eN);
          for (let tN = 0; tN < eN; tN++) nN.push(NN(this))
        }
        return nN
      }
      map(NN) {
        const nN = {};
        for (let eN = this.long(); 0 !== eN; eN = this.long()) {
          eN = this.block(eN);
          for (let tN = 0; tN < eN; tN++) {
            nN[this.str()] = NN(this)
          }
        }
        return nN
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(NN) {
        let nN = NN;
        if (nN < 0 && (nN = -nN, this.long()), nN > this.buf.length - this.at) throw new RangeError(`avro: block of ${nN} items in ${this.buf.length-this.at} bytes`);
        return nN
      }
      floats() {
        return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
      }
      size() {
        const NN = this.long();
        if (NN < 0) throw new RangeError(`avro: length ${NN}`);
        return NN
      }
      u8() {
        const NN = this.buf[this.at];
        if (void 0 === NN) throw new RangeError("avro: truncated");
        return this.at++, NN
      }
      take(NN) {
        const nN = this.at;
        if (NN > this.buf.length - nN) throw new RangeError("avro: truncated");
        return this.at = nN + NN, nN
      }
    }

    function uN(NN, nN) {
      const eN = new VN(nN),
        ON = (0, tN.hb)(NN, eN);
      return eN.end(), ON
    }
  },
  45358: (NN, nN, eN) => {
    eN.d(nN, {
      A: () => FN,
      B: () => uN,
      D: () => GN,
      G: () => ON,
      I: () => KN,
      L: () => LN,
      P: () => ZN,
      S: () => wN,
      T: () => JN,
      U: () => fN,
      V: () => rN,
      W: () => bN,
      _: () => BN,
      cb: () => XN,
      e: () => gN,
      eb: () => jN,
      gb: () => HN,
      hb: () => sN,
      i: () => TN,
      m: () => hN,
      n: () => RN,
      o: () => iN,
      r: () => tN,
      u: () => VN,
      w: () => YN,
      x: () => dN
    });
    const tN = 2,
      ON = 12,
      VN = 27,
      uN = 40,
      KN = 52,
      HN = 59,
      FN = 63,
      fN = 83,
      rN = 84,
      dN = 89,
      LN = 91,
      BN = 93,
      jN = 94,
      TN = 95,
      hN = 97,
      RN = 101,
      XN = 102,
      YN = 73,
      gN = 16,
      JN = 86,
      iN = 60,
      wN = 17,
      ZN = 56,
      bN = 100,
      GN = 81;

    function sN(NN, nN) {
      switch (NN) {
        case tN:
          return function(NN) {
            return {
              DV: mN(NN),
              pV: NN.float(),
              vV: NN.long()
            }
          }(nN);
        case ON:
          return function(NN) {
            return {
              QN: MN(NN),
              lN: MN(NN)
            }
          }(nN);
        case VN:
          return function(NN) {
            return {
              ke: NN.bool(),
              Ue: MN(NN)
            }
          }(nN);
        case uN:
          return nN.str();
        case KN:
          return function(NN) {
            return {
              id: NN.long(),
              CO: un(NN)
            }
          }(nN);
        case HN:
          return function(NN) {
            return {
              Me: MN(NN),
              De: Hn(NN)
            }
          }(nN);
        case FN:
          return nN.str();
        case fN:
        case rN:
          return nN.long();
        case dN:
          return function(NN) {
            return {
              rt: NN.long(),
              dt: NN.bool(),
              Lt: NN.float()
            }
          }(nN);
        case LN:
          return nN.long();
        case BN:
          return function(NN) {
            return {
              hN: NN.bool(),
              RN: rn(NN)
            }
          }(nN);
        case jN:
          return function(NN) {
            return {
              id: NN.str(),
              position: fn(NN),
              xN: dn(NN),
              style: kN(NN),
              mN: NN.bool()
            }
          }(nN);
        case TN:
          return function(NN) {
            return {
              id: MN(NN)
            }
          }(nN);
        case hN:
          return function(NN) {
            return {
              RO: NN.long(),
              XO: NN.str(),
              YO: On(NN),
              gO: On(NN),
              JO: MN(NN),
              iO: MN(NN),
              wO: MN(NN),
              ZO: MN(NN),
              bO: MN(NN),
              GO: On(NN),
              sO: On(NN),
              cO: MN(NN),
              oO: MN(NN),
              yO: MN(NN)
            }
          }(nN);
        case RN:
          return nN.str();
        case XN:
          return nN.long();
        case YN:
          return function(NN) {
            return {
              RV: NN.long(),
              XV: NN.str(),
              YV: NN.float()
            }
          }(nN);
        case gN:
          return function(NN) {
            return {
              HO: NN.bool(),
              FO: MN(NN),
              fO: NN.str(),
              rO: Bn(NN),
              dO: Bn(NN),
              LO: NN.bool(),
              BO: NN.long(),
              jO: jn(NN)
            }
          }(nN);
        case JN:
          return function(NN) {
            return {
              mV: MN(NN)
            }
          }(nN);
        case iN:
          return function(NN) {
            return {
              Ge: NN.str(),
              se: NN.str(),
              ce: Tn(NN),
              oe: NN.str(),
              ye: qN(NN),
              Ce: NN.float()
            }
          }(nN);
        case wN:
          return function(NN) {
            return {
              Ge: NN.str(),
              se: NN.str(),
              ce: Tn(NN)
            }
          }(nN);
        case ZN:
          return function(NN) {
            return NN.Rr(hn)
          }(nN);
        case bN:
          return function(NN) {
            return {
              WV: Xn(NN),
              eu: lN(NN)
            }
          }(nN);
        case GN:
          return function(NN) {
            return {
              un: NN.bool(),
              Kn: MN(NN),
              Hn: gn(NN),
              fn: Sn(NN)
            }
          }(nN);
        default:
          throw new Error(`no reader for to-client message ${NN}`)
      }
    }

    function cN(NN) {
      return {
        entityName: NN.str()
      }
    }

    function oN(NN) {
      const nN = NN.index(4);
      return 0 === nN ? NN.str() : 1 === nN ? NN.long() : 2 === nN ? NN.bool() : cN(NN)
    }

    function yN(NN) {
      return 0 === NN.index(2) ? null : function(NN) {
        return NN.map(oN)
      }(NN)
    }

    function CN(NN) {
      return {
        translationKey: NN.str(),
        params: yN(NN)
      }
    }

    function MN(NN) {
      return 0 === NN.index(2) ? null : NN.str()
    }

    function DN(NN) {
      return 0 === NN.index(2) ? null : function(NN) {
        return {
          color: MN(NN),
          colour: MN(NN),
          fontSize: MN(NN)
        }
      }(NN)
    }

    function pN(NN) {
      return {
        icon: NN.str(),
        style: DN(NN)
      }
    }

    function vN(NN) {
      const nN = NN.index(3);
      return 0 === nN ? {
        string: NN.str()
      } : 1 === nN ? {
        styledEntityName: cN(NN)
      } : {
        styledTranslatedText: CN(NN)
      }
    }

    function IN(NN) {
      const nN = NN.index(3);
      return 0 === nN ? null : 1 === nN ? NN.str() : NN.long()
    }

    function SN(NN) {
      return 0 === NN.index(2) ? null : NN.float()
    }

    function kN(NN) {
      return 0 === NN.index(2) ? null : function(NN) {
        return {
          color: MN(NN),
          colour: MN(NN),
          fontWeight: IN(NN),
          fontStyle: MN(NN),
          fontSize: MN(NN),
          opacity: SN(NN)
        }
      }(NN)
    }

    function UN(NN) {
      return {
        str: vN(NN),
        style: kN(NN),
        clickableUrl: MN(NN)
      }
    }

    function QN(NN) {
      return NN.str()
    }

    function lN(NN) {
      return NN.Rr(QN)
    }

    function xN(NN) {
      return 0 === NN.index(2) ? null : lN(NN)
    }

    function aN(NN) {
      return {
        type: NN.str(),
        progress: NN.float(),
        width: MN(NN),
        height: MN(NN),
        colours: xN(NN),
        backgroundColour: MN(NN)
      }
    }

    function PN(NN) {
      return {
        type: NN.str(),
        action: NN.str(),
        style: kN(NN)
      }
    }

    function EN(NN) {
      const nN = NN.index(7);
      return 0 === nN ? {
        string: NN.str()
      } : 1 === nN ? {
        entityName: cN(NN)
      } : 2 === nN ? {
        translatedText: CN(NN)
      } : 3 === nN ? {
        styledIcon: pN(NN)
      } : 4 === nN ? {
        aN: UN(NN)
      } : 5 === nN ? {
        styledProgressBar: aN(NN)
      } : {
        styledKeyBinding: PN(NN)
      }
    }

    function mN(NN) {
      return NN.Rr(EN)
    }
    const WN = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function zN(NN) {
      return WN[NN.index(5)]
    }

    function qN(NN) {
      return 0 === NN.index(2) ? null : NN.double()
    }

    function AN(NN) {
      return 0 === NN.index(2) ? null : function(NN) {
        return {
          vO: qN(NN),
          IO: NN.double(),
          SO: NN.double(),
          kO: NN.bool(),
          description: mN(NN),
          UO: NN.str(),
          scale: qN(NN),
          rotation: qN(NN)
        }
      }(NN)
    }

    function Nn(NN) {
      return 0 === NN.index(2) ? null : NN.bool()
    }

    function nn(NN) {
      return 0 === NN.index(2) ? null : function(NN) {
        return {
          lO: NN.double(),
          icon: NN.str(),
          label: mN(NN),
          xO: NN.bool(),
          scale: qN(NN),
          rotation: qN(NN),
          aO: Nn(NN)
        }
      }(NN)
    }

    function en(NN) {
      return 0 === NN.index(2) ? null : function(NN) {
        return {
          vO: qN(NN),
          EO: NN.double(),
          mO: NN.double(),
          WO: NN.double(),
          gravity: NN.double(),
          zO: NN.double(),
          qO: NN.double(),
          AO: NN.double(),
          kO: NN.bool(),
          description: mN(NN),
          icon: MN(NN)
        }
      }(NN)
    }

    function tn(NN) {
      return 0 === NN.index(2) ? null : function(NN) {
        return {
          speed: NN.double(),
          nV: NN.double(),
          label: mN(NN),
          icon: MN(NN),
          scale: qN(NN),
          rotation: qN(NN)
        }
      }(NN)
    }

    function On(NN) {
      return 0 === NN.index(2) ? null : NN.long()
    }

    function Vn(NN) {
      return 0 === NN.index(2) ? null : function(NN) {
        return {
          tV: NN.long(),
          OV: NN.double(),
          VV: NN.double(),
          uV: On(NN),
          label: mN(NN),
          icon: MN(NN)
        }
      }(NN)
    }

    function un(NN) {
      return {
        type: zN(NN),
        progressBar: AN(NN),
        timedClick: nn(NN),
        gravityBar: en(NN),
        precisionBar: tn(NN),
        rhythmClick: Vn(NN)
      }
    }
    const Kn = ["playerGone", "rateLimited"];

    function Hn(NN) {
      return 0 === NN.index(2) ? null : function(NN) {
        return Kn[NN.index(2)]
      }(NN)
    }

    function Fn(NN) {
      return NN.float()
    }

    function fn(NN) {
      return NN.Rr(Fn)
    }

    function rn(NN) {
      return 0 === NN.index(2) ? null : fn(NN)
    }

    function dn(NN) {
      return 0 === NN.index(2) ? null : mN(NN)
    }

    function Ln(NN) {
      return NN.long()
    }

    function Bn(NN) {
      return 0 === NN.index(2) ? null : function(NN) {
        return NN.Rr(Ln)
      }(NN)
    }

    function jn(NN) {
      return 0 === NN.index(2) ? null : function(NN) {
        return {
          oN: NN.str(),
          vN: NN.long()
        }
      }(NN)
    }

    function Tn(NN) {
      const nN = NN.index(3);
      return 0 === nN ? null : 1 === nN ? NN.str() : CN(NN)
    }

    function hn(NN) {
      return {
        nO: NN.str(),
        eO: NN.str(),
        tO: NN.str()
      }
    }

    function Rn(NN) {
      return {
        zV: NN.str(),
        qV: MN(NN),
        AV: MN(NN),
        nu: lN(NN)
      }
    }

    function Xn(NN) {
      return NN.Rr(Rn)
    }

    function Yn(NN) {
      return {
        Fn: NN.str(),
        x: NN.long(),
        y: NN.long(),
        z: NN.long()
      }
    }

    function gn(NN) {
      return NN.Rr(Yn)
    }

    function Jn(NN) {
      return 0 === NN.index(2) ? null : function(NN) {
        return {
          Cn: NN.float(),
          Mn: NN.long(),
          Dn: NN.long()
        }
      }(NN)
    }

    function wn(NN) {
      return {
        blockName: NN.str(),
        Jn: NN.bool(),
        wn: NN.bool(),
        Zn: NN.bool(),
        bn: NN.float(),
        Gn: NN.float(),
        sn: NN.long(),
        cn: Jn(NN)
      }
    }

    function Zn(NN) {
      return 0 === NN.index(2) ? null : function(NN) {
        return NN.Rr(wn)
      }(NN)
    }

    function bn(NN) {
      return {
        Xn: NN.str(),
        Yn: Zn(NN)
      }
    }

    function Gn(NN) {
      return {
        blockName: NN.str(),
        frequency: NN.float()
      }
    }

    function sn(NN) {
      return NN.Rr(Gn)
    }

    function cn(NN) {
      return {
        Sn: NN.str(),
        kn: NN.str(),
        frequency: NN.float(),
        Un: sn(NN)
      }
    }

    function yn(NN) {
      return NN.Rr(cn)
    }

    function Cn(NN) {
      return {
        blockName: NN.str(),
        radius: NN.long(),
        En: NN.long(),
        Ln: NN.long(),
        Bn: NN.long(),
        mn: NN.float()
      }
    }

    function Mn(NN) {
      return NN.Rr(Cn)
    }

    function Dn(NN) {
      return {
        Ln: NN.long(),
        Bn: NN.long(),
        jn: NN.long(),
        Tn: NN.bool(),
        hn: bn(NN),
        pn: yn(NN),
        xn: Mn(NN)
      }
    }

    function pn(NN) {
      return NN.Rr(Dn)
    }

    function vn(NN) {
      return 0 === NN.index(2) ? null : function(NN) {
        return {
          name: NN.str(),
          Ne: MN(NN)
        }
      }(NN)
    }

    function In(NN) {
      return 0 === NN.index(2) ? null : function(NN) {
        return {
          terrain: vn(NN),
          ne: Mn(NN)
        }
      }(NN)
    }

    function Sn(NN) {
      return 0 === NN.index(2) ? null : function(NN) {
        return {
          layers: pn(NN),
          Wn: In(NN)
        }
      }(NN)
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);