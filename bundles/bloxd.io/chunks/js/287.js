export const id = 287;
export const ids = [287];
export const modules = {
  38762: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => gY,
      f: () => dY,
      g: () => wY
    });
    var lY = bY(38764);
    const HY = {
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
      vY = {
        items: 1024,
        perFile: 1024,
        surfaces: 256,
        few: 64,
        bounds: 16,
        attributeMembers: 32
      },
      qY = 1048576,
      BY = "is not a binary glTF 2.0 file",
      VY = "loads data from outside the file",
      yY = new Set(["KHR_draco_mesh_compression", "KHR_materials_unlit", "KHR_texture_transform", "KHR_materials_specular", "KHR_materials_ior", "KHR_materials_anisotropy"]),
      pY = {
        POSITION: "VEC3",
        NORMAL: "VEC3",
        TEXCOORD_0: "VEC2",
        COLOR_0: "VEC4"
      },
      ZY = {
        type: "VEC2",
        componentTypes: [5126, 5121, 5123]
      },
      fY = {
        TANGENT: {
          type: "VEC4",
          componentTypes: [5126]
        },
        TEXCOORD_1: ZY,
        TEXCOORD_2: ZY,
        TEXCOORD_3: ZY,
        TEXCOORD_4: ZY,
        TEXCOORD_5: ZY
      },
      CY = new Set(lY.h.map((YY => {
        let [QY] = YY;
        return QY
      }))),
      oY = {
        1: "line",
        2: "line loop",
        3: "line strip",
        5: "triangle strip",
        6: "triangle fan"
      },
      FY = 5126;

    function xY(YY) {
      return YY.toLocaleString("en-US")
    }

    function KY(YY, QY, bY) {
      return YY > QY ? `has ${xY(YY)} ${bY} (the limit is ${xY(QY)})` : null
    }

    function eY(YY, QY) {
      return Number.isInteger(YY) && YY >= 0 && YY < (null !== QY && void 0 !== QY ? QY : 0)
    }

    function DY(YY) {
      return Number.isInteger(YY) && YY >= 0
    }

    function GY(YY, QY) {
      return void 0 !== YY && (!Array.isArray(YY) || YY.length > QY)
    }

    function AY(YY, QY) {
      return "object" === typeof YY && null !== YY && Object.keys(YY).length > QY
    }

    function LY(YY) {
      var QY;
      return `${YY.normalized?"normalized ":""}${null!==(QY=lY.g[YY.componentType])&&void 0!==QY?QY:YY.componentType} ${YY.type}`
    }

    function mY(YY) {
      const QY = QY => {
        var bY;
        return null !== (bY = YY[QY]) && void 0 !== bY ? bY : -1
      };
      return 255 === QY(0) && 216 === QY(1) ? "JPEG" : 82 === QY(0) && 73 === QY(1) && 87 === QY(8) && 69 === QY(9) ? "WebP" : 171 === QY(0) && 75 === QY(1) && 84 === QY(2) && 88 === QY(3) ? "KTX2" : "non-PNG"
    }

    function PY(YY) {
      return YY.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((QY, bY) => YY[bY] === QY)) && 73 === YY[12] && 72 === YY[13] && 68 === YY[14] && 82 === YY[15]
    }

    function rY(YY) {
      return /^[aeiou]/i.test(YY) ? `an ${YY}` : `a ${YY}`
    }

    function jY(YY) {
      const QY = YY.byteStride;
      return void 0 === QY || Number.isInteger(QY) && QY >= 4 && QY <= 252 && QY % 4 === 0
    }

    function cY(YY, QY, bY) {
      var lY, HY;
      const vY = null === (lY = YY.bufferViews) || void 0 === lY ? void 0 : lY[bY];
      if (!vY || !QY || 0 !== vY.buffer) return null;
      const qY = null !== (HY = vY.byteOffset) && void 0 !== HY ? HY : 0;
      return !DY(qY) || !DY(vY.byteLength) || qY + vY.byteLength > QY.byteLength ? null : QY.subarray(qY, qY + vY.byteLength)
    }

    function hY(YY, QY) {
      var bY, HY, vY;
      const qY = lY.q[QY.type],
        BY = lY.e[QY.componentType];
      if (!qY || !BY || !Number.isInteger(QY.count) || QY.count < 0) return !1;
      if (void 0 === QY.bufferView) return !0;
      const VY = null === (bY = YY.bufferViews) || void 0 === bY ? void 0 : bY[QY.bufferView],
        yY = null !== (HY = QY.byteOffset) && void 0 !== HY ? HY : 0;
      if (!VY || !DY(yY) || yY % BY !== 0) return !1;
      const pY = qY * BY,
        ZY = null !== (vY = VY.byteStride) && void 0 !== vY ? vY : pY;
      if (ZY < pY) return !1;
      return (0 === QY.count ? 0 : yY + ZY * (QY.count - 1) + pY) <= VY.byteLength
    }

    function wY(YY) {
      return YY > HY.fileBytes ? `is ${(YY/qY).toFixed(1)} MiB (the limit is ${HY.fileBytes/qY} MiB)` : null
    }

    function dY(YY, QY) {
      try {
        return function(YY, QY) {
          var bY, qY, ZY, xY, DY, wY, dY, gY, zY, iY, uY, OY, WY, tY, EY, UY, NY;
          const IY = Array.isArray(YY.extensionsUsed) && YY.extensionsUsed.includes("KHR_draco_mesh_compression");
          if (function(YY, QY) {
              var bY, lY;
              const {
                items: HY,
                perFile: qY,
                surfaces: BY,
                few: VY,
                bounds: yY,
                attributeMembers: pY
              } = vY;
              if (GY(YY.extensionsRequired, VY) || GY(YY.animations, 1 / 0) || GY(YY.skins, 1 / 0)) return !0;
              if (null !== (bY = YY.animations) && void 0 !== bY && bY.length || null !== (lY = YY.skins) && void 0 !== lY && lY.length) return !1;
              if ([
                  [YY.buffers, VY],
                  [YY.scenes, VY],
                  [YY.bufferViews, HY],
                  [YY.accessors, HY],
                  [YY.nodes, HY],
                  [YY.meshes, HY],
                  [YY.materials, BY],
                  [YY.textures, BY],
                  [YY.samplers, BY],
                  [YY.images, BY]
                ].some((YY => {
                  let [QY, bY] = YY;
                  return GY(QY, bY)
                }))) return !0;
              for (const vY of null !== (ZY = YY.accessors) && void 0 !== ZY ? ZY : []) {
                var ZY, fY, CY;
                if (Number.isInteger(vY.count) && (!Number.isSafeInteger(vY.count) || Object.is(vY.count, -0)) || GY(null !== (fY = vY.min) && void 0 !== fY ? fY : void 0, yY) || GY(null !== (CY = vY.max) && void 0 !== CY ? CY : void 0, yY)) return !0
              }
              for (const vY of null !== (oY = YY.scenes) && void 0 !== oY ? oY : []) {
                var oY;
                if (GY(vY.nodes, HY)) return !0
              }
              let FY = 0;
              for (const vY of null !== (xY = YY.nodes) && void 0 !== xY ? xY : []) {
                var xY, KY, eY;
                if (GY(vY.children, qY)) return !0;
                FY += null !== (KY = null === (eY = vY.children) || void 0 === eY ? void 0 : eY.length) && void 0 !== KY ? KY : 0
              }
              if (FY > qY) return !0;
              let DY = 0;
              for (const vY of null !== (LY = YY.meshes) && void 0 !== LY ? LY : []) {
                var LY;
                if (!Array.isArray(vY.primitives)) return !0;
                if (DY += vY.primitives.length, DY > qY) return !0;
                for (const YY of vY.primitives) {
                  var mY;
                  const bY = QY ? null === (mY = YY.extensions) || void 0 === mY ? void 0 : mY.KHR_draco_mesh_compression : void 0;
                  if (AY(YY.attributes, pY) || AY(null === bY || void 0 === bY ? void 0 : bY.attributes, pY)) return !0
                }
              }
              return !1
            }(YY, IY)) return BY;
          const sY = null === (bY = YY.asset) || void 0 === bY ? void 0 : bY.version;
          if ("string" !== typeof sY || !/^2\.\d+/.test(sY)) return `uses glTF version ${null!==sY&&void 0!==sY?sY:"(none)"}`;
          const nY = null === (qY = YY.asset) || void 0 === qY ? void 0 : qY.minVersion;
          if (void 0 !== nY && "2.0" !== nY) return `uses glTF version ${nY}`;
          for (const lY of null !== (MY = YY.extensionsRequired) && void 0 !== MY ? MY : []) {
            var MY;
            if (!yY.has(lY)) return `requires the glTF extension ${lY}`
          }
          if (null !== (ZY = YY.animations) && void 0 !== ZY && ZY.length) return "has animations";
          if (null !== (xY = YY.skins) && void 0 !== xY && xY.length) return "uses skins";
          const aY = null !== (DY = YY.buffers) && void 0 !== DY ? DY : [];
          for (const [lY, HY] of aY.entries()) {
            if (void 0 !== HY.uri) return VY;
            if (lY > 0 || !QY) return BY
          }
          for (const [lY, HY] of(null !== (XY = YY.bufferViews) && void 0 !== XY ? XY : []).entries()) {
            var XY;
            if (!cY(YY, QY, lY) || !jY(HY)) return BY
          }
          const TY = null !== (wY = YY.accessors) && void 0 !== wY ? wY : [];
          for (const lY of TY) {
            if (void 0 !== lY.sparse) return "uses sparse accessors";
            const QY = Number.isInteger(lY.count) ? KY(lY.count, HY.accessorElements, "elements in an accessor") : null;
            if (QY) return QY;
            if (!hY(YY, lY)) return BY
          }
          const RY = null !== (dY = YY.scenes) && void 0 !== dY ? dY : [];
          if (1 !== RY.length) return `has ${RY.length} scenes`;
          const SY = (0, lY.x)(YY);
          if (void 0 !== SY && 0 !== SY) return BY;
          const JY = null !== (gY = YY.nodes) && void 0 !== gY ? gY : [],
            kY = null !== (zY = YY.meshes) && void 0 !== zY ? zY : [],
            YQ = null !== (iY = YY.materials) && void 0 !== iY ? iY : [],
            QQ = null !== (uY = YY.textures) && void 0 !== uY ? uY : [],
            bQ = null !== (OY = YY.images) && void 0 !== OY ? OY : [],
            lQ = null !== (WY = null !== (tY = null !== (EY = KY(JY.length, HY.nodes, "nodes")) && void 0 !== EY ? EY : KY(kY.length, HY.meshes, "meshes")) && void 0 !== tY ? tY : KY(YQ.length, HY.materials, "materials")) && void 0 !== WY ? WY : KY(bQ.length, HY.images, "images");
          if (lQ) return lQ;
          const HQ = new Set;
          for (const lY of JY)
            for (const YY of null !== (vQ = lY.children) && void 0 !== vQ ? vQ : []) {
              var vQ;
              if (!eY(YY, JY.length) || HQ.has(YY)) return BY;
              HQ.add(YY)
            }
          const qQ = new Set,
            BQ = YY => {
              var QY;
              return !qQ.has(YY) && (qQ.add(YY), (null !== (QY = JY[YY].children) && void 0 !== QY ? QY : []).every(BQ))
            };
          for (const lY of null !== (VQ = RY[0].nodes) && void 0 !== VQ ? VQ : []) {
            var VQ;
            if (!eY(lY, JY.length) || HQ.has(lY) || !BQ(lY)) return BY
          }
          for (const lY of JY) {
            if (void 0 !== lY.matrix) return "uses node matrices";
            if (void 0 !== lY.skin) return "uses skins";
            if (void 0 !== lY.weights) return "uses morph targets";
            if (void 0 !== lY.mesh && !eY(lY.mesh, kY.length)) return BY;
            const YY = [
              [lY.translation, 3],
              [lY.rotation, 4],
              [lY.scale, 3]
            ];
            for (const [QY, bY] of YY)
              if (void 0 !== QY && (!Array.isArray(QY) || QY.length !== bY || !QY.every((YY => Number.isFinite(YY))))) return BY
          }
          let yQ = -1,
            pQ = 0,
            ZQ = 0,
            fQ = null;
          for (const HY of kY) {
            if (void 0 !== HY.weights) return "uses morph targets";
            if (0 === HY.primitives.length) return BY;
            for (const bY of HY.primitives) {
              var CQ, oQ;
              const HY = null !== (CQ = bY.mode) && void 0 !== CQ ? CQ : 4;
              var FQ;
              if (4 !== HY && 0 !== HY) return `uses ${null!==(FQ=oY[HY])&&void 0!==FQ?FQ:`mode ${HY}`} primitives`;
              if (void 0 !== bY.targets) return "uses morph targets";
              if (void 0 !== bY.material && !eY(bY.material, YQ.length)) return BY;
              const vY = IY ? null === (oQ = bY.extensions) || void 0 === oQ ? void 0 : oQ.KHR_draco_mesh_compression : void 0;
              if (vY) {
                if (4 !== HY) return "uses Draco-compressed points";
                if (!cY(YY, QY, vY.bufferView) || "object" !== typeof vY.attributes) return BY
              }
              const qY = bY.attributes;
              if ("object" !== typeof qY || null === qY) return BY;
              if (void 0 === qY.POSITION) return "has a primitive with no positions";
              if (!eY(qY.POSITION, TY.length)) return BY;
              const VY = TY[qY.POSITION].count;
              for (const [YY, QY] of Object.entries(qY)) {
                if (!eY(QY, TY.length)) return BY;
                if (/^(JOINTS|WEIGHTS)_\d+$/.test(YY)) return "uses skins";
                const bY = TY[QY],
                  lY = pY[YY];
                if (lY && (bY.componentType !== FY || bY.normalized || bY.type !== lY)) return `stores ${YY} as ${LY(bY)}`;
                const HY = fY[YY];
                if (HY && (bY.type !== HY.type || !HY.componentTypes.includes(bY.componentType) || bY.componentType === FY === !!bY.normalized)) return `stores ${YY} as ${LY(bY)}`;
                if (CY.has(YY) && bY.count !== VY) return "has vertex attributes of different lengths"
              }
              if (vY) {
                if (void 0 === bY.indices) return BY;
                for (const QY in vY.attributes)
                  if (CY.has(QY) && void 0 === qY[QY]) return BY;
                if (void 0 === vY.attributes.POSITION) return BY;
                const YY = eY(bY.indices, TY.length) ? TY[bY.indices].count : -1;
                if (0 === YY) return BY;
                if (-1 === yQ) yQ = vY.bufferView, pQ = VY, ZQ = YY;
                else {
                  fQ ??= new Map([
                    [yQ, [pQ, ZQ]]
                  ]);
                  const QY = fQ.get(vY.bufferView);
                  if (QY && (QY[0] !== VY || QY[1] !== YY)) return BY;
                  fQ.set(vY.bufferView, null !== QY && void 0 !== QY ? QY : [VY, YY])
                }
              }
              let yY = VY;
              if (void 0 !== bY.indices) {
                if (!eY(bY.indices, TY.length)) return BY;
                const YY = TY[bY.indices];
                if ("SCALAR" !== YY.type) return BY;
                if (5121 === YY.componentType) return "uses 8-bit indices";
                var xQ;
                if (5123 !== YY.componentType && 5125 !== YY.componentType) return `stores indices as ${null!==(xQ=lY.g[YY.componentType])&&void 0!==xQ?xQ:YY.componentType}`;
                if (!vY && void 0 === YY.bufferView) return BY;
                yY = YY.count
              }
              if (4 === HY && yY % 3 !== 0) return BY
            }
          }
          let KQ = 0,
            eQ = 0,
            DQ = 0;
          for (let lY = 0; lY < JY.length; lY++) {
            const YY = JY[lY].mesh;
            if (void 0 !== YY && qQ.has(lY))
              for (const QY of kY[YY].primitives) DQ++, KQ += TY[QY.attributes.POSITION].count, void 0 !== QY.indices && (eQ += TY[QY.indices].count)
          }
          const GQ = null !== (UY = null !== (NY = KY(KQ, HY.vertices, "vertices")) && void 0 !== NY ? NY : KY(eQ, HY.indices, "indices")) && void 0 !== UY ? UY : KY(DQ, HY.primitives, "primitives");
          if (GQ) return GQ;
          for (const lY of YQ) {
            var AQ, LQ;
            if (void 0 !== lY.emissiveTexture) return "uses an emissive texture";
            const QY = null !== (AQ = lY.alphaMode) && void 0 !== AQ ? AQ : "OPAQUE";
            if ("OPAQUE" !== QY && "MASK" !== QY && "BLEND" !== QY) return BY;
            const bY = null === (LQ = lY.pbrMetallicRoughness) || void 0 === LQ ? void 0 : LQ.baseColorTexture;
            if (bY) {
              var mQ, PQ, rQ, jQ, cQ;
              const QY = null !== (mQ = YY.extensionsUsed) && void 0 !== mQ && mQ.includes("KHR_texture_transform") ? null === (PQ = bY.extensions) || void 0 === PQ ? void 0 : PQ.KHR_texture_transform : void 0;
              if (0 !== (null !== (rQ = bY.texCoord) && void 0 !== rQ ? rQ : 0) || 0 !== (null !== (jQ = null === QY || void 0 === QY ? void 0 : QY.texCoord) && void 0 !== jQ ? jQ : 0)) return "uses a second UV set";
              const lY = QQ[bY.index];
              if (!lY || !eY(lY.source, bQ.length) || void 0 !== lY.sampler && !eY(lY.sampler, null === (cQ = YY.samplers) || void 0 === cQ ? void 0 : cQ.length)) return BY
            }
          }
          for (const lY of bQ) {
            if (void 0 !== lY.uri) return VY;
            if (void 0 === lY.bufferView) return BY;
            const bY = cY(YY, QY, lY.bufferView);
            if (!bY) return BY;
            if ("image/png" !== lY.mimeType) {
              var hQ, wQ, dQ;
              return `has ${rY(null!==(hQ=null!==(wQ={"image/jpeg":"JPEG","image/webp":"WebP","image/ktx2":"KTX2"}[null!==(dQ=lY.mimeType)&&void 0!==dQ?dQ:""])&&void 0!==wQ?wQ:lY.mimeType)&&void 0!==hQ?hQ:"untyped")} image`
            }
            if (!PY(bY)) return `has ${rY(mY(bY))} image`;
            const vY = new DataView(bY.buffer, bY.byteOffset, bY.byteLength),
              qY = vY.getUint32(16),
              yY = vY.getUint32(20);
            if (qY > HY.imageSide || yY > HY.imageSide) return `has a ${qY} \xd7 ${yY} image (the limit is ${HY.imageSide})`
          }
          return null
        }(YY, QY)
      } catch {
        return BY
      }
    }

    function gY(YY) {
      const QY = wY(YY.byteLength);
      if (QY) return QY;
      try {
        const {
          json: QY,
          bin: bY
        } = (0, lY.A)(YY);
        return dY(QY, bY)
      } catch (bY) {
        if (bY instanceof lY.o) return bY.reason;
        throw bY
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);