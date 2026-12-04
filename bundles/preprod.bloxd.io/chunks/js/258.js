export const id = 258;
export const ids = [258];
export const modules = {
  36905: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ts,
      f: () => Us,
      i: () => vs
    });
    var fs = xs(36908);
    const Bs = {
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
      Gs = {
        items: 1024,
        perFile: 1024,
        surfaces: 256,
        few: 64,
        bounds: 16,
        attributeMembers: 32
      },
      Ys = 1048576,
      Xs = "is not a binary glTF 2.0 file",
      rs = "loads data from outside the file",
      Es = new Set(["KHR_draco_mesh_compression", "KHR_materials_unlit", "KHR_texture_transform", "KHR_materials_specular", "KHR_materials_ior", "KHR_materials_anisotropy"]),
      qs = {
        POSITION: "VEC3",
        NORMAL: "VEC3",
        TEXCOORD_0: "VEC2",
        COLOR_0: "VEC4"
      },
      Ns = {
        type: "VEC2",
        componentTypes: [5126, 5121, 5123]
      },
      Ks = {
        TANGENT: {
          type: "VEC4",
          componentTypes: [5126]
        },
        TEXCOORD_1: Ns,
        TEXCOORD_2: Ns,
        TEXCOORD_3: Ns,
        TEXCOORD_4: Ns,
        TEXCOORD_5: Ns
      },
      ws = new Set(fs.f.map((ss => {
        let [ds] = ss;
        return ds
      }))),
      Ls = {
        1: "line",
        2: "line loop",
        3: "line strip",
        5: "triangle strip",
        6: "triangle fan"
      },
      Vs = 5126;

    function Fs(ss) {
      return ss.toLocaleString("en-US")
    }

    function is(ss, ds, xs) {
      return ss > ds ? `has ${Fs(ss)} ${xs} (the limit is ${Fs(ds)})` : null
    }

    function Os(ss, ds) {
      return Number.isInteger(ss) && ss >= 0 && ss < (null !== ds && void 0 !== ds ? ds : 0)
    }

    function ps(ss) {
      return Number.isInteger(ss) && ss >= 0
    }

    function us(ss, ds) {
      return void 0 !== ss && (!Array.isArray(ss) || ss.length > ds)
    }

    function gs(ss, ds) {
      return "object" === typeof ss && null !== ss && Object.keys(ss).length > ds
    }

    function es(ss) {
      var ds;
      return `${ss.normalized?"normalized ":""}${null!==(ds=fs.d[ss.componentType])&&void 0!==ds?ds:ss.componentType} ${ss.type}`
    }

    function Rs(ss) {
      const ds = ds => {
        var xs;
        return null !== (xs = ss[ds]) && void 0 !== xs ? xs : -1
      };
      return 255 === ds(0) && 216 === ds(1) ? "JPEG" : 82 === ds(0) && 73 === ds(1) && 87 === ds(8) && 69 === ds(9) ? "WebP" : 171 === ds(0) && 75 === ds(1) && 84 === ds(2) && 88 === ds(3) ? "KTX2" : "non-PNG"
    }

    function Ss(ss) {
      return ss.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((ds, xs) => ss[xs] === ds)) && 73 === ss[12] && 72 === ss[13] && 68 === ss[14] && 82 === ss[15]
    }

    function bs(ss) {
      return /^[aeiou]/i.test(ss) ? `an ${ss}` : `a ${ss}`
    }

    function Ws(ss) {
      const ds = ss.byteStride;
      return void 0 === ds || Number.isInteger(ds) && ds >= 4 && ds <= 252 && ds % 4 === 0
    }

    function cs(ss, ds, xs) {
      var fs, Bs;
      const Gs = null === (fs = ss.bufferViews) || void 0 === fs ? void 0 : fs[xs];
      if (!Gs || !ds || 0 !== Gs.buffer) return null;
      const Ys = null !== (Bs = Gs.byteOffset) && void 0 !== Bs ? Bs : 0;
      return !ps(Ys) || !ps(Gs.byteLength) || Ys + Gs.byteLength > ds.byteLength ? null : ds.subarray(Ys, Ys + Gs.byteLength)
    }

    function Hs(ss, ds) {
      var xs, Bs, Gs;
      const Ys = fs.n[ds.type],
        Xs = fs.c[ds.componentType];
      if (!Ys || !Xs || !Number.isInteger(ds.count) || ds.count < 0) return !1;
      if (void 0 === ds.bufferView) return !0;
      const rs = null === (xs = ss.bufferViews) || void 0 === xs ? void 0 : xs[ds.bufferView],
        Es = null !== (Bs = ds.byteOffset) && void 0 !== Bs ? Bs : 0;
      if (!rs || !ps(Es) || Es % Xs !== 0) return !1;
      const qs = Ys * Xs,
        Ns = null !== (Gs = rs.byteStride) && void 0 !== Gs ? Gs : qs;
      if (Ns < qs) return !1;
      return (0 === ds.count ? 0 : Es + Ns * (ds.count - 1) + qs) <= rs.byteLength
    }

    function vs(ss) {
      return ss > Bs.fileBytes ? `is ${(ss/Ys).toFixed(1)} MiB (the limit is ${Bs.fileBytes/Ys} MiB)` : null
    }

    function Us(ss, ds) {
      try {
        return function(ss, ds) {
          var xs, Ys, Ns, Fs, ps, vs, Us, Ts, ys, Zs, Cs, As, zs, as, ls, os, ms;
          const Is = Array.isArray(ss.extensionsUsed) && ss.extensionsUsed.includes("KHR_draco_mesh_compression");
          if (function(ss, ds) {
              var xs, fs;
              const {
                items: Bs,
                perFile: Ys,
                surfaces: Xs,
                few: rs,
                bounds: Es,
                attributeMembers: qs
              } = Gs;
              if (us(ss.extensionsRequired, rs) || us(ss.animations, 1 / 0) || us(ss.skins, 1 / 0)) return !0;
              if (null !== (xs = ss.animations) && void 0 !== xs && xs.length || null !== (fs = ss.skins) && void 0 !== fs && fs.length) return !1;
              if ([
                  [ss.buffers, rs],
                  [ss.scenes, rs],
                  [ss.bufferViews, Bs],
                  [ss.accessors, Bs],
                  [ss.nodes, Bs],
                  [ss.meshes, Bs],
                  [ss.materials, Xs],
                  [ss.textures, Xs],
                  [ss.samplers, Xs],
                  [ss.images, Xs]
                ].some((ss => {
                  let [ds, xs] = ss;
                  return us(ds, xs)
                }))) return !0;
              for (const Gs of null !== (Ns = ss.accessors) && void 0 !== Ns ? Ns : []) {
                var Ns, Ks, ws;
                if (Number.isInteger(Gs.count) && (!Number.isSafeInteger(Gs.count) || Object.is(Gs.count, -0)) || us(null !== (Ks = Gs.min) && void 0 !== Ks ? Ks : void 0, Es) || us(null !== (ws = Gs.max) && void 0 !== ws ? ws : void 0, Es)) return !0
              }
              for (const Gs of null !== (Ls = ss.scenes) && void 0 !== Ls ? Ls : []) {
                var Ls;
                if (us(Gs.nodes, Bs)) return !0
              }
              let Vs = 0;
              for (const Gs of null !== (Fs = ss.nodes) && void 0 !== Fs ? Fs : []) {
                var Fs, is, Os;
                if (us(Gs.children, Ys)) return !0;
                Vs += null !== (is = null === (Os = Gs.children) || void 0 === Os ? void 0 : Os.length) && void 0 !== is ? is : 0
              }
              if (Vs > Ys) return !0;
              let ps = 0;
              for (const Gs of null !== (es = ss.meshes) && void 0 !== es ? es : []) {
                var es;
                if (!Array.isArray(Gs.primitives)) return !0;
                if (ps += Gs.primitives.length, ps > Ys) return !0;
                for (const ss of Gs.primitives) {
                  var Rs;
                  const xs = ds ? null === (Rs = ss.extensions) || void 0 === Rs ? void 0 : Rs.KHR_draco_mesh_compression : void 0;
                  if (gs(ss.attributes, qs) || gs(null === xs || void 0 === xs ? void 0 : xs.attributes, qs)) return !0
                }
              }
              return !1
            }(ss, Is)) return Xs;
          const Qs = null === (xs = ss.asset) || void 0 === xs ? void 0 : xs.version;
          if ("string" !== typeof Qs || !/^2\.\d+/.test(Qs)) return `uses glTF version ${null!==Qs&&void 0!==Qs?Qs:"(none)"}`;
          const ks = null === (Ys = ss.asset) || void 0 === Ys ? void 0 : Ys.minVersion;
          if (void 0 !== ks && "2.0" !== ks) return `uses glTF version ${ks}`;
          for (const fs of null !== (Ps = ss.extensionsRequired) && void 0 !== Ps ? Ps : []) {
            var Ps;
            if (!Es.has(fs)) return `requires the glTF extension ${fs}`
          }
          if (null !== (Ns = ss.animations) && void 0 !== Ns && Ns.length) return "has animations";
          if (null !== (Fs = ss.skins) && void 0 !== Fs && Fs.length) return "uses skins";
          const ns = null !== (ps = ss.buffers) && void 0 !== ps ? ps : [];
          for (const [fs, Bs] of ns.entries()) {
            if (void 0 !== Bs.uri) return rs;
            if (fs > 0 || !ds) return Xs
          }
          for (const [fs, Bs] of(null !== (Ms = ss.bufferViews) && void 0 !== Ms ? Ms : []).entries()) {
            var Ms;
            if (!cs(ss, ds, fs) || !Ws(Bs)) return Xs
          }
          const ts = null !== (vs = ss.accessors) && void 0 !== vs ? vs : [];
          for (const fs of ts) {
            if (void 0 !== fs.sparse) return "uses sparse accessors";
            const ds = Number.isInteger(fs.count) ? is(fs.count, Bs.accessorElements, "elements in an accessor") : null;
            if (ds) return ds;
            if (!Hs(ss, fs)) return Xs
          }
          const hs = null !== (Us = ss.scenes) && void 0 !== Us ? Us : [];
          if (1 !== hs.length) return `has ${hs.length} scenes`;
          const Ds = (0, fs.y)(ss);
          if (void 0 !== Ds && 0 !== Ds) return Xs;
          const sj = null !== (Ts = ss.nodes) && void 0 !== Ts ? Ts : [],
            jj = null !== (ys = ss.meshes) && void 0 !== ys ? ys : [],
            dj = null !== (Zs = ss.materials) && void 0 !== Zs ? Zs : [],
            xj = null !== (Cs = ss.textures) && void 0 !== Cs ? Cs : [],
            fj = null !== (As = ss.images) && void 0 !== As ? As : [],
            Jj = null !== (zs = null !== (as = null !== (ls = is(sj.length, Bs.nodes, "nodes")) && void 0 !== ls ? ls : is(jj.length, Bs.meshes, "meshes")) && void 0 !== as ? as : is(dj.length, Bs.materials, "materials")) && void 0 !== zs ? zs : is(fj.length, Bs.images, "images");
          if (Jj) return Jj;
          const Bj = new Set;
          for (const fs of sj)
            for (const ss of null !== (Gj = fs.children) && void 0 !== Gj ? Gj : []) {
              var Gj;
              if (!Os(ss, sj.length) || Bj.has(ss)) return Xs;
              Bj.add(ss)
            }
          const Yj = new Set,
            Xj = ss => {
              var ds;
              return !Yj.has(ss) && (Yj.add(ss), (null !== (ds = sj[ss].children) && void 0 !== ds ? ds : []).every(Xj))
            };
          for (const fs of null !== (rj = hs[0].nodes) && void 0 !== rj ? rj : []) {
            var rj;
            if (!Os(fs, sj.length) || Bj.has(fs) || !Xj(fs)) return Xs
          }
          for (const fs of sj) {
            if (void 0 !== fs.matrix) return "uses node matrices";
            if (void 0 !== fs.skin) return "uses skins";
            if (void 0 !== fs.weights) return "uses morph targets";
            if (void 0 !== fs.mesh && !Os(fs.mesh, jj.length)) return Xs;
            const ss = [
              [fs.translation, 3],
              [fs.rotation, 4],
              [fs.scale, 3]
            ];
            for (const [ds, xs] of ss)
              if (void 0 !== ds && (!Array.isArray(ds) || ds.length !== xs || !ds.every((ss => Number.isFinite(ss))))) return Xs
          }
          let Ej = -1,
            qj = 0,
            Nj = 0,
            Kj = null;
          for (const Bs of jj) {
            if (void 0 !== Bs.weights) return "uses morph targets";
            if (0 === Bs.primitives.length) return Xs;
            for (const xs of Bs.primitives) {
              var wj, Lj;
              const Bs = null !== (wj = xs.mode) && void 0 !== wj ? wj : 4;
              var Vj;
              if (4 !== Bs && 0 !== Bs) return `uses ${null!==(Vj=Ls[Bs])&&void 0!==Vj?Vj:`mode ${Bs}`} primitives`;
              if (void 0 !== xs.targets) return "uses morph targets";
              if (void 0 !== xs.material && !Os(xs.material, dj.length)) return Xs;
              const Gs = Is ? null === (Lj = xs.extensions) || void 0 === Lj ? void 0 : Lj.KHR_draco_mesh_compression : void 0;
              if (Gs) {
                if (4 !== Bs) return "uses Draco-compressed points";
                if (!cs(ss, ds, Gs.bufferView) || "object" !== typeof Gs.attributes) return Xs
              }
              const Ys = xs.attributes;
              if ("object" !== typeof Ys || null === Ys) return Xs;
              if (void 0 === Ys.POSITION) return "has a primitive with no positions";
              if (!Os(Ys.POSITION, ts.length)) return Xs;
              const rs = ts[Ys.POSITION].count;
              for (const [ss, ds] of Object.entries(Ys)) {
                if (!Os(ds, ts.length)) return Xs;
                if (/^(JOINTS|WEIGHTS)_\d+$/.test(ss)) return "uses skins";
                const xs = ts[ds],
                  fs = qs[ss];
                if (fs && (xs.componentType !== Vs || xs.normalized || xs.type !== fs)) return `stores ${ss} as ${es(xs)}`;
                const Bs = Ks[ss];
                if (Bs && (xs.type !== Bs.type || !Bs.componentTypes.includes(xs.componentType) || xs.componentType === Vs === !!xs.normalized)) return `stores ${ss} as ${es(xs)}`;
                if (ws.has(ss) && xs.count !== rs) return "has vertex attributes of different lengths"
              }
              if (Gs) {
                if (void 0 === xs.indices) return Xs;
                for (const ds in Gs.attributes)
                  if (ws.has(ds) && void 0 === Ys[ds]) return Xs;
                if (void 0 === Gs.attributes.POSITION) return Xs;
                const ss = Os(xs.indices, ts.length) ? ts[xs.indices].count : -1;
                if (0 === ss) return Xs;
                if (-1 === Ej) Ej = Gs.bufferView, qj = rs, Nj = ss;
                else {
                  Kj ??= new Map([
                    [Ej, [qj, Nj]]
                  ]);
                  const ds = Kj.get(Gs.bufferView);
                  if (ds && (ds[0] !== rs || ds[1] !== ss)) return Xs;
                  Kj.set(Gs.bufferView, null !== ds && void 0 !== ds ? ds : [rs, ss])
                }
              }
              let Es = rs;
              if (void 0 !== xs.indices) {
                if (!Os(xs.indices, ts.length)) return Xs;
                const ss = ts[xs.indices];
                if ("SCALAR" !== ss.type) return Xs;
                if (5121 === ss.componentType) return "uses 8-bit indices";
                var Fj;
                if (5123 !== ss.componentType && 5125 !== ss.componentType) return `stores indices as ${null!==(Fj=fs.d[ss.componentType])&&void 0!==Fj?Fj:ss.componentType}`;
                if (!Gs && void 0 === ss.bufferView) return Xs;
                Es = ss.count
              }
              if (4 === Bs && Es % 3 !== 0) return Xs
            }
          }
          let ij = 0,
            Oj = 0,
            pj = 0;
          for (let fs = 0; fs < sj.length; fs++) {
            const ss = sj[fs].mesh;
            if (void 0 !== ss && Yj.has(fs))
              for (const ds of jj[ss].primitives) pj++, ij += ts[ds.attributes.POSITION].count, void 0 !== ds.indices && (Oj += ts[ds.indices].count)
          }
          const uj = null !== (os = null !== (ms = is(ij, Bs.vertices, "vertices")) && void 0 !== ms ? ms : is(Oj, Bs.indices, "indices")) && void 0 !== os ? os : is(pj, Bs.primitives, "primitives");
          if (uj) return uj;
          for (const fs of dj) {
            var gj, ej;
            if (void 0 !== fs.emissiveTexture) return "uses an emissive texture";
            const ds = null !== (gj = fs.alphaMode) && void 0 !== gj ? gj : "OPAQUE";
            if ("OPAQUE" !== ds && "MASK" !== ds && "BLEND" !== ds) return Xs;
            const xs = null === (ej = fs.pbrMetallicRoughness) || void 0 === ej ? void 0 : ej.baseColorTexture;
            if (xs) {
              var Rj, Sj, bj, Wj, cj;
              const ds = null !== (Rj = ss.extensionsUsed) && void 0 !== Rj && Rj.includes("KHR_texture_transform") ? null === (Sj = xs.extensions) || void 0 === Sj ? void 0 : Sj.KHR_texture_transform : void 0;
              if (0 !== (null !== (bj = xs.texCoord) && void 0 !== bj ? bj : 0) || 0 !== (null !== (Wj = null === ds || void 0 === ds ? void 0 : ds.texCoord) && void 0 !== Wj ? Wj : 0)) return "uses a second UV set";
              const fs = xj[xs.index];
              if (!fs || !Os(fs.source, fj.length) || void 0 !== fs.sampler && !Os(fs.sampler, null === (cj = ss.samplers) || void 0 === cj ? void 0 : cj.length)) return Xs
            }
          }
          for (const fs of fj) {
            if (void 0 !== fs.uri) return rs;
            if (void 0 === fs.bufferView) return Xs;
            const xs = cs(ss, ds, fs.bufferView);
            if (!xs) return Xs;
            if ("image/png" !== fs.mimeType) {
              var Hj, vj, Uj;
              return `has ${bs(null!==(Hj=null!==(vj={"image/jpeg":"JPEG","image/webp":"WebP","image/ktx2":"KTX2"}[null!==(Uj=fs.mimeType)&&void 0!==Uj?Uj:""])&&void 0!==vj?vj:fs.mimeType)&&void 0!==Hj?Hj:"untyped")} image`
            }
            if (!Ss(xs)) return `has ${bs(Rs(xs))} image`;
            const Gs = new DataView(xs.buffer, xs.byteOffset, xs.byteLength),
              Ys = Gs.getUint32(16),
              Es = Gs.getUint32(20);
            if (Ys > Bs.imageSide || Es > Bs.imageSide) return `has a ${Ys} \xd7 ${Es} image (the limit is ${Bs.imageSide})`
          }
          return null
        }(ss, ds)
      } catch {
        return Xs
      }
    }

    function Ts(ss) {
      const ds = vs(ss.byteLength);
      if (ds) return ds;
      try {
        const {
          json: ds,
          bin: xs
        } = (0, fs.z)(ss);
        return Us(ds, xs)
      } catch (xs) {
        if (xs instanceof fs.l) return xs.reason;
        throw xs
      }
    }
  },
  36908: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ls,
      d: () => ws,
      f: () => Fs,
      h: () => Ys,
      l: () => Gs,
      n: () => Vs,
      r: () => Ns,
      v: () => Ks,
      y: () => Xs,
      z: () => qs
    });
    const fs = 1179937895,
      Bs = 1313821514;
    class Gs extends Error {
      constructor(ss) {
        super(`GLB refused: it ${ss}`), this.reason = ss, this.name = "GlbRefused"
      }
    }
    class Ys extends Error {
      constructor(ss) {
        super(ss), this.name = "GlbError"
      }
    }

    function Xs(ss) {
      return Reflect.get(ss, "scene")
    }
    const rs = 5130562,
      Es = "is not a binary glTF 2.0 file";

    function qs(ss) {
      var ds;
      const xs = ss instanceof Uint8Array ? ss : new Uint8Array(ss),
        Ys = function(ss) {
          const ds = new DataView(ss.buffer, ss.byteOffset, ss.byteLength);
          if (ss.byteLength < 20 || ds.getUint32(0, !0) !== fs || 2 !== ds.getUint32(4, !0)) return null;
          const xs = Math.min(ds.getUint32(8, !0), ss.byteLength),
            Gs = ds.getUint32(12, !0);
          if (ds.getUint32(16, !0) !== Bs || 20 + Gs > xs) return null;
          let Ys;
          try {
            Ys = JSON.parse((new TextDecoder).decode(ss.subarray(20, 20 + Gs)))
          } catch {
            return null
          }
          return "object" === typeof Ys && null !== Ys ? {
            json: Ys,
            jsonEnd: 20 + Gs,
            length: xs
          } : null
        }(xs);
      if (null === Ys) throw new Gs(Es);
      const Xs = Ys.json,
        {
          jsonEnd: qs,
          length: Ns
        } = Ys,
        Ks = new DataView(xs.buffer, xs.byteOffset, xs.byteLength);
      let ws = -1,
        Ls = 0;
      for (let fs = qs; fs < Ns;) {
        if (fs + 8 > Ns) throw new Gs(Es);
        const ss = Ks.getUint32(fs, !0),
          ds = Ks.getUint32(fs + 4, !0);
        if (fs + 8 + ss > Ns || ds === Bs || ds === rs && -1 !== ws) throw new Gs(Es);
        ds === rs && (ws = fs + 8, Ls = ss), fs += 8 + ss
      }
      let Vs = null;
      const Fs = null === (ds = Xs.buffers) || void 0 === ds ? void 0 : ds[0];
      if (-1 !== ws && Fs && void 0 === Fs.uri) {
        if (!(Fs.byteLength >= 0) || Fs.byteLength > Ls) throw new Gs(Es);
        Vs = new Uint8Array(xs.buffer, xs.byteOffset + ws, Fs.byteLength)
      }
      return {
        json: Xs,
        bin: Vs,
        fileBytes: xs.byteLength
      }
    }

    function Ns(ss) {
      const ds = ss.slice(ss.indexOf(",") + 1),
        xs = Uint8Array.fromBase64;
      if (xs) return xs(ds).buffer;
      const fs = atob(ds),
        Bs = new Uint8Array(fs.length);
      for (let Gs = 0; Gs < fs.length; Gs++) Bs[Gs] = fs.charCodeAt(Gs);
      return Bs.buffer
    }
    async function Ks(ss) {
      if (ss.startsWith("data:")) return Ns(ss);
      const ds = await fetch(ss);
      if (!ds.ok) throw new Ys(`fetching ${ss} failed: ${ds.status} ${ds.statusText}`);
      return await ds.arrayBuffer()
    }
    const ws = {
        5120: "i8",
        5121: "u8",
        5122: "i16",
        5123: "u16",
        5125: "u32",
        5126: "f32"
      },
      Ls = {
        5120: 1,
        5121: 1,
        5122: 2,
        5123: 2,
        5125: 4,
        5126: 4
      },
      Vs = {
        SCALAR: 1,
        VEC2: 2,
        VEC3: 3,
        VEC4: 4,
        MAT2: 4,
        MAT3: 9,
        MAT4: 16
      },
      Fs = [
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