export const id = 261;
export const ids = [261];
export const modules = {
  42870: (ww, Pw, Uw) => {
    var Fw = Uw(42874);

    function Dw(ww) {
      for (var Pw, Uw, Dw = 0, uw = ww.length, jw = 0; jw < ww.length;) {
        for (Pw = ww[jw], Uw = 0; jw < uw && ww[jw] === Pw;) ++jw, ++Uw;
        Dw += Fw.log2(Uw) / 7 | 0, Dw += Fw.log2(Pw >>> 0) / 7 | 0, Dw += 2
      }
      return Dw
    }
    Pw.size = Dw, Pw.encode = function(ww, Pw) {
      Pw || (Pw = new Uint8Array(Dw(ww)));
      for (var Uw, Fw, uw = 0, jw = Pw.length, pw = 0; pw < ww.length;) {
        for (Uw = ww[pw], Fw = 0; pw < ww.length && ww[pw] === Uw;) ++pw, ++Fw;
        for (; uw < jw && Fw >= 128;) Pw[uw++] = 128 + (127 & Fw), Fw >>>= 7;
        if (uw >= jw) throw new Error("RLE buffer overflow");
        for (Pw[uw++] = Fw, Uw >>>= 0; uw < jw && Uw >= 128;) Pw[uw++] = 128 + (127 & Uw), Uw >>>= 7;
        if (uw >= jw) throw new Error("RLE buffer overflow");
        Pw[uw++] = Uw
      }
      return Pw
    }, Pw.decode = function(ww, Pw) {
      for (var Uw, Fw, Dw, uw, jw = Pw.length, pw = ww.length, ow = 0, Lw = 0; Lw < pw;) {
        for (Uw = 0, Fw = 0; Lw < pw && ww[Lw] >= 128;) Uw += (127 & ww[Lw++]) << Fw, Fw += 7;
        if (Uw += ww[Lw++] << Fw, Lw >= pw) throw new Error("RLE buffer underrun");
        if (ow + Uw > jw) throw new Error("Chunk buffer overflow");
        for (Dw = 0, Fw = 0; Lw < pw && ww[Lw] >= 128;) Dw += (127 & ww[Lw++]) << Fw, Fw += 7;
        if (Lw >= pw) throw new Error("RLE buffer underrun");
        for (Dw += ww[Lw++] << Fw, uw = 0; uw < Uw; ++uw) Pw[ow++] = Dw
      }
      return Pw
    }
  },
  42874: (ww, Pw) => {
    function Uw(ww) {
      var Pw = 32;
      return (ww &= -ww) && Pw--, 65535 & ww && (Pw -= 16), 16711935 & ww && (Pw -= 8), 252645135 & ww && (Pw -= 4), 858993459 & ww && (Pw -= 2), 1431655765 & ww && (Pw -= 1), Pw
    }
    Pw.INT_BITS = 32, Pw.INT_MAX = 2147483647, Pw.INT_MIN = -1 << 31, Pw.sign = function(ww) {
      return (ww > 0) - (ww < 0)
    }, Pw.abs = function(ww) {
      var Pw = ww >> 31;
      return (ww ^ Pw) - Pw
    }, Pw.min = function(ww, Pw) {
      return Pw ^ (ww ^ Pw) & -(ww < Pw)
    }, Pw.max = function(ww, Pw) {
      return ww ^ (ww ^ Pw) & -(ww < Pw)
    }, Pw.isPow2 = function(ww) {
      return !(ww & ww - 1) && !!ww
    }, Pw.log2 = function(ww) {
      var Pw, Uw;
      return Pw = (ww > 65535) << 4, Pw |= Uw = ((ww >>>= Pw) > 255) << 3, Pw |= Uw = ((ww >>>= Uw) > 15) << 2, (Pw |= Uw = ((ww >>>= Uw) > 3) << 1) | (ww >>>= Uw) >> 1
    }, Pw.log10 = function(ww) {
      return ww >= 1e9 ? 9 : ww >= 1e8 ? 8 : ww >= 1e7 ? 7 : ww >= 1e6 ? 6 : ww >= 1e5 ? 5 : ww >= 1e4 ? 4 : ww >= 1e3 ? 3 : ww >= 100 ? 2 : ww >= 10 ? 1 : 0
    }, Pw.popCount = function(ww) {
      return 16843009 * ((ww = (858993459 & (ww -= ww >>> 1 & 1431655765)) + (ww >>> 2 & 858993459)) + (ww >>> 4) & 252645135) >>> 24
    }, Pw.countTrailingZeros = Uw, Pw.nextPow2 = function(ww) {
      return ww += 0 === ww, --ww, ww |= ww >>> 1, ww |= ww >>> 2, ww |= ww >>> 4, ww |= ww >>> 8, (ww |= ww >>> 16) + 1
    }, Pw.prevPow2 = function(ww) {
      return ww |= ww >>> 1, ww |= ww >>> 2, ww |= ww >>> 4, ww |= ww >>> 8, (ww |= ww >>> 16) - (ww >>> 1)
    }, Pw.parity = function(ww) {
      return ww ^= ww >>> 16, ww ^= ww >>> 8, ww ^= ww >>> 4, 27030 >>> (ww &= 15) & 1
    };
    var Fw = new Array(256);
    ! function(ww) {
      for (var Pw = 0; Pw < 256; ++Pw) {
        var Uw = Pw,
          Fw = Pw,
          Dw = 7;
        for (Uw >>>= 1; Uw; Uw >>>= 1) Fw <<= 1, Fw |= 1 & Uw, --Dw;
        ww[Pw] = Fw << Dw & 255
      }
    }(Fw), Pw.reverse = function(ww) {
      return Fw[255 & ww] << 24 | Fw[ww >>> 8 & 255] << 16 | Fw[ww >>> 16 & 255] << 8 | Fw[ww >>> 24 & 255]
    }, Pw.interleave2 = function(ww, Pw) {
      return (ww = 1431655765 & ((ww = 858993459 & ((ww = 252645135 & ((ww = 16711935 & ((ww &= 65535) | ww << 8)) | ww << 4)) | ww << 2)) | ww << 1)) | (Pw = 1431655765 & ((Pw = 858993459 & ((Pw = 252645135 & ((Pw = 16711935 & ((Pw &= 65535) | Pw << 8)) | Pw << 4)) | Pw << 2)) | Pw << 1)) << 1
    }, Pw.deinterleave2 = function(ww, Pw) {
      return (ww = 65535 & ((ww = 16711935 & ((ww = 252645135 & ((ww = 858993459 & ((ww = ww >>> Pw & 1431655765) | ww >>> 1)) | ww >>> 2)) | ww >>> 4)) | ww >>> 16)) << 16 >> 16
    }, Pw.interleave3 = function(ww, Pw, Uw) {
      return ww = 1227133513 & ((ww = 3272356035 & ((ww = 251719695 & ((ww = 4278190335 & ((ww &= 1023) | ww << 16)) | ww << 8)) | ww << 4)) | ww << 2), (ww |= (Pw = 1227133513 & ((Pw = 3272356035 & ((Pw = 251719695 & ((Pw = 4278190335 & ((Pw &= 1023) | Pw << 16)) | Pw << 8)) | Pw << 4)) | Pw << 2)) << 1) | (Uw = 1227133513 & ((Uw = 3272356035 & ((Uw = 251719695 & ((Uw = 4278190335 & ((Uw &= 1023) | Uw << 16)) | Uw << 8)) | Uw << 4)) | Uw << 2)) << 2
    }, Pw.deinterleave3 = function(ww, Pw) {
      return (ww = 1023 & ((ww = 4278190335 & ((ww = 251719695 & ((ww = 3272356035 & ((ww = ww >>> Pw & 1227133513) | ww >>> 2)) | ww >>> 4)) | ww >>> 8)) | ww >>> 16)) << 22 >> 22
    }, Pw.nextCombination = function(ww) {
      var Pw = ww | ww - 1;
      return Pw + 1 | (~Pw & -~Pw) - 1 >>> Uw(ww) + 1
    }
  },
  42868: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      emptyColumnHeight: () => nw,
      loadHeatmapSchematic: () => sw,
      readSchematicBlocks: () => aw
    });
    var Fw = Uw(3480),
      Dw = Uw.n(Fw),
      uw = Uw(3440),
      jw = Uw(42870),
      pw = Uw(958),
      ow = Uw(12813),
      Lw = Uw(42882);
    const Kw = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      tw = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: Kw
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: Kw
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...Kw, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      ew = Dw().Type.forSchema({
        type: "record",
        fields: tw
      }),
      Qw = Dw().Type.forSchema({
        type: "record",
        fields: [...tw, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...Kw, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: Kw
          }
        }]
      }),
      hw = 2,
      Ew = 6,
      Zw = 16,
      gw = 4096,
      Ww = pw.h.ft,
      nw = -2147483648;
    async function sw(ww) {
      const Pw = await (0, Lw.d)(),
        Uw = await aw(new Uint8Array(await ww.arrayBuffer()), (ww => Pw.get(ww)));
      return {
        surface: Uw.surface,
        topDown: lw(Uw.columnTops)
      }
    }
    async function aw(ww, Pw) {
      var Uw;
      if (ww.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const Fw = new DataView(ww.buffer, ww.byteOffset, ww.byteLength).getUint32(0, !0);
      if (Fw > Ew) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const Dw = (Fw >= hw ? Qw : ew).decode(uw.tt.from(ww.subarray(4)), 0).value;
      if (!Dw) throw new Error("The file isn't a schematic.");
      if (0 === Dw.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const pw = null !== (Uw = Dw.pasteOffset) && void 0 !== Uw ? Uw : {
          x: 0,
          y: 0,
          z: 0
        },
        ow = [pw.x, pw.y, pw.z].map((ww => Math.floor(ww / Ww))),
        Lw = Dw.chunkData.map((ww => ({
          x: ww.x + ow[0],
          y: ww.y + ow[1],
          z: ww.z + ow[2],
          rle: ww.rle
        }))),
        Kw = new Map;
      for (const [uw, ew] of Lw.entries()) {
        const ww = new Uint16Array(Ww ** 3);
        jw.decode(ew.rle, ww), Kw.set(`${ew.x},${ew.y},${ew.z}`, ww), uw % Zw === Zw - 1 && await dw()
      }
      const tw = (ww, Pw, Uw) => ww * Ww * Ww + Pw * Ww + Uw,
        gw = (ww, Pw, Uw) => {
          var Fw, Dw;
          const uw = Math.floor(ww / Ww),
            jw = Math.floor(Pw / Ww),
            pw = Math.floor(Uw / Ww);
          return null !== (Fw = null === (Dw = Kw.get(`${uw},${jw},${pw}`)) || void 0 === Dw ? void 0 : Dw[tw(ww - uw * Ww, Pw - jw * Ww, Uw - pw * Ww)]) && void 0 !== Fw ? Fw : 0
        },
        sw = new Map,
        aw = [],
        lw = [];
      for (const [uw, jw] of Lw.entries()) {
        const ww = Kw.get(`${jw.x},${jw.y},${jw.z}`),
          Uw = [jw.x * Ww, jw.y * Ww, jw.z * Ww],
          Fw = (Pw, Fw, Dw) => Pw < 0 || Fw < 0 || Dw < 0 || Pw >= Ww || Fw >= Ww || Dw >= Ww ? gw(Uw[0] + Pw, Uw[1] + Fw, Uw[2] + Dw) : ww[tw(Pw, Fw, Dw)],
          Dw = `${jw.x},${jw.z}`;
        let pw = sw.get(Dw);
        void 0 === pw && (pw = {
          chunkX: jw.x,
          chunkZ: jw.z,
          heights: new Int32Array(Ww * Ww).fill(nw),
          colours: new Uint8Array(Ww * Ww * 3)
        }, sw.set(Dw, pw));
        for (let uw = 0; uw < Ww; uw++)
          for (let Dw = 0; Dw < Ww; Dw++)
            for (let jw = 0; jw < Ww; jw++) {
              const ow = ww[tw(uw, Dw, jw)];
              if (0 === ow) continue;
              const Lw = Uw[0] + uw,
                Kw = Uw[1] + Dw,
                ew = Uw[2] + jw,
                Qw = Pw(ow);
              if (null === Qw) continue;
              const hw = jw * Ww + uw;
              Kw > pw.heights[hw] && (pw.heights[hw] = Kw, pw.colours.set(Qw, 3 * hw));
              !Aw(ow) && (Aw(Fw(uw + 1, Dw, jw)) || Aw(Fw(uw - 1, Dw, jw)) || Aw(Fw(uw, Dw + 1, jw)) || Aw(Fw(uw, Dw - 1, jw)) || Aw(Fw(uw, Dw, jw + 1)) || Aw(Fw(uw, Dw, jw - 1))) && (aw.push(Lw, Kw, ew), lw.push(Qw[0], Qw[1], Qw[2]))
            }
        uw % Zw === Zw - 1 && await dw()
      }
      if (0 === aw.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: Dw.name,
        surface: {
          positions: Int32Array.from(aw),
          colours: Uint8Array.from(lw),
          count: aw.length / 3
        },
        columnTops: [...sw.values()]
      }
    }

    function Aw(ww) {
      if (0 === ww) return !0;
      const Pw = ow.h[ww];
      return void 0 === Pw || Pw.pe || Pw.transTex || !1 === Pw.solid
    }

    function lw(ww) {
      let Pw = 1 / 0,
        Uw = -1 / 0,
        Fw = 1 / 0,
        Dw = -1 / 0;
      for (const {
          chunkX: hw,
          chunkZ: Ew,
          heights: Zw
        }
        of ww) Zw.forEach(((ww, uw) => {
        if (ww === nw) return;
        const jw = hw * Ww + uw % Ww,
          pw = Ew * Ww + Math.floor(uw / Ww);
        Pw = Math.min(Pw, jw), Uw = Math.max(Uw, jw), Fw = Math.min(Fw, pw), Dw = Math.max(Dw, pw)
      }));
      const uw = Uw - Pw + 1,
        jw = Dw - Fw + 1,
        pw = Math.max(1, Math.ceil(uw / gw), Math.ceil(jw / gw)),
        ow = Math.ceil(uw / pw),
        Lw = Math.ceil(jw / pw),
        Kw = document.createElement("canvas");
      Kw.width = ow, Kw.height = Lw;
      const tw = Kw.getContext("2d");
      if (!tw) throw new Error("Couldn't draw the schematic from above.");
      const ew = tw.createImageData(ow, Lw),
        Qw = new Int32Array(ow * Lw).fill(nw);
      for (const {
          chunkX: hw,
          chunkZ: Ew,
          heights: Zw,
          colours: gw
        }
        of ww) Zw.forEach(((ww, Pw) => {
        const Dw = hw * Ww + Pw % Ww,
          uw = Ew * Ww + Math.floor(Pw / Ww),
          jw = Math.floor((uw - Fw) / pw) * ow + Math.floor((Uw - Dw) / pw);
        ww === nw || ww <= Qw[jw] || (Qw[jw] = ww, ew.data.set(gw.subarray(3 * Pw, 3 * Pw + 3), 4 * jw), ew.data[4 * jw + 3] = 255)
      }));
      return tw.putImageData(ew, 0, 0), {
        maxX: Uw,
        minZ: Fw,
        width: ow * pw,
        depth: Lw * pw,
        canvas: Kw
      }
    }

    function dw() {
      return new Promise((ww => {
        setTimeout(ww, 0)
      }))
    }
  },
  42882: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Dw
    });
    var Fw = Uw(42890);
    async function Dw() {
      const {
        averageColors: ww
      } = await Uw.e(10).then((() => Uw(39122)));
      return new Fw.b(ww)
    }
  },
  42890: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => pw,
      d: () => jw
    });
    var Fw = Uw(12813);
    const Dw = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      uw = [150, 150, 150],
      jw = -2147483648;
    class pw {
      constructor(ww) {
        this.averages = ww, this.byId = new Map
      }
      get(ww) {
        var Pw, Uw, jw, pw, ow;
        const Lw = this.byId.get(ww);
        if (void 0 !== Lw) return Lw;
        const Kw = null !== (Pw = null === (Uw = Fw.h[ww]) || void 0 === Uw ? void 0 : Uw.name) && void 0 !== Pw ? Pw : "",
          tw = Kw.split("|")[0],
          ew = null !== (jw = this.averages[Kw]) && void 0 !== jw ? jw : this.averages[tw],
          Qw = null !== (pw = null !== (ow = null === ew || void 0 === ew ? void 0 : ew[0]) && void 0 !== ow ? ow : Dw[tw]) && void 0 !== pw ? pw : 0 === (null === ew || void 0 === ew ? void 0 : ew.length) ? null : uw;
        return this.byId.set(ww, Qw), Qw
      }
      getDrawnIds() {
        const ww = new Uint8Array(65536);
        for (let Pw = 1; Pw < 65536; Pw++) void 0 !== Fw.h[Pw] && null !== this.get(Pw) && (ww[Pw] = 1);
        return ww
      }
      drawPixel(ww, Pw, Uw, Fw, Dw, uw) {
        const pw = function(ww, Pw, Uw) {
            const Fw = ww - Pw + (ww - Uw);
            return Math.max(.65, Math.min(1.2, .97 + .055 * Fw))
          }(Fw, Dw === jw ? Fw : Dw, uw === jw ? Fw : uw),
          ow = this.get(Uw);
        ww[Pw] = ow[0] * pw, ww[Pw + 1] = ow[1] * pw, ww[Pw + 2] = ow[2] * pw, ww[Pw + 3] = 255
      }
    }
  },
  12933: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Dw,
      c: () => uw
    });
    var Fw = Uw(12857);
    const Dw = "Air",
      uw = Object.freeze(new Fw.g(Dw, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);