export const id = 300;
export const ids = [300];
export const modules = {
  39102: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => iD,
      h: () => TD,
      i: () => bD
    });
    var kD = FD(39107);
    const sD = {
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
      UD = {
        items: 1024,
        perFile: 1024,
        surfaces: 256,
        few: 64,
        bounds: 16,
        attributeMembers: 32
      },
      xD = 1048576,
      dD = "is not a binary glTF 2.0 file",
      uD = "loads data from outside the file",
      pD = new Set(["KHR_draco_mesh_compression", "KHR_materials_unlit", "KHR_texture_transform", "KHR_materials_specular", "KHR_materials_ior", "KHR_materials_anisotropy"]),
      zD = {
        POSITION: "VEC3",
        NORMAL: "VEC3",
        TEXCOORD_0: "VEC2",
        COLOR_0: "VEC4"
      },
      jD = {
        type: "VEC2",
        componentTypes: [5126, 5121, 5123]
      },
      tD = {
        TANGENT: {
          type: "VEC4",
          componentTypes: [5126]
        },
        TEXCOORD_1: jD,
        TEXCOORD_2: jD,
        TEXCOORD_3: jD,
        TEXCOORD_4: jD,
        TEXCOORD_5: jD
      },
      eD = new Set(kD.i.map((DD => {
        let [JD] = DD;
        return JD
      }))),
      yD = {
        1: "line",
        2: "line loop",
        3: "line strip",
        5: "triangle strip",
        6: "triangle fan"
      },
      hD = 5126;

    function rD(DD) {
      return DD.toLocaleString("en-US")
    }

    function GD(DD, JD, FD) {
      return DD > JD ? `has ${rD(DD)} ${FD} (the limit is ${rD(JD)})` : null
    }

    function BD(DD, JD) {
      return Number.isInteger(DD) && DD >= 0 && DD < (null !== JD && void 0 !== JD ? JD : 0)
    }

    function LD(DD) {
      return Number.isInteger(DD) && DD >= 0
    }

    function SD(DD, JD) {
      return void 0 !== DD && (!Array.isArray(DD) || DD.length > JD)
    }

    function fD(DD, JD) {
      return "object" === typeof DD && null !== DD && Object.keys(DD).length > JD
    }

    function nD(DD) {
      var JD;
      return `${DD.normalized?"normalized ":""}${null!==(JD=kD.e[DD.componentType])&&void 0!==JD?JD:DD.componentType} ${DD.type}`
    }

    function qD(DD) {
      const JD = JD => {
        var FD;
        return null !== (FD = DD[JD]) && void 0 !== FD ? FD : -1
      };
      return 255 === JD(0) && 216 === JD(1) ? "JPEG" : 82 === JD(0) && 73 === JD(1) && 87 === JD(8) && 69 === JD(9) ? "WebP" : 171 === JD(0) && 75 === JD(1) && 84 === JD(2) && 88 === JD(3) ? "KTX2" : "non-PNG"
    }

    function ID(DD) {
      return DD.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((JD, FD) => DD[FD] === JD)) && 73 === DD[12] && 72 === DD[13] && 68 === DD[14] && 82 === DD[15]
    }

    function cD(DD) {
      return /^[aeiou]/i.test(DD) ? `an ${DD}` : `a ${DD}`
    }

    function CD(DD) {
      const JD = DD.byteStride;
      return void 0 === JD || Number.isInteger(JD) && JD >= 4 && JD <= 252 && JD % 4 === 0
    }

    function ZD(DD, JD, FD) {
      var kD, sD;
      const UD = null === (kD = DD.bufferViews) || void 0 === kD ? void 0 : kD[FD];
      if (!UD || !JD || 0 !== UD.buffer) return null;
      const xD = null !== (sD = UD.byteOffset) && void 0 !== sD ? sD : 0;
      return !LD(xD) || !LD(UD.byteLength) || xD + UD.byteLength > JD.byteLength ? null : JD.subarray(xD, xD + UD.byteLength)
    }

    function VD(DD, JD) {
      var FD, sD, UD;
      const xD = kD.q[JD.type],
        dD = kD.c[JD.componentType];
      if (!xD || !dD || !Number.isInteger(JD.count) || JD.count < 0) return !1;
      if (void 0 === JD.bufferView) return !0;
      const uD = null === (FD = DD.bufferViews) || void 0 === FD ? void 0 : FD[JD.bufferView],
        pD = null !== (sD = JD.byteOffset) && void 0 !== sD ? sD : 0;
      if (!uD || !LD(pD) || pD % dD !== 0) return !1;
      const zD = xD * dD,
        jD = null !== (UD = uD.byteStride) && void 0 !== UD ? UD : zD;
      if (jD < zD) return !1;
      return (0 === JD.count ? 0 : pD + jD * (JD.count - 1) + zD) <= uD.byteLength
    }

    function bD(DD) {
      return DD > sD.fileBytes ? `is ${(DD/xD).toFixed(1)} MiB (the limit is ${sD.fileBytes/xD} MiB)` : null
    }

    function TD(DD, JD) {
      try {
        return function(DD, JD) {
          var FD, xD, jD, rD, LD, bD, TD, iD, mD, KD, ED, YD, MD, ND, aD, RD, HD;
          const oD = Array.isArray(DD.extensionsUsed) && DD.extensionsUsed.includes("KHR_draco_mesh_compression");
          if (function(DD, JD) {
              var FD, kD;
              const {
                items: sD,
                perFile: xD,
                surfaces: dD,
                few: uD,
                bounds: pD,
                attributeMembers: zD
              } = UD;
              if (SD(DD.extensionsRequired, uD) || SD(DD.animations, 1 / 0) || SD(DD.skins, 1 / 0)) return !0;
              if (null !== (FD = DD.animations) && void 0 !== FD && FD.length || null !== (kD = DD.skins) && void 0 !== kD && kD.length) return !1;
              if ([
                  [DD.buffers, uD],
                  [DD.scenes, uD],
                  [DD.bufferViews, sD],
                  [DD.accessors, sD],
                  [DD.nodes, sD],
                  [DD.meshes, sD],
                  [DD.materials, dD],
                  [DD.textures, dD],
                  [DD.samplers, dD],
                  [DD.images, dD]
                ].some((DD => {
                  let [JD, FD] = DD;
                  return SD(JD, FD)
                }))) return !0;
              for (const UD of null !== (jD = DD.accessors) && void 0 !== jD ? jD : []) {
                var jD, tD, eD;
                if (Number.isInteger(UD.count) && (!Number.isSafeInteger(UD.count) || Object.is(UD.count, -0)) || SD(null !== (tD = UD.min) && void 0 !== tD ? tD : void 0, pD) || SD(null !== (eD = UD.max) && void 0 !== eD ? eD : void 0, pD)) return !0
              }
              for (const UD of null !== (yD = DD.scenes) && void 0 !== yD ? yD : []) {
                var yD;
                if (SD(UD.nodes, sD)) return !0
              }
              let hD = 0;
              for (const UD of null !== (rD = DD.nodes) && void 0 !== rD ? rD : []) {
                var rD, GD, BD;
                if (SD(UD.children, xD)) return !0;
                hD += null !== (GD = null === (BD = UD.children) || void 0 === BD ? void 0 : BD.length) && void 0 !== GD ? GD : 0
              }
              if (hD > xD) return !0;
              let LD = 0;
              for (const UD of null !== (nD = DD.meshes) && void 0 !== nD ? nD : []) {
                var nD;
                if (!Array.isArray(UD.primitives)) return !0;
                if (LD += UD.primitives.length, LD > xD) return !0;
                for (const DD of UD.primitives) {
                  var qD;
                  const FD = JD ? null === (qD = DD.extensions) || void 0 === qD ? void 0 : qD.KHR_draco_mesh_compression : void 0;
                  if (fD(DD.attributes, zD) || fD(null === FD || void 0 === FD ? void 0 : FD.attributes, zD)) return !0
                }
              }
              return !1
            }(DD, oD)) return dD;
          const gD = null === (FD = DD.asset) || void 0 === FD ? void 0 : FD.version;
          if ("string" !== typeof gD || !/^2\.\d+/.test(gD)) return `uses glTF version ${null!==gD&&void 0!==gD?gD:"(none)"}`;
          const vD = null === (xD = DD.asset) || void 0 === xD ? void 0 : xD.minVersion;
          if (void 0 !== vD && "2.0" !== vD) return `uses glTF version ${vD}`;
          for (const kD of null !== (PD = DD.extensionsRequired) && void 0 !== PD ? PD : []) {
            var PD;
            if (!pD.has(kD)) return `requires the glTF extension ${kD}`
          }
          if (null !== (jD = DD.animations) && void 0 !== jD && jD.length) return "has animations";
          if (null !== (rD = DD.skins) && void 0 !== rD && rD.length) return "uses skins";
          const lD = null !== (LD = DD.buffers) && void 0 !== LD ? LD : [];
          for (const [kD, sD] of lD.entries()) {
            if (void 0 !== sD.uri) return uD;
            if (kD > 0 || !JD) return dD
          }
          for (const [kD, sD] of(null !== (OD = DD.bufferViews) && void 0 !== OD ? OD : []).entries()) {
            var OD;
            if (!ZD(DD, JD, kD) || !CD(sD)) return dD
          }
          const QD = null !== (bD = DD.accessors) && void 0 !== bD ? bD : [];
          for (const kD of QD) {
            if (void 0 !== kD.sparse) return "uses sparse accessors";
            const JD = Number.isInteger(kD.count) ? GD(kD.count, sD.accessorElements, "elements in an accessor") : null;
            if (JD) return JD;
            if (!VD(DD, kD)) return dD
          }
          const XD = null !== (TD = DD.scenes) && void 0 !== TD ? TD : [];
          if (1 !== XD.length) return `has ${XD.length} scenes`;
          const wD = (0, kD.w)(DD);
          if (void 0 !== wD && 0 !== wD) return dD;
          const WD = null !== (iD = DD.nodes) && void 0 !== iD ? iD : [],
            AD = null !== (mD = DD.meshes) && void 0 !== mD ? mD : [],
            DJ = null !== (KD = DD.materials) && void 0 !== KD ? KD : [],
            JJ = null !== (ED = DD.textures) && void 0 !== ED ? ED : [],
            FJ = null !== (YD = DD.images) && void 0 !== YD ? YD : [],
            kJ = null !== (MD = null !== (ND = null !== (aD = GD(WD.length, sD.nodes, "nodes")) && void 0 !== aD ? aD : GD(AD.length, sD.meshes, "meshes")) && void 0 !== ND ? ND : GD(DJ.length, sD.materials, "materials")) && void 0 !== MD ? MD : GD(FJ.length, sD.images, "images");
          if (kJ) return kJ;
          const sJ = new Set;
          for (const kD of WD)
            for (const DD of null !== (UJ = kD.children) && void 0 !== UJ ? UJ : []) {
              var UJ;
              if (!BD(DD, WD.length) || sJ.has(DD)) return dD;
              sJ.add(DD)
            }
          const xJ = new Set,
            dJ = DD => {
              var JD;
              return !xJ.has(DD) && (xJ.add(DD), (null !== (JD = WD[DD].children) && void 0 !== JD ? JD : []).every(dJ))
            };
          for (const kD of null !== (uJ = XD[0].nodes) && void 0 !== uJ ? uJ : []) {
            var uJ;
            if (!BD(kD, WD.length) || sJ.has(kD) || !dJ(kD)) return dD
          }
          for (const kD of WD) {
            if (void 0 !== kD.matrix) return "uses node matrices";
            if (void 0 !== kD.skin) return "uses skins";
            if (void 0 !== kD.weights) return "uses morph targets";
            if (void 0 !== kD.mesh && !BD(kD.mesh, AD.length)) return dD;
            const DD = [
              [kD.translation, 3],
              [kD.rotation, 4],
              [kD.scale, 3]
            ];
            for (const [JD, FD] of DD)
              if (void 0 !== JD && (!Array.isArray(JD) || JD.length !== FD || !JD.every((DD => Number.isFinite(DD))))) return dD
          }
          let pJ = -1,
            zJ = 0,
            jJ = 0,
            tJ = null;
          for (const sD of AD) {
            if (void 0 !== sD.weights) return "uses morph targets";
            if (0 === sD.primitives.length) return dD;
            for (const FD of sD.primitives) {
              var eJ, yJ;
              const sD = null !== (eJ = FD.mode) && void 0 !== eJ ? eJ : 4;
              var hJ;
              if (4 !== sD && 0 !== sD) return `uses ${null!==(hJ=yD[sD])&&void 0!==hJ?hJ:`mode ${sD}`} primitives`;
              if (void 0 !== FD.targets) return "uses morph targets";
              if (void 0 !== FD.material && !BD(FD.material, DJ.length)) return dD;
              const UD = oD ? null === (yJ = FD.extensions) || void 0 === yJ ? void 0 : yJ.KHR_draco_mesh_compression : void 0;
              if (UD) {
                if (4 !== sD) return "uses Draco-compressed points";
                if (!ZD(DD, JD, UD.bufferView) || "object" !== typeof UD.attributes) return dD
              }
              const xD = FD.attributes;
              if ("object" !== typeof xD || null === xD) return dD;
              if (void 0 === xD.POSITION) return "has a primitive with no positions";
              if (!BD(xD.POSITION, QD.length)) return dD;
              const uD = QD[xD.POSITION].count;
              for (const [DD, JD] of Object.entries(xD)) {
                if (!BD(JD, QD.length)) return dD;
                if (/^(JOINTS|WEIGHTS)_\d+$/.test(DD)) return "uses skins";
                const FD = QD[JD],
                  kD = zD[DD];
                if (kD && (FD.componentType !== hD || FD.normalized || FD.type !== kD)) return `stores ${DD} as ${nD(FD)}`;
                const sD = tD[DD];
                if (sD && (FD.type !== sD.type || !sD.componentTypes.includes(FD.componentType) || FD.componentType === hD === !!FD.normalized)) return `stores ${DD} as ${nD(FD)}`;
                if (eD.has(DD) && FD.count !== uD) return "has vertex attributes of different lengths"
              }
              if (UD) {
                if (void 0 === FD.indices) return dD;
                for (const JD in UD.attributes)
                  if (eD.has(JD) && void 0 === xD[JD]) return dD;
                if (void 0 === UD.attributes.POSITION) return dD;
                const DD = BD(FD.indices, QD.length) ? QD[FD.indices].count : -1;
                if (0 === DD) return dD;
                if (-1 === pJ) pJ = UD.bufferView, zJ = uD, jJ = DD;
                else {
                  tJ ??= new Map([
                    [pJ, [zJ, jJ]]
                  ]);
                  const JD = tJ.get(UD.bufferView);
                  if (JD && (JD[0] !== uD || JD[1] !== DD)) return dD;
                  tJ.set(UD.bufferView, null !== JD && void 0 !== JD ? JD : [uD, DD])
                }
              }
              let pD = uD;
              if (void 0 !== FD.indices) {
                if (!BD(FD.indices, QD.length)) return dD;
                const DD = QD[FD.indices];
                if ("SCALAR" !== DD.type) return dD;
                if (5121 === DD.componentType) return "uses 8-bit indices";
                var rJ;
                if (5123 !== DD.componentType && 5125 !== DD.componentType) return `stores indices as ${null!==(rJ=kD.e[DD.componentType])&&void 0!==rJ?rJ:DD.componentType}`;
                if (!UD && void 0 === DD.bufferView) return dD;
                pD = DD.count
              }
              if (4 === sD && pD % 3 !== 0) return dD
            }
          }
          let GJ = 0,
            BJ = 0,
            LJ = 0;
          for (let kD = 0; kD < WD.length; kD++) {
            const DD = WD[kD].mesh;
            if (void 0 !== DD && xJ.has(kD))
              for (const JD of AD[DD].primitives) LJ++, GJ += QD[JD.attributes.POSITION].count, void 0 !== JD.indices && (BJ += QD[JD.indices].count)
          }
          const SJ = null !== (RD = null !== (HD = GD(GJ, sD.vertices, "vertices")) && void 0 !== HD ? HD : GD(BJ, sD.indices, "indices")) && void 0 !== RD ? RD : GD(LJ, sD.primitives, "primitives");
          if (SJ) return SJ;
          for (const kD of DJ) {
            var fJ, nJ;
            if (void 0 !== kD.emissiveTexture) return "uses an emissive texture";
            const JD = null !== (fJ = kD.alphaMode) && void 0 !== fJ ? fJ : "OPAQUE";
            if ("OPAQUE" !== JD && "MASK" !== JD && "BLEND" !== JD) return dD;
            const FD = null === (nJ = kD.pbrMetallicRoughness) || void 0 === nJ ? void 0 : nJ.baseColorTexture;
            if (FD) {
              var qJ, IJ, cJ, CJ, ZJ;
              const JD = null !== (qJ = DD.extensionsUsed) && void 0 !== qJ && qJ.includes("KHR_texture_transform") ? null === (IJ = FD.extensions) || void 0 === IJ ? void 0 : IJ.KHR_texture_transform : void 0;
              if (0 !== (null !== (cJ = FD.texCoord) && void 0 !== cJ ? cJ : 0) || 0 !== (null !== (CJ = null === JD || void 0 === JD ? void 0 : JD.texCoord) && void 0 !== CJ ? CJ : 0)) return "uses a second UV set";
              const kD = JJ[FD.index];
              if (!kD || !BD(kD.source, FJ.length) || void 0 !== kD.sampler && !BD(kD.sampler, null === (ZJ = DD.samplers) || void 0 === ZJ ? void 0 : ZJ.length)) return dD
            }
          }
          for (const kD of FJ) {
            if (void 0 !== kD.uri) return uD;
            if (void 0 === kD.bufferView) return dD;
            const FD = ZD(DD, JD, kD.bufferView);
            if (!FD) return dD;
            if ("image/png" !== kD.mimeType) {
              var VJ, bJ, TJ;
              return `has ${cD(null!==(VJ=null!==(bJ={"image/jpeg":"JPEG","image/webp":"WebP","image/ktx2":"KTX2"}[null!==(TJ=kD.mimeType)&&void 0!==TJ?TJ:""])&&void 0!==bJ?bJ:kD.mimeType)&&void 0!==VJ?VJ:"untyped")} image`
            }
            if (!ID(FD)) return `has ${cD(qD(FD))} image`;
            const UD = new DataView(FD.buffer, FD.byteOffset, FD.byteLength),
              xD = UD.getUint32(16),
              pD = UD.getUint32(20);
            if (xD > sD.imageSide || pD > sD.imageSide) return `has a ${xD} \xd7 ${pD} image (the limit is ${sD.imageSide})`
          }
          return null
        }(DD, JD)
      } catch {
        return dD
      }
    }

    function iD(DD) {
      const JD = bD(DD.byteLength);
      if (JD) return JD;
      try {
        const {
          json: JD,
          bin: FD
        } = (0, kD.y)(DD);
        return TD(JD, FD)
      } catch (FD) {
        if (FD instanceof kD.n) return FD.reason;
        throw FD
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);