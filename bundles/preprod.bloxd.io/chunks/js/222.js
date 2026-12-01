export const id = 222;
export const ids = [222];
export const modules = {
  43383: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => KF,
      f: () => tF,
      i: () => WF
    });
    var HF = pF(43390),
      oF = pF(6064),
      vF = pF(43399);

    function WF(FF) {
      return FF.payloadKind === oF.oc.Msgpack ? (0, HF.d)(FF.payload) : void 0
    }

    function tF(FF, jF) {
      if (jF.payloadKind === oF.oc.Bytes || jF.payloadKind === oF.oc.MsgpackBin) return (0, vF.b)(FF, jF.payload)
    }

    function KF(FF) {
      return null !== FF && "object" === typeof FF
    }
  },
  43407: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => qF,
      e: () => gF,
      i: () => iF,
      m: () => CF,
      n: () => ZF
    });
    var HF = pF(6064),
      oF = pF(38551);
    const vF = new Map,
      WF = new Set,
      tF = new Set;
    let KF = 0,
      zF = 0;

    function CF(FF, jF) {
      let pF = vF.get(FF);
      return pF || (pF = new Set, vF.set(FF, pF)), pF.add(jF), () => {
        pF.delete(jF)
      }
    }

    function qF() {
      return 0 !== KF
    }

    function gF(FF) {
      return WF.add(FF), () => {
        WF.delete(FF)
      }
    }

    function iF(FF) {
      return tF.add(FF), () => {
        tF.delete(FF)
      }
    }
    const lF = "A raw message listener threw";

    function sF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WF;
      for (const HF of jF) try {
        HF()
      } catch (pF) {
        FF ? (0, oF.i)(pF, lF) : console.error(lF, pF)
      }
    }
    const ZF = {
      fire: function(FF) {
        if ("connection" === FF.type) {
          const jF = FF.phase === HF.B.Activated && FF.conn !== KF && FF.conn > zF,
            pF = (FF.phase === HF.B.Left || FF.phase === HF.B.Closed) && FF.conn === KF;
          return void(jF || pF ? (KF = jF ? FF.conn : 0, sF(!0)) : FF.phase === HF.B.Resumed && 0 !== KF && FF.conn > zF && (KF = FF.conn, sF(!0, tF)))
        }
        const jF = vF.get(FF.fW);
        if (jF && FF.conn === KF && 0 !== KF)
          for (const HF of jF) try {
            HF(FF)
          } catch (pF) {
            (0, oF.i)(pF, lF)
          }
      },
      close: function(FF) {
        zF = Math.max(zF, FF, KF), 0 !== KF && (KF = 0, sF(!1))
      }
    }
  },
  43375: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => zF,
      e: () => KF,
      i: () => tF
    });
    var HF = pF(1404),
      oF = pF(43346);
    const vF = new TextDecoder,
      WF = new TextEncoder;

    function tF(FF, jF) {
      const pF = FF.queries.entityName(jF);
      if (pF === oF.Uc) return;
      const WF = FF.memoryData(FF.scratch(), 4 + pF, 4, "entity_name's answer");
      if (!WF) return;
      const tF = WF.getUint32(0, !0),
        KF = vF.decode(new Uint8Array(WF.buffer, WF.byteOffset + 4, pF));
      return (0, HF.b)(KF, !1, tF === oF.fe ? null : tF)
    }

    function KF(FF, jF, pF) {
      const HF = WF.encode(pF);
      if (HF.length > oF.Mb) return !1;
      const vF = FF.memoryView(Uint8Array, FF.scratch(), HF.length, "has_effect's name");
      return !!vF && (vF.set(HF), 1 === FF.queries.hasEffect(jF, HF.length))
    }

    function zF(FF, jF, pF, HF) {
      const WF = FF.queries.blockData(jF, pF, HF);
      if (WF === oF.Uc) return;
      const tF = FF.memoryView(Uint8Array, FF.scratch(), WF, "block_data's answer");
      return tF ? JSON.parse(vF.decode(tF)) : void 0
    }
  },
  43390: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => oF,
      g: () => CF
    });
    const HF = new TextDecoder;

    function oF(FF) {
      const jF = new vF(FF),
        pF = jF.value();
      if (jF.at !== FF.length) throw new Error(`msgpack: ${FF.length-jF.at} bytes after the value`);
      return pF
    }
    class vF {
      constructor(FF) {
        this.bytes = FF, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(FF.buffer, FF.byteOffset, FF.byteLength)
      }
      value() {
        const FF = this.u8();
        if (FF <= 127) return FF;
        if (FF >= 224) return FF - 256;
        if (FF >= 128 && FF <= 143) return this.map(15 & FF);
        if (FF >= 144 && FF <= 159) return this.array(15 & FF);
        if (FF >= 160 && FF <= 191) return this.str(31 & FF);
        switch (FF) {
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
            throw new Error(`msgpack: unknown byte 0x${FF.toString(16)} at ${this.at-1}`)
        }
      }
      take(FF) {
        const jF = this.at;
        if (jF + FF > this.bytes.length) throw new Error(`msgpack: ${FF} bytes past the end at ${jF}`);
        return this.at = jF + FF, jF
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
      int64(FF) {
        const jF = this.take(8);
        return FF ? this.view.getBigInt64(jF, !1) : this.view.getBigUint64(jF, !1)
      }
      str(FF) {
        const jF = this.take(FF),
          pF = this.bytes;
        if (FF < 16) {
          let oF = "";
          for (let vF = jF; vF < jF + FF; vF++) {
            const WF = pF[vF];
            if (WF >= 128) return HF.decode(pF.subarray(jF, jF + FF));
            oF += String.fromCharCode(WF)
          }
          return oF
        }
        return HF.decode(pF.subarray(jF, jF + FF))
      }
      bin(FF) {
        const jF = this.take(FF);
        return this.bytes.subarray(jF, jF + FF)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(FF) {
        this.enter();
        const jF = [];
        for (let pF = 0; pF < FF; pF++) jF.push(this.value());
        return this.depth--, jF
      }
      map(FF) {
        this.enter();
        const jF = {};
        for (let pF = 0; pF < FF; pF++) {
          const FF = this.value(),
            pF = this.value();
          jF["__proto__" === FF ? "__proto_" : String(FF)] = pF
        }
        return this.depth--, jF
      }
      ext(FF) {
        const jF = this.view.getInt8(this.take(1)),
          pF = this.take(FF);
        if (0 !== jF) {
          if (-1 === jF) {
            if (1 === FF) return new Date(NaN);
            if (4 === FF) return new Date(1e3 * this.view.getUint32(pF, !1));
            if (8 === FF) {
              const FF = this.view.getUint32(pF, !1),
                jF = FF >>> 2,
                HF = 4294967296 * (3 & FF) + this.view.getUint32(pF + 4, !1);
              return new Date(1e3 * HF + jF / 1e6)
            }
            if (12 === FF) {
              const FF = this.view.getUint32(pF, !1),
                jF = 4294967296 * this.view.getInt32(pF + 4, !1) + this.view.getUint32(pF + 8, !1);
              return new Date(1e3 * jF + FF / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${jF} of ${FF} bytes`)
        }
      }
    }
    const WF = new TextEncoder,
      tF = -(2n ** 63n),
      KF = 2n ** 63n - 1n,
      zF = 2n ** 64n - 1n;

    function CF(FF) {
      const jF = new qF;
      return jF.value(FF, 0), jF.bytes()
    }
    class qF {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(FF, jF) {
        if (jF > 512) throw new Error("msgpack: nested too deep");
        switch (typeof FF) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(FF ? 195 : 194);
          case "number":
            return void this.number(FF);
          case "bigint":
            return void this.bigint(FF);
          case "string":
            return void this.string(FF);
          case "object":
            if (null === FF) this.u8(192);
            else if (FF instanceof Uint8Array) this.head(FF.length, 196, -1, 197, 198), this.room(FF.length), this.buf.set(FF, this.at), this.at += FF.length;
            else if (Array.isArray(FF)) {
              this.head(FF.length, 220, 144, 220, 221);
              for (const pF of FF) this.value(pF, jF + 1)
            } else {
              var pF, HF;
              if (Object.getPrototypeOf(FF) !== Object.prototype && null !== Object.getPrototypeOf(FF)) throw new Error(`msgpack: can't encode a ${null!==(pF=null===(HF=FF.constructor)||void 0===HF?void 0:HF.name)&&void 0!==pF?pF:"object"}`);
              {
                const pF = Object.keys(FF);
                this.head(pF.length, 222, 128, 222, 223);
                for (const HF of pF) this.string(HF), this.value(FF[HF], jF + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof FF)
        }
      }
      number(FF) {
        Number.isInteger(FF) && FF >= -2147483648 && FF <= 4294967295 ? FF >= 0 ? FF < 128 ? this.u8(FF) : FF < 256 ? (this.u8(204), this.u8(FF)) : FF < 65536 ? (this.u8(205), this.u16(FF)) : (this.u8(206), this.u32(FF)) : FF >= -32 ? this.u8(FF + 256) : FF >= -128 ? (this.u8(208), this.u8(FF + 256)) : FF >= -32768 ? (this.u8(209), this.u16(FF + 65536)) : (this.u8(210), this.u32(FF >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, FF, !1), this.at += 8)
      }
      bigint(FF) {
        const jF = FF >= tF && FF <= KF;
        if (!jF && (FF < 0n || FF > zF)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(jF ? 211 : 207), this.room(8), jF ? this.view.setBigInt64(this.at, FF, !1) : this.view.setBigUint64(this.at, FF, !1), this.at += 8
      }
      string(FF) {
        const jF = WF.encode(FF);
        this.head(jF.length, 217, 160, 218, 219), this.room(jF.length), this.buf.set(jF, this.at), this.at += jF.length
      }
      head(FF, jF, pF, HF, oF) {
        pF >= 0 && FF < (160 === pF ? 32 : 16) ? this.u8(pF | FF) : jF !== HF && FF < 256 ? (this.u8(jF), this.u8(FF)) : FF < 65536 ? (this.u8(HF), this.u16(FF)) : (this.u8(oF), this.u32(FF))
      }
      room(FF) {
        if (this.at + FF <= this.buf.length) return;
        let jF = 2 * this.buf.length;
        for (; jF < this.at + FF;) jF *= 2;
        const pF = new Uint8Array(jF);
        pF.set(this.buf.subarray(0, this.at)), this.buf = pF, this.view = new DataView(pF.buffer)
      }
      u8(FF) {
        this.room(1), this.buf[this.at++] = FF
      }
      u16(FF) {
        this.room(2), this.view.setUint16(this.at, FF, !1), this.at += 2
      }
      u32(FF) {
        this.room(4), this.view.setUint32(this.at, FF, !1), this.at += 4
      }
    }
  },
  43399: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => WF
    });
    var HF = pF(43381);
    const oF = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class vF {
      constructor(FF) {
        this.buf = FF, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let FF = this.u8(),
          jF = 127 & FF,
          pF = 128;
        for (; 128 & FF;) {
          if (pF > 2 ** 63) throw new RangeError("avro: varint too long");
          FF = this.u8(), jF += (127 & FF) * pF, pF *= 128
        }
        return jF % 2 === 1 ? -(jF + 1) / 2 : jF / 2
      }
      float() {
        const FF = this.take(4);
        return this.floats().getFloat32(FF, !0)
      }
      double() {
        const FF = this.take(8);
        return this.floats().getFloat64(FF, !0)
      }
      str() {
        const FF = this.size(),
          jF = this.take(FF),
          pF = jF + FF;
        if (FF <= 32) {
          let FF = "";
          for (let HF = jF; HF < pF; HF++) {
            const vF = this.buf[HF];
            if (vF >= 128) return oF.decode(this.buf.subarray(jF, pF));
            FF += String.fromCharCode(vF)
          }
          return FF
        }
        return oF.decode(this.buf.subarray(jF, pF))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(FF) {
        const jF = this.take(FF);
        return this.buf.slice(jF, jF + FF)
      }
      index(FF) {
        const jF = this.long();
        if (!(jF >= 0 && jF < FF)) throw new RangeError(`avro: index ${jF} of ${FF}`);
        return jF
      }
      zq(FF) {
        const jF = [];
        for (let pF = this.long(); 0 !== pF; pF = this.long()) {
          pF = this.block(pF);
          for (let HF = 0; HF < pF; HF++) jF.push(FF(this))
        }
        return jF
      }
      map(FF) {
        const jF = {};
        for (let pF = this.long(); 0 !== pF; pF = this.long()) {
          pF = this.block(pF);
          for (let HF = 0; HF < pF; HF++) {
            jF[this.str()] = FF(this)
          }
        }
        return jF
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(FF) {
        let jF = FF;
        if (jF < 0 && (jF = -jF, this.long()), jF > this.buf.length - this.at) throw new RangeError(`avro: block of ${jF} items in ${this.buf.length-this.at} bytes`);
        return jF
      }
      floats() {
        return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
      }
      size() {
        const FF = this.long();
        if (FF < 0) throw new RangeError(`avro: length ${FF}`);
        return FF
      }
      u8() {
        const FF = this.buf[this.at];
        if (void 0 === FF) throw new RangeError("avro: truncated");
        return this.at++, FF
      }
      take(FF) {
        const jF = this.at;
        if (FF > this.buf.length - jF) throw new RangeError("avro: truncated");
        return this.at = jF + FF, jF
      }
    }

    function WF(FF, jF) {
      const pF = new vF(jF),
        oF = (0, HF.hb)(FF, pF);
      return pF.end(), oF
    }
  },
  43381: (FF, jF, pF) => {
    pF.d(jF, {
      $: () => RF,
      D: () => mF,
      H: () => oF,
      J: () => tF,
      M: () => iF,
      O: () => XF,
      P: () => YF,
      S: () => bF,
      T: () => CF,
      U: () => qF,
      V: () => QF,
      Z: () => lF,
      d: () => hF,
      db: () => sF,
      e: () => ZF,
      eb: () => KF,
      f: () => yF,
      hb: () => IF,
      i: () => JF,
      k: () => OF,
      m: () => HF,
      n: () => vF,
      r: () => DF,
      v: () => gF,
      w: () => zF,
      z: () => WF
    });
    const HF = 2,
      oF = 12,
      vF = 27,
      WF = 40,
      tF = 52,
      KF = 59,
      zF = 63,
      CF = 83,
      qF = 84,
      gF = 89,
      iF = 91,
      lF = 93,
      sF = 94,
      ZF = 95,
      yF = 97,
      JF = 101,
      RF = 102,
      DF = 73,
      hF = 16,
      bF = 86,
      OF = 60,
      YF = 17,
      XF = 56,
      QF = 100,
      mF = 81;

    function IF(FF, jF) {
      switch (FF) {
        case HF:
          return function(FF) {
            return {
              UF: uF(FF),
              SF: FF.float(),
              wF: FF.long()
            }
          }(jF);
        case oF:
          return function(FF) {
            return {
              kj: fF(FF),
              Pj: fF(FF)
            }
          }(jF);
        case vF:
          return function(FF) {
            return {
              fF: FF.bool(),
              aF: fF(FF)
            }
          }(jF);
        case WF:
          return jF.str();
        case tF:
          return function(FF) {
            return {
              id: FF.long(),
              gH: Wj(FF)
            }
          }(jF);
        case KF:
          return function(FF) {
            return {
              Lv: fF(FF),
              xv: Kj(FF)
            }
          }(jF);
        case zF:
          return jF.str();
        case CF:
        case qF:
          return jF.long();
        case gF:
          return function(FF) {
            return {
              Tp: FF.long(),
              Lp: FF.bool(),
              xp: FF.float()
            }
          }(jF);
        case iF:
          return jF.long();
        case lF:
          return function(FF) {
            return {
              PF: FF.bool(),
              NF: qj(FF)
            }
          }(jF);
        case sF:
          return function(FF) {
            return {
              id: FF.str(),
              position: Cj(FF),
              ov: gj(FF),
              style: BF(FF),
              Wv: FF.bool()
            }
          }(jF);
        case ZF:
          return function(FF) {
            return {
              id: fF(FF)
            }
          }(jF);
        case yF:
          return function(FF) {
            return {
              tv: FF.long(),
              Kv: FF.str(),
              zv: oj(FF),
              Cv: oj(FF),
              qv: fF(FF),
              gv: fF(FF),
              iv: fF(FF),
              lv: fF(FF),
              sv: fF(FF),
              Zv: oj(FF),
              yv: oj(FF),
              Jv: fF(FF),
              Rv: fF(FF),
              Dv: fF(FF)
            }
          }(jF);
        case JF:
          return jF.str();
        case RF:
          return jF.long();
        case DF:
          return function(FF) {
            return {
              pj: FF.long(),
              Hj: FF.str(),
              oj: FF.float()
            }
          }(jF);
        case hF:
          return function(FF) {
            return {
              UH: FF.bool(),
              eH: fF(FF),
              GH: FF.str(),
              SH: lj(FF),
              wH: lj(FF),
              cH: FF.bool(),
              uH: FF.long(),
              rH: sj(FF)
            }
          }(jF);
        case bF:
          return function(FF) {
            return {
              hv: fF(FF)
            }
          }(jF);
        case OF:
          return function(FF) {
            return {
              CF: FF.str(),
              qF: FF.str(),
              gF: Zj(FF),
              iF: FF.str(),
              lF: PF(FF),
              sF: FF.float()
            }
          }(jF);
        case YF:
          return function(FF) {
            return {
              CF: FF.str(),
              qF: FF.str(),
              gF: Zj(FF)
            }
          }(jF);
        case XF:
          return function(FF) {
            return FF.zq(yj)
          }(jF);
        case QF:
          return function(FF) {
            return {
              JF: Rj(FF),
              YF: eF(FF)
            }
          }(jF);
        case mF:
          return function(FF) {
            return {
              tj: FF.bool(),
              Kj: fF(FF),
              zj: hj(FF),
              qj: Ej(FF)
            }
          }(jF);
        default:
          throw new Error(`no reader for to-client message ${FF}`)
      }
    }

    function MF(FF) {
      return {
        entityName: FF.str()
      }
    }

    function TF(FF) {
      const jF = FF.index(4);
      return 0 === jF ? FF.str() : 1 === jF ? FF.long() : 2 === jF ? FF.bool() : MF(FF)
    }

    function LF(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return FF.map(TF)
      }(FF)
    }

    function xF(FF) {
      return {
        translationKey: FF.str(),
        params: LF(FF)
      }
    }

    function fF(FF) {
      return 0 === FF.index(2) ? null : FF.str()
    }

    function aF(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return {
          color: fF(FF),
          colour: fF(FF),
          fontSize: fF(FF)
        }
      }(FF)
    }

    function VF(FF) {
      return {
        icon: FF.str(),
        style: aF(FF)
      }
    }

    function EF(FF) {
      const jF = FF.index(3);
      return 0 === jF ? {
        string: FF.str()
      } : 1 === jF ? {
        styledEntityName: MF(FF)
      } : {
        styledTranslatedText: xF(FF)
      }
    }

    function dF(FF) {
      const jF = FF.index(3);
      return 0 === jF ? null : 1 === jF ? FF.str() : FF.long()
    }

    function nF(FF) {
      return 0 === FF.index(2) ? null : FF.float()
    }

    function BF(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return {
          color: fF(FF),
          colour: fF(FF),
          fontWeight: dF(FF),
          fontStyle: fF(FF),
          fontSize: fF(FF),
          opacity: nF(FF)
        }
      }(FF)
    }

    function AF(FF) {
      return {
        str: EF(FF),
        style: BF(FF),
        clickableUrl: fF(FF)
      }
    }

    function UF(FF) {
      return FF.str()
    }

    function eF(FF) {
      return FF.zq(UF)
    }

    function GF(FF) {
      return 0 === FF.index(2) ? null : eF(FF)
    }

    function SF(FF) {
      return {
        type: FF.str(),
        progress: FF.float(),
        width: fF(FF),
        height: fF(FF),
        colours: GF(FF),
        backgroundColour: fF(FF)
      }
    }

    function wF(FF) {
      return {
        type: FF.str(),
        action: FF.str(),
        style: BF(FF)
      }
    }

    function cF(FF) {
      const jF = FF.index(7);
      return 0 === jF ? {
        string: FF.str()
      } : 1 === jF ? {
        entityName: MF(FF)
      } : 2 === jF ? {
        translatedText: xF(FF)
      } : 3 === jF ? {
        styledIcon: VF(FF)
      } : 4 === jF ? {
        eF: AF(FF)
      } : 5 === jF ? {
        styledProgressBar: SF(FF)
      } : {
        styledKeyBinding: wF(FF)
      }
    }

    function uF(FF) {
      return FF.zq(cF)
    }
    const rF = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function kF(FF) {
      return rF[FF.index(5)]
    }

    function PF(FF) {
      return 0 === FF.index(2) ? null : FF.double()
    }

    function NF(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return {
          ZH: PF(FF),
          yH: FF.double(),
          JH: FF.double(),
          RH: FF.bool(),
          description: uF(FF),
          DH: FF.str(),
          scale: PF(FF),
          rotation: PF(FF)
        }
      }(FF)
    }

    function Fj(FF) {
      return 0 === FF.index(2) ? null : FF.bool()
    }

    function jj(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return {
          bH: FF.double(),
          icon: FF.str(),
          label: uF(FF),
          OH: FF.bool(),
          scale: PF(FF),
          rotation: PF(FF),
          YH: Fj(FF)
        }
      }(FF)
    }

    function pj(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return {
          ZH: PF(FF),
          QH: FF.double(),
          mH: FF.double(),
          IH: FF.double(),
          gravity: FF.double(),
          TH: FF.double(),
          xH: FF.double(),
          fH: FF.double(),
          RH: FF.bool(),
          description: uF(FF),
          icon: fF(FF)
        }
      }(FF)
    }

    function Hj(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return {
          speed: FF.double(),
          VH: FF.double(),
          label: uF(FF),
          icon: fF(FF),
          scale: PF(FF),
          rotation: PF(FF)
        }
      }(FF)
    }

    function oj(FF) {
      return 0 === FF.index(2) ? null : FF.long()
    }

    function vj(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return {
          dH: FF.long(),
          nH: FF.double(),
          BH: FF.double(),
          AH: oj(FF),
          label: uF(FF),
          icon: fF(FF)
        }
      }(FF)
    }

    function Wj(FF) {
      return {
        type: kF(FF),
        progressBar: NF(FF),
        timedClick: jj(FF),
        gravityBar: pj(FF),
        precisionBar: Hj(FF),
        rhythmClick: vj(FF)
      }
    }
    const tj = ["playerGone", "rateLimited"];

    function Kj(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return tj[FF.index(2)]
      }(FF)
    }

    function zj(FF) {
      return FF.float()
    }

    function Cj(FF) {
      return FF.zq(zj)
    }

    function qj(FF) {
      return 0 === FF.index(2) ? null : Cj(FF)
    }

    function gj(FF) {
      return 0 === FF.index(2) ? null : uF(FF)
    }

    function ij(FF) {
      return FF.long()
    }

    function lj(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return FF.zq(ij)
      }(FF)
    }

    function sj(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return {
          Fp: FF.str(),
          tp: FF.long()
        }
      }(FF)
    }

    function Zj(FF) {
      const jF = FF.index(3);
      return 0 === jF ? null : 1 === jF ? FF.str() : xF(FF)
    }

    function yj(FF) {
      return {
        av: FF.str(),
        Vv: FF.str(),
        Ev: FF.str()
      }
    }

    function Jj(FF) {
      return {
        RF: FF.str(),
        DF: fF(FF),
        hF: fF(FF),
        bF: eF(FF)
      }
    }

    function Rj(FF) {
      return FF.zq(Jj)
    }

    function Dj(FF) {
      return {
        Cj: FF.str(),
        x: FF.long(),
        y: FF.long(),
        z: FF.long()
      }
    }

    function hj(FF) {
      return FF.zq(Dj)
    }

    function bj(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return {
          Lj: FF.float(),
          xj: FF.long(),
          fj: FF.long()
        }
      }(FF)
    }

    function Oj(FF) {
      return {
        blockName: FF.str(),
        Oj: FF.bool(),
        Yj: FF.bool(),
        Xj: FF.bool(),
        Qj: FF.float(),
        mj: FF.float(),
        Ij: FF.long(),
        Mj: bj(FF)
      }
    }

    function Yj(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return FF.zq(Oj)
      }(FF)
    }

    function Xj(FF) {
      return {
        Dj: FF.str(),
        hj: Yj(FF)
      }
    }

    function Qj(FF) {
      return {
        blockName: FF.str(),
        frequency: FF.float()
      }
    }

    function mj(FF) {
      return FF.zq(Qj)
    }

    function Ij(FF) {
      return {
        Ej: FF.str(),
        dj: FF.str(),
        frequency: FF.float(),
        nj: mj(FF)
      }
    }

    function Mj(FF) {
      return FF.zq(Ij)
    }

    function Tj(FF) {
      return {
        blockName: FF.str(),
        radius: FF.long(),
        ej: FF.long(),
        lj: FF.long(),
        sj: FF.long(),
        Gj: FF.float()
      }
    }

    function Lj(FF) {
      return FF.zq(Tj)
    }

    function xj(FF) {
      return {
        lj: FF.long(),
        sj: FF.long(),
        Zj: FF.long(),
        yj: FF.bool(),
        Jj: Xj(FF),
        aj: Mj(FF),
        Aj: Lj(FF)
      }
    }

    function fj(FF) {
      return FF.zq(xj)
    }

    function aj(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return {
          name: FF.str(),
          uj: fF(FF)
        }
      }(FF)
    }

    function Vj(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return {
          terrain: aj(FF),
          rj: Lj(FF)
        }
      }(FF)
    }

    function Ej(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return {
          layers: fj(FF),
          Sj: Vj(FF)
        }
      }(FF)
    }
  },
  43360: (FF, jF, pF) => {
    pF.d(jF, {
      $: () => aF,
      D: () => XF,
      G: () => OF,
      K: () => MF,
      M: () => DF,
      O: () => hF,
      P: () => ZF,
      T: () => QF,
      X: () => LF,
      _: () => lF,
      db: () => JF,
      e: () => oF,
      eb: () => yF,
      h: () => fF,
      ib: () => RF,
      l: () => xF,
      mb: () => bF,
      p: () => TF,
      q: () => iF,
      s: () => sF,
      t: () => IF,
      w: () => YF,
      z: () => mF
    });
    var HF = pF(3084);
    const oF = {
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

    function vF(FF, jF) {
      return !ArrayBuffer.isView(FF) || FF instanceof DataView ? Array.isArray(FF) ? FF.map((FF => jF(FF))) : FF : Array.from(FF, (FF => jF(FF)))
    }

    function WF(FF) {
      if ("string" !== typeof FF) return FF;
      for (let jF = 0; jF < FF.length; jF++) {
        const pF = FF.charCodeAt(jF);
        if (pF >= 55296 && pF <= 57343) return KF.decode(tF.encode(FF))
      }
      return FF
    }
    const tF = new TextEncoder,
      KF = new TextDecoder;

    function zF(FF) {
      return FF
    }
    let CF;

    function qF(FF) {
      return null === FF || "object" !== typeof FF ? FF : [WF(FF.policy), WF(FF.Vz)]
    }

    function gF(FF) {
      return null === FF || "object" !== typeof FF ? FF : [vF(FF.SH, zF), vF(FF.st, zF)]
    }

    function iF(FF) {
      return null === (jF = FF) || "object" !== typeof jF ? jF : [WF(jF.fW), WF(jF.aW)];
      var jF
    }

    function lF(FF) {
      return null === (jF = FF) || "object" !== typeof jF ? jF : [jF.id, jF.tC];
      var jF
    }

    function sF(FF) {
      return null === (jF = FF) || "object" !== typeof jF ? jF : [jF.tv, WF(jF.Kv), jF.zv, WF(jF.gv), jF.Zv, jF.yv, jF.CC, WF(jF.qC), WF(jF.gC)];
      var jF
    }

    function ZF(FF) {
      return null === (jF = FF) || "object" !== typeof jF ? jF : [vF(jF.Xt, zF), jF.Qt];
      var jF
    }

    function yF(FF) {
      return null === (jF = FF) || "object" !== typeof jF ? jF : [vF(jF.TW, (FF => WF(FF))), WF(jF.LW), jF.xW];
      var jF
    }

    function JF(FF) {
      return null === (jF = FF) || "object" !== typeof jF ? jF : [vF(jF.VW, zF), WF(jF.EW), WF(jF.dW), jF.nW];
      var jF
    }

    function RF(FF) {
      return null === (jF = FF) || "object" !== typeof jF ? jF : [WF(jF.Vv), WF(jF.Ev)];
      var jF
    }

    function DF(FF) {
      return null === (jF = FF) || "object" !== typeof jF ? jF : [WF(jF.dC)];
      var jF
    }

    function hF(FF) {
      return WF(FF)
    }

    function bF(FF) {
      return null === (jF = FF) || "object" !== typeof jF ? jF : [WF(jF.TC), WF(jF.xC), WF(jF.policy), WF(jF.Vz), vF(jF.fC, (FF => WF(FF)))];
      var jF
    }

    function OF(FF) {
      return qF(FF)
    }

    function YF(FF) {
      return qF(FF)
    }

    function XF(FF) {
      return null === (jF = FF) || "object" !== typeof jF ? jF : [WF(jF.uC)];
      var jF
    }

    function QF(FF) {
      return FF
    }

    function mF(FF) {
      return null === (jF = FF) || "object" !== typeof jF ? jF : [WF(jF.nC), WF(jF.BC)];
      var jF
    }

    function IF(FF) {
      return WF(FF)
    }

    function MF(FF) {
      return gF(FF)
    }

    function TF(FF) {
      return gF(FF)
    }

    function LF(FF) {
      return null === (jF = FF) || "object" !== typeof jF ? jF : [WF(jF.iW)];
      var jF
    }

    function xF(FF) {
      return (CF ??= (0, HF.f)().map((FF => FF.name)), CF).map((jF => {
        return "string" === typeof(pF = FF[jF]) ? WF(pF) : vF(pF, zF);
        var pF
      }))
    }

    function fF(FF) {
      return WF(FF)
    }

    function aF(FF) {
      return null === (jF = FF) || "object" !== typeof jF ? jF : [jF.Mt, jF.Tt, jF.Lt];
      var jF
    }
  },
  10911: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => oF,
      h: () => vF
    });
    var HF = pF(10849);
    const oF = "Air",
      vF = Object.freeze(new HF.c(oF, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  41651: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => vF,
      g: () => tF
    });
    var HF = pF(362),
      oF = pF(5619);
    const vF = new Set(oF.m),
      WF = new Map;

    function tF(FF, jF) {
      let pF = WF.get(jF);
      void 0 === pF && (pF = new Map, WF.set(jF, pF));
      let oF = pF.get(FF);
      return void 0 === oF && (oF = `${FF}${(0,HF.x)(jF)}`, pF.set(FF, oF)), oF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);