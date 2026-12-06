export const id = 227;
export const ids = [227];
export const modules = {
  40815: (ss, Cs, ts) => {
    var ks = ts(40820);

    function os(ss) {
      for (var Cs, ts, os = 0, Es = ss.length, Ps = 0; Ps < ss.length;) {
        for (Cs = ss[Ps], ts = 0; Ps < Es && ss[Ps] === Cs;) ++Ps, ++ts;
        os += ks.log2(ts) / 7 | 0, os += ks.log2(Cs >>> 0) / 7 | 0, os += 2
      }
      return os
    }
    Cs.size = os, Cs.encode = function(ss, Cs) {
      Cs || (Cs = new Uint8Array(os(ss)));
      for (var ts, ks, Es = 0, Ps = Cs.length, Os = 0; Os < ss.length;) {
        for (ts = ss[Os], ks = 0; Os < ss.length && ss[Os] === ts;) ++Os, ++ks;
        for (; Es < Ps && ks >= 128;) Cs[Es++] = 128 + (127 & ks), ks >>>= 7;
        if (Es >= Ps) throw new Error("RLE buffer overflow");
        for (Cs[Es++] = ks, ts >>>= 0; Es < Ps && ts >= 128;) Cs[Es++] = 128 + (127 & ts), ts >>>= 7;
        if (Es >= Ps) throw new Error("RLE buffer overflow");
        Cs[Es++] = ts
      }
      return Cs
    }, Cs.decode = function(ss, Cs) {
      for (var ts, ks, os, Es, Ps = Cs.length, Os = ss.length, zs = 0, hs = 0; hs < Os;) {
        for (ts = 0, ks = 0; hs < Os && ss[hs] >= 128;) ts += (127 & ss[hs++]) << ks, ks += 7;
        if (ts += ss[hs++] << ks, hs >= Os) throw new Error("RLE buffer underrun");
        if (zs + ts > Ps) throw new Error("Chunk buffer overflow");
        for (os = 0, ks = 0; hs < Os && ss[hs] >= 128;) os += (127 & ss[hs++]) << ks, ks += 7;
        if (hs >= Os) throw new Error("RLE buffer underrun");
        for (os += ss[hs++] << ks, Es = 0; Es < ts; ++Es) Cs[zs++] = os
      }
      return Cs
    }
  },
  40820: (ss, Cs) => {
    function ts(ss) {
      var Cs = 32;
      return (ss &= -ss) && Cs--, 65535 & ss && (Cs -= 16), 16711935 & ss && (Cs -= 8), 252645135 & ss && (Cs -= 4), 858993459 & ss && (Cs -= 2), 1431655765 & ss && (Cs -= 1), Cs
    }
    Cs.INT_BITS = 32, Cs.INT_MAX = 2147483647, Cs.INT_MIN = -1 << 31, Cs.sign = function(ss) {
      return (ss > 0) - (ss < 0)
    }, Cs.abs = function(ss) {
      var Cs = ss >> 31;
      return (ss ^ Cs) - Cs
    }, Cs.min = function(ss, Cs) {
      return Cs ^ (ss ^ Cs) & -(ss < Cs)
    }, Cs.max = function(ss, Cs) {
      return ss ^ (ss ^ Cs) & -(ss < Cs)
    }, Cs.isPow2 = function(ss) {
      return !(ss & ss - 1) && !!ss
    }, Cs.log2 = function(ss) {
      var Cs, ts;
      return Cs = (ss > 65535) << 4, Cs |= ts = ((ss >>>= Cs) > 255) << 3, Cs |= ts = ((ss >>>= ts) > 15) << 2, (Cs |= ts = ((ss >>>= ts) > 3) << 1) | (ss >>>= ts) >> 1
    }, Cs.log10 = function(ss) {
      return ss >= 1e9 ? 9 : ss >= 1e8 ? 8 : ss >= 1e7 ? 7 : ss >= 1e6 ? 6 : ss >= 1e5 ? 5 : ss >= 1e4 ? 4 : ss >= 1e3 ? 3 : ss >= 100 ? 2 : ss >= 10 ? 1 : 0
    }, Cs.popCount = function(ss) {
      return 16843009 * ((ss = (858993459 & (ss -= ss >>> 1 & 1431655765)) + (ss >>> 2 & 858993459)) + (ss >>> 4) & 252645135) >>> 24
    }, Cs.countTrailingZeros = ts, Cs.nextPow2 = function(ss) {
      return ss += 0 === ss, --ss, ss |= ss >>> 1, ss |= ss >>> 2, ss |= ss >>> 4, ss |= ss >>> 8, (ss |= ss >>> 16) + 1
    }, Cs.prevPow2 = function(ss) {
      return ss |= ss >>> 1, ss |= ss >>> 2, ss |= ss >>> 4, ss |= ss >>> 8, (ss |= ss >>> 16) - (ss >>> 1)
    }, Cs.parity = function(ss) {
      return ss ^= ss >>> 16, ss ^= ss >>> 8, ss ^= ss >>> 4, 27030 >>> (ss &= 15) & 1
    };
    var ks = new Array(256);
    ! function(ss) {
      for (var Cs = 0; Cs < 256; ++Cs) {
        var ts = Cs,
          ks = Cs,
          os = 7;
        for (ts >>>= 1; ts; ts >>>= 1) ks <<= 1, ks |= 1 & ts, --os;
        ss[Cs] = ks << os & 255
      }
    }(ks), Cs.reverse = function(ss) {
      return ks[255 & ss] << 24 | ks[ss >>> 8 & 255] << 16 | ks[ss >>> 16 & 255] << 8 | ks[ss >>> 24 & 255]
    }, Cs.interleave2 = function(ss, Cs) {
      return (ss = 1431655765 & ((ss = 858993459 & ((ss = 252645135 & ((ss = 16711935 & ((ss &= 65535) | ss << 8)) | ss << 4)) | ss << 2)) | ss << 1)) | (Cs = 1431655765 & ((Cs = 858993459 & ((Cs = 252645135 & ((Cs = 16711935 & ((Cs &= 65535) | Cs << 8)) | Cs << 4)) | Cs << 2)) | Cs << 1)) << 1
    }, Cs.deinterleave2 = function(ss, Cs) {
      return (ss = 65535 & ((ss = 16711935 & ((ss = 252645135 & ((ss = 858993459 & ((ss = ss >>> Cs & 1431655765) | ss >>> 1)) | ss >>> 2)) | ss >>> 4)) | ss >>> 16)) << 16 >> 16
    }, Cs.interleave3 = function(ss, Cs, ts) {
      return ss = 1227133513 & ((ss = 3272356035 & ((ss = 251719695 & ((ss = 4278190335 & ((ss &= 1023) | ss << 16)) | ss << 8)) | ss << 4)) | ss << 2), (ss |= (Cs = 1227133513 & ((Cs = 3272356035 & ((Cs = 251719695 & ((Cs = 4278190335 & ((Cs &= 1023) | Cs << 16)) | Cs << 8)) | Cs << 4)) | Cs << 2)) << 1) | (ts = 1227133513 & ((ts = 3272356035 & ((ts = 251719695 & ((ts = 4278190335 & ((ts &= 1023) | ts << 16)) | ts << 8)) | ts << 4)) | ts << 2)) << 2
    }, Cs.deinterleave3 = function(ss, Cs) {
      return (ss = 1023 & ((ss = 4278190335 & ((ss = 251719695 & ((ss = 3272356035 & ((ss = ss >>> Cs & 1227133513) | ss >>> 2)) | ss >>> 4)) | ss >>> 8)) | ss >>> 16)) << 22 >> 22
    }, Cs.nextCombination = function(ss) {
      var Cs = ss | ss - 1;
      return Cs + 1 | (~Cs & -~Cs) - 1 >>> ts(ss) + 1
    }
  },
  43399: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      emptyColumnHeight: () => Xs,
      loadHeatmapSchematic: () => As,
      readSchematicBlocks: () => Ss
    });
    var ks = ts(2915),
      os = ts.n(ks),
      Es = ts(2869),
      Ps = ts(40815),
      Os = ts(831),
      zs = ts(11557),
      hs = ts(42761);
    const ps = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      xs = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: ps
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: ps
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...ps, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      Ds = os().Type.forSchema({
        type: "record",
        fields: xs
      }),
      qs = os().Type.forSchema({
        type: "record",
        fields: [...xs, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...ps, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: ps
          }
        }]
      }),
      fs = 2,
      Hs = 6,
      Ts = 16,
      Ms = 4096,
      ws = Os.f.Zx,
      Xs = -2147483648;
    async function As(ss) {
      const Cs = await (0, hs.d)(),
        ts = await Ss(new Uint8Array(await ss.arrayBuffer()), (ss => Cs.get(ss)));
      return {
        surface: ts.surface,
        topDown: ns(ts.columnTops)
      }
    }
    async function Ss(ss, Cs) {
      var ts;
      if (ss.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const ks = new DataView(ss.buffer, ss.byteOffset, ss.byteLength).getUint32(0, !0);
      if (ks > Hs) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const os = (ks >= fs ? qs : Ds).decode(Es.lx.from(ss.subarray(4)), 0).value;
      if (!os) throw new Error("The file isn't a schematic.");
      if (0 === os.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const Os = null !== (ts = os.pasteOffset) && void 0 !== ts ? ts : {
          x: 0,
          y: 0,
          z: 0
        },
        zs = [Os.x, Os.y, Os.z].map((ss => Math.floor(ss / ws))),
        hs = os.chunkData.map((ss => ({
          x: ss.x + zs[0],
          y: ss.y + zs[1],
          z: ss.z + zs[2],
          rle: ss.rle
        }))),
        ps = new Map;
      for (const [Es, Ds] of hs.entries()) {
        const ss = new Uint16Array(ws ** 3);
        Ps.decode(Ds.rle, ss), ps.set(`${Ds.x},${Ds.y},${Ds.z}`, ss), Es % Ts === Ts - 1 && await vs()
      }
      const xs = (ss, Cs, ts) => ss * ws * ws + Cs * ws + ts,
        Ms = (ss, Cs, ts) => {
          var ks, os;
          const Es = Math.floor(ss / ws),
            Ps = Math.floor(Cs / ws),
            Os = Math.floor(ts / ws);
          return null !== (ks = null === (os = ps.get(`${Es},${Ps},${Os}`)) || void 0 === os ? void 0 : os[xs(ss - Es * ws, Cs - Ps * ws, ts - Os * ws)]) && void 0 !== ks ? ks : 0
        },
        As = new Map,
        Ss = [],
        ns = [];
      for (const [Es, Ps] of hs.entries()) {
        const ss = ps.get(`${Ps.x},${Ps.y},${Ps.z}`),
          ts = [Ps.x * ws, Ps.y * ws, Ps.z * ws],
          ks = (Cs, ks, os) => Cs < 0 || ks < 0 || os < 0 || Cs >= ws || ks >= ws || os >= ws ? Ms(ts[0] + Cs, ts[1] + ks, ts[2] + os) : ss[xs(Cs, ks, os)],
          os = `${Ps.x},${Ps.z}`;
        let Os = As.get(os);
        void 0 === Os && (Os = {
          chunkX: Ps.x,
          chunkZ: Ps.z,
          heights: new Int32Array(ws * ws).fill(Xs),
          colours: new Uint8Array(ws * ws * 3)
        }, As.set(os, Os));
        for (let Es = 0; Es < ws; Es++)
          for (let os = 0; os < ws; os++)
            for (let Ps = 0; Ps < ws; Ps++) {
              const zs = ss[xs(Es, os, Ps)];
              if (0 === zs) continue;
              const hs = ts[0] + Es,
                ps = ts[1] + os,
                Ds = ts[2] + Ps,
                qs = Cs(zs);
              if (null === qs) continue;
              const fs = Ps * ws + Es;
              ps > Os.heights[fs] && (Os.heights[fs] = ps, Os.colours.set(qs, 3 * fs));
              !us(zs) && (us(ks(Es + 1, os, Ps)) || us(ks(Es - 1, os, Ps)) || us(ks(Es, os + 1, Ps)) || us(ks(Es, os - 1, Ps)) || us(ks(Es, os, Ps + 1)) || us(ks(Es, os, Ps - 1))) && (Ss.push(hs, ps, Ds), ns.push(qs[0], qs[1], qs[2]))
            }
        Es % Ts === Ts - 1 && await vs()
      }
      if (0 === Ss.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: os.name,
        surface: {
          positions: Int32Array.from(Ss),
          colours: Uint8Array.from(ns),
          count: Ss.length / 3
        },
        columnTops: [...As.values()]
      }
    }

    function us(ss) {
      if (0 === ss) return !0;
      const Cs = zs.g[ss];
      return void 0 === Cs || Cs.Jq || Cs.transTex || !1 === Cs.solid
    }

    function ns(ss) {
      let Cs = 1 / 0,
        ts = -1 / 0,
        ks = 1 / 0,
        os = -1 / 0;
      for (const {
          chunkX: fs,
          chunkZ: Hs,
          heights: Ts
        }
        of ss) Ts.forEach(((ss, Es) => {
        if (ss === Xs) return;
        const Ps = fs * ws + Es % ws,
          Os = Hs * ws + Math.floor(Es / ws);
        Cs = Math.min(Cs, Ps), ts = Math.max(ts, Ps), ks = Math.min(ks, Os), os = Math.max(os, Os)
      }));
      const Es = ts - Cs + 1,
        Ps = os - ks + 1,
        Os = Math.max(1, Math.ceil(Es / Ms), Math.ceil(Ps / Ms)),
        zs = Math.ceil(Es / Os),
        hs = Math.ceil(Ps / Os),
        ps = document.createElement("canvas");
      ps.width = zs, ps.height = hs;
      const xs = ps.getContext("2d");
      if (!xs) throw new Error("Couldn't draw the schematic from above.");
      const Ds = xs.createImageData(zs, hs),
        qs = new Int32Array(zs * hs).fill(Xs);
      for (const {
          chunkX: fs,
          chunkZ: Hs,
          heights: Ts,
          colours: Ms
        }
        of ss) Ts.forEach(((ss, Cs) => {
        const os = fs * ws + Cs % ws,
          Es = Hs * ws + Math.floor(Cs / ws),
          Ps = Math.floor((Es - ks) / Os) * zs + Math.floor((ts - os) / Os);
        ss === Xs || ss <= qs[Ps] || (qs[Ps] = ss, Ds.data.set(Ms.subarray(3 * Cs, 3 * Cs + 3), 4 * Ps), Ds.data[4 * Ps + 3] = 255)
      }));
      return xs.putImageData(Ds, 0, 0), {
        maxX: ts,
        minZ: ks,
        width: zs * Os,
        depth: hs * Os,
        canvas: ps
      }
    }

    function vs() {
      return new Promise((ss => {
        setTimeout(ss, 0)
      }))
    }
  },
  42761: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => os
    });
    var ks = ts(42764);
    async function os() {
      const {
        averageColors: ss
      } = await ts.e(259).then((() => ts(36749)));
      return new ks.e(ss)
    }
  },
  42764: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Os,
      f: () => Ps
    });
    var ks = ts(11557);
    const os = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      Es = [150, 150, 150],
      Ps = -2147483648;
    class Os {
      constructor(ss) {
        this.averages = ss, this.byId = new Map
      }
      get(ss) {
        var Cs, ts, Ps, Os, zs;
        const hs = this.byId.get(ss);
        if (void 0 !== hs) return hs;
        const ps = null !== (Cs = null === (ts = ks.g[ss]) || void 0 === ts ? void 0 : ts.name) && void 0 !== Cs ? Cs : "",
          xs = ps.split("|")[0],
          Ds = null !== (Ps = this.averages[ps]) && void 0 !== Ps ? Ps : this.averages[xs],
          qs = null !== (Os = null !== (zs = null === Ds || void 0 === Ds ? void 0 : Ds[0]) && void 0 !== zs ? zs : os[xs]) && void 0 !== Os ? Os : 0 === (null === Ds || void 0 === Ds ? void 0 : Ds.length) ? null : Es;
        return this.byId.set(ss, qs), qs
      }
      getDrawnIds() {
        const ss = new Uint8Array(65536);
        for (let Cs = 1; Cs < 65536; Cs++) void 0 !== ks.g[Cs] && null !== this.get(Cs) && (ss[Cs] = 1);
        return ss
      }
      drawPixel(ss, Cs, ts, ks, os, Es) {
        const Os = function(ss, Cs, ts) {
            const ks = ss - Cs + (ss - ts);
            return Math.max(.65, Math.min(1.2, .97 + .055 * ks))
          }(ks, os === Ps ? ks : os, Es === Ps ? ks : Es),
          zs = this.get(ts);
        ss[Cs] = zs[0] * Os, ss[Cs + 1] = zs[1] * Os, ss[Cs + 2] = zs[2] * Os, ss[Cs + 3] = 255
      }
    }
  },
  11671: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => os,
      e: () => Es
    });
    var ks = ts(11597);
    const os = "Air",
      Es = Object.freeze(new ks.e(os, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);