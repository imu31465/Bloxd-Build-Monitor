export const id = 238;
export const ids = [238];
export const modules = {
  35886: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => us,
      h: () => rs,
      l: () => ts
    });
    var Ts = fs(35892);
    const ws = {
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
      Ds = {
        items: 1024,
        perFile: 1024,
        surfaces: 256,
        few: 64,
        bounds: 16,
        attributeMembers: 32
      },
      Ks = 1048576,
      ls = "is not a binary glTF 2.0 file",
      Fs = "loads data from outside the file",
      vs = new Set(["KHR_draco_mesh_compression", "KHR_materials_unlit", "KHR_texture_transform", "KHR_materials_specular", "KHR_materials_ior", "KHR_materials_anisotropy"]),
      Us = {
        POSITION: "VEC3",
        NORMAL: "VEC3",
        TEXCOORD_0: "VEC2",
        COLOR_0: "VEC4"
      },
      Hs = {
        type: "VEC2",
        componentTypes: [5126, 5121, 5123]
      },
      as = {
        TANGENT: {
          type: "VEC4",
          componentTypes: [5126]
        },
        TEXCOORD_1: Hs,
        TEXCOORD_2: Hs,
        TEXCOORD_3: Hs,
        TEXCOORD_4: Hs,
        TEXCOORD_5: Hs
      },
      Bs = new Set(Ts.g.map((ss => {
        let [Qs] = ss;
        return Qs
      }))),
      Os = {
        1: "line",
        2: "line loop",
        3: "line strip",
        5: "triangle strip",
        6: "triangle fan"
      },
      As = 5126;

    function Ms(ss) {
      return ss.toLocaleString("en-US")
    }

    function ys(ss, Qs, fs) {
      return ss > Qs ? `has ${Ms(ss)} ${fs} (the limit is ${Ms(Qs)})` : null
    }

    function es(ss, Qs) {
      return Number.isInteger(ss) && ss >= 0 && ss < (null !== Qs && void 0 !== Qs ? Qs : 0)
    }

    function ns(ss) {
      return Number.isInteger(ss) && ss >= 0
    }

    function Ns(ss, Qs) {
      return void 0 !== ss && (!Array.isArray(ss) || ss.length > Qs)
    }

    function cs(ss, Qs) {
      return "object" === typeof ss && null !== ss && Object.keys(ss).length > Qs
    }

    function Gs(ss) {
      var Qs;
      return `${ss.normalized?"normalized ":""}${null!==(Qs=Ts.f[ss.componentType])&&void 0!==Qs?Qs:ss.componentType} ${ss.type}`
    }

    function Cs(ss) {
      const Qs = Qs => {
        var fs;
        return null !== (fs = ss[Qs]) && void 0 !== fs ? fs : -1
      };
      return 255 === Qs(0) && 216 === Qs(1) ? "JPEG" : 82 === Qs(0) && 73 === Qs(1) && 87 === Qs(8) && 69 === Qs(9) ? "WebP" : 171 === Qs(0) && 75 === Qs(1) && 84 === Qs(2) && 88 === Qs(3) ? "KTX2" : "non-PNG"
    }

    function ks(ss) {
      return ss.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((Qs, fs) => ss[fs] === Qs)) && 73 === ss[12] && 72 === ss[13] && 68 === ss[14] && 82 === ss[15]
    }

    function hs(ss) {
      return /^[aeiou]/i.test(ss) ? `an ${ss}` : `a ${ss}`
    }

    function Zs(ss) {
      const Qs = ss.byteStride;
      return void 0 === Qs || Number.isInteger(Qs) && Qs >= 4 && Qs <= 252 && Qs % 4 === 0
    }

    function Ls(ss, Qs, fs) {
      var Ts, ws;
      const Ds = null === (Ts = ss.bufferViews) || void 0 === Ts ? void 0 : Ts[fs];
      if (!Ds || !Qs || 0 !== Ds.buffer) return null;
      const Ks = null !== (ws = Ds.byteOffset) && void 0 !== ws ? ws : 0;
      return !ns(Ks) || !ns(Ds.byteLength) || Ks + Ds.byteLength > Qs.byteLength ? null : Qs.subarray(Ks, Ks + Ds.byteLength)
    }

    function ds(ss, Qs) {
      var fs, ws, Ds;
      const Ks = Ts.n[Qs.type],
        ls = Ts.b[Qs.componentType];
      if (!Ks || !ls || !Number.isInteger(Qs.count) || Qs.count < 0) return !1;
      if (void 0 === Qs.bufferView) return !0;
      const Fs = null === (fs = ss.bufferViews) || void 0 === fs ? void 0 : fs[Qs.bufferView],
        vs = null !== (ws = Qs.byteOffset) && void 0 !== ws ? ws : 0;
      if (!Fs || !ns(vs) || vs % ls !== 0) return !1;
      const Us = Ks * ls,
        Hs = null !== (Ds = Fs.byteStride) && void 0 !== Ds ? Ds : Us;
      if (Hs < Us) return !1;
      return (0 === Qs.count ? 0 : vs + Hs * (Qs.count - 1) + Us) <= Fs.byteLength
    }

    function ts(ss) {
      return ss > ws.fileBytes ? `is ${(ss/Ks).toFixed(1)} MiB (the limit is ${ws.fileBytes/Ks} MiB)` : null
    }

    function rs(ss, Qs) {
      try {
        return function(ss, Qs) {
          var fs, Ks, Hs, Ms, ns, ts, rs, us, Is, ps, xs, qs, ms, is, Vs, Es, zs;
          const Ys = Array.isArray(ss.extensionsUsed) && ss.extensionsUsed.includes("KHR_draco_mesh_compression");
          if (function(ss, Qs) {
              var fs, Ts;
              const {
                items: ws,
                perFile: Ks,
                surfaces: ls,
                few: Fs,
                bounds: vs,
                attributeMembers: Us
              } = Ds;
              if (Ns(ss.extensionsRequired, Fs) || Ns(ss.animations, 1 / 0) || Ns(ss.skins, 1 / 0)) return !0;
              if (null !== (fs = ss.animations) && void 0 !== fs && fs.length || null !== (Ts = ss.skins) && void 0 !== Ts && Ts.length) return !1;
              if ([
                  [ss.buffers, Fs],
                  [ss.scenes, Fs],
                  [ss.bufferViews, ws],
                  [ss.accessors, ws],
                  [ss.nodes, ws],
                  [ss.meshes, ws],
                  [ss.materials, ls],
                  [ss.textures, ls],
                  [ss.samplers, ls],
                  [ss.images, ls]
                ].some((ss => {
                  let [Qs, fs] = ss;
                  return Ns(Qs, fs)
                }))) return !0;
              for (const Ds of null !== (Hs = ss.accessors) && void 0 !== Hs ? Hs : []) {
                var Hs, as, Bs;
                if (Number.isInteger(Ds.count) && (!Number.isSafeInteger(Ds.count) || Object.is(Ds.count, -0)) || Ns(null !== (as = Ds.min) && void 0 !== as ? as : void 0, vs) || Ns(null !== (Bs = Ds.max) && void 0 !== Bs ? Bs : void 0, vs)) return !0
              }
              for (const Ds of null !== (Os = ss.scenes) && void 0 !== Os ? Os : []) {
                var Os;
                if (Ns(Ds.nodes, ws)) return !0
              }
              let As = 0;
              for (const Ds of null !== (Ms = ss.nodes) && void 0 !== Ms ? Ms : []) {
                var Ms, ys, es;
                if (Ns(Ds.children, Ks)) return !0;
                As += null !== (ys = null === (es = Ds.children) || void 0 === es ? void 0 : es.length) && void 0 !== ys ? ys : 0
              }
              if (As > Ks) return !0;
              let ns = 0;
              for (const Ds of null !== (Gs = ss.meshes) && void 0 !== Gs ? Gs : []) {
                var Gs;
                if (!Array.isArray(Ds.primitives)) return !0;
                if (ns += Ds.primitives.length, ns > Ks) return !0;
                for (const ss of Ds.primitives) {
                  var Cs;
                  const fs = Qs ? null === (Cs = ss.extensions) || void 0 === Cs ? void 0 : Cs.KHR_draco_mesh_compression : void 0;
                  if (cs(ss.attributes, Us) || cs(null === fs || void 0 === fs ? void 0 : fs.attributes, Us)) return !0
                }
              }
              return !1
            }(ss, Ys)) return ls;
          const gs = null === (fs = ss.asset) || void 0 === fs ? void 0 : fs.version;
          if ("string" !== typeof gs || !/^2\.\d+/.test(gs)) return `uses glTF version ${null!==gs&&void 0!==gs?gs:"(none)"}`;
          const bs = null === (Ks = ss.asset) || void 0 === Ks ? void 0 : Ks.minVersion;
          if (void 0 !== bs && "2.0" !== bs) return `uses glTF version ${bs}`;
          for (const Ts of null !== (Ws = ss.extensionsRequired) && void 0 !== Ws ? Ws : []) {
            var Ws;
            if (!vs.has(Ts)) return `requires the glTF extension ${Ts}`
          }
          if (null !== (Hs = ss.animations) && void 0 !== Hs && Hs.length) return "has animations";
          if (null !== (Ms = ss.skins) && void 0 !== Ms && Ms.length) return "uses skins";
          const Xs = null !== (ns = ss.buffers) && void 0 !== ns ? ns : [];
          for (const [Ts, ws] of Xs.entries()) {
            if (void 0 !== ws.uri) return Fs;
            if (Ts > 0 || !Qs) return ls
          }
          for (const [Ts, ws] of(null !== (Rs = ss.bufferViews) && void 0 !== Rs ? Rs : []).entries()) {
            var Rs;
            if (!Ls(ss, Qs, Ts) || !Zs(ws)) return ls
          }
          const Ps = null !== (ts = ss.accessors) && void 0 !== ts ? ts : [];
          for (const Ts of Ps) {
            if (void 0 !== Ts.sparse) return "uses sparse accessors";
            const Qs = Number.isInteger(Ts.count) ? ys(Ts.count, ws.accessorElements, "elements in an accessor") : null;
            if (Qs) return Qs;
            if (!ds(ss, Ts)) return ls
          }
          const os = null !== (rs = ss.scenes) && void 0 !== rs ? rs : [];
          if (1 !== os.length) return `has ${os.length} scenes`;
          const Ss = (0, Ts.t)(ss);
          if (void 0 !== Ss && 0 !== Ss) return ls;
          const sQ = null !== (us = ss.nodes) && void 0 !== us ? us : [],
            QQ = null !== (Is = ss.meshes) && void 0 !== Is ? Is : [],
            fQ = null !== (ps = ss.materials) && void 0 !== ps ? ps : [],
            TQ = null !== (xs = ss.textures) && void 0 !== xs ? xs : [],
            wQ = null !== (qs = ss.images) && void 0 !== qs ? qs : [],
            DQ = null !== (ms = null !== (is = null !== (Vs = ys(sQ.length, ws.nodes, "nodes")) && void 0 !== Vs ? Vs : ys(QQ.length, ws.meshes, "meshes")) && void 0 !== is ? is : ys(fQ.length, ws.materials, "materials")) && void 0 !== ms ? ms : ys(wQ.length, ws.images, "images");
          if (DQ) return DQ;
          const KQ = new Set;
          for (const Ts of sQ)
            for (const ss of null !== (lQ = Ts.children) && void 0 !== lQ ? lQ : []) {
              var lQ;
              if (!es(ss, sQ.length) || KQ.has(ss)) return ls;
              KQ.add(ss)
            }
          const FQ = new Set,
            vQ = ss => {
              var Qs;
              return !FQ.has(ss) && (FQ.add(ss), (null !== (Qs = sQ[ss].children) && void 0 !== Qs ? Qs : []).every(vQ))
            };
          for (const Ts of null !== (UQ = os[0].nodes) && void 0 !== UQ ? UQ : []) {
            var UQ;
            if (!es(Ts, sQ.length) || KQ.has(Ts) || !vQ(Ts)) return ls
          }
          for (const Ts of sQ) {
            if (void 0 !== Ts.matrix) return "uses node matrices";
            if (void 0 !== Ts.skin) return "uses skins";
            if (void 0 !== Ts.weights) return "uses morph targets";
            if (void 0 !== Ts.mesh && !es(Ts.mesh, QQ.length)) return ls;
            const ss = [
              [Ts.translation, 3],
              [Ts.rotation, 4],
              [Ts.scale, 3]
            ];
            for (const [Qs, fs] of ss)
              if (void 0 !== Qs && (!Array.isArray(Qs) || Qs.length !== fs || !Qs.every((ss => Number.isFinite(ss))))) return ls
          }
          let HQ = -1,
            aQ = 0,
            BQ = 0,
            OQ = null;
          for (const ws of QQ) {
            if (void 0 !== ws.weights) return "uses morph targets";
            if (0 === ws.primitives.length) return ls;
            for (const fs of ws.primitives) {
              var AQ, MQ;
              const ws = null !== (AQ = fs.mode) && void 0 !== AQ ? AQ : 4;
              var yQ;
              if (4 !== ws && 0 !== ws) return `uses ${null!==(yQ=Os[ws])&&void 0!==yQ?yQ:`mode ${ws}`} primitives`;
              if (void 0 !== fs.targets) return "uses morph targets";
              if (void 0 !== fs.material && !es(fs.material, fQ.length)) return ls;
              const Ds = Ys ? null === (MQ = fs.extensions) || void 0 === MQ ? void 0 : MQ.KHR_draco_mesh_compression : void 0;
              if (Ds) {
                if (4 !== ws) return "uses Draco-compressed points";
                if (!Ls(ss, Qs, Ds.bufferView) || "object" !== typeof Ds.attributes) return ls
              }
              const Ks = fs.attributes;
              if ("object" !== typeof Ks || null === Ks) return ls;
              if (void 0 === Ks.POSITION) return "has a primitive with no positions";
              if (!es(Ks.POSITION, Ps.length)) return ls;
              const Fs = Ps[Ks.POSITION].count;
              for (const [ss, Qs] of Object.entries(Ks)) {
                if (!es(Qs, Ps.length)) return ls;
                if (/^(JOINTS|WEIGHTS)_\d+$/.test(ss)) return "uses skins";
                const fs = Ps[Qs],
                  Ts = Us[ss];
                if (Ts && (fs.componentType !== As || fs.normalized || fs.type !== Ts)) return `stores ${ss} as ${Gs(fs)}`;
                const ws = as[ss];
                if (ws && (fs.type !== ws.type || !ws.componentTypes.includes(fs.componentType) || fs.componentType === As === !!fs.normalized)) return `stores ${ss} as ${Gs(fs)}`;
                if (Bs.has(ss) && fs.count !== Fs) return "has vertex attributes of different lengths"
              }
              if (Ds) {
                if (void 0 === fs.indices) return ls;
                for (const Qs in Ds.attributes)
                  if (Bs.has(Qs) && void 0 === Ks[Qs]) return ls;
                if (void 0 === Ds.attributes.POSITION) return ls;
                const ss = es(fs.indices, Ps.length) ? Ps[fs.indices].count : -1;
                if (0 === ss) return ls;
                if (-1 === HQ) HQ = Ds.bufferView, aQ = Fs, BQ = ss;
                else {
                  OQ ??= new Map([
                    [HQ, [aQ, BQ]]
                  ]);
                  const Qs = OQ.get(Ds.bufferView);
                  if (Qs && (Qs[0] !== Fs || Qs[1] !== ss)) return ls;
                  OQ.set(Ds.bufferView, null !== Qs && void 0 !== Qs ? Qs : [Fs, ss])
                }
              }
              let vs = Fs;
              if (void 0 !== fs.indices) {
                if (!es(fs.indices, Ps.length)) return ls;
                const ss = Ps[fs.indices];
                if ("SCALAR" !== ss.type) return ls;
                if (5121 === ss.componentType) return "uses 8-bit indices";
                var eQ;
                if (5123 !== ss.componentType && 5125 !== ss.componentType) return `stores indices as ${null!==(eQ=Ts.f[ss.componentType])&&void 0!==eQ?eQ:ss.componentType}`;
                if (!Ds && void 0 === ss.bufferView) return ls;
                vs = ss.count
              }
              if (4 === ws && vs % 3 !== 0) return ls
            }
          }
          let nQ = 0,
            NQ = 0,
            cQ = 0;
          for (let Ts = 0; Ts < sQ.length; Ts++) {
            const ss = sQ[Ts].mesh;
            if (void 0 !== ss && FQ.has(Ts))
              for (const Qs of QQ[ss].primitives) cQ++, nQ += Ps[Qs.attributes.POSITION].count, void 0 !== Qs.indices && (NQ += Ps[Qs.indices].count)
          }
          const GQ = null !== (Es = null !== (zs = ys(nQ, ws.vertices, "vertices")) && void 0 !== zs ? zs : ys(NQ, ws.indices, "indices")) && void 0 !== Es ? Es : ys(cQ, ws.primitives, "primitives");
          if (GQ) return GQ;
          for (const Ts of fQ) {
            var jQ, CQ;
            if (void 0 !== Ts.emissiveTexture) return "uses an emissive texture";
            const Qs = null !== (jQ = Ts.alphaMode) && void 0 !== jQ ? jQ : "OPAQUE";
            if ("OPAQUE" !== Qs && "MASK" !== Qs && "BLEND" !== Qs) return ls;
            const fs = null === (CQ = Ts.pbrMetallicRoughness) || void 0 === CQ ? void 0 : CQ.baseColorTexture;
            if (fs) {
              var kQ, hQ, ZQ, LQ, dQ;
              const Qs = null !== (kQ = ss.extensionsUsed) && void 0 !== kQ && kQ.includes("KHR_texture_transform") ? null === (hQ = fs.extensions) || void 0 === hQ ? void 0 : hQ.KHR_texture_transform : void 0;
              if (0 !== (null !== (ZQ = fs.texCoord) && void 0 !== ZQ ? ZQ : 0) || 0 !== (null !== (LQ = null === Qs || void 0 === Qs ? void 0 : Qs.texCoord) && void 0 !== LQ ? LQ : 0)) return "uses a second UV set";
              const Ts = TQ[fs.index];
              if (!Ts || !es(Ts.source, wQ.length) || void 0 !== Ts.sampler && !es(Ts.sampler, null === (dQ = ss.samplers) || void 0 === dQ ? void 0 : dQ.length)) return ls
            }
          }
          for (const Ts of wQ) {
            if (void 0 !== Ts.uri) return Fs;
            if (void 0 === Ts.bufferView) return ls;
            const fs = Ls(ss, Qs, Ts.bufferView);
            if (!fs) return ls;
            if ("image/png" !== Ts.mimeType) {
              var tQ, JQ, rQ;
              return `has ${hs(null!==(tQ=null!==(JQ={"image/jpeg":"JPEG","image/webp":"WebP","image/ktx2":"KTX2"}[null!==(rQ=Ts.mimeType)&&void 0!==rQ?rQ:""])&&void 0!==JQ?JQ:Ts.mimeType)&&void 0!==tQ?tQ:"untyped")} image`
            }
            if (!ks(fs)) return `has ${hs(Cs(fs))} image`;
            const Ds = new DataView(fs.buffer, fs.byteOffset, fs.byteLength),
              Ks = Ds.getUint32(16),
              vs = Ds.getUint32(20);
            if (Ks > ws.imageSide || vs > ws.imageSide) return `has a ${Ks} \xd7 ${vs} image (the limit is ${ws.imageSide})`
          }
          return null
        }(ss, Qs)
      } catch {
        return ls
      }
    }

    function us(ss) {
      const Qs = ts(ss.byteLength);
      if (Qs) return Qs;
      try {
        const {
          json: Qs,
          bin: fs
        } = (0, Ts.w)(ss);
        return rs(Qs, fs)
      } catch (fs) {
        if (fs instanceof Ts.l) return fs.reason;
        throw fs
      }
    }
  },
  35892: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Os,
      f: () => Bs,
      g: () => Ms,
      i: () => Ks,
      l: () => Ds,
      n: () => As,
      p: () => Hs,
      r: () => as,
      t: () => ls,
      w: () => Us
    });
    const Ts = 1179937895,
      ws = 1313821514;
    class Ds extends Error {
      constructor(ss) {
        super(`GLB refused: it ${ss}`), this.reason = ss, this.name = "GlbRefused"
      }
    }
    class Ks extends Error {
      constructor(ss) {
        super(ss), this.name = "GlbError"
      }
    }

    function ls(ss) {
      return Reflect.get(ss, "scene")
    }
    const Fs = 5130562,
      vs = "is not a binary glTF 2.0 file";

    function Us(ss) {
      var Qs;
      const fs = ss instanceof Uint8Array ? ss : new Uint8Array(ss),
        Ks = function(ss) {
          const Qs = new DataView(ss.buffer, ss.byteOffset, ss.byteLength);
          if (ss.byteLength < 20 || Qs.getUint32(0, !0) !== Ts || 2 !== Qs.getUint32(4, !0)) return null;
          const fs = Math.min(Qs.getUint32(8, !0), ss.byteLength),
            Ds = Qs.getUint32(12, !0);
          if (Qs.getUint32(16, !0) !== ws || 20 + Ds > fs) return null;
          let Ks;
          try {
            Ks = JSON.parse((new TextDecoder).decode(ss.subarray(20, 20 + Ds)))
          } catch {
            return null
          }
          return "object" === typeof Ks && null !== Ks ? {
            json: Ks,
            jsonEnd: 20 + Ds,
            length: fs
          } : null
        }(fs);
      if (null === Ks) throw new Ds(vs);
      const ls = Ks.json,
        {
          jsonEnd: Us,
          length: Hs
        } = Ks,
        as = new DataView(fs.buffer, fs.byteOffset, fs.byteLength);
      let Bs = -1,
        Os = 0;
      for (let Ts = Us; Ts < Hs;) {
        if (Ts + 8 > Hs) throw new Ds(vs);
        const ss = as.getUint32(Ts, !0),
          Qs = as.getUint32(Ts + 4, !0);
        if (Ts + 8 + ss > Hs || Qs === ws || Qs === Fs && -1 !== Bs) throw new Ds(vs);
        Qs === Fs && (Bs = Ts + 8, Os = ss), Ts += 8 + ss
      }
      let As = null;
      const Ms = null === (Qs = ls.buffers) || void 0 === Qs ? void 0 : Qs[0];
      if (-1 !== Bs && Ms && void 0 === Ms.uri) {
        if (!(Ms.byteLength >= 0) || Ms.byteLength > Os) throw new Ds(vs);
        As = new Uint8Array(fs.buffer, fs.byteOffset + Bs, Ms.byteLength)
      }
      return {
        json: ls,
        bin: As,
        fileBytes: fs.byteLength
      }
    }

    function Hs(ss) {
      const Qs = ss.slice(ss.indexOf(",") + 1),
        fs = Uint8Array.fromBase64;
      if (fs) return fs(Qs).buffer;
      const Ts = atob(Qs),
        ws = new Uint8Array(Ts.length);
      for (let Ds = 0; Ds < Ts.length; Ds++) ws[Ds] = Ts.charCodeAt(Ds);
      return ws.buffer
    }
    async function as(ss) {
      if (ss.startsWith("data:")) return Hs(ss);
      const Qs = await fetch(ss);
      if (!Qs.ok) throw new Ks(`fetching ${ss} failed: ${Qs.status} ${Qs.statusText}`);
      return await Qs.arrayBuffer()
    }
    const Bs = {
        5120: "i8",
        5121: "u8",
        5122: "i16",
        5123: "u16",
        5125: "u32",
        5126: "f32"
      },
      Os = {
        5120: 1,
        5121: 1,
        5122: 2,
        5123: 2,
        5125: 4,
        5126: 4
      },
      As = {
        SCALAR: 1,
        VEC2: 2,
        VEC3: 3,
        VEC4: 4,
        MAT2: 4,
        MAT3: 9,
        MAT4: 16
      },
      Ms = [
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