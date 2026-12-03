export const id = 335;
export const ids = [335];
export const modules = {
  44239: (II, RI, sI) => {
    sI.d(RI, {
      b: () => MI,
      d: () => gI,
      f: () => eI
    });
    var WI = sI(44241),
      QI = sI(6446),
      TI = sI(44250);

    function eI(II) {
      return II.payloadKind === QI.Ac.Msgpack ? (0, WI.d)(II.payload) : void 0
    }

    function gI(II, RI) {
      if (RI.payloadKind === QI.Ac.Bytes || RI.payloadKind === QI.Ac.MsgpackBin) return (0, TI.e)(II, RI.payload)
    }

    function MI(II) {
      return null !== II && "object" === typeof II
    }
  },
  44254: (II, RI, sI) => {
    sI.d(RI, {
      b: () => AI,
      f: () => cI,
      h: () => zI,
      j: () => lI,
      l: () => XI
    });
    var WI = sI(6446),
      QI = sI(39222);
    const TI = new Map,
      eI = new Set,
      gI = new Set;
    let MI = 0,
      OI = 0;

    function lI(II, RI) {
      let sI = TI.get(II);
      return sI || (sI = new Set, TI.set(II, sI)), sI.add(RI), () => {
        sI.delete(RI)
      }
    }

    function AI() {
      return 0 !== MI
    }

    function cI(II) {
      return eI.add(II), () => {
        eI.delete(II)
      }
    }

    function zI(II) {
      return gI.add(II), () => {
        gI.delete(II)
      }
    }
    const JI = "A raw message listener threw";

    function qI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eI;
      for (const WI of RI) try {
        WI()
      } catch (sI) {
        II ? (0, QI.q)(sI, JI) : console.error(JI, sI)
      }
    }
    const XI = {
      fire: function(II) {
        if ("connection" === II.type) {
          const RI = II.phase === WI.E.Activated && II.conn !== MI && II.conn > OI,
            sI = (II.phase === WI.E.Left || II.phase === WI.E.Closed) && II.conn === MI;
          return void(RI || sI ? (MI = RI ? II.conn : 0, qI(!0)) : II.phase === WI.E.Resumed && 0 !== MI && II.conn > OI && (MI = II.conn, qI(!0, gI)))
        }
        const RI = TI.get(II.BM);
        if (RI && II.conn === MI && 0 !== MI)
          for (const WI of RI) try {
            WI(II)
          } catch (sI) {
            (0, QI.q)(sI, JI)
          }
      },
      close: function(II) {
        OI = Math.max(OI, II, MI), 0 !== MI && (MI = 0, qI(!1))
      }
    }
  },
  44241: (II, RI, sI) => {
    sI.d(RI, {
      d: () => QI,
      h: () => lI
    });
    const WI = new TextDecoder;

    function QI(II) {
      const RI = new TI(II),
        sI = RI.value();
      if (RI.at !== II.length) throw new Error(`msgpack: ${II.length-RI.at} bytes after the value`);
      return sI
    }
    class TI {
      constructor(II) {
        this.bytes = II, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(II.buffer, II.byteOffset, II.byteLength)
      }
      value() {
        const II = this.u8();
        if (II <= 127) return II;
        if (II >= 224) return II - 256;
        if (II >= 128 && II <= 143) return this.map(15 & II);
        if (II >= 144 && II <= 159) return this.array(15 & II);
        if (II >= 160 && II <= 191) return this.str(31 & II);
        switch (II) {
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
            throw new Error(`msgpack: unknown byte 0x${II.toString(16)} at ${this.at-1}`)
        }
      }
      take(II) {
        const RI = this.at;
        if (RI + II > this.bytes.length) throw new Error(`msgpack: ${II} bytes past the end at ${RI}`);
        return this.at = RI + II, RI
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
      int64(II) {
        const RI = this.take(8);
        return II ? this.view.getBigInt64(RI, !1) : this.view.getBigUint64(RI, !1)
      }
      str(II) {
        const RI = this.take(II),
          sI = this.bytes;
        if (II < 16) {
          let QI = "";
          for (let TI = RI; TI < RI + II; TI++) {
            const eI = sI[TI];
            if (eI >= 128) return WI.decode(sI.subarray(RI, RI + II));
            QI += String.fromCharCode(eI)
          }
          return QI
        }
        return WI.decode(sI.subarray(RI, RI + II))
      }
      bin(II) {
        const RI = this.take(II);
        return this.bytes.subarray(RI, RI + II)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(II) {
        this.enter();
        const RI = [];
        for (let sI = 0; sI < II; sI++) RI.push(this.value());
        return this.depth--, RI
      }
      map(II) {
        this.enter();
        const RI = {};
        for (let sI = 0; sI < II; sI++) {
          const II = this.value(),
            sI = this.value();
          RI["__proto__" === II ? "__proto_" : String(II)] = sI
        }
        return this.depth--, RI
      }
      ext(II) {
        const RI = this.view.getInt8(this.take(1)),
          sI = this.take(II);
        if (0 !== RI) {
          if (-1 === RI) {
            if (1 === II) return new Date(NaN);
            if (4 === II) return new Date(1e3 * this.view.getUint32(sI, !1));
            if (8 === II) {
              const II = this.view.getUint32(sI, !1),
                RI = II >>> 2,
                WI = 4294967296 * (3 & II) + this.view.getUint32(sI + 4, !1);
              return new Date(1e3 * WI + RI / 1e6)
            }
            if (12 === II) {
              const II = this.view.getUint32(sI, !1),
                RI = 4294967296 * this.view.getInt32(sI + 4, !1) + this.view.getUint32(sI + 8, !1);
              return new Date(1e3 * RI + II / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${RI} of ${II} bytes`)
        }
      }
    }
    const eI = new TextEncoder,
      gI = -(2n ** 63n),
      MI = 2n ** 63n - 1n,
      OI = 2n ** 64n - 1n;

    function lI(II) {
      const RI = new AI;
      return RI.value(II, 0), RI.bytes()
    }
    class AI {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(II, RI) {
        if (RI > 512) throw new Error("msgpack: nested too deep");
        switch (typeof II) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(II ? 195 : 194);
          case "number":
            return void this.number(II);
          case "bigint":
            return void this.bigint(II);
          case "string":
            return void this.string(II);
          case "object":
            if (null === II) this.u8(192);
            else if (II instanceof Uint8Array) this.head(II.length, 196, -1, 197, 198), this.room(II.length), this.buf.set(II, this.at), this.at += II.length;
            else if (Array.isArray(II)) {
              this.head(II.length, 220, 144, 220, 221);
              for (const sI of II) this.value(sI, RI + 1)
            } else {
              var sI, WI;
              if (Object.getPrototypeOf(II) !== Object.prototype && null !== Object.getPrototypeOf(II)) throw new Error(`msgpack: can't encode a ${null!==(sI=null===(WI=II.constructor)||void 0===WI?void 0:WI.name)&&void 0!==sI?sI:"object"}`);
              {
                const sI = Object.keys(II);
                this.head(sI.length, 222, 128, 222, 223);
                for (const WI of sI) this.string(WI), this.value(II[WI], RI + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof II)
        }
      }
      number(II) {
        Number.isInteger(II) && II >= -2147483648 && II <= 4294967295 ? II >= 0 ? II < 128 ? this.u8(II) : II < 256 ? (this.u8(204), this.u8(II)) : II < 65536 ? (this.u8(205), this.u16(II)) : (this.u8(206), this.u32(II)) : II >= -32 ? this.u8(II + 256) : II >= -128 ? (this.u8(208), this.u8(II + 256)) : II >= -32768 ? (this.u8(209), this.u16(II + 65536)) : (this.u8(210), this.u32(II >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, II, !1), this.at += 8)
      }
      bigint(II) {
        const RI = II >= gI && II <= MI;
        if (!RI && (II < 0n || II > OI)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(RI ? 211 : 207), this.room(8), RI ? this.view.setBigInt64(this.at, II, !1) : this.view.setBigUint64(this.at, II, !1), this.at += 8
      }
      string(II) {
        const RI = eI.encode(II);
        this.head(RI.length, 217, 160, 218, 219), this.room(RI.length), this.buf.set(RI, this.at), this.at += RI.length
      }
      head(II, RI, sI, WI, QI) {
        sI >= 0 && II < (160 === sI ? 32 : 16) ? this.u8(sI | II) : RI !== WI && II < 256 ? (this.u8(RI), this.u8(II)) : II < 65536 ? (this.u8(WI), this.u16(II)) : (this.u8(QI), this.u32(II))
      }
      room(II) {
        if (this.at + II <= this.buf.length) return;
        let RI = 2 * this.buf.length;
        for (; RI < this.at + II;) RI *= 2;
        const sI = new Uint8Array(RI);
        sI.set(this.buf.subarray(0, this.at)), this.buf = sI, this.view = new DataView(sI.buffer)
      }
      u8(II) {
        this.room(1), this.buf[this.at++] = II
      }
      u16(II) {
        this.room(2), this.view.setUint16(this.at, II, !1), this.at += 2
      }
      u32(II) {
        this.room(4), this.view.setUint32(this.at, II, !1), this.at += 4
      }
    }
  },
  44250: (II, RI, sI) => {
    sI.d(RI, {
      e: () => eI
    });
    var WI = sI(44234);
    const QI = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class TI {
      constructor(II) {
        this.buf = II, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let II = this.u8(),
          RI = 127 & II,
          sI = 128;
        for (; 128 & II;) {
          if (sI > 2 ** 63) throw new RangeError("avro: varint too long");
          II = this.u8(), RI += (127 & II) * sI, sI *= 128
        }
        return RI % 2 === 1 ? -(RI + 1) / 2 : RI / 2
      }
      float() {
        const II = this.take(4);
        return this.floats().getFloat32(II, !0)
      }
      double() {
        const II = this.take(8);
        return this.floats().getFloat64(II, !0)
      }
      str() {
        const II = this.size(),
          RI = this.take(II),
          sI = RI + II;
        if (II <= 32) {
          let II = "";
          for (let WI = RI; WI < sI; WI++) {
            const TI = this.buf[WI];
            if (TI >= 128) return QI.decode(this.buf.subarray(RI, sI));
            II += String.fromCharCode(TI)
          }
          return II
        }
        return QI.decode(this.buf.subarray(RI, sI))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(II) {
        const RI = this.take(II);
        return this.buf.slice(RI, RI + II)
      }
      index(II) {
        const RI = this.long();
        if (!(RI >= 0 && RI < II)) throw new RangeError(`avro: index ${RI} of ${II}`);
        return RI
      }
      lA(II) {
        const RI = [];
        for (let sI = this.long(); 0 !== sI; sI = this.long()) {
          sI = this.block(sI);
          for (let WI = 0; WI < sI; WI++) RI.push(II(this))
        }
        return RI
      }
      map(II) {
        const RI = {};
        for (let sI = this.long(); 0 !== sI; sI = this.long()) {
          sI = this.block(sI);
          for (let WI = 0; WI < sI; WI++) {
            RI[this.str()] = II(this)
          }
        }
        return RI
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(II) {
        let RI = II;
        if (RI < 0 && (RI = -RI, this.long()), RI > this.buf.length - this.at) throw new RangeError(`avro: block of ${RI} items in ${this.buf.length-this.at} bytes`);
        return RI
      }
      floats() {
        return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
      }
      size() {
        const II = this.long();
        if (II < 0) throw new RangeError(`avro: length ${II}`);
        return II
      }
      u8() {
        const II = this.buf[this.at];
        if (void 0 === II) throw new RangeError("avro: truncated");
        return this.at++, II
      }
      take(II) {
        const RI = this.at;
        if (II > this.buf.length - RI) throw new RangeError("avro: truncated");
        return this.at = RI + II, RI
      }
    }

    function eI(II, RI) {
      const sI = new TI(RI),
        QI = (0, WI.mb)(II, sI);
      return sI.end(), QI
    }
  },
  44234: (II, RI, sI) => {
    sI.d(RI, {
      $: () => AI,
      A: () => eI,
      D: () => rI,
      G: () => QI,
      K: () => gI,
      N: () => zI,
      P: () => vI,
      R: () => pI,
      V: () => SI,
      Z: () => lI,
      b: () => xI,
      cb: () => KI,
      e: () => XI,
      fb: () => JI,
      gb: () => kI,
      i: () => wI,
      ib: () => qI,
      kb: () => MI,
      l: () => EI,
      m: () => HI,
      mb: () => dI,
      q: () => WI,
      r: () => TI,
      v: () => bI,
      x: () => cI,
      z: () => OI
    });
    const WI = 2,
      QI = 12,
      TI = 27,
      eI = 40,
      gI = 52,
      MI = 59,
      OI = 63,
      lI = 83,
      AI = 84,
      cI = 89,
      zI = 91,
      JI = 93,
      qI = 94,
      XI = 95,
      wI = 97,
      EI = 101,
      kI = 102,
      bI = 73,
      xI = 16,
      SI = 86,
      HI = 60,
      pI = 17,
      vI = 56,
      KI = 100,
      rI = 81;

    function dI(II, RI) {
      switch (II) {
        case WI:
          return function(II) {
            return {
              tQ: aI(II),
              fQ: II.float(),
              YQ: II.long()
            }
          }(RI);
        case QI:
          return function(II) {
            return {
              VR: CI(II),
              DR: CI(II)
            }
          }(RI);
        case TI:
          return function(II) {
            return {
              ZW: II.bool(),
              LW: CI(II)
            }
          }(RI);
        case eI:
          return RI.str();
        case gI:
          return function(II) {
            return {
              id: II.long(),
              hW: eR(II)
            }
          }(RI);
        case MI:
          return function(II) {
            return {
              FR: CI(II),
              iR: MR(II)
            }
          }(RI);
        case OI:
          return RI.str();
        case lI:
        case AI:
          return RI.long();
        case cI:
          return function(II) {
            return {
              FW: II.long(),
              iW: II.bool(),
              mW: II.float()
            }
          }(RI);
        case zI:
          return RI.long();
        case JI:
          return function(II) {
            return {
              PR: II.bool(),
              sR: AR(II)
            }
          }(RI);
        case qI:
          return function(II) {
            return {
              id: II.str(),
              position: lR(II),
              ge: cR(II),
              style: BI(II),
              Oe: II.bool()
            }
          }(RI);
        case XI:
          return function(II) {
            return {
              id: CI(II)
            }
          }(RI);
        case wI:
          return function(II) {
            return {
              zR: II.long(),
              JR: II.str(),
              qR: QR(II),
              XR: QR(II),
              wR: CI(II),
              ER: CI(II),
              kR: CI(II),
              bR: CI(II),
              xR: CI(II),
              HR: QR(II),
              pR: QR(II),
              vR: CI(II),
              KR: CI(II),
              rR: CI(II)
            }
          }(RI);
        case EI:
          return RI.str();
        case kI:
          return RI.long();
        case bI:
          return function(II) {
            return {
              yR: II.long(),
              hR: II.str(),
              Is: II.float()
            }
          }(RI);
        case xI:
          return function(II) {
            return {
              pT: II.bool(),
              vT: CI(II),
              KT: II.str(),
              rT: JR(II),
              dT: JR(II),
              jT: II.bool(),
              nT: II.long(),
              ZT: qR(II)
            }
          }(RI);
        case SI:
          return function(II) {
            return {
              cR: CI(II)
            }
          }(RI);
        case HI:
          return function(II) {
            return {
              UR: II.str(),
              GR: II.str(),
              uR: XR(II),
              NR: II.str(),
              aR: yI(II),
              oR: II.float()
            }
          }(RI);
        case pI:
          return function(II) {
            return {
              UR: II.str(),
              GR: II.str(),
              uR: XR(II)
            }
          }(RI);
        case vI:
          return function(II) {
            return II.lA(wR)
          }(RI);
        case KI:
          return function(II) {
            return {
              pW: kR(II),
              jW: YI(II)
            }
          }(RI);
        case rI:
          return function(II) {
            return {
              Rs: II.bool(),
              ss: CI(II),
              Ws: xR(II),
              Ts: mR(II)
            }
          }(RI);
        default:
          throw new Error(`no reader for to-client message ${II}`)
      }
    }

    function jI(II) {
      return {
        entityName: II.str()
      }
    }

    function nI(II) {
      const RI = II.index(4);
      return 0 === RI ? II.str() : 1 === RI ? II.long() : 2 === RI ? II.bool() : jI(II)
    }

    function ZI(II) {
      return 0 === II.index(2) ? null : function(II) {
        return II.map(nI)
      }(II)
    }

    function LI(II) {
      return {
        translationKey: II.str(),
        params: ZI(II)
      }
    }

    function CI(II) {
      return 0 === II.index(2) ? null : II.str()
    }

    function FI(II) {
      return 0 === II.index(2) ? null : function(II) {
        return {
          color: CI(II),
          colour: CI(II),
          fontSize: CI(II)
        }
      }(II)
    }

    function iI(II) {
      return {
        icon: II.str(),
        style: FI(II)
      }
    }

    function mI(II) {
      const RI = II.index(3);
      return 0 === RI ? {
        string: II.str()
      } : 1 === RI ? {
        styledEntityName: jI(II)
      } : {
        styledTranslatedText: LI(II)
      }
    }

    function VI(II) {
      const RI = II.index(3);
      return 0 === RI ? null : 1 === RI ? II.str() : II.long()
    }

    function DI(II) {
      return 0 === II.index(2) ? null : II.float()
    }

    function BI(II) {
      return 0 === II.index(2) ? null : function(II) {
        return {
          color: CI(II),
          colour: CI(II),
          fontWeight: VI(II),
          fontStyle: CI(II),
          fontSize: CI(II),
          opacity: DI(II)
        }
      }(II)
    }

    function tI(II) {
      return {
        str: mI(II),
        style: BI(II),
        clickableUrl: CI(II)
      }
    }

    function fI(II) {
      return II.str()
    }

    function YI(II) {
      return II.lA(fI)
    }

    function UI(II) {
      return 0 === II.index(2) ? null : YI(II)
    }

    function GI(II) {
      return {
        type: II.str(),
        progress: II.float(),
        width: CI(II),
        height: CI(II),
        colours: UI(II),
        backgroundColour: CI(II)
      }
    }

    function uI(II) {
      return {
        type: II.str(),
        action: II.str(),
        style: BI(II)
      }
    }

    function NI(II) {
      const RI = II.index(7);
      return 0 === RI ? {
        string: II.str()
      } : 1 === RI ? {
        entityName: jI(II)
      } : 2 === RI ? {
        translatedText: LI(II)
      } : 3 === RI ? {
        styledIcon: iI(II)
      } : 4 === RI ? {
        gQ: tI(II)
      } : 5 === RI ? {
        styledProgressBar: GI(II)
      } : {
        styledKeyBinding: uI(II)
      }
    }

    function aI(II) {
      return II.lA(NI)
    }
    const oI = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function PI(II) {
      return oI[II.index(5)]
    }

    function yI(II) {
      return 0 === II.index(2) ? null : II.double()
    }

    function hI(II) {
      return 0 === II.index(2) ? null : function(II) {
        return {
          WQ: yI(II),
          QQ: II.double(),
          TQ: II.double(),
          eQ: II.bool(),
          description: aI(II),
          OQ: II.str(),
          scale: yI(II),
          rotation: yI(II)
        }
      }(II)
    }

    function IR(II) {
      return 0 === II.index(2) ? null : II.bool()
    }

    function RR(II) {
      return 0 === II.index(2) ? null : function(II) {
        return {
          AQ: II.double(),
          icon: II.str(),
          label: aI(II),
          cQ: II.bool(),
          scale: yI(II),
          rotation: yI(II),
          zQ: IR(II)
        }
      }(II)
    }

    function sR(II) {
      return 0 === II.index(2) ? null : function(II) {
        return {
          WQ: yI(II),
          qQ: II.double(),
          wQ: II.double(),
          EQ: II.double(),
          gravity: II.double(),
          kQ: II.double(),
          bQ: II.double(),
          xQ: II.double(),
          eQ: II.bool(),
          description: aI(II),
          icon: CI(II)
        }
      }(II)
    }

    function WR(II) {
      return 0 === II.index(2) ? null : function(II) {
        return {
          speed: II.double(),
          pQ: II.double(),
          label: aI(II),
          icon: CI(II),
          scale: yI(II),
          rotation: yI(II)
        }
      }(II)
    }

    function QR(II) {
      return 0 === II.index(2) ? null : II.long()
    }

    function TR(II) {
      return 0 === II.index(2) ? null : function(II) {
        return {
          KQ: II.long(),
          rQ: II.double(),
          dQ: II.double(),
          jQ: QR(II),
          label: aI(II),
          icon: CI(II)
        }
      }(II)
    }

    function eR(II) {
      return {
        type: PI(II),
        progressBar: hI(II),
        timedClick: RR(II),
        gravityBar: sR(II),
        precisionBar: WR(II),
        rhythmClick: TR(II)
      }
    }
    const gR = ["playerGone", "rateLimited"];

    function MR(II) {
      return 0 === II.index(2) ? null : function(II) {
        return gR[II.index(2)]
      }(II)
    }

    function OR(II) {
      return II.float()
    }

    function lR(II) {
      return II.lA(OR)
    }

    function AR(II) {
      return 0 === II.index(2) ? null : lR(II)
    }

    function cR(II) {
      return 0 === II.index(2) ? null : aI(II)
    }

    function zR(II) {
      return II.long()
    }

    function JR(II) {
      return 0 === II.index(2) ? null : function(II) {
        return II.lA(zR)
      }(II)
    }

    function qR(II) {
      return 0 === II.index(2) ? null : function(II) {
        return {
          FT: II.str(),
          iT: II.long()
        }
      }(II)
    }

    function XR(II) {
      const RI = II.index(3);
      return 0 === RI ? null : 1 === RI ? II.str() : LI(II)
    }

    function wR(II) {
      return {
        pI: II.str(),
        vI: II.str(),
        KI: II.str()
      }
    }

    function ER(II) {
      return {
        vW: II.str(),
        KW: CI(II),
        rW: CI(II),
        dW: YI(II)
      }
    }

    function kR(II) {
      return II.lA(ER)
    }

    function bR(II) {
      return {
        Qs: II.str(),
        x: II.long(),
        y: II.long(),
        z: II.long()
      }
    }

    function xR(II) {
      return II.lA(bR)
    }

    function SR(II) {
      return 0 === II.index(2) ? null : function(II) {
        return {
          rs: II.float(),
          ds: II.long(),
          Zs: II.long()
        }
      }(II)
    }

    function HR(II) {
      return {
        blockName: II.str(),
        ks: II.bool(),
        bs: II.bool(),
        xs: II.bool(),
        Ss: II.float(),
        Hs: II.float(),
        ps: II.long(),
        vs: SR(II)
      }
    }

    function pR(II) {
      return 0 === II.index(2) ? null : function(II) {
        return II.lA(HR)
      }(II)
    }

    function vR(II) {
      return {
        Xs: II.str(),
        ws: pR(II)
      }
    }

    function KR(II) {
      return {
        blockName: II.str(),
        frequency: II.float()
      }
    }

    function rR(II) {
      return II.lA(KR)
    }

    function dR(II) {
      return {
        Fs: II.str(),
        Vs: II.str(),
        frequency: II.float(),
        Ds: rR(II)
      }
    }

    function jR(II) {
      return II.lA(dR)
    }

    function nR(II) {
      return {
        blockName: II.str(),
        radius: II.long(),
        Gs: II.long(),
        Ms: II.long(),
        Os: II.long(),
        Ns: II.float()
      }
    }

    function ZR(II) {
      return II.lA(nR)
    }

    function LR(II) {
      return {
        Ms: II.long(),
        Os: II.long(),
        ls: II.long(),
        cs: II.bool(),
        zs: vR(II),
        Ls: jR(II),
        Ys: ZR(II)
      }
    }

    function CR(II) {
      return II.lA(LR)
    }

    function FR(II) {
      return 0 === II.index(2) ? null : function(II) {
        return {
          name: II.str(),
          hs: CI(II)
        }
      }(II)
    }

    function iR(II) {
      return 0 === II.index(2) ? null : function(II) {
        return {
          terrain: FR(II),
          IW: ZR(II)
        }
      }(II)
    }

    function mR(II) {
      return 0 === II.index(2) ? null : function(II) {
        return {
          layers: CR(II),
          os: iR(II)
        }
      }(II)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);