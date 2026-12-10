export const id = 267;
export const ids = [267];
export const modules = {
  37632: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => yN,
      d: () => oN,
      h: () => cN
    });
    var tN = eN(37635);
    const ON = {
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
      VN = {
        items: 1024,
        perFile: 1024,
        surfaces: 256,
        few: 64,
        bounds: 16,
        attributeMembers: 32
      },
      uN = 1048576,
      KN = "is not a binary glTF 2.0 file",
      HN = "loads data from outside the file",
      FN = new Set(["KHR_draco_mesh_compression", "KHR_materials_unlit", "KHR_texture_transform", "KHR_materials_specular", "KHR_materials_ior", "KHR_materials_anisotropy"]),
      fN = {
        POSITION: "VEC3",
        NORMAL: "VEC3",
        TEXCOORD_0: "VEC2",
        COLOR_0: "VEC4"
      },
      rN = {
        type: "VEC2",
        componentTypes: [5126, 5121, 5123]
      },
      dN = {
        TANGENT: {
          type: "VEC4",
          componentTypes: [5126]
        },
        TEXCOORD_1: rN,
        TEXCOORD_2: rN,
        TEXCOORD_3: rN,
        TEXCOORD_4: rN,
        TEXCOORD_5: rN
      },
      LN = new Set(tN.j.map((NN => {
        let [nN] = NN;
        return nN
      }))),
      BN = {
        1: "line",
        2: "line loop",
        3: "line strip",
        5: "triangle strip",
        6: "triangle fan"
      },
      jN = 5126;

    function TN(NN) {
      return NN.toLocaleString("en-US")
    }

    function hN(NN, nN, eN) {
      return NN > nN ? `has ${TN(NN)} ${eN} (the limit is ${TN(nN)})` : null
    }

    function RN(NN, nN) {
      return Number.isInteger(NN) && NN >= 0 && NN < (null !== nN && void 0 !== nN ? nN : 0)
    }

    function XN(NN) {
      return Number.isInteger(NN) && NN >= 0
    }

    function YN(NN, nN) {
      return void 0 !== NN && (!Array.isArray(NN) || NN.length > nN)
    }

    function gN(NN, nN) {
      return "object" === typeof NN && null !== NN && Object.keys(NN).length > nN
    }

    function JN(NN) {
      var nN;
      return `${NN.normalized?"normalized ":""}${null!==(nN=tN.i[NN.componentType])&&void 0!==nN?nN:NN.componentType} ${NN.type}`
    }

    function iN(NN) {
      const nN = nN => {
        var eN;
        return null !== (eN = NN[nN]) && void 0 !== eN ? eN : -1
      };
      return 255 === nN(0) && 216 === nN(1) ? "JPEG" : 82 === nN(0) && 73 === nN(1) && 87 === nN(8) && 69 === nN(9) ? "WebP" : 171 === nN(0) && 75 === nN(1) && 84 === nN(2) && 88 === nN(3) ? "KTX2" : "non-PNG"
    }

    function wN(NN) {
      return NN.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((nN, eN) => NN[eN] === nN)) && 73 === NN[12] && 72 === NN[13] && 68 === NN[14] && 82 === NN[15]
    }

    function ZN(NN) {
      return /^[aeiou]/i.test(NN) ? `an ${NN}` : `a ${NN}`
    }

    function bN(NN) {
      const nN = NN.byteStride;
      return void 0 === nN || Number.isInteger(nN) && nN >= 4 && nN <= 252 && nN % 4 === 0
    }

    function GN(NN, nN, eN) {
      var tN, ON;
      const VN = null === (tN = NN.bufferViews) || void 0 === tN ? void 0 : tN[eN];
      if (!VN || !nN || 0 !== VN.buffer) return null;
      const uN = null !== (ON = VN.byteOffset) && void 0 !== ON ? ON : 0;
      return !XN(uN) || !XN(VN.byteLength) || uN + VN.byteLength > nN.byteLength ? null : nN.subarray(uN, uN + VN.byteLength)
    }

    function sN(NN, nN) {
      var eN, ON, VN;
      const uN = tN.v[nN.type],
        KN = tN.e[nN.componentType];
      if (!uN || !KN || !Number.isInteger(nN.count) || nN.count < 0) return !1;
      if (void 0 === nN.bufferView) return !0;
      const HN = null === (eN = NN.bufferViews) || void 0 === eN ? void 0 : eN[nN.bufferView],
        FN = null !== (ON = nN.byteOffset) && void 0 !== ON ? ON : 0;
      if (!HN || !XN(FN) || FN % KN !== 0) return !1;
      const fN = uN * KN,
        rN = null !== (VN = HN.byteStride) && void 0 !== VN ? VN : fN;
      if (rN < fN) return !1;
      return (0 === nN.count ? 0 : FN + rN * (nN.count - 1) + fN) <= HN.byteLength
    }

    function cN(NN) {
      return NN > ON.fileBytes ? `is ${(NN/uN).toFixed(1)} MiB (the limit is ${ON.fileBytes/uN} MiB)` : null
    }

    function oN(NN, nN) {
      try {
        return function(NN, nN) {
          var eN, uN, rN, TN, XN, cN, oN, yN, CN, MN, DN, pN, vN, IN, SN, kN, UN;
          const QN = Array.isArray(NN.extensionsUsed) && NN.extensionsUsed.includes("KHR_draco_mesh_compression");
          if (function(NN, nN) {
              var eN, tN;
              const {
                items: ON,
                perFile: uN,
                surfaces: KN,
                few: HN,
                bounds: FN,
                attributeMembers: fN
              } = VN;
              if (YN(NN.extensionsRequired, HN) || YN(NN.animations, 1 / 0) || YN(NN.skins, 1 / 0)) return !0;
              if (null !== (eN = NN.animations) && void 0 !== eN && eN.length || null !== (tN = NN.skins) && void 0 !== tN && tN.length) return !1;
              if ([
                  [NN.buffers, HN],
                  [NN.scenes, HN],
                  [NN.bufferViews, ON],
                  [NN.accessors, ON],
                  [NN.nodes, ON],
                  [NN.meshes, ON],
                  [NN.materials, KN],
                  [NN.textures, KN],
                  [NN.samplers, KN],
                  [NN.images, KN]
                ].some((NN => {
                  let [nN, eN] = NN;
                  return YN(nN, eN)
                }))) return !0;
              for (const VN of null !== (rN = NN.accessors) && void 0 !== rN ? rN : []) {
                var rN, dN, LN;
                if (Number.isInteger(VN.count) && (!Number.isSafeInteger(VN.count) || Object.is(VN.count, -0)) || YN(null !== (dN = VN.min) && void 0 !== dN ? dN : void 0, FN) || YN(null !== (LN = VN.max) && void 0 !== LN ? LN : void 0, FN)) return !0
              }
              for (const VN of null !== (BN = NN.scenes) && void 0 !== BN ? BN : []) {
                var BN;
                if (YN(VN.nodes, ON)) return !0
              }
              let jN = 0;
              for (const VN of null !== (TN = NN.nodes) && void 0 !== TN ? TN : []) {
                var TN, hN, RN;
                if (YN(VN.children, uN)) return !0;
                jN += null !== (hN = null === (RN = VN.children) || void 0 === RN ? void 0 : RN.length) && void 0 !== hN ? hN : 0
              }
              if (jN > uN) return !0;
              let XN = 0;
              for (const VN of null !== (JN = NN.meshes) && void 0 !== JN ? JN : []) {
                var JN;
                if (!Array.isArray(VN.primitives)) return !0;
                if (XN += VN.primitives.length, XN > uN) return !0;
                for (const NN of VN.primitives) {
                  var iN;
                  const eN = nN ? null === (iN = NN.extensions) || void 0 === iN ? void 0 : iN.KHR_draco_mesh_compression : void 0;
                  if (gN(NN.attributes, fN) || gN(null === eN || void 0 === eN ? void 0 : eN.attributes, fN)) return !0
                }
              }
              return !1
            }(NN, QN)) return KN;
          const lN = null === (eN = NN.asset) || void 0 === eN ? void 0 : eN.version;
          if ("string" !== typeof lN || !/^2\.\d+/.test(lN)) return `uses glTF version ${null!==lN&&void 0!==lN?lN:"(none)"}`;
          const xN = null === (uN = NN.asset) || void 0 === uN ? void 0 : uN.minVersion;
          if (void 0 !== xN && "2.0" !== xN) return `uses glTF version ${xN}`;
          for (const tN of null !== (aN = NN.extensionsRequired) && void 0 !== aN ? aN : []) {
            var aN;
            if (!FN.has(tN)) return `requires the glTF extension ${tN}`
          }
          if (null !== (rN = NN.animations) && void 0 !== rN && rN.length) return "has animations";
          if (null !== (TN = NN.skins) && void 0 !== TN && TN.length) return "uses skins";
          const PN = null !== (XN = NN.buffers) && void 0 !== XN ? XN : [];
          for (const [tN, ON] of PN.entries()) {
            if (void 0 !== ON.uri) return HN;
            if (tN > 0 || !nN) return KN
          }
          for (const [tN, ON] of(null !== (EN = NN.bufferViews) && void 0 !== EN ? EN : []).entries()) {
            var EN;
            if (!GN(NN, nN, tN) || !bN(ON)) return KN
          }
          const mN = null !== (cN = NN.accessors) && void 0 !== cN ? cN : [];
          for (const tN of mN) {
            if (void 0 !== tN.sparse) return "uses sparse accessors";
            const nN = Number.isInteger(tN.count) ? hN(tN.count, ON.accessorElements, "elements in an accessor") : null;
            if (nN) return nN;
            if (!sN(NN, tN)) return KN
          }
          const WN = null !== (oN = NN.scenes) && void 0 !== oN ? oN : [];
          if (1 !== WN.length) return `has ${WN.length} scenes`;
          const zN = (0, tN.C)(NN);
          if (void 0 !== zN && 0 !== zN) return KN;
          const qN = null !== (yN = NN.nodes) && void 0 !== yN ? yN : [],
            AN = null !== (CN = NN.meshes) && void 0 !== CN ? CN : [],
            Nn = null !== (MN = NN.materials) && void 0 !== MN ? MN : [],
            nn = null !== (DN = NN.textures) && void 0 !== DN ? DN : [],
            en = null !== (pN = NN.images) && void 0 !== pN ? pN : [],
            tn = null !== (vN = null !== (IN = null !== (SN = hN(qN.length, ON.nodes, "nodes")) && void 0 !== SN ? SN : hN(AN.length, ON.meshes, "meshes")) && void 0 !== IN ? IN : hN(Nn.length, ON.materials, "materials")) && void 0 !== vN ? vN : hN(en.length, ON.images, "images");
          if (tn) return tn;
          const On = new Set;
          for (const tN of qN)
            for (const NN of null !== (Vn = tN.children) && void 0 !== Vn ? Vn : []) {
              var Vn;
              if (!RN(NN, qN.length) || On.has(NN)) return KN;
              On.add(NN)
            }
          const un = new Set,
            Kn = NN => {
              var nN;
              return !un.has(NN) && (un.add(NN), (null !== (nN = qN[NN].children) && void 0 !== nN ? nN : []).every(Kn))
            };
          for (const tN of null !== (Hn = WN[0].nodes) && void 0 !== Hn ? Hn : []) {
            var Hn;
            if (!RN(tN, qN.length) || On.has(tN) || !Kn(tN)) return KN
          }
          for (const tN of qN) {
            if (void 0 !== tN.matrix) return "uses node matrices";
            if (void 0 !== tN.skin) return "uses skins";
            if (void 0 !== tN.weights) return "uses morph targets";
            if (void 0 !== tN.mesh && !RN(tN.mesh, AN.length)) return KN;
            const NN = [
              [tN.translation, 3],
              [tN.rotation, 4],
              [tN.scale, 3]
            ];
            for (const [nN, eN] of NN)
              if (void 0 !== nN && (!Array.isArray(nN) || nN.length !== eN || !nN.every((NN => Number.isFinite(NN))))) return KN
          }
          let Fn = -1,
            fn = 0,
            rn = 0,
            dn = null;
          for (const ON of AN) {
            if (void 0 !== ON.weights) return "uses morph targets";
            if (0 === ON.primitives.length) return KN;
            for (const eN of ON.primitives) {
              var Ln, Bn;
              const ON = null !== (Ln = eN.mode) && void 0 !== Ln ? Ln : 4;
              var jn;
              if (4 !== ON && 0 !== ON) return `uses ${null!==(jn=BN[ON])&&void 0!==jn?jn:`mode ${ON}`} primitives`;
              if (void 0 !== eN.targets) return "uses morph targets";
              if (void 0 !== eN.material && !RN(eN.material, Nn.length)) return KN;
              const VN = QN ? null === (Bn = eN.extensions) || void 0 === Bn ? void 0 : Bn.KHR_draco_mesh_compression : void 0;
              if (VN) {
                if (4 !== ON) return "uses Draco-compressed points";
                if (!GN(NN, nN, VN.bufferView) || "object" !== typeof VN.attributes) return KN
              }
              const uN = eN.attributes;
              if ("object" !== typeof uN || null === uN) return KN;
              if (void 0 === uN.POSITION) return "has a primitive with no positions";
              if (!RN(uN.POSITION, mN.length)) return KN;
              const HN = mN[uN.POSITION].count;
              for (const [NN, nN] of Object.entries(uN)) {
                if (!RN(nN, mN.length)) return KN;
                if (/^(JOINTS|WEIGHTS)_\d+$/.test(NN)) return "uses skins";
                const eN = mN[nN],
                  tN = fN[NN];
                if (tN && (eN.componentType !== jN || eN.normalized || eN.type !== tN)) return `stores ${NN} as ${JN(eN)}`;
                const ON = dN[NN];
                if (ON && (eN.type !== ON.type || !ON.componentTypes.includes(eN.componentType) || eN.componentType === jN === !!eN.normalized)) return `stores ${NN} as ${JN(eN)}`;
                if (LN.has(NN) && eN.count !== HN) return "has vertex attributes of different lengths"
              }
              if (VN) {
                if (void 0 === eN.indices) return KN;
                for (const nN in VN.attributes)
                  if (LN.has(nN) && void 0 === uN[nN]) return KN;
                if (void 0 === VN.attributes.POSITION) return KN;
                const NN = RN(eN.indices, mN.length) ? mN[eN.indices].count : -1;
                if (0 === NN) return KN;
                if (-1 === Fn) Fn = VN.bufferView, fn = HN, rn = NN;
                else {
                  dn ??= new Map([
                    [Fn, [fn, rn]]
                  ]);
                  const nN = dn.get(VN.bufferView);
                  if (nN && (nN[0] !== HN || nN[1] !== NN)) return KN;
                  dn.set(VN.bufferView, null !== nN && void 0 !== nN ? nN : [HN, NN])
                }
              }
              let FN = HN;
              if (void 0 !== eN.indices) {
                if (!RN(eN.indices, mN.length)) return KN;
                const NN = mN[eN.indices];
                if ("SCALAR" !== NN.type) return KN;
                if (5121 === NN.componentType) return "uses 8-bit indices";
                var Tn;
                if (5123 !== NN.componentType && 5125 !== NN.componentType) return `stores indices as ${null!==(Tn=tN.i[NN.componentType])&&void 0!==Tn?Tn:NN.componentType}`;
                if (!VN && void 0 === NN.bufferView) return KN;
                FN = NN.count
              }
              if (4 === ON && FN % 3 !== 0) return KN
            }
          }
          let hn = 0,
            Rn = 0,
            Xn = 0;
          for (let tN = 0; tN < qN.length; tN++) {
            const NN = qN[tN].mesh;
            if (void 0 !== NN && un.has(tN))
              for (const nN of AN[NN].primitives) Xn++, hn += mN[nN.attributes.POSITION].count, void 0 !== nN.indices && (Rn += mN[nN.indices].count)
          }
          const Yn = null !== (kN = null !== (UN = hN(hn, ON.vertices, "vertices")) && void 0 !== UN ? UN : hN(Rn, ON.indices, "indices")) && void 0 !== kN ? kN : hN(Xn, ON.primitives, "primitives");
          if (Yn) return Yn;
          for (const tN of Nn) {
            var gn, Jn;
            if (void 0 !== tN.emissiveTexture) return "uses an emissive texture";
            const nN = null !== (gn = tN.alphaMode) && void 0 !== gn ? gn : "OPAQUE";
            if ("OPAQUE" !== nN && "MASK" !== nN && "BLEND" !== nN) return KN;
            const eN = null === (Jn = tN.pbrMetallicRoughness) || void 0 === Jn ? void 0 : Jn.baseColorTexture;
            if (eN) {
              var wn, Zn, bn, Gn, sn;
              const nN = null !== (wn = NN.extensionsUsed) && void 0 !== wn && wn.includes("KHR_texture_transform") ? null === (Zn = eN.extensions) || void 0 === Zn ? void 0 : Zn.KHR_texture_transform : void 0;
              if (0 !== (null !== (bn = eN.texCoord) && void 0 !== bn ? bn : 0) || 0 !== (null !== (Gn = null === nN || void 0 === nN ? void 0 : nN.texCoord) && void 0 !== Gn ? Gn : 0)) return "uses a second UV set";
              const tN = nn[eN.index];
              if (!tN || !RN(tN.source, en.length) || void 0 !== tN.sampler && !RN(tN.sampler, null === (sn = NN.samplers) || void 0 === sn ? void 0 : sn.length)) return KN
            }
          }
          for (const tN of en) {
            if (void 0 !== tN.uri) return HN;
            if (void 0 === tN.bufferView) return KN;
            const eN = GN(NN, nN, tN.bufferView);
            if (!eN) return KN;
            if ("image/png" !== tN.mimeType) {
              var cn, yn, Cn;
              return `has ${ZN(null!==(cn=null!==(yn={"image/jpeg":"JPEG","image/webp":"WebP","image/ktx2":"KTX2"}[null!==(Cn=tN.mimeType)&&void 0!==Cn?Cn:""])&&void 0!==yn?yn:tN.mimeType)&&void 0!==cn?cn:"untyped")} image`
            }
            if (!wN(eN)) return `has ${ZN(iN(eN))} image`;
            const VN = new DataView(eN.buffer, eN.byteOffset, eN.byteLength),
              uN = VN.getUint32(16),
              FN = VN.getUint32(20);
            if (uN > ON.imageSide || FN > ON.imageSide) return `has a ${uN} \xd7 ${FN} image (the limit is ${ON.imageSide})`
          }
          return null
        }(NN, nN)
      } catch {
        return KN
      }
    }

    function yN(NN) {
      const nN = cN(NN.byteLength);
      if (nN) return nN;
      try {
        const {
          json: nN,
          bin: eN
        } = (0, tN.E)(NN);
        return oN(nN, eN)
      } catch (eN) {
        if (eN instanceof tN.s) return eN.reason;
        throw eN
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);