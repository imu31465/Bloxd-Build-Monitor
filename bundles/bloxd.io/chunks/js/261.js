export const id = 261;
export const ids = [261];
export const modules = {
  43403: (II, JI, iI) => {
    var pI = iI(43405);

    function rI(II) {
      for (var JI, iI, rI = 0, mI = II.length, EI = 0; EI < II.length;) {
        for (JI = II[EI], iI = 0; EI < mI && II[EI] === JI;) ++EI, ++iI;
        rI += pI.log2(iI) / 7 | 0, rI += pI.log2(JI >>> 0) / 7 | 0, rI += 2
      }
      return rI
    }
    JI.size = rI, JI.encode = function(II, JI) {
      JI || (JI = new Uint8Array(rI(II)));
      for (var iI, pI, mI = 0, EI = JI.length, gI = 0; gI < II.length;) {
        for (iI = II[gI], pI = 0; gI < II.length && II[gI] === iI;) ++gI, ++pI;
        for (; mI < EI && pI >= 128;) JI[mI++] = 128 + (127 & pI), pI >>>= 7;
        if (mI >= EI) throw new Error("RLE buffer overflow");
        for (JI[mI++] = pI, iI >>>= 0; mI < EI && iI >= 128;) JI[mI++] = 128 + (127 & iI), iI >>>= 7;
        if (mI >= EI) throw new Error("RLE buffer overflow");
        JI[mI++] = iI
      }
      return JI
    }, JI.decode = function(II, JI) {
      for (var iI, pI, rI, mI, EI = JI.length, gI = II.length, wI = 0, MI = 0; MI < gI;) {
        for (iI = 0, pI = 0; MI < gI && II[MI] >= 128;) iI += (127 & II[MI++]) << pI, pI += 7;
        if (iI += II[MI++] << pI, MI >= gI) throw new Error("RLE buffer underrun");
        if (wI + iI > EI) throw new Error("Chunk buffer overflow");
        for (rI = 0, pI = 0; MI < gI && II[MI] >= 128;) rI += (127 & II[MI++]) << pI, pI += 7;
        if (MI >= gI) throw new Error("RLE buffer underrun");
        for (rI += II[MI++] << pI, mI = 0; mI < iI; ++mI) JI[wI++] = rI
      }
      return JI
    }
  },
  43405: (II, JI) => {
    function iI(II) {
      var JI = 32;
      return (II &= -II) && JI--, 65535 & II && (JI -= 16), 16711935 & II && (JI -= 8), 252645135 & II && (JI -= 4), 858993459 & II && (JI -= 2), 1431655765 & II && (JI -= 1), JI
    }
    JI.INT_BITS = 32, JI.INT_MAX = 2147483647, JI.INT_MIN = -1 << 31, JI.sign = function(II) {
      return (II > 0) - (II < 0)
    }, JI.abs = function(II) {
      var JI = II >> 31;
      return (II ^ JI) - JI
    }, JI.min = function(II, JI) {
      return JI ^ (II ^ JI) & -(II < JI)
    }, JI.max = function(II, JI) {
      return II ^ (II ^ JI) & -(II < JI)
    }, JI.isPow2 = function(II) {
      return !(II & II - 1) && !!II
    }, JI.log2 = function(II) {
      var JI, iI;
      return JI = (II > 65535) << 4, JI |= iI = ((II >>>= JI) > 255) << 3, JI |= iI = ((II >>>= iI) > 15) << 2, (JI |= iI = ((II >>>= iI) > 3) << 1) | (II >>>= iI) >> 1
    }, JI.log10 = function(II) {
      return II >= 1e9 ? 9 : II >= 1e8 ? 8 : II >= 1e7 ? 7 : II >= 1e6 ? 6 : II >= 1e5 ? 5 : II >= 1e4 ? 4 : II >= 1e3 ? 3 : II >= 100 ? 2 : II >= 10 ? 1 : 0
    }, JI.popCount = function(II) {
      return 16843009 * ((II = (858993459 & (II -= II >>> 1 & 1431655765)) + (II >>> 2 & 858993459)) + (II >>> 4) & 252645135) >>> 24
    }, JI.countTrailingZeros = iI, JI.nextPow2 = function(II) {
      return II += 0 === II, --II, II |= II >>> 1, II |= II >>> 2, II |= II >>> 4, II |= II >>> 8, (II |= II >>> 16) + 1
    }, JI.prevPow2 = function(II) {
      return II |= II >>> 1, II |= II >>> 2, II |= II >>> 4, II |= II >>> 8, (II |= II >>> 16) - (II >>> 1)
    }, JI.parity = function(II) {
      return II ^= II >>> 16, II ^= II >>> 8, II ^= II >>> 4, 27030 >>> (II &= 15) & 1
    };
    var pI = new Array(256);
    ! function(II) {
      for (var JI = 0; JI < 256; ++JI) {
        var iI = JI,
          pI = JI,
          rI = 7;
        for (iI >>>= 1; iI; iI >>>= 1) pI <<= 1, pI |= 1 & iI, --rI;
        II[JI] = pI << rI & 255
      }
    }(pI), JI.reverse = function(II) {
      return pI[255 & II] << 24 | pI[II >>> 8 & 255] << 16 | pI[II >>> 16 & 255] << 8 | pI[II >>> 24 & 255]
    }, JI.interleave2 = function(II, JI) {
      return (II = 1431655765 & ((II = 858993459 & ((II = 252645135 & ((II = 16711935 & ((II &= 65535) | II << 8)) | II << 4)) | II << 2)) | II << 1)) | (JI = 1431655765 & ((JI = 858993459 & ((JI = 252645135 & ((JI = 16711935 & ((JI &= 65535) | JI << 8)) | JI << 4)) | JI << 2)) | JI << 1)) << 1
    }, JI.deinterleave2 = function(II, JI) {
      return (II = 65535 & ((II = 16711935 & ((II = 252645135 & ((II = 858993459 & ((II = II >>> JI & 1431655765) | II >>> 1)) | II >>> 2)) | II >>> 4)) | II >>> 16)) << 16 >> 16
    }, JI.interleave3 = function(II, JI, iI) {
      return II = 1227133513 & ((II = 3272356035 & ((II = 251719695 & ((II = 4278190335 & ((II &= 1023) | II << 16)) | II << 8)) | II << 4)) | II << 2), (II |= (JI = 1227133513 & ((JI = 3272356035 & ((JI = 251719695 & ((JI = 4278190335 & ((JI &= 1023) | JI << 16)) | JI << 8)) | JI << 4)) | JI << 2)) << 1) | (iI = 1227133513 & ((iI = 3272356035 & ((iI = 251719695 & ((iI = 4278190335 & ((iI &= 1023) | iI << 16)) | iI << 8)) | iI << 4)) | iI << 2)) << 2
    }, JI.deinterleave3 = function(II, JI) {
      return (II = 1023 & ((II = 4278190335 & ((II = 251719695 & ((II = 3272356035 & ((II = II >>> JI & 1227133513) | II >>> 2)) | II >>> 4)) | II >>> 8)) | II >>> 16)) << 22 >> 22
    }, JI.nextCombination = function(II) {
      var JI = II | II - 1;
      return JI + 1 | (~JI & -~JI) - 1 >>> iI(II) + 1
    }
  },
  43398: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      emptyColumnHeight: () => qI,
      loadHeatmapSchematic: () => hI,
      readSchematicBlocks: () => ZI
    });
    var pI = iI(3527),
      rI = iI.n(pI),
      mI = iI(3492),
      EI = iI(43403),
      gI = iI(955),
      wI = iI(12989),
      MI = iI(43413);
    const uI = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      xI = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: uI
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: uI
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...uI, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      kI = rI().Type.forSchema({
        type: "record",
        fields: xI
      }),
      eI = rI().Type.forSchema({
        type: "record",
        fields: [...xI, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...uI, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: uI
          }
        }]
      }),
      PI = 2,
      DI = 6,
      LI = 16,
      XI = 4096,
      HI = gI.g.Fx,
      qI = -2147483648;
    async function hI(II) {
      const JI = await (0, MI.d)(),
        iI = await ZI(new Uint8Array(await II.arrayBuffer()), (II => JI.get(II)));
      return {
        surface: iI.surface,
        topDown: yI(iI.columnTops)
      }
    }
    async function ZI(II, JI) {
      var iI;
      if (II.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const pI = new DataView(II.buffer, II.byteOffset, II.byteLength).getUint32(0, !0);
      if (pI > DI) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const rI = (pI >= PI ? eI : kI).decode(mI.ux.from(II.subarray(4)), 0).value;
      if (!rI) throw new Error("The file isn't a schematic.");
      if (0 === rI.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const gI = null !== (iI = rI.pasteOffset) && void 0 !== iI ? iI : {
          x: 0,
          y: 0,
          z: 0
        },
        wI = [gI.x, gI.y, gI.z].map((II => Math.floor(II / HI))),
        MI = rI.chunkData.map((II => ({
          x: II.x + wI[0],
          y: II.y + wI[1],
          z: II.z + wI[2],
          rle: II.rle
        }))),
        uI = new Map;
      for (const [mI, kI] of MI.entries()) {
        const II = new Uint16Array(HI ** 3);
        EI.decode(kI.rle, II), uI.set(`${kI.x},${kI.y},${kI.z}`, II), mI % LI === LI - 1 && await cI()
      }
      const xI = (II, JI, iI) => II * HI * HI + JI * HI + iI,
        XI = (II, JI, iI) => {
          var pI, rI;
          const mI = Math.floor(II / HI),
            EI = Math.floor(JI / HI),
            gI = Math.floor(iI / HI);
          return null !== (pI = null === (rI = uI.get(`${mI},${EI},${gI}`)) || void 0 === rI ? void 0 : rI[xI(II - mI * HI, JI - EI * HI, iI - gI * HI)]) && void 0 !== pI ? pI : 0
        },
        hI = new Map,
        ZI = [],
        yI = [];
      for (const [mI, EI] of MI.entries()) {
        const II = uI.get(`${EI.x},${EI.y},${EI.z}`),
          iI = [EI.x * HI, EI.y * HI, EI.z * HI],
          pI = (JI, pI, rI) => JI < 0 || pI < 0 || rI < 0 || JI >= HI || pI >= HI || rI >= HI ? XI(iI[0] + JI, iI[1] + pI, iI[2] + rI) : II[xI(JI, pI, rI)],
          rI = `${EI.x},${EI.z}`;
        let gI = hI.get(rI);
        void 0 === gI && (gI = {
          chunkX: EI.x,
          chunkZ: EI.z,
          heights: new Int32Array(HI * HI).fill(qI),
          colours: new Uint8Array(HI * HI * 3)
        }, hI.set(rI, gI));
        for (let mI = 0; mI < HI; mI++)
          for (let rI = 0; rI < HI; rI++)
            for (let EI = 0; EI < HI; EI++) {
              const wI = II[xI(mI, rI, EI)];
              if (0 === wI) continue;
              const MI = iI[0] + mI,
                uI = iI[1] + rI,
                kI = iI[2] + EI,
                eI = JI(wI);
              if (null === eI) continue;
              const PI = EI * HI + mI;
              uI > gI.heights[PI] && (gI.heights[PI] = uI, gI.colours.set(eI, 3 * PI));
              !KI(wI) && (KI(pI(mI + 1, rI, EI)) || KI(pI(mI - 1, rI, EI)) || KI(pI(mI, rI + 1, EI)) || KI(pI(mI, rI - 1, EI)) || KI(pI(mI, rI, EI + 1)) || KI(pI(mI, rI, EI - 1))) && (ZI.push(MI, uI, kI), yI.push(eI[0], eI[1], eI[2]))
            }
        mI % LI === LI - 1 && await cI()
      }
      if (0 === ZI.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: rI.name,
        surface: {
          positions: Int32Array.from(ZI),
          colours: Uint8Array.from(yI),
          count: ZI.length / 3
        },
        columnTops: [...hI.values()]
      }
    }

    function KI(II) {
      if (0 === II) return !0;
      const JI = wI.e[II];
      return void 0 === JI || JI.Pk || JI.transTex || !1 === JI.solid
    }

    function yI(II) {
      let JI = 1 / 0,
        iI = -1 / 0,
        pI = 1 / 0,
        rI = -1 / 0;
      for (const {
          chunkX: PI,
          chunkZ: DI,
          heights: LI
        }
        of II) LI.forEach(((II, mI) => {
        if (II === qI) return;
        const EI = PI * HI + mI % HI,
          gI = DI * HI + Math.floor(mI / HI);
        JI = Math.min(JI, EI), iI = Math.max(iI, EI), pI = Math.min(pI, gI), rI = Math.max(rI, gI)
      }));
      const mI = iI - JI + 1,
        EI = rI - pI + 1,
        gI = Math.max(1, Math.ceil(mI / XI), Math.ceil(EI / XI)),
        wI = Math.ceil(mI / gI),
        MI = Math.ceil(EI / gI),
        uI = document.createElement("canvas");
      uI.width = wI, uI.height = MI;
      const xI = uI.getContext("2d");
      if (!xI) throw new Error("Couldn't draw the schematic from above.");
      const kI = xI.createImageData(wI, MI),
        eI = new Int32Array(wI * MI).fill(qI);
      for (const {
          chunkX: PI,
          chunkZ: DI,
          heights: LI,
          colours: XI
        }
        of II) LI.forEach(((II, JI) => {
        const rI = PI * HI + JI % HI,
          mI = DI * HI + Math.floor(JI / HI),
          EI = Math.floor((mI - pI) / gI) * wI + Math.floor((iI - rI) / gI);
        II === qI || II <= eI[EI] || (eI[EI] = II, kI.data.set(XI.subarray(3 * JI, 3 * JI + 3), 4 * EI), kI.data[4 * EI + 3] = 255)
      }));
      return xI.putImageData(kI, 0, 0), {
        maxX: iI,
        minZ: pI,
        width: wI * gI,
        depth: MI * gI,
        canvas: uI
      }
    }

    function cI() {
      return new Promise((II => {
        setTimeout(II, 0)
      }))
    }
  },
  43413: (II, JI, iI) => {
    iI.d(JI, {
      d: () => rI
    });
    var pI = iI(43417);
    async function rI() {
      const {
        averageColors: II
      } = await iI.e(10).then((() => iI(39517)));
      return new pI.b(II)
    }
  },
  43417: (II, JI, iI) => {
    iI.d(JI, {
      b: () => gI,
      d: () => EI
    });
    var pI = iI(12989);
    const rI = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      mI = [150, 150, 150],
      EI = -2147483648;
    class gI {
      constructor(II) {
        this.averages = II, this.byId = new Map
      }
      get(II) {
        var JI, iI, EI, gI, wI;
        const MI = this.byId.get(II);
        if (void 0 !== MI) return MI;
        const uI = null !== (JI = null === (iI = pI.e[II]) || void 0 === iI ? void 0 : iI.name) && void 0 !== JI ? JI : "",
          xI = uI.split("|")[0],
          kI = null !== (EI = this.averages[uI]) && void 0 !== EI ? EI : this.averages[xI],
          eI = null !== (gI = null !== (wI = null === kI || void 0 === kI ? void 0 : kI[0]) && void 0 !== wI ? wI : rI[xI]) && void 0 !== gI ? gI : 0 === (null === kI || void 0 === kI ? void 0 : kI.length) ? null : mI;
        return this.byId.set(II, eI), eI
      }
      getDrawnIds() {
        const II = new Uint8Array(65536);
        for (let JI = 1; JI < 65536; JI++) void 0 !== pI.e[JI] && null !== this.get(JI) && (II[JI] = 1);
        return II
      }
      drawPixel(II, JI, iI, pI, rI, mI) {
        const gI = function(II, JI, iI) {
            const pI = II - JI + (II - iI);
            return Math.max(.65, Math.min(1.2, .97 + .055 * pI))
          }(pI, rI === EI ? pI : rI, mI === EI ? pI : mI),
          wI = this.get(iI);
        II[JI] = wI[0] * gI, II[JI + 1] = wI[1] * gI, II[JI + 2] = wI[2] * gI, II[JI + 3] = 255
      }
    }
  },
  13119: (II, JI, iI) => {
    iI.d(JI, {
      c: () => rI,
      f: () => mI
    });
    var pI = iI(13038);
    const rI = "Air",
      mI = Object.freeze(new pI.g(rI, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);