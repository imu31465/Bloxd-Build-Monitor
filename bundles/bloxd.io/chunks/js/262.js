export const id = 262;
export const ids = [262];
export const modules = {
  37337: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => rP,
      f: () => OP,
      g: () => mP
    });
    var AP = RP(37339);
    const fP = {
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
      sP = {
        items: 1024,
        perFile: 1024,
        surfaces: 256,
        few: 64,
        bounds: 16,
        attributeMembers: 32
      },
      SP = 1048576,
      GP = "is not a binary glTF 2.0 file",
      lP = "loads data from outside the file",
      wP = new Set(["KHR_draco_mesh_compression", "KHR_materials_unlit", "KHR_texture_transform", "KHR_materials_specular", "KHR_materials_ior", "KHR_materials_anisotropy"]),
      IP = {
        POSITION: "VEC3",
        NORMAL: "VEC3",
        TEXCOORD_0: "VEC2",
        COLOR_0: "VEC4"
      },
      gP = {
        type: "VEC2",
        componentTypes: [5126, 5121, 5123]
      },
      jP = {
        TANGENT: {
          type: "VEC4",
          componentTypes: [5126]
        },
        TEXCOORD_1: gP,
        TEXCOORD_2: gP,
        TEXCOORD_3: gP,
        TEXCOORD_4: gP,
        TEXCOORD_5: gP
      },
      vP = new Set(AP.i.map((PP => {
        let [JP] = PP;
        return JP
      }))),
      yP = {
        1: "line",
        2: "line loop",
        3: "line strip",
        5: "triangle strip",
        6: "triangle fan"
      },
      zP = 5126;

    function pP(PP) {
      return PP.toLocaleString("en-US")
    }

    function xP(PP, JP, RP) {
      return PP > JP ? `has ${pP(PP)} ${RP} (the limit is ${pP(JP)})` : null
    }

    function LP(PP, JP) {
      return Number.isInteger(PP) && PP >= 0 && PP < (null !== JP && void 0 !== JP ? JP : 0)
    }

    function HP(PP) {
      return Number.isInteger(PP) && PP >= 0
    }

    function ZP(PP, JP) {
      return void 0 !== PP && (!Array.isArray(PP) || PP.length > JP)
    }

    function nP(PP, JP) {
      return "object" === typeof PP && null !== PP && Object.keys(PP).length > JP
    }

    function DP(PP) {
      var JP;
      return `${PP.normalized?"normalized ":""}${null!==(JP=AP.f[PP.componentType])&&void 0!==JP?JP:PP.componentType} ${PP.type}`
    }

    function TP(PP) {
      const JP = JP => {
        var RP;
        return null !== (RP = PP[JP]) && void 0 !== RP ? RP : -1
      };
      return 255 === JP(0) && 216 === JP(1) ? "JPEG" : 82 === JP(0) && 73 === JP(1) && 87 === JP(8) && 69 === JP(9) ? "WebP" : 171 === JP(0) && 75 === JP(1) && 84 === JP(2) && 88 === JP(3) ? "KTX2" : "non-PNG"
    }

    function hP(PP) {
      return PP.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((JP, RP) => PP[RP] === JP)) && 73 === PP[12] && 72 === PP[13] && 68 === PP[14] && 82 === PP[15]
    }

    function aP(PP) {
      return /^[aeiou]/i.test(PP) ? `an ${PP}` : `a ${PP}`
    }

    function YP(PP) {
      const JP = PP.byteStride;
      return void 0 === JP || Number.isInteger(JP) && JP >= 4 && JP <= 252 && JP % 4 === 0
    }

    function iP(PP, JP, RP) {
      var AP, fP;
      const sP = null === (AP = PP.bufferViews) || void 0 === AP ? void 0 : AP[RP];
      if (!sP || !JP || 0 !== sP.buffer) return null;
      const SP = null !== (fP = sP.byteOffset) && void 0 !== fP ? fP : 0;
      return !HP(SP) || !HP(sP.byteLength) || SP + sP.byteLength > JP.byteLength ? null : JP.subarray(SP, SP + sP.byteLength)
    }

    function WP(PP, JP) {
      var RP, fP, sP;
      const SP = AP.r[JP.type],
        GP = AP.d[JP.componentType];
      if (!SP || !GP || !Number.isInteger(JP.count) || JP.count < 0) return !1;
      if (void 0 === JP.bufferView) return !0;
      const lP = null === (RP = PP.bufferViews) || void 0 === RP ? void 0 : RP[JP.bufferView],
        wP = null !== (fP = JP.byteOffset) && void 0 !== fP ? fP : 0;
      if (!lP || !HP(wP) || wP % GP !== 0) return !1;
      const IP = SP * GP,
        gP = null !== (sP = lP.byteStride) && void 0 !== sP ? sP : IP;
      if (gP < IP) return !1;
      return (0 === JP.count ? 0 : wP + gP * (JP.count - 1) + IP) <= lP.byteLength
    }

    function mP(PP) {
      return PP > fP.fileBytes ? `is ${(PP/SP).toFixed(1)} MiB (the limit is ${fP.fileBytes/SP} MiB)` : null
    }

    function OP(PP, JP) {
      try {
        return function(PP, JP) {
          var RP, SP, gP, pP, HP, mP, OP, rP, XP, oP, NP, cP, FP, kP, qP, eP, dP;
          const KP = Array.isArray(PP.extensionsUsed) && PP.extensionsUsed.includes("KHR_draco_mesh_compression");
          if (function(PP, JP) {
              var RP, AP;
              const {
                items: fP,
                perFile: SP,
                surfaces: GP,
                few: lP,
                bounds: wP,
                attributeMembers: IP
              } = sP;
              if (ZP(PP.extensionsRequired, lP) || ZP(PP.animations, 1 / 0) || ZP(PP.skins, 1 / 0)) return !0;
              if (null !== (RP = PP.animations) && void 0 !== RP && RP.length || null !== (AP = PP.skins) && void 0 !== AP && AP.length) return !1;
              if ([
                  [PP.buffers, lP],
                  [PP.scenes, lP],
                  [PP.bufferViews, fP],
                  [PP.accessors, fP],
                  [PP.nodes, fP],
                  [PP.meshes, fP],
                  [PP.materials, GP],
                  [PP.textures, GP],
                  [PP.samplers, GP],
                  [PP.images, GP]
                ].some((PP => {
                  let [JP, RP] = PP;
                  return ZP(JP, RP)
                }))) return !0;
              for (const sP of null !== (gP = PP.accessors) && void 0 !== gP ? gP : []) {
                var gP, jP, vP;
                if (Number.isInteger(sP.count) && (!Number.isSafeInteger(sP.count) || Object.is(sP.count, -0)) || ZP(null !== (jP = sP.min) && void 0 !== jP ? jP : void 0, wP) || ZP(null !== (vP = sP.max) && void 0 !== vP ? vP : void 0, wP)) return !0
              }
              for (const sP of null !== (yP = PP.scenes) && void 0 !== yP ? yP : []) {
                var yP;
                if (ZP(sP.nodes, fP)) return !0
              }
              let zP = 0;
              for (const sP of null !== (pP = PP.nodes) && void 0 !== pP ? pP : []) {
                var pP, xP, LP;
                if (ZP(sP.children, SP)) return !0;
                zP += null !== (xP = null === (LP = sP.children) || void 0 === LP ? void 0 : LP.length) && void 0 !== xP ? xP : 0
              }
              if (zP > SP) return !0;
              let HP = 0;
              for (const sP of null !== (DP = PP.meshes) && void 0 !== DP ? DP : []) {
                var DP;
                if (!Array.isArray(sP.primitives)) return !0;
                if (HP += sP.primitives.length, HP > SP) return !0;
                for (const PP of sP.primitives) {
                  var TP;
                  const RP = JP ? null === (TP = PP.extensions) || void 0 === TP ? void 0 : TP.KHR_draco_mesh_compression : void 0;
                  if (nP(PP.attributes, IP) || nP(null === RP || void 0 === RP ? void 0 : RP.attributes, IP)) return !0
                }
              }
              return !1
            }(PP, KP)) return GP;
          const BP = null === (RP = PP.asset) || void 0 === RP ? void 0 : RP.version;
          if ("string" !== typeof BP || !/^2\.\d+/.test(BP)) return `uses glTF version ${null!==BP&&void 0!==BP?BP:"(none)"}`;
          const QP = null === (SP = PP.asset) || void 0 === SP ? void 0 : SP.minVersion;
          if (void 0 !== QP && "2.0" !== QP) return `uses glTF version ${QP}`;
          for (const AP of null !== (CP = PP.extensionsRequired) && void 0 !== CP ? CP : []) {
            var CP;
            if (!wP.has(AP)) return `requires the glTF extension ${AP}`
          }
          if (null !== (gP = PP.animations) && void 0 !== gP && gP.length) return "has animations";
          if (null !== (pP = PP.skins) && void 0 !== pP && pP.length) return "uses skins";
          const MP = null !== (HP = PP.buffers) && void 0 !== HP ? HP : [];
          for (const [AP, fP] of MP.entries()) {
            if (void 0 !== fP.uri) return lP;
            if (AP > 0 || !JP) return GP
          }
          for (const [AP, fP] of(null !== (UP = PP.bufferViews) && void 0 !== UP ? UP : []).entries()) {
            var UP;
            if (!iP(PP, JP, AP) || !YP(fP)) return GP
          }
          const tP = null !== (mP = PP.accessors) && void 0 !== mP ? mP : [];
          for (const AP of tP) {
            if (void 0 !== AP.sparse) return "uses sparse accessors";
            const JP = Number.isInteger(AP.count) ? xP(AP.count, fP.accessorElements, "elements in an accessor") : null;
            if (JP) return JP;
            if (!WP(PP, AP)) return GP
          }
          const bP = null !== (OP = PP.scenes) && void 0 !== OP ? OP : [];
          if (1 !== bP.length) return `has ${bP.length} scenes`;
          const VP = (0, AP.x)(PP);
          if (void 0 !== VP && 0 !== VP) return GP;
          const EP = null !== (rP = PP.nodes) && void 0 !== rP ? rP : [],
            uP = null !== (XP = PP.meshes) && void 0 !== XP ? XP : [],
            PJ = null !== (oP = PP.materials) && void 0 !== oP ? oP : [],
            JJ = null !== (NP = PP.textures) && void 0 !== NP ? NP : [],
            RJ = null !== (cP = PP.images) && void 0 !== cP ? cP : [],
            AJ = null !== (FP = null !== (kP = null !== (qP = xP(EP.length, fP.nodes, "nodes")) && void 0 !== qP ? qP : xP(uP.length, fP.meshes, "meshes")) && void 0 !== kP ? kP : xP(PJ.length, fP.materials, "materials")) && void 0 !== FP ? FP : xP(RJ.length, fP.images, "images");
          if (AJ) return AJ;
          const fJ = new Set;
          for (const AP of EP)
            for (const PP of null !== (sJ = AP.children) && void 0 !== sJ ? sJ : []) {
              var sJ;
              if (!LP(PP, EP.length) || fJ.has(PP)) return GP;
              fJ.add(PP)
            }
          const SJ = new Set,
            GJ = PP => {
              var JP;
              return !SJ.has(PP) && (SJ.add(PP), (null !== (JP = EP[PP].children) && void 0 !== JP ? JP : []).every(GJ))
            };
          for (const AP of null !== (lJ = bP[0].nodes) && void 0 !== lJ ? lJ : []) {
            var lJ;
            if (!LP(AP, EP.length) || fJ.has(AP) || !GJ(AP)) return GP
          }
          for (const AP of EP) {
            if (void 0 !== AP.matrix) return "uses node matrices";
            if (void 0 !== AP.skin) return "uses skins";
            if (void 0 !== AP.weights) return "uses morph targets";
            if (void 0 !== AP.mesh && !LP(AP.mesh, uP.length)) return GP;
            const PP = [
              [AP.translation, 3],
              [AP.rotation, 4],
              [AP.scale, 3]
            ];
            for (const [JP, RP] of PP)
              if (void 0 !== JP && (!Array.isArray(JP) || JP.length !== RP || !JP.every((PP => Number.isFinite(PP))))) return GP
          }
          let wJ = -1,
            IJ = 0,
            gJ = 0,
            jJ = null;
          for (const fP of uP) {
            if (void 0 !== fP.weights) return "uses morph targets";
            if (0 === fP.primitives.length) return GP;
            for (const RP of fP.primitives) {
              var vJ, yJ;
              const fP = null !== (vJ = RP.mode) && void 0 !== vJ ? vJ : 4;
              var zJ;
              if (4 !== fP && 0 !== fP) return `uses ${null!==(zJ=yP[fP])&&void 0!==zJ?zJ:`mode ${fP}`} primitives`;
              if (void 0 !== RP.targets) return "uses morph targets";
              if (void 0 !== RP.material && !LP(RP.material, PJ.length)) return GP;
              const sP = KP ? null === (yJ = RP.extensions) || void 0 === yJ ? void 0 : yJ.KHR_draco_mesh_compression : void 0;
              if (sP) {
                if (4 !== fP) return "uses Draco-compressed points";
                if (!iP(PP, JP, sP.bufferView) || "object" !== typeof sP.attributes) return GP
              }
              const SP = RP.attributes;
              if ("object" !== typeof SP || null === SP) return GP;
              if (void 0 === SP.POSITION) return "has a primitive with no positions";
              if (!LP(SP.POSITION, tP.length)) return GP;
              const lP = tP[SP.POSITION].count;
              for (const [PP, JP] of Object.entries(SP)) {
                if (!LP(JP, tP.length)) return GP;
                if (/^(JOINTS|WEIGHTS)_\d+$/.test(PP)) return "uses skins";
                const RP = tP[JP],
                  AP = IP[PP];
                if (AP && (RP.componentType !== zP || RP.normalized || RP.type !== AP)) return `stores ${PP} as ${DP(RP)}`;
                const fP = jP[PP];
                if (fP && (RP.type !== fP.type || !fP.componentTypes.includes(RP.componentType) || RP.componentType === zP === !!RP.normalized)) return `stores ${PP} as ${DP(RP)}`;
                if (vP.has(PP) && RP.count !== lP) return "has vertex attributes of different lengths"
              }
              if (sP) {
                if (void 0 === RP.indices) return GP;
                for (const JP in sP.attributes)
                  if (vP.has(JP) && void 0 === SP[JP]) return GP;
                if (void 0 === sP.attributes.POSITION) return GP;
                const PP = LP(RP.indices, tP.length) ? tP[RP.indices].count : -1;
                if (0 === PP) return GP;
                if (-1 === wJ) wJ = sP.bufferView, IJ = lP, gJ = PP;
                else {
                  jJ ??= new Map([
                    [wJ, [IJ, gJ]]
                  ]);
                  const JP = jJ.get(sP.bufferView);
                  if (JP && (JP[0] !== lP || JP[1] !== PP)) return GP;
                  jJ.set(sP.bufferView, null !== JP && void 0 !== JP ? JP : [lP, PP])
                }
              }
              let wP = lP;
              if (void 0 !== RP.indices) {
                if (!LP(RP.indices, tP.length)) return GP;
                const PP = tP[RP.indices];
                if ("SCALAR" !== PP.type) return GP;
                if (5121 === PP.componentType) return "uses 8-bit indices";
                var pJ;
                if (5123 !== PP.componentType && 5125 !== PP.componentType) return `stores indices as ${null!==(pJ=AP.f[PP.componentType])&&void 0!==pJ?pJ:PP.componentType}`;
                if (!sP && void 0 === PP.bufferView) return GP;
                wP = PP.count
              }
              if (4 === fP && wP % 3 !== 0) return GP
            }
          }
          let xJ = 0,
            LJ = 0,
            HJ = 0;
          for (let AP = 0; AP < EP.length; AP++) {
            const PP = EP[AP].mesh;
            if (void 0 !== PP && SJ.has(AP))
              for (const JP of uP[PP].primitives) HJ++, xJ += tP[JP.attributes.POSITION].count, void 0 !== JP.indices && (LJ += tP[JP.indices].count)
          }
          const ZJ = null !== (eP = null !== (dP = xP(xJ, fP.vertices, "vertices")) && void 0 !== dP ? dP : xP(LJ, fP.indices, "indices")) && void 0 !== eP ? eP : xP(HJ, fP.primitives, "primitives");
          if (ZJ) return ZJ;
          for (const AP of PJ) {
            var nJ, DJ;
            if (void 0 !== AP.emissiveTexture) return "uses an emissive texture";
            const JP = null !== (nJ = AP.alphaMode) && void 0 !== nJ ? nJ : "OPAQUE";
            if ("OPAQUE" !== JP && "MASK" !== JP && "BLEND" !== JP) return GP;
            const RP = null === (DJ = AP.pbrMetallicRoughness) || void 0 === DJ ? void 0 : DJ.baseColorTexture;
            if (RP) {
              var TJ, hJ, aJ, YJ, iJ;
              const JP = null !== (TJ = PP.extensionsUsed) && void 0 !== TJ && TJ.includes("KHR_texture_transform") ? null === (hJ = RP.extensions) || void 0 === hJ ? void 0 : hJ.KHR_texture_transform : void 0;
              if (0 !== (null !== (aJ = RP.texCoord) && void 0 !== aJ ? aJ : 0) || 0 !== (null !== (YJ = null === JP || void 0 === JP ? void 0 : JP.texCoord) && void 0 !== YJ ? YJ : 0)) return "uses a second UV set";
              const AP = JJ[RP.index];
              if (!AP || !LP(AP.source, RJ.length) || void 0 !== AP.sampler && !LP(AP.sampler, null === (iJ = PP.samplers) || void 0 === iJ ? void 0 : iJ.length)) return GP
            }
          }
          for (const AP of RJ) {
            if (void 0 !== AP.uri) return lP;
            if (void 0 === AP.bufferView) return GP;
            const RP = iP(PP, JP, AP.bufferView);
            if (!RP) return GP;
            if ("image/png" !== AP.mimeType) {
              var WJ, mJ, OJ;
              return `has ${aP(null!==(WJ=null!==(mJ={"image/jpeg":"JPEG","image/webp":"WebP","image/ktx2":"KTX2"}[null!==(OJ=AP.mimeType)&&void 0!==OJ?OJ:""])&&void 0!==mJ?mJ:AP.mimeType)&&void 0!==WJ?WJ:"untyped")} image`
            }
            if (!hP(RP)) return `has ${aP(TP(RP))} image`;
            const sP = new DataView(RP.buffer, RP.byteOffset, RP.byteLength),
              SP = sP.getUint32(16),
              wP = sP.getUint32(20);
            if (SP > fP.imageSide || wP > fP.imageSide) return `has a ${SP} \xd7 ${wP} image (the limit is ${fP.imageSide})`
          }
          return null
        }(PP, JP)
      } catch {
        return GP
      }
    }

    function rP(PP) {
      const JP = mP(PP.byteLength);
      if (JP) return JP;
      try {
        const {
          json: JP,
          bin: RP
        } = (0, AP.y)(PP);
        return OP(JP, RP)
      } catch (RP) {
        if (RP instanceof AP.p) return RP.reason;
        throw RP
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);