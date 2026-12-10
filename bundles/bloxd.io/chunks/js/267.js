export const id = 267;
export const ids = [267];
export const modules = {
  37608: (ff, tf, If) => {
    If.d(tf, {
      d: () => Vf,
      f: () => Sf,
      g: () => Af
    });
    var bf = If(37614);
    const ef = {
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
      Lf = {
        items: 1024,
        perFile: 1024,
        surfaces: 256,
        few: 64,
        bounds: 16,
        attributeMembers: 32
      },
      nf = 1048576,
      Ef = "is not a binary glTF 2.0 file",
      af = "loads data from outside the file",
      df = new Set(["KHR_draco_mesh_compression", "KHR_materials_unlit", "KHR_texture_transform", "KHR_materials_specular", "KHR_materials_ior", "KHR_materials_anisotropy"]),
      sf = {
        POSITION: "VEC3",
        NORMAL: "VEC3",
        TEXCOORD_0: "VEC2",
        COLOR_0: "VEC4"
      },
      Df = {
        type: "VEC2",
        componentTypes: [5126, 5121, 5123]
      },
      zf = {
        TANGENT: {
          type: "VEC4",
          componentTypes: [5126]
        },
        TEXCOORD_1: Df,
        TEXCOORD_2: Df,
        TEXCOORD_3: Df,
        TEXCOORD_4: Df,
        TEXCOORD_5: Df
      },
      uf = new Set(bf.l.map((ff => {
        let [tf] = ff;
        return tf
      }))),
      Xf = {
        1: "line",
        2: "line loop",
        3: "line strip",
        5: "triangle strip",
        6: "triangle fan"
      },
      of = 5126;

    function Cf(ff) {
      return ff.toLocaleString("en-US")
    }

    function wf(ff, tf, If) {
      return ff > tf ? `has ${Cf(ff)} ${If} (the limit is ${Cf(tf)})` : null
    }

    function Uf(ff, tf) {
      return Number.isInteger(ff) && ff >= 0 && ff < (null !== tf && void 0 !== tf ? tf : 0)
    }

    function Jf(ff) {
      return Number.isInteger(ff) && ff >= 0
    }

    function rf(ff, tf) {
      return void 0 !== ff && (!Array.isArray(ff) || ff.length > tf)
    }

    function Tf(ff, tf) {
      return "object" === typeof ff && null !== ff && Object.keys(ff).length > tf
    }

    function Of(ff) {
      var tf;
      return `${ff.normalized?"normalized ":""}${null!==(tf=bf.i[ff.componentType])&&void 0!==tf?tf:ff.componentType} ${ff.type}`
    }

    function kf(ff) {
      const tf = tf => {
        var If;
        return null !== (If = ff[tf]) && void 0 !== If ? If : -1
      };
      return 255 === tf(0) && 216 === tf(1) ? "JPEG" : 82 === tf(0) && 73 === tf(1) && 87 === tf(8) && 69 === tf(9) ? "WebP" : 171 === tf(0) && 75 === tf(1) && 84 === tf(2) && 88 === tf(3) ? "KTX2" : "non-PNG"
    }

    function Kf(ff) {
      return ff.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((tf, If) => ff[If] === tf)) && 73 === ff[12] && 72 === ff[13] && 68 === ff[14] && 82 === ff[15]
    }

    function lf(ff) {
      return /^[aeiou]/i.test(ff) ? `an ${ff}` : `a ${ff}`
    }

    function Bf(ff) {
      const tf = ff.byteStride;
      return void 0 === tf || Number.isInteger(tf) && tf >= 4 && tf <= 252 && tf % 4 === 0
    }

    function Qf(ff, tf, If) {
      var bf, ef;
      const Lf = null === (bf = ff.bufferViews) || void 0 === bf ? void 0 : bf[If];
      if (!Lf || !tf || 0 !== Lf.buffer) return null;
      const nf = null !== (ef = Lf.byteOffset) && void 0 !== ef ? ef : 0;
      return !Jf(nf) || !Jf(Lf.byteLength) || nf + Lf.byteLength > tf.byteLength ? null : tf.subarray(nf, nf + Lf.byteLength)
    }

    function Yf(ff, tf) {
      var If, ef, Lf;
      const nf = bf.y[tf.type],
        Ef = bf.e[tf.componentType];
      if (!nf || !Ef || !Number.isInteger(tf.count) || tf.count < 0) return !1;
      if (void 0 === tf.bufferView) return !0;
      const af = null === (If = ff.bufferViews) || void 0 === If ? void 0 : If[tf.bufferView],
        df = null !== (ef = tf.byteOffset) && void 0 !== ef ? ef : 0;
      if (!af || !Jf(df) || df % Ef !== 0) return !1;
      const sf = nf * Ef,
        Df = null !== (Lf = af.byteStride) && void 0 !== Lf ? Lf : sf;
      if (Df < sf) return !1;
      return (0 === tf.count ? 0 : df + Df * (tf.count - 1) + sf) <= af.byteLength
    }

    function Af(ff) {
      return ff > ef.fileBytes ? `is ${(ff/nf).toFixed(1)} MiB (the limit is ${ef.fileBytes/nf} MiB)` : null
    }

    function Sf(ff, tf) {
      try {
        return function(ff, tf) {
          var If, nf, Df, Cf, Jf, Af, Sf, Vf, jf, Rf, Pf, yf, mf, hf, vf, Nf, Gf;
          const Zf = Array.isArray(ff.extensionsUsed) && ff.extensionsUsed.includes("KHR_draco_mesh_compression");
          if (function(ff, tf) {
              var If, bf;
              const {
                items: ef,
                perFile: nf,
                surfaces: Ef,
                few: af,
                bounds: df,
                attributeMembers: sf
              } = Lf;
              if (rf(ff.extensionsRequired, af) || rf(ff.animations, 1 / 0) || rf(ff.skins, 1 / 0)) return !0;
              if (null !== (If = ff.animations) && void 0 !== If && If.length || null !== (bf = ff.skins) && void 0 !== bf && bf.length) return !1;
              if ([
                  [ff.buffers, af],
                  [ff.scenes, af],
                  [ff.bufferViews, ef],
                  [ff.accessors, ef],
                  [ff.nodes, ef],
                  [ff.meshes, ef],
                  [ff.materials, Ef],
                  [ff.textures, Ef],
                  [ff.samplers, Ef],
                  [ff.images, Ef]
                ].some((ff => {
                  let [tf, If] = ff;
                  return rf(tf, If)
                }))) return !0;
              for (const Lf of null !== (Df = ff.accessors) && void 0 !== Df ? Df : []) {
                var Df, zf, uf;
                if (Number.isInteger(Lf.count) && (!Number.isSafeInteger(Lf.count) || Object.is(Lf.count, -0)) || rf(null !== (zf = Lf.min) && void 0 !== zf ? zf : void 0, df) || rf(null !== (uf = Lf.max) && void 0 !== uf ? uf : void 0, df)) return !0
              }
              for (const Lf of null !== (Xf = ff.scenes) && void 0 !== Xf ? Xf : []) {
                var Xf;
                if (rf(Lf.nodes, ef)) return !0
              }
              let of = 0;
              for (const Lf of null !== (Cf = ff.nodes) && void 0 !== Cf ? Cf : []) {
                var Cf, wf, Uf;
                if (rf(Lf.children, nf)) return !0;
                of += null !== (wf = null === (Uf = Lf.children) || void 0 === Uf ? void 0 : Uf.length) && void 0 !== wf ? wf : 0
              }
              if (of > nf) return !0;
              let Jf = 0;
              for (const Lf of null !== (Of = ff.meshes) && void 0 !== Of ? Of : []) {
                var Of;
                if (!Array.isArray(Lf.primitives)) return !0;
                if (Jf += Lf.primitives.length, Jf > nf) return !0;
                for (const ff of Lf.primitives) {
                  var kf;
                  const If = tf ? null === (kf = ff.extensions) || void 0 === kf ? void 0 : kf.KHR_draco_mesh_compression : void 0;
                  if (Tf(ff.attributes, sf) || Tf(null === If || void 0 === If ? void 0 : If.attributes, sf)) return !0
                }
              }
              return !1
            }(ff, Zf)) return Ef;
          const xf = null === (If = ff.asset) || void 0 === If ? void 0 : If.version;
          if ("string" !== typeof xf || !/^2\.\d+/.test(xf)) return `uses glTF version ${null!==xf&&void 0!==xf?xf:"(none)"}`;
          const Mf = null === (nf = ff.asset) || void 0 === nf ? void 0 : nf.minVersion;
          if (void 0 !== Mf && "2.0" !== Mf) return `uses glTF version ${Mf}`;
          for (const bf of null !== (Wf = ff.extensionsRequired) && void 0 !== Wf ? Wf : []) {
            var Wf;
            if (!df.has(bf)) return `requires the glTF extension ${bf}`
          }
          if (null !== (Df = ff.animations) && void 0 !== Df && Df.length) return "has animations";
          if (null !== (Cf = ff.skins) && void 0 !== Cf && Cf.length) return "uses skins";
          const qf = null !== (Jf = ff.buffers) && void 0 !== Jf ? Jf : [];
          for (const [bf, ef] of qf.entries()) {
            if (void 0 !== ef.uri) return af;
            if (bf > 0 || !tf) return Ef
          }
          for (const [bf, ef] of(null !== (gf = ff.bufferViews) && void 0 !== gf ? gf : []).entries()) {
            var gf;
            if (!Qf(ff, tf, bf) || !Bf(ef)) return Ef
          }
          const pf = null !== (Af = ff.accessors) && void 0 !== Af ? Af : [];
          for (const bf of pf) {
            if (void 0 !== bf.sparse) return "uses sparse accessors";
            const tf = Number.isInteger(bf.count) ? wf(bf.count, ef.accessorElements, "elements in an accessor") : null;
            if (tf) return tf;
            if (!Yf(ff, bf)) return Ef
          }
          const Ff = null !== (Sf = ff.scenes) && void 0 !== Sf ? Sf : [];
          if (1 !== Ff.length) return `has ${Ff.length} scenes`;
          const Hf = (0, bf.H)(ff);
          if (void 0 !== Hf && 0 !== Hf) return Ef;
          const ft = null !== (Vf = ff.nodes) && void 0 !== Vf ? Vf : [],
            tt = null !== (jf = ff.meshes) && void 0 !== jf ? jf : [],
            It = null !== (Rf = ff.materials) && void 0 !== Rf ? Rf : [],
            bt = null !== (Pf = ff.textures) && void 0 !== Pf ? Pf : [],
            et = null !== (yf = ff.images) && void 0 !== yf ? yf : [],
            Lt = null !== (mf = null !== (hf = null !== (vf = wf(ft.length, ef.nodes, "nodes")) && void 0 !== vf ? vf : wf(tt.length, ef.meshes, "meshes")) && void 0 !== hf ? hf : wf(It.length, ef.materials, "materials")) && void 0 !== mf ? mf : wf(et.length, ef.images, "images");
          if (Lt) return Lt;
          const nt = new Set;
          for (const bf of ft)
            for (const ff of null !== (Et = bf.children) && void 0 !== Et ? Et : []) {
              var Et;
              if (!Uf(ff, ft.length) || nt.has(ff)) return Ef;
              nt.add(ff)
            }
          const dt = new Set,
            ct = ff => {
              var tf;
              return !dt.has(ff) && (dt.add(ff), (null !== (tf = ft[ff].children) && void 0 !== tf ? tf : []).every(ct))
            };
          for (const bf of null !== (st = Ff[0].nodes) && void 0 !== st ? st : []) {
            var st;
            if (!Uf(bf, ft.length) || nt.has(bf) || !ct(bf)) return Ef
          }
          for (const bf of ft) {
            if (void 0 !== bf.matrix) return "uses node matrices";
            if (void 0 !== bf.skin) return "uses skins";
            if (void 0 !== bf.weights) return "uses morph targets";
            if (void 0 !== bf.mesh && !Uf(bf.mesh, tt.length)) return Ef;
            const ff = [
              [bf.translation, 3],
              [bf.rotation, 4],
              [bf.scale, 3]
            ];
            for (const [tf, If] of ff)
              if (void 0 !== tf && (!Array.isArray(tf) || tf.length !== If || !tf.every((ff => Number.isFinite(ff))))) return Ef
          }
          let Dt = -1,
            zt = 0,
            ut = 0,
            Xt = null;
          for (const ef of tt) {
            if (void 0 !== ef.weights) return "uses morph targets";
            if (0 === ef.primitives.length) return Ef;
            for (const If of ef.primitives) {
              var ot, Ct;
              const ef = null !== (ot = If.mode) && void 0 !== ot ? ot : 4;
              var wt;
              if (4 !== ef && 0 !== ef) return `uses ${null!==(wt=Xf[ef])&&void 0!==wt?wt:`mode ${ef}`} primitives`;
              if (void 0 !== If.targets) return "uses morph targets";
              if (void 0 !== If.material && !Uf(If.material, It.length)) return Ef;
              const Lf = Zf ? null === (Ct = If.extensions) || void 0 === Ct ? void 0 : Ct.KHR_draco_mesh_compression : void 0;
              if (Lf) {
                if (4 !== ef) return "uses Draco-compressed points";
                if (!Qf(ff, tf, Lf.bufferView) || "object" !== typeof Lf.attributes) return Ef
              }
              const nf = If.attributes;
              if ("object" !== typeof nf || null === nf) return Ef;
              if (void 0 === nf.POSITION) return "has a primitive with no positions";
              if (!Uf(nf.POSITION, pf.length)) return Ef;
              const af = pf[nf.POSITION].count;
              for (const [ff, tf] of Object.entries(nf)) {
                if (!Uf(tf, pf.length)) return Ef;
                if (/^(JOINTS|WEIGHTS)_\d+$/.test(ff)) return "uses skins";
                const If = pf[tf],
                  bf = sf[ff];
                if (bf && (If.componentType !== of || If.normalized || If.type !== bf)) return `stores ${ff} as ${Of(If)}`;
                const ef = zf[ff];
                if (ef && (If.type !== ef.type || !ef.componentTypes.includes(If.componentType) || If.componentType === of === !!If.normalized)) return `stores ${ff} as ${Of(If)}`;
                if (uf.has(ff) && If.count !== af) return "has vertex attributes of different lengths"
              }
              if (Lf) {
                if (void 0 === If.indices) return Ef;
                for (const tf in Lf.attributes)
                  if (uf.has(tf) && void 0 === nf[tf]) return Ef;
                if (void 0 === Lf.attributes.POSITION) return Ef;
                const ff = Uf(If.indices, pf.length) ? pf[If.indices].count : -1;
                if (0 === ff) return Ef;
                if (-1 === Dt) Dt = Lf.bufferView, zt = af, ut = ff;
                else {
                  Xt ??= new Map([
                    [Dt, [zt, ut]]
                  ]);
                  const tf = Xt.get(Lf.bufferView);
                  if (tf && (tf[0] !== af || tf[1] !== ff)) return Ef;
                  Xt.set(Lf.bufferView, null !== tf && void 0 !== tf ? tf : [af, ff])
                }
              }
              let df = af;
              if (void 0 !== If.indices) {
                if (!Uf(If.indices, pf.length)) return Ef;
                const ff = pf[If.indices];
                if ("SCALAR" !== ff.type) return Ef;
                if (5121 === ff.componentType) return "uses 8-bit indices";
                var Ut;
                if (5123 !== ff.componentType && 5125 !== ff.componentType) return `stores indices as ${null!==(Ut=bf.i[ff.componentType])&&void 0!==Ut?Ut:ff.componentType}`;
                if (!Lf && void 0 === ff.bufferView) return Ef;
                df = ff.count
              }
              if (4 === ef && df % 3 !== 0) return Ef
            }
          }
          let Jt = 0,
            rt = 0,
            Tt = 0;
          for (let bf = 0; bf < ft.length; bf++) {
            const ff = ft[bf].mesh;
            if (void 0 !== ff && dt.has(bf))
              for (const tf of tt[ff].primitives) Tt++, Jt += pf[tf.attributes.POSITION].count, void 0 !== tf.indices && (rt += pf[tf.indices].count)
          }
          const Ot = null !== (Nf = null !== (Gf = wf(Jt, ef.vertices, "vertices")) && void 0 !== Gf ? Gf : wf(rt, ef.indices, "indices")) && void 0 !== Nf ? Nf : wf(Tt, ef.primitives, "primitives");
          if (Ot) return Ot;
          for (const bf of It) {
            var kt, Kt;
            if (void 0 !== bf.emissiveTexture) return "uses an emissive texture";
            const tf = null !== (kt = bf.alphaMode) && void 0 !== kt ? kt : "OPAQUE";
            if ("OPAQUE" !== tf && "MASK" !== tf && "BLEND" !== tf) return Ef;
            const If = null === (Kt = bf.pbrMetallicRoughness) || void 0 === Kt ? void 0 : Kt.baseColorTexture;
            if (If) {
              var lt, Bt, Qt, Yt, At;
              const tf = null !== (lt = ff.extensionsUsed) && void 0 !== lt && lt.includes("KHR_texture_transform") ? null === (Bt = If.extensions) || void 0 === Bt ? void 0 : Bt.KHR_texture_transform : void 0;
              if (0 !== (null !== (Qt = If.texCoord) && void 0 !== Qt ? Qt : 0) || 0 !== (null !== (Yt = null === tf || void 0 === tf ? void 0 : tf.texCoord) && void 0 !== Yt ? Yt : 0)) return "uses a second UV set";
              const bf = bt[If.index];
              if (!bf || !Uf(bf.source, et.length) || void 0 !== bf.sampler && !Uf(bf.sampler, null === (At = ff.samplers) || void 0 === At ? void 0 : At.length)) return Ef
            }
          }
          for (const bf of et) {
            if (void 0 !== bf.uri) return af;
            if (void 0 === bf.bufferView) return Ef;
            const If = Qf(ff, tf, bf.bufferView);
            if (!If) return Ef;
            if ("image/png" !== bf.mimeType) {
              var St, Vt, jt;
              return `has ${lf(null!==(St=null!==(Vt={"image/jpeg":"JPEG","image/webp":"WebP","image/ktx2":"KTX2"}[null!==(jt=bf.mimeType)&&void 0!==jt?jt:""])&&void 0!==Vt?Vt:bf.mimeType)&&void 0!==St?St:"untyped")} image`
            }
            if (!Kf(If)) return `has ${lf(kf(If))} image`;
            const Lf = new DataView(If.buffer, If.byteOffset, If.byteLength),
              nf = Lf.getUint32(16),
              df = Lf.getUint32(20);
            if (nf > ef.imageSide || df > ef.imageSide) return `has a ${nf} \xd7 ${df} image (the limit is ${ef.imageSide})`
          }
          return null
        }(ff, tf)
      } catch {
        return Ef
      }
    }

    function Vf(ff) {
      const tf = Af(ff.byteLength);
      if (tf) return tf;
      try {
        const {
          json: tf,
          bin: If
        } = (0, bf.L)(ff);
        return Sf(tf, If)
      } catch (If) {
        if (If instanceof bf.x) return If.reason;
        throw If
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);