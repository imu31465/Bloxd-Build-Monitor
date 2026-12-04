export const id = 334;
export const ids = [334];
export const modules = {
  44058: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => bF,
      f: () => iF,
      i: () => uF
    });
    var KF = IF(44060),
      sF = IF(6506),
      AF = IF(44067);

    function uF(FF) {
      return FF.payloadKind === sF.bc.Msgpack ? (0, KF.e)(FF.payload) : void 0
    }

    function iF(FF, cF) {
      if (cF.payloadKind === sF.bc.Bytes || cF.payloadKind === sF.bc.MsgpackBin) return (0, AF.c)(FF, cF.payload)
    }

    function bF(FF) {
      return null !== FF && "object" === typeof FF
    }
  },
  44073: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => GF,
      g: () => kF,
      h: () => QF,
      l: () => rF,
      o: () => BF
    });
    var KF = IF(6506),
      sF = IF(39055);
    const AF = new Map,
      uF = new Set,
      iF = new Set;
    let bF = 0,
      oF = 0;

    function rF(FF, cF) {
      let IF = AF.get(FF);
      return IF || (IF = new Set, AF.set(FF, IF)), IF.add(cF), () => {
        IF.delete(cF)
      }
    }

    function GF() {
      return 0 !== bF
    }

    function kF(FF) {
      return uF.add(FF), () => {
        uF.delete(FF)
      }
    }

    function QF(FF) {
      return iF.add(FF), () => {
        iF.delete(FF)
      }
    }
    const YF = "A raw message listener threw";

    function zF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uF;
      for (const KF of cF) try {
        KF()
      } catch (IF) {
        FF ? (0, sF.l)(IF, YF) : console.error(YF, IF)
      }
    }
    const BF = {
      fire: function(FF) {
        if ("connection" === FF.type) {
          const cF = FF.phase === KF.E.Activated && FF.conn !== bF && FF.conn > oF,
            IF = (FF.phase === KF.E.Left || FF.phase === KF.E.Closed) && FF.conn === bF;
          return void(cF || IF ? (bF = cF ? FF.conn : 0, zF(!0)) : FF.phase === KF.E.Resumed && 0 !== bF && FF.conn > oF && (bF = FF.conn, zF(!0, iF)))
        }
        const cF = AF.get(FF.FG);
        if (cF && FF.conn === bF && 0 !== bF)
          for (const KF of cF) try {
            KF(FF)
          } catch (IF) {
            (0, sF.l)(IF, YF)
          }
      },
      close: function(FF) {
        oF = Math.max(oF, FF, bF), 0 !== bF && (bF = 0, zF(!1))
      }
    }
  },
  44060: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => sF,
      g: () => rF
    });
    const KF = new TextDecoder;

    function sF(FF) {
      const cF = new AF(FF),
        IF = cF.value();
      if (cF.at !== FF.length) throw new Error(`msgpack: ${FF.length-cF.at} bytes after the value`);
      return IF
    }
    class AF {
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
        const cF = this.at;
        if (cF + FF > this.bytes.length) throw new Error(`msgpack: ${FF} bytes past the end at ${cF}`);
        return this.at = cF + FF, cF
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
        const cF = this.take(8);
        return FF ? this.view.getBigInt64(cF, !1) : this.view.getBigUint64(cF, !1)
      }
      str(FF) {
        const cF = this.take(FF),
          IF = this.bytes;
        if (FF < 16) {
          let sF = "";
          for (let AF = cF; AF < cF + FF; AF++) {
            const uF = IF[AF];
            if (uF >= 128) return KF.decode(IF.subarray(cF, cF + FF));
            sF += String.fromCharCode(uF)
          }
          return sF
        }
        return KF.decode(IF.subarray(cF, cF + FF))
      }
      bin(FF) {
        const cF = this.take(FF);
        return this.bytes.subarray(cF, cF + FF)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(FF) {
        this.enter();
        const cF = [];
        for (let IF = 0; IF < FF; IF++) cF.push(this.value());
        return this.depth--, cF
      }
      map(FF) {
        this.enter();
        const cF = {};
        for (let IF = 0; IF < FF; IF++) {
          const FF = this.value(),
            IF = this.value();
          cF["__proto__" === FF ? "__proto_" : String(FF)] = IF
        }
        return this.depth--, cF
      }
      ext(FF) {
        const cF = this.view.getInt8(this.take(1)),
          IF = this.take(FF);
        if (0 !== cF) {
          if (-1 === cF) {
            if (1 === FF) return new Date(NaN);
            if (4 === FF) return new Date(1e3 * this.view.getUint32(IF, !1));
            if (8 === FF) {
              const FF = this.view.getUint32(IF, !1),
                cF = FF >>> 2,
                KF = 4294967296 * (3 & FF) + this.view.getUint32(IF + 4, !1);
              return new Date(1e3 * KF + cF / 1e6)
            }
            if (12 === FF) {
              const FF = this.view.getUint32(IF, !1),
                cF = 4294967296 * this.view.getInt32(IF + 4, !1) + this.view.getUint32(IF + 8, !1);
              return new Date(1e3 * cF + FF / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${cF} of ${FF} bytes`)
        }
      }
    }
    const uF = new TextEncoder,
      iF = -(2n ** 63n),
      bF = 2n ** 63n - 1n,
      oF = 2n ** 64n - 1n;

    function rF(FF) {
      const cF = new GF;
      return cF.value(FF, 0), cF.bytes()
    }
    class GF {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(FF, cF) {
        if (cF > 512) throw new Error("msgpack: nested too deep");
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
              for (const IF of FF) this.value(IF, cF + 1)
            } else {
              var IF, KF;
              if (Object.getPrototypeOf(FF) !== Object.prototype && null !== Object.getPrototypeOf(FF)) throw new Error(`msgpack: can't encode a ${null!==(IF=null===(KF=FF.constructor)||void 0===KF?void 0:KF.name)&&void 0!==IF?IF:"object"}`);
              {
                const IF = Object.keys(FF);
                this.head(IF.length, 222, 128, 222, 223);
                for (const KF of IF) this.string(KF), this.value(FF[KF], cF + 1)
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
        const cF = FF >= iF && FF <= bF;
        if (!cF && (FF < 0n || FF > oF)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(cF ? 211 : 207), this.room(8), cF ? this.view.setBigInt64(this.at, FF, !1) : this.view.setBigUint64(this.at, FF, !1), this.at += 8
      }
      string(FF) {
        const cF = uF.encode(FF);
        this.head(cF.length, 217, 160, 218, 219), this.room(cF.length), this.buf.set(cF, this.at), this.at += cF.length
      }
      head(FF, cF, IF, KF, sF) {
        IF >= 0 && FF < (160 === IF ? 32 : 16) ? this.u8(IF | FF) : cF !== KF && FF < 256 ? (this.u8(cF), this.u8(FF)) : FF < 65536 ? (this.u8(KF), this.u16(FF)) : (this.u8(sF), this.u32(FF))
      }
      room(FF) {
        if (this.at + FF <= this.buf.length) return;
        let cF = 2 * this.buf.length;
        for (; cF < this.at + FF;) cF *= 2;
        const IF = new Uint8Array(cF);
        IF.set(this.buf.subarray(0, this.at)), this.buf = IF, this.view = new DataView(IF.buffer)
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
  44067: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => uF
    });
    var KF = IF(44055);
    const sF = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class AF {
      constructor(FF) {
        this.buf = FF, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let FF = this.u8(),
          cF = 127 & FF,
          IF = 128;
        for (; 128 & FF;) {
          if (IF > 2 ** 63) throw new RangeError("avro: varint too long");
          FF = this.u8(), cF += (127 & FF) * IF, IF *= 128
        }
        return cF % 2 === 1 ? -(cF + 1) / 2 : cF / 2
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
          cF = this.take(FF),
          IF = cF + FF;
        if (FF <= 32) {
          let FF = "";
          for (let KF = cF; KF < IF; KF++) {
            const AF = this.buf[KF];
            if (AF >= 128) return sF.decode(this.buf.subarray(cF, IF));
            FF += String.fromCharCode(AF)
          }
          return FF
        }
        return sF.decode(this.buf.subarray(cF, IF))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(FF) {
        const cF = this.take(FF);
        return this.buf.slice(cF, cF + FF)
      }
      index(FF) {
        const cF = this.long();
        if (!(cF >= 0 && cF < FF)) throw new RangeError(`avro: index ${cF} of ${FF}`);
        return cF
      }
      pG(FF) {
        const cF = [];
        for (let IF = this.long(); 0 !== IF; IF = this.long()) {
          IF = this.block(IF);
          for (let KF = 0; KF < IF; KF++) cF.push(FF(this))
        }
        return cF
      }
      map(FF) {
        const cF = {};
        for (let IF = this.long(); 0 !== IF; IF = this.long()) {
          IF = this.block(IF);
          for (let KF = 0; KF < IF; KF++) {
            cF[this.str()] = FF(this)
          }
        }
        return cF
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(FF) {
        let cF = FF;
        if (cF < 0 && (cF = -cF, this.long()), cF > this.buf.length - this.at) throw new RangeError(`avro: block of ${cF} items in ${this.buf.length-this.at} bytes`);
        return cF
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
        const cF = this.at;
        if (FF > this.buf.length - cF) throw new RangeError("avro: truncated");
        return this.at = cF + FF, cF
      }
    }

    function uF(FF, cF) {
      const IF = new AF(cF),
        sF = (0, KF.gb)(FF, IF);
      return IF.end(), sF
    }
  },
  44055: (FF, cF, IF) => {
    IF.d(cF, {
      $: () => zF,
      C: () => LF,
      E: () => sF,
      I: () => iF,
      M: () => QF,
      O: () => eF,
      P: () => MF,
      Q: () => pF,
      R: () => rF,
      S: () => GF,
      U: () => DF,
      Y: () => YF,
      _: () => VF,
      db: () => bF,
      e: () => RF,
      g: () => BF,
      gb: () => CF,
      i: () => JF,
      j: () => SF,
      m: () => fF,
      o: () => KF,
      p: () => AF,
      q: () => tF,
      u: () => kF,
      w: () => oF,
      z: () => uF
    });
    const KF = 2,
      sF = 12,
      AF = 27,
      uF = 40,
      iF = 52,
      bF = 59,
      oF = 63,
      rF = 83,
      GF = 84,
      kF = 89,
      QF = 91,
      YF = 93,
      zF = 94,
      BF = 95,
      JF = 97,
      SF = 101,
      VF = 102,
      tF = 73,
      RF = 16,
      pF = 86,
      fF = 60,
      MF = 17,
      eF = 56,
      DF = 100,
      LF = 81;

    function CF(FF, cF) {
      switch (FF) {
        case KF:
          return function(FF) {
            return {
              pF: wF(FF),
              eF: FF.float(),
              DF: FF.long()
            }
          }(cF);
        case sF:
          return function(FF) {
            return {
              SF: TF(FF),
              VF: TF(FF)
            }
          }(cF);
        case AF:
          return function(FF) {
            return {
              zc: FF.bool(),
              Bc: TF(FF)
            }
          }(cF);
        case uF:
          return cF.str();
        case iF:
          return function(FF) {
            return {
              id: FF.long(),
              oI: uc(FF)
            }
          }(cF);
        case bF:
          return function(FF) {
            return {
              KI: TF(FF),
              sI: bc(FF)
            }
          }(cF);
        case oF:
          return cF.str();
        case rF:
        case GF:
          return cF.long();
        case kF:
          return function(FF) {
            return {
              iA: FF.long(),
              bA: FF.bool(),
              oA: FF.float()
            }
          }(cF);
        case QF:
          return cF.long();
        case YF:
          return function(FF) {
            return {
              Ss: FF.bool(),
              Vs: Gc(FF)
            }
          }(cF);
        case zF:
          return function(FF) {
            return {
              id: FF.str(),
              position: rc(FF),
              gc: kc(FF),
              style: OF(FF),
              vc: FF.bool()
            }
          }(cF);
        case BF:
          return function(FF) {
            return {
              id: TF(FF)
            }
          }(cF);
        case JF:
          return function(FF) {
            return {
              rA: FF.long(),
              GA: FF.str(),
              kA: sc(FF),
              QA: sc(FF),
              YA: TF(FF),
              zA: TF(FF),
              BA: TF(FF),
              JA: TF(FF),
              SA: TF(FF),
              VA: sc(FF),
              tA: sc(FF),
              RA: TF(FF),
              pA: TF(FF),
              MA: TF(FF)
            }
          }(cF);
        case SF:
          return cF.str();
        case VF:
          return cF.long();
        case tF:
          return function(FF) {
            return {
              Rs: FF.long(),
              ps: FF.str(),
              Ms: FF.float()
            }
          }(cF);
        case RF:
          return function(FF) {
            return {
              Mc: FF.bool(),
              Dc: TF(FF),
              Lc: FF.str(),
              Cc: Yc(FF),
              xc: Yc(FF),
              qc: FF.bool(),
              Pc: FF.long(),
              Tc: zc(FF)
            }
          }(cF);
        case pF:
          return function(FF) {
            return {
              Es: TF(FF)
            }
          }(cF);
        case fF:
          return function(FF) {
            return {
              LF: FF.str(),
              CF: FF.str(),
              xF: Bc(FF),
              eA: FF.str(),
              DA: WF(FF),
              LA: FF.float()
            }
          }(cF);
        case MF:
          return function(FF) {
            return {
              LF: FF.str(),
              CF: FF.str(),
              xF: Bc(FF)
            }
          }(cF);
        case eF:
          return function(FF) {
            return FF.pG(Jc)
          }(cF);
        case DF:
          return function(FF) {
            return {
              Jc: Vc(FF),
              fc: mF(FF)
            }
          }(cF);
        case LF:
          return function(FF) {
            return {
              tK: FF.bool(),
              RK: TF(FF),
              pK: Rc(FF),
              MK: yc(FF)
            }
          }(cF);
        default:
          throw new Error(`no reader for to-client message ${FF}`)
      }
    }

    function xF(FF) {
      return {
        entityName: FF.str()
      }
    }

    function aF(FF) {
      const cF = FF.index(4);
      return 0 === cF ? FF.str() : 1 === cF ? FF.long() : 2 === cF ? FF.bool() : xF(FF)
    }

    function qF(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return FF.map(aF)
      }(FF)
    }

    function PF(FF) {
      return {
        translationKey: FF.str(),
        params: qF(FF)
      }
    }

    function TF(FF) {
      return 0 === FF.index(2) ? null : FF.str()
    }

    function dF(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return {
          color: TF(FF),
          colour: TF(FF),
          fontSize: TF(FF)
        }
      }(FF)
    }

    function XF(FF) {
      return {
        icon: FF.str(),
        style: dF(FF)
      }
    }

    function yF(FF) {
      const cF = FF.index(3);
      return 0 === cF ? {
        string: FF.str()
      } : 1 === cF ? {
        styledEntityName: xF(FF)
      } : {
        styledTranslatedText: PF(FF)
      }
    }

    function lF(FF) {
      const cF = FF.index(3);
      return 0 === cF ? null : 1 === cF ? FF.str() : FF.long()
    }

    function HF(FF) {
      return 0 === FF.index(2) ? null : FF.float()
    }

    function OF(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return {
          color: TF(FF),
          colour: TF(FF),
          fontWeight: lF(FF),
          fontStyle: TF(FF),
          fontSize: TF(FF),
          opacity: HF(FF)
        }
      }(FF)
    }

    function UF(FF) {
      return {
        str: yF(FF),
        style: OF(FF),
        clickableUrl: TF(FF)
      }
    }

    function hF(FF) {
      return FF.str()
    }

    function mF(FF) {
      return FF.pG(hF)
    }

    function nF(FF) {
      return 0 === FF.index(2) ? null : mF(FF)
    }

    function ZF(FF) {
      return {
        type: FF.str(),
        progress: FF.float(),
        width: TF(FF),
        height: TF(FF),
        colours: nF(FF),
        backgroundColour: TF(FF)
      }
    }

    function jF(FF) {
      return {
        type: FF.str(),
        action: FF.str(),
        style: OF(FF)
      }
    }

    function NF(FF) {
      const cF = FF.index(7);
      return 0 === cF ? {
        string: FF.str()
      } : 1 === cF ? {
        entityName: xF(FF)
      } : 2 === cF ? {
        translatedText: PF(FF)
      } : 3 === cF ? {
        styledIcon: XF(FF)
      } : 4 === cF ? {
        fF: UF(FF)
      } : 5 === cF ? {
        styledProgressBar: ZF(FF)
      } : {
        styledKeyBinding: jF(FF)
      }
    }

    function wF(FF) {
      return FF.pG(NF)
    }
    const EF = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function gF(FF) {
      return EF[FF.index(5)]
    }

    function WF(FF) {
      return 0 === FF.index(2) ? null : FF.double()
    }

    function vF(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return {
          QI: WF(FF),
          YI: FF.double(),
          zI: FF.double(),
          BI: FF.bool(),
          description: wF(FF),
          JI: FF.str(),
          scale: WF(FF),
          rotation: WF(FF)
        }
      }(FF)
    }

    function Fc(FF) {
      return 0 === FF.index(2) ? null : FF.bool()
    }

    function cc(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return {
          VI: FF.double(),
          icon: FF.str(),
          label: wF(FF),
          tI: FF.bool(),
          scale: WF(FF),
          rotation: WF(FF),
          RI: Fc(FF)
        }
      }(FF)
    }

    function Ic(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return {
          QI: WF(FF),
          fI: FF.double(),
          MI: FF.double(),
          eI: FF.double(),
          gravity: FF.double(),
          DI: FF.double(),
          LI: FF.double(),
          CI: FF.double(),
          BI: FF.bool(),
          description: wF(FF),
          icon: TF(FF)
        }
      }(FF)
    }

    function Kc(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return {
          speed: FF.double(),
          aI: FF.double(),
          label: wF(FF),
          icon: TF(FF),
          scale: WF(FF),
          rotation: WF(FF)
        }
      }(FF)
    }

    function sc(FF) {
      return 0 === FF.index(2) ? null : FF.long()
    }

    function Ac(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return {
          TI: FF.long(),
          dI: FF.double(),
          XI: FF.double(),
          yI: sc(FF),
          label: wF(FF),
          icon: TF(FF)
        }
      }(FF)
    }

    function uc(FF) {
      return {
        type: gF(FF),
        progressBar: vF(FF),
        timedClick: cc(FF),
        gravityBar: Ic(FF),
        precisionBar: Kc(FF),
        rhythmClick: Ac(FF)
      }
    }
    const ic = ["playerGone", "rateLimited"];

    function bc(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return ic[FF.index(2)]
      }(FF)
    }

    function oc(FF) {
      return FF.float()
    }

    function rc(FF) {
      return FF.pG(oc)
    }

    function Gc(FF) {
      return 0 === FF.index(2) ? null : rc(FF)
    }

    function kc(FF) {
      return 0 === FF.index(2) ? null : wF(FF)
    }

    function Qc(FF) {
      return FF.long()
    }

    function Yc(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return FF.pG(Qc)
      }(FF)
    }

    function zc(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return {
          Ac: FF.str(),
          kc: FF.long()
        }
      }(FF)
    }

    function Bc(FF) {
      const cF = FF.index(3);
      return 0 === cF ? null : 1 === cF ? FF.str() : PF(FF)
    }

    function Jc(FF) {
      return {
        lI: FF.str(),
        HI: FF.str(),
        OI: FF.str()
      }
    }

    function Sc(FF) {
      return {
        Sc: FF.str(),
        Vc: TF(FF),
        tc: TF(FF),
        Rc: mF(FF)
      }
    }

    function Vc(FF) {
      return FF.pG(Sc)
    }

    function tc(FF) {
      return {
        fK: FF.str(),
        x: FF.long(),
        y: FF.long(),
        z: FF.long()
      }
    }

    function Rc(FF) {
      return FF.pG(tc)
    }

    function pc(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return {
          jK: FF.float(),
          NK: FF.long(),
          wK: FF.long()
        }
      }(FF)
    }

    function fc(FF) {
      return {
        blockName: FF.str(),
        yK: FF.bool(),
        lK: FF.bool(),
        HK: FF.bool(),
        UK: FF.float(),
        hK: FF.float(),
        mK: FF.long(),
        nK: pc(FF)
      }
    }

    function Mc(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return FF.pG(fc)
      }(FF)
    }

    function ec(FF) {
      return {
        TK: FF.str(),
        dK: Mc(FF)
      }
    }

    function Dc(FF) {
      return {
        blockName: FF.str(),
        frequency: FF.float()
      }
    }

    function Lc(FF) {
      return FF.pG(Dc)
    }

    function Cc(FF) {
      return {
        WK: FF.str(),
        vK: FF.str(),
        frequency: FF.float(),
        Fs: Lc(FF)
      }
    }

    function xc(FF) {
      return FF.pG(Cc)
    }

    function ac(FF) {
      return {
        blockName: FF.str(),
        radius: FF.long(),
        ss: FF.long(),
        LK: FF.long(),
        CK: FF.long(),
        bs: FF.float()
      }
    }

    function qc(FF) {
      return FF.pG(ac)
    }

    function Pc(FF) {
      return {
        LK: FF.long(),
        CK: FF.long(),
        xK: FF.long(),
        aK: FF.bool(),
        qK: ec(FF),
        EK: xc(FF),
        Is: qc(FF)
      }
    }

    function Tc(FF) {
      return FF.pG(Pc)
    }

    function dc(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return {
          name: FF.str(),
          ks: TF(FF)
        }
      }(FF)
    }

    function Xc(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return {
          terrain: dc(FF),
          Qs: qc(FF)
        }
      }(FF)
    }

    function yc(FF) {
      return 0 === FF.index(2) ? null : function(FF) {
        return {
          layers: Tc(FF),
          os: Xc(FF)
        }
      }(FF)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);