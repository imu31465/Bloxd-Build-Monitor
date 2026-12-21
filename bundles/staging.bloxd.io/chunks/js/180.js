export const id = 180;
export const ids = [180];
export const modules = {
  43129: (kk, Rk, jk) => {
    var rk = jk(43138);

    function Yk(kk) {
      for (var Rk, jk, Yk = 0, Qk = kk.length, wk = 0; wk < kk.length;) {
        for (Rk = kk[wk], jk = 0; wk < Qk && kk[wk] === Rk;) ++wk, ++jk;
        Yk += rk.log2(jk) / 7 | 0, Yk += rk.log2(Rk >>> 0) / 7 | 0, Yk += 2
      }
      return Yk
    }
    Rk.size = Yk, Rk.encode = function(kk, Rk) {
      Rk || (Rk = new Uint8Array(Yk(kk)));
      for (var jk, rk, Qk = 0, wk = Rk.length, Tk = 0; Tk < kk.length;) {
        for (jk = kk[Tk], rk = 0; Tk < kk.length && kk[Tk] === jk;) ++Tk, ++rk;
        for (; Qk < wk && rk >= 128;) Rk[Qk++] = 128 + (127 & rk), rk >>>= 7;
        if (Qk >= wk) throw new Error("RLE buffer overflow");
        for (Rk[Qk++] = rk, jk >>>= 0; Qk < wk && jk >= 128;) Rk[Qk++] = 128 + (127 & jk), jk >>>= 7;
        if (Qk >= wk) throw new Error("RLE buffer overflow");
        Rk[Qk++] = jk
      }
      return Rk
    }, Rk.decode = function(kk, Rk) {
      for (var jk, rk, Yk, Qk, wk = Rk.length, Tk = kk.length, ck = 0, yk = 0; yk < Tk;) {
        for (jk = 0, rk = 0; yk < Tk && kk[yk] >= 128;) jk += (127 & kk[yk++]) << rk, rk += 7;
        if (jk += kk[yk++] << rk, yk >= Tk) throw new Error("RLE buffer underrun");
        if (ck + jk > wk) throw new Error("Chunk buffer overflow");
        for (Yk = 0, rk = 0; yk < Tk && kk[yk] >= 128;) Yk += (127 & kk[yk++]) << rk, rk += 7;
        if (yk >= Tk) throw new Error("RLE buffer underrun");
        for (Yk += kk[yk++] << rk, Qk = 0; Qk < jk; ++Qk) Rk[ck++] = Yk
      }
      return Rk
    }
  },
  43138: (kk, Rk) => {
    function jk(kk) {
      var Rk = 32;
      return (kk &= -kk) && Rk--, 65535 & kk && (Rk -= 16), 16711935 & kk && (Rk -= 8), 252645135 & kk && (Rk -= 4), 858993459 & kk && (Rk -= 2), 1431655765 & kk && (Rk -= 1), Rk
    }
    Rk.INT_BITS = 32, Rk.INT_MAX = 2147483647, Rk.INT_MIN = -1 << 31, Rk.sign = function(kk) {
      return (kk > 0) - (kk < 0)
    }, Rk.abs = function(kk) {
      var Rk = kk >> 31;
      return (kk ^ Rk) - Rk
    }, Rk.min = function(kk, Rk) {
      return Rk ^ (kk ^ Rk) & -(kk < Rk)
    }, Rk.max = function(kk, Rk) {
      return kk ^ (kk ^ Rk) & -(kk < Rk)
    }, Rk.isPow2 = function(kk) {
      return !(kk & kk - 1) && !!kk
    }, Rk.log2 = function(kk) {
      var Rk, jk;
      return Rk = (kk > 65535) << 4, Rk |= jk = ((kk >>>= Rk) > 255) << 3, Rk |= jk = ((kk >>>= jk) > 15) << 2, (Rk |= jk = ((kk >>>= jk) > 3) << 1) | (kk >>>= jk) >> 1
    }, Rk.log10 = function(kk) {
      return kk >= 1e9 ? 9 : kk >= 1e8 ? 8 : kk >= 1e7 ? 7 : kk >= 1e6 ? 6 : kk >= 1e5 ? 5 : kk >= 1e4 ? 4 : kk >= 1e3 ? 3 : kk >= 100 ? 2 : kk >= 10 ? 1 : 0
    }, Rk.popCount = function(kk) {
      return 16843009 * ((kk = (858993459 & (kk -= kk >>> 1 & 1431655765)) + (kk >>> 2 & 858993459)) + (kk >>> 4) & 252645135) >>> 24
    }, Rk.countTrailingZeros = jk, Rk.nextPow2 = function(kk) {
      return kk += 0 === kk, --kk, kk |= kk >>> 1, kk |= kk >>> 2, kk |= kk >>> 4, kk |= kk >>> 8, (kk |= kk >>> 16) + 1
    }, Rk.prevPow2 = function(kk) {
      return kk |= kk >>> 1, kk |= kk >>> 2, kk |= kk >>> 4, kk |= kk >>> 8, (kk |= kk >>> 16) - (kk >>> 1)
    }, Rk.parity = function(kk) {
      return kk ^= kk >>> 16, kk ^= kk >>> 8, kk ^= kk >>> 4, 27030 >>> (kk &= 15) & 1
    };
    var rk = new Array(256);
    ! function(kk) {
      for (var Rk = 0; Rk < 256; ++Rk) {
        var jk = Rk,
          rk = Rk,
          Yk = 7;
        for (jk >>>= 1; jk; jk >>>= 1) rk <<= 1, rk |= 1 & jk, --Yk;
        kk[Rk] = rk << Yk & 255
      }
    }(rk), Rk.reverse = function(kk) {
      return rk[255 & kk] << 24 | rk[kk >>> 8 & 255] << 16 | rk[kk >>> 16 & 255] << 8 | rk[kk >>> 24 & 255]
    }, Rk.interleave2 = function(kk, Rk) {
      return (kk = 1431655765 & ((kk = 858993459 & ((kk = 252645135 & ((kk = 16711935 & ((kk &= 65535) | kk << 8)) | kk << 4)) | kk << 2)) | kk << 1)) | (Rk = 1431655765 & ((Rk = 858993459 & ((Rk = 252645135 & ((Rk = 16711935 & ((Rk &= 65535) | Rk << 8)) | Rk << 4)) | Rk << 2)) | Rk << 1)) << 1
    }, Rk.deinterleave2 = function(kk, Rk) {
      return (kk = 65535 & ((kk = 16711935 & ((kk = 252645135 & ((kk = 858993459 & ((kk = kk >>> Rk & 1431655765) | kk >>> 1)) | kk >>> 2)) | kk >>> 4)) | kk >>> 16)) << 16 >> 16
    }, Rk.interleave3 = function(kk, Rk, jk) {
      return kk = 1227133513 & ((kk = 3272356035 & ((kk = 251719695 & ((kk = 4278190335 & ((kk &= 1023) | kk << 16)) | kk << 8)) | kk << 4)) | kk << 2), (kk |= (Rk = 1227133513 & ((Rk = 3272356035 & ((Rk = 251719695 & ((Rk = 4278190335 & ((Rk &= 1023) | Rk << 16)) | Rk << 8)) | Rk << 4)) | Rk << 2)) << 1) | (jk = 1227133513 & ((jk = 3272356035 & ((jk = 251719695 & ((jk = 4278190335 & ((jk &= 1023) | jk << 16)) | jk << 8)) | jk << 4)) | jk << 2)) << 2
    }, Rk.deinterleave3 = function(kk, Rk) {
      return (kk = 1023 & ((kk = 4278190335 & ((kk = 251719695 & ((kk = 3272356035 & ((kk = kk >>> Rk & 1227133513) | kk >>> 2)) | kk >>> 4)) | kk >>> 8)) | kk >>> 16)) << 22 >> 22
    }, Rk.nextCombination = function(kk) {
      var Rk = kk | kk - 1;
      return Rk + 1 | (~Rk & -~Rk) - 1 >>> jk(kk) + 1
    }
  },
  43125: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      emptyColumnHeight: () => Ik,
      loadHeatmapSchematic: () => dk,
      readSchematicBlocks: () => lk
    });
    var rk = jk(3457),
      Yk = jk.n(rk),
      Qk = jk(3417),
      wk = jk(43129),
      Tk = jk(933),
      ck = jk(9674),
      yk = jk(43145);
    const Uk = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      Ak = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: Uk
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: Uk
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...Uk, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      Ck = Yk().Type.forSchema({
        type: "record",
        fields: Ak
      }),
      Ek = Yk().Type.forSchema({
        type: "record",
        fields: [...Ak, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...Uk, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: Uk
          }
        }]
      }),
      Gk = 2,
      Lk = 6,
      Dk = 16,
      bk = 4096,
      Bk = Tk.e.zA,
      Ik = -2147483648;
    async function dk(kk) {
      const Rk = await (0, yk.d)(),
        jk = await lk(new Uint8Array(await kk.arrayBuffer()), (kk => Rk.get(kk)));
      return {
        surface: jk.surface,
        topDown: qk(jk.columnTops)
      }
    }
    async function lk(kk, Rk) {
      var jk;
      if (kk.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const rk = new DataView(kk.buffer, kk.byteOffset, kk.byteLength).getUint32(0, !0);
      if (rk > Lk) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const Yk = (rk >= Gk ? Ek : Ck).decode(Qk.GA.from(kk.subarray(4)), 0).value;
      if (!Yk) throw new Error("The file isn't a schematic.");
      if (0 === Yk.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const Tk = null !== (jk = Yk.pasteOffset) && void 0 !== jk ? jk : {
          x: 0,
          y: 0,
          z: 0
        },
        ck = [Tk.x, Tk.y, Tk.z].map((kk => Math.floor(kk / Bk))),
        yk = Yk.chunkData.map((kk => ({
          x: kk.x + ck[0],
          y: kk.y + ck[1],
          z: kk.z + ck[2],
          rle: kk.rle
        }))),
        Uk = new Map;
      for (const [Qk, Ck] of yk.entries()) {
        const kk = new Uint16Array(Bk ** 3);
        wk.decode(Ck.rle, kk), Uk.set(`${Ck.x},${Ck.y},${Ck.z}`, kk), Qk % Dk === Dk - 1 && await nk()
      }
      const Ak = (kk, Rk, jk) => kk * Bk * Bk + Rk * Bk + jk,
        bk = (kk, Rk, jk) => {
          var rk, Yk;
          const Qk = Math.floor(kk / Bk),
            wk = Math.floor(Rk / Bk),
            Tk = Math.floor(jk / Bk);
          return null !== (rk = null === (Yk = Uk.get(`${Qk},${wk},${Tk}`)) || void 0 === Yk ? void 0 : Yk[Ak(kk - Qk * Bk, Rk - wk * Bk, jk - Tk * Bk)]) && void 0 !== rk ? rk : 0
        },
        dk = new Map,
        lk = [],
        qk = [];
      for (const [Qk, wk] of yk.entries()) {
        const kk = Uk.get(`${wk.x},${wk.y},${wk.z}`),
          jk = [wk.x * Bk, wk.y * Bk, wk.z * Bk],
          rk = (Rk, rk, Yk) => Rk < 0 || rk < 0 || Yk < 0 || Rk >= Bk || rk >= Bk || Yk >= Bk ? bk(jk[0] + Rk, jk[1] + rk, jk[2] + Yk) : kk[Ak(Rk, rk, Yk)],
          Yk = `${wk.x},${wk.z}`;
        let Tk = dk.get(Yk);
        void 0 === Tk && (Tk = {
          chunkX: wk.x,
          chunkZ: wk.z,
          heights: new Int32Array(Bk * Bk).fill(Ik),
          colours: new Uint8Array(Bk * Bk * 3)
        }, dk.set(Yk, Tk));
        for (let Qk = 0; Qk < Bk; Qk++)
          for (let Yk = 0; Yk < Bk; Yk++)
            for (let wk = 0; wk < Bk; wk++) {
              const ck = kk[Ak(Qk, Yk, wk)];
              if (0 === ck) continue;
              const yk = jk[0] + Qk,
                Uk = jk[1] + Yk,
                Ck = jk[2] + wk,
                Ek = Rk(ck);
              if (null === Ek) continue;
              const Gk = wk * Bk + Qk;
              Uk > Tk.heights[Gk] && (Tk.heights[Gk] = Uk, Tk.colours.set(Ek, 3 * Gk));
              !Sk(ck) && (Sk(rk(Qk + 1, Yk, wk)) || Sk(rk(Qk - 1, Yk, wk)) || Sk(rk(Qk, Yk + 1, wk)) || Sk(rk(Qk, Yk - 1, wk)) || Sk(rk(Qk, Yk, wk + 1)) || Sk(rk(Qk, Yk, wk - 1))) && (lk.push(yk, Uk, Ck), qk.push(Ek[0], Ek[1], Ek[2]))
            }
        Qk % Dk === Dk - 1 && await nk()
      }
      if (0 === lk.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: Yk.name,
        surface: {
          positions: Int32Array.from(lk),
          colours: Uint8Array.from(qk),
          count: lk.length / 3
        },
        columnTops: [...dk.values()]
      }
    }

    function Sk(kk) {
      if (0 === kk) return !0;
      const Rk = ck.h[kk];
      return void 0 === Rk || Rk.yC || Rk.transTex || !1 === Rk.solid
    }

    function qk(kk) {
      let Rk = 1 / 0,
        jk = -1 / 0,
        rk = 1 / 0,
        Yk = -1 / 0;
      for (const {
          chunkX: Gk,
          chunkZ: Lk,
          heights: Dk
        }
        of kk) Dk.forEach(((kk, Qk) => {
        if (kk === Ik) return;
        const wk = Gk * Bk + Qk % Bk,
          Tk = Lk * Bk + Math.floor(Qk / Bk);
        Rk = Math.min(Rk, wk), jk = Math.max(jk, wk), rk = Math.min(rk, Tk), Yk = Math.max(Yk, Tk)
      }));
      const Qk = jk - Rk + 1,
        wk = Yk - rk + 1,
        Tk = Math.max(1, Math.ceil(Qk / bk), Math.ceil(wk / bk)),
        ck = Math.ceil(Qk / Tk),
        yk = Math.ceil(wk / Tk),
        Uk = document.createElement("canvas");
      Uk.width = ck, Uk.height = yk;
      const Ak = Uk.getContext("2d");
      if (!Ak) throw new Error("Couldn't draw the schematic from above.");
      const Ck = Ak.createImageData(ck, yk),
        Ek = new Int32Array(ck * yk).fill(Ik);
      for (const {
          chunkX: Gk,
          chunkZ: Lk,
          heights: Dk,
          colours: bk
        }
        of kk) Dk.forEach(((kk, Rk) => {
        const Yk = Gk * Bk + Rk % Bk,
          Qk = Lk * Bk + Math.floor(Rk / Bk),
          wk = Math.floor((Qk - rk) / Tk) * ck + Math.floor((jk - Yk) / Tk);
        kk === Ik || kk <= Ek[wk] || (Ek[wk] = kk, Ck.data.set(bk.subarray(3 * Rk, 3 * Rk + 3), 4 * wk), Ck.data[4 * wk + 3] = 255)
      }));
      return Ak.putImageData(Ck, 0, 0), {
        maxX: jk,
        minZ: rk,
        width: ck * Tk,
        depth: yk * Tk,
        canvas: Uk
      }
    }

    function nk() {
      return new Promise((kk => {
        setTimeout(kk, 0)
      }))
    }
  },
  43145: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Yk
    });
    var rk = jk(43154);
    async function Yk() {
      const {
        averageColors: kk
      } = await jk.e(10).then((() => jk(39373)));
      return new rk.c(kk)
    }
  },
  43154: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Tk,
      f: () => wk
    });
    var rk = jk(9674);
    const Yk = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      Qk = [150, 150, 150],
      wk = -2147483648;
    class Tk {
      constructor(kk) {
        this.averages = kk, this.byId = new Map
      }
      get(kk) {
        var Rk, jk, wk, Tk, ck;
        const yk = this.byId.get(kk);
        if (void 0 !== yk) return yk;
        const Uk = null !== (Rk = null === (jk = rk.h[kk]) || void 0 === jk ? void 0 : jk.name) && void 0 !== Rk ? Rk : "",
          Ak = Uk.split("|")[0],
          Ck = null !== (wk = this.averages[Uk]) && void 0 !== wk ? wk : this.averages[Ak],
          Ek = null !== (Tk = null !== (ck = null === Ck || void 0 === Ck ? void 0 : Ck[0]) && void 0 !== ck ? ck : Yk[Ak]) && void 0 !== Tk ? Tk : 0 === (null === Ck || void 0 === Ck ? void 0 : Ck.length) ? null : Qk;
        return this.byId.set(kk, Ek), Ek
      }
      getDrawnIds() {
        const kk = new Uint8Array(65536);
        for (let Rk = 1; Rk < 65536; Rk++) void 0 !== rk.h[Rk] && null !== this.get(Rk) && (kk[Rk] = 1);
        return kk
      }
      drawPixel(kk, Rk, jk, rk, Yk, Qk) {
        const Tk = function(kk, Rk, jk) {
            const rk = kk - Rk + (kk - jk);
            return Math.max(.65, Math.min(1.2, .97 + .055 * rk))
          }(rk, Yk === wk ? rk : Yk, Qk === wk ? rk : Qk),
          ck = this.get(jk);
        kk[Rk] = ck[0] * Tk, kk[Rk + 1] = ck[1] * Tk, kk[Rk + 2] = ck[2] * Tk, kk[Rk + 3] = 255
      }
    }
  },
  9791: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Yk,
      d: () => Qk
    });
    var rk = jk(9713);
    const Yk = "Air",
      Qk = Object.freeze(new rk.e(Yk, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);