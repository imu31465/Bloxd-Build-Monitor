export const id = 350;
export const ids = [350];
export const modules = {
  44207: (II, JI, iI) => {
    iI.d(JI, {
      b: () => wI,
      f: () => gI,
      g: () => EI
    });
    var pI = iI(44212),
      rI = iI(7856),
      mI = iI(44220);

    function EI(II) {
      return II.payloadKind === rI.qc.Msgpack ? (0, pI.c)(II.payload) : void 0
    }

    function gI(II, JI) {
      if (JI.payloadKind === rI.qc.Bytes || JI.payloadKind === rI.qc.MsgpackBin) return (0, mI.b)(II, JI.payload)
    }

    function wI(II) {
      return null !== II && "object" === typeof II
    }
  },
  44227: (II, JI, iI) => {
    iI.d(JI, {
      b: () => xI,
      c: () => kI,
      d: () => eI,
      g: () => uI,
      j: () => LI
    });
    var pI = iI(7856),
      rI = iI(41896);
    const mI = new Map,
      EI = new Set,
      gI = new Set;
    let wI = 0,
      MI = 0;

    function uI(II, JI) {
      let iI = mI.get(II);
      return iI || (iI = new Set, mI.set(II, iI)), iI.add(JI), () => {
        iI.delete(JI)
      }
    }

    function xI() {
      return 0 !== wI
    }

    function kI(II) {
      return EI.add(II), () => {
        EI.delete(II)
      }
    }

    function eI(II) {
      return gI.add(II), () => {
        gI.delete(II)
      }
    }
    const PI = "A raw message listener threw";

    function DI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EI;
      for (const pI of JI) try {
        pI()
      } catch (iI) {
        II ? (0, rI.r)(iI, PI) : console.error(PI, iI)
      }
    }
    const LI = {
      fire: function(II) {
        if ("connection" === II.type) {
          const JI = II.phase === pI.E.Activated && II.conn !== wI && II.conn > MI,
            iI = (II.phase === pI.E.Left || II.phase === pI.E.Closed) && II.conn === wI;
          return void(JI || iI ? (wI = JI ? II.conn : 0, DI(!0)) : II.phase === pI.E.Resumed && 0 !== wI && II.conn > MI && (wI = II.conn, DI(!0, gI)))
        }
        const JI = mI.get(II.ME);
        if (JI && II.conn === wI && 0 !== wI)
          for (const pI of JI) try {
            pI(II)
          } catch (iI) {
            (0, rI.r)(iI, PI)
          }
      },
      close: function(II) {
        MI = Math.max(MI, II, wI), 0 !== wI && (wI = 0, DI(!1))
      }
    }
  },
  44212: (II, JI, iI) => {
    iI.d(JI, {
      c: () => rI,
      f: () => uI
    });
    const pI = new TextDecoder;

    function rI(II) {
      const JI = new mI(II),
        iI = JI.value();
      if (JI.at !== II.length) throw new Error(`msgpack: ${II.length-JI.at} bytes after the value`);
      return iI
    }
    class mI {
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
        const JI = this.at;
        if (JI + II > this.bytes.length) throw new Error(`msgpack: ${II} bytes past the end at ${JI}`);
        return this.at = JI + II, JI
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
        const JI = this.take(8);
        return II ? this.view.getBigInt64(JI, !1) : this.view.getBigUint64(JI, !1)
      }
      str(II) {
        const JI = this.take(II),
          iI = this.bytes;
        if (II < 16) {
          let rI = "";
          for (let mI = JI; mI < JI + II; mI++) {
            const EI = iI[mI];
            if (EI >= 128) return pI.decode(iI.subarray(JI, JI + II));
            rI += String.fromCharCode(EI)
          }
          return rI
        }
        return pI.decode(iI.subarray(JI, JI + II))
      }
      bin(II) {
        const JI = this.take(II);
        return this.bytes.subarray(JI, JI + II)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(II) {
        this.enter();
        const JI = [];
        for (let iI = 0; iI < II; iI++) JI.push(this.value());
        return this.depth--, JI
      }
      map(II) {
        this.enter();
        const JI = {};
        for (let iI = 0; iI < II; iI++) {
          const II = this.value(),
            iI = this.value();
          JI["__proto__" === II ? "__proto_" : String(II)] = iI
        }
        return this.depth--, JI
      }
      ext(II) {
        const JI = this.view.getInt8(this.take(1)),
          iI = this.take(II);
        if (0 !== JI) {
          if (-1 === JI) {
            if (1 === II) return new Date(NaN);
            if (4 === II) return new Date(1e3 * this.view.getUint32(iI, !1));
            if (8 === II) {
              const II = this.view.getUint32(iI, !1),
                JI = II >>> 2,
                pI = 4294967296 * (3 & II) + this.view.getUint32(iI + 4, !1);
              return new Date(1e3 * pI + JI / 1e6)
            }
            if (12 === II) {
              const II = this.view.getUint32(iI, !1),
                JI = 4294967296 * this.view.getInt32(iI + 4, !1) + this.view.getUint32(iI + 8, !1);
              return new Date(1e3 * JI + II / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${JI} of ${II} bytes`)
        }
      }
    }
    const EI = new TextEncoder,
      gI = -(2n ** 63n),
      wI = 2n ** 63n - 1n,
      MI = 2n ** 64n - 1n;

    function uI(II) {
      const JI = new xI;
      return JI.value(II, 0), JI.bytes()
    }
    class xI {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(II, JI) {
        if (JI > 512) throw new Error("msgpack: nested too deep");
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
              for (const iI of II) this.value(iI, JI + 1)
            } else {
              var iI, pI;
              if (Object.getPrototypeOf(II) !== Object.prototype && null !== Object.getPrototypeOf(II)) throw new Error(`msgpack: can't encode a ${null!==(iI=null===(pI=II.constructor)||void 0===pI?void 0:pI.name)&&void 0!==iI?iI:"object"}`);
              {
                const iI = Object.keys(II);
                this.head(iI.length, 222, 128, 222, 223);
                for (const pI of iI) this.string(pI), this.value(II[pI], JI + 1)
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
        const JI = II >= gI && II <= wI;
        if (!JI && (II < 0n || II > MI)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(JI ? 211 : 207), this.room(8), JI ? this.view.setBigInt64(this.at, II, !1) : this.view.setBigUint64(this.at, II, !1), this.at += 8
      }
      string(II) {
        const JI = EI.encode(II);
        this.head(JI.length, 217, 160, 218, 219), this.room(JI.length), this.buf.set(JI, this.at), this.at += JI.length
      }
      head(II, JI, iI, pI, rI) {
        iI >= 0 && II < (160 === iI ? 32 : 16) ? this.u8(iI | II) : JI !== pI && II < 256 ? (this.u8(JI), this.u8(II)) : II < 65536 ? (this.u8(pI), this.u16(II)) : (this.u8(rI), this.u32(II))
      }
      room(II) {
        if (this.at + II <= this.buf.length) return;
        let JI = 2 * this.buf.length;
        for (; JI < this.at + II;) JI *= 2;
        const iI = new Uint8Array(JI);
        iI.set(this.buf.subarray(0, this.at)), this.buf = iI, this.view = new DataView(iI.buffer)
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
  44220: (II, JI, iI) => {
    iI.d(JI, {
      b: () => EI
    });
    var pI = iI(44199);
    const rI = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class mI {
      constructor(II) {
        this.buf = II, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let II = this.u8(),
          JI = 127 & II,
          iI = 128;
        for (; 128 & II;) {
          if (iI > 2 ** 63) throw new RangeError("avro: varint too long");
          II = this.u8(), JI += (127 & II) * iI, iI *= 128
        }
        return JI % 2 === 1 ? -(JI + 1) / 2 : JI / 2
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
          JI = this.take(II),
          iI = JI + II;
        if (II <= 32) {
          let II = "";
          for (let pI = JI; pI < iI; pI++) {
            const mI = this.buf[pI];
            if (mI >= 128) return rI.decode(this.buf.subarray(JI, iI));
            II += String.fromCharCode(mI)
          }
          return II
        }
        return rI.decode(this.buf.subarray(JI, iI))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(II) {
        const JI = this.take(II);
        return this.buf.slice(JI, JI + II)
      }
      index(II) {
        const JI = this.long();
        if (!(JI >= 0 && JI < II)) throw new RangeError(`avro: index ${JI} of ${II}`);
        return JI
      }
      Xx(II) {
        const JI = [];
        for (let iI = this.long(); 0 !== iI; iI = this.long()) {
          iI = this.block(iI);
          for (let pI = 0; pI < iI; pI++) JI.push(II(this))
        }
        return JI
      }
      map(II) {
        const JI = {};
        for (let iI = this.long(); 0 !== iI; iI = this.long()) {
          iI = this.block(iI);
          for (let pI = 0; pI < iI; pI++) {
            JI[this.str()] = II(this)
          }
        }
        return JI
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(II) {
        let JI = II;
        if (JI < 0 && (JI = -JI, this.long()), JI > this.buf.length - this.at) throw new RangeError(`avro: block of ${JI} items in ${this.buf.length-this.at} bytes`);
        return JI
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
        const JI = this.at;
        if (II > this.buf.length - JI) throw new RangeError("avro: truncated");
        return this.at = JI + II, JI
      }
    }

    function EI(II, JI) {
      const iI = new mI(JI),
        rI = (0, pI.sb)(II, iI);
      return iI.end(), rI
    }
  },
  44199: (II, JI, iI) => {
    iI.d(JI, {
      A: () => MI,
      E: () => EI,
      I: () => FI,
      M: () => rI,
      N: () => gI,
      O: () => eI,
      Q: () => nI,
      R: () => cI,
      V: () => KI,
      Z: () => uI,
      ab: () => xI,
      c: () => ZI,
      cb: () => CI,
      e: () => LI,
      gb: () => PI,
      h: () => XI,
      j: () => HI,
      jb: () => qI,
      lb: () => DI,
      n: () => yI,
      ob: () => wI,
      p: () => pI,
      sb: () => NI,
      t: () => mI,
      x: () => hI,
      y: () => kI
    });
    const pI = 2,
      rI = 12,
      mI = 27,
      EI = 40,
      gI = 52,
      wI = 59,
      MI = 63,
      uI = 83,
      xI = 84,
      kI = 89,
      eI = 91,
      PI = 93,
      DI = 94,
      LI = 95,
      XI = 97,
      HI = 101,
      qI = 102,
      hI = 73,
      ZI = 16,
      KI = 86,
      yI = 60,
      cI = 17,
      nI = 56,
      CI = 100,
      FI = 81;

    function NI(II, JI) {
      switch (II) {
        case pI:
          return function(II) {
            return {
              II: UI(II),
              pI: II.float(),
              rI: II.long()
            }
          }(JI);
        case rI:
          return function(II) {
            return {
              wr: GI(II),
              Mr: GI(II)
            }
          }(JI);
        case mI:
          return function(II) {
            return {
              rE: II.bool(),
              mE: GI(II)
            }
          }(JI);
        case EI:
          return JI.str();
        case gI:
          return function(II) {
            return {
              id: II.long(),
              ai: EJ(II)
            }
          }(JI);
        case wI:
          return function(II) {
            return {
              Vi: GI(II),
              bi: wJ(II)
            }
          }(JI);
        case MI:
          return JI.str();
        case uI:
        case xI:
          return JI.long();
        case kI:
          return function(II) {
            return {
              hp: II.long(),
              Zp: II.bool(),
              Kp: II.float()
            }
          }(JI);
        case eI:
          return JI.long();
        case PI:
          return function(II) {
            return {
              Er: II.bool(),
              gr: xJ(II)
            }
          }(JI);
        case DI:
          return function(II) {
            return {
              id: II.str(),
              position: uJ(II),
              sJ: kJ(II),
              style: SI(II),
              SJ: II.bool()
            }
          }(JI);
        case LI:
          return function(II) {
            return {
              id: GI(II)
            }
          }(JI);
        case XI:
          return function(II) {
            return {
              yp: II.long(),
              cp: II.str(),
              np: rJ(II),
              Cp: rJ(II),
              Fp: GI(II),
              Np: GI(II),
              Ap: GI(II),
              Vp: GI(II),
              bp: GI(II),
              Wp: rJ(II),
              Gp: rJ(II),
              jp: GI(II),
              fp: GI(II),
              sp: GI(II)
            }
          }(JI);
        case HI:
          return JI.str();
        case qI:
          return JI.long();
        case hI:
          return function(II) {
            return {
              Tp: II.long(),
              dp: II.str(),
              ap: II.float()
            }
          }(JI);
        case ZI:
          return function(II) {
            return {
              kI: II.bool(),
              eI: GI(II),
              DI: II.str(),
              LI: PJ(II),
              XI: PJ(II),
              HI: II.bool(),
              qI: II.long(),
              hI: DJ(II)
            }
          }(JI);
        case KI:
          return function(II) {
            return {
              HJ: GI(II)
            }
          }(JI);
        case yI:
          return function(II) {
            return {
              Gi: II.str(),
              ji: II.str(),
              oi: LJ(II),
              Nm: II.str(),
              Am: zI(II),
              Vm: II.float()
            }
          }(JI);
        case cI:
          return function(II) {
            return {
              Gi: II.str(),
              ji: II.str(),
              oi: LJ(II)
            }
          }(JI);
        case nI:
          return function(II) {
            return II.Xx(XJ)
          }(JI);
        case CI:
          return function(II) {
            return {
              xJ: qJ(II),
              LJ: aI(II)
            }
          }(JI);
        case FI:
          return function(II) {
            return {
              br: II.bool(),
              Wr: GI(II),
              Gr: ZJ(II),
              sr: fJ(II),
              Fm: II.bool()
            }
          }(JI);
        default:
          throw new Error(`no reader for to-client message ${II}`)
      }
    }

    function AI(II) {
      return {
        entityName: II.str()
      }
    }

    function VI(II) {
      const JI = II.index(4);
      return 0 === JI ? II.str() : 1 === JI ? II.long() : 2 === JI ? II.bool() : AI(II)
    }

    function bI(II) {
      return 0 === II.index(2) ? null : function(II) {
        return II.map(VI)
      }(II)
    }

    function WI(II) {
      return {
        translationKey: II.str(),
        params: bI(II)
      }
    }

    function GI(II) {
      return 0 === II.index(2) ? null : II.str()
    }

    function jI(II) {
      return 0 === II.index(2) ? null : function(II) {
        return {
          color: GI(II),
          colour: GI(II),
          fontSize: GI(II)
        }
      }(II)
    }

    function oI(II) {
      return {
        icon: II.str(),
        style: jI(II)
      }
    }

    function fI(II) {
      const JI = II.index(3);
      return 0 === JI ? {
        string: II.str()
      } : 1 === JI ? {
        styledEntityName: AI(II)
      } : {
        styledTranslatedText: WI(II)
      }
    }

    function sI(II) {
      const JI = II.index(3);
      return 0 === JI ? null : 1 === JI ? II.str() : II.long()
    }

    function tI(II) {
      return 0 === II.index(2) ? null : II.float()
    }

    function SI(II) {
      return 0 === II.index(2) ? null : function(II) {
        return {
          color: GI(II),
          colour: GI(II),
          fontWeight: sI(II),
          fontStyle: GI(II),
          fontSize: GI(II),
          opacity: tI(II)
        }
      }(II)
    }

    function TI(II) {
      return {
        str: fI(II),
        style: SI(II),
        clickableUrl: GI(II)
      }
    }

    function dI(II) {
      return II.str()
    }

    function aI(II) {
      return II.Xx(dI)
    }

    function OI(II) {
      return 0 === II.index(2) ? null : aI(II)
    }

    function YI(II) {
      return {
        type: II.str(),
        progress: II.float(),
        width: GI(II),
        height: GI(II),
        colours: OI(II),
        backgroundColour: GI(II)
      }
    }

    function RI(II) {
      return {
        type: II.str(),
        action: II.str(),
        style: SI(II)
      }
    }

    function QI(II) {
      const JI = II.index(7);
      return 0 === JI ? {
        string: II.str()
      } : 1 === JI ? {
        entityName: AI(II)
      } : 2 === JI ? {
        translatedText: WI(II)
      } : 3 === JI ? {
        styledIcon: oI(II)
      } : 4 === JI ? {
        JI: TI(II)
      } : 5 === JI ? {
        styledProgressBar: YI(II)
      } : {
        styledKeyBinding: RI(II)
      }
    }

    function UI(II) {
      return II.Xx(QI)
    }
    const lI = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function vI(II) {
      return lI[II.index(5)]
    }

    function zI(II) {
      return 0 === II.index(2) ? null : II.double()
    }

    function BI(II) {
      return 0 === II.index(2) ? null : function(II) {
        return {
          Qi: zI(II),
          Ui: II.double(),
          li: II.double(),
          zi: II.bool(),
          description: UI(II),
          Bi: II.str(),
          scale: zI(II),
          rotation: zI(II)
        }
      }(II)
    }

    function IJ(II) {
      return 0 === II.index(2) ? null : II.bool()
    }

    function JJ(II) {
      return 0 === II.index(2) ? null : function(II) {
        return {
          Jp: II.double(),
          icon: II.str(),
          label: UI(II),
          pp: II.bool(),
          scale: zI(II),
          rotation: zI(II),
          rp: IJ(II)
        }
      }(II)
    }

    function iJ(II) {
      return 0 === II.index(2) ? null : function(II) {
        return {
          Qi: zI(II),
          Ep: II.double(),
          gp: II.double(),
          wp: II.double(),
          gravity: II.double(),
          Mp: II.double(),
          xp: II.double(),
          kp: II.double(),
          zi: II.bool(),
          description: UI(II),
          icon: GI(II)
        }
      }(II)
    }

    function pJ(II) {
      return 0 === II.index(2) ? null : function(II) {
        return {
          speed: II.double(),
          Pp: II.double(),
          label: UI(II),
          icon: GI(II),
          scale: zI(II),
          rotation: zI(II)
        }
      }(II)
    }

    function rJ(II) {
      return 0 === II.index(2) ? null : II.long()
    }

    function mJ(II) {
      return 0 === II.index(2) ? null : function(II) {
        return {
          Lp: II.long(),
          Xp: II.double(),
          Hp: II.double(),
          qp: rJ(II),
          label: UI(II),
          icon: GI(II)
        }
      }(II)
    }

    function EJ(II) {
      return {
        type: vI(II),
        progressBar: BI(II),
        timedClick: JJ(II),
        gravityBar: iJ(II),
        precisionBar: pJ(II),
        rhythmClick: mJ(II)
      }
    }
    const gJ = ["playerGone", "rateLimited"];

    function wJ(II) {
      return 0 === II.index(2) ? null : function(II) {
        return gJ[II.index(2)]
      }(II)
    }

    function MJ(II) {
      return II.float()
    }

    function uJ(II) {
      return II.Xx(MJ)
    }

    function xJ(II) {
      return 0 === II.index(2) ? null : uJ(II)
    }

    function kJ(II) {
      return 0 === II.index(2) ? null : UI(II)
    }

    function eJ(II) {
      return II.long()
    }

    function PJ(II) {
      return 0 === II.index(2) ? null : function(II) {
        return II.Xx(eJ)
      }(II)
    }

    function DJ(II) {
      return 0 === II.index(2) ? null : function(II) {
        return {
          KI: II.str(),
          yI: II.long()
        }
      }(II)
    }

    function LJ(II) {
      const JI = II.index(3);
      return 0 === JI ? null : 1 === JI ? II.str() : WI(II)
    }

    function XJ(II) {
      return {
        mI: II.str(),
        EI: II.str(),
        gI: II.str()
      }
    }

    function HJ(II) {
      return {
        kJ: II.str(),
        eJ: GI(II),
        PJ: GI(II),
        DJ: aI(II)
      }
    }

    function qJ(II) {
      return II.Xx(HJ)
    }

    function hJ(II) {
      return {
        jr: II.str(),
        x: II.long(),
        y: II.long(),
        z: II.long()
      }
    }

    function ZJ(II) {
      return II.Xx(hJ)
    }

    function KJ(II) {
      return 0 === II.index(2) ? null : function(II) {
        return {
          gm: II.float(),
          wm: II.long(),
          Mm: II.long()
        }
      }(II)
    }

    function yJ(II) {
      return {
        blockName: II.str(),
        zr: II.bool(),
        Br: II.bool(),
        Im: II.bool(),
        Jm: II.float(),
        im: II.float(),
        pm: II.long(),
        rm: KJ(II)
      }
    }

    function cJ(II) {
      return 0 === II.index(2) ? null : function(II) {
        return II.Xx(yJ)
      }(II)
    }

    function nJ(II) {
      return {
        Ur: II.str(),
        lr: cJ(II)
      }
    }

    function CJ(II) {
      return {
        blockName: II.str(),
        frequency: II.float()
      }
    }

    function FJ(II) {
      return II.Xx(CJ)
    }

    function NJ(II) {
      return {
        km: II.str(),
        Pm: II.str(),
        frequency: II.float(),
        Dm: FJ(II)
      }
    }

    function AJ(II) {
      return II.Xx(NJ)
    }

    function VJ(II) {
      return {
        blockName: II.str(),
        radius: II.long(),
        qm: II.long(),
        Tr: II.long(),
        dr: II.long(),
        hm: II.float()
      }
    }

    function bJ(II) {
      return II.Xx(VJ)
    }

    function WJ(II) {
      return {
        Tr: II.long(),
        dr: II.long(),
        ar: II.long(),
        Yr: II.bool(),
        Rr: nJ(II),
        um: AJ(II),
        Xm: bJ(II)
      }
    }

    function GJ(II) {
      return II.Xx(WJ)
    }

    function jJ(II) {
      return 0 === II.index(2) ? null : function(II) {
        return {
          name: II.str(),
          nm: GI(II)
        }
      }(II)
    }

    function oJ(II) {
      return 0 === II.index(2) ? null : function(II) {
        return {
          terrain: jJ(II),
          Cm: bJ(II)
        }
      }(II)
    }

    function fJ(II) {
      return 0 === II.index(2) ? null : function(II) {
        return {
          layers: GJ(II),
          Zm: oJ(II)
        }
      }(II)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);