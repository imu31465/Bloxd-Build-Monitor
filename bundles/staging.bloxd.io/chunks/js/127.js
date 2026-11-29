export const id = 127;
export const ids = [127];
export const modules = {
  42601: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => iX,
      f: () => oX,
      i: () => AX
    });
    var fX = CX(42603),
      aX = CX(5536),
      nX = CX(42605);

    function AX(XX) {
      return XX.payloadKind === aX.fc.Msgpack ? (0, fX.e)(XX.payload) : void 0
    }

    function oX(XX, RX) {
      if (RX.payloadKind === aX.fc.Bytes || RX.payloadKind === aX.fc.MsgpackBin) return (0, nX.b)(XX, RX.payload)
    }

    function iX(XX) {
      return null !== XX && "object" === typeof XX
    }
  },
  42611: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => dX,
      h: () => hX,
      l: () => PX,
      n: () => cX,
      q: () => eX
    });
    var fX = CX(5536),
      aX = CX(42615);
    const nX = new Map,
      AX = new Set,
      oX = new Set;
    let iX = 0,
      LX = 0;

    function cX(XX, RX) {
      let CX = nX.get(XX);
      return CX || (CX = new Set, nX.set(XX, CX)), CX.add(RX), () => {
        CX.delete(RX)
      }
    }

    function dX() {
      return 0 !== iX
    }

    function hX(XX) {
      return AX.add(XX), () => {
        AX.delete(XX)
      }
    }

    function PX(XX) {
      return oX.add(XX), () => {
        oX.delete(XX)
      }
    }
    const GX = "A raw message listener threw";

    function NX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AX;
      for (const fX of RX) try {
        fX()
      } catch (CX) {
        XX ? (0, aX.i)(CX, GX) : console.error(GX, CX)
      }
    }
    const eX = {
      fire: function(XX) {
        if ("connection" === XX.type) {
          const RX = XX.phase === fX.G.Activated && XX.conn !== iX && XX.conn > LX,
            CX = (XX.phase === fX.G.Left || XX.phase === fX.G.Closed) && XX.conn === iX;
          return void(RX || CX ? (iX = RX ? XX.conn : 0, NX(!0)) : XX.phase === fX.G.Resumed && 0 !== iX && XX.conn > LX && (iX = XX.conn, NX(!0, oX)))
        }
        const RX = nX.get(XX.bA);
        if (RX && XX.conn === iX && 0 !== iX)
          for (const fX of RX) try {
            fX(XX)
          } catch (CX) {
            (0, aX.i)(CX, GX)
          }
      },
      close: function(XX) {
        LX = Math.max(LX, XX, iX), 0 !== iX && (iX = 0, NX(!1))
      }
    }
  },
  42590: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => LX,
      f: () => iX,
      j: () => oX
    });
    var fX = CX(1348),
      aX = CX(42555);
    const nX = new TextDecoder,
      AX = new TextEncoder;

    function oX(XX, RX) {
      const CX = XX.queries.entityName(RX);
      if (CX === aX.Mc) return;
      const AX = XX.memoryData(XX.scratch(), 4 + CX, 4, "entity_name's answer");
      if (!AX) return;
      const oX = AX.getUint32(0, !0),
        iX = nX.decode(new Uint8Array(AX.buffer, AX.byteOffset + 4, CX));
      return (0, fX.d)(iX, !1, oX === aX.Td ? null : oX)
    }

    function iX(XX, RX, CX) {
      const fX = AX.encode(CX);
      if (fX.length > aX.Hb) return !1;
      const nX = XX.memoryView(Uint8Array, XX.scratch(), fX.length, "has_effect's name");
      return !!nX && (nX.set(fX), 1 === XX.queries.hasEffect(RX, fX.length))
    }

    function LX(XX, RX, CX, fX) {
      const AX = XX.queries.blockData(RX, CX, fX);
      if (AX === aX.Mc) return;
      const oX = XX.memoryView(Uint8Array, XX.scratch(), AX, "block_data's answer");
      return oX ? JSON.parse(nX.decode(oX)) : void 0
    }
  },
  42603: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => aX,
      i: () => cX
    });
    const fX = new TextDecoder;

    function aX(XX) {
      const RX = new nX(XX),
        CX = RX.value();
      if (RX.at !== XX.length) throw new Error(`msgpack: ${XX.length-RX.at} bytes after the value`);
      return CX
    }
    class nX {
      constructor(XX) {
        this.bytes = XX, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(XX.buffer, XX.byteOffset, XX.byteLength)
      }
      value() {
        const XX = this.u8();
        if (XX <= 127) return XX;
        if (XX >= 224) return XX - 256;
        if (XX >= 128 && XX <= 143) return this.map(15 & XX);
        if (XX >= 144 && XX <= 159) return this.array(15 & XX);
        if (XX >= 160 && XX <= 191) return this.str(31 & XX);
        switch (XX) {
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
            throw new Error(`msgpack: unknown byte 0x${XX.toString(16)} at ${this.at-1}`)
        }
      }
      take(XX) {
        const RX = this.at;
        if (RX + XX > this.bytes.length) throw new Error(`msgpack: ${XX} bytes past the end at ${RX}`);
        return this.at = RX + XX, RX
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
      int64(XX) {
        const RX = this.take(8);
        return XX ? this.view.getBigInt64(RX, !1) : this.view.getBigUint64(RX, !1)
      }
      str(XX) {
        const RX = this.take(XX),
          CX = this.bytes;
        if (XX < 16) {
          let aX = "";
          for (let nX = RX; nX < RX + XX; nX++) {
            const AX = CX[nX];
            if (AX >= 128) return fX.decode(CX.subarray(RX, RX + XX));
            aX += String.fromCharCode(AX)
          }
          return aX
        }
        return fX.decode(CX.subarray(RX, RX + XX))
      }
      bin(XX) {
        const RX = this.take(XX);
        return this.bytes.subarray(RX, RX + XX)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(XX) {
        this.enter();
        const RX = [];
        for (let CX = 0; CX < XX; CX++) RX.push(this.value());
        return this.depth--, RX
      }
      map(XX) {
        this.enter();
        const RX = {};
        for (let CX = 0; CX < XX; CX++) {
          const XX = this.value(),
            CX = this.value();
          RX["__proto__" === XX ? "__proto_" : String(XX)] = CX
        }
        return this.depth--, RX
      }
      ext(XX) {
        const RX = this.view.getInt8(this.take(1)),
          CX = this.take(XX);
        if (0 !== RX) {
          if (-1 === RX) {
            if (1 === XX) return new Date(NaN);
            if (4 === XX) return new Date(1e3 * this.view.getUint32(CX, !1));
            if (8 === XX) {
              const XX = this.view.getUint32(CX, !1),
                RX = XX >>> 2,
                fX = 4294967296 * (3 & XX) + this.view.getUint32(CX + 4, !1);
              return new Date(1e3 * fX + RX / 1e6)
            }
            if (12 === XX) {
              const XX = this.view.getUint32(CX, !1),
                RX = 4294967296 * this.view.getInt32(CX + 4, !1) + this.view.getUint32(CX + 8, !1);
              return new Date(1e3 * RX + XX / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${RX} of ${XX} bytes`)
        }
      }
    }
    const AX = new TextEncoder,
      oX = -(2n ** 63n),
      iX = 2n ** 63n - 1n,
      LX = 2n ** 64n - 1n;

    function cX(XX) {
      const RX = new dX;
      return RX.value(XX, 0), RX.bytes()
    }
    class dX {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(XX, RX) {
        if (RX > 512) throw new Error("msgpack: nested too deep");
        switch (typeof XX) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(XX ? 195 : 194);
          case "number":
            return void this.number(XX);
          case "bigint":
            return void this.bigint(XX);
          case "string":
            return void this.string(XX);
          case "object":
            if (null === XX) this.u8(192);
            else if (XX instanceof Uint8Array) this.head(XX.length, 196, -1, 197, 198), this.room(XX.length), this.buf.set(XX, this.at), this.at += XX.length;
            else if (Array.isArray(XX)) {
              this.head(XX.length, 220, 144, 220, 221);
              for (const CX of XX) this.value(CX, RX + 1)
            } else {
              var CX, fX;
              if (Object.getPrototypeOf(XX) !== Object.prototype && null !== Object.getPrototypeOf(XX)) throw new Error(`msgpack: can't encode a ${null!==(CX=null===(fX=XX.constructor)||void 0===fX?void 0:fX.name)&&void 0!==CX?CX:"object"}`);
              {
                const CX = Object.keys(XX);
                this.head(CX.length, 222, 128, 222, 223);
                for (const fX of CX) this.string(fX), this.value(XX[fX], RX + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof XX)
        }
      }
      number(XX) {
        Number.isInteger(XX) && XX >= -2147483648 && XX <= 4294967295 ? XX >= 0 ? XX < 128 ? this.u8(XX) : XX < 256 ? (this.u8(204), this.u8(XX)) : XX < 65536 ? (this.u8(205), this.u16(XX)) : (this.u8(206), this.u32(XX)) : XX >= -32 ? this.u8(XX + 256) : XX >= -128 ? (this.u8(208), this.u8(XX + 256)) : XX >= -32768 ? (this.u8(209), this.u16(XX + 65536)) : (this.u8(210), this.u32(XX >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, XX, !1), this.at += 8)
      }
      bigint(XX) {
        const RX = XX >= oX && XX <= iX;
        if (!RX && (XX < 0n || XX > LX)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(RX ? 211 : 207), this.room(8), RX ? this.view.setBigInt64(this.at, XX, !1) : this.view.setBigUint64(this.at, XX, !1), this.at += 8
      }
      string(XX) {
        const RX = AX.encode(XX);
        this.head(RX.length, 217, 160, 218, 219), this.room(RX.length), this.buf.set(RX, this.at), this.at += RX.length
      }
      head(XX, RX, CX, fX, aX) {
        CX >= 0 && XX < (160 === CX ? 32 : 16) ? this.u8(CX | XX) : RX !== fX && XX < 256 ? (this.u8(RX), this.u8(XX)) : XX < 65536 ? (this.u8(fX), this.u16(XX)) : (this.u8(aX), this.u32(XX))
      }
      room(XX) {
        if (this.at + XX <= this.buf.length) return;
        let RX = 2 * this.buf.length;
        for (; RX < this.at + XX;) RX *= 2;
        const CX = new Uint8Array(RX);
        CX.set(this.buf.subarray(0, this.at)), this.buf = CX, this.view = new DataView(CX.buffer)
      }
      u8(XX) {
        this.room(1), this.buf[this.at++] = XX
      }
      u16(XX) {
        this.room(2), this.view.setUint16(this.at, XX, !1), this.at += 2
      }
      u32(XX) {
        this.room(4), this.view.setUint32(this.at, XX, !1), this.at += 4
      }
    }
  },
  42605: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => AX
    });
    var fX = CX(42596);
    const aX = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class nX {
      constructor(XX) {
        this.buf = XX, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let XX = this.u8(),
          RX = 127 & XX,
          CX = 128;
        for (; 128 & XX;) {
          if (CX > 2 ** 63) throw new RangeError("avro: varint too long");
          XX = this.u8(), RX += (127 & XX) * CX, CX *= 128
        }
        return RX % 2 === 1 ? -(RX + 1) / 2 : RX / 2
      }
      float() {
        const XX = this.take(4);
        return this.floats().getFloat32(XX, !0)
      }
      double() {
        const XX = this.take(8);
        return this.floats().getFloat64(XX, !0)
      }
      str() {
        const XX = this.size(),
          RX = this.take(XX),
          CX = RX + XX;
        if (XX <= 32) {
          let XX = "";
          for (let fX = RX; fX < CX; fX++) {
            const nX = this.buf[fX];
            if (nX >= 128) return aX.decode(this.buf.subarray(RX, CX));
            XX += String.fromCharCode(nX)
          }
          return XX
        }
        return aX.decode(this.buf.subarray(RX, CX))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(XX) {
        const RX = this.take(XX);
        return this.buf.slice(RX, RX + XX)
      }
      index(XX) {
        const RX = this.long();
        if (!(RX >= 0 && RX < XX)) throw new RangeError(`avro: index ${RX} of ${XX}`);
        return RX
      }
      Sd(XX) {
        const RX = [];
        for (let CX = this.long(); 0 !== CX; CX = this.long()) {
          CX = this.block(CX);
          for (let fX = 0; fX < CX; fX++) RX.push(XX(this))
        }
        return RX
      }
      map(XX) {
        const RX = {};
        for (let CX = this.long(); 0 !== CX; CX = this.long()) {
          CX = this.block(CX);
          for (let fX = 0; fX < CX; fX++) {
            RX[this.str()] = XX(this)
          }
        }
        return RX
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(XX) {
        let RX = XX;
        if (RX < 0 && (RX = -RX, this.long()), RX > this.buf.length - this.at) throw new RangeError(`avro: block of ${RX} items in ${this.buf.length-this.at} bytes`);
        return RX
      }
      floats() {
        return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
      }
      size() {
        const XX = this.long();
        if (XX < 0) throw new RangeError(`avro: length ${XX}`);
        return XX
      }
      u8() {
        const XX = this.buf[this.at];
        if (void 0 === XX) throw new RangeError("avro: truncated");
        return this.at++, XX
      }
      take(XX) {
        const RX = this.at;
        if (XX > this.buf.length - RX) throw new RangeError("avro: truncated");
        return this.at = RX + XX, RX
      }
    }

    function AX(XX, RX) {
      const CX = new nX(RX),
        aX = (0, fX.nb)(XX, CX);
      return CX.end(), aX
    }
  },
  42596: (XX, RX, CX) => {
    CX.d(RX, {
      C: () => pX,
      D: () => aX,
      G: () => oX,
      I: () => PX,
      L: () => ZX,
      O: () => WX,
      S: () => SX,
      W: () => cX,
      _: () => dX,
      cb: () => JX,
      e: () => jX,
      eb: () => GX,
      f: () => eX,
      g: () => bX,
      gb: () => TX,
      hb: () => NX,
      j: () => QX,
      jb: () => iX,
      k: () => zX,
      l: () => fX,
      n: () => nX,
      nb: () => BX,
      p: () => uX,
      t: () => hX,
      x: () => LX,
      z: () => AX
    });
    const fX = 2,
      aX = 12,
      nX = 27,
      AX = 40,
      oX = 52,
      iX = 59,
      LX = 63,
      cX = 83,
      dX = 84,
      hX = 89,
      PX = 91,
      GX = 93,
      NX = 94,
      eX = 95,
      bX = 97,
      QX = 101,
      TX = 102,
      uX = 73,
      jX = 16,
      SX = 86,
      zX = 60,
      WX = 17,
      ZX = 56,
      JX = 100,
      pX = 81;

    function BX(XX, RX) {
      switch (XX) {
        case fX:
          return function(XX) {
            return {
              tn: OX(XX),
              rn: XX.float(),
              XA: XX.long()
            }
          }(RX);
        case aX:
          return function(XX) {
            return {
              hn: xX(XX),
              Pn: xX(XX)
            }
          }(RX);
        case nX:
          return function(XX) {
            return {
              BR: XX.bool(),
              VR: xX(XX)
            }
          }(RX);
        case AX:
          return RX.str();
        case oX:
          return function(XX) {
            return {
              id: XX.long(),
              un: AR(XX)
            }
          }(RX);
        case iX:
          return function(XX) {
            return {
              ZR: xX(XX),
              JR: iR(XX)
            }
          }(RX);
        case LX:
          return RX.str();
        case cX:
        case dX:
          return RX.long();
        case hX:
          return function(XX) {
            return {
              bn: XX.long(),
              Qn: XX.bool(),
              Tn: XX.float()
            }
          }(RX);
        case PX:
          return RX.long();
        case GX:
          return function(XX) {
            return {
              MR: XX.bool(),
              UR: dR(XX)
            }
          }(RX);
        case NX:
          return function(XX) {
            return {
              id: XX.str(),
              position: cR(XX),
              DR: hR(XX),
              style: qX(XX),
              sR: XX.bool()
            }
          }(RX);
        case eX:
          return function(XX) {
            return {
              id: xX(XX)
            }
          }(RX);
        case bX:
          return function(XX) {
            return {
              VC: XX.long(),
              MC: XX.str(),
              UC: aR(XX),
              FC: aR(XX),
              xC: xX(XX),
              yC: xX(XX),
              kC: xX(XX),
              mC: xX(XX),
              vC: xX(XX),
              KC: aR(XX),
              qC: aR(XX),
              lC: xX(XX),
              YC: xX(XX),
              DC: xX(XX)
            }
          }(RX);
        case QX:
          return RX.str();
        case TX:
          return RX.long();
        case uX:
          return function(XX) {
            return {
              ua: XX.long(),
              ja: XX.str(),
              Sa: XX.float()
            }
          }(RX);
        case jX:
          return function(XX) {
            return {
              Ka: XX.bool(),
              qa: xX(XX),
              la: XX.str(),
              Ya: GR(XX),
              Da: GR(XX),
              Ia: XX.bool(),
              wa: XX.long(),
              Ha: NR(XX)
            }
          }(RX);
        case SX:
          return function(XX) {
            return {
              RR: xX(XX)
            }
          }(RX);
        case zX:
          return function(XX) {
            return {
              nA: XX.str(),
              AA: XX.str(),
              oA: eR(XX),
              iA: XX.str(),
              LA: tX(XX),
              cA: XX.float()
            }
          }(RX);
        case WX:
          return function(XX) {
            return {
              nA: XX.str(),
              AA: XX.str(),
              oA: eR(XX)
            }
          }(RX);
        case ZX:
          return function(XX) {
            return XX.Sd(bR)
          }(RX);
        case JX:
          return function(XX) {
            return {
              za: TR(XX),
              Va: DX(XX)
            }
          }(RX);
        case pX:
          return function(XX) {
            return {
              nf: XX.bool(),
              Af: xX(XX),
              Lf: jR(XX),
              hf: mR(XX)
            }
          }(RX);
        default:
          throw new Error(`no reader for to-client message ${XX}`)
      }
    }

    function VX(XX) {
      return {
        entityName: XX.str()
      }
    }

    function MX(XX) {
      const RX = XX.index(4);
      return 0 === RX ? XX.str() : 1 === RX ? XX.long() : 2 === RX ? XX.bool() : VX(XX)
    }

    function UX(XX) {
      return 0 === XX.index(2) ? null : function(XX) {
        return XX.map(MX)
      }(XX)
    }

    function FX(XX) {
      return {
        translationKey: XX.str(),
        params: UX(XX)
      }
    }

    function xX(XX) {
      return 0 === XX.index(2) ? null : XX.str()
    }

    function yX(XX) {
      return 0 === XX.index(2) ? null : function(XX) {
        return {
          color: xX(XX),
          colour: xX(XX),
          fontSize: xX(XX)
        }
      }(XX)
    }

    function kX(XX) {
      return {
        icon: XX.str(),
        style: yX(XX)
      }
    }

    function mX(XX) {
      const RX = XX.index(3);
      return 0 === RX ? {
        string: XX.str()
      } : 1 === RX ? {
        styledEntityName: VX(XX)
      } : {
        styledTranslatedText: FX(XX)
      }
    }

    function vX(XX) {
      const RX = XX.index(3);
      return 0 === RX ? null : 1 === RX ? XX.str() : XX.long()
    }

    function KX(XX) {
      return 0 === XX.index(2) ? null : XX.float()
    }

    function qX(XX) {
      return 0 === XX.index(2) ? null : function(XX) {
        return {
          color: xX(XX),
          colour: xX(XX),
          fontWeight: vX(XX),
          fontStyle: xX(XX),
          fontSize: xX(XX),
          opacity: KX(XX)
        }
      }(XX)
    }

    function lX(XX) {
      return {
        str: mX(XX),
        style: qX(XX),
        clickableUrl: xX(XX)
      }
    }

    function YX(XX) {
      return XX.str()
    }

    function DX(XX) {
      return XX.Sd(YX)
    }

    function IX(XX) {
      return 0 === XX.index(2) ? null : DX(XX)
    }

    function wX(XX) {
      return {
        type: XX.str(),
        progress: XX.float(),
        width: xX(XX),
        height: xX(XX),
        colours: IX(XX),
        backgroundColour: xX(XX)
      }
    }

    function HX(XX) {
      return {
        type: XX.str(),
        action: XX.str(),
        style: qX(XX)
      }
    }

    function sX(XX) {
      const RX = XX.index(7);
      return 0 === RX ? {
        string: XX.str()
      } : 1 === RX ? {
        entityName: VX(XX)
      } : 2 === RX ? {
        translatedText: FX(XX)
      } : 3 === RX ? {
        styledIcon: kX(XX)
      } : 4 === RX ? {
        IR: lX(XX)
      } : 5 === RX ? {
        styledProgressBar: wX(XX)
      } : {
        styledKeyBinding: HX(XX)
      }
    }

    function OX(XX) {
      return XX.Sd(sX)
    }
    const gX = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function EX(XX) {
      return gX[XX.index(5)]
    }

    function tX(XX) {
      return 0 === XX.index(2) ? null : XX.double()
    }

    function rX(XX) {
      return 0 === XX.index(2) ? null : function(XX) {
        return {
          Wn: tX(XX),
          Zn: XX.double(),
          Jn: XX.double(),
          pn: XX.bool(),
          description: OX(XX),
          Bn: XX.str(),
          scale: tX(XX),
          rotation: tX(XX)
        }
      }(XX)
    }

    function XR(XX) {
      return 0 === XX.index(2) ? null : XX.bool()
    }

    function RR(XX) {
      return 0 === XX.index(2) ? null : function(XX) {
        return {
          Mn: XX.double(),
          icon: XX.str(),
          label: OX(XX),
          Un: XX.bool(),
          scale: tX(XX),
          rotation: tX(XX),
          Fn: XR(XX)
        }
      }(XX)
    }

    function CR(XX) {
      return 0 === XX.index(2) ? null : function(XX) {
        return {
          Wn: tX(XX),
          yn: XX.double(),
          kn: XX.double(),
          mn: XX.double(),
          gravity: XX.double(),
          vn: XX.double(),
          Kn: XX.double(),
          qn: XX.double(),
          pn: XX.bool(),
          description: OX(XX),
          icon: xX(XX)
        }
      }(XX)
    }

    function fR(XX) {
      return 0 === XX.index(2) ? null : function(XX) {
        return {
          speed: XX.double(),
          Dn: XX.double(),
          label: OX(XX),
          icon: xX(XX),
          scale: tX(XX),
          rotation: tX(XX)
        }
      }(XX)
    }

    function aR(XX) {
      return 0 === XX.index(2) ? null : XX.long()
    }

    function nR(XX) {
      return 0 === XX.index(2) ? null : function(XX) {
        return {
          Hn: XX.long(),
          sn: XX.double(),
          gn: XX.double(),
          En: aR(XX),
          label: OX(XX),
          icon: xX(XX)
        }
      }(XX)
    }

    function AR(XX) {
      return {
        type: EX(XX),
        progressBar: rX(XX),
        timedClick: RR(XX),
        gravityBar: CR(XX),
        precisionBar: fR(XX),
        rhythmClick: nR(XX)
      }
    }
    const oR = ["playerGone", "rateLimited"];

    function iR(XX) {
      return 0 === XX.index(2) ? null : function(XX) {
        return oR[XX.index(2)]
      }(XX)
    }

    function LR(XX) {
      return XX.float()
    }

    function cR(XX) {
      return XX.Sd(LR)
    }

    function dR(XX) {
      return 0 === XX.index(2) ? null : cR(XX)
    }

    function hR(XX) {
      return 0 === XX.index(2) ? null : OX(XX)
    }

    function PR(XX) {
      return XX.long()
    }

    function GR(XX) {
      return 0 === XX.index(2) ? null : function(XX) {
        return XX.Sd(PR)
      }(XX)
    }

    function NR(XX) {
      return 0 === XX.index(2) ? null : function(XX) {
        return {
          RC: XX.str(),
          iC: XX.long()
        }
      }(XX)
    }

    function eR(XX) {
      const RX = XX.index(3);
      return 0 === RX ? null : 1 === RX ? XX.str() : FX(XX)
    }

    function bR(XX) {
      return {
        na: XX.str(),
        Aa: XX.str(),
        oa: XX.str()
      }
    }

    function QR(XX) {
      return {
        Wa: XX.str(),
        Ja: xX(XX),
        pa: xX(XX),
        Ba: DX(XX)
      }
    }

    function TR(XX) {
      return XX.Sd(QR)
    }

    function uR(XX) {
      return {
        df: XX.str(),
        x: XX.long(),
        y: XX.long(),
        z: XX.long()
      }
    }

    function jR(XX) {
      return XX.Sd(uR)
    }

    function SR(XX) {
      return 0 === XX.index(2) ? null : function(XX) {
        return {
          Ff: XX.float(),
          yf: XX.long(),
          kf: XX.long()
        }
      }(XX)
    }

    function zR(XX) {
      return {
        blockName: XX.str(),
        Wf: XX.bool(),
        Zf: XX.bool(),
        Jf: XX.bool(),
        pf: XX.float(),
        Bf: XX.float(),
        Vf: XX.long(),
        Mf: SR(XX)
      }
    }

    function WR(XX) {
      return 0 === XX.index(2) ? null : function(XX) {
        return XX.Sd(zR)
      }(XX)
    }

    function ZR(XX) {
      return {
        jf: XX.str(),
        Sf: WR(XX)
      }
    }

    function JR(XX) {
      return {
        blockName: XX.str(),
        frequency: XX.float()
      }
    }

    function pR(XX) {
      return XX.Sd(JR)
    }

    function BR(XX) {
      return {
        Kf: XX.str(),
        qf: XX.str(),
        frequency: XX.float(),
        lf: pR(XX)
      }
    }

    function VR(XX) {
      return XX.Sd(BR)
    }

    function MR(XX) {
      return {
        blockName: XX.str(),
        radius: XX.long(),
        Hf: XX.long(),
        Nf: XX.long(),
        ef: XX.long(),
        sf: XX.float()
      }
    }

    function UR(XX) {
      return XX.Sd(MR)
    }

    function FR(XX) {
      return {
        Nf: XX.long(),
        ef: XX.long(),
        bf: XX.long(),
        Qf: XX.bool(),
        Tf: ZR(XX),
        mf: VR(XX),
        Df: UR(XX)
      }
    }

    function xR(XX) {
      return XX.Sd(FR)
    }

    function yR(XX) {
      return 0 === XX.index(2) ? null : function(XX) {
        return {
          name: XX.str(),
          tf: xX(XX)
        }
      }(XX)
    }

    function kR(XX) {
      return 0 === XX.index(2) ? null : function(XX) {
        return {
          terrain: yR(XX),
          rf: UR(XX)
        }
      }(XX)
    }

    function mR(XX) {
      return 0 === XX.index(2) ? null : function(XX) {
        return {
          layers: xR(XX),
          Of: kR(XX)
        }
      }(XX)
    }
  },
  42575: (XX, RX, CX) => {
    CX.d(RX, {
      B: () => zX,
      C: () => VX,
      E: () => uX,
      G: () => jX,
      I: () => eX,
      K: () => JX,
      M: () => UX,
      Q: () => GX,
      U: () => xX,
      W: () => QX,
      _: () => bX,
      cb: () => TX,
      e: () => aX,
      f: () => FX,
      fb: () => SX,
      i: () => MX,
      l: () => PX,
      n: () => NX,
      p: () => BX,
      t: () => WX,
      u: () => pX,
      y: () => ZX
    });
    var fX = CX(3012);
    const aX = {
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

    function nX(XX, RX) {
      return !ArrayBuffer.isView(XX) || XX instanceof DataView ? Array.isArray(XX) ? XX.map((XX => RX(XX))) : XX : Array.from(XX, (XX => RX(XX)))
    }

    function AX(XX) {
      if ("string" !== typeof XX) return XX;
      for (let RX = 0; RX < XX.length; RX++) {
        const CX = XX.charCodeAt(RX);
        if (CX >= 55296 && CX <= 57343) return iX.decode(oX.encode(XX))
      }
      return XX
    }
    const oX = new TextEncoder,
      iX = new TextDecoder;

    function LX(XX) {
      return XX
    }
    let cX;

    function dX(XX) {
      return null === XX || "object" !== typeof XX ? XX : [AX(XX.policy), AX(XX.bo)]
    }

    function hX(XX) {
      return null === XX || "object" !== typeof XX ? XX : [nX(XX.Ya, LX), nX(XX.Ni, LX)]
    }

    function PX(XX) {
      return null === (RX = XX) || "object" !== typeof RX ? RX : [AX(RX.bA), AX(RX.QA)];
      var RX
    }

    function GX(XX) {
      return null === (RX = XX) || "object" !== typeof RX ? RX : [RX.id, RX.Wc];
      var RX
    }

    function NX(XX) {
      return null === (RX = XX) || "object" !== typeof RX ? RX : [RX.VC, AX(RX.MC), RX.UC, AX(RX.yC), RX.KC, RX.qC, RX.GA, AX(RX.NA), AX(RX.eA)];
      var RX
    }

    function eX(XX) {
      return null === (RX = XX) || "object" !== typeof RX ? RX : [nX(RX.Go, LX), RX.eo];
      var RX
    }

    function bX(XX) {
      return null === (RX = XX) || "object" !== typeof RX ? RX : [nX(RX.xc, (XX => AX(XX))), AX(RX.yc), RX.kc];
      var RX
    }

    function QX(XX) {
      return null === (RX = XX) || "object" !== typeof RX ? RX : [nX(RX.Qi, LX), AX(RX.Ti), AX(RX.ui), RX.ji];
      var RX
    }

    function TX(XX) {
      return null === (RX = XX) || "object" !== typeof RX ? RX : [AX(RX.Aa), AX(RX.oa)];
      var RX
    }

    function uX(XX) {
      return null === (RX = XX) || "object" !== typeof RX ? RX : [AX(RX.Qo)];
      var RX
    }

    function jX(XX) {
      return AX(XX)
    }

    function SX(XX) {
      return null === (RX = XX) || "object" !== typeof RX ? RX : [AX(RX.Ec), AX(RX.tc), AX(RX.policy), AX(RX.bo), nX(RX.rc, (XX => AX(XX)))];
      var RX
    }

    function zX(XX) {
      return dX(XX)
    }

    function WX(XX) {
      return dX(XX)
    }

    function ZX(XX) {
      return null === (RX = XX) || "object" !== typeof RX ? RX : [AX(RX.jc)];
      var RX
    }

    function JX(XX) {
      return XX
    }

    function pX(XX) {
      return null === (RX = XX) || "object" !== typeof RX ? RX : [AX(RX.Uc), AX(RX.Fc)];
      var RX
    }

    function BX(XX) {
      return AX(XX)
    }

    function VX(XX) {
      return hX(XX)
    }

    function MX(XX) {
      return hX(XX)
    }

    function UX(XX) {
      return null === (RX = XX) || "object" !== typeof RX ? RX : [AX(RX.Pc)];
      var RX
    }

    function FX(XX) {
      return (cX ??= (0, fX.f)().map((XX => XX.name)), cX).map((RX => {
        return "string" === typeof(CX = XX[RX]) ? AX(CX) : nX(CX, LX);
        var CX
      }))
    }

    function xX(XX) {
      return null === (RX = XX) || "object" !== typeof RX ? RX : [RX.zA, RX.WA, RX.ZA];
      var RX
    }
  },
  5786: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => aX,
      e: () => nX
    });
    var fX = CX(5745);
    const aX = "Air",
      nX = Object.freeze(new fX.f(aX, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  40894: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => nX,
      g: () => oX
    });
    var fX = CX(395),
      aX = CX(5144);
    const nX = new Set(aX.p),
      AX = new Map;

    function oX(XX, RX) {
      let CX = AX.get(RX);
      void 0 === CX && (CX = new Map, AX.set(RX, CX));
      let aX = CX.get(XX);
      return void 0 === aX && (aX = `${XX}${(0,fX.G)(RX)}`, CX.set(XX, aX)), aX
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);