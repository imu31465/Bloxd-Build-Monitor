export const id = 343;
export const ids = [343];
export const modules = {
  45066: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Ye,
      c: () => ne,
      g: () => Re
    });
    var le = je(45069),
      Me = je(6834),
      ae = je(45074);

    function Re(ee) {
      return ee.payloadKind === Me.mc.Msgpack ? (0, le.c)(ee.payload) : void 0
    }

    function ne(ee, Qe) {
      if (Qe.payloadKind === Me.mc.Bytes || Qe.payloadKind === Me.mc.MsgpackBin) return (0, ae.c)(ee, Qe.payload)
    }

    function Ye(ee) {
      return null !== ee && "object" === typeof ee
    }
  },
  45080: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Ke,
      c: () => ie,
      f: () => Ae,
      g: () => oe,
      k: () => Ne
    });
    var le = je(6834),
      Me = je(39696);
    const ae = new Map,
      Re = new Set,
      ne = new Set;
    let Ye = 0,
      re = 0;

    function oe(ee, Qe) {
      let je = ae.get(ee);
      return je || (je = new Set, ae.set(ee, je)), je.add(Qe), () => {
        je.delete(Qe)
      }
    }

    function Ke() {
      return 0 !== Ye
    }

    function ie(ee) {
      return Re.add(ee), () => {
        Re.delete(ee)
      }
    }

    function Ae(ee) {
      return ne.add(ee), () => {
        ne.delete(ee)
      }
    }
    const we = "A raw message listener threw";

    function fe(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Re;
      for (const le of Qe) try {
        le()
      } catch (je) {
        ee ? (0, Me.n)(je, we) : console.error(we, je)
      }
    }
    const Ne = {
      fire: function(ee) {
        if ("connection" === ee.type) {
          const Qe = ee.phase === le.D.Activated && ee.conn !== Ye && ee.conn > re,
            je = (ee.phase === le.D.Left || ee.phase === le.D.Closed) && ee.conn === Ye;
          return void(Qe || je ? (Ye = Qe ? ee.conn : 0, fe(!0)) : ee.phase === le.D.Resumed && 0 !== Ye && ee.conn > re && (Ye = ee.conn, fe(!0, ne)))
        }
        const Qe = ae.get(ee.Dr);
        if (Qe && ee.conn === Ye && 0 !== Ye)
          for (const le of Qe) try {
            le(ee)
          } catch (je) {
            (0, Me.n)(je, we)
          }
      },
      close: function(ee) {
        re = Math.max(re, ee, Ye), 0 !== Ye && (Ye = 0, fe(!1))
      }
    }
  },
  45069: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Me,
      d: () => oe
    });
    const le = new TextDecoder;

    function Me(ee) {
      const Qe = new ae(ee),
        je = Qe.value();
      if (Qe.at !== ee.length) throw new Error(`msgpack: ${ee.length-Qe.at} bytes after the value`);
      return je
    }
    class ae {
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
        const Qe = this.at;
        if (Qe + ee > this.bytes.length) throw new Error(`msgpack: ${ee} bytes past the end at ${Qe}`);
        return this.at = Qe + ee, Qe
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
        const Qe = this.take(8);
        return ee ? this.view.getBigInt64(Qe, !1) : this.view.getBigUint64(Qe, !1)
      }
      str(ee) {
        const Qe = this.take(ee),
          je = this.bytes;
        if (ee < 16) {
          let Me = "";
          for (let ae = Qe; ae < Qe + ee; ae++) {
            const Re = je[ae];
            if (Re >= 128) return le.decode(je.subarray(Qe, Qe + ee));
            Me += String.fromCharCode(Re)
          }
          return Me
        }
        return le.decode(je.subarray(Qe, Qe + ee))
      }
      bin(ee) {
        const Qe = this.take(ee);
        return this.bytes.subarray(Qe, Qe + ee)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(ee) {
        this.enter();
        const Qe = [];
        for (let je = 0; je < ee; je++) Qe.push(this.value());
        return this.depth--, Qe
      }
      map(ee) {
        this.enter();
        const Qe = {};
        for (let je = 0; je < ee; je++) {
          const ee = this.value(),
            je = this.value();
          Qe["__proto__" === ee ? "__proto_" : String(ee)] = je
        }
        return this.depth--, Qe
      }
      ext(ee) {
        const Qe = this.view.getInt8(this.take(1)),
          je = this.take(ee);
        if (0 !== Qe) {
          if (-1 === Qe) {
            if (1 === ee) return new Date(NaN);
            if (4 === ee) return new Date(1e3 * this.view.getUint32(je, !1));
            if (8 === ee) {
              const ee = this.view.getUint32(je, !1),
                Qe = ee >>> 2,
                le = 4294967296 * (3 & ee) + this.view.getUint32(je + 4, !1);
              return new Date(1e3 * le + Qe / 1e6)
            }
            if (12 === ee) {
              const ee = this.view.getUint32(je, !1),
                Qe = 4294967296 * this.view.getInt32(je + 4, !1) + this.view.getUint32(je + 8, !1);
              return new Date(1e3 * Qe + ee / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${Qe} of ${ee} bytes`)
        }
      }
    }
    const Re = new TextEncoder,
      ne = -(2n ** 63n),
      Ye = 2n ** 63n - 1n,
      re = 2n ** 64n - 1n;

    function oe(ee) {
      const Qe = new Ke;
      return Qe.value(ee, 0), Qe.bytes()
    }
    class Ke {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(ee, Qe) {
        if (Qe > 512) throw new Error("msgpack: nested too deep");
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
              for (const je of ee) this.value(je, Qe + 1)
            } else {
              var je, le;
              if (Object.getPrototypeOf(ee) !== Object.prototype && null !== Object.getPrototypeOf(ee)) throw new Error(`msgpack: can't encode a ${null!==(je=null===(le=ee.constructor)||void 0===le?void 0:le.name)&&void 0!==je?je:"object"}`);
              {
                const je = Object.keys(ee);
                this.head(je.length, 222, 128, 222, 223);
                for (const le of je) this.string(le), this.value(ee[le], Qe + 1)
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
        const Qe = ee >= ne && ee <= Ye;
        if (!Qe && (ee < 0n || ee > re)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(Qe ? 211 : 207), this.room(8), Qe ? this.view.setBigInt64(this.at, ee, !1) : this.view.setBigUint64(this.at, ee, !1), this.at += 8
      }
      string(ee) {
        const Qe = Re.encode(ee);
        this.head(Qe.length, 217, 160, 218, 219), this.room(Qe.length), this.buf.set(Qe, this.at), this.at += Qe.length
      }
      head(ee, Qe, je, le, Me) {
        je >= 0 && ee < (160 === je ? 32 : 16) ? this.u8(je | ee) : Qe !== le && ee < 256 ? (this.u8(Qe), this.u8(ee)) : ee < 65536 ? (this.u8(le), this.u16(ee)) : (this.u8(Me), this.u32(ee))
      }
      room(ee) {
        if (this.at + ee <= this.buf.length) return;
        let Qe = 2 * this.buf.length;
        for (; Qe < this.at + ee;) Qe *= 2;
        const je = new Uint8Array(Qe);
        je.set(this.buf.subarray(0, this.at)), this.buf = je, this.view = new DataView(je.buffer)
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
  45074: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Re
    });
    var le = je(45057);
    const Me = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class ae {
      constructor(ee) {
        this.buf = ee, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let ee = this.u8(),
          Qe = 127 & ee,
          je = 128;
        for (; 128 & ee;) {
          if (je > 2 ** 63) throw new RangeError("avro: varint too long");
          ee = this.u8(), Qe += (127 & ee) * je, je *= 128
        }
        return Qe % 2 === 1 ? -(Qe + 1) / 2 : Qe / 2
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
          Qe = this.take(ee),
          je = Qe + ee;
        if (ee <= 32) {
          let ee = "";
          for (let le = Qe; le < je; le++) {
            const ae = this.buf[le];
            if (ae >= 128) return Me.decode(this.buf.subarray(Qe, je));
            ee += String.fromCharCode(ae)
          }
          return ee
        }
        return Me.decode(this.buf.subarray(Qe, je))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(ee) {
        const Qe = this.take(ee);
        return this.buf.slice(Qe, Qe + ee)
      }
      index(ee) {
        const Qe = this.long();
        if (!(Qe >= 0 && Qe < ee)) throw new RangeError(`avro: index ${Qe} of ${ee}`);
        return Qe
      }
      mK(ee) {
        const Qe = [];
        for (let je = this.long(); 0 !== je; je = this.long()) {
          je = this.block(je);
          for (let le = 0; le < je; le++) Qe.push(ee(this))
        }
        return Qe
      }
      map(ee) {
        const Qe = {};
        for (let je = this.long(); 0 !== je; je = this.long()) {
          je = this.block(je);
          for (let le = 0; le < je; le++) {
            Qe[this.str()] = ee(this)
          }
        }
        return Qe
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(ee) {
        let Qe = ee;
        if (Qe < 0 && (Qe = -Qe, this.long()), Qe > this.buf.length - this.at) throw new RangeError(`avro: block of ${Qe} items in ${this.buf.length-this.at} bytes`);
        return Qe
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
        const Qe = this.at;
        if (ee > this.buf.length - Qe) throw new RangeError("avro: truncated");
        return this.at = Qe + ee, Qe
      }
    }

    function Re(ee, Qe) {
      const je = new ae(Qe),
        Me = (0, le.nb)(ee, je);
      return je.end(), Me
    }
  },
  45057: (ee, Qe, je) => {
    je.d(Qe, {
      C: () => Re,
      F: () => te,
      J: () => Me,
      N: () => ne,
      P: () => Ae,
      R: () => Fe,
      T: () => Ge,
      W: () => Se,
      Y: () => oe,
      _: () => Ke,
      bb: () => ge,
      e: () => ve,
      f: () => Ne,
      fb: () => we,
      gb: () => pe,
      i: () => Pe,
      j: () => me,
      k: () => he,
      kb: () => fe,
      lb: () => Ye,
      n: () => le,
      nb: () => Be,
      r: () => ae,
      u: () => ce,
      x: () => ie,
      z: () => re
    });
    const le = 2,
      Me = 12,
      ae = 27,
      Re = 40,
      ne = 52,
      Ye = 59,
      re = 63,
      oe = 83,
      Ke = 84,
      ie = 89,
      Ae = 91,
      we = 93,
      fe = 94,
      Ne = 95,
      Pe = 97,
      me = 101,
      pe = 102,
      ce = 73,
      ve = 16,
      Se = 86,
      he = 60,
      Ge = 17,
      Fe = 56,
      ge = 100,
      te = 81;

    function Be(ee, Qe) {
      switch (ee) {
        case le:
          return function(ee) {
            return {
              je: Ee(ee),
              Re: ee.float(),
              ne: ee.long()
            }
          }(Qe);
        case Me:
          return function(ee) {
            return {
              WQ: qe(ee),
              CQ: qe(ee)
            }
          }(Qe);
        case ae:
          return function(ee) {
            return {
              yQ: ee.bool(),
              IQ: qe(ee)
            }
          }(Qe);
        case Re:
          return Qe.str();
        case ne:
          return function(ee) {
            return {
              id: ee.long(),
              GM: RQ(ee)
            }
          }(Qe);
        case Ye:
          return function(ee) {
            return {
              Gl: qe(ee),
              Fl: YQ(ee)
            }
          }(Qe);
        case re:
          return Qe.str();
        case oe:
        case Ke:
          return Qe.long();
        case ie:
          return function(ee) {
            return {
              eQ: ee.long(),
              QQ: ee.bool(),
              jQ: ee.float()
            }
          }(Qe);
        case Ae:
          return Qe.long();
        case we:
          return function(ee) {
            return {
              dQ: ee.bool(),
              kQ: KQ(ee)
            }
          }(Qe);
        case fe:
          return function(ee) {
            return {
              id: ee.str(),
              position: oQ(ee),
              sa: iQ(ee),
              style: He(ee),
              da: ee.bool()
            }
          }(Qe);
        case Ne:
          return function(ee) {
            return {
              id: qe(ee)
            }
          }(Qe);
        case Pe:
          return function(ee) {
            return {
              vj: ee.long(),
              Sj: ee.str(),
              hj: MQ(ee),
              Gj: MQ(ee),
              Fj: qe(ee),
              gj: qe(ee),
              tj: qe(ee),
              Bj: qe(ee),
              zj: qe(ee),
              Lj: MQ(ee),
              Tj: MQ(ee),
              Uj: qe(ee),
              qj: qe(ee),
              Jj: qe(ee)
            }
          }(Qe);
        case me:
          return Qe.str();
        case pe:
          return Qe.long();
        case ce:
          return function(ee) {
            return {
              RQ: ee.long(),
              nQ: ee.str(),
              YQ: ee.float()
            }
          }(Qe);
        case ve:
          return function(ee) {
            return {
              Ta: ee.bool(),
              Ua: qe(ee),
              qa: ee.str(),
              Ja: wQ(ee),
              Wa: wQ(ee),
              Ca: ee.bool(),
              ya: ee.long(),
              Ia: fQ(ee)
            }
          }(Qe);
        case Se:
          return function(ee) {
            return {
              Wj: qe(ee)
            }
          }(Qe);
        case he:
          return function(ee) {
            return {
              DQ: ee.str(),
              ej: ee.str(),
              Qj: NQ(ee),
              jj: ee.str(),
              lj: Ze(ee),
              Mj: ee.float()
            }
          }(Qe);
        case Ge:
          return function(ee) {
            return {
              DQ: ee.str(),
              ej: ee.str(),
              Qj: NQ(ee)
            }
          }(Qe);
        case Fe:
          return function(ee) {
            return ee.mK(PQ)
          }(Qe);
        case ge:
          return function(ee) {
            return {
              Ye: pQ(ee),
              fe: de(ee)
            }
          }(Qe);
        case te:
          return function(ee) {
            return {
              Jl: ee.bool(),
              Wl: qe(ee),
              Cl: vQ(ee),
              Il: CQ(ee)
            }
          }(Qe);
        default:
          throw new Error(`no reader for to-client message ${ee}`)
      }
    }

    function ze(ee) {
      return {
        entityName: ee.str()
      }
    }

    function Le(ee) {
      const Qe = ee.index(4);
      return 0 === Qe ? ee.str() : 1 === Qe ? ee.long() : 2 === Qe ? ee.bool() : ze(ee)
    }

    function Te(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return ee.map(Le)
      }(ee)
    }

    function Ue(ee) {
      return {
        translationKey: ee.str(),
        params: Te(ee)
      }
    }

    function qe(ee) {
      return 0 === ee.index(2) ? null : ee.str()
    }

    function Je(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return {
          color: qe(ee),
          colour: qe(ee),
          fontSize: qe(ee)
        }
      }(ee)
    }

    function We(ee) {
      return {
        icon: ee.str(),
        style: Je(ee)
      }
    }

    function Ce(ee) {
      const Qe = ee.index(3);
      return 0 === Qe ? {
        string: ee.str()
      } : 1 === Qe ? {
        styledEntityName: ze(ee)
      } : {
        styledTranslatedText: Ue(ee)
      }
    }

    function ye(ee) {
      const Qe = ee.index(3);
      return 0 === Qe ? null : 1 === Qe ? ee.str() : ee.long()
    }

    function Ie(ee) {
      return 0 === ee.index(2) ? null : ee.float()
    }

    function He(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return {
          color: qe(ee),
          colour: qe(ee),
          fontWeight: ye(ee),
          fontStyle: qe(ee),
          fontSize: qe(ee),
          opacity: Ie(ee)
        }
      }(ee)
    }

    function se(ee) {
      return {
        str: Ce(ee),
        style: He(ee),
        clickableUrl: qe(ee)
      }
    }

    function be(ee) {
      return ee.str()
    }

    function de(ee) {
      return ee.mK(be)
    }

    function ke(ee) {
      return 0 === ee.index(2) ? null : de(ee)
    }

    function Oe(ee) {
      return {
        type: ee.str(),
        progress: ee.float(),
        width: qe(ee),
        height: qe(ee),
        colours: ke(ee),
        backgroundColour: qe(ee)
      }
    }

    function Xe(ee) {
      return {
        type: ee.str(),
        action: ee.str(),
        style: He(ee)
      }
    }

    function xe(ee) {
      const Qe = ee.index(7);
      return 0 === Qe ? {
        string: ee.str()
      } : 1 === Qe ? {
        entityName: ze(ee)
      } : 2 === Qe ? {
        translatedText: Ue(ee)
      } : 3 === Qe ? {
        styledIcon: We(ee)
      } : 4 === Qe ? {
        Me: se(ee)
      } : 5 === Qe ? {
        styledProgressBar: Oe(ee)
      } : {
        styledKeyBinding: Xe(ee)
      }
    }

    function Ee(ee) {
      return ee.mK(xe)
    }
    const Ve = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function ue(ee) {
      return Ve[ee.index(5)]
    }

    function Ze(ee) {
      return 0 === ee.index(2) ? null : ee.double()
    }

    function De(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return {
          BM: Ze(ee),
          zM: ee.double(),
          LM: ee.double(),
          TM: ee.bool(),
          description: Ee(ee),
          UM: ee.str(),
          scale: Ze(ee),
          rotation: Ze(ee)
        }
      }(ee)
    }

    function eQ(ee) {
      return 0 === ee.index(2) ? null : ee.bool()
    }

    function QQ(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return {
          JM: ee.double(),
          icon: ee.str(),
          label: Ee(ee),
          WM: ee.bool(),
          scale: Ze(ee),
          rotation: Ze(ee),
          CM: eQ(ee)
        }
      }(ee)
    }

    function jQ(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return {
          BM: Ze(ee),
          IM: ee.double(),
          HM: ee.double(),
          sM: ee.double(),
          gravity: ee.double(),
          bM: ee.double(),
          dM: ee.double(),
          kM: ee.double(),
          TM: ee.bool(),
          description: Ee(ee),
          icon: qe(ee)
        }
      }(ee)
    }

    function lQ(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return {
          speed: ee.double(),
          XM: ee.double(),
          label: Ee(ee),
          icon: qe(ee),
          scale: Ze(ee),
          rotation: Ze(ee)
        }
      }(ee)
    }

    function MQ(ee) {
      return 0 === ee.index(2) ? null : ee.long()
    }

    function aQ(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return {
          EM: ee.long(),
          VM: ee.double(),
          uM: ee.double(),
          ZM: MQ(ee),
          label: Ee(ee),
          icon: qe(ee)
        }
      }(ee)
    }

    function RQ(ee) {
      return {
        type: ue(ee),
        progressBar: De(ee),
        timedClick: QQ(ee),
        gravityBar: jQ(ee),
        precisionBar: lQ(ee),
        rhythmClick: aQ(ee)
      }
    }
    const nQ = ["playerGone", "rateLimited"];

    function YQ(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return nQ[ee.index(2)]
      }(ee)
    }

    function rQ(ee) {
      return ee.float()
    }

    function oQ(ee) {
      return ee.mK(rQ)
    }

    function KQ(ee) {
      return 0 === ee.index(2) ? null : oQ(ee)
    }

    function iQ(ee) {
      return 0 === ee.index(2) ? null : Ee(ee)
    }

    function AQ(ee) {
      return ee.long()
    }

    function wQ(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return ee.mK(AQ)
      }(ee)
    }

    function fQ(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return {
          la: ee.str(),
          ra: ee.long()
        }
      }(ee)
    }

    function NQ(ee) {
      const Qe = ee.index(3);
      return 0 === Qe ? null : 1 === Qe ? ee.str() : Ue(ee)
    }

    function PQ(ee) {
      return {
        Tl: ee.str(),
        Ul: ee.str(),
        ql: ee.str()
      }
    }

    function mQ(ee) {
      return {
        oe: ee.str(),
        Ke: qe(ee),
        ie: qe(ee),
        Ae: de(ee)
      }
    }

    function pQ(ee) {
      return ee.mK(mQ)
    }

    function cQ(ee) {
      return {
        yl: ee.str(),
        x: ee.long(),
        y: ee.long(),
        z: ee.long()
      }
    }

    function vQ(ee) {
      return ee.mK(cQ)
    }

    function SQ(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return {
          RM: ee.float(),
          nM: ee.long(),
          YM: ee.long()
        }
      }(ee)
    }

    function hQ(ee) {
      return {
        blockName: ee.str(),
        Zl: ee.bool(),
        Dl: ee.bool(),
        eM: ee.bool(),
        QM: ee.float(),
        jM: ee.float(),
        lM: ee.long(),
        MM: SQ(ee)
      }
    }

    function GQ(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return ee.mK(hQ)
      }(ee)
    }

    function FQ(ee) {
      return {
        El: ee.str(),
        Vl: GQ(ee)
      }
    }

    function gQ(ee) {
      return {
        blockName: ee.str(),
        frequency: ee.float()
      }
    }

    function tQ(ee) {
      return ee.mK(gQ)
    }

    function BQ(ee) {
      return {
        KM: ee.str(),
        iM: ee.str(),
        frequency: ee.float(),
        AM: tQ(ee)
      }
    }

    function zQ(ee) {
      return ee.mK(BQ)
    }

    function LQ(ee) {
      return {
        blockName: ee.str(),
        radius: ee.long(),
        PM: ee.long(),
        bl: ee.long(),
        dl: ee.long(),
        mM: ee.float()
      }
    }

    function TQ(ee) {
      return ee.mK(LQ)
    }

    function UQ(ee) {
      return {
        bl: ee.long(),
        dl: ee.long(),
        kl: ee.long(),
        Ol: ee.bool(),
        Xl: FQ(ee),
        rM: zQ(ee),
        fM: TQ(ee)
      }
    }

    function qQ(ee) {
      return ee.mK(UQ)
    }

    function JQ(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return {
          name: ee.str(),
          SM: qe(ee)
        }
      }(ee)
    }

    function WQ(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return {
          terrain: JQ(ee),
          hM: TQ(ee)
        }
      }(ee)
    }

    function CQ(ee) {
      return 0 === ee.index(2) ? null : function(ee) {
        return {
          layers: qQ(ee),
          pM: WQ(ee)
        }
      }(ee)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);