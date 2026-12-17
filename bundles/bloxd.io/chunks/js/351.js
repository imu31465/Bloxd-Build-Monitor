export const id = 351;
export const ids = [351];
export const modules = {
  43813: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => kO,
      d: () => uO,
      e: () => IO
    });
    var TO = MO(43816),
      SO = MO(7734),
      HO = MO(43824);

    function IO(OO) {
      return OO.payloadKind === SO.hc.Msgpack ? (0, TO.d)(OO.payload) : void 0
    }

    function uO(OO, DO) {
      if (DO.payloadKind === SO.hc.Bytes || DO.payloadKind === SO.hc.MsgpackBin) return (0, HO.e)(OO, DO.payload)
    }

    function kO(OO) {
      return null !== OO && "object" === typeof OO
    }
  },
  43830: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => LO,
      i: () => gO,
      l: () => zO,
      n: () => QO,
      r: () => xO
    });
    var TO = MO(7734),
      SO = MO(41494);
    const HO = new Map,
      IO = new Set,
      uO = new Set;
    let kO = 0,
      aO = 0;

    function QO(OO, DO) {
      let MO = HO.get(OO);
      return MO || (MO = new Set, HO.set(OO, MO)), MO.add(DO), () => {
        MO.delete(DO)
      }
    }

    function LO() {
      return 0 !== kO
    }

    function gO(OO) {
      return IO.add(OO), () => {
        IO.delete(OO)
      }
    }

    function zO(OO) {
      return uO.add(OO), () => {
        uO.delete(OO)
      }
    }
    const EO = "A raw message listener threw";

    function PO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : IO;
      for (const TO of DO) try {
        TO()
      } catch (MO) {
        OO ? (0, SO.o)(MO, EO) : console.error(EO, MO)
      }
    }
    const xO = {
      fire: function(OO) {
        if ("connection" === OO.type) {
          const DO = OO.phase === TO.D.Activated && OO.conn !== kO && OO.conn > aO,
            MO = (OO.phase === TO.D.Left || OO.phase === TO.D.Closed) && OO.conn === kO;
          return void(DO || MO ? (kO = DO ? OO.conn : 0, PO(!0)) : OO.phase === TO.D.Resumed && 0 !== kO && OO.conn > aO && (kO = OO.conn, PO(!0, uO)))
        }
        const DO = HO.get(OO.xu);
        if (DO && OO.conn === kO && 0 !== kO)
          for (const TO of DO) try {
            TO(OO)
          } catch (MO) {
            (0, SO.o)(MO, EO)
          }
      },
      close: function(OO) {
        aO = Math.max(aO, OO, kO), 0 !== kO && (kO = 0, PO(!1))
      }
    }
  },
  43816: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => SO,
      h: () => QO
    });
    const TO = new TextDecoder;

    function SO(OO) {
      const DO = new HO(OO),
        MO = DO.value();
      if (DO.at !== OO.length) throw new Error(`msgpack: ${OO.length-DO.at} bytes after the value`);
      return MO
    }
    class HO {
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
        const DO = this.at;
        if (DO + OO > this.bytes.length) throw new Error(`msgpack: ${OO} bytes past the end at ${DO}`);
        return this.at = DO + OO, DO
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
        const DO = this.take(8);
        return OO ? this.view.getBigInt64(DO, !1) : this.view.getBigUint64(DO, !1)
      }
      str(OO) {
        const DO = this.take(OO),
          MO = this.bytes;
        if (OO < 16) {
          let SO = "";
          for (let HO = DO; HO < DO + OO; HO++) {
            const IO = MO[HO];
            if (IO >= 128) return TO.decode(MO.subarray(DO, DO + OO));
            SO += String.fromCharCode(IO)
          }
          return SO
        }
        return TO.decode(MO.subarray(DO, DO + OO))
      }
      bin(OO) {
        const DO = this.take(OO);
        return this.bytes.subarray(DO, DO + OO)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(OO) {
        this.enter();
        const DO = [];
        for (let MO = 0; MO < OO; MO++) DO.push(this.value());
        return this.depth--, DO
      }
      map(OO) {
        this.enter();
        const DO = {};
        for (let MO = 0; MO < OO; MO++) {
          const OO = this.value(),
            MO = this.value();
          DO["__proto__" === OO ? "__proto_" : String(OO)] = MO
        }
        return this.depth--, DO
      }
      ext(OO) {
        const DO = this.view.getInt8(this.take(1)),
          MO = this.take(OO);
        if (0 !== DO) {
          if (-1 === DO) {
            if (1 === OO) return new Date(NaN);
            if (4 === OO) return new Date(1e3 * this.view.getUint32(MO, !1));
            if (8 === OO) {
              const OO = this.view.getUint32(MO, !1),
                DO = OO >>> 2,
                TO = 4294967296 * (3 & OO) + this.view.getUint32(MO + 4, !1);
              return new Date(1e3 * TO + DO / 1e6)
            }
            if (12 === OO) {
              const OO = this.view.getUint32(MO, !1),
                DO = 4294967296 * this.view.getInt32(MO + 4, !1) + this.view.getUint32(MO + 8, !1);
              return new Date(1e3 * DO + OO / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${DO} of ${OO} bytes`)
        }
      }
    }
    const IO = new TextEncoder,
      uO = -(2n ** 63n),
      kO = 2n ** 63n - 1n,
      aO = 2n ** 64n - 1n;

    function QO(OO) {
      const DO = new LO;
      return DO.value(OO, 0), DO.bytes()
    }
    class LO {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(OO, DO) {
        if (DO > 512) throw new Error("msgpack: nested too deep");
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
              for (const MO of OO) this.value(MO, DO + 1)
            } else {
              var MO, TO;
              if (Object.getPrototypeOf(OO) !== Object.prototype && null !== Object.getPrototypeOf(OO)) throw new Error(`msgpack: can't encode a ${null!==(MO=null===(TO=OO.constructor)||void 0===TO?void 0:TO.name)&&void 0!==MO?MO:"object"}`);
              {
                const MO = Object.keys(OO);
                this.head(MO.length, 222, 128, 222, 223);
                for (const TO of MO) this.string(TO), this.value(OO[TO], DO + 1)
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
        const DO = OO >= uO && OO <= kO;
        if (!DO && (OO < 0n || OO > aO)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(DO ? 211 : 207), this.room(8), DO ? this.view.setBigInt64(this.at, OO, !1) : this.view.setBigUint64(this.at, OO, !1), this.at += 8
      }
      string(OO) {
        const DO = IO.encode(OO);
        this.head(DO.length, 217, 160, 218, 219), this.room(DO.length), this.buf.set(DO, this.at), this.at += DO.length
      }
      head(OO, DO, MO, TO, SO) {
        MO >= 0 && OO < (160 === MO ? 32 : 16) ? this.u8(MO | OO) : DO !== TO && OO < 256 ? (this.u8(DO), this.u8(OO)) : OO < 65536 ? (this.u8(TO), this.u16(OO)) : (this.u8(SO), this.u32(OO))
      }
      room(OO) {
        if (this.at + OO <= this.buf.length) return;
        let DO = 2 * this.buf.length;
        for (; DO < this.at + OO;) DO *= 2;
        const MO = new Uint8Array(DO);
        MO.set(this.buf.subarray(0, this.at)), this.buf = MO, this.view = new DataView(MO.buffer)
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
  43824: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => IO
    });
    var TO = MO(43807);
    const SO = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class HO {
      constructor(OO) {
        this.buf = OO, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let OO = this.u8(),
          DO = 127 & OO,
          MO = 128;
        for (; 128 & OO;) {
          if (MO > 2 ** 63) throw new RangeError("avro: varint too long");
          OO = this.u8(), DO += (127 & OO) * MO, MO *= 128
        }
        return DO % 2 === 1 ? -(DO + 1) / 2 : DO / 2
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
          DO = this.take(OO),
          MO = DO + OO;
        if (OO <= 32) {
          let OO = "";
          for (let TO = DO; TO < MO; TO++) {
            const HO = this.buf[TO];
            if (HO >= 128) return SO.decode(this.buf.subarray(DO, MO));
            OO += String.fromCharCode(HO)
          }
          return OO
        }
        return SO.decode(this.buf.subarray(DO, MO))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(OO) {
        const DO = this.take(OO);
        return this.buf.slice(DO, DO + OO)
      }
      index(OO) {
        const DO = this.long();
        if (!(DO >= 0 && DO < OO)) throw new RangeError(`avro: index ${DO} of ${OO}`);
        return DO
      }
      EL(OO) {
        const DO = [];
        for (let MO = this.long(); 0 !== MO; MO = this.long()) {
          MO = this.block(MO);
          for (let TO = 0; TO < MO; TO++) DO.push(OO(this))
        }
        return DO
      }
      map(OO) {
        const DO = {};
        for (let MO = this.long(); 0 !== MO; MO = this.long()) {
          MO = this.block(MO);
          for (let TO = 0; TO < MO; TO++) {
            DO[this.str()] = OO(this)
          }
        }
        return DO
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(OO) {
        let DO = OO;
        if (DO < 0 && (DO = -DO, this.long()), DO > this.buf.length - this.at) throw new RangeError(`avro: block of ${DO} items in ${this.buf.length-this.at} bytes`);
        return DO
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
        const DO = this.at;
        if (OO > this.buf.length - DO) throw new RangeError("avro: truncated");
        return this.at = DO + OO, DO
      }
    }

    function IO(OO, DO) {
      const MO = new HO(DO),
        SO = (0, TO.gb)(OO, MO);
      return MO.end(), SO
    }
  },
  43807: (OO, DO, MO) => {
    MO.d(DO, {
      $: () => wO,
      A: () => SO,
      E: () => uO,
      G: () => zO,
      I: () => AO,
      L: () => sO,
      O: () => KO,
      P: () => QO,
      Q: () => LO,
      T: () => RO,
      X: () => EO,
      bb: () => PO,
      cb: () => kO,
      e: () => ZO,
      gb: () => eO,
      h: () => xO,
      k: () => XO,
      l: () => pO,
      m: () => UO,
      o: () => TO,
      p: () => HO,
      s: () => CO,
      u: () => gO,
      w: () => aO,
      x: () => IO,
      z: () => jO
    });
    const TO = 2,
      SO = 12,
      HO = 27,
      IO = 40,
      uO = 52,
      kO = 59,
      aO = 63,
      QO = 83,
      LO = 84,
      gO = 89,
      zO = 91,
      EO = 93,
      PO = 94,
      xO = 95,
      XO = 97,
      pO = 101,
      wO = 102,
      CO = 73,
      ZO = 16,
      KO = 86,
      UO = 60,
      sO = 17,
      AO = 56,
      RO = 100,
      jO = 81;

    function eO(OO, DO) {
      switch (OO) {
        case TO:
          return function(OO) {
            return {
              vD: vO(OO),
              GD: OO.float(),
              nD: OO.long()
            }
          }(DO);
        case SO:
          return function(OO) {
            return {
              DO: fO(OO),
              MO: fO(OO)
            }
          }(DO);
        case HO:
          return function(OO) {
            return {
              PD: OO.bool(),
              xD: fO(OO)
            }
          }(DO);
        case IO:
          return DO.str();
        case uO:
          return function(OO) {
            return {
              id: OO.long(),
              OM: ID(OO)
            }
          }(DO);
        case kO:
          return function(OO) {
            return {
              jD: fO(OO),
              eD: kD(OO)
            }
          }(DO);
        case aO:
          return DO.str();
        case QO:
        case LO:
          return DO.long();
        case gO:
          return function(OO) {
            return {
              YH: OO.long(),
              WH: OO.bool(),
              fH: OO.float()
            }
          }(DO);
        case zO:
          return DO.long();
        case EO:
          return function(OO) {
            return {
              SO: OO.bool(),
              HO: LD(OO)
            }
          }(DO);
        case PO:
          return function(OO) {
            return {
              id: OO.str(),
              position: QD(OO),
              TI: gD(OO),
              style: rO(OO),
              HI: OO.bool()
            }
          }(DO);
        case xO:
          return function(OO) {
            return {
              id: fO(OO)
            }
          }(DO);
        case XO:
          return function(OO) {
            return {
              sT: OO.long(),
              AT: OO.str(),
              RT: SD(OO),
              jT: SD(OO),
              eT: fO(OO),
              yT: fO(OO),
              iT: fO(OO),
              YT: fO(OO),
              WT: fO(OO),
              fT: SD(OO),
              NT: SD(OO),
              lT: fO(OO),
              dT: fO(OO),
              qT: fO(OO)
            }
          }(DO);
        case pO:
          return DO.str();
        case wO:
          return DO.long();
        case CO:
          return function(OO) {
            return {
              XD: OO.long(),
              pD: OO.str(),
              wD: OO.float()
            }
          }(DO);
        case ZO:
          return function(OO) {
            return {
              yM: OO.bool(),
              iM: fO(OO),
              YM: OO.str(),
              WM: ED(OO),
              fM: ED(OO),
              NM: OO.bool(),
              lM: OO.long(),
              dM: PD(OO)
            }
          }(DO);
        case KO:
          return function(OO) {
            return {
              OO: fO(OO)
            }
          }(DO);
        case UO:
          return function(OO) {
            return {
              pO: OO.str(),
              wO: OO.str(),
              CO: xD(OO),
              ZO: OO.str(),
              KO: GO(OO),
              UO: OO.float()
            }
          }(DO);
        case sO:
          return function(OO) {
            return {
              pO: OO.str(),
              wO: OO.str(),
              CO: xD(OO)
            }
          }(DO);
        case AO:
          return function(OO) {
            return OO.EL(XD)
          }(DO);
        case RO:
          return function(OO) {
            return {
              FH: wD(OO),
              bH: BO(OO)
            }
          }(DO);
        case jO:
          return function(OO) {
            return {
              QS: OO.bool(),
              LS: fO(OO),
              gS: ZD(OO),
              xS: dD(OO),
              IH: OO.bool()
            }
          }(DO);
        default:
          throw new Error(`no reader for to-client message ${OO}`)
      }
    }

    function yO(OO) {
      return {
        entityName: OO.str()
      }
    }

    function iO(OO) {
      const DO = OO.index(4);
      return 0 === DO ? OO.str() : 1 === DO ? OO.long() : 2 === DO ? OO.bool() : yO(OO)
    }

    function YO(OO) {
      return 0 === OO.index(2) ? null : function(OO) {
        return OO.map(iO)
      }(OO)
    }

    function WO(OO) {
      return {
        translationKey: OO.str(),
        params: YO(OO)
      }
    }

    function fO(OO) {
      return 0 === OO.index(2) ? null : OO.str()
    }

    function NO(OO) {
      return 0 === OO.index(2) ? null : function(OO) {
        return {
          color: fO(OO),
          colour: fO(OO),
          fontSize: fO(OO)
        }
      }(OO)
    }

    function lO(OO) {
      return {
        icon: OO.str(),
        style: NO(OO)
      }
    }

    function dO(OO) {
      const DO = OO.index(3);
      return 0 === DO ? {
        string: OO.str()
      } : 1 === DO ? {
        styledEntityName: yO(OO)
      } : {
        styledTranslatedText: WO(OO)
      }
    }

    function qO(OO) {
      const DO = OO.index(3);
      return 0 === DO ? null : 1 === DO ? OO.str() : OO.long()
    }

    function hO(OO) {
      return 0 === OO.index(2) ? null : OO.float()
    }

    function rO(OO) {
      return 0 === OO.index(2) ? null : function(OO) {
        return {
          color: fO(OO),
          colour: fO(OO),
          fontWeight: qO(OO),
          fontStyle: fO(OO),
          fontSize: fO(OO),
          opacity: hO(OO)
        }
      }(OO)
    }

    function cO(OO) {
      return {
        str: dO(OO),
        style: rO(OO),
        clickableUrl: fO(OO)
      }
    }

    function JO(OO) {
      return OO.str()
    }

    function BO(OO) {
      return OO.EL(JO)
    }

    function mO(OO) {
      return 0 === OO.index(2) ? null : BO(OO)
    }

    function FO(OO) {
      return {
        type: OO.str(),
        progress: OO.float(),
        width: fO(OO),
        height: fO(OO),
        colours: mO(OO),
        backgroundColour: fO(OO)
      }
    }

    function tO(OO) {
      return {
        type: OO.str(),
        action: OO.str(),
        style: rO(OO)
      }
    }

    function oO(OO) {
      const DO = OO.index(7);
      return 0 === DO ? {
        string: OO.str()
      } : 1 === DO ? {
        entityName: yO(OO)
      } : 2 === DO ? {
        translatedText: WO(OO)
      } : 3 === DO ? {
        styledIcon: lO(OO)
      } : 4 === DO ? {
        VD: cO(OO)
      } : 5 === DO ? {
        styledProgressBar: FO(OO)
      } : {
        styledKeyBinding: tO(OO)
      }
    }

    function vO(OO) {
      return OO.EL(oO)
    }
    const VO = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function bO(OO) {
      return VO[OO.index(5)]
    }

    function GO(OO) {
      return 0 === OO.index(2) ? null : OO.double()
    }

    function nO(OO) {
      return 0 === OO.index(2) ? null : function(OO) {
        return {
          SM: GO(OO),
          HM: OO.double(),
          IM: OO.double(),
          uM: OO.bool(),
          description: vO(OO),
          kM: OO.str(),
          scale: GO(OO),
          rotation: GO(OO)
        }
      }(OO)
    }

    function OD(OO) {
      return 0 === OO.index(2) ? null : OO.bool()
    }

    function DD(OO) {
      return 0 === OO.index(2) ? null : function(OO) {
        return {
          QM: OO.double(),
          icon: OO.str(),
          label: vO(OO),
          LM: OO.bool(),
          scale: GO(OO),
          rotation: GO(OO),
          gM: OD(OO)
        }
      }(OO)
    }

    function MD(OO) {
      return 0 === OO.index(2) ? null : function(OO) {
        return {
          SM: GO(OO),
          EM: OO.double(),
          PM: OO.double(),
          xM: OO.double(),
          gravity: OO.double(),
          XM: OO.double(),
          pM: OO.double(),
          wM: OO.double(),
          uM: OO.bool(),
          description: vO(OO),
          icon: fO(OO)
        }
      }(OO)
    }

    function TD(OO) {
      return 0 === OO.index(2) ? null : function(OO) {
        return {
          speed: OO.double(),
          ZM: OO.double(),
          label: vO(OO),
          icon: fO(OO),
          scale: GO(OO),
          rotation: GO(OO)
        }
      }(OO)
    }

    function SD(OO) {
      return 0 === OO.index(2) ? null : OO.long()
    }

    function HD(OO) {
      return 0 === OO.index(2) ? null : function(OO) {
        return {
          UM: OO.long(),
          sM: OO.double(),
          AM: OO.double(),
          RM: SD(OO),
          label: vO(OO),
          icon: fO(OO)
        }
      }(OO)
    }

    function ID(OO) {
      return {
        type: bO(OO),
        progressBar: nO(OO),
        timedClick: DD(OO),
        gravityBar: MD(OO),
        precisionBar: TD(OO),
        rhythmClick: HD(OO)
      }
    }
    const uD = ["playerGone", "rateLimited"];

    function kD(OO) {
      return 0 === OO.index(2) ? null : function(OO) {
        return uD[OO.index(2)]
      }(OO)
    }

    function aD(OO) {
      return OO.float()
    }

    function QD(OO) {
      return OO.EL(aD)
    }

    function LD(OO) {
      return 0 === OO.index(2) ? null : QD(OO)
    }

    function gD(OO) {
      return 0 === OO.index(2) ? null : vO(OO)
    }

    function zD(OO) {
      return OO.long()
    }

    function ED(OO) {
      return 0 === OO.index(2) ? null : function(OO) {
        return OO.EL(zD)
      }(OO)
    }

    function PD(OO) {
      return 0 === OO.index(2) ? null : function(OO) {
        return {
          hM: OO.str(),
          rM: OO.long()
        }
      }(OO)
    }

    function xD(OO) {
      const DO = OO.index(3);
      return 0 === DO ? null : 1 === DO ? OO.str() : WO(OO)
    }

    function XD(OO) {
      return {
        ND: OO.str(),
        lD: OO.str(),
        dD: OO.str()
      }
    }

    function pD(OO) {
      return {
        tH: OO.str(),
        oH: fO(OO),
        vH: fO(OO),
        VH: BO(OO)
      }
    }

    function wD(OO) {
      return OO.EL(pD)
    }

    function CD(OO) {
      return {
        zS: OO.str(),
        x: OO.long(),
        y: OO.long(),
        z: OO.long()
      }
    }

    function ZD(OO) {
      return OO.EL(CD)
    }

    function KD(OO) {
      return 0 === OO.index(2) ? null : function(OO) {
        return {
          hS: OO.float(),
          rS: OO.long(),
          cS: OO.long()
        }
      }(OO)
    }

    function UD(OO) {
      return {
        blockName: OO.str(),
        iS: OO.bool(),
        YS: OO.bool(),
        WS: OO.bool(),
        fS: OO.float(),
        NS: OO.float(),
        lS: OO.long(),
        dS: KD(OO)
      }
    }

    function sD(OO) {
      return 0 === OO.index(2) ? null : function(OO) {
        return OO.EL(UD)
      }(OO)
    }

    function AD(OO) {
      return {
        jS: OO.str(),
        eS: sD(OO)
      }
    }

    function RD(OO) {
      return {
        blockName: OO.str(),
        frequency: OO.float()
      }
    }

    function jD(OO) {
      return OO.EL(RD)
    }

    function eD(OO) {
      return {
        FS: OO.str(),
        tS: OO.str(),
        frequency: OO.float(),
        oS: jD(OO)
      }
    }

    function yD(OO) {
      return OO.EL(eD)
    }

    function iD(OO) {
      return {
        blockName: OO.str(),
        radius: OO.long(),
        GS: OO.long(),
        wS: OO.long(),
        CS: OO.long(),
        nS: OO.float()
      }
    }

    function YD(OO) {
      return OO.EL(iD)
    }

    function WD(OO) {
      return {
        wS: OO.long(),
        CS: OO.long(),
        ZS: OO.long(),
        KS: OO.bool(),
        sS: AD(OO),
        BS: yD(OO),
        VS: YD(OO)
      }
    }

    function fD(OO) {
      return OO.EL(WD)
    }

    function ND(OO) {
      return 0 === OO.index(2) ? null : function(OO) {
        return {
          name: OO.str(),
          SH: fO(OO)
        }
      }(OO)
    }

    function lD(OO) {
      return 0 === OO.index(2) ? null : function(OO) {
        return {
          terrain: ND(OO),
          HH: YD(OO)
        }
      }(OO)
    }

    function dD(OO) {
      return 0 === OO.index(2) ? null : function(OO) {
        return {
          layers: fD(OO),
          OH: lD(OO)
        }
      }(OO)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);