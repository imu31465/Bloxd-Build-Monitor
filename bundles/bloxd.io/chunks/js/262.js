export const id = 262;
export const ids = [262];
export const modules = {
  37330: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Te,
      f: () => Le,
      g: () => ze
    });
    var le = je(37339);
    const Me = {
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
      ae = {
        items: 1024,
        perFile: 1024,
        surfaces: 256,
        few: 64,
        bounds: 16,
        attributeMembers: 32
      },
      Re = 1048576,
      ne = "is not a binary glTF 2.0 file",
      Ye = "loads data from outside the file",
      re = new Set(["KHR_draco_mesh_compression", "KHR_materials_unlit", "KHR_texture_transform", "KHR_materials_specular", "KHR_materials_ior", "KHR_materials_anisotropy"]),
      oe = {
        POSITION: "VEC3",
        NORMAL: "VEC3",
        TEXCOORD_0: "VEC2",
        COLOR_0: "VEC4"
      },
      Ke = {
        type: "VEC2",
        componentTypes: [5126, 5121, 5123]
      },
      ie = {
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
      Ae = new Set(le.h.map((ee => {
        let [Qe] = ee;
        return Qe
      }))),
      we = {
        1: "line",
        2: "line loop",
        3: "line strip",
        5: "triangle strip",
        6: "triangle fan"
      },
      fe = 5126;

    function Ne(ee) {
      return ee.toLocaleString("en-US")
    }

    function Pe(ee, Qe, je) {
      return ee > Qe ? `has ${Ne(ee)} ${je} (the limit is ${Ne(Qe)})` : null
    }

    function me(ee, Qe) {
      return Number.isInteger(ee) && ee >= 0 && ee < (null !== Qe && void 0 !== Qe ? Qe : 0)
    }

    function pe(ee) {
      return Number.isInteger(ee) && ee >= 0
    }

    function ce(ee, Qe) {
      return void 0 !== ee && (!Array.isArray(ee) || ee.length > Qe)
    }

    function ve(ee, Qe) {
      return "object" === typeof ee && null !== ee && Object.keys(ee).length > Qe
    }

    function Se(ee) {
      var Qe;
      return `${ee.normalized?"normalized ":""}${null!==(Qe=le.e[ee.componentType])&&void 0!==Qe?Qe:ee.componentType} ${ee.type}`
    }

    function he(ee) {
      const Qe = Qe => {
        var je;
        return null !== (je = ee[Qe]) && void 0 !== je ? je : -1
      };
      return 255 === Qe(0) && 216 === Qe(1) ? "JPEG" : 82 === Qe(0) && 73 === Qe(1) && 87 === Qe(8) && 69 === Qe(9) ? "WebP" : 171 === Qe(0) && 75 === Qe(1) && 84 === Qe(2) && 88 === Qe(3) ? "KTX2" : "non-PNG"
    }

    function Ge(ee) {
      return ee.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((Qe, je) => ee[je] === Qe)) && 73 === ee[12] && 72 === ee[13] && 68 === ee[14] && 82 === ee[15]
    }

    function Fe(ee) {
      return /^[aeiou]/i.test(ee) ? `an ${ee}` : `a ${ee}`
    }

    function ge(ee) {
      const Qe = ee.byteStride;
      return void 0 === Qe || Number.isInteger(Qe) && Qe >= 4 && Qe <= 252 && Qe % 4 === 0
    }

    function te(ee, Qe, je) {
      var le, Me;
      const ae = null === (le = ee.bufferViews) || void 0 === le ? void 0 : le[je];
      if (!ae || !Qe || 0 !== ae.buffer) return null;
      const Re = null !== (Me = ae.byteOffset) && void 0 !== Me ? Me : 0;
      return !pe(Re) || !pe(ae.byteLength) || Re + ae.byteLength > Qe.byteLength ? null : Qe.subarray(Re, Re + ae.byteLength)
    }

    function Be(ee, Qe) {
      var je, Me, ae;
      const Re = le.s[Qe.type],
        ne = le.c[Qe.componentType];
      if (!Re || !ne || !Number.isInteger(Qe.count) || Qe.count < 0) return !1;
      if (void 0 === Qe.bufferView) return !0;
      const Ye = null === (je = ee.bufferViews) || void 0 === je ? void 0 : je[Qe.bufferView],
        re = null !== (Me = Qe.byteOffset) && void 0 !== Me ? Me : 0;
      if (!Ye || !pe(re) || re % ne !== 0) return !1;
      const oe = Re * ne,
        Ke = null !== (ae = Ye.byteStride) && void 0 !== ae ? ae : oe;
      if (Ke < oe) return !1;
      return (0 === Qe.count ? 0 : re + Ke * (Qe.count - 1) + oe) <= Ye.byteLength
    }

    function ze(ee) {
      return ee > Me.fileBytes ? `is ${(ee/Re).toFixed(1)} MiB (the limit is ${Me.fileBytes/Re} MiB)` : null
    }

    function Le(ee, Qe) {
      try {
        return function(ee, Qe) {
          var je, Re, Ke, Ne, pe, ze, Le, Te, Ue, qe, Je, We, Ce, ye, Ie, He, se;
          const be = Array.isArray(ee.extensionsUsed) && ee.extensionsUsed.includes("KHR_draco_mesh_compression");
          if (function(ee, Qe) {
              var je, le;
              const {
                items: Me,
                perFile: Re,
                surfaces: ne,
                few: Ye,
                bounds: re,
                attributeMembers: oe
              } = ae;
              if (ce(ee.extensionsRequired, Ye) || ce(ee.animations, 1 / 0) || ce(ee.skins, 1 / 0)) return !0;
              if (null !== (je = ee.animations) && void 0 !== je && je.length || null !== (le = ee.skins) && void 0 !== le && le.length) return !1;
              if ([
                  [ee.buffers, Ye],
                  [ee.scenes, Ye],
                  [ee.bufferViews, Me],
                  [ee.accessors, Me],
                  [ee.nodes, Me],
                  [ee.meshes, Me],
                  [ee.materials, ne],
                  [ee.textures, ne],
                  [ee.samplers, ne],
                  [ee.images, ne]
                ].some((ee => {
                  let [Qe, je] = ee;
                  return ce(Qe, je)
                }))) return !0;
              for (const ae of null !== (Ke = ee.accessors) && void 0 !== Ke ? Ke : []) {
                var Ke, ie, Ae;
                if (Number.isInteger(ae.count) && (!Number.isSafeInteger(ae.count) || Object.is(ae.count, -0)) || ce(null !== (ie = ae.min) && void 0 !== ie ? ie : void 0, re) || ce(null !== (Ae = ae.max) && void 0 !== Ae ? Ae : void 0, re)) return !0
              }
              for (const ae of null !== (we = ee.scenes) && void 0 !== we ? we : []) {
                var we;
                if (ce(ae.nodes, Me)) return !0
              }
              let fe = 0;
              for (const ae of null !== (Ne = ee.nodes) && void 0 !== Ne ? Ne : []) {
                var Ne, Pe, me;
                if (ce(ae.children, Re)) return !0;
                fe += null !== (Pe = null === (me = ae.children) || void 0 === me ? void 0 : me.length) && void 0 !== Pe ? Pe : 0
              }
              if (fe > Re) return !0;
              let pe = 0;
              for (const ae of null !== (Se = ee.meshes) && void 0 !== Se ? Se : []) {
                var Se;
                if (!Array.isArray(ae.primitives)) return !0;
                if (pe += ae.primitives.length, pe > Re) return !0;
                for (const ee of ae.primitives) {
                  var he;
                  const je = Qe ? null === (he = ee.extensions) || void 0 === he ? void 0 : he.KHR_draco_mesh_compression : void 0;
                  if (ve(ee.attributes, oe) || ve(null === je || void 0 === je ? void 0 : je.attributes, oe)) return !0
                }
              }
              return !1
            }(ee, be)) return ne;
          const de = null === (je = ee.asset) || void 0 === je ? void 0 : je.version;
          if ("string" !== typeof de || !/^2\.\d+/.test(de)) return `uses glTF version ${null!==de&&void 0!==de?de:"(none)"}`;
          const ke = null === (Re = ee.asset) || void 0 === Re ? void 0 : Re.minVersion;
          if (void 0 !== ke && "2.0" !== ke) return `uses glTF version ${ke}`;
          for (const le of null !== (Oe = ee.extensionsRequired) && void 0 !== Oe ? Oe : []) {
            var Oe;
            if (!re.has(le)) return `requires the glTF extension ${le}`
          }
          if (null !== (Ke = ee.animations) && void 0 !== Ke && Ke.length) return "has animations";
          if (null !== (Ne = ee.skins) && void 0 !== Ne && Ne.length) return "uses skins";
          const Xe = null !== (pe = ee.buffers) && void 0 !== pe ? pe : [];
          for (const [le, Me] of Xe.entries()) {
            if (void 0 !== Me.uri) return Ye;
            if (le > 0 || !Qe) return ne
          }
          for (const [le, Me] of(null !== (xe = ee.bufferViews) && void 0 !== xe ? xe : []).entries()) {
            var xe;
            if (!te(ee, Qe, le) || !ge(Me)) return ne
          }
          const Ee = null !== (ze = ee.accessors) && void 0 !== ze ? ze : [];
          for (const le of Ee) {
            if (void 0 !== le.sparse) return "uses sparse accessors";
            const Qe = Number.isInteger(le.count) ? Pe(le.count, Me.accessorElements, "elements in an accessor") : null;
            if (Qe) return Qe;
            if (!Be(ee, le)) return ne
          }
          const Ve = null !== (Le = ee.scenes) && void 0 !== Le ? Le : [];
          if (1 !== Ve.length) return `has ${Ve.length} scenes`;
          const ue = (0, le.z)(ee);
          if (void 0 !== ue && 0 !== ue) return ne;
          const Ze = null !== (Te = ee.nodes) && void 0 !== Te ? Te : [],
            De = null !== (Ue = ee.meshes) && void 0 !== Ue ? Ue : [],
            eQ = null !== (qe = ee.materials) && void 0 !== qe ? qe : [],
            QQ = null !== (Je = ee.textures) && void 0 !== Je ? Je : [],
            jQ = null !== (We = ee.images) && void 0 !== We ? We : [],
            lQ = null !== (Ce = null !== (ye = null !== (Ie = Pe(Ze.length, Me.nodes, "nodes")) && void 0 !== Ie ? Ie : Pe(De.length, Me.meshes, "meshes")) && void 0 !== ye ? ye : Pe(eQ.length, Me.materials, "materials")) && void 0 !== Ce ? Ce : Pe(jQ.length, Me.images, "images");
          if (lQ) return lQ;
          const MQ = new Set;
          for (const le of Ze)
            for (const ee of null !== (aQ = le.children) && void 0 !== aQ ? aQ : []) {
              var aQ;
              if (!me(ee, Ze.length) || MQ.has(ee)) return ne;
              MQ.add(ee)
            }
          const RQ = new Set,
            nQ = ee => {
              var Qe;
              return !RQ.has(ee) && (RQ.add(ee), (null !== (Qe = Ze[ee].children) && void 0 !== Qe ? Qe : []).every(nQ))
            };
          for (const le of null !== (YQ = Ve[0].nodes) && void 0 !== YQ ? YQ : []) {
            var YQ;
            if (!me(le, Ze.length) || MQ.has(le) || !nQ(le)) return ne
          }
          for (const le of Ze) {
            if (void 0 !== le.matrix) return "uses node matrices";
            if (void 0 !== le.skin) return "uses skins";
            if (void 0 !== le.weights) return "uses morph targets";
            if (void 0 !== le.mesh && !me(le.mesh, De.length)) return ne;
            const ee = [
              [le.translation, 3],
              [le.rotation, 4],
              [le.scale, 3]
            ];
            for (const [Qe, je] of ee)
              if (void 0 !== Qe && (!Array.isArray(Qe) || Qe.length !== je || !Qe.every((ee => Number.isFinite(ee))))) return ne
          }
          let rQ = -1,
            oQ = 0,
            KQ = 0,
            iQ = null;
          for (const Me of De) {
            if (void 0 !== Me.weights) return "uses morph targets";
            if (0 === Me.primitives.length) return ne;
            for (const je of Me.primitives) {
              var AQ, wQ;
              const Me = null !== (AQ = je.mode) && void 0 !== AQ ? AQ : 4;
              var fQ;
              if (4 !== Me && 0 !== Me) return `uses ${null!==(fQ=we[Me])&&void 0!==fQ?fQ:`mode ${Me}`} primitives`;
              if (void 0 !== je.targets) return "uses morph targets";
              if (void 0 !== je.material && !me(je.material, eQ.length)) return ne;
              const ae = be ? null === (wQ = je.extensions) || void 0 === wQ ? void 0 : wQ.KHR_draco_mesh_compression : void 0;
              if (ae) {
                if (4 !== Me) return "uses Draco-compressed points";
                if (!te(ee, Qe, ae.bufferView) || "object" !== typeof ae.attributes) return ne
              }
              const Re = je.attributes;
              if ("object" !== typeof Re || null === Re) return ne;
              if (void 0 === Re.POSITION) return "has a primitive with no positions";
              if (!me(Re.POSITION, Ee.length)) return ne;
              const Ye = Ee[Re.POSITION].count;
              for (const [ee, Qe] of Object.entries(Re)) {
                if (!me(Qe, Ee.length)) return ne;
                if (/^(JOINTS|WEIGHTS)_\d+$/.test(ee)) return "uses skins";
                const je = Ee[Qe],
                  le = oe[ee];
                if (le && (je.componentType !== fe || je.normalized || je.type !== le)) return `stores ${ee} as ${Se(je)}`;
                const Me = ie[ee];
                if (Me && (je.type !== Me.type || !Me.componentTypes.includes(je.componentType) || je.componentType === fe === !!je.normalized)) return `stores ${ee} as ${Se(je)}`;
                if (Ae.has(ee) && je.count !== Ye) return "has vertex attributes of different lengths"
              }
              if (ae) {
                if (void 0 === je.indices) return ne;
                for (const Qe in ae.attributes)
                  if (Ae.has(Qe) && void 0 === Re[Qe]) return ne;
                if (void 0 === ae.attributes.POSITION) return ne;
                const ee = me(je.indices, Ee.length) ? Ee[je.indices].count : -1;
                if (0 === ee) return ne;
                if (-1 === rQ) rQ = ae.bufferView, oQ = Ye, KQ = ee;
                else {
                  iQ ??= new Map([
                    [rQ, [oQ, KQ]]
                  ]);
                  const Qe = iQ.get(ae.bufferView);
                  if (Qe && (Qe[0] !== Ye || Qe[1] !== ee)) return ne;
                  iQ.set(ae.bufferView, null !== Qe && void 0 !== Qe ? Qe : [Ye, ee])
                }
              }
              let re = Ye;
              if (void 0 !== je.indices) {
                if (!me(je.indices, Ee.length)) return ne;
                const ee = Ee[je.indices];
                if ("SCALAR" !== ee.type) return ne;
                if (5121 === ee.componentType) return "uses 8-bit indices";
                var NQ;
                if (5123 !== ee.componentType && 5125 !== ee.componentType) return `stores indices as ${null!==(NQ=le.e[ee.componentType])&&void 0!==NQ?NQ:ee.componentType}`;
                if (!ae && void 0 === ee.bufferView) return ne;
                re = ee.count
              }
              if (4 === Me && re % 3 !== 0) return ne
            }
          }
          let PQ = 0,
            mQ = 0,
            pQ = 0;
          for (let le = 0; le < Ze.length; le++) {
            const ee = Ze[le].mesh;
            if (void 0 !== ee && RQ.has(le))
              for (const Qe of De[ee].primitives) pQ++, PQ += Ee[Qe.attributes.POSITION].count, void 0 !== Qe.indices && (mQ += Ee[Qe.indices].count)
          }
          const cQ = null !== (He = null !== (se = Pe(PQ, Me.vertices, "vertices")) && void 0 !== se ? se : Pe(mQ, Me.indices, "indices")) && void 0 !== He ? He : Pe(pQ, Me.primitives, "primitives");
          if (cQ) return cQ;
          for (const le of eQ) {
            var vQ, SQ;
            if (void 0 !== le.emissiveTexture) return "uses an emissive texture";
            const Qe = null !== (vQ = le.alphaMode) && void 0 !== vQ ? vQ : "OPAQUE";
            if ("OPAQUE" !== Qe && "MASK" !== Qe && "BLEND" !== Qe) return ne;
            const je = null === (SQ = le.pbrMetallicRoughness) || void 0 === SQ ? void 0 : SQ.baseColorTexture;
            if (je) {
              var hQ, GQ, FQ, gQ, tQ;
              const Qe = null !== (hQ = ee.extensionsUsed) && void 0 !== hQ && hQ.includes("KHR_texture_transform") ? null === (GQ = je.extensions) || void 0 === GQ ? void 0 : GQ.KHR_texture_transform : void 0;
              if (0 !== (null !== (FQ = je.texCoord) && void 0 !== FQ ? FQ : 0) || 0 !== (null !== (gQ = null === Qe || void 0 === Qe ? void 0 : Qe.texCoord) && void 0 !== gQ ? gQ : 0)) return "uses a second UV set";
              const le = QQ[je.index];
              if (!le || !me(le.source, jQ.length) || void 0 !== le.sampler && !me(le.sampler, null === (tQ = ee.samplers) || void 0 === tQ ? void 0 : tQ.length)) return ne
            }
          }
          for (const le of jQ) {
            if (void 0 !== le.uri) return Ye;
            if (void 0 === le.bufferView) return ne;
            const je = te(ee, Qe, le.bufferView);
            if (!je) return ne;
            if ("image/png" !== le.mimeType) {
              var BQ, zQ, LQ;
              return `has ${Fe(null!==(BQ=null!==(zQ={"image/jpeg":"JPEG","image/webp":"WebP","image/ktx2":"KTX2"}[null!==(LQ=le.mimeType)&&void 0!==LQ?LQ:""])&&void 0!==zQ?zQ:le.mimeType)&&void 0!==BQ?BQ:"untyped")} image`
            }
            if (!Ge(je)) return `has ${Fe(he(je))} image`;
            const ae = new DataView(je.buffer, je.byteOffset, je.byteLength),
              Re = ae.getUint32(16),
              re = ae.getUint32(20);
            if (Re > Me.imageSide || re > Me.imageSide) return `has a ${Re} \xd7 ${re} image (the limit is ${Me.imageSide})`
          }
          return null
        }(ee, Qe)
      } catch {
        return ne
      }
    }

    function Te(ee) {
      const Qe = ze(ee.byteLength);
      if (Qe) return Qe;
      try {
        const {
          json: Qe,
          bin: je
        } = (0, le.D)(ee);
        return Le(Qe, je)
      } catch (je) {
        if (je instanceof le.r) return je.reason;
        throw je
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);