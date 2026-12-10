export const id = 231;
export const ids = [231];
export const modules = {
  41710: (ss, ws, Gs) => {
    var us = Gs(41718);

    function ns(ss) {
      for (var ws, Gs, ns = 0, cs = ss.length, Es = 0; Es < ss.length;) {
        for (ws = ss[Es], Gs = 0; Es < cs && ss[Es] === ws;) ++Es, ++Gs;
        ns += us.log2(Gs) / 7 | 0, ns += us.log2(ws >>> 0) / 7 | 0, ns += 2
      }
      return ns
    }
    ws.size = ns, ws.encode = function(ss, ws) {
      ws || (ws = new Uint8Array(ns(ss)));
      for (var Gs, us, cs = 0, Es = ws.length, Ks = 0; Ks < ss.length;) {
        for (Gs = ss[Ks], us = 0; Ks < ss.length && ss[Ks] === Gs;) ++Ks, ++us;
        for (; cs < Es && us >= 128;) ws[cs++] = 128 + (127 & us), us >>>= 7;
        if (cs >= Es) throw new Error("RLE buffer overflow");
        for (ws[cs++] = us, Gs >>>= 0; cs < Es && Gs >= 128;) ws[cs++] = 128 + (127 & Gs), Gs >>>= 7;
        if (cs >= Es) throw new Error("RLE buffer overflow");
        ws[cs++] = Gs
      }
      return ws
    }, ws.decode = function(ss, ws) {
      for (var Gs, us, ns, cs, Es = ws.length, Ks = ss.length, bs = 0, os = 0; os < Ks;) {
        for (Gs = 0, us = 0; os < Ks && ss[os] >= 128;) Gs += (127 & ss[os++]) << us, us += 7;
        if (Gs += ss[os++] << us, os >= Ks) throw new Error("RLE buffer underrun");
        if (bs + Gs > Es) throw new Error("Chunk buffer overflow");
        for (ns = 0, us = 0; os < Ks && ss[os] >= 128;) ns += (127 & ss[os++]) << us, us += 7;
        if (os >= Ks) throw new Error("RLE buffer underrun");
        for (ns += ss[os++] << us, cs = 0; cs < Gs; ++cs) ws[bs++] = ns
      }
      return ws
    }
  },
  41718: (ss, ws) => {
    function Gs(ss) {
      var ws = 32;
      return (ss &= -ss) && ws--, 65535 & ss && (ws -= 16), 16711935 & ss && (ws -= 8), 252645135 & ss && (ws -= 4), 858993459 & ss && (ws -= 2), 1431655765 & ss && (ws -= 1), ws
    }
    ws.INT_BITS = 32, ws.INT_MAX = 2147483647, ws.INT_MIN = -1 << 31, ws.sign = function(ss) {
      return (ss > 0) - (ss < 0)
    }, ws.abs = function(ss) {
      var ws = ss >> 31;
      return (ss ^ ws) - ws
    }, ws.min = function(ss, ws) {
      return ws ^ (ss ^ ws) & -(ss < ws)
    }, ws.max = function(ss, ws) {
      return ss ^ (ss ^ ws) & -(ss < ws)
    }, ws.isPow2 = function(ss) {
      return !(ss & ss - 1) && !!ss
    }, ws.log2 = function(ss) {
      var ws, Gs;
      return ws = (ss > 65535) << 4, ws |= Gs = ((ss >>>= ws) > 255) << 3, ws |= Gs = ((ss >>>= Gs) > 15) << 2, (ws |= Gs = ((ss >>>= Gs) > 3) << 1) | (ss >>>= Gs) >> 1
    }, ws.log10 = function(ss) {
      return ss >= 1e9 ? 9 : ss >= 1e8 ? 8 : ss >= 1e7 ? 7 : ss >= 1e6 ? 6 : ss >= 1e5 ? 5 : ss >= 1e4 ? 4 : ss >= 1e3 ? 3 : ss >= 100 ? 2 : ss >= 10 ? 1 : 0
    }, ws.popCount = function(ss) {
      return 16843009 * ((ss = (858993459 & (ss -= ss >>> 1 & 1431655765)) + (ss >>> 2 & 858993459)) + (ss >>> 4) & 252645135) >>> 24
    }, ws.countTrailingZeros = Gs, ws.nextPow2 = function(ss) {
      return ss += 0 === ss, --ss, ss |= ss >>> 1, ss |= ss >>> 2, ss |= ss >>> 4, ss |= ss >>> 8, (ss |= ss >>> 16) + 1
    }, ws.prevPow2 = function(ss) {
      return ss |= ss >>> 1, ss |= ss >>> 2, ss |= ss >>> 4, ss |= ss >>> 8, (ss |= ss >>> 16) - (ss >>> 1)
    }, ws.parity = function(ss) {
      return ss ^= ss >>> 16, ss ^= ss >>> 8, ss ^= ss >>> 4, 27030 >>> (ss &= 15) & 1
    };
    var us = new Array(256);
    ! function(ss) {
      for (var ws = 0; ws < 256; ++ws) {
        var Gs = ws,
          us = ws,
          ns = 7;
        for (Gs >>>= 1; Gs; Gs >>>= 1) us <<= 1, us |= 1 & Gs, --ns;
        ss[ws] = us << ns & 255
      }
    }(us), ws.reverse = function(ss) {
      return us[255 & ss] << 24 | us[ss >>> 8 & 255] << 16 | us[ss >>> 16 & 255] << 8 | us[ss >>> 24 & 255]
    }, ws.interleave2 = function(ss, ws) {
      return (ss = 1431655765 & ((ss = 858993459 & ((ss = 252645135 & ((ss = 16711935 & ((ss &= 65535) | ss << 8)) | ss << 4)) | ss << 2)) | ss << 1)) | (ws = 1431655765 & ((ws = 858993459 & ((ws = 252645135 & ((ws = 16711935 & ((ws &= 65535) | ws << 8)) | ws << 4)) | ws << 2)) | ws << 1)) << 1
    }, ws.deinterleave2 = function(ss, ws) {
      return (ss = 65535 & ((ss = 16711935 & ((ss = 252645135 & ((ss = 858993459 & ((ss = ss >>> ws & 1431655765) | ss >>> 1)) | ss >>> 2)) | ss >>> 4)) | ss >>> 16)) << 16 >> 16
    }, ws.interleave3 = function(ss, ws, Gs) {
      return ss = 1227133513 & ((ss = 3272356035 & ((ss = 251719695 & ((ss = 4278190335 & ((ss &= 1023) | ss << 16)) | ss << 8)) | ss << 4)) | ss << 2), (ss |= (ws = 1227133513 & ((ws = 3272356035 & ((ws = 251719695 & ((ws = 4278190335 & ((ws &= 1023) | ws << 16)) | ws << 8)) | ws << 4)) | ws << 2)) << 1) | (Gs = 1227133513 & ((Gs = 3272356035 & ((Gs = 251719695 & ((Gs = 4278190335 & ((Gs &= 1023) | Gs << 16)) | Gs << 8)) | Gs << 4)) | Gs << 2)) << 2
    }, ws.deinterleave3 = function(ss, ws) {
      return (ss = 1023 & ((ss = 4278190335 & ((ss = 251719695 & ((ss = 3272356035 & ((ss = ss >>> ws & 1227133513) | ss >>> 2)) | ss >>> 4)) | ss >>> 8)) | ss >>> 16)) << 22 >> 22
    }, ws.nextCombination = function(ss) {
      var ws = ss | ss - 1;
      return ws + 1 | (~ws & -~ws) - 1 >>> Gs(ss) + 1
    }
  },
  44337: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      emptyColumnHeight: () => Cs,
      loadHeatmapSchematic: () => ms,
      readSchematicBlocks: () => gs
    });
    var us = Gs(3107),
      ns = Gs.n(us),
      cs = Gs(3068),
      Es = Gs(41710),
      Ks = Gs(838),
      bs = Gs(11861),
      os = Gs(43644);
    const Zs = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      Us = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: Zs
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: Zs
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...Zs, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      Ps = ns().Type.forSchema({
        type: "record",
        fields: Us
      }),
      xs = ns().Type.forSchema({
        type: "record",
        fields: [...Us, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...Zs, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: Zs
          }
        }]
      }),
      qs = 2,
      ks = 6,
      Qs = 16,
      Ms = 4096,
      ls = Ks.i.zo,
      Cs = -2147483648;
    async function ms(ss) {
      const ws = await (0, os.e)(),
        Gs = await gs(new Uint8Array(await ss.arrayBuffer()), (ss => ws.get(ss)));
      return {
        surface: Gs.surface,
        topDown: Ds(Gs.columnTops)
      }
    }
    async function gs(ss, ws) {
      var Gs;
      if (ss.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const us = new DataView(ss.buffer, ss.byteOffset, ss.byteLength).getUint32(0, !0);
      if (us > ks) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const ns = (us >= qs ? xs : Ps).decode(cs.oo.from(ss.subarray(4)), 0).value;
      if (!ns) throw new Error("The file isn't a schematic.");
      if (0 === ns.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const Ks = null !== (Gs = ns.pasteOffset) && void 0 !== Gs ? Gs : {
          x: 0,
          y: 0,
          z: 0
        },
        bs = [Ks.x, Ks.y, Ks.z].map((ss => Math.floor(ss / ls))),
        os = ns.chunkData.map((ss => ({
          x: ss.x + bs[0],
          y: ss.y + bs[1],
          z: ss.z + bs[2],
          rle: ss.rle
        }))),
        Zs = new Map;
      for (const [cs, Ps] of os.entries()) {
        const ss = new Uint16Array(ls ** 3);
        Es.decode(Ps.rle, ss), Zs.set(`${Ps.x},${Ps.y},${Ps.z}`, ss), cs % Qs === Qs - 1 && await ys()
      }
      const Us = (ss, ws, Gs) => ss * ls * ls + ws * ls + Gs,
        Ms = (ss, ws, Gs) => {
          var us, ns;
          const cs = Math.floor(ss / ls),
            Es = Math.floor(ws / ls),
            Ks = Math.floor(Gs / ls);
          return null !== (us = null === (ns = Zs.get(`${cs},${Es},${Ks}`)) || void 0 === ns ? void 0 : ns[Us(ss - cs * ls, ws - Es * ls, Gs - Ks * ls)]) && void 0 !== us ? us : 0
        },
        ms = new Map,
        gs = [],
        Ds = [];
      for (const [cs, Es] of os.entries()) {
        const ss = Zs.get(`${Es.x},${Es.y},${Es.z}`),
          Gs = [Es.x * ls, Es.y * ls, Es.z * ls],
          us = (ws, us, ns) => ws < 0 || us < 0 || ns < 0 || ws >= ls || us >= ls || ns >= ls ? Ms(Gs[0] + ws, Gs[1] + us, Gs[2] + ns) : ss[Us(ws, us, ns)],
          ns = `${Es.x},${Es.z}`;
        let Ks = ms.get(ns);
        void 0 === Ks && (Ks = {
          chunkX: Es.x,
          chunkZ: Es.z,
          heights: new Int32Array(ls * ls).fill(Cs),
          colours: new Uint8Array(ls * ls * 3)
        }, ms.set(ns, Ks));
        for (let cs = 0; cs < ls; cs++)
          for (let ns = 0; ns < ls; ns++)
            for (let Es = 0; Es < ls; Es++) {
              const bs = ss[Us(cs, ns, Es)];
              if (0 === bs) continue;
              const os = Gs[0] + cs,
                Zs = Gs[1] + ns,
                Ps = Gs[2] + Es,
                xs = ws(bs);
              if (null === xs) continue;
              const qs = Es * ls + cs;
              Zs > Ks.heights[qs] && (Ks.heights[qs] = Zs, Ks.colours.set(xs, 3 * qs));
              !rs(bs) && (rs(us(cs + 1, ns, Es)) || rs(us(cs - 1, ns, Es)) || rs(us(cs, ns + 1, Es)) || rs(us(cs, ns - 1, Es)) || rs(us(cs, ns, Es + 1)) || rs(us(cs, ns, Es - 1))) && (gs.push(os, Zs, Ps), Ds.push(xs[0], xs[1], xs[2]))
            }
        cs % Qs === Qs - 1 && await ys()
      }
      if (0 === gs.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: ns.name,
        surface: {
          positions: Int32Array.from(gs),
          colours: Uint8Array.from(Ds),
          count: gs.length / 3
        },
        columnTops: [...ms.values()]
      }
    }

    function rs(ss) {
      if (0 === ss) return !0;
      const ws = bs.i[ss];
      return void 0 === ws || ws.tU || ws.transTex || !1 === ws.solid
    }

    function Ds(ss) {
      let ws = 1 / 0,
        Gs = -1 / 0,
        us = 1 / 0,
        ns = -1 / 0;
      for (const {
          chunkX: qs,
          chunkZ: ks,
          heights: Qs
        }
        of ss) Qs.forEach(((ss, cs) => {
        if (ss === Cs) return;
        const Es = qs * ls + cs % ls,
          Ks = ks * ls + Math.floor(cs / ls);
        ws = Math.min(ws, Es), Gs = Math.max(Gs, Es), us = Math.min(us, Ks), ns = Math.max(ns, Ks)
      }));
      const cs = Gs - ws + 1,
        Es = ns - us + 1,
        Ks = Math.max(1, Math.ceil(cs / Ms), Math.ceil(Es / Ms)),
        bs = Math.ceil(cs / Ks),
        os = Math.ceil(Es / Ks),
        Zs = document.createElement("canvas");
      Zs.width = bs, Zs.height = os;
      const Us = Zs.getContext("2d");
      if (!Us) throw new Error("Couldn't draw the schematic from above.");
      const Ps = Us.createImageData(bs, os),
        xs = new Int32Array(bs * os).fill(Cs);
      for (const {
          chunkX: qs,
          chunkZ: ks,
          heights: Qs,
          colours: Ms
        }
        of ss) Qs.forEach(((ss, ws) => {
        const ns = qs * ls + ws % ls,
          cs = ks * ls + Math.floor(ws / ls),
          Es = Math.floor((cs - us) / Ks) * bs + Math.floor((Gs - ns) / Ks);
        ss === Cs || ss <= xs[Es] || (xs[Es] = ss, Ps.data.set(Ms.subarray(3 * ws, 3 * ws + 3), 4 * Es), Ps.data[4 * Es + 3] = 255)
      }));
      return Us.putImageData(Ps, 0, 0), {
        maxX: Gs,
        minZ: us,
        width: bs * Ks,
        depth: os * Ks,
        canvas: Zs
      }
    }

    function ys() {
      return new Promise((ss => {
        setTimeout(ss, 0)
      }))
    }
  },
  43644: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns
    });
    var us = Gs(43646);
    async function ns() {
      const {
        averageColors: ss
      } = await Gs.e(268).then((() => Gs(37562)));
      return new us.b(ss)
    }
  },
  43646: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Ks,
      e: () => Es
    });
    var us = Gs(11861);
    const ns = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      cs = [150, 150, 150],
      Es = -2147483648;
    class Ks {
      constructor(ss) {
        this.averages = ss, this.byId = new Map
      }
      get(ss) {
        var ws, Gs, Es, Ks, bs;
        const os = this.byId.get(ss);
        if (void 0 !== os) return os;
        const Zs = null !== (ws = null === (Gs = us.i[ss]) || void 0 === Gs ? void 0 : Gs.name) && void 0 !== ws ? ws : "",
          Us = Zs.split("|")[0],
          Ps = null !== (Es = this.averages[Zs]) && void 0 !== Es ? Es : this.averages[Us],
          xs = null !== (Ks = null !== (bs = null === Ps || void 0 === Ps ? void 0 : Ps[0]) && void 0 !== bs ? bs : ns[Us]) && void 0 !== Ks ? Ks : 0 === (null === Ps || void 0 === Ps ? void 0 : Ps.length) ? null : cs;
        return this.byId.set(ss, xs), xs
      }
      getDrawnIds() {
        const ss = new Uint8Array(65536);
        for (let ws = 1; ws < 65536; ws++) void 0 !== us.i[ws] && null !== this.get(ws) && (ss[ws] = 1);
        return ss
      }
      drawPixel(ss, ws, Gs, us, ns, cs) {
        const Ks = function(ss, ws, Gs) {
            const us = ss - ws + (ss - Gs);
            return Math.max(.65, Math.min(1.2, .97 + .055 * us))
          }(us, ns === Es ? us : ns, cs === Es ? us : cs),
          bs = this.get(Gs);
        ss[ws] = bs[0] * Ks, ss[ws + 1] = bs[1] * Ks, ss[ws + 2] = bs[2] * Ks, ss[ws + 3] = 255
      }
    }
  },
  11990: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns,
      h: () => cs
    });
    var us = Gs(11912);
    const ns = "Air",
      cs = Object.freeze(new us.f(ns, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);