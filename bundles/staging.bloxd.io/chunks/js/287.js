export const id = 287;
export const ids = [287];
export const modules = {
  38456: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => sO,
      f: () => jO,
      g: () => mO
    });
    var kO = EO(38462);
    const LO = {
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
      zO = {
        items: 1024,
        perFile: 1024,
        surfaces: 256,
        few: 64,
        bounds: 16,
        attributeMembers: 32
      },
      nO = 1048576,
      dO = "is not a binary glTF 2.0 file",
      BO = "loads data from outside the file",
      HO = new Set(["KHR_draco_mesh_compression", "KHR_materials_unlit", "KHR_texture_transform", "KHR_materials_specular", "KHR_materials_ior", "KHR_materials_anisotropy"]),
      QO = {
        POSITION: "VEC3",
        NORMAL: "VEC3",
        TEXCOORD_0: "VEC2",
        COLOR_0: "VEC4"
      },
      hO = {
        type: "VEC2",
        componentTypes: [5126, 5121, 5123]
      },
      VO = {
        TANGENT: {
          type: "VEC4",
          componentTypes: [5126]
        },
        TEXCOORD_1: hO,
        TEXCOORD_2: hO,
        TEXCOORD_3: hO,
        TEXCOORD_4: hO,
        TEXCOORD_5: hO
      },
      tO = new Set(kO.g.map((OO => {
        let [yO] = OO;
        return yO
      }))),
      gO = {
        1: "line",
        2: "line loop",
        3: "line strip",
        5: "triangle strip",
        6: "triangle fan"
      },
      wO = 5126;

    function bO(OO) {
      return OO.toLocaleString("en-US")
    }

    function DO(OO, yO, EO) {
      return OO > yO ? `has ${bO(OO)} ${EO} (the limit is ${bO(yO)})` : null
    }

    function UO(OO, yO) {
      return Number.isInteger(OO) && OO >= 0 && OO < (null !== yO && void 0 !== yO ? yO : 0)
    }

    function RO(OO) {
      return Number.isInteger(OO) && OO >= 0
    }

    function KO(OO, yO) {
      return void 0 !== OO && (!Array.isArray(OO) || OO.length > yO)
    }

    function cO(OO, yO) {
      return "object" === typeof OO && null !== OO && Object.keys(OO).length > yO
    }

    function FO(OO) {
      var yO;
      return `${OO.normalized?"normalized ":""}${null!==(yO=kO.f[OO.componentType])&&void 0!==yO?yO:OO.componentType} ${OO.type}`
    }

    function fO(OO) {
      const yO = yO => {
        var EO;
        return null !== (EO = OO[yO]) && void 0 !== EO ? EO : -1
      };
      return 255 === yO(0) && 216 === yO(1) ? "JPEG" : 82 === yO(0) && 73 === yO(1) && 87 === yO(8) && 69 === yO(9) ? "WebP" : 171 === yO(0) && 75 === yO(1) && 84 === yO(2) && 88 === yO(3) ? "KTX2" : "non-PNG"
    }

    function GO(OO) {
      return OO.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((yO, EO) => OO[EO] === yO)) && 73 === OO[12] && 72 === OO[13] && 68 === OO[14] && 82 === OO[15]
    }

    function ZO(OO) {
      return /^[aeiou]/i.test(OO) ? `an ${OO}` : `a ${OO}`
    }

    function vO(OO) {
      const yO = OO.byteStride;
      return void 0 === yO || Number.isInteger(yO) && yO >= 4 && yO <= 252 && yO % 4 === 0
    }

    function JO(OO, yO, EO) {
      var kO, LO;
      const zO = null === (kO = OO.bufferViews) || void 0 === kO ? void 0 : kO[EO];
      if (!zO || !yO || 0 !== zO.buffer) return null;
      const nO = null !== (LO = zO.byteOffset) && void 0 !== LO ? LO : 0;
      return !RO(nO) || !RO(zO.byteLength) || nO + zO.byteLength > yO.byteLength ? null : yO.subarray(nO, nO + zO.byteLength)
    }

    function pO(OO, yO) {
      var EO, LO, zO;
      const nO = kO.r[yO.type],
        dO = kO.b[yO.componentType];
      if (!nO || !dO || !Number.isInteger(yO.count) || yO.count < 0) return !1;
      if (void 0 === yO.bufferView) return !0;
      const BO = null === (EO = OO.bufferViews) || void 0 === EO ? void 0 : EO[yO.bufferView],
        HO = null !== (LO = yO.byteOffset) && void 0 !== LO ? LO : 0;
      if (!BO || !RO(HO) || HO % dO !== 0) return !1;
      const QO = nO * dO,
        hO = null !== (zO = BO.byteStride) && void 0 !== zO ? zO : QO;
      if (hO < QO) return !1;
      return (0 === yO.count ? 0 : HO + hO * (yO.count - 1) + QO) <= BO.byteLength
    }

    function mO(OO) {
      return OO > LO.fileBytes ? `is ${(OO/nO).toFixed(1)} MiB (the limit is ${LO.fileBytes/nO} MiB)` : null
    }

    function jO(OO, yO) {
      try {
        return function(OO, yO) {
          var EO, nO, hO, bO, RO, mO, jO, sO, oO, iO, lO, TO, uO, qO, xO, NO, IO;
          const YO = Array.isArray(OO.extensionsUsed) && OO.extensionsUsed.includes("KHR_draco_mesh_compression");
          if (function(OO, yO) {
              var EO, kO;
              const {
                items: LO,
                perFile: nO,
                surfaces: dO,
                few: BO,
                bounds: HO,
                attributeMembers: QO
              } = zO;
              if (KO(OO.extensionsRequired, BO) || KO(OO.animations, 1 / 0) || KO(OO.skins, 1 / 0)) return !0;
              if (null !== (EO = OO.animations) && void 0 !== EO && EO.length || null !== (kO = OO.skins) && void 0 !== kO && kO.length) return !1;
              if ([
                  [OO.buffers, BO],
                  [OO.scenes, BO],
                  [OO.bufferViews, LO],
                  [OO.accessors, LO],
                  [OO.nodes, LO],
                  [OO.meshes, LO],
                  [OO.materials, dO],
                  [OO.textures, dO],
                  [OO.samplers, dO],
                  [OO.images, dO]
                ].some((OO => {
                  let [yO, EO] = OO;
                  return KO(yO, EO)
                }))) return !0;
              for (const zO of null !== (hO = OO.accessors) && void 0 !== hO ? hO : []) {
                var hO, VO, tO;
                if (Number.isInteger(zO.count) && (!Number.isSafeInteger(zO.count) || Object.is(zO.count, -0)) || KO(null !== (VO = zO.min) && void 0 !== VO ? VO : void 0, HO) || KO(null !== (tO = zO.max) && void 0 !== tO ? tO : void 0, HO)) return !0
              }
              for (const zO of null !== (gO = OO.scenes) && void 0 !== gO ? gO : []) {
                var gO;
                if (KO(zO.nodes, LO)) return !0
              }
              let wO = 0;
              for (const zO of null !== (bO = OO.nodes) && void 0 !== bO ? bO : []) {
                var bO, DO, UO;
                if (KO(zO.children, nO)) return !0;
                wO += null !== (DO = null === (UO = zO.children) || void 0 === UO ? void 0 : UO.length) && void 0 !== DO ? DO : 0
              }
              if (wO > nO) return !0;
              let RO = 0;
              for (const zO of null !== (FO = OO.meshes) && void 0 !== FO ? FO : []) {
                var FO;
                if (!Array.isArray(zO.primitives)) return !0;
                if (RO += zO.primitives.length, RO > nO) return !0;
                for (const OO of zO.primitives) {
                  var fO;
                  const EO = yO ? null === (fO = OO.extensions) || void 0 === fO ? void 0 : fO.KHR_draco_mesh_compression : void 0;
                  if (cO(OO.attributes, QO) || cO(null === EO || void 0 === EO ? void 0 : EO.attributes, QO)) return !0
                }
              }
              return !1
            }(OO, YO)) return dO;
          const XO = null === (EO = OO.asset) || void 0 === EO ? void 0 : EO.version;
          if ("string" !== typeof XO || !/^2\.\d+/.test(XO)) return `uses glTF version ${null!==XO&&void 0!==XO?XO:"(none)"}`;
          const aO = null === (nO = OO.asset) || void 0 === nO ? void 0 : nO.minVersion;
          if (void 0 !== aO && "2.0" !== aO) return `uses glTF version ${aO}`;
          for (const kO of null !== (CO = OO.extensionsRequired) && void 0 !== CO ? CO : []) {
            var CO;
            if (!HO.has(kO)) return `requires the glTF extension ${kO}`
          }
          if (null !== (hO = OO.animations) && void 0 !== hO && hO.length) return "has animations";
          if (null !== (bO = OO.skins) && void 0 !== bO && bO.length) return "uses skins";
          const PO = null !== (RO = OO.buffers) && void 0 !== RO ? RO : [];
          for (const [kO, LO] of PO.entries()) {
            if (void 0 !== LO.uri) return BO;
            if (kO > 0 || !yO) return dO
          }
          for (const [kO, LO] of(null !== (rO = OO.bufferViews) && void 0 !== rO ? rO : []).entries()) {
            var rO;
            if (!JO(OO, yO, kO) || !vO(LO)) return dO
          }
          const WO = null !== (mO = OO.accessors) && void 0 !== mO ? mO : [];
          for (const kO of WO) {
            if (void 0 !== kO.sparse) return "uses sparse accessors";
            const yO = Number.isInteger(kO.count) ? DO(kO.count, LO.accessorElements, "elements in an accessor") : null;
            if (yO) return yO;
            if (!pO(OO, kO)) return dO
          }
          const AO = null !== (jO = OO.scenes) && void 0 !== jO ? jO : [];
          if (1 !== AO.length) return `has ${AO.length} scenes`;
          const eO = (0, kO.y)(OO);
          if (void 0 !== eO && 0 !== eO) return dO;
          const SO = null !== (sO = OO.nodes) && void 0 !== sO ? sO : [],
            MO = null !== (oO = OO.meshes) && void 0 !== oO ? oO : [],
            Oy = null !== (iO = OO.materials) && void 0 !== iO ? iO : [],
            yy = null !== (lO = OO.textures) && void 0 !== lO ? lO : [],
            Ey = null !== (TO = OO.images) && void 0 !== TO ? TO : [],
            ky = null !== (uO = null !== (qO = null !== (xO = DO(SO.length, LO.nodes, "nodes")) && void 0 !== xO ? xO : DO(MO.length, LO.meshes, "meshes")) && void 0 !== qO ? qO : DO(Oy.length, LO.materials, "materials")) && void 0 !== uO ? uO : DO(Ey.length, LO.images, "images");
          if (ky) return ky;
          const Ly = new Set;
          for (const kO of SO)
            for (const OO of null !== (zy = kO.children) && void 0 !== zy ? zy : []) {
              var zy;
              if (!UO(OO, SO.length) || Ly.has(OO)) return dO;
              Ly.add(OO)
            }
          const ny = new Set,
            dy = OO => {
              var yO;
              return !ny.has(OO) && (ny.add(OO), (null !== (yO = SO[OO].children) && void 0 !== yO ? yO : []).every(dy))
            };
          for (const kO of null !== (By = AO[0].nodes) && void 0 !== By ? By : []) {
            var By;
            if (!UO(kO, SO.length) || Ly.has(kO) || !dy(kO)) return dO
          }
          for (const kO of SO) {
            if (void 0 !== kO.matrix) return "uses node matrices";
            if (void 0 !== kO.skin) return "uses skins";
            if (void 0 !== kO.weights) return "uses morph targets";
            if (void 0 !== kO.mesh && !UO(kO.mesh, MO.length)) return dO;
            const OO = [
              [kO.translation, 3],
              [kO.rotation, 4],
              [kO.scale, 3]
            ];
            for (const [yO, EO] of OO)
              if (void 0 !== yO && (!Array.isArray(yO) || yO.length !== EO || !yO.every((OO => Number.isFinite(OO))))) return dO
          }
          let Hy = -1,
            Qy = 0,
            hy = 0,
            Vy = null;
          for (const LO of MO) {
            if (void 0 !== LO.weights) return "uses morph targets";
            if (0 === LO.primitives.length) return dO;
            for (const EO of LO.primitives) {
              var ty, gy;
              const LO = null !== (ty = EO.mode) && void 0 !== ty ? ty : 4;
              var wy;
              if (4 !== LO && 0 !== LO) return `uses ${null!==(wy=gO[LO])&&void 0!==wy?wy:`mode ${LO}`} primitives`;
              if (void 0 !== EO.targets) return "uses morph targets";
              if (void 0 !== EO.material && !UO(EO.material, Oy.length)) return dO;
              const zO = YO ? null === (gy = EO.extensions) || void 0 === gy ? void 0 : gy.KHR_draco_mesh_compression : void 0;
              if (zO) {
                if (4 !== LO) return "uses Draco-compressed points";
                if (!JO(OO, yO, zO.bufferView) || "object" !== typeof zO.attributes) return dO
              }
              const nO = EO.attributes;
              if ("object" !== typeof nO || null === nO) return dO;
              if (void 0 === nO.POSITION) return "has a primitive with no positions";
              if (!UO(nO.POSITION, WO.length)) return dO;
              const BO = WO[nO.POSITION].count;
              for (const [OO, yO] of Object.entries(nO)) {
                if (!UO(yO, WO.length)) return dO;
                if (/^(JOINTS|WEIGHTS)_\d+$/.test(OO)) return "uses skins";
                const EO = WO[yO],
                  kO = QO[OO];
                if (kO && (EO.componentType !== wO || EO.normalized || EO.type !== kO)) return `stores ${OO} as ${FO(EO)}`;
                const LO = VO[OO];
                if (LO && (EO.type !== LO.type || !LO.componentTypes.includes(EO.componentType) || EO.componentType === wO === !!EO.normalized)) return `stores ${OO} as ${FO(EO)}`;
                if (tO.has(OO) && EO.count !== BO) return "has vertex attributes of different lengths"
              }
              if (zO) {
                if (void 0 === EO.indices) return dO;
                for (const yO in zO.attributes)
                  if (tO.has(yO) && void 0 === nO[yO]) return dO;
                if (void 0 === zO.attributes.POSITION) return dO;
                const OO = UO(EO.indices, WO.length) ? WO[EO.indices].count : -1;
                if (0 === OO) return dO;
                if (-1 === Hy) Hy = zO.bufferView, Qy = BO, hy = OO;
                else {
                  Vy ??= new Map([
                    [Hy, [Qy, hy]]
                  ]);
                  const yO = Vy.get(zO.bufferView);
                  if (yO && (yO[0] !== BO || yO[1] !== OO)) return dO;
                  Vy.set(zO.bufferView, null !== yO && void 0 !== yO ? yO : [BO, OO])
                }
              }
              let HO = BO;
              if (void 0 !== EO.indices) {
                if (!UO(EO.indices, WO.length)) return dO;
                const OO = WO[EO.indices];
                if ("SCALAR" !== OO.type) return dO;
                if (5121 === OO.componentType) return "uses 8-bit indices";
                var by;
                if (5123 !== OO.componentType && 5125 !== OO.componentType) return `stores indices as ${null!==(by=kO.f[OO.componentType])&&void 0!==by?by:OO.componentType}`;
                if (!zO && void 0 === OO.bufferView) return dO;
                HO = OO.count
              }
              if (4 === LO && HO % 3 !== 0) return dO
            }
          }
          let Dy = 0,
            Uy = 0,
            Ry = 0;
          for (let kO = 0; kO < SO.length; kO++) {
            const OO = SO[kO].mesh;
            if (void 0 !== OO && ny.has(kO))
              for (const yO of MO[OO].primitives) Ry++, Dy += WO[yO.attributes.POSITION].count, void 0 !== yO.indices && (Uy += WO[yO.indices].count)
          }
          const Ky = null !== (NO = null !== (IO = DO(Dy, LO.vertices, "vertices")) && void 0 !== IO ? IO : DO(Uy, LO.indices, "indices")) && void 0 !== NO ? NO : DO(Ry, LO.primitives, "primitives");
          if (Ky) return Ky;
          for (const kO of Oy) {
            var cy, Fy;
            if (void 0 !== kO.emissiveTexture) return "uses an emissive texture";
            const yO = null !== (cy = kO.alphaMode) && void 0 !== cy ? cy : "OPAQUE";
            if ("OPAQUE" !== yO && "MASK" !== yO && "BLEND" !== yO) return dO;
            const EO = null === (Fy = kO.pbrMetallicRoughness) || void 0 === Fy ? void 0 : Fy.baseColorTexture;
            if (EO) {
              var fy, Gy, Zy, vy, Jy;
              const yO = null !== (fy = OO.extensionsUsed) && void 0 !== fy && fy.includes("KHR_texture_transform") ? null === (Gy = EO.extensions) || void 0 === Gy ? void 0 : Gy.KHR_texture_transform : void 0;
              if (0 !== (null !== (Zy = EO.texCoord) && void 0 !== Zy ? Zy : 0) || 0 !== (null !== (vy = null === yO || void 0 === yO ? void 0 : yO.texCoord) && void 0 !== vy ? vy : 0)) return "uses a second UV set";
              const kO = yy[EO.index];
              if (!kO || !UO(kO.source, Ey.length) || void 0 !== kO.sampler && !UO(kO.sampler, null === (Jy = OO.samplers) || void 0 === Jy ? void 0 : Jy.length)) return dO
            }
          }
          for (const kO of Ey) {
            if (void 0 !== kO.uri) return BO;
            if (void 0 === kO.bufferView) return dO;
            const EO = JO(OO, yO, kO.bufferView);
            if (!EO) return dO;
            if ("image/png" !== kO.mimeType) {
              var py, my, jy;
              return `has ${ZO(null!==(py=null!==(my={"image/jpeg":"JPEG","image/webp":"WebP","image/ktx2":"KTX2"}[null!==(jy=kO.mimeType)&&void 0!==jy?jy:""])&&void 0!==my?my:kO.mimeType)&&void 0!==py?py:"untyped")} image`
            }
            if (!GO(EO)) return `has ${ZO(fO(EO))} image`;
            const zO = new DataView(EO.buffer, EO.byteOffset, EO.byteLength),
              nO = zO.getUint32(16),
              HO = zO.getUint32(20);
            if (nO > LO.imageSide || HO > LO.imageSide) return `has a ${nO} \xd7 ${HO} image (the limit is ${LO.imageSide})`
          }
          return null
        }(OO, yO)
      } catch {
        return dO
      }
    }

    function sO(OO) {
      const yO = mO(OO.byteLength);
      if (yO) return yO;
      try {
        const {
          json: yO,
          bin: EO
        } = (0, kO.C)(OO);
        return jO(yO, EO)
      } catch (EO) {
        if (EO instanceof kO.o) return EO.reason;
        throw EO
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);