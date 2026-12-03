export const id = 258;
export const ids = [258];
export const modules = {
  36812: (II, RI, sI) => {
    sI.d(RI, {
      e: () => ZI,
      i: () => nI,
      l: () => jI
    });
    var WI = sI(36815);
    const QI = {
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
      TI = {
        items: 1024,
        perFile: 1024,
        surfaces: 256,
        few: 64,
        bounds: 16,
        attributeMembers: 32
      },
      eI = 1048576,
      gI = "is not a binary glTF 2.0 file",
      MI = "loads data from outside the file",
      OI = new Set(["KHR_draco_mesh_compression", "KHR_materials_unlit", "KHR_texture_transform", "KHR_materials_specular", "KHR_materials_ior", "KHR_materials_anisotropy"]),
      lI = {
        POSITION: "VEC3",
        NORMAL: "VEC3",
        TEXCOORD_0: "VEC2",
        COLOR_0: "VEC4"
      },
      AI = {
        type: "VEC2",
        componentTypes: [5126, 5121, 5123]
      },
      cI = {
        TANGENT: {
          type: "VEC4",
          componentTypes: [5126]
        },
        TEXCOORD_1: AI,
        TEXCOORD_2: AI,
        TEXCOORD_3: AI,
        TEXCOORD_4: AI,
        TEXCOORD_5: AI
      },
      zI = new Set(WI.i.map((II => {
        let [RI] = II;
        return RI
      }))),
      JI = {
        1: "line",
        2: "line loop",
        3: "line strip",
        5: "triangle strip",
        6: "triangle fan"
      },
      qI = 5126;

    function XI(II) {
      return II.toLocaleString("en-US")
    }

    function wI(II, RI, sI) {
      return II > RI ? `has ${XI(II)} ${sI} (the limit is ${XI(RI)})` : null
    }

    function EI(II, RI) {
      return Number.isInteger(II) && II >= 0 && II < (null !== RI && void 0 !== RI ? RI : 0)
    }

    function kI(II) {
      return Number.isInteger(II) && II >= 0
    }

    function bI(II, RI) {
      return void 0 !== II && (!Array.isArray(II) || II.length > RI)
    }

    function xI(II, RI) {
      return "object" === typeof II && null !== II && Object.keys(II).length > RI
    }

    function SI(II) {
      var RI;
      return `${II.normalized?"normalized ":""}${null!==(RI=WI.h[II.componentType])&&void 0!==RI?RI:II.componentType} ${II.type}`
    }

    function HI(II) {
      const RI = RI => {
        var sI;
        return null !== (sI = II[RI]) && void 0 !== sI ? sI : -1
      };
      return 255 === RI(0) && 216 === RI(1) ? "JPEG" : 82 === RI(0) && 73 === RI(1) && 87 === RI(8) && 69 === RI(9) ? "WebP" : 171 === RI(0) && 75 === RI(1) && 84 === RI(2) && 88 === RI(3) ? "KTX2" : "non-PNG"
    }

    function pI(II) {
      return II.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((RI, sI) => II[sI] === RI)) && 73 === II[12] && 72 === II[13] && 68 === II[14] && 82 === II[15]
    }

    function vI(II) {
      return /^[aeiou]/i.test(II) ? `an ${II}` : `a ${II}`
    }

    function KI(II) {
      const RI = II.byteStride;
      return void 0 === RI || Number.isInteger(RI) && RI >= 4 && RI <= 252 && RI % 4 === 0
    }

    function rI(II, RI, sI) {
      var WI, QI;
      const TI = null === (WI = II.bufferViews) || void 0 === WI ? void 0 : WI[sI];
      if (!TI || !RI || 0 !== TI.buffer) return null;
      const eI = null !== (QI = TI.byteOffset) && void 0 !== QI ? QI : 0;
      return !kI(eI) || !kI(TI.byteLength) || eI + TI.byteLength > RI.byteLength ? null : RI.subarray(eI, eI + TI.byteLength)
    }

    function dI(II, RI) {
      var sI, QI, TI;
      const eI = WI.t[RI.type],
        gI = WI.d[RI.componentType];
      if (!eI || !gI || !Number.isInteger(RI.count) || RI.count < 0) return !1;
      if (void 0 === RI.bufferView) return !0;
      const MI = null === (sI = II.bufferViews) || void 0 === sI ? void 0 : sI[RI.bufferView],
        OI = null !== (QI = RI.byteOffset) && void 0 !== QI ? QI : 0;
      if (!MI || !kI(OI) || OI % gI !== 0) return !1;
      const lI = eI * gI,
        AI = null !== (TI = MI.byteStride) && void 0 !== TI ? TI : lI;
      if (AI < lI) return !1;
      return (0 === RI.count ? 0 : OI + AI * (RI.count - 1) + lI) <= MI.byteLength
    }

    function jI(II) {
      return II > QI.fileBytes ? `is ${(II/eI).toFixed(1)} MiB (the limit is ${QI.fileBytes/eI} MiB)` : null
    }

    function nI(II, RI) {
      try {
        return function(II, RI) {
          var sI, eI, AI, XI, kI, jI, nI, ZI, LI, CI, FI, iI, mI, VI, DI, BI, tI;
          const fI = Array.isArray(II.extensionsUsed) && II.extensionsUsed.includes("KHR_draco_mesh_compression");
          if (function(II, RI) {
              var sI, WI;
              const {
                items: QI,
                perFile: eI,
                surfaces: gI,
                few: MI,
                bounds: OI,
                attributeMembers: lI
              } = TI;
              if (bI(II.extensionsRequired, MI) || bI(II.animations, 1 / 0) || bI(II.skins, 1 / 0)) return !0;
              if (null !== (sI = II.animations) && void 0 !== sI && sI.length || null !== (WI = II.skins) && void 0 !== WI && WI.length) return !1;
              if ([
                  [II.buffers, MI],
                  [II.scenes, MI],
                  [II.bufferViews, QI],
                  [II.accessors, QI],
                  [II.nodes, QI],
                  [II.meshes, QI],
                  [II.materials, gI],
                  [II.textures, gI],
                  [II.samplers, gI],
                  [II.images, gI]
                ].some((II => {
                  let [RI, sI] = II;
                  return bI(RI, sI)
                }))) return !0;
              for (const TI of null !== (AI = II.accessors) && void 0 !== AI ? AI : []) {
                var AI, cI, zI;
                if (Number.isInteger(TI.count) && (!Number.isSafeInteger(TI.count) || Object.is(TI.count, -0)) || bI(null !== (cI = TI.min) && void 0 !== cI ? cI : void 0, OI) || bI(null !== (zI = TI.max) && void 0 !== zI ? zI : void 0, OI)) return !0
              }
              for (const TI of null !== (JI = II.scenes) && void 0 !== JI ? JI : []) {
                var JI;
                if (bI(TI.nodes, QI)) return !0
              }
              let qI = 0;
              for (const TI of null !== (XI = II.nodes) && void 0 !== XI ? XI : []) {
                var XI, wI, EI;
                if (bI(TI.children, eI)) return !0;
                qI += null !== (wI = null === (EI = TI.children) || void 0 === EI ? void 0 : EI.length) && void 0 !== wI ? wI : 0
              }
              if (qI > eI) return !0;
              let kI = 0;
              for (const TI of null !== (SI = II.meshes) && void 0 !== SI ? SI : []) {
                var SI;
                if (!Array.isArray(TI.primitives)) return !0;
                if (kI += TI.primitives.length, kI > eI) return !0;
                for (const II of TI.primitives) {
                  var HI;
                  const sI = RI ? null === (HI = II.extensions) || void 0 === HI ? void 0 : HI.KHR_draco_mesh_compression : void 0;
                  if (xI(II.attributes, lI) || xI(null === sI || void 0 === sI ? void 0 : sI.attributes, lI)) return !0
                }
              }
              return !1
            }(II, fI)) return gI;
          const YI = null === (sI = II.asset) || void 0 === sI ? void 0 : sI.version;
          if ("string" !== typeof YI || !/^2\.\d+/.test(YI)) return `uses glTF version ${null!==YI&&void 0!==YI?YI:"(none)"}`;
          const UI = null === (eI = II.asset) || void 0 === eI ? void 0 : eI.minVersion;
          if (void 0 !== UI && "2.0" !== UI) return `uses glTF version ${UI}`;
          for (const WI of null !== (GI = II.extensionsRequired) && void 0 !== GI ? GI : []) {
            var GI;
            if (!OI.has(WI)) return `requires the glTF extension ${WI}`
          }
          if (null !== (AI = II.animations) && void 0 !== AI && AI.length) return "has animations";
          if (null !== (XI = II.skins) && void 0 !== XI && XI.length) return "uses skins";
          const uI = null !== (kI = II.buffers) && void 0 !== kI ? kI : [];
          for (const [WI, QI] of uI.entries()) {
            if (void 0 !== QI.uri) return MI;
            if (WI > 0 || !RI) return gI
          }
          for (const [WI, QI] of(null !== (NI = II.bufferViews) && void 0 !== NI ? NI : []).entries()) {
            var NI;
            if (!rI(II, RI, WI) || !KI(QI)) return gI
          }
          const aI = null !== (jI = II.accessors) && void 0 !== jI ? jI : [];
          for (const WI of aI) {
            if (void 0 !== WI.sparse) return "uses sparse accessors";
            const RI = Number.isInteger(WI.count) ? wI(WI.count, QI.accessorElements, "elements in an accessor") : null;
            if (RI) return RI;
            if (!dI(II, WI)) return gI
          }
          const oI = null !== (nI = II.scenes) && void 0 !== nI ? nI : [];
          if (1 !== oI.length) return `has ${oI.length} scenes`;
          const PI = (0, WI.z)(II);
          if (void 0 !== PI && 0 !== PI) return gI;
          const yI = null !== (ZI = II.nodes) && void 0 !== ZI ? ZI : [],
            hI = null !== (LI = II.meshes) && void 0 !== LI ? LI : [],
            IR = null !== (CI = II.materials) && void 0 !== CI ? CI : [],
            RR = null !== (FI = II.textures) && void 0 !== FI ? FI : [],
            sR = null !== (iI = II.images) && void 0 !== iI ? iI : [],
            WR = null !== (mI = null !== (VI = null !== (DI = wI(yI.length, QI.nodes, "nodes")) && void 0 !== DI ? DI : wI(hI.length, QI.meshes, "meshes")) && void 0 !== VI ? VI : wI(IR.length, QI.materials, "materials")) && void 0 !== mI ? mI : wI(sR.length, QI.images, "images");
          if (WR) return WR;
          const QR = new Set;
          for (const WI of yI)
            for (const II of null !== (TR = WI.children) && void 0 !== TR ? TR : []) {
              var TR;
              if (!EI(II, yI.length) || QR.has(II)) return gI;
              QR.add(II)
            }
          const eR = new Set,
            gR = II => {
              var RI;
              return !eR.has(II) && (eR.add(II), (null !== (RI = yI[II].children) && void 0 !== RI ? RI : []).every(gR))
            };
          for (const WI of null !== (MR = oI[0].nodes) && void 0 !== MR ? MR : []) {
            var MR;
            if (!EI(WI, yI.length) || QR.has(WI) || !gR(WI)) return gI
          }
          for (const WI of yI) {
            if (void 0 !== WI.matrix) return "uses node matrices";
            if (void 0 !== WI.skin) return "uses skins";
            if (void 0 !== WI.weights) return "uses morph targets";
            if (void 0 !== WI.mesh && !EI(WI.mesh, hI.length)) return gI;
            const II = [
              [WI.translation, 3],
              [WI.rotation, 4],
              [WI.scale, 3]
            ];
            for (const [RI, sI] of II)
              if (void 0 !== RI && (!Array.isArray(RI) || RI.length !== sI || !RI.every((II => Number.isFinite(II))))) return gI
          }
          let OR = -1,
            lR = 0,
            AR = 0,
            cR = null;
          for (const QI of hI) {
            if (void 0 !== QI.weights) return "uses morph targets";
            if (0 === QI.primitives.length) return gI;
            for (const sI of QI.primitives) {
              var zR, JR;
              const QI = null !== (zR = sI.mode) && void 0 !== zR ? zR : 4;
              var qR;
              if (4 !== QI && 0 !== QI) return `uses ${null!==(qR=JI[QI])&&void 0!==qR?qR:`mode ${QI}`} primitives`;
              if (void 0 !== sI.targets) return "uses morph targets";
              if (void 0 !== sI.material && !EI(sI.material, IR.length)) return gI;
              const TI = fI ? null === (JR = sI.extensions) || void 0 === JR ? void 0 : JR.KHR_draco_mesh_compression : void 0;
              if (TI) {
                if (4 !== QI) return "uses Draco-compressed points";
                if (!rI(II, RI, TI.bufferView) || "object" !== typeof TI.attributes) return gI
              }
              const eI = sI.attributes;
              if ("object" !== typeof eI || null === eI) return gI;
              if (void 0 === eI.POSITION) return "has a primitive with no positions";
              if (!EI(eI.POSITION, aI.length)) return gI;
              const MI = aI[eI.POSITION].count;
              for (const [II, RI] of Object.entries(eI)) {
                if (!EI(RI, aI.length)) return gI;
                if (/^(JOINTS|WEIGHTS)_\d+$/.test(II)) return "uses skins";
                const sI = aI[RI],
                  WI = lI[II];
                if (WI && (sI.componentType !== qI || sI.normalized || sI.type !== WI)) return `stores ${II} as ${SI(sI)}`;
                const QI = cI[II];
                if (QI && (sI.type !== QI.type || !QI.componentTypes.includes(sI.componentType) || sI.componentType === qI === !!sI.normalized)) return `stores ${II} as ${SI(sI)}`;
                if (zI.has(II) && sI.count !== MI) return "has vertex attributes of different lengths"
              }
              if (TI) {
                if (void 0 === sI.indices) return gI;
                for (const RI in TI.attributes)
                  if (zI.has(RI) && void 0 === eI[RI]) return gI;
                if (void 0 === TI.attributes.POSITION) return gI;
                const II = EI(sI.indices, aI.length) ? aI[sI.indices].count : -1;
                if (0 === II) return gI;
                if (-1 === OR) OR = TI.bufferView, lR = MI, AR = II;
                else {
                  cR ??= new Map([
                    [OR, [lR, AR]]
                  ]);
                  const RI = cR.get(TI.bufferView);
                  if (RI && (RI[0] !== MI || RI[1] !== II)) return gI;
                  cR.set(TI.bufferView, null !== RI && void 0 !== RI ? RI : [MI, II])
                }
              }
              let OI = MI;
              if (void 0 !== sI.indices) {
                if (!EI(sI.indices, aI.length)) return gI;
                const II = aI[sI.indices];
                if ("SCALAR" !== II.type) return gI;
                if (5121 === II.componentType) return "uses 8-bit indices";
                var XR;
                if (5123 !== II.componentType && 5125 !== II.componentType) return `stores indices as ${null!==(XR=WI.h[II.componentType])&&void 0!==XR?XR:II.componentType}`;
                if (!TI && void 0 === II.bufferView) return gI;
                OI = II.count
              }
              if (4 === QI && OI % 3 !== 0) return gI
            }
          }
          let wR = 0,
            ER = 0,
            kR = 0;
          for (let WI = 0; WI < yI.length; WI++) {
            const II = yI[WI].mesh;
            if (void 0 !== II && eR.has(WI))
              for (const RI of hI[II].primitives) kR++, wR += aI[RI.attributes.POSITION].count, void 0 !== RI.indices && (ER += aI[RI.indices].count)
          }
          const bR = null !== (BI = null !== (tI = wI(wR, QI.vertices, "vertices")) && void 0 !== tI ? tI : wI(ER, QI.indices, "indices")) && void 0 !== BI ? BI : wI(kR, QI.primitives, "primitives");
          if (bR) return bR;
          for (const WI of IR) {
            var xR, SR;
            if (void 0 !== WI.emissiveTexture) return "uses an emissive texture";
            const RI = null !== (xR = WI.alphaMode) && void 0 !== xR ? xR : "OPAQUE";
            if ("OPAQUE" !== RI && "MASK" !== RI && "BLEND" !== RI) return gI;
            const sI = null === (SR = WI.pbrMetallicRoughness) || void 0 === SR ? void 0 : SR.baseColorTexture;
            if (sI) {
              var HR, pR, vR, KR, rR;
              const RI = null !== (HR = II.extensionsUsed) && void 0 !== HR && HR.includes("KHR_texture_transform") ? null === (pR = sI.extensions) || void 0 === pR ? void 0 : pR.KHR_texture_transform : void 0;
              if (0 !== (null !== (vR = sI.texCoord) && void 0 !== vR ? vR : 0) || 0 !== (null !== (KR = null === RI || void 0 === RI ? void 0 : RI.texCoord) && void 0 !== KR ? KR : 0)) return "uses a second UV set";
              const WI = RR[sI.index];
              if (!WI || !EI(WI.source, sR.length) || void 0 !== WI.sampler && !EI(WI.sampler, null === (rR = II.samplers) || void 0 === rR ? void 0 : rR.length)) return gI
            }
          }
          for (const WI of sR) {
            if (void 0 !== WI.uri) return MI;
            if (void 0 === WI.bufferView) return gI;
            const sI = rI(II, RI, WI.bufferView);
            if (!sI) return gI;
            if ("image/png" !== WI.mimeType) {
              var dR, jR, nR;
              return `has ${vI(null!==(dR=null!==(jR={"image/jpeg":"JPEG","image/webp":"WebP","image/ktx2":"KTX2"}[null!==(nR=WI.mimeType)&&void 0!==nR?nR:""])&&void 0!==jR?jR:WI.mimeType)&&void 0!==dR?dR:"untyped")} image`
            }
            if (!pI(sI)) return `has ${vI(HI(sI))} image`;
            const TI = new DataView(sI.buffer, sI.byteOffset, sI.byteLength),
              eI = TI.getUint32(16),
              OI = TI.getUint32(20);
            if (eI > QI.imageSide || OI > QI.imageSide) return `has a ${eI} \xd7 ${OI} image (the limit is ${QI.imageSide})`
          }
          return null
        }(II, RI)
      } catch {
        return gI
      }
    }

    function ZI(II) {
      const RI = jI(II.byteLength);
      if (RI) return RI;
      try {
        const {
          json: RI,
          bin: sI
        } = (0, WI.A)(II);
        return nI(RI, sI)
      } catch (sI) {
        if (sI instanceof WI.p) return sI.reason;
        throw sI
      }
    }
  },
  36815: (II, RI, sI) => {
    sI.d(RI, {
      d: () => JI,
      h: () => zI,
      i: () => XI,
      l: () => eI,
      p: () => TI,
      t: () => qI,
      w: () => AI,
      y: () => cI,
      z: () => gI,
      A: () => lI
    });
    const WI = 1179937895,
      QI = 1313821514;
    class TI extends Error {
      constructor(II) {
        super(`GLB refused: it ${II}`), this.reason = II, this.name = "GlbRefused"
      }
    }
    class eI extends Error {
      constructor(II) {
        super(II), this.name = "GlbError"
      }
    }

    function gI(II) {
      return Reflect.get(II, "scene")
    }
    const MI = 5130562,
      OI = "is not a binary glTF 2.0 file";

    function lI(II) {
      var RI;
      const sI = II instanceof Uint8Array ? II : new Uint8Array(II),
        eI = function(II) {
          const RI = new DataView(II.buffer, II.byteOffset, II.byteLength);
          if (II.byteLength < 20 || RI.getUint32(0, !0) !== WI || 2 !== RI.getUint32(4, !0)) return null;
          const sI = Math.min(RI.getUint32(8, !0), II.byteLength),
            TI = RI.getUint32(12, !0);
          if (RI.getUint32(16, !0) !== QI || 20 + TI > sI) return null;
          let eI;
          try {
            eI = JSON.parse((new TextDecoder).decode(II.subarray(20, 20 + TI)))
          } catch {
            return null
          }
          return "object" === typeof eI && null !== eI ? {
            json: eI,
            jsonEnd: 20 + TI,
            length: sI
          } : null
        }(sI);
      if (null === eI) throw new TI(OI);
      const gI = eI.json,
        {
          jsonEnd: lI,
          length: AI
        } = eI,
        cI = new DataView(sI.buffer, sI.byteOffset, sI.byteLength);
      let zI = -1,
        JI = 0;
      for (let WI = lI; WI < AI;) {
        if (WI + 8 > AI) throw new TI(OI);
        const II = cI.getUint32(WI, !0),
          RI = cI.getUint32(WI + 4, !0);
        if (WI + 8 + II > AI || RI === QI || RI === MI && -1 !== zI) throw new TI(OI);
        RI === MI && (zI = WI + 8, JI = II), WI += 8 + II
      }
      let qI = null;
      const XI = null === (RI = gI.buffers) || void 0 === RI ? void 0 : RI[0];
      if (-1 !== zI && XI && void 0 === XI.uri) {
        if (!(XI.byteLength >= 0) || XI.byteLength > JI) throw new TI(OI);
        qI = new Uint8Array(sI.buffer, sI.byteOffset + zI, XI.byteLength)
      }
      return {
        json: gI,
        bin: qI,
        fileBytes: sI.byteLength
      }
    }

    function AI(II) {
      const RI = II.slice(II.indexOf(",") + 1),
        sI = Uint8Array.fromBase64;
      if (sI) return sI(RI).buffer;
      const WI = atob(RI),
        QI = new Uint8Array(WI.length);
      for (let TI = 0; TI < WI.length; TI++) QI[TI] = WI.charCodeAt(TI);
      return QI.buffer
    }
    async function cI(II) {
      if (II.startsWith("data:")) return AI(II);
      const RI = await fetch(II);
      if (!RI.ok) throw new eI(`fetching ${II} failed: ${RI.status} ${RI.statusText}`);
      return await RI.arrayBuffer()
    }
    const zI = {
        5120: "i8",
        5121: "u8",
        5122: "i16",
        5123: "u16",
        5125: "u32",
        5126: "f32"
      },
      JI = {
        5120: 1,
        5121: 1,
        5122: 2,
        5123: 2,
        5125: 4,
        5126: 4
      },
      qI = {
        SCALAR: 1,
        VEC2: 2,
        VEC3: 3,
        VEC4: 4,
        MAT2: 4,
        MAT3: 9,
        MAT4: 16
      },
      XI = [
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
for (const II in modules) Object.freeze(modules[II]);