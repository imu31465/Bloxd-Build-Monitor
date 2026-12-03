export const id = 258;
export const ids = [258];
export const modules = {
  36972: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => SU,
      g: () => JU,
      j: () => zU
    });
    var tU = FU(36975);
    const aU = {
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
      gU = {
        items: 1024,
        perFile: 1024,
        surfaces: 256,
        few: 64,
        bounds: 16,
        attributeMembers: 32
      },
      pU = 1048576,
      nU = "is not a binary glTF 2.0 file",
      NU = "loads data from outside the file",
      dU = new Set(["KHR_draco_mesh_compression", "KHR_materials_unlit", "KHR_texture_transform", "KHR_materials_specular", "KHR_materials_ior", "KHR_materials_anisotropy"]),
      AU = {
        POSITION: "VEC3",
        NORMAL: "VEC3",
        TEXCOORD_0: "VEC2",
        COLOR_0: "VEC4"
      },
      oU = {
        type: "VEC2",
        componentTypes: [5126, 5121, 5123]
      },
      WU = {
        TANGENT: {
          type: "VEC4",
          componentTypes: [5126]
        },
        TEXCOORD_1: oU,
        TEXCOORD_2: oU,
        TEXCOORD_3: oU,
        TEXCOORD_4: oU,
        TEXCOORD_5: oU
      },
      KU = new Set(tU.f.map((UU => {
        let [uU] = UU;
        return uU
      }))),
      xU = {
        1: "line",
        2: "line loop",
        3: "line strip",
        5: "triangle strip",
        6: "triangle fan"
      },
      LU = 5126;

    function eU(UU) {
      return UU.toLocaleString("en-US")
    }

    function bU(UU, uU, FU) {
      return UU > uU ? `has ${eU(UU)} ${FU} (the limit is ${eU(uU)})` : null
    }

    function qU(UU, uU) {
      return Number.isInteger(UU) && UU >= 0 && UU < (null !== uU && void 0 !== uU ? uU : 0)
    }

    function CU(UU) {
      return Number.isInteger(UU) && UU >= 0
    }

    function vU(UU, uU) {
      return void 0 !== UU && (!Array.isArray(UU) || UU.length > uU)
    }

    function iU(UU, uU) {
      return "object" === typeof UU && null !== UU && Object.keys(UU).length > uU
    }

    function sU(UU) {
      var uU;
      return `${UU.normalized?"normalized ":""}${null!==(uU=tU.e[UU.componentType])&&void 0!==uU?uU:UU.componentType} ${UU.type}`
    }

    function GU(UU) {
      const uU = uU => {
        var FU;
        return null !== (FU = UU[uU]) && void 0 !== FU ? FU : -1
      };
      return 255 === uU(0) && 216 === uU(1) ? "JPEG" : 82 === uU(0) && 73 === uU(1) && 87 === uU(8) && 69 === uU(9) ? "WebP" : 171 === uU(0) && 75 === uU(1) && 84 === uU(2) && 88 === uU(3) ? "KTX2" : "non-PNG"
    }

    function PU(UU) {
      return UU.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((uU, FU) => UU[FU] === uU)) && 73 === UU[12] && 72 === UU[13] && 68 === UU[14] && 82 === UU[15]
    }

    function hU(UU) {
      return /^[aeiou]/i.test(UU) ? `an ${UU}` : `a ${UU}`
    }

    function EU(UU) {
      const uU = UU.byteStride;
      return void 0 === uU || Number.isInteger(uU) && uU >= 4 && uU <= 252 && uU % 4 === 0
    }

    function yU(UU, uU, FU) {
      var tU, aU;
      const gU = null === (tU = UU.bufferViews) || void 0 === tU ? void 0 : tU[FU];
      if (!gU || !uU || 0 !== gU.buffer) return null;
      const pU = null !== (aU = gU.byteOffset) && void 0 !== aU ? aU : 0;
      return !CU(pU) || !CU(gU.byteLength) || pU + gU.byteLength > uU.byteLength ? null : uU.subarray(pU, pU + gU.byteLength)
    }

    function cU(UU, uU) {
      var FU, aU, gU;
      const pU = tU.k[uU.type],
        nU = tU.d[uU.componentType];
      if (!pU || !nU || !Number.isInteger(uU.count) || uU.count < 0) return !1;
      if (void 0 === uU.bufferView) return !0;
      const NU = null === (FU = UU.bufferViews) || void 0 === FU ? void 0 : FU[uU.bufferView],
        dU = null !== (aU = uU.byteOffset) && void 0 !== aU ? aU : 0;
      if (!NU || !CU(dU) || dU % nU !== 0) return !1;
      const AU = pU * nU,
        oU = null !== (gU = NU.byteStride) && void 0 !== gU ? gU : AU;
      if (oU < AU) return !1;
      return (0 === uU.count ? 0 : dU + oU * (uU.count - 1) + AU) <= NU.byteLength
    }

    function zU(UU) {
      return UU > aU.fileBytes ? `is ${(UU/pU).toFixed(1)} MiB (the limit is ${aU.fileBytes/pU} MiB)` : null
    }

    function JU(UU, uU) {
      try {
        return function(UU, uU) {
          var FU, pU, oU, eU, CU, zU, JU, SU, ZU, jU, QU, rU, IU, kU, BU, MU, XU;
          const RU = Array.isArray(UU.extensionsUsed) && UU.extensionsUsed.includes("KHR_draco_mesh_compression");
          if (function(UU, uU) {
              var FU, tU;
              const {
                items: aU,
                perFile: pU,
                surfaces: nU,
                few: NU,
                bounds: dU,
                attributeMembers: AU
              } = gU;
              if (vU(UU.extensionsRequired, NU) || vU(UU.animations, 1 / 0) || vU(UU.skins, 1 / 0)) return !0;
              if (null !== (FU = UU.animations) && void 0 !== FU && FU.length || null !== (tU = UU.skins) && void 0 !== tU && tU.length) return !1;
              if ([
                  [UU.buffers, NU],
                  [UU.scenes, NU],
                  [UU.bufferViews, aU],
                  [UU.accessors, aU],
                  [UU.nodes, aU],
                  [UU.meshes, aU],
                  [UU.materials, nU],
                  [UU.textures, nU],
                  [UU.samplers, nU],
                  [UU.images, nU]
                ].some((UU => {
                  let [uU, FU] = UU;
                  return vU(uU, FU)
                }))) return !0;
              for (const gU of null !== (oU = UU.accessors) && void 0 !== oU ? oU : []) {
                var oU, WU, KU;
                if (Number.isInteger(gU.count) && (!Number.isSafeInteger(gU.count) || Object.is(gU.count, -0)) || vU(null !== (WU = gU.min) && void 0 !== WU ? WU : void 0, dU) || vU(null !== (KU = gU.max) && void 0 !== KU ? KU : void 0, dU)) return !0
              }
              for (const gU of null !== (xU = UU.scenes) && void 0 !== xU ? xU : []) {
                var xU;
                if (vU(gU.nodes, aU)) return !0
              }
              let LU = 0;
              for (const gU of null !== (eU = UU.nodes) && void 0 !== eU ? eU : []) {
                var eU, bU, qU;
                if (vU(gU.children, pU)) return !0;
                LU += null !== (bU = null === (qU = gU.children) || void 0 === qU ? void 0 : qU.length) && void 0 !== bU ? bU : 0
              }
              if (LU > pU) return !0;
              let CU = 0;
              for (const gU of null !== (sU = UU.meshes) && void 0 !== sU ? sU : []) {
                var sU;
                if (!Array.isArray(gU.primitives)) return !0;
                if (CU += gU.primitives.length, CU > pU) return !0;
                for (const UU of gU.primitives) {
                  var GU;
                  const FU = uU ? null === (GU = UU.extensions) || void 0 === GU ? void 0 : GU.KHR_draco_mesh_compression : void 0;
                  if (iU(UU.attributes, AU) || iU(null === FU || void 0 === FU ? void 0 : FU.attributes, AU)) return !0
                }
              }
              return !1
            }(UU, RU)) return nU;
          const fU = null === (FU = UU.asset) || void 0 === FU ? void 0 : FU.version;
          if ("string" !== typeof fU || !/^2\.\d+/.test(fU)) return `uses glTF version ${null!==fU&&void 0!==fU?fU:"(none)"}`;
          const lU = null === (pU = UU.asset) || void 0 === pU ? void 0 : pU.minVersion;
          if (void 0 !== lU && "2.0" !== lU) return `uses glTF version ${lU}`;
          for (const tU of null !== (OU = UU.extensionsRequired) && void 0 !== OU ? OU : []) {
            var OU;
            if (!dU.has(tU)) return `requires the glTF extension ${tU}`
          }
          if (null !== (oU = UU.animations) && void 0 !== oU && oU.length) return "has animations";
          if (null !== (eU = UU.skins) && void 0 !== eU && eU.length) return "uses skins";
          const TU = null !== (CU = UU.buffers) && void 0 !== CU ? CU : [];
          for (const [tU, aU] of TU.entries()) {
            if (void 0 !== aU.uri) return NU;
            if (tU > 0 || !uU) return nU
          }
          for (const [tU, aU] of(null !== (HU = UU.bufferViews) && void 0 !== HU ? HU : []).entries()) {
            var HU;
            if (!yU(UU, uU, tU) || !EU(aU)) return nU
          }
          const mU = null !== (zU = UU.accessors) && void 0 !== zU ? zU : [];
          for (const tU of mU) {
            if (void 0 !== tU.sparse) return "uses sparse accessors";
            const uU = Number.isInteger(tU.count) ? bU(tU.count, aU.accessorElements, "elements in an accessor") : null;
            if (uU) return uU;
            if (!cU(UU, tU)) return nU
          }
          const wU = null !== (JU = UU.scenes) && void 0 !== JU ? JU : [];
          if (1 !== wU.length) return `has ${wU.length} scenes`;
          const YU = (0, tU.s)(UU);
          if (void 0 !== YU && 0 !== YU) return nU;
          const VU = null !== (SU = UU.nodes) && void 0 !== SU ? SU : [],
            DU = null !== (ZU = UU.meshes) && void 0 !== ZU ? ZU : [],
            Uu = null !== (jU = UU.materials) && void 0 !== jU ? jU : [],
            uu = null !== (QU = UU.textures) && void 0 !== QU ? QU : [],
            Fu = null !== (rU = UU.images) && void 0 !== rU ? rU : [],
            tu = null !== (IU = null !== (kU = null !== (BU = bU(VU.length, aU.nodes, "nodes")) && void 0 !== BU ? BU : bU(DU.length, aU.meshes, "meshes")) && void 0 !== kU ? kU : bU(Uu.length, aU.materials, "materials")) && void 0 !== IU ? IU : bU(Fu.length, aU.images, "images");
          if (tu) return tu;
          const au = new Set;
          for (const tU of VU)
            for (const UU of null !== (gu = tU.children) && void 0 !== gu ? gu : []) {
              var gu;
              if (!qU(UU, VU.length) || au.has(UU)) return nU;
              au.add(UU)
            }
          const pu = new Set,
            nu = UU => {
              var uU;
              return !pu.has(UU) && (pu.add(UU), (null !== (uU = VU[UU].children) && void 0 !== uU ? uU : []).every(nu))
            };
          for (const tU of null !== (Nu = wU[0].nodes) && void 0 !== Nu ? Nu : []) {
            var Nu;
            if (!qU(tU, VU.length) || au.has(tU) || !nu(tU)) return nU
          }
          for (const tU of VU) {
            if (void 0 !== tU.matrix) return "uses node matrices";
            if (void 0 !== tU.skin) return "uses skins";
            if (void 0 !== tU.weights) return "uses morph targets";
            if (void 0 !== tU.mesh && !qU(tU.mesh, DU.length)) return nU;
            const UU = [
              [tU.translation, 3],
              [tU.rotation, 4],
              [tU.scale, 3]
            ];
            for (const [uU, FU] of UU)
              if (void 0 !== uU && (!Array.isArray(uU) || uU.length !== FU || !uU.every((UU => Number.isFinite(UU))))) return nU
          }
          let du = -1,
            Au = 0,
            ou = 0,
            Wu = null;
          for (const aU of DU) {
            if (void 0 !== aU.weights) return "uses morph targets";
            if (0 === aU.primitives.length) return nU;
            for (const FU of aU.primitives) {
              var Ku, xu;
              const aU = null !== (Ku = FU.mode) && void 0 !== Ku ? Ku : 4;
              var Lu;
              if (4 !== aU && 0 !== aU) return `uses ${null!==(Lu=xU[aU])&&void 0!==Lu?Lu:`mode ${aU}`} primitives`;
              if (void 0 !== FU.targets) return "uses morph targets";
              if (void 0 !== FU.material && !qU(FU.material, Uu.length)) return nU;
              const gU = RU ? null === (xu = FU.extensions) || void 0 === xu ? void 0 : xu.KHR_draco_mesh_compression : void 0;
              if (gU) {
                if (4 !== aU) return "uses Draco-compressed points";
                if (!yU(UU, uU, gU.bufferView) || "object" !== typeof gU.attributes) return nU
              }
              const pU = FU.attributes;
              if ("object" !== typeof pU || null === pU) return nU;
              if (void 0 === pU.POSITION) return "has a primitive with no positions";
              if (!qU(pU.POSITION, mU.length)) return nU;
              const NU = mU[pU.POSITION].count;
              for (const [UU, uU] of Object.entries(pU)) {
                if (!qU(uU, mU.length)) return nU;
                if (/^(JOINTS|WEIGHTS)_\d+$/.test(UU)) return "uses skins";
                const FU = mU[uU],
                  tU = AU[UU];
                if (tU && (FU.componentType !== LU || FU.normalized || FU.type !== tU)) return `stores ${UU} as ${sU(FU)}`;
                const aU = WU[UU];
                if (aU && (FU.type !== aU.type || !aU.componentTypes.includes(FU.componentType) || FU.componentType === LU === !!FU.normalized)) return `stores ${UU} as ${sU(FU)}`;
                if (KU.has(UU) && FU.count !== NU) return "has vertex attributes of different lengths"
              }
              if (gU) {
                if (void 0 === FU.indices) return nU;
                for (const uU in gU.attributes)
                  if (KU.has(uU) && void 0 === pU[uU]) return nU;
                if (void 0 === gU.attributes.POSITION) return nU;
                const UU = qU(FU.indices, mU.length) ? mU[FU.indices].count : -1;
                if (0 === UU) return nU;
                if (-1 === du) du = gU.bufferView, Au = NU, ou = UU;
                else {
                  Wu ??= new Map([
                    [du, [Au, ou]]
                  ]);
                  const uU = Wu.get(gU.bufferView);
                  if (uU && (uU[0] !== NU || uU[1] !== UU)) return nU;
                  Wu.set(gU.bufferView, null !== uU && void 0 !== uU ? uU : [NU, UU])
                }
              }
              let dU = NU;
              if (void 0 !== FU.indices) {
                if (!qU(FU.indices, mU.length)) return nU;
                const UU = mU[FU.indices];
                if ("SCALAR" !== UU.type) return nU;
                if (5121 === UU.componentType) return "uses 8-bit indices";
                var eu;
                if (5123 !== UU.componentType && 5125 !== UU.componentType) return `stores indices as ${null!==(eu=tU.e[UU.componentType])&&void 0!==eu?eu:UU.componentType}`;
                if (!gU && void 0 === UU.bufferView) return nU;
                dU = UU.count
              }
              if (4 === aU && dU % 3 !== 0) return nU
            }
          }
          let bu = 0,
            qu = 0,
            Cu = 0;
          for (let tU = 0; tU < VU.length; tU++) {
            const UU = VU[tU].mesh;
            if (void 0 !== UU && pu.has(tU))
              for (const uU of DU[UU].primitives) Cu++, bu += mU[uU.attributes.POSITION].count, void 0 !== uU.indices && (qu += mU[uU.indices].count)
          }
          const vu = null !== (MU = null !== (XU = bU(bu, aU.vertices, "vertices")) && void 0 !== XU ? XU : bU(qu, aU.indices, "indices")) && void 0 !== MU ? MU : bU(Cu, aU.primitives, "primitives");
          if (vu) return vu;
          for (const tU of Uu) {
            var iu, su;
            if (void 0 !== tU.emissiveTexture) return "uses an emissive texture";
            const uU = null !== (iu = tU.alphaMode) && void 0 !== iu ? iu : "OPAQUE";
            if ("OPAQUE" !== uU && "MASK" !== uU && "BLEND" !== uU) return nU;
            const FU = null === (su = tU.pbrMetallicRoughness) || void 0 === su ? void 0 : su.baseColorTexture;
            if (FU) {
              var Gu, Pu, hu, Eu, yu;
              const uU = null !== (Gu = UU.extensionsUsed) && void 0 !== Gu && Gu.includes("KHR_texture_transform") ? null === (Pu = FU.extensions) || void 0 === Pu ? void 0 : Pu.KHR_texture_transform : void 0;
              if (0 !== (null !== (hu = FU.texCoord) && void 0 !== hu ? hu : 0) || 0 !== (null !== (Eu = null === uU || void 0 === uU ? void 0 : uU.texCoord) && void 0 !== Eu ? Eu : 0)) return "uses a second UV set";
              const tU = uu[FU.index];
              if (!tU || !qU(tU.source, Fu.length) || void 0 !== tU.sampler && !qU(tU.sampler, null === (yu = UU.samplers) || void 0 === yu ? void 0 : yu.length)) return nU
            }
          }
          for (const tU of Fu) {
            if (void 0 !== tU.uri) return NU;
            if (void 0 === tU.bufferView) return nU;
            const FU = yU(UU, uU, tU.bufferView);
            if (!FU) return nU;
            if ("image/png" !== tU.mimeType) {
              var cu, zu, Ju;
              return `has ${hU(null!==(cu=null!==(zu={"image/jpeg":"JPEG","image/webp":"WebP","image/ktx2":"KTX2"}[null!==(Ju=tU.mimeType)&&void 0!==Ju?Ju:""])&&void 0!==zu?zu:tU.mimeType)&&void 0!==cu?cu:"untyped")} image`
            }
            if (!PU(FU)) return `has ${hU(GU(FU))} image`;
            const gU = new DataView(FU.buffer, FU.byteOffset, FU.byteLength),
              pU = gU.getUint32(16),
              dU = gU.getUint32(20);
            if (pU > aU.imageSide || dU > aU.imageSide) return `has a ${pU} \xd7 ${dU} image (the limit is ${aU.imageSide})`
          }
          return null
        }(UU, uU)
      } catch {
        return nU
      }
    }

    function SU(UU) {
      const uU = zU(UU.byteLength);
      if (uU) return uU;
      try {
        const {
          json: uU,
          bin: FU
        } = (0, tU.u)(UU);
        return JU(uU, FU)
      } catch (FU) {
        if (FU instanceof tU.j) return FU.reason;
        throw FU
      }
    }
  },
  36975: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => xU,
      e: () => KU,
      f: () => eU,
      h: () => pU,
      j: () => gU,
      k: () => LU,
      l: () => oU,
      p: () => WU,
      s: () => nU,
      u: () => AU
    });
    const tU = 1179937895,
      aU = 1313821514;
    class gU extends Error {
      constructor(UU) {
        super(`GLB refused: it ${UU}`), this.reason = UU, this.name = "GlbRefused"
      }
    }
    class pU extends Error {
      constructor(UU) {
        super(UU), this.name = "GlbError"
      }
    }

    function nU(UU) {
      return Reflect.get(UU, "scene")
    }
    const NU = 5130562,
      dU = "is not a binary glTF 2.0 file";

    function AU(UU) {
      var uU;
      const FU = UU instanceof Uint8Array ? UU : new Uint8Array(UU),
        pU = function(UU) {
          const uU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
          if (UU.byteLength < 20 || uU.getUint32(0, !0) !== tU || 2 !== uU.getUint32(4, !0)) return null;
          const FU = Math.min(uU.getUint32(8, !0), UU.byteLength),
            gU = uU.getUint32(12, !0);
          if (uU.getUint32(16, !0) !== aU || 20 + gU > FU) return null;
          let pU;
          try {
            pU = JSON.parse((new TextDecoder).decode(UU.subarray(20, 20 + gU)))
          } catch {
            return null
          }
          return "object" === typeof pU && null !== pU ? {
            json: pU,
            jsonEnd: 20 + gU,
            length: FU
          } : null
        }(FU);
      if (null === pU) throw new gU(dU);
      const nU = pU.json,
        {
          jsonEnd: AU,
          length: oU
        } = pU,
        WU = new DataView(FU.buffer, FU.byteOffset, FU.byteLength);
      let KU = -1,
        xU = 0;
      for (let tU = AU; tU < oU;) {
        if (tU + 8 > oU) throw new gU(dU);
        const UU = WU.getUint32(tU, !0),
          uU = WU.getUint32(tU + 4, !0);
        if (tU + 8 + UU > oU || uU === aU || uU === NU && -1 !== KU) throw new gU(dU);
        uU === NU && (KU = tU + 8, xU = UU), tU += 8 + UU
      }
      let LU = null;
      const eU = null === (uU = nU.buffers) || void 0 === uU ? void 0 : uU[0];
      if (-1 !== KU && eU && void 0 === eU.uri) {
        if (!(eU.byteLength >= 0) || eU.byteLength > xU) throw new gU(dU);
        LU = new Uint8Array(FU.buffer, FU.byteOffset + KU, eU.byteLength)
      }
      return {
        json: nU,
        bin: LU,
        fileBytes: FU.byteLength
      }
    }

    function oU(UU) {
      const uU = UU.slice(UU.indexOf(",") + 1),
        FU = Uint8Array.fromBase64;
      if (FU) return FU(uU).buffer;
      const tU = atob(uU),
        aU = new Uint8Array(tU.length);
      for (let gU = 0; gU < tU.length; gU++) aU[gU] = tU.charCodeAt(gU);
      return aU.buffer
    }
    async function WU(UU) {
      if (UU.startsWith("data:")) return oU(UU);
      const uU = await fetch(UU);
      if (!uU.ok) throw new pU(`fetching ${UU} failed: ${uU.status} ${uU.statusText}`);
      return await uU.arrayBuffer()
    }
    const KU = {
        5120: "i8",
        5121: "u8",
        5122: "i16",
        5123: "u16",
        5125: "u32",
        5126: "f32"
      },
      xU = {
        5120: 1,
        5121: 1,
        5122: 2,
        5123: 2,
        5125: 4,
        5126: 4
      },
      LU = {
        SCALAR: 1,
        VEC2: 2,
        VEC3: 3,
        VEC4: 4,
        MAT2: 4,
        MAT3: 9,
        MAT4: 16
      },
      eU = [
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
for (const UU in modules) Object.freeze(modules[UU]);