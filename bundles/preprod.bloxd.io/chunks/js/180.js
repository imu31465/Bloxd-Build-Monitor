export const id = 180;
export const ids = [180];
export const modules = {
  42989: (OO, DO, MO) => {
    var TO = MO(42991);

    function SO(OO) {
      for (var DO, MO, SO = 0, HO = OO.length, IO = 0; IO < OO.length;) {
        for (DO = OO[IO], MO = 0; IO < HO && OO[IO] === DO;) ++IO, ++MO;
        SO += TO.log2(MO) / 7 | 0, SO += TO.log2(DO >>> 0) / 7 | 0, SO += 2
      }
      return SO
    }
    DO.size = SO, DO.encode = function(OO, DO) {
      DO || (DO = new Uint8Array(SO(OO)));
      for (var MO, TO, HO = 0, IO = DO.length, uO = 0; uO < OO.length;) {
        for (MO = OO[uO], TO = 0; uO < OO.length && OO[uO] === MO;) ++uO, ++TO;
        for (; HO < IO && TO >= 128;) DO[HO++] = 128 + (127 & TO), TO >>>= 7;
        if (HO >= IO) throw new Error("RLE buffer overflow");
        for (DO[HO++] = TO, MO >>>= 0; HO < IO && MO >= 128;) DO[HO++] = 128 + (127 & MO), MO >>>= 7;
        if (HO >= IO) throw new Error("RLE buffer overflow");
        DO[HO++] = MO
      }
      return DO
    }, DO.decode = function(OO, DO) {
      for (var MO, TO, SO, HO, IO = DO.length, uO = OO.length, kO = 0, aO = 0; aO < uO;) {
        for (MO = 0, TO = 0; aO < uO && OO[aO] >= 128;) MO += (127 & OO[aO++]) << TO, TO += 7;
        if (MO += OO[aO++] << TO, aO >= uO) throw new Error("RLE buffer underrun");
        if (kO + MO > IO) throw new Error("Chunk buffer overflow");
        for (SO = 0, TO = 0; aO < uO && OO[aO] >= 128;) SO += (127 & OO[aO++]) << TO, TO += 7;
        if (aO >= uO) throw new Error("RLE buffer underrun");
        for (SO += OO[aO++] << TO, HO = 0; HO < MO; ++HO) DO[kO++] = SO
      }
      return DO
    }
  },
  42991: (OO, DO) => {
    function MO(OO) {
      var DO = 32;
      return (OO &= -OO) && DO--, 65535 & OO && (DO -= 16), 16711935 & OO && (DO -= 8), 252645135 & OO && (DO -= 4), 858993459 & OO && (DO -= 2), 1431655765 & OO && (DO -= 1), DO
    }
    DO.INT_BITS = 32, DO.INT_MAX = 2147483647, DO.INT_MIN = -1 << 31, DO.sign = function(OO) {
      return (OO > 0) - (OO < 0)
    }, DO.abs = function(OO) {
      var DO = OO >> 31;
      return (OO ^ DO) - DO
    }, DO.min = function(OO, DO) {
      return DO ^ (OO ^ DO) & -(OO < DO)
    }, DO.max = function(OO, DO) {
      return OO ^ (OO ^ DO) & -(OO < DO)
    }, DO.isPow2 = function(OO) {
      return !(OO & OO - 1) && !!OO
    }, DO.log2 = function(OO) {
      var DO, MO;
      return DO = (OO > 65535) << 4, DO |= MO = ((OO >>>= DO) > 255) << 3, DO |= MO = ((OO >>>= MO) > 15) << 2, (DO |= MO = ((OO >>>= MO) > 3) << 1) | (OO >>>= MO) >> 1
    }, DO.log10 = function(OO) {
      return OO >= 1e9 ? 9 : OO >= 1e8 ? 8 : OO >= 1e7 ? 7 : OO >= 1e6 ? 6 : OO >= 1e5 ? 5 : OO >= 1e4 ? 4 : OO >= 1e3 ? 3 : OO >= 100 ? 2 : OO >= 10 ? 1 : 0
    }, DO.popCount = function(OO) {
      return 16843009 * ((OO = (858993459 & (OO -= OO >>> 1 & 1431655765)) + (OO >>> 2 & 858993459)) + (OO >>> 4) & 252645135) >>> 24
    }, DO.countTrailingZeros = MO, DO.nextPow2 = function(OO) {
      return OO += 0 === OO, --OO, OO |= OO >>> 1, OO |= OO >>> 2, OO |= OO >>> 4, OO |= OO >>> 8, (OO |= OO >>> 16) + 1
    }, DO.prevPow2 = function(OO) {
      return OO |= OO >>> 1, OO |= OO >>> 2, OO |= OO >>> 4, OO |= OO >>> 8, (OO |= OO >>> 16) - (OO >>> 1)
    }, DO.parity = function(OO) {
      return OO ^= OO >>> 16, OO ^= OO >>> 8, OO ^= OO >>> 4, 27030 >>> (OO &= 15) & 1
    };
    var TO = new Array(256);
    ! function(OO) {
      for (var DO = 0; DO < 256; ++DO) {
        var MO = DO,
          TO = DO,
          SO = 7;
        for (MO >>>= 1; MO; MO >>>= 1) TO <<= 1, TO |= 1 & MO, --SO;
        OO[DO] = TO << SO & 255
      }
    }(TO), DO.reverse = function(OO) {
      return TO[255 & OO] << 24 | TO[OO >>> 8 & 255] << 16 | TO[OO >>> 16 & 255] << 8 | TO[OO >>> 24 & 255]
    }, DO.interleave2 = function(OO, DO) {
      return (OO = 1431655765 & ((OO = 858993459 & ((OO = 252645135 & ((OO = 16711935 & ((OO &= 65535) | OO << 8)) | OO << 4)) | OO << 2)) | OO << 1)) | (DO = 1431655765 & ((DO = 858993459 & ((DO = 252645135 & ((DO = 16711935 & ((DO &= 65535) | DO << 8)) | DO << 4)) | DO << 2)) | DO << 1)) << 1
    }, DO.deinterleave2 = function(OO, DO) {
      return (OO = 65535 & ((OO = 16711935 & ((OO = 252645135 & ((OO = 858993459 & ((OO = OO >>> DO & 1431655765) | OO >>> 1)) | OO >>> 2)) | OO >>> 4)) | OO >>> 16)) << 16 >> 16
    }, DO.interleave3 = function(OO, DO, MO) {
      return OO = 1227133513 & ((OO = 3272356035 & ((OO = 251719695 & ((OO = 4278190335 & ((OO &= 1023) | OO << 16)) | OO << 8)) | OO << 4)) | OO << 2), (OO |= (DO = 1227133513 & ((DO = 3272356035 & ((DO = 251719695 & ((DO = 4278190335 & ((DO &= 1023) | DO << 16)) | DO << 8)) | DO << 4)) | DO << 2)) << 1) | (MO = 1227133513 & ((MO = 3272356035 & ((MO = 251719695 & ((MO = 4278190335 & ((MO &= 1023) | MO << 16)) | MO << 8)) | MO << 4)) | MO << 2)) << 2
    }, DO.deinterleave3 = function(OO, DO) {
      return (OO = 1023 & ((OO = 4278190335 & ((OO = 251719695 & ((OO = 3272356035 & ((OO = OO >>> DO & 1227133513) | OO >>> 2)) | OO >>> 4)) | OO >>> 8)) | OO >>> 16)) << 22 >> 22
    }, DO.nextCombination = function(OO) {
      var DO = OO | OO - 1;
      return DO + 1 | (~DO & -~DO) - 1 >>> MO(OO) + 1
    }
  },
  42981: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      emptyColumnHeight: () => wO,
      loadHeatmapSchematic: () => CO,
      readSchematicBlocks: () => ZO
    });
    var TO = MO(3419),
      SO = MO.n(TO),
      HO = MO(3374),
      IO = MO(42989),
      uO = MO(861),
      kO = MO(9579),
      aO = MO(42998);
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
      LO = [{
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
      gO = SO().Type.forSchema({
        type: "record",
        fields: LO
      }),
      zO = SO().Type.forSchema({
        type: "record",
        fields: [...LO, {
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
      EO = 2,
      PO = 6,
      xO = 16,
      XO = 4096,
      pO = uO.g.UL,
      wO = -2147483648;
    async function CO(OO) {
      const DO = await (0, aO.c)(),
        MO = await ZO(new Uint8Array(await OO.arrayBuffer()), (OO => DO.get(OO)));
      return {
        surface: MO.surface,
        topDown: UO(MO.columnTops)
      }
    }
    async function ZO(OO, DO) {
      var MO;
      if (OO.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const TO = new DataView(OO.buffer, OO.byteOffset, OO.byteLength).getUint32(0, !0);
      if (TO > PO) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const SO = (TO >= EO ? zO : gO).decode(HO.aL.from(OO.subarray(4)), 0).value;
      if (!SO) throw new Error("The file isn't a schematic.");
      if (0 === SO.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const uO = null !== (MO = SO.pasteOffset) && void 0 !== MO ? MO : {
          x: 0,
          y: 0,
          z: 0
        },
        kO = [uO.x, uO.y, uO.z].map((OO => Math.floor(OO / pO))),
        aO = SO.chunkData.map((OO => ({
          x: OO.x + kO[0],
          y: OO.y + kO[1],
          z: OO.z + kO[2],
          rle: OO.rle
        }))),
        QO = new Map;
      for (const [HO, gO] of aO.entries()) {
        const OO = new Uint16Array(pO ** 3);
        IO.decode(gO.rle, OO), QO.set(`${gO.x},${gO.y},${gO.z}`, OO), HO % xO === xO - 1 && await sO()
      }
      const LO = (OO, DO, MO) => OO * pO * pO + DO * pO + MO,
        XO = (OO, DO, MO) => {
          var TO, SO;
          const HO = Math.floor(OO / pO),
            IO = Math.floor(DO / pO),
            uO = Math.floor(MO / pO);
          return null !== (TO = null === (SO = QO.get(`${HO},${IO},${uO}`)) || void 0 === SO ? void 0 : SO[LO(OO - HO * pO, DO - IO * pO, MO - uO * pO)]) && void 0 !== TO ? TO : 0
        },
        CO = new Map,
        ZO = [],
        UO = [];
      for (const [HO, IO] of aO.entries()) {
        const OO = QO.get(`${IO.x},${IO.y},${IO.z}`),
          MO = [IO.x * pO, IO.y * pO, IO.z * pO],
          TO = (DO, TO, SO) => DO < 0 || TO < 0 || SO < 0 || DO >= pO || TO >= pO || SO >= pO ? XO(MO[0] + DO, MO[1] + TO, MO[2] + SO) : OO[LO(DO, TO, SO)],
          SO = `${IO.x},${IO.z}`;
        let uO = CO.get(SO);
        void 0 === uO && (uO = {
          chunkX: IO.x,
          chunkZ: IO.z,
          heights: new Int32Array(pO * pO).fill(wO),
          colours: new Uint8Array(pO * pO * 3)
        }, CO.set(SO, uO));
        for (let HO = 0; HO < pO; HO++)
          for (let SO = 0; SO < pO; SO++)
            for (let IO = 0; IO < pO; IO++) {
              const kO = OO[LO(HO, SO, IO)];
              if (0 === kO) continue;
              const aO = MO[0] + HO,
                QO = MO[1] + SO,
                gO = MO[2] + IO,
                zO = DO(kO);
              if (null === zO) continue;
              const EO = IO * pO + HO;
              QO > uO.heights[EO] && (uO.heights[EO] = QO, uO.colours.set(zO, 3 * EO));
              !KO(kO) && (KO(TO(HO + 1, SO, IO)) || KO(TO(HO - 1, SO, IO)) || KO(TO(HO, SO + 1, IO)) || KO(TO(HO, SO - 1, IO)) || KO(TO(HO, SO, IO + 1)) || KO(TO(HO, SO, IO - 1))) && (ZO.push(aO, QO, gO), UO.push(zO[0], zO[1], zO[2]))
            }
        HO % xO === xO - 1 && await sO()
      }
      if (0 === ZO.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: SO.name,
        surface: {
          positions: Int32Array.from(ZO),
          colours: Uint8Array.from(UO),
          count: ZO.length / 3
        },
        columnTops: [...CO.values()]
      }
    }

    function KO(OO) {
      if (0 === OO) return !0;
      const DO = kO.j[OO];
      return void 0 === DO || DO.bL || DO.transTex || !1 === DO.solid
    }

    function UO(OO) {
      let DO = 1 / 0,
        MO = -1 / 0,
        TO = 1 / 0,
        SO = -1 / 0;
      for (const {
          chunkX: EO,
          chunkZ: PO,
          heights: xO
        }
        of OO) xO.forEach(((OO, HO) => {
        if (OO === wO) return;
        const IO = EO * pO + HO % pO,
          uO = PO * pO + Math.floor(HO / pO);
        DO = Math.min(DO, IO), MO = Math.max(MO, IO), TO = Math.min(TO, uO), SO = Math.max(SO, uO)
      }));
      const HO = MO - DO + 1,
        IO = SO - TO + 1,
        uO = Math.max(1, Math.ceil(HO / XO), Math.ceil(IO / XO)),
        kO = Math.ceil(HO / uO),
        aO = Math.ceil(IO / uO),
        QO = document.createElement("canvas");
      QO.width = kO, QO.height = aO;
      const LO = QO.getContext("2d");
      if (!LO) throw new Error("Couldn't draw the schematic from above.");
      const gO = LO.createImageData(kO, aO),
        zO = new Int32Array(kO * aO).fill(wO);
      for (const {
          chunkX: EO,
          chunkZ: PO,
          heights: xO,
          colours: XO
        }
        of OO) xO.forEach(((OO, DO) => {
        const SO = EO * pO + DO % pO,
          HO = PO * pO + Math.floor(DO / pO),
          IO = Math.floor((HO - TO) / uO) * kO + Math.floor((MO - SO) / uO);
        OO === wO || OO <= zO[IO] || (zO[IO] = OO, gO.data.set(XO.subarray(3 * DO, 3 * DO + 3), 4 * IO), gO.data[4 * IO + 3] = 255)
      }));
      return LO.putImageData(gO, 0, 0), {
        maxX: MO,
        minZ: TO,
        width: kO * uO,
        depth: aO * uO,
        canvas: QO
      }
    }

    function sO() {
      return new Promise((OO => {
        setTimeout(OO, 0)
      }))
    }
  },
  42998: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => SO
    });
    var TO = MO(43007);
    async function SO() {
      const {
        averageColors: OO
      } = await MO.e(10).then((() => MO(39242)));
      return new TO.b(OO)
    }
  },
  43007: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => uO,
      d: () => IO
    });
    var TO = MO(9579);
    const SO = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      HO = [150, 150, 150],
      IO = -2147483648;
    class uO {
      constructor(OO) {
        this.averages = OO, this.byId = new Map
      }
      get(OO) {
        var DO, MO, IO, uO, kO;
        const aO = this.byId.get(OO);
        if (void 0 !== aO) return aO;
        const QO = null !== (DO = null === (MO = TO.j[OO]) || void 0 === MO ? void 0 : MO.name) && void 0 !== DO ? DO : "",
          LO = QO.split("|")[0],
          gO = null !== (IO = this.averages[QO]) && void 0 !== IO ? IO : this.averages[LO],
          zO = null !== (uO = null !== (kO = null === gO || void 0 === gO ? void 0 : gO[0]) && void 0 !== kO ? kO : SO[LO]) && void 0 !== uO ? uO : 0 === (null === gO || void 0 === gO ? void 0 : gO.length) ? null : HO;
        return this.byId.set(OO, zO), zO
      }
      getDrawnIds() {
        const OO = new Uint8Array(65536);
        for (let DO = 1; DO < 65536; DO++) void 0 !== TO.j[DO] && null !== this.get(DO) && (OO[DO] = 1);
        return OO
      }
      drawPixel(OO, DO, MO, TO, SO, HO) {
        const uO = function(OO, DO, MO) {
            const TO = OO - DO + (OO - MO);
            return Math.max(.65, Math.min(1.2, .97 + .055 * TO))
          }(TO, SO === IO ? TO : SO, HO === IO ? TO : HO),
          kO = this.get(MO);
        OO[DO] = kO[0] * uO, OO[DO + 1] = kO[1] * uO, OO[DO + 2] = kO[2] * uO, OO[DO + 3] = 255
      }
    }
  },
  9713: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => SO,
      h: () => HO
    });
    var TO = MO(9620);
    const SO = "Air",
      HO = Object.freeze(new TO.h(SO, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);