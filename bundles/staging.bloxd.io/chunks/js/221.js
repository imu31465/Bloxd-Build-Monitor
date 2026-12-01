export const id = 221;
export const ids = [221];
export const modules = {
  40209: (ee, Me, Pe) => {
    var Be = Pe(40217);

    function fe(ee) {
      for (var Me, Pe, fe = 0, Ee = ee.length, Ne = 0; Ne < ee.length;) {
        for (Me = ee[Ne], Pe = 0; Ne < Ee && ee[Ne] === Me;) ++Ne, ++Pe;
        fe += Be.log2(Pe) / 7 | 0, fe += Be.log2(Me >>> 0) / 7 | 0, fe += 2
      }
      return fe
    }
    Me.size = fe, Me.encode = function(ee, Me) {
      Me || (Me = new Uint8Array(fe(ee)));
      for (var Pe, Be, Ee = 0, Ne = Me.length, Qe = 0; Qe < ee.length;) {
        for (Pe = ee[Qe], Be = 0; Qe < ee.length && ee[Qe] === Pe;) ++Qe, ++Be;
        for (; Ee < Ne && Be >= 128;) Me[Ee++] = 128 + (127 & Be), Be >>>= 7;
        if (Ee >= Ne) throw new Error("RLE buffer overflow");
        for (Me[Ee++] = Be, Pe >>>= 0; Ee < Ne && Pe >= 128;) Me[Ee++] = 128 + (127 & Pe), Pe >>>= 7;
        if (Ee >= Ne) throw new Error("RLE buffer overflow");
        Me[Ee++] = Pe
      }
      return Me
    }, Me.decode = function(ee, Me) {
      for (var Pe, Be, fe, Ee, Ne = Me.length, Qe = ee.length, Fe = 0, ge = 0; ge < Qe;) {
        for (Pe = 0, Be = 0; ge < Qe && ee[ge] >= 128;) Pe += (127 & ee[ge++]) << Be, Be += 7;
        if (Pe += ee[ge++] << Be, ge >= Qe) throw new Error("RLE buffer underrun");
        if (Fe + Pe > Ne) throw new Error("Chunk buffer overflow");
        for (fe = 0, Be = 0; ge < Qe && ee[ge] >= 128;) fe += (127 & ee[ge++]) << Be, Be += 7;
        if (ge >= Qe) throw new Error("RLE buffer underrun");
        for (fe += ee[ge++] << Be, Ee = 0; Ee < Pe; ++Ee) Me[Fe++] = fe
      }
      return Me
    }
  },
  40217: (ee, Me) => {
    function Pe(ee) {
      var Me = 32;
      return (ee &= -ee) && Me--, 65535 & ee && (Me -= 16), 16711935 & ee && (Me -= 8), 252645135 & ee && (Me -= 4), 858993459 & ee && (Me -= 2), 1431655765 & ee && (Me -= 1), Me
    }
    Me.INT_BITS = 32, Me.INT_MAX = 2147483647, Me.INT_MIN = -1 << 31, Me.sign = function(ee) {
      return (ee > 0) - (ee < 0)
    }, Me.abs = function(ee) {
      var Me = ee >> 31;
      return (ee ^ Me) - Me
    }, Me.min = function(ee, Me) {
      return Me ^ (ee ^ Me) & -(ee < Me)
    }, Me.max = function(ee, Me) {
      return ee ^ (ee ^ Me) & -(ee < Me)
    }, Me.isPow2 = function(ee) {
      return !(ee & ee - 1) && !!ee
    }, Me.log2 = function(ee) {
      var Me, Pe;
      return Me = (ee > 65535) << 4, Me |= Pe = ((ee >>>= Me) > 255) << 3, Me |= Pe = ((ee >>>= Pe) > 15) << 2, (Me |= Pe = ((ee >>>= Pe) > 3) << 1) | (ee >>>= Pe) >> 1
    }, Me.log10 = function(ee) {
      return ee >= 1e9 ? 9 : ee >= 1e8 ? 8 : ee >= 1e7 ? 7 : ee >= 1e6 ? 6 : ee >= 1e5 ? 5 : ee >= 1e4 ? 4 : ee >= 1e3 ? 3 : ee >= 100 ? 2 : ee >= 10 ? 1 : 0
    }, Me.popCount = function(ee) {
      return 16843009 * ((ee = (858993459 & (ee -= ee >>> 1 & 1431655765)) + (ee >>> 2 & 858993459)) + (ee >>> 4) & 252645135) >>> 24
    }, Me.countTrailingZeros = Pe, Me.nextPow2 = function(ee) {
      return ee += 0 === ee, --ee, ee |= ee >>> 1, ee |= ee >>> 2, ee |= ee >>> 4, ee |= ee >>> 8, (ee |= ee >>> 16) + 1
    }, Me.prevPow2 = function(ee) {
      return ee |= ee >>> 1, ee |= ee >>> 2, ee |= ee >>> 4, ee |= ee >>> 8, (ee |= ee >>> 16) - (ee >>> 1)
    }, Me.parity = function(ee) {
      return ee ^= ee >>> 16, ee ^= ee >>> 8, ee ^= ee >>> 4, 27030 >>> (ee &= 15) & 1
    };
    var Be = new Array(256);
    ! function(ee) {
      for (var Me = 0; Me < 256; ++Me) {
        var Pe = Me,
          Be = Me,
          fe = 7;
        for (Pe >>>= 1; Pe; Pe >>>= 1) Be <<= 1, Be |= 1 & Pe, --fe;
        ee[Me] = Be << fe & 255
      }
    }(Be), Me.reverse = function(ee) {
      return Be[255 & ee] << 24 | Be[ee >>> 8 & 255] << 16 | Be[ee >>> 16 & 255] << 8 | Be[ee >>> 24 & 255]
    }, Me.interleave2 = function(ee, Me) {
      return (ee = 1431655765 & ((ee = 858993459 & ((ee = 252645135 & ((ee = 16711935 & ((ee &= 65535) | ee << 8)) | ee << 4)) | ee << 2)) | ee << 1)) | (Me = 1431655765 & ((Me = 858993459 & ((Me = 252645135 & ((Me = 16711935 & ((Me &= 65535) | Me << 8)) | Me << 4)) | Me << 2)) | Me << 1)) << 1
    }, Me.deinterleave2 = function(ee, Me) {
      return (ee = 65535 & ((ee = 16711935 & ((ee = 252645135 & ((ee = 858993459 & ((ee = ee >>> Me & 1431655765) | ee >>> 1)) | ee >>> 2)) | ee >>> 4)) | ee >>> 16)) << 16 >> 16
    }, Me.interleave3 = function(ee, Me, Pe) {
      return ee = 1227133513 & ((ee = 3272356035 & ((ee = 251719695 & ((ee = 4278190335 & ((ee &= 1023) | ee << 16)) | ee << 8)) | ee << 4)) | ee << 2), (ee |= (Me = 1227133513 & ((Me = 3272356035 & ((Me = 251719695 & ((Me = 4278190335 & ((Me &= 1023) | Me << 16)) | Me << 8)) | Me << 4)) | Me << 2)) << 1) | (Pe = 1227133513 & ((Pe = 3272356035 & ((Pe = 251719695 & ((Pe = 4278190335 & ((Pe &= 1023) | Pe << 16)) | Pe << 8)) | Pe << 4)) | Pe << 2)) << 2
    }, Me.deinterleave3 = function(ee, Me) {
      return (ee = 1023 & ((ee = 4278190335 & ((ee = 251719695 & ((ee = 3272356035 & ((ee = ee >>> Me & 1227133513) | ee >>> 2)) | ee >>> 4)) | ee >>> 8)) | ee >>> 16)) << 22 >> 22
    }, Me.nextCombination = function(ee) {
      var Me = ee | ee - 1;
      return Me + 1 | (~Me & -~Me) - 1 >>> Pe(ee) + 1
    }
  },
  42837: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      emptyColumnHeight: () => Ze,
      loadHeatmapSchematic: () => Se,
      readSchematicBlocks: () => re
    });
    var Be = Pe(2684),
      fe = Pe.n(Be),
      Ee = Pe(2662),
      Ne = Pe(40209),
      Qe = Pe(219),
      Fe = Pe(10699),
      ge = Pe(42143);
    const Ue = [{
        name: "x",
        type: "int"
      }, {
        name: "y",
        type: "int"
      }, {
        name: "z",
        type: "int"
      }],
      Ke = [{
        name: "name",
        type: "string"
      }, {
        name: "startOffset",
        type: {
          type: "record",
          fields: Ue
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: Ue
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...Ue, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      ke = fe().Type.forSchema({
        type: "record",
        fields: Ke
      }),
      ie = fe().Type.forSchema({
        type: "record",
        fields: [...Ke, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...Ue, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: Ue
          }
        }]
      }),
      de = 2,
      me = 6,
      Oe = 16,
      Re = 4096,
      ue = Qe.e.UK,
      Ze = -2147483648;
    async function Se(ee) {
      const Me = await (0, ge.d)(),
        Pe = await re(new Uint8Array(await ee.arrayBuffer()), (ee => Me.get(ee)));
      return {
        surface: Pe.surface,
        topDown: De(Pe.columnTops)
      }
    }
    async function re(ee, Me) {
      var Pe;
      if (ee.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const Be = new DataView(ee.buffer, ee.byteOffset, ee.byteLength).getUint32(0, !0);
      if (Be > me) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const fe = (Be >= de ? ie : ke).decode(Ee.jU.from(ee.subarray(4)), 0).value;
      if (!fe) throw new Error("The file isn't a schematic.");
      if (0 === fe.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const Qe = null !== (Pe = fe.pasteOffset) && void 0 !== Pe ? Pe : {
          x: 0,
          y: 0,
          z: 0
        },
        Fe = [Qe.x, Qe.y, Qe.z].map((ee => Math.floor(ee / ue))),
        ge = fe.chunkData.map((ee => ({
          x: ee.x + Fe[0],
          y: ee.y + Fe[1],
          z: ee.z + Fe[2],
          rle: ee.rle
        }))),
        Ue = new Map;
      for (const [Ee, ke] of ge.entries()) {
        const ee = new Uint16Array(ue ** 3);
        Ne.decode(ke.rle, ee), Ue.set(`${ke.x},${ke.y},${ke.z}`, ee), Ee % Oe === Oe - 1 && await be()
      }
      const Ke = (ee, Me, Pe) => ee * ue * ue + Me * ue + Pe,
        Re = (ee, Me, Pe) => {
          var Be, fe;
          const Ee = Math.floor(ee / ue),
            Ne = Math.floor(Me / ue),
            Qe = Math.floor(Pe / ue);
          return null !== (Be = null === (fe = Ue.get(`${Ee},${Ne},${Qe}`)) || void 0 === fe ? void 0 : fe[Ke(ee - Ee * ue, Me - Ne * ue, Pe - Qe * ue)]) && void 0 !== Be ? Be : 0
        },
        Se = new Map,
        re = [],
        De = [];
      for (const [Ee, Ne] of ge.entries()) {
        const ee = Ue.get(`${Ne.x},${Ne.y},${Ne.z}`),
          Pe = [Ne.x * ue, Ne.y * ue, Ne.z * ue],
          Be = (Me, Be, fe) => Me < 0 || Be < 0 || fe < 0 || Me >= ue || Be >= ue || fe >= ue ? Re(Pe[0] + Me, Pe[1] + Be, Pe[2] + fe) : ee[Ke(Me, Be, fe)],
          fe = `${Ne.x},${Ne.z}`;
        let Qe = Se.get(fe);
        void 0 === Qe && (Qe = {
          chunkX: Ne.x,
          chunkZ: Ne.z,
          heights: new Int32Array(ue * ue).fill(Ze),
          colours: new Uint8Array(ue * ue * 3)
        }, Se.set(fe, Qe));
        for (let Ee = 0; Ee < ue; Ee++)
          for (let fe = 0; fe < ue; fe++)
            for (let Ne = 0; Ne < ue; Ne++) {
              const Fe = ee[Ke(Ee, fe, Ne)];
              if (0 === Fe) continue;
              const ge = Pe[0] + Ee,
                Ue = Pe[1] + fe,
                ke = Pe[2] + Ne,
                ie = Me(Fe);
              if (null === ie) continue;
              const de = Ne * ue + Ee;
              Ue > Qe.heights[de] && (Qe.heights[de] = Ue, Qe.colours.set(ie, 3 * de));
              !Ie(Fe) && (Ie(Be(Ee + 1, fe, Ne)) || Ie(Be(Ee - 1, fe, Ne)) || Ie(Be(Ee, fe + 1, Ne)) || Ie(Be(Ee, fe - 1, Ne)) || Ie(Be(Ee, fe, Ne + 1)) || Ie(Be(Ee, fe, Ne - 1))) && (re.push(ge, Ue, ke), De.push(ie[0], ie[1], ie[2]))
            }
        Ee % Oe === Oe - 1 && await be()
      }
      if (0 === re.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: fe.name,
        surface: {
          positions: Int32Array.from(re),
          colours: Uint8Array.from(De),
          count: re.length / 3
        },
        columnTops: [...Se.values()]
      }
    }

    function Ie(ee) {
      if (0 === ee) return !0;
      const Me = Fe.h[ee];
      return void 0 === Me || Me.Si || Me.transTex || !1 === Me.solid
    }

    function De(ee) {
      let Me = 1 / 0,
        Pe = -1 / 0,
        Be = 1 / 0,
        fe = -1 / 0;
      for (const {
          chunkX: de,
          chunkZ: me,
          heights: Oe
        }
        of ee) Oe.forEach(((ee, Ee) => {
        if (ee === Ze) return;
        const Ne = de * ue + Ee % ue,
          Qe = me * ue + Math.floor(Ee / ue);
        Me = Math.min(Me, Ne), Pe = Math.max(Pe, Ne), Be = Math.min(Be, Qe), fe = Math.max(fe, Qe)
      }));
      const Ee = Pe - Me + 1,
        Ne = fe - Be + 1,
        Qe = Math.max(1, Math.ceil(Ee / Re), Math.ceil(Ne / Re)),
        Fe = Math.ceil(Ee / Qe),
        ge = Math.ceil(Ne / Qe),
        Ue = document.createElement("canvas");
      Ue.width = Fe, Ue.height = ge;
      const Ke = Ue.getContext("2d");
      if (!Ke) throw new Error("Couldn't draw the schematic from above.");
      const ke = Ke.createImageData(Fe, ge),
        ie = new Int32Array(Fe * ge).fill(Ze);
      for (const {
          chunkX: de,
          chunkZ: me,
          heights: Oe,
          colours: Re
        }
        of ee) Oe.forEach(((ee, Me) => {
        const fe = de * ue + Me % ue,
          Ee = me * ue + Math.floor(Me / ue),
          Ne = Math.floor((Ee - Be) / Qe) * Fe + Math.floor((Pe - fe) / Qe);
        ee === Ze || ee <= ie[Ne] || (ie[Ne] = ee, ke.data.set(Re.subarray(3 * Me, 3 * Me + 3), 4 * Ne), ke.data[4 * Ne + 3] = 255)
      }));
      return Ke.putImageData(ke, 0, 0), {
        maxX: Pe,
        minZ: Be,
        width: Fe * Qe,
        depth: ge * Qe,
        canvas: Ue
      }
    }

    function be() {
      return new Promise((ee => {
        setTimeout(ee, 0)
      }))
    }
  },
  42143: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => fe
    });
    var Be = Pe(42152);
    async function fe() {
      const {
        averageColors: ee
      } = await Pe.e(249).then((() => Pe(36333)));
      return new Be.d(ee)
    }
  },
  42152: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Qe,
      h: () => Ne
    });
    var Be = Pe(10699);
    const fe = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      Ee = [150, 150, 150],
      Ne = -2147483648;
    class Qe {
      constructor(ee) {
        this.averages = ee, this.byId = new Map
      }
      get(ee) {
        var Me, Pe, Ne, Qe, Fe;
        const ge = this.byId.get(ee);
        if (void 0 !== ge) return ge;
        const Ue = null !== (Me = null === (Pe = Be.h[ee]) || void 0 === Pe ? void 0 : Pe.name) && void 0 !== Me ? Me : "",
          Ke = Ue.split("|")[0],
          ke = null !== (Ne = this.averages[Ue]) && void 0 !== Ne ? Ne : this.averages[Ke],
          ie = null !== (Qe = null !== (Fe = null === ke || void 0 === ke ? void 0 : ke[0]) && void 0 !== Fe ? Fe : fe[Ke]) && void 0 !== Qe ? Qe : 0 === (null === ke || void 0 === ke ? void 0 : ke.length) ? null : Ee;
        return this.byId.set(ee, ie), ie
      }
      getDrawnIds() {
        const ee = new Uint8Array(65536);
        for (let Me = 1; Me < 65536; Me++) void 0 !== Be.h[Me] && null !== this.get(Me) && (ee[Me] = 1);
        return ee
      }
      drawPixel(ee, Me, Pe, Be, fe, Ee) {
        const Qe = function(ee, Me, Pe) {
            const Be = ee - Me + (ee - Pe);
            return Math.max(.65, Math.min(1.2, .97 + .055 * Be))
          }(Be, fe === Ne ? Be : fe, Ee === Ne ? Be : Ee),
          Fe = this.get(Pe);
        ee[Me] = Fe[0] * Qe, ee[Me + 1] = Fe[1] * Qe, ee[Me + 2] = Fe[2] * Qe, ee[Me + 3] = 255
      }
    }
  },
  10812: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe,
      h: () => Ee
    });
    var Be = Pe(10752);
    const fe = "Air",
      Ee = Object.freeze(new Be.f(fe, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);