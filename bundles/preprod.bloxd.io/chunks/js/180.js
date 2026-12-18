export const id = 180;
export const ids = [180];
export const modules = {
  42898: (ee, Pe, Ne) => {
    var Me = Ne(42906);

    function qe(ee) {
      for (var Pe, Ne, qe = 0, ye = ee.length, Ye = 0; Ye < ee.length;) {
        for (Pe = ee[Ye], Ne = 0; Ye < ye && ee[Ye] === Pe;) ++Ye, ++Ne;
        qe += Me.log2(Ne) / 7 | 0, qe += Me.log2(Pe >>> 0) / 7 | 0, qe += 2
      }
      return qe
    }
    Pe.size = qe, Pe.encode = function(ee, Pe) {
      Pe || (Pe = new Uint8Array(qe(ee)));
      for (var Ne, Me, ye = 0, Ye = Pe.length, te = 0; te < ee.length;) {
        for (Ne = ee[te], Me = 0; te < ee.length && ee[te] === Ne;) ++te, ++Me;
        for (; ye < Ye && Me >= 128;) Pe[ye++] = 128 + (127 & Me), Me >>>= 7;
        if (ye >= Ye) throw new Error("RLE buffer overflow");
        for (Pe[ye++] = Me, Ne >>>= 0; ye < Ye && Ne >= 128;) Pe[ye++] = 128 + (127 & Ne), Ne >>>= 7;
        if (ye >= Ye) throw new Error("RLE buffer overflow");
        Pe[ye++] = Ne
      }
      return Pe
    }, Pe.decode = function(ee, Pe) {
      for (var Ne, Me, qe, ye, Ye = Pe.length, te = ee.length, le = 0, se = 0; se < te;) {
        for (Ne = 0, Me = 0; se < te && ee[se] >= 128;) Ne += (127 & ee[se++]) << Me, Me += 7;
        if (Ne += ee[se++] << Me, se >= te) throw new Error("RLE buffer underrun");
        if (le + Ne > Ye) throw new Error("Chunk buffer overflow");
        for (qe = 0, Me = 0; se < te && ee[se] >= 128;) qe += (127 & ee[se++]) << Me, Me += 7;
        if (se >= te) throw new Error("RLE buffer underrun");
        for (qe += ee[se++] << Me, ye = 0; ye < Ne; ++ye) Pe[le++] = qe
      }
      return Pe
    }
  },
  42906: (ee, Pe) => {
    function Ne(ee) {
      var Pe = 32;
      return (ee &= -ee) && Pe--, 65535 & ee && (Pe -= 16), 16711935 & ee && (Pe -= 8), 252645135 & ee && (Pe -= 4), 858993459 & ee && (Pe -= 2), 1431655765 & ee && (Pe -= 1), Pe
    }
    Pe.INT_BITS = 32, Pe.INT_MAX = 2147483647, Pe.INT_MIN = -1 << 31, Pe.sign = function(ee) {
      return (ee > 0) - (ee < 0)
    }, Pe.abs = function(ee) {
      var Pe = ee >> 31;
      return (ee ^ Pe) - Pe
    }, Pe.min = function(ee, Pe) {
      return Pe ^ (ee ^ Pe) & -(ee < Pe)
    }, Pe.max = function(ee, Pe) {
      return ee ^ (ee ^ Pe) & -(ee < Pe)
    }, Pe.isPow2 = function(ee) {
      return !(ee & ee - 1) && !!ee
    }, Pe.log2 = function(ee) {
      var Pe, Ne;
      return Pe = (ee > 65535) << 4, Pe |= Ne = ((ee >>>= Pe) > 255) << 3, Pe |= Ne = ((ee >>>= Ne) > 15) << 2, (Pe |= Ne = ((ee >>>= Ne) > 3) << 1) | (ee >>>= Ne) >> 1
    }, Pe.log10 = function(ee) {
      return ee >= 1e9 ? 9 : ee >= 1e8 ? 8 : ee >= 1e7 ? 7 : ee >= 1e6 ? 6 : ee >= 1e5 ? 5 : ee >= 1e4 ? 4 : ee >= 1e3 ? 3 : ee >= 100 ? 2 : ee >= 10 ? 1 : 0
    }, Pe.popCount = function(ee) {
      return 16843009 * ((ee = (858993459 & (ee -= ee >>> 1 & 1431655765)) + (ee >>> 2 & 858993459)) + (ee >>> 4) & 252645135) >>> 24
    }, Pe.countTrailingZeros = Ne, Pe.nextPow2 = function(ee) {
      return ee += 0 === ee, --ee, ee |= ee >>> 1, ee |= ee >>> 2, ee |= ee >>> 4, ee |= ee >>> 8, (ee |= ee >>> 16) + 1
    }, Pe.prevPow2 = function(ee) {
      return ee |= ee >>> 1, ee |= ee >>> 2, ee |= ee >>> 4, ee |= ee >>> 8, (ee |= ee >>> 16) - (ee >>> 1)
    }, Pe.parity = function(ee) {
      return ee ^= ee >>> 16, ee ^= ee >>> 8, ee ^= ee >>> 4, 27030 >>> (ee &= 15) & 1
    };
    var Me = new Array(256);
    ! function(ee) {
      for (var Pe = 0; Pe < 256; ++Pe) {
        var Ne = Pe,
          Me = Pe,
          qe = 7;
        for (Ne >>>= 1; Ne; Ne >>>= 1) Me <<= 1, Me |= 1 & Ne, --qe;
        ee[Pe] = Me << qe & 255
      }
    }(Me), Pe.reverse = function(ee) {
      return Me[255 & ee] << 24 | Me[ee >>> 8 & 255] << 16 | Me[ee >>> 16 & 255] << 8 | Me[ee >>> 24 & 255]
    }, Pe.interleave2 = function(ee, Pe) {
      return (ee = 1431655765 & ((ee = 858993459 & ((ee = 252645135 & ((ee = 16711935 & ((ee &= 65535) | ee << 8)) | ee << 4)) | ee << 2)) | ee << 1)) | (Pe = 1431655765 & ((Pe = 858993459 & ((Pe = 252645135 & ((Pe = 16711935 & ((Pe &= 65535) | Pe << 8)) | Pe << 4)) | Pe << 2)) | Pe << 1)) << 1
    }, Pe.deinterleave2 = function(ee, Pe) {
      return (ee = 65535 & ((ee = 16711935 & ((ee = 252645135 & ((ee = 858993459 & ((ee = ee >>> Pe & 1431655765) | ee >>> 1)) | ee >>> 2)) | ee >>> 4)) | ee >>> 16)) << 16 >> 16
    }, Pe.interleave3 = function(ee, Pe, Ne) {
      return ee = 1227133513 & ((ee = 3272356035 & ((ee = 251719695 & ((ee = 4278190335 & ((ee &= 1023) | ee << 16)) | ee << 8)) | ee << 4)) | ee << 2), (ee |= (Pe = 1227133513 & ((Pe = 3272356035 & ((Pe = 251719695 & ((Pe = 4278190335 & ((Pe &= 1023) | Pe << 16)) | Pe << 8)) | Pe << 4)) | Pe << 2)) << 1) | (Ne = 1227133513 & ((Ne = 3272356035 & ((Ne = 251719695 & ((Ne = 4278190335 & ((Ne &= 1023) | Ne << 16)) | Ne << 8)) | Ne << 4)) | Ne << 2)) << 2
    }, Pe.deinterleave3 = function(ee, Pe) {
      return (ee = 1023 & ((ee = 4278190335 & ((ee = 251719695 & ((ee = 3272356035 & ((ee = ee >>> Pe & 1227133513) | ee >>> 2)) | ee >>> 4)) | ee >>> 8)) | ee >>> 16)) << 22 >> 22
    }, Pe.nextCombination = function(ee) {
      var Pe = ee | ee - 1;
      return Pe + 1 | (~Pe & -~Pe) - 1 >>> Ne(ee) + 1
    }
  },
  42895: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      emptyColumnHeight: () => de,
      loadHeatmapSchematic: () => Ve,
      readSchematicBlocks: () => Fe
    });
    var Me = Ne(3474),
      qe = Ne.n(Me),
      ye = Ne(3443),
      Ye = Ne(42898),
      te = Ne(923),
      le = Ne(9736),
      se = Ne(42908);
    const Qe = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      xe = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: Qe
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: Qe
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...Qe, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      Re = qe().Type.forSchema({
        type: "record",
        fields: xe
      }),
      Le = qe().Type.forSchema({
        type: "record",
        fields: [...xe, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...Qe, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: Qe
          }
        }]
      }),
      me = 2,
      he = 6,
      ue = 16,
      He = 4096,
      Xe = te.d.ix,
      de = -2147483648;
    async function Ve(ee) {
      const Pe = await (0, se.c)(),
        Ne = await Fe(new Uint8Array(await ee.arrayBuffer()), (ee => Pe.get(ee)));
      return {
        surface: Ne.surface,
        topDown: Ze(Ne.columnTops)
      }
    }
    async function Fe(ee, Pe) {
      var Ne;
      if (ee.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const Me = new DataView(ee.buffer, ee.byteOffset, ee.byteLength).getUint32(0, !0);
      if (Me > he) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const qe = (Me >= me ? Le : Re).decode(ye.Jx.from(ee.subarray(4)), 0).value;
      if (!qe) throw new Error("The file isn't a schematic.");
      if (0 === qe.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const te = null !== (Ne = qe.pasteOffset) && void 0 !== Ne ? Ne : {
          x: 0,
          y: 0,
          z: 0
        },
        le = [te.x, te.y, te.z].map((ee => Math.floor(ee / Xe))),
        se = qe.chunkData.map((ee => ({
          x: ee.x + le[0],
          y: ee.y + le[1],
          z: ee.z + le[2],
          rle: ee.rle
        }))),
        Qe = new Map;
      for (const [ye, Re] of se.entries()) {
        const ee = new Uint16Array(Xe ** 3);
        Ye.decode(Re.rle, ee), Qe.set(`${Re.x},${Re.y},${Re.z}`, ee), ye % ue === ue - 1 && await je()
      }
      const xe = (ee, Pe, Ne) => ee * Xe * Xe + Pe * Xe + Ne,
        He = (ee, Pe, Ne) => {
          var Me, qe;
          const ye = Math.floor(ee / Xe),
            Ye = Math.floor(Pe / Xe),
            te = Math.floor(Ne / Xe);
          return null !== (Me = null === (qe = Qe.get(`${ye},${Ye},${te}`)) || void 0 === qe ? void 0 : qe[xe(ee - ye * Xe, Pe - Ye * Xe, Ne - te * Xe)]) && void 0 !== Me ? Me : 0
        },
        Ve = new Map,
        Fe = [],
        Ze = [];
      for (const [ye, Ye] of se.entries()) {
        const ee = Qe.get(`${Ye.x},${Ye.y},${Ye.z}`),
          Ne = [Ye.x * Xe, Ye.y * Xe, Ye.z * Xe],
          Me = (Pe, Me, qe) => Pe < 0 || Me < 0 || qe < 0 || Pe >= Xe || Me >= Xe || qe >= Xe ? He(Ne[0] + Pe, Ne[1] + Me, Ne[2] + qe) : ee[xe(Pe, Me, qe)],
          qe = `${Ye.x},${Ye.z}`;
        let te = Ve.get(qe);
        void 0 === te && (te = {
          chunkX: Ye.x,
          chunkZ: Ye.z,
          heights: new Int32Array(Xe * Xe).fill(de),
          colours: new Uint8Array(Xe * Xe * 3)
        }, Ve.set(qe, te));
        for (let ye = 0; ye < Xe; ye++)
          for (let qe = 0; qe < Xe; qe++)
            for (let Ye = 0; Ye < Xe; Ye++) {
              const le = ee[xe(ye, qe, Ye)];
              if (0 === le) continue;
              const se = Ne[0] + ye,
                Qe = Ne[1] + qe,
                Re = Ne[2] + Ye,
                Le = Pe(le);
              if (null === Le) continue;
              const me = Ye * Xe + ye;
              Qe > te.heights[me] && (te.heights[me] = Qe, te.colours.set(Le, 3 * me));
              !Se(le) && (Se(Me(ye + 1, qe, Ye)) || Se(Me(ye - 1, qe, Ye)) || Se(Me(ye, qe + 1, Ye)) || Se(Me(ye, qe - 1, Ye)) || Se(Me(ye, qe, Ye + 1)) || Se(Me(ye, qe, Ye - 1))) && (Fe.push(se, Qe, Re), Ze.push(Le[0], Le[1], Le[2]))
            }
        ye % ue === ue - 1 && await je()
      }
      if (0 === Fe.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: qe.name,
        surface: {
          positions: Int32Array.from(Fe),
          colours: Uint8Array.from(Ze),
          count: Fe.length / 3
        },
        columnTops: [...Ve.values()]
      }
    }

    function Se(ee) {
      if (0 === ee) return !0;
      const Pe = le.e[ee];
      return void 0 === Pe || Pe.dR || Pe.transTex || !1 === Pe.solid
    }

    function Ze(ee) {
      let Pe = 1 / 0,
        Ne = -1 / 0,
        Me = 1 / 0,
        qe = -1 / 0;
      for (const {
          chunkX: me,
          chunkZ: he,
          heights: ue
        }
        of ee) ue.forEach(((ee, ye) => {
        if (ee === de) return;
        const Ye = me * Xe + ye % Xe,
          te = he * Xe + Math.floor(ye / Xe);
        Pe = Math.min(Pe, Ye), Ne = Math.max(Ne, Ye), Me = Math.min(Me, te), qe = Math.max(qe, te)
      }));
      const ye = Ne - Pe + 1,
        Ye = qe - Me + 1,
        te = Math.max(1, Math.ceil(ye / He), Math.ceil(Ye / He)),
        le = Math.ceil(ye / te),
        se = Math.ceil(Ye / te),
        Qe = document.createElement("canvas");
      Qe.width = le, Qe.height = se;
      const xe = Qe.getContext("2d");
      if (!xe) throw new Error("Couldn't draw the schematic from above.");
      const Re = xe.createImageData(le, se),
        Le = new Int32Array(le * se).fill(de);
      for (const {
          chunkX: me,
          chunkZ: he,
          heights: ue,
          colours: He
        }
        of ee) ue.forEach(((ee, Pe) => {
        const qe = me * Xe + Pe % Xe,
          ye = he * Xe + Math.floor(Pe / Xe),
          Ye = Math.floor((ye - Me) / te) * le + Math.floor((Ne - qe) / te);
        ee === de || ee <= Le[Ye] || (Le[Ye] = ee, Re.data.set(He.subarray(3 * Pe, 3 * Pe + 3), 4 * Ye), Re.data[4 * Ye + 3] = 255)
      }));
      return xe.putImageData(Re, 0, 0), {
        maxX: Ne,
        minZ: Me,
        width: le * te,
        depth: se * te,
        canvas: Qe
      }
    }

    function je() {
      return new Promise((ee => {
        setTimeout(ee, 0)
      }))
    }
  },
  42908: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => qe
    });
    var Me = Ne(42916);
    async function qe() {
      const {
        averageColors: ee
      } = await Ne.e(10).then((() => Ne(39170)));
      return new Me.d(ee)
    }
  },
  42916: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => te,
      e: () => Ye
    });
    var Me = Ne(9736);
    const qe = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      ye = [150, 150, 150],
      Ye = -2147483648;
    class te {
      constructor(ee) {
        this.averages = ee, this.byId = new Map
      }
      get(ee) {
        var Pe, Ne, Ye, te, le;
        const se = this.byId.get(ee);
        if (void 0 !== se) return se;
        const Qe = null !== (Pe = null === (Ne = Me.e[ee]) || void 0 === Ne ? void 0 : Ne.name) && void 0 !== Pe ? Pe : "",
          xe = Qe.split("|")[0],
          Re = null !== (Ye = this.averages[Qe]) && void 0 !== Ye ? Ye : this.averages[xe],
          Le = null !== (te = null !== (le = null === Re || void 0 === Re ? void 0 : Re[0]) && void 0 !== le ? le : qe[xe]) && void 0 !== te ? te : 0 === (null === Re || void 0 === Re ? void 0 : Re.length) ? null : ye;
        return this.byId.set(ee, Le), Le
      }
      getDrawnIds() {
        const ee = new Uint8Array(65536);
        for (let Pe = 1; Pe < 65536; Pe++) void 0 !== Me.e[Pe] && null !== this.get(Pe) && (ee[Pe] = 1);
        return ee
      }
      drawPixel(ee, Pe, Ne, Me, qe, ye) {
        const te = function(ee, Pe, Ne) {
            const Me = ee - Pe + (ee - Ne);
            return Math.max(.65, Math.min(1.2, .97 + .055 * Me))
          }(Me, qe === Ye ? Me : qe, ye === Ye ? Me : ye),
          le = this.get(Ne);
        ee[Pe] = le[0] * te, ee[Pe + 1] = le[1] * te, ee[Pe + 2] = le[2] * te, ee[Pe + 3] = 255
      }
    }
  },
  9878: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => qe,
      g: () => ye
    });
    var Me = Ne(9787);
    const qe = "Air",
      ye = Object.freeze(new Me.g(qe, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);