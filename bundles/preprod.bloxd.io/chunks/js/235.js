export const id = 235;
export const ids = [235];
export const modules = {
  41164: (rr, Wr, or) => {
    var mr = or(41173);

    function xr(rr) {
      for (var Wr, or, xr = 0, Vr = rr.length, Zr = 0; Zr < rr.length;) {
        for (Wr = rr[Zr], or = 0; Zr < Vr && rr[Zr] === Wr;) ++Zr, ++or;
        xr += mr.log2(or) / 7 | 0, xr += mr.log2(Wr >>> 0) / 7 | 0, xr += 2
      }
      return xr
    }
    Wr.size = xr, Wr.encode = function(rr, Wr) {
      Wr || (Wr = new Uint8Array(xr(rr)));
      for (var or, mr, Vr = 0, Zr = Wr.length, dr = 0; dr < rr.length;) {
        for (or = rr[dr], mr = 0; dr < rr.length && rr[dr] === or;) ++dr, ++mr;
        for (; Vr < Zr && mr >= 128;) Wr[Vr++] = 128 + (127 & mr), mr >>>= 7;
        if (Vr >= Zr) throw new Error("RLE buffer overflow");
        for (Wr[Vr++] = mr, or >>>= 0; Vr < Zr && or >= 128;) Wr[Vr++] = 128 + (127 & or), or >>>= 7;
        if (Vr >= Zr) throw new Error("RLE buffer overflow");
        Wr[Vr++] = or
      }
      return Wr
    }, Wr.decode = function(rr, Wr) {
      for (var or, mr, xr, Vr, Zr = Wr.length, dr = rr.length, Rr = 0, gr = 0; gr < dr;) {
        for (or = 0, mr = 0; gr < dr && rr[gr] >= 128;) or += (127 & rr[gr++]) << mr, mr += 7;
        if (or += rr[gr++] << mr, gr >= dr) throw new Error("RLE buffer underrun");
        if (Rr + or > Zr) throw new Error("Chunk buffer overflow");
        for (xr = 0, mr = 0; gr < dr && rr[gr] >= 128;) xr += (127 & rr[gr++]) << mr, mr += 7;
        if (gr >= dr) throw new Error("RLE buffer underrun");
        for (xr += rr[gr++] << mr, Vr = 0; Vr < or; ++Vr) Wr[Rr++] = xr
      }
      return Wr
    }
  },
  41173: (rr, Wr) => {
    function or(rr) {
      var Wr = 32;
      return (rr &= -rr) && Wr--, 65535 & rr && (Wr -= 16), 16711935 & rr && (Wr -= 8), 252645135 & rr && (Wr -= 4), 858993459 & rr && (Wr -= 2), 1431655765 & rr && (Wr -= 1), Wr
    }
    Wr.INT_BITS = 32, Wr.INT_MAX = 2147483647, Wr.INT_MIN = -1 << 31, Wr.sign = function(rr) {
      return (rr > 0) - (rr < 0)
    }, Wr.abs = function(rr) {
      var Wr = rr >> 31;
      return (rr ^ Wr) - Wr
    }, Wr.min = function(rr, Wr) {
      return Wr ^ (rr ^ Wr) & -(rr < Wr)
    }, Wr.max = function(rr, Wr) {
      return rr ^ (rr ^ Wr) & -(rr < Wr)
    }, Wr.isPow2 = function(rr) {
      return !(rr & rr - 1) && !!rr
    }, Wr.log2 = function(rr) {
      var Wr, or;
      return Wr = (rr > 65535) << 4, Wr |= or = ((rr >>>= Wr) > 255) << 3, Wr |= or = ((rr >>>= or) > 15) << 2, (Wr |= or = ((rr >>>= or) > 3) << 1) | (rr >>>= or) >> 1
    }, Wr.log10 = function(rr) {
      return rr >= 1e9 ? 9 : rr >= 1e8 ? 8 : rr >= 1e7 ? 7 : rr >= 1e6 ? 6 : rr >= 1e5 ? 5 : rr >= 1e4 ? 4 : rr >= 1e3 ? 3 : rr >= 100 ? 2 : rr >= 10 ? 1 : 0
    }, Wr.popCount = function(rr) {
      return 16843009 * ((rr = (858993459 & (rr -= rr >>> 1 & 1431655765)) + (rr >>> 2 & 858993459)) + (rr >>> 4) & 252645135) >>> 24
    }, Wr.countTrailingZeros = or, Wr.nextPow2 = function(rr) {
      return rr += 0 === rr, --rr, rr |= rr >>> 1, rr |= rr >>> 2, rr |= rr >>> 4, rr |= rr >>> 8, (rr |= rr >>> 16) + 1
    }, Wr.prevPow2 = function(rr) {
      return rr |= rr >>> 1, rr |= rr >>> 2, rr |= rr >>> 4, rr |= rr >>> 8, (rr |= rr >>> 16) - (rr >>> 1)
    }, Wr.parity = function(rr) {
      return rr ^= rr >>> 16, rr ^= rr >>> 8, rr ^= rr >>> 4, 27030 >>> (rr &= 15) & 1
    };
    var mr = new Array(256);
    ! function(rr) {
      for (var Wr = 0; Wr < 256; ++Wr) {
        var or = Wr,
          mr = Wr,
          xr = 7;
        for (or >>>= 1; or; or >>>= 1) mr <<= 1, mr |= 1 & or, --xr;
        rr[Wr] = mr << xr & 255
      }
    }(mr), Wr.reverse = function(rr) {
      return mr[255 & rr] << 24 | mr[rr >>> 8 & 255] << 16 | mr[rr >>> 16 & 255] << 8 | mr[rr >>> 24 & 255]
    }, Wr.interleave2 = function(rr, Wr) {
      return (rr = 1431655765 & ((rr = 858993459 & ((rr = 252645135 & ((rr = 16711935 & ((rr &= 65535) | rr << 8)) | rr << 4)) | rr << 2)) | rr << 1)) | (Wr = 1431655765 & ((Wr = 858993459 & ((Wr = 252645135 & ((Wr = 16711935 & ((Wr &= 65535) | Wr << 8)) | Wr << 4)) | Wr << 2)) | Wr << 1)) << 1
    }, Wr.deinterleave2 = function(rr, Wr) {
      return (rr = 65535 & ((rr = 16711935 & ((rr = 252645135 & ((rr = 858993459 & ((rr = rr >>> Wr & 1431655765) | rr >>> 1)) | rr >>> 2)) | rr >>> 4)) | rr >>> 16)) << 16 >> 16
    }, Wr.interleave3 = function(rr, Wr, or) {
      return rr = 1227133513 & ((rr = 3272356035 & ((rr = 251719695 & ((rr = 4278190335 & ((rr &= 1023) | rr << 16)) | rr << 8)) | rr << 4)) | rr << 2), (rr |= (Wr = 1227133513 & ((Wr = 3272356035 & ((Wr = 251719695 & ((Wr = 4278190335 & ((Wr &= 1023) | Wr << 16)) | Wr << 8)) | Wr << 4)) | Wr << 2)) << 1) | (or = 1227133513 & ((or = 3272356035 & ((or = 251719695 & ((or = 4278190335 & ((or &= 1023) | or << 16)) | or << 8)) | or << 4)) | or << 2)) << 2
    }, Wr.deinterleave3 = function(rr, Wr) {
      return (rr = 1023 & ((rr = 4278190335 & ((rr = 251719695 & ((rr = 3272356035 & ((rr = rr >>> Wr & 1227133513) | rr >>> 2)) | rr >>> 4)) | rr >>> 8)) | rr >>> 16)) << 22 >> 22
    }, Wr.nextCombination = function(rr) {
      var Wr = rr | rr - 1;
      return Wr + 1 | (~Wr & -~Wr) - 1 >>> or(rr) + 1
    }
  },
  41157: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      emptyColumnHeight: () => pr,
      loadHeatmapSchematic: () => Kr,
      readSchematicBlocks: () => Lr
    });
    var mr = or(3135),
      xr = or.n(mr),
      Vr = or(3085),
      Zr = or(41164),
      dr = or(860),
      Rr = or(11845),
      gr = or(41175);
    const Xr = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      nr = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: Xr
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: Xr
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...Xr, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      Sr = xr().Type.forSchema({
        type: "record",
        fields: nr
      }),
      Er = xr().Type.forSchema({
        type: "record",
        fields: [...nr, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...Xr, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: Xr
          }
        }]
      }),
      Br = 2,
      Nr = 6,
      Ur = 16,
      zr = 4096,
      Dr = dr.c.Gn,
      pr = -2147483648;
    async function Kr(rr) {
      const Wr = await (0, gr.b)(),
        or = await Lr(new Uint8Array(await rr.arrayBuffer()), (rr => Wr.get(rr)));
      return {
        surface: or.surface,
        topDown: Qr(or.columnTops)
      }
    }
    async function Lr(rr, Wr) {
      var or;
      if (rr.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const mr = new DataView(rr.buffer, rr.byteOffset, rr.byteLength).getUint32(0, !0);
      if (mr > Nr) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const xr = (mr >= Br ? Er : Sr).decode(Vr.zn.from(rr.subarray(4)), 0).value;
      if (!xr) throw new Error("The file isn't a schematic.");
      if (0 === xr.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const dr = null !== (or = xr.pasteOffset) && void 0 !== or ? or : {
          x: 0,
          y: 0,
          z: 0
        },
        Rr = [dr.x, dr.y, dr.z].map((rr => Math.floor(rr / Dr))),
        gr = xr.chunkData.map((rr => ({
          x: rr.x + Rr[0],
          y: rr.y + Rr[1],
          z: rr.z + Rr[2],
          rle: rr.rle
        }))),
        Xr = new Map;
      for (const [Vr, Sr] of gr.entries()) {
        const rr = new Uint16Array(Dr ** 3);
        Zr.decode(Sr.rle, rr), Xr.set(`${Sr.x},${Sr.y},${Sr.z}`, rr), Vr % Ur === Ur - 1 && await Fr()
      }
      const nr = (rr, Wr, or) => rr * Dr * Dr + Wr * Dr + or,
        zr = (rr, Wr, or) => {
          var mr, xr;
          const Vr = Math.floor(rr / Dr),
            Zr = Math.floor(Wr / Dr),
            dr = Math.floor(or / Dr);
          return null !== (mr = null === (xr = Xr.get(`${Vr},${Zr},${dr}`)) || void 0 === xr ? void 0 : xr[nr(rr - Vr * Dr, Wr - Zr * Dr, or - dr * Dr)]) && void 0 !== mr ? mr : 0
        },
        Kr = new Map,
        Lr = [],
        Qr = [];
      for (const [Vr, Zr] of gr.entries()) {
        const rr = Xr.get(`${Zr.x},${Zr.y},${Zr.z}`),
          or = [Zr.x * Dr, Zr.y * Dr, Zr.z * Dr],
          mr = (Wr, mr, xr) => Wr < 0 || mr < 0 || xr < 0 || Wr >= Dr || mr >= Dr || xr >= Dr ? zr(or[0] + Wr, or[1] + mr, or[2] + xr) : rr[nr(Wr, mr, xr)],
          xr = `${Zr.x},${Zr.z}`;
        let dr = Kr.get(xr);
        void 0 === dr && (dr = {
          chunkX: Zr.x,
          chunkZ: Zr.z,
          heights: new Int32Array(Dr * Dr).fill(pr),
          colours: new Uint8Array(Dr * Dr * 3)
        }, Kr.set(xr, dr));
        for (let Vr = 0; Vr < Dr; Vr++)
          for (let xr = 0; xr < Dr; xr++)
            for (let Zr = 0; Zr < Dr; Zr++) {
              const Rr = rr[nr(Vr, xr, Zr)];
              if (0 === Rr) continue;
              const gr = or[0] + Vr,
                Xr = or[1] + xr,
                Sr = or[2] + Zr,
                Er = Wr(Rr);
              if (null === Er) continue;
              const Br = Zr * Dr + Vr;
              Xr > dr.heights[Br] && (dr.heights[Br] = Xr, dr.colours.set(Er, 3 * Br));
              !lr(Rr) && (lr(mr(Vr + 1, xr, Zr)) || lr(mr(Vr - 1, xr, Zr)) || lr(mr(Vr, xr + 1, Zr)) || lr(mr(Vr, xr - 1, Zr)) || lr(mr(Vr, xr, Zr + 1)) || lr(mr(Vr, xr, Zr - 1))) && (Lr.push(gr, Xr, Sr), Qr.push(Er[0], Er[1], Er[2]))
            }
        Vr % Ur === Ur - 1 && await Fr()
      }
      if (0 === Lr.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: xr.name,
        surface: {
          positions: Int32Array.from(Lr),
          colours: Uint8Array.from(Qr),
          count: Lr.length / 3
        },
        columnTops: [...Kr.values()]
      }
    }

    function lr(rr) {
      if (0 === rr) return !0;
      const Wr = Rr.g[rr];
      return void 0 === Wr || Wr.ES || Wr.transTex || !1 === Wr.solid
    }

    function Qr(rr) {
      let Wr = 1 / 0,
        or = -1 / 0,
        mr = 1 / 0,
        xr = -1 / 0;
      for (const {
          chunkX: Br,
          chunkZ: Nr,
          heights: Ur
        }
        of rr) Ur.forEach(((rr, Vr) => {
        if (rr === pr) return;
        const Zr = Br * Dr + Vr % Dr,
          dr = Nr * Dr + Math.floor(Vr / Dr);
        Wr = Math.min(Wr, Zr), or = Math.max(or, Zr), mr = Math.min(mr, dr), xr = Math.max(xr, dr)
      }));
      const Vr = or - Wr + 1,
        Zr = xr - mr + 1,
        dr = Math.max(1, Math.ceil(Vr / zr), Math.ceil(Zr / zr)),
        Rr = Math.ceil(Vr / dr),
        gr = Math.ceil(Zr / dr),
        Xr = document.createElement("canvas");
      Xr.width = Rr, Xr.height = gr;
      const nr = Xr.getContext("2d");
      if (!nr) throw new Error("Couldn't draw the schematic from above.");
      const Sr = nr.createImageData(Rr, gr),
        Er = new Int32Array(Rr * gr).fill(pr);
      for (const {
          chunkX: Br,
          chunkZ: Nr,
          heights: Ur,
          colours: zr
        }
        of rr) Ur.forEach(((rr, Wr) => {
        const xr = Br * Dr + Wr % Dr,
          Vr = Nr * Dr + Math.floor(Wr / Dr),
          Zr = Math.floor((Vr - mr) / dr) * Rr + Math.floor((or - xr) / dr);
        rr === pr || rr <= Er[Zr] || (Er[Zr] = rr, Sr.data.set(zr.subarray(3 * Wr, 3 * Wr + 3), 4 * Zr), Sr.data[4 * Zr + 3] = 255)
      }));
      return nr.putImageData(Sr, 0, 0), {
        maxX: or,
        minZ: mr,
        width: Rr * dr,
        depth: gr * dr,
        canvas: Xr
      }
    }

    function Fr() {
      return new Promise((rr => {
        setTimeout(rr, 0)
      }))
    }
  },
  41175: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => xr
    });
    var mr = or(41183);
    async function xr() {
      const {
        averageColors: rr
      } = await or.e(10).then((() => or(37635)));
      return new mr.c(rr)
    }
  },
  41183: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => dr,
      f: () => Zr
    });
    var mr = or(11845);
    const xr = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      Vr = [150, 150, 150],
      Zr = -2147483648;
    class dr {
      constructor(rr) {
        this.averages = rr, this.byId = new Map
      }
      get(rr) {
        var Wr, or, Zr, dr, Rr;
        const gr = this.byId.get(rr);
        if (void 0 !== gr) return gr;
        const Xr = null !== (Wr = null === (or = mr.g[rr]) || void 0 === or ? void 0 : or.name) && void 0 !== Wr ? Wr : "",
          nr = Xr.split("|")[0],
          Sr = null !== (Zr = this.averages[Xr]) && void 0 !== Zr ? Zr : this.averages[nr],
          Er = null !== (dr = null !== (Rr = null === Sr || void 0 === Sr ? void 0 : Sr[0]) && void 0 !== Rr ? Rr : xr[nr]) && void 0 !== dr ? dr : 0 === (null === Sr || void 0 === Sr ? void 0 : Sr.length) ? null : Vr;
        return this.byId.set(rr, Er), Er
      }
      getDrawnIds() {
        const rr = new Uint8Array(65536);
        for (let Wr = 1; Wr < 65536; Wr++) void 0 !== mr.g[Wr] && null !== this.get(Wr) && (rr[Wr] = 1);
        return rr
      }
      drawPixel(rr, Wr, or, mr, xr, Vr) {
        const dr = function(rr, Wr, or) {
            const mr = rr - Wr + (rr - or);
            return Math.max(.65, Math.min(1.2, .97 + .055 * mr))
          }(mr, xr === Zr ? mr : xr, Vr === Zr ? mr : Vr),
          Rr = this.get(or);
        rr[Wr] = Rr[0] * dr, rr[Wr + 1] = Rr[1] * dr, rr[Wr + 2] = Rr[2] * dr, rr[Wr + 3] = 255
      }
    }
  },
  11969: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => xr,
      g: () => Vr
    });
    var mr = or(11896);
    const xr = "Air",
      Vr = Object.freeze(new mr.f(xr, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);