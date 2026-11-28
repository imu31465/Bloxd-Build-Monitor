export const id = 234;
export const ids = [234];
export const modules = {
  35564: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => st,
      i: () => ct,
      j: () => Ht
    });
    var dt = bt(35573);
    const qt = {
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
      Kt = {
        items: 1024,
        perFile: 1024,
        surfaces: 256,
        few: 64,
        bounds: 16,
        attributeMembers: 32
      },
      Wt = 1048576,
      Dt = "is not a binary glTF 2.0 file",
      Qt = "loads data from outside the file",
      Ct = new Set(["KHR_draco_mesh_compression", "KHR_materials_unlit", "KHR_texture_transform", "KHR_materials_specular", "KHR_materials_ior", "KHR_materials_anisotropy"]),
      Jt = {
        POSITION: "VEC3",
        NORMAL: "VEC3",
        TEXCOORD_0: "VEC2",
        COLOR_0: "VEC4"
      },
      Vt = {
        type: "VEC2",
        componentTypes: [5126, 5121, 5123]
      },
      pt = {
        TANGENT: {
          type: "VEC4",
          componentTypes: [5126]
        },
        TEXCOORD_1: Vt,
        TEXCOORD_2: Vt,
        TEXCOORD_3: Vt,
        TEXCOORD_4: Vt,
        TEXCOORD_5: Vt
      },
      It = new Set(dt.h.map((tt => {
        let [jt] = tt;
        return jt
      }))),
      Tt = {
        1: "line",
        2: "line loop",
        3: "line strip",
        5: "triangle strip",
        6: "triangle fan"
      },
      nt = 5126;

    function ot(tt) {
      return tt.toLocaleString("en-US")
    }

    function rt(tt, jt, bt) {
      return tt > jt ? `has ${ot(tt)} ${bt} (the limit is ${ot(jt)})` : null
    }

    function it(tt, jt) {
      return Number.isInteger(tt) && tt >= 0 && tt < (null !== jt && void 0 !== jt ? jt : 0)
    }

    function Rt(tt) {
      return Number.isInteger(tt) && tt >= 0
    }

    function zt(tt, jt) {
      return void 0 !== tt && (!Array.isArray(tt) || tt.length > jt)
    }

    function lt(tt, jt) {
      return "object" === typeof tt && null !== tt && Object.keys(tt).length > jt
    }

    function Bt(tt) {
      var jt;
      return `${tt.normalized?"normalized ":""}${null!==(jt=dt.f[tt.componentType])&&void 0!==jt?jt:tt.componentType} ${tt.type}`
    }

    function Yt(tt) {
      const jt = jt => {
        var bt;
        return null !== (bt = tt[jt]) && void 0 !== bt ? bt : -1
      };
      return 255 === jt(0) && 216 === jt(1) ? "JPEG" : 82 === jt(0) && 73 === jt(1) && 87 === jt(8) && 69 === jt(9) ? "WebP" : 171 === jt(0) && 75 === jt(1) && 84 === jt(2) && 88 === jt(3) ? "KTX2" : "non-PNG"
    }

    function Nt(tt) {
      return tt.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((jt, bt) => tt[bt] === jt)) && 73 === tt[12] && 72 === tt[13] && 68 === tt[14] && 82 === tt[15]
    }

    function vt(tt) {
      return /^[aeiou]/i.test(tt) ? `an ${tt}` : `a ${tt}`
    }

    function Ot(tt) {
      const jt = tt.byteStride;
      return void 0 === jt || Number.isInteger(jt) && jt >= 4 && jt <= 252 && jt % 4 === 0
    }

    function St(tt, jt, bt) {
      var dt, qt;
      const Kt = null === (dt = tt.bufferViews) || void 0 === dt ? void 0 : dt[bt];
      if (!Kt || !jt || 0 !== Kt.buffer) return null;
      const Wt = null !== (qt = Kt.byteOffset) && void 0 !== qt ? qt : 0;
      return !Rt(Wt) || !Rt(Kt.byteLength) || Wt + Kt.byteLength > jt.byteLength ? null : jt.subarray(Wt, Wt + Kt.byteLength)
    }

    function Mt(tt, jt) {
      var bt, qt, Kt;
      const Wt = dt.s[jt.type],
        Dt = dt.c[jt.componentType];
      if (!Wt || !Dt || !Number.isInteger(jt.count) || jt.count < 0) return !1;
      if (void 0 === jt.bufferView) return !0;
      const Qt = null === (bt = tt.bufferViews) || void 0 === bt ? void 0 : bt[jt.bufferView],
        Ct = null !== (qt = jt.byteOffset) && void 0 !== qt ? qt : 0;
      if (!Qt || !Rt(Ct) || Ct % Dt !== 0) return !1;
      const Jt = Wt * Dt,
        Vt = null !== (Kt = Qt.byteStride) && void 0 !== Kt ? Kt : Jt;
      if (Vt < Jt) return !1;
      return (0 === jt.count ? 0 : Ct + Vt * (jt.count - 1) + Jt) <= Qt.byteLength
    }

    function Ht(tt) {
      return tt > qt.fileBytes ? `is ${(tt/Wt).toFixed(1)} MiB (the limit is ${qt.fileBytes/Wt} MiB)` : null
    }

    function ct(tt, jt) {
      try {
        return function(tt, jt) {
          var bt, Wt, Vt, ot, Rt, Ht, ct, st, mt, et, Ut, Gt, xt, ht, Zt, Pt, ut;
          const gt = Array.isArray(tt.extensionsUsed) && tt.extensionsUsed.includes("KHR_draco_mesh_compression");
          if (function(tt, jt) {
              var bt, dt;
              const {
                items: qt,
                perFile: Wt,
                surfaces: Dt,
                few: Qt,
                bounds: Ct,
                attributeMembers: Jt
              } = Kt;
              if (zt(tt.extensionsRequired, Qt) || zt(tt.animations, 1 / 0) || zt(tt.skins, 1 / 0)) return !0;
              if (null !== (bt = tt.animations) && void 0 !== bt && bt.length || null !== (dt = tt.skins) && void 0 !== dt && dt.length) return !1;
              if ([
                  [tt.buffers, Qt],
                  [tt.scenes, Qt],
                  [tt.bufferViews, qt],
                  [tt.accessors, qt],
                  [tt.nodes, qt],
                  [tt.meshes, qt],
                  [tt.materials, Dt],
                  [tt.textures, Dt],
                  [tt.samplers, Dt],
                  [tt.images, Dt]
                ].some((tt => {
                  let [jt, bt] = tt;
                  return zt(jt, bt)
                }))) return !0;
              for (const Kt of null !== (Vt = tt.accessors) && void 0 !== Vt ? Vt : []) {
                var Vt, pt, It;
                if (Number.isInteger(Kt.count) && (!Number.isSafeInteger(Kt.count) || Object.is(Kt.count, -0)) || zt(null !== (pt = Kt.min) && void 0 !== pt ? pt : void 0, Ct) || zt(null !== (It = Kt.max) && void 0 !== It ? It : void 0, Ct)) return !0
              }
              for (const Kt of null !== (Tt = tt.scenes) && void 0 !== Tt ? Tt : []) {
                var Tt;
                if (zt(Kt.nodes, qt)) return !0
              }
              let nt = 0;
              for (const Kt of null !== (ot = tt.nodes) && void 0 !== ot ? ot : []) {
                var ot, rt, it;
                if (zt(Kt.children, Wt)) return !0;
                nt += null !== (rt = null === (it = Kt.children) || void 0 === it ? void 0 : it.length) && void 0 !== rt ? rt : 0
              }
              if (nt > Wt) return !0;
              let Rt = 0;
              for (const Kt of null !== (Bt = tt.meshes) && void 0 !== Bt ? Bt : []) {
                var Bt;
                if (!Array.isArray(Kt.primitives)) return !0;
                if (Rt += Kt.primitives.length, Rt > Wt) return !0;
                for (const tt of Kt.primitives) {
                  var Yt;
                  const bt = jt ? null === (Yt = tt.extensions) || void 0 === Yt ? void 0 : Yt.KHR_draco_mesh_compression : void 0;
                  if (lt(tt.attributes, Jt) || lt(null === bt || void 0 === bt ? void 0 : bt.attributes, Jt)) return !0
                }
              }
              return !1
            }(tt, gt)) return Dt;
          const Xt = null === (bt = tt.asset) || void 0 === bt ? void 0 : bt.version;
          if ("string" !== typeof Xt || !/^2\.\d+/.test(Xt)) return `uses glTF version ${null!==Xt&&void 0!==Xt?Xt:"(none)"}`;
          const Et = null === (Wt = tt.asset) || void 0 === Wt ? void 0 : Wt.minVersion;
          if (void 0 !== Et && "2.0" !== Et) return `uses glTF version ${Et}`;
          for (const dt of null !== (Ft = tt.extensionsRequired) && void 0 !== Ft ? Ft : []) {
            var Ft;
            if (!Ct.has(dt)) return `requires the glTF extension ${dt}`
          }
          if (null !== (Vt = tt.animations) && void 0 !== Vt && Vt.length) return "has animations";
          if (null !== (ot = tt.skins) && void 0 !== ot && ot.length) return "uses skins";
          const yt = null !== (Rt = tt.buffers) && void 0 !== Rt ? Rt : [];
          for (const [dt, qt] of yt.entries()) {
            if (void 0 !== qt.uri) return Qt;
            if (dt > 0 || !jt) return Dt
          }
          for (const [dt, qt] of(null !== (Lt = tt.bufferViews) && void 0 !== Lt ? Lt : []).entries()) {
            var Lt;
            if (!St(tt, jt, dt) || !Ot(qt)) return Dt
          }
          const kt = null !== (Ht = tt.accessors) && void 0 !== Ht ? Ht : [];
          for (const dt of kt) {
            if (void 0 !== dt.sparse) return "uses sparse accessors";
            const jt = Number.isInteger(dt.count) ? rt(dt.count, qt.accessorElements, "elements in an accessor") : null;
            if (jt) return jt;
            if (!Mt(tt, dt)) return Dt
          }
          const ft = null !== (ct = tt.scenes) && void 0 !== ct ? ct : [];
          if (1 !== ft.length) return `has ${ft.length} scenes`;
          const wt = (0, dt.x)(tt);
          if (void 0 !== wt && 0 !== wt) return Dt;
          const At = null !== (st = tt.nodes) && void 0 !== st ? st : [],
            tj = null !== (mt = tt.meshes) && void 0 !== mt ? mt : [],
            jj = null !== (et = tt.materials) && void 0 !== et ? et : [],
            bj = null !== (Ut = tt.textures) && void 0 !== Ut ? Ut : [],
            dj = null !== (Gt = tt.images) && void 0 !== Gt ? Gt : [],
            qj = null !== (xt = null !== (ht = null !== (Zt = rt(At.length, qt.nodes, "nodes")) && void 0 !== Zt ? Zt : rt(tj.length, qt.meshes, "meshes")) && void 0 !== ht ? ht : rt(jj.length, qt.materials, "materials")) && void 0 !== xt ? xt : rt(dj.length, qt.images, "images");
          if (qj) return qj;
          const Kj = new Set;
          for (const dt of At)
            for (const tt of null !== (Wj = dt.children) && void 0 !== Wj ? Wj : []) {
              var Wj;
              if (!it(tt, At.length) || Kj.has(tt)) return Dt;
              Kj.add(tt)
            }
          const Dj = new Set,
            aj = tt => {
              var jt;
              return !Dj.has(tt) && (Dj.add(tt), (null !== (jt = At[tt].children) && void 0 !== jt ? jt : []).every(aj))
            };
          for (const dt of null !== (Qj = ft[0].nodes) && void 0 !== Qj ? Qj : []) {
            var Qj;
            if (!it(dt, At.length) || Kj.has(dt) || !aj(dt)) return Dt
          }
          for (const dt of At) {
            if (void 0 !== dt.matrix) return "uses node matrices";
            if (void 0 !== dt.skin) return "uses skins";
            if (void 0 !== dt.weights) return "uses morph targets";
            if (void 0 !== dt.mesh && !it(dt.mesh, tj.length)) return Dt;
            const tt = [
              [dt.translation, 3],
              [dt.rotation, 4],
              [dt.scale, 3]
            ];
            for (const [jt, bt] of tt)
              if (void 0 !== jt && (!Array.isArray(jt) || jt.length !== bt || !jt.every((tt => Number.isFinite(tt))))) return Dt
          }
          let Cj = -1,
            Jj = 0,
            Vj = 0,
            pj = null;
          for (const qt of tj) {
            if (void 0 !== qt.weights) return "uses morph targets";
            if (0 === qt.primitives.length) return Dt;
            for (const bt of qt.primitives) {
              var Ij, Tj;
              const qt = null !== (Ij = bt.mode) && void 0 !== Ij ? Ij : 4;
              var nj;
              if (4 !== qt && 0 !== qt) return `uses ${null!==(nj=Tt[qt])&&void 0!==nj?nj:`mode ${qt}`} primitives`;
              if (void 0 !== bt.targets) return "uses morph targets";
              if (void 0 !== bt.material && !it(bt.material, jj.length)) return Dt;
              const Kt = gt ? null === (Tj = bt.extensions) || void 0 === Tj ? void 0 : Tj.KHR_draco_mesh_compression : void 0;
              if (Kt) {
                if (4 !== qt) return "uses Draco-compressed points";
                if (!St(tt, jt, Kt.bufferView) || "object" !== typeof Kt.attributes) return Dt
              }
              const Wt = bt.attributes;
              if ("object" !== typeof Wt || null === Wt) return Dt;
              if (void 0 === Wt.POSITION) return "has a primitive with no positions";
              if (!it(Wt.POSITION, kt.length)) return Dt;
              const Qt = kt[Wt.POSITION].count;
              for (const [tt, jt] of Object.entries(Wt)) {
                if (!it(jt, kt.length)) return Dt;
                if (/^(JOINTS|WEIGHTS)_\d+$/.test(tt)) return "uses skins";
                const bt = kt[jt],
                  dt = Jt[tt];
                if (dt && (bt.componentType !== nt || bt.normalized || bt.type !== dt)) return `stores ${tt} as ${Bt(bt)}`;
                const qt = pt[tt];
                if (qt && (bt.type !== qt.type || !qt.componentTypes.includes(bt.componentType) || bt.componentType === nt === !!bt.normalized)) return `stores ${tt} as ${Bt(bt)}`;
                if (It.has(tt) && bt.count !== Qt) return "has vertex attributes of different lengths"
              }
              if (Kt) {
                if (void 0 === bt.indices) return Dt;
                for (const jt in Kt.attributes)
                  if (It.has(jt) && void 0 === Wt[jt]) return Dt;
                if (void 0 === Kt.attributes.POSITION) return Dt;
                const tt = it(bt.indices, kt.length) ? kt[bt.indices].count : -1;
                if (0 === tt) return Dt;
                if (-1 === Cj) Cj = Kt.bufferView, Jj = Qt, Vj = tt;
                else {
                  pj ??= new Map([
                    [Cj, [Jj, Vj]]
                  ]);
                  const jt = pj.get(Kt.bufferView);
                  if (jt && (jt[0] !== Qt || jt[1] !== tt)) return Dt;
                  pj.set(Kt.bufferView, null !== jt && void 0 !== jt ? jt : [Qt, tt])
                }
              }
              let Ct = Qt;
              if (void 0 !== bt.indices) {
                if (!it(bt.indices, kt.length)) return Dt;
                const tt = kt[bt.indices];
                if ("SCALAR" !== tt.type) return Dt;
                if (5121 === tt.componentType) return "uses 8-bit indices";
                var oj;
                if (5123 !== tt.componentType && 5125 !== tt.componentType) return `stores indices as ${null!==(oj=dt.f[tt.componentType])&&void 0!==oj?oj:tt.componentType}`;
                if (!Kt && void 0 === tt.bufferView) return Dt;
                Ct = tt.count
              }
              if (4 === qt && Ct % 3 !== 0) return Dt
            }
          }
          let rj = 0,
            ij = 0,
            Rj = 0;
          for (let dt = 0; dt < At.length; dt++) {
            const tt = At[dt].mesh;
            if (void 0 !== tt && Dj.has(dt))
              for (const jt of tj[tt].primitives) Rj++, rj += kt[jt.attributes.POSITION].count, void 0 !== jt.indices && (ij += kt[jt.indices].count)
          }
          const zj = null !== (Pt = null !== (ut = rt(rj, qt.vertices, "vertices")) && void 0 !== ut ? ut : rt(ij, qt.indices, "indices")) && void 0 !== Pt ? Pt : rt(Rj, qt.primitives, "primitives");
          if (zj) return zj;
          for (const dt of jj) {
            var lj, Bj;
            if (void 0 !== dt.emissiveTexture) return "uses an emissive texture";
            const jt = null !== (lj = dt.alphaMode) && void 0 !== lj ? lj : "OPAQUE";
            if ("OPAQUE" !== jt && "MASK" !== jt && "BLEND" !== jt) return Dt;
            const bt = null === (Bj = dt.pbrMetallicRoughness) || void 0 === Bj ? void 0 : Bj.baseColorTexture;
            if (bt) {
              var Yj, Nj, vj, Oj, Sj;
              const jt = null !== (Yj = tt.extensionsUsed) && void 0 !== Yj && Yj.includes("KHR_texture_transform") ? null === (Nj = bt.extensions) || void 0 === Nj ? void 0 : Nj.KHR_texture_transform : void 0;
              if (0 !== (null !== (vj = bt.texCoord) && void 0 !== vj ? vj : 0) || 0 !== (null !== (Oj = null === jt || void 0 === jt ? void 0 : jt.texCoord) && void 0 !== Oj ? Oj : 0)) return "uses a second UV set";
              const dt = bj[bt.index];
              if (!dt || !it(dt.source, dj.length) || void 0 !== dt.sampler && !it(dt.sampler, null === (Sj = tt.samplers) || void 0 === Sj ? void 0 : Sj.length)) return Dt
            }
          }
          for (const dt of dj) {
            if (void 0 !== dt.uri) return Qt;
            if (void 0 === dt.bufferView) return Dt;
            const bt = St(tt, jt, dt.bufferView);
            if (!bt) return Dt;
            if ("image/png" !== dt.mimeType) {
              var Mj, Hj, cj;
              return `has ${vt(null!==(Mj=null!==(Hj={"image/jpeg":"JPEG","image/webp":"WebP","image/ktx2":"KTX2"}[null!==(cj=dt.mimeType)&&void 0!==cj?cj:""])&&void 0!==Hj?Hj:dt.mimeType)&&void 0!==Mj?Mj:"untyped")} image`
            }
            if (!Nt(bt)) return `has ${vt(Yt(bt))} image`;
            const Kt = new DataView(bt.buffer, bt.byteOffset, bt.byteLength),
              Wt = Kt.getUint32(16),
              Ct = Kt.getUint32(20);
            if (Wt > qt.imageSide || Ct > qt.imageSide) return `has a ${Wt} \xd7 ${Ct} image (the limit is ${qt.imageSide})`
          }
          return null
        }(tt, jt)
      } catch {
        return Dt
      }
    }

    function st(tt) {
      const jt = Ht(tt.byteLength);
      if (jt) return jt;
      try {
        const {
          json: jt,
          bin: bt
        } = (0, dt.A)(tt);
        return ct(jt, bt)
      } catch (bt) {
        if (bt instanceof dt.o) return bt.reason;
        throw bt
      }
    }
  },
  35573: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Tt,
      f: () => It,
      h: () => ot,
      l: () => Wt,
      o: () => Kt,
      s: () => nt,
      t: () => Vt,
      w: () => pt,
      x: () => Dt,
      A: () => Jt
    });
    const dt = 1179937895,
      qt = 1313821514;
    class Kt extends Error {
      constructor(tt) {
        super(`GLB refused: it ${tt}`), this.reason = tt, this.name = "GlbRefused"
      }
    }
    class Wt extends Error {
      constructor(tt) {
        super(tt), this.name = "GlbError"
      }
    }

    function Dt(tt) {
      return Reflect.get(tt, "scene")
    }
    const Qt = 5130562,
      Ct = "is not a binary glTF 2.0 file";

    function Jt(tt) {
      var jt;
      const bt = tt instanceof Uint8Array ? tt : new Uint8Array(tt),
        Wt = function(tt) {
          const jt = new DataView(tt.buffer, tt.byteOffset, tt.byteLength);
          if (tt.byteLength < 20 || jt.getUint32(0, !0) !== dt || 2 !== jt.getUint32(4, !0)) return null;
          const bt = Math.min(jt.getUint32(8, !0), tt.byteLength),
            Kt = jt.getUint32(12, !0);
          if (jt.getUint32(16, !0) !== qt || 20 + Kt > bt) return null;
          let Wt;
          try {
            Wt = JSON.parse((new TextDecoder).decode(tt.subarray(20, 20 + Kt)))
          } catch {
            return null
          }
          return "object" === typeof Wt && null !== Wt ? {
            json: Wt,
            jsonEnd: 20 + Kt,
            length: bt
          } : null
        }(bt);
      if (null === Wt) throw new Kt(Ct);
      const Dt = Wt.json,
        {
          jsonEnd: Jt,
          length: Vt
        } = Wt,
        pt = new DataView(bt.buffer, bt.byteOffset, bt.byteLength);
      let It = -1,
        Tt = 0;
      for (let dt = Jt; dt < Vt;) {
        if (dt + 8 > Vt) throw new Kt(Ct);
        const tt = pt.getUint32(dt, !0),
          jt = pt.getUint32(dt + 4, !0);
        if (dt + 8 + tt > Vt || jt === qt || jt === Qt && -1 !== It) throw new Kt(Ct);
        jt === Qt && (It = dt + 8, Tt = tt), dt += 8 + tt
      }
      let nt = null;
      const ot = null === (jt = Dt.buffers) || void 0 === jt ? void 0 : jt[0];
      if (-1 !== It && ot && void 0 === ot.uri) {
        if (!(ot.byteLength >= 0) || ot.byteLength > Tt) throw new Kt(Ct);
        nt = new Uint8Array(bt.buffer, bt.byteOffset + It, ot.byteLength)
      }
      return {
        json: Dt,
        bin: nt,
        fileBytes: bt.byteLength
      }
    }

    function Vt(tt) {
      const jt = tt.slice(tt.indexOf(",") + 1),
        bt = Uint8Array.fromBase64;
      if (bt) return bt(jt).buffer;
      const dt = atob(jt),
        qt = new Uint8Array(dt.length);
      for (let Kt = 0; Kt < dt.length; Kt++) qt[Kt] = dt.charCodeAt(Kt);
      return qt.buffer
    }
    async function pt(tt) {
      if (tt.startsWith("data:")) return Vt(tt);
      const jt = await fetch(tt);
      if (!jt.ok) throw new Wt(`fetching ${tt} failed: ${jt.status} ${jt.statusText}`);
      return await jt.arrayBuffer()
    }
    const It = {
        5120: "i8",
        5121: "u8",
        5122: "i16",
        5123: "u16",
        5125: "u32",
        5126: "f32"
      },
      Tt = {
        5120: 1,
        5121: 1,
        5122: 2,
        5123: 2,
        5125: 4,
        5126: 4
      },
      nt = {
        SCALAR: 1,
        VEC2: 2,
        VEC3: 3,
        VEC4: 4,
        MAT2: 4,
        MAT3: 9,
        MAT4: 16
      },
      ot = [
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
for (const tt in modules) Object.freeze(modules[tt]);