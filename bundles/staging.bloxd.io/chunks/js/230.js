export const id = 230;
export const ids = [230];
export const modules = {
  41573: (ee, Qe, je) => {
    var le = je(41582);

    function Me(ee) {
      for (var Qe, je, Me = 0, ae = ee.length, Re = 0; Re < ee.length;) {
        for (Qe = ee[Re], je = 0; Re < ae && ee[Re] === Qe;) ++Re, ++je;
        Me += le.log2(je) / 7 | 0, Me += le.log2(Qe >>> 0) / 7 | 0, Me += 2
      }
      return Me
    }
    Qe.size = Me, Qe.encode = function(ee, Qe) {
      Qe || (Qe = new Uint8Array(Me(ee)));
      for (var je, le, ae = 0, Re = Qe.length, ne = 0; ne < ee.length;) {
        for (je = ee[ne], le = 0; ne < ee.length && ee[ne] === je;) ++ne, ++le;
        for (; ae < Re && le >= 128;) Qe[ae++] = 128 + (127 & le), le >>>= 7;
        if (ae >= Re) throw new Error("RLE buffer overflow");
        for (Qe[ae++] = le, je >>>= 0; ae < Re && je >= 128;) Qe[ae++] = 128 + (127 & je), je >>>= 7;
        if (ae >= Re) throw new Error("RLE buffer overflow");
        Qe[ae++] = je
      }
      return Qe
    }, Qe.decode = function(ee, Qe) {
      for (var je, le, Me, ae, Re = Qe.length, ne = ee.length, Ye = 0, re = 0; re < ne;) {
        for (je = 0, le = 0; re < ne && ee[re] >= 128;) je += (127 & ee[re++]) << le, le += 7;
        if (je += ee[re++] << le, re >= ne) throw new Error("RLE buffer underrun");
        if (Ye + je > Re) throw new Error("Chunk buffer overflow");
        for (Me = 0, le = 0; re < ne && ee[re] >= 128;) Me += (127 & ee[re++]) << le, le += 7;
        if (re >= ne) throw new Error("RLE buffer underrun");
        for (Me += ee[re++] << le, ae = 0; ae < je; ++ae) Qe[Ye++] = Me
      }
      return Qe
    }
  },
  41582: (ee, Qe) => {
    function je(ee) {
      var Qe = 32;
      return (ee &= -ee) && Qe--, 65535 & ee && (Qe -= 16), 16711935 & ee && (Qe -= 8), 252645135 & ee && (Qe -= 4), 858993459 & ee && (Qe -= 2), 1431655765 & ee && (Qe -= 1), Qe
    }
    Qe.INT_BITS = 32, Qe.INT_MAX = 2147483647, Qe.INT_MIN = -1 << 31, Qe.sign = function(ee) {
      return (ee > 0) - (ee < 0)
    }, Qe.abs = function(ee) {
      var Qe = ee >> 31;
      return (ee ^ Qe) - Qe
    }, Qe.min = function(ee, Qe) {
      return Qe ^ (ee ^ Qe) & -(ee < Qe)
    }, Qe.max = function(ee, Qe) {
      return ee ^ (ee ^ Qe) & -(ee < Qe)
    }, Qe.isPow2 = function(ee) {
      return !(ee & ee - 1) && !!ee
    }, Qe.log2 = function(ee) {
      var Qe, je;
      return Qe = (ee > 65535) << 4, Qe |= je = ((ee >>>= Qe) > 255) << 3, Qe |= je = ((ee >>>= je) > 15) << 2, (Qe |= je = ((ee >>>= je) > 3) << 1) | (ee >>>= je) >> 1
    }, Qe.log10 = function(ee) {
      return ee >= 1e9 ? 9 : ee >= 1e8 ? 8 : ee >= 1e7 ? 7 : ee >= 1e6 ? 6 : ee >= 1e5 ? 5 : ee >= 1e4 ? 4 : ee >= 1e3 ? 3 : ee >= 100 ? 2 : ee >= 10 ? 1 : 0
    }, Qe.popCount = function(ee) {
      return 16843009 * ((ee = (858993459 & (ee -= ee >>> 1 & 1431655765)) + (ee >>> 2 & 858993459)) + (ee >>> 4) & 252645135) >>> 24
    }, Qe.countTrailingZeros = je, Qe.nextPow2 = function(ee) {
      return ee += 0 === ee, --ee, ee |= ee >>> 1, ee |= ee >>> 2, ee |= ee >>> 4, ee |= ee >>> 8, (ee |= ee >>> 16) + 1
    }, Qe.prevPow2 = function(ee) {
      return ee |= ee >>> 1, ee |= ee >>> 2, ee |= ee >>> 4, ee |= ee >>> 8, (ee |= ee >>> 16) - (ee >>> 1)
    }, Qe.parity = function(ee) {
      return ee ^= ee >>> 16, ee ^= ee >>> 8, ee ^= ee >>> 4, 27030 >>> (ee &= 15) & 1
    };
    var le = new Array(256);
    ! function(ee) {
      for (var Qe = 0; Qe < 256; ++Qe) {
        var je = Qe,
          le = Qe,
          Me = 7;
        for (je >>>= 1; je; je >>>= 1) le <<= 1, le |= 1 & je, --Me;
        ee[Qe] = le << Me & 255
      }
    }(le), Qe.reverse = function(ee) {
      return le[255 & ee] << 24 | le[ee >>> 8 & 255] << 16 | le[ee >>> 16 & 255] << 8 | le[ee >>> 24 & 255]
    }, Qe.interleave2 = function(ee, Qe) {
      return (ee = 1431655765 & ((ee = 858993459 & ((ee = 252645135 & ((ee = 16711935 & ((ee &= 65535) | ee << 8)) | ee << 4)) | ee << 2)) | ee << 1)) | (Qe = 1431655765 & ((Qe = 858993459 & ((Qe = 252645135 & ((Qe = 16711935 & ((Qe &= 65535) | Qe << 8)) | Qe << 4)) | Qe << 2)) | Qe << 1)) << 1
    }, Qe.deinterleave2 = function(ee, Qe) {
      return (ee = 65535 & ((ee = 16711935 & ((ee = 252645135 & ((ee = 858993459 & ((ee = ee >>> Qe & 1431655765) | ee >>> 1)) | ee >>> 2)) | ee >>> 4)) | ee >>> 16)) << 16 >> 16
    }, Qe.interleave3 = function(ee, Qe, je) {
      return ee = 1227133513 & ((ee = 3272356035 & ((ee = 251719695 & ((ee = 4278190335 & ((ee &= 1023) | ee << 16)) | ee << 8)) | ee << 4)) | ee << 2), (ee |= (Qe = 1227133513 & ((Qe = 3272356035 & ((Qe = 251719695 & ((Qe = 4278190335 & ((Qe &= 1023) | Qe << 16)) | Qe << 8)) | Qe << 4)) | Qe << 2)) << 1) | (je = 1227133513 & ((je = 3272356035 & ((je = 251719695 & ((je = 4278190335 & ((je &= 1023) | je << 16)) | je << 8)) | je << 4)) | je << 2)) << 2
    }, Qe.deinterleave3 = function(ee, Qe) {
      return (ee = 1023 & ((ee = 4278190335 & ((ee = 251719695 & ((ee = 3272356035 & ((ee = ee >>> Qe & 1227133513) | ee >>> 2)) | ee >>> 4)) | ee >>> 8)) | ee >>> 16)) << 22 >> 22
    }, Qe.nextCombination = function(ee) {
      var Qe = ee | ee - 1;
      return Qe + 1 | (~Qe & -~Qe) - 1 >>> je(ee) + 1
    }
  },
  44242: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      emptyColumnHeight: () => pe,
      loadHeatmapSchematic: () => ce,
      readSchematicBlocks: () => ve
    });
    var le = je(3086),
      Me = je.n(le),
      ae = je(3054),
      Re = je(41573),
      ne = je(862),
      Ye = je(11649),
      re = je(43603);
    const oe = [{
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
          fields: oe
        }
      }, {
        name: "dimensions",
        type: {
          type: "record",
          fields: oe
        }
      }, {
        name: "chunkData",
        type: {
          type: "array",
          items: {
            type: "record",
            fields: [...oe, {
              name: "rle",
              type: "bytes"
            }]
          }
        }
      }],
      ie = Me().Type.forSchema({
        type: "record",
        fields: Ke
      }),
      Ae = Me().Type.forSchema({
        type: "record",
        fields: [...Ke, {
          name: "blockData",
          type: {
            type: "array",
            items: {
              type: "record",
              fields: [...oe, {
                name: "data",
                type: "bytes"
              }]
            }
          }
        }, {
          name: "pasteOffset",
          type: {
            type: "record",
            fields: oe
          }
        }]
      }),
      we = 2,
      fe = 6,
      Ne = 16,
      Pe = 4096,
      me = ne.h.tK,
      pe = -2147483648;
    async function ce(ee) {
      const Qe = await (0, re.b)(),
        je = await ve(new Uint8Array(await ee.arrayBuffer()), (ee => Qe.get(ee)));
      return {
        surface: je.surface,
        topDown: he(je.columnTops)
      }
    }
    async function ve(ee, Qe) {
      var je;
      if (ee.byteLength < 4) throw new Error("The file is too short to be a schematic.");
      const le = new DataView(ee.buffer, ee.byteOffset, ee.byteLength).getUint32(0, !0);
      if (le > fe) throw new Error("The file isn't a schematic this version of Bloxd can read.");
      const Me = (le >= we ? Ae : ie).decode(ae.AK.from(ee.subarray(4)), 0).value;
      if (!Me) throw new Error("The file isn't a schematic.");
      if (0 === Me.chunkData.length) throw new Error("The schematic has no blocks in it.");
      const ne = null !== (je = Me.pasteOffset) && void 0 !== je ? je : {
          x: 0,
          y: 0,
          z: 0
        },
        Ye = [ne.x, ne.y, ne.z].map((ee => Math.floor(ee / me))),
        re = Me.chunkData.map((ee => ({
          x: ee.x + Ye[0],
          y: ee.y + Ye[1],
          z: ee.z + Ye[2],
          rle: ee.rle
        }))),
        oe = new Map;
      for (const [ae, ie] of re.entries()) {
        const ee = new Uint16Array(me ** 3);
        Re.decode(ie.rle, ee), oe.set(`${ie.x},${ie.y},${ie.z}`, ee), ae % Ne === Ne - 1 && await Ge()
      }
      const Ke = (ee, Qe, je) => ee * me * me + Qe * me + je,
        Pe = (ee, Qe, je) => {
          var le, Me;
          const ae = Math.floor(ee / me),
            Re = Math.floor(Qe / me),
            ne = Math.floor(je / me);
          return null !== (le = null === (Me = oe.get(`${ae},${Re},${ne}`)) || void 0 === Me ? void 0 : Me[Ke(ee - ae * me, Qe - Re * me, je - ne * me)]) && void 0 !== le ? le : 0
        },
        ce = new Map,
        ve = [],
        he = [];
      for (const [ae, Re] of re.entries()) {
        const ee = oe.get(`${Re.x},${Re.y},${Re.z}`),
          je = [Re.x * me, Re.y * me, Re.z * me],
          le = (Qe, le, Me) => Qe < 0 || le < 0 || Me < 0 || Qe >= me || le >= me || Me >= me ? Pe(je[0] + Qe, je[1] + le, je[2] + Me) : ee[Ke(Qe, le, Me)],
          Me = `${Re.x},${Re.z}`;
        let ne = ce.get(Me);
        void 0 === ne && (ne = {
          chunkX: Re.x,
          chunkZ: Re.z,
          heights: new Int32Array(me * me).fill(pe),
          colours: new Uint8Array(me * me * 3)
        }, ce.set(Me, ne));
        for (let ae = 0; ae < me; ae++)
          for (let Me = 0; Me < me; Me++)
            for (let Re = 0; Re < me; Re++) {
              const Ye = ee[Ke(ae, Me, Re)];
              if (0 === Ye) continue;
              const re = je[0] + ae,
                oe = je[1] + Me,
                ie = je[2] + Re,
                Ae = Qe(Ye);
              if (null === Ae) continue;
              const we = Re * me + ae;
              oe > ne.heights[we] && (ne.heights[we] = oe, ne.colours.set(Ae, 3 * we));
              !Se(Ye) && (Se(le(ae + 1, Me, Re)) || Se(le(ae - 1, Me, Re)) || Se(le(ae, Me + 1, Re)) || Se(le(ae, Me - 1, Re)) || Se(le(ae, Me, Re + 1)) || Se(le(ae, Me, Re - 1))) && (ve.push(re, oe, ie), he.push(Ae[0], Ae[1], Ae[2]))
            }
        ae % Ne === Ne - 1 && await Ge()
      }
      if (0 === ve.length) throw new Error("The schematic has no blocks in it.");
      return {
        name: Me.name,
        surface: {
          positions: Int32Array.from(ve),
          colours: Uint8Array.from(he),
          count: ve.length / 3
        },
        columnTops: [...ce.values()]
      }
    }

    function Se(ee) {
      if (0 === ee) return !0;
      const Qe = Ye.l[ee];
      return void 0 === Qe || Qe.HA || Qe.transTex || !1 === Qe.solid
    }

    function he(ee) {
      let Qe = 1 / 0,
        je = -1 / 0,
        le = 1 / 0,
        Me = -1 / 0;
      for (const {
          chunkX: we,
          chunkZ: fe,
          heights: Ne
        }
        of ee) Ne.forEach(((ee, ae) => {
        if (ee === pe) return;
        const Re = we * me + ae % me,
          ne = fe * me + Math.floor(ae / me);
        Qe = Math.min(Qe, Re), je = Math.max(je, Re), le = Math.min(le, ne), Me = Math.max(Me, ne)
      }));
      const ae = je - Qe + 1,
        Re = Me - le + 1,
        ne = Math.max(1, Math.ceil(ae / Pe), Math.ceil(Re / Pe)),
        Ye = Math.ceil(ae / ne),
        re = Math.ceil(Re / ne),
        oe = document.createElement("canvas");
      oe.width = Ye, oe.height = re;
      const Ke = oe.getContext("2d");
      if (!Ke) throw new Error("Couldn't draw the schematic from above.");
      const ie = Ke.createImageData(Ye, re),
        Ae = new Int32Array(Ye * re).fill(pe);
      for (const {
          chunkX: we,
          chunkZ: fe,
          heights: Ne,
          colours: Pe
        }
        of ee) Ne.forEach(((ee, Qe) => {
        const Me = we * me + Qe % me,
          ae = fe * me + Math.floor(Qe / me),
          Re = Math.floor((ae - le) / ne) * Ye + Math.floor((je - Me) / ne);
        ee === pe || ee <= Ae[Re] || (Ae[Re] = ee, ie.data.set(Pe.subarray(3 * Qe, 3 * Qe + 3), 4 * Re), ie.data[4 * Re + 3] = 255)
      }));
      return Ke.putImageData(ie, 0, 0), {
        maxX: je,
        minZ: le,
        width: Ye * ne,
        depth: re * ne,
        canvas: oe
      }
    }

    function Ge() {
      return new Promise((ee => {
        setTimeout(ee, 0)
      }))
    }
  },
  43603: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Me
    });
    var le = je(43612);
    async function Me() {
      const {
        averageColors: ee
      } = await je.e(263).then((() => je(37348)));
      return new le.c(ee)
    }
  },
  43612: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ne,
      d: () => Re
    });
    var le = je(11649);
    const Me = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      ae = [150, 150, 150],
      Re = -2147483648;
    class ne {
      constructor(ee) {
        this.averages = ee, this.byId = new Map
      }
      get(ee) {
        var Qe, je, Re, ne, Ye;
        const re = this.byId.get(ee);
        if (void 0 !== re) return re;
        const oe = null !== (Qe = null === (je = le.l[ee]) || void 0 === je ? void 0 : je.name) && void 0 !== Qe ? Qe : "",
          Ke = oe.split("|")[0],
          ie = null !== (Re = this.averages[oe]) && void 0 !== Re ? Re : this.averages[Ke],
          Ae = null !== (ne = null !== (Ye = null === ie || void 0 === ie ? void 0 : ie[0]) && void 0 !== Ye ? Ye : Me[Ke]) && void 0 !== ne ? ne : 0 === (null === ie || void 0 === ie ? void 0 : ie.length) ? null : ae;
        return this.byId.set(ee, Ae), Ae
      }
      getDrawnIds() {
        const ee = new Uint8Array(65536);
        for (let Qe = 1; Qe < 65536; Qe++) void 0 !== le.l[Qe] && null !== this.get(Qe) && (ee[Qe] = 1);
        return ee
      }
      drawPixel(ee, Qe, je, le, Me, ae) {
        const ne = function(ee, Qe, je) {
            const le = ee - Qe + (ee - je);
            return Math.max(.65, Math.min(1.2, .97 + .055 * le))
          }(le, Me === Re ? le : Me, ae === Re ? le : ae),
          Ye = this.get(je);
        ee[Qe] = Ye[0] * ne, ee[Qe + 1] = Ye[1] * ne, ee[Qe + 2] = Ye[2] * ne, ee[Qe + 3] = 255
      }
    }
  },
  11753: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Me,
      f: () => ae
    });
    var le = je(11682);
    const Me = "Air",
      ae = Object.freeze(new le.d(Me, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);