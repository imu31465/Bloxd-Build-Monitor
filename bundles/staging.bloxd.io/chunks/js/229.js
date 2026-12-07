export const id = 229;
export const ids = [229];
export const modules = {
  41345: (xx, px, gx) => {
    var Zx = gx(41351);

    function Px(xx) {
      for (var px, gx, Px = 0, Ux = xx.length, bx = 0; bx < xx.length;) {
        for (px = xx[bx], gx = 0; bx < Ux && xx[bx] === px;) ++bx, ++gx;
        Px += Zx.log2(gx) / 7 | 0, Px += Zx.log2(px >>> 0) / 7 | 0, Px += 2
      }
      return Px
    }
    px.size = Px, px.encode = function(xx, px) {
      px || (px = new Uint8Array(Px(xx)));
      for (var gx, Zx, Ux = 0, bx = px.length, Fx = 0; Fx < xx.length;) {
        for (gx = xx[Fx], Zx = 0; Fx < xx.length && xx[Fx] === gx;) ++Fx, ++Zx;
        for (; Ux < bx && Zx >= 128;) px[Ux++] = 128 + (127 & Zx), Zx >>>= 7;
        if (Ux >= bx) throw new Error("RLE buffer overflow");
        for (px[Ux++] = Zx, gx >>>= 0; Ux < bx && gx >= 128;) px[Ux++] = 128 + (127 & gx), gx >>>= 7;
        if (Ux >= bx) throw new Error("RLE buffer overflow");
        px[Ux++] = gx
      }
      return px
    }, px.decode = function(xx, px) {
      for (var gx, Zx, Px, Ux, bx = px.length, Fx = xx.length, fx = 0, zx = 0; zx < Fx;) {
        for (gx = 0, Zx = 0; zx < Fx && xx[zx] >= 128;) gx += (127 & xx[zx++]) << Zx, Zx += 7;
        if (gx += xx[zx++] << Zx, zx >= Fx) throw new Error("RLE buffer underrun");
        if (fx + gx > bx) throw new Error("Chunk buffer overflow");
        for (Px = 0, Zx = 0; zx < Fx && xx[zx] >= 128;) Px += (127 & xx[zx++]) << Zx, Zx += 7;
        if (zx >= Fx) throw new Error("RLE buffer underrun");
        for (Px += xx[zx++] << Zx, Ux = 0; Ux < gx; ++Ux) px[fx++] = Px
      }
      return px
    }
  },
  41351: (xx, px) => {
    function gx(xx) {
      var px = 32;
      return (xx &= -xx) && px--, 65535 & xx && (px -= 16), 16711935 & xx && (px -= 8), 252645135 & xx && (px -= 4), 858993459 & xx && (px -= 2), 1431655765 & xx && (px -= 1), px
    }
    px.INT_BITS = 32, px.INT_MAX = 2147483647, px.INT_MIN = -1 << 31, px.sign = function(xx) {
      return (xx > 0) - (xx < 0)
    }, px.abs = function(xx) {
      var px = xx >> 31;
      return (xx ^ px) - px
    }, px.min = function(xx, px) {
      return px ^ (xx ^ px) & -(xx < px)
    }, px.max = function(xx, px) {
      return xx ^ (xx ^ px) & -(xx < px)
    }, px.isPow2 = function(xx) {
      return !(xx & xx - 1) && !!xx
    }, px.log2 = function(xx) {
      var px, gx;
      return px = (xx > 65535) << 4, px |= gx = ((xx >>>= px) > 255) << 3, px |= gx = ((xx >>>= gx) > 15) << 2, (px |= gx = ((xx >>>= gx) > 3) << 1) | (xx >>>= gx) >> 1
    }, px.log10 = function(xx) {
      return xx >= 1e9 ? 9 : xx >= 1e8 ? 8 : xx >= 1e7 ? 7 : xx >= 1e6 ? 6 : xx >= 1e5 ? 5 : xx >= 1e4 ? 4 : xx >= 1e3 ? 3 : xx >= 100 ? 2 : xx >= 10 ? 1 : 0
    }, px.popCount = function(xx) {
      return 16843009 * ((xx = (858993459 & (xx -= xx >>> 1 & 1431655765)) + (xx >>> 2 & 858993459)) + (xx >>> 4) & 252645135) >>> 24
    }, px.countTrailingZeros = gx, px.nextPow2 = function(xx) {
      return xx += 0 === xx, --xx, xx |= xx >>> 1, xx |= xx >>> 2, xx |= xx >>> 4, xx |= xx >>> 8, (xx |= xx >>> 16) + 1
    }, px.prevPow2 = function(xx) {
      return xx |= xx >>> 1, xx |= xx >>> 2, xx |= xx >>> 4, xx |= xx >>> 8, (xx |= xx >>> 16) - (xx >>> 1)
    }, px.parity = function(xx) {
      return xx ^= xx >>> 16, xx ^= xx >>> 8, xx ^= xx >>> 4, 27030 >>> (xx &= 15) & 1
    };
    var Zx = new Array(256);
    ! function(xx) {
      for (var px = 0; px < 256; ++px) {
        var gx = px,
          Zx = px,
          Px = 7;
        for (gx >>>= 1; gx; gx >>>= 1) Zx <<= 1, Zx |= 1 & gx, --Px;
        xx[px] = Zx << Px & 255
      }
    }(Zx), px.reverse = function(xx) {
      return Zx[255 & xx] << 24 | Zx[xx >>> 8 & 255] << 16 | Zx[xx >>> 16 & 255] << 8 | Zx[xx >>> 24 & 255]
    }, px.interleave2 = function(xx, px) {
      return (xx = 1431655765 & ((xx = 858993459 & ((xx = 252645135 & ((xx = 16711935 & ((xx &= 65535) | xx << 8)) | xx << 4)) | xx << 2)) | xx << 1)) | (px = 1431655765 & ((px = 858993459 & ((px = 252645135 & ((px = 16711935 & ((px &= 65535) | px << 8)) | px << 4)) | px << 2)) | px << 1)) << 1
    }, px.deinterleave2 = function(xx, px) {
      return (xx = 65535 & ((xx = 16711935 & ((xx = 252645135 & ((xx = 858993459 & ((xx = xx >>> px & 1431655765) | xx >>> 1)) | xx >>> 2)) | xx >>> 4)) | xx >>> 16)) << 16 >> 16
    }, px.interleave3 = function(xx, px, gx) {
      return xx = 1227133513 & ((xx = 3272356035 & ((xx = 251719695 & ((xx = 4278190335 & ((xx &= 1023) | xx << 16)) | xx << 8)) | xx << 4)) | xx << 2), (xx |= (px = 1227133513 & ((px = 3272356035 & ((px = 251719695 & ((px = 4278190335 & ((px &= 1023) | px << 16)) | px << 8)) | px << 4)) | px << 2)) << 1) | (gx = 1227133513 & ((gx = 3272356035 & ((gx = 251719695 & ((gx = 4278190335 & ((gx &= 1023) | gx << 16)) | gx << 8)) | gx << 4)) | gx << 2)) << 2
    }, px.deinterleave3 = function(xx, px) {
      return (xx = 1023 & ((xx = 4278190335 & ((xx = 251719695 & ((xx = 3272356035 & ((xx = xx >>> px & 1227133513) | xx >>> 2)) | xx >>> 4)) | xx >>> 8)) | xx >>> 16)) << 22 >> 22
    }, px.nextCombination = function(xx) {
      var px = xx | xx - 1;
      return px + 1 | (~px & -~px) - 1 >>> gx(xx) + 1
    }
  },
  43948: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      emptyColumnHeight: () => dx,
      loadHeatmapSchematic: () => Yx,
      readSchematicBlocks: () => qx
    });
    var Zx = gx(3114),
      Px = gx.n(Zx),
      Ux = gx(3073),
      bx = gx(41345),
      Fx = gx(909),
      fx = gx(11659),
      zx = gx(43321);
    const kx = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      sx = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: kx
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: kx
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...kx, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      ax = Px().Type.forSchema({
        type: "record",
        fields: sx
      }),
      wx = Px().Type.forSchema({
        type: "record",
        fields: [...sx, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...kx, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: kx
          }
        }]
      }),
      Nx = 2,
      lx = 6,
      Ix = 16,
      cx = 4096,
      vx = Fx.f.Is,
      dx = -2147483648;
    async function Yx(xx) {
      const px = await (0, zx.e)(),
        gx = await qx(new Uint8Array(await xx.arrayBuffer()), (xx => px.get(xx)));
      return {
        surface: gx.surface,
        topDown: nx(gx.columnTops)
      }
    }
    async function qx(xx, px) {
      var gx;
      if (xx.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const Zx = new DataView(xx.buffer, xx.byteOffset, xx.byteLength).getUint32(0, !0);
      if (Zx > lx) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const Px = (Zx >= Nx ? wx : ax).decode(Ux.xs.from(xx.subarray(4)), 0).value;
      if (!Px) throw new Error("The file isn't a schematic.");
      if (0 === Px.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const Fx = null !== (gx = Px.pasteOffset) && void 0 !== gx ? gx : {
          x: 0,
          y: 0,
          z: 0
        },
        fx = [Fx.x, Fx.y, Fx.z].map((xx => Math.floor(xx / vx))),
        zx = Px.chunkData.map((xx => ({
          x: xx.x + fx[0],
          y: xx.y + fx[1],
          z: xx.z + fx[2],
          rle: xx.rle
        }))),
        kx = new Map;
      for (const [Ux, ax] of zx.entries()) {
        const xx = new Uint16Array(vx ** 3);
        bx.decode(ax.rle, xx), kx.set(`${ax.x},${ax.y},${ax.z}`, xx), Ux % Ix === Ix - 1 && await ox()
      }
      const sx = (xx, px, gx) => xx * vx * vx + px * vx + gx,
        cx = (xx, px, gx) => {
          var Zx, Px;
          const Ux = Math.floor(xx / vx),
            bx = Math.floor(px / vx),
            Fx = Math.floor(gx / vx);
          return null !== (Zx = null === (Px = kx.get(`${Ux},${bx},${Fx}`)) || void 0 === Px ? void 0 : Px[sx(xx - Ux * vx, px - bx * vx, gx - Fx * vx)]) && void 0 !== Zx ? Zx : 0
        },
        Yx = new Map,
        qx = [],
        nx = [];
      for (const [Ux, bx] of zx.entries()) {
        const xx = kx.get(`${bx.x},${bx.y},${bx.z}`),
          gx = [bx.x * vx, bx.y * vx, bx.z * vx],
          Zx = (px, Zx, Px) => px < 0 || Zx < 0 || Px < 0 || px >= vx || Zx >= vx || Px >= vx ? cx(gx[0] + px, gx[1] + Zx, gx[2] + Px) : xx[sx(px, Zx, Px)],
          Px = `${bx.x},${bx.z}`;
        let Fx = Yx.get(Px);
        void 0 === Fx && (Fx = {
          chunkX: bx.x,
          chunkZ: bx.z,
          heights: new Int32Array(vx * vx).fill(dx),
          colours: new Uint8Array(vx * vx * 3)
        }, Yx.set(Px, Fx));
        for (let Ux = 0; Ux < vx; Ux++)
          for (let Px = 0; Px < vx; Px++)
            for (let bx = 0; bx < vx; bx++) {
              const fx = xx[sx(Ux, Px, bx)];
              if (0 === fx) continue;
              const zx = gx[0] + Ux,
                kx = gx[1] + Px,
                ax = gx[2] + bx,
                wx = px(fx);
              if (null === wx) continue;
              const Nx = bx * vx + Ux;
              kx > Fx.heights[Nx] && (Fx.heights[Nx] = kx, Fx.colours.set(wx, 3 * Nx));
              !hx(fx) && (hx(Zx(Ux + 1, Px, bx)) || hx(Zx(Ux - 1, Px, bx)) || hx(Zx(Ux, Px + 1, bx)) || hx(Zx(Ux, Px - 1, bx)) || hx(Zx(Ux, Px, bx + 1)) || hx(Zx(Ux, Px, bx - 1))) && (qx.push(zx, kx, ax), nx.push(wx[0], wx[1], wx[2]))
            }
        Ux % Ix === Ix - 1 && await ox()
      }
      if (0 === qx.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: Px.name,
        surface: {
          positions: Int32Array.from(qx),
          colours: Uint8Array.from(nx),
          count: qx.length / 3
        },
        columnTops: [...Yx.values()]
      }
    }

    function hx(xx) {
      if (0 === xx) return !0;
      const px = fx.i[xx];
      return void 0 === px || px.Jw || px.transTex || !1 === px.solid
    }

    function nx(xx) {
      let px = 1 / 0,
        gx = -1 / 0,
        Zx = 1 / 0,
        Px = -1 / 0;
      for (const {
          chunkX: Nx,
          chunkZ: lx,
          heights: Ix
        }
        of xx) Ix.forEach(((xx, Ux) => {
        if (xx === dx) return;
        const bx = Nx * vx + Ux % vx,
          Fx = lx * vx + Math.floor(Ux / vx);
        px = Math.min(px, bx), gx = Math.max(gx, bx), Zx = Math.min(Zx, Fx), Px = Math.max(Px, Fx)
      }));
      const Ux = gx - px + 1,
        bx = Px - Zx + 1,
        Fx = Math.max(1, Math.ceil(Ux / cx), Math.ceil(bx / cx)),
        fx = Math.ceil(Ux / Fx),
        zx = Math.ceil(bx / Fx),
        kx = document.createElement("canvas");
      kx.width = fx, kx.height = zx;
      const sx = kx.getContext("2d");
      if (!sx) throw new Error("Couldn't draw the schematic from above.");
      const ax = sx.createImageData(fx, zx),
        wx = new Int32Array(fx * zx).fill(dx);
      for (const {
          chunkX: Nx,
          chunkZ: lx,
          heights: Ix,
          colours: cx
        }
        of xx) Ix.forEach(((xx, px) => {
        const Px = Nx * vx + px % vx,
          Ux = lx * vx + Math.floor(px / vx),
          bx = Math.floor((Ux - Zx) / Fx) * fx + Math.floor((gx - Px) / Fx);
        xx === dx || xx <= wx[bx] || (wx[bx] = xx, ax.data.set(cx.subarray(3 * px, 3 * px + 3), 4 * bx), ax.data[4 * bx + 3] = 255)
      }));
      return sx.putImageData(ax, 0, 0), {
        maxX: gx,
        minZ: Zx,
        width: fx * Fx,
        depth: zx * Fx,
        canvas: kx
      }
    }

    function ox() {
      return new Promise((xx => {
        setTimeout(xx, 0)
      }))
    }
  },
  43321: (xx, px, gx) => {
    gx.d(px, {
      e: () => Px
    });
    var Zx = gx(43326);
    async function Px() {
      const {
        averageColors: xx
      } = await gx.e(262).then((() => gx(37166)));
      return new Zx.c(xx)
    }
  },
  43326: (xx, px, gx) => {
    gx.d(px, {
      c: () => Fx,
      g: () => bx
    });
    var Zx = gx(11659);
    const Px = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      Ux = [150, 150, 150],
      bx = -2147483648;
    class Fx {
      constructor(xx) {
        this.averages = xx, this.byId = new Map
      }
      get(xx) {
        var px, gx, bx, Fx, fx;
        const zx = this.byId.get(xx);
        if (void 0 !== zx) return zx;
        const kx = null !== (px = null === (gx = Zx.i[xx]) || void 0 === gx ? void 0 : gx.name) && void 0 !== px ? px : "",
          sx = kx.split("|")[0],
          ax = null !== (bx = this.averages[kx]) && void 0 !== bx ? bx : this.averages[sx],
          wx = null !== (Fx = null !== (fx = null === ax || void 0 === ax ? void 0 : ax[0]) && void 0 !== fx ? fx : Px[sx]) && void 0 !== Fx ? Fx : 0 === (null === ax || void 0 === ax ? void 0 : ax.length) ? null : Ux;
        return this.byId.set(xx, wx), wx
      }
      getDrawnIds() {
        const xx = new Uint8Array(65536);
        for (let px = 1; px < 65536; px++) void 0 !== Zx.i[px] && null !== this.get(px) && (xx[px] = 1);
        return xx
      }
      drawPixel(xx, px, gx, Zx, Px, Ux) {
        const Fx = function(xx, px, gx) {
            const Zx = xx - px + (xx - gx);
            return Math.max(.65, Math.min(1.2, .97 + .055 * Zx))
          }(Zx, Px === bx ? Zx : Px, Ux === bx ? Zx : Ux),
          fx = this.get(gx);
        xx[px] = fx[0] * Fx, xx[px + 1] = fx[1] * Fx, xx[px + 2] = fx[2] * Fx, xx[px + 3] = 255
      }
    }
  },
  11772: (xx, px, gx) => {
    gx.d(px, {
      e: () => Px,
      g: () => Ux
    });
    var Zx = gx(11705);
    const Px = "Air",
      Ux = Object.freeze(new Zx.e(Px, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);