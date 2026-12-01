export const id = 238;
export const ids = [238];
export const modules = {
  36157: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Qx,
      d: () => Mx,
      f: () => bx
    });
    var rx = Ox(36164);
    const Kx = {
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
      hx = {
        items: 1024,
        perFile: 1024,
        surfaces: 256,
        few: 64,
        bounds: 16,
        attributeMembers: 32
      },
      cx = 1048576,
      Jx = "is not a binary glTF 2.0 file",
      tx = "loads data from outside the file",
      Sx = new Set(["KHR_draco_mesh_compression", "KHR_materials_unlit", "KHR_texture_transform", "KHR_materials_specular", "KHR_materials_ior", "KHR_materials_anisotropy"]),
      Dx = {
        POSITION: "VEC3",
        NORMAL: "VEC3",
        TEXCOORD_0: "VEC2",
        COLOR_0: "VEC4"
      },
      ox = {
        type: "VEC2",
        componentTypes: [5126, 5121, 5123]
      },
      ix = {
        TANGENT: {
          type: "VEC4",
          componentTypes: [5126]
        },
        TEXCOORD_1: ox,
        TEXCOORD_2: ox,
        TEXCOORD_3: ox,
        TEXCOORD_4: ox,
        TEXCOORD_5: ox
      },
      Xx = new Set(rx.g.map((xx => {
        let [Hx] = xx;
        return Hx
      }))),
      Ix = {
        1: "line",
        2: "line loop",
        3: "line strip",
        5: "triangle strip",
        6: "triangle fan"
      },
      jx = 5126;

    function Nx(xx) {
      return xx.toLocaleString("en-US")
    }

    function Ax(xx, Hx, Ox) {
      return xx > Hx ? `has ${Nx(xx)} ${Ox} (the limit is ${Nx(Hx)})` : null
    }

    function fx(xx, Hx) {
      return Number.isInteger(xx) && xx >= 0 && xx < (null !== Hx && void 0 !== Hx ? Hx : 0)
    }

    function Tx(xx) {
      return Number.isInteger(xx) && xx >= 0
    }

    function ax(xx, Hx) {
      return void 0 !== xx && (!Array.isArray(xx) || xx.length > Hx)
    }

    function Px(xx, Hx) {
      return "object" === typeof xx && null !== xx && Object.keys(xx).length > Hx
    }

    function zx(xx) {
      var Hx;
      return `${xx.normalized?"normalized ":""}${null!==(Hx=rx.f[xx.componentType])&&void 0!==Hx?Hx:xx.componentType} ${xx.type}`
    }

    function Wx(xx) {
      const Hx = Hx => {
        var Ox;
        return null !== (Ox = xx[Hx]) && void 0 !== Ox ? Ox : -1
      };
      return 255 === Hx(0) && 216 === Hx(1) ? "JPEG" : 82 === Hx(0) && 73 === Hx(1) && 87 === Hx(8) && 69 === Hx(9) ? "WebP" : 171 === Hx(0) && 75 === Hx(1) && 84 === Hx(2) && 88 === Hx(3) ? "KTX2" : "non-PNG"
    }

    function Yx(xx) {
      return xx.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((Hx, Ox) => xx[Ox] === Hx)) && 73 === xx[12] && 72 === xx[13] && 68 === xx[14] && 82 === xx[15]
    }

    function Fx(xx) {
      return /^[aeiou]/i.test(xx) ? `an ${xx}` : `a ${xx}`
    }

    function ux(xx) {
      const Hx = xx.byteStride;
      return void 0 === Hx || Number.isInteger(Hx) && Hx >= 4 && Hx <= 252 && Hx % 4 === 0
    }

    function dx(xx, Hx, Ox) {
      var rx, Kx;
      const hx = null === (rx = xx.bufferViews) || void 0 === rx ? void 0 : rx[Ox];
      if (!hx || !Hx || 0 !== hx.buffer) return null;
      const cx = null !== (Kx = hx.byteOffset) && void 0 !== Kx ? Kx : 0;
      return !Tx(cx) || !Tx(hx.byteLength) || cx + hx.byteLength > Hx.byteLength ? null : Hx.subarray(cx, cx + hx.byteLength)
    }

    function Gx(xx, Hx) {
      var Ox, Kx, hx;
      const cx = rx.n[Hx.type],
        Jx = rx.b[Hx.componentType];
      if (!cx || !Jx || !Number.isInteger(Hx.count) || Hx.count < 0) return !1;
      if (void 0 === Hx.bufferView) return !0;
      const tx = null === (Ox = xx.bufferViews) || void 0 === Ox ? void 0 : Ox[Hx.bufferView],
        Sx = null !== (Kx = Hx.byteOffset) && void 0 !== Kx ? Kx : 0;
      if (!tx || !Tx(Sx) || Sx % Jx !== 0) return !1;
      const Dx = cx * Jx,
        ox = null !== (hx = tx.byteStride) && void 0 !== hx ? hx : Dx;
      if (ox < Dx) return !1;
      return (0 === Hx.count ? 0 : Sx + ox * (Hx.count - 1) + Dx) <= tx.byteLength
    }

    function bx(xx) {
      return xx > Kx.fileBytes ? `is ${(xx/cx).toFixed(1)} MiB (the limit is ${Kx.fileBytes/cx} MiB)` : null
    }

    function Mx(xx, Hx) {
      try {
        return function(xx, Hx) {
          var Ox, cx, ox, Nx, Tx, bx, Mx, Qx, mx, sx, nx, lx, ex, px, Ex, Rx, Ux;
          const qx = Array.isArray(xx.extensionsUsed) && xx.extensionsUsed.includes("KHR_draco_mesh_compression");
          if (function(xx, Hx) {
              var Ox, rx;
              const {
                items: Kx,
                perFile: cx,
                surfaces: Jx,
                few: tx,
                bounds: Sx,
                attributeMembers: Dx
              } = hx;
              if (ax(xx.extensionsRequired, tx) || ax(xx.animations, 1 / 0) || ax(xx.skins, 1 / 0)) return !0;
              if (null !== (Ox = xx.animations) && void 0 !== Ox && Ox.length || null !== (rx = xx.skins) && void 0 !== rx && rx.length) return !1;
              if ([
                  [xx.buffers, tx],
                  [xx.scenes, tx],
                  [xx.bufferViews, Kx],
                  [xx.accessors, Kx],
                  [xx.nodes, Kx],
                  [xx.meshes, Kx],
                  [xx.materials, Jx],
                  [xx.textures, Jx],
                  [xx.samplers, Jx],
                  [xx.images, Jx]
                ].some((xx => {
                  let [Hx, Ox] = xx;
                  return ax(Hx, Ox)
                }))) return !0;
              for (const hx of null !== (ox = xx.accessors) && void 0 !== ox ? ox : []) {
                var ox, ix, Xx;
                if (Number.isInteger(hx.count) && (!Number.isSafeInteger(hx.count) || Object.is(hx.count, -0)) || ax(null !== (ix = hx.min) && void 0 !== ix ? ix : void 0, Sx) || ax(null !== (Xx = hx.max) && void 0 !== Xx ? Xx : void 0, Sx)) return !0
              }
              for (const hx of null !== (Ix = xx.scenes) && void 0 !== Ix ? Ix : []) {
                var Ix;
                if (ax(hx.nodes, Kx)) return !0
              }
              let jx = 0;
              for (const hx of null !== (Nx = xx.nodes) && void 0 !== Nx ? Nx : []) {
                var Nx, Ax, fx;
                if (ax(hx.children, cx)) return !0;
                jx += null !== (Ax = null === (fx = hx.children) || void 0 === fx ? void 0 : fx.length) && void 0 !== Ax ? Ax : 0
              }
              if (jx > cx) return !0;
              let Tx = 0;
              for (const hx of null !== (zx = xx.meshes) && void 0 !== zx ? zx : []) {
                var zx;
                if (!Array.isArray(hx.primitives)) return !0;
                if (Tx += hx.primitives.length, Tx > cx) return !0;
                for (const xx of hx.primitives) {
                  var Wx;
                  const Ox = Hx ? null === (Wx = xx.extensions) || void 0 === Wx ? void 0 : Wx.KHR_draco_mesh_compression : void 0;
                  if (Px(xx.attributes, Dx) || Px(null === Ox || void 0 === Ox ? void 0 : Ox.attributes, Dx)) return !0
                }
              }
              return !1
            }(xx, qx)) return Jx;
          const Lx = null === (Ox = xx.asset) || void 0 === Ox ? void 0 : Ox.version;
          if ("string" !== typeof Lx || !/^2\.\d+/.test(Lx)) return `uses glTF version ${null!==Lx&&void 0!==Lx?Lx:"(none)"}`;
          const Vx = null === (cx = xx.asset) || void 0 === cx ? void 0 : cx.minVersion;
          if (void 0 !== Vx && "2.0" !== Vx) return `uses glTF version ${Vx}`;
          for (const rx of null !== (wx = xx.extensionsRequired) && void 0 !== wx ? wx : []) {
            var wx;
            if (!Sx.has(rx)) return `requires the glTF extension ${rx}`
          }
          if (null !== (ox = xx.animations) && void 0 !== ox && ox.length) return "has animations";
          if (null !== (Nx = xx.skins) && void 0 !== Nx && Nx.length) return "uses skins";
          const Bx = null !== (Tx = xx.buffers) && void 0 !== Tx ? Tx : [];
          for (const [rx, Kx] of Bx.entries()) {
            if (void 0 !== Kx.uri) return tx;
            if (rx > 0 || !Hx) return Jx
          }
          for (const [rx, Kx] of(null !== (Zx = xx.bufferViews) && void 0 !== Zx ? Zx : []).entries()) {
            var Zx;
            if (!dx(xx, Hx, rx) || !ux(Kx)) return Jx
          }
          const gx = null !== (bx = xx.accessors) && void 0 !== bx ? bx : [];
          for (const rx of gx) {
            if (void 0 !== rx.sparse) return "uses sparse accessors";
            const Hx = Number.isInteger(rx.count) ? Ax(rx.count, Kx.accessorElements, "elements in an accessor") : null;
            if (Hx) return Hx;
            if (!Gx(xx, rx)) return Jx
          }
          const Cx = null !== (Mx = xx.scenes) && void 0 !== Mx ? Mx : [];
          if (1 !== Cx.length) return `has ${Cx.length} scenes`;
          const kx = (0, rx.y)(xx);
          if (void 0 !== kx && 0 !== kx) return Jx;
          const yx = null !== (Qx = xx.nodes) && void 0 !== Qx ? Qx : [],
            vx = null !== (mx = xx.meshes) && void 0 !== mx ? mx : [],
            xH = null !== (sx = xx.materials) && void 0 !== sx ? sx : [],
            HH = null !== (nx = xx.textures) && void 0 !== nx ? nx : [],
            OH = null !== (lx = xx.images) && void 0 !== lx ? lx : [],
            rH = null !== (ex = null !== (px = null !== (Ex = Ax(yx.length, Kx.nodes, "nodes")) && void 0 !== Ex ? Ex : Ax(vx.length, Kx.meshes, "meshes")) && void 0 !== px ? px : Ax(xH.length, Kx.materials, "materials")) && void 0 !== ex ? ex : Ax(OH.length, Kx.images, "images");
          if (rH) return rH;
          const KH = new Set;
          for (const rx of yx)
            for (const xx of null !== (hH = rx.children) && void 0 !== hH ? hH : []) {
              var hH;
              if (!fx(xx, yx.length) || KH.has(xx)) return Jx;
              KH.add(xx)
            }
          const cH = new Set,
            JH = xx => {
              var Hx;
              return !cH.has(xx) && (cH.add(xx), (null !== (Hx = yx[xx].children) && void 0 !== Hx ? Hx : []).every(JH))
            };
          for (const rx of null !== (tH = Cx[0].nodes) && void 0 !== tH ? tH : []) {
            var tH;
            if (!fx(rx, yx.length) || KH.has(rx) || !JH(rx)) return Jx
          }
          for (const rx of yx) {
            if (void 0 !== rx.matrix) return "uses node matrices";
            if (void 0 !== rx.skin) return "uses skins";
            if (void 0 !== rx.weights) return "uses morph targets";
            if (void 0 !== rx.mesh && !fx(rx.mesh, vx.length)) return Jx;
            const xx = [
              [rx.translation, 3],
              [rx.rotation, 4],
              [rx.scale, 3]
            ];
            for (const [Hx, Ox] of xx)
              if (void 0 !== Hx && (!Array.isArray(Hx) || Hx.length !== Ox || !Hx.every((xx => Number.isFinite(xx))))) return Jx
          }
          let SH = -1,
            DH = 0,
            oH = 0,
            iH = null;
          for (const Kx of vx) {
            if (void 0 !== Kx.weights) return "uses morph targets";
            if (0 === Kx.primitives.length) return Jx;
            for (const Ox of Kx.primitives) {
              var XH, IH;
              const Kx = null !== (XH = Ox.mode) && void 0 !== XH ? XH : 4;
              var jH;
              if (4 !== Kx && 0 !== Kx) return `uses ${null!==(jH=Ix[Kx])&&void 0!==jH?jH:`mode ${Kx}`} primitives`;
              if (void 0 !== Ox.targets) return "uses morph targets";
              if (void 0 !== Ox.material && !fx(Ox.material, xH.length)) return Jx;
              const hx = qx ? null === (IH = Ox.extensions) || void 0 === IH ? void 0 : IH.KHR_draco_mesh_compression : void 0;
              if (hx) {
                if (4 !== Kx) return "uses Draco-compressed points";
                if (!dx(xx, Hx, hx.bufferView) || "object" !== typeof hx.attributes) return Jx
              }
              const cx = Ox.attributes;
              if ("object" !== typeof cx || null === cx) return Jx;
              if (void 0 === cx.POSITION) return "has a primitive with no positions";
              if (!fx(cx.POSITION, gx.length)) return Jx;
              const tx = gx[cx.POSITION].count;
              for (const [xx, Hx] of Object.entries(cx)) {
                if (!fx(Hx, gx.length)) return Jx;
                if (/^(JOINTS|WEIGHTS)_\d+$/.test(xx)) return "uses skins";
                const Ox = gx[Hx],
                  rx = Dx[xx];
                if (rx && (Ox.componentType !== jx || Ox.normalized || Ox.type !== rx)) return `stores ${xx} as ${zx(Ox)}`;
                const Kx = ix[xx];
                if (Kx && (Ox.type !== Kx.type || !Kx.componentTypes.includes(Ox.componentType) || Ox.componentType === jx === !!Ox.normalized)) return `stores ${xx} as ${zx(Ox)}`;
                if (Xx.has(xx) && Ox.count !== tx) return "has vertex attributes of different lengths"
              }
              if (hx) {
                if (void 0 === Ox.indices) return Jx;
                for (const Hx in hx.attributes)
                  if (Xx.has(Hx) && void 0 === cx[Hx]) return Jx;
                if (void 0 === hx.attributes.POSITION) return Jx;
                const xx = fx(Ox.indices, gx.length) ? gx[Ox.indices].count : -1;
                if (0 === xx) return Jx;
                if (-1 === SH) SH = hx.bufferView, DH = tx, oH = xx;
                else {
                  iH ??= new Map([
                    [SH, [DH, oH]]
                  ]);
                  const Hx = iH.get(hx.bufferView);
                  if (Hx && (Hx[0] !== tx || Hx[1] !== xx)) return Jx;
                  iH.set(hx.bufferView, null !== Hx && void 0 !== Hx ? Hx : [tx, xx])
                }
              }
              let Sx = tx;
              if (void 0 !== Ox.indices) {
                if (!fx(Ox.indices, gx.length)) return Jx;
                const xx = gx[Ox.indices];
                if ("SCALAR" !== xx.type) return Jx;
                if (5121 === xx.componentType) return "uses 8-bit indices";
                var NH;
                if (5123 !== xx.componentType && 5125 !== xx.componentType) return `stores indices as ${null!==(NH=rx.f[xx.componentType])&&void 0!==NH?NH:xx.componentType}`;
                if (!hx && void 0 === xx.bufferView) return Jx;
                Sx = xx.count
              }
              if (4 === Kx && Sx % 3 !== 0) return Jx
            }
          }
          let AH = 0,
            fH = 0,
            TH = 0;
          for (let rx = 0; rx < yx.length; rx++) {
            const xx = yx[rx].mesh;
            if (void 0 !== xx && cH.has(rx))
              for (const Hx of vx[xx].primitives) TH++, AH += gx[Hx.attributes.POSITION].count, void 0 !== Hx.indices && (fH += gx[Hx.indices].count)
          }
          const aH = null !== (Rx = null !== (Ux = Ax(AH, Kx.vertices, "vertices")) && void 0 !== Ux ? Ux : Ax(fH, Kx.indices, "indices")) && void 0 !== Rx ? Rx : Ax(TH, Kx.primitives, "primitives");
          if (aH) return aH;
          for (const rx of xH) {
            var PH, zH;
            if (void 0 !== rx.emissiveTexture) return "uses an emissive texture";
            const Hx = null !== (PH = rx.alphaMode) && void 0 !== PH ? PH : "OPAQUE";
            if ("OPAQUE" !== Hx && "MASK" !== Hx && "BLEND" !== Hx) return Jx;
            const Ox = null === (zH = rx.pbrMetallicRoughness) || void 0 === zH ? void 0 : zH.baseColorTexture;
            if (Ox) {
              var WH, YH, FH, uH, dH;
              const Hx = null !== (WH = xx.extensionsUsed) && void 0 !== WH && WH.includes("KHR_texture_transform") ? null === (YH = Ox.extensions) || void 0 === YH ? void 0 : YH.KHR_texture_transform : void 0;
              if (0 !== (null !== (FH = Ox.texCoord) && void 0 !== FH ? FH : 0) || 0 !== (null !== (uH = null === Hx || void 0 === Hx ? void 0 : Hx.texCoord) && void 0 !== uH ? uH : 0)) return "uses a second UV set";
              const rx = HH[Ox.index];
              if (!rx || !fx(rx.source, OH.length) || void 0 !== rx.sampler && !fx(rx.sampler, null === (dH = xx.samplers) || void 0 === dH ? void 0 : dH.length)) return Jx
            }
          }
          for (const rx of OH) {
            if (void 0 !== rx.uri) return tx;
            if (void 0 === rx.bufferView) return Jx;
            const Ox = dx(xx, Hx, rx.bufferView);
            if (!Ox) return Jx;
            if ("image/png" !== rx.mimeType) {
              var GH, bH, MH;
              return `has ${Fx(null!==(GH=null!==(bH={"image/jpeg":"JPEG","image/webp":"WebP","image/ktx2":"KTX2"}[null!==(MH=rx.mimeType)&&void 0!==MH?MH:""])&&void 0!==bH?bH:rx.mimeType)&&void 0!==GH?GH:"untyped")} image`
            }
            if (!Yx(Ox)) return `has ${Fx(Wx(Ox))} image`;
            const hx = new DataView(Ox.buffer, Ox.byteOffset, Ox.byteLength),
              cx = hx.getUint32(16),
              Sx = hx.getUint32(20);
            if (cx > Kx.imageSide || Sx > Kx.imageSide) return `has a ${cx} \xd7 ${Sx} image (the limit is ${Kx.imageSide})`
          }
          return null
        }(xx, Hx)
      } catch {
        return Jx
      }
    }

    function Qx(xx) {
      const Hx = bx(xx.byteLength);
      if (Hx) return Hx;
      try {
        const {
          json: Hx,
          bin: Ox
        } = (0, rx.B)(xx);
        return Mx(Hx, Ox)
      } catch (Ox) {
        if (Ox instanceof rx.m) return Ox.reason;
        throw Ox
      }
    }
  },
  36164: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Ix,
      f: () => Xx,
      g: () => Nx,
      i: () => cx,
      m: () => hx,
      n: () => jx,
      r: () => ox,
      v: () => ix,
      y: () => Jx,
      B: () => Dx
    });
    const rx = 1179937895,
      Kx = 1313821514;
    class hx extends Error {
      constructor(xx) {
        super(`GLB refused: it ${xx}`), this.reason = xx, this.name = "GlbRefused"
      }
    }
    class cx extends Error {
      constructor(xx) {
        super(xx), this.name = "GlbError"
      }
    }

    function Jx(xx) {
      return Reflect.get(xx, "scene")
    }
    const tx = 5130562,
      Sx = "is not a binary glTF 2.0 file";

    function Dx(xx) {
      var Hx;
      const Ox = xx instanceof Uint8Array ? xx : new Uint8Array(xx),
        cx = function(xx) {
          const Hx = new DataView(xx.buffer, xx.byteOffset, xx.byteLength);
          if (xx.byteLength < 20 || Hx.getUint32(0, !0) !== rx || 2 !== Hx.getUint32(4, !0)) return null;
          const Ox = Math.min(Hx.getUint32(8, !0), xx.byteLength),
            hx = Hx.getUint32(12, !0);
          if (Hx.getUint32(16, !0) !== Kx || 20 + hx > Ox) return null;
          let cx;
          try {
            cx = JSON.parse((new TextDecoder).decode(xx.subarray(20, 20 + hx)))
          } catch {
            return null
          }
          return "object" === typeof cx && null !== cx ? {
            json: cx,
            jsonEnd: 20 + hx,
            length: Ox
          } : null
        }(Ox);
      if (null === cx) throw new hx(Sx);
      const Jx = cx.json,
        {
          jsonEnd: Dx,
          length: ox
        } = cx,
        ix = new DataView(Ox.buffer, Ox.byteOffset, Ox.byteLength);
      let Xx = -1,
        Ix = 0;
      for (let rx = Dx; rx < ox;) {
        if (rx + 8 > ox) throw new hx(Sx);
        const xx = ix.getUint32(rx, !0),
          Hx = ix.getUint32(rx + 4, !0);
        if (rx + 8 + xx > ox || Hx === Kx || Hx === tx && -1 !== Xx) throw new hx(Sx);
        Hx === tx && (Xx = rx + 8, Ix = xx), rx += 8 + xx
      }
      let jx = null;
      const Nx = null === (Hx = Jx.buffers) || void 0 === Hx ? void 0 : Hx[0];
      if (-1 !== Xx && Nx && void 0 === Nx.uri) {
        if (!(Nx.byteLength >= 0) || Nx.byteLength > Ix) throw new hx(Sx);
        jx = new Uint8Array(Ox.buffer, Ox.byteOffset + Xx, Nx.byteLength)
      }
      return {
        json: Jx,
        bin: jx,
        fileBytes: Ox.byteLength
      }
    }

    function ox(xx) {
      const Hx = xx.slice(xx.indexOf(",") + 1),
        Ox = Uint8Array.fromBase64;
      if (Ox) return Ox(Hx).buffer;
      const rx = atob(Hx),
        Kx = new Uint8Array(rx.length);
      for (let hx = 0; hx < rx.length; hx++) Kx[hx] = rx.charCodeAt(hx);
      return Kx.buffer
    }
    async function ix(xx) {
      if (xx.startsWith("data:")) return ox(xx);
      const Hx = await fetch(xx);
      if (!Hx.ok) throw new cx(`fetching ${xx} failed: ${Hx.status} ${Hx.statusText}`);
      return await Hx.arrayBuffer()
    }
    const Xx = {
        5120: "i8",
        5121: "u8",
        5122: "i16",
        5123: "u16",
        5125: "u32",
        5126: "f32"
      },
      Ix = {
        5120: 1,
        5121: 1,
        5122: 2,
        5123: 2,
        5125: 4,
        5126: 4
      },
      jx = {
        SCALAR: 1,
        VEC2: 2,
        VEC3: 3,
        VEC4: 4,
        MAT2: 4,
        MAT3: 9,
        MAT4: 16
      },
      Nx = [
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
for (const xx in modules) Object.freeze(modules[xx]);