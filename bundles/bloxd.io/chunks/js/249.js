export const id = 249;
export const ids = [249];
export const modules = {
  42011: (OO, yO, EO) => {
    var kO = EO(42017);

    function LO(OO) {
      for (var yO, EO, LO = 0, zO = OO.length, nO = 0; nO < OO.length;) {
        for (yO = OO[nO], EO = 0; nO < zO && OO[nO] === yO;) ++nO, ++EO;
        LO += kO.log2(EO) / 7 | 0, LO += kO.log2(yO >>> 0) / 7 | 0, LO += 2
      }
      return LO
    }
    yO.size = LO, yO.encode = function(OO, yO) {
      yO || (yO = new Uint8Array(LO(OO)));
      for (var EO, kO, zO = 0, nO = yO.length, dO = 0; dO < OO.length;) {
        for (EO = OO[dO], kO = 0; dO < OO.length && OO[dO] === EO;) ++dO, ++kO;
        for (; zO < nO && kO >= 128;) yO[zO++] = 128 + (127 & kO), kO >>>= 7;
        if (zO >= nO) throw new Error("RLE buffer overflow");
        for (yO[zO++] = kO, EO >>>= 0; zO < nO && EO >= 128;) yO[zO++] = 128 + (127 & EO), EO >>>= 7;
        if (zO >= nO) throw new Error("RLE buffer overflow");
        yO[zO++] = EO
      }
      return yO
    }, yO.decode = function(OO, yO) {
      for (var EO, kO, LO, zO, nO = yO.length, dO = OO.length, BO = 0, HO = 0; HO < dO;) {
        for (EO = 0, kO = 0; HO < dO && OO[HO] >= 128;) EO += (127 & OO[HO++]) << kO, kO += 7;
        if (EO += OO[HO++] << kO, HO >= dO) throw new Error("RLE buffer underrun");
        if (BO + EO > nO) throw new Error("Chunk buffer overflow");
        for (LO = 0, kO = 0; HO < dO && OO[HO] >= 128;) LO += (127 & OO[HO++]) << kO, kO += 7;
        if (HO >= dO) throw new Error("RLE buffer underrun");
        for (LO += OO[HO++] << kO, zO = 0; zO < EO; ++zO) yO[BO++] = LO
      }
      return yO
    }
  },
  42017: (OO, yO) => {
    function EO(OO) {
      var yO = 32;
      return (OO &= -OO) && yO--, 65535 & OO && (yO -= 16), 16711935 & OO && (yO -= 8), 252645135 & OO && (yO -= 4), 858993459 & OO && (yO -= 2), 1431655765 & OO && (yO -= 1), yO
    }
    yO.INT_BITS = 32, yO.INT_MAX = 2147483647, yO.INT_MIN = -1 << 31, yO.sign = function(OO) {
      return (OO > 0) - (OO < 0)
    }, yO.abs = function(OO) {
      var yO = OO >> 31;
      return (OO ^ yO) - yO
    }, yO.min = function(OO, yO) {
      return yO ^ (OO ^ yO) & -(OO < yO)
    }, yO.max = function(OO, yO) {
      return OO ^ (OO ^ yO) & -(OO < yO)
    }, yO.isPow2 = function(OO) {
      return !(OO & OO - 1) && !!OO
    }, yO.log2 = function(OO) {
      var yO, EO;
      return yO = (OO > 65535) << 4, yO |= EO = ((OO >>>= yO) > 255) << 3, yO |= EO = ((OO >>>= EO) > 15) << 2, (yO |= EO = ((OO >>>= EO) > 3) << 1) | (OO >>>= EO) >> 1
    }, yO.log10 = function(OO) {
      return OO >= 1e9 ? 9 : OO >= 1e8 ? 8 : OO >= 1e7 ? 7 : OO >= 1e6 ? 6 : OO >= 1e5 ? 5 : OO >= 1e4 ? 4 : OO >= 1e3 ? 3 : OO >= 100 ? 2 : OO >= 10 ? 1 : 0
    }, yO.popCount = function(OO) {
      return 16843009 * ((OO = (858993459 & (OO -= OO >>> 1 & 1431655765)) + (OO >>> 2 & 858993459)) + (OO >>> 4) & 252645135) >>> 24
    }, yO.countTrailingZeros = EO, yO.nextPow2 = function(OO) {
      return OO += 0 === OO, --OO, OO |= OO >>> 1, OO |= OO >>> 2, OO |= OO >>> 4, OO |= OO >>> 8, (OO |= OO >>> 16) + 1
    }, yO.prevPow2 = function(OO) {
      return OO |= OO >>> 1, OO |= OO >>> 2, OO |= OO >>> 4, OO |= OO >>> 8, (OO |= OO >>> 16) - (OO >>> 1)
    }, yO.parity = function(OO) {
      return OO ^= OO >>> 16, OO ^= OO >>> 8, OO ^= OO >>> 4, 27030 >>> (OO &= 15) & 1
    };
    var kO = new Array(256);
    ! function(OO) {
      for (var yO = 0; yO < 256; ++yO) {
        var EO = yO,
          kO = yO,
          LO = 7;
        for (EO >>>= 1; EO; EO >>>= 1) kO <<= 1, kO |= 1 & EO, --LO;
        OO[yO] = kO << LO & 255
      }
    }(kO), yO.reverse = function(OO) {
      return kO[255 & OO] << 24 | kO[OO >>> 8 & 255] << 16 | kO[OO >>> 16 & 255] << 8 | kO[OO >>> 24 & 255]
    }, yO.interleave2 = function(OO, yO) {
      return (OO = 1431655765 & ((OO = 858993459 & ((OO = 252645135 & ((OO = 16711935 & ((OO &= 65535) | OO << 8)) | OO << 4)) | OO << 2)) | OO << 1)) | (yO = 1431655765 & ((yO = 858993459 & ((yO = 252645135 & ((yO = 16711935 & ((yO &= 65535) | yO << 8)) | yO << 4)) | yO << 2)) | yO << 1)) << 1
    }, yO.deinterleave2 = function(OO, yO) {
      return (OO = 65535 & ((OO = 16711935 & ((OO = 252645135 & ((OO = 858993459 & ((OO = OO >>> yO & 1431655765) | OO >>> 1)) | OO >>> 2)) | OO >>> 4)) | OO >>> 16)) << 16 >> 16
    }, yO.interleave3 = function(OO, yO, EO) {
      return OO = 1227133513 & ((OO = 3272356035 & ((OO = 251719695 & ((OO = 4278190335 & ((OO &= 1023) | OO << 16)) | OO << 8)) | OO << 4)) | OO << 2), (OO |= (yO = 1227133513 & ((yO = 3272356035 & ((yO = 251719695 & ((yO = 4278190335 & ((yO &= 1023) | yO << 16)) | yO << 8)) | yO << 4)) | yO << 2)) << 1) | (EO = 1227133513 & ((EO = 3272356035 & ((EO = 251719695 & ((EO = 4278190335 & ((EO &= 1023) | EO << 16)) | EO << 8)) | EO << 4)) | EO << 2)) << 2
    }, yO.deinterleave3 = function(OO, yO) {
      return (OO = 1023 & ((OO = 4278190335 & ((OO = 251719695 & ((OO = 3272356035 & ((OO = OO >>> yO & 1227133513) | OO >>> 2)) | OO >>> 4)) | OO >>> 8)) | OO >>> 16)) << 22 >> 22
    }, yO.nextCombination = function(OO) {
      var yO = OO | OO - 1;
      return yO + 1 | (~yO & -~yO) - 1 >>> EO(OO) + 1
    }
  },
  42005: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      emptyColumnHeight: () => RO,
      loadHeatmapSchematic: () => KO,
      readSchematicBlocks: () => cO
    });
    var kO = EO(3246),
      LO = EO.n(kO),
      zO = EO(3217),
      nO = EO(42011),
      dO = EO(809),
      BO = EO(12305),
      HO = EO(42026);
    const QO = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      hO = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: QO
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: QO
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...QO, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      VO = LO().Type.forSchema({
        type: "record",
        fields: hO
      }),
      tO = LO().Type.forSchema({
        type: "record",
        fields: [...hO, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...QO, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: QO
          }
        }]
      }),
      gO = 2,
      wO = 6,
      bO = 16,
      DO = 4096,
      UO = dO.i.Zh,
      RO = -2147483648;
    async function KO(OO) {
      const yO = await (0, HO.b)(),
        EO = await cO(new Uint8Array(await OO.arrayBuffer()), (OO => yO.get(OO)));
      return {
        surface: EO.surface,
        topDown: fO(EO.columnTops)
      }
    }
    async function cO(OO, yO) {
      var EO;
      if (OO.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const kO = new DataView(OO.buffer, OO.byteOffset, OO.byteLength).getUint32(0, !0);
      if (kO > wO) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const LO = (kO >= gO ? tO : VO).decode(zO.Hh.from(OO.subarray(4)), 0).value;
      if (!LO) throw new Error("The file isn't a schematic.");
      if (0 === LO.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const dO = null !== (EO = LO.pasteOffset) && void 0 !== EO ? EO : {
          x: 0,
          y: 0,
          z: 0
        },
        BO = [dO.x, dO.y, dO.z].map((OO => Math.floor(OO / UO))),
        HO = LO.chunkData.map((OO => ({
          x: OO.x + BO[0],
          y: OO.y + BO[1],
          z: OO.z + BO[2],
          rle: OO.rle
        }))),
        QO = new Map;
      for (const [zO, VO] of HO.entries()) {
        const OO = new Uint16Array(UO ** 3);
        nO.decode(VO.rle, OO), QO.set(`${VO.x},${VO.y},${VO.z}`, OO), zO % bO === bO - 1 && await GO()
      }
      const hO = (OO, yO, EO) => OO * UO * UO + yO * UO + EO,
        DO = (OO, yO, EO) => {
          var kO, LO;
          const zO = Math.floor(OO / UO),
            nO = Math.floor(yO / UO),
            dO = Math.floor(EO / UO);
          return null !== (kO = null === (LO = QO.get(`${zO},${nO},${dO}`)) || void 0 === LO ? void 0 : LO[hO(OO - zO * UO, yO - nO * UO, EO - dO * UO)]) && void 0 !== kO ? kO : 0
        },
        KO = new Map,
        cO = [],
        fO = [];
      for (const [zO, nO] of HO.entries()) {
        const OO = QO.get(`${nO.x},${nO.y},${nO.z}`),
          EO = [nO.x * UO, nO.y * UO, nO.z * UO],
          kO = (yO, kO, LO) => yO < 0 || kO < 0 || LO < 0 || yO >= UO || kO >= UO || LO >= UO ? DO(EO[0] + yO, EO[1] + kO, EO[2] + LO) : OO[hO(yO, kO, LO)],
          LO = `${nO.x},${nO.z}`;
        let dO = KO.get(LO);
        void 0 === dO && (dO = {
          chunkX: nO.x,
          chunkZ: nO.z,
          heights: new Int32Array(UO * UO).fill(RO),
          colours: new Uint8Array(UO * UO * 3)
        }, KO.set(LO, dO));
        for (let zO = 0; zO < UO; zO++)
          for (let LO = 0; LO < UO; LO++)
            for (let nO = 0; nO < UO; nO++) {
              const BO = OO[hO(zO, LO, nO)];
              if (0 === BO) continue;
              const HO = EO[0] + zO,
                QO = EO[1] + LO,
                VO = EO[2] + nO,
                tO = yO(BO);
              if (null === tO) continue;
              const gO = nO * UO + zO;
              QO > dO.heights[gO] && (dO.heights[gO] = QO, dO.colours.set(tO, 3 * gO));
              !FO(BO) && (FO(kO(zO + 1, LO, nO)) || FO(kO(zO - 1, LO, nO)) || FO(kO(zO, LO + 1, nO)) || FO(kO(zO, LO - 1, nO)) || FO(kO(zO, LO, nO + 1)) || FO(kO(zO, LO, nO - 1))) && (cO.push(HO, QO, VO), fO.push(tO[0], tO[1], tO[2]))
            }
        zO % bO === bO - 1 && await GO()
      }
      if (0 === cO.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: LO.name,
        surface: {
          positions: Int32Array.from(cO),
          colours: Uint8Array.from(fO),
          count: cO.length / 3
        },
        columnTops: [...KO.values()]
      }
    }

    function FO(OO) {
      if (0 === OO) return !0;
      const yO = BO.h[OO];
      return void 0 === yO || yO.kV || yO.transTex || !1 === yO.solid
    }

    function fO(OO) {
      let yO = 1 / 0,
        EO = -1 / 0,
        kO = 1 / 0,
        LO = -1 / 0;
      for (const {
          chunkX: gO,
          chunkZ: wO,
          heights: bO
        }
        of OO) bO.forEach(((OO, zO) => {
        if (OO === RO) return;
        const nO = gO * UO + zO % UO,
          dO = wO * UO + Math.floor(zO / UO);
        yO = Math.min(yO, nO), EO = Math.max(EO, nO), kO = Math.min(kO, dO), LO = Math.max(LO, dO)
      }));
      const zO = EO - yO + 1,
        nO = LO - kO + 1,
        dO = Math.max(1, Math.ceil(zO / DO), Math.ceil(nO / DO)),
        BO = Math.ceil(zO / dO),
        HO = Math.ceil(nO / dO),
        QO = document.createElement("canvas");
      QO.width = BO, QO.height = HO;
      const hO = QO.getContext("2d");
      if (!hO) throw new Error("Couldn't draw the schematic from above.");
      const VO = hO.createImageData(BO, HO),
        tO = new Int32Array(BO * HO).fill(RO);
      for (const {
          chunkX: gO,
          chunkZ: wO,
          heights: bO,
          colours: DO
        }
        of OO) bO.forEach(((OO, yO) => {
        const LO = gO * UO + yO % UO,
          zO = wO * UO + Math.floor(yO / UO),
          nO = Math.floor((zO - kO) / dO) * BO + Math.floor((EO - LO) / dO);
        OO === RO || OO <= tO[nO] || (tO[nO] = OO, VO.data.set(DO.subarray(3 * yO, 3 * yO + 3), 4 * nO), VO.data[4 * nO + 3] = 255)
      }));
      return hO.putImageData(VO, 0, 0), {
        maxX: EO,
        minZ: kO,
        width: BO * dO,
        depth: HO * dO,
        canvas: QO
      }
    }

    function GO() {
      return new Promise((OO => {
        setTimeout(OO, 0)
      }))
    }
  },
  42026: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => LO
    });
    var kO = EO(42032);
    async function LO() {
      const {
        averageColors: OO
      } = await EO.e(10).then((() => EO(38471)));
      return new kO.e(OO)
    }
  },
  42032: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => dO,
      i: () => nO
    });
    var kO = EO(12305);
    const LO = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      zO = [150, 150, 150],
      nO = -2147483648;
    class dO {
      constructor(OO) {
        this.averages = OO, this.byId = new Map
      }
      get(OO) {
        var yO, EO, nO, dO, BO;
        const HO = this.byId.get(OO);
        if (void 0 !== HO) return HO;
        const QO = null !== (yO = null === (EO = kO.h[OO]) || void 0 === EO ? void 0 : EO.name) && void 0 !== yO ? yO : "",
          hO = QO.split("|")[0],
          VO = null !== (nO = this.averages[QO]) && void 0 !== nO ? nO : this.averages[hO],
          tO = null !== (dO = null !== (BO = null === VO || void 0 === VO ? void 0 : VO[0]) && void 0 !== BO ? BO : LO[hO]) && void 0 !== dO ? dO : 0 === (null === VO || void 0 === VO ? void 0 : VO.length) ? null : zO;
        return this.byId.set(OO, tO), tO
      }
      getDrawnIds() {
        const OO = new Uint8Array(65536);
        for (let yO = 1; yO < 65536; yO++) void 0 !== kO.h[yO] && null !== this.get(yO) && (OO[yO] = 1);
        return OO
      }
      drawPixel(OO, yO, EO, kO, LO, zO) {
        const dO = function(OO, yO, EO) {
            const kO = OO - yO + (OO - EO);
            return Math.max(.65, Math.min(1.2, .97 + .055 * kO))
          }(kO, LO === nO ? kO : LO, zO === nO ? kO : zO),
          BO = this.get(EO);
        OO[yO] = BO[0] * dO, OO[yO + 1] = BO[1] * dO, OO[yO + 2] = BO[2] * dO, OO[yO + 3] = 255
      }
    }
  },
  12428: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => LO,
      h: () => zO
    });
    var kO = EO(12338);
    const LO = "Air",
      zO = Object.freeze(new kO.h(LO, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);