export const id = 235;
export const ids = [235];
export const modules = {
  41126: (ff, tf, If) => {
    var bf = If(41129);

    function ef(ff) {
      for (var tf, If, ef = 0, Lf = ff.length, nf = 0; nf < ff.length;) {
        for (tf = ff[nf], If = 0; nf < Lf && ff[nf] === tf;) ++nf, ++If;
        ef += bf.log2(If) / 7 | 0, ef += bf.log2(tf >>> 0) / 7 | 0, ef += 2
      }
      return ef
    }
    tf.size = ef, tf.encode = function(ff, tf) {
      tf || (tf = new Uint8Array(ef(ff)));
      for (var If, bf, Lf = 0, nf = tf.length, Ef = 0; Ef < ff.length;) {
        for (If = ff[Ef], bf = 0; Ef < ff.length && ff[Ef] === If;) ++Ef, ++bf;
        for (; Lf < nf && bf >= 128;) tf[Lf++] = 128 + (127 & bf), bf >>>= 7;
        if (Lf >= nf) throw new Error("RLE buffer overflow");
        for (tf[Lf++] = bf, If >>>= 0; Lf < nf && If >= 128;) tf[Lf++] = 128 + (127 & If), If >>>= 7;
        if (Lf >= nf) throw new Error("RLE buffer overflow");
        tf[Lf++] = If
      }
      return tf
    }, tf.decode = function(ff, tf) {
      for (var If, bf, ef, Lf, nf = tf.length, Ef = ff.length, af = 0, df = 0; df < Ef;) {
        for (If = 0, bf = 0; df < Ef && ff[df] >= 128;) If += (127 & ff[df++]) << bf, bf += 7;
        if (If += ff[df++] << bf, df >= Ef) throw new Error("RLE buffer underrun");
        if (af + If > nf) throw new Error("Chunk buffer overflow");
        for (ef = 0, bf = 0; df < Ef && ff[df] >= 128;) ef += (127 & ff[df++]) << bf, bf += 7;
        if (df >= Ef) throw new Error("RLE buffer underrun");
        for (ef += ff[df++] << bf, Lf = 0; Lf < If; ++Lf) tf[af++] = ef
      }
      return tf
    }
  },
  41129: (ff, tf) => {
    function If(ff) {
      var tf = 32;
      return (ff &= -ff) && tf--, 65535 & ff && (tf -= 16), 16711935 & ff && (tf -= 8), 252645135 & ff && (tf -= 4), 858993459 & ff && (tf -= 2), 1431655765 & ff && (tf -= 1), tf
    }
    tf.INT_BITS = 32, tf.INT_MAX = 2147483647, tf.INT_MIN = -1 << 31, tf.sign = function(ff) {
      return (ff > 0) - (ff < 0)
    }, tf.abs = function(ff) {
      var tf = ff >> 31;
      return (ff ^ tf) - tf
    }, tf.min = function(ff, tf) {
      return tf ^ (ff ^ tf) & -(ff < tf)
    }, tf.max = function(ff, tf) {
      return ff ^ (ff ^ tf) & -(ff < tf)
    }, tf.isPow2 = function(ff) {
      return !(ff & ff - 1) && !!ff
    }, tf.log2 = function(ff) {
      var tf, If;
      return tf = (ff > 65535) << 4, tf |= If = ((ff >>>= tf) > 255) << 3, tf |= If = ((ff >>>= If) > 15) << 2, (tf |= If = ((ff >>>= If) > 3) << 1) | (ff >>>= If) >> 1
    }, tf.log10 = function(ff) {
      return ff >= 1e9 ? 9 : ff >= 1e8 ? 8 : ff >= 1e7 ? 7 : ff >= 1e6 ? 6 : ff >= 1e5 ? 5 : ff >= 1e4 ? 4 : ff >= 1e3 ? 3 : ff >= 100 ? 2 : ff >= 10 ? 1 : 0
    }, tf.popCount = function(ff) {
      return 16843009 * ((ff = (858993459 & (ff -= ff >>> 1 & 1431655765)) + (ff >>> 2 & 858993459)) + (ff >>> 4) & 252645135) >>> 24
    }, tf.countTrailingZeros = If, tf.nextPow2 = function(ff) {
      return ff += 0 === ff, --ff, ff |= ff >>> 1, ff |= ff >>> 2, ff |= ff >>> 4, ff |= ff >>> 8, (ff |= ff >>> 16) + 1
    }, tf.prevPow2 = function(ff) {
      return ff |= ff >>> 1, ff |= ff >>> 2, ff |= ff >>> 4, ff |= ff >>> 8, (ff |= ff >>> 16) - (ff >>> 1)
    }, tf.parity = function(ff) {
      return ff ^= ff >>> 16, ff ^= ff >>> 8, ff ^= ff >>> 4, 27030 >>> (ff &= 15) & 1
    };
    var bf = new Array(256);
    ! function(ff) {
      for (var tf = 0; tf < 256; ++tf) {
        var If = tf,
          bf = tf,
          ef = 7;
        for (If >>>= 1; If; If >>>= 1) bf <<= 1, bf |= 1 & If, --ef;
        ff[tf] = bf << ef & 255
      }
    }(bf), tf.reverse = function(ff) {
      return bf[255 & ff] << 24 | bf[ff >>> 8 & 255] << 16 | bf[ff >>> 16 & 255] << 8 | bf[ff >>> 24 & 255]
    }, tf.interleave2 = function(ff, tf) {
      return (ff = 1431655765 & ((ff = 858993459 & ((ff = 252645135 & ((ff = 16711935 & ((ff &= 65535) | ff << 8)) | ff << 4)) | ff << 2)) | ff << 1)) | (tf = 1431655765 & ((tf = 858993459 & ((tf = 252645135 & ((tf = 16711935 & ((tf &= 65535) | tf << 8)) | tf << 4)) | tf << 2)) | tf << 1)) << 1
    }, tf.deinterleave2 = function(ff, tf) {
      return (ff = 65535 & ((ff = 16711935 & ((ff = 252645135 & ((ff = 858993459 & ((ff = ff >>> tf & 1431655765) | ff >>> 1)) | ff >>> 2)) | ff >>> 4)) | ff >>> 16)) << 16 >> 16
    }, tf.interleave3 = function(ff, tf, If) {
      return ff = 1227133513 & ((ff = 3272356035 & ((ff = 251719695 & ((ff = 4278190335 & ((ff &= 1023) | ff << 16)) | ff << 8)) | ff << 4)) | ff << 2), (ff |= (tf = 1227133513 & ((tf = 3272356035 & ((tf = 251719695 & ((tf = 4278190335 & ((tf &= 1023) | tf << 16)) | tf << 8)) | tf << 4)) | tf << 2)) << 1) | (If = 1227133513 & ((If = 3272356035 & ((If = 251719695 & ((If = 4278190335 & ((If &= 1023) | If << 16)) | If << 8)) | If << 4)) | If << 2)) << 2
    }, tf.deinterleave3 = function(ff, tf) {
      return (ff = 1023 & ((ff = 4278190335 & ((ff = 251719695 & ((ff = 3272356035 & ((ff = ff >>> tf & 1227133513) | ff >>> 2)) | ff >>> 4)) | ff >>> 8)) | ff >>> 16)) << 22 >> 22
    }, tf.nextCombination = function(ff) {
      var tf = ff | ff - 1;
      return tf + 1 | (~tf & -~tf) - 1 >>> If(ff) + 1
    }
  },
  41121: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      emptyColumnHeight: () => Jf,
      loadHeatmapSchematic: () => rf,
      readSchematicBlocks: () => Tf
    });
    var bf = If(3158),
      ef = If.n(bf),
      Lf = If(3121),
      nf = If(41126),
      Ef = If(876),
      af = If(11847),
      df = If(41134);
    const sf = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      Df = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: sf
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: sf
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...sf, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      zf = ef().Type.forSchema({
        type: "record",
        fields: Df
      }),
      uf = ef().Type.forSchema({
        type: "record",
        fields: [...Df, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...sf, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: sf
          }
        }]
      }),
      Xf = 2,
      of = 6,
      Cf = 16,
      wf = 4096,
      Uf = Ef.d.Gs,
      Jf = -2147483648;
    async function rf(ff) {
      const tf = await (0, df.d)(),
        If = await Tf(new Uint8Array(await ff.arrayBuffer()), (ff => tf.get(ff)));
      return {
        surface: If.surface,
        topDown: kf(If.columnTops)
      }
    }
    async function Tf(ff, tf) {
      var If;
      if (ff.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const bf = new DataView(ff.buffer, ff.byteOffset, ff.byteLength).getUint32(0, !0);
      if (bf > of) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const ef = (bf >= Xf ? uf : zf).decode(Lf.ks.from(ff.subarray(4)), 0).value;
      if (!ef) throw new Error("The file isn't a schematic.");
      if (0 === ef.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const Ef = null !== (If = ef.pasteOffset) && void 0 !== If ? If : {
          x: 0,
          y: 0,
          z: 0
        },
        af = [Ef.x, Ef.y, Ef.z].map((ff => Math.floor(ff / Uf))),
        df = ef.chunkData.map((ff => ({
          x: ff.x + af[0],
          y: ff.y + af[1],
          z: ff.z + af[2],
          rle: ff.rle
        }))),
        sf = new Map;
      for (const [Lf, zf] of df.entries()) {
        const ff = new Uint16Array(Uf ** 3);
        nf.decode(zf.rle, ff), sf.set(`${zf.x},${zf.y},${zf.z}`, ff), Lf % Cf === Cf - 1 && await Kf()
      }
      const Df = (ff, tf, If) => ff * Uf * Uf + tf * Uf + If,
        wf = (ff, tf, If) => {
          var bf, ef;
          const Lf = Math.floor(ff / Uf),
            nf = Math.floor(tf / Uf),
            Ef = Math.floor(If / Uf);
          return null !== (bf = null === (ef = sf.get(`${Lf},${nf},${Ef}`)) || void 0 === ef ? void 0 : ef[Df(ff - Lf * Uf, tf - nf * Uf, If - Ef * Uf)]) && void 0 !== bf ? bf : 0
        },
        rf = new Map,
        Tf = [],
        kf = [];
      for (const [Lf, nf] of df.entries()) {
        const ff = sf.get(`${nf.x},${nf.y},${nf.z}`),
          If = [nf.x * Uf, nf.y * Uf, nf.z * Uf],
          bf = (tf, bf, ef) => tf < 0 || bf < 0 || ef < 0 || tf >= Uf || bf >= Uf || ef >= Uf ? wf(If[0] + tf, If[1] + bf, If[2] + ef) : ff[Df(tf, bf, ef)],
          ef = `${nf.x},${nf.z}`;
        let Ef = rf.get(ef);
        void 0 === Ef && (Ef = {
          chunkX: nf.x,
          chunkZ: nf.z,
          heights: new Int32Array(Uf * Uf).fill(Jf),
          colours: new Uint8Array(Uf * Uf * 3)
        }, rf.set(ef, Ef));
        for (let Lf = 0; Lf < Uf; Lf++)
          for (let ef = 0; ef < Uf; ef++)
            for (let nf = 0; nf < Uf; nf++) {
              const af = ff[Df(Lf, ef, nf)];
              if (0 === af) continue;
              const df = If[0] + Lf,
                sf = If[1] + ef,
                zf = If[2] + nf,
                uf = tf(af);
              if (null === uf) continue;
              const Xf = nf * Uf + Lf;
              sf > Ef.heights[Xf] && (Ef.heights[Xf] = sf, Ef.colours.set(uf, 3 * Xf));
              !Of(af) && (Of(bf(Lf + 1, ef, nf)) || Of(bf(Lf - 1, ef, nf)) || Of(bf(Lf, ef + 1, nf)) || Of(bf(Lf, ef - 1, nf)) || Of(bf(Lf, ef, nf + 1)) || Of(bf(Lf, ef, nf - 1))) && (Tf.push(df, sf, zf), kf.push(uf[0], uf[1], uf[2]))
            }
        Lf % Cf === Cf - 1 && await Kf()
      }
      if (0 === Tf.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: ef.name,
        surface: {
          positions: Int32Array.from(Tf),
          colours: Uint8Array.from(kf),
          count: Tf.length / 3
        },
        columnTops: [...rf.values()]
      }
    }

    function Of(ff) {
      if (0 === ff) return !0;
      const tf = af.i[ff];
      return void 0 === tf || tf.sD || tf.transTex || !1 === tf.solid
    }

    function kf(ff) {
      let tf = 1 / 0,
        If = -1 / 0,
        bf = 1 / 0,
        ef = -1 / 0;
      for (const {
          chunkX: Xf,
          chunkZ: of,
          heights: Cf
        }
        of ff) Cf.forEach(((ff, Lf) => {
        if (ff === Jf) return;
        const nf = Xf * Uf + Lf % Uf,
          Ef = of * Uf + Math.floor(Lf / Uf);
        tf = Math.min(tf, nf), If = Math.max(If, nf), bf = Math.min(bf, Ef), ef = Math.max(ef, Ef)
      }));
      const Lf = If - tf + 1,
        nf = ef - bf + 1,
        Ef = Math.max(1, Math.ceil(Lf / wf), Math.ceil(nf / wf)),
        af = Math.ceil(Lf / Ef),
        df = Math.ceil(nf / Ef),
        sf = document.createElement("canvas");
      sf.width = af, sf.height = df;
      const Df = sf.getContext("2d");
      if (!Df) throw new Error("Couldn't draw the schematic from above.");
      const zf = Df.createImageData(af, df),
        uf = new Int32Array(af * df).fill(Jf);
      for (const {
          chunkX: Xf,
          chunkZ: of,
          heights: Cf,
          colours: wf
        }
        of ff) Cf.forEach(((ff, tf) => {
        const ef = Xf * Uf + tf % Uf,
          Lf = of * Uf + Math.floor(tf / Uf),
          nf = Math.floor((Lf - bf) / Ef) * af + Math.floor((If - ef) / Ef);
        ff === Jf || ff <= uf[nf] || (uf[nf] = ff, zf.data.set(wf.subarray(3 * tf, 3 * tf + 3), 4 * nf), zf.data[4 * nf + 3] = 255)
      }));
      return Df.putImageData(zf, 0, 0), {
        maxX: If,
        minZ: bf,
        width: af * Ef,
        depth: df * Ef,
        canvas: sf
      }
    }

    function Kf() {
      return new Promise((ff => {
        setTimeout(ff, 0)
      }))
    }
  },
  41134: (ff, tf, If) => {
    If.d(tf, {
      d: () => ef
    });
    var bf = If(41141);
    async function ef() {
      const {
        averageColors: ff
      } = await If.e(10).then((() => If(37617)));
      return new bf.d(ff)
    }
  },
  41141: (ff, tf, If) => {
    If.d(tf, {
      d: () => Ef,
      f: () => nf
    });
    var bf = If(11847);
    const ef = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      Lf = [150, 150, 150],
      nf = -2147483648;
    class Ef {
      constructor(ff) {
        this.averages = ff, this.byId = new Map
      }
      get(ff) {
        var tf, If, nf, Ef, af;
        const df = this.byId.get(ff);
        if (void 0 !== df) return df;
        const sf = null !== (tf = null === (If = bf.i[ff]) || void 0 === If ? void 0 : If.name) && void 0 !== tf ? tf : "",
          Df = sf.split("|")[0],
          zf = null !== (nf = this.averages[sf]) && void 0 !== nf ? nf : this.averages[Df],
          uf = null !== (Ef = null !== (af = null === zf || void 0 === zf ? void 0 : zf[0]) && void 0 !== af ? af : ef[Df]) && void 0 !== Ef ? Ef : 0 === (null === zf || void 0 === zf ? void 0 : zf.length) ? null : Lf;
        return this.byId.set(ff, uf), uf
      }
      getDrawnIds() {
        const ff = new Uint8Array(65536);
        for (let tf = 1; tf < 65536; tf++) void 0 !== bf.i[tf] && null !== this.get(tf) && (ff[tf] = 1);
        return ff
      }
      drawPixel(ff, tf, If, bf, ef, Lf) {
        const Ef = function(ff, tf, If) {
            const bf = ff - tf + (ff - If);
            return Math.max(.65, Math.min(1.2, .97 + .055 * bf))
          }(bf, ef === nf ? bf : ef, Lf === nf ? bf : Lf),
          af = this.get(If);
        ff[tf] = af[0] * Ef, ff[tf + 1] = af[1] * Ef, ff[tf + 2] = af[2] * Ef, ff[tf + 3] = 255
      }
    }
  },
  11963: (ff, tf, If) => {
    If.d(tf, {
      b: () => ef,
      e: () => Lf
    });
    var bf = If(11880);
    const ef = "Air",
      Lf = Object.freeze(new bf.d(ef, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);