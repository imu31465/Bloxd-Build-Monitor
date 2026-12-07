export const id = 261;
export const ids = [261];
export const modules = {
  37050: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => ob,
      e: () => Mb,
      h: () => pb
    });
    var Yb = Qb(37058);
    const Vb = {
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
      Hb = {
        items: 1024,
        perFile: 1024,
        surfaces: 256,
        few: 64,
        bounds: 16,
        attributeMembers: 32
      },
      Sb = 1048576,
      rb = "is not a binary glTF 2.0 file",
      fb = "loads data from outside the file",
      mb = new Set(["KHR_draco_mesh_compression", "KHR_materials_unlit", "KHR_texture_transform", "KHR_materials_specular", "KHR_materials_ior", "KHR_materials_anisotropy"]),
      Ab = {
        POSITION: "VEC3",
        NORMAL: "VEC3",
        TEXCOORD_0: "VEC2",
        COLOR_0: "VEC4"
      },
      Fb = {
        type: "VEC2",
        componentTypes: [5126, 5121, 5123]
      },
      wb = {
        TANGENT: {
          type: "VEC4",
          componentTypes: [5126]
        },
        TEXCOORD_1: Fb,
        TEXCOORD_2: Fb,
        TEXCOORD_3: Fb,
        TEXCOORD_4: Fb,
        TEXCOORD_5: Fb
      },
      Xb = new Set(Yb.l.map((bb => {
        let [Lb] = bb;
        return Lb
      }))),
      Gb = {
        1: "line",
        2: "line loop",
        3: "line strip",
        5: "triangle strip",
        6: "triangle fan"
      },
      Tb = 5126;

    function kb(bb) {
      return bb.toLocaleString("en-US")
    }

    function ib(bb, Lb, Qb) {
      return bb > Lb ? `has ${kb(bb)} ${Qb} (the limit is ${kb(Lb)})` : null
    }

    function ab(bb, Lb) {
      return Number.isInteger(bb) && bb >= 0 && bb < (null !== Lb && void 0 !== Lb ? Lb : 0)
    }

    function lb(bb) {
      return Number.isInteger(bb) && bb >= 0
    }

    function Nb(bb, Lb) {
      return void 0 !== bb && (!Array.isArray(bb) || bb.length > Lb)
    }

    function sb(bb, Lb) {
      return "object" === typeof bb && null !== bb && Object.keys(bb).length > Lb
    }

    function xb(bb) {
      var Lb;
      return `${bb.normalized?"normalized ":""}${null!==(Lb=Yb.h[bb.componentType])&&void 0!==Lb?Lb:bb.componentType} ${bb.type}`
    }

    function zb(bb) {
      const Lb = Lb => {
        var Qb;
        return null !== (Qb = bb[Lb]) && void 0 !== Qb ? Qb : -1
      };
      return 255 === Lb(0) && 216 === Lb(1) ? "JPEG" : 82 === Lb(0) && 73 === Lb(1) && 87 === Lb(8) && 69 === Lb(9) ? "WebP" : 171 === Lb(0) && 75 === Lb(1) && 84 === Lb(2) && 88 === Lb(3) ? "KTX2" : "non-PNG"
    }

    function Pb(bb) {
      return bb.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((Lb, Qb) => bb[Qb] === Lb)) && 73 === bb[12] && 72 === bb[13] && 68 === bb[14] && 82 === bb[15]
    }

    function gb(bb) {
      return /^[aeiou]/i.test(bb) ? `an ${bb}` : `a ${bb}`
    }

    function Jb(bb) {
      const Lb = bb.byteStride;
      return void 0 === Lb || Number.isInteger(Lb) && Lb >= 4 && Lb <= 252 && Lb % 4 === 0
    }

    function eb(bb, Lb, Qb) {
      var Yb, Vb;
      const Hb = null === (Yb = bb.bufferViews) || void 0 === Yb ? void 0 : Yb[Qb];
      if (!Hb || !Lb || 0 !== Hb.buffer) return null;
      const Sb = null !== (Vb = Hb.byteOffset) && void 0 !== Vb ? Vb : 0;
      return !lb(Sb) || !lb(Hb.byteLength) || Sb + Hb.byteLength > Lb.byteLength ? null : Lb.subarray(Sb, Sb + Hb.byteLength)
    }

    function Kb(bb, Lb) {
      var Qb, Vb, Hb;
      const Sb = Yb.q[Lb.type],
        rb = Yb.d[Lb.componentType];
      if (!Sb || !rb || !Number.isInteger(Lb.count) || Lb.count < 0) return !1;
      if (void 0 === Lb.bufferView) return !0;
      const fb = null === (Qb = bb.bufferViews) || void 0 === Qb ? void 0 : Qb[Lb.bufferView],
        mb = null !== (Vb = Lb.byteOffset) && void 0 !== Vb ? Vb : 0;
      if (!fb || !lb(mb) || mb % rb !== 0) return !1;
      const Ab = Sb * rb,
        Fb = null !== (Hb = fb.byteStride) && void 0 !== Hb ? Hb : Ab;
      if (Fb < Ab) return !1;
      return (0 === Lb.count ? 0 : mb + Fb * (Lb.count - 1) + Ab) <= fb.byteLength
    }

    function pb(bb) {
      return bb > Vb.fileBytes ? `is ${(bb/Sb).toFixed(1)} MiB (the limit is ${Vb.fileBytes/Sb} MiB)` : null
    }

    function Mb(bb, Lb) {
      try {
        return function(bb, Lb) {
          var Qb, Sb, Fb, kb, lb, pb, Mb, ob, jb, Ib, Eb, Ob, Bb, hb, tb, Cb, qb;
          const ub = Array.isArray(bb.extensionsUsed) && bb.extensionsUsed.includes("KHR_draco_mesh_compression");
          if (function(bb, Lb) {
              var Qb, Yb;
              const {
                items: Vb,
                perFile: Sb,
                surfaces: rb,
                few: fb,
                bounds: mb,
                attributeMembers: Ab
              } = Hb;
              if (Nb(bb.extensionsRequired, fb) || Nb(bb.animations, 1 / 0) || Nb(bb.skins, 1 / 0)) return !0;
              if (null !== (Qb = bb.animations) && void 0 !== Qb && Qb.length || null !== (Yb = bb.skins) && void 0 !== Yb && Yb.length) return !1;
              if ([
                  [bb.buffers, fb],
                  [bb.scenes, fb],
                  [bb.bufferViews, Vb],
                  [bb.accessors, Vb],
                  [bb.nodes, Vb],
                  [bb.meshes, Vb],
                  [bb.materials, rb],
                  [bb.textures, rb],
                  [bb.samplers, rb],
                  [bb.images, rb]
                ].some((bb => {
                  let [Lb, Qb] = bb;
                  return Nb(Lb, Qb)
                }))) return !0;
              for (const Hb of null !== (Fb = bb.accessors) && void 0 !== Fb ? Fb : []) {
                var Fb, wb, Xb;
                if (Number.isInteger(Hb.count) && (!Number.isSafeInteger(Hb.count) || Object.is(Hb.count, -0)) || Nb(null !== (wb = Hb.min) && void 0 !== wb ? wb : void 0, mb) || Nb(null !== (Xb = Hb.max) && void 0 !== Xb ? Xb : void 0, mb)) return !0
              }
              for (const Hb of null !== (Gb = bb.scenes) && void 0 !== Gb ? Gb : []) {
                var Gb;
                if (Nb(Hb.nodes, Vb)) return !0
              }
              let Tb = 0;
              for (const Hb of null !== (kb = bb.nodes) && void 0 !== kb ? kb : []) {
                var kb, ib, ab;
                if (Nb(Hb.children, Sb)) return !0;
                Tb += null !== (ib = null === (ab = Hb.children) || void 0 === ab ? void 0 : ab.length) && void 0 !== ib ? ib : 0
              }
              if (Tb > Sb) return !0;
              let lb = 0;
              for (const Hb of null !== (xb = bb.meshes) && void 0 !== xb ? xb : []) {
                var xb;
                if (!Array.isArray(Hb.primitives)) return !0;
                if (lb += Hb.primitives.length, lb > Sb) return !0;
                for (const bb of Hb.primitives) {
                  var zb;
                  const Qb = Lb ? null === (zb = bb.extensions) || void 0 === zb ? void 0 : zb.KHR_draco_mesh_compression : void 0;
                  if (sb(bb.attributes, Ab) || sb(null === Qb || void 0 === Qb ? void 0 : Qb.attributes, Ab)) return !0
                }
              }
              return !1
            }(bb, ub)) return rb;
          const cb = null === (Qb = bb.asset) || void 0 === Qb ? void 0 : Qb.version;
          if ("string" !== typeof cb || !/^2\.\d+/.test(cb)) return `uses glTF version ${null!==cb&&void 0!==cb?cb:"(none)"}`;
          const yb = null === (Sb = bb.asset) || void 0 === Sb ? void 0 : Sb.minVersion;
          if (void 0 !== yb && "2.0" !== yb) return `uses glTF version ${yb}`;
          for (const Yb of null !== (Wb = bb.extensionsRequired) && void 0 !== Wb ? Wb : []) {
            var Wb;
            if (!mb.has(Yb)) return `requires the glTF extension ${Yb}`
          }
          if (null !== (Fb = bb.animations) && void 0 !== Fb && Fb.length) return "has animations";
          if (null !== (kb = bb.skins) && void 0 !== kb && kb.length) return "uses skins";
          const Db = null !== (lb = bb.buffers) && void 0 !== lb ? lb : [];
          for (const [Yb, Vb] of Db.entries()) {
            if (void 0 !== Vb.uri) return fb;
            if (Yb > 0 || !Lb) return rb
          }
          for (const [Yb, Vb] of(null !== (Ub = bb.bufferViews) && void 0 !== Ub ? Ub : []).entries()) {
            var Ub;
            if (!eb(bb, Lb, Yb) || !Jb(Vb)) return rb
          }
          const Zb = null !== (pb = bb.accessors) && void 0 !== pb ? pb : [];
          for (const Yb of Zb) {
            if (void 0 !== Yb.sparse) return "uses sparse accessors";
            const Lb = Number.isInteger(Yb.count) ? ib(Yb.count, Vb.accessorElements, "elements in an accessor") : null;
            if (Lb) return Lb;
            if (!Kb(bb, Yb)) return rb
          }
          const nb = null !== (Mb = bb.scenes) && void 0 !== Mb ? Mb : [];
          if (1 !== nb.length) return `has ${nb.length} scenes`;
          const vb = (0, Yb.C)(bb);
          if (void 0 !== vb && 0 !== vb) return rb;
          const Rb = null !== (ob = bb.nodes) && void 0 !== ob ? ob : [],
            db = null !== (jb = bb.meshes) && void 0 !== jb ? jb : [],
            bL = null !== (Ib = bb.materials) && void 0 !== Ib ? Ib : [],
            LL = null !== (Eb = bb.textures) && void 0 !== Eb ? Eb : [],
            QL = null !== (Ob = bb.images) && void 0 !== Ob ? Ob : [],
            YL = null !== (Bb = null !== (hb = null !== (tb = ib(Rb.length, Vb.nodes, "nodes")) && void 0 !== tb ? tb : ib(db.length, Vb.meshes, "meshes")) && void 0 !== hb ? hb : ib(bL.length, Vb.materials, "materials")) && void 0 !== Bb ? Bb : ib(QL.length, Vb.images, "images");
          if (YL) return YL;
          const VL = new Set;
          for (const Yb of Rb)
            for (const bb of null !== (HL = Yb.children) && void 0 !== HL ? HL : []) {
              var HL;
              if (!ab(bb, Rb.length) || VL.has(bb)) return rb;
              VL.add(bb)
            }
          const SL = new Set,
            rL = bb => {
              var Lb;
              return !SL.has(bb) && (SL.add(bb), (null !== (Lb = Rb[bb].children) && void 0 !== Lb ? Lb : []).every(rL))
            };
          for (const Yb of null !== (fL = nb[0].nodes) && void 0 !== fL ? fL : []) {
            var fL;
            if (!ab(Yb, Rb.length) || VL.has(Yb) || !rL(Yb)) return rb
          }
          for (const Yb of Rb) {
            if (void 0 !== Yb.matrix) return "uses node matrices";
            if (void 0 !== Yb.skin) return "uses skins";
            if (void 0 !== Yb.weights) return "uses morph targets";
            if (void 0 !== Yb.mesh && !ab(Yb.mesh, db.length)) return rb;
            const bb = [
              [Yb.translation, 3],
              [Yb.rotation, 4],
              [Yb.scale, 3]
            ];
            for (const [Lb, Qb] of bb)
              if (void 0 !== Lb && (!Array.isArray(Lb) || Lb.length !== Qb || !Lb.every((bb => Number.isFinite(bb))))) return rb
          }
          let mL = -1,
            AL = 0,
            FL = 0,
            wL = null;
          for (const Vb of db) {
            if (void 0 !== Vb.weights) return "uses morph targets";
            if (0 === Vb.primitives.length) return rb;
            for (const Qb of Vb.primitives) {
              var XL, GL;
              const Vb = null !== (XL = Qb.mode) && void 0 !== XL ? XL : 4;
              var TL;
              if (4 !== Vb && 0 !== Vb) return `uses ${null!==(TL=Gb[Vb])&&void 0!==TL?TL:`mode ${Vb}`} primitives`;
              if (void 0 !== Qb.targets) return "uses morph targets";
              if (void 0 !== Qb.material && !ab(Qb.material, bL.length)) return rb;
              const Hb = ub ? null === (GL = Qb.extensions) || void 0 === GL ? void 0 : GL.KHR_draco_mesh_compression : void 0;
              if (Hb) {
                if (4 !== Vb) return "uses Draco-compressed points";
                if (!eb(bb, Lb, Hb.bufferView) || "object" !== typeof Hb.attributes) return rb
              }
              const Sb = Qb.attributes;
              if ("object" !== typeof Sb || null === Sb) return rb;
              if (void 0 === Sb.POSITION) return "has a primitive with no positions";
              if (!ab(Sb.POSITION, Zb.length)) return rb;
              const fb = Zb[Sb.POSITION].count;
              for (const [bb, Lb] of Object.entries(Sb)) {
                if (!ab(Lb, Zb.length)) return rb;
                if (/^(JOINTS|WEIGHTS)_\d+$/.test(bb)) return "uses skins";
                const Qb = Zb[Lb],
                  Yb = Ab[bb];
                if (Yb && (Qb.componentType !== Tb || Qb.normalized || Qb.type !== Yb)) return `stores ${bb} as ${xb(Qb)}`;
                const Vb = wb[bb];
                if (Vb && (Qb.type !== Vb.type || !Vb.componentTypes.includes(Qb.componentType) || Qb.componentType === Tb === !!Qb.normalized)) return `stores ${bb} as ${xb(Qb)}`;
                if (Xb.has(bb) && Qb.count !== fb) return "has vertex attributes of different lengths"
              }
              if (Hb) {
                if (void 0 === Qb.indices) return rb;
                for (const Lb in Hb.attributes)
                  if (Xb.has(Lb) && void 0 === Sb[Lb]) return rb;
                if (void 0 === Hb.attributes.POSITION) return rb;
                const bb = ab(Qb.indices, Zb.length) ? Zb[Qb.indices].count : -1;
                if (0 === bb) return rb;
                if (-1 === mL) mL = Hb.bufferView, AL = fb, FL = bb;
                else {
                  wL ??= new Map([
                    [mL, [AL, FL]]
                  ]);
                  const Lb = wL.get(Hb.bufferView);
                  if (Lb && (Lb[0] !== fb || Lb[1] !== bb)) return rb;
                  wL.set(Hb.bufferView, null !== Lb && void 0 !== Lb ? Lb : [fb, bb])
                }
              }
              let mb = fb;
              if (void 0 !== Qb.indices) {
                if (!ab(Qb.indices, Zb.length)) return rb;
                const bb = Zb[Qb.indices];
                if ("SCALAR" !== bb.type) return rb;
                if (5121 === bb.componentType) return "uses 8-bit indices";
                var kL;
                if (5123 !== bb.componentType && 5125 !== bb.componentType) return `stores indices as ${null!==(kL=Yb.h[bb.componentType])&&void 0!==kL?kL:bb.componentType}`;
                if (!Hb && void 0 === bb.bufferView) return rb;
                mb = bb.count
              }
              if (4 === Vb && mb % 3 !== 0) return rb
            }
          }
          let iL = 0,
            aL = 0,
            lL = 0;
          for (let Yb = 0; Yb < Rb.length; Yb++) {
            const bb = Rb[Yb].mesh;
            if (void 0 !== bb && SL.has(Yb))
              for (const Lb of db[bb].primitives) lL++, iL += Zb[Lb.attributes.POSITION].count, void 0 !== Lb.indices && (aL += Zb[Lb.indices].count)
          }
          const NL = null !== (Cb = null !== (qb = ib(iL, Vb.vertices, "vertices")) && void 0 !== qb ? qb : ib(aL, Vb.indices, "indices")) && void 0 !== Cb ? Cb : ib(lL, Vb.primitives, "primitives");
          if (NL) return NL;
          for (const Yb of bL) {
            var sL, xL;
            if (void 0 !== Yb.emissiveTexture) return "uses an emissive texture";
            const Lb = null !== (sL = Yb.alphaMode) && void 0 !== sL ? sL : "OPAQUE";
            if ("OPAQUE" !== Lb && "MASK" !== Lb && "BLEND" !== Lb) return rb;
            const Qb = null === (xL = Yb.pbrMetallicRoughness) || void 0 === xL ? void 0 : xL.baseColorTexture;
            if (Qb) {
              var zL, PL, gL, JL, eL;
              const Lb = null !== (zL = bb.extensionsUsed) && void 0 !== zL && zL.includes("KHR_texture_transform") ? null === (PL = Qb.extensions) || void 0 === PL ? void 0 : PL.KHR_texture_transform : void 0;
              if (0 !== (null !== (gL = Qb.texCoord) && void 0 !== gL ? gL : 0) || 0 !== (null !== (JL = null === Lb || void 0 === Lb ? void 0 : Lb.texCoord) && void 0 !== JL ? JL : 0)) return "uses a second UV set";
              const Yb = LL[Qb.index];
              if (!Yb || !ab(Yb.source, QL.length) || void 0 !== Yb.sampler && !ab(Yb.sampler, null === (eL = bb.samplers) || void 0 === eL ? void 0 : eL.length)) return rb
            }
          }
          for (const Yb of QL) {
            if (void 0 !== Yb.uri) return fb;
            if (void 0 === Yb.bufferView) return rb;
            const Qb = eb(bb, Lb, Yb.bufferView);
            if (!Qb) return rb;
            if ("image/png" !== Yb.mimeType) {
              var KL, pL, ML;
              return `has ${gb(null!==(KL=null!==(pL={"image/jpeg":"JPEG","image/webp":"WebP","image/ktx2":"KTX2"}[null!==(ML=Yb.mimeType)&&void 0!==ML?ML:""])&&void 0!==pL?pL:Yb.mimeType)&&void 0!==KL?KL:"untyped")} image`
            }
            if (!Pb(Qb)) return `has ${gb(zb(Qb))} image`;
            const Hb = new DataView(Qb.buffer, Qb.byteOffset, Qb.byteLength),
              Sb = Hb.getUint32(16),
              mb = Hb.getUint32(20);
            if (Sb > Vb.imageSide || mb > Vb.imageSide) return `has a ${Sb} \xd7 ${mb} image (the limit is ${Vb.imageSide})`
          }
          return null
        }(bb, Lb)
      } catch {
        return rb
      }
    }

    function ob(bb) {
      const Lb = pb(bb.byteLength);
      if (Lb) return Lb;
      try {
        const {
          json: Lb,
          bin: Qb
        } = (0, Yb.G)(bb);
        return Mb(Lb, Qb)
      } catch (Qb) {
        if (Qb instanceof Yb.p) return Qb.reason;
        throw Qb
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);