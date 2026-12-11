export const id = 274;
export const ids = [274];
export const modules = {
  37709: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Xx,
      g: () => Fx,
      h: () => Dx
    });
    var Kx = Hx(37712);
    const rx = {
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
      vx = {
        items: 1024,
        perFile: 1024,
        surfaces: 256,
        few: 64,
        bounds: 16,
        attributeMembers: 32
      },
      Bx = 1048576,
      ox = "is not a binary glTF 2.0 file",
      fx = "loads data from outside the file",
      cx = new Set(["KHR_draco_mesh_compression", "KHR_materials_unlit", "KHR_texture_transform", "KHR_materials_specular", "KHR_materials_ior", "KHR_materials_anisotropy"]),
      Tx = {
        POSITION: "VEC3",
        NORMAL: "VEC3",
        TEXCOORD_0: "VEC2",
        COLOR_0: "VEC4"
      },
      px = {
        type: "VEC2",
        componentTypes: [5126, 5121, 5123]
      },
      hx = {
        TANGENT: {
          type: "VEC4",
          componentTypes: [5126]
        },
        TEXCOORD_1: px,
        TEXCOORD_2: px,
        TEXCOORD_3: px,
        TEXCOORD_4: px,
        TEXCOORD_5: px
      },
      Px = new Set(Kx.g.map((xx => {
        let [Ex] = xx;
        return Ex
      }))),
      Zx = {
        1: "line",
        2: "line loop",
        3: "line strip",
        5: "triangle strip",
        6: "triangle fan"
      },
      jx = 5126;

    function Yx(xx) {
      return xx.toLocaleString("en-US")
    }

    function Sx(xx, Ex, Hx) {
      return xx > Ex ? `has ${Yx(xx)} ${Hx} (the limit is ${Yx(Ex)})` : null
    }

    function dx(xx, Ex) {
      return Number.isInteger(xx) && xx >= 0 && xx < (null !== Ex && void 0 !== Ex ? Ex : 0)
    }

    function Gx(xx) {
      return Number.isInteger(xx) && xx >= 0
    }

    function ux(xx, Ex) {
      return void 0 !== xx && (!Array.isArray(xx) || xx.length > Ex)
    }

    function ax(xx, Ex) {
      return "object" === typeof xx && null !== xx && Object.keys(xx).length > Ex
    }

    function Rx(xx) {
      var Ex;
      return `${xx.normalized?"normalized ":""}${null!==(Ex=Kx.d[xx.componentType])&&void 0!==Ex?Ex:xx.componentType} ${xx.type}`
    }

    function tx(xx) {
      const Ex = Ex => {
        var Hx;
        return null !== (Hx = xx[Ex]) && void 0 !== Hx ? Hx : -1
      };
      return 255 === Ex(0) && 216 === Ex(1) ? "JPEG" : 82 === Ex(0) && 73 === Ex(1) && 87 === Ex(8) && 69 === Ex(9) ? "WebP" : 171 === Ex(0) && 75 === Ex(1) && 84 === Ex(2) && 88 === Ex(3) ? "KTX2" : "non-PNG"
    }

    function Ax(xx) {
      return xx.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((Ex, Hx) => xx[Hx] === Ex)) && 73 === xx[12] && 72 === xx[13] && 68 === xx[14] && 82 === xx[15]
    }

    function bx(xx) {
      return /^[aeiou]/i.test(xx) ? `an ${xx}` : `a ${xx}`
    }

    function Qx(xx) {
      const Ex = xx.byteStride;
      return void 0 === Ex || Number.isInteger(Ex) && Ex >= 4 && Ex <= 252 && Ex % 4 === 0
    }

    function nx(xx, Ex, Hx) {
      var Kx, rx;
      const vx = null === (Kx = xx.bufferViews) || void 0 === Kx ? void 0 : Kx[Hx];
      if (!vx || !Ex || 0 !== vx.buffer) return null;
      const Bx = null !== (rx = vx.byteOffset) && void 0 !== rx ? rx : 0;
      return !Gx(Bx) || !Gx(vx.byteLength) || Bx + vx.byteLength > Ex.byteLength ? null : Ex.subarray(Bx, Bx + vx.byteLength)
    }

    function wx(xx, Ex) {
      var Hx, rx, vx;
      const Bx = Kx.o[Ex.type],
        ox = Kx.b[Ex.componentType];
      if (!Bx || !ox || !Number.isInteger(Ex.count) || Ex.count < 0) return !1;
      if (void 0 === Ex.bufferView) return !0;
      const fx = null === (Hx = xx.bufferViews) || void 0 === Hx ? void 0 : Hx[Ex.bufferView],
        cx = null !== (rx = Ex.byteOffset) && void 0 !== rx ? rx : 0;
      if (!fx || !Gx(cx) || cx % ox !== 0) return !1;
      const Tx = Bx * ox,
        px = null !== (vx = fx.byteStride) && void 0 !== vx ? vx : Tx;
      if (px < Tx) return !1;
      return (0 === Ex.count ? 0 : cx + px * (Ex.count - 1) + Tx) <= fx.byteLength
    }

    function Dx(xx) {
      return xx > rx.fileBytes ? `is ${(xx/Bx).toFixed(1)} MiB (the limit is ${rx.fileBytes/Bx} MiB)` : null
    }

    function Fx(xx, Ex) {
      try {
        return function(xx, Ex) {
          var Hx, Bx, px, Yx, Gx, Dx, Fx, Xx, qx, gx, Vx, Ix, lx, yx, Ux, kx, Mx;
          const Jx = Array.isArray(xx.extensionsUsed) && xx.extensionsUsed.includes("KHR_draco_mesh_compression");
          if (function(xx, Ex) {
              var Hx, Kx;
              const {
                items: rx,
                perFile: Bx,
                surfaces: ox,
                few: fx,
                bounds: cx,
                attributeMembers: Tx
              } = vx;
              if (ux(xx.extensionsRequired, fx) || ux(xx.animations, 1 / 0) || ux(xx.skins, 1 / 0)) return !0;
              if (null !== (Hx = xx.animations) && void 0 !== Hx && Hx.length || null !== (Kx = xx.skins) && void 0 !== Kx && Kx.length) return !1;
              if ([
                  [xx.buffers, fx],
                  [xx.scenes, fx],
                  [xx.bufferViews, rx],
                  [xx.accessors, rx],
                  [xx.nodes, rx],
                  [xx.meshes, rx],
                  [xx.materials, ox],
                  [xx.textures, ox],
                  [xx.samplers, ox],
                  [xx.images, ox]
                ].some((xx => {
                  let [Ex, Hx] = xx;
                  return ux(Ex, Hx)
                }))) return !0;
              for (const vx of null !== (px = xx.accessors) && void 0 !== px ? px : []) {
                var px, hx, Px;
                if (Number.isInteger(vx.count) && (!Number.isSafeInteger(vx.count) || Object.is(vx.count, -0)) || ux(null !== (hx = vx.min) && void 0 !== hx ? hx : void 0, cx) || ux(null !== (Px = vx.max) && void 0 !== Px ? Px : void 0, cx)) return !0
              }
              for (const vx of null !== (Zx = xx.scenes) && void 0 !== Zx ? Zx : []) {
                var Zx;
                if (ux(vx.nodes, rx)) return !0
              }
              let jx = 0;
              for (const vx of null !== (Yx = xx.nodes) && void 0 !== Yx ? Yx : []) {
                var Yx, Sx, dx;
                if (ux(vx.children, Bx)) return !0;
                jx += null !== (Sx = null === (dx = vx.children) || void 0 === dx ? void 0 : dx.length) && void 0 !== Sx ? Sx : 0
              }
              if (jx > Bx) return !0;
              let Gx = 0;
              for (const vx of null !== (Rx = xx.meshes) && void 0 !== Rx ? Rx : []) {
                var Rx;
                if (!Array.isArray(vx.primitives)) return !0;
                if (Gx += vx.primitives.length, Gx > Bx) return !0;
                for (const xx of vx.primitives) {
                  var tx;
                  const Hx = Ex ? null === (tx = xx.extensions) || void 0 === tx ? void 0 : tx.KHR_draco_mesh_compression : void 0;
                  if (ax(xx.attributes, Tx) || ax(null === Hx || void 0 === Hx ? void 0 : Hx.attributes, Tx)) return !0
                }
              }
              return !1
            }(xx, Jx)) return ox;
          const ex = null === (Hx = xx.asset) || void 0 === Hx ? void 0 : Hx.version;
          if ("string" !== typeof ex || !/^2\.\d+/.test(ex)) return `uses glTF version ${null!==ex&&void 0!==ex?ex:"(none)"}`;
          const mx = null === (Bx = xx.asset) || void 0 === Bx ? void 0 : Bx.minVersion;
          if (void 0 !== mx && "2.0" !== mx) return `uses glTF version ${mx}`;
          for (const Kx of null !== (Lx = xx.extensionsRequired) && void 0 !== Lx ? Lx : []) {
            var Lx;
            if (!cx.has(Kx)) return `requires the glTF extension ${Kx}`
          }
          if (null !== (px = xx.animations) && void 0 !== px && px.length) return "has animations";
          if (null !== (Yx = xx.skins) && void 0 !== Yx && Yx.length) return "uses skins";
          const Ox = null !== (Gx = xx.buffers) && void 0 !== Gx ? Gx : [];
          for (const [Kx, rx] of Ox.entries()) {
            if (void 0 !== rx.uri) return fx;
            if (Kx > 0 || !Ex) return ox
          }
          for (const [Kx, rx] of(null !== (Wx = xx.bufferViews) && void 0 !== Wx ? Wx : []).entries()) {
            var Wx;
            if (!nx(xx, Ex, Kx) || !Qx(rx)) return ox
          }
          const ix = null !== (Dx = xx.accessors) && void 0 !== Dx ? Dx : [];
          for (const Kx of ix) {
            if (void 0 !== Kx.sparse) return "uses sparse accessors";
            const Ex = Number.isInteger(Kx.count) ? Sx(Kx.count, rx.accessorElements, "elements in an accessor") : null;
            if (Ex) return Ex;
            if (!wx(xx, Kx)) return ox
          }
          const zx = null !== (Fx = xx.scenes) && void 0 !== Fx ? Fx : [];
          if (1 !== zx.length) return `has ${zx.length} scenes`;
          const Nx = (0, Kx.u)(xx);
          if (void 0 !== Nx && 0 !== Nx) return ox;
          const Cx = null !== (Xx = xx.nodes) && void 0 !== Xx ? Xx : [],
            sx = null !== (qx = xx.meshes) && void 0 !== qx ? qx : [],
            xE = null !== (gx = xx.materials) && void 0 !== gx ? gx : [],
            EE = null !== (Vx = xx.textures) && void 0 !== Vx ? Vx : [],
            HE = null !== (Ix = xx.images) && void 0 !== Ix ? Ix : [],
            KE = null !== (lx = null !== (yx = null !== (Ux = Sx(Cx.length, rx.nodes, "nodes")) && void 0 !== Ux ? Ux : Sx(sx.length, rx.meshes, "meshes")) && void 0 !== yx ? yx : Sx(xE.length, rx.materials, "materials")) && void 0 !== lx ? lx : Sx(HE.length, rx.images, "images");
          if (KE) return KE;
          const rE = new Set;
          for (const Kx of Cx)
            for (const xx of null !== (vE = Kx.children) && void 0 !== vE ? vE : []) {
              var vE;
              if (!dx(xx, Cx.length) || rE.has(xx)) return ox;
              rE.add(xx)
            }
          const BE = new Set,
            oE = xx => {
              var Ex;
              return !BE.has(xx) && (BE.add(xx), (null !== (Ex = Cx[xx].children) && void 0 !== Ex ? Ex : []).every(oE))
            };
          for (const Kx of null !== (fE = zx[0].nodes) && void 0 !== fE ? fE : []) {
            var fE;
            if (!dx(Kx, Cx.length) || rE.has(Kx) || !oE(Kx)) return ox
          }
          for (const Kx of Cx) {
            if (void 0 !== Kx.matrix) return "uses node matrices";
            if (void 0 !== Kx.skin) return "uses skins";
            if (void 0 !== Kx.weights) return "uses morph targets";
            if (void 0 !== Kx.mesh && !dx(Kx.mesh, sx.length)) return ox;
            const xx = [
              [Kx.translation, 3],
              [Kx.rotation, 4],
              [Kx.scale, 3]
            ];
            for (const [Ex, Hx] of xx)
              if (void 0 !== Ex && (!Array.isArray(Ex) || Ex.length !== Hx || !Ex.every((xx => Number.isFinite(xx))))) return ox
          }
          let cE = -1,
            TE = 0,
            pE = 0,
            hE = null;
          for (const rx of sx) {
            if (void 0 !== rx.weights) return "uses morph targets";
            if (0 === rx.primitives.length) return ox;
            for (const Hx of rx.primitives) {
              var PE, ZE;
              const rx = null !== (PE = Hx.mode) && void 0 !== PE ? PE : 4;
              var jE;
              if (4 !== rx && 0 !== rx) return `uses ${null!==(jE=Zx[rx])&&void 0!==jE?jE:`mode ${rx}`} primitives`;
              if (void 0 !== Hx.targets) return "uses morph targets";
              if (void 0 !== Hx.material && !dx(Hx.material, xE.length)) return ox;
              const vx = Jx ? null === (ZE = Hx.extensions) || void 0 === ZE ? void 0 : ZE.KHR_draco_mesh_compression : void 0;
              if (vx) {
                if (4 !== rx) return "uses Draco-compressed points";
                if (!nx(xx, Ex, vx.bufferView) || "object" !== typeof vx.attributes) return ox
              }
              const Bx = Hx.attributes;
              if ("object" !== typeof Bx || null === Bx) return ox;
              if (void 0 === Bx.POSITION) return "has a primitive with no positions";
              if (!dx(Bx.POSITION, ix.length)) return ox;
              const fx = ix[Bx.POSITION].count;
              for (const [xx, Ex] of Object.entries(Bx)) {
                if (!dx(Ex, ix.length)) return ox;
                if (/^(JOINTS|WEIGHTS)_\d+$/.test(xx)) return "uses skins";
                const Hx = ix[Ex],
                  Kx = Tx[xx];
                if (Kx && (Hx.componentType !== jx || Hx.normalized || Hx.type !== Kx)) return `stores ${xx} as ${Rx(Hx)}`;
                const rx = hx[xx];
                if (rx && (Hx.type !== rx.type || !rx.componentTypes.includes(Hx.componentType) || Hx.componentType === jx === !!Hx.normalized)) return `stores ${xx} as ${Rx(Hx)}`;
                if (Px.has(xx) && Hx.count !== fx) return "has vertex attributes of different lengths"
              }
              if (vx) {
                if (void 0 === Hx.indices) return ox;
                for (const Ex in vx.attributes)
                  if (Px.has(Ex) && void 0 === Bx[Ex]) return ox;
                if (void 0 === vx.attributes.POSITION) return ox;
                const xx = dx(Hx.indices, ix.length) ? ix[Hx.indices].count : -1;
                if (0 === xx) return ox;
                if (-1 === cE) cE = vx.bufferView, TE = fx, pE = xx;
                else {
                  hE ??= new Map([
                    [cE, [TE, pE]]
                  ]);
                  const Ex = hE.get(vx.bufferView);
                  if (Ex && (Ex[0] !== fx || Ex[1] !== xx)) return ox;
                  hE.set(vx.bufferView, null !== Ex && void 0 !== Ex ? Ex : [fx, xx])
                }
              }
              let cx = fx;
              if (void 0 !== Hx.indices) {
                if (!dx(Hx.indices, ix.length)) return ox;
                const xx = ix[Hx.indices];
                if ("SCALAR" !== xx.type) return ox;
                if (5121 === xx.componentType) return "uses 8-bit indices";
                var YE;
                if (5123 !== xx.componentType && 5125 !== xx.componentType) return `stores indices as ${null!==(YE=Kx.d[xx.componentType])&&void 0!==YE?YE:xx.componentType}`;
                if (!vx && void 0 === xx.bufferView) return ox;
                cx = xx.count
              }
              if (4 === rx && cx % 3 !== 0) return ox
            }
          }
          let SE = 0,
            dE = 0,
            GE = 0;
          for (let Kx = 0; Kx < Cx.length; Kx++) {
            const xx = Cx[Kx].mesh;
            if (void 0 !== xx && BE.has(Kx))
              for (const Ex of sx[xx].primitives) GE++, SE += ix[Ex.attributes.POSITION].count, void 0 !== Ex.indices && (dE += ix[Ex.indices].count)
          }
          const uE = null !== (kx = null !== (Mx = Sx(SE, rx.vertices, "vertices")) && void 0 !== Mx ? Mx : Sx(dE, rx.indices, "indices")) && void 0 !== kx ? kx : Sx(GE, rx.primitives, "primitives");
          if (uE) return uE;
          for (const Kx of xE) {
            var aE, RE;
            if (void 0 !== Kx.emissiveTexture) return "uses an emissive texture";
            const Ex = null !== (aE = Kx.alphaMode) && void 0 !== aE ? aE : "OPAQUE";
            if ("OPAQUE" !== Ex && "MASK" !== Ex && "BLEND" !== Ex) return ox;
            const Hx = null === (RE = Kx.pbrMetallicRoughness) || void 0 === RE ? void 0 : RE.baseColorTexture;
            if (Hx) {
              var tE, AE, bE, QE, nE;
              const Ex = null !== (tE = xx.extensionsUsed) && void 0 !== tE && tE.includes("KHR_texture_transform") ? null === (AE = Hx.extensions) || void 0 === AE ? void 0 : AE.KHR_texture_transform : void 0;
              if (0 !== (null !== (bE = Hx.texCoord) && void 0 !== bE ? bE : 0) || 0 !== (null !== (QE = null === Ex || void 0 === Ex ? void 0 : Ex.texCoord) && void 0 !== QE ? QE : 0)) return "uses a second UV set";
              const Kx = EE[Hx.index];
              if (!Kx || !dx(Kx.source, HE.length) || void 0 !== Kx.sampler && !dx(Kx.sampler, null === (nE = xx.samplers) || void 0 === nE ? void 0 : nE.length)) return ox
            }
          }
          for (const Kx of HE) {
            if (void 0 !== Kx.uri) return fx;
            if (void 0 === Kx.bufferView) return ox;
            const Hx = nx(xx, Ex, Kx.bufferView);
            if (!Hx) return ox;
            if ("image/png" !== Kx.mimeType) {
              var wE, DE, FE;
              return `has ${bx(null!==(wE=null!==(DE={"image/jpeg":"JPEG","image/webp":"WebP","image/ktx2":"KTX2"}[null!==(FE=Kx.mimeType)&&void 0!==FE?FE:""])&&void 0!==DE?DE:Kx.mimeType)&&void 0!==wE?wE:"untyped")} image`
            }
            if (!Ax(Hx)) return `has ${bx(tx(Hx))} image`;
            const vx = new DataView(Hx.buffer, Hx.byteOffset, Hx.byteLength),
              Bx = vx.getUint32(16),
              cx = vx.getUint32(20);
            if (Bx > rx.imageSide || cx > rx.imageSide) return `has a ${Bx} \xd7 ${cx} image (the limit is ${rx.imageSide})`
          }
          return null
        }(xx, Ex)
      } catch {
        return ox
      }
    }

    function Xx(xx) {
      const Ex = Dx(xx.byteLength);
      if (Ex) return Ex;
      try {
        const {
          json: Ex,
          bin: Hx
        } = (0, Kx.v)(xx);
        return Fx(Ex, Hx)
      } catch (Hx) {
        if (Hx instanceof Kx.m) return Hx.reason;
        throw Hx
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);