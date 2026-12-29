export const id = 177;
export const ids = [177];
export const modules = {
  43973: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      emptyColumnHeight: () => Ak,
      loadHeatmapSchematic: () => yk,
      readSchematicBlocks: () => Uk
    });
    var Xk = Ck(3646),
      Sk = Ck.n(Xk),
      Tk = Ck(3616),
      wk = Ck(43976),
      ik = Ck(900),
      Gk = Ck(10567),
      Vk = Ck(43980);
    const Yk = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      dk = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: Yk
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: Yk
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...Yk, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      uk = Sk().Type.forSchema({
        type: "record",
        fields: dk
      }),
      Kk = Sk().Type.forSchema({
        type: "record",
        fields: [...dk, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...Yk, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: Yk
          }
        }]
      }),
      Qk = 2,
      Jk = 6,
      Pk = 16,
      xk = 4096,
      ck = ik.k.Jd,
      Ak = -2147483648;
    async function yk(kk) {
      const ek = await (0, Vk.b)(),
        Ck = await Uk(new Uint8Array(await kk.arrayBuffer()), (kk => ek.get(kk)));
      return {
        surface: Ck.surface,
        topDown: lk(Ck.columnTops)
      }
    }
    async function Uk(kk, ek) {
      var Ck;
      if (kk.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const Xk = new DataView(kk.buffer, kk.byteOffset, kk.byteLength).getUint32(0, !0);
      if (Xk > Jk) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const Sk = (Xk >= Qk ? Kk : uk).decode(Tk.Sd.from(kk.subarray(4)), 0).value;
      if (!Sk) throw new Error("The file isn't a schematic.");
      if (0 === Sk.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const ik = null !== (Ck = Sk.pasteOffset) && void 0 !== Ck ? Ck : {
          x: 0,
          y: 0,
          z: 0
        },
        Gk = [ik.x, ik.y, ik.z].map((kk => Math.floor(kk / ck))),
        Vk = Sk.chunkData.map((kk => ({
          x: kk.x + Gk[0],
          y: kk.y + Gk[1],
          z: kk.z + Gk[2],
          rle: kk.rle
        }))),
        Yk = new Map;
      for (const [Tk, uk] of Vk.entries()) {
        const kk = new Uint16Array(ck ** 3);
        wk.decode(uk.rle, kk), Yk.set(`${uk.x},${uk.y},${uk.z}`, kk), Tk % Pk === Pk - 1 && await pk()
      }
      const dk = (kk, ek, Ck) => kk * ck * ck + ek * ck + Ck,
        xk = (kk, ek, Ck) => {
          var Xk, Sk;
          const Tk = Math.floor(kk / ck),
            wk = Math.floor(ek / ck),
            ik = Math.floor(Ck / ck);
          return null !== (Xk = null === (Sk = Yk.get(`${Tk},${wk},${ik}`)) || void 0 === Sk ? void 0 : Sk[dk(kk - Tk * ck, ek - wk * ck, Ck - ik * ck)]) && void 0 !== Xk ? Xk : 0
        },
        yk = new Map,
        Uk = [],
        lk = [];
      for (const [Tk, wk] of Vk.entries()) {
        const kk = Yk.get(`${wk.x},${wk.y},${wk.z}`),
          Ck = [wk.x * ck, wk.y * ck, wk.z * ck],
          Xk = (ek, Xk, Sk) => ek < 0 || Xk < 0 || Sk < 0 || ek >= ck || Xk >= ck || Sk >= ck ? xk(Ck[0] + ek, Ck[1] + Xk, Ck[2] + Sk) : kk[dk(ek, Xk, Sk)],
          Sk = `${wk.x},${wk.z}`;
        let ik = yk.get(Sk);
        void 0 === ik && (ik = {
          chunkX: wk.x,
          chunkZ: wk.z,
          heights: new Int32Array(ck * ck).fill(Ak),
          colours: new Uint8Array(ck * ck * 3)
        }, yk.set(Sk, ik));
        for (let Tk = 0; Tk < ck; Tk++)
          for (let Sk = 0; Sk < ck; Sk++)
            for (let wk = 0; wk < ck; wk++) {
              const Gk = kk[dk(Tk, Sk, wk)];
              if (0 === Gk) continue;
              const Vk = Ck[0] + Tk,
                Yk = Ck[1] + Sk,
                uk = Ck[2] + wk,
                Kk = ek(Gk);
              if (null === Kk) continue;
              const Qk = wk * ck + Tk;
              Yk > ik.heights[Qk] && (ik.heights[Qk] = Yk, ik.colours.set(Kk, 3 * Qk));
              !Rk(Gk) && (Rk(Xk(Tk + 1, Sk, wk)) || Rk(Xk(Tk - 1, Sk, wk)) || Rk(Xk(Tk, Sk + 1, wk)) || Rk(Xk(Tk, Sk - 1, wk)) || Rk(Xk(Tk, Sk, wk + 1)) || Rk(Xk(Tk, Sk, wk - 1))) && (Uk.push(Vk, Yk, uk), lk.push(Kk[0], Kk[1], Kk[2]))
            }
        Tk % Pk === Pk - 1 && await pk()
      }
      if (0 === Uk.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: Sk.name,
        surface: {
          positions: Int32Array.from(Uk),
          colours: Uint8Array.from(lk),
          count: Uk.length / 3
        },
        columnTops: [...yk.values()]
      }
    }

    function Rk(kk) {
      if (0 === kk) return !0;
      const ek = Gk.h[kk];
      return void 0 === ek || ek.Md || ek.transTex || !1 === ek.solid
    }

    function lk(kk) {
      let ek = 1 / 0,
        Ck = -1 / 0,
        Xk = 1 / 0,
        Sk = -1 / 0;
      for (const {
          chunkX: Qk,
          chunkZ: Jk,
          heights: Pk
        }
        of kk) Pk.forEach(((kk, Tk) => {
        if (kk === Ak) return;
        const wk = Qk * ck + Tk % ck,
          ik = Jk * ck + Math.floor(Tk / ck);
        ek = Math.min(ek, wk), Ck = Math.max(Ck, wk), Xk = Math.min(Xk, ik), Sk = Math.max(Sk, ik)
      }));
      const Tk = Ck - ek + 1,
        wk = Sk - Xk + 1,
        ik = Math.max(1, Math.ceil(Tk / xk), Math.ceil(wk / xk)),
        Gk = Math.ceil(Tk / ik),
        Vk = Math.ceil(wk / ik),
        Yk = document.createElement("canvas");
      Yk.width = Gk, Yk.height = Vk;
      const dk = Yk.getContext("2d");
      if (!dk) throw new Error("Couldn't draw the schematic from above.");
      const uk = dk.createImageData(Gk, Vk),
        Kk = new Int32Array(Gk * Vk).fill(Ak);
      for (const {
          chunkX: Qk,
          chunkZ: Jk,
          heights: Pk,
          colours: xk
        }
        of kk) Pk.forEach(((kk, ek) => {
        const Sk = Qk * ck + ek % ck,
          Tk = Jk * ck + Math.floor(ek / ck),
          wk = Math.floor((Tk - Xk) / ik) * Gk + Math.floor((Ck - Sk) / ik);
        kk === Ak || kk <= Kk[wk] || (Kk[wk] = kk, uk.data.set(xk.subarray(3 * ek, 3 * ek + 3), 4 * wk), uk.data[4 * wk + 3] = 255)
      }));
      return dk.putImageData(uk, 0, 0), {
        maxX: Ck,
        minZ: Xk,
        width: Gk * ik,
        depth: Vk * ik,
        canvas: Yk
      }
    }

    function pk() {
      return new Promise((kk => {
        setTimeout(kk, 0)
      }))
    }
  },
  43980: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Sk
    });
    var Xk = Ck(43989);
    async function Sk() {
      const {
        averageColors: kk
      } = await Ck.e(9).then((() => Ck(40385)));
      return new Xk.c(kk)
    }
  },
  43989: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => ik,
      f: () => wk
    });
    var Xk = Ck(10567);
    const Sk = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      Tk = [150, 150, 150],
      wk = -2147483648;
    class ik {
      constructor(kk) {
        this.averages = kk, this.byId = new Map
      }
      get(kk) {
        var ek, Ck, wk, ik, Gk;
        const Vk = this.byId.get(kk);
        if (void 0 !== Vk) return Vk;
        const Yk = null !== (ek = null === (Ck = Xk.h[kk]) || void 0 === Ck ? void 0 : Ck.name) && void 0 !== ek ? ek : "",
          dk = Yk.split("|")[0],
          uk = null !== (wk = this.averages[Yk]) && void 0 !== wk ? wk : this.averages[dk],
          Kk = null !== (ik = null !== (Gk = null === uk || void 0 === uk ? void 0 : uk[0]) && void 0 !== Gk ? Gk : Sk[dk]) && void 0 !== ik ? ik : 0 === (null === uk || void 0 === uk ? void 0 : uk.length) ? null : Tk;
        return this.byId.set(kk, Kk), Kk
      }
      getDrawnIds() {
        const kk = new Uint8Array(65536);
        for (let ek = 1; ek < 65536; ek++) void 0 !== Xk.h[ek] && null !== this.get(ek) && (kk[ek] = 1);
        return kk
      }
      drawPixel(kk, ek, Ck, Xk, Sk, Tk) {
        const ik = function(kk, ek, Ck) {
            const Xk = kk - ek + (kk - Ck);
            return Math.max(.65, Math.min(1.2, .97 + .055 * Xk))
          }(Xk, Sk === wk ? Xk : Sk, Tk === wk ? Xk : Tk),
          Gk = this.get(Ck);
        kk[ek] = Gk[0] * ik, kk[ek + 1] = Gk[1] * ik, kk[ek + 2] = Gk[2] * ik, kk[ek + 3] = 255
      }
    }
  },
  10682: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Sk,
      e: () => Tk
    });
    var Xk = Ck(10602);
    const Sk = "Air",
      Tk = new Xk.h(Sk, 0, "", (0, Xk.u)(""))
  },
  43976: (kk, ek, Ck) => {
    var Xk = Ck(43978);

    function Sk(kk) {
      for (var ek, Ck, Sk = 0, Tk = kk.length, wk = 0; wk < kk.length;) {
        for (ek = kk[wk], Ck = 0; wk < Tk && kk[wk] === ek;) ++wk, ++Ck;
        Sk += Xk.log2(Ck) / 7 | 0, Sk += Xk.log2(ek >>> 0) / 7 | 0, Sk += 2
      }
      return Sk
    }
    ek.size = Sk, ek.encode = function(kk, ek) {
      ek || (ek = new Uint8Array(Sk(kk)));
      for (var Ck, Xk, Tk = 0, wk = ek.length, ik = 0; ik < kk.length;) {
        for (Ck = kk[ik], Xk = 0; ik < kk.length && kk[ik] === Ck;) ++ik, ++Xk;
        for (; Tk < wk && Xk >= 128;) ek[Tk++] = 128 + (127 & Xk), Xk >>>= 7;
        if (Tk >= wk) throw new Error("RLE buffer overflow");
        for (ek[Tk++] = Xk, Ck >>>= 0; Tk < wk && Ck >= 128;) ek[Tk++] = 128 + (127 & Ck), Ck >>>= 7;
        if (Tk >= wk) throw new Error("RLE buffer overflow");
        ek[Tk++] = Ck
      }
      return ek
    }, ek.decode = function(kk, ek) {
      for (var Ck, Xk, Sk, Tk, wk = ek.length, ik = kk.length, Gk = 0, Vk = 0; Vk < ik;) {
        for (Ck = 0, Xk = 0; Vk < ik && kk[Vk] >= 128;) Ck += (127 & kk[Vk++]) << Xk, Xk += 7;
        if (Ck += kk[Vk++] << Xk, Vk >= ik) throw new Error("RLE buffer underrun");
        if (Gk + Ck > wk) throw new Error("Chunk buffer overflow");
        for (Sk = 0, Xk = 0; Vk < ik && kk[Vk] >= 128;) Sk += (127 & kk[Vk++]) << Xk, Xk += 7;
        if (Vk >= ik) throw new Error("RLE buffer underrun");
        for (Sk += kk[Vk++] << Xk, Tk = 0; Tk < Ck; ++Tk) ek[Gk++] = Sk
      }
      return ek
    }
  },
  43978: (kk, ek) => {
    function Ck(kk) {
      var ek = 32;
      return (kk &= -kk) && ek--, 65535 & kk && (ek -= 16), 16711935 & kk && (ek -= 8), 252645135 & kk && (ek -= 4), 858993459 & kk && (ek -= 2), 1431655765 & kk && (ek -= 1), ek
    }
    ek.INT_BITS = 32, ek.INT_MAX = 2147483647, ek.INT_MIN = -1 << 31, ek.sign = function(kk) {
      return (kk > 0) - (kk < 0)
    }, ek.abs = function(kk) {
      var ek = kk >> 31;
      return (kk ^ ek) - ek
    }, ek.min = function(kk, ek) {
      return ek ^ (kk ^ ek) & -(kk < ek)
    }, ek.max = function(kk, ek) {
      return kk ^ (kk ^ ek) & -(kk < ek)
    }, ek.isPow2 = function(kk) {
      return !(kk & kk - 1) && !!kk
    }, ek.log2 = function(kk) {
      var ek, Ck;
      return ek = (kk > 65535) << 4, ek |= Ck = ((kk >>>= ek) > 255) << 3, ek |= Ck = ((kk >>>= Ck) > 15) << 2, (ek |= Ck = ((kk >>>= Ck) > 3) << 1) | (kk >>>= Ck) >> 1
    }, ek.log10 = function(kk) {
      return kk >= 1e9 ? 9 : kk >= 1e8 ? 8 : kk >= 1e7 ? 7 : kk >= 1e6 ? 6 : kk >= 1e5 ? 5 : kk >= 1e4 ? 4 : kk >= 1e3 ? 3 : kk >= 100 ? 2 : kk >= 10 ? 1 : 0
    }, ek.popCount = function(kk) {
      return 16843009 * ((kk = (858993459 & (kk -= kk >>> 1 & 1431655765)) + (kk >>> 2 & 858993459)) + (kk >>> 4) & 252645135) >>> 24
    }, ek.countTrailingZeros = Ck, ek.nextPow2 = function(kk) {
      return kk += 0 === kk, --kk, kk |= kk >>> 1, kk |= kk >>> 2, kk |= kk >>> 4, kk |= kk >>> 8, (kk |= kk >>> 16) + 1
    }, ek.prevPow2 = function(kk) {
      return kk |= kk >>> 1, kk |= kk >>> 2, kk |= kk >>> 4, kk |= kk >>> 8, (kk |= kk >>> 16) - (kk >>> 1)
    }, ek.parity = function(kk) {
      return kk ^= kk >>> 16, kk ^= kk >>> 8, kk ^= kk >>> 4, 27030 >>> (kk &= 15) & 1
    };
    var Xk = new Array(256);
    ! function(kk) {
      for (var ek = 0; ek < 256; ++ek) {
        var Ck = ek,
          Xk = ek,
          Sk = 7;
        for (Ck >>>= 1; Ck; Ck >>>= 1) Xk <<= 1, Xk |= 1 & Ck, --Sk;
        kk[ek] = Xk << Sk & 255
      }
    }(Xk), ek.reverse = function(kk) {
      return Xk[255 & kk] << 24 | Xk[kk >>> 8 & 255] << 16 | Xk[kk >>> 16 & 255] << 8 | Xk[kk >>> 24 & 255]
    }, ek.interleave2 = function(kk, ek) {
      return (kk = 1431655765 & ((kk = 858993459 & ((kk = 252645135 & ((kk = 16711935 & ((kk &= 65535) | kk << 8)) | kk << 4)) | kk << 2)) | kk << 1)) | (ek = 1431655765 & ((ek = 858993459 & ((ek = 252645135 & ((ek = 16711935 & ((ek &= 65535) | ek << 8)) | ek << 4)) | ek << 2)) | ek << 1)) << 1
    }, ek.deinterleave2 = function(kk, ek) {
      return (kk = 65535 & ((kk = 16711935 & ((kk = 252645135 & ((kk = 858993459 & ((kk = kk >>> ek & 1431655765) | kk >>> 1)) | kk >>> 2)) | kk >>> 4)) | kk >>> 16)) << 16 >> 16
    }, ek.interleave3 = function(kk, ek, Ck) {
      return kk = 1227133513 & ((kk = 3272356035 & ((kk = 251719695 & ((kk = 4278190335 & ((kk &= 1023) | kk << 16)) | kk << 8)) | kk << 4)) | kk << 2), (kk |= (ek = 1227133513 & ((ek = 3272356035 & ((ek = 251719695 & ((ek = 4278190335 & ((ek &= 1023) | ek << 16)) | ek << 8)) | ek << 4)) | ek << 2)) << 1) | (Ck = 1227133513 & ((Ck = 3272356035 & ((Ck = 251719695 & ((Ck = 4278190335 & ((Ck &= 1023) | Ck << 16)) | Ck << 8)) | Ck << 4)) | Ck << 2)) << 2
    }, ek.deinterleave3 = function(kk, ek) {
      return (kk = 1023 & ((kk = 4278190335 & ((kk = 251719695 & ((kk = 3272356035 & ((kk = kk >>> ek & 1227133513) | kk >>> 2)) | kk >>> 4)) | kk >>> 8)) | kk >>> 16)) << 22 >> 22
    }, ek.nextCombination = function(kk) {
      var ek = kk | kk - 1;
      return ek + 1 | (~ek & -~ek) - 1 >>> Ck(kk) + 1
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);