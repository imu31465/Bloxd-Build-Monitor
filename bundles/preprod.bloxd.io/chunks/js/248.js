export const id = 248;
export const ids = [248];
export const modules = {
  36242: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => LF,
      f: () => TF,
      j: () => MF
    });
    var HF = pF(36246);
    const oF = {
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
      vF = {
        items: 1024,
        perFile: 1024,
        surfaces: 256,
        few: 64,
        bounds: 16,
        attributeMembers: 32
      },
      WF = 1048576,
      tF = "is not a binary glTF 2.0 file",
      KF = "loads data from outside the file",
      zF = new Set(["KHR_draco_mesh_compression", "KHR_materials_unlit", "KHR_texture_transform", "KHR_materials_specular", "KHR_materials_ior", "KHR_materials_anisotropy"]),
      CF = {
        POSITION: "VEC3",
        NORMAL: "VEC3",
        TEXCOORD_0: "VEC2",
        COLOR_0: "VEC4"
      },
      qF = {
        type: "VEC2",
        componentTypes: [5126, 5121, 5123]
      },
      gF = {
        TANGENT: {
          type: "VEC4",
          componentTypes: [5126]
        },
        TEXCOORD_1: qF,
        TEXCOORD_2: qF,
        TEXCOORD_3: qF,
        TEXCOORD_4: qF,
        TEXCOORD_5: qF
      },
      iF = new Set(HF.h.map((FF => {
        let [jF] = FF;
        return jF
      }))),
      lF = {
        1: "line",
        2: "line loop",
        3: "line strip",
        5: "triangle strip",
        6: "triangle fan"
      },
      sF = 5126;

    function ZF(FF) {
      return FF.toLocaleString("en-US")
    }

    function yF(FF, jF, pF) {
      return FF > jF ? `has ${ZF(FF)} ${pF} (the limit is ${ZF(jF)})` : null
    }

    function JF(FF, jF) {
      return Number.isInteger(FF) && FF >= 0 && FF < (null !== jF && void 0 !== jF ? jF : 0)
    }

    function RF(FF) {
      return Number.isInteger(FF) && FF >= 0
    }

    function DF(FF, jF) {
      return void 0 !== FF && (!Array.isArray(FF) || FF.length > jF)
    }

    function hF(FF, jF) {
      return "object" === typeof FF && null !== FF && Object.keys(FF).length > jF
    }

    function bF(FF) {
      var jF;
      return `${FF.normalized?"normalized ":""}${null!==(jF=HF.f[FF.componentType])&&void 0!==jF?jF:FF.componentType} ${FF.type}`
    }

    function OF(FF) {
      const jF = jF => {
        var pF;
        return null !== (pF = FF[jF]) && void 0 !== pF ? pF : -1
      };
      return 255 === jF(0) && 216 === jF(1) ? "JPEG" : 82 === jF(0) && 73 === jF(1) && 87 === jF(8) && 69 === jF(9) ? "WebP" : 171 === jF(0) && 75 === jF(1) && 84 === jF(2) && 88 === jF(3) ? "KTX2" : "non-PNG"
    }

    function YF(FF) {
      return FF.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((jF, pF) => FF[pF] === jF)) && 73 === FF[12] && 72 === FF[13] && 68 === FF[14] && 82 === FF[15]
    }

    function XF(FF) {
      return /^[aeiou]/i.test(FF) ? `an ${FF}` : `a ${FF}`
    }

    function QF(FF) {
      const jF = FF.byteStride;
      return void 0 === jF || Number.isInteger(jF) && jF >= 4 && jF <= 252 && jF % 4 === 0
    }

    function mF(FF, jF, pF) {
      var HF, oF;
      const vF = null === (HF = FF.bufferViews) || void 0 === HF ? void 0 : HF[pF];
      if (!vF || !jF || 0 !== vF.buffer) return null;
      const WF = null !== (oF = vF.byteOffset) && void 0 !== oF ? oF : 0;
      return !RF(WF) || !RF(vF.byteLength) || WF + vF.byteLength > jF.byteLength ? null : jF.subarray(WF, WF + vF.byteLength)
    }

    function IF(FF, jF) {
      var pF, oF, vF;
      const WF = HF.p[jF.type],
        tF = HF.d[jF.componentType];
      if (!WF || !tF || !Number.isInteger(jF.count) || jF.count < 0) return !1;
      if (void 0 === jF.bufferView) return !0;
      const KF = null === (pF = FF.bufferViews) || void 0 === pF ? void 0 : pF[jF.bufferView],
        zF = null !== (oF = jF.byteOffset) && void 0 !== oF ? oF : 0;
      if (!KF || !RF(zF) || zF % tF !== 0) return !1;
      const CF = WF * tF,
        qF = null !== (vF = KF.byteStride) && void 0 !== vF ? vF : CF;
      if (qF < CF) return !1;
      return (0 === jF.count ? 0 : zF + qF * (jF.count - 1) + CF) <= KF.byteLength
    }

    function MF(FF) {
      return FF > oF.fileBytes ? `is ${(FF/WF).toFixed(1)} MiB (the limit is ${oF.fileBytes/WF} MiB)` : null
    }

    function TF(FF, jF) {
      try {
        return function(FF, jF) {
          var pF, WF, qF, ZF, RF, MF, TF, LF, xF, fF, aF, VF, EF, dF, nF, BF, AF;
          const UF = Array.isArray(FF.extensionsUsed) && FF.extensionsUsed.includes("KHR_draco_mesh_compression");
          if (function(FF, jF) {
              var pF, HF;
              const {
                items: oF,
                perFile: WF,
                surfaces: tF,
                few: KF,
                bounds: zF,
                attributeMembers: CF
              } = vF;
              if (DF(FF.extensionsRequired, KF) || DF(FF.animations, 1 / 0) || DF(FF.skins, 1 / 0)) return !0;
              if (null !== (pF = FF.animations) && void 0 !== pF && pF.length || null !== (HF = FF.skins) && void 0 !== HF && HF.length) return !1;
              if ([
                  [FF.buffers, KF],
                  [FF.scenes, KF],
                  [FF.bufferViews, oF],
                  [FF.accessors, oF],
                  [FF.nodes, oF],
                  [FF.meshes, oF],
                  [FF.materials, tF],
                  [FF.textures, tF],
                  [FF.samplers, tF],
                  [FF.images, tF]
                ].some((FF => {
                  let [jF, pF] = FF;
                  return DF(jF, pF)
                }))) return !0;
              for (const vF of null !== (qF = FF.accessors) && void 0 !== qF ? qF : []) {
                var qF, gF, iF;
                if (Number.isInteger(vF.count) && (!Number.isSafeInteger(vF.count) || Object.is(vF.count, -0)) || DF(null !== (gF = vF.min) && void 0 !== gF ? gF : void 0, zF) || DF(null !== (iF = vF.max) && void 0 !== iF ? iF : void 0, zF)) return !0
              }
              for (const vF of null !== (lF = FF.scenes) && void 0 !== lF ? lF : []) {
                var lF;
                if (DF(vF.nodes, oF)) return !0
              }
              let sF = 0;
              for (const vF of null !== (ZF = FF.nodes) && void 0 !== ZF ? ZF : []) {
                var ZF, yF, JF;
                if (DF(vF.children, WF)) return !0;
                sF += null !== (yF = null === (JF = vF.children) || void 0 === JF ? void 0 : JF.length) && void 0 !== yF ? yF : 0
              }
              if (sF > WF) return !0;
              let RF = 0;
              for (const vF of null !== (bF = FF.meshes) && void 0 !== bF ? bF : []) {
                var bF;
                if (!Array.isArray(vF.primitives)) return !0;
                if (RF += vF.primitives.length, RF > WF) return !0;
                for (const FF of vF.primitives) {
                  var OF;
                  const pF = jF ? null === (OF = FF.extensions) || void 0 === OF ? void 0 : OF.KHR_draco_mesh_compression : void 0;
                  if (hF(FF.attributes, CF) || hF(null === pF || void 0 === pF ? void 0 : pF.attributes, CF)) return !0
                }
              }
              return !1
            }(FF, UF)) return tF;
          const eF = null === (pF = FF.asset) || void 0 === pF ? void 0 : pF.version;
          if ("string" !== typeof eF || !/^2\.\d+/.test(eF)) return `uses glTF version ${null!==eF&&void 0!==eF?eF:"(none)"}`;
          const GF = null === (WF = FF.asset) || void 0 === WF ? void 0 : WF.minVersion;
          if (void 0 !== GF && "2.0" !== GF) return `uses glTF version ${GF}`;
          for (const HF of null !== (SF = FF.extensionsRequired) && void 0 !== SF ? SF : []) {
            var SF;
            if (!zF.has(HF)) return `requires the glTF extension ${HF}`
          }
          if (null !== (qF = FF.animations) && void 0 !== qF && qF.length) return "has animations";
          if (null !== (ZF = FF.skins) && void 0 !== ZF && ZF.length) return "uses skins";
          const wF = null !== (RF = FF.buffers) && void 0 !== RF ? RF : [];
          for (const [HF, oF] of wF.entries()) {
            if (void 0 !== oF.uri) return KF;
            if (HF > 0 || !jF) return tF
          }
          for (const [HF, oF] of(null !== (cF = FF.bufferViews) && void 0 !== cF ? cF : []).entries()) {
            var cF;
            if (!mF(FF, jF, HF) || !QF(oF)) return tF
          }
          const uF = null !== (MF = FF.accessors) && void 0 !== MF ? MF : [];
          for (const HF of uF) {
            if (void 0 !== HF.sparse) return "uses sparse accessors";
            const jF = Number.isInteger(HF.count) ? yF(HF.count, oF.accessorElements, "elements in an accessor") : null;
            if (jF) return jF;
            if (!IF(FF, HF)) return tF
          }
          const rF = null !== (TF = FF.scenes) && void 0 !== TF ? TF : [];
          if (1 !== rF.length) return `has ${rF.length} scenes`;
          const kF = (0, HF.x)(FF);
          if (void 0 !== kF && 0 !== kF) return tF;
          const PF = null !== (LF = FF.nodes) && void 0 !== LF ? LF : [],
            NF = null !== (xF = FF.meshes) && void 0 !== xF ? xF : [],
            Fj = null !== (fF = FF.materials) && void 0 !== fF ? fF : [],
            jj = null !== (aF = FF.textures) && void 0 !== aF ? aF : [],
            pj = null !== (VF = FF.images) && void 0 !== VF ? VF : [],
            Hj = null !== (EF = null !== (dF = null !== (nF = yF(PF.length, oF.nodes, "nodes")) && void 0 !== nF ? nF : yF(NF.length, oF.meshes, "meshes")) && void 0 !== dF ? dF : yF(Fj.length, oF.materials, "materials")) && void 0 !== EF ? EF : yF(pj.length, oF.images, "images");
          if (Hj) return Hj;
          const oj = new Set;
          for (const HF of PF)
            for (const FF of null !== (vj = HF.children) && void 0 !== vj ? vj : []) {
              var vj;
              if (!JF(FF, PF.length) || oj.has(FF)) return tF;
              oj.add(FF)
            }
          const Wj = new Set,
            tj = FF => {
              var jF;
              return !Wj.has(FF) && (Wj.add(FF), (null !== (jF = PF[FF].children) && void 0 !== jF ? jF : []).every(tj))
            };
          for (const HF of null !== (Kj = rF[0].nodes) && void 0 !== Kj ? Kj : []) {
            var Kj;
            if (!JF(HF, PF.length) || oj.has(HF) || !tj(HF)) return tF
          }
          for (const HF of PF) {
            if (void 0 !== HF.matrix) return "uses node matrices";
            if (void 0 !== HF.skin) return "uses skins";
            if (void 0 !== HF.weights) return "uses morph targets";
            if (void 0 !== HF.mesh && !JF(HF.mesh, NF.length)) return tF;
            const FF = [
              [HF.translation, 3],
              [HF.rotation, 4],
              [HF.scale, 3]
            ];
            for (const [jF, pF] of FF)
              if (void 0 !== jF && (!Array.isArray(jF) || jF.length !== pF || !jF.every((FF => Number.isFinite(FF))))) return tF
          }
          let zj = -1,
            Cj = 0,
            qj = 0,
            gj = null;
          for (const oF of NF) {
            if (void 0 !== oF.weights) return "uses morph targets";
            if (0 === oF.primitives.length) return tF;
            for (const pF of oF.primitives) {
              var ij, lj;
              const oF = null !== (ij = pF.mode) && void 0 !== ij ? ij : 4;
              var sj;
              if (4 !== oF && 0 !== oF) return `uses ${null!==(sj=lF[oF])&&void 0!==sj?sj:`mode ${oF}`} primitives`;
              if (void 0 !== pF.targets) return "uses morph targets";
              if (void 0 !== pF.material && !JF(pF.material, Fj.length)) return tF;
              const vF = UF ? null === (lj = pF.extensions) || void 0 === lj ? void 0 : lj.KHR_draco_mesh_compression : void 0;
              if (vF) {
                if (4 !== oF) return "uses Draco-compressed points";
                if (!mF(FF, jF, vF.bufferView) || "object" !== typeof vF.attributes) return tF
              }
              const WF = pF.attributes;
              if ("object" !== typeof WF || null === WF) return tF;
              if (void 0 === WF.POSITION) return "has a primitive with no positions";
              if (!JF(WF.POSITION, uF.length)) return tF;
              const KF = uF[WF.POSITION].count;
              for (const [FF, jF] of Object.entries(WF)) {
                if (!JF(jF, uF.length)) return tF;
                if (/^(JOINTS|WEIGHTS)_\d+$/.test(FF)) return "uses skins";
                const pF = uF[jF],
                  HF = CF[FF];
                if (HF && (pF.componentType !== sF || pF.normalized || pF.type !== HF)) return `stores ${FF} as ${bF(pF)}`;
                const oF = gF[FF];
                if (oF && (pF.type !== oF.type || !oF.componentTypes.includes(pF.componentType) || pF.componentType === sF === !!pF.normalized)) return `stores ${FF} as ${bF(pF)}`;
                if (iF.has(FF) && pF.count !== KF) return "has vertex attributes of different lengths"
              }
              if (vF) {
                if (void 0 === pF.indices) return tF;
                for (const jF in vF.attributes)
                  if (iF.has(jF) && void 0 === WF[jF]) return tF;
                if (void 0 === vF.attributes.POSITION) return tF;
                const FF = JF(pF.indices, uF.length) ? uF[pF.indices].count : -1;
                if (0 === FF) return tF;
                if (-1 === zj) zj = vF.bufferView, Cj = KF, qj = FF;
                else {
                  gj ??= new Map([
                    [zj, [Cj, qj]]
                  ]);
                  const jF = gj.get(vF.bufferView);
                  if (jF && (jF[0] !== KF || jF[1] !== FF)) return tF;
                  gj.set(vF.bufferView, null !== jF && void 0 !== jF ? jF : [KF, FF])
                }
              }
              let zF = KF;
              if (void 0 !== pF.indices) {
                if (!JF(pF.indices, uF.length)) return tF;
                const FF = uF[pF.indices];
                if ("SCALAR" !== FF.type) return tF;
                if (5121 === FF.componentType) return "uses 8-bit indices";
                var Zj;
                if (5123 !== FF.componentType && 5125 !== FF.componentType) return `stores indices as ${null!==(Zj=HF.f[FF.componentType])&&void 0!==Zj?Zj:FF.componentType}`;
                if (!vF && void 0 === FF.bufferView) return tF;
                zF = FF.count
              }
              if (4 === oF && zF % 3 !== 0) return tF
            }
          }
          let yj = 0,
            Jj = 0,
            Rj = 0;
          for (let HF = 0; HF < PF.length; HF++) {
            const FF = PF[HF].mesh;
            if (void 0 !== FF && Wj.has(HF))
              for (const jF of NF[FF].primitives) Rj++, yj += uF[jF.attributes.POSITION].count, void 0 !== jF.indices && (Jj += uF[jF.indices].count)
          }
          const Dj = null !== (BF = null !== (AF = yF(yj, oF.vertices, "vertices")) && void 0 !== AF ? AF : yF(Jj, oF.indices, "indices")) && void 0 !== BF ? BF : yF(Rj, oF.primitives, "primitives");
          if (Dj) return Dj;
          for (const HF of Fj) {
            var hj, bj;
            if (void 0 !== HF.emissiveTexture) return "uses an emissive texture";
            const jF = null !== (hj = HF.alphaMode) && void 0 !== hj ? hj : "OPAQUE";
            if ("OPAQUE" !== jF && "MASK" !== jF && "BLEND" !== jF) return tF;
            const pF = null === (bj = HF.pbrMetallicRoughness) || void 0 === bj ? void 0 : bj.baseColorTexture;
            if (pF) {
              var Oj, Yj, Xj, Qj, mj;
              const jF = null !== (Oj = FF.extensionsUsed) && void 0 !== Oj && Oj.includes("KHR_texture_transform") ? null === (Yj = pF.extensions) || void 0 === Yj ? void 0 : Yj.KHR_texture_transform : void 0;
              if (0 !== (null !== (Xj = pF.texCoord) && void 0 !== Xj ? Xj : 0) || 0 !== (null !== (Qj = null === jF || void 0 === jF ? void 0 : jF.texCoord) && void 0 !== Qj ? Qj : 0)) return "uses a second UV set";
              const HF = jj[pF.index];
              if (!HF || !JF(HF.source, pj.length) || void 0 !== HF.sampler && !JF(HF.sampler, null === (mj = FF.samplers) || void 0 === mj ? void 0 : mj.length)) return tF
            }
          }
          for (const HF of pj) {
            if (void 0 !== HF.uri) return KF;
            if (void 0 === HF.bufferView) return tF;
            const pF = mF(FF, jF, HF.bufferView);
            if (!pF) return tF;
            if ("image/png" !== HF.mimeType) {
              var Ij, Mj, Tj;
              return `has ${XF(null!==(Ij=null!==(Mj={"image/jpeg":"JPEG","image/webp":"WebP","image/ktx2":"KTX2"}[null!==(Tj=HF.mimeType)&&void 0!==Tj?Tj:""])&&void 0!==Mj?Mj:HF.mimeType)&&void 0!==Ij?Ij:"untyped")} image`
            }
            if (!YF(pF)) return `has ${XF(OF(pF))} image`;
            const vF = new DataView(pF.buffer, pF.byteOffset, pF.byteLength),
              WF = vF.getUint32(16),
              zF = vF.getUint32(20);
            if (WF > oF.imageSide || zF > oF.imageSide) return `has a ${WF} \xd7 ${zF} image (the limit is ${oF.imageSide})`
          }
          return null
        }(FF, jF)
      } catch {
        return tF
      }
    }

    function LF(FF) {
      const jF = MF(FF.byteLength);
      if (jF) return jF;
      try {
        const {
          json: jF,
          bin: pF
        } = (0, HF.z)(FF);
        return TF(jF, pF)
      } catch (pF) {
        if (pF instanceof HF.m) return pF.reason;
        throw pF
      }
    }
  },
  36246: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => lF,
      f: () => iF,
      h: () => ZF,
      l: () => WF,
      m: () => vF,
      p: () => sF,
      q: () => qF,
      u: () => gF,
      x: () => tF,
      z: () => CF
    });
    const HF = 1179937895,
      oF = 1313821514;
    class vF extends Error {
      constructor(FF) {
        super(`GLB refused: it ${FF}`), this.reason = FF, this.name = "GlbRefused"
      }
    }
    class WF extends Error {
      constructor(FF) {
        super(FF), this.name = "GlbError"
      }
    }

    function tF(FF) {
      return Reflect.get(FF, "scene")
    }
    const KF = 5130562,
      zF = "is not a binary glTF 2.0 file";

    function CF(FF) {
      var jF;
      const pF = FF instanceof Uint8Array ? FF : new Uint8Array(FF),
        WF = function(FF) {
          const jF = new DataView(FF.buffer, FF.byteOffset, FF.byteLength);
          if (FF.byteLength < 20 || jF.getUint32(0, !0) !== HF || 2 !== jF.getUint32(4, !0)) return null;
          const pF = Math.min(jF.getUint32(8, !0), FF.byteLength),
            vF = jF.getUint32(12, !0);
          if (jF.getUint32(16, !0) !== oF || 20 + vF > pF) return null;
          let WF;
          try {
            WF = JSON.parse((new TextDecoder).decode(FF.subarray(20, 20 + vF)))
          } catch {
            return null
          }
          return "object" === typeof WF && null !== WF ? {
            json: WF,
            jsonEnd: 20 + vF,
            length: pF
          } : null
        }(pF);
      if (null === WF) throw new vF(zF);
      const tF = WF.json,
        {
          jsonEnd: CF,
          length: qF
        } = WF,
        gF = new DataView(pF.buffer, pF.byteOffset, pF.byteLength);
      let iF = -1,
        lF = 0;
      for (let HF = CF; HF < qF;) {
        if (HF + 8 > qF) throw new vF(zF);
        const FF = gF.getUint32(HF, !0),
          jF = gF.getUint32(HF + 4, !0);
        if (HF + 8 + FF > qF || jF === oF || jF === KF && -1 !== iF) throw new vF(zF);
        jF === KF && (iF = HF + 8, lF = FF), HF += 8 + FF
      }
      let sF = null;
      const ZF = null === (jF = tF.buffers) || void 0 === jF ? void 0 : jF[0];
      if (-1 !== iF && ZF && void 0 === ZF.uri) {
        if (!(ZF.byteLength >= 0) || ZF.byteLength > lF) throw new vF(zF);
        sF = new Uint8Array(pF.buffer, pF.byteOffset + iF, ZF.byteLength)
      }
      return {
        json: tF,
        bin: sF,
        fileBytes: pF.byteLength
      }
    }

    function qF(FF) {
      const jF = FF.slice(FF.indexOf(",") + 1),
        pF = Uint8Array.fromBase64;
      if (pF) return pF(jF).buffer;
      const HF = atob(jF),
        oF = new Uint8Array(HF.length);
      for (let vF = 0; vF < HF.length; vF++) oF[vF] = HF.charCodeAt(vF);
      return oF.buffer
    }
    async function gF(FF) {
      if (FF.startsWith("data:")) return qF(FF);
      const jF = await fetch(FF);
      if (!jF.ok) throw new WF(`fetching ${FF} failed: ${jF.status} ${jF.statusText}`);
      return await jF.arrayBuffer()
    }
    const iF = {
        5120: "i8",
        5121: "u8",
        5122: "i16",
        5123: "u16",
        5125: "u32",
        5126: "f32"
      },
      lF = {
        5120: 1,
        5121: 1,
        5122: 2,
        5123: 2,
        5125: 4,
        5126: 4
      },
      sF = {
        SCALAR: 1,
        VEC2: 2,
        VEC3: 3,
        VEC4: 4,
        MAT2: 4,
        MAT3: 9,
        MAT4: 16
      },
      ZF = [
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
for (const FF in modules) Object.freeze(modules[FF]);