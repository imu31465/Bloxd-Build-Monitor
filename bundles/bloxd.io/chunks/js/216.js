export const id = 216;
export const ids = [216];
export const modules = {
  43137: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => LC,
      e: () => KC,
      f: () => AC
    });
    var oC = lC(43141),
      aC = lC(5928),
      PC = lC(43150);

    function AC(CC) {
      return CC.payloadKind === aC.hc.Msgpack ? (0, oC.d)(CC.payload) : void 0
    }

    function KC(CC, DC) {
      if (DC.payloadKind === aC.hc.Bytes || DC.payloadKind === aC.hc.MsgpackBin) return (0, PC.e)(CC, DC.payload)
    }

    function LC(CC) {
      return null !== CC && "object" === typeof CC
    }
  },
  43154: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => cC,
      i: () => hC,
      l: () => kC,
      m: () => bC,
      n: () => yC
    });
    var oC = lC(5928),
      aC = lC(38286);
    const PC = new Map,
      AC = new Set,
      KC = new Set;
    let LC = 0,
      vC = 0;

    function bC(CC, DC) {
      let lC = PC.get(CC);
      return lC || (lC = new Set, PC.set(CC, lC)), lC.add(DC), () => {
        lC.delete(DC)
      }
    }

    function cC() {
      return 0 !== LC
    }

    function hC(CC) {
      return AC.add(CC), () => {
        AC.delete(CC)
      }
    }

    function kC(CC) {
      return KC.add(CC), () => {
        KC.delete(CC)
      }
    }
    const QC = "A raw message listener threw";

    function rC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AC;
      for (const oC of DC) try {
        oC()
      } catch (lC) {
        CC ? (0, aC.k)(lC, QC) : console.error(QC, lC)
      }
    }
    const yC = {
      fire: function(CC) {
        if ("connection" === CC.type) {
          const DC = CC.phase === oC.C.Activated && CC.conn !== LC && CC.conn > vC,
            lC = (CC.phase === oC.C.Left || CC.phase === oC.C.Closed) && CC.conn === LC;
          return void(DC || lC ? (LC = DC ? CC.conn : 0, rC(!0)) : CC.phase === oC.C.Resumed && 0 !== LC && CC.conn > vC && (LC = CC.conn, rC(!0, KC)))
        }
        const DC = PC.get(CC.IA);
        if (DC && CC.conn === LC && 0 !== LC)
          for (const oC of DC) try {
            oC(CC)
          } catch (lC) {
            (0, aC.k)(lC, QC)
          }
      },
      close: function(CC) {
        vC = Math.max(vC, CC, LC), 0 !== LC && (LC = 0, rC(!1))
      }
    }
  },
  43122: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => vC,
      f: () => LC,
      i: () => KC
    });
    var oC = lC(1404),
      aC = lC(43104);
    const PC = new TextDecoder,
      AC = new TextEncoder;

    function KC(CC, DC) {
      const lC = CC.queries.entityName(DC);
      if (lC === aC.Dc) return;
      const AC = CC.memoryData(CC.scratch(), 4 + lC, 4, "entity_name's answer");
      if (!AC) return;
      const KC = AC.getUint32(0, !0),
        LC = PC.decode(new Uint8Array(AC.buffer, AC.byteOffset + 4, lC));
      return (0, oC.d)(LC, !1, KC === aC.Hd ? null : KC)
    }

    function LC(CC, DC, lC) {
      const oC = AC.encode(lC);
      if (oC.length > aC.tb) return !1;
      const PC = CC.memoryView(Uint8Array, CC.scratch(), oC.length, "has_effect's name");
      return !!PC && (PC.set(oC), 1 === CC.queries.hasEffect(DC, oC.length))
    }

    function vC(CC, DC, lC, oC) {
      const AC = CC.queries.blockData(DC, lC, oC);
      if (AC === aC.Dc) return;
      const KC = CC.memoryView(Uint8Array, CC.scratch(), AC, "block_data's answer");
      return KC ? JSON.parse(PC.decode(KC)) : void 0
    }
  },
  43141: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => aC,
      e: () => bC
    });
    const oC = new TextDecoder;

    function aC(CC) {
      const DC = new PC(CC),
        lC = DC.value();
      if (DC.at !== CC.length) throw new Error(`msgpack: ${CC.length-DC.at} bytes after the value`);
      return lC
    }
    class PC {
      constructor(CC) {
        this.bytes = CC, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(CC.buffer, CC.byteOffset, CC.byteLength)
      }
      value() {
        const CC = this.u8();
        if (CC <= 127) return CC;
        if (CC >= 224) return CC - 256;
        if (CC >= 128 && CC <= 143) return this.map(15 & CC);
        if (CC >= 144 && CC <= 159) return this.array(15 & CC);
        if (CC >= 160 && CC <= 191) return this.str(31 & CC);
        switch (CC) {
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
            throw new Error(`msgpack: unknown byte 0x${CC.toString(16)} at ${this.at-1}`)
        }
      }
      take(CC) {
        const DC = this.at;
        if (DC + CC > this.bytes.length) throw new Error(`msgpack: ${CC} bytes past the end at ${DC}`);
        return this.at = DC + CC, DC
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
      int64(CC) {
        const DC = this.take(8);
        return CC ? this.view.getBigInt64(DC, !1) : this.view.getBigUint64(DC, !1)
      }
      str(CC) {
        const DC = this.take(CC),
          lC = this.bytes;
        if (CC < 16) {
          let aC = "";
          for (let PC = DC; PC < DC + CC; PC++) {
            const AC = lC[PC];
            if (AC >= 128) return oC.decode(lC.subarray(DC, DC + CC));
            aC += String.fromCharCode(AC)
          }
          return aC
        }
        return oC.decode(lC.subarray(DC, DC + CC))
      }
      bin(CC) {
        const DC = this.take(CC);
        return this.bytes.subarray(DC, DC + CC)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(CC) {
        this.enter();
        const DC = [];
        for (let lC = 0; lC < CC; lC++) DC.push(this.value());
        return this.depth--, DC
      }
      map(CC) {
        this.enter();
        const DC = {};
        for (let lC = 0; lC < CC; lC++) {
          const CC = this.value(),
            lC = this.value();
          DC["__proto__" === CC ? "__proto_" : String(CC)] = lC
        }
        return this.depth--, DC
      }
      ext(CC) {
        const DC = this.view.getInt8(this.take(1)),
          lC = this.take(CC);
        if (0 !== DC) {
          if (-1 === DC) {
            if (1 === CC) return new Date(NaN);
            if (4 === CC) return new Date(1e3 * this.view.getUint32(lC, !1));
            if (8 === CC) {
              const CC = this.view.getUint32(lC, !1),
                DC = CC >>> 2,
                oC = 4294967296 * (3 & CC) + this.view.getUint32(lC + 4, !1);
              return new Date(1e3 * oC + DC / 1e6)
            }
            if (12 === CC) {
              const CC = this.view.getUint32(lC, !1),
                DC = 4294967296 * this.view.getInt32(lC + 4, !1) + this.view.getUint32(lC + 8, !1);
              return new Date(1e3 * DC + CC / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${DC} of ${CC} bytes`)
        }
      }
    }
    const AC = new TextEncoder,
      KC = -(2n ** 63n),
      LC = 2n ** 63n - 1n,
      vC = 2n ** 64n - 1n;

    function bC(CC) {
      const DC = new cC;
      return DC.value(CC, 0), DC.bytes()
    }
    class cC {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(CC, DC) {
        if (DC > 512) throw new Error("msgpack: nested too deep");
        switch (typeof CC) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(CC ? 195 : 194);
          case "number":
            return void this.number(CC);
          case "bigint":
            return void this.bigint(CC);
          case "string":
            return void this.string(CC);
          case "object":
            if (null === CC) this.u8(192);
            else if (CC instanceof Uint8Array) this.head(CC.length, 196, -1, 197, 198), this.room(CC.length), this.buf.set(CC, this.at), this.at += CC.length;
            else if (Array.isArray(CC)) {
              this.head(CC.length, 220, 144, 220, 221);
              for (const lC of CC) this.value(lC, DC + 1)
            } else {
              var lC, oC;
              if (Object.getPrototypeOf(CC) !== Object.prototype && null !== Object.getPrototypeOf(CC)) throw new Error(`msgpack: can't encode a ${null!==(lC=null===(oC=CC.constructor)||void 0===oC?void 0:oC.name)&&void 0!==lC?lC:"object"}`);
              {
                const lC = Object.keys(CC);
                this.head(lC.length, 222, 128, 222, 223);
                for (const oC of lC) this.string(oC), this.value(CC[oC], DC + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof CC)
        }
      }
      number(CC) {
        Number.isInteger(CC) && CC >= -2147483648 && CC <= 4294967295 ? CC >= 0 ? CC < 128 ? this.u8(CC) : CC < 256 ? (this.u8(204), this.u8(CC)) : CC < 65536 ? (this.u8(205), this.u16(CC)) : (this.u8(206), this.u32(CC)) : CC >= -32 ? this.u8(CC + 256) : CC >= -128 ? (this.u8(208), this.u8(CC + 256)) : CC >= -32768 ? (this.u8(209), this.u16(CC + 65536)) : (this.u8(210), this.u32(CC >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, CC, !1), this.at += 8)
      }
      bigint(CC) {
        const DC = CC >= KC && CC <= LC;
        if (!DC && (CC < 0n || CC > vC)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(DC ? 211 : 207), this.room(8), DC ? this.view.setBigInt64(this.at, CC, !1) : this.view.setBigUint64(this.at, CC, !1), this.at += 8
      }
      string(CC) {
        const DC = AC.encode(CC);
        this.head(DC.length, 217, 160, 218, 219), this.room(DC.length), this.buf.set(DC, this.at), this.at += DC.length
      }
      head(CC, DC, lC, oC, aC) {
        lC >= 0 && CC < (160 === lC ? 32 : 16) ? this.u8(lC | CC) : DC !== oC && CC < 256 ? (this.u8(DC), this.u8(CC)) : CC < 65536 ? (this.u8(oC), this.u16(CC)) : (this.u8(aC), this.u32(CC))
      }
      room(CC) {
        if (this.at + CC <= this.buf.length) return;
        let DC = 2 * this.buf.length;
        for (; DC < this.at + CC;) DC *= 2;
        const lC = new Uint8Array(DC);
        lC.set(this.buf.subarray(0, this.at)), this.buf = lC, this.view = new DataView(lC.buffer)
      }
      u8(CC) {
        this.room(1), this.buf[this.at++] = CC
      }
      u16(CC) {
        this.room(2), this.view.setUint16(this.at, CC, !1), this.at += 2
      }
      u32(CC) {
        this.room(4), this.view.setUint32(this.at, CC, !1), this.at += 4
      }
    }
  },
  43150: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => AC
    });
    var oC = lC(43129);
    const aC = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class PC {
      constructor(CC) {
        this.buf = CC, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let CC = this.u8(),
          DC = 127 & CC,
          lC = 128;
        for (; 128 & CC;) {
          if (lC > 2 ** 63) throw new RangeError("avro: varint too long");
          CC = this.u8(), DC += (127 & CC) * lC, lC *= 128
        }
        return DC % 2 === 1 ? -(DC + 1) / 2 : DC / 2
      }
      float() {
        const CC = this.take(4);
        return this.floats().getFloat32(CC, !0)
      }
      double() {
        const CC = this.take(8);
        return this.floats().getFloat64(CC, !0)
      }
      str() {
        const CC = this.size(),
          DC = this.take(CC),
          lC = DC + CC;
        if (CC <= 32) {
          let CC = "";
          for (let oC = DC; oC < lC; oC++) {
            const PC = this.buf[oC];
            if (PC >= 128) return aC.decode(this.buf.subarray(DC, lC));
            CC += String.fromCharCode(PC)
          }
          return CC
        }
        return aC.decode(this.buf.subarray(DC, lC))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(CC) {
        const DC = this.take(CC);
        return this.buf.slice(DC, DC + CC)
      }
      index(CC) {
        const DC = this.long();
        if (!(DC >= 0 && DC < CC)) throw new RangeError(`avro: index ${DC} of ${CC}`);
        return DC
      }
      lc(CC) {
        const DC = [];
        for (let lC = this.long(); 0 !== lC; lC = this.long()) {
          lC = this.block(lC);
          for (let oC = 0; oC < lC; oC++) DC.push(CC(this))
        }
        return DC
      }
      map(CC) {
        const DC = {};
        for (let lC = this.long(); 0 !== lC; lC = this.long()) {
          lC = this.block(lC);
          for (let oC = 0; oC < lC; oC++) {
            DC[this.str()] = CC(this)
          }
        }
        return DC
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(CC) {
        let DC = CC;
        if (DC < 0 && (DC = -DC, this.long()), DC > this.buf.length - this.at) throw new RangeError(`avro: block of ${DC} items in ${this.buf.length-this.at} bytes`);
        return DC
      }
      floats() {
        return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
      }
      size() {
        const CC = this.long();
        if (CC < 0) throw new RangeError(`avro: length ${CC}`);
        return CC
      }
      u8() {
        const CC = this.buf[this.at];
        if (void 0 === CC) throw new RangeError("avro: truncated");
        return this.at++, CC
      }
      take(CC) {
        const DC = this.at;
        if (CC > this.buf.length - DC) throw new RangeError("avro: truncated");
        return this.at = DC + CC, DC
      }
    }

    function AC(CC, DC) {
      const lC = new PC(DC),
        aC = (0, oC.eb)(CC, lC);
      return lC.end(), aC
    }
  },
  43129: (CC, DC, lC) => {
    lC.d(DC, {
      A: () => BC,
      B: () => aC,
      C: () => KC,
      D: () => kC,
      F: () => jC,
      H: () => uC,
      J: () => nC,
      M: () => bC,
      P: () => cC,
      Q: () => SC,
      T: () => QC,
      W: () => RC,
      Z: () => rC,
      b: () => xC,
      bb: () => LC,
      c: () => yC,
      e: () => iC,
      eb: () => sC,
      h: () => XC,
      j: () => wC,
      l: () => oC,
      p: () => PC,
      s: () => EC,
      t: () => hC,
      u: () => vC,
      y: () => AC
    });
    const oC = 2,
      aC = 12,
      PC = 27,
      AC = 40,
      KC = 52,
      LC = 59,
      vC = 63,
      bC = 83,
      cC = 84,
      hC = 89,
      kC = 91,
      QC = 93,
      rC = 94,
      yC = 95,
      iC = 97,
      XC = 101,
      RC = 102,
      EC = 73,
      xC = 16,
      nC = 86,
      wC = 60,
      uC = 17,
      jC = 56,
      SC = 100,
      BC = 81;

    function sC(CC, DC) {
      switch (CC) {
        case oC:
          return function(CC) {
            return {
              ZC: gC(CC),
              dC: CC.float(),
              MC: CC.long()
            }
          }(DC);
        case aC:
          return function(CC) {
            return {
              dD: MC(CC),
              MD: MC(CC)
            }
          }(DC);
        case PC:
          return function(CC) {
            return {
              NP: CC.bool(),
              pP: MC(CC)
            }
          }(DC);
        case AC:
          return DC.str();
        case KC:
          return function(CC) {
            return {
              id: CC.long(),
              Ml: AD(CC)
            }
          }(DC);
        case LC:
          return function(CC) {
            return {
              Qa: MC(CC),
              ra: LD(CC)
            }
          }(DC);
        case vC:
          return DC.str();
        case bC:
        case cC:
          return DC.long();
        case hC:
          return function(CC) {
            return {
              HP: CC.long(),
              WP: CC.bool(),
              mP: CC.float()
            }
          }(DC);
        case kC:
          return DC.long();
        case QC:
          return function(CC) {
            return {
              OP: CC.bool(),
              La: cD(CC)
            }
          }(DC);
        case rC:
          return function(CC) {
            return {
              id: CC.str(),
              position: bD(CC),
              ZD: hD(CC),
              style: JC(CC),
              TD: CC.bool()
            }
          }(DC);
        case yC:
          return function(CC) {
            return {
              id: MC(CC)
            }
          }(DC);
        case iC:
          return function(CC) {
            return {
              pC: CC.long(),
              CD: CC.str(),
              DD: aD(CC),
              lD: aD(CC),
              oD: MC(CC),
              aD: MC(CC),
              PD: MC(CC),
              AD: MC(CC),
              KD: MC(CC),
              LD: aD(CC),
              vD: aD(CC),
              bD: MC(CC),
              cD: MC(CC),
              hD: MC(CC)
            }
          }(DC);
        case XC:
          return DC.str();
        case RC:
          return DC.long();
        case EC:
          return function(CC) {
            return {
              Qo: CC.long(),
              ro: CC.str(),
              yo: CC.float()
            }
          }(DC);
        case xC:
          return function(CC) {
            return {
              yC: CC.bool(),
              iC: MC(CC),
              XC: CC.str(),
              RC: QD(CC),
              xC: QD(CC),
              nC: CC.bool(),
              wC: CC.long(),
              uC: rD(CC)
            }
          }(DC);
        case nC:
          return function(CC) {
            return {
              tD: MC(CC)
            }
          }(DC);
        case wC:
          return function(CC) {
            return {
              CC: CC.str(),
              DC: CC.str(),
              lC: yD(CC),
              oC: CC.str(),
              aC: NC(CC),
              PC: CC.float()
            }
          }(DC);
        case uC:
          return function(CC) {
            return {
              CC: CC.str(),
              DC: CC.str(),
              lC: yD(CC)
            }
          }(DC);
        case jC:
          return function(CC) {
            return CC.lc(iD)
          }(DC);
        case SC:
          return function(CC) {
            return {
              Go: RD(CC),
              Da: HC(CC)
            }
          }(DC);
        case BC:
          return function(CC) {
            return {
              VD: CC.bool(),
              WD: MC(CC),
              mD: xD(CC),
              GD: qD(CC)
            }
          }(DC);
        default:
          throw new Error(`no reader for to-client message ${CC}`)
      }
    }

    function ZC(CC) {
      return {
        entityName: CC.str()
      }
    }

    function UC(CC) {
      const DC = CC.index(4);
      return 0 === DC ? CC.str() : 1 === DC ? CC.long() : 2 === DC ? CC.bool() : ZC(CC)
    }

    function TC(CC) {
      return 0 === CC.index(2) ? null : function(CC) {
        return CC.map(UC)
      }(CC)
    }

    function dC(CC) {
      return {
        translationKey: CC.str(),
        params: TC(CC)
      }
    }

    function MC(CC) {
      return 0 === CC.index(2) ? null : CC.str()
    }

    function IC(CC) {
      return 0 === CC.index(2) ? null : function(CC) {
        return {
          color: MC(CC),
          colour: MC(CC),
          fontSize: MC(CC)
        }
      }(CC)
    }

    function eC(CC) {
      return {
        icon: CC.str(),
        style: IC(CC)
      }
    }

    function qC(CC) {
      const DC = CC.index(3);
      return 0 === DC ? {
        string: CC.str()
      } : 1 === DC ? {
        styledEntityName: ZC(CC)
      } : {
        styledTranslatedText: dC(CC)
      }
    }

    function tC(CC) {
      const DC = CC.index(3);
      return 0 === DC ? null : 1 === DC ? CC.str() : CC.long()
    }

    function FC(CC) {
      return 0 === CC.index(2) ? null : CC.float()
    }

    function JC(CC) {
      return 0 === CC.index(2) ? null : function(CC) {
        return {
          color: MC(CC),
          colour: MC(CC),
          fontWeight: tC(CC),
          fontStyle: MC(CC),
          fontSize: MC(CC),
          opacity: FC(CC)
        }
      }(CC)
    }

    function OC(CC) {
      return {
        str: qC(CC),
        style: JC(CC),
        clickableUrl: MC(CC)
      }
    }

    function VC(CC) {
      return CC.str()
    }

    function HC(CC) {
      return CC.lc(VC)
    }

    function WC(CC) {
      return 0 === CC.index(2) ? null : HC(CC)
    }

    function mC(CC) {
      return {
        type: CC.str(),
        progress: CC.float(),
        width: MC(CC),
        height: MC(CC),
        colours: WC(CC),
        backgroundColour: MC(CC)
      }
    }

    function fC(CC) {
      return {
        type: CC.str(),
        action: CC.str(),
        style: JC(CC)
      }
    }

    function GC(CC) {
      const DC = CC.index(7);
      return 0 === DC ? {
        string: CC.str()
      } : 1 === DC ? {
        entityName: ZC(CC)
      } : 2 === DC ? {
        translatedText: dC(CC)
      } : 3 === DC ? {
        styledIcon: eC(CC)
      } : 4 === DC ? {
        UC: OC(CC)
      } : 5 === DC ? {
        styledProgressBar: mC(CC)
      } : {
        styledKeyBinding: fC(CC)
      }
    }

    function gC(CC) {
      return CC.lc(GC)
    }
    const zC = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function YC(CC) {
      return zC[CC.index(5)]
    }

    function NC(CC) {
      return 0 === CC.index(2) ? null : CC.double()
    }

    function pC(CC) {
      return 0 === CC.index(2) ? null : function(CC) {
        return {
          tl: NC(CC),
          Fl: CC.double(),
          Jl: CC.double(),
          Ol: CC.bool(),
          description: gC(CC),
          Vl: CC.str(),
          scale: NC(CC),
          rotation: NC(CC)
        }
      }(CC)
    }

    function CD(CC) {
      return 0 === CC.index(2) ? null : CC.bool()
    }

    function DD(CC) {
      return 0 === CC.index(2) ? null : function(CC) {
        return {
          Wl: CC.double(),
          icon: CC.str(),
          label: gC(CC),
          ml: CC.bool(),
          scale: NC(CC),
          rotation: NC(CC),
          fl: CD(CC)
        }
      }(CC)
    }

    function lD(CC) {
      return 0 === CC.index(2) ? null : function(CC) {
        return {
          tl: NC(CC),
          gl: CC.double(),
          zl: CC.double(),
          Yl: CC.double(),
          gravity: CC.double(),
          Nl: CC.double(),
          pl: CC.double(),
          Co: CC.double(),
          Ol: CC.bool(),
          description: gC(CC),
          icon: MC(CC)
        }
      }(CC)
    }

    function oD(CC) {
      return 0 === CC.index(2) ? null : function(CC) {
        return {
          speed: CC.double(),
          ao: CC.double(),
          label: gC(CC),
          icon: MC(CC),
          scale: NC(CC),
          rotation: NC(CC)
        }
      }(CC)
    }

    function aD(CC) {
      return 0 === CC.index(2) ? null : CC.long()
    }

    function PD(CC) {
      return 0 === CC.index(2) ? null : function(CC) {
        return {
          Ao: CC.long(),
          Ko: CC.double(),
          vo: CC.double(),
          bo: aD(CC),
          label: gC(CC),
          icon: MC(CC)
        }
      }(CC)
    }

    function AD(CC) {
      return {
        type: YC(CC),
        progressBar: pC(CC),
        timedClick: DD(CC),
        gravityBar: lD(CC),
        precisionBar: oD(CC),
        rhythmClick: PD(CC)
      }
    }
    const KD = ["playerGone", "rateLimited"];

    function LD(CC) {
      return 0 === CC.index(2) ? null : function(CC) {
        return KD[CC.index(2)]
      }(CC)
    }

    function vD(CC) {
      return CC.float()
    }

    function bD(CC) {
      return CC.lc(vD)
    }

    function cD(CC) {
      return 0 === CC.index(2) ? null : bD(CC)
    }

    function hD(CC) {
      return 0 === CC.index(2) ? null : gC(CC)
    }

    function kD(CC) {
      return CC.long()
    }

    function QD(CC) {
      return 0 === CC.index(2) ? null : function(CC) {
        return CC.lc(kD)
      }(CC)
    }

    function rD(CC) {
      return 0 === CC.index(2) ? null : function(CC) {
        return {
          vC: CC.str(),
          rC: CC.long()
        }
      }(CC)
    }

    function yD(CC) {
      const DC = CC.index(3);
      return 0 === DC ? null : 1 === DC ? CC.str() : dC(CC)
    }

    function iD(CC) {
      return {
        SD: CC.str(),
        BD: CC.str(),
        sD: CC.str()
      }
    }

    function XD(CC) {
      return {
        zo: CC.str(),
        Yo: MC(CC),
        po: MC(CC),
        Ca: HC(CC)
      }
    }

    function RD(CC) {
      return CC.lc(XD)
    }

    function ED(CC) {
      return {
        fD: CC.str(),
        x: CC.long(),
        y: CC.long(),
        z: CC.long()
      }
    }

    function xD(CC) {
      return CC.lc(ED)
    }

    function nD(CC) {
      return 0 === CC.index(2) ? null : function(CC) {
        return {
          rl: CC.float(),
          yl: CC.long(),
          il: CC.long()
        }
      }(CC)
    }

    function wD(CC) {
      return {
        blockName: CC.str(),
        Kl: CC.bool(),
        Ll: CC.bool(),
        vl: CC.bool(),
        bl: CC.float(),
        cl: CC.float(),
        hl: CC.long(),
        kl: nD(CC)
      }
    }

    function uD(CC) {
      return 0 === CC.index(2) ? null : function(CC) {
        return CC.lc(wD)
      }(CC)
    }

    function jD(CC) {
      return {
        al: CC.str(),
        Pl: uD(CC)
      }
    }

    function SD(CC) {
      return {
        blockName: CC.str(),
        frequency: CC.float()
      }
    }

    function BD(CC) {
      return CC.lc(SD)
    }

    function sD(CC) {
      return {
        El: CC.str(),
        xl: CC.str(),
        frequency: CC.float(),
        nl: BD(CC)
      }
    }

    function ZD(CC) {
      return CC.lc(sD)
    }

    function UD(CC) {
      return {
        blockName: CC.str(),
        radius: CC.long(),
        Sl: CC.long(),
        YD: CC.long(),
        ND: CC.long(),
        Bl: CC.float()
      }
    }

    function TD(CC) {
      return CC.lc(UD)
    }

    function dD(CC) {
      return {
        YD: CC.long(),
        ND: CC.long(),
        pD: CC.long(),
        Cl: CC.bool(),
        Dl: jD(CC),
        Xl: ZD(CC),
        ul: TD(CC)
      }
    }

    function MD(CC) {
      return CC.lc(dD)
    }

    function ID(CC) {
      return 0 === CC.index(2) ? null : function(CC) {
        return {
          name: CC.str(),
          Tl: MC(CC)
        }
      }(CC)
    }

    function eD(CC) {
      return 0 === CC.index(2) ? null : function(CC) {
        return {
          terrain: ID(CC),
          dl: TD(CC)
        }
      }(CC)
    }

    function qD(CC) {
      return 0 === CC.index(2) ? null : function(CC) {
        return {
          layers: MD(CC),
          sl: eD(CC)
        }
      }(CC)
    }
  },
  43111: (CC, DC, lC) => {
    lC.d(DC, {
      B: () => EC,
      D: () => xC,
      H: () => yC,
      I: () => SC,
      J: () => TC,
      K: () => QC,
      N: () => MC,
      R: () => XC,
      U: () => iC,
      X: () => RC,
      Y: () => nC,
      b: () => aC,
      c: () => dC,
      f: () => UC,
      h: () => kC,
      k: () => rC,
      m: () => sC,
      p: () => uC,
      t: () => BC,
      u: () => jC,
      w: () => wC,
      y: () => ZC
    });
    var oC = lC(3153);
    const aC = {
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

    function PC(CC, DC) {
      return !ArrayBuffer.isView(CC) || CC instanceof DataView ? Array.isArray(CC) ? CC.map((CC => DC(CC))) : CC : Array.from(CC, (CC => DC(CC)))
    }

    function AC(CC) {
      if ("string" !== typeof CC) return CC;
      for (let DC = 0; DC < CC.length; DC++) {
        const lC = CC.charCodeAt(DC);
        if (lC >= 55296 && lC <= 57343) return LC.decode(KC.encode(CC))
      }
      return CC
    }
    const KC = new TextEncoder,
      LC = new TextDecoder;

    function vC(CC) {
      return CC
    }
    let bC;

    function cC(CC) {
      return null === CC || "object" !== typeof CC ? CC : [AC(CC.policy), AC(CC.kA)]
    }

    function hC(CC) {
      return null === CC || "object" !== typeof CC ? CC : [PC(CC.RC, vC), PC(CC.qA, vC)]
    }

    function kC(CC) {
      return null === (DC = CC) || "object" !== typeof DC ? DC : [AC(DC.IA), AC(DC.eA)];
      var DC
    }

    function QC(CC) {
      return null === (DC = CC) || "object" !== typeof DC ? DC : [DC.id, DC.PL];
      var DC
    }

    function rC(CC) {
      return null === (DC = CC) || "object" !== typeof DC ? DC : [DC.pC, AC(DC.CD), DC.DD, AC(DC.aD), DC.LD, DC.vD, DC.SK, AC(DC.BK), AC(DC.sK)];
      var DC
    }

    function yC(CC) {
      return null === (DC = CC) || "object" !== typeof DC ? DC : [PC(DC.EK, vC), DC.xK];
      var DC
    }

    function iC(CC) {
      return null === (DC = CC) || "object" !== typeof DC ? DC : [PC(DC.XA, (CC => AC(CC))), AC(DC.RA), DC.EA];
      var DC
    }

    function XC(CC) {
      return null === (DC = CC) || "object" !== typeof DC ? DC : [PC(DC.bK, vC), AC(DC.cK), AC(DC.hK), DC.kK];
      var DC
    }

    function RC(CC) {
      return null === (DC = CC) || "object" !== typeof DC ? DC : [AC(DC.BD), AC(DC.sD)];
      var DC
    }

    function EC(CC) {
      return null === (DC = CC) || "object" !== typeof DC ? DC : [AC(DC.cA)];
      var DC
    }

    function xC(CC) {
      return AC(CC)
    }

    function nC(CC) {
      return null === (DC = CC) || "object" !== typeof DC ? DC : [AC(DC.nL), AC(DC.wL), AC(DC.policy), AC(DC.kA), PC(DC.uL, (CC => AC(CC)))];
      var DC
    }

    function wC(CC) {
      return cC(CC)
    }

    function uC(CC) {
      return cC(CC)
    }

    function jC(CC) {
      return null === (DC = CC) || "object" !== typeof DC ? DC : [AC(DC.nK)];
      var DC
    }

    function SC(CC) {
      return CC
    }

    function BC(CC) {
      return null === (DC = CC) || "object" !== typeof DC ? DC : [AC(DC.OA), AC(DC.VA)];
      var DC
    }

    function sC(CC) {
      return AC(CC)
    }

    function ZC(CC) {
      return hC(CC)
    }

    function UC(CC) {
      return hC(CC)
    }

    function TC(CC) {
      return null === (DC = CC) || "object" !== typeof DC ? DC : [AC(DC.WK)];
      var DC
    }

    function dC(CC) {
      return (bC ??= (0, oC.h)().map((CC => CC.name)), bC).map((DC => {
        return "string" === typeof(lC = CC[DC]) ? AC(lC) : PC(lC, vC);
        var lC
      }))
    }

    function MC(CC) {
      return null === (DC = CC) || "object" !== typeof DC ? DC : [DC.iL, DC.XL, DC.RL];
      var DC
    }
  },
  10813: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => aC,
      e: () => PC
    });
    var oC = lC(10749);
    const aC = "Air",
      PC = Object.freeze(new oC.c(aC, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  41366: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC,
      d: () => KC
    });
    var oC = lC(382),
      aC = lC(5510);
    const PC = new Set(aC.n),
      AC = new Map;

    function KC(CC, DC) {
      let lC = AC.get(DC);
      void 0 === lC && (lC = new Map, AC.set(DC, lC));
      let aC = lC.get(CC);
      return void 0 === aC && (aC = `${CC}${(0,oC.z)(DC)}`, lC.set(CC, aC)), aC
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);