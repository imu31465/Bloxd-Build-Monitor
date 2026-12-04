export const id = 227;
export const ids = [227];
export const modules = {
  40965: (ss, ds, xs) => {
    var fs = xs(40967);

    function Bs(ss) {
      for (var ds, xs, Bs = 0, Gs = ss.length, Ys = 0; Ys < ss.length;) {
        for (ds = ss[Ys], xs = 0; Ys < Gs && ss[Ys] === ds;) ++Ys, ++xs;
        Bs += fs.log2(xs) / 7 | 0, Bs += fs.log2(ds >>> 0) / 7 | 0, Bs += 2
      }
      return Bs
    }
    ds.size = Bs, ds.encode = function(ss, ds) {
      ds || (ds = new Uint8Array(Bs(ss)));
      for (var xs, fs, Gs = 0, Ys = ds.length, Xs = 0; Xs < ss.length;) {
        for (xs = ss[Xs], fs = 0; Xs < ss.length && ss[Xs] === xs;) ++Xs, ++fs;
        for (; Gs < Ys && fs >= 128;) ds[Gs++] = 128 + (127 & fs), fs >>>= 7;
        if (Gs >= Ys) throw new Error("RLE buffer overflow");
        for (ds[Gs++] = fs, xs >>>= 0; Gs < Ys && xs >= 128;) ds[Gs++] = 128 + (127 & xs), xs >>>= 7;
        if (Gs >= Ys) throw new Error("RLE buffer overflow");
        ds[Gs++] = xs
      }
      return ds
    }, ds.decode = function(ss, ds) {
      for (var xs, fs, Bs, Gs, Ys = ds.length, Xs = ss.length, rs = 0, Es = 0; Es < Xs;) {
        for (xs = 0, fs = 0; Es < Xs && ss[Es] >= 128;) xs += (127 & ss[Es++]) << fs, fs += 7;
        if (xs += ss[Es++] << fs, Es >= Xs) throw new Error("RLE buffer underrun");
        if (rs + xs > Ys) throw new Error("Chunk buffer overflow");
        for (Bs = 0, fs = 0; Es < Xs && ss[Es] >= 128;) Bs += (127 & ss[Es++]) << fs, fs += 7;
        if (Es >= Xs) throw new Error("RLE buffer underrun");
        for (Bs += ss[Es++] << fs, Gs = 0; Gs < xs; ++Gs) ds[rs++] = Bs
      }
      return ds
    }
  },
  40967: (ss, ds) => {
    function xs(ss) {
      var ds = 32;
      return (ss &= -ss) && ds--, 65535 & ss && (ds -= 16), 16711935 & ss && (ds -= 8), 252645135 & ss && (ds -= 4), 858993459 & ss && (ds -= 2), 1431655765 & ss && (ds -= 1), ds
    }
    ds.INT_BITS = 32, ds.INT_MAX = 2147483647, ds.INT_MIN = -1 << 31, ds.sign = function(ss) {
      return (ss > 0) - (ss < 0)
    }, ds.abs = function(ss) {
      var ds = ss >> 31;
      return (ss ^ ds) - ds
    }, ds.min = function(ss, ds) {
      return ds ^ (ss ^ ds) & -(ss < ds)
    }, ds.max = function(ss, ds) {
      return ss ^ (ss ^ ds) & -(ss < ds)
    }, ds.isPow2 = function(ss) {
      return !(ss & ss - 1) && !!ss
    }, ds.log2 = function(ss) {
      var ds, xs;
      return ds = (ss > 65535) << 4, ds |= xs = ((ss >>>= ds) > 255) << 3, ds |= xs = ((ss >>>= xs) > 15) << 2, (ds |= xs = ((ss >>>= xs) > 3) << 1) | (ss >>>= xs) >> 1
    }, ds.log10 = function(ss) {
      return ss >= 1e9 ? 9 : ss >= 1e8 ? 8 : ss >= 1e7 ? 7 : ss >= 1e6 ? 6 : ss >= 1e5 ? 5 : ss >= 1e4 ? 4 : ss >= 1e3 ? 3 : ss >= 100 ? 2 : ss >= 10 ? 1 : 0
    }, ds.popCount = function(ss) {
      return 16843009 * ((ss = (858993459 & (ss -= ss >>> 1 & 1431655765)) + (ss >>> 2 & 858993459)) + (ss >>> 4) & 252645135) >>> 24
    }, ds.countTrailingZeros = xs, ds.nextPow2 = function(ss) {
      return ss += 0 === ss, --ss, ss |= ss >>> 1, ss |= ss >>> 2, ss |= ss >>> 4, ss |= ss >>> 8, (ss |= ss >>> 16) + 1
    }, ds.prevPow2 = function(ss) {
      return ss |= ss >>> 1, ss |= ss >>> 2, ss |= ss >>> 4, ss |= ss >>> 8, (ss |= ss >>> 16) - (ss >>> 1)
    }, ds.parity = function(ss) {
      return ss ^= ss >>> 16, ss ^= ss >>> 8, ss ^= ss >>> 4, 27030 >>> (ss &= 15) & 1
    };
    var fs = new Array(256);
    ! function(ss) {
      for (var ds = 0; ds < 256; ++ds) {
        var xs = ds,
          fs = ds,
          Bs = 7;
        for (xs >>>= 1; xs; xs >>>= 1) fs <<= 1, fs |= 1 & xs, --Bs;
        ss[ds] = fs << Bs & 255
      }
    }(fs), ds.reverse = function(ss) {
      return fs[255 & ss] << 24 | fs[ss >>> 8 & 255] << 16 | fs[ss >>> 16 & 255] << 8 | fs[ss >>> 24 & 255]
    }, ds.interleave2 = function(ss, ds) {
      return (ss = 1431655765 & ((ss = 858993459 & ((ss = 252645135 & ((ss = 16711935 & ((ss &= 65535) | ss << 8)) | ss << 4)) | ss << 2)) | ss << 1)) | (ds = 1431655765 & ((ds = 858993459 & ((ds = 252645135 & ((ds = 16711935 & ((ds &= 65535) | ds << 8)) | ds << 4)) | ds << 2)) | ds << 1)) << 1
    }, ds.deinterleave2 = function(ss, ds) {
      return (ss = 65535 & ((ss = 16711935 & ((ss = 252645135 & ((ss = 858993459 & ((ss = ss >>> ds & 1431655765) | ss >>> 1)) | ss >>> 2)) | ss >>> 4)) | ss >>> 16)) << 16 >> 16
    }, ds.interleave3 = function(ss, ds, xs) {
      return ss = 1227133513 & ((ss = 3272356035 & ((ss = 251719695 & ((ss = 4278190335 & ((ss &= 1023) | ss << 16)) | ss << 8)) | ss << 4)) | ss << 2), (ss |= (ds = 1227133513 & ((ds = 3272356035 & ((ds = 251719695 & ((ds = 4278190335 & ((ds &= 1023) | ds << 16)) | ds << 8)) | ds << 4)) | ds << 2)) << 1) | (xs = 1227133513 & ((xs = 3272356035 & ((xs = 251719695 & ((xs = 4278190335 & ((xs &= 1023) | xs << 16)) | xs << 8)) | xs << 4)) | xs << 2)) << 2
    }, ds.deinterleave3 = function(ss, ds) {
      return (ss = 1023 & ((ss = 4278190335 & ((ss = 251719695 & ((ss = 3272356035 & ((ss = ss >>> ds & 1227133513) | ss >>> 2)) | ss >>> 4)) | ss >>> 8)) | ss >>> 16)) << 22 >> 22
    }, ds.nextCombination = function(ss) {
      var ds = ss | ss - 1;
      return ds + 1 | (~ds & -~ds) - 1 >>> xs(ss) + 1
    }
  },
  43536: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      emptyColumnHeight: () => ps,
      loadHeatmapSchematic: () => us,
      readSchematicBlocks: () => gs
    });
    var fs = xs(2918),
      Bs = xs.n(fs),
      Gs = xs(2873),
      Ys = xs(40965),
      Xs = xs(856),
      rs = xs(11351),
      Es = xs(42898);
    const qs = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      Ns = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: qs
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: qs
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...qs, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      Ks = Bs().Type.forSchema({
        type: "record",
        fields: Ns
      }),
      ws = Bs().Type.forSchema({
        type: "record",
        fields: [...Ns, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...qs, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: qs
          }
        }]
      }),
      Ls = 2,
      Vs = 6,
      Fs = 16,
      is = 4096,
      Os = Xs.e.SE,
      ps = -2147483648;
    async function us(ss) {
      const ds = await (0, Es.b)(),
        xs = await gs(new Uint8Array(await ss.arrayBuffer()), (ss => ds.get(ss)));
      return {
        surface: xs.surface,
        topDown: Rs(xs.columnTops)
      }
    }
    async function gs(ss, ds) {
      var xs;
      if (ss.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const fs = new DataView(ss.buffer, ss.byteOffset, ss.byteLength).getUint32(0, !0);
      if (fs > Vs) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const Bs = (fs >= Ls ? ws : Ks).decode(Gs.qE.from(ss.subarray(4)), 0).value;
      if (!Bs) throw new Error("The file isn't a schematic.");
      if (0 === Bs.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const Xs = null !== (xs = Bs.pasteOffset) && void 0 !== xs ? xs : {
          x: 0,
          y: 0,
          z: 0
        },
        rs = [Xs.x, Xs.y, Xs.z].map((ss => Math.floor(ss / Os))),
        Es = Bs.chunkData.map((ss => ({
          x: ss.x + rs[0],
          y: ss.y + rs[1],
          z: ss.z + rs[2],
          rle: ss.rle
        }))),
        qs = new Map;
      for (const [Gs, Ks] of Es.entries()) {
        const ss = new Uint16Array(Os ** 3);
        Ys.decode(Ks.rle, ss), qs.set(`${Ks.x},${Ks.y},${Ks.z}`, ss), Gs % Fs === Fs - 1 && await Ss()
      }
      const Ns = (ss, ds, xs) => ss * Os * Os + ds * Os + xs,
        is = (ss, ds, xs) => {
          var fs, Bs;
          const Gs = Math.floor(ss / Os),
            Ys = Math.floor(ds / Os),
            Xs = Math.floor(xs / Os);
          return null !== (fs = null === (Bs = qs.get(`${Gs},${Ys},${Xs}`)) || void 0 === Bs ? void 0 : Bs[Ns(ss - Gs * Os, ds - Ys * Os, xs - Xs * Os)]) && void 0 !== fs ? fs : 0
        },
        us = new Map,
        gs = [],
        Rs = [];
      for (const [Gs, Ys] of Es.entries()) {
        const ss = qs.get(`${Ys.x},${Ys.y},${Ys.z}`),
          xs = [Ys.x * Os, Ys.y * Os, Ys.z * Os],
          fs = (ds, fs, Bs) => ds < 0 || fs < 0 || Bs < 0 || ds >= Os || fs >= Os || Bs >= Os ? is(xs[0] + ds, xs[1] + fs, xs[2] + Bs) : ss[Ns(ds, fs, Bs)],
          Bs = `${Ys.x},${Ys.z}`;
        let Xs = us.get(Bs);
        void 0 === Xs && (Xs = {
          chunkX: Ys.x,
          chunkZ: Ys.z,
          heights: new Int32Array(Os * Os).fill(ps),
          colours: new Uint8Array(Os * Os * 3)
        }, us.set(Bs, Xs));
        for (let Gs = 0; Gs < Os; Gs++)
          for (let Bs = 0; Bs < Os; Bs++)
            for (let Ys = 0; Ys < Os; Ys++) {
              const rs = ss[Ns(Gs, Bs, Ys)];
              if (0 === rs) continue;
              const Es = xs[0] + Gs,
                qs = xs[1] + Bs,
                Ks = xs[2] + Ys,
                ws = ds(rs);
              if (null === ws) continue;
              const Ls = Ys * Os + Gs;
              qs > Xs.heights[Ls] && (Xs.heights[Ls] = qs, Xs.colours.set(ws, 3 * Ls));
              !es(rs) && (es(fs(Gs + 1, Bs, Ys)) || es(fs(Gs - 1, Bs, Ys)) || es(fs(Gs, Bs + 1, Ys)) || es(fs(Gs, Bs - 1, Ys)) || es(fs(Gs, Bs, Ys + 1)) || es(fs(Gs, Bs, Ys - 1))) && (gs.push(Es, qs, Ks), Rs.push(ws[0], ws[1], ws[2]))
            }
        Gs % Fs === Fs - 1 && await Ss()
      }
      if (0 === gs.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: Bs.name,
        surface: {
          positions: Int32Array.from(gs),
          colours: Uint8Array.from(Rs),
          count: gs.length / 3
        },
        columnTops: [...us.values()]
      }
    }

    function es(ss) {
      if (0 === ss) return !0;
      const ds = rs.f[ss];
      return void 0 === ds || ds.UN || ds.transTex || !1 === ds.solid
    }

    function Rs(ss) {
      let ds = 1 / 0,
        xs = -1 / 0,
        fs = 1 / 0,
        Bs = -1 / 0;
      for (const {
          chunkX: Ls,
          chunkZ: Vs,
          heights: Fs
        }
        of ss) Fs.forEach(((ss, Gs) => {
        if (ss === ps) return;
        const Ys = Ls * Os + Gs % Os,
          Xs = Vs * Os + Math.floor(Gs / Os);
        ds = Math.min(ds, Ys), xs = Math.max(xs, Ys), fs = Math.min(fs, Xs), Bs = Math.max(Bs, Xs)
      }));
      const Gs = xs - ds + 1,
        Ys = Bs - fs + 1,
        Xs = Math.max(1, Math.ceil(Gs / is), Math.ceil(Ys / is)),
        rs = Math.ceil(Gs / Xs),
        Es = Math.ceil(Ys / Xs),
        qs = document.createElement("canvas");
      qs.width = rs, qs.height = Es;
      const Ns = qs.getContext("2d");
      if (!Ns) throw new Error("Couldn't draw the schematic from above.");
      const Ks = Ns.createImageData(rs, Es),
        ws = new Int32Array(rs * Es).fill(ps);
      for (const {
          chunkX: Ls,
          chunkZ: Vs,
          heights: Fs,
          colours: is
        }
        of ss) Fs.forEach(((ss, ds) => {
        const Bs = Ls * Os + ds % Os,
          Gs = Vs * Os + Math.floor(ds / Os),
          Ys = Math.floor((Gs - fs) / Xs) * rs + Math.floor((xs - Bs) / Xs);
        ss === ps || ss <= ws[Ys] || (ws[Ys] = ss, Ks.data.set(is.subarray(3 * ds, 3 * ds + 3), 4 * Ys), Ks.data[4 * Ys + 3] = 255)
      }));
      return Ns.putImageData(Ks, 0, 0), {
        maxX: xs,
        minZ: fs,
        width: rs * Xs,
        depth: Es * Xs,
        canvas: qs
      }
    }

    function Ss() {
      return new Promise((ss => {
        setTimeout(ss, 0)
      }))
    }
  },
  42898: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Bs
    });
    var fs = xs(42904);
    async function Bs() {
      const {
        averageColors: ss
      } = await xs.e(259).then((() => xs(36915)));
      return new fs.d(ss)
    }
  },
  42904: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Xs,
      h: () => Ys
    });
    var fs = xs(11351);
    const Bs = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      Gs = [150, 150, 150],
      Ys = -2147483648;
    class Xs {
      constructor(ss) {
        this.averages = ss, this.byId = new Map
      }
      get(ss) {
        var ds, xs, Ys, Xs, rs;
        const Es = this.byId.get(ss);
        if (void 0 !== Es) return Es;
        const qs = null !== (ds = null === (xs = fs.f[ss]) || void 0 === xs ? void 0 : xs.name) && void 0 !== ds ? ds : "",
          Ns = qs.split("|")[0],
          Ks = null !== (Ys = this.averages[qs]) && void 0 !== Ys ? Ys : this.averages[Ns],
          ws = null !== (Xs = null !== (rs = null === Ks || void 0 === Ks ? void 0 : Ks[0]) && void 0 !== rs ? rs : Bs[Ns]) && void 0 !== Xs ? Xs : 0 === (null === Ks || void 0 === Ks ? void 0 : Ks.length) ? null : Gs;
        return this.byId.set(ss, ws), ws
      }
      getDrawnIds() {
        const ss = new Uint8Array(65536);
        for (let ds = 1; ds < 65536; ds++) void 0 !== fs.f[ds] && null !== this.get(ds) && (ss[ds] = 1);
        return ss
      }
      drawPixel(ss, ds, xs, fs, Bs, Gs) {
        const Xs = function(ss, ds, xs) {
            const fs = ss - ds + (ss - xs);
            return Math.max(.65, Math.min(1.2, .97 + .055 * fs))
          }(fs, Bs === Ys ? fs : Bs, Gs === Ys ? fs : Gs),
          rs = this.get(xs);
        ss[ds] = rs[0] * Xs, ss[ds + 1] = rs[1] * Xs, ss[ds + 2] = rs[2] * Xs, ss[ds + 3] = 255
      }
    }
  },
  11457: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Bs,
      e: () => Gs
    });
    var fs = xs(11392);
    const Bs = "Air",
      Gs = Object.freeze(new fs.f(Bs, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);