export const id = 221;
export const ids = [221];
export const modules = {
  40605: (VV, XV, PV) => {
    var tV = PV(40611);

    function pV(VV) {
      for (var XV, PV, pV = 0, fV = VV.length, IV = 0; IV < VV.length;) {
        for (XV = VV[IV], PV = 0; IV < fV && VV[IV] === XV;) ++IV, ++PV;
        pV += tV.log2(PV) / 7 | 0, pV += tV.log2(XV >>> 0) / 7 | 0, pV += 2
      }
      return pV
    }
    XV.size = pV, XV.encode = function(VV, XV) {
      XV || (XV = new Uint8Array(pV(VV)));
      for (var PV, tV, fV = 0, IV = XV.length, SV = 0; SV < VV.length;) {
        for (PV = VV[SV], tV = 0; SV < VV.length && VV[SV] === PV;) ++SV, ++tV;
        for (; fV < IV && tV >= 128;) XV[fV++] = 128 + (127 & tV), tV >>>= 7;
        if (fV >= IV) throw new Error("RLE buffer overflow");
        for (XV[fV++] = tV, PV >>>= 0; fV < IV && PV >= 128;) XV[fV++] = 128 + (127 & PV), PV >>>= 7;
        if (fV >= IV) throw new Error("RLE buffer overflow");
        XV[fV++] = PV
      }
      return XV
    }, XV.decode = function(VV, XV) {
      for (var PV, tV, pV, fV, IV = XV.length, SV = VV.length, gV = 0, jV = 0; jV < SV;) {
        for (PV = 0, tV = 0; jV < SV && VV[jV] >= 128;) PV += (127 & VV[jV++]) << tV, tV += 7;
        if (PV += VV[jV++] << tV, jV >= SV) throw new Error("RLE buffer underrun");
        if (gV + PV > IV) throw new Error("Chunk buffer overflow");
        for (pV = 0, tV = 0; jV < SV && VV[jV] >= 128;) pV += (127 & VV[jV++]) << tV, tV += 7;
        if (jV >= SV) throw new Error("RLE buffer underrun");
        for (pV += VV[jV++] << tV, fV = 0; fV < PV; ++fV) XV[gV++] = pV
      }
      return XV
    }
  },
  40611: (VV, XV) => {
    function PV(VV) {
      var XV = 32;
      return (VV &= -VV) && XV--, 65535 & VV && (XV -= 16), 16711935 & VV && (XV -= 8), 252645135 & VV && (XV -= 4), 858993459 & VV && (XV -= 2), 1431655765 & VV && (XV -= 1), XV
    }
    XV.INT_BITS = 32, XV.INT_MAX = 2147483647, XV.INT_MIN = -1 << 31, XV.sign = function(VV) {
      return (VV > 0) - (VV < 0)
    }, XV.abs = function(VV) {
      var XV = VV >> 31;
      return (VV ^ XV) - XV
    }, XV.min = function(VV, XV) {
      return XV ^ (VV ^ XV) & -(VV < XV)
    }, XV.max = function(VV, XV) {
      return VV ^ (VV ^ XV) & -(VV < XV)
    }, XV.isPow2 = function(VV) {
      return !(VV & VV - 1) && !!VV
    }, XV.log2 = function(VV) {
      var XV, PV;
      return XV = (VV > 65535) << 4, XV |= PV = ((VV >>>= XV) > 255) << 3, XV |= PV = ((VV >>>= PV) > 15) << 2, (XV |= PV = ((VV >>>= PV) > 3) << 1) | (VV >>>= PV) >> 1
    }, XV.log10 = function(VV) {
      return VV >= 1e9 ? 9 : VV >= 1e8 ? 8 : VV >= 1e7 ? 7 : VV >= 1e6 ? 6 : VV >= 1e5 ? 5 : VV >= 1e4 ? 4 : VV >= 1e3 ? 3 : VV >= 100 ? 2 : VV >= 10 ? 1 : 0
    }, XV.popCount = function(VV) {
      return 16843009 * ((VV = (858993459 & (VV -= VV >>> 1 & 1431655765)) + (VV >>> 2 & 858993459)) + (VV >>> 4) & 252645135) >>> 24
    }, XV.countTrailingZeros = PV, XV.nextPow2 = function(VV) {
      return VV += 0 === VV, --VV, VV |= VV >>> 1, VV |= VV >>> 2, VV |= VV >>> 4, VV |= VV >>> 8, (VV |= VV >>> 16) + 1
    }, XV.prevPow2 = function(VV) {
      return VV |= VV >>> 1, VV |= VV >>> 2, VV |= VV >>> 4, VV |= VV >>> 8, (VV |= VV >>> 16) - (VV >>> 1)
    }, XV.parity = function(VV) {
      return VV ^= VV >>> 16, VV ^= VV >>> 8, VV ^= VV >>> 4, 27030 >>> (VV &= 15) & 1
    };
    var tV = new Array(256);
    ! function(VV) {
      for (var XV = 0; XV < 256; ++XV) {
        var PV = XV,
          tV = XV,
          pV = 7;
        for (PV >>>= 1; PV; PV >>>= 1) tV <<= 1, tV |= 1 & PV, --pV;
        VV[XV] = tV << pV & 255
      }
    }(tV), XV.reverse = function(VV) {
      return tV[255 & VV] << 24 | tV[VV >>> 8 & 255] << 16 | tV[VV >>> 16 & 255] << 8 | tV[VV >>> 24 & 255]
    }, XV.interleave2 = function(VV, XV) {
      return (VV = 1431655765 & ((VV = 858993459 & ((VV = 252645135 & ((VV = 16711935 & ((VV &= 65535) | VV << 8)) | VV << 4)) | VV << 2)) | VV << 1)) | (XV = 1431655765 & ((XV = 858993459 & ((XV = 252645135 & ((XV = 16711935 & ((XV &= 65535) | XV << 8)) | XV << 4)) | XV << 2)) | XV << 1)) << 1
    }, XV.deinterleave2 = function(VV, XV) {
      return (VV = 65535 & ((VV = 16711935 & ((VV = 252645135 & ((VV = 858993459 & ((VV = VV >>> XV & 1431655765) | VV >>> 1)) | VV >>> 2)) | VV >>> 4)) | VV >>> 16)) << 16 >> 16
    }, XV.interleave3 = function(VV, XV, PV) {
      return VV = 1227133513 & ((VV = 3272356035 & ((VV = 251719695 & ((VV = 4278190335 & ((VV &= 1023) | VV << 16)) | VV << 8)) | VV << 4)) | VV << 2), (VV |= (XV = 1227133513 & ((XV = 3272356035 & ((XV = 251719695 & ((XV = 4278190335 & ((XV &= 1023) | XV << 16)) | XV << 8)) | XV << 4)) | XV << 2)) << 1) | (PV = 1227133513 & ((PV = 3272356035 & ((PV = 251719695 & ((PV = 4278190335 & ((PV &= 1023) | PV << 16)) | PV << 8)) | PV << 4)) | PV << 2)) << 2
    }, XV.deinterleave3 = function(VV, XV) {
      return (VV = 1023 & ((VV = 4278190335 & ((VV = 251719695 & ((VV = 3272356035 & ((VV = VV >>> XV & 1227133513) | VV >>> 2)) | VV >>> 4)) | VV >>> 8)) | VV >>> 16)) << 22 >> 22
    }, XV.nextCombination = function(VV) {
      var XV = VV | VV - 1;
      return XV + 1 | (~XV & -~XV) - 1 >>> PV(VV) + 1
    }
  },
  43141: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      emptyColumnHeight: () => sV,
      loadHeatmapSchematic: () => YV,
      readSchematicBlocks: () => UV
    });
    var tV = PV(2830),
      pV = PV.n(tV),
      fV = PV(2778),
      IV = PV(40605),
      SV = PV(219),
      gV = PV(11060),
      jV = PV(42532);
    const ZV = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      cV = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: ZV
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: ZV
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...ZV, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      bV = pV().Type.forSchema({
        type: "record",
        fields: cV
      }),
      kV = pV().Type.forSchema({
        type: "record",
        fields: [...cV, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...ZV, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: ZV
          }
        }]
      }),
      LV = 2,
      TV = 6,
      wV = 16,
      nV = 4096,
      eV = SV.e.wc,
      sV = -2147483648;
    async function YV(VV) {
      const XV = await (0, jV.d)(),
        PV = await UV(new Uint8Array(await VV.arrayBuffer()), (VV => XV.get(VV)));
      return {
        surface: PV.surface,
        topDown: lV(PV.columnTops)
      }
    }
    async function UV(VV, XV) {
      var PV;
      if (VV.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const tV = new DataView(VV.buffer, VV.byteOffset, VV.byteLength).getUint32(0, !0);
      if (tV > TV) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const pV = (tV >= LV ? kV : bV).decode(fV.Vc.from(VV.subarray(4)), 0).value;
      if (!pV) throw new Error("The file isn't a schematic.");
      if (0 === pV.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const SV = null !== (PV = pV.pasteOffset) && void 0 !== PV ? PV : {
          x: 0,
          y: 0,
          z: 0
        },
        gV = [SV.x, SV.y, SV.z].map((VV => Math.floor(VV / eV))),
        jV = pV.chunkData.map((VV => ({
          x: VV.x + gV[0],
          y: VV.y + gV[1],
          z: VV.z + gV[2],
          rle: VV.rle
        }))),
        ZV = new Map;
      for (const [fV, bV] of jV.entries()) {
        const VV = new Uint16Array(eV ** 3);
        IV.decode(bV.rle, VV), ZV.set(`${bV.x},${bV.y},${bV.z}`, VV), fV % wV === wV - 1 && await EV()
      }
      const cV = (VV, XV, PV) => VV * eV * eV + XV * eV + PV,
        nV = (VV, XV, PV) => {
          var tV, pV;
          const fV = Math.floor(VV / eV),
            IV = Math.floor(XV / eV),
            SV = Math.floor(PV / eV);
          return null !== (tV = null === (pV = ZV.get(`${fV},${IV},${SV}`)) || void 0 === pV ? void 0 : pV[cV(VV - fV * eV, XV - IV * eV, PV - SV * eV)]) && void 0 !== tV ? tV : 0
        },
        YV = new Map,
        UV = [],
        lV = [];
      for (const [fV, IV] of jV.entries()) {
        const VV = ZV.get(`${IV.x},${IV.y},${IV.z}`),
          PV = [IV.x * eV, IV.y * eV, IV.z * eV],
          tV = (XV, tV, pV) => XV < 0 || tV < 0 || pV < 0 || XV >= eV || tV >= eV || pV >= eV ? nV(PV[0] + XV, PV[1] + tV, PV[2] + pV) : VV[cV(XV, tV, pV)],
          pV = `${IV.x},${IV.z}`;
        let SV = YV.get(pV);
        void 0 === SV && (SV = {
          chunkX: IV.x,
          chunkZ: IV.z,
          heights: new Int32Array(eV * eV).fill(sV),
          colours: new Uint8Array(eV * eV * 3)
        }, YV.set(pV, SV));
        for (let fV = 0; fV < eV; fV++)
          for (let pV = 0; pV < eV; pV++)
            for (let IV = 0; IV < eV; IV++) {
              const gV = VV[cV(fV, pV, IV)];
              if (0 === gV) continue;
              const jV = PV[0] + fV,
                ZV = PV[1] + pV,
                bV = PV[2] + IV,
                kV = XV(gV);
              if (null === kV) continue;
              const LV = IV * eV + fV;
              ZV > SV.heights[LV] && (SV.heights[LV] = ZV, SV.colours.set(kV, 3 * LV));
              !CV(gV) && (CV(tV(fV + 1, pV, IV)) || CV(tV(fV - 1, pV, IV)) || CV(tV(fV, pV + 1, IV)) || CV(tV(fV, pV - 1, IV)) || CV(tV(fV, pV, IV + 1)) || CV(tV(fV, pV, IV - 1))) && (UV.push(jV, ZV, bV), lV.push(kV[0], kV[1], kV[2]))
            }
        fV % wV === wV - 1 && await EV()
      }
      if (0 === UV.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: pV.name,
        surface: {
          positions: Int32Array.from(UV),
          colours: Uint8Array.from(lV),
          count: UV.length / 3
        },
        columnTops: [...YV.values()]
      }
    }

    function CV(VV) {
      if (0 === VV) return !0;
      const XV = gV.j[VV];
      return void 0 === XV || XV.Fk || XV.transTex || !1 === XV.solid
    }

    function lV(VV) {
      let XV = 1 / 0,
        PV = -1 / 0,
        tV = 1 / 0,
        pV = -1 / 0;
      for (const {
          chunkX: LV,
          chunkZ: TV,
          heights: wV
        }
        of VV) wV.forEach(((VV, fV) => {
        if (VV === sV) return;
        const IV = LV * eV + fV % eV,
          SV = TV * eV + Math.floor(fV / eV);
        XV = Math.min(XV, IV), PV = Math.max(PV, IV), tV = Math.min(tV, SV), pV = Math.max(pV, SV)
      }));
      const fV = PV - XV + 1,
        IV = pV - tV + 1,
        SV = Math.max(1, Math.ceil(fV / nV), Math.ceil(IV / nV)),
        gV = Math.ceil(fV / SV),
        jV = Math.ceil(IV / SV),
        ZV = document.createElement("canvas");
      ZV.width = gV, ZV.height = jV;
      const cV = ZV.getContext("2d");
      if (!cV) throw new Error("Couldn't draw the schematic from above.");
      const bV = cV.createImageData(gV, jV),
        kV = new Int32Array(gV * jV).fill(sV);
      for (const {
          chunkX: LV,
          chunkZ: TV,
          heights: wV,
          colours: nV
        }
        of VV) wV.forEach(((VV, XV) => {
        const pV = LV * eV + XV % eV,
          fV = TV * eV + Math.floor(XV / eV),
          IV = Math.floor((fV - tV) / SV) * gV + Math.floor((PV - pV) / SV);
        VV === sV || VV <= kV[IV] || (kV[IV] = VV, bV.data.set(nV.subarray(3 * XV, 3 * XV + 3), 4 * IV), bV.data[4 * IV + 3] = 255)
      }));
      return cV.putImageData(bV, 0, 0), {
        maxX: PV,
        minZ: tV,
        width: gV * SV,
        depth: jV * SV,
        canvas: ZV
      }
    }

    function EV() {
      return new Promise((VV => {
        setTimeout(VV, 0)
      }))
    }
  },
  42532: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => pV
    });
    var tV = PV(42534);
    async function pV() {
      const {
        averageColors: VV
      } = await PV.e(249).then((() => PV(36663)));
      return new tV.b(VV)
    }
  },
  42534: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => SV,
      d: () => IV
    });
    var tV = PV(11060);
    const pV = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      fV = [150, 150, 150],
      IV = -2147483648;
    class SV {
      constructor(VV) {
        this.averages = VV, this.byId = new Map
      }
      get(VV) {
        var XV, PV, IV, SV, gV;
        const jV = this.byId.get(VV);
        if (void 0 !== jV) return jV;
        const ZV = null !== (XV = null === (PV = tV.j[VV]) || void 0 === PV ? void 0 : PV.name) && void 0 !== XV ? XV : "",
          cV = ZV.split("|")[0],
          bV = null !== (IV = this.averages[ZV]) && void 0 !== IV ? IV : this.averages[cV],
          kV = null !== (SV = null !== (gV = null === bV || void 0 === bV ? void 0 : bV[0]) && void 0 !== gV ? gV : pV[cV]) && void 0 !== SV ? SV : 0 === (null === bV || void 0 === bV ? void 0 : bV.length) ? null : fV;
        return this.byId.set(VV, kV), kV
      }
      getDrawnIds() {
        const VV = new Uint8Array(65536);
        for (let XV = 1; XV < 65536; XV++) void 0 !== tV.j[XV] && null !== this.get(XV) && (VV[XV] = 1);
        return VV
      }
      drawPixel(VV, XV, PV, tV, pV, fV) {
        const SV = function(VV, XV, PV) {
            const tV = VV - XV + (VV - PV);
            return Math.max(.65, Math.min(1.2, .97 + .055 * tV))
          }(tV, pV === IV ? tV : pV, fV === IV ? tV : fV),
          gV = this.get(PV);
        VV[XV] = gV[0] * SV, VV[XV + 1] = gV[1] * SV, VV[XV + 2] = gV[2] * SV, VV[XV + 3] = 255
      }
    }
  },
  11134: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => pV,
      d: () => fV
    });
    var tV = PV(11101);
    const pV = "Air",
      fV = Object.freeze(new tV.h(pV, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);