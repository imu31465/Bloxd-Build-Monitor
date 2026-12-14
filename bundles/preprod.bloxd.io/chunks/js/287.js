export const id = 287;
export const ids = [287];
export const modules = {
  38631: (pp, op, gp) => {
    gp.d(op, {
      d: () => Mp,
      g: () => kp,
      i: () => Lp
    });
    var Zp = gp(38635);
    const Tp = {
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
      zp = {
        items: 1024,
        perFile: 1024,
        surfaces: 256,
        few: 64,
        bounds: 16,
        attributeMembers: 32
      },
      Op = 1048576,
      Dp = "is not a binary glTF 2.0 file",
      ap = "loads data from outside the file",
      Bp = new Set(["KHR_draco_mesh_compression", "KHR_materials_unlit", "KHR_texture_transform", "KHR_materials_specular", "KHR_materials_ior", "KHR_materials_anisotropy"]),
      Ip = {
        POSITION: "VEC3",
        NORMAL: "VEC3",
        TEXCOORD_0: "VEC2",
        COLOR_0: "VEC4"
      },
      lp = {
        type: "VEC2",
        componentTypes: [5126, 5121, 5123]
      },
      bp = {
        TANGENT: {
          type: "VEC4",
          componentTypes: [5126]
        },
        TEXCOORD_1: lp,
        TEXCOORD_2: lp,
        TEXCOORD_3: lp,
        TEXCOORD_4: lp,
        TEXCOORD_5: lp
      },
      jp = new Set(Zp.i.map((pp => {
        let [op] = pp;
        return op
      }))),
      qp = {
        1: "line",
        2: "line loop",
        3: "line strip",
        5: "triangle strip",
        6: "triangle fan"
      },
      Cp = 5126;

    function ip(pp) {
      return pp.toLocaleString("en-US")
    }

    function Up(pp, op, gp) {
      return pp > op ? `has ${ip(pp)} ${gp} (the limit is ${ip(op)})` : null
    }

    function rp(pp, op) {
      return Number.isInteger(pp) && pp >= 0 && pp < (null !== op && void 0 !== op ? op : 0)
    }

    function dp(pp) {
      return Number.isInteger(pp) && pp >= 0
    }

    function Vp(pp, op) {
      return void 0 !== pp && (!Array.isArray(pp) || pp.length > op)
    }

    function vp(pp, op) {
      return "object" === typeof pp && null !== pp && Object.keys(pp).length > op
    }

    function Sp(pp) {
      var op;
      return `${pp.normalized?"normalized ":""}${null!==(op=Zp.f[pp.componentType])&&void 0!==op?op:pp.componentType} ${pp.type}`
    }

    function Rp(pp) {
      const op = op => {
        var gp;
        return null !== (gp = pp[op]) && void 0 !== gp ? gp : -1
      };
      return 255 === op(0) && 216 === op(1) ? "JPEG" : 82 === op(0) && 73 === op(1) && 87 === op(8) && 69 === op(9) ? "WebP" : 171 === op(0) && 75 === op(1) && 84 === op(2) && 88 === op(3) ? "KTX2" : "non-PNG"
    }

    function Fp(pp) {
      return pp.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((op, gp) => pp[gp] === op)) && 73 === pp[12] && 72 === pp[13] && 68 === pp[14] && 82 === pp[15]
    }

    function Ap(pp) {
      return /^[aeiou]/i.test(pp) ? `an ${pp}` : `a ${pp}`
    }

    function yp(pp) {
      const op = pp.byteStride;
      return void 0 === op || Number.isInteger(op) && op >= 4 && op <= 252 && op % 4 === 0
    }

    function sp(pp, op, gp) {
      var Zp, Tp;
      const zp = null === (Zp = pp.bufferViews) || void 0 === Zp ? void 0 : Zp[gp];
      if (!zp || !op || 0 !== zp.buffer) return null;
      const Op = null !== (Tp = zp.byteOffset) && void 0 !== Tp ? Tp : 0;
      return !dp(Op) || !dp(zp.byteLength) || Op + zp.byteLength > op.byteLength ? null : op.subarray(Op, Op + zp.byteLength)
    }

    function Jp(pp, op) {
      var gp, Tp, zp;
      const Op = Zp.u[op.type],
        Dp = Zp.c[op.componentType];
      if (!Op || !Dp || !Number.isInteger(op.count) || op.count < 0) return !1;
      if (void 0 === op.bufferView) return !0;
      const ap = null === (gp = pp.bufferViews) || void 0 === gp ? void 0 : gp[op.bufferView],
        Bp = null !== (Tp = op.byteOffset) && void 0 !== Tp ? Tp : 0;
      if (!ap || !dp(Bp) || Bp % Dp !== 0) return !1;
      const Ip = Op * Dp,
        lp = null !== (zp = ap.byteStride) && void 0 !== zp ? zp : Ip;
      if (lp < Ip) return !1;
      return (0 === op.count ? 0 : Bp + lp * (op.count - 1) + Ip) <= ap.byteLength
    }

    function Lp(pp) {
      return pp > Tp.fileBytes ? `is ${(pp/Op).toFixed(1)} MiB (the limit is ${Tp.fileBytes/Op} MiB)` : null
    }

    function kp(pp, op) {
      try {
        return function(pp, op) {
          var gp, Op, lp, ip, dp, Lp, kp, Mp, np, Xp, mp, Wp, cp, Gp, wp, Pp, Hp;
          const Yp = Array.isArray(pp.extensionsUsed) && pp.extensionsUsed.includes("KHR_draco_mesh_compression");
          if (function(pp, op) {
              var gp, Zp;
              const {
                items: Tp,
                perFile: Op,
                surfaces: Dp,
                few: ap,
                bounds: Bp,
                attributeMembers: Ip
              } = zp;
              if (Vp(pp.extensionsRequired, ap) || Vp(pp.animations, 1 / 0) || Vp(pp.skins, 1 / 0)) return !0;
              if (null !== (gp = pp.animations) && void 0 !== gp && gp.length || null !== (Zp = pp.skins) && void 0 !== Zp && Zp.length) return !1;
              if ([
                  [pp.buffers, ap],
                  [pp.scenes, ap],
                  [pp.bufferViews, Tp],
                  [pp.accessors, Tp],
                  [pp.nodes, Tp],
                  [pp.meshes, Tp],
                  [pp.materials, Dp],
                  [pp.textures, Dp],
                  [pp.samplers, Dp],
                  [pp.images, Dp]
                ].some((pp => {
                  let [op, gp] = pp;
                  return Vp(op, gp)
                }))) return !0;
              for (const zp of null !== (lp = pp.accessors) && void 0 !== lp ? lp : []) {
                var lp, bp, jp;
                if (Number.isInteger(zp.count) && (!Number.isSafeInteger(zp.count) || Object.is(zp.count, -0)) || Vp(null !== (bp = zp.min) && void 0 !== bp ? bp : void 0, Bp) || Vp(null !== (jp = zp.max) && void 0 !== jp ? jp : void 0, Bp)) return !0
              }
              for (const zp of null !== (qp = pp.scenes) && void 0 !== qp ? qp : []) {
                var qp;
                if (Vp(zp.nodes, Tp)) return !0
              }
              let Cp = 0;
              for (const zp of null !== (ip = pp.nodes) && void 0 !== ip ? ip : []) {
                var ip, Up, rp;
                if (Vp(zp.children, Op)) return !0;
                Cp += null !== (Up = null === (rp = zp.children) || void 0 === rp ? void 0 : rp.length) && void 0 !== Up ? Up : 0
              }
              if (Cp > Op) return !0;
              let dp = 0;
              for (const zp of null !== (Sp = pp.meshes) && void 0 !== Sp ? Sp : []) {
                var Sp;
                if (!Array.isArray(zp.primitives)) return !0;
                if (dp += zp.primitives.length, dp > Op) return !0;
                for (const pp of zp.primitives) {
                  var Rp;
                  const gp = op ? null === (Rp = pp.extensions) || void 0 === Rp ? void 0 : Rp.KHR_draco_mesh_compression : void 0;
                  if (vp(pp.attributes, Ip) || vp(null === gp || void 0 === gp ? void 0 : gp.attributes, Ip)) return !0
                }
              }
              return !1
            }(pp, Yp)) return Dp;
          const xp = null === (gp = pp.asset) || void 0 === gp ? void 0 : gp.version;
          if ("string" !== typeof xp || !/^2\.\d+/.test(xp)) return `uses glTF version ${null!==xp&&void 0!==xp?xp:"(none)"}`;
          const Qp = null === (Op = pp.asset) || void 0 === Op ? void 0 : Op.minVersion;
          if (void 0 !== Qp && "2.0" !== Qp) return `uses glTF version ${Qp}`;
          for (const Zp of null !== (Ep = pp.extensionsRequired) && void 0 !== Ep ? Ep : []) {
            var Ep;
            if (!Bp.has(Zp)) return `requires the glTF extension ${Zp}`
          }
          if (null !== (lp = pp.animations) && void 0 !== lp && lp.length) return "has animations";
          if (null !== (ip = pp.skins) && void 0 !== ip && ip.length) return "uses skins";
          const hp = null !== (dp = pp.buffers) && void 0 !== dp ? dp : [];
          for (const [Zp, Tp] of hp.entries()) {
            if (void 0 !== Tp.uri) return ap;
            if (Zp > 0 || !op) return Dp
          }
          for (const [Zp, Tp] of(null !== (tp = pp.bufferViews) && void 0 !== tp ? tp : []).entries()) {
            var tp;
            if (!sp(pp, op, Zp) || !yp(Tp)) return Dp
          }
          const ep = null !== (Lp = pp.accessors) && void 0 !== Lp ? Lp : [];
          for (const Zp of ep) {
            if (void 0 !== Zp.sparse) return "uses sparse accessors";
            const op = Number.isInteger(Zp.count) ? Up(Zp.count, Tp.accessorElements, "elements in an accessor") : null;
            if (op) return op;
            if (!Jp(pp, Zp)) return Dp
          }
          const fp = null !== (kp = pp.scenes) && void 0 !== kp ? kp : [];
          if (1 !== fp.length) return `has ${fp.length} scenes`;
          const Kp = (0, Zp.E)(pp);
          if (void 0 !== Kp && 0 !== Kp) return Dp;
          const Np = null !== (Mp = pp.nodes) && void 0 !== Mp ? Mp : [],
            po = null !== (np = pp.meshes) && void 0 !== np ? np : [],
            oo = null !== (Xp = pp.materials) && void 0 !== Xp ? Xp : [],
            go = null !== (mp = pp.textures) && void 0 !== mp ? mp : [],
            Zo = null !== (Wp = pp.images) && void 0 !== Wp ? Wp : [],
            To = null !== (cp = null !== (Gp = null !== (wp = Up(Np.length, Tp.nodes, "nodes")) && void 0 !== wp ? wp : Up(po.length, Tp.meshes, "meshes")) && void 0 !== Gp ? Gp : Up(oo.length, Tp.materials, "materials")) && void 0 !== cp ? cp : Up(Zo.length, Tp.images, "images");
          if (To) return To;
          const zo = new Set;
          for (const Zp of Np)
            for (const pp of null !== (Oo = Zp.children) && void 0 !== Oo ? Oo : []) {
              var Oo;
              if (!rp(pp, Np.length) || zo.has(pp)) return Dp;
              zo.add(pp)
            }
          const Do = new Set,
            ao = pp => {
              var op;
              return !Do.has(pp) && (Do.add(pp), (null !== (op = Np[pp].children) && void 0 !== op ? op : []).every(ao))
            };
          for (const Zp of null !== (Bo = fp[0].nodes) && void 0 !== Bo ? Bo : []) {
            var Bo;
            if (!rp(Zp, Np.length) || zo.has(Zp) || !ao(Zp)) return Dp
          }
          for (const Zp of Np) {
            if (void 0 !== Zp.matrix) return "uses node matrices";
            if (void 0 !== Zp.skin) return "uses skins";
            if (void 0 !== Zp.weights) return "uses morph targets";
            if (void 0 !== Zp.mesh && !rp(Zp.mesh, po.length)) return Dp;
            const pp = [
              [Zp.translation, 3],
              [Zp.rotation, 4],
              [Zp.scale, 3]
            ];
            for (const [op, gp] of pp)
              if (void 0 !== op && (!Array.isArray(op) || op.length !== gp || !op.every((pp => Number.isFinite(pp))))) return Dp
          }
          let Io = -1,
            bo = 0,
            jo = 0,
            qo = null;
          for (const Tp of po) {
            if (void 0 !== Tp.weights) return "uses morph targets";
            if (0 === Tp.primitives.length) return Dp;
            for (const gp of Tp.primitives) {
              var Co, io;
              const Tp = null !== (Co = gp.mode) && void 0 !== Co ? Co : 4;
              var Uo;
              if (4 !== Tp && 0 !== Tp) return `uses ${null!==(Uo=qp[Tp])&&void 0!==Uo?Uo:`mode ${Tp}`} primitives`;
              if (void 0 !== gp.targets) return "uses morph targets";
              if (void 0 !== gp.material && !rp(gp.material, oo.length)) return Dp;
              const zp = Yp ? null === (io = gp.extensions) || void 0 === io ? void 0 : io.KHR_draco_mesh_compression : void 0;
              if (zp) {
                if (4 !== Tp) return "uses Draco-compressed points";
                if (!sp(pp, op, zp.bufferView) || "object" !== typeof zp.attributes) return Dp
              }
              const Op = gp.attributes;
              if ("object" !== typeof Op || null === Op) return Dp;
              if (void 0 === Op.POSITION) return "has a primitive with no positions";
              if (!rp(Op.POSITION, ep.length)) return Dp;
              const ap = ep[Op.POSITION].count;
              for (const [pp, op] of Object.entries(Op)) {
                if (!rp(op, ep.length)) return Dp;
                if (/^(JOINTS|WEIGHTS)_\d+$/.test(pp)) return "uses skins";
                const gp = ep[op],
                  Zp = Ip[pp];
                if (Zp && (gp.componentType !== Cp || gp.normalized || gp.type !== Zp)) return `stores ${pp} as ${Sp(gp)}`;
                const Tp = bp[pp];
                if (Tp && (gp.type !== Tp.type || !Tp.componentTypes.includes(gp.componentType) || gp.componentType === Cp === !!gp.normalized)) return `stores ${pp} as ${Sp(gp)}`;
                if (jp.has(pp) && gp.count !== ap) return "has vertex attributes of different lengths"
              }
              if (zp) {
                if (void 0 === gp.indices) return Dp;
                for (const op in zp.attributes)
                  if (jp.has(op) && void 0 === Op[op]) return Dp;
                if (void 0 === zp.attributes.POSITION) return Dp;
                const pp = rp(gp.indices, ep.length) ? ep[gp.indices].count : -1;
                if (0 === pp) return Dp;
                if (-1 === Io) Io = zp.bufferView, bo = ap, jo = pp;
                else {
                  qo ??= new Map([
                    [Io, [bo, jo]]
                  ]);
                  const op = qo.get(zp.bufferView);
                  if (op && (op[0] !== ap || op[1] !== pp)) return Dp;
                  qo.set(zp.bufferView, null !== op && void 0 !== op ? op : [ap, pp])
                }
              }
              let Bp = ap;
              if (void 0 !== gp.indices) {
                if (!rp(gp.indices, ep.length)) return Dp;
                const pp = ep[gp.indices];
                if ("SCALAR" !== pp.type) return Dp;
                if (5121 === pp.componentType) return "uses 8-bit indices";
                var ro;
                if (5123 !== pp.componentType && 5125 !== pp.componentType) return `stores indices as ${null!==(ro=Zp.f[pp.componentType])&&void 0!==ro?ro:pp.componentType}`;
                if (!zp && void 0 === pp.bufferView) return Dp;
                Bp = pp.count
              }
              if (4 === Tp && Bp % 3 !== 0) return Dp
            }
          }
          let Vo = 0,
            vo = 0,
            So = 0;
          for (let Zp = 0; Zp < Np.length; Zp++) {
            const pp = Np[Zp].mesh;
            if (void 0 !== pp && Do.has(Zp))
              for (const op of po[pp].primitives) So++, Vo += ep[op.attributes.POSITION].count, void 0 !== op.indices && (vo += ep[op.indices].count)
          }
          const Ro = null !== (Pp = null !== (Hp = Up(Vo, Tp.vertices, "vertices")) && void 0 !== Hp ? Hp : Up(vo, Tp.indices, "indices")) && void 0 !== Pp ? Pp : Up(So, Tp.primitives, "primitives");
          if (Ro) return Ro;
          for (const Zp of oo) {
            var Fo, Ao;
            if (void 0 !== Zp.emissiveTexture) return "uses an emissive texture";
            const op = null !== (Fo = Zp.alphaMode) && void 0 !== Fo ? Fo : "OPAQUE";
            if ("OPAQUE" !== op && "MASK" !== op && "BLEND" !== op) return Dp;
            const gp = null === (Ao = Zp.pbrMetallicRoughness) || void 0 === Ao ? void 0 : Ao.baseColorTexture;
            if (gp) {
              var yo, so, Jo, Lo, ko;
              const op = null !== (yo = pp.extensionsUsed) && void 0 !== yo && yo.includes("KHR_texture_transform") ? null === (so = gp.extensions) || void 0 === so ? void 0 : so.KHR_texture_transform : void 0;
              if (0 !== (null !== (Jo = gp.texCoord) && void 0 !== Jo ? Jo : 0) || 0 !== (null !== (Lo = null === op || void 0 === op ? void 0 : op.texCoord) && void 0 !== Lo ? Lo : 0)) return "uses a second UV set";
              const Zp = go[gp.index];
              if (!Zp || !rp(Zp.source, Zo.length) || void 0 !== Zp.sampler && !rp(Zp.sampler, null === (ko = pp.samplers) || void 0 === ko ? void 0 : ko.length)) return Dp
            }
          }
          for (const Zp of Zo) {
            if (void 0 !== Zp.uri) return ap;
            if (void 0 === Zp.bufferView) return Dp;
            const gp = sp(pp, op, Zp.bufferView);
            if (!gp) return Dp;
            if ("image/png" !== Zp.mimeType) {
              var Mo, no, Xo;
              return `has ${Ap(null!==(Mo=null!==(no={"image/jpeg":"JPEG","image/webp":"WebP","image/ktx2":"KTX2"}[null!==(Xo=Zp.mimeType)&&void 0!==Xo?Xo:""])&&void 0!==no?no:Zp.mimeType)&&void 0!==Mo?Mo:"untyped")} image`
            }
            if (!Fp(gp)) return `has ${Ap(Rp(gp))} image`;
            const zp = new DataView(gp.buffer, gp.byteOffset, gp.byteLength),
              Op = zp.getUint32(16),
              Bp = zp.getUint32(20);
            if (Op > Tp.imageSide || Bp > Tp.imageSide) return `has a ${Op} \xd7 ${Bp} image (the limit is ${Tp.imageSide})`
          }
          return null
        }(pp, op)
      } catch {
        return Dp
      }
    }

    function Mp(pp) {
      const op = Lp(pp.byteLength);
      if (op) return op;
      try {
        const {
          json: op,
          bin: gp
        } = (0, Zp.I)(pp);
        return kp(op, gp)
      } catch (gp) {
        if (gp instanceof Zp.q) return gp.reason;
        throw gp
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);