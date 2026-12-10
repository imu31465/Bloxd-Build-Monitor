export const id = 267;
export const ids = [267];
export const modules = {
  37553: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Hs,
      h: () => Bs,
      j: () => es
    });
    var us = Gs(37560);
    const ns = {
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
      cs = {
        items: 1024,
        perFile: 1024,
        surfaces: 256,
        few: 64,
        bounds: 16,
        attributeMembers: 32
      },
      Es = 1048576,
      Ks = "is not a binary glTF 2.0 file",
      bs = "loads data from outside the file",
      os = new Set(["KHR_draco_mesh_compression", "KHR_materials_unlit", "KHR_texture_transform", "KHR_materials_specular", "KHR_materials_ior", "KHR_materials_anisotropy"]),
      Zs = {
        POSITION: "VEC3",
        NORMAL: "VEC3",
        TEXCOORD_0: "VEC2",
        COLOR_0: "VEC4"
      },
      Us = {
        type: "VEC2",
        componentTypes: [5126, 5121, 5123]
      },
      Ps = {
        TANGENT: {
          type: "VEC4",
          componentTypes: [5126]
        },
        TEXCOORD_1: Us,
        TEXCOORD_2: Us,
        TEXCOORD_3: Us,
        TEXCOORD_4: Us,
        TEXCOORD_5: Us
      },
      xs = new Set(us.l.map((ss => {
        let [ws] = ss;
        return ws
      }))),
      qs = {
        1: "line",
        2: "line loop",
        3: "line strip",
        5: "triangle strip",
        6: "triangle fan"
      },
      ks = 5126;

    function Qs(ss) {
      return ss.toLocaleString("en-US")
    }

    function Ms(ss, ws, Gs) {
      return ss > ws ? `has ${Qs(ss)} ${Gs} (the limit is ${Qs(ws)})` : null
    }

    function ls(ss, ws) {
      return Number.isInteger(ss) && ss >= 0 && ss < (null !== ws && void 0 !== ws ? ws : 0)
    }

    function Cs(ss) {
      return Number.isInteger(ss) && ss >= 0
    }

    function ms(ss, ws) {
      return void 0 !== ss && (!Array.isArray(ss) || ss.length > ws)
    }

    function gs(ss, ws) {
      return "object" === typeof ss && null !== ss && Object.keys(ss).length > ws
    }

    function rs(ss) {
      var ws;
      return `${ss.normalized?"normalized ":""}${null!==(ws=us.h[ss.componentType])&&void 0!==ws?ws:ss.componentType} ${ss.type}`
    }

    function Ds(ss) {
      const ws = ws => {
        var Gs;
        return null !== (Gs = ss[ws]) && void 0 !== Gs ? Gs : -1
      };
      return 255 === ws(0) && 216 === ws(1) ? "JPEG" : 82 === ws(0) && 73 === ws(1) && 87 === ws(8) && 69 === ws(9) ? "WebP" : 171 === ws(0) && 75 === ws(1) && 84 === ws(2) && 88 === ws(3) ? "KTX2" : "non-PNG"
    }

    function ys(ss) {
      return ss.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((ws, Gs) => ss[Gs] === ws)) && 73 === ss[12] && 72 === ss[13] && 68 === ss[14] && 82 === ss[15]
    }

    function Fs(ss) {
      return /^[aeiou]/i.test(ss) ? `an ${ss}` : `a ${ss}`
    }

    function zs(ss) {
      const ws = ss.byteStride;
      return void 0 === ws || Number.isInteger(ws) && ws >= 4 && ws <= 252 && ws % 4 === 0
    }

    function Os(ss, ws, Gs) {
      var us, ns;
      const cs = null === (us = ss.bufferViews) || void 0 === us ? void 0 : us[Gs];
      if (!cs || !ws || 0 !== cs.buffer) return null;
      const Es = null !== (ns = cs.byteOffset) && void 0 !== ns ? ns : 0;
      return !Cs(Es) || !Cs(cs.byteLength) || Es + cs.byteLength > ws.byteLength ? null : ws.subarray(Es, Es + cs.byteLength)
    }

    function Is(ss, ws) {
      var Gs, ns, cs;
      const Es = us.x[ws.type],
        Ks = us.e[ws.componentType];
      if (!Es || !Ks || !Number.isInteger(ws.count) || ws.count < 0) return !1;
      if (void 0 === ws.bufferView) return !0;
      const bs = null === (Gs = ss.bufferViews) || void 0 === Gs ? void 0 : Gs[ws.bufferView],
        os = null !== (ns = ws.byteOffset) && void 0 !== ns ? ns : 0;
      if (!bs || !Cs(os) || os % Ks !== 0) return !1;
      const Zs = Es * Ks,
        Us = null !== (cs = bs.byteStride) && void 0 !== cs ? cs : Zs;
      if (Us < Zs) return !1;
      return (0 === ws.count ? 0 : os + Us * (ws.count - 1) + Zs) <= bs.byteLength
    }

    function es(ss) {
      return ss > ns.fileBytes ? `is ${(ss/Es).toFixed(1)} MiB (the limit is ${ns.fileBytes/Es} MiB)` : null
    }

    function Bs(ss, ws) {
      try {
        return function(ss, ws) {
          var Gs, Es, Us, Qs, Cs, es, Bs, Hs, Ts, hs, Ss, ts, Rs, Ws, Vs, Ls, ps;
          const vs = Array.isArray(ss.extensionsUsed) && ss.extensionsUsed.includes("KHR_draco_mesh_compression");
          if (function(ss, ws) {
              var Gs, us;
              const {
                items: ns,
                perFile: Es,
                surfaces: Ks,
                few: bs,
                bounds: os,
                attributeMembers: Zs
              } = cs;
              if (ms(ss.extensionsRequired, bs) || ms(ss.animations, 1 / 0) || ms(ss.skins, 1 / 0)) return !0;
              if (null !== (Gs = ss.animations) && void 0 !== Gs && Gs.length || null !== (us = ss.skins) && void 0 !== us && us.length) return !1;
              if ([
                  [ss.buffers, bs],
                  [ss.scenes, bs],
                  [ss.bufferViews, ns],
                  [ss.accessors, ns],
                  [ss.nodes, ns],
                  [ss.meshes, ns],
                  [ss.materials, Ks],
                  [ss.textures, Ks],
                  [ss.samplers, Ks],
                  [ss.images, Ks]
                ].some((ss => {
                  let [ws, Gs] = ss;
                  return ms(ws, Gs)
                }))) return !0;
              for (const cs of null !== (Us = ss.accessors) && void 0 !== Us ? Us : []) {
                var Us, Ps, xs;
                if (Number.isInteger(cs.count) && (!Number.isSafeInteger(cs.count) || Object.is(cs.count, -0)) || ms(null !== (Ps = cs.min) && void 0 !== Ps ? Ps : void 0, os) || ms(null !== (xs = cs.max) && void 0 !== xs ? xs : void 0, os)) return !0
              }
              for (const cs of null !== (qs = ss.scenes) && void 0 !== qs ? qs : []) {
                var qs;
                if (ms(cs.nodes, ns)) return !0
              }
              let ks = 0;
              for (const cs of null !== (Qs = ss.nodes) && void 0 !== Qs ? Qs : []) {
                var Qs, Ms, ls;
                if (ms(cs.children, Es)) return !0;
                ks += null !== (Ms = null === (ls = cs.children) || void 0 === ls ? void 0 : ls.length) && void 0 !== Ms ? Ms : 0
              }
              if (ks > Es) return !0;
              let Cs = 0;
              for (const cs of null !== (rs = ss.meshes) && void 0 !== rs ? rs : []) {
                var rs;
                if (!Array.isArray(cs.primitives)) return !0;
                if (Cs += cs.primitives.length, Cs > Es) return !0;
                for (const ss of cs.primitives) {
                  var Ds;
                  const Gs = ws ? null === (Ds = ss.extensions) || void 0 === Ds ? void 0 : Ds.KHR_draco_mesh_compression : void 0;
                  if (gs(ss.attributes, Zs) || gs(null === Gs || void 0 === Gs ? void 0 : Gs.attributes, Zs)) return !0
                }
              }
              return !1
            }(ss, vs)) return Ks;
          const Ys = null === (Gs = ss.asset) || void 0 === Gs ? void 0 : Gs.version;
          if ("string" !== typeof Ys || !/^2\.\d+/.test(Ys)) return `uses glTF version ${null!==Ys&&void 0!==Ys?Ys:"(none)"}`;
          const as = null === (Es = ss.asset) || void 0 === Es ? void 0 : Es.minVersion;
          if (void 0 !== as && "2.0" !== as) return `uses glTF version ${as}`;
          for (const us of null !== (fs = ss.extensionsRequired) && void 0 !== fs ? fs : []) {
            var fs;
            if (!os.has(us)) return `requires the glTF extension ${us}`
          }
          if (null !== (Us = ss.animations) && void 0 !== Us && Us.length) return "has animations";
          if (null !== (Qs = ss.skins) && void 0 !== Qs && Qs.length) return "uses skins";
          const Ns = null !== (Cs = ss.buffers) && void 0 !== Cs ? Cs : [];
          for (const [us, ns] of Ns.entries()) {
            if (void 0 !== ns.uri) return bs;
            if (us > 0 || !ws) return Ks
          }
          for (const [us, ns] of(null !== (Xs = ss.bufferViews) && void 0 !== Xs ? Xs : []).entries()) {
            var Xs;
            if (!Os(ss, ws, us) || !zs(ns)) return Ks
          }
          const As = null !== (es = ss.accessors) && void 0 !== es ? es : [];
          for (const us of As) {
            if (void 0 !== us.sparse) return "uses sparse accessors";
            const ws = Number.isInteger(us.count) ? Ms(us.count, ns.accessorElements, "elements in an accessor") : null;
            if (ws) return ws;
            if (!Is(ss, us)) return Ks
          }
          const ds = null !== (Bs = ss.scenes) && void 0 !== Bs ? Bs : [];
          if (1 !== ds.length) return `has ${ds.length} scenes`;
          const is = (0, us.F)(ss);
          if (void 0 !== is && 0 !== is) return Ks;
          const sw = null !== (Hs = ss.nodes) && void 0 !== Hs ? Hs : [],
            ww = null !== (Ts = ss.meshes) && void 0 !== Ts ? Ts : [],
            Gw = null !== (hs = ss.materials) && void 0 !== hs ? hs : [],
            uw = null !== (Ss = ss.textures) && void 0 !== Ss ? Ss : [],
            nw = null !== (ts = ss.images) && void 0 !== ts ? ts : [],
            Ew = null !== (Rs = null !== (Ws = null !== (Vs = Ms(sw.length, ns.nodes, "nodes")) && void 0 !== Vs ? Vs : Ms(ww.length, ns.meshes, "meshes")) && void 0 !== Ws ? Ws : Ms(Gw.length, ns.materials, "materials")) && void 0 !== Rs ? Rs : Ms(nw.length, ns.images, "images");
          if (Ew) return Ew;
          const Jw = new Set;
          for (const us of sw)
            for (const ss of null !== (Kw = us.children) && void 0 !== Kw ? Kw : []) {
              var Kw;
              if (!ls(ss, sw.length) || Jw.has(ss)) return Ks;
              Jw.add(ss)
            }
          const jw = new Set,
            bw = ss => {
              var ws;
              return !jw.has(ss) && (jw.add(ss), (null !== (ws = sw[ss].children) && void 0 !== ws ? ws : []).every(bw))
            };
          for (const us of null !== (ow = ds[0].nodes) && void 0 !== ow ? ow : []) {
            var ow;
            if (!ls(us, sw.length) || Jw.has(us) || !bw(us)) return Ks
          }
          for (const us of sw) {
            if (void 0 !== us.matrix) return "uses node matrices";
            if (void 0 !== us.skin) return "uses skins";
            if (void 0 !== us.weights) return "uses morph targets";
            if (void 0 !== us.mesh && !ls(us.mesh, ww.length)) return Ks;
            const ss = [
              [us.translation, 3],
              [us.rotation, 4],
              [us.scale, 3]
            ];
            for (const [ws, Gs] of ss)
              if (void 0 !== ws && (!Array.isArray(ws) || ws.length !== Gs || !ws.every((ss => Number.isFinite(ss))))) return Ks
          }
          let Zw = -1,
            Uw = 0,
            Pw = 0,
            xw = null;
          for (const ns of ww) {
            if (void 0 !== ns.weights) return "uses morph targets";
            if (0 === ns.primitives.length) return Ks;
            for (const Gs of ns.primitives) {
              var qw, kw;
              const ns = null !== (qw = Gs.mode) && void 0 !== qw ? qw : 4;
              var Qw;
              if (4 !== ns && 0 !== ns) return `uses ${null!==(Qw=qs[ns])&&void 0!==Qw?Qw:`mode ${ns}`} primitives`;
              if (void 0 !== Gs.targets) return "uses morph targets";
              if (void 0 !== Gs.material && !ls(Gs.material, Gw.length)) return Ks;
              const cs = vs ? null === (kw = Gs.extensions) || void 0 === kw ? void 0 : kw.KHR_draco_mesh_compression : void 0;
              if (cs) {
                if (4 !== ns) return "uses Draco-compressed points";
                if (!Os(ss, ws, cs.bufferView) || "object" !== typeof cs.attributes) return Ks
              }
              const Es = Gs.attributes;
              if ("object" !== typeof Es || null === Es) return Ks;
              if (void 0 === Es.POSITION) return "has a primitive with no positions";
              if (!ls(Es.POSITION, As.length)) return Ks;
              const bs = As[Es.POSITION].count;
              for (const [ss, ws] of Object.entries(Es)) {
                if (!ls(ws, As.length)) return Ks;
                if (/^(JOINTS|WEIGHTS)_\d+$/.test(ss)) return "uses skins";
                const Gs = As[ws],
                  us = Zs[ss];
                if (us && (Gs.componentType !== ks || Gs.normalized || Gs.type !== us)) return `stores ${ss} as ${rs(Gs)}`;
                const ns = Ps[ss];
                if (ns && (Gs.type !== ns.type || !ns.componentTypes.includes(Gs.componentType) || Gs.componentType === ks === !!Gs.normalized)) return `stores ${ss} as ${rs(Gs)}`;
                if (xs.has(ss) && Gs.count !== bs) return "has vertex attributes of different lengths"
              }
              if (cs) {
                if (void 0 === Gs.indices) return Ks;
                for (const ws in cs.attributes)
                  if (xs.has(ws) && void 0 === Es[ws]) return Ks;
                if (void 0 === cs.attributes.POSITION) return Ks;
                const ss = ls(Gs.indices, As.length) ? As[Gs.indices].count : -1;
                if (0 === ss) return Ks;
                if (-1 === Zw) Zw = cs.bufferView, Uw = bs, Pw = ss;
                else {
                  xw ??= new Map([
                    [Zw, [Uw, Pw]]
                  ]);
                  const ws = xw.get(cs.bufferView);
                  if (ws && (ws[0] !== bs || ws[1] !== ss)) return Ks;
                  xw.set(cs.bufferView, null !== ws && void 0 !== ws ? ws : [bs, ss])
                }
              }
              let os = bs;
              if (void 0 !== Gs.indices) {
                if (!ls(Gs.indices, As.length)) return Ks;
                const ss = As[Gs.indices];
                if ("SCALAR" !== ss.type) return Ks;
                if (5121 === ss.componentType) return "uses 8-bit indices";
                var Mw;
                if (5123 !== ss.componentType && 5125 !== ss.componentType) return `stores indices as ${null!==(Mw=us.h[ss.componentType])&&void 0!==Mw?Mw:ss.componentType}`;
                if (!cs && void 0 === ss.bufferView) return Ks;
                os = ss.count
              }
              if (4 === ns && os % 3 !== 0) return Ks
            }
          }
          let lw = 0,
            Cw = 0,
            mw = 0;
          for (let us = 0; us < sw.length; us++) {
            const ss = sw[us].mesh;
            if (void 0 !== ss && jw.has(us))
              for (const ws of ww[ss].primitives) mw++, lw += As[ws.attributes.POSITION].count, void 0 !== ws.indices && (Cw += As[ws.indices].count)
          }
          const gw = null !== (Ls = null !== (ps = Ms(lw, ns.vertices, "vertices")) && void 0 !== ps ? ps : Ms(Cw, ns.indices, "indices")) && void 0 !== Ls ? Ls : Ms(mw, ns.primitives, "primitives");
          if (gw) return gw;
          for (const us of Gw) {
            var rw, Dw;
            if (void 0 !== us.emissiveTexture) return "uses an emissive texture";
            const ws = null !== (rw = us.alphaMode) && void 0 !== rw ? rw : "OPAQUE";
            if ("OPAQUE" !== ws && "MASK" !== ws && "BLEND" !== ws) return Ks;
            const Gs = null === (Dw = us.pbrMetallicRoughness) || void 0 === Dw ? void 0 : Dw.baseColorTexture;
            if (Gs) {
              var yw, Fw, zw, Ow, Iw;
              const ws = null !== (yw = ss.extensionsUsed) && void 0 !== yw && yw.includes("KHR_texture_transform") ? null === (Fw = Gs.extensions) || void 0 === Fw ? void 0 : Fw.KHR_texture_transform : void 0;
              if (0 !== (null !== (zw = Gs.texCoord) && void 0 !== zw ? zw : 0) || 0 !== (null !== (Ow = null === ws || void 0 === ws ? void 0 : ws.texCoord) && void 0 !== Ow ? Ow : 0)) return "uses a second UV set";
              const us = uw[Gs.index];
              if (!us || !ls(us.source, nw.length) || void 0 !== us.sampler && !ls(us.sampler, null === (Iw = ss.samplers) || void 0 === Iw ? void 0 : Iw.length)) return Ks
            }
          }
          for (const us of nw) {
            if (void 0 !== us.uri) return bs;
            if (void 0 === us.bufferView) return Ks;
            const Gs = Os(ss, ws, us.bufferView);
            if (!Gs) return Ks;
            if ("image/png" !== us.mimeType) {
              var ew, Bw, Hw;
              return `has ${Fs(null!==(ew=null!==(Bw={"image/jpeg":"JPEG","image/webp":"WebP","image/ktx2":"KTX2"}[null!==(Hw=us.mimeType)&&void 0!==Hw?Hw:""])&&void 0!==Bw?Bw:us.mimeType)&&void 0!==ew?ew:"untyped")} image`
            }
            if (!ys(Gs)) return `has ${Fs(Ds(Gs))} image`;
            const cs = new DataView(Gs.buffer, Gs.byteOffset, Gs.byteLength),
              Es = cs.getUint32(16),
              os = cs.getUint32(20);
            if (Es > ns.imageSide || os > ns.imageSide) return `has a ${Es} \xd7 ${os} image (the limit is ${ns.imageSide})`
          }
          return null
        }(ss, ws)
      } catch {
        return Ks
      }
    }

    function Hs(ss) {
      const ws = es(ss.byteLength);
      if (ws) return ws;
      try {
        const {
          json: ws,
          bin: Gs
        } = (0, us.H)(ss);
        return Bs(ws, Gs)
      } catch (Gs) {
        if (Gs instanceof us.v) return Gs.reason;
        throw Gs
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);