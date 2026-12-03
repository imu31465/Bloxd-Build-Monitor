export const id = 227;
export const ids = [227];
export const modules = {
  40904: (II, RI, sI) => {
    var WI = sI(40907);

    function QI(II) {
      for (var RI, sI, QI = 0, TI = II.length, eI = 0; eI < II.length;) {
        for (RI = II[eI], sI = 0; eI < TI && II[eI] === RI;) ++eI, ++sI;
        QI += WI.log2(sI) / 7 | 0, QI += WI.log2(RI >>> 0) / 7 | 0, QI += 2
      }
      return QI
    }
    RI.size = QI, RI.encode = function(II, RI) {
      RI || (RI = new Uint8Array(QI(II)));
      for (var sI, WI, TI = 0, eI = RI.length, gI = 0; gI < II.length;) {
        for (sI = II[gI], WI = 0; gI < II.length && II[gI] === sI;) ++gI, ++WI;
        for (; TI < eI && WI >= 128;) RI[TI++] = 128 + (127 & WI), WI >>>= 7;
        if (TI >= eI) throw new Error("RLE buffer overflow");
        for (RI[TI++] = WI, sI >>>= 0; TI < eI && sI >= 128;) RI[TI++] = 128 + (127 & sI), sI >>>= 7;
        if (TI >= eI) throw new Error("RLE buffer overflow");
        RI[TI++] = sI
      }
      return RI
    }, RI.decode = function(II, RI) {
      for (var sI, WI, QI, TI, eI = RI.length, gI = II.length, MI = 0, OI = 0; OI < gI;) {
        for (sI = 0, WI = 0; OI < gI && II[OI] >= 128;) sI += (127 & II[OI++]) << WI, WI += 7;
        if (sI += II[OI++] << WI, OI >= gI) throw new Error("RLE buffer underrun");
        if (MI + sI > eI) throw new Error("Chunk buffer overflow");
        for (QI = 0, WI = 0; OI < gI && II[OI] >= 128;) QI += (127 & II[OI++]) << WI, WI += 7;
        if (OI >= gI) throw new Error("RLE buffer underrun");
        for (QI += II[OI++] << WI, TI = 0; TI < sI; ++TI) RI[MI++] = QI
      }
      return RI
    }
  },
  40907: (II, RI) => {
    function sI(II) {
      var RI = 32;
      return (II &= -II) && RI--, 65535 & II && (RI -= 16), 16711935 & II && (RI -= 8), 252645135 & II && (RI -= 4), 858993459 & II && (RI -= 2), 1431655765 & II && (RI -= 1), RI
    }
    RI.INT_BITS = 32, RI.INT_MAX = 2147483647, RI.INT_MIN = -1 << 31, RI.sign = function(II) {
      return (II > 0) - (II < 0)
    }, RI.abs = function(II) {
      var RI = II >> 31;
      return (II ^ RI) - RI
    }, RI.min = function(II, RI) {
      return RI ^ (II ^ RI) & -(II < RI)
    }, RI.max = function(II, RI) {
      return II ^ (II ^ RI) & -(II < RI)
    }, RI.isPow2 = function(II) {
      return !(II & II - 1) && !!II
    }, RI.log2 = function(II) {
      var RI, sI;
      return RI = (II > 65535) << 4, RI |= sI = ((II >>>= RI) > 255) << 3, RI |= sI = ((II >>>= sI) > 15) << 2, (RI |= sI = ((II >>>= sI) > 3) << 1) | (II >>>= sI) >> 1
    }, RI.log10 = function(II) {
      return II >= 1e9 ? 9 : II >= 1e8 ? 8 : II >= 1e7 ? 7 : II >= 1e6 ? 6 : II >= 1e5 ? 5 : II >= 1e4 ? 4 : II >= 1e3 ? 3 : II >= 100 ? 2 : II >= 10 ? 1 : 0
    }, RI.popCount = function(II) {
      return 16843009 * ((II = (858993459 & (II -= II >>> 1 & 1431655765)) + (II >>> 2 & 858993459)) + (II >>> 4) & 252645135) >>> 24
    }, RI.countTrailingZeros = sI, RI.nextPow2 = function(II) {
      return II += 0 === II, --II, II |= II >>> 1, II |= II >>> 2, II |= II >>> 4, II |= II >>> 8, (II |= II >>> 16) + 1
    }, RI.prevPow2 = function(II) {
      return II |= II >>> 1, II |= II >>> 2, II |= II >>> 4, II |= II >>> 8, (II |= II >>> 16) - (II >>> 1)
    }, RI.parity = function(II) {
      return II ^= II >>> 16, II ^= II >>> 8, II ^= II >>> 4, 27030 >>> (II &= 15) & 1
    };
    var WI = new Array(256);
    ! function(II) {
      for (var RI = 0; RI < 256; ++RI) {
        var sI = RI,
          WI = RI,
          QI = 7;
        for (sI >>>= 1; sI; sI >>>= 1) WI <<= 1, WI |= 1 & sI, --QI;
        II[RI] = WI << QI & 255
      }
    }(WI), RI.reverse = function(II) {
      return WI[255 & II] << 24 | WI[II >>> 8 & 255] << 16 | WI[II >>> 16 & 255] << 8 | WI[II >>> 24 & 255]
    }, RI.interleave2 = function(II, RI) {
      return (II = 1431655765 & ((II = 858993459 & ((II = 252645135 & ((II = 16711935 & ((II &= 65535) | II << 8)) | II << 4)) | II << 2)) | II << 1)) | (RI = 1431655765 & ((RI = 858993459 & ((RI = 252645135 & ((RI = 16711935 & ((RI &= 65535) | RI << 8)) | RI << 4)) | RI << 2)) | RI << 1)) << 1
    }, RI.deinterleave2 = function(II, RI) {
      return (II = 65535 & ((II = 16711935 & ((II = 252645135 & ((II = 858993459 & ((II = II >>> RI & 1431655765) | II >>> 1)) | II >>> 2)) | II >>> 4)) | II >>> 16)) << 16 >> 16
    }, RI.interleave3 = function(II, RI, sI) {
      return II = 1227133513 & ((II = 3272356035 & ((II = 251719695 & ((II = 4278190335 & ((II &= 1023) | II << 16)) | II << 8)) | II << 4)) | II << 2), (II |= (RI = 1227133513 & ((RI = 3272356035 & ((RI = 251719695 & ((RI = 4278190335 & ((RI &= 1023) | RI << 16)) | RI << 8)) | RI << 4)) | RI << 2)) << 1) | (sI = 1227133513 & ((sI = 3272356035 & ((sI = 251719695 & ((sI = 4278190335 & ((sI &= 1023) | sI << 16)) | sI << 8)) | sI << 4)) | sI << 2)) << 2
    }, RI.deinterleave3 = function(II, RI) {
      return (II = 1023 & ((II = 4278190335 & ((II = 251719695 & ((II = 3272356035 & ((II = II >>> RI & 1227133513) | II >>> 2)) | II >>> 4)) | II >>> 8)) | II >>> 16)) << 22 >> 22
    }, RI.nextCombination = function(II) {
      var RI = II | II - 1;
      return RI + 1 | (~RI & -~RI) - 1 >>> sI(II) + 1
    }
  },
  43436: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      emptyColumnHeight: () => kI,
      loadHeatmapSchematic: () => bI,
      readSchematicBlocks: () => xI
    });
    var WI = sI(2946),
      QI = sI.n(WI),
      TI = sI(2909),
      eI = sI(40904),
      gI = sI(237),
      MI = sI(11309),
      OI = sI(42815);
    const lI = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      AI = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: lI
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: lI
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...lI, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      cI = QI().Type.forSchema({
        type: "record",
        fields: AI
      }),
      zI = QI().Type.forSchema({
        type: "record",
        fields: [...AI, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...lI, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: lI
          }
        }]
      }),
      JI = 2,
      qI = 6,
      XI = 16,
      wI = 4096,
      EI = gI.i.kA,
      kI = -2147483648;
    async function bI(II) {
      const RI = await (0, OI.c)(),
        sI = await xI(new Uint8Array(await II.arrayBuffer()), (II => RI.get(II)));
      return {
        surface: sI.surface,
        topDown: HI(sI.columnTops)
      }
    }
    async function xI(II, RI) {
      var sI;
      if (II.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const WI = new DataView(II.buffer, II.byteOffset, II.byteLength).getUint32(0, !0);
      if (WI > qI) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const QI = (WI >= JI ? zI : cI).decode(TI.TA.from(II.subarray(4)), 0).value;
      if (!QI) throw new Error("The file isn't a schematic.");
      if (0 === QI.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const gI = null !== (sI = QI.pasteOffset) && void 0 !== sI ? sI : {
          x: 0,
          y: 0,
          z: 0
        },
        MI = [gI.x, gI.y, gI.z].map((II => Math.floor(II / EI))),
        OI = QI.chunkData.map((II => ({
          x: II.x + MI[0],
          y: II.y + MI[1],
          z: II.z + MI[2],
          rle: II.rle
        }))),
        lI = new Map;
      for (const [TI, cI] of OI.entries()) {
        const II = new Uint16Array(EI ** 3);
        eI.decode(cI.rle, II), lI.set(`${cI.x},${cI.y},${cI.z}`, II), TI % XI === XI - 1 && await pI()
      }
      const AI = (II, RI, sI) => II * EI * EI + RI * EI + sI,
        wI = (II, RI, sI) => {
          var WI, QI;
          const TI = Math.floor(II / EI),
            eI = Math.floor(RI / EI),
            gI = Math.floor(sI / EI);
          return null !== (WI = null === (QI = lI.get(`${TI},${eI},${gI}`)) || void 0 === QI ? void 0 : QI[AI(II - TI * EI, RI - eI * EI, sI - gI * EI)]) && void 0 !== WI ? WI : 0
        },
        bI = new Map,
        xI = [],
        HI = [];
      for (const [TI, eI] of OI.entries()) {
        const II = lI.get(`${eI.x},${eI.y},${eI.z}`),
          sI = [eI.x * EI, eI.y * EI, eI.z * EI],
          WI = (RI, WI, QI) => RI < 0 || WI < 0 || QI < 0 || RI >= EI || WI >= EI || QI >= EI ? wI(sI[0] + RI, sI[1] + WI, sI[2] + QI) : II[AI(RI, WI, QI)],
          QI = `${eI.x},${eI.z}`;
        let gI = bI.get(QI);
        void 0 === gI && (gI = {
          chunkX: eI.x,
          chunkZ: eI.z,
          heights: new Int32Array(EI * EI).fill(kI),
          colours: new Uint8Array(EI * EI * 3)
        }, bI.set(QI, gI));
        for (let TI = 0; TI < EI; TI++)
          for (let QI = 0; QI < EI; QI++)
            for (let eI = 0; eI < EI; eI++) {
              const MI = II[AI(TI, QI, eI)];
              if (0 === MI) continue;
              const OI = sI[0] + TI,
                lI = sI[1] + QI,
                cI = sI[2] + eI,
                zI = RI(MI);
              if (null === zI) continue;
              const JI = eI * EI + TI;
              lI > gI.heights[JI] && (gI.heights[JI] = lI, gI.colours.set(zI, 3 * JI));
              !SI(MI) && (SI(WI(TI + 1, QI, eI)) || SI(WI(TI - 1, QI, eI)) || SI(WI(TI, QI + 1, eI)) || SI(WI(TI, QI - 1, eI)) || SI(WI(TI, QI, eI + 1)) || SI(WI(TI, QI, eI - 1))) && (xI.push(OI, lI, cI), HI.push(zI[0], zI[1], zI[2]))
            }
        TI % XI === XI - 1 && await pI()
      }
      if (0 === xI.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: QI.name,
        surface: {
          positions: Int32Array.from(xI),
          colours: Uint8Array.from(HI),
          count: xI.length / 3
        },
        columnTops: [...bI.values()]
      }
    }

    function SI(II) {
      if (0 === II) return !0;
      const RI = MI.l[II];
      return void 0 === RI || RI.Sz || RI.transTex || !1 === RI.solid
    }

    function HI(II) {
      let RI = 1 / 0,
        sI = -1 / 0,
        WI = 1 / 0,
        QI = -1 / 0;
      for (const {
          chunkX: JI,
          chunkZ: qI,
          heights: XI
        }
        of II) XI.forEach(((II, TI) => {
        if (II === kI) return;
        const eI = JI * EI + TI % EI,
          gI = qI * EI + Math.floor(TI / EI);
        RI = Math.min(RI, eI), sI = Math.max(sI, eI), WI = Math.min(WI, gI), QI = Math.max(QI, gI)
      }));
      const TI = sI - RI + 1,
        eI = QI - WI + 1,
        gI = Math.max(1, Math.ceil(TI / wI), Math.ceil(eI / wI)),
        MI = Math.ceil(TI / gI),
        OI = Math.ceil(eI / gI),
        lI = document.createElement("canvas");
      lI.width = MI, lI.height = OI;
      const AI = lI.getContext("2d");
      if (!AI) throw new Error("Couldn't draw the schematic from above.");
      const cI = AI.createImageData(MI, OI),
        zI = new Int32Array(MI * OI).fill(kI);
      for (const {
          chunkX: JI,
          chunkZ: qI,
          heights: XI,
          colours: wI
        }
        of II) XI.forEach(((II, RI) => {
        const QI = JI * EI + RI % EI,
          TI = qI * EI + Math.floor(RI / EI),
          eI = Math.floor((TI - WI) / gI) * MI + Math.floor((sI - QI) / gI);
        II === kI || II <= zI[eI] || (zI[eI] = II, cI.data.set(wI.subarray(3 * RI, 3 * RI + 3), 4 * eI), cI.data[4 * eI + 3] = 255)
      }));
      return AI.putImageData(cI, 0, 0), {
        maxX: sI,
        minZ: WI,
        width: MI * gI,
        depth: OI * gI,
        canvas: lI
      }
    }

    function pI() {
      return new Promise((II => {
        setTimeout(II, 0)
      }))
    }
  },
  42815: (II, RI, sI) => {
    sI.d(RI, {
      c: () => QI
    });
    var WI = sI(42822);
    async function QI() {
      const {
        averageColors: II
      } = await sI.e(259).then((() => sI(36822)));
      return new WI.b(II)
    }
  },
  42822: (II, RI, sI) => {
    sI.d(RI, {
      b: () => gI,
      f: () => eI
    });
    var WI = sI(11309);
    const QI = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      TI = [150, 150, 150],
      eI = -2147483648;
    class gI {
      constructor(II) {
        this.averages = II, this.byId = new Map
      }
      get(II) {
        var RI, sI, eI, gI, MI;
        const OI = this.byId.get(II);
        if (void 0 !== OI) return OI;
        const lI = null !== (RI = null === (sI = WI.l[II]) || void 0 === sI ? void 0 : sI.name) && void 0 !== RI ? RI : "",
          AI = lI.split("|")[0],
          cI = null !== (eI = this.averages[lI]) && void 0 !== eI ? eI : this.averages[AI],
          zI = null !== (gI = null !== (MI = null === cI || void 0 === cI ? void 0 : cI[0]) && void 0 !== MI ? MI : QI[AI]) && void 0 !== gI ? gI : 0 === (null === cI || void 0 === cI ? void 0 : cI.length) ? null : TI;
        return this.byId.set(II, zI), zI
      }
      getDrawnIds() {
        const II = new Uint8Array(65536);
        for (let RI = 1; RI < 65536; RI++) void 0 !== WI.l[RI] && null !== this.get(RI) && (II[RI] = 1);
        return II
      }
      drawPixel(II, RI, sI, WI, QI, TI) {
        const gI = function(II, RI, sI) {
            const WI = II - RI + (II - sI);
            return Math.max(.65, Math.min(1.2, .97 + .055 * WI))
          }(WI, QI === eI ? WI : QI, TI === eI ? WI : TI),
          MI = this.get(sI);
        II[RI] = MI[0] * gI, II[RI + 1] = MI[1] * gI, II[RI + 2] = MI[2] * gI, II[RI + 3] = 255
      }
    }
  },
  11395: (II, RI, sI) => {
    sI.d(RI, {
      d: () => QI,
      g: () => TI
    });
    var WI = sI(11354);
    const QI = "Air",
      TI = Object.freeze(new WI.e(QI, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);