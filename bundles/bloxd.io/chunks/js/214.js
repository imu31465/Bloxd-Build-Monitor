export const id = 214;
export const ids = [214];
export const modules = {
  39737: (ss, Qs, fs) => {
    var Ts = fs(39740);

    function ws(ss) {
      for (var Qs, fs, ws = 0, Ds = ss.length, Ks = 0; Ks < ss.length;) {
        for (Qs = ss[Ks], fs = 0; Ks < Ds && ss[Ks] === Qs;) ++Ks, ++fs;
        ws += Ts.log2(fs) / 7 | 0, ws += Ts.log2(Qs >>> 0) / 7 | 0, ws += 2
      }
      return ws
    }
    Qs.size = ws, Qs.encode = function(ss, Qs) {
      Qs || (Qs = new Uint8Array(ws(ss)));
      for (var fs, Ts, Ds = 0, Ks = Qs.length, ls = 0; ls < ss.length;) {
        for (fs = ss[ls], Ts = 0; ls < ss.length && ss[ls] === fs;) ++ls, ++Ts;
        for (; Ds < Ks && Ts >= 128;) Qs[Ds++] = 128 + (127 & Ts), Ts >>>= 7;
        if (Ds >= Ks) throw new Error("RLE buffer overflow");
        for (Qs[Ds++] = Ts, fs >>>= 0; Ds < Ks && fs >= 128;) Qs[Ds++] = 128 + (127 & fs), fs >>>= 7;
        if (Ds >= Ks) throw new Error("RLE buffer overflow");
        Qs[Ds++] = fs
      }
      return Qs
    }, Qs.decode = function(ss, Qs) {
      for (var fs, Ts, ws, Ds, Ks = Qs.length, ls = ss.length, Fs = 0, vs = 0; vs < ls;) {
        for (fs = 0, Ts = 0; vs < ls && ss[vs] >= 128;) fs += (127 & ss[vs++]) << Ts, Ts += 7;
        if (fs += ss[vs++] << Ts, vs >= ls) throw new Error("RLE buffer underrun");
        if (Fs + fs > Ks) throw new Error("Chunk buffer overflow");
        for (ws = 0, Ts = 0; vs < ls && ss[vs] >= 128;) ws += (127 & ss[vs++]) << Ts, Ts += 7;
        if (vs >= ls) throw new Error("RLE buffer underrun");
        for (ws += ss[vs++] << Ts, Ds = 0; Ds < fs; ++Ds) Qs[Fs++] = ws
      }
      return Qs
    }
  },
  39740: (ss, Qs) => {
    function fs(ss) {
      var Qs = 32;
      return (ss &= -ss) && Qs--, 65535 & ss && (Qs -= 16), 16711935 & ss && (Qs -= 8), 252645135 & ss && (Qs -= 4), 858993459 & ss && (Qs -= 2), 1431655765 & ss && (Qs -= 1), Qs
    }
    Qs.INT_BITS = 32, Qs.INT_MAX = 2147483647, Qs.INT_MIN = -1 << 31, Qs.sign = function(ss) {
      return (ss > 0) - (ss < 0)
    }, Qs.abs = function(ss) {
      var Qs = ss >> 31;
      return (ss ^ Qs) - Qs
    }, Qs.min = function(ss, Qs) {
      return Qs ^ (ss ^ Qs) & -(ss < Qs)
    }, Qs.max = function(ss, Qs) {
      return ss ^ (ss ^ Qs) & -(ss < Qs)
    }, Qs.isPow2 = function(ss) {
      return !(ss & ss - 1) && !!ss
    }, Qs.log2 = function(ss) {
      var Qs, fs;
      return Qs = (ss > 65535) << 4, Qs |= fs = ((ss >>>= Qs) > 255) << 3, Qs |= fs = ((ss >>>= fs) > 15) << 2, (Qs |= fs = ((ss >>>= fs) > 3) << 1) | (ss >>>= fs) >> 1
    }, Qs.log10 = function(ss) {
      return ss >= 1e9 ? 9 : ss >= 1e8 ? 8 : ss >= 1e7 ? 7 : ss >= 1e6 ? 6 : ss >= 1e5 ? 5 : ss >= 1e4 ? 4 : ss >= 1e3 ? 3 : ss >= 100 ? 2 : ss >= 10 ? 1 : 0
    }, Qs.popCount = function(ss) {
      return 16843009 * ((ss = (858993459 & (ss -= ss >>> 1 & 1431655765)) + (ss >>> 2 & 858993459)) + (ss >>> 4) & 252645135) >>> 24
    }, Qs.countTrailingZeros = fs, Qs.nextPow2 = function(ss) {
      return ss += 0 === ss, --ss, ss |= ss >>> 1, ss |= ss >>> 2, ss |= ss >>> 4, ss |= ss >>> 8, (ss |= ss >>> 16) + 1
    }, Qs.prevPow2 = function(ss) {
      return ss |= ss >>> 1, ss |= ss >>> 2, ss |= ss >>> 4, ss |= ss >>> 8, (ss |= ss >>> 16) - (ss >>> 1)
    }, Qs.parity = function(ss) {
      return ss ^= ss >>> 16, ss ^= ss >>> 8, ss ^= ss >>> 4, 27030 >>> (ss &= 15) & 1
    };
    var Ts = new Array(256);
    ! function(ss) {
      for (var Qs = 0; Qs < 256; ++Qs) {
        var fs = Qs,
          Ts = Qs,
          ws = 7;
        for (fs >>>= 1; fs; fs >>>= 1) Ts <<= 1, Ts |= 1 & fs, --ws;
        ss[Qs] = Ts << ws & 255
      }
    }(Ts), Qs.reverse = function(ss) {
      return Ts[255 & ss] << 24 | Ts[ss >>> 8 & 255] << 16 | Ts[ss >>> 16 & 255] << 8 | Ts[ss >>> 24 & 255]
    }, Qs.interleave2 = function(ss, Qs) {
      return (ss = 1431655765 & ((ss = 858993459 & ((ss = 252645135 & ((ss = 16711935 & ((ss &= 65535) | ss << 8)) | ss << 4)) | ss << 2)) | ss << 1)) | (Qs = 1431655765 & ((Qs = 858993459 & ((Qs = 252645135 & ((Qs = 16711935 & ((Qs &= 65535) | Qs << 8)) | Qs << 4)) | Qs << 2)) | Qs << 1)) << 1
    }, Qs.deinterleave2 = function(ss, Qs) {
      return (ss = 65535 & ((ss = 16711935 & ((ss = 252645135 & ((ss = 858993459 & ((ss = ss >>> Qs & 1431655765) | ss >>> 1)) | ss >>> 2)) | ss >>> 4)) | ss >>> 16)) << 16 >> 16
    }, Qs.interleave3 = function(ss, Qs, fs) {
      return ss = 1227133513 & ((ss = 3272356035 & ((ss = 251719695 & ((ss = 4278190335 & ((ss &= 1023) | ss << 16)) | ss << 8)) | ss << 4)) | ss << 2), (ss |= (Qs = 1227133513 & ((Qs = 3272356035 & ((Qs = 251719695 & ((Qs = 4278190335 & ((Qs &= 1023) | Qs << 16)) | Qs << 8)) | Qs << 4)) | Qs << 2)) << 1) | (fs = 1227133513 & ((fs = 3272356035 & ((fs = 251719695 & ((fs = 4278190335 & ((fs &= 1023) | fs << 16)) | fs << 8)) | fs << 4)) | fs << 2)) << 2
    }, Qs.deinterleave3 = function(ss, Qs) {
      return (ss = 1023 & ((ss = 4278190335 & ((ss = 251719695 & ((ss = 3272356035 & ((ss = ss >>> Qs & 1227133513) | ss >>> 2)) | ss >>> 4)) | ss >>> 8)) | ss >>> 16)) << 22 >> 22
    }, Qs.nextCombination = function(ss) {
      var Qs = ss | ss - 1;
      return Qs + 1 | (~Qs & -~Qs) - 1 >>> fs(ss) + 1
    }
  },
  42210: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      emptyColumnHeight: () => ns,
      loadHeatmapSchematic: () => Ns,
      readSchematicBlocks: () => cs
    });
    var Ts = fs(2545),
      ws = fs.n(Ts),
      Ds = fs(2512),
      Ks = fs(39737),
      ls = fs(192),
      Fs = fs(10664),
      vs = fs(41539);
    const Us = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      Hs = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: Us
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: Us
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...Us, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      as = ws().Type.forSchema({
        type: "record",
        fields: Hs
      }),
      Bs = ws().Type.forSchema({
        type: "record",
        fields: [...Hs, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...Us, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: Us
          }
        }]
      }),
      Os = 2,
      As = 6,
      Ms = 16,
      ys = 4096,
      es = ls.i.BH,
      ns = -2147483648;
    async function Ns(ss) {
      const Qs = await (0, vs.b)(),
        fs = await cs(new Uint8Array(await ss.arrayBuffer()), (ss => Qs.get(ss)));
      return {
        surface: fs.surface,
        topDown: Cs(fs.columnTops)
      }
    }
    async function cs(ss, Qs) {
      var fs;
      if (ss.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const Ts = new DataView(ss.buffer, ss.byteOffset, ss.byteLength).getUint32(0, !0);
      if (Ts > As) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const ws = (Ts >= Os ? Bs : as).decode(Ds.SU.from(ss.subarray(4)), 0).value;
      if (!ws) throw new Error("The file isn't a schematic.");
      if (0 === ws.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const ls = null !== (fs = ws.pasteOffset) && void 0 !== fs ? fs : {
          x: 0,
          y: 0,
          z: 0
        },
        Fs = [ls.x, ls.y, ls.z].map((ss => Math.floor(ss / es))),
        vs = ws.chunkData.map((ss => ({
          x: ss.x + Fs[0],
          y: ss.y + Fs[1],
          z: ss.z + Fs[2],
          rle: ss.rle
        }))),
        Us = new Map;
      for (const [Ds, as] of vs.entries()) {
        const ss = new Uint16Array(es ** 3);
        Ks.decode(as.rle, ss), Us.set(`${as.x},${as.y},${as.z}`, ss), Ds % Ms === Ms - 1 && await ks()
      }
      const Hs = (ss, Qs, fs) => ss * es * es + Qs * es + fs,
        ys = (ss, Qs, fs) => {
          var Ts, ws;
          const Ds = Math.floor(ss / es),
            Ks = Math.floor(Qs / es),
            ls = Math.floor(fs / es);
          return null !== (Ts = null === (ws = Us.get(`${Ds},${Ks},${ls}`)) || void 0 === ws ? void 0 : ws[Hs(ss - Ds * es, Qs - Ks * es, fs - ls * es)]) && void 0 !== Ts ? Ts : 0
        },
        Ns = new Map,
        cs = [],
        Cs = [];
      for (const [Ds, Ks] of vs.entries()) {
        const ss = Us.get(`${Ks.x},${Ks.y},${Ks.z}`),
          fs = [Ks.x * es, Ks.y * es, Ks.z * es],
          Ts = (Qs, Ts, ws) => Qs < 0 || Ts < 0 || ws < 0 || Qs >= es || Ts >= es || ws >= es ? ys(fs[0] + Qs, fs[1] + Ts, fs[2] + ws) : ss[Hs(Qs, Ts, ws)],
          ws = `${Ks.x},${Ks.z}`;
        let ls = Ns.get(ws);
        void 0 === ls && (ls = {
          chunkX: Ks.x,
          chunkZ: Ks.z,
          heights: new Int32Array(es * es).fill(ns),
          colours: new Uint8Array(es * es * 3)
        }, Ns.set(ws, ls));
        for (let Ds = 0; Ds < es; Ds++)
          for (let ws = 0; ws < es; ws++)
            for (let Ks = 0; Ks < es; Ks++) {
              const Fs = ss[Hs(Ds, ws, Ks)];
              if (0 === Fs) continue;
              const vs = fs[0] + Ds,
                Us = fs[1] + ws,
                as = fs[2] + Ks,
                Bs = Qs(Fs);
              if (null === Bs) continue;
              const Os = Ks * es + Ds;
              Us > ls.heights[Os] && (ls.heights[Os] = Us, ls.colours.set(Bs, 3 * Os));
              !Gs(Fs) && (Gs(Ts(Ds + 1, ws, Ks)) || Gs(Ts(Ds - 1, ws, Ks)) || Gs(Ts(Ds, ws + 1, Ks)) || Gs(Ts(Ds, ws - 1, Ks)) || Gs(Ts(Ds, ws, Ks + 1)) || Gs(Ts(Ds, ws, Ks - 1))) && (cs.push(vs, Us, as), Cs.push(Bs[0], Bs[1], Bs[2]))
            }
        Ds % Ms === Ms - 1 && await ks()
      }
      if (0 === cs.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: ws.name,
        surface: {
          positions: Int32Array.from(cs),
          colours: Uint8Array.from(Cs),
          count: cs.length / 3
        },
        columnTops: [...Ns.values()]
      }
    }

    function Gs(ss) {
      if (0 === ss) return !0;
      const Qs = Fs.i[ss];
      return void 0 === Qs || Qs.CB || Qs.transTex || !1 === Qs.solid
    }

    function Cs(ss) {
      let Qs = 1 / 0,
        fs = -1 / 0,
        Ts = 1 / 0,
        ws = -1 / 0;
      for (const {
          chunkX: Os,
          chunkZ: As,
          heights: Ms
        }
        of ss) Ms.forEach(((ss, Ds) => {
        if (ss === ns) return;
        const Ks = Os * es + Ds % es,
          ls = As * es + Math.floor(Ds / es);
        Qs = Math.min(Qs, Ks), fs = Math.max(fs, Ks), Ts = Math.min(Ts, ls), ws = Math.max(ws, ls)
      }));
      const Ds = fs - Qs + 1,
        Ks = ws - Ts + 1,
        ls = Math.max(1, Math.ceil(Ds / ys), Math.ceil(Ks / ys)),
        Fs = Math.ceil(Ds / ls),
        vs = Math.ceil(Ks / ls),
        Us = document.createElement("canvas");
      Us.width = Fs, Us.height = vs;
      const Hs = Us.getContext("2d");
      if (!Hs) throw new Error("Couldn't draw the schematic from above.");
      const as = Hs.createImageData(Fs, vs),
        Bs = new Int32Array(Fs * vs).fill(ns);
      for (const {
          chunkX: Os,
          chunkZ: As,
          heights: Ms,
          colours: ys
        }
        of ss) Ms.forEach(((ss, Qs) => {
        const ws = Os * es + Qs % es,
          Ds = As * es + Math.floor(Qs / es),
          Ks = Math.floor((Ds - Ts) / ls) * Fs + Math.floor((fs - ws) / ls);
        ss === ns || ss <= Bs[Ks] || (Bs[Ks] = ss, as.data.set(ys.subarray(3 * Qs, 3 * Qs + 3), 4 * Ks), as.data[4 * Ks + 3] = 255)
      }));
      return Hs.putImageData(as, 0, 0), {
        maxX: fs,
        minZ: Ts,
        width: Fs * ls,
        depth: vs * ls,
        canvas: Us
      }
    }

    function ks() {
      return new Promise((ss => {
        setTimeout(ss, 0)
      }))
    }
  },
  41539: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ws
    });
    var Ts = fs(41544);
    async function ws() {
      const {
        averageColors: ss
      } = await fs.e(239).then((() => fs(35896)));
      return new Ts.d(ss)
    }
  },
  41544: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ls,
      g: () => Ks
    });
    var Ts = fs(10664);
    const ws = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      Ds = [150, 150, 150],
      Ks = -2147483648;
    class ls {
      constructor(ss) {
        this.averages = ss, this.byId = new Map
      }
      get(ss) {
        var Qs, fs, Ks, ls, Fs;
        const vs = this.byId.get(ss);
        if (void 0 !== vs) return vs;
        const Us = null !== (Qs = null === (fs = Ts.i[ss]) || void 0 === fs ? void 0 : fs.name) && void 0 !== Qs ? Qs : "",
          Hs = Us.split("|")[0],
          as = null !== (Ks = this.averages[Us]) && void 0 !== Ks ? Ks : this.averages[Hs],
          Bs = null !== (ls = null !== (Fs = null === as || void 0 === as ? void 0 : as[0]) && void 0 !== Fs ? Fs : ws[Hs]) && void 0 !== ls ? ls : 0 === (null === as || void 0 === as ? void 0 : as.length) ? null : Ds;
        return this.byId.set(ss, Bs), Bs
      }
      getDrawnIds() {
        const ss = new Uint8Array(65536);
        for (let Qs = 1; Qs < 65536; Qs++) void 0 !== Ts.i[Qs] && null !== this.get(Qs) && (ss[Qs] = 1);
        return ss
      }
      drawPixel(ss, Qs, fs, Ts, ws, Ds) {
        const ls = function(ss, Qs, fs) {
            const Ts = ss - Qs + (ss - fs);
            return Math.max(.65, Math.min(1.2, .97 + .055 * Ts))
          }(Ts, ws === Ks ? Ts : ws, Ds === Ks ? Ts : Ds),
          Fs = this.get(fs);
        ss[Qs] = Fs[0] * ls, ss[Qs + 1] = Fs[1] * ls, ss[Qs + 2] = Fs[2] * ls, ss[Qs + 3] = 255
      }
    }
  },
  10767: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ws,
      g: () => Ds
    });
    var Ts = fs(10712);
    const ws = "Air",
      Ds = Object.freeze(new Ts.h(ws, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);