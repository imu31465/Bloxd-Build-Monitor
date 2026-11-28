export const id = 234;
export const ids = [234];
export const modules = {
  35555: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => VJ,
      f: () => QJ,
      i: () => zJ
    });
    var eJ = cJ(35561);
    const sJ = {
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
      nJ = {
        items: 1024,
        perFile: 1024,
        surfaces: 256,
        few: 64,
        bounds: 16,
        attributeMembers: 32
      },
      WJ = 1048576,
      PJ = "is not a binary glTF 2.0 file",
      xJ = "loads data from outside the file",
      FJ = new Set(["KHR_draco_mesh_compression", "KHR_materials_unlit", "KHR_texture_transform", "KHR_materials_specular", "KHR_materials_ior", "KHR_materials_anisotropy"]),
      iJ = {
        POSITION: "VEC3",
        NORMAL: "VEC3",
        TEXCOORD_0: "VEC2",
        COLOR_0: "VEC4"
      },
      hJ = {
        type: "VEC2",
        componentTypes: [5126, 5121, 5123]
      },
      SJ = {
        TANGENT: {
          type: "VEC4",
          componentTypes: [5126]
        },
        TEXCOORD_1: hJ,
        TEXCOORD_2: hJ,
        TEXCOORD_3: hJ,
        TEXCOORD_4: hJ,
        TEXCOORD_5: hJ
      },
      RJ = new Set(eJ.m.map((JJ => {
        let [ZJ] = JJ;
        return ZJ
      }))),
      CJ = {
        1: "line",
        2: "line loop",
        3: "line strip",
        5: "triangle strip",
        6: "triangle fan"
      },
      tJ = 5126;

    function gJ(JJ) {
      return JJ.toLocaleString("en-US")
    }

    function pJ(JJ, ZJ, cJ) {
      return JJ > ZJ ? `has ${gJ(JJ)} ${cJ} (the limit is ${gJ(ZJ)})` : null
    }

    function qJ(JJ, ZJ) {
      return Number.isInteger(JJ) && JJ >= 0 && JJ < (null !== ZJ && void 0 !== ZJ ? ZJ : 0)
    }

    function jJ(JJ) {
      return Number.isInteger(JJ) && JJ >= 0
    }

    function IJ(JJ, ZJ) {
      return void 0 !== JJ && (!Array.isArray(JJ) || JJ.length > ZJ)
    }

    function wJ(JJ, ZJ) {
      return "object" === typeof JJ && null !== JJ && Object.keys(JJ).length > ZJ
    }

    function LJ(JJ) {
      var ZJ;
      return `${JJ.normalized?"normalized ":""}${null!==(ZJ=eJ.i[JJ.componentType])&&void 0!==ZJ?ZJ:JJ.componentType} ${JJ.type}`
    }

    function AJ(JJ) {
      const ZJ = ZJ => {
        var cJ;
        return null !== (cJ = JJ[ZJ]) && void 0 !== cJ ? cJ : -1
      };
      return 255 === ZJ(0) && 216 === ZJ(1) ? "JPEG" : 82 === ZJ(0) && 73 === ZJ(1) && 87 === ZJ(8) && 69 === ZJ(9) ? "WebP" : 171 === ZJ(0) && 75 === ZJ(1) && 84 === ZJ(2) && 88 === ZJ(3) ? "KTX2" : "non-PNG"
    }

    function bJ(JJ) {
      return JJ.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((ZJ, cJ) => JJ[cJ] === ZJ)) && 73 === JJ[12] && 72 === JJ[13] && 68 === JJ[14] && 82 === JJ[15]
    }

    function EJ(JJ) {
      return /^[aeiou]/i.test(JJ) ? `an ${JJ}` : `a ${JJ}`
    }

    function HJ(JJ) {
      const ZJ = JJ.byteStride;
      return void 0 === ZJ || Number.isInteger(ZJ) && ZJ >= 4 && ZJ <= 252 && ZJ % 4 === 0
    }

    function aJ(JJ, ZJ, cJ) {
      var eJ, sJ;
      const nJ = null === (eJ = JJ.bufferViews) || void 0 === eJ ? void 0 : eJ[cJ];
      if (!nJ || !ZJ || 0 !== nJ.buffer) return null;
      const WJ = null !== (sJ = nJ.byteOffset) && void 0 !== sJ ? sJ : 0;
      return !jJ(WJ) || !jJ(nJ.byteLength) || WJ + nJ.byteLength > ZJ.byteLength ? null : ZJ.subarray(WJ, WJ + nJ.byteLength)
    }

    function vJ(JJ, ZJ) {
      var cJ, sJ, nJ;
      const WJ = eJ.u[ZJ.type],
        PJ = eJ.e[ZJ.componentType];
      if (!WJ || !PJ || !Number.isInteger(ZJ.count) || ZJ.count < 0) return !1;
      if (void 0 === ZJ.bufferView) return !0;
      const xJ = null === (cJ = JJ.bufferViews) || void 0 === cJ ? void 0 : cJ[ZJ.bufferView],
        FJ = null !== (sJ = ZJ.byteOffset) && void 0 !== sJ ? sJ : 0;
      if (!xJ || !jJ(FJ) || FJ % PJ !== 0) return !1;
      const iJ = WJ * PJ,
        hJ = null !== (nJ = xJ.byteStride) && void 0 !== nJ ? nJ : iJ;
      if (hJ < iJ) return !1;
      return (0 === ZJ.count ? 0 : FJ + hJ * (ZJ.count - 1) + iJ) <= xJ.byteLength
    }

    function zJ(JJ) {
      return JJ > sJ.fileBytes ? `is ${(JJ/WJ).toFixed(1)} MiB (the limit is ${sJ.fileBytes/WJ} MiB)` : null
    }

    function QJ(JJ, ZJ) {
      try {
        return function(JJ, ZJ) {
          var cJ, WJ, hJ, gJ, jJ, zJ, QJ, VJ, GJ, kJ, dJ, MJ, YJ, uJ, OJ, KJ, lJ;
          const NJ = Array.isArray(JJ.extensionsUsed) && JJ.extensionsUsed.includes("KHR_draco_mesh_compression");
          if (function(JJ, ZJ) {
              var cJ, eJ;
              const {
                items: sJ,
                perFile: WJ,
                surfaces: PJ,
                few: xJ,
                bounds: FJ,
                attributeMembers: iJ
              } = nJ;
              if (IJ(JJ.extensionsRequired, xJ) || IJ(JJ.animations, 1 / 0) || IJ(JJ.skins, 1 / 0)) return !0;
              if (null !== (cJ = JJ.animations) && void 0 !== cJ && cJ.length || null !== (eJ = JJ.skins) && void 0 !== eJ && eJ.length) return !1;
              if ([
                  [JJ.buffers, xJ],
                  [JJ.scenes, xJ],
                  [JJ.bufferViews, sJ],
                  [JJ.accessors, sJ],
                  [JJ.nodes, sJ],
                  [JJ.meshes, sJ],
                  [JJ.materials, PJ],
                  [JJ.textures, PJ],
                  [JJ.samplers, PJ],
                  [JJ.images, PJ]
                ].some((JJ => {
                  let [ZJ, cJ] = JJ;
                  return IJ(ZJ, cJ)
                }))) return !0;
              for (const nJ of null !== (hJ = JJ.accessors) && void 0 !== hJ ? hJ : []) {
                var hJ, SJ, RJ;
                if (Number.isInteger(nJ.count) && (!Number.isSafeInteger(nJ.count) || Object.is(nJ.count, -0)) || IJ(null !== (SJ = nJ.min) && void 0 !== SJ ? SJ : void 0, FJ) || IJ(null !== (RJ = nJ.max) && void 0 !== RJ ? RJ : void 0, FJ)) return !0
              }
              for (const nJ of null !== (CJ = JJ.scenes) && void 0 !== CJ ? CJ : []) {
                var CJ;
                if (IJ(nJ.nodes, sJ)) return !0
              }
              let tJ = 0;
              for (const nJ of null !== (gJ = JJ.nodes) && void 0 !== gJ ? gJ : []) {
                var gJ, pJ, qJ;
                if (IJ(nJ.children, WJ)) return !0;
                tJ += null !== (pJ = null === (qJ = nJ.children) || void 0 === qJ ? void 0 : qJ.length) && void 0 !== pJ ? pJ : 0
              }
              if (tJ > WJ) return !0;
              let jJ = 0;
              for (const nJ of null !== (LJ = JJ.meshes) && void 0 !== LJ ? LJ : []) {
                var LJ;
                if (!Array.isArray(nJ.primitives)) return !0;
                if (jJ += nJ.primitives.length, jJ > WJ) return !0;
                for (const JJ of nJ.primitives) {
                  var AJ;
                  const cJ = ZJ ? null === (AJ = JJ.extensions) || void 0 === AJ ? void 0 : AJ.KHR_draco_mesh_compression : void 0;
                  if (wJ(JJ.attributes, iJ) || wJ(null === cJ || void 0 === cJ ? void 0 : cJ.attributes, iJ)) return !0
                }
              }
              return !1
            }(JJ, NJ)) return PJ;
          const yJ = null === (cJ = JJ.asset) || void 0 === cJ ? void 0 : cJ.version;
          if ("string" !== typeof yJ || !/^2\.\d+/.test(yJ)) return `uses glTF version ${null!==yJ&&void 0!==yJ?yJ:"(none)"}`;
          const DJ = null === (WJ = JJ.asset) || void 0 === WJ ? void 0 : WJ.minVersion;
          if (void 0 !== DJ && "2.0" !== DJ) return `uses glTF version ${DJ}`;
          for (const eJ of null !== (BJ = JJ.extensionsRequired) && void 0 !== BJ ? BJ : []) {
            var BJ;
            if (!FJ.has(eJ)) return `requires the glTF extension ${eJ}`
          }
          if (null !== (hJ = JJ.animations) && void 0 !== hJ && hJ.length) return "has animations";
          if (null !== (gJ = JJ.skins) && void 0 !== gJ && gJ.length) return "uses skins";
          const rJ = null !== (jJ = JJ.buffers) && void 0 !== jJ ? jJ : [];
          for (const [eJ, sJ] of rJ.entries()) {
            if (void 0 !== sJ.uri) return xJ;
            if (eJ > 0 || !ZJ) return PJ
          }
          for (const [eJ, sJ] of(null !== (mJ = JJ.bufferViews) && void 0 !== mJ ? mJ : []).entries()) {
            var mJ;
            if (!aJ(JJ, ZJ, eJ) || !HJ(sJ)) return PJ
          }
          const fJ = null !== (zJ = JJ.accessors) && void 0 !== zJ ? zJ : [];
          for (const eJ of fJ) {
            if (void 0 !== eJ.sparse) return "uses sparse accessors";
            const ZJ = Number.isInteger(eJ.count) ? pJ(eJ.count, sJ.accessorElements, "elements in an accessor") : null;
            if (ZJ) return ZJ;
            if (!vJ(JJ, eJ)) return PJ
          }
          const XJ = null !== (QJ = JJ.scenes) && void 0 !== QJ ? QJ : [];
          if (1 !== XJ.length) return `has ${XJ.length} scenes`;
          const UJ = (0, eJ.D)(JJ);
          if (void 0 !== UJ && 0 !== UJ) return PJ;
          const TJ = null !== (VJ = JJ.nodes) && void 0 !== VJ ? VJ : [],
            oJ = null !== (GJ = JJ.meshes) && void 0 !== GJ ? GJ : [],
            JZ = null !== (kJ = JJ.materials) && void 0 !== kJ ? kJ : [],
            ZZ = null !== (dJ = JJ.textures) && void 0 !== dJ ? dJ : [],
            cZ = null !== (MJ = JJ.images) && void 0 !== MJ ? MJ : [],
            eZ = null !== (YJ = null !== (uJ = null !== (OJ = pJ(TJ.length, sJ.nodes, "nodes")) && void 0 !== OJ ? OJ : pJ(oJ.length, sJ.meshes, "meshes")) && void 0 !== uJ ? uJ : pJ(JZ.length, sJ.materials, "materials")) && void 0 !== YJ ? YJ : pJ(cZ.length, sJ.images, "images");
          if (eZ) return eZ;
          const sZ = new Set;
          for (const eJ of TJ)
            for (const JJ of null !== (nZ = eJ.children) && void 0 !== nZ ? nZ : []) {
              var nZ;
              if (!qJ(JJ, TJ.length) || sZ.has(JJ)) return PJ;
              sZ.add(JJ)
            }
          const WZ = new Set,
            PZ = JJ => {
              var ZJ;
              return !WZ.has(JJ) && (WZ.add(JJ), (null !== (ZJ = TJ[JJ].children) && void 0 !== ZJ ? ZJ : []).every(PZ))
            };
          for (const eJ of null !== (xZ = XJ[0].nodes) && void 0 !== xZ ? xZ : []) {
            var xZ;
            if (!qJ(eJ, TJ.length) || sZ.has(eJ) || !PZ(eJ)) return PJ
          }
          for (const eJ of TJ) {
            if (void 0 !== eJ.matrix) return "uses node matrices";
            if (void 0 !== eJ.skin) return "uses skins";
            if (void 0 !== eJ.weights) return "uses morph targets";
            if (void 0 !== eJ.mesh && !qJ(eJ.mesh, oJ.length)) return PJ;
            const JJ = [
              [eJ.translation, 3],
              [eJ.rotation, 4],
              [eJ.scale, 3]
            ];
            for (const [ZJ, cJ] of JJ)
              if (void 0 !== ZJ && (!Array.isArray(ZJ) || ZJ.length !== cJ || !ZJ.every((JJ => Number.isFinite(JJ))))) return PJ
          }
          let FZ = -1,
            iZ = 0,
            hZ = 0,
            SZ = null;
          for (const sJ of oJ) {
            if (void 0 !== sJ.weights) return "uses morph targets";
            if (0 === sJ.primitives.length) return PJ;
            for (const cJ of sJ.primitives) {
              var RZ, CZ;
              const sJ = null !== (RZ = cJ.mode) && void 0 !== RZ ? RZ : 4;
              var tZ;
              if (4 !== sJ && 0 !== sJ) return `uses ${null!==(tZ=CJ[sJ])&&void 0!==tZ?tZ:`mode ${sJ}`} primitives`;
              if (void 0 !== cJ.targets) return "uses morph targets";
              if (void 0 !== cJ.material && !qJ(cJ.material, JZ.length)) return PJ;
              const nJ = NJ ? null === (CZ = cJ.extensions) || void 0 === CZ ? void 0 : CZ.KHR_draco_mesh_compression : void 0;
              if (nJ) {
                if (4 !== sJ) return "uses Draco-compressed points";
                if (!aJ(JJ, ZJ, nJ.bufferView) || "object" !== typeof nJ.attributes) return PJ
              }
              const WJ = cJ.attributes;
              if ("object" !== typeof WJ || null === WJ) return PJ;
              if (void 0 === WJ.POSITION) return "has a primitive with no positions";
              if (!qJ(WJ.POSITION, fJ.length)) return PJ;
              const xJ = fJ[WJ.POSITION].count;
              for (const [JJ, ZJ] of Object.entries(WJ)) {
                if (!qJ(ZJ, fJ.length)) return PJ;
                if (/^(JOINTS|WEIGHTS)_\d+$/.test(JJ)) return "uses skins";
                const cJ = fJ[ZJ],
                  eJ = iJ[JJ];
                if (eJ && (cJ.componentType !== tJ || cJ.normalized || cJ.type !== eJ)) return `stores ${JJ} as ${LJ(cJ)}`;
                const sJ = SJ[JJ];
                if (sJ && (cJ.type !== sJ.type || !sJ.componentTypes.includes(cJ.componentType) || cJ.componentType === tJ === !!cJ.normalized)) return `stores ${JJ} as ${LJ(cJ)}`;
                if (RJ.has(JJ) && cJ.count !== xJ) return "has vertex attributes of different lengths"
              }
              if (nJ) {
                if (void 0 === cJ.indices) return PJ;
                for (const ZJ in nJ.attributes)
                  if (RJ.has(ZJ) && void 0 === WJ[ZJ]) return PJ;
                if (void 0 === nJ.attributes.POSITION) return PJ;
                const JJ = qJ(cJ.indices, fJ.length) ? fJ[cJ.indices].count : -1;
                if (0 === JJ) return PJ;
                if (-1 === FZ) FZ = nJ.bufferView, iZ = xJ, hZ = JJ;
                else {
                  SZ ??= new Map([
                    [FZ, [iZ, hZ]]
                  ]);
                  const ZJ = SZ.get(nJ.bufferView);
                  if (ZJ && (ZJ[0] !== xJ || ZJ[1] !== JJ)) return PJ;
                  SZ.set(nJ.bufferView, null !== ZJ && void 0 !== ZJ ? ZJ : [xJ, JJ])
                }
              }
              let FJ = xJ;
              if (void 0 !== cJ.indices) {
                if (!qJ(cJ.indices, fJ.length)) return PJ;
                const JJ = fJ[cJ.indices];
                if ("SCALAR" !== JJ.type) return PJ;
                if (5121 === JJ.componentType) return "uses 8-bit indices";
                var gZ;
                if (5123 !== JJ.componentType && 5125 !== JJ.componentType) return `stores indices as ${null!==(gZ=eJ.i[JJ.componentType])&&void 0!==gZ?gZ:JJ.componentType}`;
                if (!nJ && void 0 === JJ.bufferView) return PJ;
                FJ = JJ.count
              }
              if (4 === sJ && FJ % 3 !== 0) return PJ
            }
          }
          let pZ = 0,
            qZ = 0,
            jZ = 0;
          for (let eJ = 0; eJ < TJ.length; eJ++) {
            const JJ = TJ[eJ].mesh;
            if (void 0 !== JJ && WZ.has(eJ))
              for (const ZJ of oJ[JJ].primitives) jZ++, pZ += fJ[ZJ.attributes.POSITION].count, void 0 !== ZJ.indices && (qZ += fJ[ZJ.indices].count)
          }
          const IZ = null !== (KJ = null !== (lJ = pJ(pZ, sJ.vertices, "vertices")) && void 0 !== lJ ? lJ : pJ(qZ, sJ.indices, "indices")) && void 0 !== KJ ? KJ : pJ(jZ, sJ.primitives, "primitives");
          if (IZ) return IZ;
          for (const eJ of JZ) {
            var wZ, LZ;
            if (void 0 !== eJ.emissiveTexture) return "uses an emissive texture";
            const ZJ = null !== (wZ = eJ.alphaMode) && void 0 !== wZ ? wZ : "OPAQUE";
            if ("OPAQUE" !== ZJ && "MASK" !== ZJ && "BLEND" !== ZJ) return PJ;
            const cJ = null === (LZ = eJ.pbrMetallicRoughness) || void 0 === LZ ? void 0 : LZ.baseColorTexture;
            if (cJ) {
              var AZ, bZ, EZ, HZ, aZ;
              const ZJ = null !== (AZ = JJ.extensionsUsed) && void 0 !== AZ && AZ.includes("KHR_texture_transform") ? null === (bZ = cJ.extensions) || void 0 === bZ ? void 0 : bZ.KHR_texture_transform : void 0;
              if (0 !== (null !== (EZ = cJ.texCoord) && void 0 !== EZ ? EZ : 0) || 0 !== (null !== (HZ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.texCoord) && void 0 !== HZ ? HZ : 0)) return "uses a second UV set";
              const eJ = ZZ[cJ.index];
              if (!eJ || !qJ(eJ.source, cZ.length) || void 0 !== eJ.sampler && !qJ(eJ.sampler, null === (aZ = JJ.samplers) || void 0 === aZ ? void 0 : aZ.length)) return PJ
            }
          }
          for (const eJ of cZ) {
            if (void 0 !== eJ.uri) return xJ;
            if (void 0 === eJ.bufferView) return PJ;
            const cJ = aJ(JJ, ZJ, eJ.bufferView);
            if (!cJ) return PJ;
            if ("image/png" !== eJ.mimeType) {
              var vZ, zZ, QZ;
              return `has ${EJ(null!==(vZ=null!==(zZ={"image/jpeg":"JPEG","image/webp":"WebP","image/ktx2":"KTX2"}[null!==(QZ=eJ.mimeType)&&void 0!==QZ?QZ:""])&&void 0!==zZ?zZ:eJ.mimeType)&&void 0!==vZ?vZ:"untyped")} image`
            }
            if (!bJ(cJ)) return `has ${EJ(AJ(cJ))} image`;
            const nJ = new DataView(cJ.buffer, cJ.byteOffset, cJ.byteLength),
              WJ = nJ.getUint32(16),
              FJ = nJ.getUint32(20);
            if (WJ > sJ.imageSide || FJ > sJ.imageSide) return `has a ${WJ} \xd7 ${FJ} image (the limit is ${sJ.imageSide})`
          }
          return null
        }(JJ, ZJ)
      } catch {
        return PJ
      }
    }

    function VJ(JJ) {
      const ZJ = zJ(JJ.byteLength);
      if (ZJ) return ZJ;
      try {
        const {
          json: ZJ,
          bin: cJ
        } = (0, eJ.G)(JJ);
        return QJ(ZJ, cJ)
      } catch (cJ) {
        if (cJ instanceof eJ.q) return cJ.reason;
        throw cJ
      }
    }
  },
  35561: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => CJ,
      i: () => RJ,
      m: () => gJ,
      o: () => WJ,
      q: () => nJ,
      u: () => tJ,
      y: () => hJ,
      C: () => SJ,
      D: () => PJ,
      G: () => iJ
    });
    const eJ = 1179937895,
      sJ = 1313821514;
    class nJ extends Error {
      constructor(JJ) {
        super(`GLB refused: it ${JJ}`), this.reason = JJ, this.name = "GlbRefused"
      }
    }
    class WJ extends Error {
      constructor(JJ) {
        super(JJ), this.name = "GlbError"
      }
    }

    function PJ(JJ) {
      return Reflect.get(JJ, "scene")
    }
    const xJ = 5130562,
      FJ = "is not a binary glTF 2.0 file";

    function iJ(JJ) {
      var ZJ;
      const cJ = JJ instanceof Uint8Array ? JJ : new Uint8Array(JJ),
        WJ = function(JJ) {
          const ZJ = new DataView(JJ.buffer, JJ.byteOffset, JJ.byteLength);
          if (JJ.byteLength < 20 || ZJ.getUint32(0, !0) !== eJ || 2 !== ZJ.getUint32(4, !0)) return null;
          const cJ = Math.min(ZJ.getUint32(8, !0), JJ.byteLength),
            nJ = ZJ.getUint32(12, !0);
          if (ZJ.getUint32(16, !0) !== sJ || 20 + nJ > cJ) return null;
          let WJ;
          try {
            WJ = JSON.parse((new TextDecoder).decode(JJ.subarray(20, 20 + nJ)))
          } catch {
            return null
          }
          return "object" === typeof WJ && null !== WJ ? {
            json: WJ,
            jsonEnd: 20 + nJ,
            length: cJ
          } : null
        }(cJ);
      if (null === WJ) throw new nJ(FJ);
      const PJ = WJ.json,
        {
          jsonEnd: iJ,
          length: hJ
        } = WJ,
        SJ = new DataView(cJ.buffer, cJ.byteOffset, cJ.byteLength);
      let RJ = -1,
        CJ = 0;
      for (let eJ = iJ; eJ < hJ;) {
        if (eJ + 8 > hJ) throw new nJ(FJ);
        const JJ = SJ.getUint32(eJ, !0),
          ZJ = SJ.getUint32(eJ + 4, !0);
        if (eJ + 8 + JJ > hJ || ZJ === sJ || ZJ === xJ && -1 !== RJ) throw new nJ(FJ);
        ZJ === xJ && (RJ = eJ + 8, CJ = JJ), eJ += 8 + JJ
      }
      let tJ = null;
      const gJ = null === (ZJ = PJ.buffers) || void 0 === ZJ ? void 0 : ZJ[0];
      if (-1 !== RJ && gJ && void 0 === gJ.uri) {
        if (!(gJ.byteLength >= 0) || gJ.byteLength > CJ) throw new nJ(FJ);
        tJ = new Uint8Array(cJ.buffer, cJ.byteOffset + RJ, gJ.byteLength)
      }
      return {
        json: PJ,
        bin: tJ,
        fileBytes: cJ.byteLength
      }
    }

    function hJ(JJ) {
      const ZJ = JJ.slice(JJ.indexOf(",") + 1),
        cJ = Uint8Array.fromBase64;
      if (cJ) return cJ(ZJ).buffer;
      const eJ = atob(ZJ),
        sJ = new Uint8Array(eJ.length);
      for (let nJ = 0; nJ < eJ.length; nJ++) sJ[nJ] = eJ.charCodeAt(nJ);
      return sJ.buffer
    }
    async function SJ(JJ) {
      if (JJ.startsWith("data:")) return hJ(JJ);
      const ZJ = await fetch(JJ);
      if (!ZJ.ok) throw new WJ(`fetching ${JJ} failed: ${ZJ.status} ${ZJ.statusText}`);
      return await ZJ.arrayBuffer()
    }
    const RJ = {
        5120: "i8",
        5121: "u8",
        5122: "i16",
        5123: "u16",
        5125: "u32",
        5126: "f32"
      },
      CJ = {
        5120: 1,
        5121: 1,
        5122: 2,
        5123: 2,
        5125: 4,
        5126: 4
      },
      tJ = {
        SCALAR: 1,
        VEC2: 2,
        VEC3: 3,
        VEC4: 4,
        MAT2: 4,
        MAT3: 9,
        MAT4: 16
      },
      gJ = [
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
for (const JJ in modules) Object.freeze(modules[JJ]);