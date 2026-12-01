export const id = 221;
export const ids = [221];
export const modules = {
  39954: (rr, Lr, tr) => {
    var pr = tr(39959);

    function sr(rr) {
      for (var Lr, tr, sr = 0, Kr = rr.length, Cr = 0; Cr < rr.length;) {
        for (Lr = rr[Cr], tr = 0; Cr < Kr && rr[Cr] === Lr;) ++Cr, ++tr;
        sr += pr.log2(tr) / 7 | 0, sr += pr.log2(Lr >>> 0) / 7 | 0, sr += 2
      }
      return sr
    }
    Lr.size = sr, Lr.encode = function(rr, Lr) {
      Lr || (Lr = new Uint8Array(sr(rr)));
      for (var tr, pr, Kr = 0, Cr = Lr.length, br = 0; br < rr.length;) {
        for (tr = rr[br], pr = 0; br < rr.length && rr[br] === tr;) ++br, ++pr;
        for (; Kr < Cr && pr >= 128;) Lr[Kr++] = 128 + (127 & pr), pr >>>= 7;
        if (Kr >= Cr) throw new Error("RLE buffer overflow");
        for (Lr[Kr++] = pr, tr >>>= 0; Kr < Cr && tr >= 128;) Lr[Kr++] = 128 + (127 & tr), tr >>>= 7;
        if (Kr >= Cr) throw new Error("RLE buffer overflow");
        Lr[Kr++] = tr
      }
      return Lr
    }, Lr.decode = function(rr, Lr) {
      for (var tr, pr, sr, Kr, Cr = Lr.length, br = rr.length, kr = 0, Sr = 0; Sr < br;) {
        for (tr = 0, pr = 0; Sr < br && rr[Sr] >= 128;) tr += (127 & rr[Sr++]) << pr, pr += 7;
        if (tr += rr[Sr++] << pr, Sr >= br) throw new Error("RLE buffer underrun");
        if (kr + tr > Cr) throw new Error("Chunk buffer overflow");
        for (sr = 0, pr = 0; Sr < br && rr[Sr] >= 128;) sr += (127 & rr[Sr++]) << pr, pr += 7;
        if (Sr >= br) throw new Error("RLE buffer underrun");
        for (sr += rr[Sr++] << pr, Kr = 0; Kr < tr; ++Kr) Lr[kr++] = sr
      }
      return Lr
    }
  },
  39959: (rr, Lr) => {
    function tr(rr) {
      var Lr = 32;
      return (rr &= -rr) && Lr--, 65535 & rr && (Lr -= 16), 16711935 & rr && (Lr -= 8), 252645135 & rr && (Lr -= 4), 858993459 & rr && (Lr -= 2), 1431655765 & rr && (Lr -= 1), Lr
    }
    Lr.INT_BITS = 32, Lr.INT_MAX = 2147483647, Lr.INT_MIN = -1 << 31, Lr.sign = function(rr) {
      return (rr > 0) - (rr < 0)
    }, Lr.abs = function(rr) {
      var Lr = rr >> 31;
      return (rr ^ Lr) - Lr
    }, Lr.min = function(rr, Lr) {
      return Lr ^ (rr ^ Lr) & -(rr < Lr)
    }, Lr.max = function(rr, Lr) {
      return rr ^ (rr ^ Lr) & -(rr < Lr)
    }, Lr.isPow2 = function(rr) {
      return !(rr & rr - 1) && !!rr
    }, Lr.log2 = function(rr) {
      var Lr, tr;
      return Lr = (rr > 65535) << 4, Lr |= tr = ((rr >>>= Lr) > 255) << 3, Lr |= tr = ((rr >>>= tr) > 15) << 2, (Lr |= tr = ((rr >>>= tr) > 3) << 1) | (rr >>>= tr) >> 1
    }, Lr.log10 = function(rr) {
      return rr >= 1e9 ? 9 : rr >= 1e8 ? 8 : rr >= 1e7 ? 7 : rr >= 1e6 ? 6 : rr >= 1e5 ? 5 : rr >= 1e4 ? 4 : rr >= 1e3 ? 3 : rr >= 100 ? 2 : rr >= 10 ? 1 : 0
    }, Lr.popCount = function(rr) {
      return 16843009 * ((rr = (858993459 & (rr -= rr >>> 1 & 1431655765)) + (rr >>> 2 & 858993459)) + (rr >>> 4) & 252645135) >>> 24
    }, Lr.countTrailingZeros = tr, Lr.nextPow2 = function(rr) {
      return rr += 0 === rr, --rr, rr |= rr >>> 1, rr |= rr >>> 2, rr |= rr >>> 4, rr |= rr >>> 8, (rr |= rr >>> 16) + 1
    }, Lr.prevPow2 = function(rr) {
      return rr |= rr >>> 1, rr |= rr >>> 2, rr |= rr >>> 4, rr |= rr >>> 8, (rr |= rr >>> 16) - (rr >>> 1)
    }, Lr.parity = function(rr) {
      return rr ^= rr >>> 16, rr ^= rr >>> 8, rr ^= rr >>> 4, 27030 >>> (rr &= 15) & 1
    };
    var pr = new Array(256);
    ! function(rr) {
      for (var Lr = 0; Lr < 256; ++Lr) {
        var tr = Lr,
          pr = Lr,
          sr = 7;
        for (tr >>>= 1; tr; tr >>>= 1) pr <<= 1, pr |= 1 & tr, --sr;
        rr[Lr] = pr << sr & 255
      }
    }(pr), Lr.reverse = function(rr) {
      return pr[255 & rr] << 24 | pr[rr >>> 8 & 255] << 16 | pr[rr >>> 16 & 255] << 8 | pr[rr >>> 24 & 255]
    }, Lr.interleave2 = function(rr, Lr) {
      return (rr = 1431655765 & ((rr = 858993459 & ((rr = 252645135 & ((rr = 16711935 & ((rr &= 65535) | rr << 8)) | rr << 4)) | rr << 2)) | rr << 1)) | (Lr = 1431655765 & ((Lr = 858993459 & ((Lr = 252645135 & ((Lr = 16711935 & ((Lr &= 65535) | Lr << 8)) | Lr << 4)) | Lr << 2)) | Lr << 1)) << 1
    }, Lr.deinterleave2 = function(rr, Lr) {
      return (rr = 65535 & ((rr = 16711935 & ((rr = 252645135 & ((rr = 858993459 & ((rr = rr >>> Lr & 1431655765) | rr >>> 1)) | rr >>> 2)) | rr >>> 4)) | rr >>> 16)) << 16 >> 16
    }, Lr.interleave3 = function(rr, Lr, tr) {
      return rr = 1227133513 & ((rr = 3272356035 & ((rr = 251719695 & ((rr = 4278190335 & ((rr &= 1023) | rr << 16)) | rr << 8)) | rr << 4)) | rr << 2), (rr |= (Lr = 1227133513 & ((Lr = 3272356035 & ((Lr = 251719695 & ((Lr = 4278190335 & ((Lr &= 1023) | Lr << 16)) | Lr << 8)) | Lr << 4)) | Lr << 2)) << 1) | (tr = 1227133513 & ((tr = 3272356035 & ((tr = 251719695 & ((tr = 4278190335 & ((tr &= 1023) | tr << 16)) | tr << 8)) | tr << 4)) | tr << 2)) << 2
    }, Lr.deinterleave3 = function(rr, Lr) {
      return (rr = 1023 & ((rr = 4278190335 & ((rr = 251719695 & ((rr = 3272356035 & ((rr = rr >>> Lr & 1227133513) | rr >>> 2)) | rr >>> 4)) | rr >>> 8)) | rr >>> 16)) << 22 >> 22
    }, Lr.nextCombination = function(rr) {
      var Lr = rr | rr - 1;
      return Lr + 1 | (~Lr & -~Lr) - 1 >>> tr(rr) + 1
    }
  },
  42586: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      emptyColumnHeight: () => wr,
      loadHeatmapSchematic: () => xr,
      readSchematicBlocks: () => jr
    });
    var pr = tr(2709),
      sr = tr.n(pr),
      Kr = tr(2669),
      Cr = tr(39954),
      br = tr(192),
      kr = tr(10657),
      Sr = tr(41978);
    const Rr = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      Nr = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: Rr
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: Rr
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...Rr, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      yr = sr().Type.forSchema({
        type: "record",
        fields: Nr
      }),
      qr = sr().Type.forSchema({
        type: "record",
        fields: [...Nr, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...Rr, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: Rr
          }
        }]
      }),
      Br = 2,
      ar = 6,
      er = 16,
      Zr = 4096,
      vr = br.i.EN,
      wr = -2147483648;
    async function xr(rr) {
      const Lr = await (0, Sr.c)(),
        tr = await jr(new Uint8Array(await rr.arrayBuffer()), (rr => Lr.get(rr)));
      return {
        surface: tr.surface,
        topDown: cr(tr.columnTops)
      }
    }
    async function jr(rr, Lr) {
      var tr;
      if (rr.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const pr = new DataView(rr.buffer, rr.byteOffset, rr.byteLength).getUint32(0, !0);
      if (pr > ar) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const sr = (pr >= Br ? qr : yr).decode(Kr.BN.from(rr.subarray(4)), 0).value;
      if (!sr) throw new Error("The file isn't a schematic.");
      if (0 === sr.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const br = null !== (tr = sr.pasteOffset) && void 0 !== tr ? tr : {
          x: 0,
          y: 0,
          z: 0
        },
        kr = [br.x, br.y, br.z].map((rr => Math.floor(rr / vr))),
        Sr = sr.chunkData.map((rr => ({
          x: rr.x + kr[0],
          y: rr.y + kr[1],
          z: rr.z + kr[2],
          rle: rr.rle
        }))),
        Rr = new Map;
      for (const [Kr, yr] of Sr.entries()) {
        const rr = new Uint16Array(vr ** 3);
        Cr.decode(yr.rle, rr), Rr.set(`${yr.x},${yr.y},${yr.z}`, rr), Kr % er === er - 1 && await lr()
      }
      const Nr = (rr, Lr, tr) => rr * vr * vr + Lr * vr + tr,
        Zr = (rr, Lr, tr) => {
          var pr, sr;
          const Kr = Math.floor(rr / vr),
            Cr = Math.floor(Lr / vr),
            br = Math.floor(tr / vr);
          return null !== (pr = null === (sr = Rr.get(`${Kr},${Cr},${br}`)) || void 0 === sr ? void 0 : sr[Nr(rr - Kr * vr, Lr - Cr * vr, tr - br * vr)]) && void 0 !== pr ? pr : 0
        },
        xr = new Map,
        jr = [],
        cr = [];
      for (const [Kr, Cr] of Sr.entries()) {
        const rr = Rr.get(`${Cr.x},${Cr.y},${Cr.z}`),
          tr = [Cr.x * vr, Cr.y * vr, Cr.z * vr],
          pr = (Lr, pr, sr) => Lr < 0 || pr < 0 || sr < 0 || Lr >= vr || pr >= vr || sr >= vr ? Zr(tr[0] + Lr, tr[1] + pr, tr[2] + sr) : rr[Nr(Lr, pr, sr)],
          sr = `${Cr.x},${Cr.z}`;
        let br = xr.get(sr);
        void 0 === br && (br = {
          chunkX: Cr.x,
          chunkZ: Cr.z,
          heights: new Int32Array(vr * vr).fill(wr),
          colours: new Uint8Array(vr * vr * 3)
        }, xr.set(sr, br));
        for (let Kr = 0; Kr < vr; Kr++)
          for (let sr = 0; sr < vr; sr++)
            for (let Cr = 0; Cr < vr; Cr++) {
              const kr = rr[Nr(Kr, sr, Cr)];
              if (0 === kr) continue;
              const Sr = tr[0] + Kr,
                Rr = tr[1] + sr,
                yr = tr[2] + Cr,
                qr = Lr(kr);
              if (null === qr) continue;
              const Br = Cr * vr + Kr;
              Rr > br.heights[Br] && (br.heights[Br] = Rr, br.colours.set(qr, 3 * Br));
              !gr(kr) && (gr(pr(Kr + 1, sr, Cr)) || gr(pr(Kr - 1, sr, Cr)) || gr(pr(Kr, sr + 1, Cr)) || gr(pr(Kr, sr - 1, Cr)) || gr(pr(Kr, sr, Cr + 1)) || gr(pr(Kr, sr, Cr - 1))) && (jr.push(Sr, Rr, yr), cr.push(qr[0], qr[1], qr[2]))
            }
        Kr % er === er - 1 && await lr()
      }
      if (0 === jr.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: sr.name,
        surface: {
          positions: Int32Array.from(jr),
          colours: Uint8Array.from(cr),
          count: jr.length / 3
        },
        columnTops: [...xr.values()]
      }
    }

    function gr(rr) {
      if (0 === rr) return !0;
      const Lr = kr.i[rr];
      return void 0 === Lr || Lr.oq || Lr.transTex || !1 === Lr.solid
    }

    function cr(rr) {
      let Lr = 1 / 0,
        tr = -1 / 0,
        pr = 1 / 0,
        sr = -1 / 0;
      for (const {
          chunkX: Br,
          chunkZ: ar,
          heights: er
        }
        of rr) er.forEach(((rr, Kr) => {
        if (rr === wr) return;
        const Cr = Br * vr + Kr % vr,
          br = ar * vr + Math.floor(Kr / vr);
        Lr = Math.min(Lr, Cr), tr = Math.max(tr, Cr), pr = Math.min(pr, br), sr = Math.max(sr, br)
      }));
      const Kr = tr - Lr + 1,
        Cr = sr - pr + 1,
        br = Math.max(1, Math.ceil(Kr / Zr), Math.ceil(Cr / Zr)),
        kr = Math.ceil(Kr / br),
        Sr = Math.ceil(Cr / br),
        Rr = document.createElement("canvas");
      Rr.width = kr, Rr.height = Sr;
      const Nr = Rr.getContext("2d");
      if (!Nr) throw new Error("Couldn't draw the schematic from above.");
      const yr = Nr.createImageData(kr, Sr),
        qr = new Int32Array(kr * Sr).fill(wr);
      for (const {
          chunkX: Br,
          chunkZ: ar,
          heights: er,
          colours: Zr
        }
        of rr) er.forEach(((rr, Lr) => {
        const sr = Br * vr + Lr % vr,
          Kr = ar * vr + Math.floor(Lr / vr),
          Cr = Math.floor((Kr - pr) / br) * kr + Math.floor((tr - sr) / br);
        rr === wr || rr <= qr[Cr] || (qr[Cr] = rr, yr.data.set(Zr.subarray(3 * Lr, 3 * Lr + 3), 4 * Cr), yr.data[4 * Cr + 3] = 255)
      }));
      return Nr.putImageData(yr, 0, 0), {
        maxX: tr,
        minZ: pr,
        width: kr * br,
        depth: Sr * br,
        canvas: Rr
      }
    }

    function lr() {
      return new Promise((rr => {
        setTimeout(rr, 0)
      }))
    }
  },
  41978: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => sr
    });
    var pr = tr(41987);
    async function sr() {
      const {
        averageColors: rr
      } = await tr.e(250).then((() => tr(36146)));
      return new pr.d(rr)
    }
  },
  41987: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => br,
      h: () => Cr
    });
    var pr = tr(10657);
    const sr = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      Kr = [150, 150, 150],
      Cr = -2147483648;
    class br {
      constructor(rr) {
        this.averages = rr, this.byId = new Map
      }
      get(rr) {
        var Lr, tr, Cr, br, kr;
        const Sr = this.byId.get(rr);
        if (void 0 !== Sr) return Sr;
        const Rr = null !== (Lr = null === (tr = pr.i[rr]) || void 0 === tr ? void 0 : tr.name) && void 0 !== Lr ? Lr : "",
          Nr = Rr.split("|")[0],
          yr = null !== (Cr = this.averages[Rr]) && void 0 !== Cr ? Cr : this.averages[Nr],
          qr = null !== (br = null !== (kr = null === yr || void 0 === yr ? void 0 : yr[0]) && void 0 !== kr ? kr : sr[Nr]) && void 0 !== br ? br : 0 === (null === yr || void 0 === yr ? void 0 : yr.length) ? null : Kr;
        return this.byId.set(rr, qr), qr
      }
      getDrawnIds() {
        const rr = new Uint8Array(65536);
        for (let Lr = 1; Lr < 65536; Lr++) void 0 !== pr.i[Lr] && null !== this.get(Lr) && (rr[Lr] = 1);
        return rr
      }
      drawPixel(rr, Lr, tr, pr, sr, Kr) {
        const br = function(rr, Lr, tr) {
            const pr = rr - Lr + (rr - tr);
            return Math.max(.65, Math.min(1.2, .97 + .055 * pr))
          }(pr, sr === Cr ? pr : sr, Kr === Cr ? pr : Kr),
          kr = this.get(tr);
        rr[Lr] = kr[0] * br, rr[Lr + 1] = kr[1] * br, rr[Lr + 2] = kr[2] * br, rr[Lr + 3] = 255
      }
    }
  },
  10747: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => sr,
      g: () => Kr
    });
    var pr = tr(10699);
    const sr = "Air",
      Kr = Object.freeze(new pr.f(sr, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);