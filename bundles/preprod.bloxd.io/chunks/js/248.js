export const id = 248;
export const ids = [248];
export const modules = {
  36655: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => aV,
      f: () => dV,
      h: () => WV
    });
    var tV = PV(36659);
    const pV = {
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
      fV = {
        items: 1024,
        perFile: 1024,
        surfaces: 256,
        few: 64,
        bounds: 16,
        attributeMembers: 32
      },
      IV = 1048576,
      SV = "is not a binary glTF 2.0 file",
      gV = "loads data from outside the file",
      jV = new Set(["KHR_draco_mesh_compression", "KHR_materials_unlit", "KHR_texture_transform", "KHR_materials_specular", "KHR_materials_ior", "KHR_materials_anisotropy"]),
      ZV = {
        POSITION: "VEC3",
        NORMAL: "VEC3",
        TEXCOORD_0: "VEC2",
        COLOR_0: "VEC4"
      },
      cV = {
        type: "VEC2",
        componentTypes: [5126, 5121, 5123]
      },
      bV = {
        TANGENT: {
          type: "VEC4",
          componentTypes: [5126]
        },
        TEXCOORD_1: cV,
        TEXCOORD_2: cV,
        TEXCOORD_3: cV,
        TEXCOORD_4: cV,
        TEXCOORD_5: cV
      },
      kV = new Set(tV.g.map((VV => {
        let [XV] = VV;
        return XV
      }))),
      LV = {
        1: "line",
        2: "line loop",
        3: "line strip",
        5: "triangle strip",
        6: "triangle fan"
      },
      TV = 5126;

    function wV(VV) {
      return VV.toLocaleString("en-US")
    }

    function nV(VV, XV, PV) {
      return VV > XV ? `has ${wV(VV)} ${PV} (the limit is ${wV(XV)})` : null
    }

    function eV(VV, XV) {
      return Number.isInteger(VV) && VV >= 0 && VV < (null !== XV && void 0 !== XV ? XV : 0)
    }

    function sV(VV) {
      return Number.isInteger(VV) && VV >= 0
    }

    function YV(VV, XV) {
      return void 0 !== VV && (!Array.isArray(VV) || VV.length > XV)
    }

    function UV(VV, XV) {
      return "object" === typeof VV && null !== VV && Object.keys(VV).length > XV
    }

    function CV(VV) {
      var XV;
      return `${VV.normalized?"normalized ":""}${null!==(XV=tV.d[VV.componentType])&&void 0!==XV?XV:VV.componentType} ${VV.type}`
    }

    function lV(VV) {
      const XV = XV => {
        var PV;
        return null !== (PV = VV[XV]) && void 0 !== PV ? PV : -1
      };
      return 255 === XV(0) && 216 === XV(1) ? "JPEG" : 82 === XV(0) && 73 === XV(1) && 87 === XV(8) && 69 === XV(9) ? "WebP" : 171 === XV(0) && 75 === XV(1) && 84 === XV(2) && 88 === XV(3) ? "KTX2" : "non-PNG"
    }

    function EV(VV) {
      return VV.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((XV, PV) => VV[PV] === XV)) && 73 === VV[12] && 72 === VV[13] && 68 === VV[14] && 82 === VV[15]
    }

    function OV(VV) {
      return /^[aeiou]/i.test(VV) ? `an ${VV}` : `a ${VV}`
    }

    function FV(VV) {
      const XV = VV.byteStride;
      return void 0 === XV || Number.isInteger(XV) && XV >= 4 && XV <= 252 && XV % 4 === 0
    }

    function KV(VV, XV, PV) {
      var tV, pV;
      const fV = null === (tV = VV.bufferViews) || void 0 === tV ? void 0 : tV[PV];
      if (!fV || !XV || 0 !== fV.buffer) return null;
      const IV = null !== (pV = fV.byteOffset) && void 0 !== pV ? pV : 0;
      return !sV(IV) || !sV(fV.byteLength) || IV + fV.byteLength > XV.byteLength ? null : XV.subarray(IV, IV + fV.byteLength)
    }

    function rV(VV, XV) {
      var PV, pV, fV;
      const IV = tV.q[XV.type],
        SV = tV.c[XV.componentType];
      if (!IV || !SV || !Number.isInteger(XV.count) || XV.count < 0) return !1;
      if (void 0 === XV.bufferView) return !0;
      const gV = null === (PV = VV.bufferViews) || void 0 === PV ? void 0 : PV[XV.bufferView],
        jV = null !== (pV = XV.byteOffset) && void 0 !== pV ? pV : 0;
      if (!gV || !sV(jV) || jV % SV !== 0) return !1;
      const ZV = IV * SV,
        cV = null !== (fV = gV.byteStride) && void 0 !== fV ? fV : ZV;
      if (cV < ZV) return !1;
      return (0 === XV.count ? 0 : jV + cV * (XV.count - 1) + ZV) <= gV.byteLength
    }

    function WV(VV) {
      return VV > pV.fileBytes ? `is ${(VV/IV).toFixed(1)} MiB (the limit is ${pV.fileBytes/IV} MiB)` : null
    }

    function dV(VV, XV) {
      try {
        return function(VV, XV) {
          var PV, IV, cV, wV, sV, WV, dV, aV, iV, zV, uV, vV, DV, BV, QV, oV, hV;
          const qV = Array.isArray(VV.extensionsUsed) && VV.extensionsUsed.includes("KHR_draco_mesh_compression");
          if (function(VV, XV) {
              var PV, tV;
              const {
                items: pV,
                perFile: IV,
                surfaces: SV,
                few: gV,
                bounds: jV,
                attributeMembers: ZV
              } = fV;
              if (YV(VV.extensionsRequired, gV) || YV(VV.animations, 1 / 0) || YV(VV.skins, 1 / 0)) return !0;
              if (null !== (PV = VV.animations) && void 0 !== PV && PV.length || null !== (tV = VV.skins) && void 0 !== tV && tV.length) return !1;
              if ([
                  [VV.buffers, gV],
                  [VV.scenes, gV],
                  [VV.bufferViews, pV],
                  [VV.accessors, pV],
                  [VV.nodes, pV],
                  [VV.meshes, pV],
                  [VV.materials, SV],
                  [VV.textures, SV],
                  [VV.samplers, SV],
                  [VV.images, SV]
                ].some((VV => {
                  let [XV, PV] = VV;
                  return YV(XV, PV)
                }))) return !0;
              for (const fV of null !== (cV = VV.accessors) && void 0 !== cV ? cV : []) {
                var cV, bV, kV;
                if (Number.isInteger(fV.count) && (!Number.isSafeInteger(fV.count) || Object.is(fV.count, -0)) || YV(null !== (bV = fV.min) && void 0 !== bV ? bV : void 0, jV) || YV(null !== (kV = fV.max) && void 0 !== kV ? kV : void 0, jV)) return !0
              }
              for (const fV of null !== (LV = VV.scenes) && void 0 !== LV ? LV : []) {
                var LV;
                if (YV(fV.nodes, pV)) return !0
              }
              let TV = 0;
              for (const fV of null !== (wV = VV.nodes) && void 0 !== wV ? wV : []) {
                var wV, nV, eV;
                if (YV(fV.children, IV)) return !0;
                TV += null !== (nV = null === (eV = fV.children) || void 0 === eV ? void 0 : eV.length) && void 0 !== nV ? nV : 0
              }
              if (TV > IV) return !0;
              let sV = 0;
              for (const fV of null !== (CV = VV.meshes) && void 0 !== CV ? CV : []) {
                var CV;
                if (!Array.isArray(fV.primitives)) return !0;
                if (sV += fV.primitives.length, sV > IV) return !0;
                for (const VV of fV.primitives) {
                  var lV;
                  const PV = XV ? null === (lV = VV.extensions) || void 0 === lV ? void 0 : lV.KHR_draco_mesh_compression : void 0;
                  if (UV(VV.attributes, ZV) || UV(null === PV || void 0 === PV ? void 0 : PV.attributes, ZV)) return !0
                }
              }
              return !1
            }(VV, qV)) return SV;
          const GV = null === (PV = VV.asset) || void 0 === PV ? void 0 : PV.version;
          if ("string" !== typeof GV || !/^2\.\d+/.test(GV)) return `uses glTF version ${null!==GV&&void 0!==GV?GV:"(none)"}`;
          const JV = null === (IV = VV.asset) || void 0 === IV ? void 0 : IV.minVersion;
          if (void 0 !== JV && "2.0" !== JV) return `uses glTF version ${JV}`;
          for (const tV of null !== (NV = VV.extensionsRequired) && void 0 !== NV ? NV : []) {
            var NV;
            if (!jV.has(tV)) return `requires the glTF extension ${tV}`
          }
          if (null !== (cV = VV.animations) && void 0 !== cV && cV.length) return "has animations";
          if (null !== (wV = VV.skins) && void 0 !== wV && wV.length) return "uses skins";
          const RV = null !== (sV = VV.buffers) && void 0 !== sV ? sV : [];
          for (const [tV, pV] of RV.entries()) {
            if (void 0 !== pV.uri) return gV;
            if (tV > 0 || !XV) return SV
          }
          for (const [tV, pV] of(null !== (MV = VV.bufferViews) && void 0 !== MV ? MV : []).entries()) {
            var MV;
            if (!KV(VV, XV, tV) || !FV(pV)) return SV
          }
          const AV = null !== (WV = VV.accessors) && void 0 !== WV ? WV : [];
          for (const tV of AV) {
            if (void 0 !== tV.sparse) return "uses sparse accessors";
            const XV = Number.isInteger(tV.count) ? nV(tV.count, pV.accessorElements, "elements in an accessor") : null;
            if (XV) return XV;
            if (!rV(VV, tV)) return SV
          }
          const yV = null !== (dV = VV.scenes) && void 0 !== dV ? dV : [];
          if (1 !== yV.length) return `has ${yV.length} scenes`;
          const xV = (0, tV.x)(VV);
          if (void 0 !== xV && 0 !== xV) return SV;
          const HV = null !== (aV = VV.nodes) && void 0 !== aV ? aV : [],
            mV = null !== (iV = VV.meshes) && void 0 !== iV ? iV : [],
            VX = null !== (zV = VV.materials) && void 0 !== zV ? zV : [],
            XX = null !== (uV = VV.textures) && void 0 !== uV ? uV : [],
            PX = null !== (vV = VV.images) && void 0 !== vV ? vV : [],
            tX = null !== (DV = null !== (BV = null !== (QV = nV(HV.length, pV.nodes, "nodes")) && void 0 !== QV ? QV : nV(mV.length, pV.meshes, "meshes")) && void 0 !== BV ? BV : nV(VX.length, pV.materials, "materials")) && void 0 !== DV ? DV : nV(PX.length, pV.images, "images");
          if (tX) return tX;
          const pX = new Set;
          for (const tV of HV)
            for (const VV of null !== (fX = tV.children) && void 0 !== fX ? fX : []) {
              var fX;
              if (!eV(VV, HV.length) || pX.has(VV)) return SV;
              pX.add(VV)
            }
          const IX = new Set,
            SX = VV => {
              var XV;
              return !IX.has(VV) && (IX.add(VV), (null !== (XV = HV[VV].children) && void 0 !== XV ? XV : []).every(SX))
            };
          for (const tV of null !== (gX = yV[0].nodes) && void 0 !== gX ? gX : []) {
            var gX;
            if (!eV(tV, HV.length) || pX.has(tV) || !SX(tV)) return SV
          }
          for (const tV of HV) {
            if (void 0 !== tV.matrix) return "uses node matrices";
            if (void 0 !== tV.skin) return "uses skins";
            if (void 0 !== tV.weights) return "uses morph targets";
            if (void 0 !== tV.mesh && !eV(tV.mesh, mV.length)) return SV;
            const VV = [
              [tV.translation, 3],
              [tV.rotation, 4],
              [tV.scale, 3]
            ];
            for (const [XV, PV] of VV)
              if (void 0 !== XV && (!Array.isArray(XV) || XV.length !== PV || !XV.every((VV => Number.isFinite(VV))))) return SV
          }
          let jX = -1,
            ZX = 0,
            cX = 0,
            bX = null;
          for (const pV of mV) {
            if (void 0 !== pV.weights) return "uses morph targets";
            if (0 === pV.primitives.length) return SV;
            for (const PV of pV.primitives) {
              var kX, LX;
              const pV = null !== (kX = PV.mode) && void 0 !== kX ? kX : 4;
              var TX;
              if (4 !== pV && 0 !== pV) return `uses ${null!==(TX=LV[pV])&&void 0!==TX?TX:`mode ${pV}`} primitives`;
              if (void 0 !== PV.targets) return "uses morph targets";
              if (void 0 !== PV.material && !eV(PV.material, VX.length)) return SV;
              const fV = qV ? null === (LX = PV.extensions) || void 0 === LX ? void 0 : LX.KHR_draco_mesh_compression : void 0;
              if (fV) {
                if (4 !== pV) return "uses Draco-compressed points";
                if (!KV(VV, XV, fV.bufferView) || "object" !== typeof fV.attributes) return SV
              }
              const IV = PV.attributes;
              if ("object" !== typeof IV || null === IV) return SV;
              if (void 0 === IV.POSITION) return "has a primitive with no positions";
              if (!eV(IV.POSITION, AV.length)) return SV;
              const gV = AV[IV.POSITION].count;
              for (const [VV, XV] of Object.entries(IV)) {
                if (!eV(XV, AV.length)) return SV;
                if (/^(JOINTS|WEIGHTS)_\d+$/.test(VV)) return "uses skins";
                const PV = AV[XV],
                  tV = ZV[VV];
                if (tV && (PV.componentType !== TV || PV.normalized || PV.type !== tV)) return `stores ${VV} as ${CV(PV)}`;
                const pV = bV[VV];
                if (pV && (PV.type !== pV.type || !pV.componentTypes.includes(PV.componentType) || PV.componentType === TV === !!PV.normalized)) return `stores ${VV} as ${CV(PV)}`;
                if (kV.has(VV) && PV.count !== gV) return "has vertex attributes of different lengths"
              }
              if (fV) {
                if (void 0 === PV.indices) return SV;
                for (const XV in fV.attributes)
                  if (kV.has(XV) && void 0 === IV[XV]) return SV;
                if (void 0 === fV.attributes.POSITION) return SV;
                const VV = eV(PV.indices, AV.length) ? AV[PV.indices].count : -1;
                if (0 === VV) return SV;
                if (-1 === jX) jX = fV.bufferView, ZX = gV, cX = VV;
                else {
                  bX ??= new Map([
                    [jX, [ZX, cX]]
                  ]);
                  const XV = bX.get(fV.bufferView);
                  if (XV && (XV[0] !== gV || XV[1] !== VV)) return SV;
                  bX.set(fV.bufferView, null !== XV && void 0 !== XV ? XV : [gV, VV])
                }
              }
              let jV = gV;
              if (void 0 !== PV.indices) {
                if (!eV(PV.indices, AV.length)) return SV;
                const VV = AV[PV.indices];
                if ("SCALAR" !== VV.type) return SV;
                if (5121 === VV.componentType) return "uses 8-bit indices";
                var wX;
                if (5123 !== VV.componentType && 5125 !== VV.componentType) return `stores indices as ${null!==(wX=tV.d[VV.componentType])&&void 0!==wX?wX:VV.componentType}`;
                if (!fV && void 0 === VV.bufferView) return SV;
                jV = VV.count
              }
              if (4 === pV && jV % 3 !== 0) return SV
            }
          }
          let nX = 0,
            eX = 0,
            sX = 0;
          for (let tV = 0; tV < HV.length; tV++) {
            const VV = HV[tV].mesh;
            if (void 0 !== VV && IX.has(tV))
              for (const XV of mV[VV].primitives) sX++, nX += AV[XV.attributes.POSITION].count, void 0 !== XV.indices && (eX += AV[XV.indices].count)
          }
          const YX = null !== (oV = null !== (hV = nV(nX, pV.vertices, "vertices")) && void 0 !== hV ? hV : nV(eX, pV.indices, "indices")) && void 0 !== oV ? oV : nV(sX, pV.primitives, "primitives");
          if (YX) return YX;
          for (const tV of VX) {
            var UX, CX;
            if (void 0 !== tV.emissiveTexture) return "uses an emissive texture";
            const XV = null !== (UX = tV.alphaMode) && void 0 !== UX ? UX : "OPAQUE";
            if ("OPAQUE" !== XV && "MASK" !== XV && "BLEND" !== XV) return SV;
            const PV = null === (CX = tV.pbrMetallicRoughness) || void 0 === CX ? void 0 : CX.baseColorTexture;
            if (PV) {
              var lX, EX, OX, FX, KX;
              const XV = null !== (lX = VV.extensionsUsed) && void 0 !== lX && lX.includes("KHR_texture_transform") ? null === (EX = PV.extensions) || void 0 === EX ? void 0 : EX.KHR_texture_transform : void 0;
              if (0 !== (null !== (OX = PV.texCoord) && void 0 !== OX ? OX : 0) || 0 !== (null !== (FX = null === XV || void 0 === XV ? void 0 : XV.texCoord) && void 0 !== FX ? FX : 0)) return "uses a second UV set";
              const tV = XX[PV.index];
              if (!tV || !eV(tV.source, PX.length) || void 0 !== tV.sampler && !eV(tV.sampler, null === (KX = VV.samplers) || void 0 === KX ? void 0 : KX.length)) return SV
            }
          }
          for (const tV of PX) {
            if (void 0 !== tV.uri) return gV;
            if (void 0 === tV.bufferView) return SV;
            const PV = KV(VV, XV, tV.bufferView);
            if (!PV) return SV;
            if ("image/png" !== tV.mimeType) {
              var rX, WX, dX;
              return `has ${OV(null!==(rX=null!==(WX={"image/jpeg":"JPEG","image/webp":"WebP","image/ktx2":"KTX2"}[null!==(dX=tV.mimeType)&&void 0!==dX?dX:""])&&void 0!==WX?WX:tV.mimeType)&&void 0!==rX?rX:"untyped")} image`
            }
            if (!EV(PV)) return `has ${OV(lV(PV))} image`;
            const fV = new DataView(PV.buffer, PV.byteOffset, PV.byteLength),
              IV = fV.getUint32(16),
              jV = fV.getUint32(20);
            if (IV > pV.imageSide || jV > pV.imageSide) return `has a ${IV} \xd7 ${jV} image (the limit is ${pV.imageSide})`
          }
          return null
        }(VV, XV)
      } catch {
        return SV
      }
    }

    function aV(VV) {
      const XV = WV(VV.byteLength);
      if (XV) return XV;
      try {
        const {
          json: XV,
          bin: PV
        } = (0, tV.B)(VV);
        return dV(XV, PV)
      } catch (PV) {
        if (PV instanceof tV.m) return PV.reason;
        throw PV
      }
    }
  },
  36659: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => LV,
      d: () => kV,
      g: () => wV,
      i: () => IV,
      m: () => fV,
      q: () => TV,
      r: () => cV,
      u: () => bV,
      x: () => SV,
      B: () => ZV
    });
    const tV = 1179937895,
      pV = 1313821514;
    class fV extends Error {
      constructor(VV) {
        super(`GLB refused: it ${VV}`), this.reason = VV, this.name = "GlbRefused"
      }
    }
    class IV extends Error {
      constructor(VV) {
        super(VV), this.name = "GlbError"
      }
    }

    function SV(VV) {
      return Reflect.get(VV, "scene")
    }
    const gV = 5130562,
      jV = "is not a binary glTF 2.0 file";

    function ZV(VV) {
      var XV;
      const PV = VV instanceof Uint8Array ? VV : new Uint8Array(VV),
        IV = function(VV) {
          const XV = new DataView(VV.buffer, VV.byteOffset, VV.byteLength);
          if (VV.byteLength < 20 || XV.getUint32(0, !0) !== tV || 2 !== XV.getUint32(4, !0)) return null;
          const PV = Math.min(XV.getUint32(8, !0), VV.byteLength),
            fV = XV.getUint32(12, !0);
          if (XV.getUint32(16, !0) !== pV || 20 + fV > PV) return null;
          let IV;
          try {
            IV = JSON.parse((new TextDecoder).decode(VV.subarray(20, 20 + fV)))
          } catch {
            return null
          }
          return "object" === typeof IV && null !== IV ? {
            json: IV,
            jsonEnd: 20 + fV,
            length: PV
          } : null
        }(PV);
      if (null === IV) throw new fV(jV);
      const SV = IV.json,
        {
          jsonEnd: ZV,
          length: cV
        } = IV,
        bV = new DataView(PV.buffer, PV.byteOffset, PV.byteLength);
      let kV = -1,
        LV = 0;
      for (let tV = ZV; tV < cV;) {
        if (tV + 8 > cV) throw new fV(jV);
        const VV = bV.getUint32(tV, !0),
          XV = bV.getUint32(tV + 4, !0);
        if (tV + 8 + VV > cV || XV === pV || XV === gV && -1 !== kV) throw new fV(jV);
        XV === gV && (kV = tV + 8, LV = VV), tV += 8 + VV
      }
      let TV = null;
      const wV = null === (XV = SV.buffers) || void 0 === XV ? void 0 : XV[0];
      if (-1 !== kV && wV && void 0 === wV.uri) {
        if (!(wV.byteLength >= 0) || wV.byteLength > LV) throw new fV(jV);
        TV = new Uint8Array(PV.buffer, PV.byteOffset + kV, wV.byteLength)
      }
      return {
        json: SV,
        bin: TV,
        fileBytes: PV.byteLength
      }
    }

    function cV(VV) {
      const XV = VV.slice(VV.indexOf(",") + 1),
        PV = Uint8Array.fromBase64;
      if (PV) return PV(XV).buffer;
      const tV = atob(XV),
        pV = new Uint8Array(tV.length);
      for (let fV = 0; fV < tV.length; fV++) pV[fV] = tV.charCodeAt(fV);
      return pV.buffer
    }
    async function bV(VV) {
      if (VV.startsWith("data:")) return cV(VV);
      const XV = await fetch(VV);
      if (!XV.ok) throw new IV(`fetching ${VV} failed: ${XV.status} ${XV.statusText}`);
      return await XV.arrayBuffer()
    }
    const kV = {
        5120: "i8",
        5121: "u8",
        5122: "i16",
        5123: "u16",
        5125: "u32",
        5126: "f32"
      },
      LV = {
        5120: 1,
        5121: 1,
        5122: 2,
        5123: 2,
        5125: 4,
        5126: 4
      },
      TV = {
        SCALAR: 1,
        VEC2: 2,
        VEC3: 3,
        VEC4: 4,
        MAT2: 4,
        MAT3: 9,
        MAT4: 16
      },
      wV = [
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
for (const VV in modules) Object.freeze(modules[VV]);