export const id = 214;
export const ids = [214];
export const modules = {
  40081: (xx, Hx, Ox) => {
    var rx = Ox(40083);

    function Kx(xx) {
      for (var Hx, Ox, Kx = 0, hx = xx.length, cx = 0; cx < xx.length;) {
        for (Hx = xx[cx], Ox = 0; cx < hx && xx[cx] === Hx;) ++cx, ++Ox;
        Kx += rx.log2(Ox) / 7 | 0, Kx += rx.log2(Hx >>> 0) / 7 | 0, Kx += 2
      }
      return Kx
    }
    Hx.size = Kx, Hx.encode = function(xx, Hx) {
      Hx || (Hx = new Uint8Array(Kx(xx)));
      for (var Ox, rx, hx = 0, cx = Hx.length, Jx = 0; Jx < xx.length;) {
        for (Ox = xx[Jx], rx = 0; Jx < xx.length && xx[Jx] === Ox;) ++Jx, ++rx;
        for (; hx < cx && rx >= 128;) Hx[hx++] = 128 + (127 & rx), rx >>>= 7;
        if (hx >= cx) throw new Error("RLE buffer overflow");
        for (Hx[hx++] = rx, Ox >>>= 0; hx < cx && Ox >= 128;) Hx[hx++] = 128 + (127 & Ox), Ox >>>= 7;
        if (hx >= cx) throw new Error("RLE buffer overflow");
        Hx[hx++] = Ox
      }
      return Hx
    }, Hx.decode = function(xx, Hx) {
      for (var Ox, rx, Kx, hx, cx = Hx.length, Jx = xx.length, tx = 0, Sx = 0; Sx < Jx;) {
        for (Ox = 0, rx = 0; Sx < Jx && xx[Sx] >= 128;) Ox += (127 & xx[Sx++]) << rx, rx += 7;
        if (Ox += xx[Sx++] << rx, Sx >= Jx) throw new Error("RLE buffer underrun");
        if (tx + Ox > cx) throw new Error("Chunk buffer overflow");
        for (Kx = 0, rx = 0; Sx < Jx && xx[Sx] >= 128;) Kx += (127 & xx[Sx++]) << rx, rx += 7;
        if (Sx >= Jx) throw new Error("RLE buffer underrun");
        for (Kx += xx[Sx++] << rx, hx = 0; hx < Ox; ++hx) Hx[tx++] = Kx
      }
      return Hx
    }
  },
  40083: (xx, Hx) => {
    function Ox(xx) {
      var Hx = 32;
      return (xx &= -xx) && Hx--, 65535 & xx && (Hx -= 16), 16711935 & xx && (Hx -= 8), 252645135 & xx && (Hx -= 4), 858993459 & xx && (Hx -= 2), 1431655765 & xx && (Hx -= 1), Hx
    }
    Hx.INT_BITS = 32, Hx.INT_MAX = 2147483647, Hx.INT_MIN = -1 << 31, Hx.sign = function(xx) {
      return (xx > 0) - (xx < 0)
    }, Hx.abs = function(xx) {
      var Hx = xx >> 31;
      return (xx ^ Hx) - Hx
    }, Hx.min = function(xx, Hx) {
      return Hx ^ (xx ^ Hx) & -(xx < Hx)
    }, Hx.max = function(xx, Hx) {
      return xx ^ (xx ^ Hx) & -(xx < Hx)
    }, Hx.isPow2 = function(xx) {
      return !(xx & xx - 1) && !!xx
    }, Hx.log2 = function(xx) {
      var Hx, Ox;
      return Hx = (xx > 65535) << 4, Hx |= Ox = ((xx >>>= Hx) > 255) << 3, Hx |= Ox = ((xx >>>= Ox) > 15) << 2, (Hx |= Ox = ((xx >>>= Ox) > 3) << 1) | (xx >>>= Ox) >> 1
    }, Hx.log10 = function(xx) {
      return xx >= 1e9 ? 9 : xx >= 1e8 ? 8 : xx >= 1e7 ? 7 : xx >= 1e6 ? 6 : xx >= 1e5 ? 5 : xx >= 1e4 ? 4 : xx >= 1e3 ? 3 : xx >= 100 ? 2 : xx >= 10 ? 1 : 0
    }, Hx.popCount = function(xx) {
      return 16843009 * ((xx = (858993459 & (xx -= xx >>> 1 & 1431655765)) + (xx >>> 2 & 858993459)) + (xx >>> 4) & 252645135) >>> 24
    }, Hx.countTrailingZeros = Ox, Hx.nextPow2 = function(xx) {
      return xx += 0 === xx, --xx, xx |= xx >>> 1, xx |= xx >>> 2, xx |= xx >>> 4, xx |= xx >>> 8, (xx |= xx >>> 16) + 1
    }, Hx.prevPow2 = function(xx) {
      return xx |= xx >>> 1, xx |= xx >>> 2, xx |= xx >>> 4, xx |= xx >>> 8, (xx |= xx >>> 16) - (xx >>> 1)
    }, Hx.parity = function(xx) {
      return xx ^= xx >>> 16, xx ^= xx >>> 8, xx ^= xx >>> 4, 27030 >>> (xx &= 15) & 1
    };
    var rx = new Array(256);
    ! function(xx) {
      for (var Hx = 0; Hx < 256; ++Hx) {
        var Ox = Hx,
          rx = Hx,
          Kx = 7;
        for (Ox >>>= 1; Ox; Ox >>>= 1) rx <<= 1, rx |= 1 & Ox, --Kx;
        xx[Hx] = rx << Kx & 255
      }
    }(rx), Hx.reverse = function(xx) {
      return rx[255 & xx] << 24 | rx[xx >>> 8 & 255] << 16 | rx[xx >>> 16 & 255] << 8 | rx[xx >>> 24 & 255]
    }, Hx.interleave2 = function(xx, Hx) {
      return (xx = 1431655765 & ((xx = 858993459 & ((xx = 252645135 & ((xx = 16711935 & ((xx &= 65535) | xx << 8)) | xx << 4)) | xx << 2)) | xx << 1)) | (Hx = 1431655765 & ((Hx = 858993459 & ((Hx = 252645135 & ((Hx = 16711935 & ((Hx &= 65535) | Hx << 8)) | Hx << 4)) | Hx << 2)) | Hx << 1)) << 1
    }, Hx.deinterleave2 = function(xx, Hx) {
      return (xx = 65535 & ((xx = 16711935 & ((xx = 252645135 & ((xx = 858993459 & ((xx = xx >>> Hx & 1431655765) | xx >>> 1)) | xx >>> 2)) | xx >>> 4)) | xx >>> 16)) << 16 >> 16
    }, Hx.interleave3 = function(xx, Hx, Ox) {
      return xx = 1227133513 & ((xx = 3272356035 & ((xx = 251719695 & ((xx = 4278190335 & ((xx &= 1023) | xx << 16)) | xx << 8)) | xx << 4)) | xx << 2), (xx |= (Hx = 1227133513 & ((Hx = 3272356035 & ((Hx = 251719695 & ((Hx = 4278190335 & ((Hx &= 1023) | Hx << 16)) | Hx << 8)) | Hx << 4)) | Hx << 2)) << 1) | (Ox = 1227133513 & ((Ox = 3272356035 & ((Ox = 251719695 & ((Ox = 4278190335 & ((Ox &= 1023) | Ox << 16)) | Ox << 8)) | Ox << 4)) | Ox << 2)) << 2
    }, Hx.deinterleave3 = function(xx, Hx) {
      return (xx = 1023 & ((xx = 4278190335 & ((xx = 251719695 & ((xx = 3272356035 & ((xx = xx >>> Hx & 1227133513) | xx >>> 2)) | xx >>> 4)) | xx >>> 8)) | xx >>> 16)) << 22 >> 22
    }, Hx.nextCombination = function(xx) {
      var Hx = xx | xx - 1;
      return Hx + 1 | (~Hx & -~Hx) - 1 >>> Ox(xx) + 1
    }
  },
  42516: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      emptyColumnHeight: () => Tx,
      loadHeatmapSchematic: () => ax,
      readSchematicBlocks: () => Px
    });
    var rx = Ox(2762),
      Kx = Ox.n(rx),
      hx = Ox(2722),
      cx = Ox(40081),
      Jx = Ox(212),
      tx = Ox(10785),
      Sx = Ox(41868);
    const Dx = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      ox = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: Dx
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: Dx
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...Dx, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      ix = Kx().Type.forSchema({
        type: "record",
        fields: ox
      }),
      Xx = Kx().Type.forSchema({
        type: "record",
        fields: [...ox, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...Dx, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: Dx
          }
        }]
      }),
      Ix = 2,
      jx = 6,
      Nx = 16,
      Ax = 4096,
      fx = Jx.i.Ro,
      Tx = -2147483648;
    async function ax(xx) {
      const Hx = await (0, Sx.e)(),
        Ox = await Px(new Uint8Array(await xx.arrayBuffer()), (xx => Hx.get(xx)));
      return {
        surface: Ox.surface,
        topDown: Wx(Ox.columnTops)
      }
    }
    async function Px(xx, Hx) {
      var Ox;
      if (xx.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const rx = new DataView(xx.buffer, xx.byteOffset, xx.byteLength).getUint32(0, !0);
      if (rx > jx) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const Kx = (rx >= Ix ? Xx : ix).decode(hx.Po.from(xx.subarray(4)), 0).value;
      if (!Kx) throw new Error("The file isn't a schematic.");
      if (0 === Kx.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const Jx = null !== (Ox = Kx.pasteOffset) && void 0 !== Ox ? Ox : {
          x: 0,
          y: 0,
          z: 0
        },
        tx = [Jx.x, Jx.y, Jx.z].map((xx => Math.floor(xx / fx))),
        Sx = Kx.chunkData.map((xx => ({
          x: xx.x + tx[0],
          y: xx.y + tx[1],
          z: xx.z + tx[2],
          rle: xx.rle
        }))),
        Dx = new Map;
      for (const [hx, ix] of Sx.entries()) {
        const xx = new Uint16Array(fx ** 3);
        cx.decode(ix.rle, xx), Dx.set(`${ix.x},${ix.y},${ix.z}`, xx), hx % Nx === Nx - 1 && await Yx()
      }
      const ox = (xx, Hx, Ox) => xx * fx * fx + Hx * fx + Ox,
        Ax = (xx, Hx, Ox) => {
          var rx, Kx;
          const hx = Math.floor(xx / fx),
            cx = Math.floor(Hx / fx),
            Jx = Math.floor(Ox / fx);
          return null !== (rx = null === (Kx = Dx.get(`${hx},${cx},${Jx}`)) || void 0 === Kx ? void 0 : Kx[ox(xx - hx * fx, Hx - cx * fx, Ox - Jx * fx)]) && void 0 !== rx ? rx : 0
        },
        ax = new Map,
        Px = [],
        Wx = [];
      for (const [hx, cx] of Sx.entries()) {
        const xx = Dx.get(`${cx.x},${cx.y},${cx.z}`),
          Ox = [cx.x * fx, cx.y * fx, cx.z * fx],
          rx = (Hx, rx, Kx) => Hx < 0 || rx < 0 || Kx < 0 || Hx >= fx || rx >= fx || Kx >= fx ? Ax(Ox[0] + Hx, Ox[1] + rx, Ox[2] + Kx) : xx[ox(Hx, rx, Kx)],
          Kx = `${cx.x},${cx.z}`;
        let Jx = ax.get(Kx);
        void 0 === Jx && (Jx = {
          chunkX: cx.x,
          chunkZ: cx.z,
          heights: new Int32Array(fx * fx).fill(Tx),
          colours: new Uint8Array(fx * fx * 3)
        }, ax.set(Kx, Jx));
        for (let hx = 0; hx < fx; hx++)
          for (let Kx = 0; Kx < fx; Kx++)
            for (let cx = 0; cx < fx; cx++) {
              const tx = xx[ox(hx, Kx, cx)];
              if (0 === tx) continue;
              const Sx = Ox[0] + hx,
                Dx = Ox[1] + Kx,
                ix = Ox[2] + cx,
                Xx = Hx(tx);
              if (null === Xx) continue;
              const Ix = cx * fx + hx;
              Dx > Jx.heights[Ix] && (Jx.heights[Ix] = Dx, Jx.colours.set(Xx, 3 * Ix));
              !zx(tx) && (zx(rx(hx + 1, Kx, cx)) || zx(rx(hx - 1, Kx, cx)) || zx(rx(hx, Kx + 1, cx)) || zx(rx(hx, Kx - 1, cx)) || zx(rx(hx, Kx, cx + 1)) || zx(rx(hx, Kx, cx - 1))) && (Px.push(Sx, Dx, ix), Wx.push(Xx[0], Xx[1], Xx[2]))
            }
        hx % Nx === Nx - 1 && await Yx()
      }
      if (0 === Px.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: Kx.name,
        surface: {
          positions: Int32Array.from(Px),
          colours: Uint8Array.from(Wx),
          count: Px.length / 3
        },
        columnTops: [...ax.values()]
      }
    }

    function zx(xx) {
      if (0 === xx) return !0;
      const Hx = tx.i[xx];
      return void 0 === Hx || Hx.kX || Hx.transTex || !1 === Hx.solid
    }

    function Wx(xx) {
      let Hx = 1 / 0,
        Ox = -1 / 0,
        rx = 1 / 0,
        Kx = -1 / 0;
      for (const {
          chunkX: Ix,
          chunkZ: jx,
          heights: Nx
        }
        of xx) Nx.forEach(((xx, hx) => {
        if (xx === Tx) return;
        const cx = Ix * fx + hx % fx,
          Jx = jx * fx + Math.floor(hx / fx);
        Hx = Math.min(Hx, cx), Ox = Math.max(Ox, cx), rx = Math.min(rx, Jx), Kx = Math.max(Kx, Jx)
      }));
      const hx = Ox - Hx + 1,
        cx = Kx - rx + 1,
        Jx = Math.max(1, Math.ceil(hx / Ax), Math.ceil(cx / Ax)),
        tx = Math.ceil(hx / Jx),
        Sx = Math.ceil(cx / Jx),
        Dx = document.createElement("canvas");
      Dx.width = tx, Dx.height = Sx;
      const ox = Dx.getContext("2d");
      if (!ox) throw new Error("Couldn't draw the schematic from above.");
      const ix = ox.createImageData(tx, Sx),
        Xx = new Int32Array(tx * Sx).fill(Tx);
      for (const {
          chunkX: Ix,
          chunkZ: jx,
          heights: Nx,
          colours: Ax
        }
        of xx) Nx.forEach(((xx, Hx) => {
        const Kx = Ix * fx + Hx % fx,
          hx = jx * fx + Math.floor(Hx / fx),
          cx = Math.floor((hx - rx) / Jx) * tx + Math.floor((Ox - Kx) / Jx);
        xx === Tx || xx <= Xx[cx] || (Xx[cx] = xx, ix.data.set(Ax.subarray(3 * Hx, 3 * Hx + 3), 4 * cx), ix.data[4 * cx + 3] = 255)
      }));
      return ox.putImageData(ix, 0, 0), {
        maxX: Ox,
        minZ: rx,
        width: tx * Jx,
        depth: Sx * Jx,
        canvas: Dx
      }
    }

    function Yx() {
      return new Promise((xx => {
        setTimeout(xx, 0)
      }))
    }
  },
  41868: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Kx
    });
    var rx = Ox(41874);
    async function Kx() {
      const {
        averageColors: xx
      } = await Ox.e(239).then((() => Ox(36166)));
      return new rx.e(xx)
    }
  },
  41874: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Jx,
      h: () => cx
    });
    var rx = Ox(10785);
    const Kx = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      hx = [150, 150, 150],
      cx = -2147483648;
    class Jx {
      constructor(xx) {
        this.averages = xx, this.byId = new Map
      }
      get(xx) {
        var Hx, Ox, cx, Jx, tx;
        const Sx = this.byId.get(xx);
        if (void 0 !== Sx) return Sx;
        const Dx = null !== (Hx = null === (Ox = rx.i[xx]) || void 0 === Ox ? void 0 : Ox.name) && void 0 !== Hx ? Hx : "",
          ox = Dx.split("|")[0],
          ix = null !== (cx = this.averages[Dx]) && void 0 !== cx ? cx : this.averages[ox],
          Xx = null !== (Jx = null !== (tx = null === ix || void 0 === ix ? void 0 : ix[0]) && void 0 !== tx ? tx : Kx[ox]) && void 0 !== Jx ? Jx : 0 === (null === ix || void 0 === ix ? void 0 : ix.length) ? null : hx;
        return this.byId.set(xx, Xx), Xx
      }
      getDrawnIds() {
        const xx = new Uint8Array(65536);
        for (let Hx = 1; Hx < 65536; Hx++) void 0 !== rx.i[Hx] && null !== this.get(Hx) && (xx[Hx] = 1);
        return xx
      }
      drawPixel(xx, Hx, Ox, rx, Kx, hx) {
        const Jx = function(xx, Hx, Ox) {
            const rx = xx - Hx + (xx - Ox);
            return Math.max(.65, Math.min(1.2, .97 + .055 * rx))
          }(rx, Kx === cx ? rx : Kx, hx === cx ? rx : hx),
          tx = this.get(Ox);
        xx[Hx] = tx[0] * Jx, xx[Hx + 1] = tx[1] * Jx, xx[Hx + 2] = tx[2] * Jx, xx[Hx + 3] = 255
      }
    }
  },
  10872: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Kx,
      g: () => hx
    });
    var rx = Ox(10824);
    const Kx = "Air",
      hx = Object.freeze(new rx.f(Kx, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);