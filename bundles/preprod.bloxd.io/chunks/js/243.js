export const id = 243;
export const ids = [243];
export const modules = {
  41321: (xx, Ex, Hx) => {
    var Kx = Hx(41323);

    function rx(xx) {
      for (var Ex, Hx, rx = 0, vx = xx.length, Bx = 0; Bx < xx.length;) {
        for (Ex = xx[Bx], Hx = 0; Bx < vx && xx[Bx] === Ex;) ++Bx, ++Hx;
        rx += Kx.log2(Hx) / 7 | 0, rx += Kx.log2(Ex >>> 0) / 7 | 0, rx += 2
      }
      return rx
    }
    Ex.size = rx, Ex.encode = function(xx, Ex) {
      Ex || (Ex = new Uint8Array(rx(xx)));
      for (var Hx, Kx, vx = 0, Bx = Ex.length, ox = 0; ox < xx.length;) {
        for (Hx = xx[ox], Kx = 0; ox < xx.length && xx[ox] === Hx;) ++ox, ++Kx;
        for (; vx < Bx && Kx >= 128;) Ex[vx++] = 128 + (127 & Kx), Kx >>>= 7;
        if (vx >= Bx) throw new Error("RLE buffer overflow");
        for (Ex[vx++] = Kx, Hx >>>= 0; vx < Bx && Hx >= 128;) Ex[vx++] = 128 + (127 & Hx), Hx >>>= 7;
        if (vx >= Bx) throw new Error("RLE buffer overflow");
        Ex[vx++] = Hx
      }
      return Ex
    }, Ex.decode = function(xx, Ex) {
      for (var Hx, Kx, rx, vx, Bx = Ex.length, ox = xx.length, fx = 0, cx = 0; cx < ox;) {
        for (Hx = 0, Kx = 0; cx < ox && xx[cx] >= 128;) Hx += (127 & xx[cx++]) << Kx, Kx += 7;
        if (Hx += xx[cx++] << Kx, cx >= ox) throw new Error("RLE buffer underrun");
        if (fx + Hx > Bx) throw new Error("Chunk buffer overflow");
        for (rx = 0, Kx = 0; cx < ox && xx[cx] >= 128;) rx += (127 & xx[cx++]) << Kx, Kx += 7;
        if (cx >= ox) throw new Error("RLE buffer underrun");
        for (rx += xx[cx++] << Kx, vx = 0; vx < Hx; ++vx) Ex[fx++] = rx
      }
      return Ex
    }
  },
  41323: (xx, Ex) => {
    function Hx(xx) {
      var Ex = 32;
      return (xx &= -xx) && Ex--, 65535 & xx && (Ex -= 16), 16711935 & xx && (Ex -= 8), 252645135 & xx && (Ex -= 4), 858993459 & xx && (Ex -= 2), 1431655765 & xx && (Ex -= 1), Ex
    }
    Ex.INT_BITS = 32, Ex.INT_MAX = 2147483647, Ex.INT_MIN = -1 << 31, Ex.sign = function(xx) {
      return (xx > 0) - (xx < 0)
    }, Ex.abs = function(xx) {
      var Ex = xx >> 31;
      return (xx ^ Ex) - Ex
    }, Ex.min = function(xx, Ex) {
      return Ex ^ (xx ^ Ex) & -(xx < Ex)
    }, Ex.max = function(xx, Ex) {
      return xx ^ (xx ^ Ex) & -(xx < Ex)
    }, Ex.isPow2 = function(xx) {
      return !(xx & xx - 1) && !!xx
    }, Ex.log2 = function(xx) {
      var Ex, Hx;
      return Ex = (xx > 65535) << 4, Ex |= Hx = ((xx >>>= Ex) > 255) << 3, Ex |= Hx = ((xx >>>= Hx) > 15) << 2, (Ex |= Hx = ((xx >>>= Hx) > 3) << 1) | (xx >>>= Hx) >> 1
    }, Ex.log10 = function(xx) {
      return xx >= 1e9 ? 9 : xx >= 1e8 ? 8 : xx >= 1e7 ? 7 : xx >= 1e6 ? 6 : xx >= 1e5 ? 5 : xx >= 1e4 ? 4 : xx >= 1e3 ? 3 : xx >= 100 ? 2 : xx >= 10 ? 1 : 0
    }, Ex.popCount = function(xx) {
      return 16843009 * ((xx = (858993459 & (xx -= xx >>> 1 & 1431655765)) + (xx >>> 2 & 858993459)) + (xx >>> 4) & 252645135) >>> 24
    }, Ex.countTrailingZeros = Hx, Ex.nextPow2 = function(xx) {
      return xx += 0 === xx, --xx, xx |= xx >>> 1, xx |= xx >>> 2, xx |= xx >>> 4, xx |= xx >>> 8, (xx |= xx >>> 16) + 1
    }, Ex.prevPow2 = function(xx) {
      return xx |= xx >>> 1, xx |= xx >>> 2, xx |= xx >>> 4, xx |= xx >>> 8, (xx |= xx >>> 16) - (xx >>> 1)
    }, Ex.parity = function(xx) {
      return xx ^= xx >>> 16, xx ^= xx >>> 8, xx ^= xx >>> 4, 27030 >>> (xx &= 15) & 1
    };
    var Kx = new Array(256);
    ! function(xx) {
      for (var Ex = 0; Ex < 256; ++Ex) {
        var Hx = Ex,
          Kx = Ex,
          rx = 7;
        for (Hx >>>= 1; Hx; Hx >>>= 1) Kx <<= 1, Kx |= 1 & Hx, --rx;
        xx[Ex] = Kx << rx & 255
      }
    }(Kx), Ex.reverse = function(xx) {
      return Kx[255 & xx] << 24 | Kx[xx >>> 8 & 255] << 16 | Kx[xx >>> 16 & 255] << 8 | Kx[xx >>> 24 & 255]
    }, Ex.interleave2 = function(xx, Ex) {
      return (xx = 1431655765 & ((xx = 858993459 & ((xx = 252645135 & ((xx = 16711935 & ((xx &= 65535) | xx << 8)) | xx << 4)) | xx << 2)) | xx << 1)) | (Ex = 1431655765 & ((Ex = 858993459 & ((Ex = 252645135 & ((Ex = 16711935 & ((Ex &= 65535) | Ex << 8)) | Ex << 4)) | Ex << 2)) | Ex << 1)) << 1
    }, Ex.deinterleave2 = function(xx, Ex) {
      return (xx = 65535 & ((xx = 16711935 & ((xx = 252645135 & ((xx = 858993459 & ((xx = xx >>> Ex & 1431655765) | xx >>> 1)) | xx >>> 2)) | xx >>> 4)) | xx >>> 16)) << 16 >> 16
    }, Ex.interleave3 = function(xx, Ex, Hx) {
      return xx = 1227133513 & ((xx = 3272356035 & ((xx = 251719695 & ((xx = 4278190335 & ((xx &= 1023) | xx << 16)) | xx << 8)) | xx << 4)) | xx << 2), (xx |= (Ex = 1227133513 & ((Ex = 3272356035 & ((Ex = 251719695 & ((Ex = 4278190335 & ((Ex &= 1023) | Ex << 16)) | Ex << 8)) | Ex << 4)) | Ex << 2)) << 1) | (Hx = 1227133513 & ((Hx = 3272356035 & ((Hx = 251719695 & ((Hx = 4278190335 & ((Hx &= 1023) | Hx << 16)) | Hx << 8)) | Hx << 4)) | Hx << 2)) << 2
    }, Ex.deinterleave3 = function(xx, Ex) {
      return (xx = 1023 & ((xx = 4278190335 & ((xx = 251719695 & ((xx = 3272356035 & ((xx = xx >>> Ex & 1227133513) | xx >>> 2)) | xx >>> 4)) | xx >>> 8)) | xx >>> 16)) << 22 >> 22
    }, Ex.nextCombination = function(xx) {
      var Ex = xx | xx - 1;
      return Ex + 1 | (~Ex & -~Ex) - 1 >>> Hx(xx) + 1
    }
  },
  41315: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      emptyColumnHeight: () => Gx,
      loadHeatmapSchematic: () => ux,
      readSchematicBlocks: () => ax
    });
    var Kx = Hx(3218),
      rx = Hx.n(Kx),
      vx = Hx(3181),
      Bx = Hx(41321),
      ox = Hx(873),
      fx = Hx(12047),
      cx = Hx(41332);
    const Tx = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      px = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: Tx
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: Tx
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...Tx, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      hx = rx().Type.forSchema({
        type: "record",
        fields: px
      }),
      Px = rx().Type.forSchema({
        type: "record",
        fields: [...px, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...Tx, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: Tx
          }
        }]
      }),
      Zx = 2,
      jx = 6,
      Yx = 16,
      Sx = 4096,
      dx = ox.f.lp,
      Gx = -2147483648;
    async function ux(xx) {
      const Ex = await (0, cx.e)(),
        Hx = await ax(new Uint8Array(await xx.arrayBuffer()), (xx => Ex.get(xx)));
      return {
        surface: Hx.surface,
        topDown: tx(Hx.columnTops)
      }
    }
    async function ax(xx, Ex) {
      var Hx;
      if (xx.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const Kx = new DataView(xx.buffer, xx.byteOffset, xx.byteLength).getUint32(0, !0);
      if (Kx > jx) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const rx = (Kx >= Zx ? Px : hx).decode(vx.Rp.from(xx.subarray(4)), 0).value;
      if (!rx) throw new Error("The file isn't a schematic.");
      if (0 === rx.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const ox = null !== (Hx = rx.pasteOffset) && void 0 !== Hx ? Hx : {
          x: 0,
          y: 0,
          z: 0
        },
        fx = [ox.x, ox.y, ox.z].map((xx => Math.floor(xx / dx))),
        cx = rx.chunkData.map((xx => ({
          x: xx.x + fx[0],
          y: xx.y + fx[1],
          z: xx.z + fx[2],
          rle: xx.rle
        }))),
        Tx = new Map;
      for (const [vx, hx] of cx.entries()) {
        const xx = new Uint16Array(dx ** 3);
        Bx.decode(hx.rle, xx), Tx.set(`${hx.x},${hx.y},${hx.z}`, xx), vx % Yx === Yx - 1 && await Ax()
      }
      const px = (xx, Ex, Hx) => xx * dx * dx + Ex * dx + Hx,
        Sx = (xx, Ex, Hx) => {
          var Kx, rx;
          const vx = Math.floor(xx / dx),
            Bx = Math.floor(Ex / dx),
            ox = Math.floor(Hx / dx);
          return null !== (Kx = null === (rx = Tx.get(`${vx},${Bx},${ox}`)) || void 0 === rx ? void 0 : rx[px(xx - vx * dx, Ex - Bx * dx, Hx - ox * dx)]) && void 0 !== Kx ? Kx : 0
        },
        ux = new Map,
        ax = [],
        tx = [];
      for (const [vx, Bx] of cx.entries()) {
        const xx = Tx.get(`${Bx.x},${Bx.y},${Bx.z}`),
          Hx = [Bx.x * dx, Bx.y * dx, Bx.z * dx],
          Kx = (Ex, Kx, rx) => Ex < 0 || Kx < 0 || rx < 0 || Ex >= dx || Kx >= dx || rx >= dx ? Sx(Hx[0] + Ex, Hx[1] + Kx, Hx[2] + rx) : xx[px(Ex, Kx, rx)],
          rx = `${Bx.x},${Bx.z}`;
        let ox = ux.get(rx);
        void 0 === ox && (ox = {
          chunkX: Bx.x,
          chunkZ: Bx.z,
          heights: new Int32Array(dx * dx).fill(Gx),
          colours: new Uint8Array(dx * dx * 3)
        }, ux.set(rx, ox));
        for (let vx = 0; vx < dx; vx++)
          for (let rx = 0; rx < dx; rx++)
            for (let Bx = 0; Bx < dx; Bx++) {
              const fx = xx[px(vx, rx, Bx)];
              if (0 === fx) continue;
              const cx = Hx[0] + vx,
                Tx = Hx[1] + rx,
                hx = Hx[2] + Bx,
                Px = Ex(fx);
              if (null === Px) continue;
              const Zx = Bx * dx + vx;
              Tx > ox.heights[Zx] && (ox.heights[Zx] = Tx, ox.colours.set(Px, 3 * Zx));
              !Rx(fx) && (Rx(Kx(vx + 1, rx, Bx)) || Rx(Kx(vx - 1, rx, Bx)) || Rx(Kx(vx, rx + 1, Bx)) || Rx(Kx(vx, rx - 1, Bx)) || Rx(Kx(vx, rx, Bx + 1)) || Rx(Kx(vx, rx, Bx - 1))) && (ax.push(cx, Tx, hx), tx.push(Px[0], Px[1], Px[2]))
            }
        vx % Yx === Yx - 1 && await Ax()
      }
      if (0 === ax.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: rx.name,
        surface: {
          positions: Int32Array.from(ax),
          colours: Uint8Array.from(tx),
          count: ax.length / 3
        },
        columnTops: [...ux.values()]
      }
    }

    function Rx(xx) {
      if (0 === xx) return !0;
      const Ex = fx.h[xx];
      return void 0 === Ex || Ex.Th || Ex.transTex || !1 === Ex.solid
    }

    function tx(xx) {
      let Ex = 1 / 0,
        Hx = -1 / 0,
        Kx = 1 / 0,
        rx = -1 / 0;
      for (const {
          chunkX: Zx,
          chunkZ: jx,
          heights: Yx
        }
        of xx) Yx.forEach(((xx, vx) => {
        if (xx === Gx) return;
        const Bx = Zx * dx + vx % dx,
          ox = jx * dx + Math.floor(vx / dx);
        Ex = Math.min(Ex, Bx), Hx = Math.max(Hx, Bx), Kx = Math.min(Kx, ox), rx = Math.max(rx, ox)
      }));
      const vx = Hx - Ex + 1,
        Bx = rx - Kx + 1,
        ox = Math.max(1, Math.ceil(vx / Sx), Math.ceil(Bx / Sx)),
        fx = Math.ceil(vx / ox),
        cx = Math.ceil(Bx / ox),
        Tx = document.createElement("canvas");
      Tx.width = fx, Tx.height = cx;
      const px = Tx.getContext("2d");
      if (!px) throw new Error("Couldn't draw the schematic from above.");
      const hx = px.createImageData(fx, cx),
        Px = new Int32Array(fx * cx).fill(Gx);
      for (const {
          chunkX: Zx,
          chunkZ: jx,
          heights: Yx,
          colours: Sx
        }
        of xx) Yx.forEach(((xx, Ex) => {
        const rx = Zx * dx + Ex % dx,
          vx = jx * dx + Math.floor(Ex / dx),
          Bx = Math.floor((vx - Kx) / ox) * fx + Math.floor((Hx - rx) / ox);
        xx === Gx || xx <= Px[Bx] || (Px[Bx] = xx, hx.data.set(Sx.subarray(3 * Ex, 3 * Ex + 3), 4 * Bx), hx.data[4 * Bx + 3] = 255)
      }));
      return px.putImageData(hx, 0, 0), {
        maxX: Hx,
        minZ: Kx,
        width: fx * ox,
        depth: cx * ox,
        canvas: Tx
      }
    }

    function Ax() {
      return new Promise((xx => {
        setTimeout(xx, 0)
      }))
    }
  },
  41332: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => rx
    });
    var Kx = Hx(41335);
    async function rx() {
      const {
        averageColors: xx
      } = await Hx.e(10).then((() => Hx(37714)));
      return new Kx.b(xx)
    }
  },
  41335: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => ox,
      c: () => Bx
    });
    var Kx = Hx(12047);
    const rx = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      vx = [150, 150, 150],
      Bx = -2147483648;
    class ox {
      constructor(xx) {
        this.averages = xx, this.byId = new Map
      }
      get(xx) {
        var Ex, Hx, Bx, ox, fx;
        const cx = this.byId.get(xx);
        if (void 0 !== cx) return cx;
        const Tx = null !== (Ex = null === (Hx = Kx.h[xx]) || void 0 === Hx ? void 0 : Hx.name) && void 0 !== Ex ? Ex : "",
          px = Tx.split("|")[0],
          hx = null !== (Bx = this.averages[Tx]) && void 0 !== Bx ? Bx : this.averages[px],
          Px = null !== (ox = null !== (fx = null === hx || void 0 === hx ? void 0 : hx[0]) && void 0 !== fx ? fx : rx[px]) && void 0 !== ox ? ox : 0 === (null === hx || void 0 === hx ? void 0 : hx.length) ? null : vx;
        return this.byId.set(xx, Px), Px
      }
      getDrawnIds() {
        const xx = new Uint8Array(65536);
        for (let Ex = 1; Ex < 65536; Ex++) void 0 !== Kx.h[Ex] && null !== this.get(Ex) && (xx[Ex] = 1);
        return xx
      }
      drawPixel(xx, Ex, Hx, Kx, rx, vx) {
        const ox = function(xx, Ex, Hx) {
            const Kx = xx - Ex + (xx - Hx);
            return Math.max(.65, Math.min(1.2, .97 + .055 * Kx))
          }(Kx, rx === Bx ? Kx : rx, vx === Bx ? Kx : vx),
          fx = this.get(Hx);
        xx[Ex] = fx[0] * ox, xx[Ex + 1] = fx[1] * ox, xx[Ex + 2] = fx[2] * ox, xx[Ex + 3] = 255
      }
    }
  },
  12183: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => rx,
      h: () => vx
    });
    var Kx = Hx(12101);
    const rx = "Air",
      vx = Object.freeze(new Kx.g(rx, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);