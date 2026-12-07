export const id = 261;
export const ids = [261];
export const modules = {
  37152: (xx, px, gx) => {
    gx.d(px, {
      b: () => Xx,
      d: () => ex,
      f: () => Bx
    });
    var Zx = gx(37161);
    const Px = {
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
      Ux = {
        items: 1024,
        perFile: 1024,
        surfaces: 256,
        few: 64,
        bounds: 16,
        attributeMembers: 32
      },
      bx = 1048576,
      Fx = "is not a binary glTF 2.0 file",
      fx = "loads data from outside the file",
      zx = new Set(["KHR_draco_mesh_compression", "KHR_materials_unlit", "KHR_texture_transform", "KHR_materials_specular", "KHR_materials_ior", "KHR_materials_anisotropy"]),
      kx = {
        POSITION: "VEC3",
        NORMAL: "VEC3",
        TEXCOORD_0: "VEC2",
        COLOR_0: "VEC4"
      },
      sx = {
        type: "VEC2",
        componentTypes: [5126, 5121, 5123]
      },
      ax = {
        TANGENT: {
          type: "VEC4",
          componentTypes: [5126]
        },
        TEXCOORD_1: sx,
        TEXCOORD_2: sx,
        TEXCOORD_3: sx,
        TEXCOORD_4: sx,
        TEXCOORD_5: sx
      },
      wx = new Set(Zx.f.map((xx => {
        let [px] = xx;
        return px
      }))),
      Nx = {
        1: "line",
        2: "line loop",
        3: "line strip",
        5: "triangle strip",
        6: "triangle fan"
      },
      lx = 5126;

    function Ix(xx) {
      return xx.toLocaleString("en-US")
    }

    function cx(xx, px, gx) {
      return xx > px ? `has ${Ix(xx)} ${gx} (the limit is ${Ix(px)})` : null
    }

    function vx(xx, px) {
      return Number.isInteger(xx) && xx >= 0 && xx < (null !== px && void 0 !== px ? px : 0)
    }

    function dx(xx) {
      return Number.isInteger(xx) && xx >= 0
    }

    function Yx(xx, px) {
      return void 0 !== xx && (!Array.isArray(xx) || xx.length > px)
    }

    function qx(xx, px) {
      return "object" === typeof xx && null !== xx && Object.keys(xx).length > px
    }

    function hx(xx) {
      var px;
      return `${xx.normalized?"normalized ":""}${null!==(px=Zx.e[xx.componentType])&&void 0!==px?px:xx.componentType} ${xx.type}`
    }

    function nx(xx) {
      const px = px => {
        var gx;
        return null !== (gx = xx[px]) && void 0 !== gx ? gx : -1
      };
      return 255 === px(0) && 216 === px(1) ? "JPEG" : 82 === px(0) && 73 === px(1) && 87 === px(8) && 69 === px(9) ? "WebP" : 171 === px(0) && 75 === px(1) && 84 === px(2) && 88 === px(3) ? "KTX2" : "non-PNG"
    }

    function ox(xx) {
      return xx.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((px, gx) => xx[gx] === px)) && 73 === xx[12] && 72 === xx[13] && 68 === xx[14] && 82 === xx[15]
    }

    function Lx(xx) {
      return /^[aeiou]/i.test(xx) ? `an ${xx}` : `a ${xx}`
    }

    function Tx(xx) {
      const px = xx.byteStride;
      return void 0 === px || Number.isInteger(px) && px >= 4 && px <= 252 && px % 4 === 0
    }

    function Cx(xx, px, gx) {
      var Zx, Px;
      const Ux = null === (Zx = xx.bufferViews) || void 0 === Zx ? void 0 : Zx[gx];
      if (!Ux || !px || 0 !== Ux.buffer) return null;
      const bx = null !== (Px = Ux.byteOffset) && void 0 !== Px ? Px : 0;
      return !dx(bx) || !dx(Ux.byteLength) || bx + Ux.byteLength > px.byteLength ? null : px.subarray(bx, bx + Ux.byteLength)
    }

    function Hx(xx, px) {
      var gx, Px, Ux;
      const bx = Zx.n[px.type],
        Fx = Zx.d[px.componentType];
      if (!bx || !Fx || !Number.isInteger(px.count) || px.count < 0) return !1;
      if (void 0 === px.bufferView) return !0;
      const fx = null === (gx = xx.bufferViews) || void 0 === gx ? void 0 : gx[px.bufferView],
        zx = null !== (Px = px.byteOffset) && void 0 !== Px ? Px : 0;
      if (!fx || !dx(zx) || zx % Fx !== 0) return !1;
      const kx = bx * Fx,
        sx = null !== (Ux = fx.byteStride) && void 0 !== Ux ? Ux : kx;
      if (sx < kx) return !1;
      return (0 === px.count ? 0 : zx + sx * (px.count - 1) + kx) <= fx.byteLength
    }

    function Bx(xx) {
      return xx > Px.fileBytes ? `is ${(xx/bx).toFixed(1)} MiB (the limit is ${Px.fileBytes/bx} MiB)` : null
    }

    function ex(xx, px) {
      try {
        return function(xx, px) {
          var gx, bx, sx, Ix, dx, Bx, ex, Xx, yx, Dx, Jx, Qx, Kx, Wx, tx, Ox, Vx;
          const Mx = Array.isArray(xx.extensionsUsed) && xx.extensionsUsed.includes("KHR_draco_mesh_compression");
          if (function(xx, px) {
              var gx, Zx;
              const {
                items: Px,
                perFile: bx,
                surfaces: Fx,
                few: fx,
                bounds: zx,
                attributeMembers: kx
              } = Ux;
              if (Yx(xx.extensionsRequired, fx) || Yx(xx.animations, 1 / 0) || Yx(xx.skins, 1 / 0)) return !0;
              if (null !== (gx = xx.animations) && void 0 !== gx && gx.length || null !== (Zx = xx.skins) && void 0 !== Zx && Zx.length) return !1;
              if ([
                  [xx.buffers, fx],
                  [xx.scenes, fx],
                  [xx.bufferViews, Px],
                  [xx.accessors, Px],
                  [xx.nodes, Px],
                  [xx.meshes, Px],
                  [xx.materials, Fx],
                  [xx.textures, Fx],
                  [xx.samplers, Fx],
                  [xx.images, Fx]
                ].some((xx => {
                  let [px, gx] = xx;
                  return Yx(px, gx)
                }))) return !0;
              for (const Ux of null !== (sx = xx.accessors) && void 0 !== sx ? sx : []) {
                var sx, ax, wx;
                if (Number.isInteger(Ux.count) && (!Number.isSafeInteger(Ux.count) || Object.is(Ux.count, -0)) || Yx(null !== (ax = Ux.min) && void 0 !== ax ? ax : void 0, zx) || Yx(null !== (wx = Ux.max) && void 0 !== wx ? wx : void 0, zx)) return !0
              }
              for (const Ux of null !== (Nx = xx.scenes) && void 0 !== Nx ? Nx : []) {
                var Nx;
                if (Yx(Ux.nodes, Px)) return !0
              }
              let lx = 0;
              for (const Ux of null !== (Ix = xx.nodes) && void 0 !== Ix ? Ix : []) {
                var Ix, cx, vx;
                if (Yx(Ux.children, bx)) return !0;
                lx += null !== (cx = null === (vx = Ux.children) || void 0 === vx ? void 0 : vx.length) && void 0 !== cx ? cx : 0
              }
              if (lx > bx) return !0;
              let dx = 0;
              for (const Ux of null !== (hx = xx.meshes) && void 0 !== hx ? hx : []) {
                var hx;
                if (!Array.isArray(Ux.primitives)) return !0;
                if (dx += Ux.primitives.length, dx > bx) return !0;
                for (const xx of Ux.primitives) {
                  var nx;
                  const gx = px ? null === (nx = xx.extensions) || void 0 === nx ? void 0 : nx.KHR_draco_mesh_compression : void 0;
                  if (qx(xx.attributes, kx) || qx(null === gx || void 0 === gx ? void 0 : gx.attributes, kx)) return !0
                }
              }
              return !1
            }(xx, Mx)) return Fx;
          const Gx = null === (gx = xx.asset) || void 0 === gx ? void 0 : gx.version;
          if ("string" !== typeof Gx || !/^2\.\d+/.test(Gx)) return `uses glTF version ${null!==Gx&&void 0!==Gx?Gx:"(none)"}`;
          const Sx = null === (bx = xx.asset) || void 0 === bx ? void 0 : bx.minVersion;
          if (void 0 !== Sx && "2.0" !== Sx) return `uses glTF version ${Sx}`;
          for (const Zx of null !== (ux = xx.extensionsRequired) && void 0 !== ux ? ux : []) {
            var ux;
            if (!zx.has(Zx)) return `requires the glTF extension ${Zx}`
          }
          if (null !== (sx = xx.animations) && void 0 !== sx && sx.length) return "has animations";
          if (null !== (Ix = xx.skins) && void 0 !== Ix && Ix.length) return "uses skins";
          const ix = null !== (dx = xx.buffers) && void 0 !== dx ? dx : [];
          for (const [Zx, Px] of ix.entries()) {
            if (void 0 !== Px.uri) return fx;
            if (Zx > 0 || !px) return Fx
          }
          for (const [Zx, Px] of(null !== (rx = xx.bufferViews) && void 0 !== rx ? rx : []).entries()) {
            var rx;
            if (!Cx(xx, px, Zx) || !Tx(Px)) return Fx
          }
          const mx = null !== (Bx = xx.accessors) && void 0 !== Bx ? Bx : [];
          for (const Zx of mx) {
            if (void 0 !== Zx.sparse) return "uses sparse accessors";
            const px = Number.isInteger(Zx.count) ? cx(Zx.count, Px.accessorElements, "elements in an accessor") : null;
            if (px) return px;
            if (!Hx(xx, Zx)) return Fx
          }
          const Ex = null !== (ex = xx.scenes) && void 0 !== ex ? ex : [];
          if (1 !== Ex.length) return `has ${Ex.length} scenes`;
          const jx = (0, Zx.t)(xx);
          if (void 0 !== jx && 0 !== jx) return Fx;
          const Rx = null !== (Xx = xx.nodes) && void 0 !== Xx ? Xx : [],
            Ax = null !== (yx = xx.meshes) && void 0 !== yx ? yx : [],
            xp = null !== (Dx = xx.materials) && void 0 !== Dx ? Dx : [],
            pp = null !== (Jx = xx.textures) && void 0 !== Jx ? Jx : [],
            gp = null !== (Qx = xx.images) && void 0 !== Qx ? Qx : [],
            Zp = null !== (Kx = null !== (Wx = null !== (tx = cx(Rx.length, Px.nodes, "nodes")) && void 0 !== tx ? tx : cx(Ax.length, Px.meshes, "meshes")) && void 0 !== Wx ? Wx : cx(xp.length, Px.materials, "materials")) && void 0 !== Kx ? Kx : cx(gp.length, Px.images, "images");
          if (Zp) return Zp;
          const Pp = new Set;
          for (const Zx of Rx)
            for (const xx of null !== (Up = Zx.children) && void 0 !== Up ? Up : []) {
              var Up;
              if (!vx(xx, Rx.length) || Pp.has(xx)) return Fx;
              Pp.add(xx)
            }
          const bp = new Set,
            Fp = xx => {
              var px;
              return !bp.has(xx) && (bp.add(xx), (null !== (px = Rx[xx].children) && void 0 !== px ? px : []).every(Fp))
            };
          for (const Zx of null !== (fp = Ex[0].nodes) && void 0 !== fp ? fp : []) {
            var fp;
            if (!vx(Zx, Rx.length) || Pp.has(Zx) || !Fp(Zx)) return Fx
          }
          for (const Zx of Rx) {
            if (void 0 !== Zx.matrix) return "uses node matrices";
            if (void 0 !== Zx.skin) return "uses skins";
            if (void 0 !== Zx.weights) return "uses morph targets";
            if (void 0 !== Zx.mesh && !vx(Zx.mesh, Ax.length)) return Fx;
            const xx = [
              [Zx.translation, 3],
              [Zx.rotation, 4],
              [Zx.scale, 3]
            ];
            for (const [px, gx] of xx)
              if (void 0 !== px && (!Array.isArray(px) || px.length !== gx || !px.every((xx => Number.isFinite(xx))))) return Fx
          }
          let zp = -1,
            kp = 0,
            sp = 0,
            ap = null;
          for (const Px of Ax) {
            if (void 0 !== Px.weights) return "uses morph targets";
            if (0 === Px.primitives.length) return Fx;
            for (const gx of Px.primitives) {
              var wp, Np;
              const Px = null !== (wp = gx.mode) && void 0 !== wp ? wp : 4;
              var lp;
              if (4 !== Px && 0 !== Px) return `uses ${null!==(lp=Nx[Px])&&void 0!==lp?lp:`mode ${Px}`} primitives`;
              if (void 0 !== gx.targets) return "uses morph targets";
              if (void 0 !== gx.material && !vx(gx.material, xp.length)) return Fx;
              const Ux = Mx ? null === (Np = gx.extensions) || void 0 === Np ? void 0 : Np.KHR_draco_mesh_compression : void 0;
              if (Ux) {
                if (4 !== Px) return "uses Draco-compressed points";
                if (!Cx(xx, px, Ux.bufferView) || "object" !== typeof Ux.attributes) return Fx
              }
              const bx = gx.attributes;
              if ("object" !== typeof bx || null === bx) return Fx;
              if (void 0 === bx.POSITION) return "has a primitive with no positions";
              if (!vx(bx.POSITION, mx.length)) return Fx;
              const fx = mx[bx.POSITION].count;
              for (const [xx, px] of Object.entries(bx)) {
                if (!vx(px, mx.length)) return Fx;
                if (/^(JOINTS|WEIGHTS)_\d+$/.test(xx)) return "uses skins";
                const gx = mx[px],
                  Zx = kx[xx];
                if (Zx && (gx.componentType !== lx || gx.normalized || gx.type !== Zx)) return `stores ${xx} as ${hx(gx)}`;
                const Px = ax[xx];
                if (Px && (gx.type !== Px.type || !Px.componentTypes.includes(gx.componentType) || gx.componentType === lx === !!gx.normalized)) return `stores ${xx} as ${hx(gx)}`;
                if (wx.has(xx) && gx.count !== fx) return "has vertex attributes of different lengths"
              }
              if (Ux) {
                if (void 0 === gx.indices) return Fx;
                for (const px in Ux.attributes)
                  if (wx.has(px) && void 0 === bx[px]) return Fx;
                if (void 0 === Ux.attributes.POSITION) return Fx;
                const xx = vx(gx.indices, mx.length) ? mx[gx.indices].count : -1;
                if (0 === xx) return Fx;
                if (-1 === zp) zp = Ux.bufferView, kp = fx, sp = xx;
                else {
                  ap ??= new Map([
                    [zp, [kp, sp]]
                  ]);
                  const px = ap.get(Ux.bufferView);
                  if (px && (px[0] !== fx || px[1] !== xx)) return Fx;
                  ap.set(Ux.bufferView, null !== px && void 0 !== px ? px : [fx, xx])
                }
              }
              let zx = fx;
              if (void 0 !== gx.indices) {
                if (!vx(gx.indices, mx.length)) return Fx;
                const xx = mx[gx.indices];
                if ("SCALAR" !== xx.type) return Fx;
                if (5121 === xx.componentType) return "uses 8-bit indices";
                var Ip;
                if (5123 !== xx.componentType && 5125 !== xx.componentType) return `stores indices as ${null!==(Ip=Zx.e[xx.componentType])&&void 0!==Ip?Ip:xx.componentType}`;
                if (!Ux && void 0 === xx.bufferView) return Fx;
                zx = xx.count
              }
              if (4 === Px && zx % 3 !== 0) return Fx
            }
          }
          let cp = 0,
            vp = 0,
            dp = 0;
          for (let Zx = 0; Zx < Rx.length; Zx++) {
            const xx = Rx[Zx].mesh;
            if (void 0 !== xx && bp.has(Zx))
              for (const px of Ax[xx].primitives) dp++, cp += mx[px.attributes.POSITION].count, void 0 !== px.indices && (vp += mx[px.indices].count)
          }
          const Yp = null !== (Ox = null !== (Vx = cx(cp, Px.vertices, "vertices")) && void 0 !== Vx ? Vx : cx(vp, Px.indices, "indices")) && void 0 !== Ox ? Ox : cx(dp, Px.primitives, "primitives");
          if (Yp) return Yp;
          for (const Zx of xp) {
            var qp, hp;
            if (void 0 !== Zx.emissiveTexture) return "uses an emissive texture";
            const px = null !== (qp = Zx.alphaMode) && void 0 !== qp ? qp : "OPAQUE";
            if ("OPAQUE" !== px && "MASK" !== px && "BLEND" !== px) return Fx;
            const gx = null === (hp = Zx.pbrMetallicRoughness) || void 0 === hp ? void 0 : hp.baseColorTexture;
            if (gx) {
              var np, op, Lp, Tp, Cp;
              const px = null !== (np = xx.extensionsUsed) && void 0 !== np && np.includes("KHR_texture_transform") ? null === (op = gx.extensions) || void 0 === op ? void 0 : op.KHR_texture_transform : void 0;
              if (0 !== (null !== (Lp = gx.texCoord) && void 0 !== Lp ? Lp : 0) || 0 !== (null !== (Tp = null === px || void 0 === px ? void 0 : px.texCoord) && void 0 !== Tp ? Tp : 0)) return "uses a second UV set";
              const Zx = pp[gx.index];
              if (!Zx || !vx(Zx.source, gp.length) || void 0 !== Zx.sampler && !vx(Zx.sampler, null === (Cp = xx.samplers) || void 0 === Cp ? void 0 : Cp.length)) return Fx
            }
          }
          for (const Zx of gp) {
            if (void 0 !== Zx.uri) return fx;
            if (void 0 === Zx.bufferView) return Fx;
            const gx = Cx(xx, px, Zx.bufferView);
            if (!gx) return Fx;
            if ("image/png" !== Zx.mimeType) {
              var Hp, Bp, ep;
              return `has ${Lx(null!==(Hp=null!==(Bp={"image/jpeg":"JPEG","image/webp":"WebP","image/ktx2":"KTX2"}[null!==(ep=Zx.mimeType)&&void 0!==ep?ep:""])&&void 0!==Bp?Bp:Zx.mimeType)&&void 0!==Hp?Hp:"untyped")} image`
            }
            if (!ox(gx)) return `has ${Lx(nx(gx))} image`;
            const Ux = new DataView(gx.buffer, gx.byteOffset, gx.byteLength),
              bx = Ux.getUint32(16),
              zx = Ux.getUint32(20);
            if (bx > Px.imageSide || zx > Px.imageSide) return `has a ${bx} \xd7 ${zx} image (the limit is ${Px.imageSide})`
          }
          return null
        }(xx, px)
      } catch {
        return Fx
      }
    }

    function Xx(xx) {
      const px = Bx(xx.byteLength);
      if (px) return px;
      try {
        const {
          json: px,
          bin: gx
        } = (0, Zx.w)(xx);
        return ex(px, gx)
      } catch (gx) {
        if (gx instanceof Zx.m) return gx.reason;
        throw gx
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);