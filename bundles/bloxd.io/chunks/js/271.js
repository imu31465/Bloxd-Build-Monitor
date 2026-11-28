export const id = 271;
export const ids = [271];
export const modules = {
  39206: (tt, jt, bt) => {
    var dt = bt(39212);

    function qt(tt) {
      for (var jt, bt, qt = 0, Kt = tt.length, Wt = 0; Wt < tt.length;) {
        for (jt = tt[Wt], bt = 0; Wt < Kt && tt[Wt] === jt;) ++Wt, ++bt;
        qt += dt.log2(bt) / 7 | 0, qt += dt.log2(jt >>> 0) / 7 | 0, qt += 2
      }
      return qt
    }
    jt.size = qt, jt.encode = function(tt, jt) {
      jt || (jt = new Uint8Array(qt(tt)));
      for (var bt, dt, Kt = 0, Wt = jt.length, Dt = 0; Dt < tt.length;) {
        for (bt = tt[Dt], dt = 0; Dt < tt.length && tt[Dt] === bt;) ++Dt, ++dt;
        for (; Kt < Wt && dt >= 128;) jt[Kt++] = 128 + (127 & dt), dt >>>= 7;
        if (Kt >= Wt) throw new Error("RLE buffer overflow");
        for (jt[Kt++] = dt, bt >>>= 0; Kt < Wt && bt >= 128;) jt[Kt++] = 128 + (127 & bt), bt >>>= 7;
        if (Kt >= Wt) throw new Error("RLE buffer overflow");
        jt[Kt++] = bt
      }
      return jt
    }, jt.decode = function(tt, jt) {
      for (var bt, dt, qt, Kt, Wt = jt.length, Dt = tt.length, Qt = 0, Ct = 0; Ct < Dt;) {
        for (bt = 0, dt = 0; Ct < Dt && tt[Ct] >= 128;) bt += (127 & tt[Ct++]) << dt, dt += 7;
        if (bt += tt[Ct++] << dt, Ct >= Dt) throw new Error("RLE buffer underrun");
        if (Qt + bt > Wt) throw new Error("Chunk buffer overflow");
        for (qt = 0, dt = 0; Ct < Dt && tt[Ct] >= 128;) qt += (127 & tt[Ct++]) << dt, dt += 7;
        if (Ct >= Dt) throw new Error("RLE buffer underrun");
        for (qt += tt[Ct++] << dt, Kt = 0; Kt < bt; ++Kt) jt[Qt++] = qt
      }
      return jt
    }
  },
  39212: (tt, jt) => {
    function bt(tt) {
      var jt = 32;
      return (tt &= -tt) && jt--, 65535 & tt && (jt -= 16), 16711935 & tt && (jt -= 8), 252645135 & tt && (jt -= 4), 858993459 & tt && (jt -= 2), 1431655765 & tt && (jt -= 1), jt
    }
    jt.INT_BITS = 32, jt.INT_MAX = 2147483647, jt.INT_MIN = -1 << 31, jt.sign = function(tt) {
      return (tt > 0) - (tt < 0)
    }, jt.abs = function(tt) {
      var jt = tt >> 31;
      return (tt ^ jt) - jt
    }, jt.min = function(tt, jt) {
      return jt ^ (tt ^ jt) & -(tt < jt)
    }, jt.max = function(tt, jt) {
      return tt ^ (tt ^ jt) & -(tt < jt)
    }, jt.isPow2 = function(tt) {
      return !(tt & tt - 1) && !!tt
    }, jt.log2 = function(tt) {
      var jt, bt;
      return jt = (tt > 65535) << 4, jt |= bt = ((tt >>>= jt) > 255) << 3, jt |= bt = ((tt >>>= bt) > 15) << 2, (jt |= bt = ((tt >>>= bt) > 3) << 1) | (tt >>>= bt) >> 1
    }, jt.log10 = function(tt) {
      return tt >= 1e9 ? 9 : tt >= 1e8 ? 8 : tt >= 1e7 ? 7 : tt >= 1e6 ? 6 : tt >= 1e5 ? 5 : tt >= 1e4 ? 4 : tt >= 1e3 ? 3 : tt >= 100 ? 2 : tt >= 10 ? 1 : 0
    }, jt.popCount = function(tt) {
      return 16843009 * ((tt = (858993459 & (tt -= tt >>> 1 & 1431655765)) + (tt >>> 2 & 858993459)) + (tt >>> 4) & 252645135) >>> 24
    }, jt.countTrailingZeros = bt, jt.nextPow2 = function(tt) {
      return tt += 0 === tt, --tt, tt |= tt >>> 1, tt |= tt >>> 2, tt |= tt >>> 4, tt |= tt >>> 8, (tt |= tt >>> 16) + 1
    }, jt.prevPow2 = function(tt) {
      return tt |= tt >>> 1, tt |= tt >>> 2, tt |= tt >>> 4, tt |= tt >>> 8, (tt |= tt >>> 16) - (tt >>> 1)
    }, jt.parity = function(tt) {
      return tt ^= tt >>> 16, tt ^= tt >>> 8, tt ^= tt >>> 4, 27030 >>> (tt &= 15) & 1
    };
    var dt = new Array(256);
    ! function(tt) {
      for (var jt = 0; jt < 256; ++jt) {
        var bt = jt,
          dt = jt,
          qt = 7;
        for (bt >>>= 1; bt; bt >>>= 1) dt <<= 1, dt |= 1 & bt, --qt;
        tt[jt] = dt << qt & 255
      }
    }(dt), jt.reverse = function(tt) {
      return dt[255 & tt] << 24 | dt[tt >>> 8 & 255] << 16 | dt[tt >>> 16 & 255] << 8 | dt[tt >>> 24 & 255]
    }, jt.interleave2 = function(tt, jt) {
      return (tt = 1431655765 & ((tt = 858993459 & ((tt = 252645135 & ((tt = 16711935 & ((tt &= 65535) | tt << 8)) | tt << 4)) | tt << 2)) | tt << 1)) | (jt = 1431655765 & ((jt = 858993459 & ((jt = 252645135 & ((jt = 16711935 & ((jt &= 65535) | jt << 8)) | jt << 4)) | jt << 2)) | jt << 1)) << 1
    }, jt.deinterleave2 = function(tt, jt) {
      return (tt = 65535 & ((tt = 16711935 & ((tt = 252645135 & ((tt = 858993459 & ((tt = tt >>> jt & 1431655765) | tt >>> 1)) | tt >>> 2)) | tt >>> 4)) | tt >>> 16)) << 16 >> 16
    }, jt.interleave3 = function(tt, jt, bt) {
      return tt = 1227133513 & ((tt = 3272356035 & ((tt = 251719695 & ((tt = 4278190335 & ((tt &= 1023) | tt << 16)) | tt << 8)) | tt << 4)) | tt << 2), (tt |= (jt = 1227133513 & ((jt = 3272356035 & ((jt = 251719695 & ((jt = 4278190335 & ((jt &= 1023) | jt << 16)) | jt << 8)) | jt << 4)) | jt << 2)) << 1) | (bt = 1227133513 & ((bt = 3272356035 & ((bt = 251719695 & ((bt = 4278190335 & ((bt &= 1023) | bt << 16)) | bt << 8)) | bt << 4)) | bt << 2)) << 2
    }, jt.deinterleave3 = function(tt, jt) {
      return (tt = 1023 & ((tt = 4278190335 & ((tt = 251719695 & ((tt = 3272356035 & ((tt = tt >>> jt & 1227133513) | tt >>> 2)) | tt >>> 4)) | tt >>> 8)) | tt >>> 16)) << 22 >> 22
    }, jt.nextCombination = function(tt) {
      var jt = tt | tt - 1;
      return jt + 1 | (~jt & -~jt) - 1 >>> bt(tt) + 1
    }
  },
  41629: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      emptyColumnHeight: () => Rt,
      loadHeatmapSchematic: () => zt,
      readSchematicBlocks: () => lt
    });
    var dt = bt(2474),
      qt = bt.n(dt),
      Kt = bt(2451),
      Wt = bt(39206),
      Dt = bt(182),
      Qt = bt(5751),
      Ct = bt(40989);
    const Jt = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      Vt = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: Jt
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: Jt
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...Jt, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      pt = qt().Type.forSchema({
        type: "record",
        fields: Vt
      }),
      It = qt().Type.forSchema({
        type: "record",
        fields: [...Vt, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...Jt, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: Jt
          }
        }]
      }),
      Tt = 2,
      nt = 6,
      ot = 16,
      rt = 4096,
      it = Dt.e.VJ,
      Rt = -2147483648;
    async function zt(tt) {
      const jt = await (0, Ct.b)(),
        bt = await lt(new Uint8Array(await tt.arrayBuffer()), (tt => jt.get(tt)));
      return {
        surface: bt.surface,
        topDown: Yt(bt.columnTops)
      }
    }
    async function lt(tt, jt) {
      var bt;
      if (tt.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const dt = new DataView(tt.buffer, tt.byteOffset, tt.byteLength).getUint32(0, !0);
      if (dt > nt) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const qt = (dt >= Tt ? It : pt).decode(Kt.fC.from(tt.subarray(4)), 0).value;
      if (!qt) throw new Error("The file isn't a schematic.");
      if (0 === qt.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const Dt = null !== (bt = qt.pasteOffset) && void 0 !== bt ? bt : {
          x: 0,
          y: 0,
          z: 0
        },
        Qt = [Dt.x, Dt.y, Dt.z].map((tt => Math.floor(tt / it))),
        Ct = qt.chunkData.map((tt => ({
          x: tt.x + Qt[0],
          y: tt.y + Qt[1],
          z: tt.z + Qt[2],
          rle: tt.rle
        }))),
        Jt = new Map;
      for (const [Kt, pt] of Ct.entries()) {
        const tt = new Uint16Array(it ** 3);
        Wt.decode(pt.rle, tt), Jt.set(`${pt.x},${pt.y},${pt.z}`, tt), Kt % ot === ot - 1 && await Nt()
      }
      const Vt = (tt, jt, bt) => tt * it * it + jt * it + bt,
        rt = (tt, jt, bt) => {
          var dt, qt;
          const Kt = Math.floor(tt / it),
            Wt = Math.floor(jt / it),
            Dt = Math.floor(bt / it);
          return null !== (dt = null === (qt = Jt.get(`${Kt},${Wt},${Dt}`)) || void 0 === qt ? void 0 : qt[Vt(tt - Kt * it, jt - Wt * it, bt - Dt * it)]) && void 0 !== dt ? dt : 0
        },
        zt = new Map,
        lt = [],
        Yt = [];
      for (const [Kt, Wt] of Ct.entries()) {
        const tt = Jt.get(`${Wt.x},${Wt.y},${Wt.z}`),
          bt = [Wt.x * it, Wt.y * it, Wt.z * it],
          dt = (jt, dt, qt) => jt < 0 || dt < 0 || qt < 0 || jt >= it || dt >= it || qt >= it ? rt(bt[0] + jt, bt[1] + dt, bt[2] + qt) : tt[Vt(jt, dt, qt)],
          qt = `${Wt.x},${Wt.z}`;
        let Dt = zt.get(qt);
        void 0 === Dt && (Dt = {
          chunkX: Wt.x,
          chunkZ: Wt.z,
          heights: new Int32Array(it * it).fill(Rt),
          colours: new Uint8Array(it * it * 3)
        }, zt.set(qt, Dt));
        for (let Kt = 0; Kt < it; Kt++)
          for (let qt = 0; qt < it; qt++)
            for (let Wt = 0; Wt < it; Wt++) {
              const Qt = tt[Vt(Kt, qt, Wt)];
              if (0 === Qt) continue;
              const Ct = bt[0] + Kt,
                Jt = bt[1] + qt,
                pt = bt[2] + Wt,
                It = jt(Qt);
              if (null === It) continue;
              const Tt = Wt * it + Kt;
              Jt > Dt.heights[Tt] && (Dt.heights[Tt] = Jt, Dt.colours.set(It, 3 * Tt));
              !Bt(Qt) && (Bt(dt(Kt + 1, qt, Wt)) || Bt(dt(Kt - 1, qt, Wt)) || Bt(dt(Kt, qt + 1, Wt)) || Bt(dt(Kt, qt - 1, Wt)) || Bt(dt(Kt, qt, Wt + 1)) || Bt(dt(Kt, qt, Wt - 1))) && (lt.push(Ct, Jt, pt), Yt.push(It[0], It[1], It[2]))
            }
        Kt % ot === ot - 1 && await Nt()
      }
      if (0 === lt.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: qt.name,
        surface: {
          positions: Int32Array.from(lt),
          colours: Uint8Array.from(Yt),
          count: lt.length / 3
        },
        columnTops: [...zt.values()]
      }
    }

    function Bt(tt) {
      if (0 === tt) return !0;
      const jt = Qt.h[tt];
      return void 0 === jt || jt.zp || jt.transTex || !1 === jt.solid
    }

    function Yt(tt) {
      let jt = 1 / 0,
        bt = -1 / 0,
        dt = 1 / 0,
        qt = -1 / 0;
      for (const {
          chunkX: Tt,
          chunkZ: nt,
          heights: ot
        }
        of tt) ot.forEach(((tt, Kt) => {
        if (tt === Rt) return;
        const Wt = Tt * it + Kt % it,
          Dt = nt * it + Math.floor(Kt / it);
        jt = Math.min(jt, Wt), bt = Math.max(bt, Wt), dt = Math.min(dt, Dt), qt = Math.max(qt, Dt)
      }));
      const Kt = bt - jt + 1,
        Wt = qt - dt + 1,
        Dt = Math.max(1, Math.ceil(Kt / rt), Math.ceil(Wt / rt)),
        Qt = Math.ceil(Kt / Dt),
        Ct = Math.ceil(Wt / Dt),
        Jt = document.createElement("canvas");
      Jt.width = Qt, Jt.height = Ct;
      const Vt = Jt.getContext("2d");
      if (!Vt) throw new Error("Couldn't draw the schematic from above.");
      const pt = Vt.createImageData(Qt, Ct),
        It = new Int32Array(Qt * Ct).fill(Rt);
      for (const {
          chunkX: Tt,
          chunkZ: nt,
          heights: ot,
          colours: rt
        }
        of tt) ot.forEach(((tt, jt) => {
        const qt = Tt * it + jt % it,
          Kt = nt * it + Math.floor(jt / it),
          Wt = Math.floor((Kt - dt) / Dt) * Qt + Math.floor((bt - qt) / Dt);
        tt === Rt || tt <= It[Wt] || (It[Wt] = tt, pt.data.set(rt.subarray(3 * jt, 3 * jt + 3), 4 * Wt), pt.data[4 * Wt + 3] = 255)
      }));
      return Vt.putImageData(pt, 0, 0), {
        maxX: bt,
        minZ: dt,
        width: Qt * Dt,
        depth: Ct * Dt,
        canvas: Jt
      }
    }

    function Nt() {
      return new Promise((tt => {
        setTimeout(tt, 0)
      }))
    }
  },
  40989: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => qt
    });
    var dt = bt(40997);
    async function qt() {
      const {
        averageColors: tt
      } = await bt.e(235).then((() => bt(35575)));
      return new dt.d(tt)
    }
  },
  40997: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Dt,
      e: () => Wt
    });
    var dt = bt(5751);
    const qt = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      Kt = [150, 150, 150],
      Wt = -2147483648;
    class Dt {
      constructor(tt) {
        this.averages = tt, this.byId = new Map
      }
      get(tt) {
        var jt, bt, Wt, Dt, Qt;
        const Ct = this.byId.get(tt);
        if (void 0 !== Ct) return Ct;
        const Jt = null !== (jt = null === (bt = dt.h[tt]) || void 0 === bt ? void 0 : bt.name) && void 0 !== jt ? jt : "",
          Vt = Jt.split("|")[0],
          pt = null !== (Wt = this.averages[Jt]) && void 0 !== Wt ? Wt : this.averages[Vt],
          It = null !== (Dt = null !== (Qt = null === pt || void 0 === pt ? void 0 : pt[0]) && void 0 !== Qt ? Qt : qt[Vt]) && void 0 !== Dt ? Dt : 0 === (null === pt || void 0 === pt ? void 0 : pt.length) ? null : Kt;
        return this.byId.set(tt, It), It
      }
      getDrawnIds() {
        const tt = new Uint8Array(65536);
        for (let jt = 1; jt < 65536; jt++) void 0 !== dt.h[jt] && null !== this.get(jt) && (tt[jt] = 1);
        return tt
      }
      drawPixel(tt, jt, bt, dt, qt, Kt) {
        const Dt = function(tt, jt, bt) {
            const dt = tt - jt + (tt - bt);
            return Math.max(.65, Math.min(1.2, .97 + .055 * dt))
          }(dt, qt === Wt ? dt : qt, Kt === Wt ? dt : Kt),
          Qt = this.get(bt);
        tt[jt] = Qt[0] * Dt, tt[jt + 1] = Qt[1] * Dt, tt[jt + 2] = Qt[2] * Dt, tt[jt + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);