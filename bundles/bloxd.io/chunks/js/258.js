export const id = 258;
export const ids = [258];
export const modules = {
  36742: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => bs,
      h: () => Bs,
      l: () => Fs
    });
    var ks = ts(36747);
    const os = {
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
      Es = {
        items: 1024,
        perFile: 1024,
        surfaces: 256,
        few: 64,
        bounds: 16,
        attributeMembers: 32
      },
      Ps = 1048576,
      Os = "is not a binary glTF 2.0 file",
      zs = "loads data from outside the file",
      hs = new Set(["KHR_draco_mesh_compression", "KHR_materials_unlit", "KHR_texture_transform", "KHR_materials_specular", "KHR_materials_ior", "KHR_materials_anisotropy"]),
      ps = {
        POSITION: "VEC3",
        NORMAL: "VEC3",
        TEXCOORD_0: "VEC2",
        COLOR_0: "VEC4"
      },
      xs = {
        type: "VEC2",
        componentTypes: [5126, 5121, 5123]
      },
      Ds = {
        TANGENT: {
          type: "VEC4",
          componentTypes: [5126]
        },
        TEXCOORD_1: xs,
        TEXCOORD_2: xs,
        TEXCOORD_3: xs,
        TEXCOORD_4: xs,
        TEXCOORD_5: xs
      },
      qs = new Set(ks.m.map((ss => {
        let [Cs] = ss;
        return Cs
      }))),
      fs = {
        1: "line",
        2: "line loop",
        3: "line strip",
        5: "triangle strip",
        6: "triangle fan"
      },
      Hs = 5126;

    function Ts(ss) {
      return ss.toLocaleString("en-US")
    }

    function Ms(ss, Cs, ts) {
      return ss > Cs ? `has ${Ts(ss)} ${ts} (the limit is ${Ts(Cs)})` : null
    }

    function ws(ss, Cs) {
      return Number.isInteger(ss) && ss >= 0 && ss < (null !== Cs && void 0 !== Cs ? Cs : 0)
    }

    function Xs(ss) {
      return Number.isInteger(ss) && ss >= 0
    }

    function As(ss, Cs) {
      return void 0 !== ss && (!Array.isArray(ss) || ss.length > Cs)
    }

    function Ss(ss, Cs) {
      return "object" === typeof ss && null !== ss && Object.keys(ss).length > Cs
    }

    function us(ss) {
      var Cs;
      return `${ss.normalized?"normalized ":""}${null!==(Cs=ks.i[ss.componentType])&&void 0!==Cs?Cs:ss.componentType} ${ss.type}`
    }

    function ns(ss) {
      const Cs = Cs => {
        var ts;
        return null !== (ts = ss[Cs]) && void 0 !== ts ? ts : -1
      };
      return 255 === Cs(0) && 216 === Cs(1) ? "JPEG" : 82 === Cs(0) && 73 === Cs(1) && 87 === Cs(8) && 69 === Cs(9) ? "WebP" : 171 === Cs(0) && 75 === Cs(1) && 84 === Cs(2) && 88 === Cs(3) ? "KTX2" : "non-PNG"
    }

    function vs(ss) {
      return ss.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((Cs, ts) => ss[ts] === Cs)) && 73 === ss[12] && 72 === ss[13] && 68 === ss[14] && 82 === ss[15]
    }

    function ls(ss) {
      return /^[aeiou]/i.test(ss) ? `an ${ss}` : `a ${ss}`
    }

    function Vs(ss) {
      const Cs = ss.byteStride;
      return void 0 === Cs || Number.isInteger(Cs) && Cs >= 4 && Cs <= 252 && Cs % 4 === 0
    }

    function Gs(ss, Cs, ts) {
      var ks, os;
      const Es = null === (ks = ss.bufferViews) || void 0 === ks ? void 0 : ks[ts];
      if (!Es || !Cs || 0 !== Es.buffer) return null;
      const Ps = null !== (os = Es.byteOffset) && void 0 !== os ? os : 0;
      return !Xs(Ps) || !Xs(Es.byteLength) || Ps + Es.byteLength > Cs.byteLength ? null : Cs.subarray(Ps, Ps + Es.byteLength)
    }

    function as(ss, Cs) {
      var ts, os, Es;
      const Ps = ks.t[Cs.type],
        Os = ks.e[Cs.componentType];
      if (!Ps || !Os || !Number.isInteger(Cs.count) || Cs.count < 0) return !1;
      if (void 0 === Cs.bufferView) return !0;
      const zs = null === (ts = ss.bufferViews) || void 0 === ts ? void 0 : ts[Cs.bufferView],
        hs = null !== (os = Cs.byteOffset) && void 0 !== os ? os : 0;
      if (!zs || !Xs(hs) || hs % Os !== 0) return !1;
      const ps = Ps * Os,
        xs = null !== (Es = zs.byteStride) && void 0 !== Es ? Es : ps;
      if (xs < ps) return !1;
      return (0 === Cs.count ? 0 : hs + xs * (Cs.count - 1) + ps) <= zs.byteLength
    }

    function Fs(ss) {
      return ss > os.fileBytes ? `is ${(ss/Ps).toFixed(1)} MiB (the limit is ${os.fileBytes/Ps} MiB)` : null
    }

    function Bs(ss, Cs) {
      try {
        return function(ss, Cs) {
          var ts, Ps, xs, Ts, Xs, Fs, Bs, bs, cs, Ks, Rs, Ls, gs, Us, ys, Ws, is;
          const rs = Array.isArray(ss.extensionsUsed) && ss.extensionsUsed.includes("KHR_draco_mesh_compression");
          if (function(ss, Cs) {
              var ts, ks;
              const {
                items: os,
                perFile: Ps,
                surfaces: Os,
                few: zs,
                bounds: hs,
                attributeMembers: ps
              } = Es;
              if (As(ss.extensionsRequired, zs) || As(ss.animations, 1 / 0) || As(ss.skins, 1 / 0)) return !0;
              if (null !== (ts = ss.animations) && void 0 !== ts && ts.length || null !== (ks = ss.skins) && void 0 !== ks && ks.length) return !1;
              if ([
                  [ss.buffers, zs],
                  [ss.scenes, zs],
                  [ss.bufferViews, os],
                  [ss.accessors, os],
                  [ss.nodes, os],
                  [ss.meshes, os],
                  [ss.materials, Os],
                  [ss.textures, Os],
                  [ss.samplers, Os],
                  [ss.images, Os]
                ].some((ss => {
                  let [Cs, ts] = ss;
                  return As(Cs, ts)
                }))) return !0;
              for (const Es of null !== (xs = ss.accessors) && void 0 !== xs ? xs : []) {
                var xs, Ds, qs;
                if (Number.isInteger(Es.count) && (!Number.isSafeInteger(Es.count) || Object.is(Es.count, -0)) || As(null !== (Ds = Es.min) && void 0 !== Ds ? Ds : void 0, hs) || As(null !== (qs = Es.max) && void 0 !== qs ? qs : void 0, hs)) return !0
              }
              for (const Es of null !== (fs = ss.scenes) && void 0 !== fs ? fs : []) {
                var fs;
                if (As(Es.nodes, os)) return !0
              }
              let Hs = 0;
              for (const Es of null !== (Ts = ss.nodes) && void 0 !== Ts ? Ts : []) {
                var Ts, Ms, ws;
                if (As(Es.children, Ps)) return !0;
                Hs += null !== (Ms = null === (ws = Es.children) || void 0 === ws ? void 0 : ws.length) && void 0 !== Ms ? Ms : 0
              }
              if (Hs > Ps) return !0;
              let Xs = 0;
              for (const Es of null !== (us = ss.meshes) && void 0 !== us ? us : []) {
                var us;
                if (!Array.isArray(Es.primitives)) return !0;
                if (Xs += Es.primitives.length, Xs > Ps) return !0;
                for (const ss of Es.primitives) {
                  var ns;
                  const ts = Cs ? null === (ns = ss.extensions) || void 0 === ns ? void 0 : ns.KHR_draco_mesh_compression : void 0;
                  if (Ss(ss.attributes, ps) || Ss(null === ts || void 0 === ts ? void 0 : ts.attributes, ps)) return !0
                }
              }
              return !1
            }(ss, rs)) return Os;
          const Zs = null === (ts = ss.asset) || void 0 === ts ? void 0 : ts.version;
          if ("string" !== typeof Zs || !/^2\.\d+/.test(Zs)) return `uses glTF version ${null!==Zs&&void 0!==Zs?Zs:"(none)"}`;
          const Qs = null === (Ps = ss.asset) || void 0 === Ps ? void 0 : Ps.minVersion;
          if (void 0 !== Qs && "2.0" !== Qs) return `uses glTF version ${Qs}`;
          for (const ks of null !== (Is = ss.extensionsRequired) && void 0 !== Is ? Is : []) {
            var Is;
            if (!hs.has(ks)) return `requires the glTF extension ${ks}`
          }
          if (null !== (xs = ss.animations) && void 0 !== xs && xs.length) return "has animations";
          if (null !== (Ts = ss.skins) && void 0 !== Ts && Ts.length) return "uses skins";
          const Ys = null !== (Xs = ss.buffers) && void 0 !== Xs ? Xs : [];
          for (const [ks, os] of Ys.entries()) {
            if (void 0 !== os.uri) return zs;
            if (ks > 0 || !Cs) return Os
          }
          for (const [ks, os] of(null !== (ds = ss.bufferViews) && void 0 !== ds ? ds : []).entries()) {
            var ds;
            if (!Gs(ss, Cs, ks) || !Vs(os)) return Os
          }
          const es = null !== (Fs = ss.accessors) && void 0 !== Fs ? Fs : [];
          for (const ks of es) {
            if (void 0 !== ks.sparse) return "uses sparse accessors";
            const Cs = Number.isInteger(ks.count) ? Ms(ks.count, os.accessorElements, "elements in an accessor") : null;
            if (Cs) return Cs;
            if (!as(ss, ks)) return Os
          }
          const Ns = null !== (Bs = ss.scenes) && void 0 !== Bs ? Bs : [];
          if (1 !== Ns.length) return `has ${Ns.length} scenes`;
          const ms = (0, ks.A)(ss);
          if (void 0 !== ms && 0 !== ms) return Os;
          const sC = null !== (bs = ss.nodes) && void 0 !== bs ? bs : [],
            CC = null !== (cs = ss.meshes) && void 0 !== cs ? cs : [],
            tC = null !== (Ks = ss.materials) && void 0 !== Ks ? Ks : [],
            kC = null !== (Rs = ss.textures) && void 0 !== Rs ? Rs : [],
            oC = null !== (Ls = ss.images) && void 0 !== Ls ? Ls : [],
            EC = null !== (gs = null !== (Us = null !== (ys = Ms(sC.length, os.nodes, "nodes")) && void 0 !== ys ? ys : Ms(CC.length, os.meshes, "meshes")) && void 0 !== Us ? Us : Ms(tC.length, os.materials, "materials")) && void 0 !== gs ? gs : Ms(oC.length, os.images, "images");
          if (EC) return EC;
          const PC = new Set;
          for (const ks of sC)
            for (const ss of null !== (OC = ks.children) && void 0 !== OC ? OC : []) {
              var OC;
              if (!ws(ss, sC.length) || PC.has(ss)) return Os;
              PC.add(ss)
            }
          const zC = new Set,
            hC = ss => {
              var Cs;
              return !zC.has(ss) && (zC.add(ss), (null !== (Cs = sC[ss].children) && void 0 !== Cs ? Cs : []).every(hC))
            };
          for (const ks of null !== (pC = Ns[0].nodes) && void 0 !== pC ? pC : []) {
            var pC;
            if (!ws(ks, sC.length) || PC.has(ks) || !hC(ks)) return Os
          }
          for (const ks of sC) {
            if (void 0 !== ks.matrix) return "uses node matrices";
            if (void 0 !== ks.skin) return "uses skins";
            if (void 0 !== ks.weights) return "uses morph targets";
            if (void 0 !== ks.mesh && !ws(ks.mesh, CC.length)) return Os;
            const ss = [
              [ks.translation, 3],
              [ks.rotation, 4],
              [ks.scale, 3]
            ];
            for (const [Cs, ts] of ss)
              if (void 0 !== Cs && (!Array.isArray(Cs) || Cs.length !== ts || !Cs.every((ss => Number.isFinite(ss))))) return Os
          }
          let xC = -1,
            DC = 0,
            qC = 0,
            fC = null;
          for (const os of CC) {
            if (void 0 !== os.weights) return "uses morph targets";
            if (0 === os.primitives.length) return Os;
            for (const ts of os.primitives) {
              var HC, TC;
              const os = null !== (HC = ts.mode) && void 0 !== HC ? HC : 4;
              var MC;
              if (4 !== os && 0 !== os) return `uses ${null!==(MC=fs[os])&&void 0!==MC?MC:`mode ${os}`} primitives`;
              if (void 0 !== ts.targets) return "uses morph targets";
              if (void 0 !== ts.material && !ws(ts.material, tC.length)) return Os;
              const Es = rs ? null === (TC = ts.extensions) || void 0 === TC ? void 0 : TC.KHR_draco_mesh_compression : void 0;
              if (Es) {
                if (4 !== os) return "uses Draco-compressed points";
                if (!Gs(ss, Cs, Es.bufferView) || "object" !== typeof Es.attributes) return Os
              }
              const Ps = ts.attributes;
              if ("object" !== typeof Ps || null === Ps) return Os;
              if (void 0 === Ps.POSITION) return "has a primitive with no positions";
              if (!ws(Ps.POSITION, es.length)) return Os;
              const zs = es[Ps.POSITION].count;
              for (const [ss, Cs] of Object.entries(Ps)) {
                if (!ws(Cs, es.length)) return Os;
                if (/^(JOINTS|WEIGHTS)_\d+$/.test(ss)) return "uses skins";
                const ts = es[Cs],
                  ks = ps[ss];
                if (ks && (ts.componentType !== Hs || ts.normalized || ts.type !== ks)) return `stores ${ss} as ${us(ts)}`;
                const os = Ds[ss];
                if (os && (ts.type !== os.type || !os.componentTypes.includes(ts.componentType) || ts.componentType === Hs === !!ts.normalized)) return `stores ${ss} as ${us(ts)}`;
                if (qs.has(ss) && ts.count !== zs) return "has vertex attributes of different lengths"
              }
              if (Es) {
                if (void 0 === ts.indices) return Os;
                for (const Cs in Es.attributes)
                  if (qs.has(Cs) && void 0 === Ps[Cs]) return Os;
                if (void 0 === Es.attributes.POSITION) return Os;
                const ss = ws(ts.indices, es.length) ? es[ts.indices].count : -1;
                if (0 === ss) return Os;
                if (-1 === xC) xC = Es.bufferView, DC = zs, qC = ss;
                else {
                  fC ??= new Map([
                    [xC, [DC, qC]]
                  ]);
                  const Cs = fC.get(Es.bufferView);
                  if (Cs && (Cs[0] !== zs || Cs[1] !== ss)) return Os;
                  fC.set(Es.bufferView, null !== Cs && void 0 !== Cs ? Cs : [zs, ss])
                }
              }
              let hs = zs;
              if (void 0 !== ts.indices) {
                if (!ws(ts.indices, es.length)) return Os;
                const ss = es[ts.indices];
                if ("SCALAR" !== ss.type) return Os;
                if (5121 === ss.componentType) return "uses 8-bit indices";
                var wC;
                if (5123 !== ss.componentType && 5125 !== ss.componentType) return `stores indices as ${null!==(wC=ks.i[ss.componentType])&&void 0!==wC?wC:ss.componentType}`;
                if (!Es && void 0 === ss.bufferView) return Os;
                hs = ss.count
              }
              if (4 === os && hs % 3 !== 0) return Os
            }
          }
          let XC = 0,
            AC = 0,
            SC = 0;
          for (let ks = 0; ks < sC.length; ks++) {
            const ss = sC[ks].mesh;
            if (void 0 !== ss && zC.has(ks))
              for (const Cs of CC[ss].primitives) SC++, XC += es[Cs.attributes.POSITION].count, void 0 !== Cs.indices && (AC += es[Cs.indices].count)
          }
          const uC = null !== (Ws = null !== (is = Ms(XC, os.vertices, "vertices")) && void 0 !== is ? is : Ms(AC, os.indices, "indices")) && void 0 !== Ws ? Ws : Ms(SC, os.primitives, "primitives");
          if (uC) return uC;
          for (const ks of tC) {
            var nC, vC;
            if (void 0 !== ks.emissiveTexture) return "uses an emissive texture";
            const Cs = null !== (nC = ks.alphaMode) && void 0 !== nC ? nC : "OPAQUE";
            if ("OPAQUE" !== Cs && "MASK" !== Cs && "BLEND" !== Cs) return Os;
            const ts = null === (vC = ks.pbrMetallicRoughness) || void 0 === vC ? void 0 : vC.baseColorTexture;
            if (ts) {
              var lC, VC, GC, aC, FC;
              const Cs = null !== (lC = ss.extensionsUsed) && void 0 !== lC && lC.includes("KHR_texture_transform") ? null === (VC = ts.extensions) || void 0 === VC ? void 0 : VC.KHR_texture_transform : void 0;
              if (0 !== (null !== (GC = ts.texCoord) && void 0 !== GC ? GC : 0) || 0 !== (null !== (aC = null === Cs || void 0 === Cs ? void 0 : Cs.texCoord) && void 0 !== aC ? aC : 0)) return "uses a second UV set";
              const ks = kC[ts.index];
              if (!ks || !ws(ks.source, oC.length) || void 0 !== ks.sampler && !ws(ks.sampler, null === (FC = ss.samplers) || void 0 === FC ? void 0 : FC.length)) return Os
            }
          }
          for (const ks of oC) {
            if (void 0 !== ks.uri) return zs;
            if (void 0 === ks.bufferView) return Os;
            const ts = Gs(ss, Cs, ks.bufferView);
            if (!ts) return Os;
            if ("image/png" !== ks.mimeType) {
              var BC, bC, cC;
              return `has ${ls(null!==(BC=null!==(bC={"image/jpeg":"JPEG","image/webp":"WebP","image/ktx2":"KTX2"}[null!==(cC=ks.mimeType)&&void 0!==cC?cC:""])&&void 0!==bC?bC:ks.mimeType)&&void 0!==BC?BC:"untyped")} image`
            }
            if (!vs(ts)) return `has ${ls(ns(ts))} image`;
            const Es = new DataView(ts.buffer, ts.byteOffset, ts.byteLength),
              Ps = Es.getUint32(16),
              hs = Es.getUint32(20);
            if (Ps > os.imageSide || hs > os.imageSide) return `has a ${Ps} \xd7 ${hs} image (the limit is ${os.imageSide})`
          }
          return null
        }(ss, Cs)
      } catch {
        return Os
      }
    }

    function bs(ss) {
      const Cs = Fs(ss.byteLength);
      if (Cs) return Cs;
      try {
        const {
          json: Cs,
          bin: ts
        } = (0, ks.C)(ss);
        return Bs(Cs, ts)
      } catch (ts) {
        if (ts instanceof ks.s) return ts.reason;
        throw ts
      }
    }
  },
  36747: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => fs,
      i: () => qs,
      m: () => Ts,
      q: () => Ps,
      s: () => Es,
      t: () => Hs,
      u: () => xs,
      x: () => Ds,
      A: () => Os,
      C: () => ps
    });
    const ks = 1179937895,
      os = 1313821514;
    class Es extends Error {
      constructor(ss) {
        super(`GLB refused: it ${ss}`), this.reason = ss, this.name = "GlbRefused"
      }
    }
    class Ps extends Error {
      constructor(ss) {
        super(ss), this.name = "GlbError"
      }
    }

    function Os(ss) {
      return Reflect.get(ss, "scene")
    }
    const zs = 5130562,
      hs = "is not a binary glTF 2.0 file";

    function ps(ss) {
      var Cs;
      const ts = ss instanceof Uint8Array ? ss : new Uint8Array(ss),
        Ps = function(ss) {
          const Cs = new DataView(ss.buffer, ss.byteOffset, ss.byteLength);
          if (ss.byteLength < 20 || Cs.getUint32(0, !0) !== ks || 2 !== Cs.getUint32(4, !0)) return null;
          const ts = Math.min(Cs.getUint32(8, !0), ss.byteLength),
            Es = Cs.getUint32(12, !0);
          if (Cs.getUint32(16, !0) !== os || 20 + Es > ts) return null;
          let Ps;
          try {
            Ps = JSON.parse((new TextDecoder).decode(ss.subarray(20, 20 + Es)))
          } catch {
            return null
          }
          return "object" === typeof Ps && null !== Ps ? {
            json: Ps,
            jsonEnd: 20 + Es,
            length: ts
          } : null
        }(ts);
      if (null === Ps) throw new Es(hs);
      const Os = Ps.json,
        {
          jsonEnd: ps,
          length: xs
        } = Ps,
        Ds = new DataView(ts.buffer, ts.byteOffset, ts.byteLength);
      let qs = -1,
        fs = 0;
      for (let ks = ps; ks < xs;) {
        if (ks + 8 > xs) throw new Es(hs);
        const ss = Ds.getUint32(ks, !0),
          Cs = Ds.getUint32(ks + 4, !0);
        if (ks + 8 + ss > xs || Cs === os || Cs === zs && -1 !== qs) throw new Es(hs);
        Cs === zs && (qs = ks + 8, fs = ss), ks += 8 + ss
      }
      let Hs = null;
      const Ts = null === (Cs = Os.buffers) || void 0 === Cs ? void 0 : Cs[0];
      if (-1 !== qs && Ts && void 0 === Ts.uri) {
        if (!(Ts.byteLength >= 0) || Ts.byteLength > fs) throw new Es(hs);
        Hs = new Uint8Array(ts.buffer, ts.byteOffset + qs, Ts.byteLength)
      }
      return {
        json: Os,
        bin: Hs,
        fileBytes: ts.byteLength
      }
    }

    function xs(ss) {
      const Cs = ss.slice(ss.indexOf(",") + 1),
        ts = Uint8Array.fromBase64;
      if (ts) return ts(Cs).buffer;
      const ks = atob(Cs),
        os = new Uint8Array(ks.length);
      for (let Es = 0; Es < ks.length; Es++) os[Es] = ks.charCodeAt(Es);
      return os.buffer
    }
    async function Ds(ss) {
      if (ss.startsWith("data:")) return xs(ss);
      const Cs = await fetch(ss);
      if (!Cs.ok) throw new Ps(`fetching ${ss} failed: ${Cs.status} ${Cs.statusText}`);
      return await Cs.arrayBuffer()
    }
    const qs = {
        5120: "i8",
        5121: "u8",
        5122: "i16",
        5123: "u16",
        5125: "u32",
        5126: "f32"
      },
      fs = {
        5120: 1,
        5121: 1,
        5122: 2,
        5123: 2,
        5125: 4,
        5126: 4
      },
      Hs = {
        SCALAR: 1,
        VEC2: 2,
        VEC3: 3,
        VEC4: 4,
        MAT2: 4,
        MAT3: 9,
        MAT4: 16
      },
      Ts = [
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