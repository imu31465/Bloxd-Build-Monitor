export const id = 248;
export const ids = [248];
export const modules = {
  36324: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Je,
      e: () => we,
      i: () => oe
    });
    var Be = Pe(36331);
    const fe = {
        fileBytes: 4194304,
        vertices: 65535,
        indices: 196608,
        accessorElements: 196608,
        primitives: 64,
        nodes: 128,
        meshes: 64,
        materials: 8,
        images: 8,
        imageSide: 1024
      },
      Ee = {
        items: 1024,
        perFile: 1024,
        surfaces: 256,
        few: 64,
        bounds: 16,
        attributeMembers: 32
      },
      Ne = 1048576,
      Qe = "is not a binary glTF 2.0 file",
      Fe = "loads data from outside the file",
      ge = new Set(["KHR_draco_mesh_compression", "KHR_materials_unlit", "KHR_texture_transform", "KHR_materials_specular", "KHR_materials_ior", "KHR_materials_anisotropy"]),
      Ue = {
        POSITION: "VEC3",
        NORMAL: "VEC3",
        TEXCOORD_0: "VEC2",
        COLOR_0: "VEC4"
      },
      Ke = {
        type: "VEC2",
        componentTypes: [5126, 5121, 5123]
      },
      ke = {
        TANGENT: {
          type: "VEC4",
          componentTypes: [5126]
        },
        TEXCOORD_1: Ke,
        TEXCOORD_2: Ke,
        TEXCOORD_3: Ke,
        TEXCOORD_4: Ke,
        TEXCOORD_5: Ke
      },
      ie = new Set(Be.h.map((ee => {
        let [Me] = ee;
        return Me
      }))),
      de = {
        1: "line",
        2: "line loop",
        3: "line strip",
        5: "triangle strip",
        6: "triangle fan"
      },
      me = 5126;

    function Oe(ee) {
      return ee.toLocaleString("en-US")
    }

    function Re(ee, Me, Pe) {
      return ee > Me ? `has ${Oe(ee)} ${Pe} (the limit is ${Oe(Me)})` : null
    }

    function ue(ee, Me) {
      return Number.isInteger(ee) && ee >= 0 && ee < (null !== Me && void 0 !== Me ? Me : 0)
    }

    function Ze(ee) {
      return Number.isInteger(ee) && ee >= 0
    }

    function Se(ee, Me) {
      return void 0 !== ee && (!Array.isArray(ee) || ee.length > Me)
    }

    function re(ee, Me) {
      return "object" === typeof ee && null !== ee && Object.keys(ee).length > Me
    }

    function Ie(ee) {
      var Me;
      return `${ee.normalized?"normalized ":""}${null!==(Me=Be.e[ee.componentType])&&void 0!==Me?Me:ee.componentType} ${ee.type}`
    }

    function De(ee) {
      const Me = Me => {
        var Pe;
        return null !== (Pe = ee[Me]) && void 0 !== Pe ? Pe : -1
      };
      return 255 === Me(0) && 216 === Me(1) ? "JPEG" : 82 === Me(0) && 73 === Me(1) && 87 === Me(8) && 69 === Me(9) ? "WebP" : 171 === Me(0) && 75 === Me(1) && 84 === Me(2) && 88 === Me(3) ? "KTX2" : "non-PNG"
    }

    function be(ee) {
      return ee.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((Me, Pe) => ee[Pe] === Me)) && 73 === ee[12] && 72 === ee[13] && 68 === ee[14] && 82 === ee[15]
    }

    function ve(ee) {
      return /^[aeiou]/i.test(ee) ? `an ${ee}` : `a ${ee}`
    }

    function ne(ee) {
      const Me = ee.byteStride;
      return void 0 === Me || Number.isInteger(Me) && Me >= 4 && Me <= 252 && Me % 4 === 0
    }

    function Ae(ee, Me, Pe) {
      var Be, fe;
      const Ee = null === (Be = ee.bufferViews) || void 0 === Be ? void 0 : Be[Pe];
      if (!Ee || !Me || 0 !== Ee.buffer) return null;
      const Ne = null !== (fe = Ee.byteOffset) && void 0 !== fe ? fe : 0;
      return !Ze(Ne) || !Ze(Ee.byteLength) || Ne + Ee.byteLength > Me.byteLength ? null : Me.subarray(Ne, Ne + Ee.byteLength)
    }

    function ae(ee, Me) {
      var Pe, fe, Ee;
      const Ne = Be.o[Me.type],
        Qe = Be.b[Me.componentType];
      if (!Ne || !Qe || !Number.isInteger(Me.count) || Me.count < 0) return !1;
      if (void 0 === Me.bufferView) return !0;
      const Fe = null === (Pe = ee.bufferViews) || void 0 === Pe ? void 0 : Pe[Me.bufferView],
        ge = null !== (fe = Me.byteOffset) && void 0 !== fe ? fe : 0;
      if (!Fe || !Ze(ge) || ge % Qe !== 0) return !1;
      const Ue = Ne * Qe,
        Ke = null !== (Ee = Fe.byteStride) && void 0 !== Ee ? Ee : Ue;
      if (Ke < Ue) return !1;
      return (0 === Me.count ? 0 : ge + Ke * (Me.count - 1) + Ue) <= Fe.byteLength
    }

    function oe(ee) {
      return ee > fe.fileBytes ? `is ${(ee/Ne).toFixed(1)} MiB (the limit is ${fe.fileBytes/Ne} MiB)` : null
    }

    function we(ee, Me) {
      try {
        return function(ee, Me) {
          var Pe, Ne, Ke, Oe, Ze, oe, we, Je, Xe, le, Ge, Ve, ye, Le, Ce, We, Ye;
          const Te = Array.isArray(ee.extensionsUsed) && ee.extensionsUsed.includes("KHR_draco_mesh_compression");
          if (function(ee, Me) {
              var Pe, Be;
              const {
                items: fe,
                perFile: Ne,
                surfaces: Qe,
                few: Fe,
                bounds: ge,
                attributeMembers: Ue
              } = Ee;
              if (Se(ee.extensionsRequired, Fe) || Se(ee.animations, 1 / 0) || Se(ee.skins, 1 / 0)) return !0;
              if (null !== (Pe = ee.animations) && void 0 !== Pe && Pe.length || null !== (Be = ee.skins) && void 0 !== Be && Be.length) return !1;
              if ([
                  [ee.buffers, Fe],
                  [ee.scenes, Fe],
                  [ee.bufferViews, fe],
                  [ee.accessors, fe],
                  [ee.nodes, fe],
                  [ee.meshes, fe],
                  [ee.materials, Qe],
                  [ee.textures, Qe],
                  [ee.samplers, Qe],
                  [ee.images, Qe]
                ].some((ee => {
                  let [Me, Pe] = ee;
                  return Se(Me, Pe)
                }))) return !0;
              for (const Ee of null !== (Ke = ee.accessors) && void 0 !== Ke ? Ke : []) {
                var Ke, ke, ie;
                if (Number.isInteger(Ee.count) && (!Number.isSafeInteger(Ee.count) || Object.is(Ee.count, -0)) || Se(null !== (ke = Ee.min) && void 0 !== ke ? ke : void 0, ge) || Se(null !== (ie = Ee.max) && void 0 !== ie ? ie : void 0, ge)) return !0
              }
              for (const Ee of null !== (de = ee.scenes) && void 0 !== de ? de : []) {
                var de;
                if (Se(Ee.nodes, fe)) return !0
              }
              let me = 0;
              for (const Ee of null !== (Oe = ee.nodes) && void 0 !== Oe ? Oe : []) {
                var Oe, Re, ue;
                if (Se(Ee.children, Ne)) return !0;
                me += null !== (Re = null === (ue = Ee.children) || void 0 === ue ? void 0 : ue.length) && void 0 !== Re ? Re : 0
              }
              if (me > Ne) return !0;
              let Ze = 0;
              for (const Ee of null !== (Ie = ee.meshes) && void 0 !== Ie ? Ie : []) {
                var Ie;
                if (!Array.isArray(Ee.primitives)) return !0;
                if (Ze += Ee.primitives.length, Ze > Ne) return !0;
                for (const ee of Ee.primitives) {
                  var De;
                  const Pe = Me ? null === (De = ee.extensions) || void 0 === De ? void 0 : De.KHR_draco_mesh_compression : void 0;
                  if (re(ee.attributes, Ue) || re(null === Pe || void 0 === Pe ? void 0 : Pe.attributes, Ue)) return !0
                }
              }
              return !1
            }(ee, Te)) return Qe;
          const xe = null === (Pe = ee.asset) || void 0 === Pe ? void 0 : Pe.version;
          if ("string" !== typeof xe || !/^2\.\d+/.test(xe)) return `uses glTF version ${null!==xe&&void 0!==xe?xe:"(none)"}`;
          const He = null === (Ne = ee.asset) || void 0 === Ne ? void 0 : Ne.minVersion;
          if (void 0 !== He && "2.0" !== He) return `uses glTF version ${He}`;
          for (const Be of null !== (qe = ee.extensionsRequired) && void 0 !== qe ? qe : []) {
            var qe;
            if (!ge.has(Be)) return `requires the glTF extension ${Be}`
          }
          if (null !== (Ke = ee.animations) && void 0 !== Ke && Ke.length) return "has animations";
          if (null !== (Oe = ee.skins) && void 0 !== Oe && Oe.length) return "uses skins";
          const ze = null !== (Ze = ee.buffers) && void 0 !== Ze ? Ze : [];
          for (const [Be, fe] of ze.entries()) {
            if (void 0 !== fe.uri) return Fe;
            if (Be > 0 || !Me) return Qe
          }
          for (const [Be, fe] of(null !== (pe = ee.bufferViews) && void 0 !== pe ? pe : []).entries()) {
            var pe;
            if (!Ae(ee, Me, Be) || !ne(fe)) return Qe
          }
          const ce = null !== (oe = ee.accessors) && void 0 !== oe ? oe : [];
          for (const Be of ce) {
            if (void 0 !== Be.sparse) return "uses sparse accessors";
            const Me = Number.isInteger(Be.count) ? Re(Be.count, fe.accessorElements, "elements in an accessor") : null;
            if (Me) return Me;
            if (!ae(ee, Be)) return Qe
          }
          const je = null !== (we = ee.scenes) && void 0 !== we ? we : [];
          if (1 !== je.length) return `has ${je.length} scenes`;
          const se = (0, Be.w)(ee);
          if (void 0 !== se && 0 !== se) return Qe;
          const he = null !== (Je = ee.nodes) && void 0 !== Je ? Je : [],
            te = null !== (Xe = ee.meshes) && void 0 !== Xe ? Xe : [],
            eM = null !== (le = ee.materials) && void 0 !== le ? le : [],
            MM = null !== (Ge = ee.textures) && void 0 !== Ge ? Ge : [],
            PM = null !== (Ve = ee.images) && void 0 !== Ve ? Ve : [],
            BM = null !== (ye = null !== (Le = null !== (Ce = Re(he.length, fe.nodes, "nodes")) && void 0 !== Ce ? Ce : Re(te.length, fe.meshes, "meshes")) && void 0 !== Le ? Le : Re(eM.length, fe.materials, "materials")) && void 0 !== ye ? ye : Re(PM.length, fe.images, "images");
          if (BM) return BM;
          const fM = new Set;
          for (const Be of he)
            for (const ee of null !== (EM = Be.children) && void 0 !== EM ? EM : []) {
              var EM;
              if (!ue(ee, he.length) || fM.has(ee)) return Qe;
              fM.add(ee)
            }
          const NM = new Set,
            QM = ee => {
              var Me;
              return !NM.has(ee) && (NM.add(ee), (null !== (Me = he[ee].children) && void 0 !== Me ? Me : []).every(QM))
            };
          for (const Be of null !== (FM = je[0].nodes) && void 0 !== FM ? FM : []) {
            var FM;
            if (!ue(Be, he.length) || fM.has(Be) || !QM(Be)) return Qe
          }
          for (const Be of he) {
            if (void 0 !== Be.matrix) return "uses node matrices";
            if (void 0 !== Be.skin) return "uses skins";
            if (void 0 !== Be.weights) return "uses morph targets";
            if (void 0 !== Be.mesh && !ue(Be.mesh, te.length)) return Qe;
            const ee = [
              [Be.translation, 3],
              [Be.rotation, 4],
              [Be.scale, 3]
            ];
            for (const [Me, Pe] of ee)
              if (void 0 !== Me && (!Array.isArray(Me) || Me.length !== Pe || !Me.every((ee => Number.isFinite(ee))))) return Qe
          }
          let gM = -1,
            UM = 0,
            KM = 0,
            kM = null;
          for (const fe of te) {
            if (void 0 !== fe.weights) return "uses morph targets";
            if (0 === fe.primitives.length) return Qe;
            for (const Pe of fe.primitives) {
              var iM, dM;
              const fe = null !== (iM = Pe.mode) && void 0 !== iM ? iM : 4;
              var mM;
              if (4 !== fe && 0 !== fe) return `uses ${null!==(mM=de[fe])&&void 0!==mM?mM:`mode ${fe}`} primitives`;
              if (void 0 !== Pe.targets) return "uses morph targets";
              if (void 0 !== Pe.material && !ue(Pe.material, eM.length)) return Qe;
              const Ee = Te ? null === (dM = Pe.extensions) || void 0 === dM ? void 0 : dM.KHR_draco_mesh_compression : void 0;
              if (Ee) {
                if (4 !== fe) return "uses Draco-compressed points";
                if (!Ae(ee, Me, Ee.bufferView) || "object" !== typeof Ee.attributes) return Qe
              }
              const Ne = Pe.attributes;
              if ("object" !== typeof Ne || null === Ne) return Qe;
              if (void 0 === Ne.POSITION) return "has a primitive with no positions";
              if (!ue(Ne.POSITION, ce.length)) return Qe;
              const Fe = ce[Ne.POSITION].count;
              for (const [ee, Me] of Object.entries(Ne)) {
                if (!ue(Me, ce.length)) return Qe;
                if (/^(JOINTS|WEIGHTS)_\d+$/.test(ee)) return "uses skins";
                const Pe = ce[Me],
                  Be = Ue[ee];
                if (Be && (Pe.componentType !== me || Pe.normalized || Pe.type !== Be)) return `stores ${ee} as ${Ie(Pe)}`;
                const fe = ke[ee];
                if (fe && (Pe.type !== fe.type || !fe.componentTypes.includes(Pe.componentType) || Pe.componentType === me === !!Pe.normalized)) return `stores ${ee} as ${Ie(Pe)}`;
                if (ie.has(ee) && Pe.count !== Fe) return "has vertex attributes of different lengths"
              }
              if (Ee) {
                if (void 0 === Pe.indices) return Qe;
                for (const Me in Ee.attributes)
                  if (ie.has(Me) && void 0 === Ne[Me]) return Qe;
                if (void 0 === Ee.attributes.POSITION) return Qe;
                const ee = ue(Pe.indices, ce.length) ? ce[Pe.indices].count : -1;
                if (0 === ee) return Qe;
                if (-1 === gM) gM = Ee.bufferView, UM = Fe, KM = ee;
                else {
                  kM ??= new Map([
                    [gM, [UM, KM]]
                  ]);
                  const Me = kM.get(Ee.bufferView);
                  if (Me && (Me[0] !== Fe || Me[1] !== ee)) return Qe;
                  kM.set(Ee.bufferView, null !== Me && void 0 !== Me ? Me : [Fe, ee])
                }
              }
              let ge = Fe;
              if (void 0 !== Pe.indices) {
                if (!ue(Pe.indices, ce.length)) return Qe;
                const ee = ce[Pe.indices];
                if ("SCALAR" !== ee.type) return Qe;
                if (5121 === ee.componentType) return "uses 8-bit indices";
                var OM;
                if (5123 !== ee.componentType && 5125 !== ee.componentType) return `stores indices as ${null!==(OM=Be.e[ee.componentType])&&void 0!==OM?OM:ee.componentType}`;
                if (!Ee && void 0 === ee.bufferView) return Qe;
                ge = ee.count
              }
              if (4 === fe && ge % 3 !== 0) return Qe
            }
          }
          let RM = 0,
            uM = 0,
            ZM = 0;
          for (let Be = 0; Be < he.length; Be++) {
            const ee = he[Be].mesh;
            if (void 0 !== ee && NM.has(Be))
              for (const Me of te[ee].primitives) ZM++, RM += ce[Me.attributes.POSITION].count, void 0 !== Me.indices && (uM += ce[Me.indices].count)
          }
          const SM = null !== (We = null !== (Ye = Re(RM, fe.vertices, "vertices")) && void 0 !== Ye ? Ye : Re(uM, fe.indices, "indices")) && void 0 !== We ? We : Re(ZM, fe.primitives, "primitives");
          if (SM) return SM;
          for (const Be of eM) {
            var rM, IM;
            if (void 0 !== Be.emissiveTexture) return "uses an emissive texture";
            const Me = null !== (rM = Be.alphaMode) && void 0 !== rM ? rM : "OPAQUE";
            if ("OPAQUE" !== Me && "MASK" !== Me && "BLEND" !== Me) return Qe;
            const Pe = null === (IM = Be.pbrMetallicRoughness) || void 0 === IM ? void 0 : IM.baseColorTexture;
            if (Pe) {
              var DM, bM, vM, nM, AM;
              const Me = null !== (DM = ee.extensionsUsed) && void 0 !== DM && DM.includes("KHR_texture_transform") ? null === (bM = Pe.extensions) || void 0 === bM ? void 0 : bM.KHR_texture_transform : void 0;
              if (0 !== (null !== (vM = Pe.texCoord) && void 0 !== vM ? vM : 0) || 0 !== (null !== (nM = null === Me || void 0 === Me ? void 0 : Me.texCoord) && void 0 !== nM ? nM : 0)) return "uses a second UV set";
              const Be = MM[Pe.index];
              if (!Be || !ue(Be.source, PM.length) || void 0 !== Be.sampler && !ue(Be.sampler, null === (AM = ee.samplers) || void 0 === AM ? void 0 : AM.length)) return Qe
            }
          }
          for (const Be of PM) {
            if (void 0 !== Be.uri) return Fe;
            if (void 0 === Be.bufferView) return Qe;
            const Pe = Ae(ee, Me, Be.bufferView);
            if (!Pe) return Qe;
            if ("image/png" !== Be.mimeType) {
              var aM, oM, wM;
              return `has ${ve(null!==(aM=null!==(oM={"image/jpeg":"JPEG","image/webp":"WebP","image/ktx2":"KTX2"}[null!==(wM=Be.mimeType)&&void 0!==wM?wM:""])&&void 0!==oM?oM:Be.mimeType)&&void 0!==aM?aM:"untyped")} image`
            }
            if (!be(Pe)) return `has ${ve(De(Pe))} image`;
            const Ee = new DataView(Pe.buffer, Pe.byteOffset, Pe.byteLength),
              Ne = Ee.getUint32(16),
              ge = Ee.getUint32(20);
            if (Ne > fe.imageSide || ge > fe.imageSide) return `has a ${Ne} \xd7 ${ge} image (the limit is ${fe.imageSide})`
          }
          return null
        }(ee, Me)
      } catch {
        return Qe
      }
    }

    function Je(ee) {
      const Me = oe(ee.byteLength);
      if (Me) return Me;
      try {
        const {
          json: Me,
          bin: Pe
        } = (0, Be.z)(ee);
        return we(Me, Pe)
      } catch (Pe) {
        if (Pe instanceof Be.k) return Pe.reason;
        throw Pe
      }
    }
  },
  36331: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => de,
      e: () => ie,
      h: () => Oe,
      j: () => Ne,
      k: () => Ee,
      o: () => me,
      q: () => Ke,
      s: () => ke,
      w: () => Qe,
      z: () => Ue
    });
    const Be = 1179937895,
      fe = 1313821514;
    class Ee extends Error {
      constructor(ee) {
        super(`GLB refused: it ${ee}`), this.reason = ee, this.name = "GlbRefused"
      }
    }
    class Ne extends Error {
      constructor(ee) {
        super(ee), this.name = "GlbError"
      }
    }

    function Qe(ee) {
      return Reflect.get(ee, "scene")
    }
    const Fe = 5130562,
      ge = "is not a binary glTF 2.0 file";

    function Ue(ee) {
      var Me;
      const Pe = ee instanceof Uint8Array ? ee : new Uint8Array(ee),
        Ne = function(ee) {
          const Me = new DataView(ee.buffer, ee.byteOffset, ee.byteLength);
          if (ee.byteLength < 20 || Me.getUint32(0, !0) !== Be || 2 !== Me.getUint32(4, !0)) return null;
          const Pe = Math.min(Me.getUint32(8, !0), ee.byteLength),
            Ee = Me.getUint32(12, !0);
          if (Me.getUint32(16, !0) !== fe || 20 + Ee > Pe) return null;
          let Ne;
          try {
            Ne = JSON.parse((new TextDecoder).decode(ee.subarray(20, 20 + Ee)))
          } catch {
            return null
          }
          return "object" === typeof Ne && null !== Ne ? {
            json: Ne,
            jsonEnd: 20 + Ee,
            length: Pe
          } : null
        }(Pe);
      if (null === Ne) throw new Ee(ge);
      const Qe = Ne.json,
        {
          jsonEnd: Ue,
          length: Ke
        } = Ne,
        ke = new DataView(Pe.buffer, Pe.byteOffset, Pe.byteLength);
      let ie = -1,
        de = 0;
      for (let Be = Ue; Be < Ke;) {
        if (Be + 8 > Ke) throw new Ee(ge);
        const ee = ke.getUint32(Be, !0),
          Me = ke.getUint32(Be + 4, !0);
        if (Be + 8 + ee > Ke || Me === fe || Me === Fe && -1 !== ie) throw new Ee(ge);
        Me === Fe && (ie = Be + 8, de = ee), Be += 8 + ee
      }
      let me = null;
      const Oe = null === (Me = Qe.buffers) || void 0 === Me ? void 0 : Me[0];
      if (-1 !== ie && Oe && void 0 === Oe.uri) {
        if (!(Oe.byteLength >= 0) || Oe.byteLength > de) throw new Ee(ge);
        me = new Uint8Array(Pe.buffer, Pe.byteOffset + ie, Oe.byteLength)
      }
      return {
        json: Qe,
        bin: me,
        fileBytes: Pe.byteLength
      }
    }

    function Ke(ee) {
      const Me = ee.slice(ee.indexOf(",") + 1),
        Pe = Uint8Array.fromBase64;
      if (Pe) return Pe(Me).buffer;
      const Be = atob(Me),
        fe = new Uint8Array(Be.length);
      for (let Ee = 0; Ee < Be.length; Ee++) fe[Ee] = Be.charCodeAt(Ee);
      return fe.buffer
    }
    async function ke(ee) {
      if (ee.startsWith("data:")) return Ke(ee);
      const Me = await fetch(ee);
      if (!Me.ok) throw new Ne(`fetching ${ee} failed: ${Me.status} ${Me.statusText}`);
      return await Me.arrayBuffer()
    }
    const ie = {
        5120: "i8",
        5121: "u8",
        5122: "i16",
        5123: "u16",
        5125: "u32",
        5126: "f32"
      },
      de = {
        5120: 1,
        5121: 1,
        5122: 2,
        5123: 2,
        5125: 4,
        5126: 4
      },
      me = {
        SCALAR: 1,
        VEC2: 2,
        VEC3: 3,
        VEC4: 4,
        MAT2: 4,
        MAT3: 9,
        MAT4: 16
      },
      Oe = [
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
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);