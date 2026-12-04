export const id = 258;
export const ids = [258];
export const modules = {
  36680: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => qF,
      h: () => aF,
      k: () => xF
    });
    var KF = IF(36687);
    const sF = {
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
      AF = {
        items: 1024,
        perFile: 1024,
        surfaces: 256,
        few: 64,
        bounds: 16,
        attributeMembers: 32
      },
      uF = 1048576,
      iF = "is not a binary glTF 2.0 file",
      bF = "loads data from outside the file",
      oF = new Set(["KHR_draco_mesh_compression", "KHR_materials_unlit", "KHR_texture_transform", "KHR_materials_specular", "KHR_materials_ior", "KHR_materials_anisotropy"]),
      rF = {
        POSITION: "VEC3",
        NORMAL: "VEC3",
        TEXCOORD_0: "VEC2",
        COLOR_0: "VEC4"
      },
      GF = {
        type: "VEC2",
        componentTypes: [5126, 5121, 5123]
      },
      kF = {
        TANGENT: {
          type: "VEC4",
          componentTypes: [5126]
        },
        TEXCOORD_1: GF,
        TEXCOORD_2: GF,
        TEXCOORD_3: GF,
        TEXCOORD_4: GF,
        TEXCOORD_5: GF
      },
      QF = new Set(KF.h.map((FF => {
        let [cF] = FF;
        return cF
      }))),
      YF = {
        1: "line",
        2: "line loop",
        3: "line strip",
        5: "triangle strip",
        6: "triangle fan"
      },
      zF = 5126;

    function BF(FF) {
      return FF.toLocaleString("en-US")
    }

    function JF(FF, cF, IF) {
      return FF > cF ? `has ${BF(FF)} ${IF} (the limit is ${BF(cF)})` : null
    }

    function SF(FF, cF) {
      return Number.isInteger(FF) && FF >= 0 && FF < (null !== cF && void 0 !== cF ? cF : 0)
    }

    function VF(FF) {
      return Number.isInteger(FF) && FF >= 0
    }

    function tF(FF, cF) {
      return void 0 !== FF && (!Array.isArray(FF) || FF.length > cF)
    }

    function RF(FF, cF) {
      return "object" === typeof FF && null !== FF && Object.keys(FF).length > cF
    }

    function pF(FF) {
      var cF;
      return `${FF.normalized?"normalized ":""}${null!==(cF=KF.e[FF.componentType])&&void 0!==cF?cF:FF.componentType} ${FF.type}`
    }

    function fF(FF) {
      const cF = cF => {
        var IF;
        return null !== (IF = FF[cF]) && void 0 !== IF ? IF : -1
      };
      return 255 === cF(0) && 216 === cF(1) ? "JPEG" : 82 === cF(0) && 73 === cF(1) && 87 === cF(8) && 69 === cF(9) ? "WebP" : 171 === cF(0) && 75 === cF(1) && 84 === cF(2) && 88 === cF(3) ? "KTX2" : "non-PNG"
    }

    function MF(FF) {
      return FF.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((cF, IF) => FF[IF] === cF)) && 73 === FF[12] && 72 === FF[13] && 68 === FF[14] && 82 === FF[15]
    }

    function eF(FF) {
      return /^[aeiou]/i.test(FF) ? `an ${FF}` : `a ${FF}`
    }

    function DF(FF) {
      const cF = FF.byteStride;
      return void 0 === cF || Number.isInteger(cF) && cF >= 4 && cF <= 252 && cF % 4 === 0
    }

    function LF(FF, cF, IF) {
      var KF, sF;
      const AF = null === (KF = FF.bufferViews) || void 0 === KF ? void 0 : KF[IF];
      if (!AF || !cF || 0 !== AF.buffer) return null;
      const uF = null !== (sF = AF.byteOffset) && void 0 !== sF ? sF : 0;
      return !VF(uF) || !VF(AF.byteLength) || uF + AF.byteLength > cF.byteLength ? null : cF.subarray(uF, uF + AF.byteLength)
    }

    function CF(FF, cF) {
      var IF, sF, AF;
      const uF = KF.n[cF.type],
        iF = KF.d[cF.componentType];
      if (!uF || !iF || !Number.isInteger(cF.count) || cF.count < 0) return !1;
      if (void 0 === cF.bufferView) return !0;
      const bF = null === (IF = FF.bufferViews) || void 0 === IF ? void 0 : IF[cF.bufferView],
        oF = null !== (sF = cF.byteOffset) && void 0 !== sF ? sF : 0;
      if (!bF || !VF(oF) || oF % iF !== 0) return !1;
      const rF = uF * iF,
        GF = null !== (AF = bF.byteStride) && void 0 !== AF ? AF : rF;
      if (GF < rF) return !1;
      return (0 === cF.count ? 0 : oF + GF * (cF.count - 1) + rF) <= bF.byteLength
    }

    function xF(FF) {
      return FF > sF.fileBytes ? `is ${(FF/uF).toFixed(1)} MiB (the limit is ${sF.fileBytes/uF} MiB)` : null
    }

    function aF(FF, cF) {
      try {
        return function(FF, cF) {
          var IF, uF, GF, BF, VF, xF, aF, qF, PF, TF, dF, XF, yF, lF, HF, OF, UF;
          const hF = Array.isArray(FF.extensionsUsed) && FF.extensionsUsed.includes("KHR_draco_mesh_compression");
          if (function(FF, cF) {
              var IF, KF;
              const {
                items: sF,
                perFile: uF,
                surfaces: iF,
                few: bF,
                bounds: oF,
                attributeMembers: rF
              } = AF;
              if (tF(FF.extensionsRequired, bF) || tF(FF.animations, 1 / 0) || tF(FF.skins, 1 / 0)) return !0;
              if (null !== (IF = FF.animations) && void 0 !== IF && IF.length || null !== (KF = FF.skins) && void 0 !== KF && KF.length) return !1;
              if ([
                  [FF.buffers, bF],
                  [FF.scenes, bF],
                  [FF.bufferViews, sF],
                  [FF.accessors, sF],
                  [FF.nodes, sF],
                  [FF.meshes, sF],
                  [FF.materials, iF],
                  [FF.textures, iF],
                  [FF.samplers, iF],
                  [FF.images, iF]
                ].some((FF => {
                  let [cF, IF] = FF;
                  return tF(cF, IF)
                }))) return !0;
              for (const AF of null !== (GF = FF.accessors) && void 0 !== GF ? GF : []) {
                var GF, kF, QF;
                if (Number.isInteger(AF.count) && (!Number.isSafeInteger(AF.count) || Object.is(AF.count, -0)) || tF(null !== (kF = AF.min) && void 0 !== kF ? kF : void 0, oF) || tF(null !== (QF = AF.max) && void 0 !== QF ? QF : void 0, oF)) return !0
              }
              for (const AF of null !== (YF = FF.scenes) && void 0 !== YF ? YF : []) {
                var YF;
                if (tF(AF.nodes, sF)) return !0
              }
              let zF = 0;
              for (const AF of null !== (BF = FF.nodes) && void 0 !== BF ? BF : []) {
                var BF, JF, SF;
                if (tF(AF.children, uF)) return !0;
                zF += null !== (JF = null === (SF = AF.children) || void 0 === SF ? void 0 : SF.length) && void 0 !== JF ? JF : 0
              }
              if (zF > uF) return !0;
              let VF = 0;
              for (const AF of null !== (pF = FF.meshes) && void 0 !== pF ? pF : []) {
                var pF;
                if (!Array.isArray(AF.primitives)) return !0;
                if (VF += AF.primitives.length, VF > uF) return !0;
                for (const FF of AF.primitives) {
                  var fF;
                  const IF = cF ? null === (fF = FF.extensions) || void 0 === fF ? void 0 : fF.KHR_draco_mesh_compression : void 0;
                  if (RF(FF.attributes, rF) || RF(null === IF || void 0 === IF ? void 0 : IF.attributes, rF)) return !0
                }
              }
              return !1
            }(FF, hF)) return iF;
          const mF = null === (IF = FF.asset) || void 0 === IF ? void 0 : IF.version;
          if ("string" !== typeof mF || !/^2\.\d+/.test(mF)) return `uses glTF version ${null!==mF&&void 0!==mF?mF:"(none)"}`;
          const nF = null === (uF = FF.asset) || void 0 === uF ? void 0 : uF.minVersion;
          if (void 0 !== nF && "2.0" !== nF) return `uses glTF version ${nF}`;
          for (const KF of null !== (ZF = FF.extensionsRequired) && void 0 !== ZF ? ZF : []) {
            var ZF;
            if (!oF.has(KF)) return `requires the glTF extension ${KF}`
          }
          if (null !== (GF = FF.animations) && void 0 !== GF && GF.length) return "has animations";
          if (null !== (BF = FF.skins) && void 0 !== BF && BF.length) return "uses skins";
          const jF = null !== (VF = FF.buffers) && void 0 !== VF ? VF : [];
          for (const [KF, sF] of jF.entries()) {
            if (void 0 !== sF.uri) return bF;
            if (KF > 0 || !cF) return iF
          }
          for (const [KF, sF] of(null !== (NF = FF.bufferViews) && void 0 !== NF ? NF : []).entries()) {
            var NF;
            if (!LF(FF, cF, KF) || !DF(sF)) return iF
          }
          const wF = null !== (xF = FF.accessors) && void 0 !== xF ? xF : [];
          for (const KF of wF) {
            if (void 0 !== KF.sparse) return "uses sparse accessors";
            const cF = Number.isInteger(KF.count) ? JF(KF.count, sF.accessorElements, "elements in an accessor") : null;
            if (cF) return cF;
            if (!CF(FF, KF)) return iF
          }
          const EF = null !== (aF = FF.scenes) && void 0 !== aF ? aF : [];
          if (1 !== EF.length) return `has ${EF.length} scenes`;
          const gF = (0, KF.u)(FF);
          if (void 0 !== gF && 0 !== gF) return iF;
          const WF = null !== (qF = FF.nodes) && void 0 !== qF ? qF : [],
            vF = null !== (PF = FF.meshes) && void 0 !== PF ? PF : [],
            Fc = null !== (TF = FF.materials) && void 0 !== TF ? TF : [],
            cc = null !== (dF = FF.textures) && void 0 !== dF ? dF : [],
            Ic = null !== (XF = FF.images) && void 0 !== XF ? XF : [],
            Kc = null !== (yF = null !== (lF = null !== (HF = JF(WF.length, sF.nodes, "nodes")) && void 0 !== HF ? HF : JF(vF.length, sF.meshes, "meshes")) && void 0 !== lF ? lF : JF(Fc.length, sF.materials, "materials")) && void 0 !== yF ? yF : JF(Ic.length, sF.images, "images");
          if (Kc) return Kc;
          const sc = new Set;
          for (const KF of WF)
            for (const FF of null !== (Ac = KF.children) && void 0 !== Ac ? Ac : []) {
              var Ac;
              if (!SF(FF, WF.length) || sc.has(FF)) return iF;
              sc.add(FF)
            }
          const uc = new Set,
            ic = FF => {
              var cF;
              return !uc.has(FF) && (uc.add(FF), (null !== (cF = WF[FF].children) && void 0 !== cF ? cF : []).every(ic))
            };
          for (const KF of null !== (bc = EF[0].nodes) && void 0 !== bc ? bc : []) {
            var bc;
            if (!SF(KF, WF.length) || sc.has(KF) || !ic(KF)) return iF
          }
          for (const KF of WF) {
            if (void 0 !== KF.matrix) return "uses node matrices";
            if (void 0 !== KF.skin) return "uses skins";
            if (void 0 !== KF.weights) return "uses morph targets";
            if (void 0 !== KF.mesh && !SF(KF.mesh, vF.length)) return iF;
            const FF = [
              [KF.translation, 3],
              [KF.rotation, 4],
              [KF.scale, 3]
            ];
            for (const [cF, IF] of FF)
              if (void 0 !== cF && (!Array.isArray(cF) || cF.length !== IF || !cF.every((FF => Number.isFinite(FF))))) return iF
          }
          let oc = -1,
            rc = 0,
            Gc = 0,
            kc = null;
          for (const sF of vF) {
            if (void 0 !== sF.weights) return "uses morph targets";
            if (0 === sF.primitives.length) return iF;
            for (const IF of sF.primitives) {
              var Qc, Yc;
              const sF = null !== (Qc = IF.mode) && void 0 !== Qc ? Qc : 4;
              var zc;
              if (4 !== sF && 0 !== sF) return `uses ${null!==(zc=YF[sF])&&void 0!==zc?zc:`mode ${sF}`} primitives`;
              if (void 0 !== IF.targets) return "uses morph targets";
              if (void 0 !== IF.material && !SF(IF.material, Fc.length)) return iF;
              const AF = hF ? null === (Yc = IF.extensions) || void 0 === Yc ? void 0 : Yc.KHR_draco_mesh_compression : void 0;
              if (AF) {
                if (4 !== sF) return "uses Draco-compressed points";
                if (!LF(FF, cF, AF.bufferView) || "object" !== typeof AF.attributes) return iF
              }
              const uF = IF.attributes;
              if ("object" !== typeof uF || null === uF) return iF;
              if (void 0 === uF.POSITION) return "has a primitive with no positions";
              if (!SF(uF.POSITION, wF.length)) return iF;
              const bF = wF[uF.POSITION].count;
              for (const [FF, cF] of Object.entries(uF)) {
                if (!SF(cF, wF.length)) return iF;
                if (/^(JOINTS|WEIGHTS)_\d+$/.test(FF)) return "uses skins";
                const IF = wF[cF],
                  KF = rF[FF];
                if (KF && (IF.componentType !== zF || IF.normalized || IF.type !== KF)) return `stores ${FF} as ${pF(IF)}`;
                const sF = kF[FF];
                if (sF && (IF.type !== sF.type || !sF.componentTypes.includes(IF.componentType) || IF.componentType === zF === !!IF.normalized)) return `stores ${FF} as ${pF(IF)}`;
                if (QF.has(FF) && IF.count !== bF) return "has vertex attributes of different lengths"
              }
              if (AF) {
                if (void 0 === IF.indices) return iF;
                for (const cF in AF.attributes)
                  if (QF.has(cF) && void 0 === uF[cF]) return iF;
                if (void 0 === AF.attributes.POSITION) return iF;
                const FF = SF(IF.indices, wF.length) ? wF[IF.indices].count : -1;
                if (0 === FF) return iF;
                if (-1 === oc) oc = AF.bufferView, rc = bF, Gc = FF;
                else {
                  kc ??= new Map([
                    [oc, [rc, Gc]]
                  ]);
                  const cF = kc.get(AF.bufferView);
                  if (cF && (cF[0] !== bF || cF[1] !== FF)) return iF;
                  kc.set(AF.bufferView, null !== cF && void 0 !== cF ? cF : [bF, FF])
                }
              }
              let oF = bF;
              if (void 0 !== IF.indices) {
                if (!SF(IF.indices, wF.length)) return iF;
                const FF = wF[IF.indices];
                if ("SCALAR" !== FF.type) return iF;
                if (5121 === FF.componentType) return "uses 8-bit indices";
                var Bc;
                if (5123 !== FF.componentType && 5125 !== FF.componentType) return `stores indices as ${null!==(Bc=KF.e[FF.componentType])&&void 0!==Bc?Bc:FF.componentType}`;
                if (!AF && void 0 === FF.bufferView) return iF;
                oF = FF.count
              }
              if (4 === sF && oF % 3 !== 0) return iF
            }
          }
          let Jc = 0,
            Sc = 0,
            Vc = 0;
          for (let KF = 0; KF < WF.length; KF++) {
            const FF = WF[KF].mesh;
            if (void 0 !== FF && uc.has(KF))
              for (const cF of vF[FF].primitives) Vc++, Jc += wF[cF.attributes.POSITION].count, void 0 !== cF.indices && (Sc += wF[cF.indices].count)
          }
          const tc = null !== (OF = null !== (UF = JF(Jc, sF.vertices, "vertices")) && void 0 !== UF ? UF : JF(Sc, sF.indices, "indices")) && void 0 !== OF ? OF : JF(Vc, sF.primitives, "primitives");
          if (tc) return tc;
          for (const KF of Fc) {
            var Rc, pc;
            if (void 0 !== KF.emissiveTexture) return "uses an emissive texture";
            const cF = null !== (Rc = KF.alphaMode) && void 0 !== Rc ? Rc : "OPAQUE";
            if ("OPAQUE" !== cF && "MASK" !== cF && "BLEND" !== cF) return iF;
            const IF = null === (pc = KF.pbrMetallicRoughness) || void 0 === pc ? void 0 : pc.baseColorTexture;
            if (IF) {
              var fc, Mc, ec, Dc, Lc;
              const cF = null !== (fc = FF.extensionsUsed) && void 0 !== fc && fc.includes("KHR_texture_transform") ? null === (Mc = IF.extensions) || void 0 === Mc ? void 0 : Mc.KHR_texture_transform : void 0;
              if (0 !== (null !== (ec = IF.texCoord) && void 0 !== ec ? ec : 0) || 0 !== (null !== (Dc = null === cF || void 0 === cF ? void 0 : cF.texCoord) && void 0 !== Dc ? Dc : 0)) return "uses a second UV set";
              const KF = cc[IF.index];
              if (!KF || !SF(KF.source, Ic.length) || void 0 !== KF.sampler && !SF(KF.sampler, null === (Lc = FF.samplers) || void 0 === Lc ? void 0 : Lc.length)) return iF
            }
          }
          for (const KF of Ic) {
            if (void 0 !== KF.uri) return bF;
            if (void 0 === KF.bufferView) return iF;
            const IF = LF(FF, cF, KF.bufferView);
            if (!IF) return iF;
            if ("image/png" !== KF.mimeType) {
              var Cc, xc, ac;
              return `has ${eF(null!==(Cc=null!==(xc={"image/jpeg":"JPEG","image/webp":"WebP","image/ktx2":"KTX2"}[null!==(ac=KF.mimeType)&&void 0!==ac?ac:""])&&void 0!==xc?xc:KF.mimeType)&&void 0!==Cc?Cc:"untyped")} image`
            }
            if (!MF(IF)) return `has ${eF(fF(IF))} image`;
            const AF = new DataView(IF.buffer, IF.byteOffset, IF.byteLength),
              uF = AF.getUint32(16),
              oF = AF.getUint32(20);
            if (uF > sF.imageSide || oF > sF.imageSide) return `has a ${uF} \xd7 ${oF} image (the limit is ${sF.imageSide})`
          }
          return null
        }(FF, cF)
      } catch {
        return iF
      }
    }

    function qF(FF) {
      const cF = xF(FF.byteLength);
      if (cF) return cF;
      try {
        const {
          json: cF,
          bin: IF
        } = (0, KF.v)(FF);
        return aF(cF, IF)
      } catch (IF) {
        if (IF instanceof KF.l) return IF.reason;
        throw IF
      }
    }
  },
  36687: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => YF,
      e: () => QF,
      h: () => BF,
      j: () => uF,
      l: () => AF,
      n: () => zF,
      p: () => GF,
      t: () => kF,
      u: () => iF,
      v: () => rF
    });
    const KF = 1179937895,
      sF = 1313821514;
    class AF extends Error {
      constructor(FF) {
        super(`GLB refused: it ${FF}`), this.reason = FF, this.name = "GlbRefused"
      }
    }
    class uF extends Error {
      constructor(FF) {
        super(FF), this.name = "GlbError"
      }
    }

    function iF(FF) {
      return Reflect.get(FF, "scene")
    }
    const bF = 5130562,
      oF = "is not a binary glTF 2.0 file";

    function rF(FF) {
      var cF;
      const IF = FF instanceof Uint8Array ? FF : new Uint8Array(FF),
        uF = function(FF) {
          const cF = new DataView(FF.buffer, FF.byteOffset, FF.byteLength);
          if (FF.byteLength < 20 || cF.getUint32(0, !0) !== KF || 2 !== cF.getUint32(4, !0)) return null;
          const IF = Math.min(cF.getUint32(8, !0), FF.byteLength),
            AF = cF.getUint32(12, !0);
          if (cF.getUint32(16, !0) !== sF || 20 + AF > IF) return null;
          let uF;
          try {
            uF = JSON.parse((new TextDecoder).decode(FF.subarray(20, 20 + AF)))
          } catch {
            return null
          }
          return "object" === typeof uF && null !== uF ? {
            json: uF,
            jsonEnd: 20 + AF,
            length: IF
          } : null
        }(IF);
      if (null === uF) throw new AF(oF);
      const iF = uF.json,
        {
          jsonEnd: rF,
          length: GF
        } = uF,
        kF = new DataView(IF.buffer, IF.byteOffset, IF.byteLength);
      let QF = -1,
        YF = 0;
      for (let KF = rF; KF < GF;) {
        if (KF + 8 > GF) throw new AF(oF);
        const FF = kF.getUint32(KF, !0),
          cF = kF.getUint32(KF + 4, !0);
        if (KF + 8 + FF > GF || cF === sF || cF === bF && -1 !== QF) throw new AF(oF);
        cF === bF && (QF = KF + 8, YF = FF), KF += 8 + FF
      }
      let zF = null;
      const BF = null === (cF = iF.buffers) || void 0 === cF ? void 0 : cF[0];
      if (-1 !== QF && BF && void 0 === BF.uri) {
        if (!(BF.byteLength >= 0) || BF.byteLength > YF) throw new AF(oF);
        zF = new Uint8Array(IF.buffer, IF.byteOffset + QF, BF.byteLength)
      }
      return {
        json: iF,
        bin: zF,
        fileBytes: IF.byteLength
      }
    }

    function GF(FF) {
      const cF = FF.slice(FF.indexOf(",") + 1),
        IF = Uint8Array.fromBase64;
      if (IF) return IF(cF).buffer;
      const KF = atob(cF),
        sF = new Uint8Array(KF.length);
      for (let AF = 0; AF < KF.length; AF++) sF[AF] = KF.charCodeAt(AF);
      return sF.buffer
    }
    async function kF(FF) {
      if (FF.startsWith("data:")) return GF(FF);
      const cF = await fetch(FF);
      if (!cF.ok) throw new uF(`fetching ${FF} failed: ${cF.status} ${cF.statusText}`);
      return await cF.arrayBuffer()
    }
    const QF = {
        5120: "i8",
        5121: "u8",
        5122: "i16",
        5123: "u16",
        5125: "u32",
        5126: "f32"
      },
      YF = {
        5120: 1,
        5121: 1,
        5122: 2,
        5123: 2,
        5125: 4,
        5126: 4
      },
      zF = {
        SCALAR: 1,
        VEC2: 2,
        VEC3: 3,
        VEC4: 4,
        MAT2: 4,
        MAT3: 9,
        MAT4: 16
      },
      BF = [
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