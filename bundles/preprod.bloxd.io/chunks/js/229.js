export const id = 229;
export const ids = [229];
export const modules = {
  41321: (bb, Lb, Qb) => {
    var Yb = Qb(41330);

    function Vb(bb) {
      for (var Lb, Qb, Vb = 0, Hb = bb.length, Sb = 0; Sb < bb.length;) {
        for (Lb = bb[Sb], Qb = 0; Sb < Hb && bb[Sb] === Lb;) ++Sb, ++Qb;
        Vb += Yb.log2(Qb) / 7 | 0, Vb += Yb.log2(Lb >>> 0) / 7 | 0, Vb += 2
      }
      return Vb
    }
    Lb.size = Vb, Lb.encode = function(bb, Lb) {
      Lb || (Lb = new Uint8Array(Vb(bb)));
      for (var Qb, Yb, Hb = 0, Sb = Lb.length, rb = 0; rb < bb.length;) {
        for (Qb = bb[rb], Yb = 0; rb < bb.length && bb[rb] === Qb;) ++rb, ++Yb;
        for (; Hb < Sb && Yb >= 128;) Lb[Hb++] = 128 + (127 & Yb), Yb >>>= 7;
        if (Hb >= Sb) throw new Error("RLE buffer overflow");
        for (Lb[Hb++] = Yb, Qb >>>= 0; Hb < Sb && Qb >= 128;) Lb[Hb++] = 128 + (127 & Qb), Qb >>>= 7;
        if (Hb >= Sb) throw new Error("RLE buffer overflow");
        Lb[Hb++] = Qb
      }
      return Lb
    }, Lb.decode = function(bb, Lb) {
      for (var Qb, Yb, Vb, Hb, Sb = Lb.length, rb = bb.length, fb = 0, mb = 0; mb < rb;) {
        for (Qb = 0, Yb = 0; mb < rb && bb[mb] >= 128;) Qb += (127 & bb[mb++]) << Yb, Yb += 7;
        if (Qb += bb[mb++] << Yb, mb >= rb) throw new Error("RLE buffer underrun");
        if (fb + Qb > Sb) throw new Error("Chunk buffer overflow");
        for (Vb = 0, Yb = 0; mb < rb && bb[mb] >= 128;) Vb += (127 & bb[mb++]) << Yb, Yb += 7;
        if (mb >= rb) throw new Error("RLE buffer underrun");
        for (Vb += bb[mb++] << Yb, Hb = 0; Hb < Qb; ++Hb) Lb[fb++] = Vb
      }
      return Lb
    }
  },
  41330: (bb, Lb) => {
    function Qb(bb) {
      var Lb = 32;
      return (bb &= -bb) && Lb--, 65535 & bb && (Lb -= 16), 16711935 & bb && (Lb -= 8), 252645135 & bb && (Lb -= 4), 858993459 & bb && (Lb -= 2), 1431655765 & bb && (Lb -= 1), Lb
    }
    Lb.INT_BITS = 32, Lb.INT_MAX = 2147483647, Lb.INT_MIN = -1 << 31, Lb.sign = function(bb) {
      return (bb > 0) - (bb < 0)
    }, Lb.abs = function(bb) {
      var Lb = bb >> 31;
      return (bb ^ Lb) - Lb
    }, Lb.min = function(bb, Lb) {
      return Lb ^ (bb ^ Lb) & -(bb < Lb)
    }, Lb.max = function(bb, Lb) {
      return bb ^ (bb ^ Lb) & -(bb < Lb)
    }, Lb.isPow2 = function(bb) {
      return !(bb & bb - 1) && !!bb
    }, Lb.log2 = function(bb) {
      var Lb, Qb;
      return Lb = (bb > 65535) << 4, Lb |= Qb = ((bb >>>= Lb) > 255) << 3, Lb |= Qb = ((bb >>>= Qb) > 15) << 2, (Lb |= Qb = ((bb >>>= Qb) > 3) << 1) | (bb >>>= Qb) >> 1
    }, Lb.log10 = function(bb) {
      return bb >= 1e9 ? 9 : bb >= 1e8 ? 8 : bb >= 1e7 ? 7 : bb >= 1e6 ? 6 : bb >= 1e5 ? 5 : bb >= 1e4 ? 4 : bb >= 1e3 ? 3 : bb >= 100 ? 2 : bb >= 10 ? 1 : 0
    }, Lb.popCount = function(bb) {
      return 16843009 * ((bb = (858993459 & (bb -= bb >>> 1 & 1431655765)) + (bb >>> 2 & 858993459)) + (bb >>> 4) & 252645135) >>> 24
    }, Lb.countTrailingZeros = Qb, Lb.nextPow2 = function(bb) {
      return bb += 0 === bb, --bb, bb |= bb >>> 1, bb |= bb >>> 2, bb |= bb >>> 4, bb |= bb >>> 8, (bb |= bb >>> 16) + 1
    }, Lb.prevPow2 = function(bb) {
      return bb |= bb >>> 1, bb |= bb >>> 2, bb |= bb >>> 4, bb |= bb >>> 8, (bb |= bb >>> 16) - (bb >>> 1)
    }, Lb.parity = function(bb) {
      return bb ^= bb >>> 16, bb ^= bb >>> 8, bb ^= bb >>> 4, 27030 >>> (bb &= 15) & 1
    };
    var Yb = new Array(256);
    ! function(bb) {
      for (var Lb = 0; Lb < 256; ++Lb) {
        var Qb = Lb,
          Yb = Lb,
          Vb = 7;
        for (Qb >>>= 1; Qb; Qb >>>= 1) Yb <<= 1, Yb |= 1 & Qb, --Vb;
        bb[Lb] = Yb << Vb & 255
      }
    }(Yb), Lb.reverse = function(bb) {
      return Yb[255 & bb] << 24 | Yb[bb >>> 8 & 255] << 16 | Yb[bb >>> 16 & 255] << 8 | Yb[bb >>> 24 & 255]
    }, Lb.interleave2 = function(bb, Lb) {
      return (bb = 1431655765 & ((bb = 858993459 & ((bb = 252645135 & ((bb = 16711935 & ((bb &= 65535) | bb << 8)) | bb << 4)) | bb << 2)) | bb << 1)) | (Lb = 1431655765 & ((Lb = 858993459 & ((Lb = 252645135 & ((Lb = 16711935 & ((Lb &= 65535) | Lb << 8)) | Lb << 4)) | Lb << 2)) | Lb << 1)) << 1
    }, Lb.deinterleave2 = function(bb, Lb) {
      return (bb = 65535 & ((bb = 16711935 & ((bb = 252645135 & ((bb = 858993459 & ((bb = bb >>> Lb & 1431655765) | bb >>> 1)) | bb >>> 2)) | bb >>> 4)) | bb >>> 16)) << 16 >> 16
    }, Lb.interleave3 = function(bb, Lb, Qb) {
      return bb = 1227133513 & ((bb = 3272356035 & ((bb = 251719695 & ((bb = 4278190335 & ((bb &= 1023) | bb << 16)) | bb << 8)) | bb << 4)) | bb << 2), (bb |= (Lb = 1227133513 & ((Lb = 3272356035 & ((Lb = 251719695 & ((Lb = 4278190335 & ((Lb &= 1023) | Lb << 16)) | Lb << 8)) | Lb << 4)) | Lb << 2)) << 1) | (Qb = 1227133513 & ((Qb = 3272356035 & ((Qb = 251719695 & ((Qb = 4278190335 & ((Qb &= 1023) | Qb << 16)) | Qb << 8)) | Qb << 4)) | Qb << 2)) << 2
    }, Lb.deinterleave3 = function(bb, Lb) {
      return (bb = 1023 & ((bb = 4278190335 & ((bb = 251719695 & ((bb = 3272356035 & ((bb = bb >>> Lb & 1227133513) | bb >>> 2)) | bb >>> 4)) | bb >>> 8)) | bb >>> 16)) << 22 >> 22
    }, Lb.nextCombination = function(bb) {
      var Lb = bb | bb - 1;
      return Lb + 1 | (~Lb & -~Lb) - 1 >>> Qb(bb) + 1
    }
  },
  43978: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      emptyColumnHeight: () => lb,
      loadHeatmapSchematic: () => Nb,
      readSchematicBlocks: () => sb
    });
    var Yb = Qb(3076),
      Vb = Qb.n(Yb),
      Hb = Qb(3038),
      Sb = Qb(41321),
      rb = Qb(901),
      fb = Qb(11506),
      mb = Qb(43268);
    const Ab = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      Fb = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: Ab
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: Ab
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...Ab, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      wb = Vb().Type.forSchema({
        type: "record",
        fields: Fb
      }),
      Xb = Vb().Type.forSchema({
        type: "record",
        fields: [...Fb, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...Ab, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: Ab
          }
        }]
      }),
      Gb = 2,
      Tb = 6,
      kb = 16,
      ib = 4096,
      ab = rb.f.aF,
      lb = -2147483648;
    async function Nb(bb) {
      const Lb = await (0, mb.e)(),
        Qb = await sb(new Uint8Array(await bb.arrayBuffer()), (bb => Lb.get(bb)));
      return {
        surface: Qb.surface,
        topDown: zb(Qb.columnTops)
      }
    }
    async function sb(bb, Lb) {
      var Qb;
      if (bb.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const Yb = new DataView(bb.buffer, bb.byteOffset, bb.byteLength).getUint32(0, !0);
      if (Yb > Tb) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const Vb = (Yb >= Gb ? Xb : wb).decode(Hb.VF.from(bb.subarray(4)), 0).value;
      if (!Vb) throw new Error("The file isn't a schematic.");
      if (0 === Vb.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const rb = null !== (Qb = Vb.pasteOffset) && void 0 !== Qb ? Qb : {
          x: 0,
          y: 0,
          z: 0
        },
        fb = [rb.x, rb.y, rb.z].map((bb => Math.floor(bb / ab))),
        mb = Vb.chunkData.map((bb => ({
          x: bb.x + fb[0],
          y: bb.y + fb[1],
          z: bb.z + fb[2],
          rle: bb.rle
        }))),
        Ab = new Map;
      for (const [Hb, wb] of mb.entries()) {
        const bb = new Uint16Array(ab ** 3);
        Sb.decode(wb.rle, bb), Ab.set(`${wb.x},${wb.y},${wb.z}`, bb), Hb % kb === kb - 1 && await Pb()
      }
      const Fb = (bb, Lb, Qb) => bb * ab * ab + Lb * ab + Qb,
        ib = (bb, Lb, Qb) => {
          var Yb, Vb;
          const Hb = Math.floor(bb / ab),
            Sb = Math.floor(Lb / ab),
            rb = Math.floor(Qb / ab);
          return null !== (Yb = null === (Vb = Ab.get(`${Hb},${Sb},${rb}`)) || void 0 === Vb ? void 0 : Vb[Fb(bb - Hb * ab, Lb - Sb * ab, Qb - rb * ab)]) && void 0 !== Yb ? Yb : 0
        },
        Nb = new Map,
        sb = [],
        zb = [];
      for (const [Hb, Sb] of mb.entries()) {
        const bb = Ab.get(`${Sb.x},${Sb.y},${Sb.z}`),
          Qb = [Sb.x * ab, Sb.y * ab, Sb.z * ab],
          Yb = (Lb, Yb, Vb) => Lb < 0 || Yb < 0 || Vb < 0 || Lb >= ab || Yb >= ab || Vb >= ab ? ib(Qb[0] + Lb, Qb[1] + Yb, Qb[2] + Vb) : bb[Fb(Lb, Yb, Vb)],
          Vb = `${Sb.x},${Sb.z}`;
        let rb = Nb.get(Vb);
        void 0 === rb && (rb = {
          chunkX: Sb.x,
          chunkZ: Sb.z,
          heights: new Int32Array(ab * ab).fill(lb),
          colours: new Uint8Array(ab * ab * 3)
        }, Nb.set(Vb, rb));
        for (let Hb = 0; Hb < ab; Hb++)
          for (let Vb = 0; Vb < ab; Vb++)
            for (let Sb = 0; Sb < ab; Sb++) {
              const fb = bb[Fb(Hb, Vb, Sb)];
              if (0 === fb) continue;
              const mb = Qb[0] + Hb,
                Ab = Qb[1] + Vb,
                wb = Qb[2] + Sb,
                Xb = Lb(fb);
              if (null === Xb) continue;
              const Gb = Sb * ab + Hb;
              Ab > rb.heights[Gb] && (rb.heights[Gb] = Ab, rb.colours.set(Xb, 3 * Gb));
              !xb(fb) && (xb(Yb(Hb + 1, Vb, Sb)) || xb(Yb(Hb - 1, Vb, Sb)) || xb(Yb(Hb, Vb + 1, Sb)) || xb(Yb(Hb, Vb - 1, Sb)) || xb(Yb(Hb, Vb, Sb + 1)) || xb(Yb(Hb, Vb, Sb - 1))) && (sb.push(mb, Ab, wb), zb.push(Xb[0], Xb[1], Xb[2]))
            }
        Hb % kb === kb - 1 && await Pb()
      }
      if (0 === sb.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: Vb.name,
        surface: {
          positions: Int32Array.from(sb),
          colours: Uint8Array.from(zb),
          count: sb.length / 3
        },
        columnTops: [...Nb.values()]
      }
    }

    function xb(bb) {
      if (0 === bb) return !0;
      const Lb = fb.f[bb];
      return void 0 === Lb || Lb.lX || Lb.transTex || !1 === Lb.solid
    }

    function zb(bb) {
      let Lb = 1 / 0,
        Qb = -1 / 0,
        Yb = 1 / 0,
        Vb = -1 / 0;
      for (const {
          chunkX: Gb,
          chunkZ: Tb,
          heights: kb
        }
        of bb) kb.forEach(((bb, Hb) => {
        if (bb === lb) return;
        const Sb = Gb * ab + Hb % ab,
          rb = Tb * ab + Math.floor(Hb / ab);
        Lb = Math.min(Lb, Sb), Qb = Math.max(Qb, Sb), Yb = Math.min(Yb, rb), Vb = Math.max(Vb, rb)
      }));
      const Hb = Qb - Lb + 1,
        Sb = Vb - Yb + 1,
        rb = Math.max(1, Math.ceil(Hb / ib), Math.ceil(Sb / ib)),
        fb = Math.ceil(Hb / rb),
        mb = Math.ceil(Sb / rb),
        Ab = document.createElement("canvas");
      Ab.width = fb, Ab.height = mb;
      const Fb = Ab.getContext("2d");
      if (!Fb) throw new Error("Couldn't draw the schematic from above.");
      const wb = Fb.createImageData(fb, mb),
        Xb = new Int32Array(fb * mb).fill(lb);
      for (const {
          chunkX: Gb,
          chunkZ: Tb,
          heights: kb,
          colours: ib
        }
        of bb) kb.forEach(((bb, Lb) => {
        const Vb = Gb * ab + Lb % ab,
          Hb = Tb * ab + Math.floor(Lb / ab),
          Sb = Math.floor((Hb - Yb) / rb) * fb + Math.floor((Qb - Vb) / rb);
        bb === lb || bb <= Xb[Sb] || (Xb[Sb] = bb, wb.data.set(ib.subarray(3 * Lb, 3 * Lb + 3), 4 * Sb), wb.data[4 * Sb + 3] = 255)
      }));
      return Fb.putImageData(wb, 0, 0), {
        maxX: Qb,
        minZ: Yb,
        width: fb * rb,
        depth: mb * rb,
        canvas: Ab
      }
    }

    function Pb() {
      return new Promise((bb => {
        setTimeout(bb, 0)
      }))
    }
  },
  43268: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Vb
    });
    var Yb = Qb(43274);
    async function Vb() {
      const {
        averageColors: bb
      } = await Qb.e(262).then((() => Qb(37066)));
      return new Yb.e(bb)
    }
  },
  43274: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => rb,
      f: () => Sb
    });
    var Yb = Qb(11506);
    const Vb = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      Hb = [150, 150, 150],
      Sb = -2147483648;
    class rb {
      constructor(bb) {
        this.averages = bb, this.byId = new Map
      }
      get(bb) {
        var Lb, Qb, Sb, rb, fb;
        const mb = this.byId.get(bb);
        if (void 0 !== mb) return mb;
        const Ab = null !== (Lb = null === (Qb = Yb.f[bb]) || void 0 === Qb ? void 0 : Qb.name) && void 0 !== Lb ? Lb : "",
          Fb = Ab.split("|")[0],
          wb = null !== (Sb = this.averages[Ab]) && void 0 !== Sb ? Sb : this.averages[Fb],
          Xb = null !== (rb = null !== (fb = null === wb || void 0 === wb ? void 0 : wb[0]) && void 0 !== fb ? fb : Vb[Fb]) && void 0 !== rb ? rb : 0 === (null === wb || void 0 === wb ? void 0 : wb.length) ? null : Hb;
        return this.byId.set(bb, Xb), Xb
      }
      getDrawnIds() {
        const bb = new Uint8Array(65536);
        for (let Lb = 1; Lb < 65536; Lb++) void 0 !== Yb.f[Lb] && null !== this.get(Lb) && (bb[Lb] = 1);
        return bb
      }
      drawPixel(bb, Lb, Qb, Yb, Vb, Hb) {
        const rb = function(bb, Lb, Qb) {
            const Yb = bb - Lb + (bb - Qb);
            return Math.max(.65, Math.min(1.2, .97 + .055 * Yb))
          }(Yb, Vb === Sb ? Yb : Vb, Hb === Sb ? Yb : Hb),
          fb = this.get(Qb);
        bb[Lb] = fb[0] * rb, bb[Lb + 1] = fb[1] * rb, bb[Lb + 2] = fb[2] * rb, bb[Lb + 3] = 255
      }
    }
  },
  11602: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Vb,
      h: () => Hb
    });
    var Yb = Qb(11533);
    const Vb = "Air",
      Hb = Object.freeze(new Yb.d(Vb, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);