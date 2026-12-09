export const id = 261;
export const ids = [261];
export const modules = {
  37339: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => fe,
      e: () => we,
      h: () => Pe,
      k: () => Re,
      n: () => ne,
      r: () => ae,
      s: () => Ne,
      u: () => ie,
      x: () => Ae,
      z: () => Ye,
      D: () => Ke
    });
    const le = 1179937895,
      Me = 1313821514;
    class ae extends Error {
      constructor(ee) {
        super(`GLB refused: it ${ee}`), this.reason = ee, this.name = "GlbRefused"
      }
    }
    class Re extends Error {
      constructor(ee) {
        super(ee), this.name = "GlbError"
      }
    }
    class ne extends Re {
      constructor(ee, Qe, je) {
        super(`fetching ${ee} failed: ${0===Qe?je:`${Qe} ${je}`}`), this.status = Qe
      }
    }

    function Ye(ee) {
      return Reflect.get(ee, "scene")
    }
    const re = 5130562,
      oe = "is not a binary glTF 2.0 file";

    function Ke(ee) {
      var Qe;
      const je = ee instanceof Uint8Array ? ee : new Uint8Array(ee),
        Re = function(ee) {
          const Qe = new DataView(ee.buffer, ee.byteOffset, ee.byteLength);
          if (ee.byteLength < 20 || Qe.getUint32(0, !0) !== le || 2 !== Qe.getUint32(4, !0)) return null;
          const je = Math.min(Qe.getUint32(8, !0), ee.byteLength),
            ae = Qe.getUint32(12, !0);
          if (Qe.getUint32(16, !0) !== Me || 20 + ae > je) return null;
          let Re;
          try {
            Re = JSON.parse((new TextDecoder).decode(ee.subarray(20, 20 + ae)))
          } catch {
            return null
          }
          return "object" === typeof Re && null !== Re ? {
            json: Re,
            jsonEnd: 20 + ae,
            length: je
          } : null
        }(je);
      if (null === Re) throw new ae(oe);
      const ne = Re.json,
        {
          jsonEnd: Ye,
          length: Ke
        } = Re,
        ie = new DataView(je.buffer, je.byteOffset, je.byteLength);
      let Ae = -1,
        we = 0;
      for (let le = Ye; le < Ke;) {
        if (le + 8 > Ke) throw new ae(oe);
        const ee = ie.getUint32(le, !0),
          Qe = ie.getUint32(le + 4, !0);
        if (le + 8 + ee > Ke || Qe === Me || Qe === re && -1 !== Ae) throw new ae(oe);
        Qe === re && (Ae = le + 8, we = ee), le += 8 + ee
      }
      let fe = null;
      const Ne = null === (Qe = ne.buffers) || void 0 === Qe ? void 0 : Qe[0];
      if (-1 !== Ae && Ne && void 0 === Ne.uri) {
        if (!(Ne.byteLength >= 0) || Ne.byteLength > we) throw new ae(oe);
        fe = new Uint8Array(je.buffer, je.byteOffset + Ae, Ne.byteLength)
      }
      return {
        json: ne,
        bin: fe,
        fileBytes: je.byteLength
      }
    }

    function ie(ee) {
      const Qe = ee.slice(ee.indexOf(",") + 1),
        je = Uint8Array.fromBase64;
      if (je) return je(Qe).buffer;
      const le = atob(Qe),
        Me = new Uint8Array(le.length);
      for (let ae = 0; ae < le.length; ae++) Me[ae] = le.charCodeAt(ae);
      return Me.buffer
    }
    async function Ae(ee) {
      if (ee.startsWith("data:")) return ie(ee);
      const Qe = await fetch(ee);
      if (!Qe.ok) throw new ne(ee, Qe.status, Qe.statusText);
      try {
        return await Qe.arrayBuffer()
      } catch (je) {
        if (je instanceof TypeError) throw new ne(ee, 0, `its download was cut off: ${je.message}`);
        throw je
      }
    }
    const we = {
        5120: "i8",
        5121: "u8",
        5122: "i16",
        5123: "u16",
        5125: "u32",
        5126: "f32"
      },
      fe = {
        5120: 1,
        5121: 1,
        5122: 2,
        5123: 2,
        5125: 4,
        5126: 4
      },
      Ne = {
        SCALAR: 1,
        VEC2: 2,
        VEC3: 3,
        VEC4: 4,
        MAT2: 4,
        MAT3: 9,
        MAT4: 16
      },
      Pe = [
        ["POSITION", "position"],
        ["NORMAL", "normal"],
        ["TANGENT", "tangent"],
        ["TEXCOORD_0", "uv"],
        ["TEXCOORD_1", "uv2"],
        ["TEXCOORD_2", "uv3"],
        ["TEXCOORD_3", "uv4"],
        ["TEXCOORD_4", "uv5"],
        ["TEXCOORD_5", "uv6"],
        ["COLOR_0", "color"]
      ]
  },
  37322: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      packDisplayName: () => fe,
      packModelMessage: () => Ne,
      packModelSummary: () => me,
      refusedPackModels: () => Pe
    });
    var le = je(37330),
      Me = je(37339);
    const ae = "DRACO",
      Re = 0,
      ne = 1,
      Ye = 0,
      re = 1,
      oe = 32768;

    function Ke(ee) {
      const Qe = new DataView(ee.buffer, ee.byteOffset, ee.byteLength);
      let je = 0;
      const le = () => {
          if (je >= ee.byteLength) throw new RangeError("past the stream");
          return ee[je++]
        },
        Me = () => {
          if (je + 4 > ee.byteLength) throw new RangeError("past the stream");
          const le = Qe.getUint32(je, !0);
          return je += 4, le
        },
        Ke = () => {
          let ee = 0;
          for (let Qe = 0; Qe < 35; Qe += 7) {
            const je = le();
            if (ee += (127 & je) * 2 ** Qe, 0 === (128 & je)) return ee
          }
          throw new RangeError("varint too long")
        };
      try {
        for (let ee = 0; ee < ae.length; ee++)
          if (le() !== ae.charCodeAt(ee)) return null;
        const Qe = le(),
          ie = le(),
          Ae = le(),
          we = le(),
          fe = le() | le() << 8;
        if (2 !== Qe) return null;
        0 !== (fe & oe) && function(ee, Qe, je) {
          const le = () => {
              Qe(je())
            },
            Me = () => {
              let je = 1,
                Me = !0;
              for (; je > 0;) {
                je--, Me || le(), Me = !1;
                const ae = ee();
                for (let je = 0; je < ae; je++) le(), Qe(ee());
                je += ee()
              }
            },
            ae = ee();
          for (let Re = 0; Re < ae; Re++) ee(), Me();
          Me()
        }(Ke, (Qe => {
          if (je + Qe > ee.byteLength) throw new RangeError("past the stream");
          je += Qe
        }), le);
        const Ne = ie < 2 ? Me : Ke;
        if (Ae === Re) return {
          faces: 0,
          vertices: Me(),
          minor: ie
        };
        if (Ae !== ne) return null;
        if (we === Ye) {
          return {
            faces: Ne(),
            vertices: Ne(),
            minor: ie
          }
        }
        if (we !== re) return null;
        le(), ie < 2 && Ke();
        const Pe = Ke();
        return {
          faces: Ke(),
          vertices: Pe,
          minor: ie
        }
      } catch {
        return null
      }
    }

    function ie(ee, Qe, je) {
      var le, Me;
      if (null === (le = null === (Me = ee.extensionsUsed) || void 0 === Me ? void 0 : Me.includes("KHR_draco_mesh_compression")) || void 0 === le || !le) return null;
      for (const fe of null !== (ae = ee.meshes) && void 0 !== ae ? ae : []) {
        var ae;
        for (const le of fe.primitives) {
          var Re, ne, Ye, re, oe, ie;
          const Me = null === (Re = le.extensions) || void 0 === Re ? void 0 : Re.KHR_draco_mesh_compression;
          if ("object" !== typeof Me || null === Me) continue;
          const ae = null === (ne = ee.bufferViews) || void 0 === ne ? void 0 : ne[Me.bufferView];
          if (null === Qe || void 0 === ae) return Ae;
          const fe = null !== (Ye = ae.byteOffset) && void 0 !== Ye ? Ye : 0,
            Ne = Ke(Qe.subarray(fe, fe + ae.byteLength));
          if (null === Ne && !je) continue;
          const Pe = null !== (re = ee.accessors) && void 0 !== re ? re : [],
            me = null === (oe = Pe[le.attributes.POSITION]) || void 0 === oe ? void 0 : oe.count,
            pe = void 0 === le.indices ? 0 : null === (ie = Pe[le.indices]) || void 0 === ie ? void 0 : ie.count;
          if (null === Ne || void 0 === me || void 0 === pe || 3 * Ne.faces !== pe || Ne.vertices > me) return Ae;
          if (je && Ne.minor < 2) return we
        }
      }
      return null
    }
    const Ae = "has a Draco stream whose counts don't match its accessors",
      we = "has a Draco stream too old to decode: export it again";

    function fe(ee) {
      var Qe;
      return null !== (Qe = ee.name) && void 0 !== Qe ? Qe : ee.fromFolderName || ee.id
    }

    function Ne(ee, Qe, je) {
      return `Texture pack "${ee}": model "${Qe}" was not loaded because it ${je}. The default model is used instead.`
    }

    function Pe(ee, Qe, je) {
      let {
        strictDraco: ae = !1
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const Re = {};
      for (const [ne, Ye] of Object.entries(Qe)) {
        let Qe;
        if (Ye.startsWith("data:")) try {
          const ee = new Uint8Array((0, Me.u)(Ye));
          if (Qe = (0, le.b)(ee), null === Qe) {
            const {
              json: je,
              bin: le
            } = (0, Me.D)(ee);
            Qe = ie(je, le, ae)
          }
        } catch {
          Qe = "is not a binary glTF 2.0 file"
        } else Qe = "loads data from outside the file";
        Qe && (Re[ne] = Qe, je && console.warn(Ne(ee, ne, Qe)))
      }
      return Re
    }

    function me(ee, Qe) {
      const je = Object.keys(Qe);
      if (0 === je.length) return null;
      if (1 === je.length) return Ne(ee, je[0], Qe[je[0]]);
      const le = je.map((ee => `"${ee}" ${Qe[ee]}`)).join("; ");
      return `Texture pack "${ee}": ${je.length} models were not loaded (${le}). The default models are used instead.`
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);