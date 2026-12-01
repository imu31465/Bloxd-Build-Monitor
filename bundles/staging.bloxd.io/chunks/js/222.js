export const id = 222;
export const ids = [222];
export const modules = {
  43611: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Fe,
      g: () => Qe,
      j: () => Ne
    });
    var Be = Pe(43613),
      fe = Pe(5944),
      Ee = Pe(43618);

    function Ne(ee) {
      return ee.payloadKind === fe.dc.Msgpack ? (0, Be.c)(ee.payload) : void 0
    }

    function Qe(ee, Me) {
      if (Me.payloadKind === fe.dc.Bytes || Me.payloadKind === fe.dc.MsgpackBin) return (0, Ee.b)(ee, Me.payload)
    }

    function Fe(ee) {
      return null !== ee && "object" === typeof ee
    }
  },
  43622: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ke,
      f: () => ke,
      h: () => ie,
      j: () => Ue,
      k: () => Oe
    });
    var Be = Pe(5944),
      fe = Pe(38676);
    const Ee = new Map,
      Ne = new Set,
      Qe = new Set;
    let Fe = 0,
      ge = 0;

    function Ue(ee, Me) {
      let Pe = Ee.get(ee);
      return Pe || (Pe = new Set, Ee.set(ee, Pe)), Pe.add(Me), () => {
        Pe.delete(Me)
      }
    }

    function Ke() {
      return 0 !== Fe
    }

    function ke(ee) {
      return Ne.add(ee), () => {
        Ne.delete(ee)
      }
    }

    function ie(ee) {
      return Qe.add(ee), () => {
        Qe.delete(ee)
      }
    }
    const de = "A raw message listener threw";

    function me(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ne;
      for (const Be of Me) try {
        Be()
      } catch (Pe) {
        ee ? (0, fe.o)(Pe, de) : console.error(de, Pe)
      }
    }
    const Oe = {
      fire: function(ee) {
        if ("connection" === ee.type) {
          const Me = ee.phase === Be.x.Activated && ee.conn !== Fe && ee.conn > ge,
            Pe = (ee.phase === Be.x.Left || ee.phase === Be.x.Closed) && ee.conn === Fe;
          return void(Me || Pe ? (Fe = Me ? ee.conn : 0, me(!0)) : ee.phase === Be.x.Resumed && 0 !== Fe && ee.conn > ge && (Fe = ee.conn, me(!0, Qe)))
        }
        const Me = Ee.get(ee.lN);
        if (Me && ee.conn === Fe && 0 !== Fe)
          for (const Be of Me) try {
            Be(ee)
          } catch (Pe) {
            (0, fe.o)(Pe, de)
          }
      },
      close: function(ee) {
        ge = Math.max(ge, ee, Fe), 0 !== Fe && (Fe = 0, me(!1))
      }
    }
  },
  43607: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => ge,
      d: () => Fe,
      h: () => Qe
    });
    var Be = Pe(1433),
      fe = Pe(43585);
    const Ee = new TextDecoder,
      Ne = new TextEncoder;

    function Qe(ee, Me) {
      const Pe = ee.queries.entityName(Me);
      if (Pe === fe.Dc) return;
      const Ne = ee.memoryData(ee.scratch(), 4 + Pe, 4, "entity_name's answer");
      if (!Ne) return;
      const Qe = Ne.getUint32(0, !0),
        Fe = Ee.decode(new Uint8Array(Ne.buffer, Ne.byteOffset + 4, Pe));
      return (0, Be.d)(Fe, !1, Qe === fe.Td ? null : Qe)
    }

    function Fe(ee, Me, Pe) {
      const Be = Ne.encode(Pe);
      if (Be.length > fe.Gb) return !1;
      const Ee = ee.memoryView(Uint8Array, ee.scratch(), Be.length, "has_effect's name");
      return !!Ee && (Ee.set(Be), 1 === ee.queries.hasEffect(Me, Be.length))
    }

    function ge(ee, Me, Pe, Be) {
      const Ne = ee.queries.blockData(Me, Pe, Be);
      if (Ne === fe.Dc) return;
      const Qe = ee.memoryView(Uint8Array, ee.scratch(), Ne, "block_data's answer");
      return Qe ? JSON.parse(Ee.decode(Qe)) : void 0
    }
  },
  43613: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => fe,
      d: () => Ue
    });
    const Be = new TextDecoder;

    function fe(ee) {
      const Me = new Ee(ee),
        Pe = Me.value();
      if (Me.at !== ee.length) throw new Error(`msgpack: ${ee.length-Me.at} bytes after the value`);
      return Pe
    }
    class Ee {
      constructor(ee) {
        this.bytes = ee, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(ee.buffer, ee.byteOffset, ee.byteLength)
      }
      value() {
        const ee = this.u8();
        if (ee <= 127) return ee;
        if (ee >= 224) return ee - 256;
        if (ee >= 128 && ee <= 143) return this.map(15 & ee);
        if (ee >= 144 && ee <= 159) return this.array(15 & ee);
        if (ee >= 160 && ee <= 191) return this.str(31 & ee);
        switch (ee) {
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
            throw new Error(`msgpack: unknown byte 0x${ee.toString(16)} at ${this.at-1}`)
        }
      }
      take(ee) {
        const Me = this.at;
        if (Me + ee > this.bytes.length) throw new Error(`msgpack: ${ee} bytes past the end at ${Me}`);
        return this.at = Me + ee, Me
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
      int64(ee) {
        const Me = this.take(8);
        return ee ? this.view.getBigInt64(Me, !1) : this.view.getBigUint64(Me, !1)
      }
      str(ee) {
        const Me = this.take(ee),
          Pe = this.bytes;
        if (ee < 16) {
          let fe = "";
          for (let Ee = Me; Ee < Me + ee; Ee++) {
            const Ne = Pe[Ee];
            if (Ne >= 128) return Be.decode(Pe.subarray(Me, Me + ee));
            fe += String.fromCharCode(Ne)
          }
          return fe
        }
        return Be.decode(Pe.subarray(Me, Me + ee))
      }
      bin(ee) {
        const Me = this.take(ee);
        return this.bytes.subarray(Me, Me + ee)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(ee) {
        this.enter();
        const Me = [];
        for (let Pe = 0; Pe < ee; Pe++) Me.push(this.value());
        return this.depth--, Me
      }
      map(ee) {
        this.enter();
        const Me = {};
        for (let Pe = 0; Pe < ee; Pe++) {
          const ee = this.value(),
            Pe = this.value();
          Me["__proto__" === ee ? "__proto_" : String(ee)] = Pe
        }
        return this.depth--, Me
      }
      ext(ee) {
        const Me = this.view.getInt8(this.take(1)),
          Pe = this.take(ee);
        if (0 !== Me) {
          if (-1 === Me) {
            if (1 === ee) return new Date(NaN);
            if (4 === ee) return new Date(1e3 * this.view.getUint32(Pe, !1));
            if (8 === ee) {
              const ee = this.view.getUint32(Pe, !1),
                Me = ee >>> 2,
                Be = 4294967296 * (3 & ee) + this.view.getUint32(Pe + 4, !1);
              return new Date(1e3 * Be + Me / 1e6)
            }
            if (12 === ee) {
              const ee = this.view.getUint32(Pe, !1),
                Me = 4294967296 * this.view.getInt32(Pe + 4, !1) + this.view.getUint32(Pe + 8, !1);
              return new Date(1e3 * Me + ee / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${Me} of ${ee} bytes`)
        }
      }
    }
    const Ne = new TextEncoder,
      Qe = -(2n ** 63n),
      Fe = 2n ** 63n - 1n,
      ge = 2n ** 64n - 1n;

    function Ue(ee) {
      const Me = new Ke;
      return Me.value(ee, 0), Me.bytes()
    }
    class Ke {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(ee, Me) {
        if (Me > 512) throw new Error("msgpack: nested too deep");
        switch (typeof ee) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(ee ? 195 : 194);
          case "number":
            return void this.number(ee);
          case "bigint":
            return void this.bigint(ee);
          case "string":
            return void this.string(ee);
          case "object":
            if (null === ee) this.u8(192);
            else if (ee instanceof Uint8Array) this.head(ee.length, 196, -1, 197, 198), this.room(ee.length), this.buf.set(ee, this.at), this.at += ee.length;
            else if (Array.isArray(ee)) {
              this.head(ee.length, 220, 144, 220, 221);
              for (const Pe of ee) this.value(Pe, Me + 1)
            } else {
              var Pe, Be;
              if (Object.getPrototypeOf(ee) !== Object.prototype && null !== Object.getPrototypeOf(ee)) throw new Error(`msgpack: can't encode a ${null!==(Pe=null===(Be=ee.constructor)||void 0===Be?void 0:Be.name)&&void 0!==Pe?Pe:"object"}`);
              {
                const Pe = Object.keys(ee);
                this.head(Pe.length, 222, 128, 222, 223);
                for (const Be of Pe) this.string(Be), this.value(ee[Be], Me + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof ee)
        }
      }
      number(ee) {
        Number.isInteger(ee) && ee >= -2147483648 && ee <= 4294967295 ? ee >= 0 ? ee < 128 ? this.u8(ee) : ee < 256 ? (this.u8(204), this.u8(ee)) : ee < 65536 ? (this.u8(205), this.u16(ee)) : (this.u8(206), this.u32(ee)) : ee >= -32 ? this.u8(ee + 256) : ee >= -128 ? (this.u8(208), this.u8(ee + 256)) : ee >= -32768 ? (this.u8(209), this.u16(ee + 65536)) : (this.u8(210), this.u32(ee >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, ee, !1), this.at += 8)
      }
      bigint(ee) {
        const Me = ee >= Qe && ee <= Fe;
        if (!Me && (ee < 0n || ee > ge)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(Me ? 211 : 207), this.room(8), Me ? this.view.setBigInt64(this.at, ee, !1) : this.view.setBigUint64(this.at, ee, !1), this.at += 8
      }
      string(ee) {
        const Me = Ne.encode(ee);
        this.head(Me.length, 217, 160, 218, 219), this.room(Me.length), this.buf.set(Me, this.at), this.at += Me.length
      }
      head(ee, Me, Pe, Be, fe) {
        Pe >= 0 && ee < (160 === Pe ? 32 : 16) ? this.u8(Pe | ee) : Me !== Be && ee < 256 ? (this.u8(Me), this.u8(ee)) : ee < 65536 ? (this.u8(Be), this.u16(ee)) : (this.u8(fe), this.u32(ee))
      }
      room(ee) {
        if (this.at + ee <= this.buf.length) return;
        let Me = 2 * this.buf.length;
        for (; Me < this.at + ee;) Me *= 2;
        const Pe = new Uint8Array(Me);
        Pe.set(this.buf.subarray(0, this.at)), this.buf = Pe, this.view = new DataView(Pe.buffer)
      }
      u8(ee) {
        this.room(1), this.buf[this.at++] = ee
      }
      u16(ee) {
        this.room(2), this.view.setUint16(this.at, ee, !1), this.at += 2
      }
      u32(ee) {
        this.room(4), this.view.setUint32(this.at, ee, !1), this.at += 4
      }
    }
  },
  43618: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ne
    });
    var Be = Pe(43609);
    const fe = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class Ee {
      constructor(ee) {
        this.buf = ee, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let ee = this.u8(),
          Me = 127 & ee,
          Pe = 128;
        for (; 128 & ee;) {
          if (Pe > 2 ** 63) throw new RangeError("avro: varint too long");
          ee = this.u8(), Me += (127 & ee) * Pe, Pe *= 128
        }
        return Me % 2 === 1 ? -(Me + 1) / 2 : Me / 2
      }
      float() {
        const ee = this.take(4);
        return this.floats().getFloat32(ee, !0)
      }
      double() {
        const ee = this.take(8);
        return this.floats().getFloat64(ee, !0)
      }
      str() {
        const ee = this.size(),
          Me = this.take(ee),
          Pe = Me + ee;
        if (ee <= 32) {
          let ee = "";
          for (let Be = Me; Be < Pe; Be++) {
            const Ee = this.buf[Be];
            if (Ee >= 128) return fe.decode(this.buf.subarray(Me, Pe));
            ee += String.fromCharCode(Ee)
          }
          return ee
        }
        return fe.decode(this.buf.subarray(Me, Pe))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(ee) {
        const Me = this.take(ee);
        return this.buf.slice(Me, Me + ee)
      }
      index(ee) {
        const Me = this.long();
        if (!(Me >= 0 && Me < ee)) throw new RangeError(`avro: index ${Me} of ${ee}`);
        return Me
      }
      MK(ee) {
        const Me = [];
        for (let Pe = this.long(); 0 !== Pe; Pe = this.long()) {
          Pe = this.block(Pe);
          for (let Be = 0; Be < Pe; Be++) Me.push(ee(this))
        }
        return Me
      }
      map(ee) {
        const Me = {};
        for (let Pe = this.long(); 0 !== Pe; Pe = this.long()) {
          Pe = this.block(Pe);
          for (let Be = 0; Be < Pe; Be++) {
            Me[this.str()] = ee(this)
          }
        }
        return Me
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(ee) {
        let Me = ee;
        if (Me < 0 && (Me = -Me, this.long()), Me > this.buf.length - this.at) throw new RangeError(`avro: block of ${Me} items in ${this.buf.length-this.at} bytes`);
        return Me
      }
      floats() {
        return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
      }
      size() {
        const ee = this.long();
        if (ee < 0) throw new RangeError(`avro: length ${ee}`);
        return ee
      }
      u8() {
        const ee = this.buf[this.at];
        if (void 0 === ee) throw new RangeError("avro: truncated");
        return this.at++, ee
      }
      take(ee) {
        const Me = this.at;
        if (ee > this.buf.length - Me) throw new RangeError("avro: truncated");
        return this.at = Me + ee, Me
      }
    }

    function Ne(ee, Me) {
      const Pe = new Ee(Me),
        fe = (0, Be.kb)(ee, Pe);
      return Pe.end(), fe
    }
  },
  43609: (ee, Me, Pe) => {
    Pe.d(Me, {
      A: () => ge,
      D: () => Ne,
      F: () => Ae,
      I: () => fe,
      K: () => Qe,
      L: () => ie,
      M: () => ve,
      P: () => be,
      Q: () => Ie,
      R: () => Ue,
      U: () => Ke,
      W: () => ne,
      Z: () => de,
      b: () => re,
      bb: () => Ze,
      cb: () => me,
      f: () => Oe,
      gb: () => Fe,
      h: () => Re,
      j: () => ue,
      kb: () => ae,
      n: () => De,
      p: () => Be,
      s: () => Ee,
      v: () => Se,
      y: () => ke
    });
    const Be = 2,
      fe = 12,
      Ee = 27,
      Ne = 40,
      Qe = 52,
      Fe = 59,
      ge = 63,
      Ue = 83,
      Ke = 84,
      ke = 89,
      ie = 91,
      de = 93,
      me = 94,
      Oe = 95,
      Re = 97,
      ue = 101,
      Ze = 102,
      Se = 73,
      re = 16,
      Ie = 86,
      De = 60,
      be = 17,
      ve = 56,
      ne = 100,
      Ae = 81;

    function ae(ee, Me) {
      switch (ee) {
        case Be:
          return function(ee) {
            return {
              ce: ce(ee),
              he: ee.float(),
              te: ee.long()
            }
          }(Me);
        case fe:
          return function(ee) {
            return {
              BP: le(ee),
              fP: le(ee)
            }
          }(Me);
        case Ee:
          return function(ee) {
            return {
              Ce: ee.bool(),
              Ye: le(ee)
            }
          }(Me);
        case Ne:
          return Me.str();
        case Qe:
          return function(ee) {
            return {
              id: ee.long(),
              uB: NM(ee)
            }
          }(Me);
        case Fe:
          return function(ee) {
            return {
              oE: le(ee),
              wE: FM(ee)
            }
          }(Me);
        case ge:
          return Me.str();
        case Ue:
        case Ke:
          return Me.long();
        case ke:
          return function(ee) {
            return {
              GP: ee.long(),
              yP: ee.bool(),
              LP: ee.float()
            }
          }(Me);
        case ie:
          return Me.long();
        case de:
          return function(ee) {
            return {
              fM: ee.bool(),
              EM: KM(ee)
            }
          }(Me);
        case me:
          return function(ee) {
            return {
              id: ee.str(),
              position: UM(ee),
              ME: kM(ee),
              style: We(ee),
              fE: ee.bool()
            }
          }(Me);
        case Oe:
          return function(ee) {
            return {
              id: le(ee)
            }
          }(Me);
        case Re:
          return function(ee) {
            return {
              EE: ee.long(),
              NE: ee.str(),
              QE: fM(ee),
              FE: fM(ee),
              gE: le(ee),
              UE: le(ee),
              KE: le(ee),
              kE: le(ee),
              iE: le(ee),
              dE: fM(ee),
              mE: fM(ee),
              OE: le(ee),
              RE: le(ee),
              uE: le(ee)
            }
          }(Me);
        case ue:
          return Me.str();
        case Ze:
          return Me.long();
        case Se:
          return function(ee) {
            return {
              FM: ee.long(),
              gM: ee.str(),
              UM: ee.float()
            }
          }(Me);
        case re:
          return function(ee) {
            return {
              zB: ee.bool(),
              pB: le(ee),
              cB: ee.str(),
              jB: dM(ee),
              sB: dM(ee),
              hB: ee.bool(),
              tB: ee.long(),
              ef: mM(ee)
            }
          }(Me);
        case Ie:
          return function(ee) {
            return {
              ZE: le(ee)
            }
          }(Me);
        case De:
          return function(ee) {
            return {
              Ue: ee.str(),
              Ke: ee.str(),
              ke: OM(ee),
              ie: ee.str(),
              de: he(ee),
              Oe: ee.float()
            }
          }(Me);
        case be:
          return function(ee) {
            return {
              Ue: ee.str(),
              Ke: ee.str(),
              ke: OM(ee)
            }
          }(Me);
        case ve:
          return function(ee) {
            return ee.MK(RM)
          }(Me);
        case ne:
          return function(ee) {
            return {
              Ze: ZM(ee),
              Ae: xe(ee)
            }
          }(Me);
        case Ae:
          return function(ee) {
            return {
              iM: ee.bool(),
              dM: le(ee),
              mM: rM(ee),
              RM: yM(ee)
            }
          }(Me);
        default:
          throw new Error(`no reader for to-client message ${ee}`)
      }
    }

    function oe(ee) {
      return {
        entityName: ee.str()
      }
    }

    function we(ee) {
      const Me = ee.index(4);
      return 0 === Me ? ee.str() : 1 === Me ? ee.long() : 2 === Me ? ee.bool() : oe(ee)
    }

    function Je(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return ee.map(we)
      }(ee)
    }

    function Xe(ee) {
      return {
        translationKey: ee.str(),
        params: Je(ee)
      }
    }

    function le(ee) {
      return 0 === ee.index(2) ? null : ee.str()
    }

    function Ge(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return {
          color: le(ee),
          colour: le(ee),
          fontSize: le(ee)
        }
      }(ee)
    }

    function Ve(ee) {
      return {
        icon: ee.str(),
        style: Ge(ee)
      }
    }

    function ye(ee) {
      const Me = ee.index(3);
      return 0 === Me ? {
        string: ee.str()
      } : 1 === Me ? {
        styledEntityName: oe(ee)
      } : {
        styledTranslatedText: Xe(ee)
      }
    }

    function Le(ee) {
      const Me = ee.index(3);
      return 0 === Me ? null : 1 === Me ? ee.str() : ee.long()
    }

    function Ce(ee) {
      return 0 === ee.index(2) ? null : ee.float()
    }

    function We(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return {
          color: le(ee),
          colour: le(ee),
          fontWeight: Le(ee),
          fontStyle: le(ee),
          fontSize: le(ee),
          opacity: Ce(ee)
        }
      }(ee)
    }

    function Ye(ee) {
      return {
        str: ye(ee),
        style: We(ee),
        clickableUrl: le(ee)
      }
    }

    function Te(ee) {
      return ee.str()
    }

    function xe(ee) {
      return ee.MK(Te)
    }

    function He(ee) {
      return 0 === ee.index(2) ? null : xe(ee)
    }

    function qe(ee) {
      return {
        type: ee.str(),
        progress: ee.float(),
        width: le(ee),
        height: le(ee),
        colours: He(ee),
        backgroundColour: le(ee)
      }
    }

    function ze(ee) {
      return {
        type: ee.str(),
        action: ee.str(),
        style: We(ee)
      }
    }

    function pe(ee) {
      const Me = ee.index(7);
      return 0 === Me ? {
        string: ee.str()
      } : 1 === Me ? {
        entityName: oe(ee)
      } : 2 === Me ? {
        translatedText: Xe(ee)
      } : 3 === Me ? {
        styledIcon: Ve(ee)
      } : 4 === Me ? {
        je: Ye(ee)
      } : 5 === Me ? {
        styledProgressBar: qe(ee)
      } : {
        styledKeyBinding: ze(ee)
      }
    }

    function ce(ee) {
      return ee.MK(pe)
    }
    const je = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function se(ee) {
      return je[ee.index(5)]
    }

    function he(ee) {
      return 0 === ee.index(2) ? null : ee.double()
    }

    function te(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return {
          IB: he(ee),
          DB: ee.double(),
          bB: ee.double(),
          vB: ee.bool(),
          description: ce(ee),
          nB: ee.str(),
          scale: he(ee),
          rotation: he(ee)
        }
      }(ee)
    }

    function eM(ee) {
      return 0 === ee.index(2) ? null : ee.bool()
    }

    function MM(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return {
          aB: ee.double(),
          icon: ee.str(),
          label: ce(ee),
          oB: ee.bool(),
          scale: he(ee),
          rotation: he(ee),
          wB: eM(ee)
        }
      }(ee)
    }

    function PM(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return {
          IB: he(ee),
          XB: ee.double(),
          lB: ee.double(),
          GB: ee.double(),
          gravity: ee.double(),
          VB: ee.double(),
          yB: ee.double(),
          LB: ee.double(),
          vB: ee.bool(),
          description: ce(ee),
          icon: le(ee)
        }
      }(ee)
    }

    function BM(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return {
          speed: ee.double(),
          WB: ee.double(),
          label: ce(ee),
          icon: le(ee),
          scale: he(ee),
          rotation: he(ee)
        }
      }(ee)
    }

    function fM(ee) {
      return 0 === ee.index(2) ? null : ee.long()
    }

    function EM(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return {
          TB: ee.long(),
          xB: ee.double(),
          HB: ee.double(),
          qB: fM(ee),
          label: ce(ee),
          icon: le(ee)
        }
      }(ee)
    }

    function NM(ee) {
      return {
        type: se(ee),
        progressBar: te(ee),
        timedClick: MM(ee),
        gravityBar: PM(ee),
        precisionBar: BM(ee),
        rhythmClick: EM(ee)
      }
    }
    const QM = ["playerGone", "rateLimited"];

    function FM(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return QM[ee.index(2)]
      }(ee)
    }

    function gM(ee) {
      return ee.float()
    }

    function UM(ee) {
      return ee.MK(gM)
    }

    function KM(ee) {
      return 0 === ee.index(2) ? null : UM(ee)
    }

    function kM(ee) {
      return 0 === ee.index(2) ? null : ce(ee)
    }

    function iM(ee) {
      return ee.long()
    }

    function dM(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return ee.MK(iM)
      }(ee)
    }

    function mM(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return {
          NP: ee.str(),
          kP: ee.long()
        }
      }(ee)
    }

    function OM(ee) {
      const Me = ee.index(3);
      return 0 === Me ? null : 1 === Me ? ee.str() : Xe(ee)
    }

    function RM(ee) {
      return {
        XE: ee.str(),
        lE: ee.str(),
        GE: ee.str()
      }
    }

    function uM(ee) {
      return {
        Se: ee.str(),
        Ie: le(ee),
        De: le(ee),
        ne: xe(ee)
      }
    }

    function ZM(ee) {
      return ee.MK(uM)
    }

    function SM(ee) {
      return {
        OM: ee.str(),
        x: ee.long(),
        y: ee.long(),
        z: ee.long()
      }
    }

    function rM(ee) {
      return ee.MK(SM)
    }

    function IM(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return {
          LM: ee.float(),
          CM: ee.long(),
          WM: ee.long()
        }
      }(ee)
    }

    function DM(ee) {
      return {
        blockName: ee.str(),
        oM: ee.bool(),
        wM: ee.bool(),
        JM: ee.bool(),
        XM: ee.float(),
        lM: ee.float(),
        GM: ee.long(),
        VM: IM(ee)
      }
    }

    function bM(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return ee.MK(DM)
      }(ee)
    }

    function vM(ee) {
      return {
        nM: ee.str(),
        AM: bM(ee)
      }
    }

    function nM(ee) {
      return {
        blockName: ee.str(),
        frequency: ee.float()
      }
    }

    function AM(ee) {
      return ee.MK(nM)
    }

    function aM(ee) {
      return {
        xM: ee.str(),
        HM: ee.str(),
        frequency: ee.float(),
        qM: AM(ee)
      }
    }

    function oM(ee) {
      return ee.MK(aM)
    }

    function wM(ee) {
      return {
        blockName: ee.str(),
        radius: ee.long(),
        jM: ee.long(),
        SM: ee.long(),
        rM: ee.long(),
        sM: ee.float()
      }
    }

    function JM(ee) {
      return ee.MK(wM)
    }

    function XM(ee) {
      return {
        SM: ee.long(),
        rM: ee.long(),
        IM: ee.long(),
        DM: ee.bool(),
        bM: vM(ee),
        YM: oM(ee),
        pM: JM(ee)
      }
    }

    function lM(ee) {
      return ee.MK(XM)
    }

    function GM(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return {
          name: ee.str(),
          MP: le(ee)
        }
      }(ee)
    }

    function VM(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return {
          terrain: GM(ee),
          PP: JM(ee)
        }
      }(ee)
    }

    function yM(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return {
          layers: lM(ee),
          hM: VM(ee)
        }
      }(ee)
    }
  },
  43593: (ee, Me, Pe) => {
    Pe.d(Me, {
      A: () => Oe,
      C: () => ne,
      F: () => Je,
      J: () => de,
      N: () => Ge,
      Q: () => ue,
      S: () => Re,
      U: () => Ze,
      Y: () => Ie,
      c: () => fe,
      f: () => le,
      g: () => Xe,
      h: () => we,
      i: () => ie,
      k: () => me,
      l: () => ae,
      o: () => be,
      p: () => Ae,
      r: () => ve,
      s: () => De,
      v: () => oe,
      x: () => Se,
      y: () => re
    });
    var Be = Pe(3103);
    const fe = {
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
      UiRequestResp: 15,
      QteResponse: 16,
      ItemBought: 25,
      LeaderboardRequest: 40,
      UpdateNameTag: 53,
      LobbyManage: 96
    };

    function Ee(ee, Me) {
      return !ArrayBuffer.isView(ee) || ee instanceof DataView ? Array.isArray(ee) ? ee.map((ee => Me(ee))) : ee : Array.from(ee, (ee => Me(ee)))
    }

    function Ne(ee) {
      if ("string" !== typeof ee) return ee;
      for (let Me = 0; Me < ee.length; Me++) {
        const Pe = ee.charCodeAt(Me);
        if (Pe >= 55296 && Pe <= 57343) return Fe.decode(Qe.encode(ee))
      }
      return ee
    }
    const Qe = new TextEncoder,
      Fe = new TextDecoder;

    function ge(ee) {
      return ee
    }
    let Ue;

    function Ke(ee) {
      return null === ee || "object" !== typeof ee ? ee : [Ne(ee.policy), Ne(ee.Xg)]
    }

    function ke(ee) {
      return null === ee || "object" !== typeof ee ? ee : [Ee(ee.jB, ge), Ee(ee.iQ, ge)]
    }

    function ie(ee) {
      return null === (Me = ee) || "object" !== typeof Me ? Me : [Ne(Me.lN), Ne(Me.GN)];
      var Me
    }

    function de(ee) {
      return null === (Me = ee) || "object" !== typeof Me ? Me : [Me.id, Me.fU];
      var Me
    }

    function me(ee) {
      return null === (Me = ee) || "object" !== typeof Me ? Me : [Me.EE, Ne(Me.NE), Me.QE, Ne(Me.UE), Me.dE, Me.mE, Me.QU, Ne(Me.FU), Ne(Me.gU)];
      var Me
    }

    function Oe(ee) {
      return null === (Me = ee) || "object" !== typeof Me ? Me : [Ee(Me.DQ, ge), Me.bQ];
      var Me
    }

    function Re(ee) {
      return null === (Me = ee) || "object" !== typeof Me ? Me : [Ee(Me.wN, (ee => Ne(ee))), Ne(Me.JN), Me.XN];
      var Me
    }

    function ue(ee) {
      return null === (Me = ee) || "object" !== typeof Me ? Me : [Ee(Me.VN, ge), Ne(Me.yN), Ne(Me.LN), Me.CN];
      var Me
    }

    function Ze(ee) {
      return null === (Me = ee) || "object" !== typeof Me ? Me : [Ne(Me.lE), Ne(Me.GE)];
      var Me
    }

    function Se(ee) {
      return null === (Me = ee) || "object" !== typeof Me ? Me : [Ne(Me.XU)];
      var Me
    }

    function re(ee) {
      return Ne(ee)
    }

    function Ie(ee) {
      return null === (Me = ee) || "object" !== typeof Me ? Me : [Ne(Me.AU), Ne(Me.aU), Ne(Me.policy), Ne(Me.Xg), Ee(Me.oU, (ee => Ne(ee)))];
      var Me
    }

    function De(ee) {
      return Ke(ee)
    }

    function be(ee) {
      return Ke(ee)
    }

    function ve(ee) {
      return null === (Me = ee) || "object" !== typeof Me ? Me : [Ne(Me.YU)];
      var Me
    }

    function ne(ee) {
      return ee
    }

    function Ae(ee) {
      return null === (Me = ee) || "object" !== typeof Me ? Me : [Ne(Me.lU), Ne(Me.GU)];
      var Me
    }

    function ae(ee) {
      return Ne(ee)
    }

    function oe(ee) {
      return ke(ee)
    }

    function we(ee) {
      return ke(ee)
    }

    function Je(ee) {
      return null === (Me = ee) || "object" !== typeof Me ? Me : [Ne(Me.KN)];
      var Me
    }

    function Xe(ee) {
      return (Ue ??= (0, Be.f)().map((ee => ee.name)), Ue).map((Me => {
        return "string" === typeof(Pe = ee[Me]) ? Ne(Pe) : Ee(Pe, ge);
        var Pe
      }))
    }

    function le(ee) {
      return Ne(ee)
    }

    function Ge(ee) {
      return null === (Me = ee) || "object" !== typeof Me ? Me : [Me.vQ, Me.nQ, Me.AQ];
      var Me
    }
  },
  10812: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe,
      h: () => Ee
    });
    var Be = Pe(10752);
    const fe = "Air",
      Ee = Object.freeze(new Be.f(fe, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  41829: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ee,
      e: () => Qe
    });
    var Be = Pe(349),
      fe = Pe(5440);
    const Ee = new Set(fe.m),
      Ne = new Map;

    function Qe(ee, Me) {
      let Pe = Ne.get(Me);
      void 0 === Pe && (Pe = new Map, Ne.set(Me, Pe));
      let fe = Pe.get(ee);
      return void 0 === fe && (fe = `${ee}${(0,Be.q)(Me)}`, Pe.set(ee, fe)), fe
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);