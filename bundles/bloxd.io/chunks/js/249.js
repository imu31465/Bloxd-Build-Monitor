export const id = 249;
export const ids = [249];
export const modules = {
  42114: (pp, op, gp) => {
    var Zp = gp(42116);

    function Tp(pp) {
      for (var op, gp, Tp = 0, zp = pp.length, Op = 0; Op < pp.length;) {
        for (op = pp[Op], gp = 0; Op < zp && pp[Op] === op;) ++Op, ++gp;
        Tp += Zp.log2(gp) / 7 | 0, Tp += Zp.log2(op >>> 0) / 7 | 0, Tp += 2
      }
      return Tp
    }
    op.size = Tp, op.encode = function(pp, op) {
      op || (op = new Uint8Array(Tp(pp)));
      for (var gp, Zp, zp = 0, Op = op.length, Dp = 0; Dp < pp.length;) {
        for (gp = pp[Dp], Zp = 0; Dp < pp.length && pp[Dp] === gp;) ++Dp, ++Zp;
        for (; zp < Op && Zp >= 128;) op[zp++] = 128 + (127 & Zp), Zp >>>= 7;
        if (zp >= Op) throw new Error("RLE buffer overflow");
        for (op[zp++] = Zp, gp >>>= 0; zp < Op && gp >= 128;) op[zp++] = 128 + (127 & gp), gp >>>= 7;
        if (zp >= Op) throw new Error("RLE buffer overflow");
        op[zp++] = gp
      }
      return op
    }, op.decode = function(pp, op) {
      for (var gp, Zp, Tp, zp, Op = op.length, Dp = pp.length, ap = 0, Bp = 0; Bp < Dp;) {
        for (gp = 0, Zp = 0; Bp < Dp && pp[Bp] >= 128;) gp += (127 & pp[Bp++]) << Zp, Zp += 7;
        if (gp += pp[Bp++] << Zp, Bp >= Dp) throw new Error("RLE buffer underrun");
        if (ap + gp > Op) throw new Error("Chunk buffer overflow");
        for (Tp = 0, Zp = 0; Bp < Dp && pp[Bp] >= 128;) Tp += (127 & pp[Bp++]) << Zp, Zp += 7;
        if (Bp >= Dp) throw new Error("RLE buffer underrun");
        for (Tp += pp[Bp++] << Zp, zp = 0; zp < gp; ++zp) op[ap++] = Tp
      }
      return op
    }
  },
  42116: (pp, op) => {
    function gp(pp) {
      var op = 32;
      return (pp &= -pp) && op--, 65535 & pp && (op -= 16), 16711935 & pp && (op -= 8), 252645135 & pp && (op -= 4), 858993459 & pp && (op -= 2), 1431655765 & pp && (op -= 1), op
    }
    op.INT_BITS = 32, op.INT_MAX = 2147483647, op.INT_MIN = -1 << 31, op.sign = function(pp) {
      return (pp > 0) - (pp < 0)
    }, op.abs = function(pp) {
      var op = pp >> 31;
      return (pp ^ op) - op
    }, op.min = function(pp, op) {
      return op ^ (pp ^ op) & -(pp < op)
    }, op.max = function(pp, op) {
      return pp ^ (pp ^ op) & -(pp < op)
    }, op.isPow2 = function(pp) {
      return !(pp & pp - 1) && !!pp
    }, op.log2 = function(pp) {
      var op, gp;
      return op = (pp > 65535) << 4, op |= gp = ((pp >>>= op) > 255) << 3, op |= gp = ((pp >>>= gp) > 15) << 2, (op |= gp = ((pp >>>= gp) > 3) << 1) | (pp >>>= gp) >> 1
    }, op.log10 = function(pp) {
      return pp >= 1e9 ? 9 : pp >= 1e8 ? 8 : pp >= 1e7 ? 7 : pp >= 1e6 ? 6 : pp >= 1e5 ? 5 : pp >= 1e4 ? 4 : pp >= 1e3 ? 3 : pp >= 100 ? 2 : pp >= 10 ? 1 : 0
    }, op.popCount = function(pp) {
      return 16843009 * ((pp = (858993459 & (pp -= pp >>> 1 & 1431655765)) + (pp >>> 2 & 858993459)) + (pp >>> 4) & 252645135) >>> 24
    }, op.countTrailingZeros = gp, op.nextPow2 = function(pp) {
      return pp += 0 === pp, --pp, pp |= pp >>> 1, pp |= pp >>> 2, pp |= pp >>> 4, pp |= pp >>> 8, (pp |= pp >>> 16) + 1
    }, op.prevPow2 = function(pp) {
      return pp |= pp >>> 1, pp |= pp >>> 2, pp |= pp >>> 4, pp |= pp >>> 8, (pp |= pp >>> 16) - (pp >>> 1)
    }, op.parity = function(pp) {
      return pp ^= pp >>> 16, pp ^= pp >>> 8, pp ^= pp >>> 4, 27030 >>> (pp &= 15) & 1
    };
    var Zp = new Array(256);
    ! function(pp) {
      for (var op = 0; op < 256; ++op) {
        var gp = op,
          Zp = op,
          Tp = 7;
        for (gp >>>= 1; gp; gp >>>= 1) Zp <<= 1, Zp |= 1 & gp, --Tp;
        pp[op] = Zp << Tp & 255
      }
    }(Zp), op.reverse = function(pp) {
      return Zp[255 & pp] << 24 | Zp[pp >>> 8 & 255] << 16 | Zp[pp >>> 16 & 255] << 8 | Zp[pp >>> 24 & 255]
    }, op.interleave2 = function(pp, op) {
      return (pp = 1431655765 & ((pp = 858993459 & ((pp = 252645135 & ((pp = 16711935 & ((pp &= 65535) | pp << 8)) | pp << 4)) | pp << 2)) | pp << 1)) | (op = 1431655765 & ((op = 858993459 & ((op = 252645135 & ((op = 16711935 & ((op &= 65535) | op << 8)) | op << 4)) | op << 2)) | op << 1)) << 1
    }, op.deinterleave2 = function(pp, op) {
      return (pp = 65535 & ((pp = 16711935 & ((pp = 252645135 & ((pp = 858993459 & ((pp = pp >>> op & 1431655765) | pp >>> 1)) | pp >>> 2)) | pp >>> 4)) | pp >>> 16)) << 16 >> 16
    }, op.interleave3 = function(pp, op, gp) {
      return pp = 1227133513 & ((pp = 3272356035 & ((pp = 251719695 & ((pp = 4278190335 & ((pp &= 1023) | pp << 16)) | pp << 8)) | pp << 4)) | pp << 2), (pp |= (op = 1227133513 & ((op = 3272356035 & ((op = 251719695 & ((op = 4278190335 & ((op &= 1023) | op << 16)) | op << 8)) | op << 4)) | op << 2)) << 1) | (gp = 1227133513 & ((gp = 3272356035 & ((gp = 251719695 & ((gp = 4278190335 & ((gp &= 1023) | gp << 16)) | gp << 8)) | gp << 4)) | gp << 2)) << 2
    }, op.deinterleave3 = function(pp, op) {
      return (pp = 1023 & ((pp = 4278190335 & ((pp = 251719695 & ((pp = 3272356035 & ((pp = pp >>> op & 1227133513) | pp >>> 2)) | pp >>> 4)) | pp >>> 8)) | pp >>> 16)) << 22 >> 22
    }, op.nextCombination = function(pp) {
      var op = pp | pp - 1;
      return op + 1 | (~op & -~op) - 1 >>> gp(pp) + 1
    }
  },
  42110: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      emptyColumnHeight: () => dp,
      loadHeatmapSchematic: () => Vp,
      readSchematicBlocks: () => vp
    });
    var Zp = gp(3417),
      Tp = gp.n(Zp),
      zp = gp(3384),
      Op = gp(42114),
      Dp = gp(937),
      ap = gp(12357),
      Bp = gp(42119);
    const Ip = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      lp = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: Ip
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: Ip
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...Ip, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      bp = Tp().Type.forSchema({
        type: "record",
        fields: lp
      }),
      jp = Tp().Type.forSchema({
        type: "record",
        fields: [...lp, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...Ip, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: Ip
          }
        }]
      }),
      qp = 2,
      Cp = 6,
      ip = 16,
      Up = 4096,
      rp = Dp.e.dl,
      dp = -2147483648;
    async function Vp(pp) {
      const op = await (0, Bp.e)(),
        gp = await vp(new Uint8Array(await pp.arrayBuffer()), (pp => op.get(pp)));
      return {
        surface: gp.surface,
        topDown: Rp(gp.columnTops)
      }
    }
    async function vp(pp, op) {
      var gp;
      if (pp.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const Zp = new DataView(pp.buffer, pp.byteOffset, pp.byteLength).getUint32(0, !0);
      if (Zp > Cp) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const Tp = (Zp >= qp ? jp : bp).decode(zp.Tl.from(pp.subarray(4)), 0).value;
      if (!Tp) throw new Error("The file isn't a schematic.");
      if (0 === Tp.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const Dp = null !== (gp = Tp.pasteOffset) && void 0 !== gp ? gp : {
          x: 0,
          y: 0,
          z: 0
        },
        ap = [Dp.x, Dp.y, Dp.z].map((pp => Math.floor(pp / rp))),
        Bp = Tp.chunkData.map((pp => ({
          x: pp.x + ap[0],
          y: pp.y + ap[1],
          z: pp.z + ap[2],
          rle: pp.rle
        }))),
        Ip = new Map;
      for (const [zp, bp] of Bp.entries()) {
        const pp = new Uint16Array(rp ** 3);
        Op.decode(bp.rle, pp), Ip.set(`${bp.x},${bp.y},${bp.z}`, pp), zp % ip === ip - 1 && await Fp()
      }
      const lp = (pp, op, gp) => pp * rp * rp + op * rp + gp,
        Up = (pp, op, gp) => {
          var Zp, Tp;
          const zp = Math.floor(pp / rp),
            Op = Math.floor(op / rp),
            Dp = Math.floor(gp / rp);
          return null !== (Zp = null === (Tp = Ip.get(`${zp},${Op},${Dp}`)) || void 0 === Tp ? void 0 : Tp[lp(pp - zp * rp, op - Op * rp, gp - Dp * rp)]) && void 0 !== Zp ? Zp : 0
        },
        Vp = new Map,
        vp = [],
        Rp = [];
      for (const [zp, Op] of Bp.entries()) {
        const pp = Ip.get(`${Op.x},${Op.y},${Op.z}`),
          gp = [Op.x * rp, Op.y * rp, Op.z * rp],
          Zp = (op, Zp, Tp) => op < 0 || Zp < 0 || Tp < 0 || op >= rp || Zp >= rp || Tp >= rp ? Up(gp[0] + op, gp[1] + Zp, gp[2] + Tp) : pp[lp(op, Zp, Tp)],
          Tp = `${Op.x},${Op.z}`;
        let Dp = Vp.get(Tp);
        void 0 === Dp && (Dp = {
          chunkX: Op.x,
          chunkZ: Op.z,
          heights: new Int32Array(rp * rp).fill(dp),
          colours: new Uint8Array(rp * rp * 3)
        }, Vp.set(Tp, Dp));
        for (let zp = 0; zp < rp; zp++)
          for (let Tp = 0; Tp < rp; Tp++)
            for (let Op = 0; Op < rp; Op++) {
              const ap = pp[lp(zp, Tp, Op)];
              if (0 === ap) continue;
              const Bp = gp[0] + zp,
                Ip = gp[1] + Tp,
                bp = gp[2] + Op,
                jp = op(ap);
              if (null === jp) continue;
              const qp = Op * rp + zp;
              Ip > Dp.heights[qp] && (Dp.heights[qp] = Ip, Dp.colours.set(jp, 3 * qp));
              !Sp(ap) && (Sp(Zp(zp + 1, Tp, Op)) || Sp(Zp(zp - 1, Tp, Op)) || Sp(Zp(zp, Tp + 1, Op)) || Sp(Zp(zp, Tp - 1, Op)) || Sp(Zp(zp, Tp, Op + 1)) || Sp(Zp(zp, Tp, Op - 1))) && (vp.push(Bp, Ip, bp), Rp.push(jp[0], jp[1], jp[2]))
            }
        zp % ip === ip - 1 && await Fp()
      }
      if (0 === vp.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: Tp.name,
        surface: {
          positions: Int32Array.from(vp),
          colours: Uint8Array.from(Rp),
          count: vp.length / 3
        },
        columnTops: [...Vp.values()]
      }
    }

    function Sp(pp) {
      if (0 === pp) return !0;
      const op = ap.k[pp];
      return void 0 === op || op.El || op.transTex || !1 === op.solid
    }

    function Rp(pp) {
      let op = 1 / 0,
        gp = -1 / 0,
        Zp = 1 / 0,
        Tp = -1 / 0;
      for (const {
          chunkX: qp,
          chunkZ: Cp,
          heights: ip
        }
        of pp) ip.forEach(((pp, zp) => {
        if (pp === dp) return;
        const Op = qp * rp + zp % rp,
          Dp = Cp * rp + Math.floor(zp / rp);
        op = Math.min(op, Op), gp = Math.max(gp, Op), Zp = Math.min(Zp, Dp), Tp = Math.max(Tp, Dp)
      }));
      const zp = gp - op + 1,
        Op = Tp - Zp + 1,
        Dp = Math.max(1, Math.ceil(zp / Up), Math.ceil(Op / Up)),
        ap = Math.ceil(zp / Dp),
        Bp = Math.ceil(Op / Dp),
        Ip = document.createElement("canvas");
      Ip.width = ap, Ip.height = Bp;
      const lp = Ip.getContext("2d");
      if (!lp) throw new Error("Couldn't draw the schematic from above.");
      const bp = lp.createImageData(ap, Bp),
        jp = new Int32Array(ap * Bp).fill(dp);
      for (const {
          chunkX: qp,
          chunkZ: Cp,
          heights: ip,
          colours: Up
        }
        of pp) ip.forEach(((pp, op) => {
        const Tp = qp * rp + op % rp,
          zp = Cp * rp + Math.floor(op / rp),
          Op = Math.floor((zp - Zp) / Dp) * ap + Math.floor((gp - Tp) / Dp);
        pp === dp || pp <= jp[Op] || (jp[Op] = pp, bp.data.set(Up.subarray(3 * op, 3 * op + 3), 4 * Op), bp.data[4 * Op + 3] = 255)
      }));
      return lp.putImageData(bp, 0, 0), {
        maxX: gp,
        minZ: Zp,
        width: ap * Dp,
        depth: Bp * Dp,
        canvas: Ip
      }
    }

    function Fp() {
      return new Promise((pp => {
        setTimeout(pp, 0)
      }))
    }
  },
  42119: (pp, op, gp) => {
    gp.d(op, {
      e: () => Tp
    });
    var Zp = gp(42122);
    async function Tp() {
      const {
        averageColors: pp
      } = await gp.e(10).then((() => gp(38640)));
      return new Zp.c(pp)
    }
  },
  42122: (pp, op, gp) => {
    gp.d(op, {
      c: () => Dp,
      e: () => Op
    });
    var Zp = gp(12357);
    const Tp = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      zp = [150, 150, 150],
      Op = -2147483648;
    class Dp {
      constructor(pp) {
        this.averages = pp, this.byId = new Map
      }
      get(pp) {
        var op, gp, Op, Dp, ap;
        const Bp = this.byId.get(pp);
        if (void 0 !== Bp) return Bp;
        const Ip = null !== (op = null === (gp = Zp.k[pp]) || void 0 === gp ? void 0 : gp.name) && void 0 !== op ? op : "",
          lp = Ip.split("|")[0],
          bp = null !== (Op = this.averages[Ip]) && void 0 !== Op ? Op : this.averages[lp],
          jp = null !== (Dp = null !== (ap = null === bp || void 0 === bp ? void 0 : bp[0]) && void 0 !== ap ? ap : Tp[lp]) && void 0 !== Dp ? Dp : 0 === (null === bp || void 0 === bp ? void 0 : bp.length) ? null : zp;
        return this.byId.set(pp, jp), jp
      }
      getDrawnIds() {
        const pp = new Uint8Array(65536);
        for (let op = 1; op < 65536; op++) void 0 !== Zp.k[op] && null !== this.get(op) && (pp[op] = 1);
        return pp
      }
      drawPixel(pp, op, gp, Zp, Tp, zp) {
        const Dp = function(pp, op, gp) {
            const Zp = pp - op + (pp - gp);
            return Math.max(.65, Math.min(1.2, .97 + .055 * Zp))
          }(Zp, Tp === Op ? Zp : Tp, zp === Op ? Zp : zp),
          ap = this.get(gp);
        pp[op] = ap[0] * Dp, pp[op + 1] = ap[1] * Dp, pp[op + 2] = ap[2] * Dp, pp[op + 3] = 255
      }
    }
  },
  12488: (pp, op, gp) => {
    gp.d(op, {
      c: () => Tp,
      g: () => zp
    });
    var Zp = gp(12404);
    const Tp = "Air",
      zp = Object.freeze(new Zp.g(Tp, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);