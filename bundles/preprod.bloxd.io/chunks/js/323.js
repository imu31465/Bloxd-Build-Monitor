export const id = 323;
export const ids = [323];
export const modules = {
  41867: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => GT,
      d: () => YT,
      g: () => xT
    });
    var dT = NT(41871),
      yT = NT(7249),
      rT = NT(41875);

    function xT(TT) {
      return TT.payloadKind === yT.tc.Msgpack ? (0, dT.b)(TT.payload) : void 0
    }

    function YT(TT, wT) {
      if (wT.payloadKind === yT.tc.Bytes || wT.payloadKind === yT.tc.MsgpackBin) return (0, rT.d)(TT, wT.payload)
    }

    function GT(TT) {
      return null !== TT && "object" === typeof TT
    }
  },
  41879: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => hT,
      g: () => mT,
      h: () => WT,
      l: () => VT,
      p: () => RT
    });
    var dT = NT(7249),
      yT = NT(39863);
    const rT = new Map,
      xT = new Set,
      YT = new Set;
    let GT = 0,
      oT = 0;

    function VT(TT, wT) {
      let NT = rT.get(TT);
      return NT || (NT = new Set, rT.set(TT, NT)), NT.add(wT), () => {
        NT.delete(wT)
      }
    }

    function hT() {
      return 0 !== GT
    }

    function mT(TT) {
      return xT.add(TT), () => {
        xT.delete(TT)
      }
    }

    function WT(TT) {
      return YT.add(TT), () => {
        YT.delete(TT)
      }
    }
    const BT = "A raw message listener threw";

    function FT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xT;
      for (const dT of wT) try {
        dT()
      } catch (NT) {
        TT ? (0, yT.m)(NT, BT) : console.error(BT, NT)
      }
    }
    const RT = {
      fire: function(TT) {
        if ("connection" === TT.type) {
          const wT = TT.phase === dT.z.Activated && TT.conn !== GT && TT.conn > oT,
            NT = (TT.phase === dT.z.Left || TT.phase === dT.z.Closed) && TT.conn === GT;
          return void(wT || NT ? (GT = wT ? TT.conn : 0, FT(!0)) : TT.phase === dT.z.Resumed && 0 !== GT && TT.conn > oT && (GT = TT.conn, FT(!0, YT)))
        }
        const wT = rT.get(TT.BV);
        if (wT && TT.conn === GT && 0 !== GT)
          for (const dT of wT) try {
            dT(TT)
          } catch (NT) {
            (0, yT.m)(NT, BT)
          }
      },
      close: function(TT) {
        oT = Math.max(oT, TT, GT), 0 !== GT && (GT = 0, FT(!1))
      }
    }
  },
  41871: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => yT,
      d: () => VT
    });
    const dT = new TextDecoder;

    function yT(TT) {
      const wT = new rT(TT),
        NT = wT.value();
      if (wT.at !== TT.length) throw new Error(`msgpack: ${TT.length-wT.at} bytes after the value`);
      return NT
    }
    class rT {
      constructor(TT) {
        this.bytes = TT, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(TT.buffer, TT.byteOffset, TT.byteLength)
      }
      value() {
        const TT = this.u8();
        if (TT <= 127) return TT;
        if (TT >= 224) return TT - 256;
        if (TT >= 128 && TT <= 143) return this.map(15 & TT);
        if (TT >= 144 && TT <= 159) return this.array(15 & TT);
        if (TT >= 160 && TT <= 191) return this.str(31 & TT);
        switch (TT) {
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
            throw new Error(`msgpack: unknown byte 0x${TT.toString(16)} at ${this.at-1}`)
        }
      }
      take(TT) {
        const wT = this.at;
        if (wT + TT > this.bytes.length) throw new Error(`msgpack: ${TT} bytes past the end at ${wT}`);
        return this.at = wT + TT, wT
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
      int64(TT) {
        const wT = this.take(8);
        return TT ? this.view.getBigInt64(wT, !1) : this.view.getBigUint64(wT, !1)
      }
      str(TT) {
        const wT = this.take(TT),
          NT = this.bytes;
        if (TT < 16) {
          let yT = "";
          for (let rT = wT; rT < wT + TT; rT++) {
            const xT = NT[rT];
            if (xT >= 128) return dT.decode(NT.subarray(wT, wT + TT));
            yT += String.fromCharCode(xT)
          }
          return yT
        }
        return dT.decode(NT.subarray(wT, wT + TT))
      }
      bin(TT) {
        const wT = this.take(TT);
        return this.bytes.subarray(wT, wT + TT)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(TT) {
        this.enter();
        const wT = [];
        for (let NT = 0; NT < TT; NT++) wT.push(this.value());
        return this.depth--, wT
      }
      map(TT) {
        this.enter();
        const wT = {};
        for (let NT = 0; NT < TT; NT++) {
          const TT = this.value(),
            NT = this.value();
          wT["__proto__" === TT ? "__proto_" : String(TT)] = NT
        }
        return this.depth--, wT
      }
      ext(TT) {
        const wT = this.view.getInt8(this.take(1)),
          NT = this.take(TT);
        if (0 !== wT) {
          if (-1 === wT) {
            if (1 === TT) return new Date(NaN);
            if (4 === TT) return new Date(1e3 * this.view.getUint32(NT, !1));
            if (8 === TT) {
              const TT = this.view.getUint32(NT, !1),
                wT = TT >>> 2,
                dT = 4294967296 * (3 & TT) + this.view.getUint32(NT + 4, !1);
              return new Date(1e3 * dT + wT / 1e6)
            }
            if (12 === TT) {
              const TT = this.view.getUint32(NT, !1),
                wT = 4294967296 * this.view.getInt32(NT + 4, !1) + this.view.getUint32(NT + 8, !1);
              return new Date(1e3 * wT + TT / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${wT} of ${TT} bytes`)
        }
      }
    }
    const xT = new TextEncoder,
      YT = -(2n ** 63n),
      GT = 2n ** 63n - 1n,
      oT = 2n ** 64n - 1n;

    function VT(TT) {
      const wT = new hT;
      return wT.value(TT, 0), wT.bytes()
    }
    class hT {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(TT, wT) {
        if (wT > 512) throw new Error("msgpack: nested too deep");
        switch (typeof TT) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(TT ? 195 : 194);
          case "number":
            return void this.number(TT);
          case "bigint":
            return void this.bigint(TT);
          case "string":
            return void this.string(TT);
          case "object":
            if (null === TT) this.u8(192);
            else if (TT instanceof Uint8Array) this.head(TT.length, 196, -1, 197, 198), this.room(TT.length), this.buf.set(TT, this.at), this.at += TT.length;
            else if (Array.isArray(TT)) {
              this.head(TT.length, 220, 144, 220, 221);
              for (const NT of TT) this.value(NT, wT + 1)
            } else {
              var NT, dT;
              if (Object.getPrototypeOf(TT) !== Object.prototype && null !== Object.getPrototypeOf(TT)) throw new Error(`msgpack: can't encode a ${null!==(NT=null===(dT=TT.constructor)||void 0===dT?void 0:dT.name)&&void 0!==NT?NT:"object"}`);
              {
                const NT = Object.keys(TT);
                this.head(NT.length, 222, 128, 222, 223);
                for (const dT of NT) this.string(dT), this.value(TT[dT], wT + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof TT)
        }
      }
      number(TT) {
        Number.isInteger(TT) && TT >= -2147483648 && TT <= 4294967295 ? TT >= 0 ? TT < 128 ? this.u8(TT) : TT < 256 ? (this.u8(204), this.u8(TT)) : TT < 65536 ? (this.u8(205), this.u16(TT)) : (this.u8(206), this.u32(TT)) : TT >= -32 ? this.u8(TT + 256) : TT >= -128 ? (this.u8(208), this.u8(TT + 256)) : TT >= -32768 ? (this.u8(209), this.u16(TT + 65536)) : (this.u8(210), this.u32(TT >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, TT, !1), this.at += 8)
      }
      bigint(TT) {
        const wT = TT >= YT && TT <= GT;
        if (!wT && (TT < 0n || TT > oT)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(wT ? 211 : 207), this.room(8), wT ? this.view.setBigInt64(this.at, TT, !1) : this.view.setBigUint64(this.at, TT, !1), this.at += 8
      }
      string(TT) {
        const wT = xT.encode(TT);
        this.head(wT.length, 217, 160, 218, 219), this.room(wT.length), this.buf.set(wT, this.at), this.at += wT.length
      }
      head(TT, wT, NT, dT, yT) {
        NT >= 0 && TT < (160 === NT ? 32 : 16) ? this.u8(NT | TT) : wT !== dT && TT < 256 ? (this.u8(wT), this.u8(TT)) : TT < 65536 ? (this.u8(dT), this.u16(TT)) : (this.u8(yT), this.u32(TT))
      }
      room(TT) {
        if (this.at + TT <= this.buf.length) return;
        let wT = 2 * this.buf.length;
        for (; wT < this.at + TT;) wT *= 2;
        const NT = new Uint8Array(wT);
        NT.set(this.buf.subarray(0, this.at)), this.buf = NT, this.view = new DataView(NT.buffer)
      }
      u8(TT) {
        this.room(1), this.buf[this.at++] = TT
      }
      u16(TT) {
        this.room(2), this.view.setUint16(this.at, TT, !1), this.at += 2
      }
      u32(TT) {
        this.room(4), this.view.setUint32(this.at, TT, !1), this.at += 4
      }
    }
  },
  41875: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => xT
    });
    var dT = NT(41860);
    const yT = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class rT {
      constructor(TT) {
        this.buf = TT, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let TT = this.u8(),
          wT = 127 & TT,
          NT = 128;
        for (; 128 & TT;) {
          if (NT > 2 ** 63) throw new RangeError("avro: varint too long");
          TT = this.u8(), wT += (127 & TT) * NT, NT *= 128
        }
        return wT % 2 === 1 ? -(wT + 1) / 2 : wT / 2
      }
      float() {
        const TT = this.take(4);
        return this.floats().getFloat32(TT, !0)
      }
      double() {
        const TT = this.take(8);
        return this.floats().getFloat64(TT, !0)
      }
      str() {
        const TT = this.size(),
          wT = this.take(TT),
          NT = wT + TT;
        if (TT <= 32) {
          let TT = "";
          for (let dT = wT; dT < NT; dT++) {
            const rT = this.buf[dT];
            if (rT >= 128) return yT.decode(this.buf.subarray(wT, NT));
            TT += String.fromCharCode(rT)
          }
          return TT
        }
        return yT.decode(this.buf.subarray(wT, NT))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(TT) {
        const wT = this.take(TT);
        return this.buf.slice(wT, wT + TT)
      }
      index(TT) {
        const wT = this.long();
        if (!(wT >= 0 && wT < TT)) throw new RangeError(`avro: index ${wT} of ${TT}`);
        return wT
      }
      Eh(TT) {
        const wT = [];
        for (let NT = this.long(); 0 !== NT; NT = this.long()) {
          NT = this.block(NT);
          for (let dT = 0; dT < NT; dT++) wT.push(TT(this))
        }
        return wT
      }
      map(TT) {
        const wT = {};
        for (let NT = this.long(); 0 !== NT; NT = this.long()) {
          NT = this.block(NT);
          for (let dT = 0; dT < NT; dT++) {
            wT[this.str()] = TT(this)
          }
        }
        return wT
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(TT) {
        let wT = TT;
        if (wT < 0 && (wT = -wT, this.long()), wT > this.buf.length - this.at) throw new RangeError(`avro: block of ${wT} items in ${this.buf.length-this.at} bytes`);
        return wT
      }
      floats() {
        return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
      }
      size() {
        const TT = this.long();
        if (TT < 0) throw new RangeError(`avro: length ${TT}`);
        return TT
      }
      u8() {
        const TT = this.buf[this.at];
        if (void 0 === TT) throw new RangeError("avro: truncated");
        return this.at++, TT
      }
      take(TT) {
        const wT = this.at;
        if (TT > this.buf.length - wT) throw new RangeError("avro: truncated");
        return this.at = wT + TT, wT
      }
    }

    function xT(TT, wT) {
      const NT = new rT(wT),
        yT = (0, dT.kb)(TT, NT);
      return NT.end(), yT
    }
  },
  41860: (TT, wT, NT) => {
    NT.d(wT, {
      $: () => BT,
      D: () => bT,
      F: () => yT,
      G: () => YT,
      H: () => WT,
      K: () => UT,
      M: () => XT,
      Q: () => fT,
      S: () => VT,
      U: () => hT,
      X: () => lT,
      bb: () => DT,
      e: () => uT,
      eb: () => FT,
      g: () => RT,
      hb: () => GT,
      k: () => ST,
      kb: () => gT,
      n: () => AT,
      o: () => kT,
      q: () => dT,
      s: () => rT,
      t: () => MT,
      x: () => mT,
      y: () => oT,
      z: () => xT
    });
    const dT = 2,
      yT = 12,
      rT = 27,
      xT = 40,
      YT = 52,
      GT = 59,
      oT = 63,
      VT = 83,
      hT = 84,
      mT = 89,
      WT = 91,
      BT = 93,
      FT = 94,
      RT = 95,
      ST = 97,
      AT = 101,
      DT = 102,
      MT = 73,
      uT = 16,
      fT = 86,
      kT = 60,
      XT = 17,
      UT = 56,
      lT = 100,
      bT = 81;

    function gT(TT, wT) {
      switch (TT) {
        case dT:
          return function(TT) {
            return {
              FT: ZT(TT),
              AT: TT.float(),
              DT: TT.long()
            }
          }(wT);
        case yT:
          return function(TT) {
            return {
              BN: cT(TT),
              FN: cT(TT)
            }
          }(wT);
        case rT:
          return function(TT) {
            return {
              bT: TT.bool(),
              gT: cT(TT)
            }
          }(wT);
        case xT:
          return wT.str();
        case YT:
          return function(TT) {
            return {
              id: TT.long(),
              Iy: xw(TT)
            }
          }(wT);
        case GT:
          return function(TT) {
            return {
              KT: cT(TT),
              jT: Gw(TT)
            }
          }(wT);
        case oT:
          return wT.str();
        case VT:
        case hT:
          return wT.long();
        case mT:
          return function(TT) {
            return {
              gN: TT.long(),
              eN: TT.bool(),
              LN: TT.float()
            }
          }(wT);
        case WT:
          return wT.long();
        case BT:
          return function(TT) {
            return {
              cT: TT.bool(),
              rT: hw(TT)
            }
          }(wT);
        case FT:
          return function(TT) {
            return {
              id: TT.str(),
              position: Vw(TT),
              Ad: mw(TT),
              style: sT(TT),
              Md: TT.bool()
            }
          }(wT);
        case RT:
          return function(TT) {
            return {
              id: cT(TT)
            }
          }(wT);
        case ST:
          return function(TT) {
            return {
              CT: TT.long(),
              ZT: TT.str(),
              IT: yw(TT),
              tT: yw(TT),
              QT: cT(TT),
              HT: cT(TT),
              Tw: cT(TT),
              ww: cT(TT),
              Nw: cT(TT),
              dw: yw(TT),
              yw: yw(TT),
              rw: cT(TT),
              xw: cT(TT),
              Yw: cT(TT)
            }
          }(wT);
        case AT:
          return wT.str();
        case DT:
          return wT.long();
        case MT:
          return function(TT) {
            return {
              Bd: TT.long(),
              Fd: TT.str(),
              Rd: TT.float()
            }
          }(wT);
        case uT:
          return function(TT) {
            return {
              wN: TT.bool(),
              NN: cT(TT),
              dN: TT.str(),
              yN: Bw(TT),
              rN: Bw(TT),
              xN: TT.bool(),
              YN: TT.long(),
              GN: Fw(TT)
            }
          }(wT);
        case fT:
          return function(TT) {
            return {
              Sd: cT(TT)
            }
          }(wT);
        case kT:
          return function(TT) {
            return {
              uw: TT.str(),
              fw: TT.str(),
              kw: Rw(TT),
              Xw: TT.str(),
              Uw: QT(TT),
              lw: TT.float()
            }
          }(wT);
        case XT:
          return function(TT) {
            return {
              uw: TT.str(),
              fw: TT.str(),
              kw: Rw(TT)
            }
          }(wT);
        case UT:
          return function(TT) {
            return TT.Eh(Sw)
          }(wT);
        case lT:
          return function(TT) {
            return {
              Zw: Dw(TT),
              TN: nT(TT)
            }
          }(wT);
        case bT:
          return function(TT) {
            return {
              kd: TT.bool(),
              Xd: cT(TT),
              Ud: uw(TT),
              bd: qw(TT)
            }
          }(wT);
        default:
          throw new Error(`no reader for to-client message ${TT}`)
      }
    }

    function eT(TT) {
      return {
        entityName: TT.str()
      }
    }

    function LT(TT) {
      const wT = TT.index(4);
      return 0 === wT ? TT.str() : 1 === wT ? TT.long() : 2 === wT ? TT.bool() : eT(TT)
    }

    function ET(TT) {
      return 0 === TT.index(2) ? null : function(TT) {
        return TT.map(LT)
      }(TT)
    }

    function iT(TT) {
      return {
        translationKey: TT.str(),
        params: ET(TT)
      }
    }

    function cT(TT) {
      return 0 === TT.index(2) ? null : TT.str()
    }

    function KT(TT) {
      return 0 === TT.index(2) ? null : function(TT) {
        return {
          color: cT(TT),
          colour: cT(TT),
          fontSize: cT(TT)
        }
      }(TT)
    }

    function jT(TT) {
      return {
        icon: TT.str(),
        style: KT(TT)
      }
    }

    function PT(TT) {
      const wT = TT.index(3);
      return 0 === wT ? {
        string: TT.str()
      } : 1 === wT ? {
        styledEntityName: eT(TT)
      } : {
        styledTranslatedText: iT(TT)
      }
    }

    function qT(TT) {
      const wT = TT.index(3);
      return 0 === wT ? null : 1 === wT ? TT.str() : TT.long()
    }

    function zT(TT) {
      return 0 === TT.index(2) ? null : TT.float()
    }

    function sT(TT) {
      return 0 === TT.index(2) ? null : function(TT) {
        return {
          color: cT(TT),
          colour: cT(TT),
          fontWeight: qT(TT),
          fontStyle: cT(TT),
          fontSize: cT(TT),
          opacity: zT(TT)
        }
      }(TT)
    }

    function aT(TT) {
      return {
        str: PT(TT),
        style: sT(TT),
        clickableUrl: cT(TT)
      }
    }

    function pT(TT) {
      return TT.str()
    }

    function nT(TT) {
      return TT.Eh(pT)
    }

    function vT(TT) {
      return 0 === TT.index(2) ? null : nT(TT)
    }

    function JT(TT) {
      return {
        type: TT.str(),
        progress: TT.float(),
        width: cT(TT),
        height: cT(TT),
        colours: vT(TT),
        backgroundColour: cT(TT)
      }
    }

    function OT(TT) {
      return {
        type: TT.str(),
        action: TT.str(),
        style: sT(TT)
      }
    }

    function CT(TT) {
      const wT = TT.index(7);
      return 0 === wT ? {
        string: TT.str()
      } : 1 === wT ? {
        entityName: eT(TT)
      } : 2 === wT ? {
        translatedText: iT(TT)
      } : 3 === wT ? {
        styledIcon: jT(TT)
      } : 4 === wT ? {
        RT: aT(TT)
      } : 5 === wT ? {
        styledProgressBar: JT(TT)
      } : {
        styledKeyBinding: OT(TT)
      }
    }

    function ZT(TT) {
      return TT.Eh(CT)
    }
    const IT = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function tT(TT) {
      return IT[TT.index(5)]
    }

    function QT(TT) {
      return 0 === TT.index(2) ? null : TT.double()
    }

    function HT(TT) {
      return 0 === TT.index(2) ? null : function(TT) {
        return {
          Tr: QT(TT),
          wr: TT.double(),
          Nr: TT.double(),
          dr: TT.bool(),
          description: ZT(TT),
          yr: TT.str(),
          scale: QT(TT),
          rotation: QT(TT)
        }
      }(TT)
    }

    function Tw(TT) {
      return 0 === TT.index(2) ? null : TT.bool()
    }

    function ww(TT) {
      return 0 === TT.index(2) ? null : function(TT) {
        return {
          Yr: TT.double(),
          icon: TT.str(),
          label: ZT(TT),
          Gr: TT.bool(),
          scale: QT(TT),
          rotation: QT(TT),
          Vr: Tw(TT)
        }
      }(TT)
    }

    function Nw(TT) {
      return 0 === TT.index(2) ? null : function(TT) {
        return {
          Tr: QT(TT),
          mr: TT.double(),
          Wr: TT.double(),
          Br: TT.double(),
          gravity: TT.double(),
          Fr: TT.double(),
          Rr: TT.double(),
          Sr: TT.double(),
          dr: TT.bool(),
          description: ZT(TT),
          icon: cT(TT)
        }
      }(TT)
    }

    function dw(TT) {
      return 0 === TT.index(2) ? null : function(TT) {
        return {
          speed: TT.double(),
          Dr: TT.double(),
          label: ZT(TT),
          icon: cT(TT),
          scale: QT(TT),
          rotation: QT(TT)
        }
      }(TT)
    }

    function yw(TT) {
      return 0 === TT.index(2) ? null : TT.long()
    }

    function rw(TT) {
      return 0 === TT.index(2) ? null : function(TT) {
        return {
          ur: TT.long(),
          kr: TT.double(),
          Xr: TT.double(),
          Ur: yw(TT),
          label: ZT(TT),
          icon: cT(TT)
        }
      }(TT)
    }

    function xw(TT) {
      return {
        type: tT(TT),
        progressBar: HT(TT),
        timedClick: ww(TT),
        gravityBar: Nw(TT),
        precisionBar: dw(TT),
        rhythmClick: rw(TT)
      }
    }
    const Yw = ["playerGone", "rateLimited"];

    function Gw(TT) {
      return 0 === TT.index(2) ? null : function(TT) {
        return Yw[TT.index(2)]
      }(TT)
    }

    function ow(TT) {
      return TT.float()
    }

    function Vw(TT) {
      return TT.Eh(ow)
    }

    function hw(TT) {
      return 0 === TT.index(2) ? null : Vw(TT)
    }

    function mw(TT) {
      return 0 === TT.index(2) ? null : ZT(TT)
    }

    function Ww(TT) {
      return TT.long()
    }

    function Bw(TT) {
      return 0 === TT.index(2) ? null : function(TT) {
        return TT.Eh(Ww)
      }(TT)
    }

    function Fw(TT) {
      return 0 === TT.index(2) ? null : function(TT) {
        return {
          VN: TT.str(),
          hN: TT.long()
        }
      }(TT)
    }

    function Rw(TT) {
      const wT = TT.index(3);
      return 0 === wT ? null : 1 === wT ? TT.str() : iT(TT)
    }

    function Sw(TT) {
      return {
        MN: TT.str(),
        uN: TT.str(),
        fN: TT.str()
      }
    }

    function Aw(TT) {
      return {
        Iw: TT.str(),
        tw: cT(TT),
        Qw: cT(TT),
        Hw: nT(TT)
      }
    }

    function Dw(TT) {
      return TT.Eh(Aw)
    }

    function Mw(TT) {
      return {
        ld: TT.str(),
        x: TT.long(),
        y: TT.long(),
        z: TT.long()
      }
    }

    function uw(TT) {
      return TT.Eh(Mw)
    }

    function fw(TT) {
      return 0 === TT.index(2) ? null : function(TT) {
        return {
          Hd: TT.float(),
          Ty: TT.long(),
          wy: TT.long()
        }
      }(TT)
    }

    function kw(TT) {
      return {
        blockName: TT.str(),
        nd: TT.bool(),
        vd: TT.bool(),
        Jd: TT.bool(),
        Od: TT.float(),
        Cd: TT.float(),
        Zd: TT.long(),
        Id: fw(TT)
      }
    }

    function Xw(TT) {
      return 0 === TT.index(2) ? null : function(TT) {
        return TT.Eh(kw)
      }(TT)
    }

    function Uw(TT) {
      return {
        zd: TT.str(),
        sd: Xw(TT)
      }
    }

    function lw(TT) {
      return {
        blockName: TT.str(),
        frequency: TT.float()
      }
    }

    function bw(TT) {
      return TT.Eh(lw)
    }

    function gw(TT) {
      return {
        xy: TT.str(),
        Yy: TT.str(),
        frequency: TT.float(),
        Gy: bw(TT)
      }
    }

    function ew(TT) {
      return TT.Eh(gw)
    }

    function Lw(TT) {
      return {
        blockName: TT.str(),
        radius: TT.long(),
        my: TT.long(),
        Ld: TT.long(),
        Ed: TT.long(),
        Wy: TT.float()
      }
    }

    function Ew(TT) {
      return TT.Eh(Lw)
    }

    function iw(TT) {
      return {
        Ld: TT.long(),
        Ed: TT.long(),
        Kd: TT.long(),
        jd: TT.bool(),
        Pd: Uw(TT),
        Ny: ew(TT),
        Vy: Ew(TT)
      }
    }

    function Kw(TT) {
      return TT.Eh(iw)
    }

    function jw(TT) {
      return 0 === TT.index(2) ? null : function(TT) {
        return {
          name: TT.str(),
          Sy: cT(TT)
        }
      }(TT)
    }

    function Pw(TT) {
      return 0 === TT.index(2) ? null : function(TT) {
        return {
          terrain: jw(TT),
          Ay: Ew(TT)
        }
      }(TT)
    }

    function qw(TT) {
      return 0 === TT.index(2) ? null : function(TT) {
        return {
          layers: Kw(TT),
          By: Pw(TT)
        }
      }(TT)
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);