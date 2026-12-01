export const id = 222;
export const ids = [222];
export const modules = {
  43381: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => kr,
      f: () => br,
      i: () => Cr
    });
    var pr = tr(43388),
      sr = tr(6077),
      Kr = tr(43397);

    function Cr(rr) {
      return rr.payloadKind === sr.zc.Msgpack ? (0, pr.b)(rr.payload) : void 0
    }

    function br(rr, Lr) {
      if (Lr.payloadKind === sr.zc.Bytes || Lr.payloadKind === sr.zc.MsgpackBin) return (0, Kr.e)(rr, Lr.payload)
    }

    function kr(rr) {
      return null !== rr && "object" === typeof rr
    }
  },
  43399: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Nr,
      h: () => yr,
      l: () => qr,
      m: () => Rr,
      p: () => er
    });
    var pr = tr(6077),
      sr = tr(38376);
    const Kr = new Map,
      Cr = new Set,
      br = new Set;
    let kr = 0,
      Sr = 0;

    function Rr(rr, Lr) {
      let tr = Kr.get(rr);
      return tr || (tr = new Set, Kr.set(rr, tr)), tr.add(Lr), () => {
        tr.delete(Lr)
      }
    }

    function Nr() {
      return 0 !== kr
    }

    function yr(rr) {
      return Cr.add(rr), () => {
        Cr.delete(rr)
      }
    }

    function qr(rr) {
      return br.add(rr), () => {
        br.delete(rr)
      }
    }
    const Br = "A raw message listener threw";

    function ar(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Cr;
      for (const pr of Lr) try {
        pr()
      } catch (tr) {
        rr ? (0, sr.o)(tr, Br) : console.error(Br, tr)
      }
    }
    const er = {
      fire: function(rr) {
        if ("connection" === rr.type) {
          const Lr = rr.phase === pr.L.Activated && rr.conn !== kr && rr.conn > Sr,
            tr = (rr.phase === pr.L.Left || rr.phase === pr.L.Closed) && rr.conn === kr;
          return void(Lr || tr ? (kr = Lr ? rr.conn : 0, ar(!0)) : rr.phase === pr.L.Resumed && 0 !== kr && rr.conn > Sr && (kr = rr.conn, ar(!0, br)))
        }
        const Lr = Kr.get(rr.XC);
        if (Lr && rr.conn === kr && 0 !== kr)
          for (const pr of Lr) try {
            pr(rr)
          } catch (tr) {
            (0, sr.o)(tr, Br)
          }
      },
      close: function(rr) {
        Sr = Math.max(Sr, rr, kr), 0 !== kr && (kr = 0, ar(!1))
      }
    }
  },
  43374: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Sr,
      c: () => kr,
      g: () => br
    });
    var pr = tr(1407),
      sr = tr(43357);
    const Kr = new TextDecoder,
      Cr = new TextEncoder;

    function br(rr, Lr) {
      const tr = rr.queries.entityName(Lr);
      if (tr === sr.Ic) return;
      const Cr = rr.memoryData(rr.scratch(), 4 + tr, 4, "entity_name's answer");
      if (!Cr) return;
      const br = Cr.getUint32(0, !0),
        kr = Kr.decode(new Uint8Array(Cr.buffer, Cr.byteOffset + 4, tr));
      return (0, pr.c)(kr, !1, br === sr.Td ? null : br)
    }

    function kr(rr, Lr, tr) {
      const pr = Cr.encode(tr);
      if (pr.length > sr.Cb) return !1;
      const Kr = rr.memoryView(Uint8Array, rr.scratch(), pr.length, "has_effect's name");
      return !!Kr && (Kr.set(pr), 1 === rr.queries.hasEffect(Lr, pr.length))
    }

    function Sr(rr, Lr, tr, pr) {
      const Cr = rr.queries.blockData(Lr, tr, pr);
      if (Cr === sr.Ic) return;
      const br = rr.memoryView(Uint8Array, rr.scratch(), Cr, "block_data's answer");
      return br ? JSON.parse(Kr.decode(br)) : void 0
    }
  },
  43388: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => sr,
      d: () => Rr
    });
    const pr = new TextDecoder;

    function sr(rr) {
      const Lr = new Kr(rr),
        tr = Lr.value();
      if (Lr.at !== rr.length) throw new Error(`msgpack: ${rr.length-Lr.at} bytes after the value`);
      return tr
    }
    class Kr {
      constructor(rr) {
        this.bytes = rr, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(rr.buffer, rr.byteOffset, rr.byteLength)
      }
      value() {
        const rr = this.u8();
        if (rr <= 127) return rr;
        if (rr >= 224) return rr - 256;
        if (rr >= 128 && rr <= 143) return this.map(15 & rr);
        if (rr >= 144 && rr <= 159) return this.array(15 & rr);
        if (rr >= 160 && rr <= 191) return this.str(31 & rr);
        switch (rr) {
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
            throw new Error(`msgpack: unknown byte 0x${rr.toString(16)} at ${this.at-1}`)
        }
      }
      take(rr) {
        const Lr = this.at;
        if (Lr + rr > this.bytes.length) throw new Error(`msgpack: ${rr} bytes past the end at ${Lr}`);
        return this.at = Lr + rr, Lr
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
      int64(rr) {
        const Lr = this.take(8);
        return rr ? this.view.getBigInt64(Lr, !1) : this.view.getBigUint64(Lr, !1)
      }
      str(rr) {
        const Lr = this.take(rr),
          tr = this.bytes;
        if (rr < 16) {
          let sr = "";
          for (let Kr = Lr; Kr < Lr + rr; Kr++) {
            const Cr = tr[Kr];
            if (Cr >= 128) return pr.decode(tr.subarray(Lr, Lr + rr));
            sr += String.fromCharCode(Cr)
          }
          return sr
        }
        return pr.decode(tr.subarray(Lr, Lr + rr))
      }
      bin(rr) {
        const Lr = this.take(rr);
        return this.bytes.subarray(Lr, Lr + rr)
      }
      enter() {
        if (++this.depth > 512) throw new Error("msgpack: nested too deep")
      }
      array(rr) {
        this.enter();
        const Lr = [];
        for (let tr = 0; tr < rr; tr++) Lr.push(this.value());
        return this.depth--, Lr
      }
      map(rr) {
        this.enter();
        const Lr = {};
        for (let tr = 0; tr < rr; tr++) {
          const rr = this.value(),
            tr = this.value();
          Lr["__proto__" === rr ? "__proto_" : String(rr)] = tr
        }
        return this.depth--, Lr
      }
      ext(rr) {
        const Lr = this.view.getInt8(this.take(1)),
          tr = this.take(rr);
        if (0 !== Lr) {
          if (-1 === Lr) {
            if (1 === rr) return new Date(NaN);
            if (4 === rr) return new Date(1e3 * this.view.getUint32(tr, !1));
            if (8 === rr) {
              const rr = this.view.getUint32(tr, !1),
                Lr = rr >>> 2,
                pr = 4294967296 * (3 & rr) + this.view.getUint32(tr + 4, !1);
              return new Date(1e3 * pr + Lr / 1e6)
            }
            if (12 === rr) {
              const rr = this.view.getUint32(tr, !1),
                Lr = 4294967296 * this.view.getInt32(tr + 4, !1) + this.view.getUint32(tr + 8, !1);
              return new Date(1e3 * Lr + rr / 1e6)
            }
          }
          throw new Error(`msgpack: ext type ${Lr} of ${rr} bytes`)
        }
      }
    }
    const Cr = new TextEncoder,
      br = -(2n ** 63n),
      kr = 2n ** 63n - 1n,
      Sr = 2n ** 64n - 1n;

    function Rr(rr) {
      const Lr = new Nr;
      return Lr.value(rr, 0), Lr.bytes()
    }
    class Nr {
      constructor() {
        this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
      }
      bytes() {
        return this.buf.subarray(0, this.at)
      }
      value(rr, Lr) {
        if (Lr > 512) throw new Error("msgpack: nested too deep");
        switch (typeof rr) {
          case "undefined":
            return this.u8(212), this.u8(0), void this.u8(0);
          case "boolean":
            return void this.u8(rr ? 195 : 194);
          case "number":
            return void this.number(rr);
          case "bigint":
            return void this.bigint(rr);
          case "string":
            return void this.string(rr);
          case "object":
            if (null === rr) this.u8(192);
            else if (rr instanceof Uint8Array) this.head(rr.length, 196, -1, 197, 198), this.room(rr.length), this.buf.set(rr, this.at), this.at += rr.length;
            else if (Array.isArray(rr)) {
              this.head(rr.length, 220, 144, 220, 221);
              for (const tr of rr) this.value(tr, Lr + 1)
            } else {
              var tr, pr;
              if (Object.getPrototypeOf(rr) !== Object.prototype && null !== Object.getPrototypeOf(rr)) throw new Error(`msgpack: can't encode a ${null!==(tr=null===(pr=rr.constructor)||void 0===pr?void 0:pr.name)&&void 0!==tr?tr:"object"}`);
              {
                const tr = Object.keys(rr);
                this.head(tr.length, 222, 128, 222, 223);
                for (const pr of tr) this.string(pr), this.value(rr[pr], Lr + 1)
              }
            }
            return;
          default:
            throw new Error("msgpack: can't encode a " + typeof rr)
        }
      }
      number(rr) {
        Number.isInteger(rr) && rr >= -2147483648 && rr <= 4294967295 ? rr >= 0 ? rr < 128 ? this.u8(rr) : rr < 256 ? (this.u8(204), this.u8(rr)) : rr < 65536 ? (this.u8(205), this.u16(rr)) : (this.u8(206), this.u32(rr)) : rr >= -32 ? this.u8(rr + 256) : rr >= -128 ? (this.u8(208), this.u8(rr + 256)) : rr >= -32768 ? (this.u8(209), this.u16(rr + 65536)) : (this.u8(210), this.u32(rr >>> 0)) : (this.u8(203), this.room(8), this.view.setFloat64(this.at, rr, !1), this.at += 8)
      }
      bigint(rr) {
        const Lr = rr >= br && rr <= kr;
        if (!Lr && (rr < 0n || rr > Sr)) throw new Error("msgpack: a BigInt past 64 bits");
        this.u8(Lr ? 211 : 207), this.room(8), Lr ? this.view.setBigInt64(this.at, rr, !1) : this.view.setBigUint64(this.at, rr, !1), this.at += 8
      }
      string(rr) {
        const Lr = Cr.encode(rr);
        this.head(Lr.length, 217, 160, 218, 219), this.room(Lr.length), this.buf.set(Lr, this.at), this.at += Lr.length
      }
      head(rr, Lr, tr, pr, sr) {
        tr >= 0 && rr < (160 === tr ? 32 : 16) ? this.u8(tr | rr) : Lr !== pr && rr < 256 ? (this.u8(Lr), this.u8(rr)) : rr < 65536 ? (this.u8(pr), this.u16(rr)) : (this.u8(sr), this.u32(rr))
      }
      room(rr) {
        if (this.at + rr <= this.buf.length) return;
        let Lr = 2 * this.buf.length;
        for (; Lr < this.at + rr;) Lr *= 2;
        const tr = new Uint8Array(Lr);
        tr.set(this.buf.subarray(0, this.at)), this.buf = tr, this.view = new DataView(tr.buffer)
      }
      u8(rr) {
        this.room(1), this.buf[this.at++] = rr
      }
      u16(rr) {
        this.room(2), this.view.setUint16(this.at, rr, !1), this.at += 2
      }
      u32(rr) {
        this.room(4), this.view.setUint32(this.at, rr, !1), this.at += 4
      }
    }
  },
  43397: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Cr
    });
    var pr = tr(43378);
    const sr = new TextDecoder("utf-8", {
      ignoreBOM: !0
    });
    class Kr {
      constructor(rr) {
        this.buf = rr, this.at = 0, this.view = null
      }
      bool() {
        return 0 !== this.u8()
      }
      long() {
        let rr = this.u8(),
          Lr = 127 & rr,
          tr = 128;
        for (; 128 & rr;) {
          if (tr > 2 ** 63) throw new RangeError("avro: varint too long");
          rr = this.u8(), Lr += (127 & rr) * tr, tr *= 128
        }
        return Lr % 2 === 1 ? -(Lr + 1) / 2 : Lr / 2
      }
      float() {
        const rr = this.take(4);
        return this.floats().getFloat32(rr, !0)
      }
      double() {
        const rr = this.take(8);
        return this.floats().getFloat64(rr, !0)
      }
      str() {
        const rr = this.size(),
          Lr = this.take(rr),
          tr = Lr + rr;
        if (rr <= 32) {
          let rr = "";
          for (let pr = Lr; pr < tr; pr++) {
            const Kr = this.buf[pr];
            if (Kr >= 128) return sr.decode(this.buf.subarray(Lr, tr));
            rr += String.fromCharCode(Kr)
          }
          return rr
        }
        return sr.decode(this.buf.subarray(Lr, tr))
      }
      bytes() {
        return this.fixed(this.size())
      }
      fixed(rr) {
        const Lr = this.take(rr);
        return this.buf.slice(Lr, Lr + rr)
      }
      index(rr) {
        const Lr = this.long();
        if (!(Lr >= 0 && Lr < rr)) throw new RangeError(`avro: index ${Lr} of ${rr}`);
        return Lr
      }
      wN(rr) {
        const Lr = [];
        for (let tr = this.long(); 0 !== tr; tr = this.long()) {
          tr = this.block(tr);
          for (let pr = 0; pr < tr; pr++) Lr.push(rr(this))
        }
        return Lr
      }
      map(rr) {
        const Lr = {};
        for (let tr = this.long(); 0 !== tr; tr = this.long()) {
          tr = this.block(tr);
          for (let pr = 0; pr < tr; pr++) {
            Lr[this.str()] = rr(this)
          }
        }
        return Lr
      }
      end() {
        if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
      }
      block(rr) {
        let Lr = rr;
        if (Lr < 0 && (Lr = -Lr, this.long()), Lr > this.buf.length - this.at) throw new RangeError(`avro: block of ${Lr} items in ${this.buf.length-this.at} bytes`);
        return Lr
      }
      floats() {
        return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
      }
      size() {
        const rr = this.long();
        if (rr < 0) throw new RangeError(`avro: length ${rr}`);
        return rr
      }
      u8() {
        const rr = this.buf[this.at];
        if (void 0 === rr) throw new RangeError("avro: truncated");
        return this.at++, rr
      }
      take(rr) {
        const Lr = this.at;
        if (rr > this.buf.length - Lr) throw new RangeError("avro: truncated");
        return this.at = Lr + rr, Lr
      }
    }

    function Cr(rr, Lr) {
      const tr = new Kr(Lr),
        sr = (0, pr.jb)(rr, tr);
      return tr.end(), sr
    }
  },
  43378: (rr, Lr, tr) => {
    tr.d(Lr, {
      A: () => Cr,
      B: () => Hr,
      C: () => sr,
      F: () => br,
      G: () => qr,
      K: () => fr,
      M: () => lr,
      N: () => gr,
      R: () => Rr,
      V: () => Nr,
      W: () => ur,
      Z: () => Br,
      ab: () => wr,
      c: () => jr,
      e: () => er,
      eb: () => ar,
      gb: () => kr,
      i: () => Zr,
      jb: () => Er,
      m: () => vr,
      p: () => cr,
      r: () => pr,
      s: () => Kr,
      v: () => xr,
      w: () => yr,
      x: () => Sr
    });
    const pr = 2,
      sr = 12,
      Kr = 27,
      Cr = 40,
      br = 52,
      kr = 59,
      Sr = 63,
      Rr = 83,
      Nr = 84,
      yr = 89,
      qr = 91,
      Br = 93,
      ar = 94,
      er = 95,
      Zr = 97,
      vr = 101,
      wr = 102,
      xr = 73,
      jr = 16,
      gr = 86,
      cr = 60,
      lr = 17,
      fr = 56,
      ur = 100,
      Hr = 81;

    function Er(rr, Lr) {
      switch (rr) {
        case pr:
          return function(rr) {
            return {
              Mr: Gr(rr),
              Gr: rr.float(),
              Qr: rr.long()
            }
          }(Lr);
        case sr:
          return function(rr) {
            return {
              Lt: Dr(rr),
              tt: Dr(rr)
            }
          }(Lr);
        case Kr:
          return function(rr) {
            return {
              Tr: rr.bool(),
              Jr: Dr(rr)
            }
          }(Lr);
        case Cr:
          return Lr.str();
        case br:
          return function(rr) {
            return {
              id: rr.long(),
              xp: CL(rr)
            }
          }(Lr);
        case kr:
          return function(rr) {
            return {
              oK: Dr(rr),
              AK: kL(rr)
            }
          }(Lr);
        case Sr:
          return Lr.str();
        case Rr:
        case Nr:
          return Lr.long();
        case yr:
          return function(rr) {
            return {
              Wt: rr.long(),
              Pt: rr.bool(),
              ot: rr.float()
            }
          }(Lr);
        case qr:
          return Lr.long();
        case Br:
          return function(rr) {
            return {
              LL: rr.bool(),
              tL: NL(rr)
            }
          }(Lr);
        case ar:
          return function(rr) {
            return {
              id: rr.str(),
              position: RL(rr),
              NK: yL(rr),
              style: Or(rr),
              qK: rr.bool()
            }
          }(Lr);
        case er:
          return function(rr) {
            return {
              id: Dr(rr)
            }
          }(Lr);
        case Zr:
          return function(rr) {
            return {
              BK: rr.long(),
              aK: rr.str(),
              eK: sL(rr),
              ZK: sL(rr),
              vK: Dr(rr),
              wK: Dr(rr),
              xK: Dr(rr),
              jK: Dr(rr),
              gK: Dr(rr),
              cK: sL(rr),
              lK: sL(rr),
              fK: Dr(rr),
              uK: Dr(rr),
              HK: Dr(rr)
            }
          }(Lr);
        case vr:
          return Lr.str();
        case wr:
          return Lr.long();
        case xr:
          return function(rr) {
            return {
              KL: rr.long(),
              CL: rr.str(),
              bL: rr.float()
            }
          }(Lr);
        case jr:
          return function(rr) {
            return {
              zp: rr.bool(),
              Up: Dr(rr),
              rs: rr.str(),
              Ls: BL(rr),
              ps: BL(rr),
              ss: rr.bool(),
              Ks: rr.long(),
              Cs: aL(rr)
            }
          }(Lr);
        case gr:
          return function(rr) {
            return {
              EK: Dr(rr)
            }
          }(Lr);
        case cr:
          return function(rr) {
            return {
              Rr: rr.str(),
              Nr: rr.str(),
              yr: eL(rr),
              qr: rr.str(),
              Br: zr(rr),
              ar: rr.float()
            }
          }(Lr);
        case lr:
          return function(rr) {
            return {
              Rr: rr.str(),
              Nr: rr.str(),
              yr: eL(rr)
            }
          }(Lr);
        case fr:
          return function(rr) {
            return rr.wN(ZL)
          }(Lr);
        case ur:
          return function(rr) {
            return {
              vr: wL(rr),
              lr: Ir(rr)
            }
          }(Lr);
        case Hr:
          return function(rr) {
            return {
              NL: rr.bool(),
              yL: Dr(rr),
              qL: jL(rr),
              aL: WL(rr)
            }
          }(Lr);
        default:
          throw new Error(`no reader for to-client message ${rr}`)
      }
    }

    function Yr(rr) {
      return {
        entityName: rr.str()
      }
    }

    function Fr(rr) {
      const Lr = rr.index(4);
      return 0 === Lr ? rr.str() : 1 === Lr ? rr.long() : 2 === Lr ? rr.bool() : Yr(rr)
    }

    function ir(rr) {
      return 0 === rr.index(2) ? null : function(rr) {
        return rr.map(Fr)
      }(rr)
    }

    function nr(rr) {
      return {
        translationKey: rr.str(),
        params: ir(rr)
      }
    }

    function Dr(rr) {
      return 0 === rr.index(2) ? null : rr.str()
    }

    function Tr(rr) {
      return 0 === rr.index(2) ? null : function(rr) {
        return {
          color: Dr(rr),
          colour: Dr(rr),
          fontSize: Dr(rr)
        }
      }(rr)
    }

    function Jr(rr) {
      return {
        icon: rr.str(),
        style: Tr(rr)
      }
    }

    function Wr(rr) {
      const Lr = rr.index(3);
      return 0 === Lr ? {
        string: rr.str()
      } : 1 === Lr ? {
        styledEntityName: Yr(rr)
      } : {
        styledTranslatedText: nr(rr)
      }
    }

    function Pr(rr) {
      const Lr = rr.index(3);
      return 0 === Lr ? null : 1 === Lr ? rr.str() : rr.long()
    }

    function or(rr) {
      return 0 === rr.index(2) ? null : rr.float()
    }

    function Or(rr) {
      return 0 === rr.index(2) ? null : function(rr) {
        return {
          color: Dr(rr),
          colour: Dr(rr),
          fontWeight: Pr(rr),
          fontStyle: Dr(rr),
          fontSize: Dr(rr),
          opacity: or(rr)
        }
      }(rr)
    }

    function Ar(rr) {
      return {
        str: Wr(rr),
        style: Or(rr),
        clickableUrl: Dr(rr)
      }
    }

    function dr(rr) {
      return rr.str()
    }

    function Ir(rr) {
      return rr.wN(dr)
    }

    function Xr(rr) {
      return 0 === rr.index(2) ? null : Ir(rr)
    }

    function Mr(rr) {
      return {
        type: rr.str(),
        progress: rr.float(),
        width: Dr(rr),
        height: Dr(rr),
        colours: Xr(rr),
        backgroundColour: Dr(rr)
      }
    }

    function hr(rr) {
      return {
        type: rr.str(),
        action: rr.str(),
        style: Or(rr)
      }
    }

    function mr(rr) {
      const Lr = rr.index(7);
      return 0 === Lr ? {
        string: rr.str()
      } : 1 === Lr ? {
        entityName: Yr(rr)
      } : 2 === Lr ? {
        translatedText: nr(rr)
      } : 3 === Lr ? {
        styledIcon: Jr(rr)
      } : 4 === Lr ? {
        hr: Ar(rr)
      } : 5 === Lr ? {
        styledProgressBar: Mr(rr)
      } : {
        styledKeyBinding: hr(rr)
      }
    }

    function Gr(rr) {
      return rr.wN(mr)
    }
    const Qr = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];

    function Vr(rr) {
      return Qr[rr.index(5)]
    }

    function zr(rr) {
      return 0 === rr.index(2) ? null : rr.double()
    }

    function Ur(rr) {
      return 0 === rr.index(2) ? null : function(rr) {
        return {
          lp: zr(rr),
          fp: rr.double(),
          Hp: rr.double(),
          Ep: rr.bool(),
          description: Gr(rr),
          Yp: rr.str(),
          scale: zr(rr),
          rotation: zr(rr)
        }
      }(rr)
    }

    function rL(rr) {
      return 0 === rr.index(2) ? null : rr.bool()
    }

    function LL(rr) {
      return 0 === rr.index(2) ? null : function(rr) {
        return {
          np: rr.double(),
          icon: rr.str(),
          label: Gr(rr),
          Dp: rr.bool(),
          scale: zr(rr),
          rotation: zr(rr),
          Tp: rL(rr)
        }
      }(rr)
    }

    function tL(rr) {
      return 0 === rr.index(2) ? null : function(rr) {
        return {
          lp: zr(rr),
          Wp: rr.double(),
          Pp: rr.double(),
          Op: rr.double(),
          gravity: rr.double(),
          Ap: rr.double(),
          dp: rr.double(),
          Ip: rr.double(),
          Ep: rr.bool(),
          description: Gr(rr),
          icon: Dr(rr)
        }
      }(rr)
    }

    function pL(rr) {
      return 0 === rr.index(2) ? null : function(rr) {
        return {
          speed: rr.double(),
          Mp: rr.double(),
          label: Gr(rr),
          icon: Dr(rr),
          scale: zr(rr),
          rotation: zr(rr)
        }
      }(rr)
    }

    function sL(rr) {
      return 0 === rr.index(2) ? null : rr.long()
    }

    function KL(rr) {
      return 0 === rr.index(2) ? null : function(rr) {
        return {
          mp: rr.long(),
          Gp: rr.double(),
          Qp: rr.double(),
          Vp: sL(rr),
          label: Gr(rr),
          icon: Dr(rr)
        }
      }(rr)
    }

    function CL(rr) {
      return {
        type: Vr(rr),
        progressBar: Ur(rr),
        timedClick: LL(rr),
        gravityBar: tL(rr),
        precisionBar: pL(rr),
        rhythmClick: KL(rr)
      }
    }
    const bL = ["playerGone", "rateLimited"];

    function kL(rr) {
      return 0 === rr.index(2) ? null : function(rr) {
        return bL[rr.index(2)]
      }(rr)
    }

    function SL(rr) {
      return rr.float()
    }

    function RL(rr) {
      return rr.wN(SL)
    }

    function NL(rr) {
      return 0 === rr.index(2) ? null : RL(rr)
    }

    function yL(rr) {
      return 0 === rr.index(2) ? null : Gr(rr)
    }

    function qL(rr) {
      return rr.long()
    }

    function BL(rr) {
      return 0 === rr.index(2) ? null : function(rr) {
        return rr.wN(qL)
      }(rr)
    }

    function aL(rr) {
      return 0 === rr.index(2) ? null : function(rr) {
        return {
          Kt: rr.str(),
          Nt: rr.long()
        }
      }(rr)
    }

    function eL(rr) {
      const Lr = rr.index(3);
      return 0 === Lr ? null : 1 === Lr ? rr.str() : nr(rr)
    }

    function ZL(rr) {
      return {
        IK: rr.str(),
        XK: rr.str(),
        MK: rr.str()
      }
    }

    function vL(rr) {
      return {
        wr: rr.str(),
        jr: Dr(rr),
        gr: Dr(rr),
        cr: Ir(rr)
      }
    }

    function wL(rr) {
      return rr.wN(vL)
    }

    function xL(rr) {
      return {
        BL: rr.str(),
        x: rr.long(),
        y: rr.long(),
        z: rr.long()
      }
    }

    function jL(rr) {
      return rr.wN(xL)
    }

    function gL(rr) {
      return 0 === rr.index(2) ? null : function(rr) {
        return {
          JL: rr.float(),
          WL: rr.long(),
          PL: rr.long()
        }
      }(rr)
    }

    function cL(rr) {
      return {
        blockName: rr.str(),
        HL: rr.bool(),
        EL: rr.bool(),
        YL: rr.bool(),
        FL: rr.float(),
        iL: rr.float(),
        nL: rr.long(),
        DL: gL(rr)
      }
    }

    function lL(rr) {
      return 0 === rr.index(2) ? null : function(rr) {
        return rr.wN(cL)
      }(rr)
    }

    function fL(rr) {
      return {
        lL: rr.str(),
        fL: lL(rr)
      }
    }

    function uL(rr) {
      return {
        blockName: rr.str(),
        frequency: rr.float()
      }
    }

    function HL(rr) {
      return rr.wN(uL)
    }

    function EL(rr) {
      return {
        AL: rr.str(),
        dL: rr.str(),
        frequency: rr.float(),
        IL: HL(rr)
      }
    }

    function YL(rr) {
      return rr.wN(EL)
    }

    function FL(rr) {
      return {
        blockName: rr.str(),
        radius: rr.long(),
        mL: rr.long(),
        vL: rr.long(),
        wL: rr.long(),
        GL: rr.float()
      }
    }

    function iL(rr) {
      return rr.wN(FL)
    }

    function nL(rr) {
      return {
        vL: rr.long(),
        wL: rr.long(),
        xL: rr.long(),
        jL: rr.bool(),
        gL: fL(rr),
        oL: YL(rr),
        ML: iL(rr)
      }
    }

    function DL(rr) {
      return rr.wN(nL)
    }

    function TL(rr) {
      return 0 === rr.index(2) ? null : function(rr) {
        return {
          name: rr.str(),
          UL: Dr(rr)
        }
      }(rr)
    }

    function JL(rr) {
      return 0 === rr.index(2) ? null : function(rr) {
        return {
          terrain: TL(rr),
          rt: iL(rr)
        }
      }(rr)
    }

    function WL(rr) {
      return 0 === rr.index(2) ? null : function(rr) {
        return {
          layers: DL(rr),
          QL: JL(rr)
        }
      }(rr)
    }
  },
  43366: (rr, Lr, tr) => {
    tr.d(Lr, {
      $: () => Tr,
      B: () => fr,
      F: () => cr,
      J: () => Yr,
      K: () => xr,
      O: () => jr,
      S: () => er,
      V: () => ur,
      W: () => ir,
      Z: () => Br,
      cb: () => vr,
      d: () => sr,
      fb: () => Zr,
      g: () => Dr,
      gb: () => wr,
      hb: () => gr,
      k: () => nr,
      l: () => Fr,
      o: () => qr,
      r: () => ar,
      u: () => Er,
      v: () => lr,
      z: () => Hr
    });
    var pr = tr(3159);
    const sr = {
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

    function Kr(rr, Lr) {
      return !ArrayBuffer.isView(rr) || rr instanceof DataView ? Array.isArray(rr) ? rr.map((rr => Lr(rr))) : rr : Array.from(rr, (rr => Lr(rr)))
    }

    function Cr(rr) {
      if ("string" !== typeof rr) return rr;
      for (let Lr = 0; Lr < rr.length; Lr++) {
        const tr = rr.charCodeAt(Lr);
        if (tr >= 55296 && tr <= 57343) return kr.decode(br.encode(rr))
      }
      return rr
    }
    const br = new TextEncoder,
      kr = new TextDecoder;

    function Sr(rr) {
      return rr
    }
    let Rr;

    function Nr(rr) {
      return null === rr || "object" !== typeof rr ? rr : [Cr(rr.policy), Cr(rr.mS)]
    }

    function yr(rr) {
      return null === rr || "object" !== typeof rr ? rr : [Kr(rr.Ls, Sr), Kr(rr.lb, Sr)]
    }

    function qr(rr) {
      return null === (Lr = rr) || "object" !== typeof Lr ? Lr : [Cr(Lr.XC), Cr(Lr.MC)];
      var Lr
    }

    function Br(rr) {
      return null === (Lr = rr) || "object" !== typeof Lr ? Lr : [Lr.id, Lr.xR];
      var Lr
    }

    function ar(rr) {
      return null === (Lr = rr) || "object" !== typeof Lr ? Lr : [Lr.BK, Cr(Lr.aK), Lr.eK, Cr(Lr.wK), Lr.cK, Lr.lK, Lr.cR, Cr(Lr.lR), Cr(Lr.fR)];
      var Lr
    }

    function er(rr) {
      return null === (Lr = rr) || "object" !== typeof Lr ? Lr : [Kr(Lr.Tb, Sr), Lr.Jb];
      var Lr
    }

    function Zr(rr) {
      return null === (Lr = rr) || "object" !== typeof Lr ? Lr : [Kr(Lr.OC, (rr => Cr(rr))), Cr(Lr.dC), Lr.IC];
      var Lr
    }

    function vr(rr) {
      return null === (Lr = rr) || "object" !== typeof Lr ? Lr : [Kr(Lr.hC, Sr), Cr(Lr.mC), Cr(Lr.QC), Lr.VC];
      var Lr
    }

    function wr(rr) {
      return null === (Lr = rr) || "object" !== typeof Lr ? Lr : [Cr(Lr.XK), Cr(Lr.MK)];
      var Lr
    }

    function xr(rr) {
      return null === (Lr = rr) || "object" !== typeof Lr ? Lr : [Cr(Lr.zR)];
      var Lr
    }

    function jr(rr) {
      return Cr(rr)
    }

    function gr(rr) {
      return null === (Lr = rr) || "object" !== typeof Lr ? Lr : [Cr(Lr.hR), Cr(Lr.mR), Cr(Lr.policy), Cr(Lr.mS), Kr(Lr.GR, (rr => Cr(rr)))];
      var Lr
    }

    function cr(rr) {
      return Nr(rr)
    }

    function lr(rr) {
      return Nr(rr)
    }

    function fr(rr) {
      return null === (Lr = rr) || "object" !== typeof Lr ? Lr : [Cr(Lr.CN)];
      var Lr
    }

    function ur(rr) {
      return rr
    }

    function Hr(rr) {
      return null === (Lr = rr) || "object" !== typeof Lr ? Lr : [Cr(Lr.UR), Cr(Lr.rN)];
      var Lr
    }

    function Er(rr) {
      return Cr(rr)
    }

    function Yr(rr) {
      return yr(rr)
    }

    function Fr(rr) {
      return yr(rr)
    }

    function ir(rr) {
      return null === (Lr = rr) || "object" !== typeof Lr ? Lr : [Cr(Lr.jC)];
      var Lr
    }

    function nr(rr) {
      return (Rr ??= (0, pr.c)().map((rr => rr.name)), Rr).map((Lr => {
        return "string" === typeof(tr = rr[Lr]) ? Cr(tr) : Kr(tr, Sr);
        var tr
      }))
    }

    function Dr(rr) {
      return Cr(rr)
    }

    function Tr(rr) {
      return null === (Lr = rr) || "object" !== typeof Lr ? Lr : [Lr.Wb, Lr.Pb, Lr.ob];
      var Lr
    }
  },
  10747: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => sr,
      g: () => Kr
    });
    var pr = tr(10699);
    const sr = "Air",
      Kr = Object.freeze(new pr.f(sr, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  41614: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Kr,
      d: () => br
    });
    var pr = tr(388),
      sr = tr(5587);
    const Kr = new Set(sr.o),
      Cr = new Map;

    function br(rr, Lr) {
      let tr = Cr.get(Lr);
      void 0 === tr && (tr = new Map, Cr.set(Lr, tr));
      let sr = tr.get(rr);
      return void 0 === sr && (sr = `${rr}${(0,pr.F)(Lr)}`, tr.set(rr, sr)), sr
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);