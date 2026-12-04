export const id = 258;
export const ids = [258];
export const modules = {
  36638: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Is,
      f: () => ns,
      h: () => Ks
    });
    var Ps = qs(36642);
    const as = {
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
      Ys = {
        items: 1024,
        perFile: 1024,
        surfaces: 256,
        few: 64,
        bounds: 16,
        attributeMembers: 32
      },
      bs = 1048576,
      gs = "is not a binary glTF 2.0 file",
      vs = "loads data from outside the file",
      Fs = new Set(["KHR_draco_mesh_compression", "KHR_materials_unlit", "KHR_texture_transform", "KHR_materials_specular", "KHR_materials_ior", "KHR_materials_anisotropy"]),
      zs = {
        POSITION: "VEC3",
        NORMAL: "VEC3",
        TEXCOORD_0: "VEC2",
        COLOR_0: "VEC4"
      },
      Xs = {
        type: "VEC2",
        componentTypes: [5126, 5121, 5123]
      },
      ds = {
        TANGENT: {
          type: "VEC4",
          componentTypes: [5126]
        },
        TEXCOORD_1: Xs,
        TEXCOORD_2: Xs,
        TEXCOORD_3: Xs,
        TEXCOORD_4: Xs,
        TEXCOORD_5: Xs
      },
      os = new Set(Ps.i.map((ss => {
        let [Ms] = ss;
        return Ms
      }))),
      Bs = {
        1: "line",
        2: "line loop",
        3: "line strip",
        5: "triangle strip",
        6: "triangle fan"
      },
      Os = 5126;

    function is(ss) {
      return ss.toLocaleString("en-US")
    }

    function Ds(ss, Ms, qs) {
      return ss > Ms ? `has ${is(ss)} ${qs} (the limit is ${is(Ms)})` : null
    }

    function ts(ss, Ms) {
      return Number.isInteger(ss) && ss >= 0 && ss < (null !== Ms && void 0 !== Ms ? Ms : 0)
    }

    function Gs(ss) {
      return Number.isInteger(ss) && ss >= 0
    }

    function Zs(ss, Ms) {
      return void 0 !== ss && (!Array.isArray(ss) || ss.length > Ms)
    }

    function Us(ss, Ms) {
      return "object" === typeof ss && null !== ss && Object.keys(ss).length > Ms
    }

    function Qs(ss) {
      var Ms;
      return `${ss.normalized?"normalized ":""}${null!==(Ms=Ps.f[ss.componentType])&&void 0!==Ms?Ms:ss.componentType} ${ss.type}`
    }

    function Ws(ss) {
      const Ms = Ms => {
        var qs;
        return null !== (qs = ss[Ms]) && void 0 !== qs ? qs : -1
      };
      return 255 === Ms(0) && 216 === Ms(1) ? "JPEG" : 82 === Ms(0) && 73 === Ms(1) && 87 === Ms(8) && 69 === Ms(9) ? "WebP" : 171 === Ms(0) && 75 === Ms(1) && 84 === Ms(2) && 88 === Ms(3) ? "KTX2" : "non-PNG"
    }

    function Es(ss) {
      return ss.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((Ms, qs) => ss[qs] === Ms)) && 73 === ss[12] && 72 === ss[13] && 68 === ss[14] && 82 === ss[15]
    }

    function cs(ss) {
      return /^[aeiou]/i.test(ss) ? `an ${ss}` : `a ${ss}`
    }

    function Ss(ss) {
      const Ms = ss.byteStride;
      return void 0 === Ms || Number.isInteger(Ms) && Ms >= 4 && Ms <= 252 && Ms % 4 === 0
    }

    function ps(ss, Ms, qs) {
      var Ps, as;
      const Ys = null === (Ps = ss.bufferViews) || void 0 === Ps ? void 0 : Ps[qs];
      if (!Ys || !Ms || 0 !== Ys.buffer) return null;
      const bs = null !== (as = Ys.byteOffset) && void 0 !== as ? as : 0;
      return !Gs(bs) || !Gs(Ys.byteLength) || bs + Ys.byteLength > Ms.byteLength ? null : Ms.subarray(bs, bs + Ys.byteLength)
    }

    function Hs(ss, Ms) {
      var qs, as, Ys;
      const bs = Ps.t[Ms.type],
        gs = Ps.e[Ms.componentType];
      if (!bs || !gs || !Number.isInteger(Ms.count) || Ms.count < 0) return !1;
      if (void 0 === Ms.bufferView) return !0;
      const vs = null === (qs = ss.bufferViews) || void 0 === qs ? void 0 : qs[Ms.bufferView],
        Fs = null !== (as = Ms.byteOffset) && void 0 !== as ? as : 0;
      if (!vs || !Gs(Fs) || Fs % gs !== 0) return !1;
      const zs = bs * gs,
        Xs = null !== (Ys = vs.byteStride) && void 0 !== Ys ? Ys : zs;
      if (Xs < zs) return !1;
      return (0 === Ms.count ? 0 : Fs + Xs * (Ms.count - 1) + zs) <= vs.byteLength
    }

    function Ks(ss) {
      return ss > as.fileBytes ? `is ${(ss/bs).toFixed(1)} MiB (the limit is ${as.fileBytes/bs} MiB)` : null
    }

    function ns(ss, Ms) {
      try {
        return function(ss, Ms) {
          var qs, bs, Xs, is, Gs, Ks, ns, Is, ks, xs, Ls, Ts, ls, As, fs, Rs, ys;
          const Cs = Array.isArray(ss.extensionsUsed) && ss.extensionsUsed.includes("KHR_draco_mesh_compression");
          if (function(ss, Ms) {
              var qs, Ps;
              const {
                items: as,
                perFile: bs,
                surfaces: gs,
                few: vs,
                bounds: Fs,
                attributeMembers: zs
              } = Ys;
              if (Zs(ss.extensionsRequired, vs) || Zs(ss.animations, 1 / 0) || Zs(ss.skins, 1 / 0)) return !0;
              if (null !== (qs = ss.animations) && void 0 !== qs && qs.length || null !== (Ps = ss.skins) && void 0 !== Ps && Ps.length) return !1;
              if ([
                  [ss.buffers, vs],
                  [ss.scenes, vs],
                  [ss.bufferViews, as],
                  [ss.accessors, as],
                  [ss.nodes, as],
                  [ss.meshes, as],
                  [ss.materials, gs],
                  [ss.textures, gs],
                  [ss.samplers, gs],
                  [ss.images, gs]
                ].some((ss => {
                  let [Ms, qs] = ss;
                  return Zs(Ms, qs)
                }))) return !0;
              for (const Ys of null !== (Xs = ss.accessors) && void 0 !== Xs ? Xs : []) {
                var Xs, ds, os;
                if (Number.isInteger(Ys.count) && (!Number.isSafeInteger(Ys.count) || Object.is(Ys.count, -0)) || Zs(null !== (ds = Ys.min) && void 0 !== ds ? ds : void 0, Fs) || Zs(null !== (os = Ys.max) && void 0 !== os ? os : void 0, Fs)) return !0
              }
              for (const Ys of null !== (Bs = ss.scenes) && void 0 !== Bs ? Bs : []) {
                var Bs;
                if (Zs(Ys.nodes, as)) return !0
              }
              let Os = 0;
              for (const Ys of null !== (is = ss.nodes) && void 0 !== is ? is : []) {
                var is, Ds, ts;
                if (Zs(Ys.children, bs)) return !0;
                Os += null !== (Ds = null === (ts = Ys.children) || void 0 === ts ? void 0 : ts.length) && void 0 !== Ds ? Ds : 0
              }
              if (Os > bs) return !0;
              let Gs = 0;
              for (const Ys of null !== (Qs = ss.meshes) && void 0 !== Qs ? Qs : []) {
                var Qs;
                if (!Array.isArray(Ys.primitives)) return !0;
                if (Gs += Ys.primitives.length, Gs > bs) return !0;
                for (const ss of Ys.primitives) {
                  var Ws;
                  const qs = Ms ? null === (Ws = ss.extensions) || void 0 === Ws ? void 0 : Ws.KHR_draco_mesh_compression : void 0;
                  if (Us(ss.attributes, zs) || Us(null === qs || void 0 === qs ? void 0 : qs.attributes, zs)) return !0
                }
              }
              return !1
            }(ss, Cs)) return gs;
          const es = null === (qs = ss.asset) || void 0 === qs ? void 0 : qs.version;
          if ("string" !== typeof es || !/^2\.\d+/.test(es)) return `uses glTF version ${null!==es&&void 0!==es?es:"(none)"}`;
          const hs = null === (bs = ss.asset) || void 0 === bs ? void 0 : bs.minVersion;
          if (void 0 !== hs && "2.0" !== hs) return `uses glTF version ${hs}`;
          for (const Ps of null !== (Ns = ss.extensionsRequired) && void 0 !== Ns ? Ns : []) {
            var Ns;
            if (!Fs.has(Ps)) return `requires the glTF extension ${Ps}`
          }
          if (null !== (Xs = ss.animations) && void 0 !== Xs && Xs.length) return "has animations";
          if (null !== (is = ss.skins) && void 0 !== is && is.length) return "uses skins";
          const us = null !== (Gs = ss.buffers) && void 0 !== Gs ? Gs : [];
          for (const [Ps, as] of us.entries()) {
            if (void 0 !== as.uri) return vs;
            if (Ps > 0 || !Ms) return gs
          }
          for (const [Ps, as] of(null !== (Vs = ss.bufferViews) && void 0 !== Vs ? Vs : []).entries()) {
            var Vs;
            if (!ps(ss, Ms, Ps) || !Ss(as)) return gs
          }
          const ws = null !== (Ks = ss.accessors) && void 0 !== Ks ? Ks : [];
          for (const Ps of ws) {
            if (void 0 !== Ps.sparse) return "uses sparse accessors";
            const Ms = Number.isInteger(Ps.count) ? Ds(Ps.count, as.accessorElements, "elements in an accessor") : null;
            if (Ms) return Ms;
            if (!Hs(ss, Ps)) return gs
          }
          const rs = null !== (ns = ss.scenes) && void 0 !== ns ? ns : [];
          if (1 !== rs.length) return `has ${rs.length} scenes`;
          const ms = (0, Ps.A)(ss);
          if (void 0 !== ms && 0 !== ms) return gs;
          const sM = null !== (Is = ss.nodes) && void 0 !== Is ? Is : [],
            MM = null !== (ks = ss.meshes) && void 0 !== ks ? ks : [],
            qM = null !== (xs = ss.materials) && void 0 !== xs ? xs : [],
            PM = null !== (Ls = ss.textures) && void 0 !== Ls ? Ls : [],
            aM = null !== (Ts = ss.images) && void 0 !== Ts ? Ts : [],
            YM = null !== (ls = null !== (As = null !== (fs = Ds(sM.length, as.nodes, "nodes")) && void 0 !== fs ? fs : Ds(MM.length, as.meshes, "meshes")) && void 0 !== As ? As : Ds(qM.length, as.materials, "materials")) && void 0 !== ls ? ls : Ds(aM.length, as.images, "images");
          if (YM) return YM;
          const bM = new Set;
          for (const Ps of sM)
            for (const ss of null !== (gM = Ps.children) && void 0 !== gM ? gM : []) {
              var gM;
              if (!ts(ss, sM.length) || bM.has(ss)) return gs;
              bM.add(ss)
            }
          const vM = new Set,
            FM = ss => {
              var Ms;
              return !vM.has(ss) && (vM.add(ss), (null !== (Ms = sM[ss].children) && void 0 !== Ms ? Ms : []).every(FM))
            };
          for (const Ps of null !== (zM = rs[0].nodes) && void 0 !== zM ? zM : []) {
            var zM;
            if (!ts(Ps, sM.length) || bM.has(Ps) || !FM(Ps)) return gs
          }
          for (const Ps of sM) {
            if (void 0 !== Ps.matrix) return "uses node matrices";
            if (void 0 !== Ps.skin) return "uses skins";
            if (void 0 !== Ps.weights) return "uses morph targets";
            if (void 0 !== Ps.mesh && !ts(Ps.mesh, MM.length)) return gs;
            const ss = [
              [Ps.translation, 3],
              [Ps.rotation, 4],
              [Ps.scale, 3]
            ];
            for (const [Ms, qs] of ss)
              if (void 0 !== Ms && (!Array.isArray(Ms) || Ms.length !== qs || !Ms.every((ss => Number.isFinite(ss))))) return gs
          }
          let XM = -1,
            dM = 0,
            oM = 0,
            BM = null;
          for (const as of MM) {
            if (void 0 !== as.weights) return "uses morph targets";
            if (0 === as.primitives.length) return gs;
            for (const qs of as.primitives) {
              var OM, JM;
              const as = null !== (OM = qs.mode) && void 0 !== OM ? OM : 4;
              var iM;
              if (4 !== as && 0 !== as) return `uses ${null!==(iM=Bs[as])&&void 0!==iM?iM:`mode ${as}`} primitives`;
              if (void 0 !== qs.targets) return "uses morph targets";
              if (void 0 !== qs.material && !ts(qs.material, qM.length)) return gs;
              const Ys = Cs ? null === (JM = qs.extensions) || void 0 === JM ? void 0 : JM.KHR_draco_mesh_compression : void 0;
              if (Ys) {
                if (4 !== as) return "uses Draco-compressed points";
                if (!ps(ss, Ms, Ys.bufferView) || "object" !== typeof Ys.attributes) return gs
              }
              const bs = qs.attributes;
              if ("object" !== typeof bs || null === bs) return gs;
              if (void 0 === bs.POSITION) return "has a primitive with no positions";
              if (!ts(bs.POSITION, ws.length)) return gs;
              const vs = ws[bs.POSITION].count;
              for (const [ss, Ms] of Object.entries(bs)) {
                if (!ts(Ms, ws.length)) return gs;
                if (/^(JOINTS|WEIGHTS)_\d+$/.test(ss)) return "uses skins";
                const qs = ws[Ms],
                  Ps = zs[ss];
                if (Ps && (qs.componentType !== Os || qs.normalized || qs.type !== Ps)) return `stores ${ss} as ${Qs(qs)}`;
                const as = ds[ss];
                if (as && (qs.type !== as.type || !as.componentTypes.includes(qs.componentType) || qs.componentType === Os === !!qs.normalized)) return `stores ${ss} as ${Qs(qs)}`;
                if (os.has(ss) && qs.count !== vs) return "has vertex attributes of different lengths"
              }
              if (Ys) {
                if (void 0 === qs.indices) return gs;
                for (const Ms in Ys.attributes)
                  if (os.has(Ms) && void 0 === bs[Ms]) return gs;
                if (void 0 === Ys.attributes.POSITION) return gs;
                const ss = ts(qs.indices, ws.length) ? ws[qs.indices].count : -1;
                if (0 === ss) return gs;
                if (-1 === XM) XM = Ys.bufferView, dM = vs, oM = ss;
                else {
                  BM ??= new Map([
                    [XM, [dM, oM]]
                  ]);
                  const Ms = BM.get(Ys.bufferView);
                  if (Ms && (Ms[0] !== vs || Ms[1] !== ss)) return gs;
                  BM.set(Ys.bufferView, null !== Ms && void 0 !== Ms ? Ms : [vs, ss])
                }
              }
              let Fs = vs;
              if (void 0 !== qs.indices) {
                if (!ts(qs.indices, ws.length)) return gs;
                const ss = ws[qs.indices];
                if ("SCALAR" !== ss.type) return gs;
                if (5121 === ss.componentType) return "uses 8-bit indices";
                var DM;
                if (5123 !== ss.componentType && 5125 !== ss.componentType) return `stores indices as ${null!==(DM=Ps.f[ss.componentType])&&void 0!==DM?DM:ss.componentType}`;
                if (!Ys && void 0 === ss.bufferView) return gs;
                Fs = ss.count
              }
              if (4 === as && Fs % 3 !== 0) return gs
            }
          }
          let tM = 0,
            GM = 0,
            ZM = 0;
          for (let Ps = 0; Ps < sM.length; Ps++) {
            const ss = sM[Ps].mesh;
            if (void 0 !== ss && vM.has(Ps))
              for (const Ms of MM[ss].primitives) ZM++, tM += ws[Ms.attributes.POSITION].count, void 0 !== Ms.indices && (GM += ws[Ms.indices].count)
          }
          const UM = null !== (Rs = null !== (ys = Ds(tM, as.vertices, "vertices")) && void 0 !== ys ? ys : Ds(GM, as.indices, "indices")) && void 0 !== Rs ? Rs : Ds(ZM, as.primitives, "primitives");
          if (UM) return UM;
          for (const Ps of qM) {
            var QM, WM;
            if (void 0 !== Ps.emissiveTexture) return "uses an emissive texture";
            const Ms = null !== (QM = Ps.alphaMode) && void 0 !== QM ? QM : "OPAQUE";
            if ("OPAQUE" !== Ms && "MASK" !== Ms && "BLEND" !== Ms) return gs;
            const qs = null === (WM = Ps.pbrMetallicRoughness) || void 0 === WM ? void 0 : WM.baseColorTexture;
            if (qs) {
              var EM, cM, SM, pM, HM;
              const Ms = null !== (EM = ss.extensionsUsed) && void 0 !== EM && EM.includes("KHR_texture_transform") ? null === (cM = qs.extensions) || void 0 === cM ? void 0 : cM.KHR_texture_transform : void 0;
              if (0 !== (null !== (SM = qs.texCoord) && void 0 !== SM ? SM : 0) || 0 !== (null !== (pM = null === Ms || void 0 === Ms ? void 0 : Ms.texCoord) && void 0 !== pM ? pM : 0)) return "uses a second UV set";
              const Ps = PM[qs.index];
              if (!Ps || !ts(Ps.source, aM.length) || void 0 !== Ps.sampler && !ts(Ps.sampler, null === (HM = ss.samplers) || void 0 === HM ? void 0 : HM.length)) return gs
            }
          }
          for (const Ps of aM) {
            if (void 0 !== Ps.uri) return vs;
            if (void 0 === Ps.bufferView) return gs;
            const qs = ps(ss, Ms, Ps.bufferView);
            if (!qs) return gs;
            if ("image/png" !== Ps.mimeType) {
              var KM, nM, IM;
              return `has ${cs(null!==(KM=null!==(nM={"image/jpeg":"JPEG","image/webp":"WebP","image/ktx2":"KTX2"}[null!==(IM=Ps.mimeType)&&void 0!==IM?IM:""])&&void 0!==nM?nM:Ps.mimeType)&&void 0!==KM?KM:"untyped")} image`
            }
            if (!Es(qs)) return `has ${cs(Ws(qs))} image`;
            const Ys = new DataView(qs.buffer, qs.byteOffset, qs.byteLength),
              bs = Ys.getUint32(16),
              Fs = Ys.getUint32(20);
            if (bs > as.imageSide || Fs > as.imageSide) return `has a ${bs} \xd7 ${Fs} image (the limit is ${as.imageSide})`
          }
          return null
        }(ss, Ms)
      } catch {
        return gs
      }
    }

    function Is(ss) {
      const Ms = Ks(ss.byteLength);
      if (Ms) return Ms;
      try {
        const {
          json: Ms,
          bin: qs
        } = (0, Ps.B)(ss);
        return ns(Ms, qs)
      } catch (qs) {
        if (qs instanceof Ps.p) return qs.reason;
        throw qs
      }
    }
  },
  36642: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Bs,
      f: () => os,
      i: () => is,
      m: () => bs,
      p: () => Ys,
      t: () => Os,
      w: () => Xs,
      y: () => ds,
      A: () => gs,
      B: () => zs
    });
    const Ps = 1179937895,
      as = 1313821514;
    class Ys extends Error {
      constructor(ss) {
        super(`GLB refused: it ${ss}`), this.reason = ss, this.name = "GlbRefused"
      }
    }
    class bs extends Error {
      constructor(ss) {
        super(ss), this.name = "GlbError"
      }
    }

    function gs(ss) {
      return Reflect.get(ss, "scene")
    }
    const vs = 5130562,
      Fs = "is not a binary glTF 2.0 file";

    function zs(ss) {
      var Ms;
      const qs = ss instanceof Uint8Array ? ss : new Uint8Array(ss),
        bs = function(ss) {
          const Ms = new DataView(ss.buffer, ss.byteOffset, ss.byteLength);
          if (ss.byteLength < 20 || Ms.getUint32(0, !0) !== Ps || 2 !== Ms.getUint32(4, !0)) return null;
          const qs = Math.min(Ms.getUint32(8, !0), ss.byteLength),
            Ys = Ms.getUint32(12, !0);
          if (Ms.getUint32(16, !0) !== as || 20 + Ys > qs) return null;
          let bs;
          try {
            bs = JSON.parse((new TextDecoder).decode(ss.subarray(20, 20 + Ys)))
          } catch {
            return null
          }
          return "object" === typeof bs && null !== bs ? {
            json: bs,
            jsonEnd: 20 + Ys,
            length: qs
          } : null
        }(qs);
      if (null === bs) throw new Ys(Fs);
      const gs = bs.json,
        {
          jsonEnd: zs,
          length: Xs
        } = bs,
        ds = new DataView(qs.buffer, qs.byteOffset, qs.byteLength);
      let os = -1,
        Bs = 0;
      for (let Ps = zs; Ps < Xs;) {
        if (Ps + 8 > Xs) throw new Ys(Fs);
        const ss = ds.getUint32(Ps, !0),
          Ms = ds.getUint32(Ps + 4, !0);
        if (Ps + 8 + ss > Xs || Ms === as || Ms === vs && -1 !== os) throw new Ys(Fs);
        Ms === vs && (os = Ps + 8, Bs = ss), Ps += 8 + ss
      }
      let Os = null;
      const is = null === (Ms = gs.buffers) || void 0 === Ms ? void 0 : Ms[0];
      if (-1 !== os && is && void 0 === is.uri) {
        if (!(is.byteLength >= 0) || is.byteLength > Bs) throw new Ys(Fs);
        Os = new Uint8Array(qs.buffer, qs.byteOffset + os, is.byteLength)
      }
      return {
        json: gs,
        bin: Os,
        fileBytes: qs.byteLength
      }
    }

    function Xs(ss) {
      const Ms = ss.slice(ss.indexOf(",") + 1),
        qs = Uint8Array.fromBase64;
      if (qs) return qs(Ms).buffer;
      const Ps = atob(Ms),
        as = new Uint8Array(Ps.length);
      for (let Ys = 0; Ys < Ps.length; Ys++) as[Ys] = Ps.charCodeAt(Ys);
      return as.buffer
    }
    async function ds(ss) {
      if (ss.startsWith("data:")) return Xs(ss);
      const Ms = await fetch(ss);
      if (!Ms.ok) throw new bs(`fetching ${ss} failed: ${Ms.status} ${Ms.statusText}`);
      return await Ms.arrayBuffer()
    }
    const os = {
        5120: "i8",
        5121: "u8",
        5122: "i16",
        5123: "u16",
        5125: "u32",
        5126: "f32"
      },
      Bs = {
        5120: 1,
        5121: 1,
        5122: 2,
        5123: 2,
        5125: 4,
        5126: 4
      },
      Os = {
        SCALAR: 1,
        VEC2: 2,
        VEC3: 3,
        VEC4: 4,
        MAT2: 4,
        MAT3: 9,
        MAT4: 16
      },
      is = [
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
for (const ss in modules) Object.freeze(modules[ss]);