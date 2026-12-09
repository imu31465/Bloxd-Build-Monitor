export const id = 231;
export const ids = [231];
export const modules = {
  41927: (tt, pt, ht) => {
    var Lt = ht(41933);

    function Rt(tt) {
      for (var pt, ht, Rt = 0, At = tt.length, bt = 0; bt < tt.length;) {
        for (pt = tt[bt], ht = 0; bt < At && tt[bt] === pt;) ++bt, ++ht;
        Rt += Lt.log2(ht) / 7 | 0, Rt += Lt.log2(pt >>> 0) / 7 | 0, Rt += 2
      }
      return Rt
    }
    pt.size = Rt, pt.encode = function(tt, pt) {
      pt || (pt = new Uint8Array(Rt(tt)));
      for (var ht, Lt, At = 0, bt = pt.length, Ut = 0; Ut < tt.length;) {
        for (ht = tt[Ut], Lt = 0; Ut < tt.length && tt[Ut] === ht;) ++Ut, ++Lt;
        for (; At < bt && Lt >= 128;) pt[At++] = 128 + (127 & Lt), Lt >>>= 7;
        if (At >= bt) throw new Error("RLE buffer overflow");
        for (pt[At++] = Lt, ht >>>= 0; At < bt && ht >= 128;) pt[At++] = 128 + (127 & ht), ht >>>= 7;
        if (At >= bt) throw new Error("RLE buffer overflow");
        pt[At++] = ht
      }
      return pt
    }, pt.decode = function(tt, pt) {
      for (var ht, Lt, Rt, At, bt = pt.length, Ut = tt.length, Gt = 0, et = 0; et < Ut;) {
        for (ht = 0, Lt = 0; et < Ut && tt[et] >= 128;) ht += (127 & tt[et++]) << Lt, Lt += 7;
        if (ht += tt[et++] << Lt, et >= Ut) throw new Error("RLE buffer underrun");
        if (Gt + ht > bt) throw new Error("Chunk buffer overflow");
        for (Rt = 0, Lt = 0; et < Ut && tt[et] >= 128;) Rt += (127 & tt[et++]) << Lt, Lt += 7;
        if (et >= Ut) throw new Error("RLE buffer underrun");
        for (Rt += tt[et++] << Lt, At = 0; At < ht; ++At) pt[Gt++] = Rt
      }
      return pt
    }
  },
  41933: (tt, pt) => {
    function ht(tt) {
      var pt = 32;
      return (tt &= -tt) && pt--, 65535 & tt && (pt -= 16), 16711935 & tt && (pt -= 8), 252645135 & tt && (pt -= 4), 858993459 & tt && (pt -= 2), 1431655765 & tt && (pt -= 1), pt
    }
    pt.INT_BITS = 32, pt.INT_MAX = 2147483647, pt.INT_MIN = -1 << 31, pt.sign = function(tt) {
      return (tt > 0) - (tt < 0)
    }, pt.abs = function(tt) {
      var pt = tt >> 31;
      return (tt ^ pt) - pt
    }, pt.min = function(tt, pt) {
      return pt ^ (tt ^ pt) & -(tt < pt)
    }, pt.max = function(tt, pt) {
      return tt ^ (tt ^ pt) & -(tt < pt)
    }, pt.isPow2 = function(tt) {
      return !(tt & tt - 1) && !!tt
    }, pt.log2 = function(tt) {
      var pt, ht;
      return pt = (tt > 65535) << 4, pt |= ht = ((tt >>>= pt) > 255) << 3, pt |= ht = ((tt >>>= ht) > 15) << 2, (pt |= ht = ((tt >>>= ht) > 3) << 1) | (tt >>>= ht) >> 1
    }, pt.log10 = function(tt) {
      return tt >= 1e9 ? 9 : tt >= 1e8 ? 8 : tt >= 1e7 ? 7 : tt >= 1e6 ? 6 : tt >= 1e5 ? 5 : tt >= 1e4 ? 4 : tt >= 1e3 ? 3 : tt >= 100 ? 2 : tt >= 10 ? 1 : 0
    }, pt.popCount = function(tt) {
      return 16843009 * ((tt = (858993459 & (tt -= tt >>> 1 & 1431655765)) + (tt >>> 2 & 858993459)) + (tt >>> 4) & 252645135) >>> 24
    }, pt.countTrailingZeros = ht, pt.nextPow2 = function(tt) {
      return tt += 0 === tt, --tt, tt |= tt >>> 1, tt |= tt >>> 2, tt |= tt >>> 4, tt |= tt >>> 8, (tt |= tt >>> 16) + 1
    }, pt.prevPow2 = function(tt) {
      return tt |= tt >>> 1, tt |= tt >>> 2, tt |= tt >>> 4, tt |= tt >>> 8, (tt |= tt >>> 16) - (tt >>> 1)
    }, pt.parity = function(tt) {
      return tt ^= tt >>> 16, tt ^= tt >>> 8, tt ^= tt >>> 4, 27030 >>> (tt &= 15) & 1
    };
    var Lt = new Array(256);
    ! function(tt) {
      for (var pt = 0; pt < 256; ++pt) {
        var ht = pt,
          Lt = pt,
          Rt = 7;
        for (ht >>>= 1; ht; ht >>>= 1) Lt <<= 1, Lt |= 1 & ht, --Rt;
        tt[pt] = Lt << Rt & 255
      }
    }(Lt), pt.reverse = function(tt) {
      return Lt[255 & tt] << 24 | Lt[tt >>> 8 & 255] << 16 | Lt[tt >>> 16 & 255] << 8 | Lt[tt >>> 24 & 255]
    }, pt.interleave2 = function(tt, pt) {
      return (tt = 1431655765 & ((tt = 858993459 & ((tt = 252645135 & ((tt = 16711935 & ((tt &= 65535) | tt << 8)) | tt << 4)) | tt << 2)) | tt << 1)) | (pt = 1431655765 & ((pt = 858993459 & ((pt = 252645135 & ((pt = 16711935 & ((pt &= 65535) | pt << 8)) | pt << 4)) | pt << 2)) | pt << 1)) << 1
    }, pt.deinterleave2 = function(tt, pt) {
      return (tt = 65535 & ((tt = 16711935 & ((tt = 252645135 & ((tt = 858993459 & ((tt = tt >>> pt & 1431655765) | tt >>> 1)) | tt >>> 2)) | tt >>> 4)) | tt >>> 16)) << 16 >> 16
    }, pt.interleave3 = function(tt, pt, ht) {
      return tt = 1227133513 & ((tt = 3272356035 & ((tt = 251719695 & ((tt = 4278190335 & ((tt &= 1023) | tt << 16)) | tt << 8)) | tt << 4)) | tt << 2), (tt |= (pt = 1227133513 & ((pt = 3272356035 & ((pt = 251719695 & ((pt = 4278190335 & ((pt &= 1023) | pt << 16)) | pt << 8)) | pt << 4)) | pt << 2)) << 1) | (ht = 1227133513 & ((ht = 3272356035 & ((ht = 251719695 & ((ht = 4278190335 & ((ht &= 1023) | ht << 16)) | ht << 8)) | ht << 4)) | ht << 2)) << 2
    }, pt.deinterleave3 = function(tt, pt) {
      return (tt = 1023 & ((tt = 4278190335 & ((tt = 251719695 & ((tt = 3272356035 & ((tt = tt >>> pt & 1227133513) | tt >>> 2)) | tt >>> 4)) | tt >>> 8)) | tt >>> 16)) << 22 >> 22
    }, pt.nextCombination = function(tt) {
      var pt = tt | tt - 1;
      return pt + 1 | (~pt & -~pt) - 1 >>> ht(tt) + 1
    }
  },
  44656: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      emptyColumnHeight: () => ot,
      loadHeatmapSchematic: () => It,
      readSchematicBlocks: () => Qt
    });
    var Lt = ht(3140),
      Rt = ht.n(Lt),
      At = ht(3103),
      bt = ht(41927),
      Ut = ht(864),
      Gt = ht(11932),
      et = ht(43945);
    const kt = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      mt = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: kt
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: kt
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...kt, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      Tt = Rt().Type.forSchema({
        type: "record",
        fields: mt
      }),
      Ot = Rt().Type.forSchema({
        type: "record",
        fields: [...mt, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...kt, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: kt
          }
        }]
      }),
      rt = 2,
      ft = 6,
      Kt = 16,
      it = 4096,
      qt = Ut.e.Bm,
      ot = -2147483648;
    async function It(tt) {
      const pt = await (0, et.c)(),
        ht = await Qt(new Uint8Array(await tt.arrayBuffer()), (tt => pt.get(tt)));
      return {
        surface: ht.surface,
        topDown: Bt(ht.columnTops)
      }
    }
    async function Qt(tt, pt) {
      var ht;
      if (tt.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const Lt = new DataView(tt.buffer, tt.byteOffset, tt.byteLength).getUint32(0, !0);
      if (Lt > ft) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const Rt = (Lt >= rt ? Ot : Tt).decode(At.Um.from(tt.subarray(4)), 0).value;
      if (!Rt) throw new Error("The file isn't a schematic.");
      if (0 === Rt.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const Ut = null !== (ht = Rt.pasteOffset) && void 0 !== ht ? ht : {
          x: 0,
          y: 0,
          z: 0
        },
        Gt = [Ut.x, Ut.y, Ut.z].map((tt => Math.floor(tt / qt))),
        et = Rt.chunkData.map((tt => ({
          x: tt.x + Gt[0],
          y: tt.y + Gt[1],
          z: tt.z + Gt[2],
          rle: tt.rle
        }))),
        kt = new Map;
      for (const [At, Tt] of et.entries()) {
        const tt = new Uint16Array(qt ** 3);
        bt.decode(Tt.rle, tt), kt.set(`${Tt.x},${Tt.y},${Tt.z}`, tt), At % Kt === Kt - 1 && await Dt()
      }
      const mt = (tt, pt, ht) => tt * qt * qt + pt * qt + ht,
        it = (tt, pt, ht) => {
          var Lt, Rt;
          const At = Math.floor(tt / qt),
            bt = Math.floor(pt / qt),
            Ut = Math.floor(ht / qt);
          return null !== (Lt = null === (Rt = kt.get(`${At},${bt},${Ut}`)) || void 0 === Rt ? void 0 : Rt[mt(tt - At * qt, pt - bt * qt, ht - Ut * qt)]) && void 0 !== Lt ? Lt : 0
        },
        It = new Map,
        Qt = [],
        Bt = [];
      for (const [At, bt] of et.entries()) {
        const tt = kt.get(`${bt.x},${bt.y},${bt.z}`),
          ht = [bt.x * qt, bt.y * qt, bt.z * qt],
          Lt = (pt, Lt, Rt) => pt < 0 || Lt < 0 || Rt < 0 || pt >= qt || Lt >= qt || Rt >= qt ? it(ht[0] + pt, ht[1] + Lt, ht[2] + Rt) : tt[mt(pt, Lt, Rt)],
          Rt = `${bt.x},${bt.z}`;
        let Ut = It.get(Rt);
        void 0 === Ut && (Ut = {
          chunkX: bt.x,
          chunkZ: bt.z,
          heights: new Int32Array(qt * qt).fill(ot),
          colours: new Uint8Array(qt * qt * 3)
        }, It.set(Rt, Ut));
        for (let At = 0; At < qt; At++)
          for (let Rt = 0; Rt < qt; Rt++)
            for (let bt = 0; bt < qt; bt++) {
              const Gt = tt[mt(At, Rt, bt)];
              if (0 === Gt) continue;
              const et = ht[0] + At,
                kt = ht[1] + Rt,
                Tt = ht[2] + bt,
                Ot = pt(Gt);
              if (null === Ot) continue;
              const rt = bt * qt + At;
              kt > Ut.heights[rt] && (Ut.heights[rt] = kt, Ut.colours.set(Ot, 3 * rt));
              !Yt(Gt) && (Yt(Lt(At + 1, Rt, bt)) || Yt(Lt(At - 1, Rt, bt)) || Yt(Lt(At, Rt + 1, bt)) || Yt(Lt(At, Rt - 1, bt)) || Yt(Lt(At, Rt, bt + 1)) || Yt(Lt(At, Rt, bt - 1))) && (Qt.push(et, kt, Tt), Bt.push(Ot[0], Ot[1], Ot[2]))
            }
        At % Kt === Kt - 1 && await Dt()
      }
      if (0 === Qt.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: Rt.name,
        surface: {
          positions: Int32Array.from(Qt),
          colours: Uint8Array.from(Bt),
          count: Qt.length / 3
        },
        columnTops: [...It.values()]
      }
    }

    function Yt(tt) {
      if (0 === tt) return !0;
      const pt = Gt.g[tt];
      return void 0 === pt || pt.sO || pt.transTex || !1 === pt.solid
    }

    function Bt(tt) {
      let pt = 1 / 0,
        ht = -1 / 0,
        Lt = 1 / 0,
        Rt = -1 / 0;
      for (const {
          chunkX: rt,
          chunkZ: ft,
          heights: Kt
        }
        of tt) Kt.forEach(((tt, At) => {
        if (tt === ot) return;
        const bt = rt * qt + At % qt,
          Ut = ft * qt + Math.floor(At / qt);
        pt = Math.min(pt, bt), ht = Math.max(ht, bt), Lt = Math.min(Lt, Ut), Rt = Math.max(Rt, Ut)
      }));
      const At = ht - pt + 1,
        bt = Rt - Lt + 1,
        Ut = Math.max(1, Math.ceil(At / it), Math.ceil(bt / it)),
        Gt = Math.ceil(At / Ut),
        et = Math.ceil(bt / Ut),
        kt = document.createElement("canvas");
      kt.width = Gt, kt.height = et;
      const mt = kt.getContext("2d");
      if (!mt) throw new Error("Couldn't draw the schematic from above.");
      const Tt = mt.createImageData(Gt, et),
        Ot = new Int32Array(Gt * et).fill(ot);
      for (const {
          chunkX: rt,
          chunkZ: ft,
          heights: Kt,
          colours: it
        }
        of tt) Kt.forEach(((tt, pt) => {
        const Rt = rt * qt + pt % qt,
          At = ft * qt + Math.floor(pt / qt),
          bt = Math.floor((At - Lt) / Ut) * Gt + Math.floor((ht - Rt) / Ut);
        tt === ot || tt <= Ot[bt] || (Ot[bt] = tt, Tt.data.set(it.subarray(3 * pt, 3 * pt + 3), 4 * bt), Tt.data[4 * bt + 3] = 255)
      }));
      return mt.putImageData(Tt, 0, 0), {
        maxX: ht,
        minZ: Lt,
        width: Gt * Ut,
        depth: et * Ut,
        canvas: kt
      }
    }

    function Dt() {
      return new Promise((tt => {
        setTimeout(tt, 0)
      }))
    }
  },
  43945: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Rt
    });
    var Lt = ht(43951);
    async function Rt() {
      const {
        averageColors: tt
      } = await ht.e(268).then((() => ht(37657)));
      return new Lt.b(tt)
    }
  },
  43951: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Ut,
      f: () => bt
    });
    var Lt = ht(11932);
    const Rt = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      At = [150, 150, 150],
      bt = -2147483648;
    class Ut {
      constructor(tt) {
        this.averages = tt, this.byId = new Map
      }
      get(tt) {
        var pt, ht, bt, Ut, Gt;
        const et = this.byId.get(tt);
        if (void 0 !== et) return et;
        const kt = null !== (pt = null === (ht = Lt.g[tt]) || void 0 === ht ? void 0 : ht.name) && void 0 !== pt ? pt : "",
          mt = kt.split("|")[0],
          Tt = null !== (bt = this.averages[kt]) && void 0 !== bt ? bt : this.averages[mt],
          Ot = null !== (Ut = null !== (Gt = null === Tt || void 0 === Tt ? void 0 : Tt[0]) && void 0 !== Gt ? Gt : Rt[mt]) && void 0 !== Ut ? Ut : 0 === (null === Tt || void 0 === Tt ? void 0 : Tt.length) ? null : At;
        return this.byId.set(tt, Ot), Ot
      }
      getDrawnIds() {
        const tt = new Uint8Array(65536);
        for (let pt = 1; pt < 65536; pt++) void 0 !== Lt.g[pt] && null !== this.get(pt) && (tt[pt] = 1);
        return tt
      }
      drawPixel(tt, pt, ht, Lt, Rt, At) {
        const Ut = function(tt, pt, ht) {
            const Lt = tt - pt + (tt - ht);
            return Math.max(.65, Math.min(1.2, .97 + .055 * Lt))
          }(Lt, Rt === bt ? Lt : Rt, At === bt ? Lt : At),
          Gt = this.get(ht);
        tt[pt] = Gt[0] * Ut, tt[pt + 1] = Gt[1] * Ut, tt[pt + 2] = Gt[2] * Ut, tt[pt + 3] = 255
      }
    }
  },
  12051: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Rt,
      c: () => At
    });
    var Lt = ht(11984);
    const Rt = "Air",
      At = Object.freeze(new Lt.f(Rt, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);