export const id = 267;
export const ids = [267];
export const modules = {
  37643: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => dt,
      f: () => st,
      h: () => Xt
    });
    var Lt = ht(37652);
    const Rt = {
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
      At = {
        items: 1024,
        perFile: 1024,
        surfaces: 256,
        few: 64,
        bounds: 16,
        attributeMembers: 32
      },
      bt = 1048576,
      Ut = "is not a binary glTF 2.0 file",
      Gt = "loads data from outside the file",
      et = new Set(["KHR_draco_mesh_compression", "KHR_materials_unlit", "KHR_texture_transform", "KHR_materials_specular", "KHR_materials_ior", "KHR_materials_anisotropy"]),
      kt = {
        POSITION: "VEC3",
        NORMAL: "VEC3",
        TEXCOORD_0: "VEC2",
        COLOR_0: "VEC4"
      },
      mt = {
        type: "VEC2",
        componentTypes: [5126, 5121, 5123]
      },
      Tt = {
        TANGENT: {
          type: "VEC4",
          componentTypes: [5126]
        },
        TEXCOORD_1: mt,
        TEXCOORD_2: mt,
        TEXCOORD_3: mt,
        TEXCOORD_4: mt,
        TEXCOORD_5: mt
      },
      Ot = new Set(Lt.k.map((tt => {
        let [pt] = tt;
        return pt
      }))),
      rt = {
        1: "line",
        2: "line loop",
        3: "line strip",
        5: "triangle strip",
        6: "triangle fan"
      },
      ft = 5126;

    function Kt(tt) {
      return tt.toLocaleString("en-US")
    }

    function it(tt, pt, ht) {
      return tt > pt ? `has ${Kt(tt)} ${ht} (the limit is ${Kt(pt)})` : null
    }

    function qt(tt, pt) {
      return Number.isInteger(tt) && tt >= 0 && tt < (null !== pt && void 0 !== pt ? pt : 0)
    }

    function ot(tt) {
      return Number.isInteger(tt) && tt >= 0
    }

    function It(tt, pt) {
      return void 0 !== tt && (!Array.isArray(tt) || tt.length > pt)
    }

    function Qt(tt, pt) {
      return "object" === typeof tt && null !== tt && Object.keys(tt).length > pt
    }

    function Yt(tt) {
      var pt;
      return `${tt.normalized?"normalized ":""}${null!==(pt=Lt.h[tt.componentType])&&void 0!==pt?pt:tt.componentType} ${tt.type}`
    }

    function Bt(tt) {
      const pt = pt => {
        var ht;
        return null !== (ht = tt[pt]) && void 0 !== ht ? ht : -1
      };
      return 255 === pt(0) && 216 === pt(1) ? "JPEG" : 82 === pt(0) && 73 === pt(1) && 87 === pt(8) && 69 === pt(9) ? "WebP" : 171 === pt(0) && 75 === pt(1) && 84 === pt(2) && 88 === pt(3) ? "KTX2" : "non-PNG"
    }

    function Dt(tt) {
      return tt.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((pt, ht) => tt[ht] === pt)) && 73 === tt[12] && 72 === tt[13] && 68 === tt[14] && 82 === tt[15]
    }

    function Mt(tt) {
      return /^[aeiou]/i.test(tt) ? `an ${tt}` : `a ${tt}`
    }

    function Ct(tt) {
      const pt = tt.byteStride;
      return void 0 === pt || Number.isInteger(pt) && pt >= 4 && pt <= 252 && pt % 4 === 0
    }

    function jt(tt, pt, ht) {
      var Lt, Rt;
      const At = null === (Lt = tt.bufferViews) || void 0 === Lt ? void 0 : Lt[ht];
      if (!At || !pt || 0 !== At.buffer) return null;
      const bt = null !== (Rt = At.byteOffset) && void 0 !== Rt ? Rt : 0;
      return !ot(bt) || !ot(At.byteLength) || bt + At.byteLength > pt.byteLength ? null : pt.subarray(bt, bt + At.byteLength)
    }

    function lt(tt, pt) {
      var ht, Rt, At;
      const bt = Lt.w[pt.type],
        Ut = Lt.d[pt.componentType];
      if (!bt || !Ut || !Number.isInteger(pt.count) || pt.count < 0) return !1;
      if (void 0 === pt.bufferView) return !0;
      const Gt = null === (ht = tt.bufferViews) || void 0 === ht ? void 0 : ht[pt.bufferView],
        et = null !== (Rt = pt.byteOffset) && void 0 !== Rt ? Rt : 0;
      if (!Gt || !ot(et) || et % Ut !== 0) return !1;
      const kt = bt * Ut,
        mt = null !== (At = Gt.byteStride) && void 0 !== At ? At : kt;
      if (mt < kt) return !1;
      return (0 === pt.count ? 0 : et + mt * (pt.count - 1) + kt) <= Gt.byteLength
    }

    function Xt(tt) {
      return tt > Rt.fileBytes ? `is ${(tt/bt).toFixed(1)} MiB (the limit is ${Rt.fileBytes/bt} MiB)` : null
    }

    function st(tt, pt) {
      try {
        return function(tt, pt) {
          var ht, bt, mt, Kt, ot, Xt, st, dt, Wt, ut, Pt, gt, Ft, nt, vt, Zt, yt;
          const Nt = Array.isArray(tt.extensionsUsed) && tt.extensionsUsed.includes("KHR_draco_mesh_compression");
          if (function(tt, pt) {
              var ht, Lt;
              const {
                items: Rt,
                perFile: bt,
                surfaces: Ut,
                few: Gt,
                bounds: et,
                attributeMembers: kt
              } = At;
              if (It(tt.extensionsRequired, Gt) || It(tt.animations, 1 / 0) || It(tt.skins, 1 / 0)) return !0;
              if (null !== (ht = tt.animations) && void 0 !== ht && ht.length || null !== (Lt = tt.skins) && void 0 !== Lt && Lt.length) return !1;
              if ([
                  [tt.buffers, Gt],
                  [tt.scenes, Gt],
                  [tt.bufferViews, Rt],
                  [tt.accessors, Rt],
                  [tt.nodes, Rt],
                  [tt.meshes, Rt],
                  [tt.materials, Ut],
                  [tt.textures, Ut],
                  [tt.samplers, Ut],
                  [tt.images, Ut]
                ].some((tt => {
                  let [pt, ht] = tt;
                  return It(pt, ht)
                }))) return !0;
              for (const At of null !== (mt = tt.accessors) && void 0 !== mt ? mt : []) {
                var mt, Tt, Ot;
                if (Number.isInteger(At.count) && (!Number.isSafeInteger(At.count) || Object.is(At.count, -0)) || It(null !== (Tt = At.min) && void 0 !== Tt ? Tt : void 0, et) || It(null !== (Ot = At.max) && void 0 !== Ot ? Ot : void 0, et)) return !0
              }
              for (const At of null !== (rt = tt.scenes) && void 0 !== rt ? rt : []) {
                var rt;
                if (It(At.nodes, Rt)) return !0
              }
              let ft = 0;
              for (const At of null !== (Kt = tt.nodes) && void 0 !== Kt ? Kt : []) {
                var Kt, it, qt;
                if (It(At.children, bt)) return !0;
                ft += null !== (it = null === (qt = At.children) || void 0 === qt ? void 0 : qt.length) && void 0 !== it ? it : 0
              }
              if (ft > bt) return !0;
              let ot = 0;
              for (const At of null !== (Yt = tt.meshes) && void 0 !== Yt ? Yt : []) {
                var Yt;
                if (!Array.isArray(At.primitives)) return !0;
                if (ot += At.primitives.length, ot > bt) return !0;
                for (const tt of At.primitives) {
                  var Bt;
                  const ht = pt ? null === (Bt = tt.extensions) || void 0 === Bt ? void 0 : Bt.KHR_draco_mesh_compression : void 0;
                  if (Qt(tt.attributes, kt) || Qt(null === ht || void 0 === ht ? void 0 : ht.attributes, kt)) return !0
                }
              }
              return !1
            }(tt, Nt)) return Ut;
          const wt = null === (ht = tt.asset) || void 0 === ht ? void 0 : ht.version;
          if ("string" !== typeof wt || !/^2\.\d+/.test(wt)) return `uses glTF version ${null!==wt&&void 0!==wt?wt:"(none)"}`;
          const xt = null === (bt = tt.asset) || void 0 === bt ? void 0 : bt.minVersion;
          if (void 0 !== xt && "2.0" !== xt) return `uses glTF version ${xt}`;
          for (const Lt of null !== (Ht = tt.extensionsRequired) && void 0 !== Ht ? Ht : []) {
            var Ht;
            if (!et.has(Lt)) return `requires the glTF extension ${Lt}`
          }
          if (null !== (mt = tt.animations) && void 0 !== mt && mt.length) return "has animations";
          if (null !== (Kt = tt.skins) && void 0 !== Kt && Kt.length) return "uses skins";
          const Vt = null !== (ot = tt.buffers) && void 0 !== ot ? ot : [];
          for (const [Lt, Rt] of Vt.entries()) {
            if (void 0 !== Rt.uri) return Gt;
            if (Lt > 0 || !pt) return Ut
          }
          for (const [Lt, Rt] of(null !== (ct = tt.bufferViews) && void 0 !== ct ? ct : []).entries()) {
            var ct;
            if (!jt(tt, pt, Lt) || !Ct(Rt)) return Ut
          }
          const zt = null !== (Xt = tt.accessors) && void 0 !== Xt ? Xt : [];
          for (const Lt of zt) {
            if (void 0 !== Lt.sparse) return "uses sparse accessors";
            const pt = Number.isInteger(Lt.count) ? it(Lt.count, Rt.accessorElements, "elements in an accessor") : null;
            if (pt) return pt;
            if (!lt(tt, Lt)) return Ut
          }
          const Et = null !== (st = tt.scenes) && void 0 !== st ? st : [];
          if (1 !== Et.length) return `has ${Et.length} scenes`;
          const St = (0, Lt.F)(tt);
          if (void 0 !== St && 0 !== St) return Ut;
          const Jt = null !== (dt = tt.nodes) && void 0 !== dt ? dt : [],
            tp = null !== (Wt = tt.meshes) && void 0 !== Wt ? Wt : [],
            pp = null !== (ut = tt.materials) && void 0 !== ut ? ut : [],
            hp = null !== (Pt = tt.textures) && void 0 !== Pt ? Pt : [],
            Lp = null !== (gt = tt.images) && void 0 !== gt ? gt : [],
            Rp = null !== (Ft = null !== (nt = null !== (vt = it(Jt.length, Rt.nodes, "nodes")) && void 0 !== vt ? vt : it(tp.length, Rt.meshes, "meshes")) && void 0 !== nt ? nt : it(pp.length, Rt.materials, "materials")) && void 0 !== Ft ? Ft : it(Lp.length, Rt.images, "images");
          if (Rp) return Rp;
          const Ap = new Set;
          for (const Lt of Jt)
            for (const tt of null !== (bp = Lt.children) && void 0 !== bp ? bp : []) {
              var bp;
              if (!qt(tt, Jt.length) || Ap.has(tt)) return Ut;
              Ap.add(tt)
            }
          const Up = new Set,
            Gp = tt => {
              var pt;
              return !Up.has(tt) && (Up.add(tt), (null !== (pt = Jt[tt].children) && void 0 !== pt ? pt : []).every(Gp))
            };
          for (const Lt of null !== (ep = Et[0].nodes) && void 0 !== ep ? ep : []) {
            var ep;
            if (!qt(Lt, Jt.length) || Ap.has(Lt) || !Gp(Lt)) return Ut
          }
          for (const Lt of Jt) {
            if (void 0 !== Lt.matrix) return "uses node matrices";
            if (void 0 !== Lt.skin) return "uses skins";
            if (void 0 !== Lt.weights) return "uses morph targets";
            if (void 0 !== Lt.mesh && !qt(Lt.mesh, tp.length)) return Ut;
            const tt = [
              [Lt.translation, 3],
              [Lt.rotation, 4],
              [Lt.scale, 3]
            ];
            for (const [pt, ht] of tt)
              if (void 0 !== pt && (!Array.isArray(pt) || pt.length !== ht || !pt.every((tt => Number.isFinite(tt))))) return Ut
          }
          let kp = -1,
            mp = 0,
            Tp = 0,
            Op = null;
          for (const Rt of tp) {
            if (void 0 !== Rt.weights) return "uses morph targets";
            if (0 === Rt.primitives.length) return Ut;
            for (const ht of Rt.primitives) {
              var rp, fp;
              const Rt = null !== (rp = ht.mode) && void 0 !== rp ? rp : 4;
              var Kp;
              if (4 !== Rt && 0 !== Rt) return `uses ${null!==(Kp=rt[Rt])&&void 0!==Kp?Kp:`mode ${Rt}`} primitives`;
              if (void 0 !== ht.targets) return "uses morph targets";
              if (void 0 !== ht.material && !qt(ht.material, pp.length)) return Ut;
              const At = Nt ? null === (fp = ht.extensions) || void 0 === fp ? void 0 : fp.KHR_draco_mesh_compression : void 0;
              if (At) {
                if (4 !== Rt) return "uses Draco-compressed points";
                if (!jt(tt, pt, At.bufferView) || "object" !== typeof At.attributes) return Ut
              }
              const bt = ht.attributes;
              if ("object" !== typeof bt || null === bt) return Ut;
              if (void 0 === bt.POSITION) return "has a primitive with no positions";
              if (!qt(bt.POSITION, zt.length)) return Ut;
              const Gt = zt[bt.POSITION].count;
              for (const [tt, pt] of Object.entries(bt)) {
                if (!qt(pt, zt.length)) return Ut;
                if (/^(JOINTS|WEIGHTS)_\d+$/.test(tt)) return "uses skins";
                const ht = zt[pt],
                  Lt = kt[tt];
                if (Lt && (ht.componentType !== ft || ht.normalized || ht.type !== Lt)) return `stores ${tt} as ${Yt(ht)}`;
                const Rt = Tt[tt];
                if (Rt && (ht.type !== Rt.type || !Rt.componentTypes.includes(ht.componentType) || ht.componentType === ft === !!ht.normalized)) return `stores ${tt} as ${Yt(ht)}`;
                if (Ot.has(tt) && ht.count !== Gt) return "has vertex attributes of different lengths"
              }
              if (At) {
                if (void 0 === ht.indices) return Ut;
                for (const pt in At.attributes)
                  if (Ot.has(pt) && void 0 === bt[pt]) return Ut;
                if (void 0 === At.attributes.POSITION) return Ut;
                const tt = qt(ht.indices, zt.length) ? zt[ht.indices].count : -1;
                if (0 === tt) return Ut;
                if (-1 === kp) kp = At.bufferView, mp = Gt, Tp = tt;
                else {
                  Op ??= new Map([
                    [kp, [mp, Tp]]
                  ]);
                  const pt = Op.get(At.bufferView);
                  if (pt && (pt[0] !== Gt || pt[1] !== tt)) return Ut;
                  Op.set(At.bufferView, null !== pt && void 0 !== pt ? pt : [Gt, tt])
                }
              }
              let et = Gt;
              if (void 0 !== ht.indices) {
                if (!qt(ht.indices, zt.length)) return Ut;
                const tt = zt[ht.indices];
                if ("SCALAR" !== tt.type) return Ut;
                if (5121 === tt.componentType) return "uses 8-bit indices";
                var ip;
                if (5123 !== tt.componentType && 5125 !== tt.componentType) return `stores indices as ${null!==(ip=Lt.h[tt.componentType])&&void 0!==ip?ip:tt.componentType}`;
                if (!At && void 0 === tt.bufferView) return Ut;
                et = tt.count
              }
              if (4 === Rt && et % 3 !== 0) return Ut
            }
          }
          let qp = 0,
            op = 0,
            Ip = 0;
          for (let Lt = 0; Lt < Jt.length; Lt++) {
            const tt = Jt[Lt].mesh;
            if (void 0 !== tt && Up.has(Lt))
              for (const pt of tp[tt].primitives) Ip++, qp += zt[pt.attributes.POSITION].count, void 0 !== pt.indices && (op += zt[pt.indices].count)
          }
          const Qp = null !== (Zt = null !== (yt = it(qp, Rt.vertices, "vertices")) && void 0 !== yt ? yt : it(op, Rt.indices, "indices")) && void 0 !== Zt ? Zt : it(Ip, Rt.primitives, "primitives");
          if (Qp) return Qp;
          for (const Lt of pp) {
            var Yp, Bp;
            if (void 0 !== Lt.emissiveTexture) return "uses an emissive texture";
            const pt = null !== (Yp = Lt.alphaMode) && void 0 !== Yp ? Yp : "OPAQUE";
            if ("OPAQUE" !== pt && "MASK" !== pt && "BLEND" !== pt) return Ut;
            const ht = null === (Bp = Lt.pbrMetallicRoughness) || void 0 === Bp ? void 0 : Bp.baseColorTexture;
            if (ht) {
              var Dp, Mp, Cp, jp, lp;
              const pt = null !== (Dp = tt.extensionsUsed) && void 0 !== Dp && Dp.includes("KHR_texture_transform") ? null === (Mp = ht.extensions) || void 0 === Mp ? void 0 : Mp.KHR_texture_transform : void 0;
              if (0 !== (null !== (Cp = ht.texCoord) && void 0 !== Cp ? Cp : 0) || 0 !== (null !== (jp = null === pt || void 0 === pt ? void 0 : pt.texCoord) && void 0 !== jp ? jp : 0)) return "uses a second UV set";
              const Lt = hp[ht.index];
              if (!Lt || !qt(Lt.source, Lp.length) || void 0 !== Lt.sampler && !qt(Lt.sampler, null === (lp = tt.samplers) || void 0 === lp ? void 0 : lp.length)) return Ut
            }
          }
          for (const Lt of Lp) {
            if (void 0 !== Lt.uri) return Gt;
            if (void 0 === Lt.bufferView) return Ut;
            const ht = jt(tt, pt, Lt.bufferView);
            if (!ht) return Ut;
            if ("image/png" !== Lt.mimeType) {
              var Xp, sp, dp;
              return `has ${Mt(null!==(Xp=null!==(sp={"image/jpeg":"JPEG","image/webp":"WebP","image/ktx2":"KTX2"}[null!==(dp=Lt.mimeType)&&void 0!==dp?dp:""])&&void 0!==sp?sp:Lt.mimeType)&&void 0!==Xp?Xp:"untyped")} image`
            }
            if (!Dt(ht)) return `has ${Mt(Bt(ht))} image`;
            const At = new DataView(ht.buffer, ht.byteOffset, ht.byteLength),
              bt = At.getUint32(16),
              et = At.getUint32(20);
            if (bt > Rt.imageSide || et > Rt.imageSide) return `has a ${bt} \xd7 ${et} image (the limit is ${Rt.imageSide})`
          }
          return null
        }(tt, pt)
      } catch {
        return Ut
      }
    }

    function dt(tt) {
      const pt = Xt(tt.byteLength);
      if (pt) return pt;
      try {
        const {
          json: pt,
          bin: ht
        } = (0, Lt.I)(tt);
        return st(pt, ht)
      } catch (ht) {
        if (ht instanceof Lt.s) return ht.reason;
        throw ht
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);