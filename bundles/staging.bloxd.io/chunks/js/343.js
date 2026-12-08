export const id = 343;
export const ids = [343];
export const modules = {
  45156: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => lP,
      d: () => GP,
      f: () => SP
    });
    var AP = RP(45159),
      fP = RP(6846),
      sP = RP(45163);

    function SP(PP) {
      return PP.payloadKind === fP.gc.Msgpack ? (0, AP.e)(PP.payload) : void 0
    }

    function GP(PP, JP) {
      if (JP.payloadKind === fP.gc.Bytes || JP.payloadKind === fP.gc.MsgpackBin) return (0, sP.e)(PP, JP.payload)
    }

    function lP(PP) {
      return null !== PP && "object" === typeof PP
    }
  },
  45168: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => gP,
      f: () => jP,
      j: () => vP,
      k: () => IP,
      n: () => pP
    });
    var AP = RP(6846),
      fP = RP(39748);
    const sP = new Map,
      SP = new Set,
      GP = new Set;
    let lP = 0,
      wP = 0;

    function IP(PP, JP) {
      let RP = sP.get(PP);
      return RP || (RP = new Set, sP.set(PP, RP)), RP.add(JP), () => {
        RP.delete(JP)
      }
    }

    function gP() {
      return 0 !== lP
    }

    function jP(PP) {
      return SP.add(PP), () => {
        SP.delete(PP)
      }
    }

    function vP(PP) {
      return GP.add(PP), () => {
        GP.delete(PP)
      }
    }
    const yP = "A raw message listener threw";

    function zP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SP;
      for (const AP of JP) try {
        AP()
      } catch (RP) {
        PP ? (0, fP.l)(RP, yP) : console.error(yP, RP)
      }
    }
    const pP = {
      fire: function(PP) {
        if ("connection" === PP.type) {
          const JP = PP.phase === AP.z.Activated && PP.conn !== lP && PP.conn > wP,
            RP = (PP.phase === AP.z.Left || PP.phase === AP.z.Closed) && PP.conn === lP;
          return void(JP || RP ? (lP = JP ? PP.conn : 0, zP(!0)) : PP.phase === AP.z.Resumed && 0 !== lP && PP.conn > wP && (lP = PP.conn, zP(!0, GP)))
        }
        const JP = sP.get(PP.GI);
        if (JP && PP.conn === lP && 0 !== lP)
          for (const AP of JP) try {
            AP(PP)
          } catch (RP) {
            (0, fP.l)(RP, yP)
          }
      },
      close: function(PP) {
        wP = Math.max(wP, PP, lP), 0 !== lP && (lP = 0, zP(!1))
      }
    }
  },
  45159: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => fP,
      i: () => IP
    });
    const AP = new TextDecoder;

    function fP(PP) {
      const JP = new sP(PP),
        RP = JP.value();
      if (JP.at !== PP.length) throw new Error(`msgpack: ${PP.length-JP.at} bytes after the value`);
      return RP
    }
    class sP {
      constructor(PP) {
        this.bytes = PP, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(PP.buffer, PP.byteOffset, PP.byteLength)
      }
      value() {
        const PP = this.u8();
        if (PP <= 127) return PP;
        if (PP >= 224) return PP - 256;
        if (PP >= 128 && PP <= 143) return this.map(15 & PP);
        if (PP >= 144 && PP <= 159) return this.array(15 & PP);
        if (PP >= 160 && PP <= 191) return this.str(31 & PP);
        switch (PP) {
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
            throw new Error(`msgpack: unknown byte 0x${PP.toString(16)} at ${this.at-1}`)
        }
      }
      take(PP) {
        const JP = this.at;
        if (JP + PP > this.bytes.length) throw new Error(`msgpack: ${PP} bytes past the end at ${JP}`);
        return this.at = JP + PP, JP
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
      int64(PP) {
        const JP = this.take(8);
        return PP ? this.view.getBigInt64(JP, !1) : this.view.getBigUint64(JP, !1)
      }
      str(PP) {
        const JP = this.take(PP),
          RP = this.bytes;
        if (PP < 16) {
          let fP = "";
          for (let sP = JP; sP < JP + PP; sP++) {
            const SP = RP[sP];
            if (SP >= 128) return AP.decode(RP.subarray(JP, JP + PP));
            fP += String.fromCharCode(SP)
          }
          return fP
        }
        return AP.decode(RP.subarray(JP, JP + PP))
      }
      bin(PP) {
        const JP = this.take(PP);
        return this.bytes.subarray(JP, JP + PP)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(PP) {
        this.enter();
        const JP = [];
        for (let RP = 0; RP < PP; RP++) JP.push(this.value());
        return this.depth--, JP
      }
      map(PP) {
        this.enter();
        const JP = {};
        for (let RP = 0; RP < PP; RP++) {
          const PP = this.value(),
            RP = this.value();
          JP["__proto__" === PP ? "__proto_" : String(PP)] = RP
        }
        return this.depth--, JP
      }
      ext(PP) {
        const JP = this.view.getInt8(this.take(1)),
          RP = this.take(PP);
        if (0 !== JP) {
          if (-1 === JP) {
            if (1 === PP) return new Date(NaN);
            if (4 === PP) return new Date(1e3 * this.view.getUint32(RP, !1));
            if (8 === PP) {
              const PP = this.view.getUint32(RP, !1),
                JP = PP >>> 2,
                AP = 4294967296 * (3 & PP) + this.view.getUint32(RP + 4, !1);
              return new Date(1e3 * AP + JP / 1e6)
            }
            if (12 === PP) {
              const PP = this.view.getUint32(RP, !1),
                JP = 4294967296 * this.view.getInt32(RP + 4, !1) + this.view.getUint32(RP + 8, !1);
              return new Date(1e3 * JP + PP / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${JP} of ${PP} bytes`)
        }
      }
    }
    const SP = new TextEncoder,
      GP = -(2n ** 63n),
      lP = 2n ** 63n - 1n,
      wP = 2n ** 64n - 1n;

    function IP(PP) {
      const JP = new gP;
      return JP.value(PP, 0), JP.bytes()
    }
    class gP {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(PP, JP) {
        if (JP > 512) throw new Error("msgpack: nested too deep");
        switch (typeof PP) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(PP ? 195 : 194);
          case "number":
            return void this.number(PP);
          case "bigint":
            return void this.bigint(PP);
          case "string":
            return void this.string(PP);
          case "object":
            if (null === PP) this.u8(192);
            else if (PP instanceof Uint8Array) this.head(PP.length, 196, -1, 197, 198), this.room(PP.length), this.buf.set(PP, this.at), this.at += PP.length;
            else if (Array.isArray(PP)) {
              this.head(PP.length, 220, 144, 220, 221);
              for (const RP of PP) this.value(RP, JP + 1)
            } else {
              var RP, AP;
              if (Object.getPrototypeOf(PP) !== Object.prototype && null !== Object.getPrototypeOf(PP)) throw new Error(`msgpack: can't encode a ${null!==(RP=null===(AP=PP.constructor)||void 0===AP?void 0:AP.name)&&void 0!==RP?RP:"object"}`);
              {
                const RP = Object.keys(PP);
                this.head(RP.length, 222, 128, 222, 223);
                for (const AP of RP) this.string(AP), this.value(PP[AP], JP + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof PP)
        }
      }
      number(PP) {
        Number.isInteger(PP) && PP >= -2147483648 && PP <= 4294967295 ? PP >= 0 ? PP < 128 ? this.u8(PP) : PP < 256 ? (this.u8(204), this.u8(PP)) : PP < 65536 ? (this.u8(205), this.u16(PP)) : (this.u8(206), this.u32(PP)) : PP >= -32 ? this.u8(PP + 256) : PP >= -128 ? (this.u8(208), this.u8(PP + 256)) : PP >= -32768 ? (this.u8(209), this.u16(PP + 65536)) : (this.u8(210), this.u32(PP >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, PP, !1), this.at += 8)
      }
      bigint(PP) {
        const JP = PP >= GP && PP <= lP;
        if (!JP && (PP < 0n || PP > wP)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(JP ? 211 : 207), this.room(8), JP ? this.view.setBigInt64(this.at, PP, !1) : this.view.setBigUint64(this.at, PP, !1), this.at += 8
      }
      string(PP) {
        const JP = SP.encode(PP);
        this.head(JP.length, 217, 160, 218, 219), this.room(JP.length), this.buf.set(JP, this.at), this.at += JP.length
      }
      head(PP, JP, RP, AP, fP) {
        RP >= 0 && PP < (160 === RP ? 32 : 16) ? this.u8(RP | PP) : JP !== AP && PP < 256 ? (this.u8(JP), this.u8(PP)) : PP < 65536 ? (this.u8(AP), this.u16(PP)) : (this.u8(fP), this.u32(PP))
      }
      room(PP) {
        if (this.at + PP <= this.buf.length) return;
        let JP = 2 * this.buf.length;
        for (; JP < this.at + PP;) JP *= 2;
        const RP = new Uint8Array(JP);
        RP.set(this.buf.subarray(0, this.at)), this.buf = RP, this.view = new DataView(RP.buffer)
      }
      u8(PP) {
        this.room(1), this.buf[this.at++] = PP
      }
      u16(PP) {
        this.room(2), this.view.setUint16(this.at, PP, !1), this.at += 2
      }
      u32(PP) {
        this.room(4), this.view.setUint32(this.at, PP, !1), this.at += 4
      }
    }
  },
  45163: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => SP
    });
    var AP = RP(45149);
    const fP = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class sP {
      constructor(PP) {
        this.buf = PP, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let PP = this.u8(),
          JP = 127 & PP,
          RP = 128;
        for (; 128 & PP;) {
          if (RP > 2 ** 63) throw new RangeError("avro: varint too long");
          PP = this.u8(), JP += (127 & PP) * RP, RP *= 128
        }
        return JP % 2 === 1 ? -(JP + 1) / 2 : JP / 2
      }
      float() {
        const PP = this.take(4);
        return this.floats().getFloat32(PP, !0)
      }
      double() {
        const PP = this.take(8);
        return this.floats().getFloat64(PP, !0)
      }
      str() {
        const PP = this.size(),
          JP = this.take(PP),
          RP = JP + PP;
        if (PP <= 32) {
          let PP = "";
          for (let AP = JP; AP < RP; AP++) {
            const sP = this.buf[AP];
            if (sP >= 128) return fP.decode(this.buf.subarray(JP, RP));
            PP += String.fromCharCode(sP)
          }
          return PP
        }
        return fP.decode(this.buf.subarray(JP, RP))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(PP) {
        const JP = this.take(PP);
        return this.buf.slice(JP, JP + PP)
      }
      index(PP) {
        const JP = this.long();
        if (!(JP >= 0 && JP < PP)) throw new RangeError(`avro: index ${JP} of ${PP}`);
        return JP
      }
      zg(PP) {
        const JP = [];
        for (let RP = this.long(); 0 !== RP; RP = this.long()) {
          RP = this.block(RP);
          for (let AP = 0; AP < RP; AP++) JP.push(PP(this))
        }
        return JP
      }
      map(PP) {
        const JP = {};
        for (let RP = this.long(); 0 !== RP; RP = this.long()) {
          RP = this.block(RP);
          for (let AP = 0; AP < RP; AP++) {
            JP[this.str()] = PP(this)
          }
        }
        return JP
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(PP) {
        let JP = PP;
        if (JP < 0 && (JP = -JP, this.long()), JP > this.buf.length - this.at) throw new RangeError(`avro: block of ${JP} items in ${this.buf.length-this.at} bytes`);
        return JP
      }
      floats() {
        return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
      }
      size() {
        const PP = this.long();
        if (PP < 0) throw new RangeError(`avro: length ${PP}`);
        return PP
      }
      u8() {
        const PP = this.buf[this.at];
        if (void 0 === PP) throw new RangeError("avro: truncated");
        return this.at++, PP
      }
      take(PP) {
        const JP = this.at;
        if (PP > this.buf.length - JP) throw new RangeError("avro: truncated");
        return this.at = JP + PP, JP
      }
    }

    function SP(PP, JP) {
      const RP = new sP(JP),
        fP = (0, AP.eb)(PP, RP);
      return RP.end(), fP
    }
  },
  45149: (PP, JP, RP) => {
    RP.d(JP, {
      A: () => fP,
      E: () => GP,
      H: () => vP,
      K: () => aP,
      M: () => hP,
      N: () => DP,
      O: () => IP,
      R: () => gP,
      S: () => YP,
      U: () => yP,
      Y: () => HP,
      ab: () => zP,
      db: () => lP,
      e: () => nP,
      eb: () => WP,
      f: () => pP,
      g: () => xP,
      h: () => LP,
      k: () => TP,
      l: () => AP,
      m: () => sP,
      p: () => ZP,
      r: () => jP,
      s: () => wP,
      v: () => SP,
      y: () => iP
    });
    const AP = 2,
      fP = 12,
      sP = 27,
      SP = 40,
      GP = 52,
      lP = 59,
      wP = 63,
      IP = 83,
      gP = 84,
      jP = 89,
      vP = 91,
      yP = 93,
      zP = 94,
      pP = 95,
      xP = 97,
      LP = 101,
      HP = 102,
      ZP = 73,
      nP = 16,
      DP = 86,
      TP = 60,
      hP = 17,
      aP = 56,
      YP = 100,
      iP = 81;

    function WP(PP, JP) {
      switch (PP) {
        case AP:
          return function(PP) {
            return {
              RP: tP(PP),
              sP: PP.float(),
              SP: PP.long()
            }
          }(JP);
        case fP:
          return function(PP) {
            return {
              WJ: oP(PP),
              mJ: oP(PP)
            }
          }(JP);
        case sP:
          return function(PP) {
            return {
              OJ: PP.bool(),
              rJ: oP(PP)
            }
          }(JP);
        case SP:
          return JP.str();
        case GP:
          return function(PP) {
            return {
              id: PP.long(),
              Zf: SJ(PP)
            }
          }(JP);
        case lP:
          return function(PP) {
            return {
              LA: oP(PP),
              HA: lJ(PP)
            }
          }(JP);
        case wP:
          return JP.str();
        case IP:
        case gP:
          return JP.long();
        case jP:
          return function(PP) {
            return {
              MP: PP.long(),
              UP: PP.bool(),
              tP: PP.float()
            }
          }(JP);
        case vP:
          return JP.long();
        case yP:
          return function(PP) {
            return {
              NJ: PP.bool(),
              cJ: gJ(PP)
            }
          }(JP);
        case zP:
          return function(PP) {
            return {
              id: PP.str(),
              position: IJ(PP),
              bs: jJ(PP),
              style: eP(PP),
              Es: PP.bool()
            }
          }(JP);
        case pP:
          return function(PP) {
            return {
              id: oP(PP)
            }
          }(JP);
        case xP:
          return function(PP) {
            return {
              vR: PP.long(),
              yR: PP.str(),
              zR: fJ(PP),
              pR: fJ(PP),
              xR: oP(PP),
              LR: oP(PP),
              HR: oP(PP),
              ZR: oP(PP),
              nR: oP(PP),
              DR: fJ(PP),
              hR: fJ(PP),
              aR: oP(PP),
              YR: oP(PP),
              iR: oP(PP)
            }
          }(JP);
        case LP:
          return JP.str();
        case HP:
          return JP.long();
        case ZP:
          return function(PP) {
            return {
              PJ: PP.long(),
              JJ: PP.str(),
              RJ: PP.float()
            }
          }(JP);
        case nP:
          return function(PP) {
            return {
              qs: PP.bool(),
              es: oP(PP),
              ds: PP.str(),
              Ks: yJ(PP),
              Bs: yJ(PP),
              Qs: PP.bool(),
              Cs: PP.long(),
              Ms: zJ(PP)
            }
          }(JP);
        case DP:
          return function(PP) {
            return {
              WR: oP(PP)
            }
          }(JP);
        case TP:
          return function(PP) {
            return {
              BJ: PP.str(),
              QJ: PP.str(),
              CJ: pJ(PP),
              MJ: PP.str(),
              UJ: EP(PP),
              tJ: PP.float()
            }
          }(JP);
        case hP:
          return function(PP) {
            return {
              BJ: PP.str(),
              QJ: PP.str(),
              CJ: pJ(PP)
            }
          }(JP);
        case aP:
          return function(PP) {
            return PP.zg(xJ)
          }(JP);
        case YP:
          return function(PP) {
            return {
              GP: HJ(PP),
              jP: BP(PP)
            }
          }(JP);
        case iP:
          return function(PP) {
            return {
              WA: PP.bool(),
              mA: oP(PP),
              OA: nJ(PP),
              XA: FJ(PP)
            }
          }(JP);
        default:
          throw new Error(`no reader for to-client message ${PP}`)
      }
    }

    function mP(PP) {
      return {
        entityName: PP.str()
      }
    }

    function OP(PP) {
      const JP = PP.index(4);
      return 0 === JP ? PP.str() : 1 === JP ? PP.long() : 2 === JP ? PP.bool() : mP(PP)
    }

    function rP(PP) {
      return 0 === PP.index(2) ? null : function(PP) {
        return PP.map(OP)
      }(PP)
    }

    function XP(PP) {
      return {
        translationKey: PP.str(),
        params: rP(PP)
      }
    }

    function oP(PP) {
      return 0 === PP.index(2) ? null : PP.str()
    }

    function NP(PP) {
      return 0 === PP.index(2) ? null : function(PP) {
        return {
          color: oP(PP),
          colour: oP(PP),
          fontSize: oP(PP)
        }
      }(PP)
    }

    function cP(PP) {
      return {
        icon: PP.str(),
        style: NP(PP)
      }
    }

    function FP(PP) {
      const JP = PP.index(3);
      return 0 === JP ? {
        string: PP.str()
      } : 1 === JP ? {
        styledEntityName: mP(PP)
      } : {
        styledTranslatedText: XP(PP)
      }
    }

    function kP(PP) {
      const JP = PP.index(3);
      return 0 === JP ? null : 1 === JP ? PP.str() : PP.long()
    }

    function qP(PP) {
      return 0 === PP.index(2) ? null : PP.float()
    }

    function eP(PP) {
      return 0 === PP.index(2) ? null : function(PP) {
        return {
          color: oP(PP),
          colour: oP(PP),
          fontWeight: kP(PP),
          fontStyle: oP(PP),
          fontSize: oP(PP),
          opacity: qP(PP)
        }
      }(PP)
    }

    function dP(PP) {
      return {
        str: FP(PP),
        style: eP(PP),
        clickableUrl: oP(PP)
      }
    }

    function KP(PP) {
      return PP.str()
    }

    function BP(PP) {
      return PP.zg(KP)
    }

    function QP(PP) {
      return 0 === PP.index(2) ? null : BP(PP)
    }

    function CP(PP) {
      return {
        type: PP.str(),
        progress: PP.float(),
        width: oP(PP),
        height: oP(PP),
        colours: QP(PP),
        backgroundColour: oP(PP)
      }
    }

    function MP(PP) {
      return {
        type: PP.str(),
        action: PP.str(),
        style: eP(PP)
      }
    }

    function UP(PP) {
      const JP = PP.index(7);
      return 0 === JP ? {
        string: PP.str()
      } : 1 === JP ? {
        entityName: mP(PP)
      } : 2 === JP ? {
        translatedText: XP(PP)
      } : 3 === JP ? {
        styledIcon: cP(PP)
      } : 4 === JP ? {
        AP: dP(PP)
      } : 5 === JP ? {
        styledProgressBar: CP(PP)
      } : {
        styledKeyBinding: MP(PP)
      }
    }

    function tP(PP) {
      return PP.zg(UP)
    }
    const bP = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function VP(PP) {
      return bP[PP.index(5)]
    }

    function EP(PP) {
      return 0 === PP.index(2) ? null : PP.double()
    }

    function uP(PP) {
      return 0 === PP.index(2) ? null : function(PP) {
        return {
          hf: EP(PP),
          af: PP.double(),
          Yf: PP.double(),
          Wf: PP.bool(),
          description: tP(PP),
          mf: PP.str(),
          scale: EP(PP),
          rotation: EP(PP)
        }
      }(PP)
    }

    function PJ(PP) {
      return 0 === PP.index(2) ? null : PP.bool()
    }

    function JJ(PP) {
      return 0 === PP.index(2) ? null : function(PP) {
        return {
          rf: PP.double(),
          icon: PP.str(),
          label: tP(PP),
          Xf: PP.bool(),
          scale: EP(PP),
          rotation: EP(PP),
          Nf: PJ(PP)
        }
      }(PP)
    }

    function RJ(PP) {
      return 0 === PP.index(2) ? null : function(PP) {
        return {
          hf: EP(PP),
          kf: PP.double(),
          qf: PP.double(),
          ef: PP.double(),
          gravity: PP.double(),
          df: PP.double(),
          Kf: PP.double(),
          Bf: PP.double(),
          Wf: PP.bool(),
          description: tP(PP),
          icon: oP(PP)
        }
      }(PP)
    }

    function AJ(PP) {
      return 0 === PP.index(2) ? null : function(PP) {
        return {
          speed: PP.double(),
          Cf: PP.double(),
          label: tP(PP),
          icon: oP(PP),
          scale: EP(PP),
          rotation: EP(PP)
        }
      }(PP)
    }

    function fJ(PP) {
      return 0 === PP.index(2) ? null : PP.long()
    }

    function sJ(PP) {
      return 0 === PP.index(2) ? null : function(PP) {
        return {
          Uf: PP.long(),
          tf: PP.double(),
          bf: PP.double(),
          Vf: fJ(PP),
          label: tP(PP),
          icon: oP(PP)
        }
      }(PP)
    }

    function SJ(PP) {
      return {
        type: VP(PP),
        progressBar: uP(PP),
        timedClick: JJ(PP),
        gravityBar: RJ(PP),
        precisionBar: AJ(PP),
        rhythmClick: sJ(PP)
      }
    }
    const GJ = ["playerGone", "rateLimited"];

    function lJ(PP) {
      return 0 === PP.index(2) ? null : function(PP) {
        return GJ[PP.index(2)]
      }(PP)
    }

    function wJ(PP) {
      return PP.float()
    }

    function IJ(PP) {
      return PP.zg(wJ)
    }

    function gJ(PP) {
      return 0 === PP.index(2) ? null : IJ(PP)
    }

    function jJ(PP) {
      return 0 === PP.index(2) ? null : tP(PP)
    }

    function vJ(PP) {
      return PP.long()
    }

    function yJ(PP) {
      return 0 === PP.index(2) ? null : function(PP) {
        return PP.zg(vJ)
      }(PP)
    }

    function zJ(PP) {
      return 0 === PP.index(2) ? null : function(PP) {
        return {
          ss: PP.str(),
          gs: PP.long()
        }
      }(PP)
    }

    function pJ(PP) {
      const JP = PP.index(3);
      return 0 === JP ? null : 1 === JP ? PP.str() : XP(PP)
    }

    function xJ(PP) {
      return {
        aA: PP.str(),
        YA: PP.str(),
        iA: PP.str()
      }
    }

    function LJ(PP) {
      return {
        lP: PP.str(),
        wP: oP(PP),
        IP: oP(PP),
        gP: BP(PP)
      }
    }

    function HJ(PP) {
      return PP.zg(LJ)
    }

    function ZJ(PP) {
      return {
        rA: PP.str(),
        x: PP.long(),
        y: PP.long(),
        z: PP.long()
      }
    }

    function nJ(PP) {
      return PP.zg(ZJ)
    }

    function DJ(PP) {
      return 0 === PP.index(2) ? null : function(PP) {
        return {
          Pf: PP.float(),
          Jf: PP.long(),
          Rf: PP.long()
        }
      }(PP)
    }

    function TJ(PP) {
      return {
        blockName: PP.str(),
        CA: PP.bool(),
        MA: PP.bool(),
        UA: PP.bool(),
        tA: PP.float(),
        bA: PP.float(),
        VA: PP.long(),
        EA: DJ(PP)
      }
    }

    function hJ(PP) {
      return 0 === PP.index(2) ? null : function(PP) {
        return PP.zg(TJ)
      }(PP)
    }

    function aJ(PP) {
      return {
        KA: PP.str(),
        BA: hJ(PP)
      }
    }

    function YJ(PP) {
      return {
        blockName: PP.str(),
        frequency: PP.float()
      }
    }

    function iJ(PP) {
      return PP.zg(YJ)
    }

    function WJ(PP) {
      return {
        sf: PP.str(),
        Sf: PP.str(),
        frequency: PP.float(),
        Gf: iJ(PP)
      }
    }

    function mJ(PP) {
      return PP.zg(WJ)
    }

    function OJ(PP) {
      return {
        blockName: PP.str(),
        radius: PP.long(),
        jf: PP.long(),
        cA: PP.long(),
        FA: PP.long(),
        vf: PP.float()
      }
    }

    function rJ(PP) {
      return PP.zg(OJ)
    }

    function XJ(PP) {
      return {
        cA: PP.long(),
        FA: PP.long(),
        kA: PP.long(),
        qA: PP.bool(),
        eA: aJ(PP),
        Af: mJ(PP),
        wf: rJ(PP)
      }
    }

    function oJ(PP) {
      return PP.zg(XJ)
    }

    function NJ(PP) {
      return 0 === PP.index(2) ? null : function(PP) {
        return {
          name: PP.str(),
          Lf: oP(PP)
        }
      }(PP)
    }

    function cJ(PP) {
      return 0 === PP.index(2) ? null : function(PP) {
        return {
          terrain: NJ(PP),
          Hf: rJ(PP)
        }
      }(PP)
    }

    function FJ(PP) {
      return 0 === PP.index(2) ? null : function(PP) {
        return {
          layers: oJ(PP),
          yf: cJ(PP)
        }
      }(PP)
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);