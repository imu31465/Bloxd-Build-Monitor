export const id = 227;
export const ids = [227];
export const modules = {
  40781: (ss, Ms, qs) => {
    var Ps = qs(40785);

    function as(ss) {
      for (var Ms, qs, as = 0, Ys = ss.length, bs = 0; bs < ss.length;) {
        for (Ms = ss[bs], qs = 0; bs < Ys && ss[bs] === Ms;) ++bs, ++qs;
        as += Ps.log2(qs) / 7 | 0, as += Ps.log2(Ms >>> 0) / 7 | 0, as += 2
      }
      return as
    }
    Ms.size = as, Ms.encode = function(ss, Ms) {
      Ms || (Ms = new Uint8Array(as(ss)));
      for (var qs, Ps, Ys = 0, bs = Ms.length, gs = 0; gs < ss.length;) {
        for (qs = ss[gs], Ps = 0; gs < ss.length && ss[gs] === qs;) ++gs, ++Ps;
        for (; Ys < bs && Ps >= 128;) Ms[Ys++] = 128 + (127 & Ps), Ps >>>= 7;
        if (Ys >= bs) throw new Error("RLE buffer overflow");
        for (Ms[Ys++] = Ps, qs >>>= 0; Ys < bs && qs >= 128;) Ms[Ys++] = 128 + (127 & qs), qs >>>= 7;
        if (Ys >= bs) throw new Error("RLE buffer overflow");
        Ms[Ys++] = qs
      }
      return Ms
    }, Ms.decode = function(ss, Ms) {
      for (var qs, Ps, as, Ys, bs = Ms.length, gs = ss.length, vs = 0, Fs = 0; Fs < gs;) {
        for (qs = 0, Ps = 0; Fs < gs && ss[Fs] >= 128;) qs += (127 & ss[Fs++]) << Ps, Ps += 7;
        if (qs += ss[Fs++] << Ps, Fs >= gs) throw new Error("RLE buffer underrun");
        if (vs + qs > bs) throw new Error("Chunk buffer overflow");
        for (as = 0, Ps = 0; Fs < gs && ss[Fs] >= 128;) as += (127 & ss[Fs++]) << Ps, Ps += 7;
        if (Fs >= gs) throw new Error("RLE buffer underrun");
        for (as += ss[Fs++] << Ps, Ys = 0; Ys < qs; ++Ys) Ms[vs++] = as
      }
      return Ms
    }
  },
  40785: (ss, Ms) => {
    function qs(ss) {
      var Ms = 32;
      return (ss &= -ss) && Ms--, 65535 & ss && (Ms -= 16), 16711935 & ss && (Ms -= 8), 252645135 & ss && (Ms -= 4), 858993459 & ss && (Ms -= 2), 1431655765 & ss && (Ms -= 1), Ms
    }
    Ms.INT_BITS = 32, Ms.INT_MAX = 2147483647, Ms.INT_MIN = -1 << 31, Ms.sign = function(ss) {
      return (ss > 0) - (ss < 0)
    }, Ms.abs = function(ss) {
      var Ms = ss >> 31;
      return (ss ^ Ms) - Ms
    }, Ms.min = function(ss, Ms) {
      return Ms ^ (ss ^ Ms) & -(ss < Ms)
    }, Ms.max = function(ss, Ms) {
      return ss ^ (ss ^ Ms) & -(ss < Ms)
    }, Ms.isPow2 = function(ss) {
      return !(ss & ss - 1) && !!ss
    }, Ms.log2 = function(ss) {
      var Ms, qs;
      return Ms = (ss > 65535) << 4, Ms |= qs = ((ss >>>= Ms) > 255) << 3, Ms |= qs = ((ss >>>= qs) > 15) << 2, (Ms |= qs = ((ss >>>= qs) > 3) << 1) | (ss >>>= qs) >> 1
    }, Ms.log10 = function(ss) {
      return ss >= 1e9 ? 9 : ss >= 1e8 ? 8 : ss >= 1e7 ? 7 : ss >= 1e6 ? 6 : ss >= 1e5 ? 5 : ss >= 1e4 ? 4 : ss >= 1e3 ? 3 : ss >= 100 ? 2 : ss >= 10 ? 1 : 0
    }, Ms.popCount = function(ss) {
      return 16843009 * ((ss = (858993459 & (ss -= ss >>> 1 & 1431655765)) + (ss >>> 2 & 858993459)) + (ss >>> 4) & 252645135) >>> 24
    }, Ms.countTrailingZeros = qs, Ms.nextPow2 = function(ss) {
      return ss += 0 === ss, --ss, ss |= ss >>> 1, ss |= ss >>> 2, ss |= ss >>> 4, ss |= ss >>> 8, (ss |= ss >>> 16) + 1
    }, Ms.prevPow2 = function(ss) {
      return ss |= ss >>> 1, ss |= ss >>> 2, ss |= ss >>> 4, ss |= ss >>> 8, (ss |= ss >>> 16) - (ss >>> 1)
    }, Ms.parity = function(ss) {
      return ss ^= ss >>> 16, ss ^= ss >>> 8, ss ^= ss >>> 4, 27030 >>> (ss &= 15) & 1
    };
    var Ps = new Array(256);
    ! function(ss) {
      for (var Ms = 0; Ms < 256; ++Ms) {
        var qs = Ms,
          Ps = Ms,
          as = 7;
        for (qs >>>= 1; qs; qs >>>= 1) Ps <<= 1, Ps |= 1 & qs, --as;
        ss[Ms] = Ps << as & 255
      }
    }(Ps), Ms.reverse = function(ss) {
      return Ps[255 & ss] << 24 | Ps[ss >>> 8 & 255] << 16 | Ps[ss >>> 16 & 255] << 8 | Ps[ss >>> 24 & 255]
    }, Ms.interleave2 = function(ss, Ms) {
      return (ss = 1431655765 & ((ss = 858993459 & ((ss = 252645135 & ((ss = 16711935 & ((ss &= 65535) | ss << 8)) | ss << 4)) | ss << 2)) | ss << 1)) | (Ms = 1431655765 & ((Ms = 858993459 & ((Ms = 252645135 & ((Ms = 16711935 & ((Ms &= 65535) | Ms << 8)) | Ms << 4)) | Ms << 2)) | Ms << 1)) << 1
    }, Ms.deinterleave2 = function(ss, Ms) {
      return (ss = 65535 & ((ss = 16711935 & ((ss = 252645135 & ((ss = 858993459 & ((ss = ss >>> Ms & 1431655765) | ss >>> 1)) | ss >>> 2)) | ss >>> 4)) | ss >>> 16)) << 16 >> 16
    }, Ms.interleave3 = function(ss, Ms, qs) {
      return ss = 1227133513 & ((ss = 3272356035 & ((ss = 251719695 & ((ss = 4278190335 & ((ss &= 1023) | ss << 16)) | ss << 8)) | ss << 4)) | ss << 2), (ss |= (Ms = 1227133513 & ((Ms = 3272356035 & ((Ms = 251719695 & ((Ms = 4278190335 & ((Ms &= 1023) | Ms << 16)) | Ms << 8)) | Ms << 4)) | Ms << 2)) << 1) | (qs = 1227133513 & ((qs = 3272356035 & ((qs = 251719695 & ((qs = 4278190335 & ((qs &= 1023) | qs << 16)) | qs << 8)) | qs << 4)) | qs << 2)) << 2
    }, Ms.deinterleave3 = function(ss, Ms) {
      return (ss = 1023 & ((ss = 4278190335 & ((ss = 251719695 & ((ss = 3272356035 & ((ss = ss >>> Ms & 1227133513) | ss >>> 2)) | ss >>> 4)) | ss >>> 8)) | ss >>> 16)) << 22 >> 22
    }, Ms.nextCombination = function(ss) {
      var Ms = ss | ss - 1;
      return Ms + 1 | (~Ms & -~Ms) - 1 >>> qs(ss) + 1
    }
  },
  43341: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      emptyColumnHeight: () => Gs,
      loadHeatmapSchematic: () => Zs,
      readSchematicBlocks: () => Us
    });
    var Ps = qs(2880),
      as = qs.n(Ps),
      Ys = qs(2846),
      bs = qs(40781),
      gs = qs(902),
      vs = qs(11282),
      Fs = qs(42677);
    const zs = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      Xs = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: zs
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: zs
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...zs, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      ds = as().Type.forSchema({
        type: "record",
        fields: Xs
      }),
      os = as().Type.forSchema({
        type: "record",
        fields: [...Xs, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...zs, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: zs
          }
        }]
      }),
      Bs = 2,
      Os = 6,
      is = 16,
      Ds = 4096,
      ts = gs.f.bX,
      Gs = -2147483648;
    async function Zs(ss) {
      const Ms = await (0, Fs.b)(),
        qs = await Us(new Uint8Array(await ss.arrayBuffer()), (ss => Ms.get(ss)));
      return {
        surface: qs.surface,
        topDown: Ws(qs.columnTops)
      }
    }
    async function Us(ss, Ms) {
      var qs;
      if (ss.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const Ps = new DataView(ss.buffer, ss.byteOffset, ss.byteLength).getUint32(0, !0);
      if (Ps > Os) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const as = (Ps >= Bs ? os : ds).decode(Ys.hz.from(ss.subarray(4)), 0).value;
      if (!as) throw new Error("The file isn't a schematic.");
      if (0 === as.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const gs = null !== (qs = as.pasteOffset) && void 0 !== qs ? qs : {
          x: 0,
          y: 0,
          z: 0
        },
        vs = [gs.x, gs.y, gs.z].map((ss => Math.floor(ss / ts))),
        Fs = as.chunkData.map((ss => ({
          x: ss.x + vs[0],
          y: ss.y + vs[1],
          z: ss.z + vs[2],
          rle: ss.rle
        }))),
        zs = new Map;
      for (const [Ys, ds] of Fs.entries()) {
        const ss = new Uint16Array(ts ** 3);
        bs.decode(ds.rle, ss), zs.set(`${ds.x},${ds.y},${ds.z}`, ss), Ys % is === is - 1 && await Es()
      }
      const Xs = (ss, Ms, qs) => ss * ts * ts + Ms * ts + qs,
        Ds = (ss, Ms, qs) => {
          var Ps, as;
          const Ys = Math.floor(ss / ts),
            bs = Math.floor(Ms / ts),
            gs = Math.floor(qs / ts);
          return null !== (Ps = null === (as = zs.get(`${Ys},${bs},${gs}`)) || void 0 === as ? void 0 : as[Xs(ss - Ys * ts, Ms - bs * ts, qs - gs * ts)]) && void 0 !== Ps ? Ps : 0
        },
        Zs = new Map,
        Us = [],
        Ws = [];
      for (const [Ys, bs] of Fs.entries()) {
        const ss = zs.get(`${bs.x},${bs.y},${bs.z}`),
          qs = [bs.x * ts, bs.y * ts, bs.z * ts],
          Ps = (Ms, Ps, as) => Ms < 0 || Ps < 0 || as < 0 || Ms >= ts || Ps >= ts || as >= ts ? Ds(qs[0] + Ms, qs[1] + Ps, qs[2] + as) : ss[Xs(Ms, Ps, as)],
          as = `${bs.x},${bs.z}`;
        let gs = Zs.get(as);
        void 0 === gs && (gs = {
          chunkX: bs.x,
          chunkZ: bs.z,
          heights: new Int32Array(ts * ts).fill(Gs),
          colours: new Uint8Array(ts * ts * 3)
        }, Zs.set(as, gs));
        for (let Ys = 0; Ys < ts; Ys++)
          for (let as = 0; as < ts; as++)
            for (let bs = 0; bs < ts; bs++) {
              const vs = ss[Xs(Ys, as, bs)];
              if (0 === vs) continue;
              const Fs = qs[0] + Ys,
                zs = qs[1] + as,
                ds = qs[2] + bs,
                os = Ms(vs);
              if (null === os) continue;
              const Bs = bs * ts + Ys;
              zs > gs.heights[Bs] && (gs.heights[Bs] = zs, gs.colours.set(os, 3 * Bs));
              !Qs(vs) && (Qs(Ps(Ys + 1, as, bs)) || Qs(Ps(Ys - 1, as, bs)) || Qs(Ps(Ys, as + 1, bs)) || Qs(Ps(Ys, as - 1, bs)) || Qs(Ps(Ys, as, bs + 1)) || Qs(Ps(Ys, as, bs - 1))) && (Us.push(Fs, zs, ds), Ws.push(os[0], os[1], os[2]))
            }
        Ys % is === is - 1 && await Es()
      }
      if (0 === Us.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: as.name,
        surface: {
          positions: Int32Array.from(Us),
          colours: Uint8Array.from(Ws),
          count: Us.length / 3
        },
        columnTops: [...Zs.values()]
      }
    }

    function Qs(ss) {
      if (0 === ss) return !0;
      const Ms = vs.i[ss];
      return void 0 === Ms || Ms.Eo || Ms.transTex || !1 === Ms.solid
    }

    function Ws(ss) {
      let Ms = 1 / 0,
        qs = -1 / 0,
        Ps = 1 / 0,
        as = -1 / 0;
      for (const {
          chunkX: Bs,
          chunkZ: Os,
          heights: is
        }
        of ss) is.forEach(((ss, Ys) => {
        if (ss === Gs) return;
        const bs = Bs * ts + Ys % ts,
          gs = Os * ts + Math.floor(Ys / ts);
        Ms = Math.min(Ms, bs), qs = Math.max(qs, bs), Ps = Math.min(Ps, gs), as = Math.max(as, gs)
      }));
      const Ys = qs - Ms + 1,
        bs = as - Ps + 1,
        gs = Math.max(1, Math.ceil(Ys / Ds), Math.ceil(bs / Ds)),
        vs = Math.ceil(Ys / gs),
        Fs = Math.ceil(bs / gs),
        zs = document.createElement("canvas");
      zs.width = vs, zs.height = Fs;
      const Xs = zs.getContext("2d");
      if (!Xs) throw new Error("Couldn't draw the schematic from above.");
      const ds = Xs.createImageData(vs, Fs),
        os = new Int32Array(vs * Fs).fill(Gs);
      for (const {
          chunkX: Bs,
          chunkZ: Os,
          heights: is,
          colours: Ds
        }
        of ss) is.forEach(((ss, Ms) => {
        const as = Bs * ts + Ms % ts,
          Ys = Os * ts + Math.floor(Ms / ts),
          bs = Math.floor((Ys - Ps) / gs) * vs + Math.floor((qs - as) / gs);
        ss === Gs || ss <= os[bs] || (os[bs] = ss, ds.data.set(Ds.subarray(3 * Ms, 3 * Ms + 3), 4 * bs), ds.data[4 * bs + 3] = 255)
      }));
      return Xs.putImageData(ds, 0, 0), {
        maxX: qs,
        minZ: Ps,
        width: vs * gs,
        depth: Fs * gs,
        canvas: zs
      }
    }

    function Es() {
      return new Promise((ss => {
        setTimeout(ss, 0)
      }))
    }
  },
  42677: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => as
    });
    var Ps = qs(42681);
    async function as() {
      const {
        averageColors: ss
      } = await qs.e(259).then((() => qs(36648)));
      return new Ps.d(ss)
    }
  },
  42681: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => gs,
      e: () => bs
    });
    var Ps = qs(11282);
    const as = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      Ys = [150, 150, 150],
      bs = -2147483648;
    class gs {
      constructor(ss) {
        this.averages = ss, this.byId = new Map
      }
      get(ss) {
        var Ms, qs, bs, gs, vs;
        const Fs = this.byId.get(ss);
        if (void 0 !== Fs) return Fs;
        const zs = null !== (Ms = null === (qs = Ps.i[ss]) || void 0 === qs ? void 0 : qs.name) && void 0 !== Ms ? Ms : "",
          Xs = zs.split("|")[0],
          ds = null !== (bs = this.averages[zs]) && void 0 !== bs ? bs : this.averages[Xs],
          os = null !== (gs = null !== (vs = null === ds || void 0 === ds ? void 0 : ds[0]) && void 0 !== vs ? vs : as[Xs]) && void 0 !== gs ? gs : 0 === (null === ds || void 0 === ds ? void 0 : ds.length) ? null : Ys;
        return this.byId.set(ss, os), os
      }
      getDrawnIds() {
        const ss = new Uint8Array(65536);
        for (let Ms = 1; Ms < 65536; Ms++) void 0 !== Ps.i[Ms] && null !== this.get(Ms) && (ss[Ms] = 1);
        return ss
      }
      drawPixel(ss, Ms, qs, Ps, as, Ys) {
        const gs = function(ss, Ms, qs) {
            const Ps = ss - Ms + (ss - qs);
            return Math.max(.65, Math.min(1.2, .97 + .055 * Ps))
          }(Ps, as === bs ? Ps : as, Ys === bs ? Ps : Ys),
          vs = this.get(qs);
        ss[Ms] = vs[0] * gs, ss[Ms + 1] = vs[1] * gs, ss[Ms + 2] = vs[2] * gs, ss[Ms + 3] = 255
      }
    }
  },
  11390: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as,
      g: () => Ys
    });
    var Ps = qs(11331);
    const as = "Air",
      Ys = Object.freeze(new Ps.d(as, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);