export const id = 249;
export const ids = [249];
export const modules = {
  36132: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => ir,
      c: () => Fr,
      e: () => Yr
    });
    var pr = tr(36139);
    const sr = {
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
      Kr = {
        items: 1024,
        perFile: 1024,
        surfaces: 256,
        few: 64,
        bounds: 16,
        attributeMembers: 32
      },
      Cr = 1048576,
      br = "is not a binary glTF 2.0 file",
      kr = "loads data from outside the file",
      Sr = new Set(["KHR_draco_mesh_compression", "KHR_materials_unlit", "KHR_texture_transform", "KHR_materials_specular", "KHR_materials_ior", "KHR_materials_anisotropy"]),
      Rr = {
        POSITION: "VEC3",
        NORMAL: "VEC3",
        TEXCOORD_0: "VEC2",
        COLOR_0: "VEC4"
      },
      Nr = {
        type: "VEC2",
        componentTypes: [5126, 5121, 5123]
      },
      yr = {
        TANGENT: {
          type: "VEC4",
          componentTypes: [5126]
        },
        TEXCOORD_1: Nr,
        TEXCOORD_2: Nr,
        TEXCOORD_3: Nr,
        TEXCOORD_4: Nr,
        TEXCOORD_5: Nr
      },
      qr = new Set(pr.e.map((rr => {
        let [Lr] = rr;
        return Lr
      }))),
      Br = {
        1: "line",
        2: "line loop",
        3: "line strip",
        5: "triangle strip",
        6: "triangle fan"
      },
      ar = 5126;

    function er(rr) {
      return rr.toLocaleString("en-US")
    }

    function Zr(rr, Lr, tr) {
      return rr > Lr ? `has ${er(rr)} ${tr} (the limit is ${er(Lr)})` : null
    }

    function vr(rr, Lr) {
      return Number.isInteger(rr) && rr >= 0 && rr < (null !== Lr && void 0 !== Lr ? Lr : 0)
    }

    function wr(rr) {
      return Number.isInteger(rr) && rr >= 0
    }

    function xr(rr, Lr) {
      return void 0 !== rr && (!Array.isArray(rr) || rr.length > Lr)
    }

    function jr(rr, Lr) {
      return "object" === typeof rr && null !== rr && Object.keys(rr).length > Lr
    }

    function gr(rr) {
      var Lr;
      return `${rr.normalized?"normalized ":""}${null!==(Lr=pr.c[rr.componentType])&&void 0!==Lr?Lr:rr.componentType} ${rr.type}`
    }

    function cr(rr) {
      const Lr = Lr => {
        var tr;
        return null !== (tr = rr[Lr]) && void 0 !== tr ? tr : -1
      };
      return 255 === Lr(0) && 216 === Lr(1) ? "JPEG" : 82 === Lr(0) && 73 === Lr(1) && 87 === Lr(8) && 69 === Lr(9) ? "WebP" : 171 === Lr(0) && 75 === Lr(1) && 84 === Lr(2) && 88 === Lr(3) ? "KTX2" : "non-PNG"
    }

    function lr(rr) {
      return rr.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((Lr, tr) => rr[tr] === Lr)) && 73 === rr[12] && 72 === rr[13] && 68 === rr[14] && 82 === rr[15]
    }

    function fr(rr) {
      return /^[aeiou]/i.test(rr) ? `an ${rr}` : `a ${rr}`
    }

    function ur(rr) {
      const Lr = rr.byteStride;
      return void 0 === Lr || Number.isInteger(Lr) && Lr >= 4 && Lr <= 252 && Lr % 4 === 0
    }

    function Hr(rr, Lr, tr) {
      var pr, sr;
      const Kr = null === (pr = rr.bufferViews) || void 0 === pr ? void 0 : pr[tr];
      if (!Kr || !Lr || 0 !== Kr.buffer) return null;
      const Cr = null !== (sr = Kr.byteOffset) && void 0 !== sr ? sr : 0;
      return !wr(Cr) || !wr(Kr.byteLength) || Cr + Kr.byteLength > Lr.byteLength ? null : Lr.subarray(Cr, Cr + Kr.byteLength)
    }

    function Er(rr, Lr) {
      var tr, sr, Kr;
      const Cr = pr.n[Lr.type],
        br = pr.b[Lr.componentType];
      if (!Cr || !br || !Number.isInteger(Lr.count) || Lr.count < 0) return !1;
      if (void 0 === Lr.bufferView) return !0;
      const kr = null === (tr = rr.bufferViews) || void 0 === tr ? void 0 : tr[Lr.bufferView],
        Sr = null !== (sr = Lr.byteOffset) && void 0 !== sr ? sr : 0;
      if (!kr || !wr(Sr) || Sr % br !== 0) return !1;
      const Rr = Cr * br,
        Nr = null !== (Kr = kr.byteStride) && void 0 !== Kr ? Kr : Rr;
      if (Nr < Rr) return !1;
      return (0 === Lr.count ? 0 : Sr + Nr * (Lr.count - 1) + Rr) <= kr.byteLength
    }

    function Yr(rr) {
      return rr > sr.fileBytes ? `is ${(rr/Cr).toFixed(1)} MiB (the limit is ${sr.fileBytes/Cr} MiB)` : null
    }

    function Fr(rr, Lr) {
      try {
        return function(rr, Lr) {
          var tr, Cr, Nr, er, wr, Yr, Fr, ir, nr, Dr, Tr, Jr, Wr, Pr, or, Or, Ar;
          const dr = Array.isArray(rr.extensionsUsed) && rr.extensionsUsed.includes("KHR_draco_mesh_compression");
          if (function(rr, Lr) {
              var tr, pr;
              const {
                items: sr,
                perFile: Cr,
                surfaces: br,
                few: kr,
                bounds: Sr,
                attributeMembers: Rr
              } = Kr;
              if (xr(rr.extensionsRequired, kr) || xr(rr.animations, 1 / 0) || xr(rr.skins, 1 / 0)) return !0;
              if (null !== (tr = rr.animations) && void 0 !== tr && tr.length || null !== (pr = rr.skins) && void 0 !== pr && pr.length) return !1;
              if ([
                  [rr.buffers, kr],
                  [rr.scenes, kr],
                  [rr.bufferViews, sr],
                  [rr.accessors, sr],
                  [rr.nodes, sr],
                  [rr.meshes, sr],
                  [rr.materials, br],
                  [rr.textures, br],
                  [rr.samplers, br],
                  [rr.images, br]
                ].some((rr => {
                  let [Lr, tr] = rr;
                  return xr(Lr, tr)
                }))) return !0;
              for (const Kr of null !== (Nr = rr.accessors) && void 0 !== Nr ? Nr : []) {
                var Nr, yr, qr;
                if (Number.isInteger(Kr.count) && (!Number.isSafeInteger(Kr.count) || Object.is(Kr.count, -0)) || xr(null !== (yr = Kr.min) && void 0 !== yr ? yr : void 0, Sr) || xr(null !== (qr = Kr.max) && void 0 !== qr ? qr : void 0, Sr)) return !0
              }
              for (const Kr of null !== (Br = rr.scenes) && void 0 !== Br ? Br : []) {
                var Br;
                if (xr(Kr.nodes, sr)) return !0
              }
              let ar = 0;
              for (const Kr of null !== (er = rr.nodes) && void 0 !== er ? er : []) {
                var er, Zr, vr;
                if (xr(Kr.children, Cr)) return !0;
                ar += null !== (Zr = null === (vr = Kr.children) || void 0 === vr ? void 0 : vr.length) && void 0 !== Zr ? Zr : 0
              }
              if (ar > Cr) return !0;
              let wr = 0;
              for (const Kr of null !== (gr = rr.meshes) && void 0 !== gr ? gr : []) {
                var gr;
                if (!Array.isArray(Kr.primitives)) return !0;
                if (wr += Kr.primitives.length, wr > Cr) return !0;
                for (const rr of Kr.primitives) {
                  var cr;
                  const tr = Lr ? null === (cr = rr.extensions) || void 0 === cr ? void 0 : cr.KHR_draco_mesh_compression : void 0;
                  if (jr(rr.attributes, Rr) || jr(null === tr || void 0 === tr ? void 0 : tr.attributes, Rr)) return !0
                }
              }
              return !1
            }(rr, dr)) return br;
          const Ir = null === (tr = rr.asset) || void 0 === tr ? void 0 : tr.version;
          if ("string" !== typeof Ir || !/^2\.\d+/.test(Ir)) return `uses glTF version ${null!==Ir&&void 0!==Ir?Ir:"(none)"}`;
          const Xr = null === (Cr = rr.asset) || void 0 === Cr ? void 0 : Cr.minVersion;
          if (void 0 !== Xr && "2.0" !== Xr) return `uses glTF version ${Xr}`;
          for (const pr of null !== (Mr = rr.extensionsRequired) && void 0 !== Mr ? Mr : []) {
            var Mr;
            if (!Sr.has(pr)) return `requires the glTF extension ${pr}`
          }
          if (null !== (Nr = rr.animations) && void 0 !== Nr && Nr.length) return "has animations";
          if (null !== (er = rr.skins) && void 0 !== er && er.length) return "uses skins";
          const hr = null !== (wr = rr.buffers) && void 0 !== wr ? wr : [];
          for (const [pr, sr] of hr.entries()) {
            if (void 0 !== sr.uri) return kr;
            if (pr > 0 || !Lr) return br
          }
          for (const [pr, sr] of(null !== (mr = rr.bufferViews) && void 0 !== mr ? mr : []).entries()) {
            var mr;
            if (!Hr(rr, Lr, pr) || !ur(sr)) return br
          }
          const Gr = null !== (Yr = rr.accessors) && void 0 !== Yr ? Yr : [];
          for (const pr of Gr) {
            if (void 0 !== pr.sparse) return "uses sparse accessors";
            const Lr = Number.isInteger(pr.count) ? Zr(pr.count, sr.accessorElements, "elements in an accessor") : null;
            if (Lr) return Lr;
            if (!Er(rr, pr)) return br
          }
          const Qr = null !== (Fr = rr.scenes) && void 0 !== Fr ? Fr : [];
          if (1 !== Qr.length) return `has ${Qr.length} scenes`;
          const Vr = (0, pr.r)(rr);
          if (void 0 !== Vr && 0 !== Vr) return br;
          const zr = null !== (ir = rr.nodes) && void 0 !== ir ? ir : [],
            Ur = null !== (nr = rr.meshes) && void 0 !== nr ? nr : [],
            rL = null !== (Dr = rr.materials) && void 0 !== Dr ? Dr : [],
            LL = null !== (Tr = rr.textures) && void 0 !== Tr ? Tr : [],
            tL = null !== (Jr = rr.images) && void 0 !== Jr ? Jr : [],
            pL = null !== (Wr = null !== (Pr = null !== (or = Zr(zr.length, sr.nodes, "nodes")) && void 0 !== or ? or : Zr(Ur.length, sr.meshes, "meshes")) && void 0 !== Pr ? Pr : Zr(rL.length, sr.materials, "materials")) && void 0 !== Wr ? Wr : Zr(tL.length, sr.images, "images");
          if (pL) return pL;
          const sL = new Set;
          for (const pr of zr)
            for (const rr of null !== (KL = pr.children) && void 0 !== KL ? KL : []) {
              var KL;
              if (!vr(rr, zr.length) || sL.has(rr)) return br;
              sL.add(rr)
            }
          const CL = new Set,
            bL = rr => {
              var Lr;
              return !CL.has(rr) && (CL.add(rr), (null !== (Lr = zr[rr].children) && void 0 !== Lr ? Lr : []).every(bL))
            };
          for (const pr of null !== (kL = Qr[0].nodes) && void 0 !== kL ? kL : []) {
            var kL;
            if (!vr(pr, zr.length) || sL.has(pr) || !bL(pr)) return br
          }
          for (const pr of zr) {
            if (void 0 !== pr.matrix) return "uses node matrices";
            if (void 0 !== pr.skin) return "uses skins";
            if (void 0 !== pr.weights) return "uses morph targets";
            if (void 0 !== pr.mesh && !vr(pr.mesh, Ur.length)) return br;
            const rr = [
              [pr.translation, 3],
              [pr.rotation, 4],
              [pr.scale, 3]
            ];
            for (const [Lr, tr] of rr)
              if (void 0 !== Lr && (!Array.isArray(Lr) || Lr.length !== tr || !Lr.every((rr => Number.isFinite(rr))))) return br
          }
          let SL = -1,
            RL = 0,
            NL = 0,
            yL = null;
          for (const sr of Ur) {
            if (void 0 !== sr.weights) return "uses morph targets";
            if (0 === sr.primitives.length) return br;
            for (const tr of sr.primitives) {
              var qL, BL;
              const sr = null !== (qL = tr.mode) && void 0 !== qL ? qL : 4;
              var aL;
              if (4 !== sr && 0 !== sr) return `uses ${null!==(aL=Br[sr])&&void 0!==aL?aL:`mode ${sr}`} primitives`;
              if (void 0 !== tr.targets) return "uses morph targets";
              if (void 0 !== tr.material && !vr(tr.material, rL.length)) return br;
              const Kr = dr ? null === (BL = tr.extensions) || void 0 === BL ? void 0 : BL.KHR_draco_mesh_compression : void 0;
              if (Kr) {
                if (4 !== sr) return "uses Draco-compressed points";
                if (!Hr(rr, Lr, Kr.bufferView) || "object" !== typeof Kr.attributes) return br
              }
              const Cr = tr.attributes;
              if ("object" !== typeof Cr || null === Cr) return br;
              if (void 0 === Cr.POSITION) return "has a primitive with no positions";
              if (!vr(Cr.POSITION, Gr.length)) return br;
              const kr = Gr[Cr.POSITION].count;
              for (const [rr, Lr] of Object.entries(Cr)) {
                if (!vr(Lr, Gr.length)) return br;
                if (/^(JOINTS|WEIGHTS)_\d+$/.test(rr)) return "uses skins";
                const tr = Gr[Lr],
                  pr = Rr[rr];
                if (pr && (tr.componentType !== ar || tr.normalized || tr.type !== pr)) return `stores ${rr} as ${gr(tr)}`;
                const sr = yr[rr];
                if (sr && (tr.type !== sr.type || !sr.componentTypes.includes(tr.componentType) || tr.componentType === ar === !!tr.normalized)) return `stores ${rr} as ${gr(tr)}`;
                if (qr.has(rr) && tr.count !== kr) return "has vertex attributes of different lengths"
              }
              if (Kr) {
                if (void 0 === tr.indices) return br;
                for (const Lr in Kr.attributes)
                  if (qr.has(Lr) && void 0 === Cr[Lr]) return br;
                if (void 0 === Kr.attributes.POSITION) return br;
                const rr = vr(tr.indices, Gr.length) ? Gr[tr.indices].count : -1;
                if (0 === rr) return br;
                if (-1 === SL) SL = Kr.bufferView, RL = kr, NL = rr;
                else {
                  yL ??= new Map([
                    [SL, [RL, NL]]
                  ]);
                  const Lr = yL.get(Kr.bufferView);
                  if (Lr && (Lr[0] !== kr || Lr[1] !== rr)) return br;
                  yL.set(Kr.bufferView, null !== Lr && void 0 !== Lr ? Lr : [kr, rr])
                }
              }
              let Sr = kr;
              if (void 0 !== tr.indices) {
                if (!vr(tr.indices, Gr.length)) return br;
                const rr = Gr[tr.indices];
                if ("SCALAR" !== rr.type) return br;
                if (5121 === rr.componentType) return "uses 8-bit indices";
                var eL;
                if (5123 !== rr.componentType && 5125 !== rr.componentType) return `stores indices as ${null!==(eL=pr.c[rr.componentType])&&void 0!==eL?eL:rr.componentType}`;
                if (!Kr && void 0 === rr.bufferView) return br;
                Sr = rr.count
              }
              if (4 === sr && Sr % 3 !== 0) return br
            }
          }
          let ZL = 0,
            vL = 0,
            wL = 0;
          for (let pr = 0; pr < zr.length; pr++) {
            const rr = zr[pr].mesh;
            if (void 0 !== rr && CL.has(pr))
              for (const Lr of Ur[rr].primitives) wL++, ZL += Gr[Lr.attributes.POSITION].count, void 0 !== Lr.indices && (vL += Gr[Lr.indices].count)
          }
          const xL = null !== (Or = null !== (Ar = Zr(ZL, sr.vertices, "vertices")) && void 0 !== Ar ? Ar : Zr(vL, sr.indices, "indices")) && void 0 !== Or ? Or : Zr(wL, sr.primitives, "primitives");
          if (xL) return xL;
          for (const pr of rL) {
            var jL, gL;
            if (void 0 !== pr.emissiveTexture) return "uses an emissive texture";
            const Lr = null !== (jL = pr.alphaMode) && void 0 !== jL ? jL : "OPAQUE";
            if ("OPAQUE" !== Lr && "MASK" !== Lr && "BLEND" !== Lr) return br;
            const tr = null === (gL = pr.pbrMetallicRoughness) || void 0 === gL ? void 0 : gL.baseColorTexture;
            if (tr) {
              var cL, lL, fL, uL, HL;
              const Lr = null !== (cL = rr.extensionsUsed) && void 0 !== cL && cL.includes("KHR_texture_transform") ? null === (lL = tr.extensions) || void 0 === lL ? void 0 : lL.KHR_texture_transform : void 0;
              if (0 !== (null !== (fL = tr.texCoord) && void 0 !== fL ? fL : 0) || 0 !== (null !== (uL = null === Lr || void 0 === Lr ? void 0 : Lr.texCoord) && void 0 !== uL ? uL : 0)) return "uses a second UV set";
              const pr = LL[tr.index];
              if (!pr || !vr(pr.source, tL.length) || void 0 !== pr.sampler && !vr(pr.sampler, null === (HL = rr.samplers) || void 0 === HL ? void 0 : HL.length)) return br
            }
          }
          for (const pr of tL) {
            if (void 0 !== pr.uri) return kr;
            if (void 0 === pr.bufferView) return br;
            const tr = Hr(rr, Lr, pr.bufferView);
            if (!tr) return br;
            if ("image/png" !== pr.mimeType) {
              var EL, YL, FL;
              return `has ${fr(null!==(EL=null!==(YL={"image/jpeg":"JPEG","image/webp":"WebP","image/ktx2":"KTX2"}[null!==(FL=pr.mimeType)&&void 0!==FL?FL:""])&&void 0!==YL?YL:pr.mimeType)&&void 0!==EL?EL:"untyped")} image`
            }
            if (!lr(tr)) return `has ${fr(cr(tr))} image`;
            const Kr = new DataView(tr.buffer, tr.byteOffset, tr.byteLength),
              Cr = Kr.getUint32(16),
              Sr = Kr.getUint32(20);
            if (Cr > sr.imageSide || Sr > sr.imageSide) return `has a ${Cr} \xd7 ${Sr} image (the limit is ${sr.imageSide})`
          }
          return null
        }(rr, Lr)
      } catch {
        return br
      }
    }

    function ir(rr) {
      const Lr = Yr(rr.byteLength);
      if (Lr) return Lr;
      try {
        const {
          json: Lr,
          bin: tr
        } = (0, pr.s)(rr);
        return Fr(Lr, tr)
      } catch (tr) {
        if (tr instanceof pr.k) return tr.reason;
        throw tr
      }
    }
  },
  36139: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Br,
      c: () => qr,
      e: () => er,
      g: () => Cr,
      k: () => Kr,
      n: () => ar,
      p: () => Nr,
      q: () => yr,
      r: () => br,
      s: () => Rr
    });
    const pr = 1179937895,
      sr = 1313821514;
    class Kr extends Error {
      constructor(rr) {
        super(`GLB refused: it ${rr}`), this.reason = rr, this.name = "GlbRefused"
      }
    }
    class Cr extends Error {
      constructor(rr) {
        super(rr), this.name = "GlbError"
      }
    }

    function br(rr) {
      return Reflect.get(rr, "scene")
    }
    const kr = 5130562,
      Sr = "is not a binary glTF 2.0 file";

    function Rr(rr) {
      var Lr;
      const tr = rr instanceof Uint8Array ? rr : new Uint8Array(rr),
        Cr = function(rr) {
          const Lr = new DataView(rr.buffer, rr.byteOffset, rr.byteLength);
          if (rr.byteLength < 20 || Lr.getUint32(0, !0) !== pr || 2 !== Lr.getUint32(4, !0)) return null;
          const tr = Math.min(Lr.getUint32(8, !0), rr.byteLength),
            Kr = Lr.getUint32(12, !0);
          if (Lr.getUint32(16, !0) !== sr || 20 + Kr > tr) return null;
          let Cr;
          try {
            Cr = JSON.parse((new TextDecoder).decode(rr.subarray(20, 20 + Kr)))
          } catch {
            return null
          }
          return "object" === typeof Cr && null !== Cr ? {
            json: Cr,
            jsonEnd: 20 + Kr,
            length: tr
          } : null
        }(tr);
      if (null === Cr) throw new Kr(Sr);
      const br = Cr.json,
        {
          jsonEnd: Rr,
          length: Nr
        } = Cr,
        yr = new DataView(tr.buffer, tr.byteOffset, tr.byteLength);
      let qr = -1,
        Br = 0;
      for (let pr = Rr; pr < Nr;) {
        if (pr + 8 > Nr) throw new Kr(Sr);
        const rr = yr.getUint32(pr, !0),
          Lr = yr.getUint32(pr + 4, !0);
        if (pr + 8 + rr > Nr || Lr === sr || Lr === kr && -1 !== qr) throw new Kr(Sr);
        Lr === kr && (qr = pr + 8, Br = rr), pr += 8 + rr
      }
      let ar = null;
      const er = null === (Lr = br.buffers) || void 0 === Lr ? void 0 : Lr[0];
      if (-1 !== qr && er && void 0 === er.uri) {
        if (!(er.byteLength >= 0) || er.byteLength > Br) throw new Kr(Sr);
        ar = new Uint8Array(tr.buffer, tr.byteOffset + qr, er.byteLength)
      }
      return {
        json: br,
        bin: ar,
        fileBytes: tr.byteLength
      }
    }

    function Nr(rr) {
      const Lr = rr.slice(rr.indexOf(",") + 1),
        tr = Uint8Array.fromBase64;
      if (tr) return tr(Lr).buffer;
      const pr = atob(Lr),
        sr = new Uint8Array(pr.length);
      for (let Kr = 0; Kr < pr.length; Kr++) sr[Kr] = pr.charCodeAt(Kr);
      return sr.buffer
    }
    async function yr(rr) {
      if (rr.startsWith("data:")) return Nr(rr);
      const Lr = await fetch(rr);
      if (!Lr.ok) throw new Cr(`fetching ${rr} failed: ${Lr.status} ${Lr.statusText}`);
      return await Lr.arrayBuffer()
    }
    const qr = {
        5120: "i8",
        5121: "u8",
        5122: "i16",
        5123: "u16",
        5125: "u32",
        5126: "f32"
      },
      Br = {
        5120: 1,
        5121: 1,
        5122: 2,
        5123: 2,
        5125: 4,
        5126: 4
      },
      ar = {
        SCALAR: 1,
        VEC2: 2,
        VEC3: 3,
        VEC4: 4,
        MAT2: 4,
        MAT3: 9,
        MAT4: 16
      },
      er = [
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
for (const rr in modules) Object.freeze(modules[rr]);